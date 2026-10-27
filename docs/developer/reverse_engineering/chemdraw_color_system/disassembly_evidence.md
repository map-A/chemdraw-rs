# ChemDraw 颜色体系逆向汇编证据 (Disassembly Evidence)

## 1. 目标二进制信息
- **主 Framework**: `/Applications/ChemDraw.app/Contents/Frameworks/CoreChemistry.framework/CoreChemistry`
- **支持 Framework**: `/Applications/ChemDraw.app/Contents/Frameworks/ChemDrawBase.framework/ChemDrawBase`
- **架构**: x86_64 / arm64 Universal Mach-O

---

## 2. 核心函数反汇编分析

### 2.1 `CDXColorTable::XMLRead` (XML 颜色表解析)
位于 `CoreChemistry` 模块中：
```assembly
__ZN13CDXColorTable7XMLReadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE:
    pushq   %rbp
    movq    %rsp, %rbp
    subq    $0x150, %rsp
    movq    %rdi, %rbx
    ...
    // 关键步骤 1: 预先分配 2 个槽位 (resize(2))
    movl    $0x2, %esi
    movq    %rbx, %rdi
    callq   std::vector<CDXColor>::resize(unsigned long)

    // 关键步骤 2: 填充 Slot 0 为黑 (0, 0, 0)
    movq    (%rbx), %rax
    movw    $0x0, 0x4(%rax)               // blue = 0
    movl    $0x0, (%rax)                  // red = 0, green = 0

    // 关键步骤 3: 填充 Slot 1 为白 (0xffff, 0xffff, 0xffff)
    movq    (%rbx), %rax
    movw    $0xffff, 0xa(%rax)            // blue = 0xffff
    movl    $0xffffffff, 0x6(%rax)        // red = 0xffff, green = 0xffff

    // 关键步骤 4: 通过 istream_iterator 将 XML 中解析的每个 <color> append 到 index >= 2
    callq   std::__copy_loop(istream_iterator<CDXColor>, ..., back_insert_iterator<vector<CDXColor>>)
```
**推论**：
CDXML 中的颜色索引恒以 2 作为自定义调色板的起始下标，0 恒定为前景色/笔刷黑，1 恒定为背景色/纯白。

---

### 2.2 `CDXColorTable::XMLWrite` (XML 颜色表序列化写出)
位于 `CoreChemistry` 模块中：
```assembly
__ZNK13CDXColorTable8XMLWriteER11XMLDataSink:
    pushq   %rbp
    movq    %rsp, %rbp
    ...
    movq    (%r14), %r15                  // r15 = vector.begin()
    movq    0x8(%r14), %r12               // r12 = vector.end()
    addq    $0xc, %r15                    // 【关键证据】加 12 字节 (2 * sizeof(CDXColor))
                                          // 显式跳过 Slot 0 和 Slot 1！
    ...
    // 仅针对 index >= 2 的元素循环写出 <color r="..." g="..." b="..."/>
```
**推论**：
写出 CDXML 时不会把 Slot 0 (Black) 和 Slot 1 (White) 重复写进 `<colortable>`，从而证明了 CDXML 中 `<colortable>` 是从 Slot 2 开始计数的闭环逻辑。

---

### 2.3 `CDColor::Fade(int)` (阴影与透明淡化算法)
位于 `ChemDrawBase` 模块中：
```assembly
__ZNK7CDColor4FadeEi:
    pushq   %rbp
    movq    %rsp, %rbp
    ...
    movzwl  0x4(%rsi), %ecx
    ...
    notl    %ecx                          // 补码求反 (255 - channel)
    movzbl  %ch, %ecx                     // 提取高 8 位颜色分量
    imull   %edx, %ecx                    // 与 fade_percent 相乘
    imulq   $0x51eb851f, %rcx, %rcx       // 【关键证据】定点乘法魔数 (除以 100)
    shrq    $0x25, %rcx                   // 右移 37 位
    movl    $0xff, %edx
    movl    $0xff, %esi
    subl    %ecx, %esi                    // 255 - (255 - c) * fade_percent / 100
    ...
```
**推论**：
`Fade(int)` 将分量向纯白（255）方向插值混合，`FadePercent` 的量纲比例为 1/1200 至 1/1000，构成 ChemDraw 标志性的柔和粉彩配色。

---

### 2.4 `WriteColor` (图元颜色写出规则)
位于 `ChemDrawBase` 模块中：
```assembly
__Z10WriteColorPK8CDObjectP16CDXGraphicObject:
    ...
    callq   CDObject::GetColor            // 获取对象颜色
    movl    $0x301, %esi                  // 0x301 = Page ForegroundColor / PenColor
    callq   Page::GetDrawSetting
    callq   CDColor::operator!=
    testb   %al, %al
    je      0x42e065                      // 若图元颜色与前景色一致，不输出 color 属性！
    callq   GetColorIndex
    movw    %ax, 0x5a(%rbx)               // 设置 CDXML 中的 color 属性
```
**推论**：
凡是缺省 `color` 属性的原子、化学键或文本，均继承默认前景色（黑色）。

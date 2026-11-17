# 类反汇编规范：`DocumentDecorator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentDecorator::KeyEvent::KeyEvent(unsigned int, bool, bool, bool)` | 5 | Medium |
| `DocumentDecorator::KeyEvent::KeyEvent(unsigned int, bool, bool, bool)` | 5 | Medium |
| `DocumentDecorator::MouseEvent::MouseEvent(cs::PointTemplate3D<int>, unsigned int, bool, bool, bool, bool)` | 9 | Medium |
| `DocumentDecorator::MouseEvent::MouseEvent(cs::PointTemplate3D<int>, unsigned int, bool, bool, bool, bool)` | 9 | Medium |
| `DocumentDecorator::DocumentDecorator(DocumentBase&)` | 4 | Trivial/Inline |
| `DocumentDecorator::DocumentDecorator(DocumentBase&)` | 4 | Trivial/Inline |
| `DocumentDecorator::HandleKeyEvent(DocumentDecorator::KeyEvent const&)` | 2 | Trivial/Inline |
| `DocumentDecorator::HandleMouseEvent(DocumentDecorator::MouseEvent const&)` | 2 | Trivial/Inline |
| `DocumentDecorator::GetDocument() const` | 2 | Trivial/Inline |
| `DocumentDecorator::~DocumentDecorator()` | 1 | Trivial/Inline |
| `DocumentDecorator::~DocumentDecorator()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentDecorator::MouseEvent::MouseEvent(cs::PointTemplate3D<int>, unsigned int, bool, bool, bool, bool)`

- **符号原名**：`__ZN17DocumentDecorator10MouseEventC2EN2cs15PointTemplate3DIiEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000346954	ldr	d0, [x1]
0000000000346958	str	d0, [x0]
000000000034695c	ldr	w8, [x1, #0x8]
0000000000346960	stp	w8, w2, [x0, #0x8]
0000000000346964	strb	w3, [x0, #0x10]
0000000000346968	strb	w4, [x0, #0x11]
000000000034696c	strb	w5, [x0, #0x12]
0000000000346970	strb	w6, [x0, #0x13]
0000000000346974	ret
```

### `DocumentDecorator::MouseEvent::MouseEvent(cs::PointTemplate3D<int>, unsigned int, bool, bool, bool, bool)`

- **符号原名**：`__ZN17DocumentDecorator10MouseEventC1EN2cs15PointTemplate3DIiEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000346978	ldr	d0, [x1]
000000000034697c	str	d0, [x0]
0000000000346980	ldr	w8, [x1, #0x8]
0000000000346984	stp	w8, w2, [x0, #0x8]
0000000000346988	strb	w3, [x0, #0x10]
000000000034698c	strb	w4, [x0, #0x11]
0000000000346990	strb	w5, [x0, #0x12]
0000000000346994	strb	w6, [x0, #0x13]
0000000000346998	ret
```

### `DocumentDecorator::KeyEvent::KeyEvent(unsigned int, bool, bool, bool)`

- **符号原名**：`__ZN17DocumentDecorator8KeyEventC2Ejbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000034692c	str	w1, [x0]
0000000000346930	strb	w2, [x0, #0x4]
0000000000346934	strb	w3, [x0, #0x5]
0000000000346938	strb	w4, [x0, #0x6]
000000000034693c	ret
```

### `DocumentDecorator::KeyEvent::KeyEvent(unsigned int, bool, bool, bool)`

- **符号原名**：`__ZN17DocumentDecorator8KeyEventC1Ejbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000346940	str	w1, [x0]
0000000000346944	strb	w2, [x0, #0x4]
0000000000346948	strb	w3, [x0, #0x5]
000000000034694c	strb	w4, [x0, #0x6]
0000000000346950	ret
```


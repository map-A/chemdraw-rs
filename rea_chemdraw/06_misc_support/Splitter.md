# 类反汇编规范：`Splitter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Splitter::SetPageDefinition(PageDefinition const&)` | 6 | Medium |
| `Splitter::SetPosition(double const&)` | 7 | Medium |
| `Splitter::~Splitter()` | 1 | Trivial/Inline |
| `Splitter::~Splitter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Splitter::SetPosition(double const&)`

- **符号原名**：`__ZN8Splitter11SetPositionERKd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000504a4	ldr	d0, [x1]
00000000000504a8	ldr	d1, [x0, #0x8]
00000000000504ac	fcmp	d0, d1
00000000000504b0	b.ne	0x504b8
00000000000504b4	ret
00000000000504b8	str	d0, [x0, #0x8]
00000000000504bc	ret
```

### `Splitter::SetPageDefinition(PageDefinition const&)`

- **符号原名**：`__ZN8Splitter17SetPageDefinitionERK14PageDefinition`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000005048c	ldr	w8, [x1]
0000000000050490	ldr	w9, [x0, #0x10]
0000000000050494	cmp	w8, w9
0000000000050498	b.eq	0x504a0
000000000005049c	str	w8, [x0, #0x10]
00000000000504a0	ret
```


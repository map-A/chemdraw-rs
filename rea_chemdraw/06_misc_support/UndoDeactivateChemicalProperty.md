# 类反汇编规范：`UndoDeactivateChemicalProperty`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeactivateChemicalProperty::~UndoDeactivateChemicalProperty()` | 1 | Trivial/Inline |
| `UndoDeactivateChemicalProperty::~UndoDeactivateChemicalProperty()` | 5 | Medium |
| `UndoDeactivateChemicalProperty::Perform()` | 6 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeactivateChemicalProperty::Perform()`

- **符号原名**：`__ZN30UndoDeactivateChemicalProperty7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001ea770	ldr	x0, [x0, #0x18]
00000000001ea774	cbz	x0, 0x1ea780
00000000001ea778	ldrb	w8, [x0, #0xa1]
00000000001ea77c	cbz	w8, 0x1ea784
00000000001ea780	ret
00000000001ea784	b	__ZN18CDChemicalProperty8ActivateEv
```

### `UndoDeactivateChemicalProperty::~UndoDeactivateChemicalProperty()`

- **符号原名**：`__ZN30UndoDeactivateChemicalPropertyD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001ea75c	stp	x29, x30, [sp, #-0x10]!
00000000001ea760	mov	x29, sp
00000000001ea764	bl	__ZN11UndoCommandD2Ev
00000000001ea768	ldp	x29, x30, [sp], #0x10
00000000001ea76c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


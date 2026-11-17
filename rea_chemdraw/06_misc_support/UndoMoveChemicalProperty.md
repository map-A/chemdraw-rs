# 类反汇编规范：`UndoMoveChemicalProperty`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveChemicalProperty::Perform()` | 10 | Medium |
| `UndoMoveChemicalProperty::~UndoMoveChemicalProperty()` | 1 | Trivial/Inline |
| `UndoMoveChemicalProperty::~UndoMoveChemicalProperty()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveChemicalProperty::Perform()`

- **符号原名**：`__ZN24UndoMoveChemicalProperty7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000001e57d4	ldr	x8, [x0, #0x38]
00000000001e57d8	cbz	x8, 0x1e57e4
00000000001e57dc	ldrb	w9, [x8, #0xa1]
00000000001e57e0	cbz	w9, 0x1e57e8
00000000001e57e4	ret
00000000001e57e8	add	x8, x8, #0x108
00000000001e57ec	ldur	q0, [x0, #0x18]
00000000001e57f0	ldur	q1, [x0, #0x28]
00000000001e57f4	stp	q0, q1, [x8]
00000000001e57f8	ret
```

### `UndoMoveChemicalProperty::~UndoMoveChemicalProperty()`

- **符号原名**：`__ZN24UndoMoveChemicalPropertyD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001ea60c	stp	x29, x30, [sp, #-0x10]!
00000000001ea610	mov	x29, sp
00000000001ea614	bl	__ZN11UndoCommandD2Ev
00000000001ea618	ldp	x29, x30, [sp], #0x10
00000000001ea61c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


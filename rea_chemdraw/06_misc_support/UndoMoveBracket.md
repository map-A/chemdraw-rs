# 类反汇编规范：`UndoMoveBracket`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveBracket::UndoMoveBracket(CDBracket*, int)` | 21 | Medium |
| `UndoMoveBracket::UndoMoveBracket(CDBracket*, int)` | 1 | Trivial/Inline |
| `UndoMoveBracket::Perform()` | 14 | Medium |
| `UndoMoveBracket::~UndoMoveBracket()` | 1 | Trivial/Inline |
| `UndoMoveBracket::~UndoMoveBracket()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveBracket::UndoMoveBracket(CDBracket*, int)`

- **符号原名**：`__ZN15UndoMoveBracketC2EP9CDBracketi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001ad1c8	stp	x20, x19, [sp, #-0x20]!
00000000001ad1cc	stp	x29, x30, [sp, #0x10]
00000000001ad1d0	add	x29, sp, #0x10
00000000001ad1d4	mov	x19, x1
00000000001ad1d8	add	x20, x1, #0x118
00000000001ad1dc	ldr	x8, [x1, #0x70]
00000000001ad1e0	ldr	x1, [x8, #0x8]
00000000001ad1e4	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001ad1e8	adrp	x8, 1246 ; 0x68b000
00000000001ad1ec	add	x8, x8, #0x150
00000000001ad1f0	str	x8, [x0]
00000000001ad1f4	str	x19, [x0, #0x18]
00000000001ad1f8	ldr	q0, [x20]
00000000001ad1fc	str	q0, [x0, #0x20]
00000000001ad200	ldr	q0, [x20, #0x10]
00000000001ad204	str	q0, [x0, #0x30]
00000000001ad208	ldr	q0, [x20, #0x20]
00000000001ad20c	str	q0, [x0, #0x40]
00000000001ad210	ldp	x29, x30, [sp, #0x10]
00000000001ad214	ldp	x20, x19, [sp], #0x20
00000000001ad218	ret
```

### `UndoMoveBracket::Perform()`

- **符号原名**：`__ZN15UndoMoveBracket7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001ad220	stp	x20, x19, [sp, #-0x20]!
00000000001ad224	stp	x29, x30, [sp, #0x10]
00000000001ad228	add	x29, sp, #0x10
00000000001ad22c	mov	x19, x0
00000000001ad230	ldr	x0, [x0, #0x18]
00000000001ad234	add	x1, x19, #0x20
00000000001ad238	add	x2, x19, #0x38
00000000001ad23c	bl	__ZN9CDBracket14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
00000000001ad240	ldr	x0, [x19, #0x18]
00000000001ad244	ldr	x8, [x0]
00000000001ad248	ldr	x1, [x8, #0x348]
00000000001ad24c	ldp	x29, x30, [sp, #0x10]
00000000001ad250	ldp	x20, x19, [sp], #0x20
00000000001ad254	br	x1
```

### `UndoMoveBracket::~UndoMoveBracket()`

- **符号原名**：`__ZN15UndoMoveBracketD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001b074c	stp	x29, x30, [sp, #-0x10]!
00000000001b0750	mov	x29, sp
00000000001b0754	bl	__ZN11UndoCommandD2Ev
00000000001b0758	ldp	x29, x30, [sp], #0x10
00000000001b075c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


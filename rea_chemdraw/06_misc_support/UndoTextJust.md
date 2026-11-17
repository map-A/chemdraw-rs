# 类反汇编规范：`UndoTextJust`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTextJust::UndoTextJust(CDText*)` | 43 | Complex |
| `UndoTextJust::UndoTextJust(CDText*)` | 1 | Trivial/Inline |
| `UndoTextJust::Perform()` | 4 | Trivial/Inline |
| `UndoTextJust::~UndoTextJust()` | 1 | Trivial/Inline |
| `UndoTextJust::~UndoTextJust()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTextJust::UndoTextJust(CDText*)`

- **符号原名**：`__ZN12UndoTextJustC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000061968	stp	x20, x19, [sp, #-0x20]!
000000000006196c	stp	x29, x30, [sp, #0x10]
0000000000061970	add	x29, sp, #0x10
0000000000061974	mov	x20, x1
0000000000061978	mov	x19, x0
000000000006197c	ldr	x8, [x1, #0x70]
0000000000061980	ldr	x1, [x8, #0x8]
0000000000061984	mov	w2, #0xdd
0000000000061988	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000006198c	adrp	x8, 1565 ; 0x67e000
0000000000061990	add	x8, x8, #0xa18
0000000000061994	str	x8, [x0]
0000000000061998	str	x20, [x0, #0x18]
000000000006199c	ldr	x8, [x20, #0x190]
00000000000619a0	cbz	x8, 0x619b0
00000000000619a4	ldr	w0, [x8, #0xf0]
00000000000619a8	bl	__Z16AtomTypeToTEJust8AtomType
00000000000619ac	b	0x619c8
00000000000619b0	ldr	x8, [x20]
00000000000619b4	ldr	x8, [x8, #0x50]
00000000000619b8	mov	x0, x20
00000000000619bc	mov	w1, #0x80c
00000000000619c0	blr	x8
00000000000619c4	bl	__ZNK9CDVariant5AsIntEv
00000000000619c8	strb	w0, [x19, #0x28]
00000000000619cc	ldr	x8, [x19, #0x18]
00000000000619d0	ldr	x0, [x8, #0x70]
00000000000619d4	bl	__ZNK4Page19GetActiveTextEditorEv
00000000000619d8	str	x0, [x19, #0x20]
00000000000619dc	cbz	x0, 0x619ec
00000000000619e0	ldr	x8, [x0]
00000000000619e4	ldr	x8, [x8, #0x138]
00000000000619e8	blr	x8
00000000000619ec	str	w0, [x19, #0x2c]
00000000000619f0	mov	x0, x19
00000000000619f4	ldp	x29, x30, [sp, #0x10]
00000000000619f8	ldp	x20, x19, [sp], #0x20
00000000000619fc	ret
0000000000061a00	mov	x20, x0
0000000000061a04	mov	x0, x19
0000000000061a08	bl	__ZN11UndoCommandD2Ev
0000000000061a0c	mov	x0, x20
0000000000061a10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTextJust::~UndoTextJust()`

- **符号原名**：`__ZN12UndoTextJustD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000061d28	stp	x29, x30, [sp, #-0x10]!
0000000000061d2c	mov	x29, sp
0000000000061d30	bl	__ZN11UndoCommandD2Ev
0000000000061d34	ldp	x29, x30, [sp], #0x10
0000000000061d38	b	0x5759a4 ; symbol stub for: __ZdlPv
```


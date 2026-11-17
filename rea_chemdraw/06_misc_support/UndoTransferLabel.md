# 类反汇编规范：`UndoTransferLabel`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTransferLabel::UndoTransferLabel(CDAtom*, CDAtom*)` | 16 | Medium |
| `UndoTransferLabel::UndoTransferLabel(CDAtom*, CDAtom*)` | 16 | Medium |
| `UndoTransferLabel::Perform()` | 87 | Complex |
| `UndoTransferLabel::~UndoTransferLabel()` | 1 | Trivial/Inline |
| `UndoTransferLabel::~UndoTransferLabel()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTransferLabel::Perform()`

- **符号原名**：`__ZN17UndoTransferLabel7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
000000000046ef48	stp	x22, x21, [sp, #-0x30]!
000000000046ef4c	stp	x20, x19, [sp, #0x10]
000000000046ef50	stp	x29, x30, [sp, #0x20]
000000000046ef54	add	x29, sp, #0x20
000000000046ef58	mov	x19, x0
000000000046ef5c	mov	w0, #0x28
000000000046ef60	bl	0x5759bc ; symbol stub for: __Znwm
000000000046ef64	mov	x20, x0
000000000046ef68	ldp	x22, x21, [x19, #0x18]
000000000046ef6c	ldr	x8, [x21, #0x70]
000000000046ef70	ldr	x1, [x8, #0x8]
000000000046ef74	mov	w2, #0xcc
000000000046ef78	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000046ef7c	adrp	x8, 571 ; 0x6a9000
000000000046ef80	add	x8, x8, #0x108
000000000046ef84	str	x8, [x20]
000000000046ef88	stp	x21, x22, [x20, #0x18]
000000000046ef8c	mov	w21, #0x1
000000000046ef90	mov	x0, x19
000000000046ef94	mov	x1, x20
000000000046ef98	mov	w2, #0x1
000000000046ef9c	bl	__ZN11UndoCommand12UndoByObjectEPS_b
000000000046efa0	ldr	x0, [x19, #0x18]
000000000046efa4	ldr	x8, [x0]
000000000046efa8	ldr	x8, [x8, #0xb0]
000000000046efac	blr	x8
000000000046efb0	ldp	x8, x1, [x19, #0x18]
000000000046efb4	ldr	x20, [x8, #0xf8]
000000000046efb8	ldr	w22, [x8, #0xf0]
000000000046efbc	cbz	x20, 0x46eff4
000000000046efc0	mov	x0, x20
000000000046efc4	bl	__ZN6CDText7SetAtomEP6CDAtom
000000000046efc8	ldp	x8, x1, [x19, #0x18]
000000000046efcc	str	x20, [x1, #0xf8]
000000000046efd0	str	w22, [x1, #0xf0]
000000000046efd4	str	xzr, [x8, #0xf8]
000000000046efd8	str	w21, [x8, #0xf0]
000000000046efdc	ldr	x8, [x1, #0x18]
000000000046efe0	cbz	x8, 0x46f008
000000000046efe4	ldr	x8, [x20, #0x18]
000000000046efe8	cbnz	x8, 0x46f044
000000000046efec	ldrb	w8, [x20, #0x20]
000000000046eff0	b	0x46f014
000000000046eff4	str	xzr, [x1, #0xf8]
000000000046eff8	str	w22, [x1, #0xf0]
000000000046effc	str	xzr, [x8, #0xf8]
000000000046f000	str	w21, [x8, #0xf0]
000000000046f004	b	0x46f044
000000000046f008	ldrb	w8, [x1, #0x20]
000000000046f00c	ldr	x9, [x20, #0x18]
000000000046f010	cbz	x9, 0x46f070
000000000046f014	cbnz	w8, 0x46f044
000000000046f018	ldr	x8, [x20]
000000000046f01c	ldr	x8, [x8, #0x10]
000000000046f020	mov	x0, x20
000000000046f024	mov	w1, #0x1
000000000046f028	blr	x8
000000000046f02c	ldr	x0, [x19, #0x20]
000000000046f030	ldr	x8, [x0]
000000000046f034	ldr	x8, [x8, #0x10]
000000000046f038	mov	w1, #0x1
000000000046f03c	blr	x8
000000000046f040	ldr	x1, [x19, #0x20]
000000000046f044	ldr	x8, [x1]
000000000046f048	ldr	x8, [x8, #0x348]
000000000046f04c	mov	x0, x1
000000000046f050	blr	x8
000000000046f054	ldr	x0, [x19, #0x18]
000000000046f058	ldr	x8, [x0]
000000000046f05c	ldr	x1, [x8, #0x348]
000000000046f060	ldp	x29, x30, [sp, #0x20]
000000000046f064	ldp	x20, x19, [sp, #0x10]
000000000046f068	ldp	x22, x21, [sp], #0x30
000000000046f06c	br	x1
000000000046f070	cmp	w8, #0x0
000000000046f074	cset	w8, ne
000000000046f078	ldrb	w9, [x20, #0x20]
000000000046f07c	cmp	w9, #0x0
000000000046f080	cset	w9, ne
000000000046f084	eor	w8, w8, w9
000000000046f088	tbnz	w8, #0x0, 0x46f018
000000000046f08c	b	0x46f044
000000000046f090	mov	x19, x0
000000000046f094	mov	x0, x20
000000000046f098	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046f09c	mov	x0, x19
000000000046f0a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTransferLabel::UndoTransferLabel(CDAtom*, CDAtom*)`

- **符号原名**：`__ZN17UndoTransferLabelC2EP6CDAtomS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000046eec8	stp	x20, x19, [sp, #-0x20]!
000000000046eecc	stp	x29, x30, [sp, #0x10]
000000000046eed0	add	x29, sp, #0x10
000000000046eed4	mov	x19, x2
000000000046eed8	mov	x20, x1
000000000046eedc	ldr	x8, [x1, #0x70]
000000000046eee0	ldr	x1, [x8, #0x8]
000000000046eee4	mov	w2, #0xcc
000000000046eee8	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000046eeec	adrp	x8, 571 ; 0x6a9000
000000000046eef0	add	x8, x8, #0x108
000000000046eef4	str	x8, [x0]
000000000046eef8	stp	x20, x19, [x0, #0x18]
000000000046eefc	ldp	x29, x30, [sp, #0x10]
000000000046ef00	ldp	x20, x19, [sp], #0x20
000000000046ef04	ret
```

### `UndoTransferLabel::UndoTransferLabel(CDAtom*, CDAtom*)`

- **符号原名**：`__ZN17UndoTransferLabelC1EP6CDAtomS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000046ef08	stp	x20, x19, [sp, #-0x20]!
000000000046ef0c	stp	x29, x30, [sp, #0x10]
000000000046ef10	add	x29, sp, #0x10
000000000046ef14	mov	x19, x2
000000000046ef18	mov	x20, x1
000000000046ef1c	ldr	x8, [x1, #0x70]
000000000046ef20	ldr	x1, [x8, #0x8]
000000000046ef24	mov	w2, #0xcc
000000000046ef28	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000046ef2c	adrp	x8, 571 ; 0x6a9000
000000000046ef30	add	x8, x8, #0x108
000000000046ef34	str	x8, [x0]
000000000046ef38	stp	x20, x19, [x0, #0x18]
000000000046ef3c	ldp	x29, x30, [sp, #0x10]
000000000046ef40	ldp	x20, x19, [sp], #0x20
000000000046ef44	ret
```

### `UndoTransferLabel::~UndoTransferLabel()`

- **符号原名**：`__ZN17UndoTransferLabelD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000046f44c	stp	x29, x30, [sp, #-0x10]!
000000000046f450	mov	x29, sp
000000000046f454	bl	__ZN11UndoCommandD2Ev
000000000046f458	ldp	x29, x30, [sp], #0x10
000000000046f45c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


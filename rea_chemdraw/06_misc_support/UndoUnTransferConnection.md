# 类反汇编规范：`UndoUnTransferConnection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoUnTransferConnection::UndoUnTransferConnection(CDBond*)` | 62 | Complex |
| `UndoUnTransferConnection::~UndoUnTransferConnection()` | 1 | Trivial/Inline |
| `UndoUnTransferConnection::~UndoUnTransferConnection()` | 5 | Medium |
| `UndoUnTransferConnection::Perform()` | 31 | Medium |
| `UndoUnTransferConnection::~UndoUnTransferConnection()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoUnTransferConnection::UndoUnTransferConnection(CDBond*)`

- **符号原名**：`__ZN24UndoUnTransferConnectionC2EP6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000002add98	stp	x22, x21, [sp, #-0x30]!
00000000002add9c	stp	x20, x19, [sp, #0x10]
00000000002adda0	stp	x29, x30, [sp, #0x20]
00000000002adda4	add	x29, sp, #0x20
00000000002adda8	mov	x22, x1
00000000002addac	mov	x19, x0
00000000002addb0	ldr	x8, [x1, #0x70]
00000000002addb4	ldr	x1, [x8, #0x8]
00000000002addb8	mov	w2, #0xf4
00000000002addbc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002addc0	adrp	x8, 1003 ; 0x698000
00000000002addc4	add	x8, x8, #0x960
00000000002addc8	add	x8, x8, #0x10
00000000002addcc	str	x8, [x0]
00000000002addd0	movi.2d	v0, #0000000000000000
00000000002addd4	mov	x20, x0
00000000002addd8	str	q0, [x20, #0x38]!
00000000002adddc	add	x21, x0, #0x50
00000000002adde0	stur	q0, [x0, #0x48]
00000000002adde4	stur	q0, [x0, #0x58]
00000000002adde8	ldp	x0, x8, [x22, #0xf0]
00000000002addec	stp	x22, x0, [x19, #0x18]
00000000002addf0	str	x8, [x19, #0x28]
00000000002addf4	ldr	w8, [x22, #0x100]
00000000002addf8	strb	w8, [x19, #0x30]
00000000002addfc	ldr	w8, [x22, #0x104]
00000000002ade00	strb	w8, [x19, #0x31]
00000000002ade04	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002ade08	cmp	x20, x0
00000000002ade0c	b.eq	0x2ade24
00000000002ade10	ldp	x1, x2, [x0]
00000000002ade14	sub	x8, x2, x1
00000000002ade18	asr	x3, x8, #3
00000000002ade1c	mov	x0, x20
00000000002ade20	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000002ade24	ldr	x0, [x19, #0x28]
00000000002ade28	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002ade2c	cmp	x21, x0
00000000002ade30	b.eq	0x2ade48
00000000002ade34	ldp	x1, x2, [x0]
00000000002ade38	sub	x8, x2, x1
00000000002ade3c	asr	x3, x8, #3
00000000002ade40	mov	x0, x21
00000000002ade44	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000002ade48	mov	x0, x19
00000000002ade4c	ldp	x29, x30, [sp, #0x20]
00000000002ade50	ldp	x20, x19, [sp, #0x10]
00000000002ade54	ldp	x22, x21, [sp], #0x30
00000000002ade58	ret
00000000002ade5c	mov	x22, x0
00000000002ade60	ldr	x0, [x21]
00000000002ade64	cbz	x0, 0x2ade70
00000000002ade68	str	x0, [x19, #0x58]
00000000002ade6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ade70	ldr	x0, [x20]
00000000002ade74	cbz	x0, 0x2ade80
00000000002ade78	str	x0, [x19, #0x40]
00000000002ade7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ade80	mov	x0, x19
00000000002ade84	bl	__ZN11UndoCommandD2Ev
00000000002ade88	mov	x0, x22
00000000002ade8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoUnTransferConnection::Perform()`

- **符号原名**：`__ZN24UndoUnTransferConnection7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000002adea8	stp	x20, x19, [sp, #-0x20]!
00000000002adeac	stp	x29, x30, [sp, #0x10]
00000000002adeb0	add	x29, sp, #0x10
00000000002adeb4	mov	x19, x0
00000000002adeb8	ldr	x0, [x0, #0x18]
00000000002adebc	ldr	x2, [x19, #0x20]
00000000002adec0	ldr	x1, [x0, #0xf0]
00000000002adec4	cmp	x1, x2
00000000002adec8	b.eq	0x2aded8
00000000002adecc	mov	x3, #0x0
00000000002aded0	bl	__ZN6CDBond18TransferConnectionEP6CDAtomS1_PS_
00000000002aded4	ldr	x0, [x19, #0x18]
00000000002aded8	ldr	x1, [x0, #0xf8]
00000000002adedc	ldr	x2, [x19, #0x28]
00000000002adee0	cmp	x1, x2
00000000002adee4	b.eq	0x2adef4
00000000002adee8	mov	x3, #0x0
00000000002adeec	bl	__ZN6CDBond18TransferConnectionEP6CDAtomS1_PS_
00000000002adef0	ldr	x0, [x19, #0x18]
00000000002adef4	ldrsb	w8, [x19, #0x30]
00000000002adef8	str	w8, [x0, #0x100]
00000000002adefc	ldrsb	w8, [x19, #0x31]
00000000002adf00	str	w8, [x0, #0x104]
00000000002adf04	ldr	x0, [x19, #0x20]
00000000002adf08	add	x1, x19, #0x38
00000000002adf0c	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
00000000002adf10	ldr	x0, [x19, #0x28]
00000000002adf14	add	x1, x19, #0x50
00000000002adf18	ldp	x29, x30, [sp, #0x10]
00000000002adf1c	ldp	x20, x19, [sp], #0x20
00000000002adf20	b	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
```

### `UndoUnTransferConnection::~UndoUnTransferConnection()`

- **符号原名**：`__ZN24UndoUnTransferConnectionD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000002adf24	stp	x20, x19, [sp, #-0x20]!
00000000002adf28	stp	x29, x30, [sp, #0x10]
00000000002adf2c	add	x29, sp, #0x10
00000000002adf30	mov	x19, x0
00000000002adf34	adrp	x8, 1003 ; 0x698000
00000000002adf38	add	x8, x8, #0x960
00000000002adf3c	add	x8, x8, #0x10
00000000002adf40	str	x8, [x0]
00000000002adf44	ldr	x0, [x0, #0x50]
00000000002adf48	cbz	x0, 0x2adf54
00000000002adf4c	str	x0, [x19, #0x58]
00000000002adf50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002adf54	ldr	x0, [x19, #0x38]
00000000002adf58	cbz	x0, 0x2adf64
00000000002adf5c	str	x0, [x19, #0x40]
00000000002adf60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002adf64	mov	x0, x19
00000000002adf68	ldp	x29, x30, [sp, #0x10]
00000000002adf6c	ldp	x20, x19, [sp], #0x20
00000000002adf70	b	__ZN11UndoCommandD2Ev
```

### `UndoUnTransferConnection::~UndoUnTransferConnection()`

- **符号原名**：`__ZN24UndoUnTransferConnectionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002ade94	stp	x29, x30, [sp, #-0x10]!
00000000002ade98	mov	x29, sp
00000000002ade9c	bl	__ZN24UndoUnTransferConnectionD2Ev
00000000002adea0	ldp	x29, x30, [sp], #0x10
00000000002adea4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`UndoTitleText`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTitleText::Perform()` | 29 | Medium |
| `UndoTitleText::UndoTitleText(CDText*)` | 1 | Trivial/Inline |
| `UndoTitleText::UndoTitleText(CDText*)` | 60 | Complex |
| `UndoTitleText::~UndoTitleText()` | 1 | Trivial/Inline |
| `UndoTitleText::~UndoTitleText()` | 5 | Medium |
| `UndoTitleText::~UndoTitleText()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTitleText::UndoTitleText(CDText*)`

- **符号原名**：`__ZN13UndoTitleTextC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
0000000000346a54	stp	x22, x21, [sp, #-0x30]!
0000000000346a58	stp	x20, x19, [sp, #0x10]
0000000000346a5c	stp	x29, x30, [sp, #0x20]
0000000000346a60	add	x29, sp, #0x20
0000000000346a64	mov	x22, x1
0000000000346a68	mov	x19, x0
0000000000346a6c	ldr	x8, [x1, #0x70]
0000000000346a70	ldr	x1, [x8, #0x8]
0000000000346a74	mov	w2, #0xd2
0000000000346a78	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000346a7c	adrp	x8, 857 ; 0x69f000
0000000000346a80	add	x8, x8, #0x148
0000000000346a84	str	x8, [x0]
0000000000346a88	str	x22, [x0, #0x18]
0000000000346a8c	mov	x20, x0
0000000000346a90	str	xzr, [x20, #0x20]!
0000000000346a94	stp	xzr, xzr, [x0, #0x28]
0000000000346a98	add	x21, x0, #0x38
0000000000346a9c	ldrsb	w8, [x22, #0x107]
0000000000346aa0	tbnz	w8, #0x1f, 0x346abc
0000000000346aa4	add	x8, x22, #0xf0
0000000000346aa8	ldr	q0, [x8]
0000000000346aac	ldr	x8, [x8, #0x10]
0000000000346ab0	str	x8, [x21, #0x10]
0000000000346ab4	str	q0, [x21]
0000000000346ab8	b	0x346ac8
0000000000346abc	ldp	x1, x2, [x22, #0xf0]
0000000000346ac0	mov	x0, x21
0000000000346ac4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000346ac8	add	x8, x22, #0x108
0000000000346acc	cmp	x20, x8
0000000000346ad0	b.eq	0x346af4
0000000000346ad4	ldp	x1, x2, [x22, #0x108]
0000000000346ad8	sub	x8, x2, x1
0000000000346adc	asr	x8, x8, #3
0000000000346ae0	mov	x9, #-0x3333333333333334
0000000000346ae4	movk	x9, #0xcccd
0000000000346ae8	mul	x3, x8, x9
0000000000346aec	mov	x0, x20
0000000000346af0	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000346af4	mov	x0, x19
0000000000346af8	ldp	x29, x30, [sp, #0x20]
0000000000346afc	ldp	x20, x19, [sp, #0x10]
0000000000346b00	ldp	x22, x21, [sp], #0x30
0000000000346b04	ret
0000000000346b08	mov	x22, x0
0000000000346b0c	b	0x346b24
0000000000346b10	mov	x22, x0
0000000000346b14	ldrsb	w8, [x19, #0x4f]
0000000000346b18	tbz	w8, #0x1f, 0x346b24
0000000000346b1c	ldr	x0, [x21]
0000000000346b20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000346b24	ldr	x0, [x20]
0000000000346b28	cbz	x0, 0x346b34
0000000000346b2c	str	x0, [x19, #0x28]
0000000000346b30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000346b34	mov	x0, x19
0000000000346b38	bl	__ZN11UndoCommandD2Ev
0000000000346b3c	mov	x0, x22
0000000000346b40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTitleText::Perform()`

- **符号原名**：`__ZN13UndoTitleText7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000003469dc	stp	x20, x19, [sp, #-0x20]!
00000000003469e0	stp	x29, x30, [sp, #0x10]
00000000003469e4	add	x29, sp, #0x10
00000000003469e8	mov	x19, x0
00000000003469ec	mov	w0, #0x50
00000000003469f0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003469f4	mov	x20, x0
00000000003469f8	ldr	x1, [x19, #0x18]
00000000003469fc	bl	__ZN13UndoTitleTextC2EP6CDText
0000000000346a00	mov	x0, x19
0000000000346a04	mov	x1, x20
0000000000346a08	mov	w2, #0x1
0000000000346a0c	bl	__ZN11UndoCommand12UndoByObjectEPS_b
0000000000346a10	ldr	x0, [x19, #0x18]
0000000000346a14	add	x1, x19, #0x20
0000000000346a18	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
0000000000346a1c	ldr	x0, [x19, #0x18]
0000000000346a20	add	x1, x19, #0x38
0000000000346a24	ldr	x8, [x0]
0000000000346a28	ldr	x3, [x8, #0x480]
0000000000346a2c	mov	w2, #0x0
0000000000346a30	ldp	x29, x30, [sp, #0x10]
0000000000346a34	ldp	x20, x19, [sp], #0x20
0000000000346a38	br	x3
0000000000346a3c	mov	x19, x0
0000000000346a40	mov	x0, x20
0000000000346a44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000346a48	mov	x0, x19
0000000000346a4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTitleText::~UndoTitleText()`

- **符号原名**：`__ZN13UndoTitleTextD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000346b5c	stp	x20, x19, [sp, #-0x20]!
0000000000346b60	stp	x29, x30, [sp, #0x10]
0000000000346b64	add	x29, sp, #0x10
0000000000346b68	mov	x19, x0
0000000000346b6c	adrp	x8, 857 ; 0x69f000
0000000000346b70	add	x8, x8, #0x148
0000000000346b74	str	x8, [x0]
0000000000346b78	ldrsb	w8, [x0, #0x4f]
0000000000346b7c	tbz	w8, #0x1f, 0x346b88
0000000000346b80	ldr	x0, [x19, #0x38]
0000000000346b84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000346b88	ldr	x0, [x19, #0x20]
0000000000346b8c	cbz	x0, 0x346b98
0000000000346b90	str	x0, [x19, #0x28]
0000000000346b94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000346b98	mov	x0, x19
0000000000346b9c	ldp	x29, x30, [sp, #0x10]
0000000000346ba0	ldp	x20, x19, [sp], #0x20
0000000000346ba4	b	__ZN11UndoCommandD2Ev
```

### `UndoTitleText::~UndoTitleText()`

- **符号原名**：`__ZN13UndoTitleTextD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000346b48	stp	x29, x30, [sp, #-0x10]!
0000000000346b4c	mov	x29, sp
0000000000346b50	bl	__ZN13UndoTitleTextD2Ev
0000000000346b54	ldp	x29, x30, [sp], #0x10
0000000000346b58	b	0x5759a4 ; symbol stub for: __ZdlPv
```


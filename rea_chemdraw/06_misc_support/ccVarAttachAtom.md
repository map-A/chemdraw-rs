# 类反汇编规范：`ccVarAttachAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccVarAttachAtom::Validate(ccValidationPacket&, int)` | 109 | Complex |
| `ccVarAttachAtom::ccVarAttachAtom()` | 23 | Medium |
| `ccVarAttachAtom::ccVarAttachAtom()` | 1 | Trivial/Inline |
| `ccVarAttachAtom::ccVarAttachAtom(ccAtom const&)` | 21 | Medium |
| `ccVarAttachAtom::ccVarAttachAtom(ccAtom const&)` | 1 | Trivial/Inline |
| `ccVarAttachAtom::ccVarAttachAtom(ccSet const&, double, double)` | 22 | Medium |
| `ccVarAttachAtom::ccVarAttachAtom(ccSet const&, double, double)` | 1 | Trivial/Inline |
| `ccVarAttachAtom::~ccVarAttachAtom()` | 12 | Medium |
| `ccVarAttachAtom::~ccVarAttachAtom()` | 12 | Medium |
| `ccVarAttachAtom::~ccVarAttachAtom()` | 13 | Medium |
| `ccVarAttachAtom::ccVarAttachAtom(ccVarAttachAtom const&)` | 20 | Medium |
| `ccVarAttachAtom::ccVarAttachAtom(ccVarAttachAtom const&)` | 1 | Trivial/Inline |
| `ccVarAttachAtom::OnChangeExternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)` | 40 | Complex |
| `ccVarAttachAtom::OnChangeExternalAtomNumbering(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 28 | Medium |
| `ccVarAttachAtom::OnChangeExternalAtomNumbering(int, ccSet const&)` | 23 | Medium |
| `ccVarAttachAtom::ObjType() const` | 2 | Trivial/Inline |
| `ccVarAttachAtom::Clone() const` | 18 | Medium |
| `ccVarAttachAtom::IsVarAttach() const` | 2 | Trivial/Inline |
| `ccVarAttachAtom::IsDummy() const` | 2 | Trivial/Inline |
| `ccVarAttachAtom::MightChangeExternalAtomNumbering() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccVarAttachAtom::Validate(ccValidationPacket&, int)`

- **符号原名**：`__ZN15ccVarAttachAtom8ValidateER18ccValidationPacketi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000006b29ac	sub	sp, sp, #0xb0
00000000006b29b0	stp	x24, x23, [sp, #0x70]
00000000006b29b4	stp	x22, x21, [sp, #0x80]
00000000006b29b8	stp	x20, x19, [sp, #0x90]
00000000006b29bc	stp	x29, x30, [sp, #0xa0]
00000000006b29c0	add	x29, sp, #0xa0
00000000006b29c4	mov	x21, x2
00000000006b29c8	mov	x19, x1
00000000006b29cc	mov	x23, x0
00000000006b29d0	ldr	x8, [x0]
00000000006b29d4	ldr	x8, [x8, #0xa0]
00000000006b29d8	blr	x8
00000000006b29dc	mov	x20, x19
00000000006b29e0	ldr	x8, [x20, #0x18]!
00000000006b29e4	cbz	x8, 0x6b29f0
00000000006b29e8	mov	x22, x0
00000000006b29ec	b	0x6b2b14
00000000006b29f0	ldr	w24, [x23, #0x14]
00000000006b29f4	cmp	w24, #0xe9
00000000006b29f8	b.ne	0x6b2a2c
00000000006b29fc	add	x22, x23, #0x60
00000000006b2a00	mov	x0, x22
00000000006b2a04	bl	__ZNK5ccSet7LastMemEv
00000000006b2a08	mov	x23, x0
00000000006b2a0c	ldr	x0, [x19, #0x8]
00000000006b2a10	ldr	x8, [x0]
00000000006b2a14	ldr	x8, [x8, #0x130]
00000000006b2a18	blr	x8
00000000006b2a1c	cmp	w23, w0
00000000006b2a20	b.ge	0x6b2a88
00000000006b2a24	mov	w22, #0x1
00000000006b2a28	b	0x6b2b14
00000000006b2a2c	ldrb	w8, [x19, #0x10]
00000000006b2a30	cbz	w8, 0x6b2a48
00000000006b2a34	mov	w8, #0xe9
00000000006b2a38	str	w8, [x23, #0x14]
00000000006b2a3c	ldr	x8, [x19, #0x20]
00000000006b2a40	mov	w9, #0x1
00000000006b2a44	strb	w9, [x8]
00000000006b2a48	mov	w0, #0x60
00000000006b2a4c	bl	0x889298 ; symbol stub for: __Znwm
00000000006b2a50	mov	x22, x0
00000000006b2a54	mov	w8, #0xe9
00000000006b2a58	stp	x24, x8, [sp, #0x8]
00000000006b2a5c	str	x21, [sp]
00000000006b2a60	adrp	x1, 650 ; 0x93c000
00000000006b2a64	add	x1, x1, #0x6fa ; literal pool for: "(Prog Err) Variable attachment node %d had type %d (not %d)"
00000000006b2a68	bl	__ZN5ccErrC1EPKcz
00000000006b2a6c	mov	x0, x20
00000000006b2a70	mov	x1, x22
00000000006b2a74	bl	__Z6SetFREPP5ccErrS0_
00000000006b2a78	ldrb	w8, [x19, #0x10]
00000000006b2a7c	cmp	w8, #0x0
00000000006b2a80	cset	w22, ne
00000000006b2a84	b	0x6b2b14
00000000006b2a88	mov	w0, #0x60
00000000006b2a8c	bl	0x889298 ; symbol stub for: __Znwm
00000000006b2a90	mov	x23, x0
00000000006b2a94	mov	x0, x22
00000000006b2a98	bl	__ZNK5ccSet7LastMemEv
00000000006b2a9c	stp	x21, x0, [sp]
00000000006b2aa0	adrp	x1, 650 ; 0x93c000
00000000006b2aa4	add	x1, x1, #0x736 ; literal pool for: "Variable attachment atom [%d] references non-existent atom %d"
00000000006b2aa8	mov	x0, x23
00000000006b2aac	bl	__ZN5ccErrC1EPKcz
00000000006b2ab0	mov	x0, x20
00000000006b2ab4	mov	x1, x23
00000000006b2ab8	bl	__Z6SetFREPP5ccErrS0_
00000000006b2abc	ldrb	w8, [x19, #0x10]
00000000006b2ac0	cbz	w8, 0x6b2b10
00000000006b2ac4	ldr	x0, [x19, #0x8]
00000000006b2ac8	ldr	x8, [x0]
00000000006b2acc	ldr	x8, [x8, #0x130]
00000000006b2ad0	blr	x8
00000000006b2ad4	mov	x1, x0
00000000006b2ad8	add	x0, sp, #0x18
00000000006b2adc	bl	__ZN5ccSetC1Ei
00000000006b2ae0	add	x0, sp, #0x18
00000000006b2ae4	mov	w1, #-0x1
00000000006b2ae8	bl	__ZN5ccSet4FillEi
00000000006b2aec	add	x1, sp, #0x18
00000000006b2af0	mov	x0, x22
00000000006b2af4	bl	__ZN5ccSetaNERKS_
00000000006b2af8	ldr	x8, [x19, #0x20]
00000000006b2afc	mov	w22, #0x1
00000000006b2b00	strb	w22, [x8]
00000000006b2b04	add	x0, sp, #0x18
00000000006b2b08	bl	__ZN5ccSetD1Ev
00000000006b2b0c	b	0x6b2b14
00000000006b2b10	mov	w22, #0x0
00000000006b2b14	mov	x0, x22
00000000006b2b18	ldp	x29, x30, [sp, #0xa0]
00000000006b2b1c	ldp	x20, x19, [sp, #0x90]
00000000006b2b20	ldp	x22, x21, [sp, #0x80]
00000000006b2b24	ldp	x24, x23, [sp, #0x70]
00000000006b2b28	add	sp, sp, #0xb0
00000000006b2b2c	ret
00000000006b2b30	mov	x19, x0
00000000006b2b34	add	x0, sp, #0x18
00000000006b2b38	bl	__ZN5ccSetD1Ev
00000000006b2b3c	b	0x6b2b58
00000000006b2b40	mov	x19, x0
00000000006b2b44	mov	x0, x23
00000000006b2b48	b	0x6b2b54
00000000006b2b4c	mov	x19, x0
00000000006b2b50	mov	x0, x22
00000000006b2b54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b2b58	mov	x0, x19
00000000006b2b5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVarAttachAtom::OnChangeExternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN15ccVarAttachAtom29OnChangeExternalAtomNumberingERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000006b40d8	sub	sp, sp, #0xd0
00000000006b40dc	stp	x20, x19, [sp, #0xb0]
00000000006b40e0	stp	x29, x30, [sp, #0xc0]
00000000006b40e4	add	x29, sp, #0xc0
00000000006b40e8	mov	x20, x1
00000000006b40ec	add	x19, x0, #0x60
00000000006b40f0	add	x0, sp, #0x58
00000000006b40f4	mov	x1, x19
00000000006b40f8	bl	__ZN5ccSetC1ERKS_
00000000006b40fc	mov	x8, sp
00000000006b4100	mov	x0, x19
00000000006b4104	mov	x1, x20
00000000006b4108	mov	w2, #-0x1
00000000006b410c	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
00000000006b4110	mov	x1, sp
00000000006b4114	mov	x0, x19
00000000006b4118	bl	__ZN5ccSetaSERKS_
00000000006b411c	mov	x0, sp
00000000006b4120	bl	__ZN5ccSetD1Ev
00000000006b4124	add	x1, sp, #0x58
00000000006b4128	mov	x0, x19
00000000006b412c	bl	__ZNK5ccSeteqERKS_
00000000006b4130	eor	w19, w0, #0x1
00000000006b4134	add	x0, sp, #0x58
00000000006b4138	bl	__ZN5ccSetD1Ev
00000000006b413c	mov	x0, x19
00000000006b4140	ldp	x29, x30, [sp, #0xc0]
00000000006b4144	ldp	x20, x19, [sp, #0xb0]
00000000006b4148	add	sp, sp, #0xd0
00000000006b414c	ret
00000000006b4150	b	0x6b4164
00000000006b4154	mov	x19, x0
00000000006b4158	mov	x0, sp
00000000006b415c	bl	__ZN5ccSetD1Ev
00000000006b4160	b	0x6b4168
00000000006b4164	mov	x19, x0
00000000006b4168	add	x0, sp, #0x58
00000000006b416c	bl	__ZN5ccSetD1Ev
00000000006b4170	mov	x0, x19
00000000006b4174	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVarAttachAtom::OnChangeExternalAtomNumbering(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN15ccVarAttachAtom29OnChangeExternalAtomNumberingERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006b4178	sub	sp, sp, #0x80
00000000006b417c	stp	x20, x19, [sp, #0x60]
00000000006b4180	stp	x29, x30, [sp, #0x70]
00000000006b4184	add	x29, sp, #0x70
00000000006b4188	mov	x20, x1
00000000006b418c	add	x19, x0, #0x60
00000000006b4190	add	x0, sp, #0x8
00000000006b4194	mov	x1, x19
00000000006b4198	bl	__ZN5ccSetC1ERKS_
00000000006b419c	mov	x0, x19
00000000006b41a0	mov	x1, x20
00000000006b41a4	bl	__Z8RemapSetR5ccSetRKNSt3__13mapIiiNS1_4lessIiEENS1_9allocatorINS1_4pairIKiiEEEEEE
00000000006b41a8	add	x1, sp, #0x8
00000000006b41ac	mov	x0, x19
00000000006b41b0	bl	__ZNK5ccSeteqERKS_
00000000006b41b4	eor	w19, w0, #0x1
00000000006b41b8	add	x0, sp, #0x8
00000000006b41bc	bl	__ZN5ccSetD1Ev
00000000006b41c0	mov	x0, x19
00000000006b41c4	ldp	x29, x30, [sp, #0x70]
00000000006b41c8	ldp	x20, x19, [sp, #0x60]
00000000006b41cc	add	sp, sp, #0x80
00000000006b41d0	ret
00000000006b41d4	mov	x19, x0
00000000006b41d8	add	x0, sp, #0x8
00000000006b41dc	bl	__ZN5ccSetD1Ev
00000000006b41e0	mov	x0, x19
00000000006b41e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVarAttachAtom::ccVarAttachAtom()`

- **符号原名**：`__ZN15ccVarAttachAtomC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006b3edc	stp	x20, x19, [sp, #-0x20]!
00000000006b3ee0	stp	x29, x30, [sp, #0x10]
00000000006b3ee4	add	x29, sp, #0x10
00000000006b3ee8	mov	x19, x0
00000000006b3eec	movi	d0, #0000000000000000
00000000006b3ef0	movi	d1, #0000000000000000
00000000006b3ef4	movi	d2, #0000000000000000
00000000006b3ef8	mov	w1, #0xe9
00000000006b3efc	bl	__ZN6ccAtomC2Eiddd
00000000006b3f00	adrp	x8, 802 ; 0x9d5000
00000000006b3f04	add	x8, x8, #0x830
00000000006b3f08	str	x8, [x0], #0x60
00000000006b3f0c	mov	w1, #-0x1
00000000006b3f10	bl	__ZN5ccSetC1Ei
00000000006b3f14	mov	x0, x19
00000000006b3f18	ldp	x29, x30, [sp, #0x10]
00000000006b3f1c	ldp	x20, x19, [sp], #0x20
00000000006b3f20	ret
00000000006b3f24	mov	x20, x0
00000000006b3f28	mov	x0, x19
00000000006b3f2c	bl	__ZN6ccAtomD2Ev
00000000006b3f30	mov	x0, x20
00000000006b3f34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVarAttachAtom::OnChangeExternalAtomNumbering(int, ccSet const&)`

- **符号原名**：`__ZN15ccVarAttachAtom29OnChangeExternalAtomNumberingEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006b42e8	stp	x22, x21, [sp, #-0x30]!
00000000006b42ec	stp	x20, x19, [sp, #0x10]
00000000006b42f0	stp	x29, x30, [sp, #0x20]
00000000006b42f4	add	x29, sp, #0x20
00000000006b42f8	mov	x19, x2
00000000006b42fc	mov	x22, x1
00000000006b4300	add	x20, x0, #0x60
00000000006b4304	mov	x0, x20
00000000006b4308	bl	__ZNK5ccSet5IsMemEi
00000000006b430c	mov	x21, x0
00000000006b4310	cbz	w0, 0x6b4330
00000000006b4314	mov	x0, x20
00000000006b4318	mov	x1, x22
00000000006b431c	mov	w2, #0x0
00000000006b4320	bl	__ZN5ccSet6SetMemEib
00000000006b4324	mov	x0, x20
00000000006b4328	mov	x1, x19
00000000006b432c	bl	__ZN5ccSetpLERKS_
00000000006b4330	mov	x0, x21
00000000006b4334	ldp	x29, x30, [sp, #0x20]
00000000006b4338	ldp	x20, x19, [sp, #0x10]
00000000006b433c	ldp	x22, x21, [sp], #0x30
00000000006b4340	ret
```

### `ccVarAttachAtom::ccVarAttachAtom(ccSet const&, double, double)`

- **符号原名**：`__ZN15ccVarAttachAtomC2ERK5ccSetdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006b3f94	stp	x20, x19, [sp, #-0x20]!
00000000006b3f98	stp	x29, x30, [sp, #0x10]
00000000006b3f9c	add	x29, sp, #0x10
00000000006b3fa0	mov	x20, x1
00000000006b3fa4	mov	x19, x0
00000000006b3fa8	movi	d2, #0000000000000000
00000000006b3fac	mov	w1, #0xe9
00000000006b3fb0	bl	__ZN6ccAtomC2Eiddd
00000000006b3fb4	adrp	x8, 802 ; 0x9d5000
00000000006b3fb8	add	x8, x8, #0x830
00000000006b3fbc	str	x8, [x0], #0x60
00000000006b3fc0	mov	x1, x20
00000000006b3fc4	bl	__ZN5ccSetC1ERKS_
00000000006b3fc8	mov	x0, x19
00000000006b3fcc	ldp	x29, x30, [sp, #0x10]
00000000006b3fd0	ldp	x20, x19, [sp], #0x20
00000000006b3fd4	ret
00000000006b3fd8	mov	x20, x0
00000000006b3fdc	mov	x0, x19
00000000006b3fe0	bl	__ZN6ccAtomD2Ev
00000000006b3fe4	mov	x0, x20
00000000006b3fe8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVarAttachAtom::ccVarAttachAtom(ccAtom const&)`

- **符号原名**：`__ZN15ccVarAttachAtomC2ERK6ccAtom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000006b3f3c	stp	x20, x19, [sp, #-0x20]!
00000000006b3f40	stp	x29, x30, [sp, #0x10]
00000000006b3f44	add	x29, sp, #0x10
00000000006b3f48	mov	x19, x0
00000000006b3f4c	bl	__ZN6ccAtomC2ERKS_
00000000006b3f50	adrp	x8, 802 ; 0x9d5000
00000000006b3f54	add	x8, x8, #0x830
00000000006b3f58	str	x8, [x0], #0x60
00000000006b3f5c	mov	w1, #-0x1
00000000006b3f60	bl	__ZN5ccSetC1Ei
00000000006b3f64	mov	w8, #0xe9
00000000006b3f68	str	w8, [x19, #0x14]
00000000006b3f6c	mov	x0, x19
00000000006b3f70	ldp	x29, x30, [sp, #0x10]
00000000006b3f74	ldp	x20, x19, [sp], #0x20
00000000006b3f78	ret
00000000006b3f7c	mov	x20, x0
00000000006b3f80	mov	x0, x19
00000000006b3f84	bl	__ZN6ccAtomD2Ev
00000000006b3f88	mov	x0, x20
00000000006b3f8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVarAttachAtom::ccVarAttachAtom(ccVarAttachAtom const&)`

- **符号原名**：`__ZN15ccVarAttachAtomC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000006b4084	stp	x20, x19, [sp, #-0x20]!
00000000006b4088	stp	x29, x30, [sp, #0x10]
00000000006b408c	add	x29, sp, #0x10
00000000006b4090	mov	x20, x1
00000000006b4094	mov	x19, x0
00000000006b4098	bl	__ZN6ccAtomC2ERKS_
00000000006b409c	adrp	x8, 801 ; 0x9d5000
00000000006b40a0	add	x8, x8, #0x830
00000000006b40a4	str	x8, [x0], #0x60
00000000006b40a8	add	x1, x20, #0x60
00000000006b40ac	bl	__ZN5ccSetC1ERKS_
00000000006b40b0	mov	x0, x19
00000000006b40b4	ldp	x29, x30, [sp, #0x10]
00000000006b40b8	ldp	x20, x19, [sp], #0x20
00000000006b40bc	ret
00000000006b40c0	mov	x20, x0
00000000006b40c4	mov	x0, x19
00000000006b40c8	bl	__ZN6ccAtomD2Ev
00000000006b40cc	mov	x0, x20
00000000006b40d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVarAttachAtom::Clone() const`

- **符号原名**：`__ZNK15ccVarAttachAtom5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006be948	stp	x20, x19, [sp, #-0x20]!
00000000006be94c	stp	x29, x30, [sp, #0x10]
00000000006be950	add	x29, sp, #0x10
00000000006be954	mov	x20, x0
00000000006be958	mov	w0, #0xb8
00000000006be95c	bl	0x889298 ; symbol stub for: __Znwm
00000000006be960	mov	x19, x0
00000000006be964	mov	x1, x20
00000000006be968	bl	__ZN15ccVarAttachAtomC2ERKS_
00000000006be96c	mov	x0, x19
00000000006be970	ldp	x29, x30, [sp, #0x10]
00000000006be974	ldp	x20, x19, [sp], #0x20
00000000006be978	ret
00000000006be97c	mov	x20, x0
00000000006be980	mov	x0, x19
00000000006be984	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006be988	mov	x0, x20
00000000006be98c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVarAttachAtom::~ccVarAttachAtom()`

- **符号原名**：`__ZN15ccVarAttachAtomD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006b4050	stp	x20, x19, [sp, #-0x20]!
00000000006b4054	stp	x29, x30, [sp, #0x10]
00000000006b4058	add	x29, sp, #0x10
00000000006b405c	mov	x19, x0
00000000006b4060	adrp	x8, 801 ; 0x9d5000
00000000006b4064	add	x8, x8, #0x830
00000000006b4068	str	x8, [x0], #0x60
00000000006b406c	bl	__ZN5ccSetD1Ev
00000000006b4070	mov	x0, x19
00000000006b4074	bl	__ZN6ccAtomD2Ev
00000000006b4078	ldp	x29, x30, [sp, #0x10]
00000000006b407c	ldp	x20, x19, [sp], #0x20
00000000006b4080	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccVarAttachAtom::~ccVarAttachAtom()`

- **符号原名**：`__ZN15ccVarAttachAtomD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006b3ff0	stp	x20, x19, [sp, #-0x20]!
00000000006b3ff4	stp	x29, x30, [sp, #0x10]
00000000006b3ff8	add	x29, sp, #0x10
00000000006b3ffc	mov	x19, x0
00000000006b4000	adrp	x8, 801 ; 0x9d5000
00000000006b4004	add	x8, x8, #0x830
00000000006b4008	str	x8, [x0], #0x60
00000000006b400c	bl	__ZN5ccSetD1Ev
00000000006b4010	mov	x0, x19
00000000006b4014	ldp	x29, x30, [sp, #0x10]
00000000006b4018	ldp	x20, x19, [sp], #0x20
00000000006b401c	b	__ZN6ccAtomD2Ev
```

### `ccVarAttachAtom::~ccVarAttachAtom()`

- **符号原名**：`__ZN15ccVarAttachAtomD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006b4020	stp	x20, x19, [sp, #-0x20]!
00000000006b4024	stp	x29, x30, [sp, #0x10]
00000000006b4028	add	x29, sp, #0x10
00000000006b402c	mov	x19, x0
00000000006b4030	adrp	x8, 801 ; 0x9d5000
00000000006b4034	add	x8, x8, #0x830
00000000006b4038	str	x8, [x0], #0x60
00000000006b403c	bl	__ZN5ccSetD1Ev
00000000006b4040	mov	x0, x19
00000000006b4044	ldp	x29, x30, [sp, #0x10]
00000000006b4048	ldp	x20, x19, [sp], #0x20
00000000006b404c	b	__ZN6ccAtomD2Ev
```


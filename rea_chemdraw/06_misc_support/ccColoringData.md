# 类反汇编规范：`ccColoringData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccColoringData::MakeText() const` | 128 | Complex |
| `ccColoringData::LoadFromText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 129 | Complex |
| `ccColoringData::AppendColorData(ccColoringData const&)` | 11 | Medium |
| `ccColoringData::AppendRainbow(ccSetArray const&, TransferOwnership)` | 41 | Complex |
| `ccColoringData::AppendRainbow(ccSet const&)` | 27 | Medium |
| `ccColoringData::AllMembers() const` | 52 | Complex |
| `ccColoringData::ApplyDimension(int)` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccColoringData::LoadFromText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN14ccColoringData12LoadFromTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
000000000026d080	sub	sp, sp, #0x1e0
000000000026d084	stp	x28, x27, [sp, #0x190]
000000000026d088	stp	x24, x23, [sp, #0x1a0]
000000000026d08c	stp	x22, x21, [sp, #0x1b0]
000000000026d090	stp	x20, x19, [sp, #0x1c0]
000000000026d094	stp	x29, x30, [sp, #0x1d0]
000000000026d098	add	x29, sp, #0x1d0
000000000026d09c	mov	x19, x2
000000000026d0a0	mov	x21, x1
000000000026d0a4	mov	x20, x0
000000000026d0a8	ldp	x23, x8, [x0]
000000000026d0ac	cmp	x8, x23
000000000026d0b0	b.eq	0x26d0d8
000000000026d0b4	sub	x22, x8, #0x38
000000000026d0b8	mov	x24, x22
000000000026d0bc	ldr	x8, [x24], #-0x38
000000000026d0c0	ldr	x8, [x8]
000000000026d0c4	mov	x0, x22
000000000026d0c8	blr	x8
000000000026d0cc	cmp	x22, x23
000000000026d0d0	mov	x22, x24
000000000026d0d4	b.ne	0x26d0bc
000000000026d0d8	str	x23, [x20, #0x8]
000000000026d0dc	adrp	x2, 1712 ; 0x91d000
000000000026d0e0	add	x2, x2, #0xe33 ; literal pool for: "{}()<>;"
000000000026d0e4	add	x0, sp, #0xb8
000000000026d0e8	mov	x1, x21
000000000026d0ec	mov	w3, #0x0
000000000026d0f0	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
000000000026d0f4	stp	xzr, xzr, [sp, #0xa0]
000000000026d0f8	str	xzr, [sp, #0xb0]
000000000026d0fc	add	x0, sp, #0x60
000000000026d100	mov	w1, #0x0
000000000026d104	mov	x2, x19
000000000026d108	bl	__ZN10ccSetArrayC1Eii
000000000026d10c	mov	w24, #0x1
000000000026d110	mov	x22, #0x6db7
000000000026d114	movk	x22, #0xb6db, lsl #16
000000000026d118	movk	x22, #0xdb6d, lsl #32
000000000026d11c	movk	x22, #0x6db6, lsl #48
000000000026d120	mov	x23, #0x1
000000000026d124	add	x0, sp, #0xb8
000000000026d128	add	x1, sp, #0xa0
000000000026d12c	add	x2, sp, #0x9f
000000000026d130	mov	x3, #0x0
000000000026d134	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
000000000026d138	mov	x21, x0
000000000026d13c	cbz	w0, 0x26d1f4
000000000026d140	ldrb	w8, [sp, #0xb7]
000000000026d144	sxtb	w9, w8
000000000026d148	ldr	x10, [sp, #0xa8]
000000000026d14c	cmp	w9, #0x0
000000000026d150	csel	x8, x10, x8, lt
000000000026d154	cbz	x8, 0x26d124
000000000026d158	tbz	w24, #0x0, 0x26d178
000000000026d15c	ldp	x9, x8, [x20]
000000000026d160	sub	x8, x8, x9
000000000026d164	asr	x8, x8, #3
000000000026d168	madd	x1, x8, x22, x23
000000000026d16c	add	x2, sp, #0x60
000000000026d170	mov	x0, x20
000000000026d174	bl	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE6resizeEmRKS1_
000000000026d178	ldr	x24, [x20, #0x8]
000000000026d17c	add	x0, sp, #0x8
000000000026d180	mov	w1, #-0x1
000000000026d184	bl	__ZN5ccSetC1Ei
000000000026d188	add	x0, sp, #0xa0
000000000026d18c	add	x1, sp, #0x8
000000000026d190	mov	w2, #0x0
000000000026d194	mov	w3, #0x0
000000000026d198	mov	w4, #-0x1
000000000026d19c	bl	__ZN5ccSet9TextToSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS_bbi
000000000026d1a0	tbz	w0, #0x0, 0x26d1ec
000000000026d1a4	add	x0, sp, #0x8
000000000026d1a8	mov	x1, x19
000000000026d1ac	mov	w2, #0x0
000000000026d1b0	mov	w3, #0x1
000000000026d1b4	bl	__ZN5ccSet6ResizeEibb
000000000026d1b8	ldr	w8, [sp, #0x58]
000000000026d1bc	cmn	w8, #0x1
000000000026d1c0	b.eq	0x26d1d4
000000000026d1c4	sub	x0, x24, #0x38
000000000026d1c8	ldur	w1, [x24, #-0x8]
000000000026d1cc	add	x2, sp, #0x8
000000000026d1d0	bl	__ZN10ccSetArray6InsertEiRK5ccSet
000000000026d1d4	ldrb	w8, [sp, #0x9f]
000000000026d1d8	cmp	w8, #0x3b
000000000026d1dc	cset	w24, eq
000000000026d1e0	add	x0, sp, #0x8
000000000026d1e4	bl	__ZN5ccSetD1Ev
000000000026d1e8	b	0x26d124
000000000026d1ec	add	x0, sp, #0x8
000000000026d1f0	bl	__ZN5ccSetD1Ev
000000000026d1f4	add	x0, sp, #0x60
000000000026d1f8	bl	__ZN10ccSetArrayD1Ev
000000000026d1fc	ldrsb	w8, [sp, #0xb7]
000000000026d200	tbz	w8, #0x1f, 0x26d20c
000000000026d204	ldr	x0, [sp, #0xa0]
000000000026d208	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026d20c	eor	w19, w21, #0x1
000000000026d210	add	x0, sp, #0xb8
000000000026d214	bl	__ZN2cs11csTokenizerD2Ev
000000000026d218	mov	x0, x19
000000000026d21c	ldp	x29, x30, [sp, #0x1d0]
000000000026d220	ldp	x20, x19, [sp, #0x1c0]
000000000026d224	ldp	x22, x21, [sp, #0x1b0]
000000000026d228	ldp	x24, x23, [sp, #0x1a0]
000000000026d22c	ldp	x28, x27, [sp, #0x190]
000000000026d230	add	sp, sp, #0x1e0
000000000026d234	ret
000000000026d238	b	0x26d258
000000000026d23c	b	0x26d258
000000000026d240	mov	x19, x0
000000000026d244	b	0x26d274
000000000026d248	mov	x19, x0
000000000026d24c	add	x0, sp, #0x8
000000000026d250	bl	__ZN5ccSetD1Ev
000000000026d254	b	0x26d25c
000000000026d258	mov	x19, x0
000000000026d25c	add	x0, sp, #0x60
000000000026d260	bl	__ZN10ccSetArrayD1Ev
000000000026d264	ldrsb	w8, [sp, #0xb7]
000000000026d268	tbz	w8, #0x1f, 0x26d274
000000000026d26c	ldr	x0, [sp, #0xa0]
000000000026d270	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026d274	add	x0, sp, #0xb8
000000000026d278	bl	__ZN2cs11csTokenizerD2Ev
000000000026d27c	mov	x0, x19
000000000026d280	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccColoringData::MakeText() const`

- **符号原名**：`__ZNK14ccColoringData8MakeTextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：128 行

```asm
000000000026ce80	sub	sp, sp, #0xc0
000000000026ce84	stp	x28, x27, [sp, #0x60]
000000000026ce88	stp	x26, x25, [sp, #0x70]
000000000026ce8c	stp	x24, x23, [sp, #0x80]
000000000026ce90	stp	x22, x21, [sp, #0x90]
000000000026ce94	stp	x20, x19, [sp, #0xa0]
000000000026ce98	stp	x29, x30, [sp, #0xb0]
000000000026ce9c	add	x29, sp, #0xb0
000000000026cea0	mov	x19, x8
000000000026cea4	stp	xzr, xzr, [x8]
000000000026cea8	str	xzr, [x8, #0x10]
000000000026ceac	ldp	x8, x9, [x0]
000000000026ceb0	cmp	x9, x8
000000000026ceb4	b.eq	0x26cff4
000000000026ceb8	mov	x20, x0
000000000026cebc	mov	x23, #0x0
000000000026cec0	mov	w24, #0x38
000000000026cec4	add	x25, sp, #0x8
000000000026cec8	add	x26, sp, #0x40
000000000026cecc	mov	x27, #0x6db7
000000000026ced0	movk	x27, #0xb6db, lsl #16
000000000026ced4	movk	x27, #0xdb6d, lsl #32
000000000026ced8	movk	x27, #0x6db6, lsl #48
000000000026cedc	cbz	x23, 0x26cef0
000000000026cee0	mov	x0, x19
000000000026cee4	mov	w1, #0x3b
000000000026cee8	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000026ceec	ldr	x8, [x20]
000000000026cef0	madd	x21, x23, x24, x8
000000000026cef4	mov	x28, x21
000000000026cef8	ldr	w9, [x28, #0x30]!
000000000026cefc	cmp	w9, #0x1
000000000026cf00	b.lt	0x26cfd8
000000000026cf04	mov	w22, #0x0
000000000026cf08	mov	x0, x21
000000000026cf0c	mov	x1, x22
000000000026cf10	bl	__ZNK10ccSetArrayixEi
000000000026cf14	add	x8, sp, #0x8
000000000026cf18	bl	__ZNK5ccSet9SetToTextEv
000000000026cf1c	ldrsb	w8, [sp, #0x1f]
000000000026cf20	ldr	x9, [sp, #0x8]
000000000026cf24	cmp	w8, #0x0
000000000026cf28	csel	x1, x9, x25, lt
000000000026cf2c	add	x0, sp, #0x8
000000000026cf30	mov	w2, #0x28
000000000026cf34	bl	0x888d1c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertENS_11__wrap_iterIPKcEEc
000000000026cf38	ldur	q0, [sp, #0x8]
000000000026cf3c	str	q0, [sp, #0x20]
000000000026cf40	ldr	x8, [sp, #0x18]
000000000026cf44	str	x8, [sp, #0x30]
000000000026cf48	stp	xzr, xzr, [sp, #0x10]
000000000026cf4c	str	xzr, [sp, #0x8]
000000000026cf50	add	x0, sp, #0x20
000000000026cf54	mov	w1, #0x29
000000000026cf58	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000026cf5c	ldr	x8, [sp, #0x30]
000000000026cf60	str	x8, [sp, #0x50]
000000000026cf64	ldr	q0, [sp, #0x20]
000000000026cf68	str	q0, [sp, #0x40]
000000000026cf6c	stp	xzr, xzr, [sp, #0x28]
000000000026cf70	str	xzr, [sp, #0x20]
000000000026cf74	lsr	x8, x8, #56
000000000026cf78	sxtb	w9, w8
000000000026cf7c	ldp	x10, x11, [sp, #0x40]
000000000026cf80	cmp	w9, #0x0
000000000026cf84	csel	x1, x10, x26, lt
000000000026cf88	csel	x2, x11, x8, lt
000000000026cf8c	mov	x0, x19
000000000026cf90	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000026cf94	ldrsb	w8, [sp, #0x57]
000000000026cf98	tbz	w8, #0x1f, 0x26cfa4
000000000026cf9c	ldr	x0, [sp, #0x40]
000000000026cfa0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026cfa4	ldrsb	w8, [sp, #0x37]
000000000026cfa8	tbz	w8, #0x1f, 0x26cfb4
000000000026cfac	ldr	x0, [sp, #0x20]
000000000026cfb0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026cfb4	ldrsb	w8, [sp, #0x1f]
000000000026cfb8	tbz	w8, #0x1f, 0x26cfc4
000000000026cfbc	ldr	x0, [sp, #0x8]
000000000026cfc0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026cfc4	add	w22, w22, #0x1
000000000026cfc8	ldr	w8, [x28]
000000000026cfcc	cmp	w22, w8
000000000026cfd0	b.lt	0x26cf08
000000000026cfd4	ldr	x8, [x20]
000000000026cfd8	add	x23, x23, #0x1
000000000026cfdc	ldr	x9, [x20, #0x8]
000000000026cfe0	sub	x9, x9, x8
000000000026cfe4	asr	x9, x9, #3
000000000026cfe8	mul	x9, x9, x27
000000000026cfec	cmp	x9, x23
000000000026cff0	b.hi	0x26cedc
000000000026cff4	ldp	x29, x30, [sp, #0xb0]
000000000026cff8	ldp	x20, x19, [sp, #0xa0]
000000000026cffc	ldp	x22, x21, [sp, #0x90]
000000000026d000	ldp	x24, x23, [sp, #0x80]
000000000026d004	ldp	x26, x25, [sp, #0x70]
000000000026d008	ldp	x28, x27, [sp, #0x60]
000000000026d00c	add	sp, sp, #0xc0
000000000026d010	ret
000000000026d014	b	0x26d064
000000000026d018	mov	x20, x0
000000000026d01c	ldrsb	w8, [sp, #0x57]
000000000026d020	tbz	w8, #0x1f, 0x26d034
000000000026d024	ldr	x0, [sp, #0x40]
000000000026d028	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026d02c	b	0x26d034
000000000026d030	mov	x20, x0
000000000026d034	ldrsb	w8, [sp, #0x37]
000000000026d038	tbz	w8, #0x1f, 0x26d04c
000000000026d03c	ldr	x0, [sp, #0x20]
000000000026d040	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026d044	b	0x26d04c
000000000026d048	mov	x20, x0
000000000026d04c	ldrsb	w8, [sp, #0x1f]
000000000026d050	tbz	w8, #0x1f, 0x26d068
000000000026d054	ldr	x0, [sp, #0x8]
000000000026d058	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026d05c	b	0x26d068
000000000026d060	b	0x26d064
000000000026d064	mov	x20, x0
000000000026d068	ldrsb	w8, [x19, #0x17]
000000000026d06c	tbz	w8, #0x1f, 0x26d078
000000000026d070	ldr	x0, [x19]
000000000026d074	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026d078	mov	x0, x20
000000000026d07c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccColoringData::AllMembers() const`

- **符号原名**：`__ZNK14ccColoringData10AllMembersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000002705d0	sub	sp, sp, #0xa0
00000000002705d4	stp	x24, x23, [sp, #0x60]
00000000002705d8	stp	x22, x21, [sp, #0x70]
00000000002705dc	stp	x20, x19, [sp, #0x80]
00000000002705e0	stp	x29, x30, [sp, #0x90]
00000000002705e4	add	x29, sp, #0x90
00000000002705e8	mov	x20, x0
00000000002705ec	mov	x19, x8
00000000002705f0	mov	x0, x8
00000000002705f4	mov	w1, #-0x1
00000000002705f8	bl	__ZN5ccSetC1Ei
00000000002705fc	ldp	x8, x9, [x20]
0000000000270600	sub	x9, x9, x8
0000000000270604	lsr	x9, x9, #3
0000000000270608	mov	w21, #0x6db7
000000000027060c	movk	w21, #0xb6db, lsl #16
0000000000270610	mul	w9, w9, w21
0000000000270614	cmp	w9, #0x1
0000000000270618	b.lt	0x270664
000000000027061c	mov	x22, #0x0
0000000000270620	mov	x23, #0x0
0000000000270624	add	x0, x8, x22
0000000000270628	add	x8, sp, #0x8
000000000027062c	bl	__ZNK10ccSetArray11UnionOfSetsEv
0000000000270630	add	x1, sp, #0x8
0000000000270634	mov	x0, x19
0000000000270638	bl	__ZN5ccSetpLERKS_
000000000027063c	add	x0, sp, #0x8
0000000000270640	bl	__ZN5ccSetD1Ev
0000000000270644	add	x23, x23, #0x1
0000000000270648	ldp	x8, x9, [x20]
000000000027064c	sub	x9, x9, x8
0000000000270650	lsr	x9, x9, #3
0000000000270654	mul	w9, w9, w21
0000000000270658	add	x22, x22, #0x38
000000000027065c	cmp	x23, w9, sxtw
0000000000270660	b.lt	0x270624
0000000000270664	ldp	x29, x30, [sp, #0x90]
0000000000270668	ldp	x20, x19, [sp, #0x80]
000000000027066c	ldp	x22, x21, [sp, #0x70]
0000000000270670	ldp	x24, x23, [sp, #0x60]
0000000000270674	add	sp, sp, #0xa0
0000000000270678	ret
000000000027067c	mov	x20, x0
0000000000270680	add	x0, sp, #0x8
0000000000270684	bl	__ZN5ccSetD1Ev
0000000000270688	b	0x270690
000000000027068c	mov	x20, x0
0000000000270690	mov	x0, x19
0000000000270694	bl	__ZN5ccSetD1Ev
0000000000270698	mov	x0, x20
000000000027069c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccColoringData::AppendRainbow(ccSetArray const&, TransferOwnership)`

- **符号原名**：`__ZN14ccColoringData13AppendRainbowERK10ccSetArray17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000026d350	sub	sp, sp, #0x60
000000000026d354	stp	x20, x19, [sp, #0x40]
000000000026d358	stp	x29, x30, [sp, #0x50]
000000000026d35c	add	x29, sp, #0x50
000000000026d360	mov	x20, x1
000000000026d364	mov	x19, x0
000000000026d368	cbz	w2, 0x26d3c8
000000000026d36c	add	x0, sp, #0x8
000000000026d370	bl	__ZN10ccSetArrayC1Ev
000000000026d374	add	x0, sp, #0x8
000000000026d378	mov	x1, x20
000000000026d37c	bl	__ZN10ccSetArray4swapERS_
000000000026d380	ldp	x9, x8, [x19]
000000000026d384	sub	x8, x8, x9
000000000026d388	asr	x8, x8, #3
000000000026d38c	mov	x9, #0x6db7
000000000026d390	movk	x9, #0xb6db, lsl #16
000000000026d394	movk	x9, #0xdb6d, lsl #32
000000000026d398	movk	x9, #0x6db6, lsl #48
000000000026d39c	mov	x10, #0x1
000000000026d3a0	madd	x1, x8, x9, x10
000000000026d3a4	add	x2, sp, #0x8
000000000026d3a8	mov	x0, x19
000000000026d3ac	bl	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE6resizeEmRKS1_
000000000026d3b0	add	x0, sp, #0x8
000000000026d3b4	bl	__ZN10ccSetArrayD1Ev
000000000026d3b8	ldp	x29, x30, [sp, #0x50]
000000000026d3bc	ldp	x20, x19, [sp, #0x40]
000000000026d3c0	add	sp, sp, #0x60
000000000026d3c4	ret
000000000026d3c8	mov	x0, x19
000000000026d3cc	mov	x1, x20
000000000026d3d0	ldp	x29, x30, [sp, #0x50]
000000000026d3d4	ldp	x20, x19, [sp, #0x40]
000000000026d3d8	add	sp, sp, #0x60
000000000026d3dc	b	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000026d3e0	mov	x19, x0
000000000026d3e4	add	x0, sp, #0x8
000000000026d3e8	bl	__ZN10ccSetArrayD1Ev
000000000026d3ec	mov	x0, x19
000000000026d3f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccColoringData::ApplyDimension(int)`

- **符号原名**：`__ZN14ccColoringData14ApplyDimensionEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000004debf0	stp	x24, x23, [sp, #-0x40]!
00000000004debf4	stp	x22, x21, [sp, #0x10]
00000000004debf8	stp	x20, x19, [sp, #0x20]
00000000004debfc	stp	x29, x30, [sp, #0x30]
00000000004dec00	add	x29, sp, #0x30
00000000004dec04	ldp	x8, x9, [x0]
00000000004dec08	cmp	x9, x8
00000000004dec0c	b.eq	0x4dec64
00000000004dec10	mov	x19, x1
00000000004dec14	mov	x20, x0
00000000004dec18	mov	x21, #0x0
00000000004dec1c	mov	w22, #0x30
00000000004dec20	mov	x23, #0x6db7
00000000004dec24	movk	x23, #0xb6db, lsl #16
00000000004dec28	movk	x23, #0xdb6d, lsl #32
00000000004dec2c	movk	x23, #0x6db6, lsl #48
00000000004dec30	add	x0, x8, x22
00000000004dec34	ldr	w1, [x0], #-0x30
00000000004dec38	mov	x2, x19
00000000004dec3c	mov	w3, #0x1
00000000004dec40	bl	__ZN10ccSetArray6ResizeEiib
00000000004dec44	add	x21, x21, #0x1
00000000004dec48	ldp	x8, x9, [x20]
00000000004dec4c	sub	x9, x9, x8
00000000004dec50	asr	x9, x9, #3
00000000004dec54	mul	x9, x9, x23
00000000004dec58	add	x22, x22, #0x38
00000000004dec5c	cmp	x9, x21
00000000004dec60	b.hi	0x4dec30
00000000004dec64	ldp	x29, x30, [sp, #0x30]
00000000004dec68	ldp	x20, x19, [sp, #0x20]
00000000004dec6c	ldp	x22, x21, [sp, #0x10]
00000000004dec70	ldp	x24, x23, [sp], #0x40
00000000004dec74	ret
```

### `ccColoringData::AppendRainbow(ccSet const&)`

- **符号原名**：`__ZN14ccColoringData13AppendRainbowERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000026d524	sub	sp, sp, #0x60
000000000026d528	stp	x20, x19, [sp, #0x40]
000000000026d52c	stp	x29, x30, [sp, #0x50]
000000000026d530	add	x29, sp, #0x50
000000000026d534	mov	x20, x1
000000000026d538	mov	x19, x0
000000000026d53c	add	x0, sp, #0x8
000000000026d540	bl	__ZN10ccSetArrayC1Ev
000000000026d544	ldr	w1, [sp, #0x38]
000000000026d548	add	x0, sp, #0x8
000000000026d54c	mov	x2, x20
000000000026d550	bl	__ZN10ccSetArray6InsertEiRK5ccSet
000000000026d554	add	x1, sp, #0x8
000000000026d558	mov	x0, x19
000000000026d55c	mov	w2, #0x1
000000000026d560	bl	__ZN14ccColoringData13AppendRainbowERK10ccSetArray17TransferOwnership
000000000026d564	add	x0, sp, #0x8
000000000026d568	bl	__ZN10ccSetArrayD1Ev
000000000026d56c	ldp	x29, x30, [sp, #0x50]
000000000026d570	ldp	x20, x19, [sp, #0x40]
000000000026d574	add	sp, sp, #0x60
000000000026d578	ret
000000000026d57c	mov	x19, x0
000000000026d580	add	x0, sp, #0x8
000000000026d584	bl	__ZN10ccSetArrayD1Ev
000000000026d588	mov	x0, x19
000000000026d58c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccColoringData::AppendColorData(ccColoringData const&)`

- **符号原名**：`__ZN14ccColoringData15AppendColorDataERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000026d324	ldr	x8, [x0, #0x8]
000000000026d328	ldp	x2, x3, [x1]
000000000026d32c	sub	x9, x3, x2
000000000026d330	asr	x9, x9, #3
000000000026d334	mov	x10, #0x6db7
000000000026d338	movk	x10, #0xb6db, lsl #16
000000000026d33c	movk	x10, #0xdb6d, lsl #32
000000000026d340	movk	x10, #0x6db6, lsl #48
000000000026d344	mul	x4, x9, x10
000000000026d348	mov	x1, x8
000000000026d34c	b	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS1_EES9_EENS6_IPS1_EES9_T_T0_l
```


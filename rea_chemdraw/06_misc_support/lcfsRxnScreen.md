# 类反汇编规范：`lcfsRxnScreen`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `lcfsRxnScreen::RestoreScreens(int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>> const&)` | 183 | Complex |
| `lcfsRxnScreen::GenerateScreens(int, ccReaction const*, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)` | 231 | Complex |
| `lcfsRxnScreen::GetTargetScreen(ccMoleculeOrReaction const&) const` | 40 | Complex |
| `lcfsRxnScreen::ScreenUserTarget(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>>&)` | 106 | Complex |
| `lcfsRxnScreen::lcfsRxnScreen(lcfsSearch*)` | 143 | Complex |
| `lcfsRxnScreen::lcfsRxnScreen(lcfsSearch*)` | 1 | Trivial/Inline |
| `lcfsRxnScreen::~lcfsRxnScreen()` | 13 | Medium |
| `lcfsRxnScreen::~lcfsRxnScreen()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `lcfsRxnScreen::GenerateScreens(int, ccReaction const*, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)`

- **符号原名**：`__ZN13lcfsRxnScreen15GenerateScreensEiPK10ccReactionRNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：231 行

```asm
0000000000046b8c	stp	x28, x27, [sp, #-0x60]!
0000000000046b90	stp	x26, x25, [sp, #0x10]
0000000000046b94	stp	x24, x23, [sp, #0x20]
0000000000046b98	stp	x22, x21, [sp, #0x30]
0000000000046b9c	stp	x20, x19, [sp, #0x40]
0000000000046ba0	stp	x29, x30, [sp, #0x50]
0000000000046ba4	add	x29, sp, #0x50
0000000000046ba8	sub	sp, sp, #0x230
0000000000046bac	mov	x19, x3
0000000000046bb0	mov	x21, x2
0000000000046bb4	str	w1, [sp, #0x24]
0000000000046bb8	mov	x24, x0
0000000000046bbc	add	x8, sp, #0x178
0000000000046bc0	mov	w0, #0x1
0000000000046bc4	bl	__ZN12_GLOBAL__N_113Setup_ScreensEN8ccScreen9QueryFlagE
0000000000046bc8	mov	x0, x19
0000000000046bcc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
0000000000046bd0	add	x8, sp, #0x160
0000000000046bd4	mov	x0, x21
0000000000046bd8	bl	__ZN25sortByDescendingBondCount18getLargestProductsEPK10ccReaction
0000000000046bdc	ldp	x8, x0, [sp, #0x160]
0000000000046be0	cmp	x0, x8
0000000000046be4	b.eq	0x46e48
0000000000046be8	mov	x28, #0x0
0000000000046bec	add	x9, sp, #0x178
0000000000046bf0	add	x11, x9, #0x28
0000000000046bf4	add	x9, sp, #0x40
0000000000046bf8	add	x22, x9, #0x8
0000000000046bfc	add	x10, x19, #0x10
0000000000046c00	str	x10, [sp, #0x8]
0000000000046c04	add	x10, x24, #0x8
0000000000046c08	stp	x10, x11, [sp, #0x10]
0000000000046c0c	adrp	x10, 2450 ; 0x9d8000
0000000000046c10	add	x10, x10, #0x6c8
0000000000046c14	ldr	x23, [x10]
0000000000046c18	ldr	x20, [x10, #0x18]
0000000000046c1c	add	x25, x9, #0x70
0000000000046c20	adrp	x9, 2399 ; 0x9a5000
0000000000046c24	add	x9, x9, #0xe38
0000000000046c28	add	x21, x9, #0x10
0000000000046c2c	adrp	x9, 2450 ; 0x9d8000
0000000000046c30	add	x9, x9, #0x750
0000000000046c34	add	x24, x9, #0x10
0000000000046c38	mov	x0, x8
0000000000046c3c	ldr	x27, [x0, x28, lsl #3]
0000000000046c40	mov	w0, #0x20
0000000000046c44	bl	0x889298 ; symbol stub for: __Znwm
0000000000046c48	mov	x26, x0
0000000000046c4c	ldr	w2, [sp, #0x1f8]
0000000000046c50	ldr	w5, [sp, #0x198]
0000000000046c54	add	x4, sp, #0x178
0000000000046c58	mov	x1, x27
0000000000046c5c	ldr	x3, [sp, #0x18]
0000000000046c60	mov	x6, #0x0
0000000000046c64	mov	x7, #0x0
0000000000046c68	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
0000000000046c6c	stp	xzr, xzr, [sp, #0x148]
0000000000046c70	str	xzr, [sp, #0x158]
0000000000046c74	mov	x0, x26
0000000000046c78	bl	__ZNK8ccScreen9GetBitsetEv
0000000000046c7c	add	x1, sp, #0x148
0000000000046c80	bl	__ZNK5ccSet28SerializeOccupiedPortion_OutERNSt3__16vectorIhNS0_9allocatorIhEEEE
0000000000046c84	add	x0, sp, #0x40
0000000000046c88	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000046c8c	ldp	x8, x9, [sp, #0x148]
0000000000046c90	cmp	x9, x8
0000000000046c94	b.eq	0x46cc8
0000000000046c98	mov	x27, #0x0
0000000000046c9c	ldrb	w8, [x8, x27]
0000000000046ca0	sturb	w8, [x29, #-0x80]
0000000000046ca4	add	x0, sp, #0x40
0000000000046ca8	sub	x1, x29, #0x80
0000000000046cac	mov	w2, #0x1
0000000000046cb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000046cb4	add	x27, x27, #0x1
0000000000046cb8	ldp	x8, x9, [sp, #0x148]
0000000000046cbc	sub	x9, x9, x8
0000000000046cc0	cmp	x27, x9
0000000000046cc4	b.lo	0x46c9c
0000000000046cc8	add	x8, sp, #0x28
0000000000046ccc	mov	x0, x22
0000000000046cd0	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000046cd4	ldp	x9, x8, [x19, #0x8]
0000000000046cd8	cmp	x9, x8
0000000000046cdc	b.hs	0x46cfc
0000000000046ce0	ldur	q0, [sp, #0x28]
0000000000046ce4	ldr	x8, [sp, #0x38]
0000000000046ce8	str	x8, [x9, #0x10]
0000000000046cec	str	q0, [x9]
0000000000046cf0	add	x8, x9, #0x18
0000000000046cf4	str	x8, [x19, #0x8]
0000000000046cf8	b	0x46dbc
0000000000046cfc	ldr	x10, [x19]
0000000000046d00	sub	x9, x9, x10
0000000000046d04	asr	x9, x9, #3
0000000000046d08	mov	x12, #-0x5555555555555556
0000000000046d0c	movk	x12, #0xaaab
0000000000046d10	mul	x27, x9, x12
0000000000046d14	add	x9, x27, #0x1
0000000000046d18	mov	x11, #-0x5555555555555556
0000000000046d1c	movk	x11, #0xaaa, lsl #48
0000000000046d20	cmp	x9, x11
0000000000046d24	b.hi	0x46e80
0000000000046d28	sub	x8, x8, x10
0000000000046d2c	asr	x8, x8, #3
0000000000046d30	mul	x8, x8, x12
0000000000046d34	lsl	x10, x8, #1
0000000000046d38	cmp	x10, x9
0000000000046d3c	csel	x9, x10, x9, hi
0000000000046d40	mov	x10, #0x5555555555555555
0000000000046d44	movk	x10, #0x555, lsl #48
0000000000046d48	cmp	x8, x10
0000000000046d4c	csel	x1, x9, x11, lo
0000000000046d50	ldr	x0, [sp, #0x8]
0000000000046d54	stur	x0, [x29, #-0x60]
0000000000046d58	cbz	x1, 0x46d64
0000000000046d5c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000046d60	b	0x46d68
0000000000046d64	mov	x0, #0x0
0000000000046d68	mov	w9, #0x18
0000000000046d6c	madd	x8, x27, x9, x0
0000000000046d70	stp	x0, x8, [x29, #-0x80]
0000000000046d74	madd	x9, x1, x9, x0
0000000000046d78	stur	x9, [x29, #-0x68]
0000000000046d7c	ldur	q0, [sp, #0x28]
0000000000046d80	ldr	x9, [sp, #0x38]
0000000000046d84	str	x9, [x8, #0x10]
0000000000046d88	str	q0, [x8], #0x18
0000000000046d8c	stp	xzr, xzr, [sp, #0x30]
0000000000046d90	str	xzr, [sp, #0x28]
0000000000046d94	stur	x8, [x29, #-0x70]
0000000000046d98	sub	x1, x29, #0x80
0000000000046d9c	mov	x0, x19
0000000000046da0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000046da4	sub	x0, x29, #0x80
0000000000046da8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000046dac	ldrsb	w8, [sp, #0x3f]
0000000000046db0	tbz	w8, #0x1f, 0x46dbc
0000000000046db4	ldr	x0, [sp, #0x28]
0000000000046db8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046dbc	mov	w0, #0x18
0000000000046dc0	bl	0x889298 ; symbol stub for: __Znwm
0000000000046dc4	mov	x1, x0
0000000000046dc8	stp	x21, x26, [x1]
0000000000046dcc	ldr	w8, [sp, #0x24]
0000000000046dd0	str	w8, [x1, #0x10]
0000000000046dd4	ldr	x0, [sp, #0x10]
0000000000046dd8	bl	__ZN5boost20ptr_sequence_adapterI16lcsfSingleScreenNSt3__16vectorIPvNS2_9allocatorIS4_EEEENS_20heap_clone_allocatorEE9push_backEPS1_
0000000000046ddc	str	x23, [sp, #0x40]
0000000000046de0	ldur	x8, [x23, #-0x18]
0000000000046de4	add	x9, sp, #0x40
0000000000046de8	str	x20, [x9, x8]
0000000000046dec	str	x24, [sp, #0x48]
0000000000046df0	ldrsb	w8, [sp, #0x9f]
0000000000046df4	tbz	w8, #0x1f, 0x46e00
0000000000046df8	ldr	x0, [sp, #0x88]
0000000000046dfc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046e00	mov	x0, x22
0000000000046e04	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000046e08	adrp	x8, 2450 ; 0x9d8000
0000000000046e0c	add	x8, x8, #0x6c8
0000000000046e10	add	x1, x8, #0x8
0000000000046e14	add	x0, sp, #0x40
0000000000046e18	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000046e1c	mov	x0, x25
0000000000046e20	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000046e24	ldr	x0, [sp, #0x148]
0000000000046e28	cbz	x0, 0x46e34
0000000000046e2c	str	x0, [sp, #0x150]
0000000000046e30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046e34	add	x28, x28, #0x1
0000000000046e38	ldp	x0, x8, [sp, #0x160]
0000000000046e3c	sub	x8, x8, x0
0000000000046e40	cmp	x28, x8, asr #3
0000000000046e44	b.lo	0x46c3c
0000000000046e48	cbz	x0, 0x46e54
0000000000046e4c	str	x0, [sp, #0x168]
0000000000046e50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046e54	add	x8, sp, #0x178
0000000000046e58	add	x0, x8, #0x28
0000000000046e5c	bl	__ZN16ScreenParametersD1Ev
0000000000046e60	add	sp, sp, #0x230
0000000000046e64	ldp	x29, x30, [sp, #0x50]
0000000000046e68	ldp	x20, x19, [sp, #0x40]
0000000000046e6c	ldp	x22, x21, [sp, #0x30]
0000000000046e70	ldp	x24, x23, [sp, #0x20]
0000000000046e74	ldp	x26, x25, [sp, #0x10]
0000000000046e78	ldp	x28, x27, [sp], #0x60
0000000000046e7c	ret
0000000000046e80	mov	x0, x19
0000000000046e84	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
0000000000046e88	brk	#0x1
0000000000046e8c	mov	x19, x0
0000000000046e90	b	0x46f14
0000000000046e94	b	0x46e98
0000000000046e98	mov	x19, x0
0000000000046e9c	b	0x46eac
0000000000046ea0	mov	x19, x0
0000000000046ea4	sub	x0, x29, #0x80
0000000000046ea8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000046eac	ldrsb	w8, [sp, #0x3f]
0000000000046eb0	tbz	w8, #0x1f, 0x46eec
0000000000046eb4	ldr	x0, [sp, #0x28]
0000000000046eb8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046ebc	b	0x46eec
0000000000046ec0	b	0x46ee8
0000000000046ec4	mov	x19, x0
0000000000046ec8	b	0x46f04
0000000000046ecc	mov	x19, x0
0000000000046ed0	mov	x0, x26
0000000000046ed4	b	0x46f00
0000000000046ed8	b	0x46ee0
0000000000046edc	b	0x46ee8
0000000000046ee0	mov	x19, x0
0000000000046ee4	b	0x46ef4
0000000000046ee8	mov	x19, x0
0000000000046eec	add	x0, sp, #0x40
0000000000046ef0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000046ef4	ldr	x0, [sp, #0x148]
0000000000046ef8	cbz	x0, 0x46f04
0000000000046efc	str	x0, [sp, #0x150]
0000000000046f00	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046f04	ldr	x0, [sp, #0x160]
0000000000046f08	cbz	x0, 0x46f14
0000000000046f0c	str	x0, [sp, #0x168]
0000000000046f10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046f14	add	x8, sp, #0x178
0000000000046f18	add	x0, x8, #0x28
0000000000046f1c	bl	__ZN16ScreenParametersD1Ev
0000000000046f20	mov	x0, x19
0000000000046f24	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsRxnScreen::RestoreScreens(int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>> const&)`

- **符号原名**：`__ZN13lcfsRxnScreen14RestoreScreensEiRKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14csGenericValueNS0_4lessIS7_EENS5_INS0_4pairIKS7_S8_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：183 行

```asm
0000000000046364	stp	x28, x27, [sp, #-0x60]!
0000000000046368	stp	x26, x25, [sp, #0x10]
000000000004636c	stp	x24, x23, [sp, #0x20]
0000000000046370	stp	x22, x21, [sp, #0x30]
0000000000046374	stp	x20, x19, [sp, #0x40]
0000000000046378	stp	x29, x30, [sp, #0x50]
000000000004637c	add	x29, sp, #0x50
0000000000046380	sub	sp, sp, #0x200
0000000000046384	mov	x19, x2
0000000000046388	str	w1, [sp, #0x24]
000000000004638c	mov	x22, x0
0000000000046390	sub	x8, x29, #0xe0
0000000000046394	mov	w0, #0x1
0000000000046398	bl	__ZN12_GLOBAL__N_113Setup_ScreensEN8ccScreen9QueryFlagE
000000000004639c	add	x0, sp, #0x58
00000000000463a0	bl	__ZN10ccMoleculeC1Ev
00000000000463a4	ldr	x26, [x19], #0x8
00000000000463a8	cmp	x26, x19
00000000000463ac	b.eq	0x46598
00000000000463b0	sub	x8, x29, #0xe0
00000000000463b4	add	x9, x8, #0x28
00000000000463b8	add	x8, x22, #0x8
00000000000463bc	stp	x8, x9, [sp, #0x10]
00000000000463c0	mov	x27, #0x3fffffffffffffff
00000000000463c4	mov	x28, #0x7fffffffffffffff
00000000000463c8	adrp	x8, 2399 ; 0x9a5000
00000000000463cc	add	x8, x8, #0xe38
00000000000463d0	add	x8, x8, #0x10
00000000000463d4	stp	x19, x8, [sp]
00000000000463d8	mov	w0, #0x20
00000000000463dc	bl	0x889298 ; symbol stub for: __Znwm
00000000000463e0	mov	x23, x0
00000000000463e4	ldur	w2, [x29, #-0x60]
00000000000463e8	ldur	w5, [x29, #-0xc0]
00000000000463ec	add	x1, sp, #0x58
00000000000463f0	sub	x4, x29, #0xe0
00000000000463f4	ldr	x3, [sp, #0x18]
00000000000463f8	mov	x6, #0x0
00000000000463fc	mov	x7, #0x0
0000000000046400	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
0000000000046404	add	x0, x26, #0x38
0000000000046408	add	x8, sp, #0x40
000000000004640c	bl	__ZNK14csGenericValue11GetAsStringEv
0000000000046410	mov	x24, #0x0
0000000000046414	mov	x21, #0x0
0000000000046418	stp	xzr, xzr, [sp, #0x28]
000000000004641c	str	xzr, [sp, #0x38]
0000000000046420	ldrsb	w8, [sp, #0x57]
0000000000046424	tbnz	w8, #0x1f, 0x4643c
0000000000046428	and	x8, x8, #0xff
000000000004642c	cmp	x21, x8
0000000000046430	b.hs	0x46504
0000000000046434	add	x8, sp, #0x40
0000000000046438	b	0x4644c
000000000004643c	ldr	x8, [sp, #0x48]
0000000000046440	cmp	x21, x8
0000000000046444	b.hs	0x46504
0000000000046448	ldr	x8, [sp, #0x40]
000000000004644c	ldrb	w19, [x8, x21]
0000000000046450	ldr	x8, [sp, #0x38]
0000000000046454	cmp	x24, x8
0000000000046458	b.hs	0x4646c
000000000004645c	strb	w19, [x24], #0x1
0000000000046460	str	x24, [sp, #0x30]
0000000000046464	mov	x22, x24
0000000000046468	b	0x464f8
000000000004646c	ldr	x20, [sp, #0x28]
0000000000046470	sub	x22, x24, x20
0000000000046474	adds	x9, x22, #0x1
0000000000046478	b.mi	0x465cc
000000000004647c	sub	x8, x8, x20
0000000000046480	lsl	x10, x8, #1
0000000000046484	cmp	x10, x9
0000000000046488	csel	x9, x10, x9, hi
000000000004648c	cmp	x8, x27
0000000000046490	csel	x25, x9, x28, lo
0000000000046494	cbz	x25, 0x464a4
0000000000046498	mov	x0, x25
000000000004649c	bl	0x889298 ; symbol stub for: __Znwm
00000000000464a0	b	0x464a8
00000000000464a4	mov	x0, #0x0
00000000000464a8	add	x8, x0, x22
00000000000464ac	mov	x22, x8
00000000000464b0	strb	w19, [x22], #0x1
00000000000464b4	cmp	x24, x20
00000000000464b8	b.eq	0x464e0
00000000000464bc	mvn	x8, x20
00000000000464c0	add	x8, x8, x24
00000000000464c4	ldrb	w9, [x24, #-0x1]!
00000000000464c8	strb	w9, [x0, x8]
00000000000464cc	sub	x8, x8, #0x1
00000000000464d0	cmp	x24, x20
00000000000464d4	b.ne	0x464c4
00000000000464d8	ldr	x24, [sp, #0x28]
00000000000464dc	mov	x8, x0
00000000000464e0	add	x9, x0, x25
00000000000464e4	stp	x8, x22, [sp, #0x28]
00000000000464e8	str	x9, [sp, #0x38]
00000000000464ec	cbz	x24, 0x464f8
00000000000464f0	mov	x0, x24
00000000000464f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000464f8	add	x21, x21, #0x1
00000000000464fc	mov	x24, x22
0000000000046500	b	0x46420
0000000000046504	mov	x0, x23
0000000000046508	bl	__ZNK8ccScreen9GetBitsetEv
000000000004650c	ldr	x25, [sp, #0x28]
0000000000046510	cmp	x25, x24
0000000000046514	csel	x1, xzr, x25, eq
0000000000046518	sub	w2, w24, w25
000000000004651c	bl	__ZN5ccSet27SerializeOccupiedPortion_InEPKhi
0000000000046520	mov	w0, #0x18
0000000000046524	bl	0x889298 ; symbol stub for: __Znwm
0000000000046528	mov	x1, x0
000000000004652c	ldp	x8, x0, [sp, #0x8]
0000000000046530	stp	x8, x23, [x1]
0000000000046534	ldr	w8, [sp, #0x24]
0000000000046538	str	w8, [x1, #0x10]
000000000004653c	bl	__ZN5boost20ptr_sequence_adapterI16lcsfSingleScreenNSt3__16vectorIPvNS2_9allocatorIS4_EEEENS_20heap_clone_allocatorEE9push_backEPS1_
0000000000046540	ldr	x19, [sp]
0000000000046544	cbz	x25, 0x46550
0000000000046548	mov	x0, x25
000000000004654c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046550	ldrsb	w8, [sp, #0x57]
0000000000046554	tbz	w8, #0x1f, 0x46560
0000000000046558	ldr	x0, [sp, #0x40]
000000000004655c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046560	ldr	x9, [x26, #0x8]
0000000000046564	cbz	x9, 0x46578
0000000000046568	mov	x8, x9
000000000004656c	ldr	x9, [x9]
0000000000046570	cbnz	x9, 0x46568
0000000000046574	b	0x4658c
0000000000046578	ldr	x8, [x26, #0x10]
000000000004657c	ldr	x9, [x8]
0000000000046580	cmp	x9, x26
0000000000046584	mov	x26, x8
0000000000046588	b.ne	0x46578
000000000004658c	mov	x26, x8
0000000000046590	cmp	x8, x19
0000000000046594	b.ne	0x463d8
0000000000046598	add	x0, sp, #0x58
000000000004659c	bl	__ZN10ccMoleculeD1Ev
00000000000465a0	sub	x8, x29, #0xe0
00000000000465a4	add	x0, x8, #0x28
00000000000465a8	bl	__ZN16ScreenParametersD1Ev
00000000000465ac	add	sp, sp, #0x200
00000000000465b0	ldp	x29, x30, [sp, #0x50]
00000000000465b4	ldp	x20, x19, [sp, #0x40]
00000000000465b8	ldp	x22, x21, [sp, #0x30]
00000000000465bc	ldp	x24, x23, [sp, #0x20]
00000000000465c0	ldp	x26, x25, [sp, #0x10]
00000000000465c4	ldp	x28, x27, [sp], #0x60
00000000000465c8	ret
00000000000465cc	add	x0, sp, #0x28
00000000000465d0	bl	__ZNKSt3__16vectorIhNS_9allocatorIhEEE20__throw_length_errorB8ue170006Ev
00000000000465d4	brk	#0x1
00000000000465d8	mov	x19, x0
00000000000465dc	b	0x4662c
00000000000465e0	b	0x465f0
00000000000465e4	mov	x19, x0
00000000000465e8	mov	x0, x23
00000000000465ec	b	0x46620
00000000000465f0	mov	x19, x0
00000000000465f4	b	0x46624
00000000000465f8	b	0x46600
00000000000465fc	b	0x46600
0000000000046600	mov	x19, x0
0000000000046604	ldr	x0, [sp, #0x28]
0000000000046608	cbz	x0, 0x46614
000000000004660c	str	x0, [sp, #0x30]
0000000000046610	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046614	ldrsb	w8, [sp, #0x57]
0000000000046618	tbz	w8, #0x1f, 0x46624
000000000004661c	ldr	x0, [sp, #0x40]
0000000000046620	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046624	add	x0, sp, #0x58
0000000000046628	bl	__ZN10ccMoleculeD1Ev
000000000004662c	sub	x8, x29, #0xe0
0000000000046630	add	x0, x8, #0x28
0000000000046634	bl	__ZN16ScreenParametersD1Ev
0000000000046638	mov	x0, x19
000000000004663c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsRxnScreen::lcfsRxnScreen(lcfsSearch*)`

- **符号原名**：`__ZN13lcfsRxnScreenC2EP10lcfsSearch`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
0000000000047170	sub	sp, sp, #0xc0
0000000000047174	stp	x28, x27, [sp, #0x60]
0000000000047178	stp	x26, x25, [sp, #0x70]
000000000004717c	stp	x24, x23, [sp, #0x80]
0000000000047180	stp	x22, x21, [sp, #0x90]
0000000000047184	stp	x20, x19, [sp, #0xa0]
0000000000047188	stp	x29, x30, [sp, #0xb0]
000000000004718c	add	x29, sp, #0xb0
0000000000047190	mov	x21, x1
0000000000047194	mov	x20, x0
0000000000047198	adrp	x8, 2398 ; 0x9a5000
000000000004719c	add	x8, x8, #0xe08
00000000000471a0	mov	x19, x0
00000000000471a4	str	xzr, [x19, #0x8]!
00000000000471a8	add	x8, x8, #0x10
00000000000471ac	str	x8, [x0]
00000000000471b0	stp	xzr, xzr, [x0, #0x10]
00000000000471b4	stp	xzr, xzr, [sp, #0x40]
00000000000471b8	str	xzr, [sp, #0x50]
00000000000471bc	add	x1, sp, #0x40
00000000000471c0	mov	x0, x21
00000000000471c4	str	x19, [sp, #0x8]
00000000000471c8	bl	__ZNK10lcfsSearch9getAllIDsERNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000000471cc	ldp	x26, x27, [sp, #0x40]
00000000000471d0	add	x8, sp, #0x28
00000000000471d4	add	x28, x8, #0x8
00000000000471d8	stp	xzr, xzr, [sp, #0x30]
00000000000471dc	str	x28, [sp, #0x28]
00000000000471e0	add	x1, sp, #0x28
00000000000471e4	mov	x0, x21
00000000000471e8	bl	__ZNK10lcfsSearch13getAllScreensERNSt3__13mapIiNS1_INS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14csGenericValueNS0_4lessIS7_EENS5_INS0_4pairIKS7_S8_EEEEEENS9_IiEENS5_INSB_IKiSF_EEEEEE
00000000000471ec	ldr	x19, [sp, #0x28]
00000000000471f0	mov	x0, x21
00000000000471f4	bl	__ZNK10lcfsSearch10isReadOnlyEv
00000000000471f8	cmp	x26, x27
00000000000471fc	b.eq	0x47300
0000000000047200	mov	x22, x0
0000000000047204	adrp	x23, 2427 ; 0x9c2000
0000000000047208	add	x23, x23, #0x98
000000000004720c	adrp	x24, 2429 ; 0x9c4000
0000000000047210	add	x24, x24, #0x78
0000000000047214	ldr	w1, [x26]
0000000000047218	cmp	x19, x28
000000000004721c	b.eq	0x47268
0000000000047220	ldr	w8, [x19, #0x20]
0000000000047224	cmp	w1, w8
0000000000047228	b.ne	0x47268
000000000004722c	add	x2, x19, #0x28
0000000000047230	mov	x0, x20
0000000000047234	bl	__ZN13lcfsRxnScreen14RestoreScreensEiRKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14csGenericValueNS0_4lessIS7_EENS5_INS0_4pairIKS7_S8_EEEEEE
0000000000047238	ldr	x9, [x19, #0x8]
000000000004723c	cbz	x9, 0x47250
0000000000047240	mov	x8, x9
0000000000047244	ldr	x9, [x9]
0000000000047248	cbnz	x9, 0x47240
000000000004724c	b	0x472f0
0000000000047250	ldr	x8, [x19, #0x10]
0000000000047254	ldr	x9, [x8]
0000000000047258	cmp	x9, x19
000000000004725c	mov	x19, x8
0000000000047260	b.ne	0x47250
0000000000047264	b	0x472f0
0000000000047268	ldr	x8, [x21, #0x18]
000000000004726c	ldr	x0, [x8]
0000000000047270	mov	w2, #0x20
0000000000047274	mov	w3, #0x0
0000000000047278	bl	__ZNK5MolDB6GetMolEiPP5ccErrb
000000000004727c	mov	x25, x0
0000000000047280	cbz	x0, 0x472ec
0000000000047284	mov	x0, x25
0000000000047288	mov	x1, x23
000000000004728c	mov	x2, x24
0000000000047290	mov	x3, #0x0
0000000000047294	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000047298	cbz	x0, 0x472dc
000000000004729c	mov	x2, x0
00000000000472a0	stp	xzr, xzr, [sp, #0x18]
00000000000472a4	str	xzr, [sp, #0x10]
00000000000472a8	ldr	w1, [x26]
00000000000472ac	add	x3, sp, #0x10
00000000000472b0	mov	x0, x20
00000000000472b4	bl	__ZN13lcfsRxnScreen15GenerateScreensEiPK10ccReactionRNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000000472b8	tbnz	w22, #0x0, 0x472cc
00000000000472bc	ldr	w1, [x26]
00000000000472c0	add	x2, sp, #0x10
00000000000472c4	mov	x0, x21
00000000000472c8	bl	__ZN10lcfsSearch10setScreensEiRKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
00000000000472cc	add	x8, sp, #0x10
00000000000472d0	str	x8, [sp, #0x58]
00000000000472d4	add	x0, sp, #0x58
00000000000472d8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000472dc	ldr	x8, [x25]
00000000000472e0	ldr	x8, [x8, #0x8]
00000000000472e4	mov	x0, x25
00000000000472e8	blr	x8
00000000000472ec	mov	x8, x19
00000000000472f0	add	x26, x26, #0x4
00000000000472f4	mov	x19, x8
00000000000472f8	cmp	x26, x27
00000000000472fc	b.ne	0x47214
0000000000047300	ldr	x1, [sp, #0x30]
0000000000047304	add	x0, sp, #0x28
0000000000047308	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueNS_4lessIS8_EENS6_INS_4pairIKS8_S9_EEEEEEEENS_19__map_value_compareIiSH_NSA_IiEELb1EEENS6_ISH_EEE7destroyEPNS_11__tree_nodeISH_PvEE
000000000004730c	ldr	x0, [sp, #0x40]
0000000000047310	cbz	x0, 0x4731c
0000000000047314	str	x0, [sp, #0x48]
0000000000047318	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004731c	mov	x0, x20
0000000000047320	ldp	x29, x30, [sp, #0xb0]
0000000000047324	ldp	x20, x19, [sp, #0xa0]
0000000000047328	ldp	x22, x21, [sp, #0x90]
000000000004732c	ldp	x24, x23, [sp, #0x80]
0000000000047330	ldp	x26, x25, [sp, #0x70]
0000000000047334	ldp	x28, x27, [sp, #0x60]
0000000000047338	add	sp, sp, #0xc0
000000000004733c	ret
0000000000047340	b	0x4737c
0000000000047344	b	0x4737c
0000000000047348	mov	x20, x0
000000000004734c	b	0x4738c
0000000000047350	b	0x4737c
0000000000047354	mov	x20, x0
0000000000047358	add	x8, sp, #0x10
000000000004735c	str	x8, [sp, #0x58]
0000000000047360	add	x0, sp, #0x58
0000000000047364	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000047368	ldr	x8, [x25]
000000000004736c	ldr	x8, [x8, #0x8]
0000000000047370	mov	x0, x25
0000000000047374	blr	x8
0000000000047378	b	0x47380
000000000004737c	mov	x20, x0
0000000000047380	ldr	x1, [sp, #0x30]
0000000000047384	add	x0, sp, #0x28
0000000000047388	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueNS_4lessIS8_EENS6_INS_4pairIKS8_S9_EEEEEEEENS_19__map_value_compareIiSH_NSA_IiEELb1EEENS6_ISH_EEE7destroyEPNS_11__tree_nodeISH_PvEE
000000000004738c	ldr	x0, [sp, #0x40]
0000000000047390	cbz	x0, 0x4739c
0000000000047394	str	x0, [sp, #0x48]
0000000000047398	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004739c	ldr	x0, [sp, #0x8]
00000000000473a0	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI16lcsfSingleScreenNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
00000000000473a4	mov	x0, x20
00000000000473a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsRxnScreen::ScreenUserTarget(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN13lcfsRxnScreen16ScreenUserTargetERK20ccMoleculeOrReactionRNSt3__16vectorIiNS3_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：106 行

```asm
0000000000046fc8	stp	x28, x27, [sp, #-0x60]!
0000000000046fcc	stp	x26, x25, [sp, #0x10]
0000000000046fd0	stp	x24, x23, [sp, #0x20]
0000000000046fd4	stp	x22, x21, [sp, #0x30]
0000000000046fd8	stp	x20, x19, [sp, #0x40]
0000000000046fdc	stp	x29, x30, [sp, #0x50]
0000000000046fe0	add	x29, sp, #0x50
0000000000046fe4	mov	x20, x2
0000000000046fe8	mov	x21, x1
0000000000046fec	mov	x22, x0
0000000000046ff0	bl	__ZNK13lcfsRxnScreen15GetTargetScreenERK20ccMoleculeOrReaction
0000000000046ff4	mov	x19, x0
0000000000046ff8	ldr	x8, [x20]
0000000000046ffc	str	x8, [x20, #0x8]
0000000000047000	bl	__ZNK8ccScreen9GetBitsetEv
0000000000047004	ldp	x8, x9, [x22, #0x8]
0000000000047008	cmp	x9, x8
000000000004700c	b.eq	0x47114
0000000000047010	mov	x26, #0x0
0000000000047014	ldr	x23, [x0, #0x38]
0000000000047018	add	x24, x20, #0x10
000000000004701c	mov	w28, #-0x1
0000000000047020	ldr	x27, [x8, x26, lsl #3]
0000000000047024	ldr	x25, [x27, #0x8]
0000000000047028	ldr	x8, [x21]
000000000004702c	ldr	x8, [x8, #0x20]
0000000000047030	mov	x0, x21
0000000000047034	blr	x8
0000000000047038	mov	x2, x0
000000000004703c	mov	x0, x25
0000000000047040	mov	x1, x23
0000000000047044	bl	__ZNK8ccScreen22MatchesTargetBitscreenEPKvb
0000000000047048	cmn	w0, #0x1
000000000004704c	b.eq	0x47100
0000000000047050	ldr	w25, [x27, #0x10]
0000000000047054	cmp	w25, w28
0000000000047058	b.eq	0x47100
000000000004705c	ldp	x9, x8, [x20, #0x8]
0000000000047060	cmp	x9, x8
0000000000047064	b.hs	0x47074
0000000000047068	str	w25, [x9], #0x4
000000000004706c	str	x9, [x20, #0x8]
0000000000047070	b	0x470fc
0000000000047074	ldr	x0, [x20]
0000000000047078	sub	x10, x9, x0
000000000004707c	asr	x28, x10, #2
0000000000047080	add	x10, x28, #0x1
0000000000047084	lsr	x11, x10, #62
0000000000047088	cbnz	x11, 0x4713c
000000000004708c	sub	x8, x8, x0
0000000000047090	asr	x11, x8, #1
0000000000047094	cmp	x11, x10
0000000000047098	csel	x10, x11, x10, hi
000000000004709c	mov	x11, #0x7ffffffffffffffc
00000000000470a0	cmp	x8, x11
00000000000470a4	mov	x8, #0x3fffffffffffffff
00000000000470a8	csel	x1, x10, x8, lo
00000000000470ac	cbz	x1, 0x470c4
00000000000470b0	mov	x0, x24
00000000000470b4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000470b8	mov	x8, x0
00000000000470bc	ldp	x0, x9, [x20]
00000000000470c0	b	0x470c8
00000000000470c4	mov	x8, #0x0
00000000000470c8	add	x10, x8, x28, lsl #2
00000000000470cc	mov	x11, x10
00000000000470d0	str	w25, [x11], #0x4
00000000000470d4	cmp	x9, x0
00000000000470d8	b.eq	0x470e8
00000000000470dc	ldr	w12, [x9, #-0x4]!
00000000000470e0	str	w12, [x10, #-0x4]!
00000000000470e4	b	0x470d4
00000000000470e8	add	x8, x8, x1, lsl #2
00000000000470ec	stp	x10, x11, [x20]
00000000000470f0	str	x8, [x20, #0x10]
00000000000470f4	cbz	x0, 0x470fc
00000000000470f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000470fc	ldr	w28, [x27, #0x10]
0000000000047100	add	w26, w26, #0x1
0000000000047104	ldp	x8, x9, [x22, #0x8]
0000000000047108	sub	x9, x9, x8
000000000004710c	cmp	x26, x9, asr #3
0000000000047110	b.lo	0x47020
0000000000047114	ldr	x8, [x19]
0000000000047118	ldr	x1, [x8, #0x8]
000000000004711c	mov	x0, x19
0000000000047120	ldp	x29, x30, [sp, #0x50]
0000000000047124	ldp	x20, x19, [sp, #0x40]
0000000000047128	ldp	x22, x21, [sp, #0x30]
000000000004712c	ldp	x24, x23, [sp, #0x20]
0000000000047130	ldp	x26, x25, [sp, #0x10]
0000000000047134	ldp	x28, x27, [sp], #0x60
0000000000047138	br	x1
000000000004713c	mov	x0, x20
0000000000047140	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000047144	brk	#0x1
0000000000047148	b	0x47154
000000000004714c	b	0x47154
0000000000047150	b	0x47154
0000000000047154	mov	x20, x0
0000000000047158	ldr	x8, [x19]
000000000004715c	ldr	x8, [x8, #0x8]
0000000000047160	mov	x0, x19
0000000000047164	blr	x8
0000000000047168	mov	x0, x20
000000000004716c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsRxnScreen::GetTargetScreen(ccMoleculeOrReaction const&) const`

- **符号原名**：`__ZNK13lcfsRxnScreen15GetTargetScreenERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000046f28	sub	sp, sp, #0xc0
0000000000046f2c	stp	x22, x21, [sp, #0x90]
0000000000046f30	stp	x20, x19, [sp, #0xa0]
0000000000046f34	stp	x29, x30, [sp, #0xb0]
0000000000046f38	add	x29, sp, #0xb0
0000000000046f3c	mov	x20, x1
0000000000046f40	add	x21, sp, #0x8
0000000000046f44	add	x8, sp, #0x8
0000000000046f48	mov	w0, #0x0
0000000000046f4c	bl	__ZN12_GLOBAL__N_113Setup_ScreensEN8ccScreen9QueryFlagE
0000000000046f50	mov	w0, #0x20
0000000000046f54	bl	0x889298 ; symbol stub for: __Znwm
0000000000046f58	mov	x19, x0
0000000000046f5c	add	x21, x21, #0x28
0000000000046f60	ldr	w2, [sp, #0x88]
0000000000046f64	ldr	w5, [sp, #0x28]
0000000000046f68	add	x4, sp, #0x8
0000000000046f6c	mov	x1, x20
0000000000046f70	mov	x3, x21
0000000000046f74	mov	x6, #0x0
0000000000046f78	mov	x7, #0x0
0000000000046f7c	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
0000000000046f80	mov	x0, x21
0000000000046f84	bl	__ZN16ScreenParametersD1Ev
0000000000046f88	mov	x0, x19
0000000000046f8c	ldp	x29, x30, [sp, #0xb0]
0000000000046f90	ldp	x20, x19, [sp, #0xa0]
0000000000046f94	ldp	x22, x21, [sp, #0x90]
0000000000046f98	add	sp, sp, #0xc0
0000000000046f9c	ret
0000000000046fa0	mov	x20, x0
0000000000046fa4	mov	x0, x19
0000000000046fa8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000046fac	b	0x46fb4
0000000000046fb0	mov	x20, x0
0000000000046fb4	add	x8, sp, #0x8
0000000000046fb8	add	x0, x8, #0x28
0000000000046fbc	bl	__ZN16ScreenParametersD1Ev
0000000000046fc0	mov	x0, x20
0000000000046fc4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsRxnScreen::~lcfsRxnScreen()`

- **符号原名**：`__ZN13lcfsRxnScreenD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000000473b0	stp	x20, x19, [sp, #-0x20]!
00000000000473b4	stp	x29, x30, [sp, #0x10]
00000000000473b8	add	x29, sp, #0x10
00000000000473bc	mov	x19, x0
00000000000473c0	adrp	x8, 2398 ; 0x9a5000
00000000000473c4	add	x8, x8, #0xe08
00000000000473c8	add	x8, x8, #0x10
00000000000473cc	str	x8, [x0], #0x8
00000000000473d0	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI16lcsfSingleScreenNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
00000000000473d4	mov	x0, x19
00000000000473d8	ldp	x29, x30, [sp, #0x10]
00000000000473dc	ldp	x20, x19, [sp], #0x20
00000000000473e0	ret
```

### `lcfsRxnScreen::~lcfsRxnScreen()`

- **符号原名**：`__ZN13lcfsRxnScreenD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000000473e4	stp	x20, x19, [sp, #-0x20]!
00000000000473e8	stp	x29, x30, [sp, #0x10]
00000000000473ec	add	x29, sp, #0x10
00000000000473f0	mov	x19, x0
00000000000473f4	adrp	x8, 2398 ; 0x9a5000
00000000000473f8	add	x8, x8, #0xe08
00000000000473fc	add	x8, x8, #0x10
0000000000047400	str	x8, [x0], #0x8
0000000000047404	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI16lcsfSingleScreenNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
0000000000047408	mov	x0, x19
000000000004740c	ldp	x29, x30, [sp, #0x10]
0000000000047410	ldp	x20, x19, [sp], #0x20
0000000000047414	b	0x889280 ; symbol stub for: __ZdlPv
```


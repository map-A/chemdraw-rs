# 类反汇编规范：`ccBondFlags`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccBondFlags::ccBondFlags()` | 3 | Trivial/Inline |
| `ccBondFlags::ccBondFlags()` | 3 | Trivial/Inline |
| `ccBondFlags::ccBondFlags(unsigned int)` | 2 | Trivial/Inline |
| `ccBondFlags::ccBondFlags(unsigned int)` | 2 | Trivial/Inline |
| `ccBondFlags::ccBondFlags(ccBondFlags const&)` | 3 | Trivial/Inline |
| `ccBondFlags::ccBondFlags(ccBondFlags const&)` | 3 | Trivial/Inline |
| `ccBondFlags::ccBondFlags(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 97 | Complex |
| `ccBondFlags::ccBondFlags(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 1 | Trivial/Inline |
| `ccBondFlags::Text() const` | 136 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccBondFlags::Text() const`

- **符号原名**：`__ZNK11ccBondFlags4TextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：136 行

```asm
00000000005aba3c	sub	sp, sp, #0x70
00000000005aba40	stp	x22, x21, [sp, #0x40]
00000000005aba44	stp	x20, x19, [sp, #0x50]
00000000005aba48	stp	x29, x30, [sp, #0x60]
00000000005aba4c	add	x29, sp, #0x60
00000000005aba50	mov	x20, x0
00000000005aba54	mov	x19, x8
00000000005aba58	ldr	w8, [x0]
00000000005aba5c	mov	w9, #-0x703d
00000000005aba60	and	w8, w8, w9
00000000005aba64	stur	w8, [x29, #-0x28]
00000000005aba68	adrp	x0, 1093 ; 0x9f0000
00000000005aba6c	add	x0, x0, #0xad8
00000000005aba70	sub	x1, x29, #0x28
00000000005aba74	mov	x8, x19
00000000005aba78	mov	x2, #0x0
00000000005aba7c	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
00000000005aba80	ldr	w8, [x20]
00000000005aba84	ubfx	w21, w8, #2, #4
00000000005aba88	orr	w9, w21, #0x4
00000000005aba8c	cmp	w9, #0x4
00000000005aba90	b.eq	0x5abb40
00000000005aba94	adrp	x1, 904 ; 0x933000
00000000005aba98	add	x1, x1, #0xbad ; literal pool for: "MstSter="
00000000005aba9c	add	x0, sp, #0x8
00000000005abaa0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005abaa4	mov	x0, x21
00000000005abaa8	bl	__Z13ccStereoChars12ccStereoCode
00000000005abaac	mov	x1, x0
00000000005abab0	add	x0, sp, #0x8
00000000005abab4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005abab8	ldr	q0, [x0]
00000000005ababc	ldr	x8, [x0, #0x10]
00000000005abac0	str	x8, [sp, #0x30]
00000000005abac4	str	q0, [sp, #0x20]
00000000005abac8	stp	xzr, xzr, [x0, #0x8]
00000000005abacc	str	xzr, [x0]
00000000005abad0	ldrb	w8, [x19, #0x17]
00000000005abad4	sxtb	w9, w8
00000000005abad8	ldr	x10, [x19, #0x8]
00000000005abadc	cmp	w9, #0x0
00000000005abae0	csel	x8, x10, x8, lt
00000000005abae4	cbz	x8, 0x5abaf8
00000000005abae8	adrp	x1, 876 ; 0x917000
00000000005abaec	add	x1, x1, #0x859 ; literal pool for: ","
00000000005abaf0	mov	x0, x19
00000000005abaf4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005abaf8	ldrb	w8, [sp, #0x37]
00000000005abafc	sxtb	w9, w8
00000000005abb00	ldp	x10, x11, [sp, #0x20]
00000000005abb04	cmp	w9, #0x0
00000000005abb08	add	x9, sp, #0x20
00000000005abb0c	csel	x1, x10, x9, lt
00000000005abb10	csel	x2, x11, x8, lt
00000000005abb14	mov	x0, x19
00000000005abb18	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005abb1c	ldrsb	w8, [sp, #0x37]
00000000005abb20	tbz	w8, #0x1f, 0x5abb2c
00000000005abb24	ldr	x0, [sp, #0x20]
00000000005abb28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abb2c	ldrsb	w8, [sp, #0x1f]
00000000005abb30	tbz	w8, #0x1f, 0x5abb3c
00000000005abb34	ldr	x0, [sp, #0x8]
00000000005abb38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abb3c	ldr	w8, [x20]
00000000005abb40	ubfx	w20, w8, #12, #3
00000000005abb44	cbz	w20, 0x5abbf0
00000000005abb48	adrp	x1, 904 ; 0x933000
00000000005abb4c	add	x1, x1, #0xbb6 ; literal pool for: "NonGSter="
00000000005abb50	add	x0, sp, #0x8
00000000005abb54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005abb58	mov	x0, x20
00000000005abb5c	bl	__Z16ccStereoNgString14ccStereoCodeNG
00000000005abb60	mov	x1, x0
00000000005abb64	add	x0, sp, #0x8
00000000005abb68	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005abb6c	ldr	q0, [x0]
00000000005abb70	ldr	x8, [x0, #0x10]
00000000005abb74	str	x8, [sp, #0x30]
00000000005abb78	str	q0, [sp, #0x20]
00000000005abb7c	stp	xzr, xzr, [x0, #0x8]
00000000005abb80	str	xzr, [x0]
00000000005abb84	ldrb	w8, [x19, #0x17]
00000000005abb88	sxtb	w9, w8
00000000005abb8c	ldr	x10, [x19, #0x8]
00000000005abb90	cmp	w9, #0x0
00000000005abb94	csel	x8, x10, x8, lt
00000000005abb98	cbz	x8, 0x5abbac
00000000005abb9c	adrp	x1, 876 ; 0x917000
00000000005abba0	add	x1, x1, #0x859 ; literal pool for: ","
00000000005abba4	mov	x0, x19
00000000005abba8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005abbac	ldrb	w8, [sp, #0x37]
00000000005abbb0	sxtb	w9, w8
00000000005abbb4	ldp	x10, x11, [sp, #0x20]
00000000005abbb8	cmp	w9, #0x0
00000000005abbbc	add	x9, sp, #0x20
00000000005abbc0	csel	x1, x10, x9, lt
00000000005abbc4	csel	x2, x11, x8, lt
00000000005abbc8	mov	x0, x19
00000000005abbcc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005abbd0	ldrsb	w8, [sp, #0x37]
00000000005abbd4	tbz	w8, #0x1f, 0x5abbe0
00000000005abbd8	ldr	x0, [sp, #0x20]
00000000005abbdc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abbe0	ldrsb	w8, [sp, #0x1f]
00000000005abbe4	tbz	w8, #0x1f, 0x5abbf0
00000000005abbe8	ldr	x0, [sp, #0x8]
00000000005abbec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abbf0	ldp	x29, x30, [sp, #0x60]
00000000005abbf4	ldp	x20, x19, [sp, #0x50]
00000000005abbf8	ldp	x22, x21, [sp, #0x40]
00000000005abbfc	add	sp, sp, #0x70
00000000005abc00	ret
00000000005abc04	b	0x5abc0c
00000000005abc08	b	0x5abc18
00000000005abc0c	mov	x20, x0
00000000005abc10	b	0x5abc44
00000000005abc14	b	0x5abc30
00000000005abc18	mov	x20, x0
00000000005abc1c	ldrsb	w8, [sp, #0x37]
00000000005abc20	tbz	w8, #0x1f, 0x5abc34
00000000005abc24	ldr	x0, [sp, #0x20]
00000000005abc28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abc2c	b	0x5abc34
00000000005abc30	mov	x20, x0
00000000005abc34	ldrsb	w8, [sp, #0x1f]
00000000005abc38	tbz	w8, #0x1f, 0x5abc44
00000000005abc3c	ldr	x0, [sp, #0x8]
00000000005abc40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abc44	ldrsb	w8, [x19, #0x17]
00000000005abc48	tbz	w8, #0x1f, 0x5abc54
00000000005abc4c	ldr	x0, [x19]
00000000005abc50	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abc54	mov	x0, x20
00000000005abc58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccBondFlags::ccBondFlags(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN11ccBondFlagsC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
00000000005ab5c8	sub	sp, sp, #0x90
00000000005ab5cc	stp	x22, x21, [sp, #0x60]
00000000005ab5d0	stp	x20, x19, [sp, #0x70]
00000000005ab5d4	stp	x29, x30, [sp, #0x80]
00000000005ab5d8	add	x29, sp, #0x80
00000000005ab5dc	mov	x20, x2
00000000005ab5e0	mov	x19, x0
00000000005ab5e4	str	wzr, [x0]
00000000005ab5e8	ldrsb	w8, [x1, #0x17]
00000000005ab5ec	tbnz	w8, #0x1f, 0x5ab604
00000000005ab5f0	ldr	q0, [x1]
00000000005ab5f4	str	q0, [sp, #0x40]
00000000005ab5f8	ldr	x8, [x1, #0x10]
00000000005ab5fc	str	x8, [sp, #0x50]
00000000005ab600	b	0x5ab614
00000000005ab604	ldp	x8, x2, [x1]
00000000005ab608	add	x0, sp, #0x40
00000000005ab60c	mov	x1, x8
00000000005ab610	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005ab614	add	x1, sp, #0x40
00000000005ab618	mov	x0, x19
00000000005ab61c	mov	x2, x20
00000000005ab620	bl	__Z30ReadFlagsCommonToAtomsAndBondsI11ccBondFlagsEbRT_RNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPP5ccErr
00000000005ab624	tbz	w0, #0x0, 0x5ab6d0
00000000005ab628	ldrsb	w8, [sp, #0x57]
00000000005ab62c	ldr	x9, [sp, #0x40]
00000000005ab630	cmp	w8, #0x0
00000000005ab634	add	x8, sp, #0x40
00000000005ab638	csel	x1, x9, x8, lt
00000000005ab63c	adrp	x0, 1093 ; 0x9f0000
00000000005ab640	add	x0, x0, #0xad8
00000000005ab644	add	x2, sp, #0x3c
00000000005ab648	mov	w3, #0x0
00000000005ab64c	mov	w4, #0x2
00000000005ab650	mov	x5, #0x0
00000000005ab654	mov	x6, #0x0
00000000005ab658	bl	__ZNK2cs19csCodeNamesMapFlags14LookUpTextListEPKcRjNS_11csMatchCaseEmS2_PNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
00000000005ab65c	tbz	w0, #0x0, 0x5ab674
00000000005ab660	ldr	w8, [sp, #0x3c]
00000000005ab664	ldr	w9, [x19]
00000000005ab668	orr	w8, w9, w8
00000000005ab66c	str	w8, [x19]
00000000005ab670	b	0x5ab6d0
00000000005ab674	adrp	x0, 904 ; 0x933000
00000000005ab678	add	x0, x0, #0xb9e ; literal pool for: "Unrecognized: "
00000000005ab67c	add	x21, sp, #0x8
00000000005ab680	add	x8, sp, #0x8
00000000005ab684	add	x1, sp, #0x40
00000000005ab688	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000005ab68c	ldrsb	w8, [sp, #0x1f]
00000000005ab690	ldr	x9, [sp, #0x8]
00000000005ab694	cmp	w8, #0x0
00000000005ab698	csel	x1, x9, x21, lt
00000000005ab69c	add	x0, sp, #0x20
00000000005ab6a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ab6a4	add	x1, sp, #0x20
00000000005ab6a8	mov	x0, x20
00000000005ab6ac	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000005ab6b0	ldrsb	w8, [sp, #0x37]
00000000005ab6b4	tbz	w8, #0x1f, 0x5ab6c0
00000000005ab6b8	ldr	x0, [sp, #0x20]
00000000005ab6bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab6c0	ldrsb	w8, [sp, #0x1f]
00000000005ab6c4	tbz	w8, #0x1f, 0x5ab6d0
00000000005ab6c8	ldr	x0, [sp, #0x8]
00000000005ab6cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab6d0	ldrsb	w8, [sp, #0x57]
00000000005ab6d4	tbz	w8, #0x1f, 0x5ab6e0
00000000005ab6d8	ldr	x0, [sp, #0x40]
00000000005ab6dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab6e0	mov	x0, x19
00000000005ab6e4	ldp	x29, x30, [sp, #0x80]
00000000005ab6e8	ldp	x20, x19, [sp, #0x70]
00000000005ab6ec	ldp	x22, x21, [sp, #0x60]
00000000005ab6f0	add	sp, sp, #0x90
00000000005ab6f4	ret
00000000005ab6f8	mov	x19, x0
00000000005ab6fc	ldrsb	w8, [sp, #0x37]
00000000005ab700	tbz	w8, #0x1f, 0x5ab714
00000000005ab704	ldr	x0, [sp, #0x20]
00000000005ab708	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab70c	b	0x5ab714
00000000005ab710	mov	x19, x0
00000000005ab714	ldrsb	w8, [sp, #0x1f]
00000000005ab718	tbz	w8, #0x1f, 0x5ab734
00000000005ab71c	ldr	x0, [sp, #0x8]
00000000005ab720	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab724	b	0x5ab734
00000000005ab728	b	0x5ab730
00000000005ab72c	b	0x5ab730
00000000005ab730	mov	x19, x0
00000000005ab734	ldrsb	w8, [sp, #0x57]
00000000005ab738	tbz	w8, #0x1f, 0x5ab744
00000000005ab73c	ldr	x0, [sp, #0x40]
00000000005ab740	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab744	mov	x0, x19
00000000005ab748	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


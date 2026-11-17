# 类反汇编规范：`ccAtomFlags`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAtomFlags::ccAtomFlags()` | 3 | Trivial/Inline |
| `ccAtomFlags::ccAtomFlags()` | 3 | Trivial/Inline |
| `ccAtomFlags::ccAtomFlags(unsigned int)` | 2 | Trivial/Inline |
| `ccAtomFlags::ccAtomFlags(unsigned int)` | 2 | Trivial/Inline |
| `ccAtomFlags::ccAtomFlags(ccAtomFlags const&)` | 3 | Trivial/Inline |
| `ccAtomFlags::ccAtomFlags(ccAtomFlags const&)` | 3 | Trivial/Inline |
| `ccAtomFlags::ccAtomFlags(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 278 | Complex |
| `ccAtomFlags::ccAtomFlags(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 1 | Trivial/Inline |
| `ccAtomFlags::Text() const` | 187 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAtomFlags::ccAtomFlags(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN11ccAtomFlagsC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：278 行

```asm
00000000005aab54	sub	sp, sp, #0x1c0
00000000005aab58	stp	x28, x27, [sp, #0x160]
00000000005aab5c	stp	x26, x25, [sp, #0x170]
00000000005aab60	stp	x24, x23, [sp, #0x180]
00000000005aab64	stp	x22, x21, [sp, #0x190]
00000000005aab68	stp	x20, x19, [sp, #0x1a0]
00000000005aab6c	stp	x29, x30, [sp, #0x1b0]
00000000005aab70	add	x29, sp, #0x1b0
00000000005aab74	mov	x20, x2
00000000005aab78	mov	x19, x0
00000000005aab7c	str	wzr, [x0]
00000000005aab80	ldrsb	w8, [x1, #0x17]
00000000005aab84	tbnz	w8, #0x1f, 0x5aab9c
00000000005aab88	ldr	q0, [x1]
00000000005aab8c	stur	q0, [x29, #-0x70]
00000000005aab90	ldr	x8, [x1, #0x10]
00000000005aab94	stur	x8, [x29, #-0x60]
00000000005aab98	b	0x5aabac
00000000005aab9c	ldp	x8, x2, [x1]
00000000005aaba0	sub	x0, x29, #0x70
00000000005aaba4	mov	x1, x8
00000000005aaba8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005aabac	sub	x1, x29, #0x70
00000000005aabb0	mov	x0, x19
00000000005aabb4	mov	x2, x20
00000000005aabb8	bl	__Z30ReadFlagsCommonToAtomsAndBondsI11ccAtomFlagsEbRT_RNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPP5ccErr
00000000005aabbc	tbz	w0, #0x0, 0x5aaea4
00000000005aabc0	sub	x21, x29, #0x70
00000000005aabc4	sub	x0, x29, #0x70
00000000005aabc8	mov	w1, #0x3d
00000000005aabcc	mov	x2, #0x0
00000000005aabd0	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000005aabd4	cmn	x0, #0x1
00000000005aabd8	b.eq	0x5aae00
00000000005aabdc	adrp	x2, 877 ; 0x917000
00000000005aabe0	add	x2, x2, #0x859 ; literal pool for: ","
00000000005aabe4	add	x0, sp, #0x68
00000000005aabe8	sub	x1, x29, #0x70
00000000005aabec	mov	w3, #0x20
00000000005aabf0	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000005aabf4	stp	xzr, xzr, [sp, #0x50]
00000000005aabf8	add	x28, sp, #0x50
00000000005aabfc	adrp	x21, 905 ; 0x933000
00000000005aac00	add	x21, x21, #0xb76 ; literal pool for: "RxnSter"
00000000005aac04	str	xzr, [sp, #0x60]
00000000005aac08	adrp	x22, 905 ; 0x933000
00000000005aac0c	add	x22, x22, #0xb86 ; literal pool for: "Bad format at 'RxnSter'"
00000000005aac10	adrp	x23, 905 ; 0x933000
00000000005aac14	add	x23, x23, #0xb7e ; literal pool for: "Inv"
00000000005aac18	stp	xzr, xzr, [sp, #0x38]
00000000005aac1c	adrp	x24, 905 ; 0x933000
00000000005aac20	add	x24, x24, #0xb82 ; literal pool for: "Ret"
00000000005aac24	adrp	x25, 877 ; 0x917000
00000000005aac28	add	x25, x25, #0x859 ; literal pool for: ","
00000000005aac2c	str	xzr, [sp, #0x48]
00000000005aac30	add	x0, sp, #0x68
00000000005aac34	add	x1, sp, #0x50
00000000005aac38	mov	x2, #0x0
00000000005aac3c	mov	x3, #0x0
00000000005aac40	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000005aac44	cbz	w0, 0x5aadc8
00000000005aac48	ldrsb	w8, [sp, #0x67]
00000000005aac4c	ldr	x9, [sp, #0x50]
00000000005aac50	cmp	w8, #0x0
00000000005aac54	csel	x0, x9, x28, lt
00000000005aac58	mov	x1, x21
00000000005aac5c	mov	w2, #0x0
00000000005aac60	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
00000000005aac64	cbz	w0, 0x5aacd8
00000000005aac68	ldrsb	w8, [sp, #0x67]
00000000005aac6c	ldr	x9, [sp, #0x50]
00000000005aac70	cmp	w8, #0x0
00000000005aac74	csel	x0, x9, x28, lt
00000000005aac78	mov	w1, #0x3d
00000000005aac7c	bl	0x889b50 ; symbol stub for: _strchr
00000000005aac80	cbz	x0, 0x5aad88
00000000005aac84	add	x26, x0, #0x1
00000000005aac88	add	x0, sp, #0x20
00000000005aac8c	mov	x1, x26
00000000005aac90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005aac94	add	x0, sp, #0x8
00000000005aac98	mov	x1, x23
00000000005aac9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005aaca0	add	x0, sp, #0x20
00000000005aaca4	add	x1, sp, #0x8
00000000005aaca8	mov	w2, #0x0
00000000005aacac	bl	__ZN2cs9str_equalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000005aacb0	mov	x27, x0
00000000005aacb4	ldrsb	w8, [sp, #0x1f]
00000000005aacb8	tbz	w8, #0x1f, 0x5aacc4
00000000005aacbc	ldr	x0, [sp, #0x8]
00000000005aacc0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aacc4	ldrsb	w8, [sp, #0x37]
00000000005aacc8	tbnz	w8, #0x1f, 0x5aad20
00000000005aaccc	tbz	w27, #0x0, 0x5aad2c
00000000005aacd0	mov	w8, #0x4000
00000000005aacd4	b	0x5aadb4
00000000005aacd8	ldrb	w8, [sp, #0x4f]
00000000005aacdc	sxtb	w9, w8
00000000005aace0	ldr	x10, [sp, #0x40]
00000000005aace4	cmp	w9, #0x0
00000000005aace8	csel	x8, x10, x8, lt
00000000005aacec	cbz	x8, 0x5aacfc
00000000005aacf0	add	x0, sp, #0x38
00000000005aacf4	mov	x1, x25
00000000005aacf8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005aacfc	ldrb	w8, [sp, #0x67]
00000000005aad00	sxtb	w9, w8
00000000005aad04	ldp	x10, x11, [sp, #0x50]
00000000005aad08	cmp	w9, #0x0
00000000005aad0c	csel	x1, x10, x28, lt
00000000005aad10	csel	x2, x11, x8, lt
00000000005aad14	add	x0, sp, #0x38
00000000005aad18	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005aad1c	b	0x5aac30
00000000005aad20	ldr	x0, [sp, #0x20]
00000000005aad24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aad28	tbnz	w27, #0x0, 0x5aacd0
00000000005aad2c	add	x0, sp, #0x20
00000000005aad30	mov	x1, x26
00000000005aad34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005aad38	add	x0, sp, #0x8
00000000005aad3c	mov	x1, x24
00000000005aad40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005aad44	add	x0, sp, #0x20
00000000005aad48	add	x1, sp, #0x8
00000000005aad4c	mov	w2, #0x0
00000000005aad50	bl	__ZN2cs9str_equalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000005aad54	mov	x26, x0
00000000005aad58	ldrsb	w8, [sp, #0x1f]
00000000005aad5c	tbz	w8, #0x1f, 0x5aad68
00000000005aad60	ldr	x0, [sp, #0x8]
00000000005aad64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aad68	ldrsb	w8, [sp, #0x37]
00000000005aad6c	tbnz	w8, #0x1f, 0x5aad7c
00000000005aad70	tbz	w26, #0x0, 0x5aad88
00000000005aad74	mov	w8, #0x8000
00000000005aad78	b	0x5aadb4
00000000005aad7c	ldr	x0, [sp, #0x20]
00000000005aad80	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aad84	tbnz	w26, #0x0, 0x5aad74
00000000005aad88	add	x0, sp, #0x20
00000000005aad8c	mov	x1, x22
00000000005aad90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005aad94	add	x1, sp, #0x20
00000000005aad98	mov	x0, x20
00000000005aad9c	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000005aada0	ldrsb	w8, [sp, #0x37]
00000000005aada4	tbz	w8, #0x1f, 0x5aadb0
00000000005aada8	ldr	x0, [sp, #0x20]
00000000005aadac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aadb0	mov	w8, #0x0
00000000005aadb4	ldr	w9, [x19]
00000000005aadb8	and	w9, w9, #0xffff3fff
00000000005aadbc	orr	w8, w9, w8
00000000005aadc0	str	w8, [x19]
00000000005aadc4	b	0x5aac30
00000000005aadc8	sub	x0, x29, #0x70
00000000005aadcc	add	x1, sp, #0x38
00000000005aadd0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005aadd4	ldrsb	w8, [sp, #0x4f]
00000000005aadd8	sub	x21, x29, #0x70
00000000005aaddc	tbz	w8, #0x1f, 0x5aade8
00000000005aade0	ldr	x0, [sp, #0x38]
00000000005aade4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aade8	ldrsb	w8, [sp, #0x67]
00000000005aadec	tbz	w8, #0x1f, 0x5aadf8
00000000005aadf0	ldr	x0, [sp, #0x50]
00000000005aadf4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aadf8	add	x0, sp, #0x68
00000000005aadfc	bl	__ZN2cs11csTokenizerD2Ev
00000000005aae00	ldursb	w8, [x29, #-0x59]
00000000005aae04	ldur	x9, [x29, #-0x70]
00000000005aae08	cmp	w8, #0x0
00000000005aae0c	csel	x1, x9, x21, lt
00000000005aae10	adrp	x0, 1094 ; 0x9f0000
00000000005aae14	add	x0, x0, #0xa98
00000000005aae18	add	x2, sp, #0x38
00000000005aae1c	mov	w3, #0x0
00000000005aae20	mov	w4, #0x2
00000000005aae24	mov	x5, #0x0
00000000005aae28	mov	x6, #0x0
00000000005aae2c	bl	__ZNK2cs19csCodeNamesMapFlags14LookUpTextListEPKcRjNS_11csMatchCaseEmS2_PNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
00000000005aae30	tbz	w0, #0x0, 0x5aae48
00000000005aae34	ldr	w8, [sp, #0x38]
00000000005aae38	ldr	w9, [x19]
00000000005aae3c	orr	w8, w9, w8
00000000005aae40	str	w8, [x19]
00000000005aae44	b	0x5aaea4
00000000005aae48	adrp	x0, 905 ; 0x933000
00000000005aae4c	add	x0, x0, #0xb9e ; literal pool for: "Unrecognized: "
00000000005aae50	add	x21, sp, #0x50
00000000005aae54	add	x8, sp, #0x50
00000000005aae58	sub	x1, x29, #0x70
00000000005aae5c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000005aae60	ldrsb	w8, [sp, #0x67]
00000000005aae64	ldr	x9, [sp, #0x50]
00000000005aae68	cmp	w8, #0x0
00000000005aae6c	csel	x1, x9, x21, lt
00000000005aae70	add	x0, sp, #0x68
00000000005aae74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005aae78	add	x1, sp, #0x68
00000000005aae7c	mov	x0, x20
00000000005aae80	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000005aae84	ldrsb	w8, [sp, #0x7f]
00000000005aae88	tbz	w8, #0x1f, 0x5aae94
00000000005aae8c	ldr	x0, [sp, #0x68]
00000000005aae90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aae94	ldrsb	w8, [sp, #0x67]
00000000005aae98	tbz	w8, #0x1f, 0x5aaea4
00000000005aae9c	ldr	x0, [sp, #0x50]
00000000005aaea0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aaea4	ldursb	w8, [x29, #-0x59]
00000000005aaea8	tbz	w8, #0x1f, 0x5aaeb4
00000000005aaeac	ldur	x0, [x29, #-0x70]
00000000005aaeb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aaeb4	mov	x0, x19
00000000005aaeb8	ldp	x29, x30, [sp, #0x1b0]
00000000005aaebc	ldp	x20, x19, [sp, #0x1a0]
00000000005aaec0	ldp	x22, x21, [sp, #0x190]
00000000005aaec4	ldp	x24, x23, [sp, #0x180]
00000000005aaec8	ldp	x26, x25, [sp, #0x170]
00000000005aaecc	ldp	x28, x27, [sp, #0x160]
00000000005aaed0	add	sp, sp, #0x1c0
00000000005aaed4	ret
00000000005aaed8	mov	x19, x0
00000000005aaedc	ldrsb	w8, [sp, #0x7f]
00000000005aaee0	tbz	w8, #0x1f, 0x5aaef4
00000000005aaee4	ldr	x0, [sp, #0x68]
00000000005aaee8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aaeec	b	0x5aaef4
00000000005aaef0	mov	x19, x0
00000000005aaef4	ldrsb	w8, [sp, #0x67]
00000000005aaef8	tbz	w8, #0x1f, 0x5aaf94
00000000005aaefc	ldr	x0, [sp, #0x50]
00000000005aaf00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aaf04	b	0x5aaf94
00000000005aaf08	b	0x5aaf18
00000000005aaf0c	b	0x5aaf68
00000000005aaf10	b	0x5aaf18
00000000005aaf14	b	0x5aaf18
00000000005aaf18	mov	x19, x0
00000000005aaf1c	b	0x5aaf94
00000000005aaf20	b	0x5aaf34
00000000005aaf24	b	0x5aaf4c
00000000005aaf28	b	0x5aaf68
00000000005aaf2c	b	0x5aaf4c
00000000005aaf30	b	0x5aaf68
00000000005aaf34	mov	x19, x0
00000000005aaf38	ldrsb	w8, [sp, #0x1f]
; ... (truncated 28 instructions)
```

### `ccAtomFlags::Text() const`

- **符号原名**：`__ZNK11ccAtomFlags4TextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：187 行

```asm
00000000005ab29c	sub	sp, sp, #0x70
00000000005ab2a0	stp	x22, x21, [sp, #0x40]
00000000005ab2a4	stp	x20, x19, [sp, #0x50]
00000000005ab2a8	stp	x29, x30, [sp, #0x60]
00000000005ab2ac	add	x29, sp, #0x60
00000000005ab2b0	mov	x20, x0
00000000005ab2b4	mov	x19, x8
00000000005ab2b8	ldr	w8, [x0]
00000000005ab2bc	mov	w9, #-0xf83d
00000000005ab2c0	and	w8, w8, w9
00000000005ab2c4	stur	w8, [x29, #-0x28]
00000000005ab2c8	adrp	x0, 1093 ; 0x9f0000
00000000005ab2cc	add	x0, x0, #0xa98
00000000005ab2d0	sub	x1, x29, #0x28
00000000005ab2d4	mov	x8, x19
00000000005ab2d8	mov	x2, #0x0
00000000005ab2dc	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
00000000005ab2e0	ldr	w8, [x20]
00000000005ab2e4	ubfx	w21, w8, #2, #4
00000000005ab2e8	orr	w9, w21, #0x4
00000000005ab2ec	cmp	w9, #0x4
00000000005ab2f0	b.eq	0x5ab3a0
00000000005ab2f4	adrp	x1, 904 ; 0x933000
00000000005ab2f8	add	x1, x1, #0xbad ; literal pool for: "MstSter="
00000000005ab2fc	add	x0, sp, #0x8
00000000005ab300	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ab304	mov	x0, x21
00000000005ab308	bl	__Z13ccStereoChars12ccStereoCode
00000000005ab30c	mov	x1, x0
00000000005ab310	add	x0, sp, #0x8
00000000005ab314	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005ab318	ldr	q0, [x0]
00000000005ab31c	ldr	x8, [x0, #0x10]
00000000005ab320	str	x8, [sp, #0x30]
00000000005ab324	str	q0, [sp, #0x20]
00000000005ab328	stp	xzr, xzr, [x0, #0x8]
00000000005ab32c	str	xzr, [x0]
00000000005ab330	ldrb	w8, [x19, #0x17]
00000000005ab334	sxtb	w9, w8
00000000005ab338	ldr	x10, [x19, #0x8]
00000000005ab33c	cmp	w9, #0x0
00000000005ab340	csel	x8, x10, x8, lt
00000000005ab344	cbz	x8, 0x5ab358
00000000005ab348	adrp	x1, 876 ; 0x917000
00000000005ab34c	add	x1, x1, #0x859 ; literal pool for: ","
00000000005ab350	mov	x0, x19
00000000005ab354	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005ab358	ldrb	w8, [sp, #0x37]
00000000005ab35c	sxtb	w9, w8
00000000005ab360	ldp	x10, x11, [sp, #0x20]
00000000005ab364	cmp	w9, #0x0
00000000005ab368	add	x9, sp, #0x20
00000000005ab36c	csel	x1, x10, x9, lt
00000000005ab370	csel	x2, x11, x8, lt
00000000005ab374	mov	x0, x19
00000000005ab378	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ab37c	ldrsb	w8, [sp, #0x37]
00000000005ab380	tbz	w8, #0x1f, 0x5ab38c
00000000005ab384	ldr	x0, [sp, #0x20]
00000000005ab388	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab38c	ldrsb	w8, [sp, #0x1f]
00000000005ab390	tbz	w8, #0x1f, 0x5ab39c
00000000005ab394	ldr	x0, [sp, #0x8]
00000000005ab398	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab39c	ldr	w8, [x20]
00000000005ab3a0	ubfx	w21, w8, #11, #3
00000000005ab3a4	cbz	w21, 0x5ab454
00000000005ab3a8	adrp	x1, 904 ; 0x933000
00000000005ab3ac	add	x1, x1, #0xbb6 ; literal pool for: "NonGSter="
00000000005ab3b0	add	x0, sp, #0x8
00000000005ab3b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ab3b8	mov	x0, x21
00000000005ab3bc	bl	__Z16ccStereoNgString14ccStereoCodeNG
00000000005ab3c0	mov	x1, x0
00000000005ab3c4	add	x0, sp, #0x8
00000000005ab3c8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005ab3cc	ldr	q0, [x0]
00000000005ab3d0	ldr	x8, [x0, #0x10]
00000000005ab3d4	str	x8, [sp, #0x30]
00000000005ab3d8	str	q0, [sp, #0x20]
00000000005ab3dc	stp	xzr, xzr, [x0, #0x8]
00000000005ab3e0	str	xzr, [x0]
00000000005ab3e4	ldrb	w8, [x19, #0x17]
00000000005ab3e8	sxtb	w9, w8
00000000005ab3ec	ldr	x10, [x19, #0x8]
00000000005ab3f0	cmp	w9, #0x0
00000000005ab3f4	csel	x8, x10, x8, lt
00000000005ab3f8	cbz	x8, 0x5ab40c
00000000005ab3fc	adrp	x1, 876 ; 0x917000
00000000005ab400	add	x1, x1, #0x859 ; literal pool for: ","
00000000005ab404	mov	x0, x19
00000000005ab408	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005ab40c	ldrb	w8, [sp, #0x37]
00000000005ab410	sxtb	w9, w8
00000000005ab414	ldp	x10, x11, [sp, #0x20]
00000000005ab418	cmp	w9, #0x0
00000000005ab41c	add	x9, sp, #0x20
00000000005ab420	csel	x1, x10, x9, lt
00000000005ab424	csel	x2, x11, x8, lt
00000000005ab428	mov	x0, x19
00000000005ab42c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ab430	ldrsb	w8, [sp, #0x37]
00000000005ab434	tbz	w8, #0x1f, 0x5ab440
00000000005ab438	ldr	x0, [sp, #0x20]
00000000005ab43c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab440	ldrsb	w8, [sp, #0x1f]
00000000005ab444	tbz	w8, #0x1f, 0x5ab450
00000000005ab448	ldr	x0, [sp, #0x8]
00000000005ab44c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab450	ldr	w8, [x20]
00000000005ab454	ubfx	w20, w8, #14, #2
00000000005ab458	cbz	w20, 0x5ab510
00000000005ab45c	adrp	x1, 893 ; 0x928000
00000000005ab460	add	x1, x1, #0xbe5 ; literal pool for: "RxnSter="
00000000005ab464	add	x0, sp, #0x8
00000000005ab468	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ab46c	adrp	x8, 904 ; 0x933000
00000000005ab470	add	x8, x8, #0xb82 ; literal pool for: "Ret"
00000000005ab474	adrp	x9, 904 ; 0x933000
00000000005ab478	add	x9, x9, #0xb7e ; literal pool for: "Inv"
00000000005ab47c	cmp	w20, #0x1
00000000005ab480	csel	x1, x9, x8, eq
00000000005ab484	add	x0, sp, #0x8
00000000005ab488	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005ab48c	ldr	q0, [x0]
00000000005ab490	ldr	x8, [x0, #0x10]
00000000005ab494	str	x8, [sp, #0x30]
00000000005ab498	str	q0, [sp, #0x20]
00000000005ab49c	stp	xzr, xzr, [x0, #0x8]
00000000005ab4a0	str	xzr, [x0]
00000000005ab4a4	ldrb	w8, [x19, #0x17]
00000000005ab4a8	sxtb	w9, w8
00000000005ab4ac	ldr	x10, [x19, #0x8]
00000000005ab4b0	cmp	w9, #0x0
00000000005ab4b4	csel	x8, x10, x8, lt
00000000005ab4b8	cbz	x8, 0x5ab4cc
00000000005ab4bc	adrp	x1, 876 ; 0x917000
00000000005ab4c0	add	x1, x1, #0x859 ; literal pool for: ","
00000000005ab4c4	mov	x0, x19
00000000005ab4c8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005ab4cc	ldrb	w8, [sp, #0x37]
00000000005ab4d0	sxtb	w9, w8
00000000005ab4d4	ldp	x10, x11, [sp, #0x20]
00000000005ab4d8	cmp	w9, #0x0
00000000005ab4dc	add	x9, sp, #0x20
00000000005ab4e0	csel	x1, x10, x9, lt
00000000005ab4e4	csel	x2, x11, x8, lt
00000000005ab4e8	mov	x0, x19
00000000005ab4ec	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ab4f0	ldrsb	w8, [sp, #0x37]
00000000005ab4f4	tbz	w8, #0x1f, 0x5ab500
00000000005ab4f8	ldr	x0, [sp, #0x20]
00000000005ab4fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab500	ldrsb	w8, [sp, #0x1f]
00000000005ab504	tbz	w8, #0x1f, 0x5ab510
00000000005ab508	ldr	x0, [sp, #0x8]
00000000005ab50c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab510	ldp	x29, x30, [sp, #0x60]
00000000005ab514	ldp	x20, x19, [sp, #0x50]
00000000005ab518	ldp	x22, x21, [sp, #0x40]
00000000005ab51c	add	sp, sp, #0x70
00000000005ab520	ret
00000000005ab524	b	0x5ab534
00000000005ab528	b	0x5ab544
00000000005ab52c	b	0x5ab55c
00000000005ab530	b	0x5ab534
00000000005ab534	mov	x20, x0
00000000005ab538	b	0x5ab570
00000000005ab53c	b	0x5ab55c
00000000005ab540	b	0x5ab544
00000000005ab544	mov	x20, x0
00000000005ab548	ldrsb	w8, [sp, #0x37]
00000000005ab54c	tbz	w8, #0x1f, 0x5ab560
00000000005ab550	ldr	x0, [sp, #0x20]
00000000005ab554	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab558	b	0x5ab560
00000000005ab55c	mov	x20, x0
00000000005ab560	ldrsb	w8, [sp, #0x1f]
00000000005ab564	tbz	w8, #0x1f, 0x5ab570
00000000005ab568	ldr	x0, [sp, #0x8]
00000000005ab56c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab570	ldrsb	w8, [x19, #0x17]
00000000005ab574	tbz	w8, #0x1f, 0x5ab580
00000000005ab578	ldr	x0, [x19]
00000000005ab57c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ab580	mov	x0, x20
00000000005ab584	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


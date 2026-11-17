# 类反汇编规范：`CDXSpectrum`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXSpectrum::CDXSpectrum(int)` | 20 | Medium |
| `CDXSpectrum::CDXSpectrum(int)` | 20 | Medium |
| `CDXSpectrum::CDXSpectrum(CDXSpectrum const&)` | 48 | Complex |
| `CDXSpectrum::CDXSpectrum(CDXSpectrum const&)` | 1 | Trivial/Inline |
| `CDXSpectrum::~CDXSpectrum()` | 31 | Medium |
| `CDXSpectrum::~CDXSpectrum()` | 1 | Trivial/Inline |
| `CDXSpectrum::~CDXSpectrum()` | 5 | Medium |
| `CDXSpectrum::Clone() const` | 18 | Medium |
| `CDXSpectrum::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXSpectrum::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 147 | Complex |
| `CDXSpectrum::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 153 | Complex |
| `CDXSpectrum::WriteAttributesTo(CDXDataSink&) const` | 108 | Complex |
| `CDXSpectrum::XMLWriteAttributes(XMLDataSink&) const` | 132 | Complex |
| `CDXSpectrum::XMLNeedToWriteContent() const` | 2 | Trivial/Inline |
| `CDXSpectrum::XMLWriteContent(XMLDataSink&) const` | 217 | Complex |
| `CDXSpectrum::XMLProcessTokens(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 106 | Complex |
| `CDXSpectrum::XMLStoreCharacterData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 52 | Complex |
| `CDXSpectrum::FinishReading()` | 24 | Medium |
| `CDXSpectrum::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXSpectrum::XMLWriteContent(XMLDataSink&) const`

- **符号原名**：`__ZNK11CDXSpectrum15XMLWriteContentER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：217 行

```asm
000000000047e2c4	stp	d9, d8, [sp, #-0x70]!
000000000047e2c8	stp	x28, x27, [sp, #0x10]
000000000047e2cc	stp	x26, x25, [sp, #0x20]
000000000047e2d0	stp	x24, x23, [sp, #0x30]
000000000047e2d4	stp	x22, x21, [sp, #0x40]
000000000047e2d8	stp	x20, x19, [sp, #0x50]
000000000047e2dc	stp	x29, x30, [sp, #0x60]
000000000047e2e0	add	x29, sp, #0x60
000000000047e2e4	sub	sp, sp, #0x4f0
000000000047e2e8	mov	x19, x1
000000000047e2ec	mov	x20, x0
000000000047e2f0	adrp	x8, 1318 ; 0x9a4000
000000000047e2f4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000047e2f8	ldr	x8, [x8]
000000000047e2fc	stur	x8, [x29, #-0x68]
000000000047e300	ldr	d0, [x0, #0x1c0]
000000000047e304	ldp	x8, x9, [x0, #0x1c8]
000000000047e308	fcmp	d0, #0.0
000000000047e30c	fmov	d1, #1.00000000
000000000047e310	fccmp	d0, d1, #0x4, ne
000000000047e314	b.ne	0x47e3b0
000000000047e318	cmp	x9, x8
000000000047e31c	b.eq	0x47e5a4
000000000047e320	mov	x23, #0x0
000000000047e324	add	x24, sp, #0xe8
000000000047e328	adrp	x21, 1175 ; 0x915000
000000000047e32c	add	x21, x21, #0x6c1 ; literal pool for: " "
000000000047e330	ldr	x22, [x19]
000000000047e334	tst	x23, #0x7
000000000047e338	b.eq	0x47e34c
000000000047e33c	add	x0, sp, #0xe8
000000000047e340	mov	x1, x21
000000000047e344	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000047e348	b	0x47e354
000000000047e34c	add	x8, sp, #0xe8
000000000047e350	bl	__Z10GetTextEOLv
000000000047e354	ldrb	w8, [sp, #0xff]
000000000047e358	sxtb	w9, w8
000000000047e35c	ldp	x10, x11, [sp, #0xe8]
000000000047e360	cmp	w9, #0x0
000000000047e364	csel	x1, x10, x24, lt
000000000047e368	csel	x2, x11, x8, lt
000000000047e36c	mov	x0, x22
000000000047e370	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000047e374	ldr	x8, [x20, #0x1c8]
000000000047e378	ldr	d0, [x8, x23, lsl #3]
000000000047e37c	ldr	d1, [x20, #0x1b8]
000000000047e380	fsub	d0, d0, d1
000000000047e384	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000047e388	ldrsb	w8, [sp, #0xff]
000000000047e38c	tbz	w8, #0x1f, 0x47e398
000000000047e390	ldr	x0, [sp, #0xe8]
000000000047e394	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047e398	add	x23, x23, #0x1
000000000047e39c	ldp	x9, x8, [x20, #0x1c8]
000000000047e3a0	sub	x8, x8, x9
000000000047e3a4	cmp	x23, x8, asr #3
000000000047e3a8	b.lo	0x47e330
000000000047e3ac	b	0x47e5a4
000000000047e3b0	subs	x10, x9, x8
000000000047e3b4	b.eq	0x47e5a4
000000000047e3b8	mov	x23, #0x0
000000000047e3bc	mov	x24, #0x0
000000000047e3c0	asr	x10, x10, #3
000000000047e3c4	fmov.2d	v4, #0.50000000
000000000047e3c8	add	x25, sp, #0xa8
000000000047e3cc	add	x26, sp, #0x90
000000000047e3d0	fmov	d8, #0.50000000
000000000047e3d4	adrp	x21, 1196 ; 0x92a000
000000000047e3d8	add	x21, x21, #0x429 ; literal pool for: "%i %i %i %i %i %i %i %i %i %i %i %i %i %i %i %i"
000000000047e3dc	str	q4, [sp, #0x80]
000000000047e3e0	sub	x10, x10, x24
000000000047e3e4	cmp	x10, #0xf
000000000047e3e8	b.ls	0x47e4f4
000000000047e3ec	mov	x9, #0x0
000000000047e3f0	add	x10, x20, #0x1c0
000000000047e3f4	add	x11, x20, #0x1b8
000000000047e3f8	ld1r.2d	{ v0 }, [x11]
000000000047e3fc	ld1r.2d	{ v1 }, [x10]
000000000047e400	add	x10, x8, x23
000000000047e404	ldp	q2, q3, [x10]
000000000047e408	fsub.2d	v3, v3, v0
000000000047e40c	fsub.2d	v2, v2, v0
000000000047e410	fdiv.2d	v2, v2, v1
000000000047e414	fdiv.2d	v3, v3, v1
000000000047e418	fadd.2d	v3, v3, v4
000000000047e41c	fadd.2d	v2, v2, v4
000000000047e420	frintm.2d	v2, v2
000000000047e424	frintm.2d	v3, v3
000000000047e428	fcvtzs.2d	v3, v3
000000000047e42c	fcvtzs.2d	v2, v2
000000000047e430	uzp1.4s	v2, v2, v3
000000000047e434	str	q2, [x25, x9]
000000000047e438	add	x8, x8, #0x20
000000000047e43c	add	x9, x9, #0x10
000000000047e440	cmp	x9, #0x40
000000000047e444	b.ne	0x47e400
000000000047e448	ldp	w8, w9, [sp, #0xa8]
000000000047e44c	ldp	w10, w11, [sp, #0xb0]
000000000047e450	ldp	w12, w13, [sp, #0xb8]
000000000047e454	ldp	w14, w15, [sp, #0xc0]
000000000047e458	ldp	w16, w17, [sp, #0xc8]
000000000047e45c	ldp	w0, w1, [sp, #0xd0]
000000000047e460	ldp	w2, w3, [sp, #0xd8]
000000000047e464	ldp	w4, w5, [sp, #0xe0]
000000000047e468	stp	x4, x5, [sp, #0x70]
000000000047e46c	stp	x2, x3, [sp, #0x60]
000000000047e470	stp	x0, x1, [sp, #0x50]
000000000047e474	stp	x16, x17, [sp, #0x40]
000000000047e478	stp	x14, x15, [sp, #0x30]
000000000047e47c	stp	x12, x13, [sp, #0x20]
000000000047e480	stp	x10, x11, [sp, #0x10]
000000000047e484	add	x0, sp, #0xe8
000000000047e488	stp	x8, x9, [sp]
000000000047e48c	mov	w1, #0x400
000000000047e490	mov	x2, x21
000000000047e494	bl	0x889940 ; symbol stub for: _snprintf
000000000047e498	ldr	x22, [x19]
000000000047e49c	add	x0, sp, #0xe8
000000000047e4a0	bl	0x889ba4 ; symbol stub for: _strlen
000000000047e4a4	mov	x2, x0
000000000047e4a8	add	x1, sp, #0xe8
000000000047e4ac	mov	x0, x22
000000000047e4b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000047e4b4	mov	x22, x0
000000000047e4b8	add	x8, sp, #0x90
000000000047e4bc	bl	__Z10GetTextEOLv
000000000047e4c0	ldrb	w8, [sp, #0xa7]
000000000047e4c4	sxtb	w9, w8
000000000047e4c8	ldp	x10, x11, [sp, #0x90]
000000000047e4cc	cmp	w9, #0x0
000000000047e4d0	csel	x1, x10, x26, lt
000000000047e4d4	csel	x2, x11, x8, lt
000000000047e4d8	mov	x0, x22
000000000047e4dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000047e4e0	ldrsb	w8, [sp, #0xa7]
000000000047e4e4	ldr	q4, [sp, #0x80]
000000000047e4e8	tbz	w8, #0x1f, 0x47e588
000000000047e4ec	ldr	x0, [sp, #0x90]
000000000047e4f0	b	0x47e580
000000000047e4f4	sub	x9, x9, x8
000000000047e4f8	cmp	x24, x9, asr #3
000000000047e4fc	b.eq	0x47e544
000000000047e500	mov	x22, #0x0
000000000047e504	add	x8, x8, x23
000000000047e508	ldr	d0, [x8, x22, lsl #3]
000000000047e50c	ldp	d1, d2, [x20, #0x1b8]
000000000047e510	fsub	d0, d0, d1
000000000047e514	fdiv	d0, d0, d2
000000000047e518	fadd	d0, d0, d8
000000000047e51c	fcvtms	w1, d0
000000000047e520	ldr	x0, [x19]
000000000047e524	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000047e528	add	x22, x22, #0x1
000000000047e52c	ldp	x8, x9, [x20, #0x1c8]
000000000047e530	sub	x9, x9, x8
000000000047e534	asr	x9, x9, #3
000000000047e538	sub	x9, x9, x24
000000000047e53c	cmp	x9, x22
000000000047e540	b.hi	0x47e504
000000000047e544	ldr	x22, [x19]
000000000047e548	add	x8, sp, #0xa8
000000000047e54c	bl	__Z10GetTextEOLv
000000000047e550	ldrb	w8, [sp, #0xbf]
000000000047e554	sxtb	w9, w8
000000000047e558	ldp	x10, x11, [sp, #0xa8]
000000000047e55c	cmp	w9, #0x0
000000000047e560	csel	x1, x10, x25, lt
000000000047e564	csel	x2, x11, x8, lt
000000000047e568	mov	x0, x22
000000000047e56c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000047e570	ldrsb	w8, [sp, #0xbf]
000000000047e574	ldr	q4, [sp, #0x80]
000000000047e578	tbz	w8, #0x1f, 0x47e588
000000000047e57c	ldr	x0, [sp, #0xa8]
000000000047e580	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047e584	ldr	q4, [sp, #0x80]
000000000047e588	add	x24, x24, #0x10
000000000047e58c	ldp	x8, x9, [x20, #0x1c8]
000000000047e590	sub	x10, x9, x8
000000000047e594	asr	x10, x10, #3
000000000047e598	add	x23, x23, #0x80
000000000047e59c	cmp	x10, x24
000000000047e5a0	b.hi	0x47e3e0
000000000047e5a4	ldur	x8, [x29, #-0x68]
000000000047e5a8	adrp	x9, 1318 ; 0x9a4000
000000000047e5ac	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000047e5b0	ldr	x9, [x9]
000000000047e5b4	cmp	x9, x8
000000000047e5b8	b.ne	0x47e5e0
000000000047e5bc	add	sp, sp, #0x4f0
000000000047e5c0	ldp	x29, x30, [sp, #0x60]
000000000047e5c4	ldp	x20, x19, [sp, #0x50]
000000000047e5c8	ldp	x22, x21, [sp, #0x40]
000000000047e5cc	ldp	x24, x23, [sp, #0x30]
000000000047e5d0	ldp	x26, x25, [sp, #0x20]
000000000047e5d4	ldp	x28, x27, [sp, #0x10]
000000000047e5d8	ldp	d9, d8, [sp], #0x70
000000000047e5dc	ret
000000000047e5e0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000047e5e4	mov	x19, x0
000000000047e5e8	ldrsb	w8, [sp, #0xbf]
000000000047e5ec	tbz	w8, #0x1f, 0x47e620
000000000047e5f0	ldr	x0, [sp, #0xa8]
000000000047e5f4	b	0x47e61c
000000000047e5f8	mov	x19, x0
000000000047e5fc	ldrsb	w8, [sp, #0xa7]
000000000047e600	tbz	w8, #0x1f, 0x47e620
000000000047e604	ldr	x0, [sp, #0x90]
000000000047e608	b	0x47e61c
000000000047e60c	mov	x19, x0
000000000047e610	ldrsb	w8, [sp, #0xff]
000000000047e614	tbz	w8, #0x1f, 0x47e620
000000000047e618	ldr	x0, [sp, #0xe8]
000000000047e61c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047e620	mov	x0, x19
000000000047e624	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSpectrum::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDXSpectrum17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：153 行

```asm
000000000047d6ec	sub	sp, sp, #0x80
000000000047d6f0	stp	x22, x21, [sp, #0x50]
000000000047d6f4	stp	x20, x19, [sp, #0x60]
000000000047d6f8	stp	x29, x30, [sp, #0x70]
000000000047d6fc	add	x29, sp, #0x70
000000000047d700	mov	x19, x0
000000000047d704	sub	w8, w1, #0xa80
000000000047d708	cmp	w8, #0x9
000000000047d70c	b.hi	0x47d8e4
000000000047d710	adrp	x9, 1257 ; 0x966000
000000000047d714	add	x9, x9, #0x26a
000000000047d718	adr	x10, #16
000000000047d71c	ldrb	w11, [x9, x8]
000000000047d720	add	x10, x10, x11, lsl #2
000000000047d724	br	x10
000000000047d728	ldrsb	w8, [x2, #0x17]
000000000047d72c	ldr	x9, [x2]
000000000047d730	cmp	w8, #0x0
000000000047d734	csel	x0, x9, x2, lt
000000000047d738	bl	0x889430 ; symbol stub for: _atof
000000000047d73c	str	d0, [x19, #0x138]
000000000047d740	b	0x47d908
000000000047d744	ldrsb	w8, [x2, #0x17]
000000000047d748	ldr	x9, [x2]
000000000047d74c	cmp	w8, #0x0
000000000047d750	csel	x0, x9, x2, lt
000000000047d754	bl	0x889430 ; symbol stub for: _atof
000000000047d758	str	d0, [x19, #0x140]
000000000047d75c	b	0x47d908
000000000047d760	adrp	x0, 1400 ; 0x9f5000
000000000047d764	add	x0, x0, #0xbb8
000000000047d768	mov	x1, x2
000000000047d76c	bl	__ZN10XMLPutEnumI16CDXSpectrumXTypeE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000047d770	str	w0, [x19, #0x148]
000000000047d774	b	0x47d908
000000000047d778	adrp	x0, 1400 ; 0x9f5000
000000000047d77c	add	x0, x0, #0xba8
000000000047d780	mov	x1, x2
000000000047d784	bl	__ZN10XMLPutEnumI16CDXSpectrumYTypeE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000047d788	str	w0, [x19, #0x14c]
000000000047d78c	b	0x47d908
000000000047d790	add	x8, sp, #0x8
000000000047d794	mov	x0, x2
000000000047d798	bl	__Z15UnicodeToStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000047d79c	add	x0, sp, #0x20
000000000047d7a0	add	x1, sp, #0x8
000000000047d7a4	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000047d7a8	add	x20, x19, #0x188
000000000047d7ac	ldrsb	w8, [x19, #0x19f]
000000000047d7b0	tbz	w8, #0x1f, 0x47d7bc
000000000047d7b4	ldr	x0, [x20]
000000000047d7b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d7bc	ldr	q0, [sp, #0x20]
000000000047d7c0	str	q0, [x20]
000000000047d7c4	ldr	x8, [sp, #0x30]
000000000047d7c8	str	x8, [x20, #0x10]
000000000047d7cc	strb	wzr, [sp, #0x37]
000000000047d7d0	strb	wzr, [sp, #0x20]
000000000047d7d4	add	x8, sp, #0x20
000000000047d7d8	add	x20, x8, #0x18
000000000047d7dc	ldr	x0, [x19, #0x1a0]
000000000047d7e0	cbz	x0, 0x47d7f8
000000000047d7e4	add	x21, x19, #0x1a0
000000000047d7e8	str	x0, [x19, #0x1a8]
000000000047d7ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d7f0	stp	xzr, xzr, [x21]
000000000047d7f4	str	xzr, [x21, #0x10]
000000000047d7f8	ldur	q0, [sp, #0x38]
000000000047d7fc	str	q0, [x19, #0x1a0]
000000000047d800	ldr	x8, [sp, #0x48]
000000000047d804	str	x8, [x19, #0x1b0]
000000000047d808	b	0x47d8b8
000000000047d80c	adrp	x0, 1400 ; 0x9f5000
000000000047d810	add	x0, x0, #0xbc8
000000000047d814	mov	x1, x2
000000000047d818	bl	__ZN10XMLPutEnumI16CDXSpectrumClassE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000047d81c	str	w0, [x19, #0x150]
000000000047d820	b	0x47d908
000000000047d824	ldrsb	w8, [x2, #0x17]
000000000047d828	ldr	x9, [x2]
000000000047d82c	cmp	w8, #0x0
000000000047d830	csel	x0, x9, x2, lt
000000000047d834	bl	0x889430 ; symbol stub for: _atof
000000000047d838	str	d0, [x19, #0x1b8]
000000000047d83c	b	0x47d908
000000000047d840	add	x8, sp, #0x8
000000000047d844	mov	x0, x2
000000000047d848	bl	__Z15UnicodeToStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000047d84c	add	x0, sp, #0x20
000000000047d850	add	x1, sp, #0x8
000000000047d854	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000047d858	add	x20, x19, #0x158
000000000047d85c	ldrsb	w8, [x19, #0x16f]
000000000047d860	tbz	w8, #0x1f, 0x47d86c
000000000047d864	ldr	x0, [x20]
000000000047d868	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d86c	ldr	q0, [sp, #0x20]
000000000047d870	str	q0, [x20]
000000000047d874	ldr	x8, [sp, #0x30]
000000000047d878	str	x8, [x20, #0x10]
000000000047d87c	strb	wzr, [sp, #0x37]
000000000047d880	strb	wzr, [sp, #0x20]
000000000047d884	add	x8, sp, #0x20
000000000047d888	add	x20, x8, #0x18
000000000047d88c	ldr	x0, [x19, #0x170]
000000000047d890	cbz	x0, 0x47d8a8
000000000047d894	add	x21, x19, #0x170
000000000047d898	str	x0, [x19, #0x178]
000000000047d89c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d8a0	stp	xzr, xzr, [x21]
000000000047d8a4	str	xzr, [x21, #0x10]
000000000047d8a8	ldur	q0, [sp, #0x38]
000000000047d8ac	str	q0, [x19, #0x170]
000000000047d8b0	ldr	x8, [sp, #0x48]
000000000047d8b4	str	x8, [x19, #0x180]
000000000047d8b8	stp	xzr, xzr, [x20]
000000000047d8bc	str	xzr, [x20, #0x10]
000000000047d8c0	ldrsb	w8, [sp, #0x37]
000000000047d8c4	tbz	w8, #0x1f, 0x47d8d0
000000000047d8c8	ldr	x0, [sp, #0x20]
000000000047d8cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d8d0	ldrsb	w8, [sp, #0x1f]
000000000047d8d4	tbz	w8, #0x1f, 0x47d908
000000000047d8d8	ldr	x0, [sp, #0x8]
000000000047d8dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d8e0	b	0x47d908
000000000047d8e4	mov	x0, x19
000000000047d8e8	bl	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000047d8ec	b	0x47d908
000000000047d8f0	ldrsb	w8, [x2, #0x17]
000000000047d8f4	ldr	x9, [x2]
000000000047d8f8	cmp	w8, #0x0
000000000047d8fc	csel	x0, x9, x2, lt
000000000047d900	bl	0x889430 ; symbol stub for: _atof
000000000047d904	str	d0, [x19, #0x1c0]
000000000047d908	adrp	x0, 1395 ; 0x9f0000
000000000047d90c	add	x0, x0, #0x180
000000000047d910	mov	x1, #0x0
000000000047d914	mov	x2, #-0x1
000000000047d918	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000047d91c	ldp	x29, x30, [sp, #0x70]
000000000047d920	ldp	x20, x19, [sp, #0x60]
000000000047d924	ldp	x22, x21, [sp, #0x50]
000000000047d928	add	sp, sp, #0x80
000000000047d92c	ret
000000000047d930	b	0x47d934
000000000047d934	mov	x19, x0
000000000047d938	ldrsb	w8, [sp, #0x1f]
000000000047d93c	tbz	w8, #0x1f, 0x47d948
000000000047d940	ldr	x0, [sp, #0x8]
000000000047d944	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d948	mov	x0, x19
000000000047d94c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSpectrum::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN11CDXSpectrum14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：147 行

```asm
000000000047d4a0	sub	sp, sp, #0x50
000000000047d4a4	stp	x24, x23, [sp, #0x10]
000000000047d4a8	stp	x22, x21, [sp, #0x20]
000000000047d4ac	stp	x20, x19, [sp, #0x30]
000000000047d4b0	stp	x29, x30, [sp, #0x40]
000000000047d4b4	add	x29, sp, #0x40
000000000047d4b8	mov	x22, x3
000000000047d4bc	mov	x20, x1
000000000047d4c0	mov	x19, x0
000000000047d4c4	sub	w8, w2, #0xa80
000000000047d4c8	cmp	w8, #0x9
000000000047d4cc	b.hi	0x47d50c
000000000047d4d0	adrp	x9, 1257 ; 0x966000
000000000047d4d4	add	x9, x9, #0x260
000000000047d4d8	adr	x10, #16
000000000047d4dc	ldrb	w11, [x9, x8]
000000000047d4e0	add	x10, x10, x11, lsl #2
000000000047d4e4	br	x10
000000000047d4e8	ldr	x8, [x20]
000000000047d4ec	ldr	x8, [x8, #0x10]
000000000047d4f0	add	x1, sp, #0x8
000000000047d4f4	mov	x0, x20
000000000047d4f8	mov	w2, #0x8
000000000047d4fc	blr	x8
000000000047d500	ldr	d0, [sp, #0x8]
000000000047d504	str	d0, [x19, #0x138]
000000000047d508	b	0x47d6c0
000000000047d50c	mov	x0, x19
000000000047d510	mov	x1, x20
000000000047d514	mov	x3, x22
000000000047d518	bl	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
000000000047d51c	b	0x47d6c0
000000000047d520	ldr	x8, [x20]
000000000047d524	ldr	x8, [x8, #0x10]
000000000047d528	add	x1, sp, #0x8
000000000047d52c	mov	x0, x20
000000000047d530	mov	w2, #0x8
000000000047d534	blr	x8
000000000047d538	ldr	d0, [sp, #0x8]
000000000047d53c	str	d0, [x19, #0x140]
000000000047d540	b	0x47d6c0
000000000047d544	mov	x0, x20
000000000047d548	bl	__ZN13CDXDataSource9GetUINT16Ev
000000000047d54c	str	w0, [x19, #0x148]
000000000047d550	b	0x47d6c0
000000000047d554	mov	x0, x20
000000000047d558	bl	__ZN13CDXDataSource9GetUINT16Ev
000000000047d55c	str	w0, [x19, #0x14c]
000000000047d560	b	0x47d6c0
000000000047d564	add	x0, x19, #0x158
000000000047d568	b	0x47d570
000000000047d56c	add	x0, x19, #0x188
000000000047d570	mov	x1, x20
000000000047d574	mov	x2, x22
000000000047d578	bl	__ZN9CDXString4ReadER13CDXDataSourcem
000000000047d57c	b	0x47d6c0
000000000047d580	lsr	x23, x22, #3
000000000047d584	add	x21, x19, #0x1c8
000000000047d588	mov	x0, x21
000000000047d58c	mov	x1, x23
000000000047d590	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
000000000047d594	cmp	x22, #0x8
000000000047d598	b.lo	0x47d5d8
000000000047d59c	mov	x22, #0x0
000000000047d5a0	cmp	x23, #0x1
000000000047d5a4	csinc	x23, x23, xzr, hi
000000000047d5a8	ldr	x8, [x20]
000000000047d5ac	ldr	x8, [x8, #0x10]
000000000047d5b0	add	x1, sp, #0x8
000000000047d5b4	mov	x0, x20
000000000047d5b8	mov	w2, #0x8
000000000047d5bc	blr	x8
000000000047d5c0	ldr	d0, [sp, #0x8]
000000000047d5c4	ldr	x8, [x21]
000000000047d5c8	str	d0, [x8, x22, lsl #3]
000000000047d5cc	add	x22, x22, #0x1
000000000047d5d0	cmp	x23, x22
000000000047d5d4	b.ne	0x47d5a8
000000000047d5d8	ldr	d0, [x19, #0x1c0]
000000000047d5dc	fcmp	d0, #0.0
000000000047d5e0	b.ne	0x47d6c0
000000000047d5e4	ldp	x8, x9, [x19, #0x1c8]
000000000047d5e8	ldr	d1, [x8]
000000000047d5ec	str	d1, [x19, #0x1b8]
000000000047d5f0	ldr	d0, [x8]
000000000047d5f4	sub	x9, x9, x8
000000000047d5f8	cmp	x9, #0x9
000000000047d5fc	b.lo	0x47d6a8
000000000047d600	asr	x9, x9, #3
000000000047d604	mov	w10, #0x2
000000000047d608	cmp	x9, #0x2
000000000047d60c	csel	x9, x9, x10, hi
000000000047d610	add	x8, x8, #0x8
000000000047d614	sub	x9, x9, #0x1
000000000047d618	ldr	d2, [x8]
000000000047d61c	fcmp	d2, d1
000000000047d620	b.pl	0x47d634
000000000047d624	str	d2, [x19, #0x1b8]
000000000047d628	ldr	d3, [x8]
000000000047d62c	fmov	d1, d2
000000000047d630	b	0x47d63c
000000000047d634	fmov	d3, d2
000000000047d638	fmov	d2, d1
000000000047d63c	fcmp	d3, d0
000000000047d640	fcsel	d0, d3, d0, gt
000000000047d644	add	x8, x8, #0x8
000000000047d648	subs	x9, x9, #0x1
000000000047d64c	b.ne	0x47d618
000000000047d650	b	0x47d6ac
000000000047d654	mov	x0, x20
000000000047d658	bl	__ZN13CDXDataSource9GetUINT16Ev
000000000047d65c	str	w0, [x19, #0x150]
000000000047d660	b	0x47d6c0
000000000047d664	ldr	x8, [x20]
000000000047d668	ldr	x8, [x8, #0x10]
000000000047d66c	add	x1, sp, #0x8
000000000047d670	mov	x0, x20
000000000047d674	mov	w2, #0x8
000000000047d678	blr	x8
000000000047d67c	ldr	d0, [sp, #0x8]
000000000047d680	str	d0, [x19, #0x1b8]
000000000047d684	b	0x47d6c0
000000000047d688	ldr	x8, [x20]
000000000047d68c	ldr	x8, [x8, #0x10]
000000000047d690	add	x1, sp, #0x8
000000000047d694	mov	x0, x20
000000000047d698	mov	w2, #0x8
000000000047d69c	blr	x8
000000000047d6a0	ldr	d0, [sp, #0x8]
000000000047d6a4	b	0x47d6bc
000000000047d6a8	fmov	d2, d1
000000000047d6ac	fsub	d0, d0, d2
000000000047d6b0	adrp	x8, 1245 ; 0x95a000
000000000047d6b4	ldr	d1, [x8, #0x690]
000000000047d6b8	fdiv	d0, d0, d1
000000000047d6bc	str	d0, [x19, #0x1c0]
000000000047d6c0	adrp	x0, 1395 ; 0x9f0000
000000000047d6c4	add	x0, x0, #0x180
000000000047d6c8	mov	x1, #0x0
000000000047d6cc	mov	x2, #-0x1
000000000047d6d0	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000047d6d4	ldp	x29, x30, [sp, #0x40]
000000000047d6d8	ldp	x20, x19, [sp, #0x30]
000000000047d6dc	ldp	x22, x21, [sp, #0x20]
000000000047d6e0	ldp	x24, x23, [sp, #0x10]
000000000047d6e4	add	sp, sp, #0x50
000000000047d6e8	ret
```

### `CDXSpectrum::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK11CDXSpectrum18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：132 行

```asm
000000000047ddac	sub	sp, sp, #0x60
000000000047ddb0	stp	x22, x21, [sp, #0x30]
000000000047ddb4	stp	x20, x19, [sp, #0x40]
000000000047ddb8	stp	x29, x30, [sp, #0x50]
000000000047ddbc	add	x29, sp, #0x50
000000000047ddc0	mov	x19, x1
000000000047ddc4	mov	x20, x0
000000000047ddc8	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
000000000047ddcc	ldr	x8, [x19]
000000000047ddd0	ldr	x9, [x8]
000000000047ddd4	ldur	x9, [x9, #-0x18]
000000000047ddd8	add	x8, x8, x9
000000000047dddc	ldr	x21, [x8, #0x10]
000000000047dde0	mov	w9, #0x8
000000000047dde4	str	x9, [x8, #0x10]
000000000047dde8	add	x2, x20, #0x138
000000000047ddec	mov	x0, x19
000000000047ddf0	mov	w1, #0xa80
000000000047ddf4	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
000000000047ddf8	add	x2, x20, #0x140
000000000047ddfc	mov	x0, x19
000000000047de00	mov	w1, #0xa81
000000000047de04	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
000000000047de08	ldr	x8, [x19]
000000000047de0c	ldr	x9, [x8]
000000000047de10	ldur	x9, [x9, #-0x18]
000000000047de14	add	x8, x8, x9
000000000047de18	str	x21, [x8, #0x10]
000000000047de1c	add	x2, x20, #0x148
000000000047de20	mov	x0, x19
000000000047de24	mov	w1, #0xa82
000000000047de28	bl	__Z17CDXMLPutAttributeI16CDXSpectrumXTypeEvR11XMLDataSinktRKT_
000000000047de2c	add	x2, x20, #0x14c
000000000047de30	mov	x0, x19
000000000047de34	mov	w1, #0xa83
000000000047de38	bl	__Z17CDXMLPutAttributeI16CDXSpectrumYTypeEvR11XMLDataSinktRKT_
000000000047de3c	add	x2, x20, #0x150
000000000047de40	mov	x0, x19
000000000047de44	mov	w1, #0xa87
000000000047de48	bl	__Z17CDXMLPutAttributeI16CDXSpectrumClassEvR11XMLDataSinktRKT_
000000000047de4c	ldrsb	w8, [x20, #0x16f]
000000000047de50	tbnz	w8, #0x1f, 0x47de60
000000000047de54	and	x8, x8, #0xff
000000000047de58	cbnz	x8, 0x47de68
000000000047de5c	b	0x47dec0
000000000047de60	ldr	x8, [x20, #0x160]
000000000047de64	cbz	x8, 0x47dec0
000000000047de68	add	x21, x20, #0x158
000000000047de6c	adrp	x1, 1176 ; 0x915000
000000000047de70	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000047de74	mov	x0, sp
000000000047de78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000047de7c	add	x8, sp, #0x18
000000000047de80	mov	x0, sp
000000000047de84	mov	x1, x21
000000000047de88	mov	w2, #0x0
000000000047de8c	bl	__Z15StringToUnicodeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_10CDXCharSet
000000000047de90	add	x2, sp, #0x18
000000000047de94	mov	x0, x19
000000000047de98	mov	w1, #0xa84
000000000047de9c	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000047dea0	ldrsb	w8, [sp, #0x2f]
000000000047dea4	tbz	w8, #0x1f, 0x47deb0
000000000047dea8	ldr	x0, [sp, #0x18]
000000000047deac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047deb0	ldrsb	w8, [sp, #0x17]
000000000047deb4	tbz	w8, #0x1f, 0x47dec0
000000000047deb8	ldr	x0, [sp]
000000000047debc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047dec0	ldrsb	w8, [x20, #0x19f]
000000000047dec4	tbnz	w8, #0x1f, 0x47ded4
000000000047dec8	and	x8, x8, #0xff
000000000047decc	cbnz	x8, 0x47dedc
000000000047ded0	b	0x47df34
000000000047ded4	ldr	x8, [x20, #0x190]
000000000047ded8	cbz	x8, 0x47df34
000000000047dedc	add	x21, x20, #0x188
000000000047dee0	adrp	x1, 1176 ; 0x915000
000000000047dee4	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000047dee8	mov	x0, sp
000000000047deec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000047def0	add	x8, sp, #0x18
000000000047def4	mov	x0, sp
000000000047def8	mov	x1, x21
000000000047defc	mov	w2, #0x0
000000000047df00	bl	__Z15StringToUnicodeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_10CDXCharSet
000000000047df04	add	x2, sp, #0x18
000000000047df08	mov	x0, x19
000000000047df0c	mov	w1, #0xa85
000000000047df10	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000047df14	ldrsb	w8, [sp, #0x2f]
000000000047df18	tbz	w8, #0x1f, 0x47df24
000000000047df1c	ldr	x0, [sp, #0x18]
000000000047df20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047df24	ldrsb	w8, [sp, #0x17]
000000000047df28	tbz	w8, #0x1f, 0x47df34
000000000047df2c	ldr	x0, [sp]
000000000047df30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047df34	ldr	d0, [x20, #0x1b8]
000000000047df38	fcmp	d0, #0.0
000000000047df3c	b.eq	0x47df50
000000000047df40	add	x2, x20, #0x1b8
000000000047df44	mov	x0, x19
000000000047df48	mov	w1, #0xa88
000000000047df4c	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
000000000047df50	ldr	d0, [x20, #0x1c0]
000000000047df54	fcmp	d0, #0.0
000000000047df58	b.eq	0x47df6c
000000000047df5c	add	x2, x20, #0x1c0
000000000047df60	mov	x0, x19
000000000047df64	mov	w1, #0xa89
000000000047df68	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
000000000047df6c	ldp	x29, x30, [sp, #0x50]
000000000047df70	ldp	x20, x19, [sp, #0x40]
000000000047df74	ldp	x22, x21, [sp, #0x30]
000000000047df78	add	sp, sp, #0x60
000000000047df7c	ret
000000000047df80	b	0x47df88
000000000047df84	b	0x47dfa0
000000000047df88	mov	x19, x0
000000000047df8c	ldrsb	w8, [sp, #0x2f]
000000000047df90	tbz	w8, #0x1f, 0x47dfa4
000000000047df94	ldr	x0, [sp, #0x18]
000000000047df98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047df9c	b	0x47dfa4
000000000047dfa0	mov	x19, x0
000000000047dfa4	ldrsb	w8, [sp, #0x17]
000000000047dfa8	tbz	w8, #0x1f, 0x47dfb4
000000000047dfac	ldr	x0, [sp]
000000000047dfb0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047dfb4	mov	x0, x19
000000000047dfb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSpectrum::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK11CDXSpectrum17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：108 行

```asm
000000000047db84	stp	x24, x23, [sp, #-0x40]!
000000000047db88	stp	x22, x21, [sp, #0x10]
000000000047db8c	stp	x20, x19, [sp, #0x20]
000000000047db90	stp	x29, x30, [sp, #0x30]
000000000047db94	add	x29, sp, #0x30
000000000047db98	mov	x19, x1
000000000047db9c	mov	x20, x0
000000000047dba0	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
000000000047dba4	ldr	d0, [x20, #0x138]
000000000047dba8	mov	x0, x19
000000000047dbac	mov	w1, #0xa80
000000000047dbb0	bl	__ZN11CDXDataSink12PutAttributeEtd
000000000047dbb4	ldr	d0, [x20, #0x140]
000000000047dbb8	mov	x0, x19
000000000047dbbc	mov	w1, #0xa81
000000000047dbc0	bl	__ZN11CDXDataSink12PutAttributeEtd
000000000047dbc4	ldr	w8, [x20, #0x148]
000000000047dbc8	cbz	w8, 0x47dbdc
000000000047dbcc	and	w2, w8, #0xffff
000000000047dbd0	mov	x0, x19
000000000047dbd4	mov	w1, #0xa82
000000000047dbd8	bl	__ZN11CDXDataSink12PutAttributeEtt
000000000047dbdc	ldr	w8, [x20, #0x14c]
000000000047dbe0	cbz	w8, 0x47dbf4
000000000047dbe4	and	w2, w8, #0xffff
000000000047dbe8	mov	x0, x19
000000000047dbec	mov	w1, #0xa83
000000000047dbf0	bl	__ZN11CDXDataSink12PutAttributeEtt
000000000047dbf4	ldr	w8, [x20, #0x150]
000000000047dbf8	cbz	w8, 0x47dc0c
000000000047dbfc	and	w2, w8, #0xffff
000000000047dc00	mov	x0, x19
000000000047dc04	mov	w1, #0xa87
000000000047dc08	bl	__ZN11CDXDataSink12PutAttributeEtt
000000000047dc0c	ldrsb	w8, [x20, #0x16f]
000000000047dc10	tbnz	w8, #0x1f, 0x47dcf4
000000000047dc14	and	x8, x8, #0xff
000000000047dc18	cbz	x8, 0x47dc34
000000000047dc1c	add	x2, x20, #0x158
000000000047dc20	ldr	x8, [x19]
000000000047dc24	ldr	x8, [x8, #0x18]
000000000047dc28	mov	x0, x19
000000000047dc2c	mov	w1, #0xa84
000000000047dc30	blr	x8
000000000047dc34	ldrsb	w8, [x20, #0x19f]
000000000047dc38	tbnz	w8, #0x1f, 0x47dd00
000000000047dc3c	and	x8, x8, #0xff
000000000047dc40	cbz	x8, 0x47dc5c
000000000047dc44	add	x2, x20, #0x188
000000000047dc48	ldr	x8, [x19]
000000000047dc4c	ldr	x8, [x8, #0x18]
000000000047dc50	mov	x0, x19
000000000047dc54	mov	w1, #0xa85
000000000047dc58	blr	x8
000000000047dc5c	ldr	d0, [x20, #0x1b8]
000000000047dc60	fcmp	d0, #0.0
000000000047dc64	b.eq	0x47dc74
000000000047dc68	mov	x0, x19
000000000047dc6c	mov	w1, #0xa88
000000000047dc70	bl	__ZN11CDXDataSink12PutAttributeEtd
000000000047dc74	ldr	d0, [x20, #0x1c0]
000000000047dc78	fcmp	d0, #0.0
000000000047dc7c	b.eq	0x47dc8c
000000000047dc80	mov	x0, x19
000000000047dc84	mov	w1, #0xa89
000000000047dc88	bl	__ZN11CDXDataSink12PutAttributeEtd
000000000047dc8c	ldp	x23, x22, [x20, #0x1c8]
000000000047dc90	subs	x21, x22, x23
000000000047dc94	b.eq	0x47dd0c
000000000047dc98	mov	x0, x21
000000000047dc9c	bl	0x88928c ; symbol stub for: __Znam
000000000047dca0	mov	x20, x0
000000000047dca4	mov	x1, x21
000000000047dca8	bl	0x889454 ; symbol stub for: _bzero
000000000047dcac	mov	x8, #0x0
000000000047dcb0	ldr	d0, [x23, x8]
000000000047dcb4	str	d0, [x20, x8]
000000000047dcb8	add	x8, x8, #0x8
000000000047dcbc	add	x9, x23, x8
000000000047dcc0	cmp	x9, x22
000000000047dcc4	b.ne	0x47dcb0
000000000047dcc8	mov	x0, x19
000000000047dccc	mov	w1, #0xa86
000000000047dcd0	mov	x2, x20
000000000047dcd4	mov	x3, x21
000000000047dcd8	bl	__ZN11CDXDataSink12PutAttributeEtPKam
000000000047dcdc	mov	x0, x20
000000000047dce0	ldp	x29, x30, [sp, #0x30]
000000000047dce4	ldp	x20, x19, [sp, #0x20]
000000000047dce8	ldp	x22, x21, [sp, #0x10]
000000000047dcec	ldp	x24, x23, [sp], #0x40
000000000047dcf0	b	0x889274 ; symbol stub for: __ZdaPv
000000000047dcf4	ldr	x8, [x20, #0x160]
000000000047dcf8	cbnz	x8, 0x47dc1c
000000000047dcfc	b	0x47dc34
000000000047dd00	ldr	x8, [x20, #0x190]
000000000047dd04	cbnz	x8, 0x47dc44
000000000047dd08	b	0x47dc5c
000000000047dd0c	ldp	x29, x30, [sp, #0x30]
000000000047dd10	ldp	x20, x19, [sp, #0x20]
000000000047dd14	ldp	x22, x21, [sp, #0x10]
000000000047dd18	ldp	x24, x23, [sp], #0x40
000000000047dd1c	ret
000000000047dd20	mov	x19, x0
000000000047dd24	mov	x0, x20
000000000047dd28	bl	0x889274 ; symbol stub for: __ZdaPv
000000000047dd2c	mov	x0, x19
000000000047dd30	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSpectrum::XMLProcessTokens(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDXSpectrum16XMLProcessTokensERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：106 行

```asm
000000000047e628	sub	sp, sp, #0x180
000000000047e62c	stp	x28, x27, [sp, #0x140]
000000000047e630	stp	x22, x21, [sp, #0x150]
000000000047e634	stp	x20, x19, [sp, #0x160]
000000000047e638	stp	x29, x30, [sp, #0x170]
000000000047e63c	add	x29, sp, #0x170
000000000047e640	mov	x19, x0
000000000047e644	ldp	x21, x20, [x0, #0x1c8]
000000000047e648	add	x22, sp, #0x10
000000000047e64c	add	x0, sp, #0x10
000000000047e650	mov	w2, #0x8
000000000047e654	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000047e658	str	x22, [sp]
000000000047e65c	mov	x8, sp
000000000047e660	add	x1, x8, #0x8
000000000047e664	add	x0, sp, #0x10
000000000047e668	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
000000000047e66c	add	x5, x19, #0x1c8
000000000047e670	ldr	x8, [x0]
000000000047e674	ldur	x8, [x8, #-0x18]
000000000047e678	add	x8, x0, x8
000000000047e67c	ldrb	w8, [x8, #0x20]
000000000047e680	mov	w9, #0x5
000000000047e684	tst	w8, w9
000000000047e688	b.eq	0x47e698
000000000047e68c	mov	x1, #0x0
000000000047e690	str	xzr, [sp]
000000000047e694	b	0x47e69c
000000000047e698	ldr	x1, [sp]
000000000047e69c	ldr	x2, [sp, #0x8]
000000000047e6a0	sub	x8, x29, #0x48
000000000047e6a4	sub	x0, x29, #0x50
000000000047e6a8	mov	x3, #0x0
000000000047e6ac	mov	x4, #0x0
000000000047e6b0	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_16istream_iteratorIdcNS_11char_traitsIcEElEES7_NS_20back_insert_iteratorINS_6vectorIdNS_9allocatorIdEEEEEEEENS_4pairIT_T1_EESF_T0_SG_
000000000047e6b4	sub	x8, x20, x21
000000000047e6b8	asr	x8, x8, #3
000000000047e6bc	ldr	d0, [x19, #0x1c0]
000000000047e6c0	fcmp	d0, #0.0
000000000047e6c4	fmov	d1, #1.00000000
000000000047e6c8	fccmp	d0, d1, #0x4, ne
000000000047e6cc	b.eq	0x47e704
000000000047e6d0	ldp	x10, x9, [x19, #0x1c8]
000000000047e6d4	sub	x9, x9, x10
000000000047e6d8	cmp	x8, x9, asr #3
000000000047e6dc	b.hs	0x47e704
000000000047e6e0	asr	x9, x9, #3
000000000047e6e4	sub	x9, x9, x8
000000000047e6e8	add	x10, x10, x8, lsl #3
000000000047e6ec	ldr	d0, [x19, #0x1c0]
000000000047e6f0	ldr	d1, [x10]
000000000047e6f4	fmul	d0, d0, d1
000000000047e6f8	str	d0, [x10], #0x8
000000000047e6fc	subs	x9, x9, #0x1
000000000047e700	b.ne	0x47e6ec
000000000047e704	ldr	d0, [x19, #0x1b8]
000000000047e708	fcmp	d0, #0.0
000000000047e70c	b.eq	0x47e744
000000000047e710	ldp	x10, x9, [x19, #0x1c8]
000000000047e714	sub	x9, x9, x10
000000000047e718	cmp	x8, x9, asr #3
000000000047e71c	b.hs	0x47e744
000000000047e720	asr	x9, x9, #3
000000000047e724	sub	x9, x9, x8
000000000047e728	add	x8, x10, x8, lsl #3
000000000047e72c	ldr	d0, [x19, #0x1b8]
000000000047e730	ldr	d1, [x8]
000000000047e734	fadd	d0, d0, d1
000000000047e738	str	d0, [x8], #0x8
000000000047e73c	subs	x9, x9, #0x1
000000000047e740	b.ne	0x47e72c
000000000047e744	adrp	x20, 1318 ; 0x9a4000
000000000047e748	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000047e74c	ldr	x8, [x20]
000000000047e750	str	x8, [sp, #0x10]
000000000047e754	ldr	x9, [x20, #0x18]
000000000047e758	ldur	x8, [x8, #-0x18]
000000000047e75c	add	x21, sp, #0x10
000000000047e760	str	x9, [x21, x8]
000000000047e764	add	x19, x21, #0x10
000000000047e768	adrp	x8, 1370 ; 0x9d8000
000000000047e76c	add	x8, x8, #0x750
000000000047e770	add	x8, x8, #0x10
000000000047e774	str	x8, [sp, #0x20]
000000000047e778	ldrsb	w8, [sp, #0x77]
000000000047e77c	tbz	w8, #0x1f, 0x47e788
000000000047e780	ldr	x0, [sp, #0x60]
000000000047e784	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047e788	mov	x0, x19
000000000047e78c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000047e790	add	x1, x20, #0x8
000000000047e794	add	x0, sp, #0x10
000000000047e798	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000047e79c	add	x0, x21, #0x78
000000000047e7a0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000047e7a4	ldp	x29, x30, [sp, #0x170]
000000000047e7a8	ldp	x20, x19, [sp, #0x160]
000000000047e7ac	ldp	x22, x21, [sp, #0x150]
000000000047e7b0	ldp	x28, x27, [sp, #0x140]
000000000047e7b4	add	sp, sp, #0x180
000000000047e7b8	ret
000000000047e7bc	mov	x19, x0
000000000047e7c0	add	x0, sp, #0x10
000000000047e7c4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000047e7c8	mov	x0, x19
000000000047e7cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSpectrum::XMLStoreCharacterData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDXSpectrum21XMLStoreCharacterDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
000000000047e7d0	sub	sp, sp, #0x40
000000000047e7d4	stp	x20, x19, [sp, #0x20]
000000000047e7d8	stp	x29, x30, [sp, #0x30]
000000000047e7dc	add	x29, sp, #0x30
000000000047e7e0	mov	x19, x0
000000000047e7e4	ldrb	w8, [x1, #0x17]
000000000047e7e8	sxtb	w9, w8
000000000047e7ec	ldp	x10, x11, [x1]
000000000047e7f0	cmp	w9, #0x0
000000000047e7f4	csel	x1, x10, x1, lt
000000000047e7f8	csel	x2, x11, x8, lt
000000000047e7fc	adrp	x20, 1394 ; 0x9f0000
000000000047e800	add	x20, x20, #0x180
000000000047e804	mov	x0, x20
000000000047e808	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000047e80c	mov	x0, x20
000000000047e810	mov	w1, #0x20
000000000047e814	mov	x2, #-0x1
000000000047e818	bl	0x888b48 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5rfindEcm
000000000047e81c	cmn	x0, #0x1
000000000047e820	b.eq	0x47e874
000000000047e824	mov	x20, x0
000000000047e828	adrp	x1, 1394 ; 0x9f0000
000000000047e82c	add	x1, x1, #0x180
000000000047e830	mov	x0, sp
000000000047e834	add	x4, sp, #0x18
000000000047e838	mov	x2, #0x0
000000000047e83c	mov	x3, x20
000000000047e840	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000047e844	mov	x1, sp
000000000047e848	mov	x0, x19
000000000047e84c	bl	__ZN11CDXSpectrum16XMLProcessTokensERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000047e850	ldrsb	w8, [sp, #0x17]
000000000047e854	tbz	w8, #0x1f, 0x47e860
000000000047e858	ldr	x0, [sp]
000000000047e85c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047e860	adrp	x0, 1394 ; 0x9f0000
000000000047e864	add	x0, x0, #0x180
000000000047e868	mov	x1, #0x0
000000000047e86c	mov	x2, x20
000000000047e870	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000047e874	ldp	x29, x30, [sp, #0x30]
000000000047e878	ldp	x20, x19, [sp, #0x20]
000000000047e87c	add	sp, sp, #0x40
000000000047e880	ret
000000000047e884	mov	x19, x0
000000000047e888	ldrsb	w8, [sp, #0x17]
000000000047e88c	tbz	w8, #0x1f, 0x47e898
000000000047e890	ldr	x0, [sp]
000000000047e894	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047e898	mov	x0, x19
000000000047e89c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSpectrum::CDXSpectrum(CDXSpectrum const&)`

- **符号原名**：`__ZN11CDXSpectrumC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000047d2f0	stp	x24, x23, [sp, #-0x40]!
000000000047d2f4	stp	x22, x21, [sp, #0x10]
000000000047d2f8	stp	x20, x19, [sp, #0x20]
000000000047d2fc	stp	x29, x30, [sp, #0x30]
000000000047d300	add	x29, sp, #0x30
000000000047d304	mov	x21, x1
000000000047d308	mov	x19, x0
000000000047d30c	add	x22, x0, #0x138
000000000047d310	add	x23, x1, #0x138
000000000047d314	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000047d318	adrp	x8, 1356 ; 0x9c9000
000000000047d31c	add	x8, x8, #0x330
000000000047d320	str	x8, [x0]
000000000047d324	ldr	q0, [x23]
000000000047d328	str	q0, [x22]
000000000047d32c	ldr	d0, [x21, #0x148]
000000000047d330	str	d0, [x0, #0x148]
000000000047d334	ldr	w8, [x21, #0x150]
000000000047d338	str	w8, [x0, #0x150]
000000000047d33c	add	x20, x0, #0x158
000000000047d340	movi.2d	v0, #0000000000000000
000000000047d344	stp	q0, q0, [x20, #0x40]
000000000047d348	stp	q0, q0, [x20, #0x20]
000000000047d34c	stp	q0, q0, [x20]
000000000047d350	ldr	q0, [x23, #0x80]
000000000047d354	str	q0, [x22, #0x80]
000000000047d358	add	x0, x0, #0x1c8
000000000047d35c	stp	xzr, xzr, [x19, #0x1d0]
000000000047d360	str	xzr, [x19, #0x1c8]
000000000047d364	ldp	x1, x2, [x21, #0x1c8]
000000000047d368	sub	x8, x2, x1
000000000047d36c	asr	x3, x8, #3
000000000047d370	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE16__init_with_sizeB8ue170006IPdS5_EEvT_T0_m
000000000047d374	mov	x0, x19
000000000047d378	ldp	x29, x30, [sp, #0x30]
000000000047d37c	ldp	x20, x19, [sp, #0x20]
000000000047d380	ldp	x22, x21, [sp, #0x10]
000000000047d384	ldp	x24, x23, [sp], #0x40
000000000047d388	ret
000000000047d38c	mov	x21, x0
000000000047d390	add	x0, x19, #0x188
000000000047d394	bl	__ZN9CDXStringD1Ev
000000000047d398	mov	x0, x20
000000000047d39c	bl	__ZN9CDXStringD1Ev
000000000047d3a0	mov	x0, x19
000000000047d3a4	bl	__ZN16CDXGraphicObjectD2Ev
000000000047d3a8	mov	x0, x21
000000000047d3ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSpectrum::~CDXSpectrum()`

- **符号原名**：`__ZN11CDXSpectrumD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000047d3b4	stp	x20, x19, [sp, #-0x20]!
000000000047d3b8	stp	x29, x30, [sp, #0x10]
000000000047d3bc	add	x29, sp, #0x10
000000000047d3c0	mov	x19, x0
000000000047d3c4	adrp	x8, 1356 ; 0x9c9000
000000000047d3c8	add	x8, x8, #0x330
000000000047d3cc	str	x8, [x0]
000000000047d3d0	ldr	x0, [x0, #0x1c8]
000000000047d3d4	cbz	x0, 0x47d3e0
000000000047d3d8	str	x0, [x19, #0x1d0]
000000000047d3dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d3e0	ldr	x0, [x19, #0x1a0]
000000000047d3e4	cbz	x0, 0x47d3f0
000000000047d3e8	str	x0, [x19, #0x1a8]
000000000047d3ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d3f0	ldrsb	w8, [x19, #0x19f]
000000000047d3f4	tbz	w8, #0x1f, 0x47d400
000000000047d3f8	ldr	x0, [x19, #0x188]
000000000047d3fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d400	ldr	x0, [x19, #0x170]
000000000047d404	cbz	x0, 0x47d410
000000000047d408	str	x0, [x19, #0x178]
000000000047d40c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d410	ldrsb	w8, [x19, #0x16f]
000000000047d414	tbz	w8, #0x1f, 0x47d420
000000000047d418	ldr	x0, [x19, #0x158]
000000000047d41c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d420	mov	x0, x19
000000000047d424	ldp	x29, x30, [sp, #0x10]
000000000047d428	ldp	x20, x19, [sp], #0x20
000000000047d42c	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXSpectrum::FinishReading()`

- **符号原名**：`__ZN11CDXSpectrum13FinishReadingEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000047e8a0	stp	x20, x19, [sp, #-0x20]!
000000000047e8a4	stp	x29, x30, [sp, #0x10]
000000000047e8a8	add	x29, sp, #0x10
000000000047e8ac	adrp	x8, 1394 ; 0x9f0000
000000000047e8b0	add	x8, x8, #0x188
000000000047e8b4	ldrb	w9, [x8, #0xf]
000000000047e8b8	sxtb	w10, w9
000000000047e8bc	ldr	x8, [x8]
000000000047e8c0	cmp	w10, #0x0
000000000047e8c4	csel	x8, x8, x9, lt
000000000047e8c8	cbz	x8, 0x47e8f4
000000000047e8cc	adrp	x19, 1394 ; 0x9f0000
000000000047e8d0	add	x19, x19, #0x180
000000000047e8d4	mov	x1, x19
000000000047e8d8	bl	__ZN11CDXSpectrum16XMLProcessTokensERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000047e8dc	mov	x0, x19
000000000047e8e0	mov	x1, #0x0
000000000047e8e4	mov	x2, #-0x1
000000000047e8e8	ldp	x29, x30, [sp, #0x10]
000000000047e8ec	ldp	x20, x19, [sp], #0x20
000000000047e8f0	b	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000047e8f4	ldp	x29, x30, [sp, #0x10]
000000000047e8f8	ldp	x20, x19, [sp], #0x20
000000000047e8fc	ret
```

### `CDXSpectrum::CDXSpectrum(int)`

- **符号原名**：`__ZN11CDXSpectrumC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000047d250	stp	x29, x30, [sp, #-0x10]!
000000000047d254	mov	x29, sp
000000000047d258	mov	x2, x1
000000000047d25c	mov	w1, #0x8010
000000000047d260	bl	__ZN16CDXGraphicObjectC2Eti
000000000047d264	adrp	x8, 1356 ; 0x9c9000
000000000047d268	add	x8, x8, #0x330
000000000047d26c	str	x8, [x0]
000000000047d270	add	x8, x0, #0x158
000000000047d274	stp	xzr, xzr, [x0, #0x140]
000000000047d278	str	xzr, [x0, #0x138]
000000000047d27c	str	wzr, [x0, #0x150]
000000000047d280	movi.2d	v0, #0000000000000000
000000000047d284	stp	q0, q0, [x8]
000000000047d288	stp	q0, q0, [x8, #0x20]
000000000047d28c	stp	q0, q0, [x8, #0x40]
000000000047d290	stp	q0, q0, [x8, #0x60]
000000000047d294	str	xzr, [x0, #0x1d8]
000000000047d298	ldp	x29, x30, [sp], #0x10
000000000047d29c	ret
```

### `CDXSpectrum::CDXSpectrum(int)`

- **符号原名**：`__ZN11CDXSpectrumC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000047d2a0	stp	x29, x30, [sp, #-0x10]!
000000000047d2a4	mov	x29, sp
000000000047d2a8	mov	x2, x1
000000000047d2ac	mov	w1, #0x8010
000000000047d2b0	bl	__ZN16CDXGraphicObjectC2Eti
000000000047d2b4	adrp	x8, 1356 ; 0x9c9000
000000000047d2b8	add	x8, x8, #0x330
000000000047d2bc	str	x8, [x0]
000000000047d2c0	add	x8, x0, #0x158
000000000047d2c4	stp	xzr, xzr, [x0, #0x140]
000000000047d2c8	str	xzr, [x0, #0x138]
000000000047d2cc	str	wzr, [x0, #0x150]
000000000047d2d0	movi.2d	v0, #0000000000000000
000000000047d2d4	stp	q0, q0, [x8]
000000000047d2d8	stp	q0, q0, [x8, #0x20]
000000000047d2dc	stp	q0, q0, [x8, #0x40]
000000000047d2e0	stp	q0, q0, [x8, #0x60]
000000000047d2e4	str	xzr, [x0, #0x1d8]
000000000047d2e8	ldp	x29, x30, [sp], #0x10
000000000047d2ec	ret
```

### `CDXSpectrum::Clone() const`

- **符号原名**：`__ZNK11CDXSpectrum5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000047d448	stp	x20, x19, [sp, #-0x20]!
000000000047d44c	stp	x29, x30, [sp, #0x10]
000000000047d450	add	x29, sp, #0x10
000000000047d454	mov	x20, x0
000000000047d458	mov	w0, #0x1e0
000000000047d45c	bl	0x889298 ; symbol stub for: __Znwm
000000000047d460	mov	x19, x0
000000000047d464	mov	x1, x20
000000000047d468	bl	__ZN11CDXSpectrumC2ERKS_
000000000047d46c	mov	x0, x19
000000000047d470	ldp	x29, x30, [sp, #0x10]
000000000047d474	ldp	x20, x19, [sp], #0x20
000000000047d478	ret
000000000047d47c	mov	x20, x0
000000000047d480	mov	x0, x19
000000000047d484	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047d488	mov	x0, x20
000000000047d48c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSpectrum::~CDXSpectrum()`

- **符号原名**：`__ZN11CDXSpectrumD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000047d434	stp	x29, x30, [sp, #-0x10]!
000000000047d438	mov	x29, sp
000000000047d43c	bl	__ZN11CDXSpectrumD2Ev
000000000047d440	ldp	x29, x30, [sp], #0x10
000000000047d444	b	0x889280 ; symbol stub for: __ZdlPv
```


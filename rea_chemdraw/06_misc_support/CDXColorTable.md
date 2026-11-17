# 类反汇编规范：`CDXColorTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXColorTable::~CDXColorTable()` | 12 | Medium |
| `CDXColorTable::NumColors() const` | 9 | Medium |
| `CDXColorTable::GetColor(unsigned short) const` | 4 | Trivial/Inline |
| `CDXColorTable::FindOrAddColor(CDXColor const&)` | 19 | Medium |
| `CDXColorTable::GetColorsIndex(CDXColor const&, bool, bool) const` | 63 | Complex |
| `CDXColorTable::AddColor(CDXColor const&)` | 65 | Complex |
| `CDXColorTable::CDXColorTable()` | 33 | Complex |
| `CDXColorTable::CDXColorTable()` | 1 | Trivial/Inline |
| `CDXColorTable::Read(CDXDataSource&, unsigned long)` | 88 | Complex |
| `CDXColorTable::Write(CDXDataSink&) const` | 48 | Complex |
| `CDXColorTable::XMLRead(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 64 | Complex |
| `CDXColorTable::XMLWrite(XMLDataSink&) const` | 64 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXColorTable::Read(CDXDataSource&, unsigned long)`

- **符号原名**：`__ZN13CDXColorTable4ReadER13CDXDataSourcem`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000000eb470	stp	x24, x23, [sp, #-0x40]!
00000000000eb474	stp	x22, x21, [sp, #0x10]
00000000000eb478	stp	x20, x19, [sp, #0x20]
00000000000eb47c	stp	x29, x30, [sp, #0x30]
00000000000eb480	add	x29, sp, #0x30
00000000000eb484	cmp	x2, #0x1
00000000000eb488	b.ls	0xeb56c
00000000000eb48c	mov	x22, x2
00000000000eb490	mov	x19, x1
00000000000eb494	mov	x20, x0
00000000000eb498	mov	x0, x1
00000000000eb49c	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000000eb4a0	sub	x8, x22, #0x2
00000000000eb4a4	add	w9, w0, w0, lsl #1
00000000000eb4a8	lsl	w22, w9, #1
00000000000eb4ac	cmp	x8, x22
00000000000eb4b0	b.ne	0xeb588
00000000000eb4b4	mov	x21, x0
00000000000eb4b8	add	w1, w0, #0x2
00000000000eb4bc	mov	x0, x20
00000000000eb4c0	bl	__ZNSt3__16vectorI8CDXColorNS_9allocatorIS1_EEE6resizeEm
00000000000eb4c4	cbz	w21, 0xeb558
00000000000eb4c8	mov	x21, #0x0
00000000000eb4cc	mov	w23, #0xff01
00000000000eb4d0	mov	x0, x19
00000000000eb4d4	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000000eb4d8	ldr	x8, [x20]
00000000000eb4dc	add	x8, x8, x21
00000000000eb4e0	strh	w0, [x8, #0xc]
00000000000eb4e4	mov	x0, x19
00000000000eb4e8	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000000eb4ec	ldr	x8, [x20]
00000000000eb4f0	add	x8, x8, x21
00000000000eb4f4	strh	w0, [x8, #0xe]
00000000000eb4f8	mov	x0, x19
00000000000eb4fc	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000000eb500	ldr	x8, [x20]
00000000000eb504	add	x8, x8, x21
00000000000eb508	ldrh	w9, [x8, #0xc]
00000000000eb50c	and	w9, w9, #0xffff
00000000000eb510	mul	w9, w9, w23
00000000000eb514	lsr	w10, w9, #24
00000000000eb518	extr	w9, w10, w9, #0x18
00000000000eb51c	strh	w9, [x8, #0xc]
00000000000eb520	ldrh	w9, [x8, #0xe]
00000000000eb524	and	w9, w9, #0xffff
00000000000eb528	mul	w9, w9, w23
00000000000eb52c	lsr	w10, w9, #24
00000000000eb530	extr	w9, w10, w9, #0x18
00000000000eb534	strh	w9, [x8, #0xe]
00000000000eb538	and	w9, w0, #0xffff
00000000000eb53c	mul	w9, w9, w23
00000000000eb540	lsr	w10, w9, #24
00000000000eb544	extr	w9, w10, w9, #0x18
00000000000eb548	strh	w9, [x8, #0x10]
00000000000eb54c	add	x21, x21, #0x6
00000000000eb550	cmp	x22, x21
00000000000eb554	b.ne	0xeb4d0
00000000000eb558	ldp	x29, x30, [sp, #0x30]
00000000000eb55c	ldp	x20, x19, [sp, #0x20]
00000000000eb560	ldp	x22, x21, [sp, #0x10]
00000000000eb564	ldp	x24, x23, [sp], #0x40
00000000000eb568	ret
00000000000eb56c	mov	w0, #0x10
00000000000eb570	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000eb574	mov	x19, x0
00000000000eb578	adrp	x1, 2094 ; 0x919000
00000000000eb57c	add	x1, x1, #0x679 ; literal pool for: "Bad color table"
00000000000eb580	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000000eb584	b	0xeb5a0
00000000000eb588	mov	w0, #0x10
00000000000eb58c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000eb590	mov	x19, x0
00000000000eb594	adrp	x1, 2094 ; 0x919000
00000000000eb598	add	x1, x1, #0x679 ; literal pool for: "Bad color table"
00000000000eb59c	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000000eb5a0	adrp	x1, 2233 ; 0x9a4000
00000000000eb5a4	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000000eb5a8	adrp	x2, 2233 ; 0x9a4000
00000000000eb5ac	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000eb5b0	mov	x0, x19
00000000000eb5b4	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000eb5b8	b	0xeb5bc
00000000000eb5bc	mov	x20, x0
00000000000eb5c0	mov	x0, x19
00000000000eb5c4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000eb5c8	mov	x0, x20
00000000000eb5cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXColorTable::AddColor(CDXColor const&)`

- **符号原名**：`__ZN13CDXColorTable8AddColorERK8CDXColor`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000000eb2a8	stp	x22, x21, [sp, #-0x30]!
00000000000eb2ac	stp	x20, x19, [sp, #0x10]
00000000000eb2b0	stp	x29, x30, [sp, #0x20]
00000000000eb2b4	add	x29, sp, #0x20
00000000000eb2b8	ldp	x9, x8, [x0]
00000000000eb2bc	sub	x9, x8, x9
00000000000eb2c0	asr	x9, x9, #1
00000000000eb2c4	mov	x10, #-0x5555555555555556
00000000000eb2c8	movk	x10, #0xaaab
00000000000eb2cc	mul	x21, x9, x10
00000000000eb2d0	mov	w9, #0xfffe
00000000000eb2d4	cmp	x21, x9
00000000000eb2d8	b.hi	0xeb308
00000000000eb2dc	mov	x20, x1
00000000000eb2e0	mov	x19, x0
00000000000eb2e4	ldr	x9, [x0, #0x10]!
00000000000eb2e8	cmp	x8, x9
00000000000eb2ec	b.eq	0xeb310
00000000000eb2f0	ldr	w9, [x20]
00000000000eb2f4	ldrh	w10, [x20, #0x4]
00000000000eb2f8	strh	w10, [x8, #0x4]
00000000000eb2fc	str	w9, [x8], #0x6
00000000000eb300	str	x8, [x19, #0x8]
00000000000eb304	b	0xeb380
00000000000eb308	mov	w8, #0xffff
00000000000eb30c	b	0xeb398
00000000000eb310	add	x8, x21, #0x1
00000000000eb314	lsl	x9, x21, #1
00000000000eb318	cmp	x9, x8
00000000000eb31c	csinc	x1, x9, x21, hi
00000000000eb320	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8CDXColorEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000000eb324	mov	w8, #0x6
00000000000eb328	madd	x10, x21, x8, x0
00000000000eb32c	madd	x9, x1, x8, x0
00000000000eb330	ldr	w8, [x20]
00000000000eb334	ldrh	w11, [x20, #0x4]
00000000000eb338	strh	w11, [x10, #0x4]
00000000000eb33c	str	w8, [x10]
00000000000eb340	add	x8, x10, #0x6
00000000000eb344	ldp	x11, x0, [x19]
00000000000eb348	cmp	x0, x11
00000000000eb34c	b.eq	0xeb36c
00000000000eb350	ldr	w12, [x0, #-0x6]!
00000000000eb354	ldrh	w13, [x0, #0x4]
00000000000eb358	str	w12, [x10, #-0x6]!
00000000000eb35c	strh	w13, [x10, #0x4]
00000000000eb360	cmp	x0, x11
00000000000eb364	b.ne	0xeb350
00000000000eb368	ldr	x0, [x19]
00000000000eb36c	stp	x10, x8, [x19]
00000000000eb370	str	x9, [x19, #0x10]
00000000000eb374	cbz	x0, 0xeb380
00000000000eb378	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000eb37c	ldr	x8, [x19, #0x8]
00000000000eb380	ldr	w9, [x19]
00000000000eb384	sub	w8, w8, w9
00000000000eb388	lsr	w8, w8, #1
00000000000eb38c	mov	w9, #-0x5555
00000000000eb390	mov	w10, #-0x1
00000000000eb394	madd	w8, w8, w9, w10
00000000000eb398	and	w0, w8, #0xffff
00000000000eb39c	ldp	x29, x30, [sp, #0x20]
00000000000eb3a0	ldp	x20, x19, [sp, #0x10]
00000000000eb3a4	ldp	x22, x21, [sp], #0x30
00000000000eb3a8	ret
```

### `CDXColorTable::XMLRead(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13CDXColorTable7XMLReadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000000eb6bc	sub	sp, sp, #0x170
00000000000eb6c0	stp	x22, x21, [sp, #0x140]
00000000000eb6c4	stp	x20, x19, [sp, #0x150]
00000000000eb6c8	stp	x29, x30, [sp, #0x160]
00000000000eb6cc	add	x29, sp, #0x160
00000000000eb6d0	mov	x19, x0
00000000000eb6d4	add	x0, sp, #0x10
00000000000eb6d8	mov	w2, #0x8
00000000000eb6dc	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000eb6e0	mov	x0, x19
00000000000eb6e4	mov	w1, #0x2
00000000000eb6e8	bl	__ZNSt3__16vectorI8CDXColorNS_9allocatorIS1_EEE6resizeEm
00000000000eb6ec	ldr	x8, [x19]
00000000000eb6f0	strh	wzr, [x8, #0x4]
00000000000eb6f4	str	wzr, [x8]
00000000000eb6f8	ldr	x8, [x19]
00000000000eb6fc	mov	w9, #0xffff
00000000000eb700	strh	w9, [x8, #0xa]
00000000000eb704	mov	w9, #-0x1
00000000000eb708	stur	w9, [x8, #0x6]
00000000000eb70c	mov	x0, sp
00000000000eb710	add	x1, sp, #0x10
00000000000eb714	bl	__ZNSt3__116istream_iteratorI8CDXColorcNS_11char_traitsIcEElEC2B8ue170006ERNS_13basic_istreamIcS3_EE
00000000000eb718	ldp	x1, x2, [sp]
00000000000eb71c	sub	x8, x29, #0x38
00000000000eb720	sub	x0, x29, #0x40
00000000000eb724	mov	x3, #0x0
00000000000eb728	mov	x4, #0x0
00000000000eb72c	mov	x5, x19
00000000000eb730	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_16istream_iteratorI8CDXColorcNS_11char_traitsIcEElEES8_NS_20back_insert_iteratorINS_6vectorIS5_NS_9allocatorIS5_EEEEEEEENS_4pairIT_T1_EESG_T0_SH_
00000000000eb734	adrp	x20, 2233 ; 0x9a4000
00000000000eb738	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000eb73c	ldr	x8, [x20]
00000000000eb740	str	x8, [sp, #0x10]
00000000000eb744	ldr	x9, [x20, #0x18]
00000000000eb748	ldur	x8, [x8, #-0x18]
00000000000eb74c	add	x21, sp, #0x10
00000000000eb750	str	x9, [x21, x8]
00000000000eb754	add	x19, x21, #0x10
00000000000eb758	adrp	x8, 2285 ; 0x9d8000
00000000000eb75c	add	x8, x8, #0x750
00000000000eb760	add	x8, x8, #0x10
00000000000eb764	str	x8, [sp, #0x20]
00000000000eb768	ldrsb	w8, [sp, #0x77]
00000000000eb76c	tbz	w8, #0x1f, 0xeb778
00000000000eb770	ldr	x0, [sp, #0x60]
00000000000eb774	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000eb778	mov	x0, x19
00000000000eb77c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000eb780	add	x1, x20, #0x8
00000000000eb784	add	x0, sp, #0x10
00000000000eb788	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000eb78c	add	x0, x21, #0x78
00000000000eb790	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000eb794	ldp	x29, x30, [sp, #0x160]
00000000000eb798	ldp	x20, x19, [sp, #0x150]
00000000000eb79c	ldp	x22, x21, [sp, #0x140]
00000000000eb7a0	add	sp, sp, #0x170
00000000000eb7a4	ret
00000000000eb7a8	mov	x19, x0
00000000000eb7ac	add	x0, sp, #0x10
00000000000eb7b0	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000eb7b4	mov	x0, x19
00000000000eb7b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXColorTable::XMLWrite(XMLDataSink&) const`

- **符号原名**：`__ZNK13CDXColorTable8XMLWriteER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000000eba90	sub	sp, sp, #0x40
00000000000eba94	stp	x20, x19, [sp, #0x20]
00000000000eba98	stp	x29, x30, [sp, #0x30]
00000000000eba9c	add	x29, sp, #0x30
00000000000ebaa0	mov	x19, x1
00000000000ebaa4	mov	x20, x0
00000000000ebaa8	ldr	x0, [x1]
00000000000ebaac	adrp	x1, 2090 ; 0x915000
00000000000ebab0	add	x1, x1, #0xe07 ; literal pool for: "<"
00000000000ebab4	mov	w2, #0x1
00000000000ebab8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ebabc	adrp	x1, 2094 ; 0x919000
00000000000ebac0	add	x1, x1, #0x694 ; literal pool for: "colortable"
00000000000ebac4	mov	w2, #0xa
00000000000ebac8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ebacc	adrp	x1, 2090 ; 0x915000
00000000000ebad0	add	x1, x1, #0xe09 ; literal pool for: ">"
00000000000ebad4	mov	w2, #0x1
00000000000ebad8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ebadc	ldp	x8, x1, [x20]
00000000000ebae0	add	x0, x8, #0xc
00000000000ebae4	ldr	x2, [x19]
00000000000ebae8	add	x20, sp, #0x8
00000000000ebaec	add	x8, sp, #0x8
00000000000ebaf0	mov	x3, #0x0
00000000000ebaf4	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEENS_11__wrap_iterIPK8CDXColorEESB_NS_16ostream_iteratorIS8_cNS_11char_traitsIcEEEELi0EEENS_4pairIT0_T2_EESH_T1_SI_
00000000000ebaf8	ldr	x19, [x19]
00000000000ebafc	add	x8, sp, #0x8
00000000000ebb00	bl	__Z10GetTextEOLv
00000000000ebb04	ldrb	w8, [sp, #0x1f]
00000000000ebb08	sxtb	w9, w8
00000000000ebb0c	ldp	x10, x11, [sp, #0x8]
00000000000ebb10	cmp	w9, #0x0
00000000000ebb14	csel	x1, x10, x20, lt
00000000000ebb18	csel	x2, x11, x8, lt
00000000000ebb1c	mov	x0, x19
00000000000ebb20	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ebb24	adrp	x1, 2094 ; 0x919000
00000000000ebb28	add	x1, x1, #0x69f ; literal pool for: "</"
00000000000ebb2c	mov	w2, #0x2
00000000000ebb30	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ebb34	adrp	x1, 2094 ; 0x919000
00000000000ebb38	add	x1, x1, #0x694 ; literal pool for: "colortable"
00000000000ebb3c	mov	w2, #0xa
00000000000ebb40	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ebb44	adrp	x1, 2090 ; 0x915000
00000000000ebb48	add	x1, x1, #0xe09 ; literal pool for: ">"
00000000000ebb4c	mov	w2, #0x1
00000000000ebb50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ebb54	ldrsb	w8, [sp, #0x1f]
00000000000ebb58	tbz	w8, #0x1f, 0xebb64
00000000000ebb5c	ldr	x0, [sp, #0x8]
00000000000ebb60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ebb64	ldp	x29, x30, [sp, #0x30]
00000000000ebb68	ldp	x20, x19, [sp, #0x20]
00000000000ebb6c	add	sp, sp, #0x40
00000000000ebb70	ret
00000000000ebb74	mov	x19, x0
00000000000ebb78	ldrsb	w8, [sp, #0x1f]
00000000000ebb7c	tbz	w8, #0x1f, 0xebb88
00000000000ebb80	ldr	x0, [sp, #0x8]
00000000000ebb84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ebb88	mov	x0, x19
00000000000ebb8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXColorTable::GetColorsIndex(CDXColor const&, bool, bool) const`

- **符号原名**：`__ZNK13CDXColorTable14GetColorsIndexERK8CDXColorbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000000eb1ac	cmp	w2, #0x0
00000000000eb1b0	mov	w8, #0xc
00000000000eb1b4	csel	x10, x8, xzr, ne
00000000000eb1b8	ldp	x8, x9, [x0]
00000000000eb1bc	add	x10, x8, x10
00000000000eb1c0	cmp	x10, x9
00000000000eb1c4	b.eq	0xeb208
00000000000eb1c8	ldrh	w11, [x1]
00000000000eb1cc	ldrh	w12, [x1, #0x2]
00000000000eb1d0	ldrh	w13, [x1, #0x4]
00000000000eb1d4	ldrh	w14, [x10]
00000000000eb1d8	cmp	w14, w11
00000000000eb1dc	b.ne	0xeb1f8
00000000000eb1e0	ldrh	w14, [x10, #0x2]
00000000000eb1e4	cmp	w14, w12
00000000000eb1e8	b.ne	0xeb1f8
00000000000eb1ec	ldrh	w14, [x10, #0x4]
00000000000eb1f0	cmp	w14, w13
00000000000eb1f4	b.eq	0xeb208
00000000000eb1f8	add	x10, x10, #0x6
00000000000eb1fc	cmp	x10, x9
00000000000eb200	b.ne	0xeb1d4
00000000000eb204	mov	x10, x9
00000000000eb208	cmp	x10, x9
00000000000eb20c	b.eq	0xeb228
00000000000eb210	sub	x10, x10, x8
00000000000eb214	lsr	x10, x10, #1
00000000000eb218	mov	w11, #0xaaab
00000000000eb21c	movk	w11, #0xaaaa, lsl #16
00000000000eb220	mul	w10, w10, w11
00000000000eb224	b	0xeb22c
00000000000eb228	mov	w10, #-0x1
00000000000eb22c	cmn	w10, #0x1
00000000000eb230	b.ne	0xeb2a0
00000000000eb234	cbz	w3, 0xeb2a0
00000000000eb238	cmp	x9, x8
00000000000eb23c	b.eq	0xeb29c
00000000000eb240	mov	w11, #0x0
00000000000eb244	ldrh	w12, [x1]
00000000000eb248	ldrh	w13, [x1, #0x2]
00000000000eb24c	mov	w10, #-0x1
00000000000eb250	mov	w14, #0xffff
00000000000eb254	ldrh	w15, [x1, #0x4]
00000000000eb258	ldrh	w16, [x8]
00000000000eb25c	ldrh	w17, [x8, #0x2]
00000000000eb260	ldrh	w0, [x8, #0x4]
00000000000eb264	sub	w16, w12, w16
00000000000eb268	mul	w16, w16, w16
00000000000eb26c	sub	w17, w13, w17
00000000000eb270	madd	w16, w17, w17, w16
00000000000eb274	sub	w17, w15, w0
00000000000eb278	madd	w16, w17, w17, w16
00000000000eb27c	cmp	x14, x16
00000000000eb280	csel	x14, x14, x16, lt
00000000000eb284	csel	w10, w11, w10, gt
00000000000eb288	add	w11, w11, #0x1
00000000000eb28c	add	x8, x8, #0x6
00000000000eb290	cmp	x8, x9
00000000000eb294	b.ne	0xeb258
00000000000eb298	b	0xeb2a0
00000000000eb29c	mov	w10, #-0x1
00000000000eb2a0	and	w0, w10, #0xffff
00000000000eb2a4	ret
```

### `CDXColorTable::Write(CDXDataSink&) const`

- **符号原名**：`__ZNK13CDXColorTable5WriteER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000000eb5d0	stp	x22, x21, [sp, #-0x30]!
00000000000eb5d4	stp	x20, x19, [sp, #0x10]
00000000000eb5d8	stp	x29, x30, [sp, #0x20]
00000000000eb5dc	add	x29, sp, #0x20
00000000000eb5e0	mov	x19, x1
00000000000eb5e4	mov	x20, x0
00000000000eb5e8	ldr	w8, [x0, #0x8]
00000000000eb5ec	ldr	w9, [x0]
00000000000eb5f0	sub	w8, w8, w9
00000000000eb5f4	and	w8, w8, #0xfffe
00000000000eb5f8	sub	w21, w8, #0xa
00000000000eb5fc	mov	x0, x1
00000000000eb600	mov	w1, #0x300
00000000000eb604	bl	__ZN11CDXDataSink3PutEt
00000000000eb608	and	w1, w21, #0xfffe
00000000000eb60c	mov	x0, x19
00000000000eb610	bl	__ZN11CDXDataSink3PutEt
00000000000eb614	ldr	w8, [x20, #0x8]
00000000000eb618	ldr	w9, [x20]
00000000000eb61c	sub	w8, w8, w9
00000000000eb620	lsr	w8, w8, #1
00000000000eb624	mov	w9, #-0x5555
00000000000eb628	mov	w10, #-0x2
00000000000eb62c	madd	w8, w8, w9, w10
00000000000eb630	and	w1, w8, #0xffff
00000000000eb634	mov	x0, x19
00000000000eb638	bl	__ZN11CDXDataSink3PutEt
00000000000eb63c	ldp	x8, x9, [x20]
00000000000eb640	add	x21, x8, #0xc
00000000000eb644	cmp	x21, x9
00000000000eb648	b.eq	0xeb680
00000000000eb64c	ldrh	w1, [x21]
00000000000eb650	mov	x0, x19
00000000000eb654	bl	__ZN11CDXDataSink3PutEt
00000000000eb658	ldrh	w1, [x21, #0x2]
00000000000eb65c	mov	x0, x19
00000000000eb660	bl	__ZN11CDXDataSink3PutEt
00000000000eb664	ldrh	w1, [x21, #0x4]
00000000000eb668	mov	x0, x19
00000000000eb66c	bl	__ZN11CDXDataSink3PutEt
00000000000eb670	ldr	x8, [x20, #0x8]
00000000000eb674	add	x21, x21, #0x6
00000000000eb678	cmp	x21, x8
00000000000eb67c	b.ne	0xeb64c
00000000000eb680	ldp	x29, x30, [sp, #0x20]
00000000000eb684	ldp	x20, x19, [sp, #0x10]
00000000000eb688	ldp	x22, x21, [sp], #0x30
00000000000eb68c	ret
```

### `CDXColorTable::CDXColorTable()`

- **符号原名**：`__ZN13CDXColorTableC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000000eb3ac	stp	x20, x19, [sp, #-0x20]!
00000000000eb3b0	stp	x29, x30, [sp, #0x10]
00000000000eb3b4	add	x29, sp, #0x10
00000000000eb3b8	mov	x19, x0
00000000000eb3bc	stp	xzr, xzr, [x0]
00000000000eb3c0	str	xzr, [x0, #0x10]
00000000000eb3c4	mov	w1, #0x4
00000000000eb3c8	bl	__ZNSt3__16vectorI8CDXColorNS_9allocatorIS1_EEE6resizeEm
00000000000eb3cc	ldr	x8, [x19]
00000000000eb3d0	strh	wzr, [x8, #0x4]
00000000000eb3d4	str	wzr, [x8]
00000000000eb3d8	ldr	x8, [x19]
00000000000eb3dc	mov	w9, #0xffff
00000000000eb3e0	strh	w9, [x8, #0xa]
00000000000eb3e4	mov	w10, #-0x1
00000000000eb3e8	stur	w10, [x8, #0x6]
00000000000eb3ec	ldr	x8, [x19]
00000000000eb3f0	strh	w9, [x8, #0x10]
00000000000eb3f4	str	w10, [x8, #0xc]
00000000000eb3f8	ldr	x8, [x19]
00000000000eb3fc	strh	wzr, [x8, #0x16]
00000000000eb400	stur	wzr, [x8, #0x12]
00000000000eb404	mov	x0, x19
00000000000eb408	ldp	x29, x30, [sp, #0x10]
00000000000eb40c	ldp	x20, x19, [sp], #0x20
00000000000eb410	ret
00000000000eb414	mov	x20, x0
00000000000eb418	ldr	x0, [x19]
00000000000eb41c	cbz	x0, 0xeb428
00000000000eb420	str	x0, [x19, #0x8]
00000000000eb424	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000eb428	mov	x0, x20
00000000000eb42c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXColorTable::FindOrAddColor(CDXColor const&)`

- **符号原名**：`__ZN13CDXColorTable14FindOrAddColorERK8CDXColor`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000000eb160	stp	x20, x19, [sp, #-0x20]!
00000000000eb164	stp	x29, x30, [sp, #0x10]
00000000000eb168	add	x29, sp, #0x10
00000000000eb16c	mov	x19, x1
00000000000eb170	mov	x20, x0
00000000000eb174	mov	w2, #0x0
00000000000eb178	mov	w3, #0x0
00000000000eb17c	bl	__ZNK13CDXColorTable14GetColorsIndexERK8CDXColorbb
00000000000eb180	mov	w8, #0xffff
00000000000eb184	cmp	w0, w8
00000000000eb188	b.eq	0xeb198
00000000000eb18c	ldp	x29, x30, [sp, #0x10]
00000000000eb190	ldp	x20, x19, [sp], #0x20
00000000000eb194	ret
00000000000eb198	mov	x0, x20
00000000000eb19c	mov	x1, x19
00000000000eb1a0	ldp	x29, x30, [sp, #0x10]
00000000000eb1a4	ldp	x20, x19, [sp], #0x20
00000000000eb1a8	b	__ZN13CDXColorTable8AddColorERK8CDXColor
```

### `CDXColorTable::~CDXColorTable()`

- **符号原名**：`__ZN13CDXColorTableD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000003f0724	stp	x20, x19, [sp, #-0x20]!
00000000003f0728	stp	x29, x30, [sp, #0x10]
00000000003f072c	add	x29, sp, #0x10
00000000003f0730	mov	x19, x0
00000000003f0734	ldr	x0, [x0]
00000000003f0738	cbz	x0, 0x3f0744
00000000003f073c	str	x0, [x19, #0x8]
00000000003f0740	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003f0744	mov	x0, x19
00000000003f0748	ldp	x29, x30, [sp, #0x10]
00000000003f074c	ldp	x20, x19, [sp], #0x20
00000000003f0750	ret
```

### `CDXColorTable::NumColors() const`

- **符号原名**：`__ZNK13CDXColorTable9NumColorsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000000eb12c	ldr	w8, [x0, #0x8]
00000000000eb130	ldr	w9, [x0]
00000000000eb134	sub	w8, w8, w9
00000000000eb138	lsr	w8, w8, #1
00000000000eb13c	mov	w9, #0xaaab
00000000000eb140	movk	w9, #0xaaaa, lsl #16
00000000000eb144	mul	w8, w8, w9
00000000000eb148	and	w0, w8, #0xffff
00000000000eb14c	ret
```


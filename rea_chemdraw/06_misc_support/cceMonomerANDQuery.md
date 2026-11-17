# 类反汇编规范：`cceMonomerANDQuery`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerANDQuery::~cceMonomerANDQuery()` | 30 | Medium |
| `cceMonomerANDQuery::~cceMonomerANDQuery()` | 30 | Medium |
| `cceMonomerANDQuery::cceMonomerANDQuery()` | 17 | Medium |
| `cceMonomerANDQuery::cceMonomerANDQuery()` | 17 | Medium |
| `cceMonomerANDQuery::SetMolRxnSubstructureScreen(boost::shared_ptr<ccScreen const> const&)` | 2 | Trivial/Inline |
| `cceMonomerANDQuery::SetMolRxnSubstructureAbasQuery(boost::shared_ptr<ccAbasQuery> const&)` | 2 | Trivial/Inline |
| `cceMonomerANDQuery::SetNaturalAnalog(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 13 | Medium |
| `cceMonomerANDQuery::AddNaturalAnalog(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |
| `cceMonomerANDQuery::IsHitByMonomerNameOrSymbol(cceMonomerTemplate const&, bool) const` | 51 | Complex |
| `cceMonomerANDQuery::IsHitByMonomerName(cceMonomerTemplate const&, bool) const` | 181 | Complex |
| `cceMonomerANDQuery::IsHitBySymbol(cceMonomerTemplate const&, bool) const` | 185 | Complex |
| `cceMonomerANDQuery::IsHitByNaturalAnalog(cceMonomerTemplate const&, bool) const` | 152 | Complex |
| `cceMonomerANDQuery::IsHitBySubstructure(cceMonomerTemplate const&) const` | 143 | Complex |
| `cceMonomerANDQuery::IsHit(cceMonomerTemplate const&, bool) const` | 54 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerANDQuery::IsHitBySymbol(cceMonomerTemplate const&, bool) const`

- **符号原名**：`__ZNK18cceMonomerANDQuery13IsHitBySymbolERK18cceMonomerTemplateb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：185 行

```asm
000000000059b32c	sub	sp, sp, #0xb0
000000000059b330	stp	x26, x25, [sp, #0x60]
000000000059b334	stp	x24, x23, [sp, #0x70]
000000000059b338	stp	x22, x21, [sp, #0x80]
000000000059b33c	stp	x20, x19, [sp, #0x90]
000000000059b340	stp	x29, x30, [sp, #0xa0]
000000000059b344	add	x29, sp, #0xa0
000000000059b348	mov	x20, x2
000000000059b34c	mov	x19, x0
000000000059b350	mov	x0, x1
000000000059b354	bl	__ZNK18cceMonomerTemplate9GetSymbolEv
000000000059b358	ldrsb	w8, [x0, #0x17]
000000000059b35c	tbnz	w8, #0x1f, 0x59b374
000000000059b360	ldr	q0, [x0]
000000000059b364	ldr	x8, [x0, #0x10]
000000000059b368	str	x8, [sp, #0x40]
000000000059b36c	str	q0, [sp, #0x30]
000000000059b370	b	0x59b380
000000000059b374	ldp	x1, x2, [x0]
000000000059b378	add	x0, sp, #0x30
000000000059b37c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000059b380	ldrsb	w8, [x19, #0x2f]
000000000059b384	tbnz	w8, #0x1f, 0x59b3a0
000000000059b388	add	x8, x19, #0x18
000000000059b38c	ldr	q0, [x8]
000000000059b390	str	q0, [sp, #0x10]
000000000059b394	ldr	x8, [x8, #0x10]
000000000059b398	str	x8, [sp, #0x20]
000000000059b39c	b	0x59b3ac
000000000059b3a0	ldp	x1, x2, [x19, #0x18]
000000000059b3a4	add	x0, sp, #0x10
000000000059b3a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000059b3ac	cbz	w20, 0x59b430
000000000059b3b0	add	x0, sp, #0x8
000000000059b3b4	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
000000000059b3b8	ldrb	w8, [sp, #0x47]
000000000059b3bc	sxtb	w9, w8
000000000059b3c0	cmp	w9, #0x0
000000000059b3c4	add	x9, sp, #0x30
000000000059b3c8	ldp	x10, x11, [sp, #0x30]
000000000059b3cc	csel	x9, x10, x9, lt
000000000059b3d0	csel	x8, x11, x8, lt
000000000059b3d4	add	x8, x9, x8
000000000059b3d8	stp	x9, x8, [sp, #0x50]
000000000059b3dc	add	x0, sp, #0x50
000000000059b3e0	add	x1, sp, #0x8
000000000059b3e4	bl	__ZN5boost9algorithm6detail15transform_rangeINS_14iterator_rangeINSt3__111__wrap_iterIPcEEEENS1_9to_lowerFIcEEEEvRKT_T0_
000000000059b3e8	add	x0, sp, #0x8
000000000059b3ec	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b3f0	add	x0, sp, #0x8
000000000059b3f4	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
000000000059b3f8	ldrb	w8, [sp, #0x27]
000000000059b3fc	sxtb	w9, w8
000000000059b400	cmp	w9, #0x0
000000000059b404	add	x9, sp, #0x10
000000000059b408	ldp	x10, x11, [sp, #0x10]
000000000059b40c	csel	x9, x10, x9, lt
000000000059b410	csel	x8, x11, x8, lt
000000000059b414	add	x8, x9, x8
000000000059b418	stp	x9, x8, [sp, #0x50]
000000000059b41c	add	x0, sp, #0x50
000000000059b420	add	x1, sp, #0x8
000000000059b424	bl	__ZN5boost9algorithm6detail15transform_rangeINS_14iterator_rangeINSt3__111__wrap_iterIPcEEEENS1_9to_lowerFIcEEEEvRKT_T0_
000000000059b428	add	x0, sp, #0x8
000000000059b42c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b430	ldrb	w8, [x19, #0x70]
000000000059b434	cbz	w8, 0x59b4a8
000000000059b438	ldrb	w8, [sp, #0x47]
000000000059b43c	sxtb	w23, w8
000000000059b440	ldr	x9, [sp, #0x30]
000000000059b444	cmp	w23, #0x0
000000000059b448	add	x10, sp, #0x30
000000000059b44c	csel	x25, x9, x10, lt
000000000059b450	ldrb	w9, [sp, #0x27]
000000000059b454	sxtb	w24, w9
000000000059b458	ldp	x10, x11, [sp, #0x10]
000000000059b45c	cmp	w24, #0x0
000000000059b460	add	x12, sp, #0x10
000000000059b464	csel	x19, x10, x12, lt
000000000059b468	csel	x20, x11, x9, lt
000000000059b46c	cbz	x20, 0x59b518
000000000059b470	ldr	x9, [sp, #0x38]
000000000059b474	cmp	w23, #0x0
000000000059b478	csel	x8, x9, x8, lt
000000000059b47c	add	x26, x25, x8
000000000059b480	cmp	x8, x20
000000000059b484	b.ge	0x59b534
000000000059b488	mov	x22, x26
000000000059b48c	sub	x8, x22, x25
000000000059b490	cmp	x22, x26
000000000059b494	mov	x9, #-0x1
000000000059b498	ccmp	x8, x9, #0x4, ne
000000000059b49c	cset	w19, ne
000000000059b4a0	tbz	w24, #0x1f, 0x59b584
000000000059b4a4	b	0x59b520
000000000059b4a8	ldrb	w8, [sp, #0x27]
000000000059b4ac	sxtb	w24, w8
000000000059b4b0	ldr	x9, [sp, #0x18]
000000000059b4b4	cmp	w24, #0x0
000000000059b4b8	csel	x2, x9, x8, lt
000000000059b4bc	ldrb	w9, [sp, #0x47]
000000000059b4c0	sxtb	w23, w9
000000000059b4c4	ldr	x10, [sp, #0x38]
000000000059b4c8	cmp	w23, #0x0
000000000059b4cc	csel	x9, x10, x9, lt
000000000059b4d0	cmp	x2, x9
000000000059b4d4	b.ne	0x59b57c
000000000059b4d8	ldr	x9, [sp, #0x30]
000000000059b4dc	cmp	w23, #0x0
000000000059b4e0	add	x10, sp, #0x30
000000000059b4e4	csel	x1, x9, x10, lt
000000000059b4e8	tbnz	w24, #0x1f, 0x59b5b0
000000000059b4ec	cbz	x2, 0x59b5c4
000000000059b4f0	sub	x8, x8, #0x1
000000000059b4f4	add	x9, sp, #0x10
000000000059b4f8	ldrb	w10, [x9], #0x1
000000000059b4fc	ldrb	w11, [x1], #0x1
000000000059b500	cmp	w10, w11
000000000059b504	cset	w19, eq
000000000059b508	ccmp	x8, #0x0, #0x4, eq
000000000059b50c	sub	x8, x8, #0x1
000000000059b510	b.ne	0x59b4f8
000000000059b514	b	0x59b51c
000000000059b518	mov	w19, #0x1
000000000059b51c	tbz	w24, #0x1f, 0x59b584
000000000059b520	ldr	x0, [sp, #0x10]
000000000059b524	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b528	ldrb	w23, [sp, #0x47]
000000000059b52c	tbz	w23, #0x7, 0x59b590
000000000059b530	b	0x59b588
000000000059b534	ldrsb	w21, [x19]
000000000059b538	mov	x0, x25
000000000059b53c	sub	x8, x8, x20
000000000059b540	adds	x2, x8, #0x1
000000000059b544	b.hs	0x59b488
000000000059b548	mov	x1, x21
000000000059b54c	bl	0x889670 ; symbol stub for: _memchr
000000000059b550	cbz	x0, 0x59b488
000000000059b554	mov	x22, x0
000000000059b558	mov	x1, x19
000000000059b55c	mov	x2, x20
000000000059b560	bl	0x88967c ; symbol stub for: _memcmp
000000000059b564	cbz	w0, 0x59b48c
000000000059b568	add	x0, x22, #0x1
000000000059b56c	sub	x8, x26, x0
000000000059b570	cmp	x8, x20
000000000059b574	b.ge	0x59b53c
000000000059b578	b	0x59b488
000000000059b57c	mov	w19, #0x0
000000000059b580	tbnz	w24, #0x1f, 0x59b520
000000000059b584	tbz	w23, #0x7, 0x59b590
000000000059b588	ldr	x0, [sp, #0x30]
000000000059b58c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b590	mov	x0, x19
000000000059b594	ldp	x29, x30, [sp, #0xa0]
000000000059b598	ldp	x20, x19, [sp, #0x90]
000000000059b59c	ldp	x22, x21, [sp, #0x80]
000000000059b5a0	ldp	x24, x23, [sp, #0x70]
000000000059b5a4	ldp	x26, x25, [sp, #0x60]
000000000059b5a8	add	sp, sp, #0xb0
000000000059b5ac	ret
000000000059b5b0	ldr	x0, [sp, #0x10]
000000000059b5b4	bl	0x88967c ; symbol stub for: _memcmp
000000000059b5b8	cmp	w0, #0x0
000000000059b5bc	cset	w19, eq
000000000059b5c0	b	0x59b520
000000000059b5c4	mov	w19, #0x1
000000000059b5c8	tbz	w23, #0x7, 0x59b590
000000000059b5cc	b	0x59b588
000000000059b5d0	mov	x19, x0
000000000059b5d4	b	0x59b5f8
000000000059b5d8	b	0x59b5dc
000000000059b5dc	mov	x19, x0
000000000059b5e0	add	x0, sp, #0x8
000000000059b5e4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b5e8	ldrsb	w8, [sp, #0x27]
000000000059b5ec	tbz	w8, #0x1f, 0x59b5f8
000000000059b5f0	ldr	x0, [sp, #0x10]
000000000059b5f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b5f8	ldrsb	w8, [sp, #0x47]
000000000059b5fc	tbz	w8, #0x1f, 0x59b608
000000000059b600	ldr	x0, [sp, #0x30]
000000000059b604	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b608	mov	x0, x19
000000000059b60c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerANDQuery::IsHitByMonomerName(cceMonomerTemplate const&, bool) const`

- **符号原名**：`__ZNK18cceMonomerANDQuery18IsHitByMonomerNameERK18cceMonomerTemplateb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：181 行

```asm
000000000059b058	sub	sp, sp, #0xb0
000000000059b05c	stp	x26, x25, [sp, #0x60]
000000000059b060	stp	x24, x23, [sp, #0x70]
000000000059b064	stp	x22, x21, [sp, #0x80]
000000000059b068	stp	x20, x19, [sp, #0x90]
000000000059b06c	stp	x29, x30, [sp, #0xa0]
000000000059b070	add	x29, sp, #0xa0
000000000059b074	mov	x20, x2
000000000059b078	mov	x19, x0
000000000059b07c	mov	x0, x1
000000000059b080	bl	__ZNK18cceMonomerTemplate11GetFullNameEv
000000000059b084	ldrsb	w8, [x0, #0x17]
000000000059b088	tbnz	w8, #0x1f, 0x59b0a0
000000000059b08c	ldr	q0, [x0]
000000000059b090	ldr	x8, [x0, #0x10]
000000000059b094	str	x8, [sp, #0x40]
000000000059b098	str	q0, [sp, #0x30]
000000000059b09c	b	0x59b0ac
000000000059b0a0	ldp	x1, x2, [x0]
000000000059b0a4	add	x0, sp, #0x30
000000000059b0a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000059b0ac	ldrsb	w8, [x19, #0x47]
000000000059b0b0	tbnz	w8, #0x1f, 0x59b0cc
000000000059b0b4	add	x8, x19, #0x30
000000000059b0b8	ldr	q0, [x8]
000000000059b0bc	str	q0, [sp, #0x10]
000000000059b0c0	ldr	x8, [x8, #0x10]
000000000059b0c4	str	x8, [sp, #0x20]
000000000059b0c8	b	0x59b0d8
000000000059b0cc	ldp	x1, x2, [x19, #0x30]
000000000059b0d0	add	x0, sp, #0x10
000000000059b0d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000059b0d8	cbz	w20, 0x59b15c
000000000059b0dc	add	x0, sp, #0x8
000000000059b0e0	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
000000000059b0e4	ldrb	w8, [sp, #0x47]
000000000059b0e8	sxtb	w9, w8
000000000059b0ec	cmp	w9, #0x0
000000000059b0f0	add	x9, sp, #0x30
000000000059b0f4	ldp	x10, x11, [sp, #0x30]
000000000059b0f8	csel	x9, x10, x9, lt
000000000059b0fc	csel	x8, x11, x8, lt
000000000059b100	add	x8, x9, x8
000000000059b104	stp	x9, x8, [sp, #0x50]
000000000059b108	add	x0, sp, #0x50
000000000059b10c	add	x1, sp, #0x8
000000000059b110	bl	__ZN5boost9algorithm6detail15transform_rangeINS_14iterator_rangeINSt3__111__wrap_iterIPcEEEENS1_9to_lowerFIcEEEEvRKT_T0_
000000000059b114	add	x0, sp, #0x8
000000000059b118	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b11c	add	x0, sp, #0x8
000000000059b120	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
000000000059b124	ldrb	w8, [sp, #0x27]
000000000059b128	sxtb	w9, w8
000000000059b12c	cmp	w9, #0x0
000000000059b130	add	x9, sp, #0x10
000000000059b134	ldp	x10, x11, [sp, #0x10]
000000000059b138	csel	x9, x10, x9, lt
000000000059b13c	csel	x8, x11, x8, lt
000000000059b140	add	x8, x9, x8
000000000059b144	stp	x9, x8, [sp, #0x50]
000000000059b148	add	x0, sp, #0x50
000000000059b14c	add	x1, sp, #0x8
000000000059b150	bl	__ZN5boost9algorithm6detail15transform_rangeINS_14iterator_rangeINSt3__111__wrap_iterIPcEEEENS1_9to_lowerFIcEEEEvRKT_T0_
000000000059b154	add	x0, sp, #0x8
000000000059b158	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b15c	ldrb	w9, [x19, #0x70]
000000000059b160	ldrb	w8, [sp, #0x47]
000000000059b164	sxtb	w23, w8
000000000059b168	cbz	w9, 0x59b1d4
000000000059b16c	ldr	x9, [sp, #0x30]
000000000059b170	cmp	w23, #0x0
000000000059b174	add	x10, sp, #0x30
000000000059b178	csel	x25, x9, x10, lt
000000000059b17c	ldrb	w9, [sp, #0x27]
000000000059b180	sxtb	w24, w9
000000000059b184	ldp	x10, x11, [sp, #0x10]
000000000059b188	cmp	w24, #0x0
000000000059b18c	add	x12, sp, #0x10
000000000059b190	csel	x19, x10, x12, lt
000000000059b194	csel	x20, x11, x9, lt
000000000059b198	cbz	x20, 0x59b23c
000000000059b19c	ldr	x9, [sp, #0x38]
000000000059b1a0	cmp	w23, #0x0
000000000059b1a4	csel	x8, x9, x8, lt
000000000059b1a8	add	x26, x25, x8
000000000059b1ac	cmp	x8, x20
000000000059b1b0	b.ge	0x59b248
000000000059b1b4	mov	x22, x26
000000000059b1b8	sub	x8, x22, x25
000000000059b1bc	cmp	x22, x26
000000000059b1c0	mov	x9, #-0x1
000000000059b1c4	ccmp	x8, x9, #0x4, ne
000000000059b1c8	cset	w19, ne
000000000059b1cc	tbz	w24, #0x1f, 0x59b298
000000000059b1d0	b	0x59b2d0
000000000059b1d4	ldr	x9, [sp, #0x38]
000000000059b1d8	cmp	w23, #0x0
000000000059b1dc	csel	x2, x9, x8, lt
000000000059b1e0	ldrb	w9, [sp, #0x27]
000000000059b1e4	sxtb	w24, w9
000000000059b1e8	ldr	x10, [sp, #0x18]
000000000059b1ec	cmp	w24, #0x0
000000000059b1f0	csel	x9, x10, x9, lt
000000000059b1f4	cmp	x2, x9
000000000059b1f8	b.ne	0x59b290
000000000059b1fc	ldr	x9, [sp, #0x10]
000000000059b200	cmp	w24, #0x0
000000000059b204	add	x10, sp, #0x10
000000000059b208	csel	x1, x9, x10, lt
000000000059b20c	tbnz	w23, #0x1f, 0x59b2bc
000000000059b210	cbz	x2, 0x59b23c
000000000059b214	sub	x8, x8, #0x1
000000000059b218	add	x9, sp, #0x30
000000000059b21c	ldrb	w10, [x9], #0x1
000000000059b220	ldrb	w11, [x1], #0x1
000000000059b224	cmp	w10, w11
000000000059b228	cset	w19, eq
000000000059b22c	ccmp	x8, #0x0, #0x4, eq
000000000059b230	sub	x8, x8, #0x1
000000000059b234	b.ne	0x59b21c
000000000059b238	b	0x59b294
000000000059b23c	mov	w19, #0x1
000000000059b240	tbz	w24, #0x1f, 0x59b298
000000000059b244	b	0x59b2d0
000000000059b248	ldrsb	w21, [x19]
000000000059b24c	mov	x0, x25
000000000059b250	sub	x8, x8, x20
000000000059b254	adds	x2, x8, #0x1
000000000059b258	b.hs	0x59b1b4
000000000059b25c	mov	x1, x21
000000000059b260	bl	0x889670 ; symbol stub for: _memchr
000000000059b264	cbz	x0, 0x59b1b4
000000000059b268	mov	x22, x0
000000000059b26c	mov	x1, x19
000000000059b270	mov	x2, x20
000000000059b274	bl	0x88967c ; symbol stub for: _memcmp
000000000059b278	cbz	w0, 0x59b1b8
000000000059b27c	add	x0, x22, #0x1
000000000059b280	sub	x8, x26, x0
000000000059b284	cmp	x8, x20
000000000059b288	b.ge	0x59b250
000000000059b28c	b	0x59b1b4
000000000059b290	mov	w19, #0x0
000000000059b294	tbnz	w24, #0x1f, 0x59b2d0
000000000059b298	tbnz	w23, #0x7, 0x59b2e0
000000000059b29c	mov	x0, x19
000000000059b2a0	ldp	x29, x30, [sp, #0xa0]
000000000059b2a4	ldp	x20, x19, [sp, #0x90]
000000000059b2a8	ldp	x22, x21, [sp, #0x80]
000000000059b2ac	ldp	x24, x23, [sp, #0x70]
000000000059b2b0	ldp	x26, x25, [sp, #0x60]
000000000059b2b4	add	sp, sp, #0xb0
000000000059b2b8	ret
000000000059b2bc	ldr	x0, [sp, #0x30]
000000000059b2c0	bl	0x88967c ; symbol stub for: _memcmp
000000000059b2c4	cmp	w0, #0x0
000000000059b2c8	cset	w19, eq
000000000059b2cc	tbz	w24, #0x1f, 0x59b298
000000000059b2d0	ldr	x0, [sp, #0x10]
000000000059b2d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b2d8	ldrb	w23, [sp, #0x47]
000000000059b2dc	tbz	w23, #0x7, 0x59b29c
000000000059b2e0	ldr	x0, [sp, #0x30]
000000000059b2e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b2e8	b	0x59b29c
000000000059b2ec	mov	x19, x0
000000000059b2f0	b	0x59b314
000000000059b2f4	b	0x59b2f8
000000000059b2f8	mov	x19, x0
000000000059b2fc	add	x0, sp, #0x8
000000000059b300	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b304	ldrsb	w8, [sp, #0x27]
000000000059b308	tbz	w8, #0x1f, 0x59b314
000000000059b30c	ldr	x0, [sp, #0x10]
000000000059b310	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b314	ldrsb	w8, [sp, #0x47]
000000000059b318	tbz	w8, #0x1f, 0x59b324
000000000059b31c	ldr	x0, [sp, #0x30]
000000000059b320	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b324	mov	x0, x19
000000000059b328	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerANDQuery::IsHitByNaturalAnalog(cceMonomerTemplate const&, bool) const`

- **符号原名**：`__ZNK18cceMonomerANDQuery20IsHitByNaturalAnalogERK18cceMonomerTemplateb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：152 行

```asm
000000000059b610	sub	sp, sp, #0xb0
000000000059b614	stp	x26, x25, [sp, #0x60]
000000000059b618	stp	x24, x23, [sp, #0x70]
000000000059b61c	stp	x22, x21, [sp, #0x80]
000000000059b620	stp	x20, x19, [sp, #0x90]
000000000059b624	stp	x29, x30, [sp, #0xa0]
000000000059b628	add	x29, sp, #0xa0
000000000059b62c	ldp	x8, x9, [x0, #0x48]
000000000059b630	cmp	x8, x9
000000000059b634	b.eq	0x59b668
000000000059b638	mov	x19, x2
000000000059b63c	mov	x20, x0
000000000059b640	mov	x0, x1
000000000059b644	bl	__ZNK18cceMonomerTemplate16GetNaturalAnalogEv
000000000059b648	ldrsb	w8, [x0, #0x17]
000000000059b64c	tbnz	w8, #0x1f, 0x59b670
000000000059b650	ldr	q0, [x0]
000000000059b654	ldr	x8, [x0, #0x10]
000000000059b658	str	x8, [sp, #0x40]
000000000059b65c	str	q0, [sp, #0x30]
000000000059b660	cbnz	w19, 0x59b680
000000000059b664	b	0x59b6c0
000000000059b668	mov	w19, #0x1
000000000059b66c	b	0x59b804
000000000059b670	ldp	x1, x2, [x0]
000000000059b674	add	x0, sp, #0x30
000000000059b678	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000059b67c	cbz	w19, 0x59b6c0
000000000059b680	add	x0, sp, #0x50
000000000059b684	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
000000000059b688	ldrb	w8, [sp, #0x47]
000000000059b68c	sxtb	w9, w8
000000000059b690	cmp	w9, #0x0
000000000059b694	add	x9, sp, #0x30
000000000059b698	ldp	x10, x11, [sp, #0x30]
000000000059b69c	csel	x9, x10, x9, lt
000000000059b6a0	csel	x8, x11, x8, lt
000000000059b6a4	add	x8, x9, x8
000000000059b6a8	stp	x9, x8, [sp, #0x10]
000000000059b6ac	add	x0, sp, #0x10
000000000059b6b0	add	x1, sp, #0x50
000000000059b6b4	bl	__ZN5boost9algorithm6detail15transform_rangeINS_14iterator_rangeINSt3__111__wrap_iterIPcEEEENS1_9to_lowerFIcEEEEvRKT_T0_
000000000059b6b8	add	x0, sp, #0x50
000000000059b6bc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b6c0	ldp	x23, x8, [x20, #0x48]
000000000059b6c4	cmp	x23, x8
000000000059b6c8	b.eq	0x59b7e8
000000000059b6cc	add	x24, sp, #0x10
000000000059b6d0	add	x25, sp, #0x30
000000000059b6d4	ldrsb	w8, [x23, #0x17]
000000000059b6d8	tbnz	w8, #0x1f, 0x59b6f0
000000000059b6dc	ldr	q0, [x23]
000000000059b6e0	ldr	x8, [x23, #0x10]
000000000059b6e4	str	x8, [sp, #0x20]
000000000059b6e8	str	q0, [sp, #0x10]
000000000059b6ec	b	0x59b6fc
000000000059b6f0	ldp	x1, x2, [x23]
000000000059b6f4	add	x0, sp, #0x10
000000000059b6f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000059b6fc	cbz	w19, 0x59b73c
000000000059b700	add	x0, sp, #0x8
000000000059b704	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
000000000059b708	ldrb	w8, [sp, #0x27]
000000000059b70c	sxtb	w9, w8
000000000059b710	cmp	w9, #0x0
000000000059b714	ldp	x9, x10, [sp, #0x10]
000000000059b718	csel	x9, x9, x24, lt
000000000059b71c	csel	x8, x10, x8, lt
000000000059b720	add	x8, x9, x8
000000000059b724	stp	x9, x8, [sp, #0x50]
000000000059b728	add	x0, sp, #0x50
000000000059b72c	add	x1, sp, #0x8
000000000059b730	bl	__ZN5boost9algorithm6detail15transform_rangeINS_14iterator_rangeINSt3__111__wrap_iterIPcEEEENS1_9to_lowerFIcEEEEvRKT_T0_
000000000059b734	add	x0, sp, #0x8
000000000059b738	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b73c	ldrb	w8, [sp, #0x27]
000000000059b740	sxtb	w9, w8
000000000059b744	ldr	x10, [sp, #0x18]
000000000059b748	cmp	w9, #0x0
000000000059b74c	csel	x2, x10, x8, lt
000000000059b750	ldrb	w10, [sp, #0x47]
000000000059b754	sxtb	w9, w10
000000000059b758	ldr	x11, [sp, #0x38]
000000000059b75c	cmp	w9, #0x0
000000000059b760	csel	x10, x11, x10, lt
000000000059b764	cmp	x2, x10
000000000059b768	b.ne	0x59b7ac
000000000059b76c	ldr	x10, [sp, #0x30]
000000000059b770	cmp	w9, #0x0
000000000059b774	csel	x1, x10, x25, lt
000000000059b778	tbnz	w8, #0x7, 0x59b7bc
000000000059b77c	cbz	x2, 0x59b7f0
000000000059b780	mov	x9, #0x0
000000000059b784	sub	x8, x8, #0x1
000000000059b788	ldrb	w10, [x24, x9]
000000000059b78c	ldrb	w11, [x1, x9]
000000000059b790	cmp	w10, w11
000000000059b794	ccmp	x8, x9, #0x4, eq
000000000059b798	add	x9, x9, #0x1
000000000059b79c	b.ne	0x59b788
000000000059b7a0	cmp	w10, w11
000000000059b7a4	b.ne	0x59b7d8
000000000059b7a8	b	0x59b7f0
000000000059b7ac	tbz	w8, #0x7, 0x59b7d8
000000000059b7b0	ldr	x0, [sp, #0x10]
000000000059b7b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b7b8	b	0x59b7d8
000000000059b7bc	ldr	x21, [sp, #0x10]
000000000059b7c0	mov	x0, x21
000000000059b7c4	bl	0x88967c ; symbol stub for: _memcmp
000000000059b7c8	mov	x22, x0
000000000059b7cc	mov	x0, x21
000000000059b7d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b7d4	cbz	w22, 0x59b7f0
000000000059b7d8	add	x23, x23, #0x18
000000000059b7dc	ldr	x8, [x20, #0x50]
000000000059b7e0	cmp	x23, x8
000000000059b7e4	b.ne	0x59b6d4
000000000059b7e8	mov	w19, #0x0
000000000059b7ec	b	0x59b7f4
000000000059b7f0	mov	w19, #0x1
000000000059b7f4	ldrsb	w8, [sp, #0x47]
000000000059b7f8	tbz	w8, #0x1f, 0x59b804
000000000059b7fc	ldr	x0, [sp, #0x30]
000000000059b800	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b804	mov	x0, x19
000000000059b808	ldp	x29, x30, [sp, #0xa0]
000000000059b80c	ldp	x20, x19, [sp, #0x90]
000000000059b810	ldp	x22, x21, [sp, #0x80]
000000000059b814	ldp	x24, x23, [sp, #0x70]
000000000059b818	ldp	x26, x25, [sp, #0x60]
000000000059b81c	add	sp, sp, #0xb0
000000000059b820	ret
000000000059b824	mov	x19, x0
000000000059b828	add	x0, sp, #0x50
000000000059b82c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b830	b	0x59b858
000000000059b834	mov	x19, x0
000000000059b838	b	0x59b858
000000000059b83c	mov	x19, x0
000000000059b840	add	x0, sp, #0x8
000000000059b844	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000059b848	ldrsb	w8, [sp, #0x27]
000000000059b84c	tbz	w8, #0x1f, 0x59b858
000000000059b850	ldr	x0, [sp, #0x10]
000000000059b854	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b858	ldrsb	w8, [sp, #0x47]
000000000059b85c	tbz	w8, #0x1f, 0x59b868
000000000059b860	ldr	x0, [sp, #0x30]
000000000059b864	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059b868	mov	x0, x19
000000000059b86c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerANDQuery::IsHitBySubstructure(cceMonomerTemplate const&) const`

- **符号原名**：`__ZNK18cceMonomerANDQuery19IsHitBySubstructureERK18cceMonomerTemplate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
000000000059b870	sub	sp, sp, #0xc0
000000000059b874	stp	x24, x23, [sp, #0x80]
000000000059b878	stp	x22, x21, [sp, #0x90]
000000000059b87c	stp	x20, x19, [sp, #0xa0]
000000000059b880	stp	x29, x30, [sp, #0xb0]
000000000059b884	add	x29, sp, #0xb0
000000000059b888	mov	x21, x1
000000000059b88c	mov	x20, x0
000000000059b890	sub	x10, x29, #0x40
000000000059b894	ldp	x8, x9, [x0, #0x98]
000000000059b898	add	x19, x10, #0x8
000000000059b89c	stp	x8, x9, [x29, #-0x40]
000000000059b8a0	cbz	x9, 0x59b8b0
000000000059b8a4	add	x9, x9, #0x8
000000000059b8a8	mov	w10, #0x1
000000000059b8ac	ldadd	w10, w9, [x9]
000000000059b8b0	cbz	x8, 0x59b9fc
000000000059b8b4	add	x22, x8, #0x8
000000000059b8b8	mov	x0, x22
000000000059b8bc	bl	__ZNK15ccQueryManifold14GetOriginalMolEv
000000000059b8c0	cbz	x0, 0x59b9fc
000000000059b8c4	mov	x0, x22
000000000059b8c8	bl	__ZNK15ccQueryManifold14GetOriginalMolEv
000000000059b8cc	ldr	x8, [x0]
000000000059b8d0	ldr	x8, [x8, #0x130]
000000000059b8d4	blr	x8
000000000059b8d8	cbz	w0, 0x59b9fc
000000000059b8dc	add	x0, sp, #0x18
000000000059b8e0	mov	w1, #-0x1
000000000059b8e4	bl	__ZN5ccSetC1Ei
000000000059b8e8	mov	x0, x21
000000000059b8ec	bl	__ZNK18cceMonomerTemplate37GetTemplateAsTargetSubstructureScreenEv
000000000059b8f0	add	x1, sp, #0x18
000000000059b8f4	mov	w2, #0x0
000000000059b8f8	mov	w3, #0x0
000000000059b8fc	mov	w4, #-0x1
000000000059b900	bl	__ZN5ccSet9TextToSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS_bbi
000000000059b904	add	x8, sp, #0x8
000000000059b908	add	x22, x8, #0x8
000000000059b90c	ldp	x0, x8, [x20, #0x88]
000000000059b910	stp	x0, x8, [sp, #0x8]
000000000059b914	cbz	x8, 0x59b924
000000000059b918	add	x8, x8, #0x8
000000000059b91c	mov	w9, #0x1
000000000059b920	ldadd	w9, w8, [x8]
000000000059b924	ldr	x1, [sp, #0x50]
000000000059b928	ldrsw	x2, [sp, #0x60]
000000000059b92c	mov	w3, #0x0
000000000059b930	bl	__ZNK8ccScreen22MatchesTargetBitscreenEPKvmb
000000000059b934	mov	x23, x0
000000000059b938	mov	x0, x22
000000000059b93c	bl	__ZN5boost6detail12shared_countD2Ev
000000000059b940	cmn	w23, #0x1
000000000059b944	b.eq	0x59ba04
000000000059b948	add	x22, sp, #0x8
000000000059b94c	add	x8, sp, #0x8
000000000059b950	mov	x0, x21
000000000059b954	bl	__ZNK18cceMonomerTemplate12GetStructureEv
000000000059b958	ldr	x23, [sp, #0x8]
000000000059b95c	add	x0, x22, #0x8
000000000059b960	bl	__ZN5boost6detail12shared_countD2Ev
000000000059b964	cbz	x23, 0x59ba04
000000000059b968	add	x8, sp, #0x8
000000000059b96c	mov	x0, x21
000000000059b970	bl	__ZNK18cceMonomerTemplate12GetStructureEv
000000000059b974	ldr	x0, [sp, #0x8]
000000000059b978	mov	x8, sp
000000000059b97c	mov	x1, #0x0
000000000059b980	mov	x2, #0x0
000000000059b984	mov	w3, #0x4
000000000059b988	mov	x4, #0x0
000000000059b98c	mov	x5, #0x0
000000000059b990	bl	__Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
000000000059b994	add	x8, sp, #0x8
000000000059b998	add	x21, x8, #0x8
000000000059b99c	mov	x0, x21
000000000059b9a0	bl	__ZN5boost6detail12shared_countD2Ev
000000000059b9a4	ldr	x1, [sp]
000000000059b9a8	cbz	x1, 0x59ba04
000000000059b9ac	ldp	x0, x8, [x20, #0x98]
000000000059b9b0	stp	x0, x8, [sp, #0x8]
000000000059b9b4	cbz	x8, 0x59b9c4
000000000059b9b8	add	x8, x8, #0x8
000000000059b9bc	mov	w9, #0x1
000000000059b9c0	ldadd	w9, w8, [x8]
000000000059b9c4	str	xzr, [sp]
000000000059b9c8	mov	w2, #0x1
000000000059b9cc	mov	w3, #0x1
000000000059b9d0	bl	__ZN11ccAbasQuery13TargetMatchesEPK20ccMoleculeOrReaction17TransferOwnershipb
000000000059b9d4	mov	x20, x0
000000000059b9d8	mov	x0, x21
000000000059b9dc	bl	__ZN5boost6detail12shared_countD2Ev
000000000059b9e0	ldr	x0, [sp]
000000000059b9e4	str	xzr, [sp]
000000000059b9e8	cbz	x0, 0x59ba08
000000000059b9ec	ldr	x8, [x0]
000000000059b9f0	ldr	x8, [x8, #0x8]
000000000059b9f4	blr	x8
000000000059b9f8	b	0x59ba08
000000000059b9fc	mov	w20, #0x1
000000000059ba00	b	0x59ba10
000000000059ba04	mov	w20, #0x0
000000000059ba08	add	x0, sp, #0x18
000000000059ba0c	bl	__ZN5ccSetD1Ev
000000000059ba10	mov	x0, x19
000000000059ba14	bl	__ZN5boost6detail12shared_countD2Ev
000000000059ba18	mov	x0, x20
000000000059ba1c	ldp	x29, x30, [sp, #0xb0]
000000000059ba20	ldp	x20, x19, [sp, #0xa0]
000000000059ba24	ldp	x22, x21, [sp, #0x90]
000000000059ba28	ldp	x24, x23, [sp, #0x80]
000000000059ba2c	add	sp, sp, #0xc0
000000000059ba30	ret
000000000059ba34	mov	x20, x0
000000000059ba38	mov	x0, x21
000000000059ba3c	bl	__ZN5boost6detail12shared_countD2Ev
000000000059ba40	ldr	x0, [sp]
000000000059ba44	str	xzr, [sp]
000000000059ba48	cbz	x0, 0x59ba8c
000000000059ba4c	ldr	x8, [x0]
000000000059ba50	ldr	x8, [x8, #0x8]
000000000059ba54	blr	x8
000000000059ba58	b	0x59ba8c
000000000059ba5c	mov	x20, x0
000000000059ba60	add	x8, sp, #0x8
000000000059ba64	add	x0, x8, #0x8
000000000059ba68	b	0x59ba7c
000000000059ba6c	b	0x59ba88
000000000059ba70	b	0x59ba88
000000000059ba74	mov	x20, x0
000000000059ba78	mov	x0, x22
000000000059ba7c	bl	__ZN5boost6detail12shared_countD2Ev
000000000059ba80	b	0x59ba8c
000000000059ba84	b	0x59ba98
000000000059ba88	mov	x20, x0
000000000059ba8c	add	x0, sp, #0x18
000000000059ba90	bl	__ZN5ccSetD1Ev
000000000059ba94	b	0x59ba9c
000000000059ba98	mov	x20, x0
000000000059ba9c	mov	x0, x19
000000000059baa0	bl	__ZN5boost6detail12shared_countD2Ev
000000000059baa4	mov	x0, x20
000000000059baa8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerANDQuery::IsHit(cceMonomerTemplate const&, bool) const`

- **符号原名**：`__ZNK18cceMonomerANDQuery5IsHitERK18cceMonomerTemplateb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000059baac	stp	x22, x21, [sp, #-0x30]!
000000000059bab0	stp	x20, x19, [sp, #0x10]
000000000059bab4	stp	x29, x30, [sp, #0x20]
000000000059bab8	add	x29, sp, #0x20
000000000059babc	mov	x21, x2
000000000059bac0	mov	x19, x1
000000000059bac4	mov	x20, x0
000000000059bac8	ldr	w8, [x0, #0x4]
000000000059bacc	cmp	w8, #0x1
000000000059bad0	b.ne	0x59bae0
000000000059bad4	mov	x0, x19
000000000059bad8	bl	__ZNK18cceMonomerTemplate12IsDeprecatedEv
000000000059badc	tbnz	w0, #0x0, 0x59bb70
000000000059bae0	ldr	w22, [x20, #0x8]
000000000059bae4	mov	x0, x19
000000000059bae8	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000059baec	tst	w0, w22
000000000059baf0	b.eq	0x59bb70
000000000059baf4	ldr	w22, [x20, #0xc]
000000000059baf8	mov	x0, x19
000000000059bafc	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000059bb00	tst	w0, w22
000000000059bb04	b.eq	0x59bb70
000000000059bb08	mov	x0, x19
000000000059bb0c	bl	__ZNK18cceMonomerTemplate15GetTopologyTypeEv
000000000059bb10	ldr	w8, [x20, #0x10]
000000000059bb14	tst	w8, w0
000000000059bb18	b.eq	0x59bb70
000000000059bb1c	mov	x0, x19
000000000059bb20	bl	__ZNK18cceMonomerTemplate13GetStereoTypeEv
000000000059bb24	ldr	w8, [x20, #0x14]
000000000059bb28	tst	w8, w0
000000000059bb2c	b.eq	0x59bb70
000000000059bb30	mov	x0, x20
000000000059bb34	mov	x1, x19
000000000059bb38	mov	x2, x21
000000000059bb3c	bl	__ZNK18cceMonomerANDQuery26IsHitByMonomerNameOrSymbolERK18cceMonomerTemplateb
000000000059bb40	cbz	w0, 0x59bb70
000000000059bb44	mov	x0, x20
000000000059bb48	mov	x1, x19
000000000059bb4c	mov	x2, x21
000000000059bb50	bl	__ZNK18cceMonomerANDQuery20IsHitByNaturalAnalogERK18cceMonomerTemplateb
000000000059bb54	cbz	w0, 0x59bb70
000000000059bb58	mov	x0, x20
000000000059bb5c	mov	x1, x19
000000000059bb60	ldp	x29, x30, [sp, #0x20]
000000000059bb64	ldp	x20, x19, [sp, #0x10]
000000000059bb68	ldp	x22, x21, [sp], #0x30
000000000059bb6c	b	__ZNK18cceMonomerANDQuery19IsHitBySubstructureERK18cceMonomerTemplate
000000000059bb70	mov	w0, #0x0
000000000059bb74	ldp	x29, x30, [sp, #0x20]
000000000059bb78	ldp	x20, x19, [sp, #0x10]
000000000059bb7c	ldp	x22, x21, [sp], #0x30
000000000059bb80	ret
```

### `cceMonomerANDQuery::IsHitByMonomerNameOrSymbol(cceMonomerTemplate const&, bool) const`

- **符号原名**：`__ZNK18cceMonomerANDQuery26IsHitByMonomerNameOrSymbolERK18cceMonomerTemplateb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000059af8c	stp	x22, x21, [sp, #-0x30]!
000000000059af90	stp	x20, x19, [sp, #0x10]
000000000059af94	stp	x29, x30, [sp, #0x20]
000000000059af98	add	x29, sp, #0x20
000000000059af9c	mov	x19, x2
000000000059afa0	mov	x20, x1
000000000059afa4	mov	x21, x0
000000000059afa8	ldrsb	w9, [x0, #0x47]
000000000059afac	and	x8, x9, #0xff
000000000059afb0	tbnz	w9, #0x1f, 0x59afc0
000000000059afb4	mov	x9, x8
000000000059afb8	cbnz	x9, 0x59afe4
000000000059afbc	b	0x59afc8
000000000059afc0	ldr	x9, [x21, #0x38]
000000000059afc4	cbnz	x9, 0x59afe4
000000000059afc8	ldrsb	w9, [x21, #0x2f]
000000000059afcc	tbnz	w9, #0x1f, 0x59afdc
000000000059afd0	and	x9, x9, #0xff
000000000059afd4	cbnz	x9, 0x59afe4
000000000059afd8	b	0x59b03c
000000000059afdc	ldr	x9, [x21, #0x20]
000000000059afe0	cbz	x9, 0x59b03c
000000000059afe4	tbnz	w8, #0x7, 0x59aff0
000000000059afe8	cbnz	x8, 0x59aff8
000000000059afec	b	0x59b00c
000000000059aff0	ldr	x8, [x21, #0x38]
000000000059aff4	cbz	x8, 0x59b00c
000000000059aff8	mov	x0, x21
000000000059affc	mov	x1, x20
000000000059b000	mov	x2, x19
000000000059b004	bl	__ZNK18cceMonomerANDQuery18IsHitByMonomerNameERK18cceMonomerTemplateb
000000000059b008	tbnz	w0, #0x0, 0x59b03c
000000000059b00c	ldrsb	w8, [x21, #0x2f]
000000000059b010	tbnz	w8, #0x1f, 0x59b020
000000000059b014	and	x8, x8, #0xff
000000000059b018	cbnz	x8, 0x59b028
000000000059b01c	b	0x59b044
000000000059b020	ldr	x8, [x21, #0x20]
000000000059b024	cbz	x8, 0x59b044
000000000059b028	mov	x0, x21
000000000059b02c	mov	x1, x20
000000000059b030	mov	x2, x19
000000000059b034	bl	__ZNK18cceMonomerANDQuery13IsHitBySymbolERK18cceMonomerTemplateb
000000000059b038	tbz	w0, #0x0, 0x59b044
000000000059b03c	mov	w0, #0x1
000000000059b040	b	0x59b048
000000000059b044	mov	w0, #0x0
000000000059b048	ldp	x29, x30, [sp, #0x20]
000000000059b04c	ldp	x20, x19, [sp, #0x10]
000000000059b050	ldp	x22, x21, [sp], #0x30
000000000059b054	ret
```

### `cceMonomerANDQuery::~cceMonomerANDQuery()`

- **符号原名**：`__ZN18cceMonomerANDQueryD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000091b88	sub	sp, sp, #0x30
0000000000091b8c	stp	x20, x19, [sp, #0x10]
0000000000091b90	stp	x29, x30, [sp, #0x20]
0000000000091b94	add	x29, sp, #0x20
0000000000091b98	mov	x19, x0
0000000000091b9c	add	x0, x0, #0xa0
0000000000091ba0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091ba4	add	x0, x19, #0x90
0000000000091ba8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091bac	add	x0, x19, #0x80
0000000000091bb0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091bb4	add	x0, x19, #0x68
0000000000091bb8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091bbc	add	x8, x19, #0x48
0000000000091bc0	str	x8, [sp, #0x8]
0000000000091bc4	add	x0, sp, #0x8
0000000000091bc8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000091bcc	ldrsb	w8, [x19, #0x47]
0000000000091bd0	tbz	w8, #0x1f, 0x91bdc
0000000000091bd4	ldr	x0, [x19, #0x30]
0000000000091bd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091bdc	ldrsb	w8, [x19, #0x2f]
0000000000091be0	tbz	w8, #0x1f, 0x91bec
0000000000091be4	ldr	x0, [x19, #0x18]
0000000000091be8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091bec	mov	x0, x19
0000000000091bf0	ldp	x29, x30, [sp, #0x20]
0000000000091bf4	ldp	x20, x19, [sp, #0x10]
0000000000091bf8	add	sp, sp, #0x30
0000000000091bfc	ret
```

### `cceMonomerANDQuery::~cceMonomerANDQuery()`

- **符号原名**：`__ZN18cceMonomerANDQueryD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000035c404	sub	sp, sp, #0x30
000000000035c408	stp	x20, x19, [sp, #0x10]
000000000035c40c	stp	x29, x30, [sp, #0x20]
000000000035c410	add	x29, sp, #0x20
000000000035c414	mov	x19, x0
000000000035c418	add	x0, x0, #0xa0
000000000035c41c	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c420	add	x0, x19, #0x90
000000000035c424	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c428	add	x0, x19, #0x80
000000000035c42c	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c430	add	x0, x19, #0x68
000000000035c434	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c438	add	x8, x19, #0x48
000000000035c43c	str	x8, [sp, #0x8]
000000000035c440	add	x0, sp, #0x8
000000000035c444	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000035c448	ldrsb	w8, [x19, #0x47]
000000000035c44c	tbz	w8, #0x1f, 0x35c458
000000000035c450	ldr	x0, [x19, #0x30]
000000000035c454	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c458	ldrsb	w8, [x19, #0x2f]
000000000035c45c	tbz	w8, #0x1f, 0x35c468
000000000035c460	ldr	x0, [x19, #0x18]
000000000035c464	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c468	mov	x0, x19
000000000035c46c	ldp	x29, x30, [sp, #0x20]
000000000035c470	ldp	x20, x19, [sp, #0x10]
000000000035c474	add	sp, sp, #0x30
000000000035c478	ret
```

### `cceMonomerANDQuery::cceMonomerANDQuery()`

- **符号原名**：`__ZN18cceMonomerANDQueryC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000059adec	adrp	x8, 974 ; 0x968000
000000000059adf0	ldr	q0, [x8, #0x6a0]
000000000059adf4	str	q0, [x0]
000000000059adf8	adrp	x8, 974 ; 0x968000
000000000059adfc	ldr	d0, [x8, #0x6b0]
000000000059ae00	str	d0, [x0, #0x10]
000000000059ae04	movi.2d	v0, #0000000000000000
000000000059ae08	stur	q0, [x0, #0x18]
000000000059ae0c	stur	q0, [x0, #0x28]
000000000059ae10	stur	q0, [x0, #0x38]
000000000059ae14	stur	q0, [x0, #0x48]
000000000059ae18	stur	q0, [x0, #0x58]
000000000059ae1c	stur	q0, [x0, #0x61]
000000000059ae20	stur	q0, [x0, #0x78]
000000000059ae24	stur	q0, [x0, #0x88]
000000000059ae28	stur	q0, [x0, #0x98]
000000000059ae2c	ret
```

### `cceMonomerANDQuery::cceMonomerANDQuery()`

- **符号原名**：`__ZN18cceMonomerANDQueryC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000059ae30	adrp	x8, 974 ; 0x968000
000000000059ae34	ldr	q0, [x8, #0x6a0]
000000000059ae38	str	q0, [x0]
000000000059ae3c	adrp	x8, 974 ; 0x968000
000000000059ae40	ldr	d0, [x8, #0x6b0]
000000000059ae44	str	d0, [x0, #0x10]
000000000059ae48	movi.2d	v0, #0000000000000000
000000000059ae4c	stur	q0, [x0, #0x18]
000000000059ae50	stur	q0, [x0, #0x28]
000000000059ae54	stur	q0, [x0, #0x38]
000000000059ae58	stur	q0, [x0, #0x48]
000000000059ae5c	stur	q0, [x0, #0x58]
000000000059ae60	stur	q0, [x0, #0x61]
000000000059ae64	stur	q0, [x0, #0x78]
000000000059ae68	stur	q0, [x0, #0x88]
000000000059ae6c	stur	q0, [x0, #0x98]
000000000059ae70	ret
```

### `cceMonomerANDQuery::SetNaturalAnalog(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN18cceMonomerANDQuery16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000059af3c	stp	x20, x19, [sp, #-0x20]!
000000000059af40	stp	x29, x30, [sp, #0x10]
000000000059af44	add	x29, sp, #0x10
000000000059af48	mov	x19, x1
000000000059af4c	mov	x20, x0
000000000059af50	tbnz	w2, #0x0, 0x59af5c
000000000059af54	add	x0, x20, #0x48
000000000059af58	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
000000000059af5c	mov	x0, x20
000000000059af60	mov	x1, x19
000000000059af64	ldp	x29, x30, [sp, #0x10]
000000000059af68	ldp	x20, x19, [sp], #0x20
000000000059af6c	b	__ZN18cceMonomerANDQuery16AddNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `cceMonomerANDQuery::AddNaturalAnalog(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18cceMonomerANDQuery16AddNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000059af70	mov	x8, x0
000000000059af74	add	x0, x0, #0x48
000000000059af78	ldp	x9, x8, [x8, #0x50]
000000000059af7c	cmp	x9, x8
000000000059af80	b.eq	0x59af88
000000000059af84	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
000000000059af88	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
```


# 类反汇编规范：`SNHydrideNumberingChoice`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：23

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNHydrideNumberingChoice::SNHydrideNumberingChoice(std::__1::vector<int, std::__1::allocator<int>> const&)` | 65 | Complex |
| `SNHydrideNumberingChoice::SNHydrideNumberingChoice(std::__1::vector<int, std::__1::allocator<int>> const&)` | 1 | Trivial/Inline |
| `SNHydrideNumberingChoice::SNHydrideNumberingChoice(SNFixedLocants&)` | 131 | Complex |
| `SNHydrideNumberingChoice::SNHydrideNumberingChoice(SNFixedLocants&)` | 1 | Trivial/Inline |
| `SNHydrideNumberingChoice::SNHydrideNumberingChoice(std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const*)` | 119 | Complex |
| `SNHydrideNumberingChoice::SNHydrideNumberingChoice(std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const*)` | 1 | Trivial/Inline |
| `SNHydrideNumberingChoice::operator<(SNHydrideNumberingChoice const&) const` | 22 | Medium |
| `SNHydrideNumberingChoice::FigureOutIndicatedHydrogens(SNParentHydrideRing const*)` | 1174 | Complex |
| `SNHydrideNumberingChoice::AssignIndicatedHydrogens(SNParentHydrideRing*)` | 1981 | Complex |
| `SNHydrideNumberingChoice::SetLocants(SNParentHydride const*, bool) const` | 2044 | Complex |
| `SNHydrideNumberingChoice::GetFusionAtomLocantAppendage(int const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 42 | Complex |
| `SNHydrideNumberingChoice::SetAtomLocant(int const&, int const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int) const` | 88 | Complex |
| `SNHydrideNumberingChoice::SetBondLocant(int const&, int const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 87 | Complex |
| `SNHydrideNumberingChoice::GetAtomLocant(SNParentHydride const*, int) const` | 121 | Complex |
| `SNHydrideNumberingChoice::GetBondLocant(SNParentHydride const*, int const&) const` | 122 | Complex |
| `SNHydrideNumberingChoice::AddToOrderedAtoms(int)` | 67 | Complex |
| `SNHydrideNumberingChoice::~SNHydrideNumberingChoice()` | 1 | Trivial/Inline |
| `SNHydrideNumberingChoice::~SNHydrideNumberingChoice()` | 5 | Medium |
| `SNHydrideNumberingChoice::~SNHydrideNumberingChoice()` | 39 | Complex |
| `SNHydrideNumberingChoice::SNHydrideNumberingChoice(SNHydrideNumberingChoice const&)` | 114 | Complex |
| `SNHydrideNumberingChoice::operator==(SNHydrideNumberingChoice const&) const` | 15 | Medium |
| `SNHydrideNumberingChoice::SNHydrideNumberingChoice()` | 60 | Complex |
| `SNHydrideNumberingChoice::operator=(SNHydrideNumberingChoice const&)` | 53 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNHydrideNumberingChoice::SetLocants(SNParentHydride const*, bool) const`

- **符号原名**：`__ZNK24SNHydrideNumberingChoice10SetLocantsEPK15SNParentHydrideb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2044 行

```asm
000000000021f430	stp	x28, x27, [sp, #-0x60]!
000000000021f434	stp	x26, x25, [sp, #0x10]
000000000021f438	stp	x24, x23, [sp, #0x20]
000000000021f43c	stp	x22, x21, [sp, #0x30]
000000000021f440	stp	x20, x19, [sp, #0x40]
000000000021f444	stp	x29, x30, [sp, #0x50]
000000000021f448	add	x29, sp, #0x50
000000000021f44c	sub	sp, sp, #0x3b0
000000000021f450	adrp	x8, 1925 ; 0x9a4000
000000000021f454	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000021f458	ldr	x8, [x8]
000000000021f45c	stur	x8, [x29, #-0x68]
000000000021f460	ldrb	w8, [x0, #0x20]
000000000021f464	cmp	w8, #0x0
000000000021f468	ccmp	w2, #0x0, #0x0, ne
000000000021f46c	b.eq	0x220f5c
000000000021f470	mov	x19, x0
000000000021f474	ldp	x8, x9, [x0, #0x8]
000000000021f478	cmp	x8, x9
000000000021f47c	b.eq	0x220f5c
000000000021f480	mov	x20, x1
000000000021f484	ldr	x8, [x1, #0x518]
000000000021f488	str	x8, [sp, #0x28]
000000000021f48c	stp	xzr, xzr, [x29, #-0xe8]
000000000021f490	stur	xzr, [x29, #-0xd8]
000000000021f494	stp	xzr, xzr, [x29, #-0x100]
000000000021f498	stur	xzr, [x29, #-0xf0]
000000000021f49c	str	xzr, [sp, #0x2f0]
000000000021f4a0	str	xzr, [sp, #0x2e8]
000000000021f4a4	str	xzr, [sp, #0x2f8]
000000000021f4a8	adrp	x1, 1782 ; 0x915000
000000000021f4ac	add	x1, x1, #0x4ad ; literal pool for: "a"
000000000021f4b0	add	x0, sp, #0x2d0
000000000021f4b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000021f4b8	ldr	x8, [x20]
000000000021f4bc	ldr	x9, [x8, #0x128]
000000000021f4c0	add	x8, sp, #0x278
000000000021f4c4	mov	x0, x20
000000000021f4c8	mov	x1, x19
000000000021f4cc	blr	x9
000000000021f4d0	add	x8, x19, #0x190
000000000021f4d4	str	x8, [sp, #0x78]
000000000021f4d8	str	x19, [sp, #0x20]
000000000021f4dc	ldr	x8, [x19, #0x1a0]
000000000021f4e0	cbnz	x8, 0x220028
000000000021f4e4	ldr	x8, [x20]
000000000021f4e8	ldr	x8, [x8, #0x180]
000000000021f4ec	mov	x0, x20
000000000021f4f0	blr	x8
000000000021f4f4	ldr	x21, [sp, #0x20]
000000000021f4f8	cmp	w0, #0x1
000000000021f4fc	b.le	0x21f974
000000000021f500	add	x0, sp, #0x220
000000000021f504	mov	w1, #-0x1
000000000021f508	bl	__ZN5ccSetC1Ei
000000000021f50c	sub	x8, x29, #0xc0
000000000021f510	add	x8, x8, #0x8
000000000021f514	stp	xzr, xzr, [x29, #-0xb8]
000000000021f518	stur	x8, [x29, #-0xc0]
000000000021f51c	add	x25, sp, #0x208
000000000021f520	str	x25, [sp, #0x208]
000000000021f524	str	x25, [sp, #0x210]
000000000021f528	str	xzr, [sp, #0x218]
000000000021f52c	ldr	x8, [sp, #0x20]
000000000021f530	ldp	x19, x8, [x8, #0x8]
000000000021f534	cmp	x19, x8
000000000021f538	b.eq	0x21f954
000000000021f53c	mov	w26, #0x0
000000000021f540	add	x8, sp, #0xc8
000000000021f544	add	x9, x8, #0x10
000000000021f548	add	x8, sp, #0x190
000000000021f54c	add	x23, x8, #0x10
000000000021f550	add	x24, x8, #0x28
000000000021f554	add	x8, x8, #0x40
000000000021f558	stp	x8, x9, [sp, #0x68]
000000000021f55c	sxtw	x1, w26
000000000021f560	add	x0, sp, #0x1f0
000000000021f564	mov	w2, #0x27
000000000021f568	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000021f56c	ldr	x8, [x20]
000000000021f570	ldr	x8, [x8, #0x178]
000000000021f574	mov	x0, x20
000000000021f578	blr	x8
000000000021f57c	ldr	x21, [x0]
000000000021f580	ldr	x8, [x20]
000000000021f584	ldr	x8, [x8, #0x178]
000000000021f588	mov	x0, x20
000000000021f58c	blr	x8
000000000021f590	ldr	x8, [x0, #0x8]
000000000021f594	cmp	x21, x8
000000000021f598	b.eq	0x21f934
000000000021f59c	ldr	x8, [sp, #0x210]
000000000021f5a0	cmp	x8, x25
000000000021f5a4	b.eq	0x21f5d0
000000000021f5a8	ldr	x9, [x21, #0x8]
000000000021f5ac	ldr	x10, [x8, #0x10]
000000000021f5b0	cmp	x10, x9
000000000021f5b4	b.eq	0x21f5c8
000000000021f5b8	ldr	x8, [x8, #0x8]
000000000021f5bc	cmp	x8, x25
000000000021f5c0	b.ne	0x21f5ac
000000000021f5c4	b	0x21f5d0
000000000021f5c8	cmp	x8, x25
000000000021f5cc	b.ne	0x21f654
000000000021f5d0	mov	x22, #0x0
000000000021f5d4	ldr	x8, [x20]
000000000021f5d8	ldr	x8, [x8, #0xf0]
000000000021f5dc	mov	x0, x20
000000000021f5e0	mov	w1, #0x1
000000000021f5e4	blr	x8
000000000021f5e8	ldr	w1, [x19, x22, lsl #2]
000000000021f5ec	bl	__ZNK5ccSet5IsMemEi
000000000021f5f0	cbz	w0, 0x21f60c
000000000021f5f4	cmp	x22, #0x2
000000000021f5f8	b.lo	0x21f604
000000000021f5fc	mov	w0, #0x4dc
000000000021f600	bl	__Z16ThrowSNExceptioni
000000000021f604	add	x22, x22, #0x1
000000000021f608	b	0x21f5d4
000000000021f60c	ldr	w8, [x19, w22, uxtw #2]
000000000021f610	str	w8, [sp, #0x1ec]
000000000021f614	ldr	x0, [x21, #0x8]
000000000021f618	ldr	x8, [x0]
000000000021f61c	ldr	x8, [x8, #0x2a8]
000000000021f620	add	x1, sp, #0x1ec
000000000021f624	blr	x8
000000000021f628	mov	x1, x0
000000000021f62c	cmn	w1, #0x1
000000000021f630	b.eq	0x21f654
000000000021f634	ldr	x8, [x21, #0x8]
000000000021f638	ldr	x9, [x8, #0x258]
000000000021f63c	add	x8, x8, #0x260
000000000021f640	cmp	x9, #0x0
000000000021f644	csel	x8, x8, x9, eq
000000000021f648	add	x0, x8, #0x308
000000000021f64c	bl	__ZNK5ccSet5IsMemEi
000000000021f650	cbnz	w0, 0x21f65c
000000000021f654	add	x21, x21, #0x10
000000000021f658	b	0x21f580
000000000021f65c	mov	w0, #0x18
000000000021f660	bl	0x889298 ; symbol stub for: __Znwm
000000000021f664	str	x26, [sp, #0x60]
000000000021f668	ldr	x8, [x21, #0x8]
000000000021f66c	stp	x25, x8, [x0, #0x8]
000000000021f670	ldr	x8, [sp, #0x208]
000000000021f674	str	x8, [x0]
000000000021f678	str	x0, [x8, #0x8]
000000000021f67c	ldr	x8, [sp, #0x218]
000000000021f680	add	x8, x8, #0x1
000000000021f684	str	x0, [sp, #0x208]
000000000021f688	str	x8, [sp, #0x218]
000000000021f68c	ldr	x27, [x21, #0x8]
000000000021f690	ldr	x8, [x27, #0x258]
000000000021f694	add	x22, x27, #0x260
000000000021f698	cmp	x8, #0x0
000000000021f69c	csel	x0, x22, x8, eq
000000000021f6a0	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
000000000021f6a4	ldr	x28, [x0, #0x8]
000000000021f6a8	ldr	x8, [x27, #0x258]
000000000021f6ac	cmp	x8, #0x0
000000000021f6b0	csel	x0, x22, x8, eq
000000000021f6b4	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
000000000021f6b8	ldr	x8, [x0, #0x10]
000000000021f6bc	cmp	x28, x8
000000000021f6c0	b.eq	0x21f8c0
000000000021f6c4	ldr	w1, [x19]
000000000021f6c8	add	x0, sp, #0x220
000000000021f6cc	bl	__ZNK5ccSet5IsMemEi
000000000021f6d0	tbz	w0, #0x0, 0x21f7ac
000000000021f6d4	add	x8, sp, #0x138
000000000021f6d8	mov	x0, x27
000000000021f6dc	mov	x1, x28
000000000021f6e0	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
000000000021f6e4	ldr	w26, [sp, #0x138]
000000000021f6e8	add	x8, sp, #0xc8
000000000021f6ec	mov	x0, x27
000000000021f6f0	mov	x1, x28
000000000021f6f4	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
000000000021f6f8	add	x8, sp, #0x120
000000000021f6fc	add	x1, sp, #0x1f0
000000000021f700	ldr	x0, [sp, #0x70]
000000000021f704	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
000000000021f708	str	w26, [sp, #0x190]
000000000021f70c	add	x8, sp, #0x138
000000000021f710	movi.2d	v0, #0xffffffffffffffff
000000000021f714	stur	d0, [x8, #0x5c]
000000000021f718	ldrsb	w8, [sp, #0x137]
000000000021f71c	tbnz	w8, #0x1f, 0x21f734
000000000021f720	ldr	q0, [sp, #0x120]
000000000021f724	str	q0, [x23]
000000000021f728	ldr	x8, [sp, #0x130]
000000000021f72c	str	x8, [x23, #0x10]
000000000021f730	b	0x21f740
000000000021f734	ldp	x1, x2, [sp, #0x120]
000000000021f738	mov	x0, x23
000000000021f73c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000021f740	movi.2d	v0, #0000000000000000
000000000021f744	stp	q0, q0, [x24, #0x10]
000000000021f748	str	q0, [x24]
000000000021f74c	stur	x19, [x29, #-0xc8]
000000000021f750	sub	x3, x29, #0xc8
000000000021f754	sub	x4, x29, #0xd0
000000000021f758	ldr	x0, [sp, #0x78]
000000000021f75c	mov	x1, x19
000000000021f760	adrp	x2, 1925 ; 0x9a4000
000000000021f764	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000021f768	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000021f76c	add	x2, x0, #0x28
000000000021f770	add	x0, sp, #0x1e8
000000000021f774	add	x1, sp, #0x190
000000000021f778	bl	__ZN26SortLocantsForRingAssemblyclERK8SNLocantS2_
000000000021f77c	mov	x26, x0
000000000021f780	add	x0, sp, #0x190
000000000021f784	bl	__ZN8SNLocantD2Ev
000000000021f788	ldrsb	w8, [sp, #0x137]
000000000021f78c	tbz	w8, #0x1f, 0x21f798
000000000021f790	ldr	x0, [sp, #0x120]
000000000021f794	bl	0x889280 ; symbol stub for: __ZdlPv
000000000021f798	add	x0, sp, #0xc8
000000000021f79c	bl	__ZN8SNLocantD2Ev
000000000021f7a0	add	x0, sp, #0x138
000000000021f7a4	bl	__ZN8SNLocantD2Ev
000000000021f7a8	cbz	w26, 0x21f8b4
000000000021f7ac	add	x8, sp, #0x138
000000000021f7b0	mov	x0, x27
000000000021f7b4	mov	x1, x28
000000000021f7b8	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
000000000021f7bc	ldr	w26, [sp, #0x138]
000000000021f7c0	add	x8, sp, #0xc8
000000000021f7c4	mov	x0, x27
000000000021f7c8	mov	x1, x28
000000000021f7cc	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
000000000021f7d0	add	x8, sp, #0xb0
000000000021f7d4	add	x1, sp, #0x1f0
000000000021f7d8	ldr	x0, [sp, #0x70]
000000000021f7dc	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
000000000021f7e0	str	w26, [sp, #0x190]
000000000021f7e4	add	x8, sp, #0x138
000000000021f7e8	movi.2d	v0, #0xffffffffffffffff
000000000021f7ec	stur	d0, [x8, #0x5c]
000000000021f7f0	ldrsb	w8, [sp, #0xc7]
000000000021f7f4	tbnz	w8, #0x1f, 0x21f80c
000000000021f7f8	ldr	q0, [sp, #0xb0]
000000000021f7fc	str	q0, [x23]
000000000021f800	ldr	x8, [sp, #0xc0]
000000000021f804	str	x8, [x23, #0x10]
000000000021f808	b	0x21f818
000000000021f80c	ldp	x1, x2, [sp, #0xb0]
000000000021f810	mov	x0, x23
000000000021f814	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
; ... (truncated 1794 instructions)
```

### `SNHydrideNumberingChoice::AssignIndicatedHydrogens(SNParentHydrideRing*)`

- **符号原名**：`__ZN24SNHydrideNumberingChoice24AssignIndicatedHydrogensEP19SNParentHydrideRing`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1981 行

```asm
000000000021d53c	stp	x28, x27, [sp, #-0x60]!
000000000021d540	stp	x26, x25, [sp, #0x10]
000000000021d544	stp	x24, x23, [sp, #0x20]
000000000021d548	stp	x22, x21, [sp, #0x30]
000000000021d54c	stp	x20, x19, [sp, #0x40]
000000000021d550	stp	x29, x30, [sp, #0x50]
000000000021d554	add	x29, sp, #0x50
000000000021d558	sub	sp, sp, #0x940
000000000021d55c	cbz	x1, 0x21f018
000000000021d560	mov	x20, x1
000000000021d564	mov	x19, x0
000000000021d568	ldr	x8, [x1]
000000000021d56c	ldr	x8, [x8, #0xe0]
000000000021d570	mov	x0, x1
000000000021d574	blr	x8
000000000021d578	cbz	w0, 0x21f018
000000000021d57c	ldrb	w8, [x19, #0x21]
000000000021d580	cbnz	w8, 0x21f018
000000000021d584	ldr	x8, [x19]
000000000021d588	ldr	x8, [x8, #0x18]
000000000021d58c	mov	x0, x19
000000000021d590	mov	x1, x20
000000000021d594	blr	x8
000000000021d598	ldr	w8, [x20, #0x1c8]
000000000021d59c	cmp	w8, #0x65
000000000021d5a0	b.ne	0x21d5d4
000000000021d5a4	ldr	x8, [x20]
000000000021d5a8	ldr	x2, [x8, #0x1f8]
000000000021d5ac	mov	x0, x20
000000000021d5b0	mov	x1, x19
000000000021d5b4	add	sp, sp, #0x940
000000000021d5b8	ldp	x29, x30, [sp, #0x50]
000000000021d5bc	ldp	x20, x19, [sp, #0x40]
000000000021d5c0	ldp	x22, x21, [sp, #0x30]
000000000021d5c4	ldp	x24, x23, [sp, #0x20]
000000000021d5c8	ldp	x26, x25, [sp, #0x10]
000000000021d5cc	ldp	x28, x27, [sp], #0x60
000000000021d5d0	br	x2
000000000021d5d4	ldr	x8, [x20]
000000000021d5d8	ldr	x8, [x8, #0xe8]
000000000021d5dc	mov	x0, x20
000000000021d5e0	blr	x8
000000000021d5e4	mov	x1, x0
000000000021d5e8	sub	x0, x29, #0xc0
000000000021d5ec	bl	__ZN5ccSetC1ERKS_
000000000021d5f0	ldr	x21, [x20, #0x518]
000000000021d5f4	add	x8, sp, #0x878
000000000021d5f8	mov	x0, x20
000000000021d5fc	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
000000000021d600	sub	x0, x29, #0xc0
000000000021d604	mov	w1, #-0x1
000000000021d608	bl	__ZNK5ccSet7NextMemEi
000000000021d60c	add	x9, x20, #0x3b8
000000000021d610	add	x23, x19, #0x160
000000000021d614	add	x8, x19, #0x148
000000000021d618	stp	x8, x9, [sp, #0x60]
000000000021d61c	add	x9, x19, #0x130
000000000021d620	add	x10, x19, #0x178
000000000021d624	add	x8, sp, #0x3d0
000000000021d628	add	x8, x8, #0x10
000000000021d62c	str	x8, [sp, #0x48]
000000000021d630	add	x8, sp, #0x3b8
000000000021d634	add	x8, x8, #0x10
000000000021d638	stp	x10, x8, [sp, #0x38]
000000000021d63c	add	x8, sp, #0x190
000000000021d640	add	x10, x8, #0x10
000000000021d644	add	x8, sp, #0x1e8
000000000021d648	add	x8, x8, #0x10
000000000021d64c	stp	x10, x8, [sp, #0x20]
000000000021d650	add	x8, x19, #0x28
000000000021d654	stp	x8, x9, [sp, #0x78]
000000000021d658	add	x8, x19, #0x80
000000000021d65c	str	x8, [sp, #0x58]
000000000021d660	add	x8, x19, #0xd8
000000000021d664	str	x8, [sp, #0x30]
000000000021d668	str	x23, [sp, #0x70]
000000000021d66c	str	w0, [sp, #0x874]
000000000021d670	cmn	w0, #0x1
000000000021d674	b.eq	0x21f000
000000000021d678	mov	x0, x21
000000000021d67c	mov	w1, #0x0
000000000021d680	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000021d684	ldr	w1, [sp, #0x874]
000000000021d688	add	x8, sp, #0x818
000000000021d68c	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000021d690	mov	x0, x21
000000000021d694	mov	w1, #0x0
000000000021d698	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000021d69c	ldr	w1, [sp, #0x874]
000000000021d6a0	add	x8, sp, #0x7c0
000000000021d6a4	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
000000000021d6a8	add	x8, sp, #0x768
000000000021d6ac	add	x0, sp, #0x818
000000000021d6b0	ldr	x1, [sp, #0x68]
000000000021d6b4	bl	__ZNK5ccSetanERKS_
000000000021d6b8	add	x0, sp, #0x710
000000000021d6bc	add	x1, sp, #0x818
000000000021d6c0	bl	__ZN5ccSetC1ERKS_
000000000021d6c4	ldr	x8, [x20]
000000000021d6c8	ldr	x9, [x8, #0x118]
000000000021d6cc	add	x8, sp, #0x6b8
000000000021d6d0	mov	x0, x20
000000000021d6d4	mov	x1, x19
000000000021d6d8	blr	x9
000000000021d6dc	add	x8, sp, #0x660
000000000021d6e0	add	x1, sp, #0x6b8
000000000021d6e4	mov	x0, x21
000000000021d6e8	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
000000000021d6ec	add	x8, sp, #0x608
000000000021d6f0	add	x0, sp, #0x7c0
000000000021d6f4	add	x1, sp, #0x660
000000000021d6f8	bl	__ZNK5ccSetmiERKS_
000000000021d6fc	ldr	x8, [x20, #0x528]
000000000021d700	cbz	x8, 0x21d718
000000000021d704	ldr	w8, [x8, #0x218]
000000000021d708	cmp	w8, #0x12
000000000021d70c	ccmp	w8, #0x1, #0x4, ne
000000000021d710	cset	w22, eq
000000000021d714	b	0x21d71c
000000000021d718	mov	w22, #0x0
000000000021d71c	add	x0, sp, #0x608
000000000021d720	mov	w1, #-0x1
000000000021d724	bl	__ZNK5ccSet7NextMemEi
000000000021d728	mov	x27, x0
000000000021d72c	mov	w26, #0x0
000000000021d730	cmn	w27, #0x1
000000000021d734	b.eq	0x21d76c
000000000021d738	ldr	x8, [x21]
000000000021d73c	ldr	x8, [x8, #0x1a8]
000000000021d740	mov	x0, x21
000000000021d744	mov	x1, x27
000000000021d748	blr	x8
000000000021d74c	ldr	w8, [x0, #0x1c]
000000000021d750	cmp	w8, #0x2
000000000021d754	cinc	w26, w26, eq
000000000021d758	add	x0, sp, #0x608
000000000021d75c	mov	x1, x27
000000000021d760	bl	__ZNK5ccSet7NextMemEi
000000000021d764	mov	x27, x0
000000000021d768	b	0x21d730
000000000021d76c	mov	w8, #-0x1
000000000021d770	str	w8, [sp, #0x604]
000000000021d774	str	w8, [sp, #0x600]
000000000021d778	add	x0, sp, #0x5a8
000000000021d77c	mov	w1, #-0x1
000000000021d780	bl	__ZN5ccSetC1Ei
000000000021d784	ldr	w8, [x20, #0x1c8]
000000000021d788	cmp	w8, #0x69
000000000021d78c	b.eq	0x21d798
000000000021d790	cmp	w8, #0x66
000000000021d794	b.ne	0x21d880
000000000021d798	ldr	x0, [x20, #0x520]
000000000021d79c	cbz	x0, 0x21d7e0
000000000021d7a0	ldr	x8, [x0]
000000000021d7a4	ldr	x8, [x8, #0xc8]
000000000021d7a8	blr	x8
000000000021d7ac	cbz	w0, 0x21d7e0
000000000021d7b0	ldr	x0, [x20, #0x520]
000000000021d7b4	ldr	x8, [x0]
000000000021d7b8	ldr	x8, [x8, #0x10]
000000000021d7bc	blr	x8
000000000021d7c0	tbnz	w0, #0x0, 0x21d7e0
000000000021d7c4	ldr	x0, [x20, #0x520]
000000000021d7c8	ldr	x8, [x0]
000000000021d7cc	ldr	x8, [x8, #0x210]
000000000021d7d0	blr	x8
000000000021d7d4	ldr	w8, [x0, #0x50]
000000000021d7d8	cmn	w8, #0x1
000000000021d7dc	b.eq	0x21efb0
000000000021d7e0	ldr	x8, [x20]
000000000021d7e4	ldr	x8, [x8, #0x140]
000000000021d7e8	mov	x0, x20
000000000021d7ec	mov	x1, x19
000000000021d7f0	blr	x8
000000000021d7f4	mov	x1, x0
000000000021d7f8	cbz	x1, 0x21d8e4
000000000021d7fc	add	x0, sp, #0x5a8
000000000021d800	bl	__ZN5ccSetaSERKS_
000000000021d804	ldr	w8, [x20, #0x1c8]
000000000021d808	cmp	w8, #0x66
000000000021d80c	b.ne	0x21d840
000000000021d810	mov	x0, x21
000000000021d814	mov	w1, #0x0
000000000021d818	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000021d81c	ldr	w1, [sp, #0x874]
000000000021d820	add	x8, sp, #0x550
000000000021d824	mov	w2, #0x4
000000000021d828	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
000000000021d82c	add	x0, sp, #0x5a8
000000000021d830	add	x1, sp, #0x550
000000000021d834	bl	__ZN5ccSetaNERKS_
000000000021d838	add	x0, sp, #0x550
000000000021d83c	bl	__ZN5ccSetD1Ev
000000000021d840	add	x8, sp, #0x550
000000000021d844	add	x0, sp, #0x710
000000000021d848	add	x1, sp, #0x6b8
000000000021d84c	bl	__ZNK5ccSetmiERKS_
000000000021d850	cbz	w22, 0x21d8f4
000000000021d854	add	x8, sp, #0x874
000000000021d858	str	x8, [sp, #0x4f8]
000000000021d85c	add	x1, sp, #0x874
000000000021d860	add	x3, sp, #0x4f8
000000000021d864	add	x4, sp, #0x4a0
000000000021d868	mov	x0, x23
000000000021d86c	adrp	x2, 1927 ; 0x9a4000
000000000021d870	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000021d874	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000021d878	add	x4, x0, #0x28
000000000021d87c	b	0x21d8f8
000000000021d880	mov	x0, x21
000000000021d884	mov	w1, #0x0
000000000021d888	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000021d88c	add	x8, sp, #0x550
000000000021d890	add	x1, sp, #0x608
000000000021d894	mov	w2, #0x2
000000000021d898	mov	w3, #0x1
000000000021d89c	bl	__ZNK10ccRingInfo13GetBondsRingsERK5ccSetNS_16FindRingBondTypeENS_8RingTypeE
000000000021d8a0	add	x0, sp, #0x5a8
000000000021d8a4	add	x1, sp, #0x550
000000000021d8a8	bl	__ZN5ccSetaSERKS_
000000000021d8ac	add	x0, sp, #0x550
000000000021d8b0	bl	__ZN5ccSetD1Ev
000000000021d8b4	cbz	w22, 0x21d9fc
000000000021d8b8	add	x8, sp, #0x874
000000000021d8bc	str	x8, [sp, #0x550]
000000000021d8c0	add	x1, sp, #0x874
000000000021d8c4	add	x3, sp, #0x550
000000000021d8c8	add	x4, sp, #0x4f8
000000000021d8cc	mov	x0, x23
000000000021d8d0	adrp	x2, 1927 ; 0x9a4000
000000000021d8d4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000021d8d8	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000021d8dc	add	x4, x0, #0x28
000000000021d8e0	b	0x21da00
000000000021d8e4	adrp	x0, 1792 ; 0x91d000
000000000021d8e8	add	x0, x0, #0x45e ; literal pool for: "Cannot find base ring subset for a bridged FRS!"
000000000021d8ec	bl	__Z16ThrowSNExceptionPKc
000000000021d8f0	b	0x21db1c
000000000021d8f4	mov	x4, #0x0
000000000021d8f8	ldr	x8, [x20]
000000000021d8fc	ldr	x8, [x8, #0x1e8]
000000000021d900	add	x1, sp, #0x5a8
000000000021d904	add	x2, sp, #0x608
000000000021d908	add	x3, sp, #0x550
000000000021d90c	mov	x0, x20
000000000021d910	blr	x8
000000000021d914	str	w0, [sp, #0x604]
000000000021d918	add	x0, sp, #0x550
000000000021d91c	bl	__ZN5ccSetD1Ev
000000000021d920	add	x8, sp, #0x874
; ... (truncated 1731 instructions)
```

### `SNHydrideNumberingChoice::FigureOutIndicatedHydrogens(SNParentHydrideRing const*)`

- **符号原名**：`__ZN24SNHydrideNumberingChoice27FigureOutIndicatedHydrogensEPK19SNParentHydrideRing`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1174 行

```asm
000000000021c2e4	stp	x28, x27, [sp, #-0x60]!
000000000021c2e8	stp	x26, x25, [sp, #0x10]
000000000021c2ec	stp	x24, x23, [sp, #0x20]
000000000021c2f0	stp	x22, x21, [sp, #0x30]
000000000021c2f4	stp	x20, x19, [sp, #0x40]
000000000021c2f8	stp	x29, x30, [sp, #0x50]
000000000021c2fc	add	x29, sp, #0x50
000000000021c300	sub	sp, sp, #0x680
000000000021c304	str	x0, [sp, #0x10]
000000000021c308	cbz	x1, 0x21d2e8
000000000021c30c	mov	x19, x1
000000000021c310	ldr	x8, [x1]
000000000021c314	ldr	x8, [x8, #0xe0]
000000000021c318	mov	x0, x1
000000000021c31c	blr	x8
000000000021c320	cbz	w0, 0x21d2e8
000000000021c324	ldr	w8, [x19, #0x1c8]
000000000021c328	cmp	w8, #0x65
000000000021c32c	b.ne	0x21c344
000000000021c330	ldr	x8, [x19]
000000000021c334	ldr	x8, [x8, #0x1e0]
000000000021c338	mov	x0, x19
000000000021c33c	blr	x8
000000000021c340	cbz	w0, 0x21d2e8
000000000021c344	add	x23, x19, #0x360
000000000021c348	sub	x0, x29, #0xb0
000000000021c34c	mov	x1, x23
000000000021c350	bl	__ZN5ccSetC1ERKS_
000000000021c354	ldr	x8, [x19]
000000000021c358	ldr	x8, [x8, #0xe8]
000000000021c35c	mov	x0, x19
000000000021c360	blr	x8
000000000021c364	mov	x1, x0
000000000021c368	add	x0, sp, #0x5c8
000000000021c36c	bl	__ZN5ccSetC1ERKS_
000000000021c370	ldr	x21, [x19, #0x518]
000000000021c374	mov	x0, x21
000000000021c378	mov	w1, #0x0
000000000021c37c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000021c380	str	x0, [sp, #0x18]
000000000021c384	add	x8, sp, #0x570
000000000021c388	mov	x0, x19
000000000021c38c	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
000000000021c390	ldr	x8, [x19]
000000000021c394	ldr	x9, [x8, #0x118]
000000000021c398	add	x8, sp, #0x518
000000000021c39c	mov	x0, x19
000000000021c3a0	ldr	x1, [sp, #0x10]
000000000021c3a4	blr	x9
000000000021c3a8	add	x8, sp, #0x4c0
000000000021c3ac	add	x1, sp, #0x518
000000000021c3b0	mov	x0, x21
000000000021c3b4	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
000000000021c3b8	ldr	x8, [sp, #0x18]
000000000021c3bc	add	x1, x8, #0x4c0
000000000021c3c0	add	x8, sp, #0x468
000000000021c3c4	mov	x0, x23
000000000021c3c8	bl	__ZNK5ccSetmiERKS_
000000000021c3cc	add	x0, sp, #0x410
000000000021c3d0	mov	w1, #-0x1
000000000021c3d4	bl	__ZN5ccSetC1Ei
000000000021c3d8	ldr	x8, [x19, #0x528]
000000000021c3dc	cbz	x8, 0x21c428
000000000021c3e0	ldr	w9, [x8, #0x218]
000000000021c3e4	cmp	w9, #0x12
000000000021c3e8	b.eq	0x21c3f4
000000000021c3ec	cmp	w9, #0x1
000000000021c3f0	b.ne	0x21c428
000000000021c3f4	ldr	x20, [x8, #0x238]
000000000021c3f8	ldr	x9, [x8, #0x240]
000000000021c3fc	cmp	x20, x9
000000000021c400	b.eq	0x21c428
000000000021c404	ldr	w1, [x20, #0x8]
000000000021c408	cmn	w1, #0x1
000000000021c40c	b.eq	0x21c420
000000000021c410	add	x0, sp, #0x410
000000000021c414	mov	w2, #0x1
000000000021c418	bl	__ZN5ccSet6SetMemEib
000000000021c41c	ldr	x8, [x19, #0x528]
000000000021c420	add	x20, x20, #0x68
000000000021c424	b	0x21c3f8
000000000021c428	add	x0, sp, #0x5c8
000000000021c42c	mov	w1, #-0x1
000000000021c430	bl	__ZNK5ccSet7NextMemEi
000000000021c434	add	x10, x19, #0x3b8
000000000021c438	ldr	x8, [sp, #0x10]
000000000021c43c	add	x24, x8, #0x130
000000000021c440	add	x9, x8, #0x148
000000000021c444	stp	x9, x10, [sp]
000000000021c448	add	x9, x8, #0x178
000000000021c44c	add	x8, x8, #0x160
000000000021c450	stp	x8, x9, [sp, #0x20]
000000000021c454	mov	w22, #0x1
000000000021c458	adrp	x28, 1928 ; 0x9a4000
000000000021c45c	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000021c460	mov	x27, #0x100
000000000021c464	movk	x27, #0x1, lsl #16
000000000021c468	movk	x27, #0x4, lsl #32
000000000021c46c	movk	x27, #0x10, lsl #48
000000000021c470	str	w0, [sp, #0x40c]
000000000021c474	cmn	w0, #0x1
000000000021c478	b.eq	0x21d2b0
000000000021c47c	ldr	x8, [x19]
000000000021c480	ldr	x8, [x8, #0x170]
000000000021c484	add	x1, sp, #0x40c
000000000021c488	mov	x0, x19
000000000021c48c	blr	x8
000000000021c490	tbz	w0, #0x0, 0x21d23c
000000000021c494	ldr	w1, [sp, #0x40c]
000000000021c498	add	x8, sp, #0x3b0
000000000021c49c	ldr	x0, [sp, #0x18]
000000000021c4a0	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000021c4a4	add	x8, sp, #0x358
000000000021c4a8	add	x0, sp, #0x3b0
000000000021c4ac	add	x1, sp, #0x518
000000000021c4b0	bl	__ZNK5ccSetmiERKS_
000000000021c4b4	ldr	w1, [sp, #0x40c]
000000000021c4b8	add	x8, sp, #0x2a8
000000000021c4bc	ldr	x0, [sp, #0x18]
000000000021c4c0	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
000000000021c4c4	add	x8, sp, #0x300
000000000021c4c8	add	x0, sp, #0x2a8
000000000021c4cc	add	x1, sp, #0x4c0
000000000021c4d0	bl	__ZNK5ccSetmiERKS_
000000000021c4d4	add	x0, sp, #0x2a8
000000000021c4d8	bl	__ZN5ccSetD1Ev
000000000021c4dc	add	x8, sp, #0x2a8
000000000021c4e0	add	x0, sp, #0x3b0
000000000021c4e4	ldr	x1, [sp, #0x8]
000000000021c4e8	bl	__ZNK5ccSetanERKS_
000000000021c4ec	add	x0, sp, #0x250
000000000021c4f0	mov	w1, #-0x1
000000000021c4f4	bl	__ZN5ccSetC1Ei
000000000021c4f8	add	x0, sp, #0x300
000000000021c4fc	mov	w1, #-0x1
000000000021c500	bl	__ZNK5ccSet7NextMemEi
000000000021c504	mov	x1, x0
000000000021c508	mov	w26, #0x0
000000000021c50c	str	w1, [sp, #0x24c]
000000000021c510	cmn	w1, #0x1
000000000021c514	b.eq	0x21c548
000000000021c518	ldr	x8, [x21]
000000000021c51c	ldr	x8, [x8, #0x1a8]
000000000021c520	mov	x0, x21
000000000021c524	blr	x8
000000000021c528	ldr	w8, [x0, #0x1c]
000000000021c52c	cmp	w8, #0x2
000000000021c530	cinc	w26, w26, eq
000000000021c534	ldr	w1, [sp, #0x24c]
000000000021c538	add	x0, sp, #0x300
000000000021c53c	bl	__ZNK5ccSet7NextMemEi
000000000021c540	mov	x1, x0
000000000021c544	b	0x21c50c
000000000021c548	add	x0, sp, #0x358
000000000021c54c	bl	__ZNK5ccSet7NextMemEi
000000000021c550	mov	x1, x0
000000000021c554	str	w1, [sp, #0x24c]
000000000021c558	cmn	w1, #0x1
000000000021c55c	b.eq	0x21c968
000000000021c560	ldr	x8, [x21]
000000000021c564	ldr	x8, [x8, #0x198]
000000000021c568	mov	x0, x21
000000000021c56c	blr	x8
000000000021c570	ldr	w8, [x0, #0x14]
000000000021c574	str	w8, [sp, #0x248]
000000000021c578	ldr	w1, [sp, #0x24c]
000000000021c57c	ldr	x8, [x21]
000000000021c580	ldr	x8, [x8, #0x198]
000000000021c584	mov	x0, x21
000000000021c588	blr	x8
000000000021c58c	ldr	w23, [x0, #0x30]
000000000021c590	add	x1, sp, #0x24c
000000000021c594	mov	x0, x21
000000000021c598	bl	__Z9ccValenceRK10ccMoleculeRKi
000000000021c59c	mov	x25, x0
000000000021c5a0	cmp	w0, #0x2
000000000021c5a4	b.gt	0x21c628
000000000021c5a8	ldr	x8, [x19]
000000000021c5ac	ldr	x8, [x8, #0x1e0]
000000000021c5b0	mov	x0, x19
000000000021c5b4	blr	x8
000000000021c5b8	ldr	w8, [sp, #0x248]
000000000021c5bc	cmp	w8, #0x7
000000000021c5c0	cset	w8, eq
000000000021c5c4	and	w8, w0, w8
000000000021c5c8	cmp	w8, #0x1
000000000021c5cc	ccmp	w23, #0x0, #0x4, eq
000000000021c5d0	b.eq	0x21c954
000000000021c5d4	mov	x0, x21
000000000021c5d8	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000021c5dc	ldrsw	x8, [sp, #0x24c]
000000000021c5e0	ldr	x9, [x0, #0x60]
000000000021c5e4	ldrb	w8, [x9, x8]
000000000021c5e8	and	w9, w8, #0xf
000000000021c5ec	cmn	w9, w8, lsr #4
000000000021c5f0	b.ne	0x21c954
000000000021c5f4	add	x8, sp, #0x40c
000000000021c5f8	str	x8, [sp, #0x1e8]
000000000021c5fc	add	x1, sp, #0x40c
000000000021c600	add	x3, sp, #0x1e8
000000000021c604	add	x4, sp, #0x190
000000000021c608	mov	x0, x24
000000000021c60c	mov	x2, x28
000000000021c610	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000021c614	add	x0, x0, #0x28
000000000021c618	ldr	w1, [sp, #0x24c]
000000000021c61c	mov	w2, #0x1
000000000021c620	bl	__ZN5ccSet6SetMemEib
000000000021c624	b	0x21c954
000000000021c628	add	x8, sp, #0x1e8
000000000021c62c	add	x1, sp, #0x24c
000000000021c630	mov	x0, x21
000000000021c634	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000021c638	add	x8, sp, #0x190
000000000021c63c	add	x0, sp, #0x1e8
000000000021c640	add	x1, sp, #0x3b0
000000000021c644	bl	__ZNK5ccSetmiERKS_
000000000021c648	ldr	w8, [sp, #0x248]
000000000021c64c	sub	w8, w8, w23
000000000021c650	str	w8, [sp, #0x138]
000000000021c654	add	x0, sp, #0x138
000000000021c658	bl	__Z34GetHeteroatomStandardBondingNumberRKi
000000000021c65c	cmp	w0, w25
000000000021c660	b.ge	0x21c770
000000000021c664	bl	__Z11csGetPTablev
000000000021c668	ldr	w8, [sp, #0x248]
000000000021c66c	cmp	w8, #0x34
000000000021c670	b.hi	0x21c680
000000000021c674	lsl	x9, x22, x8
000000000021c678	tst	x9, x27
000000000021c67c	b.ne	0x21c6b0
000000000021c680	cmp	w8, #0x54
000000000021c684	b.eq	0x21c6b0
000000000021c688	bl	__Z11csGetPTablev
000000000021c68c	ldr	w8, [sp, #0x248]
000000000021c690	cmp	w8, #0x33
000000000021c694	b.hi	0x21c770
000000000021c698	lsl	x8, x22, x8
000000000021c69c	mov	x9, #0x8000
000000000021c6a0	movk	x9, #0x2, lsl #32
000000000021c6a4	movk	x9, #0x8, lsl #48
000000000021c6a8	tst	x8, x9
000000000021c6ac	b.eq	0x21c770
000000000021c6b0	add	x0, sp, #0x190
000000000021c6b4	mov	w1, #-0x1
000000000021c6b8	bl	__ZNK5ccSet7NextMemEi
000000000021c6bc	mov	w20, #0x0
000000000021c6c0	str	w0, [sp, #0x244]
000000000021c6c4	cmn	w0, #0x1
000000000021c6c8	b.eq	0x21c750
; ... (truncated 924 instructions)
```

### `SNHydrideNumberingChoice::SNHydrideNumberingChoice(SNFixedLocants&)`

- **符号原名**：`__ZN24SNHydrideNumberingChoiceC2ER14SNFixedLocants`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
000000000021be9c	sub	sp, sp, #0xa0
000000000021bea0	stp	x28, x27, [sp, #0x40]
000000000021bea4	stp	x26, x25, [sp, #0x50]
000000000021bea8	stp	x24, x23, [sp, #0x60]
000000000021beac	stp	x22, x21, [sp, #0x70]
000000000021beb0	stp	x20, x19, [sp, #0x80]
000000000021beb4	stp	x29, x30, [sp, #0x90]
000000000021beb8	add	x29, sp, #0x90
000000000021bebc	mov	x25, x1
000000000021bec0	mov	x19, x0
000000000021bec4	adrp	x8, 1959 ; 0x9c2000
000000000021bec8	add	x8, x8, #0xb80
000000000021becc	str	x8, [x0]
000000000021bed0	mov	x20, x0
000000000021bed4	str	xzr, [x20, #0x8]!
000000000021bed8	add	x21, x0, #0x28
000000000021bedc	stp	xzr, xzr, [x0, #0x10]
000000000021bee0	strh	wzr, [x0, #0x20]
000000000021bee4	mov	x0, x21
000000000021bee8	mov	w1, #-0x1
000000000021beec	bl	__ZN5ccSetC1Ei
000000000021bef0	add	x0, x19, #0x80
000000000021bef4	mov	w1, #-0x1
000000000021bef8	str	x21, [sp, #0x38]
000000000021befc	bl	__ZN5ccSetC1Ei
000000000021bf00	str	x0, [sp, #0x30]
000000000021bf04	add	x0, x19, #0xd8
000000000021bf08	str	x0, [sp, #0x28]
000000000021bf0c	mov	w1, #-0x1
000000000021bf10	bl	__ZN5ccSetC1Ei
000000000021bf14	add	x9, x19, #0x130
000000000021bf18	add	x8, x19, #0x138
000000000021bf1c	stp	x8, xzr, [x19, #0x130]
000000000021bf20	stp	x8, x9, [sp, #0x18]
000000000021bf24	add	x9, x19, #0x148
000000000021bf28	add	x28, x19, #0x150
000000000021bf2c	stp	xzr, xzr, [x19, #0x150]
000000000021bf30	stp	xzr, x28, [x19, #0x140]
000000000021bf34	add	x8, x19, #0x160
000000000021bf38	stp	x8, x9, [sp, #0x8]
000000000021bf3c	add	x21, x19, #0x168
000000000021bf40	stp	x21, xzr, [x19, #0x160]
000000000021bf44	add	x8, x19, #0x178
000000000021bf48	str	x8, [sp]
000000000021bf4c	add	x22, x19, #0x180
000000000021bf50	stp	xzr, xzr, [x19, #0x180]
000000000021bf54	stp	xzr, x22, [x19, #0x170]
000000000021bf58	add	x24, x19, #0x190
000000000021bf5c	add	x23, x19, #0x198
000000000021bf60	stp	x23, xzr, [x19, #0x190]
000000000021bf64	add	x26, x19, #0x1a8
000000000021bf68	add	x27, x19, #0x1b0
000000000021bf6c	stp	xzr, xzr, [x19, #0x1b0]
000000000021bf70	stp	xzr, x27, [x19, #0x1a0]
000000000021bf74	ldr	x8, [x25]
000000000021bf78	ldr	x8, [x8, #0x18]
000000000021bf7c	mov	x0, x25
000000000021bf80	blr	x8
000000000021bf84	cmp	x20, x0
000000000021bf88	b.eq	0x21bfa0
000000000021bf8c	ldp	x1, x2, [x0]
000000000021bf90	sub	x8, x2, x1
000000000021bf94	asr	x3, x8, #2
000000000021bf98	mov	x0, x20
000000000021bf9c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000021bfa0	ldr	x8, [x25]
000000000021bfa4	ldr	x8, [x8, #0x20]
000000000021bfa8	mov	x0, x25
000000000021bfac	blr	x8
000000000021bfb0	mov	x2, x0
000000000021bfb4	cmp	x24, x0
000000000021bfb8	b.eq	0x21bfc8
000000000021bfbc	ldr	x1, [x2], #0x8
000000000021bfc0	mov	x0, x24
000000000021bfc4	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
000000000021bfc8	ldr	x8, [x25]
000000000021bfcc	ldr	x8, [x8, #0x28]
000000000021bfd0	mov	x0, x25
000000000021bfd4	blr	x8
000000000021bfd8	mov	x2, x0
000000000021bfdc	cmp	x26, x0
000000000021bfe0	b.eq	0x21bff0
000000000021bfe4	ldr	x1, [x2], #0x8
000000000021bfe8	mov	x0, x26
000000000021bfec	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
000000000021bff0	mov	x0, x19
000000000021bff4	ldp	x29, x30, [sp, #0x90]
000000000021bff8	ldp	x20, x19, [sp, #0x80]
000000000021bffc	ldp	x22, x21, [sp, #0x70]
000000000021c000	ldp	x24, x23, [sp, #0x60]
000000000021c004	ldp	x26, x25, [sp, #0x50]
000000000021c008	ldp	x28, x27, [sp, #0x40]
000000000021c00c	add	sp, sp, #0xa0
000000000021c010	ret
000000000021c014	mov	x25, x0
000000000021c018	b	0x21c080
000000000021c01c	mov	x25, x0
000000000021c020	b	0x21c088
000000000021c024	mov	x25, x0
000000000021c028	b	0x21c090
000000000021c02c	mov	x25, x0
000000000021c030	ldr	x1, [x27]
000000000021c034	mov	x0, x26
000000000021c038	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c03c	ldr	x1, [x23]
000000000021c040	mov	x0, x24
000000000021c044	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c048	ldr	x1, [x22]
000000000021c04c	ldr	x0, [sp]
000000000021c050	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c054	ldr	x1, [x21]
000000000021c058	ldr	x0, [sp, #0x8]
000000000021c05c	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c060	ldr	x1, [x28]
000000000021c064	ldr	x0, [sp, #0x10]
000000000021c068	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c06c	ldp	x8, x0, [sp, #0x18]
000000000021c070	ldr	x1, [x8]
000000000021c074	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c078	ldr	x0, [sp, #0x28]
000000000021c07c	bl	__ZN5ccSetD1Ev
000000000021c080	ldr	x0, [sp, #0x30]
000000000021c084	bl	__ZN5ccSetD1Ev
000000000021c088	ldr	x0, [sp, #0x38]
000000000021c08c	bl	__ZN5ccSetD1Ev
000000000021c090	ldr	x0, [x20]
000000000021c094	cbz	x0, 0x21c0a0
000000000021c098	str	x0, [x19, #0x10]
000000000021c09c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000021c0a0	mov	x0, x25
000000000021c0a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNHydrideNumberingChoice::GetBondLocant(SNParentHydride const*, int const&) const`

- **符号原名**：`__ZNK24SNHydrideNumberingChoice13GetBondLocantEPK15SNParentHydrideRKi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
0000000000221968	sub	sp, sp, #0x50
000000000022196c	stp	x22, x21, [sp, #0x20]
0000000000221970	stp	x20, x19, [sp, #0x30]
0000000000221974	stp	x29, x30, [sp, #0x40]
0000000000221978	add	x29, sp, #0x40
000000000022197c	mov	x20, x2
0000000000221980	mov	x21, x0
0000000000221984	mov	x19, x8
0000000000221988	ldr	x8, [x0]
000000000022198c	ldr	x8, [x8, #0x20]
0000000000221990	mov	w2, #0x0
0000000000221994	blr	x8
0000000000221998	ldr	x9, [x21, #0x1b0]
000000000022199c	cbz	x9, 0x2219dc
00000000002219a0	add	x10, x21, #0x1b0
00000000002219a4	ldr	w8, [x20]
00000000002219a8	mov	x21, x10
00000000002219ac	ldr	w11, [x9, #0x20]
00000000002219b0	add	x12, x9, #0x8
00000000002219b4	cmp	w11, w8
00000000002219b8	csel	x11, x12, x9, lt
00000000002219bc	csel	x21, x21, x9, lt
00000000002219c0	ldr	x9, [x11]
00000000002219c4	cbnz	x9, 0x2219ac
00000000002219c8	cmp	x21, x10
00000000002219cc	b.eq	0x2219dc
00000000002219d0	ldr	w9, [x21, #0x20]
00000000002219d4	cmp	w8, w9
00000000002219d8	b.ge	0x221a58
00000000002219dc	adrp	x1, 1780 ; 0x915000
00000000002219e0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000002219e4	add	x0, sp, #0x8
00000000002219e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002219ec	movi.2d	v0, #0xffffffffffffffff
00000000002219f0	str	d0, [x19]
00000000002219f4	mov	w8, #-0x1
00000000002219f8	str	w8, [x19, #0x8]
00000000002219fc	add	x0, x19, #0x10
0000000000221a00	ldrsb	w8, [sp, #0x1f]
0000000000221a04	tbnz	w8, #0x1f, 0x221a2c
0000000000221a08	ldur	q0, [sp, #0x8]
0000000000221a0c	str	q0, [x0]
0000000000221a10	ldr	x8, [sp, #0x18]
0000000000221a14	str	x8, [x0, #0x10]
0000000000221a18	movi.2d	v0, #0000000000000000
0000000000221a1c	stur	q0, [x19, #0x28]
0000000000221a20	stur	q0, [x19, #0x38]
0000000000221a24	stur	q0, [x19, #0x48]
0000000000221a28	b	0x221af4
0000000000221a2c	ldp	x1, x2, [sp, #0x8]
0000000000221a30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000221a34	ldrsb	w8, [sp, #0x1f]
0000000000221a38	movi.2d	v0, #0000000000000000
0000000000221a3c	stur	q0, [x19, #0x28]
0000000000221a40	stur	q0, [x19, #0x38]
0000000000221a44	stur	q0, [x19, #0x48]
0000000000221a48	tbz	w8, #0x1f, 0x221af4
0000000000221a4c	ldr	x0, [sp, #0x8]
0000000000221a50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000221a54	b	0x221af4
0000000000221a58	ldr	x8, [x21, #0x28]
0000000000221a5c	ldr	w9, [x21, #0x30]
0000000000221a60	str	w9, [x19, #0x8]
0000000000221a64	str	x8, [x19]
0000000000221a68	add	x20, x19, #0x10
0000000000221a6c	ldrsb	w8, [x21, #0x4f]
0000000000221a70	tbnz	w8, #0x1f, 0x221a8c
0000000000221a74	add	x8, x21, #0x38
0000000000221a78	ldr	q0, [x8]
0000000000221a7c	ldr	x8, [x8, #0x10]
0000000000221a80	str	x8, [x20, #0x10]
0000000000221a84	str	q0, [x20]
0000000000221a88	b	0x221a98
0000000000221a8c	ldp	x1, x2, [x21, #0x38]
0000000000221a90	mov	x0, x20
0000000000221a94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000221a98	add	x22, x19, #0x28
0000000000221a9c	ldrsb	w8, [x21, #0x67]
0000000000221aa0	tbnz	w8, #0x1f, 0x221abc
0000000000221aa4	add	x8, x21, #0x50
0000000000221aa8	ldr	q0, [x8]
0000000000221aac	ldr	x8, [x8, #0x10]
0000000000221ab0	str	x8, [x22, #0x10]
0000000000221ab4	str	q0, [x22]
0000000000221ab8	b	0x221ac8
0000000000221abc	ldp	x1, x2, [x21, #0x50]
0000000000221ac0	mov	x0, x22
0000000000221ac4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000221ac8	add	x0, x19, #0x40
0000000000221acc	ldrsb	w8, [x21, #0x7f]
0000000000221ad0	tbnz	w8, #0x1f, 0x221aec
0000000000221ad4	add	x8, x21, #0x68
0000000000221ad8	ldr	q0, [x8]
0000000000221adc	ldr	x8, [x8, #0x10]
0000000000221ae0	str	x8, [x0, #0x10]
0000000000221ae4	str	q0, [x0]
0000000000221ae8	b	0x221af4
0000000000221aec	ldp	x1, x2, [x21, #0x68]
0000000000221af0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000221af4	ldp	x29, x30, [sp, #0x40]
0000000000221af8	ldp	x20, x19, [sp, #0x30]
0000000000221afc	ldp	x22, x21, [sp, #0x20]
0000000000221b00	add	sp, sp, #0x50
0000000000221b04	ret
0000000000221b08	mov	x21, x0
0000000000221b0c	ldrsb	w8, [x19, #0x3f]
0000000000221b10	tbz	w8, #0x1f, 0x221b24
0000000000221b14	ldr	x0, [x22]
0000000000221b18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000221b1c	b	0x221b24
0000000000221b20	mov	x21, x0
0000000000221b24	ldrsb	w8, [x19, #0x27]
0000000000221b28	tbz	w8, #0x1f, 0x221b48
0000000000221b2c	ldr	x0, [x20]
0000000000221b30	b	0x221b44
0000000000221b34	mov	x21, x0
0000000000221b38	ldrsb	w8, [sp, #0x1f]
0000000000221b3c	tbz	w8, #0x1f, 0x221b48
0000000000221b40	ldr	x0, [sp, #0x8]
0000000000221b44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000221b48	mov	x0, x21
0000000000221b4c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNHydrideNumberingChoice::GetAtomLocant(SNParentHydride const*, int) const`

- **符号原名**：`__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
0000000000221784	sub	sp, sp, #0x50
0000000000221788	stp	x22, x21, [sp, #0x20]
000000000022178c	stp	x20, x19, [sp, #0x30]
0000000000221790	stp	x29, x30, [sp, #0x40]
0000000000221794	add	x29, sp, #0x40
0000000000221798	mov	x20, x2
000000000022179c	mov	x21, x0
00000000002217a0	mov	x19, x8
00000000002217a4	ldr	x8, [x0]
00000000002217a8	ldr	x8, [x8, #0x20]
00000000002217ac	mov	w2, #0x0
00000000002217b0	blr	x8
00000000002217b4	ldr	x8, [x21, #0x198]
00000000002217b8	cbz	x8, 0x2217f4
00000000002217bc	add	x9, x21, #0x198
00000000002217c0	mov	x21, x9
00000000002217c4	ldr	w10, [x8, #0x20]
00000000002217c8	add	x11, x8, #0x8
00000000002217cc	cmp	w10, w20
00000000002217d0	csel	x10, x11, x8, lt
00000000002217d4	csel	x21, x21, x8, lt
00000000002217d8	ldr	x8, [x10]
00000000002217dc	cbnz	x8, 0x2217c4
00000000002217e0	cmp	x21, x9
00000000002217e4	b.eq	0x2217f4
00000000002217e8	ldr	w8, [x21, #0x20]
00000000002217ec	cmp	w8, w20
00000000002217f0	b.le	0x221870
00000000002217f4	adrp	x1, 1780 ; 0x915000
00000000002217f8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000002217fc	add	x0, sp, #0x8
0000000000221800	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000221804	movi.2d	v0, #0xffffffffffffffff
0000000000221808	str	d0, [x19]
000000000022180c	mov	w8, #-0x1
0000000000221810	str	w8, [x19, #0x8]
0000000000221814	add	x0, x19, #0x10
0000000000221818	ldrsb	w8, [sp, #0x1f]
000000000022181c	tbnz	w8, #0x1f, 0x221844
0000000000221820	ldur	q0, [sp, #0x8]
0000000000221824	str	q0, [x0]
0000000000221828	ldr	x8, [sp, #0x18]
000000000022182c	str	x8, [x0, #0x10]
0000000000221830	movi.2d	v0, #0000000000000000
0000000000221834	stur	q0, [x19, #0x28]
0000000000221838	stur	q0, [x19, #0x38]
000000000022183c	stur	q0, [x19, #0x48]
0000000000221840	b	0x22190c
0000000000221844	ldp	x1, x2, [sp, #0x8]
0000000000221848	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000022184c	ldrsb	w8, [sp, #0x1f]
0000000000221850	movi.2d	v0, #0000000000000000
0000000000221854	stur	q0, [x19, #0x28]
0000000000221858	stur	q0, [x19, #0x38]
000000000022185c	stur	q0, [x19, #0x48]
0000000000221860	tbz	w8, #0x1f, 0x22190c
0000000000221864	ldr	x0, [sp, #0x8]
0000000000221868	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022186c	b	0x22190c
0000000000221870	ldr	x8, [x21, #0x28]
0000000000221874	ldr	w9, [x21, #0x30]
0000000000221878	str	w9, [x19, #0x8]
000000000022187c	str	x8, [x19]
0000000000221880	add	x20, x19, #0x10
0000000000221884	ldrsb	w8, [x21, #0x4f]
0000000000221888	tbnz	w8, #0x1f, 0x2218a4
000000000022188c	add	x8, x21, #0x38
0000000000221890	ldr	q0, [x8]
0000000000221894	ldr	x8, [x8, #0x10]
0000000000221898	str	x8, [x20, #0x10]
000000000022189c	str	q0, [x20]
00000000002218a0	b	0x2218b0
00000000002218a4	ldp	x1, x2, [x21, #0x38]
00000000002218a8	mov	x0, x20
00000000002218ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002218b0	add	x22, x19, #0x28
00000000002218b4	ldrsb	w8, [x21, #0x67]
00000000002218b8	tbnz	w8, #0x1f, 0x2218d4
00000000002218bc	add	x8, x21, #0x50
00000000002218c0	ldr	q0, [x8]
00000000002218c4	ldr	x8, [x8, #0x10]
00000000002218c8	str	x8, [x22, #0x10]
00000000002218cc	str	q0, [x22]
00000000002218d0	b	0x2218e0
00000000002218d4	ldp	x1, x2, [x21, #0x50]
00000000002218d8	mov	x0, x22
00000000002218dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002218e0	add	x0, x19, #0x40
00000000002218e4	ldrsb	w8, [x21, #0x7f]
00000000002218e8	tbnz	w8, #0x1f, 0x221904
00000000002218ec	add	x8, x21, #0x68
00000000002218f0	ldr	q0, [x8]
00000000002218f4	ldr	x8, [x8, #0x10]
00000000002218f8	str	x8, [x0, #0x10]
00000000002218fc	str	q0, [x0]
0000000000221900	b	0x22190c
0000000000221904	ldp	x1, x2, [x21, #0x68]
0000000000221908	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000022190c	ldp	x29, x30, [sp, #0x40]
0000000000221910	ldp	x20, x19, [sp, #0x30]
0000000000221914	ldp	x22, x21, [sp, #0x20]
0000000000221918	add	sp, sp, #0x50
000000000022191c	ret
0000000000221920	mov	x21, x0
0000000000221924	ldrsb	w8, [x19, #0x3f]
0000000000221928	tbz	w8, #0x1f, 0x22193c
000000000022192c	ldr	x0, [x22]
0000000000221930	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000221934	b	0x22193c
0000000000221938	mov	x21, x0
000000000022193c	ldrsb	w8, [x19, #0x27]
0000000000221940	tbz	w8, #0x1f, 0x221960
0000000000221944	ldr	x0, [x20]
0000000000221948	b	0x22195c
000000000022194c	mov	x21, x0
0000000000221950	ldrsb	w8, [sp, #0x1f]
0000000000221954	tbz	w8, #0x1f, 0x221960
0000000000221958	ldr	x0, [sp, #0x8]
000000000022195c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000221960	mov	x0, x21
0000000000221964	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNHydrideNumberingChoice::SNHydrideNumberingChoice(std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const*)`

- **符号原名**：`__ZN24SNHydrideNumberingChoiceC2ERKNSt3__13mapIi8SNLocantNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS2_EEEEEERKNS0_6vectorIiNS5_IiEEEEPSB_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
000000000021c0ac	sub	sp, sp, #0xb0
000000000021c0b0	stp	x28, x27, [sp, #0x50]
000000000021c0b4	stp	x26, x25, [sp, #0x60]
000000000021c0b8	stp	x24, x23, [sp, #0x70]
000000000021c0bc	stp	x22, x21, [sp, #0x80]
000000000021c0c0	stp	x20, x19, [sp, #0x90]
000000000021c0c4	stp	x29, x30, [sp, #0xa0]
000000000021c0c8	add	x29, sp, #0xa0
000000000021c0cc	mov	x24, x3
000000000021c0d0	mov	x26, x1
000000000021c0d4	mov	x19, x0
000000000021c0d8	adrp	x8, 1958 ; 0x9c2000
000000000021c0dc	add	x8, x8, #0xb80
000000000021c0e0	str	x8, [x0]
000000000021c0e4	mov	x20, x0
000000000021c0e8	str	xzr, [x20, #0x8]!
000000000021c0ec	stp	xzr, xzr, [x0, #0x10]
000000000021c0f0	ldp	x1, x2, [x2]
000000000021c0f4	sub	x8, x2, x1
000000000021c0f8	asr	x3, x8, #2
000000000021c0fc	mov	x0, x20
000000000021c100	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000021c104	strh	wzr, [x19, #0x20]
000000000021c108	add	x21, x19, #0x28
000000000021c10c	mov	x0, x21
000000000021c110	mov	w1, #-0x1
000000000021c114	bl	__ZN5ccSetC1Ei
000000000021c118	add	x0, x19, #0x80
000000000021c11c	mov	w1, #-0x1
000000000021c120	str	x21, [sp, #0x48]
000000000021c124	bl	__ZN5ccSetC1Ei
000000000021c128	str	x0, [sp, #0x40]
000000000021c12c	add	x0, x19, #0xd8
000000000021c130	str	x0, [sp, #0x38]
000000000021c134	mov	w1, #-0x1
000000000021c138	bl	__ZN5ccSetC1Ei
000000000021c13c	add	x9, x19, #0x130
000000000021c140	add	x8, x19, #0x138
000000000021c144	stp	x8, xzr, [x19, #0x130]
000000000021c148	stp	x8, x9, [sp, #0x28]
000000000021c14c	add	x9, x19, #0x148
000000000021c150	add	x8, x19, #0x150
000000000021c154	stp	xzr, xzr, [x19, #0x150]
000000000021c158	stp	xzr, x8, [x19, #0x140]
000000000021c15c	stp	x8, x9, [sp, #0x18]
000000000021c160	add	x9, x19, #0x160
000000000021c164	add	x22, x19, #0x168
000000000021c168	stp	x22, xzr, [x19, #0x160]
000000000021c16c	add	x8, x19, #0x178
000000000021c170	stp	x8, x9, [sp, #0x8]
000000000021c174	add	x23, x19, #0x180
000000000021c178	stp	xzr, xzr, [x19, #0x180]
000000000021c17c	stp	xzr, x23, [x19, #0x170]
000000000021c180	add	x27, x19, #0x190
000000000021c184	add	x21, x19, #0x198
000000000021c188	stp	x21, xzr, [x19, #0x190]
000000000021c18c	add	x28, x19, #0x1a8
000000000021c190	add	x25, x19, #0x1b0
000000000021c194	stp	xzr, xzr, [x19, #0x1b0]
000000000021c198	stp	xzr, x25, [x19, #0x1a0]
000000000021c19c	cmp	x27, x26
000000000021c1a0	b.eq	0x21c1b4
000000000021c1a4	ldr	x1, [x26], #0x8
000000000021c1a8	mov	x0, x27
000000000021c1ac	mov	x2, x26
000000000021c1b0	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
000000000021c1b4	cbz	x24, 0x21c1d0
000000000021c1b8	cmp	x28, x24
000000000021c1bc	b.eq	0x21c1d0
000000000021c1c0	ldr	x1, [x24], #0x8
000000000021c1c4	mov	x0, x28
000000000021c1c8	mov	x2, x24
000000000021c1cc	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
000000000021c1d0	mov	x0, x19
000000000021c1d4	ldp	x29, x30, [sp, #0xa0]
000000000021c1d8	ldp	x20, x19, [sp, #0x90]
000000000021c1dc	ldp	x22, x21, [sp, #0x80]
000000000021c1e0	ldp	x24, x23, [sp, #0x70]
000000000021c1e4	ldp	x26, x25, [sp, #0x60]
000000000021c1e8	ldp	x28, x27, [sp, #0x50]
000000000021c1ec	add	sp, sp, #0xb0
000000000021c1f0	ret
000000000021c1f4	mov	x24, x0
000000000021c1f8	ldr	x1, [x25]
000000000021c1fc	mov	x0, x28
000000000021c200	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c204	ldr	x1, [x21]
000000000021c208	mov	x0, x27
000000000021c20c	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c210	ldr	x1, [x23]
000000000021c214	ldr	x0, [sp, #0x8]
000000000021c218	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c21c	ldr	x1, [x22]
000000000021c220	ldr	x0, [sp, #0x10]
000000000021c224	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c228	ldp	x8, x0, [sp, #0x18]
000000000021c22c	ldr	x1, [x8]
000000000021c230	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c234	ldp	x8, x0, [sp, #0x28]
000000000021c238	ldr	x1, [x8]
000000000021c23c	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000021c240	ldr	x0, [sp, #0x38]
000000000021c244	bl	__ZN5ccSetD1Ev
000000000021c248	b	0x21c250
000000000021c24c	mov	x24, x0
000000000021c250	ldr	x0, [sp, #0x40]
000000000021c254	bl	__ZN5ccSetD1Ev
000000000021c258	b	0x21c260
000000000021c25c	mov	x24, x0
000000000021c260	ldr	x0, [sp, #0x48]
000000000021c264	bl	__ZN5ccSetD1Ev
000000000021c268	b	0x21c270
000000000021c26c	mov	x24, x0
000000000021c270	ldr	x0, [x20]
000000000021c274	cbz	x0, 0x21c280
000000000021c278	str	x0, [x19, #0x10]
000000000021c27c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000021c280	mov	x0, x24
000000000021c284	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNHydrideNumberingChoice::SNHydrideNumberingChoice(SNHydrideNumberingChoice const&)`

- **符号原名**：`__ZN24SNHydrideNumberingChoiceC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000002268ac	sub	sp, sp, #0x70
00000000002268b0	stp	x28, x27, [sp, #0x10]
00000000002268b4	stp	x26, x25, [sp, #0x20]
00000000002268b8	stp	x24, x23, [sp, #0x30]
00000000002268bc	stp	x22, x21, [sp, #0x40]
00000000002268c0	stp	x20, x19, [sp, #0x50]
00000000002268c4	stp	x29, x30, [sp, #0x60]
00000000002268c8	add	x29, sp, #0x60
00000000002268cc	mov	x25, x1
00000000002268d0	mov	x19, x0
00000000002268d4	adrp	x8, 1948 ; 0x9c2000
00000000002268d8	add	x8, x8, #0xb70
00000000002268dc	add	x8, x8, #0x10
00000000002268e0	str	x8, [x0]
00000000002268e4	mov	x20, x0
00000000002268e8	str	xzr, [x20, #0x8]!
00000000002268ec	stp	xzr, xzr, [x0, #0x10]
00000000002268f0	ldr	x1, [x1, #0x8]
00000000002268f4	ldr	x2, [x25, #0x10]
00000000002268f8	sub	x8, x2, x1
00000000002268fc	asr	x3, x8, #2
0000000000226900	mov	x0, x20
0000000000226904	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000226908	ldrh	w8, [x25, #0x20]
000000000022690c	strh	w8, [x19, #0x20]
0000000000226910	add	x21, x19, #0x28
0000000000226914	add	x1, x25, #0x28
0000000000226918	mov	x0, x21
000000000022691c	bl	__ZN5ccSetC1ERKS_
0000000000226920	add	x22, x19, #0x80
0000000000226924	add	x1, x25, #0x80
0000000000226928	mov	x0, x22
000000000022692c	str	x21, [sp, #0x8]
0000000000226930	bl	__ZN5ccSetC1ERKS_
0000000000226934	add	x23, x19, #0xd8
0000000000226938	add	x1, x25, #0xd8
000000000022693c	mov	x0, x23
0000000000226940	bl	__ZN5ccSetC1ERKS_
0000000000226944	add	x24, x19, #0x130
0000000000226948	add	x1, x25, #0x130
000000000022694c	mov	x0, x24
0000000000226950	bl	__ZNSt3__13mapIi5ccSetNS_4lessIiEENS_9allocatorINS_4pairIKiS1_EEEEEC2B8ue170006ERKS9_
0000000000226954	add	x26, x19, #0x148
0000000000226958	add	x1, x25, #0x148
000000000022695c	mov	x0, x26
0000000000226960	bl	__ZNSt3__13mapIi5ccSetNS_4lessIiEENS_9allocatorINS_4pairIKiS1_EEEEEC2B8ue170006ERKS9_
0000000000226964	add	x27, x19, #0x160
0000000000226968	add	x1, x25, #0x160
000000000022696c	mov	x0, x27
0000000000226970	bl	__ZNSt3__13mapIi5ccSetNS_4lessIiEENS_9allocatorINS_4pairIKiS1_EEEEEC2B8ue170006ERKS9_
0000000000226974	add	x28, x19, #0x178
0000000000226978	add	x1, x25, #0x178
000000000022697c	mov	x0, x28
0000000000226980	bl	__ZNSt3__13mapIi5ccSetNS_4lessIiEENS_9allocatorINS_4pairIKiS1_EEEEEC2B8ue170006ERKS9_
0000000000226984	add	x21, x19, #0x190
0000000000226988	add	x1, x25, #0x190
000000000022698c	mov	x0, x21
0000000000226990	bl	__ZNSt3__13mapIi8SNLocantNS_4lessIiEENS_9allocatorINS_4pairIKiS1_EEEEEC2B8ue170006ERKS9_
0000000000226994	add	x0, x19, #0x1a8
0000000000226998	add	x1, x25, #0x1a8
000000000022699c	bl	__ZNSt3__13mapIi8SNLocantNS_4lessIiEENS_9allocatorINS_4pairIKiS1_EEEEEC2B8ue170006ERKS9_
00000000002269a0	mov	x0, x19
00000000002269a4	ldp	x29, x30, [sp, #0x60]
00000000002269a8	ldp	x20, x19, [sp, #0x50]
00000000002269ac	ldp	x22, x21, [sp, #0x40]
00000000002269b0	ldp	x24, x23, [sp, #0x30]
00000000002269b4	ldp	x26, x25, [sp, #0x20]
00000000002269b8	ldp	x28, x27, [sp, #0x10]
00000000002269bc	add	sp, sp, #0x70
00000000002269c0	ret
00000000002269c4	mov	x25, x0
00000000002269c8	ldr	x1, [x19, #0x198]
00000000002269cc	mov	x0, x21
00000000002269d0	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000002269d4	b	0x2269dc
00000000002269d8	mov	x25, x0
00000000002269dc	ldr	x1, [x19, #0x180]
00000000002269e0	mov	x0, x28
00000000002269e4	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000002269e8	b	0x2269f0
00000000002269ec	mov	x25, x0
00000000002269f0	ldr	x1, [x19, #0x168]
00000000002269f4	mov	x0, x27
00000000002269f8	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000002269fc	b	0x226a04
0000000000226a00	mov	x25, x0
0000000000226a04	ldr	x1, [x19, #0x150]
0000000000226a08	mov	x0, x26
0000000000226a0c	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000226a10	b	0x226a18
0000000000226a14	mov	x25, x0
0000000000226a18	ldr	x1, [x19, #0x138]
0000000000226a1c	mov	x0, x24
0000000000226a20	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000226a24	mov	x0, x23
0000000000226a28	bl	__ZN5ccSetD1Ev
0000000000226a2c	mov	x0, x22
0000000000226a30	bl	__ZN5ccSetD1Ev
0000000000226a34	ldr	x0, [sp, #0x8]
0000000000226a38	bl	__ZN5ccSetD1Ev
0000000000226a3c	ldr	x0, [x20]
0000000000226a40	cbz	x0, 0x226a4c
0000000000226a44	str	x0, [x19, #0x10]
0000000000226a48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000226a4c	mov	x0, x25
0000000000226a50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000226a54	mov	x25, x0
0000000000226a58	b	0x226a24
0000000000226a5c	mov	x25, x0
0000000000226a60	b	0x226a2c
0000000000226a64	mov	x25, x0
0000000000226a68	b	0x226a34
0000000000226a6c	mov	x25, x0
0000000000226a70	b	0x226a3c
```

### `SNHydrideNumberingChoice::SetAtomLocant(int const&, int const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int) const`

- **符号原名**：`__ZNK24SNHydrideNumberingChoice13SetAtomLocantERKiS1_RKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000002214c8	sub	sp, sp, #0xb0
00000000002214cc	stp	x22, x21, [sp, #0x80]
00000000002214d0	stp	x20, x19, [sp, #0x90]
00000000002214d4	stp	x29, x30, [sp, #0xa0]
00000000002214d8	add	x29, sp, #0xa0
00000000002214dc	mov	x21, x4
00000000002214e0	mov	x19, x1
00000000002214e4	mov	x20, x0
00000000002214e8	ldr	w22, [x2]
00000000002214ec	ldrsb	w8, [x3, #0x17]
00000000002214f0	tbnz	w8, #0x1f, 0x221508
00000000002214f4	ldr	q0, [x3]
00000000002214f8	str	q0, [sp]
00000000002214fc	ldr	x8, [x3, #0x10]
0000000000221500	str	x8, [sp, #0x10]
0000000000221504	b	0x221514
0000000000221508	ldp	x1, x2, [x3]
000000000022150c	mov	x0, sp
0000000000221510	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000221514	mov	w8, #-0x1
0000000000221518	stp	w22, w8, [sp, #0x18]
000000000022151c	str	w21, [sp, #0x20]
0000000000221520	add	x8, sp, #0x18
0000000000221524	add	x21, x8, #0x10
0000000000221528	ldrsb	w9, [sp, #0x17]
000000000022152c	tbnz	w9, #0x1f, 0x221554
0000000000221530	ldr	q0, [sp]
0000000000221534	str	q0, [x21]
0000000000221538	ldr	x9, [sp, #0x10]
000000000022153c	str	x9, [x21, #0x10]
0000000000221540	add	x22, x8, #0x28
0000000000221544	movi.2d	v0, #0000000000000000
0000000000221548	stp	q0, q0, [sp, #0x40]
000000000022154c	stur	q0, [sp, #0x60]
0000000000221550	b	0x221584
0000000000221554	ldp	x1, x2, [sp]
0000000000221558	mov	x0, x21
000000000022155c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000221560	ldrsb	w8, [sp, #0x17]
0000000000221564	add	x9, sp, #0x18
0000000000221568	add	x22, x9, #0x28
000000000022156c	movi.2d	v0, #0000000000000000
0000000000221570	stp	q0, q0, [sp, #0x40]
0000000000221574	stur	q0, [sp, #0x60]
0000000000221578	tbz	w8, #0x1f, 0x221584
000000000022157c	ldr	x0, [sp]
0000000000221580	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000221584	add	x0, x20, #0x190
0000000000221588	stur	x19, [x29, #-0x28]
000000000022158c	adrp	x2, 1923 ; 0x9a4000
0000000000221590	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000221594	sub	x3, x29, #0x28
0000000000221598	sub	x4, x29, #0x30
000000000022159c	mov	x1, x19
00000000002215a0	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000002215a4	mov	x19, x0
00000000002215a8	ldr	x8, [sp, #0x18]
00000000002215ac	str	x8, [x0, #0x28]
00000000002215b0	ldr	w8, [sp, #0x20]
00000000002215b4	str	w8, [x0, #0x30]
00000000002215b8	add	x0, x0, #0x38
00000000002215bc	mov	x1, x21
00000000002215c0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002215c4	add	x0, x19, #0x50
00000000002215c8	mov	x1, x22
00000000002215cc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002215d0	add	x0, x19, #0x68
00000000002215d4	add	x8, sp, #0x18
00000000002215d8	add	x1, x8, #0x40
00000000002215dc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002215e0	add	x0, sp, #0x18
00000000002215e4	bl	__ZN8SNLocantD2Ev
00000000002215e8	ldp	x29, x30, [sp, #0xa0]
00000000002215ec	ldp	x20, x19, [sp, #0x90]
00000000002215f0	ldp	x22, x21, [sp, #0x80]
00000000002215f4	add	sp, sp, #0xb0
00000000002215f8	ret
00000000002215fc	mov	x19, x0
0000000000221600	ldrsb	w8, [sp, #0x17]
0000000000221604	tbz	w8, #0x1f, 0x221620
0000000000221608	ldr	x0, [sp]
000000000022160c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000221610	b	0x221620
0000000000221614	mov	x19, x0
0000000000221618	add	x0, sp, #0x18
000000000022161c	bl	__ZN8SNLocantD2Ev
0000000000221620	mov	x0, x19
0000000000221624	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNHydrideNumberingChoice::SetBondLocant(int const&, int const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK24SNHydrideNumberingChoice13SetBondLocantERKiS1_RKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
0000000000221628	sub	sp, sp, #0xb0
000000000022162c	stp	x22, x21, [sp, #0x80]
0000000000221630	stp	x20, x19, [sp, #0x90]
0000000000221634	stp	x29, x30, [sp, #0xa0]
0000000000221638	add	x29, sp, #0xa0
000000000022163c	mov	x19, x1
0000000000221640	mov	x20, x0
0000000000221644	ldr	w21, [x2]
0000000000221648	ldrsb	w8, [x3, #0x17]
000000000022164c	tbnz	w8, #0x1f, 0x221664
0000000000221650	ldr	q0, [x3]
0000000000221654	str	q0, [sp]
0000000000221658	ldr	x8, [x3, #0x10]
000000000022165c	str	x8, [sp, #0x10]
0000000000221660	b	0x221670
0000000000221664	ldp	x1, x2, [x3]
0000000000221668	mov	x0, sp
000000000022166c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000221670	str	w21, [sp, #0x18]
0000000000221674	movi.2d	v0, #0xffffffffffffffff
0000000000221678	stur	d0, [sp, #0x1c]
000000000022167c	add	x8, sp, #0x18
0000000000221680	add	x21, x8, #0x10
0000000000221684	ldrsb	w9, [sp, #0x17]
0000000000221688	tbnz	w9, #0x1f, 0x2216b0
000000000022168c	ldr	q0, [sp]
0000000000221690	str	q0, [x21]
0000000000221694	ldr	x9, [sp, #0x10]
0000000000221698	str	x9, [x21, #0x10]
000000000022169c	add	x22, x8, #0x28
00000000002216a0	movi.2d	v0, #0000000000000000
00000000002216a4	stp	q0, q0, [sp, #0x40]
00000000002216a8	stur	q0, [sp, #0x60]
00000000002216ac	b	0x2216e0
00000000002216b0	ldp	x1, x2, [sp]
00000000002216b4	mov	x0, x21
00000000002216b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002216bc	ldrsb	w8, [sp, #0x17]
00000000002216c0	add	x9, sp, #0x18
00000000002216c4	add	x22, x9, #0x28
00000000002216c8	movi.2d	v0, #0000000000000000
00000000002216cc	stp	q0, q0, [sp, #0x40]
00000000002216d0	stur	q0, [sp, #0x60]
00000000002216d4	tbz	w8, #0x1f, 0x2216e0
00000000002216d8	ldr	x0, [sp]
00000000002216dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002216e0	add	x0, x20, #0x1a8
00000000002216e4	stur	x19, [x29, #-0x28]
00000000002216e8	adrp	x2, 1923 ; 0x9a4000
00000000002216ec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002216f0	sub	x3, x29, #0x28
00000000002216f4	sub	x4, x29, #0x30
00000000002216f8	mov	x1, x19
00000000002216fc	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000221700	mov	x19, x0
0000000000221704	ldr	x8, [sp, #0x18]
0000000000221708	str	x8, [x0, #0x28]
000000000022170c	ldr	w8, [sp, #0x20]
0000000000221710	str	w8, [x0, #0x30]
0000000000221714	add	x0, x0, #0x38
0000000000221718	mov	x1, x21
000000000022171c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000221720	add	x0, x19, #0x50
0000000000221724	mov	x1, x22
0000000000221728	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000022172c	add	x0, x19, #0x68
0000000000221730	add	x8, sp, #0x18
0000000000221734	add	x1, x8, #0x40
0000000000221738	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000022173c	add	x0, sp, #0x18
0000000000221740	bl	__ZN8SNLocantD2Ev
0000000000221744	ldp	x29, x30, [sp, #0xa0]
0000000000221748	ldp	x20, x19, [sp, #0x90]
000000000022174c	ldp	x22, x21, [sp, #0x80]
0000000000221750	add	sp, sp, #0xb0
0000000000221754	ret
0000000000221758	mov	x19, x0
000000000022175c	ldrsb	w8, [sp, #0x17]
0000000000221760	tbz	w8, #0x1f, 0x22177c
0000000000221764	ldr	x0, [sp]
0000000000221768	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022176c	b	0x22177c
0000000000221770	mov	x19, x0
0000000000221774	add	x0, sp, #0x18
0000000000221778	bl	__ZN8SNLocantD2Ev
000000000022177c	mov	x0, x19
0000000000221780	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNHydrideNumberingChoice::AddToOrderedAtoms(int)`

- **符号原名**：`__ZN24SNHydrideNumberingChoice17AddToOrderedAtomsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
0000000000221b50	stp	x22, x21, [sp, #-0x30]!
0000000000221b54	stp	x20, x19, [sp, #0x10]
0000000000221b58	stp	x29, x30, [sp, #0x20]
0000000000221b5c	add	x29, sp, #0x20
0000000000221b60	mov	x20, x1
0000000000221b64	mov	x19, x0
0000000000221b68	add	x0, x0, #0x190
0000000000221b6c	add	x21, x19, #0x198
0000000000221b70	ldr	x1, [x19, #0x198]
0000000000221b74	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000221b78	stp	xzr, xzr, [x19, #0x198]
0000000000221b7c	str	x21, [x19, #0x190]
0000000000221b80	add	x0, x19, #0x1a8
0000000000221b84	add	x21, x19, #0x1b0
0000000000221b88	ldr	x1, [x19, #0x1b0]
0000000000221b8c	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000221b90	stp	x21, xzr, [x19, #0x1a8]
0000000000221b94	mov	x8, x19
0000000000221b98	ldr	x9, [x8, #0x18]!
0000000000221b9c	str	xzr, [x8, #0x1a0]
0000000000221ba0	ldur	x10, [x8, #-0x8]
0000000000221ba4	cmp	x10, x9
0000000000221ba8	b.eq	0x221bb8
0000000000221bac	str	w20, [x10], #0x4
0000000000221bb0	str	x10, [x19, #0x10]
0000000000221bb4	b	0x221c40
0000000000221bb8	sub	x9, x8, #0x10
0000000000221bbc	ldr	x0, [x9]
0000000000221bc0	sub	x11, x10, x0
0000000000221bc4	asr	x21, x11, #2
0000000000221bc8	add	x12, x21, #0x1
0000000000221bcc	lsr	x13, x12, #62
0000000000221bd0	cbnz	x13, 0x221c54
0000000000221bd4	asr	x9, x11, #1
0000000000221bd8	cmp	x9, x12
0000000000221bdc	csel	x9, x9, x12, hi
0000000000221be0	mov	x12, #0x7ffffffffffffffc
0000000000221be4	mov	x13, #0x3fffffffffffffff
0000000000221be8	cmp	x11, x12
0000000000221bec	csel	x1, x9, x13, lo
0000000000221bf0	cbz	x1, 0x221c08
0000000000221bf4	mov	x0, x8
0000000000221bf8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000221bfc	mov	x8, x0
0000000000221c00	ldp	x0, x10, [x19, #0x8]
0000000000221c04	b	0x221c0c
0000000000221c08	mov	x8, #0x0
0000000000221c0c	add	x9, x8, x21, lsl #2
0000000000221c10	add	x8, x8, x1, lsl #2
0000000000221c14	mov	x11, x9
0000000000221c18	str	w20, [x11], #0x4
0000000000221c1c	cmp	x10, x0
0000000000221c20	b.eq	0x221c30
0000000000221c24	ldr	w12, [x10, #-0x4]!
0000000000221c28	str	w12, [x9, #-0x4]!
0000000000221c2c	b	0x221c1c
0000000000221c30	stp	x9, x11, [x19, #0x8]
0000000000221c34	str	x8, [x19, #0x18]
0000000000221c38	cbz	x0, 0x221c40
0000000000221c3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000221c40	strb	wzr, [x19, #0x20]
0000000000221c44	ldp	x29, x30, [sp, #0x20]
0000000000221c48	ldp	x20, x19, [sp, #0x10]
0000000000221c4c	ldp	x22, x21, [sp], #0x30
0000000000221c50	ret
0000000000221c54	mov	x0, x9
0000000000221c58	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `SNHydrideNumberingChoice::SNHydrideNumberingChoice(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN24SNHydrideNumberingChoiceC2ERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
000000000021bd94	stp	x22, x21, [sp, #-0x30]!
000000000021bd98	stp	x20, x19, [sp, #0x10]
000000000021bd9c	stp	x29, x30, [sp, #0x20]
000000000021bda0	add	x29, sp, #0x20
000000000021bda4	mov	x19, x0
000000000021bda8	adrp	x8, 1959 ; 0x9c2000
000000000021bdac	add	x8, x8, #0xb80
000000000021bdb0	str	x8, [x0]
000000000021bdb4	mov	x20, x0
000000000021bdb8	str	xzr, [x20, #0x8]!
000000000021bdbc	stp	xzr, xzr, [x0, #0x10]
000000000021bdc0	ldp	x8, x2, [x1]
000000000021bdc4	sub	x9, x2, x8
000000000021bdc8	asr	x3, x9, #2
000000000021bdcc	mov	x0, x20
000000000021bdd0	mov	x1, x8
000000000021bdd4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000021bdd8	strh	wzr, [x19, #0x20]
000000000021bddc	add	x21, x19, #0x28
000000000021bde0	mov	x0, x21
000000000021bde4	mov	w1, #-0x1
000000000021bde8	bl	__ZN5ccSetC1Ei
000000000021bdec	add	x22, x19, #0x80
000000000021bdf0	mov	x0, x22
000000000021bdf4	mov	w1, #-0x1
000000000021bdf8	bl	__ZN5ccSetC1Ei
000000000021bdfc	add	x0, x19, #0xd8
000000000021be00	mov	w1, #-0x1
000000000021be04	bl	__ZN5ccSetC1Ei
000000000021be08	add	x8, x19, #0x138
000000000021be0c	stp	x8, xzr, [x19, #0x130]
000000000021be10	add	x8, x19, #0x150
000000000021be14	stp	xzr, xzr, [x19, #0x150]
000000000021be18	stp	xzr, x8, [x19, #0x140]
000000000021be1c	add	x8, x19, #0x168
000000000021be20	stp	x8, xzr, [x19, #0x160]
000000000021be24	add	x8, x19, #0x180
000000000021be28	stp	xzr, xzr, [x19, #0x180]
000000000021be2c	stp	xzr, x8, [x19, #0x170]
000000000021be30	add	x8, x19, #0x198
000000000021be34	stp	x8, xzr, [x19, #0x190]
000000000021be38	add	x8, x19, #0x1b0
000000000021be3c	stp	xzr, xzr, [x19, #0x1b0]
000000000021be40	stp	xzr, x8, [x19, #0x1a0]
000000000021be44	mov	x0, x19
000000000021be48	ldp	x29, x30, [sp, #0x20]
000000000021be4c	ldp	x20, x19, [sp, #0x10]
000000000021be50	ldp	x22, x21, [sp], #0x30
000000000021be54	ret
000000000021be58	mov	x8, x22
000000000021be5c	mov	x22, x0
000000000021be60	mov	x0, x8
000000000021be64	bl	__ZN5ccSetD1Ev
000000000021be68	b	0x21be70
000000000021be6c	mov	x22, x0
000000000021be70	mov	x0, x21
000000000021be74	bl	__ZN5ccSetD1Ev
000000000021be78	b	0x21be80
000000000021be7c	mov	x22, x0
000000000021be80	ldr	x0, [x20]
000000000021be84	cbz	x0, 0x21be90
000000000021be88	str	x0, [x19, #0x10]
000000000021be8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000021be90	mov	x0, x22
000000000021be94	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNHydrideNumberingChoice::SNHydrideNumberingChoice()`

- **符号原名**：`__ZN24SNHydrideNumberingChoiceC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
0000000000321c18	stp	x22, x21, [sp, #-0x30]!
0000000000321c1c	stp	x20, x19, [sp, #0x10]
0000000000321c20	stp	x29, x30, [sp, #0x20]
0000000000321c24	add	x29, sp, #0x20
0000000000321c28	mov	x19, x0
0000000000321c2c	adrp	x8, 1697 ; 0x9c2000
0000000000321c30	add	x8, x8, #0xb70
0000000000321c34	add	x8, x8, #0x10
0000000000321c38	str	x8, [x0]
0000000000321c3c	mov	x22, x0
0000000000321c40	str	xzr, [x22, #0x8]!
0000000000321c44	add	x20, x0, #0x28
0000000000321c48	stp	xzr, xzr, [x0, #0x10]
0000000000321c4c	strh	wzr, [x0, #0x20]
0000000000321c50	mov	x0, x20
0000000000321c54	mov	w1, #-0x1
0000000000321c58	bl	__ZN5ccSetC1Ei
0000000000321c5c	add	x21, x19, #0x80
0000000000321c60	mov	x0, x21
0000000000321c64	mov	w1, #-0x1
0000000000321c68	bl	__ZN5ccSetC1Ei
0000000000321c6c	add	x0, x19, #0xd8
0000000000321c70	mov	w1, #-0x1
0000000000321c74	bl	__ZN5ccSetC1Ei
0000000000321c78	add	x8, x19, #0x138
0000000000321c7c	stp	x8, xzr, [x19, #0x130]
0000000000321c80	add	x8, x19, #0x150
0000000000321c84	stp	xzr, xzr, [x19, #0x150]
0000000000321c88	stp	xzr, x8, [x19, #0x140]
0000000000321c8c	add	x8, x19, #0x168
0000000000321c90	stp	x8, xzr, [x19, #0x160]
0000000000321c94	add	x8, x19, #0x180
0000000000321c98	stp	xzr, xzr, [x19, #0x180]
0000000000321c9c	stp	xzr, x8, [x19, #0x170]
0000000000321ca0	add	x8, x19, #0x198
0000000000321ca4	stp	x8, xzr, [x19, #0x190]
0000000000321ca8	add	x8, x19, #0x1b0
0000000000321cac	stp	xzr, xzr, [x19, #0x1b0]
0000000000321cb0	stp	xzr, x8, [x19, #0x1a0]
0000000000321cb4	mov	x0, x19
0000000000321cb8	ldp	x29, x30, [sp, #0x20]
0000000000321cbc	ldp	x20, x19, [sp, #0x10]
0000000000321cc0	ldp	x22, x21, [sp], #0x30
0000000000321cc4	ret
0000000000321cc8	mov	x8, x21
0000000000321ccc	mov	x21, x0
0000000000321cd0	mov	x0, x8
0000000000321cd4	bl	__ZN5ccSetD1Ev
0000000000321cd8	b	0x321ce0
0000000000321cdc	mov	x21, x0
0000000000321ce0	mov	x0, x20
0000000000321ce4	bl	__ZN5ccSetD1Ev
0000000000321ce8	b	0x321cf0
0000000000321cec	mov	x21, x0
0000000000321cf0	ldr	x0, [x22]
0000000000321cf4	cbz	x0, 0x321d00
0000000000321cf8	str	x0, [x19, #0x10]
0000000000321cfc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000321d00	mov	x0, x21
0000000000321d04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNHydrideNumberingChoice::operator=(SNHydrideNumberingChoice const&)`

- **符号原名**：`__ZN24SNHydrideNumberingChoiceaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000004cc830	stp	x20, x19, [sp, #-0x20]!
00000000004cc834	stp	x29, x30, [sp, #0x10]
00000000004cc838	add	x29, sp, #0x10
00000000004cc83c	mov	x20, x1
00000000004cc840	mov	x19, x0
00000000004cc844	cmp	x0, x1
00000000004cc848	b.eq	0x4cc860
00000000004cc84c	add	x0, x19, #0x8
00000000004cc850	ldp	x1, x2, [x20, #0x8]
00000000004cc854	sub	x8, x2, x1
00000000004cc858	asr	x3, x8, #2
00000000004cc85c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000004cc860	ldrh	w8, [x20, #0x20]
00000000004cc864	strh	w8, [x19, #0x20]
00000000004cc868	add	x0, x19, #0x28
00000000004cc86c	add	x1, x20, #0x28
00000000004cc870	bl	__ZN5ccSetaSERKS_
00000000004cc874	add	x0, x19, #0x80
00000000004cc878	add	x1, x20, #0x80
00000000004cc87c	bl	__ZN5ccSetaSERKS_
00000000004cc880	add	x0, x19, #0xd8
00000000004cc884	add	x1, x20, #0xd8
00000000004cc888	bl	__ZN5ccSetaSERKS_
00000000004cc88c	cmp	x19, x20
00000000004cc890	b.eq	0x4cc8f4
00000000004cc894	add	x0, x19, #0x130
00000000004cc898	ldr	x1, [x20, #0x130]
00000000004cc89c	add	x2, x20, #0x138
00000000004cc8a0	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
00000000004cc8a4	add	x0, x19, #0x148
00000000004cc8a8	ldr	x1, [x20, #0x148]
00000000004cc8ac	add	x2, x20, #0x150
00000000004cc8b0	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
00000000004cc8b4	add	x0, x19, #0x160
00000000004cc8b8	ldr	x1, [x20, #0x160]
00000000004cc8bc	add	x2, x20, #0x168
00000000004cc8c0	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
00000000004cc8c4	add	x0, x19, #0x178
00000000004cc8c8	ldr	x1, [x20, #0x178]
00000000004cc8cc	add	x2, x20, #0x180
00000000004cc8d0	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
00000000004cc8d4	add	x0, x19, #0x190
00000000004cc8d8	ldr	x1, [x20, #0x190]
00000000004cc8dc	add	x2, x20, #0x198
00000000004cc8e0	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
00000000004cc8e4	add	x0, x19, #0x1a8
00000000004cc8e8	ldr	x1, [x20, #0x1a8]
00000000004cc8ec	add	x2, x20, #0x1b0
00000000004cc8f0	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
00000000004cc8f4	mov	x0, x19
00000000004cc8f8	ldp	x29, x30, [sp, #0x10]
00000000004cc8fc	ldp	x20, x19, [sp], #0x20
00000000004cc900	ret
```

### `SNHydrideNumberingChoice::GetFusionAtomLocantAppendage(int const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK24SNHydrideNumberingChoice28GetFusionAtomLocantAppendageERKiRNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000221420	stp	x20, x19, [sp, #-0x20]!
0000000000221424	stp	x29, x30, [sp, #0x10]
0000000000221428	add	x29, sp, #0x10
000000000022142c	mov	x19, x2
0000000000221430	ldrsb	w8, [x2, #0x17]
0000000000221434	tbnz	w8, #0x1f, 0x221444
0000000000221438	cbz	w8, 0x22148c
000000000022143c	and	x9, x8, #0xff
0000000000221440	b	0x22144c
0000000000221444	ldr	x9, [x19, #0x8]
0000000000221448	cbz	x9, 0x22148c
000000000022144c	cmp	x9, #0x2
0000000000221450	b.lo	0x221460
0000000000221454	mov	w0, #0x462
0000000000221458	bl	__Z16ThrowSNExceptioni
000000000022145c	ldrb	w8, [x19, #0x17]
0000000000221460	tbnz	w8, #0x7, 0x2214a4
0000000000221464	ldrb	w8, [x19]
0000000000221468	sub	w9, w8, #0x61
000000000022146c	cmp	w9, #0x18
0000000000221470	b.hi	0x2214b8
0000000000221474	add	w8, w8, #0x1
0000000000221478	sxtb	w1, w8
000000000022147c	mov	x0, x19
0000000000221480	ldp	x29, x30, [sp, #0x10]
0000000000221484	ldp	x20, x19, [sp], #0x20
0000000000221488	b	0x888db8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEc
000000000022148c	adrp	x1, 1780 ; 0x915000
0000000000221490	add	x1, x1, #0x4ad ; literal pool for: "a"
0000000000221494	mov	x0, x19
0000000000221498	ldp	x29, x30, [sp, #0x10]
000000000022149c	ldp	x20, x19, [sp], #0x20
00000000002214a0	b	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002214a4	ldr	x8, [x19]
00000000002214a8	ldrb	w8, [x8]
00000000002214ac	sub	w9, w8, #0x61
00000000002214b0	cmp	w9, #0x19
00000000002214b4	b.lo	0x221474
00000000002214b8	mov	w0, #0x3fe
00000000002214bc	ldp	x29, x30, [sp, #0x10]
00000000002214c0	ldp	x20, x19, [sp], #0x20
00000000002214c4	b	__Z16ThrowSNExceptioni
```

### `SNHydrideNumberingChoice::~SNHydrideNumberingChoice()`

- **符号原名**：`__ZN24SNHydrideNumberingChoiceD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
0000000000221c74	stp	x20, x19, [sp, #-0x20]!
0000000000221c78	stp	x29, x30, [sp, #0x10]
0000000000221c7c	add	x29, sp, #0x10
0000000000221c80	mov	x19, x0
0000000000221c84	adrp	x8, 1953 ; 0x9c2000
0000000000221c88	add	x8, x8, #0xb80
0000000000221c8c	str	x8, [x0]
0000000000221c90	add	x0, x0, #0x1a8
0000000000221c94	ldr	x1, [x19, #0x1b0]
0000000000221c98	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000221c9c	add	x0, x19, #0x190
0000000000221ca0	ldr	x1, [x19, #0x198]
0000000000221ca4	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000221ca8	add	x0, x19, #0x178
0000000000221cac	ldr	x1, [x19, #0x180]
0000000000221cb0	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000221cb4	add	x0, x19, #0x160
0000000000221cb8	ldr	x1, [x19, #0x168]
0000000000221cbc	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000221cc0	add	x0, x19, #0x148
0000000000221cc4	ldr	x1, [x19, #0x150]
0000000000221cc8	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000221ccc	add	x0, x19, #0x130
0000000000221cd0	ldr	x1, [x19, #0x138]
0000000000221cd4	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000221cd8	add	x0, x19, #0xd8
0000000000221cdc	bl	__ZN5ccSetD1Ev
0000000000221ce0	add	x0, x19, #0x80
0000000000221ce4	bl	__ZN5ccSetD1Ev
0000000000221ce8	add	x0, x19, #0x28
0000000000221cec	bl	__ZN5ccSetD1Ev
0000000000221cf0	ldr	x0, [x19, #0x8]
0000000000221cf4	cbz	x0, 0x221d00
0000000000221cf8	str	x0, [x19, #0x10]
0000000000221cfc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000221d00	mov	x0, x19
0000000000221d04	ldp	x29, x30, [sp, #0x10]
0000000000221d08	ldp	x20, x19, [sp], #0x20
0000000000221d0c	ret
```

### `SNHydrideNumberingChoice::operator<(SNHydrideNumberingChoice const&) const`

- **符号原名**：`__ZNK24SNHydrideNumberingChoiceltERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000021c28c	ldp	x8, x9, [x0, #0x8]
000000000021c290	sub	x12, x9, x8
000000000021c294	asr	x9, x12, #2
000000000021c298	ldp	x10, x11, [x1, #0x8]
000000000021c29c	sub	x11, x11, x10
000000000021c2a0	asr	x11, x11, #2
000000000021c2a4	cmp	x11, x12, asr #2
000000000021c2a8	csel	x12, x11, x9, lo
000000000021c2ac	cbz	x12, 0x21c2d0
000000000021c2b0	ldr	w13, [x8]
000000000021c2b4	ldr	w14, [x10]
000000000021c2b8	cmp	w13, w14
000000000021c2bc	b.ne	0x21c2dc
000000000021c2c0	add	x10, x10, #0x4
000000000021c2c4	add	x8, x8, #0x4
000000000021c2c8	subs	x12, x12, #0x1
000000000021c2cc	b.ne	0x21c2b0
000000000021c2d0	cmp	x9, x11
000000000021c2d4	cset	w0, lo
000000000021c2d8	ret
000000000021c2dc	cset	w0, lt
000000000021c2e0	ret
```

### `SNHydrideNumberingChoice::operator==(SNHydrideNumberingChoice const&) const`

- **符号原名**：`__ZNK24SNHydrideNumberingChoiceeqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000242a90	stp	x29, x30, [sp, #-0x10]!
0000000000242a94	mov	x29, sp
0000000000242a98	ldp	x0, x8, [x0, #0x8]
0000000000242a9c	sub	x2, x8, x0
0000000000242aa0	ldp	x1, x8, [x1, #0x8]
0000000000242aa4	sub	x8, x8, x1
0000000000242aa8	cmp	x2, x8
0000000000242aac	b.ne	0x242ac0
0000000000242ab0	bl	0x88967c ; symbol stub for: _memcmp
0000000000242ab4	cmp	w0, #0x0
0000000000242ab8	cset	w0, eq
0000000000242abc	b	0x242ac4
0000000000242ac0	mov	w0, #0x0
0000000000242ac4	ldp	x29, x30, [sp], #0x10
0000000000242ac8	ret
```

### `SNHydrideNumberingChoice::~SNHydrideNumberingChoice()`

- **符号原名**：`__ZN24SNHydrideNumberingChoiceD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000221c60	stp	x29, x30, [sp, #-0x10]!
0000000000221c64	mov	x29, sp
0000000000221c68	bl	__ZN24SNHydrideNumberingChoiceD2Ev
0000000000221c6c	ldp	x29, x30, [sp], #0x10
0000000000221c70	b	0x889280 ; symbol stub for: __ZdlPv
```


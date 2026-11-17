# 类反汇编规范：`FragmentSpreader`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FragmentSpreader::FragmentSpreader(ccMolecule&, ccSet const&, double, double, bool)` | 72 | Complex |
| `FragmentSpreader::Initialize()` | 212 | Complex |
| `FragmentSpreader::FragmentSpreader(ccMolecule&, ccSet const&, double, double, bool)` | 1 | Trivial/Inline |
| `FragmentSpreader::FragmentSpreader(ccMolecule&, std::__1::vector<ccSet, std::__1::allocator<ccSet>> const&, std::__1::map<ccSet, ccRect2D, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, ccRect2D>>>&, double, double, bool)` | 97 | Complex |
| `FragmentSpreader::FragmentSpreader(ccMolecule&, std::__1::vector<ccSet, std::__1::allocator<ccSet>> const&, std::__1::map<ccSet, ccRect2D, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, ccRect2D>>>&, double, double, bool)` | 1 | Trivial/Inline |
| `FragmentSpreader::ConsolidateFragmentsByProperty(ccMoleculeProperty*, int)` | 230 | Complex |
| `FragmentSpreader::SpreadFragments()` | 110 | Complex |
| `FragmentSpreader::GetOverallBounds() const` | 63 | Complex |
| `FragmentSpreader::~FragmentSpreader()` | 17 | Medium |
| `FragmentSpreader::PositionFragmentBeside(ccRect2D const&, ccSet const&)` | 42 | Complex |
| `FragmentSpreader::MaxHeight(std::__1::__wrap_iter<ccSet const*>, std::__1::__wrap_iter<ccSet const*>)` | 38 | Complex |
| `FragmentSpreader::TotalWidth(std::__1::__wrap_iter<ccSet const*>, std::__1::__wrap_iter<ccSet const*>)` | 45 | Complex |
| `FragmentSpreader::TotalHeight(std::__1::__wrap_iter<ccSet const*>, std::__1::__wrap_iter<ccSet const*>)` | 45 | Complex |
| `FragmentSpreader::MoveFragment(ccPoint2D const&, ccSet const&)` | 35 | Complex |
| `FragmentSpreader::PositionFragmentBelow(ccRect2D const&, ccSet const&)` | 42 | Complex |
| `FragmentSpreader::MakeColumnOfFragments(std::__1::__wrap_iter<ccSet const*>, std::__1::__wrap_iter<ccSet const*>)` | 520 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FragmentSpreader::MakeColumnOfFragments(std::__1::__wrap_iter<ccSet const*>, std::__1::__wrap_iter<ccSet const*>)`

- **符号原名**：`__ZN16FragmentSpreader21MakeColumnOfFragmentsENSt3__111__wrap_iterIPK5ccSetEES5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：520 行

```asm
00000000005638e0	sub	sp, sp, #0x1f0
00000000005638e4	stp	d15, d14, [sp, #0x150]
00000000005638e8	stp	d13, d12, [sp, #0x160]
00000000005638ec	stp	d11, d10, [sp, #0x170]
00000000005638f0	stp	d9, d8, [sp, #0x180]
00000000005638f4	stp	x28, x27, [sp, #0x190]
00000000005638f8	stp	x26, x25, [sp, #0x1a0]
00000000005638fc	stp	x24, x23, [sp, #0x1b0]
0000000000563900	stp	x22, x21, [sp, #0x1c0]
0000000000563904	stp	x20, x19, [sp, #0x1d0]
0000000000563908	stp	x29, x30, [sp, #0x1e0]
000000000056390c	add	x29, sp, #0x1e0
0000000000563910	mov	x19, x2
0000000000563914	mov	x20, x1
0000000000563918	mov	x21, x0
000000000056391c	bl	__ZN16FragmentSpreader11TotalHeightENSt3__111__wrap_iterIPK5ccSetEES5_
0000000000563920	fmov	d8, d0
0000000000563924	add	x22, x21, #0x28
0000000000563928	str	x20, [sp, #0x70]
000000000056392c	adrp	x2, 1089 ; 0x9a4000
0000000000563930	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000563934	add	x25, sp, #0x70
0000000000563938	add	x3, sp, #0x70
000000000056393c	sub	x4, x29, #0xb8
0000000000563940	mov	x0, x22
0000000000563944	mov	x1, x20
0000000000563948	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000056394c	ldur	q0, [x0, #0x78]
0000000000563950	ldur	q1, [x0, #0x88]
0000000000563954	stp	q0, q1, [x29, #-0xe0]
0000000000563958	add	x23, x20, #0x58
000000000056395c	cmp	x23, x19
0000000000563960	b.eq	0x564088
0000000000563964	ldr	x9, [x21, #0x40]
0000000000563968	add	x24, x25, #0x28
000000000056396c	add	x8, x25, #0x40
0000000000563970	stp	x8, x9, [sp, #0x10]
0000000000563974	mov	w28, #0x1
0000000000563978	adrp	x25, 1089 ; 0x9a4000
000000000056397c	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000563980	fmov	d10, #0.50000000
0000000000563984	adrp	x8, 1029 ; 0x968000
0000000000563988	ldr	d12, [x8, #0x548]
000000000056398c	adrp	x8, 1022 ; 0x961000
0000000000563990	ldr	d13, [x8, #0xdc0]
0000000000563994	adrp	x8, 1013 ; 0x958000
0000000000563998	ldr	d14, [x8, #0x8b0]
000000000056399c	adrp	x8, 1029 ; 0x968000
00000000005639a0	ldr	d0, [x8, #0x550]
00000000005639a4	str	d0, [sp, #0x8]
00000000005639a8	mov	x26, x20
00000000005639ac	add	x26, x26, #0xb0
00000000005639b0	cmp	x26, x19
00000000005639b4	b.eq	0x563a18
00000000005639b8	str	x26, [sp, #0x70]
00000000005639bc	add	x3, sp, #0x70
00000000005639c0	sub	x4, x29, #0xb8
00000000005639c4	mov	x0, x22
00000000005639c8	mov	x1, x26
00000000005639cc	mov	x2, x25
00000000005639d0	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005639d4	ldr	d0, [x0, #0x90]
00000000005639d8	ldr	d1, [x0, #0x80]
00000000005639dc	fsub	d9, d0, d1
00000000005639e0	str	x23, [sp, #0x70]
00000000005639e4	add	x3, sp, #0x70
00000000005639e8	sub	x4, x29, #0xb8
00000000005639ec	mov	x0, x22
00000000005639f0	mov	x1, x23
00000000005639f4	mov	x2, x25
00000000005639f8	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005639fc	ldr	d0, [x0, #0x90]
0000000000563a00	ldr	d1, [x0, #0x80]
0000000000563a04	fsub	d0, d0, d1
0000000000563a08	fmul	d0, d0, d14
0000000000563a0c	fcmp	d9, d0
0000000000563a10	cset	w27, mi
0000000000563a14	b	0x563a1c
0000000000563a18	mov	w27, #0x1
0000000000563a1c	mov	x0, x21
0000000000563a20	mov	x1, x23
0000000000563a24	mov	x2, x19
0000000000563a28	bl	__ZN16FragmentSpreader10TotalWidthENSt3__111__wrap_iterIPK5ccSetEES5_
0000000000563a2c	fmov	d9, d0
0000000000563a30	ldp	d0, d1, [x21, #0x10]
0000000000563a34	fadd	d2, d0, d1
0000000000563a38	fcmp	d8, d2
0000000000563a3c	b.pl	0x563b38
0000000000563a40	cmp	x26, x19
0000000000563a44	b.eq	0x563bd0
0000000000563a48	ldr	x8, [sp, #0x18]
0000000000563a4c	cmp	x8, x20
0000000000563a50	b.eq	0x563a80
0000000000563a54	ldur	d0, [x29, #-0xd0]
0000000000563a58	ldur	d1, [x29, #-0xe0]
0000000000563a5c	fsub	d0, d0, d1
0000000000563a60	ldr	d1, [x21, #0x18]
0000000000563a64	fmul	d1, d1, d10
0000000000563a68	fadd	d0, d0, d1
0000000000563a6c	ldr	d1, [x21, #0x68]
0000000000563a70	ldr	d2, [x21, #0x58]
0000000000563a74	fsub	d1, d1, d2
0000000000563a78	fcmp	d0, d1
0000000000563a7c	b.gt	0x56408c
0000000000563a80	str	x23, [sp, #0x70]
0000000000563a84	add	x3, sp, #0x70
0000000000563a88	sub	x4, x29, #0xb8
0000000000563a8c	mov	x0, x22
0000000000563a90	mov	x1, x23
0000000000563a94	mov	x2, x25
0000000000563a98	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563a9c	ldr	d0, [x0, #0x90]
0000000000563aa0	ldr	d1, [x0, #0x80]
0000000000563aa4	fsub	d0, d0, d1
0000000000563aa8	ldr	d1, [x21, #0x18]
0000000000563aac	fmul	d1, d1, d10
0000000000563ab0	fadd	d0, d0, d1
0000000000563ab4	ldur	d1, [x29, #-0xc8]
0000000000563ab8	ldur	d2, [x29, #-0xd8]
0000000000563abc	fsub	d1, d1, d2
0000000000563ac0	fcmp	d0, d1
0000000000563ac4	b.gt	0x563d48
0000000000563ac8	ldr	x8, [sp, #0x18]
0000000000563acc	cmp	x8, x20
0000000000563ad0	b.eq	0x563cc0
0000000000563ad4	str	x23, [sp, #0x70]
0000000000563ad8	add	x3, sp, #0x70
0000000000563adc	sub	x4, x29, #0xb8
0000000000563ae0	mov	x0, x22
0000000000563ae4	mov	x1, x23
0000000000563ae8	mov	x2, x25
0000000000563aec	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563af0	ldr	d0, [x0, #0x90]
0000000000563af4	ldr	d1, [x0, #0x80]
0000000000563af8	fsub	d11, d0, d1
0000000000563afc	str	x26, [sp, #0x70]
0000000000563b00	add	x3, sp, #0x70
0000000000563b04	sub	x4, x29, #0xb8
0000000000563b08	mov	x0, x22
0000000000563b0c	mov	x1, x26
0000000000563b10	mov	x2, x25
0000000000563b14	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563b18	ldr	d0, [x0, #0x90]
0000000000563b1c	ldr	d1, [x0, #0x80]
0000000000563b20	fsub	d0, d0, d1
0000000000563b24	fadd	d2, d11, d0
0000000000563b28	ldur	d0, [x29, #-0xc8]
0000000000563b2c	ldur	d1, [x29, #-0xd8]
0000000000563b30	fsub	d3, d0, d1
0000000000563b34	b	0x563d40
0000000000563b38	ldur	d2, [x29, #-0xc8]
0000000000563b3c	ldur	d3, [x29, #-0xd8]
0000000000563b40	fsub	d11, d2, d3
0000000000563b44	fmul	d2, d11, d12
0000000000563b48	fcmp	d9, d2
0000000000563b4c	b.mi	0x563b78
0000000000563b50	ldur	d2, [x29, #-0xd0]
0000000000563b54	ldur	d3, [x29, #-0xe0]
0000000000563b58	fsub	d15, d2, d3
0000000000563b5c	ldr	x8, [sp, #0x18]
0000000000563b60	cmp	x8, x20
0000000000563b64	b.eq	0x563bdc
0000000000563b68	fmul	d1, d1, d10
0000000000563b6c	fadd	d1, d1, d15
0000000000563b70	fcmp	d1, d0
0000000000563b74	b.le	0x563bdc
0000000000563b78	ldrb	w8, [x21, #0x20]
0000000000563b7c	cbnz	w8, 0x563c4c
0000000000563b80	ldur	d0, [x29, #-0xd0]
0000000000563b84	ldur	d1, [x29, #-0xe0]
0000000000563b88	fsub	d0, d0, d1
0000000000563b8c	ldr	d1, [x21, #0x18]
0000000000563b90	fadd	d9, d0, d1
0000000000563b94	str	x23, [sp, #0x70]
0000000000563b98	add	x3, sp, #0x70
0000000000563b9c	sub	x4, x29, #0xb8
0000000000563ba0	mov	x0, x22
0000000000563ba4	mov	x1, x23
0000000000563ba8	mov	x2, x25
0000000000563bac	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563bb0	ldr	d0, [x0, #0x88]
0000000000563bb4	ldr	d1, [x0, #0x78]
0000000000563bb8	fsub	d0, d0, d1
0000000000563bbc	fadd	d0, d9, d0
0000000000563bc0	ldr	d1, [x21, #0x10]
0000000000563bc4	fcmp	d0, d1
0000000000563bc8	b.pl	0x563c4c
0000000000563bcc	b	0x563d48
0000000000563bd0	ldrb	w8, [x21, #0x20]
0000000000563bd4	cbz	w8, 0x563d48
0000000000563bd8	b	0x56408c
0000000000563bdc	mov	x0, x21
0000000000563be0	mov	x1, x23
0000000000563be4	mov	x2, x19
0000000000563be8	bl	__ZN16FragmentSpreader9MaxHeightENSt3__111__wrap_iterIPK5ccSetEES5_
0000000000563bec	fadd	d0, d15, d0
0000000000563bf0	ldr	d1, [x21, #0x18]
0000000000563bf4	fadd	d0, d0, d1
0000000000563bf8	fdiv	d0, d11, d0
0000000000563bfc	fmov	d1, #1.50000000
0000000000563c00	fcmp	d0, d1
0000000000563c04	b.gt	0x563a40
0000000000563c08	cmp	w28, #0x2
0000000000563c0c	b.lo	0x563c44
0000000000563c10	ldur	d0, [x29, #-0xc8]
0000000000563c14	ldur	d1, [x29, #-0xd8]
0000000000563c18	fsub	d0, d0, d1
0000000000563c1c	fcmp	d9, d0
0000000000563c20	b.hi	0x563c44
0000000000563c24	mov	x0, x21
0000000000563c28	mov	x1, x23
0000000000563c2c	mov	x2, x19
0000000000563c30	bl	__ZN16FragmentSpreader9MaxHeightENSt3__111__wrap_iterIPK5ccSetEES5_
0000000000563c34	fmov	d1, #0.75000000
0000000000563c38	fmul	d0, d0, d1
0000000000563c3c	fcmp	d9, d0
0000000000563c40	b.gt	0x563a40
0000000000563c44	ldrb	w8, [x21, #0x20]
0000000000563c48	cbz	w8, 0x564038
0000000000563c4c	ldr	x8, [sp, #0x18]
0000000000563c50	cmp	x8, x20
0000000000563c54	b.eq	0x56408c
0000000000563c58	ldur	d0, [x29, #-0xd0]
0000000000563c5c	ldur	d1, [x29, #-0xe0]
0000000000563c60	fsub	d0, d0, d1
0000000000563c64	ldr	d1, [x21, #0x10]
0000000000563c68	fmul	d1, d1, d13
0000000000563c6c	fcmp	d0, d1
0000000000563c70	b.pl	0x56408c
0000000000563c74	str	x23, [sp, #0x70]
0000000000563c78	add	x3, sp, #0x70
0000000000563c7c	sub	x4, x29, #0xb8
0000000000563c80	mov	x0, x22
0000000000563c84	mov	x1, x23
0000000000563c88	mov	x2, x25
0000000000563c8c	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563c90	ldr	d0, [x0, #0x90]
0000000000563c94	ldr	d1, [x0, #0x80]
0000000000563c98	fsub	d0, d0, d1
0000000000563c9c	ldur	d1, [x29, #-0xc8]
0000000000563ca0	ldur	d2, [x29, #-0xd8]
0000000000563ca4	fsub	d1, d1, d2
0000000000563ca8	fmul	d1, d1, d14
0000000000563cac	fcmp	d0, d1
0000000000563cb0	b.le	0x56408c
0000000000563cb4	eor	w8, w27, #0x1
0000000000563cb8	tbz	w8, #0x0, 0x563d48
0000000000563cbc	b	0x56408c
0000000000563cc0	str	x23, [sp, #0x70]
0000000000563cc4	add	x3, sp, #0x70
; ... (truncated 270 instructions)
```

### `FragmentSpreader::ConsolidateFragmentsByProperty(ccMoleculeProperty*, int)`

- **符号原名**：`__ZN16FragmentSpreader30ConsolidateFragmentsByPropertyEP18ccMoleculePropertyi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：230 行

```asm
0000000000562e74	sub	sp, sp, #0x1a0
0000000000562e78	stp	x26, x25, [sp, #0x150]
0000000000562e7c	stp	x24, x23, [sp, #0x160]
0000000000562e80	stp	x22, x21, [sp, #0x170]
0000000000562e84	stp	x20, x19, [sp, #0x180]
0000000000562e88	stp	x29, x30, [sp, #0x190]
0000000000562e8c	add	x29, sp, #0x190
0000000000562e90	mov	x21, x1
0000000000562e94	mov	x19, x0
0000000000562e98	ldp	x22, x8, [x1, #0xc0]
0000000000562e9c	cmp	x22, x8
0000000000562ea0	b.eq	0x562ec4
0000000000562ea4	add	w20, w2, #0x1
0000000000562ea8	ldr	x1, [x22], #0x8
0000000000562eac	mov	x0, x19
0000000000562eb0	mov	x2, x20
0000000000562eb4	bl	__ZN16FragmentSpreader30ConsolidateFragmentsByPropertyEP18ccMoleculePropertyi
0000000000562eb8	ldr	x8, [x21, #0xc8]
0000000000562ebc	cmp	x22, x8
0000000000562ec0	b.ne	0x562ea8
0000000000562ec4	stp	xzr, xzr, [x29, #-0x60]
0000000000562ec8	stur	xzr, [x29, #-0x50]
0000000000562ecc	mov	x20, x19
0000000000562ed0	ldp	x22, x8, [x20, #0x40]!
0000000000562ed4	cmp	x22, x8
0000000000562ed8	b.eq	0x563168
0000000000562edc	add	x21, x21, #0x10
0000000000562ee0	mov	x0, x21
0000000000562ee4	mov	x1, x22
0000000000562ee8	bl	__ZNK5ccSet8ContainsERKS_
0000000000562eec	cbz	w0, 0x562efc
0000000000562ef0	sub	x0, x29, #0x60
0000000000562ef4	mov	x1, x22
0000000000562ef8	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000562efc	add	x22, x22, #0x58
0000000000562f00	ldr	x8, [x19, #0x48]
0000000000562f04	cmp	x22, x8
0000000000562f08	b.ne	0x562ee0
0000000000562f0c	ldp	x1, x8, [x29, #-0x60]
0000000000562f10	cmp	x1, x8
0000000000562f14	b.eq	0x563168
0000000000562f18	sub	x8, x8, x1
0000000000562f1c	asr	x9, x8, #3
0000000000562f20	mov	x10, #0x8ba3
0000000000562f24	movk	x10, #0xba2e, lsl #16
0000000000562f28	movk	x10, #0xa2e8, lsl #32
0000000000562f2c	movk	x10, #0x2e8b, lsl #48
0000000000562f30	mul	x9, x9, x10
0000000000562f34	cmp	x9, #0x2
0000000000562f38	b.lo	0x562f94
0000000000562f3c	ldr	x1, [x19]
0000000000562f40	add	x22, x19, #0x28
0000000000562f44	ldp	d0, d1, [x19, #0x10]
0000000000562f48	ldrb	w4, [x19, #0x20]
0000000000562f4c	add	x0, sp, #0xb0
0000000000562f50	sub	x2, x29, #0x60
0000000000562f54	mov	x3, x22
0000000000562f58	bl	__ZN16FragmentSpreaderC2ER10ccMoleculeRKNSt3__16vectorI5ccSetNS2_9allocatorIS4_EEEERNS2_3mapIS4_8ccRect2DNS2_4lessIS4_EENS5_INS2_4pairIKS4_SB_EEEEEEddb
0000000000562f5c	add	x0, sp, #0xb0
0000000000562f60	bl	__ZN16FragmentSpreader15SpreadFragmentsEv
0000000000562f64	add	x0, sp, #0x58
0000000000562f68	mov	w1, #-0x1
0000000000562f6c	bl	__ZN5ccSetC1Ei
0000000000562f70	ldur	x23, [x29, #-0x60]
0000000000562f74	ldur	x8, [x29, #-0x58]
0000000000562f78	cmp	x23, x8
0000000000562f7c	b.eq	0x563010
0000000000562f80	add	x0, sp, #0x58
0000000000562f84	mov	x1, x23
0000000000562f88	bl	__ZN5ccSetpLERKS_
0000000000562f8c	add	x23, x23, #0x58
0000000000562f90	b	0x562f74
0000000000562f94	cmp	x8, #0x58
0000000000562f98	b.ne	0x563168
0000000000562f9c	add	x20, x19, #0x28
0000000000562fa0	str	x1, [sp, #0x58]
0000000000562fa4	adrp	x2, 1090 ; 0x9a4000
0000000000562fa8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000562fac	add	x3, sp, #0x58
0000000000562fb0	add	x4, sp, #0x20
0000000000562fb4	mov	x0, x20
0000000000562fb8	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000562fbc	ldur	q0, [x0, #0x78]
0000000000562fc0	ldur	q1, [x0, #0x88]
0000000000562fc4	stp	q0, q1, [sp, #0xb0]
0000000000562fc8	stp	xzr, xzr, [sp, #0xd0]
0000000000562fcc	ldr	x0, [x19]
0000000000562fd0	add	x1, sp, #0xb0
0000000000562fd4	movi	d0, #0000000000000000
0000000000562fd8	mov	x2, #0x0
0000000000562fdc	bl	__Z25ExtendBoundsForOneBracketRK10ccMoleculeR11ccExtents3DdP8ccRect2D
0000000000562fe0	ldur	x1, [x29, #-0x60]
0000000000562fe4	str	x1, [sp, #0x58]
0000000000562fe8	adrp	x2, 1090 ; 0x9a4000
0000000000562fec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000562ff0	add	x3, sp, #0x58
0000000000562ff4	add	x4, sp, #0x20
0000000000562ff8	mov	x0, x20
0000000000562ffc	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563000	ldp	q0, q1, [sp, #0xb0]
0000000000563004	stur	q0, [x0, #0x78]
0000000000563008	stur	q1, [x0, #0x88]
000000000056300c	b	0x563168
0000000000563010	mov	x8, sp
0000000000563014	add	x0, sp, #0xb0
0000000000563018	bl	__ZNK16FragmentSpreader16GetOverallBoundsEv
000000000056301c	ldp	q0, q1, [sp]
0000000000563020	stp	q0, q1, [sp, #0x20]
0000000000563024	stp	xzr, xzr, [sp, #0x40]
0000000000563028	ldr	x0, [x19]
000000000056302c	add	x1, sp, #0x20
0000000000563030	movi	d0, #0000000000000000
0000000000563034	mov	x2, #0x0
0000000000563038	bl	__Z25ExtendBoundsForOneBracketRK10ccMoleculeR11ccExtents3DdP8ccRect2D
000000000056303c	add	x8, sp, #0x58
0000000000563040	str	x8, [sp]
0000000000563044	adrp	x2, 1089 ; 0x9a4000
0000000000563048	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000056304c	add	x1, sp, #0x58
0000000000563050	mov	x3, sp
0000000000563054	sub	x4, x29, #0x48
0000000000563058	mov	x0, x22
000000000056305c	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563060	ldp	q0, q1, [sp, #0x20]
0000000000563064	stur	q0, [x0, #0x78]
0000000000563068	stur	q1, [x0, #0x88]
000000000056306c	stp	xzr, xzr, [sp]
0000000000563070	str	xzr, [sp, #0x10]
0000000000563074	mov	x0, sp
0000000000563078	add	x1, sp, #0x58
000000000056307c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000563080	ldp	x23, x8, [x19, #0x40]
0000000000563084	cmp	x23, x8
0000000000563088	b.eq	0x563100
000000000056308c	add	x25, x19, #0x30
0000000000563090	mov	x0, x21
0000000000563094	mov	x1, x23
0000000000563098	bl	__ZNK5ccSet8ContainsERKS_
000000000056309c	tbz	w0, #0x0, 0x5630e4
00000000005630a0	mov	x0, x22
00000000005630a4	mov	x1, x23
00000000005630a8	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE4findIS2_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
00000000005630ac	cmp	x25, x0
00000000005630b0	b.eq	0x5630f0
00000000005630b4	mov	x0, x22
00000000005630b8	mov	x1, x23
00000000005630bc	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE4findIS2_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
00000000005630c0	mov	x24, x0
00000000005630c4	mov	x0, x22
00000000005630c8	mov	x1, x24
00000000005630cc	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
00000000005630d0	add	x0, x24, #0x20
00000000005630d4	bl	__ZN5ccSetD1Ev
00000000005630d8	mov	x0, x24
00000000005630dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005630e0	b	0x5630f0
00000000005630e4	mov	x0, sp
00000000005630e8	mov	x1, x23
00000000005630ec	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000005630f0	add	x23, x23, #0x58
00000000005630f4	ldr	x8, [x19, #0x48]
00000000005630f8	cmp	x23, x8
00000000005630fc	b.ne	0x563090
0000000000563100	mov	x19, sp
0000000000563104	cmp	x20, x19
0000000000563108	b.eq	0x563134
000000000056310c	ldp	x1, x2, [sp]
0000000000563110	sub	x8, x2, x1
0000000000563114	asr	x8, x8, #3
0000000000563118	mov	x9, #0x8ba3
000000000056311c	movk	x9, #0xba2e, lsl #16
0000000000563120	movk	x9, #0xa2e8, lsl #32
0000000000563124	movk	x9, #0x2e8b, lsl #48
0000000000563128	mul	x3, x8, x9
000000000056312c	mov	x0, x20
0000000000563130	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000563134	stur	x19, [x29, #-0x48]
0000000000563138	sub	x0, x29, #0x48
000000000056313c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000563140	add	x0, sp, #0x58
0000000000563144	bl	__ZN5ccSetD1Ev
0000000000563148	add	x19, sp, #0xb0
000000000056314c	add	x8, x19, #0x40
0000000000563150	str	x8, [sp, #0x58]
0000000000563154	add	x0, sp, #0x58
0000000000563158	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000056315c	add	x0, x19, #0x28
0000000000563160	ldr	x1, [sp, #0xe0]
0000000000563164	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000563168	sub	x8, x29, #0x60
000000000056316c	str	x8, [sp, #0xb0]
0000000000563170	add	x0, sp, #0xb0
0000000000563174	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000563178	ldp	x29, x30, [sp, #0x190]
000000000056317c	ldp	x20, x19, [sp, #0x180]
0000000000563180	ldp	x22, x21, [sp, #0x170]
0000000000563184	ldp	x24, x23, [sp, #0x160]
0000000000563188	ldp	x26, x25, [sp, #0x150]
000000000056318c	add	sp, sp, #0x1a0
0000000000563190	ret
0000000000563194	b	0x5631f0
0000000000563198	b	0x5631f0
000000000056319c	b	0x5631f0
00000000005631a0	b	0x5631c0
00000000005631a4	b	0x5631a8
00000000005631a8	mov	x19, x0
00000000005631ac	b	0x5631e4
00000000005631b0	b	0x5631f0
00000000005631b4	b	0x5631c8
00000000005631b8	b	0x5631c0
00000000005631bc	b	0x5631c8
00000000005631c0	mov	x19, x0
00000000005631c4	b	0x5631dc
00000000005631c8	mov	x19, x0
00000000005631cc	mov	x8, sp
00000000005631d0	stur	x8, [x29, #-0x48]
00000000005631d4	sub	x0, x29, #0x48
00000000005631d8	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005631dc	add	x0, sp, #0x58
00000000005631e0	bl	__ZN5ccSetD1Ev
00000000005631e4	add	x0, sp, #0xb0
00000000005631e8	bl	__ZN16FragmentSpreaderD1Ev
00000000005631ec	b	0x5631f4
00000000005631f0	mov	x19, x0
00000000005631f4	sub	x8, x29, #0x60
00000000005631f8	str	x8, [sp, #0xb0]
00000000005631fc	add	x0, sp, #0xb0
0000000000563200	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000563204	mov	x0, x19
0000000000563208	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `FragmentSpreader::Initialize()`

- **符号原名**：`__ZN16FragmentSpreader10InitializeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：212 行

```asm
0000000000562998	sub	sp, sp, #0xa0
000000000056299c	stp	d11, d10, [sp, #0x40]
00000000005629a0	stp	d9, d8, [sp, #0x50]
00000000005629a4	stp	x24, x23, [sp, #0x60]
00000000005629a8	stp	x22, x21, [sp, #0x70]
00000000005629ac	stp	x20, x19, [sp, #0x80]
00000000005629b0	stp	x29, x30, [sp, #0x90]
00000000005629b4	add	x29, sp, #0x90
00000000005629b8	mov	x19, x0
00000000005629bc	add	x20, x0, #0x28
00000000005629c0	ldr	x8, [x0, #0x38]
00000000005629c4	cbz	x8, 0x562c50
00000000005629c8	ldp	x0, x1, [x19, #0x40]
00000000005629cc	subs	x8, x1, x0
00000000005629d0	asr	x8, x8, #3
00000000005629d4	mov	x24, #0x8ba3
00000000005629d8	movk	x24, #0xba2e, lsl #16
00000000005629dc	movk	x24, #0xa2e8, lsl #32
00000000005629e0	movk	x24, #0x2e8b, lsl #48
00000000005629e4	mul	x8, x8, x24
00000000005629e8	clz	x8, x8
00000000005629ec	mov	w9, #0x7e
00000000005629f0	sub	x8, x9, x8, lsl #1
00000000005629f4	str	x20, [sp]
00000000005629f8	cmp	x1, x0
00000000005629fc	csel	x3, xzr, x8, eq
0000000000562a00	mov	x2, sp
0000000000562a04	mov	w4, #0x1
0000000000562a08	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER29CompareFragsByWidthDescendingP5ccSetLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
0000000000562a0c	ldp	x21, x8, [x19, #0x40]
0000000000562a10	add	x9, x21, #0x58
0000000000562a14	cmp	x9, x8
0000000000562a18	b.eq	0x562a6c
0000000000562a1c	adrp	x22, 1090 ; 0x9a4000
0000000000562a20	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000562a24	add	x23, x21, #0x58
0000000000562a28	str	x21, [sp]
0000000000562a2c	mov	x3, sp
0000000000562a30	add	x4, sp, #0x38
0000000000562a34	mov	x0, x20
0000000000562a38	mov	x1, x21
0000000000562a3c	mov	x2, x22
0000000000562a40	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000562a44	add	x1, x0, #0x78
0000000000562a48	mov	x0, x19
0000000000562a4c	mov	x2, x23
0000000000562a50	bl	__ZN16FragmentSpreader22PositionFragmentBesideERK8ccRect2DRK5ccSet
0000000000562a54	ldr	x8, [x19, #0x48]
0000000000562a58	add	x9, x21, #0xb0
0000000000562a5c	mov	x21, x23
0000000000562a60	cmp	x9, x8
0000000000562a64	b.ne	0x562a24
0000000000562a68	ldr	x21, [x19, #0x40]
0000000000562a6c	str	x21, [sp]
0000000000562a70	adrp	x2, 1090 ; 0x9a4000
0000000000562a74	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000562a78	mov	x3, sp
0000000000562a7c	add	x4, sp, #0x38
0000000000562a80	mov	x0, x20
0000000000562a84	mov	x1, x21
0000000000562a88	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000562a8c	ldur	q0, [x0, #0x78]
0000000000562a90	ldur	q1, [x0, #0x88]
0000000000562a94	stur	q1, [x19, #0x68]
0000000000562a98	stur	q0, [x19, #0x58]
0000000000562a9c	ldp	x1, x2, [x19, #0x40]
0000000000562aa0	mov	x0, x19
0000000000562aa4	bl	__ZN16FragmentSpreader9MaxHeightENSt3__111__wrap_iterIPK5ccSetEES5_
0000000000562aa8	ldr	d1, [x19, #0x10]
0000000000562aac	fcmp	d1, d0
0000000000562ab0	fcsel	d0, d0, d1, mi
0000000000562ab4	str	d0, [x19, #0x10]
0000000000562ab8	ldp	x22, x8, [x19, #0x40]
0000000000562abc	sub	x9, x8, x22
0000000000562ac0	asr	x9, x9, #3
0000000000562ac4	mul	x9, x9, x24
0000000000562ac8	cmp	x9, #0x4
0000000000562acc	b.lo	0x562c30
0000000000562ad0	ldrb	w9, [x19, #0x20]
0000000000562ad4	cbnz	w9, 0x562c30
0000000000562ad8	cmp	x22, x8
0000000000562adc	b.eq	0x562c30
0000000000562ae0	adrp	x21, 1090 ; 0x9a4000
0000000000562ae4	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000562ae8	fmov	d8, #0.75000000
0000000000562aec	fmov	d9, #-0.50000000
0000000000562af0	mov	x23, x8
0000000000562af4	cmp	x22, x8
0000000000562af8	b.eq	0x562c20
0000000000562afc	mov	w24, #0x0
0000000000562b00	mov	x23, x22
0000000000562b04	str	x23, [sp]
0000000000562b08	mov	x3, sp
0000000000562b0c	add	x4, sp, #0x38
0000000000562b10	mov	x0, x20
0000000000562b14	mov	x1, x23
0000000000562b18	mov	x2, x21
0000000000562b1c	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000562b20	ldr	d0, [x0, #0x90]
0000000000562b24	ldr	d1, [x0, #0x80]
0000000000562b28	fsub	d10, d0, d1
0000000000562b2c	str	x22, [sp]
0000000000562b30	mov	x3, sp
0000000000562b34	add	x4, sp, #0x38
0000000000562b38	mov	x0, x20
0000000000562b3c	mov	x1, x22
0000000000562b40	mov	x2, x21
0000000000562b44	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000562b48	ldr	d0, [x0, #0x90]
0000000000562b4c	ldr	d1, [x0, #0x80]
0000000000562b50	fsub	d0, d0, d1
0000000000562b54	fmul	d0, d0, d8
0000000000562b58	fcmp	d10, d0
0000000000562b5c	b.lt	0x562bd0
0000000000562b60	str	x23, [sp]
0000000000562b64	mov	x3, sp
0000000000562b68	add	x4, sp, #0x38
0000000000562b6c	mov	x0, x20
0000000000562b70	mov	x1, x23
0000000000562b74	mov	x2, x21
0000000000562b78	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000562b7c	ldr	d0, [x0, #0x88]
0000000000562b80	ldr	d1, [x0, #0x78]
0000000000562b84	fsub	d10, d0, d1
0000000000562b88	str	x22, [sp]
0000000000562b8c	mov	x3, sp
0000000000562b90	add	x4, sp, #0x38
0000000000562b94	mov	x0, x20
0000000000562b98	mov	x1, x22
0000000000562b9c	mov	x2, x21
0000000000562ba0	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000562ba4	ldr	d0, [x0, #0x88]
0000000000562ba8	ldr	d1, [x0, #0x78]
0000000000562bac	fsub	d0, d0, d1
0000000000562bb0	fmul	d0, d0, d8
0000000000562bb4	fcmp	d10, d0
0000000000562bb8	b.lt	0x562bd0
0000000000562bbc	add	x23, x23, #0x58
0000000000562bc0	add	w24, w24, #0x1
0000000000562bc4	ldr	x8, [x19, #0x48]
0000000000562bc8	cmp	x23, x8
0000000000562bcc	b.ne	0x562b04
0000000000562bd0	cmp	w24, #0x3
0000000000562bd4	b.lo	0x562c20
0000000000562bd8	scvtf	d0, w24
0000000000562bdc	fsqrt	d0, d0
0000000000562be0	fcvtzs	w8, d0
0000000000562be4	mul	w9, w8, w8
0000000000562be8	cmp	w9, w24
0000000000562bec	cinc	w8, w8, ne
0000000000562bf0	scvtf	d10, w8
0000000000562bf4	mov	x0, x19
0000000000562bf8	mov	x1, x22
0000000000562bfc	mov	x2, x23
0000000000562c00	bl	__ZN16FragmentSpreader9MaxHeightENSt3__111__wrap_iterIPK5ccSetEES5_
0000000000562c04	ldp	d2, d1, [x19, #0x10]
0000000000562c08	fadd	d0, d0, d1
0000000000562c0c	fmul	d1, d1, d9
0000000000562c10	fmadd	d0, d10, d0, d1
0000000000562c14	fcmp	d2, d0
0000000000562c18	fcsel	d0, d0, d2, mi
0000000000562c1c	str	d0, [x19, #0x10]
0000000000562c20	ldr	x8, [x19, #0x48]
0000000000562c24	mov	x22, x23
0000000000562c28	cmp	x23, x8
0000000000562c2c	b.ne	0x562af0
0000000000562c30	ldp	x29, x30, [sp, #0x90]
0000000000562c34	ldp	x20, x19, [sp, #0x80]
0000000000562c38	ldp	x22, x21, [sp, #0x70]
0000000000562c3c	ldp	x24, x23, [sp, #0x60]
0000000000562c40	ldp	d9, d8, [sp, #0x50]
0000000000562c44	ldp	d11, d10, [sp, #0x40]
0000000000562c48	add	sp, sp, #0xa0
0000000000562c4c	ret
0000000000562c50	ldp	x21, x8, [x19, #0x40]
0000000000562c54	cmp	x21, x8
0000000000562c58	b.eq	0x562cbc
0000000000562c5c	adrp	x22, 1090 ; 0x9a4000
0000000000562c60	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000562c64	movi.2d	v0, #0000000000000000
0000000000562c68	stp	q0, q0, [sp, #0x10]
0000000000562c6c	str	q0, [sp]
0000000000562c70	ldr	x0, [x19]
0000000000562c74	mov	x1, sp
0000000000562c78	mov	x2, x21
0000000000562c7c	mov	w3, #0x0
0000000000562c80	bl	__Z22ccSmallestBoundingRectRK20ccMoleculeOrReactionR11ccExtents3DPK5ccSetb
0000000000562c84	str	x21, [sp, #0x38]
0000000000562c88	add	x3, sp, #0x38
0000000000562c8c	add	x4, sp, #0x30
0000000000562c90	mov	x0, x20
0000000000562c94	mov	x1, x21
0000000000562c98	mov	x2, x22
0000000000562c9c	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000562ca0	ldp	q0, q1, [sp]
0000000000562ca4	stur	q0, [x0, #0x78]
0000000000562ca8	stur	q1, [x0, #0x88]
0000000000562cac	add	x21, x21, #0x58
0000000000562cb0	ldr	x8, [x19, #0x48]
0000000000562cb4	cmp	x21, x8
0000000000562cb8	b.ne	0x562c64
0000000000562cbc	ldr	x8, [x19]
0000000000562cc0	ldr	x21, [x8, #0x90]
0000000000562cc4	ldr	x8, [x8, #0x98]
0000000000562cc8	cmp	x21, x8
0000000000562ccc	b.eq	0x5629c8
0000000000562cd0	ldr	x1, [x21], #0x8
0000000000562cd4	mov	x0, x19
0000000000562cd8	mov	w2, #0x0
0000000000562cdc	bl	__ZN16FragmentSpreader30ConsolidateFragmentsByPropertyEP18ccMoleculePropertyi
0000000000562ce0	ldr	x8, [x19]
0000000000562ce4	b	0x562cc4
```

### `FragmentSpreader::SpreadFragments()`

- **符号原名**：`__ZN16FragmentSpreader15SpreadFragmentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
000000000056320c	sub	sp, sp, #0x90
0000000000563210	stp	d9, d8, [sp, #0x30]
0000000000563214	stp	x26, x25, [sp, #0x40]
0000000000563218	stp	x24, x23, [sp, #0x50]
000000000056321c	stp	x22, x21, [sp, #0x60]
0000000000563220	stp	x20, x19, [sp, #0x70]
0000000000563224	stp	x29, x30, [sp, #0x80]
0000000000563228	add	x29, sp, #0x80
000000000056322c	ldp	x23, x2, [x0, #0x40]
0000000000563230	cmp	x23, x2
0000000000563234	b.eq	0x5633a4
0000000000563238	mov	x19, x0
000000000056323c	add	x20, x0, #0x28
0000000000563240	add	x21, x0, #0x58
0000000000563244	adrp	x22, 1089 ; 0x9a4000
0000000000563248	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000056324c	fmov	d8, #0.50000000
0000000000563250	mov	x0, x19
0000000000563254	mov	x1, x23
0000000000563258	bl	__ZN16FragmentSpreader21MakeColumnOfFragmentsENSt3__111__wrap_iterIPK5ccSetEES5_
000000000056325c	mov	x24, x0
0000000000563260	ldr	x8, [x19, #0x40]
0000000000563264	cmp	x23, x8
0000000000563268	b.eq	0x563370
000000000056326c	sub	x1, x24, #0x58
0000000000563270	str	x1, [sp, #0x10]
0000000000563274	add	x3, sp, #0x10
0000000000563278	add	x4, sp, #0x8
000000000056327c	mov	x0, x20
0000000000563280	mov	x2, x22
0000000000563284	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563288	ldr	d9, [x0, #0x78]
000000000056328c	str	x23, [sp, #0x10]
0000000000563290	add	x3, sp, #0x10
0000000000563294	add	x4, sp, #0x8
0000000000563298	mov	x0, x20
000000000056329c	mov	x1, x23
00000000005632a0	mov	x2, x22
00000000005632a4	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005632a8	ldr	d0, [x0, #0x88]
00000000005632ac	fsub	d9, d9, d0
00000000005632b0	ldr	d0, [x19, #0x10]
00000000005632b4	fcmp	d0, d9
00000000005632b8	fcsel	d0, d9, d0, mi
00000000005632bc	str	d0, [x19, #0x10]
00000000005632c0	str	x23, [sp, #0x10]
00000000005632c4	add	x3, sp, #0x10
00000000005632c8	add	x4, sp, #0x8
00000000005632cc	mov	x0, x20
00000000005632d0	mov	x1, x23
00000000005632d4	mov	x2, x22
00000000005632d8	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005632dc	ldp	d1, d0, [x19, #0x68]
00000000005632e0	ldp	d2, d3, [x0, #0x80]
00000000005632e4	fsub	d0, d0, d2
00000000005632e8	ldr	d2, [x19, #0x18]
00000000005632ec	fadd	d0, d0, d2
00000000005632f0	ldr	d2, [x19, #0x58]
00000000005632f4	fadd	d1, d2, d1
00000000005632f8	fmul	d2, d9, d8
00000000005632fc	fadd	d2, d2, d3
0000000000563300	fmul	d1, d1, d8
0000000000563304	fsub	d1, d1, d2
0000000000563308	stp	d0, d1, [sp, #0x10]
000000000056330c	mov	x25, x23
0000000000563310	cmp	x23, x24
0000000000563314	b.eq	0x563370
0000000000563318	add	x1, sp, #0x10
000000000056331c	mov	x0, x19
0000000000563320	mov	x2, x25
0000000000563324	bl	__ZN16FragmentSpreader12MoveFragmentERK9ccPoint2DRK5ccSet
0000000000563328	add	x25, x25, #0x58
000000000056332c	cmp	x25, x24
0000000000563330	b.ne	0x563318
0000000000563334	b	0x563370
0000000000563338	str	x23, [sp, #0x10]
000000000056333c	add	x3, sp, #0x10
0000000000563340	add	x4, sp, #0x8
0000000000563344	mov	x0, x20
0000000000563348	mov	x1, x23
000000000056334c	mov	x2, x22
0000000000563350	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563354	add	x1, x0, #0x78
0000000000563358	add	x8, sp, #0x10
000000000056335c	mov	x0, x21
0000000000563360	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000563364	ldp	q0, q1, [sp, #0x10]
0000000000563368	stp	q0, q1, [x21]
000000000056336c	add	x23, x23, #0x58
0000000000563370	cmp	x23, x24
0000000000563374	b.ne	0x563338
0000000000563378	ldr	d0, [x19, #0x68]
000000000056337c	ldr	d1, [x19, #0x58]
0000000000563380	fsub	d0, d0, d1
0000000000563384	ldr	d1, [x19, #0x10]
0000000000563388	fcmp	d1, d0
000000000056338c	fcsel	d0, d0, d1, mi
0000000000563390	str	d0, [x19, #0x10]
0000000000563394	ldr	x2, [x19, #0x48]
0000000000563398	mov	x23, x24
000000000056339c	cmp	x2, x24
00000000005633a0	b.ne	0x563250
00000000005633a4	ldp	x29, x30, [sp, #0x80]
00000000005633a8	ldp	x20, x19, [sp, #0x70]
00000000005633ac	ldp	x22, x21, [sp, #0x60]
00000000005633b0	ldp	x24, x23, [sp, #0x50]
00000000005633b4	ldp	x26, x25, [sp, #0x40]
00000000005633b8	ldp	d9, d8, [sp, #0x30]
00000000005633bc	add	sp, sp, #0x90
00000000005633c0	ret
```

### `FragmentSpreader::FragmentSpreader(ccMolecule&, std::__1::vector<ccSet, std::__1::allocator<ccSet>> const&, std::__1::map<ccSet, ccRect2D, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, ccRect2D>>>&, double, double, bool)`

- **符号原名**：`__ZN16FragmentSpreaderC2ER10ccMoleculeRKNSt3__16vectorI5ccSetNS2_9allocatorIS4_EEEERNS2_3mapIS4_8ccRect2DNS2_4lessIS4_EENS5_INS2_4pairIKS4_SB_EEEEEEddb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
0000000000562cec	sub	sp, sp, #0x90
0000000000562cf0	stp	d9, d8, [sp, #0x20]
0000000000562cf4	stp	x28, x27, [sp, #0x30]
0000000000562cf8	stp	x26, x25, [sp, #0x40]
0000000000562cfc	stp	x24, x23, [sp, #0x50]
0000000000562d00	stp	x22, x21, [sp, #0x60]
0000000000562d04	stp	x20, x19, [sp, #0x70]
0000000000562d08	stp	x29, x30, [sp, #0x80]
0000000000562d0c	add	x29, sp, #0x80
0000000000562d10	mov	x23, x4
0000000000562d14	fmov	d8, d1
0000000000562d18	fmov	d9, d0
0000000000562d1c	mov	x21, x3
0000000000562d20	mov	x22, x2
0000000000562d24	mov	x20, x0
0000000000562d28	str	x1, [x0]
0000000000562d2c	mov	x0, x1
0000000000562d30	mov	w1, #0x20
0000000000562d34	mov	w2, #0x10
0000000000562d38	mov	w3, #0x0
0000000000562d3c	mov	x4, #0x0
0000000000562d40	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000562d44	mov	x27, x20
0000000000562d48	str	xzr, [x27, #0x30]!
0000000000562d4c	mov	x19, x20
0000000000562d50	str	x27, [x19, #0x28]!
0000000000562d54	stur	x0, [x19, #-0x20]
0000000000562d58	stp	d9, d8, [x19, #-0x18]
0000000000562d5c	sturb	w23, [x19, #-0x8]
0000000000562d60	str	xzr, [x19, #0x10]
0000000000562d64	mov	x23, x19
0000000000562d68	str	xzr, [x23, #0x18]!
0000000000562d6c	stp	xzr, xzr, [x19, #0x20]
0000000000562d70	ldp	x1, x2, [x22]
0000000000562d74	sub	x8, x2, x1
0000000000562d78	asr	x8, x8, #3
0000000000562d7c	mov	x9, #0x8ba3
0000000000562d80	movk	x9, #0xba2e, lsl #16
0000000000562d84	movk	x9, #0xa2e8, lsl #32
0000000000562d88	movk	x9, #0x2e8b, lsl #48
0000000000562d8c	mul	x3, x8, x9
0000000000562d90	mov	x0, x23
0000000000562d94	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000562d98	movi.2d	v0, #0000000000000000
0000000000562d9c	stur	q0, [x20, #0x68]
0000000000562da0	stur	q0, [x20, #0x58]
0000000000562da4	ldp	x24, x8, [x22]
0000000000562da8	cmp	x24, x8
0000000000562dac	b.eq	0x562e10
0000000000562db0	add	x28, x21, #0x8
0000000000562db4	adrp	x25, 1090 ; 0x9a4000
0000000000562db8	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000562dbc	mov	x0, x21
0000000000562dc0	mov	x1, x24
0000000000562dc4	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE4findIS2_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
0000000000562dc8	mov	x26, x0
0000000000562dcc	cmp	x28, x0
0000000000562dd0	b.eq	0x562e00
0000000000562dd4	str	x24, [sp, #0x10]
0000000000562dd8	add	x3, sp, #0x10
0000000000562ddc	add	x4, sp, #0x8
0000000000562de0	mov	x0, x19
0000000000562de4	mov	x1, x24
0000000000562de8	mov	x2, x25
0000000000562dec	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000562df0	ldur	q0, [x26, #0x78]
0000000000562df4	ldur	q1, [x26, #0x88]
0000000000562df8	stur	q1, [x0, #0x88]
0000000000562dfc	stur	q0, [x0, #0x78]
0000000000562e00	add	x24, x24, #0x58
0000000000562e04	ldr	x8, [x22, #0x8]
0000000000562e08	cmp	x24, x8
0000000000562e0c	b.ne	0x562dbc
0000000000562e10	mov	x0, x20
0000000000562e14	bl	__ZN16FragmentSpreader10InitializeEv
0000000000562e18	mov	x0, x20
0000000000562e1c	ldp	x29, x30, [sp, #0x80]
0000000000562e20	ldp	x20, x19, [sp, #0x70]
0000000000562e24	ldp	x22, x21, [sp, #0x60]
0000000000562e28	ldp	x24, x23, [sp, #0x50]
0000000000562e2c	ldp	x26, x25, [sp, #0x40]
0000000000562e30	ldp	x28, x27, [sp, #0x30]
0000000000562e34	ldp	d9, d8, [sp, #0x20]
0000000000562e38	add	sp, sp, #0x90
0000000000562e3c	ret
0000000000562e40	b	0x562e4c
0000000000562e44	mov	x20, x0
0000000000562e48	b	0x562e5c
0000000000562e4c	mov	x20, x0
0000000000562e50	str	x23, [sp, #0x18]
0000000000562e54	add	x0, sp, #0x18
0000000000562e58	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000562e5c	ldr	x1, [x27]
0000000000562e60	mov	x0, x19
0000000000562e64	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000562e68	mov	x0, x20
0000000000562e6c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `FragmentSpreader::FragmentSpreader(ccMolecule&, ccSet const&, double, double, bool)`

- **符号原名**：`__ZN16FragmentSpreaderC2ER10ccMoleculeRK5ccSetddb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
0000000000562878	sub	sp, sp, #0x60
000000000056287c	stp	d9, d8, [sp, #0x10]
0000000000562880	stp	x24, x23, [sp, #0x20]
0000000000562884	stp	x22, x21, [sp, #0x30]
0000000000562888	stp	x20, x19, [sp, #0x40]
000000000056288c	stp	x29, x30, [sp, #0x50]
0000000000562890	add	x29, sp, #0x50
0000000000562894	mov	x22, x3
0000000000562898	fmov	d8, d1
000000000056289c	fmov	d9, d0
00000000005628a0	mov	x21, x2
00000000005628a4	mov	x20, x0
00000000005628a8	str	x1, [x0]
00000000005628ac	mov	x0, x1
00000000005628b0	mov	w1, #0x20
00000000005628b4	mov	w2, #0x10
00000000005628b8	mov	w3, #0x0
00000000005628bc	mov	x4, #0x0
00000000005628c0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005628c4	mov	x24, x20
00000000005628c8	str	xzr, [x24, #0x30]!
00000000005628cc	mov	x19, x20
00000000005628d0	str	x24, [x19, #0x28]!
00000000005628d4	stur	x0, [x19, #-0x20]
00000000005628d8	stp	d9, d8, [x19, #-0x18]
00000000005628dc	sturb	w22, [x19, #-0x8]
00000000005628e0	str	xzr, [x19, #0x10]
00000000005628e4	movi.2d	v0, #0000000000000000
00000000005628e8	mov	x22, x19
00000000005628ec	str	q0, [x22, #0x18]!
00000000005628f0	stur	q0, [x19, #0x28]
00000000005628f4	stur	q0, [x19, #0x38]
00000000005628f8	str	xzr, [x19, #0x48]
00000000005628fc	mov	x0, x21
0000000000562900	mov	w1, #-0x1
0000000000562904	bl	__ZNK5ccSet7NextMemEi
0000000000562908	mov	x23, x0
000000000056290c	cmn	w23, #0x1
0000000000562910	b.eq	0x562948
0000000000562914	ldr	x0, [x20, #0x8]
0000000000562918	bl	__ZNK5ccAdj11GetFragInfoEv
000000000056291c	add	x0, x0, #0x18
0000000000562920	mov	x1, x23
0000000000562924	bl	__ZNK10ccSetArrayixEi
0000000000562928	mov	x1, x0
000000000056292c	mov	x0, x22
0000000000562930	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000562934	mov	x0, x21
0000000000562938	mov	x1, x23
000000000056293c	bl	__ZNK5ccSet7NextMemEi
0000000000562940	mov	x23, x0
0000000000562944	b	0x56290c
0000000000562948	mov	x0, x20
000000000056294c	bl	__ZN16FragmentSpreader10InitializeEv
0000000000562950	mov	x0, x20
0000000000562954	ldp	x29, x30, [sp, #0x50]
0000000000562958	ldp	x20, x19, [sp, #0x40]
000000000056295c	ldp	x22, x21, [sp, #0x30]
0000000000562960	ldp	x24, x23, [sp, #0x20]
0000000000562964	ldp	d9, d8, [sp, #0x10]
0000000000562968	add	sp, sp, #0x60
000000000056296c	ret
0000000000562970	b	0x562974
0000000000562974	mov	x20, x0
0000000000562978	str	x22, [sp, #0x8]
000000000056297c	add	x0, sp, #0x8
0000000000562980	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000562984	ldr	x1, [x24]
0000000000562988	mov	x0, x19
000000000056298c	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000562990	mov	x0, x20
0000000000562994	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `FragmentSpreader::GetOverallBounds() const`

- **符号原名**：`__ZNK16FragmentSpreader16GetOverallBoundsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000005633c4	sub	sp, sp, #0x50
00000000005633c8	stp	x22, x21, [sp, #0x20]
00000000005633cc	stp	x20, x19, [sp, #0x30]
00000000005633d0	stp	x29, x30, [sp, #0x40]
00000000005633d4	add	x29, sp, #0x40
00000000005633d8	mov	x19, x8
00000000005633dc	ldr	x8, [x0, #0x38]
00000000005633e0	cmp	x8, #0x1
00000000005633e4	b.eq	0x5633f8
00000000005633e8	cbnz	x8, 0x563410
00000000005633ec	movi.2d	v0, #0000000000000000
00000000005633f0	stp	q0, q0, [x19]
00000000005633f4	b	0x5634ac
00000000005633f8	ldr	x8, [x0, #0x28]
00000000005633fc	ldur	q0, [x8, #0x78]
0000000000563400	str	q0, [x19]
0000000000563404	ldur	q0, [x8, #0x88]
0000000000563408	str	q0, [x19, #0x10]
000000000056340c	b	0x5634ac
0000000000563410	ldr	x8, [x0, #0x28]
0000000000563414	ldur	q0, [x8, #0x78]
0000000000563418	str	q0, [x19]
000000000056341c	ldur	q0, [x8, #0x88]
0000000000563420	str	q0, [x19, #0x10]
0000000000563424	ldr	x9, [x8, #0x8]
0000000000563428	cbz	x9, 0x56343c
000000000056342c	mov	x20, x9
0000000000563430	ldr	x9, [x9]
0000000000563434	cbnz	x9, 0x56342c
0000000000563438	b	0x563450
000000000056343c	ldr	x20, [x8, #0x10]
0000000000563440	ldr	x9, [x20]
0000000000563444	cmp	x9, x8
0000000000563448	mov	x8, x20
000000000056344c	b.ne	0x56343c
0000000000563450	add	x21, x0, #0x30
0000000000563454	cmp	x20, x21
0000000000563458	b.eq	0x5634ac
000000000056345c	add	x1, x20, #0x78
0000000000563460	mov	x8, sp
0000000000563464	mov	x0, x19
0000000000563468	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000056346c	ldp	q0, q1, [sp]
0000000000563470	stp	q0, q1, [x19]
0000000000563474	ldr	x9, [x20, #0x8]
0000000000563478	cbz	x9, 0x56348c
000000000056347c	mov	x8, x9
0000000000563480	ldr	x9, [x9]
0000000000563484	cbnz	x9, 0x56347c
0000000000563488	b	0x5634a0
000000000056348c	ldr	x8, [x20, #0x10]
0000000000563490	ldr	x9, [x8]
0000000000563494	cmp	x9, x20
0000000000563498	mov	x20, x8
000000000056349c	b.ne	0x56348c
00000000005634a0	mov	x20, x8
00000000005634a4	cmp	x8, x21
00000000005634a8	b.ne	0x56345c
00000000005634ac	ldp	x29, x30, [sp, #0x40]
00000000005634b0	ldp	x20, x19, [sp, #0x30]
00000000005634b4	ldp	x22, x21, [sp, #0x20]
00000000005634b8	add	sp, sp, #0x50
00000000005634bc	ret
```

### `FragmentSpreader::TotalWidth(std::__1::__wrap_iter<ccSet const*>, std::__1::__wrap_iter<ccSet const*>)`

- **符号原名**：`__ZN16FragmentSpreader10TotalWidthENSt3__111__wrap_iterIPK5ccSetEES5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
0000000000563644	sub	sp, sp, #0x60
0000000000563648	stp	d9, d8, [sp, #0x10]
000000000056364c	stp	x24, x23, [sp, #0x20]
0000000000563650	stp	x22, x21, [sp, #0x30]
0000000000563654	stp	x20, x19, [sp, #0x40]
0000000000563658	stp	x29, x30, [sp, #0x50]
000000000056365c	add	x29, sp, #0x50
0000000000563660	cmp	x1, x2
0000000000563664	b.eq	0x5636d4
0000000000563668	mov	x19, x2
000000000056366c	mov	x20, x1
0000000000563670	mov	x21, x0
0000000000563674	mov	x24, #0x0
0000000000563678	add	x22, x0, #0x28
000000000056367c	movi	d8, #0000000000000000
0000000000563680	adrp	x23, 1089 ; 0x9a4000
0000000000563684	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000563688	add	x1, x20, x24
000000000056368c	str	x1, [sp, #0x8]
0000000000563690	add	x3, sp, #0x8
0000000000563694	mov	x4, sp
0000000000563698	mov	x0, x22
000000000056369c	mov	x2, x23
00000000005636a0	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005636a4	ldr	d0, [x0, #0x90]
00000000005636a8	ldr	d1, [x0, #0x80]
00000000005636ac	fsub	d0, d0, d1
00000000005636b0	fadd	d8, d8, d0
00000000005636b4	cbz	x24, 0x5636c0
00000000005636b8	ldr	d0, [x21, #0x18]
00000000005636bc	fadd	d8, d8, d0
00000000005636c0	add	x24, x24, #0x58
00000000005636c4	add	x8, x20, x24
00000000005636c8	cmp	x8, x19
00000000005636cc	b.ne	0x563688
00000000005636d0	b	0x5636d8
00000000005636d4	movi	d8, #0000000000000000
00000000005636d8	fmov	d0, d8
00000000005636dc	ldp	x29, x30, [sp, #0x50]
00000000005636e0	ldp	x20, x19, [sp, #0x40]
00000000005636e4	ldp	x22, x21, [sp, #0x30]
00000000005636e8	ldp	x24, x23, [sp, #0x20]
00000000005636ec	ldp	d9, d8, [sp, #0x10]
00000000005636f0	add	sp, sp, #0x60
00000000005636f4	ret
```

### `FragmentSpreader::TotalHeight(std::__1::__wrap_iter<ccSet const*>, std::__1::__wrap_iter<ccSet const*>)`

- **符号原名**：`__ZN16FragmentSpreader11TotalHeightENSt3__111__wrap_iterIPK5ccSetEES5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000005636f8	sub	sp, sp, #0x60
00000000005636fc	stp	d9, d8, [sp, #0x10]
0000000000563700	stp	x24, x23, [sp, #0x20]
0000000000563704	stp	x22, x21, [sp, #0x30]
0000000000563708	stp	x20, x19, [sp, #0x40]
000000000056370c	stp	x29, x30, [sp, #0x50]
0000000000563710	add	x29, sp, #0x50
0000000000563714	cmp	x1, x2
0000000000563718	b.eq	0x563788
000000000056371c	mov	x19, x2
0000000000563720	mov	x20, x1
0000000000563724	mov	x21, x0
0000000000563728	mov	x24, #0x0
000000000056372c	add	x22, x0, #0x28
0000000000563730	movi	d8, #0000000000000000
0000000000563734	adrp	x23, 1089 ; 0x9a4000
0000000000563738	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000056373c	add	x1, x20, x24
0000000000563740	str	x1, [sp, #0x8]
0000000000563744	add	x3, sp, #0x8
0000000000563748	mov	x4, sp
000000000056374c	mov	x0, x22
0000000000563750	mov	x2, x23
0000000000563754	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563758	ldr	d0, [x0, #0x88]
000000000056375c	ldr	d1, [x0, #0x78]
0000000000563760	fsub	d0, d0, d1
0000000000563764	fadd	d8, d8, d0
0000000000563768	cbz	x24, 0x563774
000000000056376c	ldr	d0, [x21, #0x18]
0000000000563770	fadd	d8, d8, d0
0000000000563774	add	x24, x24, #0x58
0000000000563778	add	x8, x20, x24
000000000056377c	cmp	x8, x19
0000000000563780	b.ne	0x56373c
0000000000563784	b	0x56378c
0000000000563788	movi	d8, #0000000000000000
000000000056378c	fmov	d0, d8
0000000000563790	ldp	x29, x30, [sp, #0x50]
0000000000563794	ldp	x20, x19, [sp, #0x40]
0000000000563798	ldp	x22, x21, [sp, #0x30]
000000000056379c	ldp	x24, x23, [sp, #0x20]
00000000005637a0	ldp	d9, d8, [sp, #0x10]
00000000005637a4	add	sp, sp, #0x60
00000000005637a8	ret
```

### `FragmentSpreader::PositionFragmentBeside(ccRect2D const&, ccSet const&)`

- **符号原名**：`__ZN16FragmentSpreader22PositionFragmentBesideERK8ccRect2DRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000563504	sub	sp, sp, #0x60
0000000000563508	stp	d11, d10, [sp, #0x20]
000000000056350c	stp	d9, d8, [sp, #0x30]
0000000000563510	stp	x20, x19, [sp, #0x40]
0000000000563514	stp	x29, x30, [sp, #0x50]
0000000000563518	add	x29, sp, #0x50
000000000056351c	mov	x19, x2
0000000000563520	mov	x20, x0
0000000000563524	ldr	d0, [x1]
0000000000563528	ldp	d1, d8, [x1, #0x10]
000000000056352c	fadd	d0, d0, d1
0000000000563530	fmov	d9, #0.50000000
0000000000563534	fmul	d10, d0, d9
0000000000563538	add	x0, x0, #0x28
000000000056353c	str	x2, [sp, #0x8]
0000000000563540	adrp	x2, 1089 ; 0x9a4000
0000000000563544	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000563548	add	x3, sp, #0x8
000000000056354c	add	x4, sp, #0x18
0000000000563550	mov	x1, x19
0000000000563554	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563558	ldp	d1, d0, [x0, #0x78]
000000000056355c	ldr	d2, [x0, #0x88]
0000000000563560	fadd	d1, d1, d2
0000000000563564	fmul	d1, d1, d9
0000000000563568	fsub	d0, d8, d0
000000000056356c	fsub	d1, d10, d1
0000000000563570	ldr	d2, [x20, #0x18]
0000000000563574	fadd	d0, d0, d2
0000000000563578	movi	d2, #0000000000000000
000000000056357c	fadd	d1, d1, d2
0000000000563580	stp	d0, d1, [sp, #0x8]
0000000000563584	add	x1, sp, #0x8
0000000000563588	mov	x0, x20
000000000056358c	mov	x2, x19
0000000000563590	bl	__ZN16FragmentSpreader12MoveFragmentERK9ccPoint2DRK5ccSet
0000000000563594	ldp	x29, x30, [sp, #0x50]
0000000000563598	ldp	x20, x19, [sp, #0x40]
000000000056359c	ldp	d9, d8, [sp, #0x30]
00000000005635a0	ldp	d11, d10, [sp, #0x20]
00000000005635a4	add	sp, sp, #0x60
00000000005635a8	ret
```

### `FragmentSpreader::PositionFragmentBelow(ccRect2D const&, ccSet const&)`

- **符号原名**：`__ZN16FragmentSpreader21PositionFragmentBelowERK8ccRect2DRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000563838	sub	sp, sp, #0x60
000000000056383c	stp	d11, d10, [sp, #0x20]
0000000000563840	stp	d9, d8, [sp, #0x30]
0000000000563844	stp	x20, x19, [sp, #0x40]
0000000000563848	stp	x29, x30, [sp, #0x50]
000000000056384c	add	x29, sp, #0x50
0000000000563850	mov	x19, x2
0000000000563854	mov	x20, x0
0000000000563858	ldr	d0, [x1, #0x18]
000000000056385c	ldp	d8, d1, [x1]
0000000000563860	fadd	d0, d1, d0
0000000000563864	fmov	d9, #0.50000000
0000000000563868	fmul	d10, d0, d9
000000000056386c	add	x0, x0, #0x28
0000000000563870	str	x2, [sp, #0x8]
0000000000563874	adrp	x2, 1089 ; 0x9a4000
0000000000563878	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000056387c	add	x3, sp, #0x8
0000000000563880	add	x4, sp, #0x18
0000000000563884	mov	x1, x19
0000000000563888	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000056388c	ldp	d2, d0, [x0, #0x88]
0000000000563890	ldr	d1, [x0, #0x80]
0000000000563894	fadd	d0, d1, d0
0000000000563898	fmul	d0, d0, d9
000000000056389c	fsub	d0, d10, d0
00000000005638a0	fsub	d1, d8, d2
00000000005638a4	ldr	d2, [x20, #0x18]
00000000005638a8	movi	d3, #0000000000000000
00000000005638ac	fadd	d0, d0, d3
00000000005638b0	fsub	d1, d1, d2
00000000005638b4	stp	d0, d1, [sp, #0x8]
00000000005638b8	add	x1, sp, #0x8
00000000005638bc	mov	x0, x20
00000000005638c0	mov	x2, x19
00000000005638c4	bl	__ZN16FragmentSpreader12MoveFragmentERK9ccPoint2DRK5ccSet
00000000005638c8	ldp	x29, x30, [sp, #0x50]
00000000005638cc	ldp	x20, x19, [sp, #0x40]
00000000005638d0	ldp	d9, d8, [sp, #0x30]
00000000005638d4	ldp	d11, d10, [sp, #0x20]
00000000005638d8	add	sp, sp, #0x60
00000000005638dc	ret
```

### `FragmentSpreader::MaxHeight(std::__1::__wrap_iter<ccSet const*>, std::__1::__wrap_iter<ccSet const*>)`

- **符号原名**：`__ZN16FragmentSpreader9MaxHeightENSt3__111__wrap_iterIPK5ccSetEES5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000005635ac	sub	sp, sp, #0x50
00000000005635b0	stp	d9, d8, [sp, #0x10]
00000000005635b4	stp	x22, x21, [sp, #0x20]
00000000005635b8	stp	x20, x19, [sp, #0x30]
00000000005635bc	stp	x29, x30, [sp, #0x40]
00000000005635c0	add	x29, sp, #0x40
00000000005635c4	cmp	x1, x2
00000000005635c8	b.eq	0x563624
00000000005635cc	mov	x19, x2
00000000005635d0	mov	x20, x1
00000000005635d4	add	x21, x0, #0x28
00000000005635d8	movi	d8, #0000000000000000
00000000005635dc	adrp	x22, 1089 ; 0x9a4000
00000000005635e0	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005635e4	str	x20, [sp, #0x8]
00000000005635e8	add	x3, sp, #0x8
00000000005635ec	mov	x4, sp
00000000005635f0	mov	x0, x21
00000000005635f4	mov	x1, x20
00000000005635f8	mov	x2, x22
00000000005635fc	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563600	ldr	d0, [x0, #0x88]
0000000000563604	ldr	d1, [x0, #0x78]
0000000000563608	fsub	d0, d0, d1
000000000056360c	fcmp	d8, d0
0000000000563610	fcsel	d8, d0, d8, mi
0000000000563614	add	x20, x20, #0x58
0000000000563618	cmp	x20, x19
000000000056361c	b.ne	0x5635e4
0000000000563620	b	0x563628
0000000000563624	movi	d8, #0000000000000000
0000000000563628	fmov	d0, d8
000000000056362c	ldp	x29, x30, [sp, #0x40]
0000000000563630	ldp	x20, x19, [sp, #0x30]
0000000000563634	ldp	x22, x21, [sp, #0x20]
0000000000563638	ldp	d9, d8, [sp, #0x10]
000000000056363c	add	sp, sp, #0x50
0000000000563640	ret
```

### `FragmentSpreader::MoveFragment(ccPoint2D const&, ccSet const&)`

- **符号原名**：`__ZN16FragmentSpreader12MoveFragmentERK9ccPoint2DRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000005637ac	sub	sp, sp, #0x50
00000000005637b0	stp	x22, x21, [sp, #0x20]
00000000005637b4	stp	x20, x19, [sp, #0x30]
00000000005637b8	stp	x29, x30, [sp, #0x40]
00000000005637bc	add	x29, sp, #0x40
00000000005637c0	mov	x19, x2
00000000005637c4	mov	x20, x1
00000000005637c8	mov	x21, x0
00000000005637cc	ldr	x0, [x21], #0x28
00000000005637d0	ldr	q0, [x1]
00000000005637d4	str	q0, [sp]
00000000005637d8	str	xzr, [sp, #0x10]
00000000005637dc	mov	x1, sp
00000000005637e0	bl	__Z11ccTranslateR10ccMoleculeRK9ccPoint3DPK5ccSet
00000000005637e4	str	x19, [sp]
00000000005637e8	adrp	x2, 1089 ; 0x9a4000
00000000005637ec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005637f0	mov	x3, sp
00000000005637f4	add	x4, sp, #0x18
00000000005637f8	mov	x0, x21
00000000005637fc	mov	x1, x19
0000000000563800	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000563804	ldr	q0, [x20]
0000000000563808	ext.16b	v0, v0, v0, #0x8
000000000056380c	ldur	q1, [x0, #0x78]
0000000000563810	fadd.2d	v1, v0, v1
0000000000563814	stur	q1, [x0, #0x78]
0000000000563818	ldur	q1, [x0, #0x88]
000000000056381c	fadd.2d	v0, v0, v1
0000000000563820	stur	q0, [x0, #0x88]
0000000000563824	ldp	x29, x30, [sp, #0x40]
0000000000563828	ldp	x20, x19, [sp, #0x30]
000000000056382c	ldp	x22, x21, [sp, #0x20]
0000000000563830	add	sp, sp, #0x50
0000000000563834	ret
```

### `FragmentSpreader::~FragmentSpreader()`

- **符号原名**：`__ZN16FragmentSpreaderD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000005634c0	sub	sp, sp, #0x30
00000000005634c4	stp	x20, x19, [sp, #0x10]
00000000005634c8	stp	x29, x30, [sp, #0x20]
00000000005634cc	add	x29, sp, #0x20
00000000005634d0	mov	x19, x0
00000000005634d4	add	x8, x0, #0x40
00000000005634d8	str	x8, [sp, #0x8]
00000000005634dc	add	x0, sp, #0x8
00000000005634e0	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005634e4	add	x0, x19, #0x28
00000000005634e8	ldr	x1, [x19, #0x30]
00000000005634ec	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSet8ccRect2DEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000005634f0	mov	x0, x19
00000000005634f4	ldp	x29, x30, [sp, #0x20]
00000000005634f8	ldp	x20, x19, [sp, #0x10]
00000000005634fc	add	sp, sp, #0x30
0000000000563500	ret
```


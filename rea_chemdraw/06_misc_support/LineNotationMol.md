# 类反汇编规范：`LineNotationMol`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：34

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LineNotationMol::~LineNotationMol()` | 39 | Complex |
| `LineNotationMol::~LineNotationMol()` | 39 | Complex |
| `LineNotationMol::LineNotationMol(ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const*)` | 219 | Complex |
| `LineNotationMol::PerceivedCoupledChiralCenters(ccMolecule const&)` | 339 | Complex |
| `LineNotationMol::InitForWrite(ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>> const*)` | 1843 | Complex |
| `LineNotationMol::LineNotationMol(ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const*)` | 1 | Trivial/Inline |
| `LineNotationMol::LineNotationMol(ccMolecule const*, int, std::__1::vector<int, std::__1::allocator<int>> const*)` | 76 | Complex |
| `LineNotationMol::LineNotationMol(ccMolecule const*, int, std::__1::vector<int, std::__1::allocator<int>> const*)` | 1 | Trivial/Inline |
| `LineNotationMol::LineNotationMol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, LineNotationType)` | 62 | Complex |
| `LineNotationMol::GetNextAtomNum() const` | 7 | Medium |
| `LineNotationMol::GetNextBondNum() const` | 7 | Medium |
| `LineNotationMol::ReadFragment(CDXObject const*, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&, std::__1::map<CDXNode const*, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>, std::__1::less<CDXNode const*>, std::__1::allocator<std::__1::pair<CDXNode const* const, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>>>>&, CDXObject const*)` | 1616 | Complex |
| `LineNotationMol::LineNotationMol(CDXObject const*)` | 600 | Complex |
| `LineNotationMol::LineNotationMol(CDXObject const*)` | 1 | Trivial/Inline |
| `LineNotationMol::AsSMILES(bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> (*)(int)) const` | 26 | Medium |
| `LineNotationMol::AsSLN() const` | 26 | Medium |
| `LineNotationMol::GenerateCDXTree(CDXGroup*, CDXPage*, int&, int, int, int, int) const` | 106 | Complex |
| `LineNotationMol::operator CDXObject*() const` | 504 | Complex |
| `LineNotationMol::ParseSLN(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `LineNotationMol::ParseSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 42 | Complex |
| `LineNotationMol::LineNotationMol(std::__1::basic_istream<char, std::__1::char_traits<char>>&, LineNotationType, char)` | 94 | Complex |
| `LineNotationMol::InitForRead(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, LineNotationType)` | 189 | Complex |
| `LineNotationMol::LineNotationMol(std::__1::basic_istream<char, std::__1::char_traits<char>>&, LineNotationType, char)` | 1 | Trivial/Inline |
| `LineNotationMol::RemoveExplicitHydrogensFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 567 | Complex |
| `LineNotationMol::Atom(int) const` | 17 | Medium |
| `LineNotationMol::Atom(int)` | 17 | Medium |
| `LineNotationMol::Bond(int) const` | 15 | Medium |
| `LineNotationMol::Bond(int)` | 15 | Medium |
| `LineNotationMol::GetCCMolecule(int*, int*, bool, bool) const` | 158 | Complex |
| `LineNotationMol::GenerateCCMolecule(ccMolecule*, int*, int*, bool, int, int, int, int, bool) const` | 394 | Complex |
| `LineNotationMol::Finalize(CDXPage*) const` | 321 | Complex |
| `LineNotationMol::LineNotationMol(ccMolecule const*, int, std::__1::vector<int, std::__1::allocator<int>> const*) (.cold.1)` | 19 | Medium |
| `LineNotationMol::LineNotationMol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, LineNotationType) (.cold.1)` | 19 | Medium |
| `LineNotationMol::LineNotationMol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, LineNotationType) (.cold.1)` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LineNotationMol::InitForWrite(ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN15LineNotationMol12InitForWriteERK10ccMoleculeiPKNSt3__16vectorIiNS3_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1843 行

```asm
000000000030db70	stp	d9, d8, [sp, #-0x70]!
000000000030db74	stp	x28, x27, [sp, #0x10]
000000000030db78	stp	x26, x25, [sp, #0x20]
000000000030db7c	stp	x24, x23, [sp, #0x30]
000000000030db80	stp	x22, x21, [sp, #0x40]
000000000030db84	stp	x20, x19, [sp, #0x50]
000000000030db88	stp	x29, x30, [sp, #0x60]
000000000030db8c	add	x29, sp, #0x60
000000000030db90	sub	sp, sp, #0x3e0
000000000030db94	str	x3, [sp, #0x68]
000000000030db98	mov	x20, x2
000000000030db9c	mov	x21, x1
000000000030dba0	str	x0, [sp, #0xe0]
000000000030dba4	mov	x0, x1
000000000030dba8	mov	w1, #0x20
000000000030dbac	mov	w2, #0x10
000000000030dbb0	mov	w3, #0x0
000000000030dbb4	mov	x4, #0x0
000000000030dbb8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000030dbbc	str	x0, [sp, #0x78]
000000000030dbc0	mov	x0, x21
000000000030dbc4	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000030dbc8	mov	x19, x0
000000000030dbcc	mov	x0, x21
000000000030dbd0	bl	__ZNK10ccMolecule5GetPDEv
000000000030dbd4	mov	x23, x0
000000000030dbd8	str	w20, [sp, #0x9c]
000000000030dbdc	tbnz	w20, #0x0, 0x30dbe8
000000000030dbe0	add	x20, x23, #0xc30
000000000030dbe4	b	0x30dbf4
000000000030dbe8	mov	x0, x21
000000000030dbec	bl	__ZNK10ccMolecule16GetAromaticBondsEv
000000000030dbf0	mov	x20, x0
000000000030dbf4	sub	x8, x29, #0xd8
000000000030dbf8	mov	x0, x19
000000000030dbfc	mov	x1, x20
000000000030dc00	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
000000000030dc04	mov	x0, x21
000000000030dc08	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
000000000030dc0c	mov	x19, x0
000000000030dc10	add	x0, sp, #0x310
000000000030dc14	mov	w1, #-0x1
000000000030dc18	bl	__ZN5ccSetC1Ei
000000000030dc1c	ldr	w8, [sp, #0x9c]
000000000030dc20	tbnz	w8, #0x2, 0x30dc44
000000000030dc24	ldr	w8, [x19, #0x88]
000000000030dc28	cmn	w8, #0x1
000000000030dc2c	b.eq	0x30dc44
000000000030dc30	mov	x0, x21
000000000030dc34	bl	__ZNK10ccMolecule9GetStereoEv
000000000030dc38	add	x1, x0, #0x38
000000000030dc3c	add	x0, sp, #0x310
000000000030dc40	bl	__ZN5ccSetaSERKS_
000000000030dc44	mov	x0, x21
000000000030dc48	bl	__ZNK10ccMolecule16HasStoichiometryEv
000000000030dc4c	mov	x22, x0
000000000030dc50	cbz	w0, 0x30dca0
000000000030dc54	mov	w19, #0x0
000000000030dc58	mov	w24, #0x1
000000000030dc5c	fmov	d8, #0.50000000
000000000030dc60	ldr	x8, [x21]
000000000030dc64	ldr	x8, [x8, #0x130]
000000000030dc68	mov	x0, x21
000000000030dc6c	blr	x8
000000000030dc70	cmp	w19, w0
000000000030dc74	b.ge	0x30dca4
000000000030dc78	ldr	x0, [sp, #0x78]
000000000030dc7c	bl	__ZNK5ccAdj11GetFragInfoEv
000000000030dc80	mov	x1, x19
000000000030dc84	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
000000000030dc88	fadd	d0, d0, d8
000000000030dc8c	fcvtzs	w8, d0
000000000030dc90	cmp	w24, w8
000000000030dc94	csel	w24, w24, w8, gt
000000000030dc98	add	w19, w19, #0x1
000000000030dc9c	b	0x30dc60
000000000030dca0	mov	w24, #0x1
000000000030dca4	str	w22, [sp, #0xc4]
000000000030dca8	str	x20, [sp, #0x48]
000000000030dcac	ldr	x8, [x21]
000000000030dcb0	ldr	x8, [x8, #0x130]
000000000030dcb4	mov	x0, x21
000000000030dcb8	blr	x8
000000000030dcbc	mul	w8, w0, w24
000000000030dcc0	sxtw	x1, w8
000000000030dcc4	ldr	x0, [sp, #0xe0]
000000000030dcc8	bl	__ZNSt3__16vectorI16LineNotationAtomNS_9allocatorIS1_EEE7reserveEm
000000000030dccc	ldr	x8, [x21]
000000000030dcd0	ldr	x8, [x8, #0x138]
000000000030dcd4	mov	x0, x21
000000000030dcd8	blr	x8
000000000030dcdc	ldr	x8, [sp, #0xe0]
000000000030dce0	add	x9, x8, #0x18
000000000030dce4	mul	w8, w0, w24
000000000030dce8	sxtw	x1, w8
000000000030dcec	str	x9, [sp, #0xd8]
000000000030dcf0	mov	x0, x9
000000000030dcf4	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE7reserveEm
000000000030dcf8	str	w24, [sp, #0x2c]
000000000030dcfc	add	x20, sp, #0x170
000000000030dd00	add	x8, sp, #0x2f8
000000000030dd04	add	x8, x8, #0x8
000000000030dd08	stp	x8, x21, [sp, #0xc8]
000000000030dd0c	add	x8, sp, #0x2e0
000000000030dd10	add	x25, x8, #0x8
000000000030dd14	add	x8, sp, #0x2c8
000000000030dd18	add	x9, x8, #0x8
000000000030dd1c	add	x8, sp, #0x2b0
000000000030dd20	add	x8, x8, #0x8
000000000030dd24	stp	x8, x9, [sp, #0x88]
000000000030dd28	ldr	w8, [sp, #0x9c]
000000000030dd2c	tst	w8, #0x40
000000000030dd30	mov	w8, #0xe5
000000000030dd34	mov	w9, #0xf3
000000000030dd38	csel	w8, w9, w8, eq
000000000030dd3c	str	w8, [sp, #0x5c]
000000000030dd40	add	x8, sp, #0x1c8
000000000030dd44	add	x10, x8, #0x90
000000000030dd48	add	x9, x8, #0x10
000000000030dd4c	str	x9, [sp, #0x70]
000000000030dd50	ldr	x9, [sp, #0xe0]
000000000030dd54	add	x9, x9, #0xc0
000000000030dd58	str	x9, [sp, #0x50]
000000000030dd5c	add	x9, sp, #0x170
000000000030dd60	add	x9, x9, #0x10
000000000030dd64	str	x9, [sp, #0x80]
000000000030dd68	add	x8, x8, #0xc8
000000000030dd6c	str	x8, [sp, #0x60]
000000000030dd70	add	x8, x23, #0x9c8
000000000030dd74	stp	x8, x10, [sp, #0x30]
000000000030dd78	add	x8, sp, #0x110
000000000030dd7c	add	x8, x8, #0x10
000000000030dd80	str	x8, [sp, #0xb8]
000000000030dd84	add	x8, sp, #0xf0
000000000030dd88	add	x8, x8, #0x10
000000000030dd8c	str	x8, [sp, #0x20]
000000000030dd90	adrp	x24, 1687 ; 0x9a4000
000000000030dd94	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000030dd98	adrp	x8, 1621 ; 0x962000
000000000030dd9c	ldr	q0, [x8, #0x110]
000000000030dda0	str	q0, [sp, #0xa0]
000000000030dda4	adrp	x8, 1621 ; 0x962000
000000000030dda8	ldr	q0, [x8, #0x120]
000000000030ddac	str	q0, [sp, #0x10]
000000000030ddb0	adrp	x8, 1621 ; 0x962000
000000000030ddb4	ldr	q0, [x8, #0x130]
000000000030ddb8	str	q0, [sp]
000000000030ddbc	mov	w9, #0x1
000000000030ddc0	mov	w19, #0x0
000000000030ddc4	ldr	x8, [sp, #0xc8]
000000000030ddc8	stp	xzr, xzr, [x8]
000000000030ddcc	str	x8, [x20, #0x188]
000000000030ddd0	stp	xzr, xzr, [x25]
000000000030ddd4	str	x25, [x20, #0x170]
000000000030ddd8	ldr	x8, [sp, #0x90]
000000000030dddc	stp	xzr, xzr, [x8]
000000000030dde0	str	x8, [x20, #0x158]
000000000030dde4	ldr	x8, [sp, #0x88]
000000000030dde8	stp	xzr, xzr, [x8]
000000000030ddec	str	x8, [x20, #0x140]
000000000030ddf0	str	w9, [sp, #0x44]
000000000030ddf4	scvtf	d8, w9
000000000030ddf8	str	w19, [sp, #0xf0]
000000000030ddfc	ldr	x0, [sp, #0xd0]
000000000030de00	ldr	x8, [x0]
000000000030de04	ldr	x8, [x8, #0x130]
000000000030de08	blr	x8
000000000030de0c	cmp	w19, w0
000000000030de10	b.ge	0x30e4b0
000000000030de14	ldr	w8, [sp, #0xc4]
000000000030de18	cbz	w8, 0x30de38
000000000030de1c	ldr	w19, [sp, #0xf0]
000000000030de20	ldr	x0, [sp, #0x78]
000000000030de24	bl	__ZNK5ccAdj11GetFragInfoEv
000000000030de28	mov	x1, x19
000000000030de2c	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
000000000030de30	fcmp	d0, d8
000000000030de34	b.mi	0x30e4a4
000000000030de38	ldr	w1, [sp, #0xf0]
000000000030de3c	ldr	x0, [sp, #0xd0]
000000000030de40	ldr	x8, [x0]
000000000030de44	ldr	x8, [x8, #0x198]
000000000030de48	blr	x8
000000000030de4c	mov	x28, x0
000000000030de50	ldr	w8, [x0, #0x14]
000000000030de54	cmp	w8, #0xe6
000000000030de58	b.eq	0x30de9c
000000000030de5c	cmp	w8, #0xe8
000000000030de60	b.ne	0x30dec8
000000000030de64	ldr	x0, [sp, #0xd0]
000000000030de68	mov	w1, #0x20
000000000030de6c	mov	w2, #0x10
000000000030de70	mov	w3, #0x0
000000000030de74	mov	x4, #0x0
000000000030de78	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000030de7c	ldrsw	x8, [sp, #0xf0]
000000000030de80	ldr	x9, [x0, #0x38]
000000000030de84	mov	w10, #0x38
000000000030de88	smull	x8, w8, w10
000000000030de8c	ldr	w8, [x9, x8]
000000000030de90	cbz	w8, 0x30e4a4
000000000030de94	mov	w27, #0xe5
000000000030de98	b	0x30ded4
000000000030de9c	add	x8, sp, #0xf0
000000000030dea0	str	x8, [x20, #0x58]
000000000030dea4	add	x0, sp, #0x2f8
000000000030dea8	add	x1, sp, #0xf0
000000000030deac	add	x3, sp, #0x1c8
000000000030deb0	add	x4, sp, #0x170
000000000030deb4	mov	x2, x24
000000000030deb8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000030debc	mov	w8, #-0x1
000000000030dec0	str	w8, [x0, #0x20]
000000000030dec4	b	0x30e4a4
000000000030dec8	cmp	w8, #0xf3
000000000030decc	ldr	w9, [sp, #0x5c]
000000000030ded0	csel	w27, w9, w8, eq
000000000030ded4	add	x0, sp, #0x1c8
000000000030ded8	bl	__ZN16LineNotationAtomC2Ev
000000000030dedc	mov	x0, x28
000000000030dee0	adrp	x1, 1736 ; 0x9d5000
000000000030dee4	add	x1, x1, #0x808
000000000030dee8	adrp	x2, 1736 ; 0x9d5000
000000000030deec	add	x2, x2, #0xc38
000000000030def0	mov	x3, #0x0
000000000030def4	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000030def8	mov	x23, x0
000000000030defc	str	w27, [sp, #0x1d0]
000000000030df00	adrp	x1, 1544 ; 0x915000
000000000030df04	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000030df08	cmp	w27, #0x77
000000000030df0c	b.ge	0x30df4c
000000000030df10	ldr	x0, [sp, #0x70]
000000000030df14	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000030df18	cbz	x23, 0x30e178
000000000030df1c	ldr	w8, [x23, #0x130]
000000000030df20	cmn	w8, #0x1e7
000000000030df24	b.eq	0x30e080
000000000030df28	ldr	w19, [x23, #0x134]
000000000030df2c	ldr	w8, [x23, #0x60]
000000000030df30	cmp	w8, #0x1
000000000030df34	b.eq	0x30e07c
000000000030df38	cmp	w8, #0x2
000000000030df3c	b.eq	0x30dff8
000000000030df40	cmp	w8, #0x3
000000000030df44	b.eq	0x30e07c
000000000030df48	b	0x30e080
000000000030df4c	cmp	w27, #0xdc
000000000030df50	b.eq	0x30dfd0
000000000030df54	cmp	w27, #0xdd
; ... (truncated 1593 instructions)
```

### `LineNotationMol::ReadFragment(CDXObject const*, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&, std::__1::map<CDXNode const*, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>, std::__1::less<CDXNode const*>, std::__1::allocator<std::__1::pair<CDXNode const* const, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>>>>&, CDXObject const*)`

- **符号原名**：`__ZN15LineNotationMol12ReadFragmentEPK9CDXObjectS2_RNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEESD_SD_RKSC_RNS4_IPK7CDXNodeNS3_6vectorIPSG_NS7_ISK_EEEENS5_ISI_EENS7_INS8_IKSI_SM_EEEEEES2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1616 行

```asm
0000000000367500	stp	x28, x27, [sp, #-0x60]!
0000000000367504	stp	x26, x25, [sp, #0x10]
0000000000367508	stp	x24, x23, [sp, #0x20]
000000000036750c	stp	x22, x21, [sp, #0x30]
0000000000367510	stp	x20, x19, [sp, #0x40]
0000000000367514	stp	x29, x30, [sp, #0x50]
0000000000367518	add	x29, sp, #0x50
000000000036751c	sub	sp, sp, #0x250
0000000000367520	str	x1, [sp, #0x70]
0000000000367524	cbz	x2, 0x368ca8
0000000000367528	mov	x24, x7
000000000036752c	mov	x26, x6
0000000000367530	mov	x27, x5
0000000000367534	mov	x20, x4
0000000000367538	mov	x21, x2
000000000036753c	mov	x19, x0
0000000000367540	sub	x0, x29, #0x78
0000000000367544	str	x3, [sp, #0x80]
0000000000367548	mov	x1, x3
000000000036754c	bl	__ZNSt3__13mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEC2B8ue170006ERKS8_
0000000000367550	sub	x0, x29, #0x90
0000000000367554	mov	x1, x20
0000000000367558	bl	__ZNSt3__13mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEC2B8ue170006ERKS8_
000000000036755c	str	x20, [sp, #0x78]
0000000000367560	str	x21, [sp, #0x38]
0000000000367564	mov	x0, x21
0000000000367568	mov	w1, #0x8004
000000000036756c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000367570	mov	x28, x0
0000000000367574	mov	x23, x1
0000000000367578	ldr	x8, [x29, #0x10]
000000000036757c	str	x8, [sp, #0x30]
0000000000367580	sub	x8, x29, #0xa8
0000000000367584	add	x8, x8, #0x8
0000000000367588	stp	xzr, xzr, [x29, #-0xa0]
000000000036758c	str	x8, [sp, #0x58]
0000000000367590	stp	xzr, x8, [x29, #-0xb0]
0000000000367594	sub	x8, x29, #0xc0
0000000000367598	add	x8, x8, #0x8
000000000036759c	stp	x8, xzr, [x29, #-0xc0]
00000000003675a0	str	x8, [sp, #0x68]
00000000003675a4	sub	x8, x29, #0xd8
00000000003675a8	add	x8, x8, #0x8
00000000003675ac	stp	xzr, xzr, [x29, #-0xd0]
00000000003675b0	str	x8, [sp, #0x60]
00000000003675b4	stp	xzr, x8, [x29, #-0xe0]
00000000003675b8	sub	x8, x29, #0xf0
00000000003675bc	add	x8, x8, #0x8
00000000003675c0	stp	x8, xzr, [x29, #-0xf0]
00000000003675c4	cmp	x0, x1
00000000003675c8	b.eq	0x367d54
00000000003675cc	add	x8, sp, #0xc0
00000000003675d0	add	x9, x8, #0x10
00000000003675d4	str	x9, [sp, #0x50]
00000000003675d8	add	x9, x8, #0x90
00000000003675dc	str	x9, [sp, #0x28]
00000000003675e0	add	x8, x8, #0xc8
00000000003675e4	str	x8, [sp, #0x40]
00000000003675e8	adrp	x20, 1532 ; 0x963000
00000000003675ec	add	x20, x20, #0x424
00000000003675f0	ldr	x0, [x28, #0x28]
00000000003675f4	cbz	x0, 0x367a2c
00000000003675f8	adrp	x1, 1646 ; 0x9d5000
00000000003675fc	add	x1, x1, #0x3e0
0000000000367600	adrp	x2, 1623 ; 0x9be000
0000000000367604	add	x2, x2, #0xc00
0000000000367608	mov	x3, #0x0
000000000036760c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000367610	str	x0, [sp, #0x88]
0000000000367614	cbz	x0, 0x367a2c
0000000000367618	add	x0, sp, #0xc0
000000000036761c	bl	__ZN16LineNotationAtomC2Ev
0000000000367620	ldr	x0, [sp, #0x88]
0000000000367624	mov	x1, #0x0
0000000000367628	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
000000000036762c	mov	x1, x0
0000000000367630	ldr	x0, [sp, #0x50]
0000000000367634	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000367638	ldr	x25, [sp, #0x88]
000000000036763c	ldrh	w8, [x25, #0x14c]
0000000000367640	sub	w9, w8, #0x435
0000000000367644	cmp	w9, #0x2
0000000000367648	b.hs	0x367654
000000000036764c	ldrsb	w8, [x25, #0x14e]
0000000000367650	b	0x367684
0000000000367654	cmp	w8, #0x423
0000000000367658	b.ne	0x367688
000000000036765c	ldrsb	w8, [x25, #0x14e]
0000000000367660	cbz	w8, 0x367678
0000000000367664	ldp	x10, x9, [x25, #0x1e8]
0000000000367668	sub	x9, x9, x10
000000000036766c	lsr	x9, x9, #3
0000000000367670	sub	w8, w8, w9
0000000000367674	b	0x367684
0000000000367678	ldp	x9, x8, [x25, #0x1e8]
000000000036767c	sub	x8, x8, x9
0000000000367680	lsr	x8, x8, #3
0000000000367684	str	w8, [sp, #0x148]
0000000000367688	ldr	w8, [x25, #0x150]
000000000036768c	str	w8, [sp, #0x14c]
0000000000367690	ldr	w8, [x25, #0x13c]
0000000000367694	cmp	w8, #0xe
0000000000367698	b.hi	0x367704
000000000036769c	adr	x9, #16
00000000003676a0	ldrb	w10, [x20, x8]
00000000003676a4	add	x9, x9, x10, lsl #2
00000000003676a8	br	x9
00000000003676ac	mov	x0, x25
00000000003676b0	mov	w1, #0x8003
00000000003676b4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003676b8	cmp	x0, x1
00000000003676bc	b.eq	0x3676d4
00000000003676c0	sub	x0, x29, #0xa8
00000000003676c4	add	x1, sp, #0x88
00000000003676c8	add	x2, sp, #0x88
00000000003676cc	bl	__ZNSt3__16__treeIPK7CDXNode7CDXlessIS3_ENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003676d0	b	0x3679d0
00000000003676d4	ldr	x0, [sp, #0x88]
00000000003676d8	mov	x1, #0x0
00000000003676dc	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
00000000003676e0	mov	x1, x0
00000000003676e4	ldr	x0, [sp, #0x50]
00000000003676e8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003676ec	b	0x367954
00000000003676f0	ldr	x8, [x25, #0x248]
00000000003676f4	cbz	x8, 0x367908
00000000003676f8	ldp	x9, x8, [x8]
00000000003676fc	cmp	x9, x8
0000000000367700	b.eq	0x367908
0000000000367704	mov	x0, x25
0000000000367708	mov	x1, #0x0
000000000036770c	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
0000000000367710	mov	x1, x0
0000000000367714	ldr	x0, [sp, #0x50]
0000000000367718	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000036771c	b	0x367954
0000000000367720	ldr	x0, [sp, #0x30]
0000000000367724	cbz	x0, 0x367940
0000000000367728	adrp	x1, 1646 ; 0x9d5000
000000000036772c	add	x1, x1, #0x3e0
0000000000367730	adrp	x2, 1623 ; 0x9be000
0000000000367734	add	x2, x2, #0xc00
0000000000367738	mov	x3, #0x0
000000000036773c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000367740	str	x0, [sp, #0xb8]
0000000000367744	cbz	x0, 0x367944
0000000000367748	ldr	w8, [x25, #0x168]
000000000036774c	cmp	w8, #0x3
0000000000367750	b.eq	0x367944
0000000000367754	ldp	x8, x9, [x25, #0x1e8]
0000000000367758	cmp	x8, x9
000000000036775c	b.eq	0x3679d0
0000000000367760	add	x8, sp, #0xb8
0000000000367764	str	x8, [sp, #0xa0]
0000000000367768	add	x1, sp, #0xb8
000000000036776c	add	x3, sp, #0xa0
0000000000367770	sub	x4, x29, #0x60
0000000000367774	mov	x0, x24
0000000000367778	adrp	x2, 1597 ; 0x9a4000
000000000036777c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000367780	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000367784	mov	x25, x0
0000000000367788	ldr	x8, [sp, #0x88]
000000000036778c	ldr	x22, [x8, #0x1e8]
0000000000367790	ldr	x8, [x0, #0x30]
0000000000367794	ldr	x9, [x0, #0x38]!
0000000000367798	cmp	x8, x9
000000000036779c	b.eq	0x367a68
00000000003677a0	ldr	x9, [x22]
00000000003677a4	str	x9, [x8], #0x8
00000000003677a8	str	x8, [x25, #0x30]
00000000003677ac	b	0x3679d0
00000000003677b0	mov	x0, x25
00000000003677b4	mov	x1, #0x0
00000000003677b8	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
00000000003677bc	mov	x1, x0
00000000003677c0	ldr	x0, [sp, #0x50]
00000000003677c4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003677c8	ldrb	w8, [sp, #0xe7]
00000000003677cc	sxtb	w9, w8
00000000003677d0	ldr	x10, [sp, #0xd8]
00000000003677d4	cmp	w9, #0x0
00000000003677d8	csel	x8, x10, x8, lt
00000000003677dc	cbnz	x8, 0x367954
00000000003677e0	bl	__Z11csGetPTablev
00000000003677e4	ldr	x1, [sp, #0x88]
00000000003677e8	ldrh	w8, [x1, #0x140]
00000000003677ec	cbz	w8, 0x367954
00000000003677f0	ldp	x9, x10, [x0, #0x8]
00000000003677f4	sub	x10, x10, x9
00000000003677f8	lsr	x10, x10, #3
00000000003677fc	mov	w11, #0xaf8b
0000000000367800	movk	w11, #0x8af8, lsl #16
0000000000367804	mul	w10, w10, w11
0000000000367808	cmp	w10, w8
000000000036780c	b.le	0x367954
0000000000367810	mov	w11, #0x118
0000000000367814	umaddl	x10, w8, w11, x9
0000000000367818	ldrsb	w10, [x10, #0x4f]
000000000036781c	tbnz	w10, #0x1f, 0x367ab0
0000000000367820	and	x8, x10, #0xff
0000000000367824	cbnz	x8, 0x367abc
0000000000367828	b	0x367954
000000000036782c	ldrh	w8, [x25, #0x140]
0000000000367830	sub	w9, w8, #0x1
0000000000367834	cmp	w9, #0x77
0000000000367838	csel	w8, w8, wzr, lo
000000000036783c	str	w8, [sp, #0xc8]
0000000000367840	ldr	x0, [sp, #0x50]
0000000000367844	adrp	x1, 1454 ; 0x915000
0000000000367848	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000036784c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000367850	ldr	x1, [sp, #0x88]
0000000000367854	ldrsb	w8, [x1, #0x13b]
0000000000367858	ldrsh	w9, [x1, #0x144]
000000000036785c	str	w8, [sp, #0x108]
0000000000367860	str	w9, [sp, #0xc4]
0000000000367864	ldr	w8, [x1, #0x170]
0000000000367868	str	w8, [sp, #0x12c]
000000000036786c	ldr	x21, [x1, #0x200]
0000000000367870	cbz	x21, 0x3678e0
0000000000367874	ldp	x8, x9, [x21]
0000000000367878	cmp	x8, x9
000000000036787c	b.eq	0x3678e0
0000000000367880	ldp	x9, x8, [x19]
0000000000367884	sub	x8, x8, x9
0000000000367888	lsr	x8, x8, #3
000000000036788c	mov	w9, #0xc235
0000000000367890	movk	w9, #0x4f72, lsl #16
0000000000367894	mul	w8, w8, w9
0000000000367898	str	w8, [sp, #0xb8]
000000000036789c	add	x8, sp, #0xb8
00000000003678a0	str	x8, [sp, #0xa0]
00000000003678a4	sub	x0, x29, #0xc0
00000000003678a8	add	x1, sp, #0xb8
00000000003678ac	add	x3, sp, #0xa0
00000000003678b0	sub	x4, x29, #0x60
00000000003678b4	adrp	x2, 1597 ; 0x9a4000
00000000003678b8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003678bc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000003678c0	add	x0, x0, #0x28
00000000003678c4	cmp	x0, x21
00000000003678c8	b.eq	0x3678dc
00000000003678cc	ldp	x1, x2, [x21]
00000000003678d0	sub	x8, x2, x1
00000000003678d4	asr	x3, x8, #2
00000000003678d8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000003678dc	ldr	x1, [sp, #0x88]
00000000003678e0	add	x0, sp, #0xc0
00000000003678e4	mov	x2, x26
; ... (truncated 1366 instructions)
```

### `LineNotationMol::LineNotationMol(CDXObject const*)`

- **符号原名**：`__ZN15LineNotationMolC2EPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：600 行

```asm
000000000036905c	sub	sp, sp, #0x1f0
0000000000369060	stp	x28, x27, [sp, #0x190]
0000000000369064	stp	x26, x25, [sp, #0x1a0]
0000000000369068	stp	x24, x23, [sp, #0x1b0]
000000000036906c	stp	x22, x21, [sp, #0x1c0]
0000000000369070	stp	x20, x19, [sp, #0x1d0]
0000000000369074	stp	x29, x30, [sp, #0x1e0]
0000000000369078	add	x29, sp, #0x1e0
000000000036907c	mov	x19, x0
0000000000369080	movi.2d	v0, #0000000000000000
0000000000369084	stp	q0, q0, [x0, #0x10]
0000000000369088	str	q0, [x0]
000000000036908c	mov	x25, x0
0000000000369090	str	q0, [x25, #0x40]!
0000000000369094	mov	x8, #-0x1
0000000000369098	stp	x8, x8, [x0, #0x30]
000000000036909c	mov	x8, x0
00000000003690a0	str	xzr, [x8, #0xa8]!
00000000003690a4	mov	x28, x0
00000000003690a8	str	x8, [x28, #0xa0]!
00000000003690ac	str	xzr, [x0, #0xb0]
00000000003690b0	stp	q0, q0, [x0, #0x50]
00000000003690b4	stp	q0, q0, [x0, #0x70]
00000000003690b8	str	q0, [x0, #0x90]
00000000003690bc	mov	x8, x0
00000000003690c0	str	xzr, [x8, #0xc0]!
00000000003690c4	mov	x21, x0
00000000003690c8	str	x8, [x21, #0xb8]!
00000000003690cc	str	xzr, [x0, #0xc8]
00000000003690d0	cbz	x1, 0x3696f0
00000000003690d4	mov	x0, x1
00000000003690d8	mov	w1, #0x8001
00000000003690dc	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003690e0	cmp	x0, x1
00000000003690e4	b.eq	0x3696f0
00000000003690e8	ldr	x0, [x0, #0x28]
00000000003690ec	cbz	x0, 0x3696f0
00000000003690f0	adrp	x1, 1644 ; 0x9d5000
00000000003690f4	add	x1, x1, #0x3e0
00000000003690f8	adrp	x2, 1625 ; 0x9c2000
00000000003690fc	add	x2, x2, #0x218
0000000000369100	mov	x3, #0x0
0000000000369104	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000369108	cbz	x0, 0x3696f0
000000000036910c	mov	x22, x0
0000000000369110	sub	x0, x29, #0x90
0000000000369114	mov	x1, x22
0000000000369118	mov	w2, #0x8003
000000000036911c	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
0000000000369120	stp	x25, x28, [sp, #0x18]
0000000000369124	sub	x8, x29, #0xa8
0000000000369128	add	x20, x8, #0x8
000000000036912c	stp	xzr, xzr, [x29, #-0xa0]
0000000000369130	stur	x20, [x29, #-0xa8]
0000000000369134	mov	w8, #0x1
0000000000369138	stur	w8, [x29, #-0xac]
000000000036913c	mov	x0, x22
0000000000369140	mov	w1, #0x800d
0000000000369144	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000369148	mov	x24, x0
000000000036914c	mov	x23, x1
0000000000369150	stp	xzr, xzr, [x29, #-0xc8]
0000000000369154	stur	xzr, [x29, #-0xb8]
0000000000369158	stp	xzr, xzr, [x29, #-0xe0]
000000000036915c	stur	xzr, [x29, #-0xd0]
0000000000369160	stp	xzr, xzr, [sp, #0xe8]
0000000000369164	str	xzr, [sp, #0xf8]
0000000000369168	cmp	x0, x1
000000000036916c	b.eq	0x369244
0000000000369170	adrp	x25, 1644 ; 0x9d5000
0000000000369174	add	x25, x25, #0x3e0
0000000000369178	adrp	x26, 1645 ; 0x9d6000
000000000036917c	add	x26, x26, #0x130
0000000000369180	ldr	x0, [x24, #0x28]
0000000000369184	mov	w1, #0x800e
0000000000369188	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
000000000036918c	mov	x28, x0
0000000000369190	mov	x27, x1
0000000000369194	cmp	x0, x1
0000000000369198	b.eq	0x36920c
000000000036919c	ldr	x0, [x28, #0x28]
00000000003691a0	cbz	x0, 0x3691d4
00000000003691a4	mov	x1, x25
00000000003691a8	mov	x2, x26
00000000003691ac	mov	x3, #0x0
00000000003691b0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003691b4	cbz	x0, 0x3691d4
00000000003691b8	sub	x1, x29, #0xac
00000000003691bc	sub	x3, x29, #0xc8
00000000003691c0	sub	x4, x29, #0xe0
00000000003691c4	add	x5, sp, #0xe8
00000000003691c8	sub	x6, x29, #0xa8
00000000003691cc	mov	x2, x22
00000000003691d0	bl	__ZN12_GLOBAL__N_112ReadStepInfoEPK15CDXReactionStepRiPK9CDXObjectRNSt3__16vectorIPK11CDXFragmentNS7_9allocatorISB_EEEESF_SF_RNS7_3mapIiiNS7_4lessIiEENSC_INS7_4pairIKiiEEEEEE
00000000003691d4	ldr	x9, [x28, #0x8]
00000000003691d8	cbz	x9, 0x3691ec
00000000003691dc	mov	x8, x9
00000000003691e0	ldr	x9, [x9]
00000000003691e4	cbnz	x9, 0x3691dc
00000000003691e8	b	0x369200
00000000003691ec	ldr	x8, [x28, #0x10]
00000000003691f0	ldr	x9, [x8]
00000000003691f4	cmp	x9, x28
00000000003691f8	mov	x28, x8
00000000003691fc	b.ne	0x3691ec
0000000000369200	mov	x28, x8
0000000000369204	cmp	x8, x27
0000000000369208	b.ne	0x36919c
000000000036920c	ldr	x9, [x24, #0x8]
0000000000369210	cbz	x9, 0x369224
0000000000369214	mov	x8, x9
0000000000369218	ldr	x9, [x9]
000000000036921c	cbnz	x9, 0x369214
0000000000369220	b	0x369238
0000000000369224	ldr	x8, [x24, #0x10]
0000000000369228	ldr	x9, [x8]
000000000036922c	cmp	x9, x24
0000000000369230	mov	x24, x8
0000000000369234	b.ne	0x369224
0000000000369238	mov	x24, x8
000000000036923c	cmp	x8, x23
0000000000369240	b.ne	0x369180
0000000000369244	mov	x0, x22
0000000000369248	mov	w1, #0x800e
000000000036924c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000369250	mov	x24, x0
0000000000369254	mov	x23, x1
0000000000369258	cmp	x0, x1
000000000036925c	ldr	x28, [sp, #0x20]
0000000000369260	b.eq	0x3692e4
0000000000369264	adrp	x25, 1644 ; 0x9d5000
0000000000369268	add	x25, x25, #0x3e0
000000000036926c	adrp	x26, 1645 ; 0x9d6000
0000000000369270	add	x26, x26, #0x130
0000000000369274	ldr	x0, [x24, #0x28]
0000000000369278	cbz	x0, 0x3692ac
000000000036927c	mov	x1, x25
0000000000369280	mov	x2, x26
0000000000369284	mov	x3, #0x0
0000000000369288	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000036928c	cbz	x0, 0x3692ac
0000000000369290	sub	x1, x29, #0xac
0000000000369294	sub	x3, x29, #0xc8
0000000000369298	sub	x4, x29, #0xe0
000000000036929c	add	x5, sp, #0xe8
00000000003692a0	sub	x6, x29, #0xa8
00000000003692a4	mov	x2, x22
00000000003692a8	bl	__ZN12_GLOBAL__N_112ReadStepInfoEPK15CDXReactionStepRiPK9CDXObjectRNSt3__16vectorIPK11CDXFragmentNS7_9allocatorISB_EEEESF_SF_RNS7_3mapIiiNS7_4lessIiEENSC_INS7_4pairIKiiEEEEEE
00000000003692ac	ldr	x9, [x24, #0x8]
00000000003692b0	cbz	x9, 0x3692c4
00000000003692b4	mov	x8, x9
00000000003692b8	ldr	x9, [x9]
00000000003692bc	cbnz	x9, 0x3692b4
00000000003692c0	b	0x3692d8
00000000003692c4	ldr	x8, [x24, #0x10]
00000000003692c8	ldr	x9, [x8]
00000000003692cc	cmp	x9, x24
00000000003692d0	mov	x24, x8
00000000003692d4	b.ne	0x3692c4
00000000003692d8	mov	x24, x8
00000000003692dc	cmp	x8, x23
00000000003692e0	b.ne	0x369274
00000000003692e4	ldp	x23, x8, [x29, #-0xc8]
00000000003692e8	cmp	x23, x8
00000000003692ec	b.ne	0x369308
00000000003692f0	ldp	x9, x10, [x29, #-0xe0]
00000000003692f4	cmp	x9, x10
00000000003692f8	b.ne	0x369308
00000000003692fc	ldp	x9, x10, [sp, #0xe8]
0000000000369300	cmp	x9, x10
0000000000369304	b.eq	0x369808
0000000000369308	mov	w28, #0x1
000000000036930c	ldr	x25, [sp, #0x18]
0000000000369310	add	x9, sp, #0xd0
0000000000369314	stp	xzr, xzr, [sp, #0xd8]
0000000000369318	add	x27, x9, #0x8
000000000036931c	stp	xzr, x27, [sp, #0xc8]
0000000000369320	add	x9, sp, #0xb8
0000000000369324	add	x9, x9, #0x8
0000000000369328	stp	x9, xzr, [sp, #0xb8]
000000000036932c	add	x9, sp, #0xa0
0000000000369330	add	x9, x9, #0x8
0000000000369334	stp	xzr, xzr, [sp, #0xa8]
0000000000369338	str	x9, [sp, #0xa0]
000000000036933c	cmp	x23, x8
0000000000369340	b.eq	0x369390
0000000000369344	add	x9, sp, #0x88
0000000000369348	stp	xzr, xzr, [sp, #0x90]
000000000036934c	add	x9, x9, #0x8
0000000000369350	str	x9, [sp, #0x88]
0000000000369354	cmp	x23, x8
0000000000369358	b.eq	0x3693ac
000000000036935c	ldr	x2, [x23]
0000000000369360	str	xzr, [sp]
0000000000369364	add	x3, sp, #0xd0
0000000000369368	add	x4, sp, #0xb8
000000000036936c	add	x5, sp, #0xa0
0000000000369370	sub	x6, x29, #0xa8
0000000000369374	add	x7, sp, #0x88
0000000000369378	mov	x0, x19
000000000036937c	mov	x1, x22
0000000000369380	bl	__ZN15LineNotationMol12ReadFragmentEPK9CDXObjectS2_RNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEESD_SD_RKSC_RNS4_IPK7CDXNodeNS3_6vectorIPSG_NS7_ISK_EEEENS5_ISI_EENS7_INS8_IKSI_SM_EEEEEES2_
0000000000369384	add	x23, x23, #0x8
0000000000369388	ldur	x8, [x29, #-0xc0]
000000000036938c	b	0x369354
0000000000369390	ldp	x8, x9, [sp, #0xe8]
0000000000369394	cmp	x8, x9
0000000000369398	b.eq	0x369714
000000000036939c	add	x8, sp, #0x88
00000000003693a0	stp	xzr, xzr, [sp, #0x90]
00000000003693a4	add	x8, x8, #0x8
00000000003693a8	str	x8, [sp, #0x88]
00000000003693ac	cbz	w28, 0x3693cc
00000000003693b0	ldp	x9, x8, [x19]
00000000003693b4	sub	x8, x8, x9
00000000003693b8	lsr	x8, x8, #3
00000000003693bc	mov	w9, #0xc235
00000000003693c0	movk	w9, #0x4f72, lsl #16
00000000003693c4	mul	w8, w8, w9
00000000003693c8	str	w8, [x19, #0x30]
00000000003693cc	ldur	x23, [x29, #-0xe0]
00000000003693d0	ldur	x8, [x29, #-0xd8]
00000000003693d4	cmp	x23, x8
00000000003693d8	b.eq	0x36940c
00000000003693dc	ldr	x2, [x23]
00000000003693e0	str	xzr, [sp]
00000000003693e4	add	x3, sp, #0xd0
00000000003693e8	add	x4, sp, #0xb8
00000000003693ec	add	x5, sp, #0xa0
00000000003693f0	sub	x6, x29, #0xa8
00000000003693f4	add	x7, sp, #0x88
00000000003693f8	mov	x0, x19
00000000003693fc	mov	x1, x22
0000000000369400	bl	__ZN15LineNotationMol12ReadFragmentEPK9CDXObjectS2_RNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEESD_SD_RKSC_RNS4_IPK7CDXNodeNS3_6vectorIPSG_NS7_ISK_EEEENS5_ISI_EENS7_INS8_IKSI_SM_EEEEEES2_
0000000000369404	add	x23, x23, #0x8
0000000000369408	b	0x3693d0
000000000036940c	cbz	w28, 0x36942c
0000000000369410	ldp	x9, x8, [x19]
0000000000369414	sub	x8, x8, x9
0000000000369418	lsr	x8, x8, #3
000000000036941c	mov	w9, #0xc235
0000000000369420	movk	w9, #0x4f72, lsl #16
0000000000369424	mul	w8, w8, w9
0000000000369428	str	w8, [x19, #0x38]
000000000036942c	ldp	x23, x8, [sp, #0xe8]
0000000000369430	cmp	x23, x8
0000000000369434	ldr	x28, [sp, #0x20]
0000000000369438	b.eq	0x369474
000000000036943c	ldr	x2, [x23]
0000000000369440	str	xzr, [sp]
; ... (truncated 350 instructions)
```

### `LineNotationMol::RemoveExplicitHydrogensFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15LineNotationMol33RemoveExplicitHydrogensFromSMILESERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：567 行

```asm
00000000004a4590	sub	sp, sp, #0x50
00000000004a4594	stp	x20, x19, [sp, #0x30]
00000000004a4598	stp	x29, x30, [sp, #0x40]
00000000004a459c	add	x29, sp, #0x40
00000000004a45a0	mov	x19, x8
00000000004a45a4	ldrsb	w8, [x0, #0x17]
00000000004a45a8	tbnz	w8, #0x1f, 0x4a45c0
00000000004a45ac	ldr	q0, [x0]
00000000004a45b0	str	q0, [x19]
00000000004a45b4	ldr	x8, [x0, #0x10]
00000000004a45b8	str	x8, [x19, #0x10]
00000000004a45bc	b	0x4a45cc
00000000004a45c0	ldp	x1, x2, [x0]
00000000004a45c4	mov	x0, x19
00000000004a45c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004a45cc	adrp	x1, 1158 ; 0x92a000
00000000004a45d0	add	x1, x1, #0xa85 ; literal pool for: "nH"
00000000004a45d4	add	x0, sp, #0x18
00000000004a45d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a45dc	adrp	x1, 1158 ; 0x92a000
00000000004a45e0	add	x1, x1, #0xa88 ; literal pool for: "n "
00000000004a45e4	mov	x0, sp
00000000004a45e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a45ec	adrp	x5, 1141 ; 0x919000
00000000004a45f0	add	x5, x5, #0x27f ; literal pool for: "_"
00000000004a45f4	add	x1, sp, #0x18
00000000004a45f8	mov	x2, sp
00000000004a45fc	mov	x0, x19
00000000004a4600	mov	w3, #0x1
00000000004a4604	mov	w4, #0x0
00000000004a4608	mov	w6, #-0x1
00000000004a460c	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000004a4610	ldrsb	w8, [sp, #0x17]
00000000004a4614	tbz	w8, #0x1f, 0x4a4620
00000000004a4618	ldr	x0, [sp]
00000000004a461c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4620	ldrsb	w8, [sp, #0x2f]
00000000004a4624	tbz	w8, #0x1f, 0x4a4630
00000000004a4628	ldr	x0, [sp, #0x18]
00000000004a462c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4630	adrp	x1, 1158 ; 0x92a000
00000000004a4634	add	x1, x1, #0xa8b ; literal pool for: "H8"
00000000004a4638	add	x0, sp, #0x18
00000000004a463c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4640	adrp	x1, 1137 ; 0x915000
00000000004a4644	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a4648	mov	x0, sp
00000000004a464c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4650	adrp	x5, 1141 ; 0x919000
00000000004a4654	add	x5, x5, #0x27f ; literal pool for: "_"
00000000004a4658	add	x1, sp, #0x18
00000000004a465c	mov	x2, sp
00000000004a4660	mov	x0, x19
00000000004a4664	mov	w3, #0x1
00000000004a4668	mov	w4, #0x0
00000000004a466c	mov	w6, #-0x1
00000000004a4670	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000004a4674	ldrsb	w8, [sp, #0x17]
00000000004a4678	tbz	w8, #0x1f, 0x4a4684
00000000004a467c	ldr	x0, [sp]
00000000004a4680	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4684	ldrsb	w8, [sp, #0x2f]
00000000004a4688	tbz	w8, #0x1f, 0x4a4694
00000000004a468c	ldr	x0, [sp, #0x18]
00000000004a4690	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4694	adrp	x1, 1158 ; 0x92a000
00000000004a4698	add	x1, x1, #0xa8e ; literal pool for: "H7"
00000000004a469c	add	x0, sp, #0x18
00000000004a46a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a46a4	adrp	x1, 1137 ; 0x915000
00000000004a46a8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a46ac	mov	x0, sp
00000000004a46b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a46b4	adrp	x5, 1141 ; 0x919000
00000000004a46b8	add	x5, x5, #0x27f ; literal pool for: "_"
00000000004a46bc	add	x1, sp, #0x18
00000000004a46c0	mov	x2, sp
00000000004a46c4	mov	x0, x19
00000000004a46c8	mov	w3, #0x1
00000000004a46cc	mov	w4, #0x0
00000000004a46d0	mov	w6, #-0x1
00000000004a46d4	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000004a46d8	ldrsb	w8, [sp, #0x17]
00000000004a46dc	tbz	w8, #0x1f, 0x4a46e8
00000000004a46e0	ldr	x0, [sp]
00000000004a46e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a46e8	ldrsb	w8, [sp, #0x2f]
00000000004a46ec	tbz	w8, #0x1f, 0x4a46f8
00000000004a46f0	ldr	x0, [sp, #0x18]
00000000004a46f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a46f8	adrp	x1, 1158 ; 0x92a000
00000000004a46fc	add	x1, x1, #0xa91 ; literal pool for: "H6"
00000000004a4700	add	x0, sp, #0x18
00000000004a4704	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4708	adrp	x1, 1137 ; 0x915000
00000000004a470c	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a4710	mov	x0, sp
00000000004a4714	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4718	adrp	x5, 1141 ; 0x919000
00000000004a471c	add	x5, x5, #0x27f ; literal pool for: "_"
00000000004a4720	add	x1, sp, #0x18
00000000004a4724	mov	x2, sp
00000000004a4728	mov	x0, x19
00000000004a472c	mov	w3, #0x1
00000000004a4730	mov	w4, #0x0
00000000004a4734	mov	w6, #-0x1
00000000004a4738	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000004a473c	ldrsb	w8, [sp, #0x17]
00000000004a4740	tbz	w8, #0x1f, 0x4a474c
00000000004a4744	ldr	x0, [sp]
00000000004a4748	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a474c	ldrsb	w8, [sp, #0x2f]
00000000004a4750	tbz	w8, #0x1f, 0x4a475c
00000000004a4754	ldr	x0, [sp, #0x18]
00000000004a4758	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a475c	adrp	x1, 1158 ; 0x92a000
00000000004a4760	add	x1, x1, #0xa94 ; literal pool for: "H5"
00000000004a4764	add	x0, sp, #0x18
00000000004a4768	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a476c	adrp	x1, 1137 ; 0x915000
00000000004a4770	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a4774	mov	x0, sp
00000000004a4778	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a477c	adrp	x5, 1141 ; 0x919000
00000000004a4780	add	x5, x5, #0x27f ; literal pool for: "_"
00000000004a4784	add	x1, sp, #0x18
00000000004a4788	mov	x2, sp
00000000004a478c	mov	x0, x19
00000000004a4790	mov	w3, #0x1
00000000004a4794	mov	w4, #0x0
00000000004a4798	mov	w6, #-0x1
00000000004a479c	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000004a47a0	ldrsb	w8, [sp, #0x17]
00000000004a47a4	tbz	w8, #0x1f, 0x4a47b0
00000000004a47a8	ldr	x0, [sp]
00000000004a47ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a47b0	ldrsb	w8, [sp, #0x2f]
00000000004a47b4	tbz	w8, #0x1f, 0x4a47c0
00000000004a47b8	ldr	x0, [sp, #0x18]
00000000004a47bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a47c0	adrp	x1, 1158 ; 0x92a000
00000000004a47c4	add	x1, x1, #0xa97 ; literal pool for: "H4"
00000000004a47c8	add	x0, sp, #0x18
00000000004a47cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a47d0	adrp	x1, 1137 ; 0x915000
00000000004a47d4	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a47d8	mov	x0, sp
00000000004a47dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a47e0	adrp	x5, 1141 ; 0x919000
00000000004a47e4	add	x5, x5, #0x27f ; literal pool for: "_"
00000000004a47e8	add	x1, sp, #0x18
00000000004a47ec	mov	x2, sp
00000000004a47f0	mov	x0, x19
00000000004a47f4	mov	w3, #0x1
00000000004a47f8	mov	w4, #0x0
00000000004a47fc	mov	w6, #-0x1
00000000004a4800	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000004a4804	ldrsb	w8, [sp, #0x17]
00000000004a4808	tbz	w8, #0x1f, 0x4a4814
00000000004a480c	ldr	x0, [sp]
00000000004a4810	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4814	ldrsb	w8, [sp, #0x2f]
00000000004a4818	tbz	w8, #0x1f, 0x4a4824
00000000004a481c	ldr	x0, [sp, #0x18]
00000000004a4820	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4824	adrp	x1, 1158 ; 0x92a000
00000000004a4828	add	x1, x1, #0xa9a ; literal pool for: "H3"
00000000004a482c	add	x0, sp, #0x18
00000000004a4830	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4834	adrp	x1, 1137 ; 0x915000
00000000004a4838	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a483c	mov	x0, sp
00000000004a4840	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4844	adrp	x5, 1141 ; 0x919000
00000000004a4848	add	x5, x5, #0x27f ; literal pool for: "_"
00000000004a484c	add	x1, sp, #0x18
00000000004a4850	mov	x2, sp
00000000004a4854	mov	x0, x19
00000000004a4858	mov	w3, #0x1
00000000004a485c	mov	w4, #0x0
00000000004a4860	mov	w6, #-0x1
00000000004a4864	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000004a4868	ldrsb	w8, [sp, #0x17]
00000000004a486c	tbz	w8, #0x1f, 0x4a4878
00000000004a4870	ldr	x0, [sp]
00000000004a4874	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4878	ldrsb	w8, [sp, #0x2f]
00000000004a487c	tbz	w8, #0x1f, 0x4a4888
00000000004a4880	ldr	x0, [sp, #0x18]
00000000004a4884	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4888	adrp	x1, 1158 ; 0x92a000
00000000004a488c	add	x1, x1, #0xa9d ; literal pool for: "H2"
00000000004a4890	add	x0, sp, #0x18
00000000004a4894	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4898	adrp	x1, 1137 ; 0x915000
00000000004a489c	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a48a0	mov	x0, sp
00000000004a48a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a48a8	adrp	x5, 1141 ; 0x919000
00000000004a48ac	add	x5, x5, #0x27f ; literal pool for: "_"
00000000004a48b0	add	x1, sp, #0x18
00000000004a48b4	mov	x2, sp
00000000004a48b8	mov	x0, x19
00000000004a48bc	mov	w3, #0x1
00000000004a48c0	mov	w4, #0x0
00000000004a48c4	mov	w6, #-0x1
00000000004a48c8	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000004a48cc	ldrsb	w8, [sp, #0x17]
00000000004a48d0	tbz	w8, #0x1f, 0x4a48dc
00000000004a48d4	ldr	x0, [sp]
00000000004a48d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a48dc	ldrsb	w8, [sp, #0x2f]
00000000004a48e0	tbz	w8, #0x1f, 0x4a48ec
00000000004a48e4	ldr	x0, [sp, #0x18]
00000000004a48e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a48ec	adrp	x1, 1158 ; 0x92a000
00000000004a48f0	add	x1, x1, #0xaa0 ; literal pool for: "H1"
00000000004a48f4	add	x0, sp, #0x18
00000000004a48f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a48fc	adrp	x1, 1137 ; 0x915000
00000000004a4900	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a4904	mov	x0, sp
00000000004a4908	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a490c	adrp	x5, 1141 ; 0x919000
00000000004a4910	add	x5, x5, #0x27f ; literal pool for: "_"
00000000004a4914	add	x1, sp, #0x18
00000000004a4918	mov	x2, sp
00000000004a491c	mov	x0, x19
00000000004a4920	mov	w3, #0x1
00000000004a4924	mov	w4, #0x0
00000000004a4928	mov	w6, #-0x1
00000000004a492c	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000004a4930	ldrsb	w8, [sp, #0x17]
00000000004a4934	tbz	w8, #0x1f, 0x4a4940
00000000004a4938	ldr	x0, [sp]
00000000004a493c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4940	ldrsb	w8, [sp, #0x2f]
00000000004a4944	tbz	w8, #0x1f, 0x4a4950
00000000004a4948	ldr	x0, [sp, #0x18]
00000000004a494c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4950	adrp	x1, 1138 ; 0x916000
00000000004a4954	add	x1, x1, #0x415 ; literal pool for: "H"
00000000004a4958	add	x0, sp, #0x18
00000000004a495c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4960	adrp	x1, 1137 ; 0x915000
00000000004a4964	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a4968	mov	x0, sp
00000000004a496c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4970	adrp	x5, 1141 ; 0x919000
00000000004a4974	add	x5, x5, #0x27f ; literal pool for: "_"
; ... (truncated 317 instructions)
```

### `LineNotationMol::operator CDXObject*() const`

- **符号原名**：`__ZNK15LineNotationMolcvP9CDXObjectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：504 行

```asm
000000000049eecc	sub	sp, sp, #0xa0
000000000049eed0	stp	x28, x27, [sp, #0x40]
000000000049eed4	stp	x26, x25, [sp, #0x50]
000000000049eed8	stp	x24, x23, [sp, #0x60]
000000000049eedc	stp	x22, x21, [sp, #0x70]
000000000049eee0	stp	x20, x19, [sp, #0x80]
000000000049eee4	stp	x29, x30, [sp, #0x90]
000000000049eee8	add	x29, sp, #0x90
000000000049eeec	mov	x21, x0
000000000049eef0	mov	w0, #0x2b8
000000000049eef4	bl	0x889298 ; symbol stub for: __Znwm
000000000049eef8	mov	x19, x0
000000000049eefc	mov	w1, #0x0
000000000049ef00	bl	__ZN11CDXDocumentC1Ei
000000000049ef04	mov	w0, #0xf8
000000000049ef08	bl	0x889298 ; symbol stub for: __Znwm
000000000049ef0c	mov	x20, x0
000000000049ef10	mov	w1, #0x0
000000000049ef14	bl	__ZN7CDXPageC1Ei
000000000049ef18	mov	x0, x19
000000000049ef1c	mov	x1, x20
000000000049ef20	bl	__ZN9CDXObject8AddChildEPS_
000000000049ef24	add	x8, sp, #0x18
000000000049ef28	add	x8, x8, #0x8
000000000049ef2c	stp	xzr, xzr, [sp, #0x20]
000000000049ef30	stp	x19, x8, [sp, #0x8]
000000000049ef34	str	x8, [sp, #0x18]
000000000049ef38	ldp	x24, x8, [x21]
000000000049ef3c	cmp	x24, x8
000000000049ef40	b.eq	0x49f050
000000000049ef44	adrp	x22, 1286 ; 0x9a4000
000000000049ef48	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000049ef4c	mov	w19, #0xc235
000000000049ef50	movk	w19, #0x4f72, lsl #16
000000000049ef54	mov	x26, #0x7ffffffffffffffc
000000000049ef58	mov	x27, #0x3fffffffffffffff
000000000049ef5c	mov	x1, x24
000000000049ef60	ldr	w8, [x1, #0x68]!
000000000049ef64	tbnz	w8, #0x1f, 0x49f038
000000000049ef68	str	x1, [sp, #0x38]
000000000049ef6c	add	x0, sp, #0x18
000000000049ef70	add	x3, sp, #0x38
000000000049ef74	add	x4, sp, #0x30
000000000049ef78	mov	x2, x22
000000000049ef7c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000049ef80	mov	x23, x0
000000000049ef84	ldr	x8, [x21]
000000000049ef88	sub	x8, x24, x8
000000000049ef8c	lsr	x8, x8, #3
000000000049ef90	mul	w28, w8, w19
000000000049ef94	ldr	x10, [x0, #0x30]
000000000049ef98	mov	x8, x0
000000000049ef9c	ldr	x11, [x8, #0x38]!
000000000049efa0	cmp	x10, x11
000000000049efa4	b.hs	0x49efb4
000000000049efa8	str	w28, [x10], #0x4
000000000049efac	str	x10, [x23, #0x30]
000000000049efb0	b	0x49f038
000000000049efb4	add	x9, x23, #0x28
000000000049efb8	ldr	x0, [x9]
000000000049efbc	sub	x12, x10, x0
000000000049efc0	asr	x25, x12, #2
000000000049efc4	add	x12, x25, #0x1
000000000049efc8	lsr	x13, x12, #62
000000000049efcc	cbnz	x13, 0x49f5e8
000000000049efd0	sub	x9, x11, x0
000000000049efd4	asr	x11, x9, #1
000000000049efd8	cmp	x11, x12
000000000049efdc	csel	x11, x11, x12, hi
000000000049efe0	cmp	x9, x26
000000000049efe4	csel	x1, x11, x27, lo
000000000049efe8	cbz	x1, 0x49f000
000000000049efec	mov	x0, x8
000000000049eff0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000049eff4	mov	x8, x0
000000000049eff8	ldp	x0, x10, [x23, #0x28]
000000000049effc	b	0x49f004
000000000049f000	mov	x8, #0x0
000000000049f004	add	x9, x8, x25, lsl #2
000000000049f008	mov	x11, x9
000000000049f00c	str	w28, [x11], #0x4
000000000049f010	cmp	x10, x0
000000000049f014	b.eq	0x49f024
000000000049f018	ldr	w12, [x10, #-0x4]!
000000000049f01c	str	w12, [x9, #-0x4]!
000000000049f020	b	0x49f010
000000000049f024	add	x8, x8, x1, lsl #2
000000000049f028	stp	x9, x11, [x23, #0x28]
000000000049f02c	str	x8, [x23, #0x38]
000000000049f030	cbz	x0, 0x49f038
000000000049f034	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049f038	add	x24, x24, #0xe8
000000000049f03c	ldr	x8, [x21, #0x8]
000000000049f040	cmp	x24, x8
000000000049f044	b.ne	0x49ef5c
000000000049f048	ldr	x8, [x21]
000000000049f04c	b	0x49f054
000000000049f050	mov	x8, x24
000000000049f054	sub	x8, x24, x8
000000000049f058	lsr	x8, x8, #3
000000000049f05c	mov	w9, #0xc235
000000000049f060	movk	w9, #0x4f72, lsl #16
000000000049f064	mul	w5, w8, w9
000000000049f068	ldp	x9, x8, [x21, #0x18]
000000000049f06c	sub	x8, x8, x9
000000000049f070	lsr	x8, x8, #4
000000000049f074	mov	w9, #0xaaab
000000000049f078	movk	w9, #0xaaaa, lsl #16
000000000049f07c	mul	w7, w8, w9
000000000049f080	add	w19, w7, w5
000000000049f084	add	w8, w19, #0x2
000000000049f088	str	w8, [sp, #0x38]
000000000049f08c	ldr	w8, [x21, #0x30]
000000000049f090	tbz	w8, #0x1f, 0x49f09c
000000000049f094	ldr	w8, [x21, #0x38]
000000000049f098	tbnz	w8, #0x1f, 0x49f524
000000000049f09c	mov	w0, #0x108
000000000049f0a0	bl	0x889298 ; symbol stub for: __Znwm
000000000049f0a4	mov	x22, x0
000000000049f0a8	add	w1, w19, #0x3
000000000049f0ac	str	w1, [sp, #0x38]
000000000049f0b0	bl	__ZN15CDXReactionStepC1Ei
000000000049f0b4	mov	x26, #0x0
000000000049f0b8	add	x23, x22, #0x30
000000000049f0bc	add	x24, x22, #0x40
000000000049f0c0	mov	x28, #0x3fffffffffffffff
000000000049f0c4	add	x19, x26, #0x1
000000000049f0c8	ldp	x8, x9, [x21, #0x40]
000000000049f0cc	sub	x9, x9, x8
000000000049f0d0	cmp	x19, x9, asr #2
000000000049f0d4	b.hs	0x49f1c8
000000000049f0d8	ldr	w9, [x21, #0x30]
000000000049f0dc	tbz	w9, #0x1f, 0x49f0e4
000000000049f0e0	ldr	w9, [x21, #0x38]
000000000049f0e4	ldr	w8, [x8, x26, lsl #2]
000000000049f0e8	cmp	w8, w9
000000000049f0ec	b.ge	0x49f1c8
000000000049f0f0	ldr	w8, [sp, #0x38]
000000000049f0f4	add	w27, w8, #0x1
000000000049f0f8	ldp	x9, x8, [x22, #0x38]
000000000049f0fc	cmp	x9, x8
000000000049f100	b.hs	0x49f110
000000000049f104	str	w27, [x9], #0x4
000000000049f108	str	x9, [x22, #0x38]
000000000049f10c	b	0x49f194
000000000049f110	ldr	x0, [x23]
000000000049f114	sub	x10, x9, x0
000000000049f118	asr	x25, x10, #2
000000000049f11c	add	x10, x25, #0x1
000000000049f120	lsr	x11, x10, #62
000000000049f124	cbnz	x11, 0x49f5dc
000000000049f128	sub	x8, x8, x0
000000000049f12c	asr	x11, x8, #1
000000000049f130	cmp	x11, x10
000000000049f134	csel	x10, x11, x10, hi
000000000049f138	mov	x11, #0x7ffffffffffffffc
000000000049f13c	cmp	x8, x11
000000000049f140	csel	x1, x10, x28, lo
000000000049f144	cbz	x1, 0x49f15c
000000000049f148	mov	x0, x24
000000000049f14c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000049f150	mov	x8, x0
000000000049f154	ldp	x0, x9, [x22, #0x30]
000000000049f158	b	0x49f160
000000000049f15c	mov	x8, #0x0
000000000049f160	add	x10, x8, x25, lsl #2
000000000049f164	mov	x11, x10
000000000049f168	str	w27, [x11], #0x4
000000000049f16c	cmp	x9, x0
000000000049f170	b.eq	0x49f180
000000000049f174	ldr	w12, [x9, #-0x4]!
000000000049f178	str	w12, [x10, #-0x4]!
000000000049f17c	b	0x49f16c
000000000049f180	add	x8, x8, x1, lsl #2
000000000049f184	stp	x10, x11, [x22, #0x30]
000000000049f188	str	x8, [x22, #0x40]
000000000049f18c	cbz	x0, 0x49f194
000000000049f190	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049f194	ldr	x8, [x21, #0x40]
000000000049f198	ldr	w4, [x8, x26, lsl #2]
000000000049f19c	ldr	w5, [x8, x19, lsl #2]
000000000049f1a0	ldr	x8, [x21, #0x58]
000000000049f1a4	ldr	w6, [x8, x26, lsl #2]
000000000049f1a8	ldr	w7, [x8, x19, lsl #2]
000000000049f1ac	add	x3, sp, #0x38
000000000049f1b0	mov	x0, x21
000000000049f1b4	mov	x1, #0x0
000000000049f1b8	mov	x2, x20
000000000049f1bc	bl	__ZNK15LineNotationMol15GenerateCDXTreeEP8CDXGroupP7CDXPageRiiiii
000000000049f1c0	mov	x26, x19
000000000049f1c4	b	0x49f0c4
000000000049f1c8	add	x23, x22, #0x90
000000000049f1cc	add	x24, x22, #0xa0
000000000049f1d0	mov	x27, #0x3fffffffffffffff
000000000049f1d4	add	x28, x26, #0x1
000000000049f1d8	ldp	x8, x9, [x21, #0x40]
000000000049f1dc	sub	x9, x9, x8
000000000049f1e0	cmp	x28, x9, asr #2
000000000049f1e4	b.hs	0x49f2d4
000000000049f1e8	ldr	w9, [x21, #0x38]
000000000049f1ec	tbnz	w9, #0x1f, 0x49f1fc
000000000049f1f0	ldr	w8, [x8, x26, lsl #2]
000000000049f1f4	cmp	w8, w9
000000000049f1f8	b.ge	0x49f2d4
000000000049f1fc	ldr	w8, [sp, #0x38]
000000000049f200	add	w25, w8, #0x1
000000000049f204	ldp	x9, x8, [x22, #0x98]
000000000049f208	cmp	x9, x8
000000000049f20c	b.hs	0x49f21c
000000000049f210	str	w25, [x9], #0x4
000000000049f214	str	x9, [x22, #0x98]
000000000049f218	b	0x49f2a0
000000000049f21c	ldr	x0, [x23]
000000000049f220	sub	x10, x9, x0
000000000049f224	asr	x19, x10, #2
000000000049f228	add	x10, x19, #0x1
000000000049f22c	lsr	x11, x10, #62
000000000049f230	cbnz	x11, 0x49f5d0
000000000049f234	sub	x8, x8, x0
000000000049f238	asr	x11, x8, #1
000000000049f23c	cmp	x11, x10
000000000049f240	csel	x10, x11, x10, hi
000000000049f244	mov	x11, #0x7ffffffffffffffc
000000000049f248	cmp	x8, x11
000000000049f24c	csel	x1, x10, x27, lo
000000000049f250	cbz	x1, 0x49f268
000000000049f254	mov	x0, x24
000000000049f258	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000049f25c	mov	x8, x0
000000000049f260	ldp	x0, x9, [x22, #0x90]
000000000049f264	b	0x49f26c
000000000049f268	mov	x8, #0x0
000000000049f26c	add	x10, x8, x19, lsl #2
000000000049f270	mov	x11, x10
000000000049f274	str	w25, [x11], #0x4
000000000049f278	cmp	x9, x0
000000000049f27c	b.eq	0x49f28c
000000000049f280	ldr	w12, [x9, #-0x4]!
000000000049f284	str	w12, [x10, #-0x4]!
000000000049f288	b	0x49f278
000000000049f28c	add	x8, x8, x1, lsl #2
000000000049f290	stp	x10, x11, [x22, #0x90]
000000000049f294	str	x8, [x22, #0xa0]
000000000049f298	cbz	x0, 0x49f2a0
000000000049f29c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049f2a0	ldr	x8, [x21, #0x40]
000000000049f2a4	ldr	w4, [x8, x26, lsl #2]
000000000049f2a8	ldr	w5, [x8, x28, lsl #2]
000000000049f2ac	ldr	x8, [x21, #0x58]
000000000049f2b0	ldr	w6, [x8, x26, lsl #2]
; ... (truncated 254 instructions)
```

### `LineNotationMol::GenerateCCMolecule(ccMolecule*, int*, int*, bool, int, int, int, int, bool) const`

- **符号原名**：`__ZNK15LineNotationMol18GenerateCCMoleculeEP10ccMoleculePiS2_biiiib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：394 行

```asm
00000000005ac880	sub	sp, sp, #0x1f0
00000000005ac884	stp	x28, x27, [sp, #0x190]
00000000005ac888	stp	x26, x25, [sp, #0x1a0]
00000000005ac88c	stp	x24, x23, [sp, #0x1b0]
00000000005ac890	stp	x22, x21, [sp, #0x1c0]
00000000005ac894	stp	x20, x19, [sp, #0x1d0]
00000000005ac898	stp	x29, x30, [sp, #0x1e0]
00000000005ac89c	add	x29, sp, #0x1e0
00000000005ac8a0	mov	x26, x7
00000000005ac8a4	mov	x21, x6
00000000005ac8a8	mov	x22, x5
00000000005ac8ac	mov	x4, x3
00000000005ac8b0	mov	x3, x2
00000000005ac8b4	mov	x19, x1
00000000005ac8b8	mov	x23, x0
00000000005ac8bc	ldp	x9, x8, [x0]
00000000005ac8c0	sub	x8, x8, x9
00000000005ac8c4	lsr	x8, x8, #3
00000000005ac8c8	mov	w9, #0xc235
00000000005ac8cc	movk	w9, #0x4f72, lsl #16
00000000005ac8d0	mul	w6, w8, w9
00000000005ac8d4	sub	x0, x29, #0xb8
00000000005ac8d8	mov	x1, x23
00000000005ac8dc	mov	x2, x19
00000000005ac8e0	mov	w5, #0x0
00000000005ac8e4	mov	w7, #0x0
00000000005ac8e8	bl	__ZN23LineMoleculeCCGeneratorC2ERK15LineNotationMolP10ccMoleculePiS5_iii
00000000005ac8ec	ldp	x9, x8, [x23]
00000000005ac8f0	sub	x8, x8, x9
00000000005ac8f4	asr	x8, x8, #3
00000000005ac8f8	mov	x9, #0xc235
00000000005ac8fc	movk	x9, #0x4f72, lsl #16
00000000005ac900	movk	x9, #0x2c23, lsl #32
00000000005ac904	movk	x9, #0x34f7, lsl #48
00000000005ac908	mul	x1, x8, x9
00000000005ac90c	add	x0, x19, #0xe0
00000000005ac910	bl	__ZNSt3__16vectorIP6ccAtomNS_9allocatorIS2_EEE7reserveEm
00000000005ac914	ldp	x9, x8, [x23, #0x18]
00000000005ac918	sub	x8, x8, x9
00000000005ac91c	asr	x8, x8, #4
00000000005ac920	mov	x9, #-0x5555555555555556
00000000005ac924	movk	x9, #0xaaab
00000000005ac928	mul	x1, x8, x9
00000000005ac92c	add	x0, x19, #0xf8
00000000005ac930	bl	__ZNSt3__16vectorIP6ccBondNS_9allocatorIS2_EEE7reserveEm
00000000005ac934	ldp	x8, x9, [x23]
00000000005ac938	cmp	x8, x9
00000000005ac93c	b.eq	0x5ac974
00000000005ac940	cmp	w22, w21
00000000005ac944	b.eq	0x5ac974
00000000005ac948	sxtw	x9, w21
00000000005ac94c	mov	w10, #0xe8
00000000005ac950	smaddl	x24, w22, w10, x8
00000000005ac954	smull	x8, w9, w10
00000000005ac958	smsubl	x20, w22, w10, x8
00000000005ac95c	sub	x0, x29, #0xb8
00000000005ac960	mov	x1, x24
00000000005ac964	bl	__ZN23LineMoleculeCCGeneratorclERK16LineNotationAtom
00000000005ac968	add	x24, x24, #0xe8
00000000005ac96c	subs	x20, x20, #0xe8
00000000005ac970	b.ne	0x5ac95c
00000000005ac974	ldr	w25, [x29, #0x10]
00000000005ac978	ldp	x8, x9, [x23, #0x18]
00000000005ac97c	cmp	x8, x9
00000000005ac980	ccmp	w26, w25, #0x4, ne
00000000005ac984	b.eq	0x5ac9b4
00000000005ac988	sxtw	x9, w25
00000000005ac98c	mov	w10, #0x30
00000000005ac990	smaddl	x24, w26, w10, x8
00000000005ac994	smull	x8, w9, w10
00000000005ac998	smsubl	x20, w26, w10, x8
00000000005ac99c	sub	x0, x29, #0xb8
00000000005ac9a0	mov	x1, x24
00000000005ac9a4	bl	__ZN23LineMoleculeCCGeneratorclERK16LineNotationBond
00000000005ac9a8	add	x24, x24, #0x30
00000000005ac9ac	subs	x20, x20, #0x30
00000000005ac9b0	b.ne	0x5ac99c
00000000005ac9b4	str	x25, [sp, #0x18]
00000000005ac9b8	cmp	w22, w21
00000000005ac9bc	str	x21, [sp, #0x8]
00000000005ac9c0	str	w22, [sp, #0x4]
00000000005ac9c4	mov	w24, #0x0
00000000005ac9c8	b.eq	0x5acb34
00000000005ac9cc	mov	x8, x21
00000000005ac9d0	sxtw	x20, w8
00000000005ac9d4	ldr	x8, [x23]
00000000005ac9d8	mov	w27, #0xe8
00000000005ac9dc	smaddl	x28, w22, w27, x8
00000000005ac9e0	ldp	x9, x10, [x28, #0x70]
00000000005ac9e4	cmp	x9, x10
00000000005ac9e8	b.eq	0x5acb24
00000000005ac9ec	ldr	w8, [x28]
00000000005ac9f0	ldur	w9, [x29, #-0x68]
00000000005ac9f4	sub	w8, w8, w9
00000000005ac9f8	ldur	x9, [x29, #-0xb0]
00000000005ac9fc	ldr	w1, [x9, w8, sxtw #2]
00000000005aca00	mov	x0, x19
00000000005aca04	mov	w2, #0x2
00000000005aca08	bl	__Z18GetTetModelForAtomRK10ccMoleculei12ccStereoCode
00000000005aca0c	mov	x24, x0
00000000005aca10	ldr	x21, [x28, #0x70]
00000000005aca14	ldr	x8, [x28, #0x78]
00000000005aca18	cmp	x21, x8
00000000005aca1c	b.eq	0x5acabc
00000000005aca20	ldr	w9, [x21]
00000000005aca24	tbnz	w9, #0x1f, 0x5aca64
00000000005aca28	mov	x8, #0x0
00000000005aca2c	ldur	w10, [x29, #-0x60]
00000000005aca30	sub	w9, w9, w10
00000000005aca34	ldur	x10, [x29, #-0x98]
00000000005aca38	ldr	w9, [x10, w9, sxtw #2]
00000000005aca3c	add	x10, x24, x8, lsl #2
00000000005aca40	ldr	w10, [x10, #0x48]
00000000005aca44	cmp	w10, w9
00000000005aca48	b.eq	0x5aca5c
00000000005aca4c	add	x8, x8, #0x1
00000000005aca50	cmp	x8, #0x4
00000000005aca54	b.ne	0x5aca3c
00000000005aca58	b	0x5aca64
00000000005aca5c	tst	x8, #0xfffffffc
00000000005aca60	b.eq	0x5acab0
00000000005aca64	mov	w22, #-0x1
00000000005aca68	mov	x25, #0x0
00000000005aca6c	add	x8, x24, x25, lsl #2
00000000005aca70	ldr	w8, [x8, #0x8]
00000000005aca74	cmp	w8, w22
00000000005aca78	b.ne	0x5aca9c
00000000005aca7c	ldr	x8, [x28, #0x70]
00000000005aca80	sub	x8, x21, x8
00000000005aca84	lsr	x1, x8, #2
00000000005aca88	ldr	x8, [x24]
00000000005aca8c	ldr	x8, [x8, #0x10]
00000000005aca90	mov	x0, x24
00000000005aca94	mov	x2, x25
00000000005aca98	blr	x8
00000000005aca9c	add	x25, x25, #0x1
00000000005acaa0	cmp	x25, #0x4
00000000005acaa4	b.ne	0x5aca6c
00000000005acaa8	add	x21, x21, #0x4
00000000005acaac	b	0x5aca14
00000000005acab0	add	x8, x24, x8, lsl #2
00000000005acab4	ldr	w22, [x8, #0x8]
00000000005acab8	b	0x5aca68
00000000005acabc	ldr	x8, [x24]
00000000005acac0	ldr	x8, [x8, #0x10]
00000000005acac4	mov	x0, x24
00000000005acac8	mov	w1, #0x0
00000000005acacc	mov	w2, #0x1
00000000005acad0	blr	x8
00000000005acad4	ldr	w21, [x24, #0x20]
00000000005acad8	ldr	w8, [x28]
00000000005acadc	ldur	w9, [x29, #-0x68]
00000000005acae0	sub	w8, w8, w9
00000000005acae4	ldur	x9, [x29, #-0xb0]
00000000005acae8	ldr	w1, [x9, w8, sxtw #2]
00000000005acaec	ldr	x8, [x19]
00000000005acaf0	ldr	x8, [x8, #0x190]
00000000005acaf4	mov	x0, x19
00000000005acaf8	blr	x8
00000000005acafc	ldr	w8, [x0, #0x48]
00000000005acb00	and	w8, w8, #0xffffc7ff
00000000005acb04	orr	w8, w8, w21, lsl #11
00000000005acb08	str	w8, [x0, #0x48]
00000000005acb0c	ldr	x8, [x24]
00000000005acb10	ldr	x8, [x8, #0x8]
00000000005acb14	mov	x0, x24
00000000005acb18	blr	x8
00000000005acb1c	ldr	x8, [x23]
00000000005acb20	mov	w24, #0x1
00000000005acb24	add	x28, x28, #0xe8
00000000005acb28	smaddl	x9, w20, w27, x8
00000000005acb2c	cmp	x28, x9
00000000005acb30	b.ne	0x5ac9e0
00000000005acb34	ldr	x22, [sp, #0x18]
00000000005acb38	cmp	w26, w22
00000000005acb3c	b.eq	0x5accf0
00000000005acb40	sxtw	x25, w22
00000000005acb44	ldr	x8, [x23, #0x18]
00000000005acb48	mov	w21, #0x30
00000000005acb4c	smaddl	x28, w26, w21, x8
00000000005acb50	add	x20, sp, #0xd0
00000000005acb54	str	w26, [sp, #0x14]
00000000005acb58	ldp	x8, x9, [x28, #0x10]
00000000005acb5c	cmp	x8, x9
00000000005acb60	b.eq	0x5accdc
00000000005acb64	ldr	w8, [x28]
00000000005acb68	ldur	w9, [x29, #-0x60]
00000000005acb6c	sub	w8, w8, w9
00000000005acb70	ldur	x9, [x29, #-0x98]
00000000005acb74	ldr	w1, [x9, w8, sxtw #2]
00000000005acb78	cmp	w1, w26
00000000005acb7c	ccmp	w1, w22, #0x0, ge
00000000005acb80	b.ge	0x5accdc
00000000005acb84	mov	x0, x19
00000000005acb88	bl	__ZNK10ccMolecule14IsBondAromaticEi
00000000005acb8c	tbnz	w0, #0x0, 0x5accdc
00000000005acb90	ldr	w8, [x28]
00000000005acb94	ldur	w9, [x29, #-0x60]
00000000005acb98	sub	w8, w8, w9
00000000005acb9c	ldur	x9, [x29, #-0x98]
00000000005acba0	ldr	w2, [x9, w8, sxtw #2]
00000000005acba4	add	x0, sp, #0xd0
00000000005acba8	mov	x1, x19
00000000005acbac	mov	w3, #0x2
00000000005acbb0	bl	__ZN12ccStereo_sp2C1ERK10ccMoleculei12ccStereoCode
00000000005acbb4	mov	x0, x19
00000000005acbb8	mov	w1, #0x20
00000000005acbbc	mov	w2, #0x10
00000000005acbc0	mov	w3, #0x0
00000000005acbc4	mov	x4, #0x0
00000000005acbc8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005acbcc	ldr	w8, [x28]
00000000005acbd0	ldur	w9, [x29, #-0x60]
00000000005acbd4	sub	w8, w8, w9
00000000005acbd8	ldur	x9, [x29, #-0x98]
00000000005acbdc	ldr	w1, [x9, w8, sxtw #2]
00000000005acbe0	ldr	x0, [x0, #0x18]
00000000005acbe4	ldr	x8, [x0]
00000000005acbe8	ldr	x8, [x8, #0x1a8]
00000000005acbec	blr	x8
00000000005acbf0	ldp	x27, x8, [x28, #0x10]
00000000005acbf4	cmp	x27, x8
00000000005acbf8	b.eq	0x5acc84
00000000005acbfc	ldp	w22, w26, [x0, #0x14]
00000000005acc00	mov	x9, x27
00000000005acc04	mov	x21, x27
00000000005acc08	ldr	w10, [x21]
00000000005acc0c	tbnz	w10, #0x1f, 0x5acc64
00000000005acc10	ldur	w8, [x29, #-0x60]
00000000005acc14	sub	w8, w10, w8
00000000005acc18	ldur	x9, [x29, #-0x98]
00000000005acc1c	ldr	w24, [x9, w8, sxtw #2]
00000000005acc20	mov	x0, x19
00000000005acc24	mov	w1, #0x20
00000000005acc28	mov	w2, #0x10
00000000005acc2c	mov	w3, #0x0
00000000005acc30	mov	x4, #0x0
00000000005acc34	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005acc38	ldr	x0, [x0, #0x18]
00000000005acc3c	ldr	x8, [x0]
00000000005acc40	ldr	x8, [x8, #0x1a8]
00000000005acc44	mov	x1, x24
00000000005acc48	blr	x8
00000000005acc4c	ldp	w8, w9, [x0, #0x14]
00000000005acc50	cmp	w8, w26
00000000005acc54	ccmp	w8, w22, #0x4, ne
00000000005acc58	csel	w10, w9, w8, eq
00000000005acc5c	ldp	x9, x8, [x28, #0x10]
00000000005acc60	b	0x5acc68
00000000005acc64	mov	w10, #-0x1
; ... (truncated 144 instructions)
```

### `LineNotationMol::PerceivedCoupledChiralCenters(ccMolecule const&)`

- **符号原名**：`__ZN15LineNotationMol29PerceivedCoupledChiralCentersERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：339 行

```asm
000000000030d624	stp	x28, x27, [sp, #-0x60]!
000000000030d628	stp	x26, x25, [sp, #0x10]
000000000030d62c	stp	x24, x23, [sp, #0x20]
000000000030d630	stp	x22, x21, [sp, #0x30]
000000000030d634	stp	x20, x19, [sp, #0x40]
000000000030d638	stp	x29, x30, [sp, #0x50]
000000000030d63c	add	x29, sp, #0x50
000000000030d640	sub	sp, sp, #0x2f0
000000000030d644	mov	x21, x1
000000000030d648	mov	x20, x0
000000000030d64c	mov	x0, x1
000000000030d650	bl	__ZNK10ccMolecule9GetStereoEv
000000000030d654	mov	x22, x0
000000000030d658	add	x1, x0, #0x38
000000000030d65c	sub	x0, x29, #0xb8
000000000030d660	bl	__ZN5ccSetC1ERKS_
000000000030d664	ldur	w0, [x29, #-0x64]
000000000030d668	tbnz	w0, #0x1f, 0x30d674
000000000030d66c	cbnz	w0, 0x30d684
000000000030d670	b	0x30daa0
000000000030d674	sub	x0, x29, #0xb8
000000000030d678	bl	__ZNK5ccSet14CountTotalBitsEv
000000000030d67c	stur	w0, [x29, #-0x64]
000000000030d680	cbz	w0, 0x30daa0
000000000030d684	add	x0, sp, #0x108
000000000030d688	mov	x1, x21
000000000030d68c	mov	w2, #0x2
000000000030d690	mov	w3, #0x1
000000000030d694	mov	w4, #0x1
000000000030d698	mov	w5, #0x1
000000000030d69c	bl	__ZN11ccStereoCIPC1ERK10ccMoleculeNS_29ccCIPCalculateUnspecifiedTypeEbbb
000000000030d6a0	mov	x0, x21
000000000030d6a4	mov	w1, #0x0
000000000030d6a8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000030d6ac	mov	x19, x0
000000000030d6b0	mov	x0, x21
000000000030d6b4	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
000000000030d6b8	mov	x23, x0
000000000030d6bc	add	x8, sp, #0xf0
000000000030d6c0	add	x28, x8, #0x8
000000000030d6c4	stp	xzr, xzr, [sp, #0xf8]
000000000030d6c8	stp	xzr, x28, [sp, #0xe8]
000000000030d6cc	add	x8, sp, #0xd8
000000000030d6d0	add	x25, x8, #0x8
000000000030d6d4	stp	x25, xzr, [sp, #0xd8]
000000000030d6d8	sub	x0, x29, #0xb8
000000000030d6dc	mov	w1, #-0x1
000000000030d6e0	bl	__ZNK5ccSet7NextMemEi
000000000030d6e4	mov	x1, x0
000000000030d6e8	add	x24, x19, #0x468
000000000030d6ec	str	x20, [sp]
000000000030d6f0	add	x20, x20, #0xb8
000000000030d6f4	adrp	x26, 1716 ; 0x9c1000
000000000030d6f8	add	x26, x26, #0x5b8
000000000030d6fc	adrp	x27, 1716 ; 0x9c1000
000000000030d700	add	x27, x27, #0x7a8
000000000030d704	stur	w1, [x29, #-0xbc]
000000000030d708	cmn	w1, #0x1
000000000030d70c	b.eq	0x30d7e4
000000000030d710	mov	x0, x24
000000000030d714	bl	__ZNK5ccSet5IsMemEi
000000000030d718	cbz	w0, 0x30d75c
000000000030d71c	ldur	w1, [x29, #-0xbc]
000000000030d720	add	x0, sp, #0x108
000000000030d724	mov	w2, #0x1
000000000030d728	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000030d72c	and	w8, w0, #0xfffffffe
000000000030d730	cmp	w8, #0x2
000000000030d734	b.eq	0x30d748
000000000030d738	cmp	w8, #0x4
000000000030d73c	b.ne	0x30d75c
000000000030d740	add	x8, sp, #0xf0
000000000030d744	b	0x30d74c
000000000030d748	add	x8, sp, #0xd8
000000000030d74c	sub	x1, x29, #0xbc
000000000030d750	sub	x2, x29, #0xbc
000000000030d754	mov	x0, x8
000000000030d758	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000030d75c	ldur	w1, [x29, #-0xbc]
000000000030d760	tbnz	w1, #0x1f, 0x30d7d0
000000000030d764	ldp	x8, x9, [x22, #0x20]
000000000030d768	sub	x9, x9, x8
000000000030d76c	cmp	x1, x9, asr #2
000000000030d770	b.hs	0x30d7d0
000000000030d774	ldr	w8, [x8, x1, lsl #2]
000000000030d778	cmp	w8, #0x7
000000000030d77c	b.ne	0x30d7d0
000000000030d780	mov	x0, x23
000000000030d784	bl	__ZNK17ccGraphicalStereo18GetTetModelForAtomEi
000000000030d788	mov	x1, x26
000000000030d78c	mov	x2, x27
000000000030d790	mov	x3, #0x0
000000000030d794	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000030d798	cbz	x0, 0x30d7d0
000000000030d79c	ldr	w1, [x0, #0x7c]
000000000030d7a0	ldr	x8, [x21]
000000000030d7a4	ldr	x8, [x8, #0x1a8]
000000000030d7a8	mov	x0, x21
000000000030d7ac	blr	x8
000000000030d7b0	ldr	w8, [x0, #0x18]
000000000030d7b4	ldur	w9, [x29, #-0xbc]
000000000030d7b8	cmp	w8, w9
000000000030d7bc	b.ne	0x30d7d0
000000000030d7c0	sub	x1, x29, #0xbc
000000000030d7c4	sub	x2, x29, #0xbc
000000000030d7c8	mov	x0, x20
000000000030d7cc	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000030d7d0	ldur	w1, [x29, #-0xbc]
000000000030d7d4	sub	x0, x29, #0xb8
000000000030d7d8	bl	__ZNK5ccSet7NextMemEi
000000000030d7dc	mov	x1, x0
000000000030d7e0	b	0x30d704
000000000030d7e4	add	x8, sp, #0xc0
000000000030d7e8	add	x24, x8, #0x8
000000000030d7ec	stp	xzr, xzr, [sp, #0xc8]
000000000030d7f0	str	x24, [sp, #0xc0]
000000000030d7f4	ldr	x26, [sp, #0xf0]
000000000030d7f8	cmp	x26, x28
000000000030d7fc	b.eq	0x30da74
000000000030d800	ldr	x8, [sp]
000000000030d804	add	x20, x8, #0xa0
000000000030d808	add	x27, sp, #0xbc
000000000030d80c	adrp	x21, 1687 ; 0x9a4000
000000000030d810	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000030d814	ldr	w1, [x26, #0x1c]
000000000030d818	str	w1, [sp, #0xbc]
000000000030d81c	add	x8, sp, #0x60
000000000030d820	mov	x0, x19
000000000030d824	mov	w2, #0x0
000000000030d828	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
000000000030d82c	ldr	w1, [sp, #0xbc]
000000000030d830	add	x8, sp, #0x8
000000000030d834	mov	x0, x19
000000000030d838	mov	w2, #0x0
000000000030d83c	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
000000000030d840	add	x0, sp, #0x60
000000000030d844	mov	w1, #-0x1
000000000030d848	bl	__ZNK5ccSet7NextMemEi
000000000030d84c	mov	x23, x0
000000000030d850	add	x0, sp, #0x8
000000000030d854	bl	__ZN5ccSetD1Ev
000000000030d858	add	x0, sp, #0x60
000000000030d85c	bl	__ZN5ccSetD1Ev
000000000030d860	cmn	w23, #0x1
000000000030d864	b.eq	0x30da24
000000000030d868	str	wzr, [sp, #0x8]
000000000030d86c	ldr	x8, [x19, #0x420]
000000000030d870	ldr	x0, [x8, w23, sxtw #3]
000000000030d874	mov	w1, #-0x1
000000000030d878	bl	__ZNK5ccSet7NextMemEi
000000000030d87c	mov	x22, x0
000000000030d880	sxtw	x23, w23
000000000030d884	str	w22, [sp, #0x8]
000000000030d888	cmn	w22, #0x1
000000000030d88c	b.eq	0x30d9a4
000000000030d890	ldr	x12, [sp, #0xc8]
000000000030d894	cbz	x12, 0x30d8dc
000000000030d898	mov	x8, x24
000000000030d89c	mov	x9, x12
000000000030d8a0	mov	x10, x8
000000000030d8a4	ldr	w11, [x12, #0x1c]
000000000030d8a8	add	x8, x12, #0x8
000000000030d8ac	cmp	w11, w22
000000000030d8b0	csel	x12, x8, x12, lt
000000000030d8b4	csel	x8, x10, x9, lt
000000000030d8b8	ldr	x12, [x12]
000000000030d8bc	cbnz	x12, 0x30d89c
000000000030d8c0	cmp	x8, x24
000000000030d8c4	b.eq	0x30d8dc
000000000030d8c8	cmp	w11, w22
000000000030d8cc	csel	x9, x10, x9, lt
000000000030d8d0	ldr	w9, [x9, #0x1c]
000000000030d8d4	cmp	w22, w9
000000000030d8d8	b.ge	0x30d8e0
000000000030d8dc	mov	x8, x24
000000000030d8e0	cmp	x8, x24
000000000030d8e4	b.ne	0x30d98c
000000000030d8e8	ldr	w8, [sp, #0xbc]
000000000030d8ec	cmp	w22, w8
000000000030d8f0	b.eq	0x30d98c
000000000030d8f4	ldr	x11, [sp, #0xf8]
000000000030d8f8	cbz	x11, 0x30d940
000000000030d8fc	mov	x12, x28
000000000030d900	mov	x8, x11
000000000030d904	mov	x9, x12
000000000030d908	ldr	w10, [x11, #0x1c]
000000000030d90c	add	x11, x11, #0x8
000000000030d910	cmp	w10, w22
000000000030d914	csel	x11, x11, x8, lt
000000000030d918	csel	x12, x12, x8, lt
000000000030d91c	ldr	x11, [x11]
000000000030d920	cbnz	x11, 0x30d900
000000000030d924	cmp	x12, x28
000000000030d928	b.eq	0x30d940
000000000030d92c	cmp	w10, w22
000000000030d930	csel	x8, x9, x8, lt
000000000030d934	ldr	w8, [x8, #0x1c]
000000000030d938	cmp	w22, w8
000000000030d93c	b.ge	0x30d9cc
000000000030d940	ldr	x11, [sp, #0xe0]
000000000030d944	cbz	x11, 0x30d98c
000000000030d948	mov	x12, x25
000000000030d94c	mov	x8, x11
000000000030d950	mov	x9, x12
000000000030d954	ldr	w10, [x11, #0x1c]
000000000030d958	add	x11, x11, #0x8
000000000030d95c	cmp	w10, w22
000000000030d960	csel	x11, x11, x8, lt
000000000030d964	csel	x12, x12, x8, lt
000000000030d968	ldr	x11, [x11]
000000000030d96c	cbnz	x11, 0x30d94c
000000000030d970	cmp	x12, x25
000000000030d974	b.eq	0x30d98c
000000000030d978	cmp	w10, w22
000000000030d97c	csel	x8, x9, x8, lt
000000000030d980	ldr	w8, [x8, #0x1c]
000000000030d984	cmp	w22, w8
000000000030d988	b.ge	0x30d9cc
000000000030d98c	ldr	x8, [x19, #0x420]
000000000030d990	ldr	x0, [x8, x23, lsl #3]
000000000030d994	mov	x1, x22
000000000030d998	bl	__ZNK5ccSet7NextMemEi
000000000030d99c	mov	x22, x0
000000000030d9a0	b	0x30d884
000000000030d9a4	ldr	w1, [sp, #0xbc]
000000000030d9a8	add	x8, sp, #0x60
000000000030d9ac	mov	x0, x19
000000000030d9b0	mov	w2, #0x0
000000000030d9b4	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
000000000030d9b8	add	x0, sp, #0x60
000000000030d9bc	mov	x1, x23
000000000030d9c0	bl	__ZNK5ccSet7NextMemEi
000000000030d9c4	mov	x23, x0
000000000030d9c8	b	0x30d858
000000000030d9cc	str	x27, [sp, #0x60]
000000000030d9d0	add	x1, sp, #0xbc
000000000030d9d4	add	x3, sp, #0x60
000000000030d9d8	sub	x4, x29, #0x60
000000000030d9dc	mov	x0, x20
000000000030d9e0	mov	x2, x21
000000000030d9e4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000030d9e8	str	w22, [x0, #0x20]
000000000030d9ec	ldr	w22, [sp, #0xbc]
000000000030d9f0	add	x8, sp, #0x8
000000000030d9f4	str	x8, [sp, #0x60]
000000000030d9f8	add	x1, sp, #0x8
000000000030d9fc	add	x3, sp, #0x60
000000000030da00	sub	x4, x29, #0x60
000000000030da04	mov	x0, x20
000000000030da08	mov	x2, x21
; ... (truncated 89 instructions)
```

### `LineNotationMol::Finalize(CDXPage*) const`

- **符号原名**：`__ZNK15LineNotationMol8FinalizeEP7CDXPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：321 行

```asm
00000000005acea8	sub	sp, sp, #0x1d0
00000000005aceac	stp	x28, x27, [sp, #0x170]
00000000005aceb0	stp	x26, x25, [sp, #0x180]
00000000005aceb4	stp	x24, x23, [sp, #0x190]
00000000005aceb8	stp	x22, x21, [sp, #0x1a0]
00000000005acebc	stp	x20, x19, [sp, #0x1b0]
00000000005acec0	stp	x29, x30, [sp, #0x1c0]
00000000005acec4	add	x29, sp, #0x1c0
00000000005acec8	ldr	x0, [x1, #0x28]
00000000005acecc	cbz	x0, 0x5acef0
00000000005aced0	adrp	x1, 1065 ; 0x9d5000
00000000005aced4	add	x1, x1, #0x3e0
00000000005aced8	adrp	x2, 1058 ; 0x9ce000
00000000005acedc	add	x2, x2, #0x9f0
00000000005acee0	mov	x3, #0x0
00000000005acee4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005acee8	mov	x19, x0
00000000005aceec	b	0x5acef4
00000000005acef0	mov	x19, #0x0
00000000005acef4	sub	x8, x29, #0x68
00000000005acef8	stp	xzr, xzr, [x29, #-0x60]
00000000005acefc	add	x8, x8, #0x8
00000000005acf00	stp	xzr, x8, [x29, #-0x70]
00000000005acf04	sub	x8, x29, #0x80
00000000005acf08	add	x22, x8, #0x8
00000000005acf0c	stp	x22, xzr, [x29, #-0x80]
00000000005acf10	sub	x8, x29, #0x98
00000000005acf14	add	x25, x8, #0x8
00000000005acf18	stp	xzr, xzr, [x29, #-0x90]
00000000005acf1c	stur	x25, [x29, #-0x98]
00000000005acf20	sub	x8, x29, #0xa0
00000000005acf24	sub	x1, x29, #0x68
00000000005acf28	sub	x2, x29, #0x80
00000000005acf2c	mov	x0, x19
00000000005acf30	mov	w3, #0x4
00000000005acf34	mov	x4, #0x0
00000000005acf38	mov	x5, #0x0
00000000005acf3c	bl	__Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
00000000005acf40	ldur	x0, [x29, #-0xa0]
00000000005acf44	cbz	x0, 0x5acf68
00000000005acf48	adrp	x1, 1046 ; 0x9c2000
00000000005acf4c	add	x1, x1, #0x98
00000000005acf50	adrp	x2, 1065 ; 0x9d5000
00000000005acf54	add	x2, x2, #0xc68
00000000005acf58	mov	x3, #0x0
00000000005acf5c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005acf60	mov	x20, x0
00000000005acf64	b	0x5acf6c
00000000005acf68	mov	x20, #0x0
00000000005acf6c	ldur	x23, [x29, #-0x80]
00000000005acf70	cmp	x23, x22
00000000005acf74	b.eq	0x5acfdc
00000000005acf78	adrp	x21, 1016 ; 0x9a4000
00000000005acf7c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005acf80	ldr	w24, [x23, #0x20]
00000000005acf84	add	x1, x23, #0x30
00000000005acf88	str	x1, [sp, #0xb0]
00000000005acf8c	sub	x0, x29, #0x98
00000000005acf90	add	x3, sp, #0xb0
00000000005acf94	add	x4, sp, #0x58
00000000005acf98	mov	x2, x21
00000000005acf9c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000005acfa0	str	w24, [x0, #0x20]
00000000005acfa4	ldr	x9, [x23, #0x8]
00000000005acfa8	cbz	x9, 0x5acfbc
00000000005acfac	mov	x8, x9
00000000005acfb0	ldr	x9, [x9]
00000000005acfb4	cbnz	x9, 0x5acfac
00000000005acfb8	b	0x5acfd0
00000000005acfbc	ldr	x8, [x23, #0x10]
00000000005acfc0	ldr	x9, [x8]
00000000005acfc4	cmp	x9, x23
00000000005acfc8	mov	x23, x8
00000000005acfcc	b.ne	0x5acfbc
00000000005acfd0	mov	x23, x8
00000000005acfd4	cmp	x8, x22
00000000005acfd8	b.ne	0x5acf80
00000000005acfdc	cbz	x20, 0x5ad2a4
00000000005acfe0	sub	x8, x29, #0xb8
00000000005acfe4	mov	x0, x20
00000000005acfe8	bl	__ZN12_GLOBAL__N_142ClearParitiesOfSecondaryAtropisomericAtomsER10ccMolecule
00000000005acfec	ldp	x26, x27, [x29, #-0xb8]
00000000005acff0	cmp	x26, x27
00000000005acff4	b.eq	0x5ad0e0
00000000005acff8	adrp	x21, 1065 ; 0x9d5000
00000000005acffc	add	x21, x21, #0x3e0
00000000005ad000	adrp	x22, 1064 ; 0x9d5000
00000000005ad004	add	x22, x22, #0x4f8
00000000005ad008	ldur	x13, [x29, #-0x90]
00000000005ad00c	cbz	x13, 0x5ad0d4
00000000005ad010	ldr	w8, [x26]
00000000005ad014	mov	x9, x25
00000000005ad018	mov	x10, x13
00000000005ad01c	mov	x11, x9
00000000005ad020	ldr	w12, [x13, #0x1c]
00000000005ad024	add	x9, x13, #0x8
00000000005ad028	cmp	w12, w8
00000000005ad02c	csel	x13, x9, x13, lt
00000000005ad030	csel	x9, x11, x10, lt
00000000005ad034	ldr	x13, [x13]
00000000005ad038	cbnz	x13, 0x5ad018
00000000005ad03c	cmp	x9, x25
00000000005ad040	b.eq	0x5ad0d4
00000000005ad044	cmp	w12, w8
00000000005ad048	csel	x10, x11, x10, lt
00000000005ad04c	ldr	w10, [x10, #0x1c]
00000000005ad050	cmp	w8, w10
00000000005ad054	b.lt	0x5ad0d4
00000000005ad058	ldr	w1, [x9, #0x20]
00000000005ad05c	mov	x0, x19
00000000005ad060	bl	__ZNK9CDXObject17FindByIDRecursiveEi
00000000005ad064	cbz	x0, 0x5ad0d4
00000000005ad068	mov	x1, x21
00000000005ad06c	mov	x2, x22
00000000005ad070	mov	x3, #0x0
00000000005ad074	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005ad078	cbz	x0, 0x5ad0d4
00000000005ad07c	mov	x23, x0
00000000005ad080	ldr	x24, [x0, #0x170]
00000000005ad084	cbz	x24, 0x5ad0a4
00000000005ad088	ldr	x0, [x24]
00000000005ad08c	cbz	x0, 0x5ad098
00000000005ad090	str	x0, [x24, #0x8]
00000000005ad094	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ad098	mov	x0, x24
00000000005ad09c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ad0a0	str	xzr, [x23, #0x170]
00000000005ad0a4	ldr	x8, [x23, #0x160]
00000000005ad0a8	ldr	w9, [x8, #0x170]
00000000005ad0ac	cmp	w9, #0x7
00000000005ad0b0	b.ne	0x5ad0b8
00000000005ad0b4	str	wzr, [x8, #0x170]
00000000005ad0b8	ldr	x8, [x23, #0x168]
00000000005ad0bc	ldr	w9, [x8, #0x170]
00000000005ad0c0	cmp	w9, #0x7
00000000005ad0c4	b.ne	0x5ad0cc
00000000005ad0c8	str	wzr, [x8, #0x170]
00000000005ad0cc	str	wzr, [x23, #0x148]
00000000005ad0d0	str	wzr, [x23, #0x144]
00000000005ad0d4	add	x26, x26, #0x4
00000000005ad0d8	cmp	x26, x27
00000000005ad0dc	b.ne	0x5ad008
00000000005ad0e0	add	x8, sp, #0x58
00000000005ad0e4	mov	x0, x20
00000000005ad0e8	bl	__ZN2cs32FindIsolatedDelocalizedRingBondsEP10ccMolecule
00000000005ad0ec	mov	x8, sp
00000000005ad0f0	mov	x0, x20
00000000005ad0f4	bl	__ZN12_GLOBAL__N_141FindNonAromaticFourMemberedRingDelocBondsEP10ccMolecule
00000000005ad0f8	add	x8, sp, #0xb0
00000000005ad0fc	add	x0, sp, #0x58
00000000005ad100	mov	x1, sp
00000000005ad104	bl	__ZNK5ccSetorERKS_
00000000005ad108	mov	x0, sp
00000000005ad10c	bl	__ZN5ccSetD1Ev
00000000005ad110	add	x0, sp, #0x58
00000000005ad114	bl	__ZN5ccSetD1Ev
00000000005ad118	add	x0, sp, #0xb0
00000000005ad11c	mov	w1, #-0x1
00000000005ad120	bl	__ZNK5ccSet7NextMemEi
00000000005ad124	mov	x21, x0
00000000005ad128	adrp	x22, 1064 ; 0x9d5000
00000000005ad12c	add	x22, x22, #0x3e0
00000000005ad130	adrp	x23, 1064 ; 0x9d5000
00000000005ad134	add	x23, x23, #0x4f8
00000000005ad138	cmn	w21, #0x1
00000000005ad13c	b.eq	0x5ad1cc
00000000005ad140	ldur	x12, [x29, #-0x90]
00000000005ad144	cbz	x12, 0x5ad1b8
00000000005ad148	mov	x8, x25
00000000005ad14c	mov	x9, x12
00000000005ad150	mov	x10, x8
00000000005ad154	ldr	w11, [x12, #0x1c]
00000000005ad158	add	x8, x12, #0x8
00000000005ad15c	cmp	w11, w21
00000000005ad160	csel	x12, x8, x12, lt
00000000005ad164	csel	x8, x10, x9, lt
00000000005ad168	ldr	x12, [x12]
00000000005ad16c	cbnz	x12, 0x5ad14c
00000000005ad170	cmp	x8, x25
00000000005ad174	b.eq	0x5ad1b8
00000000005ad178	cmp	w11, w21
00000000005ad17c	csel	x9, x10, x9, lt
00000000005ad180	ldr	w9, [x9, #0x1c]
00000000005ad184	cmp	w21, w9
00000000005ad188	b.lt	0x5ad1b8
00000000005ad18c	ldr	w1, [x8, #0x20]
00000000005ad190	mov	x0, x19
00000000005ad194	bl	__ZNK9CDXObject17FindByIDRecursiveEi
00000000005ad198	cbz	x0, 0x5ad1b8
00000000005ad19c	mov	x1, x22
00000000005ad1a0	mov	x2, x23
00000000005ad1a4	mov	x3, #0x0
00000000005ad1a8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005ad1ac	cbz	x0, 0x5ad1b8
00000000005ad1b0	str	wzr, [x0, #0x148]
00000000005ad1b4	str	wzr, [x0, #0x144]
00000000005ad1b8	add	x0, sp, #0xb0
00000000005ad1bc	mov	x1, x21
00000000005ad1c0	bl	__ZNK5ccSet7NextMemEi
00000000005ad1c4	mov	x21, x0
00000000005ad1c8	b	0x5ad138
00000000005ad1cc	mov	x0, x20
00000000005ad1d0	bl	__ZN2cs25CheckAmbiguousDoubleBondsEP10ccMolecule
00000000005ad1d4	ldur	x24, [x29, #-0x98]
00000000005ad1d8	cmp	x24, x25
00000000005ad1dc	b.eq	0x5ad28c
00000000005ad1e0	adrp	x21, 1064 ; 0x9d5000
00000000005ad1e4	add	x21, x21, #0x3e0
00000000005ad1e8	adrp	x22, 1064 ; 0x9d5000
00000000005ad1ec	add	x22, x22, #0x4f8
00000000005ad1f0	ldr	w1, [x24, #0x1c]
00000000005ad1f4	ldr	x8, [x20]
00000000005ad1f8	ldr	x8, [x8, #0x1a0]
00000000005ad1fc	mov	x0, x20
00000000005ad200	blr	x8
00000000005ad204	mov	x23, x0
00000000005ad208	ldr	w8, [x0, #0x1c]
00000000005ad20c	cmp	w8, #0x2
00000000005ad210	b.ne	0x5ad254
00000000005ad214	ldr	w1, [x24, #0x20]
00000000005ad218	mov	x0, x19
00000000005ad21c	bl	__ZNK9CDXObject17FindByIDRecursiveEi
00000000005ad220	cbz	x0, 0x5ad254
00000000005ad224	mov	x1, x21
00000000005ad228	mov	x2, x22
00000000005ad22c	mov	x3, #0x0
00000000005ad230	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005ad234	cbz	x0, 0x5ad254
00000000005ad238	ldr	w8, [x23, #0x20]
00000000005ad23c	cmp	w8, #0x3
00000000005ad240	b.eq	0x5ad24c
00000000005ad244	cbz	w8, 0x5ad250
00000000005ad248	b	0x5ad254
00000000005ad24c	mov	w8, #0x8
00000000005ad250	str	w8, [x0, #0x144]
00000000005ad254	ldr	x9, [x24, #0x8]
00000000005ad258	cbz	x9, 0x5ad26c
00000000005ad25c	mov	x8, x9
00000000005ad260	ldr	x9, [x9]
00000000005ad264	cbnz	x9, 0x5ad25c
00000000005ad268	b	0x5ad280
00000000005ad26c	ldr	x8, [x24, #0x10]
00000000005ad270	ldr	x9, [x8]
00000000005ad274	cmp	x9, x24
00000000005ad278	mov	x24, x8
00000000005ad27c	b.ne	0x5ad26c
00000000005ad280	mov	x24, x8
00000000005ad284	cmp	x8, x25
00000000005ad288	b.ne	0x5ad1f0
00000000005ad28c	add	x0, sp, #0xb0
; ... (truncated 71 instructions)
```

### `LineNotationMol::LineNotationMol(ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN15LineNotationMolC2ERK10ccMoleculeiRKNSt3__16vectorIiNS3_9allocatorIiEEEES9_PS8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
000000000030d2b4	stp	x28, x27, [sp, #-0x60]!
000000000030d2b8	stp	x26, x25, [sp, #0x10]
000000000030d2bc	stp	x24, x23, [sp, #0x20]
000000000030d2c0	stp	x22, x21, [sp, #0x30]
000000000030d2c4	stp	x20, x19, [sp, #0x40]
000000000030d2c8	stp	x29, x30, [sp, #0x50]
000000000030d2cc	add	x29, sp, #0x50
000000000030d2d0	sub	sp, sp, #0x230
000000000030d2d4	mov	x22, x5
000000000030d2d8	mov	x27, x4
000000000030d2dc	mov	x28, x3
000000000030d2e0	mov	x23, x2
000000000030d2e4	mov	x26, x1
000000000030d2e8	mov	x19, x0
000000000030d2ec	movi.2d	v0, #0000000000000000
000000000030d2f0	stp	q0, q0, [x0, #0x10]
000000000030d2f4	str	q0, [x0]
000000000030d2f8	mov	x20, x0
000000000030d2fc	str	q0, [x20, #0x40]!
000000000030d300	mov	x8, #-0x1
000000000030d304	stp	x8, x8, [x0, #0x30]
000000000030d308	mov	x21, x0
000000000030d30c	str	q0, [x21, #0x70]!
000000000030d310	stp	q0, q0, [x0, #0x50]
000000000030d314	str	xzr, [x0, #0x80]
000000000030d318	ldp	x1, x2, [x3]
000000000030d31c	sub	x8, x2, x1
000000000030d320	asr	x3, x8, #2
000000000030d324	mov	x0, x21
000000000030d328	str	x20, [sp, #0x18]
000000000030d32c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000030d330	str	w23, [sp, #0x24]
000000000030d334	str	x22, [sp, #0x28]
000000000030d338	str	x21, [sp, #0x10]
000000000030d33c	mov	x21, x19
000000000030d340	str	xzr, [x21, #0x88]!
000000000030d344	stp	xzr, xzr, [x21, #0x8]
000000000030d348	ldp	x1, x2, [x27]
000000000030d34c	sub	x8, x2, x1
000000000030d350	asr	x3, x8, #2
000000000030d354	mov	x0, x21
000000000030d358	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000030d35c	mov	x24, x19
000000000030d360	str	xzr, [x24, #0xa8]!
000000000030d364	mov	x22, x19
000000000030d368	str	x24, [x22, #0xa0]!
000000000030d36c	str	xzr, [x22, #0x10]
000000000030d370	mov	x25, x22
000000000030d374	str	xzr, [x25, #0x20]!
000000000030d378	mov	x8, x22
000000000030d37c	str	x25, [x8, #0x18]!
000000000030d380	str	x8, [sp, #0x8]
000000000030d384	str	xzr, [x22, #0x28]
000000000030d388	ldp	x23, x20, [x28]
000000000030d38c	cmp	x23, x20
000000000030d390	b.eq	0x30d3b4
000000000030d394	ldr	x8, [x26]
000000000030d398	ldr	x8, [x8, #0x130]
000000000030d39c	mov	x0, x26
000000000030d3a0	blr	x8
000000000030d3a4	sub	x8, x20, x23
000000000030d3a8	sxtw	x9, w0
000000000030d3ac	cmp	x9, x8, asr #2
000000000030d3b0	b.ne	0x30d4d0
000000000030d3b4	ldp	x23, x20, [x27]
000000000030d3b8	cmp	x23, x20
000000000030d3bc	b.eq	0x30d3e0
000000000030d3c0	ldr	x8, [x26]
000000000030d3c4	ldr	x8, [x8, #0x138]
000000000030d3c8	mov	x0, x26
000000000030d3cc	blr	x8
000000000030d3d0	sub	x8, x20, x23
000000000030d3d4	sxtw	x9, w0
000000000030d3d8	cmp	x9, x8, asr #2
000000000030d3dc	b.ne	0x30d4ec
000000000030d3e0	mov	x0, x26
000000000030d3e4	mov	w1, #0x0
000000000030d3e8	bl	__ZNK10ccMolecule5CloneEj
000000000030d3ec	mov	x26, x0
000000000030d3f0	mov	x1, x28
000000000030d3f4	mov	x2, x27
000000000030d3f8	mov	w3, #0x1
000000000030d3fc	bl	__ZN10ccMolecule7RemapAbERKNSt3__16vectorIiNS0_9allocatorIiEEEEPS5_b
000000000030d400	adrp	x2, 1768 ; 0x9f5000
000000000030d404	add	x2, x2, #0xca0
000000000030d408	add	x0, sp, #0x48
000000000030d40c	mov	x1, x26
000000000030d410	mov	w3, #0x0
000000000030d414	bl	__ZN19ccNormalizationInfoC1ER10ccMoleculeRK5ccSett
000000000030d418	add	x0, sp, #0x48
000000000030d41c	mov	w1, #0x4
000000000030d420	bl	__ZN19ccNormalizationInfo11DisableRuleE19ccNormalizationRule
000000000030d424	add	x0, sp, #0x48
000000000030d428	mov	w1, #0x2d
000000000030d42c	bl	__ZN19ccNormalizationInfo11DisableRuleE19ccNormalizationRule
000000000030d430	add	x8, sp, #0x30
000000000030d434	bl	__Z43GetRulesThatReallyShouldBeDisabledByDefaultv
000000000030d438	ldp	x27, x28, [sp, #0x30]
000000000030d43c	cmp	x27, x28
000000000030d440	b.eq	0x30d458
000000000030d444	ldr	w1, [x27]
000000000030d448	add	x0, sp, #0x48
000000000030d44c	bl	__ZN19ccNormalizationInfo11DisableRuleE19ccNormalizationRule
000000000030d450	add	x27, x27, #0x4
000000000030d454	b	0x30d43c
000000000030d458	add	x0, sp, #0x48
000000000030d45c	mov	x1, #0x0
000000000030d460	bl	__Z11ccNormalizeR19ccNormalizationInfoPP5ccErr
000000000030d464	mov	x0, x19
000000000030d468	mov	x1, x26
000000000030d46c	bl	__ZN15LineNotationMol29PerceivedCoupledChiralCentersERK10ccMolecule
000000000030d470	mov	x0, x19
000000000030d474	mov	x1, x26
000000000030d478	ldr	w2, [sp, #0x24]
000000000030d47c	ldr	x3, [sp, #0x28]
000000000030d480	bl	__ZN15LineNotationMol12InitForWriteERK10ccMoleculeiPKNSt3__16vectorIiNS3_9allocatorIiEEEE
000000000030d484	ldr	x0, [sp, #0x30]
000000000030d488	cbz	x0, 0x30d494
000000000030d48c	str	x0, [sp, #0x38]
000000000030d490	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d494	add	x0, sp, #0x48
000000000030d498	bl	__ZN19ccNormalizationInfoD1Ev
000000000030d49c	ldr	x8, [x26]
000000000030d4a0	ldr	x8, [x8, #0x8]
000000000030d4a4	mov	x0, x26
000000000030d4a8	blr	x8
000000000030d4ac	mov	x0, x19
000000000030d4b0	add	sp, sp, #0x230
000000000030d4b4	ldp	x29, x30, [sp, #0x50]
000000000030d4b8	ldp	x20, x19, [sp, #0x40]
000000000030d4bc	ldp	x22, x21, [sp, #0x30]
000000000030d4c0	ldp	x24, x23, [sp, #0x20]
000000000030d4c4	ldp	x26, x25, [sp, #0x10]
000000000030d4c8	ldp	x28, x27, [sp], #0x60
000000000030d4cc	ret
000000000030d4d0	mov	w0, #0x60
000000000030d4d4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000030d4d8	mov	x26, x0
000000000030d4dc	adrp	x1, 1558 ; 0x923000
000000000030d4e0	add	x1, x1, #0xa7b ; literal pool for: "Wrong number of atoms in supplied atom ranks"
000000000030d4e4	bl	__ZN5ccErrC1EPKcz
000000000030d4e8	b	0x30d504
000000000030d4ec	mov	w0, #0x60
000000000030d4f0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000030d4f4	mov	x26, x0
000000000030d4f8	adrp	x1, 1558 ; 0x923000
000000000030d4fc	add	x1, x1, #0xaa8 ; literal pool for: "Wrong number of bonds in supplied bond ranks"
000000000030d500	bl	__ZN5ccErrC1EPKcz
000000000030d504	adrp	x1, 1687 ; 0x9a4000
000000000030d508	ldr	x1, [x1, #0x920]
000000000030d50c	adrp	x2, 0 ; 0x30d000
000000000030d510	add	x2, x2, #0x620
000000000030d514	mov	x0, x26
000000000030d518	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000030d51c	brk	#0x1
000000000030d520	b	0x30d524
000000000030d524	mov	x27, x0
000000000030d528	mov	x0, x26
000000000030d52c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000030d530	b	0x30d59c
000000000030d534	b	0x30d560
000000000030d538	b	0x30d53c
000000000030d53c	mov	x27, x0
000000000030d540	b	0x30d588
000000000030d544	b	0x30d558
000000000030d548	mov	x27, x0
000000000030d54c	b	0x30d5c4
000000000030d550	mov	x27, x0
000000000030d554	b	0x30d5d8
000000000030d558	mov	x27, x0
000000000030d55c	b	0x30d59c
000000000030d560	mov	x27, x0
000000000030d564	b	0x30d580
000000000030d568	b	0x30d56c
000000000030d56c	mov	x27, x0
000000000030d570	ldr	x0, [sp, #0x30]
000000000030d574	cbz	x0, 0x30d580
000000000030d578	str	x0, [sp, #0x38]
000000000030d57c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d580	add	x0, sp, #0x48
000000000030d584	bl	__ZN19ccNormalizationInfoD1Ev
000000000030d588	cbz	x26, 0x30d59c
000000000030d58c	ldr	x8, [x26]
000000000030d590	ldr	x8, [x8, #0x8]
000000000030d594	mov	x0, x26
000000000030d598	blr	x8
000000000030d59c	ldr	x1, [x25]
000000000030d5a0	ldr	x0, [sp, #0x8]
000000000030d5a4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000030d5a8	ldr	x1, [x24]
000000000030d5ac	mov	x0, x22
000000000030d5b0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030d5b4	ldr	x0, [x21]
000000000030d5b8	cbz	x0, 0x30d5c4
000000000030d5bc	str	x0, [x19, #0x90]
000000000030d5c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d5c4	ldr	x8, [sp, #0x10]
000000000030d5c8	ldr	x0, [x8]
000000000030d5cc	cbz	x0, 0x30d5d8
000000000030d5d0	str	x0, [x19, #0x78]
000000000030d5d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d5d8	ldr	x0, [x19, #0x58]
000000000030d5dc	cbz	x0, 0x30d5e8
000000000030d5e0	str	x0, [x19, #0x60]
000000000030d5e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d5e8	ldr	x8, [sp, #0x18]
000000000030d5ec	ldr	x0, [x8]
000000000030d5f0	cbz	x0, 0x30d5fc
000000000030d5f4	str	x0, [x19, #0x48]
000000000030d5f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d5fc	add	x8, x19, #0x18
000000000030d600	str	x8, [sp, #0x48]
000000000030d604	add	x0, sp, #0x48
000000000030d608	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030d60c	str	x19, [sp, #0x48]
000000000030d610	add	x0, sp, #0x48
000000000030d614	bl	__ZNSt3__16vectorI16LineNotationAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030d618	mov	x0, x27
000000000030d61c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::InitForRead(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, LineNotationType)`

- **符号原名**：`__ZN15LineNotationMol11InitForReadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE16LineNotationType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：189 行

```asm
00000000004a4298	sub	sp, sp, #0x80
00000000004a429c	stp	x24, x23, [sp, #0x40]
00000000004a42a0	stp	x22, x21, [sp, #0x50]
00000000004a42a4	stp	x20, x19, [sp, #0x60]
00000000004a42a8	stp	x29, x30, [sp, #0x70]
00000000004a42ac	add	x29, sp, #0x70
00000000004a42b0	mov	x20, x2
00000000004a42b4	mov	x19, x0
00000000004a42b8	ldrsb	w8, [x1, #0x17]
00000000004a42bc	tbnz	w8, #0x1f, 0x4a42f8
00000000004a42c0	and	x8, x8, #0xff
00000000004a42c4	cbz	w8, 0x4a4368
00000000004a42c8	ldrb	w9, [x1]
00000000004a42cc	cmp	w9, #0x20
00000000004a42d0	b.eq	0x4a42e4
00000000004a42d4	add	x8, x8, x1
00000000004a42d8	ldurb	w8, [x8, #-0x1]
00000000004a42dc	cmp	w8, #0x20
00000000004a42e0	b.ne	0x4a4368
00000000004a42e4	ldr	q0, [x1]
00000000004a42e8	str	q0, [sp, #0x20]
00000000004a42ec	ldr	x8, [x1, #0x10]
00000000004a42f0	str	x8, [sp, #0x30]
00000000004a42f4	b	0x4a4330
00000000004a42f8	ldr	x2, [x1, #0x8]
00000000004a42fc	cbz	x2, 0x4a4368
00000000004a4300	ldr	x8, [x1]
00000000004a4304	ldrb	w9, [x8]
00000000004a4308	cmp	w9, #0x20
00000000004a430c	b.eq	0x4a4324
00000000004a4310	add	x8, x2, x8
00000000004a4314	ldurb	w8, [x8, #-0x1]
00000000004a4318	cmp	w8, #0x20
00000000004a431c	b.ne	0x4a4368
00000000004a4320	ldp	x8, x2, [x1]
00000000004a4324	add	x0, sp, #0x20
00000000004a4328	mov	x1, x8
00000000004a432c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004a4330	add	x0, sp, #0x20
00000000004a4334	mov	x1, #0x0
00000000004a4338	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000004a433c	add	x0, sp, #0x20
00000000004a4340	mov	x1, #0x0
00000000004a4344	bl	__ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000004a4348	add	x1, sp, #0x20
00000000004a434c	mov	x0, x19
00000000004a4350	mov	x2, x20
00000000004a4354	bl	__ZN15LineNotationMol11InitForReadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE16LineNotationType
00000000004a4358	ldrsb	w8, [sp, #0x37]
00000000004a435c	tbz	w8, #0x1f, 0x4a4530
00000000004a4360	ldr	x0, [sp, #0x20]
00000000004a4364	b	0x4a452c
00000000004a4368	mov	x8, #-0x1
00000000004a436c	stp	x8, x8, [x19, #0x30]
00000000004a4370	cbnz	w20, 0x4a437c
00000000004a4374	mov	x0, x19
00000000004a4378	bl	__ZN15LineNotationMol11ParseSMILESERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004a437c	ldp	x9, x8, [x19]
00000000004a4380	sub	x8, x8, x9
00000000004a4384	asr	x8, x8, #3
00000000004a4388	mov	x20, #0xc235
00000000004a438c	movk	x20, #0x4f72, lsl #16
00000000004a4390	movk	x20, #0x2c23, lsl #32
00000000004a4394	movk	x20, #0x34f7, lsl #48
00000000004a4398	mul	x1, x8, x20
00000000004a439c	str	wzr, [sp, #0x8]
00000000004a43a0	add	x0, sp, #0x20
00000000004a43a4	add	x2, sp, #0x8
00000000004a43a8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000004a43ac	ldp	x9, x8, [x19]
00000000004a43b0	sub	x8, x8, x9
00000000004a43b4	asr	x8, x8, #3
00000000004a43b8	mul	x1, x8, x20
00000000004a43bc	mov	w8, #0x1
00000000004a43c0	strb	w8, [sp, #0x7]
00000000004a43c4	add	x0, sp, #0x8
00000000004a43c8	add	x2, sp, #0x7
00000000004a43cc	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2EmRKb
00000000004a43d0	ldp	x8, x9, [x19, #0x18]
00000000004a43d4	ldr	x21, [sp, #0x20]
00000000004a43d8	cmp	x8, x9
00000000004a43dc	b.eq	0x4a4458
00000000004a43e0	ldr	x10, [sp, #0x8]
00000000004a43e4	mov	w11, #0x1
00000000004a43e8	ldrsw	x12, [x8, #0x8]
00000000004a43ec	ldr	w13, [x21, x12, lsl #2]
00000000004a43f0	add	w13, w13, #0x1
00000000004a43f4	str	w13, [x21, x12, lsl #2]
00000000004a43f8	ldrsw	x12, [x8, #0xc]
00000000004a43fc	ldr	w13, [x21, x12, lsl #2]
00000000004a4400	add	w13, w13, #0x1
00000000004a4404	str	w13, [x21, x12, lsl #2]
00000000004a4408	ldr	w12, [x8, #0x4]
00000000004a440c	cmp	w12, #0x2
00000000004a4410	b.eq	0x4a444c
00000000004a4414	ldrsw	x12, [x8, #0x8]
00000000004a4418	lsr	x13, x12, #3
00000000004a441c	and	x13, x13, #0x1ffffffffffffff8
00000000004a4420	lsl	x12, x11, x12
00000000004a4424	ldr	x14, [x10, x13]
00000000004a4428	bic	x12, x14, x12
00000000004a442c	str	x12, [x10, x13]
00000000004a4430	ldrsw	x12, [x8, #0xc]
00000000004a4434	lsr	x13, x12, #3
00000000004a4438	and	x13, x13, #0x1ffffffffffffff8
00000000004a443c	lsl	x12, x11, x12
00000000004a4440	ldr	x14, [x10, x13]
00000000004a4444	bic	x12, x14, x12
00000000004a4448	str	x12, [x10, x13]
00000000004a444c	add	x8, x8, #0x30
00000000004a4450	cmp	x8, x9
00000000004a4454	b.ne	0x4a43e8
00000000004a4458	ldr	x20, [sp, #0x8]
00000000004a445c	ldr	x8, [sp, #0x28]
00000000004a4460	cmp	x21, x8
00000000004a4464	b.eq	0x4a4514
00000000004a4468	mov	w22, #0x0
00000000004a446c	ldr	x8, [x19]
00000000004a4470	add	x19, x8, #0x48
00000000004a4474	adrp	x23, 1142 ; 0x91a000
00000000004a4478	add	x23, x23, #0x35a ; literal pool for: "CH4"
00000000004a447c	adrp	x24, 1138 ; 0x916000
00000000004a4480	add	x24, x24, #0x4a8 ; literal pool for: "C"
00000000004a4484	ldr	w8, [x21]
00000000004a4488	cbz	w8, 0x4a44c4
00000000004a448c	ldr	x9, [x20]
00000000004a4490	lsr	x9, x9, x22
00000000004a4494	tbz	w9, #0x0, 0x4a44ec
00000000004a4498	cmp	w8, #0x2
00000000004a449c	b.ne	0x4a44ec
00000000004a44a0	ldur	w8, [x19, #-0x40]
00000000004a44a4	cmp	w8, #0x6
00000000004a44a8	b.ne	0x4a44ec
00000000004a44ac	ldr	w8, [x19]
00000000004a44b0	cbnz	w8, 0x4a44ec
00000000004a44b4	ldur	w8, [x19, #-0x44]
00000000004a44b8	cbnz	w8, 0x4a44ec
00000000004a44bc	mov	x1, x24
00000000004a44c0	b	0x4a44e4
00000000004a44c4	ldur	w8, [x19, #-0x40]
00000000004a44c8	cmp	w8, #0x6
00000000004a44cc	b.ne	0x4a44ec
00000000004a44d0	ldr	w8, [x19]
00000000004a44d4	cbnz	w8, 0x4a44ec
00000000004a44d8	ldur	w8, [x19, #-0x44]
00000000004a44dc	cbnz	w8, 0x4a44ec
00000000004a44e0	mov	x1, x23
00000000004a44e4	sub	x0, x19, #0x38
00000000004a44e8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004a44ec	add	x21, x21, #0x4
00000000004a44f0	cmp	w22, #0x3f
00000000004a44f4	cset	w8, eq
00000000004a44f8	add	x20, x20, w8, uxtw #3
00000000004a44fc	csinc	w22, wzr, w22, eq
00000000004a4500	ldr	x8, [sp, #0x28]
00000000004a4504	add	x19, x19, #0xe8
00000000004a4508	cmp	x21, x8
00000000004a450c	b.ne	0x4a4484
00000000004a4510	ldr	x20, [sp, #0x8]
00000000004a4514	cbz	x20, 0x4a4520
00000000004a4518	mov	x0, x20
00000000004a451c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4520	ldr	x0, [sp, #0x20]
00000000004a4524	cbz	x0, 0x4a4530
00000000004a4528	str	x0, [sp, #0x28]
00000000004a452c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4530	ldp	x29, x30, [sp, #0x70]
00000000004a4534	ldp	x20, x19, [sp, #0x60]
00000000004a4538	ldp	x22, x21, [sp, #0x50]
00000000004a453c	ldp	x24, x23, [sp, #0x40]
00000000004a4540	add	sp, sp, #0x80
00000000004a4544	ret
00000000004a4548	mov	x19, x0
00000000004a454c	ldr	x0, [sp, #0x8]
00000000004a4550	cbz	x0, 0x4a4560
00000000004a4554	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4558	b	0x4a4560
00000000004a455c	mov	x19, x0
00000000004a4560	ldr	x0, [sp, #0x20]
00000000004a4564	cbz	x0, 0x4a4584
00000000004a4568	str	x0, [sp, #0x28]
00000000004a456c	b	0x4a4580
00000000004a4570	mov	x19, x0
00000000004a4574	ldrsb	w8, [sp, #0x37]
00000000004a4578	tbz	w8, #0x1f, 0x4a4584
00000000004a457c	ldr	x0, [sp, #0x20]
00000000004a4580	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4584	mov	x0, x19
00000000004a4588	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::GetCCMolecule(int*, int*, bool, bool) const`

- **符号原名**：`__ZNK15LineNotationMol13GetCCMoleculeEPiS0_bb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：158 行

```asm
00000000005ac608	sub	sp, sp, #0x70
00000000005ac60c	stp	x28, x27, [sp, #0x10]
00000000005ac610	stp	x26, x25, [sp, #0x20]
00000000005ac614	stp	x24, x23, [sp, #0x30]
00000000005ac618	stp	x22, x21, [sp, #0x40]
00000000005ac61c	stp	x20, x19, [sp, #0x50]
00000000005ac620	stp	x29, x30, [sp, #0x60]
00000000005ac624	add	x29, sp, #0x60
00000000005ac628	mov	x21, x4
00000000005ac62c	mov	x22, x2
00000000005ac630	mov	x23, x1
00000000005ac634	mov	x20, x0
00000000005ac638	ldr	w24, [x0, #0x38]
00000000005ac63c	mov	w0, #0x118
00000000005ac640	bl	0x889298 ; symbol stub for: __Znwm
00000000005ac644	mov	x19, x0
00000000005ac648	tbnz	w24, #0x1f, 0x5ac79c
00000000005ac64c	mov	x0, x19
00000000005ac650	bl	__ZN10ccReactionC1Ev
00000000005ac654	ldp	x8, x9, [x20, #0x40]
00000000005ac658	cmp	x9, x8
00000000005ac65c	b.eq	0x5ac7fc
00000000005ac660	mov	x28, #0x0
00000000005ac664	mov	x23, #0xc235
00000000005ac668	movk	x23, #0x4f72, lsl #16
00000000005ac66c	movk	x23, #0x2c23, lsl #32
00000000005ac670	movk	x23, #0x34f7, lsl #48
00000000005ac674	mov	w24, #0xc235
00000000005ac678	movk	w24, #0x4f72, lsl #16
00000000005ac67c	mov	w25, #0xaaab
00000000005ac680	movk	w25, #0xaaaa, lsl #16
00000000005ac684	ldrsw	x26, [x8, x28, lsl #2]
00000000005ac688	ldp	x9, x8, [x20]
00000000005ac68c	sub	x8, x8, x9
00000000005ac690	asr	x8, x8, #3
00000000005ac694	mul	x8, x8, x23
00000000005ac698	cmp	x8, x26
00000000005ac69c	b.ls	0x5ac7fc
00000000005ac6a0	mov	w0, #0x118
00000000005ac6a4	bl	0x889298 ; symbol stub for: __Znwm
00000000005ac6a8	mov	x22, x0
00000000005ac6ac	bl	__ZN10ccMoleculeC1Ev
00000000005ac6b0	add	x27, x28, #0x1
00000000005ac6b4	ldp	x8, x9, [x20, #0x40]
00000000005ac6b8	sub	x9, x9, x8
00000000005ac6bc	cmp	x27, x9, asr #2
00000000005ac6c0	b.ne	0x5ac6d8
00000000005ac6c4	ldp	x10, x9, [x20]
00000000005ac6c8	sub	x9, x9, x10
00000000005ac6cc	lsr	x9, x9, #3
00000000005ac6d0	mul	w6, w9, w24
00000000005ac6d4	b	0x5ac6e0
00000000005ac6d8	add	x9, x8, x28, lsl #2
00000000005ac6dc	ldr	w6, [x9, #0x4]
00000000005ac6e0	ldp	x9, x10, [x20, #0x58]
00000000005ac6e4	sub	x10, x10, x9
00000000005ac6e8	cmp	x27, x10, asr #2
00000000005ac6ec	b.ne	0x5ac704
00000000005ac6f0	ldp	x11, x10, [x20, #0x18]
00000000005ac6f4	sub	x10, x10, x11
00000000005ac6f8	lsr	x10, x10, #4
00000000005ac6fc	mul	w10, w10, w25
00000000005ac700	b	0x5ac70c
00000000005ac704	add	x10, x9, x28, lsl #2
00000000005ac708	ldr	w10, [x10, #0x4]
00000000005ac70c	ldr	w5, [x8, x28, lsl #2]
00000000005ac710	ldr	w7, [x9, x28, lsl #2]
00000000005ac714	strb	w21, [sp, #0x4]
00000000005ac718	str	w10, [sp]
00000000005ac71c	mov	x0, x20
00000000005ac720	mov	x1, x22
00000000005ac724	mov	x2, #0x0
00000000005ac728	mov	x3, #0x0
00000000005ac72c	mov	w4, #0x0
00000000005ac730	bl	__ZNK15LineNotationMol18GenerateCCMoleculeEP10ccMoleculePiS2_biiiib
00000000005ac734	ldr	w8, [x20, #0x38]
00000000005ac738	cmn	w8, #0x1
00000000005ac73c	b.eq	0x5ac764
00000000005ac740	cmp	w26, w8
00000000005ac744	b.ge	0x5ac76c
00000000005ac748	ldr	w8, [x20, #0x30]
00000000005ac74c	cmp	w26, w8
00000000005ac750	mov	w9, #-0x1
00000000005ac754	ccmp	w8, w9, #0x4, ge
00000000005ac758	mov	w8, #0x20
00000000005ac75c	csinc	w2, w8, wzr, ne
00000000005ac760	b	0x5ac770
00000000005ac764	mov	w2, #0x1
00000000005ac768	b	0x5ac770
00000000005ac76c	mov	w2, #0x2
00000000005ac770	mov	x0, x19
00000000005ac774	mov	x1, x22
00000000005ac778	mov	w3, #0x1
00000000005ac77c	mov	w4, #0x0
00000000005ac780	bl	__ZN10ccReaction30AddComponentUsingComponentMaskEPK10ccMoleculeh17TransferOwnershipb
00000000005ac784	ldp	x8, x9, [x20, #0x40]
00000000005ac788	sub	x9, x9, x8
00000000005ac78c	cmp	x27, x9, asr #2
00000000005ac790	mov	x28, x27
00000000005ac794	b.lo	0x5ac684
00000000005ac798	b	0x5ac7fc
00000000005ac79c	mov	x0, x19
00000000005ac7a0	bl	__ZN10ccMoleculeC1Ev
00000000005ac7a4	ldp	x9, x8, [x20]
00000000005ac7a8	sub	x8, x8, x9
00000000005ac7ac	lsr	x8, x8, #3
00000000005ac7b0	mov	w9, #0xc235
00000000005ac7b4	movk	w9, #0x4f72, lsl #16
00000000005ac7b8	mul	w6, w8, w9
00000000005ac7bc	ldp	x9, x8, [x20, #0x18]
00000000005ac7c0	sub	x8, x8, x9
00000000005ac7c4	lsr	x8, x8, #4
00000000005ac7c8	mov	w9, #0xaaab
00000000005ac7cc	movk	w9, #0xaaaa, lsl #16
00000000005ac7d0	mul	w8, w8, w9
00000000005ac7d4	strb	w21, [sp, #0x4]
00000000005ac7d8	str	w8, [sp]
00000000005ac7dc	mov	x0, x20
00000000005ac7e0	mov	x1, x19
00000000005ac7e4	mov	x2, x23
00000000005ac7e8	mov	x3, x22
00000000005ac7ec	mov	w4, #0x0
00000000005ac7f0	mov	w5, #0x0
00000000005ac7f4	mov	w7, #0x0
00000000005ac7f8	bl	__ZNK15LineNotationMol18GenerateCCMoleculeEP10ccMoleculePiS2_biiiib
00000000005ac7fc	mov	x0, x19
00000000005ac800	ldp	x29, x30, [sp, #0x60]
00000000005ac804	ldp	x20, x19, [sp, #0x50]
00000000005ac808	ldp	x22, x21, [sp, #0x40]
00000000005ac80c	ldp	x24, x23, [sp, #0x30]
00000000005ac810	ldp	x26, x25, [sp, #0x20]
00000000005ac814	ldp	x28, x27, [sp, #0x10]
00000000005ac818	add	sp, sp, #0x70
00000000005ac81c	ret
00000000005ac820	b	0x5ac864
00000000005ac824	b	0x5ac828
00000000005ac828	mov	x20, x0
00000000005ac82c	mov	x0, x19
00000000005ac830	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ac834	b	0x5ac878
00000000005ac838	b	0x5ac864
00000000005ac83c	mov	x20, x0
00000000005ac840	ldr	x8, [x22]
00000000005ac844	ldr	x8, [x8, #0x8]
00000000005ac848	mov	x0, x22
00000000005ac84c	blr	x8
00000000005ac850	b	0x5ac868
00000000005ac854	mov	x20, x0
00000000005ac858	mov	x0, x22
00000000005ac85c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ac860	b	0x5ac868
00000000005ac864	mov	x20, x0
00000000005ac868	ldr	x8, [x19]
00000000005ac86c	ldr	x8, [x8, #0x8]
00000000005ac870	mov	x0, x19
00000000005ac874	blr	x8
00000000005ac878	mov	x0, x20
00000000005ac87c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::GenerateCDXTree(CDXGroup*, CDXPage*, int&, int, int, int, int) const`

- **符号原名**：`__ZNK15LineNotationMol15GenerateCDXTreeEP8CDXGroupP7CDXPageRiiiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：106 行

```asm
000000000049ece4	sub	sp, sp, #0xc0
000000000049ece8	stp	x28, x27, [sp, #0x60]
000000000049ecec	stp	x26, x25, [sp, #0x70]
000000000049ecf0	stp	x24, x23, [sp, #0x80]
000000000049ecf4	stp	x22, x21, [sp, #0x90]
000000000049ecf8	stp	x20, x19, [sp, #0xa0]
000000000049ecfc	stp	x29, x30, [sp, #0xb0]
000000000049ed00	add	x29, sp, #0xb0
000000000049ed04	mov	x22, x7
000000000049ed08	mov	x21, x6
000000000049ed0c	mov	x24, x5
000000000049ed10	mov	x23, x4
000000000049ed14	mov	x25, x3
000000000049ed18	mov	x19, x2
000000000049ed1c	mov	x27, x1
000000000049ed20	mov	x20, x0
000000000049ed24	mov	w0, #0x158
000000000049ed28	bl	0x889298 ; symbol stub for: __Znwm
000000000049ed2c	mov	x26, x0
000000000049ed30	ldr	w8, [x25]
000000000049ed34	add	w1, w8, #0x1
000000000049ed38	str	w1, [x25]
000000000049ed3c	bl	__ZN11CDXFragmentC1Ei
000000000049ed40	cbz	x27, 0x49ed4c
000000000049ed44	mov	x0, x27
000000000049ed48	b	0x49ed50
000000000049ed4c	mov	x0, x19
000000000049ed50	mov	x1, x26
000000000049ed54	bl	__ZN9CDXObject8AddChildEPS_
000000000049ed58	ldp	x9, x8, [x20]
000000000049ed5c	sub	x8, x8, x9
000000000049ed60	lsr	x8, x8, #3
000000000049ed64	mov	w9, #0xc235
000000000049ed68	movk	w9, #0x4f72, lsl #16
000000000049ed6c	mul	w6, w8, w9
000000000049ed70	mov	x0, sp
000000000049ed74	mov	x1, x20
000000000049ed78	mov	x2, x26
000000000049ed7c	mov	x3, x19
000000000049ed80	mov	x4, x25
000000000049ed84	mov	x5, x23
000000000049ed88	mov	x7, x21
000000000049ed8c	bl	__ZN21LineMoleculeGeneratorC2ERK15LineNotationMolP11CDXFragmentP7CDXPageRiiii
000000000049ed90	ldp	x8, x9, [x20]
000000000049ed94	cmp	x8, x9
000000000049ed98	b.eq	0x49edd0
000000000049ed9c	cmp	w23, w24
000000000049eda0	b.eq	0x49edd0
000000000049eda4	sxtw	x9, w24
000000000049eda8	mov	w10, #0xe8
000000000049edac	smaddl	x24, w23, w10, x8
000000000049edb0	smull	x8, w9, w10
000000000049edb4	smsubl	x23, w23, w10, x8
000000000049edb8	mov	x0, sp
000000000049edbc	mov	x1, x24
000000000049edc0	bl	__ZN21LineMoleculeGeneratorclERK16LineNotationAtom
000000000049edc4	add	x24, x24, #0xe8
000000000049edc8	subs	x23, x23, #0xe8
000000000049edcc	b.ne	0x49edb8
000000000049edd0	ldp	x8, x9, [x20, #0x18]
000000000049edd4	cmp	x8, x9
000000000049edd8	ccmp	w21, w22, #0x4, ne
000000000049eddc	b.eq	0x49ee0c
000000000049ede0	sxtw	x9, w22
000000000049ede4	mov	w10, #0x30
000000000049ede8	smaddl	x22, w21, w10, x8
000000000049edec	smull	x8, w9, w10
000000000049edf0	smsubl	x21, w21, w10, x8
000000000049edf4	mov	x0, sp
000000000049edf8	mov	x1, x22
000000000049edfc	bl	__ZN21LineMoleculeGeneratorclERK16LineNotationBond
000000000049ee00	add	x22, x22, #0x30
000000000049ee04	subs	x21, x21, #0x30
000000000049ee08	b.ne	0x49edf4
000000000049ee0c	mov	x0, sp
000000000049ee10	bl	__ZN21LineMoleculeGenerator22ValidateHydrogenCountsEv
000000000049ee14	mov	x0, x20
000000000049ee18	mov	x1, x19
000000000049ee1c	bl	__ZNK15LineNotationMol8FinalizeEP7CDXPage
000000000049ee20	ldr	x0, [sp, #0x30]
000000000049ee24	cbz	x0, 0x49ee30
000000000049ee28	str	x0, [sp, #0x38]
000000000049ee2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049ee30	ldr	x0, [sp, #0x18]
000000000049ee34	cbz	x0, 0x49ee40
000000000049ee38	str	x0, [sp, #0x20]
000000000049ee3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049ee40	ldp	x29, x30, [sp, #0xb0]
000000000049ee44	ldp	x20, x19, [sp, #0xa0]
000000000049ee48	ldp	x22, x21, [sp, #0x90]
000000000049ee4c	ldp	x24, x23, [sp, #0x80]
000000000049ee50	ldp	x26, x25, [sp, #0x70]
000000000049ee54	ldp	x28, x27, [sp, #0x60]
000000000049ee58	add	sp, sp, #0xc0
000000000049ee5c	ret
000000000049ee60	mov	x19, x0
000000000049ee64	mov	x0, x26
000000000049ee68	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049ee6c	b	0x49ee84
000000000049ee70	b	0x49ee78
000000000049ee74	b	0x49ee78
000000000049ee78	mov	x19, x0
000000000049ee7c	mov	x0, sp
000000000049ee80	bl	__ZN21LineMoleculeGeneratorD1Ev
000000000049ee84	mov	x0, x19
000000000049ee88	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::LineNotationMol(std::__1::basic_istream<char, std::__1::char_traits<char>>&, LineNotationType, char)`

- **符号原名**：`__ZN15LineNotationMolC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE16LineNotationTypec`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：94 行

```asm
00000000004a4120	sub	sp, sp, #0x80
00000000004a4124	stp	x26, x25, [sp, #0x30]
00000000004a4128	stp	x24, x23, [sp, #0x40]
00000000004a412c	stp	x22, x21, [sp, #0x50]
00000000004a4130	stp	x20, x19, [sp, #0x60]
00000000004a4134	stp	x29, x30, [sp, #0x70]
00000000004a4138	add	x29, sp, #0x70
00000000004a413c	mov	x23, x3
00000000004a4140	mov	x20, x2
00000000004a4144	mov	x19, x0
00000000004a4148	movi.2d	v0, #0000000000000000
00000000004a414c	mov	x25, x0
00000000004a4150	str	q0, [x25, #0x40]!
00000000004a4154	mov	x8, x0
00000000004a4158	str	xzr, [x8, #0xa8]!
00000000004a415c	mov	x21, x0
00000000004a4160	str	x8, [x21, #0xa0]!
00000000004a4164	str	xzr, [x0, #0xb0]
00000000004a4168	stp	q0, q0, [x0]
00000000004a416c	str	q0, [x0, #0x20]
00000000004a4170	stp	q0, q0, [x0, #0x50]
00000000004a4174	stp	q0, q0, [x0, #0x70]
00000000004a4178	str	q0, [x0, #0x90]
00000000004a417c	mov	x8, x0
00000000004a4180	str	xzr, [x8, #0xc0]!
00000000004a4184	mov	x22, x0
00000000004a4188	str	x8, [x22, #0xb8]!
00000000004a418c	str	xzr, [x0, #0xc8]
00000000004a4190	mov	x8, sp
00000000004a4194	add	x24, x8, #0x8
00000000004a4198	str	x1, [sp]
00000000004a419c	adrp	x1, 1137 ; 0x915000
00000000004a41a0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004a41a4	mov	x0, x24
00000000004a41a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a41ac	str	xzr, [sp, #0x20]
00000000004a41b0	strb	w23, [sp, #0x28]
00000000004a41b4	strb	wzr, [sp, #0x29]
00000000004a41b8	mov	x0, sp
00000000004a41bc	bl	__ZN14istreamTracker7getlineEv
00000000004a41c0	mov	x0, x19
00000000004a41c4	mov	x1, x24
00000000004a41c8	mov	x2, x20
00000000004a41cc	bl	__ZN15LineNotationMol11InitForReadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE16LineNotationType
00000000004a41d0	ldrsb	w8, [sp, #0x1f]
00000000004a41d4	tbz	w8, #0x1f, 0x4a41e0
00000000004a41d8	ldr	x0, [sp, #0x8]
00000000004a41dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a41e0	mov	x0, x19
00000000004a41e4	ldp	x29, x30, [sp, #0x70]
00000000004a41e8	ldp	x20, x19, [sp, #0x60]
00000000004a41ec	ldp	x22, x21, [sp, #0x50]
00000000004a41f0	ldp	x24, x23, [sp, #0x40]
00000000004a41f4	ldp	x26, x25, [sp, #0x30]
00000000004a41f8	add	sp, sp, #0x80
00000000004a41fc	ret
00000000004a4200	mov	x20, x0
00000000004a4204	b	0x4a421c
00000000004a4208	mov	x20, x0
00000000004a420c	ldrsb	w8, [sp, #0x1f]
00000000004a4210	tbz	w8, #0x1f, 0x4a421c
00000000004a4214	ldr	x0, [sp, #0x8]
00000000004a4218	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a421c	ldr	x1, [x19, #0xc0]
00000000004a4220	mov	x0, x22
00000000004a4224	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000004a4228	ldr	x1, [x19, #0xa8]
00000000004a422c	mov	x0, x21
00000000004a4230	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a4234	ldr	x0, [x19, #0x88]
00000000004a4238	cbz	x0, 0x4a4244
00000000004a423c	str	x0, [x19, #0x90]
00000000004a4240	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4244	ldr	x0, [x19, #0x70]
00000000004a4248	cbz	x0, 0x4a4254
00000000004a424c	str	x0, [x19, #0x78]
00000000004a4250	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4254	ldr	x0, [x19, #0x58]
00000000004a4258	cbz	x0, 0x4a4264
00000000004a425c	str	x0, [x19, #0x60]
00000000004a4260	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4264	ldr	x0, [x25]
00000000004a4268	cbz	x0, 0x4a4274
00000000004a426c	str	x0, [x19, #0x48]
00000000004a4270	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004a4274	add	x8, x19, #0x18
00000000004a4278	str	x8, [sp]
00000000004a427c	mov	x0, sp
00000000004a4280	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004a4284	str	x19, [sp]
00000000004a4288	mov	x0, sp
00000000004a428c	bl	__ZNSt3__16vectorI16LineNotationAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004a4290	mov	x0, x20
00000000004a4294	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::LineNotationMol(ccMolecule const*, int, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN15LineNotationMolC2EPK10ccMoleculeiPKNSt3__16vectorIiNS3_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
000000000030fbcc	sub	sp, sp, #0x70
000000000030fbd0	stp	x28, x27, [sp, #0x10]
000000000030fbd4	stp	x26, x25, [sp, #0x20]
000000000030fbd8	stp	x24, x23, [sp, #0x30]
000000000030fbdc	stp	x22, x21, [sp, #0x40]
000000000030fbe0	stp	x20, x19, [sp, #0x50]
000000000030fbe4	stp	x29, x30, [sp, #0x60]
000000000030fbe8	add	x29, sp, #0x60
000000000030fbec	mov	x19, x0
000000000030fbf0	movi.2d	v0, #0000000000000000
000000000030fbf4	stp	q0, q0, [x0, #0x10]
000000000030fbf8	str	q0, [x0]
000000000030fbfc	mov	x20, x0
000000000030fc00	str	q0, [x20, #0x40]!
000000000030fc04	mov	x8, #-0x1
000000000030fc08	stp	x8, x8, [x0, #0x30]
000000000030fc0c	mov	x21, x0
000000000030fc10	str	q0, [x21, #0x70]!
000000000030fc14	mov	x8, x0
000000000030fc18	str	xzr, [x8, #0xa8]!
000000000030fc1c	mov	x24, x0
000000000030fc20	str	x8, [x24, #0xa0]!
000000000030fc24	str	xzr, [x0, #0xb0]
000000000030fc28	stp	q0, q0, [x0, #0x50]
000000000030fc2c	stp	q0, q0, [x0, #0x80]
000000000030fc30	mov	x8, x0
000000000030fc34	str	xzr, [x8, #0xc0]!
000000000030fc38	mov	x27, x0
000000000030fc3c	str	x8, [x27, #0xb8]!
000000000030fc40	str	xzr, [x0, #0xc8]
000000000030fc44	cbz	x1, 0x30fc74
000000000030fc48	mov	x22, x3
000000000030fc4c	mov	x25, x2
000000000030fc50	mov	x26, x1
000000000030fc54	add	x23, x19, #0x58
000000000030fc58	mov	x0, x19
000000000030fc5c	bl	__ZN15LineNotationMol29PerceivedCoupledChiralCentersERK10ccMolecule
000000000030fc60	mov	x0, x19
000000000030fc64	mov	x1, x26
000000000030fc68	mov	x2, x25
000000000030fc6c	mov	x3, x22
000000000030fc70	bl	__ZN15LineNotationMol12InitForWriteERK10ccMoleculeiPKNSt3__16vectorIiNS3_9allocatorIiEEEE
000000000030fc74	mov	x0, x19
000000000030fc78	ldp	x29, x30, [sp, #0x60]
000000000030fc7c	ldp	x20, x19, [sp, #0x50]
000000000030fc80	ldp	x22, x21, [sp, #0x40]
000000000030fc84	ldp	x24, x23, [sp, #0x30]
000000000030fc88	ldp	x26, x25, [sp, #0x20]
000000000030fc8c	ldp	x28, x27, [sp, #0x10]
000000000030fc90	add	sp, sp, #0x70
000000000030fc94	ret
000000000030fc98	mov	x22, x0
000000000030fc9c	ldr	x1, [x19, #0xc0]
000000000030fca0	mov	x0, x27
000000000030fca4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000030fca8	ldr	x1, [x19, #0xa8]
000000000030fcac	mov	x0, x24
000000000030fcb0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030fcb4	ldr	x0, [x19, #0x88]
000000000030fcb8	cbz	x0, 0x30fcc4
000000000030fcbc	str	x0, [x19, #0x90]
000000000030fcc0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030fcc4	mov	x0, x21
000000000030fcc8	mov	x1, x23
000000000030fccc	mov	x2, x20
000000000030fcd0	mov	x3, x19
000000000030fcd4	bl	__ZN15LineNotationMolC2EPK10ccMoleculeiPKNSt3__16vectorIiNS3_9allocatorIiEEEE.cold.1
000000000030fcd8	add	x8, x19, #0x18
000000000030fcdc	str	x8, [sp, #0x8]
000000000030fce0	add	x0, sp, #0x8
000000000030fce4	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030fce8	str	x19, [sp, #0x8]
000000000030fcec	add	x0, sp, #0x8
000000000030fcf0	bl	__ZNSt3__16vectorI16LineNotationAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030fcf4	mov	x0, x22
000000000030fcf8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::LineNotationMol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, LineNotationType)`

- **符号原名**：`__ZN15LineNotationMolC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE16LineNotationType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000003107d4	sub	sp, sp, #0x60
00000000003107d8	stp	x26, x25, [sp, #0x10]
00000000003107dc	stp	x24, x23, [sp, #0x20]
00000000003107e0	stp	x22, x21, [sp, #0x30]
00000000003107e4	stp	x20, x19, [sp, #0x40]
00000000003107e8	stp	x29, x30, [sp, #0x50]
00000000003107ec	add	x29, sp, #0x50
00000000003107f0	mov	x19, x0
00000000003107f4	movi.2d	v0, #0000000000000000
00000000003107f8	mov	x20, x0
00000000003107fc	str	q0, [x20, #0x40]!
0000000000310800	mov	x21, x0
0000000000310804	str	q0, [x21, #0x70]!
0000000000310808	mov	x8, x0
000000000031080c	str	xzr, [x8, #0xa8]!
0000000000310810	add	x22, x0, #0x58
0000000000310814	mov	x25, x0
0000000000310818	str	x8, [x25, #0xa0]!
000000000031081c	str	xzr, [x0, #0xb0]
0000000000310820	stp	q0, q0, [x0]
0000000000310824	str	q0, [x0, #0x20]
0000000000310828	stp	q0, q0, [x0, #0x50]
000000000031082c	stp	q0, q0, [x0, #0x80]
0000000000310830	mov	x8, x0
0000000000310834	str	xzr, [x8, #0xc0]!
0000000000310838	mov	x24, x0
000000000031083c	str	x8, [x24, #0xb8]!
0000000000310840	str	xzr, [x0, #0xc8]
0000000000310844	bl	__ZN15LineNotationMol11InitForReadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE16LineNotationType
0000000000310848	mov	x0, x19
000000000031084c	ldp	x29, x30, [sp, #0x50]
0000000000310850	ldp	x20, x19, [sp, #0x40]
0000000000310854	ldp	x22, x21, [sp, #0x30]
0000000000310858	ldp	x24, x23, [sp, #0x20]
000000000031085c	ldp	x26, x25, [sp, #0x10]
0000000000310860	add	sp, sp, #0x60
0000000000310864	ret
0000000000310868	mov	x23, x0
000000000031086c	ldr	x1, [x19, #0xc0]
0000000000310870	mov	x0, x24
0000000000310874	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000310878	ldr	x1, [x19, #0xa8]
000000000031087c	mov	x0, x25
0000000000310880	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000310884	ldr	x0, [x19, #0x88]
0000000000310888	cbz	x0, 0x310894
000000000031088c	str	x0, [x19, #0x90]
0000000000310890	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000310894	mov	x0, x21
0000000000310898	mov	x1, x22
000000000031089c	mov	x2, x20
00000000003108a0	mov	x3, x19
00000000003108a4	bl	__ZN15LineNotationMolC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE16LineNotationType.cold.1
00000000003108a8	add	x8, x19, #0x18
00000000003108ac	str	x8, [sp, #0x8]
00000000003108b0	add	x0, sp, #0x8
00000000003108b4	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003108b8	str	x19, [sp, #0x8]
00000000003108bc	add	x0, sp, #0x8
00000000003108c0	bl	__ZNSt3__16vectorI16LineNotationAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003108c4	mov	x0, x23
00000000003108c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::ParseSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15LineNotationMol11ParseSMILESERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000004a4078	sub	sp, sp, #0x1b0
00000000004a407c	stp	x28, x27, [sp, #0x180]
00000000004a4080	stp	x20, x19, [sp, #0x190]
00000000004a4084	stp	x29, x30, [sp, #0x1a0]
00000000004a4088	add	x29, sp, #0x1a0
00000000004a408c	mov	x19, x1
00000000004a4090	mov	x20, x0
00000000004a4094	add	x0, sp, #0x8
00000000004a4098	mov	x1, x20
00000000004a409c	bl	__ZN12SMILESParserC2EP15LineNotationMol
00000000004a40a0	ldrb	w8, [x19, #0x17]
00000000004a40a4	sxtb	w9, w8
00000000004a40a8	ldr	x10, [x19, #0x8]
00000000004a40ac	cmp	w9, #0x0
00000000004a40b0	csel	x1, x10, x8, lt
00000000004a40b4	mov	x0, x20
00000000004a40b8	bl	__ZNSt3__16vectorI16LineNotationAtomNS_9allocatorIS1_EEE7reserveEm
00000000004a40bc	add	x0, x20, #0x18
00000000004a40c0	ldrb	w8, [x19, #0x17]
00000000004a40c4	sxtb	w9, w8
00000000004a40c8	ldr	x10, [x19, #0x8]
00000000004a40cc	cmp	w9, #0x0
00000000004a40d0	csel	x1, x10, x8, lt
00000000004a40d4	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE7reserveEm
00000000004a40d8	ldrsb	w8, [x19, #0x17]
00000000004a40dc	ldr	x9, [x19]
00000000004a40e0	cmp	w8, #0x0
00000000004a40e4	csel	x1, x9, x19, lt
00000000004a40e8	add	x0, sp, #0x8
00000000004a40ec	bl	__ZN12SMILESParser5ParseEPKc
00000000004a40f0	add	x0, sp, #0x8
00000000004a40f4	bl	__ZN12SMILESParserD2Ev
00000000004a40f8	ldp	x29, x30, [sp, #0x1a0]
00000000004a40fc	ldp	x20, x19, [sp, #0x190]
00000000004a4100	ldp	x28, x27, [sp, #0x180]
00000000004a4104	add	sp, sp, #0x1b0
00000000004a4108	ret
00000000004a410c	mov	x19, x0
00000000004a4110	add	x0, sp, #0x8
00000000004a4114	bl	__ZN12SMILESParserD2Ev
00000000004a4118	mov	x0, x19
00000000004a411c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::~LineNotationMol()`

- **符号原名**：`__ZN15LineNotationMolD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
000000000008709c	sub	sp, sp, #0x30
00000000000870a0	stp	x20, x19, [sp, #0x10]
00000000000870a4	stp	x29, x30, [sp, #0x20]
00000000000870a8	add	x29, sp, #0x20
00000000000870ac	mov	x19, x0
00000000000870b0	add	x0, x0, #0xb8
00000000000870b4	ldr	x1, [x19, #0xc0]
00000000000870b8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000870bc	add	x0, x19, #0xa0
00000000000870c0	ldr	x1, [x19, #0xa8]
00000000000870c4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000870c8	ldr	x0, [x19, #0x88]
00000000000870cc	cbz	x0, 0x870d8
00000000000870d0	str	x0, [x19, #0x90]
00000000000870d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000870d8	ldr	x0, [x19, #0x70]
00000000000870dc	cbz	x0, 0x870e8
00000000000870e0	str	x0, [x19, #0x78]
00000000000870e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000870e8	ldr	x0, [x19, #0x58]
00000000000870ec	cbz	x0, 0x870f8
00000000000870f0	str	x0, [x19, #0x60]
00000000000870f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000870f8	ldr	x0, [x19, #0x40]
00000000000870fc	cbz	x0, 0x87108
0000000000087100	str	x0, [x19, #0x48]
0000000000087104	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000087108	add	x8, x19, #0x18
000000000008710c	str	x8, [sp, #0x8]
0000000000087110	add	x0, sp, #0x8
0000000000087114	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000087118	str	x19, [sp, #0x8]
000000000008711c	add	x0, sp, #0x8
0000000000087120	bl	__ZNSt3__16vectorI16LineNotationAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000087124	mov	x0, x19
0000000000087128	ldp	x29, x30, [sp, #0x20]
000000000008712c	ldp	x20, x19, [sp, #0x10]
0000000000087130	add	sp, sp, #0x30
0000000000087134	ret
```

### `LineNotationMol::~LineNotationMol()`

- **符号原名**：`__ZN15LineNotationMolD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000001084f4	sub	sp, sp, #0x30
00000000001084f8	stp	x20, x19, [sp, #0x10]
00000000001084fc	stp	x29, x30, [sp, #0x20]
0000000000108500	add	x29, sp, #0x20
0000000000108504	mov	x19, x0
0000000000108508	add	x0, x0, #0xb8
000000000010850c	ldr	x1, [x19, #0xc0]
0000000000108510	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000108514	add	x0, x19, #0xa0
0000000000108518	ldr	x1, [x19, #0xa8]
000000000010851c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000108520	ldr	x0, [x19, #0x88]
0000000000108524	cbz	x0, 0x108530
0000000000108528	str	x0, [x19, #0x90]
000000000010852c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000108530	ldr	x0, [x19, #0x70]
0000000000108534	cbz	x0, 0x108540
0000000000108538	str	x0, [x19, #0x78]
000000000010853c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000108540	ldr	x0, [x19, #0x58]
0000000000108544	cbz	x0, 0x108550
0000000000108548	str	x0, [x19, #0x60]
000000000010854c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000108550	ldr	x0, [x19, #0x40]
0000000000108554	cbz	x0, 0x108560
0000000000108558	str	x0, [x19, #0x48]
000000000010855c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000108560	add	x8, x19, #0x18
0000000000108564	str	x8, [sp, #0x8]
0000000000108568	add	x0, sp, #0x8
000000000010856c	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000108570	str	x19, [sp, #0x8]
0000000000108574	add	x0, sp, #0x8
0000000000108578	bl	__ZNSt3__16vectorI16LineNotationAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000010857c	mov	x0, x19
0000000000108580	ldp	x29, x30, [sp, #0x20]
0000000000108584	ldp	x20, x19, [sp, #0x10]
0000000000108588	add	sp, sp, #0x30
000000000010858c	ret
```

### `LineNotationMol::AsSMILES(bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> (*)(int)) const`

- **符号原名**：`__ZNK15LineNotationMol8AsSMILESEbPFNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000036f26c	sub	sp, sp, #0x170
000000000036f270	stp	x20, x19, [sp, #0x150]
000000000036f274	stp	x29, x30, [sp, #0x160]
000000000036f278	add	x29, sp, #0x160
000000000036f27c	mov	x4, x2
000000000036f280	mov	x3, x1
000000000036f284	mov	x1, x0
000000000036f288	mov	x19, x8
000000000036f28c	add	x0, sp, #0x8
000000000036f290	mov	w2, #0x0
000000000036f294	bl	__ZN10LinearizerC2EPK15LineNotationMol16LineNotationTypebPFNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEiE
000000000036f298	add	x0, sp, #0x8
000000000036f29c	mov	x8, x19
000000000036f2a0	mov	w1, #0x0
000000000036f2a4	bl	__ZN10Linearizer3strE16LineNotationType
000000000036f2a8	add	x0, sp, #0x8
000000000036f2ac	bl	__ZN10LinearizerD2Ev
000000000036f2b0	ldp	x29, x30, [sp, #0x160]
000000000036f2b4	ldp	x20, x19, [sp, #0x150]
000000000036f2b8	add	sp, sp, #0x170
000000000036f2bc	ret
000000000036f2c0	mov	x19, x0
000000000036f2c4	add	x0, sp, #0x8
000000000036f2c8	bl	__ZN10LinearizerD2Ev
000000000036f2cc	mov	x0, x19
000000000036f2d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::AsSLN() const`

- **符号原名**：`__ZNK15LineNotationMol5AsSLNEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000036f2d4	sub	sp, sp, #0x170
000000000036f2d8	stp	x20, x19, [sp, #0x150]
000000000036f2dc	stp	x29, x30, [sp, #0x160]
000000000036f2e0	add	x29, sp, #0x160
000000000036f2e4	mov	x1, x0
000000000036f2e8	mov	x19, x8
000000000036f2ec	add	x0, sp, #0x8
000000000036f2f0	mov	w2, #0x1
000000000036f2f4	mov	w3, #0x0
000000000036f2f8	mov	x4, #0x0
000000000036f2fc	bl	__ZN10LinearizerC2EPK15LineNotationMol16LineNotationTypebPFNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEiE
000000000036f300	add	x0, sp, #0x8
000000000036f304	mov	x8, x19
000000000036f308	mov	w1, #0x1
000000000036f30c	bl	__ZN10Linearizer3strE16LineNotationType
000000000036f310	add	x0, sp, #0x8
000000000036f314	bl	__ZN10LinearizerD2Ev
000000000036f318	ldp	x29, x30, [sp, #0x160]
000000000036f31c	ldp	x20, x19, [sp, #0x150]
000000000036f320	add	sp, sp, #0x170
000000000036f324	ret
000000000036f328	mov	x19, x0
000000000036f32c	add	x0, sp, #0x8
000000000036f330	bl	__ZN10LinearizerD2Ev
000000000036f334	mov	x0, x19
000000000036f338	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineNotationMol::LineNotationMol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, LineNotationType) (.cold.1)`

- **符号原名**：`__ZN15LineNotationMolC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE16LineNotationType.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000008884e0	stp	x22, x21, [sp, #-0x30]!
00000000008884e4	stp	x20, x19, [sp, #0x10]
00000000008884e8	stp	x29, x30, [sp, #0x20]
00000000008884ec	add	x29, sp, #0x20
00000000008884f0	mov	x19, x3
00000000008884f4	mov	x20, x2
00000000008884f8	mov	x21, x1
00000000008884fc	ldr	x0, [x0]
0000000000888500	cbz	x0, 0x88850c
0000000000888504	str	x0, [x19, #0x78]
0000000000888508	bl	0x889280 ; symbol stub for: __ZdlPv
000000000088850c	ldr	x0, [x21]
0000000000888510	cbz	x0, 0x88851c
0000000000888514	str	x0, [x19, #0x60]
0000000000888518	bl	0x889280 ; symbol stub for: __ZdlPv
000000000088851c	ldr	x0, [x20]
0000000000888520	cbz	x0, 0x888538
0000000000888524	str	x0, [x19, #0x48]
0000000000888528	ldp	x29, x30, [sp, #0x20]
000000000088852c	ldp	x20, x19, [sp, #0x10]
0000000000888530	ldp	x22, x21, [sp], #0x30
0000000000888534	b	0x889280 ; symbol stub for: __ZdlPv
0000000000888538	ldp	x29, x30, [sp, #0x20]
000000000088853c	ldp	x20, x19, [sp, #0x10]
0000000000888540	ldp	x22, x21, [sp], #0x30
0000000000888544	ret
```

### `LineNotationMol::LineNotationMol(ccMolecule const*, int, std::__1::vector<int, std::__1::allocator<int>> const*) (.cold.1)`

- **符号原名**：`__ZN15LineNotationMolC2EPK10ccMoleculeiPKNSt3__16vectorIiNS3_9allocatorIiEEEE.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000888038	stp	x22, x21, [sp, #-0x30]!
000000000088803c	stp	x20, x19, [sp, #0x10]
0000000000888040	stp	x29, x30, [sp, #0x20]
0000000000888044	add	x29, sp, #0x20
0000000000888048	bl	_OUTLINED_FUNCTION_1
000000000088804c	cbz	x0, 0x888058
0000000000888050	str	x0, [x19, #0x78]
0000000000888054	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000888058	ldr	x0, [x21]
000000000088805c	cbz	x0, 0x888068
0000000000888060	str	x0, [x19, #0x60]
0000000000888064	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000888068	ldr	x0, [x20]
000000000088806c	cbz	x0, 0x88807c
0000000000888070	str	x0, [x19, #0x48]
0000000000888074	ldp	x29, x30, [sp, #0x20]
0000000000888078	b	_OUTLINED_FUNCTION_0
000000000088807c	ldp	x29, x30, [sp, #0x20]
0000000000888080	b	_OUTLINED_FUNCTION_2
```

### `LineNotationMol::LineNotationMol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, LineNotationType) (.cold.1)`

- **符号原名**：`__ZN15LineNotationMolC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE16LineNotationType.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000888084	stp	x22, x21, [sp, #-0x30]!
0000000000888088	stp	x20, x19, [sp, #0x10]
000000000088808c	stp	x29, x30, [sp, #0x20]
0000000000888090	add	x29, sp, #0x20
0000000000888094	bl	_OUTLINED_FUNCTION_1
0000000000888098	cbz	x0, 0x8880a4
000000000088809c	str	x0, [x19, #0x78]
00000000008880a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000008880a4	ldr	x0, [x21]
00000000008880a8	cbz	x0, 0x8880b4
00000000008880ac	str	x0, [x19, #0x60]
00000000008880b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000008880b4	ldr	x0, [x20]
00000000008880b8	cbz	x0, 0x8880c8
00000000008880bc	str	x0, [x19, #0x48]
00000000008880c0	ldp	x29, x30, [sp, #0x20]
00000000008880c4	b	_OUTLINED_FUNCTION_0
00000000008880c8	ldp	x29, x30, [sp, #0x20]
00000000008880cc	b	_OUTLINED_FUNCTION_2
```

### `LineNotationMol::Atom(int) const`

- **符号原名**：`__ZNK15LineNotationMol4AtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000004a4e6c	mov	x8, x0
00000000004a4e70	adrp	x0, 1356 ; 0x9f0000
00000000004a4e74	add	x0, x0, #0x220
00000000004a4e78	tbnz	w1, #0x1f, 0x4a4eac
00000000004a4e7c	ldp	x8, x9, [x8]
00000000004a4e80	sub	x9, x9, x8
00000000004a4e84	asr	x9, x9, #3
00000000004a4e88	mov	x10, #0xc235
00000000004a4e8c	movk	x10, #0x4f72, lsl #16
00000000004a4e90	movk	x10, #0x2c23, lsl #32
00000000004a4e94	movk	x10, #0x34f7, lsl #48
00000000004a4e98	mul	x9, x9, x10
00000000004a4e9c	mov	w10, #0xe8
00000000004a4ea0	umaddl	x8, w1, w10, x8
00000000004a4ea4	cmp	x9, w1, uxtw
00000000004a4ea8	csel	x0, x8, x0, hi
00000000004a4eac	ret
```

### `LineNotationMol::Atom(int)`

- **符号原名**：`__ZN15LineNotationMol4AtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000004a4eb0	mov	x8, x0
00000000004a4eb4	adrp	x0, 1356 ; 0x9f0000
00000000004a4eb8	add	x0, x0, #0x220
00000000004a4ebc	tbnz	w1, #0x1f, 0x4a4ef0
00000000004a4ec0	ldp	x8, x9, [x8]
00000000004a4ec4	sub	x9, x9, x8
00000000004a4ec8	asr	x9, x9, #3
00000000004a4ecc	mov	x10, #0xc235
00000000004a4ed0	movk	x10, #0x4f72, lsl #16
00000000004a4ed4	movk	x10, #0x2c23, lsl #32
00000000004a4ed8	movk	x10, #0x34f7, lsl #48
00000000004a4edc	mul	x9, x9, x10
00000000004a4ee0	mov	w10, #0xe8
00000000004a4ee4	umaddl	x8, w1, w10, x8
00000000004a4ee8	cmp	x9, w1, uxtw
00000000004a4eec	csel	x0, x8, x0, hi
00000000004a4ef0	ret
```

### `LineNotationMol::Bond(int) const`

- **符号原名**：`__ZNK15LineNotationMol4BondEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000004a4ef4	mov	x8, x0
00000000004a4ef8	adrp	x0, 1356 ; 0x9f0000
00000000004a4efc	add	x0, x0, #0x310
00000000004a4f00	tbnz	w1, #0x1f, 0x4a4f2c
00000000004a4f04	ldp	x8, x9, [x8, #0x18]
00000000004a4f08	sub	x9, x9, x8
00000000004a4f0c	asr	x9, x9, #4
00000000004a4f10	mov	x10, #-0x5555555555555556
00000000004a4f14	movk	x10, #0xaaab
00000000004a4f18	mul	x9, x9, x10
00000000004a4f1c	mov	w10, #0x30
00000000004a4f20	umaddl	x8, w1, w10, x8
00000000004a4f24	cmp	x9, w1, uxtw
00000000004a4f28	csel	x0, x8, x0, hi
00000000004a4f2c	ret
```

### `LineNotationMol::Bond(int)`

- **符号原名**：`__ZN15LineNotationMol4BondEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000004a4f30	mov	x8, x0
00000000004a4f34	adrp	x0, 1356 ; 0x9f0000
00000000004a4f38	add	x0, x0, #0x310
00000000004a4f3c	tbnz	w1, #0x1f, 0x4a4f68
00000000004a4f40	ldp	x8, x9, [x8, #0x18]
00000000004a4f44	sub	x9, x9, x8
00000000004a4f48	asr	x9, x9, #4
00000000004a4f4c	mov	x10, #-0x5555555555555556
00000000004a4f50	movk	x10, #0xaaab
00000000004a4f54	mul	x9, x9, x10
00000000004a4f58	mov	w10, #0x30
00000000004a4f5c	umaddl	x8, w1, w10, x8
00000000004a4f60	cmp	x9, w1, uxtw
00000000004a4f64	csel	x0, x8, x0, hi
00000000004a4f68	ret
```

### `LineNotationMol::GetNextAtomNum() const`

- **符号原名**：`__ZNK15LineNotationMol14GetNextAtomNumEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000366e58	ldp	x9, x8, [x0]
0000000000366e5c	sub	x8, x8, x9
0000000000366e60	lsr	x8, x8, #3
0000000000366e64	mov	w9, #0xc235
0000000000366e68	movk	w9, #0x4f72, lsl #16
0000000000366e6c	mul	w0, w8, w9
0000000000366e70	ret
```

### `LineNotationMol::GetNextBondNum() const`

- **符号原名**：`__ZNK15LineNotationMol14GetNextBondNumEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000366fe4	ldp	x9, x8, [x0, #0x18]
0000000000366fe8	sub	x8, x8, x9
0000000000366fec	lsr	x8, x8, #4
0000000000366ff0	mov	w9, #0xaaab
0000000000366ff4	movk	w9, #0xaaaa, lsl #16
0000000000366ff8	mul	w0, w8, w9
0000000000366ffc	ret
```


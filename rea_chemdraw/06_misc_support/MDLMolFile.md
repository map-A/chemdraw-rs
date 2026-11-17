# 类反汇编规范：`MDLMolFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：37

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLMolFile::ToRDF(int) const` | 95 | Complex |
| `MDLMolFile::MDLMolFile(MDLMolFile const&)` | 124 | Complex |
| `MDLMolFile::Rescale(CDXObject const*)` | 239 | Complex |
| `MDLMolFile::CollapseZwitterions()` | 102 | Complex |
| `MDLMolFile::ReadRLogic(CDXRLogic const*)` | 177 | Complex |
| `MDLMolFile::ReadAltGroups(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, bool)` | 195 | Complex |
| `MDLMolFile::MDLMolFile(CDXObject const*, MDLWriteESCMode)` | 416 | Complex |
| `MDLMolFile::MDLMolFile(CDXObject const*, MDLWriteESCMode)` | 1 | Trivial/Inline |
| `MDLMolFile::ResolveChiralOnRead() const` | 34 | Complex |
| `MDLMolFile::~MDLMolFile()` | 37 | Complex |
| `MDLMolFile::~MDLMolFile()` | 1 | Trivial/Inline |
| `MDLMolFile::~MDLMolFile()` | 5 | Medium |
| `MDLMolFile::ShowWarning(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 1 | Trivial/Inline |
| `MDLMolFile::RGroups() const` | 2 | Trivial/Inline |
| `MDLMolFile::Name() const` | 2 | Trivial/Inline |
| `MDLMolFile::Comment() const` | 2 | Trivial/Inline |
| `MDLMolFile::SetComment(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `MDLMolFile::SetName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `MDLMolFile::GetTemplates() const` | 2 | Trivial/Inline |
| `MDLMolFile::GetProgramName() const` | 12 | Medium |
| `MDLMolFile::SetProgramName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `MDLMolFile::WillWriteMetadataHeader() const` | 2 | Trivial/Inline |
| `MDLMolFile::SetWillWriteMetadataHeader(bool)` | 2 | Trivial/Inline |
| `MDLMolFile::Is3D() const` | 2 | Trivial/Inline |
| `MDLMolFile::SetIs3D(bool)` | 2 | Trivial/Inline |
| `MDLMolFile::SetVersion(MDLConnTabVersion)` | 37 | Complex |
| `MDLMolFile::str(int) const` | 1801 | Complex |
| `MDLMolFile::GenerateMetadataHeader() const` | 184 | Complex |
| `MDLMolFile::DoRgToCdx(MoleculeGenerator&) const` | 35 | Complex |
| `MDLMolFile::ParseMolFile(istreamTracker&)` | 1209 | Complex |
| `MDLMolFile::MDLMolFile(bool, MDLReadESCMode, MDLWriteESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 23 | Medium |
| `MDLMolFile::MDLMolFile(bool, MDLReadESCMode, MDLWriteESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 23 | Medium |
| `MDLMolFile::MDLMolFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, char, MDLReadESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 90 | Complex |
| `MDLMolFile::MDLMolFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, char, MDLReadESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 1 | Trivial/Inline |
| `MDLMolFile::MDLMolFile(ccMoleculeOrReaction const*, std::__1::vector<int, std::__1::allocator<int>> const&, bool, bool)` | 460 | Complex |
| `MDLMolFile::Init(std::__1::vector<ccMolecule const*, std::__1::allocator<ccMolecule const*>>, std::__1::vector<MDLRxnComponentType, std::__1::allocator<MDLRxnComponentType>> const&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, bool, bool)` | 3056 | Complex |
| `MDLMolFile::MDLMolFile(ccMoleculeOrReaction const*, std::__1::vector<int, std::__1::allocator<int>> const&, bool, bool)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLMolFile::Init(std::__1::vector<ccMolecule const*, std::__1::allocator<ccMolecule const*>>, std::__1::vector<MDLRxnComponentType, std::__1::allocator<MDLRxnComponentType>> const&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, bool, bool)`

- **符号原名**：`__ZN10MDLMolFile4InitENSt3__16vectorIPK10ccMoleculeNS0_9allocatorIS4_EEEERKNS1_I19MDLRxnComponentTypeNS5_IS8_EEEERNS0_3mapIS4_NS1_IiNS5_IiEEEENS0_4lessIS4_EENS5_INS0_4pairIKS4_SF_EEEEEEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3056 行

```asm
00000000006f1b78	stp	d11, d10, [sp, #-0x80]!
00000000006f1b7c	stp	d9, d8, [sp, #0x10]
00000000006f1b80	stp	x28, x27, [sp, #0x20]
00000000006f1b84	stp	x26, x25, [sp, #0x30]
00000000006f1b88	stp	x24, x23, [sp, #0x40]
00000000006f1b8c	stp	x22, x21, [sp, #0x50]
00000000006f1b90	stp	x20, x19, [sp, #0x60]
00000000006f1b94	stp	x29, x30, [sp, #0x70]
00000000006f1b98	add	x29, sp, #0x70
00000000006f1b9c	sub	sp, sp, #0x440
00000000006f1ba0	str	w5, [sp, #0x60]
00000000006f1ba4	mov	x20, x4
00000000006f1ba8	str	x3, [sp, #0x58]
00000000006f1bac	mov	x21, x2
00000000006f1bb0	mov	x19, x1
00000000006f1bb4	mov	x26, x0
00000000006f1bb8	adrp	x8, 691 ; 0x9a4000
00000000006f1bbc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006f1bc0	ldr	x8, [x8]
00000000006f1bc4	stur	x8, [x29, #-0x88]
00000000006f1bc8	bl	__Z6ccGlobv
00000000006f1bcc	ldp	x9, x8, [x19]
00000000006f1bd0	str	x19, [sp, #0x50]
00000000006f1bd4	cmp	x9, x8
00000000006f1bd8	b.eq	0x6f4874
00000000006f1bdc	mov	w19, #0x0
00000000006f1be0	add	x8, sp, #0x328
00000000006f1be4	add	x10, sp, #0x160
00000000006f1be8	ldrb	w22, [x0, #0x2da]
00000000006f1bec	add	x11, x8, #0x8
00000000006f1bf0	str	x11, [sp, #0x48]
00000000006f1bf4	ldr	x11, [x21]
00000000006f1bf8	str	x11, [sp, #0xc8]
00000000006f1bfc	add	x11, x8, #0x70
00000000006f1c00	stp	x21, x11, [sp, #0xb0]
00000000006f1c04	add	x11, x8, #0x88
00000000006f1c08	cmp	w20, #0x0
00000000006f1c0c	add	x8, sp, #0x320
00000000006f1c10	csel	x8, x8, xzr, ne
00000000006f1c14	stp	x8, x11, [sp, #0x38]
00000000006f1c18	add	x8, sp, #0x2b0
00000000006f1c1c	add	x11, x8, #0x8
00000000006f1c20	add	x8, sp, #0x298
00000000006f1c24	add	x25, x8, #0x8
00000000006f1c28	add	x8, x26, #0x98
00000000006f1c2c	str	x8, [sp, #0xd0]
00000000006f1c30	add	x8, x10, #0x20
00000000006f1c34	str	x8, [sp, #0xf0]
00000000006f1c38	add	x27, sp, #0x148
00000000006f1c3c	add	x8, x27, #0x8
00000000006f1c40	str	x8, [sp, #0xa8]
00000000006f1c44	add	x8, x26, #0xb0
00000000006f1c48	str	x8, [sp, #0x88]
00000000006f1c4c	sub	x8, x29, #0xc0
00000000006f1c50	add	x8, x8, #0x8
00000000006f1c54	str	x8, [sp, #0x98]
00000000006f1c58	add	x8, x26, #0x128
00000000006f1c5c	str	x8, [sp, #0x100]
00000000006f1c60	add	x8, x10, #0x38
00000000006f1c64	stp	x8, x11, [sp, #0x10]
00000000006f1c68	add	x8, x10, #0x48
00000000006f1c6c	str	x8, [sp, #0x78]
00000000006f1c70	add	x8, x26, #0x110
00000000006f1c74	str	x8, [sp, #0xe8]
00000000006f1c78	adrp	x28, 691 ; 0x9a4000
00000000006f1c7c	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006f1c80	fmov.2d	v0, #1.00000000
00000000006f1c84	str	q0, [sp, #0x20]
00000000006f1c88	fmov	d8, #0.50000000
00000000006f1c8c	adrp	x8, 616 ; 0x959000
00000000006f1c90	ldr	d9, [x8, #0x478]
00000000006f1c94	fmov	d10, #-0.50000000
00000000006f1c98	str	x26, [sp, #0x70]
00000000006f1c9c	str	w22, [sp, #0xdc]
00000000006f1ca0	str	x9, [sp, #0x68]
00000000006f1ca4	ldr	x8, [x9]
00000000006f1ca8	stur	x8, [x29, #-0xd0]
00000000006f1cac	sub	x8, x29, #0xd0
00000000006f1cb0	str	x8, [sp, #0x160]
00000000006f1cb4	sub	x1, x29, #0xd0
00000000006f1cb8	add	x3, sp, #0x160
00000000006f1cbc	add	x4, sp, #0x328
00000000006f1cc0	ldr	x0, [sp, #0x58]
00000000006f1cc4	mov	x2, x28
00000000006f1cc8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000006f1ccc	str	x0, [sp, #0xc0]
00000000006f1cd0	strb	wzr, [sp, #0x328]
00000000006f1cd4	ldr	x8, [sp, #0x48]
00000000006f1cd8	movi.2d	v0, #0000000000000000
00000000006f1cdc	stp	q0, q0, [x8]
00000000006f1ce0	stp	q0, q0, [x8, #0x20]
00000000006f1ce4	stp	q0, q0, [x8, #0x40]
00000000006f1ce8	add	x8, sp, #0x328
00000000006f1cec	ldr	q1, [sp, #0x20]
00000000006f1cf0	stur	q1, [x8, #0x68]
00000000006f1cf4	stur	q1, [x8, #0x78]
00000000006f1cf8	ldp	x3, x8, [sp, #0x38]
00000000006f1cfc	stp	q0, q0, [x8]
00000000006f1d00	str	q0, [x8, #0x20]
00000000006f1d04	mov	x8, #0x6666666666666666
00000000006f1d08	movk	x8, #0x3ff6, lsl #48
00000000006f1d0c	str	x8, [sp, #0x320]
00000000006f1d10	ldur	x1, [x29, #-0xd0]
00000000006f1d14	add	x0, sp, #0x328
00000000006f1d18	mov	w2, #0x0
00000000006f1d1c	mov	x4, #0x0
00000000006f1d20	bl	__ZN24ccCoordScaler_BondLength5SetUpERK20ccMoleculeOrReactionbPKdPK11ccExtents3D
00000000006f1d24	ldur	x0, [x29, #-0xd0]
00000000006f1d28	bl	__ZNK10ccMolecule32DidSourceHaveTopLevelStereoLabelEv
00000000006f1d2c	mov	x20, x0
00000000006f1d30	ldur	x0, [x29, #-0xd0]
00000000006f1d34	ldrb	w8, [x0, #0x31]
00000000006f1d38	ldrb	w9, [x26, #0x18]
00000000006f1d3c	and	w8, w8, #0x1
00000000006f1d40	orr	w8, w8, w9
00000000006f1d44	strb	w8, [x26, #0x18]
00000000006f1d48	ldr	w8, [sp, #0x60]
00000000006f1d4c	cbz	w8, 0x6f1d70
00000000006f1d50	bl	__ZNK10ccMolecule9GetStereoEv
00000000006f1d54	ldr	w8, [x0, #0x88]
00000000006f1d58	cmn	w8, #0x1
00000000006f1d5c	cset	w8, ne
00000000006f1d60	ldrb	w9, [x26, #0x18]
00000000006f1d64	orr	w8, w9, w8
00000000006f1d68	strb	w8, [x26, #0x18]
00000000006f1d6c	ldur	x0, [x29, #-0xd0]
00000000006f1d70	add	x8, sp, #0x2c8
00000000006f1d74	mov	w1, #0xf0
00000000006f1d78	mov	w2, #0x0
00000000006f1d7c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000006f1d80	ldr	w8, [sp, #0x318]
00000000006f1d84	cmn	w8, #0x1
00000000006f1d88	b.eq	0x6f1df8
00000000006f1d8c	add	x0, sp, #0x2c8
00000000006f1d90	bl	__ZNK5ccSet7LastMemEv
00000000006f1d94	mov	x21, x0
00000000006f1d98	ldur	x0, [x29, #-0xd0]
00000000006f1d9c	ldr	x8, [x0]
00000000006f1da0	ldr	x8, [x8, #0x130]
00000000006f1da4	blr	x8
00000000006f1da8	sub	w8, w0, #0x1
00000000006f1dac	cmp	w21, w8
00000000006f1db0	b.ne	0x6f1dec
00000000006f1db4	ldur	x0, [x29, #-0xd0]
00000000006f1db8	ldr	x8, [x0]
00000000006f1dbc	ldr	x8, [x8, #0x130]
00000000006f1dc0	blr	x8
00000000006f1dc4	mov	x21, x0
00000000006f1dc8	ldr	w0, [sp, #0x31c]
00000000006f1dcc	tbz	w0, #0x1f, 0x6f1ddc
00000000006f1dd0	add	x0, sp, #0x2c8
00000000006f1dd4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006f1dd8	str	w0, [sp, #0x31c]
00000000006f1ddc	sub	w1, w21, w0
00000000006f1de0	add	x0, sp, #0x2c8
00000000006f1de4	bl	__ZNK5ccSet5IsMemEi
00000000006f1de8	tbnz	w0, #0x0, 0x6f1df8
00000000006f1dec	adrp	x0, 606 ; 0x94f000
00000000006f1df0	add	x0, x0, #0x8b4 ; literal pool for: "Can't write this mol file"
00000000006f1df4	bl	__ZN5ccErr5ThrowEPKcz
00000000006f1df8	ldur	x0, [x29, #-0xd0]
00000000006f1dfc	mov	w1, #0x20
00000000006f1e00	mov	w2, #0x10
00000000006f1e04	mov	w3, #0x0
00000000006f1e08	mov	x4, #0x0
00000000006f1e0c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006f1e10	str	x0, [sp, #0xe0]
00000000006f1e14	ldur	x0, [x29, #-0xd0]
00000000006f1e18	bl	__ZNK10ccMolecule16HasStoichiometryEv
00000000006f1e1c	str	w0, [sp, #0xfc]
00000000006f1e20	cbz	w0, 0x6f1e78
00000000006f1e24	mov	w21, #0x0
00000000006f1e28	mov	w8, #0x1
00000000006f1e2c	str	w8, [sp, #0x94]
00000000006f1e30	ldur	x0, [x29, #-0xd0]
00000000006f1e34	ldr	x8, [x0]
00000000006f1e38	ldr	x8, [x8, #0x130]
00000000006f1e3c	blr	x8
00000000006f1e40	cmp	w21, w0
00000000006f1e44	b.ge	0x6f1e80
00000000006f1e48	ldr	x0, [sp, #0xe0]
00000000006f1e4c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000006f1e50	mov	x1, x21
00000000006f1e54	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
00000000006f1e58	fadd	d0, d0, d8
00000000006f1e5c	fcvtzs	w8, d0
00000000006f1e60	ldr	w9, [sp, #0x94]
00000000006f1e64	cmp	w9, w8
00000000006f1e68	csel	w9, w9, w8, gt
00000000006f1e6c	str	w9, [sp, #0x94]
00000000006f1e70	add	w21, w21, #0x1
00000000006f1e74	b	0x6f1e30
00000000006f1e78	mov	w8, #0x1
00000000006f1e7c	str	w8, [sp, #0x94]
00000000006f1e80	orr	w19, w19, w20
00000000006f1e84	str	w19, [sp, #0x64]
00000000006f1e88	ldr	x8, [sp, #0x18]
00000000006f1e8c	stp	xzr, xzr, [x8]
00000000006f1e90	mov	w9, #0x1
00000000006f1e94	str	x8, [sp, #0x2b0]
00000000006f1e98	mov	w19, #0x0
00000000006f1e9c	stp	xzr, xzr, [x25]
00000000006f1ea0	str	x25, [sp, #0x298]
00000000006f1ea4	str	w9, [sp, #0x90]
00000000006f1ea8	scvtf	d11, w9
00000000006f1eac	str	w19, [sp, #0x294]
00000000006f1eb0	ldur	x0, [x29, #-0xd0]
00000000006f1eb4	ldr	x8, [x0]
00000000006f1eb8	ldr	x8, [x8, #0x130]
00000000006f1ebc	blr	x8
00000000006f1ec0	mov	w22, #0x1
00000000006f1ec4	cmp	w19, w0
00000000006f1ec8	b.ge	0x6f2584
00000000006f1ecc	ldr	w8, [sp, #0xfc]
00000000006f1ed0	cbz	w8, 0x6f1ef0
00000000006f1ed4	ldr	w20, [sp, #0x294]
00000000006f1ed8	ldr	x0, [sp, #0xe0]
00000000006f1edc	bl	__ZNK5ccAdj11GetFragInfoEv
00000000006f1ee0	mov	x1, x20
00000000006f1ee4	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
00000000006f1ee8	fcmp	d0, d11
00000000006f1eec	b.mi	0x6f2578
00000000006f1ef0	ldr	w1, [sp, #0x294]
00000000006f1ef4	add	x0, sp, #0x2c8
00000000006f1ef8	bl	__ZNK5ccSet5IsMemEi
00000000006f1efc	tbnz	w0, #0x0, 0x6f2578
00000000006f1f00	ldur	x0, [x29, #-0xd0]
00000000006f1f04	ldr	w1, [sp, #0x294]
00000000006f1f08	ldr	x8, [x0]
00000000006f1f0c	ldr	x8, [x8, #0x198]
00000000006f1f10	blr	x8
00000000006f1f14	mov	x24, x0
00000000006f1f18	add	x0, sp, #0x160
00000000006f1f1c	bl	__ZN14MDLConnTabAtomC1Ev
00000000006f1f20	ldur	x0, [x29, #-0xd0]
00000000006f1f24	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000006f1f28	add	x19, sp, #0x328
00000000006f1f2c	ldr	w8, [sp, #0x294]
00000000006f1f30	tbnz	w8, #0x1f, 0x6f1f54
00000000006f1f34	ldp	x9, x10, [x0, #0x20]
00000000006f1f38	sub	x10, x10, x9
00000000006f1f3c	cmp	x8, x10, asr #2
00000000006f1f40	b.hs	0x6f1f54
00000000006f1f44	ldr	w8, [x9, x8, lsl #2]
00000000006f1f48	and	w8, w8, #0xfffffffe
00000000006f1f4c	cmp	w8, #0x6
00000000006f1f50	b.eq	0x6f1f88
00000000006f1f54	ldur	x0, [x29, #-0xd0]
00000000006f1f58	bl	__ZNK10ccMolecule9GetStereoEv
00000000006f1f5c	ldr	w8, [sp, #0x294]
; ... (truncated 2806 instructions)
```

### `MDLMolFile::str(int) const`

- **符号原名**：`__ZNK10MDLMolFile3strEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1801 行

```asm
0000000000188608	stp	x28, x27, [sp, #-0x60]!
000000000018860c	stp	x26, x25, [sp, #0x10]
0000000000188610	stp	x24, x23, [sp, #0x20]
0000000000188614	stp	x22, x21, [sp, #0x30]
0000000000188618	stp	x20, x19, [sp, #0x40]
000000000018861c	stp	x29, x30, [sp, #0x50]
0000000000188620	add	x29, sp, #0x50
0000000000188624	sub	sp, sp, #0x540
0000000000188628	mov	x22, x1
000000000018862c	mov	x20, x0
0000000000188630	mov	x19, x8
0000000000188634	adrp	x8, 2076 ; 0x9a4000
0000000000188638	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000018863c	ldr	x8, [x8]
0000000000188640	stur	x8, [x29, #-0x68]
0000000000188644	ldrb	w8, [x0, #0x2b8]
0000000000188648	cbz	w8, 0x18865c
000000000018864c	sub	x8, x29, #0xc8
0000000000188650	mov	x0, x20
0000000000188654	bl	__ZNK10MDLMolFile22GenerateMetadataHeaderEv
0000000000188658	b	0x18866c
000000000018865c	adrp	x1, 1933 ; 0x915000
0000000000188660	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000188664	sub	x0, x29, #0xc8
0000000000188668	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018866c	sub	x23, x29, #0xb0
0000000000188670	stp	xzr, xzr, [x19]
0000000000188674	str	xzr, [x19, #0x10]
0000000000188678	ldr	w8, [x20, #0x48]
000000000018867c	cmp	w8, #0x2
0000000000188680	b.ne	0x188e10
0000000000188684	add	x8, sp, #0x410
0000000000188688	bl	__Z10GetTextEOLv
000000000018868c	add	x8, x20, #0x228
0000000000188690	ldrb	w9, [x20, #0x23f]
0000000000188694	sxtb	w10, w9
0000000000188698	ldr	x11, [x20, #0x228]
000000000018869c	ldr	x12, [x20, #0x230]
00000000001886a0	cmp	w10, #0x0
00000000001886a4	csel	x2, x11, x8, lt
00000000001886a8	csel	x3, x12, x9, lt
00000000001886ac	add	x0, sp, #0x410
00000000001886b0	mov	x1, #0x0
00000000001886b4	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
00000000001886b8	ldr	q0, [x0]
00000000001886bc	ldr	x8, [x0, #0x10]
00000000001886c0	str	x8, [sp, #0x440]
00000000001886c4	str	q0, [sp, #0x430]
00000000001886c8	stp	xzr, xzr, [x0, #0x8]
00000000001886cc	str	xzr, [x0]
00000000001886d0	ldurb	w8, [x29, #-0xb1]
00000000001886d4	sxtb	w9, w8
00000000001886d8	ldp	x10, x11, [x29, #-0xc8]
00000000001886dc	cmp	w9, #0x0
00000000001886e0	sub	x9, x29, #0xc8
00000000001886e4	csel	x1, x10, x9, lt
00000000001886e8	csel	x2, x11, x8, lt
00000000001886ec	add	x0, sp, #0x430
00000000001886f0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001886f4	ldr	q0, [x0]
00000000001886f8	ldr	x8, [x0, #0x10]
00000000001886fc	str	x8, [sp, #0x460]
0000000000188700	str	q0, [sp, #0x450]
0000000000188704	stp	xzr, xzr, [x0, #0x8]
0000000000188708	str	xzr, [x0]
000000000018870c	add	x21, sp, #0x3f0
0000000000188710	add	x8, sp, #0x3f0
0000000000188714	bl	__Z10GetTextEOLv
0000000000188718	ldrb	w8, [sp, #0x407]
000000000018871c	sxtb	w9, w8
0000000000188720	ldr	x10, [sp, #0x3f0]
0000000000188724	ldr	x11, [sp, #0x3f8]
0000000000188728	cmp	w9, #0x0
000000000018872c	csel	x1, x10, x21, lt
0000000000188730	csel	x2, x11, x8, lt
0000000000188734	add	x0, sp, #0x450
0000000000188738	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000018873c	ldr	q0, [x0]
0000000000188740	ldr	x8, [x0, #0x10]
0000000000188744	str	x8, [sp, #0x480]
0000000000188748	str	q0, [sp, #0x470]
000000000018874c	stp	xzr, xzr, [x0, #0x8]
0000000000188750	str	xzr, [x0]
0000000000188754	add	x8, x20, #0x258
0000000000188758	ldrb	w9, [x20, #0x26f]
000000000018875c	sxtb	w10, w9
0000000000188760	ldr	x11, [x20, #0x258]
0000000000188764	ldr	x12, [x20, #0x260]
0000000000188768	cmp	w10, #0x0
000000000018876c	csel	x1, x11, x8, lt
0000000000188770	csel	x2, x12, x9, lt
0000000000188774	add	x0, sp, #0x470
0000000000188778	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000018877c	ldr	q0, [x0]
0000000000188780	ldr	x8, [x0, #0x10]
0000000000188784	stur	x8, [x29, #-0xf0]
0000000000188788	stur	q0, [x29, #-0x100]
000000000018878c	stp	xzr, xzr, [x0, #0x8]
0000000000188790	str	xzr, [x0]
0000000000188794	sub	x21, x29, #0x80
0000000000188798	sub	x8, x29, #0x80
000000000018879c	bl	__Z10GetTextEOLv
00000000001887a0	ldurb	w8, [x29, #-0x69]
00000000001887a4	sxtb	w9, w8
00000000001887a8	ldp	x10, x11, [x29, #-0x80]
00000000001887ac	cmp	w9, #0x0
00000000001887b0	csel	x1, x10, x21, lt
00000000001887b4	csel	x2, x11, x8, lt
00000000001887b8	sub	x0, x29, #0x100
00000000001887bc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001887c0	ldr	q0, [x0]
00000000001887c4	ldr	x8, [x0, #0x10]
00000000001887c8	stur	x8, [x29, #-0xd0]
00000000001887cc	stur	q0, [x29, #-0xe0]
00000000001887d0	stp	xzr, xzr, [x0, #0x8]
00000000001887d4	str	xzr, [x0]
00000000001887d8	adrp	x1, 1939 ; 0x91b000
00000000001887dc	add	x1, x1, #0xfe4 ; literal pool for: "  0  0  0     0  0              0 V3000"
00000000001887e0	sub	x0, x29, #0xe0
00000000001887e4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001887e8	ldr	q0, [x0]
00000000001887ec	ldr	x8, [x0, #0x10]
00000000001887f0	str	x8, [sp, #0x20]
00000000001887f4	str	q0, [sp, #0x10]
00000000001887f8	stp	xzr, xzr, [x0, #0x8]
00000000001887fc	str	xzr, [x0]
0000000000188800	add	x21, sp, #0x3d0
0000000000188804	add	x8, sp, #0x3d0
0000000000188808	bl	__Z10GetTextEOLv
000000000018880c	ldrb	w8, [sp, #0x3e7]
0000000000188810	sxtb	w9, w8
0000000000188814	ldr	x10, [sp, #0x3d0]
0000000000188818	ldr	x11, [sp, #0x3d8]
000000000018881c	cmp	w9, #0x0
0000000000188820	csel	x1, x10, x21, lt
0000000000188824	csel	x2, x11, x8, lt
0000000000188828	add	x0, sp, #0x10
000000000018882c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000188830	ldr	q0, [x0]
0000000000188834	ldr	x8, [x0, #0x10]
0000000000188838	str	x8, [sp, #0x2b0]
000000000018883c	str	q0, [sp, #0x2a0]
0000000000188840	stp	xzr, xzr, [x0, #0x8]
0000000000188844	str	xzr, [x0]
0000000000188848	add	x21, sp, #0x3b0
000000000018884c	add	x8, sp, #0x3b0
0000000000188850	mov	x0, x20
0000000000188854	bl	__ZNK10MDLConnTab20ConnTabV3000ToStringEv
0000000000188858	ldrb	w8, [sp, #0x3c7]
000000000018885c	sxtb	w9, w8
0000000000188860	ldr	x10, [sp, #0x3b0]
0000000000188864	ldr	x11, [sp, #0x3b8]
0000000000188868	cmp	w9, #0x0
000000000018886c	csel	x1, x10, x21, lt
0000000000188870	csel	x2, x11, x8, lt
0000000000188874	add	x0, sp, #0x2a0
0000000000188878	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000018887c	ldp	x21, x8, [x0]
0000000000188880	stur	x8, [x29, #-0xb0]
0000000000188884	ldur	x8, [x0, #0xf]
0000000000188888	stur	x8, [x23, #0x7]
000000000018888c	ldrb	w22, [x0, #0x17]
0000000000188890	stp	xzr, xzr, [x0, #0x8]
0000000000188894	str	xzr, [x0]
0000000000188898	ldrsb	w8, [x19, #0x17]
000000000018889c	tbz	w8, #0x1f, 0x1888a8
00000000001888a0	ldr	x0, [x19]
00000000001888a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001888a8	ldur	x8, [x29, #-0xb0]
00000000001888ac	stp	x21, x8, [x19]
00000000001888b0	ldur	x8, [x23, #0x7]
00000000001888b4	stur	x8, [x19, #0xf]
00000000001888b8	strb	w22, [x19, #0x17]
00000000001888bc	ldrsb	w8, [sp, #0x3c7]
00000000001888c0	tbz	w8, #0x1f, 0x1888cc
00000000001888c4	ldr	x0, [sp, #0x3b0]
00000000001888c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001888cc	ldrsb	w8, [sp, #0x2b7]
00000000001888d0	tbz	w8, #0x1f, 0x1888dc
00000000001888d4	ldr	x0, [sp, #0x2a0]
00000000001888d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001888dc	ldrsb	w8, [sp, #0x3e7]
00000000001888e0	tbz	w8, #0x1f, 0x1888ec
00000000001888e4	ldr	x0, [sp, #0x3d0]
00000000001888e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001888ec	ldrsb	w8, [sp, #0x27]
00000000001888f0	tbz	w8, #0x1f, 0x1888fc
00000000001888f4	ldr	x0, [sp, #0x10]
00000000001888f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001888fc	ldursb	w8, [x29, #-0xc9]
0000000000188900	tbz	w8, #0x1f, 0x18890c
0000000000188904	ldur	x0, [x29, #-0xe0]
0000000000188908	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018890c	ldursb	w8, [x29, #-0x69]
0000000000188910	tbz	w8, #0x1f, 0x18891c
0000000000188914	ldur	x0, [x29, #-0x80]
0000000000188918	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018891c	ldursb	w8, [x29, #-0xe9]
0000000000188920	tbz	w8, #0x1f, 0x18892c
0000000000188924	ldur	x0, [x29, #-0x100]
0000000000188928	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018892c	ldrsb	w8, [sp, #0x487]
0000000000188930	tbz	w8, #0x1f, 0x18893c
0000000000188934	ldr	x0, [sp, #0x470]
0000000000188938	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018893c	ldrsb	w8, [sp, #0x407]
0000000000188940	tbz	w8, #0x1f, 0x18894c
0000000000188944	ldr	x0, [sp, #0x3f0]
0000000000188948	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018894c	ldrsb	w8, [sp, #0x467]
0000000000188950	tbz	w8, #0x1f, 0x18895c
0000000000188954	ldr	x0, [sp, #0x450]
0000000000188958	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018895c	ldrsb	w8, [sp, #0x447]
0000000000188960	tbz	w8, #0x1f, 0x18896c
0000000000188964	ldr	x0, [sp, #0x430]
0000000000188968	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018896c	ldrsb	w8, [sp, #0x427]
0000000000188970	tbz	w8, #0x1f, 0x18897c
0000000000188974	ldr	x0, [sp, #0x410]
0000000000188978	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018897c	ldr	x21, [x20, #0x270]
0000000000188980	ldr	x27, [x20, #0x278]
0000000000188984	cmp	x21, x27
0000000000188988	b.eq	0x188d94
000000000018898c	add	x28, sp, #0x2a0
0000000000188990	adrp	x22, 1936 ; 0x918000
0000000000188994	add	x22, x22, #0x60a ; literal pool for: "M  V30 BEGIN RGROUP "
0000000000188998	adrp	x23, 1936 ; 0x918000
000000000018899c	add	x23, x23, #0x630 ; literal pool for: "M  V30 END RGROUP"
00000000001889a0	adrp	x25, 1933 ; 0x915000
00000000001889a4	add	x25, x25, #0x6c1 ; literal pool for: " "
00000000001889a8	sub	x24, x29, #0x100
00000000001889ac	add	x8, sp, #0x2a0
00000000001889b0	mov	x0, x21
00000000001889b4	bl	__ZNK16MDLConnTabRGroup3strEv
00000000001889b8	ldrsb	w8, [sp, #0x2b7]
00000000001889bc	tbnz	w8, #0x1f, 0x1889c8
00000000001889c0	cbnz	w8, 0x1889d8
00000000001889c4	b	0x188d88
00000000001889c8	ldr	x26, [sp, #0x2a8]
00000000001889cc	ldr	x0, [sp, #0x2a0]
00000000001889d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001889d4	cbz	x26, 0x188d88
00000000001889d8	ldr	w0, [x21]
00000000001889dc	sub	x8, x29, #0xe0
00000000001889e0	mov	x1, #0x0
00000000001889e4	bl	__ZN2cs8NumToStrEiPKc
00000000001889e8	sub	x0, x29, #0xe0
00000000001889ec	mov	x1, #0x0
; ... (truncated 1551 instructions)
```

### `MDLMolFile::ParseMolFile(istreamTracker&)`

- **符号原名**：`__ZN10MDLMolFile12ParseMolFileER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1209 行

```asm
000000000052ea20	stp	x28, x27, [sp, #-0x60]!
000000000052ea24	stp	x26, x25, [sp, #0x10]
000000000052ea28	stp	x24, x23, [sp, #0x20]
000000000052ea2c	stp	x22, x21, [sp, #0x30]
000000000052ea30	stp	x20, x19, [sp, #0x40]
000000000052ea34	stp	x29, x30, [sp, #0x50]
000000000052ea38	add	x29, sp, #0x50
000000000052ea3c	sub	sp, sp, #0x4d0
000000000052ea40	mov	x20, x1
000000000052ea44	mov	x19, x0
000000000052ea48	mov	x0, x1
000000000052ea4c	bl	__ZNK14istreamTracker3eofEv
000000000052ea50	tbnz	w0, #0x0, 0x52ea94
000000000052ea54	ldr	w8, [x20, #0x20]
000000000052ea58	add	w8, w8, #0x1
000000000052ea5c	str	w8, [x20, #0x20]
000000000052ea60	ldr	x0, [x20]
000000000052ea64	add	x21, x20, #0x8
000000000052ea68	ldrsb	w2, [x20, #0x28]
000000000052ea6c	ldrb	w3, [x20, #0x29]
000000000052ea70	mov	x1, x21
000000000052ea74	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000052ea78	add	x22, x19, #0x228
000000000052ea7c	mov	x0, x22
000000000052ea80	mov	x1, x21
000000000052ea84	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000052ea88	mov	x0, x20
000000000052ea8c	bl	__ZNK14istreamTracker3eofEv
000000000052ea90	tbz	w0, #0x0, 0x52eabc
000000000052ea94	mov	w19, #0x0
000000000052ea98	mov	x0, x19
000000000052ea9c	add	sp, sp, #0x4d0
000000000052eaa0	ldp	x29, x30, [sp, #0x50]
000000000052eaa4	ldp	x20, x19, [sp, #0x40]
000000000052eaa8	ldp	x22, x21, [sp, #0x30]
000000000052eaac	ldp	x24, x23, [sp, #0x20]
000000000052eab0	ldp	x26, x25, [sp, #0x10]
000000000052eab4	ldp	x28, x27, [sp], #0x60
000000000052eab8	ret
000000000052eabc	ldrsb	w8, [x19, #0x23f]
000000000052eac0	tbnz	w8, #0x1f, 0x52eacc
000000000052eac4	and	x8, x8, #0xff
000000000052eac8	b	0x52ead0
000000000052eacc	ldr	x8, [x19, #0x230]
000000000052ead0	cmp	x8, #0x5
000000000052ead4	b.lo	0x52ebb4
000000000052ead8	add	x0, sp, #0x1b8
000000000052eadc	add	x4, sp, #0xa0
000000000052eae0	mov	x1, x22
000000000052eae4	mov	x2, #0x0
000000000052eae8	mov	w3, #0x4
000000000052eaec	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000052eaf0	ldrsb	w8, [sp, #0x1cf]
000000000052eaf4	tbnz	w8, #0x1f, 0x52eb18
000000000052eaf8	cmp	w8, #0x4
000000000052eafc	b.ne	0x52ebb4
000000000052eb00	ldr	w8, [sp, #0x1b8]
000000000052eb04	mov	w9, #0x4d24
000000000052eb08	movk	w9, #0x4c44, lsl #16
000000000052eb0c	cmp	w8, w9
000000000052eb10	b.eq	0x52eb3c
000000000052eb14	b	0x52ebb4
000000000052eb18	ldp	x0, x8, [sp, #0x1b8]
000000000052eb1c	cmp	x8, #0x4
000000000052eb20	b.ne	0x52ebb0
000000000052eb24	ldr	w23, [x0]
000000000052eb28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052eb2c	mov	w8, #0x4d24
000000000052eb30	movk	w8, #0x4c44, lsl #16
000000000052eb34	cmp	w23, w8
000000000052eb38	b.ne	0x52ebb4
000000000052eb3c	ldr	w8, [x20, #0x20]
000000000052eb40	add	w8, w8, #0x1
000000000052eb44	str	w8, [x20, #0x20]
000000000052eb48	ldr	x0, [x20]
000000000052eb4c	ldrsb	w2, [x20, #0x28]
000000000052eb50	ldrb	w3, [x20, #0x29]
000000000052eb54	mov	x1, x21
000000000052eb58	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000052eb5c	ldr	w8, [x20, #0x20]
000000000052eb60	add	w8, w8, #0x1
000000000052eb64	str	w8, [x20, #0x20]
000000000052eb68	ldr	x0, [x20]
000000000052eb6c	ldrsb	w2, [x20, #0x28]
000000000052eb70	ldrb	w3, [x20, #0x29]
000000000052eb74	mov	x1, x21
000000000052eb78	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000052eb7c	ldr	w8, [x20, #0x20]
000000000052eb80	add	w8, w8, #0x1
000000000052eb84	str	w8, [x20, #0x20]
000000000052eb88	ldr	x0, [x20]
000000000052eb8c	ldrsb	w2, [x20, #0x28]
000000000052eb90	ldrb	w3, [x20, #0x29]
000000000052eb94	mov	x1, x21
000000000052eb98	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000052eb9c	mov	x0, x22
000000000052eba0	mov	x1, x21
000000000052eba4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000052eba8	mov	w22, #0x1
000000000052ebac	b	0x52ebb8
000000000052ebb0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052ebb4	mov	w22, #0x0
000000000052ebb8	ldr	w8, [x20, #0x20]
000000000052ebbc	add	w8, w8, #0x1
000000000052ebc0	str	w8, [x20, #0x20]
000000000052ebc4	ldr	x0, [x20]
000000000052ebc8	ldrsb	w2, [x20, #0x28]
000000000052ebcc	ldrb	w3, [x20, #0x29]
000000000052ebd0	mov	x1, x21
000000000052ebd4	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000052ebd8	ldrsb	w8, [x20, #0x1f]
000000000052ebdc	tbnz	w8, #0x1f, 0x52ebf4
000000000052ebe0	ldr	q0, [x21]
000000000052ebe4	stur	q0, [x29, #-0xb0]
000000000052ebe8	ldr	x8, [x21, #0x10]
000000000052ebec	stur	x8, [x29, #-0xa0]
000000000052ebf0	b	0x52ec00
000000000052ebf4	ldp	x1, x2, [x20, #0x8]
000000000052ebf8	sub	x0, x29, #0xb0
000000000052ebfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000052ec00	mov	x0, x20
000000000052ec04	bl	__ZNK14istreamTracker3eofEv
000000000052ec08	tbnz	w0, #0x0, 0x52ec44
000000000052ec0c	ldr	w8, [x20, #0x20]
000000000052ec10	add	w8, w8, #0x1
000000000052ec14	str	w8, [x20, #0x20]
000000000052ec18	ldr	x0, [x20]
000000000052ec1c	ldrsb	w2, [x20, #0x28]
000000000052ec20	ldrb	w3, [x20, #0x29]
000000000052ec24	mov	x1, x21
000000000052ec28	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000052ec2c	add	x0, x19, #0x258
000000000052ec30	mov	x1, x21
000000000052ec34	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000052ec38	mov	x0, x20
000000000052ec3c	bl	__ZNK14istreamTracker3eofEv
000000000052ec40	tbz	w0, #0x0, 0x52ec4c
000000000052ec44	mov	w19, #0x0
000000000052ec48	b	0x52fa90
000000000052ec4c	cbz	w22, 0x52ec90
000000000052ec50	ldr	w8, [x20, #0x20]
000000000052ec54	add	w8, w8, #0x1
000000000052ec58	str	w8, [x20, #0x20]
000000000052ec5c	ldr	x0, [x20]
000000000052ec60	ldrsb	w2, [x20, #0x28]
000000000052ec64	ldrb	w3, [x20, #0x29]
000000000052ec68	mov	x1, x21
000000000052ec6c	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000052ec70	ldr	w8, [x20, #0x20]
000000000052ec74	add	w8, w8, #0x1
000000000052ec78	str	w8, [x20, #0x20]
000000000052ec7c	ldr	x0, [x20]
000000000052ec80	ldrsb	w2, [x20, #0x28]
000000000052ec84	ldrb	w3, [x20, #0x29]
000000000052ec88	mov	x1, x21
000000000052ec8c	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000052ec90	mov	x0, x20
000000000052ec94	bl	__ZNK14istreamTracker3eofEv
000000000052ec98	cbz	w0, 0x52ece4
000000000052ec9c	ldrsb	w8, [x19, #0x23f]
000000000052eca0	tbnz	w8, #0x1f, 0x52ecac
000000000052eca4	and	x8, x8, #0xff
000000000052eca8	b	0x52ecb0
000000000052ecac	ldr	x8, [x19, #0x230]
000000000052ecb0	cbnz	x8, 0x52ece4
000000000052ecb4	ldurb	w8, [x29, #-0x99]
000000000052ecb8	sxtb	w9, w8
000000000052ecbc	ldur	x10, [x29, #-0xa8]
000000000052ecc0	cmp	w9, #0x0
000000000052ecc4	csel	x8, x10, x8, lt
000000000052ecc8	cbnz	x8, 0x52ece4
000000000052eccc	ldrsb	w8, [x19, #0x26f]
000000000052ecd0	tbnz	w8, #0x1f, 0x52ecdc
000000000052ecd4	and	x8, x8, #0xff
000000000052ecd8	b	0x52ece0
000000000052ecdc	ldr	x8, [x19, #0x260]
000000000052ece0	cbz	x8, 0x52ec44
000000000052ece4	mov	x0, x20
000000000052ece8	bl	__ZNK14istreamTracker3eofEv
000000000052ecec	cbnz	w0, 0x52fab0
000000000052ecf0	mov	x0, x19
000000000052ecf4	mov	x1, x20
000000000052ecf8	bl	__ZN10MDLConnTab12ParseConnTabER14istreamTracker
000000000052ecfc	ldr	w8, [x19, #0x48]
000000000052ed00	cmp	w8, #0x2
000000000052ed04	b.ne	0x52f798
000000000052ed08	add	x9, sp, #0x1b8
000000000052ed0c	add	x8, x9, #0x20
000000000052ed10	str	x8, [sp, #0x18]
000000000052ed14	add	x10, x9, #0x8
000000000052ed18	add	x8, x9, #0x18
000000000052ed1c	stp	x8, x10, [sp, #0x60]
000000000052ed20	add	x24, x9, #0x50
000000000052ed24	sub	x8, x29, #0x90
000000000052ed28	add	x28, x8, #0x8
000000000052ed2c	add	x25, x9, #0x38
000000000052ed30	add	x8, x19, #0x2a0
000000000052ed34	str	x8, [sp, #0x48]
000000000052ed38	adrp	x8, 1142 ; 0x9a4000
000000000052ed3c	ldr	x8, [x8, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000052ed40	ldr	x9, [x8]
000000000052ed44	ldr	x8, [x8, #0x18]
000000000052ed48	stp	x8, x9, [sp, #0x38]
000000000052ed4c	add	x8, sp, #0xa0
000000000052ed50	add	x9, x8, #0x10
000000000052ed54	add	x8, x8, #0x78
000000000052ed58	stp	x8, x9, [sp, #0x28]
000000000052ed5c	add	x9, x19, #0x270
000000000052ed60	add	x8, x19, #0xf8
000000000052ed64	stp	x8, x9, [sp, #0x8]
000000000052ed68	add	x8, x19, #0x70
000000000052ed6c	str	x8, [sp, #0x50]
000000000052ed70	adrp	x8, 1194 ; 0x9d8000
000000000052ed74	add	x8, x8, #0x750
000000000052ed78	add	x8, x8, #0x10
000000000052ed7c	str	x8, [sp, #0x20]
000000000052ed80	adrp	x27, 1142 ; 0x9a4000
000000000052ed84	ldr	x27, [x27, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000052ed88	mov	x0, x20
000000000052ed8c	bl	__ZNK14istreamTracker3eofEv
000000000052ed90	tbnz	w0, #0x0, 0x52fa8c
000000000052ed94	ldr	w8, [x20, #0x20]
000000000052ed98	add	w8, w8, #0x1
000000000052ed9c	str	w8, [x20, #0x20]
000000000052eda0	ldr	x0, [x20]
000000000052eda4	ldrsb	w2, [x20, #0x28]
000000000052eda8	ldrb	w3, [x20, #0x29]
000000000052edac	mov	x1, x21
000000000052edb0	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000052edb4	ldrsb	w8, [x20, #0x1f]
000000000052edb8	tbnz	w8, #0x1f, 0x52edd0
000000000052edbc	ldr	q0, [x21]
000000000052edc0	stur	q0, [x29, #-0xd0]
000000000052edc4	ldr	x8, [x21, #0x10]
000000000052edc8	stur	x8, [x29, #-0xc0]
000000000052edcc	b	0x52eddc
000000000052edd0	ldp	x1, x2, [x20, #0x8]
000000000052edd4	sub	x0, x29, #0xd0
000000000052edd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000052eddc	ldurb	w8, [x29, #-0xb9]
000000000052ede0	sxtb	w9, w8
000000000052ede4	ldur	x10, [x29, #-0xc8]
000000000052ede8	cmp	w9, #0x0
000000000052edec	csel	x8, x10, x8, lt
000000000052edf0	cmp	x8, #0x13
000000000052edf4	b.ls	0x52fa24
000000000052edf8	add	x0, sp, #0x1b8
000000000052edfc	sub	x1, x29, #0xd0
000000000052ee00	add	x4, sp, #0xa0
000000000052ee04	mov	x2, #0x0
; ... (truncated 959 instructions)
```

### `MDLMolFile::MDLMolFile(ccMoleculeOrReaction const*, std::__1::vector<int, std::__1::allocator<int>> const&, bool, bool)`

- **符号原名**：`__ZN10MDLMolFileC2EPK20ccMoleculeOrReactionRKNSt3__16vectorIiNS3_9allocatorIiEEEEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：460 行

```asm
00000000006f1448	sub	sp, sp, #0xf0
00000000006f144c	stp	x28, x27, [sp, #0x90]
00000000006f1450	stp	x26, x25, [sp, #0xa0]
00000000006f1454	stp	x24, x23, [sp, #0xb0]
00000000006f1458	stp	x22, x21, [sp, #0xc0]
00000000006f145c	stp	x20, x19, [sp, #0xd0]
00000000006f1460	stp	x29, x30, [sp, #0xe0]
00000000006f1464	add	x29, sp, #0xe0
00000000006f1468	mov	x22, x4
00000000006f146c	mov	x23, x3
00000000006f1470	mov	x26, x2
00000000006f1474	mov	x24, x1
00000000006f1478	mov	x19, x0
00000000006f147c	mov	w21, #0x1
00000000006f1480	mov	w1, #0x1
00000000006f1484	mov	w2, #0x0
00000000006f1488	mov	w3, #0x0
00000000006f148c	mov	x4, #0x0
00000000006f1490	bl	__ZN10MDLConnTabC2Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
00000000006f1494	adrp	x8, 721 ; 0x9c2000
00000000006f1498	add	x8, x8, #0x2e0
00000000006f149c	add	x8, x8, #0x10
00000000006f14a0	str	x8, [x0]
00000000006f14a4	add	x20, x0, #0x228
00000000006f14a8	add	x8, x0, #0x290
00000000006f14ac	str	xzr, [x0, #0x290]
00000000006f14b0	str	xzr, [x0, #0x2a0]
00000000006f14b4	str	xzr, [x0, #0x298]
00000000006f14b8	movi.2d	v0, #0000000000000000
00000000006f14bc	stp	q0, q0, [x20]
00000000006f14c0	stp	q0, q0, [x20, #0x20]
00000000006f14c4	stp	q0, q0, [x20, #0x40]
00000000006f14c8	str	x8, [x0, #0x288]
00000000006f14cc	str	xzr, [x0, #0x2b0]
00000000006f14d0	str	xzr, [x0, #0x2a8]
00000000006f14d4	strh	w21, [x0, #0x2b8]
00000000006f14d8	stp	xzr, xzr, [sp, #0x68]
00000000006f14dc	str	xzr, [sp, #0x78]
00000000006f14e0	stp	xzr, xzr, [sp, #0x50]
00000000006f14e4	str	xzr, [sp, #0x60]
00000000006f14e8	add	x8, sp, #0x38
00000000006f14ec	add	x8, x8, #0x8
00000000006f14f0	stp	xzr, xzr, [sp, #0x40]
00000000006f14f4	str	x8, [sp, #0x38]
00000000006f14f8	cbz	x24, 0x6f19fc
00000000006f14fc	add	x8, x19, #0x258
00000000006f1500	str	x8, [sp]
00000000006f1504	adrp	x1, 721 ; 0x9c2000
00000000006f1508	add	x1, x1, #0x98
00000000006f150c	adrp	x2, 723 ; 0x9c4000
00000000006f1510	add	x2, x2, #0x78
00000000006f1514	mov	x0, x24
00000000006f1518	mov	x3, #0x0
00000000006f151c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006f1520	cbz	x0, 0x6f17ec
00000000006f1524	mov	x25, x0
00000000006f1528	str	x24, [sp, #0x10]
00000000006f152c	stp	w23, w22, [sp, #0x8]
00000000006f1530	add	x1, sp, #0x38
00000000006f1534	bl	__Z18ccRenderMdlAtomMapRK10ccReactionRNSt3__13mapIPK10ccMoleculeNS2_6vectorIiNS2_9allocatorIiEEEENS2_4lessIS6_EENS8_INS2_4pairIKS6_SA_EEEEEE
00000000006f1538	adrp	x1, 606 ; 0x94f000
00000000006f153c	add	x1, x1, #0x89e ; literal pool for: "CFW_RXN"
00000000006f1540	ldr	x0, [sp]
00000000006f1544	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000006f1548	ldp	x28, x8, [x25, #0xb8]
00000000006f154c	cmp	x28, x8
00000000006f1550	b.eq	0x6f19a8
00000000006f1554	add	x8, sp, #0x68
00000000006f1558	add	x26, x8, #0x10
00000000006f155c	add	x8, sp, #0x50
00000000006f1560	add	x27, x8, #0x10
00000000006f1564	mov	x23, #0x7ffffffffffffffc
00000000006f1568	mov	x21, #0x3fffffffffffffff
00000000006f156c	mov	w22, #0x2
00000000006f1570	ldp	x8, x9, [sp, #0x70]
00000000006f1574	cmp	x8, x9
00000000006f1578	b.eq	0x6f158c
00000000006f157c	ldr	x9, [x28]
00000000006f1580	str	x9, [x8], #0x8
00000000006f1584	str	x8, [sp, #0x70]
00000000006f1588	b	0x6f161c
00000000006f158c	ldr	x9, [sp, #0x68]
00000000006f1590	sub	x8, x8, x9
00000000006f1594	asr	x24, x8, #3
00000000006f1598	add	x9, x24, #0x1
00000000006f159c	lsr	x10, x9, #61
00000000006f15a0	cbnz	x10, 0x6f1a4c
00000000006f15a4	asr	x10, x8, #2
00000000006f15a8	cmp	x10, x9
00000000006f15ac	csel	x9, x10, x9, hi
00000000006f15b0	mov	x10, #0x7ffffffffffffff8
00000000006f15b4	cmp	x8, x10
00000000006f15b8	mov	x8, #0x1fffffffffffffff
00000000006f15bc	csel	x1, x9, x8, lo
00000000006f15c0	cbz	x1, 0x6f15d0
00000000006f15c4	mov	x0, x26
00000000006f15c8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000006f15cc	b	0x6f15d4
00000000006f15d0	mov	x0, #0x0
00000000006f15d4	add	x9, x0, x24, lsl #3
00000000006f15d8	ldr	x8, [x28]
00000000006f15dc	mov	x10, x9
00000000006f15e0	str	x8, [x10], #0x8
00000000006f15e4	ldp	x11, x8, [sp, #0x68]
00000000006f15e8	cmp	x8, x11
00000000006f15ec	b.eq	0x6f1604
00000000006f15f0	ldr	x12, [x8, #-0x8]!
00000000006f15f4	str	x12, [x9, #-0x8]!
00000000006f15f8	cmp	x8, x11
00000000006f15fc	b.ne	0x6f15f0
00000000006f1600	ldr	x8, [sp, #0x68]
00000000006f1604	add	x11, x0, x1, lsl #3
00000000006f1608	stp	x9, x10, [sp, #0x68]
00000000006f160c	str	x11, [sp, #0x78]
00000000006f1610	cbz	x8, 0x6f161c
00000000006f1614	mov	x0, x8
00000000006f1618	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f161c	ldr	x1, [x28]
00000000006f1620	mov	x0, x25
00000000006f1624	bl	__ZNK10ccReaction10IsReactantEPK10ccMolecule
00000000006f1628	cbz	w0, 0x6f1650
00000000006f162c	ldr	x1, [x28]
00000000006f1630	mov	x0, x25
00000000006f1634	bl	__ZNK10ccReaction9IsProductEPK10ccMolecule
00000000006f1638	ldp	x9, x8, [sp, #0x58]
00000000006f163c	cmp	x9, x8
00000000006f1640	cbz	w0, 0x6f16ac
00000000006f1644	b.hs	0x6f16c0
00000000006f1648	mov	w8, #0x3
00000000006f164c	b	0x6f16b4
00000000006f1650	ldp	x9, x8, [sp, #0x58]
00000000006f1654	cmp	x9, x8
00000000006f1658	b.hs	0x6f1664
00000000006f165c	str	w22, [x9], #0x4
00000000006f1660	b	0x6f16b8
00000000006f1664	ldr	x0, [sp, #0x50]
00000000006f1668	sub	x10, x9, x0
00000000006f166c	asr	x24, x10, #2
00000000006f1670	add	x10, x24, #0x1
00000000006f1674	lsr	x11, x10, #62
00000000006f1678	cbnz	x11, 0x6f1a58
00000000006f167c	sub	x8, x8, x0
00000000006f1680	asr	x11, x8, #1
00000000006f1684	cmp	x11, x10
00000000006f1688	csel	x10, x11, x10, hi
00000000006f168c	cmp	x8, x23
00000000006f1690	csel	x1, x10, x21, lo
00000000006f1694	cbz	x1, 0x6f1750
00000000006f1698	mov	x0, x27
00000000006f169c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI19MDLRxnComponentTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000006f16a0	mov	x8, x0
00000000006f16a4	ldp	x0, x9, [sp, #0x50]
00000000006f16a8	b	0x6f1754
00000000006f16ac	b.hs	0x6f1708
00000000006f16b0	mov	w8, #0x1
00000000006f16b4	str	w8, [x9], #0x4
00000000006f16b8	str	x9, [sp, #0x58]
00000000006f16bc	b	0x6f17d8
00000000006f16c0	ldr	x0, [sp, #0x50]
00000000006f16c4	sub	x10, x9, x0
00000000006f16c8	asr	x24, x10, #2
00000000006f16cc	add	x10, x24, #0x1
00000000006f16d0	lsr	x11, x10, #62
00000000006f16d4	cbnz	x11, 0x6f1a70
00000000006f16d8	sub	x8, x8, x0
00000000006f16dc	asr	x11, x8, #1
00000000006f16e0	cmp	x11, x10
00000000006f16e4	csel	x10, x11, x10, hi
00000000006f16e8	cmp	x8, x23
00000000006f16ec	csel	x1, x10, x21, lo
00000000006f16f0	cbz	x1, 0x6f1774
00000000006f16f4	mov	x0, x27
00000000006f16f8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI19MDLRxnComponentTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000006f16fc	mov	x8, x0
00000000006f1700	ldp	x0, x9, [sp, #0x50]
00000000006f1704	b	0x6f1778
00000000006f1708	ldr	x0, [sp, #0x50]
00000000006f170c	sub	x10, x9, x0
00000000006f1710	asr	x24, x10, #2
00000000006f1714	add	x10, x24, #0x1
00000000006f1718	lsr	x11, x10, #62
00000000006f171c	cbnz	x11, 0x6f1a64
00000000006f1720	sub	x8, x8, x0
00000000006f1724	asr	x11, x8, #1
00000000006f1728	cmp	x11, x10
00000000006f172c	csel	x10, x11, x10, hi
00000000006f1730	cmp	x8, x23
00000000006f1734	csel	x1, x10, x21, lo
00000000006f1738	cbz	x1, 0x6f179c
00000000006f173c	mov	x0, x27
00000000006f1740	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI19MDLRxnComponentTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000006f1744	mov	x8, x0
00000000006f1748	ldp	x0, x9, [sp, #0x50]
00000000006f174c	b	0x6f17a0
00000000006f1750	mov	x8, #0x0
00000000006f1754	add	x10, x8, x24, lsl #2
00000000006f1758	mov	x11, x10
00000000006f175c	str	w22, [x11], #0x4
00000000006f1760	cmp	x9, x0
00000000006f1764	b.eq	0x6f17c4
00000000006f1768	ldr	w12, [x9, #-0x4]!
00000000006f176c	str	w12, [x10, #-0x4]!
00000000006f1770	b	0x6f1760
00000000006f1774	mov	x8, #0x0
00000000006f1778	add	x10, x8, x24, lsl #2
00000000006f177c	mov	x11, x10
00000000006f1780	mov	w12, #0x3
00000000006f1784	str	w12, [x11], #0x4
00000000006f1788	cmp	x9, x0
00000000006f178c	b.eq	0x6f17c4
00000000006f1790	ldr	w12, [x9, #-0x4]!
00000000006f1794	str	w12, [x10, #-0x4]!
00000000006f1798	b	0x6f1788
00000000006f179c	mov	x8, #0x0
00000000006f17a0	add	x10, x8, x24, lsl #2
00000000006f17a4	mov	x11, x10
00000000006f17a8	mov	w12, #0x1
00000000006f17ac	str	w12, [x11], #0x4
00000000006f17b0	cmp	x9, x0
00000000006f17b4	b.eq	0x6f17c4
00000000006f17b8	ldr	w12, [x9, #-0x4]!
00000000006f17bc	str	w12, [x10, #-0x4]!
00000000006f17c0	b	0x6f17b0
00000000006f17c4	add	x8, x8, x1, lsl #2
00000000006f17c8	stp	x10, x11, [sp, #0x50]
00000000006f17cc	str	x8, [sp, #0x60]
00000000006f17d0	cbz	x0, 0x6f17d8
00000000006f17d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f17d8	add	x28, x28, #0x8
00000000006f17dc	ldr	x8, [x25, #0xc0]
00000000006f17e0	cmp	x28, x8
00000000006f17e4	b.ne	0x6f1570
00000000006f17e8	b	0x6f19a8
00000000006f17ec	adrp	x1, 721 ; 0x9c2000
00000000006f17f0	add	x1, x1, #0x98
00000000006f17f4	adrp	x2, 740 ; 0x9d5000
00000000006f17f8	add	x2, x2, #0xc68
00000000006f17fc	mov	x0, x24
00000000006f1800	mov	x3, #0x0
00000000006f1804	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006f1808	str	x0, [sp, #0x30]
00000000006f180c	cbz	x0, 0x6f19fc
00000000006f1810	add	x8, sp, #0x30
00000000006f1814	stur	x8, [x29, #-0x58]
00000000006f1818	adrp	x2, 691 ; 0x9a4000
00000000006f181c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006f1820	add	x0, sp, #0x38
00000000006f1824	add	x1, sp, #0x30
00000000006f1828	sub	x3, x29, #0x58
00000000006f182c	sub	x4, x29, #0x60
; ... (truncated 210 instructions)
```

### `MDLMolFile::MDLMolFile(CDXObject const*, MDLWriteESCMode)`

- **符号原名**：`__ZN10MDLMolFileC2EPK9CDXObject15MDLWriteESCMode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：416 行

```asm
000000000017c3f8	stp	x28, x27, [sp, #-0x60]!
000000000017c3fc	stp	x26, x25, [sp, #0x10]
000000000017c400	stp	x24, x23, [sp, #0x20]
000000000017c404	stp	x22, x21, [sp, #0x30]
000000000017c408	stp	x20, x19, [sp, #0x40]
000000000017c40c	stp	x29, x30, [sp, #0x50]
000000000017c410	add	x29, sp, #0x50
000000000017c414	sub	sp, sp, #0x300
000000000017c418	mov	x3, x2
000000000017c41c	mov	x26, x1
000000000017c420	mov	x19, x0
000000000017c424	mov	w20, #0x1
000000000017c428	mov	w1, #0x1
000000000017c42c	mov	w2, #0x0
000000000017c430	mov	x4, #0x0
000000000017c434	bl	__ZN10MDLConnTabC2Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
000000000017c438	adrp	x8, 2118 ; 0x9c2000
000000000017c43c	add	x8, x8, #0x2f0
000000000017c440	str	x8, [x0]
000000000017c444	add	x9, x0, #0x228
000000000017c448	str	xzr, [x0, #0x290]
000000000017c44c	add	x21, x0, #0x270
000000000017c450	add	x8, x0, #0x290
000000000017c454	str	xzr, [x0, #0x2a0]
000000000017c458	str	xzr, [x0, #0x298]
000000000017c45c	movi.2d	v0, #0000000000000000
000000000017c460	stp	q0, q0, [x9]
000000000017c464	stp	q0, q0, [x9, #0x20]
000000000017c468	stp	q0, q0, [x9, #0x40]
000000000017c46c	str	x9, [sp, #0x10]
000000000017c470	str	x8, [x0, #0x288]
000000000017c474	str	xzr, [x0, #0x2b0]
000000000017c478	str	xzr, [x0, #0x2a8]
000000000017c47c	strh	w20, [x0, #0x2b8]
000000000017c480	mov	x0, x26
000000000017c484	mov	w1, #0x8001
000000000017c488	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
000000000017c48c	cmp	x0, x1
000000000017c490	b.eq	0x17c910
000000000017c494	ldr	x0, [x0, #0x28]
000000000017c498	cbz	x0, 0x17c910
000000000017c49c	adrp	x1, 2137 ; 0x9d5000
000000000017c4a0	add	x1, x1, #0x3e0
000000000017c4a4	adrp	x2, 2118 ; 0x9c2000
000000000017c4a8	add	x2, x2, #0x218
000000000017c4ac	mov	x3, #0x0
000000000017c4b0	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017c4b4	cbz	x0, 0x17c910
000000000017c4b8	mov	x23, x0
000000000017c4bc	cbz	x26, 0x17c4f8
000000000017c4c0	adrp	x1, 2137 ; 0x9d5000
000000000017c4c4	add	x1, x1, #0x3e0
000000000017c4c8	adrp	x2, 2130 ; 0x9ce000
000000000017c4cc	add	x2, x2, #0x9f0
000000000017c4d0	mov	x0, x26
000000000017c4d4	mov	x3, #0x0
000000000017c4d8	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017c4dc	mov	x24, x0
000000000017c4e0	cbz	x0, 0x17c4fc
000000000017c4e4	ldrb	w8, [x24, #0x22b]
000000000017c4e8	tbnz	w8, #0x1, 0x17c50c
000000000017c4ec	str	wzr, [sp, #0xc]
000000000017c4f0	mov	w25, #0x0
000000000017c4f4	b	0x17c51c
000000000017c4f8	mov	x24, #0x0
000000000017c4fc	mov	w25, #0x0
000000000017c500	mov	w8, #0x1
000000000017c504	str	w8, [sp, #0xc]
000000000017c508	b	0x17c51c
000000000017c50c	str	wzr, [sp, #0xc]
000000000017c510	ldrb	w8, [x24, #0xfe]
000000000017c514	cmp	w8, #0x0
000000000017c518	cset	w25, eq
000000000017c51c	sub	x0, x29, #0x88
000000000017c520	mov	x1, x23
000000000017c524	mov	w2, #0x8003
000000000017c528	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
000000000017c52c	sub	x8, x29, #0xa0
000000000017c530	stp	xzr, xzr, [x29, #-0x98]
000000000017c534	add	x8, x8, #0x8
000000000017c538	stp	xzr, x8, [x29, #-0xa8]
000000000017c53c	sub	x8, x29, #0xb8
000000000017c540	add	x8, x8, #0x8
000000000017c544	stp	x8, xzr, [x29, #-0xb8]
000000000017c548	sub	x8, x29, #0xd0
000000000017c54c	add	x8, x8, #0x8
000000000017c550	stp	xzr, xzr, [x29, #-0xc8]
000000000017c554	stur	x8, [x29, #-0xd0]
000000000017c558	adrp	x20, 2137 ; 0x9d5000
000000000017c55c	add	x20, x20, #0x3e0
000000000017c560	adrp	x22, 2137 ; 0x9d5000
000000000017c564	add	x22, x22, #0x1e0
000000000017c568	sub	x0, x29, #0x88
000000000017c56c	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
000000000017c570	cbz	x0, 0x17c5ac
000000000017c574	mov	x1, x20
000000000017c578	mov	x2, x22
000000000017c57c	mov	x3, #0x0
000000000017c580	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017c584	mov	x1, x0
000000000017c588	sub	x2, x29, #0xa0
000000000017c58c	sub	x3, x29, #0xd0
000000000017c590	sub	x4, x29, #0xb8
000000000017c594	mov	x0, x19
000000000017c598	mov	x5, x21
000000000017c59c	mov	x6, #0x0
000000000017c5a0	mov	x7, x25
000000000017c5a4	bl	__ZN10MDLConnTab12ReadFragmentEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IiNS3_3setIiS6_NS7_IiEEEES6_NS7_INS8_IS9_SG_EEEEEESD_PNS3_6vectorI16MDLConnTabRGroupNS7_ISM_EEEEPK7CDXNodeb
000000000017c5a8	b	0x17c568
000000000017c5ac	sub	x2, x29, #0xa0
000000000017c5b0	sub	x3, x29, #0xd0
000000000017c5b4	sub	x4, x29, #0xb8
000000000017c5b8	mov	x0, x19
000000000017c5bc	mov	x1, x23
000000000017c5c0	mov	x5, x21
000000000017c5c4	mov	x6, #0x0
000000000017c5c8	mov	x7, x25
000000000017c5cc	bl	__ZN10MDLConnTab12ReadFragmentEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IiNS3_3setIiS6_NS7_IiEEEES6_NS7_INS8_IS9_SG_EEEEEESD_PNS3_6vectorI16MDLConnTabRGroupNS7_ISM_EEEEPK7CDXNodeb
000000000017c5d0	mov	x0, x23
000000000017c5d4	mov	w1, #0x8020
000000000017c5d8	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
000000000017c5dc	mov	x27, x1
000000000017c5e0	stp	x23, x0, [sp, #0x28]
000000000017c5e4	stp	x0, x1, [x29, #-0xe0]
000000000017c5e8	add	x0, sp, #0x240
000000000017c5ec	mov	x1, x23
000000000017c5f0	mov	w2, #0x8006
000000000017c5f4	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
000000000017c5f8	add	x8, x19, #0x110
000000000017c5fc	str	x8, [sp, #0x18]
000000000017c600	adrp	x23, 2137 ; 0x9d5000
000000000017c604	add	x23, x23, #0x3e0
000000000017c608	mov	w8, #0x1
000000000017c60c	str	w8, [sp, #0x24]
000000000017c610	adrp	x20, 2137 ; 0x9d5000
000000000017c614	add	x20, x20, #0x1e0
000000000017c618	str	x26, [sp, #0x38]
000000000017c61c	add	x0, sp, #0x240
000000000017c620	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
000000000017c624	mov	x28, x0
000000000017c628	cbz	x0, 0x17c7b4
000000000017c62c	mov	x22, x24
000000000017c630	add	x0, sp, #0x210
000000000017c634	mov	x1, x28
000000000017c638	mov	w2, #0x8003
000000000017c63c	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
000000000017c640	mov	w24, #0x0
000000000017c644	add	x0, sp, #0x210
000000000017c648	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
000000000017c64c	cbz	x0, 0x17c68c
000000000017c650	mov	x1, x23
000000000017c654	mov	x2, x20
000000000017c658	mov	x3, #0x0
000000000017c65c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017c660	mov	x1, x0
000000000017c664	sub	w24, w24, #0x1
000000000017c668	sub	x2, x29, #0xa0
000000000017c66c	sub	x3, x29, #0xd0
000000000017c670	sub	x4, x29, #0xb8
000000000017c674	mov	x0, x19
000000000017c678	mov	x5, x21
000000000017c67c	mov	x6, #0x0
000000000017c680	mov	x7, x25
000000000017c684	bl	__ZN10MDLConnTab12ReadFragmentEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IiNS3_3setIiS6_NS7_IiEEEES6_NS7_INS8_IS9_SG_EEEEEESD_PNS3_6vectorI16MDLConnTabRGroupNS7_ISM_EEEEPK7CDXNodeb
000000000017c688	b	0x17c644
000000000017c68c	cbnz	w24, 0x17c798
000000000017c690	mov	x0, x28
000000000017c694	mov	x1, x23
000000000017c698	adrp	x2, 2121 ; 0x9c5000
000000000017c69c	add	x2, x2, #0xd90
000000000017c6a0	mov	x3, #0x0
000000000017c6a4	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017c6a8	mov	x28, x0
000000000017c6ac	ldr	x8, [sp, #0x30]
000000000017c6b0	cmp	x8, x27
000000000017c6b4	b.eq	0x17c724
000000000017c6b8	ldr	w24, [x28, #0x8]
000000000017c6bc	ldr	x26, [sp, #0x30]
000000000017c6c0	ldr	x0, [x26, #0x28]
000000000017c6c4	cbz	x0, 0x17c6ec
000000000017c6c8	mov	x1, x23
000000000017c6cc	adrp	x2, 2136 ; 0x9d4000
000000000017c6d0	add	x2, x2, #0xef0
000000000017c6d4	mov	x3, #0x0
000000000017c6d8	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017c6dc	cbz	x0, 0x17c6ec
000000000017c6e0	ldr	w8, [x0, #0x4c]
000000000017c6e4	cmp	w24, w8
000000000017c6e8	b.eq	0x17c798
000000000017c6ec	ldr	x9, [x26, #0x8]
000000000017c6f0	cbz	x9, 0x17c704
000000000017c6f4	mov	x8, x9
000000000017c6f8	ldr	x9, [x9]
000000000017c6fc	cbnz	x9, 0x17c6f4
000000000017c700	b	0x17c718
000000000017c704	ldr	x8, [x26, #0x10]
000000000017c708	ldr	x9, [x8]
000000000017c70c	cmp	x9, x26
000000000017c710	mov	x26, x8
000000000017c714	b.ne	0x17c704
000000000017c718	mov	x26, x8
000000000017c71c	cmp	x8, x27
000000000017c720	b.ne	0x17c6c0
000000000017c724	ldp	x26, x24, [x19, #0x110]
000000000017c728	add	x0, sp, #0x40
000000000017c72c	adrp	x1, 1951 ; 0x91b000
000000000017c730	add	x1, x1, #0x7f1 ; literal pool for: "SUP"
000000000017c734	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017c738	sub	x8, x24, x26
000000000017c73c	lsr	x8, x8, #3
000000000017c740	mov	w9, #0xb587
000000000017c744	movk	w9, #0x586f, lsl #16
000000000017c748	ldr	w10, [sp, #0x24]
000000000017c74c	madd	w1, w8, w9, w10
000000000017c750	add	x0, sp, #0x58
000000000017c754	add	x2, sp, #0x40
000000000017c758	bl	__ZN16MDLConnTabSGroupC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000017c75c	ldrsb	w8, [sp, #0x57]
000000000017c760	tbz	w8, #0x1f, 0x17c76c
000000000017c764	ldr	x0, [sp, #0x40]
000000000017c768	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017c76c	add	x2, sp, #0x58
000000000017c770	mov	x0, x19
000000000017c774	ldr	x1, [sp, #0x28]
000000000017c778	mov	x3, #0x0
000000000017c77c	mov	x4, x28
000000000017c780	bl	__ZN10MDLConnTab14ReadDataSGroupERK9CDXObjectR16MDLConnTabSGroupPK19CDXChemicalPropertyRK7CDXText
000000000017c784	add	x1, sp, #0x58
000000000017c788	ldr	x0, [sp, #0x18]
000000000017c78c	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000017c790	add	x0, sp, #0x58
000000000017c794	bl	__ZN16MDLConnTabSGroupD2Ev
000000000017c798	ldr	x0, [sp, #0x220]
000000000017c79c	cbz	x0, 0x17c7a8
000000000017c7a0	str	x0, [sp, #0x228]
000000000017c7a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017c7a8	ldr	x26, [sp, #0x38]
000000000017c7ac	mov	x24, x22
000000000017c7b0	b	0x17c61c
000000000017c7b4	sub	x2, x29, #0xb8
000000000017c7b8	mov	x0, x19
000000000017c7bc	ldr	x20, [sp, #0x28]
000000000017c7c0	mov	x1, x20
000000000017c7c4	mov	x3, x25
000000000017c7c8	bl	__ZN10MDLMolFile13ReadAltGroupsEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEEb
000000000017c7cc	sub	x1, x29, #0xa0
000000000017c7d0	sub	x2, x29, #0xd0
000000000017c7d4	mov	x0, x19
000000000017c7d8	bl	__ZN10MDLConnTab28ReconnectBondsBetweenSGroupsERNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEERNS1_IiNS0_3setIiS3_NS4_IiEEEES3_NS4_INS5_IS6_SD_EEEEEE
000000000017c7dc	sub	x2, x29, #0xa0
; ... (truncated 166 instructions)
```

### `MDLMolFile::Rescale(CDXObject const*)`

- **符号原名**：`__ZN10MDLMolFile7RescaleEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：239 行

```asm
000000000017b55c	sub	sp, sp, #0xb0
000000000017b560	stp	d9, d8, [sp, #0x60]
000000000017b564	stp	x24, x23, [sp, #0x70]
000000000017b568	stp	x22, x21, [sp, #0x80]
000000000017b56c	stp	x20, x19, [sp, #0x90]
000000000017b570	stp	x29, x30, [sp, #0xa0]
000000000017b574	add	x29, sp, #0xa0
000000000017b578	mov	x20, x1
000000000017b57c	mov	x19, x0
000000000017b580	strb	wzr, [x0, #0x2b9]
000000000017b584	stp	xzr, xzr, [sp, #0x48]
000000000017b588	str	xzr, [sp, #0x58]
000000000017b58c	ldp	x1, x2, [x0, #0x98]
000000000017b590	sub	x8, x2, x1
000000000017b594	asr	x8, x8, #3
000000000017b598	mov	x9, #0x1bad
000000000017b59c	movk	x9, #0x914c, lsl #16
000000000017b5a0	movk	x9, #0xbacf, lsl #32
000000000017b5a4	movk	x9, #0x14c1, lsl #48
000000000017b5a8	mul	x3, x8, x9
000000000017b5ac	add	x0, sp, #0x48
000000000017b5b0	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000017b5b4	ldr	x22, [x19, #0x270]
000000000017b5b8	ldr	x9, [x19, #0x278]
000000000017b5bc	cmp	x22, x9
000000000017b5c0	b.eq	0x17b610
000000000017b5c4	ldp	x23, x8, [x22, #0x8]
000000000017b5c8	cmp	x23, x8
000000000017b5cc	b.eq	0x17b608
000000000017b5d0	ldp	x21, x24, [x23, #0x98]
000000000017b5d4	cmp	x21, x24
000000000017b5d8	b.eq	0x17b5f8
000000000017b5dc	add	x0, sp, #0x48
000000000017b5e0	mov	x1, x21
000000000017b5e4	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000017b5e8	add	x21, x21, #0x128
000000000017b5ec	cmp	x21, x24
000000000017b5f0	b.ne	0x17b5dc
000000000017b5f4	ldr	x8, [x22, #0x10]
000000000017b5f8	add	x23, x23, #0x228
000000000017b5fc	cmp	x23, x8
000000000017b600	b.ne	0x17b5d0
000000000017b604	ldr	x9, [x19, #0x278]
000000000017b608	add	x22, x22, #0x20
000000000017b60c	b	0x17b5bc
000000000017b610	movi	d8, #0000000000000000
000000000017b614	cbz	x20, 0x17b654
000000000017b618	adrp	x1, 2138 ; 0x9d5000
000000000017b61c	add	x1, x1, #0x3e0
000000000017b620	adrp	x2, 2131 ; 0x9ce000
000000000017b624	add	x2, x2, #0x9f0
000000000017b628	mov	x0, x20
000000000017b62c	mov	x3, #0x0
000000000017b630	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017b634	cbz	x0, 0x17b654
000000000017b638	ldrb	w8, [x0, #0x229]
000000000017b63c	tbz	w8, #0x5, 0x17b654
000000000017b640	ldr	w8, [x0, #0x128]
000000000017b644	scvtf	d0, w8
000000000017b648	mov	x8, #0x3ef0000000000000
000000000017b64c	fmov	d1, x8
000000000017b650	fmul	d8, d0, d1
000000000017b654	mov	x0, sp
000000000017b658	add	x1, sp, #0x48
000000000017b65c	fmov	d0, #1.00000000
000000000017b660	mov	w2, #0x1
000000000017b664	mov	w3, #-0x1
000000000017b668	mov	w4, #-0x1
000000000017b66c	mov	w5, #0x1
000000000017b670	bl	__ZN11RangeFinderI14MDLConnTabAtomEC2ERKNSt3__16vectorIS0_NS2_9allocatorIS0_EEEEdiiib
000000000017b674	ldr	x10, [x19, #0x98]
000000000017b678	ldrb	w8, [x19, #0x2b9]
000000000017b67c	cbz	w8, 0x17b810
000000000017b680	ldr	x9, [x19, #0x110]
000000000017b684	ldr	x8, [x19, #0x270]
000000000017b688	adrp	x11, 2016 ; 0x95b000
000000000017b68c	ldr	d0, [x11, #0xbe8]
000000000017b690	fdiv	d0, d0, d8
000000000017b694	fcmp	d8, #0.0
000000000017b698	fmov	d1, #1.00000000
000000000017b69c	fcsel	d0, d1, d0, eq
000000000017b6a0	ldur	q1, [sp, #0x18]
000000000017b6a4	ldr	q2, [sp]
000000000017b6a8	fadd.2d	v1, v1, v2
000000000017b6ac	fmov.2d	v2, #0.50000000
000000000017b6b0	fmul.2d	v1, v1, v2
000000000017b6b4	ldr	d2, [sp, #0x28]
000000000017b6b8	ldr	d3, [sp, #0x10]
000000000017b6bc	fadd	d2, d2, d3
000000000017b6c0	fmov	d3, #0.50000000
000000000017b6c4	fmul	d2, d2, d3
000000000017b6c8	ldr	x11, [x19, #0xa0]
000000000017b6cc	cmp	x10, x11
000000000017b6d0	b.eq	0x17b6fc
000000000017b6d4	ldur	q3, [x10, #0x8]
000000000017b6d8	fsub.2d	v3, v3, v1
000000000017b6dc	fmul.2d	v3, v3, v0[0]
000000000017b6e0	stur	q3, [x10, #0x8]
000000000017b6e4	ldr	d3, [x10, #0x18]
000000000017b6e8	fsub	d3, d3, d2
000000000017b6ec	fmul	d3, d0, d3
000000000017b6f0	str	d3, [x10, #0x18]
000000000017b6f4	add	x10, x10, #0x128
000000000017b6f8	b	0x17b6cc
000000000017b6fc	ldr	x10, [x19, #0x118]
000000000017b700	cmp	x9, x10
000000000017b704	b.eq	0x17b788
000000000017b708	ldp	x11, x12, [x9, #0xa8]
000000000017b70c	cmp	x11, x12
000000000017b710	b.eq	0x17b734
000000000017b714	ldur	q3, [x11, #0x8]
000000000017b718	fmul.2d	v3, v3, v0[0]
000000000017b71c	stur	q3, [x11, #0x8]
000000000017b720	ldr	d3, [x11, #0x18]
000000000017b724	fmul	d3, d0, d3
000000000017b728	str	d3, [x11, #0x18]
000000000017b72c	add	x11, x11, #0x20
000000000017b730	b	0x17b70c
000000000017b734	ldp	x11, x12, [x9, #0x90]
000000000017b738	cmp	x11, x12
000000000017b73c	b.eq	0x17b754
000000000017b740	ldr	q3, [x11]
000000000017b744	fsub.2d	v3, v3, v1
000000000017b748	fmul.2d	v3, v3, v0[0]
000000000017b74c	str	q3, [x11], #0x10
000000000017b750	b	0x17b738
000000000017b754	ldr	d3, [x9, #0x128]
000000000017b758	fcmp	d3, #0.0
000000000017b75c	b.eq	0x17b780
000000000017b760	ldr	d4, [x9, #0x130]
000000000017b764	fcmp	d4, #0.0
000000000017b768	b.eq	0x17b780
000000000017b76c	add	x11, x9, #0x128
000000000017b770	mov.d	v3[1], v4[0]
000000000017b774	fsub.2d	v3, v3, v1
000000000017b778	fmul.2d	v3, v3, v0[0]
000000000017b77c	str	q3, [x11]
000000000017b780	add	x9, x9, #0x1b8
000000000017b784	b	0x17b700
000000000017b788	ldr	x9, [x19, #0x278]
000000000017b78c	cmp	x8, x9
000000000017b790	b.eq	0x17b7e4
000000000017b794	ldp	x10, x11, [x8, #0x8]
000000000017b798	cmp	x10, x11
000000000017b79c	b.eq	0x17b7dc
000000000017b7a0	ldp	x12, x13, [x10, #0x98]
000000000017b7a4	cmp	x12, x13
000000000017b7a8	b.eq	0x17b7d4
000000000017b7ac	ldur	q3, [x12, #0x8]
000000000017b7b0	fsub.2d	v3, v3, v1
000000000017b7b4	fmul.2d	v3, v3, v0[0]
000000000017b7b8	stur	q3, [x12, #0x8]
000000000017b7bc	ldr	d3, [x12, #0x18]
000000000017b7c0	fsub	d3, d3, d2
000000000017b7c4	fmul	d3, d0, d3
000000000017b7c8	str	d3, [x12, #0x18]
000000000017b7cc	add	x12, x12, #0x128
000000000017b7d0	b	0x17b7a4
000000000017b7d4	add	x10, x10, #0x228
000000000017b7d8	b	0x17b798
000000000017b7dc	add	x8, x8, #0x20
000000000017b7e0	b	0x17b78c
000000000017b7e4	add	x8, sp, #0x48
000000000017b7e8	str	x8, [sp]
000000000017b7ec	mov	x0, sp
000000000017b7f0	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000017b7f4	ldp	x29, x30, [sp, #0xa0]
000000000017b7f8	ldp	x20, x19, [sp, #0x90]
000000000017b7fc	ldp	x22, x21, [sp, #0x80]
000000000017b800	ldp	x24, x23, [sp, #0x70]
000000000017b804	ldp	d9, d8, [sp, #0x60]
000000000017b808	add	sp, sp, #0xb0
000000000017b80c	ret
000000000017b810	ldr	x8, [x19, #0xa0]
000000000017b814	cmp	x10, x8
000000000017b818	b.eq	0x17b838
000000000017b81c	mov	x9, x10
000000000017b820	ldr	d0, [x9, #0x18]
000000000017b824	fcmp	d0, #0.0
000000000017b828	b.ne	0x17b8e0
000000000017b82c	add	x9, x9, #0x128
000000000017b830	cmp	x9, x8
000000000017b834	b.ne	0x17b820
000000000017b838	ldp	x9, x8, [x19, #0x110]
000000000017b83c	cmp	x9, x8
000000000017b840	b.eq	0x17b874
000000000017b844	mov	x11, x9
000000000017b848	ldp	x12, x13, [x11, #0xa8]
000000000017b84c	cmp	x12, x13
000000000017b850	b.eq	0x17b868
000000000017b854	ldr	d0, [x12, #0x18]
000000000017b858	fcmp	d0, #0.0
000000000017b85c	b.ne	0x17b8d4
000000000017b860	add	x12, x12, #0x20
000000000017b864	b	0x17b84c
000000000017b868	add	x11, x11, #0x1b8
000000000017b86c	cmp	x11, x8
000000000017b870	b.ne	0x17b848
000000000017b874	ldr	x8, [x19, #0x270]
000000000017b878	ldr	x11, [x19, #0x278]
000000000017b87c	adrp	x12, 2018 ; 0x95d000
000000000017b880	ldr	d0, [x12, #0x538]
000000000017b884	cmp	x8, x11
000000000017b888	b.eq	0x17b690
000000000017b88c	mov	x12, x8
000000000017b890	ldp	x13, x14, [x12, #0x8]
000000000017b894	cmp	x13, x14
000000000017b898	b.eq	0x17b8c4
000000000017b89c	ldp	x15, x16, [x13, #0x98]
000000000017b8a0	cmp	x15, x16
000000000017b8a4	b.eq	0x17b8bc
000000000017b8a8	ldr	d1, [x15, #0x18]
000000000017b8ac	fcmp	d1, #0.0
000000000017b8b0	b.ne	0x17b8ec
000000000017b8b4	add	x15, x15, #0x128
000000000017b8b8	b	0x17b8a0
000000000017b8bc	add	x13, x13, #0x228
000000000017b8c0	b	0x17b894
000000000017b8c4	add	x12, x12, #0x20
000000000017b8c8	cmp	x12, x11
000000000017b8cc	b.ne	0x17b890
000000000017b8d0	b	0x17b690
000000000017b8d4	mov	w8, #0x1
000000000017b8d8	strb	w8, [x19, #0x2b9]
000000000017b8dc	b	0x17b684
000000000017b8e0	mov	w8, #0x1
000000000017b8e4	strb	w8, [x19, #0x2b9]
000000000017b8e8	b	0x17b680
000000000017b8ec	mov	w11, #0x1
000000000017b8f0	strb	w11, [x19, #0x2b9]
000000000017b8f4	b	0x17b688
000000000017b8f8	b	0x17b8fc
000000000017b8fc	mov	x19, x0
000000000017b900	add	x8, sp, #0x48
000000000017b904	str	x8, [sp]
000000000017b908	mov	x0, sp
000000000017b90c	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000017b910	mov	x0, x19
000000000017b914	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFile::ReadAltGroups(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, bool)`

- **符号原名**：`__ZN10MDLMolFile13ReadAltGroupsEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：195 行

```asm
000000000017bf5c	sub	sp, sp, #0xe0
000000000017bf60	stp	x28, x27, [sp, #0x80]
000000000017bf64	stp	x26, x25, [sp, #0x90]
000000000017bf68	stp	x24, x23, [sp, #0xa0]
000000000017bf6c	stp	x22, x21, [sp, #0xb0]
000000000017bf70	stp	x20, x19, [sp, #0xc0]
000000000017bf74	stp	x29, x30, [sp, #0xd0]
000000000017bf78	add	x29, sp, #0xd0
000000000017bf7c	mov	x22, x3
000000000017bf80	mov	x19, x2
000000000017bf84	mov	x20, x0
000000000017bf88	add	x0, sp, #0x40
000000000017bf8c	str	x1, [sp]
000000000017bf90	mov	w2, #0x800a
000000000017bf94	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
000000000017bf98	add	x25, x19, #0x8
000000000017bf9c	add	x23, x20, #0x270
000000000017bfa0	add	x8, sp, #0x10
000000000017bfa4	add	x24, x8, #0x8
000000000017bfa8	adrp	x26, 2089 ; 0x9a4000
000000000017bfac	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017bfb0	add	x0, sp, #0x40
000000000017bfb4	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
000000000017bfb8	mov	x27, x0
000000000017bfbc	cbz	x0, 0x17c110
000000000017bfc0	mov	x0, x27
000000000017bfc4	adrp	x1, 2138 ; 0x9d5000
000000000017bfc8	add	x1, x1, #0x3e0
000000000017bfcc	adrp	x2, 2131 ; 0x9ce000
000000000017bfd0	add	x2, x2, #0xab0
000000000017bfd4	mov	x3, #0x0
000000000017bfd8	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017bfdc	cbz	x0, 0x17bfb0
000000000017bfe0	mov	x28, x0
000000000017bfe4	ldr	w8, [x0, #0x8]
000000000017bfe8	ldr	x10, [x25]
000000000017bfec	cbz	x10, 0x17c024
000000000017bff0	mov	x9, x25
000000000017bff4	ldr	w11, [x10, #0x1c]
000000000017bff8	add	x12, x10, #0x8
000000000017bffc	cmp	w11, w8
000000000017c000	csel	x11, x12, x10, lt
000000000017c004	csel	x9, x9, x10, lt
000000000017c008	ldr	x10, [x11]
000000000017c00c	cbnz	x10, 0x17bff4
000000000017c010	cmp	x9, x25
000000000017c014	b.eq	0x17c024
000000000017c018	ldr	w9, [x9, #0x1c]
000000000017c01c	cmp	w8, w9
000000000017c020	b.ge	0x17c058
000000000017c024	ldr	x21, [x19, #0x10]
000000000017c028	stur	w8, [x29, #-0x58]
000000000017c02c	sub	x8, x29, #0x58
000000000017c030	str	x8, [sp, #0x10]
000000000017c034	sub	x1, x29, #0x58
000000000017c038	add	x3, sp, #0x10
000000000017c03c	add	x4, sp, #0x8
000000000017c040	mov	x0, x19
000000000017c044	mov	x2, x26
000000000017c048	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000017c04c	add	w8, w21, #0x1
000000000017c050	str	w8, [x0, #0x20]
000000000017c054	ldr	w8, [x28, #0x8]
000000000017c058	stur	w8, [x29, #-0x58]
000000000017c05c	sub	x8, x29, #0x58
000000000017c060	str	x8, [sp, #0x10]
000000000017c064	sub	x1, x29, #0x58
000000000017c068	add	x3, sp, #0x10
000000000017c06c	add	x4, sp, #0x8
000000000017c070	mov	x0, x19
000000000017c074	mov	x2, x26
000000000017c078	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000017c07c	ldr	w28, [x0, #0x20]
000000000017c080	sxtw	x21, w28
000000000017c084	ldr	x8, [x20, #0x278]
000000000017c088	ldr	x9, [x20, #0x270]
000000000017c08c	sub	x8, x8, x9
000000000017c090	add	x1, x21, #0x1
000000000017c094	cmp	x1, x8, asr #5
000000000017c098	b.ls	0x17c0a4
000000000017c09c	mov	x0, x23
000000000017c0a0	bl	__ZNSt3__16vectorI16MDLConnTabRGroupNS_9allocatorIS1_EEE6resizeEm
000000000017c0a4	add	x0, sp, #0x10
000000000017c0a8	mov	x1, x27
000000000017c0ac	mov	x2, x19
000000000017c0b0	mov	x3, #0x0
000000000017c0b4	mov	x4, x22
000000000017c0b8	bl	__ZN16MDLConnTabRGroupC2EPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEEPNS3_6vectorIS_NS7_IS_EEEEb
000000000017c0bc	ldr	x8, [x23]
000000000017c0c0	add	x27, x8, x21, lsl #5
000000000017c0c4	lsl	x21, x21, #5
000000000017c0c8	ldr	w8, [sp, #0x10]
000000000017c0cc	str	w8, [x27]
000000000017c0d0	add	x0, x27, #0x8
000000000017c0d4	bl	__ZNSt3__16vectorI10MDLConnTabNS_9allocatorIS1_EEE13__vdeallocateEv
000000000017c0d8	ldr	x8, [sp, #0x18]
000000000017c0dc	str	x8, [x27, #0x8]
000000000017c0e0	ldr	x8, [sp, #0x20]
000000000017c0e4	str	x8, [x27, #0x10]
000000000017c0e8	ldr	x8, [sp, #0x28]
000000000017c0ec	str	x8, [x27, #0x18]
000000000017c0f0	stp	xzr, xzr, [x24]
000000000017c0f4	str	xzr, [x24, #0x10]
000000000017c0f8	stur	x24, [x29, #-0x58]
000000000017c0fc	sub	x0, x29, #0x58
000000000017c100	bl	__ZNSt3__16vectorI10MDLConnTabNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000017c104	ldr	x8, [x23]
000000000017c108	str	w28, [x8, x21]
000000000017c10c	b	0x17bfb0
000000000017c110	add	x0, sp, #0x10
000000000017c114	ldr	x1, [sp]
000000000017c118	mov	w2, #0x8029
000000000017c11c	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
000000000017c120	adrp	x21, 2137 ; 0x9d5000
000000000017c124	add	x21, x21, #0x3e0
000000000017c128	adrp	x22, 2139 ; 0x9d7000
000000000017c12c	add	x22, x22, #0xf60
000000000017c130	add	x26, sp, #0x8
000000000017c134	adrp	x23, 2088 ; 0x9a4000
000000000017c138	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017c13c	add	x0, sp, #0x10
000000000017c140	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
000000000017c144	cbz	x0, 0x17c1d8
000000000017c148	mov	x1, x21
000000000017c14c	mov	x2, x22
000000000017c150	mov	x3, #0x0
000000000017c154	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017c158	mov	x24, x0
000000000017c15c	ldr	w8, [x0, #0x8]
000000000017c160	ldr	x10, [x25]
000000000017c164	cbz	x10, 0x17c19c
000000000017c168	mov	x9, x25
000000000017c16c	ldr	w11, [x10, #0x1c]
000000000017c170	add	x12, x10, #0x8
000000000017c174	cmp	w11, w8
000000000017c178	csel	x11, x12, x10, lt
000000000017c17c	csel	x9, x9, x10, lt
000000000017c180	ldr	x10, [x11]
000000000017c184	cbnz	x10, 0x17c16c
000000000017c188	cmp	x9, x25
000000000017c18c	b.eq	0x17c19c
000000000017c190	ldr	w9, [x9, #0x1c]
000000000017c194	cmp	w8, w9
000000000017c198	b.ge	0x17c1c8
000000000017c19c	ldr	x27, [x19, #0x10]
000000000017c1a0	str	w8, [sp, #0x8]
000000000017c1a4	stur	x26, [x29, #-0x58]
000000000017c1a8	add	x1, sp, #0x8
000000000017c1ac	sub	x3, x29, #0x58
000000000017c1b0	sub	x4, x29, #0x60
000000000017c1b4	mov	x0, x19
000000000017c1b8	mov	x2, x23
000000000017c1bc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000017c1c0	add	w8, w27, #0x1
000000000017c1c4	str	w8, [x0, #0x20]
000000000017c1c8	mov	x0, x20
000000000017c1cc	mov	x1, x24
000000000017c1d0	bl	__ZN10MDLMolFile10ReadRLogicEPK9CDXRLogic
000000000017c1d4	b	0x17c13c
000000000017c1d8	ldr	x0, [sp, #0x20]
000000000017c1dc	cbz	x0, 0x17c1e8
000000000017c1e0	str	x0, [sp, #0x28]
000000000017c1e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017c1e8	ldr	x0, [sp, #0x50]
000000000017c1ec	cbz	x0, 0x17c1f8
000000000017c1f0	str	x0, [sp, #0x58]
000000000017c1f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017c1f8	ldp	x29, x30, [sp, #0xd0]
000000000017c1fc	ldp	x20, x19, [sp, #0xc0]
000000000017c200	ldp	x22, x21, [sp, #0xb0]
000000000017c204	ldp	x24, x23, [sp, #0xa0]
000000000017c208	ldp	x26, x25, [sp, #0x90]
000000000017c20c	ldp	x28, x27, [sp, #0x80]
000000000017c210	add	sp, sp, #0xe0
000000000017c214	ret
000000000017c218	b	0x17c24c
000000000017c21c	b	0x17c24c
000000000017c220	b	0x17c24c
000000000017c224	b	0x17c24c
000000000017c228	b	0x17c24c
000000000017c22c	b	0x17c234
000000000017c230	b	0x17c234
000000000017c234	mov	x19, x0
000000000017c238	ldr	x0, [sp, #0x20]
000000000017c23c	cbz	x0, 0x17c250
000000000017c240	str	x0, [sp, #0x28]
000000000017c244	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017c248	b	0x17c250
000000000017c24c	mov	x19, x0
000000000017c250	ldr	x0, [sp, #0x50]
000000000017c254	cbz	x0, 0x17c260
000000000017c258	str	x0, [sp, #0x58]
000000000017c25c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017c260	mov	x0, x19
000000000017c264	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFile::GenerateMetadataHeader() const`

- **符号原名**：`__ZNK10MDLMolFile22GenerateMetadataHeaderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：184 行

```asm
000000000018a22c	sub	sp, sp, #0x160
000000000018a230	stp	x22, x21, [sp, #0x130]
000000000018a234	stp	x20, x19, [sp, #0x140]
000000000018a238	stp	x29, x30, [sp, #0x150]
000000000018a23c	add	x29, sp, #0x150
000000000018a240	mov	x20, x0
000000000018a244	mov	x19, x8
000000000018a248	ldrsb	w8, [x0, #0x257]
000000000018a24c	tbnz	w8, #0x1f, 0x18a268
000000000018a250	add	x8, x20, #0x240
000000000018a254	ldr	q0, [x8]
000000000018a258	str	q0, [sp, #0x10]
000000000018a25c	ldr	x8, [x8, #0x10]
000000000018a260	str	x8, [sp, #0x20]
000000000018a264	b	0x18a278
000000000018a268	ldr	x1, [x20, #0x240]
000000000018a26c	ldr	x2, [x20, #0x248]
000000000018a270	add	x0, sp, #0x10
000000000018a274	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018a278	sub	x8, x29, #0x38
000000000018a27c	add	x0, sp, #0x10
000000000018a280	mov	w1, #0x8
000000000018a284	bl	__Z23GetFormattedProductNameRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEj
000000000018a288	ldrsb	w8, [sp, #0x27]
000000000018a28c	tbz	w8, #0x1f, 0x18a298
000000000018a290	ldr	x0, [sp, #0x10]
000000000018a294	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a298	add	x0, sp, #0x10
000000000018a29c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000018a2a0	mov	x0, sp
000000000018a2a4	bl	__Z9ffGetTimeP13csDateTimeRec
000000000018a2a8	adrp	x1, 1937 ; 0x91b000
000000000018a2ac	add	x1, x1, #0xbf0 ; literal pool for: "  "
000000000018a2b0	add	x0, sp, #0x10
000000000018a2b4	mov	w2, #0x2
000000000018a2b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000018a2bc	ldurb	w8, [x29, #-0x21]
000000000018a2c0	sxtb	w9, w8
000000000018a2c4	ldp	x10, x11, [x29, #-0x38]
000000000018a2c8	cmp	w9, #0x0
000000000018a2cc	sub	x9, x29, #0x38
000000000018a2d0	csel	x1, x10, x9, lt
000000000018a2d4	csel	x2, x11, x8, lt
000000000018a2d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000018a2dc	ldrsh	w8, [sp, #0x2]
000000000018a2e0	mov	w21, #0x6667
000000000018a2e4	mul	w8, w8, w21
000000000018a2e8	asr	w9, w8, #18
000000000018a2ec	add	w1, w9, w8, lsr #31
000000000018a2f0	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a2f4	ldrsh	w8, [sp, #0x2]
000000000018a2f8	mul	w9, w8, w21
000000000018a2fc	asr	w10, w9, #18
000000000018a300	add	w9, w10, w9, lsr #31
000000000018a304	mov	w10, #0xa
000000000018a308	msub	w8, w9, w10, w8
000000000018a30c	sxth	w1, w8
000000000018a310	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a314	ldrsh	w8, [sp, #0x4]
000000000018a318	mov	w21, #0x6667
000000000018a31c	mul	w8, w8, w21
000000000018a320	asr	w9, w8, #18
000000000018a324	add	w1, w9, w8, lsr #31
000000000018a328	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a32c	ldrsh	w8, [sp, #0x4]
000000000018a330	mul	w9, w8, w21
000000000018a334	asr	w10, w9, #18
000000000018a338	add	w9, w10, w9, lsr #31
000000000018a33c	mov	w10, #0xa
000000000018a340	msub	w8, w9, w10, w8
000000000018a344	sxth	w1, w8
000000000018a348	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a34c	ldrsh	w8, [sp]
000000000018a350	mov	w9, #0x147b
000000000018a354	mul	w9, w8, w9
000000000018a358	lsr	w10, w9, #19
000000000018a35c	add	w9, w10, w9, lsr #31
000000000018a360	mov	w10, #0x64
000000000018a364	msub	w8, w9, w10, w8
000000000018a368	sxtb	w8, w8
000000000018a36c	mov	w9, #0x67
000000000018a370	mul	w8, w8, w9
000000000018a374	ubfx	w9, w8, #15, #1
000000000018a378	add	w1, w9, w8, asr #10
000000000018a37c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a380	ldrsh	w8, [sp]
000000000018a384	mov	w21, #0x6667
000000000018a388	mul	w9, w8, w21
000000000018a38c	asr	w10, w9, #18
000000000018a390	add	w9, w10, w9, lsr #31
000000000018a394	mov	w10, #0xa
000000000018a398	msub	w8, w9, w10, w8
000000000018a39c	sxth	w1, w8
000000000018a3a0	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a3a4	ldrsh	w8, [sp, #0x6]
000000000018a3a8	mul	w8, w8, w21
000000000018a3ac	asr	w9, w8, #18
000000000018a3b0	add	w1, w9, w8, lsr #31
000000000018a3b4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a3b8	ldrsh	w8, [sp, #0x6]
000000000018a3bc	mov	w21, #0x6667
000000000018a3c0	mul	w9, w8, w21
000000000018a3c4	asr	w10, w9, #18
000000000018a3c8	add	w9, w10, w9, lsr #31
000000000018a3cc	mov	w10, #0xa
000000000018a3d0	msub	w8, w9, w10, w8
000000000018a3d4	sxth	w1, w8
000000000018a3d8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a3dc	ldrsh	w8, [sp, #0x8]
000000000018a3e0	mul	w8, w8, w21
000000000018a3e4	asr	w9, w8, #18
000000000018a3e8	add	w1, w9, w8, lsr #31
000000000018a3ec	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a3f0	ldrsh	w8, [sp, #0x8]
000000000018a3f4	mov	w9, #0x6667
000000000018a3f8	mul	w9, w8, w9
000000000018a3fc	asr	w10, w9, #18
000000000018a400	add	w9, w10, w9, lsr #31
000000000018a404	mov	w10, #0xa
000000000018a408	msub	w8, w9, w10, w8
000000000018a40c	sxth	w1, w8
000000000018a410	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018a414	ldrb	w8, [x20, #0x2b9]
000000000018a418	adrp	x9, 1934 ; 0x918000
000000000018a41c	add	x9, x9, #0x650 ; literal pool for: "3D"
000000000018a420	adrp	x10, 1934 ; 0x918000
000000000018a424	add	x10, x10, #0x653 ; literal pool for: "2D"
000000000018a428	cmp	w8, #0x0
000000000018a42c	csel	x1, x10, x9, eq
000000000018a430	mov	w2, #0x2
000000000018a434	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000018a438	add	x21, sp, #0x10
000000000018a43c	add	x20, x21, #0x8
000000000018a440	mov	x8, x19
000000000018a444	mov	x0, x20
000000000018a448	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000018a44c	adrp	x19, 2126 ; 0x9d8000
000000000018a450	add	x19, x19, #0x6c8
000000000018a454	ldr	x8, [x19]
000000000018a458	str	x8, [sp, #0x10]
000000000018a45c	ldr	x9, [x19, #0x18]
000000000018a460	ldur	x8, [x8, #-0x18]
000000000018a464	str	x9, [x21, x8]
000000000018a468	adrp	x8, 2126 ; 0x9d8000
000000000018a46c	add	x8, x8, #0x750
000000000018a470	add	x8, x8, #0x10
000000000018a474	str	x8, [sp, #0x18]
000000000018a478	ldrsb	w8, [sp, #0x6f]
000000000018a47c	tbz	w8, #0x1f, 0x18a488
000000000018a480	ldr	x0, [sp, #0x58]
000000000018a484	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a488	mov	x0, x20
000000000018a48c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000018a490	add	x1, x19, #0x8
000000000018a494	add	x19, sp, #0x10
000000000018a498	add	x0, sp, #0x10
000000000018a49c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000018a4a0	add	x0, x19, #0x70
000000000018a4a4	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000018a4a8	ldursb	w8, [x29, #-0x21]
000000000018a4ac	tbz	w8, #0x1f, 0x18a4b8
000000000018a4b0	ldur	x0, [x29, #-0x38]
000000000018a4b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a4b8	ldp	x29, x30, [sp, #0x150]
000000000018a4bc	ldp	x20, x19, [sp, #0x140]
000000000018a4c0	ldp	x22, x21, [sp, #0x130]
000000000018a4c4	add	sp, sp, #0x160
000000000018a4c8	ret
000000000018a4cc	mov	x19, x0
000000000018a4d0	b	0x18a4f4
000000000018a4d4	mov	x19, x0
000000000018a4d8	ldrsb	w8, [sp, #0x27]
000000000018a4dc	tbz	w8, #0x1f, 0x18a504
000000000018a4e0	ldr	x0, [sp, #0x10]
000000000018a4e4	b	0x18a500
000000000018a4e8	mov	x19, x0
000000000018a4ec	add	x0, sp, #0x10
000000000018a4f0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000018a4f4	ldursb	w8, [x29, #-0x21]
000000000018a4f8	tbz	w8, #0x1f, 0x18a504
000000000018a4fc	ldur	x0, [x29, #-0x38]
000000000018a500	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a504	mov	x0, x19
000000000018a508	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFile::ReadRLogic(CDXRLogic const*)`

- **符号原名**：`__ZN10MDLMolFile10ReadRLogicEPK9CDXRLogic`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：177 行

```asm
000000000017bc98	sub	sp, sp, #0x90
000000000017bc9c	stp	x28, x27, [sp, #0x30]
000000000017bca0	stp	x26, x25, [sp, #0x40]
000000000017bca4	stp	x24, x23, [sp, #0x50]
000000000017bca8	stp	x22, x21, [sp, #0x60]
000000000017bcac	stp	x20, x19, [sp, #0x70]
000000000017bcb0	stp	x29, x30, [sp, #0x80]
000000000017bcb4	add	x29, sp, #0x80
000000000017bcb8	mov	x19, x0
000000000017bcbc	mov	x0, x1
000000000017bcc0	mov	w1, #0x802a
000000000017bcc4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
000000000017bcc8	cmp	x0, x1
000000000017bccc	b.eq	0x17bf18
000000000017bcd0	mov	x23, x0
000000000017bcd4	mov	x20, x1
000000000017bcd8	add	x21, x19, #0x288
000000000017bcdc	ldr	w8, [x19, #0x298]
000000000017bce0	add	w25, w8, #0x1
000000000017bce4	add	x28, x19, #0x290
000000000017bce8	adrp	x24, 2140 ; 0x9d7000
000000000017bcec	add	x24, x24, #0xf78
000000000017bcf0	mov	x22, x0
000000000017bcf4	ldr	x0, [x22, #0x28]
000000000017bcf8	cbz	x0, 0x17bdb4
000000000017bcfc	adrp	x1, 2138 ; 0x9d5000
000000000017bd00	add	x1, x1, #0x3e0
000000000017bd04	mov	x2, x24
000000000017bd08	mov	x3, #0x0
000000000017bd0c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017bd10	cbz	x0, 0x17bdb4
000000000017bd14	mov	x26, x0
000000000017bd18	add	x27, x0, #0x150
000000000017bd1c	mov	x0, x21
000000000017bd20	mov	x1, x27
000000000017bd24	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000017bd28	cmp	x28, x0
000000000017bd2c	b.ne	0x17bd58
000000000017bd30	str	x27, [sp]
000000000017bd34	mov	x3, sp
000000000017bd38	add	x4, sp, #0x28
000000000017bd3c	mov	x0, x21
000000000017bd40	mov	x1, x27
000000000017bd44	adrp	x2, 2089 ; 0x9a4000
000000000017bd48	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017bd4c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000017bd50	str	w25, [x0, #0x38]
000000000017bd54	add	w25, w25, #0x1
000000000017bd58	ldrsb	w8, [x26, #0x17f]
000000000017bd5c	tbnz	w8, #0x1f, 0x17bd6c
000000000017bd60	and	x8, x8, #0xff
000000000017bd64	cbnz	x8, 0x17bd74
000000000017bd68	b	0x17bdb4
000000000017bd6c	ldr	x8, [x26, #0x170]
000000000017bd70	cbz	x8, 0x17bdb4
000000000017bd74	add	x26, x26, #0x168
000000000017bd78	mov	x0, x21
000000000017bd7c	mov	x1, x26
000000000017bd80	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000017bd84	cmp	x28, x0
000000000017bd88	b.ne	0x17bdb4
000000000017bd8c	str	x26, [sp]
000000000017bd90	mov	x3, sp
000000000017bd94	add	x4, sp, #0x28
000000000017bd98	mov	x0, x21
000000000017bd9c	mov	x1, x26
000000000017bda0	adrp	x2, 2089 ; 0x9a4000
000000000017bda4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017bda8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000017bdac	str	w25, [x0, #0x38]
000000000017bdb0	add	w25, w25, #0x1
000000000017bdb4	ldr	x9, [x22, #0x8]
000000000017bdb8	cbz	x9, 0x17bdcc
000000000017bdbc	mov	x8, x9
000000000017bdc0	ldr	x9, [x9]
000000000017bdc4	cbnz	x9, 0x17bdbc
000000000017bdc8	b	0x17bde0
000000000017bdcc	ldr	x8, [x22, #0x10]
000000000017bdd0	ldr	x9, [x8]
000000000017bdd4	cmp	x9, x22
000000000017bdd8	mov	x22, x8
000000000017bddc	b.ne	0x17bdcc
000000000017bde0	mov	x22, x8
000000000017bde4	cmp	x8, x20
000000000017bde8	b.ne	0x17bcf4
000000000017bdec	mov	x8, sp
000000000017bdf0	add	x22, x8, #0x10
000000000017bdf4	add	x24, x19, #0xf8
000000000017bdf8	adrp	x25, 2138 ; 0x9d5000
000000000017bdfc	add	x25, x25, #0x3e0
000000000017be00	adrp	x26, 2140 ; 0x9d7000
000000000017be04	add	x26, x26, #0xf78
000000000017be08	ldr	x0, [x23, #0x28]
000000000017be0c	cbz	x0, 0x17bee0
000000000017be10	mov	x1, x25
000000000017be14	mov	x2, x26
000000000017be18	mov	x3, #0x0
000000000017be1c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017be20	cbz	x0, 0x17bee0
000000000017be24	mov	x27, x0
000000000017be28	mov	x0, sp
000000000017be2c	bl	__ZN21MDLConnTabRGroupLogicC1Ev
000000000017be30	add	x1, x27, #0x150
000000000017be34	mov	x0, x21
000000000017be38	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000017be3c	cmp	x28, x0
000000000017be40	b.eq	0x17be4c
000000000017be44	ldr	w8, [x0, #0x38]
000000000017be48	b	0x17be50
000000000017be4c	mov	w8, #0x0
000000000017be50	str	w8, [sp]
000000000017be54	ldrb	w8, [x27, #0x180]
000000000017be58	strb	w8, [sp, #0x8]
000000000017be5c	ldrsb	w8, [x27, #0x17f]
000000000017be60	tbnz	w8, #0x1f, 0x17be70
000000000017be64	and	x8, x8, #0xff
000000000017be68	cbnz	x8, 0x17be78
000000000017be6c	b	0x17be98
000000000017be70	ldr	x8, [x27, #0x170]
000000000017be74	cbz	x8, 0x17be98
000000000017be78	add	x1, x27, #0x168
000000000017be7c	mov	x0, x21
000000000017be80	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000017be84	cmp	x28, x0
000000000017be88	b.eq	0x17be94
000000000017be8c	ldr	w8, [x0, #0x38]
000000000017be90	b	0x17be98
000000000017be94	mov	w8, #0x0
000000000017be98	str	w8, [sp, #0x4]
000000000017be9c	add	x1, x27, #0x138
000000000017bea0	mov	x0, x22
000000000017bea4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000017bea8	ldp	x8, x9, [x19, #0x100]
000000000017beac	cmp	x8, x9
000000000017beb0	b.eq	0x17bec4
000000000017beb4	mov	x1, sp
000000000017beb8	mov	x0, x24
000000000017bebc	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
000000000017bec0	b	0x17bed0
000000000017bec4	mov	x1, sp
000000000017bec8	mov	x0, x24
000000000017becc	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000017bed0	ldrsb	w8, [sp, #0x27]
000000000017bed4	tbz	w8, #0x1f, 0x17bee0
000000000017bed8	ldr	x0, [sp, #0x10]
000000000017bedc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017bee0	ldr	x9, [x23, #0x8]
000000000017bee4	cbz	x9, 0x17bef8
000000000017bee8	mov	x8, x9
000000000017beec	ldr	x9, [x9]
000000000017bef0	cbnz	x9, 0x17bee8
000000000017bef4	b	0x17bf0c
000000000017bef8	ldr	x8, [x23, #0x10]
000000000017befc	ldr	x9, [x8]
000000000017bf00	cmp	x9, x23
000000000017bf04	mov	x23, x8
000000000017bf08	b.ne	0x17bef8
000000000017bf0c	mov	x23, x8
000000000017bf10	cmp	x8, x20
000000000017bf14	b.ne	0x17be08
000000000017bf18	ldp	x29, x30, [sp, #0x80]
000000000017bf1c	ldp	x20, x19, [sp, #0x70]
000000000017bf20	ldp	x22, x21, [sp, #0x60]
000000000017bf24	ldp	x24, x23, [sp, #0x50]
000000000017bf28	ldp	x26, x25, [sp, #0x40]
000000000017bf2c	ldp	x28, x27, [sp, #0x30]
000000000017bf30	add	sp, sp, #0x90
000000000017bf34	ret
000000000017bf38	b	0x17bf40
000000000017bf3c	b	0x17bf40
000000000017bf40	mov	x19, x0
000000000017bf44	ldrsb	w8, [sp, #0x27]
000000000017bf48	tbz	w8, #0x1f, 0x17bf54
000000000017bf4c	ldr	x0, [sp, #0x10]
000000000017bf50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017bf54	mov	x0, x19
000000000017bf58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFile::MDLMolFile(MDLMolFile const&)`

- **符号原名**：`__ZN10MDLMolFileC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：124 行

```asm
00000000000a99d4	sub	sp, sp, #0x60
00000000000a99d8	stp	x26, x25, [sp, #0x10]
00000000000a99dc	stp	x24, x23, [sp, #0x20]
00000000000a99e0	stp	x22, x21, [sp, #0x30]
00000000000a99e4	stp	x20, x19, [sp, #0x40]
00000000000a99e8	stp	x29, x30, [sp, #0x50]
00000000000a99ec	add	x29, sp, #0x50
00000000000a99f0	mov	x22, x1
00000000000a99f4	mov	x19, x0
00000000000a99f8	bl	__ZN10MDLConnTabC2ERKS_
00000000000a99fc	adrp	x8, 2329 ; 0x9c2000
00000000000a9a00	add	x8, x8, #0x2e0
00000000000a9a04	add	x8, x8, #0x10
00000000000a9a08	str	x8, [x0]
00000000000a9a0c	add	x20, x0, #0x228
00000000000a9a10	ldrsb	w8, [x22, #0x23f]
00000000000a9a14	tbnz	w8, #0x1f, 0xa9a30
00000000000a9a18	add	x8, x22, #0x228
00000000000a9a1c	ldr	q0, [x8]
00000000000a9a20	ldr	x8, [x8, #0x10]
00000000000a9a24	str	x8, [x20, #0x10]
00000000000a9a28	str	q0, [x20]
00000000000a9a2c	b	0xa9a40
00000000000a9a30	ldr	x1, [x22, #0x228]
00000000000a9a34	ldr	x2, [x22, #0x230]
00000000000a9a38	mov	x0, x20
00000000000a9a3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a9a40	add	x21, x19, #0x240
00000000000a9a44	ldrsb	w8, [x22, #0x257]
00000000000a9a48	tbnz	w8, #0x1f, 0xa9a64
00000000000a9a4c	add	x8, x22, #0x240
00000000000a9a50	ldr	q0, [x8]
00000000000a9a54	ldr	x8, [x8, #0x10]
00000000000a9a58	str	x8, [x21, #0x10]
00000000000a9a5c	str	q0, [x21]
00000000000a9a60	b	0xa9a74
00000000000a9a64	ldr	x1, [x22, #0x240]
00000000000a9a68	ldr	x2, [x22, #0x248]
00000000000a9a6c	mov	x0, x21
00000000000a9a70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a9a74	add	x23, x19, #0x258
00000000000a9a78	ldrsb	w8, [x22, #0x26f]
00000000000a9a7c	tbnz	w8, #0x1f, 0xa9a98
00000000000a9a80	add	x8, x22, #0x258
00000000000a9a84	ldr	q0, [x8]
00000000000a9a88	ldr	x8, [x8, #0x10]
00000000000a9a8c	str	x8, [x23, #0x10]
00000000000a9a90	str	q0, [x23]
00000000000a9a94	b	0xa9aa8
00000000000a9a98	ldr	x1, [x22, #0x258]
00000000000a9a9c	ldr	x2, [x22, #0x260]
00000000000a9aa0	mov	x0, x23
00000000000a9aa4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a9aa8	add	x24, x19, #0x270
00000000000a9aac	str	xzr, [x19, #0x280]
00000000000a9ab0	movi.2d	v0, #0000000000000000
00000000000a9ab4	str	q0, [x19, #0x270]
00000000000a9ab8	ldr	x1, [x22, #0x270]
00000000000a9abc	ldr	x2, [x22, #0x278]
00000000000a9ac0	sub	x8, x2, x1
00000000000a9ac4	asr	x3, x8, #5
00000000000a9ac8	mov	x0, x24
00000000000a9acc	bl	__ZNSt3__16vectorI16MDLConnTabRGroupNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000a9ad0	add	x25, x19, #0x288
00000000000a9ad4	add	x1, x22, #0x288
00000000000a9ad8	mov	x0, x25
00000000000a9adc	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiNS_4lessIS6_EENS4_INS_4pairIKS6_iEEEEEC2B8ue170006ERKSD_
00000000000a9ae0	add	x0, x19, #0x2a0
00000000000a9ae4	str	xzr, [x19, #0x2b0]
00000000000a9ae8	movi.2d	v0, #0000000000000000
00000000000a9aec	str	q0, [x19, #0x2a0]
00000000000a9af0	ldr	x1, [x22, #0x2a0]
00000000000a9af4	ldr	x2, [x22, #0x2a8]
00000000000a9af8	sub	x8, x2, x1
00000000000a9afc	asr	x8, x8, #3
00000000000a9b00	mov	x9, #0x16af
00000000000a9b04	movk	x9, #0x6137, lsl #16
00000000000a9b08	movk	x9, #0x577e, lsl #32
00000000000a9b0c	movk	x9, #0x9b8b, lsl #48
00000000000a9b10	mul	x3, x8, x9
00000000000a9b14	bl	__ZNSt3__16vectorI18MDLConnTabTemplateNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000a9b18	ldrh	w8, [x22, #0x2b8]
00000000000a9b1c	strh	w8, [x19, #0x2b8]
00000000000a9b20	mov	x0, x19
00000000000a9b24	ldp	x29, x30, [sp, #0x50]
00000000000a9b28	ldp	x20, x19, [sp, #0x40]
00000000000a9b2c	ldp	x22, x21, [sp, #0x30]
00000000000a9b30	ldp	x24, x23, [sp, #0x20]
00000000000a9b34	ldp	x26, x25, [sp, #0x10]
00000000000a9b38	add	sp, sp, #0x60
00000000000a9b3c	ret
00000000000a9b40	mov	x22, x0
00000000000a9b44	b	0xa9b94
00000000000a9b48	mov	x22, x0
00000000000a9b4c	b	0xa9ba4
00000000000a9b50	mov	x22, x0
00000000000a9b54	b	0xa9bb4
00000000000a9b58	mov	x22, x0
00000000000a9b5c	ldr	x1, [x19, #0x290]
00000000000a9b60	mov	x0, x25
00000000000a9b64	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000a9b68	b	0xa9b70
00000000000a9b6c	mov	x22, x0
00000000000a9b70	str	x24, [sp, #0x8]
00000000000a9b74	add	x0, sp, #0x8
00000000000a9b78	bl	__ZNSt3__16vectorI16MDLConnTabRGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9b7c	b	0xa9b84
00000000000a9b80	mov	x22, x0
00000000000a9b84	ldrsb	w8, [x19, #0x26f]
00000000000a9b88	tbz	w8, #0x1f, 0xa9b94
00000000000a9b8c	ldr	x0, [x23]
00000000000a9b90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a9b94	ldrsb	w8, [x19, #0x257]
00000000000a9b98	tbz	w8, #0x1f, 0xa9ba4
00000000000a9b9c	ldr	x0, [x21]
00000000000a9ba0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a9ba4	ldrsb	w8, [x19, #0x23f]
00000000000a9ba8	tbz	w8, #0x1f, 0xa9bb4
00000000000a9bac	ldr	x0, [x20]
00000000000a9bb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a9bb4	mov	x0, x19
00000000000a9bb8	bl	__ZN10MDLConnTabD2Ev
00000000000a9bbc	mov	x0, x22
00000000000a9bc0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFile::CollapseZwitterions()`

- **符号原名**：`__ZN10MDLMolFile19CollapseZwitterionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
000000000017b918	stp	x24, x23, [sp, #-0x40]!
000000000017b91c	stp	x22, x21, [sp, #0x10]
000000000017b920	stp	x20, x19, [sp, #0x20]
000000000017b924	stp	x29, x30, [sp, #0x30]
000000000017b928	add	x29, sp, #0x30
000000000017b92c	mov	x19, x0
000000000017b930	ldp	x21, x8, [x0, #0xb0]
000000000017b934	cmp	x21, x8
000000000017b938	b.eq	0x17b9c8
000000000017b93c	mov	w22, #0x2
000000000017b940	ldr	w8, [x21, #0xc]
000000000017b944	cmp	w8, #0x1
000000000017b948	b.ne	0x17b9b8
000000000017b94c	ldr	w1, [x21, #0x4]
000000000017b950	mov	x0, x19
000000000017b954	bl	__ZN10MDLConnTab4AtomEi
000000000017b958	mov	x20, x0
000000000017b95c	ldr	w1, [x21, #0x8]
000000000017b960	mov	x0, x19
000000000017b964	bl	__ZN10MDLConnTab4AtomEi
000000000017b968	ldr	w8, [x20, #0x3c]
000000000017b96c	cmp	w8, #0x1
000000000017b970	b.lt	0x17b988
000000000017b974	ldr	w9, [x0, #0x3c]!
000000000017b978	tbz	w9, #0x1f, 0x17b9b8
000000000017b97c	mov	w9, #0x1
000000000017b980	mov	w10, #-0x1
000000000017b984	b	0x17b9a0
000000000017b988	ldr	w9, [x0, #0x3c]!
000000000017b98c	cmp	w8, #0x0
000000000017b990	ccmp	w9, #0x1, #0x8, ne
000000000017b994	b.lt	0x17b9b8
000000000017b998	mov	w9, #-0x1
000000000017b99c	mov	w10, #0x1
000000000017b9a0	add	w8, w8, w10
000000000017b9a4	str	w8, [x20, #0x3c]
000000000017b9a8	ldr	w8, [x0]
000000000017b9ac	add	w8, w8, w9
000000000017b9b0	str	w8, [x0]
000000000017b9b4	str	w22, [x21, #0xc]
000000000017b9b8	add	x21, x21, #0x50
000000000017b9bc	ldr	x8, [x19, #0xb8]
000000000017b9c0	cmp	x21, x8
000000000017b9c4	b.ne	0x17b940
000000000017b9c8	ldr	x21, [x19, #0x270]
000000000017b9cc	ldr	x9, [x19, #0x278]
000000000017b9d0	cmp	x21, x9
000000000017b9d4	b.eq	0x17ba9c
000000000017b9d8	mov	w22, #0x2
000000000017b9dc	ldp	x23, x8, [x21, #0x8]
000000000017b9e0	cmp	x23, x8
000000000017b9e4	b.eq	0x17ba90
000000000017b9e8	ldp	x24, x9, [x23, #0xb0]
000000000017b9ec	cmp	x24, x9
000000000017b9f0	b.eq	0x17ba80
000000000017b9f4	ldr	w8, [x24, #0xc]
000000000017b9f8	cmp	w8, #0x1
000000000017b9fc	b.ne	0x17ba6c
000000000017ba00	ldr	w1, [x24, #0x4]
000000000017ba04	mov	x0, x19
000000000017ba08	bl	__ZN10MDLConnTab4AtomEi
000000000017ba0c	mov	x20, x0
000000000017ba10	ldr	w1, [x24, #0x8]
000000000017ba14	mov	x0, x19
000000000017ba18	bl	__ZN10MDLConnTab4AtomEi
000000000017ba1c	ldr	w8, [x20, #0x3c]
000000000017ba20	cmp	w8, #0x1
000000000017ba24	b.lt	0x17ba3c
000000000017ba28	ldr	w9, [x0, #0x3c]!
000000000017ba2c	tbz	w9, #0x1f, 0x17ba6c
000000000017ba30	mov	w9, #0x1
000000000017ba34	mov	w10, #-0x1
000000000017ba38	b	0x17ba54
000000000017ba3c	ldr	w9, [x0, #0x3c]!
000000000017ba40	cmp	w8, #0x0
000000000017ba44	ccmp	w9, #0x1, #0x8, ne
000000000017ba48	b.lt	0x17ba6c
000000000017ba4c	mov	w9, #-0x1
000000000017ba50	mov	w10, #0x1
000000000017ba54	add	w8, w8, w10
000000000017ba58	str	w8, [x20, #0x3c]
000000000017ba5c	ldr	w8, [x0]
000000000017ba60	add	w8, w8, w9
000000000017ba64	str	w8, [x0]
000000000017ba68	str	w22, [x24, #0xc]
000000000017ba6c	add	x24, x24, #0x50
000000000017ba70	ldr	x8, [x23, #0xb8]
000000000017ba74	cmp	x24, x8
000000000017ba78	b.ne	0x17b9f4
000000000017ba7c	ldr	x8, [x21, #0x10]
000000000017ba80	add	x23, x23, #0x228
000000000017ba84	cmp	x23, x8
000000000017ba88	b.ne	0x17b9e8
000000000017ba8c	ldr	x9, [x19, #0x278]
000000000017ba90	add	x21, x21, #0x20
000000000017ba94	cmp	x21, x9
000000000017ba98	b.ne	0x17b9dc
000000000017ba9c	ldp	x29, x30, [sp, #0x30]
000000000017baa0	ldp	x20, x19, [sp, #0x20]
000000000017baa4	ldp	x22, x21, [sp, #0x10]
000000000017baa8	ldp	x24, x23, [sp], #0x40
000000000017baac	ret
```

### `MDLMolFile::ToRDF(int) const`

- **符号原名**：`__ZNK10MDLMolFile5ToRDFEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000000a880c	sub	sp, sp, #0x160
00000000000a8810	stp	x28, x27, [sp, #0x120]
00000000000a8814	stp	x22, x21, [sp, #0x130]
00000000000a8818	stp	x20, x19, [sp, #0x140]
00000000000a881c	stp	x29, x30, [sp, #0x150]
00000000000a8820	add	x29, sp, #0x150
00000000000a8824	mov	x20, x1
00000000000a8828	mov	x21, x0
00000000000a882c	mov	x19, x8
00000000000a8830	add	x0, sp, #0x18
00000000000a8834	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000a8838	mov	x0, x21
00000000000a883c	bl	__ZNK10MDLMolFile23WillWriteMetadataHeaderEv
00000000000a8840	eor	w0, w0, #0x1
00000000000a8844	mov	x22, sp
00000000000a8848	mov	x8, sp
00000000000a884c	mov	w1, #0x0
00000000000a8850	bl	__ZN12_GLOBAL__N_111GetRDHeaderEbb
00000000000a8854	ldrb	w8, [sp, #0x17]
00000000000a8858	sxtb	w9, w8
00000000000a885c	ldp	x10, x11, [sp]
00000000000a8860	cmp	w9, #0x0
00000000000a8864	csel	x1, x10, x22, lt
00000000000a8868	csel	x2, x11, x8, lt
00000000000a886c	add	x0, sp, #0x18
00000000000a8870	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a8874	ldrsb	w8, [sp, #0x17]
00000000000a8878	tbz	w8, #0x1f, 0xa8884
00000000000a887c	ldr	x0, [sp]
00000000000a8880	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a8884	mov	x22, sp
00000000000a8888	mov	x8, sp
00000000000a888c	mov	x0, x21
00000000000a8890	mov	x1, x20
00000000000a8894	bl	__ZNK10MDLMolFile3strEi
00000000000a8898	ldrb	w8, [sp, #0x17]
00000000000a889c	sxtb	w9, w8
00000000000a88a0	ldp	x10, x11, [sp]
00000000000a88a4	cmp	w9, #0x0
00000000000a88a8	csel	x1, x10, x22, lt
00000000000a88ac	csel	x2, x11, x8, lt
00000000000a88b0	add	x0, sp, #0x18
00000000000a88b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a88b8	ldrsb	w8, [sp, #0x17]
00000000000a88bc	tbz	w8, #0x1f, 0xa88c8
00000000000a88c0	ldr	x0, [sp]
00000000000a88c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a88c8	add	x21, sp, #0x18
00000000000a88cc	add	x20, x21, #0x8
00000000000a88d0	mov	x8, x19
00000000000a88d4	mov	x0, x20
00000000000a88d8	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000a88dc	adrp	x19, 2352 ; 0x9d8000
00000000000a88e0	add	x19, x19, #0x6c8
00000000000a88e4	ldr	x8, [x19]
00000000000a88e8	str	x8, [sp, #0x18]
00000000000a88ec	ldr	x9, [x19, #0x18]
00000000000a88f0	ldur	x8, [x8, #-0x18]
00000000000a88f4	str	x9, [x21, x8]
00000000000a88f8	adrp	x8, 2352 ; 0x9d8000
00000000000a88fc	add	x8, x8, #0x750
00000000000a8900	add	x8, x8, #0x10
00000000000a8904	str	x8, [sp, #0x20]
00000000000a8908	ldrsb	w8, [sp, #0x77]
00000000000a890c	tbz	w8, #0x1f, 0xa8918
00000000000a8910	ldr	x0, [sp, #0x60]
00000000000a8914	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a8918	mov	x0, x20
00000000000a891c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a8920	add	x1, x19, #0x8
00000000000a8924	add	x19, sp, #0x18
00000000000a8928	add	x0, sp, #0x18
00000000000a892c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000a8930	add	x0, x19, #0x70
00000000000a8934	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a8938	ldp	x29, x30, [sp, #0x150]
00000000000a893c	ldp	x20, x19, [sp, #0x140]
00000000000a8940	ldp	x22, x21, [sp, #0x130]
00000000000a8944	ldp	x28, x27, [sp, #0x120]
00000000000a8948	add	sp, sp, #0x160
00000000000a894c	ret
00000000000a8950	b	0xa8974
00000000000a8954	b	0xa895c
00000000000a8958	b	0xa8974
00000000000a895c	mov	x19, x0
00000000000a8960	ldrsb	w8, [sp, #0x17]
00000000000a8964	tbz	w8, #0x1f, 0xa8978
00000000000a8968	ldr	x0, [sp]
00000000000a896c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a8970	b	0xa8978
00000000000a8974	mov	x19, x0
00000000000a8978	add	x0, sp, #0x18
00000000000a897c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a8980	mov	x0, x19
00000000000a8984	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFile::MDLMolFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, char, MDLReadESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN10MDLMolFileC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEbc14MDLReadESCModePKNS0_6vectorINS0_12basic_stringIcS3_NS0_9allocatorIcEEEENS9_ISB_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
0000000000530230	sub	sp, sp, #0x70
0000000000530234	stp	x24, x23, [sp, #0x30]
0000000000530238	stp	x22, x21, [sp, #0x40]
000000000053023c	stp	x20, x19, [sp, #0x50]
0000000000530240	stp	x29, x30, [sp, #0x60]
0000000000530244	add	x29, sp, #0x60
0000000000530248	mov	x20, x3
000000000053024c	mov	x21, x1
0000000000530250	mov	x19, x0
0000000000530254	mov	x1, x2
0000000000530258	mov	x2, x4
000000000053025c	mov	w3, #0x0
0000000000530260	mov	x4, x5
0000000000530264	bl	__ZN10MDLConnTabC2Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
0000000000530268	adrp	x8, 1170 ; 0x9c2000
000000000053026c	add	x8, x8, #0x2e0
0000000000530270	add	x8, x8, #0x10
0000000000530274	str	x8, [x0]
0000000000530278	add	x22, x0, #0x228
000000000053027c	add	x8, x0, #0x290
0000000000530280	str	xzr, [x0, #0x290]
0000000000530284	str	xzr, [x0, #0x2a0]
0000000000530288	str	xzr, [x0, #0x298]
000000000053028c	movi.2d	v0, #0000000000000000
0000000000530290	stp	q0, q0, [x22]
0000000000530294	stp	q0, q0, [x22, #0x20]
0000000000530298	stp	q0, q0, [x22, #0x40]
000000000053029c	str	x8, [x0, #0x288]
00000000005302a0	str	xzr, [x0, #0x2b0]
00000000005302a4	str	xzr, [x0, #0x2a8]
00000000005302a8	mov	w8, #0x1
00000000005302ac	strh	w8, [x0, #0x2b8]
00000000005302b0	mov	x8, sp
00000000005302b4	add	x0, x8, #0x8
00000000005302b8	str	x21, [sp]
00000000005302bc	adrp	x1, 997 ; 0x915000
00000000005302c0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000005302c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005302c8	str	xzr, [sp, #0x20]
00000000005302cc	strb	w20, [sp, #0x28]
00000000005302d0	strb	wzr, [sp, #0x29]
00000000005302d4	mov	x1, sp
00000000005302d8	mov	x0, x19
00000000005302dc	bl	__ZN10MDLMolFile12ParseMolFileER14istreamTracker
00000000005302e0	ldrsb	w8, [sp, #0x1f]
00000000005302e4	tbz	w8, #0x1f, 0x5302f0
00000000005302e8	ldr	x0, [sp, #0x8]
00000000005302ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005302f0	mov	x0, x19
00000000005302f4	ldp	x29, x30, [sp, #0x60]
00000000005302f8	ldp	x20, x19, [sp, #0x50]
00000000005302fc	ldp	x22, x21, [sp, #0x40]
0000000000530300	ldp	x24, x23, [sp, #0x30]
0000000000530304	add	sp, sp, #0x70
0000000000530308	ret
000000000053030c	mov	x20, x0
0000000000530310	ldrsb	w8, [sp, #0x1f]
0000000000530314	tbz	w8, #0x1f, 0x530328
0000000000530318	ldr	x0, [sp, #0x8]
000000000053031c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000530320	b	0x530328
0000000000530324	mov	x20, x0
0000000000530328	add	x23, x19, #0x270
000000000053032c	add	x21, x19, #0x288
0000000000530330	add	x8, x19, #0x2a0
0000000000530334	str	x8, [sp]
0000000000530338	mov	x0, sp
000000000053033c	bl	__ZNSt3__16vectorI18MDLConnTabTemplateNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000530340	ldr	x1, [x19, #0x290]
0000000000530344	mov	x0, x21
0000000000530348	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000053034c	str	x23, [sp]
0000000000530350	mov	x0, sp
0000000000530354	bl	__ZNSt3__16vectorI16MDLConnTabRGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000530358	ldrsb	w8, [x19, #0x26f]
000000000053035c	tbz	w8, #0x1f, 0x530368
0000000000530360	ldr	x0, [x19, #0x258]
0000000000530364	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000530368	ldrsb	w8, [x19, #0x257]
000000000053036c	tbz	w8, #0x1f, 0x530378
0000000000530370	ldr	x0, [x19, #0x240]
0000000000530374	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000530378	ldrsb	w8, [x19, #0x23f]
000000000053037c	tbz	w8, #0x1f, 0x530388
0000000000530380	ldr	x0, [x22]
0000000000530384	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000530388	mov	x0, x19
000000000053038c	bl	__ZN10MDLConnTabD2Ev
0000000000530390	mov	x0, x20
0000000000530394	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFile::~MDLMolFile()`

- **符号原名**：`__ZN10MDLMolFileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000017cb04	sub	sp, sp, #0x30
000000000017cb08	stp	x20, x19, [sp, #0x10]
000000000017cb0c	stp	x29, x30, [sp, #0x20]
000000000017cb10	add	x29, sp, #0x20
000000000017cb14	mov	x19, x0
000000000017cb18	adrp	x8, 2118 ; 0x9c2000
000000000017cb1c	add	x8, x8, #0x2f0
000000000017cb20	str	x8, [x0]
000000000017cb24	add	x8, x0, #0x2a0
000000000017cb28	str	x8, [sp, #0x8]
000000000017cb2c	add	x0, sp, #0x8
000000000017cb30	bl	__ZNSt3__16vectorI18MDLConnTabTemplateNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000017cb34	add	x0, x19, #0x288
000000000017cb38	ldr	x1, [x19, #0x290]
000000000017cb3c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000017cb40	add	x8, x19, #0x270
000000000017cb44	str	x8, [sp, #0x8]
000000000017cb48	add	x0, sp, #0x8
000000000017cb4c	bl	__ZNSt3__16vectorI16MDLConnTabRGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000017cb50	ldrsb	w8, [x19, #0x26f]
000000000017cb54	tbz	w8, #0x1f, 0x17cb60
000000000017cb58	ldr	x0, [x19, #0x258]
000000000017cb5c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017cb60	ldrsb	w8, [x19, #0x257]
000000000017cb64	tbz	w8, #0x1f, 0x17cb70
000000000017cb68	ldr	x0, [x19, #0x240]
000000000017cb6c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017cb70	ldrsb	w8, [x19, #0x23f]
000000000017cb74	tbz	w8, #0x1f, 0x17cb80
000000000017cb78	ldr	x0, [x19, #0x228]
000000000017cb7c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017cb80	mov	x0, x19
000000000017cb84	bl	__ZN10MDLConnTabD2Ev
000000000017cb88	ldp	x29, x30, [sp, #0x20]
000000000017cb8c	ldp	x20, x19, [sp, #0x10]
000000000017cb90	add	sp, sp, #0x30
000000000017cb94	ret
```

### `MDLMolFile::SetVersion(MDLConnTabVersion)`

- **符号原名**：`__ZN10MDLMolFile10SetVersionE17MDLConnTabVersion`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000188574	stp	x24, x23, [sp, #-0x40]!
0000000000188578	stp	x22, x21, [sp, #0x10]
000000000018857c	stp	x20, x19, [sp, #0x20]
0000000000188580	stp	x29, x30, [sp, #0x30]
0000000000188584	add	x29, sp, #0x30
0000000000188588	mov	x20, x1
000000000018858c	mov	x19, x0
0000000000188590	cmp	w1, #0x1
0000000000188594	b.ne	0x1885ac
0000000000188598	mov	x0, x19
000000000018859c	bl	__ZNK10MDLConnTab13RequiresV3000Ev
00000000001885a0	cmp	w0, #0x0
00000000001885a4	mov	w8, #0x1
00000000001885a8	cinc	w20, w8, ne
00000000001885ac	ldr	x22, [x19, #0x270]
00000000001885b0	ldr	x23, [x19, #0x278]
00000000001885b4	cmp	x22, x23
00000000001885b8	b.eq	0x1885ec
00000000001885bc	ldp	x21, x24, [x22, #0x8]
00000000001885c0	cmp	x21, x24
00000000001885c4	b.eq	0x1885e4
00000000001885c8	ldr	x8, [x21]
00000000001885cc	ldr	x8, [x8, #0x10]
00000000001885d0	mov	x0, x21
00000000001885d4	mov	x1, x20
00000000001885d8	blr	x8
00000000001885dc	add	x21, x21, #0x228
00000000001885e0	b	0x1885c0
00000000001885e4	add	x22, x22, #0x20
00000000001885e8	b	0x1885b4
00000000001885ec	mov	x0, x19
00000000001885f0	mov	x1, x20
00000000001885f4	ldp	x29, x30, [sp, #0x30]
00000000001885f8	ldp	x20, x19, [sp, #0x20]
00000000001885fc	ldp	x22, x21, [sp, #0x10]
0000000000188600	ldp	x24, x23, [sp], #0x40
0000000000188604	b	__ZN10MDLConnTab10SetVersionE17MDLConnTabVersion
```

### `MDLMolFile::DoRgToCdx(MoleculeGenerator&) const`

- **符号原名**：`__ZNK10MDLMolFile9DoRgToCdxER17MoleculeGenerator`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000521030	stp	x22, x21, [sp, #-0x30]!
0000000000521034	stp	x20, x19, [sp, #0x10]
0000000000521038	stp	x29, x30, [sp, #0x20]
000000000052103c	add	x29, sp, #0x20
0000000000521040	mov	x19, x1
0000000000521044	mov	x20, x0
0000000000521048	bl	__ZNK10MDLMolFile7RGroupsEv
000000000052104c	ldr	x21, [x0]
0000000000521050	mov	x0, x20
0000000000521054	bl	__ZNK10MDLMolFile7RGroupsEv
0000000000521058	ldr	x22, [x0, #0x8]
000000000052105c	cmp	x21, x22
0000000000521060	b.eq	0x521078
0000000000521064	mov	x0, x19
0000000000521068	mov	x1, x21
000000000052106c	bl	__ZN17MoleculeGeneratorclERK16MDLConnTabRGroup
0000000000521070	add	x21, x21, #0x20
0000000000521074	b	0x52105c
0000000000521078	mov	x0, x20
000000000052107c	bl	__ZNK10MDLConnTab12RGroupLogicsEv
0000000000521080	ldr	x21, [x0]
0000000000521084	mov	x0, x20
0000000000521088	bl	__ZNK10MDLConnTab12RGroupLogicsEv
000000000052108c	ldr	x20, [x0, #0x8]
0000000000521090	cmp	x21, x20
0000000000521094	b.eq	0x5210ac
0000000000521098	mov	x0, x19
000000000052109c	mov	x1, x21
00000000005210a0	bl	__ZN17MoleculeGeneratorclERK21MDLConnTabRGroupLogic
00000000005210a4	add	x21, x21, #0x28
00000000005210a8	b	0x521090
00000000005210ac	ldp	x29, x30, [sp, #0x20]
00000000005210b0	ldp	x20, x19, [sp, #0x10]
00000000005210b4	ldp	x22, x21, [sp], #0x30
00000000005210b8	ret
```

### `MDLMolFile::ResolveChiralOnRead() const`

- **符号原名**：`__ZNK10MDLMolFile19ResolveChiralOnReadEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000017ca7c	stp	x20, x19, [sp, #-0x20]!
000000000017ca80	stp	x29, x30, [sp, #0x10]
000000000017ca84	add	x29, sp, #0x10
000000000017ca88	mov	x19, x0
000000000017ca8c	ldrb	w8, [x0, #0x18]
000000000017ca90	cbz	w8, 0x17cae4
000000000017ca94	mov	x0, x19
000000000017ca98	bl	__ZNK10MDLConnTab19ResolveChiralOnReadEv
000000000017ca9c	cbz	w0, 0x17caf0
000000000017caa0	ldr	x8, [x19]
000000000017caa4	ldr	x8, [x8, #0x48]
000000000017caa8	mov	x0, x19
000000000017caac	blr	x8
000000000017cab0	ldr	x20, [x0]
000000000017cab4	ldr	x8, [x19]
000000000017cab8	ldr	x8, [x8, #0x48]
000000000017cabc	mov	x0, x19
000000000017cac0	blr	x8
000000000017cac4	ldr	x8, [x0, #0x8]
000000000017cac8	cmp	x20, x8
000000000017cacc	b.eq	0x17cae4
000000000017cad0	add	x0, x20, #0x50
000000000017cad4	bl	__ZNK10MDLConnTab8IsChiralEv
000000000017cad8	tbz	w0, #0x0, 0x17cafc
000000000017cadc	add	x20, x20, #0x278
000000000017cae0	b	0x17cab4
000000000017cae4	ldrb	w8, [x19, #0x18]
000000000017cae8	cmp	w8, #0x0
000000000017caec	cset	w0, ne
000000000017caf0	ldp	x29, x30, [sp, #0x10]
000000000017caf4	ldp	x20, x19, [sp], #0x20
000000000017caf8	ret
000000000017cafc	mov	w0, #0x0
000000000017cb00	b	0x17caf0
```

### `MDLMolFile::MDLMolFile(bool, MDLReadESCMode, MDLWriteESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN10MDLMolFileC2Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000530178	stp	x29, x30, [sp, #-0x10]!
000000000053017c	mov	x29, sp
0000000000530180	bl	__ZN10MDLConnTabC2Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
0000000000530184	adrp	x8, 1170 ; 0x9c2000
0000000000530188	add	x8, x8, #0x2e0
000000000053018c	add	x8, x8, #0x10
0000000000530190	str	x8, [x0]
0000000000530194	add	x8, x0, #0x228
0000000000530198	add	x9, x0, #0x290
000000000053019c	str	xzr, [x0, #0x290]
00000000005301a0	str	xzr, [x0, #0x2a0]
00000000005301a4	str	xzr, [x0, #0x298]
00000000005301a8	movi.2d	v0, #0000000000000000
00000000005301ac	stp	q0, q0, [x8]
00000000005301b0	stp	q0, q0, [x8, #0x20]
00000000005301b4	stp	q0, q0, [x8, #0x40]
00000000005301b8	str	x9, [x0, #0x288]
00000000005301bc	str	xzr, [x0, #0x2b0]
00000000005301c0	str	xzr, [x0, #0x2a8]
00000000005301c4	mov	w8, #0x1
00000000005301c8	strh	w8, [x0, #0x2b8]
00000000005301cc	ldp	x29, x30, [sp], #0x10
00000000005301d0	ret
```

### `MDLMolFile::MDLMolFile(bool, MDLReadESCMode, MDLWriteESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN10MDLMolFileC1Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000005301d4	stp	x29, x30, [sp, #-0x10]!
00000000005301d8	mov	x29, sp
00000000005301dc	bl	__ZN10MDLConnTabC2Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
00000000005301e0	adrp	x8, 1170 ; 0x9c2000
00000000005301e4	add	x8, x8, #0x2e0
00000000005301e8	add	x8, x8, #0x10
00000000005301ec	str	x8, [x0]
00000000005301f0	add	x8, x0, #0x228
00000000005301f4	add	x9, x0, #0x290
00000000005301f8	str	xzr, [x0, #0x290]
00000000005301fc	str	xzr, [x0, #0x2a0]
0000000000530200	str	xzr, [x0, #0x298]
0000000000530204	movi.2d	v0, #0000000000000000
0000000000530208	stp	q0, q0, [x8]
000000000053020c	stp	q0, q0, [x8, #0x20]
0000000000530210	stp	q0, q0, [x8, #0x40]
0000000000530214	str	x9, [x0, #0x288]
0000000000530218	str	xzr, [x0, #0x2b0]
000000000053021c	str	xzr, [x0, #0x2a8]
0000000000530220	mov	w8, #0x1
0000000000530224	strh	w8, [x0, #0x2b8]
0000000000530228	ldp	x29, x30, [sp], #0x10
000000000053022c	ret
```

### `MDLMolFile::GetProgramName() const`

- **符号原名**：`__ZNK10MDLMolFile14GetProgramNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000017cbe4	ldrsb	w9, [x0, #0x257]
000000000017cbe8	tbnz	w9, #0x1f, 0x17cc04
000000000017cbec	add	x9, x0, #0x240
000000000017cbf0	ldr	q0, [x9]
000000000017cbf4	str	q0, [x8]
000000000017cbf8	ldr	x9, [x9, #0x10]
000000000017cbfc	str	x9, [x8, #0x10]
000000000017cc00	ret
000000000017cc04	ldr	x1, [x0, #0x240]
000000000017cc08	ldr	x2, [x0, #0x248]
000000000017cc0c	mov	x0, x8
000000000017cc10	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MDLMolFile::~MDLMolFile()`

- **符号原名**：`__ZN10MDLMolFileD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000017cb9c	stp	x29, x30, [sp, #-0x10]!
000000000017cba0	mov	x29, sp
000000000017cba4	bl	__ZN10MDLMolFileD2Ev
000000000017cba8	ldp	x29, x30, [sp], #0x10
000000000017cbac	b	0x889280 ; symbol stub for: __ZdlPv
```


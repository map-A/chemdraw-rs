# 类反汇编规范：`ccAbasTargetInfo`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：52

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAbasTargetInfo::ccAbasTargetInfo()` | 395 | Complex |
| `ccAbasTargetInfo::ccAbasTargetInfo()` | 1 | Trivial/Inline |
| `ccAbasTargetInfo::~ccAbasTargetInfo()` | 219 | Complex |
| `ccAbasTargetInfo::~ccAbasTargetInfo()` | 1 | Trivial/Inline |
| `ccAbasTargetInfo::SetDirtyFlags(bool)` | 6 | Medium |
| `ccAbasTargetInfo::ThrowIfUnreadableVersion(unsigned short)` | 187 | Complex |
| `ccAbasTargetInfo::UseMol(ccMoleculeOrReaction const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, unsigned short, unsigned short)` | 222 | Complex |
| `ccAbasTargetInfo::FillArrays_Cc(std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&)` | 2664 | Complex |
| `ccAbasTargetInfo::ReckonMolecularFormulaCorrection()` | 143 | Complex |
| `ccAbasTargetInfo::ZeroAndAllocRxnArrays(int)` | 42 | Complex |
| `ccAbasTargetInfo::FillRxnArrays()` | 596 | Complex |
| `ccAbasTargetInfo::ZeroArrays_Cc()` | 214 | Complex |
| `ccAbasTargetInfo::ZeroArrays_NonIndexedParts_Cc()` | 59 | Complex |
| `ccAbasTargetInfo::ExtendArrays_Cc(int, int)` | 146 | Complex |
| `ccAbasTargetInfo::FillCoordinates_Cc()` | 69 | Complex |
| `ccAbasTargetInfo::DeriveCyclicFlags()` | 90 | Complex |
| `ccAbasTargetInfo::IndeterminateImplicitHydrogensOnBond(int) const` | 20 | Medium |
| `ccAbasTargetInfo::IndeterminateImplicitHydrogensOnAtom(int) const` | 66 | Complex |
| `ccAbasTargetInfo::Dump() const` | 1582 | Complex |
| `ccAbasTargetInfo::MakeFormula(ccFormula&) const` | 804 | Complex |
| `ccAbasTargetInfo::GetFullVersionAsString() const` | 55 | Complex |
| `ccAbasTargetInfo::GetAtomsStereo_GS(int) const` | 4 | Trivial/Inline |
| `ccAbasTargetInfo::GetAtomsStereo_ST(int) const` | 6 | Medium |
| `ccAbasTargetInfo::GetXYZ(int) const` | 23 | Medium |
| `ccAbasTargetInfo::GetRingBondCount(int) const` | 32 | Medium |
| `ccAbasTargetInfo::GetLinkNodeRepeatCount(int) const` | 31 | Medium |
| `ccAbasTargetInfo::GetBondsStereo_GS(int) const` | 4 | Trivial/Inline |
| `ccAbasTargetInfo::GetBondsStereo_ST(int) const` | 6 | Medium |
| `ccAbasTargetInfo::BuildMol() const` | 638 | Complex |
| `ccAbasTargetInfo::BuildMol_Priv_Cc(ccMolecule*) const` | 518 | Complex |
| `ccAbasTargetInfo::NumImplicitH(int) const` | 51 | Complex |
| `ccAbasTargetInfo::FindBond(int, int) const` | 23 | Medium |
| `ccAbasTargetInfo::AtomsAreFeatureless(std::__1::vector<int, std::__1::allocator<int>>&) const` | 95 | Complex |
| `ccAbasTargetInfo::SumOfBondOrdersToAtom(int) const` | 22 | Medium |
| `ccAbasTargetInfo::SumOfExplicitBondOrdersToAtom(int, bool*) const` | 182 | Complex |
| `ccAbasTargetInfo::NumFrags() const` | 115 | Complex |
| `ccAbasTargetInfo::IsAlkyl(int, int, int) const` | 48 | Complex |
| `ccAbasTargetInfo::IsAliphatic(int, int, int) const` | 48 | Complex |
| `ccAbasTargetInfo::HasStoichiometry() const` | 31 | Medium |
| `ccAbasTargetInfo::GetStoichiometryOfAtom(int) const` | 2 | Trivial/Inline |
| `ccAbasTargetInfo::IsVariableAtom(int) const` | 25 | Medium |
| `ccAbasTargetInfo::IsVariableBond(int) const` | 13 | Medium |
| `ccAbasTargetInfo::GetAtomsVarAttachments(int) const` | 23 | Medium |
| `ccAbasTargetInfo::Serialize_out(ccMoleculeOrReaction const*, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, bool, bool, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*) const` | 26 | Medium |
| `ccAbasTargetInfo::Serialize_out(ccMoleculeOrReaction const*, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, bool, bool, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&) const` | 1170 | Complex |
| `ccAbasTargetInfo::Pack_HCount(ccStreamPacker&, int, bool) const` | 77 | Complex |
| `ccAbasTargetInfo::Serialize_in(void const*, int, bool, bool, unsigned short, ccErr**)` | 577 | Complex |
| `ccAbasTargetInfo::Compute_Alpha_Sets()` | 57 | Complex |
| `ccAbasTargetInfo::Unpack_HCount(ccStreamUnpacker&, int)` | 49 | Complex |
| `ccAbasTargetInfo::Path_AA(int, ccSet const&) const` | 104 | Complex |
| `ccAbasTargetInfo::Path_BB(int, ccSet const&) const` | 108 | Complex |
| `ccAbasTargetInfo::Alpha_BB(int) const` | 68 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAbasTargetInfo::FillArrays_Cc(std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&)`

- **符号原名**：`__ZN16ccAbasTargetInfo13FillArrays_CcERNSt3__13mapIPK10ccMoleculeNS0_6vectorIiNS0_9allocatorIiEEEENS0_4lessIS4_EENS6_INS0_4pairIKS4_S8_EEEEEESG_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2664 行

```asm
0000000000675950	stp	d9, d8, [sp, #-0x70]!
0000000000675954	stp	x28, x27, [sp, #0x10]
0000000000675958	stp	x26, x25, [sp, #0x20]
000000000067595c	stp	x24, x23, [sp, #0x30]
0000000000675960	stp	x22, x21, [sp, #0x40]
0000000000675964	stp	x20, x19, [sp, #0x50]
0000000000675968	stp	x29, x30, [sp, #0x60]
000000000067596c	add	x29, sp, #0x60
0000000000675970	sub	sp, sp, #0x590
0000000000675974	str	x2, [sp, #0x70]
0000000000675978	str	x1, [sp, #0xa8]
000000000067597c	mov	x19, x0
0000000000675980	bl	__ZN16ccAbasTargetInfo13ZeroArrays_CcEv
0000000000675984	add	x8, x19, #0x790
0000000000675988	str	x8, [sp, #0x50]
000000000067598c	ldr	x0, [x19, #0x790]
0000000000675990	ldr	x8, [x0]
0000000000675994	ldr	x8, [x8, #0x130]
0000000000675998	blr	x8
000000000067599c	mov	x20, x0
00000000006759a0	ldr	x0, [x19, #0x790]
00000000006759a4	ldr	x8, [x0]
00000000006759a8	ldr	x8, [x8, #0x138]
00000000006759ac	blr	x8
00000000006759b0	mov	x2, x0
00000000006759b4	mov	x0, x19
00000000006759b8	mov	x1, x20
00000000006759bc	bl	__ZN16ccAbasTargetInfo15ExtendArrays_CcEii
00000000006759c0	add	x22, x19, #0x660
00000000006759c4	mov	x0, x22
00000000006759c8	mov	w1, #0x0
00000000006759cc	mov	w2, #0x0
00000000006759d0	mov	w3, #0x1
00000000006759d4	bl	__ZN10ccSetArray6ResizeEiib
00000000006759d8	add	x23, x19, #0x698
00000000006759dc	mov	x0, x23
00000000006759e0	mov	w1, #0x0
00000000006759e4	mov	w2, #0x0
00000000006759e8	mov	w3, #0x1
00000000006759ec	bl	__ZN10ccSetArray6ResizeEiib
00000000006759f0	mov	x0, x19
00000000006759f4	bl	__ZN16ccAbasTargetInfo18FillCoordinates_CcEv
00000000006759f8	ldr	x8, [x19, #0x790]
00000000006759fc	add	x1, x8, #0x18
0000000000675a00	add	x0, x19, #0x718
0000000000675a04	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000675a08	ldrh	w8, [x19, #0x730]
0000000000675a0c	str	w8, [sp, #0x58]
0000000000675a10	ldr	x0, [x19, #0x790]
0000000000675a14	ldr	x8, [x0]
0000000000675a18	ldr	x8, [x8, #0xd0]
0000000000675a1c	mov	x1, #0x0
0000000000675a20	blr	x8
0000000000675a24	stur	x0, [x29, #-0x80]
0000000000675a28	cbz	x0, 0x675b68
0000000000675a2c	mov	x24, #0x0
0000000000675a30	mov	x25, #0x0
0000000000675a34	sub	x26, x29, #0x80
0000000000675a38	adrp	x20, 815 ; 0x9a4000
0000000000675a3c	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000675a40	str	x26, [sp, #0x2f8]
0000000000675a44	sub	x1, x29, #0x80
0000000000675a48	add	x3, sp, #0x2f8
0000000000675a4c	add	x4, sp, #0xb0
0000000000675a50	ldr	x0, [sp, #0xa8]
0000000000675a54	mov	x2, x20
0000000000675a58	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000675a5c	add	x21, x0, #0x28
0000000000675a60	ldur	x0, [x29, #-0x80]
0000000000675a64	ldr	x8, [x0]
0000000000675a68	ldr	x8, [x8, #0x130]
0000000000675a6c	blr	x8
0000000000675a70	sxtw	x1, w0
0000000000675a74	mov	x0, x21
0000000000675a78	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
0000000000675a7c	ldur	x0, [x29, #-0x80]
0000000000675a80	ldr	x8, [x0]
0000000000675a84	ldr	x8, [x8, #0x130]
0000000000675a88	blr	x8
0000000000675a8c	cmp	w0, #0x1
0000000000675a90	b.lt	0x675ac4
0000000000675a94	mov	x27, #0x0
0000000000675a98	add	w8, w24, w27
0000000000675a9c	ldr	x9, [x21]
0000000000675aa0	str	w8, [x9, x27, lsl #2]
0000000000675aa4	add	x27, x27, #0x1
0000000000675aa8	ldur	x0, [x29, #-0x80]
0000000000675aac	ldr	x8, [x0]
0000000000675ab0	ldr	x8, [x8, #0x130]
0000000000675ab4	blr	x8
0000000000675ab8	cmp	x27, w0, sxtw
0000000000675abc	b.lt	0x675a98
0000000000675ac0	add	w24, w24, w27
0000000000675ac4	str	x26, [sp, #0x2f8]
0000000000675ac8	sub	x1, x29, #0x80
0000000000675acc	add	x3, sp, #0x2f8
0000000000675ad0	add	x4, sp, #0xb0
0000000000675ad4	ldr	x0, [sp, #0x70]
0000000000675ad8	mov	x2, x20
0000000000675adc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000675ae0	add	x21, x0, #0x28
0000000000675ae4	ldur	x0, [x29, #-0x80]
0000000000675ae8	ldr	x8, [x0]
0000000000675aec	ldr	x8, [x8, #0x138]
0000000000675af0	blr	x8
0000000000675af4	sxtw	x1, w0
0000000000675af8	mov	x0, x21
0000000000675afc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
0000000000675b00	ldur	x0, [x29, #-0x80]
0000000000675b04	ldr	x8, [x0]
0000000000675b08	ldr	x8, [x8, #0x138]
0000000000675b0c	blr	x8
0000000000675b10	cmp	w0, #0x1
0000000000675b14	b.lt	0x675b48
0000000000675b18	mov	x27, #0x0
0000000000675b1c	add	w8, w25, w27
0000000000675b20	ldr	x9, [x21]
0000000000675b24	str	w8, [x9, x27, lsl #2]
0000000000675b28	add	x27, x27, #0x1
0000000000675b2c	ldur	x0, [x29, #-0x80]
0000000000675b30	ldr	x8, [x0]
0000000000675b34	ldr	x8, [x8, #0x138]
0000000000675b38	blr	x8
0000000000675b3c	cmp	x27, w0, sxtw
0000000000675b40	b.lt	0x675b1c
0000000000675b44	add	w25, w25, w27
0000000000675b48	ldr	x8, [sp, #0x50]
0000000000675b4c	ldr	x0, [x8]
0000000000675b50	ldur	x1, [x29, #-0x80]
0000000000675b54	ldr	x8, [x0]
0000000000675b58	ldr	x8, [x8, #0xd0]
0000000000675b5c	blr	x8
0000000000675b60	stur	x0, [x29, #-0x80]
0000000000675b64	cbnz	x0, 0x675a40
0000000000675b68	ldr	x8, [sp, #0x50]
0000000000675b6c	ldr	x0, [x8]
0000000000675b70	ldr	x8, [x0]
0000000000675b74	ldr	x8, [x8, #0xd0]
0000000000675b78	mov	x1, #0x0
0000000000675b7c	blr	x8
0000000000675b80	stur	x0, [x29, #-0x80]
0000000000675b84	cbz	x0, 0x675ee0
0000000000675b88	mov	w21, #0x0
0000000000675b8c	add	x25, x19, #0x5c8
0000000000675b90	add	x8, sp, #0x2f8
0000000000675b94	add	x10, x8, #0x58
0000000000675b98	add	x9, x8, #0xb0
0000000000675b9c	stp	x9, x10, [sp, #0x98]
0000000000675ba0	add	x26, x8, #0x108
0000000000675ba4	add	x27, x8, #0x160
0000000000675ba8	add	x28, x8, #0x1b8
0000000000675bac	add	x20, x8, #0x210
0000000000675bb0	add	x8, x19, #0x570
0000000000675bb4	str	x8, [sp, #0x68]
0000000000675bb8	str	x25, [sp, #0x80]
0000000000675bbc	mov	w1, #0x0
0000000000675bc0	bl	__ZNK10ccMolecule19GetTautomerAnalysisEb
0000000000675bc4	mov	x24, x0
0000000000675bc8	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
0000000000675bcc	cbz	w21, 0x675e74
0000000000675bd0	str	w21, [sp, #0x78]
0000000000675bd4	ldp	x9, x8, [x0]
0000000000675bd8	sub	x8, x8, x9
0000000000675bdc	asr	x8, x8, #3
0000000000675be0	mov	x9, #0x16af
0000000000675be4	movk	x9, #0x6137, lsl #16
0000000000675be8	movk	x9, #0x577e, lsl #32
0000000000675bec	movk	x9, #0x9b8b, lsl #48
0000000000675bf0	mul	x1, x8, x9
0000000000675bf4	mov	x0, x25
0000000000675bf8	bl	__ZNSt3__16vectorI18ccTautomericRegionNS_9allocatorIS1_EEE7reserveEm
0000000000675bfc	sub	x21, x29, #0x80
0000000000675c00	str	x21, [sp, #0x2f8]
0000000000675c04	sub	x1, x29, #0x80
0000000000675c08	add	x3, sp, #0x2f8
0000000000675c0c	add	x4, sp, #0xb0
0000000000675c10	ldr	x0, [sp, #0xa8]
0000000000675c14	adrp	x25, 815 ; 0x9a4000
0000000000675c18	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000675c1c	mov	x2, x25
0000000000675c20	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000675c24	str	x0, [sp, #0x60]
0000000000675c28	str	x21, [sp, #0x2f8]
0000000000675c2c	sub	x1, x29, #0x80
0000000000675c30	add	x3, sp, #0x2f8
0000000000675c34	add	x4, sp, #0xb0
0000000000675c38	ldr	x0, [sp, #0x70]
0000000000675c3c	mov	x2, x25
0000000000675c40	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000675c44	add	x8, x0, #0x28
0000000000675c48	str	x8, [sp, #0x90]
0000000000675c4c	mov	x0, x24
0000000000675c50	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
0000000000675c54	ldr	x21, [x0]
0000000000675c58	str	x24, [sp, #0x88]
0000000000675c5c	mov	x0, x24
0000000000675c60	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
0000000000675c64	ldr	x8, [x0, #0x8]
0000000000675c68	cmp	x21, x8
0000000000675c6c	b.eq	0x675e38
0000000000675c70	ldr	x8, [sp, #0x60]
0000000000675c74	add	x24, x8, #0x28
0000000000675c78	add	x0, sp, #0x2f8
0000000000675c7c	mov	x1, x21
0000000000675c80	mov	w2, #0x0
0000000000675c84	mov	w3, #0x0
0000000000675c88	bl	__ZN18ccTautomericRegionC1ERKS_ii
0000000000675c8c	add	x8, sp, #0xb0
0000000000675c90	add	x0, sp, #0x2f8
0000000000675c94	ldr	x1, [sp, #0x90]
0000000000675c98	mov	w2, #-0x1
0000000000675c9c	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
0000000000675ca0	add	x0, sp, #0x2f8
0000000000675ca4	add	x1, sp, #0xb0
0000000000675ca8	bl	__ZN5ccSetaSERKS_
0000000000675cac	add	x0, sp, #0xb0
0000000000675cb0	bl	__ZN5ccSetD1Ev
0000000000675cb4	add	x8, sp, #0xb0
0000000000675cb8	ldr	x25, [sp, #0xa0]
0000000000675cbc	mov	x0, x25
0000000000675cc0	mov	x1, x24
0000000000675cc4	mov	w2, #-0x1
0000000000675cc8	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
0000000000675ccc	add	x1, sp, #0xb0
0000000000675cd0	mov	x0, x25
0000000000675cd4	bl	__ZN5ccSetaSERKS_
0000000000675cd8	add	x0, sp, #0xb0
0000000000675cdc	bl	__ZN5ccSetD1Ev
0000000000675ce0	add	x8, sp, #0xb0
0000000000675ce4	ldr	x25, [sp, #0x98]
0000000000675ce8	mov	x0, x25
0000000000675cec	mov	x1, x24
0000000000675cf0	mov	w2, #-0x1
0000000000675cf4	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
0000000000675cf8	add	x1, sp, #0xb0
0000000000675cfc	mov	x0, x25
0000000000675d00	bl	__ZN5ccSetaSERKS_
0000000000675d04	add	x0, sp, #0xb0
0000000000675d08	bl	__ZN5ccSetD1Ev
0000000000675d0c	add	x8, sp, #0xb0
0000000000675d10	mov	x0, x26
0000000000675d14	mov	x1, x24
0000000000675d18	mov	w2, #-0x1
0000000000675d1c	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
0000000000675d20	add	x1, sp, #0xb0
0000000000675d24	mov	x0, x26
0000000000675d28	bl	__ZN5ccSetaSERKS_
0000000000675d2c	add	x0, sp, #0xb0
0000000000675d30	bl	__ZN5ccSetD1Ev
0000000000675d34	add	x8, sp, #0xb0
; ... (truncated 2414 instructions)
```

### `ccAbasTargetInfo::Dump() const`

- **符号原名**：`__ZNK16ccAbasTargetInfo4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1582 行

```asm
0000000000679af0	stp	x28, x27, [sp, #-0x60]!
0000000000679af4	stp	x26, x25, [sp, #0x10]
0000000000679af8	stp	x24, x23, [sp, #0x20]
0000000000679afc	stp	x22, x21, [sp, #0x30]
0000000000679b00	stp	x20, x19, [sp, #0x40]
0000000000679b04	stp	x29, x30, [sp, #0x50]
0000000000679b08	add	x29, sp, #0x50
0000000000679b0c	sub	sp, sp, #0x1a0
0000000000679b10	mov	x19, x0
0000000000679b14	add	x0, sp, #0xa8
0000000000679b18	bl	__ZN9ccFormulaC1Ev
0000000000679b1c	add	x1, sp, #0xa8
0000000000679b20	mov	x0, x19
0000000000679b24	bl	__ZNK16ccAbasTargetInfo11MakeFormulaER9ccFormula
0000000000679b28	adrp	x20, 892 ; 0x9f5000
0000000000679b2c	add	x20, x20, #0x968
0000000000679b30	adrp	x1, 705 ; 0x93a000
0000000000679b34	add	x1, x1, #0x265 ; literal pool for: "--- MolStorage v. "
0000000000679b38	mov	x0, x20
0000000000679b3c	bl	__ZN8ccOutputlsEPKc
0000000000679b40	mov	x21, x0
0000000000679b44	add	x22, sp, #0x38
0000000000679b48	add	x8, sp, #0x38
0000000000679b4c	mov	x0, x19
0000000000679b50	bl	__ZNK16ccAbasTargetInfo22GetFullVersionAsStringEv
0000000000679b54	ldrsb	w8, [sp, #0x4f]
0000000000679b58	ldr	x9, [sp, #0x38]
0000000000679b5c	cmp	w8, #0x0
0000000000679b60	csel	x1, x9, x22, lt
0000000000679b64	mov	x0, x21
0000000000679b68	bl	__ZN8ccOutputlsEPKc
0000000000679b6c	adrp	x1, 705 ; 0x93a000
0000000000679b70	add	x1, x1, #0x278 ; literal pool for: " ---"
0000000000679b74	bl	__ZN8ccOutputlsEPKc
0000000000679b78	ldrsb	w8, [sp, #0x4f]
0000000000679b7c	tbz	w8, #0x1f, 0x679b88
0000000000679b80	ldr	x0, [sp, #0x38]
0000000000679b84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000679b88	ldrsb	w8, [x19, #0x72f]
0000000000679b8c	tbnz	w8, #0x1f, 0x679b9c
0000000000679b90	and	x8, x8, #0xff
0000000000679b94	cbnz	x8, 0x679ba4
0000000000679b98	b	0x679c3c
0000000000679b9c	ldr	x8, [x19, #0x720]
0000000000679ba0	cbz	x8, 0x679c3c
0000000000679ba4	adrp	x0, 892 ; 0x9f5000
0000000000679ba8	add	x0, x0, #0x968
0000000000679bac	adrp	x1, 705 ; 0x93a000
0000000000679bb0	add	x1, x1, #0x27d ; literal pool for: "   Name = \""
0000000000679bb4	bl	__ZN8ccOutputlsEPKc
0000000000679bb8	add	x8, x19, #0x718
0000000000679bbc	ldrsb	w9, [x19, #0x72f]
0000000000679bc0	ldr	x10, [x19, #0x718]
0000000000679bc4	cmp	w9, #0x0
0000000000679bc8	csel	x1, x10, x8, lt
0000000000679bcc	bl	__ZN8ccOutputlsEPKc
0000000000679bd0	adrp	x1, 668 ; 0x915000
0000000000679bd4	add	x1, x1, #0x2e4 ; literal pool for: "\""
0000000000679bd8	bl	__ZN8ccOutputlsEPKc
0000000000679bdc	mov	x21, x0
0000000000679be0	ldr	w8, [x0, #0x74]
0000000000679be4	cbnz	w8, 0x679c3c
0000000000679be8	ldr	x8, [x21, #0x78]!
0000000000679bec	ldur	x8, [x8, #-0x18]
0000000000679bf0	add	x0, x21, x8
0000000000679bf4	add	x8, sp, #0x38
0000000000679bf8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000679bfc	adrp	x1, 811 ; 0x9a4000
0000000000679c00	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000679c04	add	x0, sp, #0x38
0000000000679c08	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000679c0c	ldr	x8, [x0]
0000000000679c10	ldr	x8, [x8, #0x38]
0000000000679c14	mov	w1, #0xa
0000000000679c18	blr	x8
0000000000679c1c	mov	x22, x0
0000000000679c20	add	x0, sp, #0x38
0000000000679c24	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000679c28	mov	x0, x21
0000000000679c2c	mov	x1, x22
0000000000679c30	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000679c34	mov	x0, x21
0000000000679c38	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000679c3c	ldr	w8, [x20, #0x74]
0000000000679c40	cbnz	w8, 0x679ca0
0000000000679c44	mov	x8, x20
0000000000679c48	ldr	x9, [x8, #0x78]!
0000000000679c4c	ldur	x9, [x9, #-0x18]
0000000000679c50	add	x0, x8, x9
0000000000679c54	add	x8, sp, #0x38
0000000000679c58	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000679c5c	adrp	x1, 811 ; 0x9a4000
0000000000679c60	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000679c64	add	x0, sp, #0x38
0000000000679c68	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000679c6c	ldr	x8, [x0]
0000000000679c70	ldr	x8, [x8, #0x38]
0000000000679c74	mov	w1, #0xa
0000000000679c78	blr	x8
0000000000679c7c	mov	x21, x0
0000000000679c80	add	x0, sp, #0x38
0000000000679c84	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000679c88	add	x20, x20, #0x78
0000000000679c8c	mov	x0, x20
0000000000679c90	mov	x1, x21
0000000000679c94	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000679c98	mov	x0, x20
0000000000679c9c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000679ca0	adrp	x0, 892 ; 0x9f5000
0000000000679ca4	add	x0, x0, #0x968
0000000000679ca8	adrp	x1, 705 ; 0x93a000
0000000000679cac	add	x1, x1, #0x289 ; literal pool for: "Has Atom Stereo = "
0000000000679cb0	bl	__ZN8ccOutputlsEPKc
0000000000679cb4	ldr	w8, [x19, #0x45c]
0000000000679cb8	tst	w8, #0x10
0000000000679cbc	mov	w8, #0x54
0000000000679cc0	mov	w9, #0x46
0000000000679cc4	csel	w1, w9, w8, eq
0000000000679cc8	bl	__ZN8ccOutputlsEc
0000000000679ccc	adrp	x1, 705 ; 0x93a000
0000000000679cd0	add	x1, x1, #0x29c ; literal pool for: ";  Has Bond Stereo = "
0000000000679cd4	bl	__ZN8ccOutputlsEPKc
0000000000679cd8	add	x20, x19, #0x45c
0000000000679cdc	ldr	w8, [x20]
0000000000679ce0	tst	w8, #0x20
0000000000679ce4	mov	w8, #0x54
0000000000679ce8	mov	w9, #0x46
0000000000679cec	csel	w1, w9, w8, eq
0000000000679cf0	bl	__ZN8ccOutputlsEc
0000000000679cf4	adrp	x1, 705 ; 0x93a000
0000000000679cf8	add	x1, x1, #0x2b2 ; literal pool for: "  flags = "
0000000000679cfc	bl	__ZN8ccOutputlsEPKc
0000000000679d00	ldr	w1, [x20]
0000000000679d04	bl	__ZN8ccOutputlsEj
0000000000679d08	adrp	x1, 670 ; 0x917000
0000000000679d0c	add	x1, x1, #0x12b ; literal pool for: " ("
0000000000679d10	bl	__ZN8ccOutputlsEPKc
0000000000679d14	mov	x21, x0
0000000000679d18	add	x22, sp, #0x38
0000000000679d1c	add	x8, sp, #0x38
0000000000679d20	mov	x0, x20
0000000000679d24	bl	__ZNK10ccMolFlags4TextEv
0000000000679d28	ldrsb	w8, [sp, #0x4f]
0000000000679d2c	ldr	x9, [sp, #0x38]
0000000000679d30	cmp	w8, #0x0
0000000000679d34	csel	x1, x9, x22, lt
0000000000679d38	mov	x0, x21
0000000000679d3c	bl	__ZN8ccOutputlsEPKc
0000000000679d40	adrp	x1, 669 ; 0x916000
0000000000679d44	add	x1, x1, #0x395 ; literal pool for: ")"
0000000000679d48	bl	__ZN8ccOutputlsEPKc
0000000000679d4c	mov	x20, x0
0000000000679d50	ldr	w8, [x0, #0x74]
0000000000679d54	cbnz	w8, 0x679dac
0000000000679d58	ldr	x8, [x20, #0x78]!
0000000000679d5c	ldur	x8, [x8, #-0x18]
0000000000679d60	add	x0, x20, x8
0000000000679d64	add	x8, sp, #0x90
0000000000679d68	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000679d6c	adrp	x1, 811 ; 0x9a4000
0000000000679d70	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000679d74	add	x0, sp, #0x90
0000000000679d78	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000679d7c	ldr	x8, [x0]
0000000000679d80	ldr	x8, [x8, #0x38]
0000000000679d84	mov	w1, #0xa
0000000000679d88	blr	x8
0000000000679d8c	mov	x21, x0
0000000000679d90	add	x0, sp, #0x90
0000000000679d94	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000679d98	mov	x0, x20
0000000000679d9c	mov	x1, x21
0000000000679da0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000679da4	mov	x0, x20
0000000000679da8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000679dac	ldrsb	w8, [sp, #0x4f]
0000000000679db0	tbz	w8, #0x1f, 0x679dbc
0000000000679db4	ldr	x0, [sp, #0x38]
0000000000679db8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000679dbc	adrp	x0, 892 ; 0x9f5000
0000000000679dc0	add	x0, x0, #0x968
0000000000679dc4	adrp	x1, 705 ; 0x93a000
0000000000679dc8	add	x1, x1, #0x2bd ; literal pool for: "MF = "
0000000000679dcc	bl	__ZN8ccOutputlsEPKc
0000000000679dd0	mov	x20, x0
0000000000679dd4	add	x0, sp, #0xa8
0000000000679dd8	mov	w1, #0x1
0000000000679ddc	mov	x2, #0x0
0000000000679de0	bl	__ZNK9ccFormula10GetFormulaEbPNSt3__16vectorIhNS0_9allocatorIhEEEE
0000000000679de4	ldrsb	w8, [x0, #0x17]
0000000000679de8	ldr	x9, [x0]
0000000000679dec	cmp	w8, #0x0
0000000000679df0	csel	x1, x9, x0, lt
0000000000679df4	mov	x0, x20
0000000000679df8	bl	__ZN8ccOutputlsEPKc
0000000000679dfc	mov	x20, x0
0000000000679e00	ldr	w8, [x0, #0x74]
0000000000679e04	cbnz	w8, 0x679e5c
0000000000679e08	ldr	x8, [x20, #0x78]!
0000000000679e0c	ldur	x8, [x8, #-0x18]
0000000000679e10	add	x0, x20, x8
0000000000679e14	add	x8, sp, #0x38
0000000000679e18	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000679e1c	adrp	x1, 811 ; 0x9a4000
0000000000679e20	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000679e24	add	x0, sp, #0x38
0000000000679e28	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000679e2c	ldr	x8, [x0]
0000000000679e30	ldr	x8, [x8, #0x38]
0000000000679e34	mov	w1, #0xa
0000000000679e38	blr	x8
0000000000679e3c	mov	x21, x0
0000000000679e40	add	x0, sp, #0x38
0000000000679e44	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000679e48	mov	x0, x20
0000000000679e4c	mov	x1, x21
0000000000679e50	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000679e54	mov	x0, x20
0000000000679e58	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000679e5c	adrp	x0, 892 ; 0x9f5000
0000000000679e60	add	x0, x0, #0x968
0000000000679e64	adrp	x1, 705 ; 0x93a000
0000000000679e68	add	x1, x1, #0x2c3 ; literal pool for: "             G/S  V-Hydrogens--"
0000000000679e6c	bl	__ZN8ccOutputlsEPKc
0000000000679e70	mov	x20, x0
0000000000679e74	ldr	w8, [x0, #0x74]
0000000000679e78	cbnz	w8, 0x679ed0
0000000000679e7c	ldr	x8, [x20, #0x78]!
0000000000679e80	ldur	x8, [x8, #-0x18]
0000000000679e84	add	x0, x20, x8
0000000000679e88	add	x8, sp, #0x38
0000000000679e8c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000679e90	adrp	x1, 811 ; 0x9a4000
0000000000679e94	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000679e98	add	x0, sp, #0x38
0000000000679e9c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000679ea0	ldr	x8, [x0]
0000000000679ea4	ldr	x8, [x8, #0x38]
0000000000679ea8	mov	w1, #0xa
0000000000679eac	blr	x8
0000000000679eb0	mov	x21, x0
0000000000679eb4	add	x0, sp, #0x38
0000000000679eb8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000679ebc	mov	x0, x20
0000000000679ec0	mov	x1, x21
0000000000679ec4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000679ec8	mov	x0, x20
0000000000679ecc	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000679ed0	adrp	x0, 892 ; 0x9f5000
0000000000679ed4	add	x0, x0, #0x968
; ... (truncated 1332 instructions)
```

### `ccAbasTargetInfo::Serialize_out(ccMoleculeOrReaction const*, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, bool, bool, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo13Serialize_outEPK20ccMoleculeOrReactionRNSt3__16vectorIhNS3_9allocatorIhEEEEbbRNS3_3mapIPK10ccMoleculeNS4_IiNS5_IiEEEENS3_4lessISC_EENS5_INS3_4pairIKSC_SE_EEEEEESM_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1170 行

```asm
000000000067e40c	stp	x28, x27, [sp, #-0x60]!
000000000067e410	stp	x26, x25, [sp, #0x10]
000000000067e414	stp	x24, x23, [sp, #0x20]
000000000067e418	stp	x22, x21, [sp, #0x30]
000000000067e41c	stp	x20, x19, [sp, #0x40]
000000000067e420	stp	x29, x30, [sp, #0x50]
000000000067e424	add	x29, sp, #0x50
000000000067e428	sub	sp, sp, #0x370
000000000067e42c	stp	x5, x6, [sp, #0x8]
000000000067e430	mov	x23, x4
000000000067e434	str	w3, [sp, #0x24]
000000000067e438	str	x2, [sp]
000000000067e43c	mov	x22, x1
000000000067e440	mov	x21, x0
000000000067e444	ldrh	w8, [x0, #0x730]
000000000067e448	cmp	w8, #0x41
000000000067e44c	b.hi	0x67e45c
000000000067e450	adrp	x0, 700 ; 0x93a000
000000000067e454	add	x0, x0, #0x58c ; literal pool for: "ccAbti#1"
000000000067e458	bl	__ZN5ccErr5ThrowEPKcz
000000000067e45c	ldr	x8, [x21, #0x790]
000000000067e460	cmp	x8, #0x0
000000000067e464	ccmp	x8, x22, #0x4, ne
000000000067e468	b.eq	0x67e478
000000000067e46c	adrp	x0, 700 ; 0x93a000
000000000067e470	add	x0, x0, #0x595 ; literal pool for: "ccAbti#2"
000000000067e474	bl	__ZN5ccErr5ThrowEPKcz
000000000067e478	cbz	x22, 0x67e484
000000000067e47c	str	xzr, [sp, #0x18]
000000000067e480	b	0x67e494
000000000067e484	mov	x0, x21
000000000067e488	bl	__ZNK16ccAbasTargetInfo8BuildMolEv
000000000067e48c	mov	x22, x0
000000000067e490	str	x0, [sp, #0x18]
000000000067e494	ldr	x8, [x22]
000000000067e498	ldr	x8, [x8, #0x130]
000000000067e49c	mov	x0, x22
000000000067e4a0	blr	x8
000000000067e4a4	mov	x19, x0
000000000067e4a8	bl	__Z6ccGlobv
000000000067e4ac	ldr	w8, [x0, #0xc]
000000000067e4b0	cmp	w19, w8
000000000067e4b4	b.ls	0x67e590
000000000067e4b8	add	x0, sp, #0x260
000000000067e4bc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000067e4c0	adrp	x1, 700 ; 0x93a000
000000000067e4c4	add	x1, x1, #0x59e ; literal pool for: "Serialization of more than "
000000000067e4c8	add	x0, sp, #0x260
000000000067e4cc	mov	w2, #0x1b
000000000067e4d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000067e4d4	mov	x19, x0
000000000067e4d8	bl	__Z6ccGlobv
000000000067e4dc	ldr	w1, [x0, #0xc]
000000000067e4e0	mov	x0, x19
000000000067e4e4	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
000000000067e4e8	adrp	x1, 700 ; 0x93a000
000000000067e4ec	add	x1, x1, #0x5ba ; literal pool for: " atoms is not supported"
000000000067e4f0	mov	w2, #0x17
000000000067e4f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000067e4f8	add	x8, sp, #0x260
000000000067e4fc	add	x19, x8, #0x8
000000000067e500	add	x20, sp, #0x138
000000000067e504	add	x8, sp, #0x138
000000000067e508	mov	x0, x19
000000000067e50c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000067e510	ldrsb	w8, [sp, #0x14f]
000000000067e514	ldr	x9, [sp, #0x138]
000000000067e518	cmp	w8, #0x0
000000000067e51c	csel	x0, x9, x20, lt
000000000067e520	bl	__ZN5ccErr5ThrowEPKcz
000000000067e524	ldrsb	w8, [sp, #0x14f]
000000000067e528	tbz	w8, #0x1f, 0x67e534
000000000067e52c	ldr	x0, [sp, #0x138]
000000000067e530	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067e534	adrp	x20, 858 ; 0x9d8000
000000000067e538	add	x20, x20, #0x6c8
000000000067e53c	ldr	x8, [x20]
000000000067e540	str	x8, [sp, #0x260]
000000000067e544	ldr	x9, [x20, #0x18]
000000000067e548	ldur	x8, [x8, #-0x18]
000000000067e54c	add	x24, sp, #0x260
000000000067e550	str	x9, [x24, x8]
000000000067e554	adrp	x8, 858 ; 0x9d8000
000000000067e558	add	x8, x8, #0x750
000000000067e55c	add	x8, x8, #0x10
000000000067e560	str	x8, [sp, #0x268]
000000000067e564	ldrsb	w8, [sp, #0x2bf]
000000000067e568	tbz	w8, #0x1f, 0x67e574
000000000067e56c	ldr	x0, [sp, #0x2a8]
000000000067e570	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067e574	mov	x0, x19
000000000067e578	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000067e57c	add	x1, x20, #0x8
000000000067e580	add	x0, sp, #0x260
000000000067e584	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000067e588	add	x0, x24, #0x70
000000000067e58c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000067e590	add	x0, sp, #0x210
000000000067e594	bl	__ZN14ccStreamPackerC1Ev
000000000067e598	ldr	w8, [sp, #0x24]
000000000067e59c	cbz	w8, 0x67e7cc
000000000067e5a0	ldr	x8, [x22]
000000000067e5a4	ldr	x8, [x8, #0xd0]
000000000067e5a8	mov	x0, x22
000000000067e5ac	mov	x1, #0x0
000000000067e5b0	blr	x8
000000000067e5b4	mov	x25, x0
000000000067e5b8	mov	w26, #-0xbd
000000000067e5bc	mov	w27, #-0x803d
000000000067e5c0	cbz	x25, 0x67e7cc
000000000067e5c4	mov	x0, x25
000000000067e5c8	bl	__ZNK10ccMolecule9GetStereoEv
000000000067e5cc	mov	x28, x0
000000000067e5d0	mov	x0, x25
000000000067e5d4	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
000000000067e5d8	mov	x19, x0
000000000067e5dc	mov	x20, #0x0
000000000067e5e0	ldr	x8, [x25]
000000000067e5e4	ldr	x8, [x8, #0x130]
000000000067e5e8	mov	x0, x25
000000000067e5ec	blr	x8
000000000067e5f0	cmp	x20, w0, sxtw
000000000067e5f4	b.ge	0x67e6c8
000000000067e5f8	ldrh	w24, [x21, #0x730]
000000000067e5fc	ldr	x8, [x25]
000000000067e600	ldr	x8, [x8, #0x190]
000000000067e604	mov	x0, x25
000000000067e608	mov	x1, x20
000000000067e60c	blr	x8
000000000067e610	ldp	x8, x9, [x19, #0x8]
000000000067e614	sub	x9, x9, x8
000000000067e618	cmp	x20, x9, asr #2
000000000067e61c	b.hs	0x67e628
000000000067e620	ldr	w8, [x8, x20, lsl #2]
000000000067e624	b	0x67e62c
000000000067e628	mov	w8, #0x4
000000000067e62c	ldp	x9, x10, [x19, #0x20]
000000000067e630	sub	x10, x10, x9
000000000067e634	cmp	x20, x10, asr #2
000000000067e638	b.hs	0x67e650
000000000067e63c	ldr	w9, [x9, x20, lsl #2]
000000000067e640	and	w9, w9, #0xfffffffe
000000000067e644	cmp	w9, #0x6
000000000067e648	cset	w10, eq
000000000067e64c	b	0x67e654
000000000067e650	mov	w10, #0x0
000000000067e654	mov	w9, #0x0
000000000067e658	cmp	w24, #0x39
000000000067e65c	cset	w11, lo
000000000067e660	and	w10, w11, w10
000000000067e664	tbnz	w10, #0x0, 0x67e694
000000000067e668	mov	x10, x9
000000000067e66c	cbz	w8, 0x67e6a4
000000000067e670	ldp	x9, x10, [x28, #0x8]
000000000067e674	sub	x10, x10, x9
000000000067e678	cmp	x20, x10, asr #2
000000000067e67c	b.hs	0x67e69c
000000000067e680	ldr	w9, [x9, x20, lsl #2]
000000000067e684	cmp	w9, #0x0
000000000067e688	cset	w9, eq
000000000067e68c	lsl	w10, w9, #7
000000000067e690	b	0x67e6a0
000000000067e694	mov	x10, x9
000000000067e698	b	0x67e6a4
000000000067e69c	mov	w10, #0x0
000000000067e6a0	mov	x9, x8
000000000067e6a4	ldr	w8, [x0, #0x48]
000000000067e6a8	lsl	w9, w9, #2
000000000067e6ac	and	w8, w8, w26
000000000067e6b0	and	w9, w9, #0xffffff7f
000000000067e6b4	orr	w8, w10, w8
000000000067e6b8	orr	w8, w8, w9
000000000067e6bc	str	w8, [x0, #0x48]
000000000067e6c0	add	x20, x20, #0x1
000000000067e6c4	b	0x67e5e0
000000000067e6c8	mov	x20, #0x0
000000000067e6cc	ldr	x8, [x25]
000000000067e6d0	ldr	x8, [x8, #0x138]
000000000067e6d4	mov	x0, x25
000000000067e6d8	blr	x8
000000000067e6dc	cmp	x20, w0, sxtw
000000000067e6e0	b.ge	0x67e7b0
000000000067e6e4	ldrh	w24, [x21, #0x730]
000000000067e6e8	ldr	x8, [x25]
000000000067e6ec	ldr	x8, [x8, #0x1a0]
000000000067e6f0	mov	x0, x25
000000000067e6f4	mov	x1, x20
000000000067e6f8	blr	x8
000000000067e6fc	ldp	x8, x9, [x19, #0x198]
000000000067e700	sub	x9, x9, x8
000000000067e704	cmp	x20, x9, asr #2
000000000067e708	b.hs	0x67e714
000000000067e70c	ldr	w8, [x8, x20, lsl #2]
000000000067e710	b	0x67e718
000000000067e714	mov	w8, #0x4
000000000067e718	ldp	x9, x10, [x19, #0x1b0]
000000000067e71c	sub	x10, x10, x9
000000000067e720	cmp	x20, x10, asr #2
000000000067e724	b.hs	0x67e738
000000000067e728	ldr	w9, [x9, x20, lsl #2]
000000000067e72c	cmp	w9, #0x6
000000000067e730	cset	w10, eq
000000000067e734	b	0x67e73c
000000000067e738	mov	w10, #0x0
000000000067e73c	mov	w9, #0x0
000000000067e740	cmp	w24, #0x39
000000000067e744	cset	w11, lo
000000000067e748	and	w10, w11, w10
000000000067e74c	tbnz	w10, #0x0, 0x67e77c
000000000067e750	mov	x10, x9
000000000067e754	cbz	w8, 0x67e78c
000000000067e758	ldp	x9, x10, [x28, #0x198]
000000000067e75c	sub	x10, x10, x9
000000000067e760	cmp	x20, x10, asr #2
000000000067e764	b.hs	0x67e784
000000000067e768	ldr	w9, [x9, x20, lsl #2]
000000000067e76c	cmp	w9, #0x0
000000000067e770	cset	w9, eq
000000000067e774	lsl	w10, w9, #15
000000000067e778	b	0x67e788
000000000067e77c	mov	x10, x9
000000000067e780	b	0x67e78c
000000000067e784	mov	w10, #0x0
000000000067e788	mov	x9, x8
000000000067e78c	ldr	w8, [x0, #0x28]
000000000067e790	lsl	w9, w9, #2
000000000067e794	and	w8, w8, w27
000000000067e798	and	w9, w9, #0xffff7fff
000000000067e79c	orr	w8, w10, w8
000000000067e7a0	orr	w8, w8, w9
000000000067e7a4	str	w8, [x0, #0x28]
000000000067e7a8	add	x20, x20, #0x1
000000000067e7ac	b	0x67e6cc
000000000067e7b0	ldr	x8, [x22]
000000000067e7b4	ldr	x8, [x8, #0xd0]
000000000067e7b8	mov	x0, x22
000000000067e7bc	mov	x1, x25
000000000067e7c0	blr	x8
000000000067e7c4	mov	x25, x0
000000000067e7c8	b	0x67e5c0
000000000067e7cc	ldrh	w19, [x21, #0x730]
000000000067e7d0	adrp	x8, 873 ; 0x9e7000
000000000067e7d4	ldrh	w8, [x8, #0xe82]
000000000067e7d8	cmp	w19, #0x42
000000000067e7dc	ccmp	w8, w19, #0x0, hs
000000000067e7e0	b.hs	0x67e7f0
000000000067e7e4	adrp	x0, 700 ; 0x93a000
000000000067e7e8	add	x0, x0, #0x650 ; literal pool for: "ccAbti#v1"
000000000067e7ec	bl	__ZN5ccErr5ThrowEPKcz
000000000067e7f0	cmp	w19, #0x43
; ... (truncated 920 instructions)
```

### `ccAbasTargetInfo::MakeFormula(ccFormula&) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo11MakeFormulaER9ccFormula`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：804 行

```asm
000000000067b3a8	stp	d11, d10, [sp, #-0x80]!
000000000067b3ac	stp	d9, d8, [sp, #0x10]
000000000067b3b0	stp	x28, x27, [sp, #0x20]
000000000067b3b4	stp	x26, x25, [sp, #0x30]
000000000067b3b8	stp	x24, x23, [sp, #0x40]
000000000067b3bc	stp	x22, x21, [sp, #0x50]
000000000067b3c0	stp	x20, x19, [sp, #0x60]
000000000067b3c4	stp	x29, x30, [sp, #0x70]
000000000067b3c8	add	x29, sp, #0x70
000000000067b3cc	sub	sp, sp, #0x1c0
000000000067b3d0	mov	x21, x0
000000000067b3d4	adrp	x8, 809 ; 0x9a4000
000000000067b3d8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000067b3dc	ldr	x8, [x8]
000000000067b3e0	stur	x8, [x29, #-0x88]
000000000067b3e4	ldr	x8, [x1]
000000000067b3e8	ldr	x8, [x8, #0x10]
000000000067b3ec	str	x1, [sp, #0x20]
000000000067b3f0	mov	x0, x1
000000000067b3f4	blr	x8
000000000067b3f8	add	x0, sp, #0x58
000000000067b3fc	mov	w1, #-0x1
000000000067b400	bl	__ZN5ccSetC1Ei
000000000067b404	ldrh	w27, [x21]
000000000067b408	ldrh	w19, [x21, #0x2]
000000000067b40c	str	xzr, [sp, #0x50]
000000000067b410	ldr	x20, [x21, #0x398]
000000000067b414	ldr	x8, [x21, #0x3a0]
000000000067b418	cmp	x20, x8
000000000067b41c	b.eq	0x67b438
000000000067b420	ldr	x0, [x20]
000000000067b424	add	x1, sp, #0x50
000000000067b428	mov	x2, x27
000000000067b42c	bl	__ZL27CountStoichiometryRecursivePK18ccMoleculePropertyRNSt3__110unique_ptrINS2_6vectorIdNS2_9allocatorIdEEEENS2_14default_deleteIS7_EEEEi
000000000067b430	add	x20, x20, #0x8
000000000067b434	b	0x67b414
000000000067b438	cbz	w19, 0x67b4e4
000000000067b43c	mov	x20, #0x0
000000000067b440	str	xzr, [sp, #0x30]
000000000067b444	ldr	x22, [x21, #0x20]
000000000067b448	ldr	x24, [x21, #0x80]
000000000067b44c	mov	w25, #0x50
000000000067b450	ldrh	w8, [x24, x20, lsl #1]
000000000067b454	cmp	w8, #0x0
000000000067b458	ccmp	w8, #0x7, #0x4, ne
000000000067b45c	b.ne	0x67b4ac
000000000067b460	ldr	x26, [sp, #0x30]
000000000067b464	cbnz	x26, 0x67b480
000000000067b468	mov	w0, #0x58
000000000067b46c	bl	0x889298 ; symbol stub for: __Znwm
000000000067b470	mov	x23, x0
000000000067b474	mov	x1, x27
000000000067b478	bl	__ZN5ccSetC1Ei
000000000067b47c	mov	x26, x23
000000000067b480	ldr	x8, [x21, #0x98]
000000000067b484	ldrh	w1, [x8, x20, lsl #1]
000000000067b488	mov	x0, x26
000000000067b48c	mov	w2, #0x1
000000000067b490	bl	__ZN5ccSet6SetMemEib
000000000067b494	ldr	x8, [x21, #0xb0]
000000000067b498	ldrh	w1, [x8, x20, lsl #1]
000000000067b49c	mov	x0, x26
000000000067b4a0	mov	w2, #0x1
000000000067b4a4	bl	__ZN5ccSet6SetMemEib
000000000067b4a8	b	0x67b4cc
000000000067b4ac	ldrb	w8, [x22, x20]
000000000067b4b0	cmp	w8, #0x6
000000000067b4b4	b.ne	0x67b4c8
000000000067b4b8	ldr	x8, [x21, #0x2f0]
000000000067b4bc	ldr	w8, [x8, x25]
000000000067b4c0	cmn	w8, #0x1
000000000067b4c4	b.ne	0x67b460
000000000067b4c8	ldr	x26, [sp, #0x30]
000000000067b4cc	str	x26, [sp, #0x30]
000000000067b4d0	add	x20, x20, #0x1
000000000067b4d4	add	x25, x25, #0x58
000000000067b4d8	cmp	x19, x20
000000000067b4dc	b.ne	0x67b450
000000000067b4e0	b	0x67b4e8
000000000067b4e4	str	xzr, [sp, #0x30]
000000000067b4e8	add	x8, sp, #0x110
000000000067b4ec	movi.2d	v0, #0000000000000000
000000000067b4f0	stp	q0, q0, [x8, #0x70]
000000000067b4f4	stp	q0, q0, [x8, #0x50]
000000000067b4f8	stp	q0, q0, [x8, #0x30]
000000000067b4fc	stp	q0, q0, [x8, #0x10]
000000000067b500	str	q0, [x8]
000000000067b504	cbz	w27, 0x67b92c
000000000067b508	mov	x23, #0x0
000000000067b50c	mov	w28, #0x0
000000000067b510	ldr	x25, [x21, #0x8]
000000000067b514	ldr	x24, [x21, #0x4a8]
000000000067b518	add	x8, x21, #0x328
000000000067b51c	stp	x8, x27, [sp, #0x10]
000000000067b520	add	x9, x21, #0x698
000000000067b524	add	x8, x21, #0x660
000000000067b528	stp	x8, x9, [sp]
000000000067b52c	ldr	x20, [x21, #0x50]
000000000067b530	fmov	d9, #2.00000000
000000000067b534	fmov	d10, #1.00000000
000000000067b538	ldr	x8, [sp, #0x50]
000000000067b53c	fmov	d8, #1.00000000
000000000067b540	cbz	x8, 0x67b54c
000000000067b544	ldr	x8, [x8]
000000000067b548	ldr	d8, [x8, x23, lsl #3]
000000000067b54c	ldrh	w8, [x20]
000000000067b550	and	w26, w8, #0xffff
000000000067b554	ldr	x8, [x21, #0x38]
000000000067b558	ldrsh	w19, [x8, x23, lsl #1]
000000000067b55c	ldr	x0, [sp, #0x30]
000000000067b560	str	w19, [sp, #0x28]
000000000067b564	cbz	x0, 0x67b574
000000000067b568	mov	x1, x23
000000000067b56c	bl	__ZNK5ccSet5IsMemEi
000000000067b570	tbnz	w0, #0x0, 0x67b5dc
000000000067b574	and	w8, w19, #0xfffffffe
000000000067b578	cmp	w8, #0xffe
000000000067b57c	b.eq	0x67b5dc
000000000067b580	ldrb	w8, [x25]
000000000067b584	cmp	w8, #0x2
000000000067b588	b.ne	0x67b59c
000000000067b58c	mov	x0, x21
000000000067b590	mov	x1, x23
000000000067b594	bl	__ZNK16ccAbasTargetInfo36IndeterminateImplicitHydrogensOnAtomEi
000000000067b598	tbnz	w0, #0x0, 0x67b5dc
000000000067b59c	sub	w8, w26, #0x77
000000000067b5a0	cmn	w8, #0x77
000000000067b5a4	b.hi	0x67b614
000000000067b5a8	sub	w8, w26, #0xde
000000000067b5ac	cmp	w8, #0x4
000000000067b5b0	mov	w9, #0x1
000000000067b5b4	lsl	w8, w9, w8
000000000067b5b8	mov	w9, #0x19
000000000067b5bc	and	w8, w8, w9
000000000067b5c0	ccmp	w8, #0x0, #0x4, ls
000000000067b5c4	b.eq	0x67b5dc
000000000067b5c8	ldrh	w8, [x21, #0x730]
000000000067b5cc	fcvtzs	w19, d8
000000000067b5d0	cmp	w8, #0x16
000000000067b5d4	b.hi	0x67b750
000000000067b5d8	b	0x67b790
000000000067b5dc	ldrb	w8, [x25]
000000000067b5e0	cmp	w8, #0x2
000000000067b5e4	b.ne	0x67b60c
000000000067b5e8	mov	x0, x21
000000000067b5ec	mov	x1, x23
000000000067b5f0	bl	__ZNK16ccAbasTargetInfo22GetLinkNodeRepeatCountEi
000000000067b5f4	mov	w22, #0x1
000000000067b5f8	cmn	w0, #0x1e7
000000000067b5fc	b.eq	0x67b618
000000000067b600	cmp	w0, #0x1
000000000067b604	b.lt	0x67b8b4
000000000067b608	b	0x67b618
000000000067b60c	mov	w22, #0x1
000000000067b610	b	0x67b618
000000000067b614	mov	w22, #0x0
000000000067b618	cmp	w26, #0xe9
000000000067b61c	b.ne	0x67b670
000000000067b620	ldr	x8, [sp, #0x10]
000000000067b624	ldr	x9, [x8]
000000000067b628	cbz	x9, 0x67b6a0
000000000067b62c	ldrsw	x10, [x9, #0x20]
000000000067b630	add	x11, x9, #0x8
000000000067b634	cmp	x23, x10
000000000067b638	csel	x10, x11, x9, gt
000000000067b63c	csel	x8, x8, x9, gt
000000000067b640	ldr	x9, [x10]
000000000067b644	cbnz	x9, 0x67b62c
000000000067b648	ldr	x9, [sp, #0x10]
000000000067b64c	cmp	x8, x9
000000000067b650	b.eq	0x67b6a0
000000000067b654	ldrsw	x9, [x8, #0x20]
000000000067b658	add	x8, x8, #0x28
000000000067b65c	cmp	x23, x9
000000000067b660	adrp	x9, 890 ; 0x9f5000
000000000067b664	add	x9, x9, #0xca0
000000000067b668	csel	x27, x9, x8, lt
000000000067b66c	b	0x67b6a8
000000000067b670	sub	w8, w26, #0x80
000000000067b674	cmp	w8, #0x5a
000000000067b678	b.hi	0x67b710
000000000067b67c	add	x0, sp, #0x58
000000000067b680	mov	x1, x23
000000000067b684	mov	w2, #0x1
000000000067b688	bl	__ZN5ccSet6SetMemEib
000000000067b68c	ldr	x0, [sp, #0x20]
000000000067b690	mov	x1, x26
000000000067b694	fmov	d0, d8
000000000067b698	bl	__ZN9ccFormula12AddAminoAcidEid
000000000067b69c	b	0x67b8b4
000000000067b6a0	adrp	x27, 890 ; 0x9f5000
000000000067b6a4	add	x27, x27, #0xca0
000000000067b6a8	add	x0, sp, #0xb0
000000000067b6ac	mov	w1, #-0x1
000000000067b6b0	bl	__ZN5ccSetC1Ei
000000000067b6b4	ldr	x8, [sp, #0x30]
000000000067b6b8	cbz	x8, 0x67b6c8
000000000067b6bc	add	x0, sp, #0xb0
000000000067b6c0	ldr	x1, [sp, #0x30]
000000000067b6c4	bl	__ZN5ccSetaSERKS_
000000000067b6c8	ldr	x8, [sp, #0x18]
000000000067b6cc	mov	x19, x8
000000000067b6d0	mov	x0, x21
000000000067b6d4	mov	x1, x23
000000000067b6d8	bl	__ZNK16ccAbasTargetInfo36IndeterminateImplicitHydrogensOnAtomEi
000000000067b6dc	cbz	w0, 0x67b6f0
000000000067b6e0	add	x0, sp, #0xb0
000000000067b6e4	mov	x1, x23
000000000067b6e8	mov	w2, #0x1
000000000067b6ec	bl	__ZN5ccSet6SetMemEib
000000000067b6f0	subs	w19, w19, #0x1
000000000067b6f4	b.ne	0x67b6d0
000000000067b6f8	add	x1, sp, #0xb0
000000000067b6fc	mov	x0, x27
000000000067b700	bl	__ZNK5ccSet10IntersectsERKS_
000000000067b704	tbz	w0, #0x0, 0x67b8d4
000000000067b708	add	x0, sp, #0xb0
000000000067b70c	bl	__ZN5ccSetD1Ev
000000000067b710	ldrh	w8, [x21, #0x730]
000000000067b714	fcvtzs	w19, d8
000000000067b718	cmp	w8, #0x16
000000000067b71c	b.ls	0x67b740
000000000067b720	cbz	w22, 0x67b750
000000000067b724	ldr	x8, [x21, #0x4a8]
000000000067b728	ldrh	w8, [x8, x23, lsl #1]
000000000067b72c	ubfx	w8, w8, #4, #7
000000000067b730	cmp	w8, #0x1
000000000067b734	csinc	w8, w8, wzr, gt
000000000067b738	sub	w8, w8, #0x1
000000000067b73c	b	0x67b7fc
000000000067b740	tbz	w22, #0x0, 0x67b790
000000000067b744	mov	w9, #0x0
000000000067b748	mov	w8, #0x1
000000000067b74c	b	0x67b7a0
000000000067b750	ldrb	w9, [x21, #0x732]
000000000067b754	mov	w10, #0x64
000000000067b758	madd	w8, w8, w10, w9
000000000067b75c	ldrh	w22, [x24]
000000000067b760	mov	w9, #0x1324
000000000067b764	cmp	w8, w9
000000000067b768	b.hi	0x67b7f8
000000000067b76c	ldrb	w8, [x25]
000000000067b770	cmp	w8, #0x1
000000000067b774	b.eq	0x67b7f8
000000000067b778	mov	x0, x21
000000000067b77c	mov	x1, x23
000000000067b780	bl	__ZNK16ccAbasTargetInfo36IndeterminateImplicitHydrogensOnAtomEi
000000000067b784	tbz	w0, #0x0, 0x67b7f8
000000000067b788	mov	w8, #0x0
000000000067b78c	b	0x67b7fc
; ... (truncated 554 instructions)
```

### `ccAbasTargetInfo::BuildMol() const`

- **符号原名**：`__ZNK16ccAbasTargetInfo8BuildMolEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：638 行

```asm
000000000067c410	sub	sp, sp, #0x110
000000000067c414	stp	x28, x27, [sp, #0xb0]
000000000067c418	stp	x26, x25, [sp, #0xc0]
000000000067c41c	stp	x24, x23, [sp, #0xd0]
000000000067c420	stp	x22, x21, [sp, #0xe0]
000000000067c424	stp	x20, x19, [sp, #0xf0]
000000000067c428	stp	x29, x30, [sp, #0x100]
000000000067c42c	add	x29, sp, #0x100
000000000067c430	mov	x21, x0
000000000067c434	ldrb	w8, [x0, #0xf8]
000000000067c438	cbz	w8, 0x67c518
000000000067c43c	ldrh	w8, [x21, #0x730]
000000000067c440	mov	w9, #0x64
000000000067c444	ldrb	w10, [x21, #0x732]
000000000067c448	madd	w8, w8, w9, w10
000000000067c44c	cmp	w8, #0xe75
000000000067c450	b.hi	0x67c518
000000000067c454	add	x19, x21, #0x100
000000000067c458	ldr	w23, [x21, #0x134]
000000000067c45c	ldrh	w22, [x21]
000000000067c460	cmp	w23, w22
000000000067c464	b.eq	0x67c4a8
000000000067c468	mov	w0, #0x60
000000000067c46c	bl	0x889298 ; symbol stub for: __Znwm
000000000067c470	mov	x20, x0
000000000067c474	stp	x22, x23, [sp]
000000000067c478	adrp	x1, 702 ; 0x93a000
000000000067c47c	add	x1, x1, #0x51b ; literal pool for: "Mol_ID ?: Rxn err [m_na=%d, but set width=%d]"
000000000067c480	bl	__ZN5ccErrC1EPKcz
000000000067c484	mov	x0, x20
000000000067c488	mov	w1, #0x10
000000000067c48c	mov	w2, #0x0
000000000067c490	bl	__Z15ccShowAndDeleteP5ccErrj10ccFlowType
000000000067c494	ldrh	w1, [x21, #0xfa]
000000000067c498	ldrh	w2, [x21]
000000000067c49c	mov	x0, x19
000000000067c4a0	mov	w3, #0x1
000000000067c4a4	bl	__ZN10ccSetArray6ResizeEiib
000000000067c4a8	ldrh	w8, [x21, #0xfa]
000000000067c4ac	cbz	w8, 0x67c518
000000000067c4b0	mov	w20, #0x0
000000000067c4b4	adrp	x22, 702 ; 0x93a000
000000000067c4b8	add	x22, x22, #0x549 ; literal pool for: "m_na = %d [limit is %d]; "
000000000067c4bc	mov	x0, x19
000000000067c4c0	mov	x1, x20
000000000067c4c4	bl	__ZN10ccSetArrayixEi
000000000067c4c8	mov	x23, x0
000000000067c4cc	bl	__ZNK5ccSet7LastMemEv
000000000067c4d0	ldrh	w8, [x21]
000000000067c4d4	cmp	w0, w8
000000000067c4d8	b.lt	0x67c508
000000000067c4dc	mov	x0, x23
000000000067c4e0	bl	__ZNK5ccSet7LastMemEv
000000000067c4e4	ldrh	w8, [x21]
000000000067c4e8	stp	x0, x8, [sp]
000000000067c4ec	mov	x0, x22
000000000067c4f0	bl	__Z15ccShowAndDeletePKcz
000000000067c4f4	ldrh	w1, [x21]
000000000067c4f8	mov	x0, x23
000000000067c4fc	mov	w2, #0x0
000000000067c500	mov	w3, #0x1
000000000067c504	bl	__ZN5ccSet6ResizeEibb
000000000067c508	add	w20, w20, #0x1
000000000067c50c	ldrh	w8, [x21, #0xfa]
000000000067c510	cmp	w20, w8
000000000067c514	b.lo	0x67c4bc
000000000067c518	mov	w0, #0x118
000000000067c51c	bl	0x889298 ; symbol stub for: __Znwm
000000000067c520	mov	x20, x0
000000000067c524	bl	__ZN10ccMoleculeC1Ev
000000000067c528	mov	x0, x21
000000000067c52c	mov	x1, x20
000000000067c530	bl	__ZNK16ccAbasTargetInfo16BuildMol_Priv_CcEP10ccMolecule
000000000067c534	ldrb	w8, [x21, #0xf8]
000000000067c538	cbz	w8, 0x67c7ac
000000000067c53c	mov	w0, #0x118
000000000067c540	bl	0x889298 ; symbol stub for: __Znwm
000000000067c544	mov	x19, x0
000000000067c548	bl	__ZN10ccReactionC1Ev
000000000067c54c	ldr	w8, [x20, #0x30]
000000000067c550	str	w8, [x19, #0x30]
000000000067c554	add	x1, x20, #0x18
000000000067c558	add	x0, x19, #0x18
000000000067c55c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000067c560	stp	xzr, xzr, [x29, #-0x70]
000000000067c564	stur	xzr, [x29, #-0x60]
000000000067c568	ldrh	w1, [x21, #0xfa]
000000000067c56c	sub	x0, x29, #0x70
000000000067c570	bl	__ZNSt3__16vectorIP10ccMoleculeNS_9allocatorIS2_EEE7reserveEm
000000000067c574	ldrh	w1, [x21, #0xfa]
000000000067c578	add	x0, sp, #0x78
000000000067c57c	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEEC2Em
000000000067c580	ldrh	w1, [x21, #0xfa]
000000000067c584	add	x0, sp, #0x60
000000000067c588	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEEC2Em
000000000067c58c	ldrh	w8, [x21, #0xfa]
000000000067c590	cbz	w8, 0x67c788
000000000067c594	mov	x22, #0x0
000000000067c598	add	x26, x21, #0x158
000000000067c59c	sub	x8, x29, #0x70
000000000067c5a0	add	x23, x8, #0x10
000000000067c5a4	add	x24, x21, #0x100
000000000067c5a8	mov	x28, #0x7ffffffffffffff8
000000000067c5ac	ldr	x9, [x26]
000000000067c5b0	cbz	x9, 0x67c5e8
000000000067c5b4	mov	x8, x26
000000000067c5b8	ldrsw	x10, [x9, #0x1c]
000000000067c5bc	add	x11, x9, #0x8
000000000067c5c0	cmp	x22, x10
000000000067c5c4	csel	x10, x11, x9, gt
000000000067c5c8	csel	x8, x8, x9, gt
000000000067c5cc	ldr	x9, [x10]
000000000067c5d0	cbnz	x9, 0x67c5b8
000000000067c5d4	cmp	x8, x26
000000000067c5d8	b.eq	0x67c5e8
000000000067c5dc	ldrsw	x9, [x8, #0x1c]
000000000067c5e0	cmp	x22, x9
000000000067c5e4	b.ge	0x67c690
000000000067c5e8	mov	w0, #0x118
000000000067c5ec	bl	0x889298 ; symbol stub for: __Znwm
000000000067c5f0	mov	x25, x0
000000000067c5f4	mov	x0, x24
000000000067c5f8	mov	x1, x22
000000000067c5fc	bl	__ZNK10ccSetArrayixEi
000000000067c600	mov	x2, x0
000000000067c604	ldr	x8, [sp, #0x78]
000000000067c608	add	x9, x22, x22, lsl #1
000000000067c60c	add	x4, x8, x9, lsl #3
000000000067c610	ldr	x8, [sp, #0x60]
000000000067c614	add	x5, x8, x9, lsl #3
000000000067c618	strb	wzr, [sp]
000000000067c61c	mov	x0, x25
000000000067c620	mov	x1, x20
000000000067c624	mov	x3, #0x0
000000000067c628	mov	x6, #0x0
000000000067c62c	mov	x7, #0x0
000000000067c630	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
000000000067c634	ldp	x9, x8, [x29, #-0x68]
000000000067c638	cmp	x9, x8
000000000067c63c	b.hs	0x67c64c
000000000067c640	str	x25, [x9], #0x8
000000000067c644	stur	x9, [x29, #-0x68]
000000000067c648	b	0x67c6fc
000000000067c64c	ldur	x10, [x29, #-0x70]
000000000067c650	sub	x9, x9, x10
000000000067c654	asr	x27, x9, #3
000000000067c658	add	x9, x27, #0x1
000000000067c65c	lsr	x11, x9, #61
000000000067c660	cbnz	x11, 0x67cca8
000000000067c664	sub	x8, x8, x10
000000000067c668	asr	x10, x8, #2
000000000067c66c	cmp	x10, x9
000000000067c670	csel	x9, x10, x9, hi
000000000067c674	cmp	x8, x28
000000000067c678	mov	x8, #0x1fffffffffffffff
000000000067c67c	csel	x1, x9, x8, lo
000000000067c680	cbz	x1, 0x67c6b4
000000000067c684	mov	x0, x23
000000000067c688	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000067c68c	b	0x67c6b8
000000000067c690	ldrsw	x25, [x8, #0x20]
000000000067c694	ldp	x27, x8, [x29, #-0x70]
000000000067c698	ldur	x9, [x29, #-0x60]
000000000067c69c	cmp	x8, x9
000000000067c6a0	b.eq	0x67c710
000000000067c6a4	ldr	x9, [x27, x25, lsl #3]
000000000067c6a8	str	x9, [x8], #0x8
000000000067c6ac	stur	x8, [x29, #-0x68]
000000000067c6b0	b	0x67c6fc
000000000067c6b4	mov	x0, #0x0
000000000067c6b8	add	x9, x0, x27, lsl #3
000000000067c6bc	mov	x10, x9
000000000067c6c0	str	x25, [x10], #0x8
000000000067c6c4	ldp	x11, x8, [x29, #-0x70]
000000000067c6c8	cmp	x8, x11
000000000067c6cc	b.eq	0x67c6e4
000000000067c6d0	ldr	x12, [x8, #-0x8]!
000000000067c6d4	str	x12, [x9, #-0x8]!
000000000067c6d8	cmp	x8, x11
000000000067c6dc	b.ne	0x67c6d0
000000000067c6e0	ldur	x8, [x29, #-0x70]
000000000067c6e4	add	x11, x0, x1, lsl #3
000000000067c6e8	stp	x9, x10, [x29, #-0x70]
000000000067c6ec	stur	x11, [x29, #-0x60]
000000000067c6f0	cbz	x8, 0x67c6fc
000000000067c6f4	mov	x0, x8
000000000067c6f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067c6fc	add	x22, x22, #0x1
000000000067c700	ldrh	w8, [x21, #0xfa]
000000000067c704	cmp	x22, x8
000000000067c708	b.lo	0x67c5ac
000000000067c70c	b	0x67c788
000000000067c710	mov	x11, #0x7ffffffffffffff8
000000000067c714	sub	x8, x8, x27
000000000067c718	asr	x28, x8, #3
000000000067c71c	add	x9, x28, #0x1
000000000067c720	lsr	x10, x9, #61
000000000067c724	cbnz	x10, 0x67ccb4
000000000067c728	asr	x10, x8, #2
000000000067c72c	cmp	x10, x9
000000000067c730	csel	x9, x10, x9, hi
000000000067c734	cmp	x8, x11
000000000067c738	mov	x8, #0x1fffffffffffffff
000000000067c73c	csel	x1, x9, x8, lo
000000000067c740	cbz	x1, 0x67c750
000000000067c744	mov	x0, x23
000000000067c748	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000067c74c	b	0x67c754
000000000067c750	mov	x0, #0x0
000000000067c754	add	x9, x0, x28, lsl #3
000000000067c758	ldr	x8, [x27, x25, lsl #3]
000000000067c75c	mov	x10, x9
000000000067c760	str	x8, [x10], #0x8
000000000067c764	ldp	x11, x8, [x29, #-0x70]
000000000067c768	mov	x28, #0x7ffffffffffffff8
000000000067c76c	cmp	x8, x11
000000000067c770	b.eq	0x67c6e4
000000000067c774	ldr	x12, [x8, #-0x8]!
000000000067c778	str	x12, [x9, #-0x8]!
000000000067c77c	cmp	x8, x11
000000000067c780	b.ne	0x67c774
000000000067c784	b	0x67c6e0
000000000067c788	ldp	x23, x24, [x21, #0x180]
000000000067c78c	cmp	x23, x24
000000000067c790	b.eq	0x67c7b8
000000000067c794	mov	x0, x19
000000000067c798	bl	__ZN10ccReaction10AddUnitRawEv
000000000067c79c	mov	x22, x0
000000000067c7a0	ldrh	w8, [x21, #0xfa]
000000000067c7a4	cbnz	w8, 0x67c7c0
000000000067c7a8	b	0x67c958
000000000067c7ac	mov	x22, #0x0
000000000067c7b0	mov	x19, x20
000000000067c7b4	b	0x67cc58
000000000067c7b8	mov	x22, #0x0
000000000067c7bc	cbz	w8, 0x67c958
000000000067c7c0	mov	x28, #0x0
000000000067c7c4	add	x25, x21, #0x158
000000000067c7c8	mov	w27, #0x84
000000000067c7cc	cmp	x23, x24
000000000067c7d0	b.eq	0x67c85c
000000000067c7d4	cbz	x28, 0x67c7f4
000000000067c7d8	ldr	x8, [x21, #0x138]
000000000067c7dc	ldrb	w8, [x8, x28]
000000000067c7e0	tst	w8, w27
000000000067c7e4	b.ne	0x67c7f4
000000000067c7e8	mov	x0, x19
000000000067c7ec	bl	__ZN10ccReaction10AddUnitRawEv
000000000067c7f0	mov	x22, x0
000000000067c7f4	ldur	x8, [x29, #-0x70]
; ... (truncated 388 instructions)
```

### `ccAbasTargetInfo::FillRxnArrays()`

- **符号原名**：`__ZN16ccAbasTargetInfo13FillRxnArraysEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：596 行

```asm
00000000006785d4	sub	sp, sp, #0xe0
00000000006785d8	stp	x28, x27, [sp, #0x80]
00000000006785dc	stp	x26, x25, [sp, #0x90]
00000000006785e0	stp	x24, x23, [sp, #0xa0]
00000000006785e4	stp	x22, x21, [sp, #0xb0]
00000000006785e8	stp	x20, x19, [sp, #0xc0]
00000000006785ec	stp	x29, x30, [sp, #0xd0]
00000000006785f0	add	x29, sp, #0xd0
00000000006785f4	mov	x20, x0
00000000006785f8	ldr	x0, [x0, #0x790]
00000000006785fc	cbz	x0, 0x678e48
0000000000678600	adrp	x1, 842 ; 0x9c2000
0000000000678604	add	x1, x1, #0x98
0000000000678608	adrp	x2, 844 ; 0x9c4000
000000000067860c	add	x2, x2, #0x78
0000000000678610	mov	x3, #0x0
0000000000678614	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000678618	cbz	x0, 0x678e48
000000000067861c	mov	x19, x0
0000000000678620	add	x8, sp, #0x58
0000000000678624	stp	xzr, xzr, [sp, #0x60]
0000000000678628	add	x26, x8, #0x8
000000000067862c	stp	xzr, x26, [sp, #0x50]
0000000000678630	add	x8, sp, #0x40
0000000000678634	add	x27, x8, #0x8
0000000000678638	stp	x27, xzr, [sp, #0x40]
000000000067863c	add	x8, sp, #0x28
0000000000678640	add	x28, x8, #0x8
0000000000678644	stp	xzr, xzr, [sp, #0x30]
0000000000678648	str	x28, [sp, #0x28]
000000000067864c	ldp	x21, x8, [x0, #0xd0]
0000000000678650	cmp	x21, x8
0000000000678654	b.eq	0x678680
0000000000678658	ldr	x9, [x21]
000000000067865c	ldp	x1, x9, [x9]
0000000000678660	cmp	x1, x9
0000000000678664	b.eq	0x678678
0000000000678668	add	x0, sp, #0x58
000000000067866c	mov	x2, x1
0000000000678670	bl	__ZNSt3__16__treeIPK10ccMoleculeNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000678674	ldr	x8, [x19, #0xd8]
0000000000678678	add	x21, x21, #0x8
000000000067867c	b	0x678650
0000000000678680	ldp	x22, x8, [x19, #0xe8]
0000000000678684	cmp	x22, x8
0000000000678688	b.eq	0x678714
000000000067868c	add	x23, sp, #0x28
0000000000678690	add	x24, sp, #0x40
0000000000678694	ldr	x8, [x22]
0000000000678698	ldr	x9, [x8, #0x8]
000000000067869c	cbz	x9, 0x6786d0
00000000006786a0	ldp	x21, x25, [x9]
00000000006786a4	cmp	x21, x25
00000000006786a8	b.eq	0x6786d0
00000000006786ac	ldr	x8, [sp, #0x40]
00000000006786b0	stp	x24, x8, [sp, #0x10]
00000000006786b4	add	x0, sp, #0x10
00000000006786b8	mov	x1, x21
00000000006786bc	bl	__ZNSt3__115insert_iteratorINS_3setIPK10ccMoleculeNS_4lessIS4_EENS_9allocatorIS4_EEEEEaSB8ue170006ERKS4_
00000000006786c0	add	x21, x21, #0x8
00000000006786c4	cmp	x21, x25
00000000006786c8	b.ne	0x6786b4
00000000006786cc	ldr	x8, [x22]
00000000006786d0	ldr	x8, [x8, #0x10]
00000000006786d4	cbz	x8, 0x678704
00000000006786d8	ldp	x21, x25, [x8]
00000000006786dc	cmp	x21, x25
00000000006786e0	b.eq	0x678704
00000000006786e4	ldr	x8, [sp, #0x28]
00000000006786e8	stp	x23, x8, [sp, #0x10]
00000000006786ec	add	x0, sp, #0x10
00000000006786f0	mov	x1, x21
00000000006786f4	bl	__ZNSt3__115insert_iteratorINS_3setIPK10ccMoleculeNS_4lessIS4_EENS_9allocatorIS4_EEEEEaSB8ue170006ERKS4_
00000000006786f8	add	x21, x21, #0x8
00000000006786fc	cmp	x21, x25
0000000000678700	b.ne	0x6786ec
0000000000678704	add	x22, x22, #0x8
0000000000678708	ldr	x8, [x19, #0xf0]
000000000067870c	cmp	x22, x8
0000000000678710	b.ne	0x678694
0000000000678714	ldr	x8, [x19]
0000000000678718	ldr	x8, [x8, #0xd0]
000000000067871c	mov	x0, x19
0000000000678720	mov	x1, #0x0
0000000000678724	blr	x8
0000000000678728	mov	x21, x0
000000000067872c	cbz	x0, 0x678944
0000000000678730	mov	x24, #0x0
0000000000678734	mov	w22, #0x0
0000000000678738	add	x23, x20, #0x100
000000000067873c	mov	x0, x19
0000000000678740	mov	x1, x21
0000000000678744	bl	__ZNK10ccReaction10IsReactantEPK10ccMolecule
0000000000678748	mov	x25, x0
000000000067874c	mov	x0, x19
0000000000678750	mov	x1, x21
0000000000678754	bl	__ZNK10ccReaction9IsProductEPK10ccMolecule
0000000000678758	mov	x8, x0
000000000067875c	orr	w9, w25, w0
0000000000678760	cmp	w9, #0x1
0000000000678764	b.ne	0x67889c
0000000000678768	cbz	w25, 0x678834
000000000067876c	ldr	x9, [x20, #0x138]
0000000000678770	ldrb	w10, [x9, x24]
0000000000678774	orr	w10, w10, #0x1
0000000000678778	strb	w10, [x9, x24]
000000000067877c	ldr	x12, [sp, #0x48]
0000000000678780	cbz	x12, 0x6787d8
0000000000678784	mov	x13, x27
0000000000678788	mov	x9, x12
000000000067878c	mov	x10, x13
0000000000678790	ldr	x11, [x12, #0x20]
0000000000678794	add	x12, x12, #0x8
0000000000678798	cmp	x11, x21
000000000067879c	csel	x12, x12, x9, lo
00000000006787a0	csel	x13, x13, x9, lo
00000000006787a4	ldr	x12, [x12]
00000000006787a8	cbnz	x12, 0x678788
00000000006787ac	cmp	x13, x27
00000000006787b0	b.eq	0x6787d8
00000000006787b4	cmp	x11, x21
00000000006787b8	csel	x9, x10, x9, lo
00000000006787bc	ldr	x9, [x9, #0x20]
00000000006787c0	cmp	x21, x9
00000000006787c4	b.lo	0x6787d8
00000000006787c8	ldr	x9, [x20, #0x138]
00000000006787cc	ldrb	w10, [x9, x24]
00000000006787d0	orr	w10, w10, #0x20
00000000006787d4	strb	w10, [x9, x24]
00000000006787d8	ldr	x12, [sp, #0x30]
00000000006787dc	cbz	x12, 0x678834
00000000006787e0	mov	x13, x28
00000000006787e4	mov	x9, x12
00000000006787e8	mov	x10, x13
00000000006787ec	ldr	x11, [x12, #0x20]
00000000006787f0	add	x12, x12, #0x8
00000000006787f4	cmp	x11, x21
00000000006787f8	csel	x12, x12, x9, lo
00000000006787fc	csel	x13, x13, x9, lo
0000000000678800	ldr	x12, [x12]
0000000000678804	cbnz	x12, 0x6787e4
0000000000678808	cmp	x13, x28
000000000067880c	b.eq	0x678834
0000000000678810	cmp	x11, x21
0000000000678814	csel	x9, x10, x9, lo
0000000000678818	ldr	x9, [x9, #0x20]
000000000067881c	cmp	x21, x9
0000000000678820	b.lo	0x678834
0000000000678824	ldr	x9, [x20, #0x138]
0000000000678828	ldrb	w10, [x9, x24]
000000000067882c	orr	w10, w10, #0x40
0000000000678830	strb	w10, [x9, x24]
0000000000678834	cbz	w8, 0x678848
0000000000678838	ldr	x8, [x20, #0x138]
000000000067883c	ldrb	w9, [x8, x24]
0000000000678840	orr	w9, w9, #0x2
0000000000678844	strb	w9, [x8, x24]
0000000000678848	ldr	x12, [sp, #0x60]
000000000067884c	cbz	x12, 0x678894
0000000000678850	mov	x11, x26
0000000000678854	mov	x8, x12
0000000000678858	mov	x9, x11
000000000067885c	ldr	x10, [x12, #0x20]
0000000000678860	add	x11, x12, #0x8
0000000000678864	cmp	x10, x21
0000000000678868	csel	x12, x11, x12, lo
000000000067886c	csel	x11, x9, x8, lo
0000000000678870	ldr	x12, [x12]
0000000000678874	cbnz	x12, 0x678854
0000000000678878	cmp	x11, x26
000000000067887c	b.eq	0x678894
0000000000678880	cmp	x10, x21
0000000000678884	csel	x8, x9, x8, lo
0000000000678888	ldr	x8, [x8, #0x20]
000000000067888c	cmp	x21, x8
0000000000678890	b.hs	0x6788b0
0000000000678894	mov	w8, #0x4
0000000000678898	b	0x6788a0
000000000067889c	mov	w8, #0x80
00000000006788a0	ldr	x9, [x20, #0x138]
00000000006788a4	ldrb	w10, [x9, x24]
00000000006788a8	orr	w8, w10, w8
00000000006788ac	strb	w8, [x9, x24]
00000000006788b0	add	x25, x24, #0x1
00000000006788b4	ldrh	w2, [x20]
00000000006788b8	mov	x0, x23
00000000006788bc	mov	x1, x25
00000000006788c0	mov	w3, #0x1
00000000006788c4	bl	__ZN10ccSetArray6ResizeEiib
00000000006788c8	mov	x0, x23
00000000006788cc	mov	x1, x24
00000000006788d0	bl	__ZN10ccSetArrayixEi
00000000006788d4	bl	__ZN5ccSet5clearEv
00000000006788d8	mov	x0, x23
00000000006788dc	mov	x1, x24
00000000006788e0	bl	__ZN10ccSetArrayixEi
00000000006788e4	mov	x24, x0
00000000006788e8	ldr	x8, [x21]
00000000006788ec	ldr	x8, [x8, #0x130]
00000000006788f0	mov	x0, x21
00000000006788f4	blr	x8
00000000006788f8	add	w8, w22, w0
00000000006788fc	sub	w2, w8, #0x1
0000000000678900	mov	x0, x24
0000000000678904	mov	x1, x22
0000000000678908	bl	__ZN5ccSet9FillRangeEii
000000000067890c	ldr	x8, [x21]
0000000000678910	ldr	x8, [x8, #0x130]
0000000000678914	mov	x0, x21
0000000000678918	blr	x8
000000000067891c	mov	x24, x0
0000000000678920	ldr	x8, [x19]
0000000000678924	ldr	x8, [x8, #0xd0]
0000000000678928	mov	x0, x19
000000000067892c	mov	x1, x21
0000000000678930	blr	x8
0000000000678934	mov	x21, x0
0000000000678938	add	w22, w24, w22
000000000067893c	mov	x24, x25
0000000000678940	cbnz	x0, 0x67873c
0000000000678944	ldr	x8, [x20, #0x180]
0000000000678948	str	x8, [x20, #0x188]
000000000067894c	add	x25, x20, #0x1f0
0000000000678950	mov	x0, x25
0000000000678954	bl	__ZN5ccSet5clearEv
0000000000678958	mov	x0, x19
000000000067895c	bl	__ZNK10ccReaction16IsLinearReactionEv
0000000000678960	tbnz	w0, #0x0, 0x678da4
0000000000678964	add	x22, x20, #0x180
0000000000678968	ldp	x9, x8, [x19, #0xe8]
000000000067896c	sub	x8, x8, x9
0000000000678970	asr	x1, x8, #1
0000000000678974	mov	x0, x22
0000000000678978	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE7reserveEm
000000000067897c	add	x8, sp, #0x10
0000000000678980	stp	xzr, xzr, [sp, #0x18]
0000000000678984	add	x8, x8, #0x8
0000000000678988	stp	xzr, x8, [sp, #0x8]
000000000067898c	add	x8, sp, #0x8
0000000000678990	stur	x8, [x29, #-0x58]
0000000000678994	adrp	x2, 812 ; 0x9a4000
0000000000678998	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000067899c	add	x0, sp, #0x10
00000000006789a0	add	x1, sp, #0x8
00000000006789a4	sub	x3, x29, #0x58
00000000006789a8	sub	x4, x29, #0x60
00000000006789ac	bl	__ZNSt3__16__treeINS_12__value_typeIP14ccReactionUnitiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000006789b0	str	wzr, [x0, #0x28]
00000000006789b4	ldp	x23, x8, [x19, #0xd0]
00000000006789b8	cmp	x23, x8
; ... (truncated 346 instructions)
```

### `ccAbasTargetInfo::Serialize_in(void const*, int, bool, bool, unsigned short, ccErr**)`

- **符号原名**：`__ZN16ccAbasTargetInfo12Serialize_inEPKvibbtPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：577 行

```asm
000000000067f788	stp	x28, x27, [sp, #-0x60]!
000000000067f78c	stp	x26, x25, [sp, #0x10]
000000000067f790	stp	x24, x23, [sp, #0x20]
000000000067f794	stp	x22, x21, [sp, #0x30]
000000000067f798	stp	x20, x19, [sp, #0x40]
000000000067f79c	stp	x29, x30, [sp, #0x50]
000000000067f7a0	add	x29, sp, #0x50
000000000067f7a4	sub	sp, sp, #0x450
000000000067f7a8	mov	x20, x6
000000000067f7ac	mov	x23, x5
000000000067f7b0	mov	x24, x4
000000000067f7b4	mov	x25, x3
000000000067f7b8	mov	x21, x1
000000000067f7bc	mov	x19, x0
000000000067f7c0	str	w2, [sp, #0xc]
000000000067f7c4	lsl	w2, w2, #3
000000000067f7c8	sub	x0, x29, #0x98
000000000067f7cc	mov	w3, #0x0
000000000067f7d0	bl	__ZN16ccStreamUnpackerC1EPKhib
000000000067f7d4	ldrh	w26, [x19, #0x730]
000000000067f7d8	str	xzr, [x19, #0x790]
000000000067f7dc	sub	x0, x29, #0x98
000000000067f7e0	sub	x1, x29, #0x9c
000000000067f7e4	sub	x2, x29, #0xa0
000000000067f7e8	bl	__Z25ccSerializeAtomBondCountsR16ccStreamUnpackerRiS1_
000000000067f7ec	mov	x0, x19
000000000067f7f0	bl	__ZN16ccAbasTargetInfo13ZeroArrays_CcEv
000000000067f7f4	ldp	w2, w1, [x29, #-0xa0]
000000000067f7f8	mov	x0, x19
000000000067f7fc	bl	__ZN16ccAbasTargetInfo15ExtendArrays_CcEii
000000000067f800	ldrh	w8, [x19]
000000000067f804	mov	w9, #0x4
000000000067f808	mov	w10, #0x8
000000000067f80c	cmp	w25, #0x0
000000000067f810	csel	w9, w10, w9, ne
000000000067f814	mov	w10, #0x8
000000000067f818	madd	w2, w9, w8, w10
000000000067f81c	stp	xzr, xzr, [x29, #-0xb8]
000000000067f820	stur	xzr, [x29, #-0xa8]
000000000067f824	sub	x0, x29, #0x98
000000000067f828	sub	x1, x29, #0xb8
000000000067f82c	mov	w3, #0x2
000000000067f830	bl	__ZN16ccStreamUnpacker17Read_BinaryStringERNSt3__16vectorIhNS0_9allocatorIhEEEEii
000000000067f834	strh	w23, [x19, #0x730]
000000000067f838	strb	wzr, [x19, #0x732]
000000000067f83c	cmp	w23, #0x42
000000000067f840	b.lo	0x67f854
000000000067f844	adrp	x8, 872 ; 0x9e7000
000000000067f848	ldrh	w8, [x8, #0xe82]
000000000067f84c	cmp	w8, w23
000000000067f850	b.hs	0x67f860
000000000067f854	adrp	x0, 699 ; 0x93a000
000000000067f858	add	x0, x0, #0x650 ; literal pool for: "ccAbti#v1"
000000000067f85c	bl	__ZN5ccErr5ThrowEPKcz
000000000067f860	cmp	w23, #0x43
000000000067f864	b.hs	0x67f870
000000000067f868	mov	w27, #0xe
000000000067f86c	b	0x67f8d4
000000000067f870	b.ne	0x67f87c
000000000067f874	mov	w27, #0x10
000000000067f878	b	0x67f8d4
000000000067f87c	cmp	w23, #0x45
000000000067f880	b.hs	0x67f88c
000000000067f884	mov	w27, #0x11
000000000067f888	b	0x67f8d4
000000000067f88c	cmp	w23, #0x47
000000000067f890	b.hs	0x67f89c
000000000067f894	mov	w27, #0x12
000000000067f898	b	0x67f8d4
000000000067f89c	cmp	w23, #0x49
000000000067f8a0	b.hs	0x67f8ac
000000000067f8a4	mov	w27, #0x15
000000000067f8a8	b	0x67f8d4
000000000067f8ac	cmp	w23, #0x4b
000000000067f8b0	b.hs	0x67f8bc
000000000067f8b4	mov	w27, #0x17
000000000067f8b8	b	0x67f8d4
000000000067f8bc	cmp	w23, #0x4d
000000000067f8c0	b.hs	0x67f8cc
000000000067f8c4	mov	w27, #0x1d
000000000067f8c8	b	0x67f8d4
000000000067f8cc	mov	w8, #0x1e
000000000067f8d0	cinc	w27, w8, ne
000000000067f8d4	ldr	x0, [x19, #0x7a0]
000000000067f8d8	cbz	x0, 0x67f900
000000000067f8dc	and	w3, w27, #0xffff
000000000067f8e0	sub	x1, x29, #0xb8
000000000067f8e4	mov	x2, x25
000000000067f8e8	mov	w4, #0x0
000000000067f8ec	mov	x5, x24
000000000067f8f0	mov	x6, #0x0
000000000067f8f4	bl	__ZN9ccSerCtIn12ReinitializeERKNSt3__16vectorIhNS0_9allocatorIhEEEEbtjbPP5ccErr
000000000067f8f8	ldr	x23, [x19, #0x7a0]
000000000067f8fc	b	0x67f92c
000000000067f900	mov	w0, #0x20
000000000067f904	bl	0x889298 ; symbol stub for: __Znwm
000000000067f908	mov	x23, x0
000000000067f90c	and	w3, w27, #0xffff
000000000067f910	sub	x1, x29, #0xb8
000000000067f914	mov	x2, x25
000000000067f918	mov	w4, #0x0
000000000067f91c	mov	x5, x24
000000000067f920	mov	x6, #0x0
000000000067f924	bl	__ZN9ccSerCtInC1ERKNSt3__16vectorIhNS0_9allocatorIhEEEEbtjbPP5ccErr
000000000067f928	str	x23, [x19, #0x7a0]
000000000067f92c	mov	x0, x23
000000000067f930	mov	x1, x19
000000000067f934	mov	x2, x20
000000000067f938	bl	__ZNK9ccSerCtIn10RenderAbasER16ccAbasTargetInfoPP5ccErr
000000000067f93c	mov	x20, x0
000000000067f940	tbz	w0, #0x0, 0x67ff08
000000000067f944	mov	x0, x19
000000000067f948	bl	__ZN16ccAbasTargetInfo18Compute_Alpha_SetsEv
000000000067f94c	sub	x0, x29, #0x98
000000000067f950	mov	w1, #0x10
000000000067f954	bl	__ZN16ccStreamUnpacker4ReadEj
000000000067f958	str	w0, [x19, #0x45c]
000000000067f95c	mov	x0, x23
000000000067f960	bl	__ZNK9ccSerCtIn24GetOriginalAtomFromIndexEv
000000000067f964	sub	w8, w26, #0x51
000000000067f968	str	w8, [sp, #0x8]
000000000067f96c	ldr	x26, [x0]
000000000067f970	mov	w27, #-0xbd
000000000067f974	mov	w28, #0x80
000000000067f978	mov	x0, x23
000000000067f97c	bl	__ZNK9ccSerCtIn24GetOriginalAtomFromIndexEv
000000000067f980	ldr	x8, [x0, #0x8]
000000000067f984	cmp	x26, x8
000000000067f988	b.eq	0x67f9f4
000000000067f98c	ldrsw	x24, [x26]
000000000067f990	ldr	x22, [x19, #0x460]
000000000067f994	sub	x0, x29, #0x98
000000000067f998	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000067f99c	cbz	w0, 0x67f9dc
000000000067f9a0	sub	x0, x29, #0x98
000000000067f9a4	mov	w1, #0x3
000000000067f9a8	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000067f9ac	mov	x25, x0
000000000067f9b0	sub	x0, x29, #0x98
000000000067f9b4	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000067f9b8	ldr	w8, [x22, x24, lsl #2]
000000000067f9bc	and	w8, w8, w27
000000000067f9c0	lsl	w9, w25, #2
000000000067f9c4	and	w9, w9, #0xffffff7f
000000000067f9c8	cmp	w0, #0x0
000000000067f9cc	csel	w10, w28, wzr, ne
000000000067f9d0	orr	w9, w10, w9
000000000067f9d4	orr	w8, w9, w8
000000000067f9d8	str	w8, [x22, x24, lsl #2]
000000000067f9dc	sub	x1, x29, #0x98
000000000067f9e0	mov	x0, x19
000000000067f9e4	mov	x2, x24
000000000067f9e8	bl	__ZN16ccAbasTargetInfo13Unpack_HCountER16ccStreamUnpackeri
000000000067f9ec	add	x26, x26, #0x4
000000000067f9f0	b	0x67f978
000000000067f9f4	mov	x0, x23
000000000067f9f8	bl	__ZNK9ccSerCtIn24GetOriginalBondFromIndexEv
000000000067f9fc	ldr	x25, [x0]
000000000067fa00	mov	w26, #-0x803d
000000000067fa04	mov	w27, #0x8000
000000000067fa08	mov	x0, x23
000000000067fa0c	bl	__ZNK9ccSerCtIn24GetOriginalBondFromIndexEv
000000000067fa10	ldr	x8, [x0, #0x8]
000000000067fa14	cmp	x25, x8
000000000067fa18	b.eq	0x67fa6c
000000000067fa1c	ldrsw	x22, [x25]
000000000067fa20	ldr	x28, [x19, #0x478]
000000000067fa24	sub	x0, x29, #0x98
000000000067fa28	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000067fa2c	cbz	w0, 0x67fa64
000000000067fa30	sub	x0, x29, #0x98
000000000067fa34	mov	w1, #0x3
000000000067fa38	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000067fa3c	mov	x24, x0
000000000067fa40	sub	x0, x29, #0x98
000000000067fa44	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000067fa48	ldr	w8, [x28, x22, lsl #2]
000000000067fa4c	and	w8, w8, w26
000000000067fa50	cmp	w0, #0x0
000000000067fa54	csel	w9, w27, wzr, ne
000000000067fa58	bfi	w9, w24, #2, #8
000000000067fa5c	orr	w8, w8, w9
000000000067fa60	str	w8, [x28, x22, lsl #2]
000000000067fa64	add	x25, x25, #0x4
000000000067fa68	b	0x67fa08
000000000067fa6c	add	x0, sp, #0x390
000000000067fa70	mov	w1, #-0x1
000000000067fa74	bl	__ZN5ccSetC1Ei
000000000067fa78	add	x0, sp, #0x338
000000000067fa7c	mov	w1, #-0x1
000000000067fa80	bl	__ZN5ccSetC1Ei
000000000067fa84	add	x0, sp, #0x2e0
000000000067fa88	mov	w1, #-0x1
000000000067fa8c	bl	__ZN5ccSetC1Ei
000000000067fa90	ldrh	w2, [x19, #0x2]
000000000067fa94	sub	x0, x29, #0x98
000000000067fa98	add	x1, sp, #0x390
000000000067fa9c	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000067faa0	ldrh	w2, [x19]
000000000067faa4	sub	x0, x29, #0x98
000000000067faa8	add	x1, sp, #0x338
000000000067faac	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000067fab0	ldrh	w2, [x19, #0x2]
000000000067fab4	sub	x0, x29, #0x98
000000000067fab8	add	x1, sp, #0x2e0
000000000067fabc	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000067fac0	mov	x0, x23
000000000067fac4	bl	__ZNK9ccSerCtIn24GetOriginalBondFromIndexEv
000000000067fac8	mov	x1, x0
000000000067facc	add	x8, sp, #0x68
000000000067fad0	add	x0, sp, #0x390
000000000067fad4	mov	w2, #-0x1
000000000067fad8	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
000000000067fadc	add	x0, x19, #0x570
000000000067fae0	add	x1, sp, #0x68
000000000067fae4	bl	__ZN5ccSetaSERKS_
000000000067fae8	add	x0, sp, #0x68
000000000067faec	bl	__ZN5ccSetD1Ev
000000000067faf0	mov	x0, x23
000000000067faf4	bl	__ZNK9ccSerCtIn24GetOriginalAtomFromIndexEv
000000000067faf8	mov	x1, x0
000000000067fafc	add	x8, sp, #0x68
000000000067fb00	add	x0, sp, #0x338
000000000067fb04	mov	w2, #-0x1
000000000067fb08	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
000000000067fb0c	add	x0, x19, #0x5e0
000000000067fb10	add	x1, sp, #0x68
000000000067fb14	bl	__ZN5ccSetaSERKS_
000000000067fb18	add	x0, sp, #0x68
000000000067fb1c	bl	__ZN5ccSetD1Ev
000000000067fb20	mov	x0, x23
000000000067fb24	bl	__ZNK9ccSerCtIn24GetOriginalBondFromIndexEv
000000000067fb28	mov	x1, x0
000000000067fb2c	add	x8, sp, #0x68
000000000067fb30	add	x0, sp, #0x2e0
000000000067fb34	mov	w2, #-0x1
000000000067fb38	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
000000000067fb3c	add	x0, x19, #0x4c0
000000000067fb40	add	x1, sp, #0x68
000000000067fb44	bl	__ZN5ccSetaSERKS_
000000000067fb48	add	x0, sp, #0x68
000000000067fb4c	bl	__ZN5ccSetD1Ev
000000000067fb50	sub	x0, x29, #0x98
000000000067fb54	mov	w1, #0x3
000000000067fb58	mov	w2, #0x2
000000000067fb5c	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000067fb60	mov	x24, x0
000000000067fb64	cbz	w0, 0x67fd0c
000000000067fb68	add	x25, x19, #0x5c8
000000000067fb6c	sxtw	x1, w24
; ... (truncated 327 instructions)
```

### `ccAbasTargetInfo::BuildMol_Priv_Cc(ccMolecule*) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo16BuildMol_Priv_CcEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：518 行

```asm
000000000067ce70	sub	sp, sp, #0xc0
000000000067ce74	stp	x28, x27, [sp, #0x60]
000000000067ce78	stp	x26, x25, [sp, #0x70]
000000000067ce7c	stp	x24, x23, [sp, #0x80]
000000000067ce80	stp	x22, x21, [sp, #0x90]
000000000067ce84	stp	x20, x19, [sp, #0xa0]
000000000067ce88	stp	x29, x30, [sp, #0xb0]
000000000067ce8c	add	x29, sp, #0xb0
000000000067ce90	mov	x19, x1
000000000067ce94	mov	x20, x0
000000000067ce98	ldrsb	w8, [x0, #0x72f]
000000000067ce9c	tbnz	w8, #0x1f, 0x67d64c
000000000067cea0	and	x8, x8, #0xff
000000000067cea4	cbz	x8, 0x67ceb4
000000000067cea8	add	x1, x20, #0x718
000000000067ceac	add	x0, x19, #0x18
000000000067ceb0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000067ceb4	ldr	w8, [x20, #0x45c]
000000000067ceb8	mov	x0, x19
000000000067cebc	str	w8, [x0, #0x30]!
000000000067cec0	bl	__ZN10ccMolFlags17ClearDerivedFlagsEv
000000000067cec4	ldrh	w1, [x20]
000000000067cec8	mov	x0, x19
000000000067cecc	bl	__ZN10ccMolecule15SetAtomListSizeEi
000000000067ced0	ldrh	w1, [x20, #0x2]
000000000067ced4	mov	x0, x19
000000000067ced8	bl	__ZN10ccMolecule15SetBondListSizeEi
000000000067cedc	ldrh	w8, [x20]
000000000067cee0	cbz	w8, 0x67d29c
000000000067cee4	mov	x21, #0x0
000000000067cee8	add	x25, x20, #0x370
000000000067ceec	add	x26, x20, #0x358
000000000067cef0	add	x27, x20, #0x328
000000000067cef4	add	x28, x20, #0x6d8
000000000067cef8	adrp	x22, 749 ; 0x969000
000000000067cefc	add	x22, x22, #0x8a8
000000000067cf00	ldr	x8, [x20, #0x8]
000000000067cf04	ldrb	w8, [x8, x21]
000000000067cf08	sub	w8, w8, #0x1
000000000067cf0c	cmp	w8, #0xb
000000000067cf10	b.hi	0x67d088
000000000067cf14	adr	x9, #16
000000000067cf18	ldrb	w10, [x22, x8]
000000000067cf1c	add	x9, x9, x10, lsl #2
000000000067cf20	br	x9
000000000067cf24	ldr	x8, [x20, #0x50]
000000000067cf28	ldrh	w0, [x8, x21, lsl #1]
000000000067cf2c	movi	d0, #0000000000000000
000000000067cf30	movi	d1, #0000000000000000
000000000067cf34	movi	d2, #0000000000000000
000000000067cf38	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000067cf3c	b	0x67d1b8
000000000067cf40	ldr	x8, [x20, #0x50]
000000000067cf44	ldrh	w0, [x8, x21, lsl #1]
000000000067cf48	bl	__ZN10ccMolecule13MakeQueryAtomEi
000000000067cf4c	mov	x23, x0
000000000067cf50	ldr	x8, [x20, #0x248]
000000000067cf54	add	x8, x8, x21, lsl #2
000000000067cf58	ldrsh	w9, [x8]
000000000067cf5c	ldrsh	w8, [x8, #0x2]
000000000067cf60	str	w9, [x0, #0x128]
000000000067cf64	str	w8, [x0, #0x12c]
000000000067cf68	ldr	x8, [x20, #0x700]
000000000067cf6c	ldr	w8, [x8, x21, lsl #2]
000000000067cf70	str	w8, [x0, #0x60]
000000000067cf74	ldr	x8, [x20, #0x260]
000000000067cf78	add	x8, x8, x21, lsl #2
000000000067cf7c	ldrsh	w9, [x8]
000000000067cf80	ldrsh	w8, [x8, #0x2]
000000000067cf84	str	w9, [x0, #0x130]
000000000067cf88	str	w8, [x0, #0x134]
000000000067cf8c	ldr	x8, [x20, #0x278]
000000000067cf90	ldrb	w8, [x8, x21]
000000000067cf94	str	w8, [x0, #0x138]
000000000067cf98	ldr	x8, [x20, #0x290]
000000000067cf9c	mov	w9, #0x58
000000000067cfa0	mul	x24, x21, x9
000000000067cfa4	add	x1, x8, x24
000000000067cfa8	bl	__ZN11ccQueryAtom11SetFlexTypeERK5ccSet
000000000067cfac	ldr	x8, [x20, #0x2a8]
000000000067cfb0	add	x1, x8, x24
000000000067cfb4	mov	x0, x23
000000000067cfb8	bl	__ZN11ccQueryAtom13SetFlexChargeERK5ccSet
000000000067cfbc	mov	x0, x20
000000000067cfc0	mov	x1, x21
000000000067cfc4	bl	__ZNK16ccAbasTargetInfo16GetRingBondCountEi
000000000067cfc8	stur	x0, [x23, #0x64]
000000000067cfcc	mov	x0, x20
000000000067cfd0	mov	x1, x21
000000000067cfd4	bl	__ZNK16ccAbasTargetInfo22GetLinkNodeRepeatCountEi
000000000067cfd8	stur	x0, [x23, #0x6c]
000000000067cfdc	ldrh	w8, [x20, #0x730]
000000000067cfe0	ldrb	w9, [x20, #0x732]
000000000067cfe4	mov	w10, #0x64
000000000067cfe8	madd	w8, w8, w10, w9
000000000067cfec	cmp	w8, #0xe76
000000000067cff0	b.hi	0x67d1bc
000000000067cff4	ldr	x8, [x23]
000000000067cff8	ldr	x8, [x8, #0x30]
000000000067cffc	mov	x0, x23
000000000067d000	blr	x8
000000000067d004	tbnz	w0, #0x0, 0x67d1bc
000000000067d008	movi	d0, #0000000000000000
000000000067d00c	movi	d1, #0000000000000000
000000000067d010	movi	d2, #0000000000000000
000000000067d014	mov	w0, #0x6
000000000067d018	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000067d01c	mov	x24, x0
000000000067d020	mov	x1, x23
000000000067d024	bl	__ZN6ccAtomaSERKS_
000000000067d028	ldr	x8, [x23]
000000000067d02c	ldr	x8, [x8, #0x8]
000000000067d030	mov	x0, x23
000000000067d034	blr	x8
000000000067d038	ldr	x8, [x20, #0x8]
000000000067d03c	mov	w9, #0x1
000000000067d040	strb	w9, [x8, x21]
000000000067d044	mov	x23, x24
000000000067d048	b	0x67d1bc
000000000067d04c	ldr	x9, [x25]
000000000067d050	cbz	x9, 0x67d088
000000000067d054	mov	x8, x25
000000000067d058	ldrsw	x10, [x9, #0x20]
000000000067d05c	add	x11, x9, #0x8
000000000067d060	cmp	x21, x10
000000000067d064	csel	x10, x11, x9, gt
000000000067d068	csel	x8, x8, x9, gt
000000000067d06c	ldr	x9, [x10]
000000000067d070	cbnz	x9, 0x67d058
000000000067d074	cmp	x8, x25
000000000067d078	b.eq	0x67d088
000000000067d07c	ldrsw	x9, [x8, #0x20]
000000000067d080	cmp	x21, x9
000000000067d084	b.ge	0x67d290
000000000067d088	ldr	x8, [x19]
000000000067d08c	ldr	x8, [x8, #0x140]
000000000067d090	mov	x0, x19
000000000067d094	blr	x8
000000000067d098	adrp	x0, 701 ; 0x93a000
000000000067d09c	add	x0, x0, #0x563 ; literal pool for: "Invalid Abti atom type encountered"
000000000067d0a0	bl	__ZN5ccErr5ThrowEPKcz
000000000067d0a4	mov	x23, #0x0
000000000067d0a8	b	0x67d1bc
000000000067d0ac	ldr	x8, [x20, #0x338]
000000000067d0b0	mov	w9, #0x58
000000000067d0b4	madd	x0, x21, x9, x8
000000000067d0b8	bl	__ZN10ccMolecule13MakeDelocAtomERK5ccSet
000000000067d0bc	mov	x23, x0
000000000067d0c0	ldr	w8, [x0, #0xa8]
000000000067d0c4	ldrh	w9, [x20, #0x2]
000000000067d0c8	cmp	w8, w9
000000000067d0cc	b.eq	0x67d1bc
000000000067d0d0	add	x24, x23, #0x60
000000000067d0d4	add	x0, sp, #0x8
000000000067d0d8	mov	x1, x24
000000000067d0dc	bl	__ZN5ccSetC1ERKS_
000000000067d0e0	ldrh	w1, [x20, #0x2]
000000000067d0e4	add	x0, sp, #0x8
000000000067d0e8	mov	w2, #0x0
000000000067d0ec	mov	w3, #0x1
000000000067d0f0	bl	__ZN5ccSet6ResizeEibb
000000000067d0f4	add	x1, sp, #0x8
000000000067d0f8	mov	x0, x24
000000000067d0fc	bl	__ZN5ccSetaSERKS_
000000000067d100	add	x0, sp, #0x8
000000000067d104	bl	__ZN5ccSetD1Ev
000000000067d108	b	0x67d1bc
000000000067d10c	mov	w0, #0xb8
000000000067d110	bl	0x889298 ; symbol stub for: __Znwm
000000000067d114	mov	x23, x0
000000000067d118	ldr	x9, [x27]
000000000067d11c	cbz	x9, 0x67d154
000000000067d120	mov	x8, x27
000000000067d124	ldrsw	x10, [x9, #0x20]
000000000067d128	add	x11, x9, #0x8
000000000067d12c	cmp	x21, x10
000000000067d130	csel	x10, x11, x9, gt
000000000067d134	csel	x8, x8, x9, gt
000000000067d138	ldr	x9, [x10]
000000000067d13c	cbnz	x9, 0x67d124
000000000067d140	cmp	x8, x27
000000000067d144	b.eq	0x67d154
000000000067d148	ldrsw	x9, [x8, #0x20]
000000000067d14c	cmp	x21, x9
000000000067d150	b.ge	0x67d158
000000000067d154	mov	x8, x27
000000000067d158	add	x1, x8, #0x28
000000000067d15c	movi	d0, #0000000000000000
000000000067d160	movi	d1, #0000000000000000
000000000067d164	mov	x0, x23
000000000067d168	bl	__ZN15ccVarAttachAtomC1ERK5ccSetdd
000000000067d16c	b	0x67d1bc
000000000067d170	ldr	x9, [x26]
000000000067d174	cbz	x9, 0x67d1ac
000000000067d178	mov	x8, x26
000000000067d17c	ldrsw	x10, [x9, #0x20]
000000000067d180	add	x11, x9, #0x8
000000000067d184	cmp	x21, x10
000000000067d188	csel	x10, x11, x9, gt
000000000067d18c	csel	x8, x8, x9, gt
000000000067d190	ldr	x9, [x10]
000000000067d194	cbnz	x9, 0x67d17c
000000000067d198	cmp	x8, x26
000000000067d19c	b.eq	0x67d1ac
000000000067d1a0	ldrsw	x9, [x8, #0x20]
000000000067d1a4	cmp	x21, x9
000000000067d1a8	b.ge	0x67d1b0
000000000067d1ac	mov	x8, x26
000000000067d1b0	add	x0, x8, #0x28
000000000067d1b4	bl	__ZNK8ccGeom3d5CloneEv
000000000067d1b8	mov	x23, x0
000000000067d1bc	ldr	x8, [x20, #0x38]
000000000067d1c0	ldrsh	w8, [x8, x21, lsl #1]
000000000067d1c4	str	w8, [x23, #0x30]
000000000067d1c8	ldr	x8, [x20, #0x3b8]
000000000067d1cc	ldrh	w8, [x8, x21, lsl #1]
000000000067d1d0	str	w8, [x23, #0x3c]
000000000067d1d4	ldr	x9, [x20, #0x460]
000000000067d1d8	ldr	w8, [x9, x21, lsl #2]
000000000067d1dc	str	w8, [x23, #0x48]
000000000067d1e0	ldr	x10, [x20, #0xc8]
000000000067d1e4	ldrh	w10, [x10, x21, lsl #1]
000000000067d1e8	lsr	w11, w10, #12
000000000067d1ec	and	w10, w10, #0xfff
000000000067d1f0	bfi	w10, w11, #16, #4
000000000067d1f4	str	w10, [x23, #0x38]
000000000067d1f8	ldr	x10, [x20, #0x68]
000000000067d1fc	ldrh	w10, [x10, x21, lsl #1]
000000000067d200	str	w10, [x23, #0x34]
000000000067d204	ldr	w9, [x9, x21, lsl #2]
000000000067d208	ubfx	w10, w9, #2, #4
000000000067d20c	tst	w9, #0x80
000000000067d210	csel	w9, w10, wzr, eq
000000000067d214	sub	w10, w9, #0x1
000000000067d218	cmp	w10, #0x1
000000000067d21c	b.hi	0x67d22c
000000000067d220	and	w8, w8, #0xffffc7ff
000000000067d224	orr	w8, w8, w9, lsl #11
000000000067d228	str	w8, [x23, #0x48]
000000000067d22c	ldr	x9, [x28]
000000000067d230	cbz	x9, 0x67d274
000000000067d234	mov	x8, x28
000000000067d238	ldrsw	x10, [x9, #0x20]
000000000067d23c	add	x11, x9, #0x8
000000000067d240	cmp	x21, x10
000000000067d244	csel	x10, x11, x9, gt
000000000067d248	csel	x8, x8, x9, gt
000000000067d24c	ldr	x9, [x10]
000000000067d250	cbnz	x9, 0x67d238
000000000067d254	cmp	x8, x28
; ... (truncated 268 instructions)
```

### `ccAbasTargetInfo::ccAbasTargetInfo()`

- **符号原名**：`__ZN16ccAbasTargetInfoC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：395 行

```asm
00000000006748c8	sub	sp, sp, #0xe0
00000000006748cc	stp	x28, x27, [sp, #0x80]
00000000006748d0	stp	x26, x25, [sp, #0x90]
00000000006748d4	stp	x24, x23, [sp, #0xa0]
00000000006748d8	stp	x22, x21, [sp, #0xb0]
00000000006748dc	stp	x20, x19, [sp, #0xc0]
00000000006748e0	stp	x29, x30, [sp, #0xd0]
00000000006748e4	add	x29, sp, #0xd0
00000000006748e8	mov	x19, x0
00000000006748ec	movi.2d	v0, #0000000000000000
00000000006748f0	mov	x8, x0
00000000006748f4	str	q0, [x8, #0x8]!
00000000006748f8	stur	x8, [x29, #-0x60]
00000000006748fc	str	wzr, [x0]
0000000000674900	str	xzr, [x0, #0xf0]
0000000000674904	mov	x8, x0
0000000000674908	str	xzr, [x8, #0xe8]!
000000000067490c	stur	q0, [x0, #0x18]
0000000000674910	stur	q0, [x0, #0x28]
0000000000674914	stur	q0, [x0, #0x38]
0000000000674918	stur	q0, [x0, #0x48]
000000000067491c	stur	q0, [x0, #0x58]
0000000000674920	stur	q0, [x0, #0x68]
0000000000674924	stur	q0, [x0, #0x78]
0000000000674928	stur	q0, [x0, #0x88]
000000000067492c	stur	q0, [x0, #0x98]
0000000000674930	stur	q0, [x0, #0xa8]
0000000000674934	stur	q0, [x0, #0xb8]
0000000000674938	stur	q0, [x0, #0xc8]
000000000067493c	str	xzr, [x0, #0xd8]
0000000000674940	mov	x9, x0
0000000000674944	str	x8, [x9, #0xe0]!
0000000000674948	strb	wzr, [x9, #0x18]
000000000067494c	add	x20, x9, #0x20
0000000000674950	str	x9, [sp, #0x68]
0000000000674954	strh	wzr, [x9, #0x1a]
0000000000674958	mov	x0, x20
000000000067495c	bl	__ZN10ccSetArrayC1Ev
0000000000674960	stp	xzr, xzr, [x19, #0x138]
0000000000674964	add	x8, x19, #0x158
0000000000674968	stp	xzr, xzr, [x19, #0x158]
000000000067496c	stp	xzr, x8, [x19, #0x148]
0000000000674970	stp	x8, x20, [sp, #0x58]
0000000000674974	add	x8, x19, #0x168
0000000000674978	add	x21, x19, #0x198
000000000067497c	movi.2d	v0, #0000000000000000
0000000000674980	stp	q0, q0, [x8]
0000000000674984	str	x8, [sp, #0x50]
0000000000674988	str	q0, [x8, #0x20]
000000000067498c	mov	x0, x21
0000000000674990	mov	w1, #-0x1
0000000000674994	bl	__ZN5ccSetC1Ei
0000000000674998	add	x22, x19, #0x1f0
000000000067499c	mov	x0, x22
00000000006749a0	mov	w1, #-0x1
00000000006749a4	str	x21, [sp, #0x48]
00000000006749a8	bl	__ZN5ccSetC1Ei
00000000006749ac	add	x8, x19, #0x2c0
00000000006749b0	movi.2d	v0, #0000000000000000
00000000006749b4	str	x8, [sp, #0x38]
00000000006749b8	str	q0, [x8, #0x8]!
00000000006749bc	str	xzr, [x19, #0x2b8]
00000000006749c0	add	x27, x19, #0x248
00000000006749c4	stp	q0, q0, [x27]
00000000006749c8	stp	q0, q0, [x27, #0x20]
00000000006749cc	stp	q0, q0, [x27, #0x40]
00000000006749d0	str	q0, [x27, #0x60]
00000000006749d4	str	x8, [x19, #0x2c0]
00000000006749d8	add	x8, x19, #0x2e0
00000000006749dc	str	x8, [x19, #0x2d8]
00000000006749e0	add	x8, x19, #0x320
00000000006749e4	str	x8, [sp, #0x30]
00000000006749e8	str	q0, [x8, #0x8]!
00000000006749ec	stp	q0, q0, [x19, #0x300]
00000000006749f0	stp	q0, q0, [x19, #0x2e0]
00000000006749f4	str	x8, [x19, #0x320]
00000000006749f8	add	x8, x19, #0x338
00000000006749fc	str	xzr, [x19, #0x348]
0000000000674a00	str	x8, [sp, #0x28]
0000000000674a04	str	q0, [x8]
0000000000674a08	add	x8, x19, #0x358
0000000000674a0c	str	xzr, [x19, #0x358]
0000000000674a10	str	xzr, [x19, #0x360]
0000000000674a14	str	x8, [x19, #0x350]
0000000000674a18	add	x8, x19, #0x370
0000000000674a1c	str	xzr, [x19, #0x370]
0000000000674a20	str	xzr, [x19, #0x378]
0000000000674a24	str	x8, [x19, #0x368]
0000000000674a28	add	x23, x19, #0x3e8
0000000000674a2c	str	xzr, [x19, #0x3e0]
0000000000674a30	stp	q0, q0, [x19, #0x3c0]
0000000000674a34	stp	q0, q0, [x19, #0x3a0]
0000000000674a38	stp	q0, q0, [x19, #0x380]
0000000000674a3c	mov	x0, x23
0000000000674a40	str	x22, [sp, #0x40]
0000000000674a44	bl	__ZN10ccSetArrayC1Ev
0000000000674a48	str	xzr, [x19, #0x430]
0000000000674a4c	movi.2d	v0, #0000000000000000
0000000000674a50	str	q0, [x19, #0x420]
0000000000674a54	mov	x8, #0x3ff0000000000000
0000000000674a58	str	x8, [x19, #0x438]
0000000000674a5c	add	x8, x19, #0x440
0000000000674a60	add	x0, x19, #0x45c
0000000000674a64	str	xzr, [x19, #0x440]
0000000000674a68	strb	wzr, [x19, #0x458]
0000000000674a6c	stp	x8, x23, [sp, #0x18]
0000000000674a70	stur	q0, [x8, #0x8]
0000000000674a74	bl	__ZN10ccMolFlagsC1Ev
0000000000674a78	movi.2d	v0, #0000000000000000
0000000000674a7c	str	q0, [x19, #0x4b0]
0000000000674a80	add	x24, x19, #0x4c0
0000000000674a84	str	q0, [x19, #0x4a0]
0000000000674a88	str	q0, [x19, #0x490]
0000000000674a8c	str	q0, [x19, #0x480]
0000000000674a90	str	q0, [x19, #0x470]
0000000000674a94	str	q0, [x19, #0x460]
0000000000674a98	mov	x0, x24
0000000000674a9c	mov	w1, #-0x1
0000000000674aa0	bl	__ZN5ccSetC1Ei
0000000000674aa4	add	x25, x19, #0x518
0000000000674aa8	mov	x0, x25
0000000000674aac	mov	w1, #-0x1
0000000000674ab0	str	x24, [sp, #0x10]
0000000000674ab4	bl	__ZN5ccSetC1Ei
0000000000674ab8	add	x21, x19, #0x570
0000000000674abc	mov	x0, x21
0000000000674ac0	mov	w1, #-0x1
0000000000674ac4	str	x25, [sp, #0x8]
0000000000674ac8	bl	__ZN5ccSetC1Ei
0000000000674acc	add	x28, x19, #0x5c8
0000000000674ad0	str	xzr, [x19, #0x5d8]
0000000000674ad4	movi.2d	v0, #0000000000000000
0000000000674ad8	str	q0, [x28]
0000000000674adc	add	x22, x19, #0x5e0
0000000000674ae0	mov	x0, x22
0000000000674ae4	mov	w1, #-0x1
0000000000674ae8	bl	__ZN5ccSetC1Ei
0000000000674aec	strb	wzr, [x19, #0x638]
0000000000674af0	str	xzr, [x19, #0x648]
0000000000674af4	str	xzr, [x19, #0x658]
0000000000674af8	add	x23, x19, #0x660
0000000000674afc	str	xzr, [x19, #0x650]
0000000000674b00	mov	x0, x23
0000000000674b04	bl	__ZN10ccSetArrayC1Ev
0000000000674b08	add	x25, x19, #0x698
0000000000674b0c	mov	x0, x25
0000000000674b10	bl	__ZN10ccSetArrayC1Ev
0000000000674b14	add	x26, x19, #0x6d0
0000000000674b18	str	xzr, [x19, #0x6e0]
0000000000674b1c	add	x20, x19, #0x6d8
0000000000674b20	str	xzr, [x19, #0x6d8]
0000000000674b24	str	x20, [x19, #0x6d0]
0000000000674b28	add	x24, x19, #0x6e8
0000000000674b2c	add	x0, x19, #0x738
0000000000674b30	movi.2d	v0, #0000000000000000
0000000000674b34	stp	q0, q0, [x24]
0000000000674b38	stp	q0, q0, [x24, #0x20]
0000000000674b3c	stur	q0, [x24, #0x3b]
0000000000674b40	mov	w1, #-0x1
0000000000674b44	bl	__ZN5ccSetC1Ei
0000000000674b48	add	x8, x19, #0x63a
0000000000674b4c	str	xzr, [x8]
0000000000674b50	add	x8, x19, #0x790
0000000000674b54	add	x9, x19, #0x7a0
0000000000674b58	str	xzr, [x19, #0x790]
0000000000674b5c	stur	xzr, [x8, #0x6]
0000000000674b60	str	xzr, [x19, #0x7a0]
0000000000674b64	stur	xzr, [x9, #0x7]
0000000000674b68	mov	x0, x19
0000000000674b6c	ldp	x29, x30, [sp, #0xd0]
0000000000674b70	ldp	x20, x19, [sp, #0xc0]
0000000000674b74	ldp	x22, x21, [sp, #0xb0]
0000000000674b78	ldp	x24, x23, [sp, #0xa0]
0000000000674b7c	ldp	x26, x25, [sp, #0x90]
0000000000674b80	ldp	x28, x27, [sp, #0x80]
0000000000674b84	add	sp, sp, #0xe0
0000000000674b88	ret
0000000000674b8c	str	x0, [sp]
0000000000674b90	ldrsb	w8, [x19, #0x72f]
0000000000674b94	tbz	w8, #0x1f, 0x674ba0
0000000000674b98	ldr	x0, [x19, #0x718]
0000000000674b9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674ba0	ldr	x0, [x19, #0x700]
0000000000674ba4	cbz	x0, 0x674bb0
0000000000674ba8	str	x0, [x19, #0x708]
0000000000674bac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674bb0	ldr	x0, [x24]
0000000000674bb4	cbz	x0, 0x674bc0
0000000000674bb8	str	x0, [x19, #0x6f0]
0000000000674bbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674bc0	ldr	x1, [x20]
0000000000674bc4	mov	x0, x26
0000000000674bc8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000674bcc	mov	x0, x25
0000000000674bd0	bl	__ZN10ccSetArrayD1Ev
0000000000674bd4	b	0x674bdc
0000000000674bd8	str	x0, [sp]
0000000000674bdc	mov	x0, x23
0000000000674be0	bl	__ZN10ccSetArrayD1Ev
0000000000674be4	b	0x674bec
0000000000674be8	str	x0, [sp]
0000000000674bec	add	x8, x19, #0x648
0000000000674bf0	stur	x8, [x29, #-0x58]
0000000000674bf4	sub	x0, x29, #0x58
0000000000674bf8	bl	__ZNSt3__16vectorI31ccHighlyCondensedRingStatisticsNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000674bfc	mov	x0, x22
0000000000674c00	bl	__ZN5ccSetD1Ev
0000000000674c04	b	0x674c0c
0000000000674c08	str	x0, [sp]
0000000000674c0c	stur	x28, [x29, #-0x58]
0000000000674c10	sub	x0, x29, #0x58
0000000000674c14	bl	__ZNSt3__16vectorI18ccTautomericRegionNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000674c18	mov	x0, x21
0000000000674c1c	bl	__ZN5ccSetD1Ev
0000000000674c20	b	0x674c28
0000000000674c24	str	x0, [sp]
0000000000674c28	ldr	x0, [sp, #0x8]
0000000000674c2c	bl	__ZN5ccSetD1Ev
0000000000674c30	ldr	x0, [sp, #0x10]
0000000000674c34	bl	__ZN5ccSetD1Ev
0000000000674c38	ldr	x0, [x19, #0x4a8]
0000000000674c3c	cbz	x0, 0x674c48
0000000000674c40	str	x0, [x19, #0x4b0]
0000000000674c44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674c48	ldr	x0, [x19, #0x490]
0000000000674c4c	cbz	x0, 0x674c58
0000000000674c50	str	x0, [x19, #0x498]
0000000000674c54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674c58	add	x20, x19, #0x460
0000000000674c5c	ldr	x0, [x19, #0x478]
0000000000674c60	cbz	x0, 0x674c6c
0000000000674c64	str	x0, [x19, #0x480]
0000000000674c68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674c6c	ldr	x0, [x20]
0000000000674c70	cbz	x0, 0x674c94
0000000000674c74	str	x0, [x19, #0x468]
0000000000674c78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674c7c	b	0x674c94
0000000000674c80	str	x0, [sp]
0000000000674c84	b	0x674c30
0000000000674c88	str	x0, [sp]
0000000000674c8c	b	0x674c38
0000000000674c90	str	x0, [sp]
0000000000674c94	add	x20, x19, #0x420
0000000000674c98	ldr	x8, [sp, #0x18]
0000000000674c9c	ldr	x0, [x8]
0000000000674ca0	cbz	x0, 0x674cac
0000000000674ca4	str	x0, [x19, #0x448]
0000000000674ca8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674cac	stur	x20, [x29, #-0x58]
; ... (truncated 145 instructions)
```

### `ccAbasTargetInfo::UseMol(ccMoleculeOrReaction const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, unsigned short, unsigned short)`

- **符号原名**：`__ZN16ccAbasTargetInfo6UseMolEPK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMoleculeNS3_6vectorIiNS3_9allocatorIiEEEENS3_4lessIS7_EENS9_INS3_4pairIKS7_SB_EEEEEESJ_tt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：222 行

```asm
000000000067556c	sub	sp, sp, #0x100
0000000000675570	stp	x26, x25, [sp, #0xb0]
0000000000675574	stp	x24, x23, [sp, #0xc0]
0000000000675578	stp	x22, x21, [sp, #0xd0]
000000000067557c	stp	x20, x19, [sp, #0xe0]
0000000000675580	stp	x29, x30, [sp, #0xf0]
0000000000675584	add	x29, sp, #0xf0
0000000000675588	mov	x21, x3
000000000067558c	mov	x22, x2
0000000000675590	mov	x20, x1
0000000000675594	mov	x19, x0
0000000000675598	strh	w4, [sp, #0xe]
000000000067559c	strh	w5, [sp, #0xc]
00000000006755a0	add	x0, sp, #0xe
00000000006755a4	add	x1, sp, #0xc
00000000006755a8	mov	w2, #0x20
00000000006755ac	bl	__Z25ccMstDefaultTheMstVersionRtS_PP5ccErr
00000000006755b0	ldrh	w23, [sp, #0xe]
00000000006755b4	adrp	x25, 882 ; 0x9e7000
00000000006755b8	ldrh	w8, [x25, #0xe84]
00000000006755bc	cmp	w23, w8
00000000006755c0	b.hs	0x675730
00000000006755c4	sub	x24, x29, #0x70
00000000006755c8	adrp	x1, 709 ; 0x93a000
00000000006755cc	add	x1, x1, #0x5eb ; literal pool for: "Database must be converted before storing new structures"
00000000006755d0	sub	x0, x29, #0x58
00000000006755d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006755d8	add	x8, sp, #0x28
00000000006755dc	mov	x0, x23
00000000006755e0	mov	x1, #0x0
00000000006755e4	bl	__ZN2cs8NumToStrEiPKc
00000000006755e8	adrp	x2, 709 ; 0x93a000
00000000006755ec	add	x2, x2, #0x624 ; literal pool for: "\015\nRequested version = "
00000000006755f0	add	x0, sp, #0x28
00000000006755f4	mov	x1, #0x0
00000000006755f8	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000006755fc	ldr	q0, [x0]
0000000000675600	ldr	x8, [x0, #0x10]
0000000000675604	str	x8, [sp, #0x50]
0000000000675608	str	q0, [sp, #0x40]
000000000067560c	stp	xzr, xzr, [x0, #0x8]
0000000000675610	str	xzr, [x0]
0000000000675614	adrp	x1, 709 ; 0x93a000
0000000000675618	add	x1, x1, #0x63b ; literal pool for: "; lowest writable = "
000000000067561c	add	x0, sp, #0x40
0000000000675620	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000675624	ldr	q0, [x0]
0000000000675628	ldr	x8, [x0, #0x10]
000000000067562c	str	x8, [sp, #0x70]
0000000000675630	str	q0, [sp, #0x60]
0000000000675634	stp	xzr, xzr, [x0, #0x8]
0000000000675638	str	xzr, [x0]
000000000067563c	ldrh	w0, [x25, #0xe84]
0000000000675640	add	x25, sp, #0x10
0000000000675644	add	x8, sp, #0x10
0000000000675648	mov	x1, #0x0
000000000067564c	bl	__ZN2cs8NumToStrEiPKc
0000000000675650	ldrb	w8, [sp, #0x27]
0000000000675654	sxtb	w9, w8
0000000000675658	ldp	x10, x11, [sp, #0x10]
000000000067565c	cmp	w9, #0x0
0000000000675660	csel	x1, x10, x25, lt
0000000000675664	csel	x2, x11, x8, lt
0000000000675668	add	x0, sp, #0x60
000000000067566c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000675670	ldr	q0, [x0]
0000000000675674	ldr	x8, [x0, #0x10]
0000000000675678	str	x8, [x24, #0x10]
000000000067567c	stur	q0, [x29, #-0x70]
0000000000675680	stp	xzr, xzr, [x0, #0x8]
0000000000675684	str	xzr, [x0]
0000000000675688	ldurb	w8, [x29, #-0x59]
000000000067568c	sxtb	w9, w8
0000000000675690	ldp	x10, x11, [x29, #-0x70]
0000000000675694	cmp	w9, #0x0
0000000000675698	sub	x9, x29, #0x70
000000000067569c	csel	x1, x10, x9, lt
00000000006756a0	csel	x2, x11, x8, lt
00000000006756a4	sub	x0, x29, #0x58
00000000006756a8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006756ac	ldursb	w8, [x29, #-0x59]
00000000006756b0	tbz	w8, #0x1f, 0x6756bc
00000000006756b4	ldur	x0, [x29, #-0x70]
00000000006756b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006756bc	ldrsb	w8, [sp, #0x27]
00000000006756c0	tbz	w8, #0x1f, 0x6756cc
00000000006756c4	ldr	x0, [sp, #0x10]
00000000006756c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006756cc	ldrsb	w8, [sp, #0x77]
00000000006756d0	tbz	w8, #0x1f, 0x6756dc
00000000006756d4	ldr	x0, [sp, #0x60]
00000000006756d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006756dc	ldrsb	w8, [sp, #0x57]
00000000006756e0	tbz	w8, #0x1f, 0x6756ec
00000000006756e4	ldr	x0, [sp, #0x40]
00000000006756e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006756ec	ldrsb	w8, [sp, #0x3f]
00000000006756f0	tbz	w8, #0x1f, 0x6756fc
00000000006756f4	ldr	x0, [sp, #0x28]
00000000006756f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006756fc	ldursb	w8, [x29, #-0x41]
0000000000675700	ldr	x9, [x24, #0x18]
0000000000675704	cmp	w8, #0x0
0000000000675708	sub	x8, x29, #0x58
000000000067570c	csel	x8, x9, x8, lt
0000000000675710	str	x8, [sp]
0000000000675714	adrp	x0, 672 ; 0x915000
0000000000675718	add	x0, x0, #0xdd5 ; literal pool for: "%s"
000000000067571c	bl	__ZN5ccErr5ThrowEPKcz
0000000000675720	ldursb	w8, [x29, #-0x41]
0000000000675724	tbz	w8, #0x1f, 0x675730
0000000000675728	ldr	x0, [x24, #0x18]
000000000067572c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675730	ldrb	w8, [sp, #0xc]
0000000000675734	strh	w23, [x19, #0x730]
0000000000675738	strb	w8, [x19, #0x732]
000000000067573c	ldr	x8, [x20]
0000000000675740	ldr	x8, [x8, #0x50]
0000000000675744	mov	x0, x20
0000000000675748	mov	w1, #0x8
000000000067574c	mov	x2, #0x0
0000000000675750	mov	w3, #0x10
0000000000675754	mov	x4, #0x0
0000000000675758	blr	x8
000000000067575c	str	x20, [x19, #0x790]
0000000000675760	ldr	x8, [x20]
0000000000675764	ldr	x8, [x8, #0x20]
0000000000675768	mov	x0, x20
000000000067576c	blr	x8
0000000000675770	strb	w0, [x19, #0xf8]
0000000000675774	ldr	x0, [x19, #0x790]
0000000000675778	bl	__ZNK20ccMoleculeOrReaction15HasZCoordinatesEv
000000000067577c	strb	w0, [x19, #0x458]
0000000000675780	ldr	x8, [x20, #0x38]
0000000000675784	cbz	x8, 0x6757d0
0000000000675788	mov	x0, x20
000000000067578c	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
0000000000675790	ldp	x9, x8, [x0]
0000000000675794	sub	x8, x8, x9
0000000000675798	lsr	x8, x8, #4
000000000067579c	mov	w9, #0xcccd
00000000006757a0	movk	w9, #0xcccc, lsl #16
00000000006757a4	mul	w8, w8, w9
00000000006757a8	cbz	w8, 0x6757d0
00000000006757ac	mov	w0, #0x48
00000000006757b0	bl	0x889298 ; symbol stub for: __Znwm
00000000006757b4	mov	x23, x0
00000000006757b8	mov	x0, x20
00000000006757bc	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000006757c0	mov	x1, x0
00000000006757c4	mov	x0, x23
00000000006757c8	bl	__ZN13ccRGroupTableC1ERKS_
00000000006757cc	str	x23, [x19, #0x3b0]
00000000006757d0	mov	x0, x19
00000000006757d4	mov	x1, x22
00000000006757d8	mov	x2, x21
00000000006757dc	bl	__ZN16ccAbasTargetInfo13FillArrays_CcERNSt3__13mapIPK10ccMoleculeNS0_6vectorIiNS0_9allocatorIiEEEENS0_4lessIS4_EENS6_INS0_4pairIKS4_S8_EEEEEESG_
00000000006757e0	mov	x0, x19
00000000006757e4	bl	__ZN16ccAbasTargetInfo32ReckonMolecularFormulaCorrectionEv
00000000006757e8	adrp	x1, 845 ; 0x9c2000
00000000006757ec	add	x1, x1, #0x98
00000000006757f0	adrp	x2, 847 ; 0x9c4000
00000000006757f4	add	x2, x2, #0x78
00000000006757f8	mov	x0, x20
00000000006757fc	mov	x3, #0x0
0000000000675800	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000675804	cbz	x0, 0x675824
0000000000675808	ldp	x9, x8, [x0, #0xb8]
000000000067580c	sub	x8, x8, x9
0000000000675810	lsr	x1, x8, #3
0000000000675814	mov	x0, x19
0000000000675818	bl	__ZN16ccAbasTargetInfo21ZeroAndAllocRxnArraysEi
000000000067581c	mov	x0, x19
0000000000675820	bl	__ZN16ccAbasTargetInfo13FillRxnArraysEv
0000000000675824	ldp	x29, x30, [sp, #0xf0]
0000000000675828	ldp	x20, x19, [sp, #0xe0]
000000000067582c	ldp	x22, x21, [sp, #0xd0]
0000000000675830	ldp	x24, x23, [sp, #0xc0]
0000000000675834	ldp	x26, x25, [sp, #0xb0]
0000000000675838	add	sp, sp, #0x100
000000000067583c	ret
0000000000675840	b	0x6758bc
0000000000675844	mov	x19, x0
0000000000675848	ldursb	w8, [x29, #-0x59]
000000000067584c	tbz	w8, #0x1f, 0x675860
0000000000675850	ldur	x0, [x29, #-0x70]
0000000000675854	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675858	b	0x675860
000000000067585c	mov	x19, x0
0000000000675860	ldrsb	w8, [sp, #0x27]
0000000000675864	tbz	w8, #0x1f, 0x675878
0000000000675868	ldr	x0, [sp, #0x10]
000000000067586c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675870	b	0x675878
0000000000675874	mov	x19, x0
0000000000675878	ldrsb	w8, [sp, #0x77]
000000000067587c	tbz	w8, #0x1f, 0x675890
0000000000675880	ldr	x0, [sp, #0x60]
0000000000675884	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675888	b	0x675890
000000000067588c	mov	x19, x0
0000000000675890	ldrsb	w8, [sp, #0x57]
0000000000675894	tbz	w8, #0x1f, 0x6758a8
0000000000675898	ldr	x0, [sp, #0x40]
000000000067589c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006758a0	b	0x6758a8
00000000006758a4	mov	x19, x0
00000000006758a8	ldrsb	w8, [sp, #0x3f]
00000000006758ac	tbz	w8, #0x1f, 0x6758c0
00000000006758b0	ldr	x0, [sp, #0x28]
00000000006758b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006758b8	b	0x6758c0
00000000006758bc	mov	x19, x0
00000000006758c0	ldursb	w8, [x29, #-0x41]
00000000006758c4	tbz	w8, #0x1f, 0x6758dc
00000000006758c8	ldr	x0, [x24, #0x18]
00000000006758cc	b	0x6758d8
00000000006758d0	mov	x19, x0
00000000006758d4	mov	x0, x23
00000000006758d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006758dc	mov	x0, x19
00000000006758e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::~ccAbasTargetInfo()`

- **符号原名**：`__ZN16ccAbasTargetInfoD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
0000000000674ef8	sub	sp, sp, #0x30
0000000000674efc	stp	x20, x19, [sp, #0x10]
0000000000674f00	stp	x29, x30, [sp, #0x20]
0000000000674f04	add	x29, sp, #0x20
0000000000674f08	mov	x19, x0
0000000000674f0c	ldr	x20, [x0, #0x398]
0000000000674f10	ldr	x8, [x0, #0x3a0]
0000000000674f14	cmp	x20, x8
0000000000674f18	b.eq	0x674f44
0000000000674f1c	ldr	x0, [x20]
0000000000674f20	cbz	x0, 0x674f34
0000000000674f24	ldr	x8, [x0]
0000000000674f28	ldr	x8, [x8, #0x8]
0000000000674f2c	blr	x8
0000000000674f30	ldr	x8, [x19, #0x3a0]
0000000000674f34	add	x20, x20, #0x8
0000000000674f38	cmp	x20, x8
0000000000674f3c	b.ne	0x674f1c
0000000000674f40	ldr	x20, [x19, #0x398]
0000000000674f44	str	x20, [x19, #0x3a0]
0000000000674f48	add	x0, x19, #0x3b0
0000000000674f4c	bl	__Z13DeleteAndNullI13ccRGroupTableEvRPT_
0000000000674f50	ldr	x0, [x19, #0x7a0]
0000000000674f54	cbz	x0, 0x674f64
0000000000674f58	ldr	x8, [x0]
0000000000674f5c	ldr	x8, [x8, #0x8]
0000000000674f60	blr	x8
0000000000674f64	str	xzr, [x19, #0x7a0]
0000000000674f68	add	x0, x19, #0x738
0000000000674f6c	bl	__ZN5ccSetD1Ev
0000000000674f70	ldrsb	w8, [x19, #0x72f]
0000000000674f74	tbz	w8, #0x1f, 0x674f80
0000000000674f78	ldr	x0, [x19, #0x718]
0000000000674f7c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674f80	ldr	x0, [x19, #0x700]
0000000000674f84	cbz	x0, 0x674f90
0000000000674f88	str	x0, [x19, #0x708]
0000000000674f8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674f90	ldr	x0, [x19, #0x6e8]
0000000000674f94	cbz	x0, 0x674fa0
0000000000674f98	str	x0, [x19, #0x6f0]
0000000000674f9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674fa0	add	x0, x19, #0x6d0
0000000000674fa4	ldr	x1, [x19, #0x6d8]
0000000000674fa8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000674fac	add	x0, x19, #0x698
0000000000674fb0	bl	__ZN10ccSetArrayD1Ev
0000000000674fb4	add	x0, x19, #0x660
0000000000674fb8	bl	__ZN10ccSetArrayD1Ev
0000000000674fbc	add	x8, x19, #0x648
0000000000674fc0	str	x8, [sp, #0x8]
0000000000674fc4	add	x0, sp, #0x8
0000000000674fc8	bl	__ZNSt3__16vectorI31ccHighlyCondensedRingStatisticsNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000674fcc	add	x0, x19, #0x5e0
0000000000674fd0	bl	__ZN5ccSetD1Ev
0000000000674fd4	add	x8, x19, #0x5c8
0000000000674fd8	str	x8, [sp, #0x8]
0000000000674fdc	add	x0, sp, #0x8
0000000000674fe0	bl	__ZNSt3__16vectorI18ccTautomericRegionNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000674fe4	add	x0, x19, #0x570
0000000000674fe8	bl	__ZN5ccSetD1Ev
0000000000674fec	add	x0, x19, #0x518
0000000000674ff0	bl	__ZN5ccSetD1Ev
0000000000674ff4	add	x0, x19, #0x4c0
0000000000674ff8	bl	__ZN5ccSetD1Ev
0000000000674ffc	ldr	x0, [x19, #0x4a8]
0000000000675000	cbz	x0, 0x67500c
0000000000675004	str	x0, [x19, #0x4b0]
0000000000675008	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067500c	ldr	x0, [x19, #0x490]
0000000000675010	cbz	x0, 0x67501c
0000000000675014	str	x0, [x19, #0x498]
0000000000675018	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067501c	ldr	x0, [x19, #0x478]
0000000000675020	cbz	x0, 0x67502c
0000000000675024	str	x0, [x19, #0x480]
0000000000675028	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067502c	ldr	x0, [x19, #0x460]
0000000000675030	cbz	x0, 0x67503c
0000000000675034	str	x0, [x19, #0x468]
0000000000675038	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067503c	ldr	x0, [x19, #0x440]
0000000000675040	cbz	x0, 0x67504c
0000000000675044	str	x0, [x19, #0x448]
0000000000675048	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067504c	add	x8, x19, #0x420
0000000000675050	str	x8, [sp, #0x8]
0000000000675054	add	x0, sp, #0x8
0000000000675058	bl	__ZNSt3__16vectorI16ccAbasMappedPairNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000067505c	add	x0, x19, #0x3e8
0000000000675060	bl	__ZN10ccSetArrayD1Ev
0000000000675064	ldr	x0, [x19, #0x3d0]
0000000000675068	cbz	x0, 0x675074
000000000067506c	str	x0, [x19, #0x3d8]
0000000000675070	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675074	ldr	x0, [x19, #0x3b8]
0000000000675078	cbz	x0, 0x675084
000000000067507c	str	x0, [x19, #0x3c0]
0000000000675080	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675084	ldr	x0, [x19, #0x398]
0000000000675088	cbz	x0, 0x675094
000000000067508c	str	x0, [x19, #0x3a0]
0000000000675090	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675094	add	x8, x19, #0x380
0000000000675098	str	x8, [sp, #0x8]
000000000067509c	add	x0, sp, #0x8
00000000006750a0	bl	__ZNSt3__16vectorI12ccConstraintNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006750a4	add	x0, x19, #0x368
00000000006750a8	ldr	x1, [x19, #0x370]
00000000006750ac	bl	__ZNSt3__16__treeINS_12__value_typeIi11ccSuperatomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000006750b0	add	x0, x19, #0x350
00000000006750b4	ldr	x1, [x19, #0x358]
00000000006750b8	bl	__ZNSt3__16__treeINS_12__value_typeIi8ccGeom3dEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000006750bc	add	x8, x19, #0x338
00000000006750c0	str	x8, [sp, #0x8]
00000000006750c4	add	x0, sp, #0x8
00000000006750c8	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006750cc	add	x0, x19, #0x320
00000000006750d0	ldr	x1, [x19, #0x328]
00000000006750d4	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000006750d8	ldr	x0, [x19, #0x308]
00000000006750dc	cbz	x0, 0x6750e8
00000000006750e0	str	x0, [x19, #0x310]
00000000006750e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006750e8	add	x8, x19, #0x2f0
00000000006750ec	str	x8, [sp, #0x8]
00000000006750f0	add	x0, sp, #0x8
00000000006750f4	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006750f8	add	x0, x19, #0x2d8
00000000006750fc	ldr	x1, [x19, #0x2e0]
0000000000675100	bl	__ZNSt3__16__treeINS_12__value_typeIi14CompactPair_16EENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000675104	add	x0, x19, #0x2c0
0000000000675108	ldr	x1, [x19, #0x2c8]
000000000067510c	bl	__ZNSt3__16__treeINS_12__value_typeIi13CompactPair_8EENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000675110	add	x8, x19, #0x2a8
0000000000675114	str	x8, [sp, #0x8]
0000000000675118	add	x0, sp, #0x8
000000000067511c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000675120	add	x8, x19, #0x290
0000000000675124	str	x8, [sp, #0x8]
0000000000675128	add	x0, sp, #0x8
000000000067512c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000675130	ldr	x0, [x19, #0x278]
0000000000675134	cbz	x0, 0x675140
0000000000675138	str	x0, [x19, #0x280]
000000000067513c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675140	ldr	x0, [x19, #0x260]
0000000000675144	cbz	x0, 0x675150
0000000000675148	str	x0, [x19, #0x268]
000000000067514c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675150	ldr	x0, [x19, #0x248]
0000000000675154	cbz	x0, 0x675160
0000000000675158	str	x0, [x19, #0x250]
000000000067515c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675160	add	x0, x19, #0x1f0
0000000000675164	bl	__ZN5ccSetD1Ev
0000000000675168	add	x0, x19, #0x198
000000000067516c	bl	__ZN5ccSetD1Ev
0000000000675170	ldr	x0, [x19, #0x180]
0000000000675174	cbz	x0, 0x675180
0000000000675178	str	x0, [x19, #0x188]
000000000067517c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675180	ldr	x0, [x19, #0x168]
0000000000675184	cbz	x0, 0x675190
0000000000675188	str	x0, [x19, #0x170]
000000000067518c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675190	add	x0, x19, #0x150
0000000000675194	ldr	x1, [x19, #0x158]
0000000000675198	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000067519c	ldr	x0, [x19, #0x138]
00000000006751a0	cbz	x0, 0x6751ac
00000000006751a4	str	x0, [x19, #0x140]
00000000006751a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006751ac	add	x0, x19, #0x100
00000000006751b0	bl	__ZN10ccSetArrayD1Ev
00000000006751b4	add	x0, x19, #0xe0
00000000006751b8	ldr	x1, [x19, #0xe8]
00000000006751bc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI20ccEnhancedStereoTypeiEEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000006751c0	ldr	x0, [x19, #0xc8]
00000000006751c4	cbz	x0, 0x6751d0
00000000006751c8	str	x0, [x19, #0xd0]
00000000006751cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006751d0	ldr	x0, [x19, #0xb0]
00000000006751d4	cbz	x0, 0x6751e0
00000000006751d8	str	x0, [x19, #0xb8]
00000000006751dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006751e0	ldr	x0, [x19, #0x98]
00000000006751e4	cbz	x0, 0x6751f0
00000000006751e8	str	x0, [x19, #0xa0]
00000000006751ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006751f0	ldr	x0, [x19, #0x80]
00000000006751f4	cbz	x0, 0x675200
00000000006751f8	str	x0, [x19, #0x88]
00000000006751fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675200	ldr	x0, [x19, #0x68]
0000000000675204	cbz	x0, 0x675210
0000000000675208	str	x0, [x19, #0x70]
000000000067520c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675210	ldr	x0, [x19, #0x50]
0000000000675214	cbz	x0, 0x675220
0000000000675218	str	x0, [x19, #0x58]
000000000067521c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675220	ldr	x0, [x19, #0x38]
0000000000675224	cbz	x0, 0x675230
0000000000675228	str	x0, [x19, #0x40]
000000000067522c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675230	ldr	x0, [x19, #0x20]
0000000000675234	cbz	x0, 0x675240
0000000000675238	str	x0, [x19, #0x28]
000000000067523c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675240	ldr	x0, [x19, #0x8]
0000000000675244	cbz	x0, 0x675250
0000000000675248	str	x0, [x19, #0x10]
000000000067524c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675250	mov	x0, x19
0000000000675254	ldp	x29, x30, [sp, #0x20]
0000000000675258	ldp	x20, x19, [sp, #0x10]
000000000067525c	add	sp, sp, #0x30
0000000000675260	ret
```

### `ccAbasTargetInfo::ZeroArrays_Cc()`

- **符号原名**：`__ZN16ccAbasTargetInfo13ZeroArrays_CcEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：214 行

```asm
0000000000678f24	stp	x22, x21, [sp, #-0x30]!
0000000000678f28	stp	x20, x19, [sp, #0x10]
0000000000678f2c	stp	x29, x30, [sp, #0x20]
0000000000678f30	add	x29, sp, #0x20
0000000000678f34	ldrh	w8, [x0]
0000000000678f38	cbz	w8, 0x67926c
0000000000678f3c	mov	x19, x0
0000000000678f40	ldr	x8, [x0, #0x440]
0000000000678f44	str	x8, [x0, #0x448]
0000000000678f48	ldrb	w8, [x0, #0x7a8]
0000000000678f4c	cbz	w8, 0x678f7c
0000000000678f50	ldp	x0, x8, [x19, #0x38]
0000000000678f54	sub	x8, x8, x0
0000000000678f58	cmp	x8, #0x1
0000000000678f5c	b.lt	0x678f78
0000000000678f60	lsr	x8, x8, #1
0000000000678f64	cset	w9, ne
0000000000678f68	sub	x8, x8, x9
0000000000678f6c	lsl	x8, x8, #1
0000000000678f70	add	x1, x8, #0x2
0000000000678f74	bl	0x889454 ; symbol stub for: _bzero
0000000000678f78	strb	wzr, [x19, #0x7a8]
0000000000678f7c	ldrb	w8, [x19, #0x7a9]
0000000000678f80	cbz	w8, 0x678fb4
0000000000678f84	ldr	x0, [x19, #0x3b8]
0000000000678f88	ldr	x8, [x19, #0x3c0]
0000000000678f8c	sub	x8, x8, x0
0000000000678f90	cmp	x8, #0x1
0000000000678f94	b.lt	0x678fb0
0000000000678f98	lsr	x8, x8, #1
0000000000678f9c	cset	w9, ne
0000000000678fa0	sub	x8, x8, x9
0000000000678fa4	lsl	x8, x8, #1
0000000000678fa8	add	x1, x8, #0x2
0000000000678fac	bl	0x889454 ; symbol stub for: _bzero
0000000000678fb0	strb	wzr, [x19, #0x7a9]
0000000000678fb4	ldr	x8, [x19, #0x460]
0000000000678fb8	ldr	x9, [x19, #0x468]
0000000000678fbc	sub	x9, x9, x8
0000000000678fc0	cmp	x9, #0x1
0000000000678fc4	b.lt	0x678fe8
0000000000678fc8	lsr	x9, x9, #2
0000000000678fcc	add	x9, x9, #0x1
0000000000678fd0	adrp	x10, 888 ; 0x9f0000
0000000000678fd4	ldr	w11, [x10, #0xbd0]
0000000000678fd8	str	w11, [x8], #0x4
0000000000678fdc	sub	x9, x9, #0x1
0000000000678fe0	cmp	x9, #0x1
0000000000678fe4	b.hi	0x678fd4
0000000000678fe8	ldr	x0, [x19, #0x4a8]
0000000000678fec	ldr	x8, [x19, #0x4b0]
0000000000678ff0	sub	x8, x8, x0
0000000000678ff4	cmp	x8, #0x1
0000000000678ff8	b.lt	0x679014
0000000000678ffc	lsr	x8, x8, #1
0000000000679000	cset	w9, ne
0000000000679004	sub	x8, x8, x9
0000000000679008	lsl	x8, x8, #1
000000000067900c	add	x1, x8, #0x2
0000000000679010	bl	0x889454 ; symbol stub for: _bzero
0000000000679014	ldrb	w8, [x19, #0x7aa]
0000000000679018	cbz	w8, 0x679048
000000000067901c	ldp	x0, x8, [x19, #0xc8]
0000000000679020	sub	x8, x8, x0
0000000000679024	cmp	x8, #0x1
0000000000679028	b.lt	0x679044
000000000067902c	lsr	x8, x8, #1
0000000000679030	cset	w9, ne
0000000000679034	sub	x8, x8, x9
0000000000679038	lsl	x8, x8, #1
000000000067903c	add	x1, x8, #0x2
0000000000679040	bl	0x889454 ; symbol stub for: _bzero
0000000000679044	strb	wzr, [x19, #0x7aa]
0000000000679048	ldrb	w8, [x19, #0x7ab]
000000000067904c	cbz	w8, 0x67907c
0000000000679050	ldp	x0, x8, [x19, #0x68]
0000000000679054	sub	x8, x8, x0
0000000000679058	cmp	x8, #0x1
000000000067905c	b.lt	0x679078
0000000000679060	lsr	x8, x8, #1
0000000000679064	cset	w9, ne
0000000000679068	sub	x8, x8, x9
000000000067906c	lsl	x8, x8, #1
0000000000679070	add	x1, x8, #0x2
0000000000679074	bl	0x889454 ; symbol stub for: _bzero
0000000000679078	strb	wzr, [x19, #0x7ab]
000000000067907c	ldr	x8, [x19, #0x478]
0000000000679080	ldr	x9, [x19, #0x480]
0000000000679084	cmp	x8, x9
0000000000679088	csel	x0, xzr, x8, eq
000000000067908c	ldrh	w8, [x19, #0x2]
0000000000679090	lsl	x1, x8, #2
0000000000679094	bl	0x889454 ; symbol stub for: _bzero
0000000000679098	ldrb	w8, [x19, #0x7ac]
000000000067909c	cbz	w8, 0x6790d0
00000000006790a0	ldr	x0, [x19, #0x3d0]
00000000006790a4	ldr	x8, [x19, #0x3d8]
00000000006790a8	sub	x8, x8, x0
00000000006790ac	cmp	x8, #0x1
00000000006790b0	b.lt	0x6790cc
00000000006790b4	lsr	x8, x8, #1
00000000006790b8	cset	w9, ne
00000000006790bc	sub	x8, x8, x9
00000000006790c0	lsl	x8, x8, #1
00000000006790c4	add	x1, x8, #0x2
00000000006790c8	bl	0x889454 ; symbol stub for: _bzero
00000000006790cc	strb	wzr, [x19, #0x7ac]
00000000006790d0	ldrb	w8, [x19, #0x7ad]
00000000006790d4	cbz	w8, 0x679104
00000000006790d8	ldp	x0, x8, [x19, #0x168]
00000000006790dc	sub	x8, x8, x0
00000000006790e0	cmp	x8, #0x1
00000000006790e4	b.lt	0x679100
00000000006790e8	lsr	x8, x8, #1
00000000006790ec	cset	w9, ne
00000000006790f0	sub	x8, x8, x9
00000000006790f4	lsl	x8, x8, #1
00000000006790f8	add	x1, x8, #0x2
00000000006790fc	bl	0x889454 ; symbol stub for: _bzero
0000000000679100	strb	wzr, [x19, #0x7ad]
0000000000679104	ldr	x20, [x19, #0x428]
0000000000679108	ldr	x22, [x19, #0x420]
000000000067910c	cmp	x20, x22
0000000000679110	b.eq	0x679130
0000000000679114	add	x21, x19, #0x430
0000000000679118	sub	x20, x20, #0xd8
000000000067911c	mov	x0, x21
0000000000679120	mov	x1, x20
0000000000679124	bl	__ZNSt3__19allocatorI16ccAbasMappedPairE7destroyB8ue170006EPS1_
0000000000679128	cmp	x20, x22
000000000067912c	b.ne	0x679118
0000000000679130	str	x22, [x19, #0x428]
0000000000679134	ldrb	w8, [x19, #0x7ae]
0000000000679138	cbz	w8, 0x679170
000000000067913c	ldr	x0, [x19, #0x6e8]
0000000000679140	ldr	x8, [x19, #0x6f0]
0000000000679144	sub	x8, x8, x0
0000000000679148	cmp	x8, #0x1
000000000067914c	b.lt	0x67916c
0000000000679150	lsr	x8, x8, #1
0000000000679154	cset	w9, ne
0000000000679158	sub	x8, x8, x9
000000000067915c	lsl	x8, x8, #1
0000000000679160	add	x2, x8, #0x2
0000000000679164	mov	w1, #0xff
0000000000679168	bl	0x8896a0 ; symbol stub for: _memset
000000000067916c	strb	wzr, [x19, #0x7ae]
0000000000679170	ldr	x8, [x19, #0x388]
0000000000679174	ldr	x21, [x19, #0x380]
0000000000679178	cmp	x8, x21
000000000067917c	b.eq	0x6791a4
0000000000679180	sub	x20, x8, #0xb0
0000000000679184	mov	x22, x20
0000000000679188	ldr	x8, [x22], #-0xb0
000000000067918c	ldr	x8, [x8]
0000000000679190	mov	x0, x20
0000000000679194	blr	x8
0000000000679198	cmp	x20, x21
000000000067919c	mov	x20, x22
00000000006791a0	b.ne	0x679188
00000000006791a4	str	x21, [x19, #0x388]
00000000006791a8	ldr	x20, [x19, #0x5d0]
00000000006791ac	ldr	x22, [x19, #0x5c8]
00000000006791b0	cmp	x20, x22
00000000006791b4	b.eq	0x6791d4
00000000006791b8	add	x21, x19, #0x5d8
00000000006791bc	sub	x20, x20, #0x278
00000000006791c0	mov	x0, x21
00000000006791c4	mov	x1, x20
00000000006791c8	bl	__ZNSt3__19allocatorI18ccTautomericRegionE7destroyB8ue170006EPS1_
00000000006791cc	cmp	x20, x22
00000000006791d0	b.ne	0x6791bc
00000000006791d4	str	x22, [x19, #0x5d0]
00000000006791d8	ldr	x20, [x19, #0x398]
00000000006791dc	ldr	x8, [x19, #0x3a0]
00000000006791e0	cmp	x20, x8
00000000006791e4	b.eq	0x679210
00000000006791e8	ldr	x0, [x20]
00000000006791ec	cbz	x0, 0x679200
00000000006791f0	ldr	x8, [x0]
00000000006791f4	ldr	x8, [x8, #0x8]
00000000006791f8	blr	x8
00000000006791fc	ldr	x8, [x19, #0x3a0]
0000000000679200	add	x20, x20, #0x8
0000000000679204	cmp	x20, x8
0000000000679208	b.ne	0x6791e8
000000000067920c	ldr	x20, [x19, #0x398]
0000000000679210	str	x20, [x19, #0x3a0]
0000000000679214	add	x0, x19, #0x5e0
0000000000679218	bl	__ZN5ccSet5clearEv
000000000067921c	ldr	x20, [x19, #0x650]
0000000000679220	ldr	x22, [x19, #0x648]
0000000000679224	cmp	x20, x22
0000000000679228	b.eq	0x679248
000000000067922c	add	x21, x19, #0x658
0000000000679230	sub	x20, x20, #0x80
0000000000679234	mov	x0, x21
0000000000679238	mov	x1, x20
000000000067923c	bl	__ZNSt3__19allocatorI31ccHighlyCondensedRingStatisticsE7destroyB8ue170006EPS1_
0000000000679240	cmp	x20, x22
0000000000679244	b.ne	0x679230
0000000000679248	str	x22, [x19, #0x650]
000000000067924c	add	x0, x19, #0x570
0000000000679250	bl	__ZN5ccSet5clearEv
0000000000679254	strb	wzr, [x19, #0x638]
0000000000679258	mov	x0, x19
000000000067925c	ldp	x29, x30, [sp, #0x20]
0000000000679260	ldp	x20, x19, [sp, #0x10]
0000000000679264	ldp	x22, x21, [sp], #0x30
0000000000679268	b	__ZN16ccAbasTargetInfo29ZeroArrays_NonIndexedParts_CcEv
000000000067926c	ldp	x29, x30, [sp, #0x20]
0000000000679270	ldp	x20, x19, [sp, #0x10]
0000000000679274	ldp	x22, x21, [sp], #0x30
0000000000679278	ret
```

### `ccAbasTargetInfo::ThrowIfUnreadableVersion(unsigned short)`

- **符号原名**：`__ZN16ccAbasTargetInfo24ThrowIfUnreadableVersionEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：187 行

```asm
0000000000675280	sub	sp, sp, #0x120
0000000000675284	stp	x28, x27, [sp, #0xf0]
0000000000675288	stp	x20, x19, [sp, #0x100]
000000000067528c	stp	x29, x30, [sp, #0x110]
0000000000675290	add	x29, sp, #0x110
0000000000675294	adrp	x20, 882 ; 0x9e7000
0000000000675298	ldrh	w8, [x20, #0xe80]
000000000067529c	adrp	x19, 882 ; 0x9e7000
00000000006752a0	ldrh	w9, [x19, #0xe82]
00000000006752a4	cmp	w8, w0
00000000006752a8	ccmp	w9, w0, #0x0, ls
00000000006752ac	b.hs	0x675480
00000000006752b0	add	x8, sp, #0x38
00000000006752b4	mov	x1, #0x0
00000000006752b8	bl	__ZN2cs8NumToStrEiPKc
00000000006752bc	adrp	x1, 709 ; 0x93a000
00000000006752c0	add	x1, x1, #0x1d9 ; literal pool for: " (this program supports "
00000000006752c4	add	x0, sp, #0x38
00000000006752c8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006752cc	ldr	q0, [x0]
00000000006752d0	ldr	x8, [x0, #0x10]
00000000006752d4	str	x8, [sp, #0x60]
00000000006752d8	str	q0, [sp, #0x50]
00000000006752dc	stp	xzr, xzr, [x0, #0x8]
00000000006752e0	str	xzr, [x0]
00000000006752e4	ldrh	w0, [x20, #0xe80]
00000000006752e8	add	x20, sp, #0x20
00000000006752ec	add	x8, sp, #0x20
00000000006752f0	mov	x1, #0x0
00000000006752f4	bl	__ZN2cs8NumToStrEiPKc
00000000006752f8	ldrb	w8, [sp, #0x37]
00000000006752fc	sxtb	w9, w8
0000000000675300	ldp	x10, x11, [sp, #0x20]
0000000000675304	cmp	w9, #0x0
0000000000675308	csel	x1, x10, x20, lt
000000000067530c	csel	x2, x11, x8, lt
0000000000675310	add	x0, sp, #0x50
0000000000675314	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000675318	ldr	q0, [x0]
000000000067531c	ldr	x8, [x0, #0x10]
0000000000675320	str	x8, [sp, #0x80]
0000000000675324	str	q0, [sp, #0x70]
0000000000675328	stp	xzr, xzr, [x0, #0x8]
000000000067532c	str	xzr, [x0]
0000000000675330	add	x0, sp, #0x70
0000000000675334	mov	w1, #0x2d
0000000000675338	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000067533c	sub	x20, x29, #0x80
0000000000675340	ldr	q0, [sp, #0x70]
0000000000675344	str	q0, [x20]
0000000000675348	ldr	x8, [sp, #0x80]
000000000067534c	stur	x8, [x29, #-0x70]
0000000000675350	stp	xzr, xzr, [sp, #0x78]
0000000000675354	str	xzr, [sp, #0x70]
0000000000675358	ldrh	w0, [x19, #0xe82]
000000000067535c	add	x19, sp, #0x8
0000000000675360	add	x8, sp, #0x8
0000000000675364	mov	x1, #0x0
0000000000675368	bl	__ZN2cs8NumToStrEiPKc
000000000067536c	ldrb	w8, [sp, #0x1f]
0000000000675370	sxtb	w9, w8
0000000000675374	ldp	x10, x11, [sp, #0x8]
0000000000675378	cmp	w9, #0x0
000000000067537c	csel	x1, x10, x19, lt
0000000000675380	csel	x2, x11, x8, lt
0000000000675384	sub	x0, x29, #0x80
0000000000675388	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000067538c	ldr	q0, [x0]
0000000000675390	ldr	x8, [x0, #0x10]
0000000000675394	stur	x8, [x29, #-0x50]
0000000000675398	str	q0, [x20, #0x20]
000000000067539c	stp	xzr, xzr, [x0, #0x8]
00000000006753a0	str	xzr, [x0]
00000000006753a4	sub	x0, x29, #0x60
00000000006753a8	mov	w1, #0x29
00000000006753ac	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006753b0	ldr	q0, [x20, #0x20]
00000000006753b4	str	q0, [x20, #0x40]
00000000006753b8	ldur	x8, [x29, #-0x50]
00000000006753bc	stur	x8, [x29, #-0x30]
00000000006753c0	stp	xzr, xzr, [x29, #-0x58]
00000000006753c4	stur	xzr, [x29, #-0x60]
00000000006753c8	ldrsb	w8, [sp, #0x1f]
00000000006753cc	tbz	w8, #0x1f, 0x6753d8
00000000006753d0	ldr	x0, [sp, #0x8]
00000000006753d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006753d8	ldursb	w8, [x29, #-0x69]
00000000006753dc	tbz	w8, #0x1f, 0x6753e8
00000000006753e0	ldur	x0, [x29, #-0x80]
00000000006753e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006753e8	ldrsb	w8, [sp, #0x87]
00000000006753ec	tbz	w8, #0x1f, 0x6753f8
00000000006753f0	ldr	x0, [sp, #0x70]
00000000006753f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006753f8	ldrsb	w8, [sp, #0x37]
00000000006753fc	tbz	w8, #0x1f, 0x675408
0000000000675400	ldr	x0, [sp, #0x20]
0000000000675404	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675408	ldrsb	w8, [sp, #0x67]
000000000067540c	tbz	w8, #0x1f, 0x675418
0000000000675410	ldr	x0, [sp, #0x50]
0000000000675414	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675418	ldrsb	w8, [sp, #0x4f]
000000000067541c	tbz	w8, #0x1f, 0x675428
0000000000675420	ldr	x0, [sp, #0x38]
0000000000675424	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675428	adrp	x0, 709 ; 0x93a000
000000000067542c	add	x0, x0, #0x1f2 ; literal pool for: "Invalid MST-file version "
0000000000675430	sub	x19, x29, #0x60
0000000000675434	sub	x8, x29, #0x60
0000000000675438	sub	x1, x29, #0x40
000000000067543c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000675440	ldursb	w8, [x29, #-0x49]
0000000000675444	ldur	x9, [x29, #-0x60]
0000000000675448	cmp	w8, #0x0
000000000067544c	csel	x8, x9, x19, lt
0000000000675450	str	x8, [sp]
0000000000675454	adrp	x0, 672 ; 0x915000
0000000000675458	add	x0, x0, #0xdd5 ; literal pool for: "%s"
000000000067545c	bl	__ZN5ccErr5ThrowEPKcz
0000000000675460	ldursb	w8, [x29, #-0x49]
0000000000675464	tbz	w8, #0x1f, 0x675470
0000000000675468	ldur	x0, [x29, #-0x60]
000000000067546c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675470	ldursb	w8, [x29, #-0x29]
0000000000675474	tbz	w8, #0x1f, 0x675480
0000000000675478	ldur	x0, [x29, #-0x40]
000000000067547c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675480	ldp	x29, x30, [sp, #0x110]
0000000000675484	ldp	x20, x19, [sp, #0x100]
0000000000675488	ldp	x28, x27, [sp, #0xf0]
000000000067548c	add	sp, sp, #0x120
0000000000675490	ret
0000000000675494	mov	x19, x0
0000000000675498	ldursb	w8, [x29, #-0x49]
000000000067549c	tbz	w8, #0x1f, 0x6754b0
00000000006754a0	ldur	x0, [x29, #-0x60]
00000000006754a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006754a8	b	0x6754b0
00000000006754ac	mov	x19, x0
00000000006754b0	ldursb	w8, [x29, #-0x29]
00000000006754b4	tbz	w8, #0x1f, 0x675564
00000000006754b8	ldur	x0, [x29, #-0x40]
00000000006754bc	b	0x675560
00000000006754c0	mov	x19, x0
00000000006754c4	ldursb	w8, [x29, #-0x49]
00000000006754c8	tbz	w8, #0x1f, 0x6754dc
00000000006754cc	ldur	x0, [x29, #-0x60]
00000000006754d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006754d4	b	0x6754dc
00000000006754d8	mov	x19, x0
00000000006754dc	ldrsb	w8, [sp, #0x1f]
00000000006754e0	tbz	w8, #0x1f, 0x6754f4
00000000006754e4	ldr	x0, [sp, #0x8]
00000000006754e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006754ec	b	0x6754f4
00000000006754f0	mov	x19, x0
00000000006754f4	ldursb	w8, [x29, #-0x69]
00000000006754f8	tbz	w8, #0x1f, 0x67550c
00000000006754fc	ldur	x0, [x29, #-0x80]
0000000000675500	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675504	b	0x67550c
0000000000675508	mov	x19, x0
000000000067550c	ldrsb	w8, [sp, #0x87]
0000000000675510	tbz	w8, #0x1f, 0x675524
0000000000675514	ldr	x0, [sp, #0x70]
0000000000675518	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067551c	b	0x675524
0000000000675520	mov	x19, x0
0000000000675524	ldrsb	w8, [sp, #0x37]
0000000000675528	tbz	w8, #0x1f, 0x67553c
000000000067552c	ldr	x0, [sp, #0x20]
0000000000675530	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675534	b	0x67553c
0000000000675538	mov	x19, x0
000000000067553c	ldrsb	w8, [sp, #0x67]
0000000000675540	tbz	w8, #0x1f, 0x675554
0000000000675544	ldr	x0, [sp, #0x50]
0000000000675548	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067554c	b	0x675554
0000000000675550	mov	x19, x0
0000000000675554	ldrsb	w8, [sp, #0x4f]
0000000000675558	tbz	w8, #0x1f, 0x675564
000000000067555c	ldr	x0, [sp, #0x38]
0000000000675560	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000675564	mov	x0, x19
0000000000675568	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::SumOfExplicitBondOrdersToAtom(int, bool*) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo29SumOfExplicitBondOrdersToAtomEiPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：182 行

```asm
000000000067da74	stp	x28, x27, [sp, #-0x60]!
000000000067da78	stp	x26, x25, [sp, #0x10]
000000000067da7c	stp	x24, x23, [sp, #0x20]
000000000067da80	stp	x22, x21, [sp, #0x30]
000000000067da84	stp	x20, x19, [sp, #0x40]
000000000067da88	stp	x29, x30, [sp, #0x50]
000000000067da8c	add	x29, sp, #0x50
000000000067da90	mov	x24, x2
000000000067da94	mov	x22, x1
000000000067da98	mov	x19, x0
000000000067da9c	cbz	x2, 0x67daa4
000000000067daa0	strb	wzr, [x24]
000000000067daa4	add	x0, x19, #0x698
000000000067daa8	mov	x1, x22
000000000067daac	bl	__ZNK10ccSetArrayixEi
000000000067dab0	mov	x20, x0
000000000067dab4	mov	w1, #-0x1
000000000067dab8	bl	__ZNK5ccSet7NextMemEi
000000000067dabc	cmn	w0, #0x1
000000000067dac0	b.eq	0x67dccc
000000000067dac4	mov	w21, #0x0
000000000067dac8	mov	w27, #0x0
000000000067dacc	add	x23, x19, #0x660
000000000067dad0	mov	w28, #0x1
000000000067dad4	sxtw	x25, w0
000000000067dad8	ldr	x8, [x19, #0x80]
000000000067dadc	ldrh	w8, [x8, w0, sxtw #1]
000000000067dae0	sub	w9, w8, #0x1
000000000067dae4	cmp	w9, #0x4
000000000067dae8	b.lo	0x67db84
000000000067daec	cbz	x24, 0x67daf4
000000000067daf0	strb	w28, [x24]
000000000067daf4	cmp	w8, #0x6
000000000067daf8	b.ne	0x67db80
000000000067dafc	ldr	x8, [x19, #0x98]
000000000067db00	ldrh	w8, [x8, x25, lsl #1]
000000000067db04	ldr	x9, [x19, #0xb0]
000000000067db08	ldrh	w9, [x9, x25, lsl #1]
000000000067db0c	sub	w8, w8, w22
000000000067db10	add	w1, w8, w9
000000000067db14	ldr	x8, [x19, #0x50]
000000000067db18	ldrh	w8, [x8, w1, sxtw #1]
000000000067db1c	ldr	x9, [x19, #0x38]
000000000067db20	ldrsh	w9, [x9, w1, sxtw #1]
000000000067db24	sub	w8, w8, w9
000000000067db28	cmp	w8, #0x34
000000000067db2c	lsl	x9, x28, x8
000000000067db30	mov	x10, #0x100
000000000067db34	movk	x10, #0x1, lsl #16
000000000067db38	movk	x10, #0x4, lsl #32
000000000067db3c	movk	x10, #0x10, lsl #48
000000000067db40	and	x9, x9, x10
000000000067db44	ccmp	x9, #0x0, #0x4, ls
000000000067db48	b.ne	0x67db54
000000000067db4c	cmp	w8, #0x54
000000000067db50	b.ne	0x67db7c
000000000067db54	mov	x0, x23
000000000067db58	bl	__ZNK10ccSetArrayixEi
000000000067db5c	mov	x26, x0
000000000067db60	ldr	w0, [x0, #0x54]
000000000067db64	tbz	w0, #0x1f, 0x67db74
000000000067db68	mov	x0, x26
000000000067db6c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000067db70	str	w0, [x26, #0x54]
000000000067db74	cmp	w0, #0x3
000000000067db78	b.lt	0x67db80
000000000067db7c	mov	w27, #0x1
000000000067db80	mov	w8, #0x1
000000000067db84	add	w21, w8, w21
000000000067db88	mov	x0, x20
000000000067db8c	mov	x1, x25
000000000067db90	bl	__ZNK5ccSet7NextMemEi
000000000067db94	cmn	w0, #0x1
000000000067db98	b.ne	0x67dad4
000000000067db9c	tbz	w27, #0x0, 0x67dd2c
000000000067dba0	ldr	x8, [x19, #0x50]
000000000067dba4	ldrh	w8, [x8, w22, sxtw #1]
000000000067dba8	ldr	x9, [x19, #0x38]
000000000067dbac	ldrsh	w9, [x9, w22, sxtw #1]
000000000067dbb0	sub	w24, w8, w9
000000000067dbb4	mov	x0, x19
000000000067dbb8	mov	x1, x22
000000000067dbbc	bl	__ZNK16ccAbasTargetInfo12NumImplicitHEi
000000000067dbc0	add	w8, w0, w21
000000000067dbc4	cmp	w8, #0x5
000000000067dbc8	ccmp	w8, #0x4, #0x4, le
000000000067dbcc	ccmp	w8, #0x2, #0x4, ne
000000000067dbd0	b.ne	0x67dc04
000000000067dbd4	cmp	w24, #0x34
000000000067dbd8	mov	w9, #0x1
000000000067dbdc	lsl	x9, x9, x24
000000000067dbe0	mov	x10, #0x100
000000000067dbe4	movk	x10, #0x1, lsl #16
000000000067dbe8	movk	x10, #0x4, lsl #32
000000000067dbec	movk	x10, #0x10, lsl #48
000000000067dbf0	and	x9, x9, x10
000000000067dbf4	ccmp	x9, #0x0, #0x4, ls
000000000067dbf8	b.ne	0x67dcd8
000000000067dbfc	cmp	w24, #0x54
000000000067dc00	b.eq	0x67dcd8
000000000067dc04	cmp	w8, #0x3
000000000067dc08	ccmp	w8, #0x5, #0x0, ne
000000000067dc0c	b.lt	0x67dcd4
000000000067dc10	cmp	w24, #0x33
000000000067dc14	mov	w8, #0x1
000000000067dc18	lsl	x8, x8, x24
000000000067dc1c	mov	x9, #0x80a0
000000000067dc20	movk	x9, #0x2, lsl #32
000000000067dc24	movk	x9, #0x8, lsl #48
000000000067dc28	and	x8, x8, x9
000000000067dc2c	ccmp	x8, #0x0, #0x4, ls
000000000067dc30	b.eq	0x67dcd4
000000000067dc34	mov	x0, x23
000000000067dc38	mov	x1, x22
000000000067dc3c	bl	__ZNK10ccSetArrayixEi
000000000067dc40	mov	x22, x0
000000000067dc44	mov	w1, #-0x1
000000000067dc48	bl	__ZNK5ccSet7NextMemEi
000000000067dc4c	cmn	w0, #0x1
000000000067dc50	b.eq	0x67dcd8
000000000067dc54	mov	x1, x0
000000000067dc58	ldr	x8, [x19, #0x50]
000000000067dc5c	ldrh	w8, [x8, w1, sxtw #1]
000000000067dc60	cmp	w8, #0x5
000000000067dc64	b.eq	0x67dcd4
000000000067dc68	sub	w9, w8, #0x1
000000000067dc6c	cmp	w9, #0x75
000000000067dc70	b.hi	0x67dcb4
000000000067dc74	cmp	w8, #0xa
000000000067dc78	b.hi	0x67dc8c
000000000067dc7c	sub	w8, w8, #0x3
000000000067dc80	cmp	w8, #0x2
000000000067dc84	b.hs	0x67dcb4
000000000067dc88	b	0x67dcd4
000000000067dc8c	sub	w9, w8, #0x13
000000000067dc90	sub	w10, w8, #0x25
000000000067dc94	cmp	w10, #0xf
000000000067dc98	ccmp	w8, #0xe, #0x0, hs
000000000067dc9c	ccmp	w9, #0xe, #0x0, hs
000000000067dca0	b.lo	0x67dcd4
000000000067dca4	sub	w9, w8, #0x37
000000000067dca8	cmp	w8, #0x56
000000000067dcac	ccmp	w9, #0x1e, #0x0, ls
000000000067dcb0	b.lo	0x67dcd4
000000000067dcb4	mov	x0, x22
000000000067dcb8	bl	__ZNK5ccSet7NextMemEi
000000000067dcbc	mov	x1, x0
000000000067dcc0	cmn	w0, #0x1
000000000067dcc4	b.ne	0x67dc58
000000000067dcc8	b	0x67dcd8
000000000067dccc	mov	w21, #0x0
000000000067dcd0	b	0x67dd2c
000000000067dcd4	add	w21, w21, #0x1
000000000067dcd8	cmp	w21, #0x5
000000000067dcdc	b.ne	0x67dd2c
000000000067dce0	mov	x0, x20
000000000067dce4	mov	w1, #-0x1
000000000067dce8	bl	__ZNK5ccSet7NextMemEi
000000000067dcec	cmn	w0, #0x1
000000000067dcf0	b.eq	0x67dd20
000000000067dcf4	mov	x1, x0
000000000067dcf8	ldr	x8, [x19, #0x80]
000000000067dcfc	ldrh	w8, [x8, w1, sxtw #1]
000000000067dd00	sub	w8, w8, #0x2
000000000067dd04	cmp	w8, #0x3
000000000067dd08	b.lo	0x67dd28
000000000067dd0c	mov	x0, x20
000000000067dd10	bl	__ZNK5ccSet7NextMemEi
000000000067dd14	mov	x1, x0
000000000067dd18	cmn	w0, #0x1
000000000067dd1c	b.ne	0x67dcf8
000000000067dd20	mov	w21, #0x5
000000000067dd24	b	0x67dd2c
000000000067dd28	mov	w21, #0x4
000000000067dd2c	mov	x0, x21
000000000067dd30	ldp	x29, x30, [sp, #0x50]
000000000067dd34	ldp	x20, x19, [sp, #0x40]
000000000067dd38	ldp	x22, x21, [sp, #0x30]
000000000067dd3c	ldp	x24, x23, [sp, #0x20]
000000000067dd40	ldp	x26, x25, [sp, #0x10]
000000000067dd44	ldp	x28, x27, [sp], #0x60
000000000067dd48	ret
```

### `ccAbasTargetInfo::ExtendArrays_Cc(int, int)`

- **符号原名**：`__ZN16ccAbasTargetInfo15ExtendArrays_CcEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：146 行

```asm
0000000000679368	sub	sp, sp, #0x40
000000000067936c	stp	x22, x21, [sp, #0x10]
0000000000679370	stp	x20, x19, [sp, #0x20]
0000000000679374	stp	x29, x30, [sp, #0x30]
0000000000679378	add	x29, sp, #0x30
000000000067937c	mov	x19, x2
0000000000679380	mov	x21, x1
0000000000679384	mov	x20, x0
0000000000679388	ldrh	w8, [x0, #0x798]
000000000067938c	cmp	w8, w1
0000000000679390	b.ge	0x6794c4
0000000000679394	strh	w21, [x20, #0x798]
0000000000679398	add	x0, x20, #0x50
000000000067939c	and	w1, w21, #0xffff
00000000006793a0	bl	__ZNSt3__16vectorItNS_9allocatorItEEE6resizeEm
00000000006793a4	add	x0, x20, #0x38
00000000006793a8	ldrh	w1, [x20, #0x798]
00000000006793ac	bl	__ZNSt3__16vectorIsNS_9allocatorIsEEE6resizeEm
00000000006793b0	add	x0, x20, #0x3b8
00000000006793b4	ldrh	w1, [x20, #0x798]
00000000006793b8	bl	__ZNSt3__16vectorItNS_9allocatorItEEE6resizeEm
00000000006793bc	add	x0, x20, #0x460
00000000006793c0	ldrh	w1, [x20, #0x798]
00000000006793c4	adrp	x2, 887 ; 0x9f0000
00000000006793c8	add	x2, x2, #0xbd0
00000000006793cc	bl	__ZNSt3__16vectorI11ccAtomFlagsNS_9allocatorIS1_EEE6resizeEmRKS1_
00000000006793d0	add	x0, x20, #0x4a8
00000000006793d4	ldrh	w1, [x20, #0x798]
00000000006793d8	bl	__ZNSt3__16vectorItNS_9allocatorItEEE6resizeEm
00000000006793dc	add	x0, x20, #0xc8
00000000006793e0	ldrh	w1, [x20, #0x798]
00000000006793e4	bl	__ZNSt3__16vectorItNS_9allocatorItEEE6resizeEm
00000000006793e8	add	x0, x20, #0x68
00000000006793ec	ldrh	w1, [x20, #0x798]
00000000006793f0	bl	__ZNSt3__16vectorItNS_9allocatorItEEE6resizeEm
00000000006793f4	add	x0, x20, #0x6e8
00000000006793f8	ldrh	w1, [x20, #0x798]
00000000006793fc	mov	w8, #0xffff
0000000000679400	strh	w8, [sp, #0xe]
0000000000679404	add	x2, sp, #0xe
0000000000679408	bl	__ZNSt3__16vectorIsNS_9allocatorIsEEE6resizeEmRKs
000000000067940c	mov	x0, x20
0000000000679410	ldp	x8, x9, [x0, #0x8]!
0000000000679414	ldrh	w1, [x20, #0x798]
0000000000679418	sub	x9, x9, x8
000000000067941c	cmp	x9, x1
0000000000679420	b.hs	0x679434
0000000000679424	sub	x1, x1, x9
0000000000679428	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
000000000067942c	ldrh	w1, [x20, #0x798]
0000000000679430	b	0x679440
0000000000679434	b.ls	0x679440
0000000000679438	add	x8, x8, x1
000000000067943c	str	x8, [x20, #0x10]
0000000000679440	add	x0, x20, #0x248
0000000000679444	bl	__ZNSt3__16vectorINS_4pairIssEENS_9allocatorIS2_EEE6resizeEm
0000000000679448	add	x0, x20, #0x700
000000000067944c	ldrh	w1, [x20, #0x798]
0000000000679450	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE6resizeEm
0000000000679454	add	x0, x20, #0x260
0000000000679458	ldrh	w1, [x20, #0x798]
000000000067945c	bl	__ZNSt3__16vectorINS_4pairIssEENS_9allocatorIS2_EEE6resizeEm
0000000000679460	ldrh	w1, [x20, #0x798]
0000000000679464	ldr	x9, [x20, #0x280]
0000000000679468	ldr	x8, [x20, #0x278]
000000000067946c	sub	x9, x9, x8
0000000000679470	cmp	x9, x1
0000000000679474	b.hs	0x67948c
0000000000679478	add	x0, x20, #0x278
000000000067947c	sub	x1, x1, x9
0000000000679480	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
0000000000679484	ldrh	w1, [x20, #0x798]
0000000000679488	b	0x679498
000000000067948c	b.ls	0x679498
0000000000679490	add	x8, x8, x1
0000000000679494	str	x8, [x20, #0x280]
0000000000679498	add	x0, x20, #0x290
000000000067949c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE6resizeEm
00000000006794a0	add	x0, x20, #0x2a8
00000000006794a4	ldrh	w1, [x20, #0x798]
00000000006794a8	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE6resizeEm
00000000006794ac	add	x0, x20, #0x738
00000000006794b0	ldrh	w1, [x20, #0x798]
00000000006794b4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000006794b8	add	x0, x20, #0x338
00000000006794bc	ldrh	w1, [x20, #0x798]
00000000006794c0	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE6resizeEm
00000000006794c4	ldrh	w8, [x20, #0x79a]
00000000006794c8	cmp	w8, w19
00000000006794cc	b.ge	0x679594
00000000006794d0	strh	w19, [x20, #0x79a]
00000000006794d4	add	x0, x20, #0x80
00000000006794d8	and	w1, w19, #0xffff
00000000006794dc	bl	__ZNSt3__16vectorItNS_9allocatorItEEE6resizeEm
00000000006794e0	add	x0, x20, #0x478
00000000006794e4	ldrh	w1, [x20, #0x79a]
00000000006794e8	adrp	x2, 887 ; 0x9f0000
00000000006794ec	add	x2, x2, #0xbd4
00000000006794f0	bl	__ZNSt3__16vectorI11ccBondFlagsNS_9allocatorIS1_EEE6resizeEmRKS1_
00000000006794f4	add	x0, x20, #0x3d0
00000000006794f8	ldrh	w1, [x20, #0x79a]
00000000006794fc	bl	__ZNSt3__16vectorItNS_9allocatorItEEE6resizeEm
0000000000679500	add	x0, x20, #0x98
0000000000679504	ldrh	w1, [x20, #0x79a]
0000000000679508	bl	__ZNSt3__16vectorItNS_9allocatorItEEE6resizeEm
000000000067950c	add	x0, x20, #0xb0
0000000000679510	ldrh	w1, [x20, #0x79a]
0000000000679514	bl	__ZNSt3__16vectorItNS_9allocatorItEEE6resizeEm
0000000000679518	add	x0, x20, #0x168
000000000067951c	ldrh	w1, [x20, #0x79a]
0000000000679520	bl	__ZNSt3__16vectorIsNS_9allocatorIsEEE6resizeEm
0000000000679524	mov	x0, x20
0000000000679528	ldp	x8, x9, [x0, #0x20]!
000000000067952c	ldrh	w1, [x20, #0x79a]
0000000000679530	sub	x9, x9, x8
0000000000679534	cmp	x9, x1
0000000000679538	b.hs	0x67954c
000000000067953c	sub	x1, x1, x9
0000000000679540	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
0000000000679544	ldrh	w1, [x20, #0x79a]
0000000000679548	b	0x679558
000000000067954c	b.ls	0x679558
0000000000679550	add	x8, x8, x1
0000000000679554	str	x8, [x20, #0x28]
0000000000679558	add	x0, x20, #0x2f0
000000000067955c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE6resizeEm
0000000000679560	ldrh	w8, [x20, #0x79a]
0000000000679564	ldr	x10, [x20, #0x310]
0000000000679568	ldr	x9, [x20, #0x308]
000000000067956c	sub	x10, x10, x9
0000000000679570	cmp	x10, x8
0000000000679574	b.hs	0x679588
0000000000679578	add	x0, x20, #0x308
000000000067957c	sub	x1, x8, x10
0000000000679580	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
0000000000679584	b	0x679594
0000000000679588	b.ls	0x679594
000000000067958c	add	x8, x9, x8
0000000000679590	str	x8, [x20, #0x310]
0000000000679594	strh	w21, [x20]
0000000000679598	strh	w19, [x20, #0x2]
000000000067959c	ldp	x29, x30, [sp, #0x30]
00000000006795a0	ldp	x20, x19, [sp, #0x20]
00000000006795a4	ldp	x22, x21, [sp, #0x10]
00000000006795a8	add	sp, sp, #0x40
00000000006795ac	ret
```

### `ccAbasTargetInfo::ReckonMolecularFormulaCorrection()`

- **符号原名**：`__ZN16ccAbasTargetInfo32ReckonMolecularFormulaCorrectionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
00000000006782f0	stp	d9, d8, [sp, #-0x60]!
00000000006782f4	stp	x26, x25, [sp, #0x10]
00000000006782f8	stp	x24, x23, [sp, #0x20]
00000000006782fc	stp	x22, x21, [sp, #0x30]
0000000000678300	stp	x20, x19, [sp, #0x40]
0000000000678304	stp	x29, x30, [sp, #0x50]
0000000000678308	add	x29, sp, #0x50
000000000067830c	mov	x19, x0
0000000000678310	strb	wzr, [x0, #0x638]
0000000000678314	ldrh	w8, [x0, #0x2]
0000000000678318	cbz	x8, 0x678378
000000000067831c	mov	x9, #0x0
0000000000678320	ldr	x10, [x19, #0x80]
0000000000678324	mov	w11, #0x50
0000000000678328	mov	w12, #0x1
000000000067832c	ldrh	w13, [x10, x9, lsl #1]
0000000000678330	cmp	w13, #0x0
0000000000678334	ccmp	w13, #0x7, #0x4, ne
0000000000678338	b.ne	0x678354
000000000067833c	strb	w12, [x19, #0x638]
0000000000678340	add	x9, x9, #0x1
0000000000678344	add	x11, x11, #0x58
0000000000678348	cmp	x8, x9
000000000067834c	b.ne	0x67832c
0000000000678350	b	0x678378
0000000000678354	ldr	x13, [x19, #0x20]
0000000000678358	ldrb	w13, [x13, x9]
000000000067835c	cmp	w13, #0x6
0000000000678360	b.ne	0x678340
0000000000678364	ldr	x13, [x19, #0x2f0]
0000000000678368	ldr	w13, [x13, x11]
000000000067836c	cmn	w13, #0x1
0000000000678370	b.ne	0x67833c
0000000000678374	b	0x678340
0000000000678378	ldr	x0, [x19, #0x790]
000000000067837c	ldr	x8, [x0]
0000000000678380	ldr	x8, [x8, #0xd0]
0000000000678384	mov	x1, #0x0
0000000000678388	blr	x8
000000000067838c	cbz	x0, 0x678440
0000000000678390	mov	x20, x0
0000000000678394	mov	w23, #0x0
0000000000678398	mov	w24, #0x1
000000000067839c	ldr	x8, [x20]
00000000006783a0	ldr	x8, [x8, #0x130]
00000000006783a4	mov	x0, x20
00000000006783a8	blr	x8
00000000006783ac	cmp	w0, #0x1
00000000006783b0	b.lt	0x678424
00000000006783b4	mov	w21, #0x0
00000000006783b8	add	w22, w23, w21
00000000006783bc	ldr	x8, [x20]
00000000006783c0	ldr	x8, [x8, #0x198]
00000000006783c4	mov	x0, x20
00000000006783c8	mov	x1, x21
00000000006783cc	blr	x8
00000000006783d0	ldr	w25, [x0, #0x14]
00000000006783d4	mov	x0, x19
00000000006783d8	mov	x1, x22
00000000006783dc	bl	__ZNK16ccAbasTargetInfo36IndeterminateImplicitHydrogensOnAtomEi
00000000006783e0	tbnz	w0, #0x0, 0x67841c
00000000006783e4	cmp	w25, #0xe9
00000000006783e8	b.eq	0x67841c
00000000006783ec	sub	w8, w25, #0x80
00000000006783f0	cmp	w8, #0x5a
00000000006783f4	b.ls	0x67841c
00000000006783f8	add	w21, w21, #0x1
00000000006783fc	ldr	x8, [x20]
0000000000678400	ldr	x8, [x8, #0x130]
0000000000678404	mov	x0, x20
0000000000678408	blr	x8
000000000067840c	cmp	w21, w0
0000000000678410	b.lt	0x6783b8
0000000000678414	add	w23, w23, w21
0000000000678418	b	0x678424
000000000067841c	strb	w24, [x19, #0x638]
0000000000678420	mov	x23, x22
0000000000678424	ldr	x0, [x19, #0x790]
0000000000678428	ldr	x8, [x0]
000000000067842c	ldr	x8, [x8, #0xd0]
0000000000678430	mov	x1, x20
0000000000678434	blr	x8
0000000000678438	mov	x20, x0
000000000067843c	cbnz	x0, 0x67839c
0000000000678440	ldrb	w8, [x19, #0x638]
0000000000678444	cbz	w8, 0x678510
0000000000678448	ldr	x0, [x19, #0x790]
000000000067844c	mov	w1, #0x1
0000000000678450	mov	w2, #0x1
0000000000678454	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
0000000000678458	mov	x20, x0
000000000067845c	ldr	x8, [x0]
0000000000678460	ldr	x8, [x8, #0x48]
0000000000678464	mov	w1, #0x1
0000000000678468	mov	w2, #0x0
000000000067846c	blr	x8
0000000000678470	fcmp	d0, #0.0
0000000000678474	fmov	d8, #-0.50000000
0000000000678478	fmov	d9, #0.50000000
000000000067847c	fcsel	d1, d9, d8, gt
0000000000678480	fadd	d0, d0, d1
0000000000678484	fcvtzs	w8, d0
0000000000678488	strh	w8, [x19, #0x63a]
000000000067848c	ldr	x8, [x20]
0000000000678490	ldr	x8, [x8, #0x48]
0000000000678494	mov	x0, x20
0000000000678498	mov	w1, #0x6
000000000067849c	mov	w2, #0x0
00000000006784a0	blr	x8
00000000006784a4	fcmp	d0, #0.0
00000000006784a8	fcsel	d1, d9, d8, gt
00000000006784ac	fadd	d0, d0, d1
00000000006784b0	fcvtzs	w8, d0
00000000006784b4	strh	w8, [x19, #0x63c]
00000000006784b8	ldr	x8, [x20]
00000000006784bc	ldr	x8, [x8, #0x48]
00000000006784c0	mov	x0, x20
00000000006784c4	mov	w1, #0x7
00000000006784c8	mov	w2, #0x0
00000000006784cc	blr	x8
00000000006784d0	fcmp	d0, #0.0
00000000006784d4	fcsel	d1, d9, d8, gt
00000000006784d8	fadd	d0, d0, d1
00000000006784dc	fcvtzs	w8, d0
00000000006784e0	strh	w8, [x19, #0x63e]
00000000006784e4	ldr	x8, [x20]
00000000006784e8	ldr	x8, [x8, #0x48]
00000000006784ec	mov	x0, x20
00000000006784f0	mov	w1, #0x8
00000000006784f4	mov	w2, #0x0
00000000006784f8	blr	x8
00000000006784fc	fcmp	d0, #0.0
0000000000678500	fcsel	d1, d9, d8, gt
0000000000678504	fadd	d0, d0, d1
0000000000678508	fcvtzs	w8, d0
000000000067850c	strh	w8, [x19, #0x640]
0000000000678510	ldp	x29, x30, [sp, #0x50]
0000000000678514	ldp	x20, x19, [sp, #0x40]
0000000000678518	ldp	x22, x21, [sp, #0x30]
000000000067851c	ldp	x24, x23, [sp, #0x20]
0000000000678520	ldp	x26, x25, [sp, #0x10]
0000000000678524	ldp	d9, d8, [sp], #0x60
0000000000678528	ret
```

### `ccAbasTargetInfo::NumFrags() const`

- **符号原名**：`__ZNK16ccAbasTargetInfo8NumFragsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：115 行

```asm
000000000067dd4c	sub	sp, sp, #0x1f0
000000000067dd50	stp	x22, x21, [sp, #0x1c0]
000000000067dd54	stp	x20, x19, [sp, #0x1d0]
000000000067dd58	stp	x29, x30, [sp, #0x1e0]
000000000067dd5c	add	x29, sp, #0x1e0
000000000067dd60	mov	x20, x0
000000000067dd64	ldrh	w1, [x0]
000000000067dd68	sub	x0, x29, #0x78
000000000067dd6c	bl	__ZN5ccSetC1Ei
000000000067dd70	sub	x0, x29, #0x78
000000000067dd74	mov	w1, #-0x1
000000000067dd78	bl	__ZN5ccSet4FillEi
000000000067dd7c	sub	x0, x29, #0xd0
000000000067dd80	mov	w1, #-0x1
000000000067dd84	bl	__ZN5ccSetC1Ei
000000000067dd88	add	x0, sp, #0xb8
000000000067dd8c	mov	w1, #-0x1
000000000067dd90	bl	__ZN5ccSetC1Ei
000000000067dd94	mov	w19, #0x0
000000000067dd98	add	x20, x20, #0x660
000000000067dd9c	ldur	w8, [x29, #-0x28]
000000000067dda0	cmn	w8, #0x1
000000000067dda4	b.eq	0x67de80
000000000067dda8	add	x0, sp, #0xb8
000000000067ddac	bl	__ZN5ccSet5clearEv
000000000067ddb0	sub	x0, x29, #0xd0
000000000067ddb4	bl	__ZN5ccSet5clearEv
000000000067ddb8	sub	x0, x29, #0x78
000000000067ddbc	mov	w1, #-0x1
000000000067ddc0	bl	__ZNK5ccSet7NextMemEi
000000000067ddc4	mov	x1, x0
000000000067ddc8	sub	x0, x29, #0xd0
000000000067ddcc	mov	w2, #0x1
000000000067ddd0	bl	__ZN5ccSet6SetMemEib
000000000067ddd4	ldur	w8, [x29, #-0x80]
000000000067ddd8	cmn	w8, #0x1
000000000067dddc	b.eq	0x67de6c
000000000067dde0	add	x0, sp, #0xb8
000000000067dde4	sub	x1, x29, #0xd0
000000000067dde8	bl	__ZN5ccSetpLERKS_
000000000067ddec	add	x0, sp, #0x60
000000000067ddf0	mov	w1, #-0x1
000000000067ddf4	bl	__ZN5ccSetC1Ei
000000000067ddf8	sub	x0, x29, #0xd0
000000000067ddfc	mov	w1, #-0x1
000000000067de00	bl	__ZNK5ccSet7NextMemEi
000000000067de04	mov	x21, x0
000000000067de08	cmn	w21, #0x1
000000000067de0c	b.eq	0x67de3c
000000000067de10	mov	x0, x20
000000000067de14	mov	x1, x21
000000000067de18	bl	__ZNK10ccSetArrayixEi
000000000067de1c	mov	x1, x0
000000000067de20	add	x0, sp, #0x60
000000000067de24	bl	__ZN5ccSetpLERKS_
000000000067de28	sub	x0, x29, #0xd0
000000000067de2c	mov	x1, x21
000000000067de30	bl	__ZNK5ccSet7NextMemEi
000000000067de34	mov	x21, x0
000000000067de38	b	0x67de08
000000000067de3c	add	x8, sp, #0x8
000000000067de40	add	x0, sp, #0x60
000000000067de44	add	x1, sp, #0xb8
000000000067de48	bl	__ZNK5ccSetmiERKS_
000000000067de4c	sub	x0, x29, #0xd0
000000000067de50	add	x1, sp, #0x8
000000000067de54	bl	__ZN5ccSetaSERKS_
000000000067de58	add	x0, sp, #0x8
000000000067de5c	bl	__ZN5ccSetD1Ev
000000000067de60	add	x0, sp, #0x60
000000000067de64	bl	__ZN5ccSetD1Ev
000000000067de68	b	0x67ddd4
000000000067de6c	add	w19, w19, #0x1
000000000067de70	sub	x0, x29, #0x78
000000000067de74	add	x1, sp, #0xb8
000000000067de78	bl	__ZN5ccSetmIERKS_
000000000067de7c	b	0x67dd9c
000000000067de80	add	x0, sp, #0xb8
000000000067de84	bl	__ZN5ccSetD1Ev
000000000067de88	sub	x0, x29, #0xd0
000000000067de8c	bl	__ZN5ccSetD1Ev
000000000067de90	sub	x0, x29, #0x78
000000000067de94	bl	__ZN5ccSetD1Ev
000000000067de98	mov	x0, x19
000000000067de9c	ldp	x29, x30, [sp, #0x1e0]
000000000067dea0	ldp	x20, x19, [sp, #0x1d0]
000000000067dea4	ldp	x22, x21, [sp, #0x1c0]
000000000067dea8	add	sp, sp, #0x1f0
000000000067deac	ret
000000000067deb0	mov	x19, x0
000000000067deb4	b	0x67df00
000000000067deb8	b	0x67debc
000000000067debc	mov	x19, x0
000000000067dec0	b	0x67df08
000000000067dec4	b	0x67dee4
000000000067dec8	mov	x19, x0
000000000067decc	add	x0, sp, #0x8
000000000067ded0	bl	__ZN5ccSetD1Ev
000000000067ded4	b	0x67def0
000000000067ded8	b	0x67deec
000000000067dedc	b	0x67deec
000000000067dee0	b	0x67dee4
000000000067dee4	mov	x19, x0
000000000067dee8	b	0x67def8
000000000067deec	mov	x19, x0
000000000067def0	add	x0, sp, #0x60
000000000067def4	bl	__ZN5ccSetD1Ev
000000000067def8	add	x0, sp, #0xb8
000000000067defc	bl	__ZN5ccSetD1Ev
000000000067df00	sub	x0, x29, #0xd0
000000000067df04	bl	__ZN5ccSetD1Ev
000000000067df08	sub	x0, x29, #0x78
000000000067df0c	bl	__ZN5ccSetD1Ev
000000000067df10	mov	x0, x19
000000000067df14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::Path_BB(int, ccSet const&) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo7Path_BBEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：108 行

```asm
00000000006805a4	sub	sp, sp, #0x150
00000000006805a8	stp	x24, x23, [sp, #0x110]
00000000006805ac	stp	x22, x21, [sp, #0x120]
00000000006805b0	stp	x20, x19, [sp, #0x130]
00000000006805b4	stp	x29, x30, [sp, #0x140]
00000000006805b8	add	x29, sp, #0x140
00000000006805bc	mov	x21, x2
00000000006805c0	mov	x20, x1
00000000006805c4	mov	x22, x0
00000000006805c8	mov	x19, x8
00000000006805cc	ldrh	w1, [x0, #0x2]
00000000006805d0	mov	x0, x8
00000000006805d4	bl	__ZN5ccSetC1Ei
00000000006805d8	ldrh	w1, [x22, #0x2]
00000000006805dc	sub	x0, x29, #0x88
00000000006805e0	bl	__ZN5ccSetC1Ei
00000000006805e4	ldrh	w1, [x22, #0x2]
00000000006805e8	add	x0, sp, #0x60
00000000006805ec	bl	__ZN5ccSetC1Ei
00000000006805f0	mov	x0, x19
00000000006805f4	mov	x1, x20
00000000006805f8	mov	w2, #0x1
00000000006805fc	bl	__ZN5ccSet6SetMemEib
0000000000680600	sub	x0, x29, #0x88
0000000000680604	mov	x1, x20
0000000000680608	mov	w2, #0x1
000000000068060c	bl	__ZN5ccSet6SetMemEib
0000000000680610	ldur	w8, [x29, #-0x38]
0000000000680614	cmn	w8, #0x1
0000000000680618	b.eq	0x6806b4
000000000068061c	add	x0, sp, #0x60
0000000000680620	bl	__ZN5ccSet5clearEv
0000000000680624	sub	x0, x29, #0x88
0000000000680628	mov	w1, #-0x1
000000000068062c	bl	__ZNK5ccSet7NextMemEi
0000000000680630	mov	x23, x0
0000000000680634	cmn	w23, #0x1
0000000000680638	b.eq	0x680674
000000000068063c	add	x8, sp, #0x8
0000000000680640	mov	x0, x22
0000000000680644	mov	x1, x23
0000000000680648	bl	__ZNK16ccAbasTargetInfo8Alpha_BBEi
000000000068064c	add	x0, sp, #0x60
0000000000680650	add	x1, sp, #0x8
0000000000680654	bl	__ZN5ccSetpLERKS_
0000000000680658	add	x0, sp, #0x8
000000000068065c	bl	__ZN5ccSetD1Ev
0000000000680660	sub	x0, x29, #0x88
0000000000680664	mov	x1, x23
0000000000680668	bl	__ZNK5ccSet7NextMemEi
000000000068066c	mov	x23, x0
0000000000680670	b	0x680634
0000000000680674	add	x8, sp, #0x8
0000000000680678	mov	x0, x19
000000000068067c	mov	x1, x21
0000000000680680	bl	__ZNK5ccSetorERKS_
0000000000680684	add	x0, sp, #0x60
0000000000680688	add	x1, sp, #0x8
000000000068068c	bl	__ZN5ccSetmIERKS_
0000000000680690	add	x0, sp, #0x8
0000000000680694	bl	__ZN5ccSetD1Ev
0000000000680698	add	x1, sp, #0x60
000000000068069c	mov	x0, x19
00000000006806a0	bl	__ZN5ccSetpLERKS_
00000000006806a4	sub	x0, x29, #0x88
00000000006806a8	add	x1, sp, #0x60
00000000006806ac	bl	__ZN5ccSetaSERKS_
00000000006806b0	b	0x680610
00000000006806b4	mov	x0, x21
00000000006806b8	mov	x1, x20
00000000006806bc	bl	__ZNK5ccSet5IsMemEi
00000000006806c0	cbz	w0, 0x6806d4
00000000006806c4	mov	x0, x19
00000000006806c8	mov	x1, x20
00000000006806cc	mov	w2, #0x0
00000000006806d0	bl	__ZN5ccSet6SetMemEib
00000000006806d4	add	x0, sp, #0x60
00000000006806d8	bl	__ZN5ccSetD1Ev
00000000006806dc	sub	x0, x29, #0x88
00000000006806e0	bl	__ZN5ccSetD1Ev
00000000006806e4	ldp	x29, x30, [sp, #0x140]
00000000006806e8	ldp	x20, x19, [sp, #0x130]
00000000006806ec	ldp	x22, x21, [sp, #0x120]
00000000006806f0	ldp	x24, x23, [sp, #0x110]
00000000006806f4	add	sp, sp, #0x150
00000000006806f8	ret
00000000006806fc	mov	x20, x0
0000000000680700	b	0x68073c
0000000000680704	mov	x20, x0
0000000000680708	b	0x680744
000000000068070c	b	0x680730
0000000000680710	b	0x680720
0000000000680714	b	0x680730
0000000000680718	b	0x680730
000000000068071c	b	0x680730
0000000000680720	mov	x20, x0
0000000000680724	add	x0, sp, #0x8
0000000000680728	bl	__ZN5ccSetD1Ev
000000000068072c	b	0x680734
0000000000680730	mov	x20, x0
0000000000680734	add	x0, sp, #0x60
0000000000680738	bl	__ZN5ccSetD1Ev
000000000068073c	sub	x0, x29, #0x88
0000000000680740	bl	__ZN5ccSetD1Ev
0000000000680744	mov	x0, x19
0000000000680748	bl	__ZN5ccSetD1Ev
000000000068074c	mov	x0, x20
0000000000680750	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::Path_AA(int, ccSet const&) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo7Path_AAEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：104 行

```asm
0000000000680404	sub	sp, sp, #0x150
0000000000680408	stp	x24, x23, [sp, #0x110]
000000000068040c	stp	x22, x21, [sp, #0x120]
0000000000680410	stp	x20, x19, [sp, #0x130]
0000000000680414	stp	x29, x30, [sp, #0x140]
0000000000680418	add	x29, sp, #0x140
000000000068041c	mov	x21, x2
0000000000680420	mov	x20, x1
0000000000680424	mov	x22, x0
0000000000680428	mov	x19, x8
000000000068042c	ldrh	w1, [x0]
0000000000680430	mov	x0, x8
0000000000680434	bl	__ZN5ccSetC1Ei
0000000000680438	ldrh	w1, [x22]
000000000068043c	sub	x0, x29, #0x88
0000000000680440	bl	__ZN5ccSetC1Ei
0000000000680444	ldrh	w1, [x22]
0000000000680448	add	x0, sp, #0x60
000000000068044c	bl	__ZN5ccSetC1Ei
0000000000680450	mov	x0, x19
0000000000680454	mov	x1, x20
0000000000680458	mov	w2, #0x1
000000000068045c	bl	__ZN5ccSet6SetMemEib
0000000000680460	sub	x0, x29, #0x88
0000000000680464	mov	x1, x20
0000000000680468	mov	w2, #0x1
000000000068046c	bl	__ZN5ccSet6SetMemEib
0000000000680470	add	x22, x22, #0x660
0000000000680474	ldur	w8, [x29, #-0x38]
0000000000680478	cmn	w8, #0x1
000000000068047c	b.eq	0x68050c
0000000000680480	add	x0, sp, #0x60
0000000000680484	bl	__ZN5ccSet5clearEv
0000000000680488	sub	x0, x29, #0x88
000000000068048c	mov	w1, #-0x1
0000000000680490	bl	__ZNK5ccSet7NextMemEi
0000000000680494	mov	x23, x0
0000000000680498	cmn	w23, #0x1
000000000068049c	b.eq	0x6804cc
00000000006804a0	mov	x0, x22
00000000006804a4	mov	x1, x23
00000000006804a8	bl	__ZNK10ccSetArrayixEi
00000000006804ac	mov	x1, x0
00000000006804b0	add	x0, sp, #0x60
00000000006804b4	bl	__ZN5ccSetpLERKS_
00000000006804b8	sub	x0, x29, #0x88
00000000006804bc	mov	x1, x23
00000000006804c0	bl	__ZNK5ccSet7NextMemEi
00000000006804c4	mov	x23, x0
00000000006804c8	b	0x680498
00000000006804cc	add	x8, sp, #0x8
00000000006804d0	mov	x0, x19
00000000006804d4	mov	x1, x21
00000000006804d8	bl	__ZNK5ccSetorERKS_
00000000006804dc	add	x0, sp, #0x60
00000000006804e0	add	x1, sp, #0x8
00000000006804e4	bl	__ZN5ccSetmIERKS_
00000000006804e8	add	x0, sp, #0x8
00000000006804ec	bl	__ZN5ccSetD1Ev
00000000006804f0	add	x1, sp, #0x60
00000000006804f4	mov	x0, x19
00000000006804f8	bl	__ZN5ccSetpLERKS_
00000000006804fc	sub	x0, x29, #0x88
0000000000680500	add	x1, sp, #0x60
0000000000680504	bl	__ZN5ccSetaSERKS_
0000000000680508	b	0x680474
000000000068050c	mov	x0, x21
0000000000680510	mov	x1, x20
0000000000680514	bl	__ZNK5ccSet5IsMemEi
0000000000680518	cbz	w0, 0x68052c
000000000068051c	mov	x0, x19
0000000000680520	mov	x1, x20
0000000000680524	mov	w2, #0x0
0000000000680528	bl	__ZN5ccSet6SetMemEib
000000000068052c	add	x0, sp, #0x60
0000000000680530	bl	__ZN5ccSetD1Ev
0000000000680534	sub	x0, x29, #0x88
0000000000680538	bl	__ZN5ccSetD1Ev
000000000068053c	ldp	x29, x30, [sp, #0x140]
0000000000680540	ldp	x20, x19, [sp, #0x130]
0000000000680544	ldp	x22, x21, [sp, #0x120]
0000000000680548	ldp	x24, x23, [sp, #0x110]
000000000068054c	add	sp, sp, #0x150
0000000000680550	ret
0000000000680554	mov	x20, x0
0000000000680558	b	0x68058c
000000000068055c	mov	x20, x0
0000000000680560	b	0x680594
0000000000680564	b	0x680580
0000000000680568	mov	x20, x0
000000000068056c	add	x0, sp, #0x8
0000000000680570	bl	__ZN5ccSetD1Ev
0000000000680574	b	0x680584
0000000000680578	b	0x680580
000000000068057c	b	0x680580
0000000000680580	mov	x20, x0
0000000000680584	add	x0, sp, #0x60
0000000000680588	bl	__ZN5ccSetD1Ev
000000000068058c	sub	x0, x29, #0x88
0000000000680590	bl	__ZN5ccSetD1Ev
0000000000680594	mov	x0, x19
0000000000680598	bl	__ZN5ccSetD1Ev
000000000068059c	mov	x0, x20
00000000006805a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::AtomsAreFeatureless(std::__1::vector<int, std::__1::allocator<int>>&) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo19AtomsAreFeaturelessERNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
000000000067d8a0	stp	x22, x21, [sp, #-0x30]!
000000000067d8a4	stp	x20, x19, [sp, #0x10]
000000000067d8a8	stp	x29, x30, [sp, #0x20]
000000000067d8ac	add	x29, sp, #0x20
000000000067d8b0	mov	x21, x1
000000000067d8b4	mov	x20, x0
000000000067d8b8	ldrh	w1, [x0]
000000000067d8bc	ldp	x19, x8, [x21]
000000000067d8c0	sub	x8, x8, x19
000000000067d8c4	cmp	x1, x8, asr #2
000000000067d8c8	b.ls	0x67d8dc
000000000067d8cc	mov	x0, x21
000000000067d8d0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
000000000067d8d4	ldp	x19, x8, [x21]
000000000067d8d8	sub	x8, x8, x19
000000000067d8dc	cmp	x8, #0x1
000000000067d8e0	b.lt	0x67d90c
000000000067d8e4	lsr	x9, x8, #2
000000000067d8e8	cmp	x8, #0x3
000000000067d8ec	cset	w8, hi
000000000067d8f0	sub	x8, x9, x8
000000000067d8f4	lsl	x8, x8, #2
000000000067d8f8	add	x2, x8, #0x4
000000000067d8fc	adrp	x1, 748 ; 0x969000
000000000067d900	add	x1, x1, #0x8f0
000000000067d904	mov	x0, x19
000000000067d908	bl	0x8896ac ; symbol stub for: _memset_pattern16
000000000067d90c	ldrh	w8, [x20]
000000000067d910	cbz	w8, 0x67d970
000000000067d914	ldr	x9, [x20, #0x50]
000000000067d918	mov	x10, x8
000000000067d91c	mov	x11, x19
000000000067d920	ldrh	w12, [x9]
000000000067d924	cmp	w12, #0x6
000000000067d928	b.eq	0x67d930
000000000067d92c	str	wzr, [x11]
000000000067d930	add	x11, x11, #0x4
000000000067d934	add	x9, x9, #0x2
000000000067d938	subs	w10, w10, #0x1
000000000067d93c	b.ne	0x67d920
000000000067d940	ldrb	w9, [x20, #0x7a8]
000000000067d944	cbz	w9, 0x67d970
000000000067d948	ldr	x9, [x20, #0x38]
000000000067d94c	mov	x10, x8
000000000067d950	mov	x11, x19
000000000067d954	ldrh	w12, [x9]
000000000067d958	cbz	w12, 0x67d960
000000000067d95c	str	wzr, [x11]
000000000067d960	add	x11, x11, #0x4
000000000067d964	add	x9, x9, #0x2
000000000067d968	subs	w10, w10, #0x1
000000000067d96c	b.ne	0x67d954
000000000067d970	ldrb	w9, [x20, #0x7ab]
000000000067d974	cbz	w9, 0x67d9a4
000000000067d978	cbz	w8, 0x67d9dc
000000000067d97c	ldr	x9, [x20, #0x68]
000000000067d980	mov	x10, x8
000000000067d984	mov	x11, x19
000000000067d988	ldrh	w12, [x9]
000000000067d98c	cbz	w12, 0x67d994
000000000067d990	str	wzr, [x11]
000000000067d994	add	x11, x11, #0x4
000000000067d998	add	x9, x9, #0x2
000000000067d99c	subs	w10, w10, #0x1
000000000067d9a0	b.ne	0x67d988
000000000067d9a4	ldrb	w9, [x20, #0x7aa]
000000000067d9a8	cmp	w9, #0x0
000000000067d9ac	ccmp	w8, #0x0, #0x4, ne
000000000067d9b0	b.eq	0x67d9dc
000000000067d9b4	ldr	x9, [x20, #0xc8]
000000000067d9b8	mov	x10, x8
000000000067d9bc	mov	x11, x19
000000000067d9c0	ldrh	w12, [x9]
000000000067d9c4	cbz	w12, 0x67d9cc
000000000067d9c8	str	wzr, [x11]
000000000067d9cc	add	x11, x11, #0x4
000000000067d9d0	add	x9, x9, #0x2
000000000067d9d4	subs	w10, w10, #0x1
000000000067d9d8	b.ne	0x67d9c0
000000000067d9dc	ldrb	w9, [x20, #0x7a9]
000000000067d9e0	cmp	w9, #0x0
000000000067d9e4	ccmp	w8, #0x0, #0x4, ne
000000000067d9e8	b.eq	0x67da0c
000000000067d9ec	ldr	x9, [x20, #0x3b8]
000000000067d9f0	ldrh	w10, [x9]
000000000067d9f4	cbz	w10, 0x67d9fc
000000000067d9f8	str	wzr, [x19]
000000000067d9fc	add	x19, x19, #0x4
000000000067da00	add	x9, x9, #0x2
000000000067da04	subs	w8, w8, #0x1
000000000067da08	b.ne	0x67d9f0
000000000067da0c	ldp	x29, x30, [sp, #0x20]
000000000067da10	ldp	x20, x19, [sp, #0x10]
000000000067da14	ldp	x22, x21, [sp], #0x30
000000000067da18	ret
```

### `ccAbasTargetInfo::DeriveCyclicFlags()`

- **符号原名**：`__ZN16ccAbasTargetInfo17DeriveCyclicFlagsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
0000000000679830	stp	x20, x19, [sp, #-0x20]!
0000000000679834	stp	x29, x30, [sp, #0x10]
0000000000679838	add	x29, sp, #0x10
000000000067983c	mov	x19, x0
0000000000679840	add	x20, x0, #0x4c0
0000000000679844	mov	x0, x20
0000000000679848	mov	w1, #-0x1
000000000067984c	bl	__ZNK5ccSet7NextMemEi
0000000000679850	cmn	w0, #0x1
0000000000679854	b.eq	0x6798ac
0000000000679858	mov	x1, x0
000000000067985c	ldr	x8, [x19, #0x478]
0000000000679860	ldr	w9, [x8, w1, sxtw #2]
0000000000679864	orr	w9, w9, #0x1
0000000000679868	str	w9, [x8, w1, sxtw #2]
000000000067986c	ldr	x8, [x19, #0x98]
0000000000679870	ldrh	w8, [x8, w1, sxtw #1]
0000000000679874	ldr	x9, [x19, #0x460]
0000000000679878	ldr	w10, [x9, x8, lsl #2]
000000000067987c	orr	w10, w10, #0x1
0000000000679880	str	w10, [x9, x8, lsl #2]
0000000000679884	ldr	x8, [x19, #0xb0]
0000000000679888	ldrh	w8, [x8, w1, sxtw #1]
000000000067988c	ldr	w10, [x9, x8, lsl #2]
0000000000679890	orr	w10, w10, #0x1
0000000000679894	str	w10, [x9, x8, lsl #2]
0000000000679898	mov	x0, x20
000000000067989c	bl	__ZNK5ccSet7NextMemEi
00000000006798a0	mov	x1, x0
00000000006798a4	cmn	w0, #0x1
00000000006798a8	b.ne	0x67985c
00000000006798ac	ldrh	w8, [x19, #0x2]
00000000006798b0	cbz	x8, 0x679920
00000000006798b4	mov	x9, #0x0
00000000006798b8	ldr	x10, [x19, #0x20]
00000000006798bc	ldrb	w11, [x10, x9]
00000000006798c0	cmp	w11, #0x6
00000000006798c4	b.ne	0x679914
00000000006798c8	ldr	x11, [x19, #0x308]
00000000006798cc	ldrb	w11, [x11, x9]
00000000006798d0	cmp	w11, #0x1
00000000006798d4	b.ne	0x679914
00000000006798d8	ldr	x11, [x19, #0x478]
00000000006798dc	ldr	w12, [x11, x9, lsl #2]
00000000006798e0	orr	w12, w12, #0x1
00000000006798e4	str	w12, [x11, x9, lsl #2]
00000000006798e8	ldr	x11, [x19, #0x98]
00000000006798ec	ldrh	w11, [x11, x9, lsl #1]
00000000006798f0	ldr	x12, [x19, #0x460]
00000000006798f4	ldr	w13, [x12, x11, lsl #2]
00000000006798f8	orr	w13, w13, #0x1
00000000006798fc	str	w13, [x12, x11, lsl #2]
0000000000679900	ldr	x11, [x19, #0xb0]
0000000000679904	ldrh	w11, [x11, x9, lsl #1]
0000000000679908	ldr	w13, [x12, x11, lsl #2]
000000000067990c	orr	w13, w13, #0x1
0000000000679910	str	w13, [x12, x11, lsl #2]
0000000000679914	add	x9, x9, #0x1
0000000000679918	cmp	x8, x9
000000000067991c	b.ne	0x6798bc
0000000000679920	add	x20, x19, #0x518
0000000000679924	mov	x0, x20
0000000000679928	mov	w1, #-0x1
000000000067992c	bl	__ZNK5ccSet7NextMemEi
0000000000679930	cmn	w0, #0x1
0000000000679934	b.eq	0x67998c
0000000000679938	mov	x1, x0
000000000067993c	ldr	x8, [x19, #0x478]
0000000000679940	ldr	w9, [x8, w1, sxtw #2]
0000000000679944	orr	w9, w9, #0x40
0000000000679948	str	w9, [x8, w1, sxtw #2]
000000000067994c	ldr	x8, [x19, #0x98]
0000000000679950	ldrh	w8, [x8, w1, sxtw #1]
0000000000679954	ldr	x9, [x19, #0x460]
0000000000679958	ldr	w10, [x9, x8, lsl #2]
000000000067995c	orr	w10, w10, #0x40
0000000000679960	str	w10, [x9, x8, lsl #2]
0000000000679964	ldr	x8, [x19, #0xb0]
0000000000679968	ldrh	w8, [x8, w1, sxtw #1]
000000000067996c	ldr	w10, [x9, x8, lsl #2]
0000000000679970	orr	w10, w10, #0x40
0000000000679974	str	w10, [x9, x8, lsl #2]
0000000000679978	mov	x0, x20
000000000067997c	bl	__ZNK5ccSet7NextMemEi
0000000000679980	mov	x1, x0
0000000000679984	cmn	w0, #0x1
0000000000679988	b.ne	0x67993c
000000000067998c	ldp	x29, x30, [sp, #0x10]
0000000000679990	ldp	x20, x19, [sp], #0x20
0000000000679994	ret
```

### `ccAbasTargetInfo::Pack_HCount(ccStreamPacker&, int, bool) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo11Pack_HCountER14ccStreamPackerib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
000000000067f654	sub	sp, sp, #0x70
000000000067f658	stp	x28, x27, [sp, #0x10]
000000000067f65c	stp	x26, x25, [sp, #0x20]
000000000067f660	stp	x24, x23, [sp, #0x30]
000000000067f664	stp	x22, x21, [sp, #0x40]
000000000067f668	stp	x20, x19, [sp, #0x50]
000000000067f66c	stp	x29, x30, [sp, #0x60]
000000000067f670	add	x29, sp, #0x60
000000000067f674	mov	x8, x2
000000000067f678	mov	x19, x1
000000000067f67c	ldr	x24, [x0, #0x4a8]
000000000067f680	ldrh	w9, [x24, w2, sxtw #1]
000000000067f684	sxtw	x25, w8
000000000067f688	ubfx	w20, w9, #11, #4
000000000067f68c	and	w26, w9, #0xf
000000000067f690	and	w27, w9, #0x7f0
000000000067f694	cmp	w27, #0x0
000000000067f698	ccmp	w20, w26, #0x0, eq
000000000067f69c	b.ne	0x67f6bc
000000000067f6a0	mov	x22, x3
000000000067f6a4	mov	x21, x0
000000000067f6a8	add	x2, sp, #0xf
000000000067f6ac	mov	x1, x8
000000000067f6b0	bl	__ZNK16ccAbasTargetInfo29SumOfExplicitBondOrdersToAtomEiPb
000000000067f6b4	ldrb	w8, [sp, #0xf]
000000000067f6b8	cbz	w8, 0x67f73c
000000000067f6bc	mov	w1, #0x1
000000000067f6c0	mov	x0, x19
000000000067f6c4	bl	__ZN14ccStreamPacker8_BooleanEb
000000000067f6c8	cbz	w0, 0x67f71c
000000000067f6cc	cmp	w27, #0x0
000000000067f6d0	ccmp	w20, w26, #0x0, eq
000000000067f6d4	cset	w21, eq
000000000067f6d8	mov	x0, x19
000000000067f6dc	mov	x1, x21
000000000067f6e0	bl	__ZN14ccStreamPacker8_BooleanEb
000000000067f6e4	cmp	w21, #0x1
000000000067f6e8	b.ne	0x67f700
000000000067f6ec	mov	x0, x19
000000000067f6f0	mov	w1, #0x4
000000000067f6f4	mov	x2, x20
000000000067f6f8	bl	__ZN14ccStreamPacker11Append_WordEih
000000000067f6fc	b	0x67f71c
000000000067f700	ldrh	w8, [x24, x25, lsl #1]
000000000067f704	lsr	w9, w8, #3
000000000067f708	and	w2, w9, #0xf00
000000000067f70c	bfxil	w2, w8, #0, #8
000000000067f710	mov	x0, x19
000000000067f714	mov	w1, #0xc
000000000067f718	bl	__ZN14ccStreamPacker9Append_16Eit
000000000067f71c	ldp	x29, x30, [sp, #0x60]
000000000067f720	ldp	x20, x19, [sp, #0x50]
000000000067f724	ldp	x22, x21, [sp, #0x40]
000000000067f728	ldp	x24, x23, [sp, #0x30]
000000000067f72c	ldp	x26, x25, [sp, #0x20]
000000000067f730	ldp	x28, x27, [sp, #0x10]
000000000067f734	add	sp, sp, #0x70
000000000067f738	ret
000000000067f73c	mov	x23, x0
000000000067f740	ldr	x8, [x21, #0x50]
000000000067f744	ldrh	w1, [x8, x25, lsl #1]
000000000067f748	adrp	x0, 886 ; 0x9f5000
000000000067f74c	add	x0, x0, #0x780
000000000067f750	mov	x2, x23
000000000067f754	bl	__ZNK15ccPeriodicTable18GetIntendedValenceEii
000000000067f758	sub	w8, w0, w23
000000000067f75c	cmp	w20, w8
000000000067f760	cset	w1, ne
000000000067f764	b.ne	0x67f6c0
000000000067f768	tbnz	w22, #0x0, 0x67f6c0
000000000067f76c	ldr	x8, [x21, #0x50]
000000000067f770	ldrh	w8, [x8, x25, lsl #1]
000000000067f774	cmp	w8, #0xe
000000000067f778	add	w8, w23, w20
000000000067f77c	ccmp	w8, #0x3, #0x0, hi
000000000067f780	cset	w1, hi
000000000067f784	b	0x67f6c0
```

### `ccAbasTargetInfo::FillCoordinates_Cc()`

- **符号原名**：`__ZN16ccAbasTargetInfo18FillCoordinates_CcEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
0000000000679660	sub	sp, sp, #0x70
0000000000679664	stp	x26, x25, [sp, #0x20]
0000000000679668	stp	x24, x23, [sp, #0x30]
000000000067966c	stp	x22, x21, [sp, #0x40]
0000000000679670	stp	x20, x19, [sp, #0x50]
0000000000679674	stp	x29, x30, [sp, #0x60]
0000000000679678	add	x29, sp, #0x60
000000000067967c	mov	x19, x0
0000000000679680	ldr	x0, [x0, #0x790]
0000000000679684	add	x1, x19, #0x438
0000000000679688	bl	__Z32ccComputeCoordinateScalingFactorRK20ccMoleculeOrReactionRd
000000000067968c	add	x20, x19, #0x440
0000000000679690	ldrh	w1, [x19]
0000000000679694	stp	xzr, xzr, [sp, #0x8]
0000000000679698	str	xzr, [sp, #0x18]
000000000067969c	add	x2, sp, #0x8
00000000006796a0	mov	x0, x20
00000000006796a4	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEE6resizeEmRKS1_
00000000006796a8	ldr	x0, [x19, #0x790]
00000000006796ac	ldr	x8, [x0]
00000000006796b0	ldr	x8, [x8, #0xd0]
00000000006796b4	mov	x1, #0x0
00000000006796b8	blr	x8
00000000006796bc	cbz	x0, 0x679758
00000000006796c0	mov	x21, x0
00000000006796c4	mov	w23, #0x0
00000000006796c8	mov	w24, #0x18
00000000006796cc	ldr	x8, [x21]
00000000006796d0	ldr	x8, [x8, #0x130]
00000000006796d4	mov	x0, x21
00000000006796d8	blr	x8
00000000006796dc	cmp	w0, #0x1
00000000006796e0	b.lt	0x67973c
00000000006796e4	mov	w22, #0x0
00000000006796e8	smull	x25, w23, w24
00000000006796ec	ldr	x8, [x21]
00000000006796f0	ldr	x8, [x8, #0x198]
00000000006796f4	mov	x0, x21
00000000006796f8	mov	x1, x22
00000000006796fc	blr	x8
0000000000679700	ldr	x8, [x20]
0000000000679704	add	x8, x8, x25
0000000000679708	ldur	q0, [x0, #0x18]
000000000067970c	str	q0, [x8]
0000000000679710	ldr	d0, [x0, #0x28]
0000000000679714	str	d0, [x8, #0x10]
0000000000679718	add	w22, w22, #0x1
000000000067971c	ldr	x8, [x21]
0000000000679720	ldr	x8, [x8, #0x130]
0000000000679724	mov	x0, x21
0000000000679728	blr	x8
000000000067972c	add	x25, x25, #0x18
0000000000679730	cmp	w22, w0
0000000000679734	b.lt	0x6796ec
0000000000679738	add	w23, w23, w22
000000000067973c	ldr	x0, [x19, #0x790]
0000000000679740	ldr	x8, [x0]
0000000000679744	ldr	x8, [x8, #0xd0]
0000000000679748	mov	x1, x21
000000000067974c	blr	x8
0000000000679750	mov	x21, x0
0000000000679754	cbnz	x0, 0x6796cc
0000000000679758	ldp	x29, x30, [sp, #0x60]
000000000067975c	ldp	x20, x19, [sp, #0x50]
0000000000679760	ldp	x22, x21, [sp, #0x40]
0000000000679764	ldp	x24, x23, [sp, #0x30]
0000000000679768	ldp	x26, x25, [sp, #0x20]
000000000067976c	add	sp, sp, #0x70
0000000000679770	ret
```

### `ccAbasTargetInfo::Alpha_BB(int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo8Alpha_BBEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
0000000000680754	sub	sp, sp, #0x90
0000000000680758	stp	x22, x21, [sp, #0x60]
000000000068075c	stp	x20, x19, [sp, #0x70]
0000000000680760	stp	x29, x30, [sp, #0x80]
0000000000680764	add	x29, sp, #0x80
0000000000680768	mov	x20, x1
000000000068076c	mov	x21, x0
0000000000680770	mov	x19, x8
0000000000680774	ldrh	w1, [x0]
0000000000680778	add	x0, sp, #0x8
000000000068077c	bl	__ZN5ccSetC1Ei
0000000000680780	ldr	x8, [x21, #0x98]
0000000000680784	ldrh	w1, [x8, w20, sxtw #1]
0000000000680788	add	x0, sp, #0x8
000000000068078c	mov	w2, #0x1
0000000000680790	bl	__ZN5ccSet6SetMemEib
0000000000680794	sxtw	x8, w20
0000000000680798	ldr	x9, [x21, #0xb0]
000000000068079c	ldrh	w1, [x9, x8, lsl #1]
00000000006807a0	add	x0, sp, #0x8
00000000006807a4	mov	w2, #0x1
00000000006807a8	bl	__ZN5ccSet6SetMemEib
00000000006807ac	ldrh	w1, [x21, #0x2]
00000000006807b0	mov	x0, x19
00000000006807b4	bl	__ZN5ccSetC1Ei
00000000006807b8	add	x0, sp, #0x8
00000000006807bc	mov	w1, #-0x1
00000000006807c0	bl	__ZNK5ccSet7NextMemEi
00000000006807c4	mov	x22, x0
00000000006807c8	add	x21, x21, #0x698
00000000006807cc	cmn	w22, #0x1
00000000006807d0	b.eq	0x680800
00000000006807d4	mov	x0, x21
00000000006807d8	mov	x1, x22
00000000006807dc	bl	__ZNK10ccSetArrayixEi
00000000006807e0	mov	x1, x0
00000000006807e4	mov	x0, x19
00000000006807e8	bl	__ZN5ccSetpLERKS_
00000000006807ec	add	x0, sp, #0x8
00000000006807f0	mov	x1, x22
00000000006807f4	bl	__ZNK5ccSet7NextMemEi
00000000006807f8	mov	x22, x0
00000000006807fc	b	0x6807cc
0000000000680800	add	x0, sp, #0x8
0000000000680804	bl	__ZN5ccSetD1Ev
0000000000680808	mov	x0, x19
000000000068080c	mov	x1, x20
0000000000680810	mov	w2, #0x0
0000000000680814	bl	__ZN5ccSet6SetMemEib
0000000000680818	ldp	x29, x30, [sp, #0x80]
000000000068081c	ldp	x20, x19, [sp, #0x70]
0000000000680820	ldp	x22, x21, [sp, #0x60]
0000000000680824	add	sp, sp, #0x90
0000000000680828	ret
000000000068082c	mov	x20, x0
0000000000680830	mov	x0, x19
0000000000680834	b	0x680858
0000000000680838	b	0x680848
000000000068083c	b	0x680840
0000000000680840	mov	x20, x0
0000000000680844	b	0x680854
0000000000680848	mov	x20, x0
000000000068084c	mov	x0, x19
0000000000680850	bl	__ZN5ccSetD1Ev
0000000000680854	add	x0, sp, #0x8
0000000000680858	bl	__ZN5ccSetD1Ev
000000000068085c	mov	x0, x20
0000000000680860	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::IndeterminateImplicitHydrogensOnAtom(int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo36IndeterminateImplicitHydrogensOnAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000006799e8	stp	x20, x19, [sp, #-0x20]!
00000000006799ec	stp	x29, x30, [sp, #0x10]
00000000006799f0	add	x29, sp, #0x10
00000000006799f4	ldrh	w8, [x0, #0x730]
00000000006799f8	mov	w9, #0x64
00000000006799fc	ldrb	w10, [x0, #0x732]
0000000000679a00	madd	w9, w8, w9, w10
0000000000679a04	mov	w10, #0x16a8
0000000000679a08	cmp	w9, w10
0000000000679a0c	b.hi	0x679a24
0000000000679a10	cmp	w8, #0x39
0000000000679a14	b.lo	0x679a34
0000000000679a18	ldr	w8, [x0, #0x788]
0000000000679a1c	cmn	w8, #0x1
0000000000679a20	b.eq	0x679a34
0000000000679a24	add	x0, x0, #0x738
0000000000679a28	ldp	x29, x30, [sp, #0x10]
0000000000679a2c	ldp	x20, x19, [sp], #0x20
0000000000679a30	b	__ZNK5ccSet5IsMemEi
0000000000679a34	ldr	x8, [x0, #0x38]
0000000000679a38	ldrh	w8, [x8, w1, sxtw #1]
0000000000679a3c	and	w8, w8, #0xfffe
0000000000679a40	cmp	w8, #0xffe
0000000000679a44	b.eq	0x679ad8
0000000000679a48	sxtw	x8, w1
0000000000679a4c	ldr	x9, [x0, #0x50]
0000000000679a50	ldrh	w19, [x9, w1, sxtw #1]
0000000000679a54	ldr	x9, [x0, #0x8]
0000000000679a58	ldrb	w9, [x9, x8]
0000000000679a5c	cmp	w9, #0x2
0000000000679a60	b.ne	0x679aac
0000000000679a64	ldr	x9, [x0, #0x290]
0000000000679a68	mov	w10, #0x58
0000000000679a6c	smaddl	x9, w8, w10, x9
0000000000679a70	ldr	w9, [x9, #0x50]
0000000000679a74	cmn	w9, #0x1
0000000000679a78	b.ne	0x679ad8
0000000000679a7c	ldr	x9, [x0, #0x248]
0000000000679a80	lsl	x8, x8, #2
0000000000679a84	ldrsh	w9, [x9, x8]
0000000000679a88	cmn	w9, #0x1e7
0000000000679a8c	b.ne	0x679ad8
0000000000679a90	ldr	x9, [x0, #0x260]
0000000000679a94	ldrsh	w8, [x9, x8]
0000000000679a98	cmn	w8, #0x1e7
0000000000679a9c	b.ne	0x679ad8
0000000000679aa0	bl	__ZNK16ccAbasTargetInfo22GetLinkNodeRepeatCountEi
0000000000679aa4	cmn	w0, #0x1e7
0000000000679aa8	b.ne	0x679ad8
0000000000679aac	and	w8, w19, #0xffff
0000000000679ab0	sub	w9, w8, #0x77
0000000000679ab4	cmn	w9, #0x77
0000000000679ab8	b.hi	0x679ae8
0000000000679abc	sub	w8, w8, #0xde
0000000000679ac0	cmp	w8, #0x4
0000000000679ac4	b.hi	0x679ad8
0000000000679ac8	mov	w9, #0x6
0000000000679acc	lsr	w8, w9, w8
0000000000679ad0	and	w0, w8, #0x1
0000000000679ad4	b	0x679adc
0000000000679ad8	mov	w0, #0x1
0000000000679adc	ldp	x29, x30, [sp, #0x10]
0000000000679ae0	ldp	x20, x19, [sp], #0x20
0000000000679ae4	ret
0000000000679ae8	mov	w0, #0x0
0000000000679aec	b	0x679adc
```

### `ccAbasTargetInfo::ZeroArrays_NonIndexedParts_Cc()`

- **符号原名**：`__ZN16ccAbasTargetInfo29ZeroArrays_NonIndexedParts_CcEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
000000000067927c	stp	x20, x19, [sp, #-0x20]!
0000000000679280	stp	x29, x30, [sp, #0x10]
0000000000679284	add	x29, sp, #0x10
0000000000679288	mov	x19, x0
000000000067928c	ldr	x1, [x19, #0xe8]!
0000000000679290	sub	x0, x19, #0x8
0000000000679294	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI20ccEnhancedStereoTypeiEEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000679298	stp	x19, xzr, [x19, #-0x8]
000000000067929c	add	x0, x19, #0x650
00000000006792a0	str	xzr, [x19, #0x8]
00000000006792a4	bl	__ZN5ccSet5clearEv
00000000006792a8	add	x0, x19, #0x5e8
00000000006792ac	add	x20, x19, #0x5f0
00000000006792b0	ldr	x1, [x19, #0x5f0]
00000000006792b4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000006792b8	str	x20, [x19, #0x5e8]
00000000006792bc	str	xzr, [x19, #0x5f8]
00000000006792c0	str	xzr, [x19, #0x5f0]
00000000006792c4	add	x0, x19, #0x238
00000000006792c8	add	x20, x19, #0x240
00000000006792cc	ldr	x1, [x19, #0x240]
00000000006792d0	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000006792d4	str	x20, [x19, #0x238]
00000000006792d8	str	xzr, [x19, #0x248]
00000000006792dc	str	xzr, [x19, #0x240]
00000000006792e0	add	x0, x19, #0x1f0
00000000006792e4	add	x20, x19, #0x1f8
00000000006792e8	ldr	x1, [x19, #0x1f8]
00000000006792ec	bl	__ZNSt3__16__treeINS_12__value_typeIi14CompactPair_16EENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000006792f0	stp	xzr, xzr, [x19, #0x1f8]
00000000006792f4	str	x20, [x19, #0x1f0]
00000000006792f8	add	x0, x19, #0x1d8
00000000006792fc	add	x20, x19, #0x1e0
0000000000679300	ldr	x1, [x19, #0x1e0]
0000000000679304	bl	__ZNSt3__16__treeINS_12__value_typeIi13CompactPair_8EENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000679308	stp	xzr, xzr, [x19, #0x1e0]
000000000067930c	str	x20, [x19, #0x1d8]
0000000000679310	add	x0, x19, #0x268
0000000000679314	add	x20, x19, #0x270
0000000000679318	ldr	x1, [x19, #0x270]
000000000067931c	bl	__ZNSt3__16__treeINS_12__value_typeIi8ccGeom3dEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000679320	str	x20, [x19, #0x268]
0000000000679324	str	xzr, [x19, #0x278]
0000000000679328	str	xzr, [x19, #0x270]
000000000067932c	add	x0, x19, #0x280
0000000000679330	add	x20, x19, #0x288
0000000000679334	ldr	x1, [x19, #0x288]
0000000000679338	bl	__ZNSt3__16__treeINS_12__value_typeIi11ccSuperatomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000067933c	str	x20, [x19, #0x280]
0000000000679340	str	xzr, [x19, #0x290]
0000000000679344	add	x0, x19, #0x630
0000000000679348	str	xzr, [x19, #0x288]
000000000067934c	mov	x1, #0x0
0000000000679350	mov	x2, #-0x1
0000000000679354	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
0000000000679358	add	x0, x19, #0x2c8
000000000067935c	ldp	x29, x30, [sp, #0x10]
0000000000679360	ldp	x20, x19, [sp], #0x20
0000000000679364	b	__Z13DeleteAndNullI13ccRGroupTableEvRPT_
```

### `ccAbasTargetInfo::Compute_Alpha_Sets()`

- **符号原名**：`__ZN16ccAbasTargetInfo18Compute_Alpha_SetsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000068008c	stp	x24, x23, [sp, #-0x40]!
0000000000680090	stp	x22, x21, [sp, #0x10]
0000000000680094	stp	x20, x19, [sp, #0x20]
0000000000680098	stp	x29, x30, [sp, #0x30]
000000000068009c	add	x29, sp, #0x30
00000000006800a0	mov	x19, x0
00000000006800a4	ldrh	w20, [x0]
00000000006800a8	ldrh	w21, [x0, #0x2]
00000000006800ac	add	x0, x0, #0x660
00000000006800b0	mov	x1, x20
00000000006800b4	mov	x2, x20
00000000006800b8	bl	__ZN10ccSetArray14EmptyAndResizeEii
00000000006800bc	add	x0, x19, #0x698
00000000006800c0	mov	x1, x20
00000000006800c4	mov	x2, x21
00000000006800c8	bl	__ZN10ccSetArray14EmptyAndResizeEii
00000000006800cc	ldrh	w8, [x19, #0x2]
00000000006800d0	cbz	w8, 0x68015c
00000000006800d4	mov	x21, #0x0
00000000006800d8	mov	w24, #0x58
00000000006800dc	ldr	x8, [x19, #0x98]
00000000006800e0	ldrh	w23, [x8, x21, lsl #1]
00000000006800e4	ldr	x8, [x19, #0xb0]
00000000006800e8	ldrh	w22, [x8, x21, lsl #1]
00000000006800ec	cmp	w23, w20
00000000006800f0	b.hs	0x68011c
00000000006800f4	ldr	x8, [x19, #0x678]
00000000006800f8	smaddl	x0, w23, w24, x8
00000000006800fc	mov	x1, x22
0000000000680100	mov	w2, #0x1
0000000000680104	bl	__ZN5ccSet6SetMemEib
0000000000680108	ldr	x8, [x19, #0x6b0]
000000000068010c	smaddl	x0, w23, w24, x8
0000000000680110	mov	x1, x21
0000000000680114	mov	w2, #0x1
0000000000680118	bl	__ZN5ccSet6SetMemEib
000000000068011c	cmp	w22, w20
0000000000680120	b.hs	0x68014c
0000000000680124	ldr	x8, [x19, #0x678]
0000000000680128	smaddl	x0, w22, w24, x8
000000000068012c	mov	x1, x23
0000000000680130	mov	w2, #0x1
0000000000680134	bl	__ZN5ccSet6SetMemEib
0000000000680138	ldr	x8, [x19, #0x6b0]
000000000068013c	smaddl	x0, w22, w24, x8
0000000000680140	mov	x1, x21
0000000000680144	mov	w2, #0x1
0000000000680148	bl	__ZN5ccSet6SetMemEib
000000000068014c	add	x21, x21, #0x1
0000000000680150	ldrh	w8, [x19, #0x2]
0000000000680154	cmp	x21, x8
0000000000680158	b.lo	0x6800dc
000000000068015c	ldp	x29, x30, [sp, #0x30]
0000000000680160	ldp	x20, x19, [sp, #0x20]
0000000000680164	ldp	x22, x21, [sp, #0x10]
0000000000680168	ldp	x24, x23, [sp], #0x40
000000000068016c	ret
```

### `ccAbasTargetInfo::GetFullVersionAsString() const`

- **符号原名**：`__ZNK16ccAbasTargetInfo22GetFullVersionAsStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
000000000067c038	sub	sp, sp, #0x50
000000000067c03c	stp	x20, x19, [sp, #0x30]
000000000067c040	stp	x29, x30, [sp, #0x40]
000000000067c044	add	x29, sp, #0x40
000000000067c048	mov	x20, x0
000000000067c04c	mov	x19, x8
000000000067c050	ldrh	w0, [x0, #0x730]
000000000067c054	add	x8, sp, #0x18
000000000067c058	mov	x1, #0x0
000000000067c05c	bl	__ZN2cs8NumToStrEiPKc
000000000067c060	ldrb	w0, [x20, #0x732]
000000000067c064	adrp	x1, 702 ; 0x93a000
000000000067c068	add	x1, x1, #0x586 ; literal pool for: ".%02d"
000000000067c06c	mov	x20, sp
000000000067c070	mov	x8, sp
000000000067c074	bl	__ZN2cs8NumToStrEiPKc
000000000067c078	ldrb	w8, [sp, #0x17]
000000000067c07c	sxtb	w9, w8
000000000067c080	ldp	x10, x11, [sp]
000000000067c084	cmp	w9, #0x0
000000000067c088	csel	x1, x10, x20, lt
000000000067c08c	csel	x2, x11, x8, lt
000000000067c090	add	x0, sp, #0x18
000000000067c094	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000067c098	ldr	q0, [x0]
000000000067c09c	str	q0, [x19]
000000000067c0a0	ldr	x8, [x0, #0x10]
000000000067c0a4	str	x8, [x19, #0x10]
000000000067c0a8	stp	xzr, xzr, [x0, #0x8]
000000000067c0ac	str	xzr, [x0]
000000000067c0b0	ldrsb	w8, [sp, #0x17]
000000000067c0b4	tbz	w8, #0x1f, 0x67c0c0
000000000067c0b8	ldr	x0, [sp]
000000000067c0bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067c0c0	ldrsb	w8, [sp, #0x2f]
000000000067c0c4	tbz	w8, #0x1f, 0x67c0d0
000000000067c0c8	ldr	x0, [sp, #0x18]
000000000067c0cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067c0d0	ldp	x29, x30, [sp, #0x40]
000000000067c0d4	ldp	x20, x19, [sp, #0x30]
000000000067c0d8	add	sp, sp, #0x50
000000000067c0dc	ret
000000000067c0e0	mov	x19, x0
000000000067c0e4	ldrsb	w8, [sp, #0x17]
000000000067c0e8	tbz	w8, #0x1f, 0x67c0fc
000000000067c0ec	ldr	x0, [sp]
000000000067c0f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067c0f4	b	0x67c0fc
000000000067c0f8	mov	x19, x0
000000000067c0fc	ldrsb	w8, [sp, #0x2f]
000000000067c100	tbz	w8, #0x1f, 0x67c10c
000000000067c104	ldr	x0, [sp, #0x18]
000000000067c108	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067c10c	mov	x0, x19
000000000067c110	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::NumImplicitH(int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo12NumImplicitHEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000067d778	stp	x22, x21, [sp, #-0x30]!
000000000067d77c	stp	x20, x19, [sp, #0x10]
000000000067d780	stp	x29, x30, [sp, #0x20]
000000000067d784	add	x29, sp, #0x20
000000000067d788	mov	x20, x0
000000000067d78c	ldr	x9, [x0, #0x4a8]
000000000067d790	ldrh	w8, [x0, #0x730]
000000000067d794	mov	w10, #0x64
000000000067d798	ldrb	w11, [x0, #0x732]
000000000067d79c	madd	w8, w8, w10, w11
000000000067d7a0	ldrh	w9, [x9, w1, sxtw #1]
000000000067d7a4	cmp	w8, #0x89b
000000000067d7a8	b.lo	0x67d7e4
000000000067d7ac	lsr	w19, w9, #11
000000000067d7b0	mov	w9, #0x1324
000000000067d7b4	cmp	w8, w9
000000000067d7b8	b.hi	0x67d830
000000000067d7bc	sxtw	x8, w1
000000000067d7c0	ldr	x9, [x20, #0x8]
000000000067d7c4	ldrb	w8, [x9, x8]
000000000067d7c8	cmp	w8, #0x1
000000000067d7cc	b.eq	0x67d830
000000000067d7d0	mov	x0, x20
000000000067d7d4	bl	__ZNK16ccAbasTargetInfo36IndeterminateImplicitHydrogensOnAtomEi
000000000067d7d8	tst	w0, #0x1
000000000067d7dc	csel	w19, wzr, w19, ne
000000000067d7e0	b	0x67d830
000000000067d7e4	and	w19, w9, #0xf
000000000067d7e8	add	x0, x20, #0x660
000000000067d7ec	bl	__ZNK10ccSetArrayixEi
000000000067d7f0	mov	x21, x0
000000000067d7f4	mov	w1, #-0x1
000000000067d7f8	bl	__ZNK5ccSet7NextMemEi
000000000067d7fc	cmn	w0, #0x1
000000000067d800	b.eq	0x67d830
000000000067d804	mov	x1, x0
000000000067d808	ldr	x8, [x20, #0x50]
000000000067d80c	ldrh	w8, [x8, w1, sxtw #1]
000000000067d810	cmp	w8, #0x1
000000000067d814	cset	w8, eq
000000000067d818	sub	w19, w19, w8
000000000067d81c	mov	x0, x21
000000000067d820	bl	__ZNK5ccSet7NextMemEi
000000000067d824	mov	x1, x0
000000000067d828	cmn	w0, #0x1
000000000067d82c	b.ne	0x67d808
000000000067d830	mov	x0, x19
000000000067d834	ldp	x29, x30, [sp, #0x20]
000000000067d838	ldp	x20, x19, [sp, #0x10]
000000000067d83c	ldp	x22, x21, [sp], #0x30
000000000067d840	ret
```

### `ccAbasTargetInfo::Unpack_HCount(ccStreamUnpacker&, int)`

- **符号原名**：`__ZN16ccAbasTargetInfo13Unpack_HCountER16ccStreamUnpackeri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
0000000000680170	stp	x24, x23, [sp, #-0x40]!
0000000000680174	stp	x22, x21, [sp, #0x10]
0000000000680178	stp	x20, x19, [sp, #0x20]
000000000068017c	stp	x29, x30, [sp, #0x30]
0000000000680180	add	x29, sp, #0x30
0000000000680184	mov	x21, x2
0000000000680188	mov	x19, x1
000000000068018c	mov	x20, x0
0000000000680190	sxtw	x22, w21
0000000000680194	ldr	x23, [x0, #0x4a8]
0000000000680198	mov	x0, x1
000000000068019c	bl	__ZN16ccStreamUnpacker8_BooleanEv
00000000006801a0	cbz	w0, 0x6801c4
00000000006801a4	mov	x0, x19
00000000006801a8	bl	__ZN16ccStreamUnpacker8_BooleanEv
00000000006801ac	cbz	w0, 0x680204
00000000006801b0	mov	x0, x19
00000000006801b4	mov	w1, #0x4
00000000006801b8	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000006801bc	bfi	w0, w0, #11, #8
00000000006801c0	b	0x68021c
00000000006801c4	mov	x0, x20
00000000006801c8	mov	x1, x21
00000000006801cc	mov	x2, #0x0
00000000006801d0	bl	__ZNK16ccAbasTargetInfo29SumOfExplicitBondOrdersToAtomEiPb
00000000006801d4	mov	x19, x0
00000000006801d8	ldr	x8, [x20, #0x50]
00000000006801dc	ldrh	w1, [x8, x22, lsl #1]
00000000006801e0	adrp	x0, 885 ; 0x9f5000
00000000006801e4	add	x0, x0, #0x780
00000000006801e8	mov	x2, x19
00000000006801ec	bl	__ZNK15ccPeriodicTable18GetIntendedValenceEii
00000000006801f0	sub	w8, w0, w19
00000000006801f4	cmp	w8, #0x0
00000000006801f8	csel	w8, w8, wzr, gt
00000000006801fc	orr	w0, w8, w8, lsl #11
0000000000680200	b	0x68021c
0000000000680204	mov	x0, x19
0000000000680208	mov	w1, #0xc
000000000068020c	bl	__ZN16ccStreamUnpacker4ReadEj
0000000000680210	lsr	w8, w0, #8
0000000000680214	and	w0, w0, #0xff
0000000000680218	bfi	w0, w8, #11, #4
000000000068021c	strh	w0, [x23, x22, lsl #1]
0000000000680220	ldp	x29, x30, [sp, #0x30]
0000000000680224	ldp	x20, x19, [sp, #0x20]
0000000000680228	ldp	x22, x21, [sp, #0x10]
000000000068022c	ldp	x24, x23, [sp], #0x40
0000000000680230	ret
```

### `ccAbasTargetInfo::IsAlkyl(int, int, int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo7IsAlkylEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000067df18	sub	sp, sp, #0xa0
000000000067df1c	stp	x24, x23, [sp, #0x60]
000000000067df20	stp	x22, x21, [sp, #0x70]
000000000067df24	stp	x20, x19, [sp, #0x80]
000000000067df28	stp	x29, x30, [sp, #0x90]
000000000067df2c	add	x29, sp, #0x90
000000000067df30	mov	x22, x3
000000000067df34	mov	x19, x2
000000000067df38	mov	x20, x1
000000000067df3c	mov	x21, x0
000000000067df40	tbz	w3, #0x1f, 0x67df8c
000000000067df44	add	x22, x21, #0x698
000000000067df48	mov	x0, x22
000000000067df4c	mov	x1, x20
000000000067df50	bl	__ZNK10ccSetArrayixEi
000000000067df54	mov	x23, x0
000000000067df58	mov	x0, x22
000000000067df5c	mov	x1, x19
000000000067df60	bl	__ZNK10ccSetArrayixEi
000000000067df64	mov	x1, x0
000000000067df68	add	x8, sp, #0x8
000000000067df6c	mov	x0, x23
000000000067df70	bl	__ZNK5ccSetanERKS_
000000000067df74	add	x0, sp, #0x8
000000000067df78	mov	w1, #-0x1
000000000067df7c	bl	__ZNK5ccSet7NextMemEi
000000000067df80	mov	x22, x0
000000000067df84	add	x0, sp, #0x8
000000000067df88	bl	__ZN5ccSetD1Ev
000000000067df8c	ldr	x8, [x21, #0x478]
000000000067df90	ldr	w8, [x8, w22, sxtw #2]
000000000067df94	mov	w9, #0x200
000000000067df98	mov	w10, #0x100
000000000067df9c	cmp	w20, w19
000000000067dfa0	csel	w9, w10, w9, lt
000000000067dfa4	tst	w8, w9
000000000067dfa8	cset	w0, ne
000000000067dfac	ldp	x29, x30, [sp, #0x90]
000000000067dfb0	ldp	x20, x19, [sp, #0x80]
000000000067dfb4	ldp	x22, x21, [sp, #0x70]
000000000067dfb8	ldp	x24, x23, [sp, #0x60]
000000000067dfbc	add	sp, sp, #0xa0
000000000067dfc0	ret
000000000067dfc4	mov	x19, x0
000000000067dfc8	add	x0, sp, #0x8
000000000067dfcc	bl	__ZN5ccSetD1Ev
000000000067dfd0	mov	x0, x19
000000000067dfd4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::IsAliphatic(int, int, int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo11IsAliphaticEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000067dfd8	sub	sp, sp, #0xa0
000000000067dfdc	stp	x24, x23, [sp, #0x60]
000000000067dfe0	stp	x22, x21, [sp, #0x70]
000000000067dfe4	stp	x20, x19, [sp, #0x80]
000000000067dfe8	stp	x29, x30, [sp, #0x90]
000000000067dfec	add	x29, sp, #0x90
000000000067dff0	mov	x22, x3
000000000067dff4	mov	x19, x2
000000000067dff8	mov	x20, x1
000000000067dffc	mov	x21, x0
000000000067e000	tbz	w3, #0x1f, 0x67e04c
000000000067e004	add	x22, x21, #0x698
000000000067e008	mov	x0, x22
000000000067e00c	mov	x1, x20
000000000067e010	bl	__ZNK10ccSetArrayixEi
000000000067e014	mov	x23, x0
000000000067e018	mov	x0, x22
000000000067e01c	mov	x1, x19
000000000067e020	bl	__ZNK10ccSetArrayixEi
000000000067e024	mov	x1, x0
000000000067e028	add	x8, sp, #0x8
000000000067e02c	mov	x0, x23
000000000067e030	bl	__ZNK5ccSetanERKS_
000000000067e034	add	x0, sp, #0x8
000000000067e038	mov	w1, #-0x1
000000000067e03c	bl	__ZNK5ccSet7NextMemEi
000000000067e040	mov	x22, x0
000000000067e044	add	x0, sp, #0x8
000000000067e048	bl	__ZN5ccSetD1Ev
000000000067e04c	ldr	x8, [x21, #0x478]
000000000067e050	ldr	w8, [x8, w22, sxtw #2]
000000000067e054	mov	w9, #0x800
000000000067e058	mov	w10, #0x400
000000000067e05c	cmp	w20, w19
000000000067e060	csel	w9, w10, w9, lt
000000000067e064	tst	w8, w9
000000000067e068	cset	w0, ne
000000000067e06c	ldp	x29, x30, [sp, #0x90]
000000000067e070	ldp	x20, x19, [sp, #0x80]
000000000067e074	ldp	x22, x21, [sp, #0x70]
000000000067e078	ldp	x24, x23, [sp, #0x60]
000000000067e07c	add	sp, sp, #0xa0
000000000067e080	ret
000000000067e084	mov	x19, x0
000000000067e088	add	x0, sp, #0x8
000000000067e08c	bl	__ZN5ccSetD1Ev
000000000067e090	mov	x0, x19
000000000067e094	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::ZeroAndAllocRxnArrays(int)`

- **符号原名**：`__ZN16ccAbasTargetInfo21ZeroAndAllocRxnArraysEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000067852c	sub	sp, sp, #0x40
0000000000678530	stp	x22, x21, [sp, #0x10]
0000000000678534	stp	x20, x19, [sp, #0x20]
0000000000678538	stp	x29, x30, [sp, #0x30]
000000000067853c	add	x29, sp, #0x30
0000000000678540	mov	x19, x1
0000000000678544	mov	x20, x0
0000000000678548	add	x21, x0, #0x138
000000000067854c	ldrh	w1, [x0, #0xfa]
0000000000678550	cbz	x1, 0x67855c
0000000000678554	ldr	x0, [x21]
0000000000678558	bl	0x889454 ; symbol stub for: _bzero
000000000067855c	ldr	x8, [x20, #0x180]
0000000000678560	str	x8, [x20, #0x188]
0000000000678564	add	x0, x20, #0x198
0000000000678568	bl	__ZN5ccSet5clearEv
000000000067856c	add	x0, x20, #0x1f0
0000000000678570	bl	__ZN5ccSet5clearEv
0000000000678574	ldrh	w8, [x20, #0x79c]
0000000000678578	cmp	w8, w19
000000000067857c	b.ge	0x6785bc
0000000000678580	strh	w19, [x20, #0x79c]
0000000000678584	and	w8, w19, #0xffff
0000000000678588	strb	wzr, [sp, #0xf]
000000000067858c	ldp	x9, x10, [x20, #0x138]
0000000000678590	sub	x10, x10, x9
0000000000678594	cmp	x10, x8
0000000000678598	b.hs	0x6785b0
000000000067859c	sub	x1, x8, x10
00000000006785a0	add	x2, sp, #0xf
00000000006785a4	mov	x0, x21
00000000006785a8	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEmRKh
00000000006785ac	b	0x6785bc
00000000006785b0	b.ls	0x6785bc
00000000006785b4	add	x8, x9, x8
00000000006785b8	str	x8, [x20, #0x140]
00000000006785bc	strh	w19, [x20, #0xfa]
00000000006785c0	ldp	x29, x30, [sp, #0x30]
00000000006785c4	ldp	x20, x19, [sp, #0x20]
00000000006785c8	ldp	x22, x21, [sp, #0x10]
00000000006785cc	add	sp, sp, #0x40
00000000006785d0	ret
```

### `ccAbasTargetInfo::GetRingBondCount(int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo16GetRingBondCountEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000067c274	mov	x9, #0xfe1900000000
000000000067c278	movk	x9, #0xffff, lsl #48
000000000067c27c	mov	w8, #-0x1e7
000000000067c280	ldr	x12, [x0, #0x2c8]
000000000067c284	cbz	x12, 0x67c2ec
000000000067c288	add	x11, x0, #0x2c8
000000000067c28c	mov	x10, x11
000000000067c290	ldr	w13, [x12, #0x1c]
000000000067c294	add	x14, x12, #0x8
000000000067c298	cmp	w13, w1
000000000067c29c	csel	x13, x14, x12, lt
000000000067c2a0	csel	x10, x10, x12, lt
000000000067c2a4	ldr	x12, [x13]
000000000067c2a8	cbnz	x12, 0x67c290
000000000067c2ac	cmp	x10, x11
000000000067c2b0	b.eq	0x67c2ec
000000000067c2b4	ldr	w11, [x10, #0x1c]
000000000067c2b8	cmp	w11, w1
000000000067c2bc	b.gt	0x67c2ec
000000000067c2c0	ldrb	w9, [x10, #0x20]
000000000067c2c4	lsr	x10, x9, #4
000000000067c2c8	and	w11, w9, #0xf
000000000067c2cc	bfi	x10, x11, #32, #4
000000000067c2d0	cmp	w9, #0xff
000000000067c2d4	mov	x9, #-0x1e7
000000000067c2d8	movk	x9, #0xfe19, lsl #32
000000000067c2dc	csel	x10, x9, x10, eq
000000000067c2e0	and	x9, x10, #0xffffffff00000000
000000000067c2e4	add	x8, x8, #0x6
000000000067c2e8	and	x8, x10, x8
000000000067c2ec	orr	x0, x9, x8
000000000067c2f0	ret
```

### `ccAbasTargetInfo::GetLinkNodeRepeatCount(int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo22GetLinkNodeRepeatCountEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000067c2f4	mov	x8, #0xfe1900000000
000000000067c2f8	movk	x8, #0xffff, lsl #48
000000000067c2fc	mov	w9, #-0x1e7
000000000067c300	ldr	x12, [x0, #0x2e0]
000000000067c304	cbz	x12, 0x67c368
000000000067c308	add	x11, x0, #0x2e0
000000000067c30c	mov	x10, x11
000000000067c310	ldr	w13, [x12, #0x1c]
000000000067c314	add	x14, x12, #0x8
000000000067c318	cmp	w13, w1
000000000067c31c	csel	x13, x14, x12, lt
000000000067c320	csel	x10, x10, x12, lt
000000000067c324	ldr	x12, [x13]
000000000067c328	cbnz	x12, 0x67c310
000000000067c32c	cmp	x10, x11
000000000067c330	b.eq	0x67c368
000000000067c334	ldr	w11, [x10, #0x1c]
000000000067c338	cmp	w11, w1
000000000067c33c	b.gt	0x67c368
000000000067c340	ldrb	w9, [x10, #0x20]
000000000067c344	cmp	x9, #0xff
000000000067c348	b.eq	0x67c358
000000000067c34c	ldrb	w8, [x10, #0x21]
000000000067c350	bfi	x9, x8, #32, #8
000000000067c354	b	0x67c360
000000000067c358	mov	x9, #-0x1e7
000000000067c35c	movk	x9, #0xfe19, lsl #32
000000000067c360	and	x8, x9, #0xffffffff00000000
000000000067c364	and	x9, x9, #0xffffffff
000000000067c368	orr	x0, x8, x9
000000000067c36c	ret
```

### `ccAbasTargetInfo::HasStoichiometry() const`

- **符号原名**：`__ZNK16ccAbasTargetInfo16HasStoichiometryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000067e098	ldr	x8, [x0, #0x398]
000000000067e09c	ldr	x9, [x0, #0x3a0]
000000000067e0a0	cmp	x8, x9
000000000067e0a4	b.eq	0x67e104
000000000067e0a8	fmov	d0, #1.00000000
000000000067e0ac	ldr	x11, [x8]
000000000067e0b0	ldr	w10, [x11, #0x8]
000000000067e0b4	cmp	w10, #0x10
000000000067e0b8	b.ne	0x67e0c8
000000000067e0bc	ldr	d1, [x11, #0xd8]
000000000067e0c0	fcmp	d1, d0
000000000067e0c4	b.ne	0x67e10c
000000000067e0c8	ldp	x10, x11, [x11, #0xc0]
000000000067e0cc	cmp	x10, x11
000000000067e0d0	b.eq	0x67e0f8
000000000067e0d4	ldr	x12, [x10]
000000000067e0d8	ldr	w13, [x12, #0x8]
000000000067e0dc	cmp	w13, #0x10
000000000067e0e0	b.ne	0x67e0f0
000000000067e0e4	ldr	d1, [x12, #0xd8]
000000000067e0e8	fcmp	d1, d0
000000000067e0ec	b.ne	0x67e10c
000000000067e0f0	add	x10, x10, #0x8
000000000067e0f4	b	0x67e0cc
000000000067e0f8	add	x8, x8, #0x8
000000000067e0fc	cmp	x8, x9
000000000067e100	b.ne	0x67e0ac
000000000067e104	mov	w0, #0x0
000000000067e108	ret
000000000067e10c	mov	w0, #0x1
000000000067e110	ret
```

### `ccAbasTargetInfo::Serialize_out(ccMoleculeOrReaction const*, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, bool, bool, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo13Serialize_outEPK20ccMoleculeOrReactionRNSt3__16vectorIhNS3_9allocatorIhEEEEbbPNS3_3mapIPK10ccMoleculeNS4_IiNS5_IiEEEENS3_4lessISC_EENS5_INS3_4pairIKSC_SE_EEEEEESM_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000067e3a4	sub	sp, sp, #0x40
000000000067e3a8	stp	x20, x19, [sp, #0x20]
000000000067e3ac	stp	x29, x30, [sp, #0x30]
000000000067e3b0	add	x29, sp, #0x30
000000000067e3b4	add	x8, sp, #0x8
000000000067e3b8	add	x9, x8, #0x8
000000000067e3bc	stp	xzr, xzr, [sp, #0x10]
000000000067e3c0	str	x9, [sp, #0x8]
000000000067e3c4	cmp	x5, #0x0
000000000067e3c8	csel	x5, x8, x5, eq
000000000067e3cc	cmp	x6, #0x0
000000000067e3d0	csel	x6, x8, x6, eq
000000000067e3d4	bl	__ZNK16ccAbasTargetInfo13Serialize_outEPK20ccMoleculeOrReactionRNSt3__16vectorIhNS3_9allocatorIhEEEEbbRNS3_3mapIPK10ccMoleculeNS4_IiNS5_IiEEEENS3_4lessISC_EENS5_INS3_4pairIKSC_SE_EEEEEESM_
000000000067e3d8	ldr	x1, [sp, #0x10]
000000000067e3dc	add	x0, sp, #0x8
000000000067e3e0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000067e3e4	ldp	x29, x30, [sp, #0x30]
000000000067e3e8	ldp	x20, x19, [sp, #0x20]
000000000067e3ec	add	sp, sp, #0x40
000000000067e3f0	ret
000000000067e3f4	mov	x19, x0
000000000067e3f8	ldr	x1, [sp, #0x10]
000000000067e3fc	add	x0, sp, #0x8
000000000067e400	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000067e404	mov	x0, x19
000000000067e408	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasTargetInfo::IsVariableAtom(int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo14IsVariableAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000067e1b4	stp	x20, x19, [sp, #-0x20]!
000000000067e1b8	stp	x29, x30, [sp, #0x10]
000000000067e1bc	add	x29, sp, #0x10
000000000067e1c0	ldr	x8, [x0, #0x8]
000000000067e1c4	ldrb	w8, [x8, w1, sxtw]
000000000067e1c8	cmp	w8, #0x2
000000000067e1cc	b.eq	0x67e1f0
000000000067e1d0	mov	x19, x0
000000000067e1d4	sxtw	x20, w1
000000000067e1d8	bl	__Z6ccGlobv
000000000067e1dc	add	x0, x0, #0x170
000000000067e1e0	ldr	x8, [x19, #0x50]
000000000067e1e4	ldrh	w1, [x8, x20, lsl #1]
000000000067e1e8	bl	__ZNK5ccSet5IsMemEi
000000000067e1ec	tbz	w0, #0x0, 0x67e1f8
000000000067e1f0	mov	w0, #0x1
000000000067e1f4	b	0x67e20c
000000000067e1f8	ldr	x8, [x19, #0x38]
000000000067e1fc	ldrh	w8, [x8, x20, lsl #1]
000000000067e200	and	w8, w8, #0xfffe
000000000067e204	cmp	w8, #0xffe
000000000067e208	cset	w0, eq
000000000067e20c	ldp	x29, x30, [sp, #0x10]
000000000067e210	ldp	x20, x19, [sp], #0x20
000000000067e214	ret
```

### `ccAbasTargetInfo::GetXYZ(int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo6GetXYZEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000067c218	stp	x20, x19, [sp, #-0x20]!
000000000067c21c	stp	x29, x30, [sp, #0x10]
000000000067c220	add	x29, sp, #0x10
000000000067c224	mov	x19, x1
000000000067c228	ldr	x9, [x0, #0x448]
000000000067c22c	ldr	x8, [x0, #0x440]
000000000067c230	sub	x9, x9, x8
000000000067c234	asr	x9, x9, #3
000000000067c238	mov	x10, #-0x5555555555555556
000000000067c23c	movk	x10, #0xaaab
000000000067c240	mul	x9, x9, x10
000000000067c244	ldrh	w1, [x0]
000000000067c248	cmp	x9, x1
000000000067c24c	b.eq	0x67c260
000000000067c250	add	x20, x0, #0x440
000000000067c254	mov	x0, x20
000000000067c258	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEE6resizeEm
000000000067c25c	ldr	x8, [x20]
000000000067c260	mov	w9, #0x18
000000000067c264	smaddl	x0, w19, w9, x8
000000000067c268	ldp	x29, x30, [sp, #0x10]
000000000067c26c	ldp	x20, x19, [sp], #0x20
000000000067c270	ret
```

### `ccAbasTargetInfo::FindBond(int, int) const`

- **符号原名**：`__ZNK16ccAbasTargetInfo8FindBondEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000067d844	ldrh	w9, [x0, #0x2]
000000000067d848	cbz	x9, 0x67d898
000000000067d84c	mov	x8, x0
000000000067d850	mov	x0, #0x0
000000000067d854	ldr	x10, [x8, #0x98]
000000000067d858	ldrh	w11, [x10, x0, lsl #1]
000000000067d85c	cmp	w11, w1
000000000067d860	b.ne	0x67d874
000000000067d864	ldr	x12, [x8, #0xb0]
000000000067d868	ldrh	w12, [x12, x0, lsl #1]
000000000067d86c	cmp	w12, w2
000000000067d870	b.eq	0x67d89c
000000000067d874	cmp	w11, w2
000000000067d878	b.ne	0x67d88c
000000000067d87c	ldr	x11, [x8, #0xb0]
000000000067d880	ldrh	w11, [x11, x0, lsl #1]
000000000067d884	cmp	w11, w1
000000000067d888	b.eq	0x67d89c
000000000067d88c	add	x0, x0, #0x1
000000000067d890	cmp	x9, x0
000000000067d894	b.ne	0x67d858
000000000067d898	mov	w0, #-0x1
000000000067d89c	ret
```


# 类反汇编规范：`ccScreen_MoleculeImpl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：39

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccScreen_MoleculeImpl::Make_3d_Screen()` | 161 | Complex |
| `ccScreen_MoleculeImpl::Make3dDistanceScreen_Range(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, double const&, double const&)` | 204 | Complex |
| `ccScreen_MoleculeImpl::Make3dAngleScreen_Range(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, double const&, double const&)` | 232 | Complex |
| `ccScreen_MoleculeImpl::Make3dDistanceScreen_Oneshot(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&)` | 26 | Medium |
| `ccScreen_MoleculeImpl::Make3dAngleScreen_OneShot(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&)` | 39 | Complex |
| `ccScreen_MoleculeImpl::StartNew3dFacet()` | 22 | Medium |
| `ccScreen_MoleculeImpl::Imprint3dKey(ScreenStat::StampTypes, unsigned int, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const*)` | 67 | Complex |
| `ccScreen_MoleculeImpl::Make3dDistanceScreen_X(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, int)` | 251 | Complex |
| `ccScreen_MoleculeImpl::Make3dAngleScreen_X(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, int)` | 327 | Complex |
| `ccScreen_MoleculeImpl::ccScreen_MoleculeImpl(ccMolecule const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*, csTimeout*, int)` | 3 | Trivial/Inline |
| `ccScreen_MoleculeImpl::ccScreen_MoleculeImpl(ccMolecule const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*, csTimeout*, int)` | 217 | Complex |
| `ccScreen_MoleculeImpl::ComputeBondTypes()` | 33 | Complex |
| `ccScreen_MoleculeImpl::NeedToAdjustForQueryBonds() const` | 2 | Trivial/Inline |
| `ccScreen_MoleculeImpl::~ccScreen_MoleculeImpl()` | 32 | Medium |
| `ccScreen_MoleculeImpl::~ccScreen_MoleculeImpl()` | 1 | Trivial/Inline |
| `ccScreen_MoleculeImpl::~ccScreen_MoleculeImpl()` | 5 | Medium |
| `ccScreen_MoleculeImpl::ccScreen_MoleculeImpl(ccScreen_MoleculeImpl const&)` | 72 | Complex |
| `ccScreen_MoleculeImpl::ccScreen_MoleculeImpl(ccScreen_MoleculeImpl const&)` | 1 | Trivial/Inline |
| `ccScreen_MoleculeImpl::AType(int) const` | 9 | Medium |
| `ccScreen_MoleculeImpl::GetStructure() const` | 2 | Trivial/Inline |
| `ccScreen_MoleculeImpl::IsOpenValence() const` | 26 | Medium |
| `ccScreen_MoleculeImpl::GetCyclicallyAlternatingBonds() const` | 3 | Trivial/Inline |
| `ccScreen_MoleculeImpl::MakeMeAScreen_core()` | 55 | Complex |
| `ccScreen_MoleculeImpl::Make_FE_Screen()` | 79 | Complex |
| `ccScreen_MoleculeImpl::Make_Spotty_Screen()` | 622 | Complex |
| `ccScreen_MoleculeImpl::Make_Branched_Screen()` | 515 | Complex |
| `ccScreen_MoleculeImpl::Make_Charge_Screen()` | 281 | Complex |
| `ccScreen_MoleculeImpl::Make_ElmType_Screen()` | 272 | Complex |
| `ccScreen_MoleculeImpl::Make_Alkyl_Screen()` | 211 | Complex |
| `ccScreen_MoleculeImpl::Make_Benzene_Screen(bool, bool)` | 117 | Complex |
| `ccScreen_MoleculeImpl::Make_User_Screen()` | 1 | Trivial/Inline |
| `ccScreen_MoleculeImpl::AddFEKey(ScreenStat::StampTypes, unsigned int, char const*, unsigned int)` | 69 | Complex |
| `ccScreen_MoleculeImpl::AddFEKey(unsigned int)` | 23 | Medium |
| `ccScreen_MoleculeImpl::Enumerate_FE_Keys_Callback_2(void const*)` | 82 | Complex |
| `ccScreen_MoleculeImpl::ImprintOneSpottyPermutation(int, SpottyNeighbor const*, ccSet const&)` | 277 | Complex |
| `ccScreen_MoleculeImpl::HasBridgedRings() const` | 25 | Medium |
| `ccScreen_MoleculeImpl::HasHighlyCondensedRings() const` | 42 | Complex |
| `ccScreen_MoleculeImpl::DumpScreenInfo(bool) const` | 147 | Complex |
| `ccScreen_MoleculeImpl::Clone() const` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccScreen_MoleculeImpl::Make_Spotty_Screen()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl18Make_Spotty_ScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：622 行

```asm
000000000034e5a8	stp	d9, d8, [sp, #-0x70]!
000000000034e5ac	stp	x28, x27, [sp, #0x10]
000000000034e5b0	stp	x26, x25, [sp, #0x20]
000000000034e5b4	stp	x24, x23, [sp, #0x30]
000000000034e5b8	stp	x22, x21, [sp, #0x40]
000000000034e5bc	stp	x20, x19, [sp, #0x50]
000000000034e5c0	stp	x29, x30, [sp, #0x60]
000000000034e5c4	add	x29, sp, #0x60
000000000034e5c8	sub	sp, sp, #0x440
000000000034e5cc	mov	x19, x0
000000000034e5d0	adrp	x8, 1622 ; 0x9a4000
000000000034e5d4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000034e5d8	ldr	x8, [x8]
000000000034e5dc	stur	x8, [x29, #-0x70]
000000000034e5e0	ldr	x0, [x0, #0x238]
000000000034e5e4	mov	w1, #0x20
000000000034e5e8	mov	w2, #0x10
000000000034e5ec	mov	w3, #0x0
000000000034e5f0	mov	x4, #0x0
000000000034e5f4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000034e5f8	mov	x20, x0
000000000034e5fc	ldr	x0, [x19, #0x238]
000000000034e600	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000034e604	mov	x23, x0
000000000034e608	ldr	w8, [x19, #0xa8]
000000000034e60c	cmp	w8, #0x3
000000000034e610	cset	w9, eq
000000000034e614	lsl	w9, w9, #16
000000000034e618	mov	w10, #0x200
000000000034e61c	cmp	w8, #0x2
000000000034e620	csel	w1, w10, w9, eq
000000000034e624	ldr	x0, [x19, #0x238]
000000000034e628	mov	w2, #0x0
000000000034e62c	bl	__ZNK10ccMolecule11GetSymmetryEjt
000000000034e630	mov	x21, x0
000000000034e634	bl	__ZNK10ccSymmetry8TimedOutEv
000000000034e638	cbz	w0, 0x34e654
000000000034e63c	ldr	x8, [x19, #0x178]
000000000034e640	cbz	x8, 0x34e654
000000000034e644	mov	w19, #0x0
000000000034e648	mov	w9, #0x1
000000000034e64c	strb	w9, [x8, #0x272]
000000000034e650	b	0x34edfc
000000000034e654	str	x20, [sp, #0x20]
000000000034e658	add	x0, sp, #0x2f8
000000000034e65c	mov	w1, #-0x1
000000000034e660	bl	__ZN5ccSetC1Ei
000000000034e664	mov	x0, x21
000000000034e668	bl	__ZNK10ccSymmetry18AllEquivalentAtomsEv
000000000034e66c	ldr	w8, [x0, #0x50]
000000000034e670	cmn	w8, #0x1
000000000034e674	b.eq	0x34e690
000000000034e678	mov	x0, x21
000000000034e67c	mov	w1, #0x1
000000000034e680	bl	__ZNK10ccSymmetry21ComputeRedundantAtomsEb
000000000034e684	mov	x1, x0
000000000034e688	add	x0, sp, #0x2f8
000000000034e68c	bl	__ZN5ccSetaSERKS_
000000000034e690	mov	x22, #0x0
000000000034e694	add	x9, x23, #0x70
000000000034e698	add	x8, x19, #0x188
000000000034e69c	stp	x9, x8, [sp, #0x30]
000000000034e6a0	add	x8, sp, #0x350
000000000034e6a4	add	x9, x8, #0x18
000000000034e6a8	str	x9, [sp, #0x18]
000000000034e6ac	add	x8, x8, #0x10
000000000034e6b0	stp	x21, x8, [sp, #0x8]
000000000034e6b4	add	x8, sp, #0x200
000000000034e6b8	add	x8, x8, #0x58
000000000034e6bc	str	x8, [sp]
000000000034e6c0	add	x8, sp, #0xd0
000000000034e6c4	add	x8, x8, #0x58
000000000034e6c8	str	x8, [sp, #0x28]
000000000034e6cc	add	x25, x19, #0x1e0
000000000034e6d0	adrp	x8, 1557 ; 0x963000
000000000034e6d4	ldr	d8, [x8, #0x110]
000000000034e6d8	mov	w24, #0x14
000000000034e6dc	mov	w21, #0x1
000000000034e6e0	mov	w20, #0x6
000000000034e6e4	adrp	x8, 1557 ; 0x963000
000000000034e6e8	ldr	q0, [x8, #0x100]
000000000034e6ec	str	q0, [sp, #0x50]
000000000034e6f0	ldr	x0, [x19, #0x238]
000000000034e6f4	ldr	x8, [x0]
000000000034e6f8	ldr	x8, [x8, #0x130]
000000000034e6fc	blr	x8
000000000034e700	mov	x26, x0
000000000034e704	cmp	x22, w0, sxtw
000000000034e708	b.ge	0x34ede8
000000000034e70c	ldr	x0, [x19, #0x238]
000000000034e710	ldr	x8, [x0]
000000000034e714	ldr	x8, [x8, #0x198]
000000000034e718	mov	x1, x22
000000000034e71c	blr	x8
000000000034e720	ldr	w23, [x0, #0x14]
000000000034e724	add	x0, sp, #0x2f8
000000000034e728	mov	x1, x22
000000000034e72c	bl	__ZNK5ccSet5IsMemEi
000000000034e730	tbnz	w0, #0x0, 0x34ede0
000000000034e734	sub	w8, w23, #0x1
000000000034e738	cmp	w8, #0x76
000000000034e73c	b.hs	0x34ede0
000000000034e740	ldr	x8, [x19, #0x270]
000000000034e744	ldr	w8, [x8, x22, lsl #2]
000000000034e748	str	x8, [sp, #0x70]
000000000034e74c	ldr	x0, [sp, #0x30]
000000000034e750	mov	x1, x22
000000000034e754	bl	__ZNK10ccSetArrayixEi
000000000034e758	mov	x27, x0
000000000034e75c	ldr	w8, [x0, #0x54]
000000000034e760	tbz	w8, #0x1f, 0x34e774
000000000034e764	mov	x0, x27
000000000034e768	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034e76c	mov	x8, x0
000000000034e770	str	w0, [x27, #0x54]
000000000034e774	ldr	x9, [sp, #0x70]
000000000034e778	add	w9, w8, w9
000000000034e77c	cmp	w9, #0x3
000000000034e780	b.lt	0x34ede0
000000000034e784	tbz	w8, #0x1f, 0x34e798
000000000034e788	mov	x0, x27
000000000034e78c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034e790	mov	x8, x0
000000000034e794	str	w0, [x27, #0x54]
000000000034e798	cmp	w8, #0xa
000000000034e79c	b.gt	0x34ede8
000000000034e7a0	ldr	x0, [sp, #0x38]
000000000034e7a4	mov	x1, x27
000000000034e7a8	bl	__ZNK5ccSet10IntersectsERKS_
000000000034e7ac	str	w0, [sp, #0x6c]
000000000034e7b0	str	d8, [sp, #0x350]
000000000034e7b4	ldr	x8, [sp, #0x18]
000000000034e7b8	str	x8, [sp, #0x358]
000000000034e7bc	ldr	x8, [sp, #0x10]
000000000034e7c0	movi.2d	v0, #0000000000000000
000000000034e7c4	stp	q0, q0, [x8]
000000000034e7c8	stp	q0, q0, [x8, #0x20]
000000000034e7cc	stp	q0, q0, [x8, #0x40]
000000000034e7d0	stp	q0, q0, [x8, #0x60]
000000000034e7d4	stp	q0, q0, [x8, #0x80]
000000000034e7d8	stp	q0, q0, [x8, #0xa0]
000000000034e7dc	str	q0, [x8, #0xc0]
000000000034e7e0	mov	x0, x27
000000000034e7e4	mov	w1, #-0x1
000000000034e7e8	bl	__ZNK5ccSet7NextMemEi
000000000034e7ec	ldr	x26, [sp, #0x20]
000000000034e7f0	mov	x28, x0
000000000034e7f4	cmn	w28, #0x1
000000000034e7f8	b.eq	0x34e8dc
000000000034e7fc	ldr	x0, [x26, #0x18]
000000000034e800	ldr	x8, [x0]
000000000034e804	ldr	x8, [x8, #0x1a8]
000000000034e808	mov	x1, x28
000000000034e80c	blr	x8
000000000034e810	ldr	w23, [x0, #0x14]
000000000034e814	cmp	x22, x23
000000000034e818	b.ne	0x34e820
000000000034e81c	ldr	w23, [x0, #0x18]
000000000034e820	ldr	x0, [x19, #0x238]
000000000034e824	ldr	x8, [x0]
000000000034e828	ldr	x8, [x8, #0x198]
000000000034e82c	mov	x1, x23
000000000034e830	blr	x8
000000000034e834	ldr	x8, [x19, #0x240]
000000000034e838	ldr	w8, [x8, w28, sxtw #2]
000000000034e83c	sub	w9, w8, #0x1
000000000034e840	cmp	w9, #0x6
000000000034e844	b.hs	0x34e8c8
000000000034e848	ldr	w8, [x0, #0x14]
000000000034e84c	adrp	x10, 1557 ; 0x963000
000000000034e850	add	x10, x10, #0xc8
000000000034e854	ldr	w9, [x10, w9, sxtw #2]
000000000034e858	sub	w10, w8, #0x1
000000000034e85c	cmp	w10, #0x76
000000000034e860	b.hs	0x34e870
000000000034e864	cmp	w8, #0x1
000000000034e868	b.ne	0x34e87c
000000000034e86c	b	0x34e8c8
000000000034e870	sub	w10, w8, #0xdb
000000000034e874	cmn	w10, #0x5b
000000000034e878	b.lo	0x34e8c8
000000000034e87c	str	w9, [sp, #0x200]
000000000034e880	str	w8, [sp, #0x204]
000000000034e884	str	w28, [sp, #0x208]
000000000034e888	str	w23, [sp, #0x20c]
000000000034e88c	strb	wzr, [sp, #0x210]
000000000034e890	ldr	w8, [sp, #0x350]
000000000034e894	add	w1, w8, #0x1
000000000034e898	add	x0, sp, #0x350
000000000034e89c	add	x2, sp, #0x200
000000000034e8a0	bl	__ZN18csVectorWithBufferI14SpottyNeighborLi10EE6resizeEiRKS0_
000000000034e8a4	ldr	w8, [sp, #0x6c]
000000000034e8a8	cbz	w8, 0x34e8c8
000000000034e8ac	ldr	x0, [sp, #0x38]
000000000034e8b0	mov	x1, x28
000000000034e8b4	bl	__ZNK5ccSet5IsMemEi
000000000034e8b8	ldrsw	x8, [sp, #0x350]
000000000034e8bc	ldr	x9, [sp, #0x358]
000000000034e8c0	smaddl	x8, w8, w24, x9
000000000034e8c4	sturb	w0, [x8, #-0x4]
000000000034e8c8	mov	x0, x27
000000000034e8cc	mov	x1, x28
000000000034e8d0	bl	__ZNK5ccSet7NextMemEi
000000000034e8d4	mov	x28, x0
000000000034e8d8	b	0x34e7f4
000000000034e8dc	ldrsw	x8, [sp, #0x350]
000000000034e8e0	ldr	x9, [sp, #0x70]
000000000034e8e4	add	w9, w8, w9
000000000034e8e8	cmp	w9, #0x3
000000000034e8ec	b.lt	0x34edcc
000000000034e8f0	ldr	x0, [sp, #0x358]
000000000034e8f4	smaddl	x1, w8, w24, x0
000000000034e8f8	adrp	x9, 4 ; 0x352000
000000000034e8fc	add	x9, x9, #0x1fc
000000000034e900	str	x9, [sp, #0x200]
000000000034e904	clz	x9, x8
000000000034e908	mov	w10, #0x7e
000000000034e90c	sub	x9, x10, x9, lsl #1
000000000034e910	cmp	w8, #0x0
000000000034e914	csel	x3, xzr, x9, eq
000000000034e918	add	x2, sp, #0x200
000000000034e91c	mov	w4, #0x1
000000000034e920	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERPFbRK14SpottyNeighborS4_EPS2_Lb0EEEvT1_S9_T0_NS_15iterator_traitsIS9_E15difference_typeEb
000000000034e924	str	xzr, [sp, #0x2e8]
000000000034e928	str	xzr, [sp, #0x2e0]
000000000034e92c	str	xzr, [sp, #0x2f0]
000000000034e930	ldr	x26, [sp, #0x8]
000000000034e934	mov	x0, x26
000000000034e938	bl	__ZNK10ccSymmetry18AllEquivalentAtomsEv
000000000034e93c	ldr	w8, [x0, #0x50]
000000000034e940	cmn	w8, #0x1
000000000034e944	ldr	x9, [sp, #0x70]
000000000034e948	b.eq	0x34ea5c
000000000034e94c	ldr	w8, [sp, #0x350]
000000000034e950	cmp	w8, #0x4
000000000034e954	b.lt	0x34ea5c
000000000034e958	add	x0, sp, #0x200
000000000034e95c	mov	w1, #-0x1
000000000034e960	bl	__ZN5ccSetC1Ei
000000000034e964	ldr	w8, [sp, #0x350]
000000000034e968	cmp	w8, #0x1
000000000034e96c	b.lt	0x34ea50
000000000034e970	mov	x27, #0x0
000000000034e974	ldr	x23, [sp, #0x358]
000000000034e978	madd	x8, x27, x24, x23
000000000034e97c	ldr	w28, [x8, #0xc]
000000000034e980	cbz	x27, 0x34ea30
000000000034e984	mov	x0, x26
000000000034e988	mov	x1, x28
000000000034e98c	bl	__ZNK10ccSymmetry17AtomsEquivalentToEi
; ... (truncated 372 instructions)
```

### `ccScreen_MoleculeImpl::Make_Branched_Screen()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl20Make_Branched_ScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：515 行

```asm
000000000034ef60	sub	sp, sp, #0x160
000000000034ef64	stp	x28, x27, [sp, #0x100]
000000000034ef68	stp	x26, x25, [sp, #0x110]
000000000034ef6c	stp	x24, x23, [sp, #0x120]
000000000034ef70	stp	x22, x21, [sp, #0x130]
000000000034ef74	stp	x20, x19, [sp, #0x140]
000000000034ef78	stp	x29, x30, [sp, #0x150]
000000000034ef7c	add	x29, sp, #0x150
000000000034ef80	ldrb	w8, [x0, #0x30]
000000000034ef84	tbnz	w8, #0x2, 0x34f670
000000000034ef88	mov	x19, x0
000000000034ef8c	ldr	x0, [x0, #0x238]
000000000034ef90	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000034ef94	bl	__ZNK5ccVal21GetIndeterminateAtomsEv
000000000034ef98	mov	x1, x0
000000000034ef9c	add	x0, sp, #0xa0
000000000034efa0	bl	__ZN5ccSetC1ERKS_
000000000034efa4	ldr	x0, [x19, #0x238]
000000000034efa8	mov	w1, #0x20
000000000034efac	mov	w2, #0x10
000000000034efb0	mov	w3, #0x0
000000000034efb4	mov	x4, #0x0
000000000034efb8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000034efbc	mov	x20, x0
000000000034efc0	ldr	x0, [x19, #0x238]
000000000034efc4	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000034efc8	mov	x23, x0
000000000034efcc	ldr	x0, [x19, #0x238]
000000000034efd0	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000034efd4	mov	x28, x0
000000000034efd8	ldr	x0, [x19, #0x238]
000000000034efdc	ldr	x8, [x0]
000000000034efe0	ldr	x8, [x8, #0x130]
000000000034efe4	blr	x8
000000000034efe8	cmp	w0, #0x1
000000000034efec	b.lt	0x34f668
000000000034eff0	mov	x22, #0x0
000000000034eff4	add	x8, x23, #0x70
000000000034eff8	stp	x8, x28, [sp]
000000000034effc	mov	w23, w0
000000000034f000	mov	w24, #0x38
000000000034f004	add	x0, sp, #0xa0
000000000034f008	mov	x1, x22
000000000034f00c	bl	__ZNK5ccSet5IsMemEi
000000000034f010	tbnz	w0, #0x0, 0x34f64c
000000000034f014	ldr	x0, [x19, #0x238]
000000000034f018	ldr	x8, [x0]
000000000034f01c	ldr	x8, [x8, #0x198]
000000000034f020	mov	x1, x22
000000000034f024	blr	x8
000000000034f028	ldr	w26, [x0, #0x14]
000000000034f02c	sub	w8, w26, #0x8
000000000034f030	cmn	w8, #0x2
000000000034f034	b.lo	0x34f64c
000000000034f038	ldr	x8, [x28, #0x60]
000000000034f03c	ldrb	w9, [x8, x22]
000000000034f040	and	w21, w9, #0xf
000000000034f044	ldr	x8, [x19, #0x270]
000000000034f048	ldr	w11, [x8, x22, lsl #2]
000000000034f04c	ldrh	w8, [x19, #0x5c]
000000000034f050	cmp	w8, #0x1a
000000000034f054	str	w11, [sp, #0x14]
000000000034f058	b.lo	0x34f0ac
000000000034f05c	ldr	x10, [x19, #0x258]
000000000034f060	ldr	w10, [x10, x22, lsl #2]
000000000034f064	cbnz	w11, 0x34f07c
000000000034f068	ldr	x11, [x20, #0x38]
000000000034f06c	mul	x12, x22, x24
000000000034f070	ldr	w11, [x11, x12]
000000000034f074	cmp	w11, #0x3
000000000034f078	b.lt	0x34f64c
000000000034f07c	cmp	w26, #0x7
000000000034f080	b.eq	0x34f104
000000000034f084	cmp	w26, #0x6
000000000034f088	b.ne	0x34f0b4
000000000034f08c	ldr	x9, [x28, #0x30]
000000000034f090	ldr	w9, [x9, x22, lsl #2]
000000000034f094	ldr	w10, [sp, #0x14]
000000000034f098	sub	w10, w10, w21
000000000034f09c	add	w9, w10, w9
000000000034f0a0	cmp	w9, #0x4
000000000034f0a4	b.eq	0x34f160
000000000034f0a8	b	0x34f64c
000000000034f0ac	cmn	w21, w9, lsr #4
000000000034f0b0	b.ne	0x34f64c
000000000034f0b4	cmp	w8, #0xe
000000000034f0b8	b.lo	0x34f160
000000000034f0bc	cmp	w26, #0x7
000000000034f0c0	b.ne	0x34f160
000000000034f0c4	ldr	x9, [x20, #0x38]
000000000034f0c8	mul	x10, x22, x24
000000000034f0cc	ldr	w9, [x9, x10]
000000000034f0d0	cmp	w9, #0x2
000000000034f0d4	b.gt	0x34f160
000000000034f0d8	ldr	x0, [sp]
000000000034f0dc	mov	x1, x22
000000000034f0e0	bl	__ZNK10ccSetArrayixEi
000000000034f0e4	mov	x27, x0
000000000034f0e8	ldrh	w8, [x19, #0x5c]
000000000034f0ec	ldr	x0, [x19, #0x238]
000000000034f0f0	cmp	w8, #0x30
000000000034f0f4	b.hi	0x34f144
000000000034f0f8	bl	__ZNK10ccMolecule16GetAromaticBondsEv
000000000034f0fc	mov	x1, x0
000000000034f100	b	0x34f150
000000000034f104	cmp	w8, #0x23
000000000034f108	b.hi	0x34f64c
000000000034f10c	ldr	x11, [x28, #0x30]
000000000034f110	ldr	w11, [x11, x22, lsl #2]
000000000034f114	add	w10, w11, w10
000000000034f118	cmp	w8, #0x20
000000000034f11c	b.lo	0x34f65c
000000000034f120	ldr	x12, [x28, #0x48]
000000000034f124	lsl	x13, x22, #2
000000000034f128	ldrsb	w12, [x12, x13]
000000000034f12c	cmp	w10, w12
000000000034f130	b.eq	0x34f0b4
000000000034f134	add	w9, w11, w9, lsr #4
000000000034f138	cmp	w9, #0x5
000000000034f13c	b.ge	0x34f0b4
000000000034f140	b	0x34f64c
000000000034f144	mov	w1, #0x1
000000000034f148	bl	__ZNK10ccMolecule29GetCyclicallyAlternatingBondsEb
000000000034f14c	mov	x1, x0
000000000034f150	mov	x0, x27
000000000034f154	bl	__ZNK5ccSet10IntersectsERKS_
000000000034f158	tbnz	w0, #0x0, 0x34f64c
000000000034f15c	ldrh	w8, [x19, #0x5c]
000000000034f160	str	w21, [sp, #0x10]
000000000034f164	cmp	w8, #0x20
000000000034f168	mov	w8, #0xa
000000000034f16c	mov	w9, #0x8
000000000034f170	csel	w8, w9, w8, lo
000000000034f174	lsl	w27, w26, w8
000000000034f178	ldr	x8, [x20, #0x38]
000000000034f17c	mul	x9, x22, x24
000000000034f180	ldr	w9, [x8, x9]
000000000034f184	cmp	w9, #0x1
000000000034f188	b.lt	0x34f240
000000000034f18c	mov	x21, #0x0
000000000034f190	madd	x8, x22, x24, x8
000000000034f194	ldr	x8, [x8, #0x28]
000000000034f198	ldr	w1, [x8, x21, lsl #2]
000000000034f19c	ldr	x0, [x19, #0x238]
000000000034f1a0	ldr	x8, [x0]
000000000034f1a4	ldr	x8, [x8, #0x198]
000000000034f1a8	blr	x8
000000000034f1ac	ldr	x8, [x20, #0x38]
000000000034f1b0	madd	x9, x22, x24, x8
000000000034f1b4	ldr	x9, [x9, #0x30]
000000000034f1b8	ldrsw	x10, [x9, x21, lsl #2]
000000000034f1bc	ldr	w9, [x0, #0x14]
000000000034f1c0	ldr	x11, [x19, #0x240]
000000000034f1c4	ldr	w11, [x11, x10, lsl #2]
000000000034f1c8	ldrh	w10, [x19, #0x5c]
000000000034f1cc	cmp	w10, #0x20
000000000034f1d0	b.lo	0x34f1dc
000000000034f1d4	cmp	w9, #0x1
000000000034f1d8	b.eq	0x34f220
000000000034f1dc	cmp	w9, #0x76
000000000034f1e0	b.gt	0x34f234
000000000034f1e4	cmp	w10, #0x11
000000000034f1e8	mov	w12, #0x5
000000000034f1ec	csinc	w12, w12, wzr, ls
000000000034f1f0	cmp	w11, #0x5
000000000034f1f4	csel	w11, w12, w11, eq
000000000034f1f8	sub	w12, w11, #0x1
000000000034f1fc	cmp	w12, #0x4
000000000034f200	ccmp	w11, #0x6, #0x4, hs
000000000034f204	b.ne	0x34f234
000000000034f208	lsl	w12, w9, #5
000000000034f20c	add	w12, w12, w11, lsl #2
000000000034f210	add	w9, w11, w9, lsl #3
000000000034f214	cmp	w10, #0x1f
000000000034f218	csel	w9, w12, w9, hi
000000000034f21c	add	w27, w9, w27
000000000034f220	add	x21, x21, #0x1
000000000034f224	mul	x9, x22, x24
000000000034f228	ldrsw	x9, [x8, x9]
000000000034f22c	cmp	x21, x9
000000000034f230	b.lt	0x34f190
000000000034f234	mul	x9, x22, x24
000000000034f238	ldr	w9, [x8, x9]
000000000034f23c	b	0x34f244
000000000034f240	mov	w21, #0x0
000000000034f244	cmp	w21, w9
000000000034f248	b.lt	0x34f64c
000000000034f24c	stp	xzr, xzr, [sp, #0x88]
000000000034f250	str	xzr, [sp, #0x98]
000000000034f254	ldrb	w8, [x19, #0xb9]
000000000034f258	cbz	w8, 0x34f624
000000000034f25c	add	x0, sp, #0x88
000000000034f260	adrp	x1, 1494 ; 0x925000
000000000034f264	add	x1, x1, #0xf39 ; literal pool for: " bA3   "
000000000034f268	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000034f26c	ldrb	w8, [x19, #0xae]
000000000034f270	cmp	w8, #0x0
000000000034f274	adrp	x8, 1494 ; 0x925000
000000000034f278	add	x8, x8, #0xf41 ; literal pool for: "s "
000000000034f27c	adrp	x9, 1484 ; 0x91b000
000000000034f280	add	x9, x9, #0xbf0 ; literal pool for: "  "
000000000034f284	csel	x1, x9, x8, eq
000000000034f288	add	x0, sp, #0x88
000000000034f28c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000034f290	add	x0, sp, #0x88
000000000034f294	adrp	x1, 1481 ; 0x918000
000000000034f298	add	x1, x1, #0x659 ; literal pool for: "    "
000000000034f29c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000034f2a0	ldr	w0, [x19, #0x184]
000000000034f2a4	tbnz	w0, #0x1f, 0x34f2ec
000000000034f2a8	add	x8, sp, #0x70
000000000034f2ac	adrp	x1, 1494 ; 0x925000
000000000034f2b0	add	x1, x1, #0xf44 ; literal pool for: "(%d) "
000000000034f2b4	bl	__ZN2cs8NumToStrEiPKc
000000000034f2b8	ldrb	w8, [sp, #0x87]
000000000034f2bc	sxtb	w9, w8
000000000034f2c0	ldp	x10, x11, [sp, #0x70]
000000000034f2c4	cmp	w9, #0x0
000000000034f2c8	add	x9, sp, #0x70
000000000034f2cc	csel	x1, x10, x9, lt
000000000034f2d0	csel	x2, x11, x8, lt
000000000034f2d4	add	x0, sp, #0x88
000000000034f2d8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000034f2dc	ldrsb	w8, [sp, #0x87]
000000000034f2e0	tbz	w8, #0x1f, 0x34f2ec
000000000034f2e4	ldr	x0, [sp, #0x70]
000000000034f2e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034f2ec	add	x0, sp, #0x88
000000000034f2f0	adrp	x1, 1484 ; 0x91b000
000000000034f2f4	add	x1, x1, #0xbf0 ; literal pool for: "  "
000000000034f2f8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000034f2fc	adrp	x0, 1702 ; 0x9f5000
000000000034f300	add	x0, x0, #0x780
000000000034f304	mov	x1, x26
000000000034f308	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000034f30c	ldrb	w8, [x0, #0x17]
000000000034f310	sxtb	w9, w8
000000000034f314	ldp	x10, x11, [x0]
000000000034f318	cmp	w9, #0x0
000000000034f31c	csel	x1, x10, x0, lt
000000000034f320	csel	x2, x11, x8, lt
000000000034f324	add	x0, sp, #0x88
000000000034f328	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000034f32c	add	x8, sp, #0x18
000000000034f330	mov	x0, x22
000000000034f334	mov	x1, #0x0
000000000034f338	bl	__ZN2cs8NumToStrEiPKc
000000000034f33c	ldrsb	w8, [sp, #0x2f]
000000000034f340	ldr	x9, [sp, #0x18]
000000000034f344	cmp	w8, #0x0
; ... (truncated 265 instructions)
```

### `ccScreen_MoleculeImpl::Make3dAngleScreen_X(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, int)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl19Make3dAngleScreen_XERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_S6_i`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：327 行

```asm
000000000011f050	sub	sp, sp, #0x1d0
000000000011f054	stp	x28, x27, [sp, #0x170]
000000000011f058	stp	x26, x25, [sp, #0x180]
000000000011f05c	stp	x24, x23, [sp, #0x190]
000000000011f060	stp	x22, x21, [sp, #0x1a0]
000000000011f064	stp	x20, x19, [sp, #0x1b0]
000000000011f068	stp	x29, x30, [sp, #0x1c0]
000000000011f06c	add	x29, sp, #0x1c0
000000000011f070	mov	x25, x4
000000000011f074	mov	x23, x2
000000000011f078	mov	x19, x0
000000000011f07c	adrp	x8, 2181 ; 0x9a4000
000000000011f080	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000011f084	ldr	x8, [x8]
000000000011f088	stur	x8, [x29, #-0x58]
000000000011f08c	ldrh	w8, [x1, #0x4]
000000000011f090	ldrh	w9, [x3, #0x4]
000000000011f094	cmp	w8, w9
000000000011f098	csel	x24, x3, x1, hi
000000000011f09c	csel	x22, x1, x3, hi
000000000011f0a0	add	x0, x24, #0x4
000000000011f0a4	ldrh	w3, [x2, #0x4]
000000000011f0a8	mov	w1, #0x2
000000000011f0ac	mov	w2, #0x0
000000000011f0b0	bl	__Z16ccHash32_JenkinsPKviij
000000000011f0b4	stur	w0, [x29, #-0x6c]
000000000011f0b8	ldrh	w3, [x22, #0x4]
000000000011f0bc	sub	x0, x29, #0x6c
000000000011f0c0	mov	w1, #0x4
000000000011f0c4	mov	w2, #0x0
000000000011f0c8	bl	__Z16ccHash32_JenkinsPKviij
000000000011f0cc	mov	x3, x0
000000000011f0d0	stur	w0, [x29, #-0x6c]
000000000011f0d4	eor	w20, w0, w25
000000000011f0d8	sturb	w25, [x29, #-0x6d]
000000000011f0dc	ldr	w2, [x19, #0x94]
000000000011f0e0	sub	x0, x29, #0x6d
000000000011f0e4	mov	w1, #0x1
000000000011f0e8	bl	__Z16ccHash32_JenkinsPKviij
000000000011f0ec	ldr	w8, [x19, #0x90]
000000000011f0f0	add	w21, w8, w0
000000000011f0f4	ldrb	w8, [x19, #0xb9]
000000000011f0f8	cbz	w8, 0x11f3f0
000000000011f0fc	stp	xzr, xzr, [x29, #-0x88]
000000000011f100	stur	xzr, [x29, #-0x78]
000000000011f104	scvtf	d0, w25
000000000011f108	ldr	d1, [x19, #0x98]
000000000011f10c	fmul	d0, d1, d0
000000000011f110	adrp	x8, 2106 ; 0x959000
000000000011f114	ldr	d1, [x8, #0x478]
000000000011f118	fmul	d0, d0, d1
000000000011f11c	fcmp	d0, #0.0
000000000011f120	fmov	d1, #-0.50000000
000000000011f124	fmov	d2, #0.50000000
000000000011f128	fcsel	d1, d2, d1, gt
000000000011f12c	fadd	d0, d0, d1
000000000011f130	fcvtzs	w0, d0
000000000011f134	adrp	x1, 2043 ; 0x91a000
000000000011f138	add	x1, x1, #0x3a3 ; literal pool for: "%3d"
000000000011f13c	add	x8, sp, #0x68
000000000011f140	bl	__ZN2cs8NumToStrEiPKc
000000000011f144	adrp	x2, 2043 ; 0x91a000
000000000011f148	add	x2, x2, #0x39d ; literal pool for: " Ang "
000000000011f14c	add	x0, sp, #0x68
000000000011f150	mov	x1, #0x0
000000000011f154	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000011f158	ldr	q0, [x0]
000000000011f15c	ldr	x8, [x0, #0x10]
000000000011f160	str	x8, [sp, #0x90]
000000000011f164	str	q0, [sp, #0x80]
000000000011f168	stp	xzr, xzr, [x0, #0x8]
000000000011f16c	str	xzr, [x0]
000000000011f170	adrp	x1, 2043 ; 0x91a000
000000000011f174	add	x1, x1, #0x370 ; literal pool for: "/bin %2d  "
000000000011f178	add	x26, sp, #0x50
000000000011f17c	add	x8, sp, #0x50
000000000011f180	mov	x0, x25
000000000011f184	bl	__ZN2cs8NumToStrEiPKc
000000000011f188	ldrb	w8, [sp, #0x67]
000000000011f18c	sxtb	w9, w8
000000000011f190	ldp	x10, x11, [sp, #0x50]
000000000011f194	cmp	w9, #0x0
000000000011f198	csel	x1, x10, x26, lt
000000000011f19c	csel	x2, x11, x8, lt
000000000011f1a0	add	x0, sp, #0x80
000000000011f1a4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000011f1a8	add	x25, sp, #0xa0
000000000011f1ac	ldr	q0, [x0]
000000000011f1b0	ldr	x8, [x0, #0x10]
000000000011f1b4	str	x8, [sp, #0xb0]
000000000011f1b8	str	q0, [x25]
000000000011f1bc	stp	xzr, xzr, [x0, #0x8]
000000000011f1c0	str	xzr, [x0]
000000000011f1c4	add	x26, sp, #0x38
000000000011f1c8	add	x8, sp, #0x38
000000000011f1cc	mov	x0, x24
000000000011f1d0	bl	__ZL14AtomPairStringRKNSt3__14pairIitEE
000000000011f1d4	ldrb	w8, [sp, #0x4f]
000000000011f1d8	sxtb	w9, w8
000000000011f1dc	ldp	x10, x11, [sp, #0x38]
000000000011f1e0	cmp	w9, #0x0
000000000011f1e4	csel	x1, x10, x26, lt
000000000011f1e8	csel	x2, x11, x8, lt
000000000011f1ec	add	x0, sp, #0xa0
000000000011f1f0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000011f1f4	ldr	q0, [x0]
000000000011f1f8	ldr	x8, [x0, #0x10]
000000000011f1fc	str	x8, [sp, #0xd0]
000000000011f200	str	q0, [x25, #0x20]
000000000011f204	stp	xzr, xzr, [x0, #0x8]
000000000011f208	str	xzr, [x0]
000000000011f20c	adrp	x1, 2043 ; 0x91a000
000000000011f210	add	x1, x1, #0x3a7 ; literal pool for: "->"
000000000011f214	add	x0, sp, #0xc0
000000000011f218	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000011f21c	ldr	q0, [x0]
000000000011f220	ldr	x8, [x0, #0x10]
000000000011f224	str	x8, [sp, #0xf0]
000000000011f228	str	q0, [x25, #0x40]
000000000011f22c	stp	xzr, xzr, [x0, #0x8]
000000000011f230	str	xzr, [x0]
000000000011f234	add	x24, sp, #0x20
000000000011f238	add	x8, sp, #0x20
000000000011f23c	mov	x0, x23
000000000011f240	bl	__ZL14AtomPairStringRKNSt3__14pairIitEE
000000000011f244	ldrb	w8, [sp, #0x37]
000000000011f248	sxtb	w9, w8
000000000011f24c	ldp	x10, x11, [sp, #0x20]
000000000011f250	cmp	w9, #0x0
000000000011f254	csel	x1, x10, x24, lt
000000000011f258	csel	x2, x11, x8, lt
000000000011f25c	add	x0, sp, #0xe0
000000000011f260	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000011f264	ldr	q0, [x0]
000000000011f268	ldr	x8, [x0, #0x10]
000000000011f26c	stur	x8, [x29, #-0xb0]
000000000011f270	str	q0, [x25, #0x60]
000000000011f274	stp	xzr, xzr, [x0, #0x8]
000000000011f278	str	xzr, [x0]
000000000011f27c	adrp	x1, 2043 ; 0x91a000
000000000011f280	add	x1, x1, #0x3a7 ; literal pool for: "->"
000000000011f284	sub	x0, x29, #0xc0
000000000011f288	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000011f28c	ldr	q0, [x0]
000000000011f290	ldr	x8, [x0, #0x10]
000000000011f294	stur	x8, [x29, #-0x90]
000000000011f298	str	q0, [x25, #0x80]
000000000011f29c	stp	xzr, xzr, [x0, #0x8]
000000000011f2a0	str	xzr, [x0]
000000000011f2a4	add	x23, sp, #0x8
000000000011f2a8	add	x8, sp, #0x8
000000000011f2ac	mov	x0, x22
000000000011f2b0	bl	__ZL14AtomPairStringRKNSt3__14pairIitEE
000000000011f2b4	ldrb	w8, [sp, #0x1f]
000000000011f2b8	sxtb	w9, w8
000000000011f2bc	ldp	x10, x11, [sp, #0x8]
000000000011f2c0	cmp	w9, #0x0
000000000011f2c4	csel	x1, x10, x23, lt
000000000011f2c8	csel	x2, x11, x8, lt
000000000011f2cc	sub	x0, x29, #0xa0
000000000011f2d0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000011f2d4	ldp	x22, x8, [x0]
000000000011f2d8	stur	x8, [x29, #-0x68]
000000000011f2dc	ldur	x8, [x0, #0xf]
000000000011f2e0	stur	x8, [x25, #0xbf]
000000000011f2e4	ldrb	w23, [x0, #0x17]
000000000011f2e8	stp	xzr, xzr, [x0, #0x8]
000000000011f2ec	str	xzr, [x0]
000000000011f2f0	ldursb	w8, [x29, #-0x71]
000000000011f2f4	tbz	w8, #0x1f, 0x11f300
000000000011f2f8	ldur	x0, [x29, #-0x88]
000000000011f2fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f300	ldur	x8, [x29, #-0x68]
000000000011f304	stp	x22, x8, [x29, #-0x88]
000000000011f308	ldur	x8, [x25, #0xbf]
000000000011f30c	stur	x8, [x25, #0xa7]
000000000011f310	sturb	w23, [x29, #-0x71]
000000000011f314	ldrsb	w8, [sp, #0x1f]
000000000011f318	tbz	w8, #0x1f, 0x11f324
000000000011f31c	ldr	x0, [sp, #0x8]
000000000011f320	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f324	ldursb	w8, [x29, #-0x89]
000000000011f328	tbz	w8, #0x1f, 0x11f334
000000000011f32c	ldur	x0, [x29, #-0xa0]
000000000011f330	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f334	ldursb	w8, [x29, #-0xa9]
000000000011f338	tbz	w8, #0x1f, 0x11f344
000000000011f33c	ldur	x0, [x29, #-0xc0]
000000000011f340	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f344	ldrsb	w8, [sp, #0x37]
000000000011f348	tbz	w8, #0x1f, 0x11f354
000000000011f34c	ldr	x0, [sp, #0x20]
000000000011f350	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f354	ldrsb	w8, [sp, #0xf7]
000000000011f358	tbz	w8, #0x1f, 0x11f364
000000000011f35c	ldr	x0, [sp, #0xe0]
000000000011f360	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f364	ldrsb	w8, [sp, #0xd7]
000000000011f368	tbz	w8, #0x1f, 0x11f374
000000000011f36c	ldr	x0, [sp, #0xc0]
000000000011f370	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f374	ldrsb	w8, [sp, #0x4f]
000000000011f378	tbz	w8, #0x1f, 0x11f384
000000000011f37c	ldr	x0, [sp, #0x38]
000000000011f380	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f384	ldrsb	w8, [sp, #0xb7]
000000000011f388	tbz	w8, #0x1f, 0x11f394
000000000011f38c	ldr	x0, [sp, #0xa0]
000000000011f390	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f394	ldrsb	w8, [sp, #0x67]
000000000011f398	tbz	w8, #0x1f, 0x11f3a4
000000000011f39c	ldr	x0, [sp, #0x50]
000000000011f3a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f3a4	ldrsb	w8, [sp, #0x97]
000000000011f3a8	tbz	w8, #0x1f, 0x11f3b4
000000000011f3ac	ldr	x0, [sp, #0x80]
000000000011f3b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f3b4	ldrsb	w8, [sp, #0x7f]
000000000011f3b8	tbz	w8, #0x1f, 0x11f3c4
000000000011f3bc	ldr	x0, [sp, #0x68]
000000000011f3c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f3c4	sub	x4, x29, #0x88
000000000011f3c8	mov	x0, x19
000000000011f3cc	mov	w1, #0x8
000000000011f3d0	mov	x2, x20
000000000011f3d4	mov	x3, x21
000000000011f3d8	bl	__ZN21ccScreen_MoleculeImpl12Imprint3dKeyEN10ScreenStat10StampTypesEjiPKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000011f3dc	ldursb	w8, [x29, #-0x71]
000000000011f3e0	tbz	w8, #0x1f, 0x11f408
000000000011f3e4	ldur	x0, [x29, #-0x88]
000000000011f3e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011f3ec	b	0x11f408
000000000011f3f0	mov	x0, x19
000000000011f3f4	mov	w1, #0x8
000000000011f3f8	mov	x2, x20
000000000011f3fc	mov	x3, x21
000000000011f400	mov	x4, #0x0
000000000011f404	bl	__ZN21ccScreen_MoleculeImpl12Imprint3dKeyEN10ScreenStat10StampTypesEjiPKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000011f408	ldur	x8, [x29, #-0x58]
000000000011f40c	adrp	x9, 2181 ; 0x9a4000
000000000011f410	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000011f414	ldr	x9, [x9]
000000000011f418	cmp	x9, x8
000000000011f41c	b.ne	0x11f440
000000000011f420	ldp	x29, x30, [sp, #0x1c0]
000000000011f424	ldp	x20, x19, [sp, #0x1b0]
000000000011f428	ldp	x22, x21, [sp, #0x1a0]
000000000011f42c	ldp	x24, x23, [sp, #0x190]
000000000011f430	ldp	x26, x25, [sp, #0x180]
000000000011f434	ldp	x28, x27, [sp, #0x170]
; ... (truncated 77 instructions)
```

### `ccScreen_MoleculeImpl::Make_Charge_Screen()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl18Make_Charge_ScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：281 行

```asm
00000000003502ac	sub	sp, sp, #0x1e0
00000000003502b0	stp	x28, x27, [sp, #0x180]
00000000003502b4	stp	x26, x25, [sp, #0x190]
00000000003502b8	stp	x24, x23, [sp, #0x1a0]
00000000003502bc	stp	x22, x21, [sp, #0x1b0]
00000000003502c0	stp	x20, x19, [sp, #0x1c0]
00000000003502c4	stp	x29, x30, [sp, #0x1d0]
00000000003502c8	add	x29, sp, #0x1d0
00000000003502cc	mov	x19, x0
00000000003502d0	ldr	x0, [x0, #0x238]
00000000003502d4	bl	__ZNK10ccMolecule5GetPDEv
00000000003502d8	mov	x25, x0
00000000003502dc	ldr	w8, [x0, #0x390]
00000000003502e0	cmn	w8, #0x1
00000000003502e4	b.eq	0x3502fc
00000000003502e8	adrp	x2, 1494 ; 0x926000
00000000003502ec	add	x2, x2, #0x57 ; literal pool for: "CHRG: Cations"
00000000003502f0	mov	x0, x19
00000000003502f4	mov	w1, #0x26
00000000003502f8	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
00000000003502fc	ldr	w8, [x25, #0x440]
0000000000350300	cmn	w8, #0x1
0000000000350304	b.eq	0x35031c
0000000000350308	adrp	x2, 1494 ; 0x926000
000000000035030c	add	x2, x2, #0x65 ; literal pool for: "CHRG: Anions"
0000000000350310	mov	x0, x19
0000000000350314	mov	w1, #0x27
0000000000350318	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000035031c	add	x21, x25, #0x340
0000000000350320	add	x20, x25, #0x3f0
0000000000350324	ldr	w8, [x25, #0x548]
0000000000350328	cmn	w8, #0x1
000000000035032c	b.eq	0x350358
0000000000350330	ldrb	w8, [x19, #0xac]
0000000000350334	cbz	w8, 0x350344
0000000000350338	ldrb	w8, [x19, #0x30]
000000000035033c	tst	w8, #0x11111111
0000000000350340	b.eq	0x350630
0000000000350344	adrp	x2, 1494 ; 0x926000
0000000000350348	add	x2, x2, #0x72 ; literal pool for: "CHRG: Isotopic"
000000000035034c	mov	x0, x19
0000000000350350	mov	w1, #0x29
0000000000350354	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350358	ldrh	w8, [x19, #0x5c]
000000000035035c	cmp	w8, #0x4f
0000000000350360	b.ne	0x35038c
0000000000350364	ldr	w8, [x25, #0x4f0]
0000000000350368	ldr	w9, [x25, #0x498]
000000000035036c	cmn	w8, #0x1
0000000000350370	ccmn	w9, #0x1, #0x0, eq
0000000000350374	b.eq	0x35038c
0000000000350378	adrp	x2, 1494 ; 0x926000
000000000035037c	add	x2, x2, #0x81 ; literal pool for: "CHRG: Radicals"
0000000000350380	mov	x0, x19
0000000000350384	mov	w1, #0x3c
0000000000350388	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000035038c	add	x8, sp, #0x70
0000000000350390	mov	x0, x21
0000000000350394	mov	x1, x20
0000000000350398	bl	__ZNK5ccSetorERKS_
000000000035039c	add	x23, x25, #0x448
00000000003503a0	add	x8, sp, #0xc8
00000000003503a4	add	x0, sp, #0x70
00000000003503a8	mov	x1, x23
00000000003503ac	bl	__ZNK5ccSetorERKS_
00000000003503b0	add	x22, x25, #0x4a0
00000000003503b4	sub	x8, x29, #0xb0
00000000003503b8	add	x0, sp, #0xc8
00000000003503bc	mov	x1, x22
00000000003503c0	bl	__ZNK5ccSetorERKS_
00000000003503c4	add	x0, sp, #0xc8
00000000003503c8	bl	__ZN5ccSetD1Ev
00000000003503cc	add	x0, sp, #0x70
00000000003503d0	bl	__ZN5ccSetD1Ev
00000000003503d4	add	x24, x25, #0x658
00000000003503d8	add	x0, sp, #0xc8
00000000003503dc	mov	x1, x24
00000000003503e0	bl	__ZN5ccSetC1ERKS_
00000000003503e4	add	x25, x25, #0x708
00000000003503e8	add	x0, sp, #0x70
00000000003503ec	mov	x1, x25
00000000003503f0	bl	__ZN5ccSetC1ERKS_
00000000003503f4	ldrh	w9, [x19, #0x5c]
00000000003503f8	ldr	w8, [x19, #0x30]
00000000003503fc	cmp	w9, #0x40
0000000000350400	b.lo	0x350414
0000000000350404	mov	w9, #0xd
0000000000350408	and	w9, w8, w9
000000000035040c	cmp	w9, #0x4
0000000000350410	b.eq	0x3505f8
0000000000350414	stp	x22, x21, [sp]
0000000000350418	str	x20, [sp, #0x10]
000000000035041c	tbz	w8, #0x2, 0x35056c
0000000000350420	ldr	x0, [x19, #0x238]
0000000000350424	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000350428	mov	x26, x0
000000000035042c	ldr	x0, [x19, #0x238]
0000000000350430	mov	w1, #0x0
0000000000350434	bl	__ZNK10ccMolecule19GetTautomerAnalysisEb
0000000000350438	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
000000000035043c	mov	x27, x0
0000000000350440	ldp	x28, x8, [x0]
0000000000350444	cmp	x8, x28
0000000000350448	b.eq	0x35056c
000000000035044c	mov	x20, #0x0
0000000000350450	mov	w22, #0x278
0000000000350454	mov	x21, #0x16af
0000000000350458	movk	x21, #0x6137, lsl #16
000000000035045c	movk	x21, #0x577e, lsl #32
0000000000350460	movk	x21, #0x9b8b, lsl #48
0000000000350464	ldr	w8, [x19, #0x58]
0000000000350468	cmp	w8, #0x20
000000000035046c	b.ne	0x350490
0000000000350470	ldrh	w8, [x19, #0x5c]
0000000000350474	cmp	w8, #0x36
0000000000350478	b.lo	0x350490
000000000035047c	madd	x1, x20, x22, x28
0000000000350480	add	x8, sp, #0x18
0000000000350484	mov	x0, x26
0000000000350488	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
000000000035048c	b	0x3504a0
0000000000350490	madd	x8, x20, x22, x28
0000000000350494	add	x1, x8, #0x58
0000000000350498	add	x0, sp, #0x18
000000000035049c	bl	__ZN5ccSetC1ERKS_
00000000003504a0	madd	x8, x20, x22, x28
00000000003504a4	ldr	w8, [x8, #0x26c]
00000000003504a8	cbz	w8, 0x3504e8
00000000003504ac	add	x1, sp, #0x18
00000000003504b0	mov	x0, x24
00000000003504b4	bl	__ZNK5ccSet10IntersectsERKS_
00000000003504b8	cbz	w0, 0x3504c8
00000000003504bc	add	x0, sp, #0xc8
00000000003504c0	add	x1, sp, #0x18
00000000003504c4	bl	__ZN5ccSetpLERKS_
00000000003504c8	add	x1, sp, #0x18
00000000003504cc	mov	x0, x25
00000000003504d0	bl	__ZNK5ccSet10IntersectsERKS_
00000000003504d4	cbz	w0, 0x3504f4
00000000003504d8	add	x0, sp, #0x70
00000000003504dc	add	x1, sp, #0x18
00000000003504e0	bl	__ZN5ccSetpLERKS_
00000000003504e4	b	0x3504f4
00000000003504e8	ldrh	w8, [x19, #0x5c]
00000000003504ec	cmp	w8, #0x36
00000000003504f0	b.hs	0x35051c
00000000003504f4	add	x0, sp, #0x18
00000000003504f8	bl	__ZN5ccSetD1Ev
00000000003504fc	add	x20, x20, #0x1
0000000000350500	ldp	x28, x8, [x27]
0000000000350504	sub	x8, x8, x28
0000000000350508	asr	x8, x8, #3
000000000035050c	mul	x8, x8, x21
0000000000350510	cmp	x8, x20
0000000000350514	b.hi	0x350464
0000000000350518	b	0x35056c
000000000035051c	add	x0, sp, #0x18
0000000000350520	mov	w1, #-0x1
0000000000350524	bl	__ZNK5ccSet7NextMemEi
0000000000350528	mov	x28, x0
000000000035052c	cmn	w28, #0x1
0000000000350530	b.eq	0x3504f4
0000000000350534	ldr	x0, [x19, #0x238]
0000000000350538	ldr	x8, [x0]
000000000035053c	ldr	x8, [x8, #0x198]
0000000000350540	mov	x1, x28
0000000000350544	blr	x8
0000000000350548	ldr	w8, [x0, #0x30]
000000000035054c	cbz	w8, 0x350558
0000000000350550	cmp	w8, #0xffe
0000000000350554	b.lt	0x3504ac
0000000000350558	add	x0, sp, #0x18
000000000035055c	mov	x1, x28
0000000000350560	bl	__ZNK5ccSet7NextMemEi
0000000000350564	mov	x28, x0
0000000000350568	b	0x35052c
000000000035056c	add	x0, sp, #0x70
0000000000350570	sub	x1, x29, #0xb0
0000000000350574	bl	__ZNK5ccSet10IntersectsERKS_
0000000000350578	ldp	x21, x20, [sp, #0x8]
000000000035057c	ldr	x22, [sp]
0000000000350580	cbz	w0, 0x3505a4
0000000000350584	ldrh	w8, [x19, #0x5c]
0000000000350588	cmp	w8, #0x4f
000000000035058c	b.ne	0x3505a4
0000000000350590	adrp	x2, 1494 ; 0x926000
0000000000350594	add	x2, x2, #0x90 ; literal pool for: "CHRG: N+"
0000000000350598	mov	x0, x19
000000000035059c	mov	w1, #0x3b
00000000003505a0	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
00000000003505a4	add	x0, sp, #0xc8
00000000003505a8	mov	x1, x21
00000000003505ac	bl	__ZNK5ccSet10IntersectsERKS_
00000000003505b0	tbnz	w0, #0x0, 0x3505e4
00000000003505b4	add	x0, sp, #0xc8
00000000003505b8	mov	x1, x20
00000000003505bc	bl	__ZNK5ccSet10IntersectsERKS_
00000000003505c0	tbnz	w0, #0x0, 0x3505e4
00000000003505c4	add	x0, sp, #0xc8
00000000003505c8	mov	x1, x23
00000000003505cc	bl	__ZNK5ccSet10IntersectsERKS_
00000000003505d0	tbnz	w0, #0x0, 0x3505e4
00000000003505d4	add	x0, sp, #0xc8
00000000003505d8	mov	x1, x22
00000000003505dc	bl	__ZNK5ccSet10IntersectsERKS_
00000000003505e0	cbz	w0, 0x3505f8
00000000003505e4	adrp	x2, 1494 ; 0x926000
00000000003505e8	add	x2, x2, #0x99 ; literal pool for: "CHRG: Charged C"
00000000003505ec	mov	x0, x19
00000000003505f0	mov	w1, #0x28
00000000003505f4	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
00000000003505f8	add	x0, sp, #0x70
00000000003505fc	bl	__ZN5ccSetD1Ev
0000000000350600	add	x0, sp, #0xc8
0000000000350604	bl	__ZN5ccSetD1Ev
0000000000350608	sub	x0, x29, #0xb0
000000000035060c	bl	__ZN5ccSetD1Ev
0000000000350610	ldp	x29, x30, [sp, #0x1d0]
0000000000350614	ldp	x20, x19, [sp, #0x1c0]
0000000000350618	ldp	x22, x21, [sp, #0x1b0]
000000000035061c	ldp	x24, x23, [sp, #0x1a0]
0000000000350620	ldp	x26, x25, [sp, #0x190]
0000000000350624	ldp	x28, x27, [sp, #0x180]
0000000000350628	add	sp, sp, #0x1e0
000000000035062c	ret
0000000000350630	add	x22, x25, #0x4f8
0000000000350634	mov	x0, x22
0000000000350638	mov	w1, #-0x1
000000000035063c	bl	__ZNK5ccSet7NextMemEi
0000000000350640	cmn	w0, #0x1
0000000000350644	b.eq	0x350358
0000000000350648	mov	x23, x0
000000000035064c	ldr	x0, [x19, #0x238]
0000000000350650	ldr	x8, [x0]
0000000000350654	ldr	x8, [x8, #0x198]
0000000000350658	mov	x1, x23
000000000035065c	blr	x8
0000000000350660	ldr	w8, [x0, #0x38]
0000000000350664	tst	w8, #0xffff
0000000000350668	b.ne	0x350344
000000000035066c	lsr	w8, w8, #16
0000000000350670	sub	w8, w8, #0x3
0000000000350674	cmp	w8, #0x3
0000000000350678	b.lo	0x350344
000000000035067c	mov	x0, x22
0000000000350680	mov	x1, x23
0000000000350684	bl	__ZNK5ccSet7NextMemEi
0000000000350688	mov	x23, x0
000000000035068c	cmn	w0, #0x1
0000000000350690	b.ne	0x35064c
; ... (truncated 31 instructions)
```

### `ccScreen_MoleculeImpl::ImprintOneSpottyPermutation(int, SpottyNeighbor const*, ccSet const&)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl27ImprintOneSpottyPermutationEiPK14SpottyNeighborRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：277 行

```asm
000000000035221c	sub	sp, sp, #0xe0
0000000000352220	stp	x26, x25, [sp, #0x90]
0000000000352224	stp	x24, x23, [sp, #0xa0]
0000000000352228	stp	x22, x21, [sp, #0xb0]
000000000035222c	stp	x20, x19, [sp, #0xc0]
0000000000352230	stp	x29, x30, [sp, #0xd0]
0000000000352234	add	x29, sp, #0xd0
0000000000352238	mov	x20, x3
000000000035223c	mov	x21, x2
0000000000352240	mov	x23, x1
0000000000352244	mov	x19, x0
0000000000352248	ldr	x0, [x0, #0x238]
000000000035224c	ldr	x8, [x0]
0000000000352250	ldr	x8, [x8, #0x198]
0000000000352254	blr	x8
0000000000352258	ldr	w22, [x0, #0x14]
000000000035225c	mov	x0, x20
0000000000352260	mov	w1, #-0x1
0000000000352264	bl	__ZNK5ccSet7NextMemEi
0000000000352268	cmn	w0, #0x1
000000000035226c	b.eq	0x3522a0
0000000000352270	mov	x1, x0
0000000000352274	mov	w24, #0x14
0000000000352278	smaddl	x8, w1, w24, x21
000000000035227c	ldp	w8, w9, [x8]
0000000000352280	lsl	w9, w9, #2
0000000000352284	add	w9, w9, w22, lsl #4
0000000000352288	add	w22, w9, w8
000000000035228c	mov	x0, x20
0000000000352290	bl	__ZNK5ccSet7NextMemEi
0000000000352294	mov	x1, x0
0000000000352298	cmn	w0, #0x1
000000000035229c	b.ne	0x352278
00000000003522a0	lsl	w22, w22, #6
00000000003522a4	ldrb	w8, [x19, #0xb9]
00000000003522a8	cbz	w8, 0x35259c
00000000003522ac	stp	xzr, xzr, [x29, #-0x58]
00000000003522b0	stur	xzr, [x29, #-0x48]
00000000003522b4	adrp	x1, 1491 ; 0x925000
00000000003522b8	add	x1, x1, #0xf4a ; literal pool for: " spot  "
00000000003522bc	sub	x0, x29, #0x58
00000000003522c0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003522c4	ldrb	w8, [x19, #0xae]
00000000003522c8	adrp	x9, 1491 ; 0x925000
00000000003522cc	add	x9, x9, #0xf41 ; literal pool for: "s "
00000000003522d0	adrp	x10, 1481 ; 0x91b000
00000000003522d4	add	x10, x10, #0xbf0 ; literal pool for: "  "
00000000003522d8	cmp	w8, #0x0
00000000003522dc	csel	x1, x10, x9, eq
00000000003522e0	sub	x0, x29, #0x58
00000000003522e4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003522e8	adrp	x1, 1478 ; 0x918000
00000000003522ec	add	x1, x1, #0x659 ; literal pool for: "    "
00000000003522f0	sub	x0, x29, #0x58
00000000003522f4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003522f8	ldr	w0, [x19, #0x184]
00000000003522fc	tbnz	w0, #0x1f, 0x352344
0000000000352300	adrp	x1, 1491 ; 0x925000
0000000000352304	add	x1, x1, #0xf44 ; literal pool for: "(%d) "
0000000000352308	add	x24, sp, #0x60
000000000035230c	add	x8, sp, #0x60
0000000000352310	bl	__ZN2cs8NumToStrEiPKc
0000000000352314	ldrb	w8, [sp, #0x77]
0000000000352318	sxtb	w9, w8
000000000035231c	ldp	x10, x11, [sp, #0x60]
0000000000352320	cmp	w9, #0x0
0000000000352324	csel	x1, x10, x24, lt
0000000000352328	csel	x2, x11, x8, lt
000000000035232c	sub	x0, x29, #0x58
0000000000352330	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000352334	ldrsb	w8, [sp, #0x77]
0000000000352338	tbz	w8, #0x1f, 0x352344
000000000035233c	ldr	x0, [sp, #0x60]
0000000000352340	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000352344	adrp	x1, 1481 ; 0x91b000
0000000000352348	add	x1, x1, #0xbf0 ; literal pool for: "  "
000000000035234c	sub	x0, x29, #0x58
0000000000352350	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000352354	ldr	x0, [x19, #0x238]
0000000000352358	ldr	x8, [x0]
000000000035235c	ldr	x8, [x8, #0x198]
0000000000352360	mov	x1, x23
0000000000352364	blr	x8
0000000000352368	ldr	w1, [x0, #0x14]
000000000035236c	adrp	x0, 1699 ; 0x9f5000
0000000000352370	add	x0, x0, #0x780
0000000000352374	bl	__ZNK15ccPeriodicTable9GetSymbolEi
0000000000352378	ldrb	w8, [x0, #0x17]
000000000035237c	sxtb	w9, w8
0000000000352380	ldp	x10, x11, [x0]
0000000000352384	cmp	w9, #0x0
0000000000352388	csel	x1, x10, x0, lt
000000000035238c	csel	x2, x11, x8, lt
0000000000352390	sub	x0, x29, #0x58
0000000000352394	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000352398	add	x24, sp, #0x8
000000000035239c	add	x8, sp, #0x8
00000000003523a0	mov	x0, x23
00000000003523a4	mov	x1, #0x0
00000000003523a8	bl	__ZN2cs8NumToStrEiPKc
00000000003523ac	ldrsb	w8, [sp, #0x1f]
00000000003523b0	ldr	x9, [sp, #0x8]
00000000003523b4	cmp	w8, #0x0
00000000003523b8	csel	x1, x9, x24, lt
00000000003523bc	add	x0, sp, #0x8
00000000003523c0	mov	w2, #0x5b
00000000003523c4	bl	0x888d1c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertENS_11__wrap_iterIPKcEEc
00000000003523c8	ldur	q0, [sp, #0x8]
00000000003523cc	str	q0, [sp, #0x20]
00000000003523d0	ldr	x8, [sp, #0x18]
00000000003523d4	str	x8, [sp, #0x30]
00000000003523d8	stp	xzr, xzr, [sp, #0x10]
00000000003523dc	str	xzr, [sp, #0x8]
00000000003523e0	add	x0, sp, #0x20
00000000003523e4	mov	w1, #0x5d
00000000003523e8	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003523ec	ldr	q0, [sp, #0x20]
00000000003523f0	str	q0, [sp, #0x40]
00000000003523f4	ldr	x8, [sp, #0x30]
00000000003523f8	str	x8, [sp, #0x50]
00000000003523fc	stp	xzr, xzr, [sp, #0x28]
0000000000352400	str	xzr, [sp, #0x20]
0000000000352404	adrp	x1, 1485 ; 0x91f000
0000000000352408	add	x1, x1, #0xa76 ; literal pool for: "{"
000000000035240c	add	x0, sp, #0x40
0000000000352410	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000352414	ldr	q0, [x0]
0000000000352418	ldr	x8, [x0, #0x10]
000000000035241c	str	x8, [sp, #0x70]
0000000000352420	str	q0, [sp, #0x60]
0000000000352424	stp	xzr, xzr, [x0, #0x8]
0000000000352428	str	xzr, [x0]
000000000035242c	ldrb	w8, [sp, #0x77]
0000000000352430	sxtb	w9, w8
0000000000352434	ldp	x10, x11, [sp, #0x60]
0000000000352438	cmp	w9, #0x0
000000000035243c	add	x9, sp, #0x60
0000000000352440	csel	x1, x10, x9, lt
0000000000352444	csel	x2, x11, x8, lt
0000000000352448	sub	x0, x29, #0x58
000000000035244c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000352450	ldrsb	w8, [sp, #0x77]
0000000000352454	tbz	w8, #0x1f, 0x352460
0000000000352458	ldr	x0, [sp, #0x60]
000000000035245c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000352460	ldrsb	w8, [sp, #0x57]
0000000000352464	tbz	w8, #0x1f, 0x352470
0000000000352468	ldr	x0, [sp, #0x40]
000000000035246c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000352470	ldrsb	w8, [sp, #0x37]
0000000000352474	tbz	w8, #0x1f, 0x352480
0000000000352478	ldr	x0, [sp, #0x20]
000000000035247c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000352480	ldrsb	w8, [sp, #0x1f]
0000000000352484	tbz	w8, #0x1f, 0x352490
0000000000352488	ldr	x0, [sp, #0x8]
000000000035248c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000352490	mov	x0, x20
0000000000352494	mov	w1, #-0x1
0000000000352498	bl	__ZNK5ccSet7NextMemEi
000000000035249c	mov	x23, x0
00000000003524a0	mov	w8, #0x1
00000000003524a4	mov	w26, #0x14
00000000003524a8	adrp	x24, 1699 ; 0x9f5000
00000000003524ac	add	x24, x24, #0x780
00000000003524b0	adrp	x25, 1477 ; 0x917000
00000000003524b4	add	x25, x25, #0x859 ; literal pool for: ","
00000000003524b8	cmn	w23, #0x1
00000000003524bc	b.eq	0x352538
00000000003524c0	tbnz	w8, #0x0, 0x3524d0
00000000003524c4	sub	x0, x29, #0x58
00000000003524c8	mov	x1, x25
00000000003524cc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003524d0	smull	x8, w23, w26
00000000003524d4	ldr	w0, [x21, x8]
00000000003524d8	mov	w1, #0x0
00000000003524dc	bl	__Z14ccBondTypeChar10ccBondCodeb
00000000003524e0	mov	x1, x0
00000000003524e4	sub	x0, x29, #0x58
00000000003524e8	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003524ec	sxtw	x8, w23
00000000003524f0	smaddl	x8, w8, w26, x21
00000000003524f4	ldr	w1, [x8, #0x4]
00000000003524f8	mov	x0, x24
00000000003524fc	bl	__ZNK15ccPeriodicTable9GetSymbolEi
0000000000352500	ldrb	w8, [x0, #0x17]
0000000000352504	sxtb	w9, w8
0000000000352508	ldp	x10, x11, [x0]
000000000035250c	cmp	w9, #0x0
0000000000352510	csel	x1, x10, x0, lt
0000000000352514	csel	x2, x11, x8, lt
0000000000352518	sub	x0, x29, #0x58
000000000035251c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000352520	mov	x0, x20
0000000000352524	mov	x1, x23
0000000000352528	bl	__ZNK5ccSet7NextMemEi
000000000035252c	mov	x23, x0
0000000000352530	mov	w8, #0x0
0000000000352534	b	0x3524b8
0000000000352538	adrp	x1, 1485 ; 0x91f000
000000000035253c	add	x1, x1, #0xa78 ; literal pool for: "}"
0000000000352540	sub	x20, x29, #0x58
0000000000352544	sub	x0, x29, #0x58
0000000000352548	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000035254c	ldursb	w8, [x29, #-0x41]
0000000000352550	ldur	x9, [x29, #-0x58]
0000000000352554	cmp	w8, #0x0
0000000000352558	csel	x3, x9, x20, lt
000000000035255c	mov	x0, x19
0000000000352560	mov	w1, #0x6
0000000000352564	mov	x2, x22
0000000000352568	mov	w4, #0x0
000000000035256c	bl	__ZN21ccScreen_MoleculeImpl8AddFEKeyEN10ScreenStat10StampTypesEjPKcj
0000000000352570	ldursb	w8, [x29, #-0x41]
0000000000352574	tbz	w8, #0x1f, 0x352580
0000000000352578	ldur	x0, [x29, #-0x58]
000000000035257c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000352580	ldp	x29, x30, [sp, #0xd0]
0000000000352584	ldp	x20, x19, [sp, #0xc0]
0000000000352588	ldp	x22, x21, [sp, #0xb0]
000000000035258c	ldp	x24, x23, [sp, #0xa0]
0000000000352590	ldp	x26, x25, [sp, #0x90]
0000000000352594	add	sp, sp, #0xe0
0000000000352598	ret
000000000035259c	mov	x0, x19
00000000003525a0	mov	w1, #0x6
00000000003525a4	mov	x2, x22
00000000003525a8	mov	x3, #0x0
00000000003525ac	mov	w4, #0x0
00000000003525b0	ldp	x29, x30, [sp, #0xd0]
00000000003525b4	ldp	x20, x19, [sp, #0xc0]
00000000003525b8	ldp	x22, x21, [sp, #0xb0]
00000000003525bc	ldp	x24, x23, [sp, #0xa0]
00000000003525c0	ldp	x26, x25, [sp, #0x90]
00000000003525c4	add	sp, sp, #0xe0
00000000003525c8	b	__ZN21ccScreen_MoleculeImpl8AddFEKeyEN10ScreenStat10StampTypesEjPKcj
00000000003525cc	mov	x19, x0
00000000003525d0	ldrsb	w8, [sp, #0x77]
00000000003525d4	tbz	w8, #0x1f, 0x352658
00000000003525d8	ldr	x0, [sp, #0x60]
00000000003525dc	b	0x35263c
00000000003525e0	b	0x352654
00000000003525e4	mov	x19, x0
00000000003525e8	ldrsb	w8, [sp, #0x77]
00000000003525ec	tbz	w8, #0x1f, 0x352600
00000000003525f0	ldr	x0, [sp, #0x60]
00000000003525f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003525f8	b	0x352600
00000000003525fc	mov	x19, x0
0000000000352600	ldrsb	w8, [sp, #0x57]
; ... (truncated 27 instructions)
```

### `ccScreen_MoleculeImpl::Make_ElmType_Screen()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl19Make_ElmType_ScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：272 行

```asm
0000000000350710	sub	sp, sp, #0x110
0000000000350714	stp	x26, x25, [sp, #0xc0]
0000000000350718	stp	x24, x23, [sp, #0xd0]
000000000035071c	stp	x22, x21, [sp, #0xe0]
0000000000350720	stp	x20, x19, [sp, #0xf0]
0000000000350724	stp	x29, x30, [sp, #0x100]
0000000000350728	add	x29, sp, #0x100
000000000035072c	mov	x19, x0
0000000000350730	ldr	x20, [x0, #0x238]
0000000000350734	bl	__Z6ccGlobv
0000000000350738	add	x2, x0, #0x118
000000000035073c	mov	x0, x19
0000000000350740	mov	x1, x20
0000000000350744	mov	w3, #0x1
0000000000350748	bl	__ZN13ccScreen_Impl26NumTimesElementTypePresentERK10ccMoleculeRK5ccSetb
000000000035074c	cmp	w0, #0x1
0000000000350750	b.lt	0x350768
0000000000350754	adrp	x2, 1494 ; 0x926000
0000000000350758	add	x2, x2, #0xa9 ; literal pool for: "ELM_TYP: Alkali"
000000000035075c	mov	x0, x19
0000000000350760	mov	w1, #0x2a
0000000000350764	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350768	ldrh	w8, [x19, #0x5c]
000000000035076c	cmp	w8, #0x4f
0000000000350770	b.ne	0x3507e0
0000000000350774	ldr	x20, [x19, #0x238]
0000000000350778	bl	__Z6ccGlobv
000000000035077c	add	x21, x0, #0xc0
0000000000350780	add	x8, sp, #0x8
0000000000350784	mov	w0, #0xe0
0000000000350788	bl	__Z9ccMakeSeti
000000000035078c	add	x8, sp, #0x60
0000000000350790	add	x1, sp, #0x8
0000000000350794	mov	x0, x21
0000000000350798	bl	__ZNK5ccSetorERKS_
000000000035079c	add	x2, sp, #0x60
00000000003507a0	mov	x0, x19
00000000003507a4	mov	x1, x20
00000000003507a8	mov	w3, #0x1
00000000003507ac	bl	__ZN13ccScreen_Impl26NumTimesElementTypePresentERK10ccMoleculeRK5ccSetb
00000000003507b0	mov	x20, x0
00000000003507b4	add	x0, sp, #0x60
00000000003507b8	bl	__ZN5ccSetD1Ev
00000000003507bc	add	x0, sp, #0x8
00000000003507c0	bl	__ZN5ccSetD1Ev
00000000003507c4	cmp	w20, #0x1
00000000003507c8	b.lt	0x3507e0
00000000003507cc	adrp	x2, 1494 ; 0x926000
00000000003507d0	add	x2, x2, #0xb9 ; literal pool for: "ELM: Metal"
00000000003507d4	mov	x0, x19
00000000003507d8	mov	w1, #0x3e
00000000003507dc	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
00000000003507e0	ldr	x1, [x19, #0x238]
00000000003507e4	mov	x0, x19
00000000003507e8	bl	__ZN13ccScreen_Impl23Make_HalideCount_ScreenERK20ccMoleculeOrReaction
00000000003507ec	ldrh	w8, [x19, #0x5c]
00000000003507f0	ldr	x20, [x19, #0x238]
00000000003507f4	cmp	w8, #0x4f
00000000003507f8	b.ne	0x3509d0
00000000003507fc	ldr	x8, [x20]
0000000000350800	ldr	x8, [x8, #0x138]
0000000000350804	mov	x0, x20
0000000000350808	blr	x8
000000000035080c	cmp	w0, #0x1
0000000000350810	b.lt	0x350958
0000000000350814	add	w24, w0, #0x1
0000000000350818	add	x25, sp, #0x8
000000000035081c	adrp	x20, 1494 ; 0x926000
0000000000350820	add	x20, x20, #0xc4 ; literal pool for: "ELM: Rare "
0000000000350824	sub	w1, w24, #0x2
0000000000350828	ldr	x0, [x19, #0x238]
000000000035082c	ldr	x8, [x0]
0000000000350830	ldr	x8, [x8, #0x1a8]
0000000000350834	blr	x8
0000000000350838	mov	x23, x0
000000000035083c	ldp	w1, w21, [x0, #0x14]
0000000000350840	ldr	x0, [x19, #0x238]
0000000000350844	ldr	x8, [x0]
0000000000350848	ldr	x8, [x8, #0x198]
000000000035084c	blr	x8
0000000000350850	ldr	w22, [x0, #0x14]
0000000000350854	ldr	x0, [x19, #0x238]
0000000000350858	ldr	x8, [x0]
000000000035085c	ldr	x8, [x8, #0x198]
0000000000350860	mov	x1, x21
0000000000350864	blr	x8
0000000000350868	ldr	w21, [x0, #0x14]
000000000035086c	ldr	w23, [x23, #0x1c]
0000000000350870	mov	x0, x22
0000000000350874	mov	x1, x21
0000000000350878	bl	__Z17IsElementPairRareii10ccBondCode
000000000035087c	cbz	w0, 0x35094c
0000000000350880	bl	__Z11csGetPTablev
0000000000350884	mov	x1, x22
0000000000350888	bl	__ZNK2cs15csPeriodicTable9GetSymbolEi
000000000035088c	mov	x22, x0
0000000000350890	mov	x0, x23
0000000000350894	mov	w1, #0x0
0000000000350898	bl	__Z14ccBondTypeChar10ccBondCodeb
000000000035089c	mov	x1, x0
00000000003508a0	add	x8, sp, #0x8
00000000003508a4	mov	x0, x22
00000000003508a8	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_S6_
00000000003508ac	bl	__Z11csGetPTablev
00000000003508b0	mov	x1, x21
00000000003508b4	bl	__ZNK2cs15csPeriodicTable9GetSymbolEi
00000000003508b8	ldrb	w8, [x0, #0x17]
00000000003508bc	sxtb	w9, w8
00000000003508c0	ldp	x10, x11, [x0]
00000000003508c4	cmp	w9, #0x0
00000000003508c8	csel	x1, x10, x0, lt
00000000003508cc	csel	x2, x11, x8, lt
00000000003508d0	add	x0, sp, #0x8
00000000003508d4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003508d8	ldr	q0, [x0]
00000000003508dc	ldr	x8, [x0, #0x10]
00000000003508e0	str	x8, [sp, #0x70]
00000000003508e4	str	q0, [sp, #0x60]
00000000003508e8	stp	xzr, xzr, [x0, #0x8]
00000000003508ec	str	xzr, [x0]
00000000003508f0	ldrsb	w8, [sp, #0x1f]
00000000003508f4	tbz	w8, #0x1f, 0x350900
00000000003508f8	ldr	x0, [sp, #0x8]
00000000003508fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000350900	add	x8, sp, #0x8
0000000000350904	add	x1, sp, #0x60
0000000000350908	mov	x0, x20
000000000035090c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000350910	ldrsb	w8, [sp, #0x1f]
0000000000350914	ldr	x9, [sp, #0x8]
0000000000350918	cmp	w8, #0x0
000000000035091c	csel	x2, x9, x25, lt
0000000000350920	mov	x0, x19
0000000000350924	mov	w1, #0x3f
0000000000350928	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000035092c	ldrsb	w8, [sp, #0x1f]
0000000000350930	tbz	w8, #0x1f, 0x35093c
0000000000350934	ldr	x0, [sp, #0x8]
0000000000350938	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035093c	ldrsb	w8, [sp, #0x77]
0000000000350940	tbz	w8, #0x1f, 0x35094c
0000000000350944	ldr	x0, [sp, #0x60]
0000000000350948	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035094c	sub	w24, w24, #0x1
0000000000350950	cmp	w24, #0x1
0000000000350954	b.hi	0x350824
0000000000350958	ldr	x0, [x19, #0x238]
000000000035095c	bl	__ZNK10ccMolecule5GetPDEv
0000000000350960	mov	x23, x0
0000000000350964	ldr	x0, [x19, #0x238]
0000000000350968	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000035096c	mov	x20, x0
0000000000350970	add	x21, x23, #0x810
0000000000350974	mov	x0, x21
0000000000350978	mov	w1, #-0x1
000000000035097c	bl	__ZNK5ccSet7NextMemEi
0000000000350980	cmn	w0, #0x1
0000000000350984	b.eq	0x350aac
0000000000350988	mov	x22, x0
000000000035098c	add	x23, x23, #0x550
0000000000350990	ldr	x8, [x20, #0x60]
0000000000350994	ldrb	w8, [x8, w22, sxtw]
0000000000350998	and	w9, w8, #0xf
000000000035099c	cmn	w9, w8, lsr #4
00000000003509a0	b.ne	0x350a98
00000000003509a4	mov	x0, x23
00000000003509a8	mov	x1, x22
00000000003509ac	bl	__ZNK5ccSet5IsMemEi
00000000003509b0	cbnz	w0, 0x350a98
00000000003509b4	mov	x0, x21
00000000003509b8	mov	x1, x22
00000000003509bc	bl	__ZNK5ccSet7NextMemEi
00000000003509c0	mov	x22, x0
00000000003509c4	cmn	w0, #0x1
00000000003509c8	b.ne	0x350990
00000000003509cc	b	0x350aac
00000000003509d0	bl	__Z6ccGlobv
00000000003509d4	add	x2, x0, #0x220
00000000003509d8	mov	x0, x19
00000000003509dc	mov	x1, x20
00000000003509e0	mov	w3, #0x1
00000000003509e4	bl	__ZN13ccScreen_Impl26NumTimesElementTypePresentERK10ccMoleculeRK5ccSetb
00000000003509e8	cbz	w0, 0x350a00
00000000003509ec	adrp	x2, 1494 ; 0x926000
00000000003509f0	add	x2, x2, #0xdb ; literal pool for: "ELM_TYP: Unusual"
00000000003509f4	mov	x0, x19
00000000003509f8	mov	w1, #0x2e
00000000003509fc	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350a00	bl	__Z6ccGlobv
0000000000350a04	add	x1, x0, #0x10
0000000000350a08	add	x0, sp, #0x60
0000000000350a0c	bl	__ZN5ccSetC1ERKS_
0000000000350a10	bl	__Z6ccGlobv
0000000000350a14	mov	x20, x0
0000000000350a18	bl	__Z6ccGlobv
0000000000350a1c	add	x9, x20, #0x118
0000000000350a20	add	x1, x0, #0x68
0000000000350a24	add	x8, sp, #0x8
0000000000350a28	mov	x0, x9
0000000000350a2c	bl	__ZNK5ccSetplERKS_
0000000000350a30	add	x0, sp, #0x60
0000000000350a34	add	x1, sp, #0x8
0000000000350a38	bl	__ZN5ccSetmIERKS_
0000000000350a3c	add	x0, sp, #0x8
0000000000350a40	bl	__ZN5ccSetD1Ev
0000000000350a44	ldrh	w8, [x19, #0x5c]
0000000000350a48	cmp	w8, #0x10
0000000000350a4c	b.lo	0x350a60
0000000000350a50	add	x0, sp, #0x60
0000000000350a54	mov	w1, #0x1
0000000000350a58	mov	w2, #0x0
0000000000350a5c	bl	__ZN5ccSet6SetMemEib
0000000000350a60	ldr	x1, [x19, #0x238]
0000000000350a64	add	x2, sp, #0x60
0000000000350a68	mov	x0, x19
0000000000350a6c	mov	w3, #0x1
0000000000350a70	bl	__ZN13ccScreen_Impl26NumTimesElementTypePresentERK10ccMoleculeRK5ccSetb
0000000000350a74	cbz	w0, 0x350a8c
0000000000350a78	adrp	x2, 1494 ; 0x926000
0000000000350a7c	add	x2, x2, #0xec ; literal pool for: "ELM_TYP: Other Common"
0000000000350a80	mov	x0, x19
0000000000350a84	mov	w1, #0x2f
0000000000350a88	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350a8c	add	x0, sp, #0x60
0000000000350a90	bl	__ZN5ccSetD1Ev
0000000000350a94	b	0x350aac
0000000000350a98	adrp	x2, 1494 ; 0x926000
0000000000350a9c	add	x2, x2, #0xcf ; literal pool for: "ELM: Proton"
0000000000350aa0	mov	x0, x19
0000000000350aa4	mov	w1, #0x3d
0000000000350aa8	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350aac	ldp	x29, x30, [sp, #0x100]
0000000000350ab0	ldp	x20, x19, [sp, #0xf0]
0000000000350ab4	ldp	x22, x21, [sp, #0xe0]
0000000000350ab8	ldp	x24, x23, [sp, #0xd0]
0000000000350abc	ldp	x26, x25, [sp, #0xc0]
0000000000350ac0	add	sp, sp, #0x110
0000000000350ac4	ret
0000000000350ac8	mov	x19, x0
0000000000350acc	add	x0, sp, #0x8
0000000000350ad0	bl	__ZN5ccSetD1Ev
0000000000350ad4	b	0x350afc
0000000000350ad8	mov	x19, x0
0000000000350adc	add	x0, sp, #0x60
0000000000350ae0	bl	__ZN5ccSetD1Ev
0000000000350ae4	b	0x350aec
0000000000350ae8	mov	x19, x0
0000000000350aec	add	x0, sp, #0x8
0000000000350af0	b	0x350b00
0000000000350af4	b	0x350af8
; ... (truncated 22 instructions)
```

### `ccScreen_MoleculeImpl::Make3dDistanceScreen_X(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, int)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl22Make3dDistanceScreen_XERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_i`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：251 行

```asm
000000000011eac4	sub	sp, sp, #0x170
000000000011eac8	stp	x26, x25, [sp, #0x120]
000000000011eacc	stp	x24, x23, [sp, #0x130]
000000000011ead0	stp	x22, x21, [sp, #0x140]
000000000011ead4	stp	x20, x19, [sp, #0x150]
000000000011ead8	stp	x29, x30, [sp, #0x160]
000000000011eadc	add	x29, sp, #0x160
000000000011eae0	mov	x24, x3
000000000011eae4	mov	x19, x0
000000000011eae8	adrp	x8, 2182 ; 0x9a4000
000000000011eaec	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000011eaf0	ldr	x8, [x8]
000000000011eaf4	stur	x8, [x29, #-0x48]
000000000011eaf8	ldrh	w8, [x1, #0x4]
000000000011eafc	ldrh	w9, [x2, #0x4]
000000000011eb00	cmp	w8, w9
000000000011eb04	csel	x23, x2, x1, hi
000000000011eb08	csel	x22, x1, x2, hi
000000000011eb0c	add	x0, x23, #0x4
000000000011eb10	ldrh	w3, [x22, #0x4]
000000000011eb14	mov	w1, #0x2
000000000011eb18	mov	w2, #0x0
000000000011eb1c	bl	__Z16ccHash32_JenkinsPKviij
000000000011eb20	mov	x3, x0
000000000011eb24	eor	w20, w0, w24
000000000011eb28	sturb	w24, [x29, #-0x59]
000000000011eb2c	ldr	w2, [x19, #0x90]
000000000011eb30	sub	x0, x29, #0x59
000000000011eb34	mov	w1, #0x1
000000000011eb38	bl	__Z16ccHash32_JenkinsPKviij
000000000011eb3c	mov	x21, x0
000000000011eb40	ldrb	w8, [x19, #0xb9]
000000000011eb44	cbz	w8, 0x11ed80
000000000011eb48	stp	xzr, xzr, [x29, #-0x78]
000000000011eb4c	stur	xzr, [x29, #-0x68]
000000000011eb50	scvtf	d0, w24
000000000011eb54	ldr	d1, [x19, #0xa0]
000000000011eb58	fmul	d0, d1, d0
000000000011eb5c	stur	d0, [x29, #-0x80]
000000000011eb60	adrp	x1, 2044 ; 0x91a000
000000000011eb64	add	x1, x1, #0x369 ; literal pool for: "%3.1lf"
000000000011eb68	add	x8, sp, #0x48
000000000011eb6c	sub	x0, x29, #0x80
000000000011eb70	bl	__ZN2cs8NumToStrERKdPKc
000000000011eb74	adrp	x2, 2044 ; 0x91a000
000000000011eb78	add	x2, x2, #0x362 ; literal pool for: " Dist "
000000000011eb7c	add	x0, sp, #0x48
000000000011eb80	mov	x1, #0x0
000000000011eb84	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000011eb88	ldr	q0, [x0]
000000000011eb8c	ldr	x8, [x0, #0x10]
000000000011eb90	str	x8, [sp, #0x70]
000000000011eb94	str	q0, [sp, #0x60]
000000000011eb98	stp	xzr, xzr, [x0, #0x8]
000000000011eb9c	str	xzr, [x0]
000000000011eba0	adrp	x1, 2044 ; 0x91a000
000000000011eba4	add	x1, x1, #0x370 ; literal pool for: "/bin %2d  "
000000000011eba8	add	x25, sp, #0x30
000000000011ebac	add	x8, sp, #0x30
000000000011ebb0	mov	x0, x24
000000000011ebb4	bl	__ZN2cs8NumToStrEiPKc
000000000011ebb8	ldrb	w8, [sp, #0x47]
000000000011ebbc	sxtb	w9, w8
000000000011ebc0	ldp	x10, x11, [sp, #0x30]
000000000011ebc4	cmp	w9, #0x0
000000000011ebc8	csel	x1, x10, x25, lt
000000000011ebcc	csel	x2, x11, x8, lt
000000000011ebd0	add	x0, sp, #0x60
000000000011ebd4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000011ebd8	ldr	q0, [x0]
000000000011ebdc	ldr	x8, [x0, #0x10]
000000000011ebe0	str	x8, [sp, #0x90]
000000000011ebe4	str	q0, [sp, #0x80]
000000000011ebe8	stp	xzr, xzr, [x0, #0x8]
000000000011ebec	str	xzr, [x0]
000000000011ebf0	add	x24, sp, #0x18
000000000011ebf4	add	x8, sp, #0x18
000000000011ebf8	mov	x0, x23
000000000011ebfc	bl	__ZL14AtomPairStringRKNSt3__14pairIitEE
000000000011ec00	ldrb	w8, [sp, #0x2f]
000000000011ec04	sxtb	w9, w8
000000000011ec08	ldp	x10, x11, [sp, #0x18]
000000000011ec0c	cmp	w9, #0x0
000000000011ec10	csel	x1, x10, x24, lt
000000000011ec14	csel	x2, x11, x8, lt
000000000011ec18	add	x0, sp, #0x80
000000000011ec1c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000011ec20	ldr	q0, [x0]
000000000011ec24	ldr	x8, [x0, #0x10]
000000000011ec28	str	x8, [sp, #0xb0]
000000000011ec2c	str	q0, [sp, #0xa0]
000000000011ec30	stp	xzr, xzr, [x0, #0x8]
000000000011ec34	str	xzr, [x0]
000000000011ec38	adrp	x1, 2044 ; 0x91a000
000000000011ec3c	add	x1, x1, #0x37b ; literal pool for: ".."
000000000011ec40	add	x0, sp, #0xa0
000000000011ec44	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000011ec48	ldr	q0, [x0]
000000000011ec4c	ldr	x8, [x0, #0x10]
000000000011ec50	stur	x8, [x29, #-0x90]
000000000011ec54	stur	q0, [x29, #-0xa0]
000000000011ec58	stp	xzr, xzr, [x0, #0x8]
000000000011ec5c	str	xzr, [x0]
000000000011ec60	mov	x23, sp
000000000011ec64	mov	x8, sp
000000000011ec68	mov	x0, x22
000000000011ec6c	bl	__ZL14AtomPairStringRKNSt3__14pairIitEE
000000000011ec70	ldrb	w8, [sp, #0x17]
000000000011ec74	sxtb	w9, w8
000000000011ec78	ldp	x10, x11, [sp]
000000000011ec7c	cmp	w9, #0x0
000000000011ec80	csel	x1, x10, x23, lt
000000000011ec84	csel	x2, x11, x8, lt
000000000011ec88	sub	x0, x29, #0xa0
000000000011ec8c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000011ec90	sub	x22, x29, #0x78
000000000011ec94	ldp	x23, x8, [x0]
000000000011ec98	stur	x8, [x29, #-0x58]
000000000011ec9c	ldur	x8, [x0, #0xf]
000000000011eca0	stur	x8, [x22, #0x27]
000000000011eca4	ldrb	w24, [x0, #0x17]
000000000011eca8	stp	xzr, xzr, [x0, #0x8]
000000000011ecac	str	xzr, [x0]
000000000011ecb0	ldursb	w8, [x29, #-0x61]
000000000011ecb4	tbz	w8, #0x1f, 0x11ecc0
000000000011ecb8	ldur	x0, [x29, #-0x78]
000000000011ecbc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ecc0	ldur	x8, [x29, #-0x58]
000000000011ecc4	stp	x23, x8, [x29, #-0x78]
000000000011ecc8	ldur	x8, [x22, #0x27]
000000000011eccc	stur	x8, [x22, #0xf]
000000000011ecd0	sturb	w24, [x29, #-0x61]
000000000011ecd4	ldrsb	w8, [sp, #0x17]
000000000011ecd8	tbz	w8, #0x1f, 0x11ece4
000000000011ecdc	ldr	x0, [sp]
000000000011ece0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ece4	ldursb	w8, [x29, #-0x89]
000000000011ece8	tbz	w8, #0x1f, 0x11ecf4
000000000011ecec	ldur	x0, [x29, #-0xa0]
000000000011ecf0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ecf4	ldrsb	w8, [sp, #0xb7]
000000000011ecf8	tbz	w8, #0x1f, 0x11ed04
000000000011ecfc	ldr	x0, [sp, #0xa0]
000000000011ed00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ed04	ldrsb	w8, [sp, #0x2f]
000000000011ed08	tbz	w8, #0x1f, 0x11ed14
000000000011ed0c	ldr	x0, [sp, #0x18]
000000000011ed10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ed14	ldrsb	w8, [sp, #0x97]
000000000011ed18	tbz	w8, #0x1f, 0x11ed24
000000000011ed1c	ldr	x0, [sp, #0x80]
000000000011ed20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ed24	ldrsb	w8, [sp, #0x47]
000000000011ed28	tbz	w8, #0x1f, 0x11ed34
000000000011ed2c	ldr	x0, [sp, #0x30]
000000000011ed30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ed34	ldrsb	w8, [sp, #0x77]
000000000011ed38	tbz	w8, #0x1f, 0x11ed44
000000000011ed3c	ldr	x0, [sp, #0x60]
000000000011ed40	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ed44	ldrsb	w8, [sp, #0x5f]
000000000011ed48	tbz	w8, #0x1f, 0x11ed54
000000000011ed4c	ldr	x0, [sp, #0x48]
000000000011ed50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ed54	sub	x4, x29, #0x78
000000000011ed58	mov	x0, x19
000000000011ed5c	mov	w1, #0x7
000000000011ed60	mov	x2, x20
000000000011ed64	mov	x3, x21
000000000011ed68	bl	__ZN21ccScreen_MoleculeImpl12Imprint3dKeyEN10ScreenStat10StampTypesEjiPKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000011ed6c	ldursb	w8, [x29, #-0x61]
000000000011ed70	tbz	w8, #0x1f, 0x11ed98
000000000011ed74	ldur	x0, [x29, #-0x78]
000000000011ed78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ed7c	b	0x11ed98
000000000011ed80	mov	x0, x19
000000000011ed84	mov	w1, #0x7
000000000011ed88	mov	x2, x20
000000000011ed8c	mov	x3, x21
000000000011ed90	mov	x4, #0x0
000000000011ed94	bl	__ZN21ccScreen_MoleculeImpl12Imprint3dKeyEN10ScreenStat10StampTypesEjiPKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000011ed98	ldur	x8, [x29, #-0x48]
000000000011ed9c	adrp	x9, 2182 ; 0x9a4000
000000000011eda0	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000011eda4	ldr	x9, [x9]
000000000011eda8	cmp	x9, x8
000000000011edac	b.ne	0x11edcc
000000000011edb0	ldp	x29, x30, [sp, #0x160]
000000000011edb4	ldp	x20, x19, [sp, #0x150]
000000000011edb8	ldp	x22, x21, [sp, #0x140]
000000000011edbc	ldp	x24, x23, [sp, #0x130]
000000000011edc0	ldp	x26, x25, [sp, #0x120]
000000000011edc4	add	sp, sp, #0x170
000000000011edc8	ret
000000000011edcc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000011edd0	b	0x11ee94
000000000011edd4	mov	x19, x0
000000000011edd8	ldrsb	w8, [sp, #0x17]
000000000011eddc	tbz	w8, #0x1f, 0x11edf0
000000000011ede0	ldr	x0, [sp]
000000000011ede4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ede8	b	0x11edf0
000000000011edec	mov	x19, x0
000000000011edf0	ldursb	w8, [x29, #-0x89]
000000000011edf4	tbz	w8, #0x1f, 0x11ee08
000000000011edf8	ldur	x0, [x29, #-0xa0]
000000000011edfc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ee00	b	0x11ee08
000000000011ee04	mov	x19, x0
000000000011ee08	ldrsb	w8, [sp, #0xb7]
000000000011ee0c	tbz	w8, #0x1f, 0x11ee20
000000000011ee10	ldr	x0, [sp, #0xa0]
000000000011ee14	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ee18	b	0x11ee20
000000000011ee1c	mov	x19, x0
000000000011ee20	ldrsb	w8, [sp, #0x2f]
000000000011ee24	tbz	w8, #0x1f, 0x11ee38
000000000011ee28	ldr	x0, [sp, #0x18]
000000000011ee2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ee30	b	0x11ee38
000000000011ee34	mov	x19, x0
000000000011ee38	ldrsb	w8, [sp, #0x97]
000000000011ee3c	tbz	w8, #0x1f, 0x11ee50
000000000011ee40	ldr	x0, [sp, #0x80]
000000000011ee44	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ee48	b	0x11ee50
000000000011ee4c	mov	x19, x0
000000000011ee50	ldrsb	w8, [sp, #0x47]
000000000011ee54	tbz	w8, #0x1f, 0x11ee68
000000000011ee58	ldr	x0, [sp, #0x30]
000000000011ee5c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ee60	b	0x11ee68
000000000011ee64	mov	x19, x0
000000000011ee68	ldrsb	w8, [sp, #0x77]
000000000011ee6c	tbz	w8, #0x1f, 0x11ee80
000000000011ee70	ldr	x0, [sp, #0x60]
000000000011ee74	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ee78	b	0x11ee80
000000000011ee7c	mov	x19, x0
000000000011ee80	ldrsb	w8, [sp, #0x5f]
000000000011ee84	tbz	w8, #0x1f, 0x11ee98
000000000011ee88	ldr	x0, [sp, #0x48]
000000000011ee8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011ee90	b	0x11ee98
000000000011ee94	mov	x19, x0
000000000011ee98	ldursb	w8, [x29, #-0x61]
000000000011ee9c	tbz	w8, #0x1f, 0x11eea8
000000000011eea0	ldur	x0, [x29, #-0x78]
000000000011eea4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011eea8	mov	x0, x19
; ... (truncated 1 instructions)
```

### `ccScreen_MoleculeImpl::Make3dAngleScreen_Range(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, double const&, double const&)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl23Make3dAngleScreen_RangeERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_S6_RKdS8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：232 行

```asm
000000000011e310	sub	sp, sp, #0x1c0
000000000011e314	stp	d9, d8, [sp, #0x150]
000000000011e318	stp	x28, x27, [sp, #0x160]
000000000011e31c	stp	x26, x25, [sp, #0x170]
000000000011e320	stp	x24, x23, [sp, #0x180]
000000000011e324	stp	x22, x21, [sp, #0x190]
000000000011e328	stp	x20, x19, [sp, #0x1a0]
000000000011e32c	stp	x29, x30, [sp, #0x1b0]
000000000011e330	add	x29, sp, #0x1b0
000000000011e334	ldrh	w8, [x1, #0x4]
000000000011e338	ldrh	w9, [x2, #0x4]
000000000011e33c	ldrh	w10, [x3, #0x4]
000000000011e340	cmp	w8, #0x0
000000000011e344	ccmp	w9, #0x0, #0x4, ne
000000000011e348	ccmp	w10, #0x0, #0x4, ne
000000000011e34c	b.eq	0x11e640
000000000011e350	mov	x23, x5
000000000011e354	mov	x24, x4
000000000011e358	mov	x19, x3
000000000011e35c	mov	x20, x2
000000000011e360	mov	x21, x1
000000000011e364	mov	x22, x0
000000000011e368	bl	__ZN21ccScreen_MoleculeImpl15StartNew3dFacetEv
000000000011e36c	ldrb	w8, [x22, #0xb9]
000000000011e370	cbz	w8, 0x11e5d4
000000000011e374	add	x0, sp, #0x18
000000000011e378	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000011e37c	adrp	x1, 2044 ; 0x91a000
000000000011e380	add	x1, x1, #0x37e ; literal pool for: "Facet "
000000000011e384	add	x0, sp, #0x18
000000000011e388	mov	w2, #0x6
000000000011e38c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e390	ldp	x9, x8, [x22, #0x18]
000000000011e394	sub	x8, x8, x9
000000000011e398	asr	x8, x8, #3
000000000011e39c	mov	x9, #0x8ba3
000000000011e3a0	movk	x9, #0xba2e, lsl #16
000000000011e3a4	movk	x9, #0xa2e8, lsl #32
000000000011e3a8	movk	x9, #0x2e8b, lsl #48
000000000011e3ac	mov	x10, #-0x1
000000000011e3b0	madd	x1, x8, x9, x10
000000000011e3b4	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000011e3b8	adrp	x1, 2044 ; 0x91a000
000000000011e3bc	add	x1, x1, #0x3aa ; literal pool for: ": Angle "
000000000011e3c0	mov	w2, #0x8
000000000011e3c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e3c8	ldr	d0, [x24]
000000000011e3cc	adrp	x8, 2107 ; 0x959000
000000000011e3d0	ldr	d8, [x8, #0x478]
000000000011e3d4	fmul	d0, d0, d8
000000000011e3d8	fcmp	d0, #0.0
000000000011e3dc	fmov	d1, #-0.50000000
000000000011e3e0	fmov	d2, #0.50000000
000000000011e3e4	fcsel	d1, d2, d1, gt
000000000011e3e8	fadd	d0, d0, d1
000000000011e3ec	fcvtzs	w1, d0
000000000011e3f0	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000011e3f4	adrp	x1, 2042 ; 0x918000
000000000011e3f8	add	x1, x1, #0xe77 ; literal pool for: "-"
000000000011e3fc	mov	w2, #0x1
000000000011e400	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e404	ldr	d0, [x23]
000000000011e408	fmul	d0, d0, d8
000000000011e40c	fcmp	d0, #0.0
000000000011e410	fmov	d1, #-0.50000000
000000000011e414	fmov	d2, #0.50000000
000000000011e418	fcsel	d1, d2, d1, gt
000000000011e41c	fadd	d0, d0, d1
000000000011e420	fcvtzs	w1, d0
000000000011e424	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000011e428	adrp	x1, 2044 ; 0x91a000
000000000011e42c	add	x1, x1, #0x391 ; literal pool for: " for atoms "
000000000011e430	mov	w2, #0xb
000000000011e434	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e438	ldr	w1, [x21]
000000000011e43c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000011e440	adrp	x1, 2044 ; 0x91a000
000000000011e444	add	x1, x1, #0x3a7 ; literal pool for: "->"
000000000011e448	mov	w2, #0x2
000000000011e44c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e450	ldr	w1, [x20]
000000000011e454	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000011e458	adrp	x1, 2044 ; 0x91a000
000000000011e45c	add	x1, x1, #0x3a7 ; literal pool for: "->"
000000000011e460	mov	w2, #0x2
000000000011e464	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e468	ldr	w1, [x19]
000000000011e46c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000011e470	ldr	x28, [x22, #0x178]
000000000011e474	add	x8, sp, #0x18
000000000011e478	add	x25, x8, #0x8
000000000011e47c	mov	x8, sp
000000000011e480	mov	x0, x25
000000000011e484	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000011e488	ldp	x10, x9, [x28, #0x1d8]
000000000011e48c	cmp	x10, x9
000000000011e490	b.hs	0x11e4b0
000000000011e494	ldr	q0, [sp]
000000000011e498	ldr	x8, [sp, #0x10]
000000000011e49c	str	x8, [x10, #0x10]
000000000011e4a0	str	q0, [x10]
000000000011e4a4	add	x8, x10, #0x18
000000000011e4a8	str	x8, [x28, #0x1d8]
000000000011e4ac	b	0x11e578
000000000011e4b0	add	x26, x28, #0x1d0
000000000011e4b4	mov	x8, #-0x5555555555555556
000000000011e4b8	movk	x8, #0xaaa, lsl #48
000000000011e4bc	ldr	x11, [x26]
000000000011e4c0	sub	x10, x10, x11
000000000011e4c4	asr	x10, x10, #3
000000000011e4c8	mov	x12, #-0x5555555555555556
000000000011e4cc	movk	x12, #0xaaab
000000000011e4d0	mul	x27, x10, x12
000000000011e4d4	add	x10, x27, #0x1
000000000011e4d8	cmp	x10, x8
000000000011e4dc	b.hi	0x11e664
000000000011e4e0	add	x0, x28, #0x1e0
000000000011e4e4	sub	x9, x9, x11
000000000011e4e8	asr	x9, x9, #3
000000000011e4ec	mul	x9, x9, x12
000000000011e4f0	lsl	x11, x9, #1
000000000011e4f4	cmp	x11, x10
000000000011e4f8	csel	x10, x11, x10, hi
000000000011e4fc	mov	x11, #0x5555555555555555
000000000011e500	movk	x11, #0x555, lsl #48
000000000011e504	cmp	x9, x11
000000000011e508	csel	x1, x10, x8, lo
000000000011e50c	stur	x0, [x29, #-0x70]
000000000011e510	cbz	x1, 0x11e51c
000000000011e514	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000011e518	b	0x11e520
000000000011e51c	mov	x0, #0x0
000000000011e520	mov	w8, #0x18
000000000011e524	madd	x9, x27, x8, x0
000000000011e528	stp	x0, x9, [x29, #-0x90]
000000000011e52c	madd	x8, x1, x8, x0
000000000011e530	stur	x8, [x29, #-0x78]
000000000011e534	ldr	q0, [sp]
000000000011e538	ldr	x8, [sp, #0x10]
000000000011e53c	str	x8, [x9, #0x10]
000000000011e540	str	q0, [x9]
000000000011e544	stp	xzr, xzr, [sp, #0x8]
000000000011e548	str	xzr, [sp]
000000000011e54c	add	x8, x9, #0x18
000000000011e550	stur	x8, [x29, #-0x80]
000000000011e554	sub	x1, x29, #0x90
000000000011e558	mov	x0, x26
000000000011e55c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000011e560	sub	x0, x29, #0x90
000000000011e564	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000011e568	ldrsb	w8, [sp, #0x17]
000000000011e56c	tbz	w8, #0x1f, 0x11e578
000000000011e570	ldr	x0, [sp]
000000000011e574	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011e578	adrp	x26, 2234 ; 0x9d8000
000000000011e57c	add	x26, x26, #0x6c8
000000000011e580	ldr	x8, [x26]
000000000011e584	str	x8, [sp, #0x18]
000000000011e588	ldr	x9, [x26, #0x18]
000000000011e58c	ldur	x8, [x8, #-0x18]
000000000011e590	add	x27, sp, #0x18
000000000011e594	str	x9, [x27, x8]
000000000011e598	adrp	x8, 2234 ; 0x9d8000
000000000011e59c	add	x8, x8, #0x750
000000000011e5a0	add	x8, x8, #0x10
000000000011e5a4	str	x8, [sp, #0x20]
000000000011e5a8	ldrsb	w8, [sp, #0x77]
000000000011e5ac	tbz	w8, #0x1f, 0x11e5b8
000000000011e5b0	ldr	x0, [sp, #0x60]
000000000011e5b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011e5b8	mov	x0, x25
000000000011e5bc	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000011e5c0	add	x1, x26, #0x8
000000000011e5c4	add	x0, sp, #0x18
000000000011e5c8	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000011e5cc	add	x0, x27, #0x70
000000000011e5d0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000011e5d4	ldr	d0, [x24]
000000000011e5d8	ldr	d1, [x22, #0x98]
000000000011e5dc	fdiv	d0, d0, d1
000000000011e5e0	fcmp	d0, #0.0
000000000011e5e4	fmov	d2, #-0.50000000
000000000011e5e8	fmov	d3, #0.50000000
000000000011e5ec	fcsel	d4, d3, d2, gt
000000000011e5f0	fadd	d0, d0, d4
000000000011e5f4	fcvtzs	w24, d0
000000000011e5f8	ldr	d0, [x23]
000000000011e5fc	fdiv	d0, d0, d1
000000000011e600	fcmp	d0, #0.0
000000000011e604	fcsel	d1, d3, d2, gt
000000000011e608	fadd	d0, d0, d1
000000000011e60c	fcvtzs	w8, d0
000000000011e610	cmp	w24, w8
000000000011e614	b.gt	0x11e640
000000000011e618	add	w23, w8, #0x1
000000000011e61c	mov	x0, x22
000000000011e620	mov	x1, x21
000000000011e624	mov	x2, x20
000000000011e628	mov	x3, x19
000000000011e62c	mov	x4, x24
000000000011e630	bl	__ZN21ccScreen_MoleculeImpl19Make3dAngleScreen_XERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_S6_i
000000000011e634	add	w24, w24, #0x1
000000000011e638	cmp	w23, w24
000000000011e63c	b.ne	0x11e61c
000000000011e640	ldp	x29, x30, [sp, #0x1b0]
000000000011e644	ldp	x20, x19, [sp, #0x1a0]
000000000011e648	ldp	x22, x21, [sp, #0x190]
000000000011e64c	ldp	x24, x23, [sp, #0x180]
000000000011e650	ldp	x26, x25, [sp, #0x170]
000000000011e654	ldp	x28, x27, [sp, #0x160]
000000000011e658	ldp	d9, d8, [sp, #0x150]
000000000011e65c	add	sp, sp, #0x1c0
000000000011e660	ret
000000000011e664	mov	x0, x26
000000000011e668	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
000000000011e66c	brk	#0x1
000000000011e670	mov	x19, x0
000000000011e674	sub	x0, x29, #0x90
000000000011e678	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000011e67c	b	0x11e684
000000000011e680	mov	x19, x0
000000000011e684	ldrsb	w8, [sp, #0x17]
000000000011e688	tbz	w8, #0x1f, 0x11e6a0
000000000011e68c	ldr	x0, [sp]
000000000011e690	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011e694	b	0x11e6a0
000000000011e698	b	0x11e69c
000000000011e69c	mov	x19, x0
000000000011e6a0	add	x0, sp, #0x18
000000000011e6a4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000011e6a8	mov	x0, x19
000000000011e6ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::ccScreen_MoleculeImpl(ccMolecule const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*, csTimeout*, int)`

- **符号原名**：`__ZN21ccScreen_MoleculeImplC2ERK10ccMoleculeN8ccScreen9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS3_11ScreenFlagsEP10ScreenStatP9csTimeouti`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：217 行

```asm
000000000034d0c8	sub	sp, sp, #0x60
000000000034d0cc	stp	x24, x23, [sp, #0x20]
000000000034d0d0	stp	x22, x21, [sp, #0x30]
000000000034d0d4	stp	x20, x19, [sp, #0x40]
000000000034d0d8	stp	x29, x30, [sp, #0x50]
000000000034d0dc	add	x29, sp, #0x50
000000000034d0e0	mov	x22, x7
000000000034d0e4	mov	x23, x1
000000000034d0e8	mov	x19, x0
000000000034d0ec	ldr	w20, [x29, #0x10]
000000000034d0f0	bl	__ZN13ccScreen_ImplC2ERK20ccMoleculeOrReactionN8ccScreen9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS3_11ScreenFlagsEP10ScreenStat
000000000034d0f4	adrp	x8, 1657 ; 0x9c6000
000000000034d0f8	add	x8, x8, #0x768
000000000034d0fc	str	x8, [x0]
000000000034d100	str	w20, [x0, #0x184]
000000000034d104	add	x20, x0, #0x188
000000000034d108	mov	x0, x20
000000000034d10c	mov	w1, #-0x1
000000000034d110	bl	__ZN5ccSetC1Ei
000000000034d114	add	x21, x19, #0x1e0
000000000034d118	mov	x0, x21
000000000034d11c	mov	w1, #-0x1
000000000034d120	bl	__ZN5ccSetC1Ei
000000000034d124	str	xzr, [x19, #0x280]
000000000034d128	movi.2d	v0, #0000000000000000
000000000034d12c	stp	q0, q0, [x19, #0x260]
000000000034d130	stp	q0, q0, [x19, #0x240]
000000000034d134	mov	x0, x23
000000000034d138	mov	w1, #0x0
000000000034d13c	bl	__ZNK10ccMolecule5CloneEj
000000000034d140	str	x0, [x19, #0x238]
000000000034d144	ldr	w8, [x19, #0x30]
000000000034d148	mov	w9, #0x11
000000000034d14c	tst	w8, w9
000000000034d150	b.eq	0x34d15c
000000000034d154	mov	w9, #0x0
000000000034d158	b	0x34d194
000000000034d15c	bl	__ZNK10ccMolecule5GetPDEv
000000000034d160	ldr	w8, [x0, #0x650]
000000000034d164	cmn	w8, #0x1
000000000034d168	b.ne	0x34d1c4
000000000034d16c	ldr	w8, [x0, #0xbd0]
000000000034d170	cmn	w8, #0x1
000000000034d174	b.ne	0x34d1c4
000000000034d178	ldr	x0, [x19, #0x238]
000000000034d17c	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000034d180	bl	__ZNK5ccVal21GetIndeterminateAtomsEv
000000000034d184	ldr	w8, [x0, #0x50]
000000000034d188	cmn	w8, #0x1
000000000034d18c	cset	w9, ne
000000000034d190	ldr	w8, [x19, #0x30]
000000000034d194	mov	w10, #0x9
000000000034d198	tst	w8, w10
000000000034d19c	b.eq	0x34d1bc
000000000034d1a0	mov	w10, #0x2001
000000000034d1a4	and	w10, w8, w10
000000000034d1a8	cmp	w10, #0x2, lsl #12
000000000034d1ac	cset	w10, ne
000000000034d1b0	tst	w9, #0x1
000000000034d1b4	csel	w9, wzr, w10, ne
000000000034d1b8	b	0x34d1cc
000000000034d1bc	mov	w9, #0x0
000000000034d1c0	b	0x34d1cc
000000000034d1c4	mov	w9, #0x0
000000000034d1c8	ldr	w8, [x19, #0x30]
000000000034d1cc	mov	w10, #0x201
000000000034d1d0	and	w10, w8, w10
000000000034d1d4	cmp	w10, #0x200
000000000034d1d8	mov	w10, #0x101
000000000034d1dc	and	w10, w8, w10
000000000034d1e0	mov	w11, #0x401
000000000034d1e4	and	w8, w8, w11
000000000034d1e8	mov	w11, #0x100
000000000034d1ec	ccmp	w10, w11, #0x4, ne
000000000034d1f0	mov	w10, #0x400
000000000034d1f4	ccmp	w8, w10, #0x4, ne
000000000034d1f8	cset	w8, ne
000000000034d1fc	and	w8, w9, w8
000000000034d200	strb	w8, [x19, #0x174]
000000000034d204	add	x23, x19, #0x58
000000000034d208	mov	x0, x23
000000000034d20c	mov	w1, #0x29
000000000034d210	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
000000000034d214	mov	x2, x0
000000000034d218	mov	x0, x23
000000000034d21c	mov	w1, #0x0
000000000034d220	mov	x3, #0x0
000000000034d224	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
000000000034d228	str	w0, [x19, #0x170]
000000000034d22c	ldrb	w8, [x19, #0x180]
000000000034d230	cbz	w8, 0x34d25c
000000000034d234	ldrb	w8, [x19, #0xb8]
000000000034d238	cbz	w8, 0x34d25c
000000000034d23c	mov	w0, #0x2e0
000000000034d240	bl	0x889298 ; symbol stub for: __Znwm
000000000034d244	mov	x24, x0
000000000034d248	ldrb	w2, [x19, #0xac]
000000000034d24c	ldrb	w3, [x19, #0xad]
000000000034d250	mov	x1, x23
000000000034d254	bl	__ZN10ScreenStatC2ERK16ScreenParametersbb
000000000034d258	str	x24, [x19, #0x178]
000000000034d25c	ldr	x0, [x19, #0x238]
000000000034d260	ldr	x8, [x0]
000000000034d264	ldr	x8, [x8, #0x50]
000000000034d268	mov	w1, #0x0
000000000034d26c	mov	x2, #0x0
000000000034d270	mov	w3, #0x10
000000000034d274	mov	x4, #0x0
000000000034d278	blr	x8
000000000034d27c	cbz	w0, 0x34d36c
000000000034d280	ldr	x1, [x19, #0x238]
000000000034d284	stp	xzr, xzr, [sp, #0x8]
000000000034d288	strb	wzr, [sp, #0x18]
000000000034d28c	add	x0, sp, #0x8
000000000034d290	mov	x2, x22
000000000034d294	mov	w3, #0x0
000000000034d298	bl	__ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_P14csTimeout_Baseb
000000000034d29c	mov	x0, x19
000000000034d2a0	bl	__ZN21ccScreen_MoleculeImpl16ComputeBondTypesEv
000000000034d2a4	ldr	x8, [x19]
000000000034d2a8	ldr	x8, [x8, #0x38]
000000000034d2ac	mov	x0, x19
000000000034d2b0	blr	x8
000000000034d2b4	tbnz	w0, #0x0, 0x34d2c4
000000000034d2b8	ldrh	w8, [x19, #0x5c]
000000000034d2bc	cmp	w8, #0x42
000000000034d2c0	b.hs	0x34d34c
000000000034d2c4	ldrb	w24, [x19, #0xae]
000000000034d2c8	cbz	w24, 0x34d2f8
000000000034d2cc	strb	wzr, [x19, #0xae]
000000000034d2d0	ldr	x8, [x19]
000000000034d2d4	ldr	x8, [x8, #0x38]
000000000034d2d8	mov	x0, x19
000000000034d2dc	blr	x8
000000000034d2e0	tbnz	w0, #0x0, 0x34d2f0
000000000034d2e4	ldrh	w8, [x19, #0x5c]
000000000034d2e8	cmp	w8, #0x42
000000000034d2ec	b.hs	0x34d358
000000000034d2f0	strb	w24, [x19, #0xae]
000000000034d2f4	b	0x34d32c
000000000034d2f8	ldr	w8, [x23]
000000000034d2fc	cmp	w8, #0x10
000000000034d300	b.ne	0x34d32c
000000000034d304	ldr	x0, [x19, #0x238]
000000000034d308	ldr	x8, [x0]
000000000034d30c	ldr	x8, [x8, #0xb0]
000000000034d310	mov	x1, #0x0
000000000034d314	mov	x2, #0x0
000000000034d318	blr	x8
000000000034d31c	cmn	w0, #0x1
000000000034d320	b.eq	0x34d32c
000000000034d324	mov	x0, x19
000000000034d328	bl	__ZN21ccScreen_MoleculeImpl14Make_3d_ScreenEv
000000000034d32c	ldr	x8, [x19]
000000000034d330	ldr	x8, [x8, #0x48]
000000000034d334	mov	x0, x19
000000000034d338	blr	x8
000000000034d33c	cbz	w0, 0x34d364
000000000034d340	mov	x0, x19
000000000034d344	bl	__ZN13ccScreen_Impl38RemoveFalsePositiveBitsDueToQueryBondsEv
000000000034d348	b	0x34d364
000000000034d34c	mov	x0, x19
000000000034d350	bl	__ZN13ccScreen_Impl13FailBitscreenEv
000000000034d354	b	0x34d364
000000000034d358	mov	x0, x19
000000000034d35c	bl	__ZN13ccScreen_Impl13FailBitscreenEv
000000000034d360	strb	w24, [x19, #0xae]
000000000034d364	add	x0, sp, #0x8
000000000034d368	bl	__ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
000000000034d36c	mov	x0, x19
000000000034d370	ldp	x29, x30, [sp, #0x50]
000000000034d374	ldp	x20, x19, [sp, #0x40]
000000000034d378	ldp	x22, x21, [sp, #0x30]
000000000034d37c	ldp	x24, x23, [sp, #0x20]
000000000034d380	add	sp, sp, #0x60
000000000034d384	ret
000000000034d388	mov	x22, x0
000000000034d38c	strb	w24, [x19, #0xae]
000000000034d390	b	0x34d3c4
000000000034d394	mov	x22, x0
000000000034d398	mov	x0, x24
000000000034d39c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034d3a0	b	0x34d3d8
000000000034d3a4	bl	___clang_call_terminate
000000000034d3a8	b	0x34d3d4
000000000034d3ac	b	0x34d3d4
000000000034d3b0	mov	x22, x0
000000000034d3b4	b	0x34d414
000000000034d3b8	mov	x22, x0
000000000034d3bc	b	0x34d41c
000000000034d3c0	mov	x22, x0
000000000034d3c4	add	x0, sp, #0x8
000000000034d3c8	bl	__ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
000000000034d3cc	b	0x34d3d8
000000000034d3d0	bl	___clang_call_terminate
000000000034d3d4	mov	x22, x0
000000000034d3d8	ldr	x0, [x19, #0x270]
000000000034d3dc	cbz	x0, 0x34d3e8
000000000034d3e0	str	x0, [x19, #0x278]
000000000034d3e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034d3e8	add	x23, x19, #0x240
000000000034d3ec	ldr	x0, [x19, #0x258]
000000000034d3f0	cbz	x0, 0x34d3fc
000000000034d3f4	str	x0, [x19, #0x260]
000000000034d3f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034d3fc	ldr	x0, [x23]
000000000034d400	cbz	x0, 0x34d40c
000000000034d404	str	x0, [x19, #0x248]
000000000034d408	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034d40c	mov	x0, x21
000000000034d410	bl	__ZN5ccSetD1Ev
000000000034d414	mov	x0, x20
000000000034d418	bl	__ZN5ccSetD1Ev
000000000034d41c	mov	x0, x19
000000000034d420	bl	__ZN13ccScreen_ImplD2Ev
000000000034d424	mov	x0, x22
000000000034d428	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::Make_Alkyl_Screen()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl17Make_Alkyl_ScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：211 行

```asm
0000000000350b50	sub	sp, sp, #0x1c0
0000000000350b54	stp	x28, x27, [sp, #0x180]
0000000000350b58	stp	x22, x21, [sp, #0x190]
0000000000350b5c	stp	x20, x19, [sp, #0x1a0]
0000000000350b60	stp	x29, x30, [sp, #0x1b0]
0000000000350b64	add	x29, sp, #0x1b0
0000000000350b68	ldrh	w8, [x0, #0x5c]
0000000000350b6c	cmp	w8, #0x3d
0000000000350b70	b.lo	0x350b94
0000000000350b74	mov	x19, x0
0000000000350b78	cmp	w8, #0x4f
0000000000350b7c	b.ne	0x350b88
0000000000350b80	ldrb	w8, [x19, #0x60]
0000000000350b84	tbnz	w8, #0x1, 0x350b94
0000000000350b88	ldr	w8, [x19, #0x58]
0000000000350b8c	cmp	w8, #0x20
0000000000350b90	b.ne	0x350bb4
0000000000350b94	mov	w20, #0x1
0000000000350b98	mov	x0, x20
0000000000350b9c	ldp	x29, x30, [sp, #0x1b0]
0000000000350ba0	ldp	x20, x19, [sp, #0x1a0]
0000000000350ba4	ldp	x22, x21, [sp, #0x190]
0000000000350ba8	ldp	x28, x27, [sp, #0x180]
0000000000350bac	add	sp, sp, #0x1c0
0000000000350bb0	ret
0000000000350bb4	ldr	x0, [x19, #0x238]
0000000000350bb8	bl	__ZNK10ccMolecule5GetPDEv
0000000000350bbc	mov	x20, x0
0000000000350bc0	ldr	x0, [x19, #0x238]
0000000000350bc4	mov	w1, #0x1
0000000000350bc8	bl	__ZNK10ccMolecule29GetCyclicallyAlternatingBondsEb
0000000000350bcc	mov	x21, x0
0000000000350bd0	add	x1, x20, #0x28
0000000000350bd4	sub	x0, x29, #0x88
0000000000350bd8	bl	__ZN5ccSetC1ERKS_
0000000000350bdc	add	x0, x20, #0x970
0000000000350be0	add	x8, sp, #0xd0
0000000000350be4	mov	x1, x21
0000000000350be8	bl	__ZNK5ccSetmiERKS_
0000000000350bec	ldrb	w8, [x19, #0x30]
0000000000350bf0	tbz	w8, #0x2, 0x350c44
0000000000350bf4	ldr	x0, [x19, #0x238]
0000000000350bf8	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000350bfc	mov	x22, x0
0000000000350c00	ldr	x0, [x19, #0x238]
0000000000350c04	mov	w1, #0x0
0000000000350c08	bl	__ZNK10ccMolecule19GetTautomerAnalysisEb
0000000000350c0c	bl	__ZNK18ccTautomerAnalysis18AllTautomericBondsEv
0000000000350c10	mov	x21, x0
0000000000350c14	add	x8, sp, #0x8
0000000000350c18	mov	x0, x22
0000000000350c1c	mov	x1, x21
0000000000350c20	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
0000000000350c24	sub	x0, x29, #0x88
0000000000350c28	add	x1, sp, #0x8
0000000000350c2c	bl	__ZN5ccSetmIERKS_
0000000000350c30	add	x0, sp, #0x8
0000000000350c34	bl	__ZN5ccSetD1Ev
0000000000350c38	add	x0, sp, #0xd0
0000000000350c3c	mov	x1, x21
0000000000350c40	bl	__ZN5ccSetpLERKS_
0000000000350c44	add	x0, x20, #0x658
0000000000350c48	add	x8, sp, #0x78
0000000000350c4c	sub	x1, x29, #0x88
0000000000350c50	bl	__ZNK5ccSetanERKS_
0000000000350c54	add	x0, sp, #0x78
0000000000350c58	mov	w1, #-0x1
0000000000350c5c	bl	__ZNK5ccSet7NextMemEi
0000000000350c60	mov	x20, x0
0000000000350c64	cmn	w20, #0x1
0000000000350c68	b.eq	0x350cb4
0000000000350c6c	ldr	x0, [x19, #0x238]
0000000000350c70	ldr	x8, [x0]
0000000000350c74	ldr	x8, [x8, #0x198]
0000000000350c78	mov	x1, x20
0000000000350c7c	blr	x8
0000000000350c80	ldr	x8, [x0]
0000000000350c84	ldr	x8, [x8, #0x28]
0000000000350c88	blr	x8
0000000000350c8c	cbz	w0, 0x350ca0
0000000000350c90	add	x0, sp, #0x78
0000000000350c94	mov	x1, x20
0000000000350c98	mov	w2, #0x0
0000000000350c9c	bl	__ZN5ccSet6SetMemEib
0000000000350ca0	add	x0, sp, #0x78
0000000000350ca4	mov	x1, x20
0000000000350ca8	bl	__ZNK5ccSet7NextMemEi
0000000000350cac	mov	x20, x0
0000000000350cb0	b	0x350c64
0000000000350cb4	ldr	x8, [x19, #0x248]
0000000000350cb8	ldr	x9, [x19, #0x240]
0000000000350cbc	cmp	x8, x9
0000000000350cc0	b.eq	0x350cfc
0000000000350cc4	mov	x20, #0x0
0000000000350cc8	ldr	w10, [x9, x20, lsl #2]
0000000000350ccc	cmp	w10, #0x7
0000000000350cd0	b.ne	0x350cec
0000000000350cd4	add	x0, sp, #0xd0
0000000000350cd8	mov	x1, x20
0000000000350cdc	mov	w2, #0x0
0000000000350ce0	bl	__ZN5ccSet6SetMemEib
0000000000350ce4	ldr	x8, [x19, #0x248]
0000000000350ce8	ldr	x9, [x19, #0x240]
0000000000350cec	add	x20, x20, #0x1
0000000000350cf0	sub	x10, x8, x9
0000000000350cf4	cmp	x20, x10, asr #2
0000000000350cf8	b.lo	0x350cc8
0000000000350cfc	add	x0, sp, #0x8
0000000000350d00	mov	w1, #-0x1
0000000000350d04	bl	__ZN5ccSetC1Ei
0000000000350d08	stp	xzr, xzr, [sp, #0x60]
0000000000350d0c	str	xzr, [sp, #0x70]
0000000000350d10	ldr	x0, [x19, #0x238]
0000000000350d14	add	x1, sp, #0x8
0000000000350d18	add	x3, sp, #0x78
0000000000350d1c	add	x4, sp, #0xd0
0000000000350d20	mov	w2, #0x19
0000000000350d24	bl	__Z20ccComputeLongestPathRK10ccMoleculeRNSt3__14pairI5ccSetNS2_6vectorIiNS2_9allocatorIiEEEEEEiPKS4_SC_
0000000000350d28	ldr	x8, [x19, #0x238]
0000000000350d2c	ldr	x8, [x8, #0x48]
0000000000350d30	ldr	w8, [x8, #0x30]
0000000000350d34	cmp	w8, #0x0
0000000000350d38	cset	w20, eq
0000000000350d3c	cbz	w8, 0x350d54
0000000000350d40	ldr	x8, [x19, #0x178]
0000000000350d44	cbz	x8, 0x350e00
0000000000350d48	mov	w9, #0x1
0000000000350d4c	strb	w9, [x8, #0x273]
0000000000350d50	b	0x350e00
0000000000350d54	mov	x21, x0
0000000000350d58	cmp	w0, #0x5
0000000000350d5c	b.lt	0x350e00
0000000000350d60	adrp	x2, 1494 ; 0x926000
0000000000350d64	add	x2, x2, #0x139 ; literal pool for: "Alkyl_5"
0000000000350d68	mov	x0, x19
0000000000350d6c	mov	w1, #0x34
0000000000350d70	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350d74	cmp	w21, #0x8
0000000000350d78	b.lo	0x350e00
0000000000350d7c	adrp	x2, 1494 ; 0x926000
0000000000350d80	add	x2, x2, #0x141 ; literal pool for: "Alkyl_8"
0000000000350d84	mov	x0, x19
0000000000350d88	mov	w1, #0x35
0000000000350d8c	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350d90	cmp	w21, #0xb
0000000000350d94	b.lo	0x350e00
0000000000350d98	adrp	x2, 1494 ; 0x926000
0000000000350d9c	add	x2, x2, #0x149 ; literal pool for: "Alkyl_11"
0000000000350da0	mov	x0, x19
0000000000350da4	mov	w1, #0x36
0000000000350da8	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350dac	cmp	w21, #0xf
0000000000350db0	b.lo	0x350e00
0000000000350db4	adrp	x2, 1494 ; 0x926000
0000000000350db8	add	x2, x2, #0x152 ; literal pool for: "Alkyl_15"
0000000000350dbc	mov	x0, x19
0000000000350dc0	mov	w1, #0x37
0000000000350dc4	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350dc8	cmp	w21, #0x13
0000000000350dcc	b.lo	0x350e00
0000000000350dd0	adrp	x2, 1494 ; 0x926000
0000000000350dd4	add	x2, x2, #0x15b ; literal pool for: "Alkyl_19"
0000000000350dd8	mov	x0, x19
0000000000350ddc	mov	w1, #0x38
0000000000350de0	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350de4	cmp	w21, #0x19
0000000000350de8	b.lo	0x350e00
0000000000350dec	adrp	x2, 1494 ; 0x926000
0000000000350df0	add	x2, x2, #0x164 ; literal pool for: "Alkyl_25"
0000000000350df4	mov	x0, x19
0000000000350df8	mov	w1, #0x39
0000000000350dfc	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350e00	ldr	x0, [sp, #0x60]
0000000000350e04	cbz	x0, 0x350e10
0000000000350e08	str	x0, [sp, #0x68]
0000000000350e0c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000350e10	add	x0, sp, #0x8
0000000000350e14	bl	__ZN5ccSetD1Ev
0000000000350e18	add	x0, sp, #0x78
0000000000350e1c	bl	__ZN5ccSetD1Ev
0000000000350e20	add	x0, sp, #0xd0
0000000000350e24	bl	__ZN5ccSetD1Ev
0000000000350e28	sub	x0, x29, #0x88
0000000000350e2c	bl	__ZN5ccSetD1Ev
0000000000350e30	b	0x350b98
0000000000350e34	mov	x19, x0
0000000000350e38	add	x0, sp, #0x8
0000000000350e3c	b	0x350e80
0000000000350e40	b	0x350e6c
0000000000350e44	b	0x350e6c
0000000000350e48	b	0x350e78
0000000000350e4c	b	0x350e78
0000000000350e50	b	0x350e6c
0000000000350e54	mov	x19, x0
0000000000350e58	b	0x350e8c
0000000000350e5c	mov	x19, x0
0000000000350e60	add	x0, sp, #0x8
0000000000350e64	bl	__ZNSt3__14pairI5ccSetNS_6vectorIiNS_9allocatorIiEEEEED1Ev
0000000000350e68	b	0x350e7c
0000000000350e6c	mov	x19, x0
0000000000350e70	b	0x350e84
0000000000350e74	b	0x350e78
0000000000350e78	mov	x19, x0
0000000000350e7c	add	x0, sp, #0x78
0000000000350e80	bl	__ZN5ccSetD1Ev
0000000000350e84	add	x0, sp, #0xd0
0000000000350e88	bl	__ZN5ccSetD1Ev
0000000000350e8c	sub	x0, x29, #0x88
0000000000350e90	bl	__ZN5ccSetD1Ev
0000000000350e94	mov	x0, x19
0000000000350e98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::Make3dDistanceScreen_Range(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, double const&, double const&)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl26Make3dDistanceScreen_RangeERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_RKdS8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：204 行

```asm
000000000011dfe0	sub	sp, sp, #0x1b0
000000000011dfe4	stp	x28, x27, [sp, #0x150]
000000000011dfe8	stp	x26, x25, [sp, #0x160]
000000000011dfec	stp	x24, x23, [sp, #0x170]
000000000011dff0	stp	x22, x21, [sp, #0x180]
000000000011dff4	stp	x20, x19, [sp, #0x190]
000000000011dff8	stp	x29, x30, [sp, #0x1a0]
000000000011dffc	add	x29, sp, #0x1a0
000000000011e000	ldrh	w8, [x1, #0x4]
000000000011e004	ldrh	w9, [x2, #0x4]
000000000011e008	cmp	w8, #0x0
000000000011e00c	ccmp	w9, #0x0, #0x4, ne
000000000011e010	b.eq	0x11e2a4
000000000011e014	mov	x22, x4
000000000011e018	mov	x23, x3
000000000011e01c	mov	x19, x2
000000000011e020	mov	x20, x1
000000000011e024	mov	x21, x0
000000000011e028	bl	__ZN21ccScreen_MoleculeImpl15StartNew3dFacetEv
000000000011e02c	ldrb	w8, [x21, #0xb9]
000000000011e030	cbz	w8, 0x11e23c
000000000011e034	add	x0, sp, #0x20
000000000011e038	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000011e03c	adrp	x1, 2044 ; 0x91a000
000000000011e040	add	x1, x1, #0x37e ; literal pool for: "Facet "
000000000011e044	add	x0, sp, #0x20
000000000011e048	mov	w2, #0x6
000000000011e04c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e050	ldp	x9, x8, [x21, #0x18]
000000000011e054	sub	x8, x8, x9
000000000011e058	asr	x8, x8, #3
000000000011e05c	mov	x9, #0x8ba3
000000000011e060	movk	x9, #0xba2e, lsl #16
000000000011e064	movk	x9, #0xa2e8, lsl #32
000000000011e068	movk	x9, #0x2e8b, lsl #48
000000000011e06c	mov	x10, #-0x1
000000000011e070	madd	x1, x8, x9, x10
000000000011e074	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000011e078	adrp	x1, 2044 ; 0x91a000
000000000011e07c	add	x1, x1, #0x385 ; literal pool for: ": Distance "
000000000011e080	mov	w2, #0xb
000000000011e084	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e088	ldr	d0, [x23]
000000000011e08c	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000011e090	adrp	x1, 2042 ; 0x918000
000000000011e094	add	x1, x1, #0xe77 ; literal pool for: "-"
000000000011e098	mov	w2, #0x1
000000000011e09c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e0a0	ldr	d0, [x22]
000000000011e0a4	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000011e0a8	adrp	x1, 2044 ; 0x91a000
000000000011e0ac	add	x1, x1, #0x391 ; literal pool for: " for atoms "
000000000011e0b0	mov	w2, #0xb
000000000011e0b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e0b8	ldr	w1, [x20]
000000000011e0bc	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000011e0c0	adrp	x1, 2041 ; 0x917000
000000000011e0c4	add	x1, x1, #0x859 ; literal pool for: ","
000000000011e0c8	mov	w2, #0x1
000000000011e0cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000011e0d0	ldr	w1, [x19]
000000000011e0d4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000011e0d8	ldr	x27, [x21, #0x178]
000000000011e0dc	add	x8, sp, #0x20
000000000011e0e0	add	x24, x8, #0x8
000000000011e0e4	add	x8, sp, #0x8
000000000011e0e8	mov	x0, x24
000000000011e0ec	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000011e0f0	ldp	x10, x9, [x27, #0x170]
000000000011e0f4	cmp	x10, x9
000000000011e0f8	b.hs	0x11e118
000000000011e0fc	ldur	q0, [sp, #0x8]
000000000011e100	ldr	x8, [sp, #0x18]
000000000011e104	str	x8, [x10, #0x10]
000000000011e108	str	q0, [x10]
000000000011e10c	add	x8, x10, #0x18
000000000011e110	str	x8, [x27, #0x170]
000000000011e114	b	0x11e1e0
000000000011e118	add	x25, x27, #0x168
000000000011e11c	mov	x8, #-0x5555555555555556
000000000011e120	movk	x8, #0xaaa, lsl #48
000000000011e124	ldr	x11, [x25]
000000000011e128	sub	x10, x10, x11
000000000011e12c	asr	x10, x10, #3
000000000011e130	mov	x12, #-0x5555555555555556
000000000011e134	movk	x12, #0xaaab
000000000011e138	mul	x26, x10, x12
000000000011e13c	add	x10, x26, #0x1
000000000011e140	cmp	x10, x8
000000000011e144	b.hi	0x11e2c4
000000000011e148	add	x0, x27, #0x178
000000000011e14c	sub	x9, x9, x11
000000000011e150	asr	x9, x9, #3
000000000011e154	mul	x9, x9, x12
000000000011e158	lsl	x11, x9, #1
000000000011e15c	cmp	x11, x10
000000000011e160	csel	x10, x11, x10, hi
000000000011e164	mov	x11, #0x5555555555555555
000000000011e168	movk	x11, #0x555, lsl #48
000000000011e16c	cmp	x9, x11
000000000011e170	csel	x1, x10, x8, lo
000000000011e174	stur	x0, [x29, #-0x58]
000000000011e178	cbz	x1, 0x11e184
000000000011e17c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000011e180	b	0x11e188
000000000011e184	mov	x0, #0x0
000000000011e188	mov	w8, #0x18
000000000011e18c	madd	x9, x26, x8, x0
000000000011e190	stp	x0, x9, [x29, #-0x78]
000000000011e194	madd	x8, x1, x8, x0
000000000011e198	stur	x8, [x29, #-0x60]
000000000011e19c	ldur	q0, [sp, #0x8]
000000000011e1a0	ldr	x8, [sp, #0x18]
000000000011e1a4	str	x8, [x9, #0x10]
000000000011e1a8	str	q0, [x9]
000000000011e1ac	stp	xzr, xzr, [sp, #0x10]
000000000011e1b0	str	xzr, [sp, #0x8]
000000000011e1b4	add	x8, x9, #0x18
000000000011e1b8	stur	x8, [x29, #-0x68]
000000000011e1bc	sub	x1, x29, #0x78
000000000011e1c0	mov	x0, x25
000000000011e1c4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000011e1c8	sub	x0, x29, #0x78
000000000011e1cc	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000011e1d0	ldrsb	w8, [sp, #0x1f]
000000000011e1d4	tbz	w8, #0x1f, 0x11e1e0
000000000011e1d8	ldr	x0, [sp, #0x8]
000000000011e1dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011e1e0	adrp	x25, 2234 ; 0x9d8000
000000000011e1e4	add	x25, x25, #0x6c8
000000000011e1e8	ldr	x8, [x25]
000000000011e1ec	str	x8, [sp, #0x20]
000000000011e1f0	ldr	x9, [x25, #0x18]
000000000011e1f4	ldur	x8, [x8, #-0x18]
000000000011e1f8	add	x26, sp, #0x20
000000000011e1fc	str	x9, [x26, x8]
000000000011e200	adrp	x8, 2234 ; 0x9d8000
000000000011e204	add	x8, x8, #0x750
000000000011e208	add	x8, x8, #0x10
000000000011e20c	str	x8, [sp, #0x28]
000000000011e210	ldrsb	w8, [sp, #0x7f]
000000000011e214	tbz	w8, #0x1f, 0x11e220
000000000011e218	ldr	x0, [sp, #0x68]
000000000011e21c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011e220	mov	x0, x24
000000000011e224	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000011e228	add	x1, x25, #0x8
000000000011e22c	add	x0, sp, #0x20
000000000011e230	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000011e234	add	x0, x26, #0x70
000000000011e238	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000011e23c	ldr	d0, [x23]
000000000011e240	ldr	d1, [x21, #0xa0]
000000000011e244	fdiv	d0, d0, d1
000000000011e248	fcmp	d0, #0.0
000000000011e24c	fmov	d2, #-0.50000000
000000000011e250	fmov	d3, #0.50000000
000000000011e254	fcsel	d4, d3, d2, gt
000000000011e258	fadd	d0, d0, d4
000000000011e25c	fcvtzs	w23, d0
000000000011e260	ldr	d0, [x22]
000000000011e264	fdiv	d0, d0, d1
000000000011e268	fcmp	d0, #0.0
000000000011e26c	fcsel	d1, d3, d2, gt
000000000011e270	fadd	d0, d0, d1
000000000011e274	fcvtzs	w8, d0
000000000011e278	cmp	w23, w8
000000000011e27c	b.gt	0x11e2a4
000000000011e280	add	w22, w8, #0x1
000000000011e284	mov	x0, x21
000000000011e288	mov	x1, x20
000000000011e28c	mov	x2, x19
000000000011e290	mov	x3, x23
000000000011e294	bl	__ZN21ccScreen_MoleculeImpl22Make3dDistanceScreen_XERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_i
000000000011e298	add	w23, w23, #0x1
000000000011e29c	cmp	w22, w23
000000000011e2a0	b.ne	0x11e284
000000000011e2a4	ldp	x29, x30, [sp, #0x1a0]
000000000011e2a8	ldp	x20, x19, [sp, #0x190]
000000000011e2ac	ldp	x22, x21, [sp, #0x180]
000000000011e2b0	ldp	x24, x23, [sp, #0x170]
000000000011e2b4	ldp	x26, x25, [sp, #0x160]
000000000011e2b8	ldp	x28, x27, [sp, #0x150]
000000000011e2bc	add	sp, sp, #0x1b0
000000000011e2c0	ret
000000000011e2c4	mov	x0, x25
000000000011e2c8	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
000000000011e2cc	brk	#0x1
000000000011e2d0	mov	x19, x0
000000000011e2d4	sub	x0, x29, #0x78
000000000011e2d8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000011e2dc	b	0x11e2e4
000000000011e2e0	mov	x19, x0
000000000011e2e4	ldrsb	w8, [sp, #0x1f]
000000000011e2e8	tbz	w8, #0x1f, 0x11e300
000000000011e2ec	ldr	x0, [sp, #0x8]
000000000011e2f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011e2f4	b	0x11e300
000000000011e2f8	b	0x11e2fc
000000000011e2fc	mov	x19, x0
000000000011e300	add	x0, sp, #0x20
000000000011e304	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000011e308	mov	x0, x19
000000000011e30c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::Make_3d_Screen()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl14Make_3d_ScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：161 行

```asm
000000000011dd5c	sub	sp, sp, #0xc0
000000000011dd60	stp	x22, x21, [sp, #0x90]
000000000011dd64	stp	x20, x19, [sp, #0xa0]
000000000011dd68	stp	x29, x30, [sp, #0xb0]
000000000011dd6c	add	x29, sp, #0xb0
000000000011dd70	ldrh	w8, [x0, #0x5c]
000000000011dd74	cmp	w8, #0x2b
000000000011dd78	b.lo	0x11dfa8
000000000011dd7c	mov	x19, x0
000000000011dd80	ldr	x9, [x0, #0x238]
000000000011dd84	ldrb	w10, [x0, #0xac]
000000000011dd88	movi.2d	v0, #0000000000000000
000000000011dd8c	stp	q0, q0, [sp]
000000000011dd90	stp	q0, q0, [sp, #0x20]
000000000011dd94	stp	q0, q0, [sp, #0x40]
000000000011dd98	str	q0, [sp, #0x60]
000000000011dd9c	stur	q0, [sp, #0x69]
000000000011dda0	str	x9, [sp, #0x80]
000000000011dda4	str	w8, [sp, #0x88]
000000000011dda8	strb	w10, [sp, #0x8c]
000000000011ddac	mov	x0, sp
000000000011ddb0	bl	__ZN18Enumerate3dScreens7ExecuteEv
000000000011ddb4	ldrb	w8, [sp, #0x78]
000000000011ddb8	cbz	w8, 0x11ddd0
000000000011ddbc	mov	w8, #0x1
000000000011ddc0	strb	w8, [x19, #0x176]
000000000011ddc4	ldr	x9, [x19, #0x178]
000000000011ddc8	cbz	x9, 0x11ddd0
000000000011ddcc	strb	w8, [x9, #0x270]
000000000011ddd0	ldrb	w8, [x19, #0xac]
000000000011ddd4	cbz	w8, 0x11de94
000000000011ddd8	ldp	x8, x9, [sp, #0x48]
000000000011dddc	cmp	x9, x8
000000000011dde0	b.eq	0x11de38
000000000011dde4	mov	x20, #0x0
000000000011dde8	mov	x21, #0x0
000000000011ddec	mov	x22, #-0x5555555555555556
000000000011ddf0	movk	x22, #0xaaab
000000000011ddf4	add	x8, x8, x20
000000000011ddf8	ldr	x9, [sp]
000000000011ddfc	ldpsw	x10, x11, [x8]
000000000011de00	add	x1, x9, x10, lsl #5
000000000011de04	add	x2, x9, x11, lsl #5
000000000011de08	add	x3, x8, #0x8
000000000011de0c	add	x4, x8, #0x10
000000000011de10	mov	x0, x19
000000000011de14	bl	__ZN21ccScreen_MoleculeImpl26Make3dDistanceScreen_RangeERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_RKdS8_
000000000011de18	add	x21, x21, #0x1
000000000011de1c	ldp	x8, x9, [sp, #0x48]
000000000011de20	sub	x9, x9, x8
000000000011de24	asr	x9, x9, #3
000000000011de28	mul	x9, x9, x22
000000000011de2c	add	x20, x20, #0x18
000000000011de30	cmp	x9, x21
000000000011de34	b.hi	0x11ddf4
000000000011de38	ldp	x8, x9, [sp, #0x60]
000000000011de3c	cmp	x9, x8
000000000011de40	b.eq	0x11df3c
000000000011de44	mov	x20, #0x0
000000000011de48	mov	x21, #0x0
000000000011de4c	add	x8, x8, x20
000000000011de50	ldr	x9, [sp]
000000000011de54	ldpsw	x10, x11, [x8]
000000000011de58	add	x1, x9, x10, lsl #5
000000000011de5c	add	x2, x9, x11, lsl #5
000000000011de60	ldrsw	x10, [x8, #0x8]
000000000011de64	add	x3, x9, x10, lsl #5
000000000011de68	add	x4, x8, #0x10
000000000011de6c	add	x5, x8, #0x18
000000000011de70	mov	x0, x19
000000000011de74	bl	__ZN21ccScreen_MoleculeImpl23Make3dAngleScreen_RangeERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_S6_RKdS8_
000000000011de78	add	x21, x21, #0x1
000000000011de7c	ldp	x8, x9, [sp, #0x60]
000000000011de80	sub	x9, x9, x8
000000000011de84	add	x20, x20, #0x20
000000000011de88	cmp	x21, x9, asr #5
000000000011de8c	b.lo	0x11de4c
000000000011de90	b	0x11df3c
000000000011de94	ldp	x8, x9, [sp, #0x18]
000000000011de98	cmp	x9, x8
000000000011de9c	b.eq	0x11dedc
000000000011dea0	mov	x20, #0x0
000000000011dea4	mov	x21, #0x0
000000000011dea8	add	x8, x8, x20
000000000011deac	ldr	x9, [sp]
000000000011deb0	ldpsw	x10, x8, [x8]
000000000011deb4	add	x1, x9, x10, lsl #5
000000000011deb8	add	x2, x9, x8, lsl #5
000000000011debc	mov	x0, x19
000000000011dec0	bl	__ZN21ccScreen_MoleculeImpl28Make3dDistanceScreen_OneshotERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_
000000000011dec4	add	x21, x21, #0x1
000000000011dec8	ldp	x8, x9, [sp, #0x18]
000000000011decc	sub	x9, x9, x8
000000000011ded0	add	x20, x20, #0x8
000000000011ded4	cmp	x21, x9, asr #3
000000000011ded8	b.lo	0x11dea8
000000000011dedc	ldp	x8, x9, [sp, #0x30]
000000000011dee0	cmp	x9, x8
000000000011dee4	b.eq	0x11df3c
000000000011dee8	mov	x20, #0x0
000000000011deec	mov	x21, #0x0
000000000011def0	mov	x22, #-0x5555555555555556
000000000011def4	movk	x22, #0xaaab
000000000011def8	add	x8, x8, x20
000000000011defc	ldr	x9, [sp]
000000000011df00	ldpsw	x10, x11, [x8]
000000000011df04	add	x1, x9, x10, lsl #5
000000000011df08	add	x2, x9, x11, lsl #5
000000000011df0c	ldrsw	x8, [x8, #0x8]
000000000011df10	add	x3, x9, x8, lsl #5
000000000011df14	mov	x0, x19
000000000011df18	bl	__ZN21ccScreen_MoleculeImpl25Make3dAngleScreen_OneShotERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_S6_
000000000011df1c	add	x21, x21, #0x1
000000000011df20	ldp	x8, x9, [sp, #0x30]
000000000011df24	sub	x9, x9, x8
000000000011df28	asr	x9, x9, #2
000000000011df2c	mul	x9, x9, x22
000000000011df30	add	x20, x20, #0xc
000000000011df34	cmp	x9, x21
000000000011df38	b.hi	0x11def8
000000000011df3c	add	x0, x19, #0x58
000000000011df40	mov	w1, #0x1
000000000011df44	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
000000000011df48	lsl	w8, w0, #3
000000000011df4c	add	x0, x19, #0xc0
000000000011df50	sub	w1, w8, #0x1
000000000011df54	bl	__ZNK5ccSet7NextMemEi
000000000011df58	ldr	x0, [sp, #0x60]
000000000011df5c	cbz	x0, 0x11df68
000000000011df60	str	x0, [sp, #0x68]
000000000011df64	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011df68	ldr	x0, [sp, #0x48]
000000000011df6c	cbz	x0, 0x11df78
000000000011df70	str	x0, [sp, #0x50]
000000000011df74	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011df78	ldr	x0, [sp, #0x30]
000000000011df7c	cbz	x0, 0x11df88
000000000011df80	str	x0, [sp, #0x38]
000000000011df84	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011df88	ldr	x0, [sp, #0x18]
000000000011df8c	cbz	x0, 0x11df98
000000000011df90	str	x0, [sp, #0x20]
000000000011df94	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011df98	ldr	x0, [sp]
000000000011df9c	cbz	x0, 0x11dfa8
000000000011dfa0	str	x0, [sp, #0x8]
000000000011dfa4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011dfa8	ldp	x29, x30, [sp, #0xb0]
000000000011dfac	ldp	x20, x19, [sp, #0xa0]
000000000011dfb0	ldp	x22, x21, [sp, #0x90]
000000000011dfb4	add	sp, sp, #0xc0
000000000011dfb8	ret
000000000011dfbc	b	0x11dfcc
000000000011dfc0	b	0x11dfcc
000000000011dfc4	b	0x11dfcc
000000000011dfc8	b	0x11dfcc
000000000011dfcc	mov	x19, x0
000000000011dfd0	mov	x0, sp
000000000011dfd4	bl	__ZN18Enumerate3dScreensD1Ev
000000000011dfd8	mov	x0, x19
000000000011dfdc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::DumpScreenInfo(bool) const`

- **符号原名**：`__ZNK21ccScreen_MoleculeImpl14DumpScreenInfoEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：147 行

```asm
0000000000354e10	sub	sp, sp, #0xc0
0000000000354e14	stp	x22, x21, [sp, #0x90]
0000000000354e18	stp	x20, x19, [sp, #0xa0]
0000000000354e1c	stp	x29, x30, [sp, #0xb0]
0000000000354e20	add	x29, sp, #0xb0
0000000000354e24	mov	x19, x0
0000000000354e28	bl	__ZNK13ccScreen_Impl14DumpScreenInfoEb
0000000000354e2c	adrp	x0, 1697 ; 0x9f5000
0000000000354e30	add	x0, x0, #0x968
0000000000354e34	adrp	x1, 1490 ; 0x926000
0000000000354e38	add	x1, x1, #0x280 ; literal pool for: "Bond orders are: "
0000000000354e3c	bl	__ZN8ccOutputlsEPKc
0000000000354e40	add	x1, x19, #0x240
0000000000354e44	bl	__ZlsI10ccBondCodeER8ccOutputS2_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEE
0000000000354e48	ldr	w8, [x0, #0x74]
0000000000354e4c	cbnz	w8, 0x354ea8
0000000000354e50	mov	x20, x0
0000000000354e54	ldr	x8, [x20, #0x78]!
0000000000354e58	ldur	x8, [x8, #-0x18]
0000000000354e5c	add	x0, x20, x8
0000000000354e60	sub	x8, x29, #0x40
0000000000354e64	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000354e68	adrp	x1, 1616 ; 0x9a4000
0000000000354e6c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000354e70	sub	x0, x29, #0x40
0000000000354e74	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000354e78	ldr	x8, [x0]
0000000000354e7c	ldr	x8, [x8, #0x38]
0000000000354e80	mov	w1, #0xa
0000000000354e84	blr	x8
0000000000354e88	mov	x21, x0
0000000000354e8c	sub	x0, x29, #0x40
0000000000354e90	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000354e94	mov	x0, x20
0000000000354e98	mov	x1, x21
0000000000354e9c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000354ea0	mov	x0, x20
0000000000354ea4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000354ea8	adrp	x0, 1697 ; 0x9f5000
0000000000354eac	add	x0, x0, #0x968
0000000000354eb0	adrp	x1, 1490 ; 0x926000
0000000000354eb4	add	x1, x1, #0x292 ; literal pool for: "Hydrogen counts: "
0000000000354eb8	bl	__ZN8ccOutputlsEPKc
0000000000354ebc	add	x1, x19, #0x270
0000000000354ec0	bl	__ZlsIiER8ccOutputS1_RKNSt3__16vectorIT_NS2_9allocatorIS4_EEEE
0000000000354ec4	ldr	w8, [x0, #0x74]
0000000000354ec8	cbnz	w8, 0x354f24
0000000000354ecc	mov	x20, x0
0000000000354ed0	ldr	x8, [x20, #0x78]!
0000000000354ed4	ldur	x8, [x8, #-0x18]
0000000000354ed8	add	x0, x20, x8
0000000000354edc	sub	x8, x29, #0x40
0000000000354ee0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000354ee4	adrp	x1, 1616 ; 0x9a4000
0000000000354ee8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000354eec	sub	x0, x29, #0x40
0000000000354ef0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000354ef4	ldr	x8, [x0]
0000000000354ef8	ldr	x8, [x8, #0x38]
0000000000354efc	mov	w1, #0xa
0000000000354f00	blr	x8
0000000000354f04	mov	x21, x0
0000000000354f08	sub	x0, x29, #0x40
0000000000354f0c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000354f10	mov	x0, x20
0000000000354f14	mov	x1, x21
0000000000354f18	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000354f1c	mov	x0, x20
0000000000354f20	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000354f24	ldp	w8, w3, [x19, #0xb0]
0000000000354f28	cmp	w3, w8
0000000000354f2c	b.eq	0x354ff8
0000000000354f30	stp	xzr, xzr, [x29, #-0x40]
0000000000354f34	stur	xzr, [x29, #-0x30]
0000000000354f38	stp	xzr, xzr, [sp, #0x58]
0000000000354f3c	str	xzr, [sp, #0x68]
0000000000354f40	ldr	x0, [x19, #0x238]
0000000000354f44	mov	x8, sp
0000000000354f48	sub	x1, x29, #0x40
0000000000354f4c	add	x2, sp, #0x58
0000000000354f50	bl	__Z16ccCountHydrogensRK10ccMoleculeRNSt3__16vectorIiNS2_9allocatorIiEEEES7_j
0000000000354f54	mov	x0, sp
0000000000354f58	bl	__ZN5ccSetD1Ev
0000000000354f5c	adrp	x0, 1697 ; 0x9f5000
0000000000354f60	add	x0, x0, #0x968
0000000000354f64	adrp	x1, 1490 ; 0x926000
0000000000354f68	add	x1, x1, #0x2a4 ; literal pool for: "Hyd counts (FE): "
0000000000354f6c	bl	__ZN8ccOutputlsEPKc
0000000000354f70	add	x1, sp, #0x58
0000000000354f74	bl	__ZlsIiER8ccOutputS1_RKNSt3__16vectorIT_NS2_9allocatorIS4_EEEE
0000000000354f78	mov	x19, x0
0000000000354f7c	ldr	w8, [x0, #0x74]
0000000000354f80	cbnz	w8, 0x354fd8
0000000000354f84	ldr	x8, [x19, #0x78]!
0000000000354f88	ldur	x8, [x8, #-0x18]
0000000000354f8c	add	x0, x19, x8
0000000000354f90	sub	x8, x29, #0x28
0000000000354f94	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000354f98	adrp	x1, 1616 ; 0x9a4000
0000000000354f9c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000354fa0	sub	x0, x29, #0x28
0000000000354fa4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000354fa8	ldr	x8, [x0]
0000000000354fac	ldr	x8, [x8, #0x38]
0000000000354fb0	mov	w1, #0xa
0000000000354fb4	blr	x8
0000000000354fb8	mov	x20, x0
0000000000354fbc	sub	x0, x29, #0x28
0000000000354fc0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000354fc4	mov	x0, x19
0000000000354fc8	mov	x1, x20
0000000000354fcc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000354fd0	mov	x0, x19
0000000000354fd4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000354fd8	ldr	x0, [sp, #0x58]
0000000000354fdc	cbz	x0, 0x354fe8
0000000000354fe0	str	x0, [sp, #0x60]
0000000000354fe4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000354fe8	ldur	x0, [x29, #-0x40]
0000000000354fec	cbz	x0, 0x354ff8
0000000000354ff0	stur	x0, [x29, #-0x38]
0000000000354ff4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000354ff8	ldp	x29, x30, [sp, #0xb0]
0000000000354ffc	ldp	x20, x19, [sp, #0xa0]
0000000000355000	ldp	x22, x21, [sp, #0x90]
0000000000355004	add	sp, sp, #0xc0
0000000000355008	ret
000000000035500c	mov	x19, x0
0000000000355010	sub	x0, x29, #0x28
0000000000355014	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000355018	b	0x355034
000000000035501c	b	0x355020
0000000000355020	mov	x19, x0
0000000000355024	sub	x0, x29, #0x40
0000000000355028	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000035502c	b	0x355054
0000000000355030	mov	x19, x0
0000000000355034	ldr	x0, [sp, #0x58]
0000000000355038	cbz	x0, 0x355044
000000000035503c	str	x0, [sp, #0x60]
0000000000355040	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000355044	ldur	x0, [x29, #-0x40]
0000000000355048	cbz	x0, 0x355054
000000000035504c	stur	x0, [x29, #-0x38]
0000000000355050	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000355054	mov	x0, x19
0000000000355058	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::Make_Benzene_Screen(bool, bool)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl19Make_Benzene_ScreenEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
0000000000350e9c	stp	x24, x23, [sp, #-0x40]!
0000000000350ea0	stp	x22, x21, [sp, #0x10]
0000000000350ea4	stp	x20, x19, [sp, #0x20]
0000000000350ea8	stp	x29, x30, [sp, #0x30]
0000000000350eac	add	x29, sp, #0x30
0000000000350eb0	ldrh	w8, [x0, #0x5c]
0000000000350eb4	cmp	w8, #0x3d
0000000000350eb8	b.lo	0x35105c
0000000000350ebc	mov	x20, x2
0000000000350ec0	mov	x19, x0
0000000000350ec4	cbz	w1, 0x350edc
0000000000350ec8	adrp	x2, 1494 ; 0x926000
0000000000350ecc	add	x2, x2, #0x16d ; literal pool for: "Benzene"
0000000000350ed0	mov	x0, x19
0000000000350ed4	mov	w1, #0x32
0000000000350ed8	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350edc	cbz	w20, 0x350ef4
0000000000350ee0	adrp	x2, 1494 ; 0x926000
0000000000350ee4	add	x2, x2, #0x175 ; literal pool for: "cHexane"
0000000000350ee8	mov	x0, x19
0000000000350eec	mov	w1, #0x33
0000000000350ef0	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350ef4	ldr	x0, [x19, #0x238]
0000000000350ef8	mov	w1, #0x0
0000000000350efc	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000350f00	mov	x22, x0
0000000000350f04	ldrh	w8, [x19, #0x5c]
0000000000350f08	cmp	w8, #0x4f
0000000000350f0c	b.ne	0x350f80
0000000000350f10	ldr	x0, [x19, #0x238]
0000000000350f14	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000350f18	mov	x23, x0
0000000000350f1c	add	x20, x22, #0x468
0000000000350f20	mov	x0, x20
0000000000350f24	mov	w1, #-0x1
0000000000350f28	bl	__ZNK5ccSet7NextMemEi
0000000000350f2c	cmn	w0, #0x1
0000000000350f30	b.eq	0x350ff0
0000000000350f34	mov	x21, x0
0000000000350f38	mov	w24, #0x0
0000000000350f3c	add	x23, x23, #0x70
0000000000350f40	add	x22, x22, #0x4c0
0000000000350f44	mov	x0, x23
0000000000350f48	mov	x1, x21
0000000000350f4c	bl	__ZNK10ccSetArrayixEi
0000000000350f50	mov	x1, x22
0000000000350f54	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000350f58	cmp	w0, #0x2
0000000000350f5c	cinc	w24, w24, gt
0000000000350f60	mov	x0, x20
0000000000350f64	mov	x1, x21
0000000000350f68	bl	__ZNK5ccSet7NextMemEi
0000000000350f6c	mov	x21, x0
0000000000350f70	cmn	w0, #0x1
0000000000350f74	b.ne	0x350f44
0000000000350f78	scvtf	d0, w24
0000000000350f7c	b	0x350ff4
0000000000350f80	mov	x0, x22
0000000000350f84	bl	__ZNK10ccRingInfo18GetComplexRingInfoEv
0000000000350f88	ldr	w8, [x0, #0xc0]
0000000000350f8c	cmn	w8, #0x1
0000000000350f90	b.eq	0x35105c
0000000000350f94	mov	x0, x22
0000000000350f98	bl	__ZNK10ccRingInfo18GetComplexRingInfoEv
0000000000350f9c	ldp	x20, x8, [x0, #0x18]
0000000000350fa0	cmp	x20, x8
0000000000350fa4	b.ne	0x350fb0
0000000000350fa8	bl	__ZN5ccSet11GetKNullSetEv
0000000000350fac	mov	x20, x0
0000000000350fb0	ldr	w21, [x20, #0x54]
0000000000350fb4	tbz	w21, #0x1f, 0x350fc8
0000000000350fb8	mov	x0, x20
0000000000350fbc	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000350fc0	mov	x21, x0
0000000000350fc4	str	w0, [x20, #0x54]
0000000000350fc8	cmp	w21, #0xa
0000000000350fcc	b.lt	0x35105c
0000000000350fd0	adrp	x2, 1494 ; 0x926000
0000000000350fd4	add	x2, x2, #0x17d ; literal pool for: "Cond_R_10"
0000000000350fd8	mov	x0, x19
0000000000350fdc	mov	w1, #0x24
0000000000350fe0	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000350fe4	cmp	w21, #0x14
0000000000350fe8	b.hs	0x351038
0000000000350fec	b	0x35105c
0000000000350ff0	movi	d0, #0000000000000000
0000000000350ff4	fmov	d1, #5.50000000
0000000000350ff8	fdiv	d0, d0, d1
0000000000350ffc	fcmp	d0, #0.0
0000000000351000	fmov	d1, #-0.50000000
0000000000351004	fmov	d2, #0.50000000
0000000000351008	fcsel	d1, d2, d1, gt
000000000035100c	fadd	d0, d0, d1
0000000000351010	fcvtzs	w20, d0
0000000000351014	cmp	w20, #0x5
0000000000351018	b.lt	0x35105c
000000000035101c	adrp	x2, 1493 ; 0x926000
0000000000351020	add	x2, x2, #0x17d ; literal pool for: "Cond_R_10"
0000000000351024	mov	x0, x19
0000000000351028	mov	w1, #0x24
000000000035102c	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
0000000000351030	cmp	w20, #0x14
0000000000351034	b.lo	0x35105c
0000000000351038	adrp	x2, 1493 ; 0x926000
000000000035103c	add	x2, x2, #0x187 ; literal pool for: "Cond_R_20"
0000000000351040	mov	x0, x19
0000000000351044	mov	w1, #0x25
0000000000351048	ldp	x29, x30, [sp, #0x30]
000000000035104c	ldp	x20, x19, [sp, #0x20]
0000000000351050	ldp	x22, x21, [sp, #0x10]
0000000000351054	ldp	x24, x23, [sp], #0x40
0000000000351058	b	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000035105c	ldp	x29, x30, [sp, #0x30]
0000000000351060	ldp	x20, x19, [sp, #0x20]
0000000000351064	ldp	x22, x21, [sp, #0x10]
0000000000351068	ldp	x24, x23, [sp], #0x40
000000000035106c	ret
```

### `ccScreen_MoleculeImpl::Enumerate_FE_Keys_Callback_2(void const*)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl28Enumerate_FE_Keys_Callback_2EPKv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000003520b0	sub	sp, sp, #0x60
00000000003520b4	stp	x24, x23, [sp, #0x20]
00000000003520b8	stp	x22, x21, [sp, #0x30]
00000000003520bc	stp	x20, x19, [sp, #0x40]
00000000003520c0	stp	x29, x30, [sp, #0x50]
00000000003520c4	add	x29, sp, #0x50
00000000003520c8	mov	x20, x1
00000000003520cc	mov	x19, x0
00000000003520d0	ldrb	w8, [x0, #0xb8]
00000000003520d4	cbz	w8, 0x352190
00000000003520d8	ldrb	w8, [x20, #0x18]
00000000003520dc	eor	w8, w8, #0x1
00000000003520e0	ldr	w9, [x20, #0x14]
00000000003520e4	sub	w8, w9, w8
00000000003520e8	mov	w9, #0x5
00000000003520ec	cmp	w8, #0x5
00000000003520f0	csel	w21, w8, w9, lt
00000000003520f4	ldrb	w8, [x20, #0x19]
00000000003520f8	lsl	w8, w8, #1
00000000003520fc	ldrb	w9, [x20, #0x10]
0000000000352100	orr	w10, w8, #0x10
0000000000352104	cmp	w9, #0x0
0000000000352108	csel	w8, w8, w10, eq
000000000035210c	ldr	w9, [x20, #0xc]
0000000000352110	orr	w10, w8, #0x4
0000000000352114	orr	w11, w8, #0x8
0000000000352118	cmp	w9, #0x2
000000000035211c	csel	w8, w8, w11, ne
0000000000352120	cmp	w9, #0x1
0000000000352124	csel	w22, w10, w8, eq
0000000000352128	ldrb	w8, [x19, #0xb9]
000000000035212c	cbz	w8, 0x3521b0
0000000000352130	ldr	x0, [x20]
0000000000352134	add	x23, sp, #0x8
0000000000352138	add	x8, sp, #0x8
000000000035213c	mov	x1, x20
0000000000352140	bl	__ZNK34FragmentEnvironmentScreenGenerator11Describe_FEERKNS_15OneFeCodePacketE
0000000000352144	ldr	w2, [x20, #0x8]
0000000000352148	ldrsb	w8, [sp, #0x1f]
000000000035214c	ldr	x9, [sp, #0x8]
0000000000352150	cmp	w8, #0x0
0000000000352154	csel	x3, x9, x23, lt
0000000000352158	mov	x0, x19
000000000035215c	mov	x1, x21
0000000000352160	mov	x4, x22
0000000000352164	bl	__ZN21ccScreen_MoleculeImpl8AddFEKeyEN10ScreenStat10StampTypesEjPKcj
0000000000352168	ldrsb	w8, [sp, #0x1f]
000000000035216c	tbz	w8, #0x1f, 0x352178
0000000000352170	ldr	x0, [sp, #0x8]
0000000000352174	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000352178	ldp	x29, x30, [sp, #0x50]
000000000035217c	ldp	x20, x19, [sp, #0x40]
0000000000352180	ldp	x22, x21, [sp, #0x30]
0000000000352184	ldp	x24, x23, [sp, #0x20]
0000000000352188	add	sp, sp, #0x60
000000000035218c	ret
0000000000352190	ldr	w1, [x20, #0x8]
0000000000352194	mov	x0, x19
0000000000352198	ldp	x29, x30, [sp, #0x50]
000000000035219c	ldp	x20, x19, [sp, #0x40]
00000000003521a0	ldp	x22, x21, [sp, #0x30]
00000000003521a4	ldp	x24, x23, [sp, #0x20]
00000000003521a8	add	sp, sp, #0x60
00000000003521ac	b	__ZN21ccScreen_MoleculeImpl8AddFEKeyEj
00000000003521b0	ldr	w2, [x20, #0x8]
00000000003521b4	mov	x0, x19
00000000003521b8	mov	x1, x21
00000000003521bc	mov	x3, #0x0
00000000003521c0	mov	x4, x22
00000000003521c4	ldp	x29, x30, [sp, #0x50]
00000000003521c8	ldp	x20, x19, [sp, #0x40]
00000000003521cc	ldp	x22, x21, [sp, #0x30]
00000000003521d0	ldp	x24, x23, [sp, #0x20]
00000000003521d4	add	sp, sp, #0x60
00000000003521d8	b	__ZN21ccScreen_MoleculeImpl8AddFEKeyEN10ScreenStat10StampTypesEjPKcj
00000000003521dc	mov	x19, x0
00000000003521e0	ldrsb	w8, [sp, #0x1f]
00000000003521e4	tbz	w8, #0x1f, 0x3521f0
00000000003521e8	ldr	x0, [sp, #0x8]
00000000003521ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003521f0	mov	x0, x19
00000000003521f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::Make_FE_Screen()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl14Make_FE_ScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
000000000034e46c	sub	sp, sp, #0x40
000000000034e470	stp	x20, x19, [sp, #0x20]
000000000034e474	stp	x29, x30, [sp, #0x30]
000000000034e478	add	x29, sp, #0x30
000000000034e47c	mov	x19, x0
000000000034e480	ldrb	w8, [x0, #0xad]
000000000034e484	cmp	w8, #0x0
000000000034e488	cset	w8, eq
000000000034e48c	lsl	w9, w8, #8
000000000034e490	ldrb	w10, [x0, #0xae]
000000000034e494	mov	w11, #0x2
000000000034e498	bfi	w11, w8, #8, #1
000000000034e49c	cmp	w10, #0x0
000000000034e4a0	csel	w8, w9, w11, eq
000000000034e4a4	ldr	w9, [x0, #0x58]
000000000034e4a8	cmp	w9, #0x20
000000000034e4ac	cset	w9, eq
000000000034e4b0	orr	w8, w8, w9
000000000034e4b4	ldrb	w9, [x0, #0xac]
000000000034e4b8	orr	w10, w8, #0x200
000000000034e4bc	cmp	w9, #0x0
000000000034e4c0	csel	w7, w8, w10, eq
000000000034e4c4	ldr	x1, [x0, #0x238]
000000000034e4c8	ldr	w2, [x0, #0x70]
000000000034e4cc	ldr	w3, [x0, #0xa8]
000000000034e4d0	ldr	w8, [x0, #0xb4]
000000000034e4d4	ldrh	w9, [x0, #0x5c]
000000000034e4d8	add	x10, x0, #0x240
000000000034e4dc	ldr	w11, [x0, #0x184]
000000000034e4e0	str	w11, [sp, #0x10]
000000000034e4e4	str	x10, [sp, #0x8]
000000000034e4e8	strh	w9, [sp, #0x4]
000000000034e4ec	str	w8, [sp]
000000000034e4f0	adrp	x5, 4 ; 0x352000
000000000034e4f4	add	x5, x5, #0x1f8
000000000034e4f8	add	x0, sp, #0x18
000000000034e4fc	mov	x4, #0x0
000000000034e500	mov	x6, x19
000000000034e504	bl	__ZN34FragmentEnvironmentScreenGeneratorC1ERK10ccMoleculeiN19ccEffectiveBondType5ThemeEPNSt3__16vectorIjNS5_9allocatorIjEEEEPFvPKvRKNS_15OneFeCodePacketEESC_jjtPKNS6_I10ccBondCodeNS7_ISI_EEEEi
000000000034e508	add	x0, sp, #0x18
000000000034e50c	bl	__ZN34FragmentEnvironmentScreenGenerator14Make_FE_ScreenEv
000000000034e510	add	x0, sp, #0x18
000000000034e514	bl	__ZNK34FragmentEnvironmentScreenGenerator8TimedOutEv
000000000034e518	mov	x20, x0
000000000034e51c	add	x1, x19, #0x188
000000000034e520	add	x2, x19, #0x1e0
000000000034e524	add	x0, sp, #0x18
000000000034e528	bl	__ZNK34FragmentEnvironmentScreenGenerator22GetOddAromaticAnalysisER5ccSetS1_
000000000034e52c	eor	w20, w20, #0x1
000000000034e530	ldrb	w8, [x19, #0xb8]
000000000034e534	cmp	w8, #0x0
000000000034e538	cset	w8, eq
000000000034e53c	orr	w8, w8, w20
000000000034e540	tbnz	w8, #0x0, 0x34e550
000000000034e544	ldr	x8, [x19, #0x178]
000000000034e548	mov	w9, #0x1
000000000034e54c	strb	w9, [x8, #0x272]
000000000034e550	add	x0, sp, #0x18
000000000034e554	bl	__ZN34FragmentEnvironmentScreenGeneratorD1Ev
000000000034e558	mov	x0, x20
000000000034e55c	ldp	x29, x30, [sp, #0x30]
000000000034e560	ldp	x20, x19, [sp, #0x20]
000000000034e564	add	sp, sp, #0x40
000000000034e568	ret
000000000034e56c	mov	x20, x0
000000000034e570	b	0x34e580
000000000034e574	mov	x20, x0
000000000034e578	add	x0, sp, #0x18
000000000034e57c	bl	__ZN34FragmentEnvironmentScreenGeneratorD1Ev
000000000034e580	mov	x0, x20
000000000034e584	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000034e588	ldrb	w8, [x19, #0xb8]
000000000034e58c	cbz	w8, 0x34e59c
000000000034e590	ldr	x8, [x19, #0x178]
000000000034e594	mov	w9, #0x1
000000000034e598	strb	w9, [x8, #0x272]
000000000034e59c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000034e5a0	mov	w20, #0x0
000000000034e5a4	b	0x34e558
```

### `ccScreen_MoleculeImpl::ccScreen_MoleculeImpl(ccScreen_MoleculeImpl const&)`

- **符号原名**：`__ZN21ccScreen_MoleculeImplC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
000000000034e024	stp	x24, x23, [sp, #-0x40]!
000000000034e028	stp	x22, x21, [sp, #0x10]
000000000034e02c	stp	x20, x19, [sp, #0x20]
000000000034e030	stp	x29, x30, [sp, #0x30]
000000000034e034	add	x29, sp, #0x30
000000000034e038	mov	x22, x1
000000000034e03c	mov	x19, x0
000000000034e040	bl	__ZN13ccScreen_ImplC2ERKS_
000000000034e044	adrp	x8, 1656 ; 0x9c6000
000000000034e048	add	x8, x8, #0x768
000000000034e04c	str	x8, [x0]
000000000034e050	ldr	w8, [x22, #0x184]
000000000034e054	str	w8, [x0, #0x184]
000000000034e058	add	x20, x0, #0x188
000000000034e05c	mov	x0, x20
000000000034e060	mov	w1, #-0x1
000000000034e064	bl	__ZN5ccSetC1Ei
000000000034e068	add	x21, x19, #0x1e0
000000000034e06c	mov	x0, x21
000000000034e070	mov	w1, #-0x1
000000000034e074	bl	__ZN5ccSetC1Ei
000000000034e078	add	x23, x19, #0x240
000000000034e07c	str	xzr, [x19, #0x250]
000000000034e080	movi.2d	v0, #0000000000000000
000000000034e084	str	q0, [x19, #0x240]
000000000034e088	ldr	x1, [x22, #0x240]
000000000034e08c	ldr	x2, [x22, #0x248]
000000000034e090	sub	x8, x2, x1
000000000034e094	asr	x3, x8, #2
000000000034e098	mov	x0, x23
000000000034e09c	bl	__ZNSt3__16vectorI10ccBondCodeNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000034e0a0	add	x24, x19, #0x258
000000000034e0a4	movi.2d	v0, #0000000000000000
000000000034e0a8	stp	q0, q0, [x24, #0x10]
000000000034e0ac	str	q0, [x24]
000000000034e0b0	ldr	x0, [x22, #0x238]
000000000034e0b4	mov	w1, #0x0
000000000034e0b8	bl	__ZNK10ccMolecule5CloneEj
000000000034e0bc	str	x0, [x19, #0x238]
000000000034e0c0	mov	x0, x19
000000000034e0c4	ldp	x29, x30, [sp, #0x30]
000000000034e0c8	ldp	x20, x19, [sp, #0x20]
000000000034e0cc	ldp	x22, x21, [sp, #0x10]
000000000034e0d0	ldp	x24, x23, [sp], #0x40
000000000034e0d4	ret
000000000034e0d8	mov	x22, x0
000000000034e0dc	ldr	x0, [x19, #0x270]
000000000034e0e0	cbz	x0, 0x34e0ec
000000000034e0e4	str	x0, [x19, #0x278]
000000000034e0e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034e0ec	ldr	x0, [x24]
000000000034e0f0	cbz	x0, 0x34e0fc
000000000034e0f4	str	x0, [x19, #0x260]
000000000034e0f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034e0fc	ldr	x0, [x23]
000000000034e100	cbz	x0, 0x34e114
000000000034e104	str	x0, [x19, #0x248]
000000000034e108	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034e10c	b	0x34e114
000000000034e110	mov	x22, x0
000000000034e114	mov	x0, x21
000000000034e118	bl	__ZN5ccSetD1Ev
000000000034e11c	b	0x34e124
000000000034e120	mov	x22, x0
000000000034e124	mov	x0, x20
000000000034e128	bl	__ZN5ccSetD1Ev
000000000034e12c	b	0x34e134
000000000034e130	mov	x22, x0
000000000034e134	mov	x0, x19
000000000034e138	bl	__ZN13ccScreen_ImplD2Ev
000000000034e13c	mov	x0, x22
000000000034e140	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::AddFEKey(ScreenStat::StampTypes, unsigned int, char const*, unsigned int)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl8AddFEKeyEN10ScreenStat10StampTypesEjPKcj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
0000000000351f34	sub	sp, sp, #0x70
0000000000351f38	stp	x24, x23, [sp, #0x30]
0000000000351f3c	stp	x22, x21, [sp, #0x40]
0000000000351f40	stp	x20, x19, [sp, #0x50]
0000000000351f44	stp	x29, x30, [sp, #0x60]
0000000000351f48	add	x29, sp, #0x60
0000000000351f4c	mov	x20, x2
0000000000351f50	mov	x19, x0
0000000000351f54	ldrb	w8, [x0, #0xb8]
0000000000351f58	cbz	w8, 0x352014
0000000000351f5c	mov	x23, x4
0000000000351f60	mov	x22, x3
0000000000351f64	mov	x21, x1
0000000000351f68	add	x24, x19, #0x58
0000000000351f6c	ldr	w2, [x19, #0x68]
0000000000351f70	mov	x0, x19
0000000000351f74	mov	x1, x20
0000000000351f78	bl	__ZN13ccScreen_Impl4HashEjj
0000000000351f7c	mov	x4, x0
0000000000351f80	ldr	x8, [x19, #0x178]
0000000000351f84	add	x8, x8, w21, sxtw #3
0000000000351f88	ldr	x9, [x8, #0x220]
0000000000351f8c	add	x9, x9, #0x1
0000000000351f90	str	x9, [x8, #0x220]
0000000000351f94	ldrb	w8, [x19, #0xae]
0000000000351f98	orr	w8, w8, w23
0000000000351f9c	ldrb	w9, [x19, #0xb9]
0000000000351fa0	cmp	w9, #0x0
0000000000351fa4	csel	x7, xzr, x22, eq
0000000000351fa8	str	w8, [sp]
0000000000351fac	add	x22, sp, #0x8
0000000000351fb0	add	x0, sp, #0x8
0000000000351fb4	mov	w1, #0x1
0000000000351fb8	mov	x2, x21
0000000000351fbc	mov	x3, x20
0000000000351fc0	mov	w5, #-0x1
0000000000351fc4	mov	w6, #-0x1
0000000000351fc8	bl	__ZN10ScreenStat11KeyAndValueC2EN16ScreenParameters11SegmentTypeENS_10StampTypesEjiiiPKcj
0000000000351fcc	ldr	w1, [sp, #0x8]
0000000000351fd0	ldr	w2, [sp, #0x14]
0000000000351fd4	add	x3, x22, #0x10
0000000000351fd8	mov	x0, x24
0000000000351fdc	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
0000000000351fe0	str	w0, [sp, #0x1c]
0000000000351fe4	add	x20, sp, #0x8
0000000000351fe8	add	x1, sp, #0x8
0000000000351fec	mov	x0, x19
0000000000351ff0	bl	__ZN13ccScreen_Impl8Stamp_kvERN10ScreenStat11KeyAndValueE
0000000000351ff4	add	x0, x20, #0x18
0000000000351ff8	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
0000000000351ffc	ldp	x29, x30, [sp, #0x60]
0000000000352000	ldp	x20, x19, [sp, #0x50]
0000000000352004	ldp	x22, x21, [sp, #0x40]
0000000000352008	ldp	x24, x23, [sp, #0x30]
000000000035200c	add	sp, sp, #0x70
0000000000352010	ret
0000000000352014	mov	x0, x19
0000000000352018	mov	x1, x20
000000000035201c	ldp	x29, x30, [sp, #0x60]
0000000000352020	ldp	x20, x19, [sp, #0x50]
0000000000352024	ldp	x22, x21, [sp, #0x40]
0000000000352028	ldp	x24, x23, [sp, #0x30]
000000000035202c	add	sp, sp, #0x70
0000000000352030	b	__ZN21ccScreen_MoleculeImpl8AddFEKeyEj
0000000000352034	mov	x19, x0
0000000000352038	add	x0, x22, #0x18
000000000035203c	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
0000000000352040	mov	x0, x19
0000000000352044	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::Imprint3dKey(ScreenStat::StampTypes, unsigned int, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const*)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl12Imprint3dKeyEN10ScreenStat10StampTypesEjiPKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
000000000011e9b8	sub	sp, sp, #0x80
000000000011e9bc	stp	x26, x25, [sp, #0x30]
000000000011e9c0	stp	x24, x23, [sp, #0x40]
000000000011e9c4	stp	x22, x21, [sp, #0x50]
000000000011e9c8	stp	x20, x19, [sp, #0x60]
000000000011e9cc	stp	x29, x30, [sp, #0x70]
000000000011e9d0	add	x29, sp, #0x70
000000000011e9d4	mov	x20, x4
000000000011e9d8	mov	x21, x3
000000000011e9dc	mov	x22, x2
000000000011e9e0	mov	x23, x1
000000000011e9e4	mov	x19, x0
000000000011e9e8	add	x0, x0, #0x58
000000000011e9ec	mov	w1, #0x1
000000000011e9f0	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
000000000011e9f4	add	w24, w21, w0, lsl #3
000000000011e9f8	ldrb	w8, [x19, #0xac]
000000000011e9fc	cbz	w8, 0x11ea10
000000000011ea00	ldr	x8, [x19, #0x20]
000000000011ea04	sub	x0, x8, #0x58
000000000011ea08	mov	x1, x21
000000000011ea0c	b	0x11ea18
000000000011ea10	add	x0, x19, #0xc0
000000000011ea14	mov	x1, x24
000000000011ea18	mov	w2, #0x1
000000000011ea1c	bl	__ZN5ccSet6SetMemEib
000000000011ea20	ldrb	w8, [x19, #0xb8]
000000000011ea24	cbz	w8, 0x11ea94
000000000011ea28	ldr	x8, [x19, #0x178]
000000000011ea2c	add	x8, x8, w23, sxtw #3
000000000011ea30	ldr	x9, [x8, #0x220]
000000000011ea34	add	x9, x9, #0x1
000000000011ea38	str	x9, [x8, #0x220]
000000000011ea3c	cmp	w23, #0x7
000000000011ea40	mov	w8, #0x3
000000000011ea44	cinc	w1, w8, ne
000000000011ea48	cbz	x20, 0x11ea58
000000000011ea4c	ldrsb	w8, [x20, #0x17]
000000000011ea50	tbz	w8, #0x1f, 0x11ea58
000000000011ea54	ldr	x20, [x20]
000000000011ea58	str	wzr, [sp]
000000000011ea5c	add	x25, sp, #0x8
000000000011ea60	add	x0, sp, #0x8
000000000011ea64	mov	x2, x23
000000000011ea68	mov	x3, x22
000000000011ea6c	mov	x4, x21
000000000011ea70	mov	x5, x24
000000000011ea74	mov	x6, x24
000000000011ea78	mov	x7, x20
000000000011ea7c	bl	__ZN10ScreenStat11KeyAndValueC1EN16ScreenParameters11SegmentTypeENS_10StampTypesEjiiiPKcj
000000000011ea80	ldr	x0, [x19, #0x178]
000000000011ea84	add	x1, sp, #0x8
000000000011ea88	bl	__ZN10ScreenStat11ReportStampERNS_11KeyAndValueE
000000000011ea8c	add	x0, x25, #0x18
000000000011ea90	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
000000000011ea94	ldp	x29, x30, [sp, #0x70]
000000000011ea98	ldp	x20, x19, [sp, #0x60]
000000000011ea9c	ldp	x22, x21, [sp, #0x50]
000000000011eaa0	ldp	x24, x23, [sp, #0x40]
000000000011eaa4	ldp	x26, x25, [sp, #0x30]
000000000011eaa8	add	sp, sp, #0x80
000000000011eaac	ret
000000000011eab0	mov	x19, x0
000000000011eab4	add	x0, x25, #0x18
000000000011eab8	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
000000000011eabc	mov	x0, x19
000000000011eac0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::MakeMeAScreen_core()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl18MakeMeAScreen_coreEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
000000000034e390	sub	sp, sp, #0x80
000000000034e394	stp	x20, x19, [sp, #0x60]
000000000034e398	stp	x29, x30, [sp, #0x70]
000000000034e39c	add	x29, sp, #0x70
000000000034e3a0	mov	x19, x0
000000000034e3a4	ldr	w8, [x0, #0x68]
000000000034e3a8	cmp	w8, #0x1
000000000034e3ac	b.lt	0x34e400
000000000034e3b0	ldr	x0, [x19, #0x238]
000000000034e3b4	add	x1, x19, #0x258
000000000034e3b8	add	x2, x19, #0x270
000000000034e3bc	ldr	w3, [x19, #0xb0]
000000000034e3c0	add	x8, sp, #0x8
000000000034e3c4	bl	__Z16ccCountHydrogensRK10ccMoleculeRNSt3__16vectorIiNS2_9allocatorIiEEEES7_j
000000000034e3c8	add	x0, sp, #0x8
000000000034e3cc	bl	__ZN5ccSetD1Ev
000000000034e3d0	mov	x0, x19
000000000034e3d4	bl	__ZN21ccScreen_MoleculeImpl14Make_FE_ScreenEv
000000000034e3d8	cbz	w0, 0x34e3f4
000000000034e3dc	ldrh	w8, [x19, #0x5c]
000000000034e3e0	mov	x0, x19
000000000034e3e4	cmp	w8, #0x4f
000000000034e3e8	b.ne	0x34e3fc
000000000034e3ec	bl	__ZN21ccScreen_MoleculeImpl18Make_Spotty_ScreenEv
000000000034e3f0	tbnz	w0, #0x0, 0x34e400
000000000034e3f4	mov	w20, #0x0
000000000034e3f8	b	0x34e458
000000000034e3fc	bl	__ZN21ccScreen_MoleculeImpl20Make_Branched_ScreenEv
000000000034e400	ldrb	w8, [x19, #0x50]
000000000034e404	tbnz	w8, #0x0, 0x34e454
000000000034e408	strh	wzr, [sp, #0x6]
000000000034e40c	ldr	x1, [x19, #0x238]
000000000034e410	add	x2, sp, #0x7
000000000034e414	add	x3, sp, #0x6
000000000034e418	mov	x0, x19
000000000034e41c	bl	__ZN13ccScreen_Impl15Make_ARI_ScreenERK20ccMoleculeOrReactionRbS3_
000000000034e420	mov	x0, x19
000000000034e424	bl	__ZN21ccScreen_MoleculeImpl18Make_Charge_ScreenEv
000000000034e428	mov	x0, x19
000000000034e42c	bl	__ZN21ccScreen_MoleculeImpl19Make_ElmType_ScreenEv
000000000034e430	mov	x0, x19
000000000034e434	bl	__ZN21ccScreen_MoleculeImpl17Make_Alkyl_ScreenEv
000000000034e438	mov	x20, x0
000000000034e43c	cbz	w0, 0x34e458
000000000034e440	ldrb	w1, [sp, #0x7]
000000000034e444	ldrb	w2, [sp, #0x6]
000000000034e448	mov	x0, x19
000000000034e44c	bl	__ZN21ccScreen_MoleculeImpl19Make_Benzene_ScreenEbb
000000000034e450	b	0x34e458
000000000034e454	mov	w20, #0x1
000000000034e458	mov	x0, x20
000000000034e45c	ldp	x29, x30, [sp, #0x70]
000000000034e460	ldp	x20, x19, [sp, #0x60]
000000000034e464	add	sp, sp, #0x80
000000000034e468	ret
```

### `ccScreen_MoleculeImpl::HasHighlyCondensedRings() const`

- **符号原名**：`__ZNK21ccScreen_MoleculeImpl23HasHighlyCondensedRingsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000353be8	stp	x22, x21, [sp, #-0x30]!
0000000000353bec	stp	x20, x19, [sp, #0x10]
0000000000353bf0	stp	x29, x30, [sp, #0x20]
0000000000353bf4	add	x29, sp, #0x20
0000000000353bf8	mov	x19, x0
0000000000353bfc	add	x21, x0, #0x58
0000000000353c00	mov	x0, x21
0000000000353c04	mov	w1, #0x1b
0000000000353c08	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
0000000000353c0c	mov	x2, x0
0000000000353c10	mov	x0, x21
0000000000353c14	mov	w1, #0x0
0000000000353c18	mov	x3, #0x0
0000000000353c1c	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
0000000000353c20	mov	x20, x0
0000000000353c24	mov	x0, x21
0000000000353c28	mov	w1, #0x24
0000000000353c2c	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
0000000000353c30	mov	x2, x0
0000000000353c34	mov	x0, x21
0000000000353c38	mov	w1, #0x0
0000000000353c3c	mov	x3, #0x0
0000000000353c40	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
0000000000353c44	tbnz	w0, #0x1f, 0x353c60
0000000000353c48	mov	x1, x0
0000000000353c4c	add	x0, x19, #0xc0
0000000000353c50	bl	__ZNK5ccSet5IsMemEi
0000000000353c54	tbz	w0, #0x0, 0x353c60
0000000000353c58	mov	w0, #0x1
0000000000353c5c	b	0x353c80
0000000000353c60	tbnz	w20, #0x1f, 0x353c74
0000000000353c64	add	x0, x19, #0xc0
0000000000353c68	mov	x1, x20
0000000000353c6c	bl	__ZNK5ccSet5IsMemEi
0000000000353c70	cbz	w0, 0x353c7c
0000000000353c74	mov	w0, #0x0
0000000000353c78	b	0x353c80
0000000000353c7c	mov	w0, #-0x1
0000000000353c80	ldp	x29, x30, [sp, #0x20]
0000000000353c84	ldp	x20, x19, [sp, #0x10]
0000000000353c88	ldp	x22, x21, [sp], #0x30
0000000000353c8c	ret
```

### `ccScreen_MoleculeImpl::Make3dAngleScreen_OneShot(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl25Make3dAngleScreen_OneShotERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_S6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000011e718	stp	x22, x21, [sp, #-0x30]!
000000000011e71c	stp	x20, x19, [sp, #0x10]
000000000011e720	stp	x29, x30, [sp, #0x20]
000000000011e724	add	x29, sp, #0x20
000000000011e728	ldrh	w8, [x1, #0x4]
000000000011e72c	ldrh	w9, [x2, #0x4]
000000000011e730	ldrh	w10, [x3, #0x4]
000000000011e734	cmp	w8, #0x0
000000000011e738	ccmp	w9, #0x0, #0x4, ne
000000000011e73c	ccmp	w10, #0x0, #0x4, ne
000000000011e740	b.ne	0x11e754
000000000011e744	ldp	x29, x30, [sp, #0x20]
000000000011e748	ldp	x20, x19, [sp, #0x10]
000000000011e74c	ldp	x22, x21, [sp], #0x30
000000000011e750	ret
000000000011e754	mov	x19, x3
000000000011e758	mov	x20, x2
000000000011e75c	mov	x21, x1
000000000011e760	mov	x22, x0
000000000011e764	add	x0, x1, #0x8
000000000011e768	add	x1, x2, #0x8
000000000011e76c	add	x2, x3, #0x8
000000000011e770	bl	__Z15ccAtoAtoA_AngleRK9ccPoint3DS1_S1_
000000000011e774	ldr	d1, [x22, #0x98]
000000000011e778	fdiv	d0, d0, d1
000000000011e77c	fcmp	d0, #0.0
000000000011e780	fmov	d1, #-0.50000000
000000000011e784	fmov	d2, #0.50000000
000000000011e788	fcsel	d1, d2, d1, gt
000000000011e78c	fadd	d0, d0, d1
000000000011e790	fcvtzs	w4, d0
000000000011e794	mov	x0, x22
000000000011e798	mov	x1, x21
000000000011e79c	mov	x2, x20
000000000011e7a0	mov	x3, x19
000000000011e7a4	ldp	x29, x30, [sp, #0x20]
000000000011e7a8	ldp	x20, x19, [sp, #0x10]
000000000011e7ac	ldp	x22, x21, [sp], #0x30
000000000011e7b0	b	__ZN21ccScreen_MoleculeImpl19Make3dAngleScreen_XERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_S6_i
```

### `ccScreen_MoleculeImpl::ComputeBondTypes()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl16ComputeBondTypesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
000000000034d730	sub	sp, sp, #0x40
000000000034d734	stp	x20, x19, [sp, #0x20]
000000000034d738	stp	x29, x30, [sp, #0x30]
000000000034d73c	add	x29, sp, #0x30
000000000034d740	mov	x19, x0
000000000034d744	stp	xzr, xzr, [sp, #0x8]
000000000034d748	str	xzr, [sp, #0x18]
000000000034d74c	ldr	x1, [x0, #0x238]
000000000034d750	ldr	w2, [x0, #0xa8]
000000000034d754	add	x0, sp, #0x8
000000000034d758	bl	__ZN19ccEffectiveBondType7ComputeERK10ccMoleculeNS_5ThemeE
000000000034d75c	ldr	x0, [x19, #0x240]
000000000034d760	ldur	q0, [sp, #0x8]
000000000034d764	str	q0, [x19, #0x240]
000000000034d768	ldr	x8, [x19, #0x250]
000000000034d76c	ldr	x9, [sp, #0x18]
000000000034d770	str	x9, [x19, #0x250]
000000000034d774	str	x0, [sp, #0x8]
000000000034d778	str	x8, [sp, #0x18]
000000000034d77c	cbz	x0, 0x34d788
000000000034d780	str	x0, [sp, #0x10]
000000000034d784	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034d788	ldp	x29, x30, [sp, #0x30]
000000000034d78c	ldp	x20, x19, [sp, #0x20]
000000000034d790	add	sp, sp, #0x40
000000000034d794	ret
000000000034d798	mov	x19, x0
000000000034d79c	ldr	x0, [sp, #0x8]
000000000034d7a0	cbz	x0, 0x34d7ac
000000000034d7a4	str	x0, [sp, #0x10]
000000000034d7a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034d7ac	mov	x0, x19
000000000034d7b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::~ccScreen_MoleculeImpl()`

- **符号原名**：`__ZN21ccScreen_MoleculeImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000034dcb8	stp	x20, x19, [sp, #-0x20]!
000000000034dcbc	stp	x29, x30, [sp, #0x10]
000000000034dcc0	add	x29, sp, #0x10
000000000034dcc4	mov	x19, x0
000000000034dcc8	adrp	x8, 1657 ; 0x9c6000
000000000034dccc	add	x8, x8, #0x768
000000000034dcd0	str	x8, [x0]
000000000034dcd4	ldr	x0, [x0, #0x238]
000000000034dcd8	cbz	x0, 0x34dce8
000000000034dcdc	ldr	x8, [x0]
000000000034dce0	ldr	x8, [x8, #0x8]
000000000034dce4	blr	x8
000000000034dce8	ldr	x0, [x19, #0x270]
000000000034dcec	cbz	x0, 0x34dcf8
000000000034dcf0	str	x0, [x19, #0x278]
000000000034dcf4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034dcf8	ldr	x0, [x19, #0x258]
000000000034dcfc	cbz	x0, 0x34dd08
000000000034dd00	str	x0, [x19, #0x260]
000000000034dd04	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034dd08	ldr	x0, [x19, #0x240]
000000000034dd0c	cbz	x0, 0x34dd18
000000000034dd10	str	x0, [x19, #0x248]
000000000034dd14	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034dd18	add	x0, x19, #0x1e0
000000000034dd1c	bl	__ZN5ccSetD1Ev
000000000034dd20	add	x0, x19, #0x188
000000000034dd24	bl	__ZN5ccSetD1Ev
000000000034dd28	mov	x0, x19
000000000034dd2c	ldp	x29, x30, [sp, #0x10]
000000000034dd30	ldp	x20, x19, [sp], #0x20
000000000034dd34	b	__ZN13ccScreen_ImplD2Ev
```

### `ccScreen_MoleculeImpl::Make3dDistanceScreen_Oneshot(std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&, std::__1::pair<std::__1::pair<int, unsigned short>, ccPoint3D> const&)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl28Make3dDistanceScreen_OneshotERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000011e6b0	ldrh	w8, [x1, #0x4]
000000000011e6b4	ldrh	w9, [x2, #0x4]
000000000011e6b8	cmp	w8, #0x0
000000000011e6bc	ccmp	w9, #0x0, #0x4, ne
000000000011e6c0	b.ne	0x11e6c8
000000000011e6c4	ret
000000000011e6c8	ldp	d0, d1, [x1, #0x8]
000000000011e6cc	ldp	d2, d3, [x2, #0x8]
000000000011e6d0	fsub	d0, d0, d2
000000000011e6d4	fsub	d1, d1, d3
000000000011e6d8	ldr	d2, [x1, #0x18]
000000000011e6dc	ldr	d3, [x2, #0x18]
000000000011e6e0	fsub	d2, d2, d3
000000000011e6e4	fmul	d1, d1, d1
000000000011e6e8	fmadd	d0, d0, d0, d1
000000000011e6ec	fmadd	d0, d2, d2, d0
000000000011e6f0	fsqrt	d0, d0
000000000011e6f4	ldr	d1, [x0, #0xa0]
000000000011e6f8	fdiv	d0, d0, d1
000000000011e6fc	fcmp	d0, #0.0
000000000011e700	fmov	d1, #-0.50000000
000000000011e704	fmov	d2, #0.50000000
000000000011e708	fcsel	d1, d2, d1, gt
000000000011e70c	fadd	d0, d0, d1
000000000011e710	fcvtzs	w3, d0
000000000011e714	b	__ZN21ccScreen_MoleculeImpl22Make3dDistanceScreen_XERKNSt3__14pairINS1_IitEE9ccPoint3DEES6_i
```

### `ccScreen_MoleculeImpl::IsOpenValence() const`

- **符号原名**：`__ZNK21ccScreen_MoleculeImpl13IsOpenValenceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000034e1cc	ldr	w9, [x0, #0x30]
000000000034e1d0	mov	w10, #0x9
000000000034e1d4	tst	w9, w10
000000000034e1d8	b.eq	0x34e22c
000000000034e1dc	mov	x8, x0
000000000034e1e0	ldrb	w10, [x0, #0xae]
000000000034e1e4	mov	w0, #0x1
000000000034e1e8	cbnz	w10, 0x34e228
000000000034e1ec	mov	w10, #0x201
000000000034e1f0	and	w10, w9, w10
000000000034e1f4	cmp	w10, #0x200
000000000034e1f8	b.eq	0x34e228
000000000034e1fc	mov	w10, #0x101
000000000034e200	and	w10, w9, w10
000000000034e204	cmp	w10, #0x100
000000000034e208	b.eq	0x34e228
000000000034e20c	mov	w10, #0x401
000000000034e210	and	w9, w9, w10
000000000034e214	cmp	w9, #0x400
000000000034e218	b.eq	0x34e228
000000000034e21c	ldr	x8, [x8, #0x238]
000000000034e220	ldrb	w8, [x8, #0x30]
000000000034e224	ubfx	w0, w8, #2, #1
000000000034e228	ret
000000000034e22c	mov	w0, #0x1
000000000034e230	ret
```

### `ccScreen_MoleculeImpl::HasBridgedRings() const`

- **符号原名**：`__ZNK21ccScreen_MoleculeImpl15HasBridgedRingsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000353b84	stp	x20, x19, [sp, #-0x20]!
0000000000353b88	stp	x29, x30, [sp, #0x10]
0000000000353b8c	add	x29, sp, #0x10
0000000000353b90	mov	x19, x0
0000000000353b94	add	x20, x0, #0x58
0000000000353b98	mov	x0, x20
0000000000353b9c	mov	w1, #0x23
0000000000353ba0	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
0000000000353ba4	mov	x2, x0
0000000000353ba8	mov	x0, x20
0000000000353bac	mov	w1, #0x0
0000000000353bb0	mov	x3, #0x0
0000000000353bb4	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
0000000000353bb8	tbnz	w0, #0x1f, 0x353bd8
0000000000353bbc	mov	x1, x0
0000000000353bc0	add	x0, x19, #0xc0
0000000000353bc4	bl	__ZNK5ccSet5IsMemEi
0000000000353bc8	cmp	w0, #0x0
0000000000353bcc	mov	w8, #0x1
0000000000353bd0	cneg	w0, w8, eq
0000000000353bd4	b	0x353bdc
0000000000353bd8	mov	w0, #0x0
0000000000353bdc	ldp	x29, x30, [sp, #0x10]
0000000000353be0	ldp	x20, x19, [sp], #0x20
0000000000353be4	ret
```

### `ccScreen_MoleculeImpl::AddFEKey(unsigned int)`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl8AddFEKeyEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000352048	stp	x20, x19, [sp, #-0x20]!
000000000035204c	stp	x29, x30, [sp, #0x10]
0000000000352050	add	x29, sp, #0x10
0000000000352054	mov	x19, x0
0000000000352058	add	x20, x0, #0x58
000000000035205c	ldr	w2, [x0, #0x68]
0000000000352060	bl	__ZN13ccScreen_Impl4HashEjj
0000000000352064	mov	x2, x0
0000000000352068	mov	x0, x20
000000000035206c	mov	w1, #0x1
0000000000352070	mov	x3, #0x0
0000000000352074	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
0000000000352078	cmn	w0, #0x1
000000000035207c	b.eq	0x352098
0000000000352080	mov	x1, x0
0000000000352084	add	x0, x19, #0xc0
0000000000352088	mov	w2, #0x1
000000000035208c	ldp	x29, x30, [sp, #0x10]
0000000000352090	ldp	x20, x19, [sp], #0x20
0000000000352094	b	__ZN5ccSet6SetMemEib
0000000000352098	ldp	x29, x30, [sp, #0x10]
000000000035209c	ldp	x20, x19, [sp], #0x20
00000000003520a0	ret
```

### `ccScreen_MoleculeImpl::StartNew3dFacet()`

- **符号原名**：`__ZN21ccScreen_MoleculeImpl15StartNew3dFacetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000011e824	sub	sp, sp, #0x80
000000000011e828	stp	x20, x19, [sp, #0x60]
000000000011e82c	stp	x29, x30, [sp, #0x70]
000000000011e830	add	x29, sp, #0x70
000000000011e834	add	x19, x0, #0x18
000000000011e838	ldr	w1, [x0, #0x8c]
000000000011e83c	add	x0, sp, #0x8
000000000011e840	bl	__ZN5ccSetC1Ei
000000000011e844	add	x1, sp, #0x8
000000000011e848	mov	x0, x19
000000000011e84c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000011e850	add	x0, sp, #0x8
000000000011e854	bl	__ZN5ccSetD1Ev
000000000011e858	ldp	x29, x30, [sp, #0x70]
000000000011e85c	ldp	x20, x19, [sp, #0x60]
000000000011e860	add	sp, sp, #0x80
000000000011e864	ret
000000000011e868	mov	x19, x0
000000000011e86c	add	x0, sp, #0x8
000000000011e870	bl	__ZN5ccSetD1Ev
000000000011e874	mov	x0, x19
000000000011e878	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::Clone() const`

- **符号原名**：`__ZNK21ccScreen_MoleculeImpl5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000356638	stp	x20, x19, [sp, #-0x20]!
000000000035663c	stp	x29, x30, [sp, #0x10]
0000000000356640	add	x29, sp, #0x10
0000000000356644	mov	x20, x0
0000000000356648	mov	w0, #0x288
000000000035664c	bl	0x889298 ; symbol stub for: __Znwm
0000000000356650	mov	x19, x0
0000000000356654	mov	x1, x20
0000000000356658	bl	__ZN21ccScreen_MoleculeImplC2ERKS_
000000000035665c	mov	x0, x19
0000000000356660	ldp	x29, x30, [sp, #0x10]
0000000000356664	ldp	x20, x19, [sp], #0x20
0000000000356668	ret
000000000035666c	mov	x20, x0
0000000000356670	mov	x0, x19
0000000000356674	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000356678	mov	x0, x20
000000000035667c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_MoleculeImpl::AType(int) const`

- **符号原名**：`__ZNK21ccScreen_MoleculeImpl5ATypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000034e148	stp	x29, x30, [sp, #-0x10]!
000000000034e14c	mov	x29, sp
000000000034e150	ldr	x0, [x0, #0x238]
000000000034e154	ldr	x8, [x0]
000000000034e158	ldr	x8, [x8, #0x198]
000000000034e15c	blr	x8
000000000034e160	ldr	w0, [x0, #0x14]
000000000034e164	ldp	x29, x30, [sp], #0x10
000000000034e168	ret
```

### `ccScreen_MoleculeImpl::~ccScreen_MoleculeImpl()`

- **符号原名**：`__ZN21ccScreen_MoleculeImplD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000034dd3c	stp	x29, x30, [sp, #-0x10]!
000000000034dd40	mov	x29, sp
000000000034dd44	bl	__ZN21ccScreen_MoleculeImplD2Ev
000000000034dd48	ldp	x29, x30, [sp], #0x10
000000000034dd4c	b	0x889280 ; symbol stub for: __ZdlPv
```


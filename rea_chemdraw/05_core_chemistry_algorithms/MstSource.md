# 类反汇编规范：`MstSource`

- **所属子系统**：`05_core_chemistry_algorithms`
- **二进制来源**：`CoreChemistry`
- **方法总数**：72

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MstSource::UseMStg(ccAbasTargetInfo const&, ccSearchOptions const&, bool)` | 846 | Complex |
| `MstSource::JoiningBonds(ccSet const&) const` | 79 | Complex |
| `MstSource::GetComponentOfAtom(int) const` | 31 | Medium |
| `MstSource::GetAtomsInAtomsComponent(int) const` | 34 | Complex |
| `MstSource::AtomsWithMultipleBonds() const` | 62 | Complex |
| `MstSource::HasChiralFlag() const` | 4 | Trivial/Inline |
| `MstSource::FindBond(int, int) const` | 2 | Trivial/Inline |
| `MstSource::AIsInRing(int) const` | 5 | Medium |
| `MstSource::BIsInRing(int) const` | 5 | Medium |
| `MstSource::BIsAromatic(int) const` | 5 | Medium |
| `MstSource::GetCyclicallyAlternatingBonds() const` | 3 | Trivial/Inline |
| `MstSource::HasAStereo() const` | 4 | Trivial/Inline |
| `MstSource::HasBStereo() const` | 4 | Trivial/Inline |
| `MstSource::GetAtm1(int) const` | 4 | Trivial/Inline |
| `MstSource::GetAtm2(int) const` | 4 | Trivial/Inline |
| `MstSource::GetMappedAtom(int) const` | 4 | Trivial/Inline |
| `MstSource::Alpha_AA(int) const` | 3 | Trivial/Inline |
| `MstSource::Alpha_AB(int) const` | 3 | Trivial/Inline |
| `MstSource::Path_AA(int, ccSet const&) const` | 2 | Trivial/Inline |
| `MstSource::Path_BB(int, ccSet const&) const` | 2 | Trivial/Inline |
| `MstSource::AType(int) const` | 4 | Trivial/Inline |
| `MstSource::ACharge(int) const` | 4 | Trivial/Inline |
| `MstSource::Natch(int) const` | 15 | Medium |
| `MstSource::Aatch(int, int) const` | 11 | Medium |
| `MstSource::BType(int) const` | 4 | Trivial/Inline |
| `MstSource::GetRadical(int) const` | 4 | Trivial/Inline |
| `MstSource::Isotope(int) const` | 5 | Medium |
| `MstSource::GetIsotopicAbundance(int) const` | 5 | Medium |
| `MstSource::GetAtomsStereo_ST(int) const` | 2 | Trivial/Inline |
| `MstSource::GetBondsStereo_ST(int) const` | 2 | Trivial/Inline |
| `MstSource::GetBondsStereo_GS(int) const` | 2 | Trivial/Inline |
| `MstSource::GetBGStereo(int) const` | 4 | Trivial/Inline |
| `MstSource::GetEnhancedStereoType(int) const` | 35 | Complex |
| `MstSource::GetEnhancedStereoGroupNum(int) const` | 35 | Complex |
| `MstSource::GetValence(int) const` | 2 | Trivial/Inline |
| `MstSource::GetLabel(int) const` | 21 | Medium |
| `MstSource::GetAtomsFlexTypes(int) const` | 5 | Medium |
| `MstSource::GetBondsFlexTypes(int) const` | 5 | Medium |
| `MstSource::GetCoordinates(int) const` | 2 | Trivial/Inline |
| `MstSource::IsSimpleHydrogen(int) const` | 40 | Complex |
| `MstSource::GetAtomsObjectType(int) const` | 4 | Trivial/Inline |
| `MstSource::IsVariableAtom(int) const` | 2 | Trivial/Inline |
| `MstSource::AreAtomsFeatureless(std::__1::vector<int, std::__1::allocator<int>>&) const` | 2 | Trivial/Inline |
| `MstSource::LinkNodeRepeatCount(int) const` | 2 | Trivial/Inline |
| `MstSource::GetRingBondCount(int) const` | 2 | Trivial/Inline |
| `MstSource::GetSubCountRange(int) const` | 7 | Medium |
| `MstSource::GetHCountRange(int) const` | 7 | Medium |
| `MstSource::GetUnsaturation(int) const` | 11 | Medium |
| `MstSource::GetBondTopology(int) const` | 11 | Medium |
| `MstSource::Get3dConstraints() const` | 3 | Trivial/Inline |
| `MstSource::GetTautomericRegions() const` | 3 | Trivial/Inline |
| `MstSource::GetMoleculeProperties() const` | 3 | Trivial/Inline |
| `MstSource::GetSymmetricallyRedundantAtoms() const` | 3 | Trivial/Inline |
| `MstSource::IsRxn() const` | 3 | Trivial/Inline |
| `MstSource::NumFrags() const` | 2 | Trivial/Inline |
| `MstSource::HasStoichiometry() const` | 2 | Trivial/Inline |
| `MstSource::GetStoichiometryOfAtom(int) const` | 2 | Trivial/Inline |
| `MstSource::ProduceMoleculeOrReaction() const` | 12 | Medium |
| `MstSource::GetTargetVersion() const` | 3 | Trivial/Inline |
| `MstSource::TotalNumHydrogens(int) const` | 5 | Medium |
| `MstSource::NumImplicitHydrogens(int) const` | 2 | Trivial/Inline |
| `MstSource::SuppressStereoScreens() const` | 9 | Medium |
| `MstSource::IsAromatic(int) const` | 5 | Medium |
| `MstSource::IsPolymerBead(int) const` | 44 | Complex |
| `MstSource::IsEWG(int) const` | 5 | Medium |
| `MstSource::IsEDG(int) const` | 5 | Medium |
| `MstSource::IsAlkyl(int, int) const` | 3 | Trivial/Inline |
| `MstSource::IsAliphatic(int, int) const` | 3 | Trivial/Inline |
| `MstSource::~MstSource()` | 1 | Trivial/Inline |
| `MstSource::~MstSource()` | 5 | Medium |
| `MstSource::MstSource()` | 23 | Medium |
| `MstSource::~MstSource()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MstSource::UseMStg(ccAbasTargetInfo const&, ccSearchOptions const&, bool)`

- **符号原名**：`__ZN9MstSource7UseMStgERK16ccAbasTargetInfoRK15ccSearchOptionsb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：846 行

```asm
00000000005f17f0	stp	x28, x27, [sp, #-0x60]!
00000000005f17f4	stp	x26, x25, [sp, #0x10]
00000000005f17f8	stp	x24, x23, [sp, #0x20]
00000000005f17fc	stp	x22, x21, [sp, #0x30]
00000000005f1800	stp	x20, x19, [sp, #0x40]
00000000005f1804	stp	x29, x30, [sp, #0x50]
00000000005f1808	add	x29, sp, #0x50
00000000005f180c	sub	sp, sp, #0x2d0
00000000005f1810	mov	x24, x3
00000000005f1814	mov	x21, x2
00000000005f1818	mov	x20, x1
00000000005f181c	mov	x19, x0
00000000005f1820	ldr	x0, [x0, #0x450]
00000000005f1824	cbz	x0, 0x5f1834
00000000005f1828	ldr	x8, [x0]
00000000005f182c	ldr	x8, [x8, #0x8]
00000000005f1830	blr	x8
00000000005f1834	stp	x21, x20, [sp, #0x8]
00000000005f1838	str	xzr, [x19, #0x450]
00000000005f183c	add	x8, x19, #0x448
00000000005f1840	str	x8, [sp, #0x30]
00000000005f1844	str	x20, [x19, #0x448]
00000000005f1848	ldrh	w8, [x20]
00000000005f184c	str	w8, [x19, #0x8]
00000000005f1850	ldrh	w8, [x20, #0x2]
00000000005f1854	str	w8, [x19, #0xc]
00000000005f1858	add	x0, x19, #0x458
00000000005f185c	bl	__ZN5ccSet5clearEv
00000000005f1860	ldr	x8, [x19]
00000000005f1864	ldr	x8, [x8, #0x190]
00000000005f1868	mov	x0, x19
00000000005f186c	blr	x8
00000000005f1870	add	x26, x19, #0x10
00000000005f1874	str	x19, [sp, #0x18]
00000000005f1878	cbz	w0, 0x5f1adc
00000000005f187c	ldr	w1, [x19, #0x8]
00000000005f1880	mov	x0, x26
00000000005f1884	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f1888	add	x27, x19, #0x68
00000000005f188c	ldr	w1, [x19, #0x8]
00000000005f1890	mov	x0, x27
00000000005f1894	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f1898	add	x0, x19, #0x118
00000000005f189c	ldr	w1, [x19, #0x8]
00000000005f18a0	str	x0, [sp, #0x28]
00000000005f18a4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f18a8	mov	x20, x19
00000000005f18ac	add	x25, x19, #0xc0
00000000005f18b0	ldr	w1, [x19, #0xc]
00000000005f18b4	mov	x0, x25
00000000005f18b8	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f18bc	add	x22, x19, #0x170
00000000005f18c0	ldr	x19, [x19, #0x178]
00000000005f18c4	ldr	x21, [x20, #0x170]
00000000005f18c8	cmp	x19, x21
00000000005f18cc	b.eq	0x5f18f0
00000000005f18d0	ldr	x8, [sp, #0x18]
00000000005f18d4	add	x20, x8, #0x180
00000000005f18d8	sub	x19, x19, #0xd8
00000000005f18dc	mov	x0, x20
00000000005f18e0	mov	x1, x19
00000000005f18e4	bl	__ZNSt3__19allocatorI16ccAbasMappedPairE7destroyB8ue170006EPS1_
00000000005f18e8	cmp	x19, x21
00000000005f18ec	b.ne	0x5f18d8
00000000005f18f0	ldp	x9, x8, [sp, #0x10]
00000000005f18f4	str	x21, [x8, #0x178]
00000000005f18f8	ldrh	w9, [x9, #0x730]
00000000005f18fc	ldr	x8, [x8, #0x448]
00000000005f1900	cmp	w9, #0x4c
00000000005f1904	b.lo	0x5f1b00
00000000005f1908	ldrh	w9, [x8, #0x2]
00000000005f190c	cbz	w9, 0x5f1960
00000000005f1910	mov	x19, #0x0
00000000005f1914	mov	w20, #0x1
00000000005f1918	mov	w21, #0x91
00000000005f191c	ldr	x9, [x8, #0x168]
00000000005f1920	ldrsh	w9, [x9, x19, lsl #1]
00000000005f1924	cmp	w9, #0x7
00000000005f1928	lsl	w9, w20, w9
00000000005f192c	and	w9, w9, w21
00000000005f1930	ccmp	w9, #0x0, #0x4, ls
00000000005f1934	b.ne	0x5f1950
00000000005f1938	mov	x0, x25
00000000005f193c	mov	x1, x19
00000000005f1940	mov	w2, #0x1
00000000005f1944	bl	__ZN5ccSet6SetMemEib
00000000005f1948	ldr	x8, [sp, #0x30]
00000000005f194c	ldr	x8, [x8]
00000000005f1950	add	x19, x19, #0x1
00000000005f1954	ldrh	w9, [x8, #0x2]
00000000005f1958	cmp	x19, x9
00000000005f195c	b.lo	0x5f191c
00000000005f1960	add	x9, x8, #0x420
00000000005f1964	cmp	x22, x9
00000000005f1968	b.eq	0x5f1998
00000000005f196c	ldr	x1, [x8, #0x420]
00000000005f1970	ldr	x2, [x8, #0x428]
00000000005f1974	sub	x8, x2, x1
00000000005f1978	asr	x8, x8, #3
00000000005f197c	mov	x9, #0xda13
00000000005f1980	movk	x9, #0x684b, lsl #16
00000000005f1984	movk	x9, #0xa12f, lsl #32
00000000005f1988	movk	x9, #0x84bd, lsl #48
00000000005f198c	mul	x3, x8, x9
00000000005f1990	mov	x0, x22
00000000005f1994	bl	__ZNSt3__16vectorI16ccAbasMappedPairNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000005f1998	ldr	x8, [sp, #0x18]
00000000005f199c	ldp	x20, x8, [x8, #0x170]
00000000005f19a0	cmp	x20, x8
00000000005f19a4	b.eq	0x5f1fec
00000000005f19a8	mov	w21, #0x1
00000000005f19ac	mov	w22, #0x91
00000000005f19b0	ldp	w8, w23, [x20]
00000000005f19b4	ldr	x9, [sp, #0x30]
00000000005f19b8	ldr	x9, [x9]
00000000005f19bc	ldr	w10, [x9, #0x130]
00000000005f19c0	cmp	w8, #0x0
00000000005f19c4	ccmp	w8, w10, #0x2, ne
00000000005f19c8	b.hi	0x5f1a3c
00000000005f19cc	add	x0, x9, #0x100
00000000005f19d0	sub	w1, w8, #0x1
00000000005f19d4	bl	__ZNK10ccSetArrayixEi
00000000005f19d8	mov	x1, x0
00000000005f19dc	mov	x0, x26
00000000005f19e0	bl	__ZN5ccSetpLERKS_
00000000005f19e4	add	x1, x20, #0x8
00000000005f19e8	ldr	x0, [sp, #0x28]
00000000005f19ec	bl	__ZN5ccSetpLERKS_
00000000005f19f0	ldp	x9, x8, [x20, #0xb8]
00000000005f19f4	cmp	x8, x9
00000000005f19f8	b.eq	0x5f1a3c
00000000005f19fc	mov	x19, #0x0
00000000005f1a00	ldr	w10, [x9, x19, lsl #2]
00000000005f1a04	cmp	w10, #0x7
00000000005f1a08	lsl	w10, w21, w10
00000000005f1a0c	and	w10, w10, w22
00000000005f1a10	ccmp	w10, #0x0, #0x4, ls
00000000005f1a14	b.ne	0x5f1a2c
00000000005f1a18	mov	x0, x25
00000000005f1a1c	mov	x1, x19
00000000005f1a20	mov	w2, #0x1
00000000005f1a24	bl	__ZN5ccSet6SetMemEib
00000000005f1a28	ldp	x9, x8, [x20, #0xb8]
00000000005f1a2c	add	x19, x19, #0x1
00000000005f1a30	sub	x10, x8, x9
00000000005f1a34	cmp	x19, x10, asr #2
00000000005f1a38	b.lo	0x5f1a00
00000000005f1a3c	ldr	x8, [sp, #0x30]
00000000005f1a40	ldr	x8, [x8]
00000000005f1a44	ldr	w9, [x8, #0x130]
00000000005f1a48	cmp	w23, #0x0
00000000005f1a4c	ccmp	w23, w9, #0x2, ne
00000000005f1a50	b.hi	0x5f1ac4
00000000005f1a54	add	x0, x8, #0x100
00000000005f1a58	sub	w1, w23, #0x1
00000000005f1a5c	bl	__ZNK10ccSetArrayixEi
00000000005f1a60	mov	x1, x0
00000000005f1a64	mov	x0, x27
00000000005f1a68	bl	__ZN5ccSetpLERKS_
00000000005f1a6c	add	x1, x20, #0x60
00000000005f1a70	ldr	x0, [sp, #0x28]
00000000005f1a74	bl	__ZN5ccSetpLERKS_
00000000005f1a78	ldp	x9, x8, [x20, #0xb8]
00000000005f1a7c	cmp	x8, x9
00000000005f1a80	b.eq	0x5f1ac4
00000000005f1a84	mov	x19, #0x0
00000000005f1a88	ldr	w10, [x9, x19, lsl #2]
00000000005f1a8c	cmp	w10, #0x7
00000000005f1a90	lsl	w10, w21, w10
00000000005f1a94	and	w10, w10, w22
00000000005f1a98	ccmp	w10, #0x0, #0x4, ls
00000000005f1a9c	b.ne	0x5f1ab4
00000000005f1aa0	mov	x0, x25
00000000005f1aa4	mov	x1, x19
00000000005f1aa8	mov	w2, #0x1
00000000005f1aac	bl	__ZN5ccSet6SetMemEib
00000000005f1ab0	ldp	x9, x8, [x20, #0xb8]
00000000005f1ab4	add	x19, x19, #0x1
00000000005f1ab8	sub	x10, x8, x9
00000000005f1abc	cmp	x19, x10, asr #2
00000000005f1ac0	b.lo	0x5f1a88
00000000005f1ac4	add	x20, x20, #0xd8
00000000005f1ac8	ldr	x8, [sp, #0x18]
00000000005f1acc	ldr	x8, [x8, #0x178]
00000000005f1ad0	cmp	x20, x8
00000000005f1ad4	b.ne	0x5f19b0
00000000005f1ad8	b	0x5f1fec
00000000005f1adc	mov	x0, x26
00000000005f1ae0	bl	__ZN5ccSet5clearEv
00000000005f1ae4	add	x0, x19, #0x68
00000000005f1ae8	bl	__ZN5ccSet5clearEv
00000000005f1aec	add	x0, x19, #0x118
00000000005f1af0	bl	__ZN5ccSet5clearEv
00000000005f1af4	add	x0, x19, #0xc0
00000000005f1af8	bl	__ZN5ccSet5clearEv
00000000005f1afc	b	0x5f1fec
00000000005f1b00	ldrh	w9, [x8, #0xfa]
00000000005f1b04	cbz	w9, 0x5f1fec
00000000005f1b08	ldr	x1, [x8, #0x400]
00000000005f1b0c	ldr	x8, [x8, #0x408]
00000000005f1b10	cmp	x1, x8
00000000005f1b14	b.ne	0x5f1b20
00000000005f1b18	bl	__ZN5ccSet11GetKNullSetEv
00000000005f1b1c	mov	x1, x0
00000000005f1b20	sub	x0, x29, #0xb0
00000000005f1b24	bl	__ZN5ccSetC1ERKS_
00000000005f1b28	ldr	x8, [sp, #0x30]
00000000005f1b2c	ldr	x9, [x8]
00000000005f1b30	ldr	x8, [x9, #0x400]
00000000005f1b34	ldr	x9, [x9, #0x408]
00000000005f1b38	subs	x9, x9, x8
00000000005f1b3c	b.eq	0x5f1b50
00000000005f1b40	cmp	x9, #0x58
00000000005f1b44	b.eq	0x5f1b50
00000000005f1b48	add	x1, x8, #0x58
00000000005f1b4c	b	0x5f1b58
00000000005f1b50	bl	__ZN5ccSet11GetKNullSetEv
00000000005f1b54	mov	x1, x0
00000000005f1b58	add	x0, sp, #0x218
00000000005f1b5c	bl	__ZN5ccSetC1ERKS_
00000000005f1b60	add	x0, sp, #0x1c0
00000000005f1b64	mov	w1, #-0x1
00000000005f1b68	bl	__ZN5ccSetC1Ei
00000000005f1b6c	add	x0, sp, #0x168
00000000005f1b70	mov	w1, #-0x1
00000000005f1b74	bl	__ZN5ccSetC1Ei
00000000005f1b78	ldr	x8, [sp, #0x30]
00000000005f1b7c	ldr	x8, [x8]
00000000005f1b80	ldrh	w9, [x8, #0xfa]
00000000005f1b84	cbz	w9, 0x5f1c54
00000000005f1b88	mov	x20, #0x0
00000000005f1b8c	ldr	x9, [x8, #0x138]
00000000005f1b90	ldrb	w9, [x9, x20]
00000000005f1b94	tbz	w9, #0x0, 0x5f1be0
00000000005f1b98	add	x0, x8, #0x100
00000000005f1b9c	mov	x1, x20
00000000005f1ba0	bl	__ZNK10ccSetArrayixEi
00000000005f1ba4	mov	x1, x0
00000000005f1ba8	mov	x0, x26
00000000005f1bac	bl	__ZN5ccSetpLERKS_
00000000005f1bb0	ldr	x8, [sp, #0x30]
00000000005f1bb4	ldr	x8, [x8]
00000000005f1bb8	add	x0, x8, #0x100
00000000005f1bbc	mov	x1, x20
00000000005f1bc0	bl	__ZNK10ccSetArrayixEi
00000000005f1bc4	sub	x1, x29, #0xb0
00000000005f1bc8	bl	__ZNK5ccSet10IntersectsERKS_
00000000005f1bcc	cbz	w0, 0x5f1be0
00000000005f1bd0	add	x0, sp, #0x1c0
00000000005f1bd4	mov	x1, x20
; ... (truncated 596 instructions)
```

### `MstSource::JoiningBonds(ccSet const&) const`

- **符号原名**：`__ZNK9MstSource12JoiningBondsERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000005f2528	stp	x24, x23, [sp, #-0x40]!
00000000005f252c	stp	x22, x21, [sp, #0x10]
00000000005f2530	stp	x20, x19, [sp, #0x20]
00000000005f2534	stp	x29, x30, [sp, #0x30]
00000000005f2538	add	x29, sp, #0x30
00000000005f253c	mov	x20, x1
00000000005f2540	mov	x21, x0
00000000005f2544	mov	x19, x8
00000000005f2548	ldr	w1, [x0, #0xc]
00000000005f254c	mov	x0, x8
00000000005f2550	bl	__ZN5ccSetC1Ei
00000000005f2554	mov	x0, x20
00000000005f2558	mov	w1, #-0x1
00000000005f255c	bl	__ZNK5ccSet7NextMemEi
00000000005f2560	mov	x22, x0
00000000005f2564	cmn	w22, #0x1
00000000005f2568	b.eq	0x5f25a0
00000000005f256c	ldr	x8, [x21]
00000000005f2570	ldr	x8, [x8, #0x60]
00000000005f2574	mov	x0, x21
00000000005f2578	mov	x1, x22
00000000005f257c	blr	x8
00000000005f2580	mov	x1, x0
00000000005f2584	mov	x0, x19
00000000005f2588	bl	__ZN5ccSetpLERKS_
00000000005f258c	mov	x0, x20
00000000005f2590	mov	x1, x22
00000000005f2594	bl	__ZNK5ccSet7NextMemEi
00000000005f2598	mov	x22, x0
00000000005f259c	b	0x5f2564
00000000005f25a0	mov	x0, x19
00000000005f25a4	mov	w1, #-0x1
00000000005f25a8	bl	__ZNK5ccSet7NextMemEi
00000000005f25ac	mov	x22, x0
00000000005f25b0	cmn	w22, #0x1
00000000005f25b4	b.eq	0x5f262c
00000000005f25b8	ldr	x8, [x21]
00000000005f25bc	ldr	x8, [x8, #0x40]
00000000005f25c0	mov	x0, x21
00000000005f25c4	mov	x1, x22
00000000005f25c8	blr	x8
00000000005f25cc	mov	x24, x0
00000000005f25d0	ldr	x8, [x21]
00000000005f25d4	ldr	x8, [x8, #0x48]
00000000005f25d8	mov	x0, x21
00000000005f25dc	mov	x1, x22
00000000005f25e0	blr	x8
00000000005f25e4	mov	x23, x0
00000000005f25e8	mov	x0, x20
00000000005f25ec	mov	x1, x24
00000000005f25f0	bl	__ZNK5ccSet5IsMemEi
00000000005f25f4	cbz	w0, 0x5f2608
00000000005f25f8	mov	x0, x20
00000000005f25fc	mov	x1, x23
00000000005f2600	bl	__ZNK5ccSet5IsMemEi
00000000005f2604	tbnz	w0, #0x0, 0x5f2618
00000000005f2608	mov	x0, x19
00000000005f260c	mov	x1, x22
00000000005f2610	mov	w2, #0x0
00000000005f2614	bl	__ZN5ccSet6SetMemEib
00000000005f2618	mov	x0, x19
00000000005f261c	mov	x1, x22
00000000005f2620	bl	__ZNK5ccSet7NextMemEi
00000000005f2624	mov	x22, x0
00000000005f2628	b	0x5f25b0
00000000005f262c	ldp	x29, x30, [sp, #0x30]
00000000005f2630	ldp	x20, x19, [sp, #0x20]
00000000005f2634	ldp	x22, x21, [sp, #0x10]
00000000005f2638	ldp	x24, x23, [sp], #0x40
00000000005f263c	ret
00000000005f2640	b	0x5f2650
00000000005f2644	b	0x5f2650
00000000005f2648	b	0x5f2650
00000000005f264c	b	0x5f2650
00000000005f2650	mov	x20, x0
00000000005f2654	mov	x0, x19
00000000005f2658	bl	__ZN5ccSetD1Ev
00000000005f265c	mov	x0, x20
00000000005f2660	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MstSource::AtomsWithMultipleBonds() const`

- **符号原名**：`__ZNK9MstSource22AtomsWithMultipleBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000005f2768	stp	x26, x25, [sp, #-0x50]!
00000000005f276c	stp	x24, x23, [sp, #0x10]
00000000005f2770	stp	x22, x21, [sp, #0x20]
00000000005f2774	stp	x20, x19, [sp, #0x30]
00000000005f2778	stp	x29, x30, [sp, #0x40]
00000000005f277c	add	x29, sp, #0x40
00000000005f2780	add	x19, x0, #0x458
00000000005f2784	ldr	w8, [x0, #0x4a0]
00000000005f2788	cbnz	w8, 0x5f2844
00000000005f278c	mov	x20, x0
00000000005f2790	ldr	w1, [x0, #0x8]
00000000005f2794	mov	w24, #0x1
00000000005f2798	mov	x0, x19
00000000005f279c	mov	w2, #0x0
00000000005f27a0	mov	w3, #0x1
00000000005f27a4	bl	__ZN5ccSet6ResizeEibb
00000000005f27a8	ldr	w8, [x20, #0xc]
00000000005f27ac	cmp	w8, #0x1
00000000005f27b0	b.lt	0x5f2844
00000000005f27b4	mov	w21, #0x0
00000000005f27b8	mov	w25, #0x122
00000000005f27bc	ldr	x8, [x20]
00000000005f27c0	ldr	x8, [x8, #0xa0]
00000000005f27c4	mov	x0, x20
00000000005f27c8	mov	x1, x21
00000000005f27cc	blr	x8
00000000005f27d0	cmp	w0, #0x8
00000000005f27d4	lsl	w8, w24, w0
00000000005f27d8	and	w8, w8, w25
00000000005f27dc	ccmp	w8, #0x0, #0x4, ls
00000000005f27e0	b.ne	0x5f2834
00000000005f27e4	ldr	x8, [x20]
00000000005f27e8	ldr	x8, [x8, #0x40]
00000000005f27ec	mov	x0, x20
00000000005f27f0	mov	x1, x21
00000000005f27f4	blr	x8
00000000005f27f8	mov	x22, x0
00000000005f27fc	ldr	x8, [x20]
00000000005f2800	ldr	x8, [x8, #0x48]
00000000005f2804	mov	x0, x20
00000000005f2808	mov	x1, x21
00000000005f280c	blr	x8
00000000005f2810	mov	x23, x0
00000000005f2814	mov	x0, x19
00000000005f2818	mov	x1, x22
00000000005f281c	mov	w2, #0x1
00000000005f2820	bl	__ZN5ccSet6SetMemEib
00000000005f2824	mov	x0, x19
00000000005f2828	mov	x1, x23
00000000005f282c	mov	w2, #0x1
00000000005f2830	bl	__ZN5ccSet6SetMemEib
00000000005f2834	add	w21, w21, #0x1
00000000005f2838	ldr	w8, [x20, #0xc]
00000000005f283c	cmp	w21, w8
00000000005f2840	b.lt	0x5f27bc
00000000005f2844	mov	x0, x19
00000000005f2848	ldp	x29, x30, [sp, #0x40]
00000000005f284c	ldp	x20, x19, [sp, #0x30]
00000000005f2850	ldp	x22, x21, [sp, #0x20]
00000000005f2854	ldp	x24, x23, [sp, #0x10]
00000000005f2858	ldp	x26, x25, [sp], #0x50
00000000005f285c	ret
```

### `MstSource::IsPolymerBead(int) const`

- **符号原名**：`__ZNK9MstSource13IsPolymerBeadEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000608adc	ldr	x8, [x0, #0x448]
0000000000608ae0	ldr	x9, [x8, #0x50]
0000000000608ae4	ldrh	w9, [x9, w1, sxtw #1]
0000000000608ae8	sub	w9, w9, #0xf3
0000000000608aec	cmp	w9, #0x1
0000000000608af0	b.hi	0x608b7c
0000000000608af4	ldr	x9, [x8, #0x6d8]
0000000000608af8	cbz	x9, 0x608b7c
0000000000608afc	add	x10, x8, #0x6d8
0000000000608b00	mov	x8, x10
0000000000608b04	ldr	w11, [x9, #0x20]
0000000000608b08	add	x12, x9, #0x8
0000000000608b0c	cmp	w11, w1
0000000000608b10	csel	x11, x12, x9, lt
0000000000608b14	csel	x8, x8, x9, lt
0000000000608b18	ldr	x9, [x11]
0000000000608b1c	cbnz	x9, 0x608b04
0000000000608b20	cmp	x8, x10
0000000000608b24	b.eq	0x608b7c
0000000000608b28	ldr	w9, [x8, #0x20]
0000000000608b2c	cmp	w9, w1
0000000000608b30	b.gt	0x608b7c
0000000000608b34	add	x9, x8, #0x28
0000000000608b38	ldrsb	w10, [x8, #0x3f]
0000000000608b3c	tbnz	w10, #0x1f, 0x608b4c
0000000000608b40	cmp	w10, #0x3
0000000000608b44	b.eq	0x608b5c
0000000000608b48	b	0x608b7c
0000000000608b4c	ldr	x8, [x8, #0x30]
0000000000608b50	cmp	x8, #0x3
0000000000608b54	b.ne	0x608b7c
0000000000608b58	ldr	x9, [x9]
0000000000608b5c	ldrh	w8, [x9]
0000000000608b60	mov	w10, #0x405b
0000000000608b64	eor	w8, w8, w10
0000000000608b68	ldrb	w9, [x9, #0x2]
0000000000608b6c	mov	w10, #0x5d
0000000000608b70	eor	w9, w9, w10
0000000000608b74	orr	w8, w8, w9
0000000000608b78	cbz	w8, 0x608b84
0000000000608b7c	mov	w0, #0x0
0000000000608b80	ret
0000000000608b84	mov	w0, #0x1
0000000000608b88	ret
```

### `MstSource::IsSimpleHydrogen(int) const`

- **符号原名**：`__ZNK9MstSource16IsSimpleHydrogenEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000608898	stp	x20, x19, [sp, #-0x20]!
000000000060889c	stp	x29, x30, [sp, #0x10]
00000000006088a0	add	x29, sp, #0x10
00000000006088a4	mov	x19, x1
00000000006088a8	mov	x20, x0
00000000006088ac	ldr	x8, [x0]
00000000006088b0	ldr	x8, [x8, #0x80]
00000000006088b4	blr	x8
00000000006088b8	cmp	w0, #0x1
00000000006088bc	b.ne	0x608908
00000000006088c0	ldr	x8, [x20]
00000000006088c4	ldr	x8, [x8, #0x88]
00000000006088c8	mov	x0, x20
00000000006088cc	mov	x1, x19
00000000006088d0	blr	x8
00000000006088d4	cbnz	w0, 0x608908
00000000006088d8	ldr	x8, [x20]
00000000006088dc	ldr	x8, [x8, #0xb0]
00000000006088e0	mov	x0, x20
00000000006088e4	mov	x1, x19
00000000006088e8	blr	x8
00000000006088ec	cbnz	w0, 0x608908
00000000006088f0	ldr	x8, [x20]
00000000006088f4	ldr	x8, [x8, #0xb8]
00000000006088f8	mov	x0, x20
00000000006088fc	mov	x1, x19
0000000000608900	blr	x8
0000000000608904	cbz	w0, 0x608918
0000000000608908	mov	w0, #0x0
000000000060890c	ldp	x29, x30, [sp, #0x10]
0000000000608910	ldp	x20, x19, [sp], #0x20
0000000000608914	ret
0000000000608918	ldr	x8, [x20]
000000000060891c	ldr	x8, [x8, #0xa8]
0000000000608920	mov	x0, x20
0000000000608924	mov	x1, x19
0000000000608928	blr	x8
000000000060892c	cmp	w0, #0x0
0000000000608930	cset	w0, eq
0000000000608934	b	0x60890c
```

### `MstSource::GetEnhancedStereoType(int) const`

- **符号原名**：`__ZNK9MstSource21GetEnhancedStereoTypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000006086f4	ldr	x8, [x0, #0x448]
00000000006086f8	ldr	x9, [x8, #0xe8]!
00000000006086fc	cbz	x9, 0x608738
0000000000608700	mov	x10, x8
0000000000608704	mov	x11, x9
0000000000608708	ldr	w12, [x11, #0x1c]
000000000060870c	add	x13, x11, #0x8
0000000000608710	cmp	w12, w1
0000000000608714	csel	x12, x13, x11, lt
0000000000608718	csel	x10, x10, x11, lt
000000000060871c	ldr	x11, [x12]
0000000000608720	cbnz	x11, 0x608708
0000000000608724	cmp	x10, x8
0000000000608728	b.eq	0x608738
000000000060872c	ldr	w10, [x10, #0x1c]
0000000000608730	cmp	w10, w1
0000000000608734	b.le	0x608740
0000000000608738	mov	w0, #0x0
000000000060873c	ret
0000000000608740	mov	x10, x8
0000000000608744	ldr	w11, [x9, #0x1c]
0000000000608748	add	x12, x9, #0x8
000000000060874c	cmp	w11, w1
0000000000608750	csel	x11, x12, x9, lt
0000000000608754	csel	x10, x10, x9, lt
0000000000608758	ldr	x9, [x11]
000000000060875c	cbnz	x9, 0x608744
0000000000608760	cmp	x10, x8
0000000000608764	b.eq	0x608774
0000000000608768	ldr	w9, [x10, #0x1c]
000000000060876c	cmp	w9, w1
0000000000608770	b.le	0x608778
0000000000608774	mov	x10, x8
0000000000608778	ldr	w0, [x10, #0x20]
000000000060877c	ret
```

### `MstSource::GetEnhancedStereoGroupNum(int) const`

- **符号原名**：`__ZNK9MstSource25GetEnhancedStereoGroupNumEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000608780	ldr	x8, [x0, #0x448]
0000000000608784	ldr	x9, [x8, #0xe8]!
0000000000608788	cbz	x9, 0x6087c4
000000000060878c	mov	x10, x8
0000000000608790	mov	x11, x9
0000000000608794	ldr	w12, [x11, #0x1c]
0000000000608798	add	x13, x11, #0x8
000000000060879c	cmp	w12, w1
00000000006087a0	csel	x12, x13, x11, lt
00000000006087a4	csel	x10, x10, x11, lt
00000000006087a8	ldr	x11, [x12]
00000000006087ac	cbnz	x11, 0x608794
00000000006087b0	cmp	x10, x8
00000000006087b4	b.eq	0x6087c4
00000000006087b8	ldr	w10, [x10, #0x1c]
00000000006087bc	cmp	w10, w1
00000000006087c0	b.le	0x6087cc
00000000006087c4	mov	w0, #0x0
00000000006087c8	ret
00000000006087cc	mov	x10, x8
00000000006087d0	ldr	w11, [x9, #0x1c]
00000000006087d4	add	x12, x9, #0x8
00000000006087d8	cmp	w11, w1
00000000006087dc	csel	x11, x12, x9, lt
00000000006087e0	csel	x10, x10, x9, lt
00000000006087e4	ldr	x9, [x11]
00000000006087e8	cbnz	x9, 0x6087d0
00000000006087ec	cmp	x10, x8
00000000006087f0	b.eq	0x608800
00000000006087f4	ldr	w9, [x10, #0x1c]
00000000006087f8	cmp	w9, w1
00000000006087fc	b.le	0x608804
0000000000608800	mov	x10, x8
0000000000608804	ldr	w0, [x10, #0x24]
0000000000608808	ret
```

### `MstSource::GetAtomsInAtomsComponent(int) const`

- **符号原名**：`__ZNK9MstSource24GetAtomsInAtomsComponentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000005f26e0	stp	x22, x21, [sp, #-0x30]!
00000000005f26e4	stp	x20, x19, [sp, #0x10]
00000000005f26e8	stp	x29, x30, [sp, #0x20]
00000000005f26ec	add	x29, sp, #0x20
00000000005f26f0	mov	x20, x0
00000000005f26f4	mov	x19, x8
00000000005f26f8	ldr	x8, [x0]
00000000005f26fc	ldr	x8, [x8, #0x1b0]
00000000005f2700	blr	x8
00000000005f2704	mov	x21, x0
00000000005f2708	ldr	w1, [x20, #0x8]
00000000005f270c	mov	x0, x19
00000000005f2710	bl	__ZN5ccSetC1Ei
00000000005f2714	tbnz	w21, #0x1f, 0x5f2738
00000000005f2718	ldr	x8, [x20, #0x448]
00000000005f271c	add	x0, x8, #0x100
00000000005f2720	mov	x1, x21
00000000005f2724	bl	__ZNK10ccSetArrayixEi
00000000005f2728	mov	x1, x0
00000000005f272c	mov	x0, x19
00000000005f2730	bl	__ZN5ccSetaSERKS_
00000000005f2734	b	0x5f2744
00000000005f2738	mov	x0, x19
00000000005f273c	mov	w1, #-0x1
00000000005f2740	bl	__ZN5ccSet4FillEi
00000000005f2744	ldp	x29, x30, [sp, #0x20]
00000000005f2748	ldp	x20, x19, [sp, #0x10]
00000000005f274c	ldp	x22, x21, [sp], #0x30
00000000005f2750	ret
00000000005f2754	mov	x20, x0
00000000005f2758	mov	x0, x19
00000000005f275c	bl	__ZN5ccSetD1Ev
00000000005f2760	mov	x0, x20
00000000005f2764	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MstSource::GetComponentOfAtom(int) const`

- **符号原名**：`__ZNK9MstSource18GetComponentOfAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000005f2664	stp	x22, x21, [sp, #-0x30]!
00000000005f2668	stp	x20, x19, [sp, #0x10]
00000000005f266c	stp	x29, x30, [sp, #0x20]
00000000005f2670	add	x29, sp, #0x20
00000000005f2674	mov	x19, x1
00000000005f2678	mov	x20, x0
00000000005f267c	ldr	x8, [x0]
00000000005f2680	ldr	x8, [x8, #0x190]
00000000005f2684	blr	x8
00000000005f2688	cbz	w0, 0x5f26c8
00000000005f268c	ldr	x8, [x20, #0x448]
00000000005f2690	ldrh	w9, [x8, #0xfa]
00000000005f2694	cbz	w9, 0x5f26c8
00000000005f2698	mov	w21, #0x0
00000000005f269c	add	x0, x8, #0x100
00000000005f26a0	mov	x1, x21
00000000005f26a4	bl	__ZNK10ccSetArrayixEi
00000000005f26a8	mov	x1, x19
00000000005f26ac	bl	__ZNK5ccSet5IsMemEi
00000000005f26b0	tbnz	w0, #0x0, 0x5f26cc
00000000005f26b4	add	w21, w21, #0x1
00000000005f26b8	ldr	x8, [x20, #0x448]
00000000005f26bc	ldrh	w9, [x8, #0xfa]
00000000005f26c0	cmp	w21, w9
00000000005f26c4	b.lo	0x5f269c
00000000005f26c8	mov	w21, #-0x1
00000000005f26cc	mov	x0, x21
00000000005f26d0	ldp	x29, x30, [sp, #0x20]
00000000005f26d4	ldp	x20, x19, [sp, #0x10]
00000000005f26d8	ldp	x22, x21, [sp], #0x30
00000000005f26dc	ret
```

### `MstSource::MstSource()`

- **符号原名**：`__ZN9MstSourceC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000608f90	stp	x20, x19, [sp, #-0x20]!
0000000000608f94	stp	x29, x30, [sp, #0x10]
0000000000608f98	add	x29, sp, #0x10
0000000000608f9c	mov	x19, x0
0000000000608fa0	bl	__ZN16ccMolOrMstSourceC2Ev
0000000000608fa4	adrp	x8, 965 ; 0x9cd000
0000000000608fa8	add	x8, x8, #0xbc0
0000000000608fac	str	x8, [x0]
0000000000608fb0	add	x8, x0, #0x448
0000000000608fb4	add	x0, x0, #0x458
0000000000608fb8	movi.2d	v0, #0000000000000000
0000000000608fbc	str	q0, [x8]
0000000000608fc0	mov	w1, #-0x1
0000000000608fc4	bl	__ZN5ccSetC1Ei
0000000000608fc8	mov	x0, x19
0000000000608fcc	ldp	x29, x30, [sp, #0x10]
0000000000608fd0	ldp	x20, x19, [sp], #0x20
0000000000608fd4	ret
0000000000608fd8	mov	x20, x0
0000000000608fdc	mov	x0, x19
0000000000608fe0	bl	__ZN16ccMolOrMstSourceD2Ev
0000000000608fe4	mov	x0, x20
0000000000608fe8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MstSource::GetLabel(int) const`

- **符号原名**：`__ZNK9MstSource8GetLabelEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000608814	ldr	x8, [x0, #0x448]
0000000000608818	ldr	x10, [x8, #0x6d8]
000000000060881c	cbz	x10, 0x608860
0000000000608820	add	x9, x8, #0x6d8
0000000000608824	mov	x8, x9
0000000000608828	ldr	w11, [x10, #0x20]
000000000060882c	add	x12, x10, #0x8
0000000000608830	cmp	w11, w1
0000000000608834	csel	x11, x12, x10, lt
0000000000608838	csel	x8, x8, x10, lt
000000000060883c	ldr	x10, [x11]
0000000000608840	cbnz	x10, 0x608828
0000000000608844	cmp	x8, x9
0000000000608848	b.eq	0x608860
000000000060884c	ldr	w9, [x8, #0x20]
0000000000608850	add	x8, x8, #0x28
0000000000608854	cmp	w9, w1
0000000000608858	csel	x0, xzr, x8, gt
000000000060885c	ret
0000000000608860	mov	x0, #0x0
0000000000608864	ret
```

### `MstSource::~MstSource()`

- **符号原名**：`__ZN9MstSourceD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000060a2e0	stp	x20, x19, [sp, #-0x20]!
000000000060a2e4	stp	x29, x30, [sp, #0x10]
000000000060a2e8	add	x29, sp, #0x10
000000000060a2ec	mov	x19, x0
000000000060a2f0	adrp	x8, 963 ; 0x9cd000
000000000060a2f4	add	x8, x8, #0xbc0
000000000060a2f8	str	x8, [x0]
000000000060a2fc	ldr	x0, [x0, #0x450]
000000000060a300	cbz	x0, 0x60a310
000000000060a304	ldr	x8, [x0]
000000000060a308	ldr	x8, [x8, #0x8]
000000000060a30c	blr	x8
000000000060a310	str	xzr, [x19, #0x450]
000000000060a314	add	x0, x19, #0x458
000000000060a318	bl	__ZN5ccSetD1Ev
000000000060a31c	mov	x0, x19
000000000060a320	ldp	x29, x30, [sp, #0x10]
000000000060a324	ldp	x20, x19, [sp], #0x20
000000000060a328	b	__ZN16ccMolOrMstSourceD2Ev
```

### `MstSource::Natch(int) const`

- **符号原名**：`__ZNK9MstSource5NatchEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000060861c	stp	x20, x19, [sp, #-0x20]!
0000000000608620	stp	x29, x30, [sp, #0x10]
0000000000608624	add	x29, sp, #0x10
0000000000608628	ldr	x8, [x0]
000000000060862c	ldr	x8, [x8, #0x58]
0000000000608630	blr	x8
0000000000608634	mov	x19, x0
0000000000608638	ldr	w0, [x0, #0x54]
000000000060863c	tbz	w0, #0x1f, 0x60864c
0000000000608640	mov	x0, x19
0000000000608644	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000608648	str	w0, [x19, #0x54]
000000000060864c	ldp	x29, x30, [sp, #0x10]
0000000000608650	ldp	x20, x19, [sp], #0x20
0000000000608654	ret
```

### `MstSource::ProduceMoleculeOrReaction() const`

- **符号原名**：`__ZNK9MstSource25ProduceMoleculeOrReactionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000608a4c	stp	x20, x19, [sp, #-0x20]!
0000000000608a50	stp	x29, x30, [sp, #0x10]
0000000000608a54	add	x29, sp, #0x10
0000000000608a58	mov	x19, x0
0000000000608a5c	ldr	x0, [x0, #0x450]
0000000000608a60	cbnz	x0, 0x608a70
0000000000608a64	ldr	x0, [x19, #0x448]
0000000000608a68	bl	__ZNK16ccAbasTargetInfo8BuildMolEv
0000000000608a6c	str	x0, [x19, #0x450]
0000000000608a70	ldp	x29, x30, [sp, #0x10]
0000000000608a74	ldp	x20, x19, [sp], #0x20
0000000000608a78	ret
```

### `MstSource::Aatch(int, int) const`

- **符号原名**：`__ZNK9MstSource5AatchEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
0000000000608658	stp	x20, x19, [sp, #-0x20]!
000000000060865c	stp	x29, x30, [sp, #0x10]
0000000000608660	add	x29, sp, #0x10
0000000000608664	mov	x19, x2
0000000000608668	ldr	x8, [x0]
000000000060866c	ldr	x8, [x8, #0x58]
0000000000608670	blr	x8
0000000000608674	add	w1, w19, #0x1
0000000000608678	ldp	x29, x30, [sp, #0x10]
000000000060867c	ldp	x20, x19, [sp], #0x20
0000000000608680	b	__ZNK5ccSet13FindNthSetBitEi
```

### `MstSource::GetUnsaturation(int) const`

- **符号原名**：`__ZNK9MstSource15GetUnsaturationEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000006089a0	ldr	x8, [x0, #0x448]
00000000006089a4	ldr	x9, [x8, #0x8]
00000000006089a8	ldrb	w9, [x9, w1, sxtw]
00000000006089ac	cmp	w9, #0x2
00000000006089b0	b.ne	0x6089c4
00000000006089b4	sxtw	x9, w1
00000000006089b8	ldr	x8, [x8, #0x278]
00000000006089bc	ldrb	w0, [x8, x9]
00000000006089c0	ret
00000000006089c4	mov	w0, #0x0
00000000006089c8	ret
```

### `MstSource::GetBondTopology(int) const`

- **符号原名**：`__ZNK9MstSource15GetBondTopologyEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000006089cc	ldr	x8, [x0, #0x448]
00000000006089d0	ldr	x9, [x8, #0x20]
00000000006089d4	ldrb	w9, [x9, w1, sxtw]
00000000006089d8	cmp	w9, #0x6
00000000006089dc	b.ne	0x6089f0
00000000006089e0	sxtw	x9, w1
00000000006089e4	ldr	x8, [x8, #0x308]
00000000006089e8	ldrb	w0, [x8, x9]
00000000006089ec	ret
00000000006089f0	mov	w0, #0x0
00000000006089f4	ret
```

### `MstSource::SuppressStereoScreens() const`

- **符号原名**：`__ZNK9MstSource21SuppressStereoScreensEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000608aa4	stp	x29, x30, [sp, #-0x10]!
0000000000608aa8	mov	x29, sp
0000000000608aac	ldr	x8, [x0]
0000000000608ab0	ldr	x8, [x8, #0x1c8]
0000000000608ab4	blr	x8
0000000000608ab8	cmp	w0, #0x4
0000000000608abc	cset	w0, lo
0000000000608ac0	ldp	x29, x30, [sp], #0x10
0000000000608ac4	ret
```

### `MstSource::GetSubCountRange(int) const`

- **符号原名**：`__ZNK9MstSource16GetSubCountRangeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000608968	ldr	x8, [x0, #0x448]
000000000060896c	ldr	x8, [x8, #0x260]
0000000000608970	add	x8, x8, w1, sxtw #2
0000000000608974	ldrsh	x0, [x8]
0000000000608978	ldrsh	x8, [x8, #0x2]
000000000060897c	bfi	x0, x8, #32, #32
0000000000608980	ret
```

### `MstSource::GetHCountRange(int) const`

- **符号原名**：`__ZNK9MstSource14GetHCountRangeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000608984	ldr	x8, [x0, #0x448]
0000000000608988	ldr	x8, [x8, #0x248]
000000000060898c	add	x8, x8, w1, sxtw #2
0000000000608990	ldrsh	x0, [x8]
0000000000608994	ldrsh	x8, [x8, #0x2]
0000000000608998	bfi	x0, x8, #32, #32
000000000060899c	ret
```

### `MstSource::AIsInRing(int) const`

- **符号原名**：`__ZNK9MstSource9AIsInRingEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000060853c	ldr	x8, [x0, #0x448]
0000000000608540	ldr	x8, [x8, #0x460]
0000000000608544	ldr	w8, [x8, w1, sxtw #2]
0000000000608548	and	w0, w8, #0x1
000000000060854c	ret
```

### `MstSource::BIsInRing(int) const`

- **符号原名**：`__ZNK9MstSource9BIsInRingEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608550	ldr	x8, [x0, #0x448]
0000000000608554	ldr	x8, [x8, #0x478]
0000000000608558	ldr	w8, [x8, w1, sxtw #2]
000000000060855c	and	w0, w8, #0x1
0000000000608560	ret
```

### `MstSource::BIsAromatic(int) const`

- **符号原名**：`__ZNK9MstSource11BIsAromaticEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608564	ldr	x8, [x0, #0x448]
0000000000608568	ldr	x8, [x8, #0x478]
000000000060856c	ldr	w8, [x8, w1, sxtw #2]
0000000000608570	ubfx	w0, w8, #6, #1
0000000000608574	ret
```

### `MstSource::Isotope(int) const`

- **符号原名**：`__ZNK9MstSource7IsotopeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006086a4	ldr	x8, [x0, #0x448]
00000000006086a8	ldr	x8, [x8, #0xc8]
00000000006086ac	ldrh	w8, [x8, w1, sxtw #1]
00000000006086b0	and	w0, w8, #0xfff
00000000006086b4	ret
```

### `MstSource::GetIsotopicAbundance(int) const`

- **符号原名**：`__ZNK9MstSource20GetIsotopicAbundanceEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006086b8	ldr	x8, [x0, #0x448]
00000000006086bc	ldr	x8, [x8, #0xc8]
00000000006086c0	ldrh	w8, [x8, w1, sxtw #1]
00000000006086c4	lsr	w0, w8, #12
00000000006086c8	ret
```

### `MstSource::GetAtomsFlexTypes(int) const`

- **符号原名**：`__ZNK9MstSource17GetAtomsFlexTypesEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608868	ldr	x8, [x0, #0x448]
000000000060886c	ldr	x8, [x8, #0x290]
0000000000608870	mov	w9, #0x58
0000000000608874	smaddl	x0, w1, w9, x8
0000000000608878	ret
```

### `MstSource::GetBondsFlexTypes(int) const`

- **符号原名**：`__ZNK9MstSource17GetBondsFlexTypesEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000060887c	ldr	x8, [x0, #0x448]
0000000000608880	ldr	x8, [x8, #0x2f0]
0000000000608884	mov	w9, #0x58
0000000000608888	smaddl	x0, w1, w9, x8
000000000060888c	ret
```

### `MstSource::TotalNumHydrogens(int) const`

- **符号原名**：`__ZNK9MstSource17TotalNumHydrogensEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608a88	ldr	x8, [x0, #0x448]
0000000000608a8c	ldr	x8, [x8, #0x4a8]
0000000000608a90	ldrh	w8, [x8, w1, sxtw #1]
0000000000608a94	and	w0, w8, #0xf
0000000000608a98	ret
```

### `MstSource::IsAromatic(int) const`

- **符号原名**：`__ZNK9MstSource10IsAromaticEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608ac8	ldr	x8, [x0, #0x448]
0000000000608acc	ldr	x8, [x8, #0x460]
0000000000608ad0	ldr	w8, [x8, w1, sxtw #2]
0000000000608ad4	ubfx	w0, w8, #6, #1
0000000000608ad8	ret
```

### `MstSource::IsEWG(int) const`

- **符号原名**：`__ZNK9MstSource5IsEWGEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608b8c	ldr	x8, [x0, #0x448]
0000000000608b90	ldr	x8, [x8, #0x460]
0000000000608b94	ldr	w8, [x8, w1, sxtw #2]
0000000000608b98	ubfx	w0, w8, #10, #1
0000000000608b9c	ret
```

### `MstSource::IsEDG(int) const`

- **符号原名**：`__ZNK9MstSource5IsEDGEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608ba0	ldr	x8, [x0, #0x448]
0000000000608ba4	ldr	x8, [x8, #0x460]
0000000000608ba8	ldr	w8, [x8, w1, sxtw #2]
0000000000608bac	ubfx	w0, w8, #9, #1
0000000000608bb0	ret
```

### `MstSource::~MstSource()`

- **符号原名**：`__ZN9MstSourceD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608bd0	stp	x29, x30, [sp, #-0x10]!
0000000000608bd4	mov	x29, sp
0000000000608bd8	bl	__ZN9MstSourceD2Ev
0000000000608bdc	ldp	x29, x30, [sp], #0x10
0000000000608be0	b	0x889280 ; symbol stub for: __ZdlPv
```


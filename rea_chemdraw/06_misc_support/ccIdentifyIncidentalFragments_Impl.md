# 类反汇编规范：`ccIdentifyIncidentalFragments_Impl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccIdentifyIncidentalFragments_Impl::~ccIdentifyIncidentalFragments_Impl()` | 1 | Trivial/Inline |
| `ccIdentifyIncidentalFragments_Impl::RegisterCustomFragment(ccMolecule const&, int, bool, bool, char const*, bool, ccErr**)` | 117 | Complex |
| `ccIdentifyIncidentalFragments_Impl::ClearCustomFragmentList()` | 38 | Complex |
| `ccIdentifyIncidentalFragments_Impl::PrimeWithCommonOrganicFragments()` | 67 | Complex |
| `ccIdentifyIncidentalFragments_Impl::Identify(ccMolecule const&, unsigned int const*, ccIdentifyIncidentalFragments::FragmentClassification*) const` | 1156 | Complex |
| `ccIdentifyIncidentalFragments_Impl::GetSearchOptionsForAbas()` | 24 | Medium |
| `ccIdentifyIncidentalFragments_Impl::NumCustomFragments() const` | 2 | Trivial/Inline |
| `ccIdentifyIncidentalFragments_Impl::GetCustomFragmentInfo(int, int&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccIdentifyIncidentalFragments::FragmentClassification::FragmentType&, bool&, bool&, bool&)` | 48 | Complex |
| `ccIdentifyIncidentalFragments_Impl::~ccIdentifyIncidentalFragments_Impl()` | 27 | Medium |
| `ccIdentifyIncidentalFragments_Impl::RegisterDefaultCustomFragment(char const*, bool)` | 89 | Complex |
| `ccIdentifyIncidentalFragments_Impl::ReprieveFromIncidental(ccMolecule const&, ccSet const&) const` | 118 | Complex |
| `ccIdentifyIncidentalFragments_Impl::IdentifyRedundantFragments(ccMolecule const&, ccSet const&) const` | 217 | Complex |
| `ccIdentifyIncidentalFragments_Impl::PostStuff(ccMolecule const&) const` | 678 | Complex |
| `ccIdentifyIncidentalFragments_Impl::PerceiveAcidsAndAmines(ccMolecule const&, ccSet&, ccSet&, ccSet&, ccSet&) const` | 767 | Complex |
| `ccIdentifyIncidentalFragments_Impl::RemovingWouldLeaveEmptyStruture(ccMolecule const&, ccSet const&) const` | 34 | Complex |
| `ccIdentifyIncidentalFragments_Impl::GetPrincipalNonRedundantFragments() const` | 4 | Trivial/Inline |
| `ccIdentifyIncidentalFragments_Impl::ccIdentifyIncidentalFragments_Impl(bool, unsigned int)` | 75 | Complex |
| `ccIdentifyIncidentalFragments_Impl::CounterionInfo::CounterionInfo(ccMolecule const&, int, ccIdentifyIncidentalFragments::FragmentClassification::FragmentType, bool, bool, bool, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, char const*, ccCanonicalCode const*)` | 46 | Complex |
| `ccIdentifyIncidentalFragments_Impl::CounterionInfo::~CounterionInfo()` | 12 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccIdentifyIncidentalFragments_Impl::Identify(ccMolecule const&, unsigned int const*, ccIdentifyIncidentalFragments::FragmentClassification*) const`

- **符号原名**：`__ZNK34ccIdentifyIncidentalFragments_Impl8IdentifyERK10ccMoleculePKjPN29ccIdentifyIncidentalFragments22FragmentClassificationE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1156 行

```asm
00000000004d5b54	stp	x28, x27, [sp, #-0x60]!
00000000004d5b58	stp	x26, x25, [sp, #0x10]
00000000004d5b5c	stp	x24, x23, [sp, #0x20]
00000000004d5b60	stp	x22, x21, [sp, #0x30]
00000000004d5b64	stp	x20, x19, [sp, #0x40]
00000000004d5b68	stp	x29, x30, [sp, #0x50]
00000000004d5b6c	add	x29, sp, #0x50
00000000004d5b70	sub	sp, sp, #0x410
00000000004d5b74	stp	x8, x3, [sp, #0x18]
00000000004d5b78	mov	x26, x1
00000000004d5b7c	mov	x27, x0
00000000004d5b80	add	x8, x0, #0x18
00000000004d5b84	cmp	x2, #0x0
00000000004d5b88	csel	x8, x8, x2, eq
00000000004d5b8c	ldr	w8, [x8]
00000000004d5b90	str	w8, [x0, #0x1c]
00000000004d5b94	mov	x0, x1
00000000004d5b98	mov	w1, #0x20
00000000004d5b9c	mov	w2, #0x10
00000000004d5ba0	mov	w3, #0x0
00000000004d5ba4	mov	x4, #0x0
00000000004d5ba8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000004d5bac	mov	x28, x0
00000000004d5bb0	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d5bb4	ldr	w19, [x0, #0x48]
00000000004d5bb8	add	x0, x27, #0x38
00000000004d5bbc	str	x0, [sp, #0x70]
00000000004d5bc0	mov	x1, x19
00000000004d5bc4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004d5bc8	add	x0, x27, #0x90
00000000004d5bcc	str	x0, [sp, #0x78]
00000000004d5bd0	mov	x1, x19
00000000004d5bd4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004d5bd8	add	x0, x27, #0x140
00000000004d5bdc	str	x0, [sp, #0x8]
00000000004d5be0	mov	x1, x19
00000000004d5be4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004d5be8	add	x0, x27, #0xe8
00000000004d5bec	str	x0, [sp, #0x10]
00000000004d5bf0	mov	x1, x19
00000000004d5bf4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004d5bf8	str	x27, [sp, #0x68]
00000000004d5bfc	ldr	x8, [x27, #0x20]!
00000000004d5c00	str	x8, [x27, #0x8]
00000000004d5c04	sxtw	x1, w19
00000000004d5c08	mov	x0, x27
00000000004d5c0c	bl	__ZNSt3__16vectorIN29ccIdentifyIncidentalFragments22FragmentClassification15FragmentPackingENS_9allocatorIS3_EEE6resizeEm
00000000004d5c10	str	x19, [sp, #0x60]
00000000004d5c14	cmp	w19, #0x1
00000000004d5c18	b.ne	0x4d5c30
00000000004d5c1c	ldr	x8, [sp, #0x68]
00000000004d5c20	ldrh	w8, [x8, #0x1c]
00000000004d5c24	mov	w9, #0x2008
00000000004d5c28	tst	w8, w9
00000000004d5c2c	b.eq	0x4d6a1c
00000000004d5c30	mov	x0, x26
00000000004d5c34	bl	__ZNK10ccMolecule12GetBladjInfoEv
00000000004d5c38	mov	x20, x0
00000000004d5c3c	mov	x0, x26
00000000004d5c40	bl	__ZNK10ccMolecule5GetPDEv
00000000004d5c44	mov	x21, x0
00000000004d5c48	add	x19, x0, #0x600
00000000004d5c4c	add	x1, x0, #0xb80
00000000004d5c50	add	x8, sp, #0x300
00000000004d5c54	str	x20, [sp, #0x30]
00000000004d5c58	mov	x0, x20
00000000004d5c5c	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000004d5c60	add	x8, sp, #0x358
00000000004d5c64	add	x1, sp, #0x300
00000000004d5c68	mov	x0, x19
00000000004d5c6c	bl	__ZNK5ccSetorERKS_
00000000004d5c70	str	x21, [sp, #0x28]
00000000004d5c74	add	x1, x21, #0x918
00000000004d5c78	sub	x8, x29, #0xb0
00000000004d5c7c	add	x0, sp, #0x358
00000000004d5c80	bl	__ZNK5ccSetorERKS_
00000000004d5c84	add	x0, sp, #0x358
00000000004d5c88	bl	__ZN5ccSetD1Ev
00000000004d5c8c	add	x0, sp, #0x300
00000000004d5c90	bl	__ZN5ccSetD1Ev
00000000004d5c94	ldr	x19, [x26, #0xa8]
00000000004d5c98	ldr	x8, [x26, #0xb0]
00000000004d5c9c	cmp	x19, x8
00000000004d5ca0	b.eq	0x4d5ccc
00000000004d5ca4	add	x8, sp, #0x358
00000000004d5ca8	mov	x0, x19
00000000004d5cac	bl	__ZNK12ccConstraint19FindAtomsReferencedEv
00000000004d5cb0	sub	x0, x29, #0xb0
00000000004d5cb4	add	x1, sp, #0x358
00000000004d5cb8	bl	__ZN5ccSetmIERKS_
00000000004d5cbc	add	x0, sp, #0x358
00000000004d5cc0	bl	__ZN5ccSetD1Ev
00000000004d5cc4	add	x19, x19, #0xb0
00000000004d5cc8	b	0x4d5c98
00000000004d5ccc	add	x8, sp, #0x2e8
00000000004d5cd0	str	xzr, [sp, #0x2f8]
00000000004d5cd4	add	x19, x8, #0x8
00000000004d5cd8	str	xzr, [sp, #0x2f0]
00000000004d5cdc	str	x19, [sp, #0x2e8]
00000000004d5ce0	add	x1, sp, #0x2e8
00000000004d5ce4	mov	x0, x28
00000000004d5ce8	mov	x2, #0x0
00000000004d5cec	bl	__ZNK5ccAdj17GetVarAttachAtomsERNSt3__13mapIiPK15ccVarAttachAtomNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS4_EEEEEEPK5ccSet
00000000004d5cf0	ldr	x20, [sp, #0x2e8]
00000000004d5cf4	cmp	x20, x19
00000000004d5cf8	b.eq	0x4d5d44
00000000004d5cfc	ldr	x8, [x20, #0x28]
00000000004d5d00	add	x1, x8, #0x60
00000000004d5d04	sub	x0, x29, #0xb0
00000000004d5d08	bl	__ZN5ccSetmIERKS_
00000000004d5d0c	ldr	x9, [x20, #0x8]
00000000004d5d10	cbz	x9, 0x4d5d24
00000000004d5d14	mov	x8, x9
00000000004d5d18	ldr	x9, [x9]
00000000004d5d1c	cbnz	x9, 0x4d5d14
00000000004d5d20	b	0x4d5d38
00000000004d5d24	ldr	x8, [x20, #0x10]
00000000004d5d28	ldr	x9, [x8]
00000000004d5d2c	cmp	x9, x20
00000000004d5d30	mov	x20, x8
00000000004d5d34	b.ne	0x4d5d24
00000000004d5d38	mov	x20, x8
00000000004d5d3c	cmp	x8, x19
00000000004d5d40	b.ne	0x4d5cfc
00000000004d5d44	ldr	x8, [sp, #0x68]
00000000004d5d48	ldr	w8, [x8, #0x1c]
00000000004d5d4c	tbz	w8, #0x5, 0x4d5d98
00000000004d5d50	ldr	x19, [sp, #0x28]
00000000004d5d54	add	x0, x19, #0x4f8
00000000004d5d58	add	x1, x19, #0x448
00000000004d5d5c	add	x8, sp, #0x300
00000000004d5d60	bl	__ZNK5ccSetorERKS_
00000000004d5d64	add	x1, x19, #0x4a0
00000000004d5d68	add	x8, sp, #0x358
00000000004d5d6c	add	x0, sp, #0x300
00000000004d5d70	bl	__ZNK5ccSetorERKS_
00000000004d5d74	sub	x0, x29, #0xb0
00000000004d5d78	add	x1, sp, #0x358
00000000004d5d7c	bl	__ZN5ccSetpLERKS_
00000000004d5d80	add	x0, sp, #0x358
00000000004d5d84	bl	__ZN5ccSetD1Ev
00000000004d5d88	add	x0, sp, #0x300
00000000004d5d8c	bl	__ZN5ccSetD1Ev
00000000004d5d90	ldr	x8, [sp, #0x68]
00000000004d5d94	ldr	w8, [x8, #0x1c]
00000000004d5d98	add	x1, x26, #0x90
00000000004d5d9c	ubfx	w3, w8, #3, #1
00000000004d5da0	sub	x2, x29, #0xb0
00000000004d5da4	mov	x0, x28
00000000004d5da8	bl	__ZL30GetAtomsReferencedByPropertiesRK5ccAdjRKNSt3__16vectorIP18ccMoleculePropertyNS2_9allocatorIS5_EEEER5ccSetb
00000000004d5dac	add	x8, sp, #0x358
00000000004d5db0	mov	x0, x26
00000000004d5db4	mov	w1, #0xe6
00000000004d5db8	mov	w2, #0x0
00000000004d5dbc	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000004d5dc0	ldr	w8, [sp, #0x3a8]
00000000004d5dc4	cmn	w8, #0x1
00000000004d5dc8	b.eq	0x4d5e20
00000000004d5dcc	sub	x0, x29, #0xb0
00000000004d5dd0	add	x1, sp, #0x358
00000000004d5dd4	bl	__ZN5ccSetpLERKS_
00000000004d5dd8	add	x8, sp, #0x300
00000000004d5ddc	add	x1, sp, #0x358
00000000004d5de0	ldr	x0, [sp, #0x30]
00000000004d5de4	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004d5de8	sub	x0, x29, #0xb0
00000000004d5dec	add	x1, sp, #0x300
00000000004d5df0	bl	__ZN5ccSetpLERKS_
00000000004d5df4	add	x0, sp, #0x300
00000000004d5df8	bl	__ZN5ccSetD1Ev
00000000004d5dfc	add	x8, sp, #0x300
00000000004d5e00	add	x1, sp, #0x358
00000000004d5e04	ldr	x0, [sp, #0x30]
00000000004d5e08	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000004d5e0c	sub	x0, x29, #0xb0
00000000004d5e10	add	x1, sp, #0x300
00000000004d5e14	bl	__ZN5ccSetpLERKS_
00000000004d5e18	add	x0, sp, #0x300
00000000004d5e1c	bl	__ZN5ccSetD1Ev
00000000004d5e20	ldr	x8, [x26]
00000000004d5e24	ldr	x8, [x8, #0x130]
00000000004d5e28	mov	x0, x26
00000000004d5e2c	blr	x8
00000000004d5e30	mov	x1, x0
00000000004d5e34	ldr	x8, [sp, #0x68]
00000000004d5e38	add	x0, x8, #0x198
00000000004d5e3c	str	x0, [sp, #0x38]
00000000004d5e40	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004d5e44	add	x0, sp, #0x300
00000000004d5e48	mov	w1, #-0x1
00000000004d5e4c	bl	__ZN5ccSetC1Ei
00000000004d5e50	ldr	x8, [sp, #0x68]
00000000004d5e54	ldrb	w8, [x8, #0x1d]
00000000004d5e58	tbnz	w8, #0x3, 0x4d6200
00000000004d5e5c	mov	x0, x26
00000000004d5e60	bl	__ZNK10ccMolecule5GetPDEv
00000000004d5e64	add	x1, x0, #0x8c0
00000000004d5e68	add	x0, sp, #0x300
00000000004d5e6c	bl	__ZN5ccSetaSERKS_
00000000004d5e70	add	x0, sp, #0x300
00000000004d5e74	mov	w1, #-0x1
00000000004d5e78	bl	__ZNK5ccSet7NextMemEi
00000000004d5e7c	mov	x19, x0
00000000004d5e80	cmn	w0, #0x1
00000000004d5e84	b.eq	0x4d5f04
00000000004d5e88	adrp	x8, 1156 ; 0x959000
00000000004d5e8c	ldr	q0, [x8, #0x420]
00000000004d5e90	str	q0, [sp, #0x50]
00000000004d5e94	adrp	x8, 1156 ; 0x959000
00000000004d5e98	ldr	q0, [x8, #0x430]
00000000004d5e9c	str	q0, [sp, #0x40]
00000000004d5ea0	ldr	x8, [x26]
00000000004d5ea4	ldr	x8, [x8, #0x198]
00000000004d5ea8	mov	x0, x26
00000000004d5eac	mov	x1, x19
00000000004d5eb0	blr	x8
00000000004d5eb4	add	x8, x0, #0x14
00000000004d5eb8	ld1r.4s	{ v0 }, [x8]
00000000004d5ebc	ldr	q1, [sp, #0x50]
00000000004d5ec0	add.4s	v0, v0, v1
00000000004d5ec4	ldr	q1, [sp, #0x40]
00000000004d5ec8	cmhi.4s	v0, v1, v0
00000000004d5ecc	xtn.4h	v0, v0
00000000004d5ed0	umaxv.4h	h0, v0
00000000004d5ed4	fmov	w8, s0
00000000004d5ed8	tbnz	w8, #0x0, 0x4d5eec
00000000004d5edc	add	x0, sp, #0x300
00000000004d5ee0	mov	x1, x19
00000000004d5ee4	mov	w2, #0x0
00000000004d5ee8	bl	__ZN5ccSet6SetMemEib
00000000004d5eec	add	x0, sp, #0x300
00000000004d5ef0	mov	x1, x19
00000000004d5ef4	bl	__ZNK5ccSet7NextMemEi
00000000004d5ef8	mov	x19, x0
00000000004d5efc	cmn	w0, #0x1
00000000004d5f00	b.ne	0x4d5ea0
00000000004d5f04	ldr	w8, [sp, #0x350]
00000000004d5f08	cmn	w8, #0x1
00000000004d5f0c	b.eq	0x4d6200
00000000004d5f10	add	x0, sp, #0x290
00000000004d5f14	mov	w1, #-0x1
00000000004d5f18	bl	__ZN5ccSetC1Ei
00000000004d5f1c	ldr	x8, [sp, #0x28]
00000000004d5f20	add	x19, x8, #0x760
00000000004d5f24	add	x1, x8, #0x80
00000000004d5f28	add	x8, sp, #0x188
00000000004d5f2c	mov	x0, x19
00000000004d5f30	bl	__ZNK5ccSetanERKS_
00000000004d5f34	add	x8, sp, #0x1e0
00000000004d5f38	add	x1, sp, #0x188
; ... (truncated 906 instructions)
```

### `ccIdentifyIncidentalFragments_Impl::PerceiveAcidsAndAmines(ccMolecule const&, ccSet&, ccSet&, ccSet&, ccSet&) const`

- **符号原名**：`__ZNK34ccIdentifyIncidentalFragments_Impl22PerceiveAcidsAndAminesERK10ccMoleculeR5ccSetS4_S4_S4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：767 行

```asm
00000000004d827c	stp	x28, x27, [sp, #-0x60]!
00000000004d8280	stp	x26, x25, [sp, #0x10]
00000000004d8284	stp	x24, x23, [sp, #0x20]
00000000004d8288	stp	x22, x21, [sp, #0x30]
00000000004d828c	stp	x20, x19, [sp, #0x40]
00000000004d8290	stp	x29, x30, [sp, #0x50]
00000000004d8294	add	x29, sp, #0x50
00000000004d8298	sub	sp, sp, #0x5c0
00000000004d829c	str	x5, [sp, #0x18]
00000000004d82a0	str	x4, [sp, #0x8]
00000000004d82a4	str	x3, [sp, #0x28]
00000000004d82a8	mov	x22, x2
00000000004d82ac	mov	x20, x1
00000000004d82b0	mov	x21, x0
00000000004d82b4	mov	x0, x1
00000000004d82b8	mov	w1, #0x20
00000000004d82bc	mov	w2, #0x10
00000000004d82c0	mov	w3, #0x0
00000000004d82c4	mov	x4, #0x0
00000000004d82c8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000004d82cc	mov	x23, x0
00000000004d82d0	mov	x0, x20
00000000004d82d4	bl	__ZNK10ccMolecule12GetBladjInfoEv
00000000004d82d8	mov	x28, x0
00000000004d82dc	mov	x0, x20
00000000004d82e0	bl	__ZNK10ccMolecule5GetPDEv
00000000004d82e4	mov	x19, x0
00000000004d82e8	mov	x0, x20
00000000004d82ec	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
00000000004d82f0	mov	x24, x0
00000000004d82f4	str	x20, [sp, #0x30]
00000000004d82f8	mov	x0, x20
00000000004d82fc	mov	w1, #0x0
00000000004d8300	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004d8304	mov	x27, x0
00000000004d8308	mov	x0, x23
00000000004d830c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d8310	ldr	w20, [x0, #0x48]
00000000004d8314	add	x0, x21, #0x20
00000000004d8318	add	x21, x21, #0x90
00000000004d831c	add	x8, sp, #0x508
00000000004d8320	mov	w1, #0x5
00000000004d8324	bl	__ZN29ccIdentifyIncidentalFragments22FragmentClassification18GetFragmentsOfTypeENS0_12FragmentTypeE
00000000004d8328	sub	x8, x29, #0xb0
00000000004d832c	add	x1, sp, #0x508
00000000004d8330	mov	x0, x21
00000000004d8334	bl	__ZNK5ccSetorERKS_
00000000004d8338	add	x0, sp, #0x508
00000000004d833c	bl	__ZN5ccSetD1Ev
00000000004d8340	str	x22, [sp, #0x20]
00000000004d8344	mov	x0, x22
00000000004d8348	mov	x1, x20
00000000004d834c	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004d8350	ldr	x0, [sp, #0x28]
00000000004d8354	mov	x1, x20
00000000004d8358	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004d835c	ldr	x0, [sp, #0x8]
00000000004d8360	mov	x1, x20
00000000004d8364	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004d8368	ldr	x0, [sp, #0x18]
00000000004d836c	mov	x1, x20
00000000004d8370	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004d8374	add	x21, x19, #0x7b8
00000000004d8378	add	x1, x19, #0x238
00000000004d837c	add	x8, sp, #0x508
00000000004d8380	mov	x0, x21
00000000004d8384	bl	__ZNK5ccSetmiERKS_
00000000004d8388	add	x8, sp, #0x458
00000000004d838c	add	x1, sp, #0x508
00000000004d8390	mov	x0, x28
00000000004d8394	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004d8398	add	x20, x19, #0x970
00000000004d839c	add	x8, sp, #0x4b0
00000000004d83a0	add	x0, sp, #0x458
00000000004d83a4	mov	x1, x20
00000000004d83a8	bl	__ZNK5ccSetanERKS_
00000000004d83ac	add	x0, sp, #0x458
00000000004d83b0	bl	__ZN5ccSetD1Ev
00000000004d83b4	add	x8, sp, #0x3a8
00000000004d83b8	add	x1, sp, #0x4b0
00000000004d83bc	mov	x0, x28
00000000004d83c0	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000004d83c4	add	x22, x19, #0x80
00000000004d83c8	add	x8, sp, #0x400
00000000004d83cc	add	x0, sp, #0x3a8
00000000004d83d0	mov	x1, x22
00000000004d83d4	bl	__ZNK5ccSetanERKS_
00000000004d83d8	add	x25, x19, #0x658
00000000004d83dc	add	x8, sp, #0x458
00000000004d83e0	add	x0, sp, #0x400
00000000004d83e4	mov	x1, x25
00000000004d83e8	bl	__ZNK5ccSetmiERKS_
00000000004d83ec	add	x0, sp, #0x400
00000000004d83f0	bl	__ZN5ccSetD1Ev
00000000004d83f4	add	x0, sp, #0x3a8
00000000004d83f8	bl	__ZN5ccSetD1Ev
00000000004d83fc	add	x8, sp, #0x350
00000000004d8400	add	x1, sp, #0x458
00000000004d8404	mov	x0, x28
00000000004d8408	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004d840c	add	x26, x19, #0x9c8
00000000004d8410	add	x8, sp, #0x3a8
00000000004d8414	add	x0, sp, #0x350
00000000004d8418	mov	x1, x26
00000000004d841c	bl	__ZNK5ccSetanERKS_
00000000004d8420	add	x27, x27, #0x4c0
00000000004d8424	add	x8, sp, #0x400
00000000004d8428	add	x0, sp, #0x3a8
00000000004d842c	mov	x1, x27
00000000004d8430	bl	__ZNK5ccSetmiERKS_
00000000004d8434	add	x0, sp, #0x3a8
00000000004d8438	bl	__ZN5ccSetD1Ev
00000000004d843c	add	x0, sp, #0x350
00000000004d8440	bl	__ZN5ccSetD1Ev
00000000004d8444	add	x8, sp, #0x350
00000000004d8448	add	x1, sp, #0x400
00000000004d844c	mov	x0, x28
00000000004d8450	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000004d8454	add	x1, x19, #0x708
00000000004d8458	add	x8, sp, #0x2a0
00000000004d845c	mov	x0, x21
00000000004d8460	str	x1, [sp, #0x10]
00000000004d8464	bl	__ZNK5ccSetorERKS_
00000000004d8468	add	x8, sp, #0x2f8
00000000004d846c	add	x0, sp, #0x2a0
00000000004d8470	add	x1, sp, #0x458
00000000004d8474	bl	__ZNK5ccSetmiERKS_
00000000004d8478	add	x8, sp, #0x3a8
00000000004d847c	add	x0, sp, #0x350
00000000004d8480	add	x1, sp, #0x2f8
00000000004d8484	bl	__ZNK5ccSetanERKS_
00000000004d8488	add	x0, sp, #0x2f8
00000000004d848c	bl	__ZN5ccSetD1Ev
00000000004d8490	add	x0, sp, #0x2a0
00000000004d8494	bl	__ZN5ccSetD1Ev
00000000004d8498	add	x0, sp, #0x350
00000000004d849c	bl	__ZN5ccSetD1Ev
00000000004d84a0	mov	x0, x23
00000000004d84a4	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d84a8	add	x8, sp, #0x2f8
00000000004d84ac	add	x1, sp, #0x3a8
00000000004d84b0	bl	__ZNK10ccFragInfo16GetAtomsFragNumsERK5ccSet
00000000004d84b4	add	x8, sp, #0x350
00000000004d84b8	add	x0, sp, #0x2f8
00000000004d84bc	sub	x1, x29, #0xb0
00000000004d84c0	bl	__ZNK5ccSetmiERKS_
00000000004d84c4	add	x1, sp, #0x350
00000000004d84c8	ldr	x0, [sp, #0x20]
00000000004d84cc	bl	__ZN5ccSetaSERKS_
00000000004d84d0	add	x0, sp, #0x350
00000000004d84d4	bl	__ZN5ccSetD1Ev
00000000004d84d8	add	x0, sp, #0x2f8
00000000004d84dc	bl	__ZN5ccSetD1Ev
00000000004d84e0	add	x0, x19, #0x760
00000000004d84e4	add	x8, sp, #0x2a0
00000000004d84e8	ldr	x1, [sp, #0x10]
00000000004d84ec	bl	__ZNK5ccSetorERKS_
00000000004d84f0	add	x8, sp, #0x248
00000000004d84f4	ldr	x0, [sp, #0x30]
00000000004d84f8	mov	w1, #0x10
00000000004d84fc	mov	w2, #0x0
00000000004d8500	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000004d8504	add	x8, sp, #0x2f8
00000000004d8508	add	x0, sp, #0x2a0
00000000004d850c	add	x1, sp, #0x248
00000000004d8510	bl	__ZNK5ccSetorERKS_
00000000004d8514	add	x8, sp, #0x350
00000000004d8518	add	x0, sp, #0x2f8
00000000004d851c	mov	x1, x22
00000000004d8520	bl	__ZNK5ccSetanERKS_
00000000004d8524	add	x0, sp, #0x2f8
00000000004d8528	bl	__ZN5ccSetD1Ev
00000000004d852c	add	x0, sp, #0x248
00000000004d8530	bl	__ZN5ccSetD1Ev
00000000004d8534	add	x0, sp, #0x2a0
00000000004d8538	bl	__ZN5ccSetD1Ev
00000000004d853c	add	x8, sp, #0x248
00000000004d8540	add	x1, sp, #0x350
00000000004d8544	mov	x0, x28
00000000004d8548	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004d854c	add	x8, sp, #0x2a0
00000000004d8550	add	x0, sp, #0x248
00000000004d8554	mov	x1, x26
00000000004d8558	bl	__ZNK5ccSetanERKS_
00000000004d855c	add	x8, sp, #0x2f8
00000000004d8560	add	x0, sp, #0x2a0
00000000004d8564	mov	x1, x27
00000000004d8568	bl	__ZNK5ccSetmiERKS_
00000000004d856c	add	x0, sp, #0x2a0
00000000004d8570	bl	__ZN5ccSetD1Ev
00000000004d8574	add	x0, sp, #0x248
00000000004d8578	bl	__ZN5ccSetD1Ev
00000000004d857c	add	x8, sp, #0x248
00000000004d8580	add	x1, sp, #0x2f8
00000000004d8584	mov	x0, x28
00000000004d8588	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000004d858c	add	x8, sp, #0x2a0
00000000004d8590	add	x0, sp, #0x248
00000000004d8594	mov	x1, x25
00000000004d8598	bl	__ZNK5ccSetanERKS_
00000000004d859c	add	x0, sp, #0x248
00000000004d85a0	bl	__ZN5ccSetD1Ev
00000000004d85a4	add	x8, sp, #0x198
00000000004d85a8	add	x1, sp, #0x2a0
00000000004d85ac	mov	x0, x28
00000000004d85b0	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004d85b4	add	x8, sp, #0x1f0
00000000004d85b8	add	x0, sp, #0x198
00000000004d85bc	mov	x1, x20
00000000004d85c0	bl	__ZNK5ccSetanERKS_
00000000004d85c4	add	x8, sp, #0x248
00000000004d85c8	add	x0, sp, #0x1f0
00000000004d85cc	mov	x1, x27
00000000004d85d0	bl	__ZNK5ccSetmiERKS_
00000000004d85d4	add	x0, sp, #0x1f0
00000000004d85d8	bl	__ZN5ccSetD1Ev
00000000004d85dc	add	x0, sp, #0x198
00000000004d85e0	bl	__ZN5ccSetD1Ev
00000000004d85e4	add	x8, sp, #0x198
00000000004d85e8	add	x1, sp, #0x248
00000000004d85ec	mov	x0, x28
00000000004d85f0	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000004d85f4	add	x8, sp, #0x1f0
00000000004d85f8	add	x0, sp, #0x198
00000000004d85fc	add	x1, sp, #0x508
00000000004d8600	bl	__ZNK5ccSetanERKS_
00000000004d8604	add	x0, sp, #0x198
00000000004d8608	bl	__ZN5ccSetD1Ev
00000000004d860c	mov	x0, x23
00000000004d8610	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d8614	add	x8, sp, #0x140
00000000004d8618	add	x1, sp, #0x1f0
00000000004d861c	bl	__ZNK10ccFragInfo16GetAtomsFragNumsERK5ccSet
00000000004d8620	add	x8, sp, #0x198
00000000004d8624	add	x0, sp, #0x140
00000000004d8628	sub	x1, x29, #0xb0
00000000004d862c	bl	__ZNK5ccSetmiERKS_
00000000004d8630	add	x1, sp, #0x198
00000000004d8634	ldr	x21, [sp, #0x28]
00000000004d8638	mov	x0, x21
00000000004d863c	bl	__ZN5ccSetaSERKS_
00000000004d8640	add	x0, sp, #0x198
00000000004d8644	bl	__ZN5ccSetD1Ev
00000000004d8648	add	x0, sp, #0x140
00000000004d864c	bl	__ZN5ccSetD1Ev
00000000004d8650	mov	x0, x21
00000000004d8654	mov	w1, #-0x1
00000000004d8658	bl	__ZNK5ccSet7NextMemEi
00000000004d865c	mov	x21, x0
00000000004d8660	add	x27, x19, #0x130
; ... (truncated 517 instructions)
```

### `ccIdentifyIncidentalFragments_Impl::PostStuff(ccMolecule const&) const`

- **符号原名**：`__ZNK34ccIdentifyIncidentalFragments_Impl9PostStuffERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：678 行

```asm
00000000004d773c	stp	x28, x27, [sp, #-0x60]!
00000000004d7740	stp	x26, x25, [sp, #0x10]
00000000004d7744	stp	x24, x23, [sp, #0x20]
00000000004d7748	stp	x22, x21, [sp, #0x30]
00000000004d774c	stp	x20, x19, [sp, #0x40]
00000000004d7750	stp	x29, x30, [sp, #0x50]
00000000004d7754	add	x29, sp, #0x50
00000000004d7758	sub	sp, sp, #0x540
00000000004d775c	mov	x21, x1
00000000004d7760	mov	x23, x0
00000000004d7764	mov	x0, x1
00000000004d7768	mov	w1, #0x20
00000000004d776c	mov	w2, #0x10
00000000004d7770	mov	w3, #0x0
00000000004d7774	mov	x4, #0x0
00000000004d7778	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000004d777c	mov	x22, x0
00000000004d7780	mov	x0, x21
00000000004d7784	bl	__ZNK10ccMolecule5GetPDEv
00000000004d7788	mov	x24, x0
00000000004d778c	mov	x0, x22
00000000004d7790	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d7794	ldr	w26, [x0, #0x48]
00000000004d7798	add	x19, x23, #0x20
00000000004d779c	add	x20, x23, #0x90
00000000004d77a0	add	x8, sp, #0x430
00000000004d77a4	mov	x0, x19
00000000004d77a8	mov	w1, #0x5
00000000004d77ac	bl	__ZN29ccIdentifyIncidentalFragments22FragmentClassification18GetFragmentsOfTypeENS0_12FragmentTypeE
00000000004d77b0	add	x8, sp, #0x488
00000000004d77b4	add	x1, sp, #0x430
00000000004d77b8	mov	x0, x20
00000000004d77bc	bl	__ZNK5ccSetorERKS_
00000000004d77c0	add	x1, x23, #0x140
00000000004d77c4	sub	x8, x29, #0xb0
00000000004d77c8	add	x0, sp, #0x488
00000000004d77cc	stp	x1, x24, [sp]
00000000004d77d0	bl	__ZNK5ccSetorERKS_
00000000004d77d4	add	x0, sp, #0x488
00000000004d77d8	bl	__ZN5ccSetD1Ev
00000000004d77dc	add	x0, sp, #0x430
00000000004d77e0	bl	__ZN5ccSetD1Ev
00000000004d77e4	ldur	w0, [x29, #-0x5c]
00000000004d77e8	tbz	w0, #0x1f, 0x4d77f8
00000000004d77ec	sub	x0, x29, #0xb0
00000000004d77f0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004d77f4	stur	w0, [x29, #-0x5c]
00000000004d77f8	ldur	w8, [x29, #-0x68]
00000000004d77fc	sub	w8, w8, #0x1
00000000004d7800	cmp	w0, w8
00000000004d7804	b.ge	0x4d7f2c
00000000004d7808	ldr	w24, [x23, #0x1c]
00000000004d780c	mov	w8, #0xc000
00000000004d7810	bics	wzr, w8, w24
00000000004d7814	b.eq	0x4d7dec
00000000004d7818	add	x0, sp, #0x488
00000000004d781c	mov	w1, #-0x1
00000000004d7820	bl	__ZN5ccSetC1Ei
00000000004d7824	add	x0, sp, #0x430
00000000004d7828	mov	w1, #-0x1
00000000004d782c	bl	__ZN5ccSetC1Ei
00000000004d7830	add	x0, sp, #0x3d8
00000000004d7834	mov	w1, #-0x1
00000000004d7838	bl	__ZN5ccSetC1Ei
00000000004d783c	add	x0, sp, #0x380
00000000004d7840	mov	w1, #-0x1
00000000004d7844	bl	__ZN5ccSetC1Ei
00000000004d7848	add	x2, sp, #0x488
00000000004d784c	add	x3, sp, #0x430
00000000004d7850	add	x4, sp, #0x3d8
00000000004d7854	add	x5, sp, #0x380
00000000004d7858	mov	x0, x23
00000000004d785c	mov	x1, x21
00000000004d7860	bl	__ZNK34ccIdentifyIncidentalFragments_Impl22PerceiveAcidsAndAminesERK10ccMoleculeR5ccSetS4_S4_S4_
00000000004d7864	add	x8, sp, #0x328
00000000004d7868	add	x0, sp, #0x488
00000000004d786c	add	x1, sp, #0x430
00000000004d7870	bl	__ZNK5ccSetorERKS_
00000000004d7874	add	x8, sp, #0x2d0
00000000004d7878	add	x0, sp, #0x3d8
00000000004d787c	add	x1, sp, #0x380
00000000004d7880	bl	__ZNK5ccSetanERKS_
00000000004d7884	add	x8, sp, #0x278
00000000004d7888	add	x0, sp, #0x3d8
00000000004d788c	add	x1, sp, #0x380
00000000004d7890	bl	__ZNK5ccSetmiERKS_
00000000004d7894	tbnz	w24, #0xe, 0x4d7a2c
00000000004d7898	ldr	w8, [sp, #0x378]
00000000004d789c	cmn	w8, #0x1
00000000004d78a0	b.eq	0x4d7a2c
00000000004d78a4	add	x0, sp, #0x2d0
00000000004d78a8	mov	w1, #-0x1
00000000004d78ac	bl	__ZNK5ccSet7NextMemEi
00000000004d78b0	mov	x28, x0
00000000004d78b4	mov	w25, #0x10
00000000004d78b8	movk	w25, #0x8000, lsl #16
00000000004d78bc	add	x27, x23, #0x38
00000000004d78c0	cmn	w28, #0x1
00000000004d78c4	b.eq	0x4d7944
00000000004d78c8	ldr	x8, [x19]
00000000004d78cc	ldr	w9, [x8, w28, sxtw #2]
00000000004d78d0	and	w9, w9, w25
00000000004d78d4	orr	w9, w9, #0x7
00000000004d78d8	str	w9, [x8, w28, sxtw #2]
00000000004d78dc	mov	x0, x20
00000000004d78e0	mov	x1, x28
00000000004d78e4	mov	w2, #0x1
00000000004d78e8	bl	__ZN5ccSet6SetMemEib
00000000004d78ec	sxtw	x8, w28
00000000004d78f0	ldr	x9, [x19]
00000000004d78f4	ldr	w10, [x9, x8, lsl #2]
00000000004d78f8	orr	w10, w10, #0x10
00000000004d78fc	str	w10, [x9, x8, lsl #2]
00000000004d7900	mov	x0, x27
00000000004d7904	mov	x1, x28
00000000004d7908	mov	w2, #0x0
00000000004d790c	bl	__ZN5ccSet6SetMemEib
00000000004d7910	add	x0, sp, #0x3d8
00000000004d7914	mov	x1, x28
00000000004d7918	mov	w2, #0x0
00000000004d791c	bl	__ZN5ccSet6SetMemEib
00000000004d7920	add	x0, sp, #0x380
00000000004d7924	mov	x1, x28
00000000004d7928	mov	w2, #0x0
00000000004d792c	bl	__ZN5ccSet6SetMemEib
00000000004d7930	add	x0, sp, #0x2d0
00000000004d7934	mov	x1, x28
00000000004d7938	bl	__ZNK5ccSet7NextMemEi
00000000004d793c	mov	x28, x0
00000000004d7940	b	0x4d78c0
00000000004d7944	ldr	w8, [sp, #0x2c8]
00000000004d7948	cmn	w8, #0x1
00000000004d794c	b.eq	0x4d7a2c
00000000004d7950	add	x8, sp, #0x220
00000000004d7954	add	x0, sp, #0x328
00000000004d7958	add	x1, sp, #0x380
00000000004d795c	bl	__ZNK5ccSetanERKS_
00000000004d7960	add	x2, sp, #0x220
00000000004d7964	mov	x0, x23
00000000004d7968	bl	__ZNK34ccIdentifyIncidentalFragments_Impl31RemovingWouldLeaveEmptyStrutureERK10ccMoleculeRK5ccSet
00000000004d796c	tbnz	w0, #0x0, 0x4d7cf8
00000000004d7970	add	x0, sp, #0x220
00000000004d7974	mov	w1, #-0x1
00000000004d7978	bl	__ZNK5ccSet7NextMemEi
00000000004d797c	mov	x28, x0
00000000004d7980	cmn	w28, #0x1
00000000004d7984	b.eq	0x4d7a24
00000000004d7988	ldr	x8, [x19]
00000000004d798c	ldr	w9, [x8, w28, sxtw #2]
00000000004d7990	and	w9, w9, w25
00000000004d7994	orr	w9, w9, #0x7
00000000004d7998	str	w9, [x8, w28, sxtw #2]
00000000004d799c	mov	x0, x20
00000000004d79a0	mov	x1, x28
00000000004d79a4	mov	w2, #0x1
00000000004d79a8	bl	__ZN5ccSet6SetMemEib
00000000004d79ac	sxtw	x8, w28
00000000004d79b0	ldr	x9, [x19]
00000000004d79b4	ldr	w10, [x9, x8, lsl #2]
00000000004d79b8	orr	w10, w10, #0x10
00000000004d79bc	str	w10, [x9, x8, lsl #2]
00000000004d79c0	mov	x0, x27
00000000004d79c4	mov	x1, x28
00000000004d79c8	mov	w2, #0x0
00000000004d79cc	bl	__ZN5ccSet6SetMemEib
00000000004d79d0	add	x0, sp, #0x430
00000000004d79d4	mov	x1, x28
00000000004d79d8	mov	w2, #0x0
00000000004d79dc	bl	__ZN5ccSet6SetMemEib
00000000004d79e0	add	x0, sp, #0x488
00000000004d79e4	mov	x1, x28
00000000004d79e8	mov	w2, #0x0
00000000004d79ec	bl	__ZN5ccSet6SetMemEib
00000000004d79f0	add	x0, sp, #0x328
00000000004d79f4	mov	x1, x28
00000000004d79f8	mov	w2, #0x0
00000000004d79fc	bl	__ZN5ccSet6SetMemEib
00000000004d7a00	add	x0, sp, #0x380
00000000004d7a04	mov	x1, x28
00000000004d7a08	mov	w2, #0x0
00000000004d7a0c	bl	__ZN5ccSet6SetMemEib
00000000004d7a10	add	x0, sp, #0x220
00000000004d7a14	mov	x1, x28
00000000004d7a18	bl	__ZNK5ccSet7NextMemEi
00000000004d7a1c	mov	x28, x0
00000000004d7a20	b	0x4d7980
00000000004d7a24	add	x0, sp, #0x220
00000000004d7a28	bl	__ZN5ccSetD1Ev
00000000004d7a2c	tbnz	w24, #0xf, 0x4d7da8
00000000004d7a30	mov	x0, x21
00000000004d7a34	bl	__ZNK10ccMolecule12GetBladjInfoEv
00000000004d7a38	ldr	x24, [sp, #0x8]
00000000004d7a3c	add	x25, x24, #0x658
00000000004d7a40	add	x8, sp, #0x118
00000000004d7a44	mov	x1, x25
00000000004d7a48	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000004d7a4c	add	x1, x24, #0x7b8
00000000004d7a50	add	x8, sp, #0x170
00000000004d7a54	add	x0, sp, #0x118
00000000004d7a58	bl	__ZNK5ccSetanERKS_
00000000004d7a5c	add	x27, x24, #0x130
00000000004d7a60	add	x8, sp, #0x1c8
00000000004d7a64	add	x0, sp, #0x170
00000000004d7a68	mov	x1, x27
00000000004d7a6c	bl	__ZNK5ccSetmiERKS_
00000000004d7a70	add	x1, x24, #0x238
00000000004d7a74	add	x8, sp, #0x220
00000000004d7a78	add	x0, sp, #0x1c8
00000000004d7a7c	bl	__ZNK5ccSetmiERKS_
00000000004d7a80	add	x0, sp, #0x1c8
00000000004d7a84	bl	__ZN5ccSetD1Ev
00000000004d7a88	add	x0, sp, #0x170
00000000004d7a8c	bl	__ZN5ccSetD1Ev
00000000004d7a90	add	x0, sp, #0x118
00000000004d7a94	bl	__ZN5ccSetD1Ev
00000000004d7a98	add	x0, x24, #0x708
00000000004d7a9c	add	x28, x24, #0x398
00000000004d7aa0	add	x8, sp, #0x118
00000000004d7aa4	mov	x1, x28
00000000004d7aa8	bl	__ZNK5ccSetanERKS_
00000000004d7aac	add	x8, sp, #0x170
00000000004d7ab0	add	x0, sp, #0x118
00000000004d7ab4	mov	x1, x27
00000000004d7ab8	bl	__ZNK5ccSetmiERKS_
00000000004d7abc	add	x1, x24, #0x290
00000000004d7ac0	add	x8, sp, #0x1c8
00000000004d7ac4	add	x0, sp, #0x170
00000000004d7ac8	bl	__ZNK5ccSetmiERKS_
00000000004d7acc	add	x0, sp, #0x170
00000000004d7ad0	bl	__ZN5ccSetD1Ev
00000000004d7ad4	add	x0, sp, #0x118
00000000004d7ad8	bl	__ZN5ccSetD1Ev
00000000004d7adc	add	x8, sp, #0x170
00000000004d7ae0	add	x0, sp, #0x220
00000000004d7ae4	add	x1, sp, #0x1c8
00000000004d7ae8	bl	__ZNK5ccSetorERKS_
00000000004d7aec	cmp	w26, #0x1
00000000004d7af0	b.lt	0x4d7b44
00000000004d7af4	mov	w27, #0x0
00000000004d7af8	mov	w24, #0x1
00000000004d7afc	sub	x0, x29, #0xb0
00000000004d7b00	mov	x1, x27
00000000004d7b04	bl	__ZNK5ccSet5IsMemEi
00000000004d7b08	tbnz	w0, #0x0, 0x4d7b2c
00000000004d7b0c	mov	x0, x22
00000000004d7b10	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d7b14	add	x0, x0, #0x18
00000000004d7b18	mov	x1, x27
00000000004d7b1c	bl	__ZNK10ccSetArrayixEi
00000000004d7b20	add	x1, sp, #0x170
; ... (truncated 428 instructions)
```

### `ccIdentifyIncidentalFragments_Impl::IdentifyRedundantFragments(ccMolecule const&, ccSet const&) const`

- **符号原名**：`__ZNK34ccIdentifyIncidentalFragments_Impl26IdentifyRedundantFragmentsERK10ccMoleculeRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：217 行

```asm
00000000004d73d8	stp	x28, x27, [sp, #-0x60]!
00000000004d73dc	stp	x26, x25, [sp, #0x10]
00000000004d73e0	stp	x24, x23, [sp, #0x20]
00000000004d73e4	stp	x22, x21, [sp, #0x30]
00000000004d73e8	stp	x20, x19, [sp, #0x40]
00000000004d73ec	stp	x29, x30, [sp, #0x50]
00000000004d73f0	add	x29, sp, #0x50
00000000004d73f4	sub	sp, sp, #0x220
00000000004d73f8	ldrb	w8, [x0, #0x1c]
00000000004d73fc	tbnz	w8, #0x6, 0x4d7690
00000000004d7400	mov	x23, x2
00000000004d7404	mov	x19, x1
00000000004d7408	mov	x21, x0
00000000004d740c	mov	x0, x1
00000000004d7410	mov	w1, #0x20
00000000004d7414	mov	w2, #0x10
00000000004d7418	mov	w3, #0x0
00000000004d741c	mov	x4, #0x0
00000000004d7420	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000004d7424	mov	x20, x0
00000000004d7428	mov	x0, x19
00000000004d742c	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000004d7430	mov	x22, x0
00000000004d7434	sub	x8, x29, #0xa8
00000000004d7438	mov	x0, x20
00000000004d743c	mov	x1, x23
00000000004d7440	bl	__ZL22GetFragsSpannedByAtomsRK5ccAdjRK5ccSet
00000000004d7444	sub	x8, x29, #0xc0
00000000004d7448	stp	xzr, xzr, [x29, #-0xb8]
00000000004d744c	add	x26, x8, #0x8
00000000004d7450	stur	x26, [x29, #-0xc0]
00000000004d7454	sub	x0, x29, #0xa8
00000000004d7458	mov	w1, #-0x1
00000000004d745c	bl	__ZNK5ccSet7NextMemEi
00000000004d7460	mov	x23, x0
00000000004d7464	add	x27, sp, #0x8
00000000004d7468	adrp	x24, 1229 ; 0x9a4000
00000000004d746c	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004d7470	cmn	w23, #0x1
00000000004d7474	b.eq	0x4d7508
00000000004d7478	mov	x0, x20
00000000004d747c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d7480	add	x0, x0, #0x18
00000000004d7484	mov	x1, x23
00000000004d7488	bl	__ZNK10ccSetArrayixEi
00000000004d748c	mov	x25, x0
00000000004d7490	mov	x0, x22
00000000004d7494	bl	__ZNK5ccVal13HydrogenAtomsEv
00000000004d7498	mov	x1, x0
00000000004d749c	add	x8, sp, #0x28
00000000004d74a0	mov	x0, x25
00000000004d74a4	bl	__ZNK5ccSetmiERKS_
00000000004d74a8	ldr	w0, [sp, #0x7c]
00000000004d74ac	tbz	w0, #0x1f, 0x4d74bc
00000000004d74b0	add	x0, sp, #0x28
00000000004d74b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004d74b8	str	w0, [sp, #0x7c]
00000000004d74bc	str	w0, [sp, #0x8]
00000000004d74c0	str	x27, [sp, #0x158]
00000000004d74c4	sub	x0, x29, #0xc0
00000000004d74c8	add	x1, sp, #0x8
00000000004d74cc	add	x3, sp, #0x158
00000000004d74d0	add	x4, sp, #0x140
00000000004d74d4	mov	x2, x24
00000000004d74d8	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000004d74dc	add	x0, x0, #0x28
00000000004d74e0	mov	x1, x23
00000000004d74e4	mov	w2, #0x1
00000000004d74e8	bl	__ZN5ccSet6SetMemEib
00000000004d74ec	add	x0, sp, #0x28
00000000004d74f0	bl	__ZN5ccSetD1Ev
00000000004d74f4	sub	x0, x29, #0xa8
00000000004d74f8	mov	x1, x23
00000000004d74fc	bl	__ZNK5ccSet7NextMemEi
00000000004d7500	mov	x23, x0
00000000004d7504	b	0x4d7470
00000000004d7508	ldur	x25, [x29, #-0xc0]
00000000004d750c	cmp	x25, x26
00000000004d7510	b.eq	0x4d767c
00000000004d7514	add	x8, sp, #0x140
00000000004d7518	add	x24, x8, #0x8
00000000004d751c	add	x21, x21, #0x140
00000000004d7520	add	x1, x25, #0x28
00000000004d7524	add	x0, sp, #0x158
00000000004d7528	bl	__ZN5ccSetC1ERKS_
00000000004d752c	ldr	w0, [sp, #0x1ac]
00000000004d7530	tbz	w0, #0x1f, 0x4d7540
00000000004d7534	add	x0, sp, #0x158
00000000004d7538	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004d753c	str	w0, [sp, #0x1ac]
00000000004d7540	cmp	w0, #0x2
00000000004d7544	b.lt	0x4d763c
00000000004d7548	stp	xzr, xzr, [x24]
00000000004d754c	str	x24, [sp, #0x140]
00000000004d7550	add	x0, sp, #0x158
00000000004d7554	mov	w1, #-0x1
00000000004d7558	bl	__ZNK5ccSet7NextMemEi
00000000004d755c	mov	x22, x0
00000000004d7560	cmn	w22, #0x1
00000000004d7564	b.eq	0x4d7630
00000000004d7568	mov	x0, x20
00000000004d756c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d7570	add	x0, x0, #0x18
00000000004d7574	mov	x1, x22
00000000004d7578	bl	__ZNK10ccSetArrayixEi
00000000004d757c	mov	x2, x0
00000000004d7580	strb	wzr, [sp]
00000000004d7584	add	x0, sp, #0x28
00000000004d7588	mov	x1, x19
00000000004d758c	mov	x3, #0x0
00000000004d7590	mov	x4, #0x0
00000000004d7594	mov	x5, #0x0
00000000004d7598	mov	x6, #0x0
00000000004d759c	mov	x7, #0x0
00000000004d75a0	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
00000000004d75a4	add	x0, sp, #0x8
00000000004d75a8	add	x1, sp, #0x28
00000000004d75ac	mov	w2, #0x2
00000000004d75b0	mov	x3, #0x0
00000000004d75b4	mov	x4, #0x0
00000000004d75b8	mov	w5, #0x0
00000000004d75bc	mov	x6, #0x0
00000000004d75c0	mov	w7, #0x1
00000000004d75c4	bl	__ZN15ccCanonicalCodeC1ERK10ccMoleculejPK5ccSetS5_tPK10ccSetArrayb
00000000004d75c8	add	x0, sp, #0x8
00000000004d75cc	bl	__ZNK10ccSerCtOut20BinaryRepresentationEv
00000000004d75d0	mov	x23, x0
00000000004d75d4	add	x0, sp, #0x140
00000000004d75d8	mov	x1, x23
00000000004d75dc	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE4findIS4_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
00000000004d75e0	cmp	x24, x0
00000000004d75e4	b.eq	0x4d75fc
00000000004d75e8	mov	x0, x21
00000000004d75ec	mov	x1, x22
00000000004d75f0	mov	w2, #0x1
00000000004d75f4	bl	__ZN5ccSet6SetMemEib
00000000004d75f8	b	0x4d760c
00000000004d75fc	add	x0, sp, #0x140
00000000004d7600	mov	x1, x23
00000000004d7604	mov	x2, x23
00000000004d7608	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004d760c	add	x0, sp, #0x8
00000000004d7610	bl	__ZN10ccSerCtOutD2Ev
00000000004d7614	add	x0, sp, #0x28
00000000004d7618	bl	__ZN10ccMoleculeD1Ev
00000000004d761c	add	x0, sp, #0x158
00000000004d7620	mov	x1, x22
00000000004d7624	bl	__ZNK5ccSet7NextMemEi
00000000004d7628	mov	x22, x0
00000000004d762c	b	0x4d7560
00000000004d7630	ldr	x1, [sp, #0x148]
00000000004d7634	add	x0, sp, #0x140
00000000004d7638	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d763c	add	x0, sp, #0x158
00000000004d7640	bl	__ZN5ccSetD1Ev
00000000004d7644	ldr	x9, [x25, #0x8]
00000000004d7648	cbz	x9, 0x4d765c
00000000004d764c	mov	x8, x9
00000000004d7650	ldr	x9, [x9]
00000000004d7654	cbnz	x9, 0x4d764c
00000000004d7658	b	0x4d7670
00000000004d765c	ldr	x8, [x25, #0x10]
00000000004d7660	ldr	x9, [x8]
00000000004d7664	cmp	x9, x25
00000000004d7668	mov	x25, x8
00000000004d766c	b.ne	0x4d765c
00000000004d7670	mov	x25, x8
00000000004d7674	cmp	x8, x26
00000000004d7678	b.ne	0x4d7520
00000000004d767c	ldur	x1, [x29, #-0xb8]
00000000004d7680	sub	x0, x29, #0xc0
00000000004d7684	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000004d7688	sub	x0, x29, #0xa8
00000000004d768c	bl	__ZN5ccSetD1Ev
00000000004d7690	add	sp, sp, #0x220
00000000004d7694	ldp	x29, x30, [sp, #0x50]
00000000004d7698	ldp	x20, x19, [sp, #0x40]
00000000004d769c	ldp	x22, x21, [sp, #0x30]
00000000004d76a0	ldp	x24, x23, [sp, #0x20]
00000000004d76a4	ldp	x26, x25, [sp, #0x10]
00000000004d76a8	ldp	x28, x27, [sp], #0x60
00000000004d76ac	ret
00000000004d76b0	b	0x4d76d4
00000000004d76b4	mov	x19, x0
00000000004d76b8	b	0x4d7718
00000000004d76bc	b	0x4d7708
00000000004d76c0	b	0x4d76d4
00000000004d76c4	b	0x4d76d4
00000000004d76c8	mov	x19, x0
00000000004d76cc	add	x0, sp, #0x28
00000000004d76d0	b	0x4d771c
00000000004d76d4	mov	x19, x0
00000000004d76d8	b	0x4d7720
00000000004d76dc	b	0x4d7708
00000000004d76e0	b	0x4d76f0
00000000004d76e4	mov	x19, x0
00000000004d76e8	b	0x4d76fc
00000000004d76ec	b	0x4d7708
00000000004d76f0	mov	x19, x0
00000000004d76f4	add	x0, sp, #0x8
00000000004d76f8	bl	__ZN10ccSerCtOutD2Ev
00000000004d76fc	add	x0, sp, #0x28
00000000004d7700	bl	__ZN10ccMoleculeD1Ev
00000000004d7704	b	0x4d770c
00000000004d7708	mov	x19, x0
00000000004d770c	ldr	x1, [sp, #0x148]
00000000004d7710	add	x0, sp, #0x140
00000000004d7714	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d7718	add	x0, sp, #0x158
00000000004d771c	bl	__ZN5ccSetD1Ev
00000000004d7720	ldur	x1, [x29, #-0xb8]
00000000004d7724	sub	x0, x29, #0xc0
00000000004d7728	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000004d772c	sub	x0, x29, #0xa8
00000000004d7730	bl	__ZN5ccSetD1Ev
00000000004d7734	mov	x0, x19
00000000004d7738	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments_Impl::ReprieveFromIncidental(ccMolecule const&, ccSet const&) const`

- **符号原名**：`__ZNK34ccIdentifyIncidentalFragments_Impl22ReprieveFromIncidentalERK10ccMoleculeRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
00000000004d7200	sub	sp, sp, #0x1f0
00000000004d7204	stp	x28, x27, [sp, #0x1c0]
00000000004d7208	stp	x20, x19, [sp, #0x1d0]
00000000004d720c	stp	x29, x30, [sp, #0x1e0]
00000000004d7210	add	x29, sp, #0x1e0
00000000004d7214	mov	x19, x2
00000000004d7218	mov	x20, x0
00000000004d721c	mov	x0, x1
00000000004d7220	mov	w1, #0x20
00000000004d7224	mov	w2, #0x10
00000000004d7228	mov	w3, #0x0
00000000004d722c	mov	x4, #0x0
00000000004d7230	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000004d7234	sub	x8, x29, #0x78
00000000004d7238	mov	x1, x19
00000000004d723c	bl	__ZL22GetFragsSpannedByAtomsRK5ccAdjRK5ccSet
00000000004d7240	add	x19, x20, #0x20
00000000004d7244	sub	x8, x29, #0xd0
00000000004d7248	mov	x0, x19
00000000004d724c	mov	w1, #0x5
00000000004d7250	bl	__ZN29ccIdentifyIncidentalFragments22FragmentClassification18GetFragmentsOfTypeENS0_12FragmentTypeE
00000000004d7254	add	x8, sp, #0xb8
00000000004d7258	sub	x0, x29, #0x78
00000000004d725c	sub	x1, x29, #0xd0
00000000004d7260	bl	__ZNK5ccSetanERKS_
00000000004d7264	ldrb	w8, [x20, #0x1c]
00000000004d7268	tbnz	w8, #0x7, 0x4d7278
00000000004d726c	ldr	w8, [sp, #0x108]
00000000004d7270	cmn	w8, #0x1
00000000004d7274	b.ne	0x4d72fc
00000000004d7278	add	x8, sp, #0x8
00000000004d727c	mov	x0, x19
00000000004d7280	mov	w1, #0x1
00000000004d7284	bl	__ZN29ccIdentifyIncidentalFragments22FragmentClassification18GetFragmentsOfTypeENS0_12FragmentTypeE
00000000004d7288	add	x8, sp, #0x60
00000000004d728c	sub	x0, x29, #0x78
00000000004d7290	add	x1, sp, #0x8
00000000004d7294	bl	__ZNK5ccSetanERKS_
00000000004d7298	add	x0, sp, #0xb8
00000000004d729c	add	x1, sp, #0x60
00000000004d72a0	bl	__ZN5ccSetpLERKS_
00000000004d72a4	add	x0, sp, #0x60
00000000004d72a8	bl	__ZN5ccSetD1Ev
00000000004d72ac	add	x0, sp, #0x8
00000000004d72b0	bl	__ZN5ccSetD1Ev
00000000004d72b4	ldr	w8, [sp, #0x108]
00000000004d72b8	cmn	w8, #0x1
00000000004d72bc	b.ne	0x4d72fc
00000000004d72c0	add	x8, sp, #0x8
00000000004d72c4	mov	x0, x19
00000000004d72c8	mov	w1, #0x6
00000000004d72cc	bl	__ZN29ccIdentifyIncidentalFragments22FragmentClassification18GetFragmentsOfTypeENS0_12FragmentTypeE
00000000004d72d0	add	x8, sp, #0x60
00000000004d72d4	sub	x0, x29, #0x78
00000000004d72d8	add	x1, sp, #0x8
00000000004d72dc	bl	__ZNK5ccSetanERKS_
00000000004d72e0	add	x0, sp, #0xb8
00000000004d72e4	add	x1, sp, #0x60
00000000004d72e8	bl	__ZN5ccSetaSERKS_
00000000004d72ec	add	x0, sp, #0x60
00000000004d72f0	bl	__ZN5ccSetD1Ev
00000000004d72f4	add	x0, sp, #0x8
00000000004d72f8	bl	__ZN5ccSetD1Ev
00000000004d72fc	add	x0, sp, #0xb8
00000000004d7300	mov	w1, #-0x1
00000000004d7304	bl	__ZNK5ccSet7NextMemEi
00000000004d7308	mov	x20, x0
00000000004d730c	cmn	w20, #0x1
00000000004d7310	b.eq	0x4d7334
00000000004d7314	mov	x0, x19
00000000004d7318	mov	x1, x20
00000000004d731c	bl	__ZN29ccIdentifyIncidentalFragments22FragmentClassification16ReprieveFragmentEi
00000000004d7320	add	x0, sp, #0xb8
00000000004d7324	mov	x1, x20
00000000004d7328	bl	__ZNK5ccSet7NextMemEi
00000000004d732c	mov	x20, x0
00000000004d7330	b	0x4d730c
00000000004d7334	ldr	w8, [sp, #0x108]
00000000004d7338	cmn	w8, #0x1
00000000004d733c	cset	w19, ne
00000000004d7340	add	x0, sp, #0xb8
00000000004d7344	bl	__ZN5ccSetD1Ev
00000000004d7348	sub	x0, x29, #0xd0
00000000004d734c	bl	__ZN5ccSetD1Ev
00000000004d7350	sub	x0, x29, #0x78
00000000004d7354	bl	__ZN5ccSetD1Ev
00000000004d7358	mov	x0, x19
00000000004d735c	ldp	x29, x30, [sp, #0x1e0]
00000000004d7360	ldp	x20, x19, [sp, #0x1d0]
00000000004d7364	ldp	x28, x27, [sp, #0x1c0]
00000000004d7368	add	sp, sp, #0x1f0
00000000004d736c	ret
00000000004d7370	b	0x4d737c
00000000004d7374	b	0x4d738c
00000000004d7378	b	0x4d73b4
00000000004d737c	mov	x19, x0
00000000004d7380	add	x0, sp, #0x60
00000000004d7384	bl	__ZN5ccSetD1Ev
00000000004d7388	b	0x4d7390
00000000004d738c	mov	x19, x0
00000000004d7390	add	x0, sp, #0x8
00000000004d7394	bl	__ZN5ccSetD1Ev
00000000004d7398	b	0x4d73b8
00000000004d739c	b	0x4d73b4
00000000004d73a0	b	0x4d73b4
00000000004d73a4	mov	x19, x0
00000000004d73a8	b	0x4d73c0
00000000004d73ac	mov	x19, x0
00000000004d73b0	b	0x4d73c8
00000000004d73b4	mov	x19, x0
00000000004d73b8	add	x0, sp, #0xb8
00000000004d73bc	bl	__ZN5ccSetD1Ev
00000000004d73c0	sub	x0, x29, #0xd0
00000000004d73c4	bl	__ZN5ccSetD1Ev
00000000004d73c8	sub	x0, x29, #0x78
00000000004d73cc	bl	__ZN5ccSetD1Ev
00000000004d73d0	mov	x0, x19
00000000004d73d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments_Impl::RegisterCustomFragment(ccMolecule const&, int, bool, bool, char const*, bool, ccErr**)`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_Impl22RegisterCustomFragmentERK10ccMoleculeibbPKcbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
00000000004d57c4	stp	x28, x27, [sp, #-0x60]!
00000000004d57c8	stp	x26, x25, [sp, #0x10]
00000000004d57cc	stp	x24, x23, [sp, #0x20]
00000000004d57d0	stp	x22, x21, [sp, #0x30]
00000000004d57d4	stp	x20, x19, [sp, #0x40]
00000000004d57d8	stp	x29, x30, [sp, #0x50]
00000000004d57dc	add	x29, sp, #0x50
00000000004d57e0	sub	sp, sp, #0x2e0
00000000004d57e4	mov	x23, x7
00000000004d57e8	mov	x21, x6
00000000004d57ec	mov	x26, x5
00000000004d57f0	mov	x20, x4
00000000004d57f4	mov	x22, x3
00000000004d57f8	mov	x24, x2
00000000004d57fc	mov	x25, x1
00000000004d5800	mov	x19, x0
00000000004d5804	sub	x0, x29, #0x70
00000000004d5808	mov	w2, #0x2
00000000004d580c	mov	x3, #0x0
00000000004d5810	mov	x4, #0x0
00000000004d5814	mov	w5, #0x0
00000000004d5818	mov	x6, #0x0
00000000004d581c	mov	w7, #0x1
00000000004d5820	bl	__ZN15ccCanonicalCodeC1ERK10ccMoleculejPK5ccSetS5_tPK10ccSetArrayb
00000000004d5824	sub	x0, x29, #0x70
00000000004d5828	bl	__ZNK10ccSerCtOut12NumFragmentsEv
00000000004d582c	cmp	w0, #0x1
00000000004d5830	b.ne	0x4d58e0
00000000004d5834	sub	x27, x29, #0x70
00000000004d5838	sub	x0, x29, #0x70
00000000004d583c	mov	w1, #0x0
00000000004d5840	bl	__ZNK10ccSerCtOut14CodeForNthFragEi
00000000004d5844	mov	x23, x0
00000000004d5848	stp	x26, x27, [sp]
00000000004d584c	add	x0, sp, #0x178
00000000004d5850	mov	x1, x25
00000000004d5854	mov	x2, x24
00000000004d5858	mov	w3, #0x5
00000000004d585c	mov	x4, x21
00000000004d5860	mov	x5, x22
00000000004d5864	mov	x6, x20
00000000004d5868	mov	x7, x23
00000000004d586c	bl	__ZN34ccIdentifyIncidentalFragments_Impl14CounterionInfoC2ERK10ccMoleculeiN29ccIdentifyIncidentalFragments22FragmentClassification12FragmentTypeEbbbRKNSt3__16vectorIhNS7_9allocatorIhEEEEPKcPK15ccCanonicalCode
00000000004d5870	mov	x0, x19
00000000004d5874	mov	x1, x23
00000000004d5878	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIhNS_9allocatorIhEEEEN34ccIdentifyIncidentalFragments_Impl14CounterionInfoEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS3_IS8_EEE4findIS5_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000004d587c	mov	x1, x0
00000000004d5880	add	x8, x19, #0x8
00000000004d5884	cmp	x8, x1
00000000004d5888	b.eq	0x4d5894
00000000004d588c	mov	x0, x19
00000000004d5890	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIhNS_9allocatorIhEEEEN34ccIdentifyIncidentalFragments_Impl14CounterionInfoEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS3_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
00000000004d5894	add	x0, sp, #0x18
00000000004d5898	add	x2, sp, #0x178
00000000004d589c	mov	x1, x23
00000000004d58a0	bl	__ZNSt3__14pairINS_6vectorIhNS_9allocatorIhEEEEN34ccIdentifyIncidentalFragments_Impl14CounterionInfoEEC2B8ue170006IRKS4_RS6_LPv0EEEOT_OT0_
00000000004d58a4	add	x20, sp, #0x18
00000000004d58a8	add	x1, sp, #0x18
00000000004d58ac	add	x2, sp, #0x18
00000000004d58b0	mov	x0, x19
00000000004d58b4	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIhNS_9allocatorIhEEEEN34ccIdentifyIncidentalFragments_Impl14CounterionInfoEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS3_IS8_EEE25__emplace_unique_key_argsIS5_JNS_4pairIS5_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004d58b8	add	x0, x20, #0x18
00000000004d58bc	bl	__ZN34ccIdentifyIncidentalFragments_Impl14CounterionInfoD2Ev
00000000004d58c0	ldr	x0, [sp, #0x18]
00000000004d58c4	cbz	x0, 0x4d58d0
00000000004d58c8	str	x0, [sp, #0x20]
00000000004d58cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d58d0	add	x0, sp, #0x178
00000000004d58d4	bl	__ZN34ccIdentifyIncidentalFragments_Impl14CounterionInfoD2Ev
00000000004d58d8	mov	w19, #0x1
00000000004d58dc	b	0x4d5910
00000000004d58e0	adrp	x1, 1109 ; 0x92a000
00000000004d58e4	add	x1, x1, #0xe9b ; literal pool for: "Each record should contain exactly one counterion (or solvent) fragment"
00000000004d58e8	add	x0, sp, #0x18
00000000004d58ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d58f0	add	x1, sp, #0x18
00000000004d58f4	mov	x0, x23
00000000004d58f8	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000004d58fc	mov	x19, x0
00000000004d5900	ldrsb	w8, [sp, #0x2f]
00000000004d5904	tbz	w8, #0x1f, 0x4d5910
00000000004d5908	ldr	x0, [sp, #0x18]
00000000004d590c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d5910	sub	x0, x29, #0x70
00000000004d5914	bl	__ZN10ccSerCtOutD2Ev
00000000004d5918	mov	x0, x19
00000000004d591c	add	sp, sp, #0x2e0
00000000004d5920	ldp	x29, x30, [sp, #0x50]
00000000004d5924	ldp	x20, x19, [sp, #0x40]
00000000004d5928	ldp	x22, x21, [sp, #0x30]
00000000004d592c	ldp	x24, x23, [sp, #0x20]
00000000004d5930	ldp	x26, x25, [sp, #0x10]
00000000004d5934	ldp	x28, x27, [sp], #0x60
00000000004d5938	ret
00000000004d593c	mov	x19, x0
00000000004d5940	ldrsb	w8, [sp, #0x2f]
00000000004d5944	tbz	w8, #0x1f, 0x4d5988
00000000004d5948	ldr	x0, [sp, #0x18]
00000000004d594c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d5950	b	0x4d5988
00000000004d5954	mov	x19, x0
00000000004d5958	add	x0, sp, #0x18
00000000004d595c	bl	__ZNSt3__14pairINS_6vectorIhNS_9allocatorIhEEEEN34ccIdentifyIncidentalFragments_Impl14CounterionInfoEED1Ev
00000000004d5960	b	0x4d5978
00000000004d5964	b	0x4d5974
00000000004d5968	b	0x4d5984
00000000004d596c	b	0x4d5984
00000000004d5970	b	0x4d5984
00000000004d5974	mov	x19, x0
00000000004d5978	add	x0, sp, #0x178
00000000004d597c	bl	__ZN34ccIdentifyIncidentalFragments_Impl14CounterionInfoD2Ev
00000000004d5980	b	0x4d5988
00000000004d5984	mov	x19, x0
00000000004d5988	sub	x0, x29, #0x70
00000000004d598c	bl	__ZN10ccSerCtOutD2Ev
00000000004d5990	mov	x0, x19
00000000004d5994	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments_Impl::RegisterDefaultCustomFragment(char const*, bool)`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_Impl29RegisterDefaultCustomFragmentEPKcb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
00000000004d6fb0	sub	sp, sp, #0x60
00000000004d6fb4	stp	x24, x23, [sp, #0x20]
00000000004d6fb8	stp	x22, x21, [sp, #0x30]
00000000004d6fbc	stp	x20, x19, [sp, #0x40]
00000000004d6fc0	stp	x29, x30, [sp, #0x50]
00000000004d6fc4	add	x29, sp, #0x50
00000000004d6fc8	mov	x20, x2
00000000004d6fcc	mov	x21, x1
00000000004d6fd0	mov	x22, x0
00000000004d6fd4	add	x0, sp, #0x8
00000000004d6fd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d6fdc	add	x0, sp, #0x8
00000000004d6fe0	mov	w1, #0x0
00000000004d6fe4	mov	x2, #0x0
00000000004d6fe8	mov	x3, #0x0
00000000004d6fec	mov	x4, #0x0
00000000004d6ff0	bl	__Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
00000000004d6ff4	mov	x19, x0
00000000004d6ff8	ldrsb	w8, [sp, #0x1f]
00000000004d6ffc	tbnz	w8, #0x1f, 0x4d7008
00000000004d7000	cbnz	x19, 0x4d7014
00000000004d7004	b	0x4d70c0
00000000004d7008	ldr	x0, [sp, #0x8]
00000000004d700c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d7010	cbz	x19, 0x4d70c0
00000000004d7014	adrp	x1, 1259 ; 0x9c2000
00000000004d7018	add	x1, x1, #0x98
00000000004d701c	adrp	x2, 1278 ; 0x9d5000
00000000004d7020	add	x2, x2, #0xc68
00000000004d7024	mov	x0, x19
00000000004d7028	mov	x3, #0x0
00000000004d702c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000004d7030	cbz	x0, 0x4d70b0
00000000004d7034	mov	x23, x0
00000000004d7038	mov	w24, #0x0
00000000004d703c	ldr	x8, [x23]
00000000004d7040	ldr	x8, [x8, #0x130]
00000000004d7044	mov	x0, x23
00000000004d7048	blr	x8
00000000004d704c	cmp	w24, w0
00000000004d7050	b.ge	0x4d708c
00000000004d7054	ldr	x8, [x23]
00000000004d7058	ldr	x8, [x8, #0x190]
00000000004d705c	mov	x0, x23
00000000004d7060	mov	x1, x24
00000000004d7064	blr	x8
00000000004d7068	ldr	w8, [x0, #0x14]
00000000004d706c	cmp	w8, #0x8
00000000004d7070	b.ne	0x4d7084
00000000004d7074	ldr	w8, [x0, #0x30]
00000000004d7078	cmn	w8, #0x1
00000000004d707c	b.ne	0x4d7084
00000000004d7080	str	wzr, [x0, #0x30]
00000000004d7084	add	w24, w24, #0x1
00000000004d7088	b	0x4d703c
00000000004d708c	mov	x0, x22
00000000004d7090	mov	x1, x23
00000000004d7094	mov	w2, #0x0
00000000004d7098	mov	w3, #0x0
00000000004d709c	mov	w4, #0x0
00000000004d70a0	mov	x5, x21
00000000004d70a4	mov	x6, x20
00000000004d70a8	mov	w7, #0x20
00000000004d70ac	bl	__ZN34ccIdentifyIncidentalFragments_Impl22RegisterCustomFragmentERK10ccMoleculeibbPKcbPP5ccErr
00000000004d70b0	ldr	x8, [x19]
00000000004d70b4	ldr	x8, [x8, #0x8]
00000000004d70b8	mov	x0, x19
00000000004d70bc	blr	x8
00000000004d70c0	ldp	x29, x30, [sp, #0x50]
00000000004d70c4	ldp	x20, x19, [sp, #0x40]
00000000004d70c8	ldp	x22, x21, [sp, #0x30]
00000000004d70cc	ldp	x24, x23, [sp, #0x20]
00000000004d70d0	add	sp, sp, #0x60
00000000004d70d4	ret
00000000004d70d8	b	0x4d70f8
00000000004d70dc	mov	x20, x0
00000000004d70e0	ldrsb	w8, [sp, #0x1f]
00000000004d70e4	tbz	w8, #0x1f, 0x4d710c
00000000004d70e8	ldr	x0, [sp, #0x8]
00000000004d70ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d70f0	b	0x4d710c
00000000004d70f4	b	0x4d70f8
00000000004d70f8	mov	x20, x0
00000000004d70fc	ldr	x8, [x19]
00000000004d7100	ldr	x8, [x8, #0x8]
00000000004d7104	mov	x0, x19
00000000004d7108	blr	x8
00000000004d710c	mov	x0, x20
00000000004d7110	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments_Impl::ccIdentifyIncidentalFragments_Impl(bool, unsigned int)`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_ImplC2Ebj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
00000000004d9c08	stp	x24, x23, [sp, #-0x40]!
00000000004d9c0c	stp	x22, x21, [sp, #0x10]
00000000004d9c10	stp	x20, x19, [sp, #0x20]
00000000004d9c14	stp	x29, x30, [sp, #0x30]
00000000004d9c18	add	x29, sp, #0x30
00000000004d9c1c	mov	x22, x1
00000000004d9c20	mov	x19, x0
00000000004d9c24	str	xzr, [x0, #0x10]
00000000004d9c28	mov	x8, x0
00000000004d9c2c	str	xzr, [x8, #0x8]!
00000000004d9c30	str	x8, [x0]
00000000004d9c34	str	w2, [x0, #0x18]
00000000004d9c38	add	x20, x0, #0x20
00000000004d9c3c	add	x21, x0, #0x38
00000000004d9c40	stur	xzr, [x0, #0x1c]
00000000004d9c44	stur	xzr, [x0, #0x2c]
00000000004d9c48	stur	xzr, [x0, #0x24]
00000000004d9c4c	str	wzr, [x0, #0x34]
00000000004d9c50	mov	x0, x21
00000000004d9c54	mov	w1, #-0x1
00000000004d9c58	bl	__ZN5ccSetC1Ei
00000000004d9c5c	add	x23, x19, #0x90
00000000004d9c60	mov	x0, x23
00000000004d9c64	mov	w1, #-0x1
00000000004d9c68	bl	__ZN5ccSetC1Ei
00000000004d9c6c	add	x24, x19, #0xe8
00000000004d9c70	mov	x0, x24
00000000004d9c74	mov	w1, #-0x1
00000000004d9c78	bl	__ZN5ccSetC1Ei
00000000004d9c7c	add	x0, x19, #0x140
00000000004d9c80	mov	w1, #-0x1
00000000004d9c84	bl	__ZN5ccSetC1Ei
00000000004d9c88	add	x21, x19, #0x198
00000000004d9c8c	mov	x0, x21
00000000004d9c90	mov	w1, #-0x1
00000000004d9c94	bl	__ZN5ccSetC1Ei
00000000004d9c98	cbz	w22, 0x4d9ca4
00000000004d9c9c	mov	x0, x19
00000000004d9ca0	bl	__ZN34ccIdentifyIncidentalFragments_Impl31PrimeWithCommonOrganicFragmentsEv
00000000004d9ca4	mov	x0, x19
00000000004d9ca8	ldp	x29, x30, [sp, #0x30]
00000000004d9cac	ldp	x20, x19, [sp, #0x20]
00000000004d9cb0	ldp	x22, x21, [sp, #0x10]
00000000004d9cb4	ldp	x24, x23, [sp], #0x40
00000000004d9cb8	ret
00000000004d9cbc	mov	x22, x0
00000000004d9cc0	mov	x0, x21
00000000004d9cc4	bl	__ZN5ccSetD1Ev
00000000004d9cc8	b	0x4d9cd0
00000000004d9ccc	mov	x22, x0
00000000004d9cd0	mov	x0, x20
00000000004d9cd4	bl	__ZN29ccIdentifyIncidentalFragments22FragmentClassificationD1Ev
00000000004d9cd8	b	0x4d9d20
00000000004d9cdc	mov	x22, x0
00000000004d9ce0	mov	x0, x24
00000000004d9ce4	bl	__ZN5ccSetD1Ev
00000000004d9ce8	b	0x4d9cf0
00000000004d9cec	mov	x22, x0
00000000004d9cf0	mov	x0, x23
00000000004d9cf4	bl	__ZN5ccSetD1Ev
00000000004d9cf8	b	0x4d9d00
00000000004d9cfc	mov	x22, x0
00000000004d9d00	mov	x0, x21
00000000004d9d04	bl	__ZN5ccSetD1Ev
00000000004d9d08	b	0x4d9d10
00000000004d9d0c	mov	x22, x0
00000000004d9d10	ldr	x0, [x20]
00000000004d9d14	cbz	x0, 0x4d9d20
00000000004d9d18	str	x0, [x19, #0x28]
00000000004d9d1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d9d20	ldr	x1, [x19, #0x8]
00000000004d9d24	mov	x0, x19
00000000004d9d28	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIhNS_9allocatorIhEEEEN34ccIdentifyIncidentalFragments_Impl14CounterionInfoEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS3_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004d9d2c	mov	x0, x22
00000000004d9d30	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments_Impl::PrimeWithCommonOrganicFragments()`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_Impl31PrimeWithCommonOrganicFragmentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000004d5a40	stp	x22, x21, [sp, #-0x30]!
00000000004d5a44	stp	x20, x19, [sp, #0x10]
00000000004d5a48	stp	x29, x30, [sp, #0x20]
00000000004d5a4c	add	x29, sp, #0x20
00000000004d5a50	sub	sp, sp, #0x340
00000000004d5a54	mov	x19, x0
00000000004d5a58	adrp	x8, 1231 ; 0x9a4000
00000000004d5a5c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004d5a60	ldr	x8, [x8]
00000000004d5a64	stur	x8, [x29, #-0x28]
00000000004d5a68	adrp	x1, 1269 ; 0x9ca000
00000000004d5a6c	add	x1, x1, #0x8d0
00000000004d5a70	add	x20, sp, #0xe8
00000000004d5a74	add	x0, sp, #0xe8
00000000004d5a78	mov	w2, #0x250
00000000004d5a7c	bl	0x889688 ; symbol stub for: _memcpy
00000000004d5a80	adrp	x8, 1269 ; 0x9ca000
00000000004d5a84	add	x8, x8, #0xb20
00000000004d5a88	ldp	q0, q1, [x8, #0xa0]
00000000004d5a8c	stp	q0, q1, [sp, #0xa0]
00000000004d5a90	ldp	q0, q1, [x8, #0xc0]
00000000004d5a94	stp	q0, q1, [sp, #0xc0]
00000000004d5a98	ldp	q0, q1, [x8, #0x60]
00000000004d5a9c	stp	q0, q1, [sp, #0x60]
00000000004d5aa0	ldp	q0, q1, [x8, #0x80]
00000000004d5aa4	stp	q0, q1, [sp, #0x80]
00000000004d5aa8	ldp	q0, q1, [x8, #0x20]
00000000004d5aac	stp	q0, q1, [sp, #0x20]
00000000004d5ab0	ldp	q0, q1, [x8, #0x40]
00000000004d5ab4	stp	q0, q1, [sp, #0x40]
00000000004d5ab8	ldp	q0, q1, [x8]
00000000004d5abc	adrp	x1, 1109 ; 0x92a000
00000000004d5ac0	add	x1, x1, #0xee3 ; literal pool for: "O=C([O-])CNC(C)=O"
00000000004d5ac4	mov	w21, #0x8
00000000004d5ac8	stp	q0, q1, [sp]
00000000004d5acc	ldrb	w8, [x1]
00000000004d5ad0	cbz	w8, 0x4d5ae0
00000000004d5ad4	mov	x0, x19
00000000004d5ad8	mov	w2, #0x0
00000000004d5adc	bl	__ZN34ccIdentifyIncidentalFragments_Impl29RegisterDefaultCustomFragmentEPKcb
00000000004d5ae0	ldr	x1, [x20, x21]
00000000004d5ae4	add	x21, x21, #0x8
00000000004d5ae8	cbnz	x1, 0x4d5acc
00000000004d5aec	adrp	x1, 1110 ; 0x92b000
00000000004d5af0	add	x1, x1, #0x635 ; literal pool for: "CC(=O)C"
00000000004d5af4	mov	w20, #0x8
00000000004d5af8	mov	x21, sp
00000000004d5afc	ldrb	w8, [x1]
00000000004d5b00	cbz	w8, 0x4d5b10
00000000004d5b04	mov	x0, x19
00000000004d5b08	mov	w2, #0x1
00000000004d5b0c	bl	__ZN34ccIdentifyIncidentalFragments_Impl29RegisterDefaultCustomFragmentEPKcb
00000000004d5b10	ldr	x1, [x21, x20]
00000000004d5b14	add	x20, x20, #0x8
00000000004d5b18	cbnz	x1, 0x4d5afc
00000000004d5b1c	ldur	x8, [x29, #-0x28]
00000000004d5b20	adrp	x9, 1231 ; 0x9a4000
00000000004d5b24	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004d5b28	ldr	x9, [x9]
00000000004d5b2c	cmp	x9, x8
00000000004d5b30	b.ne	0x4d5b48
00000000004d5b34	add	sp, sp, #0x340
00000000004d5b38	ldp	x29, x30, [sp, #0x20]
00000000004d5b3c	ldp	x20, x19, [sp, #0x10]
00000000004d5b40	ldp	x22, x21, [sp], #0x30
00000000004d5b44	ret
00000000004d5b48	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `ccIdentifyIncidentalFragments_Impl::GetCustomFragmentInfo(int, int&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccIdentifyIncidentalFragments::FragmentClassification::FragmentType&, bool&, bool&, bool&)`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_Impl21GetCustomFragmentInfoEiRiRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERN29ccIdentifyIncidentalFragments22FragmentClassification12FragmentTypeERbSD_SD_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000004d6dfc	stp	x22, x21, [sp, #-0x30]!
00000000004d6e00	stp	x20, x19, [sp, #0x10]
00000000004d6e04	stp	x29, x30, [sp, #0x20]
00000000004d6e08	add	x29, sp, #0x20
00000000004d6e0c	tbnz	w1, #0x1f, 0x4d6eac
00000000004d6e10	ldr	w8, [x0, #0x10]
00000000004d6e14	cmp	w8, w1
00000000004d6e18	b.lt	0x4d6eac
00000000004d6e1c	mov	x19, x7
00000000004d6e20	mov	x20, x6
00000000004d6e24	mov	x21, x5
00000000004d6e28	ldr	x9, [x0]
00000000004d6e2c	cbz	w1, 0x4d6e74
00000000004d6e30	mov	w8, #0x0
00000000004d6e34	ldr	x10, [x9, #0x8]
00000000004d6e38	cbz	x10, 0x4d6e4c
00000000004d6e3c	mov	x22, x10
00000000004d6e40	ldr	x10, [x10]
00000000004d6e44	cbnz	x10, 0x4d6e3c
00000000004d6e48	b	0x4d6e60
00000000004d6e4c	ldr	x22, [x9, #0x10]
00000000004d6e50	ldr	x10, [x22]
00000000004d6e54	cmp	x10, x9
00000000004d6e58	mov	x9, x22
00000000004d6e5c	b.ne	0x4d6e4c
00000000004d6e60	add	w8, w8, #0x1
00000000004d6e64	mov	x9, x22
00000000004d6e68	cmp	w8, w1
00000000004d6e6c	b.ne	0x4d6e34
00000000004d6e70	b	0x4d6e78
00000000004d6e74	mov	x22, x9
00000000004d6e78	ldr	w8, [x22, #0x150]
00000000004d6e7c	str	w8, [x2]
00000000004d6e80	ldr	w8, [x22, #0x154]
00000000004d6e84	str	w8, [x4]
00000000004d6e88	add	x1, x22, #0x168
00000000004d6e8c	mov	x0, x3
00000000004d6e90	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004d6e94	ldrb	w8, [x22, #0x159]
00000000004d6e98	strb	w8, [x21]
00000000004d6e9c	ldrb	w8, [x22, #0x15a]
00000000004d6ea0	strb	w8, [x20]
00000000004d6ea4	ldrb	w8, [x22, #0x158]
00000000004d6ea8	strb	w8, [x19]
00000000004d6eac	ldp	x29, x30, [sp, #0x20]
00000000004d6eb0	ldp	x20, x19, [sp, #0x10]
00000000004d6eb4	ldp	x22, x21, [sp], #0x30
00000000004d6eb8	ret
```

### `ccIdentifyIncidentalFragments_Impl::CounterionInfo::CounterionInfo(ccMolecule const&, int, ccIdentifyIncidentalFragments::FragmentClassification::FragmentType, bool, bool, bool, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, char const*, ccCanonicalCode const*)`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_Impl14CounterionInfoC2ERK10ccMoleculeiN29ccIdentifyIncidentalFragments22FragmentClassification12FragmentTypeEbbbRKNSt3__16vectorIhNS7_9allocatorIhEEEEPKcPK15ccCanonicalCode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000004d9d34	stp	x26, x25, [sp, #-0x50]!
00000000004d9d38	stp	x24, x23, [sp, #0x10]
00000000004d9d3c	stp	x22, x21, [sp, #0x20]
00000000004d9d40	stp	x20, x19, [sp, #0x30]
00000000004d9d44	stp	x29, x30, [sp, #0x40]
00000000004d9d48	add	x29, sp, #0x40
00000000004d9d4c	mov	x21, x6
00000000004d9d50	mov	x22, x5
00000000004d9d54	mov	x23, x4
00000000004d9d58	mov	x24, x3
00000000004d9d5c	mov	x25, x2
00000000004d9d60	mov	x19, x0
00000000004d9d64	ldr	x20, [x29, #0x10]
00000000004d9d68	bl	__ZN10ccMoleculeC1ERKS_
00000000004d9d6c	str	w25, [x0, #0x118]
00000000004d9d70	str	w24, [x0, #0x11c]
00000000004d9d74	strb	w23, [x0, #0x120]
00000000004d9d78	strb	w22, [x0, #0x121]
00000000004d9d7c	strb	w21, [x0, #0x122]
00000000004d9d80	add	x8, x0, #0x128
00000000004d9d84	movi.2d	v0, #0000000000000000
00000000004d9d88	stp	q0, q0, [x8]
00000000004d9d8c	ldr	w8, [x0, #0x30]
00000000004d9d90	orr	w8, w8, #0x1000
00000000004d9d94	str	w8, [x0, #0x30]
00000000004d9d98	cbz	x20, 0x4d9dac
00000000004d9d9c	add	x21, x19, #0x130
00000000004d9da0	mov	x0, x21
00000000004d9da4	mov	x1, x20
00000000004d9da8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004d9dac	mov	x0, x19
00000000004d9db0	ldp	x29, x30, [sp, #0x40]
00000000004d9db4	ldp	x20, x19, [sp, #0x30]
00000000004d9db8	ldp	x22, x21, [sp, #0x20]
00000000004d9dbc	ldp	x24, x23, [sp, #0x10]
00000000004d9dc0	ldp	x26, x25, [sp], #0x50
00000000004d9dc4	ret
00000000004d9dc8	mov	x20, x0
00000000004d9dcc	ldrsb	w8, [x19, #0x147]
00000000004d9dd0	tbz	w8, #0x1f, 0x4d9ddc
00000000004d9dd4	ldr	x0, [x21]
00000000004d9dd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d9ddc	mov	x0, x19
00000000004d9de0	bl	__ZN10ccMoleculeD1Ev
00000000004d9de4	mov	x0, x20
00000000004d9de8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments_Impl::ClearCustomFragmentList()`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_Impl23ClearCustomFragmentListEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000004d59a0	stp	x22, x21, [sp, #-0x30]!
00000000004d59a4	stp	x20, x19, [sp, #0x10]
00000000004d59a8	stp	x29, x30, [sp, #0x20]
00000000004d59ac	add	x29, sp, #0x20
00000000004d59b0	mov	x19, x0
00000000004d59b4	mov	x20, x0
00000000004d59b8	ldr	x21, [x20], #0x8
00000000004d59bc	cmp	x21, x20
00000000004d59c0	b.eq	0x4d5a14
00000000004d59c4	ldr	x0, [x21, #0x160]
00000000004d59c8	cbz	x0, 0x4d59d8
00000000004d59cc	ldr	x8, [x0]
00000000004d59d0	ldr	x8, [x8, #0x8]
00000000004d59d4	blr	x8
00000000004d59d8	str	xzr, [x21, #0x160]
00000000004d59dc	ldr	x9, [x21, #0x8]
00000000004d59e0	cbz	x9, 0x4d59f4
00000000004d59e4	mov	x8, x9
00000000004d59e8	ldr	x9, [x9]
00000000004d59ec	cbnz	x9, 0x4d59e4
00000000004d59f0	b	0x4d5a08
00000000004d59f4	ldr	x8, [x21, #0x10]
00000000004d59f8	ldr	x9, [x8]
00000000004d59fc	cmp	x9, x21
00000000004d5a00	mov	x21, x8
00000000004d5a04	b.ne	0x4d59f4
00000000004d5a08	mov	x21, x8
00000000004d5a0c	cmp	x8, x20
00000000004d5a10	b.ne	0x4d59c4
00000000004d5a14	ldr	x1, [x19, #0x8]
00000000004d5a18	mov	x0, x19
00000000004d5a1c	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIhNS_9allocatorIhEEEEN34ccIdentifyIncidentalFragments_Impl14CounterionInfoEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS3_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004d5a20	stp	xzr, xzr, [x19, #0x8]
00000000004d5a24	str	x20, [x19]
00000000004d5a28	ldp	x29, x30, [sp, #0x20]
00000000004d5a2c	ldp	x20, x19, [sp, #0x10]
00000000004d5a30	ldp	x22, x21, [sp], #0x30
00000000004d5a34	ret
```

### `ccIdentifyIncidentalFragments_Impl::RemovingWouldLeaveEmptyStruture(ccMolecule const&, ccSet const&) const`

- **符号原名**：`__ZNK34ccIdentifyIncidentalFragments_Impl31RemovingWouldLeaveEmptyStrutureERK10ccMoleculeRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000004d8e78	sub	sp, sp, #0xd0
00000000004d8e7c	stp	x20, x19, [sp, #0xb0]
00000000004d8e80	stp	x29, x30, [sp, #0xc0]
00000000004d8e84	add	x29, sp, #0xc0
00000000004d8e88	mov	x19, x0
00000000004d8e8c	add	x1, x0, #0x90
00000000004d8e90	mov	x8, sp
00000000004d8e94	mov	x0, x2
00000000004d8e98	bl	__ZNK5ccSetorERKS_
00000000004d8e9c	add	x1, x19, #0x140
00000000004d8ea0	add	x8, sp, #0x58
00000000004d8ea4	mov	x0, sp
00000000004d8ea8	bl	__ZNK5ccSetorERKS_
00000000004d8eac	add	x0, sp, #0x58
00000000004d8eb0	bl	__ZNK5ccSet8IsFilledEv
00000000004d8eb4	mov	x19, x0
00000000004d8eb8	add	x0, sp, #0x58
00000000004d8ebc	bl	__ZN5ccSetD1Ev
00000000004d8ec0	mov	x0, sp
00000000004d8ec4	bl	__ZN5ccSetD1Ev
00000000004d8ec8	mov	x0, x19
00000000004d8ecc	ldp	x29, x30, [sp, #0xc0]
00000000004d8ed0	ldp	x20, x19, [sp, #0xb0]
00000000004d8ed4	add	sp, sp, #0xd0
00000000004d8ed8	ret
00000000004d8edc	mov	x19, x0
00000000004d8ee0	add	x0, sp, #0x58
00000000004d8ee4	bl	__ZN5ccSetD1Ev
00000000004d8ee8	b	0x4d8ef0
00000000004d8eec	mov	x19, x0
00000000004d8ef0	mov	x0, sp
00000000004d8ef4	bl	__ZN5ccSetD1Ev
00000000004d8ef8	mov	x0, x19
00000000004d8efc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments_Impl::~ccIdentifyIncidentalFragments_Impl()`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_ImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000004d6ebc	stp	x20, x19, [sp, #-0x20]!
00000000004d6ec0	stp	x29, x30, [sp, #0x10]
00000000004d6ec4	add	x29, sp, #0x10
00000000004d6ec8	mov	x19, x0
00000000004d6ecc	bl	__ZN34ccIdentifyIncidentalFragments_Impl23ClearCustomFragmentListEv
00000000004d6ed0	add	x0, x19, #0x198
00000000004d6ed4	bl	__ZN5ccSetD1Ev
00000000004d6ed8	add	x0, x19, #0x140
00000000004d6edc	bl	__ZN5ccSetD1Ev
00000000004d6ee0	add	x0, x19, #0xe8
00000000004d6ee4	bl	__ZN5ccSetD1Ev
00000000004d6ee8	add	x0, x19, #0x90
00000000004d6eec	bl	__ZN5ccSetD1Ev
00000000004d6ef0	add	x0, x19, #0x38
00000000004d6ef4	bl	__ZN5ccSetD1Ev
00000000004d6ef8	ldr	x0, [x19, #0x20]
00000000004d6efc	cbz	x0, 0x4d6f08
00000000004d6f00	str	x0, [x19, #0x28]
00000000004d6f04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d6f08	ldr	x1, [x19, #0x8]
00000000004d6f0c	mov	x0, x19
00000000004d6f10	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIhNS_9allocatorIhEEEEN34ccIdentifyIncidentalFragments_Impl14CounterionInfoEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS3_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004d6f14	mov	x0, x19
00000000004d6f18	ldp	x29, x30, [sp, #0x10]
00000000004d6f1c	ldp	x20, x19, [sp], #0x20
00000000004d6f20	ret
00000000004d6f24	bl	___clang_call_terminate
```

### `ccIdentifyIncidentalFragments_Impl::GetSearchOptionsForAbas()`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_Impl23GetSearchOptionsForAbasEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000004d6d80	stp	x20, x19, [sp, #-0x20]!
00000000004d6d84	stp	x29, x30, [sp, #0x10]
00000000004d6d88	add	x29, sp, #0x10
00000000004d6d8c	adrp	x8, 1311 ; 0x9f5000
00000000004d6d90	ldrb	w8, [x8, #0xc3c]
00000000004d6d94	mov	w9, #0x9
00000000004d6d98	tst	w8, w9
00000000004d6d9c	b.ne	0x4d6dcc
00000000004d6da0	adrp	x19, 1311 ; 0x9f5000
00000000004d6da4	add	x19, x19, #0xc3c
00000000004d6da8	mov	x0, x19
00000000004d6dac	mov	w1, #0x1
00000000004d6db0	mov	w2, #0x0
00000000004d6db4	bl	__ZN15ccSearchOptions11SetDefaultsEbb
00000000004d6db8	ldr	w8, [x19]
00000000004d6dbc	and	w8, w8, #0xfffff7ff
00000000004d6dc0	mov	w9, #0x2308
00000000004d6dc4	orr	w8, w8, w9
00000000004d6dc8	str	w8, [x19]
00000000004d6dcc	adrp	x0, 1311 ; 0x9f5000
00000000004d6dd0	add	x0, x0, #0xc3c
00000000004d6dd4	ldp	x29, x30, [sp, #0x10]
00000000004d6dd8	ldp	x20, x19, [sp], #0x20
00000000004d6ddc	ret
```

### `ccIdentifyIncidentalFragments_Impl::CounterionInfo::~CounterionInfo()`

- **符号原名**：`__ZN34ccIdentifyIncidentalFragments_Impl14CounterionInfoD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000004d9eac	stp	x20, x19, [sp, #-0x20]!
00000000004d9eb0	stp	x29, x30, [sp, #0x10]
00000000004d9eb4	add	x29, sp, #0x10
00000000004d9eb8	mov	x19, x0
00000000004d9ebc	ldrsb	w8, [x0, #0x147]
00000000004d9ec0	tbz	w8, #0x1f, 0x4d9ecc
00000000004d9ec4	ldr	x0, [x19, #0x130]
00000000004d9ec8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d9ecc	mov	x0, x19
00000000004d9ed0	ldp	x29, x30, [sp, #0x10]
00000000004d9ed4	ldp	x20, x19, [sp], #0x20
00000000004d9ed8	b	__ZN10ccMoleculeD1Ev
```


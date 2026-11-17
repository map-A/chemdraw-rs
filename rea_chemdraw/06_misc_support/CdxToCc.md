# 类反汇编规范：`CdxToCc`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：24

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdxToCc::CdxToCc(CDXDocument const*, unsigned int)` | 116 | Complex |
| `CdxToCc::CdxToCc(CDXDocument const*, unsigned int)` | 1 | Trivial/Inline |
| `CdxToCc::XtoC_UnsupportedFeature(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CdxToCc::ParseSeverity)` | 175 | Complex |
| `CdxToCc::XtoC_ParseError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CdxToCc::ParseSeverity) const` | 40 | Complex |
| `CdxToCc::CdxToCc_Coordinates(CDXGraphicObject const*, CDXObject const*)` | 59 | Complex |
| `CdxToCc::UseCoordinatesFromCdxObject(CDXGraphicObject const*, ccAtom*, CDXObject const*)` | 16 | Medium |
| `CdxToCc::XtoC_ElementType(int, int)` | 37 | Complex |
| `CdxToCc::XtoC_ReadFragment(CDXObject const*, ccMolecule&, std::__1::map<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>&, std::__1::map<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>&, CdxToCcFragPostProcessing&, std::__1::vector<int, std::__1::allocator<int>>*, CDXObject const*, ccReaction*)` | 2241 | Complex |
| `CdxToCc::XtoC_NoteFragmentAtom(CDXObject const*, ccMolecule*, int)` | 44 | Complex |
| `CdxToCc::XtoC_LoadFragment(ccRGroupTable&, int, CDXFragment const&, ccMolecule*, CDXNode const*, int, bool)` | 162 | Complex |
| `CdxToCc::XtoC_WholeMoleculeProcessing(ccMolecule&, std::__1::map<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>&, std::__1::map<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>&, CdxToCcFragPostProcessing&)` | 983 | Complex |
| `CdxToCc::XtoC_MaybeCleanMolecule(ccMolecule*)` | 350 | Complex |
| `CdxToCc::XtoC_BuildSuperatom(CDXFragment const&, ccMolecule*, ccMolecule*, CDXNode const*, std::__1::map<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>&, int, std::__1::vector<int, std::__1::allocator<int>>&)` | 337 | Complex |
| `CdxToCc::XtoC_ReadNamedAlternativeGroups(CDXObject const*, ccMoleculeOrReaction&)` | 301 | Complex |
| `CdxToCc::Execute(std::__1::multimap<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>*, std::__1::multimap<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>*, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)` | 78 | Complex |
| `CdxToCc::XtoC_ReadPage(CDXObject const*)` | 781 | Complex |
| `CdxToCc::XtoC_Abandon()` | 39 | Complex |
| `CdxToCc::XtoC_MaybeRenumberMolecule(ccMolecule*)` | 137 | Complex |
| `CdxToCc::XtoC_RxnFromCdxInfo(std::__1::vector<CDXReactionStep const*, std::__1::allocator<CDXReactionStep const*>> const&, CDXObject const*)` | 575 | Complex |
| `CdxToCc::XtoC_ReadGeom3d(CDXObject const*)` | 666 | Complex |
| `CdxToCc::XtoC_ReadConstraints(CDXObject const*)` | 377 | Complex |
| `CdxToCc::XtoC_ProcessBracket(CDXObject const*, CDXBracketedGroup const&, ccSet&, std::__1::map<ccMolecule*, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>>>>*)` | 984 | Complex |
| `CdxToCc::XtoC_RxnFromCdxInfo_OneComponent(int, ccReaction&)` | 125 | Complex |
| `CdxToCc::~CdxToCc()` | 56 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdxToCc::XtoC_ReadFragment(CDXObject const*, ccMolecule&, std::__1::map<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>&, std::__1::map<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>&, CdxToCcFragPostProcessing&, std::__1::vector<int, std::__1::allocator<int>>*, CDXObject const*, ccReaction*)`

- **符号原名**：`__ZN7CdxToCc17XtoC_ReadFragmentEPK9CDXObjectR10ccMoleculeRNSt3__13mapIi15ccComponentAtomNS5_4lessIiEENS5_9allocatorINS5_4pairIKiS7_EEEEEERNS6_Ii15ccComponentBondS9_NSA_INSB_ISC_SH_EEEEEER25CdxToCcFragPostProcessingPNS5_6vectorIiNSA_IiEEEES2_P10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2241 行

```asm
0000000000710944	stp	x28, x27, [sp, #-0x60]!
0000000000710948	stp	x26, x25, [sp, #0x10]
000000000071094c	stp	x24, x23, [sp, #0x20]
0000000000710950	stp	x22, x21, [sp, #0x30]
0000000000710954	stp	x20, x19, [sp, #0x40]
0000000000710958	stp	x29, x30, [sp, #0x50]
000000000071095c	add	x29, sp, #0x50
0000000000710960	sub	sp, sp, #0x300
0000000000710964	mov	x22, x7
0000000000710968	mov	x25, x6
000000000071096c	mov	x21, x5
0000000000710970	str	x4, [sp, #0xa8]
0000000000710974	mov	x24, x3
0000000000710978	mov	x19, x2
000000000071097c	str	x1, [sp, #0x70]
0000000000710980	mov	x20, x0
0000000000710984	adrp	x8, 660 ; 0x9a4000
0000000000710988	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000071098c	ldr	x8, [x8]
0000000000710990	stur	x8, [x29, #-0x68]
0000000000710994	adrp	x8, 711 ; 0x9d7000
0000000000710998	add	x8, x8, #0x2a0
000000000071099c	ldp	q0, q1, [x8, #0x60]
00000000007109a0	stp	q0, q1, [x29, #-0xa0]
00000000007109a4	ldr	q0, [x8, #0x80]
00000000007109a8	stur	q0, [x29, #-0x80]
00000000007109ac	ldp	q0, q1, [x8, #0x20]
00000000007109b0	stp	q0, q1, [x29, #-0xe0]
00000000007109b4	ldp	q1, q0, [x8, #0x40]
00000000007109b8	stp	q1, q0, [x29, #-0xc0]
00000000007109bc	ldp	q1, q0, [x8]
00000000007109c0	stp	q1, q0, [x29, #-0x100]
00000000007109c4	adrp	x1, 517 ; 0x915000
00000000007109c8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000007109cc	add	x0, sp, #0x1e0
00000000007109d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000007109d4	add	x0, sp, #0x1a0
00000000007109d8	add	x1, sp, #0x1e0
00000000007109dc	sub	x2, x29, #0x100
00000000007109e0	mov	w3, #0x1
00000000007109e4	bl	__ZN2cs14csCodeNamesMapIiEC2ERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPKNS_15csCodeNamesDataIiEEb
00000000007109e8	ldrsb	w8, [sp, #0x1f7]
00000000007109ec	tbz	w8, #0x1f, 0x7109f8
00000000007109f0	ldr	x0, [sp, #0x1e0]
00000000007109f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007109f8	ldr	x8, [x19]
00000000007109fc	ldr	x8, [x8, #0x130]
0000000000710a00	mov	x0, x19
0000000000710a04	blr	x8
0000000000710a08	str	x22, [sp, #0x60]
0000000000710a0c	add	x1, x21, #0x18
0000000000710a10	add	x2, x21, #0x19
0000000000710a14	str	x21, [sp, #0x90]
0000000000710a18	add	x3, x21, #0x1a
0000000000710a1c	ldr	x21, [sp, #0x70]
0000000000710a20	mov	x0, x21
0000000000710a24	bl	__Z19AnyAbsRacRelMarkersPK9CDXObjectRbS2_S2_
0000000000710a28	ldr	w8, [x20, #0xa8]
0000000000710a2c	str	w8, [sp, #0x44]
0000000000710a30	add	x8, sp, #0x188
0000000000710a34	add	x8, x8, #0x8
0000000000710a38	stp	xzr, xzr, [sp, #0x190]
0000000000710a3c	str	x8, [sp, #0x30]
0000000000710a40	str	x8, [sp, #0x188]
0000000000710a44	mov	x0, x21
0000000000710a48	mov	w1, #0x8004
0000000000710a4c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000710a50	mov	x28, x0
0000000000710a54	ldr	x8, [x29, #0x10]
0000000000710a58	str	x8, [sp, #0x38]
0000000000710a5c	stp	xzr, xzr, [sp, #0x170]
0000000000710a60	str	xzr, [sp, #0x180]
0000000000710a64	stp	xzr, xzr, [sp, #0x158]
0000000000710a68	str	xzr, [sp, #0x168]
0000000000710a6c	cmp	x0, x1
0000000000710a70	b.eq	0x711d94
0000000000710a74	ldr	w8, [sp, #0x44]
0000000000710a78	ubfx	w8, w8, #7, #1
0000000000710a7c	str	w8, [sp, #0x54]
0000000000710a80	add	x9, x25, #0x10
0000000000710a84	add	x8, sp, #0x158
0000000000710a88	add	x8, x8, #0x10
0000000000710a8c	stp	x9, x8, [sp, #0x10]
0000000000710a90	str	x1, [sp, #0x98]
0000000000710a94	ldr	x9, [sp, #0x90]
0000000000710a98	add	x8, x9, #0x20
0000000000710a9c	str	x8, [sp, #0x48]
0000000000710aa0	add	x8, x20, #0xb8
0000000000710aa4	str	x8, [sp, #0x58]
0000000000710aa8	add	x8, sp, #0x170
0000000000710aac	add	x8, x8, #0x10
0000000000710ab0	str	x8, [sp, #0x20]
0000000000710ab4	add	x10, x20, #0xd0
0000000000710ab8	add	x8, x9, #0x170
0000000000710abc	str	x8, [sp, #0x68]
0000000000710ac0	ldr	x8, [sp, #0x38]
0000000000710ac4	cmp	x8, #0x0
0000000000710ac8	csel	x8, x19, x8, eq
0000000000710acc	stp	x8, x10, [sp, #0x78]
0000000000710ad0	ldr	x0, [x28, #0x28]
0000000000710ad4	cbz	x0, 0x710af8
0000000000710ad8	adrp	x1, 709 ; 0x9d5000
0000000000710adc	add	x1, x1, #0x3e0
0000000000710ae0	adrp	x2, 686 ; 0x9be000
0000000000710ae4	add	x2, x2, #0xc00
0000000000710ae8	mov	x3, #0x0
0000000000710aec	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000710af0	mov	x21, x0
0000000000710af4	b	0x710afc
0000000000710af8	mov	x21, #0x0
0000000000710afc	ldrb	w8, [x21, #0xf0]
0000000000710b00	ldrb	w9, [x20, #0x158]
0000000000710b04	ubfx	w8, w8, #1, #1
0000000000710b08	orr	w8, w8, w9
0000000000710b0c	strb	w8, [x20, #0x158]
0000000000710b10	mov	x0, x21
0000000000710b14	mov	x1, #0x0
0000000000710b18	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
0000000000710b1c	ldrsb	w8, [x0, #0x17]
0000000000710b20	tbnz	w8, #0x1f, 0x710b38
0000000000710b24	ldr	q0, [x0]
0000000000710b28	ldr	x8, [x0, #0x10]
0000000000710b2c	str	x8, [sp, #0x150]
0000000000710b30	str	q0, [sp, #0x140]
0000000000710b34	b	0x710b44
0000000000710b38	ldp	x1, x2, [x0]
0000000000710b3c	add	x0, sp, #0x140
0000000000710b40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000710b44	ldr	w8, [x21, #0x8]
0000000000710b48	str	w8, [sp, #0x13c]
0000000000710b4c	movi	d0, #0000000000000000
0000000000710b50	movi	d1, #0000000000000000
0000000000710b54	movi	d2, #0000000000000000
0000000000710b58	mov	w0, #0x6
0000000000710b5c	bl	__ZN10ccMolecule8MakeAtomEiddd
0000000000710b60	mov	x27, x0
0000000000710b64	str	x0, [sp, #0x130]
0000000000710b68	mov	x0, x19
0000000000710b6c	mov	x1, x27
0000000000710b70	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
0000000000710b74	str	w0, [sp, #0x12c]
0000000000710b78	ldrb	w8, [x20, #0xac]
0000000000710b7c	cbz	w8, 0x710b94
0000000000710b80	ldrb	w8, [x21, #0xf0]
0000000000710b84	tbz	w8, #0x4, 0x710b94
0000000000710b88	ldr	w8, [x27, #0x48]
0000000000710b8c	orr	w8, w8, #0x100
0000000000710b90	str	w8, [x27, #0x48]
0000000000710b94	ldr	w8, [x21, #0x258]
0000000000710b98	str	w8, [x27, #0x40]
0000000000710b9c	ldrsh	w8, [x21, #0x25c]
0000000000710ba0	str	w8, [x27, #0x44]
0000000000710ba4	ldr	w1, [x21, #0x134]
0000000000710ba8	cbz	w1, 0x710bb4
0000000000710bac	mov	x0, x27
0000000000710bb0	bl	__ZN8ccObject20SetAssociationMarkerEj
0000000000710bb4	ldr	w8, [x21, #0x13c]
0000000000710bb8	cmp	w8, #0xd
0000000000710bbc	str	w8, [sp, #0xa0]
0000000000710bc0	b.eq	0x710bcc
0000000000710bc4	cmp	w8, #0x1
0000000000710bc8	b.ne	0x710bdc
0000000000710bcc	ldrh	w1, [x21, #0x140]
0000000000710bd0	bl	__ZN7CdxToCc16XtoC_ElementTypeEii
0000000000710bd4	mov	x26, x0
0000000000710bd8	b	0x710be0
0000000000710bdc	mov	w26, #0x6
0000000000710be0	mov	w22, #0x0
0000000000710be4	ldr	w9, [sp, #0xa0]
0000000000710be8	cmp	w9, #0xd
0000000000710bec	b.hi	0x710d80
0000000000710bf0	mov	w8, #0x1
0000000000710bf4	lsl	w8, w8, w9
0000000000710bf8	mov	w9, #0x69
0000000000710bfc	tst	w8, w9
0000000000710c00	b.eq	0x710c20
0000000000710c04	mov	x0, x21
0000000000710c08	mov	w1, #0x8003
0000000000710c0c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000710c10	cmp	x0, x1
0000000000710c14	b.eq	0x710c54
0000000000710c18	mov	w22, #0x0
0000000000710c1c	b	0x710d80
0000000000710c20	ldr	w8, [sp, #0xa0]
0000000000710c24	cmp	w8, #0x7
0000000000710c28	b.eq	0x710cdc
0000000000710c2c	cmp	w8, #0xd
0000000000710c30	b.ne	0x710d80
0000000000710c34	ldrsb	w9, [x21, #0x19f]
0000000000710c38	and	x8, x9, #0xff
0000000000710c3c	tbnz	w9, #0x1f, 0x710d6c
0000000000710c40	mov	x9, x8
0000000000710c44	cbz	x9, 0x710d74
0000000000710c48	tbnz	w8, #0x7, 0x710ce4
0000000000710c4c	cbnz	x8, 0x710cec
0000000000710c50	b	0x710c04
0000000000710c54	ldrb	w9, [sp, #0x157]
0000000000710c58	sxtb	w8, w9
0000000000710c5c	ldr	x10, [sp, #0x148]
0000000000710c60	cmp	w8, #0x0
0000000000710c64	csel	x9, x10, x9, lt
0000000000710c68	cbnz	x9, 0x710c7c
0000000000710c6c	add	x0, sp, #0x140
0000000000710c70	mov	w1, #0x52
0000000000710c74	bl	0x888db8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEc
0000000000710c78	ldrb	w8, [sp, #0x157]
0000000000710c7c	sxtb	w8, w8
0000000000710c80	ldr	x9, [sp, #0x140]
0000000000710c84	cmp	w8, #0x0
0000000000710c88	add	x8, sp, #0x140
0000000000710c8c	csel	x1, x9, x8, lt
0000000000710c90	add	x0, sp, #0x1e0
0000000000710c94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000710c98	add	x0, sp, #0x1a0
0000000000710c9c	add	x1, sp, #0x1e0
0000000000710ca0	mov	w2, #0x0
0000000000710ca4	mov	w3, #0x2
0000000000710ca8	mov	x4, #0x0
0000000000710cac	bl	__ZNK2cs14csCodeNamesMapIiE10LookUpTextERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS_11csMatchCaseEmPKc
0000000000710cb0	mov	x23, x0
0000000000710cb4	ldrsb	w8, [sp, #0x1f7]
0000000000710cb8	tbnz	w8, #0x1f, 0x710d08
0000000000710cbc	cbz	x23, 0x710d14
0000000000710cc0	ldr	w26, [x23]
0000000000710cc4	ldr	w8, [sp, #0xa0]
0000000000710cc8	cmp	w8, #0xd
0000000000710ccc	csinc	w8, w8, wzr, eq
0000000000710cd0	str	w8, [sp, #0xa0]
0000000000710cd4	mov	w22, #0x1
0000000000710cd8	b	0x710d80
0000000000710cdc	ldrb	w8, [x21, #0x19f]
0000000000710ce0	tbz	w8, #0x7, 0x710c4c
0000000000710ce4	ldr	x8, [x21, #0x190]
0000000000710ce8	cbz	x8, 0x710c04
0000000000710cec	add	x0, sp, #0x140
0000000000710cf0	bl	__ZL17LooksLike_R_LabelRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000710cf4	tbnz	w0, #0x0, 0x710c04
0000000000710cf8	add	x1, x21, #0x188
0000000000710cfc	add	x0, sp, #0x140
0000000000710d00	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000710d04	b	0x710c04
0000000000710d08	ldr	x0, [sp, #0x1e0]
0000000000710d0c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000710d10	cbnz	x23, 0x710cc0
0000000000710d14	ldrsb	w8, [sp, #0x157]
0000000000710d18	ldr	x9, [sp, #0x140]
0000000000710d1c	cmp	w8, #0x0
0000000000710d20	add	x8, sp, #0x140
0000000000710d24	csel	x1, x9, x8, lt
0000000000710d28	add	x0, sp, #0x1e0
; ... (truncated 1991 instructions)
```

### `CdxToCc::XtoC_ProcessBracket(CDXObject const*, CDXBracketedGroup const&, ccSet&, std::__1::map<ccMolecule*, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>>>>*)`

- **符号原名**：`__ZN7CdxToCc19XtoC_ProcessBracketEPK9CDXObjectRK17CDXBracketedGroupR5ccSetPNSt3__13mapIP10ccMoleculeNS8_6vectorIP18ccMoleculePropertyNS8_9allocatorISE_EEEENS8_4lessISB_EENSF_INS8_4pairIKSB_SH_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：984 行

```asm
0000000000718484	stp	d9, d8, [sp, #-0x70]!
0000000000718488	stp	x28, x27, [sp, #0x10]
000000000071848c	stp	x26, x25, [sp, #0x20]
0000000000718490	stp	x24, x23, [sp, #0x30]
0000000000718494	stp	x22, x21, [sp, #0x40]
0000000000718498	stp	x20, x19, [sp, #0x50]
000000000071849c	stp	x29, x30, [sp, #0x60]
00000000007184a0	add	x29, sp, #0x60
00000000007184a4	sub	sp, sp, #0x370
00000000007184a8	stp	x1, x4, [sp, #0x8]
00000000007184ac	str	x2, [sp, #0x18]
00000000007184b0	ldr	w8, [x2, #0x48]
00000000007184b4	cbz	w8, 0x719178
00000000007184b8	mov	x20, x0
00000000007184bc	ldr	x0, [sp, #0x18]
00000000007184c0	mov	w1, #0x8018
00000000007184c4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000007184c8	cmp	x0, x1
00000000007184cc	b.eq	0x7185e8
00000000007184d0	mov	x28, x0
00000000007184d4	mov	x23, x1
00000000007184d8	mov	w19, #0x0
00000000007184dc	adrp	x24, 701 ; 0x9d5000
00000000007184e0	add	x24, x24, #0x3e0
00000000007184e4	adrp	x25, 689 ; 0x9c9000
00000000007184e8	add	x25, x25, #0x2f0
00000000007184ec	adrp	x26, 702 ; 0x9d6000
00000000007184f0	add	x26, x26, #0xc60
00000000007184f4	adrp	x27, 689 ; 0x9c9000
00000000007184f8	add	x27, x27, #0x308
00000000007184fc	ldr	x0, [x28, #0x28]
0000000000718500	mov	x1, x24
0000000000718504	mov	x2, x25
0000000000718508	mov	x3, #0x0
000000000071850c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000718510	ldr	x8, [x20]
0000000000718514	ldr	w1, [x0, #0x30]
0000000000718518	mov	x0, x8
000000000071851c	bl	__ZNK9CDXObject17FindByIDRecursiveEi
0000000000718520	cbz	x0, 0x7185ac
0000000000718524	mov	x1, x24
0000000000718528	mov	x2, x26
000000000071852c	mov	x3, #0x0
0000000000718530	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000718534	cbz	x0, 0x7185ac
0000000000718538	ldr	x0, [x28, #0x28]
000000000071853c	mov	w1, #0x8019
0000000000718540	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000718544	cmp	x0, x1
0000000000718548	b.eq	0x7185ac
000000000071854c	mov	x21, x0
0000000000718550	mov	x22, x1
0000000000718554	ldr	x0, [x21, #0x28]
0000000000718558	cbz	x0, 0x71856c
000000000071855c	mov	x1, x24
0000000000718560	mov	x2, x27
0000000000718564	mov	x3, #0x0
0000000000718568	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000071856c	cmp	x0, #0x0
0000000000718570	cinc	w19, w19, ne
0000000000718574	ldr	x9, [x21, #0x8]
0000000000718578	cbz	x9, 0x71858c
000000000071857c	mov	x8, x9
0000000000718580	ldr	x9, [x9]
0000000000718584	cbnz	x9, 0x71857c
0000000000718588	b	0x7185a0
000000000071858c	ldr	x8, [x21, #0x10]
0000000000718590	ldr	x9, [x8]
0000000000718594	cmp	x9, x21
0000000000718598	mov	x21, x8
000000000071859c	b.ne	0x71858c
00000000007185a0	mov	x21, x8
00000000007185a4	cmp	x8, x22
00000000007185a8	b.ne	0x718554
00000000007185ac	ldr	x9, [x28, #0x8]
00000000007185b0	cbz	x9, 0x7185c4
00000000007185b4	mov	x8, x9
00000000007185b8	ldr	x9, [x9]
00000000007185bc	cbnz	x9, 0x7185b4
00000000007185c0	b	0x7185d8
00000000007185c4	ldr	x8, [x28, #0x10]
00000000007185c8	ldr	x9, [x8]
00000000007185cc	cmp	x9, x28
00000000007185d0	mov	x28, x8
00000000007185d4	b.ne	0x7185c4
00000000007185d8	mov	x28, x8
00000000007185dc	cmp	x8, x23
00000000007185e0	b.ne	0x7184fc
00000000007185e4	b	0x7185ec
00000000007185e8	mov	w19, #0x0
00000000007185ec	ldr	w21, [x20, #0xa8]
00000000007185f0	and	w8, w21, #0x40
00000000007185f4	orr	w8, w19, w8
00000000007185f8	cmp	w8, #0x0
00000000007185fc	cset	w8, ne
0000000000718600	ldr	x27, [sp, #0x18]
0000000000718604	ldr	w9, [x27, #0x48]
0000000000718608	ccmp	w9, #0x10, #0x4, ne
000000000071860c	b.ne	0x718bc0
0000000000718610	cbz	w8, 0x718c0c
0000000000718614	bl	__Z6ccGlobv
0000000000718618	ldr	w19, [x0, #0x2e4]
000000000071861c	ldr	d8, [x27, #0x58]
0000000000718620	mov	x0, x27
0000000000718624	bl	__ZNK9CDXObject16ContainedObjectsEv
0000000000718628	stp	x0, x1, [sp, #0x20]
000000000071862c	add	x0, sp, #0x20
0000000000718630	bl	__ZNK15CDXObjectsRange4sizeEv
0000000000718634	scvtf	d0, w0
0000000000718638	fmul	d0, d8, d0
000000000071863c	fcmp	d0, #0.0
0000000000718640	fmov	d8, #-0.50000000
0000000000718644	fmov	d9, #0.50000000
0000000000718648	fcsel	d1, d9, d8, gt
000000000071864c	fadd	d0, d0, d1
0000000000718650	fcvtzs	w23, d0
0000000000718654	str	w19, [sp, #0x10]
0000000000718658	cmp	w19, w23
000000000071865c	b.ge	0x7189d4
0000000000718660	adrp	x1, 568 ; 0x950000
0000000000718664	add	x1, x1, #0xc19 ; literal pool for: "Bracket repeat count ("
0000000000718668	add	x0, sp, #0x278
000000000071866c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000718670	ldr	d0, [x27, #0x58]
0000000000718674	fcmp	d0, #0.0
0000000000718678	fcsel	d1, d9, d8, gt
000000000071867c	fadd	d0, d0, d1
0000000000718680	fcvtzs	w0, d0
0000000000718684	add	x19, sp, #0x260
0000000000718688	add	x8, sp, #0x260
000000000071868c	mov	x1, #0x0
0000000000718690	bl	__ZN2cs8NumToStrEiPKc
0000000000718694	ldrb	w8, [sp, #0x277]
0000000000718698	sxtb	w9, w8
000000000071869c	ldr	x10, [sp, #0x260]
00000000007186a0	ldr	x11, [sp, #0x268]
00000000007186a4	cmp	w9, #0x0
00000000007186a8	csel	x1, x10, x19, lt
00000000007186ac	csel	x2, x11, x8, lt
00000000007186b0	add	x0, sp, #0x278
00000000007186b4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007186b8	ldr	q0, [x0]
00000000007186bc	ldr	x8, [x0, #0x10]
00000000007186c0	str	x8, [sp, #0x2a0]
00000000007186c4	str	q0, [sp, #0x290]
00000000007186c8	stp	xzr, xzr, [x0, #0x8]
00000000007186cc	str	xzr, [x0]
00000000007186d0	adrp	x1, 568 ; 0x950000
00000000007186d4	add	x1, x1, #0xc30 ; literal pool for: ") * contained objects ("
00000000007186d8	add	x0, sp, #0x290
00000000007186dc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007186e0	ldr	q0, [x0]
00000000007186e4	ldr	x8, [x0, #0x10]
00000000007186e8	str	x8, [sp, #0x2c0]
00000000007186ec	str	q0, [sp, #0x2b0]
00000000007186f0	stp	xzr, xzr, [x0, #0x8]
00000000007186f4	str	xzr, [x0]
00000000007186f8	mov	x0, x27
00000000007186fc	bl	__ZNK9CDXObject16ContainedObjectsEv
0000000000718700	str	x0, [sp, #0x238]
0000000000718704	str	x1, [sp, #0x240]
0000000000718708	add	x0, sp, #0x238
000000000071870c	bl	__ZNK15CDXObjectsRange4sizeEv
0000000000718710	add	x19, sp, #0x248
0000000000718714	add	x8, sp, #0x248
0000000000718718	mov	x1, #0x0
000000000071871c	bl	__ZN2cs8NumToStrEiPKc
0000000000718720	ldrb	w8, [sp, #0x25f]
0000000000718724	sxtb	w9, w8
0000000000718728	ldr	x10, [sp, #0x248]
000000000071872c	ldr	x11, [sp, #0x250]
0000000000718730	cmp	w9, #0x0
0000000000718734	csel	x1, x10, x19, lt
0000000000718738	csel	x2, x11, x8, lt
000000000071873c	add	x0, sp, #0x2b0
0000000000718740	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000718744	ldr	q0, [x0]
0000000000718748	ldr	x8, [x0, #0x10]
000000000071874c	stur	x8, [x29, #-0xf0]
0000000000718750	stur	q0, [x29, #-0x100]
0000000000718754	stp	xzr, xzr, [x0, #0x8]
0000000000718758	str	xzr, [x0]
000000000071875c	adrp	x1, 568 ; 0x950000
0000000000718760	add	x1, x1, #0xc48 ; literal pool for: ") = "
0000000000718764	sub	x0, x29, #0x100
0000000000718768	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000071876c	ldr	q0, [x0]
0000000000718770	ldr	x8, [x0, #0x10]
0000000000718774	stur	x8, [x29, #-0xd0]
0000000000718778	stur	q0, [x29, #-0xe0]
000000000071877c	stp	xzr, xzr, [x0, #0x8]
0000000000718780	str	xzr, [x0]
0000000000718784	add	x19, sp, #0x220
0000000000718788	add	x8, sp, #0x220
000000000071878c	mov	x0, x23
0000000000718790	mov	x1, #0x0
0000000000718794	bl	__ZN2cs8NumToStrEiPKc
0000000000718798	ldrb	w8, [sp, #0x237]
000000000071879c	sxtb	w9, w8
00000000007187a0	ldr	x10, [sp, #0x220]
00000000007187a4	ldr	x11, [sp, #0x228]
00000000007187a8	cmp	w9, #0x0
00000000007187ac	csel	x1, x10, x19, lt
00000000007187b0	csel	x2, x11, x8, lt
00000000007187b4	sub	x0, x29, #0xe0
00000000007187b8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007187bc	ldr	q0, [x0]
00000000007187c0	ldr	x8, [x0, #0x10]
00000000007187c4	stur	x8, [x29, #-0xb0]
00000000007187c8	stur	q0, [x29, #-0xc0]
00000000007187cc	stp	xzr, xzr, [x0, #0x8]
00000000007187d0	str	xzr, [x0]
00000000007187d4	adrp	x1, 568 ; 0x950000
00000000007187d8	add	x1, x1, #0xc4d ; literal pool for: " and is too great.  (Max is "
00000000007187dc	sub	x0, x29, #0xc0
00000000007187e0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007187e4	ldr	q0, [x0]
00000000007187e8	ldr	x8, [x0, #0x10]
00000000007187ec	stur	x8, [x29, #-0x90]
00000000007187f0	stur	q0, [x29, #-0xa0]
00000000007187f4	stp	xzr, xzr, [x0, #0x8]
00000000007187f8	str	xzr, [x0]
00000000007187fc	add	x19, sp, #0x208
0000000000718800	add	x8, sp, #0x208
0000000000718804	ldr	w0, [sp, #0x10]
0000000000718808	mov	x1, #0x0
000000000071880c	bl	__ZN2cs8NumToStrEiPKc
0000000000718810	ldrb	w8, [sp, #0x21f]
0000000000718814	sxtb	w9, w8
0000000000718818	ldr	x10, [sp, #0x208]
000000000071881c	ldr	x11, [sp, #0x210]
0000000000718820	cmp	w9, #0x0
0000000000718824	csel	x1, x10, x19, lt
0000000000718828	csel	x2, x11, x8, lt
000000000071882c	sub	x0, x29, #0xa0
0000000000718830	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000718834	ldr	q0, [x0]
0000000000718838	ldr	x8, [x0, #0x10]
000000000071883c	stur	x8, [x29, #-0x70]
0000000000718840	stur	q0, [x29, #-0x80]
0000000000718844	stp	xzr, xzr, [x0, #0x8]
0000000000718848	str	xzr, [x0]
000000000071884c	adrp	x1, 568 ; 0x950000
0000000000718850	add	x1, x1, #0xc6a ; literal pool for: " total atoms.)"
0000000000718854	sub	x0, x29, #0x80
0000000000718858	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000071885c	ldr	q0, [x0]
0000000000718860	ldr	x8, [x0, #0x10]
0000000000718864	str	x8, [sp, #0x30]
0000000000718868	str	q0, [sp, #0x20]
; ... (truncated 734 instructions)
```

### `CdxToCc::XtoC_WholeMoleculeProcessing(ccMolecule&, std::__1::map<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>&, std::__1::map<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>&, CdxToCcFragPostProcessing&)`

- **符号原名**：`__ZN7CdxToCc28XtoC_WholeMoleculeProcessingER10ccMoleculeRNSt3__13mapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEERNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEER25CdxToCcFragPostProcessing`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：983 行

```asm
0000000000713b34	stp	x28, x27, [sp, #-0x60]!
0000000000713b38	stp	x26, x25, [sp, #0x10]
0000000000713b3c	stp	x24, x23, [sp, #0x20]
0000000000713b40	stp	x22, x21, [sp, #0x30]
0000000000713b44	stp	x20, x19, [sp, #0x40]
0000000000713b48	stp	x29, x30, [sp, #0x50]
0000000000713b4c	add	x29, sp, #0x50
0000000000713b50	sub	sp, sp, #0x210
0000000000713b54	mov	x28, x4
0000000000713b58	str	x3, [sp, #0x10]
0000000000713b5c	mov	x23, x2
0000000000713b60	mov	x19, x1
0000000000713b64	mov	x24, x0
0000000000713b68	ldr	x8, [x1]
0000000000713b6c	ldr	x8, [x8, #0x28]
0000000000713b70	mov	x0, x1
0000000000713b74	blr	x8
0000000000713b78	ldr	x8, [x28, #0x30]
0000000000713b7c	cbz	x8, 0x713c40
0000000000713b80	ldr	x21, [x28, #0x20]
0000000000713b84	add	x20, x28, #0x28
0000000000713b88	cmp	x21, x20
0000000000713b8c	b.eq	0x713c30
0000000000713b90	ldr	w22, [x21, #0x20]
0000000000713b94	ldr	x0, [x21, #0x28]
0000000000713b98	add	x8, sp, #0x88
0000000000713b9c	mov	x1, x23
0000000000713ba0	bl	__ZL26XtoC_ConvertAttachmentListiPK7CDXNodeRNSt3__13mapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEE
0000000000713ba4	mov	x0, x19
0000000000713ba8	mov	w1, #0x20
0000000000713bac	mov	w2, #0x10
0000000000713bb0	mov	w3, #0x0
0000000000713bb4	mov	x4, #0x0
0000000000713bb8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000713bbc	sub	x8, x29, #0xc0
0000000000713bc0	add	x1, sp, #0x88
0000000000713bc4	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
0000000000713bc8	ldr	x8, [x19]
0000000000713bcc	ldr	x8, [x8, #0x190]
0000000000713bd0	mov	x0, x19
0000000000713bd4	mov	x1, x22
0000000000713bd8	blr	x8
0000000000713bdc	add	x0, x0, #0x60
0000000000713be0	sub	x1, x29, #0xc0
0000000000713be4	bl	__ZN5ccSetaSERKS_
0000000000713be8	sub	x0, x29, #0xc0
0000000000713bec	bl	__ZN5ccSetD1Ev
0000000000713bf0	add	x0, sp, #0x88
0000000000713bf4	bl	__ZN5ccSetD1Ev
0000000000713bf8	ldr	x9, [x21, #0x8]
0000000000713bfc	cbz	x9, 0x713c10
0000000000713c00	mov	x8, x9
0000000000713c04	ldr	x9, [x9]
0000000000713c08	cbnz	x9, 0x713c00
0000000000713c0c	b	0x713c24
0000000000713c10	ldr	x8, [x21, #0x10]
0000000000713c14	ldr	x9, [x8]
0000000000713c18	cmp	x9, x21
0000000000713c1c	mov	x21, x8
0000000000713c20	b.ne	0x713c10
0000000000713c24	mov	x21, x8
0000000000713c28	cmp	x8, x20
0000000000713c2c	b.ne	0x713b90
0000000000713c30	ldr	x8, [x19]
0000000000713c34	ldr	x8, [x8, #0x28]
0000000000713c38	mov	x0, x19
0000000000713c3c	blr	x8
0000000000713c40	ldr	x8, [x28, #0x150]
0000000000713c44	cbz	x8, 0x713cc0
0000000000713c48	ldr	x22, [x28, #0x140]
0000000000713c4c	add	x20, x28, #0x148
0000000000713c50	cmp	x22, x20
0000000000713c54	b.eq	0x713cc0
0000000000713c58	mov	w21, #0x0
0000000000713c5c	mov	x0, x19
0000000000713c60	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000713c64	ldp	w2, w3, [x22, #0x1c]
0000000000713c68	mov	x1, x19
0000000000713c6c	bl	__ZNK5ccVal42SetValenceOverrideForImplicitHydrogenCountEP10ccMoleculeii
0000000000713c70	ldr	x9, [x22, #0x8]
0000000000713c74	cbz	x9, 0x713c88
0000000000713c78	mov	x8, x9
0000000000713c7c	ldr	x9, [x9]
0000000000713c80	cbnz	x9, 0x713c78
0000000000713c84	b	0x713c9c
0000000000713c88	ldr	x8, [x22, #0x10]
0000000000713c8c	ldr	x9, [x8]
0000000000713c90	cmp	x9, x22
0000000000713c94	mov	x22, x8
0000000000713c98	b.ne	0x713c88
0000000000713c9c	orr	w21, w21, w0
0000000000713ca0	mov	x22, x8
0000000000713ca4	cmp	x8, x20
0000000000713ca8	b.ne	0x713c5c
0000000000713cac	tbz	w21, #0x0, 0x713cc0
0000000000713cb0	ldr	x8, [x19]
0000000000713cb4	ldr	x8, [x8, #0x28]
0000000000713cb8	mov	x0, x19
0000000000713cbc	blr	x8
0000000000713cc0	ldp	x21, x8, [x28, #0x188]
0000000000713cc4	cmp	x21, x8
0000000000713cc8	str	x28, [sp, #0x28]
0000000000713ccc	b.eq	0x714030
0000000000713cd0	str	wzr, [sp, #0x1c]
0000000000713cd4	add	x20, x24, #0xd0
0000000000713cd8	str	x24, [sp, #0x8]
0000000000713cdc	add	x24, x24, #0xd8
0000000000713ce0	ldr	x8, [sp, #0x10]
0000000000713ce4	add	x23, x8, #0x8
0000000000713ce8	str	x20, [sp, #0x20]
0000000000713cec	ldr	w25, [x21]
0000000000713cf0	mov	x0, x19
0000000000713cf4	mov	w1, #0x20
0000000000713cf8	mov	w2, #0x10
0000000000713cfc	mov	w3, #0x0
0000000000713d00	mov	x4, #0x0
0000000000713d04	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000713d08	ldr	x0, [x0, #0x18]
0000000000713d0c	ldr	x8, [x0]
0000000000713d10	ldr	x8, [x8, #0x1a8]
0000000000713d14	mov	x1, x25
0000000000713d18	blr	x8
0000000000713d1c	ldr	x8, [x24]
0000000000713d20	cbz	x8, 0x714004
0000000000713d24	ldp	w26, w27, [x0, #0x14]
0000000000713d28	mov	x9, x24
0000000000713d2c	ldr	x10, [x8, #0x20]
0000000000713d30	add	x11, x8, #0x8
0000000000713d34	cmp	x10, x19
0000000000713d38	csel	x10, x11, x8, lo
0000000000713d3c	csel	x9, x9, x8, lo
0000000000713d40	ldr	x8, [x10]
0000000000713d44	cbnz	x8, 0x713d2c
0000000000713d48	cmp	x9, x24
0000000000713d4c	b.eq	0x714004
0000000000713d50	ldr	x8, [x9, #0x20]
0000000000713d54	cmp	x8, x19
0000000000713d58	b.hi	0x714004
0000000000713d5c	stur	x19, [x29, #-0xc0]
0000000000713d60	sub	x8, x29, #0xc0
0000000000713d64	str	x8, [sp, #0x88]
0000000000713d68	sub	x1, x29, #0xc0
0000000000713d6c	add	x3, sp, #0x88
0000000000713d70	add	x4, sp, #0x30
0000000000713d74	mov	x0, x20
0000000000713d78	adrp	x2, 657 ; 0x9a4000
0000000000713d7c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000713d80	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000713d84	add	x0, x0, #0x28
0000000000713d88	mov	x1, x26
0000000000713d8c	bl	__ZNK5ccSet5IsMemEi
0000000000713d90	tbnz	w0, #0x0, 0x713eac
0000000000713d94	stur	x19, [x29, #-0xc0]
0000000000713d98	sub	x8, x29, #0xc0
0000000000713d9c	str	x8, [sp, #0x88]
0000000000713da0	sub	x1, x29, #0xc0
0000000000713da4	add	x3, sp, #0x88
0000000000713da8	add	x4, sp, #0x30
0000000000713dac	mov	x0, x20
0000000000713db0	adrp	x2, 657 ; 0x9a4000
0000000000713db4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000713db8	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000713dbc	add	x0, x0, #0x28
0000000000713dc0	mov	x1, x27
0000000000713dc4	bl	__ZNK5ccSet5IsMemEi
0000000000713dc8	tbnz	w0, #0x0, 0x713eac
0000000000713dcc	stur	x19, [x29, #-0xc0]
0000000000713dd0	sub	x8, x29, #0xc0
0000000000713dd4	str	x8, [sp, #0x88]
0000000000713dd8	sub	x1, x29, #0xc0
0000000000713ddc	add	x3, sp, #0x88
0000000000713de0	add	x4, sp, #0x30
0000000000713de4	mov	x0, x20
0000000000713de8	adrp	x2, 657 ; 0x9a4000
0000000000713dec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000713df0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000713df4	add	x22, x0, #0x28
0000000000713df8	mov	x0, x19
0000000000713dfc	mov	w1, #0x20
0000000000713e00	mov	w2, #0x10
0000000000713e04	mov	w3, #0x0
0000000000713e08	mov	x4, #0x0
0000000000713e0c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000713e10	add	x8, sp, #0x88
0000000000713e14	mov	x1, x26
0000000000713e18	bl	__ZNK5ccAdj8Alpha_AAEi
0000000000713e1c	add	x1, sp, #0x88
0000000000713e20	mov	x0, x22
0000000000713e24	bl	__ZNK5ccSet10IntersectsERKS_
0000000000713e28	cbz	w0, 0x713e38
0000000000713e2c	add	x0, sp, #0x88
0000000000713e30	bl	__ZN5ccSetD1Ev
0000000000713e34	b	0x713eac
0000000000713e38	str	x19, [sp, #0x30]
0000000000713e3c	add	x8, sp, #0x30
0000000000713e40	stur	x8, [x29, #-0xc0]
0000000000713e44	add	x1, sp, #0x30
0000000000713e48	sub	x3, x29, #0xc0
0000000000713e4c	sub	x4, x29, #0x68
0000000000713e50	mov	x0, x20
0000000000713e54	adrp	x2, 657 ; 0x9a4000
0000000000713e58	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000713e5c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000713e60	mov	x22, x0
0000000000713e64	mov	x0, x19
0000000000713e68	mov	w1, #0x20
0000000000713e6c	mov	w2, #0x10
0000000000713e70	mov	w3, #0x0
0000000000713e74	mov	x4, #0x0
0000000000713e78	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000713e7c	sub	x8, x29, #0xc0
0000000000713e80	mov	x1, x27
0000000000713e84	bl	__ZNK5ccAdj8Alpha_AAEi
0000000000713e88	add	x0, x22, #0x28
0000000000713e8c	sub	x1, x29, #0xc0
0000000000713e90	bl	__ZNK5ccSet10IntersectsERKS_
0000000000713e94	mov	x22, x0
0000000000713e98	sub	x0, x29, #0xc0
0000000000713e9c	bl	__ZN5ccSetD1Ev
0000000000713ea0	add	x0, sp, #0x88
0000000000713ea4	bl	__ZN5ccSetD1Ev
0000000000713ea8	tbz	w22, #0x0, 0x714004
0000000000713eac	add	x0, sp, #0x88
0000000000713eb0	mov	x1, x19
0000000000713eb4	mov	x2, x25
0000000000713eb8	mov	w3, #0x2
0000000000713ebc	bl	__ZN12ccStereo_sp2C1ERK10ccMoleculei12ccStereoCode
0000000000713ec0	ldr	x8, [x19]
0000000000713ec4	ldr	x8, [x8, #0x1a0]
0000000000713ec8	mov	x0, x19
0000000000713ecc	mov	x1, x25
0000000000713ed0	blr	x8
0000000000713ed4	mov	x28, x0
0000000000713ed8	ldr	w8, [x0, #0x20]
0000000000713edc	cmp	w8, #0x3
0000000000713ee0	b.eq	0x713ff8
0000000000713ee4	mov	x20, #0x0
0000000000713ee8	ldr	x8, [x21, #0x8]
0000000000713eec	ldr	w8, [x8, x20, lsl #2]
0000000000713ef0	cbz	w8, 0x713fa8
0000000000713ef4	ldr	x10, [x23]
0000000000713ef8	cbz	x10, 0x713f40
0000000000713efc	mov	x9, x23
0000000000713f00	ldr	w11, [x10, #0x20]
0000000000713f04	add	x12, x10, #0x8
0000000000713f08	cmp	w11, w8
0000000000713f0c	csel	x11, x12, x10, lt
0000000000713f10	csel	x9, x9, x10, lt
0000000000713f14	ldr	x10, [x11]
0000000000713f18	cbnz	x10, 0x713f00
; ... (truncated 733 instructions)
```

### `CdxToCc::XtoC_ReadPage(CDXObject const*)`

- **符号原名**：`__ZN7CdxToCc13XtoC_ReadPageEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：781 行

```asm
0000000000715b38	stp	x28, x27, [sp, #-0x60]!
0000000000715b3c	stp	x26, x25, [sp, #0x10]
0000000000715b40	stp	x24, x23, [sp, #0x20]
0000000000715b44	stp	x22, x21, [sp, #0x30]
0000000000715b48	stp	x20, x19, [sp, #0x40]
0000000000715b4c	stp	x29, x30, [sp, #0x50]
0000000000715b50	add	x29, sp, #0x50
0000000000715b54	sub	sp, sp, #0x230
0000000000715b58	mov	x20, x1
0000000000715b5c	mov	x19, x0
0000000000715b60	stp	xzr, xzr, [x29, #-0x70]
0000000000715b64	stur	xzr, [x29, #-0x60]
0000000000715b68	mov	x0, x1
0000000000715b6c	mov	w1, #0x800d
0000000000715b70	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000715b74	mov	x22, x0
0000000000715b78	mov	x21, x1
0000000000715b7c	cmp	x0, x1
0000000000715b80	b.eq	0x715c4c
0000000000715b84	adrp	x23, 704 ; 0x9d5000
0000000000715b88	add	x23, x23, #0x3e0
0000000000715b8c	adrp	x24, 705 ; 0x9d6000
0000000000715b90	add	x24, x24, #0x130
0000000000715b94	ldr	x0, [x22, #0x28]
0000000000715b98	mov	w1, #0x800e
0000000000715b9c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000715ba0	mov	x26, x0
0000000000715ba4	mov	x25, x1
0000000000715ba8	cmp	x0, x1
0000000000715bac	b.eq	0x715c14
0000000000715bb0	ldr	x0, [x26, #0x28]
0000000000715bb4	cbz	x0, 0x715bd0
0000000000715bb8	mov	x1, x23
0000000000715bbc	mov	x2, x24
0000000000715bc0	mov	x3, #0x0
0000000000715bc4	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000715bc8	mov	x1, x0
0000000000715bcc	b	0x715bd4
0000000000715bd0	mov	x1, #0x0
0000000000715bd4	sub	x0, x29, #0x70
0000000000715bd8	bl	__ZL33AppendRxnStepIfContainsComponentsRNSt3__16vectorIPK15CDXReactionStepNS_9allocatorIS3_EEEES3_
0000000000715bdc	ldr	x9, [x26, #0x8]
0000000000715be0	cbz	x9, 0x715bf4
0000000000715be4	mov	x8, x9
0000000000715be8	ldr	x9, [x9]
0000000000715bec	cbnz	x9, 0x715be4
0000000000715bf0	b	0x715c08
0000000000715bf4	ldr	x8, [x26, #0x10]
0000000000715bf8	ldr	x9, [x8]
0000000000715bfc	cmp	x9, x26
0000000000715c00	mov	x26, x8
0000000000715c04	b.ne	0x715bf4
0000000000715c08	mov	x26, x8
0000000000715c0c	cmp	x8, x25
0000000000715c10	b.ne	0x715bb0
0000000000715c14	ldr	x9, [x22, #0x8]
0000000000715c18	cbz	x9, 0x715c2c
0000000000715c1c	mov	x8, x9
0000000000715c20	ldr	x9, [x9]
0000000000715c24	cbnz	x9, 0x715c1c
0000000000715c28	b	0x715c40
0000000000715c2c	ldr	x8, [x22, #0x10]
0000000000715c30	ldr	x9, [x8]
0000000000715c34	cmp	x9, x22
0000000000715c38	mov	x22, x8
0000000000715c3c	b.ne	0x715c2c
0000000000715c40	mov	x22, x8
0000000000715c44	cmp	x8, x21
0000000000715c48	b.ne	0x715b94
0000000000715c4c	mov	x0, x20
0000000000715c50	mov	w1, #0x800e
0000000000715c54	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000715c58	mov	x22, x0
0000000000715c5c	mov	x21, x1
0000000000715c60	cmp	x0, x1
0000000000715c64	b.eq	0x715cdc
0000000000715c68	adrp	x23, 704 ; 0x9d5000
0000000000715c6c	add	x23, x23, #0x3e0
0000000000715c70	adrp	x24, 705 ; 0x9d6000
0000000000715c74	add	x24, x24, #0x130
0000000000715c78	ldr	x0, [x22, #0x28]
0000000000715c7c	cbz	x0, 0x715c98
0000000000715c80	mov	x1, x23
0000000000715c84	mov	x2, x24
0000000000715c88	mov	x3, #0x0
0000000000715c8c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000715c90	mov	x1, x0
0000000000715c94	b	0x715c9c
0000000000715c98	mov	x1, #0x0
0000000000715c9c	sub	x0, x29, #0x70
0000000000715ca0	bl	__ZL33AppendRxnStepIfContainsComponentsRNSt3__16vectorIPK15CDXReactionStepNS_9allocatorIS3_EEEES3_
0000000000715ca4	ldr	x9, [x22, #0x8]
0000000000715ca8	cbz	x9, 0x715cbc
0000000000715cac	mov	x8, x9
0000000000715cb0	ldr	x9, [x9]
0000000000715cb4	cbnz	x9, 0x715cac
0000000000715cb8	b	0x715cd0
0000000000715cbc	ldr	x8, [x22, #0x10]
0000000000715cc0	ldr	x9, [x8]
0000000000715cc4	cmp	x9, x22
0000000000715cc8	mov	x22, x8
0000000000715ccc	b.ne	0x715cbc
0000000000715cd0	mov	x22, x8
0000000000715cd4	cmp	x8, x21
0000000000715cd8	b.ne	0x715c78
0000000000715cdc	ldp	x8, x9, [x29, #-0x70]
0000000000715ce0	cmp	x8, x9
0000000000715ce4	b.eq	0x715e58
0000000000715ce8	sub	x1, x29, #0x70
0000000000715cec	mov	x0, x19
0000000000715cf0	mov	x2, x20
0000000000715cf4	bl	__ZN7CdxToCc19XtoC_RxnFromCdxInfoERKNSt3__16vectorIPK15CDXReactionStepNS0_9allocatorIS4_EEEEPK9CDXObject
0000000000715cf8	mov	x21, x0
0000000000715cfc	cbz	x0, 0x715e58
0000000000715d00	ldr	x0, [x19, #0x8]
0000000000715d04	cbz	x0, 0x715d14
0000000000715d08	ldr	x8, [x0]
0000000000715d0c	ldr	x8, [x8, #0x8]
0000000000715d10	blr	x8
0000000000715d14	str	x21, [x19, #0x8]
0000000000715d18	ldp	x22, x8, [x29, #-0x70]
0000000000715d1c	cmp	x22, x8
0000000000715d20	b.eq	0x7160e8
0000000000715d24	add	x23, x19, #0x38
0000000000715d28	adrp	x24, 588 ; 0x961000
0000000000715d2c	add	x24, x24, #0xd20
0000000000715d30	ldr	x25, [x22]
0000000000715d34	ldp	x26, x9, [x25, #0xc0]
0000000000715d38	cmp	x26, x9
0000000000715d3c	b.eq	0x715e48
0000000000715d40	ldr	x9, [x23]
0000000000715d44	cbz	x9, 0x715d8c
0000000000715d48	ldp	w10, w8, [x26]
0000000000715d4c	mov	x11, x23
0000000000715d50	mov	x12, x9
0000000000715d54	ldr	w13, [x12, #0x20]
0000000000715d58	add	x14, x12, #0x8
0000000000715d5c	cmp	w13, w10
0000000000715d60	csel	x13, x14, x12, lt
0000000000715d64	csel	x11, x11, x12, lt
0000000000715d68	ldr	x12, [x13]
0000000000715d6c	cbnz	x12, 0x715d54
0000000000715d70	cmp	x11, x23
0000000000715d74	b.eq	0x715d98
0000000000715d78	ldr	w12, [x11, #0x20]
0000000000715d7c	add	x11, x11, #0x28
0000000000715d80	cmp	w12, w10
0000000000715d84	csel	x10, x24, x11, gt
0000000000715d88	b	0x715d9c
0000000000715d8c	ldr	q0, [x24]
0000000000715d90	str	q0, [sp, #0x40]
0000000000715d94	b	0x715de0
0000000000715d98	mov	x10, x24
0000000000715d9c	ldr	q0, [x10]
0000000000715da0	str	q0, [sp, #0x40]
0000000000715da4	mov	x10, x23
0000000000715da8	ldr	w11, [x9, #0x20]
0000000000715dac	add	x12, x9, #0x8
0000000000715db0	cmp	w11, w8
0000000000715db4	csel	x11, x12, x9, lt
0000000000715db8	csel	x10, x10, x9, lt
0000000000715dbc	ldr	x9, [x11]
0000000000715dc0	cbnz	x9, 0x715da8
0000000000715dc4	cmp	x10, x23
0000000000715dc8	b.eq	0x715de0
0000000000715dcc	ldr	w9, [x10, #0x20]
0000000000715dd0	add	x10, x10, #0x28
0000000000715dd4	cmp	w9, w8
0000000000715dd8	csel	x8, x24, x10, gt
0000000000715ddc	b	0x715de4
0000000000715de0	mov	x8, x24
0000000000715de4	ldr	q0, [x8]
0000000000715de8	stur	q0, [x29, #-0xa0]
0000000000715dec	add	x0, sp, #0x40
0000000000715df0	bl	__ZNK15ccComponentAtom7IsLegalEv
0000000000715df4	cbz	w0, 0x715e34
0000000000715df8	sub	x0, x29, #0xa0
0000000000715dfc	bl	__ZNK15ccComponentAtom7IsLegalEv
0000000000715e00	cbz	w0, 0x715e34
0000000000715e04	ldr	w8, [sp, #0x48]
0000000000715e08	ldur	w9, [x29, #-0x98]
0000000000715e0c	cmp	w8, w9
0000000000715e10	b.ne	0x715e24
0000000000715e14	ldr	x8, [sp, #0x40]
0000000000715e18	ldur	x9, [x29, #-0xa0]
0000000000715e1c	cmp	x8, x9
0000000000715e20	b.eq	0x715e34
0000000000715e24	add	x1, sp, #0x40
0000000000715e28	sub	x2, x29, #0xa0
0000000000715e2c	mov	x0, x21
0000000000715e30	bl	__ZN10ccReaction14AddAtomMappingERK15ccComponentAtomS2_
0000000000715e34	add	x26, x26, #0x8
0000000000715e38	ldr	x8, [x25, #0xc8]
0000000000715e3c	cmp	x26, x8
0000000000715e40	b.ne	0x715d40
0000000000715e44	ldur	x8, [x29, #-0x68]
0000000000715e48	add	x22, x22, #0x8
0000000000715e4c	cmp	x22, x8
0000000000715e50	b.ne	0x715d30
0000000000715e54	b	0x7160e8
0000000000715e58	ldr	x0, [x19, #0x8]
0000000000715e5c	cbz	x0, 0x715e80
0000000000715e60	adrp	x1, 685 ; 0x9c2000
0000000000715e64	add	x1, x1, #0x98
0000000000715e68	adrp	x2, 704 ; 0x9d5000
0000000000715e6c	add	x2, x2, #0xc68
0000000000715e70	mov	x3, #0x0
0000000000715e74	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000715e78	mov	x21, x0
0000000000715e7c	cbnz	x0, 0x715f6c
0000000000715e80	mov	w0, #0x118
0000000000715e84	bl	0x889298 ; symbol stub for: __Znwm
0000000000715e88	mov	x21, x0
0000000000715e8c	bl	__ZN10ccMoleculeC1Ev
0000000000715e90	str	x21, [x19, #0x8]
0000000000715e94	add	x0, x19, #0x30
0000000000715e98	mov	x22, x19
0000000000715e9c	ldr	x1, [x22, #0x38]!
0000000000715ea0	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000715ea4	str	x22, [x19, #0x30]
0000000000715ea8	str	xzr, [x19, #0x40]
0000000000715eac	str	xzr, [x22]
0000000000715eb0	add	x0, x19, #0x48
0000000000715eb4	mov	x22, x19
0000000000715eb8	ldr	x1, [x22, #0x50]!
0000000000715ebc	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000715ec0	str	x22, [x19, #0x48]
0000000000715ec4	str	xzr, [x19, #0x58]
0000000000715ec8	str	xzr, [x22]
0000000000715ecc	add	x0, x19, #0x78
0000000000715ed0	mov	x22, x19
0000000000715ed4	ldr	x1, [x22, #0x80]!
0000000000715ed8	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000715edc	str	x22, [x19, #0x78]
0000000000715ee0	str	xzr, [x19, #0x88]
0000000000715ee4	str	xzr, [x22]
0000000000715ee8	add	x0, x19, #0x90
0000000000715eec	mov	x22, x19
0000000000715ef0	ldr	x1, [x22, #0x98]!
0000000000715ef4	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000715ef8	str	x22, [x19, #0x90]
0000000000715efc	str	xzr, [x19, #0xa0]
0000000000715f00	str	xzr, [x22]
0000000000715f04	add	x0, x19, #0xb8
0000000000715f08	mov	x22, x19
0000000000715f0c	ldr	x1, [x22, #0xc0]!
0000000000715f10	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPK7CDXNodeNS_9allocatorIS5_EEEEEENS_19__map_value_compareIiS9_NS_4lessIiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
0000000000715f14	str	x22, [x19, #0xb8]
0000000000715f18	str	xzr, [x19, #0xc8]
0000000000715f1c	str	xzr, [x22]
; ... (truncated 531 instructions)
```

### `CdxToCc::XtoC_ReadGeom3d(CDXObject const*)`

- **符号原名**：`__ZN7CdxToCc15XtoC_ReadGeom3dEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：666 行

```asm
0000000000717438	sub	sp, sp, #0x170
000000000071743c	stp	x28, x27, [sp, #0x110]
0000000000717440	stp	x26, x25, [sp, #0x120]
0000000000717444	stp	x24, x23, [sp, #0x130]
0000000000717448	stp	x22, x21, [sp, #0x140]
000000000071744c	stp	x20, x19, [sp, #0x150]
0000000000717450	stp	x29, x30, [sp, #0x160]
0000000000717454	add	x29, sp, #0x160
0000000000717458	mov	x27, x0
000000000071745c	sub	x8, x29, #0x78
0000000000717460	stp	xzr, xzr, [x29, #-0x70]
0000000000717464	add	x8, x8, #0x8
0000000000717468	str	x8, [sp, #0x18]
000000000071746c	stur	x8, [x29, #-0x78]
0000000000717470	sub	x0, x29, #0xa8
0000000000717474	mov	w2, #0x801b
0000000000717478	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
000000000071747c	adrp	x20, 702 ; 0x9d5000
0000000000717480	add	x20, x20, #0x3e0
0000000000717484	adrp	x21, 703 ; 0x9d6000
0000000000717488	add	x21, x21, #0xaf8
000000000071748c	add	x19, sp, #0xa0
0000000000717490	adrp	x22, 653 ; 0x9a4000
0000000000717494	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000717498	sub	x0, x29, #0xa8
000000000071749c	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000007174a0	mov	x24, x0
00000000007174a4	cbz	x0, 0x7174ec
00000000007174a8	mov	x0, x24
00000000007174ac	mov	x1, x20
00000000007174b0	mov	x2, x21
00000000007174b4	mov	x3, #0x0
00000000007174b8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000007174bc	mov	x23, x0
00000000007174c0	ldr	w8, [x24, #0x8]
00000000007174c4	str	w8, [sp, #0xa0]
00000000007174c8	str	x19, [sp, #0x20]
00000000007174cc	sub	x0, x29, #0x78
00000000007174d0	add	x1, sp, #0xa0
00000000007174d4	add	x3, sp, #0x20
00000000007174d8	add	x4, sp, #0x88
00000000007174dc	mov	x2, x22
00000000007174e0	bl	__ZNSt3__16__treeINS_12__value_typeIiPK11CDXGeometryEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000007174e4	str	x23, [x0, #0x28]
00000000007174e8	b	0x717498
00000000007174ec	ldur	x8, [x29, #-0x68]
00000000007174f0	cbz	x8, 0x717c10
00000000007174f4	add	x8, sp, #0x88
00000000007174f8	add	x22, x8, #0x8
00000000007174fc	add	x21, x27, #0x38
0000000000717500	add	x9, x27, #0x30
0000000000717504	add	x8, sp, #0x20
0000000000717508	add	x8, x8, #0x28
000000000071750c	stp	x8, x9, [sp]
0000000000717510	mov	w28, #0x1
0000000000717514	adrp	x20, 586 ; 0x961000
0000000000717518	add	x20, x20, #0xd20
000000000071751c	str	x27, [sp, #0x10]
0000000000717520	add	x0, sp, #0xa0
0000000000717524	sub	x1, x29, #0x78
0000000000717528	bl	__ZNSt3__13mapIiPK11CDXGeometryNS_4lessIiEENS_9allocatorINS_4pairIKiS3_EEEEEC2B8ue170006ERKSB_
000000000071752c	ldr	x8, [sp, #0xb0]
0000000000717530	cbz	x8, 0x717bfc
0000000000717534	ldr	x23, [sp, #0xa0]
0000000000717538	ldr	x24, [x23, #0x28]
000000000071753c	add	x0, sp, #0xa0
0000000000717540	mov	x1, x23
0000000000717544	bl	__ZNSt3__16__treeINS_12__value_typeIiPK11CDXGeometryEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE21__remove_node_pointerEPNS_11__tree_nodeIS5_PvEE
0000000000717548	mov	x0, x23
000000000071754c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000717550	mov	w0, #0x188
0000000000717554	bl	0x889298 ; symbol stub for: __Znwm
0000000000717558	mov	x23, x0
000000000071755c	mov	w1, #0x0
0000000000717560	bl	__ZN8ccGeom3dC1ENS_12GeometryTypeE
0000000000717564	ldr	w8, [x24, #0x138]
0000000000717568	cmp	w8, #0x7
000000000071756c	lsl	w8, w28, w8
0000000000717570	mov	w9, #0xb0
0000000000717574	and	w8, w8, w9
0000000000717578	ccmp	w8, #0x0, #0x4, ls
000000000071757c	b.eq	0x717658
0000000000717580	stp	xzr, xzr, [x22]
0000000000717584	str	x22, [sp, #0x88]
0000000000717588	ldp	x19, x8, [x24, #0x150]
000000000071758c	cmp	x19, x8
0000000000717590	b.eq	0x717c4c
0000000000717594	mov	x25, #0x0
0000000000717598	ldr	x10, [x21]
000000000071759c	cbz	x10, 0x7175e0
00000000007175a0	ldr	w8, [x19]
00000000007175a4	mov	x9, x21
00000000007175a8	ldr	w11, [x10, #0x20]
00000000007175ac	add	x12, x10, #0x8
00000000007175b0	cmp	w11, w8
00000000007175b4	csel	x11, x12, x10, lt
00000000007175b8	csel	x9, x9, x10, lt
00000000007175bc	ldr	x10, [x11]
00000000007175c0	cbnz	x10, 0x7175a8
00000000007175c4	cmp	x9, x21
00000000007175c8	b.eq	0x7175e0
00000000007175cc	ldr	w10, [x9, #0x20]
00000000007175d0	add	x9, x9, #0x28
00000000007175d4	cmp	w10, w8
00000000007175d8	csel	x1, x20, x9, gt
00000000007175dc	b	0x7175e4
00000000007175e0	mov	x1, x20
00000000007175e4	add	x0, sp, #0x88
00000000007175e8	mov	x2, x1
00000000007175ec	bl	__ZNSt3__16__treeIP10ccMoleculeNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000007175f0	ldr	x8, [sp, #0x98]
00000000007175f4	cmp	x8, #0x1
00000000007175f8	b.ne	0x717604
00000000007175fc	ldr	x8, [sp, #0x88]
0000000000717600	ldr	x25, [x8, #0x20]
0000000000717604	add	x19, x19, #0x4
0000000000717608	ldr	x8, [x24, #0x158]
000000000071760c	cmp	x19, x8
0000000000717610	b.ne	0x717598
0000000000717614	mov	x26, #0x0
0000000000717618	mov	w28, #0x1
000000000071761c	ldr	w8, [x24, #0x138]
0000000000717620	sub	w9, w8, #0x1
0000000000717624	cmp	w9, #0x7
0000000000717628	b.hi	0x71775c
000000000071762c	mov	w19, #0x0
0000000000717630	mov	w8, #-0x1
0000000000717634	adrp	x12, 597 ; 0x96c000
0000000000717638	add	x12, x12, #0x276
000000000071763c	adr	x10, #16
0000000000717640	ldrb	w11, [x12, x9]
0000000000717644	add	x10, x10, x11, lsl #2
0000000000717648	br	x10
000000000071764c	mov	w19, #0x0
0000000000717650	mov	w8, #-0x2
0000000000717654	b	0x7179dc
0000000000717658	stp	xzr, xzr, [x22]
000000000071765c	str	x22, [sp, #0x88]
0000000000717660	ldr	x8, [x21]
0000000000717664	cbz	x8, 0x7176b0
0000000000717668	ldr	x9, [x24, #0x150]
000000000071766c	ldr	w10, [x9]
0000000000717670	mov	x11, x21
0000000000717674	mov	x12, x8
0000000000717678	ldr	w13, [x12, #0x20]
000000000071767c	add	x14, x12, #0x8
0000000000717680	cmp	w13, w10
0000000000717684	csel	x13, x14, x12, lt
0000000000717688	csel	x11, x11, x12, lt
000000000071768c	ldr	x12, [x13]
0000000000717690	cbnz	x12, 0x717678
0000000000717694	cmp	x11, x21
0000000000717698	b.eq	0x717774
000000000071769c	ldr	w12, [x11, #0x20]
00000000007176a0	add	x11, x11, #0x28
00000000007176a4	cmp	w12, w10
00000000007176a8	csel	x10, x20, x11, gt
00000000007176ac	b	0x717778
00000000007176b0	add	x8, x20, #0x8
00000000007176b4	ld1r.2s	{ v0 }, [x8]
00000000007176b8	mov	x19, x23
00000000007176bc	str	d0, [x19, #0x64]!
00000000007176c0	add	x27, x19, #0x4
00000000007176c4	b	0x717818
00000000007176c8	mov	w19, #0x0
00000000007176cc	mov	w8, #-0x5
00000000007176d0	b	0x7179dc
00000000007176d4	cbz	x26, 0x7179bc
00000000007176d8	ldr	w8, [x26, #0x60]
00000000007176dc	cmn	w8, #0x8
00000000007176e0	b.ne	0x7179bc
00000000007176e4	mov	w19, #0x0
00000000007176e8	ldur	d0, [x23, #0x64]
00000000007176ec	rev64.2s	v0, v0
00000000007176f0	stur	d0, [x23, #0x64]
00000000007176f4	b	0x7179c0
00000000007176f8	mov	w19, #0x0
00000000007176fc	mov	w8, #-0x4
0000000000717700	b	0x7179dc
0000000000717704	cbz	x26, 0x7179c8
0000000000717708	ldr	w8, [x26, #0x60]
000000000071770c	and	w8, w8, #0xfffffffe
0000000000717710	cmn	w8, #0x6
0000000000717714	b.ne	0x7179c8
0000000000717718	mov	w19, #0x0
000000000071771c	ldur	d0, [x23, #0x64]
0000000000717720	rev64.2s	v0, v0
0000000000717724	stur	d0, [x23, #0x64]
0000000000717728	b	0x7179cc
000000000071772c	cbz	x26, 0x7179d4
0000000000717730	ldr	w8, [x26, #0x60]
0000000000717734	cmn	w8, #0x4
0000000000717738	b.ne	0x7179d4
000000000071773c	mov	w19, #0x0
0000000000717740	ldur	d0, [x23, #0x64]
0000000000717744	rev64.2s	v0, v0
0000000000717748	stur	d0, [x23, #0x64]
000000000071774c	b	0x7179d8
0000000000717750	mov	w8, #-0x7
0000000000717754	mov	w19, #0x1
0000000000717758	b	0x7179dc
000000000071775c	ldr	x8, [x23]
0000000000717760	ldr	x8, [x8, #0x8]
0000000000717764	mov	x0, x23
0000000000717768	blr	x8
000000000071776c	mov	w28, #0x1
0000000000717770	b	0x717be4
0000000000717774	mov	x10, x20
0000000000717778	ldr	w10, [x10, #0x8]
000000000071777c	mov	x19, x23
0000000000717780	str	w10, [x19, #0x64]!
0000000000717784	ldr	w10, [x9, #0x4]
0000000000717788	mov	x11, x21
000000000071778c	mov	x12, x8
0000000000717790	ldr	w13, [x12, #0x20]
0000000000717794	add	x14, x12, #0x8
0000000000717798	cmp	w13, w10
000000000071779c	csel	x13, x14, x12, lt
00000000007177a0	csel	x11, x11, x12, lt
00000000007177a4	ldr	x12, [x13]
00000000007177a8	cbnz	x12, 0x717790
00000000007177ac	cmp	x11, x21
00000000007177b0	b.eq	0x7177c8
00000000007177b4	ldr	w12, [x11, #0x20]
00000000007177b8	add	x11, x11, #0x28
00000000007177bc	cmp	w12, w10
00000000007177c0	csel	x10, x20, x11, gt
00000000007177c4	b	0x7177cc
00000000007177c8	mov	x10, x20
00000000007177cc	ldr	w10, [x10, #0x8]
00000000007177d0	mov	x27, x23
00000000007177d4	str	w10, [x27, #0x68]!
00000000007177d8	ldr	w9, [x9]
00000000007177dc	mov	x10, x21
00000000007177e0	ldr	w11, [x8, #0x20]
00000000007177e4	add	x12, x8, #0x8
00000000007177e8	cmp	w11, w9
00000000007177ec	csel	x11, x12, x8, lt
00000000007177f0	csel	x10, x10, x8, lt
00000000007177f4	ldr	x8, [x11]
00000000007177f8	cbnz	x8, 0x7177e0
00000000007177fc	cmp	x10, x21
0000000000717800	b.eq	0x717818
0000000000717804	ldr	w8, [x10, #0x20]
0000000000717808	add	x10, x10, #0x28
000000000071780c	cmp	w8, w9
0000000000717810	csel	x1, x20, x10, gt
0000000000717814	b	0x71781c
0000000000717818	mov	x1, x20
000000000071781c	add	x0, sp, #0x88
; ... (truncated 416 instructions)
```

### `CdxToCc::XtoC_RxnFromCdxInfo(std::__1::vector<CDXReactionStep const*, std::__1::allocator<CDXReactionStep const*>> const&, CDXObject const*)`

- **符号原名**：`__ZN7CdxToCc19XtoC_RxnFromCdxInfoERKNSt3__16vectorIPK15CDXReactionStepNS0_9allocatorIS4_EEEEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：575 行

```asm
0000000000716b3c	stp	x28, x27, [sp, #-0x60]!
0000000000716b40	stp	x26, x25, [sp, #0x10]
0000000000716b44	stp	x24, x23, [sp, #0x20]
0000000000716b48	stp	x22, x21, [sp, #0x30]
0000000000716b4c	stp	x20, x19, [sp, #0x40]
0000000000716b50	stp	x29, x30, [sp, #0x50]
0000000000716b54	add	x29, sp, #0x50
0000000000716b58	sub	sp, sp, #0x280
0000000000716b5c	str	x2, [sp, #0x8]
0000000000716b60	mov	x19, x0
0000000000716b64	sub	x8, x29, #0x70
0000000000716b68	stp	x8, x8, [x29, #-0x70]
0000000000716b6c	stur	xzr, [x29, #-0x60]
0000000000716b70	stp	xzr, xzr, [x29, #-0x88]
0000000000716b74	stur	xzr, [x29, #-0x78]
0000000000716b78	ldp	x8, x2, [x1]
0000000000716b7c	sub	x9, x2, x8
0000000000716b80	asr	x3, x9, #3
0000000000716b84	sub	x0, x29, #0x88
0000000000716b88	mov	x1, x8
0000000000716b8c	bl	__ZNSt3__16vectorIPK15CDXReactionStepNS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
0000000000716b90	ldp	x8, x20, [x29, #-0x88]
0000000000716b94	str	x8, [sp, #0x30]
0000000000716b98	cmp	x8, x20
0000000000716b9c	b.eq	0x716d64
0000000000716ba0	sub	x24, x29, #0x70
0000000000716ba4	ldr	x22, [sp, #0x30]
0000000000716ba8	cmp	x22, x20
0000000000716bac	b.eq	0x716d64
0000000000716bb0	ldp	x21, x8, [x29, #-0x68]
0000000000716bb4	stp	x20, x8, [sp, #0x38]
0000000000716bb8	str	x22, [sp, #0x28]
0000000000716bbc	ldr	x28, [x22]
0000000000716bc0	ldr	x8, [sp, #0x40]
0000000000716bc4	cbz	x8, 0x716d3c
0000000000716bc8	ldp	x8, x9, [x28, #0x90]
0000000000716bcc	cmp	x8, x9
0000000000716bd0	b.ne	0x716bf8
0000000000716bd4	ldp	x8, x9, [x28, #0xa8]
0000000000716bd8	cmp	x8, x9
0000000000716bdc	b.ne	0x716bf8
0000000000716be0	ldp	x8, x9, [x28, #0x30]
0000000000716be4	cmp	x8, x9
0000000000716be8	b.ne	0x716bf8
0000000000716bec	ldp	x8, x9, [x28, #0x48]
0000000000716bf0	cmp	x8, x9
0000000000716bf4	b.eq	0x716d04
0000000000716bf8	cmp	x21, x24
0000000000716bfc	b.eq	0x716c6c
0000000000716c00	ldp	x20, x26, [x28, #0x48]
0000000000716c04	sub	x23, x26, x20
0000000000716c08	mov	x25, x21
0000000000716c0c	ldr	x27, [x25, #0x10]
0000000000716c10	cmp	x20, x26
0000000000716c14	b.eq	0x716c38
0000000000716c18	ldp	x1, x8, [x27, #0x30]
0000000000716c1c	sub	x8, x8, x1
0000000000716c20	cmp	x23, x8
0000000000716c24	b.ne	0x716c38
0000000000716c28	mov	x0, x20
0000000000716c2c	mov	x2, x23
0000000000716c30	bl	0x88967c ; symbol stub for: _memcmp
0000000000716c34	cbz	w0, 0x716cb0
0000000000716c38	ldp	x0, x8, [x28, #0x30]
0000000000716c3c	cmp	x0, x8
0000000000716c40	b.eq	0x716c60
0000000000716c44	sub	x2, x8, x0
0000000000716c48	ldp	x1, x8, [x27, #0x48]
0000000000716c4c	sub	x8, x8, x1
0000000000716c50	cmp	x2, x8
0000000000716c54	b.ne	0x716c60
0000000000716c58	bl	0x88967c ; symbol stub for: _memcmp
0000000000716c5c	cbz	w0, 0x716cd4
0000000000716c60	ldr	x25, [x25, #0x8]
0000000000716c64	cmp	x25, x24
0000000000716c68	b.ne	0x716c0c
0000000000716c6c	add	x22, x22, #0x8
0000000000716c70	ldr	x20, [sp, #0x38]
0000000000716c74	cmp	x22, x20
0000000000716c78	b.ne	0x716bbc
0000000000716c7c	mov	w0, #0x18
0000000000716c80	bl	0x889298 ; symbol stub for: __Znwm
0000000000716c84	ldr	x8, [x20, #-0x8]!
0000000000716c88	stp	x24, x8, [x0, #0x8]
0000000000716c8c	ldur	x8, [x29, #-0x70]
0000000000716c90	str	x8, [x0]
0000000000716c94	str	x0, [x8, #0x8]
0000000000716c98	ldur	x8, [x29, #-0x60]
0000000000716c9c	add	x8, x8, #0x1
0000000000716ca0	stur	x0, [x29, #-0x70]
0000000000716ca4	stur	x8, [x29, #-0x60]
0000000000716ca8	ldr	x22, [sp, #0x28]
0000000000716cac	b	0x716d2c
0000000000716cb0	mov	w0, #0x18
0000000000716cb4	bl	0x889298 ; symbol stub for: __Znwm
0000000000716cb8	str	x28, [x0, #0x10]
0000000000716cbc	ldr	x8, [x25]
0000000000716cc0	str	x0, [x8, #0x8]
0000000000716cc4	str	x8, [x0]
0000000000716cc8	str	x0, [x25]
0000000000716ccc	str	x25, [x0, #0x8]
0000000000716cd0	b	0x716cf8
0000000000716cd4	ldr	x20, [x25, #0x8]
0000000000716cd8	mov	w0, #0x18
0000000000716cdc	bl	0x889298 ; symbol stub for: __Znwm
0000000000716ce0	str	x28, [x0, #0x10]
0000000000716ce4	ldr	x8, [x20]
0000000000716ce8	str	x0, [x8, #0x8]
0000000000716cec	str	x8, [x0]
0000000000716cf0	str	x0, [x20]
0000000000716cf4	str	x20, [x0, #0x8]
0000000000716cf8	ldp	x20, x8, [sp, #0x38]
0000000000716cfc	add	x8, x8, #0x1
0000000000716d00	stur	x8, [x29, #-0x60]
0000000000716d04	add	x1, x22, #0x8
0000000000716d08	subs	x20, x20, x1
0000000000716d0c	b.eq	0x716d24
0000000000716d10	mov	x0, x22
0000000000716d14	mov	x2, x20
0000000000716d18	bl	0x889694 ; symbol stub for: _memmove
0000000000716d1c	ldur	x8, [x29, #-0x88]
0000000000716d20	str	x8, [sp, #0x30]
0000000000716d24	add	x20, x22, x20
0000000000716d28	ldr	x22, [sp, #0x30]
0000000000716d2c	stur	x20, [x29, #-0x80]
0000000000716d30	cmp	x22, x20
0000000000716d34	b.ne	0x716ba8
0000000000716d38	b	0x716d64
0000000000716d3c	mov	w0, #0x18
0000000000716d40	bl	0x889298 ; symbol stub for: __Znwm
0000000000716d44	stp	x24, x28, [x0, #0x8]
0000000000716d48	ldur	x8, [x29, #-0x70]
0000000000716d4c	str	x8, [x0]
0000000000716d50	str	x0, [x8, #0x8]
0000000000716d54	stur	x0, [x29, #-0x70]
0000000000716d58	mov	w8, #0x1
0000000000716d5c	ldr	x22, [sp, #0x28]
0000000000716d60	b	0x716d00
0000000000716d64	sub	x8, x29, #0xa0
0000000000716d68	add	x23, x8, #0x8
0000000000716d6c	stp	xzr, xzr, [x29, #-0x98]
0000000000716d70	stp	xzr, x23, [x29, #-0xa8]
0000000000716d74	sub	x8, x29, #0xb8
0000000000716d78	add	x8, x8, #0x8
0000000000716d7c	stp	x8, xzr, [x29, #-0xb8]
0000000000716d80	str	x8, [sp, #0x20]
0000000000716d84	mov	w0, #0x118
0000000000716d88	bl	0x889298 ; symbol stub for: __Znwm
0000000000716d8c	mov	x21, x0
0000000000716d90	bl	__ZN10ccReactionC1Ev
0000000000716d94	ldur	x8, [x29, #-0x68]
0000000000716d98	sub	x9, x29, #0x70
0000000000716d9c	cmp	x8, x9
0000000000716da0	b.eq	0x7170d4
0000000000716da4	adrp	x25, 654 ; 0x9a4000
0000000000716da8	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000716dac	str	x8, [sp, #0x10]
0000000000716db0	ldr	x20, [x8, #0x10]
0000000000716db4	mov	x0, x21
0000000000716db8	bl	__ZN10ccReaction10AddStepRawEv
0000000000716dbc	str	x0, [sp, #0x28]
0000000000716dc0	mov	w26, #0x0
0000000000716dc4	add	x9, x20, #0xa8
0000000000716dc8	add	x8, x20, #0x48
0000000000716dcc	stp	x8, x9, [sp, #0x38]
0000000000716dd0	add	x8, x20, #0x90
0000000000716dd4	str	x8, [sp, #0x30]
0000000000716dd8	str	x20, [sp, #0x18]
0000000000716ddc	add	x22, x20, #0x30
0000000000716de0	cmp	w26, #0x2
0000000000716de4	ldp	x9, x8, [sp, #0x38]
0000000000716de8	csel	x8, x8, x9, eq
0000000000716dec	cmp	w26, #0x1
0000000000716df0	ldr	x9, [sp, #0x30]
0000000000716df4	csel	x8, x9, x8, eq
0000000000716df8	cmp	w26, #0x0
0000000000716dfc	csel	x27, x22, x8, eq
0000000000716e00	ldp	x8, x9, [x27]
0000000000716e04	cmp	x8, x9
0000000000716e08	b.eq	0x716f8c
0000000000716e0c	sub	x0, x29, #0xb8
0000000000716e10	mov	x1, x27
0000000000716e14	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIiNS_9allocatorIiEEEEP14ccReactionUnitEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS3_IS8_EEE4findIS5_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000716e18	ldr	x8, [sp, #0x20]
0000000000716e1c	cmp	x8, x0
0000000000716e20	b.eq	0x716e48
0000000000716e24	ldr	x28, [x0, #0x38]
0000000000716e28	cbz	w26, 0x716f54
0000000000716e2c	cmp	w26, #0x1
0000000000716e30	b.eq	0x716f7c
0000000000716e34	cmp	w26, #0x2
0000000000716e38	b.eq	0x716f68
0000000000716e3c	cmp	w26, #0x3
0000000000716e40	b.ne	0x716f8c
0000000000716e44	b	0x716fa4
0000000000716e48	ldp	x20, x8, [x27]
0000000000716e4c	cmp	x20, x8
0000000000716e50	b.eq	0x716f9c
0000000000716e54	mov	x28, #0x0
0000000000716e58	ldur	x11, [x29, #-0x98]
0000000000716e5c	ldr	w1, [x20]
0000000000716e60	cbz	x11, 0x716ea8
0000000000716e64	mov	x12, x23
0000000000716e68	mov	x8, x11
0000000000716e6c	mov	x9, x12
0000000000716e70	ldr	w10, [x11, #0x20]
0000000000716e74	add	x11, x11, #0x8
0000000000716e78	cmp	w10, w1
0000000000716e7c	csel	x11, x11, x8, lt
0000000000716e80	csel	x12, x12, x8, lt
0000000000716e84	ldr	x11, [x11]
0000000000716e88	cbnz	x11, 0x716e68
0000000000716e8c	cmp	x12, x23
0000000000716e90	b.eq	0x716ea8
0000000000716e94	cmp	w10, w1
0000000000716e98	csel	x8, x9, x8, lt
0000000000716e9c	ldr	w8, [x8, #0x20]
0000000000716ea0	cmp	w1, w8
0000000000716ea4	b.ge	0x716f2c
0000000000716ea8	mov	x0, x19
0000000000716eac	mov	x2, x21
0000000000716eb0	bl	__ZN7CdxToCc32XtoC_RxnFromCdxInfo_OneComponentEiR10ccReaction
0000000000716eb4	mov	x24, x0
0000000000716eb8	str	x20, [sp, #0x48]
0000000000716ebc	sub	x0, x29, #0xa0
0000000000716ec0	add	x3, sp, #0x48
0000000000716ec4	sub	x4, x29, #0xe8
0000000000716ec8	mov	x1, x20
0000000000716ecc	mov	x2, x25
0000000000716ed0	bl	__ZNSt3__16__treeINS_12__value_typeIiP10ccMoleculeEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000716ed4	str	x24, [x0, #0x28]
0000000000716ed8	cbz	x24, 0x716f18
0000000000716edc	cbnz	x28, 0x716f0c
0000000000716ee0	mov	x0, x21
0000000000716ee4	bl	__ZN10ccReaction10AddUnitRawEv
0000000000716ee8	mov	x28, x0
0000000000716eec	str	x27, [sp, #0x48]
0000000000716ef0	sub	x0, x29, #0xb8
0000000000716ef4	add	x3, sp, #0x48
0000000000716ef8	sub	x4, x29, #0xe8
0000000000716efc	mov	x1, x27
0000000000716f00	mov	x2, x25
0000000000716f04	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIiNS_9allocatorIiEEEEP14ccReactionUnitEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS3_IS8_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJRKS5_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000716f08	str	x28, [x0, #0x38]
0000000000716f0c	mov	x0, x28
0000000000716f10	mov	x1, x24
0000000000716f14	bl	__ZN14ccReactionUnit6AppendEP10ccMolecule
0000000000716f18	add	x20, x20, #0x4
0000000000716f1c	ldr	x8, [x27, #0x8]
0000000000716f20	cmp	x20, x8
; ... (truncated 325 instructions)
```

### `CdxToCc::XtoC_ReadConstraints(CDXObject const*)`

- **符号原名**：`__ZN7CdxToCc20XtoC_ReadConstraintsEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：377 行

```asm
0000000000717ea0	sub	sp, sp, #0x1c0
0000000000717ea4	stp	x28, x27, [sp, #0x160]
0000000000717ea8	stp	x26, x25, [sp, #0x170]
0000000000717eac	stp	x24, x23, [sp, #0x180]
0000000000717eb0	stp	x22, x21, [sp, #0x190]
0000000000717eb4	stp	x20, x19, [sp, #0x1a0]
0000000000717eb8	stp	x29, x30, [sp, #0x1b0]
0000000000717ebc	add	x29, sp, #0x1b0
0000000000717ec0	mov	x19, x0
0000000000717ec4	sub	x0, x29, #0x88
0000000000717ec8	mov	w2, #0x801c
0000000000717ecc	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
0000000000717ed0	sub	x8, x29, #0xa0
0000000000717ed4	add	x28, x8, #0x8
0000000000717ed8	add	x22, x19, #0x38
0000000000717edc	sub	x8, x29, #0xb8
0000000000717ee0	add	x19, x8, #0x10
0000000000717ee4	add	x8, sp, #0x48
0000000000717ee8	add	x27, x8, #0x38
0000000000717eec	add	x8, sp, #0x18
0000000000717ef0	add	x8, x8, #0x28
0000000000717ef4	str	x8, [sp, #0x10]
0000000000717ef8	adrp	x23, 586 ; 0x961000
0000000000717efc	add	x23, x23, #0xd20
0000000000717f00	mov	x20, #0x7ffffffffffffffc
0000000000717f04	mov	x8, #0x9d39
0000000000717f08	movk	x8, #0xa252, lsl #16
0000000000717f0c	movk	x8, #0xdf46, lsl #32
0000000000717f10	movk	x8, #0x3f91, lsl #48
0000000000717f14	dup.2d	v0, x8
0000000000717f18	str	q0, [sp]
0000000000717f1c	sub	x0, x29, #0x88
0000000000717f20	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
0000000000717f24	mov	x24, x0
0000000000717f28	cbz	x0, 0x7183c8
0000000000717f2c	stp	xzr, xzr, [x28]
0000000000717f30	stp	xzr, x28, [x29, #-0xa8]
0000000000717f34	stp	xzr, xzr, [x29, #-0xb8]
0000000000717f38	ldp	x26, x8, [x24, #0x158]
0000000000717f3c	cmp	x26, x8
0000000000717f40	b.eq	0x7183a8
0000000000717f44	ldr	x10, [x22]
0000000000717f48	cbz	x10, 0x717f8c
0000000000717f4c	ldr	w8, [x26]
0000000000717f50	mov	x9, x22
0000000000717f54	ldr	w11, [x10, #0x20]
0000000000717f58	add	x12, x10, #0x8
0000000000717f5c	cmp	w11, w8
0000000000717f60	csel	x11, x12, x10, lt
0000000000717f64	csel	x9, x9, x10, lt
0000000000717f68	ldr	x10, [x11]
0000000000717f6c	cbnz	x10, 0x717f54
0000000000717f70	cmp	x9, x22
0000000000717f74	b.eq	0x717f8c
0000000000717f78	ldr	w10, [x9, #0x20]
0000000000717f7c	add	x9, x9, #0x28
0000000000717f80	cmp	w10, w8
0000000000717f84	csel	x25, x23, x9, gt
0000000000717f88	b	0x717f90
0000000000717f8c	mov	x25, x23
0000000000717f90	mov	x0, x25
0000000000717f94	bl	__ZNK15ccComponentAtom7IsLegalEv
0000000000717f98	cbz	w0, 0x71804c
0000000000717f9c	ldp	x9, x8, [x29, #-0xb0]
0000000000717fa0	cmp	x9, x8
0000000000717fa4	b.eq	0x717fb8
0000000000717fa8	ldr	w8, [x25, #0x8]
0000000000717fac	str	w8, [x9], #0x4
0000000000717fb0	stur	x9, [x29, #-0xb0]
0000000000717fb4	b	0x71803c
0000000000717fb8	ldur	x0, [x29, #-0xb8]
0000000000717fbc	sub	x8, x9, x0
0000000000717fc0	asr	x21, x8, #2
0000000000717fc4	add	x10, x21, #0x1
0000000000717fc8	lsr	x11, x10, #62
0000000000717fcc	cbnz	x11, 0x7183f8
0000000000717fd0	asr	x11, x8, #1
0000000000717fd4	cmp	x11, x10
0000000000717fd8	csel	x10, x11, x10, hi
0000000000717fdc	cmp	x8, x20
0000000000717fe0	mov	x8, #0x3fffffffffffffff
0000000000717fe4	csel	x1, x10, x8, lo
0000000000717fe8	cbz	x1, 0x718000
0000000000717fec	mov	x0, x19
0000000000717ff0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000717ff4	mov	x8, x0
0000000000717ff8	ldp	x0, x9, [x29, #-0xb8]
0000000000717ffc	b	0x718004
0000000000718000	mov	x8, #0x0
0000000000718004	add	x10, x8, x21, lsl #2
0000000000718008	ldr	w12, [x25, #0x8]
000000000071800c	mov	x11, x10
0000000000718010	str	w12, [x11], #0x4
0000000000718014	cmp	x9, x0
0000000000718018	b.eq	0x718028
000000000071801c	ldr	w12, [x9, #-0x4]!
0000000000718020	str	w12, [x10, #-0x4]!
0000000000718024	b	0x718014
0000000000718028	add	x8, x8, x1, lsl #2
000000000071802c	stp	x10, x11, [x29, #-0xb8]
0000000000718030	stur	x8, [x29, #-0xa8]
0000000000718034	cbz	x0, 0x71803c
0000000000718038	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071803c	sub	x0, x29, #0xa0
0000000000718040	mov	x1, x25
0000000000718044	mov	x2, x25
0000000000718048	bl	__ZNSt3__16__treeIP10ccMoleculeNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071804c	add	x26, x26, #0x4
0000000000718050	ldr	x8, [x24, #0x160]
0000000000718054	cmp	x26, x8
0000000000718058	b.ne	0x717f44
000000000071805c	ldur	x8, [x29, #-0x90]
0000000000718060	cmp	x8, #0x1
0000000000718064	b.ne	0x7183a8
0000000000718068	ldur	x8, [x29, #-0xa0]
000000000071806c	ldr	x25, [x8, #0x20]
0000000000718070	ldp	x26, x21, [x29, #-0xb8]
0000000000718074	add	x0, sp, #0x48
0000000000718078	mov	w1, #0x0
000000000071807c	bl	__ZN12ccConstraintC1ENS_14ConstraintTypeE
0000000000718080	ldr	q0, [x24, #0x140]
0000000000718084	stur	q0, [sp, #0x60]
0000000000718088	cmp	x21, x26
000000000071808c	b.eq	0x71814c
0000000000718090	sub	x21, x21, x26
0000000000718094	ldur	x8, [x29, #-0xb8]
0000000000718098	ldr	w1, [x8]
000000000071809c	str	w1, [sp, #0x70]
00000000007180a0	cmp	x21, #0x5
00000000007180a4	b.lo	0x718158
00000000007180a8	ldr	w9, [x8, #0x4]
00000000007180ac	str	w9, [sp, #0x74]
00000000007180b0	cmp	x21, #0x9
00000000007180b4	b.lo	0x7180d0
00000000007180b8	ldr	w9, [x8, #0x8]
00000000007180bc	str	w9, [sp, #0x78]
00000000007180c0	cmp	x21, #0xd
00000000007180c4	b.lo	0x7180d0
00000000007180c8	ldr	w8, [x8, #0xc]
00000000007180cc	str	w8, [sp, #0x7c]
00000000007180d0	mov	x20, x27
00000000007180d4	ldr	x8, [x25]
00000000007180d8	ldr	x8, [x8, #0x190]
00000000007180dc	mov	x0, x25
00000000007180e0	blr	x8
00000000007180e4	mov	x26, x0
00000000007180e8	ldr	w1, [sp, #0x74]
00000000007180ec	ldr	x8, [x25]
00000000007180f0	ldr	x8, [x8, #0x190]
00000000007180f4	mov	x0, x25
00000000007180f8	blr	x8
00000000007180fc	mov	x27, x0
0000000000718100	cbz	x26, 0x718124
0000000000718104	mov	x0, x26
0000000000718108	adrp	x1, 701 ; 0x9d5000
000000000071810c	add	x1, x1, #0x808
0000000000718110	adrp	x2, 701 ; 0x9d5000
0000000000718114	add	x2, x2, #0x990
0000000000718118	mov	x3, #0x0
000000000071811c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000718120	mov	x26, x0
0000000000718124	cbz	x27, 0x718178
0000000000718128	mov	x0, x27
000000000071812c	adrp	x1, 701 ; 0x9d5000
0000000000718130	add	x1, x1, #0x808
0000000000718134	adrp	x2, 701 ; 0x9d5000
0000000000718138	add	x2, x2, #0x990
000000000071813c	mov	x3, #0x0
0000000000718140	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000718144	mov	x8, x0
0000000000718148	b	0x71817c
000000000071814c	adrp	x1, 568 ; 0x950000
0000000000718150	add	x1, x1, #0xd0c ; literal pool for: "Geometry references insufficient objects"
0000000000718154	b	0x718200
0000000000718158	ldr	w8, [x24, #0x138]
000000000071815c	adrp	x1, 568 ; 0x950000
0000000000718160	add	x1, x1, #0xd0c ; literal pool for: "Geometry references insufficient objects"
0000000000718164	cmp	w8, #0x3
0000000000718168	b.ne	0x718200
000000000071816c	mov	x8, #0x0
0000000000718170	mov	x26, #0x0
0000000000718174	b	0x718180
0000000000718178	mov	x8, #0x0
000000000071817c	mov	x27, x20
0000000000718180	ldr	w9, [x24, #0x138]
0000000000718184	cmp	w9, #0x3
0000000000718188	b.eq	0x718230
000000000071818c	cmp	w9, #0x2
0000000000718190	mov	x20, #0x7ffffffffffffffc
0000000000718194	b.eq	0x718210
0000000000718198	adrp	x1, 568 ; 0x950000
000000000071819c	add	x1, x1, #0xcf6 ; literal pool for: "Unrecognized geometry"
00000000007181a0	cmp	w9, #0x1
00000000007181a4	b.ne	0x718200
00000000007181a8	mov	w9, #-0x9
00000000007181ac	str	w9, [sp, #0x5c]
00000000007181b0	adrp	x1, 568 ; 0x950000
00000000007181b4	add	x1, x1, #0xd0c ; literal pool for: "Geometry references insufficient objects"
00000000007181b8	cmp	x21, #0x8
00000000007181bc	b.ne	0x718200
00000000007181c0	cbz	x8, 0x71830c
00000000007181c4	cbz	x26, 0x7181e8
00000000007181c8	ldr	w9, [x26, #0x60]
00000000007181cc	add	w9, w9, #0x6
00000000007181d0	cmp	w9, #0x2
00000000007181d4	b.hi	0x7181e8
00000000007181d8	ldr	d0, [sp, #0x70]
00000000007181dc	rev64.2s	v0, v0
00000000007181e0	str	d0, [sp, #0x70]
00000000007181e4	mov	x8, x26
00000000007181e8	ldr	w8, [x8, #0x60]
00000000007181ec	and	w9, w8, #0xfffffffe
00000000007181f0	cmn	w9, #0x6
00000000007181f4	b.ne	0x7182fc
00000000007181f8	mov	w8, #-0xb
00000000007181fc	b	0x718308
0000000000718200	adrp	x0, 733 ; 0x9f5000
0000000000718204	add	x0, x0, #0xfe0
0000000000718208	bl	__ZN13ccLoggerClass5ErrorEPKcz
000000000071820c	b	0x7183a0
0000000000718210	ldur	q0, [sp, #0x60]
0000000000718214	ldr	q1, [sp]
0000000000718218	fmul.2d	v0, v0, v1
000000000071821c	stur	q0, [sp, #0x60]
0000000000718220	cmp	x21, #0x10
0000000000718224	b.ne	0x7182c8
0000000000718228	mov	w8, #-0xf
000000000071822c	b	0x718308
0000000000718230	mov	w8, #-0x1
0000000000718234	str	w8, [sp, #0x7c]
0000000000718238	movi.2d	v0, #0xffffffffffffffff
000000000071823c	stur	d0, [sp, #0x74]
0000000000718240	mov	w8, #-0x10
0000000000718244	str	w8, [sp, #0x5c]
0000000000718248	ldrb	w8, [x24, #0x150]
000000000071824c	strb	w8, [sp, #0xf0]
0000000000718250	ldr	x21, [x24, #0x158]
0000000000718254	mov	x20, #0x7ffffffffffffffc
0000000000718258	add	x21, x21, #0x4
000000000071825c	ldr	x8, [x24, #0x160]
0000000000718260	cmp	x21, x8
0000000000718264	b.eq	0x71830c
0000000000718268	ldr	x10, [x22]
000000000071826c	cbz	x10, 0x7182b0
0000000000718270	ldr	w8, [x21]
0000000000718274	mov	x9, x22
0000000000718278	ldr	w11, [x10, #0x20]
000000000071827c	add	x12, x10, #0x8
0000000000718280	cmp	w11, w8
0000000000718284	csel	x11, x12, x10, lt
; ... (truncated 127 instructions)
```

### `CdxToCc::XtoC_MaybeCleanMolecule(ccMolecule*)`

- **符号原名**：`__ZN7CdxToCc23XtoC_MaybeCleanMoleculeEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：350 行

```asm
0000000000714a90	sub	sp, sp, #0xd0
0000000000714a94	stp	x28, x27, [sp, #0x70]
0000000000714a98	stp	x26, x25, [sp, #0x80]
0000000000714a9c	stp	x24, x23, [sp, #0x90]
0000000000714aa0	stp	x22, x21, [sp, #0xa0]
0000000000714aa4	stp	x20, x19, [sp, #0xb0]
0000000000714aa8	stp	x29, x30, [sp, #0xc0]
0000000000714aac	add	x29, sp, #0xc0
0000000000714ab0	adrp	x25, 737 ; 0x9f5000
0000000000714ab4	add	x25, x25, #0xbe8
0000000000714ab8	ldr	x8, [x25]
0000000000714abc	cbz	x8, 0x714f9c
0000000000714ac0	mov	x20, x0
0000000000714ac4	ldrb	w8, [x0, #0xa8]
0000000000714ac8	tbnz	w8, #0x4, 0x714f9c
0000000000714acc	mov	x19, x1
0000000000714ad0	ldr	x8, [x1]
0000000000714ad4	ldr	x8, [x8, #0x130]
0000000000714ad8	mov	x0, x1
0000000000714adc	blr	x8
0000000000714ae0	mov	x21, x0
0000000000714ae4	bl	__Z6ccGlobv
0000000000714ae8	ldr	w8, [x0, #0x2e8]
0000000000714aec	cmp	w21, w8
0000000000714af0	b.ge	0x714f9c
0000000000714af4	mov	x26, x20
0000000000714af8	ldr	x8, [x26, #0xf0]!
0000000000714afc	sub	x21, x26, #0x8
0000000000714b00	cbz	x8, 0x714b38
0000000000714b04	mov	x9, x26
0000000000714b08	ldr	x10, [x8, #0x20]
0000000000714b0c	add	x11, x8, #0x8
0000000000714b10	cmp	x10, x19
0000000000714b14	csel	x10, x11, x8, lo
0000000000714b18	csel	x9, x9, x8, lo
0000000000714b1c	ldr	x8, [x10]
0000000000714b20	cbnz	x8, 0x714b08
0000000000714b24	cmp	x9, x26
0000000000714b28	b.eq	0x714b38
0000000000714b2c	ldr	x8, [x9, #0x20]
0000000000714b30	cmp	x8, x19
0000000000714b34	b.ls	0x714b78
0000000000714b38	ldr	x9, [x20, #0x108]
0000000000714b3c	cbz	x9, 0x714dac
0000000000714b40	add	x10, x20, #0x108
0000000000714b44	mov	x8, x10
0000000000714b48	ldr	x11, [x9, #0x20]
0000000000714b4c	add	x12, x9, #0x8
0000000000714b50	cmp	x11, x19
0000000000714b54	csel	x11, x12, x9, lo
0000000000714b58	csel	x8, x8, x9, lo
0000000000714b5c	ldr	x9, [x11]
0000000000714b60	cbnz	x9, 0x714b48
0000000000714b64	cmp	x8, x10
0000000000714b68	b.eq	0x714dac
0000000000714b6c	ldr	x8, [x8, #0x20]
0000000000714b70	cmp	x8, x19
0000000000714b74	b.hi	0x714dac
0000000000714b78	stur	x19, [x29, #-0x58]
0000000000714b7c	sub	x27, x29, #0x58
0000000000714b80	str	x27, [sp]
0000000000714b84	adrp	x23, 656 ; 0x9a4000
0000000000714b88	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000714b8c	sub	x1, x29, #0x58
0000000000714b90	mov	x3, sp
0000000000714b94	add	x4, sp, #0x58
0000000000714b98	mov	x0, x21
0000000000714b9c	mov	x2, x23
0000000000714ba0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000714ba4	add	x22, x0, #0x28
0000000000714ba8	ldr	x8, [x19]
0000000000714bac	ldr	x8, [x8, #0x130]
0000000000714bb0	mov	x0, x19
0000000000714bb4	blr	x8
0000000000714bb8	mov	x1, x0
0000000000714bbc	mov	x0, x22
0000000000714bc0	mov	w2, #0x0
0000000000714bc4	mov	w3, #0x1
0000000000714bc8	bl	__ZN5ccSet6ResizeEibb
0000000000714bcc	add	x22, x20, #0x100
0000000000714bd0	stur	x19, [x29, #-0x58]
0000000000714bd4	str	x27, [sp]
0000000000714bd8	sub	x1, x29, #0x58
0000000000714bdc	mov	x3, sp
0000000000714be0	add	x4, sp, #0x58
0000000000714be4	mov	x0, x22
0000000000714be8	mov	x2, x23
0000000000714bec	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000714bf0	add	x23, x0, #0x28
0000000000714bf4	ldr	x8, [x19]
0000000000714bf8	ldr	x8, [x8, #0x138]
0000000000714bfc	mov	x0, x19
0000000000714c00	blr	x8
0000000000714c04	mov	x1, x0
0000000000714c08	mov	x0, x23
0000000000714c0c	mov	w2, #0x0
0000000000714c10	mov	w3, #0x1
0000000000714c14	bl	__ZN5ccSet6ResizeEibb
0000000000714c18	ldrb	w8, [x20, #0x158]
0000000000714c1c	ldr	x28, [x25]
0000000000714c20	cbz	w8, 0x714c44
0000000000714c24	str	xzr, [sp]
0000000000714c28	add	x5, x20, #0x118
0000000000714c2c	mov	x4, sp
0000000000714c30	mov	x0, x19
0000000000714c34	mov	w1, #0x5
0000000000714c38	mov	x2, #0x0
0000000000714c3c	mov	x3, #0x0
0000000000714c40	b	0x714cac
0000000000714c44	stur	x19, [x29, #-0x58]
0000000000714c48	str	x27, [sp]
0000000000714c4c	adrp	x23, 656 ; 0x9a4000
0000000000714c50	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000714c54	sub	x1, x29, #0x58
0000000000714c58	mov	x3, sp
0000000000714c5c	add	x4, sp, #0x58
0000000000714c60	mov	x0, x21
0000000000714c64	mov	x2, x23
0000000000714c68	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000714c6c	add	x24, x0, #0x28
0000000000714c70	stur	x19, [x29, #-0x58]
0000000000714c74	str	x27, [sp]
0000000000714c78	sub	x1, x29, #0x58
0000000000714c7c	mov	x3, sp
0000000000714c80	add	x4, sp, #0x58
0000000000714c84	mov	x0, x22
0000000000714c88	mov	x2, x23
0000000000714c8c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000714c90	add	x3, x0, #0x28
0000000000714c94	str	xzr, [sp]
0000000000714c98	add	x5, x20, #0x118
0000000000714c9c	mov	x4, sp
0000000000714ca0	mov	x0, x19
0000000000714ca4	mov	w1, #0x0
0000000000714ca8	mov	x2, x24
0000000000714cac	blr	x28
0000000000714cb0	mov	x23, x0
0000000000714cb4	cbz	x0, 0x714dac
0000000000714cb8	adrp	x1, 686 ; 0x9c2000
0000000000714cbc	add	x1, x1, #0x98
0000000000714cc0	adrp	x2, 705 ; 0x9d5000
0000000000714cc4	add	x2, x2, #0xc68
0000000000714cc8	mov	x0, x23
0000000000714ccc	mov	x3, #0x0
0000000000714cd0	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000714cd4	mov	x1, x0
0000000000714cd8	mov	x0, x19
0000000000714cdc	bl	__ZN10ccMolecule4SwapERS_
0000000000714ce0	ldr	x8, [x26]
0000000000714ce4	cbz	x8, 0x714d1c
0000000000714ce8	mov	x24, x26
0000000000714cec	ldr	x9, [x8, #0x20]
0000000000714cf0	add	x10, x8, #0x8
0000000000714cf4	cmp	x9, x19
0000000000714cf8	csel	x9, x10, x8, lo
0000000000714cfc	csel	x24, x24, x8, lo
0000000000714d00	ldr	x8, [x9]
0000000000714d04	cbnz	x8, 0x714cec
0000000000714d08	cmp	x24, x26
0000000000714d0c	b.eq	0x714d1c
0000000000714d10	ldr	x8, [x24, #0x20]
0000000000714d14	cmp	x8, x19
0000000000714d18	b.ls	0x714d20
0000000000714d1c	mov	x24, x26
0000000000714d20	mov	x0, x21
0000000000714d24	mov	x1, x24
0000000000714d28	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE21__remove_node_pointerEPNS_11__tree_nodeIS5_PvEE
0000000000714d2c	add	x0, x24, #0x28
0000000000714d30	bl	__ZN5ccSetD1Ev
0000000000714d34	mov	x0, x24
0000000000714d38	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000714d3c	add	x8, x20, #0x108
0000000000714d40	ldr	x9, [x20, #0x108]
0000000000714d44	cbz	x9, 0x714d7c
0000000000714d48	mov	x24, x8
0000000000714d4c	ldr	x10, [x9, #0x20]
0000000000714d50	add	x11, x9, #0x8
0000000000714d54	cmp	x10, x19
0000000000714d58	csel	x10, x11, x9, lo
0000000000714d5c	csel	x24, x24, x9, lo
0000000000714d60	ldr	x9, [x10]
0000000000714d64	cbnz	x9, 0x714d4c
0000000000714d68	cmp	x24, x8
0000000000714d6c	b.eq	0x714d7c
0000000000714d70	ldr	x9, [x24, #0x20]
0000000000714d74	cmp	x9, x19
0000000000714d78	b.ls	0x714d80
0000000000714d7c	mov	x24, x8
0000000000714d80	mov	x0, x22
0000000000714d84	mov	x1, x24
0000000000714d88	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE21__remove_node_pointerEPNS_11__tree_nodeIS5_PvEE
0000000000714d8c	add	x0, x24, #0x28
0000000000714d90	bl	__ZN5ccSetD1Ev
0000000000714d94	mov	x0, x24
0000000000714d98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000714d9c	ldr	x8, [x23]
0000000000714da0	ldr	x8, [x8, #0x8]
0000000000714da4	mov	x0, x23
0000000000714da8	blr	x8
0000000000714dac	mov	x24, x20
0000000000714db0	ldr	x8, [x24, #0xd8]!
0000000000714db4	cbz	x8, 0x714f9c
0000000000714db8	sub	x22, x24, #0x8
0000000000714dbc	mov	x9, x24
0000000000714dc0	ldr	x10, [x8, #0x20]
0000000000714dc4	add	x11, x8, #0x8
0000000000714dc8	cmp	x10, x19
0000000000714dcc	csel	x10, x11, x8, lo
0000000000714dd0	csel	x9, x9, x8, lo
0000000000714dd4	ldr	x8, [x10]
0000000000714dd8	cbnz	x8, 0x714dc0
0000000000714ddc	cmp	x9, x24
0000000000714de0	b.eq	0x714f9c
0000000000714de4	ldr	x8, [x9, #0x20]
0000000000714de8	cmp	x8, x19
0000000000714dec	b.hi	0x714f9c
0000000000714df0	stur	x19, [x29, #-0x58]
0000000000714df4	sub	x8, x29, #0x58
0000000000714df8	str	x8, [sp]
0000000000714dfc	adrp	x2, 656 ; 0x9a4000
0000000000714e00	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000714e04	add	x26, sp, #0x58
0000000000714e08	sub	x1, x29, #0x58
0000000000714e0c	mov	x3, sp
0000000000714e10	add	x4, sp, #0x58
0000000000714e14	mov	x0, x22
0000000000714e18	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000714e1c	add	x23, x0, #0x28
0000000000714e20	ldr	x8, [x19]
0000000000714e24	ldr	x8, [x8, #0x130]
0000000000714e28	mov	x0, x19
0000000000714e2c	blr	x8
0000000000714e30	mov	x1, x0
0000000000714e34	mov	x0, x23
0000000000714e38	mov	w2, #0x0
0000000000714e3c	mov	w3, #0x1
0000000000714e40	bl	__ZN5ccSet6ResizeEibb
0000000000714e44	mov	x0, x19
0000000000714e48	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000714e4c	mov	x8, sp
0000000000714e50	mov	x1, x23
0000000000714e54	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
0000000000714e58	ldrb	w8, [x20, #0x158]
0000000000714e5c	ldr	x23, [x25]
0000000000714e60	cbz	w8, 0x714e88
0000000000714e64	stur	xzr, [x29, #-0x58]
0000000000714e68	add	x5, x20, #0x118
0000000000714e6c	sub	x4, x29, #0x58
0000000000714e70	mov	x0, x19
0000000000714e74	mov	w1, #0x5
; ... (truncated 100 instructions)
```

### `CdxToCc::XtoC_BuildSuperatom(CDXFragment const&, ccMolecule*, ccMolecule*, CDXNode const*, std::__1::map<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>&, int, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN7CdxToCc19XtoC_BuildSuperatomERK11CDXFragmentP10ccMoleculeS4_PK7CDXNodeRNSt3__13mapIi15ccComponentAtomNS8_4lessIiEENS8_9allocatorINS8_4pairIKiSA_EEEEEEiRNS8_6vectorIiNSD_IiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：337 行

```asm
0000000000715008	sub	sp, sp, #0x120
000000000071500c	stp	x28, x27, [sp, #0xc0]
0000000000715010	stp	x26, x25, [sp, #0xd0]
0000000000715014	stp	x24, x23, [sp, #0xe0]
0000000000715018	stp	x22, x21, [sp, #0xf0]
000000000071501c	stp	x20, x19, [sp, #0x100]
0000000000715020	stp	x29, x30, [sp, #0x110]
0000000000715024	add	x29, sp, #0x110
0000000000715028	stp	x3, x7, [sp]
000000000071502c	str	w6, [sp, #0x1c]
0000000000715030	stp	x5, x1, [sp, #0x20]
0000000000715034	str	x2, [sp, #0x10]
0000000000715038	stp	xzr, xzr, [x29, #-0x78]
000000000071503c	stur	xzr, [x29, #-0x68]
0000000000715040	ldr	x9, [x4, #0x200]
0000000000715044	cbz	x9, 0x7151a0
0000000000715048	ldp	x20, x8, [x9]
000000000071504c	cmp	x20, x8
0000000000715050	b.eq	0x7151a0
0000000000715054	mov	x25, x4
0000000000715058	add	x26, x0, #0x30
000000000071505c	sub	x8, x29, #0x78
0000000000715060	add	x8, x8, #0x10
0000000000715064	str	x8, [sp, #0x30]
0000000000715068	ldr	x8, [x4, #0x1d8]
000000000071506c	mov	w23, #0x138
0000000000715070	mov	w24, #0x13c
0000000000715074	sub	x22, x29, #0x80
0000000000715078	adrp	x28, 655 ; 0x9a4000
000000000071507c	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000715080	ldr	x19, [x25, #0x1d0]
0000000000715084	cmp	x19, x8
0000000000715088	b.eq	0x715190
000000000071508c	ldr	x9, [x19]
0000000000715090	ldr	w10, [x9, #0x8]
0000000000715094	ldr	w11, [x20]
0000000000715098	cmp	w10, w11
000000000071509c	b.ne	0x715180
00000000007150a0	ldr	w8, [x25, #0x8]
00000000007150a4	ldr	w10, [x9, #0x138]
00000000007150a8	cmp	w8, w10
00000000007150ac	csel	x8, x24, x23, eq
00000000007150b0	ldr	w8, [x9, x8]
00000000007150b4	stur	w8, [x29, #-0x80]
00000000007150b8	str	x22, [sp, #0x38]
00000000007150bc	sub	x1, x29, #0x80
00000000007150c0	add	x3, sp, #0x38
00000000007150c4	sub	x4, x29, #0x60
00000000007150c8	mov	x0, x26
00000000007150cc	mov	x2, x28
00000000007150d0	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000007150d4	mov	x21, x0
00000000007150d8	ldp	x9, x8, [x29, #-0x70]
00000000007150dc	cmp	x9, x8
00000000007150e0	b.eq	0x7150f4
00000000007150e4	ldr	w8, [x21, #0x30]
00000000007150e8	str	w8, [x9], #0x4
00000000007150ec	stur	x9, [x29, #-0x70]
00000000007150f0	b	0x71517c
00000000007150f4	ldur	x0, [x29, #-0x78]
00000000007150f8	sub	x8, x9, x0
00000000007150fc	asr	x27, x8, #2
0000000000715100	add	x10, x27, #0x1
0000000000715104	lsr	x11, x10, #62
0000000000715108	cbnz	x11, 0x7154c0
000000000071510c	asr	x11, x8, #1
0000000000715110	cmp	x11, x10
0000000000715114	csel	x10, x11, x10, hi
0000000000715118	mov	x11, #0x7ffffffffffffffc
000000000071511c	cmp	x8, x11
0000000000715120	mov	x8, #0x3fffffffffffffff
0000000000715124	csel	x1, x10, x8, lo
0000000000715128	cbz	x1, 0x715140
000000000071512c	ldr	x0, [sp, #0x30]
0000000000715130	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000715134	mov	x8, x0
0000000000715138	ldp	x0, x9, [x29, #-0x78]
000000000071513c	b	0x715144
0000000000715140	mov	x8, #0x0
0000000000715144	add	x10, x8, x27, lsl #2
0000000000715148	ldr	w12, [x21, #0x30]
000000000071514c	mov	x11, x10
0000000000715150	str	w12, [x11], #0x4
0000000000715154	b	0x715160
0000000000715158	ldr	w12, [x9, #-0x4]!
000000000071515c	str	w12, [x10, #-0x4]!
0000000000715160	cmp	x9, x0
0000000000715164	b.ne	0x715158
0000000000715168	add	x8, x8, x1, lsl #2
000000000071516c	stp	x10, x11, [x29, #-0x78]
0000000000715170	stur	x8, [x29, #-0x68]
0000000000715174	cbz	x0, 0x71517c
0000000000715178	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071517c	ldr	x8, [x25, #0x1d8]
0000000000715180	add	x19, x19, #0x8
0000000000715184	cmp	x19, x8
0000000000715188	b.ne	0x71508c
000000000071518c	ldr	x9, [x25, #0x200]
0000000000715190	add	x20, x20, #0x4
0000000000715194	ldr	x10, [x9, #0x8]
0000000000715198	cmp	x20, x10
000000000071519c	b.ne	0x715080
00000000007151a0	ldr	w28, [sp, #0x1c]
00000000007151a4	ldr	x21, [sp, #0x10]
00000000007151a8	cbz	x21, 0x715210
00000000007151ac	ldp	x20, x19, [x29, #-0x78]
00000000007151b0	mov	x0, x21
00000000007151b4	mov	w1, #0x20
00000000007151b8	mov	w2, #0x10
00000000007151bc	mov	w3, #0x0
00000000007151c0	mov	x4, #0x0
00000000007151c4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000007151c8	sub	x8, x19, x20
00000000007151cc	ldr	x9, [x0, #0x38]
00000000007151d0	mov	w10, #0x38
00000000007151d4	smull	x10, w28, w10
00000000007151d8	ldrsw	x9, [x9, x10]
00000000007151dc	cmp	x9, x8, asr #2
00000000007151e0	b.eq	0x715210
00000000007151e4	ldur	x8, [x29, #-0x78]
00000000007151e8	stur	x8, [x29, #-0x70]
00000000007151ec	add	x8, sp, #0x38
00000000007151f0	mov	x0, x21
00000000007151f4	mov	x1, x28
00000000007151f8	bl	__ZNK10ccMolecule8Alpha_AAEi
00000000007151fc	add	x0, sp, #0x38
0000000000715200	sub	x1, x29, #0x78
0000000000715204	bl	__Z13ccSetToVectorIiEvRK5ccSetRNSt3__16vectorIT_NS3_9allocatorIS5_EEEE
0000000000715208	add	x0, sp, #0x38
000000000071520c	bl	__ZN5ccSetD1Ev
0000000000715210	ldr	x8, [sp, #0x28]
0000000000715214	ldp	x24, x8, [x8, #0x138]
0000000000715218	cmp	x24, x8
000000000071521c	ldr	x27, [sp, #0x8]
0000000000715220	b.eq	0x7153ac
0000000000715224	sub	x10, x8, x24
0000000000715228	ldp	x8, x9, [x27]
000000000071522c	sub	x11, x9, x8
0000000000715230	cmp	x10, x11
0000000000715234	b.ne	0x7153a4
0000000000715238	str	x8, [x27, #0x8]
000000000071523c	ldr	x9, [sp, #0x28]
0000000000715240	ldr	x9, [x9, #0x140]
0000000000715244	cmp	x24, x9
0000000000715248	b.eq	0x71538c
000000000071524c	ldr	x8, [sp, #0x20]
0000000000715250	add	x19, x8, #0x8
0000000000715254	add	x25, x27, #0x10
0000000000715258	adrp	x26, 655 ; 0x9a4000
000000000071525c	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000715260	mov	x20, #0x7ffffffffffffffc
0000000000715264	mov	x22, #0x3fffffffffffffff
0000000000715268	ldr	x10, [x19]
000000000071526c	cbz	x10, 0x715364
0000000000715270	ldr	w8, [x24]
0000000000715274	mov	x9, x19
0000000000715278	ldr	w11, [x10, #0x20]
000000000071527c	add	x12, x10, #0x8
0000000000715280	cmp	w11, w8
0000000000715284	csel	x11, x12, x10, lt
0000000000715288	csel	x9, x9, x10, lt
000000000071528c	ldr	x10, [x11]
0000000000715290	cbnz	x10, 0x715278
0000000000715294	cmp	x9, x19
0000000000715298	b.eq	0x715364
000000000071529c	ldr	w9, [x9, #0x20]
00000000007152a0	cmp	w8, w9
00000000007152a4	b.lt	0x715364
00000000007152a8	str	x24, [sp, #0x38]
00000000007152ac	add	x3, sp, #0x38
00000000007152b0	sub	x4, x29, #0x80
00000000007152b4	ldr	x0, [sp, #0x20]
00000000007152b8	mov	x1, x24
00000000007152bc	mov	x2, x26
00000000007152c0	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000007152c4	mov	x21, x0
00000000007152c8	ldp	x9, x8, [x27, #0x8]
00000000007152cc	cmp	x9, x8
00000000007152d0	b.eq	0x7152e4
00000000007152d4	ldr	w8, [x21, #0x30]
00000000007152d8	str	w8, [x9], #0x4
00000000007152dc	str	x9, [x27, #0x8]
00000000007152e0	b	0x715364
00000000007152e4	ldr	x0, [x27]
00000000007152e8	sub	x8, x9, x0
00000000007152ec	asr	x23, x8, #2
00000000007152f0	add	x10, x23, #0x1
00000000007152f4	lsr	x11, x10, #62
00000000007152f8	cbnz	x11, 0x7154cc
00000000007152fc	asr	x11, x8, #1
0000000000715300	cmp	x11, x10
0000000000715304	csel	x10, x11, x10, hi
0000000000715308	cmp	x8, x20
000000000071530c	csel	x1, x10, x22, lo
0000000000715310	cbz	x1, 0x715328
0000000000715314	mov	x0, x25
0000000000715318	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000071531c	mov	x8, x0
0000000000715320	ldp	x0, x9, [x27]
0000000000715324	b	0x71532c
0000000000715328	mov	x8, #0x0
000000000071532c	add	x10, x8, x23, lsl #2
0000000000715330	ldr	w12, [x21, #0x30]
0000000000715334	mov	x11, x10
0000000000715338	str	w12, [x11], #0x4
000000000071533c	cmp	x9, x0
0000000000715340	b.eq	0x715350
0000000000715344	ldr	w12, [x9, #-0x4]!
0000000000715348	str	w12, [x10, #-0x4]!
000000000071534c	b	0x71533c
0000000000715350	add	x8, x8, x1, lsl #2
0000000000715354	stp	x10, x11, [x27]
0000000000715358	str	x8, [x27, #0x10]
000000000071535c	cbz	x0, 0x715364
0000000000715360	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000715364	add	x24, x24, #0x4
0000000000715368	ldr	x8, [sp, #0x28]
000000000071536c	ldr	x8, [x8, #0x140]
0000000000715370	cmp	x24, x8
0000000000715374	b.ne	0x715268
0000000000715378	mov	x10, x24
000000000071537c	ldr	x8, [sp, #0x28]
0000000000715380	ldr	x24, [x8, #0x138]
0000000000715384	ldp	x8, x9, [x27]
0000000000715388	b	0x715394
000000000071538c	mov	x9, x8
0000000000715390	mov	x10, x24
0000000000715394	sub	x10, x10, x24
0000000000715398	sub	x11, x9, x8
000000000071539c	cmp	x10, x11
00000000007153a0	b.ne	0x715488
00000000007153a4	cmp	x8, x9
00000000007153a8	b.eq	0x715488
00000000007153ac	mov	w0, #0x198
00000000007153b0	bl	0x889298 ; symbol stub for: __Znwm
00000000007153b4	mov	x22, x0
00000000007153b8	ldr	x1, [sp]
00000000007153bc	mov	x2, x28
00000000007153c0	mov	w3, #0x1
00000000007153c4	bl	__ZN11ccSuperatomC1ERK10ccMoleculei17TransferOwnership
00000000007153c8	ldp	x8, x9, [x27]
00000000007153cc	cmp	x8, x9
00000000007153d0	b.eq	0x71548c
00000000007153d4	ldp	x9, x10, [x29, #-0x78]
00000000007153d8	cmp	x9, x10
00000000007153dc	b.eq	0x71548c
00000000007153e0	add	x20, x22, #0x60
00000000007153e4	add	x21, x8, #0x4
00000000007153e8	add	x19, x9, #0x4
00000000007153ec	mov	w23, #0x38
; ... (truncated 87 instructions)
```

### `CdxToCc::XtoC_ReadNamedAlternativeGroups(CDXObject const*, ccMoleculeOrReaction&)`

- **符号原名**：`__ZN7CdxToCc31XtoC_ReadNamedAlternativeGroupsEPK9CDXObjectR20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：301 行

```asm
000000000071554c	sub	sp, sp, #0x190
0000000000715550	stp	x28, x27, [sp, #0x130]
0000000000715554	stp	x26, x25, [sp, #0x140]
0000000000715558	stp	x24, x23, [sp, #0x150]
000000000071555c	stp	x22, x21, [sp, #0x160]
0000000000715560	stp	x20, x19, [sp, #0x170]
0000000000715564	stp	x29, x30, [sp, #0x180]
0000000000715568	add	x29, sp, #0x180
000000000071556c	str	x2, [sp, #0x10]
0000000000715570	mov	x20, x0
0000000000715574	sub	x0, x29, #0x88
0000000000715578	mov	w2, #0x800a
000000000071557c	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
0000000000715580	add	x22, x20, #0xc0
0000000000715584	add	x9, x20, #0x30
0000000000715588	add	x8, x20, #0x68
000000000071558c	stp	x9, x8, [sp, #0x40]
0000000000715590	add	x9, x20, #0x78
0000000000715594	add	x8, sp, #0xa8
0000000000715598	add	x8, x8, #0x8
000000000071559c	stp	x8, x9, [sp, #0x28]
00000000007155a0	add	x8, x20, #0x90
00000000007155a4	str	x8, [sp, #0x20]
00000000007155a8	add	x8, sp, #0x80
00000000007155ac	adrp	x25, 704 ; 0x9d5000
00000000007155b0	add	x25, x25, #0x3e0
00000000007155b4	add	x8, x8, #0x8
00000000007155b8	str	x8, [sp, #0x18]
00000000007155bc	adrp	x26, 704 ; 0x9d5000
00000000007155c0	add	x26, x26, #0x1e0
00000000007155c4	str	x22, [sp, #0x8]
00000000007155c8	sub	x0, x29, #0x88
00000000007155cc	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000007155d0	mov	x21, x0
00000000007155d4	cbz	x0, 0x7158b8
00000000007155d8	ldr	x0, [sp, #0x10]
00000000007155dc	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000007155e0	mov	x19, x0
00000000007155e4	mov	x0, x21
00000000007155e8	mov	x1, x25
00000000007155ec	adrp	x2, 697 ; 0x9ce000
00000000007155f0	add	x2, x2, #0xab0
00000000007155f4	mov	x3, #0x0
00000000007155f8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000007155fc	ldr	w21, [x0, #0x8]
0000000000715600	str	x0, [sp, #0x38]
0000000000715604	mov	w1, #0x8006
0000000000715608	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
000000000071560c	stp	x0, x1, [x29, #-0x98]
0000000000715610	stp	xzr, xzr, [x29, #-0xb0]
0000000000715614	stur	xzr, [x29, #-0xa0]
0000000000715618	sub	x0, x29, #0x98
000000000071561c	bl	__ZNK15CDXObjectsRange4sizeEv
0000000000715620	cmp	w0, #0x1
0000000000715624	b.ne	0x715658
0000000000715628	ldur	x8, [x29, #-0x98]
000000000071562c	ldr	x0, [x8, #0x28]
0000000000715630	cbz	x0, 0x715648
0000000000715634	mov	x1, x25
0000000000715638	adrp	x2, 688 ; 0x9c5000
000000000071563c	add	x2, x2, #0xd90
0000000000715640	mov	x3, #0x0
0000000000715644	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000715648	bl	__ZNK7CDXText7GetTextEv
000000000071564c	mov	x1, x0
0000000000715650	sub	x0, x29, #0xb0
0000000000715654	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000715658	sub	x1, x29, #0xb0
000000000071565c	mov	x0, x19
0000000000715660	bl	__ZN13ccRGroupTable18FindOrCreateRGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000715664	ldr	x8, [x22]
0000000000715668	cbz	x8, 0x7158e8
000000000071566c	mov	x23, x0
0000000000715670	mov	x24, x22
0000000000715674	ldr	w9, [x8, #0x20]
0000000000715678	add	x10, x8, #0x8
000000000071567c	cmp	w9, w21
0000000000715680	csel	x9, x10, x8, lt
0000000000715684	csel	x24, x24, x8, lt
0000000000715688	ldr	x8, [x9]
000000000071568c	cbnz	x8, 0x715674
0000000000715690	cmp	x24, x22
0000000000715694	b.eq	0x7158e8
0000000000715698	ldr	w8, [x24, #0x20]
000000000071569c	cmp	w21, w8
00000000007156a0	b.lt	0x7158e8
00000000007156a4	ldp	x8, x9, [x24, #0x28]
00000000007156a8	cmp	x9, x8
00000000007156ac	b.eq	0x7158a0
00000000007156b0	mov	x22, #0x0
00000000007156b4	ldr	x27, [x8, x22, lsl #3]
00000000007156b8	ldr	w8, [x27, #0x8]
00000000007156bc	str	w8, [sp, #0xa8]
00000000007156c0	add	x8, sp, #0xa8
00000000007156c4	str	x8, [sp, #0x50]
00000000007156c8	add	x1, sp, #0xa8
00000000007156cc	add	x3, sp, #0x50
00000000007156d0	add	x4, sp, #0x80
00000000007156d4	ldr	x0, [sp, #0x40]
00000000007156d8	adrp	x2, 655 ; 0x9a4000
00000000007156dc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000007156e0	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000007156e4	ldr	x28, [x0, #0x28]
00000000007156e8	ldr	w21, [x0, #0x30]
00000000007156ec	cbz	x28, 0x7157a4
00000000007156f0	ldp	x0, x1, [sp, #0x28]
00000000007156f4	str	x1, [sp, #0xa8]
00000000007156f8	bl	__ZNSt3__18multimapIi15ccComponentAtomNS_4lessIiEENS_9allocatorINS_4pairIKiS1_EEEEEC2B8ue170006ERKS9_
00000000007156fc	mov	w8, #0x1
0000000000715700	strb	w8, [sp, #0xc8]
0000000000715704	ldp	x0, x1, [sp, #0x18]
0000000000715708	str	x1, [sp, #0x80]
000000000071570c	bl	__ZNSt3__18multimapIi15ccComponentBondNS_4lessIiEENS_9allocatorINS_4pairIKiS1_EEEEEC2B8ue170006ERKS9_
0000000000715710	mov	w8, #0x1
0000000000715714	strb	w8, [sp, #0xa0]
0000000000715718	add	x0, sp, #0x50
000000000071571c	ldr	x1, [sp, #0x38]
0000000000715720	mov	w2, #0x8003
0000000000715724	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
0000000000715728	add	x0, sp, #0x50
000000000071572c	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
0000000000715730	cbz	x0, 0x71576c
0000000000715734	mov	x1, x25
0000000000715738	mov	x2, x26
000000000071573c	mov	x3, #0x0
0000000000715740	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000715744	mov	x3, x0
0000000000715748	mov	x0, x20
000000000071574c	mov	x1, x19
0000000000715750	mov	x2, x23
0000000000715754	mov	x4, x28
0000000000715758	mov	x5, x27
000000000071575c	mov	x6, x21
0000000000715760	mov	w7, #0x0
0000000000715764	bl	__ZN7CdxToCc17XtoC_LoadFragmentER13ccRGroupTableiRK11CDXFragmentP10ccMoleculePK7CDXNodeib
0000000000715768	b	0x715728
000000000071576c	ldr	x0, [sp, #0x60]
0000000000715770	cbz	x0, 0x71577c
0000000000715774	str	x0, [sp, #0x68]
0000000000715778	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071577c	add	x0, sp, #0x80
0000000000715780	bl	__ZN2cs14SaveAndRestoreINSt3__18multimapIi15ccComponentBondNS1_4lessIiEENS1_9allocatorINS1_4pairIKiS3_EEEEEEED2Ev
0000000000715784	add	x0, sp, #0xa8
0000000000715788	bl	__ZN2cs14SaveAndRestoreINSt3__18multimapIi15ccComponentAtomNS1_4lessIiEENS1_9allocatorINS1_4pairIKiS3_EEEEEEED2Ev
000000000071578c	add	w22, w22, #0x1
0000000000715790	ldp	x8, x9, [x24, #0x28]
0000000000715794	sub	x9, x9, x8
0000000000715798	cmp	x22, x9, asr #3
000000000071579c	b.lo	0x7156b4
00000000007157a0	b	0x7158a0
00000000007157a4	ldr	x10, [x20, #0x60]
00000000007157a8	ldr	x8, [sp, #0x48]
00000000007157ac	cmp	x10, x8
00000000007157b0	b.eq	0x71578c
00000000007157b4	mov	x28, #0x0
00000000007157b8	ldr	w8, [x27, #0x8]
00000000007157bc	ldr	x9, [x19]
00000000007157c0	mov	x11, x10
00000000007157c4	ldr	x12, [x11, #0x30]!
00000000007157c8	cbz	x12, 0x71585c
00000000007157cc	mov	x13, x11
00000000007157d0	mov	x14, x12
00000000007157d4	ldr	w15, [x14, #0x20]
00000000007157d8	add	x16, x14, #0x8
00000000007157dc	cmp	w15, w8
00000000007157e0	csel	x15, x16, x14, lt
00000000007157e4	csel	x13, x13, x14, lt
00000000007157e8	ldr	x14, [x15]
00000000007157ec	cbnz	x14, 0x7157d4
00000000007157f0	cmp	x13, x11
00000000007157f4	b.eq	0x71585c
00000000007157f8	ldr	w13, [x13, #0x20]
00000000007157fc	cmp	w8, w13
0000000000715800	b.lt	0x71585c
0000000000715804	mov	x13, x11
0000000000715808	ldr	w14, [x12, #0x20]
000000000071580c	add	x15, x12, #0x8
0000000000715810	cmp	w14, w8
0000000000715814	csel	x14, x15, x12, lt
0000000000715818	csel	x13, x13, x12, lt
000000000071581c	ldr	x12, [x14]
0000000000715820	cbnz	x12, 0x715808
0000000000715824	cmp	x13, x11
0000000000715828	b.eq	0x715838
000000000071582c	ldr	w12, [x13, #0x20]
0000000000715830	cmp	w8, w12
0000000000715834	b.ge	0x71583c
0000000000715838	mov	x13, x11
000000000071583c	ldr	w21, [x13, #0x30]
0000000000715840	ldpsw	x11, x12, [x10, #0x20]
0000000000715844	mov	w13, #0x50
0000000000715848	smaddl	x11, w11, w13, x9
000000000071584c	ldr	x11, [x11, #0x8]
0000000000715850	mov	w13, #0x198
0000000000715854	smaddl	x11, w12, w13, x11
0000000000715858	add	x28, x11, #0x60
000000000071585c	ldr	x12, [x10, #0x8]
0000000000715860	cbz	x12, 0x715874
0000000000715864	mov	x11, x12
0000000000715868	ldr	x12, [x12]
000000000071586c	cbnz	x12, 0x715864
0000000000715870	b	0x715888
0000000000715874	ldr	x11, [x10, #0x10]
0000000000715878	ldr	x12, [x11]
000000000071587c	cmp	x12, x10
0000000000715880	mov	x10, x11
0000000000715884	b.ne	0x715874
0000000000715888	mov	x10, x11
000000000071588c	ldr	x12, [sp, #0x48]
0000000000715890	cmp	x11, x12
0000000000715894	b.ne	0x7157c0
0000000000715898	cbnz	x28, 0x7156f0
000000000071589c	b	0x71578c
00000000007158a0	ldursb	w8, [x29, #-0x99]
00000000007158a4	tbz	w8, #0x1f, 0x7158b0
00000000007158a8	ldur	x0, [x29, #-0xb0]
00000000007158ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007158b0	ldr	x22, [sp, #0x8]
00000000007158b4	b	0x7155c8
00000000007158b8	ldur	x0, [x29, #-0x78]
00000000007158bc	cbz	x0, 0x7158c8
00000000007158c0	stur	x0, [x29, #-0x70]
00000000007158c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007158c8	ldp	x29, x30, [sp, #0x180]
00000000007158cc	ldp	x20, x19, [sp, #0x170]
00000000007158d0	ldp	x22, x21, [sp, #0x160]
00000000007158d4	ldp	x24, x23, [sp, #0x150]
00000000007158d8	ldp	x26, x25, [sp, #0x140]
00000000007158dc	ldp	x28, x27, [sp, #0x130]
00000000007158e0	add	sp, sp, #0x190
00000000007158e4	ret
00000000007158e8	mov	w0, #0x10
00000000007158ec	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000007158f0	mov	x20, x0
00000000007158f4	adrp	x1, 571 ; 0x950000
00000000007158f8	add	x1, x1, #0xb8a ; literal pool for: "Unspecified named alternative group"
00000000007158fc	add	x0, sp, #0x50
0000000000715900	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000715904	mov	w21, #0x1
0000000000715908	add	x1, sp, #0x50
000000000071590c	mov	x0, x20
0000000000715910	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000715914	adrp	x8, 706 ; 0x9d7000
0000000000715918	add	x8, x8, #0x428
000000000071591c	add	x8, x8, #0x10
0000000000715920	str	x8, [x20]
0000000000715924	mov	w21, #0x0
0000000000715928	adrp	x1, 706 ; 0x9d7000
000000000071592c	add	x1, x1, #0x288
0000000000715930	adrp	x2, -5 ; 0x710000
; ... (truncated 51 instructions)
```

### `CdxToCc::XtoC_UnsupportedFeature(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CdxToCc::ParseSeverity)`

- **符号原名**：`__ZN7CdxToCc23XtoC_UnsupportedFeatureERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_13ParseSeverityE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：175 行

```asm
00000000007103fc	sub	sp, sp, #0x120
0000000000710400	stp	x28, x27, [sp, #0xe0]
0000000000710404	stp	x22, x21, [sp, #0xf0]
0000000000710408	stp	x20, x19, [sp, #0x100]
000000000071040c	stp	x29, x30, [sp, #0x110]
0000000000710410	add	x29, sp, #0x110
0000000000710414	mov	x20, x2
0000000000710418	mov	x19, x0
000000000071041c	adrp	x0, 576 ; 0x950000
0000000000710420	add	x0, x0, #0xab7 ; literal pool for: "ChemDraw structure contains features which cannot be translated ("
0000000000710424	add	x8, sp, #0x10
0000000000710428	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000071042c	adrp	x1, 518 ; 0x916000
0000000000710430	add	x1, x1, #0x395 ; literal pool for: ")"
0000000000710434	add	x0, sp, #0x10
0000000000710438	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000071043c	ldr	q0, [x0]
0000000000710440	ldr	x8, [x0, #0x10]
0000000000710444	stur	x8, [x29, #-0x40]
0000000000710448	stur	q0, [x29, #-0x50]
000000000071044c	stp	xzr, xzr, [x0, #0x8]
0000000000710450	str	xzr, [x0]
0000000000710454	ldrsb	w8, [sp, #0x27]
0000000000710458	tbz	w8, #0x1f, 0x710464
000000000071045c	ldr	x0, [sp, #0x10]
0000000000710460	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000710464	cmp	w20, #0x2
0000000000710468	b.ne	0x71047c
000000000071046c	sub	x1, x29, #0x50
0000000000710470	mov	x0, x19
0000000000710474	mov	w2, #0x2
0000000000710478	bl	__ZNK7CdxToCc15XtoC_ParseErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_13ParseSeverityE
000000000071047c	bl	__Z6ccGlobv
0000000000710480	bl	__ZNK9ccGlobals14NonInteractiveEv
0000000000710484	cbz	w0, 0x7104a4
0000000000710488	ldrb	w8, [x19, #0xa8]
000000000071048c	tbz	w8, #0x2, 0x7105d4
0000000000710490	sub	x1, x29, #0x50
0000000000710494	mov	x0, x19
0000000000710498	mov	w2, #0x2
000000000071049c	bl	__ZNK7CdxToCc15XtoC_ParseErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_13ParseSeverityE
00000000007104a0	b	0x7105d4
00000000007104a4	stp	xzr, xzr, [sp, #0x20]
00000000007104a8	mov	w8, #0x1
00000000007104ac	str	w8, [sp, #0x30]
00000000007104b0	add	x8, sp, #0x10
00000000007104b4	add	x9, x8, #0x30
00000000007104b8	stp	x9, xzr, [sp, #0x38]
00000000007104bc	add	x9, x8, #0x48
00000000007104c0	stp	xzr, xzr, [sp, #0x58]
00000000007104c4	stp	xzr, x9, [sp, #0x48]
00000000007104c8	strb	wzr, [sp, #0x68]
00000000007104cc	add	x9, x8, #0x80
00000000007104d0	stp	xzr, xzr, [sp, #0x70]
00000000007104d4	str	wzr, [sp, #0x80]
00000000007104d8	stp	x9, xzr, [sp, #0x88]
00000000007104dc	add	x9, x8, #0x98
00000000007104e0	stp	xzr, xzr, [sp, #0xa8]
00000000007104e4	stp	xzr, x9, [sp, #0x98]
00000000007104e8	strb	wzr, [sp, #0xb8]
00000000007104ec	adrp	x9, 711 ; 0x9d7000
00000000007104f0	add	x9, x9, #0x3b0
00000000007104f4	add	x9, x9, #0x10
00000000007104f8	stp	x9, xzr, [sp, #0x10]
00000000007104fc	adrp	x21, 741 ; 0x9f5000
0000000000710500	add	x21, x21, #0x350
0000000000710504	ldr	x22, [x21]
0000000000710508	cbnz	x22, 0x710510
000000000071050c	str	x8, [x21]
0000000000710510	mov	w0, #0x60
0000000000710514	bl	0x889298 ; symbol stub for: __Znwm
0000000000710518	mov	x20, x0
000000000071051c	ldursb	w8, [x29, #-0x39]
0000000000710520	ldur	x9, [x29, #-0x50]
0000000000710524	cmp	w8, #0x0
0000000000710528	sub	x8, x29, #0x50
000000000071052c	csel	x8, x9, x8, lt
0000000000710530	str	x8, [sp]
0000000000710534	adrp	x1, 517 ; 0x915000
0000000000710538	add	x1, x1, #0xdd5 ; literal pool for: "%s"
000000000071053c	bl	__ZN5ccErrC1EPKcz
0000000000710540	ldr	x0, [x21]
0000000000710544	ldr	x8, [x0]
0000000000710548	ldr	x8, [x8, #0x10]
000000000071054c	adrp	x4, 741 ; 0x9f5000
0000000000710550	add	x4, x4, #0x4a8
0000000000710554	mov	x1, #0x0
0000000000710558	mov	x2, x20
000000000071055c	mov	w3, #0x204
0000000000710560	mov	x5, x4
0000000000710564	blr	x8
0000000000710568	ldr	x0, [x21]
000000000071056c	adrp	x2, 576 ; 0x950000
0000000000710570	add	x2, x2, #0xaf9 ; literal pool for: "Ignore problem"
0000000000710574	mov	w1, #0x2
0000000000710578	bl	__ZN19ccStructureMechanic13SetButtonTextEN23StructureMechanic_Space12DialogButtonEPKc
000000000071057c	ldr	x0, [x21]
0000000000710580	adrp	x2, 576 ; 0x950000
0000000000710584	add	x2, x2, #0xb08 ; literal pool for: "Reject structure"
0000000000710588	mov	w1, #0x1
000000000071058c	bl	__ZN19ccStructureMechanic13SetButtonTextEN23StructureMechanic_Space12DialogButtonEPKc
0000000000710590	ldr	x0, [x21]
0000000000710594	ldr	x8, [x0]
0000000000710598	ldr	x8, [x8, #0x18]
000000000071059c	mov	x1, #0x0
00000000007105a0	mov	x2, #0x0
00000000007105a4	mov	w3, #0x0
00000000007105a8	mov	x4, #0x0
00000000007105ac	blr	x8
00000000007105b0	cmp	w0, #0x2
00000000007105b4	b.eq	0x7105c8
00000000007105b8	sub	x1, x29, #0x50
00000000007105bc	mov	x0, x19
00000000007105c0	mov	w2, #0x2
00000000007105c4	bl	__ZNK7CdxToCc15XtoC_ParseErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_13ParseSeverityE
00000000007105c8	str	x22, [x21]
00000000007105cc	add	x0, sp, #0x10
00000000007105d0	bl	__ZN19ccStructureMechanicD2Ev
00000000007105d4	ldr	x19, [x19, #0x28]
00000000007105d8	ldp	x20, x8, [x19, #0x8]
00000000007105dc	cmp	x20, x8
00000000007105e0	b.eq	0x710600
00000000007105e4	ldursb	w8, [x29, #-0x39]
00000000007105e8	tbnz	w8, #0x1f, 0x710610
00000000007105ec	ldur	q0, [x29, #-0x50]
00000000007105f0	ldur	x8, [x29, #-0x40]
00000000007105f4	str	x8, [x20, #0x10]
00000000007105f8	str	q0, [x20]
00000000007105fc	b	0x71061c
0000000000710600	sub	x1, x29, #0x50
0000000000710604	mov	x0, x19
0000000000710608	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000071060c	b	0x710624
0000000000710610	ldp	x1, x2, [x29, #-0x50]
0000000000710614	mov	x0, x20
0000000000710618	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000071061c	add	x8, x20, #0x18
0000000000710620	str	x8, [x19, #0x8]
0000000000710624	ldursb	w8, [x29, #-0x39]
0000000000710628	tbz	w8, #0x1f, 0x710634
000000000071062c	ldur	x0, [x29, #-0x50]
0000000000710630	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000710634	ldp	x29, x30, [sp, #0x110]
0000000000710638	ldp	x20, x19, [sp, #0x100]
000000000071063c	ldp	x22, x21, [sp, #0xf0]
0000000000710640	ldp	x28, x27, [sp, #0xe0]
0000000000710644	add	sp, sp, #0x120
0000000000710648	ret
000000000071064c	mov	x8, x19
0000000000710650	mov	x19, x0
0000000000710654	str	x20, [x8, #0x8]
0000000000710658	b	0x7106a0
000000000071065c	mov	x19, x0
0000000000710660	mov	x0, x20
0000000000710664	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000710668	b	0x71068c
000000000071066c	b	0x710688
0000000000710670	b	0x710688
0000000000710674	mov	x19, x0
0000000000710678	ldrsb	w8, [sp, #0x27]
000000000071067c	tbz	w8, #0x1f, 0x7106b0
0000000000710680	ldr	x0, [sp, #0x10]
0000000000710684	b	0x7106ac
0000000000710688	mov	x19, x0
000000000071068c	str	x22, [x21]
0000000000710690	add	x0, sp, #0x10
0000000000710694	bl	__ZN19ccStructureMechanicD2Ev
0000000000710698	b	0x7106a0
000000000071069c	mov	x19, x0
00000000007106a0	ldursb	w8, [x29, #-0x39]
00000000007106a4	tbz	w8, #0x1f, 0x7106b0
00000000007106a8	ldur	x0, [x29, #-0x50]
00000000007106ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007106b0	mov	x0, x19
00000000007106b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxToCc::XtoC_LoadFragment(ccRGroupTable&, int, CDXFragment const&, ccMolecule*, CDXNode const*, int, bool)`

- **符号原名**：`__ZN7CdxToCc17XtoC_LoadFragmentER13ccRGroupTableiRK11CDXFragmentP10ccMoleculePK7CDXNodeib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：162 行

```asm
00000000007138ac	stp	x28, x27, [sp, #-0x60]!
00000000007138b0	stp	x26, x25, [sp, #0x10]
00000000007138b4	stp	x24, x23, [sp, #0x20]
00000000007138b8	stp	x22, x21, [sp, #0x30]
00000000007138bc	stp	x20, x19, [sp, #0x40]
00000000007138c0	stp	x29, x30, [sp, #0x50]
00000000007138c4	add	x29, sp, #0x50
00000000007138c8	sub	sp, sp, #0x230
00000000007138cc	mov	x27, x7
00000000007138d0	mov	x23, x6
00000000007138d4	mov	x24, x5
00000000007138d8	mov	x25, x4
00000000007138dc	mov	x26, x3
00000000007138e0	mov	x21, x2
00000000007138e4	mov	x22, x0
00000000007138e8	ldr	x28, [x1]
00000000007138ec	mov	w0, #0x118
00000000007138f0	bl	0x889298 ; symbol stub for: __Znwm
00000000007138f4	mov	x19, x0
00000000007138f8	bl	__ZN10ccMoleculeC1Ev
00000000007138fc	sub	x8, x29, #0x80
0000000000713900	stp	xzr, xzr, [x29, #-0x78]
0000000000713904	add	x20, x8, #0x8
0000000000713908	stp	xzr, x20, [x29, #-0x88]
000000000071390c	sub	x8, x29, #0x98
0000000000713910	add	x8, x8, #0x8
0000000000713914	stp	x8, xzr, [x29, #-0x98]
0000000000713918	sub	x8, x29, #0xb0
000000000071391c	add	x8, x8, #0x8
0000000000713920	stp	xzr, xzr, [x29, #-0xa8]
0000000000713924	stp	xzr, x8, [x29, #-0xb8]
0000000000713928	stp	xzr, xzr, [x29, #-0xc8]
000000000071392c	add	x0, sp, #0x18
0000000000713930	bl	__ZN25CdxToCcFragPostProcessingC2Ev
0000000000713934	str	xzr, [sp]
0000000000713938	sub	x3, x29, #0x80
000000000071393c	sub	x4, x29, #0x98
0000000000713940	add	x5, sp, #0x18
0000000000713944	sub	x6, x29, #0xc8
0000000000713948	mov	x0, x22
000000000071394c	mov	x1, x26
0000000000713950	mov	x2, x19
0000000000713954	mov	x7, #0x0
0000000000713958	bl	__ZN7CdxToCc17XtoC_ReadFragmentEPK9CDXObjectR10ccMoleculeRNSt3__13mapIi15ccComponentAtomNS5_4lessIiEENS5_9allocatorINS5_4pairIKiS7_EEEEEERNS6_Ii15ccComponentBondS9_NSA_INSB_ISC_SH_EEEEEER25CdxToCcFragPostProcessingPNS5_6vectorIiNSA_IiEEEES2_P10ccReaction
000000000071395c	sub	x2, x29, #0x80
0000000000713960	sub	x3, x29, #0x98
0000000000713964	add	x4, sp, #0x18
0000000000713968	mov	x0, x22
000000000071396c	mov	x1, x19
0000000000713970	bl	__ZN7CdxToCc28XtoC_WholeMoleculeProcessingER10ccMoleculeRNSt3__13mapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEERNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEER25CdxToCcFragPostProcessing
0000000000713974	ldr	x8, [x19]
0000000000713978	ldr	x8, [x8, #0x130]
000000000071397c	mov	x0, x19
0000000000713980	blr	x8
0000000000713984	cmp	w0, #0x1
0000000000713988	b.lt	0x713a38
000000000071398c	cbz	w27, 0x71399c
0000000000713990	mov	x0, x22
0000000000713994	mov	x1, x19
0000000000713998	bl	__ZN7CdxToCc23XtoC_MaybeCleanMoleculeEP10ccMolecule
000000000071399c	sub	x5, x29, #0x80
00000000007139a0	sub	x7, x29, #0xc8
00000000007139a4	mov	x0, x22
00000000007139a8	mov	x1, x26
00000000007139ac	mov	x2, x25
00000000007139b0	mov	x3, x19
00000000007139b4	mov	x4, x24
00000000007139b8	mov	x6, x23
00000000007139bc	bl	__ZN7CdxToCc19XtoC_BuildSuperatomERK11CDXFragmentP10ccMoleculeS4_PK7CDXNodeRNSt3__13mapIi15ccComponentAtomNS8_4lessIiEENS8_9allocatorINS8_4pairIKiSA_EEEEEEiRNS8_6vectorIiNSD_IiEEEE
00000000007139c0	mov	x23, x0
00000000007139c4	cbz	x0, 0x713a38
00000000007139c8	mov	w8, #0x50
00000000007139cc	smaddl	x0, w21, w8, x28
00000000007139d0	mov	x1, x23
00000000007139d4	mov	w2, #0x0
00000000007139d8	mov	w3, #0x1
00000000007139dc	bl	__ZN8ccRGroup8AddValueERK11ccSuperatomj17TransferOwnership
00000000007139e0	add	x8, x22, #0x60
00000000007139e4	stp	w21, w0, [sp, #0x10]
00000000007139e8	add	x9, sp, #0x10
00000000007139ec	stur	x9, [x29, #-0x60]
00000000007139f0	adrp	x2, 657 ; 0x9a4000
00000000007139f4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000007139f8	add	x1, sp, #0x10
00000000007139fc	sub	x3, x29, #0x60
0000000000713a00	sub	x4, x29, #0x68
0000000000713a04	mov	x0, x8
0000000000713a08	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3mapIi15ccComponentAtomNS_4lessIiEENS_9allocatorINS2_IKiS5_EEEEEEEENS_19__map_value_compareIS3_SD_NS6_IS3_EELb1EEENS8_ISD_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSN_IJEEEEEENS2_INS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
0000000000713a0c	add	x0, x0, #0x28
0000000000713a10	sub	x8, x29, #0x80
0000000000713a14	cmp	x0, x8
0000000000713a18	b.eq	0x713a28
0000000000713a1c	ldur	x1, [x29, #-0x80]
0000000000713a20	mov	x2, x20
0000000000713a24	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
0000000000713a28	ldr	x8, [x23]
0000000000713a2c	ldr	x8, [x8, #0x8]
0000000000713a30	mov	x0, x23
0000000000713a34	blr	x8
0000000000713a38	add	x0, sp, #0x18
0000000000713a3c	bl	__ZN25CdxToCcFragPostProcessingD2Ev
0000000000713a40	ldur	x0, [x29, #-0xc8]
0000000000713a44	cbz	x0, 0x713a50
0000000000713a48	stur	x0, [x29, #-0xc0]
0000000000713a4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000713a50	ldur	x1, [x29, #-0xa8]
0000000000713a54	sub	x0, x29, #0xb0
0000000000713a58	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000713a5c	ldur	x1, [x29, #-0x90]
0000000000713a60	sub	x0, x29, #0x98
0000000000713a64	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000713a68	ldur	x1, [x29, #-0x78]
0000000000713a6c	sub	x0, x29, #0x80
0000000000713a70	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000713a74	ldr	x8, [x19]
0000000000713a78	ldr	x8, [x8, #0x8]
0000000000713a7c	mov	x0, x19
0000000000713a80	blr	x8
0000000000713a84	add	sp, sp, #0x230
0000000000713a88	ldp	x29, x30, [sp, #0x50]
0000000000713a8c	ldp	x20, x19, [sp, #0x40]
0000000000713a90	ldp	x22, x21, [sp, #0x30]
0000000000713a94	ldp	x24, x23, [sp, #0x20]
0000000000713a98	ldp	x26, x25, [sp, #0x10]
0000000000713a9c	ldp	x28, x27, [sp], #0x60
0000000000713aa0	ret
0000000000713aa4	b	0x713aa8
0000000000713aa8	mov	x20, x0
0000000000713aac	ldr	x8, [x23]
0000000000713ab0	ldr	x8, [x8, #0x8]
0000000000713ab4	mov	x0, x23
0000000000713ab8	blr	x8
0000000000713abc	b	0x713ae0
0000000000713ac0	b	0x713adc
0000000000713ac4	mov	x20, x0
0000000000713ac8	b	0x713af8
0000000000713acc	mov	x20, x0
0000000000713ad0	mov	x0, x19
0000000000713ad4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000713ad8	b	0x713b2c
0000000000713adc	mov	x20, x0
0000000000713ae0	add	x0, sp, #0x18
0000000000713ae4	bl	__ZN25CdxToCcFragPostProcessingD2Ev
0000000000713ae8	ldur	x0, [x29, #-0xc8]
0000000000713aec	cbz	x0, 0x713af8
0000000000713af0	stur	x0, [x29, #-0xc0]
0000000000713af4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000713af8	ldur	x1, [x29, #-0xa8]
0000000000713afc	sub	x0, x29, #0xb0
0000000000713b00	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000713b04	ldur	x1, [x29, #-0x90]
0000000000713b08	sub	x0, x29, #0x98
0000000000713b0c	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000713b10	ldur	x1, [x29, #-0x78]
0000000000713b14	sub	x0, x29, #0x80
0000000000713b18	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000713b1c	ldr	x8, [x19]
0000000000713b20	ldr	x8, [x8, #0x8]
0000000000713b24	mov	x0, x19
0000000000713b28	blr	x8
0000000000713b2c	mov	x0, x20
0000000000713b30	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxToCc::XtoC_MaybeRenumberMolecule(ccMolecule*)`

- **符号原名**：`__ZN7CdxToCc26XtoC_MaybeRenumberMoleculeEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
0000000000716808	sub	sp, sp, #0x60
000000000071680c	stp	x22, x21, [sp, #0x30]
0000000000716810	stp	x20, x19, [sp, #0x40]
0000000000716814	stp	x29, x30, [sp, #0x50]
0000000000716818	add	x29, sp, #0x50
000000000071681c	ldrb	w8, [x0, #0xa8]
0000000000716820	tbnz	w8, #0x5, 0x716984
0000000000716824	mov	x19, x1
0000000000716828	ldr	x8, [x1]
000000000071682c	ldr	x8, [x8, #0x130]
0000000000716830	mov	x0, x1
0000000000716834	blr	x8
0000000000716838	cmp	w0, #0x1
000000000071683c	b.lt	0x7168a8
0000000000716840	mov	w20, #0x0
0000000000716844	ldr	x8, [x19]
0000000000716848	ldr	x8, [x8, #0x190]
000000000071684c	mov	x0, x19
0000000000716850	mov	x1, x20
0000000000716854	blr	x8
0000000000716858	mov	x21, x0
000000000071685c	bl	__ZNK6ccAtom19GetAtomNumberStringEv
0000000000716860	ldrb	w8, [x0, #0x17]
0000000000716864	sxtb	w9, w8
0000000000716868	ldr	x10, [x0, #0x8]
000000000071686c	cmp	w9, #0x0
0000000000716870	csel	x8, x10, x8, lt
0000000000716874	cbz	x8, 0x716984
0000000000716878	mov	x0, x21
000000000071687c	bl	__ZNK6ccAtom19GetAtomNumberStringEv
0000000000716880	mov	x1, #0x0
0000000000716884	bl	__ZN2cs9IsIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPi
0000000000716888	tbz	w0, #0x0, 0x716984
000000000071688c	add	w20, w20, #0x1
0000000000716890	ldr	x8, [x19]
0000000000716894	ldr	x8, [x8, #0x130]
0000000000716898	mov	x0, x19
000000000071689c	blr	x8
00000000007168a0	cmp	w20, w0
00000000007168a4	b.lt	0x716844
00000000007168a8	ldr	x8, [x19]
00000000007168ac	ldr	x8, [x8, #0x130]
00000000007168b0	mov	x0, x19
00000000007168b4	blr	x8
00000000007168b8	sxtw	x1, w0
00000000007168bc	adrp	x2, 598 ; 0x96c000
00000000007168c0	add	x2, x2, #0x2f0
00000000007168c4	add	x0, sp, #0x18
00000000007168c8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000007168cc	ldr	x8, [x19]
00000000007168d0	ldr	x8, [x8, #0x130]
00000000007168d4	mov	x0, x19
00000000007168d8	blr	x8
00000000007168dc	sxtw	x1, w0
00000000007168e0	adrp	x2, 598 ; 0x96c000
00000000007168e4	add	x2, x2, #0x2f0
00000000007168e8	mov	x0, sp
00000000007168ec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000007168f0	mov	x20, #0x0
00000000007168f4	ldr	x8, [x19]
00000000007168f8	ldr	x8, [x8, #0x130]
00000000007168fc	mov	x0, x19
0000000000716900	blr	x8
0000000000716904	mov	x21, x0
0000000000716908	cmp	x20, w0, sxtw
000000000071690c	b.ge	0x71698c
0000000000716910	ldr	x8, [x19]
0000000000716914	ldr	x8, [x8, #0x190]
0000000000716918	mov	x0, x19
000000000071691c	mov	x1, x20
0000000000716920	blr	x8
0000000000716924	bl	__ZNK6ccAtom19GetAtomNumberStringEv
0000000000716928	ldrsb	w8, [x0, #0x17]
000000000071692c	ldr	x9, [x0]
0000000000716930	cmp	w8, #0x0
0000000000716934	csel	x0, x9, x0, lt
0000000000716938	bl	__ZN2cs10csStrToIntEPKc
000000000071693c	mov	x8, x0
0000000000716940	ldr	x0, [sp]
0000000000716944	tbnz	w8, #0x1f, 0x7169a4
0000000000716948	ldr	x9, [sp, #0x8]
000000000071694c	sub	x9, x9, x0
0000000000716950	asr	x9, x9, #2
0000000000716954	sub	x10, x9, #0x1
0000000000716958	sxtw	x9, w8
000000000071695c	cmp	x10, x9
0000000000716960	b.lo	0x7169a4
0000000000716964	ldr	w10, [x0, x9, lsl #2]
0000000000716968	cmn	w10, #0x1
000000000071696c	b.ne	0x7169b8
0000000000716970	ldr	x10, [sp, #0x18]
0000000000716974	str	w8, [x10, x20, lsl #2]
0000000000716978	str	w20, [x0, x9, lsl #2]
000000000071697c	add	x20, x20, #0x1
0000000000716980	b	0x7168f4
0000000000716984	mov	w19, #0x0
0000000000716988	b	0x7169d4
000000000071698c	add	x1, sp, #0x18
0000000000716990	mov	x0, x19
0000000000716994	mov	x2, #0x0
0000000000716998	mov	w3, #0x1
000000000071699c	bl	__ZN10ccMolecule7RemapAbERKNSt3__16vectorIiNS0_9allocatorIiEEEEPS5_b
00000000007169a0	ldr	x0, [sp]
00000000007169a4	sxtw	x8, w21
00000000007169a8	cmp	x20, x8
00000000007169ac	cset	w19, ge
00000000007169b0	cbnz	x0, 0x7169bc
00000000007169b4	b	0x7169c4
00000000007169b8	mov	w19, #0x0
00000000007169bc	str	x0, [sp, #0x8]
00000000007169c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007169c4	ldr	x0, [sp, #0x18]
00000000007169c8	cbz	x0, 0x7169d4
00000000007169cc	str	x0, [sp, #0x20]
00000000007169d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007169d4	mov	x0, x19
00000000007169d8	ldp	x29, x30, [sp, #0x50]
00000000007169dc	ldp	x20, x19, [sp, #0x40]
00000000007169e0	ldp	x22, x21, [sp, #0x30]
00000000007169e4	add	sp, sp, #0x60
00000000007169e8	ret
00000000007169ec	b	0x716a00
00000000007169f0	mov	x19, x0
00000000007169f4	b	0x716a14
00000000007169f8	b	0x716a00
00000000007169fc	b	0x716a00
0000000000716a00	mov	x19, x0
0000000000716a04	ldr	x0, [sp]
0000000000716a08	cbz	x0, 0x716a14
0000000000716a0c	str	x0, [sp, #0x8]
0000000000716a10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000716a14	ldr	x0, [sp, #0x18]
0000000000716a18	cbz	x0, 0x716a24
0000000000716a1c	str	x0, [sp, #0x20]
0000000000716a20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000716a24	mov	x0, x19
0000000000716a28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxToCc::XtoC_RxnFromCdxInfo_OneComponent(int, ccReaction&)`

- **符号原名**：`__ZN7CdxToCc32XtoC_RxnFromCdxInfo_OneComponentEiR10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
000000000071a868	stp	x28, x27, [sp, #-0x60]!
000000000071a86c	stp	x26, x25, [sp, #0x10]
000000000071a870	stp	x24, x23, [sp, #0x20]
000000000071a874	stp	x22, x21, [sp, #0x30]
000000000071a878	stp	x20, x19, [sp, #0x40]
000000000071a87c	stp	x29, x30, [sp, #0x50]
000000000071a880	add	x29, sp, #0x50
000000000071a884	sub	sp, sp, #0x1e0
000000000071a888	mov	x20, x2
000000000071a88c	mov	x21, x0
000000000071a890	ldr	x0, [x0]
000000000071a894	bl	__ZNK9CDXObject17FindByIDRecursiveEi
000000000071a898	cbz	x0, 0x71a9d8
000000000071a89c	mov	x22, x0
000000000071a8a0	mov	w0, #0x118
000000000071a8a4	bl	0x889298 ; symbol stub for: __Znwm
000000000071a8a8	mov	x19, x0
000000000071a8ac	bl	__ZN10ccMoleculeC1Ev
000000000071a8b0	add	x0, sp, #0x40
000000000071a8b4	bl	__ZN25CdxToCcFragPostProcessingC2Ev
000000000071a8b8	adrp	x1, 699 ; 0x9d5000
000000000071a8bc	add	x1, x1, #0x3e0
000000000071a8c0	adrp	x2, 699 ; 0x9d5000
000000000071a8c4	add	x2, x2, #0x1e0
000000000071a8c8	mov	x0, x22
000000000071a8cc	mov	x3, #0x0
000000000071a8d0	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000071a8d4	cbz	x0, 0x71a904
000000000071a8d8	mov	x1, x0
000000000071a8dc	add	x3, x21, #0x30
000000000071a8e0	add	x4, x21, #0x48
000000000071a8e4	str	x20, [sp]
000000000071a8e8	add	x5, sp, #0x40
000000000071a8ec	mov	x0, x21
000000000071a8f0	mov	x2, x19
000000000071a8f4	mov	x6, #0x0
000000000071a8f8	mov	x7, #0x0
000000000071a8fc	bl	__ZN7CdxToCc17XtoC_ReadFragmentEPK9CDXObjectR10ccMoleculeRNSt3__13mapIi15ccComponentAtomNS5_4lessIiEENS5_9allocatorINS5_4pairIKiS7_EEEEEERNS6_Ii15ccComponentBondS9_NSA_INSB_ISC_SH_EEEEEER25CdxToCcFragPostProcessingPNS5_6vectorIiNSA_IiEEEES2_P10ccReaction
000000000071a900	b	0x71a990
000000000071a904	add	x0, sp, #0x10
000000000071a908	mov	x1, x22
000000000071a90c	mov	w2, #0x8003
000000000071a910	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
000000000071a914	mov	w26, #0x0
000000000071a918	add	x22, x21, #0x30
000000000071a91c	add	x23, x21, #0x48
000000000071a920	adrp	x24, 699 ; 0x9d5000
000000000071a924	add	x24, x24, #0x3e0
000000000071a928	adrp	x25, 699 ; 0x9d5000
000000000071a92c	add	x25, x25, #0x1e0
000000000071a930	add	x0, sp, #0x10
000000000071a934	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
000000000071a938	cbz	x0, 0x71a97c
000000000071a93c	mov	x1, x24
000000000071a940	mov	x2, x25
000000000071a944	mov	x3, #0x0
000000000071a948	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000071a94c	mov	x1, x0
000000000071a950	str	x20, [sp]
000000000071a954	add	x5, sp, #0x40
000000000071a958	mov	x0, x21
000000000071a95c	mov	x2, x19
000000000071a960	mov	x3, x22
000000000071a964	mov	x4, x23
000000000071a968	mov	x6, #0x0
000000000071a96c	mov	x7, #0x0
000000000071a970	bl	__ZN7CdxToCc17XtoC_ReadFragmentEPK9CDXObjectR10ccMoleculeRNSt3__13mapIi15ccComponentAtomNS5_4lessIiEENS5_9allocatorINS5_4pairIKiS7_EEEEEERNS6_Ii15ccComponentBondS9_NSA_INSB_ISC_SH_EEEEEER25CdxToCcFragPostProcessingPNS5_6vectorIiNSA_IiEEEES2_P10ccReaction
000000000071a974	sub	w26, w26, #0x1
000000000071a978	b	0x71a930
000000000071a97c	ldr	x0, [sp, #0x20]
000000000071a980	cbz	x0, 0x71a98c
000000000071a984	str	x0, [sp, #0x28]
000000000071a988	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071a98c	cbz	w26, 0x71a9c0
000000000071a990	add	x2, x21, #0x30
000000000071a994	add	x3, x21, #0x48
000000000071a998	add	x4, sp, #0x40
000000000071a99c	mov	x0, x21
000000000071a9a0	mov	x1, x19
000000000071a9a4	bl	__ZN7CdxToCc28XtoC_WholeMoleculeProcessingER10ccMoleculeRNSt3__13mapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEERNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEER25CdxToCcFragPostProcessing
000000000071a9a8	mov	x0, x20
000000000071a9ac	mov	x1, x19
000000000071a9b0	bl	__ZN10ccReaction15AddComponentRawEP10ccMolecule
000000000071a9b4	add	x0, sp, #0x40
000000000071a9b8	bl	__ZN25CdxToCcFragPostProcessingD2Ev
000000000071a9bc	b	0x71a9dc
000000000071a9c0	add	x0, sp, #0x40
000000000071a9c4	bl	__ZN25CdxToCcFragPostProcessingD2Ev
000000000071a9c8	ldr	x8, [x19]
000000000071a9cc	ldr	x8, [x8, #0x8]
000000000071a9d0	mov	x0, x19
000000000071a9d4	blr	x8
000000000071a9d8	mov	x19, #0x0
000000000071a9dc	mov	x0, x19
000000000071a9e0	add	sp, sp, #0x1e0
000000000071a9e4	ldp	x29, x30, [sp, #0x50]
000000000071a9e8	ldp	x20, x19, [sp, #0x40]
000000000071a9ec	ldp	x22, x21, [sp, #0x30]
000000000071a9f0	ldp	x24, x23, [sp, #0x20]
000000000071a9f4	ldp	x26, x25, [sp, #0x10]
000000000071a9f8	ldp	x28, x27, [sp], #0x60
000000000071a9fc	ret
000000000071aa00	b	0x71aa1c
000000000071aa04	mov	x20, x0
000000000071aa08	b	0x71aa44
000000000071aa0c	mov	x20, x0
000000000071aa10	mov	x0, x19
000000000071aa14	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071aa18	b	0x71aa54
000000000071aa1c	mov	x20, x0
000000000071aa20	b	0x71aa3c
000000000071aa24	b	0x71aa28
000000000071aa28	mov	x20, x0
000000000071aa2c	ldr	x0, [sp, #0x20]
000000000071aa30	cbz	x0, 0x71aa3c
000000000071aa34	str	x0, [sp, #0x28]
000000000071aa38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071aa3c	add	x0, sp, #0x40
000000000071aa40	bl	__ZN25CdxToCcFragPostProcessingD2Ev
000000000071aa44	ldr	x8, [x19]
000000000071aa48	ldr	x8, [x8, #0x8]
000000000071aa4c	mov	x0, x19
000000000071aa50	blr	x8
000000000071aa54	mov	x0, x20
000000000071aa58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxToCc::CdxToCc(CDXDocument const*, unsigned int)`

- **符号原名**：`__ZN7CdxToCcC2EPK11CDXDocumentj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
0000000000710228	sub	sp, sp, #0x70
000000000071022c	stp	x28, x27, [sp, #0x10]
0000000000710230	stp	x26, x25, [sp, #0x20]
0000000000710234	stp	x24, x23, [sp, #0x30]
0000000000710238	stp	x22, x21, [sp, #0x40]
000000000071023c	stp	x20, x19, [sp, #0x50]
0000000000710240	stp	x29, x30, [sp, #0x60]
0000000000710244	add	x29, sp, #0x60
0000000000710248	mov	x19, x0
000000000071024c	mov	x8, x0
0000000000710250	str	xzr, [x8, #0x38]!
0000000000710254	mov	x20, x0
0000000000710258	str	x8, [x20, #0x30]!
000000000071025c	mov	x8, x0
0000000000710260	str	xzr, [x8, #0x50]!
0000000000710264	mov	x21, x0
0000000000710268	str	x8, [x21, #0x48]!
000000000071026c	mov	x8, x0
0000000000710270	str	xzr, [x8, #0x68]!
0000000000710274	mov	x27, x0
0000000000710278	str	xzr, [x27, #0xc0]!
000000000071027c	stur	w2, [x27, #-0x18]
0000000000710280	mov	x22, x0
0000000000710284	str	x8, [x22, #0x60]!
0000000000710288	mov	x8, x0
000000000071028c	str	xzr, [x8, #0x80]!
0000000000710290	mov	x23, x0
0000000000710294	str	x8, [x23, #0x78]!
0000000000710298	mov	x8, x0
000000000071029c	str	xzr, [x8, #0x98]!
00000000007102a0	ubfx	w10, w2, #1, #1
00000000007102a4	sturb	w10, [x27, #-0x14]
00000000007102a8	mov	w10, #0x1e0000
00000000007102ac	stur	w10, [x27, #-0x10]
00000000007102b0	sub	x25, x27, #0x8
00000000007102b4	str	xzr, [x27, #0x8]
00000000007102b8	stur	x27, [x27, #-0x8]
00000000007102bc	mov	x10, x27
00000000007102c0	mov	x26, x27
00000000007102c4	str	xzr, [x27, #0x20]
00000000007102c8	mov	x11, x27
00000000007102cc	mov	x28, x27
00000000007102d0	str	xzr, [x27, #0x38]
00000000007102d4	mov	x12, x27
00000000007102d8	mov	x24, x27
00000000007102dc	str	xzr, [x27, #0x50]
00000000007102e0	add	x0, x27, #0x58
00000000007102e4	str	x8, [x27, #-0x30]!
00000000007102e8	str	xzr, [x10, #0x18]!
00000000007102ec	str	x10, [x26, #0x10]!
00000000007102f0	str	x1, [x19]
00000000007102f4	str	xzr, [x11, #0x30]!
00000000007102f8	str	x11, [x28, #0x28]!
00000000007102fc	str	xzr, [x19, #0x40]
0000000000710300	movi.2d	v0, #0000000000000000
0000000000710304	stur	q0, [x19, #0x8]
0000000000710308	stur	q0, [x19, #0x18]
000000000071030c	str	xzr, [x19, #0x28]
0000000000710310	str	xzr, [x19, #0x58]
0000000000710314	str	xzr, [x19, #0x70]
0000000000710318	str	xzr, [x19, #0x88]
000000000071031c	str	xzr, [x19, #0xa0]
0000000000710320	str	xzr, [x12, #0x48]!
0000000000710324	str	x12, [x24, #0x40]!
0000000000710328	mov	w1, #0x7d0
000000000071032c	mov	w2, #0x0
0000000000710330	bl	__ZN9csTimeoutC2Eib
0000000000710334	strb	wzr, [x19, #0x158]
0000000000710338	ldr	w8, [x19, #0xa8]
000000000071033c	tbnz	w8, #0x3, 0x710348
0000000000710340	orr	w8, w8, #0x4
0000000000710344	str	w8, [x19, #0xa8]
0000000000710348	mov	x0, x19
000000000071034c	ldp	x29, x30, [sp, #0x60]
0000000000710350	ldp	x20, x19, [sp, #0x50]
0000000000710354	ldp	x22, x21, [sp, #0x40]
0000000000710358	ldp	x24, x23, [sp, #0x30]
000000000071035c	ldp	x26, x25, [sp, #0x20]
0000000000710360	ldp	x28, x27, [sp, #0x10]
0000000000710364	add	sp, sp, #0x70
0000000000710368	ret
000000000071036c	mov	x8, x24
0000000000710370	str	x0, [sp]
0000000000710374	add	x24, x19, #0x10
0000000000710378	ldr	x1, [x19, #0x108]
000000000071037c	mov	x0, x8
0000000000710380	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000710384	ldr	x1, [x19, #0xf0]
0000000000710388	mov	x0, x28
000000000071038c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000710390	ldr	x1, [x19, #0xd8]
0000000000710394	mov	x0, x26
0000000000710398	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000071039c	ldr	x1, [x19, #0xc0]
00000000007103a0	mov	x0, x25
00000000007103a4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPK7CDXNodeNS_9allocatorIS5_EEEEEENS_19__map_value_compareIiS9_NS_4lessIiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000007103a8	ldr	x1, [x19, #0x98]
00000000007103ac	mov	x0, x27
00000000007103b0	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000007103b4	ldr	x1, [x19, #0x80]
00000000007103b8	mov	x0, x23
00000000007103bc	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000007103c0	ldr	x1, [x19, #0x68]
00000000007103c4	mov	x0, x22
00000000007103c8	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3mapIi15ccComponentAtomNS_4lessIiEENS_9allocatorINS2_IKiS5_EEEEEEEENS_19__map_value_compareIS3_SD_NS6_IS3_EELb1EEENS8_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000007103cc	ldr	x1, [x19, #0x50]
00000000007103d0	mov	x0, x21
00000000007103d4	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000007103d8	ldr	x1, [x19, #0x38]
00000000007103dc	mov	x0, x20
00000000007103e0	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000007103e4	str	x24, [sp, #0x8]
00000000007103e8	add	x0, sp, #0x8
00000000007103ec	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000007103f0	ldr	x0, [sp]
00000000007103f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxToCc::Execute(std::__1::multimap<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>*, std::__1::multimap<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>*, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)`

- **符号原名**：`__ZN7CdxToCc7ExecuteEPNSt3__18multimapIi15ccComponentAtomNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS2_EEEEEEPNS1_Ii15ccComponentBondS4_NS5_INS6_IS7_SC_EEEEEEPNS0_6vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS5_IcEEEENS5_ISM_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
0000000000715a00	sub	sp, sp, #0x40
0000000000715a04	stp	x22, x21, [sp, #0x10]
0000000000715a08	stp	x20, x19, [sp, #0x20]
0000000000715a0c	stp	x29, x30, [sp, #0x30]
0000000000715a10	add	x29, sp, #0x30
0000000000715a14	mov	x19, x2
0000000000715a18	mov	x21, x1
0000000000715a1c	mov	x20, x0
0000000000715a20	add	x8, x0, #0x10
0000000000715a24	cmp	x3, #0x0
0000000000715a28	csel	x8, x8, x3, eq
0000000000715a2c	str	x8, [x0, #0x28]
0000000000715a30	ldr	x0, [x0, #0x8]
0000000000715a34	cbz	x0, 0x715a44
0000000000715a38	ldr	x8, [x0]
0000000000715a3c	ldr	x8, [x8, #0x8]
0000000000715a40	blr	x8
0000000000715a44	str	xzr, [x20, #0x8]
0000000000715a48	cbz	x21, 0x715a68
0000000000715a4c	mov	x22, x21
0000000000715a50	ldr	x1, [x22, #0x8]!
0000000000715a54	mov	x0, x21
0000000000715a58	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000715a5c	str	x22, [x21]
0000000000715a60	str	xzr, [x21, #0x10]
0000000000715a64	str	xzr, [x22]
0000000000715a68	cbz	x19, 0x715a88
0000000000715a6c	mov	x22, x19
0000000000715a70	ldr	x1, [x22, #0x8]!
0000000000715a74	mov	x0, x19
0000000000715a78	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000715a7c	str	x22, [x19]
0000000000715a80	str	xzr, [x19, #0x10]
0000000000715a84	str	xzr, [x22]
0000000000715a88	ldr	x0, [x20]
0000000000715a8c	ldrb	w8, [x0, #0x229]
0000000000715a90	tbz	w8, #0x5, 0x715a9c
0000000000715a94	ldr	w8, [x0, #0x128]
0000000000715a98	str	w8, [x20, #0xb0]
0000000000715a9c	mov	w1, #0x8001
0000000000715aa0	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000715aa4	stp	x0, x1, [sp]
0000000000715aa8	mov	x0, sp
0000000000715aac	bl	__ZNK15CDXObjectsRange4sizeEv
0000000000715ab0	cbz	w0, 0x715b24
0000000000715ab4	ldr	x8, [sp]
0000000000715ab8	ldr	x1, [x8, #0x28]
0000000000715abc	mov	x0, x20
0000000000715ac0	bl	__ZN7CdxToCc13XtoC_ReadPageEPK9CDXObject
0000000000715ac4	ldr	x0, [x20, #0x8]
0000000000715ac8	cbz	x0, 0x715adc
0000000000715acc	ldr	x8, [x0]
0000000000715ad0	ldr	x8, [x8, #0x130]
0000000000715ad4	blr	x8
0000000000715ad8	cbnz	w0, 0x715ae4
0000000000715adc	mov	x0, x20
0000000000715ae0	bl	__ZN7CdxToCc12XtoC_AbandonEv
0000000000715ae4	cbz	x21, 0x715b04
0000000000715ae8	add	x8, x20, #0x78
0000000000715aec	cmp	x8, x21
0000000000715af0	b.eq	0x715b04
0000000000715af4	ldr	x1, [x20, #0x78]
0000000000715af8	add	x2, x20, #0x80
0000000000715afc	mov	x0, x21
0000000000715b00	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
0000000000715b04	cbz	x19, 0x715b24
0000000000715b08	add	x8, x20, #0x90
0000000000715b0c	cmp	x8, x19
0000000000715b10	b.eq	0x715b24
0000000000715b14	ldr	x1, [x20, #0x90]
0000000000715b18	add	x2, x20, #0x98
0000000000715b1c	mov	x0, x19
0000000000715b20	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
0000000000715b24	ldp	x29, x30, [sp, #0x30]
0000000000715b28	ldp	x20, x19, [sp, #0x20]
0000000000715b2c	ldp	x22, x21, [sp, #0x10]
0000000000715b30	add	sp, sp, #0x40
0000000000715b34	ret
```

### `CdxToCc::CdxToCc_Coordinates(CDXGraphicObject const*, CDXObject const*)`

- **符号原名**：`__ZN7CdxToCc19CdxToCc_CoordinatesEPK16CDXGraphicObjectPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
0000000000710784	stp	x22, x21, [sp, #-0x30]!
0000000000710788	stp	x20, x19, [sp, #0x10]
000000000071078c	stp	x29, x30, [sp, #0x20]
0000000000710790	add	x29, sp, #0x20
0000000000710794	mov	x20, x0
0000000000710798	mov	x19, x8
000000000071079c	adrp	x21, 709 ; 0x9d5000
00000000007107a0	add	x21, x21, #0x3e0
00000000007107a4	adrp	x22, 686 ; 0x9be000
00000000007107a8	add	x22, x22, #0xc00
00000000007107ac	ldr	w8, [x1, #0xf0]
00000000007107b0	tbnz	w8, #0x1, 0x7107e4
00000000007107b4	tbnz	w8, #0x0, 0x710800
00000000007107b8	cbz	x2, 0x7107dc
00000000007107bc	mov	x0, x2
00000000007107c0	mov	x1, x21
00000000007107c4	mov	x2, x22
00000000007107c8	mov	x3, #0x0
00000000007107cc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000007107d0	mov	x1, x0
00000000007107d4	mov	x2, #0x0
00000000007107d8	cbnz	x0, 0x7107ac
00000000007107dc	stp	xzr, xzr, [x19]
00000000007107e0	b	0x71085c
00000000007107e4	add	x0, x1, #0x3c
00000000007107e8	ldr	w1, [x20, #0xb0]
00000000007107ec	mov	x8, x19
00000000007107f0	ldp	x29, x30, [sp, #0x20]
00000000007107f4	ldp	x20, x19, [sp, #0x10]
00000000007107f8	ldp	x22, x21, [sp], #0x30
00000000007107fc	b	__Z13CdxToCc_PointRK10CDXPoint3Di
0000000000710800	ldr	w8, [x20, #0xb0]
0000000000710804	ldr	w10, [x1, #0x34]
0000000000710808	movi	d0, #0000000000000000
000000000071080c	cmp	w8, #0x0
0000000000710810	ccmp	w10, #0x0, #0x4, ne
0000000000710814	adrp	x9, 587 ; 0x95b000
0000000000710818	movi	d1, #0000000000000000
000000000071081c	b.eq	0x710834
0000000000710820	scvtf	d1, w10
0000000000710824	ldr	d2, [x9, #0xbe8]
0000000000710828	fmul	d1, d1, d2
000000000071082c	scvtf	d2, w8
0000000000710830	fdiv	d1, d1, d2
0000000000710834	cbz	w8, 0x710854
0000000000710838	ldr	w10, [x1, #0x38]
000000000071083c	cbz	w10, 0x710854
0000000000710840	scvtf	d0, w10
0000000000710844	ldr	d2, [x9, #0xbe8]
0000000000710848	fmul	d0, d0, d2
000000000071084c	scvtf	d2, w8
0000000000710850	fdiv	d0, d0, d2
0000000000710854	fneg	d0, d0
0000000000710858	stp	d1, d0, [x19]
000000000071085c	str	xzr, [x19, #0x10]
0000000000710860	ldp	x29, x30, [sp, #0x20]
0000000000710864	ldp	x20, x19, [sp, #0x10]
0000000000710868	ldp	x22, x21, [sp], #0x30
000000000071086c	ret
```

### `CdxToCc::~CdxToCc()`

- **符号原名**：`__ZN7CdxToCcD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
0000000000721e80	sub	sp, sp, #0x30
0000000000721e84	stp	x20, x19, [sp, #0x10]
0000000000721e88	stp	x29, x30, [sp, #0x20]
0000000000721e8c	add	x29, sp, #0x20
0000000000721e90	mov	x19, x0
0000000000721e94	ldr	x0, [x0, #0x8]
0000000000721e98	cbz	x0, 0x721ea8
0000000000721e9c	ldr	x8, [x0]
0000000000721ea0	ldr	x8, [x8, #0x8]
0000000000721ea4	blr	x8
0000000000721ea8	adrp	x8, 644 ; 0x9a5000
0000000000721eac	add	x8, x8, #0xb20
0000000000721eb0	add	x8, x8, #0x10
0000000000721eb4	str	x8, [x19, #0x118]
0000000000721eb8	ldr	x0, [x19, #0x150]
0000000000721ebc	cbz	x0, 0x721ecc
0000000000721ec0	ldr	x8, [x0]
0000000000721ec4	ldr	x8, [x8, #0x8]
0000000000721ec8	blr	x8
0000000000721ecc	str	xzr, [x19, #0x150]
0000000000721ed0	add	x0, x19, #0x100
0000000000721ed4	ldr	x1, [x19, #0x108]
0000000000721ed8	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000721edc	add	x0, x19, #0xe8
0000000000721ee0	ldr	x1, [x19, #0xf0]
0000000000721ee4	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000721ee8	add	x0, x19, #0xd0
0000000000721eec	ldr	x1, [x19, #0xd8]
0000000000721ef0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000721ef4	add	x0, x19, #0xb8
0000000000721ef8	ldr	x1, [x19, #0xc0]
0000000000721efc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPK7CDXNodeNS_9allocatorIS5_EEEEEENS_19__map_value_compareIiS9_NS_4lessIiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
0000000000721f00	add	x0, x19, #0x90
0000000000721f04	ldr	x1, [x19, #0x98]
0000000000721f08	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000721f0c	add	x0, x19, #0x78
0000000000721f10	ldr	x1, [x19, #0x80]
0000000000721f14	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000721f18	add	x0, x19, #0x60
0000000000721f1c	ldr	x1, [x19, #0x68]
0000000000721f20	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3mapIi15ccComponentAtomNS_4lessIiEENS_9allocatorINS2_IKiS5_EEEEEEEENS_19__map_value_compareIS3_SD_NS6_IS3_EELb1EEENS8_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
0000000000721f24	add	x0, x19, #0x48
0000000000721f28	ldr	x1, [x19, #0x50]
0000000000721f2c	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000721f30	add	x0, x19, #0x30
0000000000721f34	ldr	x1, [x19, #0x38]
0000000000721f38	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000721f3c	add	x8, x19, #0x10
0000000000721f40	str	x8, [sp, #0x8]
0000000000721f44	add	x0, sp, #0x8
0000000000721f48	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000721f4c	mov	x0, x19
0000000000721f50	ldp	x29, x30, [sp, #0x20]
0000000000721f54	ldp	x20, x19, [sp, #0x10]
0000000000721f58	add	sp, sp, #0x30
0000000000721f5c	ret
```

### `CdxToCc::XtoC_NoteFragmentAtom(CDXObject const*, ccMolecule*, int)`

- **符号原名**：`__ZN7CdxToCc21XtoC_NoteFragmentAtomEPK9CDXObjectP10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000713254	sub	sp, sp, #0x50
0000000000713258	stp	x22, x21, [sp, #0x20]
000000000071325c	stp	x20, x19, [sp, #0x30]
0000000000713260	stp	x29, x30, [sp, #0x40]
0000000000713264	add	x29, sp, #0x40
0000000000713268	cbz	x1, 0x7132c8
000000000071326c	mov	x19, x3
0000000000713270	mov	x21, x2
0000000000713274	mov	x22, x1
0000000000713278	mov	x20, x0
000000000071327c	ldr	x1, [x1, #0x28]
0000000000713280	bl	__ZN7CdxToCc21XtoC_NoteFragmentAtomEPK9CDXObjectP10ccMoleculei
0000000000713284	tbnz	w0, #0x0, 0x7132ec
0000000000713288	adrp	x1, 706 ; 0x9d5000
000000000071328c	add	x1, x1, #0x3e0
0000000000713290	adrp	x2, 692 ; 0x9c7000
0000000000713294	add	x2, x2, #0x258
0000000000713298	mov	x0, x22
000000000071329c	mov	x3, #0x0
00000000007132a0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000007132a4	cbz	x0, 0x7132f0
00000000007132a8	adrp	x1, 706 ; 0x9d5000
00000000007132ac	add	x1, x1, #0x3e0
00000000007132b0	adrp	x2, 693 ; 0x9c8000
00000000007132b4	add	x2, x2, #0xba0
00000000007132b8	mov	x0, x22
00000000007132bc	mov	x3, #0x0
00000000007132c0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000007132c4	cbz	x0, 0x7132d0
00000000007132c8	mov	w0, #0x0
00000000007132cc	b	0x7132f0
00000000007132d0	ldr	w8, [x22, #0x8]
00000000007132d4	str	w8, [sp, #0x8]
00000000007132d8	str	x21, [sp, #0x10]
00000000007132dc	str	w19, [sp, #0x18]
00000000007132e0	add	x0, x20, #0x78
00000000007132e4	add	x1, sp, #0x8
00000000007132e8	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE15__emplace_multiIJRNS_4pairIKiS2_EEEEENS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEDpOT_
00000000007132ec	mov	w0, #0x1
00000000007132f0	ldp	x29, x30, [sp, #0x40]
00000000007132f4	ldp	x20, x19, [sp, #0x30]
00000000007132f8	ldp	x22, x21, [sp, #0x20]
00000000007132fc	add	sp, sp, #0x50
0000000000713300	ret
```

### `CdxToCc::XtoC_ParseError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CdxToCc::ParseSeverity) const`

- **符号原名**：`__ZNK7CdxToCc15XtoC_ParseErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_13ParseSeverityE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000007106b8	stp	x22, x21, [sp, #-0x30]!
00000000007106bc	stp	x20, x19, [sp, #0x10]
00000000007106c0	stp	x29, x30, [sp, #0x20]
00000000007106c4	add	x29, sp, #0x20
00000000007106c8	mov	x21, x2
00000000007106cc	mov	x19, x1
00000000007106d0	mov	x20, x0
00000000007106d4	ldr	x0, [x0, #0x28]
00000000007106d8	ldp	x8, x9, [x0, #0x8]
00000000007106dc	cmp	x8, x9
00000000007106e0	b.eq	0x7106f0
00000000007106e4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
00000000007106e8	cbnz	w21, 0x7106f8
00000000007106ec	b	0x710708
00000000007106f0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000007106f4	cbz	w21, 0x710708
00000000007106f8	cmp	w21, #0x1
00000000007106fc	b.ne	0x710718
0000000000710700	ldrb	w8, [x20, #0xa8]
0000000000710704	tbnz	w8, #0x2, 0x710718
0000000000710708	ldp	x29, x30, [sp, #0x20]
000000000071070c	ldp	x20, x19, [sp, #0x10]
0000000000710710	ldp	x22, x21, [sp], #0x30
0000000000710714	ret
0000000000710718	mov	w0, #0x10
000000000071071c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000710720	mov	x20, x0
0000000000710724	mov	x1, x19
0000000000710728	bl	__ZN20ccCdxConversionErrorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000071072c	adrp	x1, 711 ; 0x9d7000
0000000000710730	add	x1, x1, #0x288
0000000000710734	adrp	x2, 0 ; 0x710000
0000000000710738	add	x2, x2, #0x780
000000000071073c	mov	x0, x20
0000000000710740	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000710744	mov	x19, x0
0000000000710748	mov	x0, x20
000000000071074c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000710750	mov	x0, x19
0000000000710754	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxToCc::XtoC_Abandon()`

- **符号原名**：`__ZN7CdxToCc12XtoC_AbandonEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000071676c	stp	x20, x19, [sp, #-0x20]!
0000000000716770	stp	x29, x30, [sp, #0x10]
0000000000716774	add	x29, sp, #0x10
0000000000716778	mov	x19, x0
000000000071677c	ldr	x0, [x0, #0x8]
0000000000716780	cbz	x0, 0x716790
0000000000716784	ldr	x8, [x0]
0000000000716788	ldr	x8, [x8, #0x8]
000000000071678c	blr	x8
0000000000716790	str	xzr, [x19, #0x8]
0000000000716794	add	x0, x19, #0x78
0000000000716798	mov	x20, x19
000000000071679c	ldr	x1, [x20, #0x80]!
00000000007167a0	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000007167a4	str	x20, [x19, #0x78]
00000000007167a8	str	xzr, [x19, #0x88]
00000000007167ac	str	xzr, [x20]
00000000007167b0	add	x0, x19, #0x90
00000000007167b4	mov	x20, x19
00000000007167b8	ldr	x1, [x20, #0x98]!
00000000007167bc	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000007167c0	str	x20, [x19, #0x90]
00000000007167c4	str	xzr, [x19, #0xa0]
00000000007167c8	str	xzr, [x20]
00000000007167cc	add	x0, x19, #0x30
00000000007167d0	mov	x20, x19
00000000007167d4	ldr	x1, [x20, #0x38]!
00000000007167d8	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000007167dc	str	x20, [x19, #0x30]
00000000007167e0	str	xzr, [x20]
00000000007167e4	ldr	x1, [x19, #0x50]!
00000000007167e8	stur	xzr, [x19, #-0x10]
00000000007167ec	sub	x0, x19, #0x8
00000000007167f0	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000007167f4	stp	x19, xzr, [x19, #-0x8]
00000000007167f8	str	xzr, [x19, #0x8]
00000000007167fc	ldp	x29, x30, [sp, #0x10]
0000000000716800	ldp	x20, x19, [sp], #0x20
0000000000716804	ret
```

### `CdxToCc::XtoC_ElementType(int, int)`

- **符号原名**：`__ZN7CdxToCc16XtoC_ElementTypeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000007108b0	stp	x20, x19, [sp, #-0x20]!
00000000007108b4	stp	x29, x30, [sp, #0x10]
00000000007108b8	add	x29, sp, #0x10
00000000007108bc	mov	x19, x1
00000000007108c0	sub	w8, w1, #0x1
00000000007108c4	cmp	w8, #0x76
00000000007108c8	b.lo	0x710934
00000000007108cc	bl	__Z11csGetPTablev
00000000007108d0	cmp	w19, #0x1
00000000007108d4	b.lt	0x710910
00000000007108d8	ldp	x8, x9, [x0, #0x8]
00000000007108dc	sub	x9, x9, x8
00000000007108e0	lsr	x9, x9, #3
00000000007108e4	mov	w10, #0xaf8b
00000000007108e8	movk	w10, #0x8af8, lsl #16
00000000007108ec	mul	w9, w9, w10
00000000007108f0	cmp	w9, w19
00000000007108f4	b.le	0x710910
00000000007108f8	mov	w9, #0x118
00000000007108fc	umaddl	x9, w19, w9, x8
0000000000710900	ldrsb	w9, [x9, #0x4f]
0000000000710904	tbnz	w9, #0x1f, 0x710918
0000000000710908	and	x8, x9, #0xff
000000000071090c	b	0x710928
0000000000710910	mov	w19, #0x6
0000000000710914	b	0x710934
0000000000710918	mov	w9, w19
000000000071091c	mov	w10, #0x118
0000000000710920	madd	x8, x9, x10, x8
0000000000710924	ldr	x8, [x8, #0x40]
0000000000710928	cmp	x8, #0x0
000000000071092c	mov	w8, #0x6
0000000000710930	csel	w19, w8, w19, eq
0000000000710934	mov	x0, x19
0000000000710938	ldp	x29, x30, [sp, #0x10]
000000000071093c	ldp	x20, x19, [sp], #0x20
0000000000710940	ret
```

### `CdxToCc::UseCoordinatesFromCdxObject(CDXGraphicObject const*, ccAtom*, CDXObject const*)`

- **符号原名**：`__ZN7CdxToCc27UseCoordinatesFromCdxObjectEPK16CDXGraphicObjectP6ccAtomPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000710870	sub	sp, sp, #0x40
0000000000710874	stp	x20, x19, [sp, #0x20]
0000000000710878	stp	x29, x30, [sp, #0x30]
000000000071087c	add	x29, sp, #0x30
0000000000710880	mov	x19, x2
0000000000710884	mov	x8, sp
0000000000710888	mov	x2, #0x0
000000000071088c	bl	__ZN7CdxToCc19CdxToCc_CoordinatesEPK16CDXGraphicObjectPK9CDXObject
0000000000710890	ldr	q0, [sp]
0000000000710894	stur	q0, [x19, #0x18]
0000000000710898	ldr	d0, [sp, #0x10]
000000000071089c	str	d0, [x19, #0x28]
00000000007108a0	ldp	x29, x30, [sp, #0x30]
00000000007108a4	ldp	x20, x19, [sp, #0x20]
00000000007108a8	add	sp, sp, #0x40
00000000007108ac	ret
```


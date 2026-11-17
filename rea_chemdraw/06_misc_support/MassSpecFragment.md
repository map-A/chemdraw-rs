# 类反汇编规范：`MassSpecFragment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：26

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MassSpecFragment::UnHighlight(ObjectHighlighterBase const&)` | 22 | Medium |
| `MassSpecFragment::GetStyledFormula(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, CDColor const&)` | 134 | Complex |
| `MassSpecFragment::GetStrFormula(MoleculeAnalyzer&)` | 43 | Complex |
| `MassSpecFragment::SetHighlighterLabel(ObjectHighlighterBase const&, short&)` | 300 | Complex |
| `MassSpecFragment::GetHighlightColor() const` | 25 | Medium |
| `MassSpecFragment::Highlight(ObjectHighlighterBase const&, short)` | 193 | Complex |
| `MassSpecFragment::Highlight(ObjectHighlighterBase const&)` | 26 | Medium |
| `MassSpecFragment::SetHighlighted(bool)` | 5 | Medium |
| `MassSpecFragment::UnSelect() const` | 23 | Medium |
| `MassSpecFragment::SetSelected(bool)` | 107 | Complex |
| `MassSpecFragment::CreatePropertyLabel(bool, bool, CDObjectSet<CDObject> const&)` | 118 | Complex |
| `MassSpecFragment::DisplayPropertyLabel(CDObjectSet<CDObject> const&)` | 50 | Complex |
| `MassSpecFragment::HidePropertyLabel()` | 11 | Medium |
| `MassSpecFragment::SetLabeled(bool)` | 1 | Trivial/Inline |
| `MassSpecFragment::MergeFragment(MassSpecFragment*)` | 75 | Complex |
| `MassSpecFragment::SplitFragment(MassSpecFragment*)` | 87 | Complex |
| `MassSpecFragment::CreateMergedFragment(MassSpecFragment*)` | 125 | Complex |
| `MassSpecFragment::MassSpecFragment(Page*, CDSet<FragmentationLine, TransparentLess<FragmentationLine>>, CDObjectSet<CDObject>, CDObjectSet<CDBond>, FragmentationAnalyzer const*)` | 1 | Trivial/Inline |
| `MassSpecFragment::Contains(MassSpecFragment*) const` | 6 | Medium |
| `MassSpecFragment::FindAdjacentFragments()` | 77 | Complex |
| `MassSpecFragment::FindAdjacentFragments(CDObjectSet<CDBond>)` | 89 | Complex |
| `MassSpecFragment::SetChemicalProperties()` | 85 | Complex |
| `MassSpecFragment::MassSpecFragment(Page*, CDSet<FragmentationLine, TransparentLess<FragmentationLine>>, CDObjectSet<CDObject>, CDObjectSet<CDBond>, FragmentationAnalyzer const*)` | 165 | Complex |
| `MassSpecFragment::~MassSpecFragment()` | 40 | Complex |
| `MassSpecFragment::~MassSpecFragment()` | 1 | Trivial/Inline |
| `MassSpecFragment::~MassSpecFragment()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MassSpecFragment::SetHighlighterLabel(ObjectHighlighterBase const&, short&)`

- **符号原名**：`__ZN16MassSpecFragment19SetHighlighterLabelERK21ObjectHighlighterBaseRs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：300 行

```asm
000000000044a144	stp	d11, d10, [sp, #-0x80]!
000000000044a148	stp	d9, d8, [sp, #0x10]
000000000044a14c	stp	x28, x27, [sp, #0x20]
000000000044a150	stp	x26, x25, [sp, #0x30]
000000000044a154	stp	x24, x23, [sp, #0x40]
000000000044a158	stp	x22, x21, [sp, #0x50]
000000000044a15c	stp	x20, x19, [sp, #0x60]
000000000044a160	stp	x29, x30, [sp, #0x70]
000000000044a164	add	x29, sp, #0x70
000000000044a168	sub	sp, sp, #0x5a0
000000000044a16c	mov	x20, x2
000000000044a170	mov	x19, x1
000000000044a174	mov	x22, x0
000000000044a178	stp	xzr, xzr, [x29, #-0x88]
000000000044a17c	stur	xzr, [x29, #-0x78]
000000000044a180	ldr	x1, [x0, #0x98]
000000000044a184	add	x21, x0, #0x10
000000000044a188	add	x0, sp, #0x330
000000000044a18c	mov	x2, x21
000000000044a190	mov	w3, #0x0
000000000044a194	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000044a198	add	x0, sp, #0x170
000000000044a19c	add	x1, sp, #0x330
000000000044a1a0	mov	w2, #0x0
000000000044a1a4	mov	w3, #0x0
000000000044a1a8	mov	w4, #0x0
000000000044a1ac	mov	w5, #0x0
000000000044a1b0	bl	__ZN16MoleculeAnalyzerC1ERK11CdSelection15PermitQueryFlag17ParseCaptionsFlag18ParseReactionsFlag27ConsiderExternalObjectsFlag
000000000044a1b4	adrp	x0, 484 ; 0x62e000
000000000044a1b8	add	x0, x0, #0x1c0 ; literal pool for: "fragmentationHighlightTypeFormula"
000000000044a1bc	bl	__Z11GetPrefBoolPKc
000000000044a1c0	cbz	w0, 0x44a1e4
000000000044a1c4	add	x1, x22, #0xb8
000000000044a1c8	add	x0, sp, #0x60
000000000044a1cc	bl	__ZN12StyledStringIcEC2ERKS0_
000000000044a1d0	sub	x0, x29, #0x88
000000000044a1d4	add	x1, sp, #0x60
000000000044a1d8	bl	__ZNSt3__16vectorI12StyledStringIcENS_9allocatorIS2_EEE9push_backB8ue170006EOS2_
000000000044a1dc	add	x0, sp, #0x60
000000000044a1e0	bl	__ZN12StyledStringIcED2Ev
000000000044a1e4	adrp	x0, 484 ; 0x62e000
000000000044a1e8	add	x0, x0, #0x17b ; literal pool for: "fragmentationHighlightTypeMass"
000000000044a1ec	bl	__Z11GetPrefBoolPKc
000000000044a1f0	cbz	w0, 0x44a3bc
000000000044a1f4	add	x23, sp, #0x60
000000000044a1f8	add	x0, sp, #0x60
000000000044a1fc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000044a200	ldr	x8, [sp, #0x60]
000000000044a204	ldur	x9, [x8, #-0x18]
000000000044a208	add	x9, x23, x9
000000000044a20c	str	xzr, [x9, #0x10]
000000000044a210	ldur	x8, [x8, #-0x18]
000000000044a214	add	x8, x23, x8
000000000044a218	ldr	w9, [x8, #0x8]
000000000044a21c	orr	w9, w9, #0x4
000000000044a220	str	w9, [x8, #0x8]
000000000044a224	ldr	d0, [x22, #0xb0]
000000000044a228	add	x0, sp, #0x60
000000000044a22c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000044a230	ldr	x26, [x22, #0xf0]
000000000044a234	add	x25, x22, #0xf8
000000000044a238	cmp	x26, x25
000000000044a23c	b.eq	0x44a308
000000000044a240	ldr	d8, [x26, #0x28]
000000000044a244	adrp	x23, 462 ; 0x618000
000000000044a248	add	x23, x23, #0xdae ; literal pool for: " ["
000000000044a24c	adrp	x8, 320 ; 0x58a000
000000000044a250	ldr	d9, [x8, #0x3d0]
000000000044a254	add	x27, sp, #0x60
000000000044a258	adrp	x8, 337 ; 0x59b000
000000000044a25c	ldr	d10, [x8, #0x710]
000000000044a260	adrp	x24, 459 ; 0x615000
000000000044a264	add	x24, x24, #0x901 ; literal pool for: "]"
000000000044a268	ldr	d0, [x26, #0x28]
000000000044a26c	fdiv	d0, d0, d8
000000000044a270	fcmp	d0, d9
000000000044a274	b.lt	0x44a2d0
000000000044a278	fcmp	d0, d10
000000000044a27c	b.hi	0x44a2d0
000000000044a280	add	x0, sp, #0x60
000000000044a284	mov	x1, x23
000000000044a288	mov	w2, #0x2
000000000044a28c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000044a290	ldr	x8, [sp, #0x60]
000000000044a294	ldur	x9, [x8, #-0x18]
000000000044a298	add	x9, x27, x9
000000000044a29c	str	xzr, [x9, #0x10]
000000000044a2a0	ldur	x8, [x8, #-0x18]
000000000044a2a4	add	x8, x27, x8
000000000044a2a8	ldr	w9, [x8, #0x8]
000000000044a2ac	orr	w9, w9, #0x4
000000000044a2b0	str	w9, [x8, #0x8]
000000000044a2b4	ldr	d0, [x26, #0x20]
000000000044a2b8	add	x0, sp, #0x60
000000000044a2bc	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000044a2c0	add	x0, sp, #0x60
000000000044a2c4	mov	x1, x24
000000000044a2c8	mov	w2, #0x1
000000000044a2cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000044a2d0	ldr	x9, [x26, #0x8]
000000000044a2d4	cbz	x9, 0x44a2e8
000000000044a2d8	mov	x8, x9
000000000044a2dc	ldr	x9, [x9]
000000000044a2e0	cbnz	x9, 0x44a2d8
000000000044a2e4	b	0x44a2fc
000000000044a2e8	ldr	x8, [x26, #0x10]
000000000044a2ec	ldr	x9, [x8]
000000000044a2f0	cmp	x9, x26
000000000044a2f4	mov	x26, x8
000000000044a2f8	b.ne	0x44a2e8
000000000044a2fc	mov	x26, x8
000000000044a300	cmp	x8, x25
000000000044a304	b.ne	0x44a268
000000000044a308	add	x8, sp, #0x60
000000000044a30c	add	x23, x8, #0x8
000000000044a310	add	x8, sp, #0x48
000000000044a314	mov	x0, x23
000000000044a318	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000044a31c	adrp	x1, 337 ; 0x59b000
000000000044a320	add	x1, x1, #0x72c
000000000044a324	mov	x0, sp
000000000044a328	bl	__ZN7CDColorC1ERK8RGBColor
000000000044a32c	add	x8, sp, #0x10
000000000044a330	mov	x2, sp
000000000044a334	mov	x0, x22
000000000044a338	bl	__ZN16MassSpecFragment16GetStyledFormulaERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK7CDColor
000000000044a33c	sub	x0, x29, #0x88
000000000044a340	add	x1, sp, #0x10
000000000044a344	bl	__ZNSt3__16vectorI12StyledStringIcENS_9allocatorIS2_EEE9push_backB8ue170006ERKS2_
000000000044a348	add	x0, sp, #0x10
000000000044a34c	bl	__ZN12StyledStringIcED2Ev
000000000044a350	ldrsb	w8, [sp, #0x5f]
000000000044a354	tbz	w8, #0x1f, 0x44a360
000000000044a358	ldr	x0, [sp, #0x48]
000000000044a35c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044a360	adrp	x22, 560 ; 0x67a000
000000000044a364	ldr	x22, [x22, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000044a368	ldr	x8, [x22]
000000000044a36c	str	x8, [sp, #0x60]
000000000044a370	ldr	x9, [x22, #0x18]
000000000044a374	ldur	x8, [x8, #-0x18]
000000000044a378	add	x24, sp, #0x60
000000000044a37c	str	x9, [x24, x8]
000000000044a380	adrp	x8, 560 ; 0x67a000
000000000044a384	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000044a388	add	x8, x8, #0x10
000000000044a38c	str	x8, [sp, #0x68]
000000000044a390	ldrsb	w8, [sp, #0xbf]
000000000044a394	tbz	w8, #0x1f, 0x44a3a0
000000000044a398	ldr	x0, [sp, #0xa8]
000000000044a39c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044a3a0	mov	x0, x23
000000000044a3a4	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000044a3a8	add	x1, x22, #0x8
000000000044a3ac	add	x0, sp, #0x60
000000000044a3b0	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000044a3b4	add	x0, x24, #0x70
000000000044a3b8	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000044a3bc	ldr	x8, [x21]
000000000044a3c0	ldr	x22, [x8, #0x20]
000000000044a3c4	add	x8, sp, #0x60
000000000044a3c8	mov	x0, x21
000000000044a3cc	mov	w1, #0x0
000000000044a3d0	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
000000000044a3d4	mov	x0, x22
000000000044a3d8	bl	__ZNK8CDObject18GetInternToleranceEv
000000000044a3dc	fadd	d1, d0, d0
000000000044a3e0	ldp	d2, d0, [sp, #0x60]
000000000044a3e4	fsub	d3, d0, d1
000000000044a3e8	fsub	d0, d2, d1
000000000044a3ec	ldp	d4, d2, [sp, #0x70]
000000000044a3f0	fadd	d2, d1, d2
000000000044a3f4	fadd	d1, d1, d4
000000000044a3f8	ldrh	w8, [x20]
000000000044a3fc	cmp	w8, #0x3
000000000044a400	fcsel	d4, d0, d1, eq
000000000044a404	fadd	d3, d3, d2
000000000044a408	fmov	d2, #0.50000000
000000000044a40c	fmul	d3, d3, d2
000000000044a410	stp	d3, d4, [sp, #0x10]
000000000044a414	str	xzr, [sp, #0x20]
000000000044a418	adrp	x9, 331 ; 0x595000
000000000044a41c	ldr	d3, [x9, #0xe18]
000000000044a420	fcmp	d4, d3
000000000044a424	b.pl	0x44a434
000000000044a428	fadd	d0, d0, d1
000000000044a42c	fmul	d0, d0, d2
000000000044a430	str	d0, [sp, #0x18]
000000000044a434	ldp	x21, x9, [x29, #-0x88]
000000000044a438	cmp	x21, x9
000000000044a43c	b.eq	0x44a4cc
000000000044a440	add	x8, sp, #0x60
000000000044a444	add	x22, x8, #0x14
000000000044a448	add	x23, x19, #0x8
000000000044a44c	ldp	x24, x8, [x21, #0x20]
000000000044a450	cmp	x24, x8
000000000044a454	b.eq	0x44a4bc
000000000044a458	ldr	q0, [x24]
000000000044a45c	ldrb	w8, [x24, #0x10]
000000000044a460	strb	w8, [sp, #0x70]
000000000044a464	str	q0, [sp, #0x60]
000000000044a468	add	x1, x24, #0x14
000000000044a46c	mov	x0, x22
000000000044a470	bl	__ZN7CDColorC1ERKS_
000000000044a474	ldr	q0, [x23]
000000000044a478	str	q0, [x22]
000000000044a47c	add	x24, x24, #0x28
000000000044a480	ldr	x8, [x21, #0x28]
000000000044a484	ldrsh	x1, [sp, #0x60]
000000000044a488	cmp	x24, x8
000000000044a48c	b.eq	0x44a49c
000000000044a490	ldrsh	x8, [x24]
000000000044a494	sub	x2, x8, x1
000000000044a498	b	0x44a4a0
000000000044a49c	mov	x2, #0x0
000000000044a4a0	add	x3, sp, #0x60
000000000044a4a4	mov	x0, x21
000000000044a4a8	bl	__ZN12StyledStringIcE9set_styleEmmRK19CaptionStyleElement
000000000044a4ac	ldr	x8, [x21, #0x28]
000000000044a4b0	cmp	x24, x8
000000000044a4b4	b.ne	0x44a458
000000000044a4b8	ldur	x9, [x29, #-0x80]
000000000044a4bc	add	x21, x21, #0x38
000000000044a4c0	cmp	x21, x9
000000000044a4c4	b.ne	0x44a44c
000000000044a4c8	ldrh	w8, [x20]
000000000044a4cc	ldr	x9, [x19]
000000000044a4d0	ldr	x9, [x9, #0x90]
000000000044a4d4	sxth	w3, w8
000000000044a4d8	sub	x20, x29, #0x88
000000000044a4dc	sub	x1, x29, #0x88
000000000044a4e0	add	x2, sp, #0x10
000000000044a4e4	mov	x0, x19
000000000044a4e8	blr	x9
000000000044a4ec	add	x0, sp, #0x170
000000000044a4f0	bl	__ZN16MoleculeAnalyzerD2Ev
000000000044a4f4	adrp	x8, 565 ; 0x67f000
000000000044a4f8	add	x8, x8, #0x120
000000000044a4fc	add	x8, x8, #0x10
000000000044a500	str	x8, [sp, #0x330]
000000000044a504	add	x8, sp, #0x330
000000000044a508	add	x0, x8, #0x238
000000000044a50c	ldr	x1, [sp, #0x570]
000000000044a510	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044a514	add	x0, sp, #0x330
000000000044a518	bl	__ZN11CdSelectionD2Ev
000000000044a51c	str	x20, [sp, #0x330]
000000000044a520	add	x0, sp, #0x330
000000000044a524	bl	__ZNSt3__16vectorI12StyledStringIcENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000044a528	add	sp, sp, #0x5a0
; ... (truncated 50 instructions)
```

### `MassSpecFragment::Highlight(ObjectHighlighterBase const&, short)`

- **符号原名**：`__ZN16MassSpecFragment9HighlightERK21ObjectHighlighterBases`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：193 行

```asm
000000000044a964	sub	sp, sp, #0xe0
000000000044a968	stp	d9, d8, [sp, #0x70]
000000000044a96c	stp	x28, x27, [sp, #0x80]
000000000044a970	stp	x26, x25, [sp, #0x90]
000000000044a974	stp	x24, x23, [sp, #0xa0]
000000000044a978	stp	x22, x21, [sp, #0xb0]
000000000044a97c	stp	x20, x19, [sp, #0xc0]
000000000044a980	stp	x29, x30, [sp, #0xd0]
000000000044a984	add	x29, sp, #0xd0
000000000044a988	sturh	w2, [x29, #-0x62]
000000000044a98c	ldr	x8, [x0, #0x20]
000000000044a990	cbz	x8, 0x44ac08
000000000044a994	mov	x19, x1
000000000044a998	mov	x20, x0
000000000044a99c	add	x1, x0, #0x10
000000000044a9a0	add	x8, sp, #0x50
000000000044a9a4	stp	xzr, xzr, [sp, #0x58]
000000000044a9a8	add	x8, x8, #0x8
000000000044a9ac	str	x8, [sp, #0x50]
000000000044a9b0	add	x0, sp, #0x50
000000000044a9b4	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000044a9b8	adrp	x0, 484 ; 0x62e000
000000000044a9bc	add	x0, x0, #0x20b ; literal pool for: "fragmentationHighlightTypeFragment"
000000000044a9c0	bl	__Z11GetPrefBoolPKc
000000000044a9c4	cbz	w0, 0x44abec
000000000044a9c8	ldr	x23, [x20, #0x10]
000000000044a9cc	add	x28, x20, #0x18
000000000044a9d0	cmp	x23, x28
000000000044a9d4	b.eq	0x44ab10
000000000044a9d8	adrp	x21, 585 ; 0x693000
000000000044a9dc	add	x21, x21, #0x818
000000000044a9e0	adrp	x22, 587 ; 0x695000
000000000044a9e4	add	x22, x22, #0xa68
000000000044a9e8	adrp	x24, 590 ; 0x698000
000000000044a9ec	add	x24, x24, #0x948
000000000044a9f0	fmov	d8, #0.75000000
000000000044a9f4	ldr	x26, [x23, #0x20]
000000000044a9f8	cbz	x26, 0x44aad8
000000000044a9fc	mov	x0, x26
000000000044aa00	mov	x1, x21
000000000044aa04	mov	x2, x22
000000000044aa08	mov	x3, #0x0
000000000044aa0c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000044aa10	mov	x25, x0
000000000044aa14	mov	x0, x26
000000000044aa18	mov	x1, x21
000000000044aa1c	mov	x2, x24
000000000044aa20	mov	x3, #0x0
000000000044aa24	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000044aa28	cbz	x0, 0x44aaa0
000000000044aa2c	mov	x27, x0
000000000044aa30	add	x25, x0, #0x1f0
000000000044aa34	ldrb	w8, [x0, #0x208]
000000000044aa38	cbnz	w8, 0x44aa44
000000000044aa3c	mov	x0, x25
000000000044aa40	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000044aa44	add	x26, x27, #0x250
000000000044aa48	ldrb	w8, [x27, #0x268]
000000000044aa4c	cbnz	w8, 0x44aa58
000000000044aa50	mov	x0, x26
000000000044aa54	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000044aa58	adrp	x0, 459 ; 0x615000
000000000044aa5c	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
000000000044aa60	bl	__Z13GetPrefDoublePKc
000000000044aa64	fmul	d0, d0, d8
000000000044aa68	fcvtzs	w3, d0
000000000044aa6c	ldr	x8, [x19]
000000000044aa70	ldr	x9, [x8, #0x30]
000000000044aa74	add	x8, sp, #0x38
000000000044aa78	mov	x0, x19
000000000044aa7c	mov	x1, x25
000000000044aa80	mov	x2, x26
000000000044aa84	mov	w4, #0x1
000000000044aa88	blr	x9
000000000044aa8c	ldr	x0, [sp, #0x38]
000000000044aa90	cbz	x0, 0x44aad8
000000000044aa94	str	x0, [sp, #0x40]
000000000044aa98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044aa9c	b	0x44aad8
000000000044aaa0	cbz	x25, 0x44aad8
000000000044aaa4	mov	x0, x25
000000000044aaa8	bl	__ZNK6CDAtom9IsLabeledEv
000000000044aaac	ldr	x8, [sp, #0x60]
000000000044aab0	cmp	x8, #0x1
000000000044aab4	cset	w8, eq
000000000044aab8	orr	w8, w0, w8
000000000044aabc	cmp	w8, #0x1
000000000044aac0	b.ne	0x44aad8
000000000044aac4	ldr	x8, [x25]
000000000044aac8	ldr	x8, [x8, #0x3d8]
000000000044aacc	mov	x0, x25
000000000044aad0	mov	x1, x19
000000000044aad4	blr	x8
000000000044aad8	ldr	x9, [x23, #0x8]
000000000044aadc	cbz	x9, 0x44aaf0
000000000044aae0	mov	x8, x9
000000000044aae4	ldr	x9, [x9]
000000000044aae8	cbnz	x9, 0x44aae0
000000000044aaec	b	0x44ab04
000000000044aaf0	ldr	x8, [x23, #0x10]
000000000044aaf4	ldr	x9, [x8]
000000000044aaf8	cmp	x9, x23
000000000044aafc	mov	x23, x8
000000000044ab00	b.ne	0x44aaf0
000000000044ab04	mov	x23, x8
000000000044ab08	cmp	x8, x28
000000000044ab0c	b.ne	0x44a9f4
000000000044ab10	ldr	x25, [x20, #0x60]
000000000044ab14	add	x23, x20, #0x68
000000000044ab18	cmp	x25, x23
000000000044ab1c	b.eq	0x44abec
000000000044ab20	add	x21, x20, #0x78
000000000044ab24	mov	x24, #-0x5555555555555556
000000000044ab28	movk	x24, #0xaaab
000000000044ab2c	ldr	x8, [x25, #0x20]
000000000044ab30	add	x0, x8, #0x20
000000000044ab34	mov	x1, x21
000000000044ab38	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE10IntersectsERKS3_
000000000044ab3c	cbz	w0, 0x44abb4
000000000044ab40	ldr	x8, [x25, #0x20]
000000000044ab44	ldr	x8, [x8, #0x38]
000000000044ab48	stp	xzr, xzr, [sp, #0x20]
000000000044ab4c	str	xzr, [sp, #0x30]
000000000044ab50	ldp	x1, x2, [x8, #0x148]
000000000044ab54	sub	x8, x2, x1
000000000044ab58	asr	x8, x8, #3
000000000044ab5c	mul	x3, x8, x24
000000000044ab60	add	x0, sp, #0x20
000000000044ab64	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000044ab68	ldp	x22, x8, [sp, #0x20]
000000000044ab6c	cmp	x22, x8
000000000044ab70	b.eq	0x44aba4
000000000044ab74	ldr	x8, [x19]
000000000044ab78	ldr	x9, [x8, #0x28]
000000000044ab7c	mov	x8, sp
000000000044ab80	movi	d0, #0000000000000000
000000000044ab84	mov	x0, x19
000000000044ab88	mov	x1, x22
000000000044ab8c	blr	x9
000000000044ab90	add	x22, x22, #0x48
000000000044ab94	ldr	x8, [sp, #0x28]
000000000044ab98	cmp	x22, x8
000000000044ab9c	b.ne	0x44ab74
000000000044aba0	ldr	x22, [sp, #0x20]
000000000044aba4	cbz	x22, 0x44abb4
000000000044aba8	str	x22, [sp, #0x28]
000000000044abac	mov	x0, x22
000000000044abb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044abb4	ldr	x9, [x25, #0x8]
000000000044abb8	cbz	x9, 0x44abcc
000000000044abbc	mov	x8, x9
000000000044abc0	ldr	x9, [x9]
000000000044abc4	cbnz	x9, 0x44abbc
000000000044abc8	b	0x44abe0
000000000044abcc	ldr	x8, [x25, #0x10]
000000000044abd0	ldr	x9, [x8]
000000000044abd4	cmp	x9, x25
000000000044abd8	mov	x25, x8
000000000044abdc	b.ne	0x44abcc
000000000044abe0	mov	x25, x8
000000000044abe4	cmp	x8, x23
000000000044abe8	b.ne	0x44ab2c
000000000044abec	sub	x2, x29, #0x62
000000000044abf0	mov	x0, x20
000000000044abf4	mov	x1, x19
000000000044abf8	bl	__ZN16MassSpecFragment19SetHighlighterLabelERK21ObjectHighlighterBaseRs
000000000044abfc	ldr	x1, [sp, #0x58]
000000000044ac00	add	x0, sp, #0x50
000000000044ac04	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ac08	ldp	x29, x30, [sp, #0xd0]
000000000044ac0c	ldp	x20, x19, [sp, #0xc0]
000000000044ac10	ldp	x22, x21, [sp, #0xb0]
000000000044ac14	ldp	x24, x23, [sp, #0xa0]
000000000044ac18	ldp	x26, x25, [sp, #0x90]
000000000044ac1c	ldp	x28, x27, [sp, #0x80]
000000000044ac20	ldp	d9, d8, [sp, #0x70]
000000000044ac24	add	sp, sp, #0xe0
000000000044ac28	ret
000000000044ac2c	b	0x44ac38
000000000044ac30	b	0x44ac38
000000000044ac34	b	0x44ac38
000000000044ac38	mov	x19, x0
000000000044ac3c	b	0x44ac54
000000000044ac40	mov	x19, x0
000000000044ac44	ldr	x0, [sp, #0x20]
000000000044ac48	cbz	x0, 0x44ac54
000000000044ac4c	str	x0, [sp, #0x28]
000000000044ac50	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044ac54	ldr	x1, [sp, #0x58]
000000000044ac58	add	x0, sp, #0x50
000000000044ac5c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ac60	mov	x0, x19
000000000044ac64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::MassSpecFragment(Page*, CDSet<FragmentationLine, TransparentLess<FragmentationLine>>, CDObjectSet<CDObject>, CDObjectSet<CDBond>, FragmentationAnalyzer const*)`

- **符号原名**：`__ZN16MassSpecFragmentC2EP4Page5CDSetI17FragmentationLine15TransparentLessIS3_EE11CDObjectSetI8CDObjectES7_I6CDBondEPK21FragmentationAnalyzer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：165 行

```asm
0000000000450b44	sub	sp, sp, #0xa0
0000000000450b48	stp	x28, x27, [sp, #0x40]
0000000000450b4c	stp	x26, x25, [sp, #0x50]
0000000000450b50	stp	x24, x23, [sp, #0x60]
0000000000450b54	stp	x22, x21, [sp, #0x70]
0000000000450b58	stp	x20, x19, [sp, #0x80]
0000000000450b5c	stp	x29, x30, [sp, #0x90]
0000000000450b60	add	x29, sp, #0x90
0000000000450b64	mov	x23, x5
0000000000450b68	mov	x26, x4
0000000000450b6c	mov	x20, x3
0000000000450b70	mov	x27, x1
0000000000450b74	mov	x19, x0
0000000000450b78	mov	x8, x0
0000000000450b7c	str	xzr, [x8, #0x18]!
0000000000450b80	mov	x21, x0
0000000000450b84	str	x8, [x21, #0x10]!
0000000000450b88	adrp	x8, 600 ; 0x6a8000
0000000000450b8c	add	x8, x8, #0x5e8
0000000000450b90	stp	xzr, xzr, [x0, #0x20]
0000000000450b94	stp	x8, xzr, [x0]
0000000000450b98	mov	x8, x0
0000000000450b9c	str	xzr, [x8, #0x38]!
0000000000450ba0	mov	x24, x0
0000000000450ba4	str	x8, [x24, #0x30]!
0000000000450ba8	mov	x8, x0
0000000000450bac	str	xzr, [x8, #0x50]!
0000000000450bb0	str	xzr, [x0, #0x40]
0000000000450bb4	mov	x22, x0
0000000000450bb8	str	x8, [x22, #0x48]!
0000000000450bbc	add	x0, x0, #0x60
0000000000450bc0	str	xzr, [x19, #0x58]
0000000000450bc4	mov	x1, x2
0000000000450bc8	stp	x24, x21, [sp, #0x10]
0000000000450bcc	bl	__ZNSt3__13setIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000450bd0	str	x0, [sp, #0x8]
0000000000450bd4	add	x0, x19, #0x78
0000000000450bd8	str	x0, [sp]
0000000000450bdc	mov	x1, x26
0000000000450be0	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000450be4	adrp	x8, 566 ; 0x686000
0000000000450be8	add	x8, x8, #0x198
0000000000450bec	add	x8, x8, #0x10
0000000000450bf0	mov	x26, x19
0000000000450bf4	str	x8, [x26, #0xb8]!
0000000000450bf8	sturh	wzr, [x26, #-0x28]
0000000000450bfc	sturb	wzr, [x26, #-0x26]
0000000000450c00	stp	x27, x23, [x26, #-0x20]
0000000000450c04	stur	xzr, [x26, #-0x8]
0000000000450c08	movi.2d	v0, #0000000000000000
0000000000450c0c	stur	q0, [x26, #0x8]
0000000000450c10	stur	q0, [x26, #0x18]
0000000000450c14	stur	q0, [x26, #0x28]
0000000000450c18	mov	x8, x26
0000000000450c1c	str	xzr, [x8, #0x40]!
0000000000450c20	mov	x27, x26
0000000000450c24	str	x8, [x27, #0x38]!
0000000000450c28	str	xzr, [x26, #0x48]
0000000000450c2c	add	x8, sp, #0x20
0000000000450c30	add	x8, x8, #0x8
0000000000450c34	stp	xzr, xzr, [sp, #0x28]
0000000000450c38	str	x8, [sp, #0x20]
0000000000450c3c	mov	x25, x20
0000000000450c40	ldr	x21, [x25], #0x8
0000000000450c44	cmp	x21, x25
0000000000450c48	b.eq	0x450cd0
0000000000450c4c	adrp	x28, 579 ; 0x693000
0000000000450c50	add	x28, x28, #0x818
0000000000450c54	adrp	x23, 592 ; 0x6a0000
0000000000450c58	add	x23, x23, #0x230
0000000000450c5c	ldr	x24, [x21, #0x20]
0000000000450c60	cbz	x24, 0x450c98
0000000000450c64	mov	x0, x24
0000000000450c68	mov	x1, x28
0000000000450c6c	mov	x2, x23
0000000000450c70	mov	x3, #0x0
0000000000450c74	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000450c78	cbz	x0, 0x450c98
0000000000450c7c	ldrb	w8, [x0, #0x12e]
0000000000450c80	cbz	w8, 0x450c98
0000000000450c84	str	x24, [sp, #0x38]
0000000000450c88	add	x0, sp, #0x20
0000000000450c8c	add	x1, sp, #0x38
0000000000450c90	add	x2, sp, #0x38
0000000000450c94	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000450c98	ldr	x9, [x21, #0x8]
0000000000450c9c	cbz	x9, 0x450cb0
0000000000450ca0	mov	x8, x9
0000000000450ca4	ldr	x9, [x9]
0000000000450ca8	cbnz	x9, 0x450ca0
0000000000450cac	b	0x450cc4
0000000000450cb0	ldr	x8, [x21, #0x10]
0000000000450cb4	ldr	x9, [x8]
0000000000450cb8	cmp	x9, x21
0000000000450cbc	mov	x21, x8
0000000000450cc0	b.ne	0x450cb0
0000000000450cc4	mov	x21, x8
0000000000450cc8	cmp	x8, x25
0000000000450ccc	b.ne	0x450c5c
0000000000450cd0	add	x1, sp, #0x20
0000000000450cd4	mov	x0, x20
0000000000450cd8	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
0000000000450cdc	ldr	x8, [x19, #0xa0]
0000000000450ce0	ldr	x1, [x8, #0x78]
0000000000450ce4	ldr	x8, [x19]
0000000000450ce8	ldr	x8, [x8, #0x20]
0000000000450cec	mov	x0, x19
0000000000450cf0	blr	x8
0000000000450cf4	ldr	x8, [x19]
0000000000450cf8	ldr	x8, [x8, #0x70]
0000000000450cfc	mov	x0, x19
0000000000450d00	mov	x1, x20
0000000000450d04	blr	x8
0000000000450d08	ldr	x8, [x19, #0xa0]
0000000000450d0c	ldrsw	x9, [x8, #0x90]
0000000000450d10	add	w10, w9, #0x1
0000000000450d14	str	w10, [x8, #0x90]
0000000000450d18	str	x9, [x19, #0xa8]
0000000000450d1c	ldr	x1, [sp, #0x28]
0000000000450d20	add	x0, sp, #0x20
0000000000450d24	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450d28	mov	x0, x19
0000000000450d2c	ldp	x29, x30, [sp, #0x90]
0000000000450d30	ldp	x20, x19, [sp, #0x80]
0000000000450d34	ldp	x22, x21, [sp, #0x70]
0000000000450d38	ldp	x24, x23, [sp, #0x60]
0000000000450d3c	ldp	x26, x25, [sp, #0x50]
0000000000450d40	ldp	x28, x27, [sp, #0x40]
0000000000450d44	add	sp, sp, #0xa0
0000000000450d48	ret
0000000000450d4c	mov	x25, x0
0000000000450d50	b	0x450d90
0000000000450d54	mov	x25, x0
0000000000450d58	b	0x450d9c
0000000000450d5c	b	0x450d60
0000000000450d60	mov	x25, x0
0000000000450d64	ldr	x1, [sp, #0x28]
0000000000450d68	add	x0, sp, #0x20
0000000000450d6c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450d70	ldr	x1, [x19, #0xf8]
0000000000450d74	mov	x0, x27
0000000000450d78	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450d7c	mov	x0, x26
0000000000450d80	bl	__ZN12StyledStringIcED2Ev
0000000000450d84	ldr	x1, [x19, #0x80]
0000000000450d88	ldr	x0, [sp]
0000000000450d8c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450d90	ldr	x1, [x19, #0x68]
0000000000450d94	ldr	x0, [sp, #0x8]
0000000000450d98	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450d9c	ldr	x1, [x19, #0x50]
0000000000450da0	mov	x0, x22
0000000000450da4	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450da8	ldr	x1, [x19, #0x38]
0000000000450dac	ldr	x0, [sp, #0x10]
0000000000450db0	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450db4	adrp	x8, 580 ; 0x694000
0000000000450db8	add	x8, x8, #0x538
0000000000450dbc	add	x8, x8, #0x10
0000000000450dc0	str	x8, [x19]
0000000000450dc4	ldr	x1, [x19, #0x18]
0000000000450dc8	ldr	x0, [sp, #0x18]
0000000000450dcc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450dd0	mov	x0, x25
0000000000450dd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::GetStyledFormula(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, CDColor const&)`

- **符号原名**：`__ZN16MassSpecFragment16GetStyledFormulaERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：134 行

```asm
0000000000449e80	sub	sp, sp, #0xd0
0000000000449e84	stp	x22, x21, [sp, #0xa0]
0000000000449e88	stp	x20, x19, [sp, #0xb0]
0000000000449e8c	stp	x29, x30, [sp, #0xc0]
0000000000449e90	add	x29, sp, #0xc0
0000000000449e94	mov	x20, x2
0000000000449e98	mov	x21, x0
0000000000449e9c	mov	x19, x8
0000000000449ea0	stur	wzr, [x29, #-0x48]
0000000000449ea4	stur	xzr, [x29, #-0x40]
0000000000449ea8	sturb	wzr, [x29, #-0x38]
0000000000449eac	sub	x8, x29, #0x48
0000000000449eb0	add	x0, x8, #0x14
0000000000449eb4	mov	w1, #0x3
0000000000449eb8	bl	__ZN7CDColorC1E11ColorMethod
0000000000449ebc	sturh	wzr, [x29, #-0x48]
0000000000449ec0	ldr	x0, [x21, #0x98]
0000000000449ec4	mov	w1, #0x81b
0000000000449ec8	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000449ecc	bl	__ZNK9CDVariant5AsIntEv
0000000000449ed0	sturh	w0, [x29, #-0x46]
0000000000449ed4	ldr	x0, [x21, #0x98]
0000000000449ed8	mov	w1, #0x81f
0000000000449edc	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000449ee0	bl	__ZNK9CDVariant5AsIntEv
0000000000449ee4	sturb	w0, [x29, #-0x38]
0000000000449ee8	ldr	x0, [x21, #0x98]
0000000000449eec	mov	w1, #0x81d
0000000000449ef0	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000449ef4	bl	__ZNK9CDVariant8AsDoubleEv
0000000000449ef8	adrp	x8, 321 ; 0x58a000
0000000000449efc	ldr	d1, [x8, #0xd90]
0000000000449f00	fmul	d0, d0, d1
0000000000449f04	stur	d0, [x29, #-0x40]
0000000000449f08	ldurb	w8, [x29, #-0x38]
0000000000449f0c	and	w8, w8, #0xffffff9f
0000000000449f10	sturb	w8, [x29, #-0x38]
0000000000449f14	sub	x0, x29, #0x58
0000000000449f18	mov	x1, x20
0000000000449f1c	bl	__ZN7CDColorC1ERKS_
0000000000449f20	ldur	q0, [x29, #-0x58]
0000000000449f24	stur	q0, [x29, #-0x34]
0000000000449f28	adrp	x1, 459 ; 0x614000
0000000000449f2c	add	x1, x1, #0xcff ; literal pool for: ""
0000000000449f30	add	x0, sp, #0x20
0000000000449f34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000449f38	add	x0, sp, #0x38
0000000000449f3c	add	x1, sp, #0x20
0000000000449f40	sub	x2, x29, #0x48
0000000000449f44	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
0000000000449f48	ldrsb	w8, [sp, #0x37]
0000000000449f4c	tbz	w8, #0x1f, 0x449f58
0000000000449f50	ldr	x0, [sp, #0x20]
0000000000449f54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000449f58	add	x0, sp, #0x38
0000000000449f5c	bl	__ZN17StyledCaptionText21ProcessHTMLTextStringEv
0000000000449f60	add	x8, sp, #0x20
0000000000449f64	add	x0, sp, #0x38
0000000000449f68	bl	__ZNK17StyledCaptionText7GetTextEv
0000000000449f6c	add	x8, sp, #0x8
0000000000449f70	add	x0, sp, #0x38
0000000000449f74	bl	__ZNK17StyledCaptionText16GetCaptionStylesEv
0000000000449f78	add	x1, sp, #0x20
0000000000449f7c	add	x2, sp, #0x8
0000000000449f80	mov	x0, x19
0000000000449f84	bl	__ZN12StyledStringIcEC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS1_6vectorI19CaptionStyleElementNS5_ISB_EEEE
0000000000449f88	ldr	x0, [sp, #0x8]
0000000000449f8c	cbz	x0, 0x449f98
0000000000449f90	str	x0, [sp, #0x10]
0000000000449f94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000449f98	ldrsb	w8, [sp, #0x37]
0000000000449f9c	tbz	w8, #0x1f, 0x449fa8
0000000000449fa0	ldr	x0, [sp, #0x20]
0000000000449fa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000449fa8	mov	x21, #0x0
0000000000449fac	add	x20, x19, #0x8
0000000000449fb0	mov	x0, x20
0000000000449fb4	mov	w1, #0x24
0000000000449fb8	mov	x2, x21
0000000000449fbc	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
0000000000449fc0	cmn	x0, #0x1
0000000000449fc4	b.eq	0x449ff4
0000000000449fc8	mov	x21, x0
0000000000449fcc	mov	x0, x19
0000000000449fd0	mov	x1, x21
0000000000449fd4	mov	w2, #0x1
0000000000449fd8	bl	__ZN12StyledStringIcE5eraseEmm
0000000000449fdc	mov	x0, x19
0000000000449fe0	mov	x1, x21
0000000000449fe4	mov	w2, #0x1
0000000000449fe8	mov	w3, #0x17
0000000000449fec	bl	__ZN12StyledStringIcE8set_fontEmms
0000000000449ff0	b	0x449fb0
0000000000449ff4	ldr	x0, [sp, #0x50]
0000000000449ff8	cbz	x0, 0x44a004
0000000000449ffc	str	x0, [sp, #0x58]
000000000044a000	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044a004	ldrsb	w8, [sp, #0x4f]
000000000044a008	tbz	w8, #0x1f, 0x44a014
000000000044a00c	ldr	x0, [sp, #0x38]
000000000044a010	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044a014	ldp	x29, x30, [sp, #0xc0]
000000000044a018	ldp	x20, x19, [sp, #0xb0]
000000000044a01c	ldp	x22, x21, [sp, #0xa0]
000000000044a020	add	sp, sp, #0xd0
000000000044a024	ret
000000000044a028	mov	x20, x0
000000000044a02c	ldr	x0, [sp, #0x8]
000000000044a030	cbz	x0, 0x44a044
000000000044a034	str	x0, [sp, #0x10]
000000000044a038	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044a03c	b	0x44a044
000000000044a040	mov	x20, x0
000000000044a044	ldrsb	w8, [sp, #0x37]
000000000044a048	tbz	w8, #0x1f, 0x44a088
000000000044a04c	ldr	x0, [sp, #0x20]
000000000044a050	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044a054	b	0x44a088
000000000044a058	b	0x44a05c
000000000044a05c	mov	x20, x0
000000000044a060	b	0x44a088
000000000044a064	mov	x20, x0
000000000044a068	ldrsb	w8, [sp, #0x37]
000000000044a06c	tbz	w8, #0x1f, 0x44a090
000000000044a070	ldr	x0, [sp, #0x20]
000000000044a074	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044a078	b	0x44a090
000000000044a07c	mov	x20, x0
000000000044a080	mov	x0, x19
000000000044a084	bl	__ZN12StyledStringIcED2Ev
000000000044a088	add	x0, sp, #0x38
000000000044a08c	bl	__ZN17StyledCaptionTextD1Ev
000000000044a090	mov	x0, x20
000000000044a094	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::CreateMergedFragment(MassSpecFragment*)`

- **符号原名**：`__ZN16MassSpecFragment20CreateMergedFragmentEPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：125 行

```asm
000000000044bcb8	sub	sp, sp, #0xc0
000000000044bcbc	stp	x22, x21, [sp, #0x90]
000000000044bcc0	stp	x20, x19, [sp, #0xa0]
000000000044bcc4	stp	x29, x30, [sp, #0xb0]
000000000044bcc8	add	x29, sp, #0xb0
000000000044bccc	mov	x21, x1
000000000044bcd0	mov	x20, x0
000000000044bcd4	add	x1, x0, #0x60
000000000044bcd8	sub	x0, x29, #0x38
000000000044bcdc	bl	__ZNSt3__13setIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044bce0	add	x1, x20, #0x10
000000000044bce4	sub	x0, x29, #0x50
000000000044bce8	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044bcec	add	x1, x20, #0x78
000000000044bcf0	add	x0, sp, #0x48
000000000044bcf4	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044bcf8	add	x1, x21, #0x60
000000000044bcfc	sub	x0, x29, #0x38
000000000044bd00	bl	__ZN5CDSetI17FragmentationLine15TransparentLessIS0_EE5UnionERKS3_
000000000044bd04	add	x1, x21, #0x10
000000000044bd08	sub	x0, x29, #0x50
000000000044bd0c	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000044bd10	add	x1, x21, #0x78
000000000044bd14	add	x0, sp, #0x48
000000000044bd18	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE3XOrERKS3_
000000000044bd1c	mov	w0, #0x108
000000000044bd20	bl	0x5759bc ; symbol stub for: __Znwm
000000000044bd24	mov	x19, x0
000000000044bd28	ldr	x22, [x21, #0x98]
000000000044bd2c	add	x0, sp, #0x30
000000000044bd30	sub	x1, x29, #0x38
000000000044bd34	bl	__ZNSt3__13setIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044bd38	add	x0, sp, #0x18
000000000044bd3c	sub	x1, x29, #0x50
000000000044bd40	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044bd44	mov	x0, sp
000000000044bd48	add	x1, sp, #0x48
000000000044bd4c	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044bd50	ldr	x5, [x21, #0xa0]
000000000044bd54	add	x2, sp, #0x30
000000000044bd58	add	x3, sp, #0x18
000000000044bd5c	mov	x4, sp
000000000044bd60	mov	x0, x19
000000000044bd64	mov	x1, x22
000000000044bd68	bl	__ZN16MassSpecFragmentC2EP4Page5CDSetI17FragmentationLine15TransparentLessIS3_EE11CDObjectSetI8CDObjectES7_I6CDBondEPK21FragmentationAnalyzer
000000000044bd6c	ldr	x1, [sp, #0x8]
000000000044bd70	mov	x0, sp
000000000044bd74	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bd78	ldr	x1, [sp, #0x20]
000000000044bd7c	add	x0, sp, #0x18
000000000044bd80	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bd84	ldr	x1, [sp, #0x38]
000000000044bd88	add	x0, sp, #0x30
000000000044bd8c	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bd90	add	x22, x19, #0x30
000000000044bd94	add	x1, x20, #0x30
000000000044bd98	mov	x0, x22
000000000044bd9c	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE5UnionERKS3_
000000000044bda0	add	x1, x21, #0x30
000000000044bda4	mov	x0, x22
000000000044bda8	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE5UnionERKS3_
000000000044bdac	add	x22, x19, #0x48
000000000044bdb0	add	x1, x20, #0x48
000000000044bdb4	mov	x0, x22
000000000044bdb8	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE5UnionERKS3_
000000000044bdbc	add	x1, x21, #0x48
000000000044bdc0	mov	x0, x22
000000000044bdc4	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE3XOrERKS3_
000000000044bdc8	mov	x0, x22
000000000044bdcc	mov	x1, x21
000000000044bdd0	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE6removeEPS0_
000000000044bdd4	mov	x0, x22
000000000044bdd8	mov	x1, x20
000000000044bddc	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE6removeEPS0_
000000000044bde0	ldr	x1, [sp, #0x50]
000000000044bde4	add	x0, sp, #0x48
000000000044bde8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bdec	ldur	x1, [x29, #-0x48]
000000000044bdf0	sub	x0, x29, #0x50
000000000044bdf4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bdf8	ldur	x1, [x29, #-0x30]
000000000044bdfc	sub	x0, x29, #0x38
000000000044be00	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044be04	mov	x0, x19
000000000044be08	ldp	x29, x30, [sp, #0xb0]
000000000044be0c	ldp	x20, x19, [sp, #0xa0]
000000000044be10	ldp	x22, x21, [sp, #0x90]
000000000044be14	add	sp, sp, #0xc0
000000000044be18	ret
000000000044be1c	mov	x20, x0
000000000044be20	ldr	x1, [sp, #0x8]
000000000044be24	mov	x0, sp
000000000044be28	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044be2c	b	0x44be34
000000000044be30	mov	x20, x0
000000000044be34	ldr	x1, [sp, #0x20]
000000000044be38	add	x0, sp, #0x18
000000000044be3c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044be40	b	0x44be48
000000000044be44	mov	x20, x0
000000000044be48	ldr	x1, [sp, #0x38]
000000000044be4c	add	x0, sp, #0x30
000000000044be50	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044be54	b	0x44be5c
000000000044be58	mov	x20, x0
000000000044be5c	mov	x0, x19
000000000044be60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044be64	b	0x44be80
000000000044be68	mov	x20, x0
000000000044be6c	b	0x44be8c
000000000044be70	mov	x20, x0
000000000044be74	b	0x44be98
000000000044be78	b	0x44be7c
000000000044be7c	mov	x20, x0
000000000044be80	ldr	x1, [sp, #0x50]
000000000044be84	add	x0, sp, #0x48
000000000044be88	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044be8c	ldur	x1, [x29, #-0x48]
000000000044be90	sub	x0, x29, #0x50
000000000044be94	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044be98	ldur	x1, [x29, #-0x30]
000000000044be9c	sub	x0, x29, #0x38
000000000044bea0	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bea4	mov	x0, x20
000000000044bea8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::CreatePropertyLabel(bool, bool, CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN16MassSpecFragment19CreatePropertyLabelEbbRK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：118 行

```asm
000000000044af90	sub	sp, sp, #0x70
000000000044af94	stp	x24, x23, [sp, #0x30]
000000000044af98	stp	x22, x21, [sp, #0x40]
000000000044af9c	stp	x20, x19, [sp, #0x50]
000000000044afa0	stp	x29, x30, [sp, #0x60]
000000000044afa4	add	x29, sp, #0x60
000000000044afa8	mov	x19, x3
000000000044afac	mov	x22, x2
000000000044afb0	mov	x21, x1
000000000044afb4	mov	x20, x0
000000000044afb8	add	x8, sp, #0x18
000000000044afbc	stp	xzr, xzr, [sp, #0x20]
000000000044afc0	add	x8, x8, #0x8
000000000044afc4	str	x8, [sp, #0x18]
000000000044afc8	cbz	w2, 0x44afe4
000000000044afcc	mov	w8, #0x2
000000000044afd0	str	w8, [sp]
000000000044afd4	add	x0, sp, #0x18
000000000044afd8	mov	x1, sp
000000000044afdc	mov	x2, sp
000000000044afe0	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000044afe4	cbz	w21, 0x44b000
000000000044afe8	mov	w8, #0x3
000000000044afec	str	w8, [sp]
000000000044aff0	add	x0, sp, #0x18
000000000044aff4	mov	x1, sp
000000000044aff8	mov	x2, sp
000000000044affc	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000044b000	ldr	x23, [x20, #0x28]
000000000044b004	cbz	x23, 0x44b010
000000000044b008	cbnz	w22, 0x44b038
000000000044b00c	b	0x44b060
000000000044b010	mov	w0, #0x148
000000000044b014	bl	0x5759bc ; symbol stub for: __Znwm
000000000044b018	mov	x23, x0
000000000044b01c	ldr	x2, [x20, #0x98]
000000000044b020	add	x1, sp, #0x18
000000000044b024	mov	x3, #0x0
000000000044b028	mov	w4, #-0x1
000000000044b02c	bl	__ZN18CDChemicalPropertyC1ERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEEP4PagePK12StyledStringIcEi
000000000044b030	str	x23, [x20, #0x28]
000000000044b034	cbz	w22, 0x44b060
000000000044b038	adrp	x1, 457 ; 0x614000
000000000044b03c	add	x1, x1, #0xcff ; literal pool for: ""
000000000044b040	mov	x0, sp
000000000044b044	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000044b048	mov	x2, sp
000000000044b04c	mov	x0, x23
000000000044b050	mov	w1, #0x2
000000000044b054	bl	__ZN18CDChemicalProperty27SetPropertyValueNameForTypeE23CDXChemicalPropertyTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000044b058	ldrsb	w8, [sp, #0x17]
000000000044b05c	tbnz	w8, #0x1f, 0x44b09c
000000000044b060	cbz	w21, 0x44b0a8
000000000044b064	ldr	x21, [x20, #0x28]
000000000044b068	adrp	x1, 457 ; 0x614000
000000000044b06c	add	x1, x1, #0xcff ; literal pool for: ""
000000000044b070	mov	x0, sp
000000000044b074	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000044b078	mov	x2, sp
000000000044b07c	mov	x0, x21
000000000044b080	mov	w1, #0x3
000000000044b084	bl	__ZN18CDChemicalProperty27SetPropertyValueNameForTypeE23CDXChemicalPropertyTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000044b088	ldrsb	w8, [sp, #0x17]
000000000044b08c	tbz	w8, #0x1f, 0x44b0a8
000000000044b090	ldr	x0, [sp]
000000000044b094	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044b098	b	0x44b0a8
000000000044b09c	ldr	x0, [sp]
000000000044b0a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044b0a4	cbnz	w21, 0x44b064
000000000044b0a8	ldr	x21, [x20, #0x28]
000000000044b0ac	adrp	x1, 488 ; 0x633000
000000000044b0b0	add	x1, x1, #0xd57 ; literal pool for: "MassFragment"
000000000044b0b4	mov	x0, sp
000000000044b0b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000044b0bc	add	x0, x21, #0xe8
000000000044b0c0	mov	x1, sp
000000000044b0c4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000044b0c8	ldrsb	w8, [sp, #0x17]
000000000044b0cc	tbz	w8, #0x1f, 0x44b0d8
000000000044b0d0	ldr	x0, [sp]
000000000044b0d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044b0d8	ldr	x0, [x20, #0x28]
000000000044b0dc	ldr	x8, [x0]
000000000044b0e0	ldr	x8, [x8, #0x70]
000000000044b0e4	mov	x1, x19
000000000044b0e8	blr	x8
000000000044b0ec	ldr	x1, [sp, #0x20]
000000000044b0f0	add	x0, sp, #0x18
000000000044b0f4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000044b0f8	ldp	x29, x30, [sp, #0x60]
000000000044b0fc	ldp	x20, x19, [sp, #0x50]
000000000044b100	ldp	x22, x21, [sp, #0x40]
000000000044b104	ldp	x24, x23, [sp, #0x30]
000000000044b108	add	sp, sp, #0x70
000000000044b10c	ret
000000000044b110	mov	x19, x0
000000000044b114	mov	x0, x23
000000000044b118	b	0x44b144
000000000044b11c	b	0x44b134
000000000044b120	b	0x44b150
000000000044b124	b	0x44b134
000000000044b128	b	0x44b150
000000000044b12c	b	0x44b150
000000000044b130	b	0x44b150
000000000044b134	mov	x19, x0
000000000044b138	ldrsb	w8, [sp, #0x17]
000000000044b13c	tbz	w8, #0x1f, 0x44b154
000000000044b140	ldr	x0, [sp]
000000000044b144	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044b148	b	0x44b154
000000000044b14c	b	0x44b150
000000000044b150	mov	x19, x0
000000000044b154	ldr	x1, [sp, #0x20]
000000000044b158	add	x0, sp, #0x18
000000000044b15c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000044b160	mov	x0, x19
000000000044b164	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::SetSelected(bool)`

- **符号原名**：`__ZN16MassSpecFragment11SetSelectedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
000000000044ade4	sub	sp, sp, #0xb0
000000000044ade8	stp	x26, x25, [sp, #0x60]
000000000044adec	stp	x24, x23, [sp, #0x70]
000000000044adf0	stp	x22, x21, [sp, #0x80]
000000000044adf4	stp	x20, x19, [sp, #0x90]
000000000044adf8	stp	x29, x30, [sp, #0xa0]
000000000044adfc	add	x29, sp, #0xa0
000000000044ae00	ldrb	w8, [x0, #0x91]
000000000044ae04	cmp	w8, w1
000000000044ae08	b.eq	0x44af60
000000000044ae0c	mov	x20, x1
000000000044ae10	mov	x19, x0
000000000044ae14	strb	w1, [x0, #0x91]
000000000044ae18	ldr	x25, [x0, #0x10]
000000000044ae1c	add	x24, x0, #0x18
000000000044ae20	cmp	x25, x24
000000000044ae24	b.eq	0x44aec0
000000000044ae28	adrp	x21, 585 ; 0x693000
000000000044ae2c	add	x21, x21, #0x818
000000000044ae30	adrp	x22, 587 ; 0x695000
000000000044ae34	add	x22, x22, #0xa68
000000000044ae38	ldr	x0, [x25, #0x20]
000000000044ae3c	mov	x1, x20
000000000044ae40	bl	__ZN8CDObject14SetHighlightedEb
000000000044ae44	ldr	x0, [x25, #0x20]
000000000044ae48	cbz	x0, 0x44ae78
000000000044ae4c	mov	x1, x21
000000000044ae50	mov	x2, x22
000000000044ae54	mov	x3, #0x0
000000000044ae58	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000044ae5c	cbz	x0, 0x44ae78
000000000044ae60	mov	x23, x0
000000000044ae64	bl	__ZNK6CDAtom9IsLabeledEv
000000000044ae68	cbz	w0, 0x44ae78
000000000044ae6c	ldr	x0, [x23, #0xf8]
000000000044ae70	mov	x1, x20
000000000044ae74	bl	__ZN8CDObject14SetHighlightedEb
000000000044ae78	ldr	x0, [x25, #0x20]
000000000044ae7c	ldr	x8, [x0]
000000000044ae80	ldr	x8, [x8, #0x1c0]
000000000044ae84	blr	x8
000000000044ae88	ldr	x9, [x25, #0x8]
000000000044ae8c	cbz	x9, 0x44aea0
000000000044ae90	mov	x8, x9
000000000044ae94	ldr	x9, [x9]
000000000044ae98	cbnz	x9, 0x44ae90
000000000044ae9c	b	0x44aeb4
000000000044aea0	ldr	x8, [x25, #0x10]
000000000044aea4	ldr	x9, [x8]
000000000044aea8	cmp	x9, x25
000000000044aeac	mov	x25, x8
000000000044aeb0	b.ne	0x44aea0
000000000044aeb4	mov	x25, x8
000000000044aeb8	cmp	x8, x24
000000000044aebc	b.ne	0x44ae38
000000000044aec0	ldr	x21, [x19, #0x78]
000000000044aec4	add	x20, x19, #0x80
000000000044aec8	cmp	x21, x20
000000000044aecc	b.eq	0x44af24
000000000044aed0	ldr	x0, [x21, #0x20]
000000000044aed4	mov	w1, #0x0
000000000044aed8	bl	__ZN8CDObject14SetHighlightedEb
000000000044aedc	ldr	x0, [x21, #0x20]
000000000044aee0	ldr	x8, [x0]
000000000044aee4	ldr	x8, [x8, #0x1c0]
000000000044aee8	blr	x8
000000000044aeec	ldr	x9, [x21, #0x8]
000000000044aef0	cbz	x9, 0x44af04
000000000044aef4	mov	x8, x9
000000000044aef8	ldr	x9, [x9]
000000000044aefc	cbnz	x9, 0x44aef4
000000000044af00	b	0x44af18
000000000044af04	ldr	x8, [x21, #0x10]
000000000044af08	ldr	x9, [x8]
000000000044af0c	cmp	x9, x21
000000000044af10	mov	x21, x8
000000000044af14	b.ne	0x44af04
000000000044af18	mov	x21, x8
000000000044af1c	cmp	x8, x20
000000000044af20	b.ne	0x44aed0
000000000044af24	ldr	x0, [x19, #0x98]
000000000044af28	bl	__ZNK4Page7GetPortEv
000000000044af2c	mov	x2, x0
000000000044af30	ldr	x1, [x19, #0x98]
000000000044af34	mov	x0, sp
000000000044af38	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
000000000044af3c	adrp	x8, 607 ; 0x6a9000
000000000044af40	add	x8, x8, #0xd08
000000000044af44	add	x8, x8, #0x10
000000000044af48	str	x8, [sp]
000000000044af4c	mov	x1, sp
000000000044af50	mov	x0, x19
000000000044af54	bl	__ZN16MassSpecFragment11UnHighlightERK21ObjectHighlighterBase
000000000044af58	mov	x0, sp
000000000044af5c	bl	__ZN17ObjectHighlighterD2Ev
000000000044af60	ldp	x29, x30, [sp, #0xa0]
000000000044af64	ldp	x20, x19, [sp, #0x90]
000000000044af68	ldp	x22, x21, [sp, #0x80]
000000000044af6c	ldp	x24, x23, [sp, #0x70]
000000000044af70	ldp	x26, x25, [sp, #0x60]
000000000044af74	add	sp, sp, #0xb0
000000000044af78	ret
000000000044af7c	mov	x19, x0
000000000044af80	mov	x0, sp
000000000044af84	bl	__ZN17ObjectHighlighterD2Ev
000000000044af88	mov	x0, x19
000000000044af8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::FindAdjacentFragments(CDObjectSet<CDBond>)`

- **符号原名**：`__ZN16MassSpecFragment21FindAdjacentFragmentsE11CDObjectSetI6CDBondE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
000000000044c0f0	sub	sp, sp, #0x80
000000000044c0f4	stp	x24, x23, [sp, #0x40]
000000000044c0f8	stp	x22, x21, [sp, #0x50]
000000000044c0fc	stp	x20, x19, [sp, #0x60]
000000000044c100	stp	x29, x30, [sp, #0x70]
000000000044c104	add	x29, sp, #0x70
000000000044c108	mov	x20, x1
000000000044c10c	mov	x22, x0
000000000044c110	mov	x19, x8
000000000044c114	str	xzr, [x8, #0x10]
000000000044c118	str	xzr, [x8, #0x8]!
000000000044c11c	str	x8, [x19]
000000000044c120	add	x1, x0, #0x78
000000000044c124	add	x0, sp, #0x20
000000000044c128	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c12c	add	x0, sp, #0x20
000000000044c130	mov	x1, x20
000000000044c134	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE10IntersectsERKS3_
000000000044c138	ldr	x24, [x22, #0x48]
000000000044c13c	add	x23, x22, #0x50
000000000044c140	cmp	x24, x23
000000000044c144	b.eq	0x44c1ec
000000000044c148	mov	x21, x0
000000000044c14c	ldr	x8, [x24, #0x20]
000000000044c150	add	x1, x8, #0x78
000000000044c154	add	x0, sp, #0x8
000000000044c158	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c15c	cbz	w21, 0x44c174
000000000044c160	add	x0, sp, #0x8
000000000044c164	mov	x1, x20
000000000044c168	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE10IntersectsERKS3_
000000000044c16c	mov	x22, x0
000000000044c170	b	0x44c178
000000000044c174	mov	w22, #0x0
000000000044c178	add	x0, sp, #0x8
000000000044c17c	add	x1, sp, #0x20
000000000044c180	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE10IntersectsERKS3_
000000000044c184	eor	w8, w0, #0x1
000000000044c188	orr	w8, w8, w22
000000000044c18c	tbnz	w8, #0x0, 0x44c1a8
000000000044c190	ldr	x8, [x24, #0x20]
000000000044c194	str	x8, [sp, #0x38]
000000000044c198	add	x1, sp, #0x38
000000000044c19c	add	x2, sp, #0x38
000000000044c1a0	mov	x0, x19
000000000044c1a4	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044c1a8	ldr	x1, [sp, #0x10]
000000000044c1ac	add	x0, sp, #0x8
000000000044c1b0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c1b4	ldr	x9, [x24, #0x8]
000000000044c1b8	cbz	x9, 0x44c1cc
000000000044c1bc	mov	x8, x9
000000000044c1c0	ldr	x9, [x9]
000000000044c1c4	cbnz	x9, 0x44c1bc
000000000044c1c8	b	0x44c1e0
000000000044c1cc	ldr	x8, [x24, #0x10]
000000000044c1d0	ldr	x9, [x8]
000000000044c1d4	cmp	x9, x24
000000000044c1d8	mov	x24, x8
000000000044c1dc	b.ne	0x44c1cc
000000000044c1e0	mov	x24, x8
000000000044c1e4	cmp	x8, x23
000000000044c1e8	b.ne	0x44c14c
000000000044c1ec	ldr	x1, [sp, #0x28]
000000000044c1f0	add	x0, sp, #0x20
000000000044c1f4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c1f8	ldp	x29, x30, [sp, #0x70]
000000000044c1fc	ldp	x20, x19, [sp, #0x60]
000000000044c200	ldp	x22, x21, [sp, #0x50]
000000000044c204	ldp	x24, x23, [sp, #0x40]
000000000044c208	add	sp, sp, #0x80
000000000044c20c	ret
000000000044c210	b	0x44c21c
000000000044c214	mov	x20, x0
000000000044c218	b	0x44c240
000000000044c21c	mov	x20, x0
000000000044c220	b	0x44c234
000000000044c224	mov	x20, x0
000000000044c228	ldr	x1, [sp, #0x10]
000000000044c22c	add	x0, sp, #0x8
000000000044c230	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c234	ldr	x1, [sp, #0x28]
000000000044c238	add	x0, sp, #0x20
000000000044c23c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c240	ldr	x1, [x19, #0x8]
000000000044c244	mov	x0, x19
000000000044c248	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c24c	mov	x0, x20
000000000044c250	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::SplitFragment(MassSpecFragment*)`

- **符号原名**：`__ZN16MassSpecFragment13SplitFragmentEPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
000000000044b5c4	sub	sp, sp, #0xa0
000000000044b5c8	stp	x22, x21, [sp, #0x70]
000000000044b5cc	stp	x20, x19, [sp, #0x80]
000000000044b5d0	stp	x29, x30, [sp, #0x90]
000000000044b5d4	add	x29, sp, #0x90
000000000044b5d8	mov	x20, x1
000000000044b5dc	mov	x21, x0
000000000044b5e0	mov	x19, x8
000000000044b5e4	add	x1, x0, #0x30
000000000044b5e8	add	x0, sp, #0x48
000000000044b5ec	bl	__ZNSt3__13setIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044b5f0	add	x1, x20, #0x30
000000000044b5f4	add	x0, sp, #0x48
000000000044b5f8	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE8SubtractERKS3_
000000000044b5fc	stp	xzr, xzr, [sp, #0x30]
000000000044b600	str	xzr, [sp, #0x40]
000000000044b604	ldr	x21, [x21, #0xa0]
000000000044b608	add	x0, sp, #0x18
000000000044b60c	add	x1, sp, #0x48
000000000044b610	bl	__ZNSt3__13setIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044b614	add	x1, x20, #0x78
000000000044b618	mov	x0, sp
000000000044b61c	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044b620	add	x1, sp, #0x18
000000000044b624	mov	x2, sp
000000000044b628	add	x3, sp, #0x30
000000000044b62c	mov	x0, x21
000000000044b630	bl	__ZN21FragmentationAnalyzer17GenerateFragmentsE5CDSetI16MassSpecFragment15TransparentLessIS1_EE11CDObjectSetI6CDBondERNSt3__16vectorIPS1_NS8_9allocatorISA_EEEE
000000000044b634	ldr	x1, [sp, #0x8]
000000000044b638	mov	x0, sp
000000000044b63c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044b640	ldr	x1, [sp, #0x20]
000000000044b644	add	x0, sp, #0x18
000000000044b648	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044b64c	str	xzr, [x19, #0x10]
000000000044b650	mov	x8, x19
000000000044b654	str	xzr, [x8, #0x8]!
000000000044b658	str	x8, [x19]
000000000044b65c	ldp	x20, x21, [sp, #0x30]
000000000044b660	stp	x19, x8, [x29, #-0x30]
000000000044b664	cmp	x20, x21
000000000044b668	b.eq	0x44b688
000000000044b66c	sub	x0, x29, #0x30
000000000044b670	mov	x1, x20
000000000044b674	bl	__ZNSt3__115insert_iteratorINS_3setIP16MassSpecFragment15TransparentLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000044b678	add	x20, x20, #0x8
000000000044b67c	cmp	x20, x21
000000000044b680	b.ne	0x44b66c
000000000044b684	ldr	x20, [sp, #0x30]
000000000044b688	cbz	x20, 0x44b698
000000000044b68c	str	x20, [sp, #0x38]
000000000044b690	mov	x0, x20
000000000044b694	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044b698	ldr	x1, [sp, #0x50]
000000000044b69c	add	x0, sp, #0x48
000000000044b6a0	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044b6a4	ldp	x29, x30, [sp, #0x90]
000000000044b6a8	ldp	x20, x19, [sp, #0x80]
000000000044b6ac	ldp	x22, x21, [sp, #0x70]
000000000044b6b0	add	sp, sp, #0xa0
000000000044b6b4	ret
000000000044b6b8	mov	x20, x0
000000000044b6bc	ldr	x1, [sp, #0x8]
000000000044b6c0	mov	x0, sp
000000000044b6c4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044b6c8	b	0x44b6d0
000000000044b6cc	mov	x20, x0
000000000044b6d0	ldr	x1, [sp, #0x20]
000000000044b6d4	add	x0, sp, #0x18
000000000044b6d8	b	0x44b6f8
000000000044b6dc	mov	x20, x0
000000000044b6e0	b	0x44b6fc
000000000044b6e4	mov	x20, x0
000000000044b6e8	b	0x44b70c
000000000044b6ec	mov	x20, x0
000000000044b6f0	ldr	x1, [x19, #0x8]
000000000044b6f4	mov	x0, x19
000000000044b6f8	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044b6fc	ldr	x0, [sp, #0x30]
000000000044b700	cbz	x0, 0x44b70c
000000000044b704	str	x0, [sp, #0x38]
000000000044b708	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044b70c	ldr	x1, [sp, #0x50]
000000000044b710	add	x0, sp, #0x48
000000000044b714	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044b718	mov	x0, x20
000000000044b71c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::SetChemicalProperties()`

- **符号原名**：`__ZN16MassSpecFragment21SetChemicalPropertiesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
000000000044d430	stp	x28, x27, [sp, #-0x30]!
000000000044d434	stp	x20, x19, [sp, #0x10]
000000000044d438	stp	x29, x30, [sp, #0x20]
000000000044d43c	add	x29, sp, #0x20
000000000044d440	sub	sp, sp, #0x450
000000000044d444	mov	x19, x0
000000000044d448	ldr	x1, [x0, #0x98]
000000000044d44c	add	x2, x0, #0x10
000000000044d450	add	x0, sp, #0x1f8
000000000044d454	mov	w3, #0x0
000000000044d458	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000044d45c	add	x0, sp, #0x38
000000000044d460	add	x1, sp, #0x1f8
000000000044d464	mov	w2, #0x0
000000000044d468	mov	w3, #0x0
000000000044d46c	mov	w4, #0x0
000000000044d470	mov	w5, #0x0
000000000044d474	bl	__ZN16MoleculeAnalyzerC1ERK11CdSelection15PermitQueryFlag17ParseCaptionsFlag18ParseReactionsFlag27ConsiderExternalObjectsFlag
000000000044d478	add	x0, sp, #0x38
000000000044d47c	bl	0x57505c ; symbol stub for: __ZNK2cs19csFormulaProperties12GetExactMassEv
000000000044d480	ldr	d0, [x0]
000000000044d484	str	d0, [x19, #0xb0]
000000000044d488	adrp	x8, 317 ; 0x58a000
000000000044d48c	ldr	d0, [x8, #0xdb8]
000000000044d490	add	x0, sp, #0x38
000000000044d494	bl	0x575080 ; symbol stub for: __ZNK2cs19csFormulaProperties8GetMWMapEd
000000000044d498	mov	x2, x0
000000000044d49c	add	x0, x19, #0xf0
000000000044d4a0	cmp	x0, x2
000000000044d4a4	b.eq	0x44d4b0
000000000044d4a8	ldr	x1, [x2], #0x8
000000000044d4ac	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
000000000044d4b0	mov	x20, sp
000000000044d4b4	mov	x8, sp
000000000044d4b8	add	x1, sp, #0x38
000000000044d4bc	mov	x0, x19
000000000044d4c0	bl	__ZN16MassSpecFragment13GetStrFormulaER16MoleculeAnalyzer
000000000044d4c4	add	x0, x19, #0xc0
000000000044d4c8	add	x1, x20, #0x8
000000000044d4cc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000044d4d0	add	x8, x19, #0xb8
000000000044d4d4	mov	x9, sp
000000000044d4d8	cmp	x8, x9
000000000044d4dc	b.eq	0x44d500
000000000044d4e0	add	x0, x19, #0xd8
000000000044d4e4	ldp	x1, x2, [sp, #0x20]
000000000044d4e8	sub	x8, x2, x1
000000000044d4ec	asr	x8, x8, #3
000000000044d4f0	mov	x9, #-0x3333333333333334
000000000044d4f4	movk	x9, #0xcccd
000000000044d4f8	mul	x3, x8, x9
000000000044d4fc	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000044d500	mov	x0, sp
000000000044d504	bl	__ZN12StyledStringIcED2Ev
000000000044d508	add	x0, sp, #0x38
000000000044d50c	bl	__ZN16MoleculeAnalyzerD2Ev
000000000044d510	adrp	x8, 562 ; 0x67f000
000000000044d514	add	x8, x8, #0x120
000000000044d518	add	x8, x8, #0x10
000000000044d51c	str	x8, [sp, #0x1f8]
000000000044d520	add	x8, sp, #0x1f8
000000000044d524	add	x0, x8, #0x238
000000000044d528	ldr	x1, [sp, #0x438]
000000000044d52c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d530	add	x0, sp, #0x1f8
000000000044d534	bl	__ZN11CdSelectionD2Ev
000000000044d538	add	sp, sp, #0x450
000000000044d53c	ldp	x29, x30, [sp, #0x20]
000000000044d540	ldp	x20, x19, [sp, #0x10]
000000000044d544	ldp	x28, x27, [sp], #0x30
000000000044d548	ret
000000000044d54c	b	0x44d568
000000000044d550	mov	x19, x0
000000000044d554	b	0x44d574
000000000044d558	mov	x19, x0
000000000044d55c	mov	x0, sp
000000000044d560	bl	__ZN12StyledStringIcED2Ev
000000000044d564	b	0x44d56c
000000000044d568	mov	x19, x0
000000000044d56c	add	x0, sp, #0x38
000000000044d570	bl	__ZN16MoleculeAnalyzerD2Ev
000000000044d574	add	x0, sp, #0x1f8
000000000044d578	bl	__ZN14CdSetSelectionD1Ev
000000000044d57c	mov	x0, x19
000000000044d580	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::FindAdjacentFragments()`

- **符号原名**：`__ZN16MassSpecFragment21FindAdjacentFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
000000000044bfbc	sub	sp, sp, #0x70
000000000044bfc0	stp	x22, x21, [sp, #0x40]
000000000044bfc4	stp	x20, x19, [sp, #0x50]
000000000044bfc8	stp	x29, x30, [sp, #0x60]
000000000044bfcc	add	x29, sp, #0x60
000000000044bfd0	mov	x19, x0
000000000044bfd4	mov	x21, x0
000000000044bfd8	ldr	x1, [x21, #0x50]!
000000000044bfdc	sub	x20, x21, #0x8
000000000044bfe0	mov	x0, x20
000000000044bfe4	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bfe8	stp	x21, xzr, [x21, #-0x8]
000000000044bfec	str	xzr, [x21, #0x8]
000000000044bff0	ldr	x8, [x21, #0x50]
000000000044bff4	cbz	x8, 0x44c0b0
000000000044bff8	add	x1, x19, #0x78
000000000044bffc	add	x0, sp, #0x20
000000000044c000	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c004	ldr	x8, [x19, #0xa0]
000000000044c008	ldr	x21, [x8, #0x50]
000000000044c00c	add	x8, x8, #0x58
000000000044c010	cmp	x21, x8
000000000044c014	b.eq	0x44c0a4
000000000044c018	ldr	x8, [x21, #0x20]
000000000044c01c	cmp	x8, x19
000000000044c020	b.eq	0x44c064
000000000044c024	add	x1, x8, #0x78
000000000044c028	add	x0, sp, #0x8
000000000044c02c	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c030	add	x0, sp, #0x8
000000000044c034	add	x1, sp, #0x20
000000000044c038	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE10IntersectsERKS3_
000000000044c03c	cbz	w0, 0x44c058
000000000044c040	ldr	x8, [x21, #0x20]
000000000044c044	stur	x8, [x29, #-0x28]
000000000044c048	sub	x1, x29, #0x28
000000000044c04c	sub	x2, x29, #0x28
000000000044c050	mov	x0, x20
000000000044c054	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044c058	ldr	x1, [sp, #0x10]
000000000044c05c	add	x0, sp, #0x8
000000000044c060	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c064	ldr	x9, [x21, #0x8]
000000000044c068	cbz	x9, 0x44c07c
000000000044c06c	mov	x8, x9
000000000044c070	ldr	x9, [x9]
000000000044c074	cbnz	x9, 0x44c06c
000000000044c078	b	0x44c090
000000000044c07c	ldr	x8, [x21, #0x10]
000000000044c080	ldr	x9, [x8]
000000000044c084	cmp	x9, x21
000000000044c088	mov	x21, x8
000000000044c08c	b.ne	0x44c07c
000000000044c090	ldr	x9, [x19, #0xa0]
000000000044c094	add	x9, x9, #0x58
000000000044c098	mov	x21, x8
000000000044c09c	cmp	x8, x9
000000000044c0a0	b.ne	0x44c018
000000000044c0a4	ldr	x1, [sp, #0x28]
000000000044c0a8	add	x0, sp, #0x20
000000000044c0ac	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c0b0	ldp	x29, x30, [sp, #0x60]
000000000044c0b4	ldp	x20, x19, [sp, #0x50]
000000000044c0b8	ldp	x22, x21, [sp, #0x40]
000000000044c0bc	add	sp, sp, #0x70
000000000044c0c0	ret
000000000044c0c4	mov	x19, x0
000000000044c0c8	b	0x44c0dc
000000000044c0cc	mov	x19, x0
000000000044c0d0	ldr	x1, [sp, #0x10]
000000000044c0d4	add	x0, sp, #0x8
000000000044c0d8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c0dc	ldr	x1, [sp, #0x28]
000000000044c0e0	add	x0, sp, #0x20
000000000044c0e4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c0e8	mov	x0, x19
000000000044c0ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::MergeFragment(MassSpecFragment*)`

- **符号原名**：`__ZN16MassSpecFragment13MergeFragmentEPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
000000000044b260	sub	sp, sp, #0x60
000000000044b264	stp	x24, x23, [sp, #0x20]
000000000044b268	stp	x22, x21, [sp, #0x30]
000000000044b26c	stp	x20, x19, [sp, #0x40]
000000000044b270	stp	x29, x30, [sp, #0x50]
000000000044b274	add	x29, sp, #0x50
000000000044b278	cmp	x1, x0
000000000044b27c	b.eq	0x44b358
000000000044b280	mov	x19, x1
000000000044b284	mov	x20, x0
000000000044b288	add	x0, x0, #0x60
000000000044b28c	add	x1, x1, #0x60
000000000044b290	bl	__ZN5CDSetI17FragmentationLine15TransparentLessIS0_EE5UnionERKS3_
000000000044b294	add	x1, x19, #0x10
000000000044b298	mov	x21, x20
000000000044b29c	ldr	x8, [x21], #0x78
000000000044b2a0	ldr	x8, [x8, #0x70]
000000000044b2a4	mov	x0, x20
000000000044b2a8	blr	x8
000000000044b2ac	add	x23, sp, #0x8
000000000044b2b0	add	x0, sp, #0x8
000000000044b2b4	mov	x1, x21
000000000044b2b8	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044b2bc	add	x22, x19, #0x78
000000000044b2c0	add	x0, sp, #0x8
000000000044b2c4	mov	x1, x22
000000000044b2c8	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE12IntersectionERKS3_
000000000044b2cc	ldr	x24, [sp, #0x8]
000000000044b2d0	add	x23, x23, #0x8
000000000044b2d4	cmp	x24, x23
000000000044b2d8	b.eq	0x44b328
000000000044b2dc	ldr	x1, [x24, #0x20]
000000000044b2e0	ldr	x8, [x20]
000000000044b2e4	ldr	x8, [x8, #0x40]
000000000044b2e8	mov	x0, x20
000000000044b2ec	blr	x8
000000000044b2f0	ldr	x9, [x24, #0x8]
000000000044b2f4	cbz	x9, 0x44b308
000000000044b2f8	mov	x8, x9
000000000044b2fc	ldr	x9, [x9]
000000000044b300	cbnz	x9, 0x44b2f8
000000000044b304	b	0x44b31c
000000000044b308	ldr	x8, [x24, #0x10]
000000000044b30c	ldr	x9, [x8]
000000000044b310	cmp	x9, x24
000000000044b314	mov	x24, x8
000000000044b318	b.ne	0x44b308
000000000044b31c	mov	x24, x8
000000000044b320	cmp	x8, x23
000000000044b324	b.ne	0x44b2dc
000000000044b328	mov	x0, x21
000000000044b32c	mov	x1, x22
000000000044b330	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE3XOrERKS3_
000000000044b334	add	x0, x20, #0x30
000000000044b338	add	x1, x19, #0x30
000000000044b33c	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE5UnionERKS3_
000000000044b340	add	x0, x20, #0x48
000000000044b344	add	x1, x19, #0x48
000000000044b348	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE3XOrERKS3_
000000000044b34c	ldr	x1, [sp, #0x10]
000000000044b350	add	x0, sp, #0x8
000000000044b354	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044b358	ldp	x29, x30, [sp, #0x50]
000000000044b35c	ldp	x20, x19, [sp, #0x40]
000000000044b360	ldp	x22, x21, [sp, #0x30]
000000000044b364	ldp	x24, x23, [sp, #0x20]
000000000044b368	add	sp, sp, #0x60
000000000044b36c	ret
000000000044b370	b	0x44b374
000000000044b374	mov	x19, x0
000000000044b378	ldr	x1, [sp, #0x10]
000000000044b37c	add	x0, sp, #0x8
000000000044b380	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044b384	mov	x0, x19
000000000044b388	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::DisplayPropertyLabel(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN16MassSpecFragment20DisplayPropertyLabelERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000044b168	sub	sp, sp, #0x70
000000000044b16c	stp	x22, x21, [sp, #0x40]
000000000044b170	stp	x20, x19, [sp, #0x50]
000000000044b174	stp	x29, x30, [sp, #0x60]
000000000044b178	add	x29, sp, #0x60
000000000044b17c	mov	x20, x1
000000000044b180	mov	x21, x0
000000000044b184	ldr	x0, [x0, #0x28]
000000000044b188	bl	__ZN18CDChemicalProperty8ActivateEv
000000000044b18c	ldr	x0, [x21, #0x28]
000000000044b190	mov	x1, x20
000000000044b194	mov	w2, #0x0
000000000044b198	mov	w3, #0x0
000000000044b19c	bl	__ZN18CDChemicalProperty14UpdatePropertyERK11CDObjectSetI8CDObjectEbb
000000000044b1a0	ldr	x8, [x21, #0x28]
000000000044b1a4	ldr	x19, [x8, #0xe0]
000000000044b1a8	cbz	x19, 0x44b21c
000000000044b1ac	ldr	x8, [x19]
000000000044b1b0	ldr	x8, [x8, #0x318]
000000000044b1b4	adrp	x1, 647 ; 0x6d2000
000000000044b1b8	add	x1, x1, #0x4f0
000000000044b1bc	mov	x0, x19
000000000044b1c0	blr	x8
000000000044b1c4	stp	xzr, xzr, [sp, #0x20]
000000000044b1c8	str	xzr, [sp, #0x30]
000000000044b1cc	ldr	x21, [x21, #0x28]
000000000044b1d0	mov	x8, sp
000000000044b1d4	mov	x0, x20
000000000044b1d8	mov	w1, #0x0
000000000044b1dc	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
000000000044b1e0	mov	x2, sp
000000000044b1e4	sub	x3, x29, #0x24
000000000044b1e8	add	x4, sp, #0x20
000000000044b1ec	mov	x0, x21
000000000044b1f0	mov	x1, x19
000000000044b1f4	mov	w5, #0x0
000000000044b1f8	bl	__ZN18CDChemicalProperty31FindPositionInAdjacentEmptyAreaEP6CDTextRKN2cs12RectTemplateIdEER17JustificationCodeRNS2_15PointTemplate3DIdEEb
000000000044b1fc	ldr	x8, [x19]
000000000044b200	ldr	x8, [x8, #0x200]
000000000044b204	add	x1, sp, #0x20
000000000044b208	mov	x0, x19
000000000044b20c	blr	x8
000000000044b210	ldursb	w1, [x29, #-0x24]
000000000044b214	mov	x0, x19
000000000044b218	bl	__ZN6CDText7SetJustEc
000000000044b21c	ldp	x29, x30, [sp, #0x60]
000000000044b220	ldp	x20, x19, [sp, #0x50]
000000000044b224	ldp	x22, x21, [sp, #0x40]
000000000044b228	add	sp, sp, #0x70
000000000044b22c	ret
```

### `MassSpecFragment::GetStrFormula(MoleculeAnalyzer&)`

- **符号原名**：`__ZN16MassSpecFragment13GetStrFormulaER16MoleculeAnalyzer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000044a098	sub	sp, sp, #0x50
000000000044a09c	stp	x20, x19, [sp, #0x30]
000000000044a0a0	stp	x29, x30, [sp, #0x40]
000000000044a0a4	add	x29, sp, #0x40
000000000044a0a8	mov	x19, x0
000000000044a0ac	mov	x20, x8
000000000044a0b0	ldr	x8, [x1]
000000000044a0b4	ldr	x8, [x8, #0x40]
000000000044a0b8	mov	x0, x1
000000000044a0bc	blr	x8
000000000044a0c0	ldrsb	w8, [x0, #0x17]
000000000044a0c4	tbnz	w8, #0x1f, 0x44a0dc
000000000044a0c8	ldr	q0, [x0]
000000000044a0cc	ldr	x8, [x0, #0x10]
000000000044a0d0	str	x8, [sp, #0x20]
000000000044a0d4	str	q0, [sp, #0x10]
000000000044a0d8	b	0x44a0e8
000000000044a0dc	ldp	x1, x2, [x0]
000000000044a0e0	add	x0, sp, #0x10
000000000044a0e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000044a0e8	adrp	x1, 337 ; 0x59b000
000000000044a0ec	add	x1, x1, #0x72c
000000000044a0f0	mov	x0, sp
000000000044a0f4	bl	__ZN7CDColorC1ERK8RGBColor
000000000044a0f8	mov	x2, sp
000000000044a0fc	mov	x8, x20
000000000044a100	mov	x0, x19
000000000044a104	bl	__ZN16MassSpecFragment16GetStyledFormulaERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK7CDColor
000000000044a108	ldrsb	w8, [sp, #0x27]
000000000044a10c	tbz	w8, #0x1f, 0x44a118
000000000044a110	ldr	x0, [sp, #0x10]
000000000044a114	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044a118	ldp	x29, x30, [sp, #0x40]
000000000044a11c	ldp	x20, x19, [sp, #0x30]
000000000044a120	add	sp, sp, #0x50
000000000044a124	ret
000000000044a128	mov	x19, x0
000000000044a12c	ldrsb	w8, [sp, #0x27]
000000000044a130	tbz	w8, #0x1f, 0x44a13c
000000000044a134	ldr	x0, [sp, #0x10]
000000000044a138	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044a13c	mov	x0, x19
000000000044a140	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MassSpecFragment::~MassSpecFragment()`

- **符号原名**：`__ZN16MassSpecFragmentD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000450dd8	stp	x20, x19, [sp, #-0x20]!
0000000000450ddc	stp	x29, x30, [sp, #0x10]
0000000000450de0	add	x29, sp, #0x10
0000000000450de4	mov	x19, x0
0000000000450de8	adrp	x8, 600 ; 0x6a8000
0000000000450dec	add	x8, x8, #0x5e8
0000000000450df0	str	x8, [x0]
0000000000450df4	ldr	x0, [x0, #0x28]
0000000000450df8	cbz	x0, 0x450e08
0000000000450dfc	ldr	x8, [x0]
0000000000450e00	ldr	x8, [x8, #0x8]
0000000000450e04	blr	x8
0000000000450e08	add	x0, x19, #0xf0
0000000000450e0c	ldr	x1, [x19, #0xf8]
0000000000450e10	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450e14	add	x0, x19, #0xb8
0000000000450e18	bl	__ZN12StyledStringIcED2Ev
0000000000450e1c	add	x0, x19, #0x78
0000000000450e20	ldr	x1, [x19, #0x80]
0000000000450e24	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450e28	add	x0, x19, #0x60
0000000000450e2c	ldr	x1, [x19, #0x68]
0000000000450e30	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450e34	add	x0, x19, #0x48
0000000000450e38	ldr	x1, [x19, #0x50]
0000000000450e3c	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450e40	add	x0, x19, #0x30
0000000000450e44	ldr	x1, [x19, #0x38]
0000000000450e48	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450e4c	adrp	x8, 580 ; 0x694000
0000000000450e50	add	x8, x8, #0x538
0000000000450e54	add	x8, x8, #0x10
0000000000450e58	str	x8, [x19]
0000000000450e5c	add	x0, x19, #0x10
0000000000450e60	ldr	x1, [x19, #0x18]
0000000000450e64	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450e68	mov	x0, x19
0000000000450e6c	ldp	x29, x30, [sp, #0x10]
0000000000450e70	ldp	x20, x19, [sp], #0x20
0000000000450e74	ret
```

### `MassSpecFragment::Highlight(ObjectHighlighterBase const&)`

- **符号原名**：`__ZN16MassSpecFragment9HighlightERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000044ad0c	sub	sp, sp, #0x40
000000000044ad10	stp	x20, x19, [sp, #0x20]
000000000044ad14	stp	x29, x30, [sp, #0x30]
000000000044ad18	add	x29, sp, #0x30
000000000044ad1c	mov	x19, x1
000000000044ad20	mov	x20, x0
000000000044ad24	add	x8, sp, #0x10
000000000044ad28	bl	__ZNK16MassSpecFragment17GetHighlightColorEv
000000000044ad2c	mov	w8, #0x7f7f
000000000044ad30	str	w8, [sp, #0x1c]
000000000044ad34	mov	x0, sp
000000000044ad38	add	x1, sp, #0x10
000000000044ad3c	bl	__ZN7CDColorC1ERKS_
000000000044ad40	ldr	x8, [x19]
000000000044ad44	ldr	x8, [x8, #0x48]
000000000044ad48	mov	x1, sp
000000000044ad4c	mov	x0, x19
000000000044ad50	blr	x8
000000000044ad54	mov	x0, x20
000000000044ad58	mov	x1, x19
000000000044ad5c	mov	w2, #0x3
000000000044ad60	bl	__ZN16MassSpecFragment9HighlightERK21ObjectHighlighterBases
000000000044ad64	ldp	x29, x30, [sp, #0x30]
000000000044ad68	ldp	x20, x19, [sp, #0x20]
000000000044ad6c	add	sp, sp, #0x40
000000000044ad70	ret
```

### `MassSpecFragment::GetHighlightColor() const`

- **符号原名**：`__ZNK16MassSpecFragment17GetHighlightColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000044a900	sub	sp, sp, #0x30
000000000044a904	stp	x20, x19, [sp, #0x10]
000000000044a908	stp	x29, x30, [sp, #0x20]
000000000044a90c	add	x29, sp, #0x20
000000000044a910	mov	x20, x0
000000000044a914	mov	x19, x8
000000000044a918	adrp	x1, 648 ; 0x6d2000
000000000044a91c	add	x1, x1, #0x4f0
000000000044a920	mov	x0, x8
000000000044a924	bl	__ZN7CDColorC1ERKS_
000000000044a928	ldr	x8, [x20, #0x70]
000000000044a92c	cbz	x8, 0x44a954
000000000044a930	ldr	x8, [x20, #0x60]
000000000044a934	ldr	x8, [x8, #0x20]
000000000044a938	ldr	x0, [x8, #0x38]
000000000044a93c	ldr	x8, [x0]
000000000044a940	ldr	x9, [x8, #0x308]
000000000044a944	mov	x8, sp
000000000044a948	blr	x9
000000000044a94c	ldr	q0, [sp]
000000000044a950	str	q0, [x19]
000000000044a954	ldp	x29, x30, [sp, #0x20]
000000000044a958	ldp	x20, x19, [sp, #0x10]
000000000044a95c	add	sp, sp, #0x30
000000000044a960	ret
```

### `MassSpecFragment::UnSelect() const`

- **符号原名**：`__ZNK16MassSpecFragment8UnSelectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000044ad88	sub	sp, sp, #0x30
000000000044ad8c	stp	x20, x19, [sp, #0x10]
000000000044ad90	stp	x29, x30, [sp, #0x20]
000000000044ad94	add	x29, sp, #0x20
000000000044ad98	mov	x19, x0
000000000044ad9c	add	x0, x0, #0x10
000000000044ada0	mov	x8, sp
000000000044ada4	bl	0x574b10 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE10GetCurRectEv
000000000044ada8	ldr	q0, [sp]
000000000044adac	adrp	x8, 337 ; 0x59b000
000000000044adb0	ldr	q1, [x8, #0x6f0]
000000000044adb4	add.4s	v0, v0, v1
000000000044adb8	str	q0, [sp]
000000000044adbc	ldr	x0, [x19, #0x98]
000000000044adc0	bl	__ZNK4Page7GetPortEv
000000000044adc4	ldr	x8, [x0]
000000000044adc8	ldr	x8, [x8, #0xb0]
000000000044adcc	mov	x1, sp
000000000044add0	blr	x8
000000000044add4	ldp	x29, x30, [sp, #0x20]
000000000044add8	ldp	x20, x19, [sp, #0x10]
000000000044addc	add	sp, sp, #0x30
000000000044ade0	ret
```

### `MassSpecFragment::UnHighlight(ObjectHighlighterBase const&)`

- **符号原名**：`__ZN16MassSpecFragment11UnHighlightERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000449e28	sub	sp, sp, #0x30
0000000000449e2c	stp	x20, x19, [sp, #0x10]
0000000000449e30	stp	x29, x30, [sp, #0x20]
0000000000449e34	add	x29, sp, #0x20
0000000000449e38	mov	x19, x1
0000000000449e3c	add	x0, x0, #0x10
0000000000449e40	mov	x8, sp
0000000000449e44	bl	0x574b10 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE10GetCurRectEv
0000000000449e48	ldr	q0, [sp]
0000000000449e4c	adrp	x8, 338 ; 0x59b000
0000000000449e50	ldr	q1, [x8, #0x6f0]
0000000000449e54	add.4s	v0, v0, v1
0000000000449e58	str	q0, [sp]
0000000000449e5c	ldr	x8, [x19]
0000000000449e60	ldr	x8, [x8, #0x10]
0000000000449e64	mov	x1, sp
0000000000449e68	mov	x0, x19
0000000000449e6c	blr	x8
0000000000449e70	ldp	x29, x30, [sp, #0x20]
0000000000449e74	ldp	x20, x19, [sp, #0x10]
0000000000449e78	add	sp, sp, #0x30
0000000000449e7c	ret
```

### `MassSpecFragment::HidePropertyLabel()`

- **符号原名**：`__ZN16MassSpecFragment17HidePropertyLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000044b230	stp	x20, x19, [sp, #-0x20]!
000000000044b234	stp	x29, x30, [sp, #0x10]
000000000044b238	add	x29, sp, #0x10
000000000044b23c	mov	x19, x0
000000000044b240	ldr	x0, [x0, #0x28]
000000000044b244	cbz	x0, 0x44b250
000000000044b248	bl	__ZN18CDChemicalProperty6DeleteEv
000000000044b24c	str	xzr, [x19, #0x28]
000000000044b250	ldp	x29, x30, [sp, #0x10]
000000000044b254	ldp	x20, x19, [sp], #0x20
000000000044b258	ret
```

### `MassSpecFragment::Contains(MassSpecFragment*) const`

- **符号原名**：`__ZNK16MassSpecFragment8ContainsEPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000044bf20	cbz	x1, 0x44bf30
000000000044bf24	add	x0, x0, #0x30
000000000044bf28	add	x1, x1, #0x30
000000000044bf2c	b	__ZNK5CDSetI16MassSpecFragment15TransparentLessIS0_EE8ContainsERKS3_
000000000044bf30	mov	w0, #0x0
000000000044bf34	ret
```

### `MassSpecFragment::SetHighlighted(bool)`

- **符号原名**：`__ZN16MassSpecFragment14SetHighlightedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000044ad74	ldrb	w8, [x0, #0x90]
000000000044ad78	cmp	w8, w1
000000000044ad7c	b.eq	0x44ad84
000000000044ad80	strb	w1, [x0, #0x90]
000000000044ad84	ret
```

### `MassSpecFragment::~MassSpecFragment()`

- **符号原名**：`__ZN16MassSpecFragmentD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000450e7c	stp	x29, x30, [sp, #-0x10]!
0000000000450e80	mov	x29, sp
0000000000450e84	bl	__ZN16MassSpecFragmentD2Ev
0000000000450e88	ldp	x29, x30, [sp], #0x10
0000000000450e8c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


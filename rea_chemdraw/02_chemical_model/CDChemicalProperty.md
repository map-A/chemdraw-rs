# 类反汇编规范：`CDChemicalProperty`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：80

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDChemicalProperty::SPasteAnalysisPropertiesForSelection(CdSelection const*)` | 204 | Complex |
| `CDChemicalProperty::AddTextDisplayPropertyBelow(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, CdSelection const&, StyledString<char>*, bool)` | 854 | Complex |
| `CDChemicalProperty::UpdateProperty(CDObjectSet<CDObject> const&, bool, bool)` | 543 | Complex |
| `CDChemicalProperty::Delete()` | 73 | Complex |
| `CDChemicalProperty::SetupStaticDisplay(CdSetSelection&)` | 72 | Complex |
| `CDChemicalProperty::SPastePropertiesForSelection(CdSelection const*)` | 293 | Complex |
| `CDChemicalProperty::CDChemicalProperty(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, Page*, StyledString<char> const*, int)` | 283 | Complex |
| `CDChemicalProperty::IsAttachedData() const` | 34 | Complex |
| `CDChemicalProperty::CDChemicalProperty(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, Page*, StyledString<char> const*, int)` | 1 | Trivial/Inline |
| `CDChemicalProperty::Activate()` | 63 | Complex |
| `CDChemicalProperty::IsEditable() const` | 52 | Complex |
| `CDChemicalProperty::Deactivate()` | 62 | Complex |
| `CDChemicalProperty::IsSupported() const` | 36 | Complex |
| `CDChemicalProperty::GetPropertyValueByType(CDXChemicalPropertyType) const` | 1 | Trivial/Inline |
| `CDChemicalProperty::IsExpandedResidue() const` | 8 | Medium |
| `CDChemicalProperty::UpdateOnMove(CdSelection const&)` | 108 | Complex |
| `CDChemicalProperty::RepositionDisplay(bool, bool)` | 4 | Trivial/Inline |
| `CDChemicalProperty::UpdateProperty()` | 4 | Trivial/Inline |
| `CDChemicalProperty::IsDuplicate(CDObjectSet<CDObject> const&, bool, bool)` | 152 | Complex |
| `CDChemicalProperty::UpdatePropertyValue(std::__1::shared_ptr<CdSetSelection> const&, std::__1::shared_ptr<MoleculeAnalyzer> const&) const` | 129 | Complex |
| `CDChemicalProperty::RepositionDisplayRelativeToObjects(CDObjectSet<CDObject> const&, bool, bool)` | 215 | Complex |
| `CDChemicalProperty::FindPositionInAdjacentEmptyArea(CDText*, cs::RectTemplate<double> const&, JustificationCode&, cs::PointTemplate3D<double>&, bool)` | 1207 | Complex |
| `CDChemicalProperty::UpdateDisplayPosition(JustificationCode, cs::PointTemplate3D<double>&)` | 91 | Complex |
| `CDChemicalProperty::ResetPreviousBounds()` | 38 | Complex |
| `CDChemicalProperty::InvalidateDisplay() const` | 6 | Medium |
| `CDChemicalProperty::GetDisplayPage()` | 6 | Medium |
| `CDChemicalProperty::BasisIsDeleted(CDObjectSet<CDObject> const&) const` | 31 | Medium |
| `CDChemicalProperty::CanAddBasisObject(CDObject const*)` | 78 | Complex |
| `CDChemicalProperty::AddBasisObject(CDObject*)` | 9 | Medium |
| `CDChemicalProperty::UpdateFragmentCount()` | 168 | Complex |
| `CDChemicalProperty::AddBasisObjects(CdSelection const&)` | 30 | Medium |
| `CDChemicalProperty::AddBasisObjects(CDObjectSet<CDObject> const&)` | 94 | Complex |
| `CDChemicalProperty::RemoveBasisObject(CDObject*)` | 19 | Medium |
| `CDChemicalProperty::GetAttachedDataTagForObject(CDObject const&) const` | 102 | Complex |
| `CDChemicalProperty::RemoveBasisObjects(CDObjectSet<CDObject> const&)` | 9 | Medium |
| `CDChemicalProperty::ReplaceBasisObjects(CDObjectSet<CDObject> const&)` | 9 | Medium |
| `CDChemicalProperty::RemoveDuplicateProperty(CDObjectSet<CDObject> const&, std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, CDChemicalProperty&)` | 62 | Complex |
| `CDChemicalProperty::AddPropertyTypes(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&)` | 101 | Complex |
| `CDChemicalProperty::PropertyValueUpdateLock::PropertyValueUpdateLock(CDChemicalProperty const&)` | 5 | Medium |
| `CDChemicalProperty::PropertyValueUpdateLock::~PropertyValueUpdateLock()` | 5 | Medium |
| `CDChemicalProperty::UpdateDisplayText() const` | 185 | Complex |
| `CDChemicalProperty::BeginPropertyValueUpdate() const` | 4 | Trivial/Inline |
| `CDChemicalProperty::EndPropertyValueUpdate() const` | 4 | Trivial/Inline |
| `CDChemicalProperty::IsPropertyValueUpdatePending() const` | 38 | Complex |
| `CDChemicalProperty::GenerateDisplayText() const` | 201 | Complex |
| `CDChemicalProperty::GetDefaultDisplayTextStyle() const` | 87 | Complex |
| `CDChemicalProperty::GetPropertyValueByType(CDXChemicalPropertyType)` | 33 | Complex |
| `CDChemicalProperty::AddPropertyType(CDXChemicalPropertyType)` | 30 | Medium |
| `CDChemicalProperty::RemovePropertyTypes(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&)` | 126 | Complex |
| `CDChemicalProperty::RemovePropertyType(CDXChemicalPropertyType)` | 30 | Medium |
| `CDChemicalProperty::SetPropertyType(CDXChemicalPropertyType)` | 20 | Medium |
| `CDChemicalProperty::GetAllAttachedDataTagsOnBasisObjects() const` | 60 | Complex |
| `CDChemicalProperty::UpdateTextPositionRelativeToSelection(CdSetSelection&)` | 15 | Medium |
| `CDChemicalProperty::SetPropertyValueNameForType(CDXChemicalPropertyType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 9 | Medium |
| `CDChemicalProperty::GetPropertyValueNameForType(CDXChemicalPropertyType) const` | 20 | Medium |
| `CDChemicalProperty::AskUserToMakeEditable()` | 24 | Medium |
| `CDChemicalProperty::GetPropNameFromString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 173 | Complex |
| `CDChemicalProperty::UpdateOnEditText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 587 | Complex |
| `CDChemicalProperty::GetExternalAtom(CDChemicalProperty&, CDBond&)` | 84 | Complex |
| `CDChemicalProperty::GetInternalAtom(CDChemicalProperty&, CDBond&)` | 83 | Complex |
| `CDChemicalProperty::IsOlderAttachedData() const` | 22 | Medium |
| `CDChemicalProperty::GetConnectionType() const` | 126 | Complex |
| `CDChemicalProperty::AddTextDisplayPropertyBelow(CDXChemicalPropertyType, CdSelection const&, StyledString<char>*)` | 35 | Complex |
| `CDChemicalProperty::RemoveTextDisplayPropertyBelow(CDXChemicalPropertyType, CdSelection const&)` | 48 | Complex |
| `CDChemicalProperty::ChemicalPropertyValueChanged(ChemicalPropertyValue const&)` | 30 | Medium |
| `CDChemicalProperty::PropertyValueUpdateLock::PropertyValueUpdateLock(CDChemicalProperty const&)` | 5 | Medium |
| `CDChemicalProperty::PropertyValueUpdateLock::~PropertyValueUpdateLock()` | 5 | Medium |
| `CDChemicalProperty::WriteCDX(CdSelection const&, int&) const` | 330 | Complex |
| `CDChemicalProperty::HasAttachedDataType() const` | 25 | Medium |
| `CDChemicalProperty::IsChemicallySignificant() const` | 2 | Trivial/Inline |
| `CDChemicalProperty::GetExternalBonds() const` | 49 | Complex |
| `CDChemicalProperty::SetChemicallySignificant(bool)` | 2 | Trivial/Inline |
| `CDChemicalProperty::AddExternalBond(CDBond&, unsigned int)` | 20 | Medium |
| `CDChemicalProperty::GetExternalBond(unsigned int) const` | 22 | Medium |
| `CDChemicalProperty::NameFromAtomLabel(CDText const&)` | 338 | Complex |
| `CDChemicalProperty::GetImpliedConnectionTypeFromName() const` | 477 | Complex |
| `CDChemicalProperty::GetRAtomFromExpandedResidue(CDAtom const&, int)` | 94 | Complex |
| `CDChemicalProperty::~CDChemicalProperty()` | 38 | Complex |
| `CDChemicalProperty::~CDChemicalProperty()` | 38 | Complex |
| `CDChemicalProperty::IsMDLProperty() const` | 57 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDChemicalProperty::FindPositionInAdjacentEmptyArea(CDText*, cs::RectTemplate<double> const&, JustificationCode&, cs::PointTemplate3D<double>&, bool)`

- **符号原名**：`__ZN18CDChemicalProperty31FindPositionInAdjacentEmptyAreaEP6CDTextRKN2cs12RectTemplateIdEER17JustificationCodeRNS2_15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1207 行

```asm
00000000001e438c	stp	d15, d14, [sp, #-0xa0]!
00000000001e4390	stp	d13, d12, [sp, #0x10]
00000000001e4394	stp	d11, d10, [sp, #0x20]
00000000001e4398	stp	d9, d8, [sp, #0x30]
00000000001e439c	stp	x28, x27, [sp, #0x40]
00000000001e43a0	stp	x26, x25, [sp, #0x50]
00000000001e43a4	stp	x24, x23, [sp, #0x60]
00000000001e43a8	stp	x22, x21, [sp, #0x70]
00000000001e43ac	stp	x20, x19, [sp, #0x80]
00000000001e43b0	stp	x29, x30, [sp, #0x90]
00000000001e43b4	add	x29, sp, #0x90
00000000001e43b8	sub	sp, sp, #0x620
00000000001e43bc	str	w5, [sp, #0x5c]
00000000001e43c0	mov	x19, x4
00000000001e43c4	mov	x23, x3
00000000001e43c8	mov	x21, x2
00000000001e43cc	mov	x22, x1
00000000001e43d0	mov	x24, x0
00000000001e43d4	ldr	x8, [x1, #0x70]
00000000001e43d8	ldr	x1, [x8, #0x8]
00000000001e43dc	sub	x0, x29, #0xf0
00000000001e43e0	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000001e43e4	ldr	x8, [x22]
00000000001e43e8	ldr	x9, [x8, #0x1f8]
00000000001e43ec	add	x8, sp, #0x90
00000000001e43f0	mov	x0, x22
00000000001e43f4	blr	x9
00000000001e43f8	ldr	q0, [sp, #0x90]
00000000001e43fc	str	q0, [x19]
00000000001e4400	ldr	d0, [sp, #0xa0]
00000000001e4404	str	d0, [x19, #0x10]
00000000001e4408	ldr	x8, [x22, #0x190]
00000000001e440c	ldr	x9, [x22]
00000000001e4410	ldr	x9, [x9, #0x50]
00000000001e4414	cmp	x8, #0x0
00000000001e4418	mov	w8, #0x823
00000000001e441c	mov	w10, #0x80c
00000000001e4420	csel	w1, w10, w8, eq
00000000001e4424	mov	x0, x22
00000000001e4428	blr	x9
00000000001e442c	bl	__ZNK9CDVariant5AsIntEv
00000000001e4430	str	w0, [x23]
00000000001e4434	ldr	w8, [x24, #0x30]
00000000001e4438	cmp	w8, #0x2
00000000001e443c	b.eq	0x1e445c
00000000001e4440	cmp	w8, #0x3
00000000001e4444	b.ne	0x1e4484
00000000001e4448	ldr	d0, [x24, #0x50]
00000000001e444c	ldr	q1, [x24, #0x40]
00000000001e4450	str	q1, [x19]
00000000001e4454	str	d0, [x19, #0x10]
00000000001e4458	b	0x1e54b4
00000000001e445c	ldp	q0, q1, [x21]
00000000001e4460	fadd.2d	v0, v0, v1
00000000001e4464	fmov.2d	v1, #0.50000000
00000000001e4468	fmul.2d	v0, v0, v1
00000000001e446c	ext.16b	v0, v0, v0, #0x8
00000000001e4470	ldr	q1, [x24, #0x40]
00000000001e4474	fadd.2d	v0, v0, v1
00000000001e4478	str	q0, [x19]
00000000001e447c	str	xzr, [x19, #0x10]
00000000001e4480	b	0x1e54b4
00000000001e4484	ldr	x1, [x22, #0x70]
00000000001e4488	add	x0, sp, #0x3b0
00000000001e448c	mov	x2, x22
00000000001e4490	mov	w3, #0x0
00000000001e4494	bl	__ZN6CDTextC1EP4PagePKS_b
00000000001e4498	add	x0, sp, #0x3b0
00000000001e449c	mov	w1, #0x0
00000000001e44a0	bl	__ZN8CDObject10SetVisibleEb
00000000001e44a4	add	x0, sp, #0x3b0
00000000001e44a8	bl	__ZNK6CDText8ValidateEv
00000000001e44ac	ldr	x0, [sp, #0x420]
00000000001e44b0	add	x8, sp, #0x390
00000000001e44b4	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000001e44b8	add	x25, sp, #0x310
00000000001e44bc	ldr	x8, [sp, #0x420]
00000000001e44c0	ldr	x9, [x8, #0x10]
00000000001e44c4	cbnz	x9, 0x1e44e8
00000000001e44c8	ldr	x8, [x8, #0x8]
00000000001e44cc	add	x8, x8, #0x21c
00000000001e44d0	ldr	d0, [x8]
00000000001e44d4	sshll.2d	v0, v0, #0x0
00000000001e44d8	scvtf.2d	v0, v0
00000000001e44dc	ldr	q1, [x25, #0x90]
00000000001e44e0	fmul.2d	v0, v1, v0
00000000001e44e4	str	q0, [x25, #0x90]
00000000001e44e8	ldr	d0, [x19]
00000000001e44ec	fcmp	d0, #0.0
00000000001e44f0	b.ne	0x1e450c
00000000001e44f4	ldr	d0, [x19, #0x8]
00000000001e44f8	fcmp	d0, #0.0
00000000001e44fc	b.ne	0x1e450c
00000000001e4500	ldr	d0, [x19, #0x10]
00000000001e4504	fcmp	d0, #0.0
00000000001e4508	b.eq	0x1e4518
00000000001e450c	add	x0, sp, #0x3b0
00000000001e4510	mov	x1, x19
00000000001e4514	bl	__ZN6CDText6SetPosERKN2cs15PointTemplate3DIdEE
00000000001e4518	add	x0, sp, #0x3b0
00000000001e451c	bl	__ZNK6CDText8ValidateEv
00000000001e4520	ldr	w8, [x24, #0x30]
00000000001e4524	cmp	w8, #0x1
00000000001e4528	b.ne	0x1e45c4
00000000001e452c	add	x8, sp, #0x90
00000000001e4530	add	x0, sp, #0x3b0
00000000001e4534	bl	__ZNK8CDObject16GetLogicalBoundsEv
00000000001e4538	ldr	d0, [x24, #0x38]
00000000001e453c	stur	d0, [x29, #-0xe0]
00000000001e4540	ldp	q0, q1, [x21]
00000000001e4544	fadd.2d	v0, v0, v1
00000000001e4548	fmov.2d	v1, #0.50000000
00000000001e454c	fmul.2d	v0, v0, v1
00000000001e4550	ext.16b	v0, v0, v0, #0x8
00000000001e4554	str	q0, [x25, #0x2e0]
00000000001e4558	stur	xzr, [x29, #-0xb0]
00000000001e455c	sub	x0, x29, #0xc0
00000000001e4560	sub	x1, x29, #0xe0
00000000001e4564	mov	x2, #0x0
00000000001e4568	mov	x3, #0x0
00000000001e456c	bl	__Z11GetTagThetaRKN2cs15PointTemplate3DIdEEPdPNSt3__16vectorIdNS5_9allocatorIdEEEEPNS6_IP6CDTextNS7_ISC_EEEE
00000000001e4570	fmov	d1, d0
00000000001e4574	ldr	d0, [sp, #0xa8]
00000000001e4578	ldr	d2, [sp, #0x98]
00000000001e457c	fsub	d0, d0, d2
00000000001e4580	sub	x8, x29, #0xc0
00000000001e4584	add	x0, sp, #0x3b0
00000000001e4588	mov	x1, x21
00000000001e458c	bl	__ZNK8CDObject10GetTagRectEdRKN2cs12RectTemplateIdEEd
00000000001e4590	ldr	d0, [sp, #0x510]
00000000001e4594	movi	d1, #0000000000000000
00000000001e4598	fadd	d0, d0, d1
00000000001e459c	ldr	q1, [x25, #0x1f0]
00000000001e45a0	ldr	q2, [x25, #0x2e0]
00000000001e45a4	ext.16b	v2, v2, v2, #0x8
00000000001e45a8	fadd.2d	v1, v1, v2
00000000001e45ac	ldr	q2, [sp, #0x90]
00000000001e45b0	ext.16b	v2, v2, v2, #0x8
00000000001e45b4	fsub.2d	v1, v1, v2
00000000001e45b8	str	q1, [x19]
00000000001e45bc	str	d0, [x19, #0x10]
00000000001e45c0	b	0x1e54ac
00000000001e45c4	ldr	d1, [x19]
00000000001e45c8	ldr	d0, [x19, #0x8]
00000000001e45cc	stp	d0, d1, [sp, #0x20]
00000000001e45d0	ldr	d0, [x19, #0x10]
00000000001e45d4	str	d0, [sp, #0x18]
00000000001e45d8	ldr	w8, [x23]
00000000001e45dc	str	w8, [sp, #0x14]
00000000001e45e0	str	xzr, [sp, #0x380]
00000000001e45e4	str	xzr, [sp, #0x378]
00000000001e45e8	str	xzr, [sp, #0x388]
00000000001e45ec	adrp	x1, 1075 ; 0x617000
00000000001e45f0	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e45f4	add	x0, sp, #0x90
00000000001e45f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e45fc	add	x0, x24, #0xe8
00000000001e4600	add	x1, sp, #0x90
00000000001e4604	mov	w2, #0x1
00000000001e4608	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000001e460c	str	w0, [sp, #0x10]
00000000001e4610	ldrsb	w8, [sp, #0xa7]
00000000001e4614	tbz	w8, #0x1f, 0x1e4620
00000000001e4618	ldr	x0, [sp, #0x90]
00000000001e461c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e4620	add	x8, sp, #0x378
00000000001e4624	add	x27, x8, #0x10
00000000001e4628	ldr	x9, [sp, #0x380]
00000000001e462c	ldr	x8, [sp, #0x388]
00000000001e4630	ldr	w10, [sp, #0x10]
00000000001e4634	cbz	w10, 0x1e4654
00000000001e4638	cmp	x9, x8
00000000001e463c	b.hs	0x1e4670
00000000001e4640	mov	w10, #0x4
00000000001e4644	str	w10, [x9], #0x4
00000000001e4648	str	x9, [sp, #0x380]
00000000001e464c	mov	x10, x9
00000000001e4650	b	0x1e4760
00000000001e4654	cmp	x9, x8
00000000001e4658	b.hs	0x1e46c4
00000000001e465c	mov	w10, #0x4
00000000001e4660	str	w10, [x9], #0x4
00000000001e4664	str	x9, [sp, #0x380]
00000000001e4668	mov	x10, x9
00000000001e466c	b	0x1e4818
00000000001e4670	ldr	x0, [sp, #0x378]
00000000001e4674	sub	x10, x9, x0
00000000001e4678	asr	x20, x10, #2
00000000001e467c	add	x10, x20, #0x1
00000000001e4680	lsr	x11, x10, #62
00000000001e4684	cbnz	x11, 0x1e54ec
00000000001e4688	mov	x11, #0x7ffffffffffffffc
00000000001e468c	sub	x8, x8, x0
00000000001e4690	asr	x12, x8, #1
00000000001e4694	cmp	x12, x10
00000000001e4698	csel	x10, x12, x10, hi
00000000001e469c	cmp	x8, x11
00000000001e46a0	mov	x8, #0x3fffffffffffffff
00000000001e46a4	csel	x1, x10, x8, lo
00000000001e46a8	cbz	x1, 0x1e4718
00000000001e46ac	mov	x0, x27
00000000001e46b0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN2cs12CornerOrSideEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001e46b4	mov	x8, x0
00000000001e46b8	ldr	x9, [sp, #0x380]
00000000001e46bc	ldr	x0, [sp, #0x378]
00000000001e46c0	b	0x1e471c
00000000001e46c4	ldr	x0, [sp, #0x378]
00000000001e46c8	sub	x10, x9, x0
00000000001e46cc	asr	x20, x10, #2
00000000001e46d0	add	x10, x20, #0x1
00000000001e46d4	lsr	x11, x10, #62
00000000001e46d8	cbnz	x11, 0x1e54f8
00000000001e46dc	mov	x11, #0x7ffffffffffffffc
00000000001e46e0	sub	x8, x8, x0
00000000001e46e4	asr	x12, x8, #1
00000000001e46e8	cmp	x12, x10
00000000001e46ec	csel	x10, x12, x10, hi
00000000001e46f0	cmp	x8, x11
00000000001e46f4	mov	x8, #0x3fffffffffffffff
00000000001e46f8	csel	x1, x10, x8, lo
00000000001e46fc	cbz	x1, 0x1e47d0
00000000001e4700	mov	x0, x27
00000000001e4704	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN2cs12CornerOrSideEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001e4708	mov	x8, x0
00000000001e470c	ldr	x9, [sp, #0x380]
00000000001e4710	ldr	x0, [sp, #0x378]
00000000001e4714	b	0x1e47d4
00000000001e4718	mov	x8, #0x0
00000000001e471c	add	x11, x8, x20, lsl #2
00000000001e4720	add	x8, x8, x1, lsl #2
00000000001e4724	mov	w12, #0x4
00000000001e4728	mov	x10, x11
00000000001e472c	str	w12, [x10], #0x4
00000000001e4730	cmp	x9, x0
00000000001e4734	b.eq	0x1e4744
00000000001e4738	ldr	w12, [x9, #-0x4]!
00000000001e473c	str	w12, [x11, #-0x4]!
00000000001e4740	b	0x1e4730
00000000001e4744	str	x11, [sp, #0x378]
00000000001e4748	str	x10, [sp, #0x380]
00000000001e474c	str	x8, [sp, #0x388]
00000000001e4750	cbz	x0, 0x1e4760
00000000001e4754	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e4758	ldr	x10, [sp, #0x380]
00000000001e475c	ldr	x8, [sp, #0x388]
00000000001e4760	cmp	x10, x8
00000000001e4764	b.hs	0x1e477c
00000000001e4768	mov	w9, #0x3
00000000001e476c	str	w9, [x10], #0x4
00000000001e4770	str	x10, [sp, #0x380]
; ... (truncated 957 instructions)
```

### `CDChemicalProperty::AddTextDisplayPropertyBelow(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, CdSelection const&, StyledString<char>*, bool)`

- **符号原名**：`__ZN18CDChemicalProperty27AddTextDisplayPropertyBelowERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEERK11CdSelectionP12StyledStringIcEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：854 行

```asm
00000000001e12d8	stp	d11, d10, [sp, #-0x80]!
00000000001e12dc	stp	d9, d8, [sp, #0x10]
00000000001e12e0	stp	x28, x27, [sp, #0x20]
00000000001e12e4	stp	x26, x25, [sp, #0x30]
00000000001e12e8	stp	x24, x23, [sp, #0x40]
00000000001e12ec	stp	x22, x21, [sp, #0x50]
00000000001e12f0	stp	x20, x19, [sp, #0x60]
00000000001e12f4	stp	x29, x30, [sp, #0x70]
00000000001e12f8	add	x29, sp, #0x70
00000000001e12fc	sub	sp, sp, #0x280
00000000001e1300	mov	x22, x3
00000000001e1304	str	x2, [sp, #0x28]
00000000001e1308	mov	x25, x1
00000000001e130c	mov	x21, x0
00000000001e1310	stp	xzr, xzr, [x29, #-0x90]
00000000001e1314	stur	xzr, [x29, #-0x80]
00000000001e1318	sub	x8, x29, #0xa8
00000000001e131c	add	x8, x8, #0x8
00000000001e1320	stp	xzr, xzr, [x29, #-0xa0]
00000000001e1324	stur	x8, [x29, #-0xa8]
00000000001e1328	bl	__ZN28ChemicalPropertyValueFactory16GetSharedFactoryEv
00000000001e132c	sub	x19, x29, #0xc0
00000000001e1330	sub	x8, x29, #0xc0
00000000001e1334	mov	x1, x21
00000000001e1338	bl	__ZNK28ChemicalPropertyValueFactory33MakeChemicalPropertyValueForTypesERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEE
00000000001e133c	ldur	x20, [x29, #-0xc0]
00000000001e1340	add	x19, x19, #0x8
00000000001e1344	cmp	x20, x19
00000000001e1348	b.eq	0x1e1440
00000000001e134c	adrp	x21, 1228 ; 0x6ad000
00000000001e1350	add	x21, x21, #0xb00
00000000001e1354	adrp	x23, 1201 ; 0x692000
00000000001e1358	add	x23, x23, #0x960
00000000001e135c	ldr	x24, [x20, #0x28]
00000000001e1360	cbz	x24, 0x1e137c
00000000001e1364	mov	x0, x24
00000000001e1368	mov	x1, x21
00000000001e136c	mov	x2, x23
00000000001e1370	mov	x3, #0x0
00000000001e1374	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001e1378	cbnz	x0, 0x1e1408
00000000001e137c	ldr	x8, [x24]
00000000001e1380	ldr	x8, [x8, #0x18]
00000000001e1384	mov	x0, x24
00000000001e1388	blr	x8
00000000001e138c	cbz	w0, 0x1e13b8
00000000001e1390	ldr	x0, [x20, #0x28]
00000000001e1394	ldr	x8, [x0]
00000000001e1398	ldr	x8, [x8, #0x10]
00000000001e139c	blr	x8
00000000001e13a0	str	w0, [sp, #0x128]
00000000001e13a4	sub	x0, x29, #0xa8
00000000001e13a8	add	x1, sp, #0x128
00000000001e13ac	add	x2, sp, #0x128
00000000001e13b0	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e13b4	b	0x1e1408
00000000001e13b8	ldr	x8, [x20, #0x28]
00000000001e13bc	add	x1, x8, #0x40
00000000001e13c0	ldp	x24, x9, [x29, #-0x88]
00000000001e13c4	cmp	x24, x9
00000000001e13c8	b.eq	0x1e13e8
00000000001e13cc	ldrsb	w9, [x8, #0x57]
00000000001e13d0	tbnz	w9, #0x1f, 0x1e13f4
00000000001e13d4	ldr	q0, [x1]
00000000001e13d8	ldr	x8, [x1, #0x10]
00000000001e13dc	str	x8, [x24, #0x10]
00000000001e13e0	str	q0, [x24]
00000000001e13e4	b	0x1e1400
00000000001e13e8	sub	x0, x29, #0x90
00000000001e13ec	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000001e13f0	b	0x1e1408
00000000001e13f4	ldp	x1, x2, [x8, #0x40]
00000000001e13f8	mov	x0, x24
00000000001e13fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001e1400	add	x8, x24, #0x18
00000000001e1404	stur	x8, [x29, #-0x88]
00000000001e1408	ldr	x9, [x20, #0x8]
00000000001e140c	cbz	x9, 0x1e1420
00000000001e1410	mov	x8, x9
00000000001e1414	ldr	x9, [x9]
00000000001e1418	cbnz	x9, 0x1e1410
00000000001e141c	b	0x1e1434
00000000001e1420	ldr	x8, [x20, #0x10]
00000000001e1424	ldr	x9, [x8]
00000000001e1428	cmp	x9, x20
00000000001e142c	mov	x20, x8
00000000001e1430	b.ne	0x1e1420
00000000001e1434	mov	x20, x8
00000000001e1438	cmp	x8, x19
00000000001e143c	b.ne	0x1e135c
00000000001e1440	ldp	x8, x9, [x29, #-0x90]
00000000001e1444	cmp	x8, x9
00000000001e1448	b.eq	0x1e1560
00000000001e144c	add	x0, sp, #0x128
00000000001e1450	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001e1454	adrp	x1, 1089 ; 0x622000
00000000001e1458	add	x1, x1, #0xd06 ; literal pool for: "The following properties are not available and will not be displayed:"
00000000001e145c	add	x0, sp, #0x128
00000000001e1460	mov	w2, #0x45
00000000001e1464	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1468	ldp	x19, x8, [x29, #-0x90]
00000000001e146c	cmp	x19, x8
00000000001e1470	b.eq	0x1e14b8
00000000001e1474	adrp	x21, 1076 ; 0x615000
00000000001e1478	add	x21, x21, #0x774 ; literal pool for: " "
00000000001e147c	add	x0, sp, #0x128
00000000001e1480	mov	x1, x21
00000000001e1484	mov	w2, #0x1
00000000001e1488	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e148c	ldrb	w8, [x19, #0x17]
00000000001e1490	sxtb	w9, w8
00000000001e1494	ldp	x10, x11, [x19]
00000000001e1498	cmp	w9, #0x0
00000000001e149c	csel	x1, x10, x19, lt
00000000001e14a0	csel	x2, x11, x8, lt
00000000001e14a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e14a8	add	x19, x19, #0x18
00000000001e14ac	ldur	x8, [x29, #-0x88]
00000000001e14b0	cmp	x19, x8
00000000001e14b4	b.ne	0x1e147c
00000000001e14b8	adrp	x1, 1077 ; 0x616000
00000000001e14bc	add	x1, x1, #0x9d1 ; literal pool for: "."
00000000001e14c0	add	x19, sp, #0x128
00000000001e14c4	add	x0, sp, #0x128
00000000001e14c8	mov	w2, #0x1
00000000001e14cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e14d0	add	x21, x19, #0x8
00000000001e14d4	add	x8, sp, #0x30
00000000001e14d8	mov	x0, x21
00000000001e14dc	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001e14e0	ldr	x8, [x25, #0x10]
00000000001e14e4	ldr	x2, [x8, #0x8]
00000000001e14e8	add	x1, sp, #0x30
00000000001e14ec	mov	w0, #0x0
00000000001e14f0	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
00000000001e14f4	ldrsb	w8, [sp, #0x47]
00000000001e14f8	tbz	w8, #0x1f, 0x1e1504
00000000001e14fc	ldr	x0, [sp, #0x30]
00000000001e1500	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e1504	adrp	x19, 1177 ; 0x67a000
00000000001e1508	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001e150c	ldr	x8, [x19]
00000000001e1510	str	x8, [sp, #0x128]
00000000001e1514	ldr	x9, [x19, #0x18]
00000000001e1518	ldur	x8, [x8, #-0x18]
00000000001e151c	add	x20, sp, #0x128
00000000001e1520	str	x9, [x20, x8]
00000000001e1524	adrp	x8, 1177 ; 0x67a000
00000000001e1528	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001e152c	add	x8, x8, #0x10
00000000001e1530	str	x8, [sp, #0x130]
00000000001e1534	ldrsb	w8, [sp, #0x187]
00000000001e1538	tbz	w8, #0x1f, 0x1e1544
00000000001e153c	ldr	x0, [sp, #0x170]
00000000001e1540	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e1544	mov	x0, x21
00000000001e1548	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001e154c	add	x1, x19, #0x8
00000000001e1550	add	x0, sp, #0x128
00000000001e1554	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000001e1558	add	x0, x20, #0x70
00000000001e155c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001e1560	ldur	x8, [x29, #-0x98]
00000000001e1564	cbz	x8, 0x1e16e8
00000000001e1568	ldr	x8, [x25]
00000000001e156c	ldr	x8, [x8, #0x98]
00000000001e1570	mov	x0, x25
00000000001e1574	blr	x8
00000000001e1578	mov	x21, x0
00000000001e157c	mov	x0, x25
00000000001e1580	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
00000000001e1584	ldr	x1, [x25, #0xe8]
00000000001e1588	add	x19, sp, #0x110
00000000001e158c	add	x0, sp, #0x110
00000000001e1590	bl	__ZNSt3__13setIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e1594	add	x8, sp, #0xf8
00000000001e1598	add	x27, x8, #0x8
00000000001e159c	stp	xzr, xzr, [sp, #0x100]
00000000001e15a0	str	x27, [sp, #0xf8]
00000000001e15a4	ldr	x20, [sp, #0x110]
00000000001e15a8	add	x19, x19, #0x8
00000000001e15ac	cmp	x20, x19
00000000001e15b0	b.eq	0x1e1638
00000000001e15b4	ldr	x0, [x20, #0x20]
00000000001e15b8	str	x0, [sp, #0x128]
00000000001e15bc	ldrb	w8, [x0, #0xa0]
00000000001e15c0	cbz	w8, 0x1e1600
00000000001e15c4	bl	__ZNK18CDChemicalProperty11IsSupportedEv
00000000001e15c8	cbz	w0, 0x1e1600
00000000001e15cc	ldr	x0, [sp, #0x128]
00000000001e15d0	ldr	x8, [x0]
00000000001e15d4	ldr	x8, [x8, #0x60]
00000000001e15d8	mov	x1, x25
00000000001e15dc	blr	x8
00000000001e15e0	cbz	w0, 0x1e1600
00000000001e15e4	ldr	x0, [sp, #0x128]
00000000001e15e8	sub	x1, x29, #0xa8
00000000001e15ec	bl	__ZN18CDChemicalProperty16AddPropertyTypesERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEE
00000000001e15f0	add	x0, sp, #0xf8
00000000001e15f4	add	x1, sp, #0x128
00000000001e15f8	add	x2, sp, #0x128
00000000001e15fc	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001e1600	ldr	x9, [x20, #0x8]
00000000001e1604	cbz	x9, 0x1e1618
00000000001e1608	mov	x8, x9
00000000001e160c	ldr	x9, [x9]
00000000001e1610	cbnz	x9, 0x1e1608
00000000001e1614	b	0x1e162c
00000000001e1618	ldr	x8, [x20, #0x10]
00000000001e161c	ldr	x9, [x8]
00000000001e1620	cmp	x9, x20
00000000001e1624	mov	x20, x8
00000000001e1628	b.ne	0x1e1618
00000000001e162c	mov	x20, x8
00000000001e1630	cmp	x8, x19
00000000001e1634	b.ne	0x1e15b4
00000000001e1638	mov	x0, x25
00000000001e163c	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
00000000001e1640	ldr	x1, [x25, #0xa0]
00000000001e1644	add	x0, sp, #0xe0
00000000001e1648	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e164c	mov	x0, x25
00000000001e1650	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
00000000001e1654	ldr	x1, [x25, #0x98]
00000000001e1658	add	x0, sp, #0xc8
00000000001e165c	bl	__ZNSt3__13setIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e1660	ldr	x20, [sp, #0xe0]
00000000001e1664	add	x8, sp, #0xe0
00000000001e1668	add	x24, x8, #0x8
00000000001e166c	cmp	x20, x24
00000000001e1670	b.eq	0x1e16f4
00000000001e1674	add	x8, sp, #0xc8
00000000001e1678	add	x19, x8, #0x8
00000000001e167c	ldr	x0, [x20, #0x20]
00000000001e1680	ldr	x8, [x0]
00000000001e1684	ldr	x8, [x8, #0x38]
00000000001e1688	mov	w1, #0x1
00000000001e168c	blr	x8
00000000001e1690	cbz	x0, 0x1e16ac
00000000001e1694	str	x0, [sp, #0x30]
00000000001e1698	add	x0, sp, #0xc8
00000000001e169c	add	x1, sp, #0x30
00000000001e16a0	bl	__ZNKSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e16a4	cmp	x19, x0
00000000001e16a8	b.eq	0x1e16f0
00000000001e16ac	ldr	x9, [x20, #0x8]
00000000001e16b0	cbz	x9, 0x1e16c4
00000000001e16b4	mov	x8, x9
00000000001e16b8	ldr	x9, [x9]
00000000001e16bc	cbnz	x9, 0x1e16b4
; ... (truncated 604 instructions)
```

### `CDChemicalProperty::UpdateOnEditText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN18CDChemicalProperty16UpdateOnEditTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：587 行

```asm
00000000001e7bfc	stp	x28, x27, [sp, #-0x60]!
00000000001e7c00	stp	x26, x25, [sp, #0x10]
00000000001e7c04	stp	x24, x23, [sp, #0x20]
00000000001e7c08	stp	x22, x21, [sp, #0x30]
00000000001e7c0c	stp	x20, x19, [sp, #0x40]
00000000001e7c10	stp	x29, x30, [sp, #0x50]
00000000001e7c14	add	x29, sp, #0x50
00000000001e7c18	sub	sp, sp, #0x390
00000000001e7c1c	mov	x20, x3
00000000001e7c20	mov	x21, x2
00000000001e7c24	mov	x22, x1
00000000001e7c28	mov	x19, x0
00000000001e7c2c	ldrb	w8, [x1, #0x17]
00000000001e7c30	sxtb	w9, w8
00000000001e7c34	ldr	x10, [x1, #0x8]
00000000001e7c38	cmp	w9, #0x0
00000000001e7c3c	csel	x2, x10, x8, lt
00000000001e7c40	ldrb	w10, [x21, #0x17]
00000000001e7c44	sxtb	w9, w10
00000000001e7c48	ldr	x11, [x21, #0x8]
00000000001e7c4c	cmp	w9, #0x0
00000000001e7c50	csel	x10, x11, x10, lt
00000000001e7c54	cmp	x2, x10
00000000001e7c58	b.ne	0x1e7ca8
00000000001e7c5c	ldr	x10, [x21]
00000000001e7c60	cmp	w9, #0x0
00000000001e7c64	csel	x1, x10, x21, lt
00000000001e7c68	tbnz	w8, #0x7, 0x1e7c9c
00000000001e7c6c	cbz	x2, 0x1e836c
00000000001e7c70	sub	x8, x8, #0x1
00000000001e7c74	mov	x9, x22
00000000001e7c78	ldrb	w10, [x9], #0x1
00000000001e7c7c	ldrb	w11, [x1], #0x1
00000000001e7c80	cmp	w10, w11
00000000001e7c84	ccmp	x8, #0x0, #0x4, eq
00000000001e7c88	sub	x8, x8, #0x1
00000000001e7c8c	b.ne	0x1e7c78
00000000001e7c90	cmp	w10, w11
00000000001e7c94	b.ne	0x1e7ca8
00000000001e7c98	b	0x1e836c
00000000001e7c9c	ldr	x0, [x22]
00000000001e7ca0	bl	0x575e84 ; symbol stub for: _memcmp
00000000001e7ca4	cbz	w0, 0x1e836c
00000000001e7ca8	mov	w8, #0x1
00000000001e7cac	sturb	w8, [x29, #-0x61]
00000000001e7cb0	mov	w8, #0xd
00000000001e7cb4	sturh	w8, [x29, #-0x78]
00000000001e7cb8	add	x0, sp, #0x290
00000000001e7cbc	mov	x1, x22
00000000001e7cc0	mov	x2, #0x0
00000000001e7cc4	mov	w3, #0x2
00000000001e7cc8	bl	0x5741ec ; symbol stub for: __ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000001e7ccc	add	x0, sp, #0x290
00000000001e7cd0	sub	x1, x29, #0x78
00000000001e7cd4	bl	0x5741bc ; symbol stub for: __ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001e7cd8	str	xzr, [sp, #0x280]
00000000001e7cdc	str	xzr, [sp, #0x278]
00000000001e7ce0	str	xzr, [sp, #0x288]
00000000001e7ce4	add	x0, sp, #0x1a0
00000000001e7ce8	mov	x1, x21
00000000001e7cec	mov	x2, #0x0
00000000001e7cf0	mov	w3, #0x2
00000000001e7cf4	bl	0x5741ec ; symbol stub for: __ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000001e7cf8	add	x0, sp, #0x1a0
00000000001e7cfc	sub	x1, x29, #0x78
00000000001e7d00	bl	0x5741bc ; symbol stub for: __ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001e7d04	mov	x21, #0x0
00000000001e7d08	add	x25, sp, #0x140
00000000001e7d0c	stp	xzr, xzr, [sp, #0x188]
00000000001e7d10	str	xzr, [sp, #0x198]
00000000001e7d14	add	x0, sp, #0x290
00000000001e7d18	add	x1, sp, #0x188
00000000001e7d1c	mov	x2, #0x0
00000000001e7d20	mov	x3, #0x0
00000000001e7d24	bl	0x5741d4 ; symbol stub for: __ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000001e7d28	tbz	w0, #0x0, 0x1e7d38
00000000001e7d2c	add	x21, x21, #0x1
00000000001e7d30	b	0x1e7d14
00000000001e7d34	sub	x21, x21, #0x1
00000000001e7d38	add	x0, sp, #0x1a0
00000000001e7d3c	add	x1, sp, #0x278
00000000001e7d40	mov	x2, #0x0
00000000001e7d44	mov	x3, #0x0
00000000001e7d48	bl	0x5741d4 ; symbol stub for: __ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000001e7d4c	cbnz	w0, 0x1e7d34
00000000001e7d50	cbz	x21, 0x1e7d9c
00000000001e7d54	ldrb	w8, [x19, #0xa0]
00000000001e7d58	cbz	w8, 0x1e7d9c
00000000001e7d5c	cbz	w20, 0x1e7d9c
00000000001e7d60	adrp	x1, 1083 ; 0x622000
00000000001e7d64	add	x1, x1, #0xbc6 ; literal pool for: "This change to the text has caused auto-updating to be disabled."
00000000001e7d68	add	x0, sp, #0x50
00000000001e7d6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e7d70	add	x1, sp, #0x50
00000000001e7d74	mov	w0, #0x2
00000000001e7d78	mov	x2, #0x0
00000000001e7d7c	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
00000000001e7d80	ldrsb	w8, [sp, #0x67]
00000000001e7d84	tbz	w8, #0x1f, 0x1e7d90
00000000001e7d88	ldr	x0, [sp, #0x50]
00000000001e7d8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e7d90	mov	x0, x19
00000000001e7d94	bl	__ZN18CDChemicalProperty10DeactivateEv
00000000001e7d98	b	0x1e832c
00000000001e7d9c	add	x0, sp, #0x1a0
00000000001e7da0	mov	w1, #0x0
00000000001e7da4	bl	0x5741e0 ; symbol stub for: __ZN2cs11csTokenizer9SetCursorEi
00000000001e7da8	adrp	x1, 1069 ; 0x614000
00000000001e7dac	add	x1, x1, #0xcff ; literal pool for: ""
00000000001e7db0	add	x0, sp, #0x188
00000000001e7db4	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001e7db8	stp	xzr, xzr, [sp, #0x170]
00000000001e7dbc	str	xzr, [sp, #0x180]
00000000001e7dc0	ldr	x21, [x19, #0xa8]
00000000001e7dc4	add	x27, x19, #0xb0
00000000001e7dc8	cmp	x21, x27
00000000001e7dcc	b.eq	0x1e832c
00000000001e7dd0	add	x8, sp, #0x170
00000000001e7dd4	add	x8, x8, #0x10
00000000001e7dd8	str	x8, [sp]
00000000001e7ddc	add	x28, sp, #0x158
00000000001e7de0	adrp	x22, 1083 ; 0x622000
00000000001e7de4	add	x22, x22, #0xc07 ; literal pool for: "ComponentID"
00000000001e7de8	ldr	w1, [x21, #0x1c]
00000000001e7dec	mov	x0, x19
00000000001e7df0	bl	__ZN18CDChemicalProperty22GetPropertyValueByTypeE23CDXChemicalPropertyType
00000000001e7df4	ldr	x8, [x0]
00000000001e7df8	ldr	x8, [x8, #0x18]
00000000001e7dfc	blr	x8
00000000001e7e00	cbz	w0, 0x1e82b4
00000000001e7e04	add	x0, sp, #0x1a0
00000000001e7e08	add	x1, sp, #0x188
00000000001e7e0c	mov	x2, #0x0
00000000001e7e10	mov	x3, #0x0
00000000001e7e14	bl	0x5741d4 ; symbol stub for: __ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000001e7e18	cbz	w0, 0x1e82ec
00000000001e7e1c	ldr	w1, [x21, #0x1c]
00000000001e7e20	cmp	w1, #0x16
00000000001e7e24	b.ne	0x1e7e6c
00000000001e7e28	mov	w8, #0x1
00000000001e7e2c	strb	w8, [x19, #0x60]
00000000001e7e30	mov	x0, x19
00000000001e7e34	bl	__ZN12_GLOBAL__N_111GetFragmentEP18CDChemicalProperty
00000000001e7e38	mov	x23, x0
00000000001e7e3c	cbz	x0, 0x1e82b4
00000000001e7e40	add	x8, sp, #0x158
00000000001e7e44	mov	x0, x23
00000000001e7e48	bl	__ZN10CDFragment16GetCanonicalCodeEv
00000000001e7e4c	ldrsb	w8, [sp, #0x19f]
00000000001e7e50	tbnz	w8, #0x1f, 0x1e7edc
00000000001e7e54	add	x8, sp, #0x89
00000000001e7e58	ldur	q0, [x8, #0xff]
00000000001e7e5c	str	q0, [x25]
00000000001e7e60	ldr	x8, [sp, #0x198]
00000000001e7e64	str	x8, [sp, #0x150]
00000000001e7e68	b	0x1e7ee8
00000000001e7e6c	mov	x0, x19
00000000001e7e70	bl	__ZN18CDChemicalProperty22GetPropertyValueByTypeE23CDXChemicalPropertyType
00000000001e7e74	mov	x23, x0
00000000001e7e78	add	x0, x0, #0x10
00000000001e7e7c	add	x8, sp, #0x158
00000000001e7e80	bl	__ZNK17StyledCaptionText7GetTextEv
00000000001e7e84	add	x8, sp, #0x140
00000000001e7e88	add	x1, sp, #0x188
00000000001e7e8c	add	x2, sp, #0x158
00000000001e7e90	mov	x0, x19
00000000001e7e94	bl	__ZN18CDChemicalProperty21GetPropNameFromStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001e7e98	add	x1, sp, #0x140
00000000001e7e9c	mov	x0, x23
00000000001e7ea0	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001e7ea4	ldr	w23, [x23, #0x58]
00000000001e7ea8	ldr	x24, [x19, #0xe0]
00000000001e7eac	add	x0, sp, #0x50
00000000001e7eb0	add	x1, sp, #0x140
00000000001e7eb4	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001e7eb8	ldr	x8, [x24]
00000000001e7ebc	ldr	x8, [x8, #0x58]
00000000001e7ec0	add	x2, sp, #0x50
00000000001e7ec4	mov	x0, x24
00000000001e7ec8	mov	x1, x23
00000000001e7ecc	blr	x8
00000000001e7ed0	add	x0, sp, #0x50
00000000001e7ed4	bl	__ZN9CDVariantD1Ev
00000000001e7ed8	b	0x1e8294
00000000001e7edc	ldp	x1, x2, [sp, #0x188]
00000000001e7ee0	add	x0, sp, #0x140
00000000001e7ee4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001e7ee8	ldr	x8, [x23]
00000000001e7eec	ldr	x8, [x8, #0x50]
00000000001e7ef0	mov	x0, x23
00000000001e7ef4	mov	w1, #0xc0c
00000000001e7ef8	blr	x8
00000000001e7efc	add	x8, sp, #0x128
00000000001e7f00	bl	__ZNK9CDVariant8AsStringEv
00000000001e7f04	add	x0, sp, #0x50
00000000001e7f08	add	x1, sp, #0x128
00000000001e7f0c	mov	x2, #0x0
00000000001e7f10	mov	w3, #0x2
00000000001e7f14	bl	0x5741ec ; symbol stub for: __ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000001e7f18	add	x0, sp, #0x38
00000000001e7f1c	adrp	x1, 1071 ; 0x616000
00000000001e7f20	add	x1, x1, #0xf40 ; literal pool for: "#"
00000000001e7f24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e7f28	add	x0, sp, #0x50
00000000001e7f2c	add	x1, sp, #0x38
00000000001e7f30	bl	0x5741bc ; symbol stub for: __ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001e7f34	ldrsb	w8, [sp, #0x4f]
00000000001e7f38	tbz	w8, #0x1f, 0x1e7f44
00000000001e7f3c	ldr	x0, [sp, #0x38]
00000000001e7f40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e7f44	stp	xzr, xzr, [sp, #0x38]
00000000001e7f48	str	xzr, [sp, #0x48]
00000000001e7f4c	stp	xzr, xzr, [sp, #0x20]
00000000001e7f50	str	xzr, [sp, #0x30]
00000000001e7f54	add	x0, sp, #0x50
00000000001e7f58	add	x1, sp, #0x38
00000000001e7f5c	mov	x2, #0x0
00000000001e7f60	mov	x3, #0x0
00000000001e7f64	bl	0x5741d4 ; symbol stub for: __ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000001e7f68	cbz	w0, 0x1e7fb8
00000000001e7f6c	add	x0, sp, #0x50
00000000001e7f70	add	x1, sp, #0x20
00000000001e7f74	mov	x2, #0x0
00000000001e7f78	mov	x3, #0x0
00000000001e7f7c	bl	0x5741d4 ; symbol stub for: __ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000001e7f80	cbz	w0, 0x1e7fb8
00000000001e7f84	ldrsb	w8, [sp, #0x4f]
00000000001e7f88	ldr	x9, [sp, #0x38]
00000000001e7f8c	cmp	w8, #0x0
00000000001e7f90	add	x8, sp, #0x38
00000000001e7f94	csel	x8, x9, x8, lt
00000000001e7f98	ldrb	w8, [x8]
00000000001e7f9c	ldrsb	w9, [sp, #0x37]
00000000001e7fa0	ldr	x10, [sp, #0x20]
00000000001e7fa4	cmp	w9, #0x0
00000000001e7fa8	add	x9, sp, #0x20
00000000001e7fac	csel	x9, x10, x9, lt
00000000001e7fb0	ldrb	w9, [x9]
00000000001e7fb4	b	0x1e7fc0
00000000001e7fb8	mov	w9, #0x29
00000000001e7fbc	mov	w8, #0x28
00000000001e7fc0	sxtb	w1, w8
00000000001e7fc4	sxtb	w2, w9
00000000001e7fc8	add	x0, sp, #0x140
00000000001e7fcc	bl	0x5742a0 ; symbol stub for: __ZN2cs15UnencloseStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEcc
00000000001e7fd0	ldr	x8, [x23]
00000000001e7fd4	ldr	x8, [x8, #0x50]
00000000001e7fd8	mov	x0, x23
00000000001e7fdc	mov	w1, #0xc09
00000000001e7fe0	blr	x8
; ... (truncated 337 instructions)
```

### `CDChemicalProperty::UpdateProperty(CDObjectSet<CDObject> const&, bool, bool)`

- **符号原名**：`__ZN18CDChemicalProperty14UpdatePropertyERK11CDObjectSetI8CDObjectEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：543 行

```asm
00000000001e2030	stp	x28, x27, [sp, #-0x60]!
00000000001e2034	stp	x26, x25, [sp, #0x10]
00000000001e2038	stp	x24, x23, [sp, #0x20]
00000000001e203c	stp	x22, x21, [sp, #0x30]
00000000001e2040	stp	x20, x19, [sp, #0x40]
00000000001e2044	stp	x29, x30, [sp, #0x50]
00000000001e2048	add	x29, sp, #0x50
00000000001e204c	sub	sp, sp, #0x340
00000000001e2050	cbz	x0, 0x1e2060
00000000001e2054	mov	x21, x0
00000000001e2058	ldrb	w8, [x0, #0xa1]
00000000001e205c	cbz	w8, 0x1e2088
00000000001e2060	mov	w23, #0x0
00000000001e2064	mov	x0, x23
00000000001e2068	add	sp, sp, #0x340
00000000001e206c	ldp	x29, x30, [sp, #0x50]
00000000001e2070	ldp	x20, x19, [sp, #0x40]
00000000001e2074	ldp	x22, x21, [sp, #0x30]
00000000001e2078	ldp	x24, x23, [sp, #0x20]
00000000001e207c	ldp	x26, x25, [sp, #0x10]
00000000001e2080	ldp	x28, x27, [sp], #0x60
00000000001e2084	ret
00000000001e2088	ldr	x22, [x21, #0xe0]
00000000001e208c	cbz	x22, 0x1e2060
00000000001e2090	mov	x19, x3
00000000001e2094	mov	x20, x2
00000000001e2098	mov	x23, x1
00000000001e209c	ldr	x0, [x22, #0x70]
00000000001e20a0	bl	__ZNK4Page20GetEditingTextObjectEv
00000000001e20a4	cmp	x22, x0
00000000001e20a8	b.eq	0x1e2060
00000000001e20ac	ldr	x8, [x21, #0xe0]
00000000001e20b0	ldr	x8, [x8, #0x70]
00000000001e20b4	mov	w9, #0x162c
00000000001e20b8	ldrb	w8, [x8, x9]
00000000001e20bc	cbnz	w8, 0x1e2060
00000000001e20c0	tbz	w19, #0x0, 0x1e20dc
00000000001e20c4	mov	x0, x21
00000000001e20c8	bl	__ZNK18CDChemicalProperty11IsSupportedEv
00000000001e20cc	tbz	w0, #0x0, 0x1e24b8
00000000001e20d0	ldrb	w8, [x21, #0xa0]
00000000001e20d4	cbnz	w8, 0x1e20f0
00000000001e20d8	b	0x1e2060
00000000001e20dc	ldrb	w8, [x21, #0xa0]
00000000001e20e0	cbz	w8, 0x1e2060
00000000001e20e4	mov	x0, x21
00000000001e20e8	bl	__ZNK18CDChemicalProperty11IsSupportedEv
00000000001e20ec	tbz	w0, #0x0, 0x1e24b8
00000000001e20f0	stp	xzr, xzr, [x29, #-0x78]
00000000001e20f4	stur	xzr, [x29, #-0x68]
00000000001e20f8	sub	x8, x29, #0x90
00000000001e20fc	add	x8, x8, #0x8
00000000001e2100	stp	xzr, xzr, [x29, #-0x88]
00000000001e2104	stur	x8, [x29, #-0x90]
00000000001e2108	mov	x24, x23
00000000001e210c	ldr	x27, [x24], #0x8
00000000001e2110	cmp	x27, x24
00000000001e2114	b.eq	0x1e2230
00000000001e2118	sub	x8, x29, #0x78
00000000001e211c	add	x22, x8, #0x10
00000000001e2120	ldr	x25, [x27, #0x20]
00000000001e2124	mov	x0, x25
00000000001e2128	bl	__ZNK8CDObject19GetChemicalPropertyEv
00000000001e212c	mov	x26, x0
00000000001e2130	cbz	x0, 0x1e21d8
00000000001e2134	ldp	x8, x9, [x29, #-0x70]
00000000001e2138	cmp	x8, x9
00000000001e213c	b.eq	0x1e214c
00000000001e2140	str	x26, [x8], #0x8
00000000001e2144	stur	x8, [x29, #-0x70]
00000000001e2148	b	0x1e21d8
00000000001e214c	ldur	x9, [x29, #-0x78]
00000000001e2150	sub	x8, x8, x9
00000000001e2154	asr	x28, x8, #3
00000000001e2158	add	x9, x28, #0x1
00000000001e215c	lsr	x10, x9, #61
00000000001e2160	cbnz	x10, 0x1e27b8
00000000001e2164	asr	x10, x8, #2
00000000001e2168	cmp	x10, x9
00000000001e216c	csel	x9, x10, x9, hi
00000000001e2170	mov	x10, #0x7ffffffffffffff8
00000000001e2174	cmp	x8, x10
00000000001e2178	mov	x8, #0x1fffffffffffffff
00000000001e217c	csel	x1, x9, x8, lo
00000000001e2180	cbz	x1, 0x1e2190
00000000001e2184	mov	x0, x22
00000000001e2188	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP18CDChemicalPropertyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001e218c	b	0x1e2194
00000000001e2190	mov	x0, #0x0
00000000001e2194	add	x9, x0, x28, lsl #3
00000000001e2198	mov	x10, x9
00000000001e219c	str	x26, [x10], #0x8
00000000001e21a0	ldp	x11, x8, [x29, #-0x78]
00000000001e21a4	cmp	x8, x11
00000000001e21a8	b.eq	0x1e21c0
00000000001e21ac	ldr	x12, [x8, #-0x8]!
00000000001e21b0	str	x12, [x9, #-0x8]!
00000000001e21b4	cmp	x8, x11
00000000001e21b8	b.ne	0x1e21ac
00000000001e21bc	ldur	x8, [x29, #-0x78]
00000000001e21c0	add	x11, x0, x1, lsl #3
00000000001e21c4	stp	x9, x10, [x29, #-0x78]
00000000001e21c8	stur	x11, [x29, #-0x68]
00000000001e21cc	cbz	x8, 0x1e21d8
00000000001e21d0	mov	x0, x8
00000000001e21d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e21d8	mov	x0, x25
00000000001e21dc	bl	__ZNK8CDObject11GetFragmentEv
00000000001e21e0	cbz	x0, 0x1e21f8
00000000001e21e4	str	x0, [sp, #0x60]
00000000001e21e8	sub	x0, x29, #0x90
00000000001e21ec	add	x1, sp, #0x60
00000000001e21f0	add	x2, sp, #0x60
00000000001e21f4	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001e21f8	ldr	x9, [x27, #0x8]
00000000001e21fc	cbz	x9, 0x1e2210
00000000001e2200	mov	x8, x9
00000000001e2204	ldr	x9, [x9]
00000000001e2208	cbnz	x9, 0x1e2200
00000000001e220c	b	0x1e2224
00000000001e2210	ldr	x8, [x27, #0x10]
00000000001e2214	ldr	x9, [x8]
00000000001e2218	cmp	x9, x27
00000000001e221c	mov	x27, x8
00000000001e2220	b.ne	0x1e2210
00000000001e2224	mov	x27, x8
00000000001e2228	cmp	x8, x24
00000000001e222c	b.ne	0x1e2120
00000000001e2230	ldr	w8, [x21, #0x68]
00000000001e2234	cmp	w8, #0x1
00000000001e2238	b.le	0x1e226c
00000000001e223c	ldp	x9, x8, [x29, #-0x78]
00000000001e2240	cmp	x9, x8
00000000001e2244	b.eq	0x1e226c
00000000001e2248	ldr	x10, [x9]
00000000001e224c	cmp	x10, x21
00000000001e2250	b.eq	0x1e2264
00000000001e2254	add	x9, x9, #0x8
00000000001e2258	cmp	x9, x8
00000000001e225c	b.ne	0x1e2248
00000000001e2260	mov	x9, x8
00000000001e2264	cmp	x9, x8
00000000001e2268	b.eq	0x1e27b0
00000000001e226c	sub	x8, x29, #0xa8
00000000001e2270	stp	xzr, xzr, [x29, #-0xa0]
00000000001e2274	add	x27, x8, #0x8
00000000001e2278	stp	xzr, x27, [x29, #-0xb0]
00000000001e227c	sub	x8, x29, #0xc0
00000000001e2280	add	x28, x8, #0x8
00000000001e2284	stp	x28, xzr, [x29, #-0xc0]
00000000001e2288	sub	x8, x29, #0xd8
00000000001e228c	add	x22, x8, #0x8
00000000001e2290	stp	xzr, xzr, [x29, #-0xd0]
00000000001e2294	add	x26, x21, #0x10
00000000001e2298	stur	x22, [x29, #-0xd8]
00000000001e229c	sub	x0, x29, #0xd8
00000000001e22a0	mov	x1, x26
00000000001e22a4	bl	__ZN11CDObjectSetI10CDFragmentE5UnionERKS_I8CDObjectE
00000000001e22a8	sub	x0, x29, #0xd8
00000000001e22ac	sub	x1, x29, #0x90
00000000001e22b0	bl	__ZN5CDSetI10CDFragment16CDInstanceIDLessIS0_EE12IntersectionERKS3_
00000000001e22b4	ldur	x8, [x29, #-0xc8]
00000000001e22b8	cbz	x8, 0x1e2344
00000000001e22bc	ldur	x25, [x29, #-0xd8]
00000000001e22c0	cmp	x25, x22
00000000001e22c4	b.eq	0x1e230c
00000000001e22c8	ldr	x0, [x25, #0x20]
00000000001e22cc	sub	x1, x29, #0xc0
00000000001e22d0	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
00000000001e22d4	ldr	x9, [x25, #0x8]
00000000001e22d8	cbz	x9, 0x1e22ec
00000000001e22dc	mov	x8, x9
00000000001e22e0	ldr	x9, [x9]
00000000001e22e4	cbnz	x9, 0x1e22dc
00000000001e22e8	b	0x1e2300
00000000001e22ec	ldr	x8, [x25, #0x10]
00000000001e22f0	ldr	x9, [x8]
00000000001e22f4	cmp	x9, x25
00000000001e22f8	mov	x25, x8
00000000001e22fc	b.ne	0x1e22ec
00000000001e2300	mov	x25, x8
00000000001e2304	cmp	x8, x22
00000000001e2308	b.ne	0x1e22c8
00000000001e230c	ldur	x8, [x29, #-0xb0]
00000000001e2310	cbz	x8, 0x1e2344
00000000001e2314	ldr	x8, [x21, #0xd8]
00000000001e2318	add	x0, x8, #0x518
00000000001e231c	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000001e2320	add	x8, sp, #0x60
00000000001e2324	sub	x1, x29, #0xc0
00000000001e2328	bl	__ZNK15BracketAnalyzer30GetEnclosingBracketsAndChargesERK11CDObjectSetI8CDObjectE
00000000001e232c	sub	x0, x29, #0xc0
00000000001e2330	add	x1, sp, #0x60
00000000001e2334	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000001e2338	ldr	x1, [sp, #0x68]
00000000001e233c	add	x0, sp, #0x60
00000000001e2340	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e2344	str	x28, [sp, #0x18]
00000000001e2348	ldr	w28, [x21, #0x68]
00000000001e234c	sub	x8, x29, #0xc0
00000000001e2350	cmp	x8, x23
00000000001e2354	b.eq	0x1e2370
00000000001e2358	ldur	x8, [x29, #-0xb0]
00000000001e235c	cbnz	x8, 0x1e2370
00000000001e2360	ldr	x1, [x23]
00000000001e2364	sub	x0, x29, #0xc0
00000000001e2368	mov	x2, x24
00000000001e236c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000001e2370	mov	x8, x21
00000000001e2374	ldr	x1, [x8, #0xd8]!
00000000001e2378	stp	x8, x27, [sp, #0x8]
00000000001e237c	add	x0, sp, #0x60
00000000001e2380	str	x26, [sp]
00000000001e2384	mov	x2, x26
00000000001e2388	mov	w3, #0x0
00000000001e238c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001e2390	ldr	x27, [x21, #0x10]
00000000001e2394	add	x22, x21, #0x18
00000000001e2398	cmp	x27, x22
00000000001e239c	b.eq	0x1e24dc
00000000001e23a0	mov	w26, #0x0
00000000001e23a4	add	x8, sp, #0x60
00000000001e23a8	add	x9, x8, #0x238
00000000001e23ac	str	x9, [sp, #0x20]
00000000001e23b0	add	x25, x8, #0x240
00000000001e23b4	tbz	w26, #0x0, 0x1e23c0
00000000001e23b8	mov	w26, #0x1
00000000001e23bc	b	0x1e23e8
00000000001e23c0	ldr	x8, [x27, #0x20]
00000000001e23c4	str	x8, [sp, #0x28]
00000000001e23c8	cbz	x8, 0x1e23e4
00000000001e23cc	add	x1, sp, #0x28
00000000001e23d0	mov	x0, x23
00000000001e23d4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e23d8	cmp	x24, x0
00000000001e23dc	cset	w26, ne
00000000001e23e0	b	0x1e23e8
00000000001e23e4	mov	w26, #0x0
00000000001e23e8	cmp	w28, #0x1
00000000001e23ec	b.gt	0x1e2410
00000000001e23f0	ldr	x8, [x27, #0x20]
00000000001e23f4	str	x8, [sp, #0x28]
00000000001e23f8	cbz	x8, 0x1e2454
00000000001e23fc	add	x1, sp, #0x28
00000000001e2400	mov	x0, x23
00000000001e2404	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e2408	cmp	x24, x0
00000000001e240c	b.eq	0x1e2490
00000000001e2410	ldr	x8, [x27, #0x20]
00000000001e2414	cbz	x8, 0x1e2454
; ... (truncated 293 instructions)
```

### `CDChemicalProperty::GetImpliedConnectionTypeFromName() const`

- **符号原名**：`__ZNK18CDChemicalProperty32GetImpliedConnectionTypeFromNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：477 行

```asm
00000000001e9910	sub	sp, sp, #0x80
00000000001e9914	stp	x22, x21, [sp, #0x50]
00000000001e9918	stp	x20, x19, [sp, #0x60]
00000000001e991c	stp	x29, x30, [sp, #0x70]
00000000001e9920	add	x29, sp, #0x70
00000000001e9924	mov	x20, x0
00000000001e9928	add	x19, x0, #0xe8
00000000001e992c	ldrsb	w9, [x0, #0xff]
00000000001e9930	tbnz	w9, #0x1f, 0x1e9944
00000000001e9934	mov	x8, x19
00000000001e9938	cmp	w9, #0x7
00000000001e993c	b.eq	0x1e9954
00000000001e9940	b	0x1e997c
00000000001e9944	ldr	x8, [x20, #0xf0]
00000000001e9948	cmp	x8, #0x7
00000000001e994c	b.ne	0x1e997c
00000000001e9950	ldr	x8, [x19]
00000000001e9954	ldr	w9, [x8]
00000000001e9958	mov	w10, #0x6552
00000000001e995c	movk	w10, #0x6973, lsl #16
00000000001e9960	eor	w9, w9, w10
00000000001e9964	ldur	w8, [x8, #0x3]
00000000001e9968	mov	w10, #0x6469
00000000001e996c	movk	w10, #0x6575, lsl #16
00000000001e9970	eor	w8, w8, w10
00000000001e9974	orr	w8, w9, w8
00000000001e9978	cbz	w8, 0x1e9b90
00000000001e997c	adrp	x1, 1070 ; 0x617000
00000000001e9980	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e9984	add	x0, sp, #0x18
00000000001e9988	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e998c	adrp	x1, 1081 ; 0x622000
00000000001e9990	add	x1, x1, #0xcf7 ; literal pool for: "UnlinkedBranch"
00000000001e9994	mov	x21, sp
00000000001e9998	mov	x0, sp
00000000001e999c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e99a0	ldrb	w8, [sp, #0x17]
00000000001e99a4	sxtb	w9, w8
00000000001e99a8	ldp	x10, x11, [sp]
00000000001e99ac	cmp	w9, #0x0
00000000001e99b0	csel	x1, x10, x21, lt
00000000001e99b4	csel	x2, x11, x8, lt
00000000001e99b8	add	x0, sp, #0x18
00000000001e99bc	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e99c0	ldr	x8, [x0, #0x10]
00000000001e99c4	str	x8, [sp, #0x40]
00000000001e99c8	ldr	q0, [x0]
00000000001e99cc	str	q0, [sp, #0x30]
00000000001e99d0	stp	xzr, xzr, [x0, #0x8]
00000000001e99d4	str	xzr, [x0]
00000000001e99d8	ldrb	w8, [x20, #0xff]
00000000001e99dc	sxtb	w9, w8
00000000001e99e0	ldr	x10, [x20, #0xf0]
00000000001e99e4	cmp	w9, #0x0
00000000001e99e8	csel	x2, x10, x8, lt
00000000001e99ec	ldrb	w9, [sp, #0x47]
00000000001e99f0	sxtb	w21, w9
00000000001e99f4	ldr	x10, [sp, #0x38]
00000000001e99f8	cmp	w21, #0x0
00000000001e99fc	csel	x9, x10, x9, lt
00000000001e9a00	cmp	x2, x9
00000000001e9a04	b.ne	0x1e9a6c
00000000001e9a08	ldr	x9, [sp, #0x30]
00000000001e9a0c	cmp	w21, #0x0
00000000001e9a10	add	x10, sp, #0x30
00000000001e9a14	csel	x1, x9, x10, lt
00000000001e9a18	tbnz	w8, #0x7, 0x1e9b98
00000000001e9a1c	cbz	x2, 0x1e9cc0
00000000001e9a20	sub	x8, x8, #0x1
00000000001e9a24	mov	x9, x19
00000000001e9a28	ldrb	w10, [x9], #0x1
00000000001e9a2c	ldrb	w11, [x1], #0x1
00000000001e9a30	cmp	w10, w11
00000000001e9a34	cset	w22, eq
00000000001e9a38	ccmp	x8, #0x0, #0x4, eq
00000000001e9a3c	sub	x8, x8, #0x1
00000000001e9a40	b.ne	0x1e9a28
00000000001e9a44	tbnz	w21, #0x1f, 0x1e9a74
00000000001e9a48	ldrsb	w8, [sp, #0x17]
00000000001e9a4c	tbz	w8, #0x1f, 0x1e9a58
00000000001e9a50	ldr	x0, [sp]
00000000001e9a54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9a58	ldrsb	w8, [sp, #0x2f]
00000000001e9a5c	tbnz	w8, #0x1f, 0x1e9a80
00000000001e9a60	tbz	w22, #0x0, 0x1e9a8c
00000000001e9a64	mov	w0, #0xc
00000000001e9a68	b	0x1ea014
00000000001e9a6c	mov	w22, #0x0
00000000001e9a70	tbz	w21, #0x1f, 0x1e9a48
00000000001e9a74	ldr	x0, [sp, #0x30]
00000000001e9a78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9a7c	b	0x1e9a48
00000000001e9a80	ldr	x0, [sp, #0x18]
00000000001e9a84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9a88	tbnz	w22, #0x0, 0x1e9a64
00000000001e9a8c	adrp	x1, 1070 ; 0x617000
00000000001e9a90	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e9a94	add	x0, sp, #0x18
00000000001e9a98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9a9c	adrp	x1, 1081 ; 0x622000
00000000001e9aa0	add	x1, x1, #0xcee ; literal pool for: "Terminus"
00000000001e9aa4	mov	x21, sp
00000000001e9aa8	mov	x0, sp
00000000001e9aac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9ab0	ldrb	w8, [sp, #0x17]
00000000001e9ab4	sxtb	w9, w8
00000000001e9ab8	ldp	x10, x11, [sp]
00000000001e9abc	cmp	w9, #0x0
00000000001e9ac0	csel	x1, x10, x21, lt
00000000001e9ac4	csel	x2, x11, x8, lt
00000000001e9ac8	add	x0, sp, #0x18
00000000001e9acc	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e9ad0	ldr	x8, [x0, #0x10]
00000000001e9ad4	str	x8, [sp, #0x40]
00000000001e9ad8	ldr	q0, [x0]
00000000001e9adc	str	q0, [sp, #0x30]
00000000001e9ae0	stp	xzr, xzr, [x0, #0x8]
00000000001e9ae4	str	xzr, [x0]
00000000001e9ae8	ldrb	w8, [x20, #0xff]
00000000001e9aec	sxtb	w9, w8
00000000001e9af0	ldr	x10, [x20, #0xf0]
00000000001e9af4	cmp	w9, #0x0
00000000001e9af8	csel	x2, x10, x8, lt
00000000001e9afc	ldrb	w9, [sp, #0x47]
00000000001e9b00	sxtb	w21, w9
00000000001e9b04	ldr	x10, [sp, #0x38]
00000000001e9b08	cmp	w21, #0x0
00000000001e9b0c	csel	x9, x10, x9, lt
00000000001e9b10	cmp	x2, x9
00000000001e9b14	b.ne	0x1e9b7c
00000000001e9b18	ldr	x9, [sp, #0x30]
00000000001e9b1c	cmp	w21, #0x0
00000000001e9b20	add	x10, sp, #0x30
00000000001e9b24	csel	x1, x9, x10, lt
00000000001e9b28	tbnz	w8, #0x7, 0x1e9ccc
00000000001e9b2c	cbz	x2, 0x1e9dc4
00000000001e9b30	sub	x8, x8, #0x1
00000000001e9b34	mov	x9, x19
00000000001e9b38	ldrb	w10, [x9], #0x1
00000000001e9b3c	ldrb	w11, [x1], #0x1
00000000001e9b40	cmp	w10, w11
00000000001e9b44	cset	w22, eq
00000000001e9b48	ccmp	x8, #0x0, #0x4, eq
00000000001e9b4c	sub	x8, x8, #0x1
00000000001e9b50	b.ne	0x1e9b38
00000000001e9b54	tbnz	w21, #0x1f, 0x1e9b84
00000000001e9b58	ldrsb	w8, [sp, #0x17]
00000000001e9b5c	tbz	w8, #0x1f, 0x1e9b68
00000000001e9b60	ldr	x0, [sp]
00000000001e9b64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9b68	ldrsb	w8, [sp, #0x2f]
00000000001e9b6c	tbnz	w8, #0x1f, 0x1e9bb0
00000000001e9b70	tbz	w22, #0x0, 0x1e9bbc
00000000001e9b74	mov	w0, #0x9
00000000001e9b78	b	0x1ea014
00000000001e9b7c	mov	w22, #0x0
00000000001e9b80	tbz	w21, #0x1f, 0x1e9b58
00000000001e9b84	ldr	x0, [sp, #0x30]
00000000001e9b88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9b8c	b	0x1e9b58
00000000001e9b90	mov	w0, #0x5
00000000001e9b94	b	0x1ea014
00000000001e9b98	ldr	x0, [x19]
00000000001e9b9c	bl	0x575e84 ; symbol stub for: _memcmp
00000000001e9ba0	cmp	w0, #0x0
00000000001e9ba4	cset	w22, eq
00000000001e9ba8	tbz	w21, #0x1f, 0x1e9a48
00000000001e9bac	b	0x1e9a74
00000000001e9bb0	ldr	x0, [sp, #0x18]
00000000001e9bb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9bb8	tbnz	w22, #0x0, 0x1e9b74
00000000001e9bbc	adrp	x1, 1070 ; 0x617000
00000000001e9bc0	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e9bc4	add	x0, sp, #0x18
00000000001e9bc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9bcc	adrp	x1, 1069 ; 0x616000
00000000001e9bd0	add	x1, x1, #0x2f ; literal pool for: "RNA"
00000000001e9bd4	mov	x21, sp
00000000001e9bd8	mov	x0, sp
00000000001e9bdc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9be0	ldrb	w8, [sp, #0x17]
00000000001e9be4	sxtb	w9, w8
00000000001e9be8	ldp	x10, x11, [sp]
00000000001e9bec	cmp	w9, #0x0
00000000001e9bf0	csel	x1, x10, x21, lt
00000000001e9bf4	csel	x2, x11, x8, lt
00000000001e9bf8	add	x0, sp, #0x18
00000000001e9bfc	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e9c00	ldr	x8, [x0, #0x10]
00000000001e9c04	str	x8, [sp, #0x40]
00000000001e9c08	ldr	q0, [x0]
00000000001e9c0c	str	q0, [sp, #0x30]
00000000001e9c10	stp	xzr, xzr, [x0, #0x8]
00000000001e9c14	str	xzr, [x0]
00000000001e9c18	ldrb	w8, [x20, #0xff]
00000000001e9c1c	sxtb	w9, w8
00000000001e9c20	ldr	x10, [x20, #0xf0]
00000000001e9c24	cmp	w9, #0x0
00000000001e9c28	csel	x2, x10, x8, lt
00000000001e9c2c	ldrb	w9, [sp, #0x47]
00000000001e9c30	sxtb	w21, w9
00000000001e9c34	ldr	x10, [sp, #0x38]
00000000001e9c38	cmp	w21, #0x0
00000000001e9c3c	csel	x9, x10, x9, lt
00000000001e9c40	cmp	x2, x9
00000000001e9c44	b.ne	0x1e9cac
00000000001e9c48	ldr	x9, [sp, #0x30]
00000000001e9c4c	cmp	w21, #0x0
00000000001e9c50	add	x10, sp, #0x30
00000000001e9c54	csel	x1, x9, x10, lt
00000000001e9c58	tbnz	w8, #0x7, 0x1e9dd0
00000000001e9c5c	cbz	x2, 0x1e9de8
00000000001e9c60	sub	x8, x8, #0x1
00000000001e9c64	mov	x9, x19
00000000001e9c68	ldrb	w10, [x9], #0x1
00000000001e9c6c	ldrb	w11, [x1], #0x1
00000000001e9c70	cmp	w10, w11
00000000001e9c74	cset	w22, eq
00000000001e9c78	ccmp	x8, #0x0, #0x4, eq
00000000001e9c7c	sub	x8, x8, #0x1
00000000001e9c80	b.ne	0x1e9c68
00000000001e9c84	tbnz	w21, #0x1f, 0x1e9cb4
00000000001e9c88	ldrsb	w8, [sp, #0x17]
00000000001e9c8c	tbz	w8, #0x1f, 0x1e9c98
00000000001e9c90	ldr	x0, [sp]
00000000001e9c94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9c98	ldrsb	w8, [sp, #0x2f]
00000000001e9c9c	tbnz	w8, #0x1f, 0x1e9ce4
00000000001e9ca0	tbz	w22, #0x0, 0x1e9cf0
00000000001e9ca4	mov	w0, #0x8
00000000001e9ca8	b	0x1ea014
00000000001e9cac	mov	w22, #0x0
00000000001e9cb0	tbz	w21, #0x1f, 0x1e9c88
00000000001e9cb4	ldr	x0, [sp, #0x30]
00000000001e9cb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9cbc	b	0x1e9c88
00000000001e9cc0	mov	w22, #0x1
00000000001e9cc4	tbz	w21, #0x1f, 0x1e9a48
00000000001e9cc8	b	0x1e9a74
00000000001e9ccc	ldr	x0, [x19]
00000000001e9cd0	bl	0x575e84 ; symbol stub for: _memcmp
00000000001e9cd4	cmp	w0, #0x0
00000000001e9cd8	cset	w22, eq
00000000001e9cdc	tbz	w21, #0x1f, 0x1e9b58
00000000001e9ce0	b	0x1e9b84
00000000001e9ce4	ldr	x0, [sp, #0x18]
00000000001e9ce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9cec	tbnz	w22, #0x0, 0x1e9ca4
00000000001e9cf0	adrp	x1, 1070 ; 0x617000
00000000001e9cf4	add	x1, x1, #0x557 ; literal pool for: "Residue"
; ... (truncated 227 instructions)
```

### `CDChemicalProperty::NameFromAtomLabel(CDText const&)`

- **符号原名**：`__ZN18CDChemicalProperty17NameFromAtomLabelERK6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：338 行

```asm
00000000001e93c8	sub	sp, sp, #0x80
00000000001e93cc	stp	x22, x21, [sp, #0x50]
00000000001e93d0	stp	x20, x19, [sp, #0x60]
00000000001e93d4	stp	x29, x30, [sp, #0x70]
00000000001e93d8	add	x29, sp, #0x70
00000000001e93dc	mov	x19, x0
00000000001e93e0	ldr	x0, [x1, #0x190]
00000000001e93e4	cbz	x0, 0x1e97a4
00000000001e93e8	ldr	w8, [x0, #0x138]
00000000001e93ec	sub	w8, w8, #0x5
00000000001e93f0	cmp	w8, #0x7
00000000001e93f4	b.hi	0x1e9508
00000000001e93f8	adrp	x9, 935 ; 0x590000
00000000001e93fc	add	x9, x9, #0x438
00000000001e9400	adr	x10, #16
00000000001e9404	ldrb	w11, [x9, x8]
00000000001e9408	add	x10, x10, x11, lsl #2
00000000001e940c	br	x10
00000000001e9410	adrp	x1, 1070 ; 0x617000
00000000001e9414	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e9418	add	x0, sp, #0x30
00000000001e941c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9420	add	x0, x19, #0xe8
00000000001e9424	add	x1, sp, #0x30
00000000001e9428	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e942c	b	0x1e96f4
00000000001e9430	adrp	x1, 1070 ; 0x617000
00000000001e9434	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e9438	add	x0, sp, #0x18
00000000001e943c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9440	adrp	x1, 1071 ; 0x618000
00000000001e9444	add	x1, x1, #0x81d ; literal pool for: "DNA"
00000000001e9448	mov	x20, sp
00000000001e944c	mov	x0, sp
00000000001e9450	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9454	ldrb	w8, [sp, #0x17]
00000000001e9458	sxtb	w9, w8
00000000001e945c	ldp	x10, x11, [sp]
00000000001e9460	cmp	w9, #0x0
00000000001e9464	csel	x1, x10, x20, lt
00000000001e9468	csel	x2, x11, x8, lt
00000000001e946c	add	x0, sp, #0x18
00000000001e9470	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e9474	ldr	q0, [x0]
00000000001e9478	ldr	x8, [x0, #0x10]
00000000001e947c	str	x8, [sp, #0x40]
00000000001e9480	str	q0, [sp, #0x30]
00000000001e9484	stp	xzr, xzr, [x0, #0x8]
00000000001e9488	str	xzr, [x0]
00000000001e948c	add	x0, x19, #0xe8
00000000001e9490	add	x1, sp, #0x30
00000000001e9494	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e9498	b	0x1e9760
00000000001e949c	adrp	x1, 1070 ; 0x617000
00000000001e94a0	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e94a4	add	x0, sp, #0x18
00000000001e94a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e94ac	adrp	x1, 1081 ; 0x622000
00000000001e94b0	add	x1, x1, #0xcf7 ; literal pool for: "UnlinkedBranch"
00000000001e94b4	mov	x20, sp
00000000001e94b8	mov	x0, sp
00000000001e94bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e94c0	ldrb	w8, [sp, #0x17]
00000000001e94c4	sxtb	w9, w8
00000000001e94c8	ldp	x10, x11, [sp]
00000000001e94cc	cmp	w9, #0x0
00000000001e94d0	csel	x1, x10, x20, lt
00000000001e94d4	csel	x2, x11, x8, lt
00000000001e94d8	add	x0, sp, #0x18
00000000001e94dc	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e94e0	ldr	q0, [x0]
00000000001e94e4	ldr	x8, [x0, #0x10]
00000000001e94e8	str	x8, [sp, #0x40]
00000000001e94ec	str	q0, [sp, #0x30]
00000000001e94f0	stp	xzr, xzr, [x0, #0x8]
00000000001e94f4	str	xzr, [x0]
00000000001e94f8	add	x0, x19, #0xe8
00000000001e94fc	add	x1, sp, #0x30
00000000001e9500	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e9504	b	0x1e9760
00000000001e9508	bl	__ZNK6CDAtom10IsTerminusEv
00000000001e950c	adrp	x1, 1070 ; 0x617000
00000000001e9510	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e9514	cbz	w0, 0x1e96e0
00000000001e9518	add	x0, sp, #0x18
00000000001e951c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9520	adrp	x1, 1081 ; 0x622000
00000000001e9524	add	x1, x1, #0xcee ; literal pool for: "Terminus"
00000000001e9528	mov	x20, sp
00000000001e952c	mov	x0, sp
00000000001e9530	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9534	ldrb	w8, [sp, #0x17]
00000000001e9538	sxtb	w9, w8
00000000001e953c	ldp	x10, x11, [sp]
00000000001e9540	cmp	w9, #0x0
00000000001e9544	csel	x1, x10, x20, lt
00000000001e9548	csel	x2, x11, x8, lt
00000000001e954c	add	x0, sp, #0x18
00000000001e9550	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e9554	ldr	q0, [x0]
00000000001e9558	ldr	x8, [x0, #0x10]
00000000001e955c	str	x8, [sp, #0x40]
00000000001e9560	str	q0, [sp, #0x30]
00000000001e9564	stp	xzr, xzr, [x0, #0x8]
00000000001e9568	str	xzr, [x0]
00000000001e956c	add	x0, x19, #0xe8
00000000001e9570	add	x1, sp, #0x30
00000000001e9574	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e9578	b	0x1e9760
00000000001e957c	ldr	x8, [x1, #0xf0]!
00000000001e9580	ldrsb	w9, [x1, #0x17]
00000000001e9584	cmp	w9, #0x0
00000000001e9588	csel	x8, x8, x1, lt
00000000001e958c	ldrb	w8, [x8]
00000000001e9590	sub	w8, w8, #0x61
00000000001e9594	adrp	x1, 1070 ; 0x617000
00000000001e9598	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e959c	add	x0, sp, #0x18
00000000001e95a0	cmp	w8, #0x19
00000000001e95a4	b.hi	0x1e9704
00000000001e95a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e95ac	adrp	x1, 1081 ; 0x622000
00000000001e95b0	add	x1, x1, #0xcea ; literal pool for: "dAA"
00000000001e95b4	mov	x20, sp
00000000001e95b8	mov	x0, sp
00000000001e95bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e95c0	ldrb	w8, [sp, #0x17]
00000000001e95c4	sxtb	w9, w8
00000000001e95c8	ldp	x10, x11, [sp]
00000000001e95cc	cmp	w9, #0x0
00000000001e95d0	csel	x1, x10, x20, lt
00000000001e95d4	csel	x2, x11, x8, lt
00000000001e95d8	add	x0, sp, #0x18
00000000001e95dc	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e95e0	ldr	q0, [x0]
00000000001e95e4	ldr	x8, [x0, #0x10]
00000000001e95e8	str	x8, [sp, #0x40]
00000000001e95ec	str	q0, [sp, #0x30]
00000000001e95f0	stp	xzr, xzr, [x0, #0x8]
00000000001e95f4	str	xzr, [x0]
00000000001e95f8	add	x0, x19, #0xe8
00000000001e95fc	add	x1, sp, #0x30
00000000001e9600	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e9604	b	0x1e9760
00000000001e9608	adrp	x1, 1070 ; 0x617000
00000000001e960c	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e9610	add	x0, sp, #0x18
00000000001e9614	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9618	adrp	x1, 1069 ; 0x616000
00000000001e961c	add	x1, x1, #0x2f ; literal pool for: "RNA"
00000000001e9620	mov	x20, sp
00000000001e9624	mov	x0, sp
00000000001e9628	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e962c	ldrb	w8, [sp, #0x17]
00000000001e9630	sxtb	w9, w8
00000000001e9634	ldp	x10, x11, [sp]
00000000001e9638	cmp	w9, #0x0
00000000001e963c	csel	x1, x10, x20, lt
00000000001e9640	csel	x2, x11, x8, lt
00000000001e9644	add	x0, sp, #0x18
00000000001e9648	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e964c	ldr	q0, [x0]
00000000001e9650	ldr	x8, [x0, #0x10]
00000000001e9654	str	x8, [sp, #0x40]
00000000001e9658	str	q0, [sp, #0x30]
00000000001e965c	stp	xzr, xzr, [x0, #0x8]
00000000001e9660	str	xzr, [x0]
00000000001e9664	add	x0, x19, #0xe8
00000000001e9668	add	x1, sp, #0x30
00000000001e966c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e9670	b	0x1e9760
00000000001e9674	adrp	x1, 1070 ; 0x617000
00000000001e9678	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e967c	add	x0, sp, #0x18
00000000001e9680	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9684	adrp	x1, 1081 ; 0x622000
00000000001e9688	add	x1, x1, #0xcee ; literal pool for: "Terminus"
00000000001e968c	mov	x20, sp
00000000001e9690	mov	x0, sp
00000000001e9694	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9698	ldrb	w8, [sp, #0x17]
00000000001e969c	sxtb	w9, w8
00000000001e96a0	ldp	x10, x11, [sp]
00000000001e96a4	cmp	w9, #0x0
00000000001e96a8	csel	x1, x10, x20, lt
00000000001e96ac	csel	x2, x11, x8, lt
00000000001e96b0	add	x0, sp, #0x18
00000000001e96b4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e96b8	ldr	q0, [x0]
00000000001e96bc	ldr	x8, [x0, #0x10]
00000000001e96c0	str	x8, [sp, #0x40]
00000000001e96c4	str	q0, [sp, #0x30]
00000000001e96c8	stp	xzr, xzr, [x0, #0x8]
00000000001e96cc	str	xzr, [x0]
00000000001e96d0	add	x0, x19, #0xe8
00000000001e96d4	add	x1, sp, #0x30
00000000001e96d8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e96dc	b	0x1e9760
00000000001e96e0	add	x0, sp, #0x30
00000000001e96e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e96e8	add	x0, x19, #0xe8
00000000001e96ec	add	x1, sp, #0x30
00000000001e96f0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e96f4	ldrsb	w8, [sp, #0x47]
00000000001e96f8	tbz	w8, #0x1f, 0x1e9790
00000000001e96fc	ldr	x0, [sp, #0x30]
00000000001e9700	b	0x1e978c
00000000001e9704	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e9708	adrp	x1, 1081 ; 0x622000
00000000001e970c	add	x1, x1, #0xce7 ; literal pool for: "AA"
00000000001e9710	mov	x20, sp
00000000001e9714	mov	x0, sp
00000000001e9718	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e971c	ldrb	w8, [sp, #0x17]
00000000001e9720	sxtb	w9, w8
00000000001e9724	ldp	x10, x11, [sp]
00000000001e9728	cmp	w9, #0x0
00000000001e972c	csel	x1, x10, x20, lt
00000000001e9730	csel	x2, x11, x8, lt
00000000001e9734	add	x0, sp, #0x18
00000000001e9738	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e973c	ldr	q0, [x0]
00000000001e9740	ldr	x8, [x0, #0x10]
00000000001e9744	str	x8, [sp, #0x40]
00000000001e9748	str	q0, [sp, #0x30]
00000000001e974c	stp	xzr, xzr, [x0, #0x8]
00000000001e9750	str	xzr, [x0]
00000000001e9754	add	x0, x19, #0xe8
00000000001e9758	add	x1, sp, #0x30
00000000001e975c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e9760	ldrsb	w8, [sp, #0x47]
00000000001e9764	tbz	w8, #0x1f, 0x1e9770
00000000001e9768	ldr	x0, [sp, #0x30]
00000000001e976c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9770	ldrsb	w8, [sp, #0x17]
00000000001e9774	tbz	w8, #0x1f, 0x1e9780
00000000001e9778	ldr	x0, [sp]
00000000001e977c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9780	ldrsb	w8, [sp, #0x2f]
00000000001e9784	tbz	w8, #0x1f, 0x1e9790
00000000001e9788	ldr	x0, [sp, #0x18]
00000000001e978c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e9790	ldp	x29, x30, [sp, #0x70]
00000000001e9794	ldp	x20, x19, [sp, #0x60]
00000000001e9798	ldp	x22, x21, [sp, #0x50]
00000000001e979c	add	sp, sp, #0x80
00000000001e97a0	ret
00000000001e97a4	mov	w0, #0x20
00000000001e97a8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001e97ac	mov	x20, x0
; ... (truncated 88 instructions)
```

### `CDChemicalProperty::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK18CDChemicalProperty8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：330 行

```asm
00000000001e8cc0	sub	sp, sp, #0xa0
00000000001e8cc4	stp	x28, x27, [sp, #0x40]
00000000001e8cc8	stp	x26, x25, [sp, #0x50]
00000000001e8ccc	stp	x24, x23, [sp, #0x60]
00000000001e8cd0	stp	x22, x21, [sp, #0x70]
00000000001e8cd4	stp	x20, x19, [sp, #0x80]
00000000001e8cd8	stp	x29, x30, [sp, #0x90]
00000000001e8cdc	add	x29, sp, #0x90
00000000001e8ce0	mov	x21, x1
00000000001e8ce4	mov	x20, x0
00000000001e8ce8	ldr	x1, [x0, #0xe0]
00000000001e8cec	cbz	x1, 0x1e8d04
00000000001e8cf0	ldr	x8, [x21]
00000000001e8cf4	ldr	x8, [x8, #0x68]
00000000001e8cf8	mov	x0, x21
00000000001e8cfc	blr	x8
00000000001e8d00	cbz	w0, 0x1e912c
00000000001e8d04	mov	w0, #0xa8
00000000001e8d08	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e8d0c	mov	x19, x0
00000000001e8d10	ldr	w1, [x20, #0x64]
00000000001e8d14	bl	0x573e98 ; symbol stub for: __ZN19CDXChemicalPropertyC1Ei
00000000001e8d18	ldr	w8, [x20, #0x64]
00000000001e8d1c	str	w8, [x19, #0x8]
00000000001e8d20	ldrb	w8, [x20, #0xa0]
00000000001e8d24	strb	w8, [x19, #0x48]
00000000001e8d28	ldr	x8, [x20, #0xe0]
00000000001e8d2c	ldr	w8, [x8, #0x2c]
00000000001e8d30	str	w8, [x19, #0x4c]
00000000001e8d34	add	x1, x20, #0xe8
00000000001e8d38	add	x0, x19, #0x30
00000000001e8d3c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e8d40	mov	x0, x20
00000000001e8d44	bl	__ZNK18CDChemicalProperty19HasAttachedDataTypeEv
00000000001e8d48	cbz	w0, 0x1e8d5c
00000000001e8d4c	ldrb	w8, [x20, #0xa2]
00000000001e8d50	cbz	w8, 0x1e8d5c
00000000001e8d54	mov	w8, #0x1
00000000001e8d58	strb	w8, [x19, #0x49]
00000000001e8d5c	ldr	x27, [x20, #0xa8]
00000000001e8d60	add	x24, x20, #0xb0
00000000001e8d64	cmp	x27, x24
00000000001e8d68	b.eq	0x1e8e50
00000000001e8d6c	add	x22, x19, #0x78
00000000001e8d70	add	x23, x19, #0x88
00000000001e8d74	mov	x25, #0x7ffffffffffffffc
00000000001e8d78	mov	x26, #0x3fffffffffffffff
00000000001e8d7c	ldp	x9, x8, [x19, #0x80]
00000000001e8d80	cmp	x9, x8
00000000001e8d84	b.eq	0x1e8d98
00000000001e8d88	ldr	w8, [x27, #0x1c]
00000000001e8d8c	str	w8, [x9], #0x4
00000000001e8d90	str	x9, [x19, #0x80]
00000000001e8d94	b	0x1e8e18
00000000001e8d98	ldr	x0, [x22]
00000000001e8d9c	sub	x8, x9, x0
00000000001e8da0	asr	x28, x8, #2
00000000001e8da4	add	x10, x28, #0x1
00000000001e8da8	lsr	x11, x10, #62
00000000001e8dac	cbnz	x11, 0x1e9154
00000000001e8db0	asr	x11, x8, #1
00000000001e8db4	cmp	x11, x10
00000000001e8db8	csel	x10, x11, x10, hi
00000000001e8dbc	cmp	x8, x25
00000000001e8dc0	csel	x1, x10, x26, lo
00000000001e8dc4	cbz	x1, 0x1e8ddc
00000000001e8dc8	mov	x0, x23
00000000001e8dcc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI23CDXChemicalPropertyTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000001e8dd0	mov	x8, x0
00000000001e8dd4	ldp	x0, x9, [x19, #0x78]
00000000001e8dd8	b	0x1e8de0
00000000001e8ddc	mov	x8, #0x0
00000000001e8de0	add	x10, x8, x28, lsl #2
00000000001e8de4	ldr	w12, [x27, #0x1c]
00000000001e8de8	mov	x11, x10
00000000001e8dec	str	w12, [x11], #0x4
00000000001e8df0	cmp	x9, x0
00000000001e8df4	b.eq	0x1e8e04
00000000001e8df8	ldr	w12, [x9, #-0x4]!
00000000001e8dfc	str	w12, [x10, #-0x4]!
00000000001e8e00	b	0x1e8df0
00000000001e8e04	add	x8, x8, x1, lsl #2
00000000001e8e08	stp	x10, x11, [x19, #0x78]
00000000001e8e0c	str	x8, [x19, #0x88]
00000000001e8e10	cbz	x0, 0x1e8e18
00000000001e8e14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8e18	ldr	x9, [x27, #0x8]
00000000001e8e1c	cbz	x9, 0x1e8e30
00000000001e8e20	mov	x8, x9
00000000001e8e24	ldr	x9, [x9]
00000000001e8e28	cbnz	x9, 0x1e8e20
00000000001e8e2c	b	0x1e8e44
00000000001e8e30	ldr	x8, [x27, #0x10]
00000000001e8e34	ldr	x9, [x8]
00000000001e8e38	cmp	x9, x27
00000000001e8e3c	mov	x27, x8
00000000001e8e40	b.ne	0x1e8e30
00000000001e8e44	mov	x27, x8
00000000001e8e48	cmp	x8, x24
00000000001e8e4c	b.ne	0x1e8d7c
00000000001e8e50	adrp	x8, 930 ; 0x58a000
00000000001e8e54	ldr	d0, [x8, #0xa90]
00000000001e8e58	ldp	d1, d2, [x20, #0x38]
00000000001e8e5c	fdiv	d0, d1, d0
00000000001e8e60	adrp	x8, 928 ; 0x588000
00000000001e8e64	ldr	d1, [x8, #0x580]
00000000001e8e68	fmul	d0, d0, d1
00000000001e8e6c	fcvtzu	w8, d0, #0x10
00000000001e8e70	ldr	w9, [x20, #0x30]
00000000001e8e74	stp	w9, w8, [x19, #0x50]
00000000001e8e78	ldr	d0, [x20, #0x48]
00000000001e8e7c	mov	x8, #0x40f0000000000000
00000000001e8e80	fmov	d1, x8
00000000001e8e84	fmul	d2, d2, d1
00000000001e8e88	fmov	d3, #20.00000000
00000000001e8e8c	fdiv	d2, d2, d3
00000000001e8e90	fcvtzs	w8, d2
00000000001e8e94	fmul	d0, d0, d1
00000000001e8e98	fdiv	d0, d0, d3
00000000001e8e9c	fcvtzs	w9, d0
00000000001e8ea0	bfi	x8, x9, #32, #32
00000000001e8ea4	str	x8, [x19, #0x58]
00000000001e8ea8	add	x8, sp, #0x8
00000000001e8eac	add	x22, x8, #0x8
00000000001e8eb0	stp	xzr, xzr, [sp, #0x10]
00000000001e8eb4	str	x22, [sp, #0x8]
00000000001e8eb8	ldr	x1, [x20, #0x10]
00000000001e8ebc	add	x2, x20, #0x18
00000000001e8ec0	add	x8, sp, #0x28
00000000001e8ec4	add	x0, sp, #0x20
00000000001e8ec8	add	x3, sp, #0x8
00000000001e8ecc	mov	x4, x22
00000000001e8ed0	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorIP8CDObjectPNS_11__tree_nodeIS6_PvEElEESB_NS_15insert_iteratorINS_3setIS6_6CDlessNS_9allocatorIS6_EEEEEEEENS_4pairIT_T1_EESK_T0_SL_
00000000001e8ed4	ldr	x27, [sp, #0x8]
00000000001e8ed8	cmp	x27, x22
00000000001e8edc	b.eq	0x1e8fe0
00000000001e8ee0	add	x23, x19, #0x60
00000000001e8ee4	add	x24, x19, #0x70
00000000001e8ee8	mov	x26, #0x3fffffffffffffff
00000000001e8eec	ldr	x1, [x27, #0x20]
00000000001e8ef0	ldr	x8, [x21]
00000000001e8ef4	ldr	x8, [x8, #0x68]
00000000001e8ef8	mov	x0, x21
00000000001e8efc	blr	x8
00000000001e8f00	cbz	w0, 0x1e8fa8
00000000001e8f04	ldr	x8, [x27, #0x20]
00000000001e8f08	ldr	w28, [x8, #0x2c]
00000000001e8f0c	ldp	x9, x8, [x19, #0x68]
00000000001e8f10	cmp	x9, x8
00000000001e8f14	b.hs	0x1e8f24
00000000001e8f18	str	w28, [x9], #0x4
00000000001e8f1c	str	x9, [x19, #0x68]
00000000001e8f20	b	0x1e8fa8
00000000001e8f24	ldr	x0, [x23]
00000000001e8f28	sub	x10, x9, x0
00000000001e8f2c	asr	x25, x10, #2
00000000001e8f30	add	x10, x25, #0x1
00000000001e8f34	lsr	x11, x10, #62
00000000001e8f38	cbnz	x11, 0x1e916c
00000000001e8f3c	sub	x8, x8, x0
00000000001e8f40	asr	x11, x8, #1
00000000001e8f44	cmp	x11, x10
00000000001e8f48	csel	x10, x11, x10, hi
00000000001e8f4c	mov	x11, #0x7ffffffffffffffc
00000000001e8f50	cmp	x8, x11
00000000001e8f54	csel	x1, x10, x26, lo
00000000001e8f58	cbz	x1, 0x1e8f70
00000000001e8f5c	mov	x0, x24
00000000001e8f60	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001e8f64	mov	x8, x0
00000000001e8f68	ldp	x0, x9, [x19, #0x60]
00000000001e8f6c	b	0x1e8f74
00000000001e8f70	mov	x8, #0x0
00000000001e8f74	add	x10, x8, x25, lsl #2
00000000001e8f78	mov	x11, x10
00000000001e8f7c	str	w28, [x11], #0x4
00000000001e8f80	cmp	x9, x0
00000000001e8f84	b.eq	0x1e8f94
00000000001e8f88	ldr	w12, [x9, #-0x4]!
00000000001e8f8c	str	w12, [x10, #-0x4]!
00000000001e8f90	b	0x1e8f80
00000000001e8f94	add	x8, x8, x1, lsl #2
00000000001e8f98	stp	x10, x11, [x19, #0x60]
00000000001e8f9c	str	x8, [x19, #0x70]
00000000001e8fa0	cbz	x0, 0x1e8fa8
00000000001e8fa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8fa8	ldr	x9, [x27, #0x8]
00000000001e8fac	cbz	x9, 0x1e8fc0
00000000001e8fb0	mov	x8, x9
00000000001e8fb4	ldr	x9, [x9]
00000000001e8fb8	cbnz	x9, 0x1e8fb0
00000000001e8fbc	b	0x1e8fd4
00000000001e8fc0	ldr	x8, [x27, #0x10]
00000000001e8fc4	ldr	x9, [x8]
00000000001e8fc8	cmp	x9, x27
00000000001e8fcc	mov	x27, x8
00000000001e8fd0	b.ne	0x1e8fc0
00000000001e8fd4	mov	x27, x8
00000000001e8fd8	cmp	x8, x22
00000000001e8fdc	b.ne	0x1e8eec
00000000001e8fe0	add	x21, sp, #0x28
00000000001e8fe4	add	x8, sp, #0x28
00000000001e8fe8	mov	x0, x20
00000000001e8fec	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
00000000001e8ff0	ldr	x25, [sp, #0x28]
00000000001e8ff4	add	x22, x21, #0x8
00000000001e8ff8	cmp	x25, x22
00000000001e8ffc	b.eq	0x1e90f8
00000000001e9000	add	x20, x19, #0x90
00000000001e9004	add	x21, x19, #0xa0
00000000001e9008	mov	x23, #0x7ffffffffffffff8
00000000001e900c	mov	x24, #0x1fffffffffffffff
00000000001e9010	ldr	w26, [x25, #0x20]
00000000001e9014	ldr	x8, [x25, #0x28]
00000000001e9018	ldr	w27, [x8, #0x2c]
00000000001e901c	ldp	x8, x9, [x19, #0x98]
00000000001e9020	cmp	x8, x9
00000000001e9024	b.eq	0x1e9038
00000000001e9028	bfi	x26, x27, #32, #32
00000000001e902c	str	x26, [x8], #0x8
00000000001e9030	str	x8, [x19, #0x98]
00000000001e9034	b	0x1e90c0
00000000001e9038	ldr	x9, [x20]
00000000001e903c	sub	x8, x8, x9
00000000001e9040	asr	x28, x8, #3
00000000001e9044	add	x9, x28, #0x1
00000000001e9048	lsr	x10, x9, #61
00000000001e904c	cbnz	x10, 0x1e9160
00000000001e9050	asr	x10, x8, #2
00000000001e9054	cmp	x10, x9
00000000001e9058	csel	x9, x10, x9, hi
00000000001e905c	cmp	x8, x23
00000000001e9060	csel	x1, x9, x24, lo
00000000001e9064	cbz	x1, 0x1e9074
00000000001e9068	mov	x0, x21
00000000001e906c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIiiEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001e9070	b	0x1e9078
00000000001e9074	mov	x0, #0x0
00000000001e9078	add	x9, x0, x28, lsl #3
00000000001e907c	bfi	x26, x27, #32, #32
00000000001e9080	mov	x10, x9
00000000001e9084	str	x26, [x10], #0x8
00000000001e9088	ldp	x11, x8, [x19, #0x90]
00000000001e908c	cmp	x8, x11
00000000001e9090	b.eq	0x1e90a8
00000000001e9094	ldr	x12, [x8, #-0x8]!
00000000001e9098	str	x12, [x9, #-0x8]!
00000000001e909c	cmp	x8, x11
00000000001e90a0	b.ne	0x1e9094
00000000001e90a4	ldr	x8, [x20]
; ... (truncated 80 instructions)
```

### `CDChemicalProperty::SPastePropertiesForSelection(CdSelection const*)`

- **符号原名**：`__ZN18CDChemicalProperty28SPastePropertiesForSelectionEPK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：293 行

```asm
00000000001e2af0	stp	x22, x21, [sp, #-0x30]!
00000000001e2af4	stp	x20, x19, [sp, #0x10]
00000000001e2af8	stp	x29, x30, [sp, #0x20]
00000000001e2afc	add	x29, sp, #0x20
00000000001e2b00	sub	sp, sp, #0x270
00000000001e2b04	cbz	x0, 0x1e2ed8
00000000001e2b08	mov	x19, x0
00000000001e2b0c	sub	x8, x29, #0x38
00000000001e2b10	stp	xzr, xzr, [x29, #-0x30]
00000000001e2b14	add	x8, x8, #0x8
00000000001e2b18	stur	x8, [x29, #-0x38]
00000000001e2b1c	adrp	x0, 1088 ; 0x622000
00000000001e2b20	add	x0, x0, #0x9e5 ; literal pool for: "pasteChemicalPropertyPSA"
00000000001e2b24	bl	__Z11GetPrefBoolPKc
00000000001e2b28	cbz	w0, 0x1e2b44
00000000001e2b2c	mov	w8, #0x11
00000000001e2b30	str	w8, [sp]
00000000001e2b34	sub	x0, x29, #0x38
00000000001e2b38	mov	x1, sp
00000000001e2b3c	mov	x2, sp
00000000001e2b40	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2b44	adrp	x0, 1088 ; 0x622000
00000000001e2b48	add	x0, x0, #0x9fe ; literal pool for: "pasteChemicalPropertyBoilingPoint"
00000000001e2b4c	bl	__Z11GetPrefBoolPKc
00000000001e2b50	cbz	w0, 0x1e2b6c
00000000001e2b54	mov	w8, #0x7
00000000001e2b58	str	w8, [sp]
00000000001e2b5c	sub	x0, x29, #0x38
00000000001e2b60	mov	x1, sp
00000000001e2b64	mov	x2, sp
00000000001e2b68	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2b6c	adrp	x0, 1088 ; 0x622000
00000000001e2b70	add	x0, x0, #0xa20 ; literal pool for: "pasteChemicalPropertyMeltingPoint"
00000000001e2b74	bl	__Z11GetPrefBoolPKc
00000000001e2b78	cbz	w0, 0x1e2b94
00000000001e2b7c	mov	w8, #0x8
00000000001e2b80	str	w8, [sp]
00000000001e2b84	sub	x0, x29, #0x38
00000000001e2b88	mov	x1, sp
00000000001e2b8c	mov	x2, sp
00000000001e2b90	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2b94	adrp	x0, 1088 ; 0x622000
00000000001e2b98	add	x0, x0, #0xa42 ; literal pool for: "pasteChemicalPropertyCriticalTemperature"
00000000001e2b9c	bl	__Z11GetPrefBoolPKc
00000000001e2ba0	cbz	w0, 0x1e2bbc
00000000001e2ba4	mov	w8, #0x9
00000000001e2ba8	str	w8, [sp]
00000000001e2bac	sub	x0, x29, #0x38
00000000001e2bb0	mov	x1, sp
00000000001e2bb4	mov	x2, sp
00000000001e2bb8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2bbc	adrp	x0, 1088 ; 0x622000
00000000001e2bc0	add	x0, x0, #0xa6b ; literal pool for: "pasteChemicalPropertyCriticalPressure"
00000000001e2bc4	bl	__Z11GetPrefBoolPKc
00000000001e2bc8	cbz	w0, 0x1e2be4
00000000001e2bcc	mov	w8, #0xa
00000000001e2bd0	str	w8, [sp]
00000000001e2bd4	sub	x0, x29, #0x38
00000000001e2bd8	mov	x1, sp
00000000001e2bdc	mov	x2, sp
00000000001e2be0	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2be4	adrp	x0, 1088 ; 0x622000
00000000001e2be8	add	x0, x0, #0xa91 ; literal pool for: "pasteChemicalPropertyCriticalVolume"
00000000001e2bec	bl	__Z11GetPrefBoolPKc
00000000001e2bf0	cbz	w0, 0x1e2c0c
00000000001e2bf4	mov	w8, #0xb
00000000001e2bf8	str	w8, [sp]
00000000001e2bfc	sub	x0, x29, #0x38
00000000001e2c00	mov	x1, sp
00000000001e2c04	mov	x2, sp
00000000001e2c08	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2c0c	adrp	x0, 1088 ; 0x622000
00000000001e2c10	add	x0, x0, #0xab5 ; literal pool for: "pasteChemicalPropertyGibbsEnergy"
00000000001e2c14	bl	__Z11GetPrefBoolPKc
00000000001e2c18	cbz	w0, 0x1e2c34
00000000001e2c1c	mov	w8, #0xc
00000000001e2c20	str	w8, [sp]
00000000001e2c24	sub	x0, x29, #0x38
00000000001e2c28	mov	x1, sp
00000000001e2c2c	mov	x2, sp
00000000001e2c30	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2c34	adrp	x0, 1088 ; 0x622000
00000000001e2c38	add	x0, x0, #0xad6 ; literal pool for: "pasteChemicalPropertyLogP"
00000000001e2c3c	bl	__Z11GetPrefBoolPKc
00000000001e2c40	cbz	w0, 0x1e2c5c
00000000001e2c44	mov	w8, #0xd
00000000001e2c48	str	w8, [sp]
00000000001e2c4c	sub	x0, x29, #0x38
00000000001e2c50	mov	x1, sp
00000000001e2c54	mov	x2, sp
00000000001e2c58	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2c5c	adrp	x0, 1088 ; 0x622000
00000000001e2c60	add	x0, x0, #0xaf0 ; literal pool for: "pasteChemicalPropertyMR"
00000000001e2c64	bl	__Z11GetPrefBoolPKc
00000000001e2c68	cbz	w0, 0x1e2c84
00000000001e2c6c	mov	w8, #0xe
00000000001e2c70	str	w8, [sp]
00000000001e2c74	sub	x0, x29, #0x38
00000000001e2c78	mov	x1, sp
00000000001e2c7c	mov	x2, sp
00000000001e2c80	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2c84	adrp	x0, 1088 ; 0x622000
00000000001e2c88	add	x0, x0, #0xb08 ; literal pool for: "pasteChemicalPropertyHenrysLaw"
00000000001e2c8c	bl	__Z11GetPrefBoolPKc
00000000001e2c90	cbz	w0, 0x1e2cac
00000000001e2c94	mov	w8, #0xf
00000000001e2c98	str	w8, [sp]
00000000001e2c9c	sub	x0, x29, #0x38
00000000001e2ca0	mov	x1, sp
00000000001e2ca4	mov	x2, sp
00000000001e2ca8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2cac	adrp	x0, 1088 ; 0x622000
00000000001e2cb0	add	x0, x0, #0xb27 ; literal pool for: "pasteChemicalPropertyHeatOfFormation"
00000000001e2cb4	bl	__Z11GetPrefBoolPKc
00000000001e2cb8	cbz	w0, 0x1e2cd4
00000000001e2cbc	mov	w8, #0x10
00000000001e2cc0	str	w8, [sp]
00000000001e2cc4	sub	x0, x29, #0x38
00000000001e2cc8	mov	x1, sp
00000000001e2ccc	mov	x2, sp
00000000001e2cd0	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2cd4	adrp	x0, 1088 ; 0x622000
00000000001e2cd8	add	x0, x0, #0xb4c ; literal pool for: "pasteChemicalPropertyCLogP"
00000000001e2cdc	bl	__Z11GetPrefBoolPKc
00000000001e2ce0	cbz	w0, 0x1e2cfc
00000000001e2ce4	mov	w8, #0x12
00000000001e2ce8	str	w8, [sp]
00000000001e2cec	sub	x0, x29, #0x38
00000000001e2cf0	mov	x1, sp
00000000001e2cf4	mov	x2, sp
00000000001e2cf8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2cfc	adrp	x0, 1088 ; 0x622000
00000000001e2d00	add	x0, x0, #0xb67 ; literal pool for: "pasteChemicalPropertyCMR"
00000000001e2d04	bl	__Z11GetPrefBoolPKc
00000000001e2d08	cbz	w0, 0x1e2d24
00000000001e2d0c	mov	w8, #0x13
00000000001e2d10	str	w8, [sp]
00000000001e2d14	sub	x0, x29, #0x38
00000000001e2d18	mov	x1, sp
00000000001e2d1c	mov	x2, sp
00000000001e2d20	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2d24	adrp	x0, 1088 ; 0x622000
00000000001e2d28	add	x0, x0, #0xb80 ; literal pool for: "pasteChemicalPropertyLogS"
00000000001e2d2c	bl	__Z11GetPrefBoolPKc
00000000001e2d30	cbz	w0, 0x1e2d4c
00000000001e2d34	mov	w8, #0x14
00000000001e2d38	str	w8, [sp]
00000000001e2d3c	sub	x0, x29, #0x38
00000000001e2d40	mov	x1, sp
00000000001e2d44	mov	x2, sp
00000000001e2d48	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2d4c	adrp	x0, 1088 ; 0x622000
00000000001e2d50	add	x0, x0, #0xb9a ; literal pool for: "pasteChemicalPropertyPKA"
00000000001e2d54	bl	__Z11GetPrefBoolPKc
00000000001e2d58	cbz	w0, 0x1e2d74
00000000001e2d5c	mov	w8, #0x15
00000000001e2d60	str	w8, [sp]
00000000001e2d64	sub	x0, x29, #0x38
00000000001e2d68	mov	x1, sp
00000000001e2d6c	mov	x2, sp
00000000001e2d70	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e2d74	ldur	x8, [x29, #-0x28]
00000000001e2d78	cbz	x8, 0x1e2ecc
00000000001e2d7c	mov	x0, x19
00000000001e2d80	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
00000000001e2d84	ldr	x8, [x19, #0xf0]
00000000001e2d88	ldr	x21, [x8, #0x10]
00000000001e2d8c	sub	x0, x29, #0x38
00000000001e2d90	mov	x1, x19
00000000001e2d94	mov	x2, #0x0
00000000001e2d98	mov	w3, #0x0
00000000001e2d9c	bl	__ZN18CDChemicalProperty27AddTextDisplayPropertyBelowERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEERK11CdSelectionP12StyledStringIcEb
00000000001e2da0	mov	x20, x0
00000000001e2da4	cbz	x0, 0x1e2ecc
00000000001e2da8	ldr	x8, [x20, #0xe0]
00000000001e2dac	cbz	x8, 0x1e2e6c
00000000001e2db0	mov	x0, x19
00000000001e2db4	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
00000000001e2db8	cbz	x0, 0x1e2e6c
00000000001e2dbc	ldr	x8, [x19]
00000000001e2dc0	ldr	x8, [x8, #0x10]
00000000001e2dc4	mov	x0, x19
00000000001e2dc8	blr	x8
00000000001e2dcc	mov	x1, x0
00000000001e2dd0	mov	x0, x20
00000000001e2dd4	mov	w2, #0x0
00000000001e2dd8	mov	w3, #0x0
00000000001e2ddc	bl	__ZN18CDChemicalProperty14UpdatePropertyERK11CDObjectSetI8CDObjectEbb
00000000001e2de0	ldr	x21, [x20, #0xe0]
00000000001e2de4	mov	x8, sp
00000000001e2de8	mov	x0, x21
00000000001e2dec	bl	__ZN3Ter7SCreateEP6CDText
00000000001e2df0	ldr	x0, [sp]
00000000001e2df4	ldr	x8, [x0]
00000000001e2df8	ldr	x8, [x8, #0x98]
00000000001e2dfc	blr	x8
00000000001e2e00	ldr	x0, [sp]
00000000001e2e04	ldr	x8, [x0]
00000000001e2e08	ldr	x8, [x8, #0x128]
00000000001e2e0c	mov	w1, #0x0
00000000001e2e10	blr	x8
00000000001e2e14	ldr	x0, [sp]
00000000001e2e18	str	xzr, [sp]
00000000001e2e1c	cbz	x0, 0x1e2e2c
00000000001e2e20	ldr	x8, [x0]
00000000001e2e24	ldr	x8, [x8, #0x8]
00000000001e2e28	blr	x8
00000000001e2e2c	ldr	x8, [x21, #0x70]
00000000001e2e30	ldr	x0, [x8, #0x8]
00000000001e2e34	mov	w1, #0xd4
00000000001e2e38	bl	__ZN12DocumentBase11SaveForUndoEi
00000000001e2e3c	mov	x0, x19
00000000001e2e40	bl	__ZNK11CdSelection6GetTerEv
00000000001e2e44	ldr	x8, [x0]
00000000001e2e48	ldr	x8, [x8, #0x120]
00000000001e2e4c	blr	x8
00000000001e2e50	mov	x0, x20
00000000001e2e54	bl	__ZN18CDChemicalProperty6DeleteEv
00000000001e2e58	ldr	x8, [x21]
00000000001e2e5c	ldr	x8, [x8, #0x270]
00000000001e2e60	mov	x0, x21
00000000001e2e64	blr	x8
00000000001e2e68	b	0x1e2ecc
00000000001e2e6c	cbz	x21, 0x1e2ecc
00000000001e2e70	ldr	x21, [x19, #0x10]
00000000001e2e74	ldr	x8, [x19]
00000000001e2e78	ldr	x8, [x8, #0x10]
00000000001e2e7c	mov	x0, x19
00000000001e2e80	blr	x8
00000000001e2e84	mov	x2, x0
00000000001e2e88	mov	x0, sp
00000000001e2e8c	mov	x1, x21
00000000001e2e90	mov	w3, #0x0
00000000001e2e94	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001e2e98	mov	x19, sp
00000000001e2e9c	mov	x1, sp
00000000001e2ea0	mov	x0, x20
00000000001e2ea4	bl	__ZN18CDChemicalProperty18SetupStaticDisplayER14CdSetSelection
00000000001e2ea8	adrp	x8, 1181 ; 0x67f000
00000000001e2eac	add	x8, x8, #0x120
00000000001e2eb0	add	x8, x8, #0x10
00000000001e2eb4	str	x8, [sp]
00000000001e2eb8	add	x0, x19, #0x238
00000000001e2ebc	ldr	x1, [sp, #0x240]
00000000001e2ec0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e2ec4	mov	x0, sp
00000000001e2ec8	bl	__ZN11CdSelectionD2Ev
00000000001e2ecc	ldur	x1, [x29, #-0x30]
00000000001e2ed0	sub	x0, x29, #0x38
00000000001e2ed4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
; ... (truncated 43 instructions)
```

### `CDChemicalProperty::CDChemicalProperty(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, Page*, StyledString<char> const*, int)`

- **符号原名**：`__ZN18CDChemicalPropertyC2ERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEEP4PagePK12StyledStringIcEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：283 行

```asm
00000000001e2f84	sub	sp, sp, #0xe0
00000000001e2f88	stp	x28, x27, [sp, #0x80]
00000000001e2f8c	stp	x26, x25, [sp, #0x90]
00000000001e2f90	stp	x24, x23, [sp, #0xa0]
00000000001e2f94	stp	x22, x21, [sp, #0xb0]
00000000001e2f98	stp	x20, x19, [sp, #0xc0]
00000000001e2f9c	stp	x29, x30, [sp, #0xd0]
00000000001e2fa0	add	x29, sp, #0xd0
00000000001e2fa4	mov	x28, x4
00000000001e2fa8	mov	x27, x3
00000000001e2fac	mov	x25, x2
00000000001e2fb0	mov	x19, x0
00000000001e2fb4	mov	x8, x0
00000000001e2fb8	str	xzr, [x8, #0x18]!
00000000001e2fbc	mov	x9, x0
00000000001e2fc0	str	x8, [x9, #0x10]!
00000000001e2fc4	str	x9, [sp, #0x18]
00000000001e2fc8	str	wzr, [x0, #0x30]
00000000001e2fcc	movi.2d	v0, #0000000000000000
00000000001e2fd0	stur	q0, [x0, #0x38]
00000000001e2fd4	stur	q0, [x0, #0x48]
00000000001e2fd8	adrp	x8, 1200 ; 0x692000
00000000001e2fdc	add	x8, x8, #0x7d8
00000000001e2fe0	add	x9, x8, #0xe0
00000000001e2fe4	mov	x26, x0
00000000001e2fe8	str	x9, [x26, #0x58]!
00000000001e2fec	stp	x8, xzr, [x0]
00000000001e2ff0	add	x8, x8, #0xb0
00000000001e2ff4	stp	xzr, x8, [x0, #0x20]
00000000001e2ff8	strb	wzr, [x0, #0x60]
00000000001e2ffc	mov	x8, x0
00000000001e3000	str	xzr, [x8, #0x78]!
00000000001e3004	str	wzr, [x0, #0x68]
00000000001e3008	mov	x9, x0
00000000001e300c	str	x8, [x9, #0x70]!
00000000001e3010	stp	xzr, xzr, [x0, #0x80]
00000000001e3014	stp	xzr, xzr, [x0, #0x90]
00000000001e3018	mov	w8, #0x1
00000000001e301c	strh	w8, [x0, #0xa0]
00000000001e3020	add	x0, x0, #0xa8
00000000001e3024	strb	wzr, [x19, #0xa2]
00000000001e3028	stp	x0, x9, [sp, #0x8]
00000000001e302c	bl	__ZNSt3__13setI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEEC2B8ue170006ERKS6_
00000000001e3030	mov	x8, x19
00000000001e3034	str	xzr, [x8, #0xc8]!
00000000001e3038	mov	x20, x19
00000000001e303c	str	x8, [x20, #0xc0]!
00000000001e3040	stp	xzr, x25, [x20, #0x10]
00000000001e3044	mov	x24, x20
00000000001e3048	movi.2d	v0, #0000000000000000
00000000001e304c	str	q0, [x24, #0x20]!
00000000001e3050	stur	q0, [x20, #0x48]
00000000001e3054	stur	q0, [x20, #0x58]
00000000001e3058	mov	x23, x20
00000000001e305c	str	xzr, [x23, #0x70]!
00000000001e3060	mov	x21, x20
00000000001e3064	str	x23, [x21, #0x68]!
00000000001e3068	str	xzr, [x20, #0x78]
00000000001e306c	str	q0, [x20, #0x30]
00000000001e3070	str	wzr, [x20, #0x40]
00000000001e3074	adrp	x8, 941 ; 0x590000
00000000001e3078	add	x8, x8, #0xd94
00000000001e307c	ldr	w22, [x8]
00000000001e3080	cmp	w22, w28
00000000001e3084	b.ne	0x1e30e8
00000000001e3088	mov	x0, x25
00000000001e308c	mov	x1, #0x0
00000000001e3090	mov	x2, x22
00000000001e3094	bl	__ZN4Page11MakeCDTitleEPK6CDTexti
00000000001e3098	str	x0, [x19, #0xe0]
00000000001e309c	ldr	x8, [x19, #0xd8]
00000000001e30a0	ldr	x0, [x8, #0x8]
00000000001e30a4	mov	x1, x22
00000000001e30a8	bl	__ZNK12DocumentBase21GenerateValidObjectIDEi
00000000001e30ac	str	w0, [x19, #0x64]
00000000001e30b0	cmn	w28, #0x1
00000000001e30b4	b.ne	0x1e3144
00000000001e30b8	ldr	x22, [x24]
00000000001e30bc	cbz	x27, 0x1e3118
00000000001e30c0	add	x1, x27, #0x8
00000000001e30c4	ldr	x8, [x22]
00000000001e30c8	ldr	x8, [x8, #0x480]
00000000001e30cc	mov	x0, x22
00000000001e30d0	mov	w2, #0x0
00000000001e30d4	blr	x8
00000000001e30d8	ldr	x0, [x24]
00000000001e30dc	add	x1, x27, #0x20
00000000001e30e0	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
00000000001e30e4	b	0x1e3144
00000000001e30e8	ldp	x8, x9, [x25, #0x138]
00000000001e30ec	cmp	x8, x9
00000000001e30f0	b.eq	0x1e3088
00000000001e30f4	ldr	x10, [x8]
00000000001e30f8	ldr	w11, [x10, #0x2c]
00000000001e30fc	cmp	w11, w28
00000000001e3100	b.eq	0x1e310c
00000000001e3104	add	x8, x8, #0x8
00000000001e3108	b	0x1e30ec
00000000001e310c	str	x10, [x24]
00000000001e3110	mov	x8, x25
00000000001e3114	b	0x1e30a0
00000000001e3118	ldr	x8, [x22]
00000000001e311c	ldr	x9, [x8, #0x1f8]
00000000001e3120	add	x8, sp, #0x38
00000000001e3124	mov	x0, x22
00000000001e3128	blr	x9
00000000001e312c	add	x1, sp, #0x38
00000000001e3130	mov	x0, x22
00000000001e3134	bl	__ZN6CDText16SetTitleDefaultsERKN2cs15PointTemplate3DIdEE
00000000001e3138	ldr	x0, [x24]
00000000001e313c	mov	w1, #0x1
00000000001e3140	bl	__ZN6CDText7SetJustEc
00000000001e3144	ldr	x22, [x24]
00000000001e3148	add	x0, sp, #0x38
00000000001e314c	mov	w1, #0x0
00000000001e3150	bl	__ZN9CDVariantC1Eb
00000000001e3154	ldr	x8, [x22]
00000000001e3158	ldr	x8, [x8, #0x58]
00000000001e315c	add	x2, sp, #0x38
00000000001e3160	mov	x0, x22
00000000001e3164	mov	w1, #0x708
00000000001e3168	blr	x8
00000000001e316c	add	x0, sp, #0x38
00000000001e3170	bl	__ZN9CDVariantD1Ev
00000000001e3174	ldr	x1, [x19, #0xe0]
00000000001e3178	ldr	x8, [x19]
00000000001e317c	ldr	x8, [x8, #0x20]
00000000001e3180	mov	x0, x19
00000000001e3184	blr	x8
00000000001e3188	ldr	x0, [x19, #0xe0]
00000000001e318c	mov	x1, x19
00000000001e3190	bl	__ZN8CDObject16RegisterPropertyEP18CDChemicalProperty
00000000001e3194	ldr	x22, [x19, #0xe0]
00000000001e3198	mov	x0, x19
00000000001e319c	bl	__ZNK18CDChemicalProperty14IsAttachedDataEv
00000000001e31a0	eor	w8, w0, #0x1
00000000001e31a4	strb	w8, [sp, #0x38]
00000000001e31a8	ldr	x8, [x22]
00000000001e31ac	ldr	x8, [x8, #0x498]
00000000001e31b0	add	x1, sp, #0x38
00000000001e31b4	mov	x0, x22
00000000001e31b8	blr	x8
00000000001e31bc	bl	__ZN28ChemicalPropertyValueFactory16GetSharedFactoryEv
00000000001e31c0	mov	x22, x0
00000000001e31c4	bl	__ZN28ChemicalPropertyValueFactory16GetSharedFactoryEv
00000000001e31c8	add	x8, sp, #0x20
00000000001e31cc	bl	__ZNK28ChemicalPropertyValueFactory17GetSupportedTypesEv
00000000001e31d0	add	x24, sp, #0x38
00000000001e31d4	add	x8, sp, #0x38
00000000001e31d8	add	x1, sp, #0x20
00000000001e31dc	mov	x0, x22
00000000001e31e0	bl	__ZNK28ChemicalPropertyValueFactory33MakeChemicalPropertyValueForTypesERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEE
00000000001e31e4	ldr	x1, [x19, #0x130]
00000000001e31e8	mov	x0, x21
00000000001e31ec	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeN5boost10shared_ptrI21ChemicalPropertyValueEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000001e31f0	ldp	x8, x1, [sp, #0x38]
00000000001e31f4	stp	x8, x1, [x19, #0x128]
00000000001e31f8	ldr	x8, [sp, #0x48]
00000000001e31fc	str	x8, [x19, #0x138]
00000000001e3200	cbz	x8, 0x1e321c
00000000001e3204	add	x8, x24, #0x8
00000000001e3208	str	x23, [x1, #0x10]
00000000001e320c	str	x8, [sp, #0x38]
00000000001e3210	stp	xzr, xzr, [x8]
00000000001e3214	mov	x1, #0x0
00000000001e3218	b	0x1e3220
00000000001e321c	str	x23, [x21]
00000000001e3220	add	x0, sp, #0x38
00000000001e3224	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeN5boost10shared_ptrI21ChemicalPropertyValueEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000001e3228	ldr	x1, [sp, #0x28]
00000000001e322c	add	x0, sp, #0x20
00000000001e3230	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e3234	ldr	x27, [x19, #0xa8]
00000000001e3238	add	x24, x19, #0xb0
00000000001e323c	cmp	x27, x24
00000000001e3240	b.eq	0x1e3304
00000000001e3244	ldr	x9, [x23]
00000000001e3248	cbz	x9, 0x1e32cc
00000000001e324c	ldr	w8, [x27, #0x1c]
00000000001e3250	mov	x22, x23
00000000001e3254	ldr	w10, [x9, #0x20]
00000000001e3258	add	x11, x9, #0x8
00000000001e325c	cmp	w10, w8
00000000001e3260	csel	x10, x11, x9, lt
00000000001e3264	csel	x22, x22, x9, lt
00000000001e3268	ldr	x9, [x10]
00000000001e326c	cbnz	x9, 0x1e3254
00000000001e3270	cmp	x22, x23
00000000001e3274	b.eq	0x1e32cc
00000000001e3278	ldr	w9, [x22, #0x20]
00000000001e327c	cmp	w8, w9
00000000001e3280	b.lt	0x1e32cc
00000000001e3284	ldr	x0, [x22, #0x28]
00000000001e3288	mov	x1, x26
00000000001e328c	bl	__ZN21ChemicalPropertyValue18SetDisplayDelegateEP36ChemicalPropertyValueDisplayDelegate
00000000001e3290	ldr	x22, [x22, #0x28]
00000000001e3294	ldr	w1, [x22, #0x58]
00000000001e3298	cmp	w1, #0xbb3
00000000001e329c	b.eq	0x1e32cc
00000000001e32a0	mov	x0, x25
00000000001e32a4	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001e32a8	add	x8, sp, #0x38
00000000001e32ac	bl	__ZNK9CDVariant8AsStringEv
00000000001e32b0	add	x1, sp, #0x38
00000000001e32b4	mov	x0, x22
00000000001e32b8	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001e32bc	ldrsb	w8, [sp, #0x4f]
00000000001e32c0	tbz	w8, #0x1f, 0x1e32cc
00000000001e32c4	ldr	x0, [sp, #0x38]
00000000001e32c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e32cc	ldr	x9, [x27, #0x8]
00000000001e32d0	cbz	x9, 0x1e32e4
00000000001e32d4	mov	x8, x9
00000000001e32d8	ldr	x9, [x9]
00000000001e32dc	cbnz	x9, 0x1e32d4
00000000001e32e0	b	0x1e32f8
00000000001e32e4	ldr	x8, [x27, #0x10]
00000000001e32e8	ldr	x9, [x8]
00000000001e32ec	cmp	x9, x27
00000000001e32f0	mov	x27, x8
00000000001e32f4	b.ne	0x1e32e4
00000000001e32f8	mov	x27, x8
00000000001e32fc	cmp	x8, x24
00000000001e3300	b.ne	0x1e3244
00000000001e3304	mov	x0, x19
00000000001e3308	ldp	x29, x30, [sp, #0xd0]
00000000001e330c	ldp	x20, x19, [sp, #0xc0]
00000000001e3310	ldp	x22, x21, [sp, #0xb0]
00000000001e3314	ldp	x24, x23, [sp, #0xa0]
00000000001e3318	ldp	x26, x25, [sp, #0x90]
00000000001e331c	ldp	x28, x27, [sp, #0x80]
00000000001e3320	add	sp, sp, #0xe0
00000000001e3324	ret
00000000001e3328	b	0x1e3388
00000000001e332c	mov	x25, x0
00000000001e3330	ldr	x1, [sp, #0x28]
00000000001e3334	add	x0, sp, #0x20
00000000001e3338	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e333c	b	0x1e338c
00000000001e3340	b	0x1e3388
00000000001e3344	mov	x25, x0
00000000001e3348	add	x0, sp, #0x38
00000000001e334c	bl	__ZN9CDVariantD1Ev
00000000001e3350	b	0x1e338c
00000000001e3354	b	0x1e3388
00000000001e3358	mov	x25, x0
00000000001e335c	b	0x1e33c0
00000000001e3360	mov	x25, x0
00000000001e3364	ldrsb	w8, [sp, #0x4f]
00000000001e3368	tbz	w8, #0x1f, 0x1e338c
; ... (truncated 33 instructions)
```

### `CDChemicalProperty::RepositionDisplayRelativeToObjects(CDObjectSet<CDObject> const&, bool, bool)`

- **符号原名**：`__ZN18CDChemicalProperty34RepositionDisplayRelativeToObjectsERK11CDObjectSetI8CDObjectEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：215 行

```asm
00000000001e4030	sub	sp, sp, #0x170
00000000001e4034	stp	d15, d14, [sp, #0xe0]
00000000001e4038	stp	d13, d12, [sp, #0xf0]
00000000001e403c	stp	d11, d10, [sp, #0x100]
00000000001e4040	stp	d9, d8, [sp, #0x110]
00000000001e4044	stp	x26, x25, [sp, #0x120]
00000000001e4048	stp	x24, x23, [sp, #0x130]
00000000001e404c	stp	x22, x21, [sp, #0x140]
00000000001e4050	stp	x20, x19, [sp, #0x150]
00000000001e4054	stp	x29, x30, [sp, #0x160]
00000000001e4058	add	x29, sp, #0x160
00000000001e405c	cbz	x0, 0x1e4334
00000000001e4060	mov	x19, x0
00000000001e4064	ldrb	w8, [x0, #0xa1]
00000000001e4068	cbnz	w8, 0x1e4334
00000000001e406c	ldr	x8, [x19, #0xe0]
00000000001e4070	ldrb	w8, [x8, #0x3c]
00000000001e4074	cbz	w8, 0x1e4334
00000000001e4078	mov	x22, x3
00000000001e407c	mov	x21, x2
00000000001e4080	sub	x24, x29, #0xa0
00000000001e4084	sub	x8, x29, #0xa0
00000000001e4088	mov	x0, x1
00000000001e408c	mov	w1, #0x1
00000000001e4090	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000001e4094	add	x20, x19, #0x108
00000000001e4098	ldp	d9, d10, [x19, #0x108]
00000000001e409c	ldp	d11, d12, [x19, #0x118]
00000000001e40a0	ldp	d13, d14, [x29, #-0xa0]
00000000001e40a4	ldp	d15, d8, [x29, #-0x90]
00000000001e40a8	mov	x8, #0xbdbb
00000000001e40ac	movk	x8, #0xd9d7, lsl #16
00000000001e40b0	movk	x8, #0x7cdf, lsl #32
00000000001e40b4	movk	x8, #0x3ddb, lsl #48
00000000001e40b8	str	x8, [sp, #0x60]
00000000001e40bc	add	x1, sp, #0x60
00000000001e40c0	mov	x0, x20
00000000001e40c4	bl	__ZNK2cs12RectTemplateIdE6IsNullERKd
00000000001e40c8	mov	x23, x0
00000000001e40cc	ldr	x8, [x19, #0xe0]
00000000001e40d0	ldr	x0, [x8, #0x70]
00000000001e40d4	mov	w1, #0x81c
00000000001e40d8	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001e40dc	bl	__ZNK9CDVariant8AsDoubleEv
00000000001e40e0	adrp	x25, 1254 ; 0x6ca000
00000000001e40e4	add	x25, x25, #0xb18
00000000001e40e8	ldr	d1, [x25]
00000000001e40ec	fdiv	d0, d0, d1
00000000001e40f0	fmov	d1, #15.00000000
00000000001e40f4	fmul	d0, d0, d1
00000000001e40f8	adrp	x8, 940 ; 0x590000
00000000001e40fc	ldr	d1, [x8, #0x428]
00000000001e4100	fmul	d0, d0, d1
00000000001e4104	fsub	d1, d10, d0
00000000001e4108	fsub	d2, d9, d0
00000000001e410c	stp	d2, d1, [sp, #0xa0]
00000000001e4110	fadd	d1, d0, d12
00000000001e4114	fadd	d2, d0, d11
00000000001e4118	stp	d2, d1, [sp, #0xb0]
00000000001e411c	fsub	d1, d14, d0
00000000001e4120	fsub	d2, d13, d0
00000000001e4124	stp	d2, d1, [sp, #0x80]
00000000001e4128	fadd	d1, d0, d8
00000000001e412c	fadd	d0, d0, d15
00000000001e4130	stp	d0, d1, [sp, #0x90]
00000000001e4134	ldr	x0, [x19, #0xe0]
00000000001e4138	ldr	x8, [x0]
00000000001e413c	ldr	x9, [x8, #0x1d0]
00000000001e4140	add	x8, sp, #0x60
00000000001e4144	blr	x9
00000000001e4148	tbnz	w23, #0x0, 0x1e415c
00000000001e414c	add	x0, sp, #0xa0
00000000001e4150	add	x1, sp, #0x60
00000000001e4154	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000001e4158	tbz	w0, #0x0, 0x1e4360
00000000001e415c	stp	xzr, xzr, [sp, #0x48]
00000000001e4160	str	xzr, [sp, #0x58]
00000000001e4164	ldr	x0, [x19, #0xe0]
00000000001e4168	ldr	x8, [x0]
00000000001e416c	ldr	x8, [x8, #0x50]
00000000001e4170	mov	w1, #0x81d
00000000001e4174	blr	x8
00000000001e4178	bl	__ZNK9CDVariant8AsDoubleEv
00000000001e417c	ldr	d1, [x25]
00000000001e4180	fdiv	d0, d0, d1
00000000001e4184	fmov	d1, #15.00000000
00000000001e4188	fmul	d0, d0, d1
00000000001e418c	dup.2d	v0, v0[0]
00000000001e4190	ldp	q1, q2, [x24]
00000000001e4194	fsub.2d	v1, v1, v0
00000000001e4198	fadd.2d	v0, v0, v2
00000000001e419c	stp	q1, q0, [sp, #0x20]
00000000001e41a0	ldr	x1, [x19, #0xe0]
00000000001e41a4	add	x2, sp, #0x20
00000000001e41a8	add	x3, sp, #0x44
00000000001e41ac	add	x4, sp, #0x48
00000000001e41b0	mov	x0, x19
00000000001e41b4	mov	x5, x22
00000000001e41b8	bl	__ZN18CDChemicalProperty31FindPositionInAdjacentEmptyAreaEP6CDTextRKN2cs12RectTemplateIdEER17JustificationCodeRNS2_15PointTemplate3DIdEEb
00000000001e41bc	ldr	x0, [x19, #0xe0]
00000000001e41c0	ldr	x8, [x0]
00000000001e41c4	ldr	x9, [x8, #0x1f8]
00000000001e41c8	add	x8, sp, #0x8
00000000001e41cc	blr	x9
00000000001e41d0	ldr	d0, [sp, #0x48]
00000000001e41d4	ldr	d1, [sp, #0x8]
00000000001e41d8	fcmp	d0, d1
00000000001e41dc	b.ne	0x1e4234
00000000001e41e0	ldr	d0, [sp, #0x50]
00000000001e41e4	ldr	d1, [sp, #0x10]
00000000001e41e8	fcmp	d0, d1
00000000001e41ec	b.ne	0x1e4234
00000000001e41f0	ldr	d0, [sp, #0x58]
00000000001e41f4	ldr	d1, [sp, #0x18]
00000000001e41f8	fcmp	d0, d1
00000000001e41fc	b.ne	0x1e4234
00000000001e4200	ldr	w22, [sp, #0x44]
00000000001e4204	ldr	x0, [x19, #0xe0]
00000000001e4208	ldr	x8, [x0, #0x190]
00000000001e420c	ldr	x9, [x0]
00000000001e4210	ldr	x9, [x9, #0x50]
00000000001e4214	cmp	x8, #0x0
00000000001e4218	mov	w8, #0x823
00000000001e421c	mov	w10, #0x80c
00000000001e4220	csel	w1, w10, w8, eq
00000000001e4224	blr	x9
00000000001e4228	bl	__ZNK9CDVariant5AsIntEv
00000000001e422c	cmp	w22, w0
00000000001e4230	b.eq	0x1e432c
00000000001e4234	cbz	w21, 0x1e4264
00000000001e4238	ldr	x8, [x19, #0xd8]
00000000001e423c	ldr	x1, [x8, #0x8]
00000000001e4240	add	x0, sp, #0x8
00000000001e4244	bl	__ZN12UndoResetterC1EP12DocumentBase
00000000001e4248	ldr	w1, [sp, #0x44]
00000000001e424c	add	x2, sp, #0x48
00000000001e4250	mov	x0, x19
00000000001e4254	bl	__ZN18CDChemicalProperty21UpdateDisplayPositionE17JustificationCodeRN2cs15PointTemplate3DIdEE
00000000001e4258	add	x0, sp, #0x8
00000000001e425c	bl	__ZN12UndoResetterD1Ev
00000000001e4260	b	0x1e4274
00000000001e4264	ldr	w1, [sp, #0x44]
00000000001e4268	add	x2, sp, #0x48
00000000001e426c	mov	x0, x19
00000000001e4270	bl	__ZN18CDChemicalProperty21UpdateDisplayPositionE17JustificationCodeRN2cs15PointTemplate3DIdEE
00000000001e4274	ldr	x0, [x19, #0xe0]
00000000001e4278	ldr	x8, [x0]
00000000001e427c	ldr	x8, [x8, #0xb0]
00000000001e4280	blr	x8
00000000001e4284	ldr	x0, [x19, #0xd8]
00000000001e4288	bl	__ZNK4Page7GetPortEv
00000000001e428c	mov	x21, x0
00000000001e4290	ldr	x8, [x19, #0xd8]
00000000001e4294	ldr	x0, [x8, #0x2b0]
00000000001e4298	add	x8, sp, #0x8
00000000001e429c	add	x1, sp, #0x60
00000000001e42a0	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000001e42a4	ldr	x8, [x21]
00000000001e42a8	ldr	x8, [x8, #0xb0]
00000000001e42ac	add	x1, sp, #0x8
00000000001e42b0	mov	x0, x21
00000000001e42b4	blr	x8
00000000001e42b8	ldr	x0, [x19, #0xd8]
00000000001e42bc	bl	__ZNK4Page7GetPortEv
00000000001e42c0	mov	x21, x0
00000000001e42c4	ldr	x0, [x19, #0xe0]
00000000001e42c8	add	x8, sp, #0x8
00000000001e42cc	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
00000000001e42d0	ldr	x8, [x21]
00000000001e42d4	ldr	x8, [x8, #0xb0]
00000000001e42d8	add	x1, sp, #0x8
00000000001e42dc	mov	x0, x21
00000000001e42e0	blr	x8
00000000001e42e4	ldr	x8, [x19, #0xd8]
00000000001e42e8	ldr	x0, [x8, #0x10]
00000000001e42ec	cbz	x0, 0x1e432c
00000000001e42f0	ldr	x8, [x0]
00000000001e42f4	ldr	x8, [x8, #0xb0]
00000000001e42f8	blr	x8
00000000001e42fc	ldr	x0, [x19, #0xd8]
00000000001e4300	bl	__ZNK4Page7GetPortEv
00000000001e4304	mov	x21, x0
00000000001e4308	ldr	x8, [x19, #0xd8]
00000000001e430c	ldr	x0, [x8, #0x10]
00000000001e4310	add	x8, sp, #0x8
00000000001e4314	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
00000000001e4318	ldr	x8, [x21]
00000000001e431c	ldr	x8, [x8, #0xb0]
00000000001e4320	add	x1, sp, #0x8
00000000001e4324	mov	x0, x21
00000000001e4328	blr	x8
00000000001e432c	ldp	q0, q1, [x24]
00000000001e4330	stp	q0, q1, [x20]
00000000001e4334	ldp	x29, x30, [sp, #0x160]
00000000001e4338	ldp	x20, x19, [sp, #0x150]
00000000001e433c	ldp	x22, x21, [sp, #0x140]
00000000001e4340	ldp	x24, x23, [sp, #0x130]
00000000001e4344	ldp	x26, x25, [sp, #0x120]
00000000001e4348	ldp	d9, d8, [sp, #0x110]
00000000001e434c	ldp	d11, d10, [sp, #0x100]
00000000001e4350	ldp	d13, d12, [sp, #0xf0]
00000000001e4354	ldp	d15, d14, [sp, #0xe0]
00000000001e4358	add	sp, sp, #0x170
00000000001e435c	ret
00000000001e4360	add	x0, sp, #0x80
00000000001e4364	add	x1, sp, #0x60
00000000001e4368	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000001e436c	tbnz	w0, #0x0, 0x1e415c
00000000001e4370	cbz	w21, 0x1e432c
00000000001e4374	b	0x1e415c
00000000001e4378	mov	x19, x0
00000000001e437c	add	x0, sp, #0x8
00000000001e4380	bl	__ZN12UndoResetterD1Ev
00000000001e4384	mov	x0, x19
00000000001e4388	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::SPasteAnalysisPropertiesForSelection(CdSelection const*)`

- **符号原名**：`__ZN18CDChemicalProperty36SPasteAnalysisPropertiesForSelectionEPK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：204 行

```asm
00000000001e0fa8	stp	x22, x21, [sp, #-0x30]!
00000000001e0fac	stp	x20, x19, [sp, #0x10]
00000000001e0fb0	stp	x29, x30, [sp, #0x20]
00000000001e0fb4	add	x29, sp, #0x20
00000000001e0fb8	sub	sp, sp, #0x270
00000000001e0fbc	mov	x19, x0
00000000001e0fc0	adrp	x0, 1090 ; 0x622000
00000000001e0fc4	add	x0, x0, #0x97c ; literal pool for: "pastePropertyFormula"
00000000001e0fc8	bl	__Z11GetPrefBoolPKc
00000000001e0fcc	tbnz	w0, #0x0, 0x1e1000
00000000001e0fd0	adrp	x0, 1090 ; 0x622000
00000000001e0fd4	add	x0, x0, #0x991 ; literal pool for: "pastePropertyExactMass"
00000000001e0fd8	bl	__Z11GetPrefBoolPKc
00000000001e0fdc	tbnz	w0, #0x0, 0x1e1000
00000000001e0fe0	adrp	x0, 1090 ; 0x622000
00000000001e0fe4	add	x0, x0, #0x9a8 ; literal pool for: "pastePropertyMolWt"
00000000001e0fe8	bl	__Z11GetPrefBoolPKc
00000000001e0fec	tbnz	w0, #0x0, 0x1e1000
00000000001e0ff0	adrp	x0, 1090 ; 0x622000
00000000001e0ff4	add	x0, x0, #0x9bb ; literal pool for: "pastePropertyMOverZ"
00000000001e0ff8	bl	__Z11GetPrefBoolPKc
00000000001e0ffc	tbz	w0, #0x0, 0x1e11f0
00000000001e1000	cbz	x19, 0x1e1254
00000000001e1004	ldr	x8, [x19, #0x10]
00000000001e1008	cbz	x8, 0x1e1254
00000000001e100c	ldr	x0, [x8, #0x8]
00000000001e1010	ldr	x8, [x0]
00000000001e1014	ldr	x8, [x8, #0xd8]
00000000001e1018	blr	x8
00000000001e101c	cbz	w0, 0x1e1254
00000000001e1020	sub	x8, x29, #0x38
00000000001e1024	stp	xzr, xzr, [x29, #-0x30]
00000000001e1028	add	x8, x8, #0x8
00000000001e102c	stur	x8, [x29, #-0x38]
00000000001e1030	adrp	x0, 1089 ; 0x622000
00000000001e1034	add	x0, x0, #0x97c ; literal pool for: "pastePropertyFormula"
00000000001e1038	bl	__Z11GetPrefBoolPKc
00000000001e103c	cbz	w0, 0x1e1058
00000000001e1040	mov	w8, #0x2
00000000001e1044	str	w8, [sp]
00000000001e1048	sub	x0, x29, #0x38
00000000001e104c	mov	x1, sp
00000000001e1050	mov	x2, sp
00000000001e1054	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e1058	adrp	x0, 1089 ; 0x622000
00000000001e105c	add	x0, x0, #0x991 ; literal pool for: "pastePropertyExactMass"
00000000001e1060	bl	__Z11GetPrefBoolPKc
00000000001e1064	cbz	w0, 0x1e1080
00000000001e1068	mov	w8, #0x3
00000000001e106c	str	w8, [sp]
00000000001e1070	sub	x0, x29, #0x38
00000000001e1074	mov	x1, sp
00000000001e1078	mov	x2, sp
00000000001e107c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e1080	adrp	x0, 1089 ; 0x622000
00000000001e1084	add	x0, x0, #0x9a8 ; literal pool for: "pastePropertyMolWt"
00000000001e1088	bl	__Z11GetPrefBoolPKc
00000000001e108c	cbz	w0, 0x1e10a8
00000000001e1090	mov	w8, #0x4
00000000001e1094	str	w8, [sp]
00000000001e1098	sub	x0, x29, #0x38
00000000001e109c	mov	x1, sp
00000000001e10a0	mov	x2, sp
00000000001e10a4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e10a8	adrp	x0, 1089 ; 0x622000
00000000001e10ac	add	x0, x0, #0x9bb ; literal pool for: "pastePropertyMOverZ"
00000000001e10b0	bl	__Z11GetPrefBoolPKc
00000000001e10b4	cbz	w0, 0x1e10d0
00000000001e10b8	mov	w8, #0x5
00000000001e10bc	str	w8, [sp]
00000000001e10c0	sub	x0, x29, #0x38
00000000001e10c4	mov	x1, sp
00000000001e10c8	mov	x2, sp
00000000001e10cc	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e10d0	adrp	x0, 1089 ; 0x622000
00000000001e10d4	add	x0, x0, #0x9cf ; literal pool for: "pastePropertyAnalysis"
00000000001e10d8	bl	__Z11GetPrefBoolPKc
00000000001e10dc	cbz	w0, 0x1e10f8
00000000001e10e0	mov	w8, #0x6
00000000001e10e4	str	w8, [sp]
00000000001e10e8	sub	x0, x29, #0x38
00000000001e10ec	mov	x1, sp
00000000001e10f0	mov	x2, sp
00000000001e10f4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e10f8	ldur	x8, [x29, #-0x28]
00000000001e10fc	cbz	x8, 0x1e1248
00000000001e1100	mov	x0, x19
00000000001e1104	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
00000000001e1108	ldr	x8, [x19, #0xf0]
00000000001e110c	ldr	x21, [x8, #0x10]
00000000001e1110	sub	x0, x29, #0x38
00000000001e1114	mov	x1, x19
00000000001e1118	mov	x2, #0x0
00000000001e111c	mov	w3, #0x1
00000000001e1120	bl	__ZN18CDChemicalProperty27AddTextDisplayPropertyBelowERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEERK11CdSelectionP12StyledStringIcEb
00000000001e1124	mov	x20, x0
00000000001e1128	cbz	x0, 0x1e1248
00000000001e112c	ldr	x8, [x20, #0xe0]
00000000001e1130	cbz	x8, 0x1e1208
00000000001e1134	mov	x0, x19
00000000001e1138	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
00000000001e113c	cbz	x0, 0x1e1208
00000000001e1140	ldr	x8, [x19]
00000000001e1144	ldr	x8, [x8, #0x10]
00000000001e1148	mov	x0, x19
00000000001e114c	blr	x8
00000000001e1150	mov	x1, x0
00000000001e1154	mov	x0, x20
00000000001e1158	mov	w2, #0x0
00000000001e115c	mov	w3, #0x0
00000000001e1160	bl	__ZN18CDChemicalProperty14UpdatePropertyERK11CDObjectSetI8CDObjectEbb
00000000001e1164	ldr	x21, [x20, #0xe0]
00000000001e1168	mov	x8, sp
00000000001e116c	mov	x0, x21
00000000001e1170	bl	__ZN3Ter7SCreateEP6CDText
00000000001e1174	ldr	x0, [sp]
00000000001e1178	ldr	x8, [x0]
00000000001e117c	ldr	x8, [x8, #0x98]
00000000001e1180	blr	x8
00000000001e1184	ldr	x0, [sp]
00000000001e1188	ldr	x8, [x0]
00000000001e118c	ldr	x8, [x8, #0x128]
00000000001e1190	mov	w1, #0x0
00000000001e1194	blr	x8
00000000001e1198	ldr	x0, [sp]
00000000001e119c	str	xzr, [sp]
00000000001e11a0	cbz	x0, 0x1e11b0
00000000001e11a4	ldr	x8, [x0]
00000000001e11a8	ldr	x8, [x8, #0x8]
00000000001e11ac	blr	x8
00000000001e11b0	ldr	x8, [x21, #0x70]
00000000001e11b4	ldr	x0, [x8, #0x8]
00000000001e11b8	mov	w1, #0xd4
00000000001e11bc	bl	__ZN12DocumentBase11SaveForUndoEi
00000000001e11c0	mov	x0, x19
00000000001e11c4	bl	__ZNK11CdSelection6GetTerEv
00000000001e11c8	ldr	x8, [x0]
00000000001e11cc	ldr	x8, [x8, #0x120]
00000000001e11d0	blr	x8
00000000001e11d4	mov	x0, x20
00000000001e11d8	bl	__ZN18CDChemicalProperty6DeleteEv
00000000001e11dc	ldr	x8, [x21]
00000000001e11e0	ldr	x8, [x8, #0x270]
00000000001e11e4	mov	x0, x21
00000000001e11e8	blr	x8
00000000001e11ec	b	0x1e1248
00000000001e11f0	adrp	x0, 1089 ; 0x622000
00000000001e11f4	add	x0, x0, #0x9cf ; literal pool for: "pastePropertyAnalysis"
00000000001e11f8	bl	__Z11GetPrefBoolPKc
00000000001e11fc	cbz	x19, 0x1e1254
00000000001e1200	tbnz	w0, #0x0, 0x1e1004
00000000001e1204	b	0x1e1254
00000000001e1208	cbz	x21, 0x1e1248
00000000001e120c	ldr	x21, [x19, #0x10]
00000000001e1210	ldr	x8, [x19]
00000000001e1214	ldr	x8, [x8, #0x10]
00000000001e1218	mov	x0, x19
00000000001e121c	blr	x8
00000000001e1220	mov	x2, x0
00000000001e1224	mov	x0, sp
00000000001e1228	mov	x1, x21
00000000001e122c	mov	w3, #0x0
00000000001e1230	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001e1234	mov	x1, sp
00000000001e1238	mov	x0, x20
00000000001e123c	bl	__ZN18CDChemicalProperty18SetupStaticDisplayER14CdSetSelection
00000000001e1240	mov	x0, sp
00000000001e1244	bl	__ZN14CdSetSelectionD1Ev
00000000001e1248	ldur	x1, [x29, #-0x30]
00000000001e124c	sub	x0, x29, #0x38
00000000001e1250	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e1254	add	sp, sp, #0x270
00000000001e1258	ldp	x29, x30, [sp, #0x20]
00000000001e125c	ldp	x20, x19, [sp, #0x10]
00000000001e1260	ldp	x22, x21, [sp], #0x30
00000000001e1264	ret
00000000001e1268	mov	x19, x0
00000000001e126c	mov	x0, sp
00000000001e1270	bl	__ZN14CdSetSelectionD1Ev
00000000001e1274	b	0x1e12c4
00000000001e1278	b	0x1e12c0
00000000001e127c	b	0x1e12c0
00000000001e1280	mov	x19, x0
00000000001e1284	ldr	x0, [sp]
00000000001e1288	str	xzr, [sp]
00000000001e128c	cbz	x0, 0x1e12c4
00000000001e1290	ldr	x8, [x0]
00000000001e1294	ldr	x8, [x8, #0x8]
00000000001e1298	blr	x8
00000000001e129c	b	0x1e12c4
00000000001e12a0	b	0x1e12c0
00000000001e12a4	b	0x1e12c0
00000000001e12a8	b	0x1e12c0
00000000001e12ac	b	0x1e12c0
00000000001e12b0	b	0x1e12c0
00000000001e12b4	b	0x1e12c0
00000000001e12b8	b	0x1e12c0
00000000001e12bc	b	0x1e12c0
00000000001e12c0	mov	x19, x0
00000000001e12c4	ldur	x1, [x29, #-0x30]
00000000001e12c8	sub	x0, x29, #0x38
00000000001e12cc	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e12d0	mov	x0, x19
00000000001e12d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::GenerateDisplayText() const`

- **符号原名**：`__ZNK18CDChemicalProperty19GenerateDisplayTextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：201 行

```asm
00000000001e686c	sub	sp, sp, #0x130
00000000001e6870	stp	x28, x27, [sp, #0xd0]
00000000001e6874	stp	x26, x25, [sp, #0xe0]
00000000001e6878	stp	x24, x23, [sp, #0xf0]
00000000001e687c	stp	x22, x21, [sp, #0x100]
00000000001e6880	stp	x20, x19, [sp, #0x110]
00000000001e6884	stp	x29, x30, [sp, #0x120]
00000000001e6888	add	x29, sp, #0x120
00000000001e688c	mov	x20, x0
00000000001e6890	mov	x19, x8
00000000001e6894	sub	x8, x29, #0x80
00000000001e6898	bl	__ZNK18CDChemicalProperty26GetDefaultDisplayTextStyleEv
00000000001e689c	mov	x0, x19
00000000001e68a0	bl	__ZN17StyledCaptionTextC1Ev
00000000001e68a4	ldr	x26, [x20, #0xa8]
00000000001e68a8	add	x24, x20, #0xb0
00000000001e68ac	cmp	x26, x24
00000000001e68b0	b.eq	0x1e6ad4
00000000001e68b4	add	x8, sp, #0x70
00000000001e68b8	add	x21, x8, #0x18
00000000001e68bc	mov	x25, #-0x3333333333333334
00000000001e68c0	movk	x25, #0xcccd
00000000001e68c4	mov	w28, #0xd
00000000001e68c8	ldr	w1, [x26, #0x1c]
00000000001e68cc	mov	x0, x20
00000000001e68d0	bl	__ZN18CDChemicalProperty22GetPropertyValueByTypeE23CDXChemicalPropertyType
00000000001e68d4	mov	x22, x0
00000000001e68d8	ldr	x8, [x0]
00000000001e68dc	ldr	x8, [x8, #0x18]
00000000001e68e0	blr	x8
00000000001e68e4	cbz	w0, 0x1e6a9c
00000000001e68e8	add	x23, x22, #0x10
00000000001e68ec	add	x8, sp, #0x70
00000000001e68f0	mov	x0, x23
00000000001e68f4	bl	__ZNK17StyledCaptionText7GetTextEv
00000000001e68f8	ldrsb	w8, [sp, #0x87]
00000000001e68fc	ldr	x9, [sp, #0x78]
00000000001e6900	and	x10, x8, #0xff
00000000001e6904	cmp	w8, #0x0
00000000001e6908	csel	x27, x9, x10, lt
00000000001e690c	tbnz	w8, #0x1f, 0x1e6918
00000000001e6910	cbnz	x27, 0x1e6924
00000000001e6914	b	0x1e6a9c
00000000001e6918	ldr	x0, [sp, #0x70]
00000000001e691c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6920	cbz	x27, 0x1e6a9c
00000000001e6924	ldrsb	w8, [x22, #0x27]
00000000001e6928	tbnz	w8, #0x1f, 0x1e6940
00000000001e692c	ldr	q0, [x23]
00000000001e6930	str	q0, [sp, #0x70]
00000000001e6934	ldr	x8, [x23, #0x10]
00000000001e6938	str	x8, [sp, #0x80]
00000000001e693c	b	0x1e694c
00000000001e6940	ldp	x1, x2, [x22, #0x10]
00000000001e6944	add	x0, sp, #0x70
00000000001e6948	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001e694c	stp	xzr, xzr, [x21]
00000000001e6950	str	xzr, [x21, #0x10]
00000000001e6954	ldp	x1, x2, [x22, #0x28]
00000000001e6958	sub	x8, x2, x1
00000000001e695c	asr	x8, x8, #3
00000000001e6960	mul	x3, x8, x25
00000000001e6964	mov	x0, x21
00000000001e6968	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000001e696c	ldrsb	w8, [x22, #0x57]
00000000001e6970	tbnz	w8, #0x1f, 0x1e698c
00000000001e6974	add	x8, x22, #0x40
00000000001e6978	ldr	q0, [x8]
00000000001e697c	str	q0, [sp, #0x50]
00000000001e6980	ldr	x8, [x8, #0x10]
00000000001e6984	str	x8, [sp, #0x60]
00000000001e6988	b	0x1e6998
00000000001e698c	ldp	x1, x2, [x22, #0x40]
00000000001e6990	add	x0, sp, #0x50
00000000001e6994	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001e6998	add	x8, sp, #0x20
00000000001e699c	mov	x0, x19
00000000001e69a0	bl	__ZNK17StyledCaptionText7GetTextEv
00000000001e69a4	ldrsb	w8, [sp, #0x37]
00000000001e69a8	tbnz	w8, #0x1f, 0x1e69b4
00000000001e69ac	cbnz	w8, 0x1e69c0
00000000001e69b0	b	0x1e6a18
00000000001e69b4	ldp	x0, x22, [sp, #0x20]
00000000001e69b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e69bc	cbz	x22, 0x1e6a18
00000000001e69c0	mov	w8, #0x1
00000000001e69c4	strb	w8, [sp, #0x1f]
00000000001e69c8	strh	w28, [sp, #0x8]
00000000001e69cc	add	x0, sp, #0x20
00000000001e69d0	add	x1, sp, #0x8
00000000001e69d4	sub	x2, x29, #0x80
00000000001e69d8	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000001e69dc	add	x1, sp, #0x20
00000000001e69e0	mov	x0, x19
00000000001e69e4	bl	__ZN17StyledCaptionTextpLERKS_
00000000001e69e8	ldr	x0, [sp, #0x38]
00000000001e69ec	cbz	x0, 0x1e69f8
00000000001e69f0	str	x0, [sp, #0x40]
00000000001e69f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e69f8	ldrsb	w8, [sp, #0x37]
00000000001e69fc	tbz	w8, #0x1f, 0x1e6a08
00000000001e6a00	ldr	x0, [sp, #0x20]
00000000001e6a04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6a08	ldrsb	w8, [sp, #0x1f]
00000000001e6a0c	tbz	w8, #0x1f, 0x1e6a18
00000000001e6a10	ldr	x0, [sp, #0x8]
00000000001e6a14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6a18	add	x0, sp, #0x20
00000000001e6a1c	add	x1, sp, #0x50
00000000001e6a20	sub	x2, x29, #0x80
00000000001e6a24	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000001e6a28	add	x1, sp, #0x20
00000000001e6a2c	mov	x0, x19
00000000001e6a30	bl	__ZN17StyledCaptionTextpLERKS_
00000000001e6a34	ldr	x0, [sp, #0x38]
00000000001e6a38	cbz	x0, 0x1e6a44
00000000001e6a3c	str	x0, [sp, #0x40]
00000000001e6a40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6a44	ldrsb	w8, [sp, #0x37]
00000000001e6a48	tbz	w8, #0x1f, 0x1e6a54
00000000001e6a4c	ldr	x0, [sp, #0x20]
00000000001e6a50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6a54	add	x0, sp, #0x70
00000000001e6a58	sub	x1, x29, #0x80
00000000001e6a5c	bl	__ZN17StyledCaptionText17MergeCaptionStyleERK19CaptionStyleElement
00000000001e6a60	add	x1, sp, #0x70
00000000001e6a64	mov	x0, x19
00000000001e6a68	bl	__ZN17StyledCaptionTextpLERKS_
00000000001e6a6c	ldrsb	w8, [sp, #0x67]
00000000001e6a70	tbz	w8, #0x1f, 0x1e6a7c
00000000001e6a74	ldr	x0, [sp, #0x50]
00000000001e6a78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6a7c	ldr	x0, [sp, #0x88]
00000000001e6a80	cbz	x0, 0x1e6a8c
00000000001e6a84	str	x0, [sp, #0x90]
00000000001e6a88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6a8c	ldrsb	w8, [sp, #0x87]
00000000001e6a90	tbz	w8, #0x1f, 0x1e6a9c
00000000001e6a94	ldr	x0, [sp, #0x70]
00000000001e6a98	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6a9c	ldr	x9, [x26, #0x8]
00000000001e6aa0	cbz	x9, 0x1e6ab4
00000000001e6aa4	mov	x8, x9
00000000001e6aa8	ldr	x9, [x9]
00000000001e6aac	cbnz	x9, 0x1e6aa4
00000000001e6ab0	b	0x1e6ac8
00000000001e6ab4	ldr	x8, [x26, #0x10]
00000000001e6ab8	ldr	x9, [x8]
00000000001e6abc	cmp	x9, x26
00000000001e6ac0	mov	x26, x8
00000000001e6ac4	b.ne	0x1e6ab4
00000000001e6ac8	mov	x26, x8
00000000001e6acc	cmp	x8, x24
00000000001e6ad0	b.ne	0x1e68c8
00000000001e6ad4	ldp	x29, x30, [sp, #0x120]
00000000001e6ad8	ldp	x20, x19, [sp, #0x110]
00000000001e6adc	ldp	x22, x21, [sp, #0x100]
00000000001e6ae0	ldp	x24, x23, [sp, #0xf0]
00000000001e6ae4	ldp	x26, x25, [sp, #0xe0]
00000000001e6ae8	ldp	x28, x27, [sp, #0xd0]
00000000001e6aec	add	sp, sp, #0x130
00000000001e6af0	ret
00000000001e6af4	b	0x1e6b7c
00000000001e6af8	mov	x20, x0
00000000001e6afc	b	0x1e6b70
00000000001e6b00	mov	x20, x0
00000000001e6b04	add	x0, sp, #0x20
00000000001e6b08	bl	__ZN17StyledCaptionTextD1Ev
00000000001e6b0c	b	0x1e6b14
00000000001e6b10	mov	x20, x0
00000000001e6b14	ldrsb	w8, [sp, #0x1f]
00000000001e6b18	tbz	w8, #0x1f, 0x1e6b60
00000000001e6b1c	ldr	x0, [sp, #0x8]
00000000001e6b20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6b24	b	0x1e6b60
00000000001e6b28	mov	x20, x0
00000000001e6b2c	add	x0, sp, #0x20
00000000001e6b30	bl	__ZN17StyledCaptionTextD1Ev
00000000001e6b34	b	0x1e6b60
00000000001e6b38	b	0x1e6b5c
00000000001e6b3c	b	0x1e6b5c
00000000001e6b40	mov	x20, x0
00000000001e6b44	ldrsb	w8, [sp, #0x87]
00000000001e6b48	tbz	w8, #0x1f, 0x1e6b80
00000000001e6b4c	ldr	x0, [sp, #0x70]
00000000001e6b50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6b54	b	0x1e6b80
00000000001e6b58	b	0x1e6b7c
00000000001e6b5c	mov	x20, x0
00000000001e6b60	ldrsb	w8, [sp, #0x67]
00000000001e6b64	tbz	w8, #0x1f, 0x1e6b70
00000000001e6b68	ldr	x0, [sp, #0x50]
00000000001e6b6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6b70	add	x0, sp, #0x70
00000000001e6b74	bl	__ZN17StyledCaptionTextD1Ev
00000000001e6b78	b	0x1e6b80
00000000001e6b7c	mov	x20, x0
00000000001e6b80	mov	x0, x19
00000000001e6b84	bl	__ZN17StyledCaptionTextD1Ev
00000000001e6b88	mov	x0, x20
00000000001e6b8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::UpdateDisplayText() const`

- **符号原名**：`__ZNK18CDChemicalProperty17UpdateDisplayTextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：185 行

```asm
00000000001e64d0	sub	sp, sp, #0x90
00000000001e64d4	stp	x22, x21, [sp, #0x60]
00000000001e64d8	stp	x20, x19, [sp, #0x70]
00000000001e64dc	stp	x29, x30, [sp, #0x80]
00000000001e64e0	add	x29, sp, #0x80
00000000001e64e4	ldrb	w8, [x0, #0xa0]
00000000001e64e8	cbz	w8, 0x1e6504
00000000001e64ec	mov	x19, x0
00000000001e64f0	ldr	w8, [x0, #0x100]
00000000001e64f4	cbnz	w8, 0x1e6504
00000000001e64f8	mov	x0, x19
00000000001e64fc	bl	__ZNK18CDChemicalProperty28IsPropertyValueUpdatePendingEv
00000000001e6500	tbz	w0, #0x0, 0x1e6520
00000000001e6504	mov	w19, #0x0
00000000001e6508	mov	x0, x19
00000000001e650c	ldp	x29, x30, [sp, #0x80]
00000000001e6510	ldp	x20, x19, [sp, #0x70]
00000000001e6514	ldp	x22, x21, [sp, #0x60]
00000000001e6518	add	sp, sp, #0x90
00000000001e651c	ret
00000000001e6520	ldr	x0, [x19, #0xe0]
00000000001e6524	ldr	x8, [x0]
00000000001e6528	ldr	x8, [x8, #0x28]
00000000001e652c	mov	w1, #0x1
00000000001e6530	blr	x8
00000000001e6534	add	x8, sp, #0x30
00000000001e6538	mov	x0, x19
00000000001e653c	bl	__ZNK18CDChemicalProperty19GenerateDisplayTextEv
00000000001e6540	add	x8, sp, #0x18
00000000001e6544	add	x0, sp, #0x30
00000000001e6548	bl	__ZNK17StyledCaptionText7GetTextEv
00000000001e654c	ldrsb	w8, [sp, #0x2f]
00000000001e6550	tbnz	w8, #0x1f, 0x1e65dc
00000000001e6554	cbz	w8, 0x1e65e8
00000000001e6558	add	x8, sp, #0x18
00000000001e655c	add	x0, sp, #0x30
00000000001e6560	bl	__ZNK17StyledCaptionText7GetTextEv
00000000001e6564	ldr	x9, [x19, #0xe0]
00000000001e6568	ldrb	w8, [sp, #0x2f]
00000000001e656c	sxtb	w10, w8
00000000001e6570	ldr	x11, [sp, #0x20]
00000000001e6574	cmp	w10, #0x0
00000000001e6578	csel	x2, x11, x8, lt
00000000001e657c	ldrb	w11, [x9, #0x107]
00000000001e6580	sxtb	w10, w11
00000000001e6584	ldr	x12, [x9, #0xf8]
00000000001e6588	cmp	w10, #0x0
00000000001e658c	csel	x11, x12, x11, lt
00000000001e6590	cmp	x2, x11
00000000001e6594	b.ne	0x1e6604
00000000001e6598	ldr	x11, [x9, #0xf0]!
00000000001e659c	cmp	w10, #0x0
00000000001e65a0	csel	x1, x11, x9, lt
00000000001e65a4	tbnz	w8, #0x7, 0x1e6614
00000000001e65a8	cbz	x2, 0x1e6724
00000000001e65ac	mov	x9, #0x0
00000000001e65b0	sub	x8, x8, #0x1
00000000001e65b4	add	x10, sp, #0x18
00000000001e65b8	ldrb	w11, [x10, x9]
00000000001e65bc	ldrb	w12, [x1, x9]
00000000001e65c0	cmp	w11, w12
00000000001e65c4	ccmp	x8, x9, #0x4, eq
00000000001e65c8	add	x9, x9, #0x1
00000000001e65cc	b.ne	0x1e65b8
00000000001e65d0	cmp	w11, w12
00000000001e65d4	b.ne	0x1e6630
00000000001e65d8	b	0x1e6724
00000000001e65dc	ldp	x0, x20, [sp, #0x18]
00000000001e65e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e65e4	cbnz	x20, 0x1e6558
00000000001e65e8	ldr	x0, [x19, #0xe0]
00000000001e65ec	ldr	x8, [x0]
00000000001e65f0	ldr	x8, [x8, #0x28]
00000000001e65f4	mov	w1, #0x0
00000000001e65f8	blr	x8
00000000001e65fc	mov	w19, #0x0
00000000001e6600	b	0x1e6728
00000000001e6604	tbz	w8, #0x7, 0x1e6630
00000000001e6608	ldr	x0, [sp, #0x18]
00000000001e660c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6610	b	0x1e6630
00000000001e6614	ldr	x20, [sp, #0x18]
00000000001e6618	mov	x0, x20
00000000001e661c	bl	0x575e84 ; symbol stub for: _memcmp
00000000001e6620	mov	x21, x0
00000000001e6624	mov	x0, x20
00000000001e6628	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e662c	cbz	w21, 0x1e6724
00000000001e6630	ldr	x20, [x19, #0xe0]
00000000001e6634	mov	w0, #0x50
00000000001e6638	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e663c	mov	x21, x0
00000000001e6640	mov	x1, x20
00000000001e6644	bl	__ZN13UndoTitleTextC1EP6CDText
00000000001e6648	ldr	x8, [x20]
00000000001e664c	ldr	x8, [x8, #0x1c8]
00000000001e6650	mov	x0, x20
00000000001e6654	mov	x1, x21
00000000001e6658	mov	w2, #0x0
00000000001e665c	blr	x8
00000000001e6660	ldr	x0, [x19, #0xe0]
00000000001e6664	stp	xzr, xzr, [sp, #0x18]
00000000001e6668	str	xzr, [sp, #0x28]
00000000001e666c	add	x1, sp, #0x18
00000000001e6670	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
00000000001e6674	ldr	x0, [sp, #0x18]
00000000001e6678	cbz	x0, 0x1e6684
00000000001e667c	str	x0, [sp, #0x20]
00000000001e6680	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6684	add	x8, sp, #0x18
00000000001e6688	add	x0, sp, #0x30
00000000001e668c	bl	__ZNK17StyledCaptionText16GetCaptionStylesEv
00000000001e6690	ldr	x20, [sp, #0x18]
00000000001e6694	ldr	x8, [sp, #0x20]
00000000001e6698	cmp	x20, x8
00000000001e669c	b.eq	0x1e66b8
00000000001e66a0	ldr	x0, [x19, #0xe0]
00000000001e66a4	mov	x1, x20
00000000001e66a8	mov	w2, #0xff
00000000001e66ac	bl	__ZN6CDText11InsertStyleERK19CaptionStyleElementh
00000000001e66b0	add	x20, x20, #0x28
00000000001e66b4	b	0x1e6694
00000000001e66b8	ldr	x20, [x19, #0xe0]
00000000001e66bc	mov	x8, sp
00000000001e66c0	add	x0, sp, #0x30
00000000001e66c4	bl	__ZNK17StyledCaptionText7GetTextEv
00000000001e66c8	ldr	x8, [x20]
00000000001e66cc	ldr	x8, [x8, #0x480]
00000000001e66d0	mov	x1, sp
00000000001e66d4	mov	x0, x20
00000000001e66d8	mov	w2, #0x0
00000000001e66dc	blr	x8
00000000001e66e0	ldrsb	w8, [sp, #0x17]
00000000001e66e4	tbz	w8, #0x1f, 0x1e66f0
00000000001e66e8	ldr	x0, [sp]
00000000001e66ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e66f0	ldr	x8, [x19, #0xd8]
00000000001e66f4	add	x0, x8, #0x518
00000000001e66f8	bl	__ZNK12CdAllObjects10InvalidateEv
00000000001e66fc	ldr	x0, [x19, #0xe0]
00000000001e6700	ldr	x8, [x0]
00000000001e6704	ldr	x8, [x8, #0x1c0]
00000000001e6708	blr	x8
00000000001e670c	ldr	x0, [sp, #0x18]
00000000001e6710	cbz	x0, 0x1e671c
00000000001e6714	str	x0, [sp, #0x20]
00000000001e6718	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e671c	mov	w19, #0x1
00000000001e6720	b	0x1e6728
00000000001e6724	mov	w19, #0x0
00000000001e6728	ldr	x0, [sp, #0x48]
00000000001e672c	cbz	x0, 0x1e6738
00000000001e6730	str	x0, [sp, #0x50]
00000000001e6734	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6738	ldrsb	w8, [sp, #0x47]
00000000001e673c	tbz	w8, #0x1f, 0x1e6508
00000000001e6740	ldr	x0, [sp, #0x30]
00000000001e6744	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6748	b	0x1e6508
00000000001e674c	mov	x19, x0
00000000001e6750	ldrsb	w8, [sp, #0x17]
00000000001e6754	tbz	w8, #0x1f, 0x1e6794
00000000001e6758	ldr	x0, [sp]
00000000001e675c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6760	b	0x1e6794
00000000001e6764	b	0x1e6790
00000000001e6768	b	0x1e6788
00000000001e676c	b	0x1e6790
00000000001e6770	mov	x19, x0
00000000001e6774	mov	x0, x21
00000000001e6778	b	0x1e67a0
00000000001e677c	b	0x1e6788
00000000001e6780	b	0x1e6790
00000000001e6784	b	0x1e6788
00000000001e6788	mov	x19, x0
00000000001e678c	b	0x1e67a4
00000000001e6790	mov	x19, x0
00000000001e6794	ldr	x0, [sp, #0x18]
00000000001e6798	cbz	x0, 0x1e67a4
00000000001e679c	str	x0, [sp, #0x20]
00000000001e67a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e67a4	add	x0, sp, #0x30
00000000001e67a8	bl	__ZN17StyledCaptionTextD1Ev
00000000001e67ac	mov	x0, x19
00000000001e67b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::GetPropNameFromString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18CDChemicalProperty21GetPropNameFromStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：173 行

```asm
00000000001e78ac	sub	sp, sp, #0x50
00000000001e78b0	stp	x22, x21, [sp, #0x20]
00000000001e78b4	stp	x20, x19, [sp, #0x30]
00000000001e78b8	stp	x29, x30, [sp, #0x40]
00000000001e78bc	add	x29, sp, #0x40
00000000001e78c0	mov	x21, x2
00000000001e78c4	mov	x22, x1
00000000001e78c8	mov	x20, x0
00000000001e78cc	mov	x19, x8
00000000001e78d0	stp	xzr, xzr, [x8]
00000000001e78d4	str	xzr, [x8, #0x10]
00000000001e78d8	ldrb	w8, [x1, #0x17]
00000000001e78dc	sxtb	w9, w8
00000000001e78e0	ldr	x10, [x1, #0x8]
00000000001e78e4	cmp	w9, #0x0
00000000001e78e8	csel	x2, x10, x8, lt
00000000001e78ec	ldrb	w10, [x21, #0x17]
00000000001e78f0	sxtb	w9, w10
00000000001e78f4	ldr	x11, [x21, #0x8]
00000000001e78f8	cmp	w9, #0x0
00000000001e78fc	csel	x10, x11, x10, lt
00000000001e7900	cmp	x2, x10
00000000001e7904	b.ne	0x1e7950
00000000001e7908	ldr	x10, [x21]
00000000001e790c	cmp	w9, #0x0
00000000001e7910	csel	x1, x10, x21, lt
00000000001e7914	tbnz	w8, #0x7, 0x1e7944
00000000001e7918	cbz	x2, 0x1e7ae0
00000000001e791c	mov	x9, x22
00000000001e7920	ldrb	w10, [x9]
00000000001e7924	ldrb	w11, [x1]
00000000001e7928	cmp	w10, w11
00000000001e792c	b.ne	0x1e7950
00000000001e7930	add	x9, x9, #0x1
00000000001e7934	add	x1, x1, #0x1
00000000001e7938	subs	x8, x8, #0x1
00000000001e793c	b.ne	0x1e7920
00000000001e7940	b	0x1e7ae0
00000000001e7944	ldr	x0, [x22]
00000000001e7948	bl	0x575e84 ; symbol stub for: _memcmp
00000000001e794c	cbz	w0, 0x1e7ae0
00000000001e7950	mov	x0, x19
00000000001e7954	mov	x1, x22
00000000001e7958	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e795c	ldrb	w9, [x19, #0x17]
00000000001e7960	sxtb	w8, w9
00000000001e7964	ldp	x10, x11, [x19]
00000000001e7968	cmp	w8, #0x0
00000000001e796c	csel	x8, x10, x19, lt
00000000001e7970	csel	x12, x11, x9, lt
00000000001e7974	ldrb	w9, [x21, #0x17]
00000000001e7978	sxtb	w10, w9
00000000001e797c	ldp	x11, x13, [x21]
00000000001e7980	cmp	w10, #0x0
00000000001e7984	csel	x10, x11, x21, lt
00000000001e7988	csel	x11, x13, x9, lt
00000000001e798c	add	x9, x8, x12
00000000001e7990	cmp	x12, #0x0
00000000001e7994	ccmp	x11, #0x0, #0x4, ne
00000000001e7998	mov	x13, x9
00000000001e799c	b.ne	0x1e7a2c
00000000001e79a0	sub	x14, x13, x8
00000000001e79a4	cmp	x13, x9
00000000001e79a8	ccmp	x11, #0x0, #0x4, eq
00000000001e79ac	csinv	x13, x14, xzr, eq
00000000001e79b0	cbz	x11, 0x1e7a8c
00000000001e79b4	cmn	x13, #0x1
00000000001e79b8	b.eq	0x1e7a8c
00000000001e79bc	sub	x14, x12, x11
00000000001e79c0	cmp	x13, x14
00000000001e79c4	b.ne	0x1e7a8c
00000000001e79c8	cbz	x12, 0x1e7af4
00000000001e79cc	ldrb	w13, [x10]
00000000001e79d0	mov	x14, x8
00000000001e79d4	mov	x12, x9
00000000001e79d8	ldrb	w15, [x14]
00000000001e79dc	cmp	w15, w13
00000000001e79e0	b.eq	0x1e79f4
00000000001e79e4	add	x14, x14, #0x1
00000000001e79e8	cmp	x14, x9
00000000001e79ec	b.ne	0x1e79d8
00000000001e79f0	b	0x1e7af8
00000000001e79f4	mov	w15, #0x1
00000000001e79f8	cmp	x11, x15
00000000001e79fc	b.eq	0x1e7a24
00000000001e7a00	add	x16, x14, x15
00000000001e7a04	cmp	x16, x9
00000000001e7a08	b.eq	0x1e7af8
00000000001e7a0c	ldrb	w16, [x16]
00000000001e7a10	ldrb	w17, [x10, x15]
00000000001e7a14	add	x15, x15, #0x1
00000000001e7a18	cmp	w16, w17
00000000001e7a1c	b.eq	0x1e79f8
00000000001e7a20	b	0x1e79e4
00000000001e7a24	mov	x12, x14
00000000001e7a28	b	0x1e79e4
00000000001e7a2c	ldrb	w14, [x10]
00000000001e7a30	mov	x15, x8
00000000001e7a34	mov	x13, x9
00000000001e7a38	ldrb	w16, [x15]
00000000001e7a3c	cmp	w16, w14
00000000001e7a40	b.eq	0x1e7a54
00000000001e7a44	add	x15, x15, #0x1
00000000001e7a48	cmp	x15, x9
00000000001e7a4c	b.ne	0x1e7a38
00000000001e7a50	b	0x1e79a0
00000000001e7a54	mov	w16, #0x1
00000000001e7a58	cmp	x11, x16
00000000001e7a5c	b.eq	0x1e7a84
00000000001e7a60	add	x17, x15, x16
00000000001e7a64	cmp	x17, x9
00000000001e7a68	b.eq	0x1e79a0
00000000001e7a6c	ldrb	w17, [x17]
00000000001e7a70	ldrb	w0, [x10, x16]
00000000001e7a74	add	x16, x16, #0x1
00000000001e7a78	cmp	w17, w0
00000000001e7a7c	b.eq	0x1e7a58
00000000001e7a80	b	0x1e7a44
00000000001e7a84	mov	x13, x15
00000000001e7a88	b	0x1e7a44
00000000001e7a8c	ldrb	w8, [x20, #0xa0]
00000000001e7a90	cbz	w8, 0x1e7b10
00000000001e7a94	adrp	x1, 1083 ; 0x622000
00000000001e7a98	add	x1, x1, #0xbc6 ; literal pool for: "This change to the text has caused auto-updating to be disabled."
00000000001e7a9c	add	x0, sp, #0x8
00000000001e7aa0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e7aa4	add	x1, sp, #0x8
00000000001e7aa8	mov	w0, #0x2
00000000001e7aac	mov	x2, #0x0
00000000001e7ab0	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
00000000001e7ab4	ldrsb	w8, [sp, #0x1f]
00000000001e7ab8	tbz	w8, #0x1f, 0x1e7ac4
00000000001e7abc	ldr	x0, [sp, #0x8]
00000000001e7ac0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e7ac4	mov	x0, x20
00000000001e7ac8	bl	__ZN18CDChemicalProperty10DeactivateEv
00000000001e7acc	adrp	x1, 1069 ; 0x614000
00000000001e7ad0	add	x1, x1, #0xcff ; literal pool for: ""
00000000001e7ad4	mov	x0, x19
00000000001e7ad8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001e7adc	b	0x1e7b10
00000000001e7ae0	adrp	x1, 1069 ; 0x614000
00000000001e7ae4	add	x1, x1, #0xcff ; literal pool for: ""
00000000001e7ae8	mov	x0, x19
00000000001e7aec	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001e7af0	b	0x1e7b10
00000000001e7af4	mov	x12, x9
00000000001e7af8	sub	x8, x12, x8
00000000001e7afc	cmp	x12, x9
00000000001e7b00	csinv	x1, x8, xzr, ne
00000000001e7b04	mov	x0, x19
00000000001e7b08	mov	x2, #-0x1
00000000001e7b0c	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000001e7b10	ldp	x29, x30, [sp, #0x40]
00000000001e7b14	ldp	x20, x19, [sp, #0x30]
00000000001e7b18	ldp	x22, x21, [sp, #0x20]
00000000001e7b1c	add	sp, sp, #0x50
00000000001e7b20	ret
00000000001e7b24	mov	x20, x0
00000000001e7b28	ldrsb	w8, [sp, #0x1f]
00000000001e7b2c	tbz	w8, #0x1f, 0x1e7b48
00000000001e7b30	ldr	x0, [sp, #0x8]
00000000001e7b34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e7b38	b	0x1e7b48
00000000001e7b3c	b	0x1e7b44
00000000001e7b40	b	0x1e7b44
00000000001e7b44	mov	x20, x0
00000000001e7b48	ldrsb	w8, [x19, #0x17]
00000000001e7b4c	tbz	w8, #0x1f, 0x1e7b58
00000000001e7b50	ldr	x0, [x19]
00000000001e7b54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e7b58	mov	x0, x20
00000000001e7b5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::UpdateFragmentCount()`

- **符号原名**：`__ZN18CDChemicalProperty19UpdateFragmentCountEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：168 行

```asm
00000000001e5acc	sub	sp, sp, #0x80
00000000001e5ad0	stp	x28, x27, [sp, #0x20]
00000000001e5ad4	stp	x26, x25, [sp, #0x30]
00000000001e5ad8	stp	x24, x23, [sp, #0x40]
00000000001e5adc	stp	x22, x21, [sp, #0x50]
00000000001e5ae0	stp	x20, x19, [sp, #0x60]
00000000001e5ae4	stp	x29, x30, [sp, #0x70]
00000000001e5ae8	add	x29, sp, #0x70
00000000001e5aec	ldr	x8, [x0, #0xd8]
00000000001e5af0	ldr	x8, [x8, #0x8]
00000000001e5af4	ldrb	w8, [x8, #0x270]
00000000001e5af8	cbnz	w8, 0x1e5d18
00000000001e5afc	mov	x19, x0
00000000001e5b00	mov	x8, sp
00000000001e5b04	add	x25, x8, #0x8
00000000001e5b08	stp	xzr, xzr, [sp, #0x8]
00000000001e5b0c	str	x25, [sp]
00000000001e5b10	ldr	x27, [x0, #0x10]
00000000001e5b14	add	x26, x0, #0x18
00000000001e5b18	cmp	x27, x26
00000000001e5b1c	b.eq	0x1e5ca4
00000000001e5b20	adrp	x20, 1198 ; 0x693000
00000000001e5b24	add	x20, x20, #0x818
00000000001e5b28	adrp	x21, 1200 ; 0x695000
00000000001e5b2c	add	x21, x21, #0xa68
00000000001e5b30	adrp	x22, 1203 ; 0x698000
00000000001e5b34	add	x22, x22, #0x948
00000000001e5b38	adrp	x23, 1180 ; 0x681000
00000000001e5b3c	add	x23, x23, #0xf18
00000000001e5b40	ldr	x24, [x27, #0x20]
00000000001e5b44	cbz	x24, 0x1e5c64
00000000001e5b48	mov	x0, x24
00000000001e5b4c	mov	x1, x20
00000000001e5b50	mov	x2, x21
00000000001e5b54	mov	x3, #0x0
00000000001e5b58	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001e5b5c	cbz	x0, 0x1e5ba8
00000000001e5b60	ldr	x8, [x0]
00000000001e5b64	ldr	x8, [x8, #0x38]
00000000001e5b68	mov	w1, #0x0
00000000001e5b6c	blr	x8
00000000001e5b70	mov	x24, x0
00000000001e5b74	str	x0, [sp, #0x18]
00000000001e5b78	cbz	x0, 0x1e5b90
00000000001e5b7c	mov	x0, sp
00000000001e5b80	add	x1, sp, #0x18
00000000001e5b84	bl	__ZNKSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e5b88	cmp	x25, x0
00000000001e5b8c	b.ne	0x1e5c64
00000000001e5b90	str	x24, [sp, #0x18]
00000000001e5b94	mov	x0, sp
00000000001e5b98	add	x1, sp, #0x18
00000000001e5b9c	add	x2, sp, #0x18
00000000001e5ba0	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001e5ba4	b	0x1e5c64
00000000001e5ba8	mov	x0, x24
00000000001e5bac	mov	x1, x20
00000000001e5bb0	mov	x2, x22
00000000001e5bb4	mov	x3, #0x0
00000000001e5bb8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001e5bbc	cbz	x0, 0x1e5c08
00000000001e5bc0	ldr	x8, [x0]
00000000001e5bc4	ldr	x8, [x8, #0x38]
00000000001e5bc8	mov	w1, #0x0
00000000001e5bcc	blr	x8
00000000001e5bd0	mov	x24, x0
00000000001e5bd4	str	x0, [sp, #0x18]
00000000001e5bd8	cbz	x0, 0x1e5bf0
00000000001e5bdc	mov	x0, sp
00000000001e5be0	add	x1, sp, #0x18
00000000001e5be4	bl	__ZNKSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e5be8	cmp	x25, x0
00000000001e5bec	b.ne	0x1e5c64
00000000001e5bf0	str	x24, [sp, #0x18]
00000000001e5bf4	mov	x0, sp
00000000001e5bf8	add	x1, sp, #0x18
00000000001e5bfc	add	x2, sp, #0x18
00000000001e5c00	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001e5c04	b	0x1e5c64
00000000001e5c08	mov	x0, x24
00000000001e5c0c	mov	x1, x20
00000000001e5c10	mov	x2, x23
00000000001e5c14	mov	x3, #0x0
00000000001e5c18	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001e5c1c	cbz	x0, 0x1e5c64
00000000001e5c20	ldr	x8, [x0]
00000000001e5c24	ldr	x8, [x8, #0x38]
00000000001e5c28	mov	w1, #0x0
00000000001e5c2c	blr	x8
00000000001e5c30	mov	x24, x0
00000000001e5c34	str	x0, [sp, #0x18]
00000000001e5c38	cbz	x0, 0x1e5c50
00000000001e5c3c	mov	x0, sp
00000000001e5c40	add	x1, sp, #0x18
00000000001e5c44	bl	__ZNKSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e5c48	cmp	x25, x0
00000000001e5c4c	b.ne	0x1e5c64
00000000001e5c50	str	x24, [sp, #0x18]
00000000001e5c54	mov	x0, sp
00000000001e5c58	add	x1, sp, #0x18
00000000001e5c5c	add	x2, sp, #0x18
00000000001e5c60	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001e5c64	ldr	x9, [x27, #0x8]
00000000001e5c68	cbz	x9, 0x1e5c7c
00000000001e5c6c	mov	x8, x9
00000000001e5c70	ldr	x9, [x9]
00000000001e5c74	cbnz	x9, 0x1e5c6c
00000000001e5c78	b	0x1e5c90
00000000001e5c7c	ldr	x8, [x27, #0x10]
00000000001e5c80	ldr	x9, [x8]
00000000001e5c84	cmp	x9, x27
00000000001e5c88	mov	x27, x8
00000000001e5c8c	b.ne	0x1e5c7c
00000000001e5c90	mov	x27, x8
00000000001e5c94	cmp	x8, x26
00000000001e5c98	b.ne	0x1e5b40
00000000001e5c9c	ldr	x8, [sp, #0x10]
00000000001e5ca0	b	0x1e5ca8
00000000001e5ca4	mov	x8, #0x0
00000000001e5ca8	ldrsw	x9, [x19, #0x68]
00000000001e5cac	cmp	x8, x9
00000000001e5cb0	b.eq	0x1e5d0c
00000000001e5cb4	ldr	x20, [x19, #0xe0]
00000000001e5cb8	mov	w0, #0x28
00000000001e5cbc	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e5cc0	mov	x21, x0
00000000001e5cc4	ldr	x8, [x19, #0xd8]
00000000001e5cc8	ldr	x1, [x8, #0x8]
00000000001e5ccc	mov	w2, #0x110
00000000001e5cd0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e5cd4	adrp	x8, 1197 ; 0x692000
00000000001e5cd8	add	x8, x8, #0xa40
00000000001e5cdc	str	x8, [x21]
00000000001e5ce0	str	x19, [x21, #0x18]
00000000001e5ce4	ldr	w8, [x19, #0x68]
00000000001e5ce8	str	w8, [x21, #0x20]
00000000001e5cec	ldr	x8, [x20]
00000000001e5cf0	ldr	x8, [x8, #0x1c8]
00000000001e5cf4	mov	x0, x20
00000000001e5cf8	mov	x1, x21
00000000001e5cfc	mov	w2, #0x1
00000000001e5d00	blr	x8
00000000001e5d04	ldr	x8, [sp, #0x10]
00000000001e5d08	str	w8, [x19, #0x68]
00000000001e5d0c	ldr	x1, [sp, #0x8]
00000000001e5d10	mov	x0, sp
00000000001e5d14	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e5d18	ldp	x29, x30, [sp, #0x70]
00000000001e5d1c	ldp	x20, x19, [sp, #0x60]
00000000001e5d20	ldp	x22, x21, [sp, #0x50]
00000000001e5d24	ldp	x24, x23, [sp, #0x40]
00000000001e5d28	ldp	x26, x25, [sp, #0x30]
00000000001e5d2c	ldp	x28, x27, [sp, #0x20]
00000000001e5d30	add	sp, sp, #0x80
00000000001e5d34	ret
00000000001e5d38	mov	x19, x0
00000000001e5d3c	mov	x0, x21
00000000001e5d40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e5d44	b	0x1e5d58
00000000001e5d48	b	0x1e5d54
00000000001e5d4c	b	0x1e5d54
00000000001e5d50	b	0x1e5d54
00000000001e5d54	mov	x19, x0
00000000001e5d58	ldr	x1, [sp, #0x8]
00000000001e5d5c	mov	x0, sp
00000000001e5d60	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e5d64	mov	x0, x19
00000000001e5d68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::IsDuplicate(CDObjectSet<CDObject> const&, bool, bool)`

- **符号原名**：`__ZN18CDChemicalProperty11IsDuplicateERK11CDObjectSetI8CDObjectEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：152 行

```asm
00000000001e3bcc	sub	sp, sp, #0xa0
00000000001e3bd0	stp	x26, x25, [sp, #0x50]
00000000001e3bd4	stp	x24, x23, [sp, #0x60]
00000000001e3bd8	stp	x22, x21, [sp, #0x70]
00000000001e3bdc	stp	x20, x19, [sp, #0x80]
00000000001e3be0	stp	x29, x30, [sp, #0x90]
00000000001e3be4	add	x29, sp, #0x90
00000000001e3be8	ldrb	w8, [x0, #0xa0]
00000000001e3bec	cbz	w8, 0x1e3c10
00000000001e3bf0	mov	x20, x3
00000000001e3bf4	mov	x22, x2
00000000001e3bf8	mov	x23, x1
00000000001e3bfc	mov	x19, x0
00000000001e3c00	bl	__ZNK18CDChemicalProperty11IsSupportedEv
00000000001e3c04	cbz	w0, 0x1e3c10
00000000001e3c08	ldrb	w8, [x19, #0xa1]
00000000001e3c0c	cbz	w8, 0x1e3c34
00000000001e3c10	mov	w19, #0x0
00000000001e3c14	mov	x0, x19
00000000001e3c18	ldp	x29, x30, [sp, #0x90]
00000000001e3c1c	ldp	x20, x19, [sp, #0x80]
00000000001e3c20	ldp	x22, x21, [sp, #0x70]
00000000001e3c24	ldp	x24, x23, [sp, #0x60]
00000000001e3c28	ldp	x26, x25, [sp, #0x50]
00000000001e3c2c	add	sp, sp, #0xa0
00000000001e3c30	ret
00000000001e3c34	ldr	x24, [x19, #0xd8]
00000000001e3c38	cbz	x24, 0x1e3c10
00000000001e3c3c	ldr	x8, [x19, #0xe0]
00000000001e3c40	cbz	x8, 0x1e3c10
00000000001e3c44	ldr	x8, [x24, #0x1698]
00000000001e3c48	ldr	x9, [x24, #0x1690]
00000000001e3c4c	subs	x25, x8, x9
00000000001e3c50	b.eq	0x1e3cc8
00000000001e3c54	mov	x26, #0x0
00000000001e3c58	ldr	x8, [x24, #0x1690]
00000000001e3c5c	ldr	x21, [x8, x26, lsl #3]
00000000001e3c60	cmp	x21, x19
00000000001e3c64	b.eq	0x1e3cac
00000000001e3c68	ldrb	w8, [x21, #0xa0]
00000000001e3c6c	cbz	w8, 0x1e3cac
00000000001e3c70	mov	x0, x21
00000000001e3c74	bl	__ZNK18CDChemicalProperty11IsSupportedEv
00000000001e3c78	cbz	w0, 0x1e3cac
00000000001e3c7c	ldr	x8, [x19, #0xe0]
00000000001e3c80	ldr	x9, [x21, #0xe0]
00000000001e3c84	cmp	x8, x9
00000000001e3c88	b.eq	0x1e3cac
00000000001e3c8c	ldr	x8, [x23, #0x10]
00000000001e3c90	ldr	x9, [x21, #0x20]
00000000001e3c94	cmp	x8, x9
00000000001e3c98	b.ne	0x1e3cac
00000000001e3c9c	add	x1, x21, #0x10
00000000001e3ca0	mov	x0, x23
00000000001e3ca4	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
00000000001e3ca8	cbnz	w0, 0x1e3ce4
00000000001e3cac	add	x26, x26, #0x1
00000000001e3cb0	ldr	x8, [x19, #0xd8]
00000000001e3cb4	ldr	x9, [x8, #0x1698]
00000000001e3cb8	ldr	x8, [x8, #0x1690]
00000000001e3cbc	sub	x8, x9, x8
00000000001e3cc0	cmp	x26, x8, asr #3
00000000001e3cc4	b.lo	0x1e3c58
00000000001e3cc8	sbfx	x8, x25, #3, #32
00000000001e3ccc	ldr	x9, [x24, #0x1698]
00000000001e3cd0	ldr	x10, [x24, #0x1690]
00000000001e3cd4	sub	x9, x9, x10
00000000001e3cd8	cmp	x8, x9, asr #3
00000000001e3cdc	cset	w19, ne
00000000001e3ce0	b	0x1e3c14
00000000001e3ce4	tbz	w22, #0x0, 0x1e3d30
00000000001e3ce8	add	x1, x19, #0x10
00000000001e3cec	add	x0, sp, #0x38
00000000001e3cf0	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e3cf4	add	x1, x19, #0xa8
00000000001e3cf8	add	x0, sp, #0x20
00000000001e3cfc	bl	__ZNSt3__13setI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEEC2B8ue170006ERKS6_
00000000001e3d00	cbz	w20, 0x1e3dbc
00000000001e3d04	ldr	x1, [x24, #0x8]
00000000001e3d08	add	x0, sp, #0x8
00000000001e3d0c	bl	__ZN12UndoResetterC1EP12DocumentBase
00000000001e3d10	add	x1, sp, #0x38
00000000001e3d14	add	x2, sp, #0x20
00000000001e3d18	mov	x0, x19
00000000001e3d1c	mov	x3, x21
00000000001e3d20	bl	__ZN18CDChemicalProperty23RemoveDuplicatePropertyERK11CDObjectSetI8CDObjectERKNSt3__13setI23CDXChemicalPropertyTypeNS5_4lessIS7_EENS5_9allocatorIS7_EEEERS_
00000000001e3d24	add	x0, sp, #0x8
00000000001e3d28	bl	__ZN12UndoResetterD1Ev
00000000001e3d2c	b	0x1e3dd0
00000000001e3d30	add	x1, x19, #0xa8
00000000001e3d34	add	x19, sp, #0x38
00000000001e3d38	add	x0, sp, #0x38
00000000001e3d3c	bl	__ZNSt3__13setI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEEC2B8ue170006ERKS6_
00000000001e3d40	ldp	x1, x8, [sp, #0x40]
00000000001e3d44	cmp	x8, #0x1
00000000001e3d48	b.ne	0x1e3dac
00000000001e3d4c	add	x8, x19, #0x8
00000000001e3d50	cbz	x1, 0x1e3d9c
00000000001e3d54	mov	x9, x8
00000000001e3d58	mov	x13, x1
00000000001e3d5c	mov	x10, x13
00000000001e3d60	mov	x11, x9
00000000001e3d64	ldr	w12, [x13, #0x1c]
00000000001e3d68	add	x9, x13, #0x8
00000000001e3d6c	cmp	w12, #0x1
00000000001e3d70	csel	x13, x9, x13, lt
00000000001e3d74	csel	x9, x11, x10, lt
00000000001e3d78	ldr	x13, [x13]
00000000001e3d7c	cbnz	x13, 0x1e3d5c
00000000001e3d80	cmp	x9, x8
00000000001e3d84	b.eq	0x1e3d9c
00000000001e3d88	cmp	w12, #0x1
00000000001e3d8c	csel	x10, x11, x10, lt
00000000001e3d90	ldr	w10, [x10, #0x1c]
00000000001e3d94	cmp	w10, #0x2
00000000001e3d98	b.lt	0x1e3da0
00000000001e3d9c	mov	x9, x8
00000000001e3da0	cmp	x9, x8
00000000001e3da4	cset	w19, eq
00000000001e3da8	b	0x1e3db0
00000000001e3dac	mov	w19, #0x1
00000000001e3db0	add	x0, sp, #0x38
00000000001e3db4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e3db8	b	0x1e3c14
00000000001e3dbc	add	x1, sp, #0x38
00000000001e3dc0	add	x2, sp, #0x20
00000000001e3dc4	mov	x0, x19
00000000001e3dc8	mov	x3, x21
00000000001e3dcc	bl	__ZN18CDChemicalProperty23RemoveDuplicatePropertyERK11CDObjectSetI8CDObjectERKNSt3__13setI23CDXChemicalPropertyTypeNS5_4lessIS7_EENS5_9allocatorIS7_EEEERS_
00000000001e3dd0	ldr	x1, [sp, #0x28]
00000000001e3dd4	add	x0, sp, #0x20
00000000001e3dd8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e3ddc	ldr	x1, [sp, #0x40]
00000000001e3de0	add	x0, sp, #0x38
00000000001e3de4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e3de8	b	0x1e3cc8
00000000001e3dec	b	0x1e3e00
00000000001e3df0	mov	x19, x0
00000000001e3df4	add	x0, sp, #0x8
00000000001e3df8	bl	__ZN12UndoResetterD1Ev
00000000001e3dfc	b	0x1e3e04
00000000001e3e00	mov	x19, x0
00000000001e3e04	ldr	x1, [sp, #0x28]
00000000001e3e08	add	x0, sp, #0x20
00000000001e3e0c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e3e10	b	0x1e3e18
00000000001e3e14	mov	x19, x0
00000000001e3e18	ldr	x1, [sp, #0x40]
00000000001e3e1c	add	x0, sp, #0x38
00000000001e3e20	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e3e24	mov	x0, x19
00000000001e3e28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::UpdatePropertyValue(std::__1::shared_ptr<CdSetSelection> const&, std::__1::shared_ptr<MoleculeAnalyzer> const&) const`

- **符号原名**：`__ZNK18CDChemicalProperty19UpdatePropertyValueERKNSt3__110shared_ptrI14CdSetSelectionEERKNS1_I16MoleculeAnalyzerEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：129 行

```asm
00000000001e3e2c	sub	sp, sp, #0x80
00000000001e3e30	stp	x28, x27, [sp, #0x20]
00000000001e3e34	stp	x26, x25, [sp, #0x30]
00000000001e3e38	stp	x24, x23, [sp, #0x40]
00000000001e3e3c	stp	x22, x21, [sp, #0x50]
00000000001e3e40	stp	x20, x19, [sp, #0x60]
00000000001e3e44	stp	x29, x30, [sp, #0x70]
00000000001e3e48	add	x29, sp, #0x70
00000000001e3e4c	mov	x20, x2
00000000001e3e50	mov	x21, x1
00000000001e3e54	mov	x19, x0
00000000001e3e58	bl	__ZNK18CDChemicalProperty11IsSupportedEv
00000000001e3e5c	cbz	w0, 0x1e4000
00000000001e3e60	ldr	w8, [x19, #0x100]
00000000001e3e64	add	w9, w8, #0x1
00000000001e3e68	str	w9, [x19, #0x100]
00000000001e3e6c	ldr	x28, [x19, #0xa8]
00000000001e3e70	add	x27, x19, #0xb0
00000000001e3e74	cmp	x28, x27
00000000001e3e78	b.eq	0x1e3ff4
00000000001e3e7c	add	x22, x19, #0x58
00000000001e3e80	ldr	w1, [x28, #0x1c]
00000000001e3e84	mov	x0, x19
00000000001e3e88	bl	__ZN18CDChemicalProperty22GetPropertyValueByTypeE23CDXChemicalPropertyType
00000000001e3e8c	mov	x23, x0
00000000001e3e90	ldr	x8, [x19, #0xe0]
00000000001e3e94	cbz	x8, 0x1e3ee8
00000000001e3e98	ldr	w24, [x23, #0x58]
00000000001e3e9c	cmp	w24, #0xbb3
00000000001e3ea0	b.eq	0x1e3ee8
00000000001e3ea4	mov	x0, x23
00000000001e3ea8	mov	x1, x22
00000000001e3eac	bl	__ZN21ChemicalPropertyValue18SetDisplayDelegateEP36ChemicalPropertyValueDisplayDelegate
00000000001e3eb0	ldr	x0, [x19, #0xe0]
00000000001e3eb4	ldr	x8, [x0]
00000000001e3eb8	ldr	x8, [x8, #0x50]
00000000001e3ebc	mov	x1, x24
00000000001e3ec0	blr	x8
00000000001e3ec4	add	x8, sp, #0x8
00000000001e3ec8	bl	__ZNK9CDVariant8AsStringEv
00000000001e3ecc	add	x1, sp, #0x8
00000000001e3ed0	mov	x0, x23
00000000001e3ed4	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001e3ed8	ldrsb	w8, [sp, #0x1f]
00000000001e3edc	tbz	w8, #0x1f, 0x1e3ee8
00000000001e3ee0	ldr	x0, [sp, #0x8]
00000000001e3ee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e3ee8	ldr	x8, [x23]
00000000001e3eec	ldr	x8, [x8, #0x18]
00000000001e3ef0	mov	x0, x23
00000000001e3ef4	blr	x8
00000000001e3ef8	cbz	w0, 0x1e3f78
00000000001e3efc	ldr	x8, [x23]
00000000001e3f00	ldr	x8, [x8, #0x10]
00000000001e3f04	mov	x0, x23
00000000001e3f08	blr	x8
00000000001e3f0c	cmp	w0, #0x1
00000000001e3f10	b.ne	0x1e3f58
00000000001e3f14	mov	x24, x23
00000000001e3f18	ldr	x0, [x24, #0x70]!
00000000001e3f1c	cbz	x0, 0x1e3f58
00000000001e3f20	bl	__ZNK16MoleculeAnalyzer16GetChemistryHashEv
00000000001e3f24	mov	x25, x0
00000000001e3f28	ldr	x0, [x20]
00000000001e3f2c	bl	__ZNK16MoleculeAnalyzer16GetChemistryHashEv
00000000001e3f30	mov	x26, x0
00000000001e3f34	add	x0, x23, #0x60
00000000001e3f38	mov	x1, x21
00000000001e3f3c	bl	__ZNSt3__110shared_ptrI14CdSetSelectionEaSB8ue170006ERKS2_
00000000001e3f40	mov	x0, x24
00000000001e3f44	mov	x1, x20
00000000001e3f48	bl	__ZNSt3__110shared_ptrI16MoleculeAnalyzerEaSB8ue170006ERKS2_
00000000001e3f4c	cmp	w25, w26
00000000001e3f50	b.ne	0x1e3f70
00000000001e3f54	b	0x1e3f78
00000000001e3f58	add	x0, x23, #0x60
00000000001e3f5c	mov	x1, x21
00000000001e3f60	bl	__ZNSt3__110shared_ptrI14CdSetSelectionEaSB8ue170006ERKS2_
00000000001e3f64	add	x0, x23, #0x70
00000000001e3f68	mov	x1, x20
00000000001e3f6c	bl	__ZNSt3__110shared_ptrI16MoleculeAnalyzerEaSB8ue170006ERKS2_
00000000001e3f70	mov	x0, x23
00000000001e3f74	bl	__ZN21ChemicalPropertyValue6UpdateEv
00000000001e3f78	ldr	x9, [x28, #0x8]
00000000001e3f7c	cbz	x9, 0x1e3f90
00000000001e3f80	mov	x8, x9
00000000001e3f84	ldr	x9, [x9]
00000000001e3f88	cbnz	x9, 0x1e3f80
00000000001e3f8c	b	0x1e3fa4
00000000001e3f90	ldr	x8, [x28, #0x10]
00000000001e3f94	ldr	x9, [x8]
00000000001e3f98	cmp	x9, x28
00000000001e3f9c	mov	x28, x8
00000000001e3fa0	b.ne	0x1e3f90
00000000001e3fa4	mov	x28, x8
00000000001e3fa8	cmp	x8, x27
00000000001e3fac	b.ne	0x1e3e80
00000000001e3fb0	b	0x1e3fec
00000000001e3fb4	mov	x23, x0
00000000001e3fb8	ldrsb	w8, [sp, #0x1f]
00000000001e3fbc	tbz	w8, #0x1f, 0x1e3fdc
00000000001e3fc0	ldr	x0, [sp, #0x8]
00000000001e3fc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e3fc8	b	0x1e3fdc
00000000001e3fcc	b	0x1e3fd8
00000000001e3fd0	b	0x1e3fd8
00000000001e3fd4	b	0x1e3fd8
00000000001e3fd8	mov	x23, x0
00000000001e3fdc	mov	x0, x23
00000000001e3fe0	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000001e3fe4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000001e3fe8	b	0x1e3f78
00000000001e3fec	ldr	w8, [x19, #0x100]
00000000001e3ff0	sub	w8, w8, #0x1
00000000001e3ff4	str	w8, [x19, #0x100]
00000000001e3ff8	mov	x0, x19
00000000001e3ffc	bl	__ZNK18CDChemicalProperty17UpdateDisplayTextEv
00000000001e4000	ldp	x29, x30, [sp, #0x70]
00000000001e4004	ldp	x20, x19, [sp, #0x60]
00000000001e4008	ldp	x22, x21, [sp, #0x50]
00000000001e400c	ldp	x24, x23, [sp, #0x40]
00000000001e4010	ldp	x26, x25, [sp, #0x30]
00000000001e4014	ldp	x28, x27, [sp, #0x20]
00000000001e4018	add	sp, sp, #0x80
00000000001e401c	ret
00000000001e4020	ldr	w8, [x19, #0x100]
00000000001e4024	sub	w8, w8, #0x1
00000000001e4028	str	w8, [x19, #0x100]
00000000001e402c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::RemovePropertyTypes(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&)`

- **符号原名**：`__ZN18CDChemicalProperty19RemovePropertyTypesERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
00000000001e6fe8	sub	sp, sp, #0x60
00000000001e6fec	stp	x24, x23, [sp, #0x20]
00000000001e6ff0	stp	x22, x21, [sp, #0x30]
00000000001e6ff4	stp	x20, x19, [sp, #0x40]
00000000001e6ff8	stp	x29, x30, [sp, #0x50]
00000000001e6ffc	add	x29, sp, #0x50
00000000001e7000	cbz	x0, 0x1e7198
00000000001e7004	mov	x19, x0
00000000001e7008	ldrb	w8, [x0, #0xa1]
00000000001e700c	cbnz	w8, 0x1e7198
00000000001e7010	mov	x20, x1
00000000001e7014	add	x8, sp, #0x8
00000000001e7018	add	x23, x8, #0x8
00000000001e701c	stp	xzr, xzr, [sp, #0x10]
00000000001e7020	str	x23, [sp, #0x8]
00000000001e7024	ldr	x22, [x20], #0x8
00000000001e7028	cmp	x22, x20
00000000001e702c	b.eq	0x1e718c
00000000001e7030	add	x21, x19, #0xb0
00000000001e7034	ldr	x9, [x21]
00000000001e7038	cbz	x9, 0x1e7084
00000000001e703c	mov	x1, x22
00000000001e7040	ldr	w8, [x1, #0x1c]!
00000000001e7044	mov	x10, x21
00000000001e7048	ldr	w11, [x9, #0x1c]
00000000001e704c	add	x12, x9, #0x8
00000000001e7050	cmp	w11, w8
00000000001e7054	csel	x11, x12, x9, lt
00000000001e7058	csel	x10, x10, x9, lt
00000000001e705c	ldr	x9, [x11]
00000000001e7060	cbnz	x9, 0x1e7048
00000000001e7064	cmp	x10, x21
00000000001e7068	b.eq	0x1e7084
00000000001e706c	ldr	w9, [x10, #0x1c]
00000000001e7070	cmp	w9, w8
00000000001e7074	b.gt	0x1e7084
00000000001e7078	add	x0, sp, #0x8
00000000001e707c	mov	x2, x1
00000000001e7080	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e7084	ldr	x9, [x22, #0x8]
00000000001e7088	cbz	x9, 0x1e709c
00000000001e708c	mov	x8, x9
00000000001e7090	ldr	x9, [x9]
00000000001e7094	cbnz	x9, 0x1e708c
00000000001e7098	b	0x1e70b0
00000000001e709c	ldr	x8, [x22, #0x10]
00000000001e70a0	ldr	x9, [x8]
00000000001e70a4	cmp	x9, x22
00000000001e70a8	mov	x22, x8
00000000001e70ac	b.ne	0x1e709c
00000000001e70b0	mov	x22, x8
00000000001e70b4	cmp	x8, x20
00000000001e70b8	b.ne	0x1e7034
00000000001e70bc	ldr	x8, [sp, #0x18]
00000000001e70c0	cbz	x8, 0x1e718c
00000000001e70c4	ldr	x22, [x19, #0xd8]
00000000001e70c8	ldr	x20, [x22, #0x8]
00000000001e70cc	ldr	w8, [x20, #0x274]
00000000001e70d0	cmp	w8, #0x0
00000000001e70d4	b.gt	0x1e7108
00000000001e70d8	mov	w0, #0x58
00000000001e70dc	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e70e0	mov	x21, x0
00000000001e70e4	add	x2, x19, #0x10
00000000001e70e8	add	x3, sp, #0x8
00000000001e70ec	mov	x1, x22
00000000001e70f0	mov	w4, #0x0
00000000001e70f4	bl	__ZN31UndoChangeChemicalPropertyTypesC2EP4PageRK11CDObjectSetI8CDObjectERKNSt3__13setI23CDXChemicalPropertyTypeNS7_4lessIS9_EENS7_9allocatorIS9_EEEEb
00000000001e70f8	mov	x0, x20
00000000001e70fc	mov	x1, x21
00000000001e7100	mov	w2, #0x1
00000000001e7104	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000001e7108	ldr	x21, [sp, #0x8]
00000000001e710c	cmp	x21, x23
00000000001e7110	b.eq	0x1e715c
00000000001e7114	add	x20, x19, #0xa8
00000000001e7118	add	x1, x21, #0x1c
00000000001e711c	mov	x0, x20
00000000001e7120	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE14__erase_uniqueIS1_EEmRKT_
00000000001e7124	ldr	x9, [x21, #0x8]
00000000001e7128	cbz	x9, 0x1e713c
00000000001e712c	mov	x8, x9
00000000001e7130	ldr	x9, [x9]
00000000001e7134	cbnz	x9, 0x1e712c
00000000001e7138	b	0x1e7150
00000000001e713c	ldr	x8, [x21, #0x10]
00000000001e7140	ldr	x9, [x8]
00000000001e7144	cmp	x9, x21
00000000001e7148	mov	x21, x8
00000000001e714c	b.ne	0x1e713c
00000000001e7150	mov	x21, x8
00000000001e7154	cmp	x8, x23
00000000001e7158	b.ne	0x1e7118
00000000001e715c	ldr	x8, [x19, #0xb8]
00000000001e7160	cbz	x8, 0x1e717c
00000000001e7164	add	x1, x19, #0x10
00000000001e7168	mov	x0, x19
00000000001e716c	mov	w2, #0x0
00000000001e7170	mov	w3, #0x0
00000000001e7174	bl	__ZN18CDChemicalProperty14UpdatePropertyERK11CDObjectSetI8CDObjectEbb
00000000001e7178	b	0x1e718c
00000000001e717c	ldr	x0, [x19, #0xe0]
00000000001e7180	ldr	x8, [x0]
00000000001e7184	ldr	x8, [x8, #0x270]
00000000001e7188	blr	x8
00000000001e718c	ldr	x1, [sp, #0x10]
00000000001e7190	add	x0, sp, #0x8
00000000001e7194	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e7198	ldp	x29, x30, [sp, #0x50]
00000000001e719c	ldp	x20, x19, [sp, #0x40]
00000000001e71a0	ldp	x22, x21, [sp, #0x30]
00000000001e71a4	ldp	x24, x23, [sp, #0x20]
00000000001e71a8	add	sp, sp, #0x60
00000000001e71ac	ret
00000000001e71b0	mov	x19, x0
00000000001e71b4	mov	x0, x21
00000000001e71b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e71bc	b	0x1e71cc
00000000001e71c0	b	0x1e71c8
00000000001e71c4	b	0x1e71c8
00000000001e71c8	mov	x19, x0
00000000001e71cc	ldr	x1, [sp, #0x10]
00000000001e71d0	add	x0, sp, #0x8
00000000001e71d4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e71d8	mov	x0, x19
00000000001e71dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::GetConnectionType() const`

- **符号原名**：`__ZNK18CDChemicalProperty17GetConnectionTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
00000000001e88d4	sub	sp, sp, #0x50
00000000001e88d8	stp	x20, x19, [sp, #0x30]
00000000001e88dc	stp	x29, x30, [sp, #0x40]
00000000001e88e0	add	x29, sp, #0x40
00000000001e88e4	add	x19, x0, #0xe8
00000000001e88e8	adrp	x1, 1070 ; 0x616000
00000000001e88ec	add	x1, x1, #0x2f ; literal pool for: "RNA"
00000000001e88f0	add	x0, sp, #0x18
00000000001e88f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e88f8	add	x1, sp, #0x18
00000000001e88fc	mov	x0, x19
00000000001e8900	mov	w2, #0x1
00000000001e8904	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000001e8908	mov	x20, x0
00000000001e890c	ldrsb	w8, [sp, #0x2f]
00000000001e8910	tbnz	w8, #0x1f, 0x1e8920
00000000001e8914	tbz	w20, #0x0, 0x1e892c
00000000001e8918	mov	w0, #0x8
00000000001e891c	b	0x1e8a74
00000000001e8920	ldr	x0, [sp, #0x18]
00000000001e8924	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8928	tbnz	w20, #0x0, 0x1e8918
00000000001e892c	adrp	x1, 1072 ; 0x618000
00000000001e8930	add	x1, x1, #0x81d ; literal pool for: "DNA"
00000000001e8934	add	x0, sp, #0x18
00000000001e8938	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e893c	add	x1, sp, #0x18
00000000001e8940	mov	x0, x19
00000000001e8944	mov	w2, #0x1
00000000001e8948	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000001e894c	mov	x20, x0
00000000001e8950	ldrsb	w8, [sp, #0x2f]
00000000001e8954	tbnz	w8, #0x1f, 0x1e8964
00000000001e8958	tbz	w20, #0x0, 0x1e8970
00000000001e895c	mov	w0, #0x7
00000000001e8960	b	0x1e8a74
00000000001e8964	ldr	x0, [sp, #0x18]
00000000001e8968	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e896c	tbnz	w20, #0x0, 0x1e895c
00000000001e8970	adrp	x1, 1082 ; 0x622000
00000000001e8974	add	x1, x1, #0xce7 ; literal pool for: "AA"
00000000001e8978	add	x0, sp, #0x18
00000000001e897c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e8980	add	x1, sp, #0x18
00000000001e8984	mov	x0, x19
00000000001e8988	mov	w2, #0x1
00000000001e898c	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000001e8990	tbz	w0, #0x0, 0x1e899c
00000000001e8994	mov	w20, #0x1
00000000001e8998	b	0x1e89d0
00000000001e899c	adrp	x1, 1082 ; 0x622000
00000000001e89a0	add	x1, x1, #0xcea ; literal pool for: "dAA"
00000000001e89a4	mov	x0, sp
00000000001e89a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e89ac	mov	x1, sp
00000000001e89b0	mov	x0, x19
00000000001e89b4	mov	w2, #0x1
00000000001e89b8	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000001e89bc	mov	x20, x0
00000000001e89c0	ldrsb	w8, [sp, #0x17]
00000000001e89c4	tbz	w8, #0x1f, 0x1e89d0
00000000001e89c8	ldr	x0, [sp]
00000000001e89cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e89d0	ldrsb	w8, [sp, #0x2f]
00000000001e89d4	tbnz	w8, #0x1f, 0x1e89e4
00000000001e89d8	tbz	w20, #0x0, 0x1e89f0
00000000001e89dc	mov	w0, #0x6
00000000001e89e0	b	0x1e8a74
00000000001e89e4	ldr	x0, [sp, #0x18]
00000000001e89e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e89ec	tbnz	w20, #0x0, 0x1e89dc
00000000001e89f0	adrp	x1, 1082 ; 0x622000
00000000001e89f4	add	x1, x1, #0xcee ; literal pool for: "Terminus"
00000000001e89f8	add	x0, sp, #0x18
00000000001e89fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e8a00	add	x1, sp, #0x18
00000000001e8a04	mov	x0, x19
00000000001e8a08	mov	w2, #0x1
00000000001e8a0c	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000001e8a10	mov	x20, x0
00000000001e8a14	ldrsb	w8, [sp, #0x2f]
00000000001e8a18	tbnz	w8, #0x1f, 0x1e8a28
00000000001e8a1c	tbz	w20, #0x0, 0x1e8a34
00000000001e8a20	mov	w0, #0x9
00000000001e8a24	b	0x1e8a74
00000000001e8a28	ldr	x0, [sp, #0x18]
00000000001e8a2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8a30	tbnz	w20, #0x0, 0x1e8a20
00000000001e8a34	adrp	x1, 1082 ; 0x622000
00000000001e8a38	add	x1, x1, #0xcf7 ; literal pool for: "UnlinkedBranch"
00000000001e8a3c	add	x0, sp, #0x18
00000000001e8a40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e8a44	add	x1, sp, #0x18
00000000001e8a48	mov	x0, x19
00000000001e8a4c	mov	w2, #0x1
00000000001e8a50	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000001e8a54	mov	x19, x0
00000000001e8a58	ldrsb	w8, [sp, #0x2f]
00000000001e8a5c	tbz	w8, #0x1f, 0x1e8a68
00000000001e8a60	ldr	x0, [sp, #0x18]
00000000001e8a64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8a68	mov	w8, #0xc
00000000001e8a6c	cmp	w19, #0x0
00000000001e8a70	csel	w0, w8, wzr, ne
00000000001e8a74	ldp	x29, x30, [sp, #0x40]
00000000001e8a78	ldp	x20, x19, [sp, #0x30]
00000000001e8a7c	add	sp, sp, #0x50
00000000001e8a80	ret
00000000001e8a84	b	0x1e8ab0
00000000001e8a88	b	0x1e8ab0
00000000001e8a8c	mov	x19, x0
00000000001e8a90	ldrsb	w8, [sp, #0x17]
00000000001e8a94	tbz	w8, #0x1f, 0x1e8ab4
00000000001e8a98	ldr	x0, [sp]
00000000001e8a9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8aa0	b	0x1e8ab4
00000000001e8aa4	b	0x1e8ab0
00000000001e8aa8	b	0x1e8ab0
00000000001e8aac	b	0x1e8ab0
00000000001e8ab0	mov	x19, x0
00000000001e8ab4	ldrsb	w8, [sp, #0x2f]
00000000001e8ab8	tbz	w8, #0x1f, 0x1e8ac4
00000000001e8abc	ldr	x0, [sp, #0x18]
00000000001e8ac0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8ac4	mov	x0, x19
00000000001e8ac8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::UpdateOnMove(CdSelection const&)`

- **符号原名**：`__ZN18CDChemicalProperty12UpdateOnMoveERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000001e3884	sub	sp, sp, #0x90
00000000001e3888	stp	x24, x23, [sp, #0x50]
00000000001e388c	stp	x22, x21, [sp, #0x60]
00000000001e3890	stp	x20, x19, [sp, #0x70]
00000000001e3894	stp	x29, x30, [sp, #0x80]
00000000001e3898	add	x29, sp, #0x80
00000000001e389c	mov	x20, x1
00000000001e38a0	mov	x19, x0
00000000001e38a4	ldr	x8, [x1]
00000000001e38a8	ldr	x8, [x8, #0x10]
00000000001e38ac	mov	x0, x1
00000000001e38b0	blr	x8
00000000001e38b4	mov	x1, x0
00000000001e38b8	add	x0, sp, #0x38
00000000001e38bc	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e38c0	mov	x0, x20
00000000001e38c4	bl	__ZNK11CdSelection21RefreshCachedBracketsEv
00000000001e38c8	ldr	x22, [x20, #0x38]
00000000001e38cc	ldr	x8, [x19, #0xd8]
00000000001e38d0	add	x0, x8, #0x518
00000000001e38d4	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000001e38d8	ldr	x23, [x22], #0x8
00000000001e38dc	cmp	x23, x22
00000000001e38e0	b.eq	0x1e3960
00000000001e38e4	mov	x21, x0
00000000001e38e8	ldr	x8, [x23, #0x20]
00000000001e38ec	add	x9, x8, #0x118
00000000001e38f0	ldr	q0, [x9]
00000000001e38f4	str	q0, [sp]
00000000001e38f8	ldr	d0, [x8, #0x128]
00000000001e38fc	str	d0, [sp, #0x10]
00000000001e3900	add	x8, sp, #0x20
00000000001e3904	mov	x1, sp
00000000001e3908	mov	x0, x21
00000000001e390c	bl	__ZNK15BracketAnalyzer20GetObjectsForBracketEN2cs15PointTemplate3DIdEE
00000000001e3910	add	x0, sp, #0x38
00000000001e3914	add	x1, sp, #0x20
00000000001e3918	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000001e391c	ldr	x1, [sp, #0x28]
00000000001e3920	add	x0, sp, #0x20
00000000001e3924	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e3928	ldr	x9, [x23, #0x8]
00000000001e392c	cbz	x9, 0x1e3940
00000000001e3930	mov	x8, x9
00000000001e3934	ldr	x9, [x9]
00000000001e3938	cbnz	x9, 0x1e3930
00000000001e393c	b	0x1e3954
00000000001e3940	ldr	x8, [x23, #0x10]
00000000001e3944	ldr	x9, [x8]
00000000001e3948	cmp	x9, x23
00000000001e394c	mov	x23, x8
00000000001e3950	b.ne	0x1e3940
00000000001e3954	mov	x23, x8
00000000001e3958	cmp	x8, x22
00000000001e395c	b.ne	0x1e38e8
00000000001e3960	add	x21, x19, #0x10
00000000001e3964	add	x1, sp, #0x38
00000000001e3968	mov	x0, x21
00000000001e396c	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE10IntersectsERKS3_
00000000001e3970	tbnz	w0, #0x0, 0x1e39a4
00000000001e3974	ldr	x8, [x19]
00000000001e3978	ldr	x8, [x8, #0x60]
00000000001e397c	mov	x0, x19
00000000001e3980	mov	x1, x20
00000000001e3984	blr	x8
00000000001e3988	tbnz	w0, #0x0, 0x1e39a4
00000000001e398c	ldr	x1, [x19, #0xe0]
00000000001e3990	ldr	x8, [x20]
00000000001e3994	ldr	x8, [x8, #0x68]
00000000001e3998	mov	x0, x20
00000000001e399c	blr	x8
00000000001e39a0	cbz	w0, 0x1e39dc
00000000001e39a4	ldr	w8, [x19, #0x30]
00000000001e39a8	cmp	w8, #0x3
00000000001e39ac	b.ne	0x1e39c8
00000000001e39b0	mov	x0, x19
00000000001e39b4	mov	x1, x21
00000000001e39b8	mov	w2, #0x0
00000000001e39bc	mov	w3, #0x0
00000000001e39c0	bl	__ZN18CDChemicalProperty14UpdatePropertyERK11CDObjectSetI8CDObjectEbb
00000000001e39c4	b	0x1e39dc
00000000001e39c8	mov	x0, x19
00000000001e39cc	mov	x1, x21
00000000001e39d0	mov	w2, #0x1
00000000001e39d4	mov	w3, #0x0
00000000001e39d8	bl	__ZN18CDChemicalProperty34RepositionDisplayRelativeToObjectsERK11CDObjectSetI8CDObjectEbb
00000000001e39dc	ldr	x1, [sp, #0x40]
00000000001e39e0	add	x0, sp, #0x38
00000000001e39e4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e39e8	ldp	x29, x30, [sp, #0x80]
00000000001e39ec	ldp	x20, x19, [sp, #0x70]
00000000001e39f0	ldp	x22, x21, [sp, #0x60]
00000000001e39f4	ldp	x24, x23, [sp, #0x50]
00000000001e39f8	add	sp, sp, #0x90
00000000001e39fc	ret
00000000001e3a00	b	0x1e3a1c
00000000001e3a04	b	0x1e3a1c
00000000001e3a08	mov	x19, x0
00000000001e3a0c	ldr	x1, [sp, #0x28]
00000000001e3a10	add	x0, sp, #0x20
00000000001e3a14	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e3a18	b	0x1e3a20
00000000001e3a1c	mov	x19, x0
00000000001e3a20	ldr	x1, [sp, #0x40]
00000000001e3a24	add	x0, sp, #0x38
00000000001e3a28	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e3a2c	mov	x0, x19
00000000001e3a30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::GetAttachedDataTagForObject(CDObject const&) const`

- **符号原名**：`__ZNK18CDChemicalProperty27GetAttachedDataTagForObjectERK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
00000000001e5fa8	sub	sp, sp, #0x80
00000000001e5fac	stp	x26, x25, [sp, #0x30]
00000000001e5fb0	stp	x24, x23, [sp, #0x40]
00000000001e5fb4	stp	x22, x21, [sp, #0x50]
00000000001e5fb8	stp	x20, x19, [sp, #0x60]
00000000001e5fbc	stp	x29, x30, [sp, #0x70]
00000000001e5fc0	add	x29, sp, #0x70
00000000001e5fc4	mov	x19, x0
00000000001e5fc8	add	x1, x1, #0xb0
00000000001e5fcc	add	x20, sp, #0x18
00000000001e5fd0	add	x0, sp, #0x18
00000000001e5fd4	bl	__ZNSt3__13setIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e5fd8	ldr	x26, [sp, #0x18]
00000000001e5fdc	add	x25, x20, #0x8
00000000001e5fe0	cmp	x26, x25
00000000001e5fe4	b.eq	0x1e60e0
00000000001e5fe8	adrp	x21, 1085 ; 0x622000
00000000001e5fec	add	x21, x21, #0xc13 ; literal pool for: "attachedData"
00000000001e5ff0	adrp	x22, 1085 ; 0x622000
00000000001e5ff4	add	x22, x22, #0xc20 ; literal pool for: "dataSGroupTag"
00000000001e5ff8	ldr	x23, [x26, #0x20]
00000000001e5ffc	ldrsb	w8, [x23, #0x25f]
00000000001e6000	tbnz	w8, #0x1f, 0x1e601c
00000000001e6004	add	x8, x23, #0x248
00000000001e6008	ldr	q0, [x8]
00000000001e600c	str	q0, [sp]
00000000001e6010	ldr	x8, [x8, #0x10]
00000000001e6014	str	x8, [sp, #0x10]
00000000001e6018	b	0x1e602c
00000000001e601c	ldr	x1, [x23, #0x248]
00000000001e6020	ldr	x2, [x23, #0x250]
00000000001e6024	mov	x0, sp
00000000001e6028	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001e602c	ldrsb	w8, [sp, #0x17]
00000000001e6030	tbnz	w8, #0x1f, 0x1e6040
00000000001e6034	mov	x24, sp
00000000001e6038	mov	x0, sp
00000000001e603c	b	0x1e6048
00000000001e6040	ldr	x24, [sp]
00000000001e6044	mov	x0, x24
00000000001e6048	mov	x1, x21
00000000001e604c	bl	0x576280 ; symbol stub for: _strcasecmp
00000000001e6050	cbz	w0, 0x1e6064
00000000001e6054	mov	x0, x24
00000000001e6058	mov	x1, x22
00000000001e605c	bl	0x576280 ; symbol stub for: _strcasecmp
00000000001e6060	cbnz	w0, 0x1e6090
00000000001e6064	mov	x0, x23
00000000001e6068	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000001e606c	cbz	w0, 0x1e6084
00000000001e6070	mov	x0, x23
00000000001e6074	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000001e6078	ldr	w8, [x19, #0x64]
00000000001e607c	cmp	w0, w8
00000000001e6080	b.ne	0x1e6090
00000000001e6084	mov	w24, #0x0
00000000001e6088	mov	x20, x23
00000000001e608c	b	0x1e6094
00000000001e6090	mov	w24, #0x1
00000000001e6094	ldrsb	w8, [sp, #0x17]
00000000001e6098	tbz	w8, #0x1f, 0x1e60a4
00000000001e609c	ldr	x0, [sp]
00000000001e60a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e60a4	cbz	w24, 0x1e60e4
00000000001e60a8	ldr	x9, [x26, #0x8]
00000000001e60ac	cbz	x9, 0x1e60c0
00000000001e60b0	mov	x8, x9
00000000001e60b4	ldr	x9, [x9]
00000000001e60b8	cbnz	x9, 0x1e60b0
00000000001e60bc	b	0x1e60d4
00000000001e60c0	ldr	x8, [x26, #0x10]
00000000001e60c4	ldr	x9, [x8]
00000000001e60c8	cmp	x9, x26
00000000001e60cc	mov	x26, x8
00000000001e60d0	b.ne	0x1e60c0
00000000001e60d4	mov	x26, x8
00000000001e60d8	cmp	x8, x25
00000000001e60dc	b.ne	0x1e5ff8
00000000001e60e0	mov	x20, #0x0
00000000001e60e4	ldr	x1, [sp, #0x20]
00000000001e60e8	add	x0, sp, #0x18
00000000001e60ec	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e60f0	mov	x0, x20
00000000001e60f4	ldp	x29, x30, [sp, #0x70]
00000000001e60f8	ldp	x20, x19, [sp, #0x60]
00000000001e60fc	ldp	x22, x21, [sp, #0x50]
00000000001e6100	ldp	x24, x23, [sp, #0x40]
00000000001e6104	ldp	x26, x25, [sp, #0x30]
00000000001e6108	add	sp, sp, #0x80
00000000001e610c	ret
00000000001e6110	mov	x19, x0
00000000001e6114	b	0x1e612c
00000000001e6118	mov	x19, x0
00000000001e611c	ldrsb	w8, [sp, #0x17]
00000000001e6120	tbz	w8, #0x1f, 0x1e612c
00000000001e6124	ldr	x0, [sp]
00000000001e6128	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e612c	ldr	x1, [sp, #0x20]
00000000001e6130	add	x0, sp, #0x18
00000000001e6134	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e6138	mov	x0, x19
00000000001e613c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::AddPropertyTypes(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&)`

- **符号原名**：`__ZN18CDChemicalProperty16AddPropertyTypesERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
00000000001e6314	sub	sp, sp, #0x80
00000000001e6318	stp	x24, x23, [sp, #0x40]
00000000001e631c	stp	x22, x21, [sp, #0x50]
00000000001e6320	stp	x20, x19, [sp, #0x60]
00000000001e6324	stp	x29, x30, [sp, #0x70]
00000000001e6328	add	x29, sp, #0x70
00000000001e632c	mov	x21, x1
00000000001e6330	add	x8, sp, #0x8
00000000001e6334	add	x20, x8, #0x8
00000000001e6338	stp	xzr, xzr, [sp, #0x10]
00000000001e633c	str	x20, [sp, #0x8]
00000000001e6340	ldr	x23, [x21], #0x8
00000000001e6344	cmp	x23, x21
00000000001e6348	b.eq	0x1e6458
00000000001e634c	mov	x19, x0
00000000001e6350	add	x22, x0, #0xb0
00000000001e6354	mov	x1, x23
00000000001e6358	ldr	w8, [x1, #0x1c]!
00000000001e635c	ldr	x10, [x22]
00000000001e6360	cbz	x10, 0x1e6398
00000000001e6364	mov	x9, x22
00000000001e6368	ldr	w11, [x10, #0x1c]
00000000001e636c	add	x12, x10, #0x8
00000000001e6370	cmp	w11, w8
00000000001e6374	csel	x11, x12, x10, lt
00000000001e6378	csel	x9, x9, x10, lt
00000000001e637c	ldr	x10, [x11]
00000000001e6380	cbnz	x10, 0x1e6368
00000000001e6384	cmp	x9, x22
00000000001e6388	b.eq	0x1e6398
00000000001e638c	ldr	w9, [x9, #0x1c]
00000000001e6390	cmp	w9, w8
00000000001e6394	b.le	0x1e63a4
00000000001e6398	add	x0, sp, #0x8
00000000001e639c	mov	x2, x1
00000000001e63a0	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001e63a4	ldr	x9, [x23, #0x8]
00000000001e63a8	cbz	x9, 0x1e63bc
00000000001e63ac	mov	x8, x9
00000000001e63b0	ldr	x9, [x9]
00000000001e63b4	cbnz	x9, 0x1e63ac
00000000001e63b8	b	0x1e63d0
00000000001e63bc	ldr	x8, [x23, #0x10]
00000000001e63c0	ldr	x9, [x8]
00000000001e63c4	cmp	x9, x23
00000000001e63c8	mov	x23, x8
00000000001e63cc	b.ne	0x1e63bc
00000000001e63d0	mov	x23, x8
00000000001e63d4	cmp	x8, x21
00000000001e63d8	b.ne	0x1e6354
00000000001e63dc	ldr	x8, [sp, #0x18]
00000000001e63e0	cbz	x8, 0x1e6458
00000000001e63e4	ldr	x23, [x19, #0xd8]
00000000001e63e8	ldr	x21, [x23, #0x8]
00000000001e63ec	ldr	w8, [x21, #0x274]
00000000001e63f0	cmp	w8, #0x0
00000000001e63f4	b.gt	0x1e6428
00000000001e63f8	mov	w0, #0x58
00000000001e63fc	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e6400	mov	x22, x0
00000000001e6404	add	x2, x19, #0x10
00000000001e6408	add	x3, sp, #0x8
00000000001e640c	mov	x1, x23
00000000001e6410	mov	w4, #0x1
00000000001e6414	bl	__ZN31UndoChangeChemicalPropertyTypesC2EP4PageRK11CDObjectSetI8CDObjectERKNSt3__13setI23CDXChemicalPropertyTypeNS7_4lessIS9_EENS7_9allocatorIS9_EEEEb
00000000001e6418	mov	x0, x21
00000000001e641c	mov	x1, x22
00000000001e6420	mov	w2, #0x1
00000000001e6424	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000001e6428	ldr	x1, [sp, #0x8]
00000000001e642c	mov	x3, x19
00000000001e6430	ldr	x4, [x3, #0xa8]!
00000000001e6434	add	x8, sp, #0x28
00000000001e6438	add	x0, sp, #0x20
00000000001e643c	mov	x2, x20
00000000001e6440	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorI23CDXChemicalPropertyTypePNS_11__tree_nodeIS5_PvEElEESA_NS_15insert_iteratorINS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEEEENS_4pairIT_T1_EESK_T0_SL_
00000000001e6444	add	x1, x19, #0x10
00000000001e6448	mov	x0, x19
00000000001e644c	mov	w2, #0x0
00000000001e6450	mov	w3, #0x0
00000000001e6454	bl	__ZN18CDChemicalProperty14UpdatePropertyERK11CDObjectSetI8CDObjectEbb
00000000001e6458	ldr	x1, [sp, #0x10]
00000000001e645c	add	x0, sp, #0x8
00000000001e6460	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e6464	ldp	x29, x30, [sp, #0x70]
00000000001e6468	ldp	x20, x19, [sp, #0x60]
00000000001e646c	ldp	x22, x21, [sp, #0x50]
00000000001e6470	ldp	x24, x23, [sp, #0x40]
00000000001e6474	add	sp, sp, #0x80
00000000001e6478	ret
00000000001e647c	mov	x19, x0
00000000001e6480	mov	x0, x22
00000000001e6484	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6488	b	0x1e6494
00000000001e648c	b	0x1e6490
00000000001e6490	mov	x19, x0
00000000001e6494	ldr	x1, [sp, #0x10]
00000000001e6498	add	x0, sp, #0x8
00000000001e649c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e64a0	mov	x0, x19
00000000001e64a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::AddBasisObjects(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN18CDChemicalProperty15AddBasisObjectsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000001e5de4	stp	x22, x21, [sp, #-0x30]!
00000000001e5de8	stp	x20, x19, [sp, #0x10]
00000000001e5dec	stp	x29, x30, [sp, #0x20]
00000000001e5df0	add	x29, sp, #0x20
00000000001e5df4	sub	sp, sp, #0x290
00000000001e5df8	mov	x19, x0
00000000001e5dfc	sub	x21, x29, #0x38
00000000001e5e00	sub	x0, x29, #0x38
00000000001e5e04	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e5e08	ldr	x8, [x19, #0xd8]
00000000001e5e0c	ldr	x9, [x8, #0x1698]
00000000001e5e10	ldr	x8, [x8, #0x1690]
00000000001e5e14	cmp	x9, x8
00000000001e5e18	b.eq	0x1e5e84
00000000001e5e1c	mov	x20, #0x0
00000000001e5e20	add	x21, x21, #0x8
00000000001e5e24	ldr	x8, [x8, x20, lsl #3]
00000000001e5e28	cmp	x8, x19
00000000001e5e2c	b.eq	0x1e5e68
00000000001e5e30	ldr	x8, [x8, #0xe0]
00000000001e5e34	str	x8, [sp, #0x20]
00000000001e5e38	cbz	x8, 0x1e5e68
00000000001e5e3c	sub	x0, x29, #0x38
00000000001e5e40	add	x1, sp, #0x20
00000000001e5e44	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e5e48	cmp	x21, x0
00000000001e5e4c	b.eq	0x1e5e68
00000000001e5e50	ldr	x8, [x19, #0xd8]
00000000001e5e54	ldr	x8, [x8, #0x1690]
00000000001e5e58	ldr	x8, [x8, x20, lsl #3]
00000000001e5e5c	ldr	x1, [x8, #0xe0]
00000000001e5e60	sub	x0, x29, #0x38
00000000001e5e64	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000001e5e68	add	x20, x20, #0x1
00000000001e5e6c	ldr	x8, [x19, #0xd8]
00000000001e5e70	ldr	x9, [x8, #0x1698]
00000000001e5e74	ldr	x8, [x8, #0x1690]
00000000001e5e78	sub	x9, x9, x8
00000000001e5e7c	cmp	x20, x9, asr #3
00000000001e5e80	b.lo	0x1e5e24
00000000001e5e84	sub	x1, x29, #0x38
00000000001e5e88	mov	x0, x19
00000000001e5e8c	bl	__ZN10CDBasisSet15AddBasisObjectsERK11CDObjectSetI8CDObjectE
00000000001e5e90	mov	x0, x19
00000000001e5e94	bl	__ZN18CDChemicalProperty19UpdateFragmentCountEv
00000000001e5e98	add	x20, x19, #0x108
00000000001e5e9c	ldp	q1, q0, [x20]
00000000001e5ea0	fsub.2d	v0, v0, v1
00000000001e5ea4	fcmeq.2d	v0, v0, #0.0
00000000001e5ea8	xtn.2s	v0, v0
00000000001e5eac	mov.s	w8, v0[1]
00000000001e5eb0	fmov	w9, s0
00000000001e5eb4	and	w8, w8, w9
00000000001e5eb8	tbz	w8, #0x0, 0x1e5f0c
00000000001e5ebc	ldr	x1, [x19, #0xd8]
00000000001e5ec0	add	x0, sp, #0x20
00000000001e5ec4	sub	x2, x29, #0x38
00000000001e5ec8	mov	w3, #0x0
00000000001e5ecc	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001e5ed0	add	x19, sp, #0x20
00000000001e5ed4	mov	x8, sp
00000000001e5ed8	add	x0, sp, #0x20
00000000001e5edc	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000001e5ee0	ldp	q0, q1, [sp]
00000000001e5ee4	stp	q0, q1, [x20]
00000000001e5ee8	adrp	x8, 1178 ; 0x67f000
00000000001e5eec	add	x8, x8, #0x120
00000000001e5ef0	add	x8, x8, #0x10
00000000001e5ef4	str	x8, [sp, #0x20]
00000000001e5ef8	add	x0, x19, #0x238
00000000001e5efc	ldr	x1, [sp, #0x260]
00000000001e5f00	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e5f04	add	x0, sp, #0x20
00000000001e5f08	bl	__ZN11CdSelectionD2Ev
00000000001e5f0c	ldur	x1, [x29, #-0x30]
00000000001e5f10	sub	x0, x29, #0x38
00000000001e5f14	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e5f18	add	sp, sp, #0x290
00000000001e5f1c	ldp	x29, x30, [sp, #0x20]
00000000001e5f20	ldp	x20, x19, [sp, #0x10]
00000000001e5f24	ldp	x22, x21, [sp], #0x30
00000000001e5f28	ret
00000000001e5f2c	mov	x19, x0
00000000001e5f30	add	x0, sp, #0x20
00000000001e5f34	bl	__ZN14CdSetSelectionD1Ev
00000000001e5f38	b	0x1e5f48
00000000001e5f3c	b	0x1e5f44
00000000001e5f40	b	0x1e5f44
00000000001e5f44	mov	x19, x0
00000000001e5f48	ldur	x1, [x29, #-0x30]
00000000001e5f4c	sub	x0, x29, #0x38
00000000001e5f50	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e5f54	mov	x0, x19
00000000001e5f58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::GetRAtomFromExpandedResidue(CDAtom const&, int)`

- **符号原名**：`__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000001ea084	sub	sp, sp, #0x60
00000000001ea088	stp	x22, x21, [sp, #0x30]
00000000001ea08c	stp	x20, x19, [sp, #0x40]
00000000001ea090	stp	x29, x30, [sp, #0x50]
00000000001ea094	add	x29, sp, #0x50
00000000001ea098	mov	x20, x1
00000000001ea09c	mov	x21, x0
00000000001ea0a0	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000001ea0a4	cbz	x0, 0x1ea124
00000000001ea0a8	mov	x0, x21
00000000001ea0ac	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000001ea0b0	mov	x19, x0
00000000001ea0b4	mov	x0, x21
00000000001ea0b8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000001ea0bc	mov	x1, x20
00000000001ea0c0	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000001ea0c4	cbz	x0, 0x1ea124
00000000001ea0c8	mov	x20, x0
00000000001ea0cc	add	x21, x19, #0x10
00000000001ea0d0	mov	x22, x0
00000000001ea0d4	ldr	x8, [x22, #0xf0]!
00000000001ea0d8	str	x8, [sp, #0x18]
00000000001ea0dc	cbz	x8, 0x1ea0f8
00000000001ea0e0	add	x1, sp, #0x18
00000000001ea0e4	mov	x0, x21
00000000001ea0e8	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001ea0ec	add	x8, x19, #0x18
00000000001ea0f0	cmp	x8, x0
00000000001ea0f4	b.ne	0x1ea120
00000000001ea0f8	ldr	x8, [x20, #0xf8]!
00000000001ea0fc	str	x8, [sp, #0x18]
00000000001ea100	cbz	x8, 0x1ea138
00000000001ea104	add	x1, sp, #0x18
00000000001ea108	mov	x0, x21
00000000001ea10c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001ea110	add	x8, x19, #0x18
00000000001ea114	mov	x22, x20
00000000001ea118	cmp	x8, x0
00000000001ea11c	b.eq	0x1ea138
00000000001ea120	ldr	x0, [x22]
00000000001ea124	ldp	x29, x30, [sp, #0x50]
00000000001ea128	ldp	x20, x19, [sp, #0x40]
00000000001ea12c	ldp	x22, x21, [sp, #0x30]
00000000001ea130	add	sp, sp, #0x60
00000000001ea134	ret
00000000001ea138	mov	w0, #0x20
00000000001ea13c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001ea140	mov	x19, x0
00000000001ea144	adrp	x1, 1080 ; 0x622000
00000000001ea148	add	x1, x1, #0xd60 ; literal pool for: "atomsInBasisSet.Contains(bond->GetAtom2())"
00000000001ea14c	add	x0, sp, #0x18
00000000001ea150	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ea154	adrp	x1, 1080 ; 0x622000
00000000001ea158	add	x1, x1, #0xc72 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDChemicalProperty.cpp"
00000000001ea15c	mov	x0, sp
00000000001ea160	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ea164	mov	w21, #0x1
00000000001ea168	add	x1, sp, #0x18
00000000001ea16c	mov	x2, sp
00000000001ea170	mov	x0, x19
00000000001ea174	mov	w3, #0xa95
00000000001ea178	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001ea17c	mov	w21, #0x0
00000000001ea180	adrp	x1, 1168 ; 0x67a000
00000000001ea184	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001ea188	adrp	x2, 1167 ; 0x679000
00000000001ea18c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001ea190	mov	x0, x19
00000000001ea194	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001ea198	brk	#0x1
00000000001ea19c	mov	x20, x0
00000000001ea1a0	ldrsb	w8, [sp, #0x17]
00000000001ea1a4	tbz	w8, #0x1f, 0x1ea1b0
00000000001ea1a8	ldr	x0, [sp]
00000000001ea1ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ea1b0	ldrsb	w8, [sp, #0x2f]
00000000001ea1b4	tbz	w8, #0x1f, 0x1ea1c8
00000000001ea1b8	ldr	x0, [sp, #0x18]
00000000001ea1bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ea1c0	tbnz	w21, #0x0, 0x1ea1ec
00000000001ea1c4	b	0x1ea1f4
00000000001ea1c8	cbnz	w21, 0x1ea1ec
00000000001ea1cc	b	0x1ea1f4
00000000001ea1d0	mov	x20, x0
00000000001ea1d4	ldrsb	w8, [sp, #0x2f]
00000000001ea1d8	tbz	w8, #0x1f, 0x1ea1ec
00000000001ea1dc	ldr	x0, [sp, #0x18]
00000000001ea1e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ea1e4	b	0x1ea1ec
00000000001ea1e8	mov	x20, x0
00000000001ea1ec	mov	x0, x19
00000000001ea1f0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001ea1f4	mov	x0, x20
00000000001ea1f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::UpdateDisplayPosition(JustificationCode, cs::PointTemplate3D<double>&)`

- **符号原名**：`__ZN18CDChemicalProperty21UpdateDisplayPositionE17JustificationCodeRN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000001e5668	sub	sp, sp, #0x60
00000000001e566c	stp	x24, x23, [sp, #0x20]
00000000001e5670	stp	x22, x21, [sp, #0x30]
00000000001e5674	stp	x20, x19, [sp, #0x40]
00000000001e5678	stp	x29, x30, [sp, #0x50]
00000000001e567c	add	x29, sp, #0x50
00000000001e5680	mov	x19, x0
00000000001e5684	ldr	x0, [x0, #0xe0]
00000000001e5688	cbz	x0, 0x1e57a8
00000000001e568c	mov	x20, x2
00000000001e5690	mov	x21, x1
00000000001e5694	ldr	x8, [x0]
00000000001e5698	ldr	x8, [x8, #0x1c0]
00000000001e569c	blr	x8
00000000001e56a0	ldr	x0, [x19, #0xe0]
00000000001e56a4	ldr	x8, [x0, #0x190]
00000000001e56a8	ldr	x9, [x0]
00000000001e56ac	ldr	x9, [x9, #0x50]
00000000001e56b0	cmp	x8, #0x0
00000000001e56b4	mov	w8, #0x823
00000000001e56b8	mov	w10, #0x80c
00000000001e56bc	csel	w1, w10, w8, eq
00000000001e56c0	blr	x9
00000000001e56c4	bl	__ZNK9CDVariant5AsIntEv
00000000001e56c8	cmp	w0, w21
00000000001e56cc	b.eq	0x1e56e4
00000000001e56d0	ldr	x0, [x19, #0xe0]
00000000001e56d4	sxtb	w1, w21
00000000001e56d8	bl	__ZN6CDText7SetJustEc
00000000001e56dc	ldr	x0, [x19, #0xe0]
00000000001e56e0	bl	__ZN6CDText15ResetLineStartsEv
00000000001e56e4	ldr	x0, [x19, #0xe0]
00000000001e56e8	ldr	x8, [x0]
00000000001e56ec	ldr	x9, [x8, #0x1f8]
00000000001e56f0	add	x8, sp, #0x8
00000000001e56f4	blr	x9
00000000001e56f8	ldr	d0, [sp, #0x8]
00000000001e56fc	ldr	d1, [x20]
00000000001e5700	fcmp	d0, d1
00000000001e5704	b.ne	0x1e5728
00000000001e5708	ldr	d0, [sp, #0x10]
00000000001e570c	ldr	d1, [x20, #0x8]
00000000001e5710	fcmp	d0, d1
00000000001e5714	b.ne	0x1e5728
00000000001e5718	ldr	d0, [sp, #0x18]
00000000001e571c	ldr	d1, [x20, #0x10]
00000000001e5720	fcmp	d0, d1
00000000001e5724	b.eq	0x1e5798
00000000001e5728	ldr	x23, [x19, #0xd8]
00000000001e572c	ldr	x21, [x23, #0x8]
00000000001e5730	ldr	w8, [x21, #0x274]
00000000001e5734	cmp	w8, #0x0
00000000001e5738	b.gt	0x1e5784
00000000001e573c	mov	w0, #0x40
00000000001e5740	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e5744	mov	x22, x0
00000000001e5748	ldr	x1, [x23, #0x8]
00000000001e574c	mov	w2, #0xcf
00000000001e5750	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e5754	add	x8, x19, #0x108
00000000001e5758	adrp	x9, 1197 ; 0x692000
00000000001e575c	add	x9, x9, #0x9f8
00000000001e5760	str	x9, [x22]
00000000001e5764	ldp	q0, q1, [x8]
00000000001e5768	stur	q0, [x22, #0x18]
00000000001e576c	stur	q1, [x22, #0x28]
00000000001e5770	str	x19, [x22, #0x38]
00000000001e5774	mov	x0, x21
00000000001e5778	mov	x1, x22
00000000001e577c	mov	w2, #0x1
00000000001e5780	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000001e5784	ldr	x0, [x19, #0xe0]
00000000001e5788	ldr	x8, [x0]
00000000001e578c	ldr	x8, [x8, #0x200]
00000000001e5790	mov	x1, x20
00000000001e5794	blr	x8
00000000001e5798	ldr	x0, [x19, #0xe0]
00000000001e579c	ldr	x8, [x0]
00000000001e57a0	ldr	x8, [x8, #0x1c0]
00000000001e57a4	blr	x8
00000000001e57a8	ldp	x29, x30, [sp, #0x50]
00000000001e57ac	ldp	x20, x19, [sp, #0x40]
00000000001e57b0	ldp	x22, x21, [sp, #0x30]
00000000001e57b4	ldp	x24, x23, [sp, #0x20]
00000000001e57b8	add	sp, sp, #0x60
00000000001e57bc	ret
00000000001e57c0	mov	x19, x0
00000000001e57c4	mov	x0, x22
00000000001e57c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e57cc	mov	x0, x19
00000000001e57d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::GetDefaultDisplayTextStyle() const`

- **符号原名**：`__ZNK18CDChemicalProperty26GetDefaultDisplayTextStyleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
00000000001e6b90	sub	sp, sp, #0x40
00000000001e6b94	stp	x22, x21, [sp, #0x10]
00000000001e6b98	stp	x20, x19, [sp, #0x20]
00000000001e6b9c	stp	x29, x30, [sp, #0x30]
00000000001e6ba0	add	x29, sp, #0x30
00000000001e6ba4	mov	x20, x0
00000000001e6ba8	mov	x21, x8
00000000001e6bac	str	wzr, [x8]
00000000001e6bb0	str	xzr, [x8, #0x8]
00000000001e6bb4	strb	wzr, [x8, #0x10]
00000000001e6bb8	add	x19, x8, #0x14
00000000001e6bbc	mov	x0, x19
00000000001e6bc0	mov	w1, #0x3
00000000001e6bc4	bl	__ZN7CDColorC1E11ColorMethod
00000000001e6bc8	ldr	x22, [x20, #0xe0]
00000000001e6bcc	ldrh	w8, [x22, #0x1c0]
00000000001e6bd0	strh	w8, [x21, #0x2]
00000000001e6bd4	cbnz	w8, 0x1e6bf4
00000000001e6bd8	ldr	x0, [x20, #0xd8]
00000000001e6bdc	mov	w1, #0x81b
00000000001e6be0	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001e6be4	bl	__ZNK9CDVariant5AsIntEv
00000000001e6be8	and	w8, w0, #0xffff
00000000001e6bec	strh	w0, [x21, #0x2]
00000000001e6bf0	ldr	x22, [x20, #0xe0]
00000000001e6bf4	ldp	x11, x9, [x22, #0x108]
00000000001e6bf8	cmp	x11, x9
00000000001e6bfc	b.eq	0x1e6c28
00000000001e6c00	ldrh	w10, [x11, #0x2]
00000000001e6c04	add	x11, x11, #0x28
00000000001e6c08	cmp	x11, x9
00000000001e6c0c	b.eq	0x1e6c24
00000000001e6c10	ldrh	w12, [x11, #0x2]
00000000001e6c14	add	x11, x11, #0x28
00000000001e6c18	cmp	w12, w10
00000000001e6c1c	b.eq	0x1e6c08
00000000001e6c20	b	0x1e6c28
00000000001e6c24	mov	x8, x10
00000000001e6c28	strh	w8, [x21, #0x2]
00000000001e6c2c	ldr	x0, [x20, #0xd8]
00000000001e6c30	mov	w1, #0x81f
00000000001e6c34	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001e6c38	bl	__ZNK9CDVariant5AsIntEv
00000000001e6c3c	and	w8, w0, #0xff
00000000001e6c40	ldp	x11, x9, [x22, #0x108]
00000000001e6c44	cmp	x11, x9
00000000001e6c48	b.eq	0x1e6c74
00000000001e6c4c	ldrb	w10, [x11, #0x10]
00000000001e6c50	add	x11, x11, #0x28
00000000001e6c54	cmp	x11, x9
00000000001e6c58	b.eq	0x1e6c70
00000000001e6c5c	ldrb	w12, [x11, #0x10]
00000000001e6c60	add	x11, x11, #0x28
00000000001e6c64	cmp	w12, w10
00000000001e6c68	b.eq	0x1e6c54
00000000001e6c6c	b	0x1e6c74
00000000001e6c70	mov	x8, x10
00000000001e6c74	strb	w8, [x21, #0x10]
00000000001e6c78	ldp	x0, x22, [x20, #0xd8]
00000000001e6c7c	mov	w1, #0x81d
00000000001e6c80	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001e6c84	bl	__ZNK9CDVariant8AsDoubleEv
00000000001e6c88	ldp	x9, x8, [x22, #0x108]
00000000001e6c8c	cmp	x9, x8
00000000001e6c90	b.eq	0x1e6cbc
00000000001e6c94	ldr	d1, [x9, #0x8]
00000000001e6c98	add	x9, x9, #0x28
00000000001e6c9c	cmp	x9, x8
00000000001e6ca0	b.eq	0x1e6cb8
00000000001e6ca4	ldr	d2, [x9, #0x8]
00000000001e6ca8	add	x9, x9, #0x28
00000000001e6cac	fcmp	d2, d1
00000000001e6cb0	b.eq	0x1e6c9c
00000000001e6cb4	b	0x1e6cbc
00000000001e6cb8	fmov	d0, d1
00000000001e6cbc	str	d0, [x21, #0x8]
00000000001e6cc0	ldr	x8, [x20, #0xd8]
00000000001e6cc4	ldr	x0, [x8, #0x8]
00000000001e6cc8	mov	x8, sp
00000000001e6ccc	bl	__ZNK12DocumentBase18GetForegroundColorEv
00000000001e6cd0	ldr	q0, [sp]
00000000001e6cd4	str	q0, [x19]
00000000001e6cd8	ldp	x29, x30, [sp, #0x30]
00000000001e6cdc	ldp	x20, x19, [sp, #0x20]
00000000001e6ce0	ldp	x22, x21, [sp, #0x10]
00000000001e6ce4	add	sp, sp, #0x40
00000000001e6ce8	ret
```

### `CDChemicalProperty::GetExternalAtom(CDChemicalProperty&, CDBond&)`

- **符号原名**：`__ZN18CDChemicalProperty15GetExternalAtomERS_R6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
00000000001e85e0	sub	sp, sp, #0x60
00000000001e85e4	stp	x22, x21, [sp, #0x30]
00000000001e85e8	stp	x20, x19, [sp, #0x40]
00000000001e85ec	stp	x29, x30, [sp, #0x50]
00000000001e85f0	add	x29, sp, #0x50
00000000001e85f4	mov	x21, x1
00000000001e85f8	mov	x19, x0
00000000001e85fc	add	x20, x0, #0x10
00000000001e8600	mov	x22, x1
00000000001e8604	ldr	x8, [x22, #0xf0]!
00000000001e8608	str	x8, [sp, #0x18]
00000000001e860c	cbz	x8, 0x1e8630
00000000001e8610	add	x1, sp, #0x18
00000000001e8614	mov	x0, x20
00000000001e8618	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e861c	add	x8, x19, #0x18
00000000001e8620	cmp	x8, x0
00000000001e8624	b.eq	0x1e8630
00000000001e8628	add	x22, x21, #0xf8
00000000001e862c	b	0x1e8654
00000000001e8630	ldr	x8, [x21, #0xf8]
00000000001e8634	str	x8, [sp, #0x18]
00000000001e8638	cbz	x8, 0x1e866c
00000000001e863c	add	x1, sp, #0x18
00000000001e8640	mov	x0, x20
00000000001e8644	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e8648	add	x8, x19, #0x18
00000000001e864c	cmp	x8, x0
00000000001e8650	b.eq	0x1e866c
00000000001e8654	ldr	x0, [x22]
00000000001e8658	ldp	x29, x30, [sp, #0x50]
00000000001e865c	ldp	x20, x19, [sp, #0x40]
00000000001e8660	ldp	x22, x21, [sp, #0x30]
00000000001e8664	add	sp, sp, #0x60
00000000001e8668	ret
00000000001e866c	mov	w0, #0x20
00000000001e8670	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001e8674	mov	x19, x0
00000000001e8678	adrp	x1, 1082 ; 0x622000
00000000001e867c	add	x1, x1, #0xc2e ; literal pool for: "expandedResidue.GetBasisObjects().Contains(externalBond.GetAtom2())"
00000000001e8680	add	x0, sp, #0x18
00000000001e8684	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e8688	adrp	x1, 1082 ; 0x622000
00000000001e868c	add	x1, x1, #0xc72 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDChemicalProperty.cpp"
00000000001e8690	mov	x0, sp
00000000001e8694	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e8698	mov	w21, #0x1
00000000001e869c	add	x1, sp, #0x18
00000000001e86a0	mov	x2, sp
00000000001e86a4	mov	x0, x19
00000000001e86a8	mov	w3, #0x845
00000000001e86ac	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001e86b0	mov	w21, #0x0
00000000001e86b4	adrp	x1, 1170 ; 0x67a000
00000000001e86b8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001e86bc	adrp	x2, 1169 ; 0x679000
00000000001e86c0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001e86c4	mov	x0, x19
00000000001e86c8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001e86cc	brk	#0x1
00000000001e86d0	mov	x20, x0
00000000001e86d4	ldrsb	w8, [sp, #0x17]
00000000001e86d8	tbz	w8, #0x1f, 0x1e86e4
00000000001e86dc	ldr	x0, [sp]
00000000001e86e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e86e4	ldrsb	w8, [sp, #0x2f]
00000000001e86e8	tbz	w8, #0x1f, 0x1e86fc
00000000001e86ec	ldr	x0, [sp, #0x18]
00000000001e86f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e86f4	tbnz	w21, #0x0, 0x1e8720
00000000001e86f8	b	0x1e8728
00000000001e86fc	cbnz	w21, 0x1e8720
00000000001e8700	b	0x1e8728
00000000001e8704	mov	x20, x0
00000000001e8708	ldrsb	w8, [sp, #0x2f]
00000000001e870c	tbz	w8, #0x1f, 0x1e8720
00000000001e8710	ldr	x0, [sp, #0x18]
00000000001e8714	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8718	b	0x1e8720
00000000001e871c	mov	x20, x0
00000000001e8720	mov	x0, x19
00000000001e8724	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001e8728	mov	x0, x20
00000000001e872c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::GetInternalAtom(CDChemicalProperty&, CDBond&)`

- **符号原名**：`__ZN18CDChemicalProperty15GetInternalAtomERS_R6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000001e8730	sub	sp, sp, #0x60
00000000001e8734	stp	x22, x21, [sp, #0x30]
00000000001e8738	stp	x20, x19, [sp, #0x40]
00000000001e873c	stp	x29, x30, [sp, #0x50]
00000000001e8740	add	x29, sp, #0x50
00000000001e8744	mov	x19, x1
00000000001e8748	mov	x20, x0
00000000001e874c	add	x21, x0, #0x10
00000000001e8750	mov	x22, x1
00000000001e8754	ldr	x8, [x22, #0xf0]!
00000000001e8758	str	x8, [sp, #0x18]
00000000001e875c	cbz	x8, 0x1e8778
00000000001e8760	add	x1, sp, #0x18
00000000001e8764	mov	x0, x21
00000000001e8768	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e876c	add	x8, x20, #0x18
00000000001e8770	cmp	x8, x0
00000000001e8774	b.ne	0x1e87a0
00000000001e8778	ldr	x8, [x19, #0xf8]!
00000000001e877c	str	x8, [sp, #0x18]
00000000001e8780	cbz	x8, 0x1e87b8
00000000001e8784	add	x1, sp, #0x18
00000000001e8788	mov	x0, x21
00000000001e878c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001e8790	add	x8, x20, #0x18
00000000001e8794	mov	x22, x19
00000000001e8798	cmp	x8, x0
00000000001e879c	b.eq	0x1e87b8
00000000001e87a0	ldr	x0, [x22]
00000000001e87a4	ldp	x29, x30, [sp, #0x50]
00000000001e87a8	ldp	x20, x19, [sp, #0x40]
00000000001e87ac	ldp	x22, x21, [sp, #0x30]
00000000001e87b0	add	sp, sp, #0x60
00000000001e87b4	ret
00000000001e87b8	mov	w0, #0x20
00000000001e87bc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001e87c0	mov	x19, x0
00000000001e87c4	adrp	x1, 1082 ; 0x622000
00000000001e87c8	add	x1, x1, #0xc2e ; literal pool for: "expandedResidue.GetBasisObjects().Contains(externalBond.GetAtom2())"
00000000001e87cc	add	x0, sp, #0x18
00000000001e87d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e87d4	adrp	x1, 1082 ; 0x622000
00000000001e87d8	add	x1, x1, #0xc72 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDChemicalProperty.cpp"
00000000001e87dc	mov	x0, sp
00000000001e87e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e87e4	mov	w21, #0x1
00000000001e87e8	add	x1, sp, #0x18
00000000001e87ec	mov	x2, sp
00000000001e87f0	mov	x0, x19
00000000001e87f4	mov	w3, #0x859
00000000001e87f8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001e87fc	mov	w21, #0x0
00000000001e8800	adrp	x1, 1170 ; 0x67a000
00000000001e8804	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001e8808	adrp	x2, 1169 ; 0x679000
00000000001e880c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001e8810	mov	x0, x19
00000000001e8814	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001e8818	brk	#0x1
00000000001e881c	mov	x20, x0
00000000001e8820	ldrsb	w8, [sp, #0x17]
00000000001e8824	tbz	w8, #0x1f, 0x1e8830
00000000001e8828	ldr	x0, [sp]
00000000001e882c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8830	ldrsb	w8, [sp, #0x2f]
00000000001e8834	tbz	w8, #0x1f, 0x1e8848
00000000001e8838	ldr	x0, [sp, #0x18]
00000000001e883c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8840	tbnz	w21, #0x0, 0x1e886c
00000000001e8844	b	0x1e8874
00000000001e8848	cbnz	w21, 0x1e886c
00000000001e884c	b	0x1e8874
00000000001e8850	mov	x20, x0
00000000001e8854	ldrsb	w8, [sp, #0x2f]
00000000001e8858	tbz	w8, #0x1f, 0x1e886c
00000000001e885c	ldr	x0, [sp, #0x18]
00000000001e8860	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e8864	b	0x1e886c
00000000001e8868	mov	x20, x0
00000000001e886c	mov	x0, x19
00000000001e8870	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001e8874	mov	x0, x20
00000000001e8878	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::CanAddBasisObject(CDObject const*)`

- **符号原名**：`__ZN18CDChemicalProperty17CanAddBasisObjectEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000001e5970	stp	x20, x19, [sp, #-0x20]!
00000000001e5974	stp	x29, x30, [sp, #0x10]
00000000001e5978	add	x29, sp, #0x10
00000000001e597c	cbz	x1, 0x1e5a10
00000000001e5980	mov	x19, x1
00000000001e5984	ldr	x8, [x1, #0x70]
00000000001e5988	ldr	x8, [x8, #0x8]
00000000001e598c	ldrb	w8, [x8, #0x270]
00000000001e5990	cbnz	w8, 0x1e5a08
00000000001e5994	bl	__ZNK18CDChemicalProperty11IsSupportedEv
00000000001e5998	cbz	w0, 0x1e5a08
00000000001e599c	ldr	x0, [x19, #0x30]
00000000001e59a0	cbz	x0, 0x1e59c8
00000000001e59a4	ldr	x8, [x0]
00000000001e59a8	ldr	x8, [x8, #0x448]
00000000001e59ac	blr	x8
00000000001e59b0	tbnz	w0, #0x0, 0x1e5a08
00000000001e59b4	ldr	x0, [x19, #0x30]
00000000001e59b8	ldr	x8, [x0]
00000000001e59bc	ldr	x8, [x8, #0x468]
00000000001e59c0	blr	x8
00000000001e59c4	tbnz	w0, #0x0, 0x1e5a08
00000000001e59c8	adrp	x1, 1198 ; 0x693000
00000000001e59cc	add	x1, x1, #0x818
00000000001e59d0	adrp	x2, 1190 ; 0x68b000
00000000001e59d4	add	x2, x2, #0x170
00000000001e59d8	mov	x0, x19
00000000001e59dc	mov	x3, #0x0
00000000001e59e0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001e59e4	cbnz	x0, 0x1e5a08
00000000001e59e8	adrp	x1, 1198 ; 0x693000
00000000001e59ec	add	x1, x1, #0x818
00000000001e59f0	adrp	x2, 1214 ; 0x6a3000
00000000001e59f4	add	x2, x2, #0xc78
00000000001e59f8	mov	x0, x19
00000000001e59fc	mov	x3, #0x0
00000000001e5a00	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001e5a04	cbz	x0, 0x1e5a20
00000000001e5a08	mov	w0, #0x1
00000000001e5a0c	b	0x1e5a14
00000000001e5a10	mov	w0, #0x0
00000000001e5a14	ldp	x29, x30, [sp, #0x10]
00000000001e5a18	ldp	x20, x19, [sp], #0x20
00000000001e5a1c	ret
00000000001e5a20	adrp	x1, 1198 ; 0x693000
00000000001e5a24	add	x1, x1, #0x818
00000000001e5a28	adrp	x2, 1180 ; 0x681000
00000000001e5a2c	add	x2, x2, #0xf18
00000000001e5a30	mov	x0, x19
00000000001e5a34	mov	x3, #0x0
00000000001e5a38	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001e5a3c	cbz	x0, 0x1e5a48
00000000001e5a40	ldr	x8, [x0, #0x1b0]
00000000001e5a44	cbnz	x8, 0x1e5a08
00000000001e5a48	adrp	x1, 1198 ; 0x693000
00000000001e5a4c	add	x1, x1, #0x818
00000000001e5a50	adrp	x2, 1179 ; 0x680000
00000000001e5a54	add	x2, x2, #0xda0
00000000001e5a58	mov	x0, x19
00000000001e5a5c	mov	x3, #0x0
00000000001e5a60	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001e5a64	cbz	x0, 0x1e5a14
00000000001e5a68	mov	x19, x0
00000000001e5a6c	ldr	x8, [x0]
00000000001e5a70	ldr	x8, [x8, #0x480]
00000000001e5a74	blr	x8
00000000001e5a78	tbnz	w0, #0x0, 0x1e5a08
00000000001e5a7c	ldr	x8, [x19]
00000000001e5a80	ldr	x8, [x8, #0x478]
00000000001e5a84	mov	x0, x19
00000000001e5a88	blr	x8
00000000001e5a8c	tbnz	w0, #0x0, 0x1e5a08
00000000001e5a90	ldr	x8, [x19]
00000000001e5a94	ldr	x8, [x8, #0x468]
00000000001e5a98	mov	x0, x19
00000000001e5a9c	blr	x8
00000000001e5aa0	cbnz	w0, 0x1e5a08
00000000001e5aa4	b	0x1e5a14
```

### `CDChemicalProperty::Delete()`

- **符号原名**：`__ZN18CDChemicalProperty6DeleteEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000001e28ac	sub	sp, sp, #0x50
00000000001e28b0	stp	x22, x21, [sp, #0x20]
00000000001e28b4	stp	x20, x19, [sp, #0x30]
00000000001e28b8	stp	x29, x30, [sp, #0x40]
00000000001e28bc	add	x29, sp, #0x40
00000000001e28c0	cbz	x0, 0x1e29a0
00000000001e28c4	mov	x19, x0
00000000001e28c8	ldrb	w8, [x0, #0xa1]
00000000001e28cc	cbnz	w8, 0x1e29a0
00000000001e28d0	mov	w8, #0x1
00000000001e28d4	strb	w8, [x19, #0xa1]
00000000001e28d8	ldr	x0, [x19, #0xe0]
00000000001e28dc	cbz	x0, 0x1e28f4
00000000001e28e0	ldrb	w8, [x0, #0x38]
00000000001e28e4	cbnz	w8, 0x1e28f4
00000000001e28e8	ldr	x8, [x0]
00000000001e28ec	ldr	x8, [x8, #0x270]
00000000001e28f0	blr	x8
00000000001e28f4	add	x20, sp, #0x8
00000000001e28f8	add	x8, sp, #0x8
00000000001e28fc	mov	x0, x19
00000000001e2900	bl	__ZNK18CDChemicalProperty36GetAllAttachedDataTagsOnBasisObjectsEv
00000000001e2904	ldr	x21, [sp, #0x8]
00000000001e2908	add	x20, x20, #0x8
00000000001e290c	cmp	x21, x20
00000000001e2910	b.eq	0x1e2964
00000000001e2914	ldr	x0, [x21, #0x20]
00000000001e2918	ldrb	w8, [x0, #0x38]
00000000001e291c	cbnz	w8, 0x1e292c
00000000001e2920	ldr	x8, [x0]
00000000001e2924	ldr	x8, [x8, #0x270]
00000000001e2928	blr	x8
00000000001e292c	ldr	x9, [x21, #0x8]
00000000001e2930	cbz	x9, 0x1e2944
00000000001e2934	mov	x8, x9
00000000001e2938	ldr	x9, [x9]
00000000001e293c	cbnz	x9, 0x1e2934
00000000001e2940	b	0x1e2958
00000000001e2944	ldr	x8, [x21, #0x10]
00000000001e2948	ldr	x9, [x8]
00000000001e294c	cmp	x9, x21
00000000001e2950	mov	x21, x8
00000000001e2954	b.ne	0x1e2944
00000000001e2958	mov	x21, x8
00000000001e295c	cmp	x8, x20
00000000001e2960	b.ne	0x1e2914
00000000001e2964	ldr	x0, [x19, #0xd8]
00000000001e2968	mov	x1, x19
00000000001e296c	bl	__ZN4Page14RemovePropertyEP18CDChemicalProperty
00000000001e2970	ldr	x8, [x19, #0xd8]
00000000001e2974	ldr	x8, [x8, #0x8]
00000000001e2978	ldr	w8, [x8, #0x274]
00000000001e297c	cmp	w8, #0x1
00000000001e2980	b.lt	0x1e2994
00000000001e2984	ldr	x8, [x19]
00000000001e2988	ldr	x8, [x8, #0x8]
00000000001e298c	mov	x0, x19
00000000001e2990	blr	x8
00000000001e2994	ldr	x1, [sp, #0x10]
00000000001e2998	add	x0, sp, #0x8
00000000001e299c	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e29a0	ldp	x29, x30, [sp, #0x40]
00000000001e29a4	ldp	x20, x19, [sp, #0x30]
00000000001e29a8	ldp	x22, x21, [sp, #0x20]
00000000001e29ac	add	sp, sp, #0x50
00000000001e29b0	ret
00000000001e29b4	b	0x1e29b8
00000000001e29b8	mov	x19, x0
00000000001e29bc	ldr	x1, [sp, #0x10]
00000000001e29c0	add	x0, sp, #0x8
00000000001e29c4	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e29c8	mov	x0, x19
00000000001e29cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::SetupStaticDisplay(CdSetSelection&)`

- **符号原名**：`__ZN18CDChemicalProperty18SetupStaticDisplayER14CdSetSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000001e29d0	sub	sp, sp, #0x50
00000000001e29d4	stp	x20, x19, [sp, #0x30]
00000000001e29d8	stp	x29, x30, [sp, #0x40]
00000000001e29dc	add	x29, sp, #0x40
00000000001e29e0	mov	x20, x1
00000000001e29e4	mov	x19, x0
00000000001e29e8	ldr	x8, [x1, #0x10]
00000000001e29ec	str	x8, [sp, #0x8]
00000000001e29f0	ldr	x8, [x1]
00000000001e29f4	ldr	x8, [x8, #0x10]
00000000001e29f8	mov	x0, x1
00000000001e29fc	blr	x8
00000000001e2a00	mov	x2, x0
00000000001e2a04	add	x8, sp, #0x18
00000000001e2a08	mov	x0, sp
00000000001e2a0c	add	x1, sp, #0x8
00000000001e2a10	bl	__ZNSt3__115allocate_sharedB8ue170006I14CdSetSelectionNS_9allocatorIS1_EEJP4PageRK11CDObjectSetI8CDObjectEEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000001e2a14	mov	w8, #0x1
00000000001e2a18	str	w8, [sp]
00000000001e2a1c	add	x8, sp, #0x8
00000000001e2a20	sub	x0, x29, #0x18
00000000001e2a24	mov	x2, sp
00000000001e2a28	mov	x1, x20
00000000001e2a2c	bl	__ZNSt3__115allocate_sharedB8ue170006I16MoleculeAnalyzerNS_9allocatorIS1_EEJR14CdSetSelection15PermitQueryFlagEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000001e2a30	add	x1, sp, #0x18
00000000001e2a34	add	x2, sp, #0x8
00000000001e2a38	mov	x0, x19
00000000001e2a3c	bl	__ZNK18CDChemicalProperty19UpdatePropertyValueERKNSt3__110shared_ptrI14CdSetSelectionEERKNS1_I16MoleculeAnalyzerEE
00000000001e2a40	add	x1, x19, #0x10
00000000001e2a44	mov	x0, x19
00000000001e2a48	mov	w2, #0x0
00000000001e2a4c	mov	w3, #0x0
00000000001e2a50	bl	__ZN18CDChemicalProperty34RepositionDisplayRelativeToObjectsERK11CDObjectSetI8CDObjectEbb
00000000001e2a54	mov	x0, x19
00000000001e2a58	bl	__ZN18CDChemicalProperty10DeactivateEv
00000000001e2a5c	ldr	x19, [sp, #0x10]
00000000001e2a60	cbz	x19, 0x1e2a8c
00000000001e2a64	add	x8, x19, #0x8
00000000001e2a68	mov	x9, #-0x1
00000000001e2a6c	ldaddal	x9, x8, [x8]
00000000001e2a70	cbnz	x8, 0x1e2a8c
00000000001e2a74	ldr	x8, [x19]
00000000001e2a78	ldr	x8, [x8, #0x10]
00000000001e2a7c	mov	x0, x19
00000000001e2a80	blr	x8
00000000001e2a84	mov	x0, x19
00000000001e2a88	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001e2a8c	ldr	x19, [sp, #0x20]
00000000001e2a90	cbz	x19, 0x1e2abc
00000000001e2a94	add	x8, x19, #0x8
00000000001e2a98	mov	x9, #-0x1
00000000001e2a9c	ldaddal	x9, x8, [x8]
00000000001e2aa0	cbnz	x8, 0x1e2abc
00000000001e2aa4	ldr	x8, [x19]
00000000001e2aa8	ldr	x8, [x8, #0x10]
00000000001e2aac	mov	x0, x19
00000000001e2ab0	blr	x8
00000000001e2ab4	mov	x0, x19
00000000001e2ab8	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001e2abc	ldp	x29, x30, [sp, #0x40]
00000000001e2ac0	ldp	x20, x19, [sp, #0x30]
00000000001e2ac4	add	sp, sp, #0x50
00000000001e2ac8	ret
00000000001e2acc	mov	x19, x0
00000000001e2ad0	b	0x1e2ae0
00000000001e2ad4	mov	x19, x0
00000000001e2ad8	add	x0, sp, #0x8
00000000001e2adc	bl	__ZNSt3__110shared_ptrI16MoleculeAnalyzerED2B8ue170006Ev
00000000001e2ae0	add	x0, sp, #0x18
00000000001e2ae4	bl	__ZNSt3__110shared_ptrI14CdSetSelectionED2B8ue170006Ev
00000000001e2ae8	mov	x0, x19
00000000001e2aec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::Activate()`

- **符号原名**：`__ZN18CDChemicalProperty8ActivateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
00000000001e350c	sub	sp, sp, #0x80
00000000001e3510	stp	x22, x21, [sp, #0x50]
00000000001e3514	stp	x20, x19, [sp, #0x60]
00000000001e3518	stp	x29, x30, [sp, #0x70]
00000000001e351c	add	x29, sp, #0x70
00000000001e3520	mov	x19, x0
00000000001e3524	ldr	x22, [x0, #0xd8]
00000000001e3528	ldr	x20, [x22, #0x8]
00000000001e352c	ldr	w8, [x20, #0x274]
00000000001e3530	cmp	w8, #0x0
00000000001e3534	b.gt	0x1e3574
00000000001e3538	mov	w0, #0x20
00000000001e353c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e3540	mov	x21, x0
00000000001e3544	ldr	x1, [x22, #0x8]
00000000001e3548	mov	w2, #0xcf
00000000001e354c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e3550	adrp	x8, 1199 ; 0x692000
00000000001e3554	add	x8, x8, #0xaa8
00000000001e3558	add	x8, x8, #0x10
00000000001e355c	str	x8, [x21]
00000000001e3560	str	x19, [x21, #0x18]
00000000001e3564	mov	x0, x20
00000000001e3568	mov	x1, x21
00000000001e356c	mov	w2, #0x1
00000000001e3570	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000001e3574	mov	w8, #0x1
00000000001e3578	strb	w8, [x19, #0xa0]
00000000001e357c	ldr	x20, [x19, #0xe0]
00000000001e3580	mov	x0, x19
00000000001e3584	bl	__ZNK18CDChemicalProperty10IsEditableEv
00000000001e3588	strb	w0, [sp, #0x8]
00000000001e358c	ldr	x8, [x20]
00000000001e3590	ldr	x8, [x8, #0x498]
00000000001e3594	add	x1, sp, #0x8
00000000001e3598	mov	x0, x20
00000000001e359c	blr	x8
00000000001e35a0	ldr	x20, [x19, #0xe0]
00000000001e35a4	ldrb	w1, [x19, #0xa0]
00000000001e35a8	add	x0, sp, #0x8
00000000001e35ac	bl	__ZN9CDVariantC1Eb
00000000001e35b0	ldr	x8, [x20]
00000000001e35b4	ldr	x8, [x8, #0x58]
00000000001e35b8	add	x2, sp, #0x8
00000000001e35bc	mov	x0, x20
00000000001e35c0	mov	w1, #0xbb2
00000000001e35c4	blr	x8
00000000001e35c8	add	x0, sp, #0x8
00000000001e35cc	bl	__ZN9CDVariantD1Ev
00000000001e35d0	ldp	x29, x30, [sp, #0x70]
00000000001e35d4	ldp	x20, x19, [sp, #0x60]
00000000001e35d8	ldp	x22, x21, [sp, #0x50]
00000000001e35dc	add	sp, sp, #0x80
00000000001e35e0	ret
00000000001e35e4	mov	x19, x0
00000000001e35e8	mov	x0, x21
00000000001e35ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e35f0	b	0x1e3600
00000000001e35f4	mov	x19, x0
00000000001e35f8	add	x0, sp, #0x8
00000000001e35fc	bl	__ZN9CDVariantD1Ev
00000000001e3600	mov	x0, x19
00000000001e3604	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::Deactivate()`

- **符号原名**：`__ZN18CDChemicalProperty10DeactivateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000001e36d8	sub	sp, sp, #0x80
00000000001e36dc	stp	x22, x21, [sp, #0x50]
00000000001e36e0	stp	x20, x19, [sp, #0x60]
00000000001e36e4	stp	x29, x30, [sp, #0x70]
00000000001e36e8	add	x29, sp, #0x70
00000000001e36ec	mov	x19, x0
00000000001e36f0	ldr	x22, [x0, #0xd8]
00000000001e36f4	ldr	x20, [x22, #0x8]
00000000001e36f8	ldr	w8, [x20, #0x274]
00000000001e36fc	cmp	w8, #0x0
00000000001e3700	b.gt	0x1e3740
00000000001e3704	mov	w0, #0x20
00000000001e3708	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e370c	mov	x21, x0
00000000001e3710	ldr	x1, [x22, #0x8]
00000000001e3714	mov	w2, #0xcf
00000000001e3718	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e371c	adrp	x8, 1199 ; 0x692000
00000000001e3720	add	x8, x8, #0xaf0
00000000001e3724	add	x8, x8, #0x10
00000000001e3728	str	x8, [x21]
00000000001e372c	str	x19, [x21, #0x18]
00000000001e3730	mov	x0, x20
00000000001e3734	mov	x1, x21
00000000001e3738	mov	w2, #0x1
00000000001e373c	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000001e3740	strb	wzr, [x19, #0xa0]
00000000001e3744	ldr	x20, [x19, #0xe0]
00000000001e3748	mov	x0, x19
00000000001e374c	bl	__ZNK18CDChemicalProperty10IsEditableEv
00000000001e3750	strb	w0, [sp, #0x8]
00000000001e3754	ldr	x8, [x20]
00000000001e3758	ldr	x8, [x8, #0x498]
00000000001e375c	add	x1, sp, #0x8
00000000001e3760	mov	x0, x20
00000000001e3764	blr	x8
00000000001e3768	ldr	x20, [x19, #0xe0]
00000000001e376c	ldrb	w1, [x19, #0xa0]
00000000001e3770	add	x0, sp, #0x8
00000000001e3774	bl	__ZN9CDVariantC1Eb
00000000001e3778	ldr	x8, [x20]
00000000001e377c	ldr	x8, [x8, #0x58]
00000000001e3780	add	x2, sp, #0x8
00000000001e3784	mov	x0, x20
00000000001e3788	mov	w1, #0xbb2
00000000001e378c	blr	x8
00000000001e3790	add	x0, sp, #0x8
00000000001e3794	bl	__ZN9CDVariantD1Ev
00000000001e3798	ldp	x29, x30, [sp, #0x70]
00000000001e379c	ldp	x20, x19, [sp, #0x60]
00000000001e37a0	ldp	x22, x21, [sp, #0x50]
00000000001e37a4	add	sp, sp, #0x80
00000000001e37a8	ret
00000000001e37ac	mov	x19, x0
00000000001e37b0	mov	x0, x21
00000000001e37b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e37b8	b	0x1e37c8
00000000001e37bc	mov	x19, x0
00000000001e37c0	add	x0, sp, #0x8
00000000001e37c4	bl	__ZN9CDVariantD1Ev
00000000001e37c8	mov	x0, x19
00000000001e37cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::RemoveDuplicateProperty(CDObjectSet<CDObject> const&, std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, CDChemicalProperty&)`

- **符号原名**：`__ZN18CDChemicalProperty23RemoveDuplicatePropertyERK11CDObjectSetI8CDObjectERKNSt3__13setI23CDXChemicalPropertyTypeNS5_4lessIS7_EENS5_9allocatorIS7_EEEERS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000001e621c	stp	x22, x21, [sp, #-0x30]!
00000000001e6220	stp	x20, x19, [sp, #0x10]
00000000001e6224	stp	x29, x30, [sp, #0x20]
00000000001e6228	add	x29, sp, #0x20
00000000001e622c	mov	x20, x3
00000000001e6230	mov	x21, x2
00000000001e6234	mov	x19, x1
00000000001e6238	bl	__ZN18CDChemicalProperty6DeleteEv
00000000001e623c	ldr	x8, [x20, #0xb8]
00000000001e6240	ldr	x9, [x21, #0x10]
00000000001e6244	cmp	x8, x9
00000000001e6248	b.ne	0x1e62e8
00000000001e624c	ldr	x9, [x20, #0xa8]
00000000001e6250	add	x8, x20, #0xb0
00000000001e6254	cmp	x9, x8
00000000001e6258	b.eq	0x1e62d8
00000000001e625c	ldr	x10, [x21]
00000000001e6260	ldr	w11, [x9, #0x1c]
00000000001e6264	ldr	w12, [x10, #0x1c]
00000000001e6268	cmp	w11, w12
00000000001e626c	b.ne	0x1e62e8
00000000001e6270	ldr	x11, [x9, #0x8]
00000000001e6274	mov	x12, x9
00000000001e6278	cbz	x11, 0x1e628c
00000000001e627c	mov	x9, x11
00000000001e6280	ldr	x11, [x11]
00000000001e6284	cbnz	x11, 0x1e627c
00000000001e6288	b	0x1e62a0
00000000001e628c	ldr	x9, [x12, #0x10]
00000000001e6290	ldr	x11, [x9]
00000000001e6294	cmp	x11, x12
00000000001e6298	mov	x12, x9
00000000001e629c	b.ne	0x1e628c
00000000001e62a0	ldr	x12, [x10, #0x8]
00000000001e62a4	cbz	x12, 0x1e62b8
00000000001e62a8	mov	x11, x12
00000000001e62ac	ldr	x12, [x12]
00000000001e62b0	cbnz	x12, 0x1e62a8
00000000001e62b4	b	0x1e62cc
00000000001e62b8	ldr	x11, [x10, #0x10]
00000000001e62bc	ldr	x12, [x11]
00000000001e62c0	cmp	x12, x10
00000000001e62c4	mov	x10, x11
00000000001e62c8	b.ne	0x1e62b8
00000000001e62cc	mov	x10, x11
00000000001e62d0	cmp	x9, x8
00000000001e62d4	b.ne	0x1e6260
00000000001e62d8	ldp	x29, x30, [sp, #0x20]
00000000001e62dc	ldp	x20, x19, [sp, #0x10]
00000000001e62e0	ldp	x22, x21, [sp], #0x30
00000000001e62e4	ret
00000000001e62e8	mov	x0, x20
00000000001e62ec	mov	x1, x21
00000000001e62f0	bl	__ZN18CDChemicalProperty16AddPropertyTypesERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEE
00000000001e62f4	ldr	x8, [x20, #0xe0]
00000000001e62f8	ldr	x8, [x8, #0x70]
00000000001e62fc	add	x0, x8, #0xd98
00000000001e6300	mov	x1, x19
00000000001e6304	ldp	x29, x30, [sp, #0x20]
00000000001e6308	ldp	x20, x19, [sp, #0x10]
00000000001e630c	ldp	x22, x21, [sp], #0x30
00000000001e6310	b	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
```

### `CDChemicalProperty::GetAllAttachedDataTagsOnBasisObjects() const`

- **符号原名**：`__ZNK18CDChemicalProperty36GetAllAttachedDataTagsOnBasisObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000001e76ac	sub	sp, sp, #0x50
00000000001e76b0	stp	x22, x21, [sp, #0x20]
00000000001e76b4	stp	x20, x19, [sp, #0x30]
00000000001e76b8	stp	x29, x30, [sp, #0x40]
00000000001e76bc	add	x29, sp, #0x40
00000000001e76c0	mov	x20, x0
00000000001e76c4	mov	x19, x8
00000000001e76c8	str	xzr, [x8, #0x10]
00000000001e76cc	str	xzr, [x8, #0x8]!
00000000001e76d0	str	x8, [x19]
00000000001e76d4	add	x1, x0, #0x10
00000000001e76d8	add	x21, sp, #0x8
00000000001e76dc	add	x0, sp, #0x8
00000000001e76e0	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e76e4	ldr	x22, [sp, #0x8]
00000000001e76e8	add	x21, x21, #0x8
00000000001e76ec	cmp	x22, x21
00000000001e76f0	b.eq	0x1e7750
00000000001e76f4	ldr	x1, [x22, #0x20]
00000000001e76f8	mov	x0, x20
00000000001e76fc	bl	__ZNK18CDChemicalProperty27GetAttachedDataTagForObjectERK8CDObject
00000000001e7700	str	x0, [sp]
00000000001e7704	cbz	x0, 0x1e7718
00000000001e7708	mov	x1, sp
00000000001e770c	mov	x2, sp
00000000001e7710	mov	x0, x19
00000000001e7714	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001e7718	ldr	x9, [x22, #0x8]
00000000001e771c	cbz	x9, 0x1e7730
00000000001e7720	mov	x8, x9
00000000001e7724	ldr	x9, [x9]
00000000001e7728	cbnz	x9, 0x1e7720
00000000001e772c	b	0x1e7744
00000000001e7730	ldr	x8, [x22, #0x10]
00000000001e7734	ldr	x9, [x8]
00000000001e7738	cmp	x9, x22
00000000001e773c	mov	x22, x8
00000000001e7740	b.ne	0x1e7730
00000000001e7744	mov	x22, x8
00000000001e7748	cmp	x8, x21
00000000001e774c	b.ne	0x1e76f4
00000000001e7750	ldr	x1, [sp, #0x10]
00000000001e7754	add	x0, sp, #0x8
00000000001e7758	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e775c	ldp	x29, x30, [sp, #0x40]
00000000001e7760	ldp	x20, x19, [sp, #0x30]
00000000001e7764	ldp	x22, x21, [sp, #0x20]
00000000001e7768	add	sp, sp, #0x50
00000000001e776c	ret
00000000001e7770	mov	x20, x0
00000000001e7774	b	0x1e7788
00000000001e7778	mov	x20, x0
00000000001e777c	ldr	x1, [sp, #0x10]
00000000001e7780	add	x0, sp, #0x8
00000000001e7784	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e7788	ldr	x1, [x19, #0x8]
00000000001e778c	mov	x0, x19
00000000001e7790	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e7794	mov	x0, x20
00000000001e7798	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::IsMDLProperty() const`

- **符号原名**：`__ZNK18CDChemicalProperty13IsMDLPropertyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
000000000020fd5c	sub	sp, sp, #0x40
000000000020fd60	stp	x20, x19, [sp, #0x20]
000000000020fd64	stp	x29, x30, [sp, #0x30]
000000000020fd68	add	x29, sp, #0x30
000000000020fd6c	ldrsb	w8, [x0, #0xff]
000000000020fd70	tbnz	w8, #0x1f, 0x20fd7c
000000000020fd74	and	x8, x8, #0xff
000000000020fd78	b	0x20fd80
000000000020fd7c	ldr	x8, [x0, #0xf0]
000000000020fd80	cmp	x8, #0x6
000000000020fd84	b.lo	0x20fddc
000000000020fd88	add	x1, x0, #0xe8
000000000020fd8c	mov	x0, sp
000000000020fd90	add	x4, sp, #0x18
000000000020fd94	mov	x2, #0x0
000000000020fd98	mov	w3, #0x5
000000000020fd9c	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000020fda0	ldrsb	w8, [sp, #0x17]
000000000020fda4	tbnz	w8, #0x1f, 0x20fde4
000000000020fda8	cmp	w8, #0x5
000000000020fdac	b.ne	0x20fddc
000000000020fdb0	ldr	w8, [sp]
000000000020fdb4	mov	w9, #0x4d53
000000000020fdb8	movk	w9, #0x584d, lsl #16
000000000020fdbc	eor	w8, w8, w9
000000000020fdc0	ldrb	w9, [sp, #0x4]
000000000020fdc4	mov	w10, #0x3a
000000000020fdc8	eor	w9, w9, w10
000000000020fdcc	orr	w8, w8, w9
000000000020fdd0	cmp	w8, #0x0
000000000020fdd4	cset	w19, eq
000000000020fdd8	b	0x20fe2c
000000000020fddc	mov	w19, #0x0
000000000020fde0	b	0x20fe2c
000000000020fde4	ldr	x8, [sp, #0x8]
000000000020fde8	cmp	x8, #0x5
000000000020fdec	b.ne	0x20fe20
000000000020fdf0	ldr	x8, [sp]
000000000020fdf4	ldr	w9, [x8]
000000000020fdf8	mov	w10, #0x4d53
000000000020fdfc	movk	w10, #0x584d, lsl #16
000000000020fe00	eor	w9, w9, w10
000000000020fe04	ldrb	w8, [x8, #0x4]
000000000020fe08	mov	w10, #0x3a
000000000020fe0c	eor	w8, w8, w10
000000000020fe10	orr	w8, w9, w8
000000000020fe14	cmp	w8, #0x0
000000000020fe18	cset	w19, eq
000000000020fe1c	b	0x20fe24
000000000020fe20	mov	w19, #0x0
000000000020fe24	ldr	x0, [sp]
000000000020fe28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020fe2c	mov	x0, x19
000000000020fe30	ldp	x29, x30, [sp, #0x30]
000000000020fe34	ldp	x20, x19, [sp, #0x20]
000000000020fe38	add	sp, sp, #0x40
000000000020fe3c	ret
```

### `CDChemicalProperty::IsEditable() const`

- **符号原名**：`__ZNK18CDChemicalProperty10IsEditableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000001e3608	stp	x20, x19, [sp, #-0x20]!
00000000001e360c	stp	x29, x30, [sp, #0x10]
00000000001e3610	add	x29, sp, #0x10
00000000001e3614	mov	x19, x0
00000000001e3618	adrp	x0, 1087 ; 0x622000
00000000001e361c	add	x0, x0, #0xbb3 ; literal pool for: "enableSequenceEdit"
00000000001e3620	bl	__Z11GetPrefBoolPKc
00000000001e3624	tbz	w0, #0x0, 0x1e3630
00000000001e3628	mov	w20, #0x1
00000000001e362c	b	0x1e3658
00000000001e3630	mov	x8, x19
00000000001e3634	ldr	x9, [x8, #0xe8]!
00000000001e3638	ldrsb	w10, [x8, #0x17]
00000000001e363c	cmp	w10, #0x0
00000000001e3640	csel	x0, x9, x8, lt
00000000001e3644	adrp	x1, 1076 ; 0x617000
00000000001e3648	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000001e364c	mov	w2, #0x1
00000000001e3650	bl	0x57427c ; symbol stub for: __ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
00000000001e3654	eor	w20, w0, #0x1
00000000001e3658	ldr	x0, [x19, #0xe0]
00000000001e365c	ldr	x8, [x0]
00000000001e3660	ldr	x8, [x8, #0x468]
00000000001e3664	blr	x8
00000000001e3668	tbnz	w0, #0x0, 0x1e3680
00000000001e366c	mov	x0, x19
00000000001e3670	bl	__ZNK18CDChemicalProperty11IsSupportedEv
00000000001e3674	tbz	w0, #0x0, 0x1e3680
00000000001e3678	mov	w0, #0x0
00000000001e367c	b	0x1e36cc
00000000001e3680	ldr	x9, [x19, #0xb0]!
00000000001e3684	cbz	x9, 0x1e36bc
00000000001e3688	mov	x8, x19
00000000001e368c	ldr	w10, [x9, #0x1c]
00000000001e3690	add	x11, x9, #0x8
00000000001e3694	cmp	w10, #0x17
00000000001e3698	csel	x10, x11, x9, lt
00000000001e369c	csel	x8, x8, x9, lt
00000000001e36a0	ldr	x9, [x10]
00000000001e36a4	cbnz	x9, 0x1e368c
00000000001e36a8	cmp	x8, x19
00000000001e36ac	b.eq	0x1e36bc
00000000001e36b0	ldr	w9, [x8, #0x1c]
00000000001e36b4	cmp	w9, #0x18
00000000001e36b8	b.lt	0x1e36c0
00000000001e36bc	mov	x8, x19
00000000001e36c0	cmp	x8, x19
00000000001e36c4	cset	w8, eq
00000000001e36c8	and	w0, w8, w20
00000000001e36cc	ldp	x29, x30, [sp, #0x10]
00000000001e36d0	ldp	x20, x19, [sp], #0x20
00000000001e36d4	ret
```

### `CDChemicalProperty::GetExternalBonds() const`

- **符号原名**：`__ZNK18CDChemicalProperty16GetExternalBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000001e9254	stp	x22, x21, [sp, #-0x30]!
00000000001e9258	stp	x20, x19, [sp, #0x10]
00000000001e925c	stp	x29, x30, [sp, #0x20]
00000000001e9260	add	x29, sp, #0x20
00000000001e9264	mov	x19, x8
00000000001e9268	str	xzr, [x8, #0x10]
00000000001e926c	str	xzr, [x8, #0x8]!
00000000001e9270	str	x8, [x19]
00000000001e9274	ldr	x21, [x0, #0x70]
00000000001e9278	add	x20, x0, #0x78
00000000001e927c	cmp	x21, x20
00000000001e9280	b.eq	0x1e92f0
00000000001e9284	ldr	x8, [x21, #0x28]
00000000001e9288	ldrb	w9, [x8, #0x38]
00000000001e928c	cbnz	w9, 0x1e92b8
00000000001e9290	ldr	x9, [x8, #0xf0]
00000000001e9294	ldrb	w9, [x9, #0x38]
00000000001e9298	cbnz	w9, 0x1e92b8
00000000001e929c	ldr	x8, [x8, #0xf8]
00000000001e92a0	ldrb	w8, [x8, #0x38]
00000000001e92a4	cbnz	w8, 0x1e92b8
00000000001e92a8	add	x1, x21, #0x20
00000000001e92ac	mov	x0, x19
00000000001e92b0	mov	x2, x1
00000000001e92b4	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIjJRKNS_4pairIKjS3_EEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000001e92b8	ldr	x9, [x21, #0x8]
00000000001e92bc	cbz	x9, 0x1e92d0
00000000001e92c0	mov	x8, x9
00000000001e92c4	ldr	x9, [x9]
00000000001e92c8	cbnz	x9, 0x1e92c0
00000000001e92cc	b	0x1e92e4
00000000001e92d0	ldr	x8, [x21, #0x10]
00000000001e92d4	ldr	x9, [x8]
00000000001e92d8	cmp	x9, x21
00000000001e92dc	mov	x21, x8
00000000001e92e0	b.ne	0x1e92d0
00000000001e92e4	mov	x21, x8
00000000001e92e8	cmp	x8, x20
00000000001e92ec	b.ne	0x1e9284
00000000001e92f0	ldp	x29, x30, [sp, #0x20]
00000000001e92f4	ldp	x20, x19, [sp, #0x10]
00000000001e92f8	ldp	x22, x21, [sp], #0x30
00000000001e92fc	ret
00000000001e9300	mov	x20, x0
00000000001e9304	ldr	x1, [x19, #0x8]
00000000001e9308	mov	x0, x19
00000000001e930c	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000001e9310	mov	x0, x20
00000000001e9314	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::RemoveTextDisplayPropertyBelow(CDXChemicalPropertyType, CdSelection const&)`

- **符号原名**：`__ZN18CDChemicalProperty30RemoveTextDisplayPropertyBelowE23CDXChemicalPropertyTypeRK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000001e8b58	sub	sp, sp, #0x50
00000000001e8b5c	stp	x22, x21, [sp, #0x20]
00000000001e8b60	stp	x20, x19, [sp, #0x30]
00000000001e8b64	stp	x29, x30, [sp, #0x40]
00000000001e8b68	add	x29, sp, #0x40
00000000001e8b6c	mov	x20, x1
00000000001e8b70	mov	x19, x0
00000000001e8b74	mov	x0, x1
00000000001e8b78	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
00000000001e8b7c	ldr	x1, [x20, #0xe8]
00000000001e8b80	add	x20, sp, #0x8
00000000001e8b84	add	x0, sp, #0x8
00000000001e8b88	bl	__ZNSt3__13setIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e8b8c	ldr	x21, [sp, #0x8]
00000000001e8b90	add	x20, x20, #0x8
00000000001e8b94	cmp	x21, x20
00000000001e8b98	b.eq	0x1e8be0
00000000001e8b9c	ldr	x0, [x21, #0x20]
00000000001e8ba0	mov	x1, x19
00000000001e8ba4	bl	__ZN18CDChemicalProperty18RemovePropertyTypeE23CDXChemicalPropertyType
00000000001e8ba8	ldr	x9, [x21, #0x8]
00000000001e8bac	cbz	x9, 0x1e8bc0
00000000001e8bb0	mov	x8, x9
00000000001e8bb4	ldr	x9, [x9]
00000000001e8bb8	cbnz	x9, 0x1e8bb0
00000000001e8bbc	b	0x1e8bd4
00000000001e8bc0	ldr	x8, [x21, #0x10]
00000000001e8bc4	ldr	x9, [x8]
00000000001e8bc8	cmp	x9, x21
00000000001e8bcc	mov	x21, x8
00000000001e8bd0	b.ne	0x1e8bc0
00000000001e8bd4	mov	x21, x8
00000000001e8bd8	cmp	x8, x20
00000000001e8bdc	b.ne	0x1e8b9c
00000000001e8be0	ldr	x1, [sp, #0x10]
00000000001e8be4	add	x0, sp, #0x8
00000000001e8be8	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e8bec	ldp	x29, x30, [sp, #0x40]
00000000001e8bf0	ldp	x20, x19, [sp, #0x30]
00000000001e8bf4	ldp	x22, x21, [sp, #0x20]
00000000001e8bf8	add	sp, sp, #0x50
00000000001e8bfc	ret
00000000001e8c00	mov	x19, x0
00000000001e8c04	ldr	x1, [sp, #0x10]
00000000001e8c08	add	x0, sp, #0x8
00000000001e8c0c	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e8c10	mov	x0, x19
00000000001e8c14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalProperty::ResetPreviousBounds()`

- **符号原名**：`__ZN18CDChemicalProperty19ResetPreviousBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000001e57fc	stp	x28, x27, [sp, #-0x30]!
00000000001e5800	stp	x20, x19, [sp, #0x10]
00000000001e5804	stp	x29, x30, [sp, #0x20]
00000000001e5808	add	x29, sp, #0x20
00000000001e580c	sub	sp, sp, #0x280
00000000001e5810	mov	x19, x0
00000000001e5814	ldr	x1, [x0, #0xd8]
00000000001e5818	add	x2, x0, #0x10
00000000001e581c	add	x20, sp, #0x28
00000000001e5820	add	x0, sp, #0x28
00000000001e5824	mov	w3, #0x0
00000000001e5828	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001e582c	add	x8, sp, #0x8
00000000001e5830	add	x0, sp, #0x28
00000000001e5834	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000001e5838	add	x8, x19, #0x108
00000000001e583c	ldur	q0, [sp, #0x8]
00000000001e5840	ldur	q1, [sp, #0x18]
00000000001e5844	stp	q0, q1, [x8]
00000000001e5848	adrp	x8, 1178 ; 0x67f000
00000000001e584c	add	x8, x8, #0x120
00000000001e5850	add	x8, x8, #0x10
00000000001e5854	str	x8, [sp, #0x28]
00000000001e5858	add	x0, x20, #0x238
00000000001e585c	ldr	x1, [sp, #0x268]
00000000001e5860	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e5864	add	x0, sp, #0x28
00000000001e5868	bl	__ZN11CdSelectionD2Ev
00000000001e586c	add	sp, sp, #0x280
00000000001e5870	ldp	x29, x30, [sp, #0x20]
00000000001e5874	ldp	x20, x19, [sp, #0x10]
00000000001e5878	ldp	x28, x27, [sp], #0x30
00000000001e587c	ret
00000000001e5880	mov	x19, x0
00000000001e5884	add	x0, sp, #0x28
00000000001e5888	bl	__ZN14CdSetSelectionD1Ev
00000000001e588c	mov	x0, x19
00000000001e5890	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


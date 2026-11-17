# 类反汇编规范：`CDGroupLikeThing`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：58

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGroupLikeThing::CanFlip() const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::CanRotate() const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::GetPos() const` | 17 | Medium |
| `CDGroupLikeThing::SetPos(cs::PointTemplate3D<double> const&)` | 1 | Trivial/Inline |
| `CDGroupLikeThing::Near(cs::PointTemplate3D<double> const&) const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 1 | Trivial/Inline |
| `CDGroupLikeThing::Select()` | 1 | Trivial/Inline |
| `CDGroupLikeThing::SetPaletteTool() const` | 1 | Trivial/Inline |
| `CDGroupLikeThing::WriteCDX(CdSelection const&, int&) const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::CanHaveHydrogenBonds() const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::GetSequenceType() const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::CDGroupLikeThing(Page*)` | 132 | Complex |
| `CDGroupLikeThing::~CDGroupLikeThing()` | 101 | Complex |
| `CDGroupLikeThing::~CDGroupLikeThing()` | 1 | Trivial/Inline |
| `CDGroupLikeThing::~CDGroupLikeThing()` | 1 | Trivial/Inline |
| `CDGroupLikeThing::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::Rotate(double)` | 136 | Complex |
| `CDGroupLikeThing::GetSelfAndMembersIncludingBrackets() const` | 40 | Complex |
| `CDGroupLikeThing::Transform(cs::MatrixTemplate2D<double> const&)` | 3 | Trivial/Inline |
| `CDGroupLikeThing::GetOwnBounds() const` | 14 | Medium |
| `CDGroupLikeThing::GetInkBounds() const` | 51 | Complex |
| `CDGroupLikeThing::GetSelectionInkBounds() const` | 51 | Complex |
| `CDGroupLikeThing::Invalidate() const` | 19 | Medium |
| `CDGroupLikeThing::ChemistryChanged()` | 16 | Medium |
| `CDGroupLikeThing::GetColor() const` | 8 | Medium |
| `CDGroupLikeThing::FinalizeRemovalFromPage()` | 30 | Medium |
| `CDGroupLikeThing::InsertObject(CDObject*)` | 86 | Complex |
| `CDGroupLikeThing::RemoveObject(CDObject*)` | 90 | Complex |
| `CDGroupLikeThing::GetSelectedColorSet() const` | 47 | Complex |
| `CDGroupLikeThing::SetColor(CDColor const&)` | 142 | Complex |
| `CDGroupLikeThing::GetAllContainedObjects(CDObjectSet<CDObject>*) const` | 47 | Complex |
| `CDGroupLikeThing::SetIntegral(bool)` | 4 | Trivial/Inline |
| `CDGroupLikeThing::MemberLassoDidChange(CDObject*)` | 107 | Complex |
| `CDGroupLikeThing::WillDraw() const` | 28 | Medium |
| `CDGroupLikeThing::GetIntegralGroup() const` | 12 | Medium |
| `CDGroupLikeThing::GetObjectsInSameGroup(CDObjectSet<CDObject>*, bool) const` | 30 | Medium |
| `CDGroupLikeThing::GetAssociatedBrackets(CDObjectSet<CDObject> const&) const` | 117 | Complex |
| `CDGroupLikeThing::GetGroup(bool) const` | 10 | Medium |
| `CDGroupLikeThing::GetDerivedAtomBondTable() const` | 60 | Complex |
| `CDGroupLikeThing::GetCcMolecule() const` | 68 | Complex |
| `CDGroupLikeThing::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDGroupLikeThing::IsHELMPolymer() const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::GetMonomers() const` | 5 | Medium |
| `CDGroupLikeThing::ClearMembers()` | 18 | Medium |
| `CDGroupLikeThing::IsSequence() const` | 59 | Complex |
| `CDGroupLikeThing::GetBonds() const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::GetAtoms() const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::DeleteInternal()` | 44 | Complex |
| `CDGroupLikeThing::CreateUndoDeleteObject()` | 24 | Medium |
| `CDGroupLikeThing::IsSelectable() const` | 2 | Trivial/Inline |
| `CDGroupLikeThing::GetAssociatedChemicalPropertyObjects(CDXChemicalPropertyType) const` | 113 | Complex |
| `CDGroupLikeThing::GetExpandedResidueChemicalPropertyObjects() const` | 91 | Complex |
| `CDGroupLikeThing::IsMember(CDObject const*) const` | 7 | Medium |
| `CDGroupLikeThing::MembersDidChange(CDGroupLikeThing::MemberChangeType)` | 1 | Trivial/Inline |
| `CDGroupLikeThing::CalculateOwnBounds() const` | 48 | Complex |
| `CDGroupLikeThing::NotifyMembersChanged(CDGroupLikeThing::MemberChangeType)` | 3 | Trivial/Inline |
| `CDGroupLikeThing::GetObjectsIncludingBracketsAndChemicalProperties() const` | 60 | Complex |
| `CDGroupLikeThing::CanUngroup() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGroupLikeThing::SetColor(CDColor const&)`

- **符号原名**：`__ZN16CDGroupLikeThing8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：142 行

```asm
00000000003b7bb0	sub	sp, sp, #0xa0
00000000003b7bb4	stp	x28, x27, [sp, #0x40]
00000000003b7bb8	stp	x26, x25, [sp, #0x50]
00000000003b7bbc	stp	x24, x23, [sp, #0x60]
00000000003b7bc0	stp	x22, x21, [sp, #0x70]
00000000003b7bc4	stp	x20, x19, [sp, #0x80]
00000000003b7bc8	stp	x29, x30, [sp, #0x90]
00000000003b7bcc	add	x29, sp, #0x90
00000000003b7bd0	mov	x19, x1
00000000003b7bd4	mov	x20, x0
00000000003b7bd8	ldrb	w8, [x0, #0x170]
00000000003b7bdc	cbz	w8, 0x3b7dbc
00000000003b7be0	ldr	x8, [x20]
00000000003b7be4	ldr	x9, [x8, #0x310]
00000000003b7be8	add	x8, sp, #0x28
00000000003b7bec	mov	x0, x20
00000000003b7bf0	blr	x9
00000000003b7bf4	ldp	x1, x21, [sp, #0x30]
00000000003b7bf8	add	x0, sp, #0x28
00000000003b7bfc	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003b7c00	cmp	x21, #0x2
00000000003b7c04	b.lo	0x3b7d60
00000000003b7c08	ldr	w8, [x19]
00000000003b7c0c	str	w8, [sp, #0x20]
00000000003b7c10	ldrh	w8, [x19, #0x4]
00000000003b7c14	strh	w8, [sp, #0x24]
00000000003b7c18	add	x0, sp, #0x20
00000000003b7c1c	bl	__Z14Color_RGBToHSLRK8RGBColor
00000000003b7c20	ldr	x27, [x20, #0xf0]
00000000003b7c24	add	x23, x20, #0xf8
00000000003b7c28	cmp	x27, x23
00000000003b7c2c	b.eq	0x3b7dbc
00000000003b7c30	mov	x21, x0
00000000003b7c34	ubfx	x24, x0, #16, #16
00000000003b7c38	ubfx	x25, x0, #32, #16
00000000003b7c3c	eor	w8, w25, #0xffff
00000000003b7c40	str	w8, [sp, #0x4]
00000000003b7c44	eor	w28, w24, #0xffff
00000000003b7c48	mov	w26, #0xffff
00000000003b7c4c	ldr	x0, [x27, #0x20]
00000000003b7c50	ldr	x8, [x0]
00000000003b7c54	ldr	x9, [x8, #0x308]
00000000003b7c58	add	x8, sp, #0x28
00000000003b7c5c	blr	x9
00000000003b7c60	ldr	w8, [sp, #0x28]
00000000003b7c64	str	w8, [sp, #0x18]
00000000003b7c68	ldrh	w8, [sp, #0x2c]
00000000003b7c6c	strh	w8, [sp, #0x1c]
00000000003b7c70	add	x0, sp, #0x18
00000000003b7c74	bl	__Z14Color_RGBToHSLRK8RGBColor
00000000003b7c78	str	w0, [sp, #0x10]
00000000003b7c7c	lsr	x8, x0, #32
00000000003b7c80	strh	w8, [sp, #0x14]
00000000003b7c84	strh	w21, [sp, #0x10]
00000000003b7c88	ubfx	x9, x0, #32, #16
00000000003b7c8c	cbz	w9, 0x3b7c98
00000000003b7c90	ubfx	x8, x0, #16, #16
00000000003b7c94	b	0x3b7ca8
00000000003b7c98	strh	w25, [sp, #0x14]
00000000003b7c9c	strh	w24, [sp, #0x12]
00000000003b7ca0	mov	x8, x24
00000000003b7ca4	mov	x9, x25
00000000003b7ca8	cmp	w9, w26
00000000003b7cac	b.ne	0x3b7cc0
00000000003b7cb0	ldr	w8, [sp, #0x4]
00000000003b7cb4	strh	w8, [sp, #0x14]
00000000003b7cb8	strh	w28, [sp, #0x12]
00000000003b7cbc	mov	x8, x28
00000000003b7cc0	mov	x9, x24
00000000003b7cc4	cbnz	x25, 0x3b7ce8
00000000003b7cc8	cmp	w8, w26
00000000003b7ccc	b.ne	0x3b7ce4
00000000003b7cd0	ldr	x0, [x27, #0x20]
00000000003b7cd4	ldr	x8, [x0]
00000000003b7cd8	ldr	x8, [x8, #0x318]
00000000003b7cdc	mov	x1, x19
00000000003b7ce0	b	0x3b7d20
00000000003b7ce4	mov	w9, #0x0
00000000003b7ce8	strh	w9, [sp, #0x12]
00000000003b7cec	add	x0, sp, #0x10
00000000003b7cf0	bl	__Z14Color_HSLToRGBRK8HSLColor
00000000003b7cf4	str	w0, [sp, #0x8]
00000000003b7cf8	lsr	x8, x0, #32
00000000003b7cfc	strh	w8, [sp, #0xc]
00000000003b7d00	ldr	x22, [x27, #0x20]
00000000003b7d04	add	x0, sp, #0x28
00000000003b7d08	add	x1, sp, #0x8
00000000003b7d0c	bl	__ZN7CDColorC1ERK8RGBColor
00000000003b7d10	ldr	x8, [x22]
00000000003b7d14	ldr	x8, [x8, #0x318]
00000000003b7d18	add	x1, sp, #0x28
00000000003b7d1c	mov	x0, x22
00000000003b7d20	blr	x8
00000000003b7d24	ldr	x9, [x27, #0x8]
00000000003b7d28	cbz	x9, 0x3b7d3c
00000000003b7d2c	mov	x8, x9
00000000003b7d30	ldr	x9, [x9]
00000000003b7d34	cbnz	x9, 0x3b7d2c
00000000003b7d38	b	0x3b7d50
00000000003b7d3c	ldr	x8, [x27, #0x10]
00000000003b7d40	ldr	x9, [x8]
00000000003b7d44	cmp	x9, x27
00000000003b7d48	mov	x27, x8
00000000003b7d4c	b.ne	0x3b7d3c
00000000003b7d50	mov	x27, x8
00000000003b7d54	cmp	x8, x23
00000000003b7d58	b.ne	0x3b7c4c
00000000003b7d5c	b	0x3b7dbc
00000000003b7d60	ldr	x22, [x20, #0xf0]
00000000003b7d64	add	x21, x20, #0xf8
00000000003b7d68	cmp	x22, x21
00000000003b7d6c	b.eq	0x3b7dbc
00000000003b7d70	ldr	x0, [x22, #0x20]
00000000003b7d74	ldr	x8, [x0]
00000000003b7d78	ldr	x8, [x8, #0x318]
00000000003b7d7c	mov	x1, x19
00000000003b7d80	blr	x8
00000000003b7d84	ldr	x9, [x22, #0x8]
00000000003b7d88	cbz	x9, 0x3b7d9c
00000000003b7d8c	mov	x8, x9
00000000003b7d90	ldr	x9, [x9]
00000000003b7d94	cbnz	x9, 0x3b7d8c
00000000003b7d98	b	0x3b7db0
00000000003b7d9c	ldr	x8, [x22, #0x10]
00000000003b7da0	ldr	x9, [x8]
00000000003b7da4	cmp	x9, x22
00000000003b7da8	mov	x22, x8
00000000003b7dac	b.ne	0x3b7d9c
00000000003b7db0	mov	x22, x8
00000000003b7db4	cmp	x8, x21
00000000003b7db8	b.ne	0x3b7d70
00000000003b7dbc	mov	x0, x20
00000000003b7dc0	mov	x1, x19
00000000003b7dc4	bl	__ZN8CDObject8SetColorERK7CDColor
00000000003b7dc8	ldp	x29, x30, [sp, #0x90]
00000000003b7dcc	ldp	x20, x19, [sp, #0x80]
00000000003b7dd0	ldp	x22, x21, [sp, #0x70]
00000000003b7dd4	ldp	x24, x23, [sp, #0x60]
00000000003b7dd8	ldp	x26, x25, [sp, #0x50]
00000000003b7ddc	ldp	x28, x27, [sp, #0x40]
00000000003b7de0	add	sp, sp, #0xa0
00000000003b7de4	ret
```

### `CDGroupLikeThing::Rotate(double)`

- **符号原名**：`__ZN16CDGroupLikeThing6RotateEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：136 行

```asm
00000000003b7274	sub	sp, sp, #0xe0
00000000003b7278	stp	d11, d10, [sp, #0x90]
00000000003b727c	stp	d9, d8, [sp, #0xa0]
00000000003b7280	stp	x22, x21, [sp, #0xb0]
00000000003b7284	stp	x20, x19, [sp, #0xc0]
00000000003b7288	stp	x29, x30, [sp, #0xd0]
00000000003b728c	add	x29, sp, #0xd0
00000000003b7290	fmov	d8, d0
00000000003b7294	mov	x19, x0
00000000003b7298	ldr	x8, [x0]
00000000003b729c	ldr	x9, [x8, #0x1d0]
00000000003b72a0	add	x8, sp, #0x60
00000000003b72a4	blr	x9
00000000003b72a8	ldp	q0, q1, [sp, #0x60]
00000000003b72ac	fadd.2d	v0, v0, v1
00000000003b72b0	fmov.2d	v1, #0.50000000
00000000003b72b4	fmul.2d	v1, v0, v1
00000000003b72b8	mov	d0, v1[1]
00000000003b72bc	movi	d9, #0000000000000000
00000000003b72c0	fadd	d10, d0, d9
00000000003b72c4	str	q1, [sp]
00000000003b72c8	fadd	d11, d1, d9
00000000003b72cc	fmov	d0, d8
00000000003b72d0	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003b72d4	fneg	d2, d0
00000000003b72d8	fmul	d3, d0, d9
00000000003b72dc	fsub	d4, d1, d3
00000000003b72e0	fmadd	d5, d1, d9, d0
00000000003b72e4	stp	d4, d5, [sp, #0x60]
00000000003b72e8	fnmsub	d4, d1, d9, d0
00000000003b72ec	fadd	d3, d1, d3
00000000003b72f0	stp	d4, d3, [sp, #0x70]
00000000003b72f4	fmul	d2, d11, d2
00000000003b72f8	fmadd	d2, d1, d10, d2
00000000003b72fc	fmul	d0, d0, d10
00000000003b7300	fmadd	d0, d1, d11, d0
00000000003b7304	stp	d2, d0, [sp, #0x80]
00000000003b7308	add	x20, sp, #0x30
00000000003b730c	add	x8, sp, #0x30
00000000003b7310	mov	x0, x19
00000000003b7314	bl	__ZNK16CDGroupLikeThing34GetSelfAndMembersIncludingBracketsEv
00000000003b7318	ldr	x21, [sp, #0x30]
00000000003b731c	add	x20, x20, #0x8
00000000003b7320	cmp	x21, x20
00000000003b7324	b.eq	0x3b7374
00000000003b7328	ldr	x0, [x21, #0x20]
00000000003b732c	ldr	x8, [x0]
00000000003b7330	ldr	x8, [x8, #0x2e0]
00000000003b7334	add	x1, sp, #0x60
00000000003b7338	blr	x8
00000000003b733c	ldr	x9, [x21, #0x8]
00000000003b7340	cbz	x9, 0x3b7354
00000000003b7344	mov	x8, x9
00000000003b7348	ldr	x9, [x9]
00000000003b734c	cbnz	x9, 0x3b7344
00000000003b7350	b	0x3b7368
00000000003b7354	ldr	x8, [x21, #0x10]
00000000003b7358	ldr	x9, [x8]
00000000003b735c	cmp	x9, x21
00000000003b7360	mov	x21, x8
00000000003b7364	b.ne	0x3b7354
00000000003b7368	mov	x21, x8
00000000003b736c	cmp	x8, x20
00000000003b7370	b.ne	0x3b7328
00000000003b7374	ldr	x1, [sp, #0x38]
00000000003b7378	add	x0, sp, #0x30
00000000003b737c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b7380	ldr	x8, [x19]
00000000003b7384	ldr	x9, [x8, #0x1d0]
00000000003b7388	add	x8, sp, #0x30
00000000003b738c	mov	x0, x19
00000000003b7390	blr	x9
00000000003b7394	ldp	q0, q1, [sp, #0x30]
00000000003b7398	fadd.2d	v0, v0, v1
00000000003b739c	fmov.2d	v1, #-0.50000000
00000000003b73a0	fmul.2d	v0, v0, v1
00000000003b73a4	ldr	q1, [sp]
00000000003b73a8	fadd.2d	v0, v1, v0
00000000003b73ac	mov	x8, #0x3ff0000000000000
00000000003b73b0	stp	x8, xzr, [sp, #0x30]
00000000003b73b4	stp	xzr, x8, [sp, #0x40]
00000000003b73b8	movi.2d	v1, #0000000000000000
00000000003b73bc	fadd.2d	v0, v0, v1
00000000003b73c0	ext.16b	v0, v0, v0, #0x8
00000000003b73c4	str	q0, [sp, #0x50]
00000000003b73c8	add	x20, sp, #0x18
00000000003b73cc	add	x8, sp, #0x18
00000000003b73d0	mov	x0, x19
00000000003b73d4	bl	__ZNK16CDGroupLikeThing34GetSelfAndMembersIncludingBracketsEv
00000000003b73d8	ldr	x21, [sp, #0x18]
00000000003b73dc	add	x20, x20, #0x8
00000000003b73e0	cmp	x21, x20
00000000003b73e4	b.eq	0x3b7434
00000000003b73e8	ldr	x0, [x21, #0x20]
00000000003b73ec	ldr	x8, [x0]
00000000003b73f0	ldr	x8, [x8, #0x2e0]
00000000003b73f4	add	x1, sp, #0x30
00000000003b73f8	blr	x8
00000000003b73fc	ldr	x9, [x21, #0x8]
00000000003b7400	cbz	x9, 0x3b7414
00000000003b7404	mov	x8, x9
00000000003b7408	ldr	x9, [x9]
00000000003b740c	cbnz	x9, 0x3b7404
00000000003b7410	b	0x3b7428
00000000003b7414	ldr	x8, [x21, #0x10]
00000000003b7418	ldr	x9, [x8]
00000000003b741c	cmp	x9, x21
00000000003b7420	mov	x21, x8
00000000003b7424	b.ne	0x3b7414
00000000003b7428	mov	x21, x8
00000000003b742c	cmp	x8, x20
00000000003b7430	b.ne	0x3b73e8
00000000003b7434	ldr	x1, [sp, #0x20]
00000000003b7438	add	x0, sp, #0x18
00000000003b743c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b7440	ldr	x8, [x19]
00000000003b7444	ldr	x8, [x8, #0x1c0]
00000000003b7448	mov	x0, x19
00000000003b744c	blr	x8
00000000003b7450	ldp	x29, x30, [sp, #0xd0]
00000000003b7454	ldp	x20, x19, [sp, #0xc0]
00000000003b7458	ldp	x22, x21, [sp, #0xb0]
00000000003b745c	ldp	d9, d8, [sp, #0xa0]
00000000003b7460	ldp	d11, d10, [sp, #0x90]
00000000003b7464	add	sp, sp, #0xe0
00000000003b7468	ret
00000000003b746c	mov	x19, x0
00000000003b7470	ldr	x1, [sp, #0x20]
00000000003b7474	add	x0, sp, #0x18
00000000003b7478	b	0x3b7488
00000000003b747c	mov	x19, x0
00000000003b7480	ldr	x1, [sp, #0x38]
00000000003b7484	add	x0, sp, #0x30
00000000003b7488	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b748c	mov	x0, x19
00000000003b7490	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::CDGroupLikeThing(Page*)`

- **符号原名**：`__ZN16CDGroupLikeThingC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
00000000003b6df4	sub	sp, sp, #0x80
00000000003b6df8	stp	x26, x25, [sp, #0x30]
00000000003b6dfc	stp	x24, x23, [sp, #0x40]
00000000003b6e00	stp	x22, x21, [sp, #0x50]
00000000003b6e04	stp	x20, x19, [sp, #0x60]
00000000003b6e08	stp	x29, x30, [sp, #0x70]
00000000003b6e0c	add	x29, sp, #0x70
00000000003b6e10	mov	x19, x0
00000000003b6e14	adrp	x8, 708 ; 0x67a000
00000000003b6e18	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003b6e1c	ldr	x8, [x8]
00000000003b6e20	str	x8, [sp, #0x28]
00000000003b6e24	bl	__ZN8CDObjectC2EP4Page
00000000003b6e28	adrp	x8, 749 ; 0x6a3000
00000000003b6e2c	add	x8, x8, #0x7e0
00000000003b6e30	str	x8, [x0]
00000000003b6e34	mov	x8, x0
00000000003b6e38	str	xzr, [x8, #0xf8]!
00000000003b6e3c	mov	x20, x0
00000000003b6e40	str	x8, [x20, #0xf0]!
00000000003b6e44	add	x8, x0, #0x110
00000000003b6e48	stp	xzr, xzr, [x0, #0x110]
00000000003b6e4c	adrp	x22, 749 ; 0x6a3000
00000000003b6e50	add	x22, x22, #0xc90
00000000003b6e54	stp	xzr, x8, [x0, #0x100]
00000000003b6e58	add	x8, x22, #0x10
00000000003b6e5c	str	x8, [x0, #0x120]
00000000003b6e60	mov	w8, #0x1
00000000003b6e64	strb	w8, [x0, #0x128]
00000000003b6e68	add	x8, x0, #0x138
00000000003b6e6c	stp	x8, xzr, [x0, #0x130]
00000000003b6e70	add	x8, x0, #0x150
00000000003b6e74	stp	xzr, xzr, [x0, #0x150]
00000000003b6e78	stp	xzr, x8, [x0, #0x140]
00000000003b6e7c	add	x21, x0, #0x178
00000000003b6e80	add	x0, x0, #0x1a0
00000000003b6e84	str	xzr, [x19, #0x1b8]
00000000003b6e88	str	xzr, [x19, #0x1d8]
00000000003b6e8c	strb	wzr, [x19, #0x198]
00000000003b6e90	movi.2d	v0, #0000000000000000
00000000003b6e94	stp	q0, q0, [x21]
00000000003b6e98	stp	xzr, xzr, [x19, #0x160]
00000000003b6e9c	strb	wzr, [x19, #0x170]
00000000003b6ea0	adrp	x8, 749 ; 0x6a3000
00000000003b6ea4	add	x8, x8, #0xd18
00000000003b6ea8	stp	x8, x19, [sp, #0x8]
00000000003b6eac	add	x23, sp, #0x8
00000000003b6eb0	str	x23, [sp, #0x20]
00000000003b6eb4	add	x1, sp, #0x8
00000000003b6eb8	bl	__ZNSt3__18functionIFN2cs12RectTemplateIdEEvEEaSERKS5_
00000000003b6ebc	strb	wzr, [x19, #0x198]
00000000003b6ec0	ldr	x0, [sp, #0x20]
00000000003b6ec4	cmp	x0, x23
00000000003b6ec8	b.eq	0x3b6ed8
00000000003b6ecc	cbz	x0, 0x3b6eec
00000000003b6ed0	mov	w8, #0x5
00000000003b6ed4	b	0x3b6ee0
00000000003b6ed8	mov	w8, #0x4
00000000003b6edc	add	x0, sp, #0x8
00000000003b6ee0	ldr	x9, [x0]
00000000003b6ee4	ldr	x8, [x9, x8, lsl #3]
00000000003b6ee8	blr	x8
00000000003b6eec	adrp	x8, 749 ; 0x6a3000
00000000003b6ef0	add	x8, x8, #0xd98
00000000003b6ef4	stp	x8, x19, [sp, #0x8]
00000000003b6ef8	add	x23, sp, #0x8
00000000003b6efc	str	x23, [sp, #0x20]
00000000003b6f00	add	x0, x19, #0x1c0
00000000003b6f04	add	x1, sp, #0x8
00000000003b6f08	bl	__ZNSt3__18functionIFvvEEaSERKS2_
00000000003b6f0c	ldr	x0, [sp, #0x20]
00000000003b6f10	cmp	x0, x23
00000000003b6f14	b.eq	0x3b6f24
00000000003b6f18	cbz	x0, 0x3b6f38
00000000003b6f1c	mov	w8, #0x5
00000000003b6f20	b	0x3b6f2c
00000000003b6f24	mov	w8, #0x4
00000000003b6f28	add	x0, sp, #0x8
00000000003b6f2c	ldr	x9, [x0]
00000000003b6f30	ldr	x8, [x9, x8, lsl #3]
00000000003b6f34	blr	x8
00000000003b6f38	ldr	x8, [sp, #0x28]
00000000003b6f3c	adrp	x9, 708 ; 0x67a000
00000000003b6f40	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003b6f44	ldr	x9, [x9]
00000000003b6f48	cmp	x9, x8
00000000003b6f4c	b.ne	0x3b6f70
00000000003b6f50	mov	x0, x19
00000000003b6f54	ldp	x29, x30, [sp, #0x70]
00000000003b6f58	ldp	x20, x19, [sp, #0x60]
00000000003b6f5c	ldp	x22, x21, [sp, #0x50]
00000000003b6f60	ldp	x24, x23, [sp, #0x40]
00000000003b6f64	ldp	x26, x25, [sp, #0x30]
00000000003b6f68	add	sp, sp, #0x80
00000000003b6f6c	ret
00000000003b6f70	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003b6f74	b	0x3b6f78
00000000003b6f78	mov	x26, x0
00000000003b6f7c	ldr	x0, [sp, #0x20]
00000000003b6f80	cmp	x0, x23
00000000003b6f84	b.ne	0x3b6f94
00000000003b6f88	mov	w8, #0x4
00000000003b6f8c	add	x0, sp, #0x8
00000000003b6f90	b	0x3b6f9c
00000000003b6f94	cbz	x0, 0x3b6fa8
00000000003b6f98	mov	w8, #0x5
00000000003b6f9c	ldr	x9, [x0]
00000000003b6fa0	ldr	x8, [x9, x8, lsl #3]
00000000003b6fa4	blr	x8
00000000003b6fa8	add	x23, x19, #0x108
00000000003b6fac	add	x24, x19, #0x130
00000000003b6fb0	add	x25, x19, #0x148
00000000003b6fb4	mov	x0, x21
00000000003b6fb8	bl	__ZN9LazyValueIN2cs12RectTemplateIdEEED1Ev
00000000003b6fbc	ldr	x1, [x19, #0x150]
00000000003b6fc0	mov	x0, x25
00000000003b6fc4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b6fc8	add	x8, x22, #0x10
00000000003b6fcc	str	x8, [x19, #0x120]
00000000003b6fd0	ldr	x1, [x19, #0x138]
00000000003b6fd4	mov	x0, x24
00000000003b6fd8	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObjectsEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000003b6fdc	ldr	x1, [x19, #0x110]
00000000003b6fe0	mov	x0, x23
00000000003b6fe4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b6fe8	ldr	x1, [x19, #0xf8]
00000000003b6fec	mov	x0, x20
00000000003b6ff0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b6ff4	mov	x0, x19
00000000003b6ff8	bl	__ZN8CDObjectD2Ev
00000000003b6ffc	mov	x0, x26
00000000003b7000	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::GetAssociatedBrackets(CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK16CDGroupLikeThing21GetAssociatedBracketsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000003b8178	sub	sp, sp, #0x80
00000000003b817c	stp	x26, x25, [sp, #0x30]
00000000003b8180	stp	x24, x23, [sp, #0x40]
00000000003b8184	stp	x22, x21, [sp, #0x50]
00000000003b8188	stp	x20, x19, [sp, #0x60]
00000000003b818c	stp	x29, x30, [sp, #0x70]
00000000003b8190	add	x29, sp, #0x70
00000000003b8194	mov	x20, x1
00000000003b8198	mov	x19, x8
00000000003b819c	str	xzr, [x8, #0x10]
00000000003b81a0	str	xzr, [x8, #0x8]!
00000000003b81a4	str	x8, [x19]
00000000003b81a8	ldr	x8, [x0, #0x70]
00000000003b81ac	add	x0, x8, #0x518
00000000003b81b0	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000003b81b4	add	x21, sp, #0x18
00000000003b81b8	add	x8, sp, #0x18
00000000003b81bc	mov	x1, x20
00000000003b81c0	bl	__ZNK15BracketAnalyzer30GetEnclosingBracketsAndChargesERK11CDObjectSetI8CDObjectE
00000000003b81c4	ldr	x26, [sp, #0x18]
00000000003b81c8	add	x25, x21, #0x8
00000000003b81cc	cmp	x26, x25
00000000003b81d0	b.eq	0x3b82d8
00000000003b81d4	adrp	x20, 731 ; 0x693000
00000000003b81d8	add	x20, x20, #0x818
00000000003b81dc	adrp	x21, 723 ; 0x68b000
00000000003b81e0	add	x21, x21, #0x170
00000000003b81e4	adrp	x22, 613 ; 0x61d000
00000000003b81e8	add	x22, x22, #0xac ; literal pool for: "bracketusage"
00000000003b81ec	ldr	x0, [x26, #0x20]
00000000003b81f0	cbz	x0, 0x3b82a0
00000000003b81f4	mov	x1, x20
00000000003b81f8	mov	x2, x21
00000000003b81fc	mov	x3, #0x0
00000000003b8200	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003b8204	cbz	x0, 0x3b82a0
00000000003b8208	mov	x23, x0
00000000003b820c	ldr	w8, [x0, #0x148]
00000000003b8210	cmp	w8, #0x10
00000000003b8214	b.ne	0x3b82a0
00000000003b8218	mov	x0, sp
00000000003b821c	mov	x1, x22
00000000003b8220	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b8224	mov	x1, sp
00000000003b8228	mov	x0, x23
00000000003b822c	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003b8230	mov	x24, x0
00000000003b8234	ldrsb	w8, [sp, #0x17]
00000000003b8238	tbnz	w8, #0x1f, 0x3b8244
00000000003b823c	cbnz	x24, 0x3b8250
00000000003b8240	b	0x3b82a0
00000000003b8244	ldr	x0, [sp]
00000000003b8248	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b824c	cbz	x24, 0x3b82a0
00000000003b8250	ldr	x8, [x24, #0xf0]!
00000000003b8254	ldrsb	w9, [x24, #0x17]
00000000003b8258	cmp	w9, #0x0
00000000003b825c	csel	x0, x8, x24, lt
00000000003b8260	bl	0x5741a4 ; symbol stub for: __ZN2cs10csStrToIntEPKc
00000000003b8264	cmp	w0, #0x1
00000000003b8268	b.lt	0x3b82a0
00000000003b826c	str	x23, [sp]
00000000003b8270	mov	x1, sp
00000000003b8274	mov	x2, sp
00000000003b8278	mov	x0, x19
00000000003b827c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003b8280	mov	x0, x23
00000000003b8284	bl	__ZNK9CDBracket16GetPairedBracketEv
00000000003b8288	cbz	x0, 0x3b82a0
00000000003b828c	str	x0, [sp]
00000000003b8290	mov	x1, sp
00000000003b8294	mov	x2, sp
00000000003b8298	mov	x0, x19
00000000003b829c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003b82a0	ldr	x9, [x26, #0x8]
00000000003b82a4	cbz	x9, 0x3b82b8
00000000003b82a8	mov	x8, x9
00000000003b82ac	ldr	x9, [x9]
00000000003b82b0	cbnz	x9, 0x3b82a8
00000000003b82b4	b	0x3b82cc
00000000003b82b8	ldr	x8, [x26, #0x10]
00000000003b82bc	ldr	x9, [x8]
00000000003b82c0	cmp	x9, x26
00000000003b82c4	mov	x26, x8
00000000003b82c8	b.ne	0x3b82b8
00000000003b82cc	mov	x26, x8
00000000003b82d0	cmp	x8, x25
00000000003b82d4	b.ne	0x3b81ec
00000000003b82d8	ldr	x1, [sp, #0x20]
00000000003b82dc	add	x0, sp, #0x18
00000000003b82e0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b82e4	ldp	x29, x30, [sp, #0x70]
00000000003b82e8	ldp	x20, x19, [sp, #0x60]
00000000003b82ec	ldp	x22, x21, [sp, #0x50]
00000000003b82f0	ldp	x24, x23, [sp, #0x40]
00000000003b82f4	ldp	x26, x25, [sp, #0x30]
00000000003b82f8	add	sp, sp, #0x80
00000000003b82fc	ret
00000000003b8300	mov	x20, x0
00000000003b8304	b	0x3b8338
00000000003b8308	b	0x3b8328
00000000003b830c	b	0x3b8328
00000000003b8310	mov	x20, x0
00000000003b8314	ldrsb	w8, [sp, #0x17]
00000000003b8318	tbz	w8, #0x1f, 0x3b832c
00000000003b831c	ldr	x0, [sp]
00000000003b8320	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b8324	b	0x3b832c
00000000003b8328	mov	x20, x0
00000000003b832c	ldr	x1, [sp, #0x20]
00000000003b8330	add	x0, sp, #0x18
00000000003b8334	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8338	ldr	x1, [x19, #0x8]
00000000003b833c	mov	x0, x19
00000000003b8340	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8344	mov	x0, x20
00000000003b8348	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::GetAssociatedChemicalPropertyObjects(CDXChemicalPropertyType) const`

- **符号原名**：`__ZNK16CDGroupLikeThing36GetAssociatedChemicalPropertyObjectsE23CDXChemicalPropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
00000000003b87fc	stp	x28, x27, [sp, #-0x40]!
00000000003b8800	stp	x22, x21, [sp, #0x10]
00000000003b8804	stp	x20, x19, [sp, #0x20]
00000000003b8808	stp	x29, x30, [sp, #0x30]
00000000003b880c	add	x29, sp, #0x30
00000000003b8810	sub	sp, sp, #0x280
00000000003b8814	mov	x20, x1
00000000003b8818	mov	x21, x0
00000000003b881c	mov	x19, x8
00000000003b8820	sub	x8, x29, #0x50
00000000003b8824	add	x8, x8, #0x8
00000000003b8828	stp	xzr, xzr, [x29, #-0x48]
00000000003b882c	stur	x8, [x29, #-0x50]
00000000003b8830	ldr	x8, [x0]
00000000003b8834	ldr	x8, [x8, #0x350]
00000000003b8838	sub	x1, x29, #0x50
00000000003b883c	mov	w2, #0x0
00000000003b8840	blr	x8
00000000003b8844	ldr	x1, [x21, #0x70]
00000000003b8848	add	x0, sp, #0x8
00000000003b884c	sub	x2, x29, #0x50
00000000003b8850	mov	w3, #0x0
00000000003b8854	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003b8858	add	x0, sp, #0x8
00000000003b885c	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
00000000003b8860	ldr	x21, [sp, #0xf0]
00000000003b8864	str	xzr, [x19, #0x10]
00000000003b8868	mov	x8, x19
00000000003b886c	str	xzr, [x8, #0x8]!
00000000003b8870	str	x8, [x19]
00000000003b8874	ldr	x22, [x21], #0x8
00000000003b8878	cmp	x22, x21
00000000003b887c	b.eq	0x3b8934
00000000003b8880	ldr	x0, [x22, #0x20]
00000000003b8884	ldr	x8, [x0, #0xe0]
00000000003b8888	cbz	x8, 0x3b88fc
00000000003b888c	cmp	w20, #0x17
00000000003b8890	b.ne	0x3b88a4
00000000003b8894	bl	__ZNK18CDChemicalProperty14IsAttachedDataEv
00000000003b8898	mov	x8, x0
00000000003b889c	ldr	x0, [x22, #0x20]
00000000003b88a0	tbnz	w8, #0x0, 0x3b88e4
00000000003b88a4	mov	x8, x0
00000000003b88a8	ldr	x10, [x8, #0xb0]!
00000000003b88ac	cbz	x10, 0x3b88fc
00000000003b88b0	mov	x9, x8
00000000003b88b4	ldr	w11, [x10, #0x1c]
00000000003b88b8	add	x12, x10, #0x8
00000000003b88bc	cmp	w11, w20
00000000003b88c0	csel	x11, x12, x10, lt
00000000003b88c4	csel	x9, x9, x10, lt
00000000003b88c8	ldr	x10, [x11]
00000000003b88cc	cbnz	x10, 0x3b88b4
00000000003b88d0	cmp	x9, x8
00000000003b88d4	b.eq	0x3b88fc
00000000003b88d8	ldr	w8, [x9, #0x1c]
00000000003b88dc	cmp	w8, w20
00000000003b88e0	b.gt	0x3b88fc
00000000003b88e4	ldr	x8, [x0, #0xe0]
00000000003b88e8	stur	x8, [x29, #-0x38]
00000000003b88ec	sub	x1, x29, #0x38
00000000003b88f0	sub	x2, x29, #0x38
00000000003b88f4	mov	x0, x19
00000000003b88f8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003b88fc	ldr	x9, [x22, #0x8]
00000000003b8900	cbz	x9, 0x3b8914
00000000003b8904	mov	x8, x9
00000000003b8908	ldr	x9, [x9]
00000000003b890c	cbnz	x9, 0x3b8904
00000000003b8910	b	0x3b8928
00000000003b8914	ldr	x8, [x22, #0x10]
00000000003b8918	ldr	x9, [x8]
00000000003b891c	cmp	x9, x22
00000000003b8920	mov	x22, x8
00000000003b8924	b.ne	0x3b8914
00000000003b8928	mov	x22, x8
00000000003b892c	cmp	x8, x21
00000000003b8930	b.ne	0x3b8880
00000000003b8934	adrp	x8, 711 ; 0x67f000
00000000003b8938	add	x8, x8, #0x120
00000000003b893c	add	x8, x8, #0x10
00000000003b8940	str	x8, [sp, #0x8]
00000000003b8944	add	x8, sp, #0x8
00000000003b8948	add	x0, x8, #0x238
00000000003b894c	ldr	x1, [sp, #0x248]
00000000003b8950	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8954	add	x0, sp, #0x8
00000000003b8958	bl	__ZN11CdSelectionD2Ev
00000000003b895c	ldur	x1, [x29, #-0x48]
00000000003b8960	sub	x0, x29, #0x50
00000000003b8964	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8968	add	sp, sp, #0x280
00000000003b896c	ldp	x29, x30, [sp, #0x30]
00000000003b8970	ldp	x20, x19, [sp, #0x20]
00000000003b8974	ldp	x22, x21, [sp, #0x10]
00000000003b8978	ldp	x28, x27, [sp], #0x40
00000000003b897c	ret
00000000003b8980	mov	x20, x0
00000000003b8984	b	0x3b89a4
00000000003b8988	b	0x3b898c
00000000003b898c	mov	x20, x0
00000000003b8990	b	0x3b89ac
00000000003b8994	mov	x20, x0
00000000003b8998	ldr	x1, [x19, #0x8]
00000000003b899c	mov	x0, x19
00000000003b89a0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b89a4	add	x0, sp, #0x8
00000000003b89a8	bl	__ZN14CdSetSelectionD1Ev
00000000003b89ac	ldur	x1, [x29, #-0x48]
00000000003b89b0	sub	x0, x29, #0x50
00000000003b89b4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b89b8	mov	x0, x20
00000000003b89bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::MemberLassoDidChange(CDObject*)`

- **符号原名**：`__ZN16CDGroupLikeThing20MemberLassoDidChangeEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
00000000003b7eb4	sub	sp, sp, #0x50
00000000003b7eb8	stp	x22, x21, [sp, #0x20]
00000000003b7ebc	stp	x20, x19, [sp, #0x30]
00000000003b7ec0	stp	x29, x30, [sp, #0x40]
00000000003b7ec4	add	x29, sp, #0x40
00000000003b7ec8	str	x1, [sp, #0x8]
00000000003b7ecc	cbz	x1, 0x3b8030
00000000003b7ed0	mov	x19, x1
00000000003b7ed4	mov	x20, x0
00000000003b7ed8	add	x0, x0, #0xf0
00000000003b7edc	add	x1, sp, #0x8
00000000003b7ee0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000003b7ee4	add	x8, x20, #0xf8
00000000003b7ee8	cmp	x8, x0
00000000003b7eec	b.eq	0x3b8030
00000000003b7ef0	ldr	x8, [x19, #0x18]
00000000003b7ef4	cbnz	x8, 0x3b7f00
00000000003b7ef8	ldrb	w8, [x19, #0x20]
00000000003b7efc	cbz	w8, 0x3b7f2c
00000000003b7f00	add	x0, x20, #0x148
00000000003b7f04	str	x19, [sp, #0x8]
00000000003b7f08	add	x1, sp, #0x8
00000000003b7f0c	add	x2, sp, #0x8
00000000003b7f10	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003b7f14	ldr	x8, [x20, #0x18]
00000000003b7f18	cbnz	x8, 0x3b8030
00000000003b7f1c	ldrb	w8, [x20, #0x20]
00000000003b7f20	cbnz	w8, 0x3b8030
00000000003b7f24	mov	w19, #0x1
00000000003b7f28	b	0x3b7f4c
00000000003b7f2c	add	x0, x20, #0x148
00000000003b7f30	mov	x1, x19
00000000003b7f34	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000003b7f38	ldr	x8, [x20, #0x18]
00000000003b7f3c	cbnz	x8, 0x3b7f48
00000000003b7f40	ldrb	w8, [x20, #0x20]
00000000003b7f44	cbz	w8, 0x3b8030
00000000003b7f48	mov	w19, #0x0
00000000003b7f4c	ldrb	w8, [x20, #0x170]
00000000003b7f50	cmp	w8, #0x0
00000000003b7f54	csel	x21, xzr, x20, eq
00000000003b7f58	ldr	x8, [x20, #0x30]
00000000003b7f5c	cbz	x8, 0x3b7f74
00000000003b7f60	ldrb	w9, [x8, #0x170]
00000000003b7f64	cmp	w9, #0x0
00000000003b7f68	csel	x21, x21, x8, eq
00000000003b7f6c	ldr	x8, [x8, #0x30]
00000000003b7f70	cbnz	x8, 0x3b7f60
00000000003b7f74	cbz	x21, 0x3b8010
00000000003b7f78	ldr	x8, [x20]
00000000003b7f7c	ldr	x8, [x8, #0x10]
00000000003b7f80	mov	x0, x20
00000000003b7f84	mov	x1, x19
00000000003b7f88	blr	x8
00000000003b7f8c	add	x8, sp, #0x8
00000000003b7f90	stp	xzr, xzr, [sp, #0x10]
00000000003b7f94	add	x20, x8, #0x8
00000000003b7f98	str	x20, [sp, #0x8]
00000000003b7f9c	add	x1, sp, #0x8
00000000003b7fa0	mov	x0, x21
00000000003b7fa4	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
00000000003b7fa8	ldr	x21, [sp, #0x8]
00000000003b7fac	cmp	x21, x20
00000000003b7fb0	b.eq	0x3b8000
00000000003b7fb4	ldr	x0, [x21, #0x20]
00000000003b7fb8	ldr	x8, [x0]
00000000003b7fbc	ldr	x8, [x8, #0x10]
00000000003b7fc0	mov	x1, x19
00000000003b7fc4	blr	x8
00000000003b7fc8	ldr	x9, [x21, #0x8]
00000000003b7fcc	cbz	x9, 0x3b7fe0
00000000003b7fd0	mov	x8, x9
00000000003b7fd4	ldr	x9, [x9]
00000000003b7fd8	cbnz	x9, 0x3b7fd0
00000000003b7fdc	b	0x3b7ff4
00000000003b7fe0	ldr	x8, [x21, #0x10]
00000000003b7fe4	ldr	x9, [x8]
00000000003b7fe8	cmp	x9, x21
00000000003b7fec	mov	x21, x8
00000000003b7ff0	b.ne	0x3b7fe0
00000000003b7ff4	mov	x21, x8
00000000003b7ff8	cmp	x8, x20
00000000003b7ffc	b.ne	0x3b7fb4
00000000003b8000	ldr	x1, [sp, #0x10]
00000000003b8004	add	x0, sp, #0x8
00000000003b8008	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b800c	b	0x3b8030
00000000003b8010	ldr	x8, [x20, #0x158]
00000000003b8014	ldr	x9, [x20, #0x100]
00000000003b8018	cmp	x8, x9
00000000003b801c	cset	w1, eq
00000000003b8020	ldr	x8, [x20]
00000000003b8024	ldr	x8, [x8, #0x10]
00000000003b8028	mov	x0, x20
00000000003b802c	blr	x8
00000000003b8030	ldp	x29, x30, [sp, #0x40]
00000000003b8034	ldp	x20, x19, [sp, #0x30]
00000000003b8038	ldp	x22, x21, [sp, #0x20]
00000000003b803c	add	sp, sp, #0x50
00000000003b8040	ret
00000000003b8044	b	0x3b8048
00000000003b8048	mov	x19, x0
00000000003b804c	ldr	x1, [sp, #0x10]
00000000003b8050	add	x0, sp, #0x8
00000000003b8054	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8058	mov	x0, x19
00000000003b805c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::~CDGroupLikeThing()`

- **符号原名**：`__ZN16CDGroupLikeThingD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
00000000003b703c	sub	sp, sp, #0x50
00000000003b7040	stp	x22, x21, [sp, #0x20]
00000000003b7044	stp	x20, x19, [sp, #0x30]
00000000003b7048	stp	x29, x30, [sp, #0x40]
00000000003b704c	add	x29, sp, #0x40
00000000003b7050	mov	x19, x0
00000000003b7054	adrp	x8, 748 ; 0x6a3000
00000000003b7058	add	x8, x8, #0x7e0
00000000003b705c	str	x8, [x0]
00000000003b7060	ldr	x0, [x0, #0x168]
00000000003b7064	cbz	x0, 0x3b7074
00000000003b7068	ldr	x8, [x0]
00000000003b706c	ldr	x8, [x8, #0x8]
00000000003b7070	blr	x8
00000000003b7074	str	xzr, [x19, #0x168]
00000000003b7078	add	x0, x19, #0x160
00000000003b707c	bl	__Z13DeleteAndNullI20DerivedAtomBondTableEvRPT_
00000000003b7080	ldrb	w8, [x19, #0x38]
00000000003b7084	cbnz	w8, 0x3b710c
00000000003b7088	mov	x0, x19
00000000003b708c	mov	w1, #0x1
00000000003b7090	bl	__ZN8CDObject10SetDeletedEb
00000000003b7094	add	x1, x19, #0xf0
00000000003b7098	add	x20, sp, #0x8
00000000003b709c	add	x0, sp, #0x8
00000000003b70a0	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003b70a4	ldr	x21, [sp, #0x8]
00000000003b70a8	add	x20, x20, #0x8
00000000003b70ac	cmp	x21, x20
00000000003b70b0	b.eq	0x3b7100
00000000003b70b4	ldr	x0, [x21, #0x20]
00000000003b70b8	ldr	x8, [x0]
00000000003b70bc	ldr	x8, [x8, #0x1a0]
00000000003b70c0	mov	x1, #0x0
00000000003b70c4	blr	x8
00000000003b70c8	ldr	x9, [x21, #0x8]
00000000003b70cc	cbz	x9, 0x3b70e0
00000000003b70d0	mov	x8, x9
00000000003b70d4	ldr	x9, [x9]
00000000003b70d8	cbnz	x9, 0x3b70d0
00000000003b70dc	b	0x3b70f4
00000000003b70e0	ldr	x8, [x21, #0x10]
00000000003b70e4	ldr	x9, [x8]
00000000003b70e8	cmp	x9, x21
00000000003b70ec	mov	x21, x8
00000000003b70f0	b.ne	0x3b70e0
00000000003b70f4	mov	x21, x8
00000000003b70f8	cmp	x8, x20
00000000003b70fc	b.ne	0x3b70b4
00000000003b7100	ldr	x1, [sp, #0x10]
00000000003b7104	add	x0, sp, #0x8
00000000003b7108	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b710c	add	x9, x19, #0x1c0
00000000003b7110	ldr	x0, [x19, #0x1d8]
00000000003b7114	cmp	x0, x9
00000000003b7118	b.eq	0x3b7128
00000000003b711c	cbz	x0, 0x3b713c
00000000003b7120	mov	w8, #0x5
00000000003b7124	b	0x3b7130
00000000003b7128	mov	w8, #0x4
00000000003b712c	mov	x0, x9
00000000003b7130	ldr	x9, [x0]
00000000003b7134	ldr	x8, [x9, x8, lsl #3]
00000000003b7138	blr	x8
00000000003b713c	add	x9, x19, #0x1a0
00000000003b7140	ldr	x0, [x19, #0x1b8]
00000000003b7144	cmp	x0, x9
00000000003b7148	b.eq	0x3b7158
00000000003b714c	cbz	x0, 0x3b716c
00000000003b7150	mov	w8, #0x5
00000000003b7154	b	0x3b7160
00000000003b7158	mov	w8, #0x4
00000000003b715c	mov	x0, x9
00000000003b7160	ldr	x9, [x0]
00000000003b7164	ldr	x8, [x9, x8, lsl #3]
00000000003b7168	blr	x8
00000000003b716c	add	x0, x19, #0x148
00000000003b7170	ldr	x1, [x19, #0x150]
00000000003b7174	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b7178	adrp	x8, 748 ; 0x6a3000
00000000003b717c	add	x8, x8, #0xc90
00000000003b7180	add	x8, x8, #0x10
00000000003b7184	str	x8, [x19, #0x120]
00000000003b7188	add	x0, x19, #0x130
00000000003b718c	ldr	x1, [x19, #0x138]
00000000003b7190	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObjectsEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000003b7194	add	x0, x19, #0x108
00000000003b7198	ldr	x1, [x19, #0x110]
00000000003b719c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b71a0	add	x0, x19, #0xf0
00000000003b71a4	ldr	x1, [x19, #0xf8]
00000000003b71a8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b71ac	mov	x0, x19
00000000003b71b0	bl	__ZN8CDObjectD2Ev
00000000003b71b4	ldp	x29, x30, [sp, #0x40]
00000000003b71b8	ldp	x20, x19, [sp, #0x30]
00000000003b71bc	ldp	x22, x21, [sp, #0x20]
00000000003b71c0	add	sp, sp, #0x50
00000000003b71c4	ret
00000000003b71c8	bl	___clang_call_terminate
00000000003b71cc	bl	___clang_call_terminate
```

### `CDGroupLikeThing::GetExpandedResidueChemicalPropertyObjects() const`

- **符号原名**：`__ZNK16CDGroupLikeThing41GetExpandedResidueChemicalPropertyObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000003b89c0	stp	x22, x21, [sp, #-0x30]!
00000000003b89c4	stp	x20, x19, [sp, #0x10]
00000000003b89c8	stp	x29, x30, [sp, #0x20]
00000000003b89cc	add	x29, sp, #0x20
00000000003b89d0	sub	sp, sp, #0x280
00000000003b89d4	mov	x20, x0
00000000003b89d8	mov	x19, x8
00000000003b89dc	sub	x8, x29, #0x40
00000000003b89e0	add	x8, x8, #0x8
00000000003b89e4	stp	xzr, xzr, [x29, #-0x38]
00000000003b89e8	stur	x8, [x29, #-0x40]
00000000003b89ec	ldr	x8, [x0]
00000000003b89f0	ldr	x8, [x8, #0x350]
00000000003b89f4	sub	x1, x29, #0x40
00000000003b89f8	mov	w2, #0x0
00000000003b89fc	blr	x8
00000000003b8a00	ldr	x1, [x20, #0x70]
00000000003b8a04	add	x0, sp, #0x8
00000000003b8a08	sub	x2, x29, #0x40
00000000003b8a0c	mov	w3, #0x0
00000000003b8a10	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003b8a14	add	x0, sp, #0x8
00000000003b8a18	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
00000000003b8a1c	ldr	x20, [sp, #0xf0]
00000000003b8a20	str	xzr, [x19, #0x10]
00000000003b8a24	mov	x8, x19
00000000003b8a28	str	xzr, [x8, #0x8]!
00000000003b8a2c	str	x8, [x19]
00000000003b8a30	ldr	x21, [x20], #0x8
00000000003b8a34	cmp	x21, x20
00000000003b8a38	b.eq	0x3b8aa4
00000000003b8a3c	ldr	x0, [x21, #0x20]
00000000003b8a40	ldr	x8, [x0, #0xe0]
00000000003b8a44	cbz	x8, 0x3b8a6c
00000000003b8a48	bl	__ZNK18CDChemicalProperty17IsExpandedResidueEv
00000000003b8a4c	cbz	w0, 0x3b8a6c
00000000003b8a50	ldr	x8, [x21, #0x20]
00000000003b8a54	ldr	x8, [x8, #0xe0]
00000000003b8a58	stur	x8, [x29, #-0x28]
00000000003b8a5c	sub	x1, x29, #0x28
00000000003b8a60	sub	x2, x29, #0x28
00000000003b8a64	mov	x0, x19
00000000003b8a68	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003b8a6c	ldr	x9, [x21, #0x8]
00000000003b8a70	cbz	x9, 0x3b8a84
00000000003b8a74	mov	x8, x9
00000000003b8a78	ldr	x9, [x9]
00000000003b8a7c	cbnz	x9, 0x3b8a74
00000000003b8a80	b	0x3b8a98
00000000003b8a84	ldr	x8, [x21, #0x10]
00000000003b8a88	ldr	x9, [x8]
00000000003b8a8c	cmp	x9, x21
00000000003b8a90	mov	x21, x8
00000000003b8a94	b.ne	0x3b8a84
00000000003b8a98	mov	x21, x8
00000000003b8a9c	cmp	x8, x20
00000000003b8aa0	b.ne	0x3b8a3c
00000000003b8aa4	adrp	x8, 711 ; 0x67f000
00000000003b8aa8	add	x8, x8, #0x120
00000000003b8aac	add	x8, x8, #0x10
00000000003b8ab0	str	x8, [sp, #0x8]
00000000003b8ab4	add	x8, sp, #0x8
00000000003b8ab8	add	x0, x8, #0x238
00000000003b8abc	ldr	x1, [sp, #0x248]
00000000003b8ac0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8ac4	add	x0, sp, #0x8
00000000003b8ac8	bl	__ZN11CdSelectionD2Ev
00000000003b8acc	ldur	x1, [x29, #-0x38]
00000000003b8ad0	sub	x0, x29, #0x40
00000000003b8ad4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8ad8	add	sp, sp, #0x280
00000000003b8adc	ldp	x29, x30, [sp, #0x20]
00000000003b8ae0	ldp	x20, x19, [sp, #0x10]
00000000003b8ae4	ldp	x22, x21, [sp], #0x30
00000000003b8ae8	ret
00000000003b8aec	mov	x20, x0
00000000003b8af0	b	0x3b8b10
00000000003b8af4	b	0x3b8af8
00000000003b8af8	mov	x20, x0
00000000003b8afc	b	0x3b8b18
00000000003b8b00	mov	x20, x0
00000000003b8b04	ldr	x1, [x19, #0x8]
00000000003b8b08	mov	x0, x19
00000000003b8b0c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8b10	add	x0, sp, #0x8
00000000003b8b14	bl	__ZN14CdSetSelectionD1Ev
00000000003b8b18	ldur	x1, [x29, #-0x38]
00000000003b8b1c	sub	x0, x29, #0x40
00000000003b8b20	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8b24	mov	x0, x20
00000000003b8b28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::RemoveObject(CDObject*)`

- **符号原名**：`__ZN16CDGroupLikeThing12RemoveObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
00000000003b798c	sub	sp, sp, #0x40
00000000003b7990	stp	x22, x21, [sp, #0x10]
00000000003b7994	stp	x20, x19, [sp, #0x20]
00000000003b7998	stp	x29, x30, [sp, #0x30]
00000000003b799c	add	x29, sp, #0x30
00000000003b79a0	ldr	x8, [x0, #0x100]
00000000003b79a4	cbz	x8, 0x3b7ac4
00000000003b79a8	mov	x20, x1
00000000003b79ac	mov	x19, x0
00000000003b79b0	add	x0, x0, #0xf0
00000000003b79b4	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000003b79b8	cbz	x20, 0x3b7a1c
00000000003b79bc	adrp	x1, 732 ; 0x693000
00000000003b79c0	add	x1, x1, #0x818
00000000003b79c4	adrp	x2, 737 ; 0x698000
00000000003b79c8	add	x2, x2, #0x948
00000000003b79cc	mov	x0, x20
00000000003b79d0	mov	x3, #0x0
00000000003b79d4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003b79d8	cbz	x0, 0x3b7a1c
00000000003b79dc	mov	x21, x0
00000000003b79e0	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000003b79e4	cbz	w0, 0x3b7a1c
00000000003b79e8	ldr	x8, [x21, #0xf8]
00000000003b79ec	str	x8, [sp, #0x8]
00000000003b79f0	cbz	x8, 0x3b7a1c
00000000003b79f4	add	x22, x19, #0x108
00000000003b79f8	add	x1, sp, #0x8
00000000003b79fc	mov	x0, x22
00000000003b7a00	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000003b7a04	add	x8, x19, #0x110
00000000003b7a08	cmp	x8, x0
00000000003b7a0c	b.eq	0x3b7a1c
00000000003b7a10	ldr	x1, [x21, #0xf8]
00000000003b7a14	mov	x0, x22
00000000003b7a18	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000003b7a1c	ldr	x8, [x20, #0x18]
00000000003b7a20	cbnz	x8, 0x3b7a2c
00000000003b7a24	ldrb	w8, [x20, #0x20]
00000000003b7a28	cbz	w8, 0x3b7a68
00000000003b7a2c	add	x0, x19, #0x148
00000000003b7a30	mov	x1, x20
00000000003b7a34	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000003b7a38	ldr	x8, [x19, #0x18]
00000000003b7a3c	cbnz	x8, 0x3b7a48
00000000003b7a40	ldrb	w8, [x19, #0x20]
00000000003b7a44	cbz	w8, 0x3b7a78
00000000003b7a48	ldr	x8, [x19, #0x158]
00000000003b7a4c	cbnz	x8, 0x3b7a78
00000000003b7a50	mov	w1, #0x0
00000000003b7a54	ldr	x8, [x19]
00000000003b7a58	ldr	x8, [x8, #0x10]
00000000003b7a5c	mov	x0, x19
00000000003b7a60	blr	x8
00000000003b7a64	b	0x3b7a78
00000000003b7a68	ldr	x8, [x19, #0x18]
00000000003b7a6c	cbnz	x8, 0x3b7a78
00000000003b7a70	ldrb	w8, [x19, #0x20]
00000000003b7a74	cbz	w8, 0x3b7ad8
00000000003b7a78	ldr	x8, [x19]
00000000003b7a7c	ldr	x8, [x8, #0x348]
00000000003b7a80	mov	x0, x19
00000000003b7a84	blr	x8
00000000003b7a88	ldr	x8, [x19]
00000000003b7a8c	ldr	x8, [x8, #0xb0]
00000000003b7a90	mov	x0, x19
00000000003b7a94	blr	x8
00000000003b7a98	ldr	x8, [x19]
00000000003b7a9c	ldr	x8, [x8, #0x490]
00000000003b7aa0	mov	x0, x19
00000000003b7aa4	mov	w1, #0x1
00000000003b7aa8	blr	x8
00000000003b7aac	ldr	x8, [x19, #0x100]
00000000003b7ab0	cbnz	x8, 0x3b7ac4
00000000003b7ab4	ldr	x8, [x19]
00000000003b7ab8	ldr	x8, [x8, #0x270]
00000000003b7abc	mov	x0, x19
00000000003b7ac0	blr	x8
00000000003b7ac4	ldp	x29, x30, [sp, #0x30]
00000000003b7ac8	ldp	x20, x19, [sp, #0x20]
00000000003b7acc	ldp	x22, x21, [sp, #0x10]
00000000003b7ad0	add	sp, sp, #0x40
00000000003b7ad4	ret
00000000003b7ad8	ldr	x8, [x19, #0x100]
00000000003b7adc	cbz	x8, 0x3b7a78
00000000003b7ae0	ldr	x9, [x19, #0x158]
00000000003b7ae4	cmp	x8, x9
00000000003b7ae8	b.ne	0x3b7a78
00000000003b7aec	mov	w1, #0x1
00000000003b7af0	b	0x3b7a54
```

### `CDGroupLikeThing::InsertObject(CDObject*)`

- **符号原名**：`__ZN16CDGroupLikeThing12InsertObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000003b7834	sub	sp, sp, #0x40
00000000003b7838	stp	x22, x21, [sp, #0x10]
00000000003b783c	stp	x20, x19, [sp, #0x20]
00000000003b7840	stp	x29, x30, [sp, #0x30]
00000000003b7844	add	x29, sp, #0x30
00000000003b7848	mov	x20, x1
00000000003b784c	mov	x19, x0
00000000003b7850	add	x21, x0, #0xf0
00000000003b7854	str	x1, [sp, #0x8]
00000000003b7858	add	x1, sp, #0x8
00000000003b785c	add	x2, sp, #0x8
00000000003b7860	mov	x0, x21
00000000003b7864	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003b7868	cbz	x20, 0x3b78d4
00000000003b786c	adrp	x1, 732 ; 0x693000
00000000003b7870	add	x1, x1, #0x818
00000000003b7874	adrp	x2, 737 ; 0x698000
00000000003b7878	add	x2, x2, #0x948
00000000003b787c	mov	x0, x20
00000000003b7880	mov	x3, #0x0
00000000003b7884	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003b7888	cbz	x0, 0x3b78d4
00000000003b788c	mov	x22, x0
00000000003b7890	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000003b7894	cbz	w0, 0x3b78d4
00000000003b7898	ldr	x8, [x22, #0xf8]
00000000003b789c	str	x8, [sp, #0x8]
00000000003b78a0	cbz	x8, 0x3b78c0
00000000003b78a4	add	x1, sp, #0x8
00000000003b78a8	mov	x0, x21
00000000003b78ac	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000003b78b0	add	x8, x19, #0xf8
00000000003b78b4	cmp	x8, x0
00000000003b78b8	b.ne	0x3b78d4
00000000003b78bc	ldr	x8, [x22, #0xf8]
00000000003b78c0	add	x0, x19, #0x108
00000000003b78c4	str	x8, [sp, #0x8]
00000000003b78c8	add	x1, sp, #0x8
00000000003b78cc	add	x2, sp, #0x8
00000000003b78d0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003b78d4	ldr	x8, [x20, #0x18]
00000000003b78d8	cbnz	x8, 0x3b78e4
00000000003b78dc	ldrb	w8, [x20, #0x20]
00000000003b78e0	cbz	w8, 0x3b7920
00000000003b78e4	add	x0, x19, #0x148
00000000003b78e8	str	x20, [sp, #0x8]
00000000003b78ec	add	x1, sp, #0x8
00000000003b78f0	add	x2, sp, #0x8
00000000003b78f4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003b78f8	ldr	x8, [x19, #0x18]
00000000003b78fc	cbnz	x8, 0x3b7944
00000000003b7900	ldrb	w8, [x19, #0x20]
00000000003b7904	cbnz	w8, 0x3b7944
00000000003b7908	ldr	x8, [x19, #0x100]
00000000003b790c	ldr	x9, [x19, #0x158]
00000000003b7910	cmp	x8, x9
00000000003b7914	b.ne	0x3b7944
00000000003b7918	mov	w1, #0x1
00000000003b791c	b	0x3b7934
00000000003b7920	ldr	x8, [x19, #0x18]
00000000003b7924	cbnz	x8, 0x3b7930
00000000003b7928	ldrb	w8, [x19, #0x20]
00000000003b792c	cbz	w8, 0x3b7944
00000000003b7930	mov	w1, #0x0
00000000003b7934	ldr	x8, [x19]
00000000003b7938	ldr	x8, [x8, #0x10]
00000000003b793c	mov	x0, x19
00000000003b7940	blr	x8
00000000003b7944	ldr	x8, [x19]
00000000003b7948	ldr	x8, [x8, #0x348]
00000000003b794c	mov	x0, x19
00000000003b7950	blr	x8
00000000003b7954	ldr	x8, [x19]
00000000003b7958	ldr	x8, [x8, #0xb0]
00000000003b795c	mov	x0, x19
00000000003b7960	blr	x8
00000000003b7964	ldr	x8, [x19]
00000000003b7968	ldr	x8, [x8, #0x490]
00000000003b796c	mov	x0, x19
00000000003b7970	mov	w1, #0x0
00000000003b7974	blr	x8
00000000003b7978	ldp	x29, x30, [sp, #0x30]
00000000003b797c	ldp	x20, x19, [sp, #0x20]
00000000003b7980	ldp	x22, x21, [sp, #0x10]
00000000003b7984	add	sp, sp, #0x40
00000000003b7988	ret
```

### `CDGroupLikeThing::GetCcMolecule() const`

- **符号原名**：`__ZNK16CDGroupLikeThing13GetCcMoleculeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000003b8464	sub	sp, sp, #0x60
00000000003b8468	stp	x22, x21, [sp, #0x30]
00000000003b846c	stp	x20, x19, [sp, #0x40]
00000000003b8470	stp	x29, x30, [sp, #0x50]
00000000003b8474	add	x29, sp, #0x50
00000000003b8478	mov	x19, x0
00000000003b847c	ldr	x8, [x0, #0x168]
00000000003b8480	cbnz	x8, 0x3b8520
00000000003b8484	mov	w0, #0x118
00000000003b8488	bl	0x5759bc ; symbol stub for: __Znwm
00000000003b848c	mov	x20, x0
00000000003b8490	bl	0x573574 ; symbol stub for: __ZN10ccMoleculeC1Ev
00000000003b8494	mov	x0, x19
00000000003b8498	bl	__ZNK16CDGroupLikeThing23GetDerivedAtomBondTableEv
00000000003b849c	mov	x8, sp
00000000003b84a0	mov	x1, x20
00000000003b84a4	mov	x2, #0x0
00000000003b84a8	mov	w3, #0x0
00000000003b84ac	bl	__Z9Abt2ccMolRK13AtomBondTableR10ccMoleculeP9SdgStylesb
00000000003b84b0	ldr	x0, [sp, #0x18]
00000000003b84b4	cbz	x0, 0x3b84c0
00000000003b84b8	str	x0, [sp, #0x20]
00000000003b84bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b84c0	ldr	x0, [sp]
00000000003b84c4	cbz	x0, 0x3b84d0
00000000003b84c8	str	x0, [sp, #0x8]
00000000003b84cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b84d0	ldr	x8, [x20]
00000000003b84d4	ldr	x8, [x8, #0x50]
00000000003b84d8	mov	x0, x20
00000000003b84dc	mov	w1, #0x0
00000000003b84e0	mov	w2, #0x10
00000000003b84e4	mov	w3, #0x10
00000000003b84e8	mov	x4, #0x0
00000000003b84ec	blr	x8
00000000003b84f0	cbz	w0, 0x3b8510
00000000003b84f4	ldr	x0, [x19, #0x168]
00000000003b84f8	cbz	x0, 0x3b8508
00000000003b84fc	ldr	x8, [x0]
00000000003b8500	ldr	x8, [x8, #0x8]
00000000003b8504	blr	x8
00000000003b8508	str	x20, [x19, #0x168]
00000000003b850c	b	0x3b8520
00000000003b8510	ldr	x8, [x20]
00000000003b8514	ldr	x8, [x8, #0x8]
00000000003b8518	mov	x0, x20
00000000003b851c	blr	x8
00000000003b8520	ldr	x0, [x19, #0x168]
00000000003b8524	ldp	x29, x30, [sp, #0x50]
00000000003b8528	ldp	x20, x19, [sp, #0x40]
00000000003b852c	ldp	x22, x21, [sp, #0x30]
00000000003b8530	add	sp, sp, #0x60
00000000003b8534	ret
00000000003b8538	mov	x21, x0
00000000003b853c	mov	x0, x20
00000000003b8540	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b8544	b	0x3b8564
00000000003b8548	mov	x21, x0
00000000003b854c	b	0x3b8564
00000000003b8550	mov	x21, x0
00000000003b8554	ldr	x8, [x20]
00000000003b8558	ldr	x8, [x8, #0x8]
00000000003b855c	mov	x0, x20
00000000003b8560	blr	x8
00000000003b8564	mov	x0, x21
00000000003b8568	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000003b856c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000003b8570	b	0x3b8520
```

### `CDGroupLikeThing::GetDerivedAtomBondTable() const`

- **符号原名**：`__ZNK16CDGroupLikeThing23GetDerivedAtomBondTableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000003b8374	stp	x22, x21, [sp, #-0x30]!
00000000003b8378	stp	x20, x19, [sp, #0x10]
00000000003b837c	stp	x29, x30, [sp, #0x20]
00000000003b8380	add	x29, sp, #0x20
00000000003b8384	sub	sp, sp, #0x270
00000000003b8388	mov	x19, x0
00000000003b838c	ldr	x0, [x0, #0x160]
00000000003b8390	cbnz	x0, 0x3b8414
00000000003b8394	add	x1, x19, #0xf0
00000000003b8398	sub	x0, x29, #0x38
00000000003b839c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003b83a0	add	x1, x19, #0x108
00000000003b83a4	sub	x0, x29, #0x38
00000000003b83a8	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000003b83ac	ldr	x1, [x19, #0x70]
00000000003b83b0	mov	x0, sp
00000000003b83b4	sub	x2, x29, #0x38
00000000003b83b8	mov	w3, #0x0
00000000003b83bc	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003b83c0	mov	w0, #0x90
00000000003b83c4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003b83c8	mov	x20, x0
00000000003b83cc	mov	x21, sp
00000000003b83d0	mov	x1, sp
00000000003b83d4	mov	w2, #0xf
00000000003b83d8	bl	__ZN20DerivedAtomBondTableC1ERK11CdSelectioni
00000000003b83dc	str	x20, [x19, #0x160]
00000000003b83e0	adrp	x8, 711 ; 0x67f000
00000000003b83e4	add	x8, x8, #0x120
00000000003b83e8	add	x8, x8, #0x10
00000000003b83ec	str	x8, [sp]
00000000003b83f0	add	x0, x21, #0x238
00000000003b83f4	ldr	x1, [sp, #0x240]
00000000003b83f8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b83fc	mov	x0, sp
00000000003b8400	bl	__ZN11CdSelectionD2Ev
00000000003b8404	ldur	x1, [x29, #-0x30]
00000000003b8408	sub	x0, x29, #0x38
00000000003b840c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8410	ldr	x0, [x19, #0x160]
00000000003b8414	add	sp, sp, #0x270
00000000003b8418	ldp	x29, x30, [sp, #0x20]
00000000003b841c	ldp	x20, x19, [sp, #0x10]
00000000003b8420	ldp	x22, x21, [sp], #0x30
00000000003b8424	ret
00000000003b8428	mov	x19, x0
00000000003b842c	mov	x0, x20
00000000003b8430	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b8434	b	0x3b843c
00000000003b8438	mov	x19, x0
00000000003b843c	mov	x0, sp
00000000003b8440	bl	__ZN14CdSetSelectionD1Ev
00000000003b8444	b	0x3b8450
00000000003b8448	b	0x3b844c
00000000003b844c	mov	x19, x0
00000000003b8450	ldur	x1, [x29, #-0x30]
00000000003b8454	sub	x0, x29, #0x38
00000000003b8458	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b845c	mov	x0, x19
00000000003b8460	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::GetObjectsIncludingBracketsAndChemicalProperties() const`

- **符号原名**：`__ZNK16CDGroupLikeThing48GetObjectsIncludingBracketsAndChemicalPropertiesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000003b8c18	sub	sp, sp, #0x40
00000000003b8c1c	stp	x20, x19, [sp, #0x20]
00000000003b8c20	stp	x29, x30, [sp, #0x30]
00000000003b8c24	add	x29, sp, #0x30
00000000003b8c28	mov	x20, x0
00000000003b8c2c	mov	x19, x8
00000000003b8c30	str	xzr, [x8, #0x10]
00000000003b8c34	str	xzr, [x8, #0x8]!
00000000003b8c38	str	x8, [x19]
00000000003b8c3c	mov	x1, x19
00000000003b8c40	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
00000000003b8c44	add	x8, sp, #0x8
00000000003b8c48	mov	x0, x20
00000000003b8c4c	mov	x1, x19
00000000003b8c50	bl	__ZNK16CDGroupLikeThing21GetAssociatedBracketsERK11CDObjectSetI8CDObjectE
00000000003b8c54	add	x1, sp, #0x8
00000000003b8c58	mov	x0, x19
00000000003b8c5c	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000003b8c60	ldr	x1, [sp, #0x10]
00000000003b8c64	add	x0, sp, #0x8
00000000003b8c68	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8c6c	add	x8, sp, #0x8
00000000003b8c70	mov	x0, x20
00000000003b8c74	mov	w1, #0x17
00000000003b8c78	bl	__ZNK16CDGroupLikeThing36GetAssociatedChemicalPropertyObjectsE23CDXChemicalPropertyType
00000000003b8c7c	add	x1, sp, #0x8
00000000003b8c80	mov	x0, x19
00000000003b8c84	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000003b8c88	ldr	x1, [sp, #0x10]
00000000003b8c8c	add	x0, sp, #0x8
00000000003b8c90	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8c94	add	x8, sp, #0x8
00000000003b8c98	mov	x0, x20
00000000003b8c9c	bl	__ZNK16CDGroupLikeThing41GetExpandedResidueChemicalPropertyObjectsEv
00000000003b8ca0	add	x1, sp, #0x8
00000000003b8ca4	mov	x0, x19
00000000003b8ca8	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000003b8cac	ldr	x1, [sp, #0x10]
00000000003b8cb0	add	x0, sp, #0x8
00000000003b8cb4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8cb8	ldp	x29, x30, [sp, #0x30]
00000000003b8cbc	ldp	x20, x19, [sp, #0x20]
00000000003b8cc0	add	sp, sp, #0x40
00000000003b8cc4	ret
00000000003b8cc8	b	0x3b8cd8
00000000003b8ccc	b	0x3b8cf0
00000000003b8cd0	b	0x3b8cd8
00000000003b8cd4	b	0x3b8cf0
00000000003b8cd8	mov	x20, x0
00000000003b8cdc	ldr	x1, [sp, #0x10]
00000000003b8ce0	add	x0, sp, #0x8
00000000003b8ce4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8ce8	b	0x3b8cf4
00000000003b8cec	b	0x3b8cf0
00000000003b8cf0	mov	x20, x0
00000000003b8cf4	ldr	x1, [x19, #0x8]
00000000003b8cf8	mov	x0, x19
00000000003b8cfc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b8d00	mov	x0, x20
00000000003b8d04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::IsSequence() const`

- **符号原名**：`__ZNK16CDGroupLikeThing10IsSequenceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000003b85e8	sub	sp, sp, #0x40
00000000003b85ec	stp	x20, x19, [sp, #0x20]
00000000003b85f0	stp	x29, x30, [sp, #0x30]
00000000003b85f4	add	x29, sp, #0x30
00000000003b85f8	mov	x19, x0
00000000003b85fc	ldr	x8, [x0]
00000000003b8600	ldr	x8, [x8, #0x448]
00000000003b8604	blr	x8
00000000003b8608	cbz	w0, 0x3b868c
00000000003b860c	add	x8, sp, #0x8
00000000003b8610	stp	xzr, xzr, [sp, #0x10]
00000000003b8614	add	x20, x8, #0x8
00000000003b8618	str	x20, [sp, #0x8]
00000000003b861c	add	x1, x19, #0xf0
00000000003b8620	add	x0, sp, #0x8
00000000003b8624	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000003b8628	ldr	x19, [sp, #0x8]
00000000003b862c	cmp	x19, x20
00000000003b8630	b.eq	0x3b8684
00000000003b8634	ldr	x0, [x19, #0x20]
00000000003b8638	bl	__ZNK6CDAtom9IsResidueEv
00000000003b863c	tbnz	w0, #0x0, 0x3b8694
00000000003b8640	ldr	x0, [x19, #0x20]
00000000003b8644	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000003b8648	cbnz	x0, 0x3b8694
00000000003b864c	ldr	x9, [x19, #0x8]
00000000003b8650	cbz	x9, 0x3b8664
00000000003b8654	mov	x8, x9
00000000003b8658	ldr	x9, [x9]
00000000003b865c	cbnz	x9, 0x3b8654
00000000003b8660	b	0x3b8678
00000000003b8664	ldr	x8, [x19, #0x10]
00000000003b8668	ldr	x9, [x8]
00000000003b866c	cmp	x9, x19
00000000003b8670	mov	x19, x8
00000000003b8674	b.ne	0x3b8664
00000000003b8678	mov	x19, x8
00000000003b867c	cmp	x8, x20
00000000003b8680	b.ne	0x3b8634
00000000003b8684	mov	w19, #0x0
00000000003b8688	b	0x3b8698
00000000003b868c	mov	w19, #0x0
00000000003b8690	b	0x3b86a4
00000000003b8694	mov	w19, #0x1
00000000003b8698	ldr	x1, [sp, #0x10]
00000000003b869c	add	x0, sp, #0x8
00000000003b86a0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b86a4	mov	x0, x19
00000000003b86a8	ldp	x29, x30, [sp, #0x30]
00000000003b86ac	ldp	x20, x19, [sp, #0x20]
00000000003b86b0	add	sp, sp, #0x40
00000000003b86b4	ret
00000000003b86b8	b	0x3b86bc
00000000003b86bc	mov	x19, x0
00000000003b86c0	ldr	x1, [sp, #0x10]
00000000003b86c4	add	x0, sp, #0x8
00000000003b86c8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b86cc	mov	x0, x19
00000000003b86d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::GetInkBounds() const`

- **符号原名**：`__ZNK16CDGroupLikeThing12GetInkBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000003b7578	sub	sp, sp, #0x70
00000000003b757c	stp	x22, x21, [sp, #0x40]
00000000003b7580	stp	x20, x19, [sp, #0x50]
00000000003b7584	stp	x29, x30, [sp, #0x60]
00000000003b7588	add	x29, sp, #0x60
00000000003b758c	mov	x20, x0
00000000003b7590	mov	x19, x8
00000000003b7594	ldr	x8, [x0]
00000000003b7598	ldr	x9, [x8, #0x1d0]
00000000003b759c	mov	x8, x19
00000000003b75a0	blr	x9
00000000003b75a4	ldr	x22, [x20, #0xf0]
00000000003b75a8	add	x21, x20, #0xf8
00000000003b75ac	cmp	x22, x21
00000000003b75b0	b.eq	0x3b7630
00000000003b75b4	ldr	x20, [x22, #0x20]
00000000003b75b8	ldr	x8, [x20]
00000000003b75bc	ldr	x8, [x8, #0x100]
00000000003b75c0	mov	x0, x20
00000000003b75c4	blr	x8
00000000003b75c8	cbz	w0, 0x3b75f8
00000000003b75cc	ldr	x8, [x20]
00000000003b75d0	ldr	x9, [x8, #0x1e0]
00000000003b75d4	mov	x8, sp
00000000003b75d8	mov	x0, x20
00000000003b75dc	blr	x9
00000000003b75e0	add	x8, sp, #0x20
00000000003b75e4	mov	x1, sp
00000000003b75e8	mov	x0, x19
00000000003b75ec	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000003b75f0	ldp	q0, q1, [sp, #0x20]
00000000003b75f4	stp	q0, q1, [x19]
00000000003b75f8	ldr	x9, [x22, #0x8]
00000000003b75fc	cbz	x9, 0x3b7610
00000000003b7600	mov	x8, x9
00000000003b7604	ldr	x9, [x9]
00000000003b7608	cbnz	x9, 0x3b7600
00000000003b760c	b	0x3b7624
00000000003b7610	ldr	x8, [x22, #0x10]
00000000003b7614	ldr	x9, [x8]
00000000003b7618	cmp	x9, x22
00000000003b761c	mov	x22, x8
00000000003b7620	b.ne	0x3b7610
00000000003b7624	mov	x22, x8
00000000003b7628	cmp	x8, x21
00000000003b762c	b.ne	0x3b75b4
00000000003b7630	ldp	x29, x30, [sp, #0x60]
00000000003b7634	ldp	x20, x19, [sp, #0x50]
00000000003b7638	ldp	x22, x21, [sp, #0x40]
00000000003b763c	add	sp, sp, #0x70
00000000003b7640	ret
```

### `CDGroupLikeThing::GetSelectionInkBounds() const`

- **符号原名**：`__ZNK16CDGroupLikeThing21GetSelectionInkBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000003b7644	sub	sp, sp, #0x70
00000000003b7648	stp	x22, x21, [sp, #0x40]
00000000003b764c	stp	x20, x19, [sp, #0x50]
00000000003b7650	stp	x29, x30, [sp, #0x60]
00000000003b7654	add	x29, sp, #0x60
00000000003b7658	mov	x20, x0
00000000003b765c	mov	x19, x8
00000000003b7660	ldr	x8, [x0]
00000000003b7664	ldr	x9, [x8, #0x1e0]
00000000003b7668	mov	x8, x19
00000000003b766c	blr	x9
00000000003b7670	ldr	x22, [x20, #0xf0]
00000000003b7674	add	x21, x20, #0xf8
00000000003b7678	cmp	x22, x21
00000000003b767c	b.eq	0x3b76fc
00000000003b7680	ldr	x20, [x22, #0x20]
00000000003b7684	ldr	x8, [x20]
00000000003b7688	ldr	x8, [x8, #0x100]
00000000003b768c	mov	x0, x20
00000000003b7690	blr	x8
00000000003b7694	cbz	w0, 0x3b76c4
00000000003b7698	ldr	x8, [x20]
00000000003b769c	ldr	x9, [x8, #0x1f0]
00000000003b76a0	mov	x8, sp
00000000003b76a4	mov	x0, x20
00000000003b76a8	blr	x9
00000000003b76ac	add	x8, sp, #0x20
00000000003b76b0	mov	x1, sp
00000000003b76b4	mov	x0, x19
00000000003b76b8	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000003b76bc	ldp	q0, q1, [sp, #0x20]
00000000003b76c0	stp	q0, q1, [x19]
00000000003b76c4	ldr	x9, [x22, #0x8]
00000000003b76c8	cbz	x9, 0x3b76dc
00000000003b76cc	mov	x8, x9
00000000003b76d0	ldr	x9, [x9]
00000000003b76d4	cbnz	x9, 0x3b76cc
00000000003b76d8	b	0x3b76f0
00000000003b76dc	ldr	x8, [x22, #0x10]
00000000003b76e0	ldr	x9, [x8]
00000000003b76e4	cmp	x9, x22
00000000003b76e8	mov	x22, x8
00000000003b76ec	b.ne	0x3b76dc
00000000003b76f0	mov	x22, x8
00000000003b76f4	cmp	x8, x21
00000000003b76f8	b.ne	0x3b7680
00000000003b76fc	ldp	x29, x30, [sp, #0x60]
00000000003b7700	ldp	x20, x19, [sp, #0x50]
00000000003b7704	ldp	x22, x21, [sp, #0x40]
00000000003b7708	add	sp, sp, #0x70
00000000003b770c	ret
```

### `CDGroupLikeThing::CalculateOwnBounds() const`

- **符号原名**：`__ZNK16CDGroupLikeThing18CalculateOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000003b8b4c	sub	sp, sp, #0x70
00000000003b8b50	stp	x22, x21, [sp, #0x40]
00000000003b8b54	stp	x20, x19, [sp, #0x50]
00000000003b8b58	stp	x29, x30, [sp, #0x60]
00000000003b8b5c	add	x29, sp, #0x60
00000000003b8b60	movi.2d	v0, #0000000000000000
00000000003b8b64	stp	q0, q0, [x8]
00000000003b8b68	ldr	x22, [x0, #0xf0]
00000000003b8b6c	add	x21, x0, #0xf8
00000000003b8b70	cmp	x22, x21
00000000003b8b74	b.eq	0x3b8bf8
00000000003b8b78	mov	x19, x8
00000000003b8b7c	ldr	x20, [x22, #0x20]
00000000003b8b80	ldr	x8, [x20]
00000000003b8b84	ldr	x8, [x8, #0x100]
00000000003b8b88	mov	x0, x20
00000000003b8b8c	blr	x8
00000000003b8b90	cbz	w0, 0x3b8bc0
00000000003b8b94	ldr	x8, [x20]
00000000003b8b98	ldr	x9, [x8, #0x1d0]
00000000003b8b9c	mov	x8, sp
00000000003b8ba0	mov	x0, x20
00000000003b8ba4	blr	x9
00000000003b8ba8	add	x8, sp, #0x20
00000000003b8bac	mov	x1, sp
00000000003b8bb0	mov	x0, x19
00000000003b8bb4	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000003b8bb8	ldp	q0, q1, [sp, #0x20]
00000000003b8bbc	stp	q0, q1, [x19]
00000000003b8bc0	ldr	x9, [x22, #0x8]
00000000003b8bc4	cbz	x9, 0x3b8bd8
00000000003b8bc8	mov	x8, x9
00000000003b8bcc	ldr	x9, [x9]
00000000003b8bd0	cbnz	x9, 0x3b8bc8
00000000003b8bd4	b	0x3b8bec
00000000003b8bd8	ldr	x8, [x22, #0x10]
00000000003b8bdc	ldr	x9, [x8]
00000000003b8be0	cmp	x9, x22
00000000003b8be4	mov	x22, x8
00000000003b8be8	b.ne	0x3b8bd8
00000000003b8bec	mov	x22, x8
00000000003b8bf0	cmp	x8, x21
00000000003b8bf4	b.ne	0x3b8b7c
00000000003b8bf8	ldp	x29, x30, [sp, #0x60]
00000000003b8bfc	ldp	x20, x19, [sp, #0x50]
00000000003b8c00	ldp	x22, x21, [sp, #0x40]
00000000003b8c04	add	sp, sp, #0x70
00000000003b8c08	ret
```

### `CDGroupLikeThing::GetSelectedColorSet() const`

- **符号原名**：`__ZNK16CDGroupLikeThing19GetSelectedColorSetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000003b7af4	sub	sp, sp, #0x40
00000000003b7af8	stp	x22, x21, [sp, #0x10]
00000000003b7afc	stp	x20, x19, [sp, #0x20]
00000000003b7b00	stp	x29, x30, [sp, #0x30]
00000000003b7b04	add	x29, sp, #0x30
00000000003b7b08	mov	x19, x8
00000000003b7b0c	str	xzr, [x8, #0x10]
00000000003b7b10	str	xzr, [x8, #0x8]!
00000000003b7b14	str	x8, [x19]
00000000003b7b18	ldr	x21, [x0, #0xf0]
00000000003b7b1c	add	x20, x0, #0xf8
00000000003b7b20	cmp	x21, x20
00000000003b7b24	b.eq	0x3b7b84
00000000003b7b28	ldr	x0, [x21, #0x20]
00000000003b7b2c	ldr	x8, [x0]
00000000003b7b30	ldr	x9, [x8, #0x308]
00000000003b7b34	mov	x8, sp
00000000003b7b38	blr	x9
00000000003b7b3c	mov	x1, sp
00000000003b7b40	mov	x2, sp
00000000003b7b44	mov	x0, x19
00000000003b7b48	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003b7b4c	ldr	x9, [x21, #0x8]
00000000003b7b50	cbz	x9, 0x3b7b64
00000000003b7b54	mov	x8, x9
00000000003b7b58	ldr	x9, [x9]
00000000003b7b5c	cbnz	x9, 0x3b7b54
00000000003b7b60	b	0x3b7b78
00000000003b7b64	ldr	x8, [x21, #0x10]
00000000003b7b68	ldr	x9, [x8]
00000000003b7b6c	cmp	x9, x21
00000000003b7b70	mov	x21, x8
00000000003b7b74	b.ne	0x3b7b64
00000000003b7b78	mov	x21, x8
00000000003b7b7c	cmp	x8, x20
00000000003b7b80	b.ne	0x3b7b28
00000000003b7b84	ldp	x29, x30, [sp, #0x30]
00000000003b7b88	ldp	x20, x19, [sp, #0x20]
00000000003b7b8c	ldp	x22, x21, [sp, #0x10]
00000000003b7b90	add	sp, sp, #0x40
00000000003b7b94	ret
00000000003b7b98	mov	x20, x0
00000000003b7b9c	ldr	x1, [x19, #0x8]
00000000003b7ba0	mov	x0, x19
00000000003b7ba4	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003b7ba8	mov	x0, x20
00000000003b7bac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::GetAllContainedObjects(CDObjectSet<CDObject>*) const`

- **符号原名**：`__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000003b7de8	stp	x24, x23, [sp, #-0x40]!
00000000003b7dec	stp	x22, x21, [sp, #0x10]
00000000003b7df0	stp	x20, x19, [sp, #0x20]
00000000003b7df4	stp	x29, x30, [sp, #0x30]
00000000003b7df8	add	x29, sp, #0x30
00000000003b7dfc	cbz	x1, 0x3b7e90
00000000003b7e00	mov	x19, x1
00000000003b7e04	mov	x20, x0
00000000003b7e08	add	x1, x0, #0xf0
00000000003b7e0c	mov	x0, x19
00000000003b7e10	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000003b7e14	ldr	x23, [x20, #0xf0]
00000000003b7e18	add	x22, x20, #0xf8
00000000003b7e1c	cmp	x23, x22
00000000003b7e20	b.eq	0x3b7e90
00000000003b7e24	adrp	x20, 732 ; 0x693000
00000000003b7e28	add	x20, x20, #0x818
00000000003b7e2c	adrp	x21, 748 ; 0x6a3000
00000000003b7e30	add	x21, x21, #0xc78
00000000003b7e34	ldr	x0, [x23, #0x20]
00000000003b7e38	cbz	x0, 0x3b7e58
00000000003b7e3c	mov	x1, x20
00000000003b7e40	mov	x2, x21
00000000003b7e44	mov	x3, #0x0
00000000003b7e48	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003b7e4c	cbz	x0, 0x3b7e58
00000000003b7e50	mov	x1, x19
00000000003b7e54	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
00000000003b7e58	ldr	x9, [x23, #0x8]
00000000003b7e5c	cbz	x9, 0x3b7e70
00000000003b7e60	mov	x8, x9
00000000003b7e64	ldr	x9, [x9]
00000000003b7e68	cbnz	x9, 0x3b7e60
00000000003b7e6c	b	0x3b7e84
00000000003b7e70	ldr	x8, [x23, #0x10]
00000000003b7e74	ldr	x9, [x8]
00000000003b7e78	cmp	x9, x23
00000000003b7e7c	mov	x23, x8
00000000003b7e80	b.ne	0x3b7e70
00000000003b7e84	mov	x23, x8
00000000003b7e88	cmp	x8, x22
00000000003b7e8c	b.ne	0x3b7e34
00000000003b7e90	ldp	x29, x30, [sp, #0x30]
00000000003b7e94	ldp	x20, x19, [sp, #0x20]
00000000003b7e98	ldp	x22, x21, [sp, #0x10]
00000000003b7e9c	ldp	x24, x23, [sp], #0x40
00000000003b7ea0	ret
```

### `CDGroupLikeThing::DeleteInternal()`

- **符号原名**：`__ZN16CDGroupLikeThing14DeleteInternalEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000003b86e4	sub	sp, sp, #0x40
00000000003b86e8	stp	x20, x19, [sp, #0x20]
00000000003b86ec	stp	x29, x30, [sp, #0x30]
00000000003b86f0	add	x29, sp, #0x30
00000000003b86f4	add	x1, x0, #0xf0
00000000003b86f8	add	x19, sp, #0x8
00000000003b86fc	add	x0, sp, #0x8
00000000003b8700	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003b8704	ldr	x20, [sp, #0x8]
00000000003b8708	add	x19, x19, #0x8
00000000003b870c	cmp	x20, x19
00000000003b8710	b.eq	0x3b8760
00000000003b8714	ldr	x0, [x20, #0x20]
00000000003b8718	ldr	x8, [x0]
00000000003b871c	ldr	x8, [x8, #0x48]
00000000003b8720	mov	x1, #0x0
00000000003b8724	blr	x8
00000000003b8728	ldr	x9, [x20, #0x8]
00000000003b872c	cbz	x9, 0x3b8740
00000000003b8730	mov	x8, x9
00000000003b8734	ldr	x9, [x9]
00000000003b8738	cbnz	x9, 0x3b8730
00000000003b873c	b	0x3b8754
00000000003b8740	ldr	x8, [x20, #0x10]
00000000003b8744	ldr	x9, [x8]
00000000003b8748	cmp	x9, x20
00000000003b874c	mov	x20, x8
00000000003b8750	b.ne	0x3b8740
00000000003b8754	mov	x20, x8
00000000003b8758	cmp	x8, x19
00000000003b875c	b.ne	0x3b8714
00000000003b8760	ldr	x1, [sp, #0x10]
00000000003b8764	add	x0, sp, #0x8
00000000003b8768	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b876c	ldp	x29, x30, [sp, #0x30]
00000000003b8770	ldp	x20, x19, [sp, #0x20]
00000000003b8774	add	sp, sp, #0x40
00000000003b8778	ret
00000000003b877c	mov	x19, x0
00000000003b8780	ldr	x1, [sp, #0x10]
00000000003b8784	add	x0, sp, #0x8
00000000003b8788	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b878c	mov	x0, x19
00000000003b8790	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::GetSelfAndMembersIncludingBrackets() const`

- **符号原名**：`__ZNK16CDGroupLikeThing34GetSelfAndMembersIncludingBracketsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003b7494	sub	sp, sp, #0x40
00000000003b7498	stp	x20, x19, [sp, #0x20]
00000000003b749c	stp	x29, x30, [sp, #0x30]
00000000003b74a0	add	x29, sp, #0x30
00000000003b74a4	mov	x20, x0
00000000003b74a8	mov	x19, x8
00000000003b74ac	str	xzr, [x8, #0x10]
00000000003b74b0	str	xzr, [x8, #0x8]!
00000000003b74b4	str	x8, [x19]
00000000003b74b8	ldr	x8, [x0]
00000000003b74bc	ldr	x8, [x8, #0x350]
00000000003b74c0	mov	x1, x19
00000000003b74c4	mov	w2, #0x0
00000000003b74c8	blr	x8
00000000003b74cc	add	x8, sp, #0x8
00000000003b74d0	mov	x0, x20
00000000003b74d4	mov	x1, x19
00000000003b74d8	bl	__ZNK16CDGroupLikeThing21GetAssociatedBracketsERK11CDObjectSetI8CDObjectE
00000000003b74dc	add	x1, sp, #0x8
00000000003b74e0	mov	x0, x19
00000000003b74e4	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000003b74e8	ldr	x1, [sp, #0x10]
00000000003b74ec	add	x0, sp, #0x8
00000000003b74f0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b74f4	ldp	x29, x30, [sp, #0x30]
00000000003b74f8	ldp	x20, x19, [sp, #0x20]
00000000003b74fc	add	sp, sp, #0x40
00000000003b7500	ret
00000000003b7504	mov	x20, x0
00000000003b7508	ldr	x1, [sp, #0x10]
00000000003b750c	add	x0, sp, #0x8
00000000003b7510	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b7514	b	0x3b7520
00000000003b7518	b	0x3b751c
00000000003b751c	mov	x20, x0
00000000003b7520	ldr	x1, [x19, #0x8]
00000000003b7524	mov	x0, x19
00000000003b7528	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b752c	mov	x0, x20
00000000003b7530	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN16CDGroupLikeThing23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003b77bc	stp	x22, x21, [sp, #-0x30]!
00000000003b77c0	stp	x20, x19, [sp, #0x10]
00000000003b77c4	stp	x29, x30, [sp, #0x20]
00000000003b77c8	add	x29, sp, #0x20
00000000003b77cc	ldr	x21, [x0, #0x70]
00000000003b77d0	ldr	x19, [x21, #0x210]
00000000003b77d4	ldr	x8, [x21, #0x218]
00000000003b77d8	cmp	x19, x8
00000000003b77dc	b.eq	0x3b77fc
00000000003b77e0	ldr	x9, [x19]
00000000003b77e4	cmp	x9, x0
00000000003b77e8	b.eq	0x3b77fc
00000000003b77ec	add	x19, x19, #0x8
00000000003b77f0	cmp	x19, x8
00000000003b77f4	b.ne	0x3b77e0
00000000003b77f8	mov	x19, x8
00000000003b77fc	cmp	x19, x8
00000000003b7800	b.eq	0x3b7824
00000000003b7804	add	x1, x19, #0x8
00000000003b7808	subs	x20, x8, x1
00000000003b780c	b.eq	0x3b781c
00000000003b7810	mov	x0, x19
00000000003b7814	mov	x2, x20
00000000003b7818	bl	0x575e9c ; symbol stub for: _memmove
00000000003b781c	add	x8, x19, x20
00000000003b7820	str	x8, [x21, #0x218]
00000000003b7824	ldp	x29, x30, [sp, #0x20]
00000000003b7828	ldp	x20, x19, [sp, #0x10]
00000000003b782c	ldp	x22, x21, [sp], #0x30
00000000003b7830	ret
```

### `CDGroupLikeThing::GetObjectsInSameGroup(CDObjectSet<CDObject>*, bool) const`

- **符号原名**：`__ZNK16CDGroupLikeThing21GetObjectsInSameGroupEP11CDObjectSetI8CDObjectEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003b8100	sub	sp, sp, #0x30
00000000003b8104	stp	x20, x19, [sp, #0x10]
00000000003b8108	stp	x29, x30, [sp, #0x20]
00000000003b810c	add	x29, sp, #0x20
00000000003b8110	mov	x19, x1
00000000003b8114	mov	x20, x0
00000000003b8118	cbz	w2, 0x3b8144
00000000003b811c	ldr	x0, [x20, #0x30]
00000000003b8120	cbz	x0, 0x3b8144
00000000003b8124	ldr	x8, [x0]
00000000003b8128	ldr	x3, [x8, #0x350]
00000000003b812c	mov	x1, x19
00000000003b8130	mov	w2, #0x1
00000000003b8134	ldp	x29, x30, [sp, #0x20]
00000000003b8138	ldp	x20, x19, [sp, #0x10]
00000000003b813c	add	sp, sp, #0x30
00000000003b8140	br	x3
00000000003b8144	mov	x0, x20
00000000003b8148	mov	x1, x19
00000000003b814c	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
00000000003b8150	str	x20, [sp, #0x8]
00000000003b8154	add	x1, sp, #0x8
00000000003b8158	add	x2, sp, #0x8
00000000003b815c	mov	x0, x19
00000000003b8160	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003b8164	mov	x0, x19
00000000003b8168	ldp	x29, x30, [sp, #0x20]
00000000003b816c	ldp	x20, x19, [sp, #0x10]
00000000003b8170	add	sp, sp, #0x30
00000000003b8174	ret
```

### `CDGroupLikeThing::WillDraw() const`

- **符号原名**：`__ZNK16CDGroupLikeThing8WillDrawEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000003b8060	ldrb	w8, [x0, #0x3d]
00000000003b8064	cbz	w8, 0x3b8070
00000000003b8068	mov	w0, #0x0
00000000003b806c	ret
00000000003b8070	ldr	x10, [x0, #0xb0]
00000000003b8074	add	x8, x0, #0xb8
00000000003b8078	cmp	x10, x8
00000000003b807c	b.eq	0x3b8068
00000000003b8080	ldr	x9, [x10, #0x20]
00000000003b8084	ldrb	w9, [x9, #0x3c]
00000000003b8088	cbnz	w9, 0x3b80c4
00000000003b808c	ldr	x12, [x10, #0x8]
00000000003b8090	cbz	x12, 0x3b80a4
00000000003b8094	mov	x11, x12
00000000003b8098	ldr	x12, [x12]
00000000003b809c	cbnz	x12, 0x3b8094
00000000003b80a0	b	0x3b80b8
00000000003b80a4	ldr	x11, [x10, #0x10]
00000000003b80a8	ldr	x12, [x11]
00000000003b80ac	cmp	x12, x10
00000000003b80b0	mov	x10, x11
00000000003b80b4	b.ne	0x3b80a4
00000000003b80b8	mov	x10, x11
00000000003b80bc	cmp	x11, x8
00000000003b80c0	b.ne	0x3b8080
00000000003b80c4	cmp	w9, #0x0
00000000003b80c8	cset	w0, ne
00000000003b80cc	ret
```

### `CDGroupLikeThing::CreateUndoDeleteObject()`

- **符号原名**：`__ZN16CDGroupLikeThing22CreateUndoDeleteObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003b8794	stp	x20, x19, [sp, #-0x20]!
00000000003b8798	stp	x29, x30, [sp, #0x10]
00000000003b879c	add	x29, sp, #0x10
00000000003b87a0	mov	x19, x0
00000000003b87a4	mov	w0, #0x20
00000000003b87a8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003b87ac	mov	x20, x0
00000000003b87b0	ldr	x8, [x19, #0x70]
00000000003b87b4	ldr	x1, [x8, #0x8]
00000000003b87b8	mov	w2, #0xd7
00000000003b87bc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003b87c0	adrp	x8, 747 ; 0x6a3000
00000000003b87c4	add	x8, x8, #0xcd0
00000000003b87c8	str	x8, [x20]
00000000003b87cc	str	x19, [x20, #0x18]
00000000003b87d0	mov	x0, x20
00000000003b87d4	ldp	x29, x30, [sp, #0x10]
00000000003b87d8	ldp	x20, x19, [sp], #0x20
00000000003b87dc	ret
00000000003b87e0	mov	x19, x0
00000000003b87e4	mov	x0, x20
00000000003b87e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b87ec	mov	x0, x19
00000000003b87f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGroupLikeThing::Invalidate() const`

- **符号原名**：`__ZNK16CDGroupLikeThing10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000003b7710	stp	x20, x19, [sp, #-0x20]!
00000000003b7714	stp	x29, x30, [sp, #0x10]
00000000003b7718	add	x29, sp, #0x10
00000000003b771c	ldrb	w8, [x0, #0x39]
00000000003b7720	cbz	w8, 0x3b7750
00000000003b7724	mov	x19, x0
00000000003b7728	ldr	x0, [x0, #0x30]
00000000003b772c	cbz	x0, 0x3b773c
00000000003b7730	ldr	x8, [x0]
00000000003b7734	ldr	x8, [x8, #0xb0]
00000000003b7738	blr	x8
00000000003b773c	strb	wzr, [x19, #0x198]
00000000003b7740	mov	x0, x19
00000000003b7744	ldp	x29, x30, [sp, #0x10]
00000000003b7748	ldp	x20, x19, [sp], #0x20
00000000003b774c	b	__ZNK8CDObject10InvalidateEv
00000000003b7750	ldp	x29, x30, [sp, #0x10]
00000000003b7754	ldp	x20, x19, [sp], #0x20
00000000003b7758	ret
```

### `CDGroupLikeThing::ClearMembers()`

- **符号原名**：`__ZN16CDGroupLikeThing12ClearMembersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003b85a0	stp	x20, x19, [sp, #-0x20]!
00000000003b85a4	stp	x29, x30, [sp, #0x10]
00000000003b85a8	add	x29, sp, #0x10
00000000003b85ac	mov	x19, x0
00000000003b85b0	ldr	x1, [x19, #0xf8]!
00000000003b85b4	sub	x0, x19, #0x8
00000000003b85b8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b85bc	stp	x19, xzr, [x19, #-0x8]
00000000003b85c0	str	xzr, [x19, #0x8]
00000000003b85c4	add	x0, x19, #0x50
00000000003b85c8	add	x20, x19, #0x58
00000000003b85cc	ldr	x1, [x19, #0x58]
00000000003b85d0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003b85d4	stp	xzr, xzr, [x19, #0x58]
00000000003b85d8	str	x20, [x19, #0x50]
00000000003b85dc	ldp	x29, x30, [sp, #0x10]
00000000003b85e0	ldp	x20, x19, [sp], #0x20
00000000003b85e4	ret
```

### `CDGroupLikeThing::GetPos() const`

- **符号原名**：`__ZNK16CDGroupLikeThing6GetPosEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000059b78	sub	sp, sp, #0x40
0000000000059b7c	stp	x20, x19, [sp, #0x20]
0000000000059b80	stp	x29, x30, [sp, #0x30]
0000000000059b84	add	x29, sp, #0x30
0000000000059b88	mov	x19, x8
0000000000059b8c	ldr	x8, [x0]
0000000000059b90	ldr	x9, [x8, #0x1d8]
0000000000059b94	mov	x8, sp
0000000000059b98	blr	x9
0000000000059b9c	ldr	q0, [sp]
0000000000059ba0	ext.16b	v0, v0, v0, #0x8
0000000000059ba4	str	q0, [x19]
0000000000059ba8	str	xzr, [x19, #0x10]
0000000000059bac	ldp	x29, x30, [sp, #0x30]
0000000000059bb0	ldp	x20, x19, [sp, #0x20]
0000000000059bb4	add	sp, sp, #0x40
0000000000059bb8	ret
```

### `CDGroupLikeThing::ChemistryChanged()`

- **符号原名**：`__ZN16CDGroupLikeThing16ChemistryChangedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003b775c	stp	x20, x19, [sp, #-0x20]!
00000000003b7760	stp	x29, x30, [sp, #0x10]
00000000003b7764	add	x29, sp, #0x10
00000000003b7768	mov	x19, x0
00000000003b776c	ldr	x0, [x0, #0x168]
00000000003b7770	cbz	x0, 0x3b7780
00000000003b7774	ldr	x8, [x0]
00000000003b7778	ldr	x8, [x8, #0x8]
00000000003b777c	blr	x8
00000000003b7780	str	xzr, [x19, #0x168]
00000000003b7784	add	x0, x19, #0x160
00000000003b7788	bl	__Z13DeleteAndNullI20DerivedAtomBondTableEvRPT_
00000000003b778c	mov	x0, x19
00000000003b7790	ldp	x29, x30, [sp, #0x10]
00000000003b7794	ldp	x20, x19, [sp], #0x20
00000000003b7798	b	__ZN8CDObject16ChemistryChangedEv
```

### `CDGroupLikeThing::GetOwnBounds() const`

- **符号原名**：`__ZNK16CDGroupLikeThing12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000003b7540	stp	x20, x19, [sp, #-0x20]!
00000000003b7544	stp	x29, x30, [sp, #0x10]
00000000003b7548	add	x29, sp, #0x10
00000000003b754c	mov	x19, x8
00000000003b7550	add	x20, x0, #0x178
00000000003b7554	ldrb	w8, [x0, #0x198]
00000000003b7558	cbnz	w8, 0x3b7564
00000000003b755c	mov	x0, x20
00000000003b7560	bl	__ZNK9LazyValueIN2cs12RectTemplateIdEEE11RecalculateEv
00000000003b7564	ldp	q0, q1, [x20]
00000000003b7568	stp	q0, q1, [x19]
00000000003b756c	ldp	x29, x30, [sp, #0x10]
00000000003b7570	ldp	x20, x19, [sp], #0x20
00000000003b7574	ret
```

### `CDGroupLikeThing::GetIntegralGroup() const`

- **符号原名**：`__ZNK16CDGroupLikeThing16GetIntegralGroupEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000003b80d0	stp	x20, x19, [sp, #-0x20]!
00000000003b80d4	stp	x29, x30, [sp, #0x10]
00000000003b80d8	add	x29, sp, #0x10
00000000003b80dc	mov	x19, x0
00000000003b80e0	bl	__ZNK8CDObject16GetIntegralGroupEv
00000000003b80e4	cbnz	x0, 0x3b80f4
00000000003b80e8	ldrb	w8, [x19, #0x170]
00000000003b80ec	cmp	w8, #0x0
00000000003b80f0	csel	x0, xzr, x19, eq
00000000003b80f4	ldp	x29, x30, [sp, #0x10]
00000000003b80f8	ldp	x20, x19, [sp], #0x20
00000000003b80fc	ret
```

### `CDGroupLikeThing::GetGroup(bool) const`

- **符号原名**：`__ZNK16CDGroupLikeThing8GetGroupEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000003b834c	mov	x8, x0
00000000003b8350	cbz	w1, 0x3b836c
00000000003b8354	ldr	x0, [x8, #0x30]
00000000003b8358	cbz	x0, 0x3b836c
00000000003b835c	ldr	x8, [x0]
00000000003b8360	ldr	x2, [x8, #0x38]
00000000003b8364	mov	w1, #0x1
00000000003b8368	br	x2
00000000003b836c	mov	x0, x8
00000000003b8370	ret
```

### `CDGroupLikeThing::GetColor() const`

- **符号原名**：`__ZNK16CDGroupLikeThing8GetColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000003b779c	ldr	x9, [x0, #0x100]
00000000003b77a0	cbz	x9, 0x3b77b8
00000000003b77a4	ldr	x9, [x0, #0xf0]
00000000003b77a8	ldr	x0, [x9, #0x20]
00000000003b77ac	ldr	x9, [x0]
00000000003b77b0	ldr	x1, [x9, #0x308]
00000000003b77b4	br	x1
00000000003b77b8	b	__ZNK8CDObject8GetColorEv
```

### `CDGroupLikeThing::IsMember(CDObject const*) const`

- **符号原名**：`__ZNK16CDGroupLikeThing8IsMemberEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000003b8b2c	cbz	x1, 0x3b8b40
00000000003b8b30	ldr	x8, [x1, #0x30]
00000000003b8b34	cmp	x8, x0
00000000003b8b38	cset	w0, eq
00000000003b8b3c	ret
00000000003b8b40	mov	w0, #0x0
00000000003b8b44	ret
```

### `CDGroupLikeThing::GetMonomers() const`

- **符号原名**：`__ZNK16CDGroupLikeThing11GetMonomersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003b858c	str	xzr, [x8, #0x10]
00000000003b8590	mov	x9, x8
00000000003b8594	str	xzr, [x9, #0x8]!
00000000003b8598	str	x9, [x8]
00000000003b859c	ret
```


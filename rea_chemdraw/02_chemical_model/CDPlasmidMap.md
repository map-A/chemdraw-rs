# 类反汇编规范：`CDPlasmidMap`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：69

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPlasmidMap::GetPointOnRing(int, double) const` | 32 | Medium |
| `CDPlasmidMap::GetMarker(int) const` | 11 | Medium |
| `CDPlasmidMap::ShiftMarker(CDPlasmidMarker*, int, double)` | 40 | Complex |
| `CDPlasmidMap::GetRegion(int) const` | 11 | Medium |
| `CDPlasmidMap::CDPlasmidMap(Page const*)` | 46 | Complex |
| `CDPlasmidMap::Init()` | 104 | Complex |
| `CDPlasmidMap::CDPlasmidMap(Page const*)` | 1 | Trivial/Inline |
| `CDPlasmidMap::~CDPlasmidMap()` | 61 | Complex |
| `CDPlasmidMap::DeleteMarker(CDPlasmidMarker*)` | 154 | Complex |
| `CDPlasmidMap::DeleteRegion(CDPlasmidRegion*)` | 75 | Complex |
| `CDPlasmidMap::~CDPlasmidMap()` | 1 | Trivial/Inline |
| `CDPlasmidMap::~CDPlasmidMap()` | 5 | Medium |
| `CDPlasmidMap::FinalizeRemovalFromPage()` | 30 | Medium |
| `CDPlasmidMap::SetRingRadius(double)` | 46 | Complex |
| `CDPlasmidMap::SetNumberBasePairs(int)` | 126 | Complex |
| `CDPlasmidMap::SetLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 74 | Complex |
| `CDPlasmidMap::DrawLassoOverlay(CwPortBase&) const` | 117 | Complex |
| `CDPlasmidMap::IsMarker(int) const` | 13 | Medium |
| `CDPlasmidMap::IsRegion(int) const` | 13 | Medium |
| `CDPlasmidMap::GetOwnBounds() const` | 76 | Complex |
| `CDPlasmidMap::Delete()` | 102 | Complex |
| `CDPlasmidMap::CreateUndoDeleteObject()` | 24 | Medium |
| `CDPlasmidMap::SetPos(cs::PointTemplate3D<double> const&)` | 18 | Medium |
| `CDPlasmidMap::DrawGraphics(CwPortBase&) const` | 117 | Complex |
| `CDPlasmidMap::DrawGraphic(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDPlasmidMap::Near(cs::PointTemplate3D<double> const&) const` | 38 | Complex |
| `CDPlasmidMap::IsSubselectable(SubIndex const&) const` | 4 | Trivial/Inline |
| `CDPlasmidMap::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 33 | Complex |
| `CDPlasmidMap::GetSubObjectHitObject(cs::PointTemplate3D<double> const&) const` | 104 | Complex |
| `CDPlasmidMap::GetSubObjectsInPolygon(CwPoly const&) const` | 102 | Complex |
| `CDPlasmidMap::IsInPolygon(CwPoly const&) const` | 18 | Medium |
| `CDPlasmidMap::HighlightObject(ObjectHighlighterBase const&) const` | 75 | Complex |
| `CDPlasmidMap::IsSubObjectInPolygon(CwPoly const&) const` | 83 | Complex |
| `CDPlasmidMap::GetSelectionLogicalBounds() const` | 93 | Complex |
| `CDPlasmidMap::GetSelectionInkBounds() const` | 3 | Trivial/Inline |
| `CDPlasmidMap::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 9 | Medium |
| `CDPlasmidMap::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const` | 63 | Complex |
| `CDPlasmidMap::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 39 | Complex |
| `CDPlasmidMap::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 108 | Complex |
| `CDPlasmidMap::Invalidate() const` | 1 | Trivial/Inline |
| `CDPlasmidMap::Validate() const` | 200 | Complex |
| `CDPlasmidMap::Transform(cs::MatrixTemplate2D<double> const&)` | 115 | Complex |
| `CDPlasmidMap::GetSelectedColorSet() const` | 113 | Complex |
| `CDPlasmidMap::ValidSetting(CDXDatumID) const` | 8 | Medium |
| `CDPlasmidMap::SetColor(CDColor const&)` | 127 | Complex |
| `CDPlasmidMap::SetPaletteTool() const` | 8 | Medium |
| `CDPlasmidMap::OnMouseClick(cs::PointTemplate3D<double> const&, bool)` | 168 | Complex |
| `CDPlasmidMap::OffsetPlasmid(CDPlasmidRegion*, double)` | 55 | Complex |
| `CDPlasmidMap::ShiftPlasmid(int, cs::PointTemplate3D<double> const&, bool, double)` | 81 | Complex |
| `CDPlasmidMap::ShiftPlasmid(int, int, bool, double)` | 83 | Complex |
| `CDPlasmidMap::ShiftPlasmid(CDPlasmidRegion*, int, bool, double)` | 76 | Complex |
| `CDPlasmidMap::AddPlasmidRegion(int, int, double)` | 168 | Complex |
| `CDPlasmidMap::AddPlasmidMarker(int, double, CDPlasmidRegion*)` | 220 | Complex |
| `CDPlasmidMap::ShowBasePairs(bool)` | 45 | Complex |
| `CDPlasmidMap::DeleteRegion()` | 73 | Complex |
| `CDPlasmidMap::DeleteMarker()` | 81 | Complex |
| `CDPlasmidMap::WriteCDX(CdSelection const&, int&) const` | 207 | Complex |
| `CDPlasmidMap::CanRotate() const` | 2 | Trivial/Inline |
| `CDPlasmidMap::CanScale() const` | 2 | Trivial/Inline |
| `CDPlasmidMap::CanDistort() const` | 2 | Trivial/Inline |
| `CDPlasmidMap::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 22 | Medium |
| `CDPlasmidMap::PreferToHitTags() const` | 2 | Trivial/Inline |
| `CDPlasmidMap::GetPos() const` | 5 | Medium |
| `CDPlasmidMap::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDPlasmidMap::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 1 | Trivial/Inline |
| `CDPlasmidMap::Select()` | 1 | Trivial/Inline |
| `CDPlasmidMap::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDPlasmidMap::SetRegions(std::__1::vector<CDPlasmidRegion*, std::__1::allocator<CDPlasmidRegion*>> const&)` | 18 | Medium |
| `CDPlasmidMap::SetMarkers(std::__1::vector<CDPlasmidMarker*, std::__1::allocator<CDPlasmidMarker*>> const&)` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPlasmidMap::AddPlasmidMarker(int, double, CDPlasmidRegion*)`

- **符号原名**：`__ZN12CDPlasmidMap16AddPlasmidMarkerEidP15CDPlasmidRegion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：220 行

```asm
00000000003ea940	sub	sp, sp, #0xb0
00000000003ea944	stp	d15, d14, [sp, #0x30]
00000000003ea948	stp	d13, d12, [sp, #0x40]
00000000003ea94c	stp	d11, d10, [sp, #0x50]
00000000003ea950	stp	d9, d8, [sp, #0x60]
00000000003ea954	stp	x24, x23, [sp, #0x70]
00000000003ea958	stp	x22, x21, [sp, #0x80]
00000000003ea95c	stp	x20, x19, [sp, #0x90]
00000000003ea960	stp	x29, x30, [sp, #0xa0]
00000000003ea964	add	x29, sp, #0xa0
00000000003ea968	mov	x19, #0x0
00000000003ea96c	cmp	w1, #0x1
00000000003ea970	b.lt	0x3eac64
00000000003ea974	fmov	d8, d0
00000000003ea978	fcmp	d0, #0.0
00000000003ea97c	b.mi	0x3eac64
00000000003ea980	mov	x22, x1
00000000003ea984	mov	x20, x0
00000000003ea988	ldr	w8, [x0, #0x120]
00000000003ea98c	cmp	w8, w1
00000000003ea990	b.ge	0x3ea99c
00000000003ea994	mov	x19, #0x0
00000000003ea998	b	0x3eac64
00000000003ea99c	mov	x21, x2
00000000003ea9a0	mov	w0, #0x60
00000000003ea9a4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ea9a8	mov	x19, x0
00000000003ea9ac	mov	x1, x20
00000000003ea9b0	mov	x2, x21
00000000003ea9b4	mov	w3, #0x1
00000000003ea9b8	bl	__ZN26UndoAddRemovePlasmidMarkerC2EP12CDPlasmidMapP15CDPlasmidRegionb
00000000003ea9bc	ldr	x8, [x20]
00000000003ea9c0	ldr	x8, [x8, #0x1c8]
00000000003ea9c4	mov	x0, x20
00000000003ea9c8	mov	x1, x19
00000000003ea9cc	mov	w2, #0x1
00000000003ea9d0	blr	x8
00000000003ea9d4	mov	w0, #0x2c8
00000000003ea9d8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ea9dc	mov	x19, x0
00000000003ea9e0	ldr	x1, [x20, #0x70]
00000000003ea9e4	ldr	w8, [x20, #0x168]
00000000003ea9e8	add	w2, w8, #0x1
00000000003ea9ec	str	w2, [x20, #0x168]
00000000003ea9f0	mov	x3, x20
00000000003ea9f4	bl	__ZN15CDPlasmidMarkerC2EPK4PageiP12CDPlasmidMap
00000000003ea9f8	mov	x0, x19
00000000003ea9fc	mov	x1, x20
00000000003eaa00	bl	__ZN8CDObject9SetParentEPS_
00000000003eaa04	ldp	d0, d9, [x20, #0x128]
00000000003eaa08	fmul	d1, d0, d8
00000000003eaa0c	fadd	d10, d0, d1
00000000003eaa10	scvtf	d0, w22
00000000003eaa14	ldr	w8, [x20, #0x120]
00000000003eaa18	scvtf	d1, w8
00000000003eaa1c	fdiv	d0, d0, d1
00000000003eaa20	adrp	x8, 414 ; 0x588000
00000000003eaa24	ldr	d11, [x8, #0x538]
00000000003eaa28	fmul	d0, d0, d11
00000000003eaa2c	ldp	d12, d13, [x20, #0x138]
00000000003eaa30	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003eaa34	fmul	d2, d10, d0
00000000003eaa38	movi	d14, #0000000000000000
00000000003eaa3c	fmadd	d2, d1, d14, d2
00000000003eaa40	fadd	d2, d9, d2
00000000003eaa44	fmul	d0, d0, d14
00000000003eaa48	fmsub	d0, d10, d1, d0
00000000003eaa4c	fadd	d0, d12, d0
00000000003eaa50	fsub	d1, d2, d9
00000000003eaa54	fsub	d0, d0, d12
00000000003eaa58	fsub	d2, d13, d13
00000000003eaa5c	stp	d1, d0, [sp, #0x18]
00000000003eaa60	str	d2, [sp, #0x28]
00000000003eaa64	add	x0, x19, #0x210
00000000003eaa68	add	x1, sp, #0x18
00000000003eaa6c	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000003eaa70	ldr	w8, [x20, #0x120]
00000000003eaa74	scvtf	d0, w8
00000000003eaa78	ldp	d1, d9, [x20, #0x128]
00000000003eaa7c	fadd	d10, d1, d1
00000000003eaa80	fdiv	d0, d14, d0
00000000003eaa84	fmul	d0, d0, d11
00000000003eaa88	ldp	d11, d1, [x20, #0x138]
00000000003eaa8c	str	d1, [sp, #0x10]
00000000003eaa90	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003eaa94	fmul	d2, d10, d0
00000000003eaa98	fmadd	d2, d1, d14, d2
00000000003eaa9c	fadd	d2, d9, d2
00000000003eaaa0	fmul	d0, d0, d14
00000000003eaaa4	fmsub	d0, d10, d1, d0
00000000003eaaa8	fadd	d0, d11, d0
00000000003eaaac	stp	d2, d0, [sp]
00000000003eaab0	ldr	x8, [x19]
00000000003eaab4	ldr	x8, [x8, #0x200]
00000000003eaab8	mov	x1, sp
00000000003eaabc	mov	x0, x19
00000000003eaac0	blr	x8
00000000003eaac4	ldr	x8, [x19]
00000000003eaac8	ldr	x8, [x8, #0x4f0]
00000000003eaacc	mov	x0, x19
00000000003eaad0	mov	x1, x22
00000000003eaad4	mov	w2, #0x0
00000000003eaad8	fmov	d0, d8
00000000003eaadc	blr	x8
00000000003eaae0	ldp	x8, x9, [x20, #0x110]
00000000003eaae4	cmp	x8, x9
00000000003eaae8	b.eq	0x3eaaf8
00000000003eaaec	str	x19, [x8], #0x8
00000000003eaaf0	str	x8, [x20, #0x110]
00000000003eaaf4	b	0x3eab84
00000000003eaaf8	add	x22, x20, #0x108
00000000003eaafc	ldr	x9, [x22]
00000000003eab00	sub	x8, x8, x9
00000000003eab04	asr	x23, x8, #3
00000000003eab08	add	x9, x23, #0x1
00000000003eab0c	lsr	x10, x9, #61
00000000003eab10	cbnz	x10, 0x3eac90
00000000003eab14	asr	x10, x8, #2
00000000003eab18	cmp	x10, x9
00000000003eab1c	csel	x9, x10, x9, hi
00000000003eab20	mov	x10, #0x7ffffffffffffff8
00000000003eab24	mov	x11, #0x1fffffffffffffff
00000000003eab28	cmp	x8, x10
00000000003eab2c	csel	x1, x9, x11, lo
00000000003eab30	cbz	x1, 0x3eab40
00000000003eab34	add	x0, x20, #0x118
00000000003eab38	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15CDPlasmidMarkerEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003eab3c	b	0x3eab44
00000000003eab40	mov	x0, #0x0
00000000003eab44	add	x9, x0, x23, lsl #3
00000000003eab48	add	x8, x0, x1, lsl #3
00000000003eab4c	mov	x10, x9
00000000003eab50	str	x19, [x10], #0x8
00000000003eab54	ldp	x11, x0, [x20, #0x108]
00000000003eab58	cmp	x0, x11
00000000003eab5c	b.eq	0x3eab74
00000000003eab60	ldr	x12, [x0, #-0x8]!
00000000003eab64	str	x12, [x9, #-0x8]!
00000000003eab68	cmp	x0, x11
00000000003eab6c	b.ne	0x3eab60
00000000003eab70	ldr	x0, [x22]
00000000003eab74	stp	x9, x10, [x20, #0x108]
00000000003eab78	str	x8, [x20, #0x118]
00000000003eab7c	cbz	x0, 0x3eab84
00000000003eab80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eab84	cbz	x21, 0x3eac44
00000000003eab88	mov	x0, x19
00000000003eab8c	mov	x1, x21
00000000003eab90	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
00000000003eab94	ldr	x8, [x21, #0x268]
00000000003eab98	ldr	x9, [x21, #0x270]
00000000003eab9c	cmp	x8, x9
00000000003eaba0	b.eq	0x3eabb0
00000000003eaba4	str	x19, [x8], #0x8
00000000003eaba8	str	x8, [x21, #0x268]
00000000003eabac	b	0x3eac44
00000000003eabb0	add	x22, x21, #0x260
00000000003eabb4	ldr	x9, [x22]
00000000003eabb8	sub	x8, x8, x9
00000000003eabbc	asr	x23, x8, #3
00000000003eabc0	add	x9, x23, #0x1
00000000003eabc4	lsr	x10, x9, #61
00000000003eabc8	cbnz	x10, 0x3eac90
00000000003eabcc	asr	x10, x8, #2
00000000003eabd0	cmp	x10, x9
00000000003eabd4	csel	x9, x10, x9, hi
00000000003eabd8	mov	x10, #0x7ffffffffffffff8
00000000003eabdc	mov	x11, #0x1fffffffffffffff
00000000003eabe0	cmp	x8, x10
00000000003eabe4	csel	x1, x9, x11, lo
00000000003eabe8	cbz	x1, 0x3eabf8
00000000003eabec	add	x0, x21, #0x270
00000000003eabf0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15CDPlasmidMarkerEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003eabf4	b	0x3eabfc
00000000003eabf8	mov	x0, #0x0
00000000003eabfc	add	x9, x0, x23, lsl #3
00000000003eac00	add	x8, x0, x1, lsl #3
00000000003eac04	mov	x10, x9
00000000003eac08	str	x19, [x10], #0x8
00000000003eac0c	ldr	x0, [x21, #0x268]
00000000003eac10	ldr	x11, [x21, #0x260]
00000000003eac14	cmp	x0, x11
00000000003eac18	b.eq	0x3eac30
00000000003eac1c	ldr	x12, [x0, #-0x8]!
00000000003eac20	str	x12, [x9, #-0x8]!
00000000003eac24	cmp	x0, x11
00000000003eac28	b.ne	0x3eac1c
00000000003eac2c	ldr	x0, [x22]
00000000003eac30	str	x9, [x21, #0x260]
00000000003eac34	str	x10, [x21, #0x268]
00000000003eac38	str	x8, [x21, #0x270]
00000000003eac3c	cbz	x0, 0x3eac44
00000000003eac40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eac44	ldr	x8, [x20]
00000000003eac48	ldr	x8, [x8, #0xb0]
00000000003eac4c	mov	x0, x20
00000000003eac50	blr	x8
00000000003eac54	ldr	x8, [x20]
00000000003eac58	ldr	x8, [x8, #0x1c0]
00000000003eac5c	mov	x0, x20
00000000003eac60	blr	x8
00000000003eac64	mov	x0, x19
00000000003eac68	ldp	x29, x30, [sp, #0xa0]
00000000003eac6c	ldp	x20, x19, [sp, #0x90]
00000000003eac70	ldp	x22, x21, [sp, #0x80]
00000000003eac74	ldp	x24, x23, [sp, #0x70]
00000000003eac78	ldp	d9, d8, [sp, #0x60]
00000000003eac7c	ldp	d11, d10, [sp, #0x50]
00000000003eac80	ldp	d13, d12, [sp, #0x40]
00000000003eac84	ldp	d15, d14, [sp, #0x30]
00000000003eac88	add	sp, sp, #0xb0
00000000003eac8c	ret
00000000003eac90	mov	x0, x22
00000000003eac94	bl	__ZNKSt3__16vectorIP15CDPlasmidMarkerNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003eac98	b	0x3eac9c
00000000003eac9c	mov	x20, x0
00000000003eaca0	mov	x0, x19
00000000003eaca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eaca8	mov	x0, x20
00000000003eacac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK12CDPlasmidMap8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：207 行

```asm
00000000003eb39c	sub	sp, sp, #0x70
00000000003eb3a0	stp	x26, x25, [sp, #0x20]
00000000003eb3a4	stp	x24, x23, [sp, #0x30]
00000000003eb3a8	stp	x22, x21, [sp, #0x40]
00000000003eb3ac	stp	x20, x19, [sp, #0x50]
00000000003eb3b0	stp	x29, x30, [sp, #0x60]
00000000003eb3b4	add	x29, sp, #0x60
00000000003eb3b8	mov	x20, x2
00000000003eb3bc	mov	x21, x1
00000000003eb3c0	mov	x22, x0
00000000003eb3c4	mov	w0, #0x140
00000000003eb3c8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003eb3cc	mov	x19, x0
00000000003eb3d0	ldr	w1, [x22, #0x2c]
00000000003eb3d4	bl	0x5738f8 ; symbol stub for: __ZN13CDXPlasmidMapC1Ei
00000000003eb3d8	ldr	w8, [x22, #0x28]
00000000003eb3dc	tbnz	w8, #0x1f, 0x3eb3f0
00000000003eb3e0	ldr	w9, [x19, #0xf0]
00000000003eb3e4	orr	w9, w9, #0x8
00000000003eb3e8	str	w9, [x19, #0xf0]
00000000003eb3ec	strh	w8, [x19, #0x58]
00000000003eb3f0	ldr	x8, [x22]
00000000003eb3f4	ldr	x9, [x8, #0x1f8]
00000000003eb3f8	add	x8, sp, #0x8
00000000003eb3fc	mov	x0, x22
00000000003eb400	blr	x9
00000000003eb404	mov	x8, #0x40f0000000000000
00000000003eb408	fmov	d0, x8
00000000003eb40c	ldp	d1, d2, [sp, #0x8]
00000000003eb410	fmul	d1, d1, d0
00000000003eb414	fmov	d3, #20.00000000
00000000003eb418	fdiv	d1, d1, d3
00000000003eb41c	fcvtzs	w8, d1
00000000003eb420	fmul	d1, d2, d0
00000000003eb424	fdiv	d1, d1, d3
00000000003eb428	fcvtzs	w9, d1
00000000003eb42c	bfi	x8, x9, #32, #32
00000000003eb430	ldr	w9, [x19, #0xf0]
00000000003eb434	orr	w9, w9, #0x1
00000000003eb438	str	w9, [x19, #0xf0]
00000000003eb43c	stur	x8, [x19, #0x34]
00000000003eb440	ldr	w8, [x22, #0x120]
00000000003eb444	str	w8, [x19, #0x138]
00000000003eb448	ldr	d1, [x22, #0x128]
00000000003eb44c	fmul	d0, d1, d0
00000000003eb450	fdiv	d0, d0, d3
00000000003eb454	fcvtzs	w8, d0
00000000003eb458	str	w8, [x19, #0x13c]
00000000003eb45c	mov	x0, x21
00000000003eb460	mov	x1, x20
00000000003eb464	mov	x2, x22
00000000003eb468	mov	x3, x19
00000000003eb46c	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
00000000003eb470	add	x8, sp, #0x8
00000000003eb474	add	x25, x8, #0x8
00000000003eb478	stp	xzr, xzr, [sp, #0x10]
00000000003eb47c	str	x25, [sp, #0x8]
00000000003eb480	ldr	x26, [x22, #0xf0]
00000000003eb484	ldr	x8, [x22, #0xf8]
00000000003eb488	cmp	x26, x8
00000000003eb48c	b.eq	0x3eb514
00000000003eb490	ldr	x0, [x26]
00000000003eb494	ldr	x8, [x0]
00000000003eb498	ldr	x8, [x8, #0x330]
00000000003eb49c	mov	x1, x21
00000000003eb4a0	mov	x2, x20
00000000003eb4a4	blr	x8
00000000003eb4a8	mov	x23, x0
00000000003eb4ac	ldr	x8, [x26]
00000000003eb4b0	ldr	x24, [x8, #0x260]
00000000003eb4b4	ldr	x8, [x8, #0x268]
00000000003eb4b8	cmp	x24, x8
00000000003eb4bc	b.eq	0x3eb500
00000000003eb4c0	ldr	x0, [x24]
00000000003eb4c4	ldr	x8, [x0]
00000000003eb4c8	ldr	x8, [x8, #0x330]
00000000003eb4cc	mov	x1, x21
00000000003eb4d0	mov	x2, x20
00000000003eb4d4	blr	x8
00000000003eb4d8	mov	x1, x0
00000000003eb4dc	mov	x0, x23
00000000003eb4e0	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003eb4e4	add	x0, sp, #0x8
00000000003eb4e8	mov	x1, x24
00000000003eb4ec	mov	x2, x24
00000000003eb4f0	bl	__ZNSt3__16__treeIP15CDPlasmidMarkerNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003eb4f4	add	x24, x24, #0x8
00000000003eb4f8	ldr	x8, [x26]
00000000003eb4fc	b	0x3eb4b4
00000000003eb500	mov	x0, x19
00000000003eb504	mov	x1, x23
00000000003eb508	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003eb50c	add	x26, x26, #0x8
00000000003eb510	b	0x3eb484
00000000003eb514	ldp	x23, x8, [x22, #0x108]
00000000003eb518	cmp	x23, x8
00000000003eb51c	b.eq	0x3eb59c
00000000003eb520	ldr	x12, [sp, #0x10]
00000000003eb524	ldr	x0, [x23]
00000000003eb528	cbz	x12, 0x3eb570
00000000003eb52c	mov	x13, x25
00000000003eb530	mov	x9, x12
00000000003eb534	mov	x10, x13
00000000003eb538	ldr	x11, [x12, #0x20]
00000000003eb53c	add	x12, x12, #0x8
00000000003eb540	cmp	x11, x0
00000000003eb544	csel	x12, x12, x9, lo
00000000003eb548	csel	x13, x13, x9, lo
00000000003eb54c	ldr	x12, [x12]
00000000003eb550	cbnz	x12, 0x3eb530
00000000003eb554	cmp	x13, x25
00000000003eb558	b.eq	0x3eb570
00000000003eb55c	cmp	x11, x0
00000000003eb560	csel	x9, x10, x9, lo
00000000003eb564	ldr	x9, [x9, #0x20]
00000000003eb568	cmp	x0, x9
00000000003eb56c	b.hs	0x3eb594
00000000003eb570	ldr	x8, [x0]
00000000003eb574	ldr	x8, [x8, #0x330]
00000000003eb578	mov	x1, x21
00000000003eb57c	mov	x2, x20
00000000003eb580	blr	x8
00000000003eb584	mov	x1, x0
00000000003eb588	mov	x0, x19
00000000003eb58c	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003eb590	ldr	x8, [x22, #0x110]
00000000003eb594	add	x23, x23, #0x8
00000000003eb598	b	0x3eb518
00000000003eb59c	ldr	x24, [x22, #0xb0]
00000000003eb5a0	add	x23, x22, #0xb8
00000000003eb5a4	cmp	x24, x23
00000000003eb5a8	b.eq	0x3eb608
00000000003eb5ac	ldr	x0, [x24, #0x20]
00000000003eb5b0	ldr	x8, [x0]
00000000003eb5b4	ldr	x8, [x8, #0x330]
00000000003eb5b8	mov	x1, x21
00000000003eb5bc	mov	x2, x20
00000000003eb5c0	blr	x8
00000000003eb5c4	mov	x1, x0
00000000003eb5c8	mov	x0, x19
00000000003eb5cc	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003eb5d0	ldr	x9, [x24, #0x8]
00000000003eb5d4	cbz	x9, 0x3eb5e8
00000000003eb5d8	mov	x8, x9
00000000003eb5dc	ldr	x9, [x9]
00000000003eb5e0	cbnz	x9, 0x3eb5d8
00000000003eb5e4	b	0x3eb5fc
00000000003eb5e8	ldr	x8, [x24, #0x10]
00000000003eb5ec	ldr	x9, [x8]
00000000003eb5f0	cmp	x9, x24
00000000003eb5f4	mov	x24, x8
00000000003eb5f8	b.ne	0x3eb5e8
00000000003eb5fc	mov	x24, x8
00000000003eb600	cmp	x8, x23
00000000003eb604	b.ne	0x3eb5ac
00000000003eb608	ldr	x0, [x22, #0x160]
00000000003eb60c	cbz	x0, 0x3eb630
00000000003eb610	ldr	x8, [x0]
00000000003eb614	ldr	x8, [x8, #0x330]
00000000003eb618	mov	x1, x21
00000000003eb61c	mov	x2, x20
00000000003eb620	blr	x8
00000000003eb624	mov	x1, x0
00000000003eb628	mov	x0, x19
00000000003eb62c	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003eb630	ldr	x0, [x22, #0x150]
00000000003eb634	cbz	x0, 0x3eb658
00000000003eb638	ldr	x8, [x0]
00000000003eb63c	ldr	x8, [x8, #0x330]
00000000003eb640	mov	x1, x21
00000000003eb644	mov	x2, x20
00000000003eb648	blr	x8
00000000003eb64c	mov	x1, x0
00000000003eb650	mov	x0, x19
00000000003eb654	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003eb658	ldr	x1, [sp, #0x10]
00000000003eb65c	add	x0, sp, #0x8
00000000003eb660	bl	__ZNSt3__16__treeIP15CDPlasmidMarkerNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003eb664	mov	x0, x19
00000000003eb668	ldp	x29, x30, [sp, #0x60]
00000000003eb66c	ldp	x20, x19, [sp, #0x50]
00000000003eb670	ldp	x22, x21, [sp, #0x40]
00000000003eb674	ldp	x24, x23, [sp, #0x30]
00000000003eb678	ldp	x26, x25, [sp, #0x20]
00000000003eb67c	add	sp, sp, #0x70
00000000003eb680	ret
00000000003eb684	b	0x3eb688
00000000003eb688	mov	x20, x0
00000000003eb68c	b	0x3eb6c0
00000000003eb690	mov	x20, x0
00000000003eb694	mov	x0, x19
00000000003eb698	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eb69c	b	0x3eb6d0
00000000003eb6a0	b	0x3eb6b0
00000000003eb6a4	b	0x3eb6b0
00000000003eb6a8	b	0x3eb6b0
00000000003eb6ac	b	0x3eb6b0
00000000003eb6b0	mov	x20, x0
00000000003eb6b4	ldr	x1, [sp, #0x10]
00000000003eb6b8	add	x0, sp, #0x8
00000000003eb6bc	bl	__ZNSt3__16__treeIP15CDPlasmidMarkerNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003eb6c0	ldr	x8, [x19]
00000000003eb6c4	ldr	x8, [x8, #0x48]
00000000003eb6c8	mov	x0, x19
00000000003eb6cc	blr	x8
00000000003eb6d0	mov	x0, x20
00000000003eb6d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::Validate() const`

- **符号原名**：`__ZNK12CDPlasmidMap8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：200 行

```asm
00000000003e92b0	sub	sp, sp, #0xb0
00000000003e92b4	stp	d13, d12, [sp, #0x50]
00000000003e92b8	stp	d11, d10, [sp, #0x60]
00000000003e92bc	stp	d9, d8, [sp, #0x70]
00000000003e92c0	stp	x22, x21, [sp, #0x80]
00000000003e92c4	stp	x20, x19, [sp, #0x90]
00000000003e92c8	stp	x29, x30, [sp, #0xa0]
00000000003e92cc	add	x29, sp, #0xa0
00000000003e92d0	ldrb	w8, [x0, #0x39]
00000000003e92d4	cbnz	w8, 0x3e9578
00000000003e92d8	mov	x19, x0
00000000003e92dc	ldr	x8, [x0, #0x70]
00000000003e92e0	ldr	x1, [x8, #0x8]
00000000003e92e4	add	x0, sp, #0x40
00000000003e92e8	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000003e92ec	ldr	x0, [x19, #0x150]
00000000003e92f0	cbz	x0, 0x3e9380
00000000003e92f4	ldr	x8, [x0]
00000000003e92f8	ldr	x8, [x8, #0xb0]
00000000003e92fc	blr	x8
00000000003e9300	ldr	x0, [x19, #0x150]
00000000003e9304	add	x1, x19, #0x98
00000000003e9308	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000003e930c	ldr	x0, [x19, #0x150]
00000000003e9310	ldr	d0, [x19, #0x128]
00000000003e9314	str	d0, [sp, #0x20]
00000000003e9318	stp	xzr, xzr, [sp, #0x28]
00000000003e931c	ldr	x8, [x0]
00000000003e9320	ldr	x8, [x8, #0x470]
00000000003e9324	add	x1, sp, #0x20
00000000003e9328	blr	x8
00000000003e932c	ldr	x0, [x19, #0x150]
00000000003e9330	ldr	d0, [x19, #0x128]
00000000003e9334	str	xzr, [sp, #0x20]
00000000003e9338	str	d0, [sp, #0x28]
00000000003e933c	str	xzr, [sp, #0x30]
00000000003e9340	ldr	x8, [x0]
00000000003e9344	ldr	x8, [x8, #0x478]
00000000003e9348	add	x1, sp, #0x20
00000000003e934c	blr	x8
00000000003e9350	ldr	x0, [x19, #0x150]
00000000003e9354	add	x1, x19, #0x130
00000000003e9358	ldr	x8, [x0]
00000000003e935c	ldr	x8, [x8, #0x468]
00000000003e9360	blr	x8
00000000003e9364	ldr	x0, [x19, #0x150]
00000000003e9368	ldrb	w1, [x19, #0x3b]
00000000003e936c	bl	__ZN8CDObject14SetHighlightedEb
00000000003e9370	ldr	x0, [x19, #0x150]
00000000003e9374	ldr	x8, [x0]
00000000003e9378	ldr	x8, [x8, #0xb8]
00000000003e937c	blr	x8
00000000003e9380	ldr	x0, [x19, #0x158]
00000000003e9384	cbz	x0, 0x3e9458
00000000003e9388	ldr	x8, [x0]
00000000003e938c	ldr	x8, [x8, #0xb0]
00000000003e9390	blr	x8
00000000003e9394	ldr	x0, [x19, #0x158]
00000000003e9398	add	x1, x19, #0x98
00000000003e939c	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000003e93a0	movi	d8, #0000000000000000
00000000003e93a4	ldp	d0, d9, [x19, #0x128]
00000000003e93a8	fmul	d1, d0, d8
00000000003e93ac	fadd	d10, d0, d1
00000000003e93b0	ldr	w8, [x19, #0x120]
00000000003e93b4	scvtf	d0, w8
00000000003e93b8	fdiv	d0, d8, d0
00000000003e93bc	adrp	x8, 415 ; 0x588000
00000000003e93c0	ldr	d1, [x8, #0x538]
00000000003e93c4	fmul	d0, d0, d1
00000000003e93c8	ldp	d11, d12, [x19, #0x138]
00000000003e93cc	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e93d0	fmul	d2, d10, d0
00000000003e93d4	fmadd	d2, d1, d8, d2
00000000003e93d8	fadd	d2, d9, d2
00000000003e93dc	fmul	d0, d0, d8
00000000003e93e0	fmsub	d0, d10, d1, d0
00000000003e93e4	fadd	d0, d11, d0
00000000003e93e8	fsub	d1, d2, d9
00000000003e93ec	fsub	d3, d0, d11
00000000003e93f0	fsub	d4, d12, d12
00000000003e93f4	fmov	d5, #20.00000000
00000000003e93f8	fdiv	d1, d1, d5
00000000003e93fc	fdiv	d3, d3, d5
00000000003e9400	fdiv	d4, d4, d5
00000000003e9404	ldr	x0, [x19, #0x158]
00000000003e9408	fadd	d5, d2, d1
00000000003e940c	fadd	d6, d0, d3
00000000003e9410	fadd	d7, d12, d4
00000000003e9414	stp	d5, d6, [sp, #0x20]
00000000003e9418	str	d7, [sp, #0x30]
00000000003e941c	fsub	d1, d2, d1
00000000003e9420	fsub	d0, d0, d3
00000000003e9424	fsub	d2, d12, d4
00000000003e9428	stp	d1, d0, [sp]
00000000003e942c	str	d2, [sp, #0x10]
00000000003e9430	add	x1, sp, #0x20
00000000003e9434	mov	x2, sp
00000000003e9438	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
00000000003e943c	ldr	x0, [x19, #0x158]
00000000003e9440	ldrb	w1, [x19, #0x3b]
00000000003e9444	bl	__ZN8CDObject14SetHighlightedEb
00000000003e9448	ldr	x0, [x19, #0x158]
00000000003e944c	ldr	x8, [x0]
00000000003e9450	ldr	x8, [x8, #0xb8]
00000000003e9454	blr	x8
00000000003e9458	ldr	x0, [x19, #0x160]
00000000003e945c	cbz	x0, 0x3e94b4
00000000003e9460	ldr	x8, [x0]
00000000003e9464	ldr	x8, [x8, #0xb0]
00000000003e9468	blr	x8
00000000003e946c	ldr	x0, [x19, #0x160]
00000000003e9470	add	x1, x19, #0x130
00000000003e9474	bl	__ZN6CDText16SetTitleDefaultsERKN2cs15PointTemplate3DIdEE
00000000003e9478	ldr	x20, [x19, #0x160]
00000000003e947c	ldr	x8, [x19]
00000000003e9480	ldr	x9, [x8, #0x308]
00000000003e9484	add	x8, sp, #0x20
00000000003e9488	mov	x0, x19
00000000003e948c	blr	x9
00000000003e9490	ldr	x8, [x20]
00000000003e9494	ldr	x8, [x8, #0x318]
00000000003e9498	add	x1, sp, #0x20
00000000003e949c	mov	x0, x20
00000000003e94a0	blr	x8
00000000003e94a4	ldr	x0, [x19, #0x160]
00000000003e94a8	ldr	x8, [x0]
00000000003e94ac	ldr	x8, [x8, #0xb8]
00000000003e94b0	blr	x8
00000000003e94b4	ldr	x21, [x19, #0x108]
00000000003e94b8	ldr	x8, [x19, #0x110]
00000000003e94bc	cmp	x21, x8
00000000003e94c0	b.eq	0x3e9540
00000000003e94c4	ldr	x0, [x21]
00000000003e94c8	ldr	x8, [x0]
00000000003e94cc	ldr	x8, [x8, #0xb0]
00000000003e94d0	blr	x8
00000000003e94d4	ldr	x20, [x21]
00000000003e94d8	ldr	x8, [x19]
00000000003e94dc	ldr	x9, [x8, #0x1f8]
00000000003e94e0	mov	x8, sp
00000000003e94e4	mov	x0, x19
00000000003e94e8	blr	x9
00000000003e94ec	ldr	x8, [x21]
00000000003e94f0	add	x9, x8, #0x228
00000000003e94f4	ldr	d0, [x8, #0x238]
00000000003e94f8	ldr	d1, [sp, #0x10]
00000000003e94fc	fadd	d0, d0, d1
00000000003e9500	ldr	q1, [x9]
00000000003e9504	ldr	q2, [sp]
00000000003e9508	fadd.2d	v1, v1, v2
00000000003e950c	str	q1, [sp, #0x20]
00000000003e9510	str	d0, [sp, #0x30]
00000000003e9514	ldr	x8, [x20]
00000000003e9518	ldr	x8, [x8, #0x200]
00000000003e951c	add	x1, sp, #0x20
00000000003e9520	mov	x0, x20
00000000003e9524	blr	x8
00000000003e9528	ldr	x0, [x21]
00000000003e952c	ldr	x8, [x0]
00000000003e9530	ldr	x8, [x8, #0xb8]
00000000003e9534	blr	x8
00000000003e9538	add	x21, x21, #0x8
00000000003e953c	b	0x3e94b8
00000000003e9540	ldr	x20, [x19, #0xf0]
00000000003e9544	ldr	x8, [x19, #0xf8]
00000000003e9548	cmp	x20, x8
00000000003e954c	b.eq	0x3e9568
00000000003e9550	ldr	x0, [x20]
00000000003e9554	movi	d0, #0000000000000000
00000000003e9558	mov	w1, #0x0
00000000003e955c	bl	__ZN15CDPlasmidRegion6UpdateEbd
00000000003e9560	add	x20, x20, #0x8
00000000003e9564	b	0x3e9544
00000000003e9568	mov	x0, x19
00000000003e956c	bl	__ZNK8CDObject8ValidateEv
00000000003e9570	add	x0, sp, #0x40
00000000003e9574	bl	__ZN12UndoDisablerD1Ev
00000000003e9578	ldp	x29, x30, [sp, #0xa0]
00000000003e957c	ldp	x20, x19, [sp, #0x90]
00000000003e9580	ldp	x22, x21, [sp, #0x80]
00000000003e9584	ldp	d9, d8, [sp, #0x70]
00000000003e9588	ldp	d11, d10, [sp, #0x60]
00000000003e958c	ldp	d13, d12, [sp, #0x50]
00000000003e9590	add	sp, sp, #0xb0
00000000003e9594	ret
00000000003e9598	b	0x3e95bc
00000000003e959c	b	0x3e95bc
00000000003e95a0	b	0x3e95bc
00000000003e95a4	b	0x3e95bc
00000000003e95a8	b	0x3e95bc
00000000003e95ac	b	0x3e95bc
00000000003e95b0	b	0x3e95bc
00000000003e95b4	b	0x3e95bc
00000000003e95b8	b	0x3e95bc
00000000003e95bc	mov	x19, x0
00000000003e95c0	add	x0, sp, #0x40
00000000003e95c4	bl	__ZN12UndoDisablerD1Ev
00000000003e95c8	mov	x0, x19
00000000003e95cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::OnMouseClick(cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN12CDPlasmidMap12OnMouseClickERKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：168 行

```asm
00000000003e9b9c	sub	sp, sp, #0x50
00000000003e9ba0	stp	x22, x21, [sp, #0x20]
00000000003e9ba4	stp	x20, x19, [sp, #0x30]
00000000003e9ba8	stp	x29, x30, [sp, #0x40]
00000000003e9bac	add	x29, sp, #0x40
00000000003e9bb0	mov	x21, x1
00000000003e9bb4	mov	x19, x0
00000000003e9bb8	mov	w0, #0x30
00000000003e9bbc	bl	__Z18IsFeatureAvailable7Feature
00000000003e9bc0	cbz	w0, 0x3e9dac
00000000003e9bc4	ldr	x8, [x19]
00000000003e9bc8	ldr	x8, [x8, #0x2c0]
00000000003e9bcc	mov	x0, x19
00000000003e9bd0	mov	x1, x21
00000000003e9bd4	blr	x8
00000000003e9bd8	cmn	w0, #0x1
00000000003e9bdc	b.eq	0x3e9dac
00000000003e9be0	mov	x20, x0
00000000003e9be4	ldp	x8, x9, [x19, #0x108]
00000000003e9be8	cmp	x8, x9
00000000003e9bec	b.eq	0x3e9c10
00000000003e9bf0	mov	x10, x8
00000000003e9bf4	ldr	x11, [x10]
00000000003e9bf8	ldr	w11, [x11, #0x2c]
00000000003e9bfc	cmp	w11, w20
00000000003e9c00	b.eq	0x3e9c4c
00000000003e9c04	add	x10, x10, #0x8
00000000003e9c08	cmp	x10, x9
00000000003e9c0c	b.ne	0x3e9bf4
00000000003e9c10	ldp	x8, x9, [x19, #0xf0]
00000000003e9c14	cmp	x8, x9
00000000003e9c18	b.eq	0x3e9dac
00000000003e9c1c	mov	x10, x8
00000000003e9c20	ldr	x11, [x10]
00000000003e9c24	ldr	w11, [x11, #0x2c]
00000000003e9c28	cmp	w11, w20
00000000003e9c2c	b.eq	0x3e9c60
00000000003e9c30	add	x10, x10, #0x8
00000000003e9c34	cmp	x10, x9
00000000003e9c38	b.ne	0x3e9c20
00000000003e9c3c	b	0x3e9dac
00000000003e9c40	add	x8, x8, #0x8
00000000003e9c44	cmp	x8, x9
00000000003e9c48	b.eq	0x3e9cdc
00000000003e9c4c	ldr	x0, [x8]
00000000003e9c50	ldr	w10, [x0, #0x2c]
00000000003e9c54	cmp	w10, w20
00000000003e9c58	b.ne	0x3e9c40
00000000003e9c5c	b	0x3e9ce0
00000000003e9c60	ldr	x21, [x8]
00000000003e9c64	ldr	w9, [x21, #0x2c]
00000000003e9c68	cmp	w9, w20
00000000003e9c6c	b.eq	0x3e9c84
00000000003e9c70	add	x8, x8, #0x8
00000000003e9c74	ldr	x21, [x8], #0x8
00000000003e9c78	ldr	w9, [x21, #0x2c]
00000000003e9c7c	cmp	w9, w20
00000000003e9c80	b.ne	0x3e9c74
00000000003e9c84	ldr	x8, [x21]
00000000003e9c88	ldr	x8, [x8, #0xb0]
00000000003e9c8c	mov	x0, x21
00000000003e9c90	blr	x8
00000000003e9c94	ldr	d0, [x21, #0x168]
00000000003e9c98	fcmp	d0, #0.0
00000000003e9c9c	b.eq	0x3e9e0c
00000000003e9ca0	ldr	w8, [x21, #0x150]
00000000003e9ca4	sub	w9, w8, #0x2
00000000003e9ca8	cmp	w9, #0x2
00000000003e9cac	b.hi	0x3e9dc0
00000000003e9cb0	ldr	w8, [x21, #0x154]
00000000003e9cb4	sub	w8, w8, #0x2
00000000003e9cb8	cmp	w8, #0x3
00000000003e9cbc	b.lo	0x3e9e0c
00000000003e9cc0	mov	x0, x21
00000000003e9cc4	mov	w1, #0x2
00000000003e9cc8	bl	__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition
00000000003e9ccc	mov	x0, x21
00000000003e9cd0	mov	w1, #0x1
00000000003e9cd4	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
00000000003e9cd8	b	0x3e9e0c
00000000003e9cdc	mov	x0, #0x0
00000000003e9ce0	mov	x8, sp
00000000003e9ce4	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e9ce8	ldr	d1, [x21]
00000000003e9cec	ldr	d2, [sp, #0x8]
00000000003e9cf0	adrp	x8, 415 ; 0x588000
00000000003e9cf4	ldr	d0, [x8, #0x3a0]
00000000003e9cf8	fadd	d3, d1, d0
00000000003e9cfc	fcmp	d2, d3
00000000003e9d00	b.hi	0x3e9dac
00000000003e9d04	ldr	d2, [sp, #0x18]
00000000003e9d08	fadd	d2, d2, d0
00000000003e9d0c	fcmp	d2, d1
00000000003e9d10	b.le	0x3e9dac
00000000003e9d14	ldr	d1, [x21, #0x8]
00000000003e9d18	ldr	d2, [sp]
00000000003e9d1c	fadd	d3, d1, d0
00000000003e9d20	fcmp	d2, d3
00000000003e9d24	b.hi	0x3e9dac
00000000003e9d28	ldr	d2, [sp, #0x10]
00000000003e9d2c	fadd	d0, d2, d0
00000000003e9d30	fcmp	d0, d1
00000000003e9d34	b.le	0x3e9dac
00000000003e9d38	ldr	x8, [x19, #0x108]
00000000003e9d3c	ldr	x0, [x8]
00000000003e9d40	ldr	w9, [x0, #0x2c]
00000000003e9d44	cmp	w9, w20
00000000003e9d48	b.eq	0x3e9d60
00000000003e9d4c	add	x8, x8, #0x8
00000000003e9d50	ldr	x0, [x8], #0x8
00000000003e9d54	ldr	w9, [x0, #0x2c]
00000000003e9d58	cmp	w9, w20
00000000003e9d5c	b.ne	0x3e9d50
00000000003e9d60	mov	w8, #0x1
00000000003e9d64	strb	w8, [sp]
00000000003e9d68	ldr	x8, [x0]
00000000003e9d6c	ldr	x8, [x8, #0x498]
00000000003e9d70	mov	x1, sp
00000000003e9d74	blr	x8
00000000003e9d78	ldr	x8, [x19, #0x108]
00000000003e9d7c	ldr	x0, [x8]
00000000003e9d80	ldr	w9, [x0, #0x2c]
00000000003e9d84	cmp	w9, w20
00000000003e9d88	b.eq	0x3e9da0
00000000003e9d8c	add	x8, x8, #0x8
00000000003e9d90	ldr	x0, [x8], #0x8
00000000003e9d94	ldr	w9, [x0, #0x2c]
00000000003e9d98	cmp	w9, w20
00000000003e9d9c	b.ne	0x3e9d90
00000000003e9da0	ldr	x8, [x0]
00000000003e9da4	ldr	x8, [x8, #0x320]
00000000003e9da8	blr	x8
00000000003e9dac	ldp	x29, x30, [sp, #0x40]
00000000003e9db0	ldp	x20, x19, [sp, #0x30]
00000000003e9db4	ldp	x22, x21, [sp, #0x20]
00000000003e9db8	add	sp, sp, #0x50
00000000003e9dbc	ret
00000000003e9dc0	cmp	w8, #0x1
00000000003e9dc4	ldr	w9, [x21, #0x154]
00000000003e9dc8	ccmp	w9, #0x1, #0x0, eq
00000000003e9dcc	cset	w8, ne
00000000003e9dd0	sub	w10, w9, #0x3
00000000003e9dd4	cmp	w10, #0x2
00000000003e9dd8	cset	w10, lo
00000000003e9ddc	and	w10, w8, w10
00000000003e9de0	cmp	w9, #0x2
00000000003e9de4	cset	w9, eq
00000000003e9de8	tbnz	w10, #0x0, 0x3e9df4
00000000003e9dec	and	w8, w8, w9
00000000003e9df0	cbz	w8, 0x3e9e0c
00000000003e9df4	mov	x0, x21
00000000003e9df8	mov	w1, #0x2
00000000003e9dfc	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
00000000003e9e00	mov	x0, x21
00000000003e9e04	mov	w1, #0x1
00000000003e9e08	bl	__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition
00000000003e9e0c	ldr	x8, [x19]
00000000003e9e10	ldr	x8, [x8, #0xb0]
00000000003e9e14	mov	x0, x19
00000000003e9e18	blr	x8
00000000003e9e1c	ldr	x8, [x19]
00000000003e9e20	ldr	x1, [x8, #0x1c0]
00000000003e9e24	mov	x0, x19
00000000003e9e28	ldp	x29, x30, [sp, #0x40]
00000000003e9e2c	ldp	x20, x19, [sp, #0x30]
00000000003e9e30	ldp	x22, x21, [sp, #0x20]
00000000003e9e34	add	sp, sp, #0x50
00000000003e9e38	br	x1
```

### `CDPlasmidMap::AddPlasmidRegion(int, int, double)`

- **符号原名**：`__ZN12CDPlasmidMap16AddPlasmidRegionEiid`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：168 行

```asm
00000000003ea2d8	stp	d9, d8, [sp, #-0x50]!
00000000003ea2dc	stp	x24, x23, [sp, #0x10]
00000000003ea2e0	stp	x22, x21, [sp, #0x20]
00000000003ea2e4	stp	x20, x19, [sp, #0x30]
00000000003ea2e8	stp	x29, x30, [sp, #0x40]
00000000003ea2ec	add	x29, sp, #0x40
00000000003ea2f0	mov	x19, #0x0
00000000003ea2f4	cmp	w2, #0x1
00000000003ea2f8	b.lt	0x3ea53c
00000000003ea2fc	mov	x22, x1
00000000003ea300	cmp	w1, #0x1
00000000003ea304	b.lt	0x3ea53c
00000000003ea308	mov	x21, x2
00000000003ea30c	cmp	w22, w2
00000000003ea310	b.ge	0x3ea53c
00000000003ea314	mov	x20, x0
00000000003ea318	ldr	w8, [x0, #0x120]
00000000003ea31c	cmp	w8, w22
00000000003ea320	ccmp	w8, w21, #0x8, ge
00000000003ea324	b.ge	0x3ea330
00000000003ea328	mov	x19, #0x0
00000000003ea32c	b	0x3ea53c
00000000003ea330	fmov	d8, d0
00000000003ea334	mov	w0, #0x40
00000000003ea338	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ea33c	mov	x19, x0
00000000003ea340	mov	x1, x20
00000000003ea344	mov	w2, #0x1
00000000003ea348	bl	__ZN26UndoAddRemovePlasmidRegionC2EP12CDPlasmidMapb
00000000003ea34c	ldr	x8, [x20]
00000000003ea350	ldr	x8, [x8, #0x1c8]
00000000003ea354	mov	x0, x20
00000000003ea358	mov	x1, x19
00000000003ea35c	mov	w2, #0x1
00000000003ea360	blr	x8
00000000003ea364	mov	w0, #0x278
00000000003ea368	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ea36c	mov	x19, x0
00000000003ea370	ldr	x1, [x20, #0x70]
00000000003ea374	ldr	w8, [x20, #0x168]
00000000003ea378	add	w23, w8, #0x1
00000000003ea37c	str	w23, [x20, #0x168]
00000000003ea380	bl	__ZN7CDArrowC2EPK4Page
00000000003ea384	adrp	x8, 699 ; 0x6a5000
00000000003ea388	add	x8, x8, #0x9b0
00000000003ea38c	str	x8, [x19]
00000000003ea390	str	xzr, [x19, #0x240]
00000000003ea394	str	xzr, [x19, #0x250]
00000000003ea398	str	xzr, [x19, #0x248]
00000000003ea39c	str	x20, [x19, #0x258]
00000000003ea3a0	str	xzr, [x19, #0x260]
00000000003ea3a4	str	xzr, [x19, #0x270]
00000000003ea3a8	str	xzr, [x19, #0x268]
00000000003ea3ac	add	x1, x20, #0x98
00000000003ea3b0	str	w23, [x19, #0x2c]
00000000003ea3b4	mov	x0, x19
00000000003ea3b8	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000003ea3bc	ldr	w8, [x19, #0x240]
00000000003ea3c0	cmp	w8, w22
00000000003ea3c4	b.eq	0x3ea3dc
00000000003ea3c8	str	w22, [x19, #0x240]
00000000003ea3cc	ldr	x0, [x19, #0x258]
00000000003ea3d0	ldr	x8, [x0]
00000000003ea3d4	ldr	x8, [x8, #0xb0]
00000000003ea3d8	blr	x8
00000000003ea3dc	ldr	w8, [x19, #0x244]
00000000003ea3e0	cmp	w8, w21
00000000003ea3e4	b.eq	0x3ea3fc
00000000003ea3e8	str	w21, [x19, #0x244]
00000000003ea3ec	ldr	x0, [x19, #0x258]
00000000003ea3f0	ldr	x8, [x0]
00000000003ea3f4	ldr	x8, [x8, #0xb0]
00000000003ea3f8	blr	x8
00000000003ea3fc	ldr	d0, [x19, #0x248]
00000000003ea400	fcmp	d0, d8
00000000003ea404	b.eq	0x3ea41c
00000000003ea408	str	d8, [x19, #0x248]
00000000003ea40c	ldr	x0, [x19, #0x258]
00000000003ea410	ldr	x8, [x0]
00000000003ea414	ldr	x8, [x8, #0xb0]
00000000003ea418	blr	x8
00000000003ea41c	mov	x0, x19
00000000003ea420	mov	w1, #0xb
00000000003ea424	bl	__ZN7CDArrow12ApplySubtypeE9ArrowType
00000000003ea428	mov	x0, x19
00000000003ea42c	mov	w1, #0x1
00000000003ea430	bl	__ZN7CDArrow8SetFadedEb
00000000003ea434	mov	x0, x19
00000000003ea438	mov	w1, #0x2
00000000003ea43c	bl	__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition
00000000003ea440	mov	x0, x19
00000000003ea444	mov	w1, #0x1
00000000003ea448	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
00000000003ea44c	movi	d0, #0000000000000000
00000000003ea450	mov	x0, x19
00000000003ea454	mov	w1, #0x1
00000000003ea458	bl	__ZN15CDPlasmidRegion6UpdateEbd
00000000003ea45c	mov	x0, x19
00000000003ea460	mov	x1, x20
00000000003ea464	bl	__ZN8CDObject9SetParentEPS_
00000000003ea468	ldr	x8, [x19]
00000000003ea46c	ldr	x8, [x8, #0x1c0]
00000000003ea470	mov	x0, x19
00000000003ea474	blr	x8
00000000003ea478	ldp	x8, x9, [x20, #0xf8]
00000000003ea47c	cmp	x8, x9
00000000003ea480	b.eq	0x3ea490
00000000003ea484	str	x19, [x8], #0x8
00000000003ea488	str	x8, [x20, #0xf8]
00000000003ea48c	b	0x3ea51c
00000000003ea490	add	x21, x20, #0xf0
00000000003ea494	ldr	x9, [x21]
00000000003ea498	sub	x8, x8, x9
00000000003ea49c	asr	x22, x8, #3
00000000003ea4a0	add	x9, x22, #0x1
00000000003ea4a4	lsr	x10, x9, #61
00000000003ea4a8	cbnz	x10, 0x3ea558
00000000003ea4ac	asr	x10, x8, #2
00000000003ea4b0	cmp	x10, x9
00000000003ea4b4	csel	x9, x10, x9, hi
00000000003ea4b8	mov	x10, #0x7ffffffffffffff8
00000000003ea4bc	mov	x11, #0x1fffffffffffffff
00000000003ea4c0	cmp	x8, x10
00000000003ea4c4	csel	x1, x9, x11, lo
00000000003ea4c8	cbz	x1, 0x3ea4d8
00000000003ea4cc	add	x0, x20, #0x100
00000000003ea4d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15CDPlasmidRegionEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003ea4d4	b	0x3ea4dc
00000000003ea4d8	mov	x0, #0x0
00000000003ea4dc	add	x9, x0, x22, lsl #3
00000000003ea4e0	add	x8, x0, x1, lsl #3
00000000003ea4e4	mov	x10, x9
00000000003ea4e8	str	x19, [x10], #0x8
00000000003ea4ec	ldp	x11, x0, [x20, #0xf0]
00000000003ea4f0	cmp	x0, x11
00000000003ea4f4	b.eq	0x3ea50c
00000000003ea4f8	ldr	x12, [x0, #-0x8]!
00000000003ea4fc	str	x12, [x9, #-0x8]!
00000000003ea500	cmp	x0, x11
00000000003ea504	b.ne	0x3ea4f8
00000000003ea508	ldr	x0, [x21]
00000000003ea50c	stp	x9, x10, [x20, #0xf0]
00000000003ea510	str	x8, [x20, #0x100]
00000000003ea514	cbz	x0, 0x3ea51c
00000000003ea518	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ea51c	ldr	x8, [x20]
00000000003ea520	ldr	x8, [x8, #0xb8]
00000000003ea524	mov	x0, x20
00000000003ea528	blr	x8
00000000003ea52c	ldr	x8, [x20]
00000000003ea530	ldr	x8, [x8, #0x1c0]
00000000003ea534	mov	x0, x20
00000000003ea538	blr	x8
00000000003ea53c	mov	x0, x19
00000000003ea540	ldp	x29, x30, [sp, #0x40]
00000000003ea544	ldp	x20, x19, [sp, #0x30]
00000000003ea548	ldp	x22, x21, [sp, #0x20]
00000000003ea54c	ldp	x24, x23, [sp, #0x10]
00000000003ea550	ldp	d9, d8, [sp], #0x50
00000000003ea554	ret
00000000003ea558	mov	x0, x21
00000000003ea55c	bl	__ZNKSt3__16vectorIP15CDPlasmidRegionNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003ea560	b	0x3ea564
00000000003ea564	mov	x20, x0
00000000003ea568	mov	x0, x19
00000000003ea56c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ea570	mov	x0, x20
00000000003ea574	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::DeleteMarker(CDPlasmidMarker*)`

- **符号原名**：`__ZN12CDPlasmidMap12DeleteMarkerEP15CDPlasmidMarker`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：154 行

```asm
00000000003e763c	sub	sp, sp, #0x70
00000000003e7640	stp	d9, d8, [sp, #0x20]
00000000003e7644	stp	x24, x23, [sp, #0x30]
00000000003e7648	stp	x22, x21, [sp, #0x40]
00000000003e764c	stp	x20, x19, [sp, #0x50]
00000000003e7650	stp	x29, x30, [sp, #0x60]
00000000003e7654	add	x29, sp, #0x60
00000000003e7658	mov	x20, x1
00000000003e765c	mov	x19, x0
00000000003e7660	ldr	x0, [x0, #0x70]
00000000003e7664	mov	w1, #0x0
00000000003e7668	bl	__ZN4Page10EndEditingEb
00000000003e766c	ldr	x8, [x19]
00000000003e7670	ldr	x8, [x8, #0x1c0]
00000000003e7674	mov	x0, x19
00000000003e7678	blr	x8
00000000003e767c	ldp	x21, x8, [x19, #0x108]
00000000003e7680	cmp	x21, x8
00000000003e7684	b.eq	0x3e76a4
00000000003e7688	ldr	x9, [x21]
00000000003e768c	cmp	x9, x20
00000000003e7690	b.eq	0x3e76a4
00000000003e7694	add	x21, x21, #0x8
00000000003e7698	cmp	x21, x8
00000000003e769c	b.ne	0x3e7688
00000000003e76a0	mov	x21, x8
00000000003e76a4	cmp	x21, x8
00000000003e76a8	b.eq	0x3e7870
00000000003e76ac	ldr	x8, [x21]
00000000003e76b0	ldr	x0, [x8, #0x2a0]
00000000003e76b4	cbz	x0, 0x3e7768
00000000003e76b8	adrp	x1, 684 ; 0x693000
00000000003e76bc	add	x1, x1, #0x818
00000000003e76c0	adrp	x2, 703 ; 0x6a6000
00000000003e76c4	add	x2, x2, #0x358
00000000003e76c8	mov	x3, #0x0
00000000003e76cc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003e76d0	cbz	x0, 0x3e7768
00000000003e76d4	mov	x22, x0
00000000003e76d8	ldr	x23, [x0, #0x260]
00000000003e76dc	ldr	x8, [x0, #0x268]
00000000003e76e0	cmp	x23, x8
00000000003e76e4	b.eq	0x3e7704
00000000003e76e8	ldr	x9, [x23]
00000000003e76ec	cmp	x9, x20
00000000003e76f0	b.eq	0x3e7704
00000000003e76f4	add	x23, x23, #0x8
00000000003e76f8	cmp	x23, x8
00000000003e76fc	b.ne	0x3e76e8
00000000003e7700	mov	x23, x8
00000000003e7704	cmp	x23, x8
00000000003e7708	b.eq	0x3e7768
00000000003e770c	mov	w0, #0x60
00000000003e7710	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e7714	mov	x24, x0
00000000003e7718	mov	x1, x19
00000000003e771c	mov	x2, x22
00000000003e7720	mov	w3, #0x0
00000000003e7724	bl	__ZN26UndoAddRemovePlasmidMarkerC2EP12CDPlasmidMapP15CDPlasmidRegionb
00000000003e7728	ldr	x8, [x19]
00000000003e772c	ldr	x8, [x8, #0x1c8]
00000000003e7730	mov	x0, x19
00000000003e7734	mov	x1, x24
00000000003e7738	mov	w2, #0x1
00000000003e773c	blr	x8
00000000003e7740	add	x1, x23, #0x8
00000000003e7744	ldr	x8, [x22, #0x268]
00000000003e7748	subs	x24, x8, x1
00000000003e774c	b.eq	0x3e775c
00000000003e7750	mov	x0, x23
00000000003e7754	mov	x2, x24
00000000003e7758	bl	0x575e9c ; symbol stub for: _memmove
00000000003e775c	add	x8, x23, x24
00000000003e7760	str	x8, [x22, #0x268]
00000000003e7764	b	0x3e779c
00000000003e7768	mov	w0, #0x60
00000000003e776c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e7770	mov	x24, x0
00000000003e7774	mov	x1, x19
00000000003e7778	mov	x2, #0x0
00000000003e777c	mov	w3, #0x0
00000000003e7780	bl	__ZN26UndoAddRemovePlasmidMarkerC2EP12CDPlasmidMapP15CDPlasmidRegionb
00000000003e7784	ldr	x8, [x19]
00000000003e7788	ldr	x8, [x8, #0x1c8]
00000000003e778c	mov	x0, x19
00000000003e7790	mov	x1, x24
00000000003e7794	mov	w2, #0x1
00000000003e7798	blr	x8
00000000003e779c	ldr	x8, [x19]
00000000003e77a0	ldr	x9, [x8, #0x1d0]
00000000003e77a4	mov	x8, sp
00000000003e77a8	mov	x0, x19
00000000003e77ac	blr	x9
00000000003e77b0	add	x1, x21, #0x8
00000000003e77b4	ldr	x8, [x19, #0x110]
00000000003e77b8	subs	x22, x8, x1
00000000003e77bc	b.eq	0x3e77cc
00000000003e77c0	mov	x0, x21
00000000003e77c4	mov	x2, x22
00000000003e77c8	bl	0x575e9c ; symbol stub for: _memmove
00000000003e77cc	add	x8, x21, x22
00000000003e77d0	str	x8, [x19, #0x110]
00000000003e77d4	ldr	x8, [x20]
00000000003e77d8	ldr	x8, [x8, #0x270]
00000000003e77dc	mov	x0, x20
00000000003e77e0	blr	x8
00000000003e77e4	ldr	x8, [x19]
00000000003e77e8	ldr	x8, [x8, #0xb0]
00000000003e77ec	mov	x0, x19
00000000003e77f0	blr	x8
00000000003e77f4	ldr	x8, [x19]
00000000003e77f8	ldr	x8, [x8, #0x1c0]
00000000003e77fc	mov	x0, x19
00000000003e7800	blr	x8
00000000003e7804	ldr	x20, [x19, #0x70]
00000000003e7808	ldr	x22, [x20, #0x2b0]
00000000003e780c	adrp	x21, 558 ; 0x615000
00000000003e7810	add	x21, x21, #0x2ed ; literal pool for: "tolerance"
00000000003e7814	mov	x0, x21
00000000003e7818	bl	__Z14GetPrefIntegerPKc
00000000003e781c	scvtf	d0, w0
00000000003e7820	ldr	d1, [x22, #0x8]
00000000003e7824	fmul	d8, d1, d0
00000000003e7828	ldr	x8, [x19, #0x70]
00000000003e782c	ldr	x19, [x8, #0x2b0]
00000000003e7830	mov	x0, x21
00000000003e7834	bl	__Z14GetPrefIntegerPKc
00000000003e7838	scvtf	d0, w0
00000000003e783c	ldr	d1, [x19, #0x8]
00000000003e7840	fmul	d0, d1, d0
00000000003e7844	ldp	d2, d1, [sp]
00000000003e7848	fsub	d1, d1, d8
00000000003e784c	fsub	d2, d2, d0
00000000003e7850	stp	d2, d1, [sp]
00000000003e7854	ldp	d2, d1, [sp, #0x10]
00000000003e7858	fadd	d1, d8, d1
00000000003e785c	fadd	d0, d0, d2
00000000003e7860	stp	d0, d1, [sp, #0x10]
00000000003e7864	mov	x1, sp
00000000003e7868	mov	x0, x20
00000000003e786c	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000003e7870	ldp	x29, x30, [sp, #0x60]
00000000003e7874	ldp	x20, x19, [sp, #0x50]
00000000003e7878	ldp	x22, x21, [sp, #0x40]
00000000003e787c	ldp	x24, x23, [sp, #0x30]
00000000003e7880	ldp	d9, d8, [sp, #0x20]
00000000003e7884	add	sp, sp, #0x70
00000000003e7888	ret
00000000003e788c	b	0x3e7890
00000000003e7890	mov	x19, x0
00000000003e7894	mov	x0, x24
00000000003e7898	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e789c	mov	x0, x19
00000000003e78a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::SetColor(CDColor const&)`

- **符号原名**：`__ZN12CDPlasmidMap8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：127 行

```asm
00000000003e9980	sub	sp, sp, #0x40
00000000003e9984	stp	x22, x21, [sp, #0x10]
00000000003e9988	stp	x20, x19, [sp, #0x20]
00000000003e998c	stp	x29, x30, [sp, #0x30]
00000000003e9990	add	x29, sp, #0x30
00000000003e9994	mov	x20, x1
00000000003e9998	mov	x19, x0
00000000003e999c	bl	__ZNK8CDObject9IsUndoingEv
00000000003e99a0	tbnz	w0, #0x0, 0x3e9ab4
00000000003e99a4	ldr	x8, [x19]
00000000003e99a8	ldr	x8, [x8, #0xd8]
00000000003e99ac	mov	x0, x19
00000000003e99b0	blr	x8
00000000003e99b4	ldr	x8, [x0, #0x10]
00000000003e99b8	cbz	x8, 0x3e9ab4
00000000003e99bc	ldr	x8, [x19]
00000000003e99c0	ldr	x8, [x8, #0xd8]
00000000003e99c4	mov	x0, x19
00000000003e99c8	blr	x8
00000000003e99cc	ldr	x21, [x0]
00000000003e99d0	ldr	x8, [x19]
00000000003e99d4	ldr	x8, [x8, #0xd8]
00000000003e99d8	mov	x0, x19
00000000003e99dc	blr	x8
00000000003e99e0	add	x8, x0, #0x8
00000000003e99e4	cmp	x21, x8
00000000003e99e8	b.eq	0x3e9b10
00000000003e99ec	ldp	x22, x8, [x19, #0x108]
00000000003e99f0	cmp	x22, x8
00000000003e99f4	b.eq	0x3e9a28
00000000003e99f8	ldr	x0, [x22]
00000000003e99fc	ldr	w9, [x0, #0x2c]
00000000003e9a00	ldr	w10, [x21, #0x1c]
00000000003e9a04	cmp	w9, w10
00000000003e9a08	b.ne	0x3e9a20
00000000003e9a0c	ldr	x8, [x0]
00000000003e9a10	ldr	x8, [x8, #0x318]
00000000003e9a14	mov	x1, x20
00000000003e9a18	blr	x8
00000000003e9a1c	ldr	x8, [x19, #0x110]
00000000003e9a20	add	x22, x22, #0x8
00000000003e9a24	b	0x3e99f0
00000000003e9a28	ldp	x22, x8, [x19, #0xf0]
00000000003e9a2c	cmp	x22, x8
00000000003e9a30	b.eq	0x3e9a64
00000000003e9a34	ldr	x0, [x22]
00000000003e9a38	ldr	w9, [x0, #0x2c]
00000000003e9a3c	ldr	w10, [x21, #0x1c]
00000000003e9a40	cmp	w9, w10
00000000003e9a44	b.ne	0x3e9a5c
00000000003e9a48	ldr	x8, [x0]
00000000003e9a4c	ldr	x8, [x8, #0x318]
00000000003e9a50	mov	x1, x20
00000000003e9a54	blr	x8
00000000003e9a58	ldr	x8, [x19, #0xf8]
00000000003e9a5c	add	x22, x22, #0x8
00000000003e9a60	b	0x3e9a2c
00000000003e9a64	ldr	x8, [x21, #0x8]
00000000003e9a68	cbz	x8, 0x3e9a7c
00000000003e9a6c	mov	x22, x8
00000000003e9a70	ldr	x8, [x8]
00000000003e9a74	cbnz	x8, 0x3e9a6c
00000000003e9a78	b	0x3e9a90
00000000003e9a7c	ldr	x22, [x21, #0x10]
00000000003e9a80	ldr	x8, [x22]
00000000003e9a84	cmp	x8, x21
00000000003e9a88	mov	x21, x22
00000000003e9a8c	b.ne	0x3e9a7c
00000000003e9a90	ldr	x8, [x19]
00000000003e9a94	ldr	x8, [x8, #0xd8]
00000000003e9a98	mov	x0, x19
00000000003e9a9c	blr	x8
00000000003e9aa0	add	x8, x0, #0x8
00000000003e9aa4	mov	x21, x22
00000000003e9aa8	cmp	x22, x8
00000000003e9aac	b.ne	0x3e99ec
00000000003e9ab0	b	0x3e9b10
00000000003e9ab4	ldr	x21, [x19, #0x108]
00000000003e9ab8	ldr	x8, [x19, #0x110]
00000000003e9abc	cmp	x21, x8
00000000003e9ac0	b.eq	0x3e9adc
00000000003e9ac4	ldr	x0, [x21], #0x8
00000000003e9ac8	ldr	x8, [x0]
00000000003e9acc	ldr	x8, [x8, #0x318]
00000000003e9ad0	mov	x1, x20
00000000003e9ad4	blr	x8
00000000003e9ad8	b	0x3e9ab8
00000000003e9adc	ldr	x21, [x19, #0xf0]
00000000003e9ae0	ldr	x8, [x19, #0xf8]
00000000003e9ae4	cmp	x21, x8
00000000003e9ae8	b.eq	0x3e9b04
00000000003e9aec	ldr	x0, [x21], #0x8
00000000003e9af0	ldr	x8, [x0]
00000000003e9af4	ldr	x8, [x8, #0x318]
00000000003e9af8	mov	x1, x20
00000000003e9afc	blr	x8
00000000003e9b00	b	0x3e9ae0
00000000003e9b04	mov	x0, x19
00000000003e9b08	mov	x1, x20
00000000003e9b0c	bl	__ZN8CDObject8SetColorERK7CDColor
00000000003e9b10	ldr	x8, [x19, #0x70]
00000000003e9b14	add	x0, x8, #0xc8
00000000003e9b18	str	x19, [sp, #0x8]
00000000003e9b1c	add	x1, sp, #0x8
00000000003e9b20	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000003e9b24	ldr	x8, [x19, #0x70]
00000000003e9b28	add	x8, x8, #0xd0
00000000003e9b2c	cmp	x8, x0
00000000003e9b30	b.eq	0x3e9b68
00000000003e9b34	ldr	x8, [x19]
00000000003e9b38	ldr	x8, [x8, #0x1c0]
00000000003e9b3c	mov	x0, x19
00000000003e9b40	blr	x8
00000000003e9b44	ldr	x8, [x19, #0x70]
00000000003e9b48	add	x0, x8, #0x518
00000000003e9b4c	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
00000000003e9b50	ldr	x8, [x19, #0x70]
00000000003e9b54	add	x0, x8, #0x2b8
00000000003e9b58	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
00000000003e9b5c	ldr	x8, [x19, #0x70]
00000000003e9b60	add	x0, x8, #0x760
00000000003e9b64	bl	__ZNK13CdStatusStyle10InvalidateEv
00000000003e9b68	ldp	x29, x30, [sp, #0x30]
00000000003e9b6c	ldp	x20, x19, [sp, #0x20]
00000000003e9b70	ldp	x22, x21, [sp, #0x10]
00000000003e9b74	add	sp, sp, #0x40
00000000003e9b78	ret
```

### `CDPlasmidMap::SetNumberBasePairs(int)`

- **符号原名**：`__ZN12CDPlasmidMap18SetNumberBasePairsEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
00000000003e7b18	sub	sp, sp, #0x160
00000000003e7b1c	stp	x24, x23, [sp, #0x120]
00000000003e7b20	stp	x22, x21, [sp, #0x130]
00000000003e7b24	stp	x20, x19, [sp, #0x140]
00000000003e7b28	stp	x29, x30, [sp, #0x150]
00000000003e7b2c	add	x29, sp, #0x150
00000000003e7b30	mov	x19, x0
00000000003e7b34	cmp	w1, #0x1
00000000003e7b38	csinc	w20, w1, wzr, gt
00000000003e7b3c	ldr	w8, [x0, #0x120]
00000000003e7b40	cmp	w8, w20
00000000003e7b44	b.ne	0x3e7b50
00000000003e7b48	ldr	x8, [x19, #0x160]
00000000003e7b4c	cbnz	x8, 0x3e7cb4
00000000003e7b50	add	x21, sp, #0x18
00000000003e7b54	add	x0, sp, #0x18
00000000003e7b58	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003e7b5c	ldr	x8, [sp, #0x18]
00000000003e7b60	ldur	x9, [x8, #-0x18]
00000000003e7b64	add	x9, x21, x9
00000000003e7b68	str	xzr, [x9, #0x10]
00000000003e7b6c	ldur	x8, [x8, #-0x18]
00000000003e7b70	add	x8, x21, x8
00000000003e7b74	ldr	w9, [x8, #0x8]
00000000003e7b78	orr	w9, w9, #0x4
00000000003e7b7c	str	w9, [x8, #0x8]
00000000003e7b80	add	x0, sp, #0x18
00000000003e7b84	mov	x1, x20
00000000003e7b88	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000003e7b8c	adrp	x1, 558 ; 0x615000
00000000003e7b90	add	x1, x1, #0x774 ; literal pool for: " "
00000000003e7b94	mov	w2, #0x1
00000000003e7b98	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003e7b9c	adrp	x1, 587 ; 0x632000
00000000003e7ba0	add	x1, x1, #0xa41 ; literal pool for: "bp"
00000000003e7ba4	mov	w2, #0x2
00000000003e7ba8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003e7bac	add	x8, sp, #0x18
00000000003e7bb0	add	x21, x8, #0x8
00000000003e7bb4	mov	x8, sp
00000000003e7bb8	mov	x0, x21
00000000003e7bbc	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003e7bc0	mov	x1, sp
00000000003e7bc4	mov	x0, x19
00000000003e7bc8	bl	__ZN12CDPlasmidMap8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e7bcc	ldrsb	w8, [sp, #0x17]
00000000003e7bd0	tbz	w8, #0x1f, 0x3e7bdc
00000000003e7bd4	ldr	x0, [sp]
00000000003e7bd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7bdc	ldr	x8, [x19]
00000000003e7be0	ldr	x8, [x8, #0xb0]
00000000003e7be4	mov	x0, x19
00000000003e7be8	blr	x8
00000000003e7bec	adrp	x22, 659 ; 0x67a000
00000000003e7bf0	ldr	x22, [x22, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003e7bf4	ldr	x8, [x22]
00000000003e7bf8	str	x8, [sp, #0x18]
00000000003e7bfc	ldr	x9, [x22, #0x18]
00000000003e7c00	ldur	x8, [x8, #-0x18]
00000000003e7c04	add	x23, sp, #0x18
00000000003e7c08	str	x9, [x23, x8]
00000000003e7c0c	adrp	x8, 659 ; 0x67a000
00000000003e7c10	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003e7c14	add	x8, x8, #0x10
00000000003e7c18	str	x8, [sp, #0x20]
00000000003e7c1c	ldrsb	w8, [sp, #0x77]
00000000003e7c20	tbz	w8, #0x1f, 0x3e7c2c
00000000003e7c24	ldr	x0, [sp, #0x60]
00000000003e7c28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7c2c	mov	x0, x21
00000000003e7c30	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003e7c34	add	x1, x22, #0x8
00000000003e7c38	add	x0, sp, #0x18
00000000003e7c3c	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003e7c40	add	x0, x23, #0x70
00000000003e7c44	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003e7c48	ldr	w8, [x19, #0x120]
00000000003e7c4c	cmp	w8, w20
00000000003e7c50	b.eq	0x3e7cb4
00000000003e7c54	mov	w0, #0x28
00000000003e7c58	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e7c5c	mov	x21, x0
00000000003e7c60	ldr	x8, [x19, #0x70]
00000000003e7c64	ldr	x1, [x8, #0x8]
00000000003e7c68	mov	w2, #0xcd
00000000003e7c6c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003e7c70	adrp	x8, 703 ; 0x6a6000
00000000003e7c74	add	x8, x8, #0x430
00000000003e7c78	add	x8, x8, #0x10
00000000003e7c7c	str	x8, [x21]
00000000003e7c80	ldrsw	x8, [x19, #0x120]
00000000003e7c84	stp	x19, x8, [x21, #0x18]
00000000003e7c88	ldr	x8, [x19]
00000000003e7c8c	ldr	x8, [x8, #0x1c8]
00000000003e7c90	mov	x0, x19
00000000003e7c94	mov	x1, x21
00000000003e7c98	mov	w2, #0x1
00000000003e7c9c	blr	x8
00000000003e7ca0	str	w20, [x19, #0x120]
00000000003e7ca4	ldr	x8, [x19]
00000000003e7ca8	ldr	x8, [x8, #0xb0]
00000000003e7cac	mov	x0, x19
00000000003e7cb0	blr	x8
00000000003e7cb4	ldp	x29, x30, [sp, #0x150]
00000000003e7cb8	ldp	x20, x19, [sp, #0x140]
00000000003e7cbc	ldp	x22, x21, [sp, #0x130]
00000000003e7cc0	ldp	x24, x23, [sp, #0x120]
00000000003e7cc4	add	sp, sp, #0x160
00000000003e7cc8	ret
00000000003e7ccc	mov	x19, x0
00000000003e7cd0	mov	x0, x21
00000000003e7cd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7cd8	b	0x3e7d08
00000000003e7cdc	b	0x3e7cfc
00000000003e7ce0	mov	x19, x0
00000000003e7ce4	ldrsb	w8, [sp, #0x17]
00000000003e7ce8	tbz	w8, #0x1f, 0x3e7d00
00000000003e7cec	ldr	x0, [sp]
00000000003e7cf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7cf4	b	0x3e7d00
00000000003e7cf8	b	0x3e7cfc
00000000003e7cfc	mov	x19, x0
00000000003e7d00	add	x0, sp, #0x18
00000000003e7d04	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003e7d08	mov	x0, x19
00000000003e7d0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::DrawLassoOverlay(CwPortBase&) const`

- **符号原名**：`__ZNK12CDPlasmidMap16DrawLassoOverlayER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000003e7e38	sub	sp, sp, #0xb0
00000000003e7e3c	stp	x22, x21, [sp, #0x80]
00000000003e7e40	stp	x20, x19, [sp, #0x90]
00000000003e7e44	stp	x29, x30, [sp, #0xa0]
00000000003e7e48	add	x29, sp, #0xa0
00000000003e7e4c	mov	x2, x1
00000000003e7e50	mov	x19, x0
00000000003e7e54	ldr	x8, [x0, #0x18]
00000000003e7e58	cbz	x8, 0x3e7fd4
00000000003e7e5c	ldr	x1, [x19, #0x70]
00000000003e7e60	add	x0, sp, #0x20
00000000003e7e64	bl	__ZN16LassoHighlighterC1EP4PageP10CwPortBase
00000000003e7e68	ldr	x21, [x19, #0x8]
00000000003e7e6c	add	x20, x19, #0x10
00000000003e7e70	cmp	x21, x20
00000000003e7e74	b.eq	0x3e7fb8
00000000003e7e78	ldr	w8, [x21, #0x1c]
00000000003e7e7c	ldp	x9, x10, [x19, #0x108]
00000000003e7e80	mov	x11, x9
00000000003e7e84	cmp	x9, x10
00000000003e7e88	b.eq	0x3e7ea8
00000000003e7e8c	ldr	x12, [x11]
00000000003e7e90	ldr	w12, [x12, #0x2c]
00000000003e7e94	cmp	w12, w8
00000000003e7e98	b.eq	0x3e7f08
00000000003e7e9c	add	x11, x11, #0x8
00000000003e7ea0	cmp	x11, x10
00000000003e7ea4	b.ne	0x3e7e8c
00000000003e7ea8	ldp	x9, x10, [x19, #0xf0]
00000000003e7eac	mov	x11, x9
00000000003e7eb0	cmp	x9, x10
00000000003e7eb4	b.eq	0x3e7ed4
00000000003e7eb8	ldr	x12, [x11]
00000000003e7ebc	ldr	w12, [x12, #0x2c]
00000000003e7ec0	cmp	w12, w8
00000000003e7ec4	b.eq	0x3e7f40
00000000003e7ec8	add	x11, x11, #0x8
00000000003e7ecc	cmp	x11, x10
00000000003e7ed0	b.ne	0x3e7eb8
00000000003e7ed4	ldr	x0, [x19, #0x160]
00000000003e7ed8	cbz	x0, 0x3e7f80
00000000003e7edc	ldr	w9, [x0, #0x2c]
00000000003e7ee0	cmp	w8, w9
00000000003e7ee4	b.ne	0x3e7f80
00000000003e7ee8	ldr	x8, [x0]
00000000003e7eec	ldr	x9, [x8, #0x1d0]
00000000003e7ef0	mov	x8, sp
00000000003e7ef4	blr	x9
00000000003e7ef8	add	x0, sp, #0x20
00000000003e7efc	mov	x1, sp
00000000003e7f00	bl	__ZNK17HitBoxHighlighter5FrameERKN2cs12RectTemplateIdEE
00000000003e7f04	b	0x3e7f80
00000000003e7f08	ldr	x0, [x9]
00000000003e7f0c	ldr	w11, [x0, #0x2c]
00000000003e7f10	cmp	w11, w8
00000000003e7f14	b.eq	0x3e7f28
00000000003e7f18	add	x9, x9, #0x8
00000000003e7f1c	cmp	x9, x10
00000000003e7f20	b.ne	0x3e7f08
00000000003e7f24	mov	x0, #0x0
00000000003e7f28	mov	x8, sp
00000000003e7f2c	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e7f30	add	x0, sp, #0x20
00000000003e7f34	mov	x1, sp
00000000003e7f38	bl	__ZNK17HitBoxHighlighter5FrameERKN2cs12RectTemplateIdEE
00000000003e7f3c	b	0x3e7f80
00000000003e7f40	ldr	x0, [x9]
00000000003e7f44	ldr	w10, [x0, #0x2c]
00000000003e7f48	cmp	w10, w8
00000000003e7f4c	b.eq	0x3e7f64
00000000003e7f50	add	x9, x9, #0x8
00000000003e7f54	ldr	x0, [x9], #0x8
00000000003e7f58	ldr	w10, [x0, #0x2c]
00000000003e7f5c	cmp	w10, w8
00000000003e7f60	b.ne	0x3e7f54
00000000003e7f64	ldr	x8, [x0]
00000000003e7f68	ldr	x9, [x8, #0x1d0]
00000000003e7f6c	mov	x8, sp
00000000003e7f70	blr	x9
00000000003e7f74	add	x0, sp, #0x20
00000000003e7f78	mov	x1, sp
00000000003e7f7c	bl	__ZNK17HitBoxHighlighter5FrameERKN2cs12RectTemplateIdEE
00000000003e7f80	ldr	x9, [x21, #0x8]
00000000003e7f84	cbz	x9, 0x3e7f98
00000000003e7f88	mov	x8, x9
00000000003e7f8c	ldr	x9, [x9]
00000000003e7f90	cbnz	x9, 0x3e7f88
00000000003e7f94	b	0x3e7fac
00000000003e7f98	ldr	x8, [x21, #0x10]
00000000003e7f9c	ldr	x9, [x8]
00000000003e7fa0	cmp	x9, x21
00000000003e7fa4	mov	x21, x8
00000000003e7fa8	b.ne	0x3e7f98
00000000003e7fac	mov	x21, x8
00000000003e7fb0	cmp	x8, x20
00000000003e7fb4	b.ne	0x3e7e78
00000000003e7fb8	add	x0, sp, #0x20
00000000003e7fbc	bl	__ZN16LassoHighlighterD1Ev
00000000003e7fc0	ldp	x29, x30, [sp, #0xa0]
00000000003e7fc4	ldp	x20, x19, [sp, #0x90]
00000000003e7fc8	ldp	x22, x21, [sp, #0x80]
00000000003e7fcc	add	sp, sp, #0xb0
00000000003e7fd0	ret
00000000003e7fd4	mov	x0, x19
00000000003e7fd8	mov	x1, x2
00000000003e7fdc	ldp	x29, x30, [sp, #0xa0]
00000000003e7fe0	ldp	x20, x19, [sp, #0x90]
00000000003e7fe4	ldp	x22, x21, [sp, #0x80]
00000000003e7fe8	add	sp, sp, #0xb0
00000000003e7fec	b	__ZNK8CDObject16DrawLassoOverlayER10CwPortBase
00000000003e7ff0	b	0x3e7ff8
00000000003e7ff4	b	0x3e7ff8
00000000003e7ff8	mov	x19, x0
00000000003e7ffc	add	x0, sp, #0x20
00000000003e8000	bl	__ZN16LassoHighlighterD1Ev
00000000003e8004	mov	x0, x19
00000000003e8008	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::DrawGraphics(CwPortBase&) const`

- **符号原名**：`__ZNK12CDPlasmidMap12DrawGraphicsER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000003e84c4	sub	sp, sp, #0x80
00000000003e84c8	stp	x22, x21, [sp, #0x50]
00000000003e84cc	stp	x20, x19, [sp, #0x60]
00000000003e84d0	stp	x29, x30, [sp, #0x70]
00000000003e84d4	add	x29, sp, #0x70
00000000003e84d8	ldrb	w8, [x0, #0x3c]
00000000003e84dc	cbz	w8, 0x3e8684
00000000003e84e0	mov	x19, x1
00000000003e84e4	mov	x20, x0
00000000003e84e8	ldr	x0, [x0, #0x150]
00000000003e84ec	cbz	x0, 0x3e852c
00000000003e84f0	str	xzr, [sp, #0x20]
00000000003e84f4	mov	w8, #0x1
00000000003e84f8	strb	w8, [sp, #0x24]
00000000003e84fc	mov	x8, #0x10000000000000
00000000003e8500	dup.2d	v0, x8
00000000003e8504	stur	q0, [sp, #0x28]
00000000003e8508	mov	x8, #0x7fefffffffffffff
00000000003e850c	dup.2d	v0, x8
00000000003e8510	stur	q0, [sp, #0x38]
00000000003e8514	str	xzr, [sp, #0x48]
00000000003e8518	ldr	x8, [x0]
00000000003e851c	ldr	x8, [x8, #0x238]
00000000003e8520	add	x2, sp, #0x20
00000000003e8524	mov	x1, x19
00000000003e8528	blr	x8
00000000003e852c	ldr	x0, [x20, #0x158]
00000000003e8530	cbz	x0, 0x3e8570
00000000003e8534	str	xzr, [sp, #0x20]
00000000003e8538	mov	w8, #0x1
00000000003e853c	strb	w8, [sp, #0x24]
00000000003e8540	mov	x8, #0x10000000000000
00000000003e8544	dup.2d	v0, x8
00000000003e8548	stur	q0, [sp, #0x28]
00000000003e854c	mov	x8, #0x7fefffffffffffff
00000000003e8550	dup.2d	v0, x8
00000000003e8554	stur	q0, [sp, #0x38]
00000000003e8558	str	xzr, [sp, #0x48]
00000000003e855c	ldr	x8, [x0]
00000000003e8560	ldr	x8, [x8, #0x238]
00000000003e8564	add	x2, sp, #0x20
00000000003e8568	mov	x1, x19
00000000003e856c	blr	x8
00000000003e8570	ldp	x21, x8, [x20, #0x108]
00000000003e8574	cmp	x21, x8
00000000003e8578	b.eq	0x3e85d4
00000000003e857c	mov	w22, #0x1
00000000003e8580	mov	x8, #0x10000000000000
00000000003e8584	dup.2d	v1, x8
00000000003e8588	mov	x8, #0x7fefffffffffffff
00000000003e858c	dup.2d	v0, x8
00000000003e8590	stp	q0, q1, [sp]
00000000003e8594	ldr	x0, [x21], #0x8
00000000003e8598	str	xzr, [sp, #0x20]
00000000003e859c	strb	w22, [sp, #0x24]
00000000003e85a0	ldr	q0, [sp, #0x10]
00000000003e85a4	stur	q0, [sp, #0x28]
00000000003e85a8	ldr	q0, [sp]
00000000003e85ac	stur	q0, [sp, #0x38]
00000000003e85b0	str	xzr, [sp, #0x48]
00000000003e85b4	ldr	x8, [x0]
00000000003e85b8	ldr	x8, [x8, #0x238]
00000000003e85bc	add	x2, sp, #0x20
00000000003e85c0	mov	x1, x19
00000000003e85c4	blr	x8
00000000003e85c8	ldr	x8, [x20, #0x110]
00000000003e85cc	cmp	x21, x8
00000000003e85d0	b.ne	0x3e8594
00000000003e85d4	ldp	x21, x8, [x20, #0xf0]
00000000003e85d8	cmp	x21, x8
00000000003e85dc	b.eq	0x3e8638
00000000003e85e0	mov	w22, #0x1
00000000003e85e4	mov	x8, #0x10000000000000
00000000003e85e8	dup.2d	v1, x8
00000000003e85ec	mov	x8, #0x7fefffffffffffff
00000000003e85f0	dup.2d	v0, x8
00000000003e85f4	stp	q0, q1, [sp]
00000000003e85f8	ldr	x0, [x21], #0x8
00000000003e85fc	str	xzr, [sp, #0x20]
00000000003e8600	strb	w22, [sp, #0x24]
00000000003e8604	ldr	q0, [sp, #0x10]
00000000003e8608	stur	q0, [sp, #0x28]
00000000003e860c	ldr	q0, [sp]
00000000003e8610	stur	q0, [sp, #0x38]
00000000003e8614	str	xzr, [sp, #0x48]
00000000003e8618	ldr	x8, [x0]
00000000003e861c	ldr	x8, [x8, #0x238]
00000000003e8620	add	x2, sp, #0x20
00000000003e8624	mov	x1, x19
00000000003e8628	blr	x8
00000000003e862c	ldr	x8, [x20, #0xf8]
00000000003e8630	cmp	x21, x8
00000000003e8634	b.ne	0x3e85f8
00000000003e8638	ldr	x0, [x20, #0x160]
00000000003e863c	cbz	x0, 0x3e8684
00000000003e8640	ldrb	w8, [x0, #0x3c]
00000000003e8644	cbz	w8, 0x3e8684
00000000003e8648	str	xzr, [sp, #0x20]
00000000003e864c	mov	w8, #0x1
00000000003e8650	strb	w8, [sp, #0x24]
00000000003e8654	mov	x8, #0x10000000000000
00000000003e8658	dup.2d	v0, x8
00000000003e865c	stur	q0, [sp, #0x28]
00000000003e8660	mov	x8, #0x7fefffffffffffff
00000000003e8664	dup.2d	v0, x8
00000000003e8668	stur	q0, [sp, #0x38]
00000000003e866c	str	xzr, [sp, #0x48]
00000000003e8670	ldr	x8, [x0]
00000000003e8674	ldr	x8, [x8, #0x238]
00000000003e8678	add	x2, sp, #0x20
00000000003e867c	mov	x1, x19
00000000003e8680	blr	x8
00000000003e8684	ldp	x29, x30, [sp, #0x70]
00000000003e8688	ldp	x20, x19, [sp, #0x60]
00000000003e868c	ldp	x22, x21, [sp, #0x50]
00000000003e8690	add	sp, sp, #0x80
00000000003e8694	ret
```

### `CDPlasmidMap::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN12CDPlasmidMap9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
00000000003e95d0	sub	sp, sp, #0x80
00000000003e95d4	stp	x22, x21, [sp, #0x50]
00000000003e95d8	stp	x20, x19, [sp, #0x60]
00000000003e95dc	stp	x29, x30, [sp, #0x70]
00000000003e95e0	add	x29, sp, #0x70
00000000003e95e4	mov	x20, x1
00000000003e95e8	mov	x19, x0
00000000003e95ec	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate2DIdEE
00000000003e95f0	mov	w0, #0x38
00000000003e95f4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e95f8	mov	x21, x0
00000000003e95fc	mov	x1, x19
00000000003e9600	bl	__ZN18UndoMovePlasmidMapC2EP12CDPlasmidMap
00000000003e9604	ldr	x8, [x19]
00000000003e9608	ldr	x8, [x8, #0x1c8]
00000000003e960c	mov	x0, x19
00000000003e9610	mov	x1, x21
00000000003e9614	mov	w2, #0x1
00000000003e9618	blr	x8
00000000003e961c	ldr	x8, [x19]
00000000003e9620	ldr	x8, [x8, #0xd8]
00000000003e9624	mov	x0, x19
00000000003e9628	blr	x8
00000000003e962c	ldr	x8, [x0, #0x10]
00000000003e9630	cbnz	x8, 0x3e9774
00000000003e9634	ldr	x8, [x19]
00000000003e9638	ldr	x9, [x8, #0x1f8]
00000000003e963c	add	x21, sp, #0x18
00000000003e9640	add	x8, sp, #0x18
00000000003e9644	mov	x0, x19
00000000003e9648	blr	x9
00000000003e964c	ld1r.2d	{ v0 }, [x21], #8
00000000003e9650	ldr	d1, [x21]
00000000003e9654	ldp	q2, q3, [x20]
00000000003e9658	fmul.2d	v1, v3, v1[0]
00000000003e965c	fmla.2d	v1, v0, v2
00000000003e9660	ldr	q0, [x20, #0x20]
00000000003e9664	fadd.2d	v0, v0, v1
00000000003e9668	str	q0, [sp, #0x30]
00000000003e966c	ldr	d0, [sp, #0x28]
00000000003e9670	str	d0, [sp, #0x40]
00000000003e9674	ldr	x8, [x19]
00000000003e9678	ldr	x8, [x8, #0x200]
00000000003e967c	add	x1, sp, #0x30
00000000003e9680	mov	x0, x19
00000000003e9684	blr	x8
00000000003e9688	ldp	d2, d0, [x20, #0x10]
00000000003e968c	fmul	d0, d0, d0
00000000003e9690	ldp	d3, d1, [x20]
00000000003e9694	fmadd	d0, d1, d1, d0
00000000003e9698	fmov	d1, #-1.00000000
00000000003e969c	fadd	d0, d0, d1
00000000003e96a0	fabs	d4, d0
00000000003e96a4	fmul	d0, d2, d2
00000000003e96a8	fmadd	d0, d3, d3, d0
00000000003e96ac	adrp	x8, 417 ; 0x58a000
00000000003e96b0	ldr	d2, [x8, #0x3d8]
00000000003e96b4	fcmp	d4, d2
00000000003e96b8	b.gt	0x3e96cc
00000000003e96bc	fadd	d1, d0, d1
00000000003e96c0	fabs	d1, d1
00000000003e96c4	fcmp	d1, d2
00000000003e96c8	b.le	0x3e9774
00000000003e96cc	fsqrt	d1, d0
00000000003e96d0	ldr	d0, [x19, #0x128]
00000000003e96d4	str	q1, [sp]
00000000003e96d8	fmul	d0, d0, d1
00000000003e96dc	mov	x0, x19
00000000003e96e0	bl	__ZN12CDPlasmidMap13SetRingRadiusEd
00000000003e96e4	ldr	x20, [x19, #0x108]
00000000003e96e8	ldr	x8, [x19, #0x110]
00000000003e96ec	cmp	x20, x8
00000000003e96f0	b.eq	0x3e9728
00000000003e96f4	ldr	x8, [x20], #0x8
00000000003e96f8	add	x0, x8, #0x210
00000000003e96fc	add	x9, x8, #0x228
00000000003e9700	ldr	d0, [x8, #0x238]
00000000003e9704	ldr	q1, [x9]
00000000003e9708	ldr	q2, [sp]
00000000003e970c	fmul.2d	v1, v1, v2[0]
00000000003e9710	str	q1, [sp, #0x30]
00000000003e9714	fmul	d0, d2, d0
00000000003e9718	str	d0, [sp, #0x40]
00000000003e971c	add	x1, sp, #0x30
00000000003e9720	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000003e9724	b	0x3e96e8
00000000003e9728	ldp	x20, x8, [x19, #0xf0]
00000000003e972c	cmp	x20, x8
00000000003e9730	ldr	q2, [sp]
00000000003e9734	b.eq	0x3e9774
00000000003e9738	ldr	x9, [x20]
00000000003e973c	ldr	d1, [x9, #0x248]
00000000003e9740	fmul	d0, d2, d1
00000000003e9744	fcmp	d1, d0
00000000003e9748	b.eq	0x3e9768
00000000003e974c	str	d0, [x9, #0x248]
00000000003e9750	ldr	x0, [x9, #0x258]
00000000003e9754	ldr	x8, [x0]
00000000003e9758	ldr	x8, [x8, #0xb0]
00000000003e975c	blr	x8
00000000003e9760	ldr	q2, [sp]
00000000003e9764	ldr	x8, [x19, #0xf8]
00000000003e9768	add	x20, x20, #0x8
00000000003e976c	cmp	x20, x8
00000000003e9770	b.ne	0x3e9738
00000000003e9774	ldp	x29, x30, [sp, #0x70]
00000000003e9778	ldp	x20, x19, [sp, #0x60]
00000000003e977c	ldp	x22, x21, [sp, #0x50]
00000000003e9780	add	sp, sp, #0x80
00000000003e9784	ret
00000000003e9788	mov	x19, x0
00000000003e978c	mov	x0, x21
00000000003e9790	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e9794	mov	x0, x19
00000000003e9798	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::GetSelectedColorSet() const`

- **符号原名**：`__ZNK12CDPlasmidMap19GetSelectedColorSetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
00000000003e979c	sub	sp, sp, #0x50
00000000003e97a0	stp	x22, x21, [sp, #0x20]
00000000003e97a4	stp	x20, x19, [sp, #0x30]
00000000003e97a8	stp	x29, x30, [sp, #0x40]
00000000003e97ac	add	x29, sp, #0x40
00000000003e97b0	mov	x20, x0
00000000003e97b4	mov	x19, x8
00000000003e97b8	str	xzr, [x8, #0x10]
00000000003e97bc	str	xzr, [x8, #0x8]!
00000000003e97c0	str	x8, [x19]
00000000003e97c4	ldr	x8, [x0]
00000000003e97c8	ldr	x8, [x8, #0xd0]
00000000003e97cc	blr	x8
00000000003e97d0	ldr	x8, [x0, #0x10]
00000000003e97d4	cbnz	x8, 0x3e9804
00000000003e97d8	add	x21, sp, #0x8
00000000003e97dc	add	x8, sp, #0x8
00000000003e97e0	mov	x0, x20
00000000003e97e4	bl	__ZNK8CDObject19GetSelectedColorSetEv
00000000003e97e8	ldr	x1, [sp, #0x8]
00000000003e97ec	add	x2, x21, #0x8
00000000003e97f0	mov	x0, x19
00000000003e97f4	bl	__ZNSt3__13setI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE6insertB8ue170006INS_21__tree_const_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEEEvT_SE_
00000000003e97f8	ldr	x1, [sp, #0x10]
00000000003e97fc	add	x0, sp, #0x8
00000000003e9800	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003e9804	ldp	x22, x8, [x20, #0x108]
00000000003e9808	cmp	x22, x8
00000000003e980c	b.eq	0x3e9884
00000000003e9810	add	x8, sp, #0x8
00000000003e9814	add	x21, x8, #0x8
00000000003e9818	ldr	x0, [x22]
00000000003e981c	ldr	x8, [x0]
00000000003e9820	ldr	x8, [x8, #0x4e8]
00000000003e9824	blr	x8
00000000003e9828	tbnz	w0, #0x0, 0x3e9844
00000000003e982c	ldr	x8, [x20]
00000000003e9830	ldr	x8, [x8, #0xd0]
00000000003e9834	mov	x0, x20
00000000003e9838	blr	x8
00000000003e983c	ldr	x8, [x0, #0x10]
00000000003e9840	cbnz	x8, 0x3e9874
00000000003e9844	ldr	x0, [x22]
00000000003e9848	ldr	x8, [x0]
00000000003e984c	ldr	x9, [x8, #0x310]
00000000003e9850	add	x8, sp, #0x8
00000000003e9854	blr	x9
00000000003e9858	ldr	x1, [sp, #0x8]
00000000003e985c	mov	x0, x19
00000000003e9860	mov	x2, x21
00000000003e9864	bl	__ZNSt3__13setI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE6insertB8ue170006INS_21__tree_const_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEEEvT_SE_
00000000003e9868	ldr	x1, [sp, #0x10]
00000000003e986c	add	x0, sp, #0x8
00000000003e9870	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003e9874	add	x22, x22, #0x8
00000000003e9878	ldr	x8, [x20, #0x110]
00000000003e987c	cmp	x22, x8
00000000003e9880	b.ne	0x3e9818
00000000003e9884	ldp	x22, x8, [x20, #0xf0]
00000000003e9888	cmp	x22, x8
00000000003e988c	b.eq	0x3e9904
00000000003e9890	add	x8, sp, #0x8
00000000003e9894	add	x21, x8, #0x8
00000000003e9898	ldr	x0, [x22]
00000000003e989c	ldr	x8, [x0]
00000000003e98a0	ldr	x8, [x8, #0x4d8]
00000000003e98a4	blr	x8
00000000003e98a8	tbnz	w0, #0x0, 0x3e98c4
00000000003e98ac	ldr	x8, [x20]
00000000003e98b0	ldr	x8, [x8, #0xd0]
00000000003e98b4	mov	x0, x20
00000000003e98b8	blr	x8
00000000003e98bc	ldr	x8, [x0, #0x10]
00000000003e98c0	cbnz	x8, 0x3e98f4
00000000003e98c4	ldr	x0, [x22]
00000000003e98c8	ldr	x8, [x0]
00000000003e98cc	ldr	x9, [x8, #0x310]
00000000003e98d0	add	x8, sp, #0x8
00000000003e98d4	blr	x9
00000000003e98d8	ldr	x1, [sp, #0x8]
00000000003e98dc	mov	x0, x19
00000000003e98e0	mov	x2, x21
00000000003e98e4	bl	__ZNSt3__13setI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE6insertB8ue170006INS_21__tree_const_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEEEvT_SE_
00000000003e98e8	ldr	x1, [sp, #0x10]
00000000003e98ec	add	x0, sp, #0x8
00000000003e98f0	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003e98f4	add	x22, x22, #0x8
00000000003e98f8	ldr	x8, [x20, #0xf8]
00000000003e98fc	cmp	x22, x8
00000000003e9900	b.ne	0x3e9898
00000000003e9904	ldp	x29, x30, [sp, #0x40]
00000000003e9908	ldp	x20, x19, [sp, #0x30]
00000000003e990c	ldp	x22, x21, [sp, #0x20]
00000000003e9910	add	sp, sp, #0x50
00000000003e9914	ret
00000000003e9918	b	0x3e992c
00000000003e991c	b	0x3e9948
00000000003e9920	b	0x3e9948
00000000003e9924	b	0x3e992c
00000000003e9928	b	0x3e9948
00000000003e992c	mov	x20, x0
00000000003e9930	ldr	x1, [sp, #0x10]
00000000003e9934	add	x0, sp, #0x8
00000000003e9938	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003e993c	b	0x3e994c
00000000003e9940	b	0x3e9948
00000000003e9944	b	0x3e9948
00000000003e9948	mov	x20, x0
00000000003e994c	ldr	x1, [x19, #0x8]
00000000003e9950	mov	x0, x19
00000000003e9954	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003e9958	mov	x0, x20
00000000003e995c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK12CDPlasmidMap12UpdateCursorERs6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000003e90fc	sub	sp, sp, #0x60
00000000003e9100	stp	x24, x23, [sp, #0x20]
00000000003e9104	stp	x22, x21, [sp, #0x30]
00000000003e9108	stp	x20, x19, [sp, #0x40]
00000000003e910c	stp	x29, x30, [sp, #0x50]
00000000003e9110	add	x29, sp, #0x50
00000000003e9114	mov	x21, x6
00000000003e9118	mov	x20, x4
00000000003e911c	mov	x22, x2
00000000003e9120	mov	x19, x1
00000000003e9124	mov	x1, x4
00000000003e9128	bl	__ZNK12CDPlasmidMap21GetSubObjectHitObjectERKN2cs15PointTemplate3DIdEE
00000000003e912c	cmp	w22, #0x24
00000000003e9130	b.hi	0x3e9294
00000000003e9134	mov	x23, x0
00000000003e9138	mov	w8, w22
00000000003e913c	mov	w9, #0x1
00000000003e9140	lsl	x8, x9, x8
00000000003e9144	mov	x9, #0x842
00000000003e9148	movk	x9, #0x10, lsl #32
00000000003e914c	and	x8, x8, x9
00000000003e9150	cmp	x8, #0x0
00000000003e9154	ccmp	x0, #0x0, #0x4, ne
00000000003e9158	b.eq	0x3e9294
00000000003e915c	adrp	x1, 682 ; 0x693000
00000000003e9160	add	x1, x1, #0x818
00000000003e9164	adrp	x2, 701 ; 0x6a6000
00000000003e9168	add	x2, x2, #0x358
00000000003e916c	mov	x0, x23
00000000003e9170	mov	x3, #0x0
00000000003e9174	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003e9178	cbz	x0, 0x3e91b4
00000000003e917c	cmp	w22, #0xb
00000000003e9180	b.eq	0x3e9294
00000000003e9184	ldr	x8, [x0]
00000000003e9188	ldr	x8, [x8, #0x2c0]
00000000003e918c	mov	x1, x20
00000000003e9190	blr	x8
00000000003e9194	cmp	w0, #0x2
00000000003e9198	b.lo	0x3e91f8
00000000003e919c	cmn	w0, #0x1
00000000003e91a0	b.eq	0x3e9294
00000000003e91a4	cmp	w0, #0x2
00000000003e91a8	b.eq	0x3e928c
00000000003e91ac	mov	w8, #0x137
00000000003e91b0	b	0x3e9290
00000000003e91b4	adrp	x1, 682 ; 0x693000
00000000003e91b8	add	x1, x1, #0x818
00000000003e91bc	adrp	x2, 701 ; 0x6a6000
00000000003e91c0	add	x2, x2, #0x310
00000000003e91c4	mov	x0, x23
00000000003e91c8	mov	x3, #0x0
00000000003e91cc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003e91d0	cbz	x0, 0x3e9294
00000000003e91d4	mov	x23, x0
00000000003e91d8	cmp	w22, #0xb
00000000003e91dc	b.ne	0x3e9200
00000000003e91e0	mov	x0, x23
00000000003e91e4	mov	x1, x20
00000000003e91e8	bl	__ZNK6CDText4NearERKN2cs15PointTemplate3DIdEE
00000000003e91ec	tbz	w0, #0x0, 0x3e9294
00000000003e91f0	mov	w8, #0x130
00000000003e91f4	b	0x3e9290
00000000003e91f8	mov	w8, #0x87
00000000003e91fc	b	0x3e9290
00000000003e9200	mov	x8, sp
00000000003e9204	mov	x0, x23
00000000003e9208	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e920c	ldr	d1, [x20]
00000000003e9210	ldr	d2, [sp, #0x8]
00000000003e9214	adrp	x8, 415 ; 0x588000
00000000003e9218	ldr	d0, [x8, #0x3a0]
00000000003e921c	fadd	d3, d1, d0
00000000003e9220	fcmp	d2, d3
00000000003e9224	b.hi	0x3e9270
00000000003e9228	ldr	d2, [sp, #0x18]
00000000003e922c	fadd	d2, d2, d0
00000000003e9230	fcmp	d2, d1
00000000003e9234	b.le	0x3e9270
00000000003e9238	ldr	d1, [x20, #0x8]
00000000003e923c	ldr	d2, [sp]
00000000003e9240	fadd	d3, d1, d0
00000000003e9244	fcmp	d2, d3
00000000003e9248	b.hi	0x3e9270
00000000003e924c	ldr	d2, [sp, #0x10]
00000000003e9250	fadd	d0, d2, d0
00000000003e9254	fcmp	d0, d1
00000000003e9258	b.le	0x3e9270
00000000003e925c	mov	w8, #0x80
00000000003e9260	mov	w9, #0x87
00000000003e9264	cmp	w21, #0x0
00000000003e9268	csel	w8, w9, w8, ne
00000000003e926c	b	0x3e9290
00000000003e9270	ldr	x0, [x23, #0x2b0]
00000000003e9274	cbz	x0, 0x3e9294
00000000003e9278	ldr	x8, [x0]
00000000003e927c	ldr	x8, [x8, #0x280]
00000000003e9280	mov	x1, x20
00000000003e9284	blr	x8
00000000003e9288	cbz	w0, 0x3e9294
00000000003e928c	mov	w8, #0x88
00000000003e9290	strh	w8, [x19]
00000000003e9294	ldp	x29, x30, [sp, #0x50]
00000000003e9298	ldp	x20, x19, [sp, #0x40]
00000000003e929c	ldp	x22, x21, [sp, #0x30]
00000000003e92a0	ldp	x24, x23, [sp, #0x20]
00000000003e92a4	add	sp, sp, #0x60
00000000003e92a8	ret
```

### `CDPlasmidMap::Init()`

- **符号原名**：`__ZN12CDPlasmidMap4InitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
00000000003e73a4	sub	sp, sp, #0x50
00000000003e73a8	stp	x20, x19, [sp, #0x30]
00000000003e73ac	stp	x29, x30, [sp, #0x40]
00000000003e73b0	add	x29, sp, #0x40
00000000003e73b4	mov	x19, x0
00000000003e73b8	ldr	w8, [x0, #0x120]
00000000003e73bc	cmp	w8, #0x0
00000000003e73c0	b.gt	0x3e73cc
00000000003e73c4	mov	w8, #0x1
00000000003e73c8	str	w8, [x19, #0x120]
00000000003e73cc	ldr	x8, [x19]
00000000003e73d0	ldr	x8, [x8, #0x50]
00000000003e73d4	mov	x0, x19
00000000003e73d8	mov	w1, #0x805
00000000003e73dc	blr	x8
00000000003e73e0	bl	__ZNK9CDVariant8AsDoubleEv
00000000003e73e4	fadd	d0, d0, d0
00000000003e73e8	str	d0, [x19, #0x128]
00000000003e73ec	ldr	x8, [x19, #0x70]
00000000003e73f0	ldp	q0, q1, [x8, #0x290]
00000000003e73f4	fadd.2d	v0, v0, v1
00000000003e73f8	fmov.2d	v2, #0.50000000
00000000003e73fc	fmul.2d	v0, v0, v2
00000000003e7400	ext.16b	v0, v0, v0, #0x8
00000000003e7404	str	q0, [x19, #0x130]
00000000003e7408	str	xzr, [x19, #0x140]
00000000003e740c	ldr	x9, [x19, #0x150]
00000000003e7410	cbnz	x9, 0x3e746c
00000000003e7414	str	q2, [sp]
00000000003e7418	ldr	x1, [x8, #0x8]
00000000003e741c	add	x0, sp, #0x10
00000000003e7420	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000003e7424	mov	w0, #0x1b8
00000000003e7428	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e742c	mov	x20, x0
00000000003e7430	ldr	x1, [x19, #0x70]
00000000003e7434	bl	__ZN9CDGraphicC2EPK4Page
00000000003e7438	adrp	x8, 690 ; 0x699000
00000000003e743c	add	x8, x8, #0xfd8
00000000003e7440	add	x8, x8, #0x10
00000000003e7444	str	x8, [x20]
00000000003e7448	str	xzr, [x20, #0x1a8]
00000000003e744c	strb	wzr, [x20, #0x1b0]
00000000003e7450	str	x20, [x19, #0x150]
00000000003e7454	mov	x0, x20
00000000003e7458	mov	x1, x19
00000000003e745c	bl	__ZN8CDObject9SetParentEPS_
00000000003e7460	add	x0, sp, #0x10
00000000003e7464	bl	__ZN12UndoDisablerD1Ev
00000000003e7468	ldr	q2, [sp]
00000000003e746c	ldr	x8, [x19, #0x158]
00000000003e7470	cbnz	x8, 0x3e74b8
00000000003e7474	str	q2, [sp]
00000000003e7478	ldr	x8, [x19, #0x70]
00000000003e747c	ldr	x1, [x8, #0x8]
00000000003e7480	add	x0, sp, #0x10
00000000003e7484	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000003e7488	mov	w0, #0x240
00000000003e748c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e7490	mov	x20, x0
00000000003e7494	ldr	x1, [x19, #0x70]
00000000003e7498	bl	__ZN7CDArrowC1EPK4Page
00000000003e749c	str	x20, [x19, #0x158]
00000000003e74a0	mov	x0, x20
00000000003e74a4	mov	x1, x19
00000000003e74a8	bl	__ZN8CDObject9SetParentEPS_
00000000003e74ac	add	x0, sp, #0x10
00000000003e74b0	bl	__ZN12UndoDisablerD1Ev
00000000003e74b4	ldr	q2, [sp]
00000000003e74b8	ldr	x8, [x19, #0x70]
00000000003e74bc	ldp	q0, q1, [x8, #0x290]
00000000003e74c0	fadd.2d	v0, v0, v1
00000000003e74c4	fmul.2d	v0, v0, v2
00000000003e74c8	ext.16b	v0, v0, v0, #0x8
00000000003e74cc	str	q0, [sp, #0x10]
00000000003e74d0	str	xzr, [sp, #0x20]
00000000003e74d4	ldr	x8, [x19]
00000000003e74d8	ldr	x8, [x8, #0x200]
00000000003e74dc	add	x1, sp, #0x10
00000000003e74e0	mov	x0, x19
00000000003e74e4	blr	x8
00000000003e74e8	ldr	x8, [x19]
00000000003e74ec	ldr	x8, [x8, #0xb0]
00000000003e74f0	mov	x0, x19
00000000003e74f4	blr	x8
00000000003e74f8	ldr	x8, [x19]
00000000003e74fc	ldr	x8, [x8, #0x1c0]
00000000003e7500	mov	x0, x19
00000000003e7504	blr	x8
00000000003e7508	ldp	x29, x30, [sp, #0x40]
00000000003e750c	ldp	x20, x19, [sp, #0x30]
00000000003e7510	add	sp, sp, #0x50
00000000003e7514	ret
00000000003e7518	b	0x3e751c
00000000003e751c	mov	x19, x0
00000000003e7520	mov	x0, x20
00000000003e7524	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7528	b	0x3e7534
00000000003e752c	b	0x3e7530
00000000003e7530	mov	x19, x0
00000000003e7534	add	x0, sp, #0x10
00000000003e7538	bl	__ZN12UndoDisablerD1Ev
00000000003e753c	mov	x0, x19
00000000003e7540	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::GetSubObjectHitObject(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK12CDPlasmidMap21GetSubObjectHitObjectERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
00000000003e87c8	sub	sp, sp, #0x80
00000000003e87cc	stp	d9, d8, [sp, #0x40]
00000000003e87d0	stp	x22, x21, [sp, #0x50]
00000000003e87d4	stp	x20, x19, [sp, #0x60]
00000000003e87d8	stp	x29, x30, [sp, #0x70]
00000000003e87dc	add	x29, sp, #0x70
00000000003e87e0	mov	x19, x1
00000000003e87e4	mov	x20, x0
00000000003e87e8	mov	w0, #0x30
00000000003e87ec	bl	__Z18IsFeatureAvailable7Feature
00000000003e87f0	cbz	w0, 0x3e8860
00000000003e87f4	ldr	x8, [x20]
00000000003e87f8	ldr	x9, [x8, #0x1d0]
00000000003e87fc	add	x8, sp, #0x20
00000000003e8800	mov	x0, x20
00000000003e8804	blr	x9
00000000003e8808	mov	x0, x20
00000000003e880c	bl	__ZNK8CDObject18GetInternToleranceEv
00000000003e8810	ldp	d2, d1, [sp, #0x20]
00000000003e8814	fsub	d1, d1, d0
00000000003e8818	fsub	d2, d2, d0
00000000003e881c	stp	d2, d1, [sp, #0x20]
00000000003e8820	ldp	d4, d3, [sp, #0x30]
00000000003e8824	fadd	d3, d0, d3
00000000003e8828	fadd	d0, d0, d4
00000000003e882c	stp	d0, d3, [sp, #0x30]
00000000003e8830	ldp	d4, d5, [x19]
00000000003e8834	adrp	x8, 416 ; 0x588000
00000000003e8838	ldr	d8, [x8, #0x3a0]
00000000003e883c	fadd	d6, d4, d8
00000000003e8840	fadd	d3, d3, d8
00000000003e8844	fadd	d7, d5, d8
00000000003e8848	fadd	d0, d0, d8
00000000003e884c	fcmp	d1, d6
00000000003e8850	fccmp	d3, d4, #0x4, ls
00000000003e8854	fccmp	d2, d7, #0x2, gt
00000000003e8858	fccmp	d0, d5, #0x4, ls
00000000003e885c	b.gt	0x3e887c
00000000003e8860	mov	x0, #0x0
00000000003e8864	ldp	x29, x30, [sp, #0x70]
00000000003e8868	ldp	x20, x19, [sp, #0x60]
00000000003e886c	ldp	x22, x21, [sp, #0x50]
00000000003e8870	ldp	d9, d8, [sp, #0x40]
00000000003e8874	add	sp, sp, #0x80
00000000003e8878	ret
00000000003e887c	ldr	x21, [x20, #0x108]
00000000003e8880	ldr	x8, [x20, #0x110]
00000000003e8884	cmp	x21, x8
00000000003e8888	b.eq	0x3e88e8
00000000003e888c	ldr	x0, [x21]
00000000003e8890	mov	x8, sp
00000000003e8894	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e8898	ldr	d0, [x19]
00000000003e889c	ldr	d1, [sp, #0x8]
00000000003e88a0	fadd	d2, d0, d8
00000000003e88a4	fcmp	d1, d2
00000000003e88a8	b.hi	0x3e88e0
00000000003e88ac	ldr	d1, [sp, #0x18]
00000000003e88b0	fadd	d1, d1, d8
00000000003e88b4	fcmp	d1, d0
00000000003e88b8	b.le	0x3e88e0
00000000003e88bc	ldr	d0, [x19, #0x8]
00000000003e88c0	ldr	d1, [sp]
00000000003e88c4	fadd	d2, d0, d8
00000000003e88c8	fcmp	d1, d2
00000000003e88cc	b.hi	0x3e88e0
00000000003e88d0	ldr	d1, [sp, #0x10]
00000000003e88d4	fadd	d1, d1, d8
00000000003e88d8	fcmp	d1, d0
00000000003e88dc	b.gt	0x3e8960
00000000003e88e0	add	x21, x21, #0x8
00000000003e88e4	b	0x3e8880
00000000003e88e8	ldp	x9, x10, [x20, #0xf0]
00000000003e88ec	mov	x8, x21
00000000003e88f0	cmp	x9, x10
00000000003e88f4	b.eq	0x3e8928
00000000003e88f8	mov	x21, x9
00000000003e88fc	ldr	x0, [x21]
00000000003e8900	ldr	x8, [x0]
00000000003e8904	ldr	x8, [x8, #0x280]
00000000003e8908	mov	x1, x19
00000000003e890c	blr	x8
00000000003e8910	tbnz	w0, #0x0, 0x3e8960
00000000003e8914	add	x21, x21, #0x8
00000000003e8918	ldr	x8, [x20, #0xf8]
00000000003e891c	cmp	x21, x8
00000000003e8920	b.ne	0x3e88fc
00000000003e8924	ldr	x8, [x20, #0x110]
00000000003e8928	ldr	x21, [x20, #0x108]
00000000003e892c	cmp	x21, x8
00000000003e8930	b.eq	0x3e8860
00000000003e8934	ldr	x9, [x21]
00000000003e8938	ldr	x0, [x9, #0x2b0]
00000000003e893c	cbz	x0, 0x3e8958
00000000003e8940	ldr	x8, [x0]
00000000003e8944	ldr	x8, [x8, #0x280]
00000000003e8948	mov	x1, x19
00000000003e894c	blr	x8
00000000003e8950	tbnz	w0, #0x0, 0x3e8960
00000000003e8954	ldr	x8, [x20, #0x110]
00000000003e8958	add	x21, x21, #0x8
00000000003e895c	b	0x3e892c
00000000003e8960	ldr	x0, [x21]
00000000003e8964	b	0x3e8864
```

### `CDPlasmidMap::Delete()`

- **符号原名**：`__ZN12CDPlasmidMap6DeleteEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
00000000003e8284	stp	x22, x21, [sp, #-0x30]!
00000000003e8288	stp	x20, x19, [sp, #0x10]
00000000003e828c	stp	x29, x30, [sp, #0x20]
00000000003e8290	add	x29, sp, #0x20
00000000003e8294	mov	x19, x0
00000000003e8298	ldr	x8, [x0]
00000000003e829c	ldr	x8, [x8, #0xd8]
00000000003e82a0	blr	x8
00000000003e82a4	ldr	x8, [x0, #0x10]
00000000003e82a8	cbz	x8, 0x3e8408
00000000003e82ac	ldr	x8, [x19]
00000000003e82b0	ldr	x8, [x8, #0xd8]
00000000003e82b4	mov	x0, x19
00000000003e82b8	blr	x8
00000000003e82bc	ldr	x20, [x0]
00000000003e82c0	ldr	x8, [x19]
00000000003e82c4	ldr	x8, [x8, #0xd8]
00000000003e82c8	mov	x0, x19
00000000003e82cc	blr	x8
00000000003e82d0	add	x8, x0, #0x8
00000000003e82d4	cmp	x20, x8
00000000003e82d8	b.eq	0x3e8408
00000000003e82dc	mov	w21, #0x0
00000000003e82e0	ldr	w8, [x20, #0x1c]
00000000003e82e4	ldp	x9, x10, [x19, #0x108]
00000000003e82e8	mov	x11, x9
00000000003e82ec	cmp	x9, x10
00000000003e82f0	b.eq	0x3e8310
00000000003e82f4	ldr	x12, [x11]
00000000003e82f8	ldr	w12, [x12, #0x2c]
00000000003e82fc	cmp	w12, w8
00000000003e8300	b.eq	0x3e8340
00000000003e8304	add	x11, x11, #0x8
00000000003e8308	cmp	x11, x10
00000000003e830c	b.ne	0x3e82f4
00000000003e8310	ldp	x9, x10, [x19, #0xf0]
00000000003e8314	mov	x11, x9
00000000003e8318	cmp	x9, x10
00000000003e831c	b.eq	0x3e8398
00000000003e8320	ldr	x12, [x11]
00000000003e8324	ldr	w12, [x12, #0x2c]
00000000003e8328	cmp	w12, w8
00000000003e832c	b.eq	0x3e836c
00000000003e8330	add	x11, x11, #0x8
00000000003e8334	cmp	x11, x10
00000000003e8338	b.ne	0x3e8320
00000000003e833c	b	0x3e8398
00000000003e8340	ldr	x1, [x9]
00000000003e8344	ldr	w11, [x1, #0x2c]
00000000003e8348	cmp	w11, w8
00000000003e834c	b.eq	0x3e8360
00000000003e8350	add	x9, x9, #0x8
00000000003e8354	cmp	x9, x10
00000000003e8358	b.ne	0x3e8340
00000000003e835c	mov	x1, #0x0
00000000003e8360	mov	x0, x19
00000000003e8364	bl	__ZN12CDPlasmidMap12DeleteMarkerEP15CDPlasmidMarker
00000000003e8368	b	0x3e8394
00000000003e836c	ldr	x1, [x9]
00000000003e8370	ldr	w11, [x1, #0x2c]
00000000003e8374	cmp	w11, w8
00000000003e8378	b.eq	0x3e838c
00000000003e837c	add	x9, x9, #0x8
00000000003e8380	cmp	x9, x10
00000000003e8384	b.ne	0x3e836c
00000000003e8388	mov	x1, #0x0
00000000003e838c	mov	x0, x19
00000000003e8390	bl	__ZN12CDPlasmidMap12DeleteRegionEP15CDPlasmidRegion
00000000003e8394	mov	w21, #0x1
00000000003e8398	ldr	x8, [x20, #0x8]
00000000003e839c	cbz	x8, 0x3e83b0
00000000003e83a0	mov	x22, x8
00000000003e83a4	ldr	x8, [x8]
00000000003e83a8	cbnz	x8, 0x3e83a0
00000000003e83ac	b	0x3e83c4
00000000003e83b0	ldr	x22, [x20, #0x10]
00000000003e83b4	ldr	x8, [x22]
00000000003e83b8	cmp	x8, x20
00000000003e83bc	mov	x20, x22
00000000003e83c0	b.ne	0x3e83b0
00000000003e83c4	ldr	x8, [x19]
00000000003e83c8	ldr	x8, [x8, #0xd8]
00000000003e83cc	mov	x0, x19
00000000003e83d0	blr	x8
00000000003e83d4	add	x8, x0, #0x8
00000000003e83d8	mov	x20, x22
00000000003e83dc	cmp	x22, x8
00000000003e83e0	b.ne	0x3e82e0
00000000003e83e4	tbz	w21, #0x0, 0x3e8408
00000000003e83e8	ldr	x8, [x19]
00000000003e83ec	ldr	x2, [x8, #0x10]
00000000003e83f0	mov	x0, x19
00000000003e83f4	mov	w1, #0x0
00000000003e83f8	ldp	x29, x30, [sp, #0x20]
00000000003e83fc	ldp	x20, x19, [sp, #0x10]
00000000003e8400	ldp	x22, x21, [sp], #0x30
00000000003e8404	br	x2
00000000003e8408	mov	x0, x19
00000000003e840c	ldp	x29, x30, [sp, #0x20]
00000000003e8410	ldp	x20, x19, [sp, #0x10]
00000000003e8414	ldp	x22, x21, [sp], #0x30
00000000003e8418	b	__ZN8CDObject6DeleteEv
```

### `CDPlasmidMap::GetSubObjectsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK12CDPlasmidMap22GetSubObjectsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
00000000003e8968	sub	sp, sp, #0x50
00000000003e896c	stp	x22, x21, [sp, #0x20]
00000000003e8970	stp	x20, x19, [sp, #0x30]
00000000003e8974	stp	x29, x30, [sp, #0x40]
00000000003e8978	add	x29, sp, #0x40
00000000003e897c	mov	x21, x1
00000000003e8980	mov	x20, x0
00000000003e8984	ldr	x8, [x0]
00000000003e8988	ldr	x8, [x8, #0xd0]
00000000003e898c	blr	x8
00000000003e8990	mov	x19, x0
00000000003e8994	mov	x22, x0
00000000003e8998	ldr	x1, [x22, #0x8]!
00000000003e899c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003e89a0	str	x22, [x19]
00000000003e89a4	str	xzr, [x19, #0x10]
00000000003e89a8	str	xzr, [x22]
00000000003e89ac	strb	wzr, [x19, #0x18]
00000000003e89b0	ldr	x8, [x20]
00000000003e89b4	ldr	x9, [x8, #0x1d0]
00000000003e89b8	mov	x8, sp
00000000003e89bc	mov	x0, x20
00000000003e89c0	blr	x9
00000000003e89c4	mov	x2, sp
00000000003e89c8	mov	x0, x20
00000000003e89cc	mov	x1, x21
00000000003e89d0	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000003e89d4	cbz	w0, 0x3e89fc
00000000003e89d8	ldr	w1, [x20, #0x2c]
00000000003e89dc	mov	x0, x19
00000000003e89e0	bl	__ZN8SubIndex6InsertEi
00000000003e89e4	mov	x0, x19
00000000003e89e8	ldp	x29, x30, [sp, #0x40]
00000000003e89ec	ldp	x20, x19, [sp, #0x30]
00000000003e89f0	ldp	x22, x21, [sp, #0x20]
00000000003e89f4	add	sp, sp, #0x50
00000000003e89f8	ret
00000000003e89fc	ldr	x0, [x20, #0x160]
00000000003e8a00	ldr	x8, [x0]
00000000003e8a04	ldr	x8, [x8, #0x288]
00000000003e8a08	mov	x1, x21
00000000003e8a0c	blr	x8
00000000003e8a10	cbz	w0, 0x3e8a24
00000000003e8a14	ldr	x8, [x20, #0x160]
00000000003e8a18	ldr	w1, [x8, #0x2c]
00000000003e8a1c	mov	x0, x19
00000000003e8a20	bl	__ZN8SubIndex6InsertEi
00000000003e8a24	ldr	x22, [x20, #0x108]
00000000003e8a28	ldr	x8, [x20, #0x110]
00000000003e8a2c	cmp	x22, x8
00000000003e8a30	b.eq	0x3e8ab0
00000000003e8a34	ldr	x8, [x22]
00000000003e8a38	ldr	x0, [x8, #0x2b0]
00000000003e8a3c	cbz	x0, 0x3e8a78
00000000003e8a40	ldr	x8, [x0]
00000000003e8a44	ldr	x9, [x8, #0x1d0]
00000000003e8a48	mov	x8, sp
00000000003e8a4c	blr	x9
00000000003e8a50	mov	x2, sp
00000000003e8a54	mov	x0, x20
00000000003e8a58	mov	x1, x21
00000000003e8a5c	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000003e8a60	cbz	w0, 0x3e8a78
00000000003e8a64	ldr	x8, [x22]
00000000003e8a68	ldr	x8, [x8, #0x2b0]
00000000003e8a6c	ldr	w1, [x8, #0x2c]
00000000003e8a70	mov	x0, x19
00000000003e8a74	bl	__ZN8SubIndex6InsertEi
00000000003e8a78	ldr	x0, [x22]
00000000003e8a7c	mov	x8, sp
00000000003e8a80	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e8a84	mov	x2, sp
00000000003e8a88	mov	x0, x20
00000000003e8a8c	mov	x1, x21
00000000003e8a90	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000003e8a94	cbz	w0, 0x3e8aa8
00000000003e8a98	ldr	x8, [x22]
00000000003e8a9c	ldr	w1, [x8, #0x2c]
00000000003e8aa0	mov	x0, x19
00000000003e8aa4	bl	__ZN8SubIndex6InsertEi
00000000003e8aa8	add	x22, x22, #0x8
00000000003e8aac	b	0x3e8a28
00000000003e8ab0	ldr	x22, [x20, #0xf0]
00000000003e8ab4	ldr	x8, [x20, #0xf8]
00000000003e8ab8	cmp	x22, x8
00000000003e8abc	b.eq	0x3e89e4
00000000003e8ac0	ldr	x0, [x22]
00000000003e8ac4	ldr	x8, [x0]
00000000003e8ac8	ldr	x9, [x8, #0x1d0]
00000000003e8acc	mov	x8, sp
00000000003e8ad0	blr	x9
00000000003e8ad4	mov	x2, sp
00000000003e8ad8	mov	x0, x20
00000000003e8adc	mov	x1, x21
00000000003e8ae0	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000003e8ae4	cbz	w0, 0x3e8af8
00000000003e8ae8	ldr	x8, [x22]
00000000003e8aec	ldr	w1, [x8, #0x2c]
00000000003e8af0	mov	x0, x19
00000000003e8af4	bl	__ZN8SubIndex6InsertEi
00000000003e8af8	add	x22, x22, #0x8
00000000003e8afc	b	0x3e8ab4
```

### `CDPlasmidMap::GetSelectionLogicalBounds() const`

- **符号原名**：`__ZNK12CDPlasmidMap25GetSelectionLogicalBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
00000000003e8dc0	sub	sp, sp, #0x80
00000000003e8dc4	stp	x24, x23, [sp, #0x40]
00000000003e8dc8	stp	x22, x21, [sp, #0x50]
00000000003e8dcc	stp	x20, x19, [sp, #0x60]
00000000003e8dd0	stp	x29, x30, [sp, #0x70]
00000000003e8dd4	add	x29, sp, #0x70
00000000003e8dd8	mov	x19, x0
00000000003e8ddc	mov	x20, x8
00000000003e8de0	ldr	x8, [x0]
00000000003e8de4	ldr	x9, [x8, #0x1d0]
00000000003e8de8	mov	x8, x20
00000000003e8dec	blr	x9
00000000003e8df0	ldr	x8, [x19]
00000000003e8df4	ldr	x8, [x8, #0xd0]
00000000003e8df8	mov	x0, x19
00000000003e8dfc	blr	x8
00000000003e8e00	ldr	x8, [x0, #0x10]
00000000003e8e04	cbz	x8, 0x3e8f1c
00000000003e8e08	ldr	x22, [x19, #0x8]
00000000003e8e0c	add	x21, x19, #0x10
00000000003e8e10	cmp	x22, x21
00000000003e8e14	b.eq	0x3e8f1c
00000000003e8e18	mov	w23, #0x0
00000000003e8e1c	ldp	x24, x8, [x19, #0x108]
00000000003e8e20	cmp	x24, x8
00000000003e8e24	b.eq	0x3e8e7c
00000000003e8e28	ldr	x0, [x24]
00000000003e8e2c	ldr	w9, [x0, #0x2c]
00000000003e8e30	ldr	w10, [x22, #0x1c]
00000000003e8e34	cmp	w9, w10
00000000003e8e38	b.ne	0x3e8e74
00000000003e8e3c	add	x8, sp, #0x20
00000000003e8e40	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e8e44	tbz	w23, #0x0, 0x3e8e5c
00000000003e8e48	mov	x8, sp
00000000003e8e4c	add	x1, sp, #0x20
00000000003e8e50	mov	x0, x20
00000000003e8e54	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000003e8e58	b	0x3e8e64
00000000003e8e5c	ldp	q0, q1, [sp, #0x20]
00000000003e8e60	stp	q0, q1, [sp]
00000000003e8e64	ldp	q0, q1, [sp]
00000000003e8e68	stp	q0, q1, [x20]
00000000003e8e6c	ldr	x8, [x19, #0x110]
00000000003e8e70	mov	w23, #0x1
00000000003e8e74	add	x24, x24, #0x8
00000000003e8e78	b	0x3e8e20
00000000003e8e7c	ldp	x24, x8, [x19, #0xf0]
00000000003e8e80	cmp	x24, x8
00000000003e8e84	b.eq	0x3e8ee4
00000000003e8e88	ldr	x0, [x24]
00000000003e8e8c	ldr	w9, [x0, #0x2c]
00000000003e8e90	ldr	w10, [x22, #0x1c]
00000000003e8e94	cmp	w9, w10
00000000003e8e98	b.ne	0x3e8edc
00000000003e8e9c	ldr	x8, [x0]
00000000003e8ea0	ldr	x9, [x8, #0x1d0]
00000000003e8ea4	add	x8, sp, #0x20
00000000003e8ea8	blr	x9
00000000003e8eac	tbz	w23, #0x0, 0x3e8ec4
00000000003e8eb0	mov	x8, sp
00000000003e8eb4	add	x1, sp, #0x20
00000000003e8eb8	mov	x0, x20
00000000003e8ebc	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000003e8ec0	b	0x3e8ecc
00000000003e8ec4	ldp	q0, q1, [sp, #0x20]
00000000003e8ec8	stp	q0, q1, [sp]
00000000003e8ecc	ldp	q0, q1, [sp]
00000000003e8ed0	stp	q0, q1, [x20]
00000000003e8ed4	ldr	x8, [x19, #0xf8]
00000000003e8ed8	mov	w23, #0x1
00000000003e8edc	add	x24, x24, #0x8
00000000003e8ee0	b	0x3e8e80
00000000003e8ee4	ldr	x9, [x22, #0x8]
00000000003e8ee8	cbz	x9, 0x3e8efc
00000000003e8eec	mov	x8, x9
00000000003e8ef0	ldr	x9, [x9]
00000000003e8ef4	cbnz	x9, 0x3e8eec
00000000003e8ef8	b	0x3e8f10
00000000003e8efc	ldr	x8, [x22, #0x10]
00000000003e8f00	ldr	x9, [x8]
00000000003e8f04	cmp	x9, x22
00000000003e8f08	mov	x22, x8
00000000003e8f0c	b.ne	0x3e8efc
00000000003e8f10	mov	x22, x8
00000000003e8f14	cmp	x8, x21
00000000003e8f18	b.ne	0x3e8e1c
00000000003e8f1c	ldp	x29, x30, [sp, #0x70]
00000000003e8f20	ldp	x20, x19, [sp, #0x60]
00000000003e8f24	ldp	x22, x21, [sp, #0x50]
00000000003e8f28	ldp	x24, x23, [sp, #0x40]
00000000003e8f2c	add	sp, sp, #0x80
00000000003e8f30	ret
```

### `CDPlasmidMap::IsSubObjectInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK12CDPlasmidMap20IsSubObjectInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000003e8c74	sub	sp, sp, #0x50
00000000003e8c78	stp	x22, x21, [sp, #0x20]
00000000003e8c7c	stp	x20, x19, [sp, #0x30]
00000000003e8c80	stp	x29, x30, [sp, #0x40]
00000000003e8c84	add	x29, sp, #0x40
00000000003e8c88	mov	x19, x1
00000000003e8c8c	mov	x20, x0
00000000003e8c90	ldr	x8, [x0]
00000000003e8c94	ldr	x9, [x8, #0x1d0]
00000000003e8c98	mov	x8, sp
00000000003e8c9c	blr	x9
00000000003e8ca0	mov	x2, sp
00000000003e8ca4	mov	x0, x20
00000000003e8ca8	mov	x1, x19
00000000003e8cac	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000003e8cb0	tbz	w0, #0x0, 0x3e8cd0
00000000003e8cb4	mov	w21, #0x1
00000000003e8cb8	and	w0, w21, #0x1
00000000003e8cbc	ldp	x29, x30, [sp, #0x40]
00000000003e8cc0	ldp	x20, x19, [sp, #0x30]
00000000003e8cc4	ldp	x22, x21, [sp, #0x20]
00000000003e8cc8	add	sp, sp, #0x50
00000000003e8ccc	ret
00000000003e8cd0	ldr	x0, [x20, #0x160]
00000000003e8cd4	cbz	x0, 0x3e8cf0
00000000003e8cd8	ldr	x8, [x0]
00000000003e8cdc	ldr	x8, [x8, #0x288]
00000000003e8ce0	mov	x1, x19
00000000003e8ce4	blr	x8
00000000003e8ce8	mov	x21, x0
00000000003e8cec	b	0x3e8cf4
00000000003e8cf0	mov	w21, #0x0
00000000003e8cf4	ldp	x8, x9, [x20, #0x108]
00000000003e8cf8	cmp	x8, x9
00000000003e8cfc	ccmp	w21, #0x0, #0x0, ne
00000000003e8d00	b.ne	0x3e8d6c
00000000003e8d04	add	x22, x8, #0x8
00000000003e8d08	ldur	x8, [x22, #-0x8]
00000000003e8d0c	ldr	x0, [x8, #0x2b0]
00000000003e8d10	cbz	x0, 0x3e8d38
00000000003e8d14	ldr	x8, [x0]
00000000003e8d18	ldr	x9, [x8, #0x1d0]
00000000003e8d1c	mov	x8, sp
00000000003e8d20	blr	x9
00000000003e8d24	mov	x2, sp
00000000003e8d28	mov	x0, x20
00000000003e8d2c	mov	x1, x19
00000000003e8d30	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000003e8d34	orr	w21, w0, w21
00000000003e8d38	ldur	x0, [x22, #-0x8]
00000000003e8d3c	mov	x8, sp
00000000003e8d40	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e8d44	mov	x2, sp
00000000003e8d48	mov	x0, x20
00000000003e8d4c	mov	x1, x19
00000000003e8d50	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000003e8d54	orr	w21, w0, w21
00000000003e8d58	ldr	x8, [x20, #0x110]
00000000003e8d5c	cmp	x22, x8
00000000003e8d60	b.eq	0x3e8d6c
00000000003e8d64	add	x22, x22, #0x8
00000000003e8d68	tbz	w21, #0x0, 0x3e8d08
00000000003e8d6c	ldp	x8, x9, [x20, #0xf0]
00000000003e8d70	cmp	x8, x9
00000000003e8d74	b.eq	0x3e8cb8
00000000003e8d78	tbnz	w21, #0x0, 0x3e8cb8
00000000003e8d7c	add	x22, x8, #0x8
00000000003e8d80	ldur	x0, [x22, #-0x8]
00000000003e8d84	ldr	x8, [x0]
00000000003e8d88	ldr	x9, [x8, #0x1d0]
00000000003e8d8c	mov	x8, sp
00000000003e8d90	blr	x9
00000000003e8d94	mov	x2, sp
00000000003e8d98	mov	x0, x20
00000000003e8d9c	mov	x1, x19
00000000003e8da0	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000003e8da4	orr	w21, w0, w21
00000000003e8da8	ldr	x8, [x20, #0xf8]
00000000003e8dac	cmp	x22, x8
00000000003e8db0	b.eq	0x3e8cb8
00000000003e8db4	add	x22, x22, #0x8
00000000003e8db8	tbz	w21, #0x0, 0x3e8d80
00000000003e8dbc	b	0x3e8cb8
```

### `CDPlasmidMap::ShiftPlasmid(int, int, bool, double)`

- **符号原名**：`__ZN12CDPlasmidMap12ShiftPlasmidEiibd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000003ea05c	cmn	w1, #0x1
00000000003ea060	b.eq	0x3ea0f0
00000000003ea064	stp	x20, x19, [sp, #-0x20]!
00000000003ea068	stp	x29, x30, [sp, #0x10]
00000000003ea06c	add	x29, sp, #0x10
00000000003ea070	mov	x19, x0
00000000003ea074	ldp	x9, x10, [x0, #0xf0]
00000000003ea078	cmp	x9, x10
00000000003ea07c	b.eq	0x3ea0a0
00000000003ea080	mov	x8, x9
00000000003ea084	ldr	x11, [x8]
00000000003ea088	ldr	w11, [x11, #0x2c]
00000000003ea08c	cmp	w11, w1
00000000003ea090	b.eq	0x3ea0f4
00000000003ea094	add	x8, x8, #0x8
00000000003ea098	cmp	x8, x10
00000000003ea09c	b.ne	0x3ea084
00000000003ea0a0	ldp	x9, x10, [x19, #0x108]
00000000003ea0a4	cmp	x9, x10
00000000003ea0a8	b.eq	0x3ea190
00000000003ea0ac	mov	x8, x9
00000000003ea0b0	ldr	x11, [x8]
00000000003ea0b4	ldr	w11, [x11, #0x2c]
00000000003ea0b8	cmp	w11, w1
00000000003ea0bc	b.eq	0x3ea0dc
00000000003ea0c0	add	x8, x8, #0x8
00000000003ea0c4	cmp	x8, x10
00000000003ea0c8	b.ne	0x3ea0b0
00000000003ea0cc	b	0x3ea190
00000000003ea0d0	add	x9, x9, #0x8
00000000003ea0d4	cmp	x9, x10
00000000003ea0d8	b.eq	0x3ea180
00000000003ea0dc	ldr	x8, [x9]
00000000003ea0e0	ldr	w11, [x8, #0x2c]
00000000003ea0e4	cmp	w11, w1
00000000003ea0e8	b.ne	0x3ea0d0
00000000003ea0ec	b	0x3ea184
00000000003ea0f0	ret
00000000003ea0f4	ldr	x8, [x9]
00000000003ea0f8	ldr	w11, [x8, #0x2c]
00000000003ea0fc	cmp	w11, w1
00000000003ea100	cbz	w3, 0x3ea12c
00000000003ea104	b.eq	0x3ea11c
00000000003ea108	add	x11, x9, #0x8
00000000003ea10c	ldr	x8, [x11], #0x8
00000000003ea110	ldr	w12, [x8, #0x2c]
00000000003ea114	cmp	w12, w1
00000000003ea118	b.ne	0x3ea10c
00000000003ea11c	ldr	w8, [x8, #0x244]
00000000003ea120	cmp	w8, w2
00000000003ea124	b.gt	0x3ea150
00000000003ea128	b	0x3ea190
00000000003ea12c	b.eq	0x3ea144
00000000003ea130	add	x11, x9, #0x8
00000000003ea134	ldr	x8, [x11], #0x8
00000000003ea138	ldr	w12, [x8, #0x2c]
00000000003ea13c	cmp	w12, w1
00000000003ea140	b.ne	0x3ea134
00000000003ea144	ldr	w8, [x8, #0x240]
00000000003ea148	cmp	w8, w2
00000000003ea14c	b.ge	0x3ea190
00000000003ea150	ldr	x8, [x9]
00000000003ea154	ldr	w11, [x8, #0x2c]
00000000003ea158	cmp	w11, w1
00000000003ea15c	b.eq	0x3ea170
00000000003ea160	add	x9, x9, #0x8
00000000003ea164	cmp	x9, x10
00000000003ea168	b.ne	0x3ea150
00000000003ea16c	mov	x8, #0x0
00000000003ea170	mov	x0, x19
00000000003ea174	mov	x1, x8
00000000003ea178	bl	__ZN12CDPlasmidMap12ShiftPlasmidEP15CDPlasmidRegionibd
00000000003ea17c	b	0x3ea190
00000000003ea180	mov	x8, #0x0
00000000003ea184	mov	x0, x19
00000000003ea188	mov	x1, x8
00000000003ea18c	bl	__ZN12CDPlasmidMap11ShiftMarkerEP15CDPlasmidMarkerid
00000000003ea190	ldr	x8, [x19]
00000000003ea194	ldr	x1, [x8, #0xb0]
00000000003ea198	mov	x0, x19
00000000003ea19c	ldp	x29, x30, [sp, #0x10]
00000000003ea1a0	ldp	x20, x19, [sp], #0x20
00000000003ea1a4	br	x1
```

### `CDPlasmidMap::ShiftPlasmid(int, cs::PointTemplate3D<double> const&, bool, double)`

- **符号原名**：`__ZN12CDPlasmidMap12ShiftPlasmidEiRKN2cs15PointTemplate3DIdEEbd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
00000000003e9f18	cmn	w1, #0x1
00000000003e9f1c	b.eq	0x3ea058
00000000003e9f20	stp	d13, d12, [sp, #-0x60]!
00000000003e9f24	stp	d11, d10, [sp, #0x10]
00000000003e9f28	stp	d9, d8, [sp, #0x20]
00000000003e9f2c	stp	x22, x21, [sp, #0x30]
00000000003e9f30	stp	x20, x19, [sp, #0x40]
00000000003e9f34	stp	x29, x30, [sp, #0x50]
00000000003e9f38	add	x29, sp, #0x50
00000000003e9f3c	fmov	d8, d0
00000000003e9f40	mov	x20, x3
00000000003e9f44	mov	x22, x2
00000000003e9f48	mov	x21, x1
00000000003e9f4c	mov	x19, x0
00000000003e9f50	movi	d9, #0000000000000000
00000000003e9f54	ldp	d0, d10, [x0, #0x128]
00000000003e9f58	fmul	d1, d0, d9
00000000003e9f5c	ldr	w8, [x0, #0x120]
00000000003e9f60	scvtf	d11, w8
00000000003e9f64	fadd	d12, d0, d1
00000000003e9f68	fdiv	d0, d9, d11
00000000003e9f6c	adrp	x8, 415 ; 0x588000
00000000003e9f70	ldr	d1, [x8, #0x538]
00000000003e9f74	fmul	d0, d0, d1
00000000003e9f78	ldr	d13, [x0, #0x138]
00000000003e9f7c	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e9f80	fmul	d2, d12, d0
00000000003e9f84	fmadd	d2, d1, d9, d2
00000000003e9f88	fadd	d2, d10, d2
00000000003e9f8c	fmul	d0, d0, d9
00000000003e9f90	fmsub	d0, d12, d1, d0
00000000003e9f94	fadd	d0, d13, d0
00000000003e9f98	fsub	d1, d2, d10
00000000003e9f9c	fsub	d0, d0, d13
00000000003e9fa0	ldp	d2, d3, [x22]
00000000003e9fa4	fsub	d2, d2, d10
00000000003e9fa8	fsub	d3, d3, d13
00000000003e9fac	fneg	d4, d0
00000000003e9fb0	fmul	d4, d2, d4
00000000003e9fb4	fmadd	d9, d1, d3, d4
00000000003e9fb8	fmul	d4, d3, d0
00000000003e9fbc	fmadd	d4, d1, d2, d4
00000000003e9fc0	fmul	d0, d0, d0
00000000003e9fc4	fmadd	d0, d1, d1, d0
00000000003e9fc8	fsqrt	d0, d0
00000000003e9fcc	fdiv	d0, d4, d0
00000000003e9fd0	fmul	d1, d3, d3
00000000003e9fd4	fmadd	d1, d2, d2, d1
00000000003e9fd8	fsqrt	d1, d1
00000000003e9fdc	fdiv	d0, d0, d1
00000000003e9fe0	bl	0x575b3c ; symbol stub for: _acos
00000000003e9fe4	adrp	x8, 415 ; 0x588000
00000000003e9fe8	ldr	d1, [x8, #0x580]
00000000003e9fec	fmul	d0, d0, d1
00000000003e9ff0	adrp	x8, 417 ; 0x58a000
00000000003e9ff4	ldr	d1, [x8, #0xa90]
00000000003e9ff8	fdiv	d0, d0, d1
00000000003e9ffc	adrp	x8, 415 ; 0x588000
00000000003ea000	ldr	d1, [x8, #0xc68]
00000000003ea004	fsub	d2, d1, d0
00000000003ea008	fcmp	d9, #0.0
00000000003ea00c	fcsel	d0, d2, d0, mi
00000000003ea010	fmul	d0, d0, d11
00000000003ea014	fdiv	d0, d0, d1
00000000003ea018	fcvtzs	w2, d0
00000000003ea01c	mov	x0, x19
00000000003ea020	mov	x1, x21
00000000003ea024	mov	x3, x20
00000000003ea028	fmov	d0, d8
00000000003ea02c	bl	__ZN12CDPlasmidMap12ShiftPlasmidEiibd
00000000003ea030	ldr	x8, [x19]
00000000003ea034	ldr	x1, [x8, #0xb0]
00000000003ea038	mov	x0, x19
00000000003ea03c	ldp	x29, x30, [sp, #0x50]
00000000003ea040	ldp	x20, x19, [sp, #0x40]
00000000003ea044	ldp	x22, x21, [sp, #0x30]
00000000003ea048	ldp	d9, d8, [sp, #0x20]
00000000003ea04c	ldp	d11, d10, [sp, #0x10]
00000000003ea050	ldp	d13, d12, [sp], #0x60
00000000003ea054	br	x1
00000000003ea058	ret
```

### `CDPlasmidMap::DeleteMarker()`

- **符号原名**：`__ZN12CDPlasmidMap12DeleteMarkerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
00000000003eae88	stp	x22, x21, [sp, #-0x30]!
00000000003eae8c	stp	x20, x19, [sp, #0x10]
00000000003eae90	stp	x29, x30, [sp, #0x20]
00000000003eae94	add	x29, sp, #0x20
00000000003eae98	mov	x19, x0
00000000003eae9c	ldr	x0, [x0, #0x70]
00000000003eaea0	mov	w1, #0x0
00000000003eaea4	bl	__ZN4Page10EndEditingEb
00000000003eaea8	ldr	x8, [x19]
00000000003eaeac	ldr	x8, [x8, #0x1c0]
00000000003eaeb0	mov	x0, x19
00000000003eaeb4	blr	x8
00000000003eaeb8	ldr	x8, [x19]
00000000003eaebc	ldr	x8, [x8, #0xd8]
00000000003eaec0	mov	x0, x19
00000000003eaec4	blr	x8
00000000003eaec8	ldr	x8, [x0, #0x10]
00000000003eaecc	cbz	x8, 0x3eaf94
00000000003eaed0	ldr	x8, [x19]
00000000003eaed4	ldr	x8, [x8, #0xd8]
00000000003eaed8	mov	x0, x19
00000000003eaedc	blr	x8
00000000003eaee0	ldr	x20, [x0]
00000000003eaee4	ldr	x8, [x19]
00000000003eaee8	ldr	x8, [x8, #0xd8]
00000000003eaeec	mov	x0, x19
00000000003eaef0	blr	x8
00000000003eaef4	add	x8, x0, #0x8
00000000003eaef8	cmp	x20, x8
00000000003eaefc	b.eq	0x3eafa0
00000000003eaf00	ldp	x8, x9, [x19, #0x108]
00000000003eaf04	cmp	x8, x9
00000000003eaf08	b.eq	0x3eaf38
00000000003eaf0c	ldr	w10, [x20, #0x1c]
00000000003eaf10	ldr	x1, [x8]
00000000003eaf14	ldr	w11, [x1, #0x2c]
00000000003eaf18	cmp	w11, w10
00000000003eaf1c	b.eq	0x3eaf30
00000000003eaf20	add	x8, x8, #0x8
00000000003eaf24	cmp	x8, x9
00000000003eaf28	b.ne	0x3eaf10
00000000003eaf2c	b	0x3eaf38
00000000003eaf30	mov	x0, x19
00000000003eaf34	bl	__ZN12CDPlasmidMap12DeleteMarkerEP15CDPlasmidMarker
00000000003eaf38	ldr	x8, [x20, #0x8]
00000000003eaf3c	cbz	x8, 0x3eaf50
00000000003eaf40	mov	x21, x8
00000000003eaf44	ldr	x8, [x8]
00000000003eaf48	cbnz	x8, 0x3eaf40
00000000003eaf4c	b	0x3eaf64
00000000003eaf50	ldr	x21, [x20, #0x10]
00000000003eaf54	ldr	x8, [x21]
00000000003eaf58	cmp	x8, x20
00000000003eaf5c	mov	x20, x21
00000000003eaf60	b.ne	0x3eaf50
00000000003eaf64	ldr	x8, [x19]
00000000003eaf68	ldr	x8, [x8, #0xd8]
00000000003eaf6c	mov	x0, x19
00000000003eaf70	blr	x8
00000000003eaf74	add	x8, x0, #0x8
00000000003eaf78	mov	x20, x21
00000000003eaf7c	cmp	x21, x8
00000000003eaf80	b.ne	0x3eaf00
00000000003eaf84	b	0x3eafa0
00000000003eaf88	ldr	x1, [x8]
00000000003eaf8c	mov	x0, x19
00000000003eaf90	bl	__ZN12CDPlasmidMap12DeleteMarkerEP15CDPlasmidMarker
00000000003eaf94	ldp	x8, x9, [x19, #0x108]
00000000003eaf98	cmp	x8, x9
00000000003eaf9c	b.ne	0x3eaf88
00000000003eafa0	ldr	x8, [x19]
00000000003eafa4	ldr	x8, [x8, #0xb0]
00000000003eafa8	mov	x0, x19
00000000003eafac	blr	x8
00000000003eafb0	ldr	x8, [x19]
00000000003eafb4	ldr	x1, [x8, #0x1c0]
00000000003eafb8	mov	x0, x19
00000000003eafbc	ldp	x29, x30, [sp, #0x20]
00000000003eafc0	ldp	x20, x19, [sp, #0x10]
00000000003eafc4	ldp	x22, x21, [sp], #0x30
00000000003eafc8	br	x1
```

### `CDPlasmidMap::GetOwnBounds() const`

- **符号原名**：`__ZNK12CDPlasmidMap12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000003e8074	sub	sp, sp, #0x70
00000000003e8078	stp	x22, x21, [sp, #0x40]
00000000003e807c	stp	x20, x19, [sp, #0x50]
00000000003e8080	stp	x29, x30, [sp, #0x60]
00000000003e8084	add	x29, sp, #0x60
00000000003e8088	mov	x19, x0
00000000003e808c	mov	x20, x8
00000000003e8090	ldr	x8, [x0]
00000000003e8094	ldr	x8, [x8, #0xb8]
00000000003e8098	blr	x8
00000000003e809c	ldr	x0, [x19, #0x150]
00000000003e80a0	ldr	x8, [x0]
00000000003e80a4	ldr	x9, [x8, #0x1d0]
00000000003e80a8	mov	x8, x20
00000000003e80ac	blr	x9
00000000003e80b0	ldr	x21, [x19, #0x108]
00000000003e80b4	ldr	x8, [x19, #0x110]
00000000003e80b8	cmp	x21, x8
00000000003e80bc	b.eq	0x3e80f0
00000000003e80c0	ldr	x0, [x21], #0x8
00000000003e80c4	ldr	x8, [x0]
00000000003e80c8	ldr	x9, [x8, #0x1d0]
00000000003e80cc	mov	x8, sp
00000000003e80d0	blr	x9
00000000003e80d4	add	x8, sp, #0x20
00000000003e80d8	mov	x1, sp
00000000003e80dc	mov	x0, x20
00000000003e80e0	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000003e80e4	ldp	q0, q1, [sp, #0x20]
00000000003e80e8	stp	q0, q1, [x20]
00000000003e80ec	b	0x3e80b4
00000000003e80f0	ldr	x0, [x19, #0x158]
00000000003e80f4	cbz	x0, 0x3e8120
00000000003e80f8	ldr	x8, [x0]
00000000003e80fc	ldr	x9, [x8, #0x1d0]
00000000003e8100	mov	x8, sp
00000000003e8104	blr	x9
00000000003e8108	add	x8, sp, #0x20
00000000003e810c	mov	x1, sp
00000000003e8110	mov	x0, x20
00000000003e8114	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000003e8118	ldp	q0, q1, [sp, #0x20]
00000000003e811c	stp	q0, q1, [x20]
00000000003e8120	ldr	x0, [x19, #0x160]
00000000003e8124	cbz	x0, 0x3e8150
00000000003e8128	ldr	x8, [x0]
00000000003e812c	ldr	x9, [x8, #0x1d0]
00000000003e8130	mov	x8, sp
00000000003e8134	blr	x9
00000000003e8138	add	x8, sp, #0x20
00000000003e813c	mov	x1, sp
00000000003e8140	mov	x0, x20
00000000003e8144	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000003e8148	ldp	q0, q1, [sp, #0x20]
00000000003e814c	stp	q0, q1, [x20]
00000000003e8150	ldr	x21, [x19, #0xf0]
00000000003e8154	ldr	x8, [x19, #0xf8]
00000000003e8158	cmp	x21, x8
00000000003e815c	b.eq	0x3e8190
00000000003e8160	ldr	x0, [x21], #0x8
00000000003e8164	ldr	x8, [x0]
00000000003e8168	ldr	x9, [x8, #0x1d0]
00000000003e816c	mov	x8, sp
00000000003e8170	blr	x9
00000000003e8174	add	x8, sp, #0x20
00000000003e8178	mov	x1, sp
00000000003e817c	mov	x0, x20
00000000003e8180	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000003e8184	ldp	q0, q1, [sp, #0x20]
00000000003e8188	stp	q0, q1, [x20]
00000000003e818c	b	0x3e8154
00000000003e8190	ldp	x29, x30, [sp, #0x60]
00000000003e8194	ldp	x20, x19, [sp, #0x50]
00000000003e8198	ldp	x22, x21, [sp, #0x40]
00000000003e819c	add	sp, sp, #0x70
00000000003e81a0	ret
```

### `CDPlasmidMap::ShiftPlasmid(CDPlasmidRegion*, int, bool, double)`

- **符号原名**：`__ZN12CDPlasmidMap12ShiftPlasmidEP15CDPlasmidRegionibd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000003ea1a8	stp	d9, d8, [sp, #-0x50]!
00000000003ea1ac	stp	x24, x23, [sp, #0x10]
00000000003ea1b0	stp	x22, x21, [sp, #0x20]
00000000003ea1b4	stp	x20, x19, [sp, #0x30]
00000000003ea1b8	stp	x29, x30, [sp, #0x40]
00000000003ea1bc	add	x29, sp, #0x40
00000000003ea1c0	cmp	w2, #0x1
00000000003ea1c4	b.lt	0x3ea1dc
00000000003ea1c8	mov	x21, x2
00000000003ea1cc	mov	x19, x0
00000000003ea1d0	ldr	w8, [x0, #0x120]
00000000003ea1d4	cmp	w8, w2
00000000003ea1d8	b.ge	0x3ea1f4
00000000003ea1dc	ldp	x29, x30, [sp, #0x40]
00000000003ea1e0	ldp	x20, x19, [sp, #0x30]
00000000003ea1e4	ldp	x22, x21, [sp, #0x20]
00000000003ea1e8	ldp	x24, x23, [sp, #0x10]
00000000003ea1ec	ldp	d9, d8, [sp], #0x50
00000000003ea1f0	ret
00000000003ea1f4	fmov	d8, d0
00000000003ea1f8	mov	x22, x3
00000000003ea1fc	mov	x20, x1
00000000003ea200	mov	w0, #0x38
00000000003ea204	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ea208	mov	x23, x0
00000000003ea20c	ldr	x8, [x20, #0x70]
00000000003ea210	ldr	x1, [x8, #0x8]
00000000003ea214	mov	w2, #0xcb
00000000003ea218	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003ea21c	adrp	x8, 699 ; 0x6a5000
00000000003ea220	add	x8, x8, #0x438
00000000003ea224	str	x8, [x23]
00000000003ea228	str	x20, [x23, #0x18]
00000000003ea22c	ldr	d0, [x20, #0x240]
00000000003ea230	ldr	d1, [x20, #0x248]
00000000003ea234	stp	d0, d1, [x23, #0x20]
00000000003ea238	ldr	x8, [x20, #0x258]
00000000003ea23c	str	x8, [x23, #0x30]
00000000003ea240	ldr	x8, [x19]
00000000003ea244	ldr	x8, [x8, #0x1c8]
00000000003ea248	mov	x0, x19
00000000003ea24c	mov	x1, x23
00000000003ea250	mov	w2, #0x0
00000000003ea254	blr	x8
00000000003ea258	cbz	w22, 0x3ea270
00000000003ea25c	ldr	w8, [x20, #0x240]
00000000003ea260	cmp	w8, w21
00000000003ea264	b.eq	0x3ea290
00000000003ea268	str	w21, [x20, #0x240]
00000000003ea26c	b	0x3ea280
00000000003ea270	ldr	w8, [x20, #0x244]
00000000003ea274	cmp	w8, w21
00000000003ea278	b.eq	0x3ea290
00000000003ea27c	str	w21, [x20, #0x244]
00000000003ea280	ldr	x0, [x20, #0x258]
00000000003ea284	ldr	x8, [x0]
00000000003ea288	ldr	x8, [x8, #0xb0]
00000000003ea28c	blr	x8
00000000003ea290	mov	x0, x20
00000000003ea294	mov	w1, #0x1
00000000003ea298	fmov	d0, d8
00000000003ea29c	bl	__ZN15CDPlasmidRegion6UpdateEbd
00000000003ea2a0	ldr	x8, [x19]
00000000003ea2a4	ldr	x1, [x8, #0xb0]
00000000003ea2a8	mov	x0, x19
00000000003ea2ac	ldp	x29, x30, [sp, #0x40]
00000000003ea2b0	ldp	x20, x19, [sp, #0x30]
00000000003ea2b4	ldp	x22, x21, [sp, #0x20]
00000000003ea2b8	ldp	x24, x23, [sp, #0x10]
00000000003ea2bc	ldp	d9, d8, [sp], #0x50
00000000003ea2c0	br	x1
00000000003ea2c4	mov	x19, x0
00000000003ea2c8	mov	x0, x23
00000000003ea2cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ea2d0	mov	x0, x19
00000000003ea2d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::DeleteRegion(CDPlasmidRegion*)`

- **符号原名**：`__ZN12CDPlasmidMap12DeleteRegionEP15CDPlasmidRegion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000003e78a4	stp	x22, x21, [sp, #-0x30]!
00000000003e78a8	stp	x20, x19, [sp, #0x10]
00000000003e78ac	stp	x29, x30, [sp, #0x20]
00000000003e78b0	add	x29, sp, #0x20
00000000003e78b4	mov	x20, x1
00000000003e78b8	mov	x19, x0
00000000003e78bc	ldr	x8, [x0]
00000000003e78c0	ldr	x8, [x8, #0x1c0]
00000000003e78c4	blr	x8
00000000003e78c8	ldp	x21, x8, [x19, #0xf0]
00000000003e78cc	cmp	x21, x8
00000000003e78d0	b.eq	0x3e78f0
00000000003e78d4	ldr	x9, [x21]
00000000003e78d8	cmp	x9, x20
00000000003e78dc	b.eq	0x3e78f0
00000000003e78e0	add	x21, x21, #0x8
00000000003e78e4	cmp	x21, x8
00000000003e78e8	b.ne	0x3e78d4
00000000003e78ec	mov	x21, x8
00000000003e78f0	cmp	x21, x8
00000000003e78f4	b.eq	0x3e79ac
00000000003e78f8	mov	w0, #0x40
00000000003e78fc	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e7900	mov	x22, x0
00000000003e7904	mov	x1, x19
00000000003e7908	mov	w2, #0x0
00000000003e790c	bl	__ZN26UndoAddRemovePlasmidRegionC2EP12CDPlasmidMapb
00000000003e7910	ldr	x8, [x19]
00000000003e7914	ldr	x8, [x8, #0x1c8]
00000000003e7918	mov	x0, x19
00000000003e791c	mov	x1, x22
00000000003e7920	mov	w2, #0x1
00000000003e7924	blr	x8
00000000003e7928	ldr	x9, [x21]
00000000003e792c	ldr	x8, [x9, #0x260]
00000000003e7930	ldr	x9, [x9, #0x268]
00000000003e7934	cmp	x8, x9
00000000003e7938	b.eq	0x3e794c
00000000003e793c	ldr	x1, [x8]
00000000003e7940	mov	x0, x19
00000000003e7944	bl	__ZN12CDPlasmidMap12DeleteMarkerEP15CDPlasmidMarker
00000000003e7948	b	0x3e7928
00000000003e794c	add	x1, x21, #0x8
00000000003e7950	ldr	x8, [x19, #0xf8]
00000000003e7954	subs	x22, x8, x1
00000000003e7958	b.eq	0x3e7968
00000000003e795c	mov	x0, x21
00000000003e7960	mov	x2, x22
00000000003e7964	bl	0x575e9c ; symbol stub for: _memmove
00000000003e7968	add	x8, x21, x22
00000000003e796c	str	x8, [x19, #0xf8]
00000000003e7970	ldr	x8, [x20]
00000000003e7974	ldr	x8, [x8, #0x270]
00000000003e7978	mov	x0, x20
00000000003e797c	blr	x8
00000000003e7980	ldr	x8, [x19]
00000000003e7984	ldr	x8, [x8, #0xb0]
00000000003e7988	mov	x0, x19
00000000003e798c	blr	x8
00000000003e7990	ldr	x8, [x19]
00000000003e7994	ldr	x1, [x8, #0x1c0]
00000000003e7998	mov	x0, x19
00000000003e799c	ldp	x29, x30, [sp, #0x20]
00000000003e79a0	ldp	x20, x19, [sp, #0x10]
00000000003e79a4	ldp	x22, x21, [sp], #0x30
00000000003e79a8	br	x1
00000000003e79ac	ldp	x29, x30, [sp, #0x20]
00000000003e79b0	ldp	x20, x19, [sp, #0x10]
00000000003e79b4	ldp	x22, x21, [sp], #0x30
00000000003e79b8	ret
00000000003e79bc	mov	x19, x0
00000000003e79c0	mov	x0, x22
00000000003e79c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e79c8	mov	x0, x19
00000000003e79cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK12CDPlasmidMap15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000003e8b48	sub	sp, sp, #0x40
00000000003e8b4c	stp	x20, x19, [sp, #0x20]
00000000003e8b50	stp	x29, x30, [sp, #0x30]
00000000003e8b54	add	x29, sp, #0x30
00000000003e8b58	mov	x19, x1
00000000003e8b5c	mov	x20, x0
00000000003e8b60	ldr	x8, [x0]
00000000003e8b64	ldr	x8, [x8, #0x70]
00000000003e8b68	blr	x8
00000000003e8b6c	cmn	w0, #0x1
00000000003e8b70	b.eq	0x3e8c00
00000000003e8b74	ldp	x8, x10, [x20, #0x108]
00000000003e8b78	cmp	x8, x10
00000000003e8b7c	b.eq	0x3e8ba0
00000000003e8b80	mov	x9, x8
00000000003e8b84	ldr	x11, [x9]
00000000003e8b88	ldr	w11, [x11, #0x2c]
00000000003e8b8c	cmp	w11, w0
00000000003e8b90	b.eq	0x3e8bd0
00000000003e8b94	add	x9, x9, #0x8
00000000003e8b98	cmp	x9, x10
00000000003e8b9c	b.ne	0x3e8b84
00000000003e8ba0	ldp	x8, x9, [x20, #0xf0]
00000000003e8ba4	cmp	x8, x9
00000000003e8ba8	b.eq	0x3e8c64
00000000003e8bac	mov	x10, x8
00000000003e8bb0	ldr	x11, [x10]
00000000003e8bb4	ldr	w11, [x11, #0x2c]
00000000003e8bb8	cmp	w11, w0
00000000003e8bbc	b.eq	0x3e8c18
00000000003e8bc0	add	x10, x10, #0x8
00000000003e8bc4	cmp	x10, x9
00000000003e8bc8	b.ne	0x3e8bb0
00000000003e8bcc	b	0x3e8c64
00000000003e8bd0	ldr	x9, [x8]
00000000003e8bd4	ldr	w11, [x9, #0x2c]
00000000003e8bd8	cmp	w11, w0
00000000003e8bdc	b.eq	0x3e8bf0
00000000003e8be0	add	x8, x8, #0x8
00000000003e8be4	cmp	x8, x10
00000000003e8be8	b.ne	0x3e8bd0
00000000003e8bec	mov	x9, #0x0
00000000003e8bf0	mov	x8, sp
00000000003e8bf4	mov	x0, x9
00000000003e8bf8	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e8bfc	b	0x3e8c50
00000000003e8c00	mov	x0, x20
00000000003e8c04	mov	x1, x19
00000000003e8c08	ldp	x29, x30, [sp, #0x30]
00000000003e8c0c	ldp	x20, x19, [sp, #0x20]
00000000003e8c10	add	sp, sp, #0x40
00000000003e8c14	b	__ZNK8CDObject15HighlightObjectERK21ObjectHighlighterBase
00000000003e8c18	ldr	x9, [x8]
00000000003e8c1c	ldr	w10, [x9, #0x2c]
00000000003e8c20	cmp	w10, w0
00000000003e8c24	b.eq	0x3e8c3c
00000000003e8c28	add	x8, x8, #0x8
00000000003e8c2c	ldr	x9, [x8], #0x8
00000000003e8c30	ldr	w10, [x9, #0x2c]
00000000003e8c34	cmp	w10, w0
00000000003e8c38	b.ne	0x3e8c2c
00000000003e8c3c	ldr	x8, [x9]
00000000003e8c40	ldr	x10, [x8, #0x1d0]
00000000003e8c44	mov	x8, sp
00000000003e8c48	mov	x0, x9
00000000003e8c4c	blr	x10
00000000003e8c50	ldr	x8, [x19]
00000000003e8c54	ldr	x8, [x8, #0x60]
00000000003e8c58	mov	x1, sp
00000000003e8c5c	mov	x0, x19
00000000003e8c60	blr	x8
00000000003e8c64	ldp	x29, x30, [sp, #0x30]
00000000003e8c68	ldp	x20, x19, [sp, #0x20]
00000000003e8c6c	add	sp, sp, #0x40
00000000003e8c70	ret
```

### `CDPlasmidMap::SetLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12CDPlasmidMap8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000003e7d10	stp	x22, x21, [sp, #-0x30]!
00000000003e7d14	stp	x20, x19, [sp, #0x10]
00000000003e7d18	stp	x29, x30, [sp, #0x20]
00000000003e7d1c	add	x29, sp, #0x20
00000000003e7d20	mov	x20, x1
00000000003e7d24	mov	x19, x0
00000000003e7d28	ldr	x21, [x0, #0x160]
00000000003e7d2c	cbnz	x21, 0x3e7d60
00000000003e7d30	mov	w0, #0x210
00000000003e7d34	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e7d38	mov	x21, x0
00000000003e7d3c	ldr	x1, [x19, #0x70]
00000000003e7d40	mov	x2, #0x0
00000000003e7d44	mov	w3, #0x1
00000000003e7d48	bl	__ZN6CDTextC1EP4PagePKS_b
00000000003e7d4c	str	x21, [x19, #0x160]
00000000003e7d50	mov	x0, x21
00000000003e7d54	mov	w1, #0x1
00000000003e7d58	bl	__ZN6CDText7SetJustEc
00000000003e7d5c	ldr	x21, [x19, #0x160]
00000000003e7d60	ldrb	w9, [x21, #0x107]
00000000003e7d64	sxtb	w8, w9
00000000003e7d68	ldr	x10, [x21, #0xf8]
00000000003e7d6c	cmp	w8, #0x0
00000000003e7d70	csel	x2, x10, x9, lt
00000000003e7d74	ldrb	w8, [x20, #0x17]
00000000003e7d78	sxtb	w10, w8
00000000003e7d7c	ldr	x11, [x20, #0x8]
00000000003e7d80	cmp	w10, #0x0
00000000003e7d84	csel	x8, x11, x8, lt
00000000003e7d88	cmp	x2, x8
00000000003e7d8c	b.ne	0x3e7de8
00000000003e7d90	add	x8, x21, #0xf0
00000000003e7d94	ldr	x11, [x20]
00000000003e7d98	cmp	w10, #0x0
00000000003e7d9c	csel	x1, x11, x20, lt
00000000003e7da0	tbnz	w9, #0x7, 0x3e7ddc
00000000003e7da4	cbz	x2, 0x3e7dcc
00000000003e7da8	sub	x9, x9, #0x1
00000000003e7dac	ldrb	w10, [x8], #0x1
00000000003e7db0	ldrb	w11, [x1], #0x1
00000000003e7db4	cmp	w10, w11
00000000003e7db8	ccmp	x9, #0x0, #0x4, eq
00000000003e7dbc	sub	x9, x9, #0x1
00000000003e7dc0	b.ne	0x3e7dac
00000000003e7dc4	cmp	w10, w11
00000000003e7dc8	b.ne	0x3e7de8
00000000003e7dcc	ldp	x29, x30, [sp, #0x20]
00000000003e7dd0	ldp	x20, x19, [sp, #0x10]
00000000003e7dd4	ldp	x22, x21, [sp], #0x30
00000000003e7dd8	ret
00000000003e7ddc	ldr	x0, [x8]
00000000003e7de0	bl	0x575e84 ; symbol stub for: _memcmp
00000000003e7de4	cbz	w0, 0x3e7dcc
00000000003e7de8	mov	x0, x21
00000000003e7dec	bl	__ZN6CDText15ResetLineStartsEv
00000000003e7df0	ldr	x0, [x19, #0x160]
00000000003e7df4	ldr	x8, [x0]
00000000003e7df8	ldr	x8, [x8, #0x480]
00000000003e7dfc	mov	x1, x20
00000000003e7e00	mov	w2, #0x0
00000000003e7e04	blr	x8
00000000003e7e08	ldr	x8, [x19]
00000000003e7e0c	ldr	x1, [x8, #0xb0]
00000000003e7e10	mov	x0, x19
00000000003e7e14	ldp	x29, x30, [sp, #0x20]
00000000003e7e18	ldp	x20, x19, [sp, #0x10]
00000000003e7e1c	ldp	x22, x21, [sp], #0x30
00000000003e7e20	br	x1
00000000003e7e24	mov	x19, x0
00000000003e7e28	mov	x0, x21
00000000003e7e2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7e30	mov	x0, x19
00000000003e7e34	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::DeleteRegion()`

- **符号原名**：`__ZN12CDPlasmidMap12DeleteRegionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000003ead64	stp	x22, x21, [sp, #-0x30]!
00000000003ead68	stp	x20, x19, [sp, #0x10]
00000000003ead6c	stp	x29, x30, [sp, #0x20]
00000000003ead70	add	x29, sp, #0x20
00000000003ead74	mov	x19, x0
00000000003ead78	ldr	x8, [x0]
00000000003ead7c	ldr	x8, [x8, #0xd8]
00000000003ead80	blr	x8
00000000003ead84	ldr	x8, [x0, #0x10]
00000000003ead88	cbz	x8, 0x3eae50
00000000003ead8c	ldr	x8, [x19]
00000000003ead90	ldr	x8, [x8, #0xd8]
00000000003ead94	mov	x0, x19
00000000003ead98	blr	x8
00000000003ead9c	ldr	x20, [x0]
00000000003eada0	ldr	x8, [x19]
00000000003eada4	ldr	x8, [x8, #0xd8]
00000000003eada8	mov	x0, x19
00000000003eadac	blr	x8
00000000003eadb0	add	x8, x0, #0x8
00000000003eadb4	cmp	x20, x8
00000000003eadb8	b.eq	0x3eae5c
00000000003eadbc	ldp	x8, x9, [x19, #0xf0]
00000000003eadc0	cmp	x8, x9
00000000003eadc4	b.eq	0x3eadf4
00000000003eadc8	ldr	w10, [x20, #0x1c]
00000000003eadcc	ldr	x1, [x8]
00000000003eadd0	ldr	w11, [x1, #0x2c]
00000000003eadd4	cmp	w11, w10
00000000003eadd8	b.eq	0x3eadec
00000000003eaddc	add	x8, x8, #0x8
00000000003eade0	cmp	x8, x9
00000000003eade4	b.ne	0x3eadcc
00000000003eade8	b	0x3eadf4
00000000003eadec	mov	x0, x19
00000000003eadf0	bl	__ZN12CDPlasmidMap12DeleteRegionEP15CDPlasmidRegion
00000000003eadf4	ldr	x8, [x20, #0x8]
00000000003eadf8	cbz	x8, 0x3eae0c
00000000003eadfc	mov	x21, x8
00000000003eae00	ldr	x8, [x8]
00000000003eae04	cbnz	x8, 0x3eadfc
00000000003eae08	b	0x3eae20
00000000003eae0c	ldr	x21, [x20, #0x10]
00000000003eae10	ldr	x8, [x21]
00000000003eae14	cmp	x8, x20
00000000003eae18	mov	x20, x21
00000000003eae1c	b.ne	0x3eae0c
00000000003eae20	ldr	x8, [x19]
00000000003eae24	ldr	x8, [x8, #0xd8]
00000000003eae28	mov	x0, x19
00000000003eae2c	blr	x8
00000000003eae30	add	x8, x0, #0x8
00000000003eae34	mov	x20, x21
00000000003eae38	cmp	x21, x8
00000000003eae3c	b.ne	0x3eadbc
00000000003eae40	b	0x3eae5c
00000000003eae44	ldr	x1, [x8]
00000000003eae48	mov	x0, x19
00000000003eae4c	bl	__ZN12CDPlasmidMap12DeleteRegionEP15CDPlasmidRegion
00000000003eae50	ldp	x8, x9, [x19, #0xf0]
00000000003eae54	cmp	x8, x9
00000000003eae58	b.ne	0x3eae44
00000000003eae5c	ldr	x8, [x19]
00000000003eae60	ldr	x8, [x8, #0xb0]
00000000003eae64	mov	x0, x19
00000000003eae68	blr	x8
00000000003eae6c	ldr	x8, [x19]
00000000003eae70	ldr	x1, [x8, #0x1c0]
00000000003eae74	mov	x0, x19
00000000003eae78	ldp	x29, x30, [sp, #0x20]
00000000003eae7c	ldp	x20, x19, [sp, #0x10]
00000000003eae80	ldp	x22, x21, [sp], #0x30
00000000003eae84	br	x1
```

### `CDPlasmidMap::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const`

- **符号原名**：`__ZNK12CDPlasmidMap19GetAdjustmentPointsEbbRNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
00000000003e8f64	stp	x24, x23, [sp, #-0x40]!
00000000003e8f68	stp	x22, x21, [sp, #0x10]
00000000003e8f6c	stp	x20, x19, [sp, #0x20]
00000000003e8f70	stp	x29, x30, [sp, #0x30]
00000000003e8f74	add	x29, sp, #0x30
00000000003e8f78	mov	x19, x3
00000000003e8f7c	mov	x20, x2
00000000003e8f80	mov	x23, x1
00000000003e8f84	mov	x22, x0
00000000003e8f88	ldr	x8, [x0]
00000000003e8f8c	ldr	x8, [x8, #0x70]
00000000003e8f90	blr	x8
00000000003e8f94	ldr	x8, [x22, #0x18]
00000000003e8f98	cbz	x8, 0x3e8fb0
00000000003e8f9c	ldp	x29, x30, [sp, #0x30]
00000000003e8fa0	ldp	x20, x19, [sp, #0x20]
00000000003e8fa4	ldp	x22, x21, [sp, #0x10]
00000000003e8fa8	ldp	x24, x23, [sp], #0x40
00000000003e8fac	ret
00000000003e8fb0	ldrb	w8, [x22, #0x20]
00000000003e8fb4	cbnz	w8, 0x3e8f9c
00000000003e8fb8	tbnz	w23, #0x0, 0x3e8f9c
00000000003e8fbc	mov	x21, x0
00000000003e8fc0	bl	__Z14GetCurrentToolv
00000000003e8fc4	cmp	w0, #0x24
00000000003e8fc8	b.eq	0x3e8fe4
00000000003e8fcc	bl	__Z14GetCurrentToolv
00000000003e8fd0	cmp	w0, #0x6
00000000003e8fd4	b.eq	0x3e8fe4
00000000003e8fd8	bl	__Z14GetCurrentToolv
00000000003e8fdc	cmp	w0, #0x1
00000000003e8fe0	b.ne	0x3e8f9c
00000000003e8fe4	ldp	x8, x9, [x22, #0xf0]
00000000003e8fe8	cmp	x8, x9
00000000003e8fec	b.eq	0x3e8f9c
00000000003e8ff0	mov	x10, x8
00000000003e8ff4	ldr	x11, [x10]
00000000003e8ff8	ldr	w11, [x11, #0x2c]
00000000003e8ffc	cmp	w11, w21
00000000003e9000	b.eq	0x3e9014
00000000003e9004	add	x10, x10, #0x8
00000000003e9008	cmp	x10, x9
00000000003e900c	b.ne	0x3e8ff4
00000000003e9010	b	0x3e8f9c
00000000003e9014	ldr	x0, [x8]
00000000003e9018	ldr	w9, [x0, #0x2c]
00000000003e901c	cmp	w9, w21
00000000003e9020	b.eq	0x3e9038
00000000003e9024	add	x8, x8, #0x8
00000000003e9028	ldr	x0, [x8], #0x8
00000000003e902c	ldr	w9, [x0, #0x2c]
00000000003e9030	cmp	w9, w21
00000000003e9034	b.ne	0x3e9028
00000000003e9038	ldr	x8, [x0]
00000000003e903c	ldr	x4, [x8, #0x2a8]
00000000003e9040	mov	w1, #0x0
00000000003e9044	mov	x2, x20
00000000003e9048	mov	x3, x19
00000000003e904c	ldp	x29, x30, [sp, #0x30]
00000000003e9050	ldp	x20, x19, [sp, #0x20]
00000000003e9054	ldp	x22, x21, [sp, #0x10]
00000000003e9058	ldp	x24, x23, [sp], #0x40
00000000003e905c	br	x4
```

### `CDPlasmidMap::~CDPlasmidMap()`

- **符号原名**：`__ZN12CDPlasmidMapD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000003e7548	sub	sp, sp, #0x30
00000000003e754c	stp	x20, x19, [sp, #0x10]
00000000003e7550	stp	x29, x30, [sp, #0x20]
00000000003e7554	add	x29, sp, #0x20
00000000003e7558	mov	x19, x0
00000000003e755c	adrp	x8, 702 ; 0x6a5000
00000000003e7560	add	x8, x8, #0xed0
00000000003e7564	str	x8, [x0]
00000000003e7568	mov	x0, sp
00000000003e756c	mov	x1, x19
00000000003e7570	bl	__ZN12UndoDisablerC1EPK8CDObject
00000000003e7574	ldp	x8, x9, [x19, #0x108]
00000000003e7578	cmp	x8, x9
00000000003e757c	b.eq	0x3e759c
00000000003e7580	ldr	x1, [x8]
00000000003e7584	mov	x0, x19
00000000003e7588	bl	__ZN12CDPlasmidMap12DeleteMarkerEP15CDPlasmidMarker
00000000003e758c	b	0x3e7574
00000000003e7590	ldr	x1, [x8]
00000000003e7594	mov	x0, x19
00000000003e7598	bl	__ZN12CDPlasmidMap12DeleteRegionEP15CDPlasmidRegion
00000000003e759c	ldp	x8, x9, [x19, #0xf0]
00000000003e75a0	cmp	x8, x9
00000000003e75a4	b.ne	0x3e7590
00000000003e75a8	ldr	x0, [x19, #0x160]
00000000003e75ac	cbz	x0, 0x3e75bc
00000000003e75b0	ldr	x8, [x0]
00000000003e75b4	ldr	x8, [x8, #0x8]
00000000003e75b8	blr	x8
00000000003e75bc	str	xzr, [x19, #0x160]
00000000003e75c0	ldr	x0, [x19, #0x150]
00000000003e75c4	cbz	x0, 0x3e75d4
00000000003e75c8	ldr	x8, [x0]
00000000003e75cc	ldr	x8, [x8, #0x8]
00000000003e75d0	blr	x8
00000000003e75d4	str	xzr, [x19, #0x150]
00000000003e75d8	ldr	x0, [x19, #0x158]
00000000003e75dc	cbz	x0, 0x3e75ec
00000000003e75e0	ldr	x8, [x0]
00000000003e75e4	ldr	x8, [x8, #0x8]
00000000003e75e8	blr	x8
00000000003e75ec	str	xzr, [x19, #0x158]
00000000003e75f0	mov	x0, sp
00000000003e75f4	bl	__ZN12UndoDisablerD1Ev
00000000003e75f8	ldr	x0, [x19, #0x108]
00000000003e75fc	cbz	x0, 0x3e7608
00000000003e7600	str	x0, [x19, #0x110]
00000000003e7604	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7608	ldr	x0, [x19, #0xf0]
00000000003e760c	cbz	x0, 0x3e7618
00000000003e7610	str	x0, [x19, #0xf8]
00000000003e7614	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7618	mov	x0, x19
00000000003e761c	bl	__ZN8CDObjectD2Ev
00000000003e7620	ldp	x29, x30, [sp, #0x20]
00000000003e7624	ldp	x20, x19, [sp, #0x10]
00000000003e7628	add	sp, sp, #0x30
00000000003e762c	ret
00000000003e7630	bl	___clang_call_terminate
00000000003e7634	bl	___clang_call_terminate
00000000003e7638	bl	___clang_call_terminate
```

### `CDPlasmidMap::OffsetPlasmid(CDPlasmidRegion*, double)`

- **符号原名**：`__ZN12CDPlasmidMap13OffsetPlasmidEP15CDPlasmidRegiond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000003e9e3c	stp	d9, d8, [sp, #-0x40]!
00000000003e9e40	stp	x22, x21, [sp, #0x10]
00000000003e9e44	stp	x20, x19, [sp, #0x20]
00000000003e9e48	stp	x29, x30, [sp, #0x30]
00000000003e9e4c	add	x29, sp, #0x30
00000000003e9e50	fmov	d8, d0
00000000003e9e54	mov	x19, x1
00000000003e9e58	mov	x20, x0
00000000003e9e5c	mov	w0, #0x38
00000000003e9e60	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e9e64	mov	x21, x0
00000000003e9e68	ldr	x8, [x19, #0x70]
00000000003e9e6c	ldr	x1, [x8, #0x8]
00000000003e9e70	mov	w2, #0xcb
00000000003e9e74	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003e9e78	adrp	x8, 700 ; 0x6a5000
00000000003e9e7c	add	x8, x8, #0x438
00000000003e9e80	str	x8, [x21]
00000000003e9e84	str	x19, [x21, #0x18]
00000000003e9e88	ldr	d0, [x19, #0x240]
00000000003e9e8c	ldr	d1, [x19, #0x248]
00000000003e9e90	stp	d0, d1, [x21, #0x20]
00000000003e9e94	ldr	x8, [x19, #0x258]
00000000003e9e98	str	x8, [x21, #0x30]
00000000003e9e9c	ldr	x8, [x20]
00000000003e9ea0	ldr	x8, [x8, #0x1c8]
00000000003e9ea4	mov	x0, x20
00000000003e9ea8	mov	x1, x21
00000000003e9eac	mov	w2, #0x0
00000000003e9eb0	blr	x8
00000000003e9eb4	ldr	d0, [x19, #0x248]
00000000003e9eb8	fcmp	d0, d8
00000000003e9ebc	b.eq	0x3e9ed4
00000000003e9ec0	str	d8, [x19, #0x248]
00000000003e9ec4	ldr	x0, [x19, #0x258]
00000000003e9ec8	ldr	x8, [x0]
00000000003e9ecc	ldr	x8, [x8, #0xb0]
00000000003e9ed0	blr	x8
00000000003e9ed4	movi	d0, #0000000000000000
00000000003e9ed8	mov	x0, x19
00000000003e9edc	mov	w1, #0x0
00000000003e9ee0	bl	__ZN15CDPlasmidRegion6UpdateEbd
00000000003e9ee4	ldr	x8, [x19]
00000000003e9ee8	ldr	x1, [x8, #0x1c0]
00000000003e9eec	mov	x0, x19
00000000003e9ef0	ldp	x29, x30, [sp, #0x30]
00000000003e9ef4	ldp	x20, x19, [sp, #0x20]
00000000003e9ef8	ldp	x22, x21, [sp, #0x10]
00000000003e9efc	ldp	d9, d8, [sp], #0x40
00000000003e9f00	br	x1
00000000003e9f04	mov	x19, x0
00000000003e9f08	mov	x0, x21
00000000003e9f0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e9f10	mov	x0, x19
00000000003e9f14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::CDPlasmidMap(Page const*)`

- **符号原名**：`__ZN12CDPlasmidMapC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000003e72ec	stp	x22, x21, [sp, #-0x30]!
00000000003e72f0	stp	x20, x19, [sp, #0x10]
00000000003e72f4	stp	x29, x30, [sp, #0x20]
00000000003e72f8	add	x29, sp, #0x20
00000000003e72fc	mov	x19, x0
00000000003e7300	bl	__ZN8CDObjectC2EP4Page
00000000003e7304	adrp	x8, 702 ; 0x6a5000
00000000003e7308	add	x8, x8, #0xed0
00000000003e730c	str	x8, [x0]
00000000003e7310	movi.2d	v0, #0000000000000000
00000000003e7314	mov	x21, x0
00000000003e7318	str	q0, [x21, #0xf0]!
00000000003e731c	stp	q0, q0, [x0, #0x100]
00000000003e7320	adrp	x0, 582 ; 0x62d000
00000000003e7324	add	x0, x0, #0xb5c ; literal pool for: "basePairsDefault"
00000000003e7328	bl	__Z14GetPrefIntegerPKc
00000000003e732c	str	w0, [x19, #0x120]
00000000003e7330	add	x8, x19, #0x128
00000000003e7334	movi.2d	v0, #0000000000000000
00000000003e7338	stp	q0, q0, [x8]
00000000003e733c	mov	w8, #0x101
00000000003e7340	strh	w8, [x19, #0x148]
00000000003e7344	stp	xzr, xzr, [x19, #0x158]
00000000003e7348	str	xzr, [x19, #0x150]
00000000003e734c	mov	w8, #0x1
00000000003e7350	str	w8, [x19, #0x168]
00000000003e7354	mov	x0, x19
00000000003e7358	bl	__ZN12CDPlasmidMap4InitEv
00000000003e735c	mov	x0, x19
00000000003e7360	ldp	x29, x30, [sp, #0x20]
00000000003e7364	ldp	x20, x19, [sp, #0x10]
00000000003e7368	ldp	x22, x21, [sp], #0x30
00000000003e736c	ret
00000000003e7370	mov	x20, x0
00000000003e7374	ldr	x0, [x19, #0x108]
00000000003e7378	cbz	x0, 0x3e7384
00000000003e737c	str	x0, [x19, #0x110]
00000000003e7380	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7384	ldr	x0, [x21]
00000000003e7388	cbz	x0, 0x3e7394
00000000003e738c	str	x0, [x19, #0xf8]
00000000003e7390	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7394	mov	x0, x19
00000000003e7398	bl	__ZN8CDObjectD2Ev
00000000003e739c	mov	x0, x20
00000000003e73a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::SetRingRadius(double)`

- **符号原名**：`__ZN12CDPlasmidMap13SetRingRadiusEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000003e7a60	stp	d9, d8, [sp, #-0x30]!
00000000003e7a64	stp	x20, x19, [sp, #0x10]
00000000003e7a68	stp	x29, x30, [sp, #0x20]
00000000003e7a6c	add	x29, sp, #0x20
00000000003e7a70	fmov	d8, d0
00000000003e7a74	ldr	d0, [x0, #0x128]
00000000003e7a78	fcmp	d0, d8
00000000003e7a7c	b.eq	0x3e7af4
00000000003e7a80	mov	x19, x0
00000000003e7a84	mov	w0, #0x28
00000000003e7a88	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e7a8c	mov	x20, x0
00000000003e7a90	ldr	x8, [x19, #0x70]
00000000003e7a94	ldr	x1, [x8, #0x8]
00000000003e7a98	mov	w2, #0xcd
00000000003e7a9c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003e7aa0	adrp	x8, 703 ; 0x6a6000
00000000003e7aa4	add	x8, x8, #0x3e8
00000000003e7aa8	add	x8, x8, #0x10
00000000003e7aac	str	x8, [x20]
00000000003e7ab0	str	x19, [x20, #0x18]
00000000003e7ab4	ldr	d0, [x19, #0x128]
00000000003e7ab8	str	d0, [x20, #0x20]
00000000003e7abc	ldr	x8, [x19]
00000000003e7ac0	ldr	x8, [x8, #0x1c8]
00000000003e7ac4	mov	x0, x19
00000000003e7ac8	mov	x1, x20
00000000003e7acc	mov	w2, #0x1
00000000003e7ad0	blr	x8
00000000003e7ad4	str	d8, [x19, #0x128]
00000000003e7ad8	ldr	x8, [x19]
00000000003e7adc	ldr	x1, [x8, #0xb0]
00000000003e7ae0	mov	x0, x19
00000000003e7ae4	ldp	x29, x30, [sp, #0x20]
00000000003e7ae8	ldp	x20, x19, [sp, #0x10]
00000000003e7aec	ldp	d9, d8, [sp], #0x30
00000000003e7af0	br	x1
00000000003e7af4	ldp	x29, x30, [sp, #0x20]
00000000003e7af8	ldp	x20, x19, [sp, #0x10]
00000000003e7afc	ldp	d9, d8, [sp], #0x30
00000000003e7b00	ret
00000000003e7b04	mov	x19, x0
00000000003e7b08	mov	x0, x20
00000000003e7b0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e7b10	mov	x0, x19
00000000003e7b14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::ShowBasePairs(bool)`

- **符号原名**：`__ZN12CDPlasmidMap13ShowBasePairsEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
00000000003eacb0	sub	sp, sp, #0x40
00000000003eacb4	stp	x20, x19, [sp, #0x20]
00000000003eacb8	stp	x29, x30, [sp, #0x30]
00000000003eacbc	add	x29, sp, #0x30
00000000003eacc0	ldrb	w8, [x0, #0x149]
00000000003eacc4	cmp	w8, w1
00000000003eacc8	b.eq	0x3ead38
00000000003eaccc	mov	x20, x1
00000000003eacd0	mov	x19, x0
00000000003eacd4	strb	w1, [x0, #0x149]
00000000003eacd8	cbz	w1, 0x3ead10
00000000003eacdc	ldr	x8, [x19, #0x160]
00000000003eace0	cbnz	x8, 0x3ead10
00000000003eace4	adrp	x1, 554 ; 0x614000
00000000003eace8	add	x1, x1, #0xcff ; literal pool for: ""
00000000003eacec	add	x0, sp, #0x8
00000000003eacf0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003eacf4	add	x1, sp, #0x8
00000000003eacf8	mov	x0, x19
00000000003eacfc	bl	__ZN12CDPlasmidMap8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ead00	ldrsb	w8, [sp, #0x1f]
00000000003ead04	tbz	w8, #0x1f, 0x3ead10
00000000003ead08	ldr	x0, [sp, #0x8]
00000000003ead0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ead10	ldr	x0, [x19, #0x160]
00000000003ead14	cbz	x0, 0x3ead28
00000000003ead18	ldr	x8, [x0]
00000000003ead1c	ldr	x8, [x8, #0x28]
00000000003ead20	mov	x1, x20
00000000003ead24	blr	x8
00000000003ead28	ldr	x8, [x19]
00000000003ead2c	ldr	x8, [x8, #0xb0]
00000000003ead30	mov	x0, x19
00000000003ead34	blr	x8
00000000003ead38	ldp	x29, x30, [sp, #0x30]
00000000003ead3c	ldp	x20, x19, [sp, #0x20]
00000000003ead40	add	sp, sp, #0x40
00000000003ead44	ret
00000000003ead48	mov	x19, x0
00000000003ead4c	ldrsb	w8, [sp, #0x1f]
00000000003ead50	tbz	w8, #0x1f, 0x3ead5c
00000000003ead54	ldr	x0, [sp, #0x8]
00000000003ead58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ead5c	mov	x0, x19
00000000003ead60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::ShiftMarker(CDPlasmidMarker*, int, double)`

- **符号原名**：`__ZN12CDPlasmidMap11ShiftMarkerEP15CDPlasmidMarkerid`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003e6de8	stp	d9, d8, [sp, #-0x40]!
00000000003e6dec	stp	x22, x21, [sp, #0x10]
00000000003e6df0	stp	x20, x19, [sp, #0x20]
00000000003e6df4	stp	x29, x30, [sp, #0x30]
00000000003e6df8	add	x29, sp, #0x30
00000000003e6dfc	fmov	d8, d0
00000000003e6e00	mov	x20, x2
00000000003e6e04	mov	x21, x1
00000000003e6e08	mov	x19, x0
00000000003e6e0c	mov	w0, #0x60
00000000003e6e10	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e6e14	mov	x22, x0
00000000003e6e18	mov	x1, x21
00000000003e6e1c	bl	__ZN14UndoMoveMarkerC2EP15CDPlasmidMarker
00000000003e6e20	ldr	x8, [x19]
00000000003e6e24	ldr	x8, [x8, #0x1c8]
00000000003e6e28	mov	x0, x19
00000000003e6e2c	mov	x1, x22
00000000003e6e30	mov	w2, #0x0
00000000003e6e34	blr	x8
00000000003e6e38	ldr	x8, [x21]
00000000003e6e3c	ldr	x8, [x8, #0x4f0]
00000000003e6e40	mov	x0, x21
00000000003e6e44	mov	x1, x20
00000000003e6e48	mov	w2, #0x1
00000000003e6e4c	fmov	d0, d8
00000000003e6e50	blr	x8
00000000003e6e54	ldr	x8, [x19]
00000000003e6e58	ldr	x1, [x8, #0xb0]
00000000003e6e5c	mov	x0, x19
00000000003e6e60	ldp	x29, x30, [sp, #0x30]
00000000003e6e64	ldp	x20, x19, [sp, #0x20]
00000000003e6e68	ldp	x22, x21, [sp, #0x10]
00000000003e6e6c	ldp	d9, d8, [sp], #0x40
00000000003e6e70	br	x1
00000000003e6e74	mov	x19, x0
00000000003e6e78	mov	x0, x22
00000000003e6e7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e6e80	mov	x0, x19
00000000003e6e84	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMap::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const`

- **符号原名**：`__ZNK12CDPlasmidMap9WillTrackERKN2cs15PointTemplate3DIdEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000003e9060	stp	x22, x21, [sp, #-0x30]!
00000000003e9064	stp	x20, x19, [sp, #0x10]
00000000003e9068	stp	x29, x30, [sp, #0x20]
00000000003e906c	add	x29, sp, #0x20
00000000003e9070	mov	x19, x1
00000000003e9074	mov	x20, x0
00000000003e9078	mov	w21, #0x0
00000000003e907c	bl	__Z14GetCurrentToolv
00000000003e9080	cmp	w0, #0x24
00000000003e9084	b.hi	0x3e90c8
00000000003e9088	mov	w8, w0
00000000003e908c	mov	w9, #0x1
00000000003e9090	lsl	x8, x9, x8
00000000003e9094	mov	x9, #0x842
00000000003e9098	movk	x9, #0x10, lsl #32
00000000003e909c	tst	x8, x9
00000000003e90a0	b.eq	0x3e90c8
00000000003e90a4	ldr	x8, [x20, #0x18]
00000000003e90a8	cbnz	x8, 0x3e90c4
00000000003e90ac	ldrb	w8, [x20, #0x20]
00000000003e90b0	cbnz	w8, 0x3e90c4
00000000003e90b4	ldr	x8, [x20, #0x70]
00000000003e90b8	add	x0, x8, #0x2b8
00000000003e90bc	bl	__ZNK11CdSelection5CountEv
00000000003e90c0	cbz	w0, 0x3e90dc
00000000003e90c4	mov	w21, #0x0
00000000003e90c8	mov	x0, x21
00000000003e90cc	ldp	x29, x30, [sp, #0x20]
00000000003e90d0	ldp	x20, x19, [sp, #0x10]
00000000003e90d4	ldp	x22, x21, [sp], #0x30
00000000003e90d8	ret
00000000003e90dc	ldr	x8, [x20]
00000000003e90e0	ldr	x8, [x8, #0x2c0]
00000000003e90e4	mov	x0, x20
00000000003e90e8	mov	x1, x19
00000000003e90ec	blr	x8
00000000003e90f0	cmn	w0, #0x1
00000000003e90f4	cset	w21, ne
00000000003e90f8	b	0x3e90c8
```

### `CDPlasmidMap::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK12CDPlasmidMap4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000003e869c	sub	sp, sp, #0x40
00000000003e86a0	stp	x20, x19, [sp, #0x20]
00000000003e86a4	stp	x29, x30, [sp, #0x30]
00000000003e86a8	add	x29, sp, #0x30
00000000003e86ac	mov	x19, x1
00000000003e86b0	mov	x20, x0
00000000003e86b4	ldr	x8, [x0]
00000000003e86b8	ldr	x9, [x8, #0x1d0]
00000000003e86bc	mov	x8, sp
00000000003e86c0	blr	x9
00000000003e86c4	mov	x0, x20
00000000003e86c8	bl	__ZNK8CDObject18GetInternToleranceEv
00000000003e86cc	ldp	d2, d1, [sp]
00000000003e86d0	fsub	d3, d1, d0
00000000003e86d4	fsub	d4, d2, d0
00000000003e86d8	ldr	d1, [sp, #0x18]
00000000003e86dc	fadd	d5, d0, d1
00000000003e86e0	ldp	d6, d1, [x19]
00000000003e86e4	adrp	x8, 416 ; 0x588000
00000000003e86e8	ldr	d2, [x8, #0x3a0]
00000000003e86ec	fadd	d7, d6, d2
00000000003e86f0	fadd	d5, d5, d2
00000000003e86f4	fadd	d16, d1, d2
00000000003e86f8	fcmp	d3, d7
00000000003e86fc	fccmp	d5, d6, #0x4, ls
00000000003e8700	fccmp	d4, d16, #0x2, gt
00000000003e8704	b.ls	0x3e8710
00000000003e8708	mov	w0, #0x0
00000000003e870c	b	0x3e8724
00000000003e8710	ldr	d3, [sp, #0x10]
00000000003e8714	fadd	d0, d0, d3
00000000003e8718	fadd	d0, d0, d2
00000000003e871c	fcmp	d0, d1
00000000003e8720	cset	w0, gt
00000000003e8724	ldp	x29, x30, [sp, #0x30]
00000000003e8728	ldp	x20, x19, [sp, #0x20]
00000000003e872c	add	sp, sp, #0x40
00000000003e8730	ret
```

### `CDPlasmidMap::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK12CDPlasmidMap11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000003e8744	stp	x24, x23, [sp, #-0x40]!
00000000003e8748	stp	x22, x21, [sp, #0x10]
00000000003e874c	stp	x20, x19, [sp, #0x20]
00000000003e8750	stp	x29, x30, [sp, #0x30]
00000000003e8754	add	x29, sp, #0x30
00000000003e8758	mov	x19, x5
00000000003e875c	mov	x20, x4
00000000003e8760	mov	x21, x3
00000000003e8764	mov	x23, x2
00000000003e8768	mov	x22, x1
00000000003e876c	mov	x1, x3
00000000003e8770	bl	__ZNK12CDPlasmidMap21GetSubObjectHitObjectERKN2cs15PointTemplate3DIdEE
00000000003e8774	cbz	x0, 0x3e87a8
00000000003e8778	ldr	x8, [x0]
00000000003e877c	ldr	x6, [x8, #0x2b8]
00000000003e8780	mov	x1, x22
00000000003e8784	mov	x2, x23
00000000003e8788	mov	x3, x21
00000000003e878c	mov	x4, x20
00000000003e8790	mov	x5, x19
00000000003e8794	ldp	x29, x30, [sp, #0x30]
00000000003e8798	ldp	x20, x19, [sp, #0x20]
00000000003e879c	ldp	x22, x21, [sp, #0x10]
00000000003e87a0	ldp	x24, x23, [sp], #0x40
00000000003e87a4	br	x6
00000000003e87a8	cmp	w22, #0x24
00000000003e87ac	ccmp	w22, #0x6, #0x4, ne
00000000003e87b0	cset	w0, eq
00000000003e87b4	ldp	x29, x30, [sp, #0x30]
00000000003e87b8	ldp	x20, x19, [sp, #0x20]
00000000003e87bc	ldp	x22, x21, [sp, #0x10]
00000000003e87c0	ldp	x24, x23, [sp], #0x40
00000000003e87c4	ret
```

### `CDPlasmidMap::GetPointOnRing(int, double) const`

- **符号原名**：`__ZNK12CDPlasmidMap14GetPointOnRingEid`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000003e687c	stp	d11, d10, [sp, #-0x40]!
00000000003e6880	stp	d9, d8, [sp, #0x10]
00000000003e6884	stp	x20, x19, [sp, #0x20]
00000000003e6888	stp	x29, x30, [sp, #0x30]
00000000003e688c	add	x29, sp, #0x30
00000000003e6890	mov	x19, x8
00000000003e6894	ldp	d1, d8, [x0, #0x128]
00000000003e6898	fmul	d0, d1, d0
00000000003e689c	fadd	d9, d1, d0
00000000003e68a0	scvtf	d0, w1
00000000003e68a4	ldr	w8, [x0, #0x120]
00000000003e68a8	scvtf	d1, w8
00000000003e68ac	fdiv	d0, d0, d1
00000000003e68b0	adrp	x8, 418 ; 0x588000
00000000003e68b4	ldr	d1, [x8, #0x538]
00000000003e68b8	fmul	d0, d0, d1
00000000003e68bc	ldp	d10, d1, [x0, #0x138]
00000000003e68c0	str	d1, [x19, #0x10]
00000000003e68c4	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e68c8	fmul	d2, d9, d0
00000000003e68cc	movi	d3, #0000000000000000
00000000003e68d0	fmadd	d2, d1, d3, d2
00000000003e68d4	fadd	d2, d8, d2
00000000003e68d8	fmul	d0, d0, d3
00000000003e68dc	fmsub	d0, d9, d1, d0
00000000003e68e0	fadd	d0, d10, d0
00000000003e68e4	stp	d2, d0, [x19]
00000000003e68e8	ldp	x29, x30, [sp, #0x30]
00000000003e68ec	ldp	x20, x19, [sp, #0x20]
00000000003e68f0	ldp	d9, d8, [sp, #0x10]
00000000003e68f4	ldp	d11, d10, [sp], #0x40
00000000003e68f8	ret
```

### `CDPlasmidMap::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN12CDPlasmidMap23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003e79e8	stp	x22, x21, [sp, #-0x30]!
00000000003e79ec	stp	x20, x19, [sp, #0x10]
00000000003e79f0	stp	x29, x30, [sp, #0x20]
00000000003e79f4	add	x29, sp, #0x20
00000000003e79f8	ldr	x21, [x0, #0x70]
00000000003e79fc	ldr	x19, [x21, #0x240]
00000000003e7a00	ldr	x8, [x21, #0x248]
00000000003e7a04	cmp	x19, x8
00000000003e7a08	b.eq	0x3e7a28
00000000003e7a0c	ldr	x9, [x19]
00000000003e7a10	cmp	x9, x0
00000000003e7a14	b.eq	0x3e7a28
00000000003e7a18	add	x19, x19, #0x8
00000000003e7a1c	cmp	x19, x8
00000000003e7a20	b.ne	0x3e7a0c
00000000003e7a24	mov	x19, x8
00000000003e7a28	cmp	x19, x8
00000000003e7a2c	b.eq	0x3e7a50
00000000003e7a30	add	x1, x19, #0x8
00000000003e7a34	subs	x20, x8, x1
00000000003e7a38	b.eq	0x3e7a48
00000000003e7a3c	mov	x0, x19
00000000003e7a40	mov	x2, x20
00000000003e7a44	bl	0x575e9c ; symbol stub for: _memmove
00000000003e7a48	add	x8, x19, x20
00000000003e7a4c	str	x8, [x21, #0x248]
00000000003e7a50	ldp	x29, x30, [sp, #0x20]
00000000003e7a54	ldp	x20, x19, [sp, #0x10]
00000000003e7a58	ldp	x22, x21, [sp], #0x30
00000000003e7a5c	ret
```


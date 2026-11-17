# 类反汇编规范：`CDTLCPlate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：41

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDTLCPlate::GetItemScale() const` | 2 | Trivial/Inline |
| `CDTLCPlate::DefaultItemCount() const` | 2 | Trivial/Inline |
| `CDTLCPlate::GetMinimumLaneWidth() const` | 3 | Trivial/Inline |
| `CDTLCPlate::GetMinimumHeight() const` | 3 | Trivial/Inline |
| `CDTLCPlate::CDTLCPlate(Page const*)` | 19 | Medium |
| `CDTLCPlate::CDTLCPlate(Page const*)` | 19 | Medium |
| `CDTLCPlate::CreateUndoMoveItem(PlateItemBase*)` | 31 | Medium |
| `CDTLCPlate::CreateUndoResizeItem(PlateItemBase*)` | 31 | Medium |
| `CDTLCPlate::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 157 | Complex |
| `CDTLCPlate::DrawGraphics(CwPortBase&) const` | 205 | Complex |
| `CDTLCPlate::DrawGraphic(CwPortBase&) const` | 3 | Trivial/Inline |
| `CDTLCPlate::WriteCDX(CdSelection const&, int&) const` | 132 | Complex |
| `CDTLCPlate::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 5 | Medium |
| `CDTLCPlate::CreateUndoMoveObject(int)` | 22 | Medium |
| `CDTLCPlate::GetPlateToolID() const` | 2 | Trivial/Inline |
| `CDTLCPlate::CreateItem(PlateLane*, int)` | 26 | Medium |
| `CDTLCPlate::CreateCDXPlate(int) const` | 18 | Medium |
| `CDTLCPlate::CreateCDXItem(int) const` | 18 | Medium |
| `CDTLCPlate::SetShowOrigin(bool)` | 31 | Medium |
| `CDTLCPlate::SetShowSolventFront(bool)` | 31 | Medium |
| `CDTLCPlate::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDTLCPlate::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDTLCPlate::GetSpotById(int)` | 23 | Medium |
| `CDTLCPlate::CreateLane(int)` | 22 | Medium |
| `CDTLCPlate::DuplicateLane(int, int)` | 108 | Complex |
| `CDTLCPlate::CreateUndoDeleteObject()` | 25 | Medium |
| `CDTLCPlate::GetRange(double&, double&) const` | 4 | Trivial/Inline |
| `CDTLCPlate::GetViewRect() const` | 30 | Medium |
| `CDTLCPlate::SetShowScale(bool)` | 46 | Complex |
| `CDTLCPlate::~CDTLCPlate()` | 17 | Medium |
| `CDTLCPlate::~CDTLCPlate()` | 18 | Medium |
| `CDTLCPlate::GetViewOrigin() const` | 15 | Medium |
| `CDTLCPlate::GetViewXAxis() const` | 21 | Medium |
| `CDTLCPlate::GetViewYAxis() const` | 23 | Medium |
| `CDTLCPlate::TopMarginLeft() const` | 15 | Medium |
| `CDTLCPlate::BottomMarginLeft() const` | 15 | Medium |
| `CDTLCPlate::TopMarginRight() const` | 17 | Medium |
| `CDTLCPlate::BottomMarginRight() const` | 17 | Medium |
| `CDTLCPlate::GetTopMarginFraction() const` | 2 | Trivial/Inline |
| `CDTLCPlate::GetBottomMarginFraction() const` | 2 | Trivial/Inline |
| `CDTLCPlate::GetBottomMarginDistance() const` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDTLCPlate::DrawGraphics(CwPortBase&) const`

- **符号原名**：`__ZNK10CDTLCPlate12DrawGraphicsER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：205 行

```asm
00000000003ef404	sub	sp, sp, #0xa0
00000000003ef408	stp	d9, d8, [sp, #0x60]
00000000003ef40c	stp	x22, x21, [sp, #0x70]
00000000003ef410	stp	x20, x19, [sp, #0x80]
00000000003ef414	stp	x29, x30, [sp, #0x90]
00000000003ef418	add	x29, sp, #0x90
00000000003ef41c	ldrb	w8, [x0, #0x3c]
00000000003ef420	cbz	w8, 0x3ef6dc
00000000003ef424	mov	x19, x1
00000000003ef428	mov	x20, x0
00000000003ef42c	ldr	x8, [x0]
00000000003ef430	ldr	x8, [x8, #0xb8]
00000000003ef434	blr	x8
00000000003ef438	mov	x0, x20
00000000003ef43c	bl	__ZNK8CDObject14GetPropLineWidEv
00000000003ef440	ldp	d1, d2, [x20, #0x110]
00000000003ef444	ldp	d3, d4, [x20, #0x158]
00000000003ef448	fsub	d1, d1, d3
00000000003ef44c	fsub	d2, d2, d4
00000000003ef450	mov	x0, x19
00000000003ef454	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000003ef458	ldr	x8, [x20]
00000000003ef45c	ldr	x9, [x8, #0x308]
00000000003ef460	add	x8, sp, #0x40
00000000003ef464	mov	x0, x20
00000000003ef468	blr	x9
00000000003ef46c	ldrb	w2, [x20, #0x3b]
00000000003ef470	add	x1, sp, #0x40
00000000003ef474	mov	x0, x19
00000000003ef478	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
00000000003ef47c	ldrb	w8, [x20, #0x170]
00000000003ef480	cbz	w8, 0x3ef4c8
00000000003ef484	ldr	x8, [x20]
00000000003ef488	ldr	x9, [x8, #0x378]
00000000003ef48c	add	x8, sp, #0x40
00000000003ef490	mov	x0, x20
00000000003ef494	blr	x9
00000000003ef498	ldrb	w8, [x20, #0x171]
00000000003ef49c	cbnz	w8, 0x3ef4ac
00000000003ef4a0	add	x1, sp, #0x40
00000000003ef4a4	mov	x0, x19
00000000003ef4a8	bl	__ZN10CwPortBase9ErasePolyERK6CwPoly
00000000003ef4ac	add	x1, sp, #0x40
00000000003ef4b0	mov	x0, x19
00000000003ef4b4	bl	__ZN10CwPortBase9FramePolyERK6CwPoly
00000000003ef4b8	ldr	x0, [sp, #0x40]
00000000003ef4bc	cbz	x0, 0x3ef4c8
00000000003ef4c0	str	x0, [sp, #0x48]
00000000003ef4c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ef4c8	add	x22, x20, #0x128
00000000003ef4cc	ldrb	w8, [x20, #0x174]
00000000003ef4d0	cbz	w8, 0x3ef55c
00000000003ef4d4	mov	x0, x20
00000000003ef4d8	bl	__ZNK8CDObject8GetScaleEv
00000000003ef4dc	mov	x21, x0
00000000003ef4e0	ldr	d0, [x20, #0x120]
00000000003ef4e4	ldr	d1, [x20, #0x168]
00000000003ef4e8	fsub	d0, d0, d1
00000000003ef4ec	ldr	d2, [x20, #0x180]
00000000003ef4f0	fmul	d0, d0, d2
00000000003ef4f4	fadd	d1, d1, d0
00000000003ef4f8	ldr	q3, [x20, #0x110]
00000000003ef4fc	ldr	q4, [x22, #0x30]
00000000003ef500	fsub.2d	v3, v3, v4
00000000003ef504	fmul.2d	v2, v3, v2[0]
00000000003ef508	fadd.2d	v3, v4, v2
00000000003ef50c	str	q3, [sp, #0x40]
00000000003ef510	str	d1, [sp, #0x50]
00000000003ef514	ldr	d1, [x20, #0x150]
00000000003ef518	fadd	d0, d0, d1
00000000003ef51c	ldr	q1, [x20, #0x140]
00000000003ef520	fadd.2d	v1, v2, v1
00000000003ef524	str	q1, [sp, #0x20]
00000000003ef528	str	d0, [sp, #0x30]
00000000003ef52c	mov	x0, x20
00000000003ef530	bl	__ZNK8CDObject14GetPropLineWidEv
00000000003ef534	fmov	d8, d0
00000000003ef538	mov	x0, x20
00000000003ef53c	bl	__ZNK8CDObject18GetPropHashSpacingEv
00000000003ef540	fmov	d1, d0
00000000003ef544	add	x2, sp, #0x40
00000000003ef548	add	x3, sp, #0x20
00000000003ef54c	mov	x0, x21
00000000003ef550	mov	x1, x19
00000000003ef554	fmov	d0, d8
00000000003ef558	bl	__Z12DrawPolyDashP8DocScaleR10CwPortBaseRKN2cs15PointTemplate3DIdEES7_dd
00000000003ef55c	ldrb	w8, [x20, #0x175]
00000000003ef560	cbz	w8, 0x3ef5ec
00000000003ef564	mov	x0, x20
00000000003ef568	bl	__ZNK8CDObject8GetScaleEv
00000000003ef56c	mov	x21, x0
00000000003ef570	ldr	d0, [x20, #0x168]
00000000003ef574	ldr	d1, [x20, #0x120]
00000000003ef578	fsub	d0, d0, d1
00000000003ef57c	ldr	d2, [x20, #0x188]
00000000003ef580	fmul	d0, d0, d2
00000000003ef584	fadd	d1, d1, d0
00000000003ef588	ldr	q3, [x22, #0x30]
00000000003ef58c	ldr	q4, [x20, #0x110]
00000000003ef590	fsub.2d	v3, v3, v4
00000000003ef594	fmul.2d	v2, v3, v2[0]
00000000003ef598	fadd.2d	v3, v4, v2
00000000003ef59c	str	q3, [sp, #0x40]
00000000003ef5a0	str	d1, [sp, #0x50]
00000000003ef5a4	ldr	d1, [x20, #0x138]
00000000003ef5a8	fadd	d0, d0, d1
00000000003ef5ac	ldr	q1, [x22]
00000000003ef5b0	fadd.2d	v1, v2, v1
00000000003ef5b4	str	q1, [sp, #0x20]
00000000003ef5b8	str	d0, [sp, #0x30]
00000000003ef5bc	mov	x0, x20
00000000003ef5c0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000003ef5c4	fmov	d8, d0
00000000003ef5c8	mov	x0, x20
00000000003ef5cc	bl	__ZNK8CDObject18GetPropHashSpacingEv
00000000003ef5d0	fmov	d1, d0
00000000003ef5d4	add	x2, sp, #0x40
00000000003ef5d8	add	x3, sp, #0x20
00000000003ef5dc	mov	x0, x21
00000000003ef5e0	mov	x1, x19
00000000003ef5e4	fmov	d0, d8
00000000003ef5e8	bl	__Z12DrawPolyDashP8DocScaleR10CwPortBaseRKN2cs15PointTemplate3DIdEES7_dd
00000000003ef5ec	ldr	x8, [x20]
00000000003ef5f0	ldr	x8, [x8, #0x558]
00000000003ef5f4	mov	x0, x20
00000000003ef5f8	blr	x8
00000000003ef5fc	cbz	w0, 0x3ef63c
00000000003ef600	ldr	x0, [x20, #0xf0]
00000000003ef604	cbz	x0, 0x3ef63c
00000000003ef608	add	x8, sp, #0x40
00000000003ef60c	mov	w9, #0x1
00000000003ef610	strb	w9, [sp, #0x58]
00000000003ef614	add	x8, x8, #0x8
00000000003ef618	stp	xzr, xzr, [sp, #0x48]
00000000003ef61c	str	x8, [sp, #0x40]
00000000003ef620	add	x2, sp, #0x40
00000000003ef624	mov	x1, x19
00000000003ef628	mov	w3, #0x0
00000000003ef62c	bl	__ZN11SXPlateView7RepaintER10CwPortBaseRK8SubIndex12SXWhatToDraw
00000000003ef630	ldr	x1, [sp, #0x48]
00000000003ef634	add	x0, sp, #0x40
00000000003ef638	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003ef63c	add	x8, sp, #0x40
00000000003ef640	mov	x0, x20
00000000003ef644	bl	__ZNK11CDPlateBase9LaneDeltaEv
00000000003ef648	add	x8, sp, #0x20
00000000003ef64c	mov	x0, x20
00000000003ef650	mov	w1, #0x0
00000000003ef654	bl	__ZNK11CDPlateBase11GetLaneBaseEi
00000000003ef658	stp	xzr, xzr, [sp, #0x8]
00000000003ef65c	str	xzr, [sp, #0x18]
00000000003ef660	ldp	x1, x2, [x20, #0xf8]
00000000003ef664	sub	x8, x2, x1
00000000003ef668	asr	x3, x8, #3
00000000003ef66c	add	x0, sp, #0x8
00000000003ef670	bl	__ZNSt3__16vectorIP9PlateLaneNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003ef674	ldp	x20, x8, [sp, #0x8]
00000000003ef678	cmp	x20, x8
00000000003ef67c	b.eq	0x3ef6cc
00000000003ef680	ldr	x0, [x20]
00000000003ef684	ldr	x8, [x0]
00000000003ef688	ldr	x8, [x8, #0x20]
00000000003ef68c	add	x2, sp, #0x20
00000000003ef690	mov	x1, x19
00000000003ef694	blr	x8
00000000003ef698	add	x20, x20, #0x8
00000000003ef69c	ldr	q0, [sp, #0x40]
00000000003ef6a0	ldr	q1, [sp, #0x20]
00000000003ef6a4	fadd.2d	v0, v0, v1
00000000003ef6a8	str	q0, [sp, #0x20]
00000000003ef6ac	ldr	d0, [sp, #0x50]
00000000003ef6b0	ldr	d1, [sp, #0x30]
00000000003ef6b4	fadd	d0, d0, d1
00000000003ef6b8	str	d0, [sp, #0x30]
00000000003ef6bc	ldr	x8, [sp, #0x10]
00000000003ef6c0	cmp	x20, x8
00000000003ef6c4	b.ne	0x3ef680
00000000003ef6c8	ldr	x20, [sp, #0x8]
00000000003ef6cc	cbz	x20, 0x3ef6dc
00000000003ef6d0	str	x20, [sp, #0x10]
00000000003ef6d4	mov	x0, x20
00000000003ef6d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ef6dc	ldp	x29, x30, [sp, #0x90]
00000000003ef6e0	ldp	x20, x19, [sp, #0x80]
00000000003ef6e4	ldp	x22, x21, [sp, #0x70]
00000000003ef6e8	ldp	d9, d8, [sp, #0x60]
00000000003ef6ec	add	sp, sp, #0xa0
00000000003ef6f0	ret
00000000003ef6f4	mov	x19, x0
00000000003ef6f8	ldr	x1, [sp, #0x48]
00000000003ef6fc	add	x0, sp, #0x40
00000000003ef700	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003ef704	b	0x3ef730
00000000003ef708	mov	x19, x0
00000000003ef70c	ldr	x0, [sp, #0x40]
00000000003ef710	cbz	x0, 0x3ef730
00000000003ef714	str	x0, [sp, #0x48]
00000000003ef718	b	0x3ef72c
00000000003ef71c	mov	x19, x0
00000000003ef720	ldr	x0, [sp, #0x8]
00000000003ef724	cbz	x0, 0x3ef730
00000000003ef728	str	x0, [sp, #0x10]
00000000003ef72c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ef730	mov	x0, x19
00000000003ef734	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK10CDTLCPlate15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：157 行

```asm
00000000003ef190	sub	sp, sp, #0xb0
00000000003ef194	stp	d13, d12, [sp, #0x50]
00000000003ef198	stp	d11, d10, [sp, #0x60]
00000000003ef19c	stp	d9, d8, [sp, #0x70]
00000000003ef1a0	stp	x22, x21, [sp, #0x80]
00000000003ef1a4	stp	x20, x19, [sp, #0x90]
00000000003ef1a8	stp	x29, x30, [sp, #0xa0]
00000000003ef1ac	add	x29, sp, #0xa0
00000000003ef1b0	mov	x19, x1
00000000003ef1b4	mov	x20, x0
00000000003ef1b8	bl	__ZNK8CDObject18GetInternToleranceEv
00000000003ef1bc	fmov	d8, d0
00000000003ef1c0	mov	x0, x20
00000000003ef1c4	bl	__ZNK8CDObject8GetScaleEv
00000000003ef1c8	ldr	d0, [x0, #0x8]
00000000003ef1cc	fadd	d8, d8, d0
00000000003ef1d0	ldr	x8, [x20]
00000000003ef1d4	ldr	x9, [x8, #0x1d0]
00000000003ef1d8	add	x8, sp, #0x30
00000000003ef1dc	mov	x0, x20
00000000003ef1e0	blr	x9
00000000003ef1e4	ldp	d1, d0, [sp, #0x30]
00000000003ef1e8	fsub	d9, d0, d8
00000000003ef1ec	fsub	d10, d1, d8
00000000003ef1f0	ldp	d1, d0, [sp, #0x40]
00000000003ef1f4	fadd	d11, d8, d0
00000000003ef1f8	fadd	d12, d8, d1
00000000003ef1fc	mov	x0, x20
00000000003ef200	mov	x1, x19
00000000003ef204	bl	__ZNK11CDPlateBase15GetSubObjectHitERKN2cs15PointTemplate3DIdEE
00000000003ef208	mov	x21, x0
00000000003ef20c	ldp	d0, d1, [x19]
00000000003ef210	adrp	x8, 409 ; 0x588000
00000000003ef214	ldr	d2, [x8, #0x3a0]
00000000003ef218	fadd	d3, d0, d2
00000000003ef21c	fadd	d4, d11, d2
00000000003ef220	fadd	d5, d1, d2
00000000003ef224	fadd	d2, d12, d2
00000000003ef228	fcmp	d9, d3
00000000003ef22c	fccmp	d4, d0, #0x4, ls
00000000003ef230	fccmp	d10, d5, #0x2, gt
00000000003ef234	fccmp	d2, d1, #0x4, ls
00000000003ef238	b.le	0x3ef3e0
00000000003ef23c	ldr	x8, [x20]
00000000003ef240	ldr	x8, [x8, #0x4e8]
00000000003ef244	mov	x0, x20
00000000003ef248	mov	x1, x21
00000000003ef24c	blr	x8
00000000003ef250	cmn	w0, #0x1
00000000003ef254	b.ne	0x3ef3e0
00000000003ef258	add	x22, x20, #0x128
00000000003ef25c	ldr	d0, [x20, #0x120]
00000000003ef260	ldr	d1, [x20, #0x168]
00000000003ef264	fsub	d9, d0, d1
00000000003ef268	ldr	x8, [x20]
00000000003ef26c	ldr	x8, [x8, #0x4a8]
00000000003ef270	ldr	q0, [x20, #0x110]
00000000003ef274	ldr	q1, [x22, #0x30]
00000000003ef278	fsub.2d	v0, v0, v1
00000000003ef27c	str	q0, [sp]
00000000003ef280	mov	x0, x20
00000000003ef284	blr	x8
00000000003ef288	ldr	q1, [sp]
00000000003ef28c	fmul.2d	v1, v1, v0[0]
00000000003ef290	fmul	d0, d9, d0
00000000003ef294	ldr	q2, [x22, #0x30]
00000000003ef298	fadd.2d	v1, v1, v2
00000000003ef29c	ldr	d2, [x20, #0x168]
00000000003ef2a0	fadd	d0, d0, d2
00000000003ef2a4	str	q1, [sp, #0x30]
00000000003ef2a8	str	d0, [sp, #0x40]
00000000003ef2ac	ldr	d0, [x20, #0x138]
00000000003ef2b0	ldr	d1, [x20, #0x150]
00000000003ef2b4	fsub	d9, d0, d1
00000000003ef2b8	ldr	x8, [x20]
00000000003ef2bc	ldr	x8, [x8, #0x4a8]
00000000003ef2c0	ldr	q0, [x22]
00000000003ef2c4	ldr	q1, [x20, #0x140]
00000000003ef2c8	fsub.2d	v0, v0, v1
00000000003ef2cc	str	q0, [sp]
00000000003ef2d0	mov	x0, x20
00000000003ef2d4	blr	x8
00000000003ef2d8	ldr	q1, [sp]
00000000003ef2dc	fmul.2d	v1, v1, v0[0]
00000000003ef2e0	fmul	d0, d9, d0
00000000003ef2e4	ldr	q2, [x20, #0x140]
00000000003ef2e8	fadd.2d	v1, v1, v2
00000000003ef2ec	ldr	d2, [x20, #0x150]
00000000003ef2f0	fadd	d0, d0, d2
00000000003ef2f4	str	q1, [sp, #0x10]
00000000003ef2f8	str	d0, [sp, #0x20]
00000000003ef2fc	add	x1, sp, #0x30
00000000003ef300	add	x2, sp, #0x10
00000000003ef304	mov	x0, x19
00000000003ef308	bl	__ZN2cs19DistSquaredToLine2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000003ef30c	fsqrt	d0, d0
00000000003ef310	fcmp	d0, d8
00000000003ef314	b.ls	0x3ef3dc
00000000003ef318	ldr	d0, [x20, #0x168]
00000000003ef31c	ldr	d1, [x20, #0x120]
00000000003ef320	fsub	d9, d0, d1
00000000003ef324	ldr	x8, [x20]
00000000003ef328	ldr	x8, [x8, #0x4a0]
00000000003ef32c	ldr	q0, [x22, #0x30]
00000000003ef330	ldr	q1, [x20, #0x110]
00000000003ef334	fsub.2d	v0, v0, v1
00000000003ef338	str	q0, [sp]
00000000003ef33c	mov	x0, x20
00000000003ef340	blr	x8
00000000003ef344	ldr	q1, [sp]
00000000003ef348	fmul.2d	v1, v1, v0[0]
00000000003ef34c	fmul	d0, d9, d0
00000000003ef350	ldr	q2, [x20, #0x110]
00000000003ef354	fadd.2d	v1, v1, v2
00000000003ef358	ldr	d2, [x20, #0x120]
00000000003ef35c	fadd	d0, d0, d2
00000000003ef360	str	q1, [sp, #0x30]
00000000003ef364	str	d0, [sp, #0x40]
00000000003ef368	ldr	d0, [x20, #0x150]
00000000003ef36c	ldr	d1, [x20, #0x138]
00000000003ef370	fsub	d9, d0, d1
00000000003ef374	ldr	x8, [x20]
00000000003ef378	ldr	x8, [x8, #0x4a0]
00000000003ef37c	ldr	q0, [x20, #0x140]
00000000003ef380	ldr	q1, [x22]
00000000003ef384	fsub.2d	v0, v0, v1
00000000003ef388	str	q0, [sp]
00000000003ef38c	mov	x0, x20
00000000003ef390	blr	x8
00000000003ef394	ldr	q1, [sp]
00000000003ef398	fmul.2d	v1, v1, v0[0]
00000000003ef39c	fmul	d0, d9, d0
00000000003ef3a0	ldr	q2, [x22]
00000000003ef3a4	fadd.2d	v1, v1, v2
00000000003ef3a8	ldr	d2, [x20, #0x138]
00000000003ef3ac	fadd	d0, d0, d2
00000000003ef3b0	str	q1, [sp, #0x10]
00000000003ef3b4	str	d0, [sp, #0x20]
00000000003ef3b8	add	x1, sp, #0x30
00000000003ef3bc	add	x2, sp, #0x10
00000000003ef3c0	mov	x0, x19
00000000003ef3c4	bl	__ZN2cs19DistSquaredToLine2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000003ef3c8	fsqrt	d0, d0
00000000003ef3cc	fcmp	d0, d8
00000000003ef3d0	b.hi	0x3ef3e0
00000000003ef3d4	mov	w21, #0x22
00000000003ef3d8	b	0x3ef3e0
00000000003ef3dc	mov	w21, #0x21
00000000003ef3e0	mov	x0, x21
00000000003ef3e4	ldp	x29, x30, [sp, #0xa0]
00000000003ef3e8	ldp	x20, x19, [sp, #0x90]
00000000003ef3ec	ldp	x22, x21, [sp, #0x80]
00000000003ef3f0	ldp	d9, d8, [sp, #0x70]
00000000003ef3f4	ldp	d11, d10, [sp, #0x60]
00000000003ef3f8	ldp	d13, d12, [sp, #0x50]
00000000003ef3fc	add	sp, sp, #0xb0
00000000003ef400	ret
```

### `CDTLCPlate::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK10CDTLCPlate8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
00000000003ef744	sub	sp, sp, #0x80
00000000003ef748	stp	d9, d8, [sp, #0x10]
00000000003ef74c	stp	x28, x27, [sp, #0x20]
00000000003ef750	stp	x26, x25, [sp, #0x30]
00000000003ef754	stp	x24, x23, [sp, #0x40]
00000000003ef758	stp	x22, x21, [sp, #0x50]
00000000003ef75c	stp	x20, x19, [sp, #0x60]
00000000003ef760	stp	x29, x30, [sp, #0x70]
00000000003ef764	add	x29, sp, #0x70
00000000003ef768	mov	x19, x2
00000000003ef76c	mov	x20, x1
00000000003ef770	mov	x21, x0
00000000003ef774	bl	__ZNK11CDPlateBase8WriteCDXERK11CdSelectionRi
00000000003ef778	cbz	x0, 0x3ef8e4
00000000003ef77c	adrp	x1, 651 ; 0x67a000
00000000003ef780	ldr	x1, [x1, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
00000000003ef784	adrp	x2, 651 ; 0x67a000
00000000003ef788	ldr	x2, [x2, #0x780] ; literal pool symbol address: __ZTI11CDXTLCPlate
00000000003ef78c	mov	x3, #0x0
00000000003ef790	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003ef794	mov	x22, x0
00000000003ef798	cbz	x0, 0x3ef8e8
00000000003ef79c	ldr	x8, [x21]
00000000003ef7a0	ldr	x8, [x8, #0x558]
00000000003ef7a4	mov	x0, x21
00000000003ef7a8	blr	x8
00000000003ef7ac	strb	w0, [x22, #0x172]
00000000003ef7b0	ldrh	w8, [x21, #0x174]
00000000003ef7b4	strh	w8, [x22, #0x170]
00000000003ef7b8	ldr	x8, [x21]
00000000003ef7bc	ldr	x8, [x8, #0x4a8]
00000000003ef7c0	mov	x0, x21
00000000003ef7c4	blr	x8
00000000003ef7c8	str	d0, [x22, #0x160]
00000000003ef7cc	ldr	x8, [x21]
00000000003ef7d0	ldr	x8, [x8, #0x4a0]
00000000003ef7d4	mov	x0, x21
00000000003ef7d8	blr	x8
00000000003ef7dc	str	d0, [x22, #0x168]
00000000003ef7e0	ldp	x27, x8, [x21, #0xf8]
00000000003ef7e4	cmp	x27, x8
00000000003ef7e8	b.eq	0x3ef8e8
00000000003ef7ec	str	x22, [sp, #0x8]
00000000003ef7f0	adrp	x24, 666 ; 0x689000
00000000003ef7f4	add	x24, x24, #0x2f8
00000000003ef7f8	adrp	x25, 695 ; 0x6a6000
00000000003ef7fc	add	x25, x25, #0xc00
00000000003ef800	mov	x28, #0x40f0000000000000
00000000003ef804	fmov	d8, #20.00000000
00000000003ef808	mov	w0, #0x138
00000000003ef80c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ef810	mov	x23, x0
00000000003ef814	ldr	x8, [x27]
00000000003ef818	ldr	w1, [x8, #0x8]
00000000003ef81c	bl	0x573448 ; symbol stub for: __ZN10CDXTLCLaneC1Ei
00000000003ef820	ldr	x8, [x27]
00000000003ef824	ldrb	w9, [x8, #0x28]
00000000003ef828	strb	w9, [x23, #0x64]
00000000003ef82c	ldr	x22, [x8, #0x10]
00000000003ef830	ldr	x8, [x8, #0x18]
00000000003ef834	cmp	x22, x8
00000000003ef838	b.eq	0x3ef8c0
00000000003ef83c	mov	w0, #0x150
00000000003ef840	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ef844	mov	x26, x0
00000000003ef848	ldr	x8, [x22]
00000000003ef84c	ldr	w1, [x8, #0x10]
00000000003ef850	bl	0x573454 ; symbol stub for: __ZN10CDXTLCSpotC1Ei
00000000003ef854	ldr	x3, [x22]
00000000003ef858	mov	x0, x21
00000000003ef85c	mov	x1, x20
00000000003ef860	mov	x2, x26
00000000003ef864	mov	x4, x19
00000000003ef868	bl	__ZNK11CDPlateBase22SetPlateItemPropertiesERK11CdSelectionP16CDXPlateItemBasePK13PlateItemBaseRi
00000000003ef86c	ldr	x0, [x22]
00000000003ef870	cbz	x0, 0x3ef8a8
00000000003ef874	mov	x1, x24
00000000003ef878	mov	x2, x25
00000000003ef87c	mov	x3, #0x0
00000000003ef880	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003ef884	cbz	x0, 0x3ef8a8
00000000003ef888	ldr	x8, [x0]
00000000003ef88c	ldr	x8, [x8, #0x30]
00000000003ef890	blr	x8
00000000003ef894	fmov	d1, x28
00000000003ef898	fmul	d0, d0, d1
00000000003ef89c	fdiv	d0, d0, d8
00000000003ef8a0	fcvtzs	w8, d0
00000000003ef8a4	str	w8, [x26, #0x14c]
00000000003ef8a8	mov	x0, x23
00000000003ef8ac	mov	x1, x26
00000000003ef8b0	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003ef8b4	add	x22, x22, #0x8
00000000003ef8b8	ldr	x8, [x27]
00000000003ef8bc	b	0x3ef830
00000000003ef8c0	ldr	x0, [sp, #0x8]
00000000003ef8c4	mov	x1, x23
00000000003ef8c8	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003ef8cc	add	x27, x27, #0x8
00000000003ef8d0	ldr	x8, [x21, #0x100]
00000000003ef8d4	cmp	x27, x8
00000000003ef8d8	b.ne	0x3ef808
00000000003ef8dc	ldr	x22, [sp, #0x8]
00000000003ef8e0	b	0x3ef8e8
00000000003ef8e4	mov	x22, #0x0
00000000003ef8e8	mov	x0, x22
00000000003ef8ec	ldp	x29, x30, [sp, #0x70]
00000000003ef8f0	ldp	x20, x19, [sp, #0x60]
00000000003ef8f4	ldp	x22, x21, [sp, #0x50]
00000000003ef8f8	ldp	x24, x23, [sp, #0x40]
00000000003ef8fc	ldp	x26, x25, [sp, #0x30]
00000000003ef900	ldp	x28, x27, [sp, #0x20]
00000000003ef904	ldp	d9, d8, [sp, #0x10]
00000000003ef908	add	sp, sp, #0x80
00000000003ef90c	ret
00000000003ef910	mov	x19, x0
00000000003ef914	mov	x0, x23
00000000003ef918	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ef91c	b	0x3ef94c
00000000003ef920	b	0x3ef938
00000000003ef924	mov	x19, x0
00000000003ef928	mov	x0, x26
00000000003ef92c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ef930	b	0x3ef93c
00000000003ef934	b	0x3ef938
00000000003ef938	mov	x19, x0
00000000003ef93c	ldr	x8, [x23]
00000000003ef940	ldr	x8, [x8, #0x48]
00000000003ef944	mov	x0, x23
00000000003ef948	blr	x8
00000000003ef94c	mov	x0, x19
00000000003ef950	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::DuplicateLane(int, int)`

- **符号原名**：`__ZN10CDTLCPlate13DuplicateLaneEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000003efcf4	sub	sp, sp, #0x60
00000000003efcf8	stp	x24, x23, [sp, #0x20]
00000000003efcfc	stp	x22, x21, [sp, #0x30]
00000000003efd00	stp	x20, x19, [sp, #0x40]
00000000003efd04	stp	x29, x30, [sp, #0x50]
00000000003efd08	add	x29, sp, #0x50
00000000003efd0c	ldp	x8, x9, [x0, #0xf8]
00000000003efd10	cmp	x8, x9
00000000003efd14	b.eq	0x3efe78
00000000003efd18	mov	x21, x1
00000000003efd1c	tbnz	w1, #0x1f, 0x3efe78
00000000003efd20	sub	x8, x9, x8
00000000003efd24	lsr	x8, x8, #3
00000000003efd28	cmp	w8, w21
00000000003efd2c	b.le	0x3efe78
00000000003efd30	mov	x20, x2
00000000003efd34	mov	x19, x0
00000000003efd38	mov	x8, sp
00000000003efd3c	bl	__ZNK11CDPlateBase9LaneDeltaEv
00000000003efd40	ldr	d0, [sp]
00000000003efd44	fcmp	d0, #0.0
00000000003efd48	b.ne	0x3efd64
00000000003efd4c	ldr	d0, [sp, #0x8]
00000000003efd50	fcmp	d0, #0.0
00000000003efd54	b.ne	0x3efd64
00000000003efd58	ldr	d0, [sp, #0x10]
00000000003efd5c	fcmp	d0, #0.0
00000000003efd60	b.eq	0x3efe78
00000000003efd64	mov	x0, x19
00000000003efd68	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000003efd6c	tbnz	w0, #0x0, 0x3efd9c
00000000003efd70	ldr	x8, [x19]
00000000003efd74	ldr	x8, [x8, #0x570]
00000000003efd78	mov	x0, x19
00000000003efd7c	mov	w1, #0x107
00000000003efd80	blr	x8
00000000003efd84	mov	x1, x0
00000000003efd88	ldr	x8, [x19]
00000000003efd8c	ldr	x8, [x8, #0x1c8]
00000000003efd90	mov	x0, x19
00000000003efd94	mov	w2, #0x1
00000000003efd98	blr	x8
00000000003efd9c	ldp	x8, x9, [x19, #0xf8]
00000000003efda0	cmp	x8, x9
00000000003efda4	b.eq	0x3efe78
00000000003efda8	sub	x9, x9, x8
00000000003efdac	lsr	x9, x9, #3
00000000003efdb0	cmp	w9, w21
00000000003efdb4	b.le	0x3efe78
00000000003efdb8	ldr	x0, [x8, w21, uxtw #3]
00000000003efdbc	cbz	x0, 0x3efe78
00000000003efdc0	adrp	x1, 663 ; 0x686000
00000000003efdc4	add	x1, x1, #0xf88
00000000003efdc8	adrp	x2, 666 ; 0x689000
00000000003efdcc	add	x2, x2, #0x8c0
00000000003efdd0	mov	x3, #0x0
00000000003efdd4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003efdd8	cbz	x0, 0x3efe78
00000000003efddc	mov	x22, x0
00000000003efde0	mov	w0, #0x38
00000000003efde4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003efde8	mov	x23, x0
00000000003efdec	mov	x1, x22
00000000003efdf0	bl	__ZN7TLCLaneC1ERKS_
00000000003efdf4	add	x8, x19, #0x128
00000000003efdf8	ldr	d0, [x19, #0x138]
00000000003efdfc	ldr	d1, [sp, #0x10]
00000000003efe00	fadd	d0, d0, d1
00000000003efe04	ldr	q1, [x8]
00000000003efe08	ldr	q2, [sp]
00000000003efe0c	fadd.2d	v1, v1, v2
00000000003efe10	str	q1, [x8]
00000000003efe14	str	d0, [x19, #0x138]
00000000003efe18	ldr	x8, [x19]
00000000003efe1c	ldr	x8, [x8, #0xb0]
00000000003efe20	mov	x0, x19
00000000003efe24	blr	x8
00000000003efe28	ldr	d0, [x19, #0x150]
00000000003efe2c	ldr	d1, [sp, #0x10]
00000000003efe30	fadd	d0, d0, d1
00000000003efe34	ldr	q1, [x19, #0x140]
00000000003efe38	ldr	q2, [sp]
00000000003efe3c	fadd.2d	v1, v1, v2
00000000003efe40	str	q1, [x19, #0x140]
00000000003efe44	str	d0, [x19, #0x150]
00000000003efe48	ldr	x8, [x19]
00000000003efe4c	ldr	x8, [x8, #0xb0]
00000000003efe50	mov	x0, x19
00000000003efe54	blr	x8
00000000003efe58	mov	x0, x19
00000000003efe5c	mov	x1, x21
00000000003efe60	mov	x2, x20
00000000003efe64	bl	__ZN11CDPlateBase9MoveLanesEii
00000000003efe68	ldr	x8, [x19]
00000000003efe6c	ldr	x8, [x8, #0x1c0]
00000000003efe70	mov	x0, x19
00000000003efe74	blr	x8
00000000003efe78	ldp	x29, x30, [sp, #0x50]
00000000003efe7c	ldp	x20, x19, [sp, #0x40]
00000000003efe80	ldp	x22, x21, [sp, #0x30]
00000000003efe84	ldp	x24, x23, [sp, #0x20]
00000000003efe88	add	sp, sp, #0x60
00000000003efe8c	ret
00000000003efe90	mov	x19, x0
00000000003efe94	mov	x0, x23
00000000003efe98	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003efe9c	mov	x0, x19
00000000003efea0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::SetShowScale(bool)`

- **符号原名**：`__ZN10CDTLCPlate12SetShowScaleEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000003eff90	sub	sp, sp, #0x40
00000000003eff94	stp	x22, x21, [sp, #0x10]
00000000003eff98	stp	x20, x19, [sp, #0x20]
00000000003eff9c	stp	x29, x30, [sp, #0x30]
00000000003effa0	add	x29, sp, #0x30
00000000003effa4	mov	x19, x1
00000000003effa8	mov	x20, x0
00000000003effac	ldr	x8, [x0]
00000000003effb0	ldr	x8, [x8, #0x558]
00000000003effb4	blr	x8
00000000003effb8	cmp	w0, w19
00000000003effbc	b.eq	0x3f0020
00000000003effc0	mov	w0, #0x98
00000000003effc4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003effc8	mov	x21, x0
00000000003effcc	mov	x1, x20
00000000003effd0	mov	w2, #0xd3
00000000003effd4	bl	__ZN16UndoMoveTLCPlateC2EP10CDTLCPlatei
00000000003effd8	ldr	x8, [x20]
00000000003effdc	ldr	x8, [x8, #0x1c8]
00000000003effe0	mov	w22, #0x1
00000000003effe4	mov	x0, x20
00000000003effe8	mov	x1, x21
00000000003effec	mov	w2, #0x1
00000000003efff0	blr	x8
00000000003efff4	strb	w22, [sp]
00000000003efff8	fmov	d0, #0.25000000
00000000003efffc	mov	x0, x20
00000000003f0000	mov	x1, x19
00000000003f0004	mov	x2, #0x0
00000000003f0008	mov	w3, #0x1
00000000003f000c	mov	w4, #0x1
00000000003f0010	mov	w5, #0x3
00000000003f0014	mov	w6, #0x1
00000000003f0018	mov	w7, #0x0
00000000003f001c	bl	__ZN11CDPlateBase12SetShowScaleEbP12NumericScalebdbiibb
00000000003f0020	ldp	x29, x30, [sp, #0x30]
00000000003f0024	ldp	x20, x19, [sp, #0x20]
00000000003f0028	ldp	x22, x21, [sp, #0x10]
00000000003f002c	add	sp, sp, #0x40
00000000003f0030	ret
00000000003f0034	mov	x19, x0
00000000003f0038	mov	x0, x21
00000000003f003c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003f0040	mov	x0, x19
00000000003f0044	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::CreateUndoMoveItem(PlateItemBase*)`

- **符号原名**：`__ZN10CDTLCPlate18CreateUndoMoveItemEP13PlateItemBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000003ef098	stp	x20, x19, [sp, #-0x20]!
00000000003ef09c	stp	x29, x30, [sp, #0x10]
00000000003ef0a0	add	x29, sp, #0x10
00000000003ef0a4	cbz	x1, 0x3ef0ec
00000000003ef0a8	adrp	x8, 666 ; 0x689000
00000000003ef0ac	add	x8, x8, #0x2f8
00000000003ef0b0	adrp	x2, 695 ; 0x6a6000
00000000003ef0b4	add	x2, x2, #0xc00
00000000003ef0b8	mov	x0, x1
00000000003ef0bc	mov	x1, x8
00000000003ef0c0	mov	x3, #0x0
00000000003ef0c4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003ef0c8	cbz	x0, 0x3ef0ec
00000000003ef0cc	mov	x20, x0
00000000003ef0d0	mov	w0, #0x40
00000000003ef0d4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ef0d8	mov	x19, x0
00000000003ef0dc	mov	x1, x20
00000000003ef0e0	mov	w2, #0x101
00000000003ef0e4	bl	__ZN15UndoMoveTLCSpotC1EP7TLCSpoti
00000000003ef0e8	b	0x3ef0f0
00000000003ef0ec	mov	x19, #0x0
00000000003ef0f0	mov	x0, x19
00000000003ef0f4	ldp	x29, x30, [sp, #0x10]
00000000003ef0f8	ldp	x20, x19, [sp], #0x20
00000000003ef0fc	ret
00000000003ef100	mov	x20, x0
00000000003ef104	mov	x0, x19
00000000003ef108	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ef10c	mov	x0, x20
00000000003ef110	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::CreateUndoResizeItem(PlateItemBase*)`

- **符号原名**：`__ZN10CDTLCPlate20CreateUndoResizeItemEP13PlateItemBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000003ef114	stp	x20, x19, [sp, #-0x20]!
00000000003ef118	stp	x29, x30, [sp, #0x10]
00000000003ef11c	add	x29, sp, #0x10
00000000003ef120	cbz	x1, 0x3ef168
00000000003ef124	adrp	x8, 666 ; 0x689000
00000000003ef128	add	x8, x8, #0x2f8
00000000003ef12c	adrp	x2, 695 ; 0x6a6000
00000000003ef130	add	x2, x2, #0xc00
00000000003ef134	mov	x0, x1
00000000003ef138	mov	x1, x8
00000000003ef13c	mov	x3, #0x0
00000000003ef140	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003ef144	cbz	x0, 0x3ef168
00000000003ef148	mov	x20, x0
00000000003ef14c	mov	w0, #0x40
00000000003ef150	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ef154	mov	x19, x0
00000000003ef158	mov	x1, x20
00000000003ef15c	mov	w2, #0x102
00000000003ef160	bl	__ZN15UndoMoveTLCSpotC1EP7TLCSpoti
00000000003ef164	b	0x3ef16c
00000000003ef168	mov	x19, #0x0
00000000003ef16c	mov	x0, x19
00000000003ef170	ldp	x29, x30, [sp, #0x10]
00000000003ef174	ldp	x20, x19, [sp], #0x20
00000000003ef178	ret
00000000003ef17c	mov	x20, x0
00000000003ef180	mov	x0, x19
00000000003ef184	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ef188	mov	x0, x20
00000000003ef18c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::SetShowOrigin(bool)`

- **符号原名**：`__ZN10CDTLCPlate13SetShowOriginEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000003efac4	stp	x22, x21, [sp, #-0x30]!
00000000003efac8	stp	x20, x19, [sp, #0x10]
00000000003efacc	stp	x29, x30, [sp, #0x20]
00000000003efad0	add	x29, sp, #0x20
00000000003efad4	ldrb	w8, [x0, #0x174]
00000000003efad8	cmp	w8, w1
00000000003efadc	b.eq	0x3efb1c
00000000003efae0	mov	x19, x1
00000000003efae4	mov	x20, x0
00000000003efae8	mov	w0, #0x98
00000000003efaec	bl	0x5759bc ; symbol stub for: __Znwm
00000000003efaf0	mov	x21, x0
00000000003efaf4	mov	x1, x20
00000000003efaf8	mov	w2, #0xd3
00000000003efafc	bl	__ZN16UndoMoveTLCPlateC2EP10CDTLCPlatei
00000000003efb00	ldr	x8, [x20]
00000000003efb04	ldr	x8, [x8, #0x1c8]
00000000003efb08	mov	x0, x20
00000000003efb0c	mov	x1, x21
00000000003efb10	mov	w2, #0x1
00000000003efb14	blr	x8
00000000003efb18	strb	w19, [x20, #0x174]
00000000003efb1c	ldp	x29, x30, [sp, #0x20]
00000000003efb20	ldp	x20, x19, [sp, #0x10]
00000000003efb24	ldp	x22, x21, [sp], #0x30
00000000003efb28	ret
00000000003efb2c	mov	x19, x0
00000000003efb30	mov	x0, x21
00000000003efb34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003efb38	mov	x0, x19
00000000003efb3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::SetShowSolventFront(bool)`

- **符号原名**：`__ZN10CDTLCPlate19SetShowSolventFrontEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000003efb40	stp	x22, x21, [sp, #-0x30]!
00000000003efb44	stp	x20, x19, [sp, #0x10]
00000000003efb48	stp	x29, x30, [sp, #0x20]
00000000003efb4c	add	x29, sp, #0x20
00000000003efb50	ldrb	w8, [x0, #0x175]
00000000003efb54	cmp	w8, w1
00000000003efb58	b.eq	0x3efb98
00000000003efb5c	mov	x19, x1
00000000003efb60	mov	x20, x0
00000000003efb64	mov	w0, #0x98
00000000003efb68	bl	0x5759bc ; symbol stub for: __Znwm
00000000003efb6c	mov	x21, x0
00000000003efb70	mov	x1, x20
00000000003efb74	mov	w2, #0xd3
00000000003efb78	bl	__ZN16UndoMoveTLCPlateC2EP10CDTLCPlatei
00000000003efb7c	ldr	x8, [x20]
00000000003efb80	ldr	x8, [x8, #0x1c8]
00000000003efb84	mov	x0, x20
00000000003efb88	mov	x1, x21
00000000003efb8c	mov	w2, #0x1
00000000003efb90	blr	x8
00000000003efb94	strb	w19, [x20, #0x175]
00000000003efb98	ldp	x29, x30, [sp, #0x20]
00000000003efb9c	ldp	x20, x19, [sp, #0x10]
00000000003efba0	ldp	x22, x21, [sp], #0x30
00000000003efba4	ret
00000000003efba8	mov	x19, x0
00000000003efbac	mov	x0, x21
00000000003efbb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003efbb4	mov	x0, x19
00000000003efbb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::GetViewRect() const`

- **符号原名**：`__ZNK10CDTLCPlate11GetViewRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003eff18	add	x9, x0, #0x128
00000000003eff1c	ldp	d0, d1, [x0, #0x180]
00000000003eff20	ldr	q2, [x0, #0x110]
00000000003eff24	ldr	q3, [x9, #0x30]
00000000003eff28	fsub.2d	v4, v2, v3
00000000003eff2c	fmul.2d	v0, v4, v0[0]
00000000003eff30	fadd.2d	v4, v3, v0
00000000003eff34	ldr	q5, [x0, #0x140]
00000000003eff38	fadd.2d	v0, v0, v5
00000000003eff3c	fcmgt.2d	v5, v4, v0
00000000003eff40	mov.16b	v6, v5
00000000003eff44	bsl.16b	v6, v0, v4
00000000003eff48	fsub.2d	v3, v3, v2
00000000003eff4c	fmul.2d	v1, v3, v1[0]
00000000003eff50	ldr	q3, [x9]
00000000003eff54	fadd.2d	v3, v1, v3
00000000003eff58	fcmgt.2d	v7, v3, v6
00000000003eff5c	bif.16b	v6, v3, v7
00000000003eff60	fadd.2d	v1, v2, v1
00000000003eff64	fcmgt.2d	v2, v1, v6
00000000003eff68	bsl.16b	v2, v6, v1
00000000003eff6c	ext.16b	v2, v2, v2, #0x8
00000000003eff70	bit.16b	v0, v4, v5
00000000003eff74	fcmgt.2d	v4, v0, v3
00000000003eff78	bif.16b	v0, v3, v4
00000000003eff7c	fcmgt.2d	v3, v0, v1
00000000003eff80	bif.16b	v0, v1, v3
00000000003eff84	ext.16b	v0, v0, v0, #0x8
00000000003eff88	stp	q2, q0, [x8]
00000000003eff8c	ret
```

### `CDTLCPlate::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN10CDTLCPlate23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000003efbcc	stp	x22, x21, [sp, #-0x30]!
00000000003efbd0	stp	x20, x19, [sp, #0x10]
00000000003efbd4	stp	x29, x30, [sp, #0x20]
00000000003efbd8	add	x29, sp, #0x20
00000000003efbdc	ldr	x21, [x0, #0x70]
00000000003efbe0	ldp	x19, x8, [x21, #0x180]
00000000003efbe4	cmp	x19, x8
00000000003efbe8	b.eq	0x3efc08
00000000003efbec	ldr	x9, [x19]
00000000003efbf0	cmp	x9, x0
00000000003efbf4	b.eq	0x3efc08
00000000003efbf8	add	x19, x19, #0x8
00000000003efbfc	cmp	x19, x8
00000000003efc00	b.ne	0x3efbec
00000000003efc04	mov	x19, x8
00000000003efc08	cmp	x19, x8
00000000003efc0c	b.eq	0x3efc30
00000000003efc10	add	x1, x19, #0x8
00000000003efc14	subs	x20, x8, x1
00000000003efc18	b.eq	0x3efc28
00000000003efc1c	mov	x0, x19
00000000003efc20	mov	x2, x20
00000000003efc24	bl	0x575e9c ; symbol stub for: _memmove
00000000003efc28	add	x8, x19, x20
00000000003efc2c	str	x8, [x21, #0x188]
00000000003efc30	ldp	x29, x30, [sp, #0x20]
00000000003efc34	ldp	x20, x19, [sp, #0x10]
00000000003efc38	ldp	x22, x21, [sp], #0x30
00000000003efc3c	ret
```

### `CDTLCPlate::CreateItem(PlateLane*, int)`

- **符号原名**：`__ZN10CDTLCPlate10CreateItemEP9PlateLanei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000003ef9cc	stp	x22, x21, [sp, #-0x30]!
00000000003ef9d0	stp	x20, x19, [sp, #0x10]
00000000003ef9d4	stp	x29, x30, [sp, #0x20]
00000000003ef9d8	add	x29, sp, #0x20
00000000003ef9dc	mov	x20, x2
00000000003ef9e0	mov	x21, x1
00000000003ef9e4	mov	w0, #0x78
00000000003ef9e8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ef9ec	mov	x19, x0
00000000003ef9f0	mov	x1, x21
00000000003ef9f4	mov	x2, x20
00000000003ef9f8	bl	__ZN13PlateItemBaseC2EP9PlateLanei
00000000003ef9fc	adrp	x8, 695 ; 0x6a6000
00000000003efa00	add	x8, x8, #0x5b8
00000000003efa04	str	x8, [x19]
00000000003efa08	str	xzr, [x19, #0x70]
00000000003efa0c	mov	x0, x19
00000000003efa10	ldp	x29, x30, [sp, #0x20]
00000000003efa14	ldp	x20, x19, [sp, #0x10]
00000000003efa18	ldp	x22, x21, [sp], #0x30
00000000003efa1c	ret
00000000003efa20	mov	x20, x0
00000000003efa24	mov	x0, x19
00000000003efa28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003efa2c	mov	x0, x20
00000000003efa30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::CreateUndoDeleteObject()`

- **符号原名**：`__ZN10CDTLCPlate22CreateUndoDeleteObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000003efea4	stp	x20, x19, [sp, #-0x20]!
00000000003efea8	stp	x29, x30, [sp, #0x10]
00000000003efeac	add	x29, sp, #0x10
00000000003efeb0	mov	x20, x0
00000000003efeb4	mov	w0, #0x20
00000000003efeb8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003efebc	mov	x19, x0
00000000003efec0	ldr	x8, [x20, #0x70]
00000000003efec4	ldr	x1, [x8, #0x8]
00000000003efec8	mov	w2, #0xcf
00000000003efecc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003efed0	str	x20, [x19, #0x18]
00000000003efed4	adrp	x8, 671 ; 0x68e000
00000000003efed8	add	x8, x8, #0x7e8
00000000003efedc	add	x8, x8, #0x10
00000000003efee0	str	x8, [x19]
00000000003efee4	mov	x0, x19
00000000003efee8	ldp	x29, x30, [sp, #0x10]
00000000003efeec	ldp	x20, x19, [sp], #0x20
00000000003efef0	ret
00000000003efef4	mov	x20, x0
00000000003efef8	mov	x0, x19
00000000003efefc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eff00	mov	x0, x20
00000000003eff04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::GetSpotById(int)`

- **符号原名**：`__ZN10CDTLCPlate11GetSpotByIdEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000003efc40	ldp	x8, x9, [x0, #0xf8]
00000000003efc44	cmp	x8, x9
00000000003efc48	b.eq	0x3efc94
00000000003efc4c	ldr	x11, [x8]
00000000003efc50	ldp	x10, x11, [x11, #0x10]
00000000003efc54	cmp	x10, x11
00000000003efc58	b.eq	0x3efc74
00000000003efc5c	ldr	x0, [x10]
00000000003efc60	ldr	w12, [x0, #0x10]
00000000003efc64	cmp	w12, w1
00000000003efc68	b.eq	0x3efc7c
00000000003efc6c	add	x10, x10, #0x8
00000000003efc70	b	0x3efc54
00000000003efc74	add	x8, x8, #0x8
00000000003efc78	b	0x3efc44
00000000003efc7c	adrp	x1, 666 ; 0x689000
00000000003efc80	add	x1, x1, #0x2f8
00000000003efc84	adrp	x2, 695 ; 0x6a6000
00000000003efc88	add	x2, x2, #0xc00
00000000003efc8c	mov	x3, #0x0
00000000003efc90	b	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003efc94	mov	x0, #0x0
00000000003efc98	ret
```

### `CDTLCPlate::GetViewYAxis() const`

- **符号原名**：`__ZNK10CDTLCPlate12GetViewYAxisEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000003f0560	add	x9, x0, #0x158
00000000003f0564	ldr	d0, [x0, #0x120]
00000000003f0568	ldr	d1, [x0, #0x168]
00000000003f056c	fsub	d2, d0, d1
00000000003f0570	ldp	d3, d4, [x0, #0x180]
00000000003f0574	fmul	d2, d2, d3
00000000003f0578	fadd	d2, d1, d2
00000000003f057c	fsub	d1, d1, d0
00000000003f0580	fmul	d1, d1, d4
00000000003f0584	fadd	d0, d0, d1
00000000003f0588	fsub	d0, d2, d0
00000000003f058c	ldr	q1, [x0, #0x110]
00000000003f0590	ldr	q2, [x9]
00000000003f0594	fsub.2d	v5, v1, v2
00000000003f0598	fmul.2d	v3, v5, v3[0]
00000000003f059c	fadd.2d	v3, v2, v3
00000000003f05a0	fsub.2d	v2, v2, v1
00000000003f05a4	fmul.2d	v2, v2, v4[0]
00000000003f05a8	fadd.2d	v1, v1, v2
00000000003f05ac	fsub.2d	v1, v3, v1
00000000003f05b0	str	q1, [x8]
00000000003f05b4	str	d0, [x8, #0x10]
00000000003f05b8	ret
```

### `CDTLCPlate::CreateUndoMoveObject(int)`

- **符号原名**：`__ZN10CDTLCPlate20CreateUndoMoveObjectEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000003ef968	stp	x22, x21, [sp, #-0x30]!
00000000003ef96c	stp	x20, x19, [sp, #0x10]
00000000003ef970	stp	x29, x30, [sp, #0x20]
00000000003ef974	add	x29, sp, #0x20
00000000003ef978	mov	x20, x1
00000000003ef97c	mov	x21, x0
00000000003ef980	mov	w0, #0x98
00000000003ef984	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ef988	mov	x19, x0
00000000003ef98c	mov	x1, x21
00000000003ef990	mov	x2, x20
00000000003ef994	bl	__ZN16UndoMoveTLCPlateC2EP10CDTLCPlatei
00000000003ef998	mov	x0, x19
00000000003ef99c	ldp	x29, x30, [sp, #0x20]
00000000003ef9a0	ldp	x20, x19, [sp, #0x10]
00000000003ef9a4	ldp	x22, x21, [sp], #0x30
00000000003ef9a8	ret
00000000003ef9ac	mov	x20, x0
00000000003ef9b0	mov	x0, x19
00000000003ef9b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ef9b8	mov	x0, x20
00000000003ef9bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::CreateLane(int)`

- **符号原名**：`__ZN10CDTLCPlate10CreateLaneEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000003efc9c	stp	x22, x21, [sp, #-0x30]!
00000000003efca0	stp	x20, x19, [sp, #0x10]
00000000003efca4	stp	x29, x30, [sp, #0x20]
00000000003efca8	add	x29, sp, #0x20
00000000003efcac	mov	x20, x1
00000000003efcb0	mov	x21, x0
00000000003efcb4	mov	w0, #0x38
00000000003efcb8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003efcbc	mov	x19, x0
00000000003efcc0	mov	x1, x21
00000000003efcc4	mov	x2, x20
00000000003efcc8	bl	__ZN7TLCLaneC1EP10CDTLCPlatei
00000000003efccc	mov	x0, x19
00000000003efcd0	ldp	x29, x30, [sp, #0x20]
00000000003efcd4	ldp	x20, x19, [sp, #0x10]
00000000003efcd8	ldp	x22, x21, [sp], #0x30
00000000003efcdc	ret
00000000003efce0	mov	x20, x0
00000000003efce4	mov	x0, x19
00000000003efce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003efcec	mov	x0, x20
00000000003efcf0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::GetViewXAxis() const`

- **符号原名**：`__ZNK10CDTLCPlate12GetViewXAxisEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000003f050c	add	x9, x0, #0x128
00000000003f0510	ldr	d0, [x0, #0x168]
00000000003f0514	ldr	d1, [x0, #0x120]
00000000003f0518	fsub	d0, d0, d1
00000000003f051c	ldr	d2, [x0, #0x188]
00000000003f0520	fmul	d0, d0, d2
00000000003f0524	ldr	d3, [x0, #0x138]
00000000003f0528	fadd	d3, d0, d3
00000000003f052c	fadd	d0, d1, d0
00000000003f0530	fsub	d0, d3, d0
00000000003f0534	ldr	q1, [x9, #0x30]
00000000003f0538	ldr	q3, [x0, #0x110]
00000000003f053c	fsub.2d	v1, v1, v3
00000000003f0540	fmul.2d	v1, v1, v2[0]
00000000003f0544	ldr	q2, [x9]
00000000003f0548	fadd.2d	v2, v1, v2
00000000003f054c	fadd.2d	v1, v3, v1
00000000003f0550	fsub.2d	v1, v2, v1
00000000003f0554	str	q1, [x8]
00000000003f0558	str	d0, [x8, #0x10]
00000000003f055c	ret
```

### `CDTLCPlate::CDTLCPlate(Page const*)`

- **符号原名**：`__ZN10CDTLCPlateC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000003ef000	stp	x29, x30, [sp, #-0x10]!
00000000003ef004	mov	x29, sp
00000000003ef008	bl	__ZN11CDPlateBaseC2EPK4Page
00000000003ef00c	adrp	x8, 695 ; 0x6a6000
00000000003ef010	add	x8, x8, #0x670
00000000003ef014	str	x8, [x0]
00000000003ef018	add	x8, x0, #0x173
00000000003ef01c	mov	w9, #0x100
00000000003ef020	strh	w9, [x8]
00000000003ef024	mov	w8, #0x1
00000000003ef028	strb	w8, [x0, #0x175]
00000000003ef02c	str	xzr, [x0, #0x178]
00000000003ef030	mov	x8, #-0x6666666666666667
00000000003ef034	movk	x8, #0x999a
00000000003ef038	movk	x8, #0x3fb9, lsl #48
00000000003ef03c	dup.2d	v0, x8
00000000003ef040	str	q0, [x0, #0x180]
00000000003ef044	ldp	x29, x30, [sp], #0x10
00000000003ef048	ret
```

### `CDTLCPlate::CDTLCPlate(Page const*)`

- **符号原名**：`__ZN10CDTLCPlateC1EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000003ef04c	stp	x29, x30, [sp, #-0x10]!
00000000003ef050	mov	x29, sp
00000000003ef054	bl	__ZN11CDPlateBaseC2EPK4Page
00000000003ef058	adrp	x8, 695 ; 0x6a6000
00000000003ef05c	add	x8, x8, #0x670
00000000003ef060	str	x8, [x0]
00000000003ef064	add	x8, x0, #0x173
00000000003ef068	mov	w9, #0x100
00000000003ef06c	strh	w9, [x8]
00000000003ef070	mov	w8, #0x1
00000000003ef074	strb	w8, [x0, #0x175]
00000000003ef078	str	xzr, [x0, #0x178]
00000000003ef07c	mov	x8, #-0x6666666666666667
00000000003ef080	movk	x8, #0x999a
00000000003ef084	movk	x8, #0x3fb9, lsl #48
00000000003ef088	dup.2d	v0, x8
00000000003ef08c	str	q0, [x0, #0x180]
00000000003ef090	ldp	x29, x30, [sp], #0x10
00000000003ef094	ret
```

### `CDTLCPlate::CreateCDXPlate(int) const`

- **符号原名**：`__ZNK10CDTLCPlate14CreateCDXPlateEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003efa34	stp	x20, x19, [sp, #-0x20]!
00000000003efa38	stp	x29, x30, [sp, #0x10]
00000000003efa3c	add	x29, sp, #0x10
00000000003efa40	mov	x20, x1
00000000003efa44	mov	w0, #0x178
00000000003efa48	bl	0x5759bc ; symbol stub for: __Znwm
00000000003efa4c	mov	x19, x0
00000000003efa50	mov	x1, x20
00000000003efa54	bl	0x573724 ; symbol stub for: __ZN11CDXTLCPlateC1Ei
00000000003efa58	mov	x0, x19
00000000003efa5c	ldp	x29, x30, [sp, #0x10]
00000000003efa60	ldp	x20, x19, [sp], #0x20
00000000003efa64	ret
00000000003efa68	mov	x20, x0
00000000003efa6c	mov	x0, x19
00000000003efa70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003efa74	mov	x0, x20
00000000003efa78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::CreateCDXItem(int) const`

- **符号原名**：`__ZNK10CDTLCPlate13CreateCDXItemEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003efa7c	stp	x20, x19, [sp, #-0x20]!
00000000003efa80	stp	x29, x30, [sp, #0x10]
00000000003efa84	add	x29, sp, #0x10
00000000003efa88	mov	x20, x1
00000000003efa8c	mov	w0, #0x150
00000000003efa90	bl	0x5759bc ; symbol stub for: __Znwm
00000000003efa94	mov	x19, x0
00000000003efa98	mov	x1, x20
00000000003efa9c	bl	0x573454 ; symbol stub for: __ZN10CDXTLCSpotC1Ei
00000000003efaa0	mov	x0, x19
00000000003efaa4	ldp	x29, x30, [sp, #0x10]
00000000003efaa8	ldp	x20, x19, [sp], #0x20
00000000003efaac	ret
00000000003efab0	mov	x20, x0
00000000003efab4	mov	x0, x19
00000000003efab8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003efabc	mov	x0, x20
00000000003efac0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTLCPlate::~CDTLCPlate()`

- **符号原名**：`__ZN10CDTLCPlateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003f0488	stp	x20, x19, [sp, #-0x20]!
00000000003f048c	stp	x29, x30, [sp, #0x10]
00000000003f0490	add	x29, sp, #0x10
00000000003f0494	mov	x19, x0
00000000003f0498	adrp	x8, 694 ; 0x6a6000
00000000003f049c	add	x8, x8, #0x670
00000000003f04a0	str	x8, [x0]
00000000003f04a4	ldr	x0, [x0, #0x178]
00000000003f04a8	str	xzr, [x19, #0x178]
00000000003f04ac	cbz	x0, 0x3f04bc
00000000003f04b0	ldr	x8, [x0]
00000000003f04b4	ldr	x8, [x8, #0x8]
00000000003f04b8	blr	x8
00000000003f04bc	mov	x0, x19
00000000003f04c0	bl	__ZN11CDPlateBaseD2Ev
00000000003f04c4	ldp	x29, x30, [sp, #0x10]
00000000003f04c8	ldp	x20, x19, [sp], #0x20
00000000003f04cc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CDTLCPlate::~CDTLCPlate()`

- **符号原名**：`__ZN10CDTLCPlateD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003f0444	stp	x20, x19, [sp, #-0x20]!
00000000003f0448	stp	x29, x30, [sp, #0x10]
00000000003f044c	add	x29, sp, #0x10
00000000003f0450	mov	x19, x0
00000000003f0454	adrp	x8, 694 ; 0x6a6000
00000000003f0458	add	x8, x8, #0x670
00000000003f045c	str	x8, [x0]
00000000003f0460	ldr	x0, [x0, #0x178]
00000000003f0464	str	xzr, [x19, #0x178]
00000000003f0468	cbz	x0, 0x3f0478
00000000003f046c	ldr	x8, [x0]
00000000003f0470	ldr	x8, [x8, #0x8]
00000000003f0474	blr	x8
00000000003f0478	mov	x0, x19
00000000003f047c	ldp	x29, x30, [sp, #0x10]
00000000003f0480	ldp	x20, x19, [sp], #0x20
00000000003f0484	b	__ZN11CDPlateBaseD2Ev
```

### `CDTLCPlate::TopMarginRight() const`

- **符号原名**：`__ZNK10CDTLCPlate14TopMarginRightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003f0634	add	x9, x0, #0x128
00000000003f0638	ldr	d0, [x0, #0x168]
00000000003f063c	ldr	d1, [x0, #0x120]
00000000003f0640	fsub	d0, d0, d1
00000000003f0644	ldr	d1, [x0, #0x188]
00000000003f0648	fmul	d0, d0, d1
00000000003f064c	ldr	d2, [x0, #0x138]
00000000003f0650	fadd	d0, d0, d2
00000000003f0654	ldr	q2, [x9, #0x30]
00000000003f0658	ldr	q3, [x0, #0x110]
00000000003f065c	fsub.2d	v2, v2, v3
00000000003f0660	fmul.2d	v1, v2, v1[0]
00000000003f0664	ldr	q2, [x9]
00000000003f0668	fadd.2d	v1, v1, v2
00000000003f066c	str	q1, [x8]
00000000003f0670	str	d0, [x8, #0x10]
00000000003f0674	ret
```

### `CDTLCPlate::BottomMarginRight() const`

- **符号原名**：`__ZNK10CDTLCPlate17BottomMarginRightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003f0678	add	x9, x0, #0x158
00000000003f067c	ldr	d0, [x0, #0x120]
00000000003f0680	ldr	d1, [x0, #0x168]
00000000003f0684	fsub	d0, d0, d1
00000000003f0688	ldr	d1, [x0, #0x180]
00000000003f068c	fmul	d0, d0, d1
00000000003f0690	ldr	d2, [x0, #0x150]
00000000003f0694	fadd	d0, d0, d2
00000000003f0698	ldr	q2, [x0, #0x110]
00000000003f069c	ldr	q3, [x9]
00000000003f06a0	fsub.2d	v2, v2, v3
00000000003f06a4	fmul.2d	v1, v2, v1[0]
00000000003f06a8	ldr	q2, [x0, #0x140]
00000000003f06ac	fadd.2d	v1, v1, v2
00000000003f06b0	str	q1, [x8]
00000000003f06b4	str	d0, [x8, #0x10]
00000000003f06b8	ret
```

### `CDTLCPlate::GetViewOrigin() const`

- **符号原名**：`__ZNK10CDTLCPlate13GetViewOriginEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000003f04d0	add	x9, x0, #0x158
00000000003f04d4	ldr	d0, [x0, #0x168]
00000000003f04d8	ldr	d1, [x0, #0x120]
00000000003f04dc	fsub	d0, d0, d1
00000000003f04e0	ldr	d2, [x0, #0x188]
00000000003f04e4	fmul	d0, d0, d2
00000000003f04e8	fadd	d0, d1, d0
00000000003f04ec	ldr	q1, [x9]
00000000003f04f0	ldr	q3, [x0, #0x110]
00000000003f04f4	fsub.2d	v1, v1, v3
00000000003f04f8	fmul.2d	v1, v1, v2[0]
00000000003f04fc	fadd.2d	v1, v3, v1
00000000003f0500	str	q1, [x8]
00000000003f0504	str	d0, [x8, #0x10]
00000000003f0508	ret
```

### `CDTLCPlate::TopMarginLeft() const`

- **符号原名**：`__ZNK10CDTLCPlate13TopMarginLeftEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000003f05bc	add	x9, x0, #0x158
00000000003f05c0	ldr	d0, [x0, #0x168]
00000000003f05c4	ldr	d1, [x0, #0x120]
00000000003f05c8	fsub	d0, d0, d1
00000000003f05cc	ldr	d2, [x0, #0x188]
00000000003f05d0	fmul	d0, d0, d2
00000000003f05d4	fadd	d0, d1, d0
00000000003f05d8	ldr	q1, [x9]
00000000003f05dc	ldr	q3, [x0, #0x110]
00000000003f05e0	fsub.2d	v1, v1, v3
00000000003f05e4	fmul.2d	v1, v1, v2[0]
00000000003f05e8	fadd.2d	v1, v3, v1
00000000003f05ec	str	q1, [x8]
00000000003f05f0	str	d0, [x8, #0x10]
00000000003f05f4	ret
```

### `CDTLCPlate::BottomMarginLeft() const`

- **符号原名**：`__ZNK10CDTLCPlate16BottomMarginLeftEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000003f05f8	add	x9, x0, #0x158
00000000003f05fc	ldr	d0, [x0, #0x120]
00000000003f0600	ldr	d1, [x0, #0x168]
00000000003f0604	fsub	d0, d0, d1
00000000003f0608	ldr	d2, [x0, #0x180]
00000000003f060c	fmul	d0, d0, d2
00000000003f0610	fadd	d0, d1, d0
00000000003f0614	ldr	q1, [x0, #0x110]
00000000003f0618	ldr	q3, [x9]
00000000003f061c	fsub.2d	v1, v1, v3
00000000003f0620	fmul.2d	v1, v1, v2[0]
00000000003f0624	fadd.2d	v1, v3, v1
00000000003f0628	str	q1, [x8]
00000000003f062c	str	d0, [x8, #0x10]
00000000003f0630	ret
```

### `CDTLCPlate::GetBottomMarginDistance() const`

- **符号原名**：`__ZNK10CDTLCPlate23GetBottomMarginDistanceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000003f06cc	stp	x20, x19, [sp, #-0x20]!
00000000003f06d0	stp	x29, x30, [sp, #0x10]
00000000003f06d4	add	x29, sp, #0x10
00000000003f06d8	mov	x19, x0
00000000003f06dc	bl	__ZNK11CDPlateBase9GetHeightEv
00000000003f06e0	ldr	d1, [x19, #0x180]
00000000003f06e4	fmul	d0, d0, d1
00000000003f06e8	ldp	x29, x30, [sp, #0x10]
00000000003f06ec	ldp	x20, x19, [sp], #0x20
00000000003f06f0	ret
```

### `CDTLCPlate::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK10CDTLCPlate11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003ef954	cmp	w1, #0x11
00000000003ef958	b.ne	0x3ef964
00000000003ef95c	mov	w0, #0x1
00000000003ef960	ret
00000000003ef964	b	__ZNK11CDPlateBase11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb
```


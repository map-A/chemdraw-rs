# 类反汇编规范：`CDPlasmidRegion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPlasmidRegion::SetRegionStart(int)` | 9 | Medium |
| `CDPlasmidRegion::SetRegionEnd(int)` | 9 | Medium |
| `CDPlasmidRegion::SetOffset(double const&)` | 10 | Medium |
| `CDPlasmidRegion::Update(bool, double)` | 205 | Complex |
| `CDPlasmidRegion::CDPlasmidRegion(Page const*, int, CDPlasmidMap*)` | 20 | Medium |
| `CDPlasmidRegion::CDPlasmidRegion(Page const*, int, CDPlasmidMap*)` | 20 | Medium |
| `CDPlasmidRegion::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 25 | Medium |
| `CDPlasmidRegion::Overlaps() const` | 75 | Complex |
| `CDPlasmidRegion::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const` | 187 | Complex |
| `CDPlasmidRegion::IsLassoed() const` | 59 | Complex |
| `CDPlasmidRegion::CreateUndoDeleteObject()` | 24 | Medium |
| `CDPlasmidRegion::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 61 | Complex |
| `CDPlasmidRegion::WriteCDX(CdSelection const&, int&) const` | 40 | Complex |
| `CDPlasmidRegion::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const` | 39 | Complex |
| `CDPlasmidRegion::~CDPlasmidRegion()` | 15 | Medium |
| `CDPlasmidRegion::~CDPlasmidRegion()` | 16 | Medium |
| `CDPlasmidRegion::SetMarkers(std::__1::vector<CDPlasmidMarker*, std::__1::allocator<CDPlasmidMarker*>> const&)` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPlasmidRegion::Update(bool, double)`

- **符号原名**：`__ZN15CDPlasmidRegion6UpdateEbd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：205 行

```asm
00000000003e6378	sub	sp, sp, #0xa0
00000000003e637c	stp	d15, d14, [sp, #0x40]
00000000003e6380	stp	d13, d12, [sp, #0x50]
00000000003e6384	stp	d11, d10, [sp, #0x60]
00000000003e6388	stp	d9, d8, [sp, #0x70]
00000000003e638c	stp	x20, x19, [sp, #0x80]
00000000003e6390	stp	x29, x30, [sp, #0x90]
00000000003e6394	add	x29, sp, #0x90
00000000003e6398	fmov	d8, d0
00000000003e639c	ldr	w8, [x0, #0x244]
00000000003e63a0	ldr	w9, [x0, #0x240]
00000000003e63a4	sub	w8, w8, w9
00000000003e63a8	scvtf	d0, w8
00000000003e63ac	ldr	x8, [x0, #0x258]
00000000003e63b0	ldr	w8, [x8, #0x120]
00000000003e63b4	scvtf	d1, w8
00000000003e63b8	fdiv	d0, d0, d1
00000000003e63bc	adrp	x8, 418 ; 0x588000
00000000003e63c0	ldr	d1, [x8, #0xc68]
00000000003e63c4	fmul	d0, d0, d1
00000000003e63c8	fcmp	d0, #0.0
00000000003e63cc	b.le	0x3e668c
00000000003e63d0	mov	x20, x1
00000000003e63d4	mov	x19, x0
00000000003e63d8	bl	__ZN7CDArrow11SetArcAngleEd
00000000003e63dc	cbz	w20, 0x3e659c
00000000003e63e0	ldr	x8, [x19, #0x258]
00000000003e63e4	ldr	w9, [x19, #0x240]
00000000003e63e8	ldp	d0, d10, [x8, #0x128]
00000000003e63ec	fmul	d1, d0, d8
00000000003e63f0	fadd	d11, d0, d1
00000000003e63f4	scvtf	d0, w9
00000000003e63f8	ldr	w9, [x8, #0x120]
00000000003e63fc	scvtf	d12, w9
00000000003e6400	fdiv	d0, d0, d12
00000000003e6404	adrp	x9, 418 ; 0x588000
00000000003e6408	ldr	d9, [x9, #0x538]
00000000003e640c	fmul	d0, d0, d9
00000000003e6410	ldp	d13, d14, [x8, #0x138]
00000000003e6414	str	d14, [sp, #0x38]
00000000003e6418	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e641c	fmul	d2, d11, d0
00000000003e6420	movi	d15, #0000000000000000
00000000003e6424	fmadd	d2, d1, d15, d2
00000000003e6428	fadd	d2, d10, d2
00000000003e642c	fmul	d0, d0, d15
00000000003e6430	fmsub	d0, d11, d1, d0
00000000003e6434	fadd	d0, d13, d0
00000000003e6438	stp	d2, d0, [sp, #0x28]
00000000003e643c	ldr	w8, [x19, #0x244]
00000000003e6440	scvtf	d0, w8
00000000003e6444	fdiv	d0, d0, d12
00000000003e6448	fmul	d0, d0, d9
00000000003e644c	str	d14, [sp, #0x20]
00000000003e6450	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e6454	fmul	d2, d11, d0
00000000003e6458	fmadd	d2, d1, d15, d2
00000000003e645c	fadd	d2, d10, d2
00000000003e6460	fmul	d0, d0, d15
00000000003e6464	fmsub	d0, d11, d1, d0
00000000003e6468	fadd	d0, d13, d0
00000000003e646c	stp	d2, d0, [sp, #0x10]
00000000003e6470	add	x1, sp, #0x28
00000000003e6474	add	x2, sp, #0x10
00000000003e6478	mov	x0, x19
00000000003e647c	bl	__ZN7CDArrow15SetStartAndTailERKN2cs15PointTemplate3DIdEES4_
00000000003e6480	ldr	d0, [x19, #0x248]
00000000003e6484	fcmp	d0, d8
00000000003e6488	b.eq	0x3e64a0
00000000003e648c	str	d8, [x19, #0x248]
00000000003e6490	ldr	x0, [x19, #0x258]
00000000003e6494	ldr	x8, [x0]
00000000003e6498	ldr	x8, [x8, #0xb0]
00000000003e649c	blr	x8
00000000003e64a0	mov	x0, x19
00000000003e64a4	bl	__ZNK15CDPlasmidRegion8OverlapsEv
00000000003e64a8	cbz	w0, 0x3e6640
00000000003e64ac	mov	x0, x19
00000000003e64b0	bl	__ZNK15CDPlasmidRegion8OverlapsEv
00000000003e64b4	movi	d8, #0000000000000000
00000000003e64b8	adrp	x8, 420 ; 0x58a000
00000000003e64bc	ldr	d0, [x8, #0xe60]
00000000003e64c0	str	d0, [sp, #0x8]
00000000003e64c4	movi	d11, #0000000000000000
00000000003e64c8	ldr	x8, [x19, #0x258]
00000000003e64cc	ldr	w9, [x19, #0x240]
00000000003e64d0	ldp	d0, d12, [x8, #0x128]
00000000003e64d4	fmul	d1, d11, d0
00000000003e64d8	scvtf	d2, w9
00000000003e64dc	ldr	w9, [x8, #0x120]
00000000003e64e0	scvtf	d13, w9
00000000003e64e4	fadd	d14, d0, d1
00000000003e64e8	fdiv	d0, d2, d13
00000000003e64ec	fmul	d0, d0, d9
00000000003e64f0	ldp	d15, d10, [x8, #0x138]
00000000003e64f4	str	d10, [sp, #0x38]
00000000003e64f8	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e64fc	fmul	d2, d14, d0
00000000003e6500	fmadd	d2, d1, d8, d2
00000000003e6504	fadd	d2, d12, d2
00000000003e6508	fmul	d0, d0, d8
00000000003e650c	fmsub	d0, d14, d1, d0
00000000003e6510	fadd	d0, d15, d0
00000000003e6514	stp	d2, d0, [sp, #0x28]
00000000003e6518	ldr	w8, [x19, #0x244]
00000000003e651c	scvtf	d0, w8
00000000003e6520	fdiv	d0, d0, d13
00000000003e6524	fmul	d0, d0, d9
00000000003e6528	str	d10, [sp, #0x20]
00000000003e652c	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e6530	fmul	d2, d14, d0
00000000003e6534	fmadd	d2, d1, d8, d2
00000000003e6538	fadd	d2, d12, d2
00000000003e653c	fmul	d0, d0, d8
00000000003e6540	fmsub	d0, d14, d1, d0
00000000003e6544	fadd	d0, d15, d0
00000000003e6548	stp	d2, d0, [sp, #0x10]
00000000003e654c	add	x1, sp, #0x28
00000000003e6550	add	x2, sp, #0x10
00000000003e6554	mov	x0, x19
00000000003e6558	bl	__ZN7CDArrow15SetStartAndTailERKN2cs15PointTemplate3DIdEES4_
00000000003e655c	ldr	d0, [x19, #0x248]
00000000003e6560	fcmp	d0, d11
00000000003e6564	b.eq	0x3e657c
00000000003e6568	str	d11, [x19, #0x248]
00000000003e656c	ldr	x0, [x19, #0x258]
00000000003e6570	ldr	x8, [x0]
00000000003e6574	ldr	x8, [x8, #0xb0]
00000000003e6578	blr	x8
00000000003e657c	ldr	d0, [sp, #0x8]
00000000003e6580	fadd	d11, d11, d0
00000000003e6584	mov	x0, x19
00000000003e6588	bl	__ZNK15CDPlasmidRegion8OverlapsEv
00000000003e658c	tbnz	w0, #0x0, 0x3e64c8
00000000003e6590	fcmp	d11, #0.0
00000000003e6594	b.eq	0x3e64c8
00000000003e6598	b	0x3e6640
00000000003e659c	ldr	x8, [x19, #0x258]
00000000003e65a0	ldr	w9, [x19, #0x240]
00000000003e65a4	ldr	d0, [x19, #0x248]
00000000003e65a8	ldp	d1, d8, [x8, #0x128]
00000000003e65ac	fmul	d0, d0, d1
00000000003e65b0	fadd	d9, d1, d0
00000000003e65b4	scvtf	d0, w9
00000000003e65b8	ldr	w9, [x8, #0x120]
00000000003e65bc	scvtf	d10, w9
00000000003e65c0	fdiv	d0, d0, d10
00000000003e65c4	adrp	x9, 418 ; 0x588000
00000000003e65c8	ldr	d11, [x9, #0x538]
00000000003e65cc	fmul	d0, d0, d11
00000000003e65d0	ldp	d12, d13, [x8, #0x138]
00000000003e65d4	str	d13, [sp, #0x38]
00000000003e65d8	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e65dc	fmul	d2, d9, d0
00000000003e65e0	movi	d14, #0000000000000000
00000000003e65e4	fmadd	d2, d1, d14, d2
00000000003e65e8	fadd	d2, d8, d2
00000000003e65ec	fmul	d0, d0, d14
00000000003e65f0	fmsub	d0, d9, d1, d0
00000000003e65f4	fadd	d0, d12, d0
00000000003e65f8	stp	d2, d0, [sp, #0x28]
00000000003e65fc	ldr	w8, [x19, #0x244]
00000000003e6600	scvtf	d0, w8
00000000003e6604	fdiv	d0, d0, d10
00000000003e6608	fmul	d0, d0, d11
00000000003e660c	str	d13, [sp, #0x20]
00000000003e6610	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e6614	fmul	d2, d9, d0
00000000003e6618	fmadd	d2, d1, d14, d2
00000000003e661c	fadd	d2, d8, d2
00000000003e6620	fmul	d0, d0, d14
00000000003e6624	fmsub	d0, d9, d1, d0
00000000003e6628	fadd	d0, d12, d0
00000000003e662c	stp	d2, d0, [sp, #0x10]
00000000003e6630	add	x1, sp, #0x28
00000000003e6634	add	x2, sp, #0x10
00000000003e6638	mov	x0, x19
00000000003e663c	bl	__ZN7CDArrow15SetStartAndTailERKN2cs15PointTemplate3DIdEES4_
00000000003e6640	ldr	x8, [x19, #0x260]
00000000003e6644	ldr	x9, [x19, #0x268]
00000000003e6648	cmp	x8, x9
00000000003e664c	b.eq	0x3e667c
00000000003e6650	ldr	x0, [x19, #0x258]
00000000003e6654	ldr	x1, [x8]
00000000003e6658	ldr	w2, [x19, #0x240]
00000000003e665c	movi	d0, #0000000000000000
00000000003e6660	bl	__ZN12CDPlasmidMap11ShiftMarkerEP15CDPlasmidMarkerid
00000000003e6664	ldr	x0, [x19, #0x258]
00000000003e6668	ldr	x8, [x19, #0x268]
00000000003e666c	ldur	x1, [x8, #-0x8]
00000000003e6670	ldr	w2, [x19, #0x244]
00000000003e6674	movi	d0, #0000000000000000
00000000003e6678	bl	__ZN12CDPlasmidMap11ShiftMarkerEP15CDPlasmidMarkerid
00000000003e667c	ldr	x8, [x19]
00000000003e6680	ldr	x8, [x8, #0x1c0]
00000000003e6684	mov	x0, x19
00000000003e6688	blr	x8
00000000003e668c	ldp	x29, x30, [sp, #0x90]
00000000003e6690	ldp	x20, x19, [sp, #0x80]
00000000003e6694	ldp	d9, d8, [sp, #0x70]
00000000003e6698	ldp	d11, d10, [sp, #0x60]
00000000003e669c	ldp	d13, d12, [sp, #0x50]
00000000003e66a0	ldp	d15, d14, [sp, #0x40]
00000000003e66a4	add	sp, sp, #0xa0
00000000003e66a8	ret
```

### `CDPlasmidRegion::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const`

- **符号原名**：`__ZNK15CDPlasmidRegion19GetAdjustmentPointsEbbRNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：187 行

```asm
00000000003e6e88	sub	sp, sp, #0x50
00000000003e6e8c	stp	x22, x21, [sp, #0x20]
00000000003e6e90	stp	x20, x19, [sp, #0x30]
00000000003e6e94	stp	x29, x30, [sp, #0x40]
00000000003e6e98	add	x29, sp, #0x40
00000000003e6e9c	mov	x19, x3
00000000003e6ea0	mov	x21, x1
00000000003e6ea4	mov	x20, x0
00000000003e6ea8	mov	w0, #0x30
00000000003e6eac	bl	__Z18IsFeatureAvailable7Feature
00000000003e6eb0	cbz	w0, 0x3e7160
00000000003e6eb4	ldr	x8, [x20]
00000000003e6eb8	ldr	x8, [x8, #0x4d8]
00000000003e6ebc	mov	x0, x20
00000000003e6ec0	blr	x8
00000000003e6ec4	tbnz	w0, #0x0, 0x3e7160
00000000003e6ec8	tbnz	w21, #0x0, 0x3e7160
00000000003e6ecc	bl	__Z14GetCurrentToolv
00000000003e6ed0	cmp	w0, #0x6
00000000003e6ed4	b.eq	0x3e6ef0
00000000003e6ed8	bl	__Z14GetCurrentToolv
00000000003e6edc	cmp	w0, #0x24
00000000003e6ee0	b.eq	0x3e6ef0
00000000003e6ee4	bl	__Z14GetCurrentToolv
00000000003e6ee8	cmp	w0, #0x1
00000000003e6eec	b.ne	0x3e7160
00000000003e6ef0	mov	x8, sp
00000000003e6ef4	mov	x0, x20
00000000003e6ef8	bl	__ZNK7CDArrow12GetTailPointEv
00000000003e6efc	ldp	x9, x8, [x19, #0x8]
00000000003e6f00	cmp	x9, x8
00000000003e6f04	b.hs	0x3e6f24
00000000003e6f08	ldr	q0, [sp]
00000000003e6f0c	str	q0, [x9]
00000000003e6f10	ldr	d0, [sp, #0x10]
00000000003e6f14	str	d0, [x9, #0x10]
00000000003e6f18	add	x9, x9, #0x18
00000000003e6f1c	str	x9, [x19, #0x8]
00000000003e6f20	b	0x3e6f34
00000000003e6f24	mov	x1, sp
00000000003e6f28	mov	x0, x19
00000000003e6f2c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003e6f30	ldp	x9, x8, [x19, #0x8]
00000000003e6f34	ldp	d0, d1, [x20, #0x1a0]
00000000003e6f38	stp	d0, d1, [sp]
00000000003e6f3c	ldr	d2, [x20, #0x1b0]
00000000003e6f40	str	d2, [sp, #0x10]
00000000003e6f44	cmp	x9, x8
00000000003e6f48	b.hs	0x3e6f60
00000000003e6f4c	stp	d0, d1, [x9]
00000000003e6f50	str	d2, [x9, #0x10]
00000000003e6f54	add	x8, x9, #0x18
00000000003e6f58	str	x8, [x19, #0x8]
00000000003e6f5c	b	0x3e6f6c
00000000003e6f60	mov	x1, sp
00000000003e6f64	mov	x0, x19
00000000003e6f68	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003e6f6c	mov	x8, sp
00000000003e6f70	mov	x0, x20
00000000003e6f74	bl	__ZNK7CDArrow11GetMidPointEv
00000000003e6f78	ldp	x8, x9, [x19, #0x8]
00000000003e6f7c	cmp	x8, x9
00000000003e6f80	b.hs	0x3e6fa0
00000000003e6f84	ldr	q0, [sp]
00000000003e6f88	str	q0, [x8]
00000000003e6f8c	ldr	d0, [sp, #0x10]
00000000003e6f90	str	d0, [x8, #0x10]
00000000003e6f94	add	x8, x8, #0x18
00000000003e6f98	str	x8, [x19, #0x8]
00000000003e6f9c	b	0x3e6fac
00000000003e6fa0	mov	x1, sp
00000000003e6fa4	mov	x0, x19
00000000003e6fa8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003e6fac	ldr	d0, [x20, #0x168]
00000000003e6fb0	fcmp	d0, #0.0
00000000003e6fb4	b.eq	0x3e7018
00000000003e6fb8	ldr	w8, [x20, #0x150]
00000000003e6fbc	cmp	w8, #0x1
00000000003e6fc0	b.eq	0x3e7018
00000000003e6fc4	and	w8, w8, #0xfffffffe
00000000003e6fc8	cmp	w8, #0x2
00000000003e6fcc	b.ne	0x3e7018
00000000003e6fd0	mov	x8, sp
00000000003e6fd4	mov	x0, x20
00000000003e6fd8	mov	w1, #0x1
00000000003e6fdc	bl	__ZNK7CDArrow11GetHeadBarbEb
00000000003e6fe0	ldp	x8, x9, [x19, #0x8]
00000000003e6fe4	cmp	x8, x9
00000000003e6fe8	b.hs	0x3e7008
00000000003e6fec	ldr	q0, [sp]
00000000003e6ff0	str	q0, [x8]
00000000003e6ff4	ldr	d0, [sp, #0x10]
00000000003e6ff8	str	d0, [x8, #0x10]
00000000003e6ffc	add	x8, x8, #0x18
00000000003e7000	str	x8, [x19, #0x8]
00000000003e7004	b	0x3e7014
00000000003e7008	mov	x1, sp
00000000003e700c	mov	x0, x19
00000000003e7010	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003e7014	ldr	d0, [x20, #0x168]
00000000003e7018	fcmp	d0, #0.0
00000000003e701c	b.eq	0x3e707c
00000000003e7020	ldr	w8, [x20, #0x150]
00000000003e7024	cmp	w8, #0x4
00000000003e7028	b.eq	0x3e7034
00000000003e702c	cmp	w8, #0x2
00000000003e7030	b.ne	0x3e707c
00000000003e7034	mov	x8, sp
00000000003e7038	mov	x0, x20
00000000003e703c	mov	w1, #0x0
00000000003e7040	bl	__ZNK7CDArrow11GetHeadBarbEb
00000000003e7044	ldp	x8, x9, [x19, #0x8]
00000000003e7048	cmp	x8, x9
00000000003e704c	b.hs	0x3e706c
00000000003e7050	ldr	q0, [sp]
00000000003e7054	str	q0, [x8]
00000000003e7058	ldr	d0, [sp, #0x10]
00000000003e705c	str	d0, [x8, #0x10]
00000000003e7060	add	x8, x8, #0x18
00000000003e7064	str	x8, [x19, #0x8]
00000000003e7068	b	0x3e7078
00000000003e706c	mov	x1, sp
00000000003e7070	mov	x0, x19
00000000003e7074	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003e7078	ldr	d0, [x20, #0x168]
00000000003e707c	fcmp	d0, #0.0
00000000003e7080	b.eq	0x3e70ec
00000000003e7084	ldr	w9, [x20, #0x150]
00000000003e7088	ldr	w8, [x20, #0x154]
00000000003e708c	cmp	w8, #0x1
00000000003e7090	ccmp	w9, #0x1, #0x0, eq
00000000003e7094	b.eq	0x3e70ec
00000000003e7098	and	w8, w8, #0xfffffffe
00000000003e709c	cmp	w8, #0x2
00000000003e70a0	b.ne	0x3e70ec
00000000003e70a4	mov	x8, sp
00000000003e70a8	mov	x0, x20
00000000003e70ac	mov	w1, #0x1
00000000003e70b0	bl	__ZNK7CDArrow11GetTailBarbEb
00000000003e70b4	ldp	x8, x9, [x19, #0x8]
00000000003e70b8	cmp	x8, x9
00000000003e70bc	b.hs	0x3e70dc
00000000003e70c0	ldr	q0, [sp]
00000000003e70c4	str	q0, [x8]
00000000003e70c8	ldr	d0, [sp, #0x10]
00000000003e70cc	str	d0, [x8, #0x10]
00000000003e70d0	add	x8, x8, #0x18
00000000003e70d4	str	x8, [x19, #0x8]
00000000003e70d8	b	0x3e70e8
00000000003e70dc	mov	x1, sp
00000000003e70e0	mov	x0, x19
00000000003e70e4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003e70e8	ldr	d0, [x20, #0x168]
00000000003e70ec	fcmp	d0, #0.0
00000000003e70f0	b.eq	0x3e7160
00000000003e70f4	ldr	w9, [x20, #0x150]
00000000003e70f8	ldr	w8, [x20, #0x154]
00000000003e70fc	cmp	w9, #0x1
00000000003e7100	b.ne	0x3e710c
00000000003e7104	cmp	w8, #0x1
00000000003e7108	b.eq	0x3e7160
00000000003e710c	cmp	w8, #0x4
00000000003e7110	b.eq	0x3e711c
00000000003e7114	cmp	w8, #0x2
00000000003e7118	b.ne	0x3e7160
00000000003e711c	mov	x8, sp
00000000003e7120	mov	x0, x20
00000000003e7124	mov	w1, #0x0
00000000003e7128	bl	__ZNK7CDArrow11GetTailBarbEb
00000000003e712c	ldp	x8, x9, [x19, #0x8]
00000000003e7130	cmp	x8, x9
00000000003e7134	b.hs	0x3e7154
00000000003e7138	ldr	q0, [sp]
00000000003e713c	str	q0, [x8]
00000000003e7140	ldr	d0, [sp, #0x10]
00000000003e7144	str	d0, [x8, #0x10]
00000000003e7148	add	x8, x8, #0x18
00000000003e714c	str	x8, [x19, #0x8]
00000000003e7150	b	0x3e7160
00000000003e7154	mov	x1, sp
00000000003e7158	mov	x0, x19
00000000003e715c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003e7160	ldp	x29, x30, [sp, #0x40]
00000000003e7164	ldp	x20, x19, [sp, #0x30]
00000000003e7168	ldp	x22, x21, [sp, #0x20]
00000000003e716c	add	sp, sp, #0x50
00000000003e7170	ret
```

### `CDPlasmidRegion::Overlaps() const`

- **符号原名**：`__ZNK15CDPlasmidRegion8OverlapsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000003e6cbc	stp	d15, d14, [sp, #-0x60]!
00000000003e6cc0	stp	d13, d12, [sp, #0x10]
00000000003e6cc4	stp	d11, d10, [sp, #0x20]
00000000003e6cc8	stp	d9, d8, [sp, #0x30]
00000000003e6ccc	stp	x20, x19, [sp, #0x40]
00000000003e6cd0	stp	x29, x30, [sp, #0x50]
00000000003e6cd4	add	x29, sp, #0x50
00000000003e6cd8	ldr	x8, [x0, #0x258]
00000000003e6cdc	ldp	x20, x9, [x8, #0xf0]
00000000003e6ce0	cmp	x20, x9
00000000003e6ce4	b.eq	0x3e6dc0
00000000003e6ce8	mov	x19, x0
00000000003e6cec	ldp	d1, d0, [x8, #0x130]
00000000003e6cf0	ldp	d3, d2, [x0, #0x1a0]
00000000003e6cf4	fsub	d0, d0, d2
00000000003e6cf8	fsub	d1, d1, d3
00000000003e6cfc	fmul	d0, d0, d0
00000000003e6d00	fmadd	d0, d1, d1, d0
00000000003e6d04	fsqrt	d8, d0
00000000003e6d08	fmov	d9, #0.50000000
00000000003e6d0c	fmov	d10, #2.00000000
00000000003e6d10	ldr	x9, [x20]
00000000003e6d14	cmp	x9, x19
00000000003e6d18	b.eq	0x3e6db0
00000000003e6d1c	ldr	w10, [x19, #0x240]
00000000003e6d20	ldr	w11, [x9, #0x244]
00000000003e6d24	cmp	w10, w11
00000000003e6d28	b.gt	0x3e6db0
00000000003e6d2c	ldr	w10, [x9, #0x240]
00000000003e6d30	ldr	w11, [x19, #0x244]
00000000003e6d34	cmp	w10, w11
00000000003e6d38	b.gt	0x3e6db0
00000000003e6d3c	ldp	d12, d13, [x9, #0x1a0]
00000000003e6d40	ldp	d14, d15, [x8, #0x130]
00000000003e6d44	ldr	d0, [x19, #0x180]
00000000003e6d48	ldr	d1, [x9, #0x180]
00000000003e6d4c	fcmp	d0, d1
00000000003e6d50	fcsel	d11, d1, d0, mi
00000000003e6d54	ldrb	w8, [x19, #0x190]
00000000003e6d58	cbz	w8, 0x3e6d68
00000000003e6d5c	mov	x0, x19
00000000003e6d60	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000003e6d64	b	0x3e6d70
00000000003e6d68	mov	x0, x19
00000000003e6d6c	bl	__ZNK8CDObject14GetPropLineWidEv
00000000003e6d70	fsub	d1, d14, d12
00000000003e6d74	fsub	d2, d15, d13
00000000003e6d78	fmul	d2, d2, d2
00000000003e6d7c	fmadd	d1, d1, d1, d2
00000000003e6d80	fsqrt	d1, d1
00000000003e6d84	fabd	d1, d8, d1
00000000003e6d88	fadd	d1, d1, d9
00000000003e6d8c	fcvtzs	x8, d1
00000000003e6d90	fmadd	d1, d11, d10, d9
00000000003e6d94	fcvtzs	x9, d1
00000000003e6d98	scvtf	d1, x9
00000000003e6d9c	fmul	d0, d0, d1
00000000003e6da0	fcvtzs	x9, d0
00000000003e6da4	cmp	x8, x9
00000000003e6da8	b.lt	0x3e6de0
00000000003e6dac	ldr	x8, [x19, #0x258]
00000000003e6db0	add	x20, x20, #0x8
00000000003e6db4	ldr	x9, [x8, #0xf8]
00000000003e6db8	cmp	x20, x9
00000000003e6dbc	b.ne	0x3e6d10
00000000003e6dc0	mov	w0, #0x0
00000000003e6dc4	ldp	x29, x30, [sp, #0x50]
00000000003e6dc8	ldp	x20, x19, [sp, #0x40]
00000000003e6dcc	ldp	d9, d8, [sp, #0x30]
00000000003e6dd0	ldp	d11, d10, [sp, #0x20]
00000000003e6dd4	ldp	d13, d12, [sp, #0x10]
00000000003e6dd8	ldp	d15, d14, [sp], #0x60
00000000003e6ddc	ret
00000000003e6de0	mov	w0, #0x1
00000000003e6de4	b	0x3e6dc4
```

### `CDPlasmidRegion::ReadCDX(CDXGraphicObject const*, FontConversionTable&)`

- **符号原名**：`__ZN15CDPlasmidRegion7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000003eb16c	stp	x22, x21, [sp, #-0x30]!
00000000003eb170	stp	x20, x19, [sp, #0x10]
00000000003eb174	stp	x29, x30, [sp, #0x20]
00000000003eb178	add	x29, sp, #0x20
00000000003eb17c	cbz	x1, 0x3eb250
00000000003eb180	mov	x19, x2
00000000003eb184	mov	x20, x0
00000000003eb188	adrp	x8, 655 ; 0x67a000
00000000003eb18c	ldr	x8, [x8, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
00000000003eb190	adrp	x2, 655 ; 0x67a000
00000000003eb194	ldr	x2, [x2, #0x818] ; literal pool symbol address: __ZTI16CDXPlasmidRegion
00000000003eb198	mov	x0, x1
00000000003eb19c	mov	x1, x8
00000000003eb1a0	mov	x3, #0x0
00000000003eb1a4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003eb1a8	cbz	x0, 0x3eb250
00000000003eb1ac	mov	x21, x0
00000000003eb1b0	ldr	w8, [x0, #0x1b0]
00000000003eb1b4	ldr	w9, [x20, #0x240]
00000000003eb1b8	cmp	w9, w8
00000000003eb1bc	b.eq	0x3eb1d4
00000000003eb1c0	str	w8, [x20, #0x240]
00000000003eb1c4	ldr	x0, [x20, #0x258]
00000000003eb1c8	ldr	x8, [x0]
00000000003eb1cc	ldr	x8, [x8, #0xb0]
00000000003eb1d0	blr	x8
00000000003eb1d4	ldr	w8, [x21, #0x1b4]
00000000003eb1d8	ldr	w9, [x20, #0x244]
00000000003eb1dc	cmp	w9, w8
00000000003eb1e0	b.eq	0x3eb1f8
00000000003eb1e4	str	w8, [x20, #0x244]
00000000003eb1e8	ldr	x0, [x20, #0x258]
00000000003eb1ec	ldr	x8, [x0]
00000000003eb1f0	ldr	x8, [x8, #0xb0]
00000000003eb1f4	blr	x8
00000000003eb1f8	ldr	w8, [x21, #0x1b8]
00000000003eb1fc	scvtf	d0, w8
00000000003eb200	fmov	d1, #20.00000000
00000000003eb204	fmul	d0, d0, d1
00000000003eb208	mov	x8, #0x3ef0000000000000
00000000003eb20c	fmov	d1, x8
00000000003eb210	fmul	d0, d0, d1
00000000003eb214	ldr	d1, [x20, #0x248]
00000000003eb218	fcmp	d1, d0
00000000003eb21c	b.eq	0x3eb234
00000000003eb220	str	d0, [x20, #0x248]
00000000003eb224	ldr	x0, [x20, #0x258]
00000000003eb228	ldr	x8, [x0]
00000000003eb22c	ldr	x8, [x8, #0xb0]
00000000003eb230	blr	x8
00000000003eb234	mov	x0, x20
00000000003eb238	mov	x1, x21
00000000003eb23c	mov	x2, x19
00000000003eb240	ldp	x29, x30, [sp, #0x20]
00000000003eb244	ldp	x20, x19, [sp, #0x10]
00000000003eb248	ldp	x22, x21, [sp], #0x30
00000000003eb24c	b	__ZN7CDArrow7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable
00000000003eb250	ldp	x29, x30, [sp, #0x20]
00000000003eb254	ldp	x20, x19, [sp, #0x10]
00000000003eb258	ldp	x22, x21, [sp], #0x30
00000000003eb25c	ret
```

### `CDPlasmidRegion::IsLassoed() const`

- **符号原名**：`__ZNK15CDPlasmidRegion9IsLassoedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000003e7174	stp	x22, x21, [sp, #-0x30]!
00000000003e7178	stp	x20, x19, [sp, #0x10]
00000000003e717c	stp	x29, x30, [sp, #0x20]
00000000003e7180	add	x29, sp, #0x20
00000000003e7184	mov	x19, x0
00000000003e7188	ldr	x0, [x0, #0x258]
00000000003e718c	cbz	x0, 0x3e7248
00000000003e7190	ldr	x8, [x0]
00000000003e7194	ldr	x8, [x8, #0xd8]
00000000003e7198	blr	x8
00000000003e719c	ldr	x21, [x0]
00000000003e71a0	ldr	x0, [x19, #0x258]
00000000003e71a4	ldr	x8, [x0]
00000000003e71a8	ldr	x8, [x8, #0xd8]
00000000003e71ac	blr	x8
00000000003e71b0	add	x8, x0, #0x8
00000000003e71b4	cmp	x21, x8
00000000003e71b8	b.eq	0x3e7248
00000000003e71bc	ldr	x0, [x19, #0x258]
00000000003e71c0	ldp	x8, x9, [x0, #0xf0]
00000000003e71c4	cmp	x8, x9
00000000003e71c8	b.eq	0x3e71ec
00000000003e71cc	ldr	w10, [x21, #0x1c]
00000000003e71d0	ldr	x11, [x8]
00000000003e71d4	ldr	w12, [x11, #0x2c]
00000000003e71d8	cmp	w12, w10
00000000003e71dc	b.eq	0x3e71f0
00000000003e71e0	add	x8, x8, #0x8
00000000003e71e4	cmp	x8, x9
00000000003e71e8	b.ne	0x3e71d0
00000000003e71ec	mov	x11, #0x0
00000000003e71f0	cmp	x11, x19
00000000003e71f4	cset	w20, eq
00000000003e71f8	b.eq	0x3e724c
00000000003e71fc	ldr	x8, [x21, #0x8]
00000000003e7200	cbz	x8, 0x3e7214
00000000003e7204	mov	x22, x8
00000000003e7208	ldr	x8, [x8]
00000000003e720c	cbnz	x8, 0x3e7204
00000000003e7210	b	0x3e7228
00000000003e7214	ldr	x22, [x21, #0x10]
00000000003e7218	ldr	x8, [x22]
00000000003e721c	cmp	x8, x21
00000000003e7220	mov	x21, x22
00000000003e7224	b.ne	0x3e7214
00000000003e7228	ldr	x8, [x0]
00000000003e722c	ldr	x8, [x8, #0xd8]
00000000003e7230	blr	x8
00000000003e7234	add	x8, x0, #0x8
00000000003e7238	mov	x21, x22
00000000003e723c	cmp	x22, x8
00000000003e7240	b.ne	0x3e71bc
00000000003e7244	b	0x3e724c
00000000003e7248	mov	w20, #0x0
00000000003e724c	mov	x0, x20
00000000003e7250	ldp	x29, x30, [sp, #0x20]
00000000003e7254	ldp	x20, x19, [sp, #0x10]
00000000003e7258	ldp	x22, x21, [sp], #0x30
00000000003e725c	ret
```

### `CDPlasmidRegion::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK15CDPlasmidRegion8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003eb260	stp	x22, x21, [sp, #-0x30]!
00000000003eb264	stp	x20, x19, [sp, #0x10]
00000000003eb268	stp	x29, x30, [sp, #0x20]
00000000003eb26c	add	x29, sp, #0x20
00000000003eb270	mov	x20, x2
00000000003eb274	mov	x22, x1
00000000003eb278	mov	x21, x0
00000000003eb27c	mov	w0, #0x1c0
00000000003eb280	bl	0x5759bc ; symbol stub for: __Znwm
00000000003eb284	mov	x19, x0
00000000003eb288	ldr	w1, [x21, #0x2c]
00000000003eb28c	bl	0x573b38 ; symbol stub for: __ZN16CDXPlasmidRegionC1Ei
00000000003eb290	ldr	x8, [x21]
00000000003eb294	ldr	x8, [x8, #0x340]
00000000003eb298	mov	x0, x21
00000000003eb29c	mov	x1, x22
00000000003eb2a0	mov	x2, x20
00000000003eb2a4	mov	x3, x19
00000000003eb2a8	blr	x8
00000000003eb2ac	mov	x0, x22
00000000003eb2b0	mov	x1, x20
00000000003eb2b4	mov	x2, x21
00000000003eb2b8	mov	x3, x19
00000000003eb2bc	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
00000000003eb2c0	mov	x0, x19
00000000003eb2c4	ldp	x29, x30, [sp, #0x20]
00000000003eb2c8	ldp	x20, x19, [sp, #0x10]
00000000003eb2cc	ldp	x22, x21, [sp], #0x30
00000000003eb2d0	ret
00000000003eb2d4	mov	x20, x0
00000000003eb2d8	mov	x0, x19
00000000003eb2dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eb2e0	b	0x3eb2f8
00000000003eb2e4	mov	x20, x0
00000000003eb2e8	ldr	x8, [x19]
00000000003eb2ec	ldr	x8, [x8, #0x48]
00000000003eb2f0	mov	x0, x19
00000000003eb2f4	blr	x8
00000000003eb2f8	mov	x0, x20
00000000003eb2fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidRegion::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const`

- **符号原名**：`__ZNK15CDPlasmidRegion8WriteCDXERK11CdSelectionRiP16CDXGraphicObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000003eb300	stp	x22, x21, [sp, #-0x30]!
00000000003eb304	stp	x20, x19, [sp, #0x10]
00000000003eb308	stp	x29, x30, [sp, #0x20]
00000000003eb30c	add	x29, sp, #0x20
00000000003eb310	cbz	x3, 0x3eb38c
00000000003eb314	mov	x19, x3
00000000003eb318	mov	x20, x2
00000000003eb31c	mov	x21, x1
00000000003eb320	mov	x22, x0
00000000003eb324	adrp	x1, 655 ; 0x67a000
00000000003eb328	ldr	x1, [x1, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
00000000003eb32c	adrp	x2, 655 ; 0x67a000
00000000003eb330	ldr	x2, [x2, #0x818] ; literal pool symbol address: __ZTI16CDXPlasmidRegion
00000000003eb334	mov	x0, x3
00000000003eb338	mov	x3, #0x0
00000000003eb33c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003eb340	cbz	x0, 0x3eb38c
00000000003eb344	ldr	d0, [x22, #0x240]
00000000003eb348	ldr	d1, [x22, #0x248]
00000000003eb34c	mov	x8, #0x40f0000000000000
00000000003eb350	fmov	d2, x8
00000000003eb354	fmul	d1, d1, d2
00000000003eb358	fmov	d2, #20.00000000
00000000003eb35c	fdiv	d1, d1, d2
00000000003eb360	fcvtzs	w8, d1
00000000003eb364	str	d0, [x0, #0x1b0]
00000000003eb368	str	w8, [x0, #0x1b8]
00000000003eb36c	mov	x0, x22
00000000003eb370	mov	x1, x21
00000000003eb374	mov	x2, x20
00000000003eb378	mov	x3, x19
00000000003eb37c	ldp	x29, x30, [sp, #0x20]
00000000003eb380	ldp	x20, x19, [sp, #0x10]
00000000003eb384	ldp	x22, x21, [sp], #0x30
00000000003eb388	b	__ZNK7CDArrow8WriteCDXERK11CdSelectionRiP16CDXGraphicObject
00000000003eb38c	ldp	x29, x30, [sp, #0x20]
00000000003eb390	ldp	x20, x19, [sp, #0x10]
00000000003eb394	ldp	x22, x21, [sp], #0x30
00000000003eb398	ret
```

### `CDPlasmidRegion::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK15CDPlasmidRegion11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000003e6afc	stp	x22, x21, [sp, #-0x30]!
00000000003e6b00	stp	x20, x19, [sp, #0x10]
00000000003e6b04	stp	x29, x30, [sp, #0x20]
00000000003e6b08	add	x29, sp, #0x20
00000000003e6b0c	mov	x19, x4
00000000003e6b10	mov	x21, x1
00000000003e6b14	mov	x20, x0
00000000003e6b18	bl	__ZNK7CDArrow11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb
00000000003e6b1c	tbz	w0, #0x0, 0x3e6b28
00000000003e6b20	mov	w0, #0x1
00000000003e6b24	b	0x3e6b50
00000000003e6b28	cmp	w21, #0x24
00000000003e6b2c	b.ne	0x3e6b4c
00000000003e6b30	ldr	x8, [x20]
00000000003e6b34	ldr	x8, [x8, #0x4d8]
00000000003e6b38	mov	x0, x20
00000000003e6b3c	blr	x8
00000000003e6b40	orr	w8, w0, w19
00000000003e6b44	eor	w0, w8, #0x1
00000000003e6b48	b	0x3e6b50
00000000003e6b4c	mov	w0, #0x0
00000000003e6b50	ldp	x29, x30, [sp, #0x20]
00000000003e6b54	ldp	x20, x19, [sp, #0x10]
00000000003e6b58	ldp	x22, x21, [sp], #0x30
00000000003e6b5c	ret
```

### `CDPlasmidRegion::CreateUndoDeleteObject()`

- **符号原名**：`__ZN15CDPlasmidRegion22CreateUndoDeleteObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003e728c	stp	x20, x19, [sp, #-0x20]!
00000000003e7290	stp	x29, x30, [sp, #0x10]
00000000003e7294	add	x29, sp, #0x10
00000000003e7298	mov	x19, x0
00000000003e729c	mov	w0, #0x20
00000000003e72a0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e72a4	mov	x20, x0
00000000003e72a8	ldr	x8, [x19, #0x70]
00000000003e72ac	ldr	x1, [x8, #0x8]
00000000003e72b0	mov	w2, #0xcf
00000000003e72b4	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003e72b8	adrp	x8, 702 ; 0x6a5000
00000000003e72bc	add	x8, x8, #0xea0
00000000003e72c0	str	x8, [x20]
00000000003e72c4	str	x19, [x20, #0x18]
00000000003e72c8	mov	x0, x20
00000000003e72cc	ldp	x29, x30, [sp, #0x10]
00000000003e72d0	ldp	x20, x19, [sp], #0x20
00000000003e72d4	ret
00000000003e72d8	mov	x19, x0
00000000003e72dc	mov	x0, x20
00000000003e72e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e72e4	mov	x0, x19
00000000003e72e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidRegion::CDPlasmidRegion(Page const*, int, CDPlasmidMap*)`

- **符号原名**：`__ZN15CDPlasmidRegionC2EPK4PageiP12CDPlasmidMap`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003e6a5c	stp	x20, x19, [sp, #-0x20]!
00000000003e6a60	stp	x29, x30, [sp, #0x10]
00000000003e6a64	add	x29, sp, #0x10
00000000003e6a68	mov	x19, x3
00000000003e6a6c	mov	x20, x2
00000000003e6a70	bl	__ZN7CDArrowC2EPK4Page
00000000003e6a74	adrp	x8, 703 ; 0x6a5000
00000000003e6a78	add	x8, x8, #0x9b0
00000000003e6a7c	str	x8, [x0]
00000000003e6a80	str	xzr, [x0, #0x240]
00000000003e6a84	str	xzr, [x0, #0x250]
00000000003e6a88	str	xzr, [x0, #0x248]
00000000003e6a8c	str	x19, [x0, #0x258]
00000000003e6a90	str	xzr, [x0, #0x260]
00000000003e6a94	str	xzr, [x0, #0x270]
00000000003e6a98	str	xzr, [x0, #0x268]
00000000003e6a9c	str	w20, [x0, #0x2c]
00000000003e6aa0	ldp	x29, x30, [sp, #0x10]
00000000003e6aa4	ldp	x20, x19, [sp], #0x20
00000000003e6aa8	ret
```

### `CDPlasmidRegion::CDPlasmidRegion(Page const*, int, CDPlasmidMap*)`

- **符号原名**：`__ZN15CDPlasmidRegionC1EPK4PageiP12CDPlasmidMap`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003e6aac	stp	x20, x19, [sp, #-0x20]!
00000000003e6ab0	stp	x29, x30, [sp, #0x10]
00000000003e6ab4	add	x29, sp, #0x10
00000000003e6ab8	mov	x19, x3
00000000003e6abc	mov	x20, x2
00000000003e6ac0	bl	__ZN7CDArrowC2EPK4Page
00000000003e6ac4	adrp	x8, 703 ; 0x6a5000
00000000003e6ac8	add	x8, x8, #0x9b0
00000000003e6acc	str	x8, [x0]
00000000003e6ad0	str	xzr, [x0, #0x240]
00000000003e6ad4	str	xzr, [x0, #0x250]
00000000003e6ad8	str	xzr, [x0, #0x248]
00000000003e6adc	str	x19, [x0, #0x258]
00000000003e6ae0	str	xzr, [x0, #0x260]
00000000003e6ae4	str	xzr, [x0, #0x270]
00000000003e6ae8	str	xzr, [x0, #0x268]
00000000003e6aec	str	w20, [x0, #0x2c]
00000000003e6af0	ldp	x29, x30, [sp, #0x10]
00000000003e6af4	ldp	x20, x19, [sp], #0x20
00000000003e6af8	ret
```

### `CDPlasmidRegion::SetMarkers(std::__1::vector<CDPlasmidMarker*, std::__1::allocator<CDPlasmidMarker*>> const&)`

- **符号原名**：`__ZN15CDPlasmidRegion10SetMarkersERKNSt3__16vectorIP15CDPlasmidMarkerNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003ec338	stp	x20, x19, [sp, #-0x20]!
00000000003ec33c	stp	x29, x30, [sp, #0x10]
00000000003ec340	add	x29, sp, #0x10
00000000003ec344	mov	x19, x0
00000000003ec348	add	x0, x0, #0x260
00000000003ec34c	cmp	x0, x1
00000000003ec350	b.eq	0x3ec368
00000000003ec354	ldp	x8, x2, [x1]
00000000003ec358	sub	x9, x2, x8
00000000003ec35c	asr	x3, x9, #3
00000000003ec360	mov	x1, x8
00000000003ec364	bl	__ZNSt3__16vectorIP15CDPlasmidMarkerNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000003ec368	ldr	x8, [x19]
00000000003ec36c	ldr	x1, [x8, #0xb0]
00000000003ec370	mov	x0, x19
00000000003ec374	ldp	x29, x30, [sp, #0x10]
00000000003ec378	ldp	x20, x19, [sp], #0x20
00000000003ec37c	br	x1
```

### `CDPlasmidRegion::~CDPlasmidRegion()`

- **符号原名**：`__ZN15CDPlasmidRegionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003eb77c	stp	x20, x19, [sp, #-0x20]!
00000000003eb780	stp	x29, x30, [sp, #0x10]
00000000003eb784	add	x29, sp, #0x10
00000000003eb788	mov	x19, x0
00000000003eb78c	adrp	x8, 698 ; 0x6a5000
00000000003eb790	add	x8, x8, #0x9b0
00000000003eb794	str	x8, [x0]
00000000003eb798	ldr	x0, [x0, #0x260]
00000000003eb79c	cbz	x0, 0x3eb7a8
00000000003eb7a0	str	x0, [x19, #0x268]
00000000003eb7a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eb7a8	mov	x0, x19
00000000003eb7ac	bl	__ZN7CDArrowD2Ev
00000000003eb7b0	ldp	x29, x30, [sp, #0x10]
00000000003eb7b4	ldp	x20, x19, [sp], #0x20
00000000003eb7b8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CDPlasmidRegion::~CDPlasmidRegion()`

- **符号原名**：`__ZN15CDPlasmidRegionD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000003eb740	stp	x20, x19, [sp, #-0x20]!
00000000003eb744	stp	x29, x30, [sp, #0x10]
00000000003eb748	add	x29, sp, #0x10
00000000003eb74c	mov	x19, x0
00000000003eb750	adrp	x8, 698 ; 0x6a5000
00000000003eb754	add	x8, x8, #0x9b0
00000000003eb758	str	x8, [x0]
00000000003eb75c	ldr	x0, [x0, #0x260]
00000000003eb760	cbz	x0, 0x3eb76c
00000000003eb764	str	x0, [x19, #0x268]
00000000003eb768	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eb76c	mov	x0, x19
00000000003eb770	ldp	x29, x30, [sp, #0x10]
00000000003eb774	ldp	x20, x19, [sp], #0x20
00000000003eb778	b	__ZN7CDArrowD2Ev
```

### `CDPlasmidRegion::SetOffset(double const&)`

- **符号原名**：`__ZN15CDPlasmidRegion9SetOffsetERKd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000003e6350	ldr	d1, [x0, #0x248]
00000000003e6354	ldr	d0, [x1]
00000000003e6358	fcmp	d1, d0
00000000003e635c	b.eq	0x3e6374
00000000003e6360	str	d0, [x0, #0x248]
00000000003e6364	ldr	x0, [x0, #0x258]
00000000003e6368	ldr	x8, [x0]
00000000003e636c	ldr	x1, [x8, #0xb0]
00000000003e6370	br	x1
00000000003e6374	ret
```

### `CDPlasmidRegion::SetRegionStart(int)`

- **符号原名**：`__ZN15CDPlasmidRegion14SetRegionStartEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e6308	ldr	w8, [x0, #0x240]
00000000003e630c	cmp	w8, w1
00000000003e6310	b.ne	0x3e6318
00000000003e6314	ret
00000000003e6318	str	w1, [x0, #0x240]
00000000003e631c	ldr	x0, [x0, #0x258]
00000000003e6320	ldr	x8, [x0]
00000000003e6324	ldr	x1, [x8, #0xb0]
00000000003e6328	br	x1
```

### `CDPlasmidRegion::SetRegionEnd(int)`

- **符号原名**：`__ZN15CDPlasmidRegion12SetRegionEndEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e632c	ldr	w8, [x0, #0x244]
00000000003e6330	cmp	w8, w1
00000000003e6334	b.ne	0x3e633c
00000000003e6338	ret
00000000003e633c	str	w1, [x0, #0x244]
00000000003e6340	ldr	x0, [x0, #0x258]
00000000003e6344	ldr	x8, [x0]
00000000003e6348	ldr	x1, [x8, #0xb0]
00000000003e634c	br	x1
```


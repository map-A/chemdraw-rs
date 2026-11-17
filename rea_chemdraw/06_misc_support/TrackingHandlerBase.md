# 类反汇编规范：`TrackingHandlerBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：29

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TrackingHandlerBase::SetBlankingRect(cs::RectTemplate<double> const&)` | 19 | Medium |
| `TrackingHandlerBase::PrepareTracking()` | 1 | Trivial/Inline |
| `TrackingHandlerBase::OnMouseMove()` | 1 | Trivial/Inline |
| `TrackingHandlerBase::KeyModifiersChanged(bool, bool, bool, bool)` | 2 | Trivial/Inline |
| `TrackingHandlerBase::ConstrainedPoint()` | 5 | Medium |
| `TrackingHandlerBase::PrepareMouseMove()` | 1 | Trivial/Inline |
| `TrackingHandlerBase::OnScrolling()` | 1 | Trivial/Inline |
| `TrackingHandlerBase::TrackingHandlerBase(Page*, cs::PointTemplate3D<double> const&, bool, bool)` | 231 | Complex |
| `TrackingHandlerBase::SetInvalid()` | 4 | Trivial/Inline |
| `TrackingHandlerBase::SetTemporaryTool(ToolID, short)` | 19 | Medium |
| `TrackingHandlerBase::SetObjectsToRedraw(CDObjectSet<CDObject> const&)` | 102 | Complex |
| `TrackingHandlerBase::SetTagsWithoutOwnerTagsVisibility(bool)` | 21 | Medium |
| `TrackingHandlerBase::GetObjectsToRedraw() const` | 2 | Trivial/Inline |
| `TrackingHandlerBase::~TrackingHandlerBase()` | 41 | Complex |
| `TrackingHandlerBase::~TrackingHandlerBase()` | 1 | Trivial/Inline |
| `TrackingHandlerBase::~TrackingHandlerBase()` | 1 | Trivial/Inline |
| `TrackingHandlerBase::BeginMouseLoop()` | 7 | Medium |
| `TrackingHandlerBase::EndMouseLoop()` | 7 | Medium |
| `TrackingHandlerBase::SetNewPoint(cs::PointTemplate3D<int> const&)` | 34 | Complex |
| `TrackingHandlerBase::SetNewPoint(cs::PointTemplate3D<double> const&)` | 18 | Medium |
| `TrackingHandlerBase::GetScale() const` | 3 | Trivial/Inline |
| `TrackingHandlerBase::GetDocument() const` | 3 | Trivial/Inline |
| `TrackingHandlerBase::SetError(short)` | 5 | Medium |
| `TrackingHandlerBase::GetNonMovingObjects()` | 7 | Medium |
| `TrackingHandlerBase::DrawTextLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&, JustificationCode)` | 136 | Complex |
| `TrackingHandlerBase::SetNonMovingObjects(CDObjectSet<CDObject> const&)` | 28 | Medium |
| `TrackingHandlerBase::SetCursorVisibility(bool)` | 17 | Medium |
| `TrackingHandlerBase::IsTracking()` | 5 | Medium |
| `TrackingHandlerBase::FinishTracking()` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TrackingHandlerBase::TrackingHandlerBase(Page*, cs::PointTemplate3D<double> const&, bool, bool)`

- **符号原名**：`__ZN19TrackingHandlerBaseC2EP4PageRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：231 行

```asm
000000000026dd54	sub	sp, sp, #0xb0
000000000026dd58	stp	x24, x23, [sp, #0x70]
000000000026dd5c	stp	x22, x21, [sp, #0x80]
000000000026dd60	stp	x20, x19, [sp, #0x90]
000000000026dd64	stp	x29, x30, [sp, #0xa0]
000000000026dd68	add	x29, sp, #0xa0
000000000026dd6c	mov	x19, x0
000000000026dd70	adrp	x8, 1065 ; 0x696000
000000000026dd74	add	x8, x8, #0xd90
000000000026dd78	stp	x8, x1, [x0]
000000000026dd7c	mov	x23, x0
000000000026dd80	str	xzr, [x23, #0x10]!
000000000026dd84	mov	x8, x0
000000000026dd88	str	xzr, [x8, #0x28]!
000000000026dd8c	mov	x20, x0
000000000026dd90	str	x8, [x20, #0x20]!
000000000026dd94	stp	xzr, xzr, [x0, #0x30]
000000000026dd98	str	xzr, [x0, #0x18]
000000000026dd9c	ldr	q0, [x2]
000000000026dda0	str	q0, [x0, #0x40]
000000000026dda4	ldr	d0, [x2, #0x10]
000000000026dda8	str	d0, [x0, #0x50]
000000000026ddac	ldr	q0, [x2]
000000000026ddb0	stur	q0, [x0, #0x58]
000000000026ddb4	ldr	d0, [x2, #0x10]
000000000026ddb8	str	d0, [x0, #0x68]
000000000026ddbc	ldr	q0, [x2]
000000000026ddc0	str	q0, [x0, #0x70]
000000000026ddc4	ldr	d0, [x2, #0x10]
000000000026ddc8	str	d0, [x0, #0x80]
000000000026ddcc	movi.2d	v0, #0000000000000000
000000000026ddd0	mov	x24, x0
000000000026ddd4	str	q0, [x24, #0x88]!
000000000026ddd8	stur	q0, [x0, #0x98]
000000000026dddc	stur	q0, [x0, #0xa8]
000000000026dde0	stur	q0, [x0, #0xb8]
000000000026dde4	stur	q0, [x0, #0xc8]
000000000026dde8	stur	q0, [x0, #0xd8]
000000000026ddec	strh	wzr, [x0, #0xe8]
000000000026ddf0	strb	w4, [x0, #0xea]
000000000026ddf4	adrp	x8, 1183 ; 0x70c000
000000000026ddf8	add	x8, x8, #0x76a
000000000026ddfc	ldrb	w8, [x8]
000000000026de00	strb	w8, [x0, #0xeb]
000000000026de04	adrp	x8, 1183 ; 0x70c000
000000000026de08	add	x8, x8, #0x76b
000000000026de0c	ldrb	w8, [x8]
000000000026de10	strb	w8, [x0, #0xec]
000000000026de14	strb	wzr, [x0, #0xed]
000000000026de18	strb	w3, [x0, #0xee]
000000000026de1c	strh	wzr, [x0, #0xf0]
000000000026de20	str	wzr, [x0, #0xf4]
000000000026de24	strh	wzr, [x0, #0xf8]
000000000026de28	strb	wzr, [x0, #0xfa]
000000000026de2c	str	wzr, [x0, #0xfc]
000000000026de30	strh	wzr, [x0, #0x100]
000000000026de34	adrp	x8, 1123 ; 0x6d0000
000000000026de38	ldr	w9, [x8, #0xc60]
000000000026de3c	add	w9, w9, #0x1
000000000026de40	str	w9, [x8, #0xc60]
000000000026de44	tbnz	w4, #0x0, 0x26de5c
000000000026de48	adrp	x8, 1183 ; 0x70c000
000000000026de4c	add	x8, x8, #0x830
000000000026de50	ldr	w9, [x8]
000000000026de54	add	w9, w9, #0x1
000000000026de58	str	w9, [x8]
000000000026de5c	cbz	x1, 0x26e014
000000000026de60	ldp	x21, x8, [x1, #0x8]
000000000026de64	cbz	x8, 0x26de7c
000000000026de68	add	x8, sp, #0x50
000000000026de6c	mov	x0, x1
000000000026de70	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
000000000026de74	ldp	q0, q1, [sp, #0x50]
000000000026de78	b	0x26de80
000000000026de7c	ldp	q0, q1, [x21, #0x240]
000000000026de80	stp	q0, q1, [x24]
000000000026de84	ldr	x8, [x21]
000000000026de88	ldr	x9, [x8, #0x108]
000000000026de8c	add	x8, sp, #0x50
000000000026de90	mov	x0, x21
000000000026de94	blr	x9
000000000026de98	ldr	x8, [x21]
000000000026de9c	ldr	x8, [x8, #0x138]
000000000026dea0	mov	x0, x21
000000000026dea4	blr	x8
000000000026dea8	tbnz	w0, #0x0, 0x26dedc
000000000026deac	mov	w0, #0x1
000000000026deb0	bl	__Z17SuppressStatusBarb
000000000026deb4	mov	x0, x21
000000000026deb8	bl	__ZN12DocumentBase11GetMainPageEv
000000000026debc	mov	x22, x0
000000000026dec0	mov	x0, x21
000000000026dec4	bl	__ZN12DocumentBase11GetMainPageEv
000000000026dec8	add	x1, x0, #0x518
000000000026decc	mov	x0, x22
000000000026ded0	bl	__ZN4Page13DrawOffscreenERK11CdSelection
000000000026ded4	mov	w0, #0x0
000000000026ded8	bl	__Z17SuppressStatusBarb
000000000026dedc	ldr	x8, [x21]
000000000026dee0	ldr	x8, [x8, #0x138]
000000000026dee4	mov	x0, x21
000000000026dee8	blr	x8
000000000026deec	tbz	w0, #0x0, 0x26df18
000000000026def0	ldr	x8, [x21]
000000000026def4	ldr	x8, [x8, #0x170]
000000000026def8	mov	x0, x21
000000000026defc	blr	x8
000000000026df00	tbz	w0, #0x0, 0x26df78
000000000026df04	ldp	q0, q1, [x21, #0x240]
000000000026df08	stp	q0, q1, [x24]
000000000026df0c	mov	w8, #0x1
000000000026df10	strb	w8, [x19, #0xe8]
000000000026df14	b	0x26e014
000000000026df18	adrp	x1, 935 ; 0x614000
000000000026df1c	add	x1, x1, #0xcff ; literal pool for: ""
000000000026df20	add	x0, sp, #0x50
000000000026df24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026df28	adrp	x1, 935 ; 0x614000
000000000026df2c	add	x1, x1, #0xcff ; literal pool for: ""
000000000026df30	add	x0, sp, #0x38
000000000026df34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026df38	adrp	x1, 935 ; 0x614000
000000000026df3c	add	x1, x1, #0xcff ; literal pool for: ""
000000000026df40	add	x0, sp, #0x20
000000000026df44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026df48	adrp	x1, 935 ; 0x614000
000000000026df4c	add	x1, x1, #0xcff ; literal pool for: ""
000000000026df50	add	x0, sp, #0x8
000000000026df54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026df58	add	x2, sp, #0x50
000000000026df5c	add	x3, sp, #0x38
000000000026df60	add	x4, sp, #0x20
000000000026df64	add	x5, sp, #0x8
000000000026df68	mov	w0, #0x0
000000000026df6c	mov	w1, #0x3b1
000000000026df70	bl	__Z11StringAlertssRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
000000000026df74	b	0x26dfd4
000000000026df78	adrp	x1, 935 ; 0x614000
000000000026df7c	add	x1, x1, #0xcff ; literal pool for: ""
000000000026df80	add	x0, sp, #0x50
000000000026df84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026df88	adrp	x1, 935 ; 0x614000
000000000026df8c	add	x1, x1, #0xcff ; literal pool for: ""
000000000026df90	add	x0, sp, #0x38
000000000026df94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026df98	adrp	x1, 935 ; 0x614000
000000000026df9c	add	x1, x1, #0xcff ; literal pool for: ""
000000000026dfa0	add	x0, sp, #0x20
000000000026dfa4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026dfa8	adrp	x1, 935 ; 0x614000
000000000026dfac	add	x1, x1, #0xcff ; literal pool for: ""
000000000026dfb0	add	x0, sp, #0x8
000000000026dfb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026dfb8	add	x2, sp, #0x50
000000000026dfbc	add	x3, sp, #0x38
000000000026dfc0	add	x4, sp, #0x20
000000000026dfc4	add	x5, sp, #0x8
000000000026dfc8	mov	w0, #0x0
000000000026dfcc	mov	w1, #0x3b1
000000000026dfd0	bl	__Z11StringAlertssRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
000000000026dfd4	ldrsb	w8, [sp, #0x1f]
000000000026dfd8	tbz	w8, #0x1f, 0x26dfe4
000000000026dfdc	ldr	x0, [sp, #0x8]
000000000026dfe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026dfe4	ldrsb	w8, [sp, #0x37]
000000000026dfe8	tbz	w8, #0x1f, 0x26dff4
000000000026dfec	ldr	x0, [sp, #0x20]
000000000026dff0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026dff4	ldrsb	w8, [sp, #0x4f]
000000000026dff8	tbz	w8, #0x1f, 0x26e004
000000000026dffc	ldr	x0, [sp, #0x38]
000000000026e000	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e004	ldrsb	w8, [sp, #0x67]
000000000026e008	tbz	w8, #0x1f, 0x26e014
000000000026e00c	ldr	x0, [sp, #0x50]
000000000026e010	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e014	mov	x0, x19
000000000026e018	ldp	x29, x30, [sp, #0xa0]
000000000026e01c	ldp	x20, x19, [sp, #0x90]
000000000026e020	ldp	x22, x21, [sp, #0x80]
000000000026e024	ldp	x24, x23, [sp, #0x70]
000000000026e028	add	sp, sp, #0xb0
000000000026e02c	ret
000000000026e030	b	0x26e044
000000000026e034	b	0x26e05c
000000000026e038	b	0x26e074
000000000026e03c	b	0x26e08c
000000000026e040	b	0x26e0b0
000000000026e044	mov	x21, x0
000000000026e048	ldrsb	w8, [sp, #0x1f]
000000000026e04c	tbz	w8, #0x1f, 0x26e060
000000000026e050	ldr	x0, [sp, #0x8]
000000000026e054	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e058	b	0x26e060
000000000026e05c	mov	x21, x0
000000000026e060	ldrsb	w8, [sp, #0x37]
000000000026e064	tbz	w8, #0x1f, 0x26e078
000000000026e068	ldr	x0, [sp, #0x20]
000000000026e06c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e070	b	0x26e078
000000000026e074	mov	x21, x0
000000000026e078	ldrsb	w8, [sp, #0x4f]
000000000026e07c	tbz	w8, #0x1f, 0x26e090
000000000026e080	ldr	x0, [sp, #0x38]
000000000026e084	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e088	b	0x26e090
000000000026e08c	mov	x21, x0
000000000026e090	ldrsb	w8, [sp, #0x67]
000000000026e094	tbz	w8, #0x1f, 0x26e0b4
000000000026e098	ldr	x0, [sp, #0x50]
000000000026e09c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e0a0	b	0x26e0b4
000000000026e0a4	b	0x26e0b0
000000000026e0a8	b	0x26e0b0
000000000026e0ac	b	0x26e0b0
000000000026e0b0	mov	x21, x0
000000000026e0b4	ldr	x1, [x19, #0x28]
000000000026e0b8	mov	x0, x20
000000000026e0bc	bl	__ZNSt3__16__treeIP11CDObjectTag16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000026e0c0	ldr	x0, [x19, #0x18]
000000000026e0c4	str	xzr, [x19, #0x18]
000000000026e0c8	cbz	x0, 0x26e0d8
000000000026e0cc	ldr	x8, [x0]
000000000026e0d0	ldr	x8, [x8, #0x8]
000000000026e0d4	blr	x8
000000000026e0d8	ldr	x0, [x23]
000000000026e0dc	str	xzr, [x23]
000000000026e0e0	cbz	x0, 0x26e0e8
000000000026e0e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e0e8	mov	x0, x21
000000000026e0ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TrackingHandlerBase::DrawTextLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&, JustificationCode)`

- **符号原名**：`__ZN19TrackingHandlerBase13DrawTextLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN2cs15PointTemplate3DIdEE17JustificationCode`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：136 行

```asm
000000000026e53c	sub	sp, sp, #0xd0
000000000026e540	stp	d9, d8, [sp, #0x60]
000000000026e544	stp	x28, x27, [sp, #0x70]
000000000026e548	stp	x26, x25, [sp, #0x80]
000000000026e54c	stp	x24, x23, [sp, #0x90]
000000000026e550	stp	x22, x21, [sp, #0xa0]
000000000026e554	stp	x20, x19, [sp, #0xb0]
000000000026e558	stp	x29, x30, [sp, #0xc0]
000000000026e55c	add	x29, sp, #0xc0
000000000026e560	mov	x23, x3
000000000026e564	mov	x24, x2
000000000026e568	mov	x22, x1
000000000026e56c	mov	x19, x0
000000000026e570	mov	x20, x8
000000000026e574	ldr	x8, [x0]
000000000026e578	ldr	x8, [x8, #0x60]
000000000026e57c	blr	x8
000000000026e580	mov	x21, x0
000000000026e584	ldr	x8, [x0]
000000000026e588	ldr	x8, [x8, #0x330]
000000000026e58c	blr	x8
000000000026e590	add	x8, sp, #0x40
000000000026e594	mov	x0, x21
000000000026e598	bl	__ZNK10CwPortBase17GetDefaultFGColorEv
000000000026e59c	ldr	x8, [x21]
000000000026e5a0	ldr	x8, [x8, #0x30]
000000000026e5a4	add	x1, sp, #0x40
000000000026e5a8	mov	x0, x21
000000000026e5ac	blr	x8
000000000026e5b0	ldr	x8, [x21]
000000000026e5b4	ldr	x8, [x8, #0x318]
000000000026e5b8	mov	x0, x21
000000000026e5bc	blr	x8
000000000026e5c0	fmov	d8, d0
000000000026e5c4	ldr	x8, [x21]
000000000026e5c8	ldr	x8, [x8, #0x328]
000000000026e5cc	mov	x0, x21
000000000026e5d0	mov	x1, x22
000000000026e5d4	blr	x8
000000000026e5d8	fcvtzs	w27, d0
000000000026e5dc	ldr	x8, [x19]
000000000026e5e0	ldr	x8, [x8, #0x88]
000000000026e5e4	mov	x0, x19
000000000026e5e8	blr	x8
000000000026e5ec	ldr	x8, [x0]
000000000026e5f0	ldr	x9, [x8, #0x70]
000000000026e5f4	add	x8, sp, #0x30
000000000026e5f8	blr	x9
000000000026e5fc	ldr	x8, [x19, #0x8]
000000000026e600	ldr	x26, [x8, #0x2b0]
000000000026e604	ldr	d0, [x24]
000000000026e608	mov	x0, x26
000000000026e60c	bl	__ZNK8DocScale17InternToCurXCoordEd
000000000026e610	mov	x25, x0
000000000026e614	ldr	d0, [x24, #0x8]
000000000026e618	mov	x0, x26
000000000026e61c	bl	__ZNK8DocScale17InternToCurYCoordEd
000000000026e620	stp	w25, w0, [sp, #0x20]
000000000026e624	str	wzr, [sp, #0x28]
000000000026e628	cmp	w23, #0x1
000000000026e62c	b.eq	0x26e640
000000000026e630	cmn	w23, #0x1
000000000026e634	b.ne	0x26e650
000000000026e638	sub	w25, w25, w27
000000000026e63c	b	0x26e64c
000000000026e640	cmp	w27, #0x0
000000000026e644	cinc	w8, w27, lt
000000000026e648	sub	w25, w25, w8, asr #1
000000000026e64c	str	w25, [sp, #0x20]
000000000026e650	scvtf	d1, w0
000000000026e654	ldr	w8, [sp, #0x30]
000000000026e658	scvtf	d0, w8
000000000026e65c	fadd	d0, d8, d0
000000000026e660	fcmp	d0, d1
000000000026e664	b.le	0x26e670
000000000026e668	fcvtzs	w8, d0
000000000026e66c	str	w8, [sp, #0x24]
000000000026e670	ldr	w8, [sp, #0x3c]
000000000026e674	sub	w8, w8, w27
000000000026e678	cmp	w25, w8
000000000026e67c	b.le	0x26e684
000000000026e680	str	w8, [sp, #0x20]
000000000026e684	add	x8, sp, #0x40
000000000026e688	mov	x0, x22
000000000026e68c	mov	w1, #0x1
000000000026e690	mov	w2, #0x0
000000000026e694	mov	w3, #0x0
000000000026e698	bl	__Z16InternationalizeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbbb
000000000026e69c	ldr	x8, [x21]
000000000026e6a0	ldr	x8, [x8, #0x1a0]
000000000026e6a4	add	x1, sp, #0x40
000000000026e6a8	add	x2, sp, #0x20
000000000026e6ac	movi	d0, #0000000000000000
000000000026e6b0	mov	x0, x21
000000000026e6b4	blr	x8
000000000026e6b8	ldrsb	w8, [sp, #0x57]
000000000026e6bc	tbz	w8, #0x1f, 0x26e6c8
000000000026e6c0	ldr	x0, [sp, #0x40]
000000000026e6c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e6c8	fmov	d0, #1.00000000
000000000026e6cc	fadd	d0, d8, d0
000000000026e6d0	ldp	w9, w8, [sp, #0x20]
000000000026e6d4	scvtf	d1, w8
000000000026e6d8	fsub	d0, d1, d0
000000000026e6dc	fcvtzs	w10, d0
000000000026e6e0	add	w11, w9, w27
000000000026e6e4	stp	w10, w9, [x20]
000000000026e6e8	stp	w8, w11, [x20, #0x8]
000000000026e6ec	ldr	x8, [x19, #0x8]
000000000026e6f0	ldr	x0, [x8, #0x2b0]
000000000026e6f4	mov	x8, sp
000000000026e6f8	mov	x1, x20
000000000026e6fc	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
000000000026e700	add	x0, x19, #0xa8
000000000026e704	add	x8, sp, #0x40
000000000026e708	mov	x1, sp
000000000026e70c	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000026e710	ldp	q0, q1, [sp, #0x40]
000000000026e714	stur	q0, [x19, #0xa8]
000000000026e718	stur	q1, [x19, #0xb8]
000000000026e71c	ldp	x29, x30, [sp, #0xc0]
000000000026e720	ldp	x20, x19, [sp, #0xb0]
000000000026e724	ldp	x22, x21, [sp, #0xa0]
000000000026e728	ldp	x24, x23, [sp, #0x90]
000000000026e72c	ldp	x26, x25, [sp, #0x80]
000000000026e730	ldp	x28, x27, [sp, #0x70]
000000000026e734	ldp	d9, d8, [sp, #0x60]
000000000026e738	add	sp, sp, #0xd0
000000000026e73c	ret
000000000026e740	mov	x19, x0
000000000026e744	ldrsb	w8, [sp, #0x57]
000000000026e748	tbz	w8, #0x1f, 0x26e754
000000000026e74c	ldr	x0, [sp, #0x40]
000000000026e750	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e754	mov	x0, x19
000000000026e758	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TrackingHandlerBase::SetObjectsToRedraw(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN19TrackingHandlerBase18SetObjectsToRedrawERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
000000000026e14c	sub	sp, sp, #0x40
000000000026e150	stp	x22, x21, [sp, #0x10]
000000000026e154	stp	x20, x19, [sp, #0x20]
000000000026e158	stp	x29, x30, [sp, #0x30]
000000000026e15c	add	x29, sp, #0x30
000000000026e160	ldr	x8, [x1, #0x10]
000000000026e164	cbz	x8, 0x26e2bc
000000000026e168	mov	x19, x1
000000000026e16c	mov	x20, x0
000000000026e170	mov	w0, #0x258
000000000026e174	bl	0x5759bc ; symbol stub for: __Znwm
000000000026e178	mov	x21, x0
000000000026e17c	ldr	x8, [x19]
000000000026e180	ldr	x8, [x8, #0x20]
000000000026e184	ldr	x1, [x8, #0x70]
000000000026e188	mov	x2, x19
000000000026e18c	mov	w3, #0x0
000000000026e190	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000026e194	ldr	x0, [x20, #0x18]
000000000026e198	str	x21, [x20, #0x18]
000000000026e19c	cbz	x0, 0x26e1ac
000000000026e1a0	ldr	x8, [x0]
000000000026e1a4	ldr	x8, [x8, #0x8]
000000000026e1a8	blr	x8
000000000026e1ac	ldr	x21, [x19], #0x8
000000000026e1b0	cmp	x21, x19
000000000026e1b4	b.eq	0x26e2bc
000000000026e1b8	add	x20, x20, #0x20
000000000026e1bc	ldr	x8, [x21, #0x20]
000000000026e1c0	ldr	x22, [x8, #0xb0]
000000000026e1c4	add	x8, x8, #0xb8
000000000026e1c8	cmp	x22, x8
000000000026e1cc	b.eq	0x26e284
000000000026e1d0	ldr	x8, [x22, #0x20]
000000000026e1d4	ldrb	w9, [x8, #0x3c]
000000000026e1d8	cbz	w9, 0x26e220
000000000026e1dc	ldr	x9, [x8, #0x18]
000000000026e1e0	cbz	x9, 0x26e1f8
000000000026e1e4	ldr	x9, [x8, #0x2a0]
000000000026e1e8	ldr	x10, [x9, #0x18]
000000000026e1ec	cbnz	x10, 0x26e220
000000000026e1f0	ldrb	w9, [x9, #0x20]
000000000026e1f4	b	0x26e208
000000000026e1f8	ldrb	w9, [x8, #0x20]
000000000026e1fc	ldr	x10, [x8, #0x2a0]
000000000026e200	ldr	x11, [x10, #0x18]
000000000026e204	cbz	x11, 0x26e264
000000000026e208	cbnz	w9, 0x26e220
000000000026e20c	str	x8, [sp, #0x8]
000000000026e210	add	x1, sp, #0x8
000000000026e214	add	x2, sp, #0x8
000000000026e218	mov	x0, x20
000000000026e21c	bl	__ZNSt3__16__treeIP11CDObjectTag16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000026e220	ldr	x9, [x22, #0x8]
000000000026e224	cbz	x9, 0x26e238
000000000026e228	mov	x8, x9
000000000026e22c	ldr	x9, [x9]
000000000026e230	cbnz	x9, 0x26e228
000000000026e234	b	0x26e24c
000000000026e238	ldr	x8, [x22, #0x10]
000000000026e23c	ldr	x9, [x8]
000000000026e240	cmp	x9, x22
000000000026e244	mov	x22, x8
000000000026e248	b.ne	0x26e238
000000000026e24c	ldr	x9, [x21, #0x20]
000000000026e250	add	x9, x9, #0xb8
000000000026e254	mov	x22, x8
000000000026e258	cmp	x8, x9
000000000026e25c	b.ne	0x26e1d0
000000000026e260	b	0x26e284
000000000026e264	cmp	w9, #0x0
000000000026e268	cset	w9, ne
000000000026e26c	ldrb	w10, [x10, #0x20]
000000000026e270	cmp	w10, #0x0
000000000026e274	cset	w10, ne
000000000026e278	cmp	w9, w10
000000000026e27c	b.ne	0x26e20c
000000000026e280	b	0x26e220
000000000026e284	ldr	x9, [x21, #0x8]
000000000026e288	cbz	x9, 0x26e29c
000000000026e28c	mov	x8, x9
000000000026e290	ldr	x9, [x9]
000000000026e294	cbnz	x9, 0x26e28c
000000000026e298	b	0x26e2b0
000000000026e29c	ldr	x8, [x21, #0x10]
000000000026e2a0	ldr	x9, [x8]
000000000026e2a4	cmp	x9, x21
000000000026e2a8	mov	x21, x8
000000000026e2ac	b.ne	0x26e29c
000000000026e2b0	mov	x21, x8
000000000026e2b4	cmp	x8, x19
000000000026e2b8	b.ne	0x26e1bc
000000000026e2bc	ldp	x29, x30, [sp, #0x30]
000000000026e2c0	ldp	x20, x19, [sp, #0x20]
000000000026e2c4	ldp	x22, x21, [sp, #0x10]
000000000026e2c8	add	sp, sp, #0x40
000000000026e2cc	ret
000000000026e2d0	mov	x19, x0
000000000026e2d4	mov	x0, x21
000000000026e2d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e2dc	mov	x0, x19
000000000026e2e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TrackingHandlerBase::~TrackingHandlerBase()`

- **符号原名**：`__ZN19TrackingHandlerBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000026e340	stp	x20, x19, [sp, #-0x20]!
000000000026e344	stp	x29, x30, [sp, #0x10]
000000000026e348	add	x29, sp, #0x10
000000000026e34c	mov	x19, x0
000000000026e350	adrp	x8, 1064 ; 0x696000
000000000026e354	add	x8, x8, #0xd90
000000000026e358	str	x8, [x0]
000000000026e35c	ldr	x0, [x0, #0x38]
000000000026e360	cbz	x0, 0x26e370
000000000026e364	ldr	x8, [x0]
000000000026e368	ldr	x8, [x8, #0x8]
000000000026e36c	blr	x8
000000000026e370	str	xzr, [x19, #0x38]
000000000026e374	ldrb	w8, [x19, #0xea]
000000000026e378	cbnz	w8, 0x26e390
000000000026e37c	adrp	x8, 1182 ; 0x70c000
000000000026e380	add	x8, x8, #0x830
000000000026e384	ldr	w9, [x8]
000000000026e388	sub	w9, w9, #0x1
000000000026e38c	str	w9, [x8]
000000000026e390	adrp	x8, 1122 ; 0x6d0000
000000000026e394	ldr	w9, [x8, #0xc60]
000000000026e398	sub	w9, w9, #0x1
000000000026e39c	str	w9, [x8, #0xc60]
000000000026e3a0	add	x0, x19, #0x20
000000000026e3a4	ldr	x1, [x19, #0x28]
000000000026e3a8	bl	__ZNSt3__16__treeIP11CDObjectTag16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000026e3ac	ldr	x0, [x19, #0x18]
000000000026e3b0	str	xzr, [x19, #0x18]
000000000026e3b4	cbz	x0, 0x26e3c4
000000000026e3b8	ldr	x8, [x0]
000000000026e3bc	ldr	x8, [x8, #0x8]
000000000026e3c0	blr	x8
000000000026e3c4	ldr	x0, [x19, #0x10]
000000000026e3c8	str	xzr, [x19, #0x10]
000000000026e3cc	cbz	x0, 0x26e3d4
000000000026e3d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e3d4	mov	x0, x19
000000000026e3d8	ldp	x29, x30, [sp, #0x10]
000000000026e3dc	ldp	x20, x19, [sp], #0x20
000000000026e3e0	ret
```

### `TrackingHandlerBase::SetNewPoint(cs::PointTemplate3D<int> const&)`

- **符号原名**：`__ZN19TrackingHandlerBase11SetNewPointERKN2cs15PointTemplate3DIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000026e424	stp	d9, d8, [sp, #-0x40]!
000000000026e428	stp	x22, x21, [sp, #0x10]
000000000026e42c	stp	x20, x19, [sp, #0x20]
000000000026e430	stp	x29, x30, [sp, #0x30]
000000000026e434	add	x29, sp, #0x30
000000000026e438	mov	x20, x1
000000000026e43c	mov	x19, x0
000000000026e440	ldr	x8, [x0, #0x8]
000000000026e444	ldr	x21, [x8, #0x2b0]
000000000026e448	ldr	w8, [x1]
000000000026e44c	scvtf	d0, w8
000000000026e450	mov	x0, x21
000000000026e454	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000026e458	fmov	d8, d0
000000000026e45c	ldr	w8, [x20, #0x4]
000000000026e460	scvtf	d0, w8
000000000026e464	mov	x0, x21
000000000026e468	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000026e46c	ldr	d1, [x19, #0x58]
000000000026e470	fcmp	d1, d8
000000000026e474	b.ne	0x26e490
000000000026e478	ldr	d1, [x19, #0x60]
000000000026e47c	fcmp	d1, d0
000000000026e480	b.ne	0x26e490
000000000026e484	ldr	d1, [x19, #0x68]
000000000026e488	fcmp	d1, #0.0
000000000026e48c	b.eq	0x26e498
000000000026e490	stp	d8, d0, [x19, #0x58]
000000000026e494	str	xzr, [x19, #0x68]
000000000026e498	ldp	x29, x30, [sp, #0x30]
000000000026e49c	ldp	x20, x19, [sp, #0x20]
000000000026e4a0	ldp	x22, x21, [sp, #0x10]
000000000026e4a4	ldp	d9, d8, [sp], #0x40
000000000026e4a8	ret
```

### `TrackingHandlerBase::SetNonMovingObjects(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN19TrackingHandlerBase19SetNonMovingObjectsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000026e75c	stp	x22, x21, [sp, #-0x30]!
000000000026e760	stp	x20, x19, [sp, #0x10]
000000000026e764	stp	x29, x30, [sp, #0x20]
000000000026e768	add	x29, sp, #0x20
000000000026e76c	mov	x20, x1
000000000026e770	mov	x19, x0
000000000026e774	ldr	x0, [x0, #0x38]
000000000026e778	cbz	x0, 0x26e788
000000000026e77c	ldr	x8, [x0]
000000000026e780	ldr	x8, [x8, #0x8]
000000000026e784	blr	x8
000000000026e788	mov	w0, #0x258
000000000026e78c	bl	0x5759bc ; symbol stub for: __Znwm
000000000026e790	mov	x21, x0
000000000026e794	ldr	x1, [x19, #0x8]
000000000026e798	mov	x2, x20
000000000026e79c	mov	w3, #0x0
000000000026e7a0	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000026e7a4	str	x21, [x19, #0x38]
000000000026e7a8	ldp	x29, x30, [sp, #0x20]
000000000026e7ac	ldp	x20, x19, [sp, #0x10]
000000000026e7b0	ldp	x22, x21, [sp], #0x30
000000000026e7b4	ret
000000000026e7b8	mov	x19, x0
000000000026e7bc	mov	x0, x21
000000000026e7c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026e7c4	mov	x0, x19
000000000026e7c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TrackingHandlerBase::SetTagsWithoutOwnerTagsVisibility(bool)`

- **符号原名**：`__ZN19TrackingHandlerBase33SetTagsWithoutOwnerTagsVisibilityEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000026e2e4	ldr	x9, [x0, #0x20]
000000000026e2e8	add	x8, x0, #0x28
000000000026e2ec	cmp	x9, x8
000000000026e2f0	b.eq	0x26e334
000000000026e2f4	ldr	x10, [x9, #0x20]
000000000026e2f8	strb	w1, [x10, #0x3c]
000000000026e2fc	ldr	x11, [x9, #0x8]
000000000026e300	cbz	x11, 0x26e314
000000000026e304	mov	x10, x11
000000000026e308	ldr	x11, [x11]
000000000026e30c	cbnz	x11, 0x26e304
000000000026e310	b	0x26e328
000000000026e314	ldr	x10, [x9, #0x10]
000000000026e318	ldr	x11, [x10]
000000000026e31c	cmp	x11, x9
000000000026e320	mov	x9, x10
000000000026e324	b.ne	0x26e314
000000000026e328	mov	x9, x10
000000000026e32c	cmp	x10, x8
000000000026e330	b.ne	0x26e2f4
000000000026e334	ret
```

### `TrackingHandlerBase::SetBlankingRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN19TrackingHandlerBase15SetBlankingRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000001762c	stp	x20, x19, [sp, #-0x20]!
0000000000017630	stp	x29, x30, [sp, #0x10]
0000000000017634	add	x29, sp, #0x10
0000000000017638	mov	x19, x1
000000000001763c	mov	x20, x0
0000000000017640	mov	w0, #0x20
0000000000017644	bl	0x5759bc ; symbol stub for: __Znwm
0000000000017648	mov	x8, x0
000000000001764c	ldp	q0, q1, [x19]
0000000000017650	stp	q0, q1, [x0]
0000000000017654	ldr	x0, [x20, #0x10]
0000000000017658	str	x8, [x20, #0x10]
000000000001765c	cbz	x0, 0x1766c
0000000000017660	ldp	x29, x30, [sp, #0x10]
0000000000017664	ldp	x20, x19, [sp], #0x20
0000000000017668	b	0x5759a4 ; symbol stub for: __ZdlPv
000000000001766c	ldp	x29, x30, [sp, #0x10]
0000000000017670	ldp	x20, x19, [sp], #0x20
0000000000017674	ret
```

### `TrackingHandlerBase::SetTemporaryTool(ToolID, short)`

- **符号原名**：`__ZN19TrackingHandlerBase16SetTemporaryToolE6ToolIDs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000026e100	stp	x22, x21, [sp, #-0x30]!
000000000026e104	stp	x20, x19, [sp, #0x10]
000000000026e108	stp	x29, x30, [sp, #0x20]
000000000026e10c	add	x29, sp, #0x20
000000000026e110	mov	x19, x2
000000000026e114	mov	x20, x1
000000000026e118	mov	x21, x0
000000000026e11c	bl	__Z14GetCurrentToolv
000000000026e120	str	w0, [x21, #0xf4]
000000000026e124	bl	__Z21GetCurrentToolSubTypev
000000000026e128	strh	w0, [x21, #0xf8]
000000000026e12c	mov	w8, #0x1
000000000026e130	strb	w8, [x21, #0xfa]
000000000026e134	str	w20, [x21, #0xfc]
000000000026e138	strh	w19, [x21, #0x100]
000000000026e13c	ldp	x29, x30, [sp, #0x20]
000000000026e140	ldp	x20, x19, [sp, #0x10]
000000000026e144	ldp	x22, x21, [sp], #0x30
000000000026e148	ret
```

### `TrackingHandlerBase::SetNewPoint(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN19TrackingHandlerBase11SetNewPointERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000026e4ac	ldr	d1, [x0, #0x58]
000000000026e4b0	ldr	d0, [x1]
000000000026e4b4	fcmp	d1, d0
000000000026e4b8	b.ne	0x26e4e0
000000000026e4bc	ldr	d2, [x0, #0x60]
000000000026e4c0	ldr	d1, [x1, #0x8]
000000000026e4c4	fcmp	d2, d1
000000000026e4c8	b.ne	0x26e4e4
000000000026e4cc	ldr	d2, [x0, #0x68]
000000000026e4d0	ldr	d3, [x1, #0x10]
000000000026e4d4	fcmp	d2, d3
000000000026e4d8	b.ne	0x26e4e4
000000000026e4dc	ret
000000000026e4e0	ldr	d1, [x1, #0x8]
000000000026e4e4	stp	d0, d1, [x0, #0x58]
000000000026e4e8	ldr	d0, [x1, #0x10]
000000000026e4ec	str	d0, [x0, #0x68]
000000000026e4f0	ret
```

### `TrackingHandlerBase::SetCursorVisibility(bool)`

- **符号原名**：`__ZN19TrackingHandlerBase19SetCursorVisibilityEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000026e7cc	stp	x20, x19, [sp, #-0x20]!
000000000026e7d0	stp	x29, x30, [sp, #0x10]
000000000026e7d4	add	x29, sp, #0x10
000000000026e7d8	mov	x19, x0
000000000026e7dc	ldrb	w8, [x0, #0xed]
000000000026e7e0	cbz	w1, 0x26e7f4
000000000026e7e4	cbz	w8, 0x26e804
000000000026e7e8	bl	__Z17Cursor_ShowCursorv
000000000026e7ec	mov	w8, #0x0
000000000026e7f0	b	0x26e800
000000000026e7f4	cbnz	w8, 0x26e804
000000000026e7f8	bl	__Z17Cursor_HideCursorv
000000000026e7fc	mov	w8, #0x1
000000000026e800	strb	w8, [x19, #0xed]
000000000026e804	ldp	x29, x30, [sp, #0x10]
000000000026e808	ldp	x20, x19, [sp], #0x20
000000000026e80c	ret
```

### `TrackingHandlerBase::BeginMouseLoop()`

- **符号原名**：`__ZN19TrackingHandlerBase14BeginMouseLoopEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000026e3ec	ldrb	w8, [x0, #0xfa]
000000000026e3f0	cbz	w8, 0x26e404
000000000026e3f4	ldr	w8, [x0, #0xfc]
000000000026e3f8	ldrsh	w1, [x0, #0x100]
000000000026e3fc	mov	x0, x8
000000000026e400	b	__Z24SetCurrentToolAndSubType6ToolIDs
000000000026e404	ret
```

### `TrackingHandlerBase::EndMouseLoop()`

- **符号原名**：`__ZN19TrackingHandlerBase12EndMouseLoopEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000026e408	ldrb	w8, [x0, #0xfa]
000000000026e40c	cbz	w8, 0x26e420
000000000026e410	ldr	w8, [x0, #0xf4]
000000000026e414	ldrsh	w1, [x0, #0xf8]
000000000026e418	mov	x0, x8
000000000026e41c	b	__Z24SetCurrentToolAndSubType6ToolIDs
000000000026e420	ret
```

### `TrackingHandlerBase::GetNonMovingObjects()`

- **符号原名**：`__ZN19TrackingHandlerBase19GetNonMovingObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000026e520	mov	x8, x0
000000000026e524	ldr	x0, [x0, #0x38]
000000000026e528	cbz	x0, 0x26e530
000000000026e52c	ret
000000000026e530	ldr	x8, [x8, #0x8]
000000000026e534	add	x0, x8, #0x518
000000000026e538	ret
```

### `TrackingHandlerBase::ConstrainedPoint()`

- **符号原名**：`__ZN19TrackingHandlerBase16ConstrainedPointEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000179dc	ldur	q0, [x0, #0x58]
00000000000179e0	str	q0, [x8]
00000000000179e4	ldr	d0, [x0, #0x68]
00000000000179e8	str	d0, [x8, #0x10]
00000000000179ec	ret
```

### `TrackingHandlerBase::SetError(short)`

- **符号原名**：`__ZN19TrackingHandlerBase8SetErrorEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000026e50c	ldrh	w8, [x0, #0xf0]
000000000026e510	cbz	w8, 0x26e518
000000000026e514	ret
000000000026e518	strh	w1, [x0, #0xf0]
000000000026e51c	ret
```

### `TrackingHandlerBase::IsTracking()`

- **符号原名**：`__ZN19TrackingHandlerBase10IsTrackingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000026e810	adrp	x8, 1122 ; 0x6d0000
000000000026e814	ldr	w8, [x8, #0xc60]
000000000026e818	cmp	w8, #0x0
000000000026e81c	cset	w0, gt
000000000026e820	ret
```


# 类反汇编规范：`DrawingCanvas`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DrawingCanvas::DrawingCanvas()` | 4 | Trivial/Inline |
| `DrawingCanvas::~DrawingCanvas()` | 1 | Trivial/Inline |
| `DrawingCanvas::~DrawingCanvas()` | 1 | Trivial/Inline |
| `DrawingCanvas::~DrawingCanvas()` | 1 | Trivial/Inline |
| `DrawingCanvas::IsValid() const` | 2 | Trivial/Inline |
| `DrawingCanvas::StrokeRect(cs::RectTemplate<double> const&)` | 19 | Medium |
| `DrawingCanvas::FillRect(cs::RectTemplate<double> const&)` | 19 | Medium |
| `DrawingCanvas::StrokeRoundedRect(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)` | 23 | Medium |
| `DrawingCanvas::ClipToRect(cs::RectTemplate<double> const&)` | 19 | Medium |
| `DrawingCanvas::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&)` | 114 | Complex |
| `DrawingCanvas::TranslateCurrentTransformBy(double, double)` | 9 | Medium |
| `DrawingCanvas::ScaleCurrentTransformBy(double, double)` | 8 | Medium |
| `DrawingCanvas::RotateCurrentTransformBy(double)` | 17 | Medium |
| `DrawingCanvas::Flush()` | 1 | Trivial/Inline |
| `DrawingCanvas::State::State()` | 40 | Complex |
| `DrawingCanvas::State::State()` | 1 | Trivial/Inline |
| `DrawingCanvas::TransformStateSaver::TransformStateSaver(DrawingCanvas&)` | 14 | Medium |
| `DrawingCanvas::TransformStateSaver::TransformStateSaver(DrawingCanvas&)` | 14 | Medium |
| `DrawingCanvas::TransformStateSaver::~TransformStateSaver()` | 22 | Medium |
| `DrawingCanvas::TransformStateSaver::~TransformStateSaver()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DrawingCanvas::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN13DrawingCanvas9DrawImageERK10CwPictBaseRKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
00000000003021ec	sub	sp, sp, #0x70
00000000003021f0	stp	x20, x19, [sp, #0x50]
00000000003021f4	stp	x29, x30, [sp, #0x60]
00000000003021f8	add	x29, sp, #0x60
00000000003021fc	mov	x20, x2
0000000000302200	mov	x19, x0
0000000000302204	ldr	x8, [x0]
0000000000302208	ldr	x8, [x8, #0x30]
000000000030220c	blr	x8
0000000000302210	ldr	x8, [x19]
0000000000302214	ldr	x9, [x8, #0x118]
0000000000302218	add	x8, sp, #0x18
000000000030221c	mov	x0, x19
0000000000302220	blr	x9
0000000000302224	ldr	x8, [sp, #0x20]
0000000000302228	ldr	d0, [x8]
000000000030222c	ldrsw	x9, [sp, #0x3c]
0000000000302230	ldr	d1, [x8, x9, lsl #3]
0000000000302234	fmul	d1, d1, d1
0000000000302238	fmadd	d0, d0, d0, d1
000000000030223c	fsqrt	d0, d0
0000000000302240	fmov	d1, #1.00000000
0000000000302244	fdiv	d0, d1, d0
0000000000302248	ldr	x8, [x19]
000000000030224c	ldr	x8, [x8, #0x40]
0000000000302250	mov	x0, x19
0000000000302254	blr	x8
0000000000302258	ldr	x8, [x19]
000000000030225c	ldr	x8, [x8, #0x60]
0000000000302260	mov	x0, x19
0000000000302264	blr	x8
0000000000302268	ldr	x8, [x19]
000000000030226c	ldr	x8, [x8, #0x70]
0000000000302270	mov	x0, x19
0000000000302274	mov	x1, x20
0000000000302278	blr	x8
000000000030227c	ldr	q0, [x20]
0000000000302280	ext.16b	v0, v0, v0, #0x8
0000000000302284	str	q0, [sp]
0000000000302288	str	xzr, [sp, #0x10]
000000000030228c	ldr	x8, [x19]
0000000000302290	ldr	x8, [x8, #0xa0]
0000000000302294	mov	x1, sp
0000000000302298	mov	x0, x19
000000000030229c	blr	x8
00000000003022a0	ldr	q0, [x20, #0x10]
00000000003022a4	ext.16b	v0, v0, v0, #0x8
00000000003022a8	str	q0, [sp]
00000000003022ac	str	xzr, [sp, #0x10]
00000000003022b0	ldr	x8, [x19]
00000000003022b4	ldr	x8, [x8, #0x90]
00000000003022b8	mov	x1, sp
00000000003022bc	mov	x0, x19
00000000003022c0	blr	x8
00000000003022c4	ldr	d0, [x20, #0x18]
00000000003022c8	ldr	d1, [x20]
00000000003022cc	stp	d0, d1, [sp]
00000000003022d0	str	xzr, [sp, #0x10]
00000000003022d4	ldr	x8, [x19]
00000000003022d8	ldr	x8, [x8, #0xa0]
00000000003022dc	mov	x1, sp
00000000003022e0	mov	x0, x19
00000000003022e4	blr	x8
00000000003022e8	ldur	q0, [x20, #0x8]
00000000003022ec	str	q0, [sp]
00000000003022f0	str	xzr, [sp, #0x10]
00000000003022f4	ldr	x8, [x19]
00000000003022f8	ldr	x8, [x8, #0x90]
00000000003022fc	mov	x1, sp
0000000000302300	mov	x0, x19
0000000000302304	blr	x8
0000000000302308	ldr	x8, [x19]
000000000030230c	ldr	x8, [x8, #0xa8]
0000000000302310	mov	x0, x19
0000000000302314	blr	x8
0000000000302318	adrp	x8, 897 ; 0x683000
000000000030231c	add	x8, x8, #0xc48
0000000000302320	add	x8, x8, #0x10
0000000000302324	str	x8, [sp, #0x18]
0000000000302328	ldr	x0, [sp, #0x20]
000000000030232c	cbz	x0, 0x302338
0000000000302330	str	x0, [sp, #0x28]
0000000000302334	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000302338	ldr	x8, [x19]
000000000030233c	ldr	x8, [x8, #0x38]
0000000000302340	mov	x0, x19
0000000000302344	blr	x8
0000000000302348	ldp	x29, x30, [sp, #0x60]
000000000030234c	ldp	x20, x19, [sp, #0x50]
0000000000302350	add	sp, sp, #0x70
0000000000302354	ret
0000000000302358	bl	___clang_call_terminate
000000000030235c	b	0x302374
0000000000302360	b	0x302374
0000000000302364	b	0x302374
0000000000302368	b	0x302374
000000000030236c	mov	x20, x0
0000000000302370	b	0x302398
0000000000302374	mov	x20, x0
0000000000302378	adrp	x8, 897 ; 0x683000
000000000030237c	add	x8, x8, #0xc48
0000000000302380	add	x8, x8, #0x10
0000000000302384	str	x8, [sp, #0x18]
0000000000302388	ldr	x0, [sp, #0x20]
000000000030238c	cbz	x0, 0x302398
0000000000302390	str	x0, [sp, #0x28]
0000000000302394	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000302398	ldr	x8, [x19]
000000000030239c	ldr	x8, [x8, #0x38]
00000000003023a0	mov	x0, x19
00000000003023a4	blr	x8
00000000003023a8	mov	x0, x20
00000000003023ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000003023b0	bl	___clang_call_terminate
```

### `DrawingCanvas::State::State()`

- **符号原名**：`__ZN13DrawingCanvas5StateC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000302440	stp	x20, x19, [sp, #-0x20]!
0000000000302444	stp	x29, x30, [sp, #0x10]
0000000000302448	add	x29, sp, #0x10
000000000030244c	mov	x19, x0
0000000000302450	movi	d0, #0000000000000000
0000000000302454	mov	w1, #0x0
0000000000302458	bl	__ZN4FontC1Esd
000000000030245c	add	x0, x0, #0x18
0000000000302460	mov	w1, #0x0
0000000000302464	bl	__ZN7CDColorC1E11ColorMethod
0000000000302468	add	x0, x19, #0x28
000000000030246c	mov	w1, #0x0
0000000000302470	bl	__ZN7CDColorC1E11ColorMethod
0000000000302474	add	x0, x19, #0x50
0000000000302478	stp	xzr, xzr, [x19, #0x38]
000000000030247c	str	xzr, [x19, #0x48]
0000000000302480	mov	w1, #0x0
0000000000302484	bl	__ZN7CDColorC1E11ColorMethod
0000000000302488	add	x0, x19, #0x60
000000000030248c	mov	w1, #0x3
0000000000302490	mov	w2, #0x3
0000000000302494	bl	0x574888 ; symbol stub for: __ZN8ccMatrixC1Eii
0000000000302498	strb	wzr, [x19, #0x98]
000000000030249c	mov	w1, #-0x1
00000000003024a0	bl	0x574870 ; symbol stub for: __ZN8ccMatrix14MakeUnitMatrixEi
00000000003024a4	mov	x0, x19
00000000003024a8	ldp	x29, x30, [sp, #0x10]
00000000003024ac	ldp	x20, x19, [sp], #0x20
00000000003024b0	ret
00000000003024b4	mov	x20, x0
00000000003024b8	adrp	x8, 897 ; 0x683000
00000000003024bc	add	x8, x8, #0xc48
00000000003024c0	add	x8, x8, #0x10
00000000003024c4	str	x8, [x19, #0x60]
00000000003024c8	ldr	x0, [x19, #0x68]
00000000003024cc	cbz	x0, 0x3024d8
00000000003024d0	str	x0, [x19, #0x70]
00000000003024d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003024d8	mov	x0, x20
00000000003024dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvas::StrokeRoundedRect(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN13DrawingCanvas17StrokeRoundedRectERKN2cs12RectTemplateIdEERKNS0_15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000302144	stp	x22, x21, [sp, #-0x30]!
0000000000302148	stp	x20, x19, [sp, #0x10]
000000000030214c	stp	x29, x30, [sp, #0x20]
0000000000302150	add	x29, sp, #0x20
0000000000302154	mov	x19, x2
0000000000302158	mov	x20, x1
000000000030215c	mov	x21, x0
0000000000302160	ldr	x8, [x0]
0000000000302164	ldr	x8, [x8, #0x60]
0000000000302168	blr	x8
000000000030216c	ldr	x8, [x21]
0000000000302170	ldr	x8, [x8, #0x78]
0000000000302174	mov	x0, x21
0000000000302178	mov	x1, x20
000000000030217c	mov	x2, x19
0000000000302180	blr	x8
0000000000302184	ldr	x8, [x21]
0000000000302188	ldr	x1, [x8, #0xa8]
000000000030218c	mov	x0, x21
0000000000302190	ldp	x29, x30, [sp, #0x20]
0000000000302194	ldp	x20, x19, [sp, #0x10]
0000000000302198	ldp	x22, x21, [sp], #0x30
000000000030219c	br	x1
```

### `DrawingCanvas::TransformStateSaver::~TransformStateSaver()`

- **符号原名**：`__ZN13DrawingCanvas19TransformStateSaverD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000302554	stp	x20, x19, [sp, #-0x20]!
0000000000302558	stp	x29, x30, [sp, #0x10]
000000000030255c	add	x29, sp, #0x10
0000000000302560	mov	x19, x0
0000000000302564	mov	x1, x0
0000000000302568	ldr	x0, [x1], #0x8
000000000030256c	ldr	x8, [x0]
0000000000302570	ldr	x8, [x8, #0x120]
0000000000302574	blr	x8
0000000000302578	adrp	x8, 897 ; 0x683000
000000000030257c	add	x8, x8, #0xc48
0000000000302580	add	x8, x8, #0x10
0000000000302584	str	x8, [x19, #0x8]
0000000000302588	ldr	x0, [x19, #0x10]
000000000030258c	cbz	x0, 0x302598
0000000000302590	str	x0, [x19, #0x18]
0000000000302594	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000302598	mov	x0, x19
000000000030259c	ldp	x29, x30, [sp, #0x10]
00000000003025a0	ldp	x20, x19, [sp], #0x20
00000000003025a4	ret
00000000003025a8	bl	___clang_call_terminate
```

### `DrawingCanvas::StrokeRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN13DrawingCanvas10StrokeRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000003020ac	stp	x20, x19, [sp, #-0x20]!
00000000003020b0	stp	x29, x30, [sp, #0x10]
00000000003020b4	add	x29, sp, #0x10
00000000003020b8	mov	x19, x1
00000000003020bc	mov	x20, x0
00000000003020c0	ldr	x8, [x0]
00000000003020c4	ldr	x8, [x8, #0x60]
00000000003020c8	blr	x8
00000000003020cc	ldr	x8, [x20]
00000000003020d0	ldr	x8, [x8, #0x70]
00000000003020d4	mov	x0, x20
00000000003020d8	mov	x1, x19
00000000003020dc	blr	x8
00000000003020e0	ldr	x8, [x20]
00000000003020e4	ldr	x1, [x8, #0xa8]
00000000003020e8	mov	x0, x20
00000000003020ec	ldp	x29, x30, [sp, #0x10]
00000000003020f0	ldp	x20, x19, [sp], #0x20
00000000003020f4	br	x1
```

### `DrawingCanvas::FillRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN13DrawingCanvas8FillRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000003020f8	stp	x20, x19, [sp, #-0x20]!
00000000003020fc	stp	x29, x30, [sp, #0x10]
0000000000302100	add	x29, sp, #0x10
0000000000302104	mov	x19, x1
0000000000302108	mov	x20, x0
000000000030210c	ldr	x8, [x0]
0000000000302110	ldr	x8, [x8, #0x60]
0000000000302114	blr	x8
0000000000302118	ldr	x8, [x20]
000000000030211c	ldr	x8, [x8, #0x70]
0000000000302120	mov	x0, x20
0000000000302124	mov	x1, x19
0000000000302128	blr	x8
000000000030212c	ldr	x8, [x20]
0000000000302130	ldr	x1, [x8, #0xb0]
0000000000302134	mov	x0, x20
0000000000302138	ldp	x29, x30, [sp, #0x10]
000000000030213c	ldp	x20, x19, [sp], #0x20
0000000000302140	br	x1
```

### `DrawingCanvas::ClipToRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN13DrawingCanvas10ClipToRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000003021a0	stp	x20, x19, [sp, #-0x20]!
00000000003021a4	stp	x29, x30, [sp, #0x10]
00000000003021a8	add	x29, sp, #0x10
00000000003021ac	mov	x19, x1
00000000003021b0	mov	x20, x0
00000000003021b4	ldr	x8, [x0]
00000000003021b8	ldr	x8, [x8, #0x60]
00000000003021bc	blr	x8
00000000003021c0	ldr	x8, [x20]
00000000003021c4	ldr	x8, [x8, #0x70]
00000000003021c8	mov	x0, x20
00000000003021cc	mov	x1, x19
00000000003021d0	blr	x8
00000000003021d4	ldr	x8, [x20]
00000000003021d8	ldr	x1, [x8, #0xd0]
00000000003021dc	mov	x0, x20
00000000003021e0	ldp	x29, x30, [sp, #0x10]
00000000003021e4	ldp	x20, x19, [sp], #0x20
00000000003021e8	br	x1
```

### `DrawingCanvas::RotateCurrentTransformBy(double)`

- **符号原名**：`__ZN13DrawingCanvas24RotateCurrentTransformByEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003023f8	stp	x20, x19, [sp, #-0x20]!
00000000003023fc	stp	x29, x30, [sp, #0x10]
0000000000302400	add	x29, sp, #0x10
0000000000302404	mov	x19, x0
0000000000302408	bl	0x575aac ; symbol stub for: ___sincos_stret
000000000030240c	fmov	d2, d0
0000000000302410	fmov	d0, d1
0000000000302414	fneg	d1, d2
0000000000302418	ldr	x8, [x19]
000000000030241c	ldr	x1, [x8, #0xf8]
0000000000302420	movi	d4, #0000000000000000
0000000000302424	movi	d5, #0000000000000000
0000000000302428	mov	x0, x19
000000000030242c	fmov	d3, d0
0000000000302430	ldp	x29, x30, [sp, #0x10]
0000000000302434	ldp	x20, x19, [sp], #0x20
0000000000302438	br	x1
```

### `DrawingCanvas::TransformStateSaver::TransformStateSaver(DrawingCanvas&)`

- **符号原名**：`__ZN13DrawingCanvas19TransformStateSaverC2ERS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000003024e4	stp	x20, x19, [sp, #-0x20]!
00000000003024e8	stp	x29, x30, [sp, #0x10]
00000000003024ec	add	x29, sp, #0x10
00000000003024f0	mov	x19, x0
00000000003024f4	mov	x8, x0
00000000003024f8	str	x1, [x8], #0x8
00000000003024fc	ldr	x9, [x1]
0000000000302500	ldr	x9, [x9, #0x118]
0000000000302504	mov	x0, x1
0000000000302508	blr	x9
000000000030250c	mov	x0, x19
0000000000302510	ldp	x29, x30, [sp, #0x10]
0000000000302514	ldp	x20, x19, [sp], #0x20
0000000000302518	ret
```

### `DrawingCanvas::TransformStateSaver::TransformStateSaver(DrawingCanvas&)`

- **符号原名**：`__ZN13DrawingCanvas19TransformStateSaverC1ERS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000030251c	stp	x20, x19, [sp, #-0x20]!
0000000000302520	stp	x29, x30, [sp, #0x10]
0000000000302524	add	x29, sp, #0x10
0000000000302528	mov	x19, x0
000000000030252c	mov	x8, x0
0000000000302530	str	x1, [x8], #0x8
0000000000302534	ldr	x9, [x1]
0000000000302538	ldr	x9, [x9, #0x118]
000000000030253c	mov	x0, x1
0000000000302540	blr	x9
0000000000302544	mov	x0, x19
0000000000302548	ldp	x29, x30, [sp, #0x10]
000000000030254c	ldp	x20, x19, [sp], #0x20
0000000000302550	ret
```

### `DrawingCanvas::TranslateCurrentTransformBy(double, double)`

- **符号原名**：`__ZN13DrawingCanvas27TranslateCurrentTransformByEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003023b4	fmov	d5, d1
00000000003023b8	fmov	d4, d0
00000000003023bc	ldr	x8, [x0]
00000000003023c0	ldr	x1, [x8, #0xf8]
00000000003023c4	fmov	d0, #1.00000000
00000000003023c8	movi	d1, #0000000000000000
00000000003023cc	movi	d2, #0000000000000000
00000000003023d0	fmov	d3, #1.00000000
00000000003023d4	br	x1
```

### `DrawingCanvas::ScaleCurrentTransformBy(double, double)`

- **符号原名**：`__ZN13DrawingCanvas23ScaleCurrentTransformByEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000003023d8	fmov	d3, d1
00000000003023dc	ldr	x8, [x0]
00000000003023e0	ldr	x1, [x8, #0xf8]
00000000003023e4	movi	d1, #0000000000000000
00000000003023e8	movi	d2, #0000000000000000
00000000003023ec	movi	d4, #0000000000000000
00000000003023f0	movi	d5, #0000000000000000
00000000003023f4	br	x1
```


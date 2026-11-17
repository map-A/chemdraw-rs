# 类反汇编规范：`ErrorHighlighter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ErrorHighlighter::SetPen() const` | 59 | Complex |
| `ErrorHighlighter::Fill(cs::RectTemplate<double> const&) const` | 104 | Complex |
| `ErrorHighlighter::Frame(cs::RectTemplate<double> const&) const` | 3 | Trivial/Inline |
| `ErrorHighlighter::Fill(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&) const` | 153 | Complex |
| `ErrorHighlighter::Frame(CwPoly const&) const` | 3 | Trivial/Inline |
| `ErrorHighlighter::~ErrorHighlighter()` | 1 | Trivial/Inline |
| `ErrorHighlighter::~ErrorHighlighter()` | 5 | Medium |
| `ErrorHighlighter::GetPenSize() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ErrorHighlighter::Fill(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&) const`

- **符号原名**：`__ZNK16ErrorHighlighter4FillERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：153 行

```asm
000000000048adcc	sub	sp, sp, #0xe0
000000000048add0	stp	d15, d14, [sp, #0x50]
000000000048add4	stp	d13, d12, [sp, #0x60]
000000000048add8	stp	d11, d10, [sp, #0x70]
000000000048addc	stp	d9, d8, [sp, #0x80]
000000000048ade0	stp	x26, x25, [sp, #0x90]
000000000048ade4	stp	x24, x23, [sp, #0xa0]
000000000048ade8	stp	x22, x21, [sp, #0xb0]
000000000048adec	stp	x20, x19, [sp, #0xc0]
000000000048adf0	stp	x29, x30, [sp, #0xd0]
000000000048adf4	add	x29, sp, #0xd0
000000000048adf8	ldp	x9, x8, [x1]
000000000048adfc	sub	x8, x8, x9
000000000048ae00	asr	x8, x8, #3
000000000048ae04	mov	x9, #-0x5555555555555556
000000000048ae08	movk	x9, #0xaaab
000000000048ae0c	mul	x8, x8, x9
000000000048ae10	cmp	x8, #0x2
000000000048ae14	b.lo	0x48afe0
000000000048ae18	mov	x20, x1
000000000048ae1c	mov	x19, x0
000000000048ae20	bl	__ZNK16ErrorHighlighter6SetPenEv
000000000048ae24	ldr	x8, [x19]
000000000048ae28	ldr	x8, [x8, #0x18]
000000000048ae2c	mov	x0, x19
000000000048ae30	blr	x8
000000000048ae34	ldr	d8, [x0, #0x8]
000000000048ae38	ldp	x21, x9, [x20]
000000000048ae3c	ldp	d9, d10, [x21]
000000000048ae40	stp	d9, d10, [sp, #0x20]
000000000048ae44	ldr	d11, [x21, #0x10]
000000000048ae48	str	d11, [sp, #0x30]
000000000048ae4c	stp	xzr, xzr, [sp, #0x8]
000000000048ae50	str	xzr, [sp, #0x18]
000000000048ae54	add	x8, x21, #0x18
000000000048ae58	cmp	x8, x9
000000000048ae5c	b.eq	0x48afc4
000000000048ae60	fcvtzs	w22, d8
000000000048ae64	movi	d14, #0000000000000000
000000000048ae68	fmov	d13, d9
000000000048ae6c	fmov	d12, d10
000000000048ae70	fmov	d0, d11
000000000048ae74	ldp	d9, d10, [x21, #0x18]
000000000048ae78	ldr	d11, [x21, #0x28]
000000000048ae7c	mov	x21, x8
000000000048ae80	str	xzr, [sp, #0x48]
000000000048ae84	ldp	x8, x9, [sp, #0x10]
000000000048ae88	cmp	x8, x9
000000000048ae8c	b.eq	0x48aea4
000000000048ae90	stp	d13, d12, [x8]
000000000048ae94	str	d0, [x8, #0x10]
000000000048ae98	add	x8, x8, #0x18
000000000048ae9c	str	x8, [sp, #0x10]
000000000048aea0	b	0x48aeb0
000000000048aea4	add	x0, sp, #0x8
000000000048aea8	add	x1, sp, #0x20
000000000048aeac	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000048aeb0	fsub	d15, d9, d13
000000000048aeb4	fsub	d12, d10, d12
000000000048aeb8	fmul	d0, d12, d12
000000000048aebc	fmadd	d0, d15, d15, d0
000000000048aec0	fsqrt	d13, d0
000000000048aec4	fdiv	d0, d13, d8
000000000048aec8	fcmp	d0, #0.0
000000000048aecc	b.le	0x48afac
000000000048aed0	fmov	d1, #0.50000000
000000000048aed4	fmul	d0, d0, d1
000000000048aed8	fmov	d1, #2.00000000
000000000048aedc	fadd	d0, d0, d1
000000000048aee0	fcvtzs	w8, d0
000000000048aee4	cmp	w8, #0x2
000000000048aee8	b.lt	0x48afac
000000000048aeec	sub	w23, w8, #0x1
000000000048aef0	mov	w24, #0x1
000000000048aef4	mov	x25, x22
000000000048aef8	scvtf	d0, w24
000000000048aefc	fmul	d0, d8, d0
000000000048af00	fcvtzs	w8, d0
000000000048af04	scvtf	d0, w8
000000000048af08	scvtf	d1, w25
000000000048af0c	fcmp	d13, d0
000000000048af10	fcsel	d1, d14, d1, lt
000000000048af14	fcsel	d0, d14, d0, lt
000000000048af18	cneg	w25, w25, ge
000000000048af1c	fmul	d2, d15, d0
000000000048af20	fdiv	d2, d2, d13
000000000048af24	fmul	d3, d12, d1
000000000048af28	fdiv	d3, d3, d13
000000000048af2c	fsub	d2, d2, d3
000000000048af30	fmul	d0, d12, d0
000000000048af34	fdiv	d0, d0, d13
000000000048af38	fmul	d1, d15, d1
000000000048af3c	fdiv	d1, d1, d13
000000000048af40	fadd	d0, d0, d1
000000000048af44	ldp	d3, d4, [sp, #0x20]
000000000048af48	fadd	d1, d3, d2
000000000048af4c	fadd	d0, d4, d0
000000000048af50	stp	d1, d0, [sp, #0x38]
000000000048af54	fcmp	d1, d3
000000000048af58	fccmp	d0, d4, #0x0, eq
000000000048af5c	b.ne	0x48af70
000000000048af60	ldr	d2, [sp, #0x48]
000000000048af64	ldr	d3, [sp, #0x30]
000000000048af68	fcmp	d2, d3
000000000048af6c	b.eq	0x48afa0
000000000048af70	ldp	x8, x9, [sp, #0x10]
000000000048af74	cmp	x8, x9
000000000048af78	b.eq	0x48af94
000000000048af7c	stp	d1, d0, [x8]
000000000048af80	ldr	d0, [sp, #0x48]
000000000048af84	str	d0, [x8, #0x10]
000000000048af88	add	x8, x8, #0x18
000000000048af8c	str	x8, [sp, #0x10]
000000000048af90	b	0x48afa0
000000000048af94	add	x0, sp, #0x8
000000000048af98	add	x1, sp, #0x38
000000000048af9c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000048afa0	add	w24, w24, #0x2
000000000048afa4	subs	w23, w23, #0x1
000000000048afa8	b.ne	0x48aef8
000000000048afac	stp	d9, d10, [sp, #0x20]
000000000048afb0	str	d11, [sp, #0x30]
000000000048afb4	add	x8, x21, #0x18
000000000048afb8	ldr	x9, [x20, #0x8]
000000000048afbc	cmp	x8, x9
000000000048afc0	b.ne	0x48ae68
000000000048afc4	add	x1, sp, #0x8
000000000048afc8	mov	x0, x19
000000000048afcc	bl	__ZNK17ObjectHighlighter5FrameERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
000000000048afd0	ldr	x0, [sp, #0x8]
000000000048afd4	cbz	x0, 0x48afe0
000000000048afd8	str	x0, [sp, #0x10]
000000000048afdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048afe0	ldp	x29, x30, [sp, #0xd0]
000000000048afe4	ldp	x20, x19, [sp, #0xc0]
000000000048afe8	ldp	x22, x21, [sp, #0xb0]
000000000048afec	ldp	x24, x23, [sp, #0xa0]
000000000048aff0	ldp	x26, x25, [sp, #0x90]
000000000048aff4	ldp	d9, d8, [sp, #0x80]
000000000048aff8	ldp	d11, d10, [sp, #0x70]
000000000048affc	ldp	d13, d12, [sp, #0x60]
000000000048b000	ldp	d15, d14, [sp, #0x50]
000000000048b004	add	sp, sp, #0xe0
000000000048b008	ret
000000000048b00c	b	0x48b014
000000000048b010	b	0x48b014
000000000048b014	mov	x19, x0
000000000048b018	ldr	x0, [sp, #0x8]
000000000048b01c	cbz	x0, 0x48b028
000000000048b020	str	x0, [sp, #0x10]
000000000048b024	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048b028	mov	x0, x19
000000000048b02c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ErrorHighlighter::Fill(cs::RectTemplate<double> const&) const`

- **符号原名**：`__ZNK16ErrorHighlighter4FillERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
000000000048ac20	sub	sp, sp, #0x50
000000000048ac24	stp	x20, x19, [sp, #0x30]
000000000048ac28	stp	x29, x30, [sp, #0x40]
000000000048ac2c	add	x29, sp, #0x40
000000000048ac30	ldr	d1, [x1, #0x18]
000000000048ac34	ldr	d0, [x1, #0x8]
000000000048ac38	fcmp	d1, d0
000000000048ac3c	b.mi	0x48ad80
000000000048ac40	mov	x20, x1
000000000048ac44	ldr	d2, [x1, #0x10]
000000000048ac48	ldr	d1, [x1]
000000000048ac4c	fcmp	d2, d1
000000000048ac50	b.mi	0x48ad80
000000000048ac54	mov	x19, x0
000000000048ac58	stp	xzr, xzr, [sp, #0x18]
000000000048ac5c	str	xzr, [sp, #0x28]
000000000048ac60	stp	d0, d1, [sp]
000000000048ac64	str	xzr, [sp, #0x10]
000000000048ac68	add	x0, sp, #0x18
000000000048ac6c	mov	x1, sp
000000000048ac70	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
000000000048ac74	ldr	d0, [x20, #0x18]
000000000048ac78	ldr	d1, [x20]
000000000048ac7c	ldp	x9, x8, [sp, #0x20]
000000000048ac80	stp	d0, d1, [sp]
000000000048ac84	str	xzr, [sp, #0x10]
000000000048ac88	cmp	x9, x8
000000000048ac8c	b.hs	0x48aca4
000000000048ac90	stp	d0, d1, [x9]
000000000048ac94	str	xzr, [x9, #0x10]
000000000048ac98	add	x9, x9, #0x18
000000000048ac9c	str	x9, [sp, #0x20]
000000000048aca0	b	0x48acb8
000000000048aca4	add	x0, sp, #0x18
000000000048aca8	mov	x1, sp
000000000048acac	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
000000000048acb0	ldr	d0, [x20, #0x18]
000000000048acb4	ldp	x9, x8, [sp, #0x20]
000000000048acb8	ldr	d1, [x20, #0x10]
000000000048acbc	stp	d0, d1, [sp]
000000000048acc0	str	xzr, [sp, #0x10]
000000000048acc4	cmp	x9, x8
000000000048acc8	b.hs	0x48ace0
000000000048accc	stp	d0, d1, [x9]
000000000048acd0	str	xzr, [x9, #0x10]
000000000048acd4	add	x9, x9, #0x18
000000000048acd8	str	x9, [sp, #0x20]
000000000048acdc	b	0x48acf0
000000000048ace0	add	x0, sp, #0x18
000000000048ace4	mov	x1, sp
000000000048ace8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
000000000048acec	ldp	x9, x8, [sp, #0x20]
000000000048acf0	ldp	d0, d1, [x20, #0x8]
000000000048acf4	stp	d0, d1, [sp]
000000000048acf8	str	xzr, [sp, #0x10]
000000000048acfc	cmp	x9, x8
000000000048ad00	b.hs	0x48ad18
000000000048ad04	stp	d0, d1, [x9]
000000000048ad08	str	xzr, [x9, #0x10]
000000000048ad0c	add	x9, x9, #0x18
000000000048ad10	str	x9, [sp, #0x20]
000000000048ad14	b	0x48ad28
000000000048ad18	add	x0, sp, #0x18
000000000048ad1c	mov	x1, sp
000000000048ad20	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
000000000048ad24	ldp	x9, x8, [sp, #0x20]
000000000048ad28	ldp	d1, d0, [x20]
000000000048ad2c	stp	d0, d1, [sp]
000000000048ad30	str	xzr, [sp, #0x10]
000000000048ad34	cmp	x9, x8
000000000048ad38	b.hs	0x48ad50
000000000048ad3c	stp	d0, d1, [x9]
000000000048ad40	str	xzr, [x9, #0x10]
000000000048ad44	add	x8, x9, #0x18
000000000048ad48	str	x8, [sp, #0x20]
000000000048ad4c	b	0x48ad5c
000000000048ad50	add	x0, sp, #0x18
000000000048ad54	mov	x1, sp
000000000048ad58	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
000000000048ad5c	ldr	x8, [x19]
000000000048ad60	ldr	x8, [x8, #0x68]
000000000048ad64	add	x1, sp, #0x18
000000000048ad68	mov	x0, x19
000000000048ad6c	blr	x8
000000000048ad70	ldr	x0, [sp, #0x18]
000000000048ad74	cbz	x0, 0x48ad80
000000000048ad78	str	x0, [sp, #0x20]
000000000048ad7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048ad80	ldp	x29, x30, [sp, #0x40]
000000000048ad84	ldp	x20, x19, [sp, #0x30]
000000000048ad88	add	sp, sp, #0x50
000000000048ad8c	ret
000000000048ad90	b	0x48ada4
000000000048ad94	b	0x48ada4
000000000048ad98	b	0x48ada4
000000000048ad9c	b	0x48ada4
000000000048ada0	b	0x48ada4
000000000048ada4	mov	x19, x0
000000000048ada8	ldr	x0, [sp, #0x18]
000000000048adac	cbz	x0, 0x48adb8
000000000048adb0	str	x0, [sp, #0x20]
000000000048adb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048adb8	mov	x0, x19
000000000048adbc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ErrorHighlighter::SetPen() const`

- **符号原名**：`__ZNK16ErrorHighlighter6SetPenEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000048ab34	stp	x20, x19, [sp, #-0x20]!
000000000048ab38	stp	x29, x30, [sp, #0x10]
000000000048ab3c	add	x29, sp, #0x10
000000000048ab40	sub	sp, sp, #0x1e0
000000000048ab44	ldp	x9, x8, [x0, #0x18]
000000000048ab48	sub	x8, x8, x9
000000000048ab4c	asr	x8, x8, #3
000000000048ab50	mov	x9, #0xc235
000000000048ab54	movk	x9, #0x4f72, lsl #16
000000000048ab58	movk	x9, #0x2c23, lsl #32
000000000048ab5c	movk	x9, #0x34f7, lsl #48
000000000048ab60	mul	x8, x8, x9
000000000048ab64	cmp	x8, #0x1
000000000048ab68	b.hi	0x48abe8
000000000048ab6c	mov	x19, x0
000000000048ab70	adrp	x1, 274 ; 0x59c000
000000000048ab74	add	x1, x1, #0xdc
000000000048ab78	add	x0, sp, #0x10
000000000048ab7c	bl	__ZN7CDColorC1ERK8RGBColor
000000000048ab80	add	x0, sp, #0xf8
000000000048ab84	add	x1, sp, #0x10
000000000048ab88	mov	w2, #0x5
000000000048ab8c	bl	__ZN16GraphicPrimitiveC1ERK7CDColorNS_18PrimitiveOperationE
000000000048ab90	ldr	x8, [x19]
000000000048ab94	ldr	x8, [x8, #0x98]
000000000048ab98	add	x1, sp, #0xf8
000000000048ab9c	mov	x0, x19
000000000048aba0	blr	x8
000000000048aba4	adrp	x1, 274 ; 0x59c000
000000000048aba8	add	x1, x1, #0xdc
000000000048abac	mov	x0, sp
000000000048abb0	bl	__ZN7CDColorC1ERK8RGBColor
000000000048abb4	add	x0, sp, #0x10
000000000048abb8	mov	x1, sp
000000000048abbc	mov	w2, #0x6
000000000048abc0	bl	__ZN16GraphicPrimitiveC1ERK7CDColorNS_18PrimitiveOperationE
000000000048abc4	ldr	x8, [x19]
000000000048abc8	ldr	x8, [x8, #0x98]
000000000048abcc	add	x1, sp, #0x10
000000000048abd0	mov	x0, x19
000000000048abd4	blr	x8
000000000048abd8	add	x0, sp, #0x10
000000000048abdc	bl	__ZN16GraphicPrimitiveD2Ev
000000000048abe0	add	x0, sp, #0xf8
000000000048abe4	bl	__ZN16GraphicPrimitiveD2Ev
000000000048abe8	add	sp, sp, #0x1e0
000000000048abec	ldp	x29, x30, [sp, #0x10]
000000000048abf0	ldp	x20, x19, [sp], #0x20
000000000048abf4	ret
000000000048abf8	mov	x19, x0
000000000048abfc	add	x0, sp, #0x10
000000000048ac00	bl	__ZN16GraphicPrimitiveD2Ev
000000000048ac04	b	0x48ac10
000000000048ac08	b	0x48ac0c
000000000048ac0c	mov	x19, x0
000000000048ac10	add	x0, sp, #0xf8
000000000048ac14	bl	__ZN16GraphicPrimitiveD2Ev
000000000048ac18	mov	x0, x19
000000000048ac1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ErrorHighlighter::~ErrorHighlighter()`

- **符号原名**：`__ZN16ErrorHighlighterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000048b064	stp	x29, x30, [sp, #-0x10]!
000000000048b068	mov	x29, sp
000000000048b06c	bl	__ZN17ObjectHighlighterD2Ev
000000000048b070	ldp	x29, x30, [sp], #0x10
000000000048b074	b	0x5759a4 ; symbol stub for: __ZdlPv
```


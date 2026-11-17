# 类反汇编规范：`CDPictLikeThing`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPictLikeThing::SetPos(cs::PointTemplate3D<double> const&)` | 40 | Complex |
| `CDPictLikeThing::Modified()` | 6 | Medium |
| `CDPictLikeThing::Transform(cs::MatrixTemplate2D<double> const&)` | 108 | Complex |
| `CDPictLikeThing::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDPictLikeThing::GetOwnBounds() const` | 100 | Complex |
| `CDPictLikeThing::Near(cs::PointTemplate3D<double> const&) const` | 89 | Complex |
| `CDPictLikeThing::IsInPolygon(CwPoly const&) const` | 67 | Complex |
| `CDPictLikeThing::HighlightObject(ObjectHighlighterBase const&) const` | 158 | Complex |
| `CDPictLikeThing::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 4 | Trivial/Inline |
| `CDPictLikeThing::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 41 | Complex |
| `CDPictLikeThing::CreateUndoDeleteObject()` | 24 | Medium |
| `CDPictLikeThing::CanFlip() const` | 2 | Trivial/Inline |
| `CDPictLikeThing::CanRotate() const` | 2 | Trivial/Inline |
| `CDPictLikeThing::GetPos() const` | 17 | Medium |
| `CDPictLikeThing::Select()` | 1 | Trivial/Inline |
| `CDPictLikeThing::SetPaletteTool() const` | 1 | Trivial/Inline |
| `CDPictLikeThing::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDPictLikeThing::SetInternalRect(cs::RectTemplate<double> const&)` | 3 | Trivial/Inline |
| `CDPictLikeThing::GetInternalRect() const` | 3 | Trivial/Inline |
| `CDPictLikeThing::~CDPictLikeThing()` | 1 | Trivial/Inline |
| `CDPictLikeThing::~CDPictLikeThing()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPictLikeThing::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK15CDPictLikeThing15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：158 行

```asm
000000000008ab4c	sub	sp, sp, #0xe0
000000000008ab50	stp	d15, d14, [sp, #0x80]
000000000008ab54	stp	d13, d12, [sp, #0x90]
000000000008ab58	stp	d11, d10, [sp, #0xa0]
000000000008ab5c	stp	d9, d8, [sp, #0xb0]
000000000008ab60	stp	x20, x19, [sp, #0xc0]
000000000008ab64	stp	x29, x30, [sp, #0xd0]
000000000008ab68	add	x29, sp, #0xd0
000000000008ab6c	mov	x19, x1
000000000008ab70	mov	x20, x0
000000000008ab74	ldr	d0, [x0, #0x110]
000000000008ab78	fcmp	d0, #0.0
000000000008ab7c	b.ne	0x8aba8
000000000008ab80	mov	x0, x20
000000000008ab84	mov	x1, x19
000000000008ab88	ldp	x29, x30, [sp, #0xd0]
000000000008ab8c	ldp	x20, x19, [sp, #0xc0]
000000000008ab90	ldp	d9, d8, [sp, #0xb0]
000000000008ab94	ldp	d11, d10, [sp, #0xa0]
000000000008ab98	ldp	d13, d12, [sp, #0x90]
000000000008ab9c	ldp	d15, d14, [sp, #0x80]
000000000008aba0	add	sp, sp, #0xe0
000000000008aba4	b	__ZNK8CDObject15HighlightObjectERK21ObjectHighlighterBase
000000000008aba8	ldp	d9, d2, [x20, #0xf0]
000000000008abac	str	d2, [sp, #0x40]
000000000008abb0	ldp	d3, d1, [x20, #0x100]
000000000008abb4	stp	d3, d1, [sp, #0x18]
000000000008abb8	fadd	d1, d2, d1
000000000008abbc	fmov	d2, #0.50000000
000000000008abc0	fmul	d8, d1, d2
000000000008abc4	fadd	d1, d9, d3
000000000008abc8	fmul	d11, d1, d2
000000000008abcc	movi	d12, #0000000000000000
000000000008abd0	fsub	d15, d12, d8
000000000008abd4	fsub	d14, d12, d11
000000000008abd8	bl	0x575aac ; symbol stub for: ___sincos_stret
000000000008abdc	fneg	d2, d0
000000000008abe0	fmul	d3, d0, d12
000000000008abe4	fsub	d5, d1, d3
000000000008abe8	fmadd	d4, d1, d12, d0
000000000008abec	stp	d4, d5, [sp, #0x30]
000000000008abf0	fnmsub	d13, d1, d12, d0
000000000008abf4	fadd	d10, d1, d3
000000000008abf8	fmul	d2, d14, d2
000000000008abfc	fmadd	d2, d1, d15, d2
000000000008ac00	fmul	d0, d0, d15
000000000008ac04	fmadd	d0, d1, d14, d0
000000000008ac08	fadd	d12, d8, d2
000000000008ac0c	fadd	d14, d11, d0
000000000008ac10	adrp	x0, 1419 ; 0x615000
000000000008ac14	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
000000000008ac18	bl	__Z13GetPrefDoublePKc
000000000008ac1c	fmov	d8, d0
000000000008ac20	mov	x0, x20
000000000008ac24	bl	__ZNK8CDObject8GetScaleEv
000000000008ac28	ldr	d0, [x0, #0x8]
000000000008ac2c	fmul	d8, d8, d0
000000000008ac30	ldr	d0, [sp, #0x40]
000000000008ac34	fsub	d15, d0, d8
000000000008ac38	fsub	d9, d9, d8
000000000008ac3c	mov	x0, x20
000000000008ac40	bl	__ZNK8CDObject8GetScaleEv
000000000008ac44	mov	x1, x0
000000000008ac48	add	x0, sp, #0x60
000000000008ac4c	bl	__ZN6CwPolyC1EPK8DocScale
000000000008ac50	str	d13, [sp, #0x10]
000000000008ac54	fmul	d13, d13, d9
000000000008ac58	ldr	d0, [sp, #0x38]
000000000008ac5c	fmadd	d0, d0, d15, d13
000000000008ac60	str	d12, [sp, #0x40]
000000000008ac64	fadd	d1, d12, d0
000000000008ac68	fmov	d12, d10
000000000008ac6c	fmul	d9, d10, d9
000000000008ac70	ldr	d0, [sp, #0x30]
000000000008ac74	fmov	d11, d0
000000000008ac78	fmadd	d0, d0, d15, d9
000000000008ac7c	str	d14, [sp, #0x28]
000000000008ac80	fadd	d0, d14, d0
000000000008ac84	stp	d0, d1, [sp]
000000000008ac88	stp	d1, d0, [sp, #0x48]
000000000008ac8c	str	xzr, [sp, #0x58]
000000000008ac90	add	x0, sp, #0x60
000000000008ac94	add	x1, sp, #0x48
000000000008ac98	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000008ac9c	ldr	d0, [sp, #0x20]
000000000008aca0	fadd	d14, d0, d8
000000000008aca4	ldp	d10, d1, [sp, #0x38]
000000000008aca8	fmadd	d0, d10, d14, d13
000000000008acac	fadd	d0, d1, d0
000000000008acb0	fmov	d13, d11
000000000008acb4	fmadd	d1, d11, d14, d9
000000000008acb8	ldr	d11, [sp, #0x28]
000000000008acbc	fadd	d1, d11, d1
000000000008acc0	stp	d0, d1, [sp, #0x48]
000000000008acc4	str	xzr, [sp, #0x58]
000000000008acc8	add	x0, sp, #0x60
000000000008accc	add	x1, sp, #0x48
000000000008acd0	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000008acd4	ldp	d1, d0, [sp, #0x10]
000000000008acd8	fadd	d0, d0, d8
000000000008acdc	fmul	d8, d1, d0
000000000008ace0	fmadd	d1, d10, d14, d8
000000000008ace4	ldr	d2, [sp, #0x40]
000000000008ace8	fadd	d1, d2, d1
000000000008acec	fmul	d9, d12, d0
000000000008acf0	fmadd	d0, d13, d14, d9
000000000008acf4	fadd	d0, d11, d0
000000000008acf8	stp	d1, d0, [sp, #0x48]
000000000008acfc	str	xzr, [sp, #0x58]
000000000008ad00	add	x0, sp, #0x60
000000000008ad04	add	x1, sp, #0x48
000000000008ad08	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000008ad0c	fmadd	d0, d10, d15, d8
000000000008ad10	ldr	d1, [sp, #0x40]
000000000008ad14	fadd	d0, d1, d0
000000000008ad18	fmadd	d1, d13, d15, d9
000000000008ad1c	fadd	d1, d11, d1
000000000008ad20	stp	d0, d1, [sp, #0x48]
000000000008ad24	str	xzr, [sp, #0x58]
000000000008ad28	add	x0, sp, #0x60
000000000008ad2c	add	x1, sp, #0x48
000000000008ad30	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000008ad34	ldr	d1, [sp, #0x8]
000000000008ad38	ldr	d0, [sp]
000000000008ad3c	stp	d1, d0, [sp, #0x48]
000000000008ad40	str	xzr, [sp, #0x58]
000000000008ad44	add	x0, sp, #0x60
000000000008ad48	add	x1, sp, #0x48
000000000008ad4c	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000008ad50	ldr	x8, [x19]
000000000008ad54	ldr	x8, [x8, #0x70]
000000000008ad58	add	x1, sp, #0x60
000000000008ad5c	mov	x0, x19
000000000008ad60	blr	x8
000000000008ad64	ldr	x0, [sp, #0x60]
000000000008ad68	cbz	x0, 0x8ad74
000000000008ad6c	str	x0, [sp, #0x68]
000000000008ad70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008ad74	ldp	x29, x30, [sp, #0xd0]
000000000008ad78	ldp	x20, x19, [sp, #0xc0]
000000000008ad7c	ldp	d9, d8, [sp, #0xb0]
000000000008ad80	ldp	d11, d10, [sp, #0xa0]
000000000008ad84	ldp	d13, d12, [sp, #0x90]
000000000008ad88	ldp	d15, d14, [sp, #0x80]
000000000008ad8c	add	sp, sp, #0xe0
000000000008ad90	ret
000000000008ad94	b	0x8ada8
000000000008ad98	b	0x8ada8
000000000008ad9c	b	0x8ada8
000000000008ada0	b	0x8ada8
000000000008ada4	b	0x8ada8
000000000008ada8	mov	x19, x0
000000000008adac	ldr	x0, [sp, #0x60]
000000000008adb0	cbz	x0, 0x8adbc
000000000008adb4	str	x0, [sp, #0x68]
000000000008adb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008adbc	mov	x0, x19
000000000008adc0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPictLikeThing::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN15CDPictLikeThing9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
000000000008a528	sub	sp, sp, #0x60
000000000008a52c	stp	d9, d8, [sp, #0x20]
000000000008a530	stp	x22, x21, [sp, #0x30]
000000000008a534	stp	x20, x19, [sp, #0x40]
000000000008a538	stp	x29, x30, [sp, #0x50]
000000000008a53c	add	x29, sp, #0x50
000000000008a540	mov	x19, x1
000000000008a544	mov	x20, x0
000000000008a548	mov	w0, #0x48
000000000008a54c	bl	0x5759bc ; symbol stub for: __Znwm
000000000008a550	mov	x21, x0
000000000008a554	mov	x1, x20
000000000008a558	bl	__ZN26UndoTransformPictLikeThingC2EP15CDPictLikeThing
000000000008a55c	ldr	x8, [x20]
000000000008a560	ldr	x8, [x8, #0x1c8]
000000000008a564	mov	x0, x20
000000000008a568	mov	x1, x21
000000000008a56c	mov	w2, #0x1
000000000008a570	blr	x8
000000000008a574	ldr	x8, [x20]
000000000008a578	ldr	x8, [x8, #0xb0]
000000000008a57c	mov	x0, x20
000000000008a580	blr	x8
000000000008a584	ldr	x8, [x20]
000000000008a588	ldr	x8, [x8, #0x130]
000000000008a58c	mov	x0, x20
000000000008a590	blr	x8
000000000008a594	tbz	w0, #0x0, 0x8a640
000000000008a598	ldp	d9, d8, [x19]
000000000008a59c	fmov	d0, d8
000000000008a5a0	fmov	d1, d9
000000000008a5a4	bl	0x575b54 ; symbol stub for: _atan2
000000000008a5a8	fcmp	d0, #0.0
000000000008a5ac	b.eq	0x8a644
000000000008a5b0	ldp	d2, d0, [x20, #0x100]
000000000008a5b4	ldr	d1, [x20, #0xf8]
000000000008a5b8	fadd	d3, d1, d0
000000000008a5bc	fmov	d4, #0.50000000
000000000008a5c0	fmul	d3, d3, d4
000000000008a5c4	mov	x1, x20
000000000008a5c8	ldr	d5, [x1, #0xf0]!
000000000008a5cc	fadd	d6, d5, d2
000000000008a5d0	fmul	d4, d6, d4
000000000008a5d4	ldp	d6, d7, [x19, #0x10]
000000000008a5d8	fmul	d6, d6, d4
000000000008a5dc	fmadd	d6, d9, d3, d6
000000000008a5e0	ldp	d16, d17, [x19, #0x20]
000000000008a5e4	fadd	d6, d16, d6
000000000008a5e8	fmul	d7, d4, d7
000000000008a5ec	fmadd	d7, d8, d3, d7
000000000008a5f0	fadd	d7, d17, d7
000000000008a5f4	fsub	d3, d6, d3
000000000008a5f8	fsub	d4, d7, d4
000000000008a5fc	fadd	d1, d1, d3
000000000008a600	fadd	d5, d5, d4
000000000008a604	str	d5, [x1]
000000000008a608	fadd	d5, d0, d3
000000000008a60c	fadd	d0, d2, d4
000000000008a610	str	d1, [x20, #0xf8]
000000000008a614	stp	d0, d5, [x20, #0x100]
000000000008a618	ldr	x8, [x20]
000000000008a61c	ldr	x8, [x8, #0x440]
000000000008a620	mov	x0, x20
000000000008a624	blr	x8
000000000008a628	ldp	d1, d0, [x19]
000000000008a62c	bl	0x575b54 ; symbol stub for: _atan2
000000000008a630	ldr	d1, [x20, #0x110]
000000000008a634	fadd	d0, d0, d1
000000000008a638	str	d0, [x20, #0x110]
000000000008a63c	b	0x8a6a0
000000000008a640	ldp	d9, d8, [x19]
000000000008a644	ldp	d1, d0, [x20, #0xf0]
000000000008a648	ldp	d2, d3, [x19, #0x10]
000000000008a64c	fmul	d4, d1, d2
000000000008a650	fmadd	d4, d9, d0, d4
000000000008a654	ldp	d5, d6, [x19, #0x20]
000000000008a658	fadd	d4, d5, d4
000000000008a65c	fmul	d1, d1, d3
000000000008a660	fmadd	d0, d8, d0, d1
000000000008a664	fadd	d0, d6, d0
000000000008a668	ldp	d7, d1, [x20, #0x100]
000000000008a66c	fmul	d2, d2, d7
000000000008a670	fmadd	d2, d9, d1, d2
000000000008a674	fadd	d2, d5, d2
000000000008a678	fmul	d3, d3, d7
000000000008a67c	fmadd	d1, d8, d1, d3
000000000008a680	fadd	d1, d6, d1
000000000008a684	stp	d0, d4, [sp]
000000000008a688	stp	d1, d2, [sp, #0x10]
000000000008a68c	ldr	x8, [x20]
000000000008a690	ldr	x8, [x8, #0x440]
000000000008a694	mov	x1, sp
000000000008a698	mov	x0, x20
000000000008a69c	blr	x8
000000000008a6a0	mov	x0, x20
000000000008a6a4	mov	x1, x19
000000000008a6a8	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate2DIdEE
000000000008a6ac	ldp	x29, x30, [sp, #0x50]
000000000008a6b0	ldp	x20, x19, [sp, #0x40]
000000000008a6b4	ldp	x22, x21, [sp, #0x30]
000000000008a6b8	ldp	d9, d8, [sp, #0x20]
000000000008a6bc	add	sp, sp, #0x60
000000000008a6c0	ret
000000000008a6c4	mov	x19, x0
000000000008a6c8	mov	x0, x21
000000000008a6cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008a6d0	mov	x0, x19
000000000008a6d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPictLikeThing::GetOwnBounds() const`

- **符号原名**：`__ZNK15CDPictLikeThing12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
000000000008a74c	sub	sp, sp, #0x70
000000000008a750	stp	d15, d14, [sp, #0x10]
000000000008a754	stp	d13, d12, [sp, #0x20]
000000000008a758	stp	d11, d10, [sp, #0x30]
000000000008a75c	stp	d9, d8, [sp, #0x40]
000000000008a760	stp	x20, x19, [sp, #0x50]
000000000008a764	stp	x29, x30, [sp, #0x60]
000000000008a768	add	x29, sp, #0x60
000000000008a76c	mov	x19, x8
000000000008a770	ldr	d0, [x0, #0x110]
000000000008a774	fcmp	d0, #0.0
000000000008a778	b.ne	0x8a788
000000000008a77c	ldp	q0, q1, [x0, #0xf0]
000000000008a780	stp	q0, q1, [x19]
000000000008a784	b	0x8a8bc
000000000008a788	ldp	d9, d8, [x0, #0xf0]
000000000008a78c	ldp	d3, d10, [x0, #0x100]
000000000008a790	str	d3, [sp, #0x8]
000000000008a794	fadd	d1, d8, d10
000000000008a798	fmov	d2, #0.50000000
000000000008a79c	fmul	d12, d1, d2
000000000008a7a0	fadd	d1, d9, d3
000000000008a7a4	fmul	d13, d1, d2
000000000008a7a8	movi	d14, #0000000000000000
000000000008a7ac	fsub	d15, d14, d12
000000000008a7b0	fsub	d11, d14, d13
000000000008a7b4	bl	0x575aac ; symbol stub for: ___sincos_stret
000000000008a7b8	fneg	d2, d0
000000000008a7bc	fmul	d3, d0, d14
000000000008a7c0	fadd	d4, d1, d3
000000000008a7c4	fnmsub	d5, d1, d14, d0
000000000008a7c8	fmadd	d6, d1, d14, d0
000000000008a7cc	fsub	d3, d1, d3
000000000008a7d0	fmul	d0, d0, d11
000000000008a7d4	fmadd	d0, d1, d15, d0
000000000008a7d8	fmul	d2, d15, d2
000000000008a7dc	fmadd	d1, d1, d11, d2
000000000008a7e0	fadd	d0, d12, d0
000000000008a7e4	fadd	d1, d13, d1
000000000008a7e8	fmul	d2, d6, d9
000000000008a7ec	fmadd	d7, d4, d8, d2
000000000008a7f0	fadd	d7, d7, d0
000000000008a7f4	fmul	d16, d3, d9
000000000008a7f8	fmadd	d17, d5, d8, d16
000000000008a7fc	fadd	d17, d17, d1
000000000008a800	fcmp	d13, d17
000000000008a804	fcsel	d18, d13, d17, mi
000000000008a808	fcsel	d17, d13, d17, gt
000000000008a80c	fcmp	d12, d7
000000000008a810	fcsel	d19, d12, d7, mi
000000000008a814	fcsel	d7, d12, d7, gt
000000000008a818	fmadd	d2, d4, d10, d2
000000000008a81c	fadd	d2, d2, d0
000000000008a820	fmadd	d16, d5, d10, d16
000000000008a824	fadd	d16, d16, d1
000000000008a828	fcmp	d18, d16
000000000008a82c	fcsel	d18, d18, d16, mi
000000000008a830	fcmp	d19, d2
000000000008a834	fcsel	d19, d19, d2, mi
000000000008a838	fcmp	d17, d16
000000000008a83c	fcsel	d16, d17, d16, gt
000000000008a840	fcmp	d7, d2
000000000008a844	fcsel	d2, d7, d2, gt
000000000008a848	ldr	d17, [sp, #0x8]
000000000008a84c	fmul	d6, d6, d17
000000000008a850	fmadd	d7, d4, d10, d6
000000000008a854	fadd	d7, d7, d0
000000000008a858	fmul	d3, d3, d17
000000000008a85c	fmadd	d17, d5, d10, d3
000000000008a860	fadd	d17, d17, d1
000000000008a864	fcmp	d18, d17
000000000008a868	fcsel	d18, d18, d17, mi
000000000008a86c	fcmp	d19, d7
000000000008a870	fcsel	d19, d19, d7, mi
000000000008a874	fcmp	d16, d17
000000000008a878	fcsel	d16, d16, d17, gt
000000000008a87c	fcmp	d2, d7
000000000008a880	fcsel	d2, d2, d7, gt
000000000008a884	fmadd	d4, d4, d8, d6
000000000008a888	fadd	d0, d4, d0
000000000008a88c	fmadd	d3, d5, d8, d3
000000000008a890	fadd	d1, d3, d1
000000000008a894	fcmp	d18, d1
000000000008a898	fcsel	d3, d18, d1, mi
000000000008a89c	fcmp	d19, d0
000000000008a8a0	fcsel	d4, d19, d0, mi
000000000008a8a4	stp	d3, d4, [x19]
000000000008a8a8	fcmp	d16, d1
000000000008a8ac	fcsel	d1, d16, d1, gt
000000000008a8b0	fcmp	d2, d0
000000000008a8b4	fcsel	d0, d2, d0, gt
000000000008a8b8	stp	d1, d0, [x19, #0x10]
000000000008a8bc	ldp	x29, x30, [sp, #0x60]
000000000008a8c0	ldp	x20, x19, [sp, #0x50]
000000000008a8c4	ldp	d9, d8, [sp, #0x40]
000000000008a8c8	ldp	d11, d10, [sp, #0x30]
000000000008a8cc	ldp	d13, d12, [sp, #0x20]
000000000008a8d0	ldp	d15, d14, [sp, #0x10]
000000000008a8d4	add	sp, sp, #0x70
000000000008a8d8	ret
```

### `CDPictLikeThing::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK15CDPictLikeThing4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
000000000008a8dc	sub	sp, sp, #0x90
000000000008a8e0	stp	d15, d14, [sp, #0x30]
000000000008a8e4	stp	d13, d12, [sp, #0x40]
000000000008a8e8	stp	d11, d10, [sp, #0x50]
000000000008a8ec	stp	d9, d8, [sp, #0x60]
000000000008a8f0	stp	x20, x19, [sp, #0x70]
000000000008a8f4	stp	x29, x30, [sp, #0x80]
000000000008a8f8	add	x29, sp, #0x80
000000000008a8fc	mov	x19, x1
000000000008a900	mov	x20, x0
000000000008a904	ldr	x8, [x0]
000000000008a908	ldr	x9, [x8, #0x1d0]
000000000008a90c	add	x8, sp, #0x10
000000000008a910	blr	x9
000000000008a914	mov	x0, x20
000000000008a918	bl	__ZNK8CDObject18GetInternToleranceEv
000000000008a91c	ldp	d2, d1, [sp, #0x10]
000000000008a920	fsub	d10, d1, d0
000000000008a924	fsub	d9, d2, d0
000000000008a928	ldp	d2, d1, [sp, #0x20]
000000000008a92c	fadd	d11, d0, d1
000000000008a930	fadd	d6, d0, d2
000000000008a934	ldr	d0, [x20, #0x110]
000000000008a938	fcmp	d0, #0.0
000000000008a93c	b.ne	0x8a970
000000000008a940	ldp	d2, d0, [x19]
000000000008a944	adrp	x8, 1278 ; 0x588000
000000000008a948	ldr	d1, [x8, #0x3a0]
000000000008a94c	fadd	d3, d2, d1
000000000008a950	fadd	d4, d11, d1
000000000008a954	fadd	d5, d0, d1
000000000008a958	fcmp	d10, d3
000000000008a95c	fccmp	d4, d2, #0x4, ls
000000000008a960	fccmp	d9, d5, #0x2, gt
000000000008a964	b.hi	0x8aa08
000000000008a968	fadd	d1, d6, d1
000000000008a96c	b	0x8aa18
000000000008a970	fadd	d1, d10, d11
000000000008a974	fmov	d2, #0.50000000
000000000008a978	fmul	d12, d1, d2
000000000008a97c	fadd	d1, d9, d6
000000000008a980	fmul	d13, d1, d2
000000000008a984	movi	d14, #0000000000000000
000000000008a988	fsub	d15, d14, d12
000000000008a98c	fsub	d8, d14, d13
000000000008a990	str	d6, [sp, #0x8]
000000000008a994	bl	0x575aac ; symbol stub for: ___sincos_stret
000000000008a998	fneg	d2, d0
000000000008a99c	fmul	d3, d0, d14
000000000008a9a0	fadd	d4, d1, d3
000000000008a9a4	fnmsub	d5, d1, d14, d0
000000000008a9a8	fmadd	d6, d1, d14, d0
000000000008a9ac	fsub	d3, d1, d3
000000000008a9b0	fmul	d0, d0, d8
000000000008a9b4	fmadd	d0, d1, d15, d0
000000000008a9b8	fmul	d2, d15, d2
000000000008a9bc	fmadd	d1, d1, d8, d2
000000000008a9c0	fadd	d0, d12, d0
000000000008a9c4	fadd	d1, d13, d1
000000000008a9c8	ldp	d2, d7, [x19]
000000000008a9cc	fmul	d6, d6, d7
000000000008a9d0	fmadd	d4, d4, d2, d6
000000000008a9d4	fadd	d4, d0, d4
000000000008a9d8	fmul	d0, d3, d7
000000000008a9dc	fmadd	d0, d5, d2, d0
000000000008a9e0	fadd	d0, d1, d0
000000000008a9e4	adrp	x8, 1278 ; 0x588000
000000000008a9e8	ldr	d1, [x8, #0x3a0]
000000000008a9ec	fadd	d2, d4, d1
000000000008a9f0	fadd	d3, d11, d1
000000000008a9f4	fadd	d5, d0, d1
000000000008a9f8	fcmp	d10, d2
000000000008a9fc	fccmp	d3, d4, #0x4, ls
000000000008aa00	fccmp	d9, d5, #0x2, gt
000000000008aa04	b.ls	0x8aa10
000000000008aa08	mov	w0, #0x0
000000000008aa0c	b	0x8aa20
000000000008aa10	ldr	d2, [sp, #0x8]
000000000008aa14	fadd	d1, d2, d1
000000000008aa18	fcmp	d1, d0
000000000008aa1c	cset	w0, gt
000000000008aa20	ldp	x29, x30, [sp, #0x80]
000000000008aa24	ldp	x20, x19, [sp, #0x70]
000000000008aa28	ldp	d9, d8, [sp, #0x60]
000000000008aa2c	ldp	d11, d10, [sp, #0x50]
000000000008aa30	ldp	d13, d12, [sp, #0x40]
000000000008aa34	ldp	d15, d14, [sp, #0x30]
000000000008aa38	add	sp, sp, #0x90
000000000008aa3c	ret
```

### `CDPictLikeThing::IsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK15CDPictLikeThing11IsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000008aa40	sub	sp, sp, #0x90
000000000008aa44	stp	d15, d14, [sp, #0x30]
000000000008aa48	stp	d13, d12, [sp, #0x40]
000000000008aa4c	stp	d11, d10, [sp, #0x50]
000000000008aa50	stp	d9, d8, [sp, #0x60]
000000000008aa54	stp	x20, x19, [sp, #0x70]
000000000008aa58	stp	x29, x30, [sp, #0x80]
000000000008aa5c	add	x29, sp, #0x80
000000000008aa60	mov	x19, x1
000000000008aa64	ldr	d0, [x0, #0x110]
000000000008aa68	fcmp	d0, #0.0
000000000008aa6c	b.ne	0x8aa84
000000000008aa70	ldr	x8, [x0]
000000000008aa74	ldr	x9, [x8, #0x1d0]
000000000008aa78	add	x8, sp, #0x10
000000000008aa7c	blr	x9
000000000008aa80	b	0x8ab20
000000000008aa84	ldp	d9, d8, [x0, #0xf0]
000000000008aa88	ldp	d11, d10, [x0, #0x100]
000000000008aa8c	fadd	d1, d8, d10
000000000008aa90	fmov	d2, #0.50000000
000000000008aa94	fmul	d3, d1, d2
000000000008aa98	str	d3, [sp, #0x8]
000000000008aa9c	fadd	d1, d9, d11
000000000008aaa0	fmul	d13, d1, d2
000000000008aaa4	movi	d14, #0000000000000000
000000000008aaa8	fsub	d15, d14, d3
000000000008aaac	fsub	d12, d14, d13
000000000008aab0	bl	0x575aac ; symbol stub for: ___sincos_stret
000000000008aab4	fneg	d2, d0
000000000008aab8	fmul	d3, d0, d14
000000000008aabc	fadd	d4, d1, d3
000000000008aac0	fnmsub	d5, d1, d14, d0
000000000008aac4	fmadd	d6, d1, d14, d0
000000000008aac8	fsub	d3, d1, d3
000000000008aacc	fmul	d0, d0, d12
000000000008aad0	fmadd	d0, d1, d15, d0
000000000008aad4	fmul	d2, d15, d2
000000000008aad8	fmadd	d1, d1, d12, d2
000000000008aadc	ldr	d2, [sp, #0x8]
000000000008aae0	fadd	d0, d2, d0
000000000008aae4	fadd	d1, d13, d1
000000000008aae8	fmul	d2, d6, d9
000000000008aaec	fmadd	d2, d4, d8, d2
000000000008aaf0	fadd	d2, d2, d0
000000000008aaf4	fmul	d7, d3, d9
000000000008aaf8	fmadd	d7, d5, d8, d7
000000000008aafc	fadd	d7, d7, d1
000000000008ab00	fmul	d6, d6, d11
000000000008ab04	fmadd	d4, d4, d10, d6
000000000008ab08	fadd	d0, d4, d0
000000000008ab0c	fmul	d3, d3, d11
000000000008ab10	fmadd	d3, d5, d10, d3
000000000008ab14	stp	d7, d2, [sp, #0x10]
000000000008ab18	fadd	d1, d3, d1
000000000008ab1c	stp	d1, d0, [sp, #0x20]
000000000008ab20	add	x1, sp, #0x10
000000000008ab24	mov	x0, x19
000000000008ab28	bl	__ZNK6CwPoly8IsInsideERKN2cs12RectTemplateIdEE
000000000008ab2c	ldp	x29, x30, [sp, #0x80]
000000000008ab30	ldp	x20, x19, [sp, #0x70]
000000000008ab34	ldp	d9, d8, [sp, #0x60]
000000000008ab38	ldp	d11, d10, [sp, #0x50]
000000000008ab3c	ldp	d13, d12, [sp, #0x40]
000000000008ab40	ldp	d15, d14, [sp, #0x30]
000000000008ab44	add	sp, sp, #0x90
000000000008ab48	ret
```

### `CDPictLikeThing::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN15CDPictLikeThing4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000008ae00	sub	sp, sp, #0x70
000000000008ae04	stp	x22, x21, [sp, #0x40]
000000000008ae08	stp	x20, x19, [sp, #0x50]
000000000008ae0c	stp	x29, x30, [sp, #0x60]
000000000008ae10	add	x29, sp, #0x60
000000000008ae14	mov	x19, x3
000000000008ae18	mov	x20, x2
000000000008ae1c	mov	x21, x1
000000000008ae20	mov	x22, x0
000000000008ae24	ldr	x8, [x0]
000000000008ae28	ldr	x9, [x8, #0x1d0]
000000000008ae2c	add	x8, sp, #0x20
000000000008ae30	blr	x9
000000000008ae34	cbz	w21, 0x8ae4c
000000000008ae38	ldr	d1, [x20, #0x8]
000000000008ae3c	ldp	d0, d2, [sp, #0x28]
000000000008ae40	fmov	d3, #2.00000000
000000000008ae44	fnmsub	d1, d1, d3, d2
000000000008ae48	b	0x8ae60
000000000008ae4c	ldr	d0, [x20]
000000000008ae50	fmov	d2, #2.00000000
000000000008ae54	ldr	d3, [sp, #0x38]
000000000008ae58	ldr	d1, [sp, #0x20]
000000000008ae5c	fnmsub	d0, d0, d2, d3
000000000008ae60	stp	d0, d1, [sp, #0x8]
000000000008ae64	str	xzr, [sp, #0x18]
000000000008ae68	ldr	x8, [x22]
000000000008ae6c	ldr	x8, [x8, #0x200]
000000000008ae70	add	x1, sp, #0x8
000000000008ae74	mov	x0, x22
000000000008ae78	blr	x8
000000000008ae7c	mov	x0, x22
000000000008ae80	mov	x1, x21
000000000008ae84	mov	x2, x20
000000000008ae88	mov	x3, x19
000000000008ae8c	bl	__ZN8CDObject4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb
000000000008ae90	ldp	x29, x30, [sp, #0x60]
000000000008ae94	ldp	x20, x19, [sp, #0x50]
000000000008ae98	ldp	x22, x21, [sp, #0x40]
000000000008ae9c	add	sp, sp, #0x70
000000000008aea0	ret
```

### `CDPictLikeThing::SetPos(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN15CDPictLikeThing6SetPosERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000008a3e8	sub	sp, sp, #0x50
000000000008a3ec	stp	x22, x21, [sp, #0x20]
000000000008a3f0	stp	x20, x19, [sp, #0x30]
000000000008a3f4	stp	x29, x30, [sp, #0x40]
000000000008a3f8	add	x29, sp, #0x40
000000000008a3fc	mov	x20, x1
000000000008a400	mov	x19, x0
000000000008a404	mov	w0, #0x38
000000000008a408	bl	0x5759bc ; symbol stub for: __Znwm
000000000008a40c	mov	x21, x0
000000000008a410	mov	x1, x19
000000000008a414	bl	__ZN14UndoMoveObjectC1EP8CDObject
000000000008a418	ldr	x8, [x19]
000000000008a41c	ldr	x8, [x8, #0x1c8]
000000000008a420	mov	x0, x19
000000000008a424	mov	x1, x21
000000000008a428	mov	w2, #0x0
000000000008a42c	blr	x8
000000000008a430	ldr	q0, [x20]
000000000008a434	ext.16b	v0, v0, v0, #0x8
000000000008a438	ldp	q1, q2, [x19, #0xf0]
000000000008a43c	fsub.2d	v0, v0, v1
000000000008a440	fadd.2d	v1, v1, v0
000000000008a444	fadd.2d	v0, v2, v0
000000000008a448	stp	q1, q0, [sp]
000000000008a44c	ldr	x8, [x19]
000000000008a450	ldr	x8, [x8, #0x440]
000000000008a454	mov	x1, sp
000000000008a458	mov	x0, x19
000000000008a45c	blr	x8
000000000008a460	ldp	x29, x30, [sp, #0x40]
000000000008a464	ldp	x20, x19, [sp, #0x30]
000000000008a468	ldp	x22, x21, [sp, #0x20]
000000000008a46c	add	sp, sp, #0x50
000000000008a470	ret
000000000008a474	mov	x19, x0
000000000008a478	mov	x0, x21
000000000008a47c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008a480	mov	x0, x19
000000000008a484	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPictLikeThing::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN15CDPictLikeThing23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000008a6d8	stp	x22, x21, [sp, #-0x30]!
000000000008a6dc	stp	x20, x19, [sp, #0x10]
000000000008a6e0	stp	x29, x30, [sp, #0x20]
000000000008a6e4	add	x29, sp, #0x20
000000000008a6e8	ldr	x21, [x0, #0x70]
000000000008a6ec	ldp	x19, x8, [x21, #0x150]
000000000008a6f0	cmp	x19, x8
000000000008a6f4	b.eq	0x8a714
000000000008a6f8	ldr	x9, [x19]
000000000008a6fc	cmp	x9, x0
000000000008a700	b.eq	0x8a714
000000000008a704	add	x19, x19, #0x8
000000000008a708	cmp	x19, x8
000000000008a70c	b.ne	0x8a6f8
000000000008a710	mov	x19, x8
000000000008a714	cmp	x19, x8
000000000008a718	b.eq	0x8a73c
000000000008a71c	add	x1, x19, #0x8
000000000008a720	subs	x20, x8, x1
000000000008a724	b.eq	0x8a734
000000000008a728	mov	x0, x19
000000000008a72c	mov	x2, x20
000000000008a730	bl	0x575e9c ; symbol stub for: _memmove
000000000008a734	add	x8, x19, x20
000000000008a738	str	x8, [x21, #0x158]
000000000008a73c	ldp	x29, x30, [sp, #0x20]
000000000008a740	ldp	x20, x19, [sp, #0x10]
000000000008a744	ldp	x22, x21, [sp], #0x30
000000000008a748	ret
```

### `CDPictLikeThing::CreateUndoDeleteObject()`

- **符号原名**：`__ZN15CDPictLikeThing22CreateUndoDeleteObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000008af2c	stp	x20, x19, [sp, #-0x20]!
000000000008af30	stp	x29, x30, [sp, #0x10]
000000000008af34	add	x29, sp, #0x10
000000000008af38	mov	x19, x0
000000000008af3c	mov	w0, #0x20
000000000008af40	bl	0x5759bc ; symbol stub for: __Znwm
000000000008af44	mov	x20, x0
000000000008af48	ldr	x8, [x19, #0x70]
000000000008af4c	ldr	x1, [x8, #0x8]
000000000008af50	mov	w2, #0xcf
000000000008af54	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000008af58	adrp	x8, 1525 ; 0x67f000
000000000008af5c	add	x8, x8, #0xe90
000000000008af60	str	x8, [x20]
000000000008af64	str	x19, [x20, #0x18]
000000000008af68	mov	x0, x20
000000000008af6c	ldp	x29, x30, [sp, #0x10]
000000000008af70	ldp	x20, x19, [sp], #0x20
000000000008af74	ret
000000000008af78	mov	x19, x0
000000000008af7c	mov	x0, x20
000000000008af80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008af84	mov	x0, x19
000000000008af88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPictLikeThing::GetPos() const`

- **符号原名**：`__ZNK15CDPictLikeThing6GetPosEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000008afbc	sub	sp, sp, #0x40
000000000008afc0	stp	x20, x19, [sp, #0x20]
000000000008afc4	stp	x29, x30, [sp, #0x30]
000000000008afc8	add	x29, sp, #0x30
000000000008afcc	mov	x19, x8
000000000008afd0	ldr	x8, [x0]
000000000008afd4	ldr	x9, [x8, #0x1d8]
000000000008afd8	mov	x8, sp
000000000008afdc	blr	x9
000000000008afe0	ldr	q0, [sp]
000000000008afe4	ext.16b	v0, v0, v0, #0x8
000000000008afe8	str	q0, [x19]
000000000008afec	str	xzr, [x19, #0x10]
000000000008aff0	ldp	x29, x30, [sp, #0x30]
000000000008aff4	ldp	x20, x19, [sp, #0x20]
000000000008aff8	add	sp, sp, #0x40
000000000008affc	ret
```

### `CDPictLikeThing::Modified()`

- **符号原名**：`__ZN15CDPictLikeThing8ModifiedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000008a488	ldrb	w8, [x0, #0x39]
000000000008a48c	cbz	w8, 0x8a49c
000000000008a490	ldr	x8, [x0]
000000000008a494	ldr	x1, [x8, #0x1c0]
000000000008a498	br	x1
000000000008a49c	ret
```


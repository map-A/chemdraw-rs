# 类反汇编规范：`CDConstraint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDConstraint::CDConstraint(Page const*)` | 16 | Medium |
| `CDConstraint::~CDConstraint()` | 23 | Medium |
| `CDConstraint::~CDConstraint()` | 1 | Trivial/Inline |
| `CDConstraint::~CDConstraint()` | 1 | Trivial/Inline |
| `CDConstraint::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 4 | Trivial/Inline |
| `CDConstraint::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDConstraint::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)` | 72 | Complex |
| `CDConstraint::RemoveTag(CDObjectTag*)` | 47 | Complex |
| `CDConstraint::ValidSetting(CDXDatumID) const` | 13 | Medium |
| `CDConstraint::GetChildHighlightObjects() const` | 7 | Medium |
| `CDConstraint::CanCopy() const` | 21 | Medium |
| `CDConstraint::CreateUndoDeleteObject()` | 24 | Medium |
| `CDConstraint::WriteCDX(CdSelection const&, int&) const` | 138 | Complex |
| `CDConstraint::CanFlip() const` | 2 | Trivial/Inline |
| `CDConstraint::CanRotate() const` | 2 | Trivial/Inline |
| `CDConstraint::CanScale() const` | 2 | Trivial/Inline |
| `CDConstraint::SetGroup(CDGroupLikeThing*)` | 1 | Trivial/Inline |
| `CDConstraint::SetPos(cs::PointTemplate3D<double> const&)` | 1 | Trivial/Inline |
| `CDConstraint::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDConstraint::SetColor(CDColor const&)` | 11 | Medium |
| `CDConstraint::Select()` | 1 | Trivial/Inline |
| `CDConstraint::SetPaletteTool() const` | 1 | Trivial/Inline |
| `CDConstraint::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDConstraint::GetOwnBounds() const` | 3 | Trivial/Inline |
| `CDConstraint::GetPos() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDConstraint::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK12CDConstraint8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
000000000017d8d0	sub	sp, sp, #0x90
000000000017d8d4	stp	x28, x27, [sp, #0x30]
000000000017d8d8	stp	x26, x25, [sp, #0x40]
000000000017d8dc	stp	x24, x23, [sp, #0x50]
000000000017d8e0	stp	x22, x21, [sp, #0x60]
000000000017d8e4	stp	x20, x19, [sp, #0x70]
000000000017d8e8	stp	x29, x30, [sp, #0x80]
000000000017d8ec	add	x29, sp, #0x80
000000000017d8f0	mov	x22, x2
000000000017d8f4	mov	x20, x1
000000000017d8f8	mov	x21, x0
000000000017d8fc	mov	w0, #0x170
000000000017d900	bl	0x5759bc ; symbol stub for: __Znwm
000000000017d904	mov	x19, x0
000000000017d908	ldr	w1, [x21, #0x2c]
000000000017d90c	bl	0x5738ec ; symbol stub for: __ZN13CDXConstraintC1Ei
000000000017d910	ldr	w8, [x21, #0x28]
000000000017d914	tbnz	w8, #0x1f, 0x17d928
000000000017d918	ldr	w9, [x19, #0xf0]
000000000017d91c	orr	w9, w9, #0x8
000000000017d920	str	w9, [x19, #0xf0]
000000000017d924	strh	w8, [x19, #0x58]
000000000017d928	str	x20, [sp, #0x8]
000000000017d92c	ldr	x8, [x21]
000000000017d930	ldr	x8, [x8, #0x440]
000000000017d934	mov	x0, x21
000000000017d938	blr	x8
000000000017d93c	str	w0, [x19, #0x138]
000000000017d940	ldp	x25, x8, [x21, #0x100]
000000000017d944	cmp	x25, x8
000000000017d948	b.eq	0x17da0c
000000000017d94c	add	x23, x19, #0x158
000000000017d950	add	x24, x19, #0x168
000000000017d954	mov	x26, #0x7ffffffffffffffc
000000000017d958	mov	x27, #0x3fffffffffffffff
000000000017d95c	ldr	x8, [x25]
000000000017d960	ldr	w28, [x8, #0x2c]
000000000017d964	ldp	x9, x8, [x19, #0x160]
000000000017d968	cmp	x9, x8
000000000017d96c	b.hs	0x17d97c
000000000017d970	str	w28, [x9], #0x4
000000000017d974	str	x9, [x19, #0x160]
000000000017d978	b	0x17d9fc
000000000017d97c	ldr	x0, [x23]
000000000017d980	sub	x10, x9, x0
000000000017d984	asr	x20, x10, #2
000000000017d988	add	x10, x20, #0x1
000000000017d98c	lsr	x11, x10, #62
000000000017d990	cbnz	x11, 0x17dab4
000000000017d994	sub	x8, x8, x0
000000000017d998	asr	x11, x8, #1
000000000017d99c	cmp	x11, x10
000000000017d9a0	csel	x10, x11, x10, hi
000000000017d9a4	cmp	x8, x26
000000000017d9a8	csel	x1, x10, x27, lo
000000000017d9ac	cbz	x1, 0x17d9c4
000000000017d9b0	mov	x0, x24
000000000017d9b4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000017d9b8	mov	x8, x0
000000000017d9bc	ldp	x0, x9, [x19, #0x158]
000000000017d9c0	b	0x17d9c8
000000000017d9c4	mov	x8, #0x0
000000000017d9c8	add	x10, x8, x20, lsl #2
000000000017d9cc	mov	x11, x10
000000000017d9d0	str	w28, [x11], #0x4
000000000017d9d4	cmp	x9, x0
000000000017d9d8	b.eq	0x17d9e8
000000000017d9dc	ldr	w12, [x9, #-0x4]!
000000000017d9e0	str	w12, [x10, #-0x4]!
000000000017d9e4	b	0x17d9d4
000000000017d9e8	add	x8, x8, x1, lsl #2
000000000017d9ec	stp	x10, x11, [x19, #0x158]
000000000017d9f0	str	x8, [x19, #0x168]
000000000017d9f4	cbz	x0, 0x17d9fc
000000000017d9f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017d9fc	add	x25, x25, #0x8
000000000017da00	ldr	x8, [x21, #0x108]
000000000017da04	cmp	x25, x8
000000000017da08	b.ne	0x17d95c
000000000017da0c	add	x8, x21, #0x118
000000000017da10	ldr	q0, [x8]
000000000017da14	str	q0, [x19, #0x140]
000000000017da18	ldr	x8, [x21]
000000000017da1c	ldr	x9, [x8, #0x1d0]
000000000017da20	add	x20, sp, #0x10
000000000017da24	add	x8, sp, #0x10
000000000017da28	mov	x0, x21
000000000017da2c	blr	x9
000000000017da30	add	x8, x20, #0x10
000000000017da34	add	x9, x20, #0x18
000000000017da38	ldr	w10, [x19, #0xf0]
000000000017da3c	orr	w10, w10, #0x4
000000000017da40	ldp	d0, d1, [sp, #0x10]
000000000017da44	ld1.d	{ v0 }[1], [x8]
000000000017da48	mov	x8, #0x40f0000000000000
000000000017da4c	dup.2d	v2, x8
000000000017da50	str	w10, [x19, #0xf0]
000000000017da54	fmul.2d	v0, v0, v2
000000000017da58	fmov.2d	v3, #20.00000000
000000000017da5c	fdiv.2d	v0, v0, v3
000000000017da60	ld1.d	{ v1 }[1], [x9]
000000000017da64	fcvtzs.2d	v0, v0
000000000017da68	fmul.2d	v1, v1, v2
000000000017da6c	fdiv.2d	v1, v1, v3
000000000017da70	fcvtzs.2d	v1, v1
000000000017da74	sli.2d	v0, v1, #0x20
000000000017da78	stur	q0, [x19, #0x48]
000000000017da7c	ldr	x0, [sp, #0x8]
000000000017da80	mov	x1, x22
000000000017da84	mov	x2, x21
000000000017da88	mov	x3, x19
000000000017da8c	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
000000000017da90	mov	x0, x19
000000000017da94	ldp	x29, x30, [sp, #0x80]
000000000017da98	ldp	x20, x19, [sp, #0x70]
000000000017da9c	ldp	x22, x21, [sp, #0x60]
000000000017daa0	ldp	x24, x23, [sp, #0x50]
000000000017daa4	ldp	x26, x25, [sp, #0x40]
000000000017daa8	ldp	x28, x27, [sp, #0x30]
000000000017daac	add	sp, sp, #0x90
000000000017dab0	ret
000000000017dab4	mov	x0, x23
000000000017dab8	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
000000000017dabc	brk	#0x1
000000000017dac0	b	0x17dadc
000000000017dac4	mov	x20, x0
000000000017dac8	mov	x0, x19
000000000017dacc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017dad0	b	0x17daf0
000000000017dad4	b	0x17dadc
000000000017dad8	b	0x17dadc
000000000017dadc	mov	x20, x0
000000000017dae0	ldr	x8, [x19]
000000000017dae4	ldr	x8, [x8, #0x48]
000000000017dae8	mov	x0, x19
000000000017daec	blr	x8
000000000017daf0	mov	x0, x20
000000000017daf4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDConstraint::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)`

- **符号原名**：`__ZN12CDConstraint6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000017d45c	stp	x22, x21, [sp, #-0x30]!
000000000017d460	stp	x20, x19, [sp, #0x10]
000000000017d464	stp	x29, x30, [sp, #0x20]
000000000017d468	add	x29, sp, #0x20
000000000017d46c	mov	x19, x3
000000000017d470	mov	x20, x2
000000000017d474	mov	x22, x1
000000000017d478	mov	x21, x0
000000000017d47c	cbz	x2, 0x17d4a0
000000000017d480	mov	x0, x21
000000000017d484	mov	x1, x22
000000000017d488	mov	x2, x20
000000000017d48c	mov	x3, x19
000000000017d490	ldp	x29, x30, [sp, #0x20]
000000000017d494	ldp	x20, x19, [sp, #0x10]
000000000017d498	ldp	x22, x21, [sp], #0x30
000000000017d49c	b	__ZN8CDObject6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb
000000000017d4a0	mov	x0, x21
000000000017d4a4	mov	x1, x22
000000000017d4a8	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000017d4ac	cbz	x0, 0x17d480
000000000017d4b0	ldrsb	w8, [x22, #0x17]
000000000017d4b4	tbnz	w8, #0x1f, 0x17d4f0
000000000017d4b8	and	w9, w8, #0xff
000000000017d4bc	mov	x8, x22
000000000017d4c0	cmp	w9, #0x5
000000000017d4c4	b.eq	0x17d530
000000000017d4c8	cmp	w9, #0x8
000000000017d4cc	b.ne	0x17d480
000000000017d4d0	ldr	x8, [x22]
000000000017d4d4	mov	x9, #0x6964
000000000017d4d8	movk	x9, #0x7473, lsl #16
000000000017d4dc	movk	x9, #0x6e61, lsl #32
000000000017d4e0	movk	x9, #0x6563, lsl #48
000000000017d4e4	cmp	x8, x9
000000000017d4e8	b.ne	0x17d480
000000000017d4ec	b	0x17d554
000000000017d4f0	ldr	x8, [x22, #0x8]
000000000017d4f4	cmp	x8, #0x5
000000000017d4f8	b.eq	0x17d52c
000000000017d4fc	cmp	x8, #0x8
000000000017d500	b.ne	0x17d480
000000000017d504	ldr	x9, [x22]
000000000017d508	ldr	x9, [x9]
000000000017d50c	mov	x10, #0x6964
000000000017d510	movk	x10, #0x7473, lsl #16
000000000017d514	movk	x10, #0x6e61, lsl #32
000000000017d518	movk	x10, #0x6563, lsl #48
000000000017d51c	cmp	x9, x10
000000000017d520	b.eq	0x17d554
000000000017d524	cmp	x8, #0x5
000000000017d528	b.ne	0x17d480
000000000017d52c	ldr	x8, [x22]
000000000017d530	ldr	w9, [x8]
000000000017d534	mov	w10, #0x6e61
000000000017d538	movk	w10, #0x6c67, lsl #16
000000000017d53c	eor	w9, w9, w10
000000000017d540	ldrb	w8, [x8, #0x4]
000000000017d544	mov	w10, #0x65
000000000017d548	eor	w8, w8, w10
000000000017d54c	orr	w8, w9, w8
000000000017d550	cbnz	w8, 0x17d480
000000000017d554	mov	x0, x21
000000000017d558	bl	__ZNK8CDObject9IsUndoingEv
000000000017d55c	tbnz	w0, #0x0, 0x17d480
000000000017d560	ldr	x8, [x21]
000000000017d564	ldr	x1, [x8, #0x270]
000000000017d568	mov	x0, x21
000000000017d56c	ldp	x29, x30, [sp, #0x20]
000000000017d570	ldp	x20, x19, [sp, #0x10]
000000000017d574	ldp	x22, x21, [sp], #0x30
000000000017d578	br	x1
```

### `CDConstraint::RemoveTag(CDObjectTag*)`

- **符号原名**：`__ZN12CDConstraint9RemoveTagEP11CDObjectTag`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
000000000017d57c	cbz	x1, 0x17d5c0
000000000017d580	add	x8, x1, #0x248
000000000017d584	ldrsb	w9, [x1, #0x25f]
000000000017d588	tbnz	w9, #0x1f, 0x17d5c4
000000000017d58c	and	w9, w9, #0xff
000000000017d590	cmp	w9, #0x5
000000000017d594	b.eq	0x17d604
000000000017d598	cmp	w9, #0x8
000000000017d59c	b.ne	0x17d628
000000000017d5a0	ldr	x8, [x8]
000000000017d5a4	mov	x9, #0x6964
000000000017d5a8	movk	x9, #0x7473, lsl #16
000000000017d5ac	movk	x9, #0x6e61, lsl #32
000000000017d5b0	movk	x9, #0x6563, lsl #48
000000000017d5b4	cmp	x8, x9
000000000017d5b8	b.ne	0x17d628
000000000017d5bc	b	0x17d62c
000000000017d5c0	ret
000000000017d5c4	ldr	x9, [x1, #0x250]
000000000017d5c8	cmp	x9, #0x5
000000000017d5cc	b.eq	0x17d600
000000000017d5d0	cmp	x9, #0x8
000000000017d5d4	b.ne	0x17d628
000000000017d5d8	ldr	x10, [x8]
000000000017d5dc	ldr	x10, [x10]
000000000017d5e0	mov	x11, #0x6964
000000000017d5e4	movk	x11, #0x7473, lsl #16
000000000017d5e8	movk	x11, #0x6e61, lsl #32
000000000017d5ec	movk	x11, #0x6563, lsl #48
000000000017d5f0	cmp	x10, x11
000000000017d5f4	b.eq	0x17d62c
000000000017d5f8	cmp	x9, #0x5
000000000017d5fc	b.ne	0x17d628
000000000017d600	ldr	x8, [x8]
000000000017d604	ldr	w9, [x8]
000000000017d608	mov	w10, #0x6e61
000000000017d60c	movk	w10, #0x6c67, lsl #16
000000000017d610	eor	w9, w9, w10
000000000017d614	ldrb	w8, [x8, #0x4]
000000000017d618	mov	w10, #0x65
000000000017d61c	eor	w8, w8, w10
000000000017d620	orr	w8, w9, w8
000000000017d624	cbz	w8, 0x17d62c
000000000017d628	b	__ZN8CDObject9RemoveTagEP11CDObjectTag
000000000017d62c	ldr	x8, [x0]
000000000017d630	ldr	x1, [x8, #0x270]
000000000017d634	br	x1
```

### `CDConstraint::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN12CDConstraint23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000017d3e8	stp	x22, x21, [sp, #-0x30]!
000000000017d3ec	stp	x20, x19, [sp, #0x10]
000000000017d3f0	stp	x29, x30, [sp, #0x20]
000000000017d3f4	add	x29, sp, #0x20
000000000017d3f8	ldr	x21, [x0, #0x70]
000000000017d3fc	ldp	x19, x8, [x21, #0x1f8]
000000000017d400	cmp	x19, x8
000000000017d404	b.eq	0x17d424
000000000017d408	ldr	x9, [x19]
000000000017d40c	cmp	x9, x0
000000000017d410	b.eq	0x17d424
000000000017d414	add	x19, x19, #0x8
000000000017d418	cmp	x19, x8
000000000017d41c	b.ne	0x17d408
000000000017d420	mov	x19, x8
000000000017d424	cmp	x19, x8
000000000017d428	b.eq	0x17d44c
000000000017d42c	add	x1, x19, #0x8
000000000017d430	subs	x20, x8, x1
000000000017d434	b.eq	0x17d444
000000000017d438	mov	x0, x19
000000000017d43c	mov	x2, x20
000000000017d440	bl	0x575e9c ; symbol stub for: _memmove
000000000017d444	add	x8, x19, x20
000000000017d448	str	x8, [x21, #0x200]
000000000017d44c	ldp	x29, x30, [sp, #0x20]
000000000017d450	ldp	x20, x19, [sp, #0x10]
000000000017d454	ldp	x22, x21, [sp], #0x30
000000000017d458	ret
```

### `CDConstraint::CreateUndoDeleteObject()`

- **符号原名**：`__ZN12CDConstraint22CreateUndoDeleteObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000017d6dc	stp	x20, x19, [sp, #-0x20]!
000000000017d6e0	stp	x29, x30, [sp, #0x10]
000000000017d6e4	add	x29, sp, #0x10
000000000017d6e8	mov	x19, x0
000000000017d6ec	mov	w0, #0x20
000000000017d6f0	bl	0x5759bc ; symbol stub for: __Znwm
000000000017d6f4	mov	x20, x0
000000000017d6f8	ldr	x8, [x19, #0x70]
000000000017d6fc	ldr	x1, [x8, #0x8]
000000000017d700	mov	w2, #0xcf
000000000017d704	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000017d708	adrp	x8, 1291 ; 0x688000
000000000017d70c	add	x8, x8, #0xbf0
000000000017d710	str	x8, [x20]
000000000017d714	str	x19, [x20, #0x18]
000000000017d718	mov	x0, x20
000000000017d71c	ldp	x29, x30, [sp, #0x10]
000000000017d720	ldp	x20, x19, [sp], #0x20
000000000017d724	ret
000000000017d728	mov	x19, x0
000000000017d72c	mov	x0, x20
000000000017d730	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017d734	mov	x0, x19
000000000017d738	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDConstraint::~CDConstraint()`

- **符号原名**：`__ZN12CDConstraintD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000017d24c	stp	x20, x19, [sp, #-0x20]!
000000000017d250	stp	x29, x30, [sp, #0x10]
000000000017d254	add	x29, sp, #0x10
000000000017d258	mov	x19, x0
000000000017d25c	adrp	x8, 1290 ; 0x687000
000000000017d260	add	x8, x8, #0x780
000000000017d264	str	x8, [x0]
000000000017d268	add	x8, x8, #0x458
000000000017d26c	str	x8, [x0, #0xf0]
000000000017d270	bl	__ZNK8CDObject10InvalidateEv
000000000017d274	adrp	x8, 1303 ; 0x694000
000000000017d278	add	x8, x8, #0x5e8
000000000017d27c	add	x8, x8, #0x10
000000000017d280	str	x8, [x19, #0xf0]
000000000017d284	ldr	x0, [x19, #0x100]
000000000017d288	cbz	x0, 0x17d294
000000000017d28c	str	x0, [x19, #0x108]
000000000017d290	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017d294	mov	x0, x19
000000000017d298	ldp	x29, x30, [sp, #0x10]
000000000017d29c	ldp	x20, x19, [sp], #0x20
000000000017d2a0	b	__ZN8CDObjectD2Ev
000000000017d2a4	bl	___clang_call_terminate
```

### `CDConstraint::CanCopy() const`

- **符号原名**：`__ZNK12CDConstraint7CanCopyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000017d688	stp	x20, x19, [sp, #-0x20]!
000000000017d68c	stp	x29, x30, [sp, #0x10]
000000000017d690	add	x29, sp, #0x10
000000000017d694	ldp	x20, x8, [x0, #0x100]
000000000017d698	cmp	x20, x8
000000000017d69c	b.eq	0x17d6cc
000000000017d6a0	mov	x19, x0
000000000017d6a4	ldr	x0, [x20]
000000000017d6a8	ldr	x8, [x0]
000000000017d6ac	ldr	x8, [x8, #0x120]
000000000017d6b0	blr	x8
000000000017d6b4	tbz	w0, #0x0, 0x17d6d0
000000000017d6b8	add	x20, x20, #0x8
000000000017d6bc	ldr	x8, [x19, #0x108]
000000000017d6c0	cmp	x20, x8
000000000017d6c4	b.ne	0x17d6a4
000000000017d6c8	b	0x17d6d0
000000000017d6cc	mov	w0, #0x1
000000000017d6d0	ldp	x29, x30, [sp, #0x10]
000000000017d6d4	ldp	x20, x19, [sp], #0x20
000000000017d6d8	ret
```

### `CDConstraint::CDConstraint(Page const*)`

- **符号原名**：`__ZN12CDConstraintC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000017d20c	stp	x29, x30, [sp, #-0x10]!
000000000017d210	mov	x29, sp
000000000017d214	bl	__ZN8CDObjectC2EP4Page
000000000017d218	stp	xzr, xzr, [x0, #0x108]
000000000017d21c	stp	x0, xzr, [x0, #0xf8]
000000000017d220	adrp	x8, 1290 ; 0x687000
000000000017d224	add	x8, x8, #0x780
000000000017d228	str	x8, [x0]
000000000017d22c	add	x8, x8, #0x458
000000000017d230	str	x8, [x0, #0xf0]
000000000017d234	add	x8, x0, #0x118
000000000017d238	adrp	x9, 1041 ; 0x58e000
000000000017d23c	ldr	q0, [x9, #0x450]
000000000017d240	str	q0, [x8]
000000000017d244	ldp	x29, x30, [sp], #0x10
000000000017d248	ret
```

### `CDConstraint::ValidSetting(CDXDatumID) const`

- **符号原名**：`__ZNK12CDConstraint12ValidSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000017d638	mov	w0, #0x1
000000000017d63c	sub	w8, w1, #0x805
000000000017d640	cmp	w8, #0x1b
000000000017d644	b.hi	0x17d660
000000000017d648	lsl	w8, w0, w8
000000000017d64c	mov	w9, #0x15
000000000017d650	movk	w9, #0xaa0, lsl #16
000000000017d654	tst	w8, w9
000000000017d658	b.eq	0x17d660
000000000017d65c	ret
000000000017d660	cmp	w1, #0x301
000000000017d664	csel	w0, w0, wzr, eq
000000000017d668	ret
```

### `CDConstraint::SetColor(CDColor const&)`

- **符号原名**：`__ZN12CDConstraint8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000180af0	stp	x20, x19, [sp, #-0x20]!
0000000000180af4	stp	x29, x30, [sp, #0x10]
0000000000180af8	add	x29, sp, #0x10
0000000000180afc	mov	x19, x0
0000000000180b00	bl	__ZN8CDObject8SetColorERK7CDColor
0000000000180b04	ldr	x8, [x19]
0000000000180b08	ldr	x1, [x8, #0xb0]
0000000000180b0c	mov	x0, x19
0000000000180b10	ldp	x29, x30, [sp, #0x10]
0000000000180b14	ldp	x20, x19, [sp], #0x20
0000000000180b18	br	x1
```

### `CDConstraint::GetChildHighlightObjects() const`

- **符号原名**：`__ZNK12CDConstraint24GetChildHighlightObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000017d66c	stp	xzr, xzr, [x8]
000000000017d670	str	xzr, [x8, #0x10]
000000000017d674	ldp	x1, x2, [x0, #0x100]
000000000017d678	sub	x9, x2, x1
000000000017d67c	asr	x3, x9, #3
000000000017d680	mov	x0, x8
000000000017d684	b	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
```


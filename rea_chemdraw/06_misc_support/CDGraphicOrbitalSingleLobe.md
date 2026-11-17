# 类反汇编规范：`CDGraphicOrbitalSingleLobe`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGraphicOrbitalSingleLobe::CalcSplines() const` | 108 | Complex |
| `CDGraphicOrbitalSingleLobe::~CDGraphicOrbitalSingleLobe()` | 1 | Trivial/Inline |
| `CDGraphicOrbitalSingleLobe::~CDGraphicOrbitalSingleLobe()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGraphicOrbitalSingleLobe::CalcSplines() const`

- **符号原名**：`__ZNK26CDGraphicOrbitalSingleLobe11CalcSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000003ae54c	sub	sp, sp, #0x70
00000000003ae550	stp	d9, d8, [sp, #0x30]
00000000003ae554	stp	x22, x21, [sp, #0x40]
00000000003ae558	stp	x20, x19, [sp, #0x50]
00000000003ae55c	stp	x29, x30, [sp, #0x60]
00000000003ae560	add	x29, sp, #0x60
00000000003ae564	mov	x19, x0
00000000003ae568	ldr	x8, [x0]
00000000003ae56c	ldr	x9, [x8, #0x448]
00000000003ae570	add	x8, sp, #0x18
00000000003ae574	blr	x9
00000000003ae578	ldr	d8, [sp, #0x20]
00000000003ae57c	ldr	x8, [x19]
00000000003ae580	ldr	x9, [x8, #0x448]
00000000003ae584	add	x8, sp, #0x18
00000000003ae588	mov	x0, x19
00000000003ae58c	blr	x9
00000000003ae590	ldr	d9, [sp, #0x18]
00000000003ae594	add	x20, x19, #0x170
00000000003ae598	ldp	x8, x9, [x19, #0x170]
00000000003ae59c	cmp	x8, x9
00000000003ae5a0	b.ne	0x3ae65c
00000000003ae5a4	mov	w0, #0x1c0
00000000003ae5a8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ae5ac	mov	x21, x0
00000000003ae5b0	ldr	x1, [x19, #0x70]
00000000003ae5b4	bl	__ZN8CDSplineC1EPK4Page
00000000003ae5b8	ldp	x10, x8, [x19, #0x178]
00000000003ae5bc	cmp	x10, x8
00000000003ae5c0	b.hs	0x3ae5d0
00000000003ae5c4	str	x21, [x10], #0x8
00000000003ae5c8	str	x10, [x19, #0x178]
00000000003ae5cc	b	0x3ae65c
00000000003ae5d0	ldr	x9, [x20]
00000000003ae5d4	sub	x10, x10, x9
00000000003ae5d8	asr	x22, x10, #3
00000000003ae5dc	add	x10, x22, #0x1
00000000003ae5e0	lsr	x11, x10, #61
00000000003ae5e4	cbnz	x11, 0x3ae6e0
00000000003ae5e8	mov	x11, #0x7ffffffffffffff8
00000000003ae5ec	sub	x8, x8, x9
00000000003ae5f0	asr	x9, x8, #2
00000000003ae5f4	cmp	x9, x10
00000000003ae5f8	csel	x9, x9, x10, hi
00000000003ae5fc	cmp	x8, x11
00000000003ae600	mov	x8, #0x1fffffffffffffff
00000000003ae604	csel	x1, x9, x8, lo
00000000003ae608	cbz	x1, 0x3ae618
00000000003ae60c	add	x0, x19, #0x180
00000000003ae610	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003ae614	b	0x3ae61c
00000000003ae618	mov	x0, #0x0
00000000003ae61c	add	x9, x0, x22, lsl #3
00000000003ae620	add	x8, x0, x1, lsl #3
00000000003ae624	mov	x10, x9
00000000003ae628	str	x21, [x10], #0x8
00000000003ae62c	ldp	x11, x0, [x19, #0x170]
00000000003ae630	cmp	x0, x11
00000000003ae634	b.eq	0x3ae64c
00000000003ae638	ldr	x12, [x0, #-0x8]!
00000000003ae63c	str	x12, [x9, #-0x8]!
00000000003ae640	cmp	x0, x11
00000000003ae644	b.ne	0x3ae638
00000000003ae648	ldr	x0, [x20]
00000000003ae64c	stp	x9, x10, [x19, #0x170]
00000000003ae650	str	x8, [x19, #0x180]
00000000003ae654	cbz	x0, 0x3ae65c
00000000003ae658	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ae65c	ldr	x8, [x19, #0x170]
00000000003ae660	ldr	x21, [x8]
00000000003ae664	ldr	x8, [x19]
00000000003ae668	ldr	x9, [x8, #0x1f8]
00000000003ae66c	mov	x8, sp
00000000003ae670	mov	x0, x19
00000000003ae674	blr	x9
00000000003ae678	mov	x1, sp
00000000003ae67c	mov	x0, x21
00000000003ae680	fmov	d0, d9
00000000003ae684	fmov	d1, d8
00000000003ae688	mov	w2, #0x0
00000000003ae68c	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003ae690	ldr	w8, [x19, #0x1a4]
00000000003ae694	cmp	w8, #0x202
00000000003ae698	b.eq	0x3ae6b8
00000000003ae69c	cmp	w8, #0x102
00000000003ae6a0	b.ne	0x3ae6c8
00000000003ae6a4	ldr	x8, [x20]
00000000003ae6a8	ldr	x0, [x8]
00000000003ae6ac	mov	w1, #0x1
00000000003ae6b0	bl	__ZN8CDSpline9SetShadedEb
00000000003ae6b4	b	0x3ae6c8
00000000003ae6b8	ldr	x8, [x20]
00000000003ae6bc	ldr	x0, [x8]
00000000003ae6c0	mov	w1, #0x1
00000000003ae6c4	bl	__ZN8CDSpline9SetFilledEb
00000000003ae6c8	ldp	x29, x30, [sp, #0x60]
00000000003ae6cc	ldp	x20, x19, [sp, #0x50]
00000000003ae6d0	ldp	x22, x21, [sp, #0x40]
00000000003ae6d4	ldp	d9, d8, [sp, #0x30]
00000000003ae6d8	add	sp, sp, #0x70
00000000003ae6dc	ret
00000000003ae6e0	mov	x0, x20
00000000003ae6e4	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003ae6e8	mov	x19, x0
00000000003ae6ec	mov	x0, x21
00000000003ae6f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ae6f4	mov	x0, x19
00000000003ae6f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicOrbitalSingleLobe::~CDGraphicOrbitalSingleLobe()`

- **符号原名**：`__ZN26CDGraphicOrbitalSingleLobeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003af410	stp	x29, x30, [sp, #-0x10]!
00000000003af414	mov	x29, sp
00000000003af418	bl	__ZN9CDGraphicD2Ev
00000000003af41c	ldp	x29, x30, [sp], #0x10
00000000003af420	b	0x5759a4 ; symbol stub for: __ZdlPv
```


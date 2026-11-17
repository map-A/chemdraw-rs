# 类反汇编规范：`BondDrawerRouted`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerRouted::BondDrawerRouted(CDBond const&)` | 8 | Medium |
| `BondDrawerRouted::BondDrawerRouted(CDBond const&)` | 8 | Medium |
| `BondDrawerRouted::GenerateOutlineSelf() const` | 328 | Complex |
| `BondDrawerRouted::GenerateBondPartsSelf(bool, bool) const` | 63 | Complex |
| `BondDrawerRouted::~BondDrawerRouted()` | 1 | Trivial/Inline |
| `BondDrawerRouted::~BondDrawerRouted()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerRouted::GenerateOutlineSelf() const`

- **符号原名**：`__ZNK16BondDrawerRouted19GenerateOutlineSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：328 行

```asm
00000000001e0350	sub	sp, sp, #0x1c0
00000000001e0354	stp	d11, d10, [sp, #0x150]
00000000001e0358	stp	d9, d8, [sp, #0x160]
00000000001e035c	stp	x28, x27, [sp, #0x170]
00000000001e0360	stp	x24, x23, [sp, #0x180]
00000000001e0364	stp	x22, x21, [sp, #0x190]
00000000001e0368	stp	x20, x19, [sp, #0x1a0]
00000000001e036c	stp	x29, x30, [sp, #0x1b0]
00000000001e0370	add	x29, sp, #0x1b0
00000000001e0374	mov	x20, x0
00000000001e0378	mov	x19, x8
00000000001e037c	ldr	x8, [x0]
00000000001e0380	ldr	x8, [x8, #0x30]
00000000001e0384	blr	x8
00000000001e0388	cbz	w0, 0x1e03b8
00000000001e038c	mov	x8, x19
00000000001e0390	mov	x0, x20
00000000001e0394	ldp	x29, x30, [sp, #0x1b0]
00000000001e0398	ldp	x20, x19, [sp, #0x1a0]
00000000001e039c	ldp	x22, x21, [sp, #0x190]
00000000001e03a0	ldp	x24, x23, [sp, #0x180]
00000000001e03a4	ldp	x28, x27, [sp, #0x170]
00000000001e03a8	ldp	d9, d8, [sp, #0x160]
00000000001e03ac	ldp	d11, d10, [sp, #0x150]
00000000001e03b0	add	sp, sp, #0x1c0
00000000001e03b4	b	__ZNK10BondDrawer19GenerateOutlineSelfEv
00000000001e03b8	stp	xzr, xzr, [sp, #0x78]
00000000001e03bc	str	xzr, [sp, #0x88]
00000000001e03c0	ldr	x8, [x20, #0x8]
00000000001e03c4	add	x21, x8, #0x350
00000000001e03c8	ldrb	w8, [x8, #0x368]
00000000001e03cc	cbnz	w8, 0x1e03d8
00000000001e03d0	mov	x0, x21
00000000001e03d4	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000001e03d8	ldr	x21, [x21]
00000000001e03dc	ldr	w9, [x21, #0x48]
00000000001e03e0	ldr	x8, [x21, #0x40]
00000000001e03e4	sub	w9, w9, w8
00000000001e03e8	mov	w10, #0x2
00000000001e03ec	sub	w9, w10, w9, lsr #3
00000000001e03f0	tst	x9, #0x3
00000000001e03f4	b.ne	0x1e06e8
00000000001e03f8	stp	xzr, xzr, [sp, #0x60]
00000000001e03fc	str	xzr, [sp, #0x70]
00000000001e0400	ldp	d0, d1, [x8]
00000000001e0404	stp	d0, d1, [x29, #-0xc0]
00000000001e0408	ldr	d2, [x8, #0x10]
00000000001e040c	stp	d2, d0, [x29, #-0xb0]
00000000001e0410	stp	d1, d2, [x29, #-0xa0]
00000000001e0414	ldr	d0, [x8, #0x18]
00000000001e0418	stur	d0, [x29, #-0x90]
00000000001e041c	ldr	d1, [x8, #0x20]
00000000001e0420	stur	d1, [x29, #-0x88]
00000000001e0424	ldr	d2, [x8, #0x28]
00000000001e0428	stp	d2, d0, [x29, #-0x80]
00000000001e042c	stp	d1, d2, [x29, #-0x70]
00000000001e0430	add	x0, sp, #0x60
00000000001e0434	sub	x1, x29, #0xc0
00000000001e0438	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000001e043c	ldp	x8, x9, [x21, #0x40]
00000000001e0440	sub	x9, x9, x8
00000000001e0444	asr	x9, x9, #3
00000000001e0448	mov	x22, #-0x5555555555555556
00000000001e044c	movk	x22, #0xaaab
00000000001e0450	mul	x10, x9, x22
00000000001e0454	sub	x9, x10, #0x1
00000000001e0458	cmp	x9, #0x5
00000000001e045c	b.lo	0x1e04dc
00000000001e0460	mov	x23, #0x0
00000000001e0464	mov	w24, #0x4
00000000001e0468	movi.2d	v0, #0000000000000000
00000000001e046c	stp	q0, q0, [sp, #0xd0]
00000000001e0470	stp	q0, q0, [sp, #0xb0]
00000000001e0474	stp	q0, q0, [sp, #0x90]
00000000001e0478	add	x8, x8, x23
00000000001e047c	ldur	q0, [x8, #0x18]
00000000001e0480	str	q0, [sp, #0x90]
00000000001e0484	ldur	q0, [x8, #0x28]
00000000001e0488	str	q0, [sp, #0xa0]
00000000001e048c	ldur	q0, [x8, #0x38]
00000000001e0490	str	q0, [sp, #0xb0]
00000000001e0494	ldur	q0, [x8, #0x48]
00000000001e0498	str	q0, [sp, #0xc0]
00000000001e049c	ldur	q0, [x8, #0x58]
00000000001e04a0	str	q0, [sp, #0xd0]
00000000001e04a4	ldur	q0, [x8, #0x68]
00000000001e04a8	str	q0, [sp, #0xe0]
00000000001e04ac	add	x0, sp, #0x60
00000000001e04b0	add	x1, sp, #0x90
00000000001e04b4	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000001e04b8	ldp	x8, x9, [x21, #0x40]
00000000001e04bc	sub	x9, x9, x8
00000000001e04c0	asr	x9, x9, #3
00000000001e04c4	mul	x10, x9, x22
00000000001e04c8	sub	x9, x10, #0x1
00000000001e04cc	add	x23, x23, #0x60
00000000001e04d0	add	x24, x24, #0x4
00000000001e04d4	cmp	x24, x9
00000000001e04d8	b.lo	0x1e0468
00000000001e04dc	mov	w11, #0x18
00000000001e04e0	madd	x10, x10, x11, x8
00000000001e04e4	ldur	d0, [x10, #-0x30]
00000000001e04e8	str	d0, [sp, #0x90]
00000000001e04ec	ldur	d1, [x10, #-0x28]
00000000001e04f0	str	d1, [sp, #0x98]
00000000001e04f4	ldur	d2, [x10, #-0x20]
00000000001e04f8	stp	d2, d0, [sp, #0xa0]
00000000001e04fc	stp	d1, d2, [sp, #0xb0]
00000000001e0500	madd	x8, x9, x11, x8
00000000001e0504	ldr	d0, [x8]
00000000001e0508	str	d0, [sp, #0xc0]
00000000001e050c	ldr	d1, [x8, #0x8]
00000000001e0510	str	d1, [sp, #0xc8]
00000000001e0514	ldr	d2, [x8, #0x10]
00000000001e0518	stp	d2, d0, [sp, #0xd0]
00000000001e051c	stp	d1, d2, [sp, #0xe0]
00000000001e0520	add	x0, sp, #0x60
00000000001e0524	add	x1, sp, #0x90
00000000001e0528	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000001e052c	ldr	x0, [x20, #0x8]
00000000001e0530	bl	__ZNK6CDBond21CalculateOutlineWidthEv
00000000001e0534	fmov	d8, d0
00000000001e0538	fmov	d10, #0.50000000
00000000001e053c	fnmul	d9, d0, d10
00000000001e0540	sub	x8, x29, #0xc0
00000000001e0544	add	x0, sp, #0x60
00000000001e0548	fmov	d1, #1.00000000
00000000001e054c	fmov	d0, d9
00000000001e0550	bl	__ZNK12BezierSpline6OffsetEdd
00000000001e0554	add	x8, sp, #0x48
00000000001e0558	add	x0, sp, #0x60
00000000001e055c	bl	__ZNK12BezierSpline7ReverseEv
00000000001e0560	add	x8, sp, #0x90
00000000001e0564	add	x0, sp, #0x48
00000000001e0568	fmov	d1, #1.00000000
00000000001e056c	fmov	d0, d9
00000000001e0570	bl	__ZNK12BezierSpline6OffsetEdd
00000000001e0574	ldr	x0, [sp, #0x48]
00000000001e0578	cbz	x0, 0x1e0584
00000000001e057c	str	x0, [sp, #0x50]
00000000001e0580	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0584	add	x0, sp, #0x78
00000000001e0588	sub	x1, x29, #0xc0
00000000001e058c	bl	__ZN12BezierSpline3AddERKS_
00000000001e0590	ldr	x8, [x20, #0x8]
00000000001e0594	ldr	x21, [x8, #0xf8]
00000000001e0598	add	x8, sp, #0x30
00000000001e059c	sub	x0, x29, #0xc0
00000000001e05a0	bl	__ZNK12BezierSpline6GetEndEv
00000000001e05a4	add	x8, sp, #0x18
00000000001e05a8	add	x0, sp, #0x90
00000000001e05ac	bl	__ZNK12BezierSpline8GetStartEv
00000000001e05b0	fmul	d8, d8, d10
00000000001e05b4	add	x8, sp, #0x48
00000000001e05b8	add	x2, sp, #0x30
00000000001e05bc	add	x3, sp, #0x18
00000000001e05c0	mov	x0, x20
00000000001e05c4	mov	x1, x21
00000000001e05c8	fmov	d0, d8
00000000001e05cc	bl	__ZNK10BondDrawer21GenerateOutlineEndCapERK6CDAtomRKN2cs15PointTemplate3DIdEES7_d
00000000001e05d0	add	x0, sp, #0x78
00000000001e05d4	add	x1, sp, #0x48
00000000001e05d8	bl	__ZN12BezierSpline3AddERKS_
00000000001e05dc	add	x0, sp, #0x78
00000000001e05e0	add	x1, sp, #0x90
00000000001e05e4	bl	__ZN12BezierSpline3AddERKS_
00000000001e05e8	ldr	x8, [x20, #0x8]
00000000001e05ec	ldr	x21, [x8, #0xf0]
00000000001e05f0	add	x8, sp, #0x18
00000000001e05f4	add	x0, sp, #0x90
00000000001e05f8	bl	__ZNK12BezierSpline6GetEndEv
00000000001e05fc	mov	x8, sp
00000000001e0600	sub	x0, x29, #0xc0
00000000001e0604	bl	__ZNK12BezierSpline8GetStartEv
00000000001e0608	add	x8, sp, #0x30
00000000001e060c	add	x2, sp, #0x18
00000000001e0610	mov	x3, sp
00000000001e0614	mov	x0, x20
00000000001e0618	mov	x1, x21
00000000001e061c	fmov	d0, d8
00000000001e0620	bl	__ZNK10BondDrawer21GenerateOutlineEndCapERK6CDAtomRKN2cs15PointTemplate3DIdEES7_d
00000000001e0624	add	x0, sp, #0x78
00000000001e0628	add	x1, sp, #0x30
00000000001e062c	bl	__ZN12BezierSpline3AddERKS_
00000000001e0630	add	x0, sp, #0x78
00000000001e0634	bl	__ZNK12BezierSpline7IsValidEv
00000000001e0638	tbz	w0, #0x0, 0x1e0658
00000000001e063c	ldur	q0, [sp, #0x78]
00000000001e0640	str	q0, [x19]
00000000001e0644	ldr	x8, [sp, #0x88]
00000000001e0648	str	x8, [x19, #0x10]
00000000001e064c	stp	xzr, xzr, [sp, #0x78]
00000000001e0650	str	xzr, [sp, #0x88]
00000000001e0654	b	0x1e0664
00000000001e0658	mov	x8, x19
00000000001e065c	mov	x0, x20
00000000001e0660	bl	__ZNK10BondDrawer19GenerateOutlineSelfEv
00000000001e0664	ldr	x0, [sp, #0x30]
00000000001e0668	cbz	x0, 0x1e0674
00000000001e066c	str	x0, [sp, #0x38]
00000000001e0670	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0674	ldr	x0, [sp, #0x48]
00000000001e0678	cbz	x0, 0x1e0684
00000000001e067c	str	x0, [sp, #0x50]
00000000001e0680	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0684	ldr	x0, [sp, #0x90]
00000000001e0688	cbz	x0, 0x1e0694
00000000001e068c	str	x0, [sp, #0x98]
00000000001e0690	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0694	ldur	x0, [x29, #-0xc0]
00000000001e0698	cbz	x0, 0x1e06a4
00000000001e069c	stur	x0, [x29, #-0xb8]
00000000001e06a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e06a4	ldr	x0, [sp, #0x60]
00000000001e06a8	cbz	x0, 0x1e06b4
00000000001e06ac	str	x0, [sp, #0x68]
00000000001e06b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e06b4	ldr	x0, [sp, #0x78]
00000000001e06b8	cbz	x0, 0x1e06c4
00000000001e06bc	str	x0, [sp, #0x80]
00000000001e06c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e06c4	ldp	x29, x30, [sp, #0x1b0]
00000000001e06c8	ldp	x20, x19, [sp, #0x1a0]
00000000001e06cc	ldp	x22, x21, [sp, #0x190]
00000000001e06d0	ldp	x24, x23, [sp, #0x180]
00000000001e06d4	ldp	x28, x27, [sp, #0x170]
00000000001e06d8	ldp	d9, d8, [sp, #0x160]
00000000001e06dc	ldp	d11, d10, [sp, #0x150]
00000000001e06e0	add	sp, sp, #0x1c0
00000000001e06e4	ret
00000000001e06e8	mov	w0, #0x20
00000000001e06ec	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001e06f0	mov	x20, x0
00000000001e06f4	adrp	x1, 1090 ; 0x622000
00000000001e06f8	add	x1, x1, #0x8ea ; literal pool for: "(bondPath.size() - 2) % 4 == 0"
00000000001e06fc	sub	x0, x29, #0xc0
00000000001e0700	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e0704	adrp	x1, 1090 ; 0x622000
00000000001e0708	add	x1, x1, #0x909 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/BondDrawerRouted.cpp"
00000000001e070c	add	x0, sp, #0x90
00000000001e0710	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e0714	mov	w21, #0x1
00000000001e0718	sub	x1, x29, #0xc0
00000000001e071c	add	x2, sp, #0x90
00000000001e0720	mov	x0, x20
00000000001e0724	mov	w3, #0x1c
00000000001e0728	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001e072c	mov	w21, #0x0
00000000001e0730	adrp	x1, 1178 ; 0x67a000
00000000001e0734	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
; ... (truncated 78 instructions)
```

### `BondDrawerRouted::GenerateBondPartsSelf(bool, bool) const`

- **符号原名**：`__ZNK16BondDrawerRouted21GenerateBondPartsSelfEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
00000000001e0870	sub	sp, sp, #0x60
00000000001e0874	stp	x22, x21, [sp, #0x30]
00000000001e0878	stp	x20, x19, [sp, #0x40]
00000000001e087c	stp	x29, x30, [sp, #0x50]
00000000001e0880	add	x29, sp, #0x50
00000000001e0884	mov	x20, x0
00000000001e0888	mov	x19, x8
00000000001e088c	stp	xzr, xzr, [x8]
00000000001e0890	str	xzr, [x8, #0x10]
00000000001e0894	ldr	x0, [x0, #0x8]
00000000001e0898	bl	__ZNK8CDObject11GetFragmentEv
00000000001e089c	cbz	x0, 0x1e0910
00000000001e08a0	ldr	x0, [x20, #0x8]
00000000001e08a4	bl	__ZNK8CDObject11GetFragmentEv
00000000001e08a8	add	x21, x0, #0x420
00000000001e08ac	ldrb	w8, [x0, #0x438]
00000000001e08b0	cbnz	w8, 0x1e08bc
00000000001e08b4	mov	x0, x21
00000000001e08b8	bl	__ZNK9LazyValueI19SequenceBondsRouterE11RecalculateEv
00000000001e08bc	add	x0, sp, #0x18
00000000001e08c0	mov	x1, x21
00000000001e08c4	bl	__ZNSt3__13mapIPK6CDBondNS_6vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS7_EEEENS_4lessIS3_EENS8_INS_4pairIKS3_SA_EEEEEC2B8ue170006ERKSH_
00000000001e08c8	ldr	x1, [x20, #0x8]
00000000001e08cc	mov	x8, sp
00000000001e08d0	add	x0, sp, #0x18
00000000001e08d4	bl	__ZNK19SequenceBondsRouter8GetRouteERK6CDBond
00000000001e08d8	ldp	x8, x0, [sp]
00000000001e08dc	cmp	x0, x8
00000000001e08e0	b.eq	0x1e08f8
00000000001e08e4	mov	x1, sp
00000000001e08e8	mov	x0, x20
00000000001e08ec	mov	x2, x19
00000000001e08f0	bl	__ZNK10BondDrawer11AddBondPartERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEERNS1_I8BondPartNS5_ISA_EEEE
00000000001e08f4	ldr	x0, [sp]
00000000001e08f8	cbz	x0, 0x1e0904
00000000001e08fc	str	x0, [sp, #0x8]
00000000001e0900	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0904	ldr	x1, [sp, #0x20]
00000000001e0908	add	x0, sp, #0x18
00000000001e090c	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondNS_6vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS8_EEEEEENS_19__map_value_compareIS4_SC_NS_4lessIS4_EELb1EEENS9_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
00000000001e0910	ldp	x29, x30, [sp, #0x50]
00000000001e0914	ldp	x20, x19, [sp, #0x40]
00000000001e0918	ldp	x22, x21, [sp, #0x30]
00000000001e091c	add	sp, sp, #0x60
00000000001e0920	ret
00000000001e0924	mov	x20, x0
00000000001e0928	ldr	x0, [sp]
00000000001e092c	cbz	x0, 0x1e0940
00000000001e0930	str	x0, [sp, #0x8]
00000000001e0934	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0938	b	0x1e0940
00000000001e093c	mov	x20, x0
00000000001e0940	ldr	x1, [sp, #0x20]
00000000001e0944	add	x0, sp, #0x18
00000000001e0948	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondNS_6vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS8_EEEEEENS_19__map_value_compareIS4_SC_NS_4lessIS4_EELb1EEENS9_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
00000000001e094c	b	0x1e0958
00000000001e0950	b	0x1e0954
00000000001e0954	mov	x20, x0
00000000001e0958	str	x19, [sp, #0x18]
00000000001e095c	add	x0, sp, #0x18
00000000001e0960	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001e0964	mov	x0, x20
00000000001e0968	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawerRouted::BondDrawerRouted(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerRoutedC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001e0310	stp	x29, x30, [sp, #-0x10]!
00000000001e0314	mov	x29, sp
00000000001e0318	bl	__ZN19BondDrawerNonLinearC2ERK6CDBond
00000000001e031c	adrp	x8, 1202 ; 0x692000
00000000001e0320	add	x8, x8, #0x770
00000000001e0324	str	x8, [x0]
00000000001e0328	ldp	x29, x30, [sp], #0x10
00000000001e032c	ret
```

### `BondDrawerRouted::BondDrawerRouted(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerRoutedC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001e0330	stp	x29, x30, [sp, #-0x10]!
00000000001e0334	mov	x29, sp
00000000001e0338	bl	__ZN19BondDrawerNonLinearC2ERK6CDBond
00000000001e033c	adrp	x8, 1202 ; 0x692000
00000000001e0340	add	x8, x8, #0x770
00000000001e0344	str	x8, [x0]
00000000001e0348	ldp	x29, x30, [sp], #0x10
00000000001e034c	ret
```


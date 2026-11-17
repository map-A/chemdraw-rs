# 类反汇编规范：`ClosedMolecularShape`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ClosedMolecularShape::ClosedMolecularShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)` | 23 | Medium |
| `ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)` | 24 | Medium |
| `ClosedMolecularShape::ClosedMolecularShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)` | 1 | Trivial/Inline |
| `ClosedMolecularShape::GetFillColor() const` | 3 | Trivial/Inline |
| `ClosedMolecularShape::GetDrawFillColor() const` | 65 | Complex |
| `ClosedMolecularShape::SetFillColor(CDColor const&)` | 3 | Trivial/Inline |
| `ClosedMolecularShape::GetShape() const` | 1 | Trivial/Inline |
| `ClosedMolecularShape::HasEdge(CDBond const&) const` | 13 | Medium |
| `ClosedMolecularShape::operator==(ClosedMolecularShape const&) const` | 15 | Medium |
| `ClosedMolecularShape::operator<(ClosedMolecularShape const&) const` | 29 | Medium |
| `ClosedMolecularShape::GetPolygon() const` | 130 | Complex |
| `ClosedMolecularShape::FillClosedShape(CwPortBase&) const` | 36 | Complex |
| `ClosedMolecularShape::CreateShapesFromRingFinder(RingFinder const&, CDObjectSet<CDObject> const*)` | 146 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ClosedMolecularShape::CreateShapesFromRingFinder(RingFinder const&, CDObjectSet<CDObject> const*)`

- **符号原名**：`__ZN20ClosedMolecularShape26CreateShapesFromRingFinderERK10RingFinderPK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：146 行

```asm
000000000005d934	sub	sp, sp, #0xa0
000000000005d938	stp	x28, x27, [sp, #0x40]
000000000005d93c	stp	x26, x25, [sp, #0x50]
000000000005d940	stp	x24, x23, [sp, #0x60]
000000000005d944	stp	x22, x21, [sp, #0x70]
000000000005d948	stp	x20, x19, [sp, #0x80]
000000000005d94c	stp	x29, x30, [sp, #0x90]
000000000005d950	add	x29, sp, #0x90
000000000005d954	mov	x19, x8
000000000005d958	stp	xzr, xzr, [x8]
000000000005d95c	str	xzr, [x8, #0x10]
000000000005d960	ldp	x23, x24, [x0, #0x98]
000000000005d964	cmp	x23, x24
000000000005d968	b.eq	0x5dac4
000000000005d96c	mov	x20, x1
000000000005d970	add	x25, x1, #0x8
000000000005d974	add	x21, x19, #0x10
000000000005d978	cbz	x20, 0x5da34
000000000005d97c	mov	x22, x23
000000000005d980	ldr	x26, [x22], #0x8
000000000005d984	cmp	x26, x22
000000000005d988	b.eq	0x5da34
000000000005d98c	ldr	x27, [x26, #0x20]
000000000005d990	ldr	x8, [x27, #0xf0]
000000000005d994	str	x8, [sp, #0x28]
000000000005d998	cbz	x8, 0x5d9d4
000000000005d99c	add	x1, sp, #0x28
000000000005d9a0	mov	x0, x20
000000000005d9a4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000005d9a8	cmp	x25, x0
000000000005d9ac	b.eq	0x5d9d4
000000000005d9b0	ldr	x8, [x27, #0xf8]
000000000005d9b4	str	x8, [sp, #0x28]
000000000005d9b8	cbz	x8, 0x5d9d4
000000000005d9bc	add	x1, sp, #0x28
000000000005d9c0	mov	x0, x20
000000000005d9c4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000005d9c8	cmp	x25, x0
000000000005d9cc	cset	w28, ne
000000000005d9d0	b	0x5d9d8
000000000005d9d4	mov	w28, #0x0
000000000005d9d8	str	x27, [sp, #0x28]
000000000005d9dc	add	x1, sp, #0x28
000000000005d9e0	mov	x0, x20
000000000005d9e4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000005d9e8	cmp	x25, x0
000000000005d9ec	cset	w8, ne
000000000005d9f0	orr	w8, w8, w28
000000000005d9f4	cmp	w8, #0x1
000000000005d9f8	b.ne	0x5dab0
000000000005d9fc	ldr	x9, [x26, #0x8]
000000000005da00	cbz	x9, 0x5da14
000000000005da04	mov	x8, x9
000000000005da08	ldr	x9, [x9]
000000000005da0c	cbnz	x9, 0x5da04
000000000005da10	b	0x5da28
000000000005da14	ldr	x8, [x26, #0x10]
000000000005da18	ldr	x9, [x8]
000000000005da1c	cmp	x9, x26
000000000005da20	mov	x26, x8
000000000005da24	b.ne	0x5da14
000000000005da28	mov	x26, x8
000000000005da2c	cmp	x8, x22
000000000005da30	b.ne	0x5d98c
000000000005da34	stp	xzr, xzr, [sp, #0x30]
000000000005da38	str	xzr, [sp, #0x28]
000000000005da3c	mov	x3, x23
000000000005da40	ldr	x2, [x3], #0x8
000000000005da44	add	x0, sp, #0x28
000000000005da48	mov	x1, #0x0
000000000005da4c	bl	__ZNSt3__16vectorIPK6CDBondNS_9allocatorIS3_EEE6insertINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEELi0EEENS_11__wrap_iterIPS3_EENSE_IPKS3_EET_SK_
000000000005da50	mov	x0, sp
000000000005da54	add	x1, sp, #0x28
000000000005da58	bl	__ZN20ClosedMolecularShapeC2ERKNSt3__16vectorIPK6CDBondNS0_9allocatorIS4_EEEE
000000000005da5c	ldp	x22, x8, [x19, #0x8]
000000000005da60	cmp	x22, x8
000000000005da64	b.eq	0x5da84
000000000005da68	mov	x2, sp
000000000005da6c	mov	x0, x21
000000000005da70	mov	x1, x22
000000000005da74	bl	__ZNSt3__19allocatorI20ClosedMolecularShapeE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000005da78	add	x8, x22, #0x28
000000000005da7c	str	x8, [x19, #0x8]
000000000005da80	b	0x5da90
000000000005da84	mov	x1, sp
000000000005da88	mov	x0, x19
000000000005da8c	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000005da90	ldr	x0, [sp]
000000000005da94	cbz	x0, 0x5daa0
000000000005da98	str	x0, [sp, #0x8]
000000000005da9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005daa0	ldr	x0, [sp, #0x28]
000000000005daa4	cbz	x0, 0x5dab0
000000000005daa8	str	x0, [sp, #0x30]
000000000005daac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005dab0	add	x23, x23, #0x18
000000000005dab4	cmp	x23, x24
000000000005dab8	b.ne	0x5d978
000000000005dabc	ldp	x0, x1, [x19]
000000000005dac0	b	0x5dacc
000000000005dac4	mov	x1, #0x0
000000000005dac8	mov	x0, #0x0
000000000005dacc	subs	x8, x1, x0
000000000005dad0	asr	x8, x8, #3
000000000005dad4	mov	x9, #-0x3333333333333334
000000000005dad8	movk	x9, #0xcccd
000000000005dadc	mul	x8, x8, x9
000000000005dae0	clz	x8, x8
000000000005dae4	mov	w9, #0x7e
000000000005dae8	sub	x8, x9, x8, lsl #1
000000000005daec	cmp	x1, x0
000000000005daf0	csel	x3, xzr, x8, eq
000000000005daf4	add	x2, sp, #0x28
000000000005daf8	mov	w4, #0x1
000000000005dafc	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP20ClosedMolecularShapeLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
000000000005db00	ldp	x29, x30, [sp, #0x90]
000000000005db04	ldp	x20, x19, [sp, #0x80]
000000000005db08	ldp	x22, x21, [sp, #0x70]
000000000005db0c	ldp	x24, x23, [sp, #0x60]
000000000005db10	ldp	x26, x25, [sp, #0x50]
000000000005db14	ldp	x28, x27, [sp, #0x40]
000000000005db18	add	sp, sp, #0xa0
000000000005db1c	ret
000000000005db20	b	0x5db64
000000000005db24	mov	x20, x0
000000000005db28	b	0x5db34
000000000005db2c	mov	x20, x0
000000000005db30	str	x22, [x19, #0x8]
000000000005db34	ldr	x0, [sp]
000000000005db38	cbz	x0, 0x5db50
000000000005db3c	str	x0, [sp, #0x8]
000000000005db40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005db44	b	0x5db50
000000000005db48	b	0x5db4c
000000000005db4c	mov	x20, x0
000000000005db50	ldr	x0, [sp, #0x28]
000000000005db54	cbz	x0, 0x5db68
000000000005db58	str	x0, [sp, #0x30]
000000000005db5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005db60	b	0x5db68
000000000005db64	mov	x20, x0
000000000005db68	str	x19, [sp]
000000000005db6c	mov	x0, sp
000000000005db70	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000005db74	mov	x0, x20
000000000005db78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ClosedMolecularShape::GetPolygon() const`

- **符号原名**：`__ZNK20ClosedMolecularShape10GetPolygonEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
000000000005d5fc	sub	sp, sp, #0x60
000000000005d600	stp	x22, x21, [sp, #0x30]
000000000005d604	stp	x20, x19, [sp, #0x40]
000000000005d608	stp	x29, x30, [sp, #0x50]
000000000005d60c	add	x29, sp, #0x50
000000000005d610	mov	x19, x8
000000000005d614	stp	xzr, xzr, [x8]
000000000005d618	str	xzr, [x8, #0x10]
000000000005d61c	stp	xzr, xzr, [sp, #0x18]
000000000005d620	str	xzr, [sp, #0x28]
000000000005d624	ldp	x1, x2, [x0]
000000000005d628	sub	x8, x2, x1
000000000005d62c	asr	x3, x8, #3
000000000005d630	add	x0, sp, #0x18
000000000005d634	bl	__ZNSt3__16vectorIPK6CDBondNS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000005d638	ldr	x8, [sp, #0x18]
000000000005d63c	ldr	x22, [x8]
000000000005d640	ldr	x0, [x22, #0xf0]
000000000005d644	ldr	x8, [x0]
000000000005d648	ldr	x9, [x8, #0x1f8]
000000000005d64c	mov	x8, sp
000000000005d650	blr	x9
000000000005d654	ldp	x8, x9, [x19, #0x8]
000000000005d658	cmp	x8, x9
000000000005d65c	b.hs	0x5d67c
000000000005d660	ldr	q0, [sp]
000000000005d664	str	q0, [x8]
000000000005d668	ldr	d0, [sp, #0x10]
000000000005d66c	str	d0, [x8, #0x10]
000000000005d670	add	x8, x8, #0x18
000000000005d674	str	x8, [x19, #0x8]
000000000005d678	b	0x5d688
000000000005d67c	mov	x1, sp
000000000005d680	mov	x0, x19
000000000005d684	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
000000000005d688	ldr	x0, [x22, #0xf8]
000000000005d68c	ldr	x8, [x0]
000000000005d690	ldr	x9, [x8, #0x1f8]
000000000005d694	mov	x8, sp
000000000005d698	blr	x9
000000000005d69c	ldp	x8, x9, [x19, #0x8]
000000000005d6a0	cmp	x8, x9
000000000005d6a4	b.hs	0x5d6c4
000000000005d6a8	ldr	q0, [sp]
000000000005d6ac	str	q0, [x8]
000000000005d6b0	ldr	d0, [sp, #0x10]
000000000005d6b4	str	d0, [x8, #0x10]
000000000005d6b8	add	x8, x8, #0x18
000000000005d6bc	str	x8, [x19, #0x8]
000000000005d6c0	b	0x5d6d0
000000000005d6c4	mov	x1, sp
000000000005d6c8	mov	x0, x19
000000000005d6cc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
000000000005d6d0	ldp	x20, x8, [sp, #0x18]
000000000005d6d4	add	x1, x20, #0x8
000000000005d6d8	subs	x21, x8, x1
000000000005d6dc	b.eq	0x5d6ec
000000000005d6e0	mov	x0, x20
000000000005d6e4	mov	x2, x21
000000000005d6e8	bl	0x575e9c ; symbol stub for: _memmove
000000000005d6ec	add	x8, x20, x21
000000000005d6f0	str	x8, [sp, #0x20]
000000000005d6f4	ldr	x21, [x22, #0xf8]
000000000005d6f8	add	x1, sp, #0x18
000000000005d6fc	mov	x0, x21
000000000005d700	bl	__ZN12_GLOBAL__N_123FindBondConnectedToAtomERK6CDAtomRKNSt3__16vectorIPK6CDBondNS3_9allocatorIS7_EEEE
000000000005d704	mov	x20, x0
000000000005d708	ldr	x8, [sp, #0x20]
000000000005d70c	cmp	x8, x0
000000000005d710	b.ne	0x5d72c
000000000005d714	ldr	x21, [x22, #0xf0]
000000000005d718	add	x1, sp, #0x18
000000000005d71c	mov	x0, x21
000000000005d720	bl	__ZN12_GLOBAL__N_123FindBondConnectedToAtomERK6CDAtomRKNSt3__16vectorIPK6CDBondNS3_9allocatorIS7_EEEE
000000000005d724	mov	x20, x0
000000000005d728	ldr	x8, [sp, #0x20]
000000000005d72c	cmp	x20, x8
000000000005d730	b.eq	0x5d79c
000000000005d734	ldr	x22, [x20]
000000000005d738	ldp	x8, x9, [x22, #0xf0]
000000000005d73c	cmp	x9, x21
000000000005d740	csel	x10, x8, xzr, eq
000000000005d744	cmp	x8, x21
000000000005d748	csel	x0, x9, x10, eq
000000000005d74c	ldr	x8, [x0]
000000000005d750	ldr	x9, [x8, #0x1f8]
000000000005d754	mov	x8, sp
000000000005d758	blr	x9
000000000005d75c	ldp	x8, x9, [x19, #0x8]
000000000005d760	cmp	x8, x9
000000000005d764	b.hs	0x5d784
000000000005d768	ldr	q0, [sp]
000000000005d76c	str	q0, [x8]
000000000005d770	ldr	d0, [sp, #0x10]
000000000005d774	str	d0, [x8, #0x10]
000000000005d778	add	x8, x8, #0x18
000000000005d77c	str	x8, [x19, #0x8]
000000000005d780	b	0x5d790
000000000005d784	mov	x1, sp
000000000005d788	mov	x0, x19
000000000005d78c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
000000000005d790	add	x1, x20, #0x8
000000000005d794	ldr	x8, [sp, #0x20]
000000000005d798	b	0x5d6d8
000000000005d79c	ldr	x0, [sp, #0x18]
000000000005d7a0	cbz	x0, 0x5d7ac
000000000005d7a4	str	x0, [sp, #0x20]
000000000005d7a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005d7ac	ldp	x29, x30, [sp, #0x50]
000000000005d7b0	ldp	x20, x19, [sp, #0x40]
000000000005d7b4	ldp	x22, x21, [sp, #0x30]
000000000005d7b8	add	sp, sp, #0x60
000000000005d7bc	ret
000000000005d7c0	mov	x20, x0
000000000005d7c4	b	0x5d7ec
000000000005d7c8	b	0x5d7d8
000000000005d7cc	b	0x5d7d8
000000000005d7d0	b	0x5d7d8
000000000005d7d4	b	0x5d7d8
000000000005d7d8	mov	x20, x0
000000000005d7dc	ldr	x0, [sp, #0x18]
000000000005d7e0	cbz	x0, 0x5d7ec
000000000005d7e4	str	x0, [sp, #0x20]
000000000005d7e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005d7ec	ldr	x0, [x19]
000000000005d7f0	cbz	x0, 0x5d7fc
000000000005d7f4	str	x0, [x19, #0x8]
000000000005d7f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005d7fc	mov	x0, x20
000000000005d800	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ClosedMolecularShape::GetDrawFillColor() const`

- **符号原名**：`__ZNK20ClosedMolecularShape16GetDrawFillColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
000000000005d404	sub	sp, sp, #0x70
000000000005d408	stp	d9, d8, [sp, #0x30]
000000000005d40c	stp	x22, x21, [sp, #0x40]
000000000005d410	stp	x20, x19, [sp, #0x50]
000000000005d414	stp	x29, x30, [sp, #0x60]
000000000005d418	add	x29, sp, #0x60
000000000005d41c	mov	x20, x0
000000000005d420	mov	x19, x8
000000000005d424	ldp	x21, x22, [x0]
000000000005d428	cmp	x21, x22
000000000005d42c	b.eq	0x5d494
000000000005d430	ldr	x0, [x21]
000000000005d434	bl	__ZNK8CDObject14HasPerspectiveEv
000000000005d438	tbnz	w0, #0x0, 0x5d44c
000000000005d43c	add	x21, x21, #0x8
000000000005d440	cmp	x21, x22
000000000005d444	b.ne	0x5d430
000000000005d448	mov	x21, x22
000000000005d44c	ldr	x22, [x20, #0x8]
000000000005d450	cmp	x21, x22
000000000005d454	b.eq	0x5d494
000000000005d458	ldr	x21, [x20]
000000000005d45c	movi	d8, #0000000000000000
000000000005d460	cmp	x21, x22
000000000005d464	b.eq	0x5d4b4
000000000005d468	ldr	x0, [x21], #0x8
000000000005d46c	ldr	x8, [x0]
000000000005d470	ldr	x9, [x8, #0x3c8]
000000000005d474	add	x8, sp, #0x18
000000000005d478	blr	x9
000000000005d47c	ldr	d0, [sp, #0x28]
000000000005d480	fadd	d8, d8, d0
000000000005d484	cmp	x21, x22
000000000005d488	b.ne	0x5d468
000000000005d48c	ldp	x8, x22, [x20]
000000000005d490	b	0x5d4b8
000000000005d494	add	x1, x20, #0x18
000000000005d498	mov	x0, x19
000000000005d49c	ldp	x29, x30, [sp, #0x60]
000000000005d4a0	ldp	x20, x19, [sp, #0x50]
000000000005d4a4	ldp	x22, x21, [sp, #0x40]
000000000005d4a8	ldp	d9, d8, [sp, #0x30]
000000000005d4ac	add	sp, sp, #0x70
000000000005d4b0	b	__ZN7CDColorC1ERKS_
000000000005d4b4	mov	x8, x22
000000000005d4b8	ldr	x9, [x8]
000000000005d4bc	ldr	x21, [x9, #0x70]
000000000005d4c0	sub	x8, x22, x8
000000000005d4c4	asr	x8, x8, #3
000000000005d4c8	ucvtf	d0, x8
000000000005d4cc	fdiv	d8, d8, d0
000000000005d4d0	add	x1, x20, #0x18
000000000005d4d4	add	x0, sp, #0x8
000000000005d4d8	bl	__ZN7CDColorC1ERKS_
000000000005d4dc	add	x1, sp, #0x8
000000000005d4e0	mov	x8, x19
000000000005d4e4	mov	x0, x21
000000000005d4e8	fmov	d0, d8
000000000005d4ec	bl	__ZNK4Page25CalculateDepthFadedColourE7CDColord
000000000005d4f0	ldp	x29, x30, [sp, #0x60]
000000000005d4f4	ldp	x20, x19, [sp, #0x50]
000000000005d4f8	ldp	x22, x21, [sp, #0x40]
000000000005d4fc	ldp	d9, d8, [sp, #0x30]
000000000005d500	add	sp, sp, #0x70
000000000005d504	ret
```

### `ClosedMolecularShape::FillClosedShape(CwPortBase&) const`

- **符号原名**：`__ZNK20ClosedMolecularShape15FillClosedShapeER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000005d8a4	sub	sp, sp, #0x40
000000000005d8a8	stp	x20, x19, [sp, #0x20]
000000000005d8ac	stp	x29, x30, [sp, #0x30]
000000000005d8b0	add	x29, sp, #0x30
000000000005d8b4	mov	x19, x1
000000000005d8b8	mov	x20, x0
000000000005d8bc	add	x8, sp, #0x8
000000000005d8c0	bl	__ZNK20ClosedMolecularShape16GetDrawFillColorEv
000000000005d8c4	ldr	x8, [x19]
000000000005d8c8	ldr	x8, [x8, #0x30]
000000000005d8cc	add	x1, sp, #0x8
000000000005d8d0	mov	x0, x19
000000000005d8d4	blr	x8
000000000005d8d8	add	x8, sp, #0x8
000000000005d8dc	mov	x0, x20
000000000005d8e0	bl	__ZNK20ClosedMolecularShape10GetPolygonEv
000000000005d8e4	ldr	x8, [x19]
000000000005d8e8	ldr	x8, [x8, #0x288]
000000000005d8ec	add	x1, sp, #0x8
000000000005d8f0	mov	x0, x19
000000000005d8f4	blr	x8
000000000005d8f8	ldr	x0, [sp, #0x8]
000000000005d8fc	cbz	x0, 0x5d908
000000000005d900	str	x0, [sp, #0x10]
000000000005d904	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005d908	ldp	x29, x30, [sp, #0x30]
000000000005d90c	ldp	x20, x19, [sp, #0x20]
000000000005d910	add	sp, sp, #0x40
000000000005d914	ret
000000000005d918	mov	x19, x0
000000000005d91c	ldr	x0, [sp, #0x8]
000000000005d920	cbz	x0, 0x5d92c
000000000005d924	str	x0, [sp, #0x10]
000000000005d928	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005d92c	mov	x0, x19
000000000005d930	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ClosedMolecularShape::operator<(ClosedMolecularShape const&) const`

- **符号原名**：`__ZNK20ClosedMolecularShapeltERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000005d588	ldp	x9, x8, [x0]
000000000005d58c	sub	x10, x8, x9
000000000005d590	asr	x12, x10, #3
000000000005d594	ldp	x11, x10, [x1]
000000000005d598	sub	x13, x10, x11
000000000005d59c	cmp	x12, x13, asr #3
000000000005d5a0	b.hs	0x5d5ac
000000000005d5a4	mov	w0, #0x1
000000000005d5a8	ret
000000000005d5ac	asr	x13, x13, #3
000000000005d5b0	cmp	x12, x13
000000000005d5b4	ccmp	x11, x10, #0x4, ls
000000000005d5b8	b.eq	0x5d5f4
000000000005d5bc	add	x11, x11, #0x8
000000000005d5c0	cmp	x9, x8
000000000005d5c4	b.eq	0x5d5a4
000000000005d5c8	ldr	x12, [x9]
000000000005d5cc	ldur	x13, [x11, #-0x8]
000000000005d5d0	ldr	w12, [x12, #0x2c]
000000000005d5d4	ldr	w13, [x13, #0x2c]
000000000005d5d8	cmp	w12, w13
000000000005d5dc	b.lt	0x5d5a4
000000000005d5e0	add	x9, x9, #0x8
000000000005d5e4	cmp	w13, w12
000000000005d5e8	ccmp	x11, x10, #0x4, ge
000000000005d5ec	add	x11, x11, #0x8
000000000005d5f0	b.ne	0x5d5c0
000000000005d5f4	mov	w0, #0x0
000000000005d5f8	ret
```

### `ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)`

- **符号原名**：`__ZN20ClosedMolecularShape8SetShapeERKNSt3__16vectorIPK6CDBondNS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000005d394	stp	x20, x19, [sp, #-0x20]!
000000000005d398	stp	x29, x30, [sp, #0x10]
000000000005d39c	add	x29, sp, #0x10
000000000005d3a0	mov	x19, x0
000000000005d3a4	cmp	x0, x1
000000000005d3a8	b.eq	0x5d3c4
000000000005d3ac	ldp	x8, x2, [x1]
000000000005d3b0	sub	x9, x2, x8
000000000005d3b4	asr	x3, x9, #3
000000000005d3b8	mov	x0, x19
000000000005d3bc	mov	x1, x8
000000000005d3c0	bl	__ZNSt3__16vectorIPK6CDBondNS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
000000000005d3c4	ldp	x0, x1, [x19]
000000000005d3c8	subs	x8, x1, x0
000000000005d3cc	asr	x8, x8, #3
000000000005d3d0	clz	x8, x8
000000000005d3d4	mov	w9, #0x7e
000000000005d3d8	sub	x8, x9, x8, lsl #1
000000000005d3dc	cmp	x1, x0
000000000005d3e0	csel	x2, xzr, x8, eq
000000000005d3e4	mov	w3, #0x1
000000000005d3e8	ldp	x29, x30, [sp, #0x10]
000000000005d3ec	ldp	x20, x19, [sp], #0x20
000000000005d3f0	b	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZN20ClosedMolecularShape8SetShapeERKNS_6vectorIPK6CDBondNS_9allocatorIS6_EEEEE3$_1PS6_Lb0EEEvT1_SF_T0_NS_15iterator_traitsISF_E15difference_typeEb
```

### `ClosedMolecularShape::ClosedMolecularShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)`

- **符号原名**：`__ZN20ClosedMolecularShapeC2ERKNSt3__16vectorIPK6CDBondNS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000005d338	stp	x20, x19, [sp, #-0x20]!
000000000005d33c	stp	x29, x30, [sp, #0x10]
000000000005d340	add	x29, sp, #0x10
000000000005d344	mov	x20, x1
000000000005d348	mov	x19, x0
000000000005d34c	stp	xzr, xzr, [x0]
000000000005d350	str	xzr, [x0, #0x10]
000000000005d354	add	x0, x0, #0x18
000000000005d358	bl	__ZN7CDColorC1Ev
000000000005d35c	mov	x0, x19
000000000005d360	mov	x1, x20
000000000005d364	bl	__ZN20ClosedMolecularShape8SetShapeERKNSt3__16vectorIPK6CDBondNS0_9allocatorIS4_EEEE
000000000005d368	mov	x0, x19
000000000005d36c	ldp	x29, x30, [sp, #0x10]
000000000005d370	ldp	x20, x19, [sp], #0x20
000000000005d374	ret
000000000005d378	mov	x20, x0
000000000005d37c	ldr	x0, [x19]
000000000005d380	cbz	x0, 0x5d38c
000000000005d384	str	x0, [x19, #0x8]
000000000005d388	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005d38c	mov	x0, x20
000000000005d390	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ClosedMolecularShape::operator==(ClosedMolecularShape const&) const`

- **符号原名**：`__ZNK20ClosedMolecularShapeeqERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000005d54c	stp	x29, x30, [sp, #-0x10]!
000000000005d550	mov	x29, sp
000000000005d554	ldp	x0, x8, [x0]
000000000005d558	sub	x2, x8, x0
000000000005d55c	ldp	x1, x8, [x1]
000000000005d560	sub	x8, x8, x1
000000000005d564	cmp	x2, x8
000000000005d568	b.ne	0x5d57c
000000000005d56c	bl	0x575e84 ; symbol stub for: _memcmp
000000000005d570	cmp	w0, #0x0
000000000005d574	cset	w0, eq
000000000005d578	b	0x5d580
000000000005d57c	mov	w0, #0x0
000000000005d580	ldp	x29, x30, [sp], #0x10
000000000005d584	ret
```

### `ClosedMolecularShape::HasEdge(CDBond const&) const`

- **符号原名**：`__ZNK20ClosedMolecularShape7HasEdgeERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000005d518	ldp	x8, x9, [x0]
000000000005d51c	cmp	x8, x9
000000000005d520	b.eq	0x5d540
000000000005d524	ldr	x10, [x8]
000000000005d528	cmp	x10, x1
000000000005d52c	b.eq	0x5d540
000000000005d530	add	x8, x8, #0x8
000000000005d534	cmp	x8, x9
000000000005d538	b.ne	0x5d524
000000000005d53c	mov	x8, x9
000000000005d540	cmp	x8, x9
000000000005d544	cset	w0, ne
000000000005d548	ret
```


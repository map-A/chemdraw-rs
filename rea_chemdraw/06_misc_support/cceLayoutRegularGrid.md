# 类反汇编规范：`cceLayoutRegularGrid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceLayoutRegularGrid::AddGridNode(cceLayoutRegularGrid::Node const&)` | 61 | Complex |
| `cceLayoutRegularGrid::SetNodesPosition(cceLayoutRegularGrid::Node&, int, int)` | 2 | Trivial/Inline |
| `cceLayoutRegularGrid::SetNodeWidthAndHeight(cceLayoutRegularGrid::Node&, double, double)` | 2 | Trivial/Inline |
| `cceLayoutRegularGrid::CalculateAngleToAlignPCAVectorOfExpandedResidueWithYAxis(std::__1::vector<std::__1::pair<double, double>, std::__1::allocator<std::__1::pair<double, double>>> const&)` | 241 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceLayoutRegularGrid::CalculateAngleToAlignPCAVectorOfExpandedResidueWithYAxis(std::__1::vector<std::__1::pair<double, double>, std::__1::allocator<std::__1::pair<double, double>>> const&)`

- **符号原名**：`__ZN20cceLayoutRegularGrid56CalculateAngleToAlignPCAVectorOfExpandedResidueWithYAxisERKNSt3__16vectorINS0_4pairIddEENS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：241 行

```asm
000000000055d4ec	sub	sp, sp, #0x140
000000000055d4f0	stp	d9, d8, [sp, #0xe0]
000000000055d4f4	stp	x28, x27, [sp, #0xf0]
000000000055d4f8	stp	x24, x23, [sp, #0x100]
000000000055d4fc	stp	x22, x21, [sp, #0x110]
000000000055d500	stp	x20, x19, [sp, #0x120]
000000000055d504	stp	x29, x30, [sp, #0x130]
000000000055d508	add	x29, sp, #0x130
000000000055d50c	adrp	x8, 1095 ; 0x9a4000
000000000055d510	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000055d514	ldr	x8, [x8]
000000000055d518	stur	x8, [x29, #-0x58]
000000000055d51c	stp	xzr, xzr, [sp, #0x60]
000000000055d520	str	xzr, [sp, #0x70]
000000000055d524	ldp	x20, x21, [x0]
000000000055d528	cmp	x20, x21
000000000055d52c	b.eq	0x55d608
000000000055d530	add	x8, sp, #0x60
000000000055d534	add	x19, x8, #0x10
000000000055d538	mov	x22, #0x7ffffffffffffff0
000000000055d53c	mov	x23, #0xfffffffffffffff
000000000055d540	ldp	d9, d8, [x20]
000000000055d544	ldp	x8, x9, [sp, #0x68]
000000000055d548	cmp	x8, x9
000000000055d54c	b.eq	0x55d55c
000000000055d550	stp	d9, d8, [x8], #0x10
000000000055d554	str	x8, [sp, #0x68]
000000000055d558	b	0x55d5f0
000000000055d55c	ldr	x9, [sp, #0x60]
000000000055d560	sub	x8, x8, x9
000000000055d564	asr	x24, x8, #4
000000000055d568	add	x9, x24, #0x1
000000000055d56c	lsr	x10, x9, #60
000000000055d570	cbnz	x10, 0x55d804
000000000055d574	asr	x10, x8, #3
000000000055d578	cmp	x10, x9
000000000055d57c	csel	x9, x10, x9, hi
000000000055d580	cmp	x8, x22
000000000055d584	csel	x1, x9, x23, lo
000000000055d588	cbz	x1, 0x55d598
000000000055d58c	mov	x0, x19
000000000055d590	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5Eigen6MatrixIdLi2ELi1ELi0ELi2ELi1EEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000055d594	b	0x55d59c
000000000055d598	mov	x0, #0x0
000000000055d59c	add	x9, x0, x24, lsl #4
000000000055d5a0	stp	d9, d8, [x9]
000000000055d5a4	ldp	x11, x8, [sp, #0x60]
000000000055d5a8	mov	x10, x9
000000000055d5ac	cmp	x8, x11
000000000055d5b0	b.eq	0x55d5d4
000000000055d5b4	ldur	q0, [x8, #-0x10]
000000000055d5b8	stur	q0, [x10, #-0x10]
000000000055d5bc	sub	x10, x10, #0x10
000000000055d5c0	sub	x12, x8, #0x10
000000000055d5c4	mov	x8, x12
000000000055d5c8	cmp	x12, x11
000000000055d5cc	b.ne	0x55d5b4
000000000055d5d0	ldr	x8, [sp, #0x60]
000000000055d5d4	add	x11, x0, x1, lsl #4
000000000055d5d8	add	x9, x9, #0x10
000000000055d5dc	stp	x10, x9, [sp, #0x60]
000000000055d5e0	str	x11, [sp, #0x70]
000000000055d5e4	cbz	x8, 0x55d5f0
000000000055d5e8	mov	x0, x8
000000000055d5ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055d5f0	add	x20, x20, #0x10
000000000055d5f4	cmp	x20, x21
000000000055d5f8	b.ne	0x55d540
000000000055d5fc	ldp	x9, x8, [sp, #0x60]
000000000055d600	sub	x8, x8, x9
000000000055d604	b	0x55d60c
000000000055d608	mov	x8, #0x0
000000000055d60c	asr	x2, x8, #4
000000000055d610	stp	xzr, xzr, [sp, #0x48]
000000000055d614	asr	x1, x8, #3
000000000055d618	str	xzr, [sp, #0x58]
000000000055d61c	add	x0, sp, #0x48
000000000055d620	mov	w3, #0x2
000000000055d624	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000055d628	ldp	x8, x9, [sp, #0x60]
000000000055d62c	subs	x10, x9, x8
000000000055d630	b.eq	0x55d690
000000000055d634	mov	x9, #0x0
000000000055d638	asr	x11, x10, #4
000000000055d63c	ldp	x2, x3, [sp, #0x50]
000000000055d640	ldr	x10, [sp, #0x48]
000000000055d644	cmp	x11, #0x1
000000000055d648	csinc	x11, x11, xzr, hi
000000000055d64c	lsl	x12, x2, #3
000000000055d650	cmp	x3, #0x1
000000000055d654	b.lt	0x55d678
000000000055d658	mov	x13, x10
000000000055d65c	mov	x14, x8
000000000055d660	mov	x15, x3
000000000055d664	ldr	d0, [x14], #0x8
000000000055d668	str	d0, [x13]
000000000055d66c	add	x13, x13, x12
000000000055d670	subs	x15, x15, #0x1
000000000055d674	b.ne	0x55d664
000000000055d678	add	x9, x9, #0x1
000000000055d67c	add	x8, x8, #0x10
000000000055d680	add	x10, x10, #0x8
000000000055d684	cmp	x9, x11
000000000055d688	b.ne	0x55d650
000000000055d68c	b	0x55d694
000000000055d690	ldp	x2, x3, [sp, #0x50]
000000000055d694	scvtf	d0, x2
000000000055d698	add	x8, sp, #0x48
000000000055d69c	str	x8, [sp, #0x80]
000000000055d6a0	str	x8, [sp, #0x90]
000000000055d6a4	str	x3, [sp, #0xa8]
000000000055d6a8	str	d0, [sp, #0xb0]
000000000055d6ac	str	x2, [sp, #0xc0]
000000000055d6b0	stp	xzr, xzr, [sp, #0x38]
000000000055d6b4	str	xzr, [sp, #0x30]
000000000055d6b8	cbz	x2, 0x55d6d0
000000000055d6bc	cbz	x3, 0x55d6d0
000000000055d6c0	mov	x8, #0x7fffffffffffffff
000000000055d6c4	sdiv	x8, x8, x3
000000000055d6c8	cmp	x8, x2
000000000055d6cc	b.lt	0x55d838
000000000055d6d0	mul	x1, x3, x2
000000000055d6d4	add	x0, sp, #0x30
000000000055d6d8	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000055d6dc	add	x19, sp, #0x30
000000000055d6e0	add	x0, sp, #0x30
000000000055d6e4	add	x1, sp, #0x80
000000000055d6e8	add	x2, sp, #0x18
000000000055d6ec	bl	__ZN5Eigen8internal26call_dense_assignment_loopINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS_13CwiseBinaryOpINS0_20scalar_difference_opIddEEKS3_KNS_9ReplicateINS4_INS0_18scalar_quotient_opIddEEKNS_16PartialReduxExprIS3_NS0_10member_sumIddEELi0EEEKNS_14CwiseNullaryOpINS0_18scalar_constant_opIdEEKNS2_IdLi1ELin1ELi1ELi1ELin1EEEEEEELin1ELi1EEEEENS0_9assign_opIddEEEEvRT_RKT0_RKT1_
000000000055d6f0	ldp	x9, x8, [sp, #0x60]
000000000055d6f4	sub	x8, x8, x9
000000000055d6f8	asr	x8, x8, #4
000000000055d6fc	sub	x8, x8, #0x1
000000000055d700	ucvtf	d0, x8
000000000055d704	ldr	x2, [sp, #0x40]
000000000055d708	dup.2d	v1, x2
000000000055d70c	stp	x19, x19, [sp, #0x80]
000000000055d710	str	q1, [sp, #0x90]
000000000055d714	str	d0, [sp, #0xa0]
000000000055d718	stp	xzr, xzr, [sp, #0x20]
000000000055d71c	str	xzr, [sp, #0x18]
000000000055d720	cbz	x2, 0x55d734
000000000055d724	mov	x8, #0x7fffffffffffffff
000000000055d728	sdiv	x8, x8, x2
000000000055d72c	cmp	x8, x2
000000000055d730	b.lt	0x55d814
000000000055d734	mul	x1, x2, x2
000000000055d738	add	x0, sp, #0x18
000000000055d73c	mov	x3, x2
000000000055d740	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000055d744	add	x0, sp, #0x18
000000000055d748	add	x1, sp, #0x80
000000000055d74c	add	x2, sp, #0x78
000000000055d750	bl	__ZN5Eigen8internal26call_dense_assignment_loopINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS_13CwiseBinaryOpINS0_18scalar_quotient_opIddEEKNS_7ProductINS_9TransposeIKS3_EES3_Li0EEEKNS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES9_EEEENS0_9assign_opIddEEEEvRT_RKT0_RKT1_
000000000055d754	add	x0, sp, #0x80
000000000055d758	add	x1, sp, #0x18
000000000055d75c	mov	w2, #0x80
000000000055d760	bl	__ZN5Eigen22SelfAdjointEigenSolverINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEEC2IS2_EERKNS_9EigenBaseIT_EEi
000000000055d764	ldp	x8, x9, [sp, #0x80]
000000000055d768	lsl	x9, x9, #3
000000000055d76c	ldr	q0, [x8, x9]
000000000055d770	str	q0, [sp]
000000000055d774	ldr	x0, [sp, #0xa8]
000000000055d778	bl	0x889574 ; symbol stub for: _free
000000000055d77c	ldr	x0, [sp, #0x98]
000000000055d780	bl	0x889574 ; symbol stub for: _free
000000000055d784	ldr	x0, [sp, #0x80]
000000000055d788	bl	0x889574 ; symbol stub for: _free
000000000055d78c	ldr	x0, [sp, #0x18]
000000000055d790	bl	0x889574 ; symbol stub for: _free
000000000055d794	ldr	x0, [sp, #0x30]
000000000055d798	bl	0x889574 ; symbol stub for: _free
000000000055d79c	ldr	x0, [sp, #0x48]
000000000055d7a0	bl	0x889574 ; symbol stub for: _free
000000000055d7a4	ldr	x0, [sp, #0x60]
000000000055d7a8	cbz	x0, 0x55d7b4
000000000055d7ac	str	x0, [sp, #0x68]
000000000055d7b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055d7b4	ldr	q0, [sp]
000000000055d7b8	mov	d1, v0[1]
000000000055d7bc	bl	0x889424 ; symbol stub for: _atan2
000000000055d7c0	fcmp	d0, d0
000000000055d7c4	movi	d1, #0000000000000000
000000000055d7c8	fcsel	d0, d0, d1, vc
000000000055d7cc	ldur	x8, [x29, #-0x58]
000000000055d7d0	adrp	x9, 1095 ; 0x9a4000
000000000055d7d4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000055d7d8	ldr	x9, [x9]
000000000055d7dc	cmp	x9, x8
000000000055d7e0	b.ne	0x55d810
000000000055d7e4	ldp	x29, x30, [sp, #0x130]
000000000055d7e8	ldp	x20, x19, [sp, #0x120]
000000000055d7ec	ldp	x22, x21, [sp, #0x110]
000000000055d7f0	ldp	x24, x23, [sp, #0x100]
000000000055d7f4	ldp	x28, x27, [sp, #0xf0]
000000000055d7f8	ldp	d9, d8, [sp, #0xe0]
000000000055d7fc	add	sp, sp, #0x140
000000000055d800	ret
000000000055d804	add	x0, sp, #0x60
000000000055d808	bl	__ZNKSt3__16vectorIN5Eigen6MatrixIdLi2ELi1ELi0ELi2ELi1EEENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
000000000055d80c	b	0x55d858
000000000055d810	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000055d814	mov	w0, #0x8
000000000055d818	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000055d81c	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000055d820	adrp	x1, 1095 ; 0x9a4000
000000000055d824	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000055d828	adrp	x2, 1095 ; 0x9a4000
000000000055d82c	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000055d830	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000055d834	b	0x55d858
000000000055d838	mov	w0, #0x8
000000000055d83c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000055d840	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000055d844	adrp	x1, 1095 ; 0x9a4000
000000000055d848	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000055d84c	adrp	x2, 1095 ; 0x9a4000
000000000055d850	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000055d854	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000055d858	brk	#0x1
000000000055d85c	b	0x55d870
000000000055d860	mov	x19, x0
000000000055d864	b	0x55d884
000000000055d868	mov	x19, x0
000000000055d86c	b	0x55d87c
000000000055d870	mov	x19, x0
000000000055d874	ldr	x0, [sp, #0x18]
000000000055d878	bl	0x889574 ; symbol stub for: _free
000000000055d87c	ldr	x0, [sp, #0x30]
000000000055d880	bl	0x889574 ; symbol stub for: _free
000000000055d884	ldr	x0, [sp, #0x48]
000000000055d888	bl	0x889574 ; symbol stub for: _free
000000000055d88c	b	0x55d898
000000000055d890	b	0x55d894
000000000055d894	mov	x19, x0
000000000055d898	ldr	x0, [sp, #0x60]
000000000055d89c	cbz	x0, 0x55d8a8
000000000055d8a0	str	x0, [sp, #0x68]
000000000055d8a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055d8a8	mov	x0, x19
000000000055d8ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceLayoutRegularGrid::AddGridNode(cceLayoutRegularGrid::Node const&)`

- **符号原名**：`__ZN20cceLayoutRegularGrid11AddGridNodeERKNS_4NodeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000055d3e8	stp	x22, x21, [sp, #-0x30]!
000000000055d3ec	stp	x20, x19, [sp, #0x10]
000000000055d3f0	stp	x29, x30, [sp, #0x20]
000000000055d3f4	add	x29, sp, #0x20
000000000055d3f8	mov	x20, x1
000000000055d3fc	mov	x19, x0
000000000055d400	ldr	x9, [x0, #0x10]!
000000000055d404	ldur	x8, [x0, #-0x8]
000000000055d408	cmp	x8, x9
000000000055d40c	b.eq	0x55d42c
000000000055d410	ldp	q0, q1, [x20]
000000000055d414	stp	q0, q1, [x8], #0x20
000000000055d418	str	x8, [x19, #0x8]
000000000055d41c	ldp	x29, x30, [sp, #0x20]
000000000055d420	ldp	x20, x19, [sp, #0x10]
000000000055d424	ldp	x22, x21, [sp], #0x30
000000000055d428	ret
000000000055d42c	ldr	x9, [x19]
000000000055d430	sub	x8, x8, x9
000000000055d434	asr	x21, x8, #5
000000000055d438	add	x9, x21, #0x1
000000000055d43c	lsr	x10, x9, #59
000000000055d440	cbnz	x10, 0x55d4d4
000000000055d444	asr	x10, x8, #4
000000000055d448	cmp	x10, x9
000000000055d44c	csel	x9, x10, x9, hi
000000000055d450	mov	x10, #0x7fffffffffffffe0
000000000055d454	mov	x11, #0x7ffffffffffffff
000000000055d458	cmp	x8, x10
000000000055d45c	csel	x1, x9, x11, lo
000000000055d460	cbz	x1, 0x55d46c
000000000055d464	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN20cceLayoutRegularGrid4NodeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000055d468	b	0x55d470
000000000055d46c	mov	x0, #0x0
000000000055d470	add	x10, x0, x21, lsl #5
000000000055d474	add	x8, x0, x1, lsl #5
000000000055d478	ldp	q0, q1, [x20]
000000000055d47c	stp	q0, q1, [x10]
000000000055d480	add	x9, x10, #0x20
000000000055d484	ldp	x11, x0, [x19]
000000000055d488	cmp	x0, x11
000000000055d48c	b.eq	0x55d4b8
000000000055d490	ldur	q0, [x0, #-0x20]
000000000055d494	ldur	q1, [x0, #-0x14]
000000000055d498	sub	x12, x0, #0x20
000000000055d49c	stur	q1, [x10, #-0x14]
000000000055d4a0	stur	q0, [x10, #-0x20]
000000000055d4a4	sub	x10, x10, #0x20
000000000055d4a8	mov	x0, x12
000000000055d4ac	cmp	x12, x11
000000000055d4b0	b.ne	0x55d490
000000000055d4b4	ldr	x0, [x19]
000000000055d4b8	stp	x10, x9, [x19]
000000000055d4bc	str	x8, [x19, #0x10]
000000000055d4c0	cbz	x0, 0x55d41c
000000000055d4c4	ldp	x29, x30, [sp, #0x20]
000000000055d4c8	ldp	x20, x19, [sp, #0x10]
000000000055d4cc	ldp	x22, x21, [sp], #0x30
000000000055d4d0	b	0x889280 ; symbol stub for: __ZdlPv
000000000055d4d4	mov	x0, x19
000000000055d4d8	bl	__ZNKSt3__16vectorIN20cceLayoutRegularGrid4NodeENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```


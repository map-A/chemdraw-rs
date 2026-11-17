# 类反汇编规范：`Spectrum`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Spectrum::operator=(Spectrum const&)` | 42 | Complex |
| `Spectrum::~Spectrum()` | 28 | Medium |
| `Spectrum::~Spectrum()` | 1 | Trivial/Inline |
| `Spectrum::~Spectrum()` | 1 | Trivial/Inline |
| `Spectrum::Regularize()` | 26 | Medium |
| `Spectrum::SetData(int, double*)` | 5 | Medium |
| `Spectrum::PickPeaksInLineSpectrum()` | 232 | Complex |
| `Spectrum::GetXAxisLabel() const` | 15 | Medium |
| `Spectrum::GetYAxisLabel() const` | 15 | Medium |
| `Spectrum::TypeName() const` | 2 | Trivial/Inline |
| `Spectrum::PickPeaks()` | 1 | Trivial/Inline |
| `Spectrum::IsXAxisLowToHigh() const` | 2 | Trivial/Inline |
| `Spectrum::IsYAxisLabeled() const` | 2 | Trivial/Inline |
| `Spectrum::HasNonDefaultXAxisLabel() const` | 8 | Medium |
| `Spectrum::HasNonDefaultYAxisLabel() const` | 8 | Medium |
| `Spectrum::SetXAxisLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `Spectrum::SetYAxisLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `Spectrum::Spectrum(Spectrum const&)` | 35 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Spectrum::PickPeaksInLineSpectrum()`

- **符号原名**：`__ZN8Spectrum23PickPeaksInLineSpectrumEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：232 行

```asm
00000000000e44a4	sub	sp, sp, #0xe0
00000000000e44a8	stp	d11, d10, [sp, #0x60]
00000000000e44ac	stp	d9, d8, [sp, #0x70]
00000000000e44b0	stp	x28, x27, [sp, #0x80]
00000000000e44b4	stp	x26, x25, [sp, #0x90]
00000000000e44b8	stp	x24, x23, [sp, #0xa0]
00000000000e44bc	stp	x22, x21, [sp, #0xb0]
00000000000e44c0	stp	x20, x19, [sp, #0xc0]
00000000000e44c4	stp	x29, x30, [sp, #0xd0]
00000000000e44c8	add	x29, sp, #0xd0
00000000000e44cc	mov	x19, x0
00000000000e44d0	add	x8, sp, #0x18
00000000000e44d4	add	x22, x8, #0x8
00000000000e44d8	stp	xzr, xzr, [sp, #0x20]
00000000000e44dc	str	x22, [sp, #0x18]
00000000000e44e0	ldr	w9, [x0, #0x8]
00000000000e44e4	cmp	w9, #0x1
00000000000e44e8	b.lt	0xe459c
00000000000e44ec	mov	x21, #0x0
00000000000e44f0	mov	x23, #0x0
00000000000e44f4	adrp	x20, 1430 ; 0x67a000
00000000000e44f8	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000e44fc	ldr	x8, [x19, #0x20]
00000000000e4500	add	x1, x8, x21
00000000000e4504	str	x1, [sp, #0x38]
00000000000e4508	add	x0, sp, #0x18
00000000000e450c	add	x3, sp, #0x38
00000000000e4510	add	x4, sp, #0x30
00000000000e4514	mov	x2, x20
00000000000e4518	bl	__ZNSt3__16__treeINS_12__value_typeIdiEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJRKdEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000e451c	ldr	w8, [x0, #0x28]
00000000000e4520	add	w8, w8, #0x1
00000000000e4524	str	w8, [x0, #0x28]
00000000000e4528	add	x23, x23, #0x1
00000000000e452c	ldrsw	x9, [x19, #0x8]
00000000000e4530	add	x21, x21, #0x8
00000000000e4534	cmp	x23, x9
00000000000e4538	b.lt	0xe44fc
00000000000e453c	ldr	x8, [sp, #0x18]
00000000000e4540	cmp	x8, x22
00000000000e4544	b.eq	0xe459c
00000000000e4548	mov	x10, x8
00000000000e454c	ldr	w11, [x8, #0x28]
00000000000e4550	ldr	w12, [x10, #0x28]
00000000000e4554	cmp	w11, w12
00000000000e4558	csel	x8, x10, x8, lt
00000000000e455c	ldr	x12, [x10, #0x8]
00000000000e4560	cbz	x12, 0xe4574
00000000000e4564	mov	x11, x12
00000000000e4568	ldr	x12, [x12]
00000000000e456c	cbnz	x12, 0xe4564
00000000000e4570	b	0xe4588
00000000000e4574	ldr	x11, [x10, #0x10]
00000000000e4578	ldr	x12, [x11]
00000000000e457c	cmp	x12, x10
00000000000e4580	mov	x10, x11
00000000000e4584	b.ne	0xe4574
00000000000e4588	mov	x10, x11
00000000000e458c	cmp	x11, x22
00000000000e4590	b.ne	0xe454c
00000000000e4594	mov	x22, x8
00000000000e4598	b	0xe459c
00000000000e459c	ldr	w8, [x19, #0x5c]
00000000000e45a0	cmp	w8, #0x4
00000000000e45a4	b.eq	0xe45d0
00000000000e45a8	ldr	w8, [x22, #0x28]
00000000000e45ac	scvtf	d0, w9
00000000000e45b0	adrp	x10, 1191 ; 0x58b000
00000000000e45b4	ldr	d1, [x10, #0x368]
00000000000e45b8	fmul	d0, d0, d1
00000000000e45bc	fcvtzs	w10, d0
00000000000e45c0	cmp	w8, w10
00000000000e45c4	b.ge	0xe45d0
00000000000e45c8	mov	w19, #0x0
00000000000e45cc	b	0xe47e0
00000000000e45d0	cmp	w9, #0x3
00000000000e45d4	b.lt	0xe47dc
00000000000e45d8	mov	x14, #-0x5555555555555556
00000000000e45dc	movk	x14, #0xaaa, lsl #48
00000000000e45e0	sub	w10, w9, #0x1
00000000000e45e4	add	x8, x19, #0x60
00000000000e45e8	str	x8, [sp, #0x10]
00000000000e45ec	add	x21, x19, #0x70
00000000000e45f0	ldr	x8, [x19, #0x20]
00000000000e45f4	ldr	d0, [x22, #0x20]
00000000000e45f8	mov	w20, #0x1
00000000000e45fc	mov	x24, #-0x100000000
00000000000e4600	mov	x25, #0x100000000
00000000000e4604	fmov	d8, #-1.50000000
00000000000e4608	fmov	d9, #3.00000000
00000000000e460c	adrp	x26, 1438 ; 0x682000
00000000000e4610	add	x26, x26, #0xaf8
00000000000e4614	add	x11, x26, #0x10
00000000000e4618	str	x11, [sp, #0x8]
00000000000e461c	ldr	d1, [x8, w20, sxtw #3]
00000000000e4620	fcmp	d1, d0
00000000000e4624	b.eq	0xe47cc
00000000000e4628	sxtw	x11, w20
00000000000e462c	sxtw	x9, w10
00000000000e4630	add	x28, x24, x11, lsl #32
00000000000e4634	add	x10, x8, #0x8
00000000000e4638	add	x12, x11, #0x1
00000000000e463c	mov	x23, x12
00000000000e4640	add	x13, x11, #0x1
00000000000e4644	ldr	d2, [x10, x11, lsl #3]
00000000000e4648	add	x28, x28, x25
00000000000e464c	add	x12, x12, #0x1
00000000000e4650	fcmp	d2, d1
00000000000e4654	ccmp	x11, x9, #0x0, gt
00000000000e4658	fmov	d1, d2
00000000000e465c	mov	x11, x13
00000000000e4660	b.lt	0xe463c
00000000000e4664	sub	x20, x13, #0x1
00000000000e4668	ldp	d2, d1, [x19, #0x10]
00000000000e466c	scvtf	d3, w20
00000000000e4670	fmadd	d1, d2, d3, d1
00000000000e4674	fmadd	d1, d2, d8, d1
00000000000e4678	fmadd	d2, d2, d9, d1
00000000000e467c	fcmp	d1, d2
00000000000e4680	fcsel	d11, d2, d1, gt
00000000000e4684	fcsel	d10, d1, d2, gt
00000000000e4688	ldp	x9, x10, [x19, #0x68]
00000000000e468c	cmp	x9, x10
00000000000e4690	b.eq	0xe46ac
00000000000e4694	add	x10, x26, #0x10
00000000000e4698	str	x10, [x9]
00000000000e469c	stp	d11, d10, [x9, #0x8]
00000000000e46a0	add	x9, x9, #0x18
00000000000e46a4	str	x9, [x19, #0x68]
00000000000e46a8	b	0xe4784
00000000000e46ac	ldr	x8, [sp, #0x10]
00000000000e46b0	ldr	x8, [x8]
00000000000e46b4	sub	x8, x9, x8
00000000000e46b8	asr	x8, x8, #3
00000000000e46bc	mov	x9, #-0x5555555555555556
00000000000e46c0	movk	x9, #0xaaab
00000000000e46c4	mul	x27, x8, x9
00000000000e46c8	add	x8, x27, #0x1
00000000000e46cc	cmp	x8, x14
00000000000e46d0	b.hi	0xe4818
00000000000e46d4	lsl	x9, x27, #1
00000000000e46d8	cmp	x9, x8
00000000000e46dc	csel	x8, x9, x8, hi
00000000000e46e0	mov	x9, #0x5555555555555555
00000000000e46e4	movk	x9, #0x555, lsl #48
00000000000e46e8	cmp	x27, x9
00000000000e46ec	csel	x1, x8, x14, lo
00000000000e46f0	str	x21, [sp, #0x58]
00000000000e46f4	mov	x0, x21
00000000000e46f8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI12SpectrumPeakEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000000e46fc	mov	w8, #0x18
00000000000e4700	madd	x10, x27, x8, x0
00000000000e4704	mov	w14, #0x18
00000000000e4708	ldr	x8, [sp, #0x8]
00000000000e470c	str	x8, [x10]
00000000000e4710	stp	d11, d10, [x10, #0x8]
00000000000e4714	ldp	x9, x8, [x19, #0x60]
00000000000e4718	cmp	x8, x9
00000000000e471c	b.eq	0xe474c
00000000000e4720	mov	x12, x8
00000000000e4724	mov	x11, x10
00000000000e4728	add	x13, x26, #0x10
00000000000e472c	str	x13, [x11, #-0x18]!
00000000000e4730	ldur	q0, [x12, #-0x10]
00000000000e4734	sub	x13, x12, #0x18
00000000000e4738	stur	q0, [x11, #0x8]
00000000000e473c	mov	x12, x13
00000000000e4740	cmp	x13, x9
00000000000e4744	b.ne	0xe4728
00000000000e4748	b	0xe4750
00000000000e474c	mov	x11, x10
00000000000e4750	add	x10, x10, #0x18
00000000000e4754	madd	x12, x1, x14, x0
00000000000e4758	stp	x11, x10, [x19, #0x60]
00000000000e475c	ldr	x10, [x19, #0x70]
00000000000e4760	str	x12, [x19, #0x70]
00000000000e4764	stp	x8, x10, [sp, #0x48]
00000000000e4768	stp	x9, x9, [sp, #0x38]
00000000000e476c	add	x0, sp, #0x38
00000000000e4770	bl	__ZNSt3__114__split_bufferI12SpectrumPeakRNS_9allocatorIS1_EEED2Ev
00000000000e4774	ldr	x8, [x19, #0x20]
00000000000e4778	ldr	d0, [x22, #0x20]
00000000000e477c	mov	x14, #-0x5555555555555556
00000000000e4780	movk	x14, #0xaaa, lsl #48
00000000000e4784	asr	x9, x28, #29
00000000000e4788	ldr	d1, [x8, x9]
00000000000e478c	ldr	w9, [x19, #0x8]
00000000000e4790	fcmp	d1, d0
00000000000e4794	b.le	0xe47cc
00000000000e4798	sxtw	x10, w9
00000000000e479c	sub	x10, x10, #0x1
00000000000e47a0	cmp	w20, w10
00000000000e47a4	csel	w20, w20, w10, gt
00000000000e47a8	sub	x11, x23, #0x1
00000000000e47ac	cmp	x11, x10
00000000000e47b0	b.ge	0xe47cc
00000000000e47b4	ldr	d1, [x8, x23, lsl #3]
00000000000e47b8	add	x23, x23, #0x1
00000000000e47bc	fcmp	d1, d0
00000000000e47c0	b.gt	0xe47a8
00000000000e47c4	sub	w20, w23, #0x1
00000000000e47c8	b	0xe47cc
00000000000e47cc	add	w20, w20, #0x1
00000000000e47d0	sub	w10, w9, #0x1
00000000000e47d4	cmp	w20, w10
00000000000e47d8	b.lt	0xe461c
00000000000e47dc	mov	w19, #0x1
00000000000e47e0	ldr	x1, [sp, #0x20]
00000000000e47e4	add	x0, sp, #0x18
00000000000e47e8	bl	__ZNSt3__16__treeINS_12__value_typeIdiEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000e47ec	mov	x0, x19
00000000000e47f0	ldp	x29, x30, [sp, #0xd0]
00000000000e47f4	ldp	x20, x19, [sp, #0xc0]
00000000000e47f8	ldp	x22, x21, [sp, #0xb0]
00000000000e47fc	ldp	x24, x23, [sp, #0xa0]
00000000000e4800	ldp	x26, x25, [sp, #0x90]
00000000000e4804	ldp	x28, x27, [sp, #0x80]
00000000000e4808	ldp	d9, d8, [sp, #0x70]
00000000000e480c	ldp	d11, d10, [sp, #0x60]
00000000000e4810	add	sp, sp, #0xe0
00000000000e4814	ret
00000000000e4818	ldr	x0, [sp, #0x10]
00000000000e481c	bl	__ZNKSt3__16vectorI12SpectrumPeakNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
00000000000e4820	brk	#0x1
00000000000e4824	b	0xe482c
00000000000e4828	b	0xe482c
00000000000e482c	mov	x19, x0
00000000000e4830	ldr	x1, [sp, #0x20]
00000000000e4834	add	x0, sp, #0x18
00000000000e4838	bl	__ZNSt3__16__treeINS_12__value_typeIdiEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000e483c	mov	x0, x19
00000000000e4840	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Spectrum::operator=(Spectrum const&)`

- **符号原名**：`__ZN8SpectrumaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000000e4308	stp	x22, x21, [sp, #-0x30]!
00000000000e430c	stp	x20, x19, [sp, #0x10]
00000000000e4310	stp	x29, x30, [sp, #0x20]
00000000000e4314	add	x29, sp, #0x20
00000000000e4318	mov	x19, x0
00000000000e431c	cmp	x0, x1
00000000000e4320	b.eq	0xe439c
00000000000e4324	mov	x20, x1
00000000000e4328	ldrsw	x8, [x1, #0x8]
00000000000e432c	str	w8, [x19, #0x8]
00000000000e4330	ldr	q0, [x1, #0x10]
00000000000e4334	str	q0, [x19, #0x10]
00000000000e4338	ldr	d0, [x1, #0x58]
00000000000e433c	str	d0, [x19, #0x58]
00000000000e4340	lsl	x21, x8, #3
00000000000e4344	cmp	w8, #0x0
00000000000e4348	csinv	x0, x21, xzr, ge
00000000000e434c	bl	0x5759b0 ; symbol stub for: __Znam
00000000000e4350	mov	x22, x0
00000000000e4354	ldr	x0, [x19, #0x20]
00000000000e4358	cbz	x0, 0xe4368
00000000000e435c	bl	0x575998 ; symbol stub for: __ZdaPv
00000000000e4360	ldrsw	x8, [x19, #0x8]
00000000000e4364	lsl	x21, x8, #3
00000000000e4368	str	x22, [x19, #0x20]
00000000000e436c	ldr	x1, [x20, #0x20]
00000000000e4370	mov	x0, x22
00000000000e4374	mov	x2, x21
00000000000e4378	bl	0x575e90 ; symbol stub for: _memcpy
00000000000e437c	add	x0, x19, #0x60
00000000000e4380	ldp	x1, x2, [x20, #0x60]
00000000000e4384	sub	x8, x2, x1
00000000000e4388	asr	x8, x8, #3
00000000000e438c	mov	x9, #-0x5555555555555556
00000000000e4390	movk	x9, #0xaaab
00000000000e4394	mul	x3, x8, x9
00000000000e4398	bl	__ZNSt3__16vectorI12SpectrumPeakNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000000e439c	mov	x0, x19
00000000000e43a0	ldp	x29, x30, [sp, #0x20]
00000000000e43a4	ldp	x20, x19, [sp, #0x10]
00000000000e43a8	ldp	x22, x21, [sp], #0x30
00000000000e43ac	ret
```

### `Spectrum::Spectrum(Spectrum const&)`

- **符号原名**：`__ZN8SpectrumC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000000e5b1c	sub	sp, sp, #0x30
00000000000e5b20	stp	x20, x19, [sp, #0x10]
00000000000e5b24	stp	x29, x30, [sp, #0x20]
00000000000e5b28	add	x29, sp, #0x20
00000000000e5b2c	mov	x19, x0
00000000000e5b30	adrp	x8, 1437 ; 0x682000
00000000000e5b34	add	x8, x8, #0x7e8
00000000000e5b38	str	x8, [x0]
00000000000e5b3c	str	wzr, [x0, #0x8]
00000000000e5b40	movi.2d	v0, #0000000000000000
00000000000e5b44	stp	q0, q0, [x0, #0x10]
00000000000e5b48	stp	q0, q0, [x0, #0x30]
00000000000e5b4c	stp	q0, q0, [x0, #0x50]
00000000000e5b50	str	xzr, [x0, #0x70]
00000000000e5b54	bl	__ZN8SpectrumaSERKS_
00000000000e5b58	mov	x0, x19
00000000000e5b5c	ldp	x29, x30, [sp, #0x20]
00000000000e5b60	ldp	x20, x19, [sp, #0x10]
00000000000e5b64	add	sp, sp, #0x30
00000000000e5b68	ret
00000000000e5b6c	mov	x20, x0
00000000000e5b70	add	x8, x19, #0x60
00000000000e5b74	str	x8, [sp, #0x8]
00000000000e5b78	add	x0, sp, #0x8
00000000000e5b7c	bl	__ZNSt3__16vectorI12SpectrumPeakNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000e5b80	ldrsb	w8, [x19, #0x57]
00000000000e5b84	tbz	w8, #0x1f, 0xe5b90
00000000000e5b88	ldr	x0, [x19, #0x40]
00000000000e5b8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e5b90	ldrsb	w8, [x19, #0x3f]
00000000000e5b94	tbz	w8, #0x1f, 0xe5ba0
00000000000e5b98	ldr	x0, [x19, #0x28]
00000000000e5b9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e5ba0	mov	x0, x20
00000000000e5ba4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Spectrum::~Spectrum()`

- **符号原名**：`__ZN8SpectrumD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000000e43b0	sub	sp, sp, #0x30
00000000000e43b4	stp	x20, x19, [sp, #0x10]
00000000000e43b8	stp	x29, x30, [sp, #0x20]
00000000000e43bc	add	x29, sp, #0x20
00000000000e43c0	mov	x19, x0
00000000000e43c4	adrp	x8, 1438 ; 0x682000
00000000000e43c8	add	x8, x8, #0x7e8
00000000000e43cc	str	x8, [x0]
00000000000e43d0	ldr	x0, [x0, #0x20]
00000000000e43d4	cbz	x0, 0xe43dc
00000000000e43d8	bl	0x575998 ; symbol stub for: __ZdaPv
00000000000e43dc	add	x8, x19, #0x60
00000000000e43e0	str	x8, [sp, #0x8]
00000000000e43e4	add	x0, sp, #0x8
00000000000e43e8	bl	__ZNSt3__16vectorI12SpectrumPeakNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000e43ec	ldrsb	w8, [x19, #0x57]
00000000000e43f0	tbz	w8, #0x1f, 0xe43fc
00000000000e43f4	ldr	x0, [x19, #0x40]
00000000000e43f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e43fc	ldrsb	w8, [x19, #0x3f]
00000000000e4400	tbz	w8, #0x1f, 0xe440c
00000000000e4404	ldr	x0, [x19, #0x28]
00000000000e4408	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e440c	mov	x0, x19
00000000000e4410	ldp	x29, x30, [sp, #0x20]
00000000000e4414	ldp	x20, x19, [sp, #0x10]
00000000000e4418	add	sp, sp, #0x30
00000000000e441c	ret
```

### `Spectrum::Regularize()`

- **符号原名**：`__ZN8Spectrum10RegularizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000000e4428	ldr	d0, [x0, #0x10]
00000000000e442c	fcmp	d0, #0.0
00000000000e4430	b.ge	0xe448c
00000000000e4434	ldr	w8, [x0, #0x8]
00000000000e4438	cbz	w8, 0xe448c
00000000000e443c	cmp	w8, #0x2
00000000000e4440	b.lt	0xe4474
00000000000e4444	lsr	x9, x8, #1
00000000000e4448	ldr	x10, [x0, #0x20]
00000000000e444c	sub	w11, w8, #0x1
00000000000e4450	mov	x12, x10
00000000000e4454	ldr	d0, [x12]
00000000000e4458	ldr	d1, [x10, w11, sxtw #3]
00000000000e445c	str	d1, [x12], #0x8
00000000000e4460	str	d0, [x10, w11, sxtw #3]
00000000000e4464	sub	w11, w11, #0x1
00000000000e4468	subs	x9, x9, #0x1
00000000000e446c	b.ne	0xe4454
00000000000e4470	ldr	d0, [x0, #0x10]
00000000000e4474	sub	w8, w8, #0x1
00000000000e4478	scvtf	d1, w8
00000000000e447c	ldr	d2, [x0, #0x18]
00000000000e4480	fmadd	d1, d0, d1, d2
00000000000e4484	fneg	d0, d0
00000000000e4488	stp	d0, d1, [x0, #0x10]
00000000000e448c	ret
```

### `Spectrum::GetXAxisLabel() const`

- **符号原名**：`__ZNK8Spectrum13GetXAxisLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000e4848	add	x8, x0, #0x28
00000000000e484c	ldrsb	w9, [x0, #0x3f]
00000000000e4850	tbnz	w9, #0x1f, 0xe4868
00000000000e4854	adrp	x10, 1331 ; 0x617000
00000000000e4858	add	x10, x10, #0x357 ; literal pool for: "Unknown"
00000000000e485c	cmp	w9, #0x0
00000000000e4860	csel	x0, x10, x8, eq
00000000000e4864	ret
00000000000e4868	ldr	x9, [x0, #0x30]
00000000000e486c	cbz	x9, 0xe4878
00000000000e4870	ldr	x0, [x8]
00000000000e4874	ret
00000000000e4878	adrp	x0, 1331 ; 0x617000
00000000000e487c	add	x0, x0, #0x357 ; literal pool for: "Unknown"
00000000000e4880	ret
```

### `Spectrum::GetYAxisLabel() const`

- **符号原名**：`__ZNK8Spectrum13GetYAxisLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000e4884	add	x8, x0, #0x40
00000000000e4888	ldrsb	w9, [x0, #0x57]
00000000000e488c	tbnz	w9, #0x1f, 0xe48a4
00000000000e4890	adrp	x10, 1331 ; 0x617000
00000000000e4894	add	x10, x10, #0x357 ; literal pool for: "Unknown"
00000000000e4898	cmp	w9, #0x0
00000000000e489c	csel	x0, x10, x8, eq
00000000000e48a0	ret
00000000000e48a4	ldr	x9, [x0, #0x48]
00000000000e48a8	cbz	x9, 0xe48b4
00000000000e48ac	ldr	x0, [x8]
00000000000e48b0	ret
00000000000e48b4	adrp	x0, 1331 ; 0x617000
00000000000e48b8	add	x0, x0, #0x357 ; literal pool for: "Unknown"
00000000000e48bc	ret
```

### `Spectrum::HasNonDefaultXAxisLabel() const`

- **符号原名**：`__ZNK8Spectrum23HasNonDefaultXAxisLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000e590c	ldrsb	w8, [x0, #0x3f]
00000000000e5910	tbnz	w8, #0x1f, 0xe591c
00000000000e5914	and	x8, x8, #0xff
00000000000e5918	b	0xe5920
00000000000e591c	ldr	x8, [x0, #0x30]
00000000000e5920	cmp	x8, #0x0
00000000000e5924	cset	w0, ne
00000000000e5928	ret
```

### `Spectrum::HasNonDefaultYAxisLabel() const`

- **符号原名**：`__ZNK8Spectrum23HasNonDefaultYAxisLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000e592c	ldrsb	w8, [x0, #0x57]
00000000000e5930	tbnz	w8, #0x1f, 0xe593c
00000000000e5934	and	x8, x8, #0xff
00000000000e5938	b	0xe5940
00000000000e593c	ldr	x8, [x0, #0x48]
00000000000e5940	cmp	x8, #0x0
00000000000e5944	cset	w0, ne
00000000000e5948	ret
```

### `Spectrum::SetData(int, double*)`

- **符号原名**：`__ZN8Spectrum7SetDataEiPd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000e4490	str	x2, [x0, #0x20]
00000000000e4494	str	w1, [x0, #0x8]
00000000000e4498	ldr	x8, [x0]
00000000000e449c	ldr	x1, [x8, #0x20]
00000000000e44a0	br	x1
```


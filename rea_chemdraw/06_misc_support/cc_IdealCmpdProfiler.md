# 类反汇编规范：`cc_IdealCmpdProfiler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cc_IdealCmpdProfiler::Reset()` | 13 | Medium |
| `cc_IdealCmpdProfiler::cc_kIdealCmpdProfilerICPProp(bool)` | 61 | Complex |
| `cc_IdealCmpdProfiler::cc_kIdealCmpdProfilerICPSpace(bool)` | 61 | Complex |
| `cc_IdealCmpdProfiler::AddProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, float)` | 222 | Complex |
| `cc_IdealCmpdProfiler::cc_aIdealCmpdProfilerICPProp(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cc_ICPProp*)` | 61 | Complex |
| `cc_IdealCmpdProfiler::AddProfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 143 | Complex |
| `cc_IdealCmpdProfiler::SetCurrentProfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 39 | Complex |
| `cc_IdealCmpdProfiler::ComputeDistance(std::__1::vector<double, std::__1::allocator<double>> const&, std::__1::vector<double, std::__1::allocator<double>> const&)` | 38 | Complex |
| `cc_IdealCmpdProfiler::ComputeDistance(unsigned int, double*, double*)` | 38 | Complex |
| `cc_IdealCmpdProfiler::ComputeDistance(std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&, std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&)` | 38 | Complex |
| `cc_IdealCmpdProfiler::ComputeDistance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<double, std::__1::allocator<double>> const&, std::__1::vector<double, std::__1::allocator<double>> const&)` | 30 | Medium |
| `cc_IdealCmpdProfiler::ComputeDistance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, double*, double*)` | 32 | Medium |
| `cc_IdealCmpdProfiler::ComputeDistance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&, std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&)` | 30 | Medium |
| `cc_IdealCmpdProfiler::ComputeProfileCost(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double)` | 28 | Medium |
| `cc_IdealCmpdProfiler::ComputeProfileCosts(std::__1::vector<double, std::__1::allocator<double>>&, std::__1::vector<double, std::__1::allocator<double>>&)` | 78 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cc_IdealCmpdProfiler::AddProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, float)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler11AddPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI9ccPoint2DNS4_ISA_EEEERS6_f`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：222 行

```asm
00000000003a3608	sub	sp, sp, #0xd0
00000000003a360c	stp	d11, d10, [sp, #0x50]
00000000003a3610	stp	d9, d8, [sp, #0x60]
00000000003a3614	stp	x28, x27, [sp, #0x70]
00000000003a3618	stp	x26, x25, [sp, #0x80]
00000000003a361c	stp	x24, x23, [sp, #0x90]
00000000003a3620	stp	x22, x21, [sp, #0xa0]
00000000003a3624	stp	x20, x19, [sp, #0xb0]
00000000003a3628	stp	x29, x30, [sp, #0xc0]
00000000003a362c	add	x29, sp, #0xc0
00000000003a3630	fmov	s8, s0
00000000003a3634	mov	x21, x3
00000000003a3638	mov	x22, x2
00000000003a363c	mov	x19, x1
00000000003a3640	mov	x20, x0
00000000003a3644	stp	xzr, xzr, [sp, #0x38]
00000000003a3648	str	xzr, [sp, #0x48]
00000000003a364c	add	x0, x0, #0x10
00000000003a3650	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10cc_ICPPropEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000003a3654	add	x8, x20, #0x18
00000000003a3658	cmp	x8, x0
00000000003a365c	b.eq	0x3a369c
00000000003a3660	adrp	x0, 1412 ; 0x927000
00000000003a3664	add	x0, x0, #0xd51 ; literal pool for: "ERROR AddProperty: There is already a property named "
00000000003a3668	add	x8, sp, #0x20
00000000003a366c	mov	x1, x19
00000000003a3670	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000003a3674	ldrsb	w8, [x21, #0x17]
00000000003a3678	tbz	w8, #0x1f, 0x3a3684
00000000003a367c	ldr	x0, [x21]
00000000003a3680	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3684	mov	w19, #0x0
00000000003a3688	ldr	q0, [sp, #0x20]
00000000003a368c	str	q0, [x21]
00000000003a3690	ldr	x8, [sp, #0x30]
00000000003a3694	str	x8, [x21, #0x10]
00000000003a3698	b	0x3a37fc
00000000003a369c	ldp	x9, x8, [x22]
00000000003a36a0	sub	x9, x8, x9
00000000003a36a4	lsr	x8, x9, #4
00000000003a36a8	cmp	w8, #0x1
00000000003a36ac	b.lt	0x3a37dc
00000000003a36b0	stp	x9, x8, [sp, #0x8]
00000000003a36b4	mov	x26, #0x0
00000000003a36b8	mov	w27, #0x0
00000000003a36bc	mov	w28, #0x0
00000000003a36c0	str	xzr, [sp, #0x40]
00000000003a36c4	add	x8, sp, #0x38
00000000003a36c8	add	x8, x8, #0x10
00000000003a36cc	str	x8, [sp, #0x18]
00000000003a36d0	ubfx	x23, x9, #4, #32
00000000003a36d4	fmov	d9, #1.00000000
00000000003a36d8	ldr	x8, [x22]
00000000003a36dc	add	x25, x8, x26, lsl #4
00000000003a36e0	cbz	x26, 0x3a36fc
00000000003a36e4	ldr	d0, [x25]
00000000003a36e8	fcmp	d0, d10
00000000003a36ec	cinc	w8, w28, gt
00000000003a36f0	fcmp	d0, d10
00000000003a36f4	csel	w28, w8, w28, pl
00000000003a36f8	cinc	w27, w27, mi
00000000003a36fc	ldr	d0, [x25, #0x8]
00000000003a3700	fcmp	d0, #0.0
00000000003a3704	fccmp	d0, d9, #0x0, pl
00000000003a3708	b.gt	0x3a37e8
00000000003a370c	ldr	d10, [x25]
00000000003a3710	ldp	x8, x9, [sp, #0x40]
00000000003a3714	cmp	x8, x9
00000000003a3718	b.eq	0x3a3728
00000000003a371c	str	x25, [x8], #0x8
00000000003a3720	str	x8, [sp, #0x40]
00000000003a3724	b	0x3a37b4
00000000003a3728	ldr	x9, [sp, #0x38]
00000000003a372c	sub	x8, x8, x9
00000000003a3730	asr	x24, x8, #3
00000000003a3734	add	x9, x24, #0x1
00000000003a3738	lsr	x10, x9, #61
00000000003a373c	cbnz	x10, 0x3a393c
00000000003a3740	asr	x10, x8, #2
00000000003a3744	cmp	x10, x9
00000000003a3748	csel	x9, x10, x9, hi
00000000003a374c	mov	x10, #0x7ffffffffffffff8
00000000003a3750	cmp	x8, x10
00000000003a3754	mov	x8, #0x1fffffffffffffff
00000000003a3758	csel	x1, x9, x8, lo
00000000003a375c	cbz	x1, 0x3a376c
00000000003a3760	ldr	x0, [sp, #0x18]
00000000003a3764	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9ccPoint2DEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003a3768	b	0x3a3770
00000000003a376c	mov	x0, #0x0
00000000003a3770	add	x9, x0, x24, lsl #3
00000000003a3774	mov	x10, x9
00000000003a3778	str	x25, [x10], #0x8
00000000003a377c	ldp	x11, x8, [sp, #0x38]
00000000003a3780	cmp	x8, x11
00000000003a3784	b.eq	0x3a379c
00000000003a3788	ldr	x12, [x8, #-0x8]!
00000000003a378c	str	x12, [x9, #-0x8]!
00000000003a3790	cmp	x8, x11
00000000003a3794	b.ne	0x3a3788
00000000003a3798	ldr	x8, [sp, #0x38]
00000000003a379c	add	x11, x0, x1, lsl #3
00000000003a37a0	stp	x9, x10, [sp, #0x38]
00000000003a37a4	str	x11, [sp, #0x48]
00000000003a37a8	cbz	x8, 0x3a37b4
00000000003a37ac	mov	x0, x8
00000000003a37b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a37b4	add	x26, x26, #0x1
00000000003a37b8	cmp	x26, x23
00000000003a37bc	b.ne	0x3a36d8
00000000003a37c0	cmp	w28, #0x1
00000000003a37c4	b.lt	0x3a3838
00000000003a37c8	cmp	w27, #0x0
00000000003a37cc	b.le	0x3a3838
00000000003a37d0	adrp	x1, 1412 ; 0x927000
00000000003a37d4	add	x1, x1, #0xeb3 ; literal pool for: "ERROR validateProp: X values must be monotonically increasing or decreasing"
00000000003a37d8	b	0x3a37f0
00000000003a37dc	adrp	x1, 1412 ; 0x927000
00000000003a37e0	add	x1, x1, #0xe45 ; literal pool for: "ERROR validateProp: At least one 2D point must be passed"
00000000003a37e4	b	0x3a37f0
00000000003a37e8	adrp	x1, 1412 ; 0x927000
00000000003a37ec	add	x1, x1, #0xe7e ; literal pool for: "ERROR validateProp: Y values must be between 0 and 1"
00000000003a37f0	mov	x0, x21
00000000003a37f4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003a37f8	mov	w19, #0x0
00000000003a37fc	ldr	x0, [sp, #0x38]
00000000003a3800	cbz	x0, 0x3a380c
00000000003a3804	str	x0, [sp, #0x40]
00000000003a3808	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a380c	mov	x0, x19
00000000003a3810	ldp	x29, x30, [sp, #0xc0]
00000000003a3814	ldp	x20, x19, [sp, #0xb0]
00000000003a3818	ldp	x22, x21, [sp, #0xa0]
00000000003a381c	ldp	x24, x23, [sp, #0x90]
00000000003a3820	ldp	x26, x25, [sp, #0x80]
00000000003a3824	ldp	x28, x27, [sp, #0x70]
00000000003a3828	ldp	d9, d8, [sp, #0x60]
00000000003a382c	ldp	d11, d10, [sp, #0x50]
00000000003a3830	add	sp, sp, #0xd0
00000000003a3834	ret
00000000003a3838	cmp	w27, #0x1
00000000003a383c	b.lt	0x3a3884
00000000003a3840	ldr	x8, [sp, #0x10]
00000000003a3844	cmp	w8, #0x2
00000000003a3848	b.lt	0x3a3884
00000000003a384c	mov	x8, #0x0
00000000003a3850	ldr	x9, [sp, #0x8]
00000000003a3854	sbfx	x9, x9, #4, #32
00000000003a3858	sub	x9, x9, #0x1
00000000003a385c	ldr	x10, [sp, #0x38]
00000000003a3860	ldr	x11, [x10, x8, lsl #3]
00000000003a3864	ldr	x12, [x10, x9, lsl #3]
00000000003a3868	str	x12, [x10, x8, lsl #3]
00000000003a386c	ldr	x10, [sp, #0x38]
00000000003a3870	str	x11, [x10, x9, lsl #3]
00000000003a3874	add	x8, x8, #0x1
00000000003a3878	sub	x9, x9, #0x1
00000000003a387c	cmp	x8, x9
00000000003a3880	b.lt	0x3a385c
00000000003a3884	mov	w0, #0x18
00000000003a3888	bl	0x889298 ; symbol stub for: __Znwm
00000000003a388c	mov	x21, x0
00000000003a3890	adrp	x8, 1572 ; 0x9c7000
00000000003a3894	add	x8, x8, #0x9e8
00000000003a3898	add	x8, x8, #0x10
00000000003a389c	str	x8, [x0]
00000000003a38a0	mov	w8, #0x3f800000
00000000003a38a4	str	w8, [x0, #0x8]
00000000003a38a8	mov	w0, #0x28
00000000003a38ac	bl	0x889298 ; symbol stub for: __Znwm
00000000003a38b0	mov	x22, x0
00000000003a38b4	str	xzr, [x0, #0x20]
00000000003a38b8	movi.2d	v0, #0000000000000000
00000000003a38bc	stp	q0, q0, [x0]
00000000003a38c0	str	x0, [x21, #0x10]
00000000003a38c4	str	s8, [x21, #0x8]
00000000003a38c8	ldp	x9, x8, [sp, #0x38]
00000000003a38cc	sub	x24, x8, x9
00000000003a38d0	sbfx	x1, x24, #3, #32
00000000003a38d4	bl	__ZN11fgen_TArrayIP9ccPoint2DE8__createEm
00000000003a38d8	lsr	x8, x24, #3
00000000003a38dc	cmp	w8, #0x1
00000000003a38e0	b.lt	0x3a3924
00000000003a38e4	mov	x23, #0x0
00000000003a38e8	ubfx	x24, x24, #3, #32
00000000003a38ec	mov	w0, #0x10
00000000003a38f0	bl	0x889298 ; symbol stub for: __Znwm
00000000003a38f4	ldr	x8, [sp, #0x38]
00000000003a38f8	ldr	x8, [x8, x23, lsl #3]
00000000003a38fc	ldr	q0, [x8]
00000000003a3900	str	q0, [x0]
00000000003a3904	str	x0, [sp, #0x20]
00000000003a3908	add	x2, sp, #0x20
00000000003a390c	mov	x0, x22
00000000003a3910	mov	x1, x23
00000000003a3914	bl	__ZN11fgen_TArrayIP9ccPoint2DE10dynamic_aiEmRKS1_
00000000003a3918	add	x23, x23, #0x1
00000000003a391c	cmp	x24, x23
00000000003a3920	b.ne	0x3a38ec
00000000003a3924	mov	x0, x20
00000000003a3928	mov	x1, x19
00000000003a392c	mov	x2, x21
00000000003a3930	bl	__ZN20cc_IdealCmpdProfiler28cc_aIdealCmpdProfilerICPPropERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP10cc_ICPProp
00000000003a3934	mov	w19, #0x1
00000000003a3938	b	0x3a37fc
00000000003a393c	add	x0, sp, #0x38
00000000003a3940	bl	__ZNKSt3__16vectorIP9ccPoint2DNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003a3944	brk	#0x1
00000000003a3948	mov	x19, x0
00000000003a394c	mov	x0, x21
00000000003a3950	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3954	b	0x3a3968
00000000003a3958	b	0x3a3964
00000000003a395c	b	0x3a3964
00000000003a3960	b	0x3a3964
00000000003a3964	mov	x19, x0
00000000003a3968	ldr	x0, [sp, #0x38]
00000000003a396c	cbz	x0, 0x3a3978
00000000003a3970	str	x0, [sp, #0x40]
00000000003a3974	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3978	mov	x0, x19
00000000003a397c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_IdealCmpdProfiler::AddProfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler10AddProfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorIS6_NS4_IS6_EEEERS6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
00000000003a3a74	sub	sp, sp, #0x90
00000000003a3a78	stp	x28, x27, [sp, #0x30]
00000000003a3a7c	stp	x26, x25, [sp, #0x40]
00000000003a3a80	stp	x24, x23, [sp, #0x50]
00000000003a3a84	stp	x22, x21, [sp, #0x60]
00000000003a3a88	stp	x20, x19, [sp, #0x70]
00000000003a3a8c	stp	x29, x30, [sp, #0x80]
00000000003a3a90	add	x29, sp, #0x80
00000000003a3a94	ldp	x9, x8, [x2]
00000000003a3a98	sub	x8, x8, x9
00000000003a3a9c	asr	x8, x8, #3
00000000003a3aa0	mov	x9, #-0x5555555555555556
00000000003a3aa4	movk	x9, #0xaaab
00000000003a3aa8	mul	x27, x8, x9
00000000003a3aac	cbz	w27, 0x3a3b70
00000000003a3ab0	mov	x22, x2
00000000003a3ab4	mov	x21, x1
00000000003a3ab8	mov	x23, x0
00000000003a3abc	str	x3, [sp, #0x8]
00000000003a3ac0	mov	w0, #0x10
00000000003a3ac4	bl	0x889298 ; symbol stub for: __Znwm
00000000003a3ac8	mov	x20, x0
00000000003a3acc	adrp	x8, 1572 ; 0x9c7000
00000000003a3ad0	add	x8, x8, #0xa18
00000000003a3ad4	add	x8, x8, #0x10
00000000003a3ad8	str	x8, [x0]
00000000003a3adc	mov	w0, #0x28
00000000003a3ae0	bl	0x889298 ; symbol stub for: __Znwm
00000000003a3ae4	mov	x24, x0
00000000003a3ae8	str	xzr, [x0, #0x20]
00000000003a3aec	movi.2d	v0, #0000000000000000
00000000003a3af0	stp	q0, q0, [x0]
00000000003a3af4	str	x0, [x20, #0x8]
00000000003a3af8	cmp	w27, #0x1
00000000003a3afc	b.lt	0x3a3b50
00000000003a3b00	mov	x25, #0x0
00000000003a3b04	add	x26, x23, #0x10
00000000003a3b08	add	x28, x23, #0x18
00000000003a3b0c	and	x27, x27, #0xffffffff
00000000003a3b10	mov	w19, #0x18
00000000003a3b14	ldr	x8, [x22]
00000000003a3b18	madd	x1, x25, x19, x8
00000000003a3b1c	mov	x0, x26
00000000003a3b20	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10cc_ICPPropEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000003a3b24	cmp	x28, x0
00000000003a3b28	b.eq	0x3a3b84
00000000003a3b2c	ldr	x8, [x0, #0x38]
00000000003a3b30	str	x8, [sp, #0x10]
00000000003a3b34	add	x2, sp, #0x10
00000000003a3b38	mov	x0, x24
00000000003a3b3c	mov	x1, x25
00000000003a3b40	bl	__ZN11fgen_TArrayIP10cc_ICPPropE10dynamic_aiEmRKS1_
00000000003a3b44	add	x25, x25, #0x1
00000000003a3b48	cmp	x25, x27
00000000003a3b4c	b.ne	0x3a3b14
00000000003a3b50	add	x22, x23, #0x28
00000000003a3b54	ldrsb	w8, [x21, #0x17]
00000000003a3b58	tbnz	w8, #0x1f, 0x3a3bd8
00000000003a3b5c	ldr	q0, [x21]
00000000003a3b60	str	q0, [sp, #0x10]
00000000003a3b64	ldr	x8, [x21, #0x10]
00000000003a3b68	str	x8, [sp, #0x20]
00000000003a3b6c	b	0x3a3be4
00000000003a3b70	adrp	x1, 1412 ; 0x927000
00000000003a3b74	add	x1, x1, #0xd87 ; literal pool for: "ERROR AddProfile: No property names supplied"
00000000003a3b78	mov	x0, x3
00000000003a3b7c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003a3b80	b	0x3a3c50
00000000003a3b84	and	x8, x25, #0xffffffff
00000000003a3b88	ldr	x9, [x22]
00000000003a3b8c	mov	w10, #0x18
00000000003a3b90	madd	x1, x8, x10, x9
00000000003a3b94	adrp	x0, 1412 ; 0x927000
00000000003a3b98	add	x0, x0, #0xdb4 ; literal pool for: "ERROR AddProfile: Property not yet added "
00000000003a3b9c	add	x8, sp, #0x10
00000000003a3ba0	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000003a3ba4	ldr	x19, [sp, #0x8]
00000000003a3ba8	ldrsb	w8, [x19, #0x17]
00000000003a3bac	tbz	w8, #0x1f, 0x3a3bb8
00000000003a3bb0	ldr	x0, [x19]
00000000003a3bb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3bb8	ldr	q0, [sp, #0x10]
00000000003a3bbc	str	q0, [x19]
00000000003a3bc0	ldr	x8, [sp, #0x20]
00000000003a3bc4	str	x8, [x19, #0x10]
00000000003a3bc8	mov	x0, x20
00000000003a3bcc	bl	__ZN11cc_ICPSpaceD2Ev
00000000003a3bd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3bd4	b	0x3a3c50
00000000003a3bd8	ldp	x1, x2, [x21]
00000000003a3bdc	add	x0, sp, #0x10
00000000003a3be0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003a3be4	ldr	x19, [sp, #0x8]
00000000003a3be8	str	x20, [sp, #0x28]
00000000003a3bec	add	x1, sp, #0x10
00000000003a3bf0	add	x2, sp, #0x10
00000000003a3bf4	mov	x0, x22
00000000003a3bf8	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP11cc_ICPSpaceEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS8_SA_EEEEENSJ_INS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003a3bfc	mov	x22, x1
00000000003a3c00	ldrsb	w8, [sp, #0x27]
00000000003a3c04	tbnz	w8, #0x1f, 0x3a3c58
00000000003a3c08	tbnz	w22, #0x0, 0x3a3c64
00000000003a3c0c	adrp	x0, 1412 ; 0x927000
00000000003a3c10	add	x0, x0, #0xdde ; literal pool for: "ERROR AddProfile: Could not add the new profile "
00000000003a3c14	add	x8, sp, #0x10
00000000003a3c18	mov	x1, x21
00000000003a3c1c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000003a3c20	ldrsb	w8, [x19, #0x17]
00000000003a3c24	tbz	w8, #0x1f, 0x3a3c30
00000000003a3c28	ldr	x0, [x19]
00000000003a3c2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3c30	ldr	q0, [sp, #0x10]
00000000003a3c34	str	q0, [x19]
00000000003a3c38	ldr	x8, [sp, #0x20]
00000000003a3c3c	str	x8, [x19, #0x10]
00000000003a3c40	ldr	x8, [x20]
00000000003a3c44	ldr	x8, [x8, #0x8]
00000000003a3c48	mov	x0, x20
00000000003a3c4c	blr	x8
00000000003a3c50	mov	w0, #0x0
00000000003a3c54	b	0x3a3c68
00000000003a3c58	ldr	x0, [sp, #0x10]
00000000003a3c5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3c60	tbz	w22, #0x0, 0x3a3c0c
00000000003a3c64	mov	w0, #0x1
00000000003a3c68	ldp	x29, x30, [sp, #0x80]
00000000003a3c6c	ldp	x20, x19, [sp, #0x70]
00000000003a3c70	ldp	x22, x21, [sp, #0x60]
00000000003a3c74	ldp	x24, x23, [sp, #0x50]
00000000003a3c78	ldp	x26, x25, [sp, #0x40]
00000000003a3c7c	ldp	x28, x27, [sp, #0x30]
00000000003a3c80	add	sp, sp, #0x90
00000000003a3c84	ret
00000000003a3c88	mov	x19, x0
00000000003a3c8c	ldrsb	w8, [sp, #0x27]
00000000003a3c90	tbz	w8, #0x1f, 0x3a3ca8
00000000003a3c94	ldr	x0, [sp, #0x10]
00000000003a3c98	b	0x3a3ca4
00000000003a3c9c	mov	x19, x0
00000000003a3ca0	mov	x0, x20
00000000003a3ca4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3ca8	mov	x0, x19
00000000003a3cac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_IdealCmpdProfiler::ComputeProfileCosts(std::__1::vector<double, std::__1::allocator<double>>&, std::__1::vector<double, std::__1::allocator<double>>&)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler19ComputeProfileCostsERNSt3__16vectorIdNS0_9allocatorIdEEEES5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000003a43a8	sub	sp, sp, #0x60
00000000003a43ac	stp	x24, x23, [sp, #0x20]
00000000003a43b0	stp	x22, x21, [sp, #0x30]
00000000003a43b4	stp	x20, x19, [sp, #0x40]
00000000003a43b8	stp	x29, x30, [sp, #0x50]
00000000003a43bc	add	x29, sp, #0x50
00000000003a43c0	ldr	x22, [x0, #0x8]
00000000003a43c4	cbz	x22, 0x3a4444
00000000003a43c8	mov	x21, x1
00000000003a43cc	ldp	x9, x8, [x1]
00000000003a43d0	sub	x23, x8, x9
00000000003a43d4	lsr	x8, x23, #3
00000000003a43d8	ldr	x9, [x22, #0x8]
00000000003a43dc	ldr	x9, [x9, #0x20]
00000000003a43e0	cmp	x9, w8, uxtw
00000000003a43e4	b.lt	0x3a4488
00000000003a43e8	mov	x20, x2
00000000003a43ec	ubfx	x19, x23, #3, #32
00000000003a43f0	mov	x0, x2
00000000003a43f4	mov	x1, x19
00000000003a43f8	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
00000000003a43fc	tst	x23, #0x7fffffff8
00000000003a4400	b.eq	0x3a442c
00000000003a4404	ldr	x8, [x22, #0x8]
00000000003a4408	ldr	x22, [x8]
00000000003a440c	ldr	x21, [x21]
00000000003a4410	ldr	x20, [x20]
00000000003a4414	ldr	x0, [x22], #0x8
00000000003a4418	ldr	d0, [x21], #0x8
00000000003a441c	bl	__ZN10cc_ICPProp18ComputeProfileCostEd
00000000003a4420	str	d0, [x20], #0x8
00000000003a4424	subs	x19, x19, #0x1
00000000003a4428	b.ne	0x3a4414
00000000003a442c	ldp	x29, x30, [sp, #0x50]
00000000003a4430	ldp	x20, x19, [sp, #0x40]
00000000003a4434	ldp	x22, x21, [sp, #0x30]
00000000003a4438	ldp	x24, x23, [sp, #0x20]
00000000003a443c	add	sp, sp, #0x60
00000000003a4440	ret
00000000003a4444	adrp	x1, 1411 ; 0x927000
00000000003a4448	add	x1, x1, #0xd34 ; literal pool for: "Single position not occupied"
00000000003a444c	add	x0, sp, #0x8
00000000003a4450	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a4454	mov	w0, #0x18
00000000003a4458	bl	0x889298 ; symbol stub for: __Znwm
00000000003a445c	mov	x19, x0
00000000003a4460	add	x1, sp, #0x8
00000000003a4464	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a4468	mov	w0, #0x8
00000000003a446c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a4470	str	x19, [x0]
00000000003a4474	adrp	x1, 1571 ; 0x9c7000
00000000003a4478	add	x1, x1, #0x980
00000000003a447c	mov	x2, #0x0
00000000003a4480	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a4484	brk	#0x1
00000000003a4488	mov	w0, #0x8
00000000003a448c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a4490	adrp	x8, 1536 ; 0x9a4000
00000000003a4494	ldr	x8, [x8, #0xa60] ; literal pool symbol address: __ZTVSt9exception
00000000003a4498	add	x8, x8, #0x10
00000000003a449c	str	x8, [x0]
00000000003a44a0	adrp	x1, 1536 ; 0x9a4000
00000000003a44a4	ldr	x1, [x1, #0x9e8] ; literal pool symbol address: __ZTISt9exception
00000000003a44a8	adrp	x2, 1536 ; 0x9a4000
00000000003a44ac	ldr	x2, [x2, #0x898] ; literal pool symbol address: __ZNSt9exceptionD1Ev
00000000003a44b0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a44b4	mov	x20, x0
00000000003a44b8	mov	x0, x19
00000000003a44bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a44c0	b	0x3a44c8
00000000003a44c4	mov	x20, x0
00000000003a44c8	ldrsb	w8, [sp, #0x1f]
00000000003a44cc	tbz	w8, #0x1f, 0x3a44d8
00000000003a44d0	ldr	x0, [sp, #0x8]
00000000003a44d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a44d8	mov	x0, x20
00000000003a44dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_IdealCmpdProfiler::cc_kIdealCmpdProfilerICPProp(bool)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler28cc_kIdealCmpdProfilerICPPropEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000003a3420	sub	sp, sp, #0x50
00000000003a3424	stp	x22, x21, [sp, #0x20]
00000000003a3428	stp	x20, x19, [sp, #0x30]
00000000003a342c	stp	x29, x30, [sp, #0x40]
00000000003a3430	add	x29, sp, #0x40
00000000003a3434	mov	x19, x0
00000000003a3438	cbz	w1, 0x3a34cc
00000000003a343c	stp	xzr, xzr, [sp, #0x8]
00000000003a3440	str	xzr, [sp, #0x18]
00000000003a3444	ldr	x21, [x19, #0x10]
00000000003a3448	add	x20, x19, #0x18
00000000003a344c	cmp	x21, x20
00000000003a3450	b.eq	0x3a34bc
00000000003a3454	add	x1, x21, #0x20
00000000003a3458	add	x0, sp, #0x8
00000000003a345c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003a3460	ldr	x0, [x21, #0x38]
00000000003a3464	cbz	x0, 0x3a3474
00000000003a3468	ldr	x8, [x0]
00000000003a346c	ldr	x8, [x8, #0x8]
00000000003a3470	blr	x8
00000000003a3474	ldr	x8, [x21, #0x8]
00000000003a3478	cbz	x8, 0x3a348c
00000000003a347c	mov	x22, x8
00000000003a3480	ldr	x8, [x8]
00000000003a3484	cbnz	x8, 0x3a347c
00000000003a3488	b	0x3a34a0
00000000003a348c	ldr	x22, [x21, #0x10]
00000000003a3490	ldr	x8, [x22]
00000000003a3494	cmp	x8, x21
00000000003a3498	mov	x21, x22
00000000003a349c	b.ne	0x3a348c
00000000003a34a0	cmp	x22, x20
00000000003a34a4	b.eq	0x3a34bc
00000000003a34a8	add	x1, x22, #0x20
00000000003a34ac	add	x0, sp, #0x8
00000000003a34b0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003a34b4	mov	x21, x22
00000000003a34b8	b	0x3a3460
00000000003a34bc	ldrsb	w8, [sp, #0x1f]
00000000003a34c0	tbz	w8, #0x1f, 0x3a34cc
00000000003a34c4	ldr	x0, [sp, #0x8]
00000000003a34c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a34cc	ldr	x1, [x19, #0x18]!
00000000003a34d0	sub	x0, x19, #0x8
00000000003a34d4	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10cc_ICPPropEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000003a34d8	stp	x19, xzr, [x19, #-0x8]
00000000003a34dc	str	xzr, [x19, #0x8]
00000000003a34e0	ldp	x29, x30, [sp, #0x40]
00000000003a34e4	ldp	x20, x19, [sp, #0x30]
00000000003a34e8	ldp	x22, x21, [sp, #0x20]
00000000003a34ec	add	sp, sp, #0x50
00000000003a34f0	ret
00000000003a34f4	b	0x3a34f8
00000000003a34f8	mov	x19, x0
00000000003a34fc	ldrsb	w8, [sp, #0x1f]
00000000003a3500	tbz	w8, #0x1f, 0x3a350c
00000000003a3504	ldr	x0, [sp, #0x8]
00000000003a3508	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a350c	mov	x0, x19
00000000003a3510	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_IdealCmpdProfiler::cc_kIdealCmpdProfilerICPSpace(bool)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler29cc_kIdealCmpdProfilerICPSpaceEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000003a3514	sub	sp, sp, #0x50
00000000003a3518	stp	x22, x21, [sp, #0x20]
00000000003a351c	stp	x20, x19, [sp, #0x30]
00000000003a3520	stp	x29, x30, [sp, #0x40]
00000000003a3524	add	x29, sp, #0x40
00000000003a3528	mov	x19, x0
00000000003a352c	cbz	w1, 0x3a35c0
00000000003a3530	stp	xzr, xzr, [sp, #0x8]
00000000003a3534	str	xzr, [sp, #0x18]
00000000003a3538	ldr	x21, [x19, #0x28]
00000000003a353c	add	x20, x19, #0x30
00000000003a3540	cmp	x21, x20
00000000003a3544	b.eq	0x3a35b0
00000000003a3548	add	x1, x21, #0x20
00000000003a354c	add	x0, sp, #0x8
00000000003a3550	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003a3554	ldr	x0, [x21, #0x38]
00000000003a3558	cbz	x0, 0x3a3568
00000000003a355c	ldr	x8, [x0]
00000000003a3560	ldr	x8, [x8, #0x8]
00000000003a3564	blr	x8
00000000003a3568	ldr	x8, [x21, #0x8]
00000000003a356c	cbz	x8, 0x3a3580
00000000003a3570	mov	x22, x8
00000000003a3574	ldr	x8, [x8]
00000000003a3578	cbnz	x8, 0x3a3570
00000000003a357c	b	0x3a3594
00000000003a3580	ldr	x22, [x21, #0x10]
00000000003a3584	ldr	x8, [x22]
00000000003a3588	cmp	x8, x21
00000000003a358c	mov	x21, x22
00000000003a3590	b.ne	0x3a3580
00000000003a3594	cmp	x22, x20
00000000003a3598	b.eq	0x3a35b0
00000000003a359c	add	x1, x22, #0x20
00000000003a35a0	add	x0, sp, #0x8
00000000003a35a4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003a35a8	mov	x21, x22
00000000003a35ac	b	0x3a3554
00000000003a35b0	ldrsb	w8, [sp, #0x1f]
00000000003a35b4	tbz	w8, #0x1f, 0x3a35c0
00000000003a35b8	ldr	x0, [sp, #0x8]
00000000003a35bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a35c0	ldr	x1, [x19, #0x30]!
00000000003a35c4	sub	x0, x19, #0x8
00000000003a35c8	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP11cc_ICPSpaceEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000003a35cc	stp	x19, xzr, [x19, #-0x8]
00000000003a35d0	str	xzr, [x19, #0x8]
00000000003a35d4	ldp	x29, x30, [sp, #0x40]
00000000003a35d8	ldp	x20, x19, [sp, #0x30]
00000000003a35dc	ldp	x22, x21, [sp, #0x20]
00000000003a35e0	add	sp, sp, #0x50
00000000003a35e4	ret
00000000003a35e8	b	0x3a35ec
00000000003a35ec	mov	x19, x0
00000000003a35f0	ldrsb	w8, [sp, #0x1f]
00000000003a35f4	tbz	w8, #0x1f, 0x3a3600
00000000003a35f8	ldr	x0, [sp, #0x8]
00000000003a35fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3600	mov	x0, x19
00000000003a3604	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_IdealCmpdProfiler::cc_aIdealCmpdProfilerICPProp(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cc_ICPProp*)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler28cc_aIdealCmpdProfilerICPPropERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP10cc_ICPProp`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000003a3980	sub	sp, sp, #0x40
00000000003a3984	stp	x20, x19, [sp, #0x20]
00000000003a3988	stp	x29, x30, [sp, #0x30]
00000000003a398c	add	x29, sp, #0x30
00000000003a3990	mov	x20, x2
00000000003a3994	add	x19, x0, #0x10
00000000003a3998	ldrsb	w8, [x1, #0x17]
00000000003a399c	tbnz	w8, #0x1f, 0x3a39b4
00000000003a39a0	ldr	q0, [x1]
00000000003a39a4	str	q0, [sp]
00000000003a39a8	ldr	x8, [x1, #0x10]
00000000003a39ac	str	x8, [sp, #0x10]
00000000003a39b0	b	0x3a39c4
00000000003a39b4	ldp	x8, x2, [x1]
00000000003a39b8	mov	x0, sp
00000000003a39bc	mov	x1, x8
00000000003a39c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003a39c4	str	x20, [sp, #0x18]
00000000003a39c8	mov	x1, sp
00000000003a39cc	mov	x2, sp
00000000003a39d0	mov	x0, x19
00000000003a39d4	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10cc_ICPPropEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS8_SA_EEEEENSJ_INS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003a39d8	mov	x19, x1
00000000003a39dc	ldrsb	w8, [sp, #0x17]
00000000003a39e0	tbz	w8, #0x1f, 0x3a39ec
00000000003a39e4	ldr	x0, [sp]
00000000003a39e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a39ec	tbz	w19, #0x0, 0x3a3a00
00000000003a39f0	ldp	x29, x30, [sp, #0x30]
00000000003a39f4	ldp	x20, x19, [sp, #0x20]
00000000003a39f8	add	sp, sp, #0x40
00000000003a39fc	ret
00000000003a3a00	adrp	x1, 1412 ; 0x927000
00000000003a3a04	add	x1, x1, #0xeff ; literal pool for: "ERROR: Failed to attach object to the map"
00000000003a3a08	mov	x0, sp
00000000003a3a0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a3a10	mov	w0, #0x18
00000000003a3a14	bl	0x889298 ; symbol stub for: __Znwm
00000000003a3a18	mov	x20, x0
00000000003a3a1c	mov	x1, sp
00000000003a3a20	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a3a24	mov	w0, #0x8
00000000003a3a28	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a3a2c	str	x20, [x0]
00000000003a3a30	adrp	x1, 1572 ; 0x9c7000
00000000003a3a34	add	x1, x1, #0x980
00000000003a3a38	mov	x2, #0x0
00000000003a3a3c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a3a40	brk	#0x1
00000000003a3a44	mov	x19, x0
00000000003a3a48	mov	x0, x20
00000000003a3a4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3a50	b	0x3a3a5c
00000000003a3a54	b	0x3a3a58
00000000003a3a58	mov	x19, x0
00000000003a3a5c	ldrsb	w8, [sp, #0x17]
00000000003a3a60	tbz	w8, #0x1f, 0x3a3a6c
00000000003a3a64	ldr	x0, [sp]
00000000003a3a68	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3a6c	mov	x0, x19
00000000003a3a70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_IdealCmpdProfiler::SetCurrentProfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler17SetCurrentProfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000003a3cb0	sub	sp, sp, #0x60
00000000003a3cb4	stp	x24, x23, [sp, #0x20]
00000000003a3cb8	stp	x22, x21, [sp, #0x30]
00000000003a3cbc	stp	x20, x19, [sp, #0x40]
00000000003a3cc0	stp	x29, x30, [sp, #0x50]
00000000003a3cc4	add	x29, sp, #0x50
00000000003a3cc8	mov	x19, x2
00000000003a3ccc	mov	x21, x1
00000000003a3cd0	mov	x22, x0
00000000003a3cd4	add	x0, x0, #0x28
00000000003a3cd8	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP11cc_ICPSpaceEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000003a3cdc	mov	x20, x0
00000000003a3ce0	add	x23, x22, #0x30
00000000003a3ce4	cmp	x23, x0
00000000003a3ce8	b.eq	0x3a3cf8
00000000003a3cec	ldr	x8, [x20, #0x38]
00000000003a3cf0	str	x8, [x22, #0x8]
00000000003a3cf4	b	0x3a3d2c
00000000003a3cf8	adrp	x0, 1412 ; 0x927000
00000000003a3cfc	add	x0, x0, #0xe0f ; literal pool for: "ERROR AddProfile: Could not find the current profile "
00000000003a3d00	add	x8, sp, #0x8
00000000003a3d04	mov	x1, x21
00000000003a3d08	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000003a3d0c	ldrsb	w8, [x19, #0x17]
00000000003a3d10	tbz	w8, #0x1f, 0x3a3d1c
00000000003a3d14	ldr	x0, [x19]
00000000003a3d18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3d1c	ldur	q0, [sp, #0x8]
00000000003a3d20	str	q0, [x19]
00000000003a3d24	ldr	x8, [sp, #0x18]
00000000003a3d28	str	x8, [x19, #0x10]
00000000003a3d2c	cmp	x23, x20
00000000003a3d30	cset	w0, ne
00000000003a3d34	ldp	x29, x30, [sp, #0x50]
00000000003a3d38	ldp	x20, x19, [sp, #0x40]
00000000003a3d3c	ldp	x22, x21, [sp, #0x30]
00000000003a3d40	ldp	x24, x23, [sp, #0x20]
00000000003a3d44	add	sp, sp, #0x60
00000000003a3d48	ret
```

### `cc_IdealCmpdProfiler::ComputeDistance(std::__1::vector<double, std::__1::allocator<double>> const&, std::__1::vector<double, std::__1::allocator<double>> const&)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler15ComputeDistanceERKNSt3__16vectorIdNS0_9allocatorIdEEEES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000003a3d4c	sub	sp, sp, #0x40
00000000003a3d50	stp	x20, x19, [sp, #0x20]
00000000003a3d54	stp	x29, x30, [sp, #0x30]
00000000003a3d58	add	x29, sp, #0x30
00000000003a3d5c	ldr	x0, [x0, #0x8]
00000000003a3d60	cbz	x0, 0x3a3d74
00000000003a3d64	ldp	x29, x30, [sp, #0x30]
00000000003a3d68	ldp	x20, x19, [sp, #0x20]
00000000003a3d6c	add	sp, sp, #0x40
00000000003a3d70	b	__ZL15computeDistanceP11cc_ICPSpaceRKNSt3__16vectorIdNS1_9allocatorIdEEEES7_
00000000003a3d74	adrp	x1, 1412 ; 0x927000
00000000003a3d78	add	x1, x1, #0xd34 ; literal pool for: "Single position not occupied"
00000000003a3d7c	add	x0, sp, #0x8
00000000003a3d80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a3d84	mov	w0, #0x18
00000000003a3d88	bl	0x889298 ; symbol stub for: __Znwm
00000000003a3d8c	mov	x19, x0
00000000003a3d90	add	x1, sp, #0x8
00000000003a3d94	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a3d98	mov	w0, #0x8
00000000003a3d9c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a3da0	str	x19, [x0]
00000000003a3da4	adrp	x1, 1572 ; 0x9c7000
00000000003a3da8	add	x1, x1, #0x980
00000000003a3dac	mov	x2, #0x0
00000000003a3db0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a3db4	brk	#0x1
00000000003a3db8	mov	x20, x0
00000000003a3dbc	mov	x0, x19
00000000003a3dc0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3dc4	b	0x3a3dcc
00000000003a3dc8	mov	x20, x0
00000000003a3dcc	ldrsb	w8, [sp, #0x1f]
00000000003a3dd0	tbz	w8, #0x1f, 0x3a3ddc
00000000003a3dd4	ldr	x0, [sp, #0x8]
00000000003a3dd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3ddc	mov	x0, x20
00000000003a3de0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_IdealCmpdProfiler::ComputeDistance(unsigned int, double*, double*)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler15ComputeDistanceEjPdS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000003a3ecc	sub	sp, sp, #0x40
00000000003a3ed0	stp	x20, x19, [sp, #0x20]
00000000003a3ed4	stp	x29, x30, [sp, #0x30]
00000000003a3ed8	add	x29, sp, #0x30
00000000003a3edc	ldr	x0, [x0, #0x8]
00000000003a3ee0	cbz	x0, 0x3a3ef4
00000000003a3ee4	ldp	x29, x30, [sp, #0x30]
00000000003a3ee8	ldp	x20, x19, [sp, #0x20]
00000000003a3eec	add	sp, sp, #0x40
00000000003a3ef0	b	__ZL15computeDistanceP11cc_ICPSpacejPdS1_
00000000003a3ef4	adrp	x1, 1412 ; 0x927000
00000000003a3ef8	add	x1, x1, #0xd34 ; literal pool for: "Single position not occupied"
00000000003a3efc	add	x0, sp, #0x8
00000000003a3f00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a3f04	mov	w0, #0x18
00000000003a3f08	bl	0x889298 ; symbol stub for: __Znwm
00000000003a3f0c	mov	x19, x0
00000000003a3f10	add	x1, sp, #0x8
00000000003a3f14	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a3f18	mov	w0, #0x8
00000000003a3f1c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a3f20	str	x19, [x0]
00000000003a3f24	adrp	x1, 1572 ; 0x9c7000
00000000003a3f28	add	x1, x1, #0x980
00000000003a3f2c	mov	x2, #0x0
00000000003a3f30	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a3f34	brk	#0x1
00000000003a3f38	mov	x20, x0
00000000003a3f3c	mov	x0, x19
00000000003a3f40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3f44	b	0x3a3f4c
00000000003a3f48	mov	x20, x0
00000000003a3f4c	ldrsb	w8, [sp, #0x1f]
00000000003a3f50	tbz	w8, #0x1f, 0x3a3f5c
00000000003a3f54	ldr	x0, [sp, #0x8]
00000000003a3f58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a3f5c	mov	x0, x20
00000000003a3f60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_IdealCmpdProfiler::ComputeDistance(std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&, std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler15ComputeDistanceERKNSt3__16vectorIP23cc_IdealCmpdProfPropValNS0_9allocatorIS3_EEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000003a403c	sub	sp, sp, #0x40
00000000003a4040	stp	x20, x19, [sp, #0x20]
00000000003a4044	stp	x29, x30, [sp, #0x30]
00000000003a4048	add	x29, sp, #0x30
00000000003a404c	ldr	x0, [x0, #0x8]
00000000003a4050	cbz	x0, 0x3a4064
00000000003a4054	ldp	x29, x30, [sp, #0x30]
00000000003a4058	ldp	x20, x19, [sp, #0x20]
00000000003a405c	add	sp, sp, #0x40
00000000003a4060	b	__ZL15computeDistanceP11cc_ICPSpaceRKNSt3__16vectorIP23cc_IdealCmpdProfPropValNS1_9allocatorIS4_EEEES9_
00000000003a4064	adrp	x1, 1411 ; 0x927000
00000000003a4068	add	x1, x1, #0xd34 ; literal pool for: "Single position not occupied"
00000000003a406c	add	x0, sp, #0x8
00000000003a4070	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a4074	mov	w0, #0x18
00000000003a4078	bl	0x889298 ; symbol stub for: __Znwm
00000000003a407c	mov	x19, x0
00000000003a4080	add	x1, sp, #0x8
00000000003a4084	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a4088	mov	w0, #0x8
00000000003a408c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a4090	str	x19, [x0]
00000000003a4094	adrp	x1, 1571 ; 0x9c7000
00000000003a4098	add	x1, x1, #0x980
00000000003a409c	mov	x2, #0x0
00000000003a40a0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a40a4	brk	#0x1
00000000003a40a8	mov	x20, x0
00000000003a40ac	mov	x0, x19
00000000003a40b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a40b4	b	0x3a40bc
00000000003a40b8	mov	x20, x0
00000000003a40bc	ldrsb	w8, [sp, #0x1f]
00000000003a40c0	tbz	w8, #0x1f, 0x3a40cc
00000000003a40c4	ldr	x0, [sp, #0x8]
00000000003a40c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a40cc	mov	x0, x20
00000000003a40d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_IdealCmpdProfiler::ComputeDistance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, double*, double*)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler15ComputeDistanceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEjPdS9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000003a4240	stp	x22, x21, [sp, #-0x30]!
00000000003a4244	stp	x20, x19, [sp, #0x10]
00000000003a4248	stp	x29, x30, [sp, #0x20]
00000000003a424c	add	x29, sp, #0x20
00000000003a4250	mov	x19, x4
00000000003a4254	mov	x20, x3
00000000003a4258	mov	x21, x2
00000000003a425c	mov	x22, x0
00000000003a4260	add	x0, x0, #0x28
00000000003a4264	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP11cc_ICPSpaceEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000003a4268	add	x8, x22, #0x30
00000000003a426c	cmp	x8, x0
00000000003a4270	b.eq	0x3a4294
00000000003a4274	ldr	x0, [x0, #0x38]
00000000003a4278	mov	x1, x21
00000000003a427c	mov	x2, x20
00000000003a4280	mov	x3, x19
00000000003a4284	ldp	x29, x30, [sp, #0x20]
00000000003a4288	ldp	x20, x19, [sp, #0x10]
00000000003a428c	ldp	x22, x21, [sp], #0x30
00000000003a4290	b	__ZL15computeDistanceP11cc_ICPSpacejPdS1_
00000000003a4294	mov	w0, #0x8
00000000003a4298	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a429c	adrp	x8, 1536 ; 0x9a4000
00000000003a42a0	ldr	x8, [x8, #0xa60] ; literal pool symbol address: __ZTVSt9exception
00000000003a42a4	add	x8, x8, #0x10
00000000003a42a8	str	x8, [x0]
00000000003a42ac	adrp	x1, 1536 ; 0x9a4000
00000000003a42b0	ldr	x1, [x1, #0x9e8] ; literal pool symbol address: __ZTISt9exception
00000000003a42b4	adrp	x2, 1536 ; 0x9a4000
00000000003a42b8	ldr	x2, [x2, #0x898] ; literal pool symbol address: __ZNSt9exceptionD1Ev
00000000003a42bc	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `cc_IdealCmpdProfiler::ComputeDistance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<double, std::__1::allocator<double>> const&, std::__1::vector<double, std::__1::allocator<double>> const&)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler15ComputeDistanceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorIdNS4_IdEEEESD_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003a41c8	stp	x22, x21, [sp, #-0x30]!
00000000003a41cc	stp	x20, x19, [sp, #0x10]
00000000003a41d0	stp	x29, x30, [sp, #0x20]
00000000003a41d4	add	x29, sp, #0x20
00000000003a41d8	mov	x19, x3
00000000003a41dc	mov	x20, x2
00000000003a41e0	mov	x21, x0
00000000003a41e4	add	x0, x0, #0x28
00000000003a41e8	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP11cc_ICPSpaceEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000003a41ec	add	x8, x21, #0x30
00000000003a41f0	cmp	x8, x0
00000000003a41f4	b.eq	0x3a4214
00000000003a41f8	ldr	x0, [x0, #0x38]
00000000003a41fc	mov	x1, x20
00000000003a4200	mov	x2, x19
00000000003a4204	ldp	x29, x30, [sp, #0x20]
00000000003a4208	ldp	x20, x19, [sp, #0x10]
00000000003a420c	ldp	x22, x21, [sp], #0x30
00000000003a4210	b	__ZL15computeDistanceP11cc_ICPSpaceRKNSt3__16vectorIdNS1_9allocatorIdEEEES7_
00000000003a4214	mov	w0, #0x8
00000000003a4218	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a421c	adrp	x8, 1536 ; 0x9a4000
00000000003a4220	ldr	x8, [x8, #0xa60] ; literal pool symbol address: __ZTVSt9exception
00000000003a4224	add	x8, x8, #0x10
00000000003a4228	str	x8, [x0]
00000000003a422c	adrp	x1, 1536 ; 0x9a4000
00000000003a4230	ldr	x1, [x1, #0x9e8] ; literal pool symbol address: __ZTISt9exception
00000000003a4234	adrp	x2, 1536 ; 0x9a4000
00000000003a4238	ldr	x2, [x2, #0x898] ; literal pool symbol address: __ZNSt9exceptionD1Ev
00000000003a423c	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `cc_IdealCmpdProfiler::ComputeDistance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&, std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler15ComputeDistanceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorIP23cc_IdealCmpdProfPropValNS4_ISB_EEEESF_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003a42c0	stp	x22, x21, [sp, #-0x30]!
00000000003a42c4	stp	x20, x19, [sp, #0x10]
00000000003a42c8	stp	x29, x30, [sp, #0x20]
00000000003a42cc	add	x29, sp, #0x20
00000000003a42d0	mov	x19, x3
00000000003a42d4	mov	x20, x2
00000000003a42d8	mov	x21, x0
00000000003a42dc	add	x0, x0, #0x28
00000000003a42e0	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP11cc_ICPSpaceEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000003a42e4	add	x8, x21, #0x30
00000000003a42e8	cmp	x8, x0
00000000003a42ec	b.eq	0x3a430c
00000000003a42f0	ldr	x0, [x0, #0x38]
00000000003a42f4	mov	x1, x20
00000000003a42f8	mov	x2, x19
00000000003a42fc	ldp	x29, x30, [sp, #0x20]
00000000003a4300	ldp	x20, x19, [sp, #0x10]
00000000003a4304	ldp	x22, x21, [sp], #0x30
00000000003a4308	b	__ZL15computeDistanceP11cc_ICPSpaceRKNSt3__16vectorIP23cc_IdealCmpdProfPropValNS1_9allocatorIS4_EEEES9_
00000000003a430c	mov	w0, #0x8
00000000003a4310	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a4314	adrp	x8, 1536 ; 0x9a4000
00000000003a4318	ldr	x8, [x8, #0xa60] ; literal pool symbol address: __ZTVSt9exception
00000000003a431c	add	x8, x8, #0x10
00000000003a4320	str	x8, [x0]
00000000003a4324	adrp	x1, 1536 ; 0x9a4000
00000000003a4328	ldr	x1, [x1, #0x9e8] ; literal pool symbol address: __ZTISt9exception
00000000003a432c	adrp	x2, 1536 ; 0x9a4000
00000000003a4330	ldr	x2, [x2, #0x898] ; literal pool symbol address: __ZNSt9exceptionD1Ev
00000000003a4334	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `cc_IdealCmpdProfiler::ComputeProfileCost(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double)`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler18ComputeProfileCostERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003a4338	stp	d9, d8, [sp, #-0x30]!
00000000003a433c	stp	x20, x19, [sp, #0x10]
00000000003a4340	stp	x29, x30, [sp, #0x20]
00000000003a4344	add	x29, sp, #0x20
00000000003a4348	fmov	d8, d0
00000000003a434c	mov	x19, x0
00000000003a4350	add	x0, x0, #0x10
00000000003a4354	bl	__ZNSt3__16__treeINS_12__value_typeIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10cc_ICPPropEENS_19__map_value_compareIS8_SB_NS_4lessIS8_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000003a4358	add	x8, x19, #0x18
00000000003a435c	cmp	x8, x0
00000000003a4360	b.eq	0x3a437c
00000000003a4364	ldr	x0, [x0, #0x38]
00000000003a4368	fmov	d0, d8
00000000003a436c	ldp	x29, x30, [sp, #0x20]
00000000003a4370	ldp	x20, x19, [sp, #0x10]
00000000003a4374	ldp	d9, d8, [sp], #0x30
00000000003a4378	b	__ZN10cc_ICPProp18ComputeProfileCostEd
00000000003a437c	mov	w0, #0x8
00000000003a4380	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a4384	adrp	x8, 1536 ; 0x9a4000
00000000003a4388	ldr	x8, [x8, #0xa60] ; literal pool symbol address: __ZTVSt9exception
00000000003a438c	add	x8, x8, #0x10
00000000003a4390	str	x8, [x0]
00000000003a4394	adrp	x1, 1536 ; 0x9a4000
00000000003a4398	ldr	x1, [x1, #0x9e8] ; literal pool symbol address: __ZTISt9exception
00000000003a439c	adrp	x2, 1536 ; 0x9a4000
00000000003a43a0	ldr	x2, [x2, #0x898] ; literal pool symbol address: __ZNSt9exceptionD1Ev
00000000003a43a4	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `cc_IdealCmpdProfiler::Reset()`

- **符号原名**：`__ZN20cc_IdealCmpdProfiler5ResetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003a33ec	stp	x20, x19, [sp, #-0x20]!
00000000003a33f0	stp	x29, x30, [sp, #0x10]
00000000003a33f4	add	x29, sp, #0x10
00000000003a33f8	mov	x19, x0
00000000003a33fc	mov	w1, #0x1
00000000003a3400	bl	__ZN20cc_IdealCmpdProfiler28cc_kIdealCmpdProfilerICPPropEb
00000000003a3404	mov	x0, x19
00000000003a3408	mov	w1, #0x1
00000000003a340c	bl	__ZN20cc_IdealCmpdProfiler29cc_kIdealCmpdProfilerICPSpaceEb
00000000003a3410	str	xzr, [x19, #0x8]
00000000003a3414	ldp	x29, x30, [sp, #0x10]
00000000003a3418	ldp	x20, x19, [sp], #0x20
00000000003a341c	ret
```


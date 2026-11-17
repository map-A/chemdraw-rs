# 类反汇编规范：`MDLSketchRLogic`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchRLogic::MDLSketchRLogic(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 142 | Complex |
| `MDLSketchRLogic::MDLSketchRLogic(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchRLogic::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 95 | Complex |
| `MDLSketchRLogic::~MDLSketchRLogic()` | 18 | Medium |
| `MDLSketchRLogic::~MDLSketchRLogic()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchRLogic::MDLSketchRLogic(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15MDLSketchRLogicC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
00000000000a3668	sub	sp, sp, #0x1c0
00000000000a366c	stp	x28, x27, [sp, #0x160]
00000000000a3670	stp	x26, x25, [sp, #0x170]
00000000000a3674	stp	x24, x23, [sp, #0x180]
00000000000a3678	stp	x22, x21, [sp, #0x190]
00000000000a367c	stp	x20, x19, [sp, #0x1a0]
00000000000a3680	stp	x29, x30, [sp, #0x1b0]
00000000000a3684	add	x29, sp, #0x1b0
00000000000a3688	mov	x19, x0
00000000000a368c	str	w1, [x0, #0x8]
00000000000a3690	stp	xzr, xzr, [x0, #0x18]
00000000000a3694	str	wzr, [x0, #0x28]
00000000000a3698	str	xzr, [x0, #0x10]
00000000000a369c	adrp	x8, 2356 ; 0x9d7000
00000000000a36a0	add	x8, x8, #0xd08
00000000000a36a4	add	x8, x8, #0x10
00000000000a36a8	str	x8, [x0]
00000000000a36ac	mov	x20, x0
00000000000a36b0	str	xzr, [x20, #0x30]!
00000000000a36b4	stp	xzr, xzr, [x0, #0x38]
00000000000a36b8	ldrb	w8, [x2, #0x17]
00000000000a36bc	sxtb	w9, w8
00000000000a36c0	ldr	x10, [x2, #0x8]
00000000000a36c4	cmp	w9, #0x0
00000000000a36c8	csel	x8, x10, x8, lt
00000000000a36cc	cbz	x8, 0xa382c
00000000000a36d0	mov	x21, x1
00000000000a36d4	add	x0, sp, #0x50
00000000000a36d8	mov	x1, x2
00000000000a36dc	mov	w2, #0x8
00000000000a36e0	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a36e4	add	x1, sp, #0x50
00000000000a36e8	mov	x0, x19
00000000000a36ec	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a36f0	mov	x22, x0
00000000000a36f4	cmp	w0, #0x1
00000000000a36f8	b.lt	0xa37cc
00000000000a36fc	mov	x8, sp
00000000000a3700	add	x23, x8, #0x30
00000000000a3704	adrp	x24, 2331 ; 0x9be000
00000000000a3708	add	x24, x24, #0x918
00000000000a370c	adrp	x25, 2356 ; 0x9d7000
00000000000a3710	add	x25, x25, #0xa80
00000000000a3714	add	x26, x25, #0x10
00000000000a3718	mov	x0, sp
00000000000a371c	add	x2, sp, #0x50
00000000000a3720	mov	x1, x21
00000000000a3724	bl	__ZN19MDLSketchRLogicDataC2E11MDLSketchIDRNSt3__113basic_istreamIcNS1_11char_traitsIcEEEE
00000000000a3728	ldp	x27, x8, [x19, #0x38]
00000000000a372c	cmp	x27, x8
00000000000a3730	b.hs	0xa3798
00000000000a3734	str	x24, [x27]
00000000000a3738	ldr	w8, [sp, #0x8]
00000000000a373c	str	w8, [x27, #0x8]
00000000000a3740	stp	xzr, xzr, [x27, #0x18]
00000000000a3744	mov	x0, x27
00000000000a3748	str	xzr, [x0, #0x10]!
00000000000a374c	ldp	x1, x2, [sp, #0x10]
00000000000a3750	sub	x8, x2, x1
00000000000a3754	asr	x3, x8, #3
00000000000a3758	bl	__ZNSt3__16vectorIP12MDLSketchObjNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000a375c	str	x26, [x27]
00000000000a3760	ldr	d0, [sp, #0x28]
00000000000a3764	str	d0, [x27, #0x28]
00000000000a3768	ldr	q0, [x23]
00000000000a376c	ldr	x8, [x23, #0x10]
00000000000a3770	str	x8, [x27, #0x40]
00000000000a3774	str	q0, [x27, #0x30]
00000000000a3778	stp	xzr, xzr, [x23, #0x8]
00000000000a377c	str	xzr, [x23]
00000000000a3780	ldr	x8, [sp, #0x48]
00000000000a3784	str	x8, [x27, #0x48]
00000000000a3788	add	x8, x27, #0x50
00000000000a378c	str	x8, [x19, #0x38]
00000000000a3790	str	x26, [sp]
00000000000a3794	b	0xa37bc
00000000000a3798	mov	x1, sp
00000000000a379c	mov	x0, x20
00000000000a37a0	bl	__ZNSt3__16vectorI19MDLSketchRLogicDataNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
00000000000a37a4	ldrsb	w8, [sp, #0x47]
00000000000a37a8	add	x9, x25, #0x10
00000000000a37ac	str	x9, [sp]
00000000000a37b0	tbz	w8, #0x1f, 0xa37bc
00000000000a37b4	ldr	x0, [sp, #0x30]
00000000000a37b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a37bc	mov	x0, sp
00000000000a37c0	bl	__ZN12MDLSketchObjD2Ev
00000000000a37c4	subs	w22, w22, #0x1
00000000000a37c8	b.ne	0xa3718
00000000000a37cc	adrp	x21, 2305 ; 0x9a4000
00000000000a37d0	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a37d4	ldr	x8, [x21]
00000000000a37d8	str	x8, [sp, #0x50]
00000000000a37dc	ldr	x9, [x21, #0x18]
00000000000a37e0	ldur	x8, [x8, #-0x18]
00000000000a37e4	add	x22, sp, #0x50
00000000000a37e8	str	x9, [x22, x8]
00000000000a37ec	add	x20, x22, #0x10
00000000000a37f0	adrp	x8, 2357 ; 0x9d8000
00000000000a37f4	add	x8, x8, #0x750
00000000000a37f8	add	x8, x8, #0x10
00000000000a37fc	str	x8, [sp, #0x60]
00000000000a3800	ldrsb	w8, [sp, #0xb7]
00000000000a3804	tbz	w8, #0x1f, 0xa3810
00000000000a3808	ldr	x0, [sp, #0xa0]
00000000000a380c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a3810	mov	x0, x20
00000000000a3814	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a3818	add	x1, x21, #0x8
00000000000a381c	add	x0, sp, #0x50
00000000000a3820	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a3824	add	x0, x22, #0x78
00000000000a3828	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a382c	mov	x0, x19
00000000000a3830	ldp	x29, x30, [sp, #0x1b0]
00000000000a3834	ldp	x20, x19, [sp, #0x1a0]
00000000000a3838	ldp	x22, x21, [sp, #0x190]
00000000000a383c	ldp	x24, x23, [sp, #0x180]
00000000000a3840	ldp	x26, x25, [sp, #0x170]
00000000000a3844	ldp	x28, x27, [sp, #0x160]
00000000000a3848	add	sp, sp, #0x1c0
00000000000a384c	ret
00000000000a3850	b	0xa3878
00000000000a3854	mov	x21, x0
00000000000a3858	b	0xa3884
00000000000a385c	mov	x21, x0
00000000000a3860	b	0xa386c
00000000000a3864	mov	x21, x0
00000000000a3868	str	x27, [x19, #0x38]
00000000000a386c	mov	x0, sp
00000000000a3870	bl	__ZN19MDLSketchRLogicDataD1Ev
00000000000a3874	b	0xa387c
00000000000a3878	mov	x21, x0
00000000000a387c	add	x0, sp, #0x50
00000000000a3880	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a3884	str	x20, [sp, #0x50]
00000000000a3888	add	x0, sp, #0x50
00000000000a388c	bl	__ZNSt3__16vectorI19MDLSketchRLogicDataNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a3890	mov	x0, x19
00000000000a3894	bl	__ZN12MDLSketchObjD2Ev
00000000000a3898	mov	x0, x21
00000000000a389c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchRLogic::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15MDLSketchRLogic5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
0000000000757dd8	sub	sp, sp, #0x90
0000000000757ddc	stp	x24, x23, [sp, #0x50]
0000000000757de0	stp	x22, x21, [sp, #0x60]
0000000000757de4	stp	x20, x19, [sp, #0x70]
0000000000757de8	stp	x29, x30, [sp, #0x80]
0000000000757dec	add	x29, sp, #0x80
0000000000757df0	mov	x19, x1
0000000000757df4	mov	x20, x0
0000000000757df8	mov	x21, x8
0000000000757dfc	stp	xzr, xzr, [sp, #0x30]
0000000000757e00	str	xzr, [sp, #0x40]
0000000000757e04	ldp	x8, x9, [x0, #0x30]
0000000000757e08	cmp	x8, x9
0000000000757e0c	b.eq	0x757ec4
0000000000757e10	add	x8, sp, #0x18
0000000000757e14	mov	x1, x19
0000000000757e18	mov	w2, #0x1
0000000000757e1c	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000757e20	ldur	q0, [sp, #0x18]
0000000000757e24	str	q0, [sp, #0x30]
0000000000757e28	ldr	x8, [sp, #0x28]
0000000000757e2c	str	x8, [sp, #0x40]
0000000000757e30	adrp	x8, 446 ; 0x915000
0000000000757e34	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000757e38	adrp	x9, 446 ; 0x915000
0000000000757e3c	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000757e40	cmp	w19, #0x2
0000000000757e44	csel	x1, x9, x8, eq
0000000000757e48	add	x0, sp, #0x30
0000000000757e4c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000757e50	ldr	x22, [x20, #0x30]
0000000000757e54	adrp	x1, 446 ; 0x915000
0000000000757e58	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000757e5c	mov	x0, sp
0000000000757e60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000757e64	ldr	x8, [x22]
0000000000757e68	ldr	x9, [x8, #0x10]
0000000000757e6c	add	x23, sp, #0x18
0000000000757e70	add	x8, sp, #0x18
0000000000757e74	mov	x2, sp
0000000000757e78	mov	x0, x22
0000000000757e7c	mov	x1, x19
0000000000757e80	blr	x9
0000000000757e84	ldrb	w8, [sp, #0x2f]
0000000000757e88	sxtb	w9, w8
0000000000757e8c	ldp	x10, x11, [sp, #0x18]
0000000000757e90	cmp	w9, #0x0
0000000000757e94	csel	x1, x10, x23, lt
0000000000757e98	csel	x2, x11, x8, lt
0000000000757e9c	add	x0, sp, #0x30
0000000000757ea0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757ea4	ldrsb	w8, [sp, #0x2f]
0000000000757ea8	tbz	w8, #0x1f, 0x757eb4
0000000000757eac	ldr	x0, [sp, #0x18]
0000000000757eb0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757eb4	ldrsb	w8, [sp, #0x17]
0000000000757eb8	tbz	w8, #0x1f, 0x757ec4
0000000000757ebc	ldr	x0, [sp]
0000000000757ec0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757ec4	add	x2, sp, #0x30
0000000000757ec8	mov	x8, x21
0000000000757ecc	mov	x0, x20
0000000000757ed0	mov	x1, x19
0000000000757ed4	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000757ed8	ldrsb	w8, [sp, #0x47]
0000000000757edc	tbz	w8, #0x1f, 0x757ee8
0000000000757ee0	ldr	x0, [sp, #0x30]
0000000000757ee4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757ee8	ldp	x29, x30, [sp, #0x80]
0000000000757eec	ldp	x20, x19, [sp, #0x70]
0000000000757ef0	ldp	x22, x21, [sp, #0x60]
0000000000757ef4	ldp	x24, x23, [sp, #0x50]
0000000000757ef8	add	sp, sp, #0x90
0000000000757efc	ret
0000000000757f00	mov	x19, x0
0000000000757f04	ldrsb	w8, [sp, #0x2f]
0000000000757f08	tbz	w8, #0x1f, 0x757f1c
0000000000757f0c	ldr	x0, [sp, #0x18]
0000000000757f10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757f14	b	0x757f1c
0000000000757f18	mov	x19, x0
0000000000757f1c	ldrsb	w8, [sp, #0x17]
0000000000757f20	tbz	w8, #0x1f, 0x757f3c
0000000000757f24	ldr	x0, [sp]
0000000000757f28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757f2c	b	0x757f3c
0000000000757f30	b	0x757f38
0000000000757f34	b	0x757f38
0000000000757f38	mov	x19, x0
0000000000757f3c	ldrsb	w8, [sp, #0x47]
0000000000757f40	tbz	w8, #0x1f, 0x757f4c
0000000000757f44	ldr	x0, [sp, #0x30]
0000000000757f48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757f4c	mov	x0, x19
0000000000757f50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchRLogic::~MDLSketchRLogic()`

- **符号原名**：`__ZN15MDLSketchRLogicD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000075965c	sub	sp, sp, #0x30
0000000000759660	stp	x20, x19, [sp, #0x10]
0000000000759664	stp	x29, x30, [sp, #0x20]
0000000000759668	add	x29, sp, #0x20
000000000075966c	mov	x19, x0
0000000000759670	adrp	x8, 638 ; 0x9d7000
0000000000759674	add	x8, x8, #0xd18
0000000000759678	mov	x9, x0
000000000075967c	str	x8, [x9], #0x30
0000000000759680	str	x9, [sp, #0x8]
0000000000759684	add	x0, sp, #0x8
0000000000759688	bl	__ZNSt3__16vectorI19MDLSketchRLogicDataNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000075968c	mov	x0, x19
0000000000759690	bl	__ZN12MDLSketchObjD2Ev
0000000000759694	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000759698	ldp	x29, x30, [sp, #0x20]
000000000075969c	ldp	x20, x19, [sp, #0x10]
00000000007596a0	add	sp, sp, #0x30
00000000007596a4	ret
```

### `MDLSketchRLogic::~MDLSketchRLogic()`

- **符号原名**：`__ZN15MDLSketchRLogicD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000759614	sub	sp, sp, #0x30
0000000000759618	stp	x20, x19, [sp, #0x10]
000000000075961c	stp	x29, x30, [sp, #0x20]
0000000000759620	add	x29, sp, #0x20
0000000000759624	mov	x19, x0
0000000000759628	adrp	x8, 638 ; 0x9d7000
000000000075962c	add	x8, x8, #0xd18
0000000000759630	mov	x9, x0
0000000000759634	str	x8, [x9], #0x30
0000000000759638	str	x9, [sp, #0x8]
000000000075963c	add	x0, sp, #0x8
0000000000759640	bl	__ZNSt3__16vectorI19MDLSketchRLogicDataNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000759644	mov	x0, x19
0000000000759648	bl	__ZN12MDLSketchObjD2Ev
000000000075964c	ldp	x29, x30, [sp, #0x20]
0000000000759650	ldp	x20, x19, [sp, #0x10]
0000000000759654	add	sp, sp, #0x30
0000000000759658	ret
```


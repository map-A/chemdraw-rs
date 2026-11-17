# 类反汇编规范：`MDLSketchSGroupNewAtch`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchSGroupNewAtch::MDLSketchSGroupNewAtch(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 127 | Complex |
| `MDLSketchSGroupNewAtch::MDLSketchSGroupNewAtch(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchSGroupNewAtch::FixupAttachmentPoints()` | 25 | Medium |
| `MDLSketchSGroupNewAtch::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 168 | Complex |
| `MDLSketchSGroupNewAtch::~MDLSketchSGroupNewAtch()` | 18 | Medium |
| `MDLSketchSGroupNewAtch::~MDLSketchSGroupNewAtch()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchSGroupNewAtch::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22MDLSketchSGroupNewAtch5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：168 行

```asm
000000000075781c	sub	sp, sp, #0xc0
0000000000757820	stp	x26, x25, [sp, #0x70]
0000000000757824	stp	x24, x23, [sp, #0x80]
0000000000757828	stp	x22, x21, [sp, #0x90]
000000000075782c	stp	x20, x19, [sp, #0xa0]
0000000000757830	stp	x29, x30, [sp, #0xb0]
0000000000757834	add	x29, sp, #0xb0
0000000000757838	mov	x19, x1
000000000075783c	mov	x20, x0
0000000000757840	mov	x21, x8
0000000000757844	ldr	w2, [x0, #0x2c]
0000000000757848	add	x8, sp, #0x18
000000000075784c	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000757850	adrp	x8, 446 ; 0x915000
0000000000757854	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000757858	adrp	x9, 446 ; 0x915000
000000000075785c	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000757860	cmp	w19, #0x2
0000000000757864	csel	x22, x9, x8, eq
0000000000757868	add	x0, sp, #0x18
000000000075786c	mov	x1, x22
0000000000757870	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000757874	ldr	q0, [x0]
0000000000757878	ldr	x8, [x0, #0x10]
000000000075787c	str	x8, [sp, #0x40]
0000000000757880	str	q0, [sp, #0x30]
0000000000757884	stp	xzr, xzr, [x0, #0x8]
0000000000757888	str	xzr, [x0]
000000000075788c	ldr	w2, [x20, #0x30]
0000000000757890	mov	x23, sp
0000000000757894	mov	x8, sp
0000000000757898	mov	x1, x19
000000000075789c	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
00000000007578a0	ldrb	w8, [sp, #0x17]
00000000007578a4	sxtb	w9, w8
00000000007578a8	ldp	x10, x11, [sp]
00000000007578ac	cmp	w9, #0x0
00000000007578b0	csel	x1, x10, x23, lt
00000000007578b4	csel	x2, x11, x8, lt
00000000007578b8	add	x0, sp, #0x30
00000000007578bc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007578c0	ldr	q0, [x0]
00000000007578c4	ldr	x8, [x0, #0x10]
00000000007578c8	str	x8, [sp, #0x60]
00000000007578cc	str	q0, [sp, #0x50]
00000000007578d0	stp	xzr, xzr, [x0, #0x8]
00000000007578d4	str	xzr, [x0]
00000000007578d8	ldrsb	w8, [sp, #0x17]
00000000007578dc	tbz	w8, #0x1f, 0x7578e8
00000000007578e0	ldr	x0, [sp]
00000000007578e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007578e8	ldrsb	w8, [sp, #0x47]
00000000007578ec	tbz	w8, #0x1f, 0x7578f8
00000000007578f0	ldr	x0, [sp, #0x30]
00000000007578f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007578f8	ldrsb	w8, [sp, #0x2f]
00000000007578fc	tbz	w8, #0x1f, 0x757908
0000000000757900	ldr	x0, [sp, #0x18]
0000000000757904	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757908	ldp	x23, x8, [x20, #0x38]
000000000075790c	cmp	x23, x8
0000000000757910	b.eq	0x7579d0
0000000000757914	adrp	x24, 446 ; 0x915000
0000000000757918	add	x24, x24, #0x2f9 ; literal pool for: ""
000000000075791c	add	x25, sp, #0x30
0000000000757920	mov	x0, sp
0000000000757924	mov	x1, x24
0000000000757928	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000075792c	ldr	x8, [x23]
0000000000757930	ldr	x9, [x8, #0x10]
0000000000757934	add	x8, sp, #0x18
0000000000757938	mov	x2, sp
000000000075793c	mov	x0, x23
0000000000757940	mov	x1, x19
0000000000757944	blr	x9
0000000000757948	add	x0, sp, #0x18
000000000075794c	mov	x1, #0x0
0000000000757950	mov	x2, x22
0000000000757954	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000757958	ldr	q0, [x0]
000000000075795c	ldr	x8, [x0, #0x10]
0000000000757960	str	x8, [sp, #0x40]
0000000000757964	str	q0, [sp, #0x30]
0000000000757968	stp	xzr, xzr, [x0, #0x8]
000000000075796c	str	xzr, [x0]
0000000000757970	ldrb	w8, [sp, #0x47]
0000000000757974	sxtb	w9, w8
0000000000757978	ldp	x10, x11, [sp, #0x30]
000000000075797c	cmp	w9, #0x0
0000000000757980	csel	x1, x10, x25, lt
0000000000757984	csel	x2, x11, x8, lt
0000000000757988	add	x0, sp, #0x50
000000000075798c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757990	ldrsb	w8, [sp, #0x47]
0000000000757994	tbz	w8, #0x1f, 0x7579a0
0000000000757998	ldr	x0, [sp, #0x30]
000000000075799c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007579a0	ldrsb	w8, [sp, #0x2f]
00000000007579a4	tbz	w8, #0x1f, 0x7579b0
00000000007579a8	ldr	x0, [sp, #0x18]
00000000007579ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007579b0	ldrsb	w8, [sp, #0x17]
00000000007579b4	tbz	w8, #0x1f, 0x7579c0
00000000007579b8	ldr	x0, [sp]
00000000007579bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007579c0	add	x23, x23, #0x48
00000000007579c4	ldr	x8, [x20, #0x40]
00000000007579c8	cmp	x23, x8
00000000007579cc	b.ne	0x757920
00000000007579d0	add	x2, sp, #0x50
00000000007579d4	mov	x8, x21
00000000007579d8	mov	x0, x20
00000000007579dc	mov	x1, x19
00000000007579e0	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000007579e4	ldrsb	w8, [sp, #0x67]
00000000007579e8	tbz	w8, #0x1f, 0x7579f4
00000000007579ec	ldr	x0, [sp, #0x50]
00000000007579f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007579f4	ldp	x29, x30, [sp, #0xb0]
00000000007579f8	ldp	x20, x19, [sp, #0xa0]
00000000007579fc	ldp	x22, x21, [sp, #0x90]
0000000000757a00	ldp	x24, x23, [sp, #0x80]
0000000000757a04	ldp	x26, x25, [sp, #0x70]
0000000000757a08	add	sp, sp, #0xc0
0000000000757a0c	ret
0000000000757a10	b	0x757aa0
0000000000757a14	mov	x19, x0
0000000000757a18	ldrsb	w8, [sp, #0x17]
0000000000757a1c	tbz	w8, #0x1f, 0x757a30
0000000000757a20	ldr	x0, [sp]
0000000000757a24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757a28	b	0x757a30
0000000000757a2c	mov	x19, x0
0000000000757a30	ldrsb	w8, [sp, #0x47]
0000000000757a34	tbz	w8, #0x1f, 0x757a48
0000000000757a38	ldr	x0, [sp, #0x30]
0000000000757a3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757a40	b	0x757a48
0000000000757a44	mov	x19, x0
0000000000757a48	ldrsb	w8, [sp, #0x2f]
0000000000757a4c	tbz	w8, #0x1f, 0x757ab4
0000000000757a50	ldr	x0, [sp, #0x18]
0000000000757a54	b	0x757ab0
0000000000757a58	mov	x19, x0
0000000000757a5c	ldrsb	w8, [sp, #0x47]
0000000000757a60	tbz	w8, #0x1f, 0x757a74
0000000000757a64	ldr	x0, [sp, #0x30]
0000000000757a68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757a6c	b	0x757a74
0000000000757a70	mov	x19, x0
0000000000757a74	ldrsb	w8, [sp, #0x2f]
0000000000757a78	tbz	w8, #0x1f, 0x757a8c
0000000000757a7c	ldr	x0, [sp, #0x18]
0000000000757a80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757a84	b	0x757a8c
0000000000757a88	mov	x19, x0
0000000000757a8c	ldrsb	w8, [sp, #0x17]
0000000000757a90	tbz	w8, #0x1f, 0x757aa4
0000000000757a94	ldr	x0, [sp]
0000000000757a98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757a9c	b	0x757aa4
0000000000757aa0	mov	x19, x0
0000000000757aa4	ldrsb	w8, [sp, #0x67]
0000000000757aa8	tbz	w8, #0x1f, 0x757ab4
0000000000757aac	ldr	x0, [sp, #0x50]
0000000000757ab0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757ab4	mov	x0, x19
0000000000757ab8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchSGroupNewAtch::MDLSketchSGroupNewAtch(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN22MDLSketchSGroupNewAtchC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：127 行

```asm
00000000000a3360	sub	sp, sp, #0x1a0
00000000000a3364	stp	x28, x27, [sp, #0x160]
00000000000a3368	stp	x22, x21, [sp, #0x170]
00000000000a336c	stp	x20, x19, [sp, #0x180]
00000000000a3370	stp	x29, x30, [sp, #0x190]
00000000000a3374	add	x29, sp, #0x190
00000000000a3378	mov	x21, x1
00000000000a337c	mov	x19, x0
00000000000a3380	str	w1, [x0, #0x8]
00000000000a3384	stp	xzr, xzr, [x0, #0x18]
00000000000a3388	str	xzr, [x0, #0x10]
00000000000a338c	str	wzr, [x0, #0x28]
00000000000a3390	adrp	x8, 2356 ; 0x9d7000
00000000000a3394	add	x8, x8, #0xa38
00000000000a3398	add	x8, x8, #0x10
00000000000a339c	str	x8, [x0]
00000000000a33a0	mov	x20, x0
00000000000a33a4	str	xzr, [x20, #0x38]!
00000000000a33a8	stp	xzr, xzr, [x0, #0x40]
00000000000a33ac	add	x0, sp, #0x50
00000000000a33b0	mov	x1, x2
00000000000a33b4	mov	w2, #0x8
00000000000a33b8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a33bc	add	x1, sp, #0x50
00000000000a33c0	mov	x0, x19
00000000000a33c4	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a33c8	str	w0, [x19, #0x2c]
00000000000a33cc	add	x22, sp, #0x50
00000000000a33d0	add	x1, sp, #0x50
00000000000a33d4	mov	x0, x19
00000000000a33d8	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a33dc	str	w0, [x19, #0x30]
00000000000a33e0	ldr	x8, [sp, #0x50]
00000000000a33e4	ldur	x8, [x8, #-0x18]
00000000000a33e8	add	x8, x22, x8
00000000000a33ec	ldrb	w8, [x8, #0x20]
00000000000a33f0	tbnz	w8, #0x1, 0xa344c
00000000000a33f4	add	x22, sp, #0x50
00000000000a33f8	add	x0, sp, #0x8
00000000000a33fc	add	x2, sp, #0x50
00000000000a3400	mov	x1, x21
00000000000a3404	bl	__ZN23MDLSketchSGroupAtchDataC2E11MDLSketchIDRNSt3__113basic_istreamIcNS1_11char_traitsIcEEEE
00000000000a3408	ldp	x8, x9, [x19, #0x40]
00000000000a340c	cmp	x8, x9
00000000000a3410	b.hs	0xa3424
00000000000a3414	add	x1, sp, #0x8
00000000000a3418	mov	x0, x20
00000000000a341c	bl	__ZNSt3__16vectorI23MDLSketchSGroupAtchDataNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJS1_EEEvDpOT_
00000000000a3420	b	0xa3430
00000000000a3424	add	x1, sp, #0x8
00000000000a3428	mov	x0, x20
00000000000a342c	bl	__ZNSt3__16vectorI23MDLSketchSGroupAtchDataNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
00000000000a3430	add	x0, sp, #0x8
00000000000a3434	bl	__ZN12MDLSketchObjD2Ev
00000000000a3438	ldr	x8, [sp, #0x50]
00000000000a343c	ldur	x8, [x8, #-0x18]
00000000000a3440	add	x8, x22, x8
00000000000a3444	ldrb	w8, [x8, #0x20]
00000000000a3448	tbz	w8, #0x1, 0xa33f8
00000000000a344c	adrp	x21, 2305 ; 0x9a4000
00000000000a3450	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a3454	ldr	x8, [x21]
00000000000a3458	str	x8, [sp, #0x50]
00000000000a345c	ldr	x9, [x21, #0x18]
00000000000a3460	ldur	x8, [x8, #-0x18]
00000000000a3464	add	x22, sp, #0x50
00000000000a3468	str	x9, [x22, x8]
00000000000a346c	add	x20, x22, #0x10
00000000000a3470	adrp	x8, 2357 ; 0x9d8000
00000000000a3474	add	x8, x8, #0x750
00000000000a3478	add	x8, x8, #0x10
00000000000a347c	str	x8, [sp, #0x60]
00000000000a3480	ldrsb	w8, [sp, #0xb7]
00000000000a3484	tbz	w8, #0x1f, 0xa3490
00000000000a3488	ldr	x0, [sp, #0xa0]
00000000000a348c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a3490	mov	x0, x20
00000000000a3494	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a3498	add	x1, x21, #0x8
00000000000a349c	add	x0, sp, #0x50
00000000000a34a0	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a34a4	add	x0, x22, #0x78
00000000000a34a8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a34ac	mov	x0, x19
00000000000a34b0	ldp	x29, x30, [sp, #0x190]
00000000000a34b4	ldp	x20, x19, [sp, #0x180]
00000000000a34b8	ldp	x22, x21, [sp, #0x170]
00000000000a34bc	ldp	x28, x27, [sp, #0x160]
00000000000a34c0	add	sp, sp, #0x1a0
00000000000a34c4	ret
00000000000a34c8	mov	x21, x0
00000000000a34cc	b	0xa34dc
00000000000a34d0	mov	x21, x0
00000000000a34d4	add	x0, sp, #0x50
00000000000a34d8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a34dc	str	x20, [sp, #0x50]
00000000000a34e0	add	x0, sp, #0x50
00000000000a34e4	bl	__ZNSt3__16vectorI23MDLSketchSGroupAtchDataNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a34e8	mov	x0, x19
00000000000a34ec	bl	__ZN12MDLSketchObjD2Ev
00000000000a34f0	mov	x0, x21
00000000000a34f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000000a34f8	mov	x22, x1
00000000000a34fc	mov	x21, x0
00000000000a3500	b	0xa3514
00000000000a3504	mov	x22, x1
00000000000a3508	mov	x21, x0
00000000000a350c	add	x0, sp, #0x8
00000000000a3510	bl	__ZN12MDLSketchObjD2Ev
00000000000a3514	cmp	w22, #0x1
00000000000a3518	b.ne	0xa34d4
00000000000a351c	mov	x0, x21
00000000000a3520	bl	0x8892f8 ; symbol stub for: ___cxa_get_exception_ptr
00000000000a3524	mov	x1, x0
00000000000a3528	add	x0, sp, #0x8
00000000000a352c	bl	0x888c68 ; symbol stub for: __ZNSt13runtime_errorC2ERKS_
00000000000a3530	adrp	x8, 2331 ; 0x9be000
00000000000a3534	add	x8, x8, #0x960
00000000000a3538	add	x8, x8, #0x10
00000000000a353c	str	x8, [sp, #0x8]
00000000000a3540	mov	x0, x21
00000000000a3544	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000a3548	add	x0, sp, #0x8
00000000000a354c	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000000a3550	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000a3554	b	0xa344c
00000000000a3558	b	0xa34d0
```

### `MDLSketchSGroupNewAtch::FixupAttachmentPoints()`

- **符号原名**：`__ZN22MDLSketchSGroupNewAtch21FixupAttachmentPointsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000074a02c	ldp	x8, x9, [x0, #0x38]
000000000074a030	sub	x9, x9, x8
000000000074a034	lsr	x9, x9, #3
000000000074a038	mov	w10, #0x8e39
000000000074a03c	movk	w10, #0x38e3, lsl #16
000000000074a040	mul	w9, w9, w10
000000000074a044	cmp	w9, #0x2
000000000074a048	b.ne	0x74a08c
000000000074a04c	ldrb	w9, [x8, #0x40]
000000000074a050	cbz	w9, 0x74a08c
000000000074a054	ldrb	w9, [x8, #0x88]
000000000074a058	cbz	w9, 0x74a08c
000000000074a05c	ldrb	w9, [x8, #0x34]
000000000074a060	ldrb	w10, [x8, #0x7c]
000000000074a064	cmp	w9, w10
000000000074a068	b.ne	0x74a08c
000000000074a06c	cmp	w9, #0x41
000000000074a070	b.eq	0x74a084
000000000074a074	cmp	w9, #0x42
000000000074a078	b.ne	0x74a08c
000000000074a07c	mov	w9, #0x41
000000000074a080	b	0x74a088
000000000074a084	mov	w9, #0x42
000000000074a088	strb	w9, [x8, #0x34]
000000000074a08c	ret
```

### `MDLSketchSGroupNewAtch::~MDLSketchSGroupNewAtch()`

- **符号原名**：`__ZN22MDLSketchSGroupNewAtchD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000075939c	sub	sp, sp, #0x30
00000000007593a0	stp	x20, x19, [sp, #0x10]
00000000007593a4	stp	x29, x30, [sp, #0x20]
00000000007593a8	add	x29, sp, #0x20
00000000007593ac	mov	x19, x0
00000000007593b0	adrp	x8, 638 ; 0x9d7000
00000000007593b4	add	x8, x8, #0xa48
00000000007593b8	mov	x9, x0
00000000007593bc	str	x8, [x9], #0x38
00000000007593c0	str	x9, [sp, #0x8]
00000000007593c4	add	x0, sp, #0x8
00000000007593c8	bl	__ZNSt3__16vectorI23MDLSketchSGroupAtchDataNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000007593cc	mov	x0, x19
00000000007593d0	bl	__ZN12MDLSketchObjD2Ev
00000000007593d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007593d8	ldp	x29, x30, [sp, #0x20]
00000000007593dc	ldp	x20, x19, [sp, #0x10]
00000000007593e0	add	sp, sp, #0x30
00000000007593e4	ret
```

### `MDLSketchSGroupNewAtch::~MDLSketchSGroupNewAtch()`

- **符号原名**：`__ZN22MDLSketchSGroupNewAtchD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000759354	sub	sp, sp, #0x30
0000000000759358	stp	x20, x19, [sp, #0x10]
000000000075935c	stp	x29, x30, [sp, #0x20]
0000000000759360	add	x29, sp, #0x20
0000000000759364	mov	x19, x0
0000000000759368	adrp	x8, 638 ; 0x9d7000
000000000075936c	add	x8, x8, #0xa48
0000000000759370	mov	x9, x0
0000000000759374	str	x8, [x9], #0x38
0000000000759378	str	x9, [sp, #0x8]
000000000075937c	add	x0, sp, #0x8
0000000000759380	bl	__ZNSt3__16vectorI23MDLSketchSGroupAtchDataNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000759384	mov	x0, x19
0000000000759388	bl	__ZN12MDLSketchObjD2Ev
000000000075938c	ldp	x29, x30, [sp, #0x20]
0000000000759390	ldp	x20, x19, [sp, #0x10]
0000000000759394	add	sp, sp, #0x30
0000000000759398	ret
```


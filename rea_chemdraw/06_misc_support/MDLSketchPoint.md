# 类反汇编规范：`MDLSketchPoint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchPoint::MDLSketchPoint(MDLSketchID, CDXPoint2D&)` | 24 | Medium |
| `MDLSketchPoint::MDLSketchPoint(MDLSketchID, CDXPoint2D&)` | 24 | Medium |
| `MDLSketchPoint::MDLSketchPoint(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 66 | Complex |
| `MDLSketchPoint::MDLSketchPoint(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchPoint::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 94 | Complex |
| `MDLSketchPoint::~MDLSketchPoint()` | 1 | Trivial/Inline |
| `MDLSketchPoint::~MDLSketchPoint()` | 5 | Medium |
| `MDLSketchPoint::Offset(double, double)` | 9 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchPoint::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14MDLSketchPoint5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：94 行

```asm
000000000075625c	sub	sp, sp, #0xa0
0000000000756260	stp	x22, x21, [sp, #0x70]
0000000000756264	stp	x20, x19, [sp, #0x80]
0000000000756268	stp	x29, x30, [sp, #0x90]
000000000075626c	add	x29, sp, #0x90
0000000000756270	mov	x19, x1
0000000000756274	mov	x20, x0
0000000000756278	mov	x21, x8
000000000075627c	ldr	w2, [x0, #0x2c]
0000000000756280	add	x8, sp, #0x18
0000000000756284	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756288	adrp	x8, 447 ; 0x915000
000000000075628c	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000756290	adrp	x9, 447 ; 0x915000
0000000000756294	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000756298	cmp	w19, #0x2
000000000075629c	csel	x1, x9, x8, eq
00000000007562a0	add	x0, sp, #0x18
00000000007562a4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007562a8	ldr	q0, [x0]
00000000007562ac	ldr	x8, [x0, #0x10]
00000000007562b0	str	x8, [sp, #0x40]
00000000007562b4	str	q0, [sp, #0x30]
00000000007562b8	stp	xzr, xzr, [x0, #0x8]
00000000007562bc	str	xzr, [x0]
00000000007562c0	ldr	w2, [x20, #0x30]
00000000007562c4	mov	x22, sp
00000000007562c8	mov	x8, sp
00000000007562cc	mov	x1, x19
00000000007562d0	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
00000000007562d4	ldrb	w8, [sp, #0x17]
00000000007562d8	sxtb	w9, w8
00000000007562dc	ldp	x10, x11, [sp]
00000000007562e0	cmp	w9, #0x0
00000000007562e4	csel	x1, x10, x22, lt
00000000007562e8	csel	x2, x11, x8, lt
00000000007562ec	add	x0, sp, #0x30
00000000007562f0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007562f4	ldr	q0, [x0]
00000000007562f8	ldr	x8, [x0, #0x10]
00000000007562fc	stur	x8, [x29, #-0x30]
0000000000756300	stur	q0, [x29, #-0x40]
0000000000756304	stp	xzr, xzr, [x0, #0x8]
0000000000756308	str	xzr, [x0]
000000000075630c	ldrsb	w8, [sp, #0x17]
0000000000756310	tbz	w8, #0x1f, 0x75631c
0000000000756314	ldr	x0, [sp]
0000000000756318	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075631c	ldrsb	w8, [sp, #0x47]
0000000000756320	tbz	w8, #0x1f, 0x75632c
0000000000756324	ldr	x0, [sp, #0x30]
0000000000756328	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075632c	ldrsb	w8, [sp, #0x2f]
0000000000756330	tbz	w8, #0x1f, 0x75633c
0000000000756334	ldr	x0, [sp, #0x18]
0000000000756338	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075633c	sub	x2, x29, #0x40
0000000000756340	mov	x8, x21
0000000000756344	mov	x0, x20
0000000000756348	mov	x1, x19
000000000075634c	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000756350	ldursb	w8, [x29, #-0x29]
0000000000756354	tbz	w8, #0x1f, 0x756360
0000000000756358	ldur	x0, [x29, #-0x40]
000000000075635c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756360	ldp	x29, x30, [sp, #0x90]
0000000000756364	ldp	x20, x19, [sp, #0x80]
0000000000756368	ldp	x22, x21, [sp, #0x70]
000000000075636c	add	sp, sp, #0xa0
0000000000756370	ret
0000000000756374	mov	x19, x0
0000000000756378	ldursb	w8, [x29, #-0x29]
000000000075637c	tbz	w8, #0x1f, 0x7563cc
0000000000756380	ldur	x0, [x29, #-0x40]
0000000000756384	b	0x7563c8
0000000000756388	mov	x19, x0
000000000075638c	ldrsb	w8, [sp, #0x17]
0000000000756390	tbz	w8, #0x1f, 0x7563a4
0000000000756394	ldr	x0, [sp]
0000000000756398	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075639c	b	0x7563a4
00000000007563a0	mov	x19, x0
00000000007563a4	ldrsb	w8, [sp, #0x47]
00000000007563a8	tbz	w8, #0x1f, 0x7563bc
00000000007563ac	ldr	x0, [sp, #0x30]
00000000007563b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007563b4	b	0x7563bc
00000000007563b8	mov	x19, x0
00000000007563bc	ldrsb	w8, [sp, #0x2f]
00000000007563c0	tbz	w8, #0x1f, 0x7563cc
00000000007563c4	ldr	x0, [sp, #0x18]
00000000007563c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007563cc	mov	x0, x19
00000000007563d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchPoint::MDLSketchPoint(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14MDLSketchPointC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000000a2440	sub	sp, sp, #0x140
00000000000a2444	stp	x22, x21, [sp, #0x110]
00000000000a2448	stp	x20, x19, [sp, #0x120]
00000000000a244c	stp	x29, x30, [sp, #0x130]
00000000000a2450	add	x29, sp, #0x130
00000000000a2454	mov	x19, x0
00000000000a2458	str	w1, [x0, #0x8]
00000000000a245c	stp	xzr, xzr, [x0, #0x18]
00000000000a2460	str	xzr, [x0, #0x10]
00000000000a2464	str	wzr, [x0, #0x28]
00000000000a2468	adrp	x8, 2357 ; 0x9d7000
00000000000a246c	add	x8, x8, #0x8d0
00000000000a2470	add	x8, x8, #0x10
00000000000a2474	str	x8, [x0]
00000000000a2478	mov	x0, sp
00000000000a247c	mov	x1, x2
00000000000a2480	mov	w2, #0x8
00000000000a2484	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a2488	mov	x1, sp
00000000000a248c	mov	x0, x19
00000000000a2490	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a2494	str	w0, [x19, #0x2c]
00000000000a2498	mov	x20, sp
00000000000a249c	mov	x1, sp
00000000000a24a0	mov	x0, x19
00000000000a24a4	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a24a8	str	w0, [x19, #0x30]
00000000000a24ac	adrp	x21, 2306 ; 0x9a4000
00000000000a24b0	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a24b4	ldr	x8, [x21]
00000000000a24b8	str	x8, [sp]
00000000000a24bc	ldr	x9, [x21, #0x18]
00000000000a24c0	ldur	x8, [x8, #-0x18]
00000000000a24c4	str	x9, [x20, x8]
00000000000a24c8	add	x20, x20, #0x10
00000000000a24cc	adrp	x8, 2358 ; 0x9d8000
00000000000a24d0	add	x8, x8, #0x750
00000000000a24d4	add	x8, x8, #0x10
00000000000a24d8	str	x8, [sp, #0x10]
00000000000a24dc	ldrsb	w8, [sp, #0x67]
00000000000a24e0	tbz	w8, #0x1f, 0xa24ec
00000000000a24e4	ldr	x0, [sp, #0x50]
00000000000a24e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a24ec	mov	x0, x20
00000000000a24f0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a24f4	add	x1, x21, #0x8
00000000000a24f8	mov	x20, sp
00000000000a24fc	mov	x0, sp
00000000000a2500	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a2504	add	x0, x20, #0x78
00000000000a2508	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a250c	mov	x0, x19
00000000000a2510	ldp	x29, x30, [sp, #0x130]
00000000000a2514	ldp	x20, x19, [sp, #0x120]
00000000000a2518	ldp	x22, x21, [sp, #0x110]
00000000000a251c	add	sp, sp, #0x140
00000000000a2520	ret
00000000000a2524	mov	x20, x0
00000000000a2528	b	0xa2538
00000000000a252c	mov	x20, x0
00000000000a2530	mov	x0, sp
00000000000a2534	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a2538	mov	x0, x19
00000000000a253c	bl	__ZN12MDLSketchObjD2Ev
00000000000a2540	mov	x0, x20
00000000000a2544	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchPoint::MDLSketchPoint(MDLSketchID, CDXPoint2D&)`

- **符号原名**：`__ZN14MDLSketchPointC2E11MDLSketchIDR10CDXPoint2D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000000a2380	str	w1, [x0, #0x8]
00000000000a2384	stp	xzr, xzr, [x0, #0x18]
00000000000a2388	str	xzr, [x0, #0x10]
00000000000a238c	str	wzr, [x0, #0x28]
00000000000a2390	adrp	x8, 2357 ; 0x9d7000
00000000000a2394	add	x8, x8, #0x8d0
00000000000a2398	add	x8, x8, #0x10
00000000000a239c	str	x8, [x0]
00000000000a23a0	ldp	w8, w9, [x2]
00000000000a23a4	add	w8, w8, w8, lsl #2
00000000000a23a8	lsl	w10, w8, #1
00000000000a23ac	mov	w11, #0xffff
00000000000a23b0	add	w8, w11, w8, lsl #1
00000000000a23b4	cmp	w10, #0x0
00000000000a23b8	csel	w8, w8, w10, lt
00000000000a23bc	asr	w8, w8, #16
00000000000a23c0	add	w9, w9, w9, lsl #2
00000000000a23c4	lsl	w10, w9, #1
00000000000a23c8	add	w9, w11, w9, lsl #1
00000000000a23cc	cmp	w10, #0x0
00000000000a23d0	csel	w9, w9, w10, lt
00000000000a23d4	asr	w9, w9, #16
00000000000a23d8	stp	w8, w9, [x0, #0x2c]
00000000000a23dc	ret
```

### `MDLSketchPoint::MDLSketchPoint(MDLSketchID, CDXPoint2D&)`

- **符号原名**：`__ZN14MDLSketchPointC1E11MDLSketchIDR10CDXPoint2D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000000a23e0	str	w1, [x0, #0x8]
00000000000a23e4	stp	xzr, xzr, [x0, #0x18]
00000000000a23e8	str	xzr, [x0, #0x10]
00000000000a23ec	str	wzr, [x0, #0x28]
00000000000a23f0	adrp	x8, 2357 ; 0x9d7000
00000000000a23f4	add	x8, x8, #0x8d0
00000000000a23f8	add	x8, x8, #0x10
00000000000a23fc	str	x8, [x0]
00000000000a2400	ldp	w8, w9, [x2]
00000000000a2404	add	w8, w8, w8, lsl #2
00000000000a2408	lsl	w10, w8, #1
00000000000a240c	mov	w11, #0xffff
00000000000a2410	add	w8, w11, w8, lsl #1
00000000000a2414	cmp	w10, #0x0
00000000000a2418	csel	w8, w8, w10, lt
00000000000a241c	asr	w8, w8, #16
00000000000a2420	add	w9, w9, w9, lsl #2
00000000000a2424	lsl	w10, w9, #1
00000000000a2428	add	w9, w11, w9, lsl #1
00000000000a242c	cmp	w10, #0x0
00000000000a2430	csel	w9, w9, w10, lt
00000000000a2434	asr	w9, w9, #16
00000000000a2438	stp	w8, w9, [x0, #0x2c]
00000000000a243c	ret
```

### `MDLSketchPoint::Offset(double, double)`

- **符号原名**：`__ZN14MDLSketchPoint6OffsetEdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000007591dc	ldur	d2, [x0, #0x2c]
00000000007591e0	sshll.2d	v2, v2, #0x0
00000000007591e4	scvtf.2d	v2, v2
00000000007591e8	mov.d	v0[1], v1[0]
00000000007591ec	fadd.2d	v0, v0, v2
00000000007591f0	fcvtzs.2d	v0, v0
00000000007591f4	xtn.2s	v0, v0
00000000007591f8	stur	d0, [x0, #0x2c]
00000000007591fc	ret
```

### `MDLSketchPoint::~MDLSketchPoint()`

- **符号原名**：`__ZN14MDLSketchPointD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000007591c8	stp	x29, x30, [sp, #-0x10]!
00000000007591cc	mov	x29, sp
00000000007591d0	bl	__ZN12MDLSketchObjD2Ev
00000000007591d4	ldp	x29, x30, [sp], #0x10
00000000007591d8	b	0x889280 ; symbol stub for: __ZdlPv
```


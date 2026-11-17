# 类反汇编规范：`MDLSketchPointPair`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchPointPair::MDLSketchPointPair(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 74 | Complex |
| `MDLSketchPointPair::MDLSketchPointPair(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchPointPair::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 213 | Complex |
| `MDLSketchPointPair::~MDLSketchPointPair()` | 1 | Trivial/Inline |
| `MDLSketchPointPair::~MDLSketchPointPair()` | 5 | Medium |
| `MDLSketchPointPair::Offset(double, double)` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchPointPair::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18MDLSketchPointPair5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
00000000007563d4	sub	sp, sp, #0x160
00000000007563d8	stp	x24, x23, [sp, #0x120]
00000000007563dc	stp	x22, x21, [sp, #0x130]
00000000007563e0	stp	x20, x19, [sp, #0x140]
00000000007563e4	stp	x29, x30, [sp, #0x150]
00000000007563e8	add	x29, sp, #0x150
00000000007563ec	mov	x19, x1
00000000007563f0	mov	x20, x0
00000000007563f4	mov	x21, x8
00000000007563f8	ldr	w2, [x0, #0x2c]
00000000007563fc	add	x8, sp, #0x48
0000000000756400	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756404	adrp	x8, 447 ; 0x915000
0000000000756408	add	x8, x8, #0x2f9 ; literal pool for: ""
000000000075640c	adrp	x9, 447 ; 0x915000
0000000000756410	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000756414	cmp	w19, #0x2
0000000000756418	csel	x22, x9, x8, eq
000000000075641c	add	x0, sp, #0x48
0000000000756420	mov	x1, x22
0000000000756424	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000756428	ldr	q0, [x0]
000000000075642c	ldr	x8, [x0, #0x10]
0000000000756430	str	x8, [sp, #0x70]
0000000000756434	str	q0, [sp, #0x60]
0000000000756438	stp	xzr, xzr, [x0, #0x8]
000000000075643c	str	xzr, [x0]
0000000000756440	ldr	w2, [x20, #0x30]
0000000000756444	add	x23, sp, #0x30
0000000000756448	add	x8, sp, #0x30
000000000075644c	mov	x1, x19
0000000000756450	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756454	ldrb	w8, [sp, #0x47]
0000000000756458	sxtb	w9, w8
000000000075645c	ldp	x10, x11, [sp, #0x30]
0000000000756460	cmp	w9, #0x0
0000000000756464	csel	x1, x10, x23, lt
0000000000756468	csel	x2, x11, x8, lt
000000000075646c	add	x0, sp, #0x60
0000000000756470	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000756474	ldr	q0, [x0]
0000000000756478	ldr	x8, [x0, #0x10]
000000000075647c	str	x8, [sp, #0x90]
0000000000756480	str	q0, [sp, #0x80]
0000000000756484	stp	xzr, xzr, [x0, #0x8]
0000000000756488	str	xzr, [x0]
000000000075648c	add	x0, sp, #0x80
0000000000756490	mov	x1, x22
0000000000756494	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000756498	ldr	q0, [x0]
000000000075649c	ldr	x8, [x0, #0x10]
00000000007564a0	str	x8, [sp, #0xb0]
00000000007564a4	str	q0, [sp, #0xa0]
00000000007564a8	stp	xzr, xzr, [x0, #0x8]
00000000007564ac	str	xzr, [x0]
00000000007564b0	ldr	w2, [x20, #0x34]
00000000007564b4	add	x23, sp, #0x18
00000000007564b8	add	x8, sp, #0x18
00000000007564bc	mov	x1, x19
00000000007564c0	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
00000000007564c4	ldrb	w8, [sp, #0x2f]
00000000007564c8	sxtb	w9, w8
00000000007564cc	ldp	x10, x11, [sp, #0x18]
00000000007564d0	cmp	w9, #0x0
00000000007564d4	csel	x1, x10, x23, lt
00000000007564d8	csel	x2, x11, x8, lt
00000000007564dc	add	x0, sp, #0xa0
00000000007564e0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007564e4	ldr	q0, [x0]
00000000007564e8	ldr	x8, [x0, #0x10]
00000000007564ec	stur	x8, [x29, #-0x80]
00000000007564f0	stur	q0, [x29, #-0x90]
00000000007564f4	stp	xzr, xzr, [x0, #0x8]
00000000007564f8	str	xzr, [x0]
00000000007564fc	sub	x0, x29, #0x90
0000000000756500	mov	x1, x22
0000000000756504	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000756508	ldr	q0, [x0]
000000000075650c	ldr	x8, [x0, #0x10]
0000000000756510	stur	x8, [x29, #-0x60]
0000000000756514	stur	q0, [x29, #-0x70]
0000000000756518	stp	xzr, xzr, [x0, #0x8]
000000000075651c	str	xzr, [x0]
0000000000756520	ldr	w2, [x20, #0x38]
0000000000756524	mov	x22, sp
0000000000756528	mov	x8, sp
000000000075652c	mov	x1, x19
0000000000756530	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756534	ldrb	w8, [sp, #0x17]
0000000000756538	sxtb	w9, w8
000000000075653c	ldp	x10, x11, [sp]
0000000000756540	cmp	w9, #0x0
0000000000756544	csel	x1, x10, x22, lt
0000000000756548	csel	x2, x11, x8, lt
000000000075654c	sub	x0, x29, #0x70
0000000000756550	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000756554	ldr	q0, [x0]
0000000000756558	ldr	x8, [x0, #0x10]
000000000075655c	stur	x8, [x29, #-0x40]
0000000000756560	stur	q0, [x29, #-0x50]
0000000000756564	stp	xzr, xzr, [x0, #0x8]
0000000000756568	str	xzr, [x0]
000000000075656c	ldrsb	w8, [sp, #0x17]
0000000000756570	tbz	w8, #0x1f, 0x75657c
0000000000756574	ldr	x0, [sp]
0000000000756578	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075657c	ldursb	w8, [x29, #-0x59]
0000000000756580	tbz	w8, #0x1f, 0x75658c
0000000000756584	ldur	x0, [x29, #-0x70]
0000000000756588	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075658c	ldursb	w8, [x29, #-0x79]
0000000000756590	tbz	w8, #0x1f, 0x75659c
0000000000756594	ldur	x0, [x29, #-0x90]
0000000000756598	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075659c	ldrsb	w8, [sp, #0x2f]
00000000007565a0	tbz	w8, #0x1f, 0x7565ac
00000000007565a4	ldr	x0, [sp, #0x18]
00000000007565a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007565ac	ldrsb	w8, [sp, #0xb7]
00000000007565b0	tbz	w8, #0x1f, 0x7565bc
00000000007565b4	ldr	x0, [sp, #0xa0]
00000000007565b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007565bc	ldrsb	w8, [sp, #0x97]
00000000007565c0	tbz	w8, #0x1f, 0x7565cc
00000000007565c4	ldr	x0, [sp, #0x80]
00000000007565c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007565cc	ldrsb	w8, [sp, #0x47]
00000000007565d0	tbz	w8, #0x1f, 0x7565dc
00000000007565d4	ldr	x0, [sp, #0x30]
00000000007565d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007565dc	ldrsb	w8, [sp, #0x77]
00000000007565e0	tbz	w8, #0x1f, 0x7565ec
00000000007565e4	ldr	x0, [sp, #0x60]
00000000007565e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007565ec	ldrsb	w8, [sp, #0x5f]
00000000007565f0	tbz	w8, #0x1f, 0x7565fc
00000000007565f4	ldr	x0, [sp, #0x48]
00000000007565f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007565fc	sub	x2, x29, #0x50
0000000000756600	mov	x8, x21
0000000000756604	mov	x0, x20
0000000000756608	mov	x1, x19
000000000075660c	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000756610	ldursb	w8, [x29, #-0x39]
0000000000756614	tbz	w8, #0x1f, 0x756620
0000000000756618	ldur	x0, [x29, #-0x50]
000000000075661c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756620	ldp	x29, x30, [sp, #0x150]
0000000000756624	ldp	x20, x19, [sp, #0x140]
0000000000756628	ldp	x22, x21, [sp, #0x130]
000000000075662c	ldp	x24, x23, [sp, #0x120]
0000000000756630	add	sp, sp, #0x160
0000000000756634	ret
0000000000756638	mov	x19, x0
000000000075663c	ldursb	w8, [x29, #-0x39]
0000000000756640	tbz	w8, #0x1f, 0x756720
0000000000756644	ldur	x0, [x29, #-0x50]
0000000000756648	b	0x75671c
000000000075664c	mov	x19, x0
0000000000756650	ldrsb	w8, [sp, #0x17]
0000000000756654	tbz	w8, #0x1f, 0x756668
0000000000756658	ldr	x0, [sp]
000000000075665c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756660	b	0x756668
0000000000756664	mov	x19, x0
0000000000756668	ldursb	w8, [x29, #-0x59]
000000000075666c	tbz	w8, #0x1f, 0x756680
0000000000756670	ldur	x0, [x29, #-0x70]
0000000000756674	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756678	b	0x756680
000000000075667c	mov	x19, x0
0000000000756680	ldursb	w8, [x29, #-0x79]
0000000000756684	tbz	w8, #0x1f, 0x756698
0000000000756688	ldur	x0, [x29, #-0x90]
000000000075668c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756690	b	0x756698
0000000000756694	mov	x19, x0
0000000000756698	ldrsb	w8, [sp, #0x2f]
000000000075669c	tbz	w8, #0x1f, 0x7566b0
00000000007566a0	ldr	x0, [sp, #0x18]
00000000007566a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007566a8	b	0x7566b0
00000000007566ac	mov	x19, x0
00000000007566b0	ldrsb	w8, [sp, #0xb7]
00000000007566b4	tbz	w8, #0x1f, 0x7566c8
00000000007566b8	ldr	x0, [sp, #0xa0]
00000000007566bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007566c0	b	0x7566c8
00000000007566c4	mov	x19, x0
00000000007566c8	ldrsb	w8, [sp, #0x97]
00000000007566cc	tbz	w8, #0x1f, 0x7566e0
00000000007566d0	ldr	x0, [sp, #0x80]
00000000007566d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007566d8	b	0x7566e0
00000000007566dc	mov	x19, x0
00000000007566e0	ldrsb	w8, [sp, #0x47]
00000000007566e4	tbz	w8, #0x1f, 0x7566f8
00000000007566e8	ldr	x0, [sp, #0x30]
00000000007566ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007566f0	b	0x7566f8
00000000007566f4	mov	x19, x0
00000000007566f8	ldrsb	w8, [sp, #0x77]
00000000007566fc	tbz	w8, #0x1f, 0x756710
0000000000756700	ldr	x0, [sp, #0x60]
0000000000756704	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756708	b	0x756710
000000000075670c	mov	x19, x0
0000000000756710	ldrsb	w8, [sp, #0x5f]
0000000000756714	tbz	w8, #0x1f, 0x756720
0000000000756718	ldr	x0, [sp, #0x48]
000000000075671c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756720	mov	x0, x19
0000000000756724	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchPointPair::MDLSketchPointPair(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18MDLSketchPointPairC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000000a254c	sub	sp, sp, #0x140
00000000000a2550	stp	x22, x21, [sp, #0x110]
00000000000a2554	stp	x20, x19, [sp, #0x120]
00000000000a2558	stp	x29, x30, [sp, #0x130]
00000000000a255c	add	x29, sp, #0x130
00000000000a2560	mov	x19, x0
00000000000a2564	str	w1, [x0, #0x8]
00000000000a2568	stp	xzr, xzr, [x0, #0x18]
00000000000a256c	str	xzr, [x0, #0x10]
00000000000a2570	str	wzr, [x0, #0x28]
00000000000a2574	adrp	x8, 2357 ; 0x9d7000
00000000000a2578	add	x8, x8, #0x918
00000000000a257c	add	x8, x8, #0x10
00000000000a2580	str	x8, [x0]
00000000000a2584	mov	x0, sp
00000000000a2588	mov	x1, x2
00000000000a258c	mov	w2, #0x8
00000000000a2590	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a2594	mov	x1, sp
00000000000a2598	mov	x0, x19
00000000000a259c	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a25a0	str	w0, [x19, #0x2c]
00000000000a25a4	mov	x1, sp
00000000000a25a8	mov	x0, x19
00000000000a25ac	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a25b0	str	w0, [x19, #0x30]
00000000000a25b4	mov	x1, sp
00000000000a25b8	mov	x0, x19
00000000000a25bc	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a25c0	str	w0, [x19, #0x34]
00000000000a25c4	mov	x20, sp
00000000000a25c8	mov	x1, sp
00000000000a25cc	mov	x0, x19
00000000000a25d0	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a25d4	str	w0, [x19, #0x38]
00000000000a25d8	adrp	x21, 2306 ; 0x9a4000
00000000000a25dc	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a25e0	ldr	x8, [x21]
00000000000a25e4	str	x8, [sp]
00000000000a25e8	ldr	x9, [x21, #0x18]
00000000000a25ec	ldur	x8, [x8, #-0x18]
00000000000a25f0	str	x9, [x20, x8]
00000000000a25f4	add	x20, x20, #0x10
00000000000a25f8	adrp	x8, 2358 ; 0x9d8000
00000000000a25fc	add	x8, x8, #0x750
00000000000a2600	add	x8, x8, #0x10
00000000000a2604	str	x8, [sp, #0x10]
00000000000a2608	ldrsb	w8, [sp, #0x67]
00000000000a260c	tbz	w8, #0x1f, 0xa2618
00000000000a2610	ldr	x0, [sp, #0x50]
00000000000a2614	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2618	mov	x0, x20
00000000000a261c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a2620	add	x1, x21, #0x8
00000000000a2624	mov	x20, sp
00000000000a2628	mov	x0, sp
00000000000a262c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a2630	add	x0, x20, #0x78
00000000000a2634	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a2638	mov	x0, x19
00000000000a263c	ldp	x29, x30, [sp, #0x130]
00000000000a2640	ldp	x20, x19, [sp, #0x120]
00000000000a2644	ldp	x22, x21, [sp, #0x110]
00000000000a2648	add	sp, sp, #0x140
00000000000a264c	ret
00000000000a2650	mov	x20, x0
00000000000a2654	b	0xa2664
00000000000a2658	mov	x20, x0
00000000000a265c	mov	x0, sp
00000000000a2660	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a2664	mov	x0, x19
00000000000a2668	bl	__ZN12MDLSketchObjD2Ev
00000000000a266c	mov	x0, x20
00000000000a2670	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchPointPair::Offset(double, double)`

- **符号原名**：`__ZN18MDLSketchPointPair6OffsetEdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000759218	ldur	q2, [x0, #0x2c]
000000000075921c	sshll2.2d	v3, v2, #0x0
0000000000759220	scvtf.2d	v3, v3
0000000000759224	sshll.2d	v2, v2, #0x0
0000000000759228	scvtf.2d	v2, v2
000000000075922c	mov.d	v0[1], v1[0]
0000000000759230	fadd.2d	v1, v0, v2
0000000000759234	fadd.2d	v0, v0, v3
0000000000759238	fcvtzs.2d	v0, v0
000000000075923c	fcvtzs.2d	v1, v1
0000000000759240	uzp1.4s	v0, v1, v0
0000000000759244	stur	q0, [x0, #0x2c]
0000000000759248	ret
```

### `MDLSketchPointPair::~MDLSketchPointPair()`

- **符号原名**：`__ZN18MDLSketchPointPairD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000759204	stp	x29, x30, [sp, #-0x10]!
0000000000759208	mov	x29, sp
000000000075920c	bl	__ZN12MDLSketchObjD2Ev
0000000000759210	ldp	x29, x30, [sp], #0x10
0000000000759214	b	0x889280 ; symbol stub for: __ZdlPv
```


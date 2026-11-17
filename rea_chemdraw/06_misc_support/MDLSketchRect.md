# 类反汇编规范：`MDLSketchRect`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchRect::MDLSketchRect(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 74 | Complex |
| `MDLSketchRect::MDLSketchRect(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchRect::AsCDXRect() const` | 28 | Medium |
| `MDLSketchRect::MDLSketchRect(MDLSketchID, CDXRectangle const&)` | 44 | Complex |
| `MDLSketchRect::MDLSketchRect(MDLSketchID, CDXRectangle const&)` | 44 | Complex |
| `MDLSketchRect::Offset(double, double)` | 13 | Medium |
| `MDLSketchRect::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 213 | Complex |
| `MDLSketchRect::~MDLSketchRect()` | 1 | Trivial/Inline |
| `MDLSketchRect::~MDLSketchRect()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchRect::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK13MDLSketchRect5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
0000000000758438	sub	sp, sp, #0x160
000000000075843c	stp	x24, x23, [sp, #0x120]
0000000000758440	stp	x22, x21, [sp, #0x130]
0000000000758444	stp	x20, x19, [sp, #0x140]
0000000000758448	stp	x29, x30, [sp, #0x150]
000000000075844c	add	x29, sp, #0x150
0000000000758450	mov	x19, x1
0000000000758454	mov	x20, x0
0000000000758458	mov	x21, x8
000000000075845c	ldr	w2, [x0, #0x30]
0000000000758460	add	x8, sp, #0x48
0000000000758464	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000758468	adrp	x8, 445 ; 0x915000
000000000075846c	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000758470	adrp	x9, 445 ; 0x915000
0000000000758474	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000758478	cmp	w19, #0x2
000000000075847c	csel	x22, x9, x8, eq
0000000000758480	add	x0, sp, #0x48
0000000000758484	mov	x1, x22
0000000000758488	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000075848c	ldr	q0, [x0]
0000000000758490	ldr	x8, [x0, #0x10]
0000000000758494	str	x8, [sp, #0x70]
0000000000758498	str	q0, [sp, #0x60]
000000000075849c	stp	xzr, xzr, [x0, #0x8]
00000000007584a0	str	xzr, [x0]
00000000007584a4	ldr	w2, [x20, #0x2c]
00000000007584a8	add	x23, sp, #0x30
00000000007584ac	add	x8, sp, #0x30
00000000007584b0	mov	x1, x19
00000000007584b4	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
00000000007584b8	ldrb	w8, [sp, #0x47]
00000000007584bc	sxtb	w9, w8
00000000007584c0	ldp	x10, x11, [sp, #0x30]
00000000007584c4	cmp	w9, #0x0
00000000007584c8	csel	x1, x10, x23, lt
00000000007584cc	csel	x2, x11, x8, lt
00000000007584d0	add	x0, sp, #0x60
00000000007584d4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007584d8	ldr	q0, [x0]
00000000007584dc	ldr	x8, [x0, #0x10]
00000000007584e0	str	x8, [sp, #0x90]
00000000007584e4	str	q0, [sp, #0x80]
00000000007584e8	stp	xzr, xzr, [x0, #0x8]
00000000007584ec	str	xzr, [x0]
00000000007584f0	add	x0, sp, #0x80
00000000007584f4	mov	x1, x22
00000000007584f8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007584fc	ldr	q0, [x0]
0000000000758500	ldr	x8, [x0, #0x10]
0000000000758504	str	x8, [sp, #0xb0]
0000000000758508	str	q0, [sp, #0xa0]
000000000075850c	stp	xzr, xzr, [x0, #0x8]
0000000000758510	str	xzr, [x0]
0000000000758514	ldr	w2, [x20, #0x38]
0000000000758518	add	x23, sp, #0x18
000000000075851c	add	x8, sp, #0x18
0000000000758520	mov	x1, x19
0000000000758524	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000758528	ldrb	w8, [sp, #0x2f]
000000000075852c	sxtb	w9, w8
0000000000758530	ldp	x10, x11, [sp, #0x18]
0000000000758534	cmp	w9, #0x0
0000000000758538	csel	x1, x10, x23, lt
000000000075853c	csel	x2, x11, x8, lt
0000000000758540	add	x0, sp, #0xa0
0000000000758544	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000758548	ldr	q0, [x0]
000000000075854c	ldr	x8, [x0, #0x10]
0000000000758550	stur	x8, [x29, #-0x80]
0000000000758554	stur	q0, [x29, #-0x90]
0000000000758558	stp	xzr, xzr, [x0, #0x8]
000000000075855c	str	xzr, [x0]
0000000000758560	sub	x0, x29, #0x90
0000000000758564	mov	x1, x22
0000000000758568	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000075856c	ldr	q0, [x0]
0000000000758570	ldr	x8, [x0, #0x10]
0000000000758574	stur	x8, [x29, #-0x60]
0000000000758578	stur	q0, [x29, #-0x70]
000000000075857c	stp	xzr, xzr, [x0, #0x8]
0000000000758580	str	xzr, [x0]
0000000000758584	ldr	w2, [x20, #0x34]
0000000000758588	mov	x22, sp
000000000075858c	mov	x8, sp
0000000000758590	mov	x1, x19
0000000000758594	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000758598	ldrb	w8, [sp, #0x17]
000000000075859c	sxtb	w9, w8
00000000007585a0	ldp	x10, x11, [sp]
00000000007585a4	cmp	w9, #0x0
00000000007585a8	csel	x1, x10, x22, lt
00000000007585ac	csel	x2, x11, x8, lt
00000000007585b0	sub	x0, x29, #0x70
00000000007585b4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007585b8	ldr	q0, [x0]
00000000007585bc	ldr	x8, [x0, #0x10]
00000000007585c0	stur	x8, [x29, #-0x40]
00000000007585c4	stur	q0, [x29, #-0x50]
00000000007585c8	stp	xzr, xzr, [x0, #0x8]
00000000007585cc	str	xzr, [x0]
00000000007585d0	ldrsb	w8, [sp, #0x17]
00000000007585d4	tbz	w8, #0x1f, 0x7585e0
00000000007585d8	ldr	x0, [sp]
00000000007585dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007585e0	ldursb	w8, [x29, #-0x59]
00000000007585e4	tbz	w8, #0x1f, 0x7585f0
00000000007585e8	ldur	x0, [x29, #-0x70]
00000000007585ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007585f0	ldursb	w8, [x29, #-0x79]
00000000007585f4	tbz	w8, #0x1f, 0x758600
00000000007585f8	ldur	x0, [x29, #-0x90]
00000000007585fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758600	ldrsb	w8, [sp, #0x2f]
0000000000758604	tbz	w8, #0x1f, 0x758610
0000000000758608	ldr	x0, [sp, #0x18]
000000000075860c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758610	ldrsb	w8, [sp, #0xb7]
0000000000758614	tbz	w8, #0x1f, 0x758620
0000000000758618	ldr	x0, [sp, #0xa0]
000000000075861c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758620	ldrsb	w8, [sp, #0x97]
0000000000758624	tbz	w8, #0x1f, 0x758630
0000000000758628	ldr	x0, [sp, #0x80]
000000000075862c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758630	ldrsb	w8, [sp, #0x47]
0000000000758634	tbz	w8, #0x1f, 0x758640
0000000000758638	ldr	x0, [sp, #0x30]
000000000075863c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758640	ldrsb	w8, [sp, #0x77]
0000000000758644	tbz	w8, #0x1f, 0x758650
0000000000758648	ldr	x0, [sp, #0x60]
000000000075864c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758650	ldrsb	w8, [sp, #0x5f]
0000000000758654	tbz	w8, #0x1f, 0x758660
0000000000758658	ldr	x0, [sp, #0x48]
000000000075865c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758660	sub	x2, x29, #0x50
0000000000758664	mov	x8, x21
0000000000758668	mov	x0, x20
000000000075866c	mov	x1, x19
0000000000758670	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000758674	ldursb	w8, [x29, #-0x39]
0000000000758678	tbz	w8, #0x1f, 0x758684
000000000075867c	ldur	x0, [x29, #-0x50]
0000000000758680	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758684	ldp	x29, x30, [sp, #0x150]
0000000000758688	ldp	x20, x19, [sp, #0x140]
000000000075868c	ldp	x22, x21, [sp, #0x130]
0000000000758690	ldp	x24, x23, [sp, #0x120]
0000000000758694	add	sp, sp, #0x160
0000000000758698	ret
000000000075869c	mov	x19, x0
00000000007586a0	ldursb	w8, [x29, #-0x39]
00000000007586a4	tbz	w8, #0x1f, 0x758784
00000000007586a8	ldur	x0, [x29, #-0x50]
00000000007586ac	b	0x758780
00000000007586b0	mov	x19, x0
00000000007586b4	ldrsb	w8, [sp, #0x17]
00000000007586b8	tbz	w8, #0x1f, 0x7586cc
00000000007586bc	ldr	x0, [sp]
00000000007586c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007586c4	b	0x7586cc
00000000007586c8	mov	x19, x0
00000000007586cc	ldursb	w8, [x29, #-0x59]
00000000007586d0	tbz	w8, #0x1f, 0x7586e4
00000000007586d4	ldur	x0, [x29, #-0x70]
00000000007586d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007586dc	b	0x7586e4
00000000007586e0	mov	x19, x0
00000000007586e4	ldursb	w8, [x29, #-0x79]
00000000007586e8	tbz	w8, #0x1f, 0x7586fc
00000000007586ec	ldur	x0, [x29, #-0x90]
00000000007586f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007586f4	b	0x7586fc
00000000007586f8	mov	x19, x0
00000000007586fc	ldrsb	w8, [sp, #0x2f]
0000000000758700	tbz	w8, #0x1f, 0x758714
0000000000758704	ldr	x0, [sp, #0x18]
0000000000758708	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075870c	b	0x758714
0000000000758710	mov	x19, x0
0000000000758714	ldrsb	w8, [sp, #0xb7]
0000000000758718	tbz	w8, #0x1f, 0x75872c
000000000075871c	ldr	x0, [sp, #0xa0]
0000000000758720	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758724	b	0x75872c
0000000000758728	mov	x19, x0
000000000075872c	ldrsb	w8, [sp, #0x97]
0000000000758730	tbz	w8, #0x1f, 0x758744
0000000000758734	ldr	x0, [sp, #0x80]
0000000000758738	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075873c	b	0x758744
0000000000758740	mov	x19, x0
0000000000758744	ldrsb	w8, [sp, #0x47]
0000000000758748	tbz	w8, #0x1f, 0x75875c
000000000075874c	ldr	x0, [sp, #0x30]
0000000000758750	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758754	b	0x75875c
0000000000758758	mov	x19, x0
000000000075875c	ldrsb	w8, [sp, #0x77]
0000000000758760	tbz	w8, #0x1f, 0x758774
0000000000758764	ldr	x0, [sp, #0x60]
0000000000758768	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075876c	b	0x758774
0000000000758770	mov	x19, x0
0000000000758774	ldrsb	w8, [sp, #0x5f]
0000000000758778	tbz	w8, #0x1f, 0x758784
000000000075877c	ldr	x0, [sp, #0x48]
0000000000758780	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758784	mov	x0, x19
0000000000758788	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchRect::MDLSketchRect(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13MDLSketchRectC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000000a2084	sub	sp, sp, #0x140
00000000000a2088	stp	x22, x21, [sp, #0x110]
00000000000a208c	stp	x20, x19, [sp, #0x120]
00000000000a2090	stp	x29, x30, [sp, #0x130]
00000000000a2094	add	x29, sp, #0x130
00000000000a2098	mov	x19, x0
00000000000a209c	str	w1, [x0, #0x8]
00000000000a20a0	stp	xzr, xzr, [x0, #0x18]
00000000000a20a4	str	xzr, [x0, #0x10]
00000000000a20a8	str	wzr, [x0, #0x28]
00000000000a20ac	adrp	x8, 2357 ; 0x9d7000
00000000000a20b0	add	x8, x8, #0xb58
00000000000a20b4	add	x8, x8, #0x10
00000000000a20b8	str	x8, [x0]
00000000000a20bc	mov	x0, sp
00000000000a20c0	mov	x1, x2
00000000000a20c4	mov	w2, #0x8
00000000000a20c8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a20cc	mov	x1, sp
00000000000a20d0	mov	x0, x19
00000000000a20d4	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a20d8	str	w0, [x19, #0x30]
00000000000a20dc	mov	x1, sp
00000000000a20e0	mov	x0, x19
00000000000a20e4	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a20e8	str	w0, [x19, #0x2c]
00000000000a20ec	mov	x1, sp
00000000000a20f0	mov	x0, x19
00000000000a20f4	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a20f8	str	w0, [x19, #0x38]
00000000000a20fc	mov	x20, sp
00000000000a2100	mov	x1, sp
00000000000a2104	mov	x0, x19
00000000000a2108	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a210c	str	w0, [x19, #0x34]
00000000000a2110	adrp	x21, 2306 ; 0x9a4000
00000000000a2114	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a2118	ldr	x8, [x21]
00000000000a211c	str	x8, [sp]
00000000000a2120	ldr	x9, [x21, #0x18]
00000000000a2124	ldur	x8, [x8, #-0x18]
00000000000a2128	str	x9, [x20, x8]
00000000000a212c	add	x20, x20, #0x10
00000000000a2130	adrp	x8, 2358 ; 0x9d8000
00000000000a2134	add	x8, x8, #0x750
00000000000a2138	add	x8, x8, #0x10
00000000000a213c	str	x8, [sp, #0x10]
00000000000a2140	ldrsb	w8, [sp, #0x67]
00000000000a2144	tbz	w8, #0x1f, 0xa2150
00000000000a2148	ldr	x0, [sp, #0x50]
00000000000a214c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2150	mov	x0, x20
00000000000a2154	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a2158	add	x1, x21, #0x8
00000000000a215c	mov	x20, sp
00000000000a2160	mov	x0, sp
00000000000a2164	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a2168	add	x0, x20, #0x78
00000000000a216c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a2170	mov	x0, x19
00000000000a2174	ldp	x29, x30, [sp, #0x130]
00000000000a2178	ldp	x20, x19, [sp, #0x120]
00000000000a217c	ldp	x22, x21, [sp, #0x110]
00000000000a2180	add	sp, sp, #0x140
00000000000a2184	ret
00000000000a2188	mov	x20, x0
00000000000a218c	b	0xa219c
00000000000a2190	mov	x20, x0
00000000000a2194	mov	x0, sp
00000000000a2198	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a219c	mov	x0, x19
00000000000a21a0	bl	__ZN12MDLSketchObjD2Ev
00000000000a21a4	mov	x0, x20
00000000000a21a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchRect::MDLSketchRect(MDLSketchID, CDXRectangle const&)`

- **符号原名**：`__ZN13MDLSketchRectC2E11MDLSketchIDRK12CDXRectangle`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000000a2220	stp	xzr, xzr, [x0, #0x18]
00000000000a2224	str	xzr, [x0, #0x10]
00000000000a2228	str	wzr, [x0, #0x28]
00000000000a222c	ldp	w8, w9, [x2]
00000000000a2230	ldp	w10, w11, [x2, #0x8]
00000000000a2234	cmp	w9, w11
00000000000a2238	csel	w12, w9, w11, lt
00000000000a223c	csel	w9, w9, w11, gt
00000000000a2240	cmp	w8, w10
00000000000a2244	csel	w11, w8, w10, lt
00000000000a2248	add	w11, w11, w11, lsl #2
00000000000a224c	mov	w13, #0xffff
00000000000a2250	csel	w8, w8, w10, gt
00000000000a2254	add	w10, w13, w11, lsl #1
00000000000a2258	add	w12, w12, w12, lsl #2
00000000000a225c	lsl	w11, w11, #1
00000000000a2260	cmp	w11, #0x0
00000000000a2264	csel	w10, w10, w11, lt
00000000000a2268	asr	w10, w10, #16
00000000000a226c	str	w1, [x0, #0x8]
00000000000a2270	adrp	x11, 2357 ; 0x9d7000
00000000000a2274	add	x11, x11, #0xb58
00000000000a2278	lsl	w14, w12, #1
00000000000a227c	add	x11, x11, #0x10
00000000000a2280	str	x11, [x0]
00000000000a2284	add	w11, w13, w12, lsl #1
00000000000a2288	cmp	w14, #0x0
00000000000a228c	csel	w11, w11, w14, lt
00000000000a2290	asr	w11, w11, #16
00000000000a2294	stp	w10, w11, [x0, #0x2c]
00000000000a2298	add	w8, w8, w8, lsl #2
00000000000a229c	lsl	w10, w8, #1
00000000000a22a0	add	w8, w13, w8, lsl #1
00000000000a22a4	cmp	w10, #0x0
00000000000a22a8	csel	w8, w8, w10, lt
00000000000a22ac	asr	w8, w8, #16
00000000000a22b0	add	w9, w9, w9, lsl #2
00000000000a22b4	lsl	w10, w9, #1
00000000000a22b8	add	w9, w13, w9, lsl #1
00000000000a22bc	cmp	w10, #0x0
00000000000a22c0	csel	w9, w9, w10, lt
00000000000a22c4	asr	w9, w9, #16
00000000000a22c8	stp	w8, w9, [x0, #0x34]
00000000000a22cc	ret
```

### `MDLSketchRect::MDLSketchRect(MDLSketchID, CDXRectangle const&)`

- **符号原名**：`__ZN13MDLSketchRectC1E11MDLSketchIDRK12CDXRectangle`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000000a22d0	stp	xzr, xzr, [x0, #0x18]
00000000000a22d4	str	xzr, [x0, #0x10]
00000000000a22d8	str	wzr, [x0, #0x28]
00000000000a22dc	ldp	w8, w9, [x2]
00000000000a22e0	ldp	w10, w11, [x2, #0x8]
00000000000a22e4	cmp	w9, w11
00000000000a22e8	csel	w12, w9, w11, lt
00000000000a22ec	csel	w9, w9, w11, gt
00000000000a22f0	cmp	w8, w10
00000000000a22f4	csel	w11, w8, w10, lt
00000000000a22f8	add	w11, w11, w11, lsl #2
00000000000a22fc	mov	w13, #0xffff
00000000000a2300	csel	w8, w8, w10, gt
00000000000a2304	add	w10, w13, w11, lsl #1
00000000000a2308	add	w12, w12, w12, lsl #2
00000000000a230c	lsl	w11, w11, #1
00000000000a2310	cmp	w11, #0x0
00000000000a2314	csel	w10, w10, w11, lt
00000000000a2318	asr	w10, w10, #16
00000000000a231c	str	w1, [x0, #0x8]
00000000000a2320	adrp	x11, 2357 ; 0x9d7000
00000000000a2324	add	x11, x11, #0xb58
00000000000a2328	lsl	w14, w12, #1
00000000000a232c	add	x11, x11, #0x10
00000000000a2330	str	x11, [x0]
00000000000a2334	add	w11, w13, w12, lsl #1
00000000000a2338	cmp	w14, #0x0
00000000000a233c	csel	w11, w11, w14, lt
00000000000a2340	asr	w11, w11, #16
00000000000a2344	stp	w10, w11, [x0, #0x2c]
00000000000a2348	add	w8, w8, w8, lsl #2
00000000000a234c	lsl	w10, w8, #1
00000000000a2350	add	w8, w13, w8, lsl #1
00000000000a2354	cmp	w10, #0x0
00000000000a2358	csel	w8, w8, w10, lt
00000000000a235c	asr	w8, w8, #16
00000000000a2360	add	w9, w9, w9, lsl #2
00000000000a2364	lsl	w10, w9, #1
00000000000a2368	add	w9, w13, w9, lsl #1
00000000000a236c	cmp	w10, #0x0
00000000000a2370	csel	w9, w9, w10, lt
00000000000a2374	asr	w9, w9, #16
00000000000a2378	stp	w8, w9, [x0, #0x34]
00000000000a237c	ret
```

### `MDLSketchRect::AsCDXRect() const`

- **符号原名**：`__ZNK13MDLSketchRect9AsCDXRectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000000a21b0	ldp	w8, w9, [x0, #0x2c]
00000000000a21b4	lsl	w8, w8, #16
00000000000a21b8	mov	w10, #0x6667
00000000000a21bc	movk	w10, #0x6666, lsl #16
00000000000a21c0	smull	x8, w8, w10
00000000000a21c4	lsr	x11, x8, #32
00000000000a21c8	lsr	x8, x8, #63
00000000000a21cc	add	w8, w8, w11, asr #2
00000000000a21d0	lsl	w9, w9, #16
00000000000a21d4	smull	x9, w9, w10
00000000000a21d8	lsr	x11, x9, #32
00000000000a21dc	lsr	x9, x9, #63
00000000000a21e0	add	w9, w9, w11, asr #2
00000000000a21e4	ldp	w11, w12, [x0, #0x34]
00000000000a21e8	lsl	w11, w11, #16
00000000000a21ec	smull	x11, w11, w10
00000000000a21f0	lsr	x13, x11, #32
00000000000a21f4	lsr	x11, x11, #63
00000000000a21f8	add	w1, w11, w13, asr #2
00000000000a21fc	lsl	w11, w12, #16
00000000000a2200	smull	x10, w11, w10
00000000000a2204	lsr	x11, x10, #32
00000000000a2208	lsr	x10, x10, #63
00000000000a220c	add	w10, w10, w11, asr #2
00000000000a2210	bfi	x8, x9, #32, #32
00000000000a2214	bfi	x1, x10, #32, #32
00000000000a2218	mov	x0, x8
00000000000a221c	ret
```

### `MDLSketchRect::Offset(double, double)`

- **符号原名**：`__ZN13MDLSketchRect6OffsetEdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000000a3bc8	ldur	q2, [x0, #0x2c]
00000000000a3bcc	sshll2.2d	v3, v2, #0x0
00000000000a3bd0	scvtf.2d	v3, v3
00000000000a3bd4	sshll.2d	v2, v2, #0x0
00000000000a3bd8	scvtf.2d	v2, v2
00000000000a3bdc	mov.d	v1[1], v0[0]
00000000000a3be0	fadd.2d	v0, v1, v2
00000000000a3be4	fadd.2d	v1, v1, v3
00000000000a3be8	fcvtzs.2d	v1, v1
00000000000a3bec	fcvtzs.2d	v0, v0
00000000000a3bf0	uzp1.4s	v0, v0, v1
00000000000a3bf4	stur	q0, [x0, #0x2c]
00000000000a3bf8	ret
```

### `MDLSketchRect::~MDLSketchRect()`

- **符号原名**：`__ZN13MDLSketchRectD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000007594c0	stp	x29, x30, [sp, #-0x10]!
00000000007594c4	mov	x29, sp
00000000007594c8	bl	__ZN12MDLSketchObjD2Ev
00000000007594cc	ldp	x29, x30, [sp], #0x10
00000000007594d0	b	0x889280 ; symbol stub for: __ZdlPv
```


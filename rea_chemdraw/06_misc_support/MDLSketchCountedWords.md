# 类反汇编规范：`MDLSketchCountedWords`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchCountedWords::MDLSketchCountedWords(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 130 | Complex |
| `MDLSketchCountedWords::MDLSketchCountedWords(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchCountedWords::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 93 | Complex |
| `MDLSketchCountedWords::~MDLSketchCountedWords()` | 15 | Medium |
| `MDLSketchCountedWords::~MDLSketchCountedWords()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchCountedWords::MDLSketchCountedWords(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21MDLSketchCountedWordsC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：130 行

```asm
00000000000a17d8	sub	sp, sp, #0x170
00000000000a17dc	stp	x28, x27, [sp, #0x110]
00000000000a17e0	stp	x26, x25, [sp, #0x120]
00000000000a17e4	stp	x24, x23, [sp, #0x130]
00000000000a17e8	stp	x22, x21, [sp, #0x140]
00000000000a17ec	stp	x20, x19, [sp, #0x150]
00000000000a17f0	stp	x29, x30, [sp, #0x160]
00000000000a17f4	add	x29, sp, #0x160
00000000000a17f8	mov	x19, x0
00000000000a17fc	str	w1, [x0, #0x8]
00000000000a1800	stp	xzr, xzr, [x0, #0x18]
00000000000a1804	str	xzr, [x0, #0x10]
00000000000a1808	str	wzr, [x0, #0x28]
00000000000a180c	adrp	x8, 2358 ; 0x9d7000
00000000000a1810	add	x8, x8, #0x720
00000000000a1814	add	x8, x8, #0x10
00000000000a1818	str	x8, [x0]
00000000000a181c	mov	x20, x0
00000000000a1820	str	xzr, [x20, #0x30]!
00000000000a1824	stp	xzr, xzr, [x0, #0x38]
00000000000a1828	mov	x0, sp
00000000000a182c	mov	x1, x2
00000000000a1830	mov	w2, #0x8
00000000000a1834	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a1838	mov	x1, sp
00000000000a183c	mov	x0, x19
00000000000a1840	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1844	mov	x21, x0
00000000000a1848	cmp	w0, #0x1
00000000000a184c	b.lt	0xa1914
00000000000a1850	mov	w24, #0x0
00000000000a1854	add	x22, x19, #0x40
00000000000a1858	mov	x25, #0x7ffffffffffffffc
00000000000a185c	mov	x26, #0x3fffffffffffffff
00000000000a1860	mov	x1, sp
00000000000a1864	mov	x0, x19
00000000000a1868	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a186c	mov	x23, x0
00000000000a1870	ldp	x9, x8, [x19, #0x38]
00000000000a1874	cmp	x9, x8
00000000000a1878	b.hs	0xa1888
00000000000a187c	str	w23, [x9], #0x4
00000000000a1880	str	x9, [x19, #0x38]
00000000000a1884	b	0xa1908
00000000000a1888	ldr	x0, [x20]
00000000000a188c	sub	x10, x9, x0
00000000000a1890	asr	x27, x10, #2
00000000000a1894	add	x10, x27, #0x1
00000000000a1898	lsr	x11, x10, #62
00000000000a189c	cbnz	x11, 0xa1998
00000000000a18a0	sub	x8, x8, x0
00000000000a18a4	asr	x11, x8, #1
00000000000a18a8	cmp	x11, x10
00000000000a18ac	csel	x10, x11, x10, hi
00000000000a18b0	cmp	x8, x25
00000000000a18b4	csel	x1, x10, x26, lo
00000000000a18b8	cbz	x1, 0xa18d0
00000000000a18bc	mov	x0, x22
00000000000a18c0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a18c4	mov	x8, x0
00000000000a18c8	ldp	x0, x9, [x19, #0x30]
00000000000a18cc	b	0xa18d4
00000000000a18d0	mov	x8, #0x0
00000000000a18d4	add	x10, x8, x27, lsl #2
00000000000a18d8	mov	x11, x10
00000000000a18dc	str	w23, [x11], #0x4
00000000000a18e0	cmp	x9, x0
00000000000a18e4	b.eq	0xa18f4
00000000000a18e8	ldr	w12, [x9, #-0x4]!
00000000000a18ec	str	w12, [x10, #-0x4]!
00000000000a18f0	b	0xa18e0
00000000000a18f4	add	x8, x8, x1, lsl #2
00000000000a18f8	stp	x10, x11, [x19, #0x30]
00000000000a18fc	str	x8, [x19, #0x40]
00000000000a1900	cbz	x0, 0xa1908
00000000000a1904	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1908	add	w24, w24, #0x1
00000000000a190c	cmp	w24, w21
00000000000a1910	b.ne	0xa1860
00000000000a1914	adrp	x21, 2307 ; 0x9a4000
00000000000a1918	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a191c	ldr	x8, [x21]
00000000000a1920	str	x8, [sp]
00000000000a1924	ldr	x9, [x21, #0x18]
00000000000a1928	ldur	x8, [x8, #-0x18]
00000000000a192c	mov	x22, sp
00000000000a1930	str	x9, [x22, x8]
00000000000a1934	add	x20, x22, #0x10
00000000000a1938	adrp	x8, 2359 ; 0x9d8000
00000000000a193c	add	x8, x8, #0x750
00000000000a1940	add	x8, x8, #0x10
00000000000a1944	str	x8, [sp, #0x10]
00000000000a1948	ldrsb	w8, [sp, #0x67]
00000000000a194c	tbz	w8, #0x1f, 0xa1958
00000000000a1950	ldr	x0, [sp, #0x50]
00000000000a1954	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1958	mov	x0, x20
00000000000a195c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a1960	add	x1, x21, #0x8
00000000000a1964	mov	x0, sp
00000000000a1968	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a196c	add	x0, x22, #0x78
00000000000a1970	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a1974	mov	x0, x19
00000000000a1978	ldp	x29, x30, [sp, #0x160]
00000000000a197c	ldp	x20, x19, [sp, #0x150]
00000000000a1980	ldp	x22, x21, [sp, #0x140]
00000000000a1984	ldp	x24, x23, [sp, #0x130]
00000000000a1988	ldp	x26, x25, [sp, #0x120]
00000000000a198c	ldp	x28, x27, [sp, #0x110]
00000000000a1990	add	sp, sp, #0x170
00000000000a1994	ret
00000000000a1998	mov	x0, x20
00000000000a199c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000a19a0	brk	#0x1
00000000000a19a4	b	0xa19b4
00000000000a19a8	mov	x21, x0
00000000000a19ac	b	0xa19c0
00000000000a19b0	b	0xa19b4
00000000000a19b4	mov	x21, x0
00000000000a19b8	mov	x0, sp
00000000000a19bc	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a19c0	ldr	x0, [x20]
00000000000a19c4	cbz	x0, 0xa19d0
00000000000a19c8	str	x0, [x19, #0x38]
00000000000a19cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a19d0	mov	x0, x19
00000000000a19d4	bl	__ZN12MDLSketchObjD2Ev
00000000000a19d8	mov	x0, x21
00000000000a19dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchCountedWords::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK21MDLSketchCountedWords5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
00000000007538a8	sub	sp, sp, #0x90
00000000007538ac	stp	x24, x23, [sp, #0x50]
00000000007538b0	stp	x22, x21, [sp, #0x60]
00000000007538b4	stp	x20, x19, [sp, #0x70]
00000000007538b8	stp	x29, x30, [sp, #0x80]
00000000007538bc	add	x29, sp, #0x80
00000000007538c0	mov	x19, x1
00000000007538c4	mov	x20, x0
00000000007538c8	mov	x21, x8
00000000007538cc	ldp	x9, x8, [x0, #0x30]
00000000007538d0	sub	x8, x8, x9
00000000007538d4	lsr	x2, x8, #2
00000000007538d8	add	x8, sp, #0x38
00000000007538dc	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
00000000007538e0	ldp	x23, x8, [x20, #0x30]
00000000007538e4	cmp	x23, x8
00000000007538e8	b.eq	0x753990
00000000007538ec	adrp	x8, 450 ; 0x915000
00000000007538f0	add	x8, x8, #0x2f9 ; literal pool for: ""
00000000007538f4	adrp	x9, 450 ; 0x915000
00000000007538f8	add	x9, x9, #0x6c1 ; literal pool for: " "
00000000007538fc	cmp	w19, #0x2
0000000000753900	csel	x22, x9, x8, eq
0000000000753904	add	x24, sp, #0x20
0000000000753908	ldr	w2, [x23]
000000000075390c	add	x8, sp, #0x8
0000000000753910	mov	x1, x19
0000000000753914	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000753918	add	x0, sp, #0x8
000000000075391c	mov	x1, #0x0
0000000000753920	mov	x2, x22
0000000000753924	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000753928	ldr	q0, [x0]
000000000075392c	ldr	x8, [x0, #0x10]
0000000000753930	str	x8, [sp, #0x30]
0000000000753934	str	q0, [sp, #0x20]
0000000000753938	stp	xzr, xzr, [x0, #0x8]
000000000075393c	str	xzr, [x0]
0000000000753940	ldrb	w8, [sp, #0x37]
0000000000753944	sxtb	w9, w8
0000000000753948	ldp	x10, x11, [sp, #0x20]
000000000075394c	cmp	w9, #0x0
0000000000753950	csel	x1, x10, x24, lt
0000000000753954	csel	x2, x11, x8, lt
0000000000753958	add	x0, sp, #0x38
000000000075395c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000753960	ldrsb	w8, [sp, #0x37]
0000000000753964	tbz	w8, #0x1f, 0x753970
0000000000753968	ldr	x0, [sp, #0x20]
000000000075396c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753970	ldrsb	w8, [sp, #0x1f]
0000000000753974	tbz	w8, #0x1f, 0x753980
0000000000753978	ldr	x0, [sp, #0x8]
000000000075397c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753980	add	x23, x23, #0x4
0000000000753984	ldr	x8, [x20, #0x38]
0000000000753988	cmp	x23, x8
000000000075398c	b.ne	0x753908
0000000000753990	add	x2, sp, #0x38
0000000000753994	mov	x8, x21
0000000000753998	mov	x0, x20
000000000075399c	mov	x1, x19
00000000007539a0	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000007539a4	ldrsb	w8, [sp, #0x4f]
00000000007539a8	tbz	w8, #0x1f, 0x7539b4
00000000007539ac	ldr	x0, [sp, #0x38]
00000000007539b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007539b4	ldp	x29, x30, [sp, #0x80]
00000000007539b8	ldp	x20, x19, [sp, #0x70]
00000000007539bc	ldp	x22, x21, [sp, #0x60]
00000000007539c0	ldp	x24, x23, [sp, #0x50]
00000000007539c4	add	sp, sp, #0x90
00000000007539c8	ret
00000000007539cc	b	0x753a00
00000000007539d0	mov	x19, x0
00000000007539d4	ldrsb	w8, [sp, #0x37]
00000000007539d8	tbz	w8, #0x1f, 0x7539ec
00000000007539dc	ldr	x0, [sp, #0x20]
00000000007539e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007539e4	b	0x7539ec
00000000007539e8	mov	x19, x0
00000000007539ec	ldrsb	w8, [sp, #0x1f]
00000000007539f0	tbz	w8, #0x1f, 0x753a04
00000000007539f4	ldr	x0, [sp, #0x8]
00000000007539f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007539fc	b	0x753a04
0000000000753a00	mov	x19, x0
0000000000753a04	ldrsb	w8, [sp, #0x4f]
0000000000753a08	tbz	w8, #0x1f, 0x753a14
0000000000753a0c	ldr	x0, [sp, #0x38]
0000000000753a10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753a14	mov	x0, x19
0000000000753a18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchCountedWords::~MDLSketchCountedWords()`

- **符号原名**：`__ZN21MDLSketchCountedWordsD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000758f94	stp	x20, x19, [sp, #-0x20]!
0000000000758f98	stp	x29, x30, [sp, #0x10]
0000000000758f9c	add	x29, sp, #0x10
0000000000758fa0	mov	x19, x0
0000000000758fa4	adrp	x8, 639 ; 0x9d7000
0000000000758fa8	add	x8, x8, #0x730
0000000000758fac	str	x8, [x0]
0000000000758fb0	ldr	x0, [x0, #0x30]
0000000000758fb4	cbz	x0, 0x758fc0
0000000000758fb8	str	x0, [x19, #0x38]
0000000000758fbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758fc0	mov	x0, x19
0000000000758fc4	bl	__ZN12MDLSketchObjD2Ev
0000000000758fc8	ldp	x29, x30, [sp, #0x10]
0000000000758fcc	ldp	x20, x19, [sp], #0x20
0000000000758fd0	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MDLSketchCountedWords::~MDLSketchCountedWords()`

- **符号原名**：`__ZN21MDLSketchCountedWordsD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000758f58	stp	x20, x19, [sp, #-0x20]!
0000000000758f5c	stp	x29, x30, [sp, #0x10]
0000000000758f60	add	x29, sp, #0x10
0000000000758f64	mov	x19, x0
0000000000758f68	adrp	x8, 639 ; 0x9d7000
0000000000758f6c	add	x8, x8, #0x730
0000000000758f70	str	x8, [x0]
0000000000758f74	ldr	x0, [x0, #0x30]
0000000000758f78	cbz	x0, 0x758f84
0000000000758f7c	str	x0, [x19, #0x38]
0000000000758f80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758f84	mov	x0, x19
0000000000758f88	ldp	x29, x30, [sp, #0x10]
0000000000758f8c	ldp	x20, x19, [sp], #0x20
0000000000758f90	b	__ZN12MDLSketchObjD2Ev
```


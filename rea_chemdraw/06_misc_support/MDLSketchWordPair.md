# 类反汇编规范：`MDLSketchWordPair`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchWordPair::MDLSketchWordPair(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 66 | Complex |
| `MDLSketchWordPair::MDLSketchWordPair(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchWordPair::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 94 | Complex |
| `MDLSketchWordPair::~MDLSketchWordPair()` | 1 | Trivial/Inline |
| `MDLSketchWordPair::~MDLSketchWordPair()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchWordPair::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17MDLSketchWordPair5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：94 行

```asm
0000000000753730	sub	sp, sp, #0xa0
0000000000753734	stp	x22, x21, [sp, #0x70]
0000000000753738	stp	x20, x19, [sp, #0x80]
000000000075373c	stp	x29, x30, [sp, #0x90]
0000000000753740	add	x29, sp, #0x90
0000000000753744	mov	x19, x1
0000000000753748	mov	x20, x0
000000000075374c	mov	x21, x8
0000000000753750	ldr	w2, [x0, #0x2c]
0000000000753754	add	x8, sp, #0x18
0000000000753758	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
000000000075375c	adrp	x8, 450 ; 0x915000
0000000000753760	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000753764	adrp	x9, 450 ; 0x915000
0000000000753768	add	x9, x9, #0x6c1 ; literal pool for: " "
000000000075376c	cmp	w19, #0x2
0000000000753770	csel	x1, x9, x8, eq
0000000000753774	add	x0, sp, #0x18
0000000000753778	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000075377c	ldr	q0, [x0]
0000000000753780	ldr	x8, [x0, #0x10]
0000000000753784	str	x8, [sp, #0x40]
0000000000753788	str	q0, [sp, #0x30]
000000000075378c	stp	xzr, xzr, [x0, #0x8]
0000000000753790	str	xzr, [x0]
0000000000753794	ldr	w2, [x20, #0x30]
0000000000753798	mov	x22, sp
000000000075379c	mov	x8, sp
00000000007537a0	mov	x1, x19
00000000007537a4	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
00000000007537a8	ldrb	w8, [sp, #0x17]
00000000007537ac	sxtb	w9, w8
00000000007537b0	ldp	x10, x11, [sp]
00000000007537b4	cmp	w9, #0x0
00000000007537b8	csel	x1, x10, x22, lt
00000000007537bc	csel	x2, x11, x8, lt
00000000007537c0	add	x0, sp, #0x30
00000000007537c4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007537c8	ldr	q0, [x0]
00000000007537cc	ldr	x8, [x0, #0x10]
00000000007537d0	stur	x8, [x29, #-0x30]
00000000007537d4	stur	q0, [x29, #-0x40]
00000000007537d8	stp	xzr, xzr, [x0, #0x8]
00000000007537dc	str	xzr, [x0]
00000000007537e0	ldrsb	w8, [sp, #0x17]
00000000007537e4	tbz	w8, #0x1f, 0x7537f0
00000000007537e8	ldr	x0, [sp]
00000000007537ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007537f0	ldrsb	w8, [sp, #0x47]
00000000007537f4	tbz	w8, #0x1f, 0x753800
00000000007537f8	ldr	x0, [sp, #0x30]
00000000007537fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753800	ldrsb	w8, [sp, #0x2f]
0000000000753804	tbz	w8, #0x1f, 0x753810
0000000000753808	ldr	x0, [sp, #0x18]
000000000075380c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753810	sub	x2, x29, #0x40
0000000000753814	mov	x8, x21
0000000000753818	mov	x0, x20
000000000075381c	mov	x1, x19
0000000000753820	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000753824	ldursb	w8, [x29, #-0x29]
0000000000753828	tbz	w8, #0x1f, 0x753834
000000000075382c	ldur	x0, [x29, #-0x40]
0000000000753830	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753834	ldp	x29, x30, [sp, #0x90]
0000000000753838	ldp	x20, x19, [sp, #0x80]
000000000075383c	ldp	x22, x21, [sp, #0x70]
0000000000753840	add	sp, sp, #0xa0
0000000000753844	ret
0000000000753848	mov	x19, x0
000000000075384c	ldursb	w8, [x29, #-0x29]
0000000000753850	tbz	w8, #0x1f, 0x7538a0
0000000000753854	ldur	x0, [x29, #-0x40]
0000000000753858	b	0x75389c
000000000075385c	mov	x19, x0
0000000000753860	ldrsb	w8, [sp, #0x17]
0000000000753864	tbz	w8, #0x1f, 0x753878
0000000000753868	ldr	x0, [sp]
000000000075386c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753870	b	0x753878
0000000000753874	mov	x19, x0
0000000000753878	ldrsb	w8, [sp, #0x47]
000000000075387c	tbz	w8, #0x1f, 0x753890
0000000000753880	ldr	x0, [sp, #0x30]
0000000000753884	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753888	b	0x753890
000000000075388c	mov	x19, x0
0000000000753890	ldrsb	w8, [sp, #0x2f]
0000000000753894	tbz	w8, #0x1f, 0x7538a0
0000000000753898	ldr	x0, [sp, #0x18]
000000000075389c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007538a0	mov	x0, x19
00000000007538a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchWordPair::MDLSketchWordPair(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17MDLSketchWordPairC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000000a16cc	sub	sp, sp, #0x140
00000000000a16d0	stp	x22, x21, [sp, #0x110]
00000000000a16d4	stp	x20, x19, [sp, #0x120]
00000000000a16d8	stp	x29, x30, [sp, #0x130]
00000000000a16dc	add	x29, sp, #0x130
00000000000a16e0	mov	x19, x0
00000000000a16e4	str	w1, [x0, #0x8]
00000000000a16e8	stp	xzr, xzr, [x0, #0x18]
00000000000a16ec	str	xzr, [x0, #0x10]
00000000000a16f0	str	wzr, [x0, #0x28]
00000000000a16f4	adrp	x8, 2358 ; 0x9d7000
00000000000a16f8	add	x8, x8, #0x6d8
00000000000a16fc	add	x8, x8, #0x10
00000000000a1700	str	x8, [x0]
00000000000a1704	mov	x0, sp
00000000000a1708	mov	x1, x2
00000000000a170c	mov	w2, #0x8
00000000000a1710	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a1714	mov	x1, sp
00000000000a1718	mov	x0, x19
00000000000a171c	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1720	str	w0, [x19, #0x2c]
00000000000a1724	mov	x20, sp
00000000000a1728	mov	x1, sp
00000000000a172c	mov	x0, x19
00000000000a1730	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1734	str	w0, [x19, #0x30]
00000000000a1738	adrp	x21, 2307 ; 0x9a4000
00000000000a173c	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a1740	ldr	x8, [x21]
00000000000a1744	str	x8, [sp]
00000000000a1748	ldr	x9, [x21, #0x18]
00000000000a174c	ldur	x8, [x8, #-0x18]
00000000000a1750	str	x9, [x20, x8]
00000000000a1754	add	x20, x20, #0x10
00000000000a1758	adrp	x8, 2359 ; 0x9d8000
00000000000a175c	add	x8, x8, #0x750
00000000000a1760	add	x8, x8, #0x10
00000000000a1764	str	x8, [sp, #0x10]
00000000000a1768	ldrsb	w8, [sp, #0x67]
00000000000a176c	tbz	w8, #0x1f, 0xa1778
00000000000a1770	ldr	x0, [sp, #0x50]
00000000000a1774	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1778	mov	x0, x20
00000000000a177c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a1780	add	x1, x21, #0x8
00000000000a1784	mov	x20, sp
00000000000a1788	mov	x0, sp
00000000000a178c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a1790	add	x0, x20, #0x78
00000000000a1794	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a1798	mov	x0, x19
00000000000a179c	ldp	x29, x30, [sp, #0x130]
00000000000a17a0	ldp	x20, x19, [sp, #0x120]
00000000000a17a4	ldp	x22, x21, [sp, #0x110]
00000000000a17a8	add	sp, sp, #0x140
00000000000a17ac	ret
00000000000a17b0	mov	x20, x0
00000000000a17b4	b	0xa17c4
00000000000a17b8	mov	x20, x0
00000000000a17bc	mov	x0, sp
00000000000a17c0	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a17c4	mov	x0, x19
00000000000a17c8	bl	__ZN12MDLSketchObjD2Ev
00000000000a17cc	mov	x0, x20
00000000000a17d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchWordPair::~MDLSketchWordPair()`

- **符号原名**：`__ZN17MDLSketchWordPairD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000758f44	stp	x29, x30, [sp, #-0x10]!
0000000000758f48	mov	x29, sp
0000000000758f4c	bl	__ZN12MDLSketchObjD2Ev
0000000000758f50	ldp	x29, x30, [sp], #0x10
0000000000758f54	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`MDLSketchFloat`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchFloat::MDLSketchFloat(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 62 | Complex |
| `MDLSketchFloat::MDLSketchFloat(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchFloat::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 32 | Medium |
| `MDLSketchFloat::~MDLSketchFloat()` | 1 | Trivial/Inline |
| `MDLSketchFloat::~MDLSketchFloat()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchFloat::MDLSketchFloat(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14MDLSketchFloatC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000000a13a8	sub	sp, sp, #0x140
00000000000a13ac	stp	x22, x21, [sp, #0x110]
00000000000a13b0	stp	x20, x19, [sp, #0x120]
00000000000a13b4	stp	x29, x30, [sp, #0x130]
00000000000a13b8	add	x29, sp, #0x130
00000000000a13bc	mov	x19, x0
00000000000a13c0	str	w1, [x0, #0x8]
00000000000a13c4	stp	xzr, xzr, [x0, #0x18]
00000000000a13c8	str	xzr, [x0, #0x10]
00000000000a13cc	str	wzr, [x0, #0x28]
00000000000a13d0	adrp	x8, 2358 ; 0x9d7000
00000000000a13d4	add	x8, x8, #0x840
00000000000a13d8	add	x8, x8, #0x10
00000000000a13dc	str	x8, [x0]
00000000000a13e0	mov	x0, sp
00000000000a13e4	mov	x1, x2
00000000000a13e8	mov	w2, #0x8
00000000000a13ec	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a13f0	mov	x20, sp
00000000000a13f4	mov	x1, sp
00000000000a13f8	mov	x0, x19
00000000000a13fc	bl	__ZN12MDLSketchObj8GetFloatERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1400	str	d0, [x19, #0x30]
00000000000a1404	adrp	x21, 2307 ; 0x9a4000
00000000000a1408	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a140c	ldr	x8, [x21]
00000000000a1410	str	x8, [sp]
00000000000a1414	ldr	x9, [x21, #0x18]
00000000000a1418	ldur	x8, [x8, #-0x18]
00000000000a141c	str	x9, [x20, x8]
00000000000a1420	add	x20, x20, #0x10
00000000000a1424	adrp	x8, 2359 ; 0x9d8000
00000000000a1428	add	x8, x8, #0x750
00000000000a142c	add	x8, x8, #0x10
00000000000a1430	str	x8, [sp, #0x10]
00000000000a1434	ldrsb	w8, [sp, #0x67]
00000000000a1438	tbz	w8, #0x1f, 0xa1444
00000000000a143c	ldr	x0, [sp, #0x50]
00000000000a1440	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1444	mov	x0, x20
00000000000a1448	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a144c	add	x1, x21, #0x8
00000000000a1450	mov	x20, sp
00000000000a1454	mov	x0, sp
00000000000a1458	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a145c	add	x0, x20, #0x78
00000000000a1460	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a1464	mov	x0, x19
00000000000a1468	ldp	x29, x30, [sp, #0x130]
00000000000a146c	ldp	x20, x19, [sp, #0x120]
00000000000a1470	ldp	x22, x21, [sp, #0x110]
00000000000a1474	add	sp, sp, #0x140
00000000000a1478	ret
00000000000a147c	mov	x20, x0
00000000000a1480	mov	x0, sp
00000000000a1484	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a1488	b	0xa1490
00000000000a148c	mov	x20, x0
00000000000a1490	mov	x0, x19
00000000000a1494	bl	__ZN12MDLSketchObjD2Ev
00000000000a1498	mov	x0, x20
00000000000a149c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFloat::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14MDLSketchFloat5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000755df4	sub	sp, sp, #0x50
0000000000755df8	stp	x22, x21, [sp, #0x20]
0000000000755dfc	stp	x20, x19, [sp, #0x30]
0000000000755e00	stp	x29, x30, [sp, #0x40]
0000000000755e04	add	x29, sp, #0x40
0000000000755e08	mov	x19, x1
0000000000755e0c	mov	x20, x0
0000000000755e10	mov	x21, x8
0000000000755e14	ldr	d0, [x0, #0x30]
0000000000755e18	add	x8, sp, #0x8
0000000000755e1c	bl	__ZNK12MDLSketchObj10WriteFloatE15MDLSketchFormatd
0000000000755e20	add	x2, sp, #0x8
0000000000755e24	mov	x8, x21
0000000000755e28	mov	x0, x20
0000000000755e2c	mov	x1, x19
0000000000755e30	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000755e34	ldrsb	w8, [sp, #0x1f]
0000000000755e38	tbz	w8, #0x1f, 0x755e44
0000000000755e3c	ldr	x0, [sp, #0x8]
0000000000755e40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000755e44	ldp	x29, x30, [sp, #0x40]
0000000000755e48	ldp	x20, x19, [sp, #0x30]
0000000000755e4c	ldp	x22, x21, [sp, #0x20]
0000000000755e50	add	sp, sp, #0x50
0000000000755e54	ret
0000000000755e58	mov	x19, x0
0000000000755e5c	ldrsb	w8, [sp, #0x1f]
0000000000755e60	tbz	w8, #0x1f, 0x755e6c
0000000000755e64	ldr	x0, [sp, #0x8]
0000000000755e68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000755e6c	mov	x0, x19
0000000000755e70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFloat::~MDLSketchFloat()`

- **符号原名**：`__ZN14MDLSketchFloatD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000759184	stp	x29, x30, [sp, #-0x10]!
0000000000759188	mov	x29, sp
000000000075918c	bl	__ZN12MDLSketchObjD2Ev
0000000000759190	ldp	x29, x30, [sp], #0x10
0000000000759194	b	0x889280 ; symbol stub for: __ZdlPv
```


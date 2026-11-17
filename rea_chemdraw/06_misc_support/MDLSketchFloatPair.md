# 类反汇编规范：`MDLSketchFloatPair`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchFloatPair::MDLSketchFloatPair(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 66 | Complex |
| `MDLSketchFloatPair::MDLSketchFloatPair(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchFloatPair::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 94 | Complex |
| `MDLSketchFloatPair::~MDLSketchFloatPair()` | 1 | Trivial/Inline |
| `MDLSketchFloatPair::~MDLSketchFloatPair()` | 5 | Medium |
| `MDLSketchFloatPair::Offset(double, double)` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchFloatPair::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18MDLSketchFloatPair5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：94 行

```asm
0000000000755e74	sub	sp, sp, #0xa0
0000000000755e78	stp	x22, x21, [sp, #0x70]
0000000000755e7c	stp	x20, x19, [sp, #0x80]
0000000000755e80	stp	x29, x30, [sp, #0x90]
0000000000755e84	add	x29, sp, #0x90
0000000000755e88	mov	x19, x1
0000000000755e8c	mov	x20, x0
0000000000755e90	mov	x21, x8
0000000000755e94	ldr	d0, [x0, #0x30]
0000000000755e98	add	x8, sp, #0x18
0000000000755e9c	bl	__ZNK12MDLSketchObj10WriteFloatE15MDLSketchFormatd
0000000000755ea0	adrp	x8, 448 ; 0x915000
0000000000755ea4	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000755ea8	adrp	x9, 448 ; 0x915000
0000000000755eac	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000755eb0	cmp	w19, #0x2
0000000000755eb4	csel	x1, x9, x8, eq
0000000000755eb8	add	x0, sp, #0x18
0000000000755ebc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000755ec0	ldr	q0, [x0]
0000000000755ec4	ldr	x8, [x0, #0x10]
0000000000755ec8	str	x8, [sp, #0x40]
0000000000755ecc	str	q0, [sp, #0x30]
0000000000755ed0	stp	xzr, xzr, [x0, #0x8]
0000000000755ed4	str	xzr, [x0]
0000000000755ed8	ldr	d0, [x20, #0x38]
0000000000755edc	mov	x22, sp
0000000000755ee0	mov	x8, sp
0000000000755ee4	mov	x1, x19
0000000000755ee8	bl	__ZNK12MDLSketchObj10WriteFloatE15MDLSketchFormatd
0000000000755eec	ldrb	w8, [sp, #0x17]
0000000000755ef0	sxtb	w9, w8
0000000000755ef4	ldp	x10, x11, [sp]
0000000000755ef8	cmp	w9, #0x0
0000000000755efc	csel	x1, x10, x22, lt
0000000000755f00	csel	x2, x11, x8, lt
0000000000755f04	add	x0, sp, #0x30
0000000000755f08	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000755f0c	ldr	q0, [x0]
0000000000755f10	ldr	x8, [x0, #0x10]
0000000000755f14	stur	x8, [x29, #-0x30]
0000000000755f18	stur	q0, [x29, #-0x40]
0000000000755f1c	stp	xzr, xzr, [x0, #0x8]
0000000000755f20	str	xzr, [x0]
0000000000755f24	ldrsb	w8, [sp, #0x17]
0000000000755f28	tbz	w8, #0x1f, 0x755f34
0000000000755f2c	ldr	x0, [sp]
0000000000755f30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000755f34	ldrsb	w8, [sp, #0x47]
0000000000755f38	tbz	w8, #0x1f, 0x755f44
0000000000755f3c	ldr	x0, [sp, #0x30]
0000000000755f40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000755f44	ldrsb	w8, [sp, #0x2f]
0000000000755f48	tbz	w8, #0x1f, 0x755f54
0000000000755f4c	ldr	x0, [sp, #0x18]
0000000000755f50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000755f54	sub	x2, x29, #0x40
0000000000755f58	mov	x8, x21
0000000000755f5c	mov	x0, x20
0000000000755f60	mov	x1, x19
0000000000755f64	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000755f68	ldursb	w8, [x29, #-0x29]
0000000000755f6c	tbz	w8, #0x1f, 0x755f78
0000000000755f70	ldur	x0, [x29, #-0x40]
0000000000755f74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000755f78	ldp	x29, x30, [sp, #0x90]
0000000000755f7c	ldp	x20, x19, [sp, #0x80]
0000000000755f80	ldp	x22, x21, [sp, #0x70]
0000000000755f84	add	sp, sp, #0xa0
0000000000755f88	ret
0000000000755f8c	mov	x19, x0
0000000000755f90	ldursb	w8, [x29, #-0x29]
0000000000755f94	tbz	w8, #0x1f, 0x755fe4
0000000000755f98	ldur	x0, [x29, #-0x40]
0000000000755f9c	b	0x755fe0
0000000000755fa0	mov	x19, x0
0000000000755fa4	ldrsb	w8, [sp, #0x17]
0000000000755fa8	tbz	w8, #0x1f, 0x755fbc
0000000000755fac	ldr	x0, [sp]
0000000000755fb0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000755fb4	b	0x755fbc
0000000000755fb8	mov	x19, x0
0000000000755fbc	ldrsb	w8, [sp, #0x47]
0000000000755fc0	tbz	w8, #0x1f, 0x755fd4
0000000000755fc4	ldr	x0, [sp, #0x30]
0000000000755fc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000755fcc	b	0x755fd4
0000000000755fd0	mov	x19, x0
0000000000755fd4	ldrsb	w8, [sp, #0x2f]
0000000000755fd8	tbz	w8, #0x1f, 0x755fe4
0000000000755fdc	ldr	x0, [sp, #0x18]
0000000000755fe0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000755fe4	mov	x0, x19
0000000000755fe8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFloatPair::MDLSketchFloatPair(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18MDLSketchFloatPairC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000000a14a4	sub	sp, sp, #0x140
00000000000a14a8	stp	x22, x21, [sp, #0x110]
00000000000a14ac	stp	x20, x19, [sp, #0x120]
00000000000a14b0	stp	x29, x30, [sp, #0x130]
00000000000a14b4	add	x29, sp, #0x130
00000000000a14b8	mov	x19, x0
00000000000a14bc	str	w1, [x0, #0x8]
00000000000a14c0	stp	xzr, xzr, [x0, #0x18]
00000000000a14c4	str	xzr, [x0, #0x10]
00000000000a14c8	str	wzr, [x0, #0x28]
00000000000a14cc	adrp	x8, 2358 ; 0x9d7000
00000000000a14d0	add	x8, x8, #0x888
00000000000a14d4	add	x8, x8, #0x10
00000000000a14d8	str	x8, [x0]
00000000000a14dc	mov	x0, sp
00000000000a14e0	mov	x1, x2
00000000000a14e4	mov	w2, #0x8
00000000000a14e8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a14ec	mov	x1, sp
00000000000a14f0	mov	x0, x19
00000000000a14f4	bl	__ZN12MDLSketchObj8GetFloatERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a14f8	str	d0, [x19, #0x30]
00000000000a14fc	mov	x20, sp
00000000000a1500	mov	x1, sp
00000000000a1504	mov	x0, x19
00000000000a1508	bl	__ZN12MDLSketchObj8GetFloatERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a150c	str	d0, [x19, #0x38]
00000000000a1510	adrp	x21, 2307 ; 0x9a4000
00000000000a1514	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a1518	ldr	x8, [x21]
00000000000a151c	str	x8, [sp]
00000000000a1520	ldr	x9, [x21, #0x18]
00000000000a1524	ldur	x8, [x8, #-0x18]
00000000000a1528	str	x9, [x20, x8]
00000000000a152c	add	x20, x20, #0x10
00000000000a1530	adrp	x8, 2359 ; 0x9d8000
00000000000a1534	add	x8, x8, #0x750
00000000000a1538	add	x8, x8, #0x10
00000000000a153c	str	x8, [sp, #0x10]
00000000000a1540	ldrsb	w8, [sp, #0x67]
00000000000a1544	tbz	w8, #0x1f, 0xa1550
00000000000a1548	ldr	x0, [sp, #0x50]
00000000000a154c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1550	mov	x0, x20
00000000000a1554	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a1558	add	x1, x21, #0x8
00000000000a155c	mov	x20, sp
00000000000a1560	mov	x0, sp
00000000000a1564	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a1568	add	x0, x20, #0x78
00000000000a156c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a1570	mov	x0, x19
00000000000a1574	ldp	x29, x30, [sp, #0x130]
00000000000a1578	ldp	x20, x19, [sp, #0x120]
00000000000a157c	ldp	x22, x21, [sp, #0x110]
00000000000a1580	add	sp, sp, #0x140
00000000000a1584	ret
00000000000a1588	mov	x20, x0
00000000000a158c	b	0xa159c
00000000000a1590	mov	x20, x0
00000000000a1594	mov	x0, sp
00000000000a1598	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a159c	mov	x0, x19
00000000000a15a0	bl	__ZN12MDLSketchObjD2Ev
00000000000a15a4	mov	x0, x20
00000000000a15a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFloatPair::~MDLSketchFloatPair()`

- **符号原名**：`__ZN18MDLSketchFloatPairD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000075919c	stp	x29, x30, [sp, #-0x10]!
00000000007591a0	mov	x29, sp
00000000007591a4	bl	__ZN12MDLSketchObjD2Ev
00000000007591a8	ldp	x29, x30, [sp], #0x10
00000000007591ac	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MDLSketchFloatPair::Offset(double, double)`

- **符号原名**：`__ZN18MDLSketchFloatPair6OffsetEdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000007591b0	ldr	q2, [x0, #0x30]
00000000007591b4	mov.d	v0[1], v1[0]
00000000007591b8	fadd.2d	v0, v2, v0
00000000007591bc	str	q0, [x0, #0x30]
00000000007591c0	ret
```


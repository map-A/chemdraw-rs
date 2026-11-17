# 类反汇编规范：`MDLSketchFloatTriple`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchFloatTriple::MDLSketchFloatTriple(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 70 | Complex |
| `MDLSketchFloatTriple::MDLSketchFloatTriple(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchFloatTriple::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 156 | Complex |
| `MDLSketchFloatTriple::~MDLSketchFloatTriple()` | 1 | Trivial/Inline |
| `MDLSketchFloatTriple::~MDLSketchFloatTriple()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchFloatTriple::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK20MDLSketchFloatTriple5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：156 行

```asm
0000000000755fec	sub	sp, sp, #0x110
0000000000755ff0	stp	x24, x23, [sp, #0xd0]
0000000000755ff4	stp	x22, x21, [sp, #0xe0]
0000000000755ff8	stp	x20, x19, [sp, #0xf0]
0000000000755ffc	stp	x29, x30, [sp, #0x100]
0000000000756000	add	x29, sp, #0x100
0000000000756004	mov	x19, x1
0000000000756008	mov	x20, x0
000000000075600c	mov	x21, x8
0000000000756010	ldr	d0, [x0, #0x30]
0000000000756014	add	x8, sp, #0x38
0000000000756018	bl	__ZNK12MDLSketchObj10WriteFloatE15MDLSketchFormatd
000000000075601c	adrp	x8, 447 ; 0x915000
0000000000756020	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000756024	adrp	x9, 447 ; 0x915000
0000000000756028	add	x9, x9, #0x6c1 ; literal pool for: " "
000000000075602c	cmp	w19, #0x2
0000000000756030	csel	x22, x9, x8, eq
0000000000756034	add	x0, sp, #0x38
0000000000756038	mov	x1, x22
000000000075603c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000756040	ldr	q0, [x0]
0000000000756044	ldr	x8, [x0, #0x10]
0000000000756048	str	x8, [sp, #0x60]
000000000075604c	str	q0, [sp, #0x50]
0000000000756050	stp	xzr, xzr, [x0, #0x8]
0000000000756054	str	xzr, [x0]
0000000000756058	ldr	d0, [x20, #0x38]
000000000075605c	add	x23, sp, #0x20
0000000000756060	add	x8, sp, #0x20
0000000000756064	mov	x1, x19
0000000000756068	bl	__ZNK12MDLSketchObj10WriteFloatE15MDLSketchFormatd
000000000075606c	ldrb	w8, [sp, #0x37]
0000000000756070	sxtb	w9, w8
0000000000756074	ldp	x10, x11, [sp, #0x20]
0000000000756078	cmp	w9, #0x0
000000000075607c	csel	x1, x10, x23, lt
0000000000756080	csel	x2, x11, x8, lt
0000000000756084	add	x0, sp, #0x50
0000000000756088	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000075608c	ldr	q0, [x0]
0000000000756090	ldr	x8, [x0, #0x10]
0000000000756094	str	x8, [sp, #0x80]
0000000000756098	str	q0, [sp, #0x70]
000000000075609c	stp	xzr, xzr, [x0, #0x8]
00000000007560a0	str	xzr, [x0]
00000000007560a4	add	x0, sp, #0x70
00000000007560a8	mov	x1, x22
00000000007560ac	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007560b0	sub	x22, x29, #0x70
00000000007560b4	ldr	q0, [x0]
00000000007560b8	ldr	x8, [x0, #0x10]
00000000007560bc	stur	x8, [x29, #-0x60]
00000000007560c0	str	q0, [x22]
00000000007560c4	stp	xzr, xzr, [x0, #0x8]
00000000007560c8	str	xzr, [x0]
00000000007560cc	ldr	d0, [x20, #0x40]
00000000007560d0	add	x23, sp, #0x8
00000000007560d4	add	x8, sp, #0x8
00000000007560d8	mov	x1, x19
00000000007560dc	bl	__ZNK12MDLSketchObj10WriteFloatE15MDLSketchFormatd
00000000007560e0	ldrb	w8, [sp, #0x1f]
00000000007560e4	sxtb	w9, w8
00000000007560e8	ldp	x10, x11, [sp, #0x8]
00000000007560ec	cmp	w9, #0x0
00000000007560f0	csel	x1, x10, x23, lt
00000000007560f4	csel	x2, x11, x8, lt
00000000007560f8	sub	x0, x29, #0x70
00000000007560fc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000756100	ldr	q0, [x0]
0000000000756104	ldr	x8, [x0, #0x10]
0000000000756108	stur	x8, [x29, #-0x40]
000000000075610c	str	q0, [x22, #0x20]
0000000000756110	stp	xzr, xzr, [x0, #0x8]
0000000000756114	str	xzr, [x0]
0000000000756118	ldrsb	w8, [sp, #0x1f]
000000000075611c	tbz	w8, #0x1f, 0x756128
0000000000756120	ldr	x0, [sp, #0x8]
0000000000756124	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756128	ldursb	w8, [x29, #-0x59]
000000000075612c	tbz	w8, #0x1f, 0x756138
0000000000756130	ldur	x0, [x29, #-0x70]
0000000000756134	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756138	ldrsb	w8, [sp, #0x87]
000000000075613c	tbz	w8, #0x1f, 0x756148
0000000000756140	ldr	x0, [sp, #0x70]
0000000000756144	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756148	ldrsb	w8, [sp, #0x37]
000000000075614c	tbz	w8, #0x1f, 0x756158
0000000000756150	ldr	x0, [sp, #0x20]
0000000000756154	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756158	ldrsb	w8, [sp, #0x67]
000000000075615c	tbz	w8, #0x1f, 0x756168
0000000000756160	ldr	x0, [sp, #0x50]
0000000000756164	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756168	ldrsb	w8, [sp, #0x4f]
000000000075616c	tbz	w8, #0x1f, 0x756178
0000000000756170	ldr	x0, [sp, #0x38]
0000000000756174	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756178	sub	x2, x29, #0x50
000000000075617c	mov	x8, x21
0000000000756180	mov	x0, x20
0000000000756184	mov	x1, x19
0000000000756188	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000075618c	ldursb	w8, [x29, #-0x39]
0000000000756190	tbz	w8, #0x1f, 0x75619c
0000000000756194	ldur	x0, [x29, #-0x50]
0000000000756198	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075619c	ldp	x29, x30, [sp, #0x100]
00000000007561a0	ldp	x20, x19, [sp, #0xf0]
00000000007561a4	ldp	x22, x21, [sp, #0xe0]
00000000007561a8	ldp	x24, x23, [sp, #0xd0]
00000000007561ac	add	sp, sp, #0x110
00000000007561b0	ret
00000000007561b4	mov	x19, x0
00000000007561b8	ldursb	w8, [x29, #-0x39]
00000000007561bc	tbz	w8, #0x1f, 0x756254
00000000007561c0	ldur	x0, [x29, #-0x50]
00000000007561c4	b	0x756250
00000000007561c8	mov	x19, x0
00000000007561cc	ldrsb	w8, [sp, #0x1f]
00000000007561d0	tbz	w8, #0x1f, 0x7561e4
00000000007561d4	ldr	x0, [sp, #0x8]
00000000007561d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007561dc	b	0x7561e4
00000000007561e0	mov	x19, x0
00000000007561e4	ldursb	w8, [x29, #-0x59]
00000000007561e8	tbz	w8, #0x1f, 0x7561fc
00000000007561ec	ldur	x0, [x29, #-0x70]
00000000007561f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007561f4	b	0x7561fc
00000000007561f8	mov	x19, x0
00000000007561fc	ldrsb	w8, [sp, #0x87]
0000000000756200	tbz	w8, #0x1f, 0x756214
0000000000756204	ldr	x0, [sp, #0x70]
0000000000756208	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075620c	b	0x756214
0000000000756210	mov	x19, x0
0000000000756214	ldrsb	w8, [sp, #0x37]
0000000000756218	tbz	w8, #0x1f, 0x75622c
000000000075621c	ldr	x0, [sp, #0x20]
0000000000756220	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756224	b	0x75622c
0000000000756228	mov	x19, x0
000000000075622c	ldrsb	w8, [sp, #0x67]
0000000000756230	tbz	w8, #0x1f, 0x756244
0000000000756234	ldr	x0, [sp, #0x50]
0000000000756238	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075623c	b	0x756244
0000000000756240	mov	x19, x0
0000000000756244	ldrsb	w8, [sp, #0x4f]
0000000000756248	tbz	w8, #0x1f, 0x756254
000000000075624c	ldr	x0, [sp, #0x38]
0000000000756250	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756254	mov	x0, x19
0000000000756258	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFloatTriple::MDLSketchFloatTriple(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20MDLSketchFloatTripleC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
00000000000a15b0	sub	sp, sp, #0x140
00000000000a15b4	stp	x22, x21, [sp, #0x110]
00000000000a15b8	stp	x20, x19, [sp, #0x120]
00000000000a15bc	stp	x29, x30, [sp, #0x130]
00000000000a15c0	add	x29, sp, #0x130
00000000000a15c4	mov	x19, x0
00000000000a15c8	str	w1, [x0, #0x8]
00000000000a15cc	stp	xzr, xzr, [x0, #0x18]
00000000000a15d0	str	xzr, [x0, #0x10]
00000000000a15d4	str	wzr, [x0, #0x28]
00000000000a15d8	adrp	x8, 2358 ; 0x9d7000
00000000000a15dc	add	x8, x8, #0xc78
00000000000a15e0	add	x8, x8, #0x10
00000000000a15e4	str	x8, [x0]
00000000000a15e8	mov	x0, sp
00000000000a15ec	mov	x1, x2
00000000000a15f0	mov	w2, #0x8
00000000000a15f4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a15f8	mov	x1, sp
00000000000a15fc	mov	x0, x19
00000000000a1600	bl	__ZN12MDLSketchObj8GetFloatERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1604	str	d0, [x19, #0x30]
00000000000a1608	mov	x1, sp
00000000000a160c	mov	x0, x19
00000000000a1610	bl	__ZN12MDLSketchObj8GetFloatERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1614	str	d0, [x19, #0x38]
00000000000a1618	mov	x20, sp
00000000000a161c	mov	x1, sp
00000000000a1620	mov	x0, x19
00000000000a1624	bl	__ZN12MDLSketchObj8GetFloatERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1628	str	d0, [x19, #0x40]
00000000000a162c	adrp	x21, 2307 ; 0x9a4000
00000000000a1630	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a1634	ldr	x8, [x21]
00000000000a1638	str	x8, [sp]
00000000000a163c	ldr	x9, [x21, #0x18]
00000000000a1640	ldur	x8, [x8, #-0x18]
00000000000a1644	str	x9, [x20, x8]
00000000000a1648	add	x20, x20, #0x10
00000000000a164c	adrp	x8, 2359 ; 0x9d8000
00000000000a1650	add	x8, x8, #0x750
00000000000a1654	add	x8, x8, #0x10
00000000000a1658	str	x8, [sp, #0x10]
00000000000a165c	ldrsb	w8, [sp, #0x67]
00000000000a1660	tbz	w8, #0x1f, 0xa166c
00000000000a1664	ldr	x0, [sp, #0x50]
00000000000a1668	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a166c	mov	x0, x20
00000000000a1670	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a1674	add	x1, x21, #0x8
00000000000a1678	mov	x20, sp
00000000000a167c	mov	x0, sp
00000000000a1680	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a1684	add	x0, x20, #0x78
00000000000a1688	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a168c	mov	x0, x19
00000000000a1690	ldp	x29, x30, [sp, #0x130]
00000000000a1694	ldp	x20, x19, [sp, #0x120]
00000000000a1698	ldp	x22, x21, [sp, #0x110]
00000000000a169c	add	sp, sp, #0x140
00000000000a16a0	ret
00000000000a16a4	mov	x20, x0
00000000000a16a8	b	0xa16b8
00000000000a16ac	mov	x20, x0
00000000000a16b0	mov	x0, sp
00000000000a16b4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a16b8	mov	x0, x19
00000000000a16bc	bl	__ZN12MDLSketchObjD2Ev
00000000000a16c0	mov	x0, x20
00000000000a16c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFloatTriple::~MDLSketchFloatTriple()`

- **符号原名**：`__ZN20MDLSketchFloatTripleD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000759584	stp	x29, x30, [sp, #-0x10]!
0000000000759588	mov	x29, sp
000000000075958c	bl	__ZN12MDLSketchObjD2Ev
0000000000759590	ldp	x29, x30, [sp], #0x10
0000000000759594	b	0x889280 ; symbol stub for: __ZdlPv
```


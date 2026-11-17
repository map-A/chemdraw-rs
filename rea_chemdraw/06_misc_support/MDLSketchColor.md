# 类反汇编规范：`MDLSketchColor`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchColor::MDLSketchColor(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 61 | Complex |
| `MDLSketchColor::MDLSketchColor(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchColor::GetColor(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 62 | Complex |
| `MDLSketchColor::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 156 | Complex |
| `MDLSketchColor::~MDLSketchColor()` | 1 | Trivial/Inline |
| `MDLSketchColor::~MDLSketchColor()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchColor::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14MDLSketchColor5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：156 行

```asm
00000000007581c8	sub	sp, sp, #0x110
00000000007581cc	stp	x24, x23, [sp, #0xd0]
00000000007581d0	stp	x22, x21, [sp, #0xe0]
00000000007581d4	stp	x20, x19, [sp, #0xf0]
00000000007581d8	stp	x29, x30, [sp, #0x100]
00000000007581dc	add	x29, sp, #0x100
00000000007581e0	mov	x19, x1
00000000007581e4	mov	x20, x0
00000000007581e8	mov	x21, x8
00000000007581ec	ldr	w2, [x0, #0x2c]
00000000007581f0	add	x8, sp, #0x38
00000000007581f4	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
00000000007581f8	adrp	x8, 445 ; 0x915000
00000000007581fc	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000758200	adrp	x9, 445 ; 0x915000
0000000000758204	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000758208	cmp	w19, #0x2
000000000075820c	csel	x22, x9, x8, eq
0000000000758210	add	x0, sp, #0x38
0000000000758214	mov	x1, x22
0000000000758218	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000075821c	ldr	q0, [x0]
0000000000758220	ldr	x8, [x0, #0x10]
0000000000758224	str	x8, [sp, #0x60]
0000000000758228	str	q0, [sp, #0x50]
000000000075822c	stp	xzr, xzr, [x0, #0x8]
0000000000758230	str	xzr, [x0]
0000000000758234	ldr	w2, [x20, #0x30]
0000000000758238	add	x23, sp, #0x20
000000000075823c	add	x8, sp, #0x20
0000000000758240	mov	x1, x19
0000000000758244	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000758248	ldrb	w8, [sp, #0x37]
000000000075824c	sxtb	w9, w8
0000000000758250	ldp	x10, x11, [sp, #0x20]
0000000000758254	cmp	w9, #0x0
0000000000758258	csel	x1, x10, x23, lt
000000000075825c	csel	x2, x11, x8, lt
0000000000758260	add	x0, sp, #0x50
0000000000758264	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000758268	ldr	q0, [x0]
000000000075826c	ldr	x8, [x0, #0x10]
0000000000758270	str	x8, [sp, #0x80]
0000000000758274	str	q0, [sp, #0x70]
0000000000758278	stp	xzr, xzr, [x0, #0x8]
000000000075827c	str	xzr, [x0]
0000000000758280	add	x0, sp, #0x70
0000000000758284	mov	x1, x22
0000000000758288	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000075828c	sub	x22, x29, #0x70
0000000000758290	ldr	q0, [x0]
0000000000758294	ldr	x8, [x0, #0x10]
0000000000758298	stur	x8, [x29, #-0x60]
000000000075829c	str	q0, [x22]
00000000007582a0	stp	xzr, xzr, [x0, #0x8]
00000000007582a4	str	xzr, [x0]
00000000007582a8	ldr	w2, [x20, #0x34]
00000000007582ac	add	x23, sp, #0x8
00000000007582b0	add	x8, sp, #0x8
00000000007582b4	mov	x1, x19
00000000007582b8	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
00000000007582bc	ldrb	w8, [sp, #0x1f]
00000000007582c0	sxtb	w9, w8
00000000007582c4	ldp	x10, x11, [sp, #0x8]
00000000007582c8	cmp	w9, #0x0
00000000007582cc	csel	x1, x10, x23, lt
00000000007582d0	csel	x2, x11, x8, lt
00000000007582d4	sub	x0, x29, #0x70
00000000007582d8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007582dc	ldr	q0, [x0]
00000000007582e0	ldr	x8, [x0, #0x10]
00000000007582e4	stur	x8, [x29, #-0x40]
00000000007582e8	str	q0, [x22, #0x20]
00000000007582ec	stp	xzr, xzr, [x0, #0x8]
00000000007582f0	str	xzr, [x0]
00000000007582f4	ldrsb	w8, [sp, #0x1f]
00000000007582f8	tbz	w8, #0x1f, 0x758304
00000000007582fc	ldr	x0, [sp, #0x8]
0000000000758300	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758304	ldursb	w8, [x29, #-0x59]
0000000000758308	tbz	w8, #0x1f, 0x758314
000000000075830c	ldur	x0, [x29, #-0x70]
0000000000758310	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758314	ldrsb	w8, [sp, #0x87]
0000000000758318	tbz	w8, #0x1f, 0x758324
000000000075831c	ldr	x0, [sp, #0x70]
0000000000758320	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758324	ldrsb	w8, [sp, #0x37]
0000000000758328	tbz	w8, #0x1f, 0x758334
000000000075832c	ldr	x0, [sp, #0x20]
0000000000758330	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758334	ldrsb	w8, [sp, #0x67]
0000000000758338	tbz	w8, #0x1f, 0x758344
000000000075833c	ldr	x0, [sp, #0x50]
0000000000758340	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758344	ldrsb	w8, [sp, #0x4f]
0000000000758348	tbz	w8, #0x1f, 0x758354
000000000075834c	ldr	x0, [sp, #0x38]
0000000000758350	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758354	sub	x2, x29, #0x50
0000000000758358	mov	x8, x21
000000000075835c	mov	x0, x20
0000000000758360	mov	x1, x19
0000000000758364	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000758368	ldursb	w8, [x29, #-0x39]
000000000075836c	tbz	w8, #0x1f, 0x758378
0000000000758370	ldur	x0, [x29, #-0x50]
0000000000758374	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758378	ldp	x29, x30, [sp, #0x100]
000000000075837c	ldp	x20, x19, [sp, #0xf0]
0000000000758380	ldp	x22, x21, [sp, #0xe0]
0000000000758384	ldp	x24, x23, [sp, #0xd0]
0000000000758388	add	sp, sp, #0x110
000000000075838c	ret
0000000000758390	mov	x19, x0
0000000000758394	ldursb	w8, [x29, #-0x39]
0000000000758398	tbz	w8, #0x1f, 0x758430
000000000075839c	ldur	x0, [x29, #-0x50]
00000000007583a0	b	0x75842c
00000000007583a4	mov	x19, x0
00000000007583a8	ldrsb	w8, [sp, #0x1f]
00000000007583ac	tbz	w8, #0x1f, 0x7583c0
00000000007583b0	ldr	x0, [sp, #0x8]
00000000007583b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007583b8	b	0x7583c0
00000000007583bc	mov	x19, x0
00000000007583c0	ldursb	w8, [x29, #-0x59]
00000000007583c4	tbz	w8, #0x1f, 0x7583d8
00000000007583c8	ldur	x0, [x29, #-0x70]
00000000007583cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007583d0	b	0x7583d8
00000000007583d4	mov	x19, x0
00000000007583d8	ldrsb	w8, [sp, #0x87]
00000000007583dc	tbz	w8, #0x1f, 0x7583f0
00000000007583e0	ldr	x0, [sp, #0x70]
00000000007583e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007583e8	b	0x7583f0
00000000007583ec	mov	x19, x0
00000000007583f0	ldrsb	w8, [sp, #0x37]
00000000007583f4	tbz	w8, #0x1f, 0x758408
00000000007583f8	ldr	x0, [sp, #0x20]
00000000007583fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758400	b	0x758408
0000000000758404	mov	x19, x0
0000000000758408	ldrsb	w8, [sp, #0x67]
000000000075840c	tbz	w8, #0x1f, 0x758420
0000000000758410	ldr	x0, [sp, #0x50]
0000000000758414	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758418	b	0x758420
000000000075841c	mov	x19, x0
0000000000758420	ldrsb	w8, [sp, #0x4f]
0000000000758424	tbz	w8, #0x1f, 0x758430
0000000000758428	ldr	x0, [sp, #0x38]
000000000075842c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758430	mov	x0, x19
0000000000758434	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchColor::GetColor(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN14MDLSketchColor8GetColorERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000003c970c	sub	sp, sp, #0x50
00000000003c9710	stp	x22, x21, [sp, #0x20]
00000000003c9714	stp	x20, x19, [sp, #0x30]
00000000003c9718	stp	x29, x30, [sp, #0x40]
00000000003c971c	add	x29, sp, #0x40
00000000003c9720	ldr	x8, [x1]
00000000003c9724	ldur	x8, [x8, #-0x18]
00000000003c9728	add	x8, x1, x8
00000000003c972c	ldrb	w8, [x8, #0x20]
00000000003c9730	tbnz	w8, #0x1, 0x3c9770
00000000003c9734	mov	x20, x1
00000000003c9738	mov	x19, x0
00000000003c973c	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000003c9740	str	w0, [x19, #0x2c]
00000000003c9744	mov	x1, x20
00000000003c9748	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000003c974c	str	w0, [x19, #0x30]
00000000003c9750	mov	x1, x20
00000000003c9754	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000003c9758	str	w0, [x19, #0x34]
00000000003c975c	ldp	x29, x30, [sp, #0x40]
00000000003c9760	ldp	x20, x19, [sp, #0x30]
00000000003c9764	ldp	x22, x21, [sp, #0x20]
00000000003c9768	add	sp, sp, #0x50
00000000003c976c	ret
00000000003c9770	mov	w0, #0x10
00000000003c9774	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003c9778	mov	x19, x0
00000000003c977c	adrp	x1, 1361 ; 0x91a000
00000000003c9780	add	x1, x1, #0x2b5 ; literal pool for: "Unexpected end of file."
00000000003c9784	add	x0, sp, #0x8
00000000003c9788	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c978c	mov	w21, #0x1
00000000003c9790	add	x1, sp, #0x8
00000000003c9794	mov	x0, x19
00000000003c9798	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003c979c	adrp	x8, 1525 ; 0x9be000
00000000003c97a0	add	x8, x8, #0x960
00000000003c97a4	add	x8, x8, #0x10
00000000003c97a8	str	x8, [x19]
00000000003c97ac	mov	w21, #0x0
00000000003c97b0	adrp	x1, 1525 ; 0x9be000
00000000003c97b4	add	x1, x1, #0x948
00000000003c97b8	adrp	x2, -808 ; 0xa1000
00000000003c97bc	add	x2, x2, #0xc38
00000000003c97c0	mov	x0, x19
00000000003c97c4	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003c97c8	brk	#0x1
00000000003c97cc	mov	x20, x0
00000000003c97d0	ldrsb	w8, [sp, #0x1f]
00000000003c97d4	tbz	w8, #0x1f, 0x3c97e8
00000000003c97d8	ldr	x0, [sp, #0x8]
00000000003c97dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c97e0	tbnz	w21, #0x0, 0x3c97f4
00000000003c97e4	b	0x3c97fc
00000000003c97e8	cbnz	w21, 0x3c97f4
00000000003c97ec	b	0x3c97fc
00000000003c97f0	mov	x20, x0
00000000003c97f4	mov	x0, x19
00000000003c97f8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003c97fc	mov	x0, x20
00000000003c9800	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchColor::MDLSketchColor(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14MDLSketchColorC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000000a1c40	sub	sp, sp, #0x140
00000000000a1c44	stp	x22, x21, [sp, #0x110]
00000000000a1c48	stp	x20, x19, [sp, #0x120]
00000000000a1c4c	stp	x29, x30, [sp, #0x130]
00000000000a1c50	add	x29, sp, #0x130
00000000000a1c54	mov	x19, x0
00000000000a1c58	str	w1, [x0, #0x8]
00000000000a1c5c	stp	xzr, xzr, [x0, #0x18]
00000000000a1c60	str	xzr, [x0, #0x10]
00000000000a1c64	str	wzr, [x0, #0x28]
00000000000a1c68	adrp	x8, 2358 ; 0x9d7000
00000000000a1c6c	add	x8, x8, #0xb10
00000000000a1c70	add	x8, x8, #0x10
00000000000a1c74	str	x8, [x0]
00000000000a1c78	mov	x0, sp
00000000000a1c7c	mov	x1, x2
00000000000a1c80	mov	w2, #0x8
00000000000a1c84	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a1c88	mov	x20, sp
00000000000a1c8c	mov	x1, sp
00000000000a1c90	mov	x0, x19
00000000000a1c94	bl	__ZN14MDLSketchColor8GetColorERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1c98	adrp	x21, 2307 ; 0x9a4000
00000000000a1c9c	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a1ca0	ldr	x8, [x21]
00000000000a1ca4	str	x8, [sp]
00000000000a1ca8	ldr	x9, [x21, #0x18]
00000000000a1cac	ldur	x8, [x8, #-0x18]
00000000000a1cb0	str	x9, [x20, x8]
00000000000a1cb4	add	x20, x20, #0x10
00000000000a1cb8	adrp	x8, 2359 ; 0x9d8000
00000000000a1cbc	add	x8, x8, #0x750
00000000000a1cc0	add	x8, x8, #0x10
00000000000a1cc4	str	x8, [sp, #0x10]
00000000000a1cc8	ldrsb	w8, [sp, #0x67]
00000000000a1ccc	tbz	w8, #0x1f, 0xa1cd8
00000000000a1cd0	ldr	x0, [sp, #0x50]
00000000000a1cd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1cd8	mov	x0, x20
00000000000a1cdc	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a1ce0	add	x1, x21, #0x8
00000000000a1ce4	mov	x20, sp
00000000000a1ce8	mov	x0, sp
00000000000a1cec	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a1cf0	add	x0, x20, #0x78
00000000000a1cf4	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a1cf8	mov	x0, x19
00000000000a1cfc	ldp	x29, x30, [sp, #0x130]
00000000000a1d00	ldp	x20, x19, [sp, #0x120]
00000000000a1d04	ldp	x22, x21, [sp, #0x110]
00000000000a1d08	add	sp, sp, #0x140
00000000000a1d0c	ret
00000000000a1d10	mov	x20, x0
00000000000a1d14	mov	x0, sp
00000000000a1d18	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a1d1c	b	0xa1d24
00000000000a1d20	mov	x20, x0
00000000000a1d24	mov	x0, x19
00000000000a1d28	bl	__ZN12MDLSketchObjD2Ev
00000000000a1d2c	mov	x0, x20
00000000000a1d30	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchColor::~MDLSketchColor()`

- **符号原名**：`__ZN14MDLSketchColorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000007594a8	stp	x29, x30, [sp, #-0x10]!
00000000007594ac	mov	x29, sp
00000000007594b0	bl	__ZN12MDLSketchObjD2Ev
00000000007594b4	ldp	x29, x30, [sp], #0x10
00000000007594b8	b	0x889280 ; symbol stub for: __ZdlPv
```


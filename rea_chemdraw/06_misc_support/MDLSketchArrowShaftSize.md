# 类反汇编规范：`MDLSketchArrowShaftSize`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchArrowShaftSize::MDLSketchArrowShaftSize(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 66 | Complex |
| `MDLSketchArrowShaftSize::MDLSketchArrowShaftSize(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchArrowShaftSize::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 114 | Complex |
| `MDLSketchArrowShaftSize::~MDLSketchArrowShaftSize()` | 1 | Trivial/Inline |
| `MDLSketchArrowShaftSize::~MDLSketchArrowShaftSize()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchArrowShaftSize::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK23MDLSketchArrowShaftSize5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
0000000000758ae0	sub	sp, sp, #0xc0
0000000000758ae4	stp	x22, x21, [sp, #0x90]
0000000000758ae8	stp	x20, x19, [sp, #0xa0]
0000000000758aec	stp	x29, x30, [sp, #0xb0]
0000000000758af0	add	x29, sp, #0xb0
0000000000758af4	mov	x19, x1
0000000000758af8	mov	x20, x0
0000000000758afc	mov	x21, x8
0000000000758b00	ldr	d0, [x0, #0x30]
0000000000758b04	add	x8, sp, #0x18
0000000000758b08	bl	__ZNK12MDLSketchObj10WriteFloatE15MDLSketchFormatd
0000000000758b0c	adrp	x8, 445 ; 0x915000
0000000000758b10	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000758b14	adrp	x9, 445 ; 0x915000
0000000000758b18	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000758b1c	cmp	w19, #0x2
0000000000758b20	csel	x22, x9, x8, eq
0000000000758b24	add	x0, sp, #0x18
0000000000758b28	mov	x1, x22
0000000000758b2c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000758b30	ldr	q0, [x0]
0000000000758b34	ldr	x8, [x0, #0x10]
0000000000758b38	str	x8, [sp, #0x40]
0000000000758b3c	str	q0, [sp, #0x30]
0000000000758b40	stp	xzr, xzr, [x0, #0x8]
0000000000758b44	str	xzr, [x0]
0000000000758b48	add	x0, sp, #0x30
0000000000758b4c	mov	x1, x22
0000000000758b50	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000758b54	ldr	q0, [x0]
0000000000758b58	ldr	x8, [x0, #0x10]
0000000000758b5c	str	x8, [sp, #0x60]
0000000000758b60	str	q0, [sp, #0x50]
0000000000758b64	stp	xzr, xzr, [x0, #0x8]
0000000000758b68	str	xzr, [x0]
0000000000758b6c	ldr	w2, [x20, #0x38]
0000000000758b70	mov	x22, sp
0000000000758b74	mov	x8, sp
0000000000758b78	mov	x1, x19
0000000000758b7c	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000758b80	ldrb	w8, [sp, #0x17]
0000000000758b84	sxtb	w9, w8
0000000000758b88	ldp	x10, x11, [sp]
0000000000758b8c	cmp	w9, #0x0
0000000000758b90	csel	x1, x10, x22, lt
0000000000758b94	csel	x2, x11, x8, lt
0000000000758b98	add	x0, sp, #0x50
0000000000758b9c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000758ba0	ldr	q0, [x0]
0000000000758ba4	ldr	x8, [x0, #0x10]
0000000000758ba8	stur	x8, [x29, #-0x30]
0000000000758bac	stur	q0, [x29, #-0x40]
0000000000758bb0	stp	xzr, xzr, [x0, #0x8]
0000000000758bb4	str	xzr, [x0]
0000000000758bb8	ldrsb	w8, [sp, #0x17]
0000000000758bbc	tbz	w8, #0x1f, 0x758bc8
0000000000758bc0	ldr	x0, [sp]
0000000000758bc4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758bc8	ldrsb	w8, [sp, #0x67]
0000000000758bcc	tbz	w8, #0x1f, 0x758bd8
0000000000758bd0	ldr	x0, [sp, #0x50]
0000000000758bd4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758bd8	ldrsb	w8, [sp, #0x47]
0000000000758bdc	tbz	w8, #0x1f, 0x758be8
0000000000758be0	ldr	x0, [sp, #0x30]
0000000000758be4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758be8	ldrsb	w8, [sp, #0x2f]
0000000000758bec	tbz	w8, #0x1f, 0x758bf8
0000000000758bf0	ldr	x0, [sp, #0x18]
0000000000758bf4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758bf8	sub	x2, x29, #0x40
0000000000758bfc	mov	x8, x21
0000000000758c00	mov	x0, x20
0000000000758c04	mov	x1, x19
0000000000758c08	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000758c0c	ldursb	w8, [x29, #-0x29]
0000000000758c10	tbz	w8, #0x1f, 0x758c1c
0000000000758c14	ldur	x0, [x29, #-0x40]
0000000000758c18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758c1c	ldp	x29, x30, [sp, #0xb0]
0000000000758c20	ldp	x20, x19, [sp, #0xa0]
0000000000758c24	ldp	x22, x21, [sp, #0x90]
0000000000758c28	add	sp, sp, #0xc0
0000000000758c2c	ret
0000000000758c30	mov	x19, x0
0000000000758c34	ldursb	w8, [x29, #-0x29]
0000000000758c38	tbz	w8, #0x1f, 0x758ca0
0000000000758c3c	ldur	x0, [x29, #-0x40]
0000000000758c40	b	0x758c9c
0000000000758c44	mov	x19, x0
0000000000758c48	ldrsb	w8, [sp, #0x17]
0000000000758c4c	tbz	w8, #0x1f, 0x758c60
0000000000758c50	ldr	x0, [sp]
0000000000758c54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758c58	b	0x758c60
0000000000758c5c	mov	x19, x0
0000000000758c60	ldrsb	w8, [sp, #0x67]
0000000000758c64	tbz	w8, #0x1f, 0x758c78
0000000000758c68	ldr	x0, [sp, #0x50]
0000000000758c6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758c70	b	0x758c78
0000000000758c74	mov	x19, x0
0000000000758c78	ldrsb	w8, [sp, #0x47]
0000000000758c7c	tbz	w8, #0x1f, 0x758c90
0000000000758c80	ldr	x0, [sp, #0x30]
0000000000758c84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758c88	b	0x758c90
0000000000758c8c	mov	x19, x0
0000000000758c90	ldrsb	w8, [sp, #0x2f]
0000000000758c94	tbz	w8, #0x1f, 0x758ca0
0000000000758c98	ldr	x0, [sp, #0x18]
0000000000758c9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758ca0	mov	x0, x19
0000000000758ca4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchArrowShaftSize::MDLSketchArrowShaftSize(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN23MDLSketchArrowShaftSizeC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000000a31a8	sub	sp, sp, #0x140
00000000000a31ac	stp	x22, x21, [sp, #0x110]
00000000000a31b0	stp	x20, x19, [sp, #0x120]
00000000000a31b4	stp	x29, x30, [sp, #0x130]
00000000000a31b8	add	x29, sp, #0x130
00000000000a31bc	mov	x19, x0
00000000000a31c0	str	w1, [x0, #0x8]
00000000000a31c4	stp	xzr, xzr, [x0, #0x18]
00000000000a31c8	str	xzr, [x0, #0x10]
00000000000a31cc	str	wzr, [x0, #0x28]
00000000000a31d0	adrp	x8, 2356 ; 0x9d7000
00000000000a31d4	add	x8, x8, #0xbe8
00000000000a31d8	add	x8, x8, #0x10
00000000000a31dc	str	x8, [x0]
00000000000a31e0	mov	x0, sp
00000000000a31e4	mov	x1, x2
00000000000a31e8	mov	w2, #0x8
00000000000a31ec	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a31f0	mov	x1, sp
00000000000a31f4	mov	x0, x19
00000000000a31f8	bl	__ZN12MDLSketchObj8GetFloatERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a31fc	str	d0, [x19, #0x30]
00000000000a3200	mov	x20, sp
00000000000a3204	mov	x1, sp
00000000000a3208	mov	x0, x19
00000000000a320c	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a3210	str	w0, [x19, #0x38]
00000000000a3214	adrp	x21, 2305 ; 0x9a4000
00000000000a3218	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a321c	ldr	x8, [x21]
00000000000a3220	str	x8, [sp]
00000000000a3224	ldr	x9, [x21, #0x18]
00000000000a3228	ldur	x8, [x8, #-0x18]
00000000000a322c	str	x9, [x20, x8]
00000000000a3230	add	x20, x20, #0x10
00000000000a3234	adrp	x8, 2357 ; 0x9d8000
00000000000a3238	add	x8, x8, #0x750
00000000000a323c	add	x8, x8, #0x10
00000000000a3240	str	x8, [sp, #0x10]
00000000000a3244	ldrsb	w8, [sp, #0x67]
00000000000a3248	tbz	w8, #0x1f, 0xa3254
00000000000a324c	ldr	x0, [sp, #0x50]
00000000000a3250	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a3254	mov	x0, x20
00000000000a3258	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a325c	add	x1, x21, #0x8
00000000000a3260	mov	x20, sp
00000000000a3264	mov	x0, sp
00000000000a3268	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a326c	add	x0, x20, #0x78
00000000000a3270	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a3274	mov	x0, x19
00000000000a3278	ldp	x29, x30, [sp, #0x130]
00000000000a327c	ldp	x20, x19, [sp, #0x120]
00000000000a3280	ldp	x22, x21, [sp, #0x110]
00000000000a3284	add	sp, sp, #0x140
00000000000a3288	ret
00000000000a328c	mov	x20, x0
00000000000a3290	b	0xa32a0
00000000000a3294	mov	x20, x0
00000000000a3298	mov	x0, sp
00000000000a329c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a32a0	mov	x0, x19
00000000000a32a4	bl	__ZN12MDLSketchObjD2Ev
00000000000a32a8	mov	x0, x20
00000000000a32ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchArrowShaftSize::~MDLSketchArrowShaftSize()`

- **符号原名**：`__ZN23MDLSketchArrowShaftSizeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000007594f0	stp	x29, x30, [sp, #-0x10]!
00000000007594f4	mov	x29, sp
00000000007594f8	bl	__ZN12MDLSketchObjD2Ev
00000000007594fc	ldp	x29, x30, [sp], #0x10
0000000000759500	b	0x889280 ; symbol stub for: __ZdlPv
```


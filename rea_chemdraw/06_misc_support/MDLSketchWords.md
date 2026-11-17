# 类反汇编规范：`MDLSketchWords`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchWords::MDLSketchWords(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 149 | Complex |
| `MDLSketchWords::MDLSketchWords(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchWords::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 80 | Complex |
| `MDLSketchWords::~MDLSketchWords()` | 15 | Medium |
| `MDLSketchWords::~MDLSketchWords()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchWords::MDLSketchWords(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14MDLSketchWordsC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：149 行

```asm
00000000000a19e4	sub	sp, sp, #0x180
00000000000a19e8	stp	x28, x27, [sp, #0x120]
00000000000a19ec	stp	x26, x25, [sp, #0x130]
00000000000a19f0	stp	x24, x23, [sp, #0x140]
00000000000a19f4	stp	x22, x21, [sp, #0x150]
00000000000a19f8	stp	x20, x19, [sp, #0x160]
00000000000a19fc	stp	x29, x30, [sp, #0x170]
00000000000a1a00	add	x29, sp, #0x170
00000000000a1a04	mov	x19, x0
00000000000a1a08	str	w1, [x0, #0x8]
00000000000a1a0c	stp	xzr, xzr, [x0, #0x18]
00000000000a1a10	str	xzr, [x0, #0x10]
00000000000a1a14	str	wzr, [x0, #0x28]
00000000000a1a18	adrp	x8, 2358 ; 0x9d7000
00000000000a1a1c	add	x8, x8, #0x768
00000000000a1a20	add	x8, x8, #0x10
00000000000a1a24	str	x8, [x0]
00000000000a1a28	mov	x20, x0
00000000000a1a2c	str	xzr, [x20, #0x30]!
00000000000a1a30	stp	xzr, xzr, [x0, #0x38]
00000000000a1a34	add	x21, sp, #0x10
00000000000a1a38	add	x0, sp, #0x10
00000000000a1a3c	mov	x1, x2
00000000000a1a40	mov	w2, #0x8
00000000000a1a44	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a1a48	ldr	x8, [sp, #0x10]
00000000000a1a4c	ldur	x8, [x8, #-0x18]
00000000000a1a50	add	x8, x21, x8
00000000000a1a54	ldrb	w8, [x8, #0x20]
00000000000a1a58	tbnz	w8, #0x1, 0xa1b28
00000000000a1a5c	add	x21, x19, #0x40
00000000000a1a60	add	x23, sp, #0x10
00000000000a1a64	mov	x24, #0x7ffffffffffffffc
00000000000a1a68	mov	x25, #0x3fffffffffffffff
00000000000a1a6c	add	x1, sp, #0x10
00000000000a1a70	mov	x0, x19
00000000000a1a74	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1a78	mov	x22, x0
00000000000a1a7c	ldp	x9, x8, [x19, #0x38]
00000000000a1a80	cmp	x9, x8
00000000000a1a84	b.hs	0xa1a94
00000000000a1a88	str	w22, [x9], #0x4
00000000000a1a8c	str	x9, [x19, #0x38]
00000000000a1a90	b	0xa1b14
00000000000a1a94	ldr	x0, [x20]
00000000000a1a98	sub	x10, x9, x0
00000000000a1a9c	asr	x26, x10, #2
00000000000a1aa0	add	x10, x26, #0x1
00000000000a1aa4	lsr	x11, x10, #62
00000000000a1aa8	cbnz	x11, 0xa1bac
00000000000a1aac	sub	x8, x8, x0
00000000000a1ab0	asr	x11, x8, #1
00000000000a1ab4	cmp	x11, x10
00000000000a1ab8	csel	x10, x11, x10, hi
00000000000a1abc	cmp	x8, x24
00000000000a1ac0	csel	x1, x10, x25, lo
00000000000a1ac4	cbz	x1, 0xa1adc
00000000000a1ac8	mov	x0, x21
00000000000a1acc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a1ad0	mov	x8, x0
00000000000a1ad4	ldp	x0, x9, [x19, #0x30]
00000000000a1ad8	b	0xa1ae0
00000000000a1adc	mov	x8, #0x0
00000000000a1ae0	add	x10, x8, x26, lsl #2
00000000000a1ae4	mov	x11, x10
00000000000a1ae8	str	w22, [x11], #0x4
00000000000a1aec	cmp	x9, x0
00000000000a1af0	b.eq	0xa1b00
00000000000a1af4	ldr	w12, [x9, #-0x4]!
00000000000a1af8	str	w12, [x10, #-0x4]!
00000000000a1afc	b	0xa1aec
00000000000a1b00	add	x8, x8, x1, lsl #2
00000000000a1b04	stp	x10, x11, [x19, #0x30]
00000000000a1b08	str	x8, [x19, #0x40]
00000000000a1b0c	cbz	x0, 0xa1b14
00000000000a1b10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1b14	ldr	x8, [sp, #0x10]
00000000000a1b18	ldur	x8, [x8, #-0x18]
00000000000a1b1c	add	x8, x23, x8
00000000000a1b20	ldrb	w8, [x8, #0x20]
00000000000a1b24	tbz	w8, #0x1, 0xa1a6c
00000000000a1b28	adrp	x21, 2307 ; 0x9a4000
00000000000a1b2c	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a1b30	ldr	x8, [x21]
00000000000a1b34	str	x8, [sp, #0x10]
00000000000a1b38	ldr	x9, [x21, #0x18]
00000000000a1b3c	ldur	x8, [x8, #-0x18]
00000000000a1b40	add	x22, sp, #0x10
00000000000a1b44	str	x9, [x22, x8]
00000000000a1b48	add	x20, x22, #0x10
00000000000a1b4c	adrp	x8, 2359 ; 0x9d8000
00000000000a1b50	add	x8, x8, #0x750
00000000000a1b54	add	x8, x8, #0x10
00000000000a1b58	str	x8, [sp, #0x20]
00000000000a1b5c	ldrsb	w8, [sp, #0x77]
00000000000a1b60	tbz	w8, #0x1f, 0xa1b6c
00000000000a1b64	ldr	x0, [sp, #0x60]
00000000000a1b68	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1b6c	mov	x0, x20
00000000000a1b70	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a1b74	add	x1, x21, #0x8
00000000000a1b78	add	x0, sp, #0x10
00000000000a1b7c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a1b80	add	x0, x22, #0x78
00000000000a1b84	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a1b88	mov	x0, x19
00000000000a1b8c	ldp	x29, x30, [sp, #0x170]
00000000000a1b90	ldp	x20, x19, [sp, #0x160]
00000000000a1b94	ldp	x22, x21, [sp, #0x150]
00000000000a1b98	ldp	x24, x23, [sp, #0x140]
00000000000a1b9c	ldp	x26, x25, [sp, #0x130]
00000000000a1ba0	ldp	x28, x27, [sp, #0x120]
00000000000a1ba4	add	sp, sp, #0x180
00000000000a1ba8	ret
00000000000a1bac	mov	x0, x20
00000000000a1bb0	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000a1bb4	brk	#0x1
00000000000a1bb8	mov	x21, x0
00000000000a1bbc	ldr	x0, [x20]
00000000000a1bc0	cbz	x0, 0xa1bcc
00000000000a1bc4	str	x0, [x19, #0x38]
00000000000a1bc8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1bcc	mov	x0, x19
00000000000a1bd0	bl	__ZN12MDLSketchObjD2Ev
00000000000a1bd4	mov	x0, x21
00000000000a1bd8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000000a1bdc	b	0xa1be0
00000000000a1be0	mov	x21, x0
00000000000a1be4	cmp	w1, #0x1
00000000000a1be8	b.ne	0xa1c2c
00000000000a1bec	mov	x0, x21
00000000000a1bf0	bl	0x8892f8 ; symbol stub for: ___cxa_get_exception_ptr
00000000000a1bf4	mov	x1, x0
00000000000a1bf8	mov	x0, sp
00000000000a1bfc	bl	0x888c68 ; symbol stub for: __ZNSt13runtime_errorC2ERKS_
00000000000a1c00	adrp	x8, 2333 ; 0x9be000
00000000000a1c04	add	x8, x8, #0x960
00000000000a1c08	add	x8, x8, #0x10
00000000000a1c0c	str	x8, [sp]
00000000000a1c10	mov	x0, x21
00000000000a1c14	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000a1c18	mov	x0, sp
00000000000a1c1c	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000000a1c20	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000a1c24	b	0xa1b28
00000000000a1c28	mov	x21, x0
00000000000a1c2c	add	x0, sp, #0x10
00000000000a1c30	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a1c34	b	0xa1bbc
```

### `MDLSketchWords::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14MDLSketchWords5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
0000000000753a1c	sub	sp, sp, #0x70
0000000000753a20	stp	x24, x23, [sp, #0x30]
0000000000753a24	stp	x22, x21, [sp, #0x40]
0000000000753a28	stp	x20, x19, [sp, #0x50]
0000000000753a2c	stp	x29, x30, [sp, #0x60]
0000000000753a30	add	x29, sp, #0x60
0000000000753a34	mov	x19, x1
0000000000753a38	mov	x20, x0
0000000000753a3c	mov	x21, x8
0000000000753a40	stp	xzr, xzr, [sp, #0x18]
0000000000753a44	str	xzr, [sp, #0x28]
0000000000753a48	ldp	x23, x8, [x0, #0x30]
0000000000753a4c	cmp	x23, x8
0000000000753a50	b.eq	0x753ae4
0000000000753a54	adrp	x8, 450 ; 0x915000
0000000000753a58	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000753a5c	adrp	x9, 450 ; 0x915000
0000000000753a60	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000753a64	cmp	w19, #0x2
0000000000753a68	csel	x22, x9, x8, eq
0000000000753a6c	mov	x24, sp
0000000000753a70	ldrb	w8, [sp, #0x2f]
0000000000753a74	sxtb	w9, w8
0000000000753a78	ldr	x10, [sp, #0x20]
0000000000753a7c	cmp	w9, #0x0
0000000000753a80	csel	x8, x10, x8, lt
0000000000753a84	cbz	x8, 0x753a94
0000000000753a88	add	x0, sp, #0x18
0000000000753a8c	mov	x1, x22
0000000000753a90	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000753a94	ldr	w2, [x23]
0000000000753a98	mov	x8, sp
0000000000753a9c	mov	x1, x19
0000000000753aa0	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000753aa4	ldrb	w8, [sp, #0x17]
0000000000753aa8	sxtb	w9, w8
0000000000753aac	ldp	x10, x11, [sp]
0000000000753ab0	cmp	w9, #0x0
0000000000753ab4	csel	x1, x10, x24, lt
0000000000753ab8	csel	x2, x11, x8, lt
0000000000753abc	add	x0, sp, #0x18
0000000000753ac0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000753ac4	ldrsb	w8, [sp, #0x17]
0000000000753ac8	tbz	w8, #0x1f, 0x753ad4
0000000000753acc	ldr	x0, [sp]
0000000000753ad0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753ad4	add	x23, x23, #0x4
0000000000753ad8	ldr	x8, [x20, #0x38]
0000000000753adc	cmp	x23, x8
0000000000753ae0	b.ne	0x753a70
0000000000753ae4	add	x2, sp, #0x18
0000000000753ae8	mov	x8, x21
0000000000753aec	mov	x0, x20
0000000000753af0	mov	x1, x19
0000000000753af4	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000753af8	ldrsb	w8, [sp, #0x2f]
0000000000753afc	tbz	w8, #0x1f, 0x753b08
0000000000753b00	ldr	x0, [sp, #0x18]
0000000000753b04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753b08	ldp	x29, x30, [sp, #0x60]
0000000000753b0c	ldp	x20, x19, [sp, #0x50]
0000000000753b10	ldp	x22, x21, [sp, #0x40]
0000000000753b14	ldp	x24, x23, [sp, #0x30]
0000000000753b18	add	sp, sp, #0x70
0000000000753b1c	ret
0000000000753b20	b	0x753b40
0000000000753b24	b	0x753b40
0000000000753b28	mov	x19, x0
0000000000753b2c	ldrsb	w8, [sp, #0x17]
0000000000753b30	tbz	w8, #0x1f, 0x753b44
0000000000753b34	ldr	x0, [sp]
0000000000753b38	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753b3c	b	0x753b44
0000000000753b40	mov	x19, x0
0000000000753b44	ldrsb	w8, [sp, #0x2f]
0000000000753b48	tbz	w8, #0x1f, 0x753b54
0000000000753b4c	ldr	x0, [sp, #0x18]
0000000000753b50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753b54	mov	x0, x19
0000000000753b58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchWords::~MDLSketchWords()`

- **符号原名**：`__ZN14MDLSketchWordsD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000759010	stp	x20, x19, [sp, #-0x20]!
0000000000759014	stp	x29, x30, [sp, #0x10]
0000000000759018	add	x29, sp, #0x10
000000000075901c	mov	x19, x0
0000000000759020	adrp	x8, 638 ; 0x9d7000
0000000000759024	add	x8, x8, #0x778
0000000000759028	str	x8, [x0]
000000000075902c	ldr	x0, [x0, #0x30]
0000000000759030	cbz	x0, 0x75903c
0000000000759034	str	x0, [x19, #0x38]
0000000000759038	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075903c	mov	x0, x19
0000000000759040	bl	__ZN12MDLSketchObjD2Ev
0000000000759044	ldp	x29, x30, [sp, #0x10]
0000000000759048	ldp	x20, x19, [sp], #0x20
000000000075904c	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MDLSketchWords::~MDLSketchWords()`

- **符号原名**：`__ZN14MDLSketchWordsD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000758fd4	stp	x20, x19, [sp, #-0x20]!
0000000000758fd8	stp	x29, x30, [sp, #0x10]
0000000000758fdc	add	x29, sp, #0x10
0000000000758fe0	mov	x19, x0
0000000000758fe4	adrp	x8, 639 ; 0x9d7000
0000000000758fe8	add	x8, x8, #0x778
0000000000758fec	str	x8, [x0]
0000000000758ff0	ldr	x0, [x0, #0x30]
0000000000758ff4	cbz	x0, 0x759000
0000000000758ff8	str	x0, [x19, #0x38]
0000000000758ffc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000759000	mov	x0, x19
0000000000759004	ldp	x29, x30, [sp, #0x10]
0000000000759008	ldp	x20, x19, [sp], #0x20
000000000075900c	b	__ZN12MDLSketchObjD2Ev
```


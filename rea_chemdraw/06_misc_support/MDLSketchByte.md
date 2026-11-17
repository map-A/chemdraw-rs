# 类反汇编规范：`MDLSketchByte`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchByte::MDLSketchByte(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFormat)` | 425 | Complex |
| `MDLSketchByte::MDLSketchByte(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFormat)` | 1 | Trivial/Inline |
| `MDLSketchByte::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 135 | Complex |
| `MDLSketchByte::~MDLSketchByte()` | 1 | Trivial/Inline |
| `MDLSketchByte::~MDLSketchByte()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchByte::MDLSketchByte(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFormat)`

- **符号原名**：`__ZN13MDLSketchByteC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE15MDLSketchFormat`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：425 行

```asm
00000000000a09b8	sub	sp, sp, #0x140
00000000000a09bc	stp	x22, x21, [sp, #0x110]
00000000000a09c0	stp	x20, x19, [sp, #0x120]
00000000000a09c4	stp	x29, x30, [sp, #0x130]
00000000000a09c8	add	x29, sp, #0x130
00000000000a09cc	mov	x20, x2
00000000000a09d0	mov	x19, x0
00000000000a09d4	str	w1, [x0, #0x8]
00000000000a09d8	stp	xzr, xzr, [x0, #0x18]
00000000000a09dc	str	xzr, [x0, #0x10]
00000000000a09e0	str	wzr, [x0, #0x28]
00000000000a09e4	adrp	x8, 2359 ; 0x9d7000
00000000000a09e8	add	x8, x8, #0x600
00000000000a09ec	add	x8, x8, #0x10
00000000000a09f0	str	x8, [x0]
00000000000a09f4	cmp	w3, #0x2
00000000000a09f8	b.ne	0xa0a58
00000000000a09fc	sub	w8, w1, #0x28
00000000000a0a00	cmp	w8, #0x4
00000000000a0a04	b.hi	0xa0ae0
00000000000a0a08	adrp	x9, 2233 ; 0x959000
00000000000a0a0c	add	x9, x9, #0x5ae
00000000000a0a10	adr	x10, #16
00000000000a0a14	ldrb	w11, [x9, x8]
00000000000a0a18	add	x10, x10, x11, lsl #2
00000000000a0a1c	br	x10
00000000000a0a20	ldrsb	w8, [x20, #0x17]
00000000000a0a24	tbnz	w8, #0x1f, 0xa0c8c
00000000000a0a28	cmp	w8, #0x6
00000000000a0a2c	b.ne	0xa0ce8
00000000000a0a30	ldr	w8, [x20]
00000000000a0a34	mov	w9, #0x6972
00000000000a0a38	movk	w9, #0x676e, lsl #16
00000000000a0a3c	orr	w9, w9, #0x1
00000000000a0a40	eor	w9, w8, w9
00000000000a0a44	ldrh	w8, [x20, #0x4]
00000000000a0a48	mov	w10, #0x656c
00000000000a0a4c	eor	w10, w8, w10
00000000000a0a50	mov	x8, x20
00000000000a0a54	b	0xa0cbc
00000000000a0a58	mov	x0, sp
00000000000a0a5c	mov	x1, x20
00000000000a0a60	mov	w2, #0x8
00000000000a0a64	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a0a68	mov	x20, sp
00000000000a0a6c	mov	x1, sp
00000000000a0a70	mov	x0, x19
00000000000a0a74	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a0a78	str	w0, [x19, #0x2c]
00000000000a0a7c	adrp	x21, 2308 ; 0x9a4000
00000000000a0a80	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a0a84	ldr	x8, [x21]
00000000000a0a88	str	x8, [sp]
00000000000a0a8c	ldr	x9, [x21, #0x18]
00000000000a0a90	ldur	x8, [x8, #-0x18]
00000000000a0a94	str	x9, [x20, x8]
00000000000a0a98	add	x20, x20, #0x10
00000000000a0a9c	adrp	x8, 2360 ; 0x9d8000
00000000000a0aa0	add	x8, x8, #0x750
00000000000a0aa4	add	x8, x8, #0x10
00000000000a0aa8	str	x8, [sp, #0x10]
00000000000a0aac	ldrsb	w8, [sp, #0x67]
00000000000a0ab0	tbz	w8, #0x1f, 0xa0abc
00000000000a0ab4	ldr	x0, [sp, #0x50]
00000000000a0ab8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a0abc	mov	x0, x20
00000000000a0ac0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a0ac4	add	x1, x21, #0x8
00000000000a0ac8	mov	x20, sp
00000000000a0acc	mov	x0, sp
00000000000a0ad0	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a0ad4	add	x0, x20, #0x78
00000000000a0ad8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a0adc	b	0xa1018
00000000000a0ae0	cmp	w1, #0x54
00000000000a0ae4	b.ne	0xa0b30
00000000000a0ae8	ldrsb	w8, [x20, #0x17]
00000000000a0aec	tbnz	w8, #0x1f, 0xa0c04
00000000000a0af0	and	w9, w8, #0xff
00000000000a0af4	mov	x8, x20
00000000000a0af8	cmp	w9, #0x4
00000000000a0afc	b.eq	0xa0c4c
00000000000a0b00	cmp	w9, #0x5
00000000000a0b04	b.ne	0xa0c60
00000000000a0b08	ldr	w8, [x20]
00000000000a0b0c	mov	w9, #0x4f53
00000000000a0b10	movk	w9, #0x494c, lsl #16
00000000000a0b14	eor	w8, w8, w9
00000000000a0b18	ldrb	w9, [x20, #0x4]
00000000000a0b1c	mov	w10, #0x44
00000000000a0b20	eor	w9, w9, w10
00000000000a0b24	orr	w8, w8, w9
00000000000a0b28	cbnz	w8, 0xa0c60
00000000000a0b2c	b	0xa1010
00000000000a0b30	mov	x0, sp
00000000000a0b34	mov	x1, x20
00000000000a0b38	mov	w2, #0x8
00000000000a0b3c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a0b40	mov	x20, sp
00000000000a0b44	mov	x1, sp
00000000000a0b48	mov	x0, x19
00000000000a0b4c	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a0b50	b	0xa0a78
00000000000a0b54	ldrsb	w8, [x20, #0x17]
00000000000a0b58	tbnz	w8, #0x1f, 0xa0d2c
00000000000a0b5c	and	w9, w8, #0xff
00000000000a0b60	cmp	w9, #0x2
00000000000a0b64	b.eq	0xa0e9c
00000000000a0b68	mov	x8, x20
00000000000a0b6c	cmp	w9, #0x4
00000000000a0b70	b.eq	0xa0d58
00000000000a0b74	b	0xa0eac
00000000000a0b78	ldrsb	w8, [x20, #0x17]
00000000000a0b7c	tbnz	w8, #0x1f, 0xa0d70
00000000000a0b80	and	w9, w8, #0xff
00000000000a0b84	mov	x8, x20
00000000000a0b88	cmp	w9, #0x4
00000000000a0b8c	b.eq	0xa0db8
00000000000a0b90	cmp	w9, #0x5
00000000000a0b94	b.ne	0xa0dcc
00000000000a0b98	ldr	w8, [x20]
00000000000a0b9c	mov	w9, #0x6863
00000000000a0ba0	movk	w9, #0x6961, lsl #16
00000000000a0ba4	eor	w8, w8, w9
00000000000a0ba8	ldrb	w9, [x20, #0x4]
00000000000a0bac	mov	w10, #0x6e
00000000000a0bb0	eor	w9, w9, w10
00000000000a0bb4	orr	w8, w8, w9
00000000000a0bb8	cbnz	w8, 0xa0dcc
00000000000a0bbc	b	0xa0de0
00000000000a0bc0	ldrsb	w8, [x20, #0x17]
00000000000a0bc4	tbnz	w8, #0x1f, 0xa0de8
00000000000a0bc8	and	w8, w8, #0xff
00000000000a0bcc	cmp	w8, #0x4
00000000000a0bd0	b.eq	0xa0edc
00000000000a0bd4	cmp	w8, #0x5
00000000000a0bd8	b.eq	0xa0e18
00000000000a0bdc	b	0xa0ef0
00000000000a0be0	ldrsb	w8, [x20, #0x17]
00000000000a0be4	tbnz	w8, #0x1f, 0xa0e3c
00000000000a0be8	and	w9, w8, #0xff
00000000000a0bec	cmp	w9, #0x6
00000000000a0bf0	b.eq	0xa0ef8
00000000000a0bf4	mov	x8, x20
00000000000a0bf8	cmp	w9, #0x8
00000000000a0bfc	b.eq	0xa0e7c
00000000000a0c00	b	0xa0f1c
00000000000a0c04	ldr	x8, [x20, #0x8]
00000000000a0c08	cmp	x8, #0x4
00000000000a0c0c	b.eq	0xa0c48
00000000000a0c10	cmp	x8, #0x5
00000000000a0c14	b.ne	0xa0c60
00000000000a0c18	ldr	x9, [x20]
00000000000a0c1c	ldr	w10, [x9]
00000000000a0c20	mov	w11, #0x4f53
00000000000a0c24	movk	w11, #0x494c, lsl #16
00000000000a0c28	eor	w10, w10, w11
00000000000a0c2c	ldrb	w9, [x9, #0x4]
00000000000a0c30	mov	w11, #0x44
00000000000a0c34	eor	w9, w9, w11
00000000000a0c38	orr	w9, w10, w9
00000000000a0c3c	cbz	w9, 0xa1010
00000000000a0c40	cmp	x8, #0x4
00000000000a0c44	b.ne	0xa0c60
00000000000a0c48	ldr	x8, [x20]
00000000000a0c4c	ldr	w8, [x8]
00000000000a0c50	mov	w9, #0x4144
00000000000a0c54	movk	w9, #0x4853, lsl #16
00000000000a0c58	cmp	w8, w9
00000000000a0c5c	b.eq	0xa0ef0
00000000000a0c60	adrp	x1, 2168 ; 0x918000
00000000000a0c64	add	x1, x1, #0x49a ; literal pool for: "DOT"
00000000000a0c68	mov	x0, x20
00000000000a0c6c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000a0c70	cbnz	w0, 0xa0ed4
00000000000a0c74	adrp	x1, 2168 ; 0x918000
00000000000a0c78	add	x1, x1, #0x49e ; literal pool for: "DASH_DOT"
00000000000a0c7c	mov	x0, x20
00000000000a0c80	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000a0c84	cbnz	w0, 0xa0f30
00000000000a0c88	b	0xa1010
00000000000a0c8c	ldr	x8, [x20, #0x8]
00000000000a0c90	cmp	x8, #0x6
00000000000a0c94	b.ne	0xa0ce8
00000000000a0c98	ldr	x8, [x20]
00000000000a0c9c	ldr	w9, [x8]
00000000000a0ca0	mov	w10, #0x6972
00000000000a0ca4	movk	w10, #0x676e, lsl #16
00000000000a0ca8	orr	w10, w10, #0x1
00000000000a0cac	eor	w9, w9, w10
00000000000a0cb0	ldrh	w10, [x8, #0x4]
00000000000a0cb4	mov	w11, #0x656c
00000000000a0cb8	eor	w10, w10, w11
00000000000a0cbc	orr	w9, w9, w10
00000000000a0cc0	cbz	w9, 0xa1010
00000000000a0cc4	ldr	w9, [x8]
00000000000a0cc8	mov	w10, #0x6f64
00000000000a0ccc	movk	w10, #0x6275, lsl #16
00000000000a0cd0	eor	w9, w9, w10
00000000000a0cd4	ldrh	w8, [x8, #0x4]
00000000000a0cd8	mov	w10, #0x656c
00000000000a0cdc	eor	w8, w8, w10
00000000000a0ce0	orr	w8, w9, w8
00000000000a0ce4	cbz	w8, 0xa0ef0
00000000000a0ce8	adrp	x1, 2168 ; 0x918000
00000000000a0cec	add	x1, x1, #0x4b5 ; literal pool for: "triple"
00000000000a0cf0	mov	x0, x20
00000000000a0cf4	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000a0cf8	cbnz	w0, 0xa0ed4
00000000000a0cfc	adrp	x1, 2168 ; 0x918000
00000000000a0d00	add	x1, x1, #0x4bc ; literal pool for: "aromatic"
00000000000a0d04	mov	x0, x20
00000000000a0d08	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000a0d0c	cbnz	w0, 0xa0f30
00000000000a0d10	adrp	x1, 2168 ; 0x918000
00000000000a0d14	add	x1, x1, #0x4c5 ; literal pool for: "sgl/dbl"
00000000000a0d18	mov	x0, x20
00000000000a0d1c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000a0d20	cbz	w0, 0xa0f8c
00000000000a0d24	mov	w8, #0x5
00000000000a0d28	b	0xa1014
00000000000a0d2c	ldr	x8, [x20, #0x8]
00000000000a0d30	cmp	x8, #0x2
00000000000a0d34	b.ne	0xa0d4c
00000000000a0d38	ldr	x9, [x20]
00000000000a0d3c	ldrh	w9, [x9]
00000000000a0d40	mov	w10, #0x7075
00000000000a0d44	cmp	w9, w10
00000000000a0d48	b.eq	0xa1010
00000000000a0d4c	cmp	x8, #0x4
00000000000a0d50	b.ne	0xa0eac
00000000000a0d54	ldr	x8, [x20]
00000000000a0d58	ldr	w8, [x8]
00000000000a0d5c	mov	w9, #0x6f64
00000000000a0d60	movk	w9, #0x6e77, lsl #16
00000000000a0d64	cmp	w8, w9
00000000000a0d68	b.ne	0xa0eac
00000000000a0d6c	b	0xa0fa0
00000000000a0d70	ldr	x8, [x20, #0x8]
00000000000a0d74	cmp	x8, #0x4
00000000000a0d78	b.eq	0xa0db4
00000000000a0d7c	cmp	x8, #0x5
00000000000a0d80	b.ne	0xa0dcc
00000000000a0d84	ldr	x9, [x20]
00000000000a0d88	ldr	w10, [x9]
00000000000a0d8c	mov	w11, #0x6863
00000000000a0d90	movk	w11, #0x6961, lsl #16
00000000000a0d94	eor	w10, w10, w11
00000000000a0d98	ldrb	w9, [x9, #0x4]
00000000000a0d9c	mov	w11, #0x6e
; ... (truncated 175 instructions)
```

### `MDLSketchByte::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK13MDLSketchByte5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：135 行

```asm
0000000000752c30	sub	sp, sp, #0x70
0000000000752c34	stp	x22, x21, [sp, #0x40]
0000000000752c38	stp	x20, x19, [sp, #0x50]
0000000000752c3c	stp	x29, x30, [sp, #0x60]
0000000000752c40	add	x29, sp, #0x60
0000000000752c44	mov	x19, x1
0000000000752c48	mov	x20, x0
0000000000752c4c	mov	x21, x8
0000000000752c50	stp	xzr, xzr, [sp, #0x20]
0000000000752c54	str	xzr, [sp, #0x30]
0000000000752c58	cmp	w1, #0x2
0000000000752c5c	b.ne	0x752ca4
0000000000752c60	ldr	w9, [x20, #0x8]
0000000000752c64	sub	w8, w9, #0x28
0000000000752c68	cmp	w8, #0x4
0000000000752c6c	b.hi	0x752cc8
0000000000752c70	adrp	x9, 538 ; 0x96c000
0000000000752c74	add	x9, x9, #0xedc
0000000000752c78	adr	x10, #16
0000000000752c7c	ldrb	w11, [x9, x8]
0000000000752c80	add	x10, x10, x11, lsl #2
0000000000752c84	br	x10
0000000000752c88	ldr	w8, [x20, #0x2c]
0000000000752c8c	sub	w8, w8, #0x2
0000000000752c90	cmp	w8, #0x9
0000000000752c94	b.hs	0x752ddc
0000000000752c98	adrp	x9, 645 ; 0x9d7000
0000000000752c9c	add	x9, x9, #0xd68
0000000000752ca0	b	0x752d04
0000000000752ca4	ldr	w2, [x20, #0x2c]
0000000000752ca8	add	x8, sp, #0x8
0000000000752cac	mov	x1, x19
0000000000752cb0	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000752cb4	ldur	q0, [sp, #0x8]
0000000000752cb8	str	q0, [sp, #0x20]
0000000000752cbc	ldr	x8, [sp, #0x18]
0000000000752cc0	str	x8, [sp, #0x30]
0000000000752cc4	b	0x752df8
0000000000752cc8	cmp	w9, #0x54
0000000000752ccc	b.ne	0x752dc0
0000000000752cd0	ldr	w8, [x20, #0x2c]
0000000000752cd4	sub	w8, w8, #0x1
0000000000752cd8	cmp	w8, #0x2
0000000000752cdc	b.hi	0x752de8
0000000000752ce0	adrp	x9, 645 ; 0x9d7000
0000000000752ce4	add	x9, x9, #0xd50
0000000000752ce8	b	0x752d04
0000000000752cec	ldr	w8, [x20, #0x2c]
0000000000752cf0	sub	w8, w8, #0x1
0000000000752cf4	cmp	w8, #0x6
0000000000752cf8	b.hs	0x752dd0
0000000000752cfc	adrp	x9, 645 ; 0x9d7000
0000000000752d00	add	x9, x9, #0xdb0
0000000000752d04	ldr	x1, [x9, w8, sxtw #3]
0000000000752d08	b	0x752df0
0000000000752d0c	ldrsw	x8, [x20, #0x2c]
0000000000752d10	cmp	w8, #0x3
0000000000752d14	b.hs	0x752dd0
0000000000752d18	adrp	x9, 645 ; 0x9d7000
0000000000752d1c	add	x9, x9, #0xde0
0000000000752d20	ldr	x1, [x9, x8, lsl #3]
0000000000752d24	b	0x752df0
0000000000752d28	ldr	w8, [x20, #0x2c]
0000000000752d2c	adrp	x9, 454 ; 0x918000
0000000000752d30	add	x9, x9, #0x4fb ; literal pool for: "either"
0000000000752d34	adrp	x10, 454 ; 0x918000
0000000000752d38	add	x10, x10, #0x50c ; literal pool for: "chain"
0000000000752d3c	cmp	w8, #0x2
0000000000752d40	csel	x9, x10, x9, eq
0000000000752d44	adrp	x10, 454 ; 0x918000
0000000000752d48	add	x10, x10, #0x517 ; literal pool for: "ring"
0000000000752d4c	cmp	w8, #0x1
0000000000752d50	csel	x1, x10, x9, eq
0000000000752d54	b	0x752df0
0000000000752d58	ldr	w8, [x20, #0x2c]
0000000000752d5c	adrp	x9, 454 ; 0x918000
0000000000752d60	add	x9, x9, #0x51c ; literal pool for: "center"
0000000000752d64	adrp	x10, 454 ; 0x918000
0000000000752d68	add	x10, x10, #0x537 ; literal pool for: "change"
0000000000752d6c	adrp	x11, 454 ; 0x918000
0000000000752d70	add	x11, x11, #0x548 ; literal pool for: "make/break&change"
0000000000752d74	cmp	w8, #0xf
0000000000752d78	adrp	x12, 454 ; 0x918000
0000000000752d7c	add	x12, x12, #0x53e ; literal pool for: "notcenter"
0000000000752d80	csel	x12, x12, x9, eq
0000000000752d84	cmp	w8, #0xd
0000000000752d88	csel	x11, x11, x12, eq
0000000000752d8c	cmp	w8, #0x8
0000000000752d90	csel	x10, x10, x11, eq
0000000000752d94	adrp	x11, 454 ; 0x918000
0000000000752d98	add	x11, x11, #0x523 ; literal pool for: "nochange"
0000000000752d9c	adrp	x12, 454 ; 0x918000
0000000000752da0	add	x12, x12, #0x52c ; literal pool for: "make/break"
0000000000752da4	cmp	w8, #0x4
0000000000752da8	csel	x9, x12, x9, eq
0000000000752dac	cmp	w8, #0x2
0000000000752db0	csel	x9, x11, x9, eq
0000000000752db4	cmp	w8, #0x7
0000000000752db8	csel	x1, x10, x9, gt
0000000000752dbc	b	0x752df0
0000000000752dc0	ldr	w2, [x20, #0x2c]
0000000000752dc4	add	x8, sp, #0x8
0000000000752dc8	mov	w1, #0x2
0000000000752dcc	b	0x752cb0
0000000000752dd0	adrp	x1, 454 ; 0x918000
0000000000752dd4	add	x1, x1, #0x4fb ; literal pool for: "either"
0000000000752dd8	b	0x752df0
0000000000752ddc	adrp	x1, 454 ; 0x918000
0000000000752de0	add	x1, x1, #0x4a7 ; literal pool for: "single"
0000000000752de4	b	0x752df0
0000000000752de8	adrp	x1, 511 ; 0x951000
0000000000752dec	add	x1, x1, #0x121 ; literal pool for: "solid"
0000000000752df0	add	x0, sp, #0x20
0000000000752df4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000752df8	add	x2, sp, #0x20
0000000000752dfc	mov	x8, x21
0000000000752e00	mov	x0, x20
0000000000752e04	mov	x1, x19
0000000000752e08	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000752e0c	ldrsb	w8, [sp, #0x37]
0000000000752e10	tbz	w8, #0x1f, 0x752e1c
0000000000752e14	ldr	x0, [sp, #0x20]
0000000000752e18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000752e1c	ldp	x29, x30, [sp, #0x60]
0000000000752e20	ldp	x20, x19, [sp, #0x50]
0000000000752e24	ldp	x22, x21, [sp, #0x40]
0000000000752e28	add	sp, sp, #0x70
0000000000752e2c	ret
0000000000752e30	mov	x19, x0
0000000000752e34	ldrsb	w8, [sp, #0x37]
0000000000752e38	tbz	w8, #0x1f, 0x752e44
0000000000752e3c	ldr	x0, [sp, #0x20]
0000000000752e40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000752e44	mov	x0, x19
0000000000752e48	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchByte::~MDLSketchByte()`

- **符号原名**：`__ZN13MDLSketchByteD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000758efc	stp	x29, x30, [sp, #-0x10]!
0000000000758f00	mov	x29, sp
0000000000758f04	bl	__ZN12MDLSketchObjD2Ev
0000000000758f08	ldp	x29, x30, [sp], #0x10
0000000000758f0c	b	0x889280 ; symbol stub for: __ZdlPv
```


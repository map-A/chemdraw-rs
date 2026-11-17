# 类反汇编规范：`MDLSketchCountedPointPairs`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchCountedPointPairs::MDLSketchCountedPointPairs(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 277 | Complex |
| `MDLSketchCountedPointPairs::MDLSketchCountedPointPairs(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchCountedPointPairs::Offset(double, double)` | 21 | Medium |
| `MDLSketchCountedPointPairs::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 97 | Complex |
| `MDLSketchCountedPointPairs::~MDLSketchCountedPointPairs()` | 15 | Medium |
| `MDLSketchCountedPointPairs::~MDLSketchCountedPointPairs()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchCountedPointPairs::MDLSketchCountedPointPairs(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN26MDLSketchCountedPointPairsC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：277 行

```asm
00000000000a2c24	sub	sp, sp, #0x170
00000000000a2c28	stp	x28, x27, [sp, #0x110]
00000000000a2c2c	stp	x26, x25, [sp, #0x120]
00000000000a2c30	stp	x24, x23, [sp, #0x130]
00000000000a2c34	stp	x22, x21, [sp, #0x140]
00000000000a2c38	stp	x20, x19, [sp, #0x150]
00000000000a2c3c	stp	x29, x30, [sp, #0x160]
00000000000a2c40	add	x29, sp, #0x160
00000000000a2c44	mov	x19, x0
00000000000a2c48	str	w1, [x0, #0x8]
00000000000a2c4c	stp	xzr, xzr, [x0, #0x18]
00000000000a2c50	str	wzr, [x0, #0x28]
00000000000a2c54	str	xzr, [x0, #0x10]
00000000000a2c58	adrp	x8, 2357 ; 0x9d7000
00000000000a2c5c	add	x8, x8, #0xcc0
00000000000a2c60	add	x8, x8, #0x10
00000000000a2c64	str	x8, [x0]
00000000000a2c68	mov	x20, x0
00000000000a2c6c	str	xzr, [x20, #0x30]!
00000000000a2c70	stp	xzr, xzr, [x0, #0x38]
00000000000a2c74	ldrb	w8, [x2, #0x17]
00000000000a2c78	sxtb	w9, w8
00000000000a2c7c	ldr	x10, [x2, #0x8]
00000000000a2c80	cmp	w9, #0x0
00000000000a2c84	csel	x8, x10, x8, lt
00000000000a2c88	cbz	x8, 0xa2fd0
00000000000a2c8c	mov	x0, sp
00000000000a2c90	mov	x1, x2
00000000000a2c94	mov	w2, #0x8
00000000000a2c98	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a2c9c	mov	x1, sp
00000000000a2ca0	mov	x0, x19
00000000000a2ca4	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a2ca8	mov	x21, x0
00000000000a2cac	cmp	w0, #0x1
00000000000a2cb0	b.lt	0xa2f70
00000000000a2cb4	mov	w24, #0x0
00000000000a2cb8	add	x22, x19, #0x40
00000000000a2cbc	mov	x25, #0x7ffffffffffffffc
00000000000a2cc0	mov	x26, #0x3fffffffffffffff
00000000000a2cc4	mov	x1, sp
00000000000a2cc8	mov	x0, x19
00000000000a2ccc	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a2cd0	mov	x23, x0
00000000000a2cd4	ldp	x9, x8, [x19, #0x38]
00000000000a2cd8	cmp	x9, x8
00000000000a2cdc	b.hs	0xa2cec
00000000000a2ce0	str	w23, [x9], #0x4
00000000000a2ce4	str	x9, [x19, #0x38]
00000000000a2ce8	b	0xa2d6c
00000000000a2cec	ldr	x0, [x20]
00000000000a2cf0	sub	x10, x9, x0
00000000000a2cf4	asr	x27, x10, #2
00000000000a2cf8	add	x10, x27, #0x1
00000000000a2cfc	lsr	x11, x10, #62
00000000000a2d00	cbnz	x11, 0xa3018
00000000000a2d04	sub	x8, x8, x0
00000000000a2d08	asr	x11, x8, #1
00000000000a2d0c	cmp	x11, x10
00000000000a2d10	csel	x10, x11, x10, hi
00000000000a2d14	cmp	x8, x25
00000000000a2d18	csel	x1, x10, x26, lo
00000000000a2d1c	cbz	x1, 0xa2d34
00000000000a2d20	mov	x0, x22
00000000000a2d24	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a2d28	mov	x8, x0
00000000000a2d2c	ldp	x0, x9, [x19, #0x30]
00000000000a2d30	b	0xa2d38
00000000000a2d34	mov	x8, #0x0
00000000000a2d38	add	x10, x8, x27, lsl #2
00000000000a2d3c	mov	x11, x10
00000000000a2d40	str	w23, [x11], #0x4
00000000000a2d44	cmp	x9, x0
00000000000a2d48	b.eq	0xa2d58
00000000000a2d4c	ldr	w12, [x9, #-0x4]!
00000000000a2d50	str	w12, [x10, #-0x4]!
00000000000a2d54	b	0xa2d44
00000000000a2d58	add	x8, x8, x1, lsl #2
00000000000a2d5c	stp	x10, x11, [x19, #0x30]
00000000000a2d60	str	x8, [x19, #0x40]
00000000000a2d64	cbz	x0, 0xa2d6c
00000000000a2d68	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2d6c	mov	x1, sp
00000000000a2d70	mov	x0, x19
00000000000a2d74	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a2d78	mov	x23, x0
00000000000a2d7c	ldp	x9, x8, [x19, #0x38]
00000000000a2d80	cmp	x9, x8
00000000000a2d84	b.hs	0xa2d94
00000000000a2d88	str	w23, [x9], #0x4
00000000000a2d8c	str	x9, [x19, #0x38]
00000000000a2d90	b	0xa2e14
00000000000a2d94	ldr	x0, [x20]
00000000000a2d98	sub	x10, x9, x0
00000000000a2d9c	asr	x27, x10, #2
00000000000a2da0	add	x10, x27, #0x1
00000000000a2da4	lsr	x11, x10, #62
00000000000a2da8	cbnz	x11, 0xa300c
00000000000a2dac	sub	x8, x8, x0
00000000000a2db0	asr	x11, x8, #1
00000000000a2db4	cmp	x11, x10
00000000000a2db8	csel	x10, x11, x10, hi
00000000000a2dbc	cmp	x8, x25
00000000000a2dc0	csel	x1, x10, x26, lo
00000000000a2dc4	cbz	x1, 0xa2ddc
00000000000a2dc8	mov	x0, x22
00000000000a2dcc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a2dd0	mov	x8, x0
00000000000a2dd4	ldp	x0, x9, [x19, #0x30]
00000000000a2dd8	b	0xa2de0
00000000000a2ddc	mov	x8, #0x0
00000000000a2de0	add	x10, x8, x27, lsl #2
00000000000a2de4	mov	x11, x10
00000000000a2de8	str	w23, [x11], #0x4
00000000000a2dec	cmp	x9, x0
00000000000a2df0	b.eq	0xa2e00
00000000000a2df4	ldr	w12, [x9, #-0x4]!
00000000000a2df8	str	w12, [x10, #-0x4]!
00000000000a2dfc	b	0xa2dec
00000000000a2e00	add	x8, x8, x1, lsl #2
00000000000a2e04	stp	x10, x11, [x19, #0x30]
00000000000a2e08	str	x8, [x19, #0x40]
00000000000a2e0c	cbz	x0, 0xa2e14
00000000000a2e10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2e14	mov	x1, sp
00000000000a2e18	mov	x0, x19
00000000000a2e1c	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a2e20	mov	x23, x0
00000000000a2e24	ldp	x9, x8, [x19, #0x38]
00000000000a2e28	cmp	x9, x8
00000000000a2e2c	b.hs	0xa2e3c
00000000000a2e30	str	w23, [x9], #0x4
00000000000a2e34	str	x9, [x19, #0x38]
00000000000a2e38	b	0xa2ebc
00000000000a2e3c	ldr	x0, [x20]
00000000000a2e40	sub	x10, x9, x0
00000000000a2e44	asr	x27, x10, #2
00000000000a2e48	add	x10, x27, #0x1
00000000000a2e4c	lsr	x11, x10, #62
00000000000a2e50	cbnz	x11, 0xa3000
00000000000a2e54	sub	x8, x8, x0
00000000000a2e58	asr	x11, x8, #1
00000000000a2e5c	cmp	x11, x10
00000000000a2e60	csel	x10, x11, x10, hi
00000000000a2e64	cmp	x8, x25
00000000000a2e68	csel	x1, x10, x26, lo
00000000000a2e6c	cbz	x1, 0xa2e84
00000000000a2e70	mov	x0, x22
00000000000a2e74	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a2e78	mov	x8, x0
00000000000a2e7c	ldp	x0, x9, [x19, #0x30]
00000000000a2e80	b	0xa2e88
00000000000a2e84	mov	x8, #0x0
00000000000a2e88	add	x10, x8, x27, lsl #2
00000000000a2e8c	mov	x11, x10
00000000000a2e90	str	w23, [x11], #0x4
00000000000a2e94	cmp	x9, x0
00000000000a2e98	b.eq	0xa2ea8
00000000000a2e9c	ldr	w12, [x9, #-0x4]!
00000000000a2ea0	str	w12, [x10, #-0x4]!
00000000000a2ea4	b	0xa2e94
00000000000a2ea8	add	x8, x8, x1, lsl #2
00000000000a2eac	stp	x10, x11, [x19, #0x30]
00000000000a2eb0	str	x8, [x19, #0x40]
00000000000a2eb4	cbz	x0, 0xa2ebc
00000000000a2eb8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2ebc	mov	x1, sp
00000000000a2ec0	mov	x0, x19
00000000000a2ec4	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a2ec8	mov	x23, x0
00000000000a2ecc	ldp	x9, x8, [x19, #0x38]
00000000000a2ed0	cmp	x9, x8
00000000000a2ed4	b.hs	0xa2ee4
00000000000a2ed8	str	w23, [x9], #0x4
00000000000a2edc	str	x9, [x19, #0x38]
00000000000a2ee0	b	0xa2f64
00000000000a2ee4	ldr	x0, [x20]
00000000000a2ee8	sub	x10, x9, x0
00000000000a2eec	asr	x27, x10, #2
00000000000a2ef0	add	x10, x27, #0x1
00000000000a2ef4	lsr	x11, x10, #62
00000000000a2ef8	cbnz	x11, 0xa2ff4
00000000000a2efc	sub	x8, x8, x0
00000000000a2f00	asr	x11, x8, #1
00000000000a2f04	cmp	x11, x10
00000000000a2f08	csel	x10, x11, x10, hi
00000000000a2f0c	cmp	x8, x25
00000000000a2f10	csel	x1, x10, x26, lo
00000000000a2f14	cbz	x1, 0xa2f2c
00000000000a2f18	mov	x0, x22
00000000000a2f1c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a2f20	mov	x8, x0
00000000000a2f24	ldp	x0, x9, [x19, #0x30]
00000000000a2f28	b	0xa2f30
00000000000a2f2c	mov	x8, #0x0
00000000000a2f30	add	x10, x8, x27, lsl #2
00000000000a2f34	mov	x11, x10
00000000000a2f38	str	w23, [x11], #0x4
00000000000a2f3c	cmp	x9, x0
00000000000a2f40	b.eq	0xa2f50
00000000000a2f44	ldr	w12, [x9, #-0x4]!
00000000000a2f48	str	w12, [x10, #-0x4]!
00000000000a2f4c	b	0xa2f3c
00000000000a2f50	add	x8, x8, x1, lsl #2
00000000000a2f54	stp	x10, x11, [x19, #0x30]
00000000000a2f58	str	x8, [x19, #0x40]
00000000000a2f5c	cbz	x0, 0xa2f64
00000000000a2f60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2f64	add	w24, w24, #0x1
00000000000a2f68	cmp	w24, w21
00000000000a2f6c	b.ne	0xa2cc4
00000000000a2f70	adrp	x21, 2306 ; 0x9a4000
00000000000a2f74	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a2f78	ldr	x8, [x21]
00000000000a2f7c	str	x8, [sp]
00000000000a2f80	ldr	x9, [x21, #0x18]
00000000000a2f84	ldur	x8, [x8, #-0x18]
00000000000a2f88	mov	x22, sp
00000000000a2f8c	str	x9, [x22, x8]
00000000000a2f90	add	x20, x22, #0x10
00000000000a2f94	adrp	x8, 2358 ; 0x9d8000
00000000000a2f98	add	x8, x8, #0x750
00000000000a2f9c	add	x8, x8, #0x10
00000000000a2fa0	str	x8, [sp, #0x10]
00000000000a2fa4	ldrsb	w8, [sp, #0x67]
00000000000a2fa8	tbz	w8, #0x1f, 0xa2fb4
00000000000a2fac	ldr	x0, [sp, #0x50]
00000000000a2fb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2fb4	mov	x0, x20
00000000000a2fb8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a2fbc	add	x1, x21, #0x8
00000000000a2fc0	mov	x0, sp
00000000000a2fc4	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a2fc8	add	x0, x22, #0x78
00000000000a2fcc	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a2fd0	mov	x0, x19
00000000000a2fd4	ldp	x29, x30, [sp, #0x160]
00000000000a2fd8	ldp	x20, x19, [sp, #0x150]
00000000000a2fdc	ldp	x22, x21, [sp, #0x140]
00000000000a2fe0	ldp	x24, x23, [sp, #0x130]
00000000000a2fe4	ldp	x26, x25, [sp, #0x120]
00000000000a2fe8	ldp	x28, x27, [sp, #0x110]
00000000000a2fec	add	sp, sp, #0x170
00000000000a2ff0	ret
00000000000a2ff4	mov	x0, x20
00000000000a2ff8	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000a2ffc	b	0xa3020
00000000000a3000	mov	x0, x20
00000000000a3004	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000a3008	b	0xa3020
; ... (truncated 27 instructions)
```

### `MDLSketchCountedPointPairs::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK26MDLSketchCountedPointPairs5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
0000000000757288	sub	sp, sp, #0x90
000000000075728c	stp	x24, x23, [sp, #0x50]
0000000000757290	stp	x22, x21, [sp, #0x60]
0000000000757294	stp	x20, x19, [sp, #0x70]
0000000000757298	stp	x29, x30, [sp, #0x80]
000000000075729c	add	x29, sp, #0x80
00000000007572a0	mov	x19, x1
00000000007572a4	mov	x20, x0
00000000007572a8	mov	x21, x8
00000000007572ac	ldp	x9, x8, [x0, #0x30]
00000000007572b0	sub	x8, x8, x9
00000000007572b4	lsr	x8, x8, #2
00000000007572b8	add	w9, w8, #0x3
00000000007572bc	cmp	w8, #0x0
00000000007572c0	csel	w8, w9, w8, lt
00000000007572c4	asr	w2, w8, #2
00000000007572c8	add	x8, sp, #0x38
00000000007572cc	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
00000000007572d0	ldp	x23, x8, [x20, #0x30]
00000000007572d4	cmp	x23, x8
00000000007572d8	b.eq	0x757380
00000000007572dc	adrp	x8, 446 ; 0x915000
00000000007572e0	add	x8, x8, #0x2f9 ; literal pool for: ""
00000000007572e4	adrp	x9, 446 ; 0x915000
00000000007572e8	add	x9, x9, #0x6c1 ; literal pool for: " "
00000000007572ec	cmp	w19, #0x2
00000000007572f0	csel	x22, x9, x8, eq
00000000007572f4	add	x24, sp, #0x20
00000000007572f8	ldr	w2, [x23]
00000000007572fc	add	x8, sp, #0x8
0000000000757300	mov	x1, x19
0000000000757304	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000757308	add	x0, sp, #0x8
000000000075730c	mov	x1, #0x0
0000000000757310	mov	x2, x22
0000000000757314	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000757318	ldr	q0, [x0]
000000000075731c	ldr	x8, [x0, #0x10]
0000000000757320	str	x8, [sp, #0x30]
0000000000757324	str	q0, [sp, #0x20]
0000000000757328	stp	xzr, xzr, [x0, #0x8]
000000000075732c	str	xzr, [x0]
0000000000757330	ldrb	w8, [sp, #0x37]
0000000000757334	sxtb	w9, w8
0000000000757338	ldp	x10, x11, [sp, #0x20]
000000000075733c	cmp	w9, #0x0
0000000000757340	csel	x1, x10, x24, lt
0000000000757344	csel	x2, x11, x8, lt
0000000000757348	add	x0, sp, #0x38
000000000075734c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757350	ldrsb	w8, [sp, #0x37]
0000000000757354	tbz	w8, #0x1f, 0x757360
0000000000757358	ldr	x0, [sp, #0x20]
000000000075735c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757360	ldrsb	w8, [sp, #0x1f]
0000000000757364	tbz	w8, #0x1f, 0x757370
0000000000757368	ldr	x0, [sp, #0x8]
000000000075736c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757370	add	x23, x23, #0x4
0000000000757374	ldr	x8, [x20, #0x38]
0000000000757378	cmp	x23, x8
000000000075737c	b.ne	0x7572f8
0000000000757380	add	x2, sp, #0x38
0000000000757384	mov	x8, x21
0000000000757388	mov	x0, x20
000000000075738c	mov	x1, x19
0000000000757390	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000757394	ldrsb	w8, [sp, #0x4f]
0000000000757398	tbz	w8, #0x1f, 0x7573a4
000000000075739c	ldr	x0, [sp, #0x38]
00000000007573a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007573a4	ldp	x29, x30, [sp, #0x80]
00000000007573a8	ldp	x20, x19, [sp, #0x70]
00000000007573ac	ldp	x22, x21, [sp, #0x60]
00000000007573b0	ldp	x24, x23, [sp, #0x50]
00000000007573b4	add	sp, sp, #0x90
00000000007573b8	ret
00000000007573bc	b	0x7573f0
00000000007573c0	mov	x19, x0
00000000007573c4	ldrsb	w8, [sp, #0x37]
00000000007573c8	tbz	w8, #0x1f, 0x7573dc
00000000007573cc	ldr	x0, [sp, #0x20]
00000000007573d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007573d4	b	0x7573dc
00000000007573d8	mov	x19, x0
00000000007573dc	ldrsb	w8, [sp, #0x1f]
00000000007573e0	tbz	w8, #0x1f, 0x7573f4
00000000007573e4	ldr	x0, [sp, #0x8]
00000000007573e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007573ec	b	0x7573f4
00000000007573f0	mov	x19, x0
00000000007573f4	ldrsb	w8, [sp, #0x4f]
00000000007573f8	tbz	w8, #0x1f, 0x757404
00000000007573fc	ldr	x0, [sp, #0x38]
0000000000757400	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757404	mov	x0, x19
0000000000757408	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchCountedPointPairs::Offset(double, double)`

- **符号原名**：`__ZN26MDLSketchCountedPointPairs6OffsetEdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000000a3c40	ldp	x8, x9, [x0, #0x30]
00000000000a3c44	subs	x10, x9, x8
00000000000a3c48	b.eq	0xa3c90
00000000000a3c4c	mov	x9, #0x0
00000000000a3c50	asr	x10, x10, #2
00000000000a3c54	mov.d	v0[1], v1[0]
00000000000a3c58	ldr	q1, [x8]
00000000000a3c5c	sshll2.2d	v2, v1, #0x0
00000000000a3c60	scvtf.2d	v2, v2
00000000000a3c64	sshll.2d	v1, v1, #0x0
00000000000a3c68	scvtf.2d	v1, v1
00000000000a3c6c	fadd.2d	v1, v0, v1
00000000000a3c70	fadd.2d	v2, v0, v2
00000000000a3c74	fcvtzs.2d	v2, v2
00000000000a3c78	fcvtzs.2d	v1, v1
00000000000a3c7c	uzp1.4s	v1, v1, v2
00000000000a3c80	str	q1, [x8], #0x10
00000000000a3c84	add	x9, x9, #0x4
00000000000a3c88	cmp	x10, x9
00000000000a3c8c	b.hi	0xa3c58
00000000000a3c90	ret
```

### `MDLSketchCountedPointPairs::~MDLSketchCountedPointPairs()`

- **符号原名**：`__ZN26MDLSketchCountedPointPairsD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000007595d4	stp	x20, x19, [sp, #-0x20]!
00000000007595d8	stp	x29, x30, [sp, #0x10]
00000000007595dc	add	x29, sp, #0x10
00000000007595e0	mov	x19, x0
00000000007595e4	adrp	x8, 638 ; 0x9d7000
00000000007595e8	add	x8, x8, #0xcd0
00000000007595ec	str	x8, [x0]
00000000007595f0	ldr	x0, [x0, #0x30]
00000000007595f4	cbz	x0, 0x759600
00000000007595f8	str	x0, [x19, #0x38]
00000000007595fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000759600	mov	x0, x19
0000000000759604	bl	__ZN12MDLSketchObjD2Ev
0000000000759608	ldp	x29, x30, [sp, #0x10]
000000000075960c	ldp	x20, x19, [sp], #0x20
0000000000759610	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MDLSketchCountedPointPairs::~MDLSketchCountedPointPairs()`

- **符号原名**：`__ZN26MDLSketchCountedPointPairsD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000759598	stp	x20, x19, [sp, #-0x20]!
000000000075959c	stp	x29, x30, [sp, #0x10]
00000000007595a0	add	x29, sp, #0x10
00000000007595a4	mov	x19, x0
00000000007595a8	adrp	x8, 638 ; 0x9d7000
00000000007595ac	add	x8, x8, #0xcd0
00000000007595b0	str	x8, [x0]
00000000007595b4	ldr	x0, [x0, #0x30]
00000000007595b8	cbz	x0, 0x7595c4
00000000007595bc	str	x0, [x19, #0x38]
00000000007595c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007595c4	mov	x0, x19
00000000007595c8	ldp	x29, x30, [sp, #0x10]
00000000007595cc	ldp	x20, x19, [sp], #0x20
00000000007595d0	b	__ZN12MDLSketchObjD2Ev
```


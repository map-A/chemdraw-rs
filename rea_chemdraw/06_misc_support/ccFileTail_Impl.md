# 类反汇编规范：`ccFileTail_Impl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccFileTail_Impl::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 5 | Medium |
| `ccFileTail_Impl::Previous(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 33 | Complex |
| `ccFileTail_Impl::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 19 | Medium |
| `ccFileTail_Impl::Refresh()` | 13 | Medium |
| `ccFileTail_Impl::GetPrecedingLine()` | 77 | Complex |
| `ccFileTail_Impl::SearchBackwards(long long, int&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 144 | Complex |
| `ccFileTail_Impl::GetLineEndingAt(long long, int, char const*&, char const*&)` | 74 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccFileTail_Impl::SearchBackwards(long long, int&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN15ccFileTail_Impl15SearchBackwardsExRiRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：144 行

```asm
00000000002b9b44	sub	sp, sp, #0xa0
00000000002b9b48	stp	x28, x27, [sp, #0x40]
00000000002b9b4c	stp	x26, x25, [sp, #0x50]
00000000002b9b50	stp	x24, x23, [sp, #0x60]
00000000002b9b54	stp	x22, x21, [sp, #0x70]
00000000002b9b58	stp	x20, x19, [sp, #0x80]
00000000002b9b5c	stp	x29, x30, [sp, #0x90]
00000000002b9b60	add	x29, sp, #0x90
00000000002b9b64	mov	x19, x3
00000000002b9b68	mov	x21, x2
00000000002b9b6c	mov	x20, x0
00000000002b9b70	adrp	x8, 1771 ; 0x9a4000
00000000002b9b74	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002b9b78	ldr	x8, [x8]
00000000002b9b7c	str	x8, [sp, #0x38]
00000000002b9b80	ldrsb	w8, [x3, #0x17]
00000000002b9b84	tbnz	w8, #0x1f, 0x2b9b94
00000000002b9b88	strb	wzr, [x19]
00000000002b9b8c	strb	wzr, [x19, #0x17]
00000000002b9b90	b	0x2b9ba0
00000000002b9b94	ldr	x8, [x19]
00000000002b9b98	strb	wzr, [x8]
00000000002b9b9c	str	xzr, [x19, #0x8]
00000000002b9ba0	add	x3, sp, #0x20
00000000002b9ba4	add	x4, sp, #0x18
00000000002b9ba8	mov	x0, x20
00000000002b9bac	mov	w2, #0xc8
00000000002b9bb0	bl	__ZN15ccFileTail_Impl15GetLineEndingAtExiRPKcS2_
00000000002b9bb4	cbz	w0, 0x2b9bcc
00000000002b9bb8	ldp	x10, x9, [sp, #0x18]
00000000002b9bbc	sub	x8, x10, #0x1
00000000002b9bc0	str	wzr, [x21]
00000000002b9bc4	cmp	x8, x9
00000000002b9bc8	b.hs	0x2b9c08
00000000002b9bcc	mov	x0, #0x0
00000000002b9bd0	ldr	x8, [sp, #0x38]
00000000002b9bd4	adrp	x9, 1771 ; 0x9a4000
00000000002b9bd8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002b9bdc	ldr	x9, [x9]
00000000002b9be0	cmp	x9, x8
00000000002b9be4	b.ne	0x2b9d64
00000000002b9be8	ldp	x29, x30, [sp, #0x90]
00000000002b9bec	ldp	x20, x19, [sp, #0x80]
00000000002b9bf0	ldp	x22, x21, [sp, #0x70]
00000000002b9bf4	ldp	x24, x23, [sp, #0x60]
00000000002b9bf8	ldp	x26, x25, [sp, #0x50]
00000000002b9bfc	ldp	x28, x27, [sp, #0x40]
00000000002b9c00	add	sp, sp, #0xa0
00000000002b9c04	ret
00000000002b9c08	ldrb	w11, [x8]
00000000002b9c0c	cmp	w11, #0xd
00000000002b9c10	ccmp	w11, #0xa, #0x4, ne
00000000002b9c14	b.ne	0x2b9c58
00000000002b9c18	mov	w11, #0x1
00000000002b9c1c	str	w11, [x21]
00000000002b9c20	cmp	x8, x9
00000000002b9c24	b.eq	0x2b9c40
00000000002b9c28	ldurb	w11, [x10, #-0x1]
00000000002b9c2c	mov	w12, #0x17
00000000002b9c30	sub	w11, w12, w11
00000000002b9c34	ldurb	w10, [x10, #-0x2]
00000000002b9c38	cmp	w10, w11, uxtb
00000000002b9c3c	b.ne	0x2b9c50
00000000002b9c40	mov	w10, #0x2
00000000002b9c44	str	w10, [x21]
00000000002b9c48	mov	x10, #-0x2
00000000002b9c4c	b	0x2b9c54
00000000002b9c50	mov	x10, #-0x1
00000000002b9c54	add	x8, x8, x10
00000000002b9c58	add	x10, x8, #0x1
00000000002b9c5c	str	x10, [sp, #0x18]
00000000002b9c60	add	x22, x19, #0x8
00000000002b9c64	cmp	x8, x9
00000000002b9c68	b.lo	0x2b9c84
00000000002b9c6c	ldrb	w11, [x8]
00000000002b9c70	cmp	w11, #0xa
00000000002b9c74	ccmp	w11, #0xd, #0x4, ne
00000000002b9c78	b.eq	0x2b9c8c
00000000002b9c7c	sub	x8, x8, #0x1
00000000002b9c80	b	0x2b9c64
00000000002b9c84	mov	w23, #0x1
00000000002b9c88	b	0x2b9c90
00000000002b9c8c	mov	w23, #0x0
00000000002b9c90	add	x21, x8, #0x1
00000000002b9c94	ldp	x24, x26, [x20, #0x48]
00000000002b9c98	ldr	x25, [x20, #0x60]
00000000002b9c9c	sub	x2, x10, x21
00000000002b9ca0	mov	x0, sp
00000000002b9ca4	mov	x1, x21
00000000002b9ca8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000002b9cac	ldrb	w8, [x19, #0x17]
00000000002b9cb0	sxtb	w9, w8
00000000002b9cb4	ldp	x10, x11, [x19]
00000000002b9cb8	cmp	w9, #0x0
00000000002b9cbc	csel	x1, x10, x19, lt
00000000002b9cc0	csel	x2, x11, x8, lt
00000000002b9cc4	mov	x0, sp
00000000002b9cc8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002b9ccc	ldp	x27, x8, [x0]
00000000002b9cd0	str	x8, [sp, #0x28]
00000000002b9cd4	ldur	x8, [x0, #0xf]
00000000002b9cd8	stur	x8, [sp, #0x2f]
00000000002b9cdc	ldrb	w28, [x0, #0x17]
00000000002b9ce0	stp	xzr, xzr, [x0, #0x8]
00000000002b9ce4	str	xzr, [x0]
00000000002b9ce8	ldrsb	w8, [x19, #0x17]
00000000002b9cec	tbz	w8, #0x1f, 0x2b9cf8
00000000002b9cf0	ldr	x0, [x19]
00000000002b9cf4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9cf8	str	x27, [x19]
00000000002b9cfc	ldr	x8, [sp, #0x28]
00000000002b9d00	str	x8, [x22]
00000000002b9d04	ldur	x8, [sp, #0x2f]
00000000002b9d08	stur	x8, [x22, #0x7]
00000000002b9d0c	strb	w28, [x19, #0x17]
00000000002b9d10	ldrsb	w8, [sp, #0x17]
00000000002b9d14	tbz	w8, #0x1f, 0x2b9d20
00000000002b9d18	ldr	x0, [sp]
00000000002b9d1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9d20	tbz	w23, #0x0, 0x2b9d50
00000000002b9d24	ldr	x1, [x20, #0x60]
00000000002b9d28	cbz	x1, 0x2b9bcc
00000000002b9d2c	add	x3, sp, #0x20
00000000002b9d30	add	x4, sp, #0x18
00000000002b9d34	mov	x0, x20
00000000002b9d38	mov	w2, #0xc8
00000000002b9d3c	bl	__ZN15ccFileTail_Impl15GetLineEndingAtExiRPKcS2_
00000000002b9d40	cbz	w0, 0x2b9bcc
00000000002b9d44	ldp	x10, x9, [sp, #0x18]
00000000002b9d48	sub	x8, x10, #0x1
00000000002b9d4c	b	0x2b9c64
00000000002b9d50	cmp	x24, x26
00000000002b9d54	csel	x8, xzr, x24, eq
00000000002b9d58	add	x9, x25, x21
00000000002b9d5c	sub	x0, x9, x8
00000000002b9d60	b	0x2b9bd0
00000000002b9d64	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000002b9d68	mov	x19, x0
00000000002b9d6c	ldrsb	w8, [sp, #0x17]
00000000002b9d70	tbz	w8, #0x1f, 0x2b9d7c
00000000002b9d74	ldr	x0, [sp]
00000000002b9d78	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9d7c	mov	x0, x19
00000000002b9d80	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFileTail_Impl::GetPrecedingLine()`

- **符号原名**：`__ZN15ccFileTail_Impl16GetPrecedingLineEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000002b9a10	sub	sp, sp, #0x80
00000000002b9a14	stp	x22, x21, [sp, #0x50]
00000000002b9a18	stp	x20, x19, [sp, #0x60]
00000000002b9a1c	stp	x29, x30, [sp, #0x70]
00000000002b9a20	add	x29, sp, #0x70
00000000002b9a24	mov	x21, x0
00000000002b9a28	mov	x20, x0
00000000002b9a2c	ldp	x9, x8, [x20, #0x28]!
00000000002b9a30	cmp	x9, x8
00000000002b9a34	b.eq	0x2b9a44
00000000002b9a38	ldur	x19, [x8, #-0x28]
00000000002b9a3c	cbnz	x19, 0x2b9a54
00000000002b9a40	b	0x2b9af0
00000000002b9a44	ldr	w0, [x21, #0xc]
00000000002b9a48	bl	__ZL12ccFileLengthi
00000000002b9a4c	mov	x19, x0
00000000002b9a50	cbz	x19, 0x2b9af0
00000000002b9a54	stp	xzr, xzr, [sp, #0x30]
00000000002b9a58	str	xzr, [sp, #0x40]
00000000002b9a5c	sub	x2, x29, #0x24
00000000002b9a60	add	x3, sp, #0x30
00000000002b9a64	mov	x0, x21
00000000002b9a68	mov	x1, x19
00000000002b9a6c	bl	__ZN15ccFileTail_Impl15SearchBackwardsExRiRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000002b9a70	str	x0, [sp, #0x8]
00000000002b9a74	ldur	w8, [x29, #-0x24]
00000000002b9a78	str	w8, [sp, #0x10]
00000000002b9a7c	add	x8, sp, #0x8
00000000002b9a80	add	x0, x8, #0x10
00000000002b9a84	ldrsb	w8, [sp, #0x47]
00000000002b9a88	tbnz	w8, #0x1f, 0x2b9aa0
00000000002b9a8c	ldr	q0, [sp, #0x30]
00000000002b9a90	str	q0, [x0]
00000000002b9a94	ldr	x8, [sp, #0x40]
00000000002b9a98	str	x8, [x0, #0x10]
00000000002b9a9c	b	0x2b9aa8
00000000002b9aa0	ldp	x1, x2, [sp, #0x30]
00000000002b9aa4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002b9aa8	ldp	x8, x9, [x21, #0x30]
00000000002b9aac	cmp	x8, x9
00000000002b9ab0	b.eq	0x2b9ac4
00000000002b9ab4	add	x1, sp, #0x8
00000000002b9ab8	mov	x0, x20
00000000002b9abc	bl	__ZNSt3__16vectorIN10ccFileTail8LineInfoENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJRKS2_EEEvDpOT_
00000000002b9ac0	b	0x2b9ad0
00000000002b9ac4	add	x1, sp, #0x8
00000000002b9ac8	mov	x0, x20
00000000002b9acc	bl	__ZNSt3__16vectorIN10ccFileTail8LineInfoENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
00000000002b9ad0	ldrsb	w8, [sp, #0x2f]
00000000002b9ad4	tbz	w8, #0x1f, 0x2b9ae0
00000000002b9ad8	ldr	x0, [sp, #0x18]
00000000002b9adc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9ae0	ldrsb	w8, [sp, #0x47]
00000000002b9ae4	tbz	w8, #0x1f, 0x2b9af0
00000000002b9ae8	ldr	x0, [sp, #0x30]
00000000002b9aec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9af0	cmp	x19, #0x0
00000000002b9af4	cset	w0, ne
00000000002b9af8	ldp	x29, x30, [sp, #0x70]
00000000002b9afc	ldp	x20, x19, [sp, #0x60]
00000000002b9b00	ldp	x22, x21, [sp, #0x50]
00000000002b9b04	add	sp, sp, #0x80
00000000002b9b08	ret
00000000002b9b0c	b	0x2b9b28
00000000002b9b10	mov	x19, x0
00000000002b9b14	ldrsb	w8, [sp, #0x2f]
00000000002b9b18	tbz	w8, #0x1f, 0x2b9b2c
00000000002b9b1c	ldr	x0, [sp, #0x18]
00000000002b9b20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9b24	b	0x2b9b2c
00000000002b9b28	mov	x19, x0
00000000002b9b2c	ldrsb	w8, [sp, #0x47]
00000000002b9b30	tbz	w8, #0x1f, 0x2b9b3c
00000000002b9b34	ldr	x0, [sp, #0x30]
00000000002b9b38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9b3c	mov	x0, x19
00000000002b9b40	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFileTail_Impl::GetLineEndingAt(long long, int, char const*&, char const*&)`

- **符号原名**：`__ZN15ccFileTail_Impl15GetLineEndingAtExiRPKcS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000002b9d84	stp	x24, x23, [sp, #-0x40]!
00000000002b9d88	stp	x22, x21, [sp, #0x10]
00000000002b9d8c	stp	x20, x19, [sp, #0x20]
00000000002b9d90	stp	x29, x30, [sp, #0x30]
00000000002b9d94	add	x29, sp, #0x30
00000000002b9d98	mov	x19, x4
00000000002b9d9c	mov	x20, x3
00000000002b9da0	mov	x22, x1
00000000002b9da4	mov	x21, x0
00000000002b9da8	mov	x24, x0
00000000002b9dac	ldp	x8, x9, [x24, #0x48]!
00000000002b9db0	cmp	x8, x9
00000000002b9db4	b.eq	0x2b9ddc
00000000002b9db8	sub	x10, x22, w2, sxtw
00000000002b9dbc	cmp	x10, #0x0
00000000002b9dc0	csel	x11, x10, xzr, gt
00000000002b9dc4	ldr	x10, [x21, #0x60]
00000000002b9dc8	sub	x9, x9, x8
00000000002b9dcc	add	x9, x9, x10
00000000002b9dd0	cmp	x9, x22
00000000002b9dd4	ccmp	x10, x11, #0x0, hs
00000000002b9dd8	b.le	0x2b9e3c
00000000002b9ddc	mov	w8, #0x400
00000000002b9de0	cmp	w2, #0x400
00000000002b9de4	csel	w8, w2, w8, gt
00000000002b9de8	sub	x8, x22, x8
00000000002b9dec	cmp	x8, #0x0
00000000002b9df0	csel	x8, x8, xzr, gt
00000000002b9df4	and	x23, x8, #0x7ffffffffffffe00
00000000002b9df8	mov	x0, x21
00000000002b9dfc	mov	x1, x23
00000000002b9e00	mov	w2, #0x0
00000000002b9e04	mov	w3, #0x20
00000000002b9e08	bl	__ZN6ccFile4SeekExiPP5ccErr
00000000002b9e0c	mov	x8, x0
00000000002b9e10	mov	w0, #0x0
00000000002b9e14	cbz	w8, 0x2b9e98
00000000002b9e18	sub	x22, x22, x23
00000000002b9e1c	ldp	x8, x9, [x21, #0x48]
00000000002b9e20	sub	x10, x9, x8
00000000002b9e24	subs	x1, x22, x10
00000000002b9e28	b.ls	0x2b9e4c
00000000002b9e2c	mov	x0, x24
00000000002b9e30	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE8__appendEm
00000000002b9e34	ldp	x8, x9, [x21, #0x48]
00000000002b9e38	b	0x2b9e58
00000000002b9e3c	str	x8, [x20]
00000000002b9e40	sub	x9, x22, x10
00000000002b9e44	add	x8, x8, x9
00000000002b9e48	b	0x2b9e90
00000000002b9e4c	b.hs	0x2b9e58
00000000002b9e50	add	x9, x8, x22
00000000002b9e54	str	x9, [x21, #0x50]
00000000002b9e58	str	x23, [x21, #0x60]
00000000002b9e5c	cmp	x8, x9
00000000002b9e60	csel	x1, xzr, x8, eq
00000000002b9e64	mov	x0, x21
00000000002b9e68	mov	x2, x22
00000000002b9e6c	mov	w3, #0x20
00000000002b9e70	mov	x4, #0x0
00000000002b9e74	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b9e78	cbz	w0, 0x2b9e98
00000000002b9e7c	ldp	x8, x9, [x21, #0x48]
00000000002b9e80	cmp	x8, x9
00000000002b9e84	csel	x8, xzr, x8, eq
00000000002b9e88	str	x8, [x20]
00000000002b9e8c	add	x8, x8, x22
00000000002b9e90	str	x8, [x19]
00000000002b9e94	mov	w0, #0x1
00000000002b9e98	ldp	x29, x30, [sp, #0x30]
00000000002b9e9c	ldp	x20, x19, [sp, #0x20]
00000000002b9ea0	ldp	x22, x21, [sp, #0x10]
00000000002b9ea4	ldp	x24, x23, [sp], #0x40
00000000002b9ea8	ret
```

### `ccFileTail_Impl::Previous(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN15ccFileTail_Impl8PreviousERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000002b987c	stp	x20, x19, [sp, #-0x20]!
00000000002b9880	stp	x29, x30, [sp, #0x10]
00000000002b9884	add	x29, sp, #0x10
00000000002b9888	mov	x19, x1
00000000002b988c	mov	x20, x0
00000000002b9890	ldrsw	x9, [x0, #0x40]
00000000002b9894	ldp	x8, x10, [x0, #0x28]
00000000002b9898	sub	x10, x10, x8
00000000002b989c	asr	x10, x10, #3
00000000002b98a0	mov	x11, #-0x3333333333333334
00000000002b98a4	movk	x11, #0xcccd
00000000002b98a8	mov	x12, #-0x1
00000000002b98ac	madd	x10, x10, x11, x12
00000000002b98b0	cmp	x10, x9
00000000002b98b4	b.ne	0x2b98d0
00000000002b98b8	mov	x0, x20
00000000002b98bc	bl	__ZN15ccFileTail_Impl16GetPrecedingLineEv
00000000002b98c0	cbz	w0, 0x2b98f4
00000000002b98c4	ldr	w9, [x20, #0x40]
00000000002b98c8	ldr	x8, [x20, #0x28]
00000000002b98cc	b	0x2b98d0
00000000002b98d0	sxtw	x9, w9
00000000002b98d4	add	x9, x9, #0x1
00000000002b98d8	str	w9, [x20, #0x40]
00000000002b98dc	mov	w10, #0x28
00000000002b98e0	madd	x8, x9, x10, x8
00000000002b98e4	add	x1, x8, #0x10
00000000002b98e8	mov	x0, x19
00000000002b98ec	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b98f0	mov	w0, #0x1
00000000002b98f4	ldp	x29, x30, [sp, #0x10]
00000000002b98f8	ldp	x20, x19, [sp], #0x20
00000000002b98fc	ret
```

### `ccFileTail_Impl::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN15ccFileTail_Impl4NextERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000002b9950	stp	x20, x19, [sp, #-0x20]!
00000000002b9954	stp	x29, x30, [sp, #0x10]
00000000002b9958	add	x29, sp, #0x10
00000000002b995c	ldr	w19, [x0, #0x40]
00000000002b9960	cbz	w19, 0x2b9988
00000000002b9964	sub	w8, w19, #0x1
00000000002b9968	str	w8, [x0, #0x40]
00000000002b996c	ldr	x9, [x0, #0x28]
00000000002b9970	mov	w10, #0x28
00000000002b9974	smaddl	x8, w8, w10, x9
00000000002b9978	add	x8, x8, #0x10
00000000002b997c	mov	x0, x1
00000000002b9980	mov	x1, x8
00000000002b9984	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b9988	cmp	w19, #0x0
00000000002b998c	cset	w0, ne
00000000002b9990	ldp	x29, x30, [sp, #0x10]
00000000002b9994	ldp	x20, x19, [sp], #0x20
00000000002b9998	ret
```

### `ccFileTail_Impl::Refresh()`

- **符号原名**：`__ZN15ccFileTail_Impl7RefreshEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000002b99d0	stp	x20, x19, [sp, #-0x20]!
00000000002b99d4	stp	x29, x30, [sp, #0x10]
00000000002b99d8	add	x29, sp, #0x10
00000000002b99dc	mov	x19, x0
00000000002b99e0	add	x0, x0, #0x28
00000000002b99e4	bl	__ZNSt3__16vectorIN10ccFileTail8LineInfoENS_9allocatorIS2_EEE7__clearB8ue170006Ev
00000000002b99e8	ldr	x8, [x19, #0x48]
00000000002b99ec	str	x8, [x19, #0x50]
00000000002b99f0	mov	w8, #-0x1
00000000002b99f4	str	w8, [x19, #0x40]
00000000002b99f8	ldp	x29, x30, [sp, #0x10]
00000000002b99fc	ldp	x20, x19, [sp], #0x20
00000000002b9a00	ret
```

### `ccFileTail_Impl::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN15ccFileTail_Impl4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002b9860	mov	x5, x2
00000000002b9864	mov	w2, #0x1
00000000002b9868	mov	w3, #0x1
00000000002b986c	mov	w4, #0x0
00000000002b9870	b	__ZN6ccFile4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE10ccOpenModeNS_10BinaryModeEbPP5ccErr
```


# 类反汇编规范：`ccOStreamFork_streambuf`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccOStreamFork_streambuf::ccOStreamFork_streambuf()` | 15 | Medium |
| `ccOStreamFork_streambuf::ccOStreamFork_streambuf()` | 15 | Medium |
| `ccOStreamFork_streambuf::~ccOStreamFork_streambuf()` | 27 | Medium |
| `ccOStreamFork_streambuf::~ccOStreamFork_streambuf()` | 1 | Trivial/Inline |
| `ccOStreamFork_streambuf::~ccOStreamFork_streambuf()` | 5 | Medium |
| `ccOStreamFork_streambuf::AddPerLineFilter(void (*)(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, void*), void*)` | 65 | Complex |
| `ccOStreamFork_streambuf::RemovePerLineFilter(void (*)(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, void*), void*)` | 28 | Medium |
| `ccOStreamFork_streambuf::ConnectStream(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, char const*)` | 5 | Medium |
| `ccOStreamFork_streambuf::ConnectStream(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*, char const*)` | 68 | Complex |
| `ccOStreamFork_streambuf::DisconnectStream(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 5 | Medium |
| `ccOStreamFork_streambuf::DisconnectStream(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)` | 33 | Complex |
| `ccOStreamFork_streambuf::sync()` | 102 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccOStreamFork_streambuf::sync()`

- **符号原名**：`__ZN23ccOStreamFork_streambuf4syncEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
00000000006d3f7c	sub	sp, sp, #0x60
00000000006d3f80	stp	x22, x21, [sp, #0x30]
00000000006d3f84	stp	x20, x19, [sp, #0x40]
00000000006d3f88	stp	x29, x30, [sp, #0x50]
00000000006d3f8c	add	x29, sp, #0x50
00000000006d3f90	mov	x19, x0
00000000006d3f94	add	x8, sp, #0x18
00000000006d3f98	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006d3f9c	ldrb	w8, [sp, #0x2f]
00000000006d3fa0	sxtb	w9, w8
00000000006d3fa4	ldr	x10, [sp, #0x20]
00000000006d3fa8	cmp	w9, #0x0
00000000006d3fac	csel	x8, x10, x8, lt
00000000006d3fb0	cbz	x8, 0x6d40b0
00000000006d3fb4	adrp	x1, 578 ; 0x915000
00000000006d3fb8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000006d3fbc	mov	x0, sp
00000000006d3fc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d3fc4	add	x0, x19, #0x40
00000000006d3fc8	mov	x1, sp
00000000006d3fcc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006d3fd0	mov	x0, x19
00000000006d3fd4	bl	__ZNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE15__init_buf_ptrsB8ue170006Ev
00000000006d3fd8	ldrsb	w8, [sp, #0x17]
00000000006d3fdc	tbz	w8, #0x1f, 0x6d3fe8
00000000006d3fe0	ldr	x0, [sp]
00000000006d3fe4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3fe8	ldp	x20, x8, [x19, #0x80]
00000000006d3fec	cmp	x20, x8
00000000006d3ff0	b.eq	0x6d4024
00000000006d3ff4	ldp	x8, x1, [x20]
00000000006d3ff8	add	x0, sp, #0x18
00000000006d3ffc	blr	x8
00000000006d4000	ldrb	w8, [sp, #0x2f]
00000000006d4004	sxtb	w9, w8
00000000006d4008	ldr	x10, [sp, #0x20]
00000000006d400c	cmp	w9, #0x0
00000000006d4010	csel	x8, x10, x8, lt
00000000006d4014	cbz	x8, 0x6d40b0
00000000006d4018	ldr	x8, [x19, #0x88]
00000000006d401c	add	x20, x20, #0x10
00000000006d4020	b	0x6d3fec
00000000006d4024	ldp	x21, x8, [x19, #0x68]
00000000006d4028	cmp	x21, x8
00000000006d402c	b.eq	0x6d40b0
00000000006d4030	add	x22, sp, #0x18
00000000006d4034	ldr	x20, [x21]
00000000006d4038	ldrb	w8, [sp, #0x2f]
00000000006d403c	sxtb	w9, w8
00000000006d4040	ldp	x10, x11, [sp, #0x18]
00000000006d4044	cmp	w9, #0x0
00000000006d4048	csel	x1, x10, x22, lt
00000000006d404c	csel	x8, x11, x8, lt
00000000006d4050	sxtw	x2, w8
00000000006d4054	ldr	x8, [x20]
00000000006d4058	ldr	x8, [x8, #0x60]
00000000006d405c	mov	x0, x20
00000000006d4060	blr	x8
00000000006d4064	ldrb	w8, [sp, #0x2f]
00000000006d4068	sxtb	w9, w8
00000000006d406c	ldr	x10, [sp, #0x20]
00000000006d4070	cmp	w9, #0x0
00000000006d4074	csel	x8, x10, x8, lt
00000000006d4078	cmp	x0, w8, sxtw
00000000006d407c	b.ne	0x6d4094
00000000006d4080	ldr	x8, [x20]
00000000006d4084	ldr	x8, [x8, #0x30]
00000000006d4088	mov	x0, x20
00000000006d408c	blr	x8
00000000006d4090	b	0x6d40a0
00000000006d4094	mov	x0, x19
00000000006d4098	mov	x1, x20
00000000006d409c	bl	__ZN23ccOStreamFork_streambuf16DisconnectStreamEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
00000000006d40a0	add	x21, x21, #0x8
00000000006d40a4	ldr	x8, [x19, #0x70]
00000000006d40a8	cmp	x21, x8
00000000006d40ac	b.ne	0x6d4034
00000000006d40b0	ldrsb	w8, [sp, #0x2f]
00000000006d40b4	tbz	w8, #0x1f, 0x6d40c0
00000000006d40b8	ldr	x0, [sp, #0x18]
00000000006d40bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d40c0	mov	w0, #0x0
00000000006d40c4	ldp	x29, x30, [sp, #0x50]
00000000006d40c8	ldp	x20, x19, [sp, #0x40]
00000000006d40cc	ldp	x22, x21, [sp, #0x30]
00000000006d40d0	add	sp, sp, #0x60
00000000006d40d4	ret
00000000006d40d8	b	0x6d40f8
00000000006d40dc	mov	x19, x0
00000000006d40e0	ldrsb	w8, [sp, #0x17]
00000000006d40e4	tbz	w8, #0x1f, 0x6d40fc
00000000006d40e8	ldr	x0, [sp]
00000000006d40ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d40f0	b	0x6d40fc
00000000006d40f4	b	0x6d40f8
00000000006d40f8	mov	x19, x0
00000000006d40fc	ldrsb	w8, [sp, #0x2f]
00000000006d4100	tbz	w8, #0x1f, 0x6d410c
00000000006d4104	ldr	x0, [sp, #0x18]
00000000006d4108	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d410c	mov	x0, x19
00000000006d4110	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOStreamFork_streambuf::ConnectStream(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*, char const*)`

- **符号原名**：`__ZN23ccOStreamFork_streambuf13ConnectStreamEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000006d3dd4	stp	x22, x21, [sp, #-0x30]!
00000000006d3dd8	stp	x20, x19, [sp, #0x10]
00000000006d3ddc	stp	x29, x30, [sp, #0x20]
00000000006d3de0	add	x29, sp, #0x20
00000000006d3de4	cbz	x1, 0x6d3e40
00000000006d3de8	mov	x21, x1
00000000006d3dec	mov	x19, x0
00000000006d3df0	ldr	x8, [x0]
00000000006d3df4	ldr	x8, [x8, #0x30]
00000000006d3df8	blr	x8
00000000006d3dfc	mov	x20, x19
00000000006d3e00	ldp	x9, x8, [x20, #0x68]!
00000000006d3e04	cmp	x9, x8
00000000006d3e08	b.eq	0x6d3e28
00000000006d3e0c	mov	x10, x9
00000000006d3e10	ldr	x11, [x10]
00000000006d3e14	cmp	x11, x21
00000000006d3e18	b.eq	0x6d3e40
00000000006d3e1c	add	x10, x10, #0x8
00000000006d3e20	cmp	x10, x8
00000000006d3e24	b.ne	0x6d3e10
00000000006d3e28	mov	x0, x19
00000000006d3e2c	ldr	x10, [x0, #0x78]!
00000000006d3e30	cmp	x8, x10
00000000006d3e34	b.eq	0x6d3e50
00000000006d3e38	str	x21, [x8], #0x8
00000000006d3e3c	str	x8, [x19, #0x70]
00000000006d3e40	ldp	x29, x30, [sp, #0x20]
00000000006d3e44	ldp	x20, x19, [sp, #0x10]
00000000006d3e48	ldp	x22, x21, [sp], #0x30
00000000006d3e4c	ret
00000000006d3e50	sub	x8, x8, x9
00000000006d3e54	asr	x22, x8, #3
00000000006d3e58	add	x9, x22, #0x1
00000000006d3e5c	lsr	x10, x9, #61
00000000006d3e60	cbnz	x10, 0x6d3edc
00000000006d3e64	asr	x10, x8, #2
00000000006d3e68	cmp	x10, x9
00000000006d3e6c	csel	x9, x10, x9, hi
00000000006d3e70	mov	x10, #0x7ffffffffffffff8
00000000006d3e74	mov	x11, #0x1fffffffffffffff
00000000006d3e78	cmp	x8, x10
00000000006d3e7c	csel	x1, x9, x11, lo
00000000006d3e80	cbz	x1, 0x6d3e8c
00000000006d3e84	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN23ccOStreamFork_streambuf7ChannelEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000006d3e88	b	0x6d3e90
00000000006d3e8c	mov	x0, #0x0
00000000006d3e90	add	x9, x0, x22, lsl #3
00000000006d3e94	add	x8, x0, x1, lsl #3
00000000006d3e98	mov	x10, x9
00000000006d3e9c	str	x21, [x10], #0x8
00000000006d3ea0	ldp	x11, x0, [x19, #0x68]
00000000006d3ea4	cmp	x0, x11
00000000006d3ea8	b.eq	0x6d3ec0
00000000006d3eac	ldr	x12, [x0, #-0x8]!
00000000006d3eb0	str	x12, [x9, #-0x8]!
00000000006d3eb4	cmp	x0, x11
00000000006d3eb8	b.ne	0x6d3eac
00000000006d3ebc	ldr	x0, [x20]
00000000006d3ec0	stp	x9, x10, [x19, #0x68]
00000000006d3ec4	str	x8, [x19, #0x78]
00000000006d3ec8	cbz	x0, 0x6d3e40
00000000006d3ecc	ldp	x29, x30, [sp, #0x20]
00000000006d3ed0	ldp	x20, x19, [sp, #0x10]
00000000006d3ed4	ldp	x22, x21, [sp], #0x30
00000000006d3ed8	b	0x889280 ; symbol stub for: __ZdlPv
00000000006d3edc	mov	x0, x20
00000000006d3ee0	bl	__ZNKSt3__16vectorIN23ccOStreamFork_streambuf7ChannelENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `ccOStreamFork_streambuf::AddPerLineFilter(void (*)(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, void*), void*)`

- **符号原名**：`__ZN23ccOStreamFork_streambuf16AddPerLineFilterEPFvRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPvES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000006d3c4c	stp	x24, x23, [sp, #-0x40]!
00000000006d3c50	stp	x22, x21, [sp, #0x10]
00000000006d3c54	stp	x20, x19, [sp, #0x20]
00000000006d3c58	stp	x29, x30, [sp, #0x30]
00000000006d3c5c	add	x29, sp, #0x30
00000000006d3c60	mov	x21, x2
00000000006d3c64	mov	x22, x1
00000000006d3c68	mov	x19, x0
00000000006d3c6c	ldr	x8, [x0, #0x90]!
00000000006d3c70	ldur	x10, [x0, #-0x8]
00000000006d3c74	cmp	x10, x8
00000000006d3c78	b.hs	0x6d3c8c
00000000006d3c7c	stp	x22, x21, [x10]
00000000006d3c80	add	x8, x10, #0x10
00000000006d3c84	str	x8, [x19, #0x88]
00000000006d3c88	b	0x6d3d34
00000000006d3c8c	sub	x20, x0, #0x10
00000000006d3c90	ldr	x9, [x20]
00000000006d3c94	sub	x10, x10, x9
00000000006d3c98	asr	x23, x10, #4
00000000006d3c9c	add	x10, x23, #0x1
00000000006d3ca0	lsr	x11, x10, #60
00000000006d3ca4	cbnz	x11, 0x6d3d48
00000000006d3ca8	mov	x11, #0x7ffffffffffffff0
00000000006d3cac	sub	x8, x8, x9
00000000006d3cb0	asr	x9, x8, #3
00000000006d3cb4	cmp	x9, x10
00000000006d3cb8	csel	x9, x9, x10, hi
00000000006d3cbc	cmp	x8, x11
00000000006d3cc0	mov	x8, #0xfffffffffffffff
00000000006d3cc4	csel	x1, x9, x8, lo
00000000006d3cc8	cbz	x1, 0x6d3cd4
00000000006d3ccc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIPFvRNS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEPvES9_EEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSG_m
00000000006d3cd0	b	0x6d3cd8
00000000006d3cd4	mov	x0, #0x0
00000000006d3cd8	add	x10, x0, x23, lsl #4
00000000006d3cdc	add	x8, x0, x1, lsl #4
00000000006d3ce0	stp	x22, x21, [x10]
00000000006d3ce4	add	x9, x10, #0x10
00000000006d3ce8	ldp	x11, x0, [x19, #0x80]
00000000006d3cec	cmp	x0, x11
00000000006d3cf0	b.eq	0x6d3d14
00000000006d3cf4	ldur	q0, [x0, #-0x10]
00000000006d3cf8	stur	q0, [x10, #-0x10]
00000000006d3cfc	sub	x10, x10, #0x10
00000000006d3d00	sub	x12, x0, #0x10
00000000006d3d04	mov	x0, x12
00000000006d3d08	cmp	x12, x11
00000000006d3d0c	b.ne	0x6d3cf4
00000000006d3d10	ldr	x0, [x20]
00000000006d3d14	stp	x10, x9, [x19, #0x80]
00000000006d3d18	str	x8, [x19, #0x90]
00000000006d3d1c	cbz	x0, 0x6d3d34
00000000006d3d20	ldp	x29, x30, [sp, #0x30]
00000000006d3d24	ldp	x20, x19, [sp, #0x20]
00000000006d3d28	ldp	x22, x21, [sp, #0x10]
00000000006d3d2c	ldp	x24, x23, [sp], #0x40
00000000006d3d30	b	0x889280 ; symbol stub for: __ZdlPv
00000000006d3d34	ldp	x29, x30, [sp, #0x30]
00000000006d3d38	ldp	x20, x19, [sp, #0x20]
00000000006d3d3c	ldp	x22, x21, [sp, #0x10]
00000000006d3d40	ldp	x24, x23, [sp], #0x40
00000000006d3d44	ret
00000000006d3d48	mov	x0, x20
00000000006d3d4c	bl	__ZNKSt3__16vectorINS_4pairIPFvRNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPvES9_EENS5_ISC_EEE20__throw_length_errorB8ue170006Ev
```

### `ccOStreamFork_streambuf::DisconnectStream(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)`

- **符号原名**：`__ZN23ccOStreamFork_streambuf16DisconnectStreamEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000006d3ef8	stp	x22, x21, [sp, #-0x30]!
00000000006d3efc	stp	x20, x19, [sp, #0x10]
00000000006d3f00	stp	x29, x30, [sp, #0x20]
00000000006d3f04	add	x29, sp, #0x20
00000000006d3f08	mov	x21, x1
00000000006d3f0c	mov	x19, x0
00000000006d3f10	ldr	x8, [x0]
00000000006d3f14	ldr	x8, [x8, #0x30]
00000000006d3f18	blr	x8
00000000006d3f1c	ldp	x20, x8, [x19, #0x68]
00000000006d3f20	cmp	x20, x8
00000000006d3f24	b.eq	0x6d3f44
00000000006d3f28	ldr	x9, [x20]
00000000006d3f2c	cmp	x9, x21
00000000006d3f30	b.eq	0x6d3f44
00000000006d3f34	add	x20, x20, #0x8
00000000006d3f38	cmp	x20, x8
00000000006d3f3c	b.ne	0x6d3f28
00000000006d3f40	b	0x6d3f6c
00000000006d3f44	cmp	x20, x8
00000000006d3f48	b.eq	0x6d3f6c
00000000006d3f4c	add	x1, x20, #0x8
00000000006d3f50	subs	x21, x8, x1
00000000006d3f54	b.eq	0x6d3f64
00000000006d3f58	mov	x0, x20
00000000006d3f5c	mov	x2, x21
00000000006d3f60	bl	0x889694 ; symbol stub for: _memmove
00000000006d3f64	add	x8, x20, x21
00000000006d3f68	str	x8, [x19, #0x70]
00000000006d3f6c	ldp	x29, x30, [sp, #0x20]
00000000006d3f70	ldp	x20, x19, [sp, #0x10]
00000000006d3f74	ldp	x22, x21, [sp], #0x30
00000000006d3f78	ret
```

### `ccOStreamFork_streambuf::RemovePerLineFilter(void (*)(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, void*), void*)`

- **符号原名**：`__ZN23ccOStreamFork_streambuf19RemovePerLineFilterEPFvRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPvES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006d3d50	ldp	x10, x8, [x0, #0x80]
00000000006d3d54	mov	x9, x10
00000000006d3d58	cmp	x10, x8
00000000006d3d5c	b.eq	0x6d3d80
00000000006d3d60	ldp	x11, x12, [x9]
00000000006d3d64	cmp	x11, x1
00000000006d3d68	ccmp	x12, x2, #0x0, eq
00000000006d3d6c	b.eq	0x6d3d80
00000000006d3d70	add	x9, x9, #0x10
00000000006d3d74	cmp	x9, x8
00000000006d3d78	b.ne	0x6d3d60
00000000006d3d7c	mov	x9, x8
00000000006d3d80	cmp	x9, x8
00000000006d3d84	b.eq	0x6d3dbc
00000000006d3d88	add	x11, x9, #0x10
00000000006d3d8c	cmp	x11, x8
00000000006d3d90	b.eq	0x6d3db8
00000000006d3d94	sub	x9, x9, x10
00000000006d3d98	asr	x9, x9, #4
00000000006d3d9c	add	x9, x10, x9, lsl #4
00000000006d3da0	ldp	x10, x12, [x11]
00000000006d3da4	stp	x10, x12, [x11, #-0x10]
00000000006d3da8	add	x11, x11, #0x10
00000000006d3dac	add	x9, x9, #0x10
00000000006d3db0	cmp	x11, x8
00000000006d3db4	b.ne	0x6d3da0
00000000006d3db8	str	x9, [x0, #0x88]
00000000006d3dbc	ret
```

### `ccOStreamFork_streambuf::~ccOStreamFork_streambuf()`

- **符号原名**：`__ZN23ccOStreamFork_streambufD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000006d3bc8	stp	x20, x19, [sp, #-0x20]!
00000000006d3bcc	stp	x29, x30, [sp, #0x10]
00000000006d3bd0	add	x29, sp, #0x10
00000000006d3bd4	mov	x19, x0
00000000006d3bd8	adrp	x8, 771 ; 0x9d6000
00000000006d3bdc	add	x8, x8, #0x158
00000000006d3be0	str	x8, [x0]
00000000006d3be4	ldr	x0, [x0, #0x80]
00000000006d3be8	cbz	x0, 0x6d3bf4
00000000006d3bec	str	x0, [x19, #0x88]
00000000006d3bf0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3bf4	ldr	x0, [x19, #0x68]
00000000006d3bf8	cbz	x0, 0x6d3c04
00000000006d3bfc	str	x0, [x19, #0x70]
00000000006d3c00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3c04	adrp	x8, 773 ; 0x9d8000
00000000006d3c08	add	x8, x8, #0x750
00000000006d3c0c	add	x8, x8, #0x10
00000000006d3c10	str	x8, [x19]
00000000006d3c14	ldrsb	w8, [x19, #0x57]
00000000006d3c18	tbz	w8, #0x1f, 0x6d3c24
00000000006d3c1c	ldr	x0, [x19, #0x40]
00000000006d3c20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3c24	mov	x0, x19
00000000006d3c28	ldp	x29, x30, [sp, #0x10]
00000000006d3c2c	ldp	x20, x19, [sp], #0x20
00000000006d3c30	b	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
```

### `ccOStreamFork_streambuf::ccOStreamFork_streambuf()`

- **符号原名**：`__ZN23ccOStreamFork_streambufC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006d3b50	stp	x29, x30, [sp, #-0x10]!
00000000006d3b54	mov	x29, sp
00000000006d3b58	bl	0x889040 ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEEC2Ev
00000000006d3b5c	movi.2d	v0, #0000000000000000
00000000006d3b60	stp	q0, q0, [x0, #0x40]
00000000006d3b64	mov	w8, #0x10
00000000006d3b68	adrp	x9, 771 ; 0x9d6000
00000000006d3b6c	add	x9, x9, #0x158
00000000006d3b70	str	w8, [x0, #0x60]
00000000006d3b74	str	x9, [x0]
00000000006d3b78	stur	q0, [x0, #0x68]
00000000006d3b7c	stur	q0, [x0, #0x78]
00000000006d3b80	stur	q0, [x0, #0x88]
00000000006d3b84	ldp	x29, x30, [sp], #0x10
00000000006d3b88	ret
```

### `ccOStreamFork_streambuf::ccOStreamFork_streambuf()`

- **符号原名**：`__ZN23ccOStreamFork_streambufC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006d3b8c	stp	x29, x30, [sp, #-0x10]!
00000000006d3b90	mov	x29, sp
00000000006d3b94	bl	0x889040 ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEEC2Ev
00000000006d3b98	movi.2d	v0, #0000000000000000
00000000006d3b9c	stp	q0, q0, [x0, #0x40]
00000000006d3ba0	mov	w8, #0x10
00000000006d3ba4	adrp	x9, 771 ; 0x9d6000
00000000006d3ba8	add	x9, x9, #0x158
00000000006d3bac	str	w8, [x0, #0x60]
00000000006d3bb0	str	x9, [x0]
00000000006d3bb4	stur	q0, [x0, #0x68]
00000000006d3bb8	stur	q0, [x0, #0x78]
00000000006d3bbc	stur	q0, [x0, #0x88]
00000000006d3bc0	ldp	x29, x30, [sp], #0x10
00000000006d3bc4	ret
```

### `ccOStreamFork_streambuf::~ccOStreamFork_streambuf()`

- **符号原名**：`__ZN23ccOStreamFork_streambufD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006d3c38	stp	x29, x30, [sp, #-0x10]!
00000000006d3c3c	mov	x29, sp
00000000006d3c40	bl	__ZN23ccOStreamFork_streambufD2Ev
00000000006d3c44	ldp	x29, x30, [sp], #0x10
00000000006d3c48	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccOStreamFork_streambuf::ConnectStream(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, char const*)`

- **符号原名**：`__ZN23ccOStreamFork_streambuf13ConnectStreamERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006d3dc0	ldr	x8, [x1]
00000000006d3dc4	ldur	x8, [x8, #-0x18]
00000000006d3dc8	add	x8, x1, x8
00000000006d3dcc	ldr	x1, [x8, #0x28]
00000000006d3dd0	b	__ZN23ccOStreamFork_streambuf13ConnectStreamEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEEPKc
```

### `ccOStreamFork_streambuf::DisconnectStream(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN23ccOStreamFork_streambuf16DisconnectStreamERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006d3ee4	ldr	x8, [x1]
00000000006d3ee8	ldur	x8, [x8, #-0x18]
00000000006d3eec	add	x8, x1, x8
00000000006d3ef0	ldr	x1, [x8, #0x28]
00000000006d3ef4	b	__ZN23ccOStreamFork_streambuf16DisconnectStreamEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
```


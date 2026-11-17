# 类反汇编规范：`ccStreamUnpacker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：43

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccStreamUnpacker::~ccStreamUnpacker()` | 1 | Trivial/Inline |
| `ccStreamUnpacker::~ccStreamUnpacker()` | 1 | Trivial/Inline |
| `ccStreamUnpacker::~ccStreamUnpacker()` | 1 | Trivial/Inline |
| `ccStreamUnpacker::Initialize()` | 5 | Medium |
| `ccStreamUnpacker::operator=(ccStreamUnpacker const&)` | 13 | Medium |
| `ccStreamUnpacker::ccStreamUnpacker(ccStreamUnpacker const&)` | 1 | Trivial/Inline |
| `ccStreamUnpacker::ccStreamUnpacker(ccStreamUnpacker const&)` | 45 | Complex |
| `ccStreamUnpacker::ccStreamUnpacker(ccStreamPacker const&, bool)` | 14 | Medium |
| `ccStreamUnpacker::ccStreamUnpacker(ccStreamPacker const&, bool)` | 14 | Medium |
| `ccStreamUnpacker::ccStreamUnpacker(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool)` | 46 | Complex |
| `ccStreamUnpacker::ccStreamUnpacker(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool)` | 1 | Trivial/Inline |
| `ccStreamUnpacker::ccStreamUnpacker(ccVecWithBitCount const&, bool)` | 53 | Complex |
| `ccStreamUnpacker::ccStreamUnpacker(ccVecWithBitCount const&, bool)` | 1 | Trivial/Inline |
| `ccStreamUnpacker::ccStreamUnpacker(unsigned char const*, int, bool)` | 46 | Complex |
| `ccStreamUnpacker::ccStreamUnpacker(unsigned char const*, int, bool)` | 1 | Trivial/Inline |
| `ccStreamUnpacker::ccStreamUnpacker(csBinaryStream&, int)` | 16 | Medium |
| `ccStreamUnpacker::ccStreamUnpacker(csBinaryStream&, int)` | 16 | Medium |
| `ccStreamUnpacker::ccStreamUnpacker(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 13 | Medium |
| `ccStreamUnpacker::ccStreamUnpacker(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 13 | Medium |
| `ccStreamUnpacker::Extend_In()` | 56 | Complex |
| `ccStreamUnpacker::Read_8(unsigned int)` | 50 | Complex |
| `ccStreamUnpacker::Read(unsigned int)` | 64 | Complex |
| `ccStreamUnpacker::Read_Var(unsigned int, void*)` | 114 | Complex |
| `ccStreamUnpacker::_Boolean()` | 20 | Medium |
| `ccStreamUnpacker::SetReadPosition(int)` | 68 | Complex |
| `ccStreamUnpacker::_VarOnByteBoundary(unsigned int, void*)` | 18 | Medium |
| `ccStreamUnpacker::_Compactly(unsigned int, unsigned int)` | 34 | Complex |
| `ccStreamUnpacker::_KnownCeiling(unsigned int)` | 17 | Medium |
| `ccStreamUnpacker::_Float_32(float&)` | 3 | Trivial/Inline |
| `ccStreamUnpacker::_Float_64(double&)` | 3 | Trivial/Inline |
| `ccStreamUnpacker::_Mark(char)` | 82 | Complex |
| `ccStreamUnpacker::Read_BinaryString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int, int)` | 37 | Complex |
| `ccStreamUnpacker::Read_BinaryString(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, int, int)` | 41 | Complex |
| `ccStreamUnpacker::Read_BinaryString_Skip(bool, unsigned int, unsigned int)` | 24 | Medium |
| `ccStreamUnpacker::_AsciiString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int, int)` | 51 | Complex |
| `ccStreamUnpacker::Read_Vbi(ccVecWithBitCount&, unsigned int, unsigned int)` | 21 | Medium |
| `ccStreamUnpacker::Read_Vbi_Skip(bool, unsigned int, unsigned int)` | 15 | Medium |
| `ccStreamUnpacker::Read_IntoStream(ccStreamPacker&, int)` | 29 | Medium |
| `ccStreamUnpacker::MakeString() const` | 5 | Medium |
| `ccStreamUnpacker::IsPacking() const` | 2 | Trivial/Inline |
| `ccStreamUnpacker::GetPosition() const` | 2 | Trivial/Inline |
| `ccStreamUnpacker::MoveToByteBoundary()` | 6 | Medium |
| `ccStreamUnpacker::GetDataAsBuffer() const` | 7 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccStreamUnpacker::Read_Var(unsigned int, void*)`

- **符号原名**：`__ZN16ccStreamUnpacker8Read_VarEjPv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000003b0da0	stp	x28, x27, [sp, #-0x60]!
00000000003b0da4	stp	x26, x25, [sp, #0x10]
00000000003b0da8	stp	x24, x23, [sp, #0x20]
00000000003b0dac	stp	x22, x21, [sp, #0x30]
00000000003b0db0	stp	x20, x19, [sp, #0x40]
00000000003b0db4	stp	x29, x30, [sp, #0x50]
00000000003b0db8	add	x29, sp, #0x50
00000000003b0dbc	mov	x21, x2
00000000003b0dc0	mov	x20, x1
00000000003b0dc4	mov	x19, x0
00000000003b0dc8	cmp	w1, #0x9
00000000003b0dcc	b.lo	0x3b0e60
00000000003b0dd0	lsr	w26, w20, #3
00000000003b0dd4	ldr	w8, [x19, #0x10]
00000000003b0dd8	cmp	w8, #0x1
00000000003b0ddc	b.ne	0x3b0e74
00000000003b0de0	ldr	w8, [x19, #0x18]
00000000003b0de4	add	w9, w8, #0x7
00000000003b0de8	cmp	w8, #0x0
00000000003b0dec	csel	w24, w9, w8, lt
00000000003b0df0	asr	w9, w24, #3
00000000003b0df4	and	w25, w8, #0x7
00000000003b0df8	ands	w23, w20, #0x7
00000000003b0dfc	cset	w27, ne
00000000003b0e00	cinc	x22, x26, ne
00000000003b0e04	ldr	x8, [x19, #0x28]
00000000003b0e08	add	x1, x8, w9, sxtw
00000000003b0e0c	mov	x0, x21
00000000003b0e10	mov	x2, x22
00000000003b0e14	bl	0x889688 ; symbol stub for: _memcpy
00000000003b0e18	cbz	w25, 0x3b0ebc
00000000003b0e1c	mov	w8, #0x8
00000000003b0e20	sub	w9, w8, w25
00000000003b0e24	ldrb	w10, [x21]
00000000003b0e28	cmp	w22, #0x2
00000000003b0e2c	b.lo	0x3b0ecc
00000000003b0e30	add	w8, w26, w27
00000000003b0e34	sub	w11, w8, #0x1
00000000003b0e38	mov	x8, x21
00000000003b0e3c	lsl	w12, w10, w25
00000000003b0e40	ldrb	w10, [x8, #0x1]!
00000000003b0e44	lsr	w13, w10, w9
00000000003b0e48	orr	w12, w13, w12
00000000003b0e4c	strb	w12, [x21]
00000000003b0e50	mov	x21, x8
00000000003b0e54	subs	w11, w11, #0x1
00000000003b0e58	b.ne	0x3b0e3c
00000000003b0e5c	b	0x3b0ed0
00000000003b0e60	mov	x0, x19
00000000003b0e64	mov	x1, x20
00000000003b0e68	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b0e6c	strb	w0, [x21]
00000000003b0e70	b	0x3b0f2c
00000000003b0e74	cmp	w26, #0x1
00000000003b0e78	csinc	w22, w26, wzr, hi
00000000003b0e7c	mov	x0, x19
00000000003b0e80	mov	w1, #0x8
00000000003b0e84	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b0e88	strb	w0, [x21], #0x1
00000000003b0e8c	subs	w22, w22, #0x1
00000000003b0e90	b.ne	0x3b0e7c
00000000003b0e94	ands	w20, w20, #0x7
00000000003b0e98	b.eq	0x3b0f2c
00000000003b0e9c	mov	x0, x19
00000000003b0ea0	mov	x1, x20
00000000003b0ea4	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b0ea8	mov	w8, #0x8
00000000003b0eac	sub	w8, w8, w20
00000000003b0eb0	lsl	w8, w0, w8
00000000003b0eb4	strb	w8, [x21]
00000000003b0eb8	b	0x3b0f2c
00000000003b0ebc	cbz	w23, 0x3b0f0c
00000000003b0ec0	add	x8, x21, x22
00000000003b0ec4	ldrb	w10, [x8]
00000000003b0ec8	b	0x3b0edc
00000000003b0ecc	mov	x8, x21
00000000003b0ed0	lsl	w10, w10, w25
00000000003b0ed4	strb	w10, [x8]
00000000003b0ed8	cbz	w23, 0x3b0ef0
00000000003b0edc	mov	w9, #0x8
00000000003b0ee0	sub	w9, w9, w23
00000000003b0ee4	and	w10, w10, #0xff
00000000003b0ee8	lsr	w9, w10, w9
00000000003b0eec	b	0x3b0f08
00000000003b0ef0	sbfx	x11, x24, #3, #29
00000000003b0ef4	ldr	x12, [x19, #0x28]
00000000003b0ef8	add	x11, x12, x11
00000000003b0efc	ldrb	w11, [x11, x22]
00000000003b0f00	lsr	w9, w11, w9
00000000003b0f04	orr	w9, w9, w10
00000000003b0f08	strb	w9, [x8]
00000000003b0f0c	ldr	w8, [x19, #0x18]
00000000003b0f10	ldr	w9, [x19, #0x8]
00000000003b0f14	add	w8, w8, w20
00000000003b0f18	cmp	w8, w9
00000000003b0f1c	str	w8, [x19, #0x18]
00000000003b0f20	and	w8, w8, #0x7
00000000003b0f24	ccmp	w8, #0x0, #0x4, lt
00000000003b0f28	b.ne	0x3b0f48
00000000003b0f2c	ldp	x29, x30, [sp, #0x50]
00000000003b0f30	ldp	x20, x19, [sp, #0x40]
00000000003b0f34	ldp	x22, x21, [sp, #0x30]
00000000003b0f38	ldp	x24, x23, [sp, #0x20]
00000000003b0f3c	ldp	x26, x25, [sp, #0x10]
00000000003b0f40	ldp	x28, x27, [sp], #0x60
00000000003b0f44	ret
00000000003b0f48	mov	x0, x19
00000000003b0f4c	ldp	x29, x30, [sp, #0x50]
00000000003b0f50	ldp	x20, x19, [sp, #0x40]
00000000003b0f54	ldp	x22, x21, [sp, #0x30]
00000000003b0f58	ldp	x24, x23, [sp, #0x20]
00000000003b0f5c	ldp	x26, x25, [sp, #0x10]
00000000003b0f60	ldp	x28, x27, [sp], #0x60
00000000003b0f64	b	__ZN16ccStreamUnpacker9Extend_InEv
```

### `ccStreamUnpacker::_Mark(char)`

- **符号原名**：`__ZN16ccStreamUnpacker5_MarkEc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000003b1a80	sub	sp, sp, #0x70
00000000003b1a84	stp	x22, x21, [sp, #0x40]
00000000003b1a88	stp	x20, x19, [sp, #0x50]
00000000003b1a8c	stp	x29, x30, [sp, #0x60]
00000000003b1a90	add	x29, sp, #0x60
00000000003b1a94	mov	x20, x1
00000000003b1a98	mov	w1, #0x8
00000000003b1a9c	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b1aa0	mov	x21, x0
00000000003b1aa4	adrp	x1, 1382 ; 0x917000
00000000003b1aa8	add	x1, x1, #0x84f ; literal pool for: "["
00000000003b1aac	add	x0, sp, #0x8
00000000003b1ab0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b1ab4	add	x0, sp, #0x8
00000000003b1ab8	mov	x1, x20
00000000003b1abc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003b1ac0	ldur	q0, [sp, #0x8]
00000000003b1ac4	str	q0, [sp, #0x20]
00000000003b1ac8	ldr	x8, [sp, #0x18]
00000000003b1acc	str	x8, [sp, #0x30]
00000000003b1ad0	stp	xzr, xzr, [sp, #0x10]
00000000003b1ad4	str	xzr, [sp, #0x8]
00000000003b1ad8	add	x0, sp, #0x20
00000000003b1adc	mov	w1, #0x5d
00000000003b1ae0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003b1ae4	ldr	x19, [sp, #0x20]
00000000003b1ae8	ldrsb	w22, [sp, #0x37]
00000000003b1aec	stp	xzr, xzr, [sp, #0x28]
00000000003b1af0	str	xzr, [sp, #0x20]
00000000003b1af4	ldrsb	w8, [sp, #0x1f]
00000000003b1af8	tbz	w8, #0x1f, 0x3b1b04
00000000003b1afc	ldr	x0, [sp, #0x8]
00000000003b1b00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1b04	cmp	w21, w20
00000000003b1b08	b.eq	0x3b1b3c
00000000003b1b0c	adrp	x1, 1399 ; 0x928000
00000000003b1b10	add	x1, x1, #0x14e ; literal pool for: "Stream error "
00000000003b1b14	add	x20, sp, #0x20
00000000003b1b18	add	x0, sp, #0x20
00000000003b1b1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b1b20	ldrsb	w8, [sp, #0x37]
00000000003b1b24	ldr	x9, [sp, #0x20]
00000000003b1b28	cmp	w8, #0x0
00000000003b1b2c	csel	x0, x9, x20, lt
00000000003b1b30	bl	__ZN5ccErr5ThrowEPKcz
00000000003b1b34	ldrsb	w8, [sp, #0x37]
00000000003b1b38	tbnz	w8, #0x1f, 0x3b1b5c
00000000003b1b3c	tbz	w22, #0x1f, 0x3b1b48
00000000003b1b40	mov	x0, x19
00000000003b1b44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1b48	ldp	x29, x30, [sp, #0x60]
00000000003b1b4c	ldp	x20, x19, [sp, #0x50]
00000000003b1b50	ldp	x22, x21, [sp, #0x40]
00000000003b1b54	add	sp, sp, #0x70
00000000003b1b58	ret
00000000003b1b5c	ldr	x0, [sp, #0x20]
00000000003b1b60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1b64	tbz	w22, #0x1f, 0x3b1b48
00000000003b1b68	b	0x3b1b40
00000000003b1b6c	mov	x20, x0
00000000003b1b70	ldrsb	w8, [sp, #0x37]
00000000003b1b74	tbz	w8, #0x1f, 0x3b1b88
00000000003b1b78	ldr	x0, [sp, #0x20]
00000000003b1b7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1b80	b	0x3b1b88
00000000003b1b84	mov	x20, x0
00000000003b1b88	tbz	w22, #0x1f, 0x3b1bc0
00000000003b1b8c	mov	x0, x19
00000000003b1b90	b	0x3b1bbc
00000000003b1b94	mov	x20, x0
00000000003b1b98	ldrsb	w8, [sp, #0x37]
00000000003b1b9c	tbz	w8, #0x1f, 0x3b1bb0
00000000003b1ba0	ldr	x0, [sp, #0x20]
00000000003b1ba4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1ba8	b	0x3b1bb0
00000000003b1bac	mov	x20, x0
00000000003b1bb0	ldrsb	w8, [sp, #0x1f]
00000000003b1bb4	tbz	w8, #0x1f, 0x3b1bc0
00000000003b1bb8	ldr	x0, [sp, #0x8]
00000000003b1bbc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1bc0	mov	x0, x20
00000000003b1bc4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStreamUnpacker::SetReadPosition(int)`

- **符号原名**：`__ZN16ccStreamUnpacker15SetReadPositionEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000003b0fb8	sub	sp, sp, #0xc0
00000000003b0fbc	stp	x20, x19, [sp, #0xa0]
00000000003b0fc0	stp	x29, x30, [sp, #0xb0]
00000000003b0fc4	add	x29, sp, #0xb0
00000000003b0fc8	adrp	x8, 1524 ; 0x9a4000
00000000003b0fcc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b0fd0	ldr	x8, [x8]
00000000003b0fd4	stur	x8, [x29, #-0x18]
00000000003b0fd8	str	w1, [x0, #0x18]
00000000003b0fdc	ldr	w8, [x0, #0x8]
00000000003b0fe0	cmp	w8, w1
00000000003b0fe4	b.eq	0x3b109c
00000000003b0fe8	mov	x19, x0
00000000003b0fec	ldr	w8, [x0, #0x10]
00000000003b0ff0	cmp	w8, #0x3
00000000003b0ff4	b.eq	0x3b102c
00000000003b0ff8	cmp	w8, #0x1
00000000003b0ffc	b.ne	0x3b109c
00000000003b1000	ldur	x8, [x29, #-0x18]
00000000003b1004	adrp	x9, 1523 ; 0x9a4000
00000000003b1008	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b100c	ldr	x9, [x9]
00000000003b1010	cmp	x9, x8
00000000003b1014	b.ne	0x3b10c4
00000000003b1018	mov	x0, x19
00000000003b101c	ldp	x29, x30, [sp, #0xb0]
00000000003b1020	ldp	x20, x19, [sp, #0xa0]
00000000003b1024	add	sp, sp, #0xc0
00000000003b1028	b	__ZN16ccStreamUnpacker9Extend_InEv
00000000003b102c	ldr	x8, [x19, #0x30]
00000000003b1030	ldr	x9, [x8]
00000000003b1034	ldur	x9, [x9, #-0x18]
00000000003b1038	add	x0, x8, x9
00000000003b103c	mov	w1, #0x0
00000000003b1040	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
00000000003b1044	ldr	x8, [x19, #0x30]
00000000003b1048	ldr	x9, [x8]
00000000003b104c	ldur	x9, [x9, #-0x18]
00000000003b1050	add	x8, x8, x9
00000000003b1054	ldr	x0, [x8, #0x28]
00000000003b1058	ldr	x8, [x0]
00000000003b105c	ldr	x9, [x8, #0x20]
00000000003b1060	add	x8, sp, #0x10
00000000003b1064	mov	x1, #0x0
00000000003b1068	mov	w2, #0x0
00000000003b106c	mov	w3, #0x8
00000000003b1070	blr	x9
00000000003b1074	ldr	x8, [x19, #0x30]
00000000003b1078	ldr	x9, [x8]
00000000003b107c	ldur	x9, [x9, #-0x18]
00000000003b1080	add	x8, x8, x9
00000000003b1084	ldr	w8, [x8, #0x20]
00000000003b1088	cbz	w8, 0x3b109c
00000000003b108c	mov	w8, #0x44
00000000003b1090	str	x8, [sp]
00000000003b1094	mov	w0, #0x87a
00000000003b1098	bl	__ZN5ccErr5ThrowEiz
00000000003b109c	ldur	x8, [x29, #-0x18]
00000000003b10a0	adrp	x9, 1523 ; 0x9a4000
00000000003b10a4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b10a8	ldr	x9, [x9]
00000000003b10ac	cmp	x9, x8
00000000003b10b0	b.ne	0x3b10c4
00000000003b10b4	ldp	x29, x30, [sp, #0xb0]
00000000003b10b8	ldp	x20, x19, [sp, #0xa0]
00000000003b10bc	add	sp, sp, #0xc0
00000000003b10c0	ret
00000000003b10c4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `ccStreamUnpacker::Read(unsigned int)`

- **符号原名**：`__ZN16ccStreamUnpacker4ReadEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000003b0ca0	sub	sp, sp, #0x40
00000000003b0ca4	stp	x20, x19, [sp, #0x20]
00000000003b0ca8	stp	x29, x30, [sp, #0x30]
00000000003b0cac	add	x29, sp, #0x30
00000000003b0cb0	mov	x20, x1
00000000003b0cb4	mov	x19, x0
00000000003b0cb8	cmp	w1, #0x8
00000000003b0cbc	b.hi	0x3b0cd0
00000000003b0cc0	mov	x0, x19
00000000003b0cc4	mov	x1, x20
00000000003b0cc8	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b0ccc	b	0x3b0d90
00000000003b0cd0	cmp	w20, #0xf
00000000003b0cd4	b.hi	0x3b0ce8
00000000003b0cd8	mov	x0, x19
00000000003b0cdc	mov	w1, #0x8
00000000003b0ce0	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b0ce4	b	0x3b0d78
00000000003b0ce8	cmp	w20, #0x17
00000000003b0cec	b.hi	0x3b0d0c
00000000003b0cf0	sub	x2, x29, #0x12
00000000003b0cf4	mov	x0, x19
00000000003b0cf8	mov	w1, #0x10
00000000003b0cfc	bl	__ZN16ccStreamUnpacker8Read_VarEjPv
00000000003b0d00	ldurh	w8, [x29, #-0x12]
00000000003b0d04	rev16	w0, w8
00000000003b0d08	b	0x3b0d78
00000000003b0d0c	cmp	w20, #0x1f
00000000003b0d10	b.hi	0x3b0d40
00000000003b0d14	sub	x2, x29, #0x15
00000000003b0d18	mov	x0, x19
00000000003b0d1c	mov	x1, x20
00000000003b0d20	bl	__ZN16ccStreamUnpacker8Read_VarEjPv
00000000003b0d24	ldurb	w8, [x29, #-0x15]
00000000003b0d28	lsl	w8, w8, #16
00000000003b0d2c	ldurb	w9, [x29, #-0x14]
00000000003b0d30	bfi	w8, w9, #8, #8
00000000003b0d34	ldurb	w9, [x29, #-0x13]
00000000003b0d38	orr	w0, w8, w9
00000000003b0d3c	b	0x3b0d78
00000000003b0d40	cmp	w20, #0x20
00000000003b0d44	b.ne	0x3b0d64
00000000003b0d48	add	x2, sp, #0x17
00000000003b0d4c	mov	x0, x19
00000000003b0d50	mov	w1, #0x20
00000000003b0d54	bl	__ZN16ccStreamUnpacker8Read_VarEjPv
00000000003b0d58	ldur	w8, [sp, #0x17]
00000000003b0d5c	rev	w0, w8
00000000003b0d60	b	0x3b0d90
00000000003b0d64	mov	w8, #0x43
00000000003b0d68	str	x8, [sp]
00000000003b0d6c	mov	w0, #0x87a
00000000003b0d70	bl	__ZN5ccErr5ThrowEiz
00000000003b0d74	mov	w0, #0x0
00000000003b0d78	ands	w1, w20, #0x7
00000000003b0d7c	b.eq	0x3b0d90
00000000003b0d80	lsl	w20, w0, w1
00000000003b0d84	mov	x0, x19
00000000003b0d88	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b0d8c	orr	w0, w20, w0
00000000003b0d90	ldp	x29, x30, [sp, #0x30]
00000000003b0d94	ldp	x20, x19, [sp, #0x20]
00000000003b0d98	add	sp, sp, #0x40
00000000003b0d9c	ret
```

### `ccStreamUnpacker::Extend_In()`

- **符号原名**：`__ZN16ccStreamUnpacker9Extend_InEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000003b0a70	sub	sp, sp, #0x30
00000000003b0a74	stp	x20, x19, [sp, #0x10]
00000000003b0a78	stp	x29, x30, [sp, #0x20]
00000000003b0a7c	add	x29, sp, #0x20
00000000003b0a80	ldr	w8, [x0, #0x18]
00000000003b0a84	ldr	w10, [x0, #0x8]
00000000003b0a88	ldr	w9, [x0, #0x10]
00000000003b0a8c	sub	w11, w9, #0x1
00000000003b0a90	cmp	w8, w10
00000000003b0a94	ccmp	w11, #0x2, #0x2, ge
00000000003b0a98	b.lo	0x3b0b30
00000000003b0a9c	mov	x19, x0
00000000003b0aa0	cmp	w9, #0x4
00000000003b0aa4	b.eq	0x3b0ad8
00000000003b0aa8	cmp	w9, #0x3
00000000003b0aac	b.eq	0x3b0b08
00000000003b0ab0	cmp	w9, #0x1
00000000003b0ab4	b.ne	0x3b0b40
00000000003b0ab8	ldr	x9, [x19, #0x28]
00000000003b0abc	add	w10, w8, #0x7
00000000003b0ac0	cmp	w8, #0x0
00000000003b0ac4	csel	w8, w10, w8, lt
00000000003b0ac8	asr	w8, w8, #3
00000000003b0acc	ldrb	w8, [x9, w8, sxtw]
00000000003b0ad0	strb	w8, [x19, #0xc]
00000000003b0ad4	b	0x3b0b40
00000000003b0ad8	ldr	x0, [x19, #0x38]
00000000003b0adc	add	x1, x19, #0xc
00000000003b0ae0	ldr	x8, [x0]
00000000003b0ae4	ldr	x8, [x8, #0x28]
00000000003b0ae8	mov	w2, #0x1
00000000003b0aec	blr	x8
00000000003b0af0	ldr	x0, [x19, #0x38]
00000000003b0af4	ldr	x8, [x0]
00000000003b0af8	ldr	x8, [x8, #0x48]
00000000003b0afc	blr	x8
00000000003b0b00	tbz	w0, #0x0, 0x3b0b30
00000000003b0b04	b	0x3b0b40
00000000003b0b08	ldr	x0, [x19, #0x30]
00000000003b0b0c	add	x1, x19, #0xc
00000000003b0b10	mov	w2, #0x1
00000000003b0b14	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003b0b18	ldr	x8, [x19, #0x30]
00000000003b0b1c	ldr	x9, [x8]
00000000003b0b20	ldur	x9, [x9, #-0x18]
00000000003b0b24	add	x8, x8, x9
00000000003b0b28	ldr	w8, [x8, #0x20]
00000000003b0b2c	cbz	w8, 0x3b0b40
00000000003b0b30	mov	w8, #0x45
00000000003b0b34	str	x8, [sp]
00000000003b0b38	mov	w0, #0x87a
00000000003b0b3c	bl	__ZN5ccErr5ThrowEiz
00000000003b0b40	ldp	x29, x30, [sp, #0x20]
00000000003b0b44	ldp	x20, x19, [sp, #0x10]
00000000003b0b48	add	sp, sp, #0x30
00000000003b0b4c	ret
```

### `ccStreamUnpacker::ccStreamUnpacker(ccVecWithBitCount const&, bool)`

- **符号原名**：`__ZN16ccStreamUnpackerC2ERK17ccVecWithBitCountb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000003b07b0	stp	x24, x23, [sp, #-0x40]!
00000000003b07b4	stp	x22, x21, [sp, #0x10]
00000000003b07b8	stp	x20, x19, [sp, #0x20]
00000000003b07bc	stp	x29, x30, [sp, #0x30]
00000000003b07c0	add	x29, sp, #0x30
00000000003b07c4	mov	x19, x0
00000000003b07c8	str	wzr, [x0, #0x8]
00000000003b07cc	strb	wzr, [x0, #0xc]
00000000003b07d0	adrp	x8, 1559 ; 0x9c7000
00000000003b07d4	add	x8, x8, #0xc78
00000000003b07d8	str	x8, [x0]
00000000003b07dc	movi.2d	v0, #0000000000000000
00000000003b07e0	mov	x23, x0
00000000003b07e4	str	q0, [x23, #0x20]!
00000000003b07e8	str	wzr, [x0, #0x18]
00000000003b07ec	strb	wzr, [x0, #0x14]
00000000003b07f0	str	q0, [x0, #0x30]
00000000003b07f4	mov	w8, #0x1
00000000003b07f8	str	w8, [x0, #0x10]
00000000003b07fc	ldp	x20, x21, [x1]
00000000003b0800	cmp	x20, x21
00000000003b0804	b.eq	0x3b081c
00000000003b0808	sub	w8, w21, w20
00000000003b080c	ldr	w9, [x1, #0x18]
00000000003b0810	add	w8, w9, w8, lsl #3
00000000003b0814	sub	w8, w8, #0x8
00000000003b0818	b	0x3b0820
00000000003b081c	mov	w8, #0x0
00000000003b0820	str	w8, [x19, #0x8]
00000000003b0824	cbz	w2, 0x3b0854
00000000003b0828	mov	w0, #0x18
00000000003b082c	bl	0x889298 ; symbol stub for: __Znwm
00000000003b0830	mov	x22, x0
00000000003b0834	stp	xzr, xzr, [x0, #0x8]
00000000003b0838	str	xzr, [x0]
00000000003b083c	sub	x3, x21, x20
00000000003b0840	mov	x1, x20
00000000003b0844	mov	x2, x21
00000000003b0848	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE16__init_with_sizeB8ue170006IPhS5_EEvT_T0_m
00000000003b084c	str	x22, [x23]
00000000003b0850	ldr	x20, [x22]
00000000003b0854	str	x20, [x19, #0x28]
00000000003b0858	mov	x0, x19
00000000003b085c	ldp	x29, x30, [sp, #0x30]
00000000003b0860	ldp	x20, x19, [sp, #0x20]
00000000003b0864	ldp	x22, x21, [sp, #0x10]
00000000003b0868	ldp	x24, x23, [sp], #0x40
00000000003b086c	ret
00000000003b0870	mov	x19, x0
00000000003b0874	mov	x0, x22
00000000003b0878	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b087c	mov	x0, x19
00000000003b0880	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStreamUnpacker::_AsciiString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int, int)`

- **符号原名**：`__ZN16ccStreamUnpacker12_AsciiStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000003b1e70	stp	x22, x21, [sp, #-0x30]!
00000000003b1e74	stp	x20, x19, [sp, #0x10]
00000000003b1e78	stp	x29, x30, [sp, #0x20]
00000000003b1e7c	add	x29, sp, #0x20
00000000003b1e80	mov	x19, x1
00000000003b1e84	mov	x20, x0
00000000003b1e88	mov	w8, #0x1f
00000000003b1e8c	cmp	w2, #0x0
00000000003b1e90	csel	w1, w8, w2, eq
00000000003b1e94	mov	w8, #0x3
00000000003b1e98	cmp	w3, #0x0
00000000003b1e9c	csel	w2, w8, w3, eq
00000000003b1ea0	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000003b1ea4	mov	x21, x0
00000000003b1ea8	sxtw	x1, w21
00000000003b1eac	mov	x0, x19
00000000003b1eb0	mov	w2, #0x0
00000000003b1eb4	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
00000000003b1eb8	cmp	w21, #0x1
00000000003b1ebc	b.lt	0x3b1f2c
00000000003b1ec0	mov	x22, #0x0
00000000003b1ec4	mov	w21, w21
00000000003b1ec8	mov	x0, x20
00000000003b1ecc	mov	w1, #0x7
00000000003b1ed0	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b1ed4	ldrsb	w8, [x19, #0x17]
00000000003b1ed8	ldr	x9, [x19]
00000000003b1edc	cmp	w8, #0x0
00000000003b1ee0	csel	x8, x9, x19, lt
00000000003b1ee4	strb	w0, [x8, x22]
00000000003b1ee8	ldrsb	w8, [x19, #0x17]
00000000003b1eec	ldr	x9, [x19]
00000000003b1ef0	cmp	w8, #0x0
00000000003b1ef4	csel	x8, x9, x19, lt
00000000003b1ef8	ldrb	w8, [x8, x22]
00000000003b1efc	cbnz	w8, 0x3b1f20
00000000003b1f00	mov	x0, x20
00000000003b1f04	mov	w1, #0x8
00000000003b1f08	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b1f0c	ldrsb	w8, [x19, #0x17]
00000000003b1f10	ldr	x9, [x19]
00000000003b1f14	cmp	w8, #0x0
00000000003b1f18	csel	x8, x9, x19, lt
00000000003b1f1c	strb	w0, [x8, x22]
00000000003b1f20	add	x22, x22, #0x1
00000000003b1f24	cmp	x21, x22
00000000003b1f28	b.ne	0x3b1ec8
00000000003b1f2c	ldp	x29, x30, [sp, #0x20]
00000000003b1f30	ldp	x20, x19, [sp, #0x10]
00000000003b1f34	ldp	x22, x21, [sp], #0x30
00000000003b1f38	ret
```

### `ccStreamUnpacker::Read_8(unsigned int)`

- **符号原名**：`__ZN16ccStreamUnpacker6Read_8Ej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000003b0bd8	stp	x24, x23, [sp, #-0x40]!
00000000003b0bdc	stp	x22, x21, [sp, #0x10]
00000000003b0be0	stp	x20, x19, [sp, #0x20]
00000000003b0be4	stp	x29, x30, [sp, #0x30]
00000000003b0be8	add	x29, sp, #0x30
00000000003b0bec	cbz	w1, 0x3b0c6c
00000000003b0bf0	mov	x20, x1
00000000003b0bf4	mov	x19, x0
00000000003b0bf8	mov	w21, #0x0
00000000003b0bfc	ldr	w8, [x0, #0x18]
00000000003b0c00	mov	w22, #0x8
00000000003b0c04	mov	w23, #0xff
00000000003b0c08	ands	w9, w8, #0x7
00000000003b0c0c	b.ne	0x3b0c28
00000000003b0c10	mov	x0, x19
00000000003b0c14	bl	__ZN16ccStreamUnpacker9Extend_InEv
00000000003b0c18	ldr	w8, [x19, #0x18]
00000000003b0c1c	cmp	w20, #0x8
00000000003b0c20	b.eq	0x3b0c78
00000000003b0c24	and	w9, w8, #0x7
00000000003b0c28	sub	w10, w22, w9
00000000003b0c2c	cmp	w10, w20
00000000003b0c30	csel	w11, w10, w20, lo
00000000003b0c34	sub	w9, w10, w11
00000000003b0c38	ldrb	w12, [x19, #0xc]
00000000003b0c3c	lsr	w9, w12, w9
00000000003b0c40	sub	w12, w22, w11
00000000003b0c44	lsr	w12, w23, w12
00000000003b0c48	and	w9, w12, w9
00000000003b0c4c	add	w8, w11, w8
00000000003b0c50	str	w8, [x19, #0x18]
00000000003b0c54	sub	w20, w20, w10
00000000003b0c58	cmp	w20, #0x1
00000000003b0c5c	b.lt	0x3b0c84
00000000003b0c60	lsl	w9, w9, w20
00000000003b0c64	orr	w21, w21, w9
00000000003b0c68	b	0x3b0c08
00000000003b0c6c	mov	w21, #0x0
00000000003b0c70	mov	w9, #0x0
00000000003b0c74	b	0x3b0c84
00000000003b0c78	add	w8, w8, #0x8
00000000003b0c7c	str	w8, [x19, #0x18]
00000000003b0c80	ldrb	w9, [x19, #0xc]
00000000003b0c84	orr	w8, w9, w21
00000000003b0c88	and	w0, w8, #0xff
00000000003b0c8c	ldp	x29, x30, [sp, #0x30]
00000000003b0c90	ldp	x20, x19, [sp, #0x20]
00000000003b0c94	ldp	x22, x21, [sp, #0x10]
00000000003b0c98	ldp	x24, x23, [sp], #0x40
00000000003b0c9c	ret
```

### `ccStreamUnpacker::ccStreamUnpacker(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool)`

- **符号原名**：`__ZN16ccStreamUnpackerC2ERKNSt3__16vectorIhNS0_9allocatorIhEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000003b06f4	stp	x24, x23, [sp, #-0x40]!
00000000003b06f8	stp	x22, x21, [sp, #0x10]
00000000003b06fc	stp	x20, x19, [sp, #0x20]
00000000003b0700	stp	x29, x30, [sp, #0x30]
00000000003b0704	add	x29, sp, #0x30
00000000003b0708	mov	x19, x0
00000000003b070c	strb	wzr, [x0, #0xc]
00000000003b0710	adrp	x8, 1559 ; 0x9c7000
00000000003b0714	add	x8, x8, #0xc78
00000000003b0718	str	x8, [x0]
00000000003b071c	movi.2d	v0, #0000000000000000
00000000003b0720	mov	x24, x0
00000000003b0724	str	q0, [x24, #0x20]!
00000000003b0728	str	wzr, [x0, #0x18]
00000000003b072c	strb	wzr, [x0, #0x14]
00000000003b0730	str	q0, [x0, #0x30]
00000000003b0734	mov	w8, #0x1
00000000003b0738	str	w8, [x0, #0x10]
00000000003b073c	ldp	x20, x21, [x1]
00000000003b0740	sub	x22, x21, x20
00000000003b0744	lsl	w8, w22, #3
00000000003b0748	str	w8, [x0, #0x8]
00000000003b074c	cbz	w2, 0x3b077c
00000000003b0750	mov	w0, #0x18
00000000003b0754	bl	0x889298 ; symbol stub for: __Znwm
00000000003b0758	mov	x23, x0
00000000003b075c	stp	xzr, xzr, [x0, #0x8]
00000000003b0760	str	xzr, [x0]
00000000003b0764	mov	x1, x20
00000000003b0768	mov	x2, x21
00000000003b076c	mov	x3, x22
00000000003b0770	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE16__init_with_sizeB8ue170006IPhS5_EEvT_T0_m
00000000003b0774	str	x23, [x24]
00000000003b0778	ldr	x20, [x23]
00000000003b077c	str	x20, [x19, #0x28]
00000000003b0780	mov	x0, x19
00000000003b0784	ldp	x29, x30, [sp, #0x30]
00000000003b0788	ldp	x20, x19, [sp, #0x20]
00000000003b078c	ldp	x22, x21, [sp, #0x10]
00000000003b0790	ldp	x24, x23, [sp], #0x40
00000000003b0794	ret
00000000003b0798	mov	x19, x0
00000000003b079c	mov	x0, x23
00000000003b07a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b07a4	mov	x0, x19
00000000003b07a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStreamUnpacker::ccStreamUnpacker(unsigned char const*, int, bool)`

- **符号原名**：`__ZN16ccStreamUnpackerC2EPKhib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000003b0888	stp	x22, x21, [sp, #-0x30]!
00000000003b088c	stp	x20, x19, [sp, #0x10]
00000000003b0890	stp	x29, x30, [sp, #0x20]
00000000003b0894	add	x29, sp, #0x20
00000000003b0898	mov	x20, x1
00000000003b089c	mov	x19, x0
00000000003b08a0	strb	wzr, [x0, #0xc]
00000000003b08a4	adrp	x8, 1559 ; 0x9c7000
00000000003b08a8	add	x8, x8, #0xc78
00000000003b08ac	str	x8, [x0]
00000000003b08b0	movi.2d	v0, #0000000000000000
00000000003b08b4	mov	x22, x0
00000000003b08b8	str	q0, [x22, #0x20]!
00000000003b08bc	str	wzr, [x0, #0x18]
00000000003b08c0	strb	wzr, [x0, #0x14]
00000000003b08c4	mov	w8, #0x1
00000000003b08c8	str	w8, [x0, #0x10]
00000000003b08cc	mov	w8, #0x7fffffff
00000000003b08d0	str	q0, [x0, #0x30]
00000000003b08d4	cmp	w2, w8
00000000003b08d8	csel	w8, w2, w8, lo
00000000003b08dc	str	w8, [x0, #0x8]
00000000003b08e0	cmp	w2, #0x1
00000000003b08e4	b.lt	0x3b0928
00000000003b08e8	cbz	w3, 0x3b0928
00000000003b08ec	mov	x21, x2
00000000003b08f0	mov	w0, #0x18
00000000003b08f4	bl	0x889298 ; symbol stub for: __Znwm
00000000003b08f8	lsr	w8, w21, #3
00000000003b08fc	tst	w21, #0x7
00000000003b0900	stp	xzr, xzr, [x0, #0x8]
00000000003b0904	cinc	w4, w8, ne
00000000003b0908	str	xzr, [x0]
00000000003b090c	str	x0, [x22]
00000000003b0910	add	x3, x20, x4
00000000003b0914	mov	x1, #0x0
00000000003b0918	mov	x2, x20
00000000003b091c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__insert_with_sizeB8ue170006IPKhS6_EENS_11__wrap_iterIPhEENS7_IS6_EET_T0_l
00000000003b0920	ldr	x8, [x22]
00000000003b0924	ldr	x20, [x8]
00000000003b0928	str	x20, [x19, #0x28]
00000000003b092c	mov	x0, x19
00000000003b0930	ldp	x29, x30, [sp, #0x20]
00000000003b0934	ldp	x20, x19, [sp, #0x10]
00000000003b0938	ldp	x22, x21, [sp], #0x30
00000000003b093c	ret
```

### `ccStreamUnpacker::ccStreamUnpacker(ccStreamUnpacker const&)`

- **符号原名**：`__ZN16ccStreamUnpackerC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000003b05d0	stp	x22, x21, [sp, #-0x30]!
00000000003b05d4	stp	x20, x19, [sp, #0x10]
00000000003b05d8	stp	x29, x30, [sp, #0x20]
00000000003b05dc	add	x29, sp, #0x20
00000000003b05e0	mov	x19, x0
00000000003b05e4	ldr	w8, [x1, #0x8]
00000000003b05e8	str	w8, [x0, #0x8]
00000000003b05ec	ldrb	w8, [x1, #0xc]
00000000003b05f0	strb	w8, [x0, #0xc]
00000000003b05f4	ldr	w8, [x1, #0x10]
00000000003b05f8	str	w8, [x0, #0x10]
00000000003b05fc	ldrb	w8, [x1, #0x14]
00000000003b0600	strb	w8, [x0, #0x14]
00000000003b0604	adrp	x8, 1559 ; 0x9c7000
00000000003b0608	add	x8, x8, #0xc78
00000000003b060c	str	x8, [x0]
00000000003b0610	ldr	w8, [x1, #0x18]
00000000003b0614	str	w8, [x0, #0x18]
00000000003b0618	str	xzr, [x0, #0x20]
00000000003b061c	ldur	q0, [x1, #0x28]
00000000003b0620	stur	q0, [x0, #0x28]
00000000003b0624	ldr	x8, [x1, #0x38]
00000000003b0628	str	x8, [x0, #0x38]
00000000003b062c	ldr	x21, [x1, #0x20]
00000000003b0630	cbz	x21, 0x3b0658
00000000003b0634	mov	w0, #0x18
00000000003b0638	bl	0x889298 ; symbol stub for: __Znwm
00000000003b063c	mov	x20, x0
00000000003b0640	stp	xzr, xzr, [x0, #0x8]
00000000003b0644	str	xzr, [x0]
00000000003b0648	ldp	x1, x2, [x21]
00000000003b064c	sub	x3, x2, x1
00000000003b0650	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE16__init_with_sizeB8ue170006IPhS5_EEvT_T0_m
00000000003b0654	str	x20, [x19, #0x20]
00000000003b0658	strb	wzr, [x19, #0x14]
00000000003b065c	mov	x0, x19
00000000003b0660	ldp	x29, x30, [sp, #0x20]
00000000003b0664	ldp	x20, x19, [sp, #0x10]
00000000003b0668	ldp	x22, x21, [sp], #0x30
00000000003b066c	ret
00000000003b0670	mov	x19, x0
00000000003b0674	mov	x0, x20
00000000003b0678	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b067c	mov	x0, x19
00000000003b0680	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStreamUnpacker::Read_BinaryString(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, int, int)`

- **符号原名**：`__ZN16ccStreamUnpacker17Read_BinaryStringERNSt3__16vectorIhNS0_9allocatorIhEEEEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000003b1ccc	stp	x22, x21, [sp, #-0x30]!
00000000003b1cd0	stp	x20, x19, [sp, #0x10]
00000000003b1cd4	stp	x29, x30, [sp, #0x20]
00000000003b1cd8	add	x29, sp, #0x20
00000000003b1cdc	mov	x20, x1
00000000003b1ce0	mov	x19, x0
00000000003b1ce4	mov	w8, #0x1f
00000000003b1ce8	cmp	w2, #0x0
00000000003b1cec	csel	w1, w8, w2, eq
00000000003b1cf0	mov	w8, #0x3
00000000003b1cf4	cmp	w3, #0x0
00000000003b1cf8	csel	w2, w8, w3, eq
00000000003b1cfc	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000003b1d00	cbz	w0, 0x3b1d30
00000000003b1d04	mov	x21, x0
00000000003b1d08	sxtw	x8, w21
00000000003b1d0c	ldp	x2, x9, [x20]
00000000003b1d10	sub	x9, x9, x2
00000000003b1d14	cmp	x9, w0, sxtw
00000000003b1d18	b.hs	0x3b1d48
00000000003b1d1c	sub	x1, x8, x9
00000000003b1d20	mov	x0, x20
00000000003b1d24	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
00000000003b1d28	ldr	x2, [x20]
00000000003b1d2c	b	0x3b1d58
00000000003b1d30	ldr	x8, [x20]
00000000003b1d34	str	x8, [x20, #0x8]
00000000003b1d38	ldp	x29, x30, [sp, #0x20]
00000000003b1d3c	ldp	x20, x19, [sp, #0x10]
00000000003b1d40	ldp	x22, x21, [sp], #0x30
00000000003b1d44	ret
00000000003b1d48	cmp	x9, x8
00000000003b1d4c	b.ls	0x3b1d58
00000000003b1d50	add	x8, x2, x8
00000000003b1d54	str	x8, [x20, #0x8]
00000000003b1d58	lsl	w1, w21, #3
00000000003b1d5c	mov	x0, x19
00000000003b1d60	ldp	x29, x30, [sp, #0x20]
00000000003b1d64	ldp	x20, x19, [sp, #0x10]
00000000003b1d68	ldp	x22, x21, [sp], #0x30
00000000003b1d6c	b	__ZN16ccStreamUnpacker8Read_VarEjPv
```

### `ccStreamUnpacker::Read_BinaryString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int, int)`

- **符号原名**：`__ZN16ccStreamUnpacker17Read_BinaryStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000003b1c38	stp	x22, x21, [sp, #-0x30]!
00000000003b1c3c	stp	x20, x19, [sp, #0x10]
00000000003b1c40	stp	x29, x30, [sp, #0x20]
00000000003b1c44	add	x29, sp, #0x20
00000000003b1c48	mov	x19, x1
00000000003b1c4c	mov	x20, x0
00000000003b1c50	mov	w8, #0x1f
00000000003b1c54	cmp	w2, #0x0
00000000003b1c58	csel	w1, w8, w2, eq
00000000003b1c5c	mov	w8, #0x3
00000000003b1c60	cmp	w3, #0x0
00000000003b1c64	csel	w2, w8, w3, eq
00000000003b1c68	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000003b1c6c	mov	x21, x0
00000000003b1c70	sxtw	x1, w21
00000000003b1c74	mov	x0, x19
00000000003b1c78	mov	w2, #0x0
00000000003b1c7c	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
00000000003b1c80	cmp	w21, #0x1
00000000003b1c84	b.lt	0x3b1cbc
00000000003b1c88	mov	x22, #0x0
00000000003b1c8c	mov	w21, w21
00000000003b1c90	mov	x0, x20
00000000003b1c94	mov	w1, #0x8
00000000003b1c98	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b1c9c	ldrsb	w8, [x19, #0x17]
00000000003b1ca0	ldr	x9, [x19]
00000000003b1ca4	cmp	w8, #0x0
00000000003b1ca8	csel	x8, x9, x19, lt
00000000003b1cac	strb	w0, [x8, x22]
00000000003b1cb0	add	x22, x22, #0x1
00000000003b1cb4	cmp	x21, x22
00000000003b1cb8	b.ne	0x3b1c90
00000000003b1cbc	ldp	x29, x30, [sp, #0x20]
00000000003b1cc0	ldp	x20, x19, [sp, #0x10]
00000000003b1cc4	ldp	x22, x21, [sp], #0x30
00000000003b1cc8	ret
```

### `ccStreamUnpacker::_Compactly(unsigned int, unsigned int)`

- **符号原名**：`__ZN16ccStreamUnpacker10_CompactlyEjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000003b1860	stp	x22, x21, [sp, #-0x30]!
00000000003b1864	stp	x20, x19, [sp, #0x10]
00000000003b1868	stp	x29, x30, [sp, #0x20]
00000000003b186c	add	x29, sp, #0x20
00000000003b1870	mov	x19, x2
00000000003b1874	mov	x20, x0
00000000003b1878	cbz	w1, 0x3b188c
00000000003b187c	cmp	w1, #0x1
00000000003b1880	b.ne	0x3b1894
00000000003b1884	mov	w8, #0x0
00000000003b1888	b	0x3b18ac
00000000003b188c	mov	w8, #-0x1
00000000003b1890	b	0x3b18ac
00000000003b1894	mov	w8, #0x0
00000000003b1898	lsr	w9, w1, #1
00000000003b189c	add	w8, w8, #0x1
00000000003b18a0	cmp	w1, #0x4
00000000003b18a4	mov	x1, x9
00000000003b18a8	b.hs	0x3b1898
00000000003b18ac	cmp	w8, #0x0
00000000003b18b0	csel	w8, w8, wzr, gt
00000000003b18b4	sub	w8, w8, w19
00000000003b18b8	add	w21, w8, #0x1
00000000003b18bc	mov	x0, x20
00000000003b18c0	mov	w1, #0x1
00000000003b18c4	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b18c8	add	w21, w21, w19
00000000003b18cc	cbz	w0, 0x3b18bc
00000000003b18d0	mov	x0, x20
00000000003b18d4	mov	x1, x21
00000000003b18d8	ldp	x29, x30, [sp, #0x20]
00000000003b18dc	ldp	x20, x19, [sp, #0x10]
00000000003b18e0	ldp	x22, x21, [sp], #0x30
00000000003b18e4	b	__ZN16ccStreamUnpacker4ReadEj
```

### `ccStreamUnpacker::Read_IntoStream(ccStreamPacker&, int)`

- **符号原名**：`__ZN16ccStreamUnpacker15Read_IntoStreamER14ccStreamPackeri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000003b227c	stp	x24, x23, [sp, #-0x40]!
00000000003b2280	stp	x22, x21, [sp, #0x10]
00000000003b2284	stp	x20, x19, [sp, #0x20]
00000000003b2288	stp	x29, x30, [sp, #0x30]
00000000003b228c	add	x29, sp, #0x30
00000000003b2290	mov	x19, x2
00000000003b2294	mov	x20, x1
00000000003b2298	mov	x21, x0
00000000003b229c	mov	x0, x1
00000000003b22a0	bl	__ZN14ccStreamPacker5EmptyEv
00000000003b22a4	cmp	w19, #0x1
00000000003b22a8	b.lt	0x3b22dc
00000000003b22ac	mov	w23, #0x8
00000000003b22b0	cmp	w19, #0x8
00000000003b22b4	csel	w22, w19, w23, lo
00000000003b22b8	mov	x0, x21
00000000003b22bc	mov	x1, x22
00000000003b22c0	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b22c4	mov	x2, x0
00000000003b22c8	mov	x0, x20
00000000003b22cc	mov	x1, x22
00000000003b22d0	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b22d4	subs	w19, w19, #0x8
00000000003b22d8	b.hi	0x3b22b0
00000000003b22dc	ldp	x29, x30, [sp, #0x30]
00000000003b22e0	ldp	x20, x19, [sp, #0x20]
00000000003b22e4	ldp	x22, x21, [sp, #0x10]
00000000003b22e8	ldp	x24, x23, [sp], #0x40
00000000003b22ec	ret
```

### `ccStreamUnpacker::Read_BinaryString_Skip(bool, unsigned int, unsigned int)`

- **符号原名**：`__ZN16ccStreamUnpacker22Read_BinaryString_SkipEbjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000003b1d70	stp	x22, x21, [sp, #-0x30]!
00000000003b1d74	stp	x20, x19, [sp, #0x10]
00000000003b1d78	stp	x29, x30, [sp, #0x20]
00000000003b1d7c	add	x29, sp, #0x20
00000000003b1d80	mov	x21, x1
00000000003b1d84	mov	x19, x0
00000000003b1d88	mov	w8, #0x1f
00000000003b1d8c	cmp	w2, #0x0
00000000003b1d90	csel	w1, w8, w2, eq
00000000003b1d94	mov	w8, #0x3
00000000003b1d98	cmp	w3, #0x0
00000000003b1d9c	csel	w2, w8, w3, eq
00000000003b1da0	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000003b1da4	mov	x20, x0
00000000003b1da8	tbnz	w21, #0x0, 0x3b1dbc
00000000003b1dac	ldr	w8, [x19, #0x18]
00000000003b1db0	add	w1, w8, w20, lsl #3
00000000003b1db4	mov	x0, x19
00000000003b1db8	bl	__ZN16ccStreamUnpacker15SetReadPositionEi
00000000003b1dbc	mov	x0, x20
00000000003b1dc0	ldp	x29, x30, [sp, #0x20]
00000000003b1dc4	ldp	x20, x19, [sp, #0x10]
00000000003b1dc8	ldp	x22, x21, [sp], #0x30
00000000003b1dcc	ret
```

### `ccStreamUnpacker::Read_Vbi(ccVecWithBitCount&, unsigned int, unsigned int)`

- **符号原名**：`__ZN16ccStreamUnpacker8Read_VbiER17ccVecWithBitCountjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003b1fa8	stp	x20, x19, [sp, #-0x20]!
00000000003b1fac	stp	x29, x30, [sp, #0x10]
00000000003b1fb0	add	x29, sp, #0x10
00000000003b1fb4	mov	x19, x1
00000000003b1fb8	mov	x20, x0
00000000003b1fbc	bl	__ZN16ccStreamUnpacker17Read_BinaryStringERNSt3__16vectorIhNS0_9allocatorIhEEEEii
00000000003b1fc0	ldp	x8, x9, [x19]
00000000003b1fc4	cmp	x8, x9
00000000003b1fc8	b.eq	0x3b1fe8
00000000003b1fcc	mov	x0, x20
00000000003b1fd0	mov	w1, #0x3
00000000003b1fd4	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b1fd8	mov	w8, #0x8
00000000003b1fdc	cmp	w0, #0x0
00000000003b1fe0	csel	w8, w8, w0, eq
00000000003b1fe4	b	0x3b1fec
00000000003b1fe8	mov	w8, #0x0
00000000003b1fec	str	w8, [x19, #0x18]
00000000003b1ff0	ldp	x29, x30, [sp, #0x10]
00000000003b1ff4	ldp	x20, x19, [sp], #0x20
00000000003b1ff8	ret
```

### `ccStreamUnpacker::_Boolean()`

- **符号原名**：`__ZN16ccStreamUnpacker8_BooleanEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000003b0f68	stp	x20, x19, [sp, #-0x20]!
00000000003b0f6c	stp	x29, x30, [sp, #0x10]
00000000003b0f70	add	x29, sp, #0x10
00000000003b0f74	mov	x19, x0
00000000003b0f78	ldr	w8, [x0, #0x18]
00000000003b0f7c	ands	w9, w8, #0x7
00000000003b0f80	b.ne	0x3b0f94
00000000003b0f84	mov	x0, x19
00000000003b0f88	bl	__ZN16ccStreamUnpacker9Extend_InEv
00000000003b0f8c	ldr	w8, [x19, #0x18]
00000000003b0f90	and	w9, w8, #0x7
00000000003b0f94	eor	w9, w9, #0x7
00000000003b0f98	ldrb	w10, [x19, #0xc]
00000000003b0f9c	lsr	w9, w10, w9
00000000003b0fa0	and	w0, w9, #0x1
00000000003b0fa4	add	w8, w8, #0x1
00000000003b0fa8	str	w8, [x19, #0x18]
00000000003b0fac	ldp	x29, x30, [sp, #0x10]
00000000003b0fb0	ldp	x20, x19, [sp], #0x20
00000000003b0fb4	ret
```

### `ccStreamUnpacker::_VarOnByteBoundary(unsigned int, void*)`

- **符号原名**：`__ZN16ccStreamUnpacker18_VarOnByteBoundaryEjPv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000003b16d8	stp	x22, x21, [sp, #-0x30]!
00000000003b16dc	stp	x20, x19, [sp, #0x10]
00000000003b16e0	stp	x29, x30, [sp, #0x20]
00000000003b16e4	add	x29, sp, #0x20
00000000003b16e8	cbz	w1, 0x3b1710
00000000003b16ec	mov	x19, x2
00000000003b16f0	mov	x20, x1
00000000003b16f4	mov	x21, x0
00000000003b16f8	mov	x0, x21
00000000003b16fc	mov	w1, #0x8
00000000003b1700	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b1704	strb	w0, [x19], #0x1
00000000003b1708	subs	w20, w20, #0x1
00000000003b170c	b.ne	0x3b16f8
00000000003b1710	ldp	x29, x30, [sp, #0x20]
00000000003b1714	ldp	x20, x19, [sp, #0x10]
00000000003b1718	ldp	x22, x21, [sp], #0x30
00000000003b171c	ret
```

### `ccStreamUnpacker::_KnownCeiling(unsigned int)`

- **符号原名**：`__ZN16ccStreamUnpacker13_KnownCeilingEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000003b1934	cbz	w1, 0x3b1948
00000000003b1938	cmp	w1, #0x1
00000000003b193c	b.ne	0x3b1950
00000000003b1940	mov	w8, #0x0
00000000003b1944	b	0x3b1968
00000000003b1948	mov	w8, #-0x1
00000000003b194c	b	0x3b1968
00000000003b1950	mov	w8, #0x0
00000000003b1954	lsr	w9, w1, #1
00000000003b1958	add	w8, w8, #0x1
00000000003b195c	cmp	w1, #0x4
00000000003b1960	mov	x1, x9
00000000003b1964	b.hs	0x3b1954
00000000003b1968	cmp	w8, #0x0
00000000003b196c	csel	w8, w8, wzr, gt
00000000003b1970	add	w1, w8, #0x1
00000000003b1974	b	__ZN16ccStreamUnpacker4ReadEj
```

### `ccStreamUnpacker::ccStreamUnpacker(csBinaryStream&, int)`

- **符号原名**：`__ZN16ccStreamUnpackerC2ER14csBinaryStreami`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003b0944	strb	wzr, [x0, #0xc]
00000000003b0948	adrp	x8, 1559 ; 0x9c7000
00000000003b094c	add	x8, x8, #0xc78
00000000003b0950	str	x8, [x0]
00000000003b0954	str	wzr, [x0, #0x18]
00000000003b0958	strb	wzr, [x0, #0x14]
00000000003b095c	stp	xzr, xzr, [x0, #0x20]
00000000003b0960	mov	w8, #0x4
00000000003b0964	str	w8, [x0, #0x10]
00000000003b0968	lsl	w8, w2, #3
00000000003b096c	stp	xzr, x1, [x0, #0x30]
00000000003b0970	mov	w9, #0x7fffffff
00000000003b0974	cmp	w2, #0x0
00000000003b0978	csel	w8, w9, w8, lt
00000000003b097c	str	w8, [x0, #0x8]
00000000003b0980	ret
```

### `ccStreamUnpacker::ccStreamUnpacker(csBinaryStream&, int)`

- **符号原名**：`__ZN16ccStreamUnpackerC1ER14csBinaryStreami`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003b0984	strb	wzr, [x0, #0xc]
00000000003b0988	adrp	x8, 1559 ; 0x9c7000
00000000003b098c	add	x8, x8, #0xc78
00000000003b0990	str	x8, [x0]
00000000003b0994	str	wzr, [x0, #0x18]
00000000003b0998	strb	wzr, [x0, #0x14]
00000000003b099c	stp	xzr, xzr, [x0, #0x20]
00000000003b09a0	mov	w8, #0x4
00000000003b09a4	str	w8, [x0, #0x10]
00000000003b09a8	lsl	w8, w2, #3
00000000003b09ac	stp	xzr, x1, [x0, #0x30]
00000000003b09b0	mov	w9, #0x7fffffff
00000000003b09b4	cmp	w2, #0x0
00000000003b09b8	csel	w8, w9, w8, lt
00000000003b09bc	str	w8, [x0, #0x8]
00000000003b09c0	ret
```

### `ccStreamUnpacker::Read_Vbi_Skip(bool, unsigned int, unsigned int)`

- **符号原名**：`__ZN16ccStreamUnpacker13Read_Vbi_SkipEbjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003b1ffc	stp	x20, x19, [sp, #-0x20]!
00000000003b2000	stp	x29, x30, [sp, #0x10]
00000000003b2004	add	x29, sp, #0x10
00000000003b2008	mov	x20, x1
00000000003b200c	mov	x19, x0
00000000003b2010	bl	__ZN16ccStreamUnpacker22Read_BinaryString_SkipEbjj
00000000003b2014	tbz	w20, #0x0, 0x3b2024
00000000003b2018	ldp	x29, x30, [sp, #0x10]
00000000003b201c	ldp	x20, x19, [sp], #0x20
00000000003b2020	ret
00000000003b2024	mov	x0, x19
00000000003b2028	mov	w1, #0x3
00000000003b202c	ldp	x29, x30, [sp, #0x10]
00000000003b2030	ldp	x20, x19, [sp], #0x20
00000000003b2034	b	__ZN16ccStreamUnpacker6Read_8Ej
```

### `ccStreamUnpacker::ccStreamUnpacker(ccStreamPacker const&, bool)`

- **符号原名**：`__ZN16ccStreamUnpackerC2ERK14ccStreamPackerb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000003b0684	ldr	w8, [x1, #0x8]
00000000003b0688	str	w8, [x0, #0x8]
00000000003b068c	ldrb	w8, [x1, #0xc]
00000000003b0690	strb	w8, [x0, #0xc]
00000000003b0694	ldr	w8, [x1, #0x10]
00000000003b0698	str	w8, [x0, #0x10]
00000000003b069c	adrp	x8, 1559 ; 0x9c7000
00000000003b06a0	add	x8, x8, #0xc78
00000000003b06a4	str	x8, [x0]
00000000003b06a8	str	wzr, [x0, #0x18]
00000000003b06ac	strb	wzr, [x0, #0x14]
00000000003b06b0	movi.2d	v0, #0000000000000000
00000000003b06b4	stp	q0, q0, [x0, #0x20]
00000000003b06b8	ret
```

### `ccStreamUnpacker::ccStreamUnpacker(ccStreamPacker const&, bool)`

- **符号原名**：`__ZN16ccStreamUnpackerC1ERK14ccStreamPackerb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000003b06bc	ldr	w8, [x1, #0x8]
00000000003b06c0	str	w8, [x0, #0x8]
00000000003b06c4	ldrb	w8, [x1, #0xc]
00000000003b06c8	strb	w8, [x0, #0xc]
00000000003b06cc	ldr	w8, [x1, #0x10]
00000000003b06d0	str	w8, [x0, #0x10]
00000000003b06d4	adrp	x8, 1559 ; 0x9c7000
00000000003b06d8	add	x8, x8, #0xc78
00000000003b06dc	str	x8, [x0]
00000000003b06e0	str	wzr, [x0, #0x18]
00000000003b06e4	strb	wzr, [x0, #0x14]
00000000003b06e8	movi.2d	v0, #0000000000000000
00000000003b06ec	stp	q0, q0, [x0, #0x20]
00000000003b06f0	ret
```

### `ccStreamUnpacker::operator=(ccStreamUnpacker const&)`

- **符号原名**：`__ZN16ccStreamUnpackeraSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003b0598	stp	x20, x19, [sp, #-0x20]!
00000000003b059c	stp	x29, x30, [sp, #0x10]
00000000003b05a0	add	x29, sp, #0x10
00000000003b05a4	mov	x19, x1
00000000003b05a8	mov	x20, x0
00000000003b05ac	ldr	x8, [x0]
00000000003b05b0	ldr	x8, [x8, #0x20]
00000000003b05b4	blr	x8
00000000003b05b8	mov	x0, x20
00000000003b05bc	mov	x1, x19
00000000003b05c0	ldp	x29, x30, [sp, #0x10]
00000000003b05c4	ldp	x20, x19, [sp], #0x20
00000000003b05c8	b	__ZN16ccStreamUnpackerC2ERKS_
```

### `ccStreamUnpacker::ccStreamUnpacker(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN16ccStreamUnpackerC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003b09c4	str	wzr, [x0, #0x8]
00000000003b09c8	strb	wzr, [x0, #0xc]
00000000003b09cc	adrp	x8, 1559 ; 0x9c7000
00000000003b09d0	add	x8, x8, #0xc78
00000000003b09d4	str	x8, [x0]
00000000003b09d8	str	wzr, [x0, #0x18]
00000000003b09dc	strb	wzr, [x0, #0x14]
00000000003b09e0	movi.2d	v0, #0000000000000000
00000000003b09e4	stp	q0, q0, [x0, #0x20]
00000000003b09e8	str	x1, [x0, #0x30]
00000000003b09ec	mov	w8, #0x3
00000000003b09f0	str	w8, [x0, #0x10]
00000000003b09f4	ret
```

### `ccStreamUnpacker::ccStreamUnpacker(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN16ccStreamUnpackerC1ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003b09f8	str	wzr, [x0, #0x8]
00000000003b09fc	strb	wzr, [x0, #0xc]
00000000003b0a00	adrp	x8, 1559 ; 0x9c7000
00000000003b0a04	add	x8, x8, #0xc78
00000000003b0a08	str	x8, [x0]
00000000003b0a0c	str	wzr, [x0, #0x18]
00000000003b0a10	strb	wzr, [x0, #0x14]
00000000003b0a14	movi.2d	v0, #0000000000000000
00000000003b0a18	stp	q0, q0, [x0, #0x20]
00000000003b0a1c	str	x1, [x0, #0x30]
00000000003b0a20	mov	w8, #0x3
00000000003b0a24	str	w8, [x0, #0x10]
00000000003b0a28	ret
```

### `ccStreamUnpacker::GetDataAsBuffer() const`

- **符号原名**：`__ZNK16ccStreamUnpacker15GetDataAsBufferEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003b3a44	ldr	w8, [x0, #0x10]
00000000003b3a48	cmp	w8, #0x1
00000000003b3a4c	b.ne	0x3b3a58
00000000003b3a50	ldr	x0, [x0, #0x28]
00000000003b3a54	ret
00000000003b3a58	mov	x0, #0x0
00000000003b3a5c	ret
```

### `ccStreamUnpacker::MoveToByteBoundary()`

- **符号原名**：`__ZN16ccStreamUnpacker18MoveToByteBoundaryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000003b3a2c	ldr	w8, [x0, #0x18]
00000000003b3a30	neg	w9, w8
00000000003b3a34	and	w9, w9, #0x7
00000000003b3a38	add	w8, w9, w8
00000000003b3a3c	str	w8, [x0, #0x18]
00000000003b3a40	ret
```

### `ccStreamUnpacker::Initialize()`

- **符号原名**：`__ZN16ccStreamUnpacker10InitializeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003b0584	str	wzr, [x0, #0x18]
00000000003b0588	strb	wzr, [x0, #0x14]
00000000003b058c	stp	xzr, xzr, [x0, #0x30]
00000000003b0590	str	xzr, [x0, #0x28]
00000000003b0594	ret
```

### `ccStreamUnpacker::MakeString() const`

- **符号原名**：`__ZNK16ccStreamUnpacker10MakeStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003b2bec	mov	w1, #0x0
00000000003b2bf0	mov	w3, #0x10
00000000003b2bf4	mov	w4, #0x0
00000000003b2bf8	mov	w5, #0x0
00000000003b2bfc	b	__Z24ccBitStreamToText_streamRK16ccStreamUnpackerbPKcibb
```


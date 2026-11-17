# 类反汇编规范：`UTF8Iterator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：31

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UTF8Iterator::UTF8Iterator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 12 | Medium |
| `UTF8Iterator::UTF8Iterator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 12 | Medium |
| `UTF8Iterator::UTF8Iterator(unsigned char const*)` | 4 | Trivial/Inline |
| `UTF8Iterator::UTF8Iterator(unsigned char const*)` | 4 | Trivial/Inline |
| `UTF8Iterator::UTF8Iterator(char const*)` | 4 | Trivial/Inline |
| `UTF8Iterator::UTF8Iterator(char const*)` | 4 | Trivial/Inline |
| `UTF8Iterator::GetCharacterIndex() const` | 2 | Trivial/Inline |
| `UTF8Iterator::GetByteIndex() const` | 2 | Trivial/Inline |
| `UTF8Iterator::GetUTF8Length() const` | 2 | Trivial/Inline |
| `UTF8Iterator::MeasureUTF8CodePointLengthInBytes(unsigned char const*)` | 31 | Medium |
| `UTF8Iterator::GetUTF16Index() const` | 2 | Trivial/Inline |
| `UTF8Iterator::GetUTF16Length() const` | 9 | Medium |
| `UTF8Iterator::GetCharacter() const` | 2 | Trivial/Inline |
| `UTF8Iterator::GetUTF32CharacterFromUTF8Pointer(unsigned char const*)` | 142 | Complex |
| `UTF8Iterator::Next()` | 35 | Complex |
| `UTF8Iterator::AtEnd() const` | 5 | Medium |
| `UTF8Iterator::Previous()` | 40 | Complex |
| `UTF8Iterator::AtStart() const` | 4 | Trivial/Inline |
| `UTF8Iterator::GoToEnd()` | 10 | Medium |
| `UTF8Iterator::GoToStart()` | 4 | Trivial/Inline |
| `UTF8Iterator::GoForwards(int)` | 13 | Medium |
| `UTF8Iterator::GoBackwards(int)` | 13 | Medium |
| `UTF8Iterator::operator++()` | 9 | Medium |
| `UTF8Iterator::operator++(int)` | 5 | Medium |
| `UTF8Iterator::operator--()` | 9 | Medium |
| `UTF8Iterator::operator--(int)` | 5 | Medium |
| `UTF8Iterator::GetUTF32CharacterAtIndex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long)` | 6 | Medium |
| `UTF8Iterator::GetUTF32CharacterFromUTF8Pointer(char const*)` | 1 | Trivial/Inline |
| `UTF8Iterator::MeasureUTF8CodePointLengthInBytes(char const*)` | 1 | Trivial/Inline |
| `UTF8Iterator::MeasureInternalUTF8CodeUnitsForCodePoint(char32_t)` | 38 | Complex |
| `UTF8Iterator::CalculateUTF8CodePointLengthInBytes(unsigned char const*)` | 21 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UTF8Iterator::GetUTF32CharacterFromUTF8Pointer(unsigned char const*)`

- **符号原名**：`__ZN12UTF8Iterator32GetUTF32CharacterFromUTF8PointerEPKh`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
00000000006f7cc0	sub	sp, sp, #0x70
00000000006f7cc4	stp	x20, x19, [sp, #0x50]
00000000006f7cc8	stp	x29, x30, [sp, #0x60]
00000000006f7ccc	add	x29, sp, #0x60
00000000006f7cd0	mov	x20, x0
00000000006f7cd4	bl	__ZN12UTF8Iterator33MeasureUTF8CodePointLengthInBytesEPKh
00000000006f7cd8	cbz	x0, 0x6f7cf8
00000000006f7cdc	subs	x8, x0, #0x1
00000000006f7ce0	b.ne	0x6f7d00
00000000006f7ce4	ldrsb	w9, [x20]
00000000006f7ce8	and	w8, w9, #0xff
00000000006f7cec	tbnz	w9, #0x1f, 0x6f7d3c
00000000006f7cf0	mov	x19, x8
00000000006f7cf4	b	0x6f7d28
00000000006f7cf8	mov	w19, #0x0
00000000006f7cfc	b	0x6f7d28
00000000006f7d00	ldrb	w9, [x20], #0x1
00000000006f7d04	add	w10, w0, #0x1
00000000006f7d08	mov	w11, #0xff
00000000006f7d0c	lsr	w10, w11, w10
00000000006f7d10	and	w9, w10, w9
00000000006f7d14	ldrb	w19, [x20], #0x1
00000000006f7d18	bfi	w19, w9, #6, #26
00000000006f7d1c	mov	x9, x19
00000000006f7d20	subs	x8, x8, #0x1
00000000006f7d24	b.ne	0x6f7d14
00000000006f7d28	mov	x0, x19
00000000006f7d2c	ldp	x29, x30, [sp, #0x60]
00000000006f7d30	ldp	x20, x19, [sp, #0x50]
00000000006f7d34	add	sp, sp, #0x70
00000000006f7d38	ret
00000000006f7d3c	cmp	w8, #0xad
00000000006f7d40	b.gt	0x6f7d6c
00000000006f7d44	mov	w19, #0x2022
00000000006f7d48	cmp	w8, #0x96
00000000006f7d4c	b.gt	0x6f7d90
00000000006f7d50	cmp	w8, #0x94
00000000006f7d54	b.gt	0x6f7dcc
00000000006f7d58	cmp	w8, #0x81
00000000006f7d5c	b.eq	0x6f7df4
00000000006f7d60	cmp	w8, #0x85
00000000006f7d64	b.eq	0x6f7e2c
00000000006f7d68	b	0x6f7e3c
00000000006f7d6c	cmp	w8, #0xc8
00000000006f7d70	b.gt	0x6f7db0
00000000006f7d74	cmp	w8, #0xb6
00000000006f7d78	b.gt	0x6f7de4
00000000006f7d7c	cmp	w8, #0xae
00000000006f7d80	b.eq	0x6f7e0c
00000000006f7d84	cmp	w8, #0xb0
00000000006f7d88	b.eq	0x6f7da8
00000000006f7d8c	b	0x6f7e3c
00000000006f7d90	cmp	w8, #0xa4
00000000006f7d94	b.gt	0x6f7dfc
00000000006f7d98	cmp	w8, #0x97
00000000006f7d9c	b.eq	0x6f7e34
00000000006f7da0	cmp	w8, #0xa1
00000000006f7da4	b.ne	0x6f7e3c
00000000006f7da8	mov	w19, #0xb0
00000000006f7dac	b	0x6f7d28
00000000006f7db0	cmp	w8, #0xd0
00000000006f7db4	b.gt	0x6f7e14
00000000006f7db8	cmp	w8, #0xc9
00000000006f7dbc	b.eq	0x6f7e2c
00000000006f7dc0	cmp	w8, #0xd0
00000000006f7dc4	b.eq	0x6f7ddc
00000000006f7dc8	b	0x6f7e3c
00000000006f7dcc	cmp	w8, #0x95
00000000006f7dd0	b.eq	0x6f7d28
00000000006f7dd4	cmp	w8, #0x96
00000000006f7dd8	b.ne	0x6f7e3c
00000000006f7ddc	mov	w19, #0x2013
00000000006f7de0	b	0x6f7d28
00000000006f7de4	cmp	w8, #0xb7
00000000006f7de8	b.eq	0x6f7e24
00000000006f7dec	cmp	w8, #0xc5
00000000006f7df0	b.ne	0x6f7e3c
00000000006f7df4	mov	w19, #0x212b
00000000006f7df8	b	0x6f7d28
00000000006f7dfc	cmp	w8, #0xa5
00000000006f7e00	b.eq	0x6f7d28
00000000006f7e04	cmp	w8, #0xa8
00000000006f7e08	b.ne	0x6f7e3c
00000000006f7e0c	mov	w19, #0xae
00000000006f7e10	b	0x6f7d28
00000000006f7e14	cmp	w8, #0xd1
00000000006f7e18	b.eq	0x6f7e34
00000000006f7e1c	cmp	w8, #0xe1
00000000006f7e20	b.ne	0x6f7e3c
00000000006f7e24	mov	w19, #0x2219
00000000006f7e28	b	0x6f7d28
00000000006f7e2c	mov	w19, #0x2026
00000000006f7e30	b	0x6f7d28
00000000006f7e34	mov	w19, #0x2014
00000000006f7e38	b	0x6f7d28
00000000006f7e3c	mov	w9, #0x1
00000000006f7e40	sturb	w9, [x29, #-0x11]
00000000006f7e44	sturb	w8, [x29, #-0x28]
00000000006f7e48	sturb	wzr, [x29, #-0x27]
00000000006f7e4c	add	x8, sp, #0x20
00000000006f7e50	sub	x0, x29, #0x28
00000000006f7e54	mov	w1, #0x0
00000000006f7e58	mov	w2, #0xfde9
00000000006f7e5c	bl	__Z15TranscodeStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE10CDXCharSetS8_
00000000006f7e60	add	x0, sp, #0x20
00000000006f7e64	sub	x1, x29, #0x28
00000000006f7e68	bl	__ZNSt3__1eqB8ue170006INS_9allocatorIcEEEEbRKNS_12basic_stringIcNS_11char_traitsIcEET_EES9_
00000000006f7e6c	tbz	w0, #0x0, 0x6f7e78
00000000006f7e70	mov	w19, #0xfffd
00000000006f7e74	b	0x6f7ea0
00000000006f7e78	add	x8, sp, #0x8
00000000006f7e7c	add	x0, sp, #0x20
00000000006f7e80	bl	__Z15ConvertUTF8to16RKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000006f7e84	ldrsb	w8, [sp, #0x1f]
00000000006f7e88	tbnz	w8, #0x1f, 0x6f7e94
00000000006f7e8c	ldrh	w19, [sp, #0x8]
00000000006f7e90	b	0x6f7ea0
00000000006f7e94	ldr	x0, [sp, #0x8]
00000000006f7e98	ldrh	w19, [x0]
00000000006f7e9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7ea0	ldrsb	w8, [sp, #0x37]
00000000006f7ea4	tbz	w8, #0x1f, 0x6f7eb0
00000000006f7ea8	ldr	x0, [sp, #0x20]
00000000006f7eac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7eb0	ldursb	w8, [x29, #-0x11]
00000000006f7eb4	tbz	w8, #0x1f, 0x6f7d28
00000000006f7eb8	ldur	x0, [x29, #-0x28]
00000000006f7ebc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7ec0	b	0x6f7d28
00000000006f7ec4	mov	x19, x0
00000000006f7ec8	ldrsb	w8, [sp, #0x37]
00000000006f7ecc	tbz	w8, #0x1f, 0x6f7ee0
00000000006f7ed0	ldr	x0, [sp, #0x20]
00000000006f7ed4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7ed8	b	0x6f7ee0
00000000006f7edc	mov	x19, x0
00000000006f7ee0	ldursb	w8, [x29, #-0x11]
00000000006f7ee4	tbz	w8, #0x1f, 0x6f7ef0
00000000006f7ee8	ldur	x0, [x29, #-0x28]
00000000006f7eec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7ef0	mov	x0, x19
00000000006f7ef4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8Iterator::Previous()`

- **符号原名**：`__ZN12UTF8Iterator8PreviousEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000006f7f98	stp	x20, x19, [sp, #-0x20]!
00000000006f7f9c	stp	x29, x30, [sp, #0x10]
00000000006f7fa0	add	x29, sp, #0x10
00000000006f7fa4	mov	x19, x0
00000000006f7fa8	ldp	x8, x9, [x0]
00000000006f7fac	sub	x9, x9, #0x1
00000000006f7fb0	add	x10, x9, #0x1
00000000006f7fb4	cmp	x10, x8
00000000006f7fb8	b.eq	0x6f8018
00000000006f7fbc	str	x9, [x19, #0x8]
00000000006f7fc0	ldr	x10, [x19, #0x18]
00000000006f7fc4	sub	x10, x10, #0x1
00000000006f7fc8	str	x10, [x19, #0x18]
00000000006f7fcc	ldrb	w10, [x9], #-0x1
00000000006f7fd0	and	w10, w10, #0xc0
00000000006f7fd4	cmp	w10, #0x80
00000000006f7fd8	b.eq	0x6f7fb0
00000000006f7fdc	add	x0, x9, #0x1
00000000006f7fe0	cmp	x0, x8
00000000006f7fe4	b.eq	0x6f8018
00000000006f7fe8	ldr	x8, [x19, #0x10]
00000000006f7fec	sub	x8, x8, #0x1
00000000006f7ff0	str	x8, [x19, #0x10]
00000000006f7ff4	bl	__ZN12UTF8Iterator32GetUTF32CharacterFromUTF8PointerEPKh
00000000006f7ff8	cmp	w0, #0x10, lsl #12
00000000006f7ffc	mov	x8, #-0x2
00000000006f8000	cinc	x8, x8, lo
00000000006f8004	ldr	x9, [x19, #0x20]
00000000006f8008	add	x8, x8, x9
00000000006f800c	str	x8, [x19, #0x20]
00000000006f8010	ldp	x8, x9, [x19]
00000000006f8014	b	0x6f8024
00000000006f8018	str	xzr, [x19, #0x10]
00000000006f801c	str	xzr, [x19, #0x20]
00000000006f8020	mov	x9, x8
00000000006f8024	cmp	x9, x8
00000000006f8028	cset	w0, ne
00000000006f802c	ldp	x29, x30, [sp, #0x10]
00000000006f8030	ldp	x20, x19, [sp], #0x20
00000000006f8034	ret
```

### `UTF8Iterator::MeasureInternalUTF8CodeUnitsForCodePoint(char32_t)`

- **符号原名**：`__ZN12UTF8Iterator40MeasureInternalUTF8CodeUnitsForCodePointEDi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000006f8178	stp	x20, x19, [sp, #-0x20]!
00000000006f817c	stp	x29, x30, [sp, #0x10]
00000000006f8180	add	x29, sp, #0x10
00000000006f8184	cmp	w0, #0x80
00000000006f8188	b.hs	0x6f8194
00000000006f818c	mov	w0, #0x1
00000000006f8190	b	0x6f81c0
00000000006f8194	cmp	w0, #0x800
00000000006f8198	b.hs	0x6f81a4
00000000006f819c	mov	w0, #0x2
00000000006f81a0	b	0x6f81c0
00000000006f81a4	cmp	w0, #0x10, lsl #12
00000000006f81a8	b.hs	0x6f81b4
00000000006f81ac	mov	w0, #0x3
00000000006f81b0	b	0x6f81c0
00000000006f81b4	cmp	w0, #0x110, lsl #12
00000000006f81b8	b.hs	0x6f81cc
00000000006f81bc	mov	w0, #0x4
00000000006f81c0	ldp	x29, x30, [sp, #0x10]
00000000006f81c4	ldp	x20, x19, [sp], #0x20
00000000006f81c8	ret
00000000006f81cc	mov	w0, #0x10
00000000006f81d0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006f81d4	mov	x19, x0
00000000006f81d8	adrp	x1, 565 ; 0x92d000
00000000006f81dc	add	x1, x1, #0xc39 ; literal pool for: "Invalid unicode code point"
00000000006f81e0	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000006f81e4	adrp	x1, 684 ; 0x9a4000
00000000006f81e8	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000006f81ec	adrp	x2, 684 ; 0x9a4000
00000000006f81f0	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000006f81f4	mov	x0, x19
00000000006f81f8	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006f81fc	mov	x20, x0
00000000006f8200	mov	x0, x19
00000000006f8204	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006f8208	mov	x0, x20
00000000006f820c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8Iterator::Next()`

- **符号原名**：`__ZN12UTF8Iterator4NextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000006f7ef8	stp	x22, x21, [sp, #-0x30]!
00000000006f7efc	stp	x20, x19, [sp, #0x10]
00000000006f7f00	stp	x29, x30, [sp, #0x20]
00000000006f7f04	add	x29, sp, #0x20
00000000006f7f08	ldr	x20, [x0, #0x8]
00000000006f7f0c	ldrb	w8, [x20]
00000000006f7f10	cbz	w8, 0x6f7f70
00000000006f7f14	mov	x19, x0
00000000006f7f18	mov	x0, x20
00000000006f7f1c	bl	__ZN12UTF8Iterator33MeasureUTF8CodePointLengthInBytesEPKh
00000000006f7f20	mov	x21, x0
00000000006f7f24	ldp	x8, x9, [x19, #0x10]
00000000006f7f28	add	x8, x8, #0x1
00000000006f7f2c	add	x9, x9, x0
00000000006f7f30	stp	x8, x9, [x19, #0x10]
00000000006f7f34	mov	x0, x20
00000000006f7f38	bl	__ZN12UTF8Iterator32GetUTF32CharacterFromUTF8PointerEPKh
00000000006f7f3c	cmp	w0, #0x10, lsl #12
00000000006f7f40	mov	w8, #0x1
00000000006f7f44	cinc	x8, x8, hs
00000000006f7f48	ldr	x9, [x19, #0x20]
00000000006f7f4c	add	x8, x8, x9
00000000006f7f50	str	x8, [x19, #0x20]
00000000006f7f54	ldr	x8, [x19, #0x8]
00000000006f7f58	add	x9, x8, x21
00000000006f7f5c	str	x9, [x19, #0x8]
00000000006f7f60	ldrb	w8, [x8, x21]
00000000006f7f64	cmp	w8, #0x0
00000000006f7f68	cset	w0, ne
00000000006f7f6c	b	0x6f7f74
00000000006f7f70	mov	w0, #0x0
00000000006f7f74	ldp	x29, x30, [sp, #0x20]
00000000006f7f78	ldp	x20, x19, [sp, #0x10]
00000000006f7f7c	ldp	x22, x21, [sp], #0x30
00000000006f7f80	ret
```

### `UTF8Iterator::MeasureUTF8CodePointLengthInBytes(unsigned char const*)`

- **符号原名**：`__ZN12UTF8Iterator33MeasureUTF8CodePointLengthInBytesEPKh`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000006f7c10	ldrb	w8, [x0]
00000000006f7c14	cbz	w8, 0x6f7c24
00000000006f7c18	tbnz	w8, #0x7, 0x6f7c2c
00000000006f7c1c	mov	w8, #0x1
00000000006f7c20	b	0x6f7c84
00000000006f7c24	mov	x8, #0x0
00000000006f7c28	b	0x6f7c84
00000000006f7c2c	and	w9, w8, #0xe0
00000000006f7c30	cmp	w9, #0xc0
00000000006f7c34	b.ne	0x6f7c40
00000000006f7c38	mov	w8, #0x2
00000000006f7c3c	b	0x6f7c64
00000000006f7c40	and	w9, w8, #0xf0
00000000006f7c44	cmp	w9, #0xe0
00000000006f7c48	b.ne	0x6f7c54
00000000006f7c4c	mov	w8, #0x3
00000000006f7c50	b	0x6f7c64
00000000006f7c54	and	w8, w8, #0xf8
00000000006f7c58	cmp	w8, #0xf0
00000000006f7c5c	b.ne	0x6f7c1c
00000000006f7c60	mov	w8, #0x4
00000000006f7c64	mov	w9, #0x1
00000000006f7c68	ldrb	w10, [x0, x9]
00000000006f7c6c	and	w10, w10, #0xc0
00000000006f7c70	cmp	w10, #0x80
00000000006f7c74	b.ne	0x6f7c1c
00000000006f7c78	add	x9, x9, #0x1
00000000006f7c7c	cmp	x8, x9
00000000006f7c80	b.ne	0x6f7c68
00000000006f7c84	mov	x0, x8
00000000006f7c88	ret
```

### `UTF8Iterator::CalculateUTF8CodePointLengthInBytes(unsigned char const*)`

- **符号原名**：`__ZN12UTF8Iterator35CalculateUTF8CodePointLengthInBytesEPKh`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000006f8210	ldrb	w8, [x0]
00000000006f8214	cbz	w8, 0x6f8224
00000000006f8218	tbnz	w8, #0x7, 0x6f822c
00000000006f821c	mov	w0, #0x1
00000000006f8220	ret
00000000006f8224	mov	x0, #0x0
00000000006f8228	ret
00000000006f822c	and	w9, w8, #0xe0
00000000006f8230	cmp	w9, #0xc0
00000000006f8234	b.ne	0x6f8240
00000000006f8238	mov	w0, #0x2
00000000006f823c	ret
00000000006f8240	and	w9, w8, #0xf0
00000000006f8244	mov	w10, #0x3
00000000006f8248	and	w8, w8, #0xf8
00000000006f824c	cmp	w8, #0xf0
00000000006f8250	mov	w8, #0x4
00000000006f8254	csinc	x8, x8, xzr, eq
00000000006f8258	cmp	w9, #0xe0
00000000006f825c	csel	x0, x10, x8, eq
00000000006f8260	ret
```

### `UTF8Iterator::GoForwards(int)`

- **符号原名**：`__ZN12UTF8Iterator10GoForwardsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006f8080	stp	x20, x19, [sp, #-0x20]!
00000000006f8084	stp	x29, x30, [sp, #0x10]
00000000006f8088	add	x29, sp, #0x10
00000000006f808c	cbz	w1, 0x6f80a8
00000000006f8090	mov	x19, x1
00000000006f8094	mov	x20, x0
00000000006f8098	sub	w19, w19, #0x1
00000000006f809c	mov	x0, x20
00000000006f80a0	bl	__ZN12UTF8Iterator4NextEv
00000000006f80a4	cbnz	w19, 0x6f8098
00000000006f80a8	ldp	x29, x30, [sp, #0x10]
00000000006f80ac	ldp	x20, x19, [sp], #0x20
00000000006f80b0	ret
```

### `UTF8Iterator::GoBackwards(int)`

- **符号原名**：`__ZN12UTF8Iterator11GoBackwardsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006f80b4	stp	x20, x19, [sp, #-0x20]!
00000000006f80b8	stp	x29, x30, [sp, #0x10]
00000000006f80bc	add	x29, sp, #0x10
00000000006f80c0	cbz	w1, 0x6f80dc
00000000006f80c4	mov	x19, x1
00000000006f80c8	mov	x20, x0
00000000006f80cc	sub	w19, w19, #0x1
00000000006f80d0	mov	x0, x20
00000000006f80d4	bl	__ZN12UTF8Iterator8PreviousEv
00000000006f80d8	cbnz	w19, 0x6f80cc
00000000006f80dc	ldp	x29, x30, [sp, #0x10]
00000000006f80e0	ldp	x20, x19, [sp], #0x20
00000000006f80e4	ret
```

### `UTF8Iterator::UTF8Iterator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12UTF8IteratorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006f7b58	ldrsb	w8, [x1, #0x17]
00000000006f7b5c	ldr	x9, [x1]
00000000006f7b60	cmp	w8, #0x0
00000000006f7b64	csel	x8, x9, x1, lt
00000000006f7b68	str	x8, [x0]
00000000006f7b6c	ldrsb	w8, [x1, #0x17]
00000000006f7b70	ldr	x9, [x1]
00000000006f7b74	cmp	w8, #0x0
00000000006f7b78	csel	x8, x9, x1, lt
00000000006f7b7c	stp	x8, xzr, [x0, #0x8]
00000000006f7b80	stp	xzr, xzr, [x0, #0x18]
00000000006f7b84	ret
```

### `UTF8Iterator::UTF8Iterator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006f7b88	ldrsb	w8, [x1, #0x17]
00000000006f7b8c	ldr	x9, [x1]
00000000006f7b90	cmp	w8, #0x0
00000000006f7b94	csel	x8, x9, x1, lt
00000000006f7b98	str	x8, [x0]
00000000006f7b9c	ldrsb	w8, [x1, #0x17]
00000000006f7ba0	ldr	x9, [x1]
00000000006f7ba4	cmp	w8, #0x0
00000000006f7ba8	csel	x8, x9, x1, lt
00000000006f7bac	stp	x8, xzr, [x0, #0x8]
00000000006f7bb0	stp	xzr, xzr, [x0, #0x18]
00000000006f7bb4	ret
```

### `UTF8Iterator::GoToEnd()`

- **符号原名**：`__ZN12UTF8Iterator7GoToEndEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006f8048	stp	x20, x19, [sp, #-0x20]!
00000000006f804c	stp	x29, x30, [sp, #0x10]
00000000006f8050	add	x29, sp, #0x10
00000000006f8054	mov	x19, x0
00000000006f8058	mov	x0, x19
00000000006f805c	bl	__ZN12UTF8Iterator4NextEv
00000000006f8060	tbnz	w0, #0x0, 0x6f8058
00000000006f8064	ldp	x29, x30, [sp, #0x10]
00000000006f8068	ldp	x20, x19, [sp], #0x20
00000000006f806c	ret
```

### `UTF8Iterator::GetUTF16Length() const`

- **符号原名**：`__ZNK12UTF8Iterator14GetUTF16LengthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000006f7c94	stp	x29, x30, [sp, #-0x10]!
00000000006f7c98	mov	x29, sp
00000000006f7c9c	ldr	x0, [x0, #0x8]
00000000006f7ca0	bl	__ZN12UTF8Iterator32GetUTF32CharacterFromUTF8PointerEPKh
00000000006f7ca4	cmp	w0, #0x10, lsl #12
00000000006f7ca8	mov	w8, #0x1
00000000006f7cac	cinc	x0, x8, hs
00000000006f7cb0	ldp	x29, x30, [sp], #0x10
00000000006f7cb4	ret
```

### `UTF8Iterator::operator++()`

- **符号原名**：`__ZN12UTF8IteratorppEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000006f80e8	stp	x20, x19, [sp, #-0x20]!
00000000006f80ec	stp	x29, x30, [sp, #0x10]
00000000006f80f0	add	x29, sp, #0x10
00000000006f80f4	mov	x19, x0
00000000006f80f8	bl	__ZN12UTF8Iterator4NextEv
00000000006f80fc	mov	x0, x19
00000000006f8100	ldp	x29, x30, [sp, #0x10]
00000000006f8104	ldp	x20, x19, [sp], #0x20
00000000006f8108	ret
```

### `UTF8Iterator::operator--()`

- **符号原名**：`__ZN12UTF8IteratormmEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000006f8120	stp	x20, x19, [sp, #-0x20]!
00000000006f8124	stp	x29, x30, [sp, #0x10]
00000000006f8128	add	x29, sp, #0x10
00000000006f812c	mov	x19, x0
00000000006f8130	bl	__ZN12UTF8Iterator8PreviousEv
00000000006f8134	mov	x0, x19
00000000006f8138	ldp	x29, x30, [sp, #0x10]
00000000006f813c	ldp	x20, x19, [sp], #0x20
00000000006f8140	ret
```

### `UTF8Iterator::GetUTF32CharacterAtIndex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long)`

- **符号原名**：`__ZN12UTF8Iterator24GetUTF32CharacterAtIndexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000006f8158	ldrsb	w8, [x0, #0x17]
00000000006f815c	ldr	x9, [x0]
00000000006f8160	cmp	w8, #0x0
00000000006f8164	csel	x8, x9, x0, lt
00000000006f8168	add	x0, x8, x1
00000000006f816c	b	__ZN12UTF8Iterator32GetUTF32CharacterFromUTF8PointerEPKh
```

### `UTF8Iterator::AtEnd() const`

- **符号原名**：`__ZNK12UTF8Iterator5AtEndEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006f7f84	ldr	x8, [x0, #0x8]
00000000006f7f88	ldrb	w8, [x8]
00000000006f7f8c	cmp	w8, #0x0
00000000006f7f90	cset	w0, eq
00000000006f7f94	ret
```

### `UTF8Iterator::operator++(int)`

- **符号原名**：`__ZN12UTF8IteratorppEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006f810c	ldp	q0, q1, [x0]
00000000006f8110	stp	q0, q1, [x8]
00000000006f8114	ldr	x9, [x0, #0x20]
00000000006f8118	str	x9, [x8, #0x20]
00000000006f811c	b	__ZN12UTF8Iterator4NextEv
```

### `UTF8Iterator::operator--(int)`

- **符号原名**：`__ZN12UTF8IteratormmEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006f8144	ldp	q0, q1, [x0]
00000000006f8148	stp	q0, q1, [x8]
00000000006f814c	ldr	x9, [x0, #0x20]
00000000006f8150	str	x9, [x8, #0x20]
00000000006f8154	b	__ZN12UTF8Iterator8PreviousEv
```


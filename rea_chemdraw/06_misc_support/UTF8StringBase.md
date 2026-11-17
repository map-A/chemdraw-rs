# 类反汇编规范：`UTF8StringBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UTF8StringBase::UTF8StringBase()` | 5 | Medium |
| `UTF8StringBase::UTF8StringBase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 21 | Medium |
| `UTF8StringBase::UTF8StringBase(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 14 | Medium |
| `UTF8StringBase::UTF16ToUTF8(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 2 | Trivial/Inline |
| `UTF8StringBase::UTF8StringBase(std::__1::basic_string<char32_t, std::__1::char_traits<char32_t>, std::__1::allocator<char32_t>> const&)` | 118 | Complex |
| `UTF8StringBase::~UTF8StringBase()` | 15 | Medium |
| `UTF8StringBase::~UTF8StringBase()` | 1 | Trivial/Inline |
| `UTF8StringBase::~UTF8StringBase()` | 1 | Trivial/Inline |
| `UTF8StringBase::UnicodeToUTF8(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 32 | Medium |
| `UTF8StringBase::GetUTF8String() const` | 11 | Medium |
| `UTF8StringBase::GetUTF16String() const` | 2 | Trivial/Inline |
| `UTF8StringBase::GetUTF32String() const` | 36 | Complex |
| `UTF8StringBase::GetUIString() const` | 34 | Complex |
| `UTF8StringBase::GetCodePointLength() const` | 24 | Medium |
| `UTF8StringBase::StringByLeftTruncatingToCodePointLength(unsigned long) const` | 124 | Complex |
| `UTF8StringBase::StringByCenterTruncatingToCodePointLength(unsigned long) const` | 206 | Complex |
| `UTF8StringBase::GetWhitespaceCharacterSet()` | 42 | Complex |
| `UTF8StringBase::GetNewlineCharacterSet()` | 42 | Complex |
| `UTF8StringBase::GetWhitespaceAndNewlineCharacterSet()` | 56 | Complex |
| `UTF8StringBase::GetSingleQuoteCharacterSet()` | 42 | Complex |
| `UTF8StringBase::GetDoubleQuoteCharacterSet()` | 42 | Complex |
| `UTF8StringBase::TrimCharactersInSet(std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 36 | Complex |
| `UTF8StringBase::StringByRemovingTrailingCharactersInSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 85 | Complex |
| `UTF8StringBase::StringByRemovingStartingCharactersInSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 86 | Complex |
| `UTF8StringBase::StringByReplacingCharactersInSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 113 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UTF8StringBase::StringByCenterTruncatingToCodePointLength(unsigned long) const`

- **符号原名**：`__ZNK14UTF8StringBase41StringByCenterTruncatingToCodePointLengthEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：206 行

```asm
000000000050d94c	sub	sp, sp, #0xf0
000000000050d950	stp	x24, x23, [sp, #0xb0]
000000000050d954	stp	x22, x21, [sp, #0xc0]
000000000050d958	stp	x20, x19, [sp, #0xd0]
000000000050d95c	stp	x29, x30, [sp, #0xe0]
000000000050d960	add	x29, sp, #0xe0
000000000050d964	cmp	x1, #0x2
000000000050d968	b.ls	0x50dbe8
000000000050d96c	mov	x22, x1
000000000050d970	mov	x21, x0
000000000050d974	mov	x19, x8
000000000050d978	add	x20, x0, #0x8
000000000050d97c	sub	x0, x29, #0x60
000000000050d980	mov	x1, x20
000000000050d984	bl	__ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000050d988	add	x0, sp, #0x58
000000000050d98c	mov	x1, x20
000000000050d990	bl	__ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000050d994	add	x0, sp, #0x58
000000000050d998	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050d99c	tbz	w0, #0x0, 0x50d9a8
000000000050d9a0	mov	x23, #-0x1
000000000050d9a4	b	0x50d9ec
000000000050d9a8	mov	x24, #0x0
000000000050d9ac	lsr	x23, x22, #1
000000000050d9b0	add	x8, sp, #0x30
000000000050d9b4	sub	x0, x29, #0x60
000000000050d9b8	mov	w1, #0x0
000000000050d9bc	bl	__ZN12UTF8IteratorppEi
000000000050d9c0	cmp	x23, x24
000000000050d9c4	b.eq	0x50d9ec
000000000050d9c8	add	x24, x24, #0x1
000000000050d9cc	add	x8, sp, #0x30
000000000050d9d0	add	x0, sp, #0x58
000000000050d9d4	mov	w1, #0x0
000000000050d9d8	bl	__ZN12UTF8IteratorppEi
000000000050d9dc	add	x0, sp, #0x58
000000000050d9e0	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050d9e4	cbz	w0, 0x50d9b0
000000000050d9e8	sub	x23, x24, #0x1
000000000050d9ec	add	x0, sp, #0x58
000000000050d9f0	bl	__ZNK12UTF8Iterator12GetByteIndexEv
000000000050d9f4	mov	x3, x0
000000000050d9f8	add	x0, sp, #0x18
000000000050d9fc	add	x4, sp, #0x30
000000000050da00	mov	x1, x20
000000000050da04	mov	x2, #0x0
000000000050da08	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000050da0c	ldrb	w9, [sp, #0x2f]
000000000050da10	sxtb	w8, w9
000000000050da14	ldr	x2, [sp, #0x20]
000000000050da18	cmp	w8, #0x0
000000000050da1c	csel	x9, x2, x9, lt
000000000050da20	ldrsb	w10, [x21, #0x1f]
000000000050da24	tbnz	w10, #0x1f, 0x50da30
000000000050da28	and	x10, x10, #0xff
000000000050da2c	b	0x50da34
000000000050da30	ldr	x10, [x21, #0x10]
000000000050da34	cmp	x9, x10
000000000050da38	b.ne	0x50da50
000000000050da3c	tbnz	w8, #0x1f, 0x50dacc
000000000050da40	ldur	q0, [sp, #0x18]
000000000050da44	str	q0, [x19]
000000000050da48	ldr	x8, [sp, #0x28]
000000000050da4c	b	0x50dac4
000000000050da50	add	x0, sp, #0x58
000000000050da54	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050da58	tbnz	w0, #0x0, 0x50da8c
000000000050da5c	add	x23, x23, #0x1
000000000050da60	cmp	x23, x22
000000000050da64	b.ls	0x50da78
000000000050da68	add	x8, sp, #0x30
000000000050da6c	sub	x0, x29, #0x60
000000000050da70	mov	w1, #0x0
000000000050da74	bl	__ZN12UTF8IteratorppEi
000000000050da78	add	x8, sp, #0x30
000000000050da7c	add	x0, sp, #0x58
000000000050da80	mov	w1, #0x0
000000000050da84	bl	__ZN12UTF8IteratorppEi
000000000050da88	b	0x50da50
000000000050da8c	cmp	x23, x22
000000000050da90	b.ls	0x50dab0
000000000050da94	sub	x0, x29, #0x60
000000000050da98	bl	__ZNK12UTF8Iterator12GetByteIndexEv
000000000050da9c	mov	x2, x0
000000000050daa0	ldrsb	w8, [x21, #0x1f]
000000000050daa4	tbnz	w8, #0x1f, 0x50dae8
000000000050daa8	and	x3, x8, #0xff
000000000050daac	b	0x50daec
000000000050dab0	ldrsb	w8, [x21, #0x1f]
000000000050dab4	tbnz	w8, #0x1f, 0x50dad4
000000000050dab8	ldr	q0, [x20]
000000000050dabc	str	q0, [x19]
000000000050dac0	ldr	x8, [x20, #0x10]
000000000050dac4	str	x8, [x19, #0x10]
000000000050dac8	b	0x50dbc0
000000000050dacc	add	x20, sp, #0x18
000000000050dad0	b	0x50dad8
000000000050dad4	ldr	x2, [x21, #0x10]
000000000050dad8	ldr	x1, [x20]
000000000050dadc	mov	x0, x19
000000000050dae0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000050dae4	b	0x50dbc0
000000000050dae8	ldr	x3, [x21, #0x10]
000000000050daec	add	x0, sp, #0x30
000000000050daf0	mov	x4, sp
000000000050daf4	mov	x1, x20
000000000050daf8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000050dafc	ldrb	w8, [sp, #0x2f]
000000000050db00	sxtb	w9, w8
000000000050db04	ldr	x10, [sp, #0x20]
000000000050db08	cmp	w9, #0x0
000000000050db0c	csel	x20, x10, x8, lt
000000000050db10	add	x1, x20, #0x3
000000000050db14	mov	x21, sp
000000000050db18	mov	x0, sp
000000000050db1c	sub	x2, x29, #0x38
000000000050db20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000050db24	ldrsb	w8, [sp, #0x17]
000000000050db28	ldr	x9, [sp]
000000000050db2c	cmp	w8, #0x0
000000000050db30	csel	x21, x9, x21, lt
000000000050db34	cbz	x20, 0x50db58
000000000050db38	ldrsb	w8, [sp, #0x2f]
000000000050db3c	ldr	x9, [sp, #0x18]
000000000050db40	cmp	w8, #0x0
000000000050db44	add	x8, sp, #0x18
000000000050db48	csel	x1, x9, x8, lt
000000000050db4c	mov	x0, x21
000000000050db50	mov	x2, x20
000000000050db54	bl	0x889694 ; symbol stub for: _memmove
000000000050db58	mov	w8, #0x80e2
000000000050db5c	movk	w8, #0xa6, lsl #16
000000000050db60	str	w8, [x21, x20]
000000000050db64	ldrb	w8, [sp, #0x47]
000000000050db68	sxtb	w9, w8
000000000050db6c	ldp	x10, x11, [sp, #0x30]
000000000050db70	cmp	w9, #0x0
000000000050db74	add	x9, sp, #0x30
000000000050db78	csel	x1, x10, x9, lt
000000000050db7c	csel	x2, x11, x8, lt
000000000050db80	mov	x0, sp
000000000050db84	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000050db88	ldr	q0, [x0]
000000000050db8c	ldr	x8, [x0, #0x10]
000000000050db90	str	x8, [x19, #0x10]
000000000050db94	str	q0, [x19]
000000000050db98	stp	xzr, xzr, [x0, #0x8]
000000000050db9c	str	xzr, [x0]
000000000050dba0	ldrsb	w8, [sp, #0x17]
000000000050dba4	tbz	w8, #0x1f, 0x50dbb0
000000000050dba8	ldr	x0, [sp]
000000000050dbac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050dbb0	ldrsb	w8, [sp, #0x47]
000000000050dbb4	tbz	w8, #0x1f, 0x50dbc0
000000000050dbb8	ldr	x0, [sp, #0x30]
000000000050dbbc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050dbc0	ldrsb	w8, [sp, #0x2f]
000000000050dbc4	tbz	w8, #0x1f, 0x50dbd0
000000000050dbc8	ldr	x0, [sp, #0x18]
000000000050dbcc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050dbd0	ldp	x29, x30, [sp, #0xe0]
000000000050dbd4	ldp	x20, x19, [sp, #0xd0]
000000000050dbd8	ldp	x22, x21, [sp, #0xc0]
000000000050dbdc	ldp	x24, x23, [sp, #0xb0]
000000000050dbe0	add	sp, sp, #0xf0
000000000050dbe4	ret
000000000050dbe8	mov	w0, #0x10
000000000050dbec	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000050dbf0	mov	x20, x0
000000000050dbf4	adrp	x1, 1056 ; 0x92d000
000000000050dbf8	add	x1, x1, #0xc09 ; literal pool for: "Invalid code-point length for string truncation"
000000000050dbfc	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000050dc00	adrp	x1, 1175 ; 0x9a4000
000000000050dc04	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000050dc08	adrp	x2, 1175 ; 0x9a4000
000000000050dc0c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000050dc10	mov	x0, x20
000000000050dc14	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000050dc18	mov	x19, x0
000000000050dc1c	ldrsb	w8, [sp, #0x17]
000000000050dc20	tbz	w8, #0x1f, 0x50dc34
000000000050dc24	ldr	x0, [sp]
000000000050dc28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050dc2c	b	0x50dc34
000000000050dc30	mov	x19, x0
000000000050dc34	ldrsb	w8, [sp, #0x47]
000000000050dc38	tbz	w8, #0x1f, 0x50dc6c
000000000050dc3c	ldr	x0, [sp, #0x30]
000000000050dc40	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050dc44	b	0x50dc6c
000000000050dc48	b	0x50dc68
000000000050dc4c	mov	x19, x0
000000000050dc50	mov	x0, x20
000000000050dc54	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000050dc58	b	0x50dc7c
000000000050dc5c	b	0x50dc68
000000000050dc60	b	0x50dc68
000000000050dc64	b	0x50dc68
000000000050dc68	mov	x19, x0
000000000050dc6c	ldrsb	w8, [sp, #0x2f]
000000000050dc70	tbz	w8, #0x1f, 0x50dc7c
000000000050dc74	ldr	x0, [sp, #0x18]
000000000050dc78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050dc7c	mov	x0, x19
000000000050dc80	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::StringByLeftTruncatingToCodePointLength(unsigned long) const`

- **符号原名**：`__ZNK14UTF8StringBase39StringByLeftTruncatingToCodePointLengthEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：124 行

```asm
000000000050d75c	sub	sp, sp, #0xa0
000000000050d760	stp	x22, x21, [sp, #0x70]
000000000050d764	stp	x20, x19, [sp, #0x80]
000000000050d768	stp	x29, x30, [sp, #0x90]
000000000050d76c	add	x29, sp, #0x90
000000000050d770	cmp	x1, #0x1
000000000050d774	b.ls	0x50d8ec
000000000050d778	mov	x22, x1
000000000050d77c	mov	x20, x0
000000000050d780	mov	x19, x8
000000000050d784	add	x21, x0, #0x8
000000000050d788	add	x0, sp, #0x48
000000000050d78c	mov	x1, x21
000000000050d790	bl	__ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000050d794	add	x0, sp, #0x48
000000000050d798	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050d79c	tbnz	w0, #0x0, 0x50d7c4
000000000050d7a0	subs	x22, x22, #0x1
000000000050d7a4	b.eq	0x50d7c4
000000000050d7a8	add	x8, sp, #0x20
000000000050d7ac	add	x0, sp, #0x48
000000000050d7b0	mov	w1, #0x0
000000000050d7b4	bl	__ZN12UTF8IteratorppEi
000000000050d7b8	add	x0, sp, #0x48
000000000050d7bc	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050d7c0	cbz	w0, 0x50d7a0
000000000050d7c4	add	x0, sp, #0x48
000000000050d7c8	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050d7cc	cbz	w0, 0x50d7ec
000000000050d7d0	ldrsb	w8, [x20, #0x1f]
000000000050d7d4	tbnz	w8, #0x1f, 0x50d8ac
000000000050d7d8	ldr	q0, [x21]
000000000050d7dc	str	q0, [x19]
000000000050d7e0	ldr	x8, [x21, #0x10]
000000000050d7e4	str	x8, [x19, #0x10]
000000000050d7e8	b	0x50d8d8
000000000050d7ec	add	x0, sp, #0x48
000000000050d7f0	bl	__ZNK12UTF8Iterator12GetByteIndexEv
000000000050d7f4	mov	x3, x0
000000000050d7f8	add	x0, sp, #0x8
000000000050d7fc	add	x4, sp, #0x20
000000000050d800	mov	x1, x21
000000000050d804	mov	x2, #0x0
000000000050d808	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000050d80c	add	x8, sp, #0x20
000000000050d810	add	x0, sp, #0x48
000000000050d814	mov	w1, #0x0
000000000050d818	bl	__ZN12UTF8IteratorppEi
000000000050d81c	add	x0, sp, #0x48
000000000050d820	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050d824	cbz	w0, 0x50d844
000000000050d828	ldrsb	w8, [x20, #0x1f]
000000000050d82c	tbnz	w8, #0x1f, 0x50d8bc
000000000050d830	ldr	q0, [x21]
000000000050d834	str	q0, [x19]
000000000050d838	ldr	x8, [x21, #0x10]
000000000050d83c	str	x8, [x19, #0x10]
000000000050d840	b	0x50d8c8
000000000050d844	ldrb	w8, [sp, #0x1f]
000000000050d848	sxtb	w9, w8
000000000050d84c	ldr	x10, [sp, #0x10]
000000000050d850	cmp	w9, #0x0
000000000050d854	csel	x20, x10, x8, lt
000000000050d858	add	x1, x20, #0x3
000000000050d85c	add	x2, sp, #0x20
000000000050d860	mov	x0, x19
000000000050d864	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000050d868	ldrsb	w8, [x19, #0x17]
000000000050d86c	ldr	x9, [x19]
000000000050d870	cmp	w8, #0x0
000000000050d874	csel	x19, x9, x19, lt
000000000050d878	cbz	x20, 0x50d89c
000000000050d87c	ldrsb	w8, [sp, #0x1f]
000000000050d880	ldr	x9, [sp, #0x8]
000000000050d884	cmp	w8, #0x0
000000000050d888	add	x8, sp, #0x8
000000000050d88c	csel	x1, x9, x8, lt
000000000050d890	mov	x0, x19
000000000050d894	mov	x2, x20
000000000050d898	bl	0x889694 ; symbol stub for: _memmove
000000000050d89c	mov	w8, #0x80e2
000000000050d8a0	movk	w8, #0xa6, lsl #16
000000000050d8a4	str	w8, [x19, x20]
000000000050d8a8	b	0x50d8c8
000000000050d8ac	ldp	x1, x2, [x20, #0x8]
000000000050d8b0	mov	x0, x19
000000000050d8b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000050d8b8	b	0x50d8d8
000000000050d8bc	ldp	x1, x2, [x20, #0x8]
000000000050d8c0	mov	x0, x19
000000000050d8c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000050d8c8	ldrsb	w8, [sp, #0x1f]
000000000050d8cc	tbz	w8, #0x1f, 0x50d8d8
000000000050d8d0	ldr	x0, [sp, #0x8]
000000000050d8d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d8d8	ldp	x29, x30, [sp, #0x90]
000000000050d8dc	ldp	x20, x19, [sp, #0x80]
000000000050d8e0	ldp	x22, x21, [sp, #0x70]
000000000050d8e4	add	sp, sp, #0xa0
000000000050d8e8	ret
000000000050d8ec	mov	w0, #0x10
000000000050d8f0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000050d8f4	mov	x20, x0
000000000050d8f8	adrp	x1, 1056 ; 0x92d000
000000000050d8fc	add	x1, x1, #0xc09 ; literal pool for: "Invalid code-point length for string truncation"
000000000050d900	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000050d904	adrp	x1, 1175 ; 0x9a4000
000000000050d908	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000050d90c	adrp	x2, 1175 ; 0x9a4000
000000000050d910	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000050d914	mov	x0, x20
000000000050d918	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000050d91c	mov	x19, x0
000000000050d920	mov	x0, x20
000000000050d924	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000050d928	b	0x50d944
000000000050d92c	b	0x50d930
000000000050d930	mov	x19, x0
000000000050d934	ldrsb	w8, [sp, #0x1f]
000000000050d938	tbz	w8, #0x1f, 0x50d944
000000000050d93c	ldr	x0, [sp, #0x8]
000000000050d940	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d944	mov	x0, x19
000000000050d948	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::UTF8StringBase(std::__1::basic_string<char32_t, std::__1::char_traits<char32_t>, std::__1::allocator<char32_t>> const&)`

- **符号原名**：`__ZN14UTF8StringBaseC2ERKNSt3__112basic_stringIDiNS0_11char_traitsIDiEENS0_9allocatorIDiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
000000000050d314	sub	sp, sp, #0x60
000000000050d318	stp	x24, x23, [sp, #0x20]
000000000050d31c	stp	x22, x21, [sp, #0x30]
000000000050d320	stp	x20, x19, [sp, #0x40]
000000000050d324	stp	x29, x30, [sp, #0x50]
000000000050d328	add	x29, sp, #0x50
000000000050d32c	mov	x19, x0
000000000050d330	adrp	x8, 1213 ; 0x9ca000
000000000050d334	add	x8, x8, #0xee0
000000000050d338	str	x8, [x0]
000000000050d33c	mov	x20, x0
000000000050d340	str	xzr, [x20, #0x8]!
000000000050d344	stp	xzr, xzr, [x0, #0x10]
000000000050d348	ldrb	w8, [x1, #0x17]
000000000050d34c	sxtb	w9, w8
000000000050d350	ldp	x10, x11, [x1]
000000000050d354	cmp	w9, #0x0
000000000050d358	csel	x21, x10, x1, lt
000000000050d35c	csel	x8, x11, x8, lt
000000000050d360	cbz	x8, 0x50d454
000000000050d364	lsl	x22, x8, #2
000000000050d368	add	x23, sp, #0x8
000000000050d36c	ldr	w24, [x21]
000000000050d370	stp	xzr, xzr, [sp, #0x8]
000000000050d374	str	xzr, [sp, #0x18]
000000000050d378	cmp	w24, #0x7f
000000000050d37c	b.ls	0x50d40c
000000000050d380	cmp	w24, #0x7ff
000000000050d384	b.hi	0x50d39c
000000000050d388	lsr	w8, w24, #6
000000000050d38c	orr	w1, w8, #0xffffffc0
000000000050d390	add	x0, sp, #0x8
000000000050d394	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000050d398	b	0x50d400
000000000050d39c	lsr	w8, w24, #16
000000000050d3a0	cbnz	w8, 0x50d3c8
000000000050d3a4	lsr	w8, w24, #12
000000000050d3a8	orr	w1, w8, #0xffffffe0
000000000050d3ac	add	x0, sp, #0x8
000000000050d3b0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000050d3b4	mov	w1, #-0x80
000000000050d3b8	bfxil	w1, w24, #6, #6
000000000050d3bc	add	x0, sp, #0x8
000000000050d3c0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000050d3c4	b	0x50d400
000000000050d3c8	cmp	w8, #0x10
000000000050d3cc	b.hi	0x50d470
000000000050d3d0	lsr	w8, w24, #18
000000000050d3d4	orr	w1, w8, #0xfffffff0
000000000050d3d8	add	x0, sp, #0x8
000000000050d3dc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000050d3e0	mov	w1, #-0x80
000000000050d3e4	bfxil	w1, w24, #12, #6
000000000050d3e8	add	x0, sp, #0x8
000000000050d3ec	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000050d3f0	mov	w1, #-0x80
000000000050d3f4	bfxil	w1, w24, #6, #6
000000000050d3f8	add	x0, sp, #0x8
000000000050d3fc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000050d400	mov	w8, #-0x80
000000000050d404	bfxil	w8, w24, #0, #6
000000000050d408	mov	x24, x8
000000000050d40c	sxtb	w1, w24
000000000050d410	add	x0, sp, #0x8
000000000050d414	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000050d418	ldrb	w8, [sp, #0x1f]
000000000050d41c	sxtb	w9, w8
000000000050d420	ldp	x10, x11, [sp, #0x8]
000000000050d424	cmp	w9, #0x0
000000000050d428	csel	x1, x10, x23, lt
000000000050d42c	csel	x2, x11, x8, lt
000000000050d430	mov	x0, x20
000000000050d434	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000050d438	ldrsb	w8, [sp, #0x1f]
000000000050d43c	tbz	w8, #0x1f, 0x50d448
000000000050d440	ldr	x0, [sp, #0x8]
000000000050d444	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d448	add	x21, x21, #0x4
000000000050d44c	subs	x22, x22, #0x4
000000000050d450	b.ne	0x50d36c
000000000050d454	mov	x0, x19
000000000050d458	ldp	x29, x30, [sp, #0x50]
000000000050d45c	ldp	x20, x19, [sp, #0x40]
000000000050d460	ldp	x22, x21, [sp, #0x30]
000000000050d464	ldp	x24, x23, [sp, #0x20]
000000000050d468	add	sp, sp, #0x60
000000000050d46c	ret
000000000050d470	mov	w0, #0x10
000000000050d474	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000050d478	mov	x22, x0
000000000050d47c	adrp	x1, 1056 ; 0x92d000
000000000050d480	add	x1, x1, #0xc39 ; literal pool for: "Invalid unicode code point"
000000000050d484	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000050d488	adrp	x1, 1175 ; 0x9a4000
000000000050d48c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000050d490	adrp	x2, 1175 ; 0x9a4000
000000000050d494	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000050d498	mov	x0, x22
000000000050d49c	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000050d4a0	brk	#0x1
000000000050d4a4	mov	x21, x0
000000000050d4a8	b	0x50d4d4
000000000050d4ac	mov	x21, x0
000000000050d4b0	mov	x0, x22
000000000050d4b4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000050d4b8	b	0x50d4d4
000000000050d4bc	b	0x50d4c0
000000000050d4c0	mov	x21, x0
000000000050d4c4	ldrsb	w8, [sp, #0x1f]
000000000050d4c8	tbz	w8, #0x1f, 0x50d4d4
000000000050d4cc	ldr	x0, [sp, #0x8]
000000000050d4d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d4d4	ldrsb	w8, [x19, #0x1f]
000000000050d4d8	tbz	w8, #0x1f, 0x50d4e4
000000000050d4dc	ldr	x0, [x20]
000000000050d4e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d4e4	mov	x0, x21
000000000050d4e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::StringByReplacingCharactersInSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14UTF8StringBase32StringByReplacingCharactersInSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIS6_NS0_4lessIS6_EENS4_IS6_EEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：113 行

```asm
000000000050e368	sub	sp, sp, #0x70
000000000050e36c	stp	x28, x27, [sp, #0x10]
000000000050e370	stp	x26, x25, [sp, #0x20]
000000000050e374	stp	x24, x23, [sp, #0x30]
000000000050e378	stp	x22, x21, [sp, #0x40]
000000000050e37c	stp	x20, x19, [sp, #0x50]
000000000050e380	stp	x29, x30, [sp, #0x60]
000000000050e384	add	x29, sp, #0x60
000000000050e388	mov	x20, x2
000000000050e38c	str	x1, [sp, #0x8]
000000000050e390	mov	x19, x8
000000000050e394	ldrsb	w8, [x0, #0x17]
000000000050e398	tbnz	w8, #0x1f, 0x50e3b0
000000000050e39c	ldr	q0, [x0]
000000000050e3a0	str	q0, [x19]
000000000050e3a4	ldr	x8, [x0, #0x10]
000000000050e3a8	str	x8, [x19, #0x10]
000000000050e3ac	b	0x50e3bc
000000000050e3b0	ldp	x1, x2, [x0]
000000000050e3b4	mov	x0, x19
000000000050e3b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000050e3bc	ldr	x26, [sp, #0x8]
000000000050e3c0	ldr	x27, [x26], #0x8
000000000050e3c4	cmp	x27, x26
000000000050e3c8	b.eq	0x50e4f0
000000000050e3cc	ldrb	w8, [x19, #0x17]
000000000050e3d0	sxtb	w9, w8
000000000050e3d4	ldr	x10, [x19]
000000000050e3d8	cmp	w9, #0x0
000000000050e3dc	csel	x28, x10, x19, lt
000000000050e3e0	mov	x9, x27
000000000050e3e4	ldr	x10, [x9, #0x20]!
000000000050e3e8	ldrb	w11, [x9, #0x17]
000000000050e3ec	sxtb	w12, w11
000000000050e3f0	ldr	x13, [x9, #0x8]
000000000050e3f4	cmp	w12, #0x0
000000000050e3f8	csel	x23, x10, x9, lt
000000000050e3fc	csel	x22, x13, x11, lt
000000000050e400	cbz	x22, 0x50e44c
000000000050e404	sxtb	w9, w8
000000000050e408	ldr	x10, [x19, #0x8]
000000000050e40c	cmp	w9, #0x0
000000000050e410	csel	x8, x10, x8, lt
000000000050e414	cmp	x8, x22
000000000050e418	b.ge	0x50e48c
000000000050e41c	ldr	x9, [x27, #0x8]
000000000050e420	cbz	x9, 0x50e434
000000000050e424	mov	x8, x9
000000000050e428	ldr	x9, [x9]
000000000050e42c	cbnz	x9, 0x50e424
000000000050e430	b	0x50e47c
000000000050e434	ldr	x8, [x27, #0x10]
000000000050e438	ldr	x9, [x8]
000000000050e43c	cmp	x9, x27
000000000050e440	mov	x27, x8
000000000050e444	b.ne	0x50e434
000000000050e448	b	0x50e47c
000000000050e44c	mov	x1, #0x0
000000000050e450	ldrb	w8, [x20, #0x17]
000000000050e454	sxtb	w9, w8
000000000050e458	ldp	x10, x11, [x20]
000000000050e45c	cmp	w9, #0x0
000000000050e460	csel	x3, x10, x20, lt
000000000050e464	csel	x4, x11, x8, lt
000000000050e468	mov	x0, x19
000000000050e46c	mov	x2, x22
000000000050e470	bl	0x888d64 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmPKcm
000000000050e474	ldr	x8, [sp, #0x8]
000000000050e478	ldr	x8, [x8]
000000000050e47c	mov	x27, x8
000000000050e480	cmp	x8, x26
000000000050e484	b.ne	0x50e3cc
000000000050e488	b	0x50e4f0
000000000050e48c	add	x21, x28, x8
000000000050e490	ldrsb	w24, [x23]
000000000050e494	mov	x0, x28
000000000050e498	sub	x8, x8, x22
000000000050e49c	adds	x2, x8, #0x1
000000000050e4a0	b.hs	0x50e41c
000000000050e4a4	mov	x1, x24
000000000050e4a8	bl	0x889670 ; symbol stub for: _memchr
000000000050e4ac	cbz	x0, 0x50e41c
000000000050e4b0	mov	x25, x0
000000000050e4b4	mov	x1, x23
000000000050e4b8	mov	x2, x22
000000000050e4bc	bl	0x88967c ; symbol stub for: _memcmp
000000000050e4c0	cbz	w0, 0x50e4d8
000000000050e4c4	add	x0, x25, #0x1
000000000050e4c8	sub	x8, x21, x0
000000000050e4cc	cmp	x8, x22
000000000050e4d0	b.ge	0x50e498
000000000050e4d4	b	0x50e41c
000000000050e4d8	cmp	x25, x21
000000000050e4dc	b.eq	0x50e41c
000000000050e4e0	sub	x1, x25, x28
000000000050e4e4	cmn	x1, #0x1
000000000050e4e8	b.ne	0x50e450
000000000050e4ec	b	0x50e41c
000000000050e4f0	ldp	x29, x30, [sp, #0x60]
000000000050e4f4	ldp	x20, x19, [sp, #0x50]
000000000050e4f8	ldp	x22, x21, [sp, #0x40]
000000000050e4fc	ldp	x24, x23, [sp, #0x30]
000000000050e500	ldp	x26, x25, [sp, #0x20]
000000000050e504	ldp	x28, x27, [sp, #0x10]
000000000050e508	add	sp, sp, #0x70
000000000050e50c	ret
000000000050e510	mov	x20, x0
000000000050e514	ldrsb	w8, [x19, #0x17]
000000000050e518	tbz	w8, #0x1f, 0x50e524
000000000050e51c	ldr	x0, [x19]
000000000050e520	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050e524	mov	x0, x20
000000000050e528	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::StringByRemovingStartingCharactersInSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN14UTF8StringBase39StringByRemovingStartingCharactersInSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIS6_NS0_4lessIS6_EENS4_IS6_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
000000000050e210	stp	x22, x21, [sp, #-0x30]!
000000000050e214	stp	x20, x19, [sp, #0x10]
000000000050e218	stp	x29, x30, [sp, #0x20]
000000000050e21c	add	x29, sp, #0x20
000000000050e220	mov	x20, x1
000000000050e224	mov	x19, x8
000000000050e228	ldrsb	w8, [x0, #0x17]
000000000050e22c	tbnz	w8, #0x1f, 0x50e244
000000000050e230	ldr	q0, [x0]
000000000050e234	str	q0, [x19]
000000000050e238	ldr	x8, [x0, #0x10]
000000000050e23c	str	x8, [x19, #0x10]
000000000050e240	b	0x50e250
000000000050e244	ldp	x1, x2, [x0]
000000000050e248	mov	x0, x19
000000000050e24c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000050e250	mov	x21, x20
000000000050e254	ldr	x8, [x21], #0x8
000000000050e258	cmp	x8, x21
000000000050e25c	b.eq	0x50e33c
000000000050e260	ldrsb	w9, [x19, #0x17]
000000000050e264	cmp	w9, #0x0
000000000050e268	ldp	x10, x11, [x19]
000000000050e26c	csel	x10, x10, x19, lt
000000000050e270	and	x9, x9, #0xff
000000000050e274	csel	x11, x11, x9, lt
000000000050e278	mov	x12, x8
000000000050e27c	ldr	x9, [x12, #0x20]!
000000000050e280	ldrsb	w13, [x12, #0x17]
000000000050e284	cmp	w13, #0x0
000000000050e288	csel	x9, x9, x12, lt
000000000050e28c	ldr	x12, [x12, #0x8]
000000000050e290	and	x13, x13, #0xff
000000000050e294	csel	x2, x12, x13, lt
000000000050e298	cmp	x11, #0x0
000000000050e29c	ccmp	x2, #0x0, #0x4, ne
000000000050e2a0	b.ne	0x50e2e4
000000000050e2a4	mov	x11, x9
000000000050e2a8	add	x9, x9, x2
000000000050e2ac	cmp	x11, x9
000000000050e2b0	b.eq	0x50e320
000000000050e2b4	ldr	x10, [x8, #0x8]
000000000050e2b8	cbz	x10, 0x50e2cc
000000000050e2bc	mov	x9, x10
000000000050e2c0	ldr	x10, [x10]
000000000050e2c4	cbnz	x10, 0x50e2bc
000000000050e2c8	b	0x50e330
000000000050e2cc	ldr	x9, [x8, #0x10]
000000000050e2d0	ldr	x10, [x9]
000000000050e2d4	cmp	x10, x8
000000000050e2d8	mov	x8, x9
000000000050e2dc	b.ne	0x50e2cc
000000000050e2e0	b	0x50e330
000000000050e2e4	sub	x12, x2, #0x1
000000000050e2e8	sub	x13, x11, #0x1
000000000050e2ec	mov	x11, x9
000000000050e2f0	ldrb	w14, [x10]
000000000050e2f4	ldrb	w15, [x11]
000000000050e2f8	cmp	w14, w15
000000000050e2fc	b.ne	0x50e2b4
000000000050e300	add	x11, x11, #0x1
000000000050e304	cbz	x13, 0x50e2a8
000000000050e308	add	x10, x10, #0x1
000000000050e30c	mov	x14, x12
000000000050e310	sub	x12, x12, #0x1
000000000050e314	sub	x13, x13, #0x1
000000000050e318	cbnz	x14, 0x50e2f0
000000000050e31c	b	0x50e2a8
000000000050e320	mov	x0, x19
000000000050e324	mov	x1, #0x0
000000000050e328	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000050e32c	ldr	x9, [x20]
000000000050e330	mov	x8, x9
000000000050e334	cmp	x9, x21
000000000050e338	b.ne	0x50e260
000000000050e33c	ldp	x29, x30, [sp, #0x20]
000000000050e340	ldp	x20, x19, [sp, #0x10]
000000000050e344	ldp	x22, x21, [sp], #0x30
000000000050e348	ret
000000000050e34c	mov	x20, x0
000000000050e350	ldrsb	w8, [x19, #0x17]
000000000050e354	tbz	w8, #0x1f, 0x50e360
000000000050e358	ldr	x0, [x19]
000000000050e35c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050e360	mov	x0, x20
000000000050e364	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::StringByRemovingTrailingCharactersInSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN14UTF8StringBase39StringByRemovingTrailingCharactersInSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIS6_NS0_4lessIS6_EENS4_IS6_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
000000000050e0bc	stp	x22, x21, [sp, #-0x30]!
000000000050e0c0	stp	x20, x19, [sp, #0x10]
000000000050e0c4	stp	x29, x30, [sp, #0x20]
000000000050e0c8	add	x29, sp, #0x20
000000000050e0cc	mov	x20, x1
000000000050e0d0	mov	x19, x8
000000000050e0d4	ldrsb	w8, [x0, #0x17]
000000000050e0d8	tbnz	w8, #0x1f, 0x50e0f0
000000000050e0dc	ldr	q0, [x0]
000000000050e0e0	str	q0, [x19]
000000000050e0e4	ldr	x8, [x0, #0x10]
000000000050e0e8	str	x8, [x19, #0x10]
000000000050e0ec	b	0x50e0fc
000000000050e0f0	ldp	x1, x2, [x0]
000000000050e0f4	mov	x0, x19
000000000050e0f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000050e0fc	mov	x21, x20
000000000050e100	ldr	x8, [x21], #0x8
000000000050e104	cmp	x8, x21
000000000050e108	b.eq	0x50e1e4
000000000050e10c	ldrsb	w12, [x19, #0x17]
000000000050e110	cmp	w12, #0x0
000000000050e114	ldp	x10, x11, [x19]
000000000050e118	csel	x9, x10, x19, lt
000000000050e11c	and	x12, x12, #0xff
000000000050e120	csel	x14, x11, x12, lt
000000000050e124	add	x13, x9, x14
000000000050e128	mov	x15, x8
000000000050e12c	ldr	x16, [x15, #0x20]!
000000000050e130	ldrsb	w17, [x15, #0x17]
000000000050e134	cmp	w17, #0x0
000000000050e138	csel	x0, x16, x15, lt
000000000050e13c	ldr	x15, [x15, #0x8]
000000000050e140	and	x16, x17, #0xff
000000000050e144	csel	x15, x15, x16, lt
000000000050e148	sub	x16, x9, #0x1
000000000050e14c	sub	x17, x0, #0x1
000000000050e150	mov	x0, x15
000000000050e154	cbz	x14, 0x50e178
000000000050e158	cbz	x0, 0x50e178
000000000050e15c	ldrb	w1, [x16, x14]
000000000050e160	ldrb	w2, [x17, x0]
000000000050e164	sub	x14, x14, #0x1
000000000050e168	sub	x0, x0, #0x1
000000000050e16c	cmp	w1, w2
000000000050e170	b.eq	0x50e154
000000000050e174	b	0x50e17c
000000000050e178	cbz	x0, 0x50e1ac
000000000050e17c	ldr	x10, [x8, #0x8]
000000000050e180	cbz	x10, 0x50e194
000000000050e184	mov	x9, x10
000000000050e188	ldr	x10, [x10]
000000000050e18c	cbnz	x10, 0x50e184
000000000050e190	b	0x50e1d8
000000000050e194	ldr	x9, [x8, #0x10]
000000000050e198	ldr	x10, [x9]
000000000050e19c	cmp	x10, x8
000000000050e1a0	mov	x8, x9
000000000050e1a4	b.ne	0x50e194
000000000050e1a8	b	0x50e1d8
000000000050e1ac	sxtb	w8, w12
000000000050e1b0	add	x10, x10, x11
000000000050e1b4	add	x11, x19, x12
000000000050e1b8	cmp	w8, #0x0
000000000050e1bc	csel	x8, x10, x11, lt
000000000050e1c0	sub	x10, x13, x15
000000000050e1c4	sub	x1, x10, x9
000000000050e1c8	sub	x2, x8, x10
000000000050e1cc	mov	x0, x19
000000000050e1d0	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000050e1d4	ldr	x9, [x20]
000000000050e1d8	mov	x8, x9
000000000050e1dc	cmp	x9, x21
000000000050e1e0	b.ne	0x50e10c
000000000050e1e4	ldp	x29, x30, [sp, #0x20]
000000000050e1e8	ldp	x20, x19, [sp, #0x10]
000000000050e1ec	ldp	x22, x21, [sp], #0x30
000000000050e1f0	ret
000000000050e1f4	mov	x20, x0
000000000050e1f8	ldrsb	w8, [x19, #0x17]
000000000050e1fc	tbz	w8, #0x1f, 0x50e208
000000000050e200	ldr	x0, [x19]
000000000050e204	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050e208	mov	x0, x20
000000000050e20c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::GetWhitespaceAndNewlineCharacterSet()`

- **符号原名**：`__ZN14UTF8StringBase35GetWhitespaceAndNewlineCharacterSetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
000000000050ddfc	stp	x22, x21, [sp, #-0x30]!
000000000050de00	stp	x20, x19, [sp, #0x10]
000000000050de04	stp	x29, x30, [sp, #0x20]
000000000050de08	add	x29, sp, #0x20
000000000050de0c	adrp	x8, 1251 ; 0x9f0000
000000000050de10	add	x8, x8, #0x820
000000000050de14	ldaprb	w8, [x8]
000000000050de18	tbz	w8, #0x0, 0x50de90
000000000050de1c	adrp	x8, 1251 ; 0x9f0000
000000000050de20	ldr	x8, [x8, #0x818]
000000000050de24	cbnz	x8, 0x50de78
000000000050de28	bl	__ZN14UTF8StringBase25GetWhitespaceCharacterSetEv
000000000050de2c	adrp	x19, 1251 ; 0x9f0000
000000000050de30	add	x19, x19, #0x7c8
000000000050de34	ldr	x20, [x19], #0x8
000000000050de38	bl	__ZN14UTF8StringBase25GetWhitespaceCharacterSetEv
000000000050de3c	adrp	x21, 1251 ; 0x9f0000
000000000050de40	add	x21, x21, #0x808
000000000050de44	mov	x0, x21
000000000050de48	mov	x1, x20
000000000050de4c	mov	x2, x19
000000000050de50	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE6insertB8ue170006INS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEEEvT_SI_
000000000050de54	bl	__ZN14UTF8StringBase22GetNewlineCharacterSetEv
000000000050de58	adrp	x19, 1251 ; 0x9f0000
000000000050de5c	add	x19, x19, #0x7e8
000000000050de60	ldr	x20, [x19], #0x8
000000000050de64	bl	__ZN14UTF8StringBase22GetNewlineCharacterSetEv
000000000050de68	mov	x0, x21
000000000050de6c	mov	x1, x20
000000000050de70	mov	x2, x19
000000000050de74	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE6insertB8ue170006INS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEEEvT_SI_
000000000050de78	adrp	x0, 1251 ; 0x9f0000
000000000050de7c	add	x0, x0, #0x808
000000000050de80	ldp	x29, x30, [sp, #0x20]
000000000050de84	ldp	x20, x19, [sp, #0x10]
000000000050de88	ldp	x22, x21, [sp], #0x30
000000000050de8c	ret
000000000050de90	adrp	x0, 1251 ; 0x9f0000
000000000050de94	add	x0, x0, #0x820
000000000050de98	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
000000000050de9c	cbz	w0, 0x50de1c
000000000050dea0	adrp	x1, 1251 ; 0x9f0000
000000000050dea4	add	x1, x1, #0x808
000000000050dea8	str	xzr, [x1, #0x10]
000000000050deac	mov	x8, x1
000000000050deb0	str	xzr, [x8, #0x8]!
000000000050deb4	str	x8, [x1]
000000000050deb8	adrp	x0, 0 ; 0x50d000
000000000050debc	add	x0, x0, #0xd2c
000000000050dec0	adrp	x2, -1293 ; 0x0
000000000050dec4	add	x2, x2, #0x0
000000000050dec8	bl	0x8892bc ; symbol stub for: ___cxa_atexit
000000000050decc	adrp	x0, 1251 ; 0x9f0000
000000000050ded0	add	x0, x0, #0x820
000000000050ded4	bl	0x88931c ; symbol stub for: ___cxa_guard_release
000000000050ded8	b	0x50de1c
```

### `UTF8StringBase::GetWhitespaceCharacterSet()`

- **符号原名**：`__ZN14UTF8StringBase25GetWhitespaceCharacterSetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000050dc84	sub	sp, sp, #0x30
000000000050dc88	stp	x20, x19, [sp, #0x10]
000000000050dc8c	stp	x29, x30, [sp, #0x20]
000000000050dc90	add	x29, sp, #0x20
000000000050dc94	adrp	x8, 1251 ; 0x9f0000
000000000050dc98	add	x8, x8, #0x7e0
000000000050dc9c	ldaprb	w8, [x8]
000000000050dca0	tbz	w8, #0x0, 0x50dcbc
000000000050dca4	adrp	x0, 1251 ; 0x9f0000
000000000050dca8	add	x0, x0, #0x7c8
000000000050dcac	ldp	x29, x30, [sp, #0x20]
000000000050dcb0	ldp	x20, x19, [sp, #0x10]
000000000050dcb4	add	sp, sp, #0x30
000000000050dcb8	ret
000000000050dcbc	adrp	x0, 1251 ; 0x9f0000
000000000050dcc0	add	x0, x0, #0x7e0
000000000050dcc4	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
000000000050dcc8	cbz	w0, 0x50dca4
000000000050dccc	adrp	x1, 1251 ; 0x9f0000
000000000050dcd0	add	x1, x1, #0x4c8
000000000050dcd4	add	x2, x1, #0x1b0
000000000050dcd8	adrp	x0, 1251 ; 0x9f0000
000000000050dcdc	add	x0, x0, #0x7c8
000000000050dce0	add	x3, sp, #0x8
000000000050dce4	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEEC2B8ue170006IPKS6_EET_SE_RKS8_
000000000050dce8	adrp	x0, 0 ; 0x50d000
000000000050dcec	add	x0, x0, #0xd2c
000000000050dcf0	adrp	x1, 1251 ; 0x9f0000
000000000050dcf4	add	x1, x1, #0x7c8
000000000050dcf8	adrp	x2, -1293 ; 0x0
000000000050dcfc	add	x2, x2, #0x0
000000000050dd00	bl	0x8892bc ; symbol stub for: ___cxa_atexit
000000000050dd04	adrp	x0, 1251 ; 0x9f0000
000000000050dd08	add	x0, x0, #0x7e0
000000000050dd0c	bl	0x88931c ; symbol stub for: ___cxa_guard_release
000000000050dd10	b	0x50dca4
000000000050dd14	mov	x19, x0
000000000050dd18	adrp	x0, 1251 ; 0x9f0000
000000000050dd1c	add	x0, x0, #0x7e0
000000000050dd20	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
000000000050dd24	mov	x0, x19
000000000050dd28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::GetNewlineCharacterSet()`

- **符号原名**：`__ZN14UTF8StringBase22GetNewlineCharacterSetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000050dd54	sub	sp, sp, #0x30
000000000050dd58	stp	x20, x19, [sp, #0x10]
000000000050dd5c	stp	x29, x30, [sp, #0x20]
000000000050dd60	add	x29, sp, #0x20
000000000050dd64	adrp	x8, 1251 ; 0x9f0000
000000000050dd68	add	x8, x8, #0x800
000000000050dd6c	ldaprb	w8, [x8]
000000000050dd70	tbz	w8, #0x0, 0x50dd8c
000000000050dd74	adrp	x0, 1251 ; 0x9f0000
000000000050dd78	add	x0, x0, #0x7e8
000000000050dd7c	ldp	x29, x30, [sp, #0x20]
000000000050dd80	ldp	x20, x19, [sp, #0x10]
000000000050dd84	add	sp, sp, #0x30
000000000050dd88	ret
000000000050dd8c	adrp	x0, 1251 ; 0x9f0000
000000000050dd90	add	x0, x0, #0x800
000000000050dd94	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
000000000050dd98	cbz	w0, 0x50dd74
000000000050dd9c	adrp	x1, 1251 ; 0x9f0000
000000000050dda0	add	x1, x1, #0x678
000000000050dda4	add	x2, x1, #0x60
000000000050dda8	adrp	x0, 1251 ; 0x9f0000
000000000050ddac	add	x0, x0, #0x7e8
000000000050ddb0	add	x3, sp, #0x8
000000000050ddb4	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEEC2B8ue170006IPKS6_EET_SE_RKS8_
000000000050ddb8	adrp	x0, 0 ; 0x50d000
000000000050ddbc	add	x0, x0, #0xd2c
000000000050ddc0	adrp	x1, 1251 ; 0x9f0000
000000000050ddc4	add	x1, x1, #0x7e8
000000000050ddc8	adrp	x2, -1293 ; 0x0
000000000050ddcc	add	x2, x2, #0x0
000000000050ddd0	bl	0x8892bc ; symbol stub for: ___cxa_atexit
000000000050ddd4	adrp	x0, 1251 ; 0x9f0000
000000000050ddd8	add	x0, x0, #0x800
000000000050dddc	bl	0x88931c ; symbol stub for: ___cxa_guard_release
000000000050dde0	b	0x50dd74
000000000050dde4	mov	x19, x0
000000000050dde8	adrp	x0, 1251 ; 0x9f0000
000000000050ddec	add	x0, x0, #0x800
000000000050ddf0	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
000000000050ddf4	mov	x0, x19
000000000050ddf8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::GetSingleQuoteCharacterSet()`

- **符号原名**：`__ZN14UTF8StringBase26GetSingleQuoteCharacterSetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000050dedc	sub	sp, sp, #0x30
000000000050dee0	stp	x20, x19, [sp, #0x10]
000000000050dee4	stp	x29, x30, [sp, #0x20]
000000000050dee8	add	x29, sp, #0x20
000000000050deec	adrp	x8, 1251 ; 0x9f0000
000000000050def0	add	x8, x8, #0x840
000000000050def4	ldaprb	w8, [x8]
000000000050def8	tbz	w8, #0x0, 0x50df14
000000000050defc	adrp	x0, 1251 ; 0x9f0000
000000000050df00	add	x0, x0, #0x828
000000000050df04	ldp	x29, x30, [sp, #0x20]
000000000050df08	ldp	x20, x19, [sp, #0x10]
000000000050df0c	add	sp, sp, #0x30
000000000050df10	ret
000000000050df14	adrp	x0, 1251 ; 0x9f0000
000000000050df18	add	x0, x0, #0x840
000000000050df1c	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
000000000050df20	cbz	w0, 0x50defc
000000000050df24	adrp	x1, 1251 ; 0x9f0000
000000000050df28	add	x1, x1, #0x6d8
000000000050df2c	add	x2, x1, #0x78
000000000050df30	adrp	x0, 1251 ; 0x9f0000
000000000050df34	add	x0, x0, #0x828
000000000050df38	add	x3, sp, #0x8
000000000050df3c	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEEC2B8ue170006IPKS6_EET_SE_RKS8_
000000000050df40	adrp	x0, 0 ; 0x50d000
000000000050df44	add	x0, x0, #0xd2c
000000000050df48	adrp	x1, 1251 ; 0x9f0000
000000000050df4c	add	x1, x1, #0x828
000000000050df50	adrp	x2, -1293 ; 0x0
000000000050df54	add	x2, x2, #0x0
000000000050df58	bl	0x8892bc ; symbol stub for: ___cxa_atexit
000000000050df5c	adrp	x0, 1251 ; 0x9f0000
000000000050df60	add	x0, x0, #0x840
000000000050df64	bl	0x88931c ; symbol stub for: ___cxa_guard_release
000000000050df68	b	0x50defc
000000000050df6c	mov	x19, x0
000000000050df70	adrp	x0, 1251 ; 0x9f0000
000000000050df74	add	x0, x0, #0x840
000000000050df78	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
000000000050df7c	mov	x0, x19
000000000050df80	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::GetDoubleQuoteCharacterSet()`

- **符号原名**：`__ZN14UTF8StringBase26GetDoubleQuoteCharacterSetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000050df84	sub	sp, sp, #0x30
000000000050df88	stp	x20, x19, [sp, #0x10]
000000000050df8c	stp	x29, x30, [sp, #0x20]
000000000050df90	add	x29, sp, #0x20
000000000050df94	adrp	x8, 1251 ; 0x9f0000
000000000050df98	add	x8, x8, #0x860
000000000050df9c	ldaprb	w8, [x8]
000000000050dfa0	tbz	w8, #0x0, 0x50dfbc
000000000050dfa4	adrp	x0, 1251 ; 0x9f0000
000000000050dfa8	add	x0, x0, #0x848
000000000050dfac	ldp	x29, x30, [sp, #0x20]
000000000050dfb0	ldp	x20, x19, [sp, #0x10]
000000000050dfb4	add	sp, sp, #0x30
000000000050dfb8	ret
000000000050dfbc	adrp	x0, 1251 ; 0x9f0000
000000000050dfc0	add	x0, x0, #0x860
000000000050dfc4	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
000000000050dfc8	cbz	w0, 0x50dfa4
000000000050dfcc	adrp	x1, 1251 ; 0x9f0000
000000000050dfd0	add	x1, x1, #0x750
000000000050dfd4	add	x2, x1, #0x78
000000000050dfd8	adrp	x0, 1251 ; 0x9f0000
000000000050dfdc	add	x0, x0, #0x848
000000000050dfe0	add	x3, sp, #0x8
000000000050dfe4	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEEC2B8ue170006IPKS6_EET_SE_RKS8_
000000000050dfe8	adrp	x0, 0 ; 0x50d000
000000000050dfec	add	x0, x0, #0xd2c
000000000050dff0	adrp	x1, 1251 ; 0x9f0000
000000000050dff4	add	x1, x1, #0x848
000000000050dff8	adrp	x2, -1293 ; 0x0
000000000050dffc	add	x2, x2, #0x0
000000000050e000	bl	0x8892bc ; symbol stub for: ___cxa_atexit
000000000050e004	adrp	x0, 1250 ; 0x9f0000
000000000050e008	add	x0, x0, #0x860
000000000050e00c	bl	0x88931c ; symbol stub for: ___cxa_guard_release
000000000050e010	b	0x50dfa4
000000000050e014	mov	x19, x0
000000000050e018	adrp	x0, 1250 ; 0x9f0000
000000000050e01c	add	x0, x0, #0x860
000000000050e020	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
000000000050e024	mov	x0, x19
000000000050e028	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::GetUTF32String() const`

- **符号原名**：`__ZNK14UTF8StringBase14GetUTF32StringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000050d5e4	sub	sp, sp, #0x70
000000000050d5e8	stp	x20, x19, [sp, #0x50]
000000000050d5ec	stp	x29, x30, [sp, #0x60]
000000000050d5f0	add	x29, sp, #0x60
000000000050d5f4	mov	x19, x8
000000000050d5f8	stp	xzr, xzr, [x8]
000000000050d5fc	str	xzr, [x8, #0x10]
000000000050d600	add	x1, x0, #0x8
000000000050d604	add	x0, sp, #0x28
000000000050d608	bl	__ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000050d60c	add	x0, sp, #0x28
000000000050d610	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050d614	cbnz	w0, 0x50d640
000000000050d618	add	x0, sp, #0x28
000000000050d61c	bl	__ZNK12UTF8Iterator12GetCharacterEv
000000000050d620	mov	x1, x0
000000000050d624	mov	x0, x19
000000000050d628	bl	__ZNSt3__112basic_stringIDiNS_11char_traitsIDiEENS_9allocatorIDiEEE9push_backEDi
000000000050d62c	mov	x8, sp
000000000050d630	add	x0, sp, #0x28
000000000050d634	mov	w1, #0x0
000000000050d638	bl	__ZN12UTF8IteratorppEi
000000000050d63c	b	0x50d60c
000000000050d640	ldp	x29, x30, [sp, #0x60]
000000000050d644	ldp	x20, x19, [sp, #0x50]
000000000050d648	add	sp, sp, #0x70
000000000050d64c	ret
000000000050d650	b	0x50d658
000000000050d654	b	0x50d658
000000000050d658	mov	x20, x0
000000000050d65c	ldrsb	w8, [x19, #0x17]
000000000050d660	tbz	w8, #0x1f, 0x50d66c
000000000050d664	ldr	x0, [x19]
000000000050d668	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d66c	mov	x0, x20
000000000050d670	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::TrimCharactersInSet(std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN14UTF8StringBase19TrimCharactersInSetERKNSt3__13setINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_4lessIS7_EENS5_IS7_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000050e02c	sub	sp, sp, #0x50
000000000050e030	stp	x22, x21, [sp, #0x20]
000000000050e034	stp	x20, x19, [sp, #0x30]
000000000050e038	stp	x29, x30, [sp, #0x40]
000000000050e03c	add	x29, sp, #0x40
000000000050e040	mov	x21, x1
000000000050e044	mov	x20, x0
000000000050e048	add	x19, x0, #0x8
000000000050e04c	add	x8, sp, #0x8
000000000050e050	mov	x0, x19
000000000050e054	bl	__ZN14UTF8StringBase39StringByRemovingTrailingCharactersInSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIS6_NS0_4lessIS6_EENS4_IS6_EEEE
000000000050e058	ldrsb	w8, [x20, #0x1f]
000000000050e05c	tbz	w8, #0x1f, 0x50e068
000000000050e060	ldr	x0, [x19]
000000000050e064	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050e068	ldur	q0, [sp, #0x8]
000000000050e06c	str	q0, [x19]
000000000050e070	ldr	x8, [sp, #0x18]
000000000050e074	str	x8, [x19, #0x10]
000000000050e078	add	x8, sp, #0x8
000000000050e07c	mov	x0, x19
000000000050e080	mov	x1, x21
000000000050e084	bl	__ZN14UTF8StringBase39StringByRemovingStartingCharactersInSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIS6_NS0_4lessIS6_EENS4_IS6_EEEE
000000000050e088	ldrsb	w8, [x20, #0x1f]
000000000050e08c	tbz	w8, #0x1f, 0x50e098
000000000050e090	ldr	x0, [x19]
000000000050e094	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050e098	ldur	q0, [sp, #0x8]
000000000050e09c	str	q0, [x19]
000000000050e0a0	ldr	x8, [sp, #0x18]
000000000050e0a4	str	x8, [x19, #0x10]
000000000050e0a8	ldp	x29, x30, [sp, #0x40]
000000000050e0ac	ldp	x20, x19, [sp, #0x30]
000000000050e0b0	ldp	x22, x21, [sp, #0x20]
000000000050e0b4	add	sp, sp, #0x50
000000000050e0b8	ret
```

### `UTF8StringBase::GetUIString() const`

- **符号原名**：`__ZNK14UTF8StringBase11GetUIStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000050d674	sub	sp, sp, #0x40
000000000050d678	stp	x20, x19, [sp, #0x20]
000000000050d67c	stp	x29, x30, [sp, #0x30]
000000000050d680	add	x29, sp, #0x30
000000000050d684	ldr	x8, [x0]
000000000050d688	ldr	x9, [x8, #0x10]
000000000050d68c	add	x19, sp, #0x8
000000000050d690	add	x8, sp, #0x8
000000000050d694	blr	x9
000000000050d698	ldrb	w8, [sp, #0x1f]
000000000050d69c	sxtb	w9, w8
000000000050d6a0	ldp	x10, x11, [sp, #0x8]
000000000050d6a4	cmp	w9, #0x0
000000000050d6a8	csel	x1, x10, x19, lt
000000000050d6ac	csel	x2, x11, x8, lt
000000000050d6b0	mov	x0, #0x0
000000000050d6b4	bl	0x888a34 ; symbol stub for: _CFStringCreateWithCharacters
000000000050d6b8	mov	x19, x0
000000000050d6bc	ldrsb	w8, [sp, #0x1f]
000000000050d6c0	tbz	w8, #0x1f, 0x50d6cc
000000000050d6c4	ldr	x0, [sp, #0x8]
000000000050d6c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d6cc	mov	x0, x19
000000000050d6d0	ldp	x29, x30, [sp, #0x30]
000000000050d6d4	ldp	x20, x19, [sp, #0x20]
000000000050d6d8	add	sp, sp, #0x40
000000000050d6dc	ret
000000000050d6e0	mov	x19, x0
000000000050d6e4	ldrsb	w8, [sp, #0x1f]
000000000050d6e8	tbz	w8, #0x1f, 0x50d6f4
000000000050d6ec	ldr	x0, [sp, #0x8]
000000000050d6f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d6f4	mov	x0, x19
000000000050d6f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::UnicodeToUTF8(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)`

- **符号原名**：`__ZN14UTF8StringBase13UnicodeToUTF8ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000050d530	sub	sp, sp, #0x40
000000000050d534	stp	x20, x19, [sp, #0x20]
000000000050d538	stp	x29, x30, [sp, #0x30]
000000000050d53c	add	x29, sp, #0x30
000000000050d540	mov	x19, x8
000000000050d544	ldrb	w8, [x1, #0x17]
000000000050d548	sxtb	w9, w8
000000000050d54c	ldp	x10, x11, [x1]
000000000050d550	cmp	w9, #0x0
000000000050d554	csel	x1, x10, x1, lt
000000000050d558	csel	x3, x11, x8, lt
000000000050d55c	add	x2, x1, x3, lsl #1
000000000050d560	add	x0, sp, #0x8
000000000050d564	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE16__init_with_sizeB8ue170006INS_11__wrap_iterIPKDsEESA_EEvT_T0_m
000000000050d568	add	x0, sp, #0x8
000000000050d56c	mov	x8, x19
000000000050d570	bl	__Z15ConvertUTF16to8RKNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEEE
000000000050d574	ldrsb	w8, [sp, #0x1f]
000000000050d578	tbz	w8, #0x1f, 0x50d584
000000000050d57c	ldr	x0, [sp, #0x8]
000000000050d580	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d584	ldp	x29, x30, [sp, #0x30]
000000000050d588	ldp	x20, x19, [sp, #0x20]
000000000050d58c	add	sp, sp, #0x40
000000000050d590	ret
000000000050d594	mov	x19, x0
000000000050d598	ldrsb	w8, [sp, #0x1f]
000000000050d59c	tbz	w8, #0x1f, 0x50d5a8
000000000050d5a0	ldr	x0, [sp, #0x8]
000000000050d5a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d5a8	mov	x0, x19
000000000050d5ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8StringBase::GetCodePointLength() const`

- **符号原名**：`__ZNK14UTF8StringBase18GetCodePointLengthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000050d6fc	sub	sp, sp, #0x70
000000000050d700	stp	x20, x19, [sp, #0x50]
000000000050d704	stp	x29, x30, [sp, #0x60]
000000000050d708	add	x29, sp, #0x60
000000000050d70c	add	x1, x0, #0x8
000000000050d710	add	x0, sp, #0x28
000000000050d714	bl	__ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000050d718	add	x0, sp, #0x28
000000000050d71c	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050d720	mov	x19, #0x0
000000000050d724	tbnz	w0, #0x0, 0x50d748
000000000050d728	add	x19, x19, #0x1
000000000050d72c	mov	x8, sp
000000000050d730	add	x0, sp, #0x28
000000000050d734	mov	w1, #0x0
000000000050d738	bl	__ZN12UTF8IteratorppEi
000000000050d73c	add	x0, sp, #0x28
000000000050d740	bl	__ZNK12UTF8Iterator5AtEndEv
000000000050d744	tbz	w0, #0x0, 0x50d728
000000000050d748	mov	x0, x19
000000000050d74c	ldp	x29, x30, [sp, #0x60]
000000000050d750	ldp	x20, x19, [sp, #0x50]
000000000050d754	add	sp, sp, #0x70
000000000050d758	ret
```

### `UTF8StringBase::UTF8StringBase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14UTF8StringBaseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000050d280	stp	x20, x19, [sp, #-0x20]!
000000000050d284	stp	x29, x30, [sp, #0x10]
000000000050d288	add	x29, sp, #0x10
000000000050d28c	mov	x19, x0
000000000050d290	adrp	x8, 1213 ; 0x9ca000
000000000050d294	add	x8, x8, #0xee0
000000000050d298	str	x8, [x0], #0x8
000000000050d29c	ldrsb	w8, [x1, #0x17]
000000000050d2a0	tbnz	w8, #0x1f, 0x50d2b8
000000000050d2a4	ldr	q0, [x1]
000000000050d2a8	ldr	x8, [x1, #0x10]
000000000050d2ac	str	x8, [x0, #0x10]
000000000050d2b0	str	q0, [x0]
000000000050d2b4	b	0x50d2c4
000000000050d2b8	ldp	x8, x2, [x1]
000000000050d2bc	mov	x1, x8
000000000050d2c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000050d2c4	mov	x0, x19
000000000050d2c8	ldp	x29, x30, [sp, #0x10]
000000000050d2cc	ldp	x20, x19, [sp], #0x20
000000000050d2d0	ret
```

### `UTF8StringBase::~UTF8StringBase()`

- **符号原名**：`__ZN14UTF8StringBaseD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000050d4ec	stp	x20, x19, [sp, #-0x20]!
000000000050d4f0	stp	x29, x30, [sp, #0x10]
000000000050d4f4	add	x29, sp, #0x10
000000000050d4f8	mov	x19, x0
000000000050d4fc	adrp	x8, 1213 ; 0x9ca000
000000000050d500	add	x8, x8, #0xee0
000000000050d504	str	x8, [x0]
000000000050d508	ldrsb	w8, [x0, #0x1f]
000000000050d50c	tbz	w8, #0x1f, 0x50d518
000000000050d510	ldr	x0, [x19, #0x8]
000000000050d514	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050d518	mov	x0, x19
000000000050d51c	ldp	x29, x30, [sp, #0x10]
000000000050d520	ldp	x20, x19, [sp], #0x20
000000000050d524	ret
```

### `UTF8StringBase::UTF8StringBase(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)`

- **符号原名**：`__ZN14UTF8StringBaseC2ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000050d2d4	stp	x20, x19, [sp, #-0x20]!
000000000050d2d8	stp	x29, x30, [sp, #0x10]
000000000050d2dc	add	x29, sp, #0x10
000000000050d2e0	mov	x19, x0
000000000050d2e4	adrp	x9, 1213 ; 0x9ca000
000000000050d2e8	add	x9, x9, #0xee0
000000000050d2ec	mov	x8, x0
000000000050d2f0	str	x9, [x8], #0x8
000000000050d2f4	mov	x0, x1
000000000050d2f8	bl	__Z15ConvertUTF16to8RKNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEEE
000000000050d2fc	mov	x0, x19
000000000050d300	ldp	x29, x30, [sp, #0x10]
000000000050d304	ldp	x20, x19, [sp], #0x20
000000000050d308	ret
```

### `UTF8StringBase::GetUTF8String() const`

- **符号原名**：`__ZNK14UTF8StringBase13GetUTF8StringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000050d5b0	ldrsb	w9, [x0, #0x1f]
000000000050d5b4	tbnz	w9, #0x1f, 0x50d5d0
000000000050d5b8	add	x9, x0, #0x8
000000000050d5bc	ldr	q0, [x9]
000000000050d5c0	str	q0, [x8]
000000000050d5c4	ldr	x9, [x9, #0x10]
000000000050d5c8	str	x9, [x8, #0x10]
000000000050d5cc	ret
000000000050d5d0	ldp	x1, x2, [x0, #0x8]
000000000050d5d4	mov	x0, x8
000000000050d5d8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `UTF8StringBase::UTF8StringBase()`

- **符号原名**：`__ZN14UTF8StringBaseC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000050d26c	adrp	x8, 1213 ; 0x9ca000
000000000050d270	add	x8, x8, #0xee0
000000000050d274	stp	x8, xzr, [x0]
000000000050d278	stp	xzr, xzr, [x0, #0x10]
000000000050d27c	ret
```


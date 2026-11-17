# 类反汇编规范：`CDXString`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXString::~CDXString()` | 16 | Medium |
| `CDXString::~CDXString()` | 16 | Medium |
| `CDXString::operator=(CDXString const&)` | 22 | Medium |
| `CDXString::operator=(CDXString&&)` | 22 | Medium |
| `CDXString::CDXString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 21 | Medium |
| `CDXString::SetText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 37 | Complex |
| `CDXString::CDXString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDXString::CDXString(char const*)` | 44 | Complex |
| `CDXString::CDXString(char const*)` | 1 | Trivial/Inline |
| `CDXString::ClearOverflowStyles()` | 21 | Medium |
| `CDXString::Read(CDXDataSource&, unsigned long)` | 121 | Complex |
| `CDXString::operator+=(char)` | 1 | Trivial/Inline |
| `CDXString::operator+=(CDXString const&)` | 120 | Complex |
| `CDXString::operator+=(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |
| `CDXString::PutTo(CDXDataSink&) const` | 44 | Complex |
| `CDXString::CDXDataSize() const` | 15 | Medium |
| `CDXString::AddStyle(CDXStyle const&)` | 76 | Complex |
| `CDXString::ClearStyles()` | 3 | Trivial/Inline |
| `CDXString::CDXString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXString::Read(CDXDataSource&, unsigned long)`

- **符号原名**：`__ZN9CDXString4ReadER13CDXDataSourcem`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
0000000000640738	sub	sp, sp, #0x90
000000000064073c	stp	d9, d8, [sp, #0x40]
0000000000640740	stp	x24, x23, [sp, #0x50]
0000000000640744	stp	x22, x21, [sp, #0x60]
0000000000640748	stp	x20, x19, [sp, #0x70]
000000000064074c	stp	x29, x30, [sp, #0x80]
0000000000640750	add	x29, sp, #0x80
0000000000640754	mov	x21, x2
0000000000640758	mov	x20, x1
000000000064075c	mov	x19, x0
0000000000640760	stp	xzr, xzr, [sp, #0x20]
0000000000640764	str	xzr, [sp, #0x30]
0000000000640768	cmp	x2, #0x1
000000000064076c	b.hi	0x640784
0000000000640770	add	x8, sp, #0x8
0000000000640774	mov	x0, x20
0000000000640778	mov	x1, x21
000000000064077c	bl	__ZN13CDXDataSource9GetStringEm
0000000000640780	b	0x640888
0000000000640784	mov	x0, x20
0000000000640788	bl	__ZN13CDXDataSource9GetUINT16Ev
000000000064078c	mov	x22, x0
0000000000640790	strh	w0, [sp, #0x6]
0000000000640794	ubfiz	x8, x22, #2, #32
0000000000640798	add	x8, x8, w0, uxtw
000000000064079c	lsl	x24, x8, #1
00000000006407a0	add	x8, x24, #0x2
00000000006407a4	cmp	x8, x21
00000000006407a8	b.ls	0x640808
00000000006407ac	add	x0, sp, #0x20
00000000006407b0	add	x1, sp, #0x6
00000000006407b4	mov	w2, #0x2
00000000006407b8	bl	0x888d04 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
00000000006407bc	subs	x1, x21, #0x2
00000000006407c0	b.eq	0x640898
00000000006407c4	add	x21, sp, #0x8
00000000006407c8	add	x8, sp, #0x8
00000000006407cc	mov	x0, x20
00000000006407d0	bl	__ZN13CDXDataSource9GetStringEm
00000000006407d4	ldrb	w8, [sp, #0x1f]
00000000006407d8	sxtb	w9, w8
00000000006407dc	ldp	x10, x11, [sp, #0x8]
00000000006407e0	cmp	w9, #0x0
00000000006407e4	csel	x1, x10, x21, lt
00000000006407e8	csel	x2, x11, x8, lt
00000000006407ec	add	x0, sp, #0x20
00000000006407f0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006407f4	ldrsb	w8, [sp, #0x1f]
00000000006407f8	tbz	w8, #0x1f, 0x640898
00000000006407fc	ldr	x0, [sp, #0x8]
0000000000640800	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000640804	b	0x640898
0000000000640808	mov	w1, w22
000000000064080c	add	x23, x19, #0x18
0000000000640810	mov	x0, x23
0000000000640814	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE7reserveEm
0000000000640818	str	x23, [sp, #0x38]
000000000064081c	cbz	w22, 0x640874
0000000000640820	add	w22, w22, #0x1
0000000000640824	movi	d8, #0x000000ffff0000
0000000000640828	mov	w23, #-0xfffd
000000000064082c	str	d8, [sp, #0x8]
0000000000640830	str	w23, [sp, #0x10]
0000000000640834	strb	wzr, [sp, #0x14]
0000000000640838	add	x1, sp, #0x8
000000000064083c	mov	x0, x20
0000000000640840	bl	__ZrsR13CDXDataSourceR8CDXStyle
0000000000640844	ldr	x8, [sp, #0x8]
0000000000640848	ldr	w9, [sp, #0x10]
000000000064084c	ldrh	w10, [sp, #0x14]
0000000000640850	str	x8, [sp, #0x8]
0000000000640854	strh	w10, [sp, #0x14]
0000000000640858	str	w9, [sp, #0x10]
000000000064085c	add	x0, sp, #0x38
0000000000640860	add	x1, sp, #0x8
0000000000640864	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI8CDXStyleNS_9allocatorIS2_EEEEEaSB8ue170006EOS2_
0000000000640868	sub	w22, w22, #0x1
000000000064086c	cmp	w22, #0x1
0000000000640870	b.hi	0x64082c
0000000000640874	sub	x8, x21, x24
0000000000640878	sub	x1, x8, #0x2
000000000064087c	add	x8, sp, #0x8
0000000000640880	mov	x0, x20
0000000000640884	bl	__ZN13CDXDataSource9GetStringEm
0000000000640888	ldur	q0, [sp, #0x8]
000000000064088c	str	q0, [sp, #0x20]
0000000000640890	ldr	x8, [sp, #0x18]
0000000000640894	str	x8, [sp, #0x30]
0000000000640898	add	x1, sp, #0x20
000000000064089c	mov	x0, x19
00000000006408a0	bl	__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006408a4	ldrsb	w8, [sp, #0x37]
00000000006408a8	tbz	w8, #0x1f, 0x6408b4
00000000006408ac	ldr	x0, [sp, #0x20]
00000000006408b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006408b4	ldp	x29, x30, [sp, #0x80]
00000000006408b8	ldp	x20, x19, [sp, #0x70]
00000000006408bc	ldp	x22, x21, [sp, #0x60]
00000000006408c0	ldp	x24, x23, [sp, #0x50]
00000000006408c4	ldp	d9, d8, [sp, #0x40]
00000000006408c8	add	sp, sp, #0x90
00000000006408cc	ret
00000000006408d0	mov	x19, x0
00000000006408d4	ldrsb	w8, [sp, #0x1f]
00000000006408d8	tbz	w8, #0x1f, 0x640904
00000000006408dc	ldr	x0, [sp, #0x8]
00000000006408e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006408e4	b	0x640904
00000000006408e8	b	0x640900
00000000006408ec	b	0x640900
00000000006408f0	b	0x640900
00000000006408f4	b	0x640900
00000000006408f8	b	0x640900
00000000006408fc	b	0x640900
0000000000640900	mov	x19, x0
0000000000640904	ldrsb	w8, [sp, #0x37]
0000000000640908	tbz	w8, #0x1f, 0x640914
000000000064090c	ldr	x0, [sp, #0x20]
0000000000640910	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000640914	mov	x0, x19
0000000000640918	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXString::operator+=(CDXString const&)`

- **符号原名**：`__ZN9CDXStringpLERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：120 行

```asm
0000000000640ab0	stp	x28, x27, [sp, #-0x60]!
0000000000640ab4	stp	x26, x25, [sp, #0x10]
0000000000640ab8	stp	x24, x23, [sp, #0x20]
0000000000640abc	stp	x22, x21, [sp, #0x30]
0000000000640ac0	stp	x20, x19, [sp, #0x40]
0000000000640ac4	stp	x29, x30, [sp, #0x50]
0000000000640ac8	add	x29, sp, #0x50
0000000000640acc	mov	x19, x1
0000000000640ad0	mov	x20, x0
0000000000640ad4	ldrsb	w8, [x0, #0x17]
0000000000640ad8	tbnz	w8, #0x1f, 0x640ae4
0000000000640adc	and	x23, x8, #0xff
0000000000640ae0	b	0x640ae8
0000000000640ae4	ldr	x23, [x20, #0x8]
0000000000640ae8	ldrb	w8, [x19, #0x17]
0000000000640aec	sxtb	w9, w8
0000000000640af0	ldp	x10, x11, [x19]
0000000000640af4	cmp	w9, #0x0
0000000000640af8	csel	x1, x10, x19, lt
0000000000640afc	csel	x2, x11, x8, lt
0000000000640b00	mov	x0, x20
0000000000640b04	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000640b08	ldp	x8, x9, [x19, #0x18]
0000000000640b0c	cmp	x9, x8
0000000000640b10	b.eq	0x640c6c
0000000000640b14	mov	x24, #0x0
0000000000640b18	mov	x14, #0x9249
0000000000640b1c	movk	x14, #0x4924, lsl #16
0000000000640b20	movk	x14, #0x2492, lsl #32
0000000000640b24	movk	x14, #0x1249, lsl #48
0000000000640b28	add	x21, x20, #0x18
0000000000640b2c	add	x22, x20, #0x28
0000000000640b30	ldr	x9, [x20, #0x20]
0000000000640b34	mov	w26, #0xe
0000000000640b38	mov	x27, #0x6db7
0000000000640b3c	movk	x27, #0xb6db, lsl #16
0000000000640b40	movk	x27, #0xdb6d, lsl #32
0000000000640b44	movk	x27, #0x6db6, lsl #48
0000000000640b48	madd	x28, x24, x26, x8
0000000000640b4c	ldr	x8, [x22]
0000000000640b50	cmp	x9, x8
0000000000640b54	b.eq	0x640b70
0000000000640b58	ldr	x8, [x28]
0000000000640b5c	ldur	x10, [x28, #0x6]
0000000000640b60	stur	x10, [x9, #0x6]
0000000000640b64	str	x8, [x9], #0xe
0000000000640b68	str	x9, [x20, #0x20]
0000000000640b6c	b	0x640c44
0000000000640b70	ldr	x8, [x21]
0000000000640b74	sub	x8, x9, x8
0000000000640b78	asr	x8, x8, #1
0000000000640b7c	mul	x25, x8, x27
0000000000640b80	add	x8, x25, #0x1
0000000000640b84	cmp	x8, x14
0000000000640b88	b.hi	0x640c88
0000000000640b8c	lsl	x9, x25, #1
0000000000640b90	cmp	x9, x8
0000000000640b94	csel	x8, x9, x8, hi
0000000000640b98	mov	x9, #0x4924
0000000000640b9c	movk	x9, #0x2492, lsl #16
0000000000640ba0	movk	x9, #0x9249, lsl #32
0000000000640ba4	movk	x9, #0x924, lsl #48
0000000000640ba8	cmp	x25, x9
0000000000640bac	csel	x1, x8, x14, lo
0000000000640bb0	cbz	x1, 0x640bc0
0000000000640bb4	mov	x0, x22
0000000000640bb8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8CDXStyleEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
0000000000640bbc	b	0x640bc4
0000000000640bc0	mov	x0, #0x0
0000000000640bc4	madd	x9, x25, x26, x0
0000000000640bc8	ldr	x8, [x28]
0000000000640bcc	ldur	x10, [x28, #0x6]
0000000000640bd0	stur	x10, [x9, #0x6]
0000000000640bd4	str	x8, [x9]
0000000000640bd8	ldp	x11, x8, [x20, #0x18]
0000000000640bdc	mov	x10, x9
0000000000640be0	mov	x14, #0x9249
0000000000640be4	movk	x14, #0x4924, lsl #16
0000000000640be8	movk	x14, #0x2492, lsl #32
0000000000640bec	movk	x14, #0x1249, lsl #48
0000000000640bf0	cmp	x8, x11
0000000000640bf4	b.eq	0x640c14
0000000000640bf8	ldr	x12, [x8, #-0xe]!
0000000000640bfc	ldur	x13, [x8, #0x5]
0000000000640c00	str	x12, [x10, #-0xe]!
0000000000640c04	stur	x13, [x10, #0x5]
0000000000640c08	cmp	x8, x11
0000000000640c0c	b.ne	0x640bf8
0000000000640c10	ldr	x8, [x21]
0000000000640c14	madd	x11, x1, x26, x0
0000000000640c18	add	x9, x9, #0xe
0000000000640c1c	stp	x10, x9, [x20, #0x18]
0000000000640c20	str	x11, [x20, #0x28]
0000000000640c24	cbz	x8, 0x640c44
0000000000640c28	mov	x0, x8
0000000000640c2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000640c30	mov	x14, #0x9249
0000000000640c34	movk	x14, #0x4924, lsl #16
0000000000640c38	movk	x14, #0x2492, lsl #32
0000000000640c3c	movk	x14, #0x1249, lsl #48
0000000000640c40	ldr	x9, [x20, #0x20]
0000000000640c44	ldurh	w8, [x9, #-0xe]
0000000000640c48	add	w8, w8, w23
0000000000640c4c	sturh	w8, [x9, #-0xe]
0000000000640c50	add	w24, w24, #0x1
0000000000640c54	ldp	x8, x10, [x19, #0x18]
0000000000640c58	sub	x10, x10, x8
0000000000640c5c	asr	x10, x10, #1
0000000000640c60	mul	x10, x10, x27
0000000000640c64	cmp	x10, x24
0000000000640c68	b.hi	0x640b48
0000000000640c6c	ldp	x29, x30, [sp, #0x50]
0000000000640c70	ldp	x20, x19, [sp, #0x40]
0000000000640c74	ldp	x22, x21, [sp, #0x30]
0000000000640c78	ldp	x24, x23, [sp, #0x20]
0000000000640c7c	ldp	x26, x25, [sp, #0x10]
0000000000640c80	ldp	x28, x27, [sp], #0x60
0000000000640c84	ret
0000000000640c88	mov	x0, x21
0000000000640c8c	bl	__ZNKSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
```

### `CDXString::AddStyle(CDXStyle const&)`

- **符号原名**：`__ZN9CDXString8AddStyleERK8CDXStyle`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
0000000000640dcc	stp	x22, x21, [sp, #-0x30]!
0000000000640dd0	stp	x20, x19, [sp, #0x10]
0000000000640dd4	stp	x29, x30, [sp, #0x20]
0000000000640dd8	add	x29, sp, #0x20
0000000000640ddc	mov	x21, x1
0000000000640de0	mov	x19, x0
0000000000640de4	ldr	x8, [x0, #0x28]!
0000000000640de8	ldur	x9, [x0, #-0x8]
0000000000640dec	cmp	x9, x8
0000000000640df0	b.eq	0x640e1c
0000000000640df4	ldr	x8, [x21]
0000000000640df8	ldur	x10, [x21, #0x6]
0000000000640dfc	stur	x10, [x9, #0x6]
0000000000640e00	str	x8, [x9]
0000000000640e04	add	x8, x9, #0xe
0000000000640e08	str	x8, [x19, #0x20]
0000000000640e0c	ldp	x29, x30, [sp, #0x20]
0000000000640e10	ldp	x20, x19, [sp, #0x10]
0000000000640e14	ldp	x22, x21, [sp], #0x30
0000000000640e18	ret
0000000000640e1c	sub	x20, x0, #0x10
0000000000640e20	mov	x8, #0x9249
0000000000640e24	movk	x8, #0x4924, lsl #16
0000000000640e28	movk	x8, #0x2492, lsl #32
0000000000640e2c	movk	x8, #0x1249, lsl #48
0000000000640e30	ldr	x10, [x20]
0000000000640e34	sub	x9, x9, x10
0000000000640e38	asr	x9, x9, #1
0000000000640e3c	mov	x10, #0x6db7
0000000000640e40	movk	x10, #0xb6db, lsl #16
0000000000640e44	movk	x10, #0xdb6d, lsl #32
0000000000640e48	movk	x10, #0x6db6, lsl #48
0000000000640e4c	mul	x22, x9, x10
0000000000640e50	add	x9, x22, #0x1
0000000000640e54	cmp	x9, x8
0000000000640e58	b.hi	0x640ef4
0000000000640e5c	lsl	x10, x22, #1
0000000000640e60	cmp	x10, x9
0000000000640e64	csel	x9, x10, x9, hi
0000000000640e68	mov	x10, #0x4924
0000000000640e6c	movk	x10, #0x2492, lsl #16
0000000000640e70	movk	x10, #0x9249, lsl #32
0000000000640e74	movk	x10, #0x924, lsl #48
0000000000640e78	cmp	x22, x10
0000000000640e7c	csel	x1, x9, x8, lo
0000000000640e80	cbz	x1, 0x640e8c
0000000000640e84	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8CDXStyleEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
0000000000640e88	b	0x640e90
0000000000640e8c	mov	x0, #0x0
0000000000640e90	mov	w8, #0xe
0000000000640e94	madd	x9, x22, x8, x0
0000000000640e98	madd	x8, x1, x8, x0
0000000000640e9c	ldr	x10, [x21]
0000000000640ea0	ldur	x11, [x21, #0x6]
0000000000640ea4	stur	x11, [x9, #0x6]
0000000000640ea8	str	x10, [x9]
0000000000640eac	add	x10, x9, #0xe
0000000000640eb0	ldp	x11, x0, [x19, #0x18]
0000000000640eb4	cmp	x0, x11
0000000000640eb8	b.eq	0x640ed8
0000000000640ebc	ldr	x12, [x0, #-0xe]!
0000000000640ec0	ldur	x13, [x0, #0x5]
0000000000640ec4	str	x12, [x9, #-0xe]!
0000000000640ec8	stur	x13, [x9, #0x5]
0000000000640ecc	cmp	x0, x11
0000000000640ed0	b.ne	0x640ebc
0000000000640ed4	ldr	x0, [x20]
0000000000640ed8	stp	x9, x10, [x19, #0x18]
0000000000640edc	str	x8, [x19, #0x28]
0000000000640ee0	cbz	x0, 0x640e0c
0000000000640ee4	ldp	x29, x30, [sp, #0x20]
0000000000640ee8	ldp	x20, x19, [sp, #0x10]
0000000000640eec	ldp	x22, x21, [sp], #0x30
0000000000640ef0	b	0x889280 ; symbol stub for: __ZdlPv
0000000000640ef4	mov	x0, x20
0000000000640ef8	bl	__ZNKSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
```

### `CDXString::CDXString(char const*)`

- **符号原名**：`__ZN9CDXStringC2EPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000640434	sub	sp, sp, #0x50
0000000000640438	stp	x22, x21, [sp, #0x20]
000000000064043c	stp	x20, x19, [sp, #0x30]
0000000000640440	stp	x29, x30, [sp, #0x40]
0000000000640444	add	x29, sp, #0x40
0000000000640448	mov	x20, x1
000000000064044c	mov	x19, x0
0000000000640450	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000640454	mov	x21, x0
0000000000640458	stp	xzr, xzr, [x21, #0x18]!
000000000064045c	str	xzr, [x21, #0x10]
0000000000640460	add	x0, sp, #0x8
0000000000640464	mov	x1, x20
0000000000640468	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064046c	add	x1, sp, #0x8
0000000000640470	mov	x0, x19
0000000000640474	bl	__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000640478	ldrsb	w8, [sp, #0x1f]
000000000064047c	tbz	w8, #0x1f, 0x640488
0000000000640480	ldr	x0, [sp, #0x8]
0000000000640484	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000640488	mov	x0, x19
000000000064048c	ldp	x29, x30, [sp, #0x40]
0000000000640490	ldp	x20, x19, [sp, #0x30]
0000000000640494	ldp	x22, x21, [sp, #0x20]
0000000000640498	add	sp, sp, #0x50
000000000064049c	ret
00000000006404a0	mov	x20, x0
00000000006404a4	ldrsb	w8, [sp, #0x1f]
00000000006404a8	tbz	w8, #0x1f, 0x6404bc
00000000006404ac	ldr	x0, [sp, #0x8]
00000000006404b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006404b4	b	0x6404bc
00000000006404b8	mov	x20, x0
00000000006404bc	ldr	x0, [x21]
00000000006404c0	cbz	x0, 0x6404cc
00000000006404c4	str	x0, [x19, #0x20]
00000000006404c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006404cc	ldrsb	w8, [x19, #0x17]
00000000006404d0	tbz	w8, #0x1f, 0x6404dc
00000000006404d4	ldr	x0, [x19]
00000000006404d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006404dc	mov	x0, x20
00000000006404e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXString::PutTo(CDXDataSink&) const`

- **符号原名**：`__ZNK9CDXString5PutToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000640ce0	sub	sp, sp, #0x40
0000000000640ce4	stp	x22, x21, [sp, #0x10]
0000000000640ce8	stp	x20, x19, [sp, #0x20]
0000000000640cec	stp	x29, x30, [sp, #0x30]
0000000000640cf0	add	x29, sp, #0x30
0000000000640cf4	mov	x19, x1
0000000000640cf8	mov	x20, x0
0000000000640cfc	ldr	w8, [x0, #0x20]
0000000000640d00	ldr	w9, [x0, #0x18]
0000000000640d04	sub	w8, w8, w9
0000000000640d08	lsr	w8, w8, #1
0000000000640d0c	mov	w9, #0x6db7
0000000000640d10	movk	w9, #0xb6db, lsl #16
0000000000640d14	mul	w8, w8, w9
0000000000640d18	strh	w8, [sp, #0xe]
0000000000640d1c	ldr	x8, [x1]
0000000000640d20	ldr	x8, [x8, #0x10]
0000000000640d24	add	x1, sp, #0xe
0000000000640d28	mov	x0, x19
0000000000640d2c	mov	w2, #0x2
0000000000640d30	blr	x8
0000000000640d34	ldp	x21, x22, [x20, #0x18]
0000000000640d38	cmp	x21, x22
0000000000640d3c	b.eq	0x640d54
0000000000640d40	mov	x0, x19
0000000000640d44	mov	x1, x21
0000000000640d48	bl	__ZlsR11CDXDataSinkRK8CDXStyle
0000000000640d4c	add	x21, x21, #0xe
0000000000640d50	b	0x640d38
0000000000640d54	ldrsb	w8, [x20, #0x17]
0000000000640d58	tbnz	w8, #0x1f, 0x640d64
0000000000640d5c	and	x2, x8, #0xff
0000000000640d60	b	0x640d68
0000000000640d64	ldp	x20, x2, [x20]
0000000000640d68	ldr	x8, [x19]
0000000000640d6c	ldr	x8, [x8, #0x10]
0000000000640d70	mov	x0, x19
0000000000640d74	mov	x1, x20
0000000000640d78	blr	x8
0000000000640d7c	ldp	x29, x30, [sp, #0x30]
0000000000640d80	ldp	x20, x19, [sp, #0x20]
0000000000640d84	ldp	x22, x21, [sp, #0x10]
0000000000640d88	add	sp, sp, #0x40
0000000000640d8c	ret
```

### `CDXString::SetText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000064039c	stp	x20, x19, [sp, #-0x20]!
00000000006403a0	stp	x29, x30, [sp, #0x10]
00000000006403a4	add	x29, sp, #0x10
00000000006403a8	mov	x19, x0
00000000006403ac	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006403b0	ldrsb	w8, [x19, #0x17]
00000000006403b4	mov	x0, x19
00000000006403b8	tbz	w8, #0x1f, 0x6403c0
00000000006403bc	ldr	x0, [x19]
00000000006403c0	bl	0x889ba4 ; symbol stub for: _strlen
00000000006403c4	mov	x1, x0
00000000006403c8	mov	x0, x19
00000000006403cc	mov	w2, #0x0
00000000006403d0	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
00000000006403d4	ldp	x8, x9, [x19, #0x18]
00000000006403d8	cmp	x8, x9
00000000006403dc	b.eq	0x640424
00000000006403e0	sub	x9, x9, #0xe
00000000006403e4	mov	w10, #0xffff
00000000006403e8	ldrh	w11, [x9]
00000000006403ec	cmp	x11, x10
00000000006403f0	b.eq	0x640424
00000000006403f4	ldrsb	w12, [x19, #0x17]
00000000006403f8	tbnz	w12, #0x1f, 0x640404
00000000006403fc	and	x12, x12, #0xff
0000000000640400	b	0x640408
0000000000640404	ldr	x12, [x19, #0x8]
0000000000640408	cmp	x12, x11
000000000064040c	b.hi	0x640424
0000000000640410	str	x9, [x19, #0x20]
0000000000640414	sub	x11, x9, #0xe
0000000000640418	cmp	x9, x8
000000000064041c	mov	x9, x11
0000000000640420	b.ne	0x6403e8
0000000000640424	ldp	x29, x30, [sp, #0x10]
0000000000640428	ldp	x20, x19, [sp], #0x20
000000000064042c	ret
```

### `CDXString::operator=(CDXString const&)`

- **符号原名**：`__ZN9CDXStringaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006396a0	stp	x20, x19, [sp, #-0x20]!
00000000006396a4	stp	x29, x30, [sp, #0x10]
00000000006396a8	add	x29, sp, #0x10
00000000006396ac	mov	x20, x1
00000000006396b0	mov	x19, x0
00000000006396b4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006396b8	cmp	x19, x20
00000000006396bc	b.eq	0x6396e8
00000000006396c0	add	x0, x19, #0x18
00000000006396c4	ldp	x1, x2, [x20, #0x18]
00000000006396c8	sub	x8, x2, x1
00000000006396cc	asr	x8, x8, #1
00000000006396d0	mov	x9, #0x6db7
00000000006396d4	movk	x9, #0xb6db, lsl #16
00000000006396d8	movk	x9, #0xdb6d, lsl #32
00000000006396dc	movk	x9, #0x6db6, lsl #48
00000000006396e0	mul	x3, x8, x9
00000000006396e4	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000006396e8	mov	x0, x19
00000000006396ec	ldp	x29, x30, [sp, #0x10]
00000000006396f0	ldp	x20, x19, [sp], #0x20
00000000006396f4	ret
```

### `CDXString::operator=(CDXString&&)`

- **符号原名**：`__ZN9CDXStringaSEOS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000063a718	stp	x20, x19, [sp, #-0x20]!
000000000063a71c	stp	x29, x30, [sp, #0x10]
000000000063a720	add	x29, sp, #0x10
000000000063a724	mov	x20, x1
000000000063a728	mov	x19, x0
000000000063a72c	ldrsb	w8, [x0, #0x17]
000000000063a730	tbz	w8, #0x1f, 0x63a73c
000000000063a734	ldr	x0, [x19]
000000000063a738	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063a73c	ldr	q0, [x20]
000000000063a740	ldr	x8, [x20, #0x10]
000000000063a744	str	x8, [x19, #0x10]
000000000063a748	str	q0, [x19]
000000000063a74c	strb	wzr, [x20, #0x17]
000000000063a750	strb	wzr, [x20]
000000000063a754	add	x0, x19, #0x18
000000000063a758	add	x1, x20, #0x18
000000000063a75c	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE13__move_assignERS4_NS_17integral_constantIbLb1EEE
000000000063a760	mov	x0, x19
000000000063a764	ldp	x29, x30, [sp, #0x10]
000000000063a768	ldp	x20, x19, [sp], #0x20
000000000063a76c	ret
```

### `CDXString::CDXString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDXStringC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000640348	stp	x20, x19, [sp, #-0x20]!
000000000064034c	stp	x29, x30, [sp, #0x10]
0000000000640350	add	x29, sp, #0x10
0000000000640354	mov	x19, x0
0000000000640358	movi.2d	v0, #0000000000000000
000000000064035c	stp	q0, q0, [x0, #0x10]
0000000000640360	str	q0, [x0]
0000000000640364	bl	__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000640368	mov	x0, x19
000000000064036c	ldp	x29, x30, [sp, #0x10]
0000000000640370	ldp	x20, x19, [sp], #0x20
0000000000640374	ret
0000000000640378	mov	x20, x0
000000000064037c	ldr	x0, [x19, #0x18]
0000000000640380	cbz	x0, 0x64038c
0000000000640384	str	x0, [x19, #0x20]
0000000000640388	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064038c	mov	x0, x19
0000000000640390	bl	__ZN9CDXStringC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE.cold.1
0000000000640394	mov	x0, x20
0000000000640398	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXString::ClearOverflowStyles()`

- **符号原名**：`__ZN9CDXString19ClearOverflowStylesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000006404e8	ldp	x8, x9, [x0, #0x18]
00000000006404ec	cmp	x8, x9
00000000006404f0	b.eq	0x640538
00000000006404f4	sub	x9, x9, #0xe
00000000006404f8	mov	w10, #0xffff
00000000006404fc	ldrh	w11, [x9]
0000000000640500	cmp	x11, x10
0000000000640504	b.eq	0x640538
0000000000640508	ldrsb	w12, [x0, #0x17]
000000000064050c	tbnz	w12, #0x1f, 0x640518
0000000000640510	and	x12, x12, #0xff
0000000000640514	b	0x64051c
0000000000640518	ldr	x12, [x0, #0x8]
000000000064051c	cmp	x12, x11
0000000000640520	b.hi	0x640538
0000000000640524	str	x9, [x0, #0x20]
0000000000640528	sub	x11, x9, #0xe
000000000064052c	cmp	x9, x8
0000000000640530	mov	x9, x11
0000000000640534	b.ne	0x6404fc
0000000000640538	ret
```

### `CDXString::~CDXString()`

- **符号原名**：`__ZN9CDXStringD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000040bf84	stp	x20, x19, [sp, #-0x20]!
000000000040bf88	stp	x29, x30, [sp, #0x10]
000000000040bf8c	add	x29, sp, #0x10
000000000040bf90	mov	x19, x0
000000000040bf94	ldr	x0, [x0, #0x18]
000000000040bf98	cbz	x0, 0x40bfa4
000000000040bf9c	str	x0, [x19, #0x20]
000000000040bfa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000040bfa4	ldrsb	w8, [x19, #0x17]
000000000040bfa8	tbz	w8, #0x1f, 0x40bfb4
000000000040bfac	ldr	x0, [x19]
000000000040bfb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000040bfb4	mov	x0, x19
000000000040bfb8	ldp	x29, x30, [sp, #0x10]
000000000040bfbc	ldp	x20, x19, [sp], #0x20
000000000040bfc0	ret
```

### `CDXString::~CDXString()`

- **符号原名**：`__ZN9CDXStringD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000a6984	stp	x20, x19, [sp, #-0x20]!
00000000000a6988	stp	x29, x30, [sp, #0x10]
00000000000a698c	add	x29, sp, #0x10
00000000000a6990	mov	x19, x0
00000000000a6994	ldr	x0, [x0, #0x18]
00000000000a6998	cbz	x0, 0xa69a4
00000000000a699c	str	x0, [x19, #0x20]
00000000000a69a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a69a4	ldrsb	w8, [x19, #0x17]
00000000000a69a8	tbz	w8, #0x1f, 0xa69b4
00000000000a69ac	ldr	x0, [x19]
00000000000a69b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a69b4	mov	x0, x19
00000000000a69b8	ldp	x29, x30, [sp, #0x10]
00000000000a69bc	ldp	x20, x19, [sp], #0x20
00000000000a69c0	ret
```

### `CDXString::CDXDataSize() const`

- **符号原名**：`__ZNK9CDXString11CDXDataSizeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000640d90	ldp	x9, x8, [x0, #0x18]
0000000000640d94	ldrsb	w10, [x0, #0x17]
0000000000640d98	tbnz	w10, #0x1f, 0x640da4
0000000000640d9c	and	x10, x10, #0xff
0000000000640da0	b	0x640da8
0000000000640da4	ldr	x10, [x0, #0x8]
0000000000640da8	sub	x8, x8, x9
0000000000640dac	asr	x8, x8, #1
0000000000640db0	mov	x9, #0x4926
0000000000640db4	movk	x9, #0x2492, lsl #16
0000000000640db8	movk	x9, #0x9249, lsl #32
0000000000640dbc	movk	x9, #0x4924, lsl #48
0000000000640dc0	madd	x8, x8, x9, x10
0000000000640dc4	add	x0, x8, #0x2
0000000000640dc8	ret
```

### `CDXString::operator+=(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDXStringpLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000640c90	ldrb	w8, [x1, #0x17]
0000000000640c94	sxtb	w9, w8
0000000000640c98	ldp	x10, x11, [x1]
0000000000640c9c	cmp	w9, #0x0
0000000000640ca0	csel	x1, x10, x1, lt
0000000000640ca4	csel	x2, x11, x8, lt
0000000000640ca8	b	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
```

### `CDXString::CDXString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)`

- **符号原名**：`__ZN9CDXStringC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000888650	ldrsb	w8, [x0, #0x17]
0000000000888654	tbnz	w8, #0x1f, 0x88865c
0000000000888658	ret
000000000088865c	ldr	x0, [x0]
0000000000888660	b	0x889280 ; symbol stub for: __ZdlPv
```


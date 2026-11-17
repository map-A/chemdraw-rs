# 类反汇编规范：`GraphicPrimitive`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：23

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GraphicPrimitive::GraphicPrimitive(cs::RectTemplate<double> const&, GraphicPrimitive::PrimitiveOperation, int, GraphicPrimitive::PrimitiveType, double)` | 69 | Complex |
| `GraphicPrimitive::GraphicPrimitive(cs::RectTemplate<double> const&, GraphicPrimitive::PrimitiveOperation, int, GraphicPrimitive::PrimitiveType, double)` | 1 | Trivial/Inline |
| `GraphicPrimitive::GraphicPrimitive(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, GraphicPrimitive::PrimitiveOperation, int, GraphicPrimitive::PrimitiveType, bool)` | 70 | Complex |
| `GraphicPrimitive::GraphicPrimitive(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, GraphicPrimitive::PrimitiveOperation, int, GraphicPrimitive::PrimitiveType, bool)` | 1 | Trivial/Inline |
| `GraphicPrimitive::GraphicPrimitive(GraphicPrimitive::PrimitiveOperation)` | 58 | Complex |
| `GraphicPrimitive::GraphicPrimitive(GraphicPrimitive::PrimitiveOperation)` | 1 | Trivial/Inline |
| `GraphicPrimitive::GraphicPrimitive(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::RectTemplate<double> const&)` | 79 | Complex |
| `GraphicPrimitive::GraphicPrimitive(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::RectTemplate<double> const&)` | 1 | Trivial/Inline |
| `GraphicPrimitive::GraphicPrimitive(double)` | 59 | Complex |
| `GraphicPrimitive::GraphicPrimitive(double)` | 1 | Trivial/Inline |
| `GraphicPrimitive::GraphicPrimitive(StyledString<char> const&, cs::RectTemplate<double> const&)` | 64 | Complex |
| `GraphicPrimitive::GraphicPrimitive(StyledString<char> const&, cs::RectTemplate<double> const&)` | 1 | Trivial/Inline |
| `GraphicPrimitive::GraphicPrimitive(CDColor const&, GraphicPrimitive::PrimitiveOperation)` | 59 | Complex |
| `GraphicPrimitive::GraphicPrimitive(CDColor const&, GraphicPrimitive::PrimitiveOperation)` | 1 | Trivial/Inline |
| `GraphicPrimitive::GraphicPrimitive(DocScale const*)` | 56 | Complex |
| `GraphicPrimitive::GraphicPrimitive(DocScale const*)` | 1 | Trivial/Inline |
| `GraphicPrimitive::GraphicPrimitive(GraphicPrimitive const&)` | 83 | Complex |
| `GraphicPrimitive::GraphicPrimitive(GraphicPrimitive const&)` | 1 | Trivial/Inline |
| `GraphicPrimitive::GetRect() const` | 50 | Complex |
| `GraphicPrimitive::Equals(GraphicPrimitive const&) const` | 128 | Complex |
| `GraphicPrimitive::~GraphicPrimitive()` | 1 | Trivial/Inline |
| `GraphicPrimitive::~GraphicPrimitive()` | 5 | Medium |
| `GraphicPrimitive::~GraphicPrimitive()` | 21 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GraphicPrimitive::Equals(GraphicPrimitive const&) const`

- **符号原名**：`__ZNK16GraphicPrimitive6EqualsERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：128 行

```asm
00000000001b1df4	sub	sp, sp, #0x60
00000000001b1df8	stp	x20, x19, [sp, #0x40]
00000000001b1dfc	stp	x29, x30, [sp, #0x50]
00000000001b1e00	add	x29, sp, #0x50
00000000001b1e04	ldr	w8, [x0, #0x28]
00000000001b1e08	ldr	w9, [x1, #0x28]
00000000001b1e0c	cmp	w8, w9
00000000001b1e10	b.ne	0x1b1e5c
00000000001b1e14	mov	x19, x1
00000000001b1e18	mov	x20, x0
00000000001b1e1c	ldr	w8, [x0, #0x2c]
00000000001b1e20	ldr	w9, [x1, #0x2c]
00000000001b1e24	cmp	w8, w9
00000000001b1e28	b.ne	0x1b1e5c
00000000001b1e2c	ldr	w8, [x20, #0xc8]
00000000001b1e30	ldr	w9, [x19, #0xc8]
00000000001b1e34	cmp	w8, w9
00000000001b1e38	b.ne	0x1b1e5c
00000000001b1e3c	add	x0, x20, #0xb8
00000000001b1e40	add	x1, x19, #0xb8
00000000001b1e44	bl	__ZNK7CDColoreqERKS_
00000000001b1e48	cbz	w0, 0x1b1e60
00000000001b1e4c	ldr	d0, [x20, #0xd0]
00000000001b1e50	ldr	d1, [x19, #0xd0]
00000000001b1e54	fcmp	d0, d1
00000000001b1e58	b.eq	0x1b1e70
00000000001b1e5c	mov	w0, #0x0
00000000001b1e60	ldp	x29, x30, [sp, #0x50]
00000000001b1e64	ldp	x20, x19, [sp, #0x40]
00000000001b1e68	add	sp, sp, #0x60
00000000001b1e6c	ret
00000000001b1e70	ldr	w8, [x20, #0x28]
00000000001b1e74	cmp	w8, #0x6
00000000001b1e78	b.hi	0x1b1f18
00000000001b1e7c	mov	w9, #0x1
00000000001b1e80	lsl	w8, w9, w8
00000000001b1e84	tst	w8, #0x7
00000000001b1e88	b.ne	0x1b1ee8
00000000001b1e8c	tst	w8, #0x18
00000000001b1e90	b.eq	0x1b1f38
00000000001b1e94	ldp	x8, x9, [x20, #0x30]
00000000001b1e98	cmp	x8, x9
00000000001b1e9c	b.eq	0x1b1f18
00000000001b1ea0	ldr	x10, [x19, #0x30]
00000000001b1ea4	ldr	d0, [x8]
00000000001b1ea8	ldr	d1, [x10]
00000000001b1eac	fcmp	d0, d1
00000000001b1eb0	b.ne	0x1b1e5c
00000000001b1eb4	ldr	d0, [x8, #0x8]
00000000001b1eb8	ldr	d1, [x10, #0x8]
00000000001b1ebc	fcmp	d0, d1
00000000001b1ec0	b.ne	0x1b1e5c
00000000001b1ec4	ldr	d0, [x8, #0x10]
00000000001b1ec8	ldr	d1, [x10, #0x10]
00000000001b1ecc	fcmp	d0, d1
00000000001b1ed0	b.ne	0x1b1e5c
00000000001b1ed4	add	x8, x8, #0x18
00000000001b1ed8	add	x10, x10, #0x18
00000000001b1edc	cmp	x8, x9
00000000001b1ee0	b.ne	0x1b1ea4
00000000001b1ee4	b	0x1b1f18
00000000001b1ee8	add	x8, sp, #0x20
00000000001b1eec	mov	x0, x20
00000000001b1ef0	bl	__ZNK16GraphicPrimitive7GetRectEv
00000000001b1ef4	mov	x8, sp
00000000001b1ef8	mov	x0, x19
00000000001b1efc	bl	__ZNK16GraphicPrimitive7GetRectEv
00000000001b1f00	adrp	x8, 983 ; 0x588000
00000000001b1f04	ldr	d0, [x8, #0x3a0]
00000000001b1f08	add	x0, sp, #0x20
00000000001b1f0c	mov	x1, sp
00000000001b1f10	bl	__ZNK2cs12RectTemplateIdE7IsEqualERKS1_d
00000000001b1f14	tbz	w0, #0x0, 0x1b1e5c
00000000001b1f18	ldr	w8, [x20, #0x2c]
00000000001b1f1c	cmp	w8, #0x7
00000000001b1f20	b.ne	0x1b1fcc
00000000001b1f24	ldr	d0, [x20, #0x98]
00000000001b1f28	ldr	d1, [x19, #0x98]
00000000001b1f2c	fcmp	d0, d1
00000000001b1f30	cset	w0, eq
00000000001b1f34	b	0x1b1e60
00000000001b1f38	mov	w0, #0x0
00000000001b1f3c	ldr	d0, [x20, #0x98]
00000000001b1f40	ldr	d1, [x19, #0x98]
00000000001b1f44	fcmp	d0, d1
00000000001b1f48	b.ne	0x1b1e60
00000000001b1f4c	ldr	d0, [x20, #0xa0]
00000000001b1f50	ldr	d1, [x19, #0xa0]
00000000001b1f54	fcmp	d0, d1
00000000001b1f58	b.ne	0x1b1e60
00000000001b1f5c	ldrb	w8, [x20, #0x5f]
00000000001b1f60	sxtb	w9, w8
00000000001b1f64	ldr	x10, [x20, #0x50]
00000000001b1f68	cmp	w9, #0x0
00000000001b1f6c	csel	x2, x10, x8, lt
00000000001b1f70	ldrb	w9, [x19, #0x5f]
00000000001b1f74	sxtb	w10, w9
00000000001b1f78	ldr	x11, [x19, #0x50]
00000000001b1f7c	cmp	w10, #0x0
00000000001b1f80	csel	x9, x11, x9, lt
00000000001b1f84	cmp	x2, x9
00000000001b1f88	b.ne	0x1b1e5c
00000000001b1f8c	add	x9, x20, #0x48
00000000001b1f90	mov	x11, x19
00000000001b1f94	ldr	x12, [x11, #0x48]!
00000000001b1f98	cmp	w10, #0x0
00000000001b1f9c	csel	x1, x12, x11, lt
00000000001b1fa0	tbnz	w8, #0x7, 0x1b1fd4
00000000001b1fa4	cbz	x2, 0x1b1fe0
00000000001b1fa8	ldrb	w10, [x9]
00000000001b1fac	ldrb	w11, [x1]
00000000001b1fb0	cmp	w10, w11
00000000001b1fb4	b.ne	0x1b1e5c
00000000001b1fb8	add	x9, x9, #0x1
00000000001b1fbc	add	x1, x1, #0x1
00000000001b1fc0	subs	x8, x8, #0x1
00000000001b1fc4	b.ne	0x1b1fa8
00000000001b1fc8	b	0x1b1fe0
00000000001b1fcc	mov	w0, #0x1
00000000001b1fd0	b	0x1b1e60
00000000001b1fd4	ldr	x0, [x9]
00000000001b1fd8	bl	0x575e84 ; symbol stub for: _memcmp
00000000001b1fdc	cbnz	w0, 0x1b1e5c
00000000001b1fe0	add	x0, x20, #0x60
00000000001b1fe4	add	x1, x19, #0x60
00000000001b1fe8	bl	__ZNK12StyledStringIcEeqERKS0_
00000000001b1fec	cbz	w0, 0x1b1e60
00000000001b1ff0	b	0x1b1f18
```

### `GraphicPrimitive::GraphicPrimitive(GraphicPrimitive const&)`

- **符号原名**：`__ZN16GraphicPrimitiveC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000001b1bdc	stp	x24, x23, [sp, #-0x40]!
00000000001b1be0	stp	x22, x21, [sp, #0x10]
00000000001b1be4	stp	x20, x19, [sp, #0x20]
00000000001b1be8	stp	x29, x30, [sp, #0x30]
00000000001b1bec	add	x29, sp, #0x30
00000000001b1bf0	mov	x21, x1
00000000001b1bf4	mov	x19, x0
00000000001b1bf8	adrp	x8, 1242 ; 0x68b000
00000000001b1bfc	add	x8, x8, #0x270
00000000001b1c00	add	x8, x8, #0x10
00000000001b1c04	mov	x20, x0
00000000001b1c08	str	x8, [x20], #0x18
00000000001b1c0c	add	x0, x0, #0x8
00000000001b1c10	bl	__ZN7CDColorC1Ev
00000000001b1c14	mov	x0, x20
00000000001b1c18	bl	__ZN7CDColorC1Ev
00000000001b1c1c	ldr	d0, [x21, #0x28]
00000000001b1c20	mov	x20, x19
00000000001b1c24	str	xzr, [x20, #0x30]!
00000000001b1c28	stur	d0, [x20, #-0x8]
00000000001b1c2c	stp	xzr, xzr, [x20, #0x8]
00000000001b1c30	ldp	x1, x2, [x21, #0x30]
00000000001b1c34	sub	x8, x2, x1
00000000001b1c38	asr	x8, x8, #3
00000000001b1c3c	mov	x9, #-0x5555555555555556
00000000001b1c40	movk	x9, #0xaaab
00000000001b1c44	mul	x3, x8, x9
00000000001b1c48	mov	x0, x20
00000000001b1c4c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000001b1c50	add	x22, x20, #0x18
00000000001b1c54	ldrsb	w8, [x21, #0x5f]
00000000001b1c58	tbnz	w8, #0x1f, 0x1b1c74
00000000001b1c5c	add	x8, x21, #0x48
00000000001b1c60	ldr	q0, [x8]
00000000001b1c64	ldr	x8, [x8, #0x10]
00000000001b1c68	str	x8, [x22, #0x10]
00000000001b1c6c	str	q0, [x22]
00000000001b1c70	b	0x1b1c80
00000000001b1c74	ldp	x1, x2, [x21, #0x48]
00000000001b1c78	mov	x0, x22
00000000001b1c7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001b1c80	add	x23, x19, #0x60
00000000001b1c84	add	x1, x21, #0x60
00000000001b1c88	mov	x0, x23
00000000001b1c8c	bl	__ZN12StyledStringIcEC2ERKS0_
00000000001b1c90	add	x0, x19, #0xb8
00000000001b1c94	add	x1, x21, #0xb8
00000000001b1c98	bl	__ZN7CDColorC1ERKS_
00000000001b1c9c	ldr	w8, [x21, #0xc8]
00000000001b1ca0	str	w8, [x19, #0xc8]
00000000001b1ca4	ldr	d0, [x21, #0xd0]
00000000001b1ca8	str	d0, [x19, #0xd0]
00000000001b1cac	ldrb	w8, [x21, #0xd8]
00000000001b1cb0	strb	w8, [x19, #0xd8]
00000000001b1cb4	ldr	x8, [x21, #0xe0]
00000000001b1cb8	str	x8, [x19, #0xe0]
00000000001b1cbc	ldur	q0, [x21, #0x98]
00000000001b1cc0	ldur	q1, [x21, #0xa8]
00000000001b1cc4	stur	q1, [x19, #0xa8]
00000000001b1cc8	stur	q0, [x19, #0x98]
00000000001b1ccc	mov	x0, x19
00000000001b1cd0	ldp	x29, x30, [sp, #0x30]
00000000001b1cd4	ldp	x20, x19, [sp, #0x20]
00000000001b1cd8	ldp	x22, x21, [sp, #0x10]
00000000001b1cdc	ldp	x24, x23, [sp], #0x40
00000000001b1ce0	ret
00000000001b1ce4	mov	x21, x0
00000000001b1ce8	b	0x1b1d10
00000000001b1cec	mov	x21, x0
00000000001b1cf0	mov	x0, x23
00000000001b1cf4	bl	__ZN12StyledStringIcED2Ev
00000000001b1cf8	b	0x1b1d00
00000000001b1cfc	mov	x21, x0
00000000001b1d00	ldrsb	w8, [x19, #0x5f]
00000000001b1d04	tbz	w8, #0x1f, 0x1b1d10
00000000001b1d08	ldr	x0, [x22]
00000000001b1d0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b1d10	ldr	x0, [x20]
00000000001b1d14	cbz	x0, 0x1b1d20
00000000001b1d18	str	x0, [x19, #0x38]
00000000001b1d1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b1d20	mov	x0, x21
00000000001b1d24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GraphicPrimitive::GraphicPrimitive(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN16GraphicPrimitiveC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
00000000001b16d4	stp	x24, x23, [sp, #-0x40]!
00000000001b16d8	stp	x22, x21, [sp, #0x10]
00000000001b16dc	stp	x20, x19, [sp, #0x20]
00000000001b16e0	stp	x29, x30, [sp, #0x30]
00000000001b16e4	add	x29, sp, #0x30
00000000001b16e8	mov	x20, x2
00000000001b16ec	mov	x22, x1
00000000001b16f0	mov	x19, x0
00000000001b16f4	adrp	x8, 1242 ; 0x68b000
00000000001b16f8	add	x8, x8, #0x270
00000000001b16fc	add	x8, x8, #0x10
00000000001b1700	mov	x21, x0
00000000001b1704	str	x8, [x21], #0x18
00000000001b1708	add	x0, x0, #0x8
00000000001b170c	bl	__ZN7CDColorC1Ev
00000000001b1710	mov	x0, x21
00000000001b1714	bl	__ZN7CDColorC1Ev
00000000001b1718	mov	x23, x19
00000000001b171c	str	xzr, [x23, #0x30]!
00000000001b1720	adrp	x8, 990 ; 0x58f000
00000000001b1724	ldr	d0, [x8, #0x868]
00000000001b1728	stur	d0, [x23, #-0x8]
00000000001b172c	stp	xzr, xzr, [x23, #0x8]
00000000001b1730	add	x21, x23, #0x18
00000000001b1734	ldrsb	w8, [x22, #0x17]
00000000001b1738	tbnz	w8, #0x1f, 0x1b1750
00000000001b173c	ldr	q0, [x22]
00000000001b1740	ldr	x8, [x22, #0x10]
00000000001b1744	str	x8, [x21, #0x10]
00000000001b1748	str	q0, [x21]
00000000001b174c	b	0x1b175c
00000000001b1750	ldp	x1, x2, [x22]
00000000001b1754	mov	x0, x21
00000000001b1758	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001b175c	adrp	x8, 1237 ; 0x686000
00000000001b1760	add	x8, x8, #0x198
00000000001b1764	add	x8, x8, #0x10
00000000001b1768	mov	x22, x19
00000000001b176c	str	x8, [x22, #0x60]!
00000000001b1770	movi.2d	v0, #0000000000000000
00000000001b1774	stur	q0, [x22, #0x8]
00000000001b1778	stur	q0, [x22, #0x18]
00000000001b177c	stur	q0, [x22, #0x28]
00000000001b1780	add	x0, x22, #0x58
00000000001b1784	bl	__ZN7CDColorC1Ev
00000000001b1788	str	wzr, [x19, #0xc8]
00000000001b178c	str	xzr, [x19, #0xd0]
00000000001b1790	mov	w8, #0x1
00000000001b1794	strb	w8, [x19, #0xd8]
00000000001b1798	str	xzr, [x19, #0xe0]
00000000001b179c	ldr	d0, [x20, #0x8]
00000000001b17a0	str	d0, [x19, #0x98]
00000000001b17a4	ldr	d0, [x20]
00000000001b17a8	str	d0, [x19, #0xa0]
00000000001b17ac	ldr	d0, [x20, #0x18]
00000000001b17b0	str	d0, [x19, #0xa8]
00000000001b17b4	ldr	d0, [x20, #0x10]
00000000001b17b8	str	d0, [x19, #0xb0]
00000000001b17bc	mov	x0, x19
00000000001b17c0	ldp	x29, x30, [sp, #0x30]
00000000001b17c4	ldp	x20, x19, [sp, #0x20]
00000000001b17c8	ldp	x22, x21, [sp, #0x10]
00000000001b17cc	ldp	x24, x23, [sp], #0x40
00000000001b17d0	ret
00000000001b17d4	mov	x20, x0
00000000001b17d8	b	0x1b17f8
00000000001b17dc	mov	x20, x0
00000000001b17e0	mov	x0, x22
00000000001b17e4	bl	__ZN12StyledStringIcED2Ev
00000000001b17e8	ldrsb	w8, [x19, #0x5f]
00000000001b17ec	tbz	w8, #0x1f, 0x1b17f8
00000000001b17f0	ldr	x0, [x21]
00000000001b17f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b17f8	ldr	x0, [x23]
00000000001b17fc	cbz	x0, 0x1b1808
00000000001b1800	str	x0, [x19, #0x38]
00000000001b1804	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b1808	mov	x0, x20
00000000001b180c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GraphicPrimitive::GraphicPrimitive(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, GraphicPrimitive::PrimitiveOperation, int, GraphicPrimitive::PrimitiveType, bool)`

- **符号原名**：`__ZN16GraphicPrimitiveC2ERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001b14cc	stp	x24, x23, [sp, #-0x40]!
00000000001b14d0	stp	x22, x21, [sp, #0x10]
00000000001b14d4	stp	x20, x19, [sp, #0x20]
00000000001b14d8	stp	x29, x30, [sp, #0x30]
00000000001b14dc	add	x29, sp, #0x30
00000000001b14e0	mov	x20, x5
00000000001b14e4	mov	x22, x4
00000000001b14e8	mov	x21, x3
00000000001b14ec	mov	x23, x2
00000000001b14f0	mov	x24, x1
00000000001b14f4	mov	x19, x0
00000000001b14f8	adrp	x8, 1242 ; 0x68b000
00000000001b14fc	add	x8, x8, #0x270
00000000001b1500	add	x8, x8, #0x10
00000000001b1504	str	x8, [x0], #0x8
00000000001b1508	bl	__ZN7CDColorC1Ev
00000000001b150c	add	x0, x19, #0x18
00000000001b1510	bl	__ZN7CDColorC1Ev
00000000001b1514	stp	w22, w23, [x19, #0x28]
00000000001b1518	mov	x22, x19
00000000001b151c	str	xzr, [x22, #0x30]!
00000000001b1520	stp	xzr, xzr, [x19, #0x38]
00000000001b1524	ldp	x1, x2, [x24]
00000000001b1528	sub	x8, x2, x1
00000000001b152c	asr	x8, x8, #3
00000000001b1530	mov	x9, #-0x5555555555555556
00000000001b1534	movk	x9, #0xaaab
00000000001b1538	mul	x3, x8, x9
00000000001b153c	mov	x0, x22
00000000001b1540	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000001b1544	adrp	x8, 1237 ; 0x686000
00000000001b1548	add	x8, x8, #0x198
00000000001b154c	add	x8, x8, #0x10
00000000001b1550	mov	x23, x19
00000000001b1554	str	x8, [x23, #0x60]!
00000000001b1558	mov	x24, x23
00000000001b155c	str	xzr, [x24, #-0x18]!
00000000001b1560	stp	xzr, xzr, [x23, #-0x10]
00000000001b1564	movi.2d	v0, #0000000000000000
00000000001b1568	stur	q0, [x23, #0x8]
00000000001b156c	stur	q0, [x23, #0x18]
00000000001b1570	stur	q0, [x23, #0x28]
00000000001b1574	add	x0, x23, #0x58
00000000001b1578	bl	__ZN7CDColorC1Ev
00000000001b157c	str	w21, [x19, #0xc8]
00000000001b1580	str	xzr, [x19, #0xd0]
00000000001b1584	strb	w20, [x19, #0xd8]
00000000001b1588	str	xzr, [x19, #0xe0]
00000000001b158c	movi.2d	v0, #0000000000000000
00000000001b1590	stur	q0, [x19, #0x98]
00000000001b1594	stur	q0, [x19, #0xa8]
00000000001b1598	mov	x0, x19
00000000001b159c	ldp	x29, x30, [sp, #0x30]
00000000001b15a0	ldp	x20, x19, [sp, #0x20]
00000000001b15a4	ldp	x22, x21, [sp, #0x10]
00000000001b15a8	ldp	x24, x23, [sp], #0x40
00000000001b15ac	ret
00000000001b15b0	mov	x20, x0
00000000001b15b4	mov	x0, x23
00000000001b15b8	bl	__ZN12StyledStringIcED2Ev
00000000001b15bc	ldrsb	w8, [x19, #0x5f]
00000000001b15c0	tbz	w8, #0x1f, 0x1b15cc
00000000001b15c4	ldr	x0, [x24]
00000000001b15c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b15cc	ldr	x0, [x22]
00000000001b15d0	cbz	x0, 0x1b15dc
00000000001b15d4	str	x0, [x19, #0x38]
00000000001b15d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b15dc	mov	x0, x20
00000000001b15e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GraphicPrimitive::GraphicPrimitive(cs::RectTemplate<double> const&, GraphicPrimitive::PrimitiveOperation, int, GraphicPrimitive::PrimitiveType, double)`

- **符号原名**：`__ZN16GraphicPrimitiveC2ERKN2cs12RectTemplateIdEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
00000000001b13b4	stp	d9, d8, [sp, #-0x50]!
00000000001b13b8	stp	x24, x23, [sp, #0x10]
00000000001b13bc	stp	x22, x21, [sp, #0x20]
00000000001b13c0	stp	x20, x19, [sp, #0x30]
00000000001b13c4	stp	x29, x30, [sp, #0x40]
00000000001b13c8	add	x29, sp, #0x40
00000000001b13cc	fmov	d8, d0
00000000001b13d0	mov	x23, x4
00000000001b13d4	mov	x21, x3
00000000001b13d8	mov	x24, x2
00000000001b13dc	mov	x20, x1
00000000001b13e0	mov	x19, x0
00000000001b13e4	adrp	x8, 1242 ; 0x68b000
00000000001b13e8	add	x8, x8, #0x270
00000000001b13ec	add	x8, x8, #0x10
00000000001b13f0	mov	x22, x0
00000000001b13f4	str	x8, [x22], #0x18
00000000001b13f8	add	x0, x0, #0x8
00000000001b13fc	bl	__ZN7CDColorC1Ev
00000000001b1400	mov	x0, x22
00000000001b1404	bl	__ZN7CDColorC1Ev
00000000001b1408	adrp	x8, 1237 ; 0x686000
00000000001b140c	add	x8, x8, #0x198
00000000001b1410	add	x8, x8, #0x10
00000000001b1414	mov	x22, x19
00000000001b1418	str	x8, [x22, #0x60]!
00000000001b141c	stp	w23, w24, [x22, #-0x38]
00000000001b1420	movi.2d	v0, #0000000000000000
00000000001b1424	mov	x23, x22
00000000001b1428	str	q0, [x23, #-0x30]!
00000000001b142c	stp	q0, q0, [x22, #-0x20]
00000000001b1430	stur	q0, [x22, #0x8]
00000000001b1434	stur	q0, [x22, #0x18]
00000000001b1438	stur	q0, [x22, #0x28]
00000000001b143c	add	x0, x22, #0x58
00000000001b1440	bl	__ZN7CDColorC1Ev
00000000001b1444	str	w21, [x19, #0xc8]
00000000001b1448	str	d8, [x19, #0xd0]
00000000001b144c	mov	w8, #0x1
00000000001b1450	strb	w8, [x19, #0xd8]
00000000001b1454	str	xzr, [x19, #0xe0]
00000000001b1458	ldr	d0, [x20]
00000000001b145c	str	d0, [x19, #0x98]
00000000001b1460	ldr	d0, [x20, #0x8]
00000000001b1464	str	d0, [x19, #0xa0]
00000000001b1468	ldr	d0, [x20, #0x10]
00000000001b146c	str	d0, [x19, #0xa8]
00000000001b1470	ldr	d0, [x20, #0x18]
00000000001b1474	str	d0, [x19, #0xb0]
00000000001b1478	mov	x0, x19
00000000001b147c	ldp	x29, x30, [sp, #0x40]
00000000001b1480	ldp	x20, x19, [sp, #0x30]
00000000001b1484	ldp	x22, x21, [sp, #0x20]
00000000001b1488	ldp	x24, x23, [sp, #0x10]
00000000001b148c	ldp	d9, d8, [sp], #0x50
00000000001b1490	ret
00000000001b1494	mov	x20, x0
00000000001b1498	mov	x0, x22
00000000001b149c	bl	__ZN12StyledStringIcED2Ev
00000000001b14a0	ldrsb	w8, [x19, #0x5f]
00000000001b14a4	tbz	w8, #0x1f, 0x1b14b0
00000000001b14a8	ldr	x0, [x19, #0x48]
00000000001b14ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b14b0	ldr	x0, [x23]
00000000001b14b4	cbz	x0, 0x1b14c0
00000000001b14b8	str	x0, [x19, #0x38]
00000000001b14bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b14c0	mov	x0, x20
00000000001b14c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GraphicPrimitive::GraphicPrimitive(StyledString<char> const&, cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN16GraphicPrimitiveC2ERK12StyledStringIcERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000001b1904	stp	x24, x23, [sp, #-0x40]!
00000000001b1908	stp	x22, x21, [sp, #0x10]
00000000001b190c	stp	x20, x19, [sp, #0x20]
00000000001b1910	stp	x29, x30, [sp, #0x30]
00000000001b1914	add	x29, sp, #0x30
00000000001b1918	mov	x20, x2
00000000001b191c	mov	x22, x1
00000000001b1920	mov	x19, x0
00000000001b1924	adrp	x8, 1242 ; 0x68b000
00000000001b1928	add	x8, x8, #0x270
00000000001b192c	add	x8, x8, #0x10
00000000001b1930	mov	x21, x0
00000000001b1934	str	x8, [x21], #0x18
00000000001b1938	add	x0, x0, #0x8
00000000001b193c	bl	__ZN7CDColorC1Ev
00000000001b1940	mov	x0, x21
00000000001b1944	bl	__ZN7CDColorC1Ev
00000000001b1948	adrp	x8, 990 ; 0x58f000
00000000001b194c	ldr	d0, [x8, #0x878]
00000000001b1950	movi.2d	v1, #0000000000000000
00000000001b1954	mov	x23, x19
00000000001b1958	str	q1, [x23, #0x30]!
00000000001b195c	stur	d0, [x23, #-0x8]
00000000001b1960	add	x21, x23, #0x30
00000000001b1964	stp	q1, q1, [x23, #0x10]
00000000001b1968	mov	x0, x21
00000000001b196c	mov	x1, x22
00000000001b1970	bl	__ZN12StyledStringIcEC2ERKS0_
00000000001b1974	add	x0, x19, #0xb8
00000000001b1978	bl	__ZN7CDColorC1Ev
00000000001b197c	str	wzr, [x19, #0xc8]
00000000001b1980	str	xzr, [x19, #0xd0]
00000000001b1984	mov	w8, #0x1
00000000001b1988	strb	w8, [x19, #0xd8]
00000000001b198c	str	xzr, [x19, #0xe0]
00000000001b1990	ldr	d0, [x20, #0x8]
00000000001b1994	str	d0, [x19, #0x98]
00000000001b1998	ldr	d0, [x20]
00000000001b199c	str	d0, [x19, #0xa0]
00000000001b19a0	ldr	d0, [x20, #0x18]
00000000001b19a4	str	d0, [x19, #0xa8]
00000000001b19a8	ldr	d0, [x20, #0x10]
00000000001b19ac	str	d0, [x19, #0xb0]
00000000001b19b0	mov	x0, x19
00000000001b19b4	ldp	x29, x30, [sp, #0x30]
00000000001b19b8	ldp	x20, x19, [sp, #0x20]
00000000001b19bc	ldp	x22, x21, [sp, #0x10]
00000000001b19c0	ldp	x24, x23, [sp], #0x40
00000000001b19c4	ret
00000000001b19c8	mov	x20, x0
00000000001b19cc	mov	x0, x21
00000000001b19d0	bl	__ZN12StyledStringIcED2Ev
00000000001b19d4	b	0x1b19dc
00000000001b19d8	mov	x20, x0
00000000001b19dc	ldrsb	w8, [x19, #0x5f]
00000000001b19e0	tbz	w8, #0x1f, 0x1b19ec
00000000001b19e4	ldr	x0, [x19, #0x48]
00000000001b19e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b19ec	ldr	x0, [x23]
00000000001b19f0	cbz	x0, 0x1b19fc
00000000001b19f4	str	x0, [x19, #0x38]
00000000001b19f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b19fc	mov	x0, x20
00000000001b1a00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GraphicPrimitive::GraphicPrimitive(double)`

- **符号原名**：`__ZN16GraphicPrimitiveC2Ed`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001b1814	stp	d9, d8, [sp, #-0x40]!
00000000001b1818	stp	x22, x21, [sp, #0x10]
00000000001b181c	stp	x20, x19, [sp, #0x20]
00000000001b1820	stp	x29, x30, [sp, #0x30]
00000000001b1824	add	x29, sp, #0x30
00000000001b1828	fmov	d8, d0
00000000001b182c	mov	x19, x0
00000000001b1830	adrp	x8, 1242 ; 0x68b000
00000000001b1834	add	x8, x8, #0x270
00000000001b1838	add	x8, x8, #0x10
00000000001b183c	mov	x20, x0
00000000001b1840	str	x8, [x20], #0x18
00000000001b1844	add	x0, x0, #0x8
00000000001b1848	bl	__ZN7CDColorC1Ev
00000000001b184c	mov	x0, x20
00000000001b1850	bl	__ZN7CDColorC1Ev
00000000001b1854	adrp	x8, 1237 ; 0x686000
00000000001b1858	add	x8, x8, #0x198
00000000001b185c	add	x8, x8, #0x10
00000000001b1860	mov	x20, x19
00000000001b1864	str	x8, [x20, #0x60]!
00000000001b1868	adrp	x8, 990 ; 0x58f000
00000000001b186c	ldr	d0, [x8, #0x870]
00000000001b1870	stur	d0, [x20, #-0x38]
00000000001b1874	movi.2d	v0, #0000000000000000
00000000001b1878	mov	x21, x20
00000000001b187c	str	q0, [x21, #-0x30]!
00000000001b1880	stp	q0, q0, [x20, #-0x20]
00000000001b1884	stur	q0, [x20, #0x8]
00000000001b1888	stur	q0, [x20, #0x18]
00000000001b188c	stur	q0, [x20, #0x28]
00000000001b1890	add	x0, x20, #0x58
00000000001b1894	bl	__ZN7CDColorC1Ev
00000000001b1898	str	wzr, [x19, #0xc8]
00000000001b189c	str	xzr, [x19, #0xd0]
00000000001b18a0	mov	w8, #0x1
00000000001b18a4	strb	w8, [x19, #0xd8]
00000000001b18a8	str	xzr, [x19, #0xe0]
00000000001b18ac	str	d8, [x19, #0x98]
00000000001b18b0	mov	x0, x19
00000000001b18b4	ldp	x29, x30, [sp, #0x30]
00000000001b18b8	ldp	x20, x19, [sp, #0x20]
00000000001b18bc	ldp	x22, x21, [sp, #0x10]
00000000001b18c0	ldp	d9, d8, [sp], #0x40
00000000001b18c4	ret
00000000001b18c8	mov	x8, x20
00000000001b18cc	mov	x20, x0
00000000001b18d0	mov	x0, x8
00000000001b18d4	bl	__ZN12StyledStringIcED2Ev
00000000001b18d8	ldrsb	w8, [x19, #0x5f]
00000000001b18dc	tbz	w8, #0x1f, 0x1b18e8
00000000001b18e0	ldr	x0, [x19, #0x48]
00000000001b18e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b18e8	ldr	x0, [x21]
00000000001b18ec	cbz	x0, 0x1b18f8
00000000001b18f0	str	x0, [x19, #0x38]
00000000001b18f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b18f8	mov	x0, x20
00000000001b18fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GraphicPrimitive::GraphicPrimitive(CDColor const&, GraphicPrimitive::PrimitiveOperation)`

- **符号原名**：`__ZN16GraphicPrimitiveC2ERK7CDColorNS_18PrimitiveOperationE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001b1a08	stp	x22, x21, [sp, #-0x30]!
00000000001b1a0c	stp	x20, x19, [sp, #0x10]
00000000001b1a10	stp	x29, x30, [sp, #0x20]
00000000001b1a14	add	x29, sp, #0x20
00000000001b1a18	mov	x21, x2
00000000001b1a1c	mov	x22, x1
00000000001b1a20	mov	x19, x0
00000000001b1a24	adrp	x8, 1242 ; 0x68b000
00000000001b1a28	add	x8, x8, #0x270
00000000001b1a2c	add	x8, x8, #0x10
00000000001b1a30	mov	x20, x0
00000000001b1a34	str	x8, [x20], #0x18
00000000001b1a38	add	x0, x0, #0x8
00000000001b1a3c	bl	__ZN7CDColorC1Ev
00000000001b1a40	mov	x0, x20
00000000001b1a44	bl	__ZN7CDColorC1Ev
00000000001b1a48	adrp	x8, 1237 ; 0x686000
00000000001b1a4c	add	x8, x8, #0x198
00000000001b1a50	add	x8, x8, #0x10
00000000001b1a54	mov	x20, x19
00000000001b1a58	str	x8, [x20, #0x60]!
00000000001b1a5c	mov	w8, #0x7
00000000001b1a60	stp	w8, w21, [x20, #-0x38]
00000000001b1a64	movi.2d	v0, #0000000000000000
00000000001b1a68	mov	x21, x20
00000000001b1a6c	str	q0, [x21, #-0x30]!
00000000001b1a70	stp	q0, q0, [x20, #-0x20]
00000000001b1a74	stur	q0, [x20, #0x8]
00000000001b1a78	stur	q0, [x20, #0x18]
00000000001b1a7c	stur	q0, [x20, #0x28]
00000000001b1a80	add	x0, x20, #0x58
00000000001b1a84	mov	x1, x22
00000000001b1a88	bl	__ZN7CDColorC1ERKS_
00000000001b1a8c	str	wzr, [x19, #0xc8]
00000000001b1a90	str	xzr, [x19, #0xd0]
00000000001b1a94	strb	wzr, [x19, #0xd8]
00000000001b1a98	str	xzr, [x19, #0xe0]
00000000001b1a9c	movi.2d	v0, #0000000000000000
00000000001b1aa0	stur	q0, [x19, #0x98]
00000000001b1aa4	stur	q0, [x19, #0xa8]
00000000001b1aa8	mov	x0, x19
00000000001b1aac	ldp	x29, x30, [sp, #0x20]
00000000001b1ab0	ldp	x20, x19, [sp, #0x10]
00000000001b1ab4	ldp	x22, x21, [sp], #0x30
00000000001b1ab8	ret
00000000001b1abc	mov	x8, x20
00000000001b1ac0	mov	x20, x0
00000000001b1ac4	mov	x0, x8
00000000001b1ac8	bl	__ZN12StyledStringIcED2Ev
00000000001b1acc	ldrsb	w8, [x19, #0x5f]
00000000001b1ad0	tbz	w8, #0x1f, 0x1b1adc
00000000001b1ad4	ldr	x0, [x19, #0x48]
00000000001b1ad8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b1adc	ldr	x0, [x21]
00000000001b1ae0	cbz	x0, 0x1b1aec
00000000001b1ae4	str	x0, [x19, #0x38]
00000000001b1ae8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b1aec	mov	x0, x20
00000000001b1af0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GraphicPrimitive::GraphicPrimitive(GraphicPrimitive::PrimitiveOperation)`

- **符号原名**：`__ZN16GraphicPrimitiveC2ENS_18PrimitiveOperationE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000001b15e8	stp	x22, x21, [sp, #-0x30]!
00000000001b15ec	stp	x20, x19, [sp, #0x10]
00000000001b15f0	stp	x29, x30, [sp, #0x20]
00000000001b15f4	add	x29, sp, #0x20
00000000001b15f8	mov	x21, x1
00000000001b15fc	mov	x19, x0
00000000001b1600	adrp	x8, 1242 ; 0x68b000
00000000001b1604	add	x8, x8, #0x270
00000000001b1608	add	x8, x8, #0x10
00000000001b160c	mov	x20, x0
00000000001b1610	str	x8, [x20], #0x18
00000000001b1614	add	x0, x0, #0x8
00000000001b1618	bl	__ZN7CDColorC1Ev
00000000001b161c	mov	x0, x20
00000000001b1620	bl	__ZN7CDColorC1Ev
00000000001b1624	adrp	x8, 1237 ; 0x686000
00000000001b1628	add	x8, x8, #0x198
00000000001b162c	add	x8, x8, #0x10
00000000001b1630	mov	x20, x19
00000000001b1634	str	x8, [x20, #0x60]!
00000000001b1638	mov	w8, #0x8
00000000001b163c	stp	w8, w21, [x20, #-0x38]
00000000001b1640	movi.2d	v0, #0000000000000000
00000000001b1644	mov	x21, x20
00000000001b1648	str	q0, [x21, #-0x30]!
00000000001b164c	stp	q0, q0, [x20, #-0x20]
00000000001b1650	stur	q0, [x20, #0x8]
00000000001b1654	stur	q0, [x20, #0x18]
00000000001b1658	stur	q0, [x20, #0x28]
00000000001b165c	add	x0, x20, #0x58
00000000001b1660	bl	__ZN7CDColorC1Ev
00000000001b1664	str	wzr, [x19, #0xc8]
00000000001b1668	str	xzr, [x19, #0xd0]
00000000001b166c	mov	w8, #0x1
00000000001b1670	strb	w8, [x19, #0xd8]
00000000001b1674	str	xzr, [x19, #0xe0]
00000000001b1678	movi.2d	v0, #0000000000000000
00000000001b167c	stur	q0, [x19, #0x98]
00000000001b1680	stur	q0, [x19, #0xa8]
00000000001b1684	mov	x0, x19
00000000001b1688	ldp	x29, x30, [sp, #0x20]
00000000001b168c	ldp	x20, x19, [sp, #0x10]
00000000001b1690	ldp	x22, x21, [sp], #0x30
00000000001b1694	ret
00000000001b1698	mov	x8, x20
00000000001b169c	mov	x20, x0
00000000001b16a0	mov	x0, x8
00000000001b16a4	bl	__ZN12StyledStringIcED2Ev
00000000001b16a8	ldrsb	w8, [x19, #0x5f]
00000000001b16ac	tbz	w8, #0x1f, 0x1b16b8
00000000001b16b0	ldr	x0, [x19, #0x48]
00000000001b16b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b16b8	ldr	x0, [x21]
00000000001b16bc	cbz	x0, 0x1b16c8
00000000001b16c0	str	x0, [x19, #0x38]
00000000001b16c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b16c8	mov	x0, x20
00000000001b16cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GraphicPrimitive::GraphicPrimitive(DocScale const*)`

- **符号原名**：`__ZN16GraphicPrimitiveC2EPK8DocScale`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000001b1af8	stp	x22, x21, [sp, #-0x30]!
00000000001b1afc	stp	x20, x19, [sp, #0x10]
00000000001b1b00	stp	x29, x30, [sp, #0x20]
00000000001b1b04	add	x29, sp, #0x20
00000000001b1b08	mov	x20, x1
00000000001b1b0c	mov	x19, x0
00000000001b1b10	adrp	x8, 1242 ; 0x68b000
00000000001b1b14	add	x8, x8, #0x270
00000000001b1b18	add	x8, x8, #0x10
00000000001b1b1c	mov	x21, x0
00000000001b1b20	str	x8, [x21], #0x18
00000000001b1b24	add	x0, x0, #0x8
00000000001b1b28	bl	__ZN7CDColorC1Ev
00000000001b1b2c	mov	x0, x21
00000000001b1b30	bl	__ZN7CDColorC1Ev
00000000001b1b34	adrp	x8, 1237 ; 0x686000
00000000001b1b38	add	x8, x8, #0x198
00000000001b1b3c	add	x8, x8, #0x10
00000000001b1b40	mov	x21, x19
00000000001b1b44	str	x8, [x21, #0x60]!
00000000001b1b48	movi.2s	v0, #0x8
00000000001b1b4c	stur	d0, [x21, #-0x38]
00000000001b1b50	movi.2d	v0, #0000000000000000
00000000001b1b54	mov	x22, x21
00000000001b1b58	str	q0, [x22, #-0x30]!
00000000001b1b5c	stp	q0, q0, [x21, #-0x20]
00000000001b1b60	stur	q0, [x21, #0x8]
00000000001b1b64	stur	q0, [x21, #0x18]
00000000001b1b68	stur	q0, [x21, #0x28]
00000000001b1b6c	add	x0, x21, #0x58
00000000001b1b70	bl	__ZN7CDColorC1Ev
00000000001b1b74	str	wzr, [x19, #0xc8]
00000000001b1b78	str	xzr, [x19, #0xd0]
00000000001b1b7c	strb	wzr, [x19, #0xd8]
00000000001b1b80	str	x20, [x19, #0xe0]
00000000001b1b84	movi.2d	v0, #0000000000000000
00000000001b1b88	stur	q0, [x19, #0x98]
00000000001b1b8c	stur	q0, [x19, #0xa8]
00000000001b1b90	mov	x0, x19
00000000001b1b94	ldp	x29, x30, [sp, #0x20]
00000000001b1b98	ldp	x20, x19, [sp, #0x10]
00000000001b1b9c	ldp	x22, x21, [sp], #0x30
00000000001b1ba0	ret
00000000001b1ba4	mov	x20, x0
00000000001b1ba8	mov	x0, x21
00000000001b1bac	bl	__ZN12StyledStringIcED2Ev
00000000001b1bb0	ldrsb	w8, [x19, #0x5f]
00000000001b1bb4	tbz	w8, #0x1f, 0x1b1bc0
00000000001b1bb8	ldr	x0, [x19, #0x48]
00000000001b1bbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b1bc0	ldr	x0, [x22]
00000000001b1bc4	cbz	x0, 0x1b1bd0
00000000001b1bc8	str	x0, [x19, #0x38]
00000000001b1bcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b1bd0	mov	x0, x20
00000000001b1bd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GraphicPrimitive::GetRect() const`

- **符号原名**：`__ZNK16GraphicPrimitive7GetRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000001b1d2c	movi.2d	v0, #0000000000000000
00000000001b1d30	stp	q0, q0, [x8]
00000000001b1d34	ldr	w9, [x0, #0x28]
00000000001b1d38	cmp	w9, #0x3
00000000001b1d3c	b.ne	0x1b1da4
00000000001b1d40	ldp	x10, x9, [x0, #0x30]
00000000001b1d44	sub	x11, x9, x10
00000000001b1d48	asr	x11, x11, #3
00000000001b1d4c	mov	x12, #-0x5555555555555556
00000000001b1d50	movk	x12, #0xaaab
00000000001b1d54	mul	x11, x11, x12
00000000001b1d58	cmp	x11, #0x2
00000000001b1d5c	b.lo	0x1b1df0
00000000001b1d60	ldp	d1, d0, [x10]
00000000001b1d64	cmp	x10, x9
00000000001b1d68	b.eq	0x1b1dc8
00000000001b1d6c	fmov	d2, d0
00000000001b1d70	fmov	d3, d1
00000000001b1d74	ldp	d5, d4, [x10], #0x18
00000000001b1d78	fcmp	d4, d0
00000000001b1d7c	fcsel	d0, d0, d4, mi
00000000001b1d80	fcmp	d2, d4
00000000001b1d84	fcsel	d2, d2, d4, mi
00000000001b1d88	fcmp	d5, d3
00000000001b1d8c	fcsel	d3, d3, d5, mi
00000000001b1d90	fcmp	d1, d5
00000000001b1d94	fcsel	d1, d1, d5, mi
00000000001b1d98	cmp	x10, x9
00000000001b1d9c	b.ne	0x1b1d74
00000000001b1da0	b	0x1b1dd0
00000000001b1da4	ldp	d0, d1, [x0, #0x98]
00000000001b1da8	ldp	d2, d3, [x0, #0xa8]
00000000001b1dac	fcmp	d1, d3
00000000001b1db0	fcsel	d4, d1, d3, gt
00000000001b1db4	fcsel	d1, d3, d1, gt
00000000001b1db8	fcmp	d0, d2
00000000001b1dbc	fcsel	d3, d0, d2, gt
00000000001b1dc0	fcsel	d0, d2, d0, gt
00000000001b1dc4	b	0x1b1de8
00000000001b1dc8	fmov	d3, d1
00000000001b1dcc	fmov	d2, d0
00000000001b1dd0	fcmp	d1, d3
00000000001b1dd4	fcsel	d4, d1, d3, gt
00000000001b1dd8	fcsel	d1, d3, d1, gt
00000000001b1ddc	fcmp	d2, d0
00000000001b1de0	fcsel	d3, d2, d0, gt
00000000001b1de4	fcsel	d0, d0, d2, gt
00000000001b1de8	stp	d0, d1, [x8]
00000000001b1dec	stp	d3, d4, [x8, #0x10]
00000000001b1df0	ret
```

### `GraphicPrimitive::~GraphicPrimitive()`

- **符号原名**：`__ZN16GraphicPrimitiveD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001b231c	stp	x20, x19, [sp, #-0x20]!
00000000001b2320	stp	x29, x30, [sp, #0x10]
00000000001b2324	add	x29, sp, #0x10
00000000001b2328	mov	x19, x0
00000000001b232c	adrp	x8, 1241 ; 0x68b000
00000000001b2330	add	x8, x8, #0x270
00000000001b2334	add	x8, x8, #0x10
00000000001b2338	str	x8, [x0], #0x60
00000000001b233c	bl	__ZN12StyledStringIcED2Ev
00000000001b2340	ldrsb	w8, [x19, #0x5f]
00000000001b2344	tbz	w8, #0x1f, 0x1b2350
00000000001b2348	ldr	x0, [x19, #0x48]
00000000001b234c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b2350	ldr	x0, [x19, #0x30]
00000000001b2354	cbz	x0, 0x1b2360
00000000001b2358	str	x0, [x19, #0x38]
00000000001b235c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b2360	mov	x0, x19
00000000001b2364	ldp	x29, x30, [sp, #0x10]
00000000001b2368	ldp	x20, x19, [sp], #0x20
00000000001b236c	ret
```

### `GraphicPrimitive::~GraphicPrimitive()`

- **符号原名**：`__ZN16GraphicPrimitiveD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001b2258	stp	x29, x30, [sp, #-0x10]!
00000000001b225c	mov	x29, sp
00000000001b2260	bl	__ZN16GraphicPrimitiveD2Ev
00000000001b2264	ldp	x29, x30, [sp], #0x10
00000000001b2268	b	0x5759a4 ; symbol stub for: __ZdlPv
```


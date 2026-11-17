# 类反汇编规范：`JcampCompound`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `JcampCompound::~JcampCompound()` | 1 | Trivial/Inline |
| `JcampCompound::~JcampCompound()` | 5 | Medium |
| `JcampCompound::~JcampCompound()` | 21 | Medium |
| `JcampCompound::IsValid(char const*, unsigned int)` | 60 | Complex |
| `JcampCompound::Read(char const*, unsigned int)` | 200 | Complex |
| `JcampCompound::ReadNextString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 335 | Complex |
| `JcampCompound::GetNumSpectra()` | 27 | Medium |
| `JcampCompound::IsNTupleFormat()` | 38 | Complex |
| `JcampCompound::GetSpectrum(int)` | 67 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `JcampCompound::ReadNextString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN13JcampCompound14ReadNextStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：335 行

```asm
00000000003bccd8	sub	sp, sp, #0xc0
00000000003bccdc	stp	x26, x25, [sp, #0x70]
00000000003bcce0	stp	x24, x23, [sp, #0x80]
00000000003bcce4	stp	x22, x21, [sp, #0x90]
00000000003bcce8	stp	x20, x19, [sp, #0xa0]
00000000003bccec	stp	x29, x30, [sp, #0xb0]
00000000003bccf0	add	x29, sp, #0xb0
00000000003bccf4	mov	x19, x2
00000000003bccf8	mov	x21, x1
00000000003bccfc	mov	x20, x0
00000000003bcd00	adrp	x8, 702 ; 0x67a000
00000000003bcd04	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003bcd08	ldr	x8, [x8]
00000000003bcd0c	stur	x8, [x29, #-0x48]
00000000003bcd10	ldr	w8, [x0, #0x68]
00000000003bcd14	ldr	w22, [x0, #0x30]
00000000003bcd18	cmp	w8, w22
00000000003bcd1c	b.hs	0x3bcd40
00000000003bcd20	ldr	x0, [x20, #0x60]
00000000003bcd24	cbz	x0, 0x3bcd30
00000000003bcd28	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003bcd2c	ldr	w22, [x20, #0x30]
00000000003bcd30	add	w0, w22, #0x1
00000000003bcd34	bl	0x5759b0 ; symbol stub for: __Znam
00000000003bcd38	str	x0, [x20, #0x60]
00000000003bcd3c	str	w22, [x20, #0x68]
00000000003bcd40	sub	w9, w22, #0x1
00000000003bcd44	ldr	w8, [x20, #0x40]
00000000003bcd48	cmp	w8, w9
00000000003bcd4c	b.hs	0x3bcd84
00000000003bcd50	ldr	x10, [x20, #0x38]
00000000003bcd54	mov	w11, #0x2323
00000000003bcd58	ldrh	w12, [x10, x8]
00000000003bcd5c	cmp	w12, w11
00000000003bcd60	b.eq	0x3bcd7c
00000000003bcd64	add	x8, x8, #0x1
00000000003bcd68	str	w8, [x20, #0x40]
00000000003bcd6c	cmp	w9, w8
00000000003bcd70	b.ne	0x3bcd58
00000000003bcd74	mov	x8, x9
00000000003bcd78	b	0x3bcd84
00000000003bcd7c	add	w8, w8, #0x2
00000000003bcd80	str	w8, [x20, #0x40]
00000000003bcd84	cmp	w8, w22
00000000003bcd88	b.hi	0x3bcf24
00000000003bcd8c	cbz	w22, 0x3bcde4
00000000003bcd90	mov	x8, #0x0
00000000003bcd94	ldr	w9, [x20, #0x40]
00000000003bcd98	cmp	w9, w22
00000000003bcd9c	b.hs	0x3bcddc
00000000003bcda0	ldr	x10, [x20, #0x38]
00000000003bcda4	ldrb	w11, [x10, x9]
00000000003bcda8	cmp	w11, #0x3d
00000000003bcdac	b.eq	0x3bcddc
00000000003bcdb0	add	w11, w9, #0x1
00000000003bcdb4	str	w11, [x20, #0x40]
00000000003bcdb8	ldrb	w10, [x10, x9]
00000000003bcdbc	ldr	x11, [x20, #0x60]
00000000003bcdc0	add	x9, x8, #0x1
00000000003bcdc4	strb	w10, [x11, x8]
00000000003bcdc8	ldr	w22, [x20, #0x30]
00000000003bcdcc	mov	x8, x9
00000000003bcdd0	cmp	x9, x22
00000000003bcdd4	b.lo	0x3bcd94
00000000003bcdd8	b	0x3bcde8
00000000003bcddc	mov	x9, x8
00000000003bcde0	b	0x3bcde8
00000000003bcde4	mov	x9, #0x0
00000000003bcde8	ldr	x8, [x20, #0x60]
00000000003bcdec	strb	wzr, [x8, w9, uxtw]
00000000003bcdf0	ldr	x1, [x20, #0x60]
00000000003bcdf4	mov	x0, x21
00000000003bcdf8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003bcdfc	ldr	x8, [x20, #0x60]
00000000003bce00	ldrb	w8, [x8]
00000000003bce04	cbz	w8, 0x3bcf24
00000000003bce08	ldr	w8, [x20, #0x40]
00000000003bce0c	add	w8, w8, #0x1
00000000003bce10	str	w8, [x20, #0x40]
00000000003bce14	adrp	x1, 600 ; 0x614000
00000000003bce18	add	x1, x1, #0xcff ; literal pool for: ""
00000000003bce1c	mov	x0, x19
00000000003bce20	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003bce24	ldr	w13, [x20, #0x40]
00000000003bce28	ldr	w12, [x20, #0x30]
00000000003bce2c	cmp	w13, w12
00000000003bce30	b.hs	0x3bcf2c
00000000003bce34	mov	w11, #0x0
00000000003bce38	mov	w8, #0x1
00000000003bce3c	mov	x9, #0x2400
00000000003bce40	movk	x9, #0x8, lsl #32
00000000003bce44	mov	w10, #0xa
00000000003bce48	ldr	x14, [x20, #0x38]
00000000003bce4c	ldrb	w15, [x14, w13, uxtw]
00000000003bce50	cmp	w15, #0x23
00000000003bce54	lsl	x16, x8, x15
00000000003bce58	and	x16, x16, x9
00000000003bce5c	ccmp	x16, #0x0, #0x4, ls
00000000003bce60	b.ne	0x3bce8c
00000000003bce64	ldr	x12, [x20, #0x60]
00000000003bce68	add	w16, w11, #0x1
00000000003bce6c	strb	w15, [x12, w11, sxtw]
00000000003bce70	ldr	w12, [x20, #0x30]
00000000003bce74	cmp	w16, w12
00000000003bce78	b.hs	0x3bcf24
00000000003bce7c	ldr	x14, [x20, #0x38]
00000000003bce80	ldr	w13, [x20, #0x40]
00000000003bce84	ldrb	w15, [x14, x13]
00000000003bce88	mov	x11, x16
00000000003bce8c	cmp	w15, #0xa
00000000003bce90	ccmp	w15, #0xd, #0x4, ne
00000000003bce94	b.ne	0x3bcef4
00000000003bce98	add	w15, w13, #0x1
00000000003bce9c	cmp	w15, w12
00000000003bcea0	b.hs	0x3bcf30
00000000003bcea4	ldrb	w16, [x14, w15, uxtw]
00000000003bcea8	cmp	w16, #0xd
00000000003bceac	ccmp	w16, #0xa, #0x4, ne
00000000003bceb0	b.ne	0x3bcebc
00000000003bceb4	str	w15, [x20, #0x40]
00000000003bceb8	add	w15, w13, #0x2
00000000003bcebc	cmp	w15, w12
00000000003bcec0	b.hs	0x3bcf30
00000000003bcec4	ldrb	w12, [x14, w15, uxtw]
00000000003bcec8	cmp	w12, #0x23
00000000003bcecc	b.eq	0x3bd1b8
00000000003bced0	ldr	x12, [x20, #0x60]
00000000003bced4	add	w14, w11, #0x1
00000000003bced8	strb	w10, [x12, w11, sxtw]
00000000003bcedc	ldr	w12, [x20, #0x30]
00000000003bcee0	cmp	w14, w12
00000000003bcee4	b.hs	0x3bcf24
00000000003bcee8	ldr	w13, [x20, #0x40]
00000000003bceec	mov	x11, x14
00000000003bcef0	b	0x3bcf10
00000000003bcef4	cmp	w15, #0x23
00000000003bcef8	add	w15, w13, #0x1
00000000003bcefc	ccmp	w15, w12, #0x2, eq
00000000003bcf00	b.hs	0x3bcf10
00000000003bcf04	ldrb	w14, [x14, w15, uxtw]
00000000003bcf08	cmp	w14, #0x23
00000000003bcf0c	b.eq	0x3bd1b4
00000000003bcf10	add	w13, w13, #0x1
00000000003bcf14	str	w13, [x20, #0x40]
00000000003bcf18	cmp	w13, w12
00000000003bcf1c	b.lo	0x3bce48
00000000003bcf20	b	0x3bcf30
00000000003bcf24	mov	w0, #0x0
00000000003bcf28	b	0x3bd180
00000000003bcf2c	mov	w11, #0x0
00000000003bcf30	ldr	x8, [x20, #0x60]
00000000003bcf34	strb	wzr, [x8, w11, sxtw]
00000000003bcf38	ldr	x1, [x20, #0x60]
00000000003bcf3c	mov	x0, x19
00000000003bcf40	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003bcf44	ldrsb	w9, [x21, #0x17]
00000000003bcf48	and	x8, x9, #0xff
00000000003bcf4c	tbnz	w9, #0x1f, 0x3bcf60
00000000003bcf50	mov	x9, x21
00000000003bcf54	cmp	w8, #0x4
00000000003bcf58	b.eq	0x3bcf70
00000000003bcf5c	b	0x3bd17c
00000000003bcf60	ldr	x9, [x21, #0x8]
00000000003bcf64	cmp	x9, #0x4
00000000003bcf68	b.ne	0x3bd17c
00000000003bcf6c	ldr	x9, [x21]
00000000003bcf70	ldr	w9, [x9]
00000000003bcf74	mov	w10, #0x4150
00000000003bcf78	movk	w10, #0x4547, lsl #16
00000000003bcf7c	cmp	w9, w10
00000000003bcf80	b.ne	0x3bd17c
00000000003bcf84	sxtb	w9, w8
00000000003bcf88	mov	x24, x21
00000000003bcf8c	ldr	x10, [x24, #0x8]!
00000000003bcf90	cmp	w9, #0x0
00000000003bcf94	csel	x22, x10, x8, lt
00000000003bcf98	add	x1, x22, #0x1
00000000003bcf9c	add	x23, sp, #0x20
00000000003bcfa0	add	x0, sp, #0x20
00000000003bcfa4	add	x2, sp, #0x8
00000000003bcfa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000003bcfac	ldrsb	w8, [sp, #0x37]
00000000003bcfb0	ldr	x9, [sp, #0x20]
00000000003bcfb4	cmp	w8, #0x0
00000000003bcfb8	csel	x23, x9, x23, lt
00000000003bcfbc	cbz	x22, 0x3bcfdc
00000000003bcfc0	ldrsb	w8, [x21, #0x17]
00000000003bcfc4	ldr	x9, [x21]
00000000003bcfc8	cmp	w8, #0x0
00000000003bcfcc	csel	x1, x9, x21, lt
00000000003bcfd0	mov	x0, x23
00000000003bcfd4	mov	x2, x22
00000000003bcfd8	bl	0x575e9c ; symbol stub for: _memmove
00000000003bcfdc	mov	w8, #0x3d
00000000003bcfe0	strh	w8, [x23, x22]
00000000003bcfe4	ldrb	w8, [x19, #0x17]
00000000003bcfe8	sxtb	w9, w8
00000000003bcfec	ldr	x10, [x19]
00000000003bcff0	mov	x22, x19
00000000003bcff4	ldr	x11, [x22, #0x8]!
00000000003bcff8	cmp	w9, #0x0
00000000003bcffc	csel	x1, x10, x19, lt
00000000003bd000	csel	x2, x11, x8, lt
00000000003bd004	add	x0, sp, #0x20
00000000003bd008	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003bd00c	ldp	x23, x8, [x0]
00000000003bd010	str	x8, [sp, #0x50]
00000000003bd014	ldur	x8, [x0, #0xf]
00000000003bd018	stur	x8, [sp, #0x57]
00000000003bd01c	ldrb	w25, [x0, #0x17]
00000000003bd020	stp	xzr, xzr, [x0, #0x8]
00000000003bd024	str	xzr, [x0]
00000000003bd028	ldrsb	w8, [x21, #0x17]
00000000003bd02c	tbz	w8, #0x1f, 0x3bd038
00000000003bd030	ldr	x0, [x21]
00000000003bd034	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd038	str	x23, [x21]
00000000003bd03c	ldr	x8, [sp, #0x50]
00000000003bd040	str	x8, [x24]
00000000003bd044	ldur	x8, [sp, #0x57]
00000000003bd048	stur	x8, [x24, #0x7]
00000000003bd04c	strb	w25, [x21, #0x17]
00000000003bd050	ldrsb	w8, [sp, #0x37]
00000000003bd054	tbz	w8, #0x1f, 0x3bd060
00000000003bd058	ldr	x0, [sp, #0x20]
00000000003bd05c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd060	stp	xzr, xzr, [sp, #0x20]
00000000003bd064	str	xzr, [sp, #0x30]
00000000003bd068	stp	xzr, xzr, [sp, #0x50]
00000000003bd06c	str	xzr, [sp, #0x60]
00000000003bd070	add	x1, sp, #0x20
00000000003bd074	add	x2, sp, #0x50
00000000003bd078	mov	x0, x20
00000000003bd07c	bl	__ZN13JcampCompound14ReadNextStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_
00000000003bd080	ldrb	w8, [sp, #0x37]
00000000003bd084	sxtb	w9, w8
00000000003bd088	ldr	x10, [sp, #0x28]
00000000003bd08c	cmp	w9, #0x0
00000000003bd090	csel	x20, x10, x8, lt
00000000003bd094	add	x1, x20, #0x1
00000000003bd098	add	x21, sp, #0x8
00000000003bd09c	add	x0, sp, #0x8
00000000003bd0a0	add	x2, sp, #0x38
00000000003bd0a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000003bd0a8	ldrsb	w8, [sp, #0x1f]
00000000003bd0ac	ldr	x9, [sp, #0x8]
00000000003bd0b0	cmp	w8, #0x0
00000000003bd0b4	csel	x21, x9, x21, lt
00000000003bd0b8	cbz	x20, 0x3bd0dc
00000000003bd0bc	ldrsb	w8, [sp, #0x37]
; ... (truncated 85 instructions)
```

### `JcampCompound::Read(char const*, unsigned int)`

- **符号原名**：`__ZN13JcampCompound4ReadEPKcj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：200 行

```asm
00000000003bc9b8	sub	sp, sp, #0x190
00000000003bc9bc	stp	x28, x27, [sp, #0x130]
00000000003bc9c0	stp	x26, x25, [sp, #0x140]
00000000003bc9c4	stp	x24, x23, [sp, #0x150]
00000000003bc9c8	stp	x22, x21, [sp, #0x160]
00000000003bc9cc	stp	x20, x19, [sp, #0x170]
00000000003bc9d0	stp	x29, x30, [sp, #0x180]
00000000003bc9d4	add	x29, sp, #0x180
00000000003bc9d8	mov	x19, x0
00000000003bc9dc	mov	w24, #0x0
00000000003bc9e0	mov	x20, #0x0
00000000003bc9e4	str	x1, [x0, #0x38]
00000000003bc9e8	str	w2, [x0, #0x30]
00000000003bc9ec	str	wzr, [x0, #0x40]
00000000003bc9f0	add	x8, sp, #0x68
00000000003bc9f4	stp	xzr, xzr, [x29, #-0x70]
00000000003bc9f8	stur	xzr, [x29, #-0x60]
00000000003bc9fc	stp	xzr, xzr, [x29, #-0x88]
00000000003bca00	stur	xzr, [x29, #-0x78]
00000000003bca04	adrp	x9, 743 ; 0x6a3000
00000000003bca08	add	x9, x9, #0xfb8
00000000003bca0c	add	x9, x9, #0x10
00000000003bca10	stp	x9, xzr, [sp, #0xb0]
00000000003bca14	str	wzr, [sp, #0xc0]
00000000003bca18	movi.2d	v0, #0000000000000000
00000000003bca1c	stp	q0, q0, [x8, #0x60]
00000000003bca20	stur	q0, [x8, #0x80]
00000000003bca24	add	x22, x0, #0x18
00000000003bca28	stp	x9, xzr, [sp, #0x68]
00000000003bca2c	add	x9, sp, #0x10
00000000003bca30	add	x9, x9, #0x8
00000000003bca34	str	x9, [sp, #0x8]
00000000003bca38	str	wzr, [sp, #0x78]
00000000003bca3c	mov	x25, #0x4144
00000000003bca40	movk	x25, #0x4154, lsl #16
00000000003bca44	movk	x25, #0x5420, lsl #32
00000000003bca48	movk	x25, #0x5059, lsl #48
00000000003bca4c	mov	w26, #0x45
00000000003bca50	stur	q0, [x8, #0x28]
00000000003bca54	stur	q0, [x8, #0x38]
00000000003bca58	mov	w28, #0x4954
00000000003bca5c	movk	w28, #0x4c54, lsl #16
00000000003bca60	mov	w27, #0x4e45
00000000003bca64	mov	w23, #0x44
00000000003bca68	adrp	x8, 743 ; 0x6a3000
00000000003bca6c	add	x8, x8, #0xfe8
00000000003bca70	add	x21, x8, #0x10
00000000003bca74	stur	q0, [sp, #0x80]
00000000003bca78	sub	x1, x29, #0x70
00000000003bca7c	sub	x2, x29, #0x88
00000000003bca80	mov	x0, x19
00000000003bca84	bl	__ZN13JcampCompound14ReadNextStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_
00000000003bca88	cbz	w0, 0x3bcc08
00000000003bca8c	ldursb	w9, [x29, #-0x59]
00000000003bca90	and	w8, w9, #0xff
00000000003bca94	tbnz	w9, #0x1f, 0x3bcaa8
00000000003bca98	cmp	w8, #0x9
00000000003bca9c	b.ne	0x3bcad4
00000000003bcaa0	sub	x9, x29, #0x70
00000000003bcaa4	b	0x3bcab8
00000000003bcaa8	ldur	x9, [x29, #-0x68]
00000000003bcaac	cmp	x9, #0x9
00000000003bcab0	b.ne	0x3bcb00
00000000003bcab4	ldur	x9, [x29, #-0x70]
00000000003bcab8	ldr	x10, [x9]
00000000003bcabc	eor	x10, x10, x25
00000000003bcac0	ldrb	w9, [x9, #0x8]
00000000003bcac4	eor	x9, x9, x26
00000000003bcac8	orr	x9, x10, x9
00000000003bcacc	cbz	x9, 0x3bcae4
00000000003bcad0	tbnz	w8, #0x7, 0x3bcafc
00000000003bcad4	cmp	w8, #0x5
00000000003bcad8	b.ne	0x3bcb24
00000000003bcadc	sub	x8, x29, #0x70
00000000003bcae0	b	0x3bcb0c
00000000003bcae4	sub	x0, x29, #0x70
00000000003bcae8	adrp	x1, 629 ; 0x631000
00000000003bcaec	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003bcaf0	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003bcaf4	ldurb	w8, [x29, #-0x59]
00000000003bcaf8	tbz	w8, #0x7, 0x3bcad4
00000000003bcafc	ldur	x9, [x29, #-0x68]
00000000003bcb00	cmp	x9, #0x5
00000000003bcb04	b.ne	0x3bcb24
00000000003bcb08	ldur	x8, [x29, #-0x70]
00000000003bcb0c	ldr	w9, [x8]
00000000003bcb10	eor	w9, w9, w28
00000000003bcb14	ldrb	w8, [x8, #0x4]
00000000003bcb18	eor	w8, w8, w26
00000000003bcb1c	orr	w8, w9, w8
00000000003bcb20	cbz	w8, 0x3bcbb4
00000000003bcb24	cbz	x20, 0x3bcbf0
00000000003bcb28	sub	x1, x29, #0x70
00000000003bcb2c	sub	x2, x29, #0x88
00000000003bcb30	mov	x0, x20
00000000003bcb34	bl	__ZN22AssociativeStringArray3AddERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_
00000000003bcb38	ldursb	w8, [x29, #-0x59]
00000000003bcb3c	tbnz	w8, #0x1f, 0x3bcb50
00000000003bcb40	cmp	w8, #0x3
00000000003bcb44	b.ne	0x3bca78
00000000003bcb48	sub	x8, x29, #0x70
00000000003bcb4c	b	0x3bcb60
00000000003bcb50	ldur	x8, [x29, #-0x68]
00000000003bcb54	cmp	x8, #0x3
00000000003bcb58	b.ne	0x3bca78
00000000003bcb5c	ldur	x8, [x29, #-0x70]
00000000003bcb60	ldrh	w9, [x8]
00000000003bcb64	eor	w9, w9, w27
00000000003bcb68	ldrb	w8, [x8, #0x2]
00000000003bcb6c	eor	w8, w8, w23
00000000003bcb70	orr	w8, w9, w8
00000000003bcb74	cbnz	w8, 0x3bca78
00000000003bcb78	add	x0, sp, #0x10
00000000003bcb7c	mov	x1, x20
00000000003bcb80	bl	__ZN11JcampSimpleC2ER22AssociativeStringArray
00000000003bcb84	add	x1, sp, #0x10
00000000003bcb88	mov	x0, x22
00000000003bcb8c	bl	__ZNSt3__14listI11JcampSimpleNS_9allocatorIS1_EEE10push_frontEOS1_
00000000003bcb90	str	x21, [sp, #0x10]
00000000003bcb94	ldr	x0, [sp, #0x8]
00000000003bcb98	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bcb9c	cbz	w24, 0x3bca78
00000000003bcba0	cmp	w24, #0x1
00000000003bcba4	b.eq	0x3bcc60
00000000003bcba8	add	x20, sp, #0xb0
00000000003bcbac	mov	w24, #0x1
00000000003bcbb0	b	0x3bca78
00000000003bcbb4	cmp	w24, #0x1
00000000003bcbb8	b.eq	0x3bcbd4
00000000003bcbbc	cbnz	w24, 0x3bcbe8
00000000003bcbc0	add	x20, sp, #0xb0
00000000003bcbc4	add	x0, sp, #0xb0
00000000003bcbc8	bl	__ZN22AssociativeStringArray5ClearEv
00000000003bcbcc	mov	w24, #0x1
00000000003bcbd0	b	0x3bcb28
00000000003bcbd4	add	x20, sp, #0x68
00000000003bcbd8	add	x0, sp, #0x68
00000000003bcbdc	bl	__ZN22AssociativeStringArray5ClearEv
00000000003bcbe0	mov	w24, #0x2
00000000003bcbe4	b	0x3bcb28
00000000003bcbe8	mov	w24, #0x2
00000000003bcbec	cbnz	x20, 0x3bcb28
00000000003bcbf0	add	x0, x19, #0x48
00000000003bcbf4	adrp	x1, 629 ; 0x631000
00000000003bcbf8	add	x1, x1, #0xf9c ; literal pool for: "Spectrum does not appear to be a valid .jdx file"
00000000003bcbfc	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003bcc00	mov	w20, #0x0
00000000003bcc04	b	0x3bcc0c
00000000003bcc08	mov	w20, #0x1
00000000003bcc0c	add	x0, sp, #0x68
00000000003bcc10	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bcc14	add	x0, sp, #0xb0
00000000003bcc18	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bcc1c	ldursb	w8, [x29, #-0x71]
00000000003bcc20	tbz	w8, #0x1f, 0x3bcc2c
00000000003bcc24	ldur	x0, [x29, #-0x88]
00000000003bcc28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bcc2c	ldursb	w8, [x29, #-0x59]
00000000003bcc30	tbz	w8, #0x1f, 0x3bcc3c
00000000003bcc34	ldur	x0, [x29, #-0x70]
00000000003bcc38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bcc3c	mov	x0, x20
00000000003bcc40	ldp	x29, x30, [sp, #0x180]
00000000003bcc44	ldp	x20, x19, [sp, #0x170]
00000000003bcc48	ldp	x22, x21, [sp, #0x160]
00000000003bcc4c	ldp	x24, x23, [sp, #0x150]
00000000003bcc50	ldp	x26, x25, [sp, #0x140]
00000000003bcc54	ldp	x28, x27, [sp, #0x130]
00000000003bcc58	add	sp, sp, #0x190
00000000003bcc5c	ret
00000000003bcc60	ldr	x8, [x19, #0x20]
00000000003bcc64	str	x8, [x19, #0x10]
00000000003bcc68	mov	w20, #0x1
00000000003bcc6c	strb	w20, [x19, #0x8]
00000000003bcc70	b	0x3bcc0c
00000000003bcc74	b	0x3bcc9c
00000000003bcc78	mov	x19, x0
00000000003bcc7c	adrp	x8, 743 ; 0x6a3000
00000000003bcc80	add	x8, x8, #0xfe8
00000000003bcc84	add	x8, x8, #0x10
00000000003bcc88	str	x8, [sp, #0x10]
00000000003bcc8c	ldr	x0, [sp, #0x8]
00000000003bcc90	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bcc94	b	0x3bcca0
00000000003bcc98	b	0x3bcc9c
00000000003bcc9c	mov	x19, x0
00000000003bcca0	add	x0, sp, #0x68
00000000003bcca4	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bcca8	add	x0, sp, #0xb0
00000000003bccac	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bccb0	ldursb	w8, [x29, #-0x71]
00000000003bccb4	tbz	w8, #0x1f, 0x3bccc0
00000000003bccb8	ldur	x0, [x29, #-0x88]
00000000003bccbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bccc0	ldursb	w8, [x29, #-0x59]
00000000003bccc4	tbz	w8, #0x1f, 0x3bccd0
00000000003bccc8	ldur	x0, [x29, #-0x70]
00000000003bcccc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bccd0	mov	x0, x19
00000000003bccd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `JcampCompound::GetSpectrum(int)`

- **符号原名**：`__ZN13JcampCompound11GetSpectrumEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
00000000003bd7a4	stp	x28, x27, [sp, #-0x50]!
00000000003bd7a8	stp	x24, x23, [sp, #0x10]
00000000003bd7ac	stp	x22, x21, [sp, #0x20]
00000000003bd7b0	stp	x20, x19, [sp, #0x30]
00000000003bd7b4	stp	x29, x30, [sp, #0x40]
00000000003bd7b8	add	x29, sp, #0x40
00000000003bd7bc	sub	sp, sp, #0x400
00000000003bd7c0	mov	x20, x1
00000000003bd7c4	mov	x19, x0
00000000003bd7c8	adrp	x8, 701 ; 0x67a000
00000000003bd7cc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003bd7d0	ldr	x8, [x8]
00000000003bd7d4	stur	x8, [x29, #-0x48]
00000000003bd7d8	bl	__ZN13JcampCompound14IsNTupleFormatEv
00000000003bd7dc	cbz	w0, 0x3bd7f8
00000000003bd7e0	ldr	x8, [x19, #0x10]
00000000003bd7e4	add	x0, x8, #0x10
00000000003bd7e8	mov	x1, x20
00000000003bd7ec	bl	__ZN11JcampSimple21MakeNtupleNMRSpectrumEi
00000000003bd7f0	cbnz	x0, 0x3bd85c
00000000003bd7f4	b	0x3bd834
00000000003bd7f8	add	x22, x19, #0x18
00000000003bd7fc	ldr	x23, [x19, #0x20]
00000000003bd800	cmp	x23, x22
00000000003bd804	b.eq	0x3bd834
00000000003bd808	mov	w24, #0x0
00000000003bd80c	add	x21, x23, #0x10
00000000003bd810	mov	x0, x21
00000000003bd814	bl	__ZNK11JcampSimple10IsSpectrumEv
00000000003bd818	cbz	w0, 0x3bd828
00000000003bd81c	cmp	w24, w20
00000000003bd820	b.eq	0x3bd890
00000000003bd824	add	w24, w24, #0x1
00000000003bd828	ldr	x23, [x23, #0x8]
00000000003bd82c	cmp	x23, x22
00000000003bd830	b.ne	0x3bd80c
00000000003bd834	str	x20, [sp]
00000000003bd838	adrp	x2, 628 ; 0x631000
00000000003bd83c	add	x2, x2, #0xfcd ; literal pool for: "Can't find spectrum %i"
00000000003bd840	add	x0, sp, #0x10
00000000003bd844	mov	w1, #0x3e8
00000000003bd848	bl	0x576244 ; symbol stub for: _snprintf
00000000003bd84c	add	x0, x19, #0x48
00000000003bd850	add	x1, sp, #0x10
00000000003bd854	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003bd858	mov	x0, #0x0
00000000003bd85c	ldur	x8, [x29, #-0x48]
00000000003bd860	adrp	x9, 701 ; 0x67a000
00000000003bd864	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003bd868	ldr	x9, [x9]
00000000003bd86c	cmp	x9, x8
00000000003bd870	b.ne	0x3bd8ac
00000000003bd874	add	sp, sp, #0x400
00000000003bd878	ldp	x29, x30, [sp, #0x40]
00000000003bd87c	ldp	x20, x19, [sp, #0x30]
00000000003bd880	ldp	x22, x21, [sp, #0x20]
00000000003bd884	ldp	x24, x23, [sp, #0x10]
00000000003bd888	ldp	x28, x27, [sp], #0x50
00000000003bd88c	ret
00000000003bd890	mov	x0, x21
00000000003bd894	bl	__ZN11JcampSimple19MakeUVVisIRSpectrumEv
00000000003bd898	cbnz	x0, 0x3bd85c
00000000003bd89c	mov	x0, x21
00000000003bd8a0	bl	__ZN11JcampSimple15MakeNMRSpectrumEv
00000000003bd8a4	cbnz	x0, 0x3bd85c
00000000003bd8a8	b	0x3bd834
00000000003bd8ac	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `JcampCompound::IsValid(char const*, unsigned int)`

- **符号原名**：`__ZN13JcampCompound7IsValidEPKcj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000003bc8c8	sub	sp, sp, #0x70
00000000003bc8cc	stp	x26, x25, [sp, #0x20]
00000000003bc8d0	stp	x24, x23, [sp, #0x30]
00000000003bc8d4	stp	x22, x21, [sp, #0x40]
00000000003bc8d8	stp	x20, x19, [sp, #0x50]
00000000003bc8dc	stp	x29, x30, [sp, #0x60]
00000000003bc8e0	add	x29, sp, #0x60
00000000003bc8e4	mov	x8, x0
00000000003bc8e8	mov	w9, #0xc8
00000000003bc8ec	cmp	w1, #0xc8
00000000003bc8f0	csel	w2, w1, w9, lo
00000000003bc8f4	add	x20, sp, #0x8
00000000003bc8f8	add	x0, sp, #0x8
00000000003bc8fc	mov	x1, x8
00000000003bc900	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000003bc904	ldrb	w8, [sp, #0x1f]
00000000003bc908	sxtb	w23, w8
00000000003bc90c	cmp	w23, #0x0
00000000003bc910	ldp	x19, x9, [sp, #0x8]
00000000003bc914	csel	x8, x9, x8, lt
00000000003bc918	csel	x21, x19, x20, lt
00000000003bc91c	add	x22, x21, x8
00000000003bc920	cmp	x8, #0x7
00000000003bc924	b.lt	0x3bc978
00000000003bc928	mov	w24, #0x2323
00000000003bc92c	movk	w24, #0x4954, lsl #16
00000000003bc930	mov	w25, #0x5449
00000000003bc934	movk	w25, #0x454c, lsl #16
00000000003bc938	mov	x0, x21
00000000003bc93c	sub	x2, x8, #0x6
00000000003bc940	mov	w1, #0x23
00000000003bc944	bl	0x575e78 ; symbol stub for: _memchr
00000000003bc948	cbz	x0, 0x3bc978
00000000003bc94c	mov	x20, x0
00000000003bc950	ldr	w8, [x0]
00000000003bc954	eor	w8, w8, w24
00000000003bc958	ldur	w9, [x0, #0x3]
00000000003bc95c	eor	w9, w9, w25
00000000003bc960	orr	w8, w8, w9
00000000003bc964	cbz	w8, 0x3bc97c
00000000003bc968	add	x0, x20, #0x1
00000000003bc96c	sub	x8, x22, x0
00000000003bc970	cmp	x8, #0x6
00000000003bc974	b.gt	0x3bc93c
00000000003bc978	mov	x20, x22
00000000003bc97c	tbz	w23, #0x1f, 0x3bc988
00000000003bc980	mov	x0, x19
00000000003bc984	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bc988	sub	x8, x20, x21
00000000003bc98c	cmp	x20, x22
00000000003bc990	mov	x9, #-0x1
00000000003bc994	ccmp	x8, x9, #0x4, ne
00000000003bc998	cset	w0, ne
00000000003bc99c	ldp	x29, x30, [sp, #0x60]
00000000003bc9a0	ldp	x20, x19, [sp, #0x50]
00000000003bc9a4	ldp	x22, x21, [sp, #0x40]
00000000003bc9a8	ldp	x24, x23, [sp, #0x30]
00000000003bc9ac	ldp	x26, x25, [sp, #0x20]
00000000003bc9b0	add	sp, sp, #0x70
00000000003bc9b4	ret
```

### `JcampCompound::IsNTupleFormat()`

- **符号原名**：`__ZN13JcampCompound14IsNTupleFormatEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000003bd33c	sub	sp, sp, #0x40
00000000003bd340	stp	x20, x19, [sp, #0x20]
00000000003bd344	stp	x29, x30, [sp, #0x30]
00000000003bd348	add	x29, sp, #0x30
00000000003bd34c	ldrb	w8, [x0, #0x8]
00000000003bd350	cbz	w8, 0x3bd3a0
00000000003bd354	ldr	x8, [x0, #0x10]
00000000003bd358	add	x0, x8, #0x18
00000000003bd35c	adrp	x1, 629 ; 0x632000
00000000003bd360	add	x1, x1, #0xfc ; literal pool for: "data class"
00000000003bd364	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd368	mov	x19, x0
00000000003bd36c	adrp	x1, 629 ; 0x632000
00000000003bd370	add	x1, x1, #0x107 ; literal pool for: "ntuples"
00000000003bd374	add	x0, sp, #0x8
00000000003bd378	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd37c	add	x1, sp, #0x8
00000000003bd380	mov	x0, x19
00000000003bd384	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd388	mov	x19, x0
00000000003bd38c	ldrsb	w8, [sp, #0x1f]
00000000003bd390	tbz	w8, #0x1f, 0x3bd3a4
00000000003bd394	ldr	x0, [sp, #0x8]
00000000003bd398	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd39c	b	0x3bd3a4
00000000003bd3a0	mov	w19, #0x0
00000000003bd3a4	mov	x0, x19
00000000003bd3a8	ldp	x29, x30, [sp, #0x30]
00000000003bd3ac	ldp	x20, x19, [sp, #0x20]
00000000003bd3b0	add	sp, sp, #0x40
00000000003bd3b4	ret
00000000003bd3b8	mov	x19, x0
00000000003bd3bc	ldrsb	w8, [sp, #0x1f]
00000000003bd3c0	tbz	w8, #0x1f, 0x3bd3cc
00000000003bd3c4	ldr	x0, [sp, #0x8]
00000000003bd3c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd3cc	mov	x0, x19
00000000003bd3d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `JcampCompound::GetNumSpectra()`

- **符号原名**：`__ZN13JcampCompound13GetNumSpectraEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003bd2d0	stp	x22, x21, [sp, #-0x30]!
00000000003bd2d4	stp	x20, x19, [sp, #0x10]
00000000003bd2d8	stp	x29, x30, [sp, #0x20]
00000000003bd2dc	add	x29, sp, #0x20
00000000003bd2e0	mov	x19, x0
00000000003bd2e4	bl	__ZN13JcampCompound14IsNTupleFormatEv
00000000003bd2e8	tbz	w0, #0x0, 0x3bd2f4
00000000003bd2ec	mov	w19, #0x2
00000000003bd2f0	b	0x3bd328
00000000003bd2f4	add	x20, x19, #0x18
00000000003bd2f8	ldr	x21, [x19, #0x20]
00000000003bd2fc	cmp	x21, x20
00000000003bd300	b.eq	0x3bd324
00000000003bd304	mov	w19, #0x0
00000000003bd308	add	x0, x21, #0x10
00000000003bd30c	bl	__ZNK11JcampSimple10IsSpectrumEv
00000000003bd310	add	w19, w19, w0
00000000003bd314	ldr	x21, [x21, #0x8]
00000000003bd318	cmp	x21, x20
00000000003bd31c	b.ne	0x3bd308
00000000003bd320	b	0x3bd328
00000000003bd324	mov	w19, #0x0
00000000003bd328	mov	x0, x19
00000000003bd32c	ldp	x29, x30, [sp, #0x20]
00000000003bd330	ldp	x20, x19, [sp, #0x10]
00000000003bd334	ldp	x22, x21, [sp], #0x30
00000000003bd338	ret
```

### `JcampCompound::~JcampCompound()`

- **符号原名**：`__ZN13JcampCompoundD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000000debd4	stp	x20, x19, [sp, #-0x20]!
00000000000debd8	stp	x29, x30, [sp, #0x10]
00000000000debdc	add	x29, sp, #0x10
00000000000debe0	mov	x19, x0
00000000000debe4	adrp	x8, 1444 ; 0x682000
00000000000debe8	add	x8, x8, #0x498
00000000000debec	add	x8, x8, #0x10
00000000000debf0	str	x8, [x0]
00000000000debf4	ldr	x0, [x0, #0x60]
00000000000debf8	cbz	x0, 0xdec00
00000000000debfc	bl	0x575998 ; symbol stub for: __ZdaPv
00000000000dec00	ldrsb	w8, [x19, #0x5f]
00000000000dec04	tbz	w8, #0x1f, 0xdec10
00000000000dec08	ldr	x0, [x19, #0x48]
00000000000dec0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000dec10	add	x0, x19, #0x18
00000000000dec14	bl	__ZNSt3__110__list_impI11JcampSimpleNS_9allocatorIS1_EEE5clearEv
00000000000dec18	mov	x0, x19
00000000000dec1c	ldp	x29, x30, [sp, #0x10]
00000000000dec20	ldp	x20, x19, [sp], #0x20
00000000000dec24	ret
```

### `JcampCompound::~JcampCompound()`

- **符号原名**：`__ZN13JcampCompoundD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000debc0	stp	x29, x30, [sp, #-0x10]!
00000000000debc4	mov	x29, sp
00000000000debc8	bl	__ZN13JcampCompoundD2Ev
00000000000debcc	ldp	x29, x30, [sp], #0x10
00000000000debd0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`CDTextImplMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDTextImplMac::CDTextImplMac(CDText const*)` | 4 | Trivial/Inline |
| `CDTextImplMac::CDTextImplMac(CDText const*)` | 4 | Trivial/Inline |
| `CDTextImplMac::VerifyLanguageSettings()` | 1 | Trivial/Inline |
| `CDTextImplMac::CopyStylesWithUpdatesByComparingToBase(std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&, std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&) const` | 177 | Complex |
| `CDTextImplMac::~CDTextImplMac()` | 1 | Trivial/Inline |
| `CDTextImplMac::~CDTextImplMac()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDTextImplMac::CopyStylesWithUpdatesByComparingToBase(std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&, std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&) const`

- **符号原名**：`__ZNK13CDTextImplMac38CopyStylesWithUpdatesByComparingToBaseERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEES7_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：177 行

```asm
00000000004a7c80	sub	sp, sp, #0xa0
00000000004a7c84	stp	x28, x27, [sp, #0x40]
00000000004a7c88	stp	x26, x25, [sp, #0x50]
00000000004a7c8c	stp	x24, x23, [sp, #0x60]
00000000004a7c90	stp	x22, x21, [sp, #0x70]
00000000004a7c94	stp	x20, x19, [sp, #0x80]
00000000004a7c98	stp	x29, x30, [sp, #0x90]
00000000004a7c9c	add	x29, sp, #0x90
00000000004a7ca0	mov	x19, x8
00000000004a7ca4	stp	xzr, xzr, [x8]
00000000004a7ca8	str	xzr, [x8, #0x10]
00000000004a7cac	ldp	x26, x8, [x1]
00000000004a7cb0	str	x8, [sp, #0x8]
00000000004a7cb4	cmp	x26, x8
00000000004a7cb8	b.eq	0x4a7eb0
00000000004a7cbc	mov	x20, x2
00000000004a7cc0	add	x8, sp, #0x10
00000000004a7cc4	add	x21, x8, #0x14
00000000004a7cc8	adrp	x28, 545 ; 0x6c8000
00000000004a7ccc	ldr	q0, [x26]
00000000004a7cd0	ldrb	w8, [x26, #0x10]
00000000004a7cd4	strb	w8, [sp, #0x20]
00000000004a7cd8	str	q0, [sp, #0x10]
00000000004a7cdc	add	x1, x26, #0x14
00000000004a7ce0	mov	x0, x21
00000000004a7ce4	bl	__ZN7CDColorC1ERKS_
00000000004a7ce8	ldp	x8, x9, [x20]
00000000004a7cec	cmp	x8, x9
00000000004a7cf0	b.eq	0x4a7d20
00000000004a7cf4	ldrh	w10, [sp, #0x10]
00000000004a7cf8	ldrh	w11, [sp, #0x12]
00000000004a7cfc	ldrh	w12, [x8]
00000000004a7d00	cmp	w12, w10
00000000004a7d04	b.ne	0x4a7d14
00000000004a7d08	ldrh	w12, [x8, #0x2]
00000000004a7d0c	cmp	w12, w11
00000000004a7d10	b.ne	0x4a7d28
00000000004a7d14	add	x8, x8, #0x28
00000000004a7d18	cmp	x8, x9
00000000004a7d1c	b.ne	0x4a7cfc
00000000004a7d20	mov	w25, #0x1
00000000004a7d24	b	0x4a7d2c
00000000004a7d28	mov	w25, #0x0
00000000004a7d2c	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
00000000004a7d30	ldrsh	w1, [sp, #0x12]
00000000004a7d34	bl	__ZNK11FontService12IDToNameWideEs
00000000004a7d38	mov	x2, x0
00000000004a7d3c	adrp	x8, 545 ; 0x6c8000
00000000004a7d40	ldr	x0, [x8, #0x820] ; Objc class ref: bad class ref
00000000004a7d44	movi	d0, #0000000000000000
00000000004a7d48	bl	"_objc_msgSend$fontWithName:size:"
00000000004a7d4c	mov	x29, x29
00000000004a7d50	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004a7d54	mov	x22, x0
00000000004a7d58	ldr	x0, [x28, #0x848]
00000000004a7d5c	bl	_objc_msgSend$sharedFontManager
00000000004a7d60	mov	x29, x29
00000000004a7d64	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004a7d68	mov	x24, x0
00000000004a7d6c	mov	x2, x22
00000000004a7d70	bl	"_objc_msgSend$traitsOfFont:"
00000000004a7d74	mov	x23, x0
00000000004a7d78	mov	x0, x24
00000000004a7d7c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004a7d80	ldrb	w27, [sp, #0x20]
00000000004a7d84	tbnz	w25, #0x0, 0x4a7da4
00000000004a7d88	and	w8, w27, #0xfe
00000000004a7d8c	bfxil	w8, w23, #1, #1
00000000004a7d90	orr	w9, w8, #0x2
00000000004a7d94	and	w8, w8, #0xfffffffd
00000000004a7d98	tst	x23, #0x1
00000000004a7d9c	csel	w27, w8, w9, eq
00000000004a7da0	strb	w27, [sp, #0x20]
00000000004a7da4	ldr	x0, [x28, #0x848]
00000000004a7da8	bl	_objc_msgSend$sharedFontManager
00000000004a7dac	mov	x29, x29
00000000004a7db0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004a7db4	mov	x24, x0
00000000004a7db8	lsl	w8, w23, #1
00000000004a7dbc	and	x8, x8, #0x4
00000000004a7dc0	tst	w27, #0x1
00000000004a7dc4	mov	w9, #0x2
00000000004a7dc8	csel	x8, x8, x9, eq
00000000004a7dcc	lsl	w9, w23, #24
00000000004a7dd0	and	x9, x9, #0x1000000
00000000004a7dd4	tst	w27, #0x2
00000000004a7dd8	csinc	x9, x9, xzr, eq
00000000004a7ddc	orr	x3, x8, x9
00000000004a7de0	mov	x2, x22
00000000004a7de4	bl	"_objc_msgSend$convertFont:toHaveTrait:"
00000000004a7de8	mov	x29, x29
00000000004a7dec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004a7df0	mov	x23, x0
00000000004a7df4	mov	x0, x24
00000000004a7df8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004a7dfc	ldr	x0, [x28, #0x848]
00000000004a7e00	bl	_objc_msgSend$sharedFontManager
00000000004a7e04	mov	x29, x29
00000000004a7e08	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004a7e0c	mov	x25, x0
00000000004a7e10	mov	x2, x23
00000000004a7e14	bl	"_objc_msgSend$traitsOfFont:"
00000000004a7e18	mov	x24, x0
00000000004a7e1c	mov	x0, x25
00000000004a7e20	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004a7e24	mov	x0, x23
00000000004a7e28	bl	_objc_msgSend$fontFamilyType
00000000004a7e2c	strh	w0, [sp, #0x12]
00000000004a7e30	tbz	w24, #0x1, 0x4a7e40
00000000004a7e34	ldrb	w8, [sp, #0x20]
00000000004a7e38	orr	w8, w8, #0x1
00000000004a7e3c	strb	w8, [sp, #0x20]
00000000004a7e40	tbz	w24, #0x0, 0x4a7e50
00000000004a7e44	ldrb	w8, [sp, #0x20]
00000000004a7e48	orr	w8, w8, #0x2
00000000004a7e4c	strb	w8, [sp, #0x20]
00000000004a7e50	ldp	x24, x8, [x19, #0x8]
00000000004a7e54	cmp	x24, x8
00000000004a7e58	b.eq	0x4a7e84
00000000004a7e5c	ldr	q0, [sp, #0x10]
00000000004a7e60	ldrb	w8, [sp, #0x20]
00000000004a7e64	strb	w8, [x24, #0x10]
00000000004a7e68	str	q0, [x24]
00000000004a7e6c	add	x0, x24, #0x14
00000000004a7e70	mov	x1, x21
00000000004a7e74	bl	__ZN7CDColorC1ERKS_
00000000004a7e78	add	x8, x24, #0x28
00000000004a7e7c	str	x8, [x19, #0x8]
00000000004a7e80	b	0x4a7e90
00000000004a7e84	add	x1, sp, #0x10
00000000004a7e88	mov	x0, x19
00000000004a7e8c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000004a7e90	mov	x0, x23
00000000004a7e94	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004a7e98	mov	x0, x22
00000000004a7e9c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004a7ea0	add	x26, x26, #0x28
00000000004a7ea4	ldr	x8, [sp, #0x8]
00000000004a7ea8	cmp	x26, x8
00000000004a7eac	b.ne	0x4a7ccc
00000000004a7eb0	ldp	x29, x30, [sp, #0x90]
00000000004a7eb4	ldp	x20, x19, [sp, #0x80]
00000000004a7eb8	ldp	x22, x21, [sp, #0x70]
00000000004a7ebc	ldp	x24, x23, [sp, #0x60]
00000000004a7ec0	ldp	x26, x25, [sp, #0x50]
00000000004a7ec4	ldp	x28, x27, [sp, #0x40]
00000000004a7ec8	add	sp, sp, #0xa0
00000000004a7ecc	ret
00000000004a7ed0	mov	x20, x0
00000000004a7ed4	str	x24, [x19, #0x8]
00000000004a7ed8	b	0x4a7f1c
00000000004a7edc	mov	x20, x0
00000000004a7ee0	mov	x0, x25
00000000004a7ee4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004a7ee8	b	0x4a7f1c
00000000004a7eec	b	0x4a7ef4
00000000004a7ef0	b	0x4a7f00
00000000004a7ef4	mov	x20, x0
00000000004a7ef8	mov	x0, x24
00000000004a7efc	b	0x4a7f20
00000000004a7f00	mov	x20, x0
00000000004a7f04	b	0x4a7f24
00000000004a7f08	b	0x4a7f10
00000000004a7f0c	b	0x4a7f10
00000000004a7f10	mov	x20, x0
00000000004a7f14	b	0x4a7f2c
00000000004a7f18	mov	x20, x0
00000000004a7f1c	mov	x0, x23
00000000004a7f20	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004a7f24	mov	x0, x22
00000000004a7f28	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004a7f2c	ldr	x0, [x19]
00000000004a7f30	cbz	x0, 0x4a7f3c
00000000004a7f34	str	x0, [x19, #0x8]
00000000004a7f38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a7f3c	mov	x0, x20
00000000004a7f40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


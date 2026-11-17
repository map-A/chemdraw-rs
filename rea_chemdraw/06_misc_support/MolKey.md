# 类反汇编规范：`MolKey`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：32

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MolKey::Width_InBytes() const` | 19 | Medium |
| `MolKey::MolKey(unsigned short)` | 49 | Complex |
| `MolKey::Zero()` | 3 | Trivial/Inline |
| `MolKey::SetScreenParameters_mk(ScreenParameters const&)` | 43 | Complex |
| `MolKey::MolKey(unsigned short)` | 1 | Trivial/Inline |
| `MolKey::MolKey(MolKey const&)` | 32 | Medium |
| `MolKey::operator=(MolKey const&)` | 37 | Complex |
| `MolKey::MolKey(MolKey const&)` | 1 | Trivial/Inline |
| `MolKey::~MolKey()` | 18 | Medium |
| `MolKey::~MolKey()` | 1 | Trivial/Inline |
| `MolKey::MolKey(long long, unsigned int, ScreenParameters const&, void const*, unsigned int, unsigned short, unsigned short)` | 64 | Complex |
| `MolKey::GetVersion() const` | 3 | Trivial/Inline |
| `MolKey::MolKey(long long, unsigned int, ScreenParameters const&, void const*, unsigned int, unsigned short, unsigned short)` | 1 | Trivial/Inline |
| `MolKey::GetLocalBuffer() const` | 34 | Complex |
| `MolKey::UnpackFromBuffer(char*)` | 2 | Trivial/Inline |
| `MolKey::Decode()` | 162 | Complex |
| `MolKey::PackToBuffer() const` | 12 | Medium |
| `MolKey::Encode() const` | 120 | Complex |
| `MolKey::GetScreen() const` | 27 | Medium |
| `MolKey::SetScreen(ccSet const&)` | 7 | Medium |
| `MolKey::Serialize(std::__1::basic_istream<char, std::__1::char_traits<char>>&, unsigned short)` | 76 | Complex |
| `MolKey::Serialize(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 58 | Complex |
| `MolKey::DumpHeader(bool) const` | 138 | Complex |
| `MolKey::Dump(long, bool, bool, unsigned int) const` | 253 | Complex |
| `MolKey::MFKeyToAscii(unsigned int)` | 98 | Complex |
| `MolKey::MFKeyScreenMask(int)` | 16 | Medium |
| `MolKey::MakeMFKey(ccFormula const&, bool, bool)` | 89 | Complex |
| `MolKey::Pack(unsigned int*, int, int, int)` | 10 | Medium |
| `MolKey::MFKeyIfOther(ccFormula const&, bool)` | 101 | Complex |
| `MolKey::ExtractBits(unsigned int*, int)` | 8 | Medium |
| `MolKey::MFKeyOverflows(unsigned int)` | 25 | Medium |
| `MolKey::ScreenByMFKey(ccFormulaQuery const&, unsigned int, bool, bool, bool, bool*)` | 297 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MolKey::ScreenByMFKey(ccFormulaQuery const&, unsigned int, bool, bool, bool, bool*)`

- **符号原名**：`__ZN6MolKey13ScreenByMFKeyERK14ccFormulaQueryjbbbPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：297 行

```asm
00000000003e3a64	sub	sp, sp, #0x140
00000000003e3a68	stp	d11, d10, [sp, #0xc0]
00000000003e3a6c	stp	d9, d8, [sp, #0xd0]
00000000003e3a70	stp	x28, x27, [sp, #0xe0]
00000000003e3a74	stp	x26, x25, [sp, #0xf0]
00000000003e3a78	stp	x24, x23, [sp, #0x100]
00000000003e3a7c	stp	x22, x21, [sp, #0x110]
00000000003e3a80	stp	x20, x19, [sp, #0x120]
00000000003e3a84	stp	x29, x30, [sp, #0x130]
00000000003e3a88	add	x29, sp, #0x130
00000000003e3a8c	mov	x19, x5
00000000003e3a90	mov	x25, x4
00000000003e3a94	mov	x24, x3
00000000003e3a98	mov	x22, x2
00000000003e3a9c	mov	x21, x1
00000000003e3aa0	mov	x20, x0
00000000003e3aa4	strb	wzr, [x5]
00000000003e3aa8	add	x0, sp, #0x60
00000000003e3aac	mov	w1, #-0x1
00000000003e3ab0	bl	__ZN5ccSetC1Ei
00000000003e3ab4	add	x0, sp, #0x8
00000000003e3ab8	mov	w1, #-0x1
00000000003e3abc	bl	__ZN5ccSetC1Ei
00000000003e3ac0	mov	x0, x21
00000000003e3ac4	bl	__ZN6MolKey14MFKeyOverflowsEj
00000000003e3ac8	mov	x23, x0
00000000003e3acc	cbz	w25, 0x3e3ae4
00000000003e3ad0	cbz	w23, 0x3e3ae4
00000000003e3ad4	add	x0, sp, #0x60
00000000003e3ad8	mov	w1, #0xe3
00000000003e3adc	mov	w2, #0x1
00000000003e3ae0	bl	__ZN5ccSet6SetMemEib
00000000003e3ae4	ldr	x26, [x20, #0x8]
00000000003e3ae8	add	x25, x20, #0x10
00000000003e3aec	cmp	x26, x25
00000000003e3af0	b.eq	0x3e3bc4
00000000003e3af4	ldr	w8, [x26, #0x34]
00000000003e3af8	cbz	w8, 0x3e3b40
00000000003e3afc	cbz	w24, 0x3e3b14
00000000003e3b00	ldr	x9, [x26, #0x28]
00000000003e3b04	ldr	d0, [x9, #0x8]
00000000003e3b08	fcvtzs	w9, d0
00000000003e3b0c	cmp	w8, w9
00000000003e3b10	b.le	0x3e3b40
00000000003e3b14	add	x0, sp, #0x60
00000000003e3b18	mov	w1, #0xe3
00000000003e3b1c	mov	w2, #0x1
00000000003e3b20	bl	__ZN5ccSet6SetMemEib
00000000003e3b24	ldr	d0, [x26, #0x38]
00000000003e3b28	fcmp	d0, #0.0
00000000003e3b2c	b.le	0x3e3b40
00000000003e3b30	add	x0, sp, #0x8
00000000003e3b34	mov	w1, #0xe3
00000000003e3b38	mov	w2, #0x1
00000000003e3b3c	bl	__ZN5ccSet6SetMemEib
00000000003e3b40	ldr	w1, [x26, #0x30]
00000000003e3b44	cbz	w22, 0x3e3b64
00000000003e3b48	cmp	w1, #0x1
00000000003e3b4c	b.ne	0x3e3b64
00000000003e3b50	ldr	w8, [x26, #0x34]
00000000003e3b54	and	w8, w8, #0xfffffffe
00000000003e3b58	cmp	w8, #0x2
00000000003e3b5c	b.eq	0x3e3b8c
00000000003e3b60	mov	w1, #0x1
00000000003e3b64	add	x0, sp, #0x60
00000000003e3b68	mov	w2, #0x1
00000000003e3b6c	bl	__ZN5ccSet6SetMemEib
00000000003e3b70	ldr	d0, [x26, #0x38]
00000000003e3b74	fcmp	d0, #0.0
00000000003e3b78	b.le	0x3e3b8c
00000000003e3b7c	ldr	w1, [x26, #0x30]
00000000003e3b80	add	x0, sp, #0x8
00000000003e3b84	mov	w2, #0x1
00000000003e3b88	bl	__ZN5ccSet6SetMemEib
00000000003e3b8c	ldr	x9, [x26, #0x8]
00000000003e3b90	cbz	x9, 0x3e3ba4
00000000003e3b94	mov	x8, x9
00000000003e3b98	ldr	x9, [x9]
00000000003e3b9c	cbnz	x9, 0x3e3b94
00000000003e3ba0	b	0x3e3bb8
00000000003e3ba4	ldr	x8, [x26, #0x10]
00000000003e3ba8	ldr	x9, [x8]
00000000003e3bac	cmp	x9, x26
00000000003e3bb0	mov	x26, x8
00000000003e3bb4	b.ne	0x3e3ba4
00000000003e3bb8	mov	x26, x8
00000000003e3bbc	cmp	x8, x25
00000000003e3bc0	b.ne	0x3e3af4
00000000003e3bc4	ldr	x28, [x20, #0x20]
00000000003e3bc8	add	x26, x20, #0x28
00000000003e3bcc	cmp	x28, x26
00000000003e3bd0	b.eq	0x3e3c74
00000000003e3bd4	adrp	x24, 1554 ; 0x9f5000
00000000003e3bd8	add	x24, x24, #0x780
00000000003e3bdc	mov	w27, #0x1
00000000003e3be0	add	x1, x28, #0x20
00000000003e3be4	mov	x0, x24
00000000003e3be8	bl	__ZNK15ccPeriodicTable11GetAtomicNoERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e3bec	mov	x25, x0
00000000003e3bf0	sub	w8, w0, #0xdc
00000000003e3bf4	cmp	w8, #0x4
00000000003e3bf8	ccmp	w8, #0x1, #0x4, ls
00000000003e3bfc	b.eq	0x3e3c40
00000000003e3c00	strb	w27, [x19]
00000000003e3c04	ldr	x9, [x28, #0x8]
00000000003e3c08	cbz	x9, 0x3e3c1c
00000000003e3c0c	mov	x8, x9
00000000003e3c10	ldr	x9, [x9]
00000000003e3c14	cbnz	x9, 0x3e3c0c
00000000003e3c18	b	0x3e3c30
00000000003e3c1c	ldr	x8, [x28, #0x10]
00000000003e3c20	ldr	x9, [x8]
00000000003e3c24	cmp	x9, x28
00000000003e3c28	mov	x28, x8
00000000003e3c2c	b.ne	0x3e3c1c
00000000003e3c30	mov	x28, x8
00000000003e3c34	cmp	x8, x26
00000000003e3c38	b.ne	0x3e3be0
00000000003e3c3c	b	0x3e3c74
00000000003e3c40	cbz	w25, 0x3e3c04
00000000003e3c44	add	x0, sp, #0x60
00000000003e3c48	mov	x1, x25
00000000003e3c4c	mov	w2, #0x1
00000000003e3c50	bl	__ZN5ccSet6SetMemEib
00000000003e3c54	ldr	d0, [x28, #0x38]
00000000003e3c58	fcmp	d0, #0.0
00000000003e3c5c	b.le	0x3e3c04
00000000003e3c60	add	x0, sp, #0x8
00000000003e3c64	mov	x1, x25
00000000003e3c68	mov	w2, #0x1
00000000003e3c6c	bl	__ZN5ccSet6SetMemEib
00000000003e3c70	b	0x3e3c04
00000000003e3c74	mov	x24, #0x0
00000000003e3c78	eor	w8, w23, #0x1
00000000003e3c7c	str	w8, [sp, #0x4]
00000000003e3c80	eor	w25, w22, #0x1
00000000003e3c84	and	w27, w21, #0x7f
00000000003e3c88	lsr	w26, w21, #7
00000000003e3c8c	mov	w21, #0x6
00000000003e3c90	fmov	d9, #-0.50000000
00000000003e3c94	fmov	d10, #0.50000000
00000000003e3c98	adrp	x28, 1410 ; 0x965000
00000000003e3c9c	add	x28, x28, #0xc0c
00000000003e3ca0	cmp	w21, #0x1
00000000003e3ca4	cset	w8, ne
00000000003e3ca8	orr	w8, w25, w8
00000000003e3cac	sbfx	w22, w8, #0, #1
00000000003e3cb0	ldrb	w8, [x20, #0xf1]
00000000003e3cb4	cbnz	w8, 0x3e3ccc
00000000003e3cb8	mov	x0, x20
00000000003e3cbc	mov	x1, x21
00000000003e3cc0	mov	x2, x22
00000000003e3cc4	bl	__ZNK14ccFormulaQuery14ElementPresentEii
00000000003e3cc8	cbz	w0, 0x3e3de4
00000000003e3ccc	ldr	x8, [x20]
00000000003e3cd0	ldr	x8, [x8, #0x48]
00000000003e3cd4	mov	x0, x20
00000000003e3cd8	mov	x1, x21
00000000003e3cdc	mov	x2, x22
00000000003e3ce0	blr	x8
00000000003e3ce4	fmov	d8, d0
00000000003e3ce8	mov	x0, x20
00000000003e3cec	mov	x1, x21
00000000003e3cf0	mov	x2, x22
00000000003e3cf4	bl	__ZNK14ccFormulaQuery11GetRangeMaxEii
00000000003e3cf8	fcmp	d8, #0.0
00000000003e3cfc	fcsel	d1, d10, d9, gt
00000000003e3d00	fadd	d1, d8, d1
00000000003e3d04	fcvtzs	w8, d1
00000000003e3d08	fcmp	d0, #0.0
00000000003e3d0c	fcsel	d1, d10, d9, gt
00000000003e3d10	cmp	w27, w8
00000000003e3d14	cset	w9, ge
00000000003e3d18	orr	w9, w22, w9
00000000003e3d1c	ldr	w10, [sp, #0x4]
00000000003e3d20	orr	w9, w9, w10
00000000003e3d24	tbnz	w9, #0x0, 0x3e3d34
00000000003e3d28	mov	w8, #0x0
00000000003e3d2c	mov	w9, #0x1
00000000003e3d30	strb	w9, [x19]
00000000003e3d34	fadd	d0, d0, d1
00000000003e3d38	fcvtzs	w23, d0
00000000003e3d3c	add	x9, x28, x24
00000000003e3d40	ldr	w9, [x9, #0x8]
00000000003e3d44	cmp	w27, w9
00000000003e3d48	b.ge	0x3e3dac
00000000003e3d4c	cmp	w27, w8
00000000003e3d50	b.lt	0x3e3e24
00000000003e3d54	cmp	w27, w23
00000000003e3d58	b.le	0x3e3dd4
00000000003e3d5c	ldrb	w8, [x20, #0xf1]
00000000003e3d60	cbz	w8, 0x3e3d78
00000000003e3d64	mov	x0, x20
00000000003e3d68	mov	x1, x21
00000000003e3d6c	mov	x2, x22
00000000003e3d70	bl	__ZNK14ccFormulaQuery14ElementPresentEii
00000000003e3d74	tbz	w0, #0x0, 0x3e3e24
00000000003e3d78	mov	x0, x20
00000000003e3d7c	mov	x1, x21
00000000003e3d80	mov	w2, #0x0
00000000003e3d84	bl	__ZNK14ccFormulaQuery14ElementPresentEii
00000000003e3d88	cbz	w0, 0x3e3dd4
00000000003e3d8c	mov	x0, x20
00000000003e3d90	mov	x1, x21
00000000003e3d94	mov	w2, #0x0
00000000003e3d98	bl	__ZNK14ccFormulaQuery11GetRangeMaxEii
00000000003e3d9c	scvtf	d1, w23
00000000003e3da0	fcmp	d0, d1
00000000003e3da4	b.ne	0x3e3dd4
00000000003e3da8	b	0x3e3e24
00000000003e3dac	cmp	w9, w23
00000000003e3db0	b.gt	0x3e3e24
00000000003e3db4	cmp	w9, w8
00000000003e3db8	mov	w8, #0x869f
00000000003e3dbc	movk	w8, #0x1, lsl #16
00000000003e3dc0	ccmp	w23, w8, #0x8, ge
00000000003e3dc4	cset	w8, lt
00000000003e3dc8	ldrb	w9, [x19]
00000000003e3dcc	orr	w8, w9, w8
00000000003e3dd0	strb	w8, [x19]
00000000003e3dd4	add	x0, sp, #0x60
00000000003e3dd8	mov	x1, x21
00000000003e3ddc	mov	w2, #0x0
00000000003e3de0	bl	__ZN5ccSet6SetMemEib
00000000003e3de4	cbz	w26, 0x3e3e2c
00000000003e3de8	ldr	w8, [sp, #0xb0]
00000000003e3dec	cmn	w8, #0x1
00000000003e3df0	b.eq	0x3e3e60
00000000003e3df4	add	x8, x28, x24
00000000003e3df8	ldp	w21, w9, [x8, #0x10]
00000000003e3dfc	mov	w8, #-0x1
00000000003e3e00	lsl	w8, w8, w9
00000000003e3e04	bic	w27, w26, w8
00000000003e3e08	lsr	w26, w26, w9
00000000003e3e0c	add	x24, x24, #0x10
00000000003e3e10	cmp	w24, #0x80
00000000003e3e14	b.ne	0x3e3ca0
00000000003e3e18	mov	w20, #0x1
00000000003e3e1c	strb	w20, [x19]
00000000003e3e20	b	0x3e3e8c
00000000003e3e24	mov	w20, #0x0
00000000003e3e28	b	0x3e3e8c
00000000003e3e2c	ldr	d0, [x20, #0x38]
00000000003e3e30	fcmp	d0, #0.0
00000000003e3e34	b.ne	0x3e3e44
00000000003e3e38	ldr	d0, [x20, #0x40]
00000000003e3e3c	fcmp	d0, #0.0
00000000003e3e40	b.eq	0x3e3e4c
00000000003e3e44	mov	w8, #0x1
00000000003e3e48	strb	w8, [x19]
; ... (truncated 47 instructions)
```

### `MolKey::Dump(long, bool, bool, unsigned int) const`

- **符号原名**：`__ZNK6MolKey4DumpElbbj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：253 行

```asm
00000000003e3104	stp	x28, x27, [sp, #-0x60]!
00000000003e3108	stp	x26, x25, [sp, #0x10]
00000000003e310c	stp	x24, x23, [sp, #0x20]
00000000003e3110	stp	x22, x21, [sp, #0x30]
00000000003e3114	stp	x20, x19, [sp, #0x40]
00000000003e3118	stp	x29, x30, [sp, #0x50]
00000000003e311c	add	x29, sp, #0x50
00000000003e3120	sub	sp, sp, #0x210
00000000003e3124	mov	x20, x4
00000000003e3128	mov	x19, x3
00000000003e312c	mov	x22, x1
00000000003e3130	mov	x21, x0
00000000003e3134	adrp	x8, 1473 ; 0x9a4000
00000000003e3138	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003e313c	ldr	x8, [x8]
00000000003e3140	stur	x8, [x29, #-0x58]
00000000003e3144	cbz	w2, 0x3e3158
00000000003e3148	cmp	w20, #0x0
00000000003e314c	cset	w1, ne
00000000003e3150	mov	x0, x21
00000000003e3154	bl	__ZNK6MolKey10DumpHeaderEb
00000000003e3158	add	x8, sp, #0xb0
00000000003e315c	mov	x0, x21
00000000003e3160	bl	__ZNK6MolKey9GetScreenEv
00000000003e3164	cbz	x22, 0x3e3198
00000000003e3168	adrp	x1, 1349 ; 0x928000
00000000003e316c	add	x1, x1, #0x77c ; literal pool for: "%6d"
00000000003e3170	add	x23, sp, #0x98
00000000003e3174	add	x8, sp, #0x98
00000000003e3178	mov	x0, x22
00000000003e317c	bl	__ZN2cs8NumToStrEiPKc
00000000003e3180	ldrb	w8, [sp, #0xaf]
00000000003e3184	sxtb	w8, w8
00000000003e3188	ldr	x9, [sp, #0x98]
00000000003e318c	cmp	w8, #0x0
00000000003e3190	csel	x8, x9, x23, lt
00000000003e3194	b	0x3e31b4
00000000003e3198	mov	w8, #0x6
00000000003e319c	strb	w8, [sp, #0xaf]
00000000003e31a0	mov	w8, #0x20202020
00000000003e31a4	str	w8, [sp, #0x98]
00000000003e31a8	strh	w8, [sp, #0x9c]
00000000003e31ac	strb	wzr, [sp, #0x9e]
00000000003e31b0	add	x8, sp, #0x98
00000000003e31b4	ldrh	w9, [x21, #0x12]
00000000003e31b8	sxth	w9, w9
00000000003e31bc	ldr	x10, [x21, #0x98]
00000000003e31c0	ldrh	w10, [x10, #0x4]
00000000003e31c4	tst	w9, #0x4000
00000000003e31c8	mov	w11, #0x52
00000000003e31cc	mov	w12, #0x20
00000000003e31d0	csel	w13, w12, w11, eq
00000000003e31d4	mov	w14, #0x44
00000000003e31d8	cmp	w9, #0x0
00000000003e31dc	csel	w15, w14, w12, lt
00000000003e31e0	tst	w9, #0x2000
00000000003e31e4	mov	w16, #0x53
00000000003e31e8	csel	w16, w12, w16, eq
00000000003e31ec	tst	w9, #0x4000
00000000003e31f0	csel	w11, w12, w11, eq
00000000003e31f4	cmp	w9, #0x0
00000000003e31f8	csel	w14, w14, w12, lt
00000000003e31fc	cmp	w10, #0x1a
00000000003e3200	csel	w10, w15, w14, hi
00000000003e3204	csel	w11, w13, w11, hi
00000000003e3208	csel	w12, w16, w12, hi
00000000003e320c	stp	x11, x12, [sp, #0x10]
00000000003e3210	stp	x8, x10, [sp]
00000000003e3214	tst	w9, #0x400
00000000003e3218	mov	w8, #0x41
00000000003e321c	mov	w10, #0x20
00000000003e3220	csel	x8, x10, x8, eq
00000000003e3224	str	x8, [sp, #0x30]
00000000003e3228	tst	w9, #0x800
00000000003e322c	mov	w8, #0x33
00000000003e3230	csel	x8, x10, x8, eq
00000000003e3234	tst	w9, #0x1000
00000000003e3238	mov	w9, #0x43
00000000003e323c	csel	x9, x10, x9, eq
00000000003e3240	stp	x9, x8, [sp, #0x20]
00000000003e3244	adrp	x2, 1349 ; 0x928000
00000000003e3248	add	x2, x2, #0x780 ; literal pool for: "%6s %c%c%c%c%c%c"
00000000003e324c	sub	x0, x29, #0xd8
00000000003e3250	mov	w1, #0x80
00000000003e3254	bl	0x889940 ; symbol stub for: _snprintf
00000000003e3258	ldr	x23, [x21]
00000000003e325c	ldr	w24, [x21, #0xc]
00000000003e3260	ldr	w22, [sp, #0x104]
00000000003e3264	tbz	w22, #0x1f, 0x3e3278
00000000003e3268	add	x0, sp, #0xb0
00000000003e326c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003e3270	mov	x22, x0
00000000003e3274	str	w0, [sp, #0x104]
00000000003e3278	ldrh	w25, [x21, #0x10]
00000000003e327c	cbz	w20, 0x3e32ec
00000000003e3280	add	x0, sp, #0x58
00000000003e3284	mov	x1, x20
00000000003e3288	bl	__ZN13csCompactTime4LoadEj
00000000003e328c	ldr	x8, [sp, #0x60]
00000000003e3290	str	x8, [sp, #0x40]
00000000003e3294	mov	w0, #0x3
00000000003e3298	bl	__Z15csGetDateFormat12csDateFormat
00000000003e329c	mov	x1, x0
00000000003e32a0	add	x8, sp, #0x68
00000000003e32a4	add	x0, sp, #0x40
00000000003e32a8	bl	__Z12csDateStringRKlPKc
00000000003e32ac	adrp	x1, 1336 ; 0x91b000
00000000003e32b0	add	x1, x1, #0xbf0 ; literal pool for: "  "
00000000003e32b4	add	x0, sp, #0x68
00000000003e32b8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003e32bc	ldr	q0, [x0]
00000000003e32c0	ldr	x8, [x0, #0x10]
00000000003e32c4	str	x8, [sp, #0x90]
00000000003e32c8	str	q0, [sp, #0x80]
00000000003e32cc	stp	xzr, xzr, [x0, #0x8]
00000000003e32d0	str	xzr, [x0]
00000000003e32d4	ldrsb	w8, [sp, #0x97]
00000000003e32d8	ldr	x9, [sp, #0x80]
00000000003e32dc	cmp	w8, #0x0
00000000003e32e0	add	x8, sp, #0x80
00000000003e32e4	csel	x26, x9, x8, lt
00000000003e32e8	b	0x3e32f4
00000000003e32ec	adrp	x26, 1330 ; 0x915000
00000000003e32f0	add	x26, x26, #0x2f9 ; literal pool for: ""
00000000003e32f4	ldr	w0, [x21, #0x8]
00000000003e32f8	add	x21, sp, #0x40
00000000003e32fc	add	x8, sp, #0x40
00000000003e3300	bl	__ZN6MolKey12MFKeyToAsciiEj
00000000003e3304	ldrsb	w8, [sp, #0x57]
00000000003e3308	ldr	x9, [sp, #0x40]
00000000003e330c	cmp	w8, #0x0
00000000003e3310	csel	x8, x9, x21, lt
00000000003e3314	stp	x26, x8, [sp, #0x20]
00000000003e3318	stp	x22, x25, [sp, #0x10]
00000000003e331c	stp	x23, x24, [sp]
00000000003e3320	adrp	x2, 1349 ; 0x928000
00000000003e3324	add	x2, x2, #0x791 ; literal pool for: "%9lld %7d %6d %7d  %s%s"
00000000003e3328	add	x0, sp, #0x108
00000000003e332c	mov	w1, #0x80
00000000003e3330	bl	0x889940 ; symbol stub for: _snprintf
00000000003e3334	ldrsb	w8, [sp, #0x57]
00000000003e3338	tbz	w8, #0x1f, 0x3e3344
00000000003e333c	ldr	x0, [sp, #0x40]
00000000003e3340	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e3344	cbz	w20, 0x3e3368
00000000003e3348	ldrsb	w8, [sp, #0x97]
00000000003e334c	tbz	w8, #0x1f, 0x3e3358
00000000003e3350	ldr	x0, [sp, #0x80]
00000000003e3354	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e3358	ldrsb	w8, [sp, #0x7f]
00000000003e335c	tbz	w8, #0x1f, 0x3e3368
00000000003e3360	ldr	x0, [sp, #0x68]
00000000003e3364	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e3368	adrp	x0, 1554 ; 0x9f5000
00000000003e336c	add	x0, x0, #0x968
00000000003e3370	sub	x1, x29, #0xd8
00000000003e3374	bl	__ZN8ccOutputlsEPKc
00000000003e3378	add	x1, sp, #0x108
00000000003e337c	bl	__ZN8ccOutputlsEPKc
00000000003e3380	mov	x20, x0
00000000003e3384	ldr	w8, [x0, #0x74]
00000000003e3388	cbnz	w8, 0x3e33e0
00000000003e338c	ldr	x8, [x20, #0x78]!
00000000003e3390	ldur	x8, [x8, #-0x18]
00000000003e3394	add	x0, x20, x8
00000000003e3398	add	x8, sp, #0x40
00000000003e339c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003e33a0	adrp	x1, 1473 ; 0x9a4000
00000000003e33a4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003e33a8	add	x0, sp, #0x40
00000000003e33ac	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003e33b0	ldr	x8, [x0]
00000000003e33b4	ldr	x8, [x8, #0x38]
00000000003e33b8	mov	w1, #0xa
00000000003e33bc	blr	x8
00000000003e33c0	mov	x21, x0
00000000003e33c4	add	x0, sp, #0x40
00000000003e33c8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003e33cc	mov	x0, x20
00000000003e33d0	mov	x1, x21
00000000003e33d4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003e33d8	mov	x0, x20
00000000003e33dc	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003e33e0	cbz	w19, 0x3e3430
00000000003e33e4	adrp	x0, 1554 ; 0x9f5000
00000000003e33e8	add	x0, x0, #0x968
00000000003e33ec	adrp	x1, 1349 ; 0x928000
00000000003e33f0	add	x1, x1, #0x7a9 ; literal pool for: "Screen ("
00000000003e33f4	bl	__ZN8ccOutputlsEPKc
00000000003e33f8	mov	x19, x0
00000000003e33fc	ldr	w1, [sp, #0x104]
00000000003e3400	tbz	w1, #0x1f, 0x3e3414
00000000003e3404	add	x0, sp, #0xb0
00000000003e3408	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003e340c	mov	x1, x0
00000000003e3410	str	w1, [sp, #0x104]
00000000003e3414	mov	x0, x19
00000000003e3418	bl	__ZN8ccOutputlsEi
00000000003e341c	adrp	x1, 1349 ; 0x928000
00000000003e3420	add	x1, x1, #0x7b2 ; literal pool for: " bits): "
00000000003e3424	bl	__ZN8ccOutputlsEPKc
00000000003e3428	add	x0, sp, #0xb0
00000000003e342c	bl	__ZNK5ccSet4DumpEv
00000000003e3430	ldrsb	w8, [sp, #0xaf]
00000000003e3434	tbz	w8, #0x1f, 0x3e3440
00000000003e3438	ldr	x0, [sp, #0x98]
00000000003e343c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e3440	add	x0, sp, #0xb0
00000000003e3444	bl	__ZN5ccSetD1Ev
00000000003e3448	ldur	x8, [x29, #-0x58]
00000000003e344c	adrp	x9, 1473 ; 0x9a4000
00000000003e3450	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003e3454	ldr	x9, [x9]
00000000003e3458	cmp	x9, x8
00000000003e345c	b.ne	0x3e3480
00000000003e3460	add	sp, sp, #0x210
00000000003e3464	ldp	x29, x30, [sp, #0x50]
00000000003e3468	ldp	x20, x19, [sp, #0x40]
00000000003e346c	ldp	x22, x21, [sp, #0x30]
00000000003e3470	ldp	x24, x23, [sp, #0x20]
00000000003e3474	ldp	x26, x25, [sp, #0x10]
00000000003e3478	ldp	x28, x27, [sp], #0x60
00000000003e347c	ret
00000000003e3480	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003e3484	mov	x19, x0
00000000003e3488	b	0x3e34bc
00000000003e348c	mov	x19, x0
00000000003e3490	b	0x3e34e8
00000000003e3494	mov	x19, x0
00000000003e3498	add	x0, sp, #0x40
00000000003e349c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003e34a0	b	0x3e34d8
00000000003e34a4	mov	x19, x0
00000000003e34a8	cbz	w20, 0x3e34d8
00000000003e34ac	ldrsb	w8, [sp, #0x97]
00000000003e34b0	tbz	w8, #0x1f, 0x3e34bc
00000000003e34b4	ldr	x0, [sp, #0x80]
00000000003e34b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e34bc	ldrsb	w8, [sp, #0x7f]
00000000003e34c0	tbz	w8, #0x1f, 0x3e34d8
00000000003e34c4	ldr	x0, [sp, #0x68]
00000000003e34c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e34cc	b	0x3e34d8
00000000003e34d0	b	0x3e34d4
00000000003e34d4	mov	x19, x0
00000000003e34d8	ldrsb	w8, [sp, #0xaf]
00000000003e34dc	tbz	w8, #0x1f, 0x3e34e8
00000000003e34e0	ldr	x0, [sp, #0x98]
00000000003e34e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e34e8	add	x0, sp, #0xb0
; ... (truncated 3 instructions)
```

### `MolKey::Decode()`

- **符号原名**：`__ZN6MolKey6DecodeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：162 行

```asm
00000000003e27a4	sub	sp, sp, #0x90
00000000003e27a8	stp	x22, x21, [sp, #0x60]
00000000003e27ac	stp	x20, x19, [sp, #0x70]
00000000003e27b0	stp	x29, x30, [sp, #0x80]
00000000003e27b4	add	x29, sp, #0x80
00000000003e27b8	mov	x19, x0
00000000003e27bc	ldr	x8, [x0, #0x98]
00000000003e27c0	ldrh	w21, [x8, #0x4]
00000000003e27c4	cmp	w21, #0x33
00000000003e27c8	b.lo	0x3e2804
00000000003e27cc	ldr	x8, [x19, #0x30]
00000000003e27d0	ldrb	w9, [x8, #0x10]
00000000003e27d4	ldr	w10, [x8]
00000000003e27d8	bfi	x10, x9, #32, #8
00000000003e27dc	str	x10, [x19]
00000000003e27e0	ldur	d0, [x8, #0x4]
00000000003e27e4	str	d0, [x19, #0x8]
00000000003e27e8	ldr	w9, [x8, #0xc]
00000000003e27ec	str	w9, [x19, #0x10]
00000000003e27f0	ldp	x9, x10, [x19, #0x18]
00000000003e27f4	cmp	x9, x10
00000000003e27f8	csel	x0, xzr, x9, eq
00000000003e27fc	add	x1, x8, #0x11
00000000003e2800	b	0x3e2878
00000000003e2804	cmp	w21, #0x28
00000000003e2808	b.lo	0x3e2834
00000000003e280c	ldr	x8, [x19, #0x30]
00000000003e2810	ldr	w9, [x8, #0x4]
00000000003e2814	str	x9, [x19]
00000000003e2818	ldr	w9, [x8]
00000000003e281c	str	w9, [x19, #0x8]
00000000003e2820	ldr	w9, [x8, #0x8]
00000000003e2824	str	w9, [x19, #0xc]
00000000003e2828	ldr	w9, [x8, #0xc]
00000000003e282c	str	w9, [x19, #0x10]
00000000003e2830	b	0x3e2868
00000000003e2834	cmp	w21, #0x18
00000000003e2838	b.lo	0x3e28a8
00000000003e283c	ldr	x8, [x19, #0x30]
00000000003e2840	ldur	w9, [x8, #0x6]
00000000003e2844	str	x9, [x19]
00000000003e2848	ldrh	w9, [x8, #0xe]
00000000003e284c	strh	w9, [x19, #0x12]
00000000003e2850	ldr	w9, [x8]
00000000003e2854	str	w9, [x19, #0x8]
00000000003e2858	ldur	w9, [x8, #0xa]
00000000003e285c	str	w9, [x19, #0xc]
00000000003e2860	ldrh	w9, [x8, #0x4]
00000000003e2864	strh	w9, [x19, #0x10]
00000000003e2868	ldp	x9, x10, [x19, #0x18]
00000000003e286c	cmp	x9, x10
00000000003e2870	csel	x0, xzr, x9, eq
00000000003e2874	add	x1, x8, #0x10
00000000003e2878	ldrsw	x2, [x19, #0xa0]
00000000003e287c	bl	0x889688 ; symbol stub for: _memcpy
00000000003e2880	ldr	w8, [x19, #0xc]
00000000003e2884	mov	w9, #0xca01
00000000003e2888	movk	w9, #0x3b9a, lsl #16
00000000003e288c	cmp	w8, w9
00000000003e2890	b.hs	0x3e29d8
00000000003e2894	ldp	x29, x30, [sp, #0x80]
00000000003e2898	ldp	x20, x19, [sp, #0x70]
00000000003e289c	ldp	x22, x21, [sp, #0x60]
00000000003e28a0	add	sp, sp, #0x90
00000000003e28a4	ret
00000000003e28a8	ldr	x20, [x19, #0x30]
00000000003e28ac	cmp	w21, #0x7
00000000003e28b0	b.ls	0x3e2900
00000000003e28b4	ldur	w8, [x20, #0x26]
00000000003e28b8	str	x8, [x19]
00000000003e28bc	ldrh	w8, [x20, #0x2e]
00000000003e28c0	strh	w8, [x19, #0x12]
00000000003e28c4	ldr	w8, [x20, #0x20]
00000000003e28c8	str	w8, [x19, #0x8]
00000000003e28cc	ldur	w8, [x20, #0x2a]
00000000003e28d0	str	w8, [x19, #0xc]
00000000003e28d4	ldrh	w8, [x20, #0x24]
00000000003e28d8	strh	w8, [x19, #0x10]
00000000003e28dc	ldp	x8, x9, [x19, #0x18]
00000000003e28e0	cmp	x8, x9
00000000003e28e4	csel	x0, xzr, x8, eq
00000000003e28e8	ldrsw	x2, [x19, #0xa0]
00000000003e28ec	mov	x1, x20
00000000003e28f0	bl	0x889688 ; symbol stub for: _memcpy
00000000003e28f4	cmp	w21, #0xf
00000000003e28f8	b.hs	0x3e2880
00000000003e28fc	b	0x3e297c
00000000003e2900	ldur	w8, [x20, #0x26]
00000000003e2904	str	x8, [x19]
00000000003e2908	cmp	w21, #0x7
00000000003e290c	b.ne	0x3e2918
00000000003e2910	ldrh	w8, [x20, #0x2c]
00000000003e2914	b	0x3e291c
00000000003e2918	mov	w8, #0x0
00000000003e291c	strh	w8, [x19, #0x12]
00000000003e2920	ldr	w8, [x20, #0x20]
00000000003e2924	str	w8, [x19, #0x8]
00000000003e2928	ldrsh	w8, [x20, #0x2a]
00000000003e292c	str	w8, [x19, #0xc]
00000000003e2930	ldrh	w8, [x20, #0x24]
00000000003e2934	strh	w8, [x19, #0x10]
00000000003e2938	ldp	x8, x9, [x19, #0x18]
00000000003e293c	cmp	x8, x9
00000000003e2940	csel	x0, xzr, x8, eq
00000000003e2944	ldrsw	x2, [x19, #0xa0]
00000000003e2948	mov	x1, x20
00000000003e294c	bl	0x889688 ; symbol stub for: _memcpy
00000000003e2950	ldrsh	w8, [x20, #0x2a]
00000000003e2954	tbz	w8, #0x1f, 0x3e297c
00000000003e2958	cmn	w8, #0x1, lsl #12
00000000003e295c	b.lo	0x3e2974
00000000003e2960	ldrh	w9, [x19, #0x12]
00000000003e2964	orr	w9, w9, #0x8000
00000000003e2968	strh	w9, [x19, #0x12]
00000000003e296c	neg	w8, w8
00000000003e2970	b	0x3e2978
00000000003e2974	mov	w8, #0x0
00000000003e2978	str	w8, [x19, #0xc]
00000000003e297c	ldr	w8, [x19, #0xc]
00000000003e2980	and	w8, w8, #0xfffffffe
00000000003e2984	cmp	w8, #0x38
00000000003e2988	b.ne	0x3e2994
00000000003e298c	stp	xzr, xzr, [x19]
00000000003e2990	str	wzr, [x19, #0x10]
00000000003e2994	cmp	w21, #0xb
00000000003e2998	b.hi	0x3e2880
00000000003e299c	add	x0, sp, #0x8
00000000003e29a0	mov	w1, #-0x1
00000000003e29a4	bl	__ZN5ccSetC1Ei
00000000003e29a8	ldp	x8, x9, [x19, #0x18]
00000000003e29ac	cmp	x8, x9
00000000003e29b0	csel	x1, xzr, x8, eq
00000000003e29b4	add	x0, sp, #0x8
00000000003e29b8	mov	w2, #0xf7
00000000003e29bc	mov	w3, #0x0
00000000003e29c0	bl	__ZN5ccSet11SetBitsAddrEPvib
00000000003e29c4	add	x0, sp, #0x8
00000000003e29c8	bl	__ZN8ccScreen15ClearStereoBitsER5ccSet
00000000003e29cc	add	x0, sp, #0x8
00000000003e29d0	bl	__ZN5ccSetD1Ev
00000000003e29d4	b	0x3e2880
00000000003e29d8	mov	w0, #0x10
00000000003e29dc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003e29e0	mov	x19, x0
00000000003e29e4	adrp	x1, 1350 ; 0x928000
00000000003e29e8	add	x1, x1, #0x6c5 ; literal pool for: "Corrupt file"
00000000003e29ec	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003e29f0	adrp	x1, 1474 ; 0x9a4000
00000000003e29f4	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000003e29f8	adrp	x2, 1474 ; 0x9a4000
00000000003e29fc	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003e2a00	mov	x0, x19
00000000003e2a04	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003e2a08	mov	x20, x0
00000000003e2a0c	add	x0, sp, #0x8
00000000003e2a10	bl	__ZN5ccSetD1Ev
00000000003e2a14	b	0x3e2a24
00000000003e2a18	mov	x20, x0
00000000003e2a1c	mov	x0, x19
00000000003e2a20	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003e2a24	mov	x0, x20
00000000003e2a28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::DumpHeader(bool) const`

- **符号原名**：`__ZNK6MolKey10DumpHeaderEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
00000000003e2edc	sub	sp, sp, #0x50
00000000003e2ee0	stp	x22, x21, [sp, #0x20]
00000000003e2ee4	stp	x20, x19, [sp, #0x30]
00000000003e2ee8	stp	x29, x30, [sp, #0x40]
00000000003e2eec	add	x29, sp, #0x40
00000000003e2ef0	mov	x19, x1
00000000003e2ef4	ldr	x20, [x0, #0x98]
00000000003e2ef8	adrp	x0, 1555 ; 0x9f5000
00000000003e2efc	add	x0, x0, #0x968
00000000003e2f00	adrp	x1, 1350 ; 0x928000
00000000003e2f04	add	x1, x1, #0x71b ; literal pool for: "--------- Keyfile Dump ---------"
00000000003e2f08	bl	__ZN8ccOutputlsEPKc
00000000003e2f0c	ldr	w8, [x0, #0x74]
00000000003e2f10	cbnz	w8, 0x3e2f6c
00000000003e2f14	mov	x21, x0
00000000003e2f18	ldr	x8, [x21, #0x78]!
00000000003e2f1c	ldur	x8, [x8, #-0x18]
00000000003e2f20	add	x0, x21, x8
00000000003e2f24	mov	x8, sp
00000000003e2f28	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003e2f2c	adrp	x1, 1474 ; 0x9a4000
00000000003e2f30	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003e2f34	mov	x0, sp
00000000003e2f38	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003e2f3c	ldr	x8, [x0]
00000000003e2f40	ldr	x8, [x8, #0x38]
00000000003e2f44	mov	w1, #0xa
00000000003e2f48	blr	x8
00000000003e2f4c	mov	x22, x0
00000000003e2f50	mov	x0, sp
00000000003e2f54	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003e2f58	mov	x0, x21
00000000003e2f5c	mov	x1, x22
00000000003e2f60	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003e2f64	mov	x0, x21
00000000003e2f68	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003e2f6c	mov	x21, sp
00000000003e2f70	mov	x8, sp
00000000003e2f74	mov	x0, x20
00000000003e2f78	mov	w1, #0x0
00000000003e2f7c	bl	__ZNK16ScreenParameters14OneLineSummaryEb
00000000003e2f80	ldrsb	w8, [sp, #0x17]
00000000003e2f84	ldr	x9, [sp]
00000000003e2f88	cmp	w8, #0x0
00000000003e2f8c	csel	x1, x9, x21, lt
00000000003e2f90	adrp	x0, 1555 ; 0x9f5000
00000000003e2f94	add	x0, x0, #0x968
00000000003e2f98	bl	__ZN8ccOutputlsEPKc
00000000003e2f9c	mov	x20, x0
00000000003e2fa0	ldr	w8, [x0, #0x74]
00000000003e2fa4	cbnz	w8, 0x3e2ffc
00000000003e2fa8	ldr	x8, [x20, #0x78]!
00000000003e2fac	ldur	x8, [x8, #-0x18]
00000000003e2fb0	add	x0, x20, x8
00000000003e2fb4	add	x8, sp, #0x18
00000000003e2fb8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003e2fbc	adrp	x1, 1474 ; 0x9a4000
00000000003e2fc0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003e2fc4	add	x0, sp, #0x18
00000000003e2fc8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003e2fcc	ldr	x8, [x0]
00000000003e2fd0	ldr	x8, [x8, #0x38]
00000000003e2fd4	mov	w1, #0xa
00000000003e2fd8	blr	x8
00000000003e2fdc	mov	x21, x0
00000000003e2fe0	add	x0, sp, #0x18
00000000003e2fe4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003e2fe8	mov	x0, x20
00000000003e2fec	mov	x1, x21
00000000003e2ff0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003e2ff4	mov	x0, x20
00000000003e2ff8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003e2ffc	ldrsb	w8, [sp, #0x17]
00000000003e3000	tbz	w8, #0x1f, 0x3e300c
00000000003e3004	ldr	x0, [sp]
00000000003e3008	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e300c	adrp	x20, 1554 ; 0x9f5000
00000000003e3010	add	x20, x20, #0x968
00000000003e3014	adrp	x1, 1349 ; 0x928000
00000000003e3018	add	x1, x1, #0x73c ; literal pool for: " MolID DRSC3A  MolAddr   Length  Screen  MolWt"
00000000003e301c	mov	x0, x20
00000000003e3020	bl	__ZN8ccOutputlsEPKc
00000000003e3024	cbz	w19, 0x3e303c
00000000003e3028	adrp	x0, 1554 ; 0x9f5000
00000000003e302c	add	x0, x0, #0x968
00000000003e3030	adrp	x1, 1349 ; 0x928000
00000000003e3034	add	x1, x1, #0x76b ; literal pool for: "   Date"
00000000003e3038	bl	__ZN8ccOutputlsEPKc
00000000003e303c	adrp	x1, 1349 ; 0x928000
00000000003e3040	add	x1, x1, #0x773 ; literal pool for: "    FKey"
00000000003e3044	mov	x0, x20
00000000003e3048	bl	__ZN8ccOutputlsEPKc
00000000003e304c	ldr	w8, [x20, #0x74]
00000000003e3050	cbnz	w8, 0x3e30b0
00000000003e3054	mov	x8, x20
00000000003e3058	ldr	x9, [x8, #0x78]!
00000000003e305c	ldur	x9, [x9, #-0x18]
00000000003e3060	add	x0, x8, x9
00000000003e3064	mov	x8, sp
00000000003e3068	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003e306c	adrp	x1, 1473 ; 0x9a4000
00000000003e3070	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003e3074	mov	x0, sp
00000000003e3078	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003e307c	ldr	x8, [x0]
00000000003e3080	ldr	x8, [x8, #0x38]
00000000003e3084	mov	w1, #0xa
00000000003e3088	blr	x8
00000000003e308c	mov	x19, x0
00000000003e3090	mov	x0, sp
00000000003e3094	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003e3098	add	x20, x20, #0x78
00000000003e309c	mov	x0, x20
00000000003e30a0	mov	x1, x19
00000000003e30a4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003e30a8	mov	x0, x20
00000000003e30ac	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003e30b0	ldp	x29, x30, [sp, #0x40]
00000000003e30b4	ldp	x20, x19, [sp, #0x30]
00000000003e30b8	ldp	x22, x21, [sp, #0x20]
00000000003e30bc	add	sp, sp, #0x50
00000000003e30c0	ret
00000000003e30c4	b	0x3e30d8
00000000003e30c8	mov	x19, x0
00000000003e30cc	add	x0, sp, #0x18
00000000003e30d0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003e30d4	b	0x3e30ec
00000000003e30d8	mov	x19, x0
00000000003e30dc	mov	x0, sp
00000000003e30e0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003e30e4	b	0x3e30fc
00000000003e30e8	mov	x19, x0
00000000003e30ec	ldrsb	w8, [sp, #0x17]
00000000003e30f0	tbz	w8, #0x1f, 0x3e30fc
00000000003e30f4	ldr	x0, [sp]
00000000003e30f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e30fc	mov	x0, x19
00000000003e3100	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::Encode() const`

- **符号原名**：`__ZNK6MolKey6EncodeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：120 行

```asm
00000000003e2a5c	stp	x20, x19, [sp, #-0x20]!
00000000003e2a60	stp	x29, x30, [sp, #0x10]
00000000003e2a64	add	x29, sp, #0x10
00000000003e2a68	ldr	x8, [x0]
00000000003e2a6c	mov	x9, #0x10000000000
00000000003e2a70	cmp	x8, x9
00000000003e2a74	b.ge	0x3e2bd8
00000000003e2a78	mov	x19, x0
00000000003e2a7c	ldr	x9, [x0, #0x98]
00000000003e2a80	ldrh	w9, [x9, #0x4]
00000000003e2a84	cmp	w9, #0x32
00000000003e2a88	mov	x10, #0x100000000
00000000003e2a8c	ccmp	x8, x10, #0x8, ls
00000000003e2a90	b.ge	0x3e2bf4
00000000003e2a94	cmp	w9, #0x33
00000000003e2a98	b.lo	0x3e2ac4
00000000003e2a9c	ldr	x9, [x19, #0x30]
00000000003e2aa0	str	w8, [x9]
00000000003e2aa4	lsr	x8, x8, #32
00000000003e2aa8	strb	w8, [x9, #0x10]
00000000003e2aac	ldr	d0, [x19, #0x8]
00000000003e2ab0	stur	d0, [x9, #0x4]
00000000003e2ab4	ldr	w8, [x19, #0x10]
00000000003e2ab8	str	w8, [x9, #0xc]
00000000003e2abc	add	x0, x9, #0x11
00000000003e2ac0	b	0x3e2b18
00000000003e2ac4	cmp	w9, #0x28
00000000003e2ac8	b.lo	0x3e2ae8
00000000003e2acc	ldr	x9, [x19, #0x30]
00000000003e2ad0	ldp	w10, w11, [x19, #0x8]
00000000003e2ad4	stp	w10, w8, [x9]
00000000003e2ad8	str	w11, [x9, #0x8]
00000000003e2adc	ldr	w8, [x19, #0x10]
00000000003e2ae0	str	w8, [x9, #0xc]
00000000003e2ae4	b	0x3e2b14
00000000003e2ae8	cmp	w9, #0x18
00000000003e2aec	b.lo	0x3e2b34
00000000003e2af0	ldr	x9, [x19, #0x30]
00000000003e2af4	stur	w8, [x9, #0x6]
00000000003e2af8	ldrh	w8, [x19, #0x12]
00000000003e2afc	strh	w8, [x9, #0xe]
00000000003e2b00	ldp	w8, w10, [x19, #0x8]
00000000003e2b04	str	w8, [x9]
00000000003e2b08	stur	w10, [x9, #0xa]
00000000003e2b0c	ldrh	w8, [x19, #0x10]
00000000003e2b10	strh	w8, [x9, #0x4]
00000000003e2b14	add	x0, x9, #0x10
00000000003e2b18	ldp	x8, x9, [x19, #0x18]
00000000003e2b1c	cmp	x8, x9
00000000003e2b20	csel	x1, xzr, x8, eq
00000000003e2b24	ldrsw	x2, [x19, #0xa0]
00000000003e2b28	ldp	x29, x30, [sp, #0x10]
00000000003e2b2c	ldp	x20, x19, [sp], #0x20
00000000003e2b30	b	0x889688 ; symbol stub for: _memcpy
00000000003e2b34	ldr	x20, [x19, #0x30]
00000000003e2b38	cmp	w9, #0x8
00000000003e2b3c	b.lo	0x3e2b78
00000000003e2b40	stur	w8, [x20, #0x26]
00000000003e2b44	ldrh	w8, [x19, #0x12]
00000000003e2b48	strh	w8, [x20, #0x2e]
00000000003e2b4c	ldp	w8, w9, [x19, #0x8]
00000000003e2b50	str	w8, [x20, #0x20]
00000000003e2b54	stur	w9, [x20, #0x2a]
00000000003e2b58	ldrh	w8, [x19, #0x10]
00000000003e2b5c	strh	w8, [x20, #0x24]
00000000003e2b60	ldp	x8, x9, [x19, #0x18]
00000000003e2b64	cmp	x8, x9
00000000003e2b68	csel	x1, xzr, x8, eq
00000000003e2b6c	ldrsw	x2, [x19, #0xa0]
00000000003e2b70	mov	x0, x20
00000000003e2b74	b	0x3e2b28
00000000003e2b78	stur	w8, [x20, #0x26]
00000000003e2b7c	cmp	w9, #0x7
00000000003e2b80	b.ne	0x3e2b8c
00000000003e2b84	ldrh	w8, [x19, #0x12]
00000000003e2b88	strh	w8, [x20, #0x2c]
00000000003e2b8c	ldp	w8, w9, [x19, #0x8]
00000000003e2b90	str	w8, [x20, #0x20]
00000000003e2b94	strh	w9, [x20, #0x2a]
00000000003e2b98	ldrh	w8, [x19, #0x10]
00000000003e2b9c	strh	w8, [x20, #0x24]
00000000003e2ba0	ldp	x8, x9, [x19, #0x18]
00000000003e2ba4	cmp	x8, x9
00000000003e2ba8	csel	x1, xzr, x8, eq
00000000003e2bac	ldrsw	x2, [x19, #0xa0]
00000000003e2bb0	mov	x0, x20
00000000003e2bb4	bl	0x889688 ; symbol stub for: _memcpy
00000000003e2bb8	ldrsh	w8, [x19, #0x12]
00000000003e2bbc	tbz	w8, #0x1f, 0x3e2bcc
00000000003e2bc0	ldrh	w8, [x20, #0x2a]
00000000003e2bc4	neg	w8, w8
00000000003e2bc8	strh	w8, [x20, #0x2a]
00000000003e2bcc	ldp	x29, x30, [sp, #0x10]
00000000003e2bd0	ldp	x20, x19, [sp], #0x20
00000000003e2bd4	ret
00000000003e2bd8	mov	w0, #0x10
00000000003e2bdc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003e2be0	mov	x19, x0
00000000003e2be4	adrp	x1, 1350 ; 0x928000
00000000003e2be8	add	x1, x1, #0x6d2 ; literal pool for: "Mst file size limit reached."
00000000003e2bec	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003e2bf0	b	0x3e2c0c
00000000003e2bf4	mov	w0, #0x10
00000000003e2bf8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003e2bfc	mov	x19, x0
00000000003e2c00	adrp	x1, 1350 ; 0x928000
00000000003e2c04	add	x1, x1, #0x6ef ; literal pool for: "Mst file size limit reached.  Must upgrade."
00000000003e2c08	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003e2c0c	adrp	x1, 1474 ; 0x9a4000
00000000003e2c10	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000003e2c14	adrp	x2, 1474 ; 0x9a4000
00000000003e2c18	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003e2c1c	mov	x0, x19
00000000003e2c20	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003e2c24	b	0x3e2c28
00000000003e2c28	mov	x20, x0
00000000003e2c2c	mov	x0, x19
00000000003e2c30	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003e2c34	mov	x0, x20
00000000003e2c38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::MFKeyIfOther(ccFormula const&, bool)`

- **符号原名**：`__ZN6MolKey12MFKeyIfOtherERK9ccFormulab`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
00000000003e384c	stp	x24, x23, [sp, #-0x40]!
00000000003e3850	stp	x22, x21, [sp, #0x10]
00000000003e3854	stp	x20, x19, [sp, #0x20]
00000000003e3858	stp	x29, x30, [sp, #0x30]
00000000003e385c	add	x29, sp, #0x30
00000000003e3860	ldr	x8, [x0, #0x30]
00000000003e3864	cbz	x8, 0x3e3870
00000000003e3868	mov	w0, #0x1
00000000003e386c	b	0x3e3968
00000000003e3870	mov	x20, x0
00000000003e3874	ldr	x8, [x0, #0x18]
00000000003e3878	cbz	x8, 0x3e3964
00000000003e387c	mov	x19, x1
00000000003e3880	adrp	x8, 1549 ; 0x9f0000
00000000003e3884	add	x8, x8, #0x150
00000000003e3888	ldaprb	w8, [x8]
00000000003e388c	tbz	w8, #0x0, 0x3e397c
00000000003e3890	adrp	x8, 1549 ; 0x9f0000
00000000003e3894	ldr	w8, [x8, #0x148]
00000000003e3898	cmn	w8, #0x1
00000000003e389c	b.ne	0x3e38d8
00000000003e38a0	mov	x22, #0x0
00000000003e38a4	adrp	x23, 1410 ; 0x965000
00000000003e38a8	add	x23, x23, #0xc0c
00000000003e38ac	adrp	x21, 1549 ; 0x9f0000
00000000003e38b0	add	x21, x21, #0xf8
00000000003e38b4	ldr	w1, [x23, x22]
00000000003e38b8	cmp	w1, #0x3e7
00000000003e38bc	b.eq	0x3e38cc
00000000003e38c0	mov	x0, x21
00000000003e38c4	mov	w2, #0x1
00000000003e38c8	bl	__ZN5ccSet6SetMemEib
00000000003e38cc	add	x22, x22, #0x10
00000000003e38d0	cmp	w22, #0x90
00000000003e38d4	b.ne	0x3e38b4
00000000003e38d8	ldr	x22, [x20, #0x8]
00000000003e38dc	add	x21, x20, #0x10
00000000003e38e0	cmp	x22, x21
00000000003e38e4	b.eq	0x3e3964
00000000003e38e8	adrp	x20, 1549 ; 0x9f0000
00000000003e38ec	add	x20, x20, #0xf8
00000000003e38f0	ldr	d0, [x22, #0x38]
00000000003e38f4	fcmp	d0, #0.0
00000000003e38f8	b.eq	0x3e392c
00000000003e38fc	ldr	w1, [x22, #0x30]
00000000003e3900	mov	x0, x20
00000000003e3904	bl	__ZNK5ccSet5IsMemEi
00000000003e3908	cbz	w0, 0x3e3868
00000000003e390c	ldr	w8, [x22, #0x34]
00000000003e3910	cbz	w8, 0x3e392c
00000000003e3914	tbnz	w19, #0x0, 0x3e3868
00000000003e3918	ldr	x9, [x22, #0x28]
00000000003e391c	ldr	d0, [x9, #0x8]
00000000003e3920	fcvtzs	w9, d0
00000000003e3924	cmp	w8, w9
00000000003e3928	b.gt	0x3e3868
00000000003e392c	ldr	x9, [x22, #0x8]
00000000003e3930	cbz	x9, 0x3e3944
00000000003e3934	mov	x8, x9
00000000003e3938	ldr	x9, [x9]
00000000003e393c	cbnz	x9, 0x3e3934
00000000003e3940	b	0x3e3958
00000000003e3944	ldr	x8, [x22, #0x10]
00000000003e3948	ldr	x9, [x8]
00000000003e394c	cmp	x9, x22
00000000003e3950	mov	x22, x8
00000000003e3954	b.ne	0x3e3944
00000000003e3958	mov	x22, x8
00000000003e395c	cmp	x8, x21
00000000003e3960	b.ne	0x3e38f0
00000000003e3964	mov	w0, #0x0
00000000003e3968	ldp	x29, x30, [sp, #0x30]
00000000003e396c	ldp	x20, x19, [sp, #0x20]
00000000003e3970	ldp	x22, x21, [sp, #0x10]
00000000003e3974	ldp	x24, x23, [sp], #0x40
00000000003e3978	ret
00000000003e397c	adrp	x0, 1549 ; 0x9f0000
00000000003e3980	add	x0, x0, #0x150
00000000003e3984	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000003e3988	cbz	w0, 0x3e3890
00000000003e398c	adrp	x0, 1549 ; 0x9f0000
00000000003e3990	add	x0, x0, #0xf8
00000000003e3994	mov	w1, #-0x1
00000000003e3998	bl	__ZN5ccSetC1Ei
00000000003e399c	adrp	x0, 338 ; 0x535000
00000000003e39a0	add	x0, x0, #0xaf0
00000000003e39a4	adrp	x1, 1549 ; 0x9f0000
00000000003e39a8	add	x1, x1, #0xf8
00000000003e39ac	adrp	x2, -995 ; 0x0
00000000003e39b0	add	x2, x2, #0x0
00000000003e39b4	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000003e39b8	adrp	x0, 1549 ; 0x9f0000
00000000003e39bc	add	x0, x0, #0x150
00000000003e39c0	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000003e39c4	b	0x3e3890
00000000003e39c8	mov	x19, x0
00000000003e39cc	adrp	x0, 1549 ; 0x9f0000
00000000003e39d0	add	x0, x0, #0x150
00000000003e39d4	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000003e39d8	mov	x0, x19
00000000003e39dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::MFKeyToAscii(unsigned int)`

- **符号原名**：`__ZN6MolKey12MFKeyToAsciiEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：98 行

```asm
00000000003e34f8	sub	sp, sp, #0x80
00000000003e34fc	stp	x28, x27, [sp, #0x20]
00000000003e3500	stp	x26, x25, [sp, #0x30]
00000000003e3504	stp	x24, x23, [sp, #0x40]
00000000003e3508	stp	x22, x21, [sp, #0x50]
00000000003e350c	stp	x20, x19, [sp, #0x60]
00000000003e3510	stp	x29, x30, [sp, #0x70]
00000000003e3514	add	x29, sp, #0x70
00000000003e3518	mov	x20, x0
00000000003e351c	mov	x19, x8
00000000003e3520	mov	x25, #0x0
00000000003e3524	stp	xzr, xzr, [x8]
00000000003e3528	str	xzr, [x8, #0x10]
00000000003e352c	adrp	x26, 1410 ; 0x965000
00000000003e3530	add	x26, x26, #0xc0c
00000000003e3534	mov	w27, #-0x1
00000000003e3538	adrp	x21, 1554 ; 0x9f5000
00000000003e353c	add	x21, x21, #0x780
00000000003e3540	adrp	x22, 1330 ; 0x915000
00000000003e3544	add	x22, x22, #0x9cc ; literal pool for: "..."
00000000003e3548	add	x8, x26, x25
00000000003e354c	ldr	w28, [x8, #0x4]
00000000003e3550	lsl	w8, w27, w28
00000000003e3554	bics	w23, w20, w8
00000000003e3558	b.eq	0x3e3614
00000000003e355c	ldr	w24, [x26, x25]
00000000003e3560	cmp	w24, #0x3e7
00000000003e3564	b.ne	0x3e3578
00000000003e3568	mov	x0, x19
00000000003e356c	mov	x1, x22
00000000003e3570	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003e3574	b	0x3e35a4
00000000003e3578	mov	x0, x21
00000000003e357c	mov	x1, x24
00000000003e3580	bl	__ZNK15ccPeriodicTable9GetSymbolEi
00000000003e3584	ldrb	w8, [x0, #0x17]
00000000003e3588	sxtb	w9, w8
00000000003e358c	ldp	x10, x11, [x0]
00000000003e3590	cmp	w9, #0x0
00000000003e3594	csel	x1, x10, x0, lt
00000000003e3598	csel	x2, x11, x8, lt
00000000003e359c	mov	x0, x19
00000000003e35a0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003e35a4	cmp	w23, #0x2
00000000003e35a8	b.lt	0x3e35f0
00000000003e35ac	add	x8, sp, #0x8
00000000003e35b0	mov	x0, x23
00000000003e35b4	mov	x1, #0x0
00000000003e35b8	bl	__ZN2cs8NumToStrEiPKc
00000000003e35bc	ldrb	w8, [sp, #0x1f]
00000000003e35c0	sxtb	w9, w8
00000000003e35c4	ldp	x10, x11, [sp, #0x8]
00000000003e35c8	cmp	w9, #0x0
00000000003e35cc	add	x9, sp, #0x8
00000000003e35d0	csel	x1, x10, x9, lt
00000000003e35d4	csel	x2, x11, x8, lt
00000000003e35d8	mov	x0, x19
00000000003e35dc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003e35e0	ldrsb	w8, [sp, #0x1f]
00000000003e35e4	tbz	w8, #0x1f, 0x3e35f0
00000000003e35e8	ldr	x0, [sp, #0x8]
00000000003e35ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e35f0	cmp	w24, #0x3e7
00000000003e35f4	b.eq	0x3e3614
00000000003e35f8	add	x8, x26, x25
00000000003e35fc	ldr	w8, [x8, #0x8]
00000000003e3600	cmp	w23, w8
00000000003e3604	b.lt	0x3e3614
00000000003e3608	mov	x0, x19
00000000003e360c	mov	w1, #0x5e
00000000003e3610	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003e3614	lsr	w20, w20, w28
00000000003e3618	add	x25, x25, #0x10
00000000003e361c	cmp	x25, #0x90
00000000003e3620	b.ne	0x3e3548
00000000003e3624	ldp	x29, x30, [sp, #0x70]
00000000003e3628	ldp	x20, x19, [sp, #0x60]
00000000003e362c	ldp	x22, x21, [sp, #0x50]
00000000003e3630	ldp	x24, x23, [sp, #0x40]
00000000003e3634	ldp	x26, x25, [sp, #0x30]
00000000003e3638	ldp	x28, x27, [sp, #0x20]
00000000003e363c	add	sp, sp, #0x80
00000000003e3640	ret
00000000003e3644	b	0x3e3664
00000000003e3648	mov	x20, x0
00000000003e364c	ldrsb	w8, [sp, #0x1f]
00000000003e3650	tbz	w8, #0x1f, 0x3e3668
00000000003e3654	ldr	x0, [sp, #0x8]
00000000003e3658	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e365c	b	0x3e3668
00000000003e3660	b	0x3e3664
00000000003e3664	mov	x20, x0
00000000003e3668	ldrsb	w8, [x19, #0x17]
00000000003e366c	tbz	w8, #0x1f, 0x3e3678
00000000003e3670	ldr	x0, [x19]
00000000003e3674	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e3678	mov	x0, x20
00000000003e367c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::MakeMFKey(ccFormula const&, bool, bool)`

- **符号原名**：`__ZN6MolKey9MakeMFKeyERK9ccFormulabb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
00000000003e36c0	stp	d9, d8, [sp, #-0x70]!
00000000003e36c4	stp	x28, x27, [sp, #0x10]
00000000003e36c8	stp	x26, x25, [sp, #0x20]
00000000003e36cc	stp	x24, x23, [sp, #0x30]
00000000003e36d0	stp	x22, x21, [sp, #0x40]
00000000003e36d4	stp	x20, x19, [sp, #0x50]
00000000003e36d8	stp	x29, x30, [sp, #0x60]
00000000003e36dc	add	x29, sp, #0x60
00000000003e36e0	mov	x19, x2
00000000003e36e4	mov	x20, x1
00000000003e36e8	mov	x21, x0
00000000003e36ec	mov	x23, #0x0
00000000003e36f0	mov	w24, #0x0
00000000003e36f4	mov	w22, #0x0
00000000003e36f8	mov	w25, #-0x1
00000000003e36fc	fmov	d8, #-0.50000000
00000000003e3700	fmov	d9, #0.50000000
00000000003e3704	adrp	x26, 1410 ; 0x965000
00000000003e3708	add	x26, x26, #0xc0c
00000000003e370c	ldr	w1, [x26, x23]
00000000003e3710	cmp	w1, #0x3e7
00000000003e3714	b.ne	0x3e3740
00000000003e3718	mov	x0, x21
00000000003e371c	mov	x1, x19
00000000003e3720	bl	__ZN6MolKey12MFKeyIfOtherERK9ccFormulab
00000000003e3724	add	x8, x26, x23
00000000003e3728	ldr	w8, [x8, #0x4]
00000000003e372c	lsl	w9, w25, w8
00000000003e3730	mvn	w10, w9
00000000003e3734	cmp	w10, w0
00000000003e3738	csinv	w9, w0, w9, hs
00000000003e373c	b	0x3e37e8
00000000003e3740	ldr	x8, [x21]
00000000003e3744	ldr	x8, [x8, #0x48]
00000000003e3748	mov	x0, x21
00000000003e374c	mov	w2, #-0x1
00000000003e3750	blr	x8
00000000003e3754	fcmp	d0, #0.0
00000000003e3758	fcsel	d1, d9, d8, gt
00000000003e375c	fadd	d0, d0, d1
00000000003e3760	fcvtzs	w27, d0
00000000003e3764	ldr	w8, [x26, x23]
00000000003e3768	cmp	w8, #0x1
00000000003e376c	b.ne	0x3e37cc
00000000003e3770	tbnz	w20, #0x0, 0x3e37cc
00000000003e3774	ldr	x8, [x21]
00000000003e3778	ldr	x8, [x8, #0x48]
00000000003e377c	mov	x0, x21
00000000003e3780	mov	w1, #0x1
00000000003e3784	mov	w2, #0x2
00000000003e3788	blr	x8
00000000003e378c	fcmp	d0, #0.0
00000000003e3790	fcsel	d1, d9, d8, gt
00000000003e3794	fadd	d0, d0, d1
00000000003e3798	fcvtzs	w28, d0
00000000003e379c	ldr	x8, [x21]
00000000003e37a0	ldr	x8, [x8, #0x48]
00000000003e37a4	mov	x0, x21
00000000003e37a8	mov	w1, #0x1
00000000003e37ac	mov	w2, #0x3
00000000003e37b0	blr	x8
00000000003e37b4	fcmp	d0, #0.0
00000000003e37b8	fcsel	d1, d9, d8, gt
00000000003e37bc	fadd	d0, d0, d1
00000000003e37c0	fcvtzs	w8, d0
00000000003e37c4	add	w8, w28, w8
00000000003e37c8	sub	w27, w27, w8
00000000003e37cc	add	x8, x26, x23
00000000003e37d0	ldr	w8, [x8, #0x4]
00000000003e37d4	cbz	w27, 0x3e37f0
00000000003e37d8	lsl	w9, w25, w8
00000000003e37dc	mvn	w10, w9
00000000003e37e0	cmp	w10, w27
00000000003e37e4	csinv	w9, w27, w9, hs
00000000003e37e8	lsl	w9, w9, w24
00000000003e37ec	orr	w22, w9, w22
00000000003e37f0	add	w24, w8, w24
00000000003e37f4	add	x23, x23, #0x10
00000000003e37f8	cmp	w23, #0x90
00000000003e37fc	b.ne	0x3e370c
00000000003e3800	mov	x0, x22
00000000003e3804	ldp	x29, x30, [sp, #0x60]
00000000003e3808	ldp	x20, x19, [sp, #0x50]
00000000003e380c	ldp	x22, x21, [sp, #0x40]
00000000003e3810	ldp	x24, x23, [sp, #0x30]
00000000003e3814	ldp	x26, x25, [sp, #0x20]
00000000003e3818	ldp	x28, x27, [sp, #0x10]
00000000003e381c	ldp	d9, d8, [sp], #0x70
00000000003e3820	ret
```

### `MolKey::Serialize(std::__1::basic_istream<char, std::__1::char_traits<char>>&, unsigned short)`

- **符号原名**：`__ZN6MolKey9SerializeERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000003e2cc4	sub	sp, sp, #0x150
00000000003e2cc8	stp	x22, x21, [sp, #0x120]
00000000003e2ccc	stp	x20, x19, [sp, #0x130]
00000000003e2cd0	stp	x29, x30, [sp, #0x140]
00000000003e2cd4	add	x29, sp, #0x140
00000000003e2cd8	mov	x21, x2
00000000003e2cdc	mov	x20, x1
00000000003e2ce0	mov	x19, x0
00000000003e2ce4	sub	x0, x29, #0x70
00000000003e2ce8	mov	w1, #0x2
00000000003e2cec	mov	w3, #0x0
00000000003e2cf0	mov	w4, #-0x1
00000000003e2cf4	mov	w5, #0x0
00000000003e2cf8	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000003e2cfc	ldr	x8, [x20]
00000000003e2d00	ldur	x8, [x8, #-0x18]
00000000003e2d04	add	x1, x20, x8
00000000003e2d08	add	x0, sp, #0x8
00000000003e2d0c	mov	w2, #0x1
00000000003e2d10	bl	__ZN23csBinaryStream_OnStreamC2ERNSt3__19basic_iosIcNS0_11char_traitsIcEEEEj
00000000003e2d14	sub	x0, x29, #0x70
00000000003e2d18	add	x1, sp, #0x8
00000000003e2d1c	mov	x2, x21
00000000003e2d20	mov	w3, #0x20
00000000003e2d24	bl	__ZN16ScreenParameters9SerializeER14csBinaryStreamiPP5ccErr
00000000003e2d28	sub	x1, x29, #0x70
00000000003e2d2c	mov	x0, x19
00000000003e2d30	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000003e2d34	mov	x0, x19
00000000003e2d38	bl	__ZNK6MolKey14GetLocalBufferEv
00000000003e2d3c	mov	x1, x0
00000000003e2d40	str	x1, [x19, #0x30]
00000000003e2d44	ldr	x8, [x19, #0x98]
00000000003e2d48	ldrh	w8, [x8, #0x4]
00000000003e2d4c	cmp	w8, #0x8
00000000003e2d50	b.hs	0x3e2d5c
00000000003e2d54	mov	w2, #0x2e
00000000003e2d58	b	0x3e2d70
00000000003e2d5c	ldrsw	x9, [x19, #0xa0]
00000000003e2d60	cmp	w8, #0x33
00000000003e2d64	mov	w8, #0x10
00000000003e2d68	cinc	w8, w8, hs
00000000003e2d6c	add	x2, x9, x8
00000000003e2d70	mov	x0, x20
00000000003e2d74	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003e2d78	mov	x0, x19
00000000003e2d7c	bl	__ZN6MolKey6DecodeEv
00000000003e2d80	adrp	x8, 1500 ; 0x9be000
00000000003e2d84	add	x8, x8, #0x770
00000000003e2d88	add	x8, x8, #0x10
00000000003e2d8c	str	x8, [sp, #0x8]
00000000003e2d90	add	x19, sp, #0x8
00000000003e2d94	add	x0, x19, #0x18
00000000003e2d98	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
00000000003e2d9c	adrp	x8, 1499 ; 0x9bd000
00000000003e2da0	add	x8, x8, #0x9b8
00000000003e2da4	add	x8, x8, #0x10
00000000003e2da8	str	x8, [sp, #0x8]
00000000003e2dac	add	x0, x19, #0x8
00000000003e2db0	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000003e2db4	sub	x0, x29, #0x70
00000000003e2db8	bl	__ZN16ScreenParametersD1Ev
00000000003e2dbc	ldp	x29, x30, [sp, #0x140]
00000000003e2dc0	ldp	x20, x19, [sp, #0x130]
00000000003e2dc4	ldp	x22, x21, [sp, #0x120]
00000000003e2dc8	add	sp, sp, #0x150
00000000003e2dcc	ret
00000000003e2dd0	mov	x19, x0
00000000003e2dd4	b	0x3e2de4
00000000003e2dd8	mov	x19, x0
00000000003e2ddc	add	x0, sp, #0x8
00000000003e2de0	bl	__ZN23csBinaryStream_OnStreamD1Ev
00000000003e2de4	sub	x0, x29, #0x70
00000000003e2de8	bl	__ZN16ScreenParametersD1Ev
00000000003e2dec	mov	x0, x19
00000000003e2df0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::MolKey(long long, unsigned int, ScreenParameters const&, void const*, unsigned int, unsigned short, unsigned short)`

- **符号原名**：`__ZN6MolKeyC2ExjRK16ScreenParametersPKvjtt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000003e2604	stp	x28, x27, [sp, #-0x60]!
00000000003e2608	stp	x26, x25, [sp, #0x10]
00000000003e260c	stp	x24, x23, [sp, #0x20]
00000000003e2610	stp	x22, x21, [sp, #0x30]
00000000003e2614	stp	x20, x19, [sp, #0x40]
00000000003e2618	stp	x29, x30, [sp, #0x50]
00000000003e261c	add	x29, sp, #0x50
00000000003e2620	mov	x20, x7
00000000003e2624	mov	x23, x6
00000000003e2628	mov	x21, x5
00000000003e262c	mov	x25, x4
00000000003e2630	mov	x22, x2
00000000003e2634	mov	x24, x1
00000000003e2638	mov	x19, x0
00000000003e263c	movi.2d	v0, #0000000000000000
00000000003e2640	mov	x26, x0
00000000003e2644	str	q0, [x26, #0x18]!
00000000003e2648	stp	xzr, xzr, [x0]
00000000003e264c	str	wzr, [x0, #0x10]
00000000003e2650	mov	x27, x0
00000000003e2654	str	q0, [x27, #0x80]!
00000000003e2658	stur	q0, [x0, #0x28]
00000000003e265c	str	q0, [x0, #0x90]
00000000003e2660	mov	x1, x3
00000000003e2664	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000003e2668	cbz	x25, 0x3e2684
00000000003e266c	ldp	x8, x9, [x19, #0x18]
00000000003e2670	cmp	x8, x9
00000000003e2674	csel	x0, xzr, x8, eq
00000000003e2678	ldrsw	x2, [x19, #0xa0]
00000000003e267c	mov	x1, x25
00000000003e2680	bl	0x889688 ; symbol stub for: _memcpy
00000000003e2684	strh	w23, [x19, #0x10]
00000000003e2688	str	x24, [x19]
00000000003e268c	strh	w20, [x19, #0x12]
00000000003e2690	stp	w21, w22, [x19, #0x8]
00000000003e2694	cmp	w22, #0xc, lsl #12
00000000003e2698	b.lo	0x3e26b8
00000000003e269c	ldr	x8, [x19, #0x98]
00000000003e26a0	ldrh	w8, [x8, #0x4]
00000000003e26a4	cmp	w8, #0x7
00000000003e26a8	b.hi	0x3e26b8
00000000003e26ac	adrp	x0, 1350 ; 0x928000
00000000003e26b0	add	x0, x0, #0x699 ; literal pool for: "Structure too large for old database format"
00000000003e26b4	bl	__ZN5ccErr5ThrowEPKcz
00000000003e26b8	mov	x0, x19
00000000003e26bc	ldp	x29, x30, [sp, #0x50]
00000000003e26c0	ldp	x20, x19, [sp, #0x40]
00000000003e26c4	ldp	x22, x21, [sp, #0x30]
00000000003e26c8	ldp	x24, x23, [sp, #0x20]
00000000003e26cc	ldp	x26, x25, [sp, #0x10]
00000000003e26d0	ldp	x28, x27, [sp], #0x60
00000000003e26d4	ret
00000000003e26d8	mov	x20, x0
00000000003e26dc	ldr	x0, [x27]
00000000003e26e0	cbz	x0, 0x3e26ec
00000000003e26e4	str	x0, [x19, #0x88]
00000000003e26e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e26ec	ldr	x0, [x26]
00000000003e26f0	cbz	x0, 0x3e26fc
00000000003e26f4	str	x0, [x19, #0x20]
00000000003e26f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e26fc	mov	x0, x20
00000000003e2700	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::Serialize(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK6MolKey9SerializeERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000003e2df4	sub	sp, sp, #0xf0
00000000003e2df8	stp	x20, x19, [sp, #0xd0]
00000000003e2dfc	stp	x29, x30, [sp, #0xe0]
00000000003e2e00	add	x29, sp, #0xe0
00000000003e2e04	mov	x19, x1
00000000003e2e08	mov	x20, x0
00000000003e2e0c	ldr	x8, [x1]
00000000003e2e10	ldur	x8, [x8, #-0x18]
00000000003e2e14	add	x1, x1, x8
00000000003e2e18	add	x0, sp, #0x8
00000000003e2e1c	mov	w2, #0x2
00000000003e2e20	bl	__ZN23csBinaryStream_OnStreamC2ERNSt3__19basic_iosIcNS0_11char_traitsIcEEEEj
00000000003e2e24	ldr	x0, [x20, #0x98]
00000000003e2e28	add	x1, sp, #0x8
00000000003e2e2c	mov	w2, #0x0
00000000003e2e30	mov	w3, #0x20
00000000003e2e34	bl	__ZN16ScreenParameters9SerializeER14csBinaryStreamiPP5ccErr
00000000003e2e38	mov	x0, x20
00000000003e2e3c	bl	__ZNK6MolKey14GetLocalBufferEv
00000000003e2e40	str	x0, [x20, #0x30]
00000000003e2e44	mov	x0, x20
00000000003e2e48	bl	__ZNK6MolKey6EncodeEv
00000000003e2e4c	ldr	x1, [x20, #0x30]
00000000003e2e50	ldr	x8, [x20, #0x98]
00000000003e2e54	ldrh	w8, [x8, #0x4]
00000000003e2e58	cmp	w8, #0x8
00000000003e2e5c	b.hs	0x3e2e68
00000000003e2e60	mov	w2, #0x2e
00000000003e2e64	b	0x3e2e7c
00000000003e2e68	ldrsw	x9, [x20, #0xa0]
00000000003e2e6c	cmp	w8, #0x33
00000000003e2e70	mov	w8, #0x10
00000000003e2e74	cinc	w8, w8, hs
00000000003e2e78	add	x2, x9, x8
00000000003e2e7c	mov	x0, x19
00000000003e2e80	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000003e2e84	adrp	x8, 1500 ; 0x9be000
00000000003e2e88	add	x8, x8, #0x770
00000000003e2e8c	add	x8, x8, #0x10
00000000003e2e90	str	x8, [sp, #0x8]
00000000003e2e94	add	x19, sp, #0x8
00000000003e2e98	add	x0, x19, #0x18
00000000003e2e9c	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
00000000003e2ea0	adrp	x8, 1499 ; 0x9bd000
00000000003e2ea4	add	x8, x8, #0x9b8
00000000003e2ea8	add	x8, x8, #0x10
00000000003e2eac	str	x8, [sp, #0x8]
00000000003e2eb0	add	x0, x19, #0x8
00000000003e2eb4	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000003e2eb8	ldp	x29, x30, [sp, #0xe0]
00000000003e2ebc	ldp	x20, x19, [sp, #0xd0]
00000000003e2ec0	add	sp, sp, #0xf0
00000000003e2ec4	ret
00000000003e2ec8	mov	x19, x0
00000000003e2ecc	add	x0, sp, #0x8
00000000003e2ed0	bl	__ZN23csBinaryStream_OnStreamD1Ev
00000000003e2ed4	mov	x0, x19
00000000003e2ed8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::MolKey(unsigned short)`

- **符号原名**：`__ZN6MolKeyC2Et`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
00000000003e22f0	sub	sp, sp, #0x80
00000000003e22f4	stp	x22, x21, [sp, #0x50]
00000000003e22f8	stp	x20, x19, [sp, #0x60]
00000000003e22fc	stp	x29, x30, [sp, #0x70]
00000000003e2300	add	x29, sp, #0x70
00000000003e2304	mov	x2, x1
00000000003e2308	mov	x19, x0
00000000003e230c	movi.2d	v0, #0000000000000000
00000000003e2310	mov	x21, x0
00000000003e2314	str	q0, [x21, #0x18]!
00000000003e2318	mov	x22, x0
00000000003e231c	str	q0, [x22, #0x80]!
00000000003e2320	stp	xzr, xzr, [x0]
00000000003e2324	str	wzr, [x0, #0x10]
00000000003e2328	stur	q0, [x0, #0x28]
00000000003e232c	str	q0, [x0, #0x90]
00000000003e2330	str	wzr, [x0, #0xa0]
00000000003e2334	mov	x0, sp
00000000003e2338	mov	w1, #0x2
00000000003e233c	mov	w3, #0x0
00000000003e2340	mov	w4, #-0x1
00000000003e2344	mov	w5, #0x0
00000000003e2348	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000003e234c	mov	x1, sp
00000000003e2350	mov	x0, x19
00000000003e2354	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000003e2358	mov	x0, sp
00000000003e235c	bl	__ZN16ScreenParametersD1Ev
00000000003e2360	mov	x0, x19
00000000003e2364	ldp	x29, x30, [sp, #0x70]
00000000003e2368	ldp	x20, x19, [sp, #0x60]
00000000003e236c	ldp	x22, x21, [sp, #0x50]
00000000003e2370	add	sp, sp, #0x80
00000000003e2374	ret
00000000003e2378	mov	x20, x0
00000000003e237c	mov	x0, sp
00000000003e2380	bl	__ZN16ScreenParametersD1Ev
00000000003e2384	b	0x3e238c
00000000003e2388	mov	x20, x0
00000000003e238c	ldr	x0, [x22]
00000000003e2390	cbz	x0, 0x3e239c
00000000003e2394	str	x0, [x19, #0x88]
00000000003e2398	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e239c	ldr	x0, [x21]
00000000003e23a0	cbz	x0, 0x3e23ac
00000000003e23a4	str	x0, [x19, #0x20]
00000000003e23a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e23ac	mov	x0, x20
00000000003e23b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::SetScreenParameters_mk(ScreenParameters const&)`

- **符号原名**：`__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
00000000003e23c0	stp	x22, x21, [sp, #-0x30]!
00000000003e23c4	stp	x20, x19, [sp, #0x10]
00000000003e23c8	stp	x29, x30, [sp, #0x20]
00000000003e23cc	add	x29, sp, #0x20
00000000003e23d0	mov	x21, x1
00000000003e23d4	mov	x19, x0
00000000003e23d8	add	x0, x0, #0x98
00000000003e23dc	bl	__Z13DeleteAndNullI16ScreenParametersEvRPT_
00000000003e23e0	mov	w0, #0x50
00000000003e23e4	bl	0x889298 ; symbol stub for: __Znwm
00000000003e23e8	mov	x20, x0
00000000003e23ec	mov	x1, x21
00000000003e23f0	bl	__ZN16ScreenParametersC1ERKS_
00000000003e23f4	str	x20, [x19, #0x98]
00000000003e23f8	mov	x0, x20
00000000003e23fc	bl	__ZNK16ScreenParameters20GetTotalWidthInBytesEv
00000000003e2400	mov	x8, x0
00000000003e2404	mov	x0, x19
00000000003e2408	ldr	x9, [x0, #0x18]!
00000000003e240c	str	w8, [x0, #0x88]
00000000003e2410	sxtw	x10, w8
00000000003e2414	ldr	x11, [x0, #0x8]
00000000003e2418	sub	x11, x11, x9
00000000003e241c	cmp	x11, w8, sxtw
00000000003e2420	b.hs	0x3e2438
00000000003e2424	sub	x1, x10, x11
00000000003e2428	ldp	x29, x30, [sp, #0x20]
00000000003e242c	ldp	x20, x19, [sp, #0x10]
00000000003e2430	ldp	x22, x21, [sp], #0x30
00000000003e2434	b	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
00000000003e2438	cmp	x11, x10
00000000003e243c	b.ls	0x3e2448
00000000003e2440	add	x8, x9, x10
00000000003e2444	str	x8, [x19, #0x20]
00000000003e2448	ldp	x29, x30, [sp, #0x20]
00000000003e244c	ldp	x20, x19, [sp, #0x10]
00000000003e2450	ldp	x22, x21, [sp], #0x30
00000000003e2454	ret
00000000003e2458	mov	x19, x0
00000000003e245c	mov	x0, x20
00000000003e2460	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e2464	mov	x0, x19
00000000003e2468	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::operator=(MolKey const&)`

- **符号原名**：`__ZN6MolKeyaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000003e24f0	stp	x22, x21, [sp, #-0x30]!
00000000003e24f4	stp	x20, x19, [sp, #0x10]
00000000003e24f8	stp	x29, x30, [sp, #0x20]
00000000003e24fc	add	x29, sp, #0x20
00000000003e2500	mov	x20, x1
00000000003e2504	mov	x19, x0
00000000003e2508	add	x0, x0, #0x98
00000000003e250c	bl	__Z13DeleteAndNullI16ScreenParametersEvRPT_
00000000003e2510	mov	w0, #0x50
00000000003e2514	bl	0x889298 ; symbol stub for: __Znwm
00000000003e2518	mov	x21, x0
00000000003e251c	ldr	x1, [x20, #0x98]
00000000003e2520	bl	__ZN16ScreenParametersC1ERKS_
00000000003e2524	str	x21, [x19, #0x98]
00000000003e2528	ldr	w8, [x20, #0xa0]
00000000003e252c	str	w8, [x19, #0xa0]
00000000003e2530	ldr	q0, [x20]
00000000003e2534	ldr	w8, [x20, #0x10]
00000000003e2538	str	w8, [x19, #0x10]
00000000003e253c	str	q0, [x19]
00000000003e2540	cmp	x19, x20
00000000003e2544	b.eq	0x3e2558
00000000003e2548	add	x0, x19, #0x18
00000000003e254c	ldp	x1, x2, [x20, #0x18]
00000000003e2550	sub	x3, x2, x1
00000000003e2554	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
00000000003e2558	str	xzr, [x19, #0x30]
00000000003e255c	mov	x0, x19
00000000003e2560	ldp	x29, x30, [sp, #0x20]
00000000003e2564	ldp	x20, x19, [sp, #0x10]
00000000003e2568	ldp	x22, x21, [sp], #0x30
00000000003e256c	ret
00000000003e2570	mov	x19, x0
00000000003e2574	mov	x0, x21
00000000003e2578	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e257c	mov	x0, x19
00000000003e2580	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::GetLocalBuffer() const`

- **符号原名**：`__ZNK6MolKey14GetLocalBufferEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000003e2714	stp	x20, x19, [sp, #-0x20]!
00000000003e2718	stp	x29, x30, [sp, #0x10]
00000000003e271c	add	x29, sp, #0x10
00000000003e2720	mov	x19, x0
00000000003e2724	ldr	x8, [x0, #0x98]
00000000003e2728	ldrh	w8, [x8, #0x4]
00000000003e272c	cmp	w8, #0x8
00000000003e2730	b.lo	0x3e2750
00000000003e2734	ldrsw	x9, [x19, #0xa0]
00000000003e2738	cmp	w8, #0x33
00000000003e273c	mov	w8, #0x10
00000000003e2740	cinc	w8, w8, hs
00000000003e2744	add	x10, x9, x8
00000000003e2748	cmp	w10, #0x41
00000000003e274c	b.hi	0x3e2758
00000000003e2750	add	x0, x19, #0x38
00000000003e2754	b	0x3e2790
00000000003e2758	mov	x0, x19
00000000003e275c	ldp	x8, x9, [x0, #0x80]!
00000000003e2760	sub	x11, x9, x8
00000000003e2764	cmp	x11, x10
00000000003e2768	b.hs	0x3e277c
00000000003e276c	sub	x1, x10, x11
00000000003e2770	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE8__appendEm
00000000003e2774	ldp	x8, x9, [x19, #0x80]
00000000003e2778	b	0x3e2788
00000000003e277c	b.ls	0x3e2788
00000000003e2780	add	x9, x8, x10
00000000003e2784	str	x9, [x19, #0x88]
00000000003e2788	cmp	x8, x9
00000000003e278c	csel	x0, xzr, x8, eq
00000000003e2790	ldp	x29, x30, [sp, #0x10]
00000000003e2794	ldp	x20, x19, [sp], #0x20
00000000003e2798	ret
```

### `MolKey::MolKey(MolKey const&)`

- **符号原名**：`__ZN6MolKeyC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000003e2470	stp	x22, x21, [sp, #-0x30]!
00000000003e2474	stp	x20, x19, [sp, #0x10]
00000000003e2478	stp	x29, x30, [sp, #0x20]
00000000003e247c	add	x29, sp, #0x20
00000000003e2480	mov	x19, x0
00000000003e2484	mov	x21, x0
00000000003e2488	str	xzr, [x21, #0x18]!
00000000003e248c	stp	xzr, xzr, [x0, #0x20]
00000000003e2490	stp	xzr, xzr, [x0]
00000000003e2494	str	wzr, [x0, #0x10]
00000000003e2498	movi.2d	v0, #0000000000000000
00000000003e249c	mov	x20, x0
00000000003e24a0	str	q0, [x20, #0x80]!
00000000003e24a4	str	q0, [x0, #0x90]
00000000003e24a8	bl	__ZN6MolKeyaSERKS_
00000000003e24ac	mov	x0, x19
00000000003e24b0	ldp	x29, x30, [sp, #0x20]
00000000003e24b4	ldp	x20, x19, [sp, #0x10]
00000000003e24b8	ldp	x22, x21, [sp], #0x30
00000000003e24bc	ret
00000000003e24c0	mov	x8, x20
00000000003e24c4	mov	x20, x0
00000000003e24c8	ldr	x0, [x8]
00000000003e24cc	cbz	x0, 0x3e24d8
00000000003e24d0	str	x0, [x19, #0x88]
00000000003e24d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e24d8	ldr	x0, [x21]
00000000003e24dc	cbz	x0, 0x3e24e8
00000000003e24e0	str	x0, [x19, #0x20]
00000000003e24e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e24e8	mov	x0, x20
00000000003e24ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::GetScreen() const`

- **符号原名**：`__ZNK6MolKey9GetScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000003e2c3c	stp	x22, x21, [sp, #-0x30]!
00000000003e2c40	stp	x20, x19, [sp, #0x10]
00000000003e2c44	stp	x29, x30, [sp, #0x20]
00000000003e2c48	add	x29, sp, #0x20
00000000003e2c4c	mov	x20, x0
00000000003e2c50	mov	x19, x8
00000000003e2c54	ldp	x21, x22, [x0, #0x18]
00000000003e2c58	mov	x0, x8
00000000003e2c5c	mov	w1, #-0x1
00000000003e2c60	bl	__ZN5ccSetC1Ei
00000000003e2c64	ldr	x0, [x20, #0x98]
00000000003e2c68	bl	__ZNK16ScreenParameters20GetTotalWidthInBytesEv
00000000003e2c6c	cmp	x21, x22
00000000003e2c70	csel	x1, xzr, x21, eq
00000000003e2c74	lsl	w2, w0, #3
00000000003e2c78	mov	x0, x19
00000000003e2c7c	mov	w3, #0x0
00000000003e2c80	bl	__ZN5ccSet11SetBitsAddrEPvib
00000000003e2c84	ldp	x29, x30, [sp, #0x20]
00000000003e2c88	ldp	x20, x19, [sp, #0x10]
00000000003e2c8c	ldp	x22, x21, [sp], #0x30
00000000003e2c90	ret
00000000003e2c94	mov	x20, x0
00000000003e2c98	mov	x0, x19
00000000003e2c9c	bl	__ZN5ccSetD1Ev
00000000003e2ca0	mov	x0, x20
00000000003e2ca4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolKey::MFKeyOverflows(unsigned int)`

- **符号原名**：`__ZN6MolKey14MFKeyOverflowsEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000003e3a00	mov	x10, #0x0
00000000003e3a04	mov	w8, #0x1
00000000003e3a08	mov	w9, #-0x1
00000000003e3a0c	adrp	x11, 1410 ; 0x965000
00000000003e3a10	add	x11, x11, #0xc14
00000000003e3a14	ldur	w12, [x11, #-0x4]
00000000003e3a18	lsl	w13, w9, w12
00000000003e3a1c	bics	w13, w0, w13
00000000003e3a20	b.eq	0x3e3a3c
00000000003e3a24	ldur	w14, [x11, #-0x8]
00000000003e3a28	cmp	w14, #0x3e7
00000000003e3a2c	b.eq	0x3e3a5c
00000000003e3a30	ldr	w14, [x11]
00000000003e3a34	cmp	w13, w14
00000000003e3a38	b.hs	0x3e3a5c
00000000003e3a3c	lsr	w0, w0, w12
00000000003e3a40	cmp	x10, #0x8
00000000003e3a44	add	x12, x10, #0x1
00000000003e3a48	cset	w8, lo
00000000003e3a4c	add	x11, x11, #0x10
00000000003e3a50	mov	x10, x12
00000000003e3a54	cmp	x12, #0x9
00000000003e3a58	b.ne	0x3e3a14
00000000003e3a5c	and	w0, w8, #0x1
00000000003e3a60	ret
```

### `MolKey::Width_InBytes() const`

- **符号原名**：`__ZNK6MolKey13Width_InBytesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000002cf70	stp	x20, x19, [sp, #-0x20]!
000000000002cf74	stp	x29, x30, [sp, #0x10]
000000000002cf78	add	x29, sp, #0x10
000000000002cf7c	mov	x19, x0
000000000002cf80	bl	__ZNK6MolKey10GetVersionEv
000000000002cf84	cmp	w0, #0x8
000000000002cf88	b.hs	0x2cf94
000000000002cf8c	mov	w0, #0x2e
000000000002cf90	b	0x2cfb0
000000000002cf94	ldr	w20, [x19, #0xa0]
000000000002cf98	mov	x0, x19
000000000002cf9c	bl	__ZNK6MolKey10GetVersionEv
000000000002cfa0	cmp	w0, #0x33
000000000002cfa4	mov	w8, #0x10
000000000002cfa8	cinc	w8, w8, hs
000000000002cfac	add	w0, w8, w20
000000000002cfb0	ldp	x29, x30, [sp, #0x10]
000000000002cfb4	ldp	x20, x19, [sp], #0x20
000000000002cfb8	ret
```

### `MolKey::~MolKey()`

- **符号原名**：`__ZN6MolKeyD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000003e2588	stp	x20, x19, [sp, #-0x20]!
00000000003e258c	stp	x29, x30, [sp, #0x10]
00000000003e2590	add	x29, sp, #0x10
00000000003e2594	mov	x19, x0
00000000003e2598	add	x0, x0, #0x98
00000000003e259c	bl	__Z13DeleteAndNullI16ScreenParametersEvRPT_
00000000003e25a0	ldr	x0, [x19, #0x80]
00000000003e25a4	cbz	x0, 0x3e25b0
00000000003e25a8	str	x0, [x19, #0x88]
00000000003e25ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e25b0	ldr	x0, [x19, #0x18]
00000000003e25b4	cbz	x0, 0x3e25c0
00000000003e25b8	str	x0, [x19, #0x20]
00000000003e25bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e25c0	mov	x0, x19
00000000003e25c4	ldp	x29, x30, [sp, #0x10]
00000000003e25c8	ldp	x20, x19, [sp], #0x20
00000000003e25cc	ret
```

### `MolKey::MFKeyScreenMask(int)`

- **符号原名**：`__ZN6MolKey15MFKeyScreenMaskEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003e3680	mov	x8, #0x0
00000000003e3684	adrp	x9, 1410 ; 0x965000
00000000003e3688	add	x9, x9, #0xc0c
00000000003e368c	ldr	w10, [x9, x8]
00000000003e3690	cmp	w10, w0
00000000003e3694	b.eq	0x3e36b4
00000000003e3698	cmp	w10, #0x3e7
00000000003e369c	b.eq	0x3e36b4
00000000003e36a0	add	x8, x8, #0x10
00000000003e36a4	cmp	w8, #0x90
00000000003e36a8	b.ne	0x3e368c
00000000003e36ac	mov	w0, #0x0
00000000003e36b0	ret
00000000003e36b4	add	x8, x9, x8
00000000003e36b8	ldr	w0, [x8, #0xc]
00000000003e36bc	ret
```

### `MolKey::PackToBuffer() const`

- **符号原名**：`__ZNK6MolKey12PackToBufferEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000003e2a2c	stp	x20, x19, [sp, #-0x20]!
00000000003e2a30	stp	x29, x30, [sp, #0x10]
00000000003e2a34	add	x29, sp, #0x10
00000000003e2a38	mov	x19, x0
00000000003e2a3c	bl	__ZNK6MolKey14GetLocalBufferEv
00000000003e2a40	str	x0, [x19, #0x30]
00000000003e2a44	mov	x0, x19
00000000003e2a48	bl	__ZNK6MolKey6EncodeEv
00000000003e2a4c	ldr	x0, [x19, #0x30]
00000000003e2a50	ldp	x29, x30, [sp, #0x10]
00000000003e2a54	ldp	x20, x19, [sp], #0x20
00000000003e2a58	ret
```

### `MolKey::Pack(unsigned int*, int, int, int)`

- **符号原名**：`__ZN6MolKey4PackEPjiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000003e3824	mov	w8, #-0x1
00000000003e3828	lsl	w8, w8, w2
00000000003e382c	mvn	w9, w8
00000000003e3830	cmp	w9, w1
00000000003e3834	csinv	w8, w1, w8, hs
00000000003e3838	lsl	w8, w8, w3
00000000003e383c	ldr	w9, [x0]
00000000003e3840	orr	w8, w9, w8
00000000003e3844	str	w8, [x0]
00000000003e3848	ret
```

### `MolKey::ExtractBits(unsigned int*, int)`

- **符号原名**：`__ZN6MolKey11ExtractBitsEPji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000003e39e0	mov	w8, #-0x1
00000000003e39e4	lsl	w8, w8, w1
00000000003e39e8	ldr	w9, [x0]
00000000003e39ec	bic	w8, w9, w8
00000000003e39f0	lsr	w9, w9, w1
00000000003e39f4	str	w9, [x0]
00000000003e39f8	mov	x0, x8
00000000003e39fc	ret
```

### `MolKey::SetScreen(ccSet const&)`

- **符号原名**：`__ZN6MolKey9SetScreenERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003e2ca8	ldr	x1, [x1, #0x38]
00000000003e2cac	ldp	x8, x9, [x0, #0x18]
00000000003e2cb0	cmp	x8, x9
00000000003e2cb4	csel	x8, xzr, x8, eq
00000000003e2cb8	ldrsw	x2, [x0, #0xa0]
00000000003e2cbc	mov	x0, x8
00000000003e2cc0	b	0x889688 ; symbol stub for: _memcpy
```


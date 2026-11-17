# 类反汇编规范：`CDConstraintAngle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDConstraintAngle::GetTagRect(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double*, std::__1::vector<double, std::__1::allocator<double>>*, std::__1::vector<CDText*, std::__1::allocator<CDText*>>*) const` | 54 | Complex |
| `CDConstraintAngle::CalcTags() const` | 455 | Complex |
| `CDConstraintAngle::~CDConstraintAngle()` | 19 | Medium |
| `CDConstraintAngle::~CDConstraintAngle()` | 1 | Trivial/Inline |
| `CDConstraintAngle::~CDConstraintAngle()` | 5 | Medium |
| `CDConstraintAngle::IsLegalRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 117 | Complex |
| `CDConstraintAngle::Invalidate() const` | 16 | Medium |
| `CDConstraintAngle::Validate() const` | 374 | Complex |
| `CDConstraintAngle::GetPos() const` | 56 | Complex |
| `CDConstraintAngle::GetOwnBounds() const` | 61 | Complex |
| `CDConstraintAngle::DrawGraphic(CwPortBase&) const` | 15 | Medium |
| `CDConstraintAngle::Near(cs::PointTemplate3D<double> const&) const` | 6 | Medium |
| `CDConstraintAngle::IsInPolygon(CwPoly const&) const` | 6 | Medium |
| `CDConstraintAngle::HighlightObject(ObjectHighlighterBase const&) const` | 20 | Medium |
| `CDConstraintAngle::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 35 | Complex |
| `CDConstraintAngle::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 22 | Medium |
| `CDConstraintAngle::GetConstraintType() const` | 2 | Trivial/Inline |
| `CDConstraintAngle::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDConstraintAngle::CalcTags() const`

- **符号原名**：`__ZNK17CDConstraintAngle8CalcTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：455 行

```asm
0000000000065a84	sub	sp, sp, #0x110
0000000000065a88	stp	d11, d10, [sp, #0x90]
0000000000065a8c	stp	d9, d8, [sp, #0xa0]
0000000000065a90	stp	x28, x27, [sp, #0xb0]
0000000000065a94	stp	x26, x25, [sp, #0xc0]
0000000000065a98	stp	x24, x23, [sp, #0xd0]
0000000000065a9c	stp	x22, x21, [sp, #0xe0]
0000000000065aa0	stp	x20, x19, [sp, #0xf0]
0000000000065aa4	stp	x29, x30, [sp, #0x100]
0000000000065aa8	add	x29, sp, #0x100
0000000000065aac	mov	x19, x0
0000000000065ab0	add	x0, sp, #0x80
0000000000065ab4	mov	x1, x19
0000000000065ab8	bl	__ZN12UndoDisablerC1EPK8CDObject
0000000000065abc	adrp	x1, 1457 ; 0x616000
0000000000065ac0	add	x1, x1, #0x3c1 ; literal pool for: "angle"
0000000000065ac4	add	x0, sp, #0x68
0000000000065ac8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000065acc	add	x1, sp, #0x68
0000000000065ad0	mov	x0, x19
0000000000065ad4	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000065ad8	mov	x20, x0
0000000000065adc	ldrsb	w8, [sp, #0x7f]
0000000000065ae0	tbz	w8, #0x1f, 0x65aec
0000000000065ae4	ldr	x0, [sp, #0x68]
0000000000065ae8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000065aec	ldp	d8, d9, [x19, #0x118]
0000000000065af0	adrp	x8, 1556 ; 0x679000
0000000000065af4	ldr	x8, [x8, #0x508] ; literal pool symbol address: __ZN2cs13kSymbolDegreeE
0000000000065af8	ldr	x1, [x8]
0000000000065afc	add	x0, sp, #0x50
0000000000065b00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000065b04	add	x8, sp, #0x68
0000000000065b08	add	x0, sp, #0x50
0000000000065b0c	fmov	d0, d8
0000000000065b10	fmov	d1, d9
0000000000065b14	bl	0x5742d0 ; symbol stub for: __ZN2cs17BuildNumericRangeEddRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000065b18	ldrsb	w8, [sp, #0x67]
0000000000065b1c	tbz	w8, #0x1f, 0x65b28
0000000000065b20	ldr	x0, [sp, #0x50]
0000000000065b24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000065b28	add	x1, sp, #0x68
0000000000065b2c	mov	x0, x20
0000000000065b30	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000065b34	cbz	w0, 0x65b70
0000000000065b38	adrp	x1, 1457 ; 0x616000
0000000000065b3c	add	x1, x1, #0x3c1 ; literal pool for: "angle"
0000000000065b40	add	x0, sp, #0x50
0000000000065b44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000065b48	add	x2, sp, #0x50
0000000000065b4c	add	x3, sp, #0x68
0000000000065b50	mov	x0, x19
0000000000065b54	mov	x1, x20
0000000000065b58	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
0000000000065b5c	mov	x20, x0
0000000000065b60	ldrsb	w8, [sp, #0x67]
0000000000065b64	tbz	w8, #0x1f, 0x65b70
0000000000065b68	ldr	x0, [sp, #0x50]
0000000000065b6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000065b70	stp	xzr, xzr, [sp, #0x50]
0000000000065b74	str	xzr, [sp, #0x60]
0000000000065b78	cbz	x20, 0x65bd4
0000000000065b7c	ldrb	w8, [x20, #0x3c]
0000000000065b80	cbz	w8, 0x65bd4
0000000000065b84	add	x8, sp, #0x50
0000000000065b88	add	x0, x8, #0x10
0000000000065b8c	mov	w1, #0x1
0000000000065b90	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000065b94	add	x9, x0, x1, lsl #3
0000000000065b98	mov	x10, x0
0000000000065b9c	str	x20, [x10], #0x8
0000000000065ba0	ldp	x11, x8, [sp, #0x50]
0000000000065ba4	cmp	x8, x11
0000000000065ba8	b.eq	0x65bc0
0000000000065bac	ldr	x12, [x8, #-0x8]!
0000000000065bb0	str	x12, [x0, #-0x8]!
0000000000065bb4	cmp	x8, x11
0000000000065bb8	b.ne	0x65bac
0000000000065bbc	ldr	x8, [sp, #0x50]
0000000000065bc0	stp	x0, x10, [sp, #0x50]
0000000000065bc4	str	x9, [sp, #0x60]
0000000000065bc8	cbz	x8, 0x65bd4
0000000000065bcc	mov	x0, x8
0000000000065bd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000065bd4	ldr	x25, [x19, #0xb0]
0000000000065bd8	add	x21, x19, #0xb8
0000000000065bdc	cmp	x25, x21
0000000000065be0	b.eq	0x65d24
0000000000065be4	add	x8, sp, #0x50
0000000000065be8	add	x20, x8, #0x10
0000000000065bec	mov	w22, #0x6e61
0000000000065bf0	movk	w22, #0x6c67, lsl #16
0000000000065bf4	mov	w23, #0x65
0000000000065bf8	mov	x24, #0x7ffffffffffffff8
0000000000065bfc	mov	x26, #0x1fffffffffffffff
0000000000065c00	ldr	x8, [x25, #0x20]
0000000000065c04	ldrb	w9, [x8, #0x3c]
0000000000065c08	cbz	w9, 0x65cec
0000000000065c0c	add	x9, x8, #0x248
0000000000065c10	ldrsb	w10, [x8, #0x25f]
0000000000065c14	tbnz	w10, #0x1f, 0x65c24
0000000000065c18	cmp	w10, #0x5
0000000000065c1c	b.eq	0x65c34
0000000000065c20	b	0x65c4c
0000000000065c24	ldr	x10, [x8, #0x250]
0000000000065c28	cmp	x10, #0x5
0000000000065c2c	b.ne	0x65c4c
0000000000065c30	ldr	x9, [x9]
0000000000065c34	ldr	w10, [x9]
0000000000065c38	eor	w10, w10, w22
0000000000065c3c	ldrb	w9, [x9, #0x4]
0000000000065c40	eor	w9, w9, w23
0000000000065c44	orr	w9, w10, w9
0000000000065c48	cbz	w9, 0x65cec
0000000000065c4c	ldp	x9, x10, [sp, #0x58]
0000000000065c50	cmp	x9, x10
0000000000065c54	b.eq	0x65c64
0000000000065c58	str	x8, [x9], #0x8
0000000000065c5c	str	x9, [sp, #0x58]
0000000000065c60	b	0x65cec
0000000000065c64	ldr	x10, [sp, #0x50]
0000000000065c68	sub	x9, x9, x10
0000000000065c6c	asr	x27, x9, #3
0000000000065c70	add	x10, x27, #0x1
0000000000065c74	lsr	x11, x10, #61
0000000000065c78	cbnz	x11, 0x660c4
0000000000065c7c	asr	x11, x9, #2
0000000000065c80	cmp	x11, x10
0000000000065c84	csel	x10, x11, x10, hi
0000000000065c88	cmp	x9, x24
0000000000065c8c	csel	x1, x10, x26, lo
0000000000065c90	cbz	x1, 0x65ca4
0000000000065c94	mov	x0, x20
0000000000065c98	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000065c9c	ldr	x8, [x25, #0x20]
0000000000065ca0	b	0x65ca8
0000000000065ca4	mov	x0, #0x0
0000000000065ca8	add	x9, x0, x27, lsl #3
0000000000065cac	mov	x10, x9
0000000000065cb0	str	x8, [x10], #0x8
0000000000065cb4	ldp	x11, x8, [sp, #0x50]
0000000000065cb8	cmp	x8, x11
0000000000065cbc	b.eq	0x65cd4
0000000000065cc0	ldr	x12, [x8, #-0x8]!
0000000000065cc4	str	x12, [x9, #-0x8]!
0000000000065cc8	cmp	x8, x11
0000000000065ccc	b.ne	0x65cc0
0000000000065cd0	ldr	x8, [sp, #0x50]
0000000000065cd4	add	x11, x0, x1, lsl #3
0000000000065cd8	stp	x9, x10, [sp, #0x50]
0000000000065cdc	str	x11, [sp, #0x60]
0000000000065ce0	cbz	x8, 0x65cec
0000000000065ce4	mov	x0, x8
0000000000065ce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000065cec	ldr	x9, [x25, #0x8]
0000000000065cf0	cbz	x9, 0x65d04
0000000000065cf4	mov	x8, x9
0000000000065cf8	ldr	x9, [x9]
0000000000065cfc	cbnz	x9, 0x65cf4
0000000000065d00	b	0x65d18
0000000000065d04	ldr	x8, [x25, #0x10]
0000000000065d08	ldr	x9, [x8]
0000000000065d0c	cmp	x9, x25
0000000000065d10	mov	x25, x8
0000000000065d14	b.ne	0x65d04
0000000000065d18	mov	x25, x8
0000000000065d1c	cmp	x8, x21
0000000000065d20	b.ne	0x65c00
0000000000065d24	ldrb	w8, [sp, #0x7f]
0000000000065d28	sxtb	w9, w8
0000000000065d2c	ldr	x10, [sp, #0x70]
0000000000065d30	cmp	w9, #0x0
0000000000065d34	csel	x8, x10, x8, lt
0000000000065d38	cbnz	x8, 0x65d48
0000000000065d3c	ldp	x0, x8, [sp, #0x50]
0000000000065d40	cmp	x0, x8
0000000000065d44	b.eq	0x66078
0000000000065d48	stp	xzr, xzr, [sp, #0x38]
0000000000065d4c	str	xzr, [sp, #0x48]
0000000000065d50	add	x8, sp, #0x38
0000000000065d54	add	x20, x8, #0x10
0000000000065d58	ldp	d9, d8, [x19, #0x140]
0000000000065d5c	ldp	d10, d11, [x19, #0x158]
0000000000065d60	mov	x0, x20
0000000000065d64	mov	w1, #0x1
0000000000065d68	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000065d6c	mov	x21, x0
0000000000065d70	mov	x22, x1
0000000000065d74	fsub	d0, d8, d11
0000000000065d78	fsub	d1, d9, d10
0000000000065d7c	bl	0x575b54 ; symbol stub for: _atan2
0000000000065d80	ldp	x0, x8, [sp, #0x38]
0000000000065d84	add	x23, x21, x22, lsl #3
0000000000065d88	mov	x22, x21
0000000000065d8c	str	d0, [x22], #0x8
0000000000065d90	cmp	x8, x0
0000000000065d94	b.eq	0x65da4
0000000000065d98	ldr	d0, [x8, #-0x8]!
0000000000065d9c	str	d0, [x21, #-0x8]!
0000000000065da0	b	0x65d90
0000000000065da4	stp	x21, x22, [sp, #0x38]
0000000000065da8	str	x23, [sp, #0x48]
0000000000065dac	cbz	x0, 0x65db8
0000000000065db0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000065db4	ldp	x22, x23, [sp, #0x40]
0000000000065db8	ldp	d1, d0, [x19, #0x158]
0000000000065dbc	ldp	d3, d2, [x19, #0x140]
0000000000065dc0	fsub	d0, d0, d2
0000000000065dc4	fsub	d1, d1, d3
0000000000065dc8	bl	0x575b54 ; symbol stub for: _atan2
0000000000065dcc	fmov	d8, d0
0000000000065dd0	cmp	x22, x23
0000000000065dd4	b.hs	0x65de4
0000000000065dd8	str	d8, [x22], #0x8
0000000000065ddc	str	x22, [sp, #0x40]
0000000000065de0	b	0x65e6c
0000000000065de4	ldr	x0, [sp, #0x38]
0000000000065de8	sub	x8, x22, x0
0000000000065dec	asr	x21, x8, #3
0000000000065df0	add	x8, x21, #0x1
0000000000065df4	lsr	x9, x8, #61
0000000000065df8	cbnz	x9, 0x660d0
0000000000065dfc	mov	x9, #0x7ffffffffffffff8
0000000000065e00	sub	x10, x23, x0
0000000000065e04	asr	x11, x10, #2
0000000000065e08	cmp	x11, x8
0000000000065e0c	csel	x8, x11, x8, hi
0000000000065e10	cmp	x10, x9
0000000000065e14	mov	x9, #0x1fffffffffffffff
0000000000065e18	csel	x1, x8, x9, lo
0000000000065e1c	cbz	x1, 0x65e34
0000000000065e20	mov	x0, x20
0000000000065e24	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000065e28	mov	x8, x0
0000000000065e2c	ldp	x0, x22, [sp, #0x38]
0000000000065e30	b	0x65e38
0000000000065e34	mov	x8, #0x0
0000000000065e38	add	x9, x8, x21, lsl #3
0000000000065e3c	add	x8, x8, x1, lsl #3
0000000000065e40	mov	x10, x9
0000000000065e44	str	d8, [x10], #0x8
0000000000065e48	cmp	x22, x0
0000000000065e4c	b.eq	0x65e5c
0000000000065e50	ldr	d0, [x22, #-0x8]!
0000000000065e54	str	d0, [x9, #-0x8]!
0000000000065e58	b	0x65e48
0000000000065e5c	stp	x9, x10, [sp, #0x38]
0000000000065e60	str	x8, [sp, #0x48]
0000000000065e64	cbz	x0, 0x65e6c
0000000000065e68	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 205 instructions)
```

### `CDConstraintAngle::Validate() const`

- **符号原名**：`__ZNK17CDConstraintAngle8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：374 行

```asm
000000000017f388	sub	sp, sp, #0x180
000000000017f38c	stp	d15, d14, [sp, #0xe0]
000000000017f390	stp	d13, d12, [sp, #0xf0]
000000000017f394	stp	d11, d10, [sp, #0x100]
000000000017f398	stp	d9, d8, [sp, #0x110]
000000000017f39c	stp	x28, x27, [sp, #0x120]
000000000017f3a0	stp	x26, x25, [sp, #0x130]
000000000017f3a4	stp	x24, x23, [sp, #0x140]
000000000017f3a8	stp	x22, x21, [sp, #0x150]
000000000017f3ac	stp	x20, x19, [sp, #0x160]
000000000017f3b0	stp	x29, x30, [sp, #0x170]
000000000017f3b4	add	x29, sp, #0x170
000000000017f3b8	ldrb	w8, [x0, #0x39]
000000000017f3bc	cbnz	w8, 0x17f8d8
000000000017f3c0	mov	x19, x0
000000000017f3c4	add	x20, x0, #0x128
000000000017f3c8	ldp	d8, d15, [x0, #0x128]
000000000017f3cc	add	x22, x0, #0x140
000000000017f3d0	ldp	d14, d13, [x0, #0x138]
000000000017f3d4	ldp	d12, d11, [x0, #0x148]
000000000017f3d8	add	x23, x0, #0x158
000000000017f3dc	ldp	d10, d9, [x0, #0x158]
000000000017f3e0	ldr	d0, [x0, #0x168]
000000000017f3e4	str	d0, [sp, #0x8]
000000000017f3e8	stp	xzr, xzr, [x29, #-0xa8]
000000000017f3ec	stur	xzr, [x29, #-0x98]
000000000017f3f0	stp	xzr, xzr, [sp, #0xb0]
000000000017f3f4	str	xzr, [sp, #0xc0]
000000000017f3f8	stp	xzr, xzr, [sp, #0x98]
000000000017f3fc	str	xzr, [sp, #0xa8]
000000000017f400	stp	xzr, xzr, [sp, #0x80]
000000000017f404	add	x21, x0, #0x100
000000000017f408	str	xzr, [sp, #0x90]
000000000017f40c	sub	x4, x29, #0xa8
000000000017f410	add	x5, sp, #0xb0
000000000017f414	add	x6, sp, #0x98
000000000017f418	add	x7, sp, #0x80
000000000017f41c	mov	x0, x21
000000000017f420	mov	x1, x20
000000000017f424	mov	x2, x22
000000000017f428	mov	x3, x23
000000000017f42c	bl	__Z23CalcAngleFromGeometriesRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERN2cs15PointTemplate3DIdEESB_SB_SB_SB_SB_SB_
000000000017f430	ldr	x0, [x19, #0x170]
000000000017f434	cbz	x0, 0x17f590
000000000017f438	ldr	d0, [x20]
000000000017f43c	fcmp	d0, d8
000000000017f440	b.ne	0x17f590
000000000017f444	ldr	d0, [x19, #0x130]
000000000017f448	fcmp	d0, d15
000000000017f44c	b.ne	0x17f590
000000000017f450	ldr	d0, [x19, #0x138]
000000000017f454	fcmp	d0, d14
000000000017f458	b.ne	0x17f590
000000000017f45c	ldr	d0, [x22]
000000000017f460	fcmp	d0, d13
000000000017f464	b.ne	0x17f590
000000000017f468	ldr	d0, [x19, #0x148]
000000000017f46c	fcmp	d0, d12
000000000017f470	b.ne	0x17f590
000000000017f474	ldr	d0, [x19, #0x150]
000000000017f478	fcmp	d0, d11
000000000017f47c	b.ne	0x17f590
000000000017f480	ldr	d0, [x23]
000000000017f484	fcmp	d0, d10
000000000017f488	b.ne	0x17f590
000000000017f48c	ldr	d0, [x19, #0x160]
000000000017f490	fcmp	d0, d9
000000000017f494	b.ne	0x17f590
000000000017f498	ldr	d0, [x19, #0x168]
000000000017f49c	ldr	d1, [sp, #0x8]
000000000017f4a0	fcmp	d0, d1
000000000017f4a4	b.ne	0x17f590
000000000017f4a8	ldr	x8, [x0, #0xa8]
000000000017f4ac	ldr	x9, [x19, #0xa8]
000000000017f4b0	cmp	x8, x9
000000000017f4b4	b.ne	0x17f590
000000000017f4b8	ldr	x9, [x0, #0x98]
000000000017f4bc	add	x26, x0, #0xa0
000000000017f4c0	cmp	x9, x26
000000000017f4c4	b.eq	0x17f55c
000000000017f4c8	mov	x8, x9
000000000017f4cc	ldr	x25, [x19, #0x98]
000000000017f4d0	ldr	w9, [x8, #0x20]
000000000017f4d4	ldr	w10, [x25, #0x20]
000000000017f4d8	cmp	w9, w10
000000000017f4dc	b.ne	0x17f590
000000000017f4e0	add	x0, x8, #0x28
000000000017f4e4	add	x1, x25, #0x28
000000000017f4e8	mov	x24, x8
000000000017f4ec	bl	__ZNK9CDVarianteqERKS_
000000000017f4f0	cbz	w0, 0x17f590
000000000017f4f4	ldr	x9, [x24, #0x8]
000000000017f4f8	cbz	x9, 0x17f50c
000000000017f4fc	mov	x8, x9
000000000017f500	ldr	x9, [x9]
000000000017f504	cbnz	x9, 0x17f4fc
000000000017f508	b	0x17f520
000000000017f50c	ldr	x8, [x24, #0x10]
000000000017f510	ldr	x9, [x8]
000000000017f514	cmp	x9, x24
000000000017f518	mov	x24, x8
000000000017f51c	b.ne	0x17f50c
000000000017f520	ldr	x10, [x25, #0x8]
000000000017f524	cbz	x10, 0x17f538
000000000017f528	mov	x9, x10
000000000017f52c	ldr	x10, [x10]
000000000017f530	cbnz	x10, 0x17f528
000000000017f534	b	0x17f54c
000000000017f538	ldr	x9, [x25, #0x10]
000000000017f53c	ldr	x10, [x9]
000000000017f540	cmp	x10, x25
000000000017f544	mov	x25, x9
000000000017f548	b.ne	0x17f538
000000000017f54c	mov	x25, x9
000000000017f550	cmp	x8, x26
000000000017f554	b.ne	0x17f4d0
000000000017f558	ldr	x0, [x19, #0x170]
000000000017f55c	ldr	x8, [x0]
000000000017f560	ldr	x9, [x8, #0x308]
000000000017f564	add	x8, sp, #0x58
000000000017f568	blr	x9
000000000017f56c	ldr	x8, [x19]
000000000017f570	ldr	x9, [x8, #0x308]
000000000017f574	add	x8, sp, #0x40
000000000017f578	mov	x0, x19
000000000017f57c	blr	x9
000000000017f580	add	x0, sp, #0x58
000000000017f584	add	x1, sp, #0x40
000000000017f588	bl	__ZNK7CDColorneERKS_
000000000017f58c	tbz	w0, #0x0, 0x17f8c0
000000000017f590	ldr	x8, [x19, #0x70]
000000000017f594	ldr	x1, [x8, #0x8]
000000000017f598	add	x0, sp, #0x70
000000000017f59c	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000017f5a0	ldr	x24, [x19, #0x170]
000000000017f5a4	cbnz	x24, 0x17f5c0
000000000017f5a8	mov	w0, #0x1c0
000000000017f5ac	bl	0x5759bc ; symbol stub for: __Znwm
000000000017f5b0	mov	x24, x0
000000000017f5b4	ldr	x1, [x19, #0x70]
000000000017f5b8	bl	__ZN8CDSplineC1EPK4Page
000000000017f5bc	str	x24, [x19, #0x170]
000000000017f5c0	mov	x0, x24
000000000017f5c4	mov	x1, x20
000000000017f5c8	mov	x2, x22
000000000017f5cc	mov	x3, x23
000000000017f5d0	mov	w4, #0x0
000000000017f5d4	bl	__ZN8CDSpline12ComputeArc3DERKN2cs15PointTemplate3DIdEES4_S4_b
000000000017f5d8	ldp	x9, x8, [x19, #0x100]
000000000017f5dc	sub	x8, x8, x9
000000000017f5e0	cmp	x8, #0x18
000000000017f5e4	b.eq	0x17f880
000000000017f5e8	ldr	x0, [x19, #0x170]
000000000017f5ec	ldp	x1, x2, [x0, #0x148]
000000000017f5f0	ldp	d2, d0, [x1, #0x18]
000000000017f5f4	stp	d2, d0, [sp, #0x58]
000000000017f5f8	ldr	d1, [x1, #0x28]
000000000017f5fc	str	d1, [sp, #0x68]
000000000017f600	sub	x8, x2, x1
000000000017f604	asr	x8, x8, #3
000000000017f608	mov	x9, #-0x5555555555555556
000000000017f60c	movk	x9, #0xaaab
000000000017f610	mul	x3, x8, x9
000000000017f614	sub	w8, w3, #0x2
000000000017f618	mov	w9, #0x18
000000000017f61c	smaddl	x8, w8, w9, x1
000000000017f620	ldr	q3, [x8]
000000000017f624	str	q3, [sp, #0x40]
000000000017f628	ldr	d3, [x8, #0x10]
000000000017f62c	str	d3, [sp, #0x50]
000000000017f630	cmp	w3, #0x1
000000000017f634	b.lt	0x17f6b4
000000000017f638	stp	d2, d0, [x1]
000000000017f63c	str	d1, [x1, #0x10]
000000000017f640	ldr	x8, [x0]
000000000017f644	ldr	x8, [x8, #0xb0]
000000000017f648	blr	x8
000000000017f64c	ldr	x0, [x19, #0x170]
000000000017f650	ldp	x1, x2, [x0, #0x148]
000000000017f654	sub	x8, x2, x1
000000000017f658	asr	x8, x8, #3
000000000017f65c	mov	x9, #-0x5555555555555556
000000000017f660	movk	x9, #0xaaab
000000000017f664	mul	x3, x8, x9
000000000017f668	cmp	w3, #0x1
000000000017f66c	b.lt	0x17f6b4
000000000017f670	sub	w8, w3, #0x1
000000000017f674	mov	w9, #0x18
000000000017f678	umaddl	x8, w8, w9, x1
000000000017f67c	ldr	q0, [sp, #0x40]
000000000017f680	str	q0, [x8]
000000000017f684	ldr	d0, [sp, #0x50]
000000000017f688	str	d0, [x8, #0x10]
000000000017f68c	ldr	x8, [x0]
000000000017f690	ldr	x8, [x8, #0xb0]
000000000017f694	blr	x8
000000000017f698	ldr	x8, [x19, #0x170]
000000000017f69c	ldp	x1, x2, [x8, #0x148]
000000000017f6a0	sub	x8, x2, x1
000000000017f6a4	asr	x8, x8, #3
000000000017f6a8	mov	x9, #-0x5555555555555556
000000000017f6ac	movk	x9, #0xaaab
000000000017f6b0	mul	x3, x8, x9
000000000017f6b4	stp	xzr, xzr, [sp, #0x28]
000000000017f6b8	str	xzr, [sp, #0x38]
000000000017f6bc	add	x0, sp, #0x28
000000000017f6c0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000017f6c4	ldr	x1, [sp, #0x28]
000000000017f6c8	add	x0, sp, #0x28
000000000017f6cc	add	x3, sp, #0x80
000000000017f6d0	mov	w2, #0x3
000000000017f6d4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE6insertENS_11__wrap_iterIPKS3_EEmRS8_
000000000017f6d8	ldr	x0, [x19, #0x170]
000000000017f6dc	add	x1, sp, #0x28
000000000017f6e0	bl	__ZN8CDSpline9SetPointsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
000000000017f6e4	ldr	x0, [x19, #0x170]
000000000017f6e8	sub	x1, x29, #0xa8
000000000017f6ec	bl	__ZN8CDSpline12AppendCornerERKN2cs15PointTemplate3DIdEE
000000000017f6f0	ldr	x0, [x19, #0x170]
000000000017f6f4	add	x1, sp, #0x40
000000000017f6f8	bl	__ZN8CDSpline12AppendCornerERKN2cs15PointTemplate3DIdEE
000000000017f6fc	ldr	x0, [x19, #0x170]
000000000017f700	mov	x1, x20
000000000017f704	bl	__ZN8CDSpline12AppendCornerERKN2cs15PointTemplate3DIdEE
000000000017f708	ldp	x9, x8, [x19, #0x100]
000000000017f70c	sub	x8, x8, x9
000000000017f710	cmp	x8, #0x10
000000000017f714	b.ne	0x17f864
000000000017f718	ldr	x0, [x19, #0x170]
000000000017f71c	add	x1, sp, #0xb0
000000000017f720	bl	__ZN8CDSpline12AppendCornerERKN2cs15PointTemplate3DIdEE
000000000017f724	ldr	x8, [x21]
000000000017f728	ldr	x0, [x8]
000000000017f72c	cbz	x0, 0x17f7b8
000000000017f730	adrp	x1, 1300 ; 0x693000
000000000017f734	add	x1, x1, #0x818
000000000017f738	adrp	x2, 1296 ; 0x68f000
000000000017f73c	add	x2, x2, #0xdf8
000000000017f740	mov	x3, #0x0
000000000017f744	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000017f748	cbz	x0, 0x17f7b8
000000000017f74c	add	x8, x0, #0x118
000000000017f750	ldr	d0, [x0, #0x128]
000000000017f754	ldr	d1, [x0, #0x140]
000000000017f758	fadd	d0, d0, d1
000000000017f75c	ldr	d1, [x0, #0x158]
000000000017f760	fadd	d0, d0, d1
000000000017f764	ldr	d1, [x0, #0x170]
000000000017f768	fadd	d0, d0, d1
000000000017f76c	fmov	d1, #0.25000000
; ... (truncated 124 instructions)
```

### `CDConstraintAngle::IsLegalRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17CDConstraintAngle12IsLegalRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
000000000017e47c	sub	sp, sp, #0x60
000000000017e480	stp	x22, x21, [sp, #0x30]
000000000017e484	stp	x20, x19, [sp, #0x40]
000000000017e488	stp	x29, x30, [sp, #0x50]
000000000017e48c	add	x29, sp, #0x50
000000000017e490	ldrb	w8, [x0, #0x17]
000000000017e494	sxtb	w9, w8
000000000017e498	ldr	x10, [x0, #0x8]
000000000017e49c	cmp	w9, #0x0
000000000017e4a0	csel	x8, x10, x8, lt
000000000017e4a4	cbz	x8, 0x17e4f0
000000000017e4a8	stp	xzr, xzr, [sp, #0x8]
000000000017e4ac	str	xzr, [sp, #0x18]
000000000017e4b0	add	x1, sp, #0x28
000000000017e4b4	add	x2, sp, #0x20
000000000017e4b8	add	x3, sp, #0x8
000000000017e4bc	mov	x4, #0x0
000000000017e4c0	bl	0x5742dc ; symbol stub for: __ZN2cs17ParseNumericRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPdS9_PS6_Pb
000000000017e4c4	tst	w0, #0xfffffffd
000000000017e4c8	b.ne	0x17e4d8
000000000017e4cc	ldp	d0, d1, [sp, #0x20]
000000000017e4d0	fcmp	d0, d1
000000000017e4d4	b.pl	0x17e50c
000000000017e4d8	mov	w19, #0x0
000000000017e4dc	ldrsb	w8, [sp, #0x1f]
000000000017e4e0	tbz	w8, #0x1f, 0x17e4f4
000000000017e4e4	ldr	x0, [sp, #0x8]
000000000017e4e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017e4ec	b	0x17e4f4
000000000017e4f0	mov	w19, #0x0
000000000017e4f4	mov	x0, x19
000000000017e4f8	ldp	x29, x30, [sp, #0x50]
000000000017e4fc	ldp	x20, x19, [sp, #0x40]
000000000017e500	ldp	x22, x21, [sp, #0x30]
000000000017e504	add	sp, sp, #0x60
000000000017e508	ret
000000000017e50c	ldrsb	w8, [sp, #0x1f]
000000000017e510	and	w22, w8, #0xff
000000000017e514	tbnz	w8, #0x1f, 0x17e560
000000000017e518	cbz	w22, 0x17e600
000000000017e51c	and	x20, x8, #0xff
000000000017e520	adrp	x8, 1275 ; 0x679000
000000000017e524	ldr	x8, [x8, #0x508] ; literal pool symbol address: __ZN2cs13kSymbolDegreeE
000000000017e528	ldr	x19, [x8]
000000000017e52c	mov	x0, x19
000000000017e530	bl	0x5762c8 ; symbol stub for: _strlen
000000000017e534	cmp	x0, x20
000000000017e538	b.ne	0x17e558
000000000017e53c	mov	x2, x0
000000000017e540	cmn	x0, #0x1
000000000017e544	b.eq	0x17e620
000000000017e548	add	x0, sp, #0x8
000000000017e54c	mov	x1, x19
000000000017e550	bl	0x575e84 ; symbol stub for: _memcmp
000000000017e554	cbz	w0, 0x17e600
000000000017e558	add	x19, sp, #0x8
000000000017e55c	b	0x17e5ac
000000000017e560	ldr	x20, [sp, #0x10]
000000000017e564	cbz	x20, 0x17e600
000000000017e568	adrp	x8, 1275 ; 0x679000
000000000017e56c	ldr	x8, [x8, #0x508] ; literal pool symbol address: __ZN2cs13kSymbolDegreeE
000000000017e570	ldr	x21, [x8]
000000000017e574	mov	x0, x21
000000000017e578	bl	0x5762c8 ; symbol stub for: _strlen
000000000017e57c	cmp	x0, x20
000000000017e580	b.ne	0x17e5a8
000000000017e584	cmn	x20, #0x1
000000000017e588	b.eq	0x17e620
000000000017e58c	ldr	x19, [sp, #0x8]
000000000017e590	mov	x0, x19
000000000017e594	mov	x1, x21
000000000017e598	mov	x2, x20
000000000017e59c	bl	0x575e84 ; symbol stub for: _memcmp
000000000017e5a0	cbnz	w0, 0x17e5ac
000000000017e5a4	b	0x17e600
000000000017e5a8	ldr	x19, [sp, #0x8]
000000000017e5ac	add	x20, x19, x20
000000000017e5b0	cmp	x19, x20
000000000017e5b4	b.eq	0x17e5d0
000000000017e5b8	ldrsb	w0, [x19]
000000000017e5bc	bl	0x575ae8 ; symbol stub for: ___tolower
000000000017e5c0	strb	w0, [x19], #0x1
000000000017e5c4	cmp	x19, x20
000000000017e5c8	b.ne	0x17e5b8
000000000017e5cc	ldrb	w22, [sp, #0x1f]
000000000017e5d0	tbnz	w22, #0x7, 0x17e5e4
000000000017e5d4	cmp	w22, #0x1
000000000017e5d8	b.ne	0x17e608
000000000017e5dc	add	x8, sp, #0x8
000000000017e5e0	b	0x17e5f4
000000000017e5e4	ldr	x8, [sp, #0x10]
000000000017e5e8	cmp	x8, #0x1
000000000017e5ec	b.ne	0x17e608
000000000017e5f0	ldr	x8, [sp, #0x8]
000000000017e5f4	ldrb	w8, [x8]
000000000017e5f8	cmp	w8, #0x64
000000000017e5fc	b.ne	0x17e608
000000000017e600	mov	w19, #0x1
000000000017e604	b	0x17e4dc
000000000017e608	adrp	x1, 1181 ; 0x61b000
000000000017e60c	add	x1, x1, #0xb93 ; literal pool for: "degrees"
000000000017e610	add	x0, sp, #0x8
000000000017e614	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000017e618	mov	x19, x0
000000000017e61c	b	0x17e4dc
000000000017e620	add	x0, sp, #0x8
000000000017e624	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
000000000017e628	brk	#0x1
000000000017e62c	bl	___clang_call_terminate
000000000017e630	b	0x17e634
000000000017e634	mov	x19, x0
000000000017e638	ldrsb	w8, [sp, #0x1f]
000000000017e63c	tbz	w8, #0x1f, 0x17e648
000000000017e640	ldr	x0, [sp, #0x8]
000000000017e644	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017e648	mov	x0, x19
000000000017e64c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDConstraintAngle::GetOwnBounds() const`

- **符号原名**：`__ZNK17CDConstraintAngle12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000017fcb0	sub	sp, sp, #0x70
000000000017fcb4	stp	x22, x21, [sp, #0x40]
000000000017fcb8	stp	x20, x19, [sp, #0x50]
000000000017fcbc	stp	x29, x30, [sp, #0x60]
000000000017fcc0	add	x29, sp, #0x60
000000000017fcc4	mov	x20, x0
000000000017fcc8	mov	x19, x8
000000000017fccc	ldp	x9, x8, [x0, #0x100]
000000000017fcd0	sub	x21, x8, x9
000000000017fcd4	ldr	x8, [x0]
000000000017fcd8	ldr	x8, [x8, #0x448]
000000000017fcdc	blr	x8
000000000017fce0	sxtw	x8, w0
000000000017fce4	cmp	x8, x21, asr #3
000000000017fce8	b.ls	0x17fd5c
000000000017fcec	movi.2d	v0, #0000000000000000
000000000017fcf0	stp	q0, q0, [x19]
000000000017fcf4	ldr	x21, [x20, #0x100]
000000000017fcf8	ldr	x8, [x20, #0x108]
000000000017fcfc	cmp	x21, x8
000000000017fd00	b.eq	0x17fd90
000000000017fd04	ldr	x8, [x20, #0x100]
000000000017fd08	cmp	x21, x8
000000000017fd0c	b.eq	0x17fd38
000000000017fd10	ldr	x0, [x21]
000000000017fd14	ldr	x8, [x0]
000000000017fd18	ldr	x9, [x8, #0x1d0]
000000000017fd1c	mov	x8, sp
000000000017fd20	blr	x9
000000000017fd24	add	x8, sp, #0x20
000000000017fd28	mov	x1, sp
000000000017fd2c	mov	x0, x19
000000000017fd30	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000017fd34	b	0x17fd4c
000000000017fd38	ldr	x0, [x21]
000000000017fd3c	ldr	x8, [x0]
000000000017fd40	ldr	x9, [x8, #0x1d0]
000000000017fd44	add	x8, sp, #0x20
000000000017fd48	blr	x9
000000000017fd4c	ldp	q0, q1, [sp, #0x20]
000000000017fd50	stp	q0, q1, [x19]
000000000017fd54	add	x21, x21, #0x8
000000000017fd58	b	0x17fcf8
000000000017fd5c	ldr	x8, [x20]
000000000017fd60	ldr	x8, [x8, #0xb8]
000000000017fd64	mov	x0, x20
000000000017fd68	blr	x8
000000000017fd6c	ldr	x0, [x20, #0x170]
000000000017fd70	ldr	x8, [x0]
000000000017fd74	ldr	x1, [x8, #0x1d0]
000000000017fd78	mov	x8, x19
000000000017fd7c	ldp	x29, x30, [sp, #0x60]
000000000017fd80	ldp	x20, x19, [sp, #0x50]
000000000017fd84	ldp	x22, x21, [sp, #0x40]
000000000017fd88	add	sp, sp, #0x70
000000000017fd8c	br	x1
000000000017fd90	ldp	x29, x30, [sp, #0x60]
000000000017fd94	ldp	x20, x19, [sp, #0x50]
000000000017fd98	ldp	x22, x21, [sp, #0x40]
000000000017fd9c	add	sp, sp, #0x70
000000000017fda0	ret
```

### `CDConstraintAngle::GetPos() const`

- **符号原名**：`__ZNK17CDConstraintAngle6GetPosEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000017fbd0	sub	sp, sp, #0x50
000000000017fbd4	stp	d9, d8, [sp, #0x10]
000000000017fbd8	stp	x22, x21, [sp, #0x20]
000000000017fbdc	stp	x20, x19, [sp, #0x30]
000000000017fbe0	stp	x29, x30, [sp, #0x40]
000000000017fbe4	add	x29, sp, #0x40
000000000017fbe8	mov	x21, x0
000000000017fbec	mov	x19, x8
000000000017fbf0	add	x20, x0, #0x128
000000000017fbf4	add	x0, x0, #0x140
000000000017fbf8	ldr	d0, [x21, #0x150]
000000000017fbfc	ldr	d1, [x21, #0x168]
000000000017fc00	fadd	d0, d0, d1
000000000017fc04	fmov	d1, #0.50000000
000000000017fc08	fmul	d0, d0, d1
000000000017fc0c	ldr	q1, [x21, #0x140]
000000000017fc10	ldr	q2, [x20, #0x30]
000000000017fc14	fadd.2d	v1, v1, v2
000000000017fc18	fmov.2d	v2, #0.50000000
000000000017fc1c	fmul.2d	v1, v1, v2
000000000017fc20	ldr	q2, [x20]
000000000017fc24	fsub.2d	v2, v1, v2
000000000017fc28	ldr	d1, [x21, #0x138]
000000000017fc2c	fsub	d8, d0, d1
000000000017fc30	fmul.2d	v0, v2, v2
000000000017fc34	mov	d0, v0[1]
000000000017fc38	fmla.d	d0, d2, v2[0]
000000000017fc3c	fmadd	d0, d8, d8, d0
000000000017fc40	fsqrt	d0, d0
000000000017fc44	adrp	x8, 1033 ; 0x588000
000000000017fc48	ldr	d1, [x8, #0x3a0]
000000000017fc4c	fcmp	d0, d1
000000000017fc50	b.le	0x17fc68
000000000017fc54	dup.2d	v1, v0[0]
000000000017fc58	fdiv.2d	v2, v2, v1
000000000017fc5c	str	q2, [sp]
000000000017fc60	fdiv	d8, d8, d0
000000000017fc64	b	0x17fc6c
000000000017fc68	str	q2, [sp]
000000000017fc6c	mov	x1, x20
000000000017fc70	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
000000000017fc74	fmul	d1, d8, d0
000000000017fc78	ldr	d2, [x21, #0x138]
000000000017fc7c	fadd	d1, d1, d2
000000000017fc80	ldr	q2, [sp]
000000000017fc84	fmul.2d	v0, v2, v0[0]
000000000017fc88	ldr	q2, [x20]
000000000017fc8c	fadd.2d	v0, v0, v2
000000000017fc90	str	q0, [x19]
000000000017fc94	str	d1, [x19, #0x10]
000000000017fc98	ldp	x29, x30, [sp, #0x40]
000000000017fc9c	ldp	x20, x19, [sp, #0x30]
000000000017fca0	ldp	x22, x21, [sp, #0x20]
000000000017fca4	ldp	d9, d8, [sp, #0x10]
000000000017fca8	add	sp, sp, #0x50
000000000017fcac	ret
```

### `CDConstraintAngle::GetTagRect(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double*, std::__1::vector<double, std::__1::allocator<double>>*, std::__1::vector<CDText*, std::__1::allocator<CDText*>>*) const`

- **符号原名**：`__ZNK17CDConstraintAngle10GetTagRectERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEdPdPNS0_6vectorIdNS4_IdEEEEPNSA_IP6CDTextNS4_ISF_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
0000000000064338	sub	sp, sp, #0xb0
000000000006433c	stp	d13, d12, [sp, #0x40]
0000000000064340	stp	d11, d10, [sp, #0x50]
0000000000064344	stp	d9, d8, [sp, #0x60]
0000000000064348	stp	x24, x23, [sp, #0x70]
000000000006434c	stp	x22, x21, [sp, #0x80]
0000000000064350	stp	x20, x19, [sp, #0x90]
0000000000064354	stp	x29, x30, [sp, #0xa0]
0000000000064358	add	x29, sp, #0xa0
000000000006435c	mov	x19, x4
0000000000064360	mov	x20, x3
0000000000064364	mov	x21, x2
0000000000064368	fmov	d8, d0
000000000006436c	mov	x22, x0
0000000000064370	mov	x23, x8
0000000000064374	ldr	x8, [x0]
0000000000064378	ldr	x9, [x8, #0x1f8]
000000000006437c	add	x8, sp, #0x28
0000000000064380	blr	x9
0000000000064384	add	x0, sp, #0x28
0000000000064388	mov	x1, x21
000000000006438c	mov	x2, x20
0000000000064390	mov	x3, x19
0000000000064394	bl	__Z11GetTagThetaRKN2cs15PointTemplate3DIdEEPdPNSt3__16vectorIdNS5_9allocatorIdEEEEPNS6_IP6CDTextNS7_ISC_EEEE
0000000000064398	fmov	d9, d0
000000000006439c	ldp	d11, d12, [sp, #0x28]
00000000000643a0	mov	x0, x22
00000000000643a4	bl	__ZNK8CDObject18GetInternToleranceEv
00000000000643a8	fmov	d10, d0
00000000000643ac	mov	x0, x22
00000000000643b0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000000643b4	fcmp	d10, d0
00000000000643b8	fcsel	d0, d0, d10, mi
00000000000643bc	fsub	d1, d11, d0
00000000000643c0	fsub	d2, d12, d0
00000000000643c4	stp	d2, d1, [sp, #0x8]
00000000000643c8	fadd	d1, d0, d11
00000000000643cc	fadd	d0, d0, d12
00000000000643d0	stp	d0, d1, [sp, #0x18]
00000000000643d4	add	x1, sp, #0x8
00000000000643d8	mov	x8, x23
00000000000643dc	mov	x0, x22
00000000000643e0	fmov	d0, d8
00000000000643e4	fmov	d1, d9
00000000000643e8	bl	__ZNK8CDObject10GetTagRectEdRKN2cs12RectTemplateIdEEd
00000000000643ec	ldp	x29, x30, [sp, #0xa0]
00000000000643f0	ldp	x20, x19, [sp, #0x90]
00000000000643f4	ldp	x22, x21, [sp, #0x80]
00000000000643f8	ldp	x24, x23, [sp, #0x70]
00000000000643fc	ldp	d9, d8, [sp, #0x60]
0000000000064400	ldp	d11, d10, [sp, #0x50]
0000000000064404	ldp	d13, d12, [sp, #0x40]
0000000000064408	add	sp, sp, #0xb0
000000000006440c	ret
```

### `CDConstraintAngle::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CDConstraintAngle29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000017fe60	stp	x20, x19, [sp, #-0x20]!
000000000017fe64	stp	x29, x30, [sp, #0x10]
000000000017fe68	add	x29, sp, #0x10
000000000017fe6c	mov	x19, x8
000000000017fe70	ldrsb	w9, [x1, #0x17]
000000000017fe74	tbnz	w9, #0x1f, 0x17fe88
000000000017fe78	mov	x8, x1
000000000017fe7c	cmp	w9, #0x5
000000000017fe80	b.eq	0x17fe98
000000000017fe84	b	0x17febc
000000000017fe88	ldr	x8, [x1, #0x8]
000000000017fe8c	cmp	x8, #0x5
000000000017fe90	b.ne	0x17febc
000000000017fe94	ldr	x8, [x1]
000000000017fe98	ldr	w9, [x8]
000000000017fe9c	mov	w10, #0x6e61
000000000017fea0	movk	w10, #0x6c67, lsl #16
000000000017fea4	eor	w9, w9, w10
000000000017fea8	ldrb	w8, [x8, #0x4]
000000000017feac	mov	w10, #0x65
000000000017feb0	eor	w8, w8, w10
000000000017feb4	orr	w8, w9, w8
000000000017feb8	cbz	w8, 0x17fecc
000000000017febc	mov	x8, x19
000000000017fec0	ldp	x29, x30, [sp, #0x10]
000000000017fec4	ldp	x20, x19, [sp], #0x20
000000000017fec8	b	__ZNK8CDObject29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000017fecc	mov	x0, x2
000000000017fed0	bl	__ZN17CDConstraintAngle12IsLegalRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000017fed4	strb	w0, [x19]
000000000017fed8	stp	xzr, xzr, [x19, #0x10]
000000000017fedc	str	xzr, [x19, #0x8]
000000000017fee0	ldp	x29, x30, [sp, #0x10]
000000000017fee4	ldp	x20, x19, [sp], #0x20
000000000017fee8	ret
```

### `CDConstraintAngle::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CDConstraintAngle13IsEditableTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000180b98	ldrsb	w8, [x1, #0x17]
0000000000180b9c	tbnz	w8, #0x1f, 0x180bac
0000000000180ba0	cmp	w8, #0x5
0000000000180ba4	b.eq	0x180bbc
0000000000180ba8	b	0x180be8
0000000000180bac	ldr	x8, [x1, #0x8]
0000000000180bb0	cmp	x8, #0x5
0000000000180bb4	b.ne	0x180be8
0000000000180bb8	ldr	x1, [x1]
0000000000180bbc	ldr	w8, [x1]
0000000000180bc0	mov	w9, #0x6e61
0000000000180bc4	movk	w9, #0x6c67, lsl #16
0000000000180bc8	eor	w8, w8, w9
0000000000180bcc	ldrb	w9, [x1, #0x4]
0000000000180bd0	mov	w10, #0x65
0000000000180bd4	eor	w9, w9, w10
0000000000180bd8	orr	w8, w8, w9
0000000000180bdc	cmp	w8, #0x0
0000000000180be0	cset	w0, eq
0000000000180be4	ret
0000000000180be8	mov	w0, #0x0
0000000000180bec	ret
```

### `CDConstraintAngle::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK17CDConstraintAngle15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000017fe10	sub	sp, sp, #0x60
000000000017fe14	stp	x20, x19, [sp, #0x40]
000000000017fe18	stp	x29, x30, [sp, #0x50]
000000000017fe1c	add	x29, sp, #0x50
000000000017fe20	mov	x19, x1
000000000017fe24	ldr	x8, [x0]
000000000017fe28	ldr	x9, [x8, #0x1f8]
000000000017fe2c	add	x8, sp, #0x28
000000000017fe30	blr	x9
000000000017fe34	ldr	x8, [x19]
000000000017fe38	ldr	x9, [x8, #0x28]
000000000017fe3c	add	x8, sp, #0x8
000000000017fe40	add	x1, sp, #0x28
000000000017fe44	movi	d0, #0000000000000000
000000000017fe48	mov	x0, x19
000000000017fe4c	blr	x9
000000000017fe50	ldp	x29, x30, [sp, #0x50]
000000000017fe54	ldp	x20, x19, [sp, #0x40]
000000000017fe58	add	sp, sp, #0x60
000000000017fe5c	ret
```

### `CDConstraintAngle::~CDConstraintAngle()`

- **符号原名**：`__ZN17CDConstraintAngleD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000017e3f8	stp	x20, x19, [sp, #-0x20]!
000000000017e3fc	stp	x29, x30, [sp, #0x10]
000000000017e400	add	x29, sp, #0x10
000000000017e404	mov	x19, x0
000000000017e408	adrp	x8, 1289 ; 0x687000
000000000017e40c	add	x8, x8, #0xc70
000000000017e410	str	x8, [x0]
000000000017e414	add	x8, x8, #0x468
000000000017e418	str	x8, [x0, #0xf0]
000000000017e41c	ldr	x0, [x0, #0x170]
000000000017e420	cbz	x0, 0x17e430
000000000017e424	ldr	x8, [x0]
000000000017e428	ldr	x8, [x8, #0x8]
000000000017e42c	blr	x8
000000000017e430	str	xzr, [x19, #0x170]
000000000017e434	mov	x0, x19
000000000017e438	ldp	x29, x30, [sp, #0x10]
000000000017e43c	ldp	x20, x19, [sp], #0x20
000000000017e440	b	__ZN12CDConstraintD2Ev
```

### `CDConstraintAngle::Invalidate() const`

- **符号原名**：`__ZNK17CDConstraintAngle10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000017e650	stp	x20, x19, [sp, #-0x20]!
000000000017e654	stp	x29, x30, [sp, #0x10]
000000000017e658	add	x29, sp, #0x10
000000000017e65c	ldrb	w8, [x0, #0x39]
000000000017e660	cbz	w8, 0x17e684
000000000017e664	mov	x19, x0
000000000017e668	bl	__ZNK8CDObject10InvalidateEv
000000000017e66c	ldr	x0, [x19, #0x170]
000000000017e670	ldr	x8, [x0]
000000000017e674	ldr	x1, [x8, #0xb0]
000000000017e678	ldp	x29, x30, [sp, #0x10]
000000000017e67c	ldp	x20, x19, [sp], #0x20
000000000017e680	br	x1
000000000017e684	ldp	x29, x30, [sp, #0x10]
000000000017e688	ldp	x20, x19, [sp], #0x20
000000000017e68c	ret
```

### `CDConstraintAngle::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK17CDConstraintAngle11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000017fda4	stp	x20, x19, [sp, #-0x20]!
000000000017fda8	stp	x29, x30, [sp, #0x10]
000000000017fdac	add	x29, sp, #0x10
000000000017fdb0	mov	x19, x1
000000000017fdb4	mov	x20, x0
000000000017fdb8	ldr	x8, [x0]
000000000017fdbc	ldr	x8, [x8, #0xb8]
000000000017fdc0	blr	x8
000000000017fdc4	ldr	x0, [x20, #0x170]
000000000017fdc8	ldr	x8, [x0]
000000000017fdcc	ldr	x2, [x8, #0x240]
000000000017fdd0	mov	x1, x19
000000000017fdd4	ldp	x29, x30, [sp, #0x10]
000000000017fdd8	ldp	x20, x19, [sp], #0x20
000000000017fddc	br	x2
```

### `CDConstraintAngle::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK17CDConstraintAngle4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000017fde0	ldr	x0, [x0, #0x170]
000000000017fde4	cbz	x0, 0x17fdf4
000000000017fde8	ldr	x8, [x0]
000000000017fdec	ldr	x2, [x8, #0x280]
000000000017fdf0	br	x2
000000000017fdf4	ret
```

### `CDConstraintAngle::IsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK17CDConstraintAngle11IsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000017fdf8	ldr	x0, [x0, #0x170]
000000000017fdfc	cbz	x0, 0x17fe0c
000000000017fe00	ldr	x8, [x0]
000000000017fe04	ldr	x2, [x8, #0x288]
000000000017fe08	br	x2
000000000017fe0c	ret
```

### `CDConstraintAngle::~CDConstraintAngle()`

- **符号原名**：`__ZN17CDConstraintAngleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000017e450	stp	x29, x30, [sp, #-0x10]!
000000000017e454	mov	x29, sp
000000000017e458	bl	__ZN17CDConstraintAngleD2Ev
000000000017e45c	ldp	x29, x30, [sp], #0x10
000000000017e460	b	0x5759a4 ; symbol stub for: __ZdlPv
```


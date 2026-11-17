# 类反汇编规范：`CDGeometryLineFromPoints`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryLineFromPoints::CalcTags() const` | 316 | Complex |
| `CDGeometryLineFromPoints::Validate() const` | 152 | Complex |
| `CDGeometryLineFromPoints::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)` | 55 | Complex |
| `CDGeometryLineFromPoints::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 37 | Complex |
| `CDGeometryLineFromPoints::~CDGeometryLineFromPoints()` | 1 | Trivial/Inline |
| `CDGeometryLineFromPoints::~CDGeometryLineFromPoints()` | 5 | Medium |
| `CDGeometryLineFromPoints::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 24 | Medium |
| `CDGeometryLineFromPoints::GetFeatureType() const` | 2 | Trivial/Inline |
| `CDGeometryLineFromPoints::GetRelationValue() const` | 2 | Trivial/Inline |
| `CDGeometryLineFromPoints::SetRelationValue(double)` | 2 | Trivial/Inline |
| `CDGeometryLineFromPoints::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryLineFromPoints::CalcTags() const`

- **符号原名**：`__ZNK24CDGeometryLineFromPoints8CalcTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：316 行

```asm
0000000000064960	sub	sp, sp, #0x110
0000000000064964	stp	x28, x27, [sp, #0xb0]
0000000000064968	stp	x26, x25, [sp, #0xc0]
000000000006496c	stp	x24, x23, [sp, #0xd0]
0000000000064970	stp	x22, x21, [sp, #0xe0]
0000000000064974	stp	x20, x19, [sp, #0xf0]
0000000000064978	stp	x29, x30, [sp, #0x100]
000000000006497c	add	x29, sp, #0x100
0000000000064980	mov	x19, x0
0000000000064984	adrp	x8, 1558 ; 0x67a000
0000000000064988	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000006498c	ldr	x8, [x8]
0000000000064990	stur	x8, [x29, #-0x58]
0000000000064994	add	x0, sp, #0x80
0000000000064998	mov	x1, x19
000000000006499c	bl	__ZN12UndoDisablerC1EPK8CDObject
00000000000649a0	stp	xzr, xzr, [sp, #0x68]
00000000000649a4	str	xzr, [sp, #0x78]
00000000000649a8	adrp	x1, 1458 ; 0x616000
00000000000649ac	add	x1, x1, #0x3a9 ; literal pool for: "deviation"
00000000000649b0	add	x0, sp, #0x50
00000000000649b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000649b8	add	x1, sp, #0x50
00000000000649bc	mov	x0, x19
00000000000649c0	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000649c4	mov	x20, x0
00000000000649c8	ldrsb	w8, [sp, #0x67]
00000000000649cc	tbz	w8, #0x1f, 0x649d8
00000000000649d0	ldr	x0, [sp, #0x50]
00000000000649d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000649d8	ldp	x9, x8, [x19, #0x100]
00000000000649dc	sub	x8, x8, x9
00000000000649e0	cmp	x8, #0x11
00000000000649e4	b.lo	0x64a5c
00000000000649e8	add	x0, x19, #0x148
00000000000649ec	add	x8, sp, #0x50
00000000000649f0	mov	x1, #0x0
00000000000649f4	bl	0x5743cc ; symbol stub for: __ZN2cs8NumToStrERKdPKc
00000000000649f8	adrp	x1, 1458 ; 0x616000
00000000000649fc	add	x1, x1, #0x3b3 ; literal pool for: " RMS"
0000000000064a00	add	x0, sp, #0x50
0000000000064a04	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000064a08	sub	x21, x29, #0x70
0000000000064a0c	ldp	x22, x8, [x0]
0000000000064a10	stur	x8, [x29, #-0x70]
0000000000064a14	ldur	x8, [x0, #0xf]
0000000000064a18	stur	x8, [x21, #0x7]
0000000000064a1c	ldrb	w23, [x0, #0x17]
0000000000064a20	stp	xzr, xzr, [x0, #0x8]
0000000000064a24	str	xzr, [x0]
0000000000064a28	ldrsb	w8, [sp, #0x7f]
0000000000064a2c	tbz	w8, #0x1f, 0x64a38
0000000000064a30	ldr	x0, [sp, #0x68]
0000000000064a34	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000064a38	ldur	x8, [x29, #-0x70]
0000000000064a3c	stp	x22, x8, [sp, #0x68]
0000000000064a40	ldur	x8, [x21, #0x7]
0000000000064a44	stur	x8, [sp, #0x77]
0000000000064a48	strb	w23, [sp, #0x7f]
0000000000064a4c	ldrsb	w8, [sp, #0x67]
0000000000064a50	tbz	w8, #0x1f, 0x64a5c
0000000000064a54	ldr	x0, [sp, #0x50]
0000000000064a58	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000064a5c	add	x1, sp, #0x68
0000000000064a60	mov	x0, x20
0000000000064a64	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000064a68	cbz	w0, 0x64aa4
0000000000064a6c	adrp	x1, 1458 ; 0x616000
0000000000064a70	add	x1, x1, #0x3a9 ; literal pool for: "deviation"
0000000000064a74	add	x0, sp, #0x50
0000000000064a78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000064a7c	add	x2, sp, #0x50
0000000000064a80	add	x3, sp, #0x68
0000000000064a84	mov	x0, x19
0000000000064a88	mov	x1, x20
0000000000064a8c	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
0000000000064a90	mov	x20, x0
0000000000064a94	ldrsb	w8, [sp, #0x67]
0000000000064a98	tbz	w8, #0x1f, 0x64aa4
0000000000064a9c	ldr	x0, [sp, #0x50]
0000000000064aa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000064aa4	ldp	d3, d4, [x19, #0x118]
0000000000064aa8	stp	d3, d4, [sp, #0x50]
0000000000064aac	ldp	d0, d5, [x19, #0x128]
0000000000064ab0	str	d0, [sp, #0x60]
0000000000064ab4	ldp	d6, d7, [x19, #0x138]
0000000000064ab8	fsub	d1, d3, d5
0000000000064abc	fsub	d2, d4, d6
0000000000064ac0	fsub	d0, d0, d7
0000000000064ac4	stp	d5, d6, [x29, #-0x70]
0000000000064ac8	fcmp	d3, d5
0000000000064acc	stur	d7, [x29, #-0x60]
0000000000064ad0	b.ne	0x64adc
0000000000064ad4	fabs	d3, d2
0000000000064ad8	b	0x64b00
0000000000064adc	fcmp	d4, d6
0000000000064ae0	b.ne	0x64aec
0000000000064ae4	fabs	d3, d1
0000000000064ae8	b	0x64b00
0000000000064aec	fsub	d3, d5, d3
0000000000064af0	fsub	d4, d6, d4
0000000000064af4	fmul	d4, d4, d4
0000000000064af8	fmadd	d3, d3, d3, d4
0000000000064afc	fsqrt	d3, d3
0000000000064b00	fdiv	d4, d1, d3
0000000000064b04	fdiv	d1, d2, d3
0000000000064b08	adrp	x8, 1317 ; 0x589000
0000000000064b0c	ldr	d2, [x8, #0x888]
0000000000064b10	fnmsub	d5, d4, d2, d1
0000000000064b14	fmul	d2, d1, d2
0000000000064b18	movi	d6, #0000000000000000
0000000000064b1c	fadd	d1, d5, d6
0000000000064b20	fadd	d2, d4, d2
0000000000064b24	fadd	d2, d2, d6
0000000000064b28	stp	d1, d2, [sp, #0x38]
0000000000064b2c	fdiv	d0, d0, d3
0000000000064b30	str	d0, [sp, #0x48]
0000000000064b34	stp	xzr, xzr, [sp, #0x20]
0000000000064b38	str	xzr, [sp, #0x30]
0000000000064b3c	cbz	x20, 0x64be0
0000000000064b40	ldrb	w8, [x20, #0x3c]
0000000000064b44	cbz	w8, 0x64be0
0000000000064b48	ldr	w8, [x20, #0x218]
0000000000064b4c	cbz	w8, 0x64ba4
0000000000064b50	add	x8, sp, #0x20
0000000000064b54	add	x0, x8, #0x10
0000000000064b58	mov	w1, #0x1
0000000000064b5c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000064b60	add	x9, x0, x1, lsl #3
0000000000064b64	mov	x10, x0
0000000000064b68	str	x20, [x10], #0x8
0000000000064b6c	ldp	x11, x8, [sp, #0x20]
0000000000064b70	cmp	x8, x11
0000000000064b74	b.eq	0x64b8c
0000000000064b78	ldr	x12, [x8, #-0x8]!
0000000000064b7c	str	x12, [x0, #-0x8]!
0000000000064b80	cmp	x8, x11
0000000000064b84	b.ne	0x64b78
0000000000064b88	ldr	x8, [sp, #0x20]
0000000000064b8c	stp	x0, x10, [sp, #0x20]
0000000000064b90	str	x9, [sp, #0x30]
0000000000064b94	cbz	x8, 0x64be0
0000000000064b98	mov	x0, x8
0000000000064b9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000064ba0	b	0x64be0
0000000000064ba4	ldr	x8, [x20, #0x108]
0000000000064ba8	ldr	d3, [x8, #0x8]
0000000000064bac	fmov	d4, #0.50000000
0000000000064bb0	fmul	d3, d3, d4
0000000000064bb4	fmul	d1, d1, d3
0000000000064bb8	fmul	d2, d2, d3
0000000000064bbc	fmul	d0, d0, d3
0000000000064bc0	stp	d1, d2, [sp, #0x8]
0000000000064bc4	str	d0, [sp, #0x18]
0000000000064bc8	add	x1, sp, #0x50
0000000000064bcc	sub	x2, x29, #0x70
0000000000064bd0	fmov	d0, #1.00000000
0000000000064bd4	add	x3, sp, #0x8
0000000000064bd8	mov	x0, x20
0000000000064bdc	bl	__Z19PositionTagNearLineP11CDObjectTagRKN2cs15PointTemplate3DIdEES5_dS5_
0000000000064be0	ldr	x24, [x19, #0xb0]
0000000000064be4	add	x21, x19, #0xb8
0000000000064be8	cmp	x24, x21
0000000000064bec	b.eq	0x64d38
0000000000064bf0	add	x8, sp, #0x20
0000000000064bf4	add	x20, x8, #0x10
0000000000064bf8	mov	x22, #0x6564
0000000000064bfc	movk	x22, #0x6976, lsl #16
0000000000064c00	movk	x22, #0x7461, lsl #32
0000000000064c04	movk	x22, #0x6f69, lsl #48
0000000000064c08	mov	w23, #0x6e
0000000000064c0c	mov	x25, #0x7ffffffffffffff8
0000000000064c10	mov	x26, #0x1fffffffffffffff
0000000000064c14	ldr	x8, [x24, #0x20]
0000000000064c18	ldrb	w9, [x8, #0x3c]
0000000000064c1c	cbz	w9, 0x64d00
0000000000064c20	add	x9, x8, #0x248
0000000000064c24	ldrsb	w10, [x8, #0x25f]
0000000000064c28	tbnz	w10, #0x1f, 0x64c38
0000000000064c2c	cmp	w10, #0x9
0000000000064c30	b.eq	0x64c48
0000000000064c34	b	0x64c60
0000000000064c38	ldr	x10, [x8, #0x250]
0000000000064c3c	cmp	x10, #0x9
0000000000064c40	b.ne	0x64c60
0000000000064c44	ldr	x9, [x9]
0000000000064c48	ldr	x10, [x9]
0000000000064c4c	eor	x10, x10, x22
0000000000064c50	ldrb	w9, [x9, #0x8]
0000000000064c54	eor	x9, x9, x23
0000000000064c58	orr	x9, x10, x9
0000000000064c5c	cbz	x9, 0x64d00
0000000000064c60	ldp	x9, x10, [sp, #0x28]
0000000000064c64	cmp	x9, x10
0000000000064c68	b.eq	0x64c78
0000000000064c6c	str	x8, [x9], #0x8
0000000000064c70	str	x9, [sp, #0x28]
0000000000064c74	b	0x64d00
0000000000064c78	ldr	x10, [sp, #0x20]
0000000000064c7c	sub	x9, x9, x10
0000000000064c80	asr	x27, x9, #3
0000000000064c84	add	x10, x27, #0x1
0000000000064c88	lsr	x11, x10, #61
0000000000064c8c	cbnz	x11, 0x64dd4
0000000000064c90	asr	x11, x9, #2
0000000000064c94	cmp	x11, x10
0000000000064c98	csel	x10, x11, x10, hi
0000000000064c9c	cmp	x9, x25
0000000000064ca0	csel	x1, x10, x26, lo
0000000000064ca4	cbz	x1, 0x64cb8
0000000000064ca8	mov	x0, x20
0000000000064cac	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000064cb0	ldr	x8, [x24, #0x20]
0000000000064cb4	b	0x64cbc
0000000000064cb8	mov	x0, #0x0
0000000000064cbc	add	x9, x0, x27, lsl #3
0000000000064cc0	mov	x10, x9
0000000000064cc4	str	x8, [x10], #0x8
0000000000064cc8	ldp	x11, x8, [sp, #0x20]
0000000000064ccc	cmp	x8, x11
0000000000064cd0	b.eq	0x64ce8
0000000000064cd4	ldr	x12, [x8, #-0x8]!
0000000000064cd8	str	x12, [x9, #-0x8]!
0000000000064cdc	cmp	x8, x11
0000000000064ce0	b.ne	0x64cd4
0000000000064ce4	ldr	x8, [sp, #0x20]
0000000000064ce8	add	x11, x0, x1, lsl #3
0000000000064cec	stp	x9, x10, [sp, #0x20]
0000000000064cf0	str	x11, [sp, #0x30]
0000000000064cf4	cbz	x8, 0x64d00
0000000000064cf8	mov	x0, x8
0000000000064cfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000064d00	ldr	x9, [x24, #0x8]
0000000000064d04	cbz	x9, 0x64d18
0000000000064d08	mov	x8, x9
0000000000064d0c	ldr	x9, [x9]
0000000000064d10	cbnz	x9, 0x64d08
0000000000064d14	b	0x64d2c
0000000000064d18	ldr	x8, [x24, #0x10]
0000000000064d1c	ldr	x9, [x8]
0000000000064d20	cmp	x9, x24
0000000000064d24	mov	x24, x8
0000000000064d28	b.ne	0x64d18
0000000000064d2c	mov	x24, x8
0000000000064d30	cmp	x8, x21
0000000000064d34	b.ne	0x64c14
0000000000064d38	ldrb	w8, [sp, #0x7f]
0000000000064d3c	sxtb	w9, w8
0000000000064d40	ldr	x10, [sp, #0x70]
0000000000064d44	cmp	w9, #0x0
; ... (truncated 66 instructions)
```

### `CDGeometryLineFromPoints::Validate() const`

- **符号原名**：`__ZNK24CDGeometryLineFromPoints8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：152 行

```asm
00000000001db1c4	sub	sp, sp, #0xb0
00000000001db1c8	stp	d15, d14, [sp, #0x50]
00000000001db1cc	stp	d13, d12, [sp, #0x60]
00000000001db1d0	stp	d11, d10, [sp, #0x70]
00000000001db1d4	stp	d9, d8, [sp, #0x80]
00000000001db1d8	stp	x20, x19, [sp, #0x90]
00000000001db1dc	stp	x29, x30, [sp, #0xa0]
00000000001db1e0	add	x29, sp, #0xa0
00000000001db1e4	ldrb	w8, [x0, #0x39]
00000000001db1e8	cbnz	w8, 0x1db3d8
00000000001db1ec	mov	x19, x0
00000000001db1f0	ldp	x20, x8, [x0, #0x100]
00000000001db1f4	sub	x9, x8, x20
00000000001db1f8	cmp	x9, #0x9
00000000001db1fc	b.lo	0x1db3d0
00000000001db200	stp	xzr, xzr, [sp, #0x38]
00000000001db204	str	xzr, [sp, #0x48]
00000000001db208	ldp	d0, d9, [x19, #0x118]
00000000001db20c	str	d0, [sp, #0x8]
00000000001db210	ldp	d10, d11, [x19, #0x128]
00000000001db214	ldp	d12, d13, [x19, #0x138]
00000000001db218	cmp	x20, x8
00000000001db21c	b.eq	0x1db310
00000000001db220	fmov	d14, #-0.50000000
00000000001db224	fmov	d15, #0.50000000
00000000001db228	ldr	x0, [x20]
00000000001db22c	ldr	x8, [x0]
00000000001db230	ldr	x8, [x8, #0xb8]
00000000001db234	blr	x8
00000000001db238	ldr	x0, [x20]
00000000001db23c	ldr	x8, [x0]
00000000001db240	ldr	x9, [x8, #0x1f8]
00000000001db244	add	x8, sp, #0x10
00000000001db248	blr	x9
00000000001db24c	ldr	d8, [sp, #0x10]
00000000001db250	fmov	d0, #3.00000000
00000000001db254	bl	0x575a7c ; symbol stub for: ___exp10
00000000001db258	fmul	d1, d8, d0
00000000001db25c	fcmp	d1, #0.0
00000000001db260	fcsel	d2, d15, d14, gt
00000000001db264	fadd	d1, d1, d2
00000000001db268	fcvtzs	w8, d1
00000000001db26c	scvtf	d1, w8
00000000001db270	fdiv	d0, d1, d0
00000000001db274	str	d0, [sp, #0x10]
00000000001db278	ldr	d8, [sp, #0x18]
00000000001db27c	fmov	d0, #3.00000000
00000000001db280	bl	0x575a7c ; symbol stub for: ___exp10
00000000001db284	fmul	d1, d8, d0
00000000001db288	fcmp	d1, #0.0
00000000001db28c	fcsel	d2, d15, d14, gt
00000000001db290	fadd	d1, d1, d2
00000000001db294	fcvtzs	w8, d1
00000000001db298	scvtf	d1, w8
00000000001db29c	fdiv	d0, d1, d0
00000000001db2a0	str	d0, [sp, #0x18]
00000000001db2a4	ldr	d8, [sp, #0x20]
00000000001db2a8	fmov	d0, #3.00000000
00000000001db2ac	bl	0x575a7c ; symbol stub for: ___exp10
00000000001db2b0	fmul	d1, d8, d0
00000000001db2b4	fcmp	d1, #0.0
00000000001db2b8	fcsel	d2, d15, d14, gt
00000000001db2bc	fadd	d1, d1, d2
00000000001db2c0	fcvtzs	w8, d1
00000000001db2c4	scvtf	d1, w8
00000000001db2c8	fdiv	d0, d1, d0
00000000001db2cc	str	d0, [sp, #0x20]
00000000001db2d0	ldp	x8, x9, [sp, #0x40]
00000000001db2d4	cmp	x8, x9
00000000001db2d8	b.eq	0x1db2f4
00000000001db2dc	ldr	q1, [sp, #0x10]
00000000001db2e0	str	q1, [x8]
00000000001db2e4	str	d0, [x8, #0x10]
00000000001db2e8	add	x8, x8, #0x18
00000000001db2ec	str	x8, [sp, #0x40]
00000000001db2f0	b	0x1db300
00000000001db2f4	add	x0, sp, #0x38
00000000001db2f8	add	x1, sp, #0x10
00000000001db2fc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001db300	add	x20, x20, #0x8
00000000001db304	ldr	x8, [x19, #0x108]
00000000001db308	cmp	x20, x8
00000000001db30c	b.ne	0x1db228
00000000001db310	add	x1, x19, #0x118
00000000001db314	add	x2, x19, #0x130
00000000001db318	add	x0, sp, #0x38
00000000001db31c	bl	0x574270 ; symbol stub for: __ZN2cs14LineFromPointsERKNSt3__16vectorINS_15PointTemplate3DIdEENS0_9allocatorIS3_EEEERS3_S9_
00000000001db320	ldp	d0, d1, [x19, #0x118]
00000000001db324	ldp	d3, d2, [x19, #0x128]
00000000001db328	fsub	d4, d2, d0
00000000001db32c	ldp	d5, d6, [x19, #0x138]
00000000001db330	fsub	d7, d5, d1
00000000001db334	fsub	d16, d6, d3
00000000001db338	fmov	d17, #10.00000000
00000000001db33c	fdiv	d4, d4, d17
00000000001db340	fdiv	d7, d7, d17
00000000001db344	fdiv	d16, d16, d17
00000000001db348	fadd	d2, d2, d4
00000000001db34c	fadd	d5, d5, d7
00000000001db350	fadd	d6, d6, d16
00000000001db354	stp	d5, d6, [x19, #0x138]
00000000001db358	fsub	d0, d0, d4
00000000001db35c	fsub	d1, d1, d7
00000000001db360	stp	d0, d1, [x19, #0x118]
00000000001db364	fsub	d3, d3, d16
00000000001db368	stp	d3, d2, [x19, #0x128]
00000000001db36c	ldr	d4, [sp, #0x8]
00000000001db370	fcmp	d0, d4
00000000001db374	fccmp	d1, d9, #0x0, eq
00000000001db378	fccmp	d3, d10, #0x0, eq
00000000001db37c	fccmp	d2, d11, #0x0, eq
00000000001db380	fccmp	d5, d12, #0x0, eq
00000000001db384	fccmp	d6, d13, #0x0, eq
00000000001db388	b.eq	0x1db3b0
00000000001db38c	ldr	x20, [x19, #0x70]
00000000001db390	ldr	x8, [x19]
00000000001db394	ldr	x9, [x8, #0x1d0]
00000000001db398	add	x8, sp, #0x10
00000000001db39c	mov	x0, x19
00000000001db3a0	blr	x9
00000000001db3a4	add	x1, sp, #0x10
00000000001db3a8	mov	x0, x20
00000000001db3ac	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
00000000001db3b0	ldr	x8, [x19]
00000000001db3b4	ldr	x8, [x8, #0x460]
00000000001db3b8	mov	x0, x19
00000000001db3bc	blr	x8
00000000001db3c0	ldr	x0, [sp, #0x38]
00000000001db3c4	cbz	x0, 0x1db3d0
00000000001db3c8	str	x0, [sp, #0x40]
00000000001db3cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001db3d0	mov	x0, x19
00000000001db3d4	bl	__ZNK8CDObject8ValidateEv
00000000001db3d8	ldp	x29, x30, [sp, #0xa0]
00000000001db3dc	ldp	x20, x19, [sp, #0x90]
00000000001db3e0	ldp	d9, d8, [sp, #0x80]
00000000001db3e4	ldp	d11, d10, [sp, #0x70]
00000000001db3e8	ldp	d13, d12, [sp, #0x60]
00000000001db3ec	ldp	d15, d14, [sp, #0x50]
00000000001db3f0	add	sp, sp, #0xb0
00000000001db3f4	ret
00000000001db3f8	b	0x1db408
00000000001db3fc	b	0x1db408
00000000001db400	b	0x1db408
00000000001db404	b	0x1db408
00000000001db408	mov	x19, x0
00000000001db40c	ldr	x0, [sp, #0x38]
00000000001db410	cbz	x0, 0x1db41c
00000000001db414	str	x0, [sp, #0x40]
00000000001db418	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001db41c	mov	x0, x19
00000000001db420	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGeometryLineFromPoints::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)`

- **符号原名**：`__ZN24CDGeometryLineFromPoints6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000001db424	stp	x24, x23, [sp, #-0x40]!
00000000001db428	stp	x22, x21, [sp, #0x10]
00000000001db42c	stp	x20, x19, [sp, #0x20]
00000000001db430	stp	x29, x30, [sp, #0x30]
00000000001db434	add	x29, sp, #0x30
00000000001db438	mov	x22, x3
00000000001db43c	mov	x23, x2
00000000001db440	mov	x20, x1
00000000001db444	mov	x19, x0
00000000001db448	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001db44c	mov	x21, x0
00000000001db450	mov	x0, x19
00000000001db454	mov	x1, x20
00000000001db458	mov	x2, x23
00000000001db45c	mov	x3, x22
00000000001db460	bl	__ZN8CDObject6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb
00000000001db464	cbnz	x23, 0x1db4c8
00000000001db468	cbz	x21, 0x1db4c8
00000000001db46c	ldrsb	w8, [x20, #0x17]
00000000001db470	tbnz	w8, #0x1f, 0x1db480
00000000001db474	cmp	w8, #0x9
00000000001db478	b.eq	0x1db490
00000000001db47c	b	0x1db4c8
00000000001db480	ldr	x8, [x20, #0x8]
00000000001db484	cmp	x8, #0x9
00000000001db488	b.ne	0x1db4c8
00000000001db48c	ldr	x20, [x20]
00000000001db490	ldr	x8, [x20]
00000000001db494	mov	x9, #0x6564
00000000001db498	movk	x9, #0x6976, lsl #16
00000000001db49c	movk	x9, #0x7461, lsl #32
00000000001db4a0	movk	x9, #0x6f69, lsl #48
00000000001db4a4	eor	x8, x8, x9
00000000001db4a8	ldrb	w9, [x20, #0x8]
00000000001db4ac	mov	w10, #0x6e
00000000001db4b0	eor	x9, x9, x10
00000000001db4b4	orr	x8, x8, x9
00000000001db4b8	cbnz	x8, 0x1db4c8
00000000001db4bc	mov	x0, x19
00000000001db4c0	bl	__ZNK8CDObject9IsUndoingEv
00000000001db4c4	tbz	w0, #0x0, 0x1db4dc
00000000001db4c8	ldp	x29, x30, [sp, #0x30]
00000000001db4cc	ldp	x20, x19, [sp, #0x20]
00000000001db4d0	ldp	x22, x21, [sp, #0x10]
00000000001db4d4	ldp	x24, x23, [sp], #0x40
00000000001db4d8	ret
00000000001db4dc	ldr	x8, [x19]
00000000001db4e0	ldr	x1, [x8, #0x450]
00000000001db4e4	movi	d0, #0000000000000000
00000000001db4e8	mov	x0, x19
00000000001db4ec	ldp	x29, x30, [sp, #0x30]
00000000001db4f0	ldp	x20, x19, [sp, #0x20]
00000000001db4f4	ldp	x22, x21, [sp, #0x10]
00000000001db4f8	ldp	x24, x23, [sp], #0x40
00000000001db4fc	br	x1
```

### `CDGeometryLineFromPoints::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK24CDGeometryLineFromPoints29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000001dc068	stp	x20, x19, [sp, #-0x20]!
00000000001dc06c	stp	x29, x30, [sp, #0x10]
00000000001dc070	add	x29, sp, #0x10
00000000001dc074	mov	x19, x8
00000000001dc078	ldrsb	w9, [x1, #0x17]
00000000001dc07c	tbnz	w9, #0x1f, 0x1dc090
00000000001dc080	mov	x8, x1
00000000001dc084	cmp	w9, #0x9
00000000001dc088	b.eq	0x1dc0a0
00000000001dc08c	b	0x1dc0cc
00000000001dc090	ldr	x8, [x1, #0x8]
00000000001dc094	cmp	x8, #0x9
00000000001dc098	b.ne	0x1dc0cc
00000000001dc09c	ldr	x8, [x1]
00000000001dc0a0	ldr	x9, [x8]
00000000001dc0a4	mov	x10, #0x6564
00000000001dc0a8	movk	x10, #0x6976, lsl #16
00000000001dc0ac	movk	x10, #0x7461, lsl #32
00000000001dc0b0	movk	x10, #0x6f69, lsl #48
00000000001dc0b4	eor	x9, x9, x10
00000000001dc0b8	ldrb	w8, [x8, #0x8]
00000000001dc0bc	mov	w10, #0x6e
00000000001dc0c0	eor	x8, x8, x10
00000000001dc0c4	orr	x8, x9, x8
00000000001dc0c8	cbz	x8, 0x1dc0dc
00000000001dc0cc	mov	x8, x19
00000000001dc0d0	ldp	x29, x30, [sp, #0x10]
00000000001dc0d4	ldp	x20, x19, [sp], #0x20
00000000001dc0d8	b	__ZNK8CDObject29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001dc0dc	mov	x0, x2
00000000001dc0e0	bl	__ZN10CDGeometry16IsLegalDeviationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001dc0e4	strb	w0, [x19]
00000000001dc0e8	stp	xzr, xzr, [x19, #0x10]
00000000001dc0ec	str	xzr, [x19, #0x8]
00000000001dc0f0	ldp	x29, x30, [sp, #0x10]
00000000001dc0f4	ldp	x20, x19, [sp], #0x20
00000000001dc0f8	ret
```

### `CDGeometryLineFromPoints::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK24CDGeometryLineFromPoints13IsEditableTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000001dc3d4	ldrsb	w8, [x1, #0x17]
00000000001dc3d8	tbnz	w8, #0x1f, 0x1dc3e8
00000000001dc3dc	cmp	w8, #0x9
00000000001dc3e0	b.eq	0x1dc3f8
00000000001dc3e4	b	0x1dc42c
00000000001dc3e8	ldr	x8, [x1, #0x8]
00000000001dc3ec	cmp	x8, #0x9
00000000001dc3f0	b.ne	0x1dc42c
00000000001dc3f4	ldr	x1, [x1]
00000000001dc3f8	ldr	x8, [x1]
00000000001dc3fc	mov	x9, #0x6564
00000000001dc400	movk	x9, #0x6976, lsl #16
00000000001dc404	movk	x9, #0x7461, lsl #32
00000000001dc408	movk	x9, #0x6f69, lsl #48
00000000001dc40c	eor	x8, x8, x9
00000000001dc410	ldrb	w9, [x1, #0x8]
00000000001dc414	mov	w10, #0x6e
00000000001dc418	eor	x9, x9, x10
00000000001dc41c	orr	x8, x8, x9
00000000001dc420	cmp	x8, #0x0
00000000001dc424	cset	w0, eq
00000000001dc428	ret
00000000001dc42c	mov	w0, #0x0
00000000001dc430	ret
```

### `CDGeometryLineFromPoints::~CDGeometryLineFromPoints()`

- **符号原名**：`__ZN24CDGeometryLineFromPointsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001dc3c0	stp	x29, x30, [sp, #-0x10]!
00000000001dc3c4	mov	x29, sp
00000000001dc3c8	bl	__ZN10CDGeometryD2Ev
00000000001dc3cc	ldp	x29, x30, [sp], #0x10
00000000001dc3d0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


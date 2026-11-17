# 类反汇编规范：`CDGeometryPlaneFromPoints`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryPlaneFromPoints::CalcTags() const` | 417 | Complex |
| `CDGeometryPlaneFromPoints::Validate() const` | 131 | Complex |
| `CDGeometryPlaneFromPoints::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)` | 55 | Complex |
| `CDGeometryPlaneFromPoints::~CDGeometryPlaneFromPoints()` | 1 | Trivial/Inline |
| `CDGeometryPlaneFromPoints::~CDGeometryPlaneFromPoints()` | 5 | Medium |
| `CDGeometryPlaneFromPoints::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 37 | Complex |
| `CDGeometryPlaneFromPoints::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 24 | Medium |
| `CDGeometryPlaneFromPoints::GetFeatureType() const` | 2 | Trivial/Inline |
| `CDGeometryPlaneFromPoints::GetRelationValue() const` | 2 | Trivial/Inline |
| `CDGeometryPlaneFromPoints::SetRelationValue(double)` | 2 | Trivial/Inline |
| `CDGeometryPlaneFromPoints::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryPlaneFromPoints::CalcTags() const`

- **符号原名**：`__ZNK25CDGeometryPlaneFromPoints8CalcTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：417 行

```asm
0000000000064e50	sub	sp, sp, #0x120
0000000000064e54	stp	x28, x27, [sp, #0xc0]
0000000000064e58	stp	x26, x25, [sp, #0xd0]
0000000000064e5c	stp	x24, x23, [sp, #0xe0]
0000000000064e60	stp	x22, x21, [sp, #0xf0]
0000000000064e64	stp	x20, x19, [sp, #0x100]
0000000000064e68	stp	x29, x30, [sp, #0x110]
0000000000064e6c	add	x29, sp, #0x110
0000000000064e70	mov	x19, x0
0000000000064e74	adrp	x8, 1558 ; 0x67a000
0000000000064e78	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000064e7c	ldr	x8, [x8]
0000000000064e80	stur	x8, [x29, #-0x58]
0000000000064e84	sub	x0, x29, #0x80
0000000000064e88	mov	x1, x19
0000000000064e8c	bl	__ZN12UndoDisablerC1EPK8CDObject
0000000000064e90	stp	xzr, xzr, [sp, #0x78]
0000000000064e94	str	xzr, [sp, #0x88]
0000000000064e98	adrp	x1, 1458 ; 0x616000
0000000000064e9c	add	x1, x1, #0x3a9 ; literal pool for: "deviation"
0000000000064ea0	add	x0, sp, #0x60
0000000000064ea4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000064ea8	add	x1, sp, #0x60
0000000000064eac	mov	x0, x19
0000000000064eb0	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000064eb4	mov	x20, x0
0000000000064eb8	ldrsb	w8, [sp, #0x77]
0000000000064ebc	tbz	w8, #0x1f, 0x64ec8
0000000000064ec0	ldr	x0, [sp, #0x60]
0000000000064ec4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000064ec8	ldp	x9, x8, [x19, #0x100]
0000000000064ecc	sub	x8, x8, x9
0000000000064ed0	cmp	x8, #0x19
0000000000064ed4	b.lo	0x64f4c
0000000000064ed8	add	x0, x19, #0x190
0000000000064edc	add	x8, sp, #0x60
0000000000064ee0	mov	x1, #0x0
0000000000064ee4	bl	0x5743cc ; symbol stub for: __ZN2cs8NumToStrERKdPKc
0000000000064ee8	adrp	x1, 1458 ; 0x616000
0000000000064eec	add	x1, x1, #0x3b3 ; literal pool for: " RMS"
0000000000064ef0	add	x0, sp, #0x60
0000000000064ef4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000064ef8	add	x21, sp, #0x78
0000000000064efc	ldp	x22, x8, [x0]
0000000000064f00	stur	x8, [x29, #-0x70]
0000000000064f04	ldur	x8, [x0, #0xf]
0000000000064f08	stur	x8, [x21, #0x2f]
0000000000064f0c	ldrb	w23, [x0, #0x17]
0000000000064f10	stp	xzr, xzr, [x0, #0x8]
0000000000064f14	str	xzr, [x0]
0000000000064f18	ldrsb	w8, [sp, #0x8f]
0000000000064f1c	tbz	w8, #0x1f, 0x64f28
0000000000064f20	ldr	x0, [sp, #0x78]
0000000000064f24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000064f28	ldur	x8, [x29, #-0x70]
0000000000064f2c	stp	x22, x8, [sp, #0x78]
0000000000064f30	ldur	x8, [x21, #0x2f]
0000000000064f34	stur	x8, [x21, #0xf]
0000000000064f38	strb	w23, [sp, #0x8f]
0000000000064f3c	ldrsb	w8, [sp, #0x77]
0000000000064f40	tbz	w8, #0x1f, 0x64f4c
0000000000064f44	ldr	x0, [sp, #0x60]
0000000000064f48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000064f4c	add	x1, sp, #0x78
0000000000064f50	mov	x0, x20
0000000000064f54	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000064f58	cbz	w0, 0x64f94
0000000000064f5c	adrp	x1, 1458 ; 0x616000
0000000000064f60	add	x1, x1, #0x3a9 ; literal pool for: "deviation"
0000000000064f64	add	x0, sp, #0x60
0000000000064f68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000064f6c	add	x2, sp, #0x60
0000000000064f70	add	x3, sp, #0x78
0000000000064f74	mov	x0, x19
0000000000064f78	mov	x1, x20
0000000000064f7c	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
0000000000064f80	mov	x20, x0
0000000000064f84	ldrsb	w8, [sp, #0x77]
0000000000064f88	tbz	w8, #0x1f, 0x64f94
0000000000064f8c	ldr	x0, [sp, #0x60]
0000000000064f90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000064f94	add	x21, x19, #0x118
0000000000064f98	stp	xzr, xzr, [sp, #0x60]
0000000000064f9c	str	xzr, [sp, #0x70]
0000000000064fa0	add	x0, sp, #0x60
0000000000064fa4	mov	x1, x21
0000000000064fa8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000064fac	ldp	x9, x8, [sp, #0x68]
0000000000064fb0	cmp	x9, x8
0000000000064fb4	b.eq	0x64fd4
0000000000064fb8	ldr	q0, [x19, #0x130]
0000000000064fbc	str	q0, [x9]
0000000000064fc0	ldr	d0, [x19, #0x140]
0000000000064fc4	str	d0, [x9, #0x10]
0000000000064fc8	add	x9, x9, #0x18
0000000000064fcc	str	x9, [sp, #0x68]
0000000000064fd0	b	0x64fe4
0000000000064fd4	add	x1, x19, #0x130
0000000000064fd8	add	x0, sp, #0x60
0000000000064fdc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000064fe0	ldp	x9, x8, [sp, #0x68]
0000000000064fe4	add	x1, x21, #0x30
0000000000064fe8	cmp	x9, x8
0000000000064fec	b.eq	0x6500c
0000000000064ff0	ldr	q0, [x1]
0000000000064ff4	str	q0, [x9]
0000000000064ff8	ldr	d0, [x19, #0x158]
0000000000064ffc	str	d0, [x9, #0x10]
0000000000065000	add	x9, x9, #0x18
0000000000065004	str	x9, [sp, #0x68]
0000000000065008	b	0x65018
000000000006500c	add	x0, sp, #0x60
0000000000065010	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000065014	ldp	x9, x8, [sp, #0x68]
0000000000065018	cmp	x9, x8
000000000006501c	b.eq	0x6503c
0000000000065020	ldr	q0, [x19, #0x160]
0000000000065024	str	q0, [x9]
0000000000065028	ldr	d0, [x19, #0x170]
000000000006502c	str	d0, [x9, #0x10]
0000000000065030	add	x9, x9, #0x18
0000000000065034	str	x9, [sp, #0x68]
0000000000065038	b	0x6504c
000000000006503c	add	x1, x19, #0x160
0000000000065040	add	x0, sp, #0x60
0000000000065044	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000065048	ldp	x9, x8, [sp, #0x68]
000000000006504c	cmp	x9, x8
0000000000065050	b.eq	0x65070
0000000000065054	ldr	q0, [x21]
0000000000065058	str	q0, [x9]
000000000006505c	ldr	d0, [x19, #0x128]
0000000000065060	str	d0, [x9, #0x10]
0000000000065064	add	x8, x9, #0x18
0000000000065068	str	x8, [sp, #0x68]
000000000006506c	b	0x65080
0000000000065070	add	x0, sp, #0x60
0000000000065074	mov	x1, x21
0000000000065078	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000006507c	ldr	x8, [sp, #0x68]
0000000000065080	ldr	x1, [sp, #0x60]
0000000000065084	sub	x8, x8, x1
0000000000065088	asr	x8, x8, #3
000000000006508c	mov	x21, #-0x5555555555555556
0000000000065090	movk	x21, #0xaaab
0000000000065094	mul	x8, x8, x21
0000000000065098	cmp	x8, #0x3
000000000006509c	b.lo	0x650f8
00000000000650a0	mov	x8, x1
00000000000650a4	ldr	d0, [x8, #0x30]!
00000000000650a8	mov	x2, x1
00000000000650ac	ldr	d1, [x2, #0x18]!
00000000000650b0	ldr	d2, [x1]
00000000000650b4	fcmp	d2, d1
00000000000650b8	fcsel	d1, d1, d2, mi
00000000000650bc	fcmp	d0, d1
00000000000650c0	b.le	0x650d0
00000000000650c4	add	x0, sp, #0x60
00000000000650c8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE5eraseENS_11__wrap_iterIPKS3_EESA_
00000000000650cc	b	0x650e0
00000000000650d0	add	x2, x1, #0x48
00000000000650d4	add	x0, sp, #0x60
00000000000650d8	mov	x1, x8
00000000000650dc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE5eraseENS_11__wrap_iterIPKS3_EESA_
00000000000650e0	ldp	x1, x8, [sp, #0x60]
00000000000650e4	sub	x8, x8, x1
00000000000650e8	asr	x8, x8, #3
00000000000650ec	mul	x8, x8, x21
00000000000650f0	cmp	x8, #0x2
00000000000650f4	b.hi	0x650a0
00000000000650f8	ldp	d3, d4, [x1]
00000000000650fc	stp	d3, d4, [x29, #-0x70]
0000000000065100	ldp	d0, d5, [x1, #0x10]
0000000000065104	stur	d0, [x29, #-0x60]
0000000000065108	ldp	d6, d7, [x1, #0x20]
000000000006510c	fsub	d1, d3, d5
0000000000065110	fsub	d2, d4, d6
0000000000065114	fsub	d0, d0, d7
0000000000065118	stp	d5, d6, [sp, #0x48]
000000000006511c	fcmp	d3, d5
0000000000065120	str	d7, [sp, #0x58]
0000000000065124	b.ne	0x65130
0000000000065128	fabs	d3, d2
000000000006512c	b	0x65154
0000000000065130	fcmp	d4, d6
0000000000065134	b.ne	0x65140
0000000000065138	fabs	d3, d1
000000000006513c	b	0x65154
0000000000065140	fsub	d3, d5, d3
0000000000065144	fsub	d4, d6, d4
0000000000065148	fmul	d4, d4, d4
000000000006514c	fmadd	d3, d3, d3, d4
0000000000065150	fsqrt	d3, d3
0000000000065154	fdiv	d4, d1, d3
0000000000065158	fdiv	d1, d2, d3
000000000006515c	adrp	x8, 1316 ; 0x589000
0000000000065160	ldr	d2, [x8, #0x888]
0000000000065164	fnmsub	d5, d4, d2, d1
0000000000065168	fmul	d2, d1, d2
000000000006516c	movi	d6, #0000000000000000
0000000000065170	fadd	d1, d5, d6
0000000000065174	fadd	d2, d4, d2
0000000000065178	fadd	d2, d2, d6
000000000006517c	stp	d1, d2, [sp, #0x30]
0000000000065180	fdiv	d0, d0, d3
0000000000065184	str	d0, [sp, #0x40]
0000000000065188	stp	xzr, xzr, [sp, #0x18]
000000000006518c	str	xzr, [sp, #0x28]
0000000000065190	cbz	x20, 0x65234
0000000000065194	ldrb	w8, [x20, #0x3c]
0000000000065198	cbz	w8, 0x65234
000000000006519c	ldr	w8, [x20, #0x218]
00000000000651a0	cbz	w8, 0x651f8
00000000000651a4	add	x8, sp, #0x18
00000000000651a8	add	x0, x8, #0x10
00000000000651ac	mov	w1, #0x1
00000000000651b0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000651b4	add	x9, x0, x1, lsl #3
00000000000651b8	mov	x10, x0
00000000000651bc	str	x20, [x10], #0x8
00000000000651c0	ldp	x11, x8, [sp, #0x18]
00000000000651c4	cmp	x8, x11
00000000000651c8	b.eq	0x651e0
00000000000651cc	ldr	x12, [x8, #-0x8]!
00000000000651d0	str	x12, [x0, #-0x8]!
00000000000651d4	cmp	x8, x11
00000000000651d8	b.ne	0x651cc
00000000000651dc	ldr	x8, [sp, #0x18]
00000000000651e0	stp	x0, x10, [sp, #0x18]
00000000000651e4	str	x9, [sp, #0x28]
00000000000651e8	cbz	x8, 0x65234
00000000000651ec	mov	x0, x8
00000000000651f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000651f4	b	0x65234
00000000000651f8	ldr	x8, [x20, #0x108]
00000000000651fc	ldr	d3, [x8, #0x8]
0000000000065200	fmov	d4, #0.50000000
0000000000065204	fmul	d3, d3, d4
0000000000065208	fmul	d1, d1, d3
000000000006520c	fmul	d2, d2, d3
0000000000065210	fmul	d0, d0, d3
0000000000065214	stp	d1, d2, [sp]
0000000000065218	str	d0, [sp, #0x10]
000000000006521c	sub	x1, x29, #0x70
0000000000065220	add	x2, sp, #0x48
0000000000065224	fmov	d0, #1.00000000
0000000000065228	mov	x3, sp
000000000006522c	mov	x0, x20
0000000000065230	bl	__Z19PositionTagNearLineP11CDObjectTagRKN2cs15PointTemplate3DIdEES5_dS5_
0000000000065234	ldrb	w8, [sp, #0x8f]
; ... (truncated 167 instructions)
```

### `CDGeometryPlaneFromPoints::Validate() const`

- **符号原名**：`__ZNK25CDGeometryPlaneFromPoints8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
00000000001dbaf0	sub	sp, sp, #0x70
00000000001dbaf4	stp	x20, x19, [sp, #0x50]
00000000001dbaf8	stp	x29, x30, [sp, #0x60]
00000000001dbafc	add	x29, sp, #0x60
00000000001dbb00	ldrb	w8, [x0, #0x39]
00000000001dbb04	cbnz	w8, 0x1dbcc4
00000000001dbb08	mov	x19, x0
00000000001dbb0c	ldp	x20, x8, [x0, #0x100]
00000000001dbb10	sub	x9, x8, x20
00000000001dbb14	cmp	x9, #0x11
00000000001dbb18	b.lo	0x1dbcac
00000000001dbb1c	stp	xzr, xzr, [x29, #-0x28]
00000000001dbb20	stur	xzr, [x29, #-0x18]
00000000001dbb24	cmp	x20, x8
00000000001dbb28	b.eq	0x1dbb90
00000000001dbb2c	ldr	x0, [x20]
00000000001dbb30	ldr	x8, [x0]
00000000001dbb34	ldr	x8, [x8, #0xb8]
00000000001dbb38	blr	x8
00000000001dbb3c	ldr	x0, [x20]
00000000001dbb40	ldr	x8, [x0]
00000000001dbb44	ldr	x9, [x8, #0x1f8]
00000000001dbb48	add	x8, sp, #0x20
00000000001dbb4c	blr	x9
00000000001dbb50	ldp	x8, x9, [x29, #-0x20]
00000000001dbb54	cmp	x8, x9
00000000001dbb58	b.eq	0x1dbb78
00000000001dbb5c	ldr	q0, [sp, #0x20]
00000000001dbb60	str	q0, [x8]
00000000001dbb64	ldr	d0, [sp, #0x30]
00000000001dbb68	str	d0, [x8, #0x10]
00000000001dbb6c	add	x8, x8, #0x18
00000000001dbb70	stur	x8, [x29, #-0x20]
00000000001dbb74	b	0x1dbb84
00000000001dbb78	sub	x0, x29, #0x28
00000000001dbb7c	add	x1, sp, #0x20
00000000001dbb80	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001dbb84	add	x20, x20, #0x8
00000000001dbb88	ldr	x8, [x19, #0x108]
00000000001dbb8c	b	0x1dbb24
00000000001dbb90	stp	xzr, xzr, [sp, #0x20]
00000000001dbb94	str	xzr, [sp, #0x30]
00000000001dbb98	stp	xzr, xzr, [sp]
00000000001dbb9c	str	xzr, [sp, #0x10]
00000000001dbba0	sub	x0, x29, #0x28
00000000001dbba4	add	x1, sp, #0x20
00000000001dbba8	mov	x2, sp
00000000001dbbac	bl	0x574294 ; symbol stub for: __ZN2cs15PlaneFromPointsERKNSt3__16vectorINS_15PointTemplate3DIdEENS0_9allocatorIS3_EEEERS3_S9_
00000000001dbbb0	ldur	x8, [x29, #-0x28]
00000000001dbbb4	ldp	d0, d1, [x8, #0x30]
00000000001dbbb8	ldp	d2, d3, [x8]
00000000001dbbbc	fsub	d0, d0, d2
00000000001dbbc0	fsub	d1, d1, d3
00000000001dbbc4	ldr	d4, [x8, #0x40]
00000000001dbbc8	ldp	d5, d6, [x8, #0x10]
00000000001dbbcc	fsub	d4, d4, d5
00000000001dbbd0	fsub	d2, d6, d2
00000000001dbbd4	ldp	d6, d7, [x8, #0x20]
00000000001dbbd8	fsub	d3, d6, d3
00000000001dbbdc	fsub	d5, d7, d5
00000000001dbbe0	fneg	d6, d4
00000000001dbbe4	fmul	d6, d3, d6
00000000001dbbe8	fmadd	d6, d1, d5, d6
00000000001dbbec	fneg	d7, d0
00000000001dbbf0	fmul	d5, d5, d7
00000000001dbbf4	fmadd	d4, d4, d2, d5
00000000001dbbf8	fneg	d1, d1
00000000001dbbfc	fmul	d1, d2, d1
00000000001dbc00	fmadd	d2, d0, d3, d1
00000000001dbc04	ldp	d3, d5, [sp, #0x20]
00000000001dbc08	ldr	q0, [sp]
00000000001dbc0c	fadd	d7, d3, d0
00000000001dbc10	mov	d1, v0[1]
00000000001dbc14	fadd	d16, d5, d1
00000000001dbc18	ldr	d17, [sp, #0x30]
00000000001dbc1c	ldr	d1, [sp, #0x10]
00000000001dbc20	fadd	d18, d17, d1
00000000001dbc24	fadd	d19, d3, d6
00000000001dbc28	fadd	d20, d5, d4
00000000001dbc2c	fadd	d21, d2, d17
00000000001dbc30	fsub	d19, d19, d7
00000000001dbc34	fsub	d20, d20, d16
00000000001dbc38	fsub	d21, d21, d18
00000000001dbc3c	fmul	d20, d20, d20
00000000001dbc40	fmadd	d19, d19, d19, d20
00000000001dbc44	fmadd	d19, d21, d21, d19
00000000001dbc48	fsub	d3, d3, d6
00000000001dbc4c	fsub	d4, d5, d4
00000000001dbc50	fsub	d2, d17, d2
00000000001dbc54	fsub	d3, d3, d7
00000000001dbc58	fsub	d4, d4, d16
00000000001dbc5c	fsub	d2, d2, d18
00000000001dbc60	fmul	d4, d4, d4
00000000001dbc64	fmadd	d3, d3, d3, d4
00000000001dbc68	fmadd	d2, d2, d2, d3
00000000001dbc6c	fcmp	d19, d2
00000000001dbc70	b.le	0x1dbc84
00000000001dbc74	fneg.2d	v0, v0
00000000001dbc78	fneg	d1, d1
00000000001dbc7c	str	q0, [sp]
00000000001dbc80	str	d1, [sp, #0x10]
00000000001dbc84	ldr	x8, [x19]
00000000001dbc88	ldr	x8, [x8, #0x458]
00000000001dbc8c	add	x1, sp, #0x20
00000000001dbc90	mov	x2, sp
00000000001dbc94	mov	x0, x19
00000000001dbc98	blr	x8
00000000001dbc9c	ldur	x0, [x29, #-0x28]
00000000001dbca0	cbz	x0, 0x1dbcac
00000000001dbca4	stur	x0, [x29, #-0x20]
00000000001dbca8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dbcac	ldr	x8, [x19]
00000000001dbcb0	ldr	x8, [x8, #0x468]
00000000001dbcb4	mov	x0, x19
00000000001dbcb8	blr	x8
00000000001dbcbc	mov	x0, x19
00000000001dbcc0	bl	__ZNK8CDObject8ValidateEv
00000000001dbcc4	ldp	x29, x30, [sp, #0x60]
00000000001dbcc8	ldp	x20, x19, [sp, #0x50]
00000000001dbccc	add	sp, sp, #0x70
00000000001dbcd0	ret
00000000001dbcd4	b	0x1dbce0
00000000001dbcd8	b	0x1dbce0
00000000001dbcdc	b	0x1dbce0
00000000001dbce0	mov	x19, x0
00000000001dbce4	ldur	x0, [x29, #-0x28]
00000000001dbce8	cbz	x0, 0x1dbcf4
00000000001dbcec	stur	x0, [x29, #-0x20]
00000000001dbcf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dbcf4	mov	x0, x19
00000000001dbcf8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGeometryPlaneFromPoints::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)`

- **符号原名**：`__ZN25CDGeometryPlaneFromPoints6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000001dbcfc	stp	x24, x23, [sp, #-0x40]!
00000000001dbd00	stp	x22, x21, [sp, #0x10]
00000000001dbd04	stp	x20, x19, [sp, #0x20]
00000000001dbd08	stp	x29, x30, [sp, #0x30]
00000000001dbd0c	add	x29, sp, #0x30
00000000001dbd10	mov	x22, x3
00000000001dbd14	mov	x23, x2
00000000001dbd18	mov	x20, x1
00000000001dbd1c	mov	x19, x0
00000000001dbd20	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001dbd24	mov	x21, x0
00000000001dbd28	mov	x0, x19
00000000001dbd2c	mov	x1, x20
00000000001dbd30	mov	x2, x23
00000000001dbd34	mov	x3, x22
00000000001dbd38	bl	__ZN8CDObject6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb
00000000001dbd3c	cbnz	x23, 0x1dbda0
00000000001dbd40	cbz	x21, 0x1dbda0
00000000001dbd44	ldrsb	w8, [x20, #0x17]
00000000001dbd48	tbnz	w8, #0x1f, 0x1dbd58
00000000001dbd4c	cmp	w8, #0x9
00000000001dbd50	b.eq	0x1dbd68
00000000001dbd54	b	0x1dbda0
00000000001dbd58	ldr	x8, [x20, #0x8]
00000000001dbd5c	cmp	x8, #0x9
00000000001dbd60	b.ne	0x1dbda0
00000000001dbd64	ldr	x20, [x20]
00000000001dbd68	ldr	x8, [x20]
00000000001dbd6c	mov	x9, #0x6564
00000000001dbd70	movk	x9, #0x6976, lsl #16
00000000001dbd74	movk	x9, #0x7461, lsl #32
00000000001dbd78	movk	x9, #0x6f69, lsl #48
00000000001dbd7c	eor	x8, x8, x9
00000000001dbd80	ldrb	w9, [x20, #0x8]
00000000001dbd84	mov	w10, #0x6e
00000000001dbd88	eor	x9, x9, x10
00000000001dbd8c	orr	x8, x8, x9
00000000001dbd90	cbnz	x8, 0x1dbda0
00000000001dbd94	mov	x0, x19
00000000001dbd98	bl	__ZNK8CDObject9IsUndoingEv
00000000001dbd9c	tbz	w0, #0x0, 0x1dbdb4
00000000001dbda0	ldp	x29, x30, [sp, #0x30]
00000000001dbda4	ldp	x20, x19, [sp, #0x20]
00000000001dbda8	ldp	x22, x21, [sp, #0x10]
00000000001dbdac	ldp	x24, x23, [sp], #0x40
00000000001dbdb0	ret
00000000001dbdb4	ldr	x8, [x19]
00000000001dbdb8	ldr	x1, [x8, #0x450]
00000000001dbdbc	movi	d0, #0000000000000000
00000000001dbdc0	mov	x0, x19
00000000001dbdc4	ldp	x29, x30, [sp, #0x30]
00000000001dbdc8	ldp	x20, x19, [sp, #0x20]
00000000001dbdcc	ldp	x22, x21, [sp, #0x10]
00000000001dbdd0	ldp	x24, x23, [sp], #0x40
00000000001dbdd4	br	x1
```

### `CDGeometryPlaneFromPoints::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK25CDGeometryPlaneFromPoints29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000001dc4e4	stp	x20, x19, [sp, #-0x20]!
00000000001dc4e8	stp	x29, x30, [sp, #0x10]
00000000001dc4ec	add	x29, sp, #0x10
00000000001dc4f0	mov	x19, x8
00000000001dc4f4	ldrsb	w9, [x1, #0x17]
00000000001dc4f8	tbnz	w9, #0x1f, 0x1dc50c
00000000001dc4fc	mov	x8, x1
00000000001dc500	cmp	w9, #0x9
00000000001dc504	b.eq	0x1dc51c
00000000001dc508	b	0x1dc548
00000000001dc50c	ldr	x8, [x1, #0x8]
00000000001dc510	cmp	x8, #0x9
00000000001dc514	b.ne	0x1dc548
00000000001dc518	ldr	x8, [x1]
00000000001dc51c	ldr	x9, [x8]
00000000001dc520	mov	x10, #0x6564
00000000001dc524	movk	x10, #0x6976, lsl #16
00000000001dc528	movk	x10, #0x7461, lsl #32
00000000001dc52c	movk	x10, #0x6f69, lsl #48
00000000001dc530	eor	x9, x9, x10
00000000001dc534	ldrb	w8, [x8, #0x8]
00000000001dc538	mov	w10, #0x6e
00000000001dc53c	eor	x8, x8, x10
00000000001dc540	orr	x8, x9, x8
00000000001dc544	cbz	x8, 0x1dc558
00000000001dc548	mov	x8, x19
00000000001dc54c	ldp	x29, x30, [sp, #0x10]
00000000001dc550	ldp	x20, x19, [sp], #0x20
00000000001dc554	b	__ZNK8CDObject29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001dc558	mov	x0, x2
00000000001dc55c	bl	__ZN10CDGeometry16IsLegalDeviationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001dc560	strb	w0, [x19]
00000000001dc564	stp	xzr, xzr, [x19, #0x10]
00000000001dc568	str	xzr, [x19, #0x8]
00000000001dc56c	ldp	x29, x30, [sp, #0x10]
00000000001dc570	ldp	x20, x19, [sp], #0x20
00000000001dc574	ret
```

### `CDGeometryPlaneFromPoints::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK25CDGeometryPlaneFromPoints13IsEditableTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000001dc578	ldrsb	w8, [x1, #0x17]
00000000001dc57c	tbnz	w8, #0x1f, 0x1dc58c
00000000001dc580	cmp	w8, #0x9
00000000001dc584	b.eq	0x1dc59c
00000000001dc588	b	0x1dc5d0
00000000001dc58c	ldr	x8, [x1, #0x8]
00000000001dc590	cmp	x8, #0x9
00000000001dc594	b.ne	0x1dc5d0
00000000001dc598	ldr	x1, [x1]
00000000001dc59c	ldr	x8, [x1]
00000000001dc5a0	mov	x9, #0x6564
00000000001dc5a4	movk	x9, #0x6976, lsl #16
00000000001dc5a8	movk	x9, #0x7461, lsl #32
00000000001dc5ac	movk	x9, #0x6f69, lsl #48
00000000001dc5b0	eor	x8, x8, x9
00000000001dc5b4	ldrb	w9, [x1, #0x8]
00000000001dc5b8	mov	w10, #0x6e
00000000001dc5bc	eor	x9, x9, x10
00000000001dc5c0	orr	x8, x8, x9
00000000001dc5c4	cmp	x8, #0x0
00000000001dc5c8	cset	w0, eq
00000000001dc5cc	ret
00000000001dc5d0	mov	w0, #0x0
00000000001dc5d4	ret
```

### `CDGeometryPlaneFromPoints::~CDGeometryPlaneFromPoints()`

- **符号原名**：`__ZN25CDGeometryPlaneFromPointsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001dc4d0	stp	x29, x30, [sp, #-0x10]!
00000000001dc4d4	mov	x29, sp
00000000001dc4d8	bl	__ZN10CDGeometryD2Ev
00000000001dc4dc	ldp	x29, x30, [sp], #0x10
00000000001dc4e0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


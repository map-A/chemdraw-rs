# 类反汇编规范：`CDGeometry`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：24

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometry::CDGeometry(Page const*)` | 12 | Medium |
| `CDGeometry::~CDGeometry()` | 23 | Medium |
| `CDGeometry::~CDGeometry()` | 1 | Trivial/Inline |
| `CDGeometry::~CDGeometry()` | 1 | Trivial/Inline |
| `CDGeometry::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 4 | Trivial/Inline |
| `CDGeometry::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDGeometry::GetChildHighlightObjects() const` | 7 | Medium |
| `CDGeometry::CanCopy() const` | 21 | Medium |
| `CDGeometry::IsLegalDeviation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 85 | Complex |
| `CDGeometry::WriteCDX(CdSelection const&, int&) const` | 141 | Complex |
| `CDGeometry::ValidSetting(CDXDatumID) const` | 13 | Medium |
| `CDGeometry::CreateUndoDeleteObject()` | 24 | Medium |
| `CDGeometry::CanFlip() const` | 2 | Trivial/Inline |
| `CDGeometry::CanRotate() const` | 2 | Trivial/Inline |
| `CDGeometry::CanScale() const` | 2 | Trivial/Inline |
| `CDGeometry::SetGroup(CDGroupLikeThing*)` | 1 | Trivial/Inline |
| `CDGeometry::SetPos(cs::PointTemplate3D<double> const&)` | 1 | Trivial/Inline |
| `CDGeometry::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDGeometry::SetColor(CDColor const&)` | 11 | Medium |
| `CDGeometry::Select()` | 1 | Trivial/Inline |
| `CDGeometry::SetPaletteTool() const` | 1 | Trivial/Inline |
| `CDGeometry::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDGeometry::GetRelationValue() const` | 2 | Trivial/Inline |
| `CDGeometry::SetRelationValue(double)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometry::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK10CDGeometry8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：141 行

```asm
00000000001d9f0c	sub	sp, sp, #0x90
00000000001d9f10	stp	x28, x27, [sp, #0x30]
00000000001d9f14	stp	x26, x25, [sp, #0x40]
00000000001d9f18	stp	x24, x23, [sp, #0x50]
00000000001d9f1c	stp	x22, x21, [sp, #0x60]
00000000001d9f20	stp	x20, x19, [sp, #0x70]
00000000001d9f24	stp	x29, x30, [sp, #0x80]
00000000001d9f28	add	x29, sp, #0x80
00000000001d9f2c	mov	x20, x2
00000000001d9f30	mov	x22, x1
00000000001d9f34	mov	x21, x0
00000000001d9f38	mov	w0, #0x168
00000000001d9f3c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001d9f40	mov	x19, x0
00000000001d9f44	ldr	w1, [x21, #0x2c]
00000000001d9f48	bl	0x5736f4 ; symbol stub for: __ZN11CDXGeometryC1Ei
00000000001d9f4c	str	x22, [sp, #0x8]
00000000001d9f50	ldr	w8, [x21, #0x28]
00000000001d9f54	tbnz	w8, #0x1f, 0x1d9f68
00000000001d9f58	ldr	w9, [x19, #0xf0]
00000000001d9f5c	orr	w9, w9, #0x8
00000000001d9f60	str	w9, [x19, #0xf0]
00000000001d9f64	strh	w8, [x19, #0x58]
00000000001d9f68	mov	x22, x20
00000000001d9f6c	ldr	x8, [x21]
00000000001d9f70	ldr	x8, [x8, #0x440]
00000000001d9f74	mov	x0, x21
00000000001d9f78	blr	x8
00000000001d9f7c	str	w0, [x19, #0x138]
00000000001d9f80	ldp	x25, x8, [x21, #0x100]
00000000001d9f84	cmp	x25, x8
00000000001d9f88	b.eq	0x1da04c
00000000001d9f8c	add	x23, x19, #0x150
00000000001d9f90	add	x24, x19, #0x160
00000000001d9f94	mov	x26, #0x7ffffffffffffffc
00000000001d9f98	mov	x27, #0x3fffffffffffffff
00000000001d9f9c	ldr	x8, [x25]
00000000001d9fa0	ldr	w28, [x8, #0x2c]
00000000001d9fa4	ldp	x9, x8, [x19, #0x158]
00000000001d9fa8	cmp	x9, x8
00000000001d9fac	b.hs	0x1d9fbc
00000000001d9fb0	str	w28, [x9], #0x4
00000000001d9fb4	str	x9, [x19, #0x158]
00000000001d9fb8	b	0x1da03c
00000000001d9fbc	ldr	x0, [x23]
00000000001d9fc0	sub	x10, x9, x0
00000000001d9fc4	asr	x20, x10, #2
00000000001d9fc8	add	x10, x20, #0x1
00000000001d9fcc	lsr	x11, x10, #62
00000000001d9fd0	cbnz	x11, 0x1da0fc
00000000001d9fd4	sub	x8, x8, x0
00000000001d9fd8	asr	x11, x8, #1
00000000001d9fdc	cmp	x11, x10
00000000001d9fe0	csel	x10, x11, x10, hi
00000000001d9fe4	cmp	x8, x26
00000000001d9fe8	csel	x1, x10, x27, lo
00000000001d9fec	cbz	x1, 0x1da004
00000000001d9ff0	mov	x0, x24
00000000001d9ff4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001d9ff8	mov	x8, x0
00000000001d9ffc	ldp	x0, x9, [x19, #0x150]
00000000001da000	b	0x1da008
00000000001da004	mov	x8, #0x0
00000000001da008	add	x10, x8, x20, lsl #2
00000000001da00c	mov	x11, x10
00000000001da010	str	w28, [x11], #0x4
00000000001da014	cmp	x9, x0
00000000001da018	b.eq	0x1da028
00000000001da01c	ldr	w12, [x9, #-0x4]!
00000000001da020	str	w12, [x10, #-0x4]!
00000000001da024	b	0x1da014
00000000001da028	add	x8, x8, x1, lsl #2
00000000001da02c	stp	x10, x11, [x19, #0x150]
00000000001da030	str	x8, [x19, #0x160]
00000000001da034	cbz	x0, 0x1da03c
00000000001da038	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001da03c	add	x25, x25, #0x8
00000000001da040	ldr	x8, [x21, #0x108]
00000000001da044	cmp	x25, x8
00000000001da048	b.ne	0x1d9f9c
00000000001da04c	ldr	x8, [x21]
00000000001da050	ldr	x8, [x8, #0x448]
00000000001da054	mov	x0, x21
00000000001da058	blr	x8
00000000001da05c	str	d0, [x19, #0x140]
00000000001da060	ldr	x8, [x21]
00000000001da064	ldr	x9, [x8, #0x1d0]
00000000001da068	add	x20, sp, #0x10
00000000001da06c	add	x8, sp, #0x10
00000000001da070	mov	x0, x21
00000000001da074	blr	x9
00000000001da078	add	x8, x20, #0x10
00000000001da07c	add	x9, x20, #0x18
00000000001da080	ldr	w10, [x19, #0xf0]
00000000001da084	orr	w10, w10, #0x4
00000000001da088	ldp	d0, d1, [sp, #0x10]
00000000001da08c	ld1.d	{ v0 }[1], [x8]
00000000001da090	mov	x8, #0x40f0000000000000
00000000001da094	dup.2d	v2, x8
00000000001da098	str	w10, [x19, #0xf0]
00000000001da09c	fmul.2d	v0, v0, v2
00000000001da0a0	fmov.2d	v3, #20.00000000
00000000001da0a4	fdiv.2d	v0, v0, v3
00000000001da0a8	ld1.d	{ v1 }[1], [x9]
00000000001da0ac	fcvtzs.2d	v0, v0
00000000001da0b0	fmul.2d	v1, v1, v2
00000000001da0b4	fdiv.2d	v1, v1, v3
00000000001da0b8	fcvtzs.2d	v1, v1
00000000001da0bc	sli.2d	v0, v1, #0x20
00000000001da0c0	stur	q0, [x19, #0x48]
00000000001da0c4	ldr	x0, [sp, #0x8]
00000000001da0c8	mov	x1, x22
00000000001da0cc	mov	x2, x21
00000000001da0d0	mov	x3, x19
00000000001da0d4	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
00000000001da0d8	mov	x0, x19
00000000001da0dc	ldp	x29, x30, [sp, #0x80]
00000000001da0e0	ldp	x20, x19, [sp, #0x70]
00000000001da0e4	ldp	x22, x21, [sp, #0x60]
00000000001da0e8	ldp	x24, x23, [sp, #0x50]
00000000001da0ec	ldp	x26, x25, [sp, #0x40]
00000000001da0f0	ldp	x28, x27, [sp, #0x30]
00000000001da0f4	add	sp, sp, #0x90
00000000001da0f8	ret
00000000001da0fc	mov	x0, x23
00000000001da100	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000001da104	brk	#0x1
00000000001da108	b	0x1da124
00000000001da10c	mov	x20, x0
00000000001da110	mov	x0, x19
00000000001da114	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001da118	b	0x1da138
00000000001da11c	b	0x1da124
00000000001da120	b	0x1da124
00000000001da124	mov	x20, x0
00000000001da128	ldr	x8, [x19]
00000000001da12c	ldr	x8, [x8, #0x48]
00000000001da130	mov	x0, x19
00000000001da134	blr	x8
00000000001da138	mov	x0, x20
00000000001da13c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGeometry::IsLegalDeviation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10CDGeometry16IsLegalDeviationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
00000000001d9db8	sub	sp, sp, #0x50
00000000001d9dbc	stp	x20, x19, [sp, #0x30]
00000000001d9dc0	stp	x29, x30, [sp, #0x40]
00000000001d9dc4	add	x29, sp, #0x40
00000000001d9dc8	ldrb	w8, [x0, #0x17]
00000000001d9dcc	sxtb	w9, w8
00000000001d9dd0	ldr	x10, [x0, #0x8]
00000000001d9dd4	cmp	w9, #0x0
00000000001d9dd8	csel	x8, x10, x8, lt
00000000001d9ddc	cbz	x8, 0x1d9e2c
00000000001d9de0	stp	xzr, xzr, [sp, #0x8]
00000000001d9de4	str	xzr, [sp, #0x18]
00000000001d9de8	sub	x1, x29, #0x18
00000000001d9dec	add	x2, sp, #0x20
00000000001d9df0	add	x3, sp, #0x8
00000000001d9df4	mov	x4, #0x0
00000000001d9df8	bl	0x5742dc ; symbol stub for: __ZN2cs17ParseNumericRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPdS9_PS6_Pb
00000000001d9dfc	tst	w0, #0xfffffffd
00000000001d9e00	b.ne	0x1d9e14
00000000001d9e04	ldr	d0, [sp, #0x20]
00000000001d9e08	ldur	d1, [x29, #-0x18]
00000000001d9e0c	fcmp	d0, d1
00000000001d9e10	b.eq	0x1d9e44
00000000001d9e14	mov	w19, #0x0
00000000001d9e18	ldrsb	w8, [sp, #0x1f]
00000000001d9e1c	tbz	w8, #0x1f, 0x1d9e30
00000000001d9e20	ldr	x0, [sp, #0x8]
00000000001d9e24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d9e28	b	0x1d9e30
00000000001d9e2c	mov	w19, #0x0
00000000001d9e30	mov	x0, x19
00000000001d9e34	ldp	x29, x30, [sp, #0x40]
00000000001d9e38	ldp	x20, x19, [sp, #0x30]
00000000001d9e3c	add	sp, sp, #0x50
00000000001d9e40	ret
00000000001d9e44	ldrsb	w9, [sp, #0x1f]
00000000001d9e48	and	w8, w9, #0xff
00000000001d9e4c	tbnz	w9, #0x1f, 0x1d9e60
00000000001d9e50	cbz	w8, 0x1d9ee4
00000000001d9e54	and	x9, x9, #0xff
00000000001d9e58	add	x19, sp, #0x8
00000000001d9e5c	b	0x1d9e6c
00000000001d9e60	ldr	x9, [sp, #0x10]
00000000001d9e64	cbz	x9, 0x1d9ee4
00000000001d9e68	ldr	x19, [sp, #0x8]
00000000001d9e6c	add	x20, x19, x9
00000000001d9e70	cmp	x19, x20
00000000001d9e74	b.eq	0x1d9e90
00000000001d9e78	ldrsb	w0, [x19]
00000000001d9e7c	bl	0x575ae8 ; symbol stub for: ___tolower
00000000001d9e80	strb	w0, [x19], #0x1
00000000001d9e84	cmp	x19, x20
00000000001d9e88	b.ne	0x1d9e78
00000000001d9e8c	ldrb	w8, [sp, #0x1f]
00000000001d9e90	tbnz	w8, #0x7, 0x1d9ea4
00000000001d9e94	cmp	w8, #0x3
00000000001d9e98	b.ne	0x1d9e14
00000000001d9e9c	add	x8, sp, #0x8
00000000001d9ea0	b	0x1d9eb4
00000000001d9ea4	ldr	x8, [sp, #0x10]
00000000001d9ea8	cmp	x8, #0x3
00000000001d9eac	b.ne	0x1d9e14
00000000001d9eb0	ldr	x8, [sp, #0x8]
00000000001d9eb4	ldrh	w9, [x8]
00000000001d9eb8	rev	w9, w9
00000000001d9ebc	lsr	w9, w9, #16
00000000001d9ec0	mov	w10, #0x726d
00000000001d9ec4	cmp	w9, w10
00000000001d9ec8	b.ne	0x1d9ed8
00000000001d9ecc	ldrb	w8, [x8, #0x2]
00000000001d9ed0	sub	w8, w8, #0x73
00000000001d9ed4	b	0x1d9ee0
00000000001d9ed8	mov	w8, #-0x1
00000000001d9edc	cneg	w8, w8, hs
00000000001d9ee0	cbnz	w8, 0x1d9e14
00000000001d9ee4	mov	w19, #0x1
00000000001d9ee8	b	0x1d9e18
00000000001d9eec	b	0x1d9ef0
00000000001d9ef0	mov	x19, x0
00000000001d9ef4	ldrsb	w8, [sp, #0x1f]
00000000001d9ef8	tbz	w8, #0x1f, 0x1d9f04
00000000001d9efc	ldr	x0, [sp, #0x8]
00000000001d9f00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d9f04	mov	x0, x19
00000000001d9f08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGeometry::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN10CDGeometry23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000001d9cd4	stp	x22, x21, [sp, #-0x30]!
00000000001d9cd8	stp	x20, x19, [sp, #0x10]
00000000001d9cdc	stp	x29, x30, [sp, #0x20]
00000000001d9ce0	add	x29, sp, #0x20
00000000001d9ce4	ldr	x21, [x0, #0x70]
00000000001d9ce8	ldp	x19, x8, [x21, #0x1e0]
00000000001d9cec	cmp	x19, x8
00000000001d9cf0	b.eq	0x1d9d10
00000000001d9cf4	ldr	x9, [x19]
00000000001d9cf8	cmp	x9, x0
00000000001d9cfc	b.eq	0x1d9d10
00000000001d9d00	add	x19, x19, #0x8
00000000001d9d04	cmp	x19, x8
00000000001d9d08	b.ne	0x1d9cf4
00000000001d9d0c	mov	x19, x8
00000000001d9d10	cmp	x19, x8
00000000001d9d14	b.eq	0x1d9d38
00000000001d9d18	add	x1, x19, #0x8
00000000001d9d1c	subs	x20, x8, x1
00000000001d9d20	b.eq	0x1d9d30
00000000001d9d24	mov	x0, x19
00000000001d9d28	mov	x2, x20
00000000001d9d2c	bl	0x575e9c ; symbol stub for: _memmove
00000000001d9d30	add	x8, x19, x20
00000000001d9d34	str	x8, [x21, #0x1e8]
00000000001d9d38	ldp	x29, x30, [sp, #0x20]
00000000001d9d3c	ldp	x20, x19, [sp, #0x10]
00000000001d9d40	ldp	x22, x21, [sp], #0x30
00000000001d9d44	ret
```

### `CDGeometry::CreateUndoDeleteObject()`

- **符号原名**：`__ZN10CDGeometry22CreateUndoDeleteObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000001da174	stp	x20, x19, [sp, #-0x20]!
00000000001da178	stp	x29, x30, [sp, #0x10]
00000000001da17c	add	x29, sp, #0x10
00000000001da180	mov	x19, x0
00000000001da184	mov	w0, #0x20
00000000001da188	bl	0x5759bc ; symbol stub for: __Znwm
00000000001da18c	mov	x20, x0
00000000001da190	ldr	x8, [x19, #0x70]
00000000001da194	ldr	x1, [x8, #0x8]
00000000001da198	mov	w2, #0xcf
00000000001da19c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001da1a0	adrp	x8, 1208 ; 0x692000
00000000001da1a4	add	x8, x8, #0x728
00000000001da1a8	str	x8, [x20]
00000000001da1ac	str	x19, [x20, #0x18]
00000000001da1b0	mov	x0, x20
00000000001da1b4	ldp	x29, x30, [sp, #0x10]
00000000001da1b8	ldp	x20, x19, [sp], #0x20
00000000001da1bc	ret
00000000001da1c0	mov	x19, x0
00000000001da1c4	mov	x0, x20
00000000001da1c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001da1cc	mov	x0, x19
00000000001da1d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGeometry::~CDGeometry()`

- **符号原名**：`__ZN10CDGeometryD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000001d9ba4	stp	x20, x19, [sp, #-0x20]!
00000000001d9ba8	stp	x29, x30, [sp, #0x10]
00000000001d9bac	add	x29, sp, #0x10
00000000001d9bb0	mov	x19, x0
00000000001d9bb4	adrp	x8, 1205 ; 0x68e000
00000000001d9bb8	add	x8, x8, #0x968
00000000001d9bbc	str	x8, [x0]
00000000001d9bc0	add	x8, x8, #0x468
00000000001d9bc4	str	x8, [x0, #0xf0]
00000000001d9bc8	bl	__ZNK8CDObject10InvalidateEv
00000000001d9bcc	adrp	x8, 1211 ; 0x694000
00000000001d9bd0	add	x8, x8, #0x5e8
00000000001d9bd4	add	x8, x8, #0x10
00000000001d9bd8	str	x8, [x19, #0xf0]
00000000001d9bdc	ldr	x0, [x19, #0x100]
00000000001d9be0	cbz	x0, 0x1d9bec
00000000001d9be4	str	x0, [x19, #0x108]
00000000001d9be8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d9bec	mov	x0, x19
00000000001d9bf0	ldp	x29, x30, [sp, #0x10]
00000000001d9bf4	ldp	x20, x19, [sp], #0x20
00000000001d9bf8	b	__ZN8CDObjectD2Ev
00000000001d9bfc	bl	___clang_call_terminate
```

### `CDGeometry::CanCopy() const`

- **符号原名**：`__ZNK10CDGeometry7CanCopyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001d9d64	stp	x20, x19, [sp, #-0x20]!
00000000001d9d68	stp	x29, x30, [sp, #0x10]
00000000001d9d6c	add	x29, sp, #0x10
00000000001d9d70	ldp	x20, x8, [x0, #0x100]
00000000001d9d74	cmp	x20, x8
00000000001d9d78	b.eq	0x1d9da8
00000000001d9d7c	mov	x19, x0
00000000001d9d80	ldr	x0, [x20]
00000000001d9d84	ldr	x8, [x0]
00000000001d9d88	ldr	x8, [x8, #0x120]
00000000001d9d8c	blr	x8
00000000001d9d90	tbz	w0, #0x0, 0x1d9dac
00000000001d9d94	add	x20, x20, #0x8
00000000001d9d98	ldr	x8, [x19, #0x108]
00000000001d9d9c	cmp	x20, x8
00000000001d9da0	b.ne	0x1d9d80
00000000001d9da4	b	0x1d9dac
00000000001d9da8	mov	w0, #0x1
00000000001d9dac	ldp	x29, x30, [sp, #0x10]
00000000001d9db0	ldp	x20, x19, [sp], #0x20
00000000001d9db4	ret
```

### `CDGeometry::ValidSetting(CDXDatumID) const`

- **符号原名**：`__ZNK10CDGeometry12ValidSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000001da140	mov	w0, #0x1
00000000001da144	sub	w8, w1, #0x805
00000000001da148	cmp	w8, #0x1b
00000000001da14c	b.hi	0x1da168
00000000001da150	lsl	w8, w0, w8
00000000001da154	mov	w9, #0x5
00000000001da158	movk	w9, #0xaa0, lsl #16
00000000001da15c	tst	w8, w9
00000000001da160	b.eq	0x1da168
00000000001da164	ret
00000000001da168	cmp	w1, #0x301
00000000001da16c	csel	w0, w0, wzr, eq
00000000001da170	ret
```

### `CDGeometry::CDGeometry(Page const*)`

- **符号原名**：`__ZN10CDGeometryC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000001d9b74	stp	x29, x30, [sp, #-0x10]!
00000000001d9b78	mov	x29, sp
00000000001d9b7c	bl	__ZN8CDObjectC2EP4Page
00000000001d9b80	stp	xzr, xzr, [x0, #0x108]
00000000001d9b84	adrp	x8, 1205 ; 0x68e000
00000000001d9b88	add	x8, x8, #0x968
00000000001d9b8c	stp	x0, xzr, [x0, #0xf8]
00000000001d9b90	str	x8, [x0]
00000000001d9b94	add	x8, x8, #0x468
00000000001d9b98	str	x8, [x0, #0xf0]
00000000001d9b9c	ldp	x29, x30, [sp], #0x10
00000000001d9ba0	ret
```

### `CDGeometry::SetColor(CDColor const&)`

- **符号原名**：`__ZN10CDGeometry8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000001dc13c	stp	x20, x19, [sp, #-0x20]!
00000000001dc140	stp	x29, x30, [sp, #0x10]
00000000001dc144	add	x29, sp, #0x10
00000000001dc148	mov	x19, x0
00000000001dc14c	bl	__ZN8CDObject8SetColorERK7CDColor
00000000001dc150	ldr	x8, [x19]
00000000001dc154	ldr	x1, [x8, #0xb0]
00000000001dc158	mov	x0, x19
00000000001dc15c	ldp	x29, x30, [sp, #0x10]
00000000001dc160	ldp	x20, x19, [sp], #0x20
00000000001dc164	br	x1
```

### `CDGeometry::GetChildHighlightObjects() const`

- **符号原名**：`__ZNK10CDGeometry24GetChildHighlightObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000001d9d48	stp	xzr, xzr, [x8]
00000000001d9d4c	str	xzr, [x8, #0x10]
00000000001d9d50	ldp	x1, x2, [x0, #0x100]
00000000001d9d54	sub	x9, x2, x1
00000000001d9d58	asr	x3, x9, #3
00000000001d9d5c	mov	x0, x8
00000000001d9d60	b	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
```


# 类反汇编规范：`CDXCurve`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXCurve::CDXCurve(int)` | 23 | Medium |
| `CDXCurve::CDXCurve(int)` | 23 | Medium |
| `CDXCurve::CDXCurve(CDXCurve const&)` | 58 | Complex |
| `CDXCurve::CDXCurve(CDXCurve const&)` | 1 | Trivial/Inline |
| `CDXCurve::~CDXCurve()` | 19 | Medium |
| `CDXCurve::~CDXCurve()` | 1 | Trivial/Inline |
| `CDXCurve::~CDXCurve()` | 5 | Medium |
| `CDXCurve::Clone() const` | 18 | Medium |
| `CDXCurve::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXCurve::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 137 | Complex |
| `CDXCurve::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 346 | Complex |
| `CDXCurve::WriteAttributesTo(CDXDataSink&) const` | 143 | Complex |
| `CDXCurve::XMLWriteAttributes(XMLDataSink&) const` | 88 | Complex |
| `CDXCurve::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXCurve::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8CDXCurve17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：346 行

```asm
00000000006eb858	sub	sp, sp, #0x1a0
00000000006eb85c	stp	x28, x27, [sp, #0x140]
00000000006eb860	stp	x26, x25, [sp, #0x150]
00000000006eb864	stp	x24, x23, [sp, #0x160]
00000000006eb868	stp	x22, x21, [sp, #0x170]
00000000006eb86c	stp	x20, x19, [sp, #0x180]
00000000006eb870	stp	x29, x30, [sp, #0x190]
00000000006eb874	add	x29, sp, #0x190
00000000006eb878	mov	x19, x0
00000000006eb87c	cmp	w1, #0xa22
00000000006eb880	b.le	0x6eba08
00000000006eb884	sub	w8, w1, #0xa2e
00000000006eb888	cmp	w8, #0xb
00000000006eb88c	b.hi	0x6eba74
00000000006eb890	adrp	x9, 639 ; 0x96a000
00000000006eb894	add	x9, x9, #0x446
00000000006eb898	adr	x10, #16
00000000006eb89c	ldrh	w11, [x9, x8, lsl #1]
00000000006eb8a0	add	x10, x10, x11, lsl #2
00000000006eb8a4	br	x10
00000000006eb8a8	add	x22, sp, #0x28
00000000006eb8ac	add	x0, sp, #0x28
00000000006eb8b0	mov	x1, x2
00000000006eb8b4	mov	w2, #0x8
00000000006eb8b8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006eb8bc	ldr	x8, [sp, #0x28]
00000000006eb8c0	ldur	x8, [x8, #-0x18]
00000000006eb8c4	add	x8, x22, x8
00000000006eb8c8	ldrb	w8, [x8, #0x20]
00000000006eb8cc	tbnz	w8, #0x1, 0x6ebb94
00000000006eb8d0	mov	x23, #0x5555555555555555
00000000006eb8d4	movk	x23, #0x1555, lsl #48
00000000006eb8d8	add	x20, x19, #0x170
00000000006eb8dc	add	x8, x19, #0x180
00000000006eb8e0	str	x8, [sp, #0x8]
00000000006eb8e4	mov	x24, #-0x5555555555555556
00000000006eb8e8	movk	x24, #0xaaab
00000000006eb8ec	mov	w26, #0xc
00000000006eb8f0	add	x0, sp, #0x28
00000000006eb8f4	add	x1, sp, #0x20
00000000006eb8f8	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000006eb8fc	add	x1, sp, #0x18
00000000006eb900	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000006eb904	add	x1, sp, #0x10
00000000006eb908	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000006eb90c	ldr	d0, [sp, #0x20]
00000000006eb910	fcvtzs	w27, d0, #0x10
00000000006eb914	ldr	d0, [sp, #0x18]
00000000006eb918	fcvtzs	w28, d0, #0x10
00000000006eb91c	ldr	d0, [sp, #0x10]
00000000006eb920	fcvtzs	w25, d0, #0x10
00000000006eb924	ldp	x9, x8, [x19, #0x178]
00000000006eb928	cmp	x9, x8
00000000006eb92c	b.hs	0x6eb944
00000000006eb930	stp	w27, w28, [x9]
00000000006eb934	str	w25, [x9, #0x8]
00000000006eb938	add	x8, x9, #0xc
00000000006eb93c	str	x8, [x19, #0x178]
00000000006eb940	b	0x6eb9f0
00000000006eb944	ldr	x10, [x20]
00000000006eb948	sub	x9, x9, x10
00000000006eb94c	asr	x9, x9, #2
00000000006eb950	mul	x21, x9, x24
00000000006eb954	add	x9, x21, #0x1
00000000006eb958	cmp	x9, x23
00000000006eb95c	b.hi	0x6ebd80
00000000006eb960	sub	x8, x8, x10
00000000006eb964	asr	x8, x8, #2
00000000006eb968	mul	x8, x8, x24
00000000006eb96c	lsl	x10, x8, #1
00000000006eb970	cmp	x10, x9
00000000006eb974	csel	x9, x10, x9, hi
00000000006eb978	mov	x10, #-0x5555555555555556
00000000006eb97c	movk	x10, #0xaaa, lsl #48
00000000006eb980	cmp	x8, x10
00000000006eb984	csel	x1, x9, x23, lo
00000000006eb988	cbz	x1, 0x6eb998
00000000006eb98c	ldr	x0, [sp, #0x8]
00000000006eb990	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI10CDXPoint3DEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000006eb994	b	0x6eb99c
00000000006eb998	mov	x0, #0x0
00000000006eb99c	madd	x9, x21, x26, x0
00000000006eb9a0	stp	w27, w28, [x9]
00000000006eb9a4	str	w25, [x9, #0x8]
00000000006eb9a8	ldp	x11, x8, [x19, #0x170]
00000000006eb9ac	mov	x10, x9
00000000006eb9b0	cmp	x8, x11
00000000006eb9b4	b.eq	0x6eb9d4
00000000006eb9b8	ldr	x12, [x8, #-0xc]!
00000000006eb9bc	ldr	w13, [x8, #0x8]
00000000006eb9c0	str	x12, [x10, #-0xc]!
00000000006eb9c4	str	w13, [x10, #0x8]
00000000006eb9c8	cmp	x8, x11
00000000006eb9cc	b.ne	0x6eb9b8
00000000006eb9d0	ldr	x8, [x20]
00000000006eb9d4	madd	x11, x1, x26, x0
00000000006eb9d8	add	x9, x9, #0xc
00000000006eb9dc	stp	x10, x9, [x19, #0x170]
00000000006eb9e0	str	x11, [x19, #0x180]
00000000006eb9e4	cbz	x8, 0x6eb9f0
00000000006eb9e8	mov	x0, x8
00000000006eb9ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eb9f0	ldr	x8, [sp, #0x28]
00000000006eb9f4	ldur	x8, [x8, #-0x18]
00000000006eb9f8	add	x8, x22, x8
00000000006eb9fc	ldrb	w8, [x8, #0x20]
00000000006eba00	tbz	w8, #0x1, 0x6eb8f0
00000000006eba04	b	0x6ebb94
00000000006eba08	cmp	w1, #0x303
00000000006eba0c	b.eq	0x6eba3c
00000000006eba10	cmp	w1, #0xa08
00000000006eba14	b.eq	0x6eba58
00000000006eba18	cmp	w1, #0xa20
00000000006eba1c	b.ne	0x6ebbf8
00000000006eba20	ldrsb	w8, [x2, #0x17]
00000000006eba24	ldr	x9, [x2]
00000000006eba28	cmp	w8, #0x0
00000000006eba2c	csel	x0, x9, x2, lt
00000000006eba30	bl	0x88943c ; symbol stub for: _atoi
00000000006eba34	strh	w0, [x19, #0x148]
00000000006eba38	b	0x6ebd58
00000000006eba3c	ldrsb	w8, [x2, #0x17]
00000000006eba40	ldr	x9, [x2]
00000000006eba44	cmp	w8, #0x0
00000000006eba48	csel	x0, x9, x2, lt
00000000006eba4c	bl	0x88943c ; symbol stub for: _atoi
00000000006eba50	strh	w0, [x19, #0x150]
00000000006eba54	b	0x6ebd58
00000000006eba58	ldrsb	w8, [x2, #0x17]
00000000006eba5c	ldr	x9, [x2]
00000000006eba60	cmp	w8, #0x0
00000000006eba64	csel	x0, x9, x2, lt
00000000006eba68	bl	0x88943c ; symbol stub for: _atoi
00000000006eba6c	strh	w0, [x19, #0x138]
00000000006eba70	b	0x6ebd58
00000000006eba74	cmp	w1, #0xa23
00000000006eba78	b.ne	0x6ebbf8
00000000006eba7c	add	x22, sp, #0x28
00000000006eba80	add	x0, sp, #0x28
00000000006eba84	mov	x1, x2
00000000006eba88	mov	w2, #0x8
00000000006eba8c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006eba90	ldr	x8, [sp, #0x28]
00000000006eba94	ldur	x8, [x8, #-0x18]
00000000006eba98	add	x8, x22, x8
00000000006eba9c	ldrb	w8, [x8, #0x20]
00000000006ebaa0	tbnz	w8, #0x1, 0x6ebb94
00000000006ebaa4	add	x20, x19, #0x158
00000000006ebaa8	add	x21, x19, #0x168
00000000006ebaac	mov	x23, #0x7ffffffffffffff8
00000000006ebab0	mov	x24, #0x1fffffffffffffff
00000000006ebab4	add	x0, sp, #0x28
00000000006ebab8	add	x1, sp, #0x20
00000000006ebabc	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000006ebac0	add	x1, sp, #0x18
00000000006ebac4	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000006ebac8	ldr	d0, [sp, #0x20]
00000000006ebacc	fcvtzs	w25, d0, #0x10
00000000006ebad0	ldr	d0, [sp, #0x18]
00000000006ebad4	fcvtzs	w26, d0, #0x10
00000000006ebad8	ldp	x8, x9, [x19, #0x160]
00000000006ebadc	cmp	x8, x9
00000000006ebae0	b.hs	0x6ebaf4
00000000006ebae4	bfi	x25, x26, #32, #32
00000000006ebae8	str	x25, [x8], #0x8
00000000006ebaec	str	x8, [x19, #0x160]
00000000006ebaf0	b	0x6ebb80
00000000006ebaf4	ldr	x10, [x20]
00000000006ebaf8	sub	x8, x8, x10
00000000006ebafc	asr	x27, x8, #3
00000000006ebb00	add	x8, x27, #0x1
00000000006ebb04	lsr	x11, x8, #61
00000000006ebb08	cbnz	x11, 0x6ebd8c
00000000006ebb0c	sub	x9, x9, x10
00000000006ebb10	asr	x10, x9, #2
00000000006ebb14	cmp	x10, x8
00000000006ebb18	csel	x8, x10, x8, hi
00000000006ebb1c	cmp	x9, x23
00000000006ebb20	csel	x1, x8, x24, lo
00000000006ebb24	cbz	x1, 0x6ebb34
00000000006ebb28	mov	x0, x21
00000000006ebb2c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI10CDXPoint2DEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000006ebb30	b	0x6ebb38
00000000006ebb34	mov	x0, #0x0
00000000006ebb38	add	x9, x0, x27, lsl #3
00000000006ebb3c	bfi	x25, x26, #32, #32
00000000006ebb40	mov	x10, x9
00000000006ebb44	str	x25, [x10], #0x8
00000000006ebb48	ldp	x11, x8, [x19, #0x158]
00000000006ebb4c	cmp	x8, x11
00000000006ebb50	b.eq	0x6ebb68
00000000006ebb54	ldr	x12, [x8, #-0x8]!
00000000006ebb58	str	x12, [x9, #-0x8]!
00000000006ebb5c	cmp	x8, x11
00000000006ebb60	b.ne	0x6ebb54
00000000006ebb64	ldr	x8, [x20]
00000000006ebb68	add	x11, x0, x1, lsl #3
00000000006ebb6c	stp	x9, x10, [x19, #0x158]
00000000006ebb70	str	x11, [x19, #0x168]
00000000006ebb74	cbz	x8, 0x6ebb80
00000000006ebb78	mov	x0, x8
00000000006ebb7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ebb80	ldr	x8, [sp, #0x28]
00000000006ebb84	ldur	x8, [x8, #-0x18]
00000000006ebb88	add	x8, x22, x8
00000000006ebb8c	ldrb	w8, [x8, #0x20]
00000000006ebb90	tbz	w8, #0x1, 0x6ebab4
00000000006ebb94	adrp	x20, 697 ; 0x9a4000
00000000006ebb98	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000006ebb9c	ldr	x8, [x20]
00000000006ebba0	str	x8, [sp, #0x28]
00000000006ebba4	ldr	x9, [x20, #0x18]
00000000006ebba8	ldur	x8, [x8, #-0x18]
00000000006ebbac	str	x9, [x22, x8]
00000000006ebbb0	add	x19, x22, #0x10
00000000006ebbb4	adrp	x8, 749 ; 0x9d8000
00000000006ebbb8	add	x8, x8, #0x750
00000000006ebbbc	add	x8, x8, #0x10
00000000006ebbc0	str	x8, [sp, #0x38]
00000000006ebbc4	ldrsb	w8, [sp, #0x8f]
00000000006ebbc8	tbz	w8, #0x1f, 0x6ebbd4
00000000006ebbcc	ldr	x0, [sp, #0x78]
00000000006ebbd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ebbd4	mov	x0, x19
00000000006ebbd8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006ebbdc	add	x1, x20, #0x8
00000000006ebbe0	add	x19, sp, #0x28
00000000006ebbe4	add	x0, sp, #0x28
00000000006ebbe8	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000006ebbec	add	x0, x19, #0x78
00000000006ebbf0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006ebbf4	b	0x6ebd58
00000000006ebbf8	mov	x0, x19
00000000006ebbfc	ldp	x29, x30, [sp, #0x190]
00000000006ebc00	ldp	x20, x19, [sp, #0x180]
00000000006ebc04	ldp	x22, x21, [sp, #0x170]
00000000006ebc08	ldp	x24, x23, [sp, #0x160]
00000000006ebc0c	ldp	x26, x25, [sp, #0x150]
00000000006ebc10	ldp	x28, x27, [sp, #0x140]
00000000006ebc14	add	sp, sp, #0x1a0
00000000006ebc18	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006ebc1c	ldrsb	w8, [x2, #0x17]
00000000006ebc20	tbnz	w8, #0x1f, 0x6ebcd8
00000000006ebc24	and	w8, w8, #0xff
00000000006ebc28	cmp	w8, #0x3
00000000006ebc2c	b.eq	0x6ebd30
00000000006ebc30	cmp	w8, #0x4
00000000006ebc34	b.eq	0x6ebd14
00000000006ebc38	b	0x6ebd28
00000000006ebc3c	adrp	x0, 757 ; 0x9e0000
; ... (truncated 96 instructions)
```

### `CDXCurve::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK8CDXCurve17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
00000000006ebdc0	stp	x24, x23, [sp, #-0x40]!
00000000006ebdc4	stp	x22, x21, [sp, #0x10]
00000000006ebdc8	stp	x20, x19, [sp, #0x20]
00000000006ebdcc	stp	x29, x30, [sp, #0x30]
00000000006ebdd0	add	x29, sp, #0x30
00000000006ebdd4	mov	x19, x1
00000000006ebdd8	mov	x20, x0
00000000006ebddc	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
00000000006ebde0	ldrh	w8, [x20, #0x138]
00000000006ebde4	cbz	w8, 0x6ebdf8
00000000006ebde8	sxth	w2, w8
00000000006ebdec	mov	x0, x19
00000000006ebdf0	mov	w1, #0xa08
00000000006ebdf4	bl	__ZN11CDXDataSink12PutAttributeEts
00000000006ebdf8	ldr	w8, [x20, #0x13c]
00000000006ebdfc	cbz	w8, 0x6ebe10
00000000006ebe00	sxth	w2, w8
00000000006ebe04	mov	x0, x19
00000000006ebe08	mov	w1, #0xa2f
00000000006ebe0c	bl	__ZN11CDXDataSink12PutAttributeEts
00000000006ebe10	ldr	w8, [x20, #0x140]
00000000006ebe14	cmp	w8, #0x2
00000000006ebe18	b.lo	0x6ebe2c
00000000006ebe1c	sxth	w2, w8
00000000006ebe20	mov	x0, x19
00000000006ebe24	mov	w1, #0xa35
00000000006ebe28	bl	__ZN11CDXDataSink12PutAttributeEts
00000000006ebe2c	ldr	w8, [x20, #0x144]
00000000006ebe30	cmp	w8, #0x2
00000000006ebe34	b.lo	0x6ebe48
00000000006ebe38	sxth	w2, w8
00000000006ebe3c	mov	x0, x19
00000000006ebe40	mov	w1, #0xa36
00000000006ebe44	bl	__ZN11CDXDataSink12PutAttributeEts
00000000006ebe48	ldrh	w8, [x20, #0x148]
00000000006ebe4c	cbz	w8, 0x6ebe60
00000000006ebe50	sxth	w2, w8
00000000006ebe54	mov	x0, x19
00000000006ebe58	mov	w1, #0xa20
00000000006ebe5c	bl	__ZN11CDXDataSink12PutAttributeEts
00000000006ebe60	ldrh	w8, [x20, #0x14a]
00000000006ebe64	cbz	w8, 0x6ebe78
00000000006ebe68	sxth	w2, w8
00000000006ebe6c	mov	x0, x19
00000000006ebe70	mov	w1, #0xa30
00000000006ebe74	bl	__ZN11CDXDataSink12PutAttributeEts
00000000006ebe78	ldrh	w8, [x20, #0x14c]
00000000006ebe7c	cbz	w8, 0x6ebe90
00000000006ebe80	sxth	w2, w8
00000000006ebe84	mov	x0, x19
00000000006ebe88	mov	w1, #0xa31
00000000006ebe8c	bl	__ZN11CDXDataSink12PutAttributeEts
00000000006ebe90	ldrh	w8, [x20, #0x14e]
00000000006ebe94	cbz	w8, 0x6ebea8
00000000006ebe98	sxth	w2, w8
00000000006ebe9c	mov	x0, x19
00000000006ebea0	mov	w1, #0xa38
00000000006ebea4	bl	__ZN11CDXDataSink12PutAttributeEts
00000000006ebea8	ldrh	w8, [x20, #0x150]
00000000006ebeac	cmp	w8, #0x3e8
00000000006ebeb0	b.eq	0x6ebec4
00000000006ebeb4	sxth	w2, w8
00000000006ebeb8	mov	x0, x19
00000000006ebebc	mov	w1, #0x303
00000000006ebec0	bl	__ZN11CDXDataSink12PutAttributeEts
00000000006ebec4	ldrb	w8, [x20, #0x152]
00000000006ebec8	cbz	w8, 0x6ebee4
00000000006ebecc	mov	x0, x19
00000000006ebed0	mov	w1, #0xa39
00000000006ebed4	bl	__ZN11CDXDataSink3PutEt
00000000006ebed8	mov	x0, x19
00000000006ebedc	mov	w1, #0x0
00000000006ebee0	bl	__ZN11CDXDataSink3PutEt
00000000006ebee4	ldp	x8, x9, [x20, #0x158]
00000000006ebee8	cmp	x8, x9
00000000006ebeec	b.eq	0x6ebf68
00000000006ebef0	mov	x0, x19
00000000006ebef4	mov	w1, #0xa23
00000000006ebef8	bl	__ZN11CDXDataSink3PutEt
00000000006ebefc	ldr	w8, [x20, #0x160]
00000000006ebf00	ldr	w9, [x20, #0x158]
00000000006ebf04	sub	w8, w8, w9
00000000006ebf08	orr	w8, w8, #0x2
00000000006ebf0c	mov	w9, #0xfffa
00000000006ebf10	and	w1, w8, w9
00000000006ebf14	mov	x0, x19
00000000006ebf18	bl	__ZN11CDXDataSink3PutEt
00000000006ebf1c	ldr	w8, [x20, #0x160]
00000000006ebf20	ldr	w9, [x20, #0x158]
00000000006ebf24	sub	w8, w8, w9
00000000006ebf28	ubfx	w1, w8, #3, #16
00000000006ebf2c	mov	x0, x19
00000000006ebf30	bl	__ZN11CDXDataSink3PutEt
00000000006ebf34	ldp	x22, x21, [x20, #0x158]
00000000006ebf38	cmp	x22, x21
00000000006ebf3c	b.eq	0x6ebf68
00000000006ebf40	add	x23, x22, #0x8
00000000006ebf44	ldr	w1, [x22, #0x4]
00000000006ebf48	mov	x0, x19
00000000006ebf4c	bl	__ZN11CDXDataSink3PutEj
00000000006ebf50	ldr	w1, [x22]
00000000006ebf54	mov	x0, x19
00000000006ebf58	bl	__ZN11CDXDataSink3PutEj
00000000006ebf5c	mov	x22, x23
00000000006ebf60	cmp	x23, x21
00000000006ebf64	b.ne	0x6ebf40
00000000006ebf68	ldp	x8, x9, [x20, #0x170]
00000000006ebf6c	cmp	x8, x9
00000000006ebf70	b.eq	0x6ebfe8
00000000006ebf74	mov	x0, x19
00000000006ebf78	mov	w1, #0xa2e
00000000006ebf7c	bl	__ZN11CDXDataSink3PutEt
00000000006ebf80	ldr	w8, [x20, #0x178]
00000000006ebf84	ldr	w9, [x20, #0x170]
00000000006ebf88	sub	w8, w8, w9
00000000006ebf8c	orr	w8, w8, #0x2
00000000006ebf90	and	w1, w8, #0xfffe
00000000006ebf94	mov	x0, x19
00000000006ebf98	bl	__ZN11CDXDataSink3PutEt
00000000006ebf9c	ldr	w8, [x20, #0x178]
00000000006ebfa0	ldr	w9, [x20, #0x170]
00000000006ebfa4	sub	w8, w8, w9
00000000006ebfa8	lsr	w8, w8, #2
00000000006ebfac	mov	w9, #0xaaab
00000000006ebfb0	movk	w9, #0xaaaa, lsl #16
00000000006ebfb4	mul	w8, w8, w9
00000000006ebfb8	and	w1, w8, #0xffff
00000000006ebfbc	mov	x0, x19
00000000006ebfc0	bl	__ZN11CDXDataSink3PutEt
00000000006ebfc4	ldp	x1, x20, [x20, #0x170]
00000000006ebfc8	cmp	x1, x20
00000000006ebfcc	b.eq	0x6ebfe8
00000000006ebfd0	add	x21, x1, #0xc
00000000006ebfd4	mov	x0, x19
00000000006ebfd8	bl	__ZN11CDXDataSink3PutERK10CDXPoint3D
00000000006ebfdc	mov	x1, x21
00000000006ebfe0	cmp	x21, x20
00000000006ebfe4	b.ne	0x6ebfd0
00000000006ebfe8	ldp	x29, x30, [sp, #0x30]
00000000006ebfec	ldp	x20, x19, [sp, #0x20]
00000000006ebff0	ldp	x22, x21, [sp, #0x10]
00000000006ebff4	ldp	x24, x23, [sp], #0x40
00000000006ebff8	ret
```

### `CDXCurve::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN8CDXCurve14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
00000000006eb55c	stp	x22, x21, [sp, #-0x30]!
00000000006eb560	stp	x20, x19, [sp, #0x10]
00000000006eb564	stp	x29, x30, [sp, #0x20]
00000000006eb568	add	x29, sp, #0x20
00000000006eb56c	mov	x21, x3
00000000006eb570	mov	x20, x1
00000000006eb574	mov	x19, x0
00000000006eb578	cmp	w2, #0xa22
00000000006eb57c	b.le	0x6eb5e0
00000000006eb580	sub	w8, w2, #0xa2e
00000000006eb584	cmp	w8, #0xb
00000000006eb588	b.hi	0x6eb634
00000000006eb58c	adrp	x9, 639 ; 0x96a000
00000000006eb590	add	x9, x9, #0x43a
00000000006eb594	adr	x10, #16
00000000006eb598	ldrb	w11, [x9, x8]
00000000006eb59c	add	x10, x10, x11, lsl #2
00000000006eb5a0	br	x10
00000000006eb5a4	mov	x0, x20
00000000006eb5a8	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000006eb5ac	ubfiz	x8, x0, #1, #32
00000000006eb5b0	add	x8, x8, w0, uxtw
00000000006eb5b4	mov	w9, #0x2
00000000006eb5b8	bfi	x9, x8, #2, #18
00000000006eb5bc	cmp	x9, x21
00000000006eb5c0	b.ne	0x6eb71c
00000000006eb5c4	mov	w1, w0
00000000006eb5c8	add	x0, x19, #0x170
00000000006eb5cc	mov	x2, x20
00000000006eb5d0	ldp	x29, x30, [sp, #0x20]
00000000006eb5d4	ldp	x20, x19, [sp, #0x10]
00000000006eb5d8	ldp	x22, x21, [sp], #0x30
00000000006eb5dc	b	__Z12CDXReadItemsINSt3__16vectorI10CDXPoint3DNS0_9allocatorIS2_EEEEEvRT_mR13CDXDataSource
00000000006eb5e0	cmp	w2, #0x303
00000000006eb5e4	b.eq	0x6eb60c
00000000006eb5e8	cmp	w2, #0xa08
00000000006eb5ec	b.eq	0x6eb620
00000000006eb5f0	cmp	w2, #0xa20
00000000006eb5f4	b.ne	0x6eb670
00000000006eb5f8	mov	x0, x20
00000000006eb5fc	mov	x1, x21
00000000006eb600	bl	__ZN13CDXDataSource7GetUINTEm
00000000006eb604	strh	w0, [x19, #0x148]
00000000006eb608	b	0x6eb70c
00000000006eb60c	mov	x0, x20
00000000006eb610	mov	x1, x21
00000000006eb614	bl	__ZN13CDXDataSource7GetUINTEm
00000000006eb618	strh	w0, [x19, #0x150]
00000000006eb61c	b	0x6eb70c
00000000006eb620	mov	x0, x20
00000000006eb624	mov	x1, x21
00000000006eb628	bl	__ZN13CDXDataSource7GetUINTEm
00000000006eb62c	strh	w0, [x19, #0x138]
00000000006eb630	b	0x6eb70c
00000000006eb634	cmp	w2, #0xa23
00000000006eb638	b.ne	0x6eb670
00000000006eb63c	mov	x0, x20
00000000006eb640	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000006eb644	mov	w1, w0
00000000006eb648	mov	w8, #0x2
00000000006eb64c	bfi	x8, x1, #3, #16
00000000006eb650	cmp	x8, x21
00000000006eb654	b.ne	0x6eb738
00000000006eb658	add	x0, x19, #0x158
00000000006eb65c	mov	x2, x20
00000000006eb660	ldp	x29, x30, [sp, #0x20]
00000000006eb664	ldp	x20, x19, [sp, #0x10]
00000000006eb668	ldp	x22, x21, [sp], #0x30
00000000006eb66c	b	__Z12CDXReadItemsINSt3__16vectorI10CDXPoint2DNS0_9allocatorIS2_EEEEEvRT_mR13CDXDataSource
00000000006eb670	mov	x0, x19
00000000006eb674	mov	x1, x20
00000000006eb678	mov	x3, x21
00000000006eb67c	ldp	x29, x30, [sp, #0x20]
00000000006eb680	ldp	x20, x19, [sp, #0x10]
00000000006eb684	ldp	x22, x21, [sp], #0x30
00000000006eb688	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
00000000006eb68c	mov	w8, #0x1
00000000006eb690	strb	w8, [x19, #0x152]
00000000006eb694	b	0x6eb70c
00000000006eb698	mov	x0, x20
00000000006eb69c	mov	x1, x21
00000000006eb6a0	bl	__ZN13CDXDataSource7GetUINTEm
00000000006eb6a4	str	w0, [x19, #0x13c]
00000000006eb6a8	b	0x6eb70c
00000000006eb6ac	mov	x0, x20
00000000006eb6b0	mov	x1, x21
00000000006eb6b4	bl	__ZN13CDXDataSource7GetUINTEm
00000000006eb6b8	strh	w0, [x19, #0x14a]
00000000006eb6bc	b	0x6eb70c
00000000006eb6c0	mov	x0, x20
00000000006eb6c4	mov	x1, x21
00000000006eb6c8	bl	__ZN13CDXDataSource7GetUINTEm
00000000006eb6cc	strh	w0, [x19, #0x14c]
00000000006eb6d0	b	0x6eb70c
00000000006eb6d4	mov	x0, x20
00000000006eb6d8	mov	x1, x21
00000000006eb6dc	bl	__ZN13CDXDataSource7GetUINTEm
00000000006eb6e0	str	w0, [x19, #0x140]
00000000006eb6e4	b	0x6eb70c
00000000006eb6e8	mov	x0, x20
00000000006eb6ec	mov	x1, x21
00000000006eb6f0	bl	__ZN13CDXDataSource7GetUINTEm
00000000006eb6f4	str	w0, [x19, #0x144]
00000000006eb6f8	b	0x6eb70c
00000000006eb6fc	mov	x0, x20
00000000006eb700	mov	x1, x21
00000000006eb704	bl	__ZN13CDXDataSource7GetUINTEm
00000000006eb708	strh	w0, [x19, #0x14e]
00000000006eb70c	ldp	x29, x30, [sp, #0x20]
00000000006eb710	ldp	x20, x19, [sp, #0x10]
00000000006eb714	ldp	x22, x21, [sp], #0x30
00000000006eb718	ret
00000000006eb71c	mov	w0, #0x10
00000000006eb720	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006eb724	mov	x19, x0
00000000006eb728	adrp	x1, 612 ; 0x94f000
00000000006eb72c	add	x1, x1, #0x605 ; literal pool for: "Incorrect size for Curve_Points3D"
00000000006eb730	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000006eb734	b	0x6eb750
00000000006eb738	mov	w0, #0x10
00000000006eb73c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006eb740	mov	x19, x0
00000000006eb744	adrp	x1, 612 ; 0x94f000
00000000006eb748	add	x1, x1, #0x5e5 ; literal pool for: "Incorrect size for Curve_Points"
00000000006eb74c	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000006eb750	adrp	x1, 697 ; 0x9a4000
00000000006eb754	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000006eb758	adrp	x2, 697 ; 0x9a4000
00000000006eb75c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000006eb760	mov	x0, x19
00000000006eb764	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006eb768	b	0x6eb76c
00000000006eb76c	mov	x20, x0
00000000006eb770	mov	x0, x19
00000000006eb774	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006eb778	mov	x0, x20
00000000006eb77c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXCurve::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK8CDXCurve18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000006ebffc	stp	x20, x19, [sp, #-0x20]!
00000000006ec000	stp	x29, x30, [sp, #0x10]
00000000006ec004	add	x29, sp, #0x10
00000000006ec008	mov	x19, x1
00000000006ec00c	mov	x20, x0
00000000006ec010	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
00000000006ec014	ldrh	w8, [x20, #0x138]
00000000006ec018	cbz	w8, 0x6ec02c
00000000006ec01c	add	x2, x20, #0x138
00000000006ec020	mov	x0, x19
00000000006ec024	mov	w1, #0xa08
00000000006ec028	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
00000000006ec02c	ldr	w8, [x20, #0x140]
00000000006ec030	cmp	w8, #0x2
00000000006ec034	b.lo	0x6ec048
00000000006ec038	add	x2, x20, #0x140
00000000006ec03c	mov	x0, x19
00000000006ec040	mov	w1, #0xa35
00000000006ec044	bl	__Z17CDXMLPutAttributeI20CDXArrowHeadPositionEvR11XMLDataSinktRKT_
00000000006ec048	ldr	w8, [x20, #0x144]
00000000006ec04c	cmp	w8, #0x2
00000000006ec050	b.lo	0x6ec064
00000000006ec054	add	x2, x20, #0x144
00000000006ec058	mov	x0, x19
00000000006ec05c	mov	w1, #0xa36
00000000006ec060	bl	__Z17CDXMLPutAttributeI20CDXArrowHeadPositionEvR11XMLDataSinktRKT_
00000000006ec064	ldr	w8, [x20, #0x13c]
00000000006ec068	cbz	w8, 0x6ec07c
00000000006ec06c	add	x2, x20, #0x13c
00000000006ec070	mov	x0, x19
00000000006ec074	mov	w1, #0xa2f
00000000006ec078	bl	__Z17CDXMLPutAttributeI16CDXArrowHeadTypeEvR11XMLDataSinktRKT_
00000000006ec07c	ldrh	w8, [x20, #0x148]
00000000006ec080	cbz	w8, 0x6ec094
00000000006ec084	add	x2, x20, #0x148
00000000006ec088	mov	x0, x19
00000000006ec08c	mov	w1, #0xa20
00000000006ec090	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
00000000006ec094	ldrh	w8, [x20, #0x14a]
00000000006ec098	cbz	w8, 0x6ec0ac
00000000006ec09c	add	x2, x20, #0x14a
00000000006ec0a0	mov	x0, x19
00000000006ec0a4	mov	w1, #0xa30
00000000006ec0a8	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
00000000006ec0ac	ldrh	w8, [x20, #0x14c]
00000000006ec0b0	cbz	w8, 0x6ec0c4
00000000006ec0b4	add	x2, x20, #0x14c
00000000006ec0b8	mov	x0, x19
00000000006ec0bc	mov	w1, #0xa31
00000000006ec0c0	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
00000000006ec0c4	ldrh	w8, [x20, #0x14e]
00000000006ec0c8	cbz	w8, 0x6ec0dc
00000000006ec0cc	add	x2, x20, #0x14e
00000000006ec0d0	mov	x0, x19
00000000006ec0d4	mov	w1, #0xa38
00000000006ec0d8	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
00000000006ec0dc	ldrh	w8, [x20, #0x150]
00000000006ec0e0	cmp	w8, #0x3e8
00000000006ec0e4	b.eq	0x6ec0f8
00000000006ec0e8	add	x2, x20, #0x150
00000000006ec0ec	mov	x0, x19
00000000006ec0f0	mov	w1, #0x303
00000000006ec0f4	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
00000000006ec0f8	ldrb	w8, [x20, #0x152]
00000000006ec0fc	cbz	w8, 0x6ec110
00000000006ec100	mov	x0, x19
00000000006ec104	mov	w1, #0xa39
00000000006ec108	mov	w2, #0x1
00000000006ec10c	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
00000000006ec110	ldp	x8, x9, [x20, #0x158]
00000000006ec114	cmp	x8, x9
00000000006ec118	b.eq	0x6ec12c
00000000006ec11c	add	x2, x20, #0x158
00000000006ec120	mov	x0, x19
00000000006ec124	mov	w1, #0xa23
00000000006ec128	bl	__Z17CDXMLPutAttributeINSt3__16vectorI10CDXPoint2DNS0_9allocatorIS2_EEEEEvR11XMLDataSinktRKT_
00000000006ec12c	ldp	x8, x9, [x20, #0x170]
00000000006ec130	cmp	x8, x9
00000000006ec134	b.eq	0x6ec150
00000000006ec138	add	x2, x20, #0x170
00000000006ec13c	mov	x0, x19
00000000006ec140	mov	w1, #0xa2e
00000000006ec144	ldp	x29, x30, [sp, #0x10]
00000000006ec148	ldp	x20, x19, [sp], #0x20
00000000006ec14c	b	__Z17CDXMLPutAttributeINSt3__16vectorI10CDXPoint3DNS0_9allocatorIS2_EEEEEvR11XMLDataSinktRKT_
00000000006ec150	ldp	x29, x30, [sp, #0x10]
00000000006ec154	ldp	x20, x19, [sp], #0x20
00000000006ec158	ret
```

### `CDXCurve::CDXCurve(CDXCurve const&)`

- **符号原名**：`__ZN8CDXCurveC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000006eb3b4	stp	x22, x21, [sp, #-0x30]!
00000000006eb3b8	stp	x20, x19, [sp, #0x10]
00000000006eb3bc	stp	x29, x30, [sp, #0x20]
00000000006eb3c0	add	x29, sp, #0x20
00000000006eb3c4	mov	x20, x1
00000000006eb3c8	mov	x19, x0
00000000006eb3cc	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000006eb3d0	adrp	x8, 747 ; 0x9d6000
00000000006eb3d4	add	x8, x8, #0x8d8
00000000006eb3d8	str	x8, [x0]
00000000006eb3dc	ldrh	w8, [x20, #0x138]
00000000006eb3e0	strh	w8, [x0, #0x138]
00000000006eb3e4	add	x8, x0, #0x13c
00000000006eb3e8	add	x9, x20, #0x13c
00000000006eb3ec	ldr	d0, [x9]
00000000006eb3f0	str	d0, [x8]
00000000006eb3f4	ldr	w8, [x20, #0x144]
00000000006eb3f8	str	w8, [x0, #0x144]
00000000006eb3fc	ldr	d0, [x20, #0x148]
00000000006eb400	str	d0, [x0, #0x148]
00000000006eb404	ldrh	w8, [x20, #0x150]
00000000006eb408	strh	w8, [x0, #0x150]
00000000006eb40c	ldrb	w8, [x20, #0x152]
00000000006eb410	strb	w8, [x0, #0x152]
00000000006eb414	add	x21, x0, #0x158
00000000006eb418	stp	xzr, xzr, [x0, #0x160]
00000000006eb41c	str	xzr, [x0, #0x158]
00000000006eb420	ldp	x1, x2, [x20, #0x158]
00000000006eb424	sub	x8, x2, x1
00000000006eb428	asr	x3, x8, #3
00000000006eb42c	mov	x0, x21
00000000006eb430	bl	__ZNSt3__16vectorI10CDXPoint2DNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000006eb434	add	x0, x19, #0x170
00000000006eb438	stp	xzr, xzr, [x19, #0x178]
00000000006eb43c	str	xzr, [x19, #0x170]
00000000006eb440	ldp	x1, x2, [x20, #0x170]
00000000006eb444	sub	x8, x2, x1
00000000006eb448	asr	x8, x8, #2
00000000006eb44c	mov	x9, #-0x5555555555555556
00000000006eb450	movk	x9, #0xaaab
00000000006eb454	mul	x3, x8, x9
00000000006eb458	bl	__ZNSt3__16vectorI10CDXPoint3DNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000006eb45c	mov	x0, x19
00000000006eb460	ldp	x29, x30, [sp, #0x20]
00000000006eb464	ldp	x20, x19, [sp, #0x10]
00000000006eb468	ldp	x22, x21, [sp], #0x30
00000000006eb46c	ret
00000000006eb470	mov	x20, x0
00000000006eb474	ldr	x0, [x21]
00000000006eb478	cbz	x0, 0x6eb48c
00000000006eb47c	str	x0, [x19, #0x160]
00000000006eb480	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eb484	b	0x6eb48c
00000000006eb488	mov	x20, x0
00000000006eb48c	mov	x0, x19
00000000006eb490	bl	__ZN16CDXGraphicObjectD2Ev
00000000006eb494	mov	x0, x20
00000000006eb498	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXCurve::CDXCurve(int)`

- **符号原名**：`__ZN8CDXCurveC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006eb2fc	stp	x29, x30, [sp, #-0x10]!
00000000006eb300	mov	x29, sp
00000000006eb304	mov	x2, x1
00000000006eb308	mov	w1, #0x8008
00000000006eb30c	bl	__ZN16CDXGraphicObjectC2Eti
00000000006eb310	adrp	x8, 747 ; 0x9d6000
00000000006eb314	add	x8, x8, #0x8d8
00000000006eb318	str	x8, [x0]
00000000006eb31c	strh	wzr, [x0, #0x138]
00000000006eb320	add	x8, x0, #0x13c
00000000006eb324	add	x9, x0, #0x144
00000000006eb328	str	xzr, [x9]
00000000006eb32c	str	xzr, [x8]
00000000006eb330	str	wzr, [x0, #0x14c]
00000000006eb334	mov	w8, #0x3e8
00000000006eb338	strh	w8, [x0, #0x150]
00000000006eb33c	strb	wzr, [x0, #0x152]
00000000006eb340	add	x8, x0, #0x158
00000000006eb344	movi.2d	v0, #0000000000000000
00000000006eb348	stp	q0, q0, [x8]
00000000006eb34c	str	q0, [x8, #0x20]
00000000006eb350	ldp	x29, x30, [sp], #0x10
00000000006eb354	ret
```

### `CDXCurve::CDXCurve(int)`

- **符号原名**：`__ZN8CDXCurveC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006eb358	stp	x29, x30, [sp, #-0x10]!
00000000006eb35c	mov	x29, sp
00000000006eb360	mov	x2, x1
00000000006eb364	mov	w1, #0x8008
00000000006eb368	bl	__ZN16CDXGraphicObjectC2Eti
00000000006eb36c	adrp	x8, 747 ; 0x9d6000
00000000006eb370	add	x8, x8, #0x8d8
00000000006eb374	str	x8, [x0]
00000000006eb378	strh	wzr, [x0, #0x138]
00000000006eb37c	add	x8, x0, #0x13c
00000000006eb380	add	x9, x0, #0x144
00000000006eb384	str	xzr, [x9]
00000000006eb388	str	xzr, [x8]
00000000006eb38c	str	wzr, [x0, #0x14c]
00000000006eb390	mov	w8, #0x3e8
00000000006eb394	strh	w8, [x0, #0x150]
00000000006eb398	strb	wzr, [x0, #0x152]
00000000006eb39c	add	x8, x0, #0x158
00000000006eb3a0	movi.2d	v0, #0000000000000000
00000000006eb3a4	stp	q0, q0, [x8]
00000000006eb3a8	str	q0, [x8, #0x20]
00000000006eb3ac	ldp	x29, x30, [sp], #0x10
00000000006eb3b0	ret
```

### `CDXCurve::~CDXCurve()`

- **符号原名**：`__ZN8CDXCurveD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006eb4a0	stp	x20, x19, [sp, #-0x20]!
00000000006eb4a4	stp	x29, x30, [sp, #0x10]
00000000006eb4a8	add	x29, sp, #0x10
00000000006eb4ac	mov	x19, x0
00000000006eb4b0	adrp	x8, 747 ; 0x9d6000
00000000006eb4b4	add	x8, x8, #0x8d8
00000000006eb4b8	str	x8, [x0]
00000000006eb4bc	ldr	x0, [x0, #0x170]
00000000006eb4c0	cbz	x0, 0x6eb4cc
00000000006eb4c4	str	x0, [x19, #0x178]
00000000006eb4c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eb4cc	ldr	x0, [x19, #0x158]
00000000006eb4d0	cbz	x0, 0x6eb4dc
00000000006eb4d4	str	x0, [x19, #0x160]
00000000006eb4d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eb4dc	mov	x0, x19
00000000006eb4e0	ldp	x29, x30, [sp, #0x10]
00000000006eb4e4	ldp	x20, x19, [sp], #0x20
00000000006eb4e8	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXCurve::Clone() const`

- **符号原名**：`__ZNK8CDXCurve5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006eb504	stp	x20, x19, [sp, #-0x20]!
00000000006eb508	stp	x29, x30, [sp, #0x10]
00000000006eb50c	add	x29, sp, #0x10
00000000006eb510	mov	x20, x0
00000000006eb514	mov	w0, #0x188
00000000006eb518	bl	0x889298 ; symbol stub for: __Znwm
00000000006eb51c	mov	x19, x0
00000000006eb520	mov	x1, x20
00000000006eb524	bl	__ZN8CDXCurveC2ERKS_
00000000006eb528	mov	x0, x19
00000000006eb52c	ldp	x29, x30, [sp, #0x10]
00000000006eb530	ldp	x20, x19, [sp], #0x20
00000000006eb534	ret
00000000006eb538	mov	x20, x0
00000000006eb53c	mov	x0, x19
00000000006eb540	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eb544	mov	x0, x20
00000000006eb548	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXCurve::~CDXCurve()`

- **符号原名**：`__ZN8CDXCurveD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006eb4f0	stp	x29, x30, [sp, #-0x10]!
00000000006eb4f4	mov	x29, sp
00000000006eb4f8	bl	__ZN8CDXCurveD2Ev
00000000006eb4fc	ldp	x29, x30, [sp], #0x10
00000000006eb500	b	0x889280 ; symbol stub for: __ZdlPv
```


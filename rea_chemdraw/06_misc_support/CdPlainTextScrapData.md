# 类反汇编规范：`CdPlainTextScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdPlainTextScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |
| `CdPlainTextScrapData::GetFromClipboard()` | 20 | Medium |
| `CdPlainTextScrapData::CopyFromDocument(CdSelection const&)` | 20 | Medium |
| `CdPlainTextScrapData::GetCopySourceTextObject(CdSelection const&) const` | 18 | Medium |
| `CdPlainTextScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 74 | Complex |
| `CdPlainTextScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const` | 133 | Complex |
| `CdPlainTextScrapData::PasteInDocument(Page*, PastePreference) const` | 55 | Complex |
| `CdPlainTextScrapData::PasteAsChemicalData(Page&) const` | 16 | Medium |
| `CdPlainTextScrapData::PasteAsTextData(Page&) const` | 65 | Complex |
| `CdPlainTextScrapData::PasteAsChemicalDataWithSupportedMIMETypes(Page&) const` | 169 | Complex |
| `CdPlainTextScrapData::PasteAsHELMString(Page&) const` | 52 | Complex |
| `CdPlainTextScrapData::GetSupportedMIMETypes() const` | 400 | Complex |
| `CdPlainTextScrapData::PasteIntoPageWithCDX(Page&, CDXDocument const&, bool) const` | 170 | Complex |
| `CdPlainTextScrapData::~CdPlainTextScrapData()` | 1 | Trivial/Inline |
| `CdPlainTextScrapData::~CdPlainTextScrapData()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdPlainTextScrapData::GetSupportedMIMETypes() const`

- **符号原名**：`__ZNK20CdPlainTextScrapData21GetSupportedMIMETypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：400 行

```asm
00000000002cbad4	sub	sp, sp, #0x80
00000000002cbad8	stp	x24, x23, [sp, #0x40]
00000000002cbadc	stp	x22, x21, [sp, #0x50]
00000000002cbae0	stp	x20, x19, [sp, #0x60]
00000000002cbae4	stp	x29, x30, [sp, #0x70]
00000000002cbae8	add	x29, sp, #0x70
00000000002cbaec	mov	x19, x8
00000000002cbaf0	stp	xzr, xzr, [x8]
00000000002cbaf4	str	xzr, [x8, #0x10]
00000000002cbaf8	adrp	x1, 842 ; 0x615000
00000000002cbafc	add	x1, x1, #0xd3d ; literal pool for: "chemical/x-cdxml"
00000000002cbb00	mov	x0, sp
00000000002cbb04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cbb08	add	x20, x19, #0x10
00000000002cbb0c	str	x20, [sp, #0x38]
00000000002cbb10	mov	x0, x20
00000000002cbb14	mov	w1, #0x1
00000000002cbb18	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000002cbb1c	stp	x0, x0, [sp, #0x18]
00000000002cbb20	mov	w8, #0x18
00000000002cbb24	madd	x8, x1, x8, x0
00000000002cbb28	str	x8, [sp, #0x30]
00000000002cbb2c	ldr	q0, [sp]
00000000002cbb30	ldr	x8, [sp, #0x10]
00000000002cbb34	str	x8, [x0, #0x10]
00000000002cbb38	str	q0, [x0]
00000000002cbb3c	stp	xzr, xzr, [sp, #0x8]
00000000002cbb40	str	xzr, [sp]
00000000002cbb44	add	x8, x0, #0x18
00000000002cbb48	str	x8, [sp, #0x28]
00000000002cbb4c	add	x1, sp, #0x18
00000000002cbb50	mov	x0, x19
00000000002cbb54	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000002cbb58	add	x0, sp, #0x18
00000000002cbb5c	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000002cbb60	ldrsb	w8, [sp, #0x17]
00000000002cbb64	tbz	w8, #0x1f, 0x2cbb70
00000000002cbb68	ldr	x0, [sp]
00000000002cbb6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cbb70	adrp	x1, 842 ; 0x615000
00000000002cbb74	add	x1, x1, #0x6c ; literal pool for: "text/xml"
00000000002cbb78	mov	x0, sp
00000000002cbb7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cbb80	mov	x21, #-0x5555555555555556
00000000002cbb84	movk	x21, #0xaaa, lsl #48
00000000002cbb88	mov	x22, #0x5555555555555555
00000000002cbb8c	movk	x22, #0x555, lsl #48
00000000002cbb90	ldp	x9, x8, [x19, #0x8]
00000000002cbb94	cmp	x9, x8
00000000002cbb98	b.hs	0x2cbbb8
00000000002cbb9c	ldr	q0, [sp]
00000000002cbba0	ldr	x8, [sp, #0x10]
00000000002cbba4	str	x8, [x9, #0x10]
00000000002cbba8	str	q0, [x9]
00000000002cbbac	add	x8, x9, #0x18
00000000002cbbb0	str	x8, [x19, #0x8]
00000000002cbbb4	b	0x2cbc6c
00000000002cbbb8	ldr	x10, [x19]
00000000002cbbbc	sub	x9, x9, x10
00000000002cbbc0	asr	x9, x9, #3
00000000002cbbc4	mov	x11, #-0x5555555555555556
00000000002cbbc8	movk	x11, #0xaaab
00000000002cbbcc	mul	x23, x9, x11
00000000002cbbd0	add	x9, x23, #0x1
00000000002cbbd4	cmp	x9, x21
00000000002cbbd8	b.hi	0x2cc058
00000000002cbbdc	sub	x8, x8, x10
00000000002cbbe0	asr	x8, x8, #3
00000000002cbbe4	mul	x8, x8, x11
00000000002cbbe8	lsl	x10, x8, #1
00000000002cbbec	cmp	x10, x9
00000000002cbbf0	csel	x9, x10, x9, hi
00000000002cbbf4	cmp	x8, x22
00000000002cbbf8	csel	x1, x9, x21, lo
00000000002cbbfc	str	x20, [sp, #0x38]
00000000002cbc00	cbz	x1, 0x2cbc10
00000000002cbc04	mov	x0, x20
00000000002cbc08	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000002cbc0c	b	0x2cbc14
00000000002cbc10	mov	x0, #0x0
00000000002cbc14	mov	w8, #0x18
00000000002cbc18	madd	x9, x23, x8, x0
00000000002cbc1c	stp	x0, x9, [sp, #0x18]
00000000002cbc20	madd	x8, x1, x8, x0
00000000002cbc24	str	x8, [sp, #0x30]
00000000002cbc28	ldr	q0, [sp]
00000000002cbc2c	ldr	x8, [sp, #0x10]
00000000002cbc30	str	x8, [x9, #0x10]
00000000002cbc34	str	q0, [x9]
00000000002cbc38	stp	xzr, xzr, [sp, #0x8]
00000000002cbc3c	str	xzr, [sp]
00000000002cbc40	add	x8, x9, #0x18
00000000002cbc44	str	x8, [sp, #0x28]
00000000002cbc48	add	x1, sp, #0x18
00000000002cbc4c	mov	x0, x19
00000000002cbc50	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000002cbc54	add	x0, sp, #0x18
00000000002cbc58	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000002cbc5c	ldrsb	w8, [sp, #0x17]
00000000002cbc60	tbz	w8, #0x1f, 0x2cbc6c
00000000002cbc64	ldr	x0, [sp]
00000000002cbc68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cbc6c	mov	w0, #0x25
00000000002cbc70	bl	__Z18IsFeatureAvailable7Feature
00000000002cbc74	cbz	w0, 0x2cbe50
00000000002cbc78	adrp	x1, 845 ; 0x618000
00000000002cbc7c	add	x1, x1, #0x1f4 ; literal pool for: "chemical/x-mdl-molfile"
00000000002cbc80	mov	x0, sp
00000000002cbc84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cbc88	ldp	x9, x8, [x19, #0x8]
00000000002cbc8c	cmp	x9, x8
00000000002cbc90	b.hs	0x2cbcb0
00000000002cbc94	ldr	q0, [sp]
00000000002cbc98	ldr	x8, [sp, #0x10]
00000000002cbc9c	str	x8, [x9, #0x10]
00000000002cbca0	str	q0, [x9]
00000000002cbca4	add	x8, x9, #0x18
00000000002cbca8	str	x8, [x19, #0x8]
00000000002cbcac	b	0x2cbd64
00000000002cbcb0	ldr	x10, [x19]
00000000002cbcb4	sub	x9, x9, x10
00000000002cbcb8	asr	x9, x9, #3
00000000002cbcbc	mov	x11, #-0x5555555555555556
00000000002cbcc0	movk	x11, #0xaaab
00000000002cbcc4	mul	x23, x9, x11
00000000002cbcc8	add	x9, x23, #0x1
00000000002cbccc	cmp	x9, x21
00000000002cbcd0	b.hi	0x2cc064
00000000002cbcd4	sub	x8, x8, x10
00000000002cbcd8	asr	x8, x8, #3
00000000002cbcdc	mul	x8, x8, x11
00000000002cbce0	lsl	x10, x8, #1
00000000002cbce4	cmp	x10, x9
00000000002cbce8	csel	x9, x10, x9, hi
00000000002cbcec	cmp	x8, x22
00000000002cbcf0	csel	x1, x9, x21, lo
00000000002cbcf4	str	x20, [sp, #0x38]
00000000002cbcf8	cbz	x1, 0x2cbd08
00000000002cbcfc	mov	x0, x20
00000000002cbd00	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000002cbd04	b	0x2cbd0c
00000000002cbd08	mov	x0, #0x0
00000000002cbd0c	mov	w8, #0x18
00000000002cbd10	madd	x9, x23, x8, x0
00000000002cbd14	stp	x0, x9, [sp, #0x18]
00000000002cbd18	madd	x8, x1, x8, x0
00000000002cbd1c	str	x8, [sp, #0x30]
00000000002cbd20	ldr	q0, [sp]
00000000002cbd24	ldr	x8, [sp, #0x10]
00000000002cbd28	str	x8, [x9, #0x10]
00000000002cbd2c	str	q0, [x9]
00000000002cbd30	stp	xzr, xzr, [sp, #0x8]
00000000002cbd34	str	xzr, [sp]
00000000002cbd38	add	x8, x9, #0x18
00000000002cbd3c	str	x8, [sp, #0x28]
00000000002cbd40	add	x1, sp, #0x18
00000000002cbd44	mov	x0, x19
00000000002cbd48	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000002cbd4c	add	x0, sp, #0x18
00000000002cbd50	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000002cbd54	ldrsb	w8, [sp, #0x17]
00000000002cbd58	tbz	w8, #0x1f, 0x2cbd64
00000000002cbd5c	ldr	x0, [sp]
00000000002cbd60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cbd64	adrp	x1, 845 ; 0x618000
00000000002cbd68	add	x1, x1, #0x220 ; literal pool for: "chemical/x-mdl-molfile-v3000"
00000000002cbd6c	mov	x0, sp
00000000002cbd70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cbd74	ldp	x9, x8, [x19, #0x8]
00000000002cbd78	cmp	x9, x8
00000000002cbd7c	b.hs	0x2cbd9c
00000000002cbd80	ldr	q0, [sp]
00000000002cbd84	ldr	x8, [sp, #0x10]
00000000002cbd88	str	x8, [x9, #0x10]
00000000002cbd8c	str	q0, [x9]
00000000002cbd90	add	x8, x9, #0x18
00000000002cbd94	str	x8, [x19, #0x8]
00000000002cbd98	b	0x2cbe50
00000000002cbd9c	ldr	x10, [x19]
00000000002cbda0	sub	x9, x9, x10
00000000002cbda4	asr	x9, x9, #3
00000000002cbda8	mov	x11, #-0x5555555555555556
00000000002cbdac	movk	x11, #0xaaab
00000000002cbdb0	mul	x23, x9, x11
00000000002cbdb4	add	x9, x23, #0x1
00000000002cbdb8	cmp	x9, x21
00000000002cbdbc	b.hi	0x2cc070
00000000002cbdc0	sub	x8, x8, x10
00000000002cbdc4	asr	x8, x8, #3
00000000002cbdc8	mul	x8, x8, x11
00000000002cbdcc	lsl	x10, x8, #1
00000000002cbdd0	cmp	x10, x9
00000000002cbdd4	csel	x9, x10, x9, hi
00000000002cbdd8	cmp	x8, x22
00000000002cbddc	csel	x1, x9, x21, lo
00000000002cbde0	str	x20, [sp, #0x38]
00000000002cbde4	cbz	x1, 0x2cbdf4
00000000002cbde8	mov	x0, x20
00000000002cbdec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000002cbdf0	b	0x2cbdf8
00000000002cbdf4	mov	x0, #0x0
00000000002cbdf8	mov	w8, #0x18
00000000002cbdfc	madd	x9, x23, x8, x0
00000000002cbe00	stp	x0, x9, [sp, #0x18]
00000000002cbe04	madd	x8, x1, x8, x0
00000000002cbe08	str	x8, [sp, #0x30]
00000000002cbe0c	ldr	q0, [sp]
00000000002cbe10	ldr	x8, [sp, #0x10]
00000000002cbe14	str	x8, [x9, #0x10]
00000000002cbe18	str	q0, [x9]
00000000002cbe1c	stp	xzr, xzr, [sp, #0x8]
00000000002cbe20	str	xzr, [sp]
00000000002cbe24	add	x8, x9, #0x18
00000000002cbe28	str	x8, [sp, #0x28]
00000000002cbe2c	add	x1, sp, #0x18
00000000002cbe30	mov	x0, x19
00000000002cbe34	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000002cbe38	add	x0, sp, #0x18
00000000002cbe3c	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000002cbe40	ldrsb	w8, [sp, #0x17]
00000000002cbe44	tbz	w8, #0x1f, 0x2cbe50
00000000002cbe48	ldr	x0, [sp]
00000000002cbe4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cbe50	mov	w0, #0x26
00000000002cbe54	bl	__Z18IsFeatureAvailable7Feature
00000000002cbe58	cbz	w0, 0x2cbf48
00000000002cbe5c	adrp	x1, 845 ; 0x618000
00000000002cbe60	add	x1, x1, #0x2d0 ; literal pool for: "chemical/x-daylight-smiles"
00000000002cbe64	mov	x0, sp
00000000002cbe68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cbe6c	ldp	x9, x8, [x19, #0x8]
00000000002cbe70	cmp	x9, x8
00000000002cbe74	b.hs	0x2cbe94
00000000002cbe78	ldr	q0, [sp]
00000000002cbe7c	ldr	x8, [sp, #0x10]
00000000002cbe80	str	x8, [x9, #0x10]
00000000002cbe84	str	q0, [x9]
00000000002cbe88	add	x8, x9, #0x18
00000000002cbe8c	str	x8, [x19, #0x8]
00000000002cbe90	b	0x2cbf48
00000000002cbe94	ldr	x10, [x19]
00000000002cbe98	sub	x9, x9, x10
00000000002cbe9c	asr	x9, x9, #3
00000000002cbea0	mov	x11, #-0x5555555555555556
00000000002cbea4	movk	x11, #0xaaab
00000000002cbea8	mul	x23, x9, x11
00000000002cbeac	add	x9, x23, #0x1
00000000002cbeb0	cmp	x9, x21
00000000002cbeb4	b.hi	0x2cc07c
00000000002cbeb8	sub	x8, x8, x10
; ... (truncated 150 instructions)
```

### `CdPlainTextScrapData::PasteIntoPageWithCDX(Page&, CDXDocument const&, bool) const`

- **符号原名**：`__ZNK20CdPlainTextScrapData20PasteIntoPageWithCDXER4PageRK11CDXDocumentb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：170 行

```asm
00000000002cc114	stp	x28, x27, [sp, #-0x40]!
00000000002cc118	stp	x22, x21, [sp, #0x10]
00000000002cc11c	stp	x20, x19, [sp, #0x20]
00000000002cc120	stp	x29, x30, [sp, #0x30]
00000000002cc124	add	x29, sp, #0x30
00000000002cc128	sub	sp, sp, #0x2f0
00000000002cc12c	mov	x21, x3
00000000002cc130	mov	x22, x2
00000000002cc134	mov	x19, x1
00000000002cc138	add	x20, x1, #0x518
00000000002cc13c	ldr	x8, [x1, #0x518]
00000000002cc140	ldr	x8, [x8, #0xf8]
00000000002cc144	mov	x0, x20
00000000002cc148	blr	x8
00000000002cc14c	ldr	x1, [x19, #0x570]
00000000002cc150	sub	x0, x29, #0x48
00000000002cc154	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000002cc158	adrp	x1, 840 ; 0x614000
00000000002cc15c	add	x1, x1, #0xcff ; literal pool for: ""
00000000002cc160	add	x0, sp, #0x30
00000000002cc164	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cc168	sub	x2, x29, #0x48
00000000002cc16c	add	x6, sp, #0x30
00000000002cc170	mov	x0, x19
00000000002cc174	mov	x1, x22
00000000002cc178	mov	w3, #0x1
00000000002cc17c	mov	w4, #0x0
00000000002cc180	mov	x5, x21
00000000002cc184	bl	__Z14PasteCenterCDXP4PagePK11CDXDocumentRK11CDObjectSetI8CDObjectEb15PastePreferencebRKNSt3__112basic_stringIcNSA_11char_traitsIcEENSA_9allocatorIcEEEE
00000000002cc188	mov	x21, x0
00000000002cc18c	ldrsb	w8, [sp, #0x47]
00000000002cc190	tbz	w8, #0x1f, 0x2cc19c
00000000002cc194	ldr	x0, [sp, #0x30]
00000000002cc198	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cc19c	cbnz	w21, 0x2cc328
00000000002cc1a0	bl	__Z18GetContextMenuPagev
00000000002cc1a4	cmp	x0, x19
00000000002cc1a8	b.ne	0x2cc304
00000000002cc1ac	ldr	x8, [x20]
00000000002cc1b0	ldr	x8, [x8, #0xf8]
00000000002cc1b4	mov	x0, x20
00000000002cc1b8	blr	x8
00000000002cc1bc	ldr	x1, [x19, #0x570]
00000000002cc1c0	sub	x0, x29, #0x60
00000000002cc1c4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000002cc1c8	sub	x0, x29, #0x60
00000000002cc1cc	sub	x1, x29, #0x48
00000000002cc1d0	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000002cc1d4	ldur	x8, [x29, #-0x50]
00000000002cc1d8	cbz	x8, 0x2cc2f8
00000000002cc1dc	bl	__Z20GetContextClickPointv
00000000002cc1e0	ldr	q0, [x0]
00000000002cc1e4	str	q0, [sp]
00000000002cc1e8	add	x8, sp, #0x30
00000000002cc1ec	sub	x0, x29, #0x60
00000000002cc1f0	mov	w1, #0x0
00000000002cc1f4	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000002cc1f8	ldr	d0, [sp, #0x38]
00000000002cc1fc	ldr	d1, [sp, #0x48]
00000000002cc200	fadd	d1, d0, d1
00000000002cc204	fmov	d0, #0.50000000
00000000002cc208	fmul	d1, d1, d0
00000000002cc20c	ldr	q3, [sp]
00000000002cc210	fcmp	d3, d1
00000000002cc214	b.ne	0x2cc234
00000000002cc218	ldr	d1, [sp, #0x30]
00000000002cc21c	ldr	d2, [sp, #0x40]
00000000002cc220	fadd	d1, d1, d2
00000000002cc224	fmul	d0, d1, d0
00000000002cc228	mov	d1, v3[1]
00000000002cc22c	fcmp	d1, d0
00000000002cc230	b.eq	0x2cc2f8
00000000002cc234	mov	x8, #0x3ff0000000000000
00000000002cc238	stp	x8, xzr, [x29, #-0x90]
00000000002cc23c	stp	xzr, x8, [x29, #-0x80]
00000000002cc240	add	x8, sp, #0x30
00000000002cc244	sub	x0, x29, #0x60
00000000002cc248	mov	w1, #0x0
00000000002cc24c	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000002cc250	ldp	q0, q1, [sp, #0x30]
00000000002cc254	fadd.2d	v0, v0, v1
00000000002cc258	fmov.2d	v1, #0.50000000
00000000002cc25c	fmul.2d	v0, v0, v1
00000000002cc260	ext.16b	v0, v0, v0, #0x8
00000000002cc264	ldr	q1, [sp]
00000000002cc268	fsub.2d	v0, v1, v0
00000000002cc26c	movi.2d	v1, #0000000000000000
00000000002cc270	fadd.2d	v0, v0, v1
00000000002cc274	stur	q0, [x29, #-0x70]
00000000002cc278	sub	x0, x29, #0x90
00000000002cc27c	sub	x1, x29, #0x60
00000000002cc280	mov	w2, #0x1
00000000002cc284	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000002cc288	add	x0, sp, #0x30
00000000002cc28c	sub	x2, x29, #0x60
00000000002cc290	mov	x1, x19
00000000002cc294	mov	w3, #0x0
00000000002cc298	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000002cc29c	bl	__Z15IsPluginVersionv
00000000002cc2a0	tbnz	w0, #0x0, 0x2cc2b8
00000000002cc2a4	ldr	x0, [x19, #0x8]
00000000002cc2a8	add	x1, sp, #0x30
00000000002cc2ac	mov	w2, #0x0
00000000002cc2b0	mov	w3, #0x0
00000000002cc2b4	bl	__ZN12DocumentBase29MaybeRepositionOffpageObjectsERK11CdSelectionbb
00000000002cc2b8	add	x8, sp, #0x10
00000000002cc2bc	add	x0, sp, #0x30
00000000002cc2c0	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000002cc2c4	add	x1, sp, #0x10
00000000002cc2c8	mov	x0, x19
00000000002cc2cc	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000002cc2d0	adrp	x8, 947 ; 0x67f000
00000000002cc2d4	add	x8, x8, #0x120
00000000002cc2d8	add	x8, x8, #0x10
00000000002cc2dc	str	x8, [sp, #0x30]
00000000002cc2e0	add	x8, sp, #0x30
00000000002cc2e4	add	x0, x8, #0x238
00000000002cc2e8	ldr	x1, [sp, #0x270]
00000000002cc2ec	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002cc2f0	add	x0, sp, #0x30
00000000002cc2f4	bl	__ZN11CdSelectionD2Ev
00000000002cc2f8	ldur	x1, [x29, #-0x58]
00000000002cc2fc	sub	x0, x29, #0x60
00000000002cc300	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002cc304	ldur	x1, [x29, #-0x40]
00000000002cc308	sub	x0, x29, #0x48
00000000002cc30c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002cc310	add	sp, sp, #0x2f0
00000000002cc314	ldp	x29, x30, [sp, #0x30]
00000000002cc318	ldp	x20, x19, [sp, #0x20]
00000000002cc31c	ldp	x22, x21, [sp, #0x10]
00000000002cc320	ldp	x28, x27, [sp], #0x40
00000000002cc324	ret
00000000002cc328	mov	w0, #0x2
00000000002cc32c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002cc330	strh	w21, [x0]
00000000002cc334	adrp	x1, 942 ; 0x67a000
00000000002cc338	ldr	x1, [x1, #0x9b8] ; literal pool symbol address: __ZTIs
00000000002cc33c	mov	x2, #0x0
00000000002cc340	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002cc344	brk	#0x1
00000000002cc348	b	0x2cc360
00000000002cc34c	b	0x2cc360
00000000002cc350	b	0x2cc360
00000000002cc354	b	0x2cc360
00000000002cc358	b	0x2cc360
00000000002cc35c	b	0x2cc368
00000000002cc360	mov	x19, x0
00000000002cc364	b	0x2cc374
00000000002cc368	mov	x19, x0
00000000002cc36c	add	x0, sp, #0x30
00000000002cc370	bl	__ZN14CdSetSelectionD1Ev
00000000002cc374	ldur	x1, [x29, #-0x58]
00000000002cc378	sub	x0, x29, #0x60
00000000002cc37c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002cc380	b	0x2cc3a8
00000000002cc384	b	0x2cc3a4
00000000002cc388	mov	x19, x0
00000000002cc38c	ldrsb	w8, [sp, #0x47]
00000000002cc390	tbz	w8, #0x1f, 0x2cc3a8
00000000002cc394	ldr	x0, [sp, #0x30]
00000000002cc398	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cc39c	b	0x2cc3a8
00000000002cc3a0	b	0x2cc3a4
00000000002cc3a4	mov	x19, x0
00000000002cc3a8	ldur	x1, [x29, #-0x40]
00000000002cc3ac	sub	x0, x29, #0x48
00000000002cc3b0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002cc3b4	mov	x0, x19
00000000002cc3b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPlainTextScrapData::PasteAsChemicalDataWithSupportedMIMETypes(Page&) const`

- **符号原名**：`__ZNK20CdPlainTextScrapData41PasteAsChemicalDataWithSupportedMIMETypesER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：169 行

```asm
00000000002cb760	sub	sp, sp, #0x1b0
00000000002cb764	stp	x28, x27, [sp, #0x160]
00000000002cb768	stp	x24, x23, [sp, #0x170]
00000000002cb76c	stp	x22, x21, [sp, #0x180]
00000000002cb770	stp	x20, x19, [sp, #0x190]
00000000002cb774	stp	x29, x30, [sp, #0x1a0]
00000000002cb778	add	x29, sp, #0x1a0
00000000002cb77c	mov	x19, x1
00000000002cb780	mov	x20, x0
00000000002cb784	sub	x22, x29, #0x58
00000000002cb788	sub	x8, x29, #0x58
00000000002cb78c	bl	__ZNK20CdPlainTextScrapData21GetSupportedMIMETypesEv
00000000002cb790	ldp	x8, x9, [x29, #-0x58]
00000000002cb794	cmp	x8, x9
00000000002cb798	b.eq	0x2cb9a8
00000000002cb79c	ldrsb	w8, [x20, #0x27]
00000000002cb7a0	tbnz	w8, #0x1f, 0x2cb7bc
00000000002cb7a4	add	x8, x20, #0x10
00000000002cb7a8	ldr	q0, [x8]
00000000002cb7ac	str	q0, [sp, #0x20]
00000000002cb7b0	ldr	x8, [x8, #0x10]
00000000002cb7b4	str	x8, [sp, #0x30]
00000000002cb7b8	b	0x2cb7c8
00000000002cb7bc	ldp	x1, x2, [x20, #0x10]
00000000002cb7c0	add	x0, sp, #0x20
00000000002cb7c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002cb7c8	add	x0, sp, #0x38
00000000002cb7cc	add	x1, sp, #0x20
00000000002cb7d0	mov	w2, #0x8
00000000002cb7d4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000002cb7d8	ldrsb	w8, [sp, #0x37]
00000000002cb7dc	tbz	w8, #0x1f, 0x2cb7e8
00000000002cb7e0	ldr	x0, [sp, #0x20]
00000000002cb7e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb7e8	stp	xzr, xzr, [sp, #0x18]
00000000002cb7ec	stp	xzr, xzr, [sp, #0x28]
00000000002cb7f0	ldur	x20, [x29, #-0x58]
00000000002cb7f4	bl	__Z25GetMDLReadPreferenceFlagsv
00000000002cb7f8	mov	x4, x0
00000000002cb7fc	mov	x8, sp
00000000002cb800	add	x0, sp, #0x38
00000000002cb804	sub	x2, x29, #0x58
00000000002cb808	add	x3, sp, #0x18
00000000002cb80c	add	x5, sp, #0x20
00000000002cb810	mov	x1, x20
00000000002cb814	bl	0x57325c ; symbol stub for: __Z13ffReadAnyFilePNSt3__113basic_istreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEERKNS_6vectorIS8_NS6_IS8_EEEERNS_10unique_ptrI9CDXObjectNS_14default_deleteISH_EEEEiPS8_
00000000002cb818	mov	x0, sp
00000000002cb81c	bl	__Z24MimeTypeToFinderFileTypeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002cb820	mov	x20, x0
00000000002cb824	cbz	w0, 0x2cb87c
00000000002cb828	ldr	x0, [sp, #0x18]
00000000002cb82c	cbz	x0, 0x2cb87c
00000000002cb830	adrp	x1, 943 ; 0x67a000
00000000002cb834	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000002cb838	adrp	x2, 943 ; 0x67a000
00000000002cb83c	ldr	x2, [x2, #0x748] ; literal pool symbol address: __ZTI11CDXDocument
00000000002cb840	mov	x3, #0x0
00000000002cb844	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002cb848	cbz	x0, 0x2cb87c
00000000002cb84c	mov	x21, x0
00000000002cb850	mov	x0, x19
00000000002cb854	bl	__ZN12CDAnnotation20HasCustomAnnotationsERK4Page
00000000002cb858	cbz	w0, 0x2cb864
00000000002cb85c	mov	x0, x21
00000000002cb860	bl	__ZN12CDAnnotation36RemoveDocumentLevelCustomAnnotationsER11CDXDocument
00000000002cb864	mov	x0, x20
00000000002cb868	bl	__Z16IsNativeFileType14FinderFileType
00000000002cb86c	eor	w3, w0, #0x1
00000000002cb870	mov	x1, x19
00000000002cb874	mov	x2, x21
00000000002cb878	bl	__ZNK20CdPlainTextScrapData20PasteIntoPageWithCDXER4PageRK11CDXDocumentb
00000000002cb87c	ldrsb	w8, [sp, #0x17]
00000000002cb880	tbz	w8, #0x1f, 0x2cb88c
00000000002cb884	ldr	x0, [sp]
00000000002cb888	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb88c	ldrsb	w8, [sp, #0x37]
00000000002cb890	tbz	w8, #0x1f, 0x2cb89c
00000000002cb894	ldr	x0, [sp, #0x20]
00000000002cb898	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb89c	ldr	x0, [sp, #0x18]
00000000002cb8a0	str	xzr, [sp, #0x18]
00000000002cb8a4	cbz	x0, 0x2cb8b4
00000000002cb8a8	ldr	x8, [x0]
00000000002cb8ac	ldr	x8, [x8, #0x48]
00000000002cb8b0	blr	x8
00000000002cb8b4	adrp	x23, 943 ; 0x67a000
00000000002cb8b8	ldr	x23, [x23, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002cb8bc	ldr	x8, [x23]
00000000002cb8c0	str	x8, [sp, #0x38]
00000000002cb8c4	ldr	x9, [x23, #0x18]
00000000002cb8c8	ldur	x8, [x8, #-0x18]
00000000002cb8cc	add	x24, sp, #0x38
00000000002cb8d0	str	x9, [x24, x8]
00000000002cb8d4	add	x21, x24, #0x10
00000000002cb8d8	adrp	x8, 943 ; 0x67a000
00000000002cb8dc	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002cb8e0	add	x8, x8, #0x10
00000000002cb8e4	str	x8, [sp, #0x48]
00000000002cb8e8	ldrsb	w8, [sp, #0x9f]
00000000002cb8ec	tbz	w8, #0x1f, 0x2cb8f8
00000000002cb8f0	ldr	x0, [sp, #0x88]
00000000002cb8f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb8f8	cmp	w20, #0x0
00000000002cb8fc	cset	w19, ne
00000000002cb900	mov	x0, x21
00000000002cb904	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002cb908	add	x1, x23, #0x8
00000000002cb90c	add	x0, sp, #0x38
00000000002cb910	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000002cb914	add	x0, x24, #0x78
00000000002cb918	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002cb91c	b	0x2cb9ac
00000000002cb920	b	0x2cb930
00000000002cb924	mov	x20, x0
00000000002cb928	b	0x2cb994
00000000002cb92c	b	0x2cb930
00000000002cb930	mov	x20, x0
00000000002cb934	ldrsb	w8, [sp, #0x17]
00000000002cb938	tbz	w8, #0x1f, 0x2cb964
00000000002cb93c	ldr	x0, [sp]
00000000002cb940	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb944	b	0x2cb964
00000000002cb948	mov	x20, x0
00000000002cb94c	ldrsb	w8, [sp, #0x37]
00000000002cb950	tbz	w8, #0x1f, 0x2cb994
00000000002cb954	ldr	x0, [sp, #0x20]
00000000002cb958	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb95c	b	0x2cb994
00000000002cb960	mov	x20, x0
00000000002cb964	ldrsb	w8, [sp, #0x37]
00000000002cb968	tbz	w8, #0x1f, 0x2cb974
00000000002cb96c	ldr	x0, [sp, #0x20]
00000000002cb970	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb974	ldr	x0, [sp, #0x18]
00000000002cb978	str	xzr, [sp, #0x18]
00000000002cb97c	cbz	x0, 0x2cb98c
00000000002cb980	ldr	x8, [x0]
00000000002cb984	ldr	x8, [x8, #0x48]
00000000002cb988	blr	x8
00000000002cb98c	add	x0, sp, #0x38
00000000002cb990	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002cb994	mov	x0, x20
00000000002cb998	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002cb99c	mov	x0, x19
00000000002cb9a0	bl	__ZN17CdStringScrapData16UndoPartialPasteER4Page
00000000002cb9a4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002cb9a8	mov	w19, #0x0
00000000002cb9ac	str	x22, [sp, #0x38]
00000000002cb9b0	add	x0, sp, #0x38
00000000002cb9b4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002cb9b8	mov	x0, x19
00000000002cb9bc	ldp	x29, x30, [sp, #0x1a0]
00000000002cb9c0	ldp	x20, x19, [sp, #0x190]
00000000002cb9c4	ldp	x22, x21, [sp, #0x180]
00000000002cb9c8	ldp	x24, x23, [sp, #0x170]
00000000002cb9cc	ldp	x28, x27, [sp, #0x160]
00000000002cb9d0	add	sp, sp, #0x1b0
00000000002cb9d4	ret
00000000002cb9d8	mov	x19, x0
00000000002cb9dc	b	0x2cb9e8
00000000002cb9e0	mov	x19, x0
00000000002cb9e4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002cb9e8	sub	x8, x29, #0x58
00000000002cb9ec	str	x8, [sp, #0x38]
00000000002cb9f0	add	x0, sp, #0x38
00000000002cb9f4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002cb9f8	mov	x0, x19
00000000002cb9fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000002cba00	bl	___clang_call_terminate
```

### `CdPlainTextScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const`

- **符号原名**：`__ZNK20CdPlainTextScrapData15PasteDirectFromEP4PagePNSt3__113basic_istreamIcNS2_11char_traitsIcEEEE15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
00000000002cb32c	sub	sp, sp, #0x90
00000000002cb330	stp	d9, d8, [sp, #0x40]
00000000002cb334	stp	x24, x23, [sp, #0x50]
00000000002cb338	stp	x22, x21, [sp, #0x60]
00000000002cb33c	stp	x20, x19, [sp, #0x70]
00000000002cb340	stp	x29, x30, [sp, #0x80]
00000000002cb344	add	x29, sp, #0x80
00000000002cb348	mov	x22, x2
00000000002cb34c	mov	x21, x1
00000000002cb350	ldr	x8, [x2]
00000000002cb354	ldur	x8, [x8, #-0x18]
00000000002cb358	add	x8, x2, x8
00000000002cb35c	ldr	x0, [x8, #0x28]
00000000002cb360	ldp	x8, x9, [x0, #0x18]
00000000002cb364	cmp	x8, x9
00000000002cb368	b.hs	0x2cb38c
00000000002cb36c	sub	x19, x9, x8
00000000002cb370	cbz	x19, 0x2cb3a0
00000000002cb374	mov	x0, x19
00000000002cb378	bl	0x5759b0 ; symbol stub for: __Znam
00000000002cb37c	mov	x20, x0
00000000002cb380	mov	x1, x19
00000000002cb384	bl	0x575b84 ; symbol stub for: _bzero
00000000002cb388	b	0x2cb3a4
00000000002cb38c	ldr	x8, [x0]
00000000002cb390	ldr	x8, [x8, #0x38]
00000000002cb394	blr	x8
00000000002cb398	mov	x19, x0
00000000002cb39c	cbnz	x19, 0x2cb374
00000000002cb3a0	mov	x20, #0x0
00000000002cb3a4	mov	x0, x22
00000000002cb3a8	mov	x1, x20
00000000002cb3ac	mov	x2, x19
00000000002cb3b0	bl	0x5755b4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000002cb3b4	add	x0, sp, #0x28
00000000002cb3b8	mov	x1, x20
00000000002cb3bc	mov	x2, x19
00000000002cb3c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000002cb3c4	stp	xzr, xzr, [sp, #0x10]
00000000002cb3c8	add	x22, x21, #0x2b8
00000000002cb3cc	str	xzr, [sp, #0x20]
00000000002cb3d0	mov	x0, x22
00000000002cb3d4	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
00000000002cb3d8	cmp	w0, #0x1
00000000002cb3dc	b.lt	0x2cb43c
00000000002cb3e0	mov	x0, x22
00000000002cb3e4	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
00000000002cb3e8	ldp	d0, d8, [x0, #0x8]
00000000002cb3ec	ldr	d1, [x0, #0x18]
00000000002cb3f0	fadd	d0, d0, d1
00000000002cb3f4	fmov	d1, #0.50000000
00000000002cb3f8	fmul	d0, d0, d1
00000000002cb3fc	str	d0, [sp, #0x10]
00000000002cb400	str	xzr, [sp, #0x20]
00000000002cb404	mov	x0, x21
00000000002cb408	mov	w1, #0x81c
00000000002cb40c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000002cb410	bl	__ZNK9CDVariant8AsDoubleEv
00000000002cb414	adrp	x8, 1023 ; 0x6ca000
00000000002cb418	add	x8, x8, #0xb18
00000000002cb41c	ldr	d1, [x8]
00000000002cb420	fdiv	d0, d0, d1
00000000002cb424	fmov	d1, #15.00000000
00000000002cb428	fmul	d0, d0, d1
00000000002cb42c	fmov	d1, #2.00000000
00000000002cb430	fmadd	d0, d0, d1, d8
00000000002cb434	str	d0, [sp, #0x18]
00000000002cb438	b	0x2cb4a0
00000000002cb43c	ldr	x22, [x21, #0x2b0]
00000000002cb440	ldr	x0, [x21, #0x8]
00000000002cb444	ldr	x8, [x0]
00000000002cb448	ldr	x9, [x8, #0x70]
00000000002cb44c	mov	x8, sp
00000000002cb450	blr	x9
00000000002cb454	ldp	w23, w8, [sp]
00000000002cb458	ldp	w24, w9, [sp, #0x8]
00000000002cb45c	add	w8, w9, w8
00000000002cb460	cmp	w8, #0x0
00000000002cb464	cinc	w8, w8, lt
00000000002cb468	asr	w8, w8, #1
00000000002cb46c	scvtf	d0, w8
00000000002cb470	mov	x0, x22
00000000002cb474	bl	__ZNK8DocScale17CurToInternXCoordEd
00000000002cb478	fmov	d8, d0
00000000002cb47c	add	w8, w24, w23
00000000002cb480	cmp	w8, #0x0
00000000002cb484	cinc	w8, w8, lt
00000000002cb488	asr	w8, w8, #1
00000000002cb48c	scvtf	d0, w8
00000000002cb490	mov	x0, x22
00000000002cb494	bl	__ZNK8DocScale17CurToInternYCoordEd
00000000002cb498	stp	d8, d0, [sp, #0x10]
00000000002cb49c	str	xzr, [sp, #0x20]
00000000002cb4a0	add	x1, sp, #0x28
00000000002cb4a4	add	x4, sp, #0x10
00000000002cb4a8	mov	x0, x21
00000000002cb4ac	mov	x2, #0x0
00000000002cb4b0	mov	x3, #0x0
00000000002cb4b4	bl	__ZN4Page9PasteTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP9StScrpRecPPcRKN2cs15PointTemplate3DIdEE
00000000002cb4b8	ldrsb	w8, [sp, #0x3f]
00000000002cb4bc	tbz	w8, #0x1f, 0x2cb4c8
00000000002cb4c0	ldr	x0, [sp, #0x28]
00000000002cb4c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb4c8	cmp	x19, #0x0
00000000002cb4cc	ccmp	x20, #0x0, #0x4, ne
00000000002cb4d0	b.eq	0x2cb4dc
00000000002cb4d4	mov	x0, x20
00000000002cb4d8	bl	0x575998 ; symbol stub for: __ZdaPv
00000000002cb4dc	mov	w0, #0x0
00000000002cb4e0	ldp	x29, x30, [sp, #0x80]
00000000002cb4e4	ldp	x20, x19, [sp, #0x70]
00000000002cb4e8	ldp	x22, x21, [sp, #0x60]
00000000002cb4ec	ldp	x24, x23, [sp, #0x50]
00000000002cb4f0	ldp	d9, d8, [sp, #0x40]
00000000002cb4f4	add	sp, sp, #0x90
00000000002cb4f8	ret
00000000002cb4fc	b	0x2cb510
00000000002cb500	b	0x2cb504
00000000002cb504	mov	x21, x0
00000000002cb508	b	0x2cb524
00000000002cb50c	b	0x2cb510
00000000002cb510	mov	x21, x0
00000000002cb514	ldrsb	w8, [sp, #0x3f]
00000000002cb518	tbz	w8, #0x1f, 0x2cb524
00000000002cb51c	ldr	x0, [sp, #0x28]
00000000002cb520	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb524	cmp	x19, #0x0
00000000002cb528	ccmp	x20, #0x0, #0x4, ne
00000000002cb52c	b.eq	0x2cb538
00000000002cb530	mov	x0, x20
00000000002cb534	bl	0x575998 ; symbol stub for: __ZdaPv
00000000002cb538	mov	x0, x21
00000000002cb53c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPlainTextScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const`

- **符号原名**：`__ZNK20CdPlainTextScrapData12CopyDirectToEPNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000002cb204	sub	sp, sp, #0x70
00000000002cb208	stp	x22, x21, [sp, #0x40]
00000000002cb20c	stp	x20, x19, [sp, #0x50]
00000000002cb210	stp	x29, x30, [sp, #0x60]
00000000002cb214	add	x29, sp, #0x60
00000000002cb218	mov	x19, x1
00000000002cb21c	mov	x21, x0
00000000002cb220	mov	x1, x2
00000000002cb224	bl	__ZNK20CdPlainTextScrapData23GetCopySourceTextObjectERK11CdSelection
00000000002cb228	cbz	x0, 0x2cb2b0
00000000002cb22c	mov	x20, x0
00000000002cb230	ldr	x8, [x21]
00000000002cb234	ldr	x8, [x8, #0x60]
00000000002cb238	mov	x0, x21
00000000002cb23c	blr	x8
00000000002cb240	mov	w8, #0x7472
00000000002cb244	movk	w8, #0x7573, lsl #16
00000000002cb248	cmp	w0, w8
00000000002cb24c	b.ne	0x2cb2b8
00000000002cb250	add	x1, x20, #0xf0
00000000002cb254	add	x0, sp, #0x8
00000000002cb258	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002cb25c	add	x20, sp, #0x28
00000000002cb260	add	x8, sp, #0x28
00000000002cb264	add	x0, sp, #0x8
00000000002cb268	bl	0x574c0c ; symbol stub for: __ZNK14UTF8StringBase14GetUTF16StringEv
00000000002cb26c	add	x0, sp, #0x8
00000000002cb270	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000002cb274	ldrb	w8, [sp, #0x3f]
00000000002cb278	sxtb	w9, w8
00000000002cb27c	ldp	x10, x11, [sp, #0x28]
00000000002cb280	cmp	w9, #0x0
00000000002cb284	csel	x1, x10, x20, lt
00000000002cb288	csel	x8, x11, x8, lt
00000000002cb28c	lsl	x8, x8, #1
00000000002cb290	add	x2, x8, #0x2
00000000002cb294	mov	x0, x19
00000000002cb298	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000002cb29c	ldrsb	w8, [sp, #0x3f]
00000000002cb2a0	tbz	w8, #0x1f, 0x2cb2e4
00000000002cb2a4	ldr	x0, [sp, #0x28]
00000000002cb2a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb2ac	b	0x2cb2e4
00000000002cb2b0	mov	w8, #0xff80
00000000002cb2b4	b	0x2cb2e8
00000000002cb2b8	ldrsb	w8, [x20, #0x107]
00000000002cb2bc	tbnz	w8, #0x1f, 0x2cb2cc
00000000002cb2c0	add	x1, x20, #0xf0
00000000002cb2c4	and	x2, x8, #0xff
00000000002cb2c8	b	0x2cb2d0
00000000002cb2cc	ldp	x1, x2, [x20, #0xf0]
00000000002cb2d0	mov	x0, x19
00000000002cb2d4	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000002cb2d8	mov	x0, x19
00000000002cb2dc	mov	w1, #0x0
00000000002cb2e0	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000002cb2e4	mov	w8, #0x0
00000000002cb2e8	sxth	w0, w8
00000000002cb2ec	ldp	x29, x30, [sp, #0x60]
00000000002cb2f0	ldp	x20, x19, [sp, #0x50]
00000000002cb2f4	ldp	x22, x21, [sp, #0x40]
00000000002cb2f8	add	sp, sp, #0x70
00000000002cb2fc	ret
00000000002cb300	mov	x19, x0
00000000002cb304	ldrsb	w8, [sp, #0x3f]
00000000002cb308	tbz	w8, #0x1f, 0x2cb324
00000000002cb30c	ldr	x0, [sp, #0x28]
00000000002cb310	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb314	b	0x2cb324
00000000002cb318	mov	x19, x0
00000000002cb31c	add	x0, sp, #0x8
00000000002cb320	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000002cb324	mov	x0, x19
00000000002cb328	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPlainTextScrapData::PasteAsTextData(Page&) const`

- **符号原名**：`__ZNK20CdPlainTextScrapData15PasteAsTextDataER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000002cb65c	sub	sp, sp, #0x70
00000000002cb660	stp	x22, x21, [sp, #0x40]
00000000002cb664	stp	x20, x19, [sp, #0x50]
00000000002cb668	stp	x29, x30, [sp, #0x60]
00000000002cb66c	add	x29, sp, #0x60
00000000002cb670	mov	x19, x1
00000000002cb674	mov	x20, x0
00000000002cb678	ldrsb	w8, [x0, #0x27]
00000000002cb67c	tbnz	w8, #0x1f, 0x2cb698
00000000002cb680	add	x8, x20, #0x10
00000000002cb684	ldr	q0, [x8]
00000000002cb688	str	q0, [sp, #0x20]
00000000002cb68c	ldr	x8, [x8, #0x10]
00000000002cb690	str	x8, [sp, #0x30]
00000000002cb694	b	0x2cb6f8
00000000002cb698	ldr	x8, [x20, #0x18]
00000000002cb69c	mov	w9, #0x2710
00000000002cb6a0	cmp	x8, x9
00000000002cb6a4	b.ls	0x2cb6ec
00000000002cb6a8	adrp	x1, 842 ; 0x615000
00000000002cb6ac	add	x1, x1, #0x459 ; literal pool for: "There is a large amount of data on the clipboard. Pasting such large data as text may cause problems. Continue to paste as text?\001OK\001DEFAULTCancel"
00000000002cb6b0	add	x0, sp, #0x20
00000000002cb6b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cb6b8	add	x1, sp, #0x20
00000000002cb6bc	mov	w0, #0x2
00000000002cb6c0	mov	x2, #0x0
00000000002cb6c4	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
00000000002cb6c8	mov	x21, x0
00000000002cb6cc	ldrsb	w8, [sp, #0x37]
00000000002cb6d0	tbz	w8, #0x1f, 0x2cb6dc
00000000002cb6d4	ldr	x0, [sp, #0x20]
00000000002cb6d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb6dc	cmp	w21, #0x1
00000000002cb6e0	b.ne	0x2cb72c
00000000002cb6e4	ldrsb	w8, [x20, #0x27]
00000000002cb6e8	tbz	w8, #0x1f, 0x2cb680
00000000002cb6ec	ldp	x1, x2, [x20, #0x10]
00000000002cb6f0	add	x0, sp, #0x20
00000000002cb6f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002cb6f8	add	x8, sp, #0x8
00000000002cb6fc	mov	x0, x19
00000000002cb700	bl	__ZNK4Page12GetDropPointEv
00000000002cb704	add	x1, sp, #0x20
00000000002cb708	add	x4, sp, #0x8
00000000002cb70c	mov	x0, x19
00000000002cb710	mov	x2, #0x0
00000000002cb714	mov	x3, #0x0
00000000002cb718	bl	__ZN4Page9PasteTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP9StScrpRecPPcRKN2cs15PointTemplate3DIdEE
00000000002cb71c	ldrsb	w8, [sp, #0x37]
00000000002cb720	tbz	w8, #0x1f, 0x2cb72c
00000000002cb724	ldr	x0, [sp, #0x20]
00000000002cb728	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb72c	ldp	x29, x30, [sp, #0x60]
00000000002cb730	ldp	x20, x19, [sp, #0x50]
00000000002cb734	ldp	x22, x21, [sp, #0x40]
00000000002cb738	add	sp, sp, #0x70
00000000002cb73c	ret
00000000002cb740	b	0x2cb744
00000000002cb744	mov	x19, x0
00000000002cb748	ldrsb	w8, [sp, #0x37]
00000000002cb74c	tbz	w8, #0x1f, 0x2cb758
00000000002cb750	ldr	x0, [sp, #0x20]
00000000002cb754	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb758	mov	x0, x19
00000000002cb75c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPlainTextScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK20CdPlainTextScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000002cb540	sub	sp, sp, #0x50
00000000002cb544	stp	x22, x21, [sp, #0x20]
00000000002cb548	stp	x20, x19, [sp, #0x30]
00000000002cb54c	stp	x29, x30, [sp, #0x40]
00000000002cb550	add	x29, sp, #0x40
00000000002cb554	mov	x20, x1
00000000002cb558	mov	x21, x0
00000000002cb55c	ldr	x8, [x0]
00000000002cb560	ldr	x8, [x8, #0x18]
00000000002cb564	blr	x8
00000000002cb568	mov	x19, x0
00000000002cb56c	cbz	w0, 0x2cb5ec
00000000002cb570	bl	__Z18GetContextMenuPagev
00000000002cb574	cbz	x0, 0x2cb580
00000000002cb578	bl	__Z18GetContextMenuPagev
00000000002cb57c	mov	x20, x0
00000000002cb580	mov	x0, x21
00000000002cb584	mov	x1, x20
00000000002cb588	bl	__ZNK20CdPlainTextScrapData41PasteAsChemicalDataWithSupportedMIMETypesER4Page
00000000002cb58c	tbnz	w0, #0x0, 0x2cb5ac
00000000002cb590	mov	x0, x21
00000000002cb594	mov	x1, x20
00000000002cb598	bl	__ZNK20CdPlainTextScrapData17PasteAsHELMStringER4Page
00000000002cb59c	tbnz	w0, #0x0, 0x2cb5ac
00000000002cb5a0	mov	x0, x21
00000000002cb5a4	mov	x1, x20
00000000002cb5a8	bl	__ZNK20CdPlainTextScrapData15PasteAsTextDataER4Page
00000000002cb5ac	bl	__Z18GetContextMenuPagev
00000000002cb5b0	cbnz	x0, 0x2cb5ec
00000000002cb5b4	ldr	x8, [x20, #0x8]
00000000002cb5b8	ldr	x8, [x8, #0x210]
00000000002cb5bc	cbz	x8, 0x2cb5ec
00000000002cb5c0	mov	x21, sp
00000000002cb5c4	mov	x0, sp
00000000002cb5c8	mov	x1, x20
00000000002cb5cc	bl	__ZN19SpatialObjectPlacerC1ER4Page
00000000002cb5d0	ldr	x8, [x20, #0x8]
00000000002cb5d4	add	x1, x8, #0x200
00000000002cb5d8	mov	x0, sp
00000000002cb5dc	bl	__ZN19SpatialObjectPlacer22PlaceObjectsAtFreeSpotER11CDObjectSetI8CDObjectE
00000000002cb5e0	add	x0, x21, #0x8
00000000002cb5e4	ldr	x1, [sp, #0x10]
00000000002cb5e8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002cb5ec	mov	x0, x19
00000000002cb5f0	ldp	x29, x30, [sp, #0x40]
00000000002cb5f4	ldp	x20, x19, [sp, #0x30]
00000000002cb5f8	ldp	x22, x21, [sp, #0x20]
00000000002cb5fc	add	sp, sp, #0x50
00000000002cb600	ret
00000000002cb604	mov	x19, x0
00000000002cb608	add	x0, x21, #0x8
00000000002cb60c	ldr	x1, [sp, #0x10]
00000000002cb610	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002cb614	mov	x0, x19
00000000002cb618	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPlainTextScrapData::PasteAsHELMString(Page&) const`

- **符号原名**：`__ZNK20CdPlainTextScrapData17PasteAsHELMStringER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000002cba04	sub	sp, sp, #0x40
00000000002cba08	stp	x20, x19, [sp, #0x20]
00000000002cba0c	stp	x29, x30, [sp, #0x30]
00000000002cba10	add	x29, sp, #0x30
00000000002cba14	mov	x19, x1
00000000002cba18	mov	x20, x0
00000000002cba1c	mov	w0, #0x1e
00000000002cba20	bl	__Z18IsFeatureAvailable7Feature
00000000002cba24	cbz	w0, 0x2cba94
00000000002cba28	ldrsb	w8, [x20, #0x27]
00000000002cba2c	tbnz	w8, #0x1f, 0x2cba48
00000000002cba30	add	x8, x20, #0x10
00000000002cba34	ldr	q0, [x8]
00000000002cba38	str	q0, [sp]
00000000002cba3c	ldr	x8, [x8, #0x10]
00000000002cba40	str	x8, [sp, #0x10]
00000000002cba44	b	0x2cba54
00000000002cba48	ldp	x1, x2, [x20, #0x10]
00000000002cba4c	mov	x0, sp
00000000002cba50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002cba54	mov	x1, sp
00000000002cba58	mov	x0, x19
00000000002cba5c	mov	w2, #0x4c4d
00000000002cba60	movk	w2, #0x4845, lsl #16
00000000002cba64	mov	w3, #0x1
00000000002cba68	mov	w4, #0x0
00000000002cba6c	mov	x5, #0x0
00000000002cba70	mov	w6, #0x1
00000000002cba74	bl	__Z9PasteFromP4PageRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14FinderFileTypeb15PastePreferencePSA_b
00000000002cba78	mov	x19, x0
00000000002cba7c	ldrsb	w8, [sp, #0x17]
00000000002cba80	tbz	w8, #0x1f, 0x2cba8c
00000000002cba84	ldr	x0, [sp]
00000000002cba88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cba8c	cmp	w19, #0x0
00000000002cba90	cset	w0, eq
00000000002cba94	ldp	x29, x30, [sp, #0x30]
00000000002cba98	ldp	x20, x19, [sp, #0x20]
00000000002cba9c	add	sp, sp, #0x40
00000000002cbaa0	ret
00000000002cbaa4	mov	x19, x0
00000000002cbaa8	b	0x2cbac0
00000000002cbaac	mov	x19, x0
00000000002cbab0	ldrsb	w8, [sp, #0x17]
00000000002cbab4	tbz	w8, #0x1f, 0x2cbac0
00000000002cbab8	ldr	x0, [sp]
00000000002cbabc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cbac0	mov	x0, x19
00000000002cbac4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002cbac8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002cbacc	mov	w0, #0x0
00000000002cbad0	b	0x2cba94
```

### `CdPlainTextScrapData::GetFromClipboard()`

- **符号原名**：`__ZN20CdPlainTextScrapData16GetFromClipboardEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000002cb11c	stp	x20, x19, [sp, #-0x20]!
00000000002cb120	stp	x29, x30, [sp, #0x10]
00000000002cb124	add	x29, sp, #0x10
00000000002cb128	mov	x19, x0
00000000002cb12c	mov	w0, #0x5854
00000000002cb130	movk	w0, #0x5445, lsl #16
00000000002cb134	bl	__Z17ClpBd_IsAvailable17ClipboardDataType
00000000002cb138	cbz	w0, 0x2cb14c
00000000002cb13c	mov	w0, #0x796c
00000000002cb140	movk	w0, #0x7374, lsl #16
00000000002cb144	bl	__Z17ClpBd_IsAvailable17ClipboardDataType
00000000002cb148	tbz	w0, #0x0, 0x2cb15c
00000000002cb14c	mov	w0, #0x0
00000000002cb150	ldp	x29, x30, [sp, #0x10]
00000000002cb154	ldp	x20, x19, [sp], #0x20
00000000002cb158	ret
00000000002cb15c	mov	x0, x19
00000000002cb160	ldp	x29, x30, [sp, #0x10]
00000000002cb164	ldp	x20, x19, [sp], #0x20
00000000002cb168	b	__ZN17CdStringScrapData16GetFromClipboardEv
```

### `CdPlainTextScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN20CdPlainTextScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000002cb16c	stp	x20, x19, [sp, #-0x20]!
00000000002cb170	stp	x29, x30, [sp, #0x10]
00000000002cb174	add	x29, sp, #0x10
00000000002cb178	mov	x19, x0
00000000002cb17c	bl	__ZNK20CdPlainTextScrapData23GetCopySourceTextObjectERK11CdSelection
00000000002cb180	cbz	x0, 0x2cb1a8
00000000002cb184	add	x1, x0, #0xf0
00000000002cb188	add	x19, x19, #0x10
00000000002cb18c	mov	x0, x19
00000000002cb190	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002cb194	mov	x0, x19
00000000002cb198	mov	w1, #0x0
00000000002cb19c	bl	0x57553c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002cb1a0	mov	w8, #0x0
00000000002cb1a4	b	0x2cb1ac
00000000002cb1a8	mov	w8, #0xff80
00000000002cb1ac	sxth	w0, w8
00000000002cb1b0	ldp	x29, x30, [sp, #0x10]
00000000002cb1b4	ldp	x20, x19, [sp], #0x20
00000000002cb1b8	ret
```

### `CdPlainTextScrapData::GetCopySourceTextObject(CdSelection const&) const`

- **符号原名**：`__ZNK20CdPlainTextScrapData23GetCopySourceTextObjectERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000002cb1bc	stp	x20, x19, [sp, #-0x20]!
00000000002cb1c0	stp	x29, x30, [sp, #0x10]
00000000002cb1c4	add	x29, sp, #0x10
00000000002cb1c8	mov	x19, x1
00000000002cb1cc	mov	x0, x1
00000000002cb1d0	bl	__ZNK11CdSelection8OneLabelEv
00000000002cb1d4	cbz	x0, 0x2cb1f4
00000000002cb1d8	mov	x0, x19
00000000002cb1dc	bl	__ZNK11CdSelection8OneLabelEv
00000000002cb1e0	ldr	x0, [x0, #0xf8]
00000000002cb1e4	cbz	x0, 0x2cb1f4
00000000002cb1e8	ldp	x29, x30, [sp, #0x10]
00000000002cb1ec	ldp	x20, x19, [sp], #0x20
00000000002cb1f0	ret
00000000002cb1f4	mov	x0, x19
00000000002cb1f8	ldp	x29, x30, [sp, #0x10]
00000000002cb1fc	ldp	x20, x19, [sp], #0x20
00000000002cb200	b	__ZNK11CdSelection8OneTitleEv
```

### `CdPlainTextScrapData::PasteAsChemicalData(Page&) const`

- **符号原名**：`__ZNK20CdPlainTextScrapData19PasteAsChemicalDataER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000002cb61c	stp	x20, x19, [sp, #-0x20]!
00000000002cb620	stp	x29, x30, [sp, #0x10]
00000000002cb624	add	x29, sp, #0x10
00000000002cb628	mov	x19, x1
00000000002cb62c	mov	x20, x0
00000000002cb630	bl	__ZNK20CdPlainTextScrapData41PasteAsChemicalDataWithSupportedMIMETypesER4Page
00000000002cb634	tbz	w0, #0x0, 0x2cb648
00000000002cb638	mov	w0, #0x1
00000000002cb63c	ldp	x29, x30, [sp, #0x10]
00000000002cb640	ldp	x20, x19, [sp], #0x20
00000000002cb644	ret
00000000002cb648	mov	x0, x20
00000000002cb64c	mov	x1, x19
00000000002cb650	ldp	x29, x30, [sp, #0x10]
00000000002cb654	ldp	x20, x19, [sp], #0x20
00000000002cb658	b	__ZNK20CdPlainTextScrapData17PasteAsHELMStringER4Page
```

### `CdPlainTextScrapData::~CdPlainTextScrapData()`

- **符号原名**：`__ZN20CdPlainTextScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002cc3c0	stp	x29, x30, [sp, #-0x10]!
00000000002cc3c4	mov	x29, sp
00000000002cc3c8	bl	__ZN17CdStringScrapDataD2Ev
00000000002cc3cc	ldp	x29, x30, [sp], #0x10
00000000002cc3d0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


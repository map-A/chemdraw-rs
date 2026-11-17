# 类反汇编规范：`CDXText`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXText::CDXText(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 55 | Complex |
| `CDXText::SetText(CDXString const&)` | 28 | Medium |
| `CDXText::CDXText(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDXText::CDXText(CDXText const&)` | 107 | Complex |
| `CDXText::CDXText(CDXText const&)` | 1 | Trivial/Inline |
| `CDXText::~CDXText()` | 29 | Medium |
| `CDXText::~CDXText()` | 1 | Trivial/Inline |
| `CDXText::~CDXText()` | 5 | Medium |
| `CDXText::Clone() const` | 18 | Medium |
| `CDXText::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXText::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 167 | Complex |
| `CDXText::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 206 | Complex |
| `CDXText::WriteAttributesTo(CDXDataSink&) const` | 126 | Complex |
| `CDXText::XMLWriteAttributes(XMLDataSink&) const` | 97 | Complex |
| `CDXText::XMLNeedToWriteContent() const` | 2 | Trivial/Inline |
| `CDXText::XMLWriteContent(XMLDataSink&) const` | 334 | Complex |
| `CDXText::GetText() const` | 2 | Trivial/Inline |
| `CDXText::AppendText(CDXString const&)` | 2 | Trivial/Inline |
| `CDXText::FinalizeTextAfterRead(CDXFontTable const&)` | 213 | Complex |
| `CDXText::PrepareTextForWrite(CDXFontTable const&)` | 158 | Complex |
| `CDXText::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXText::XMLWriteContent(XMLDataSink&) const`

- **符号原名**：`__ZNK7CDXText15XMLWriteContentER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：334 行

```asm
000000000030aaa4	sub	sp, sp, #0xd0
000000000030aaa8	stp	d9, d8, [sp, #0x60]
000000000030aaac	stp	x28, x27, [sp, #0x70]
000000000030aab0	stp	x26, x25, [sp, #0x80]
000000000030aab4	stp	x24, x23, [sp, #0x90]
000000000030aab8	stp	x22, x21, [sp, #0xa0]
000000000030aabc	stp	x20, x19, [sp, #0xb0]
000000000030aac0	stp	x29, x30, [sp, #0xc0]
000000000030aac4	add	x29, sp, #0xc0
000000000030aac8	mov	x19, x1
000000000030aacc	add	x22, x0, #0x188
000000000030aad0	ldp	x28, x8, [x0, #0x1a0]
000000000030aad4	cmp	x28, x8
000000000030aad8	b.eq	0x30aef8
000000000030aadc	mov	x21, x0
000000000030aae0	ldrh	w9, [x28]
000000000030aae4	str	x22, [sp, #0x8]
000000000030aae8	cbz	w9, 0x30ab90
000000000030aaec	ldr	x0, [x19]
000000000030aaf0	adrp	x1, 1547 ; 0x915000
000000000030aaf4	add	x1, x1, #0xe07 ; literal pool for: "<"
000000000030aaf8	mov	w2, #0x1
000000000030aafc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ab00	adrp	x1, 1547 ; 0x915000
000000000030ab04	add	x1, x1, #0x4a9 ; literal pool for: "s"
000000000030ab08	mov	w2, #0x1
000000000030ab0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ab10	adrp	x1, 1547 ; 0x915000
000000000030ab14	add	x1, x1, #0xe09 ; literal pool for: ">"
000000000030ab18	mov	w2, #0x1
000000000030ab1c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ab20	ldr	x8, [x21, #0x1a0]
000000000030ab24	ldrh	w3, [x8]
000000000030ab28	add	x0, sp, #0x40
000000000030ab2c	add	x4, sp, #0x28
000000000030ab30	mov	x1, x22
000000000030ab34	mov	x2, #0x0
000000000030ab38	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000030ab3c	add	x1, sp, #0x40
000000000030ab40	mov	x0, x19
000000000030ab44	bl	__Z6XMLPutR11XMLDataSinkRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000030ab48	ldrsb	w8, [sp, #0x57]
000000000030ab4c	tbz	w8, #0x1f, 0x30ab58
000000000030ab50	ldr	x0, [sp, #0x40]
000000000030ab54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ab58	ldr	x0, [x19]
000000000030ab5c	adrp	x1, 1551 ; 0x919000
000000000030ab60	add	x1, x1, #0x69f ; literal pool for: "</"
000000000030ab64	mov	w2, #0x2
000000000030ab68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ab6c	adrp	x1, 1547 ; 0x915000
000000000030ab70	add	x1, x1, #0x4a9 ; literal pool for: "s"
000000000030ab74	mov	w2, #0x1
000000000030ab78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ab7c	adrp	x1, 1547 ; 0x915000
000000000030ab80	add	x1, x1, #0xe09 ; literal pool for: ">"
000000000030ab84	mov	w2, #0x1
000000000030ab88	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ab8c	ldp	x28, x8, [x21, #0x1a0]
000000000030ab90	cmp	x28, x8
000000000030ab94	b.eq	0x30aed4
000000000030ab98	adrp	x23, 1547 ; 0x915000
000000000030ab9c	add	x23, x23, #0x4a9 ; literal pool for: "s"
000000000030aba0	adrp	x24, 1547 ; 0x915000
000000000030aba4	add	x24, x24, #0x6c1 ; literal pool for: " "
000000000030aba8	adrp	x26, 1547 ; 0x915000
000000000030abac	add	x26, x26, #0x6c3 ; literal pool for: "=\""
000000000030abb0	fmov	d8, #20.00000000
000000000030abb4	adrp	x20, 1547 ; 0x915000
000000000030abb8	add	x20, x20, #0x2e4 ; literal pool for: "\""
000000000030abbc	adrp	x22, 1547 ; 0x915000
000000000030abc0	add	x22, x22, #0xe09 ; literal pool for: ">"
000000000030abc4	ldr	x0, [x19]
000000000030abc8	adrp	x1, 1547 ; 0x915000
000000000030abcc	add	x1, x1, #0xe07 ; literal pool for: "<"
000000000030abd0	mov	w2, #0x1
000000000030abd4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030abd8	mov	x1, x23
000000000030abdc	mov	w2, #0x1
000000000030abe0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030abe4	mov	x1, x24
000000000030abe8	mov	w2, #0x1
000000000030abec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030abf0	adrp	x1, 1557 ; 0x91f000
000000000030abf4	add	x1, x1, #0xba0 ; literal pool for: "font"
000000000030abf8	mov	w2, #0x4
000000000030abfc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ac00	mov	x1, x26
000000000030ac04	mov	w2, #0x2
000000000030ac08	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ac0c	ldrh	w8, [x28, #0x2]
000000000030ac10	mov	w9, #0xffff
000000000030ac14	cmp	w8, w9
000000000030ac18	csinv	w1, w8, wzr, ne
000000000030ac1c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000030ac20	adrp	x1, 1561 ; 0x923000
000000000030ac24	add	x1, x1, #0xa33 ; literal pool for: "\" "
000000000030ac28	mov	w2, #0x2
000000000030ac2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ac30	adrp	x1, 1557 ; 0x91f000
000000000030ac34	add	x1, x1, #0xba5 ; literal pool for: "size"
000000000030ac38	mov	w2, #0x4
000000000030ac3c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ac40	mov	x1, x26
000000000030ac44	mov	w2, #0x2
000000000030ac48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ac4c	ldr	h0, [x28, #0x6]
000000000030ac50	ucvtf	d0, d0
000000000030ac54	fdiv	d0, d0, d8
000000000030ac58	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000030ac5c	mov	x1, x20
000000000030ac60	mov	w2, #0x1
000000000030ac64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ac68	ldrh	w8, [x28, #0x8]
000000000030ac6c	cmp	w8, #0x3
000000000030ac70	b.eq	0x30ad04
000000000030ac74	ldr	x0, [x19]
000000000030ac78	mov	x1, x24
000000000030ac7c	mov	w2, #0x1
000000000030ac80	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ac84	adrp	x1, 1551 ; 0x919000
000000000030ac88	add	x1, x1, #0x689 ; literal pool for: "color"
000000000030ac8c	mov	w2, #0x5
000000000030ac90	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ac94	mov	x1, x26
000000000030ac98	mov	w2, #0x2
000000000030ac9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030aca0	ldrh	w1, [x28, #0x8]
000000000030aca4	bl	0x888fbc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEt
000000000030aca8	mov	x1, x20
000000000030acac	mov	w2, #0x1
000000000030acb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030acb4	ldrb	w8, [x28, #0xc]
000000000030acb8	cbz	w8, 0x30ad04
000000000030acbc	ldr	x0, [x19]
000000000030acc0	mov	x1, x24
000000000030acc4	mov	w2, #0x1
000000000030acc8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030accc	adrp	x1, 1547 ; 0x915000
000000000030acd0	add	x1, x1, #0x406 ; literal pool for: "alpha"
000000000030acd4	mov	w2, #0x5
000000000030acd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030acdc	mov	x1, x26
000000000030ace0	mov	w2, #0x2
000000000030ace4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ace8	ldrsh	w8, [x28, #0xa]
000000000030acec	cmn	w8, #0x1
000000000030acf0	cset	w1, eq
000000000030acf4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000030acf8	mov	x1, x20
000000000030acfc	mov	w2, #0x1
000000000030ad00	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ad04	ldrh	w8, [x28, #0x4]
000000000030ad08	cbz	w8, 0x30ad4c
000000000030ad0c	ldr	x0, [x19]
000000000030ad10	mov	x1, x24
000000000030ad14	mov	w2, #0x1
000000000030ad18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ad1c	adrp	x1, 1557 ; 0x91f000
000000000030ad20	add	x1, x1, #0xbaa ; literal pool for: "face"
000000000030ad24	mov	w2, #0x4
000000000030ad28	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ad2c	mov	x1, x26
000000000030ad30	mov	w2, #0x2
000000000030ad34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ad38	ldrh	w1, [x28, #0x4]
000000000030ad3c	bl	0x888fbc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEt
000000000030ad40	mov	x1, x20
000000000030ad44	mov	w2, #0x1
000000000030ad48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ad4c	ldr	x0, [x19]
000000000030ad50	mov	x1, x22
000000000030ad54	mov	w2, #0x1
000000000030ad58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000030ad5c	add	x25, x28, #0xe
000000000030ad60	ldr	x8, [x21, #0x1a8]
000000000030ad64	cmp	x25, x8
000000000030ad68	b.eq	0x30ad80
000000000030ad6c	ldrh	w8, [x28, #0xe]
000000000030ad70	ldrh	w9, [x28]
000000000030ad74	sub	x27, x8, x9
000000000030ad78	cbnz	x27, 0x30ad9c
000000000030ad7c	b	0x30ae88
000000000030ad80	ldrsb	w8, [x21, #0x19f]
000000000030ad84	tbnz	w8, #0x1f, 0x30ad94
000000000030ad88	and	x27, x8, #0xff
000000000030ad8c	cbnz	x27, 0x30ad9c
000000000030ad90	b	0x30ae88
000000000030ad94	ldr	x27, [x21, #0x190]
000000000030ad98	cbz	x27, 0x30ae88
000000000030ad9c	ldrh	w8, [x28]
000000000030ada0	ldrb	w9, [x21, #0x19f]
000000000030ada4	sxtb	w10, w9
000000000030ada8	ldr	x11, [x21, #0x190]
000000000030adac	cmp	w10, #0x0
000000000030adb0	csel	x9, x11, x9, lt
000000000030adb4	cmp	x9, x8
000000000030adb8	b.ls	0x30ae88
000000000030adbc	ldrh	w1, [x28, #0x2]
000000000030adc0	stp	xzr, xzr, [sp, #0x28]
000000000030adc4	str	xzr, [sp, #0x38]
000000000030adc8	adrp	x8, 1760 ; 0x9ea000
000000000030adcc	ldr	x8, [x8, #0x208]
000000000030add0	cbz	x8, 0x30adf0
000000000030add4	adrp	x8, 1760 ; 0x9ea000
000000000030add8	ldr	x8, [x8, #0x1f8]
000000000030addc	ldr	x0, [x8, #0x10]
000000000030ade0	bl	__ZNK12CDXFontTable10LookupFontEi
000000000030ade4	add	x1, x0, #0x8
000000000030ade8	add	x0, sp, #0x28
000000000030adec	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000030adf0	ldrh	w2, [x28]
000000000030adf4	add	x0, sp, #0x10
000000000030adf8	add	x4, sp, #0x58
000000000030adfc	ldr	x1, [sp, #0x8]
000000000030ae00	mov	x3, x27
000000000030ae04	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000030ae08	adrp	x8, 1760 ; 0x9ea000
000000000030ae0c	ldr	x8, [x8, #0x208]
000000000030ae10	cbz	x8, 0x30ae38
000000000030ae14	ldrh	w1, [x28, #0x2]
000000000030ae18	adrp	x8, 1760 ; 0x9ea000
000000000030ae1c	ldr	x8, [x8, #0x1f8]
000000000030ae20	ldr	x0, [x8, #0x10]
000000000030ae24	bl	__ZNK12CDXFontTable10LookupFontEi
000000000030ae28	ldr	w2, [x0, #0x4]
000000000030ae2c	b	0x30ae3c
000000000030ae30	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000030ae34	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000030ae38	mov	w2, #0x0
000000000030ae3c	add	x8, sp, #0x40
000000000030ae40	add	x0, sp, #0x28
000000000030ae44	add	x1, sp, #0x10
000000000030ae48	bl	__Z15StringToUnicodeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_10CDXCharSet
000000000030ae4c	ldrsb	w8, [sp, #0x27]
000000000030ae50	tbz	w8, #0x1f, 0x30ae5c
000000000030ae54	ldr	x0, [sp, #0x10]
000000000030ae58	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ae5c	ldrsb	w8, [sp, #0x3f]
000000000030ae60	tbz	w8, #0x1f, 0x30ae6c
000000000030ae64	ldr	x0, [sp, #0x28]
000000000030ae68	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ae6c	add	x1, sp, #0x40
000000000030ae70	mov	x0, x19
000000000030ae74	bl	__Z6XMLPutR11XMLDataSinkRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000030ae78	ldrsb	w8, [sp, #0x57]
000000000030ae7c	tbz	w8, #0x1f, 0x30ae88
000000000030ae80	ldr	x0, [sp, #0x40]
000000000030ae84	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ae88	ldr	x0, [x19]
; ... (truncated 84 instructions)
```

### `CDXText::FinalizeTextAfterRead(CDXFontTable const&)`

- **符号原名**：`__ZN7CDXText21FinalizeTextAfterReadERK12CDXFontTable`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
000000000030afec	sub	sp, sp, #0xe0
000000000030aff0	stp	x22, x21, [sp, #0xb0]
000000000030aff4	stp	x20, x19, [sp, #0xc0]
000000000030aff8	stp	x29, x30, [sp, #0xd0]
000000000030affc	add	x29, sp, #0xd0
000000000030b000	mov	x22, x1
000000000030b004	mov	x19, x0
000000000030b008	adrp	x8, 1689 ; 0x9a4000
000000000030b00c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000030b010	ldr	x8, [x8]
000000000030b014	stur	x8, [x29, #-0x28]
000000000030b018	movi.2d	v0, #0000000000000000
000000000030b01c	stp	q0, q0, [sp, #0x60]
000000000030b020	str	q0, [sp, #0x50]
000000000030b024	add	x20, x0, #0x188
000000000030b028	ldrsb	w8, [x0, #0x19f]
000000000030b02c	tbnz	w8, #0x1f, 0x30b0a4
000000000030b030	and	x8, x8, #0xff
000000000030b034	cbz	x8, 0x30b0ac
000000000030b038	adrp	x8, 1722 ; 0x9c5000
000000000030b03c	add	x8, x8, #0xe48
000000000030b040	sub	x21, x29, #0x48
000000000030b044	stur	x8, [x29, #-0x48]
000000000030b048	stur	x21, [x29, #-0x30]
000000000030b04c	add	x8, sp, #0x20
000000000030b050	sub	x1, x29, #0x48
000000000030b054	mov	x0, x20
000000000030b058	bl	__ZN12_GLOBAL__N_132ConvertTextEncodingWithConverterERK9CDXStringRKNSt3__18functionIFNS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKSA_RK8CDXStyleEEE
000000000030b05c	ldr	q0, [sp, #0x20]
000000000030b060	str	q0, [sp, #0x50]
000000000030b064	ldr	x8, [sp, #0x30]
000000000030b068	str	x8, [sp, #0x60]
000000000030b06c	strb	wzr, [sp, #0x37]
000000000030b070	strb	wzr, [sp, #0x20]
000000000030b074	ldr	x8, [sp, #0x48]
000000000030b078	ldur	q0, [sp, #0x38]
000000000030b07c	stur	q0, [sp, #0x68]
000000000030b080	str	x8, [sp, #0x78]
000000000030b084	stp	xzr, xzr, [sp, #0x40]
000000000030b088	str	xzr, [sp, #0x38]
000000000030b08c	ldur	x0, [x29, #-0x30]
000000000030b090	cmp	x0, x21
000000000030b094	b.eq	0x30b18c
000000000030b098	cbz	x0, 0x30b1a0
000000000030b09c	mov	w8, #0x5
000000000030b0a0	b	0x30b194
000000000030b0a4	ldr	x8, [x19, #0x190]
000000000030b0a8	cbnz	x8, 0x30b038
000000000030b0ac	ldrh	w1, [x19, #0x9e]
000000000030b0b0	mov	x0, x22
000000000030b0b4	bl	__ZNK12CDXFontTable17EncodingForFontIDEi
000000000030b0b8	cbnz	w0, 0x30b0c8
000000000030b0bc	ldrh	w1, [x19, #0x96]
000000000030b0c0	mov	x0, x22
000000000030b0c4	bl	__ZNK12CDXFontTable17EncodingForFontIDEi
000000000030b0c8	str	w0, [sp]
000000000030b0cc	mov	x8, sp
000000000030b0d0	add	x21, x8, #0x8
000000000030b0d4	stp	xzr, xzr, [sp, #0x10]
000000000030b0d8	str	xzr, [sp, #0x8]
000000000030b0dc	ldp	x1, x2, [x22]
000000000030b0e0	sub	x8, x2, x1
000000000030b0e4	asr	x3, x8, #5
000000000030b0e8	mov	x0, x21
000000000030b0ec	bl	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000030b0f0	mov	w0, #0x28
000000000030b0f4	bl	0x889298 ; symbol stub for: __Znwm
000000000030b0f8	mov	x22, x0
000000000030b0fc	adrp	x8, 1722 ; 0x9c5000
000000000030b100	add	x8, x8, #0xdb8
000000000030b104	str	x8, [x0]
000000000030b108	ldr	w8, [sp]
000000000030b10c	str	w8, [x0, #0x8]
000000000030b110	stp	xzr, xzr, [x0, #0x18]
000000000030b114	str	xzr, [x0, #0x10]!
000000000030b118	ldp	x1, x2, [sp, #0x8]
000000000030b11c	sub	x8, x2, x1
000000000030b120	asr	x3, x8, #5
000000000030b124	bl	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000030b128	add	x0, x19, #0x158
000000000030b12c	stur	x22, [x29, #-0x30]
000000000030b130	add	x8, sp, #0x20
000000000030b134	sub	x1, x29, #0x48
000000000030b138	bl	__ZN12_GLOBAL__N_132ConvertTextEncodingWithConverterERK9CDXStringRKNSt3__18functionIFNS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKSA_RK8CDXStyleEEE
000000000030b13c	ldr	q0, [sp, #0x20]
000000000030b140	str	q0, [sp, #0x50]
000000000030b144	ldr	x8, [sp, #0x30]
000000000030b148	str	x8, [sp, #0x60]
000000000030b14c	strb	wzr, [sp, #0x37]
000000000030b150	strb	wzr, [sp, #0x20]
000000000030b154	ldr	x8, [sp, #0x48]
000000000030b158	ldur	q0, [sp, #0x38]
000000000030b15c	stur	q0, [sp, #0x68]
000000000030b160	str	x8, [sp, #0x78]
000000000030b164	stp	xzr, xzr, [sp, #0x40]
000000000030b168	str	xzr, [sp, #0x38]
000000000030b16c	ldr	x8, [x22]
000000000030b170	ldr	x8, [x8, #0x28]
000000000030b174	mov	x0, x22
000000000030b178	blr	x8
000000000030b17c	stur	x21, [x29, #-0x50]
000000000030b180	sub	x0, x29, #0x50
000000000030b184	bl	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030b188	b	0x30b1a0
000000000030b18c	mov	w8, #0x4
000000000030b190	sub	x0, x29, #0x48
000000000030b194	ldr	x9, [x0]
000000000030b198	ldr	x8, [x9, x8, lsl #3]
000000000030b19c	blr	x8
000000000030b1a0	ldrb	w8, [sp, #0x67]
000000000030b1a4	sxtb	w9, w8
000000000030b1a8	ldr	x10, [sp, #0x58]
000000000030b1ac	cmp	w9, #0x0
000000000030b1b0	csel	x2, x10, x8, lt
000000000030b1b4	ldrb	w10, [x19, #0x19f]
000000000030b1b8	sxtb	w9, w10
000000000030b1bc	ldr	x11, [x19, #0x190]
000000000030b1c0	cmp	w9, #0x0
000000000030b1c4	csel	x10, x11, x10, lt
000000000030b1c8	cmp	x2, x10
000000000030b1cc	b.ne	0x30b21c
000000000030b1d0	ldr	x10, [x20]
000000000030b1d4	cmp	w9, #0x0
000000000030b1d8	csel	x1, x10, x20, lt
000000000030b1dc	tbnz	w8, #0x7, 0x30b210
000000000030b1e0	cbz	x2, 0x30b224
000000000030b1e4	sub	x8, x8, #0x1
000000000030b1e8	add	x9, sp, #0x50
000000000030b1ec	ldrb	w10, [x9], #0x1
000000000030b1f0	ldrb	w11, [x1], #0x1
000000000030b1f4	cmp	w10, w11
000000000030b1f8	ccmp	x8, #0x0, #0x4, eq
000000000030b1fc	sub	x8, x8, #0x1
000000000030b200	b.ne	0x30b1ec
000000000030b204	cmp	w10, w11
000000000030b208	b.ne	0x30b21c
000000000030b20c	b	0x30b224
000000000030b210	ldr	x0, [sp, #0x50]
000000000030b214	bl	0x88967c ; symbol stub for: _memcmp
000000000030b218	cbz	w0, 0x30b224
000000000030b21c	add	x0, x19, #0x138
000000000030b220	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
000000000030b224	add	x21, sp, #0x50
000000000030b228	add	x1, sp, #0x50
000000000030b22c	mov	x0, x20
000000000030b230	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000030b234	cmp	x20, x21
000000000030b238	b.eq	0x30b264
000000000030b23c	add	x0, x19, #0x1a0
000000000030b240	ldp	x1, x2, [sp, #0x68]
000000000030b244	sub	x8, x2, x1
000000000030b248	asr	x8, x8, #1
000000000030b24c	mov	x9, #0x6db7
000000000030b250	movk	x9, #0xb6db, lsl #16
000000000030b254	movk	x9, #0xdb6d, lsl #32
000000000030b258	movk	x9, #0x6db6, lsl #48
000000000030b25c	mul	x3, x8, x9
000000000030b260	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000030b264	ldr	x0, [sp, #0x68]
000000000030b268	cbz	x0, 0x30b274
000000000030b26c	str	x0, [sp, #0x70]
000000000030b270	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030b274	ldrsb	w8, [sp, #0x67]
000000000030b278	tbz	w8, #0x1f, 0x30b284
000000000030b27c	ldr	x0, [sp, #0x50]
000000000030b280	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030b284	ldur	x8, [x29, #-0x28]
000000000030b288	adrp	x9, 1689 ; 0x9a4000
000000000030b28c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000030b290	ldr	x9, [x9]
000000000030b294	cmp	x9, x8
000000000030b298	b.ne	0x30b2b0
000000000030b29c	ldp	x29, x30, [sp, #0xd0]
000000000030b2a0	ldp	x20, x19, [sp, #0xc0]
000000000030b2a4	ldp	x22, x21, [sp, #0xb0]
000000000030b2a8	add	sp, sp, #0xe0
000000000030b2ac	ret
000000000030b2b0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000030b2b4	mov	x19, x0
000000000030b2b8	ldr	x8, [x22]
000000000030b2bc	ldr	x8, [x8, #0x28]
000000000030b2c0	mov	x0, x22
000000000030b2c4	blr	x8
000000000030b2c8	b	0x30b2e0
000000000030b2cc	mov	x19, x0
000000000030b2d0	mov	x0, x22
000000000030b2d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030b2d8	b	0x30b2e0
000000000030b2dc	mov	x19, x0
000000000030b2e0	stur	x21, [x29, #-0x50]
000000000030b2e4	sub	x0, x29, #0x50
000000000030b2e8	bl	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030b2ec	b	0x30b330
000000000030b2f0	b	0x30b32c
000000000030b2f4	b	0x30b32c
000000000030b2f8	mov	x19, x0
000000000030b2fc	ldur	x0, [x29, #-0x30]
000000000030b300	cmp	x0, x21
000000000030b304	b.ne	0x30b314
000000000030b308	mov	w8, #0x4
000000000030b30c	sub	x0, x29, #0x48
000000000030b310	b	0x30b31c
000000000030b314	cbz	x0, 0x30b330
000000000030b318	mov	w8, #0x5
000000000030b31c	ldr	x9, [x0]
000000000030b320	ldr	x8, [x9, x8, lsl #3]
000000000030b324	blr	x8
000000000030b328	b	0x30b330
000000000030b32c	mov	x19, x0
000000000030b330	add	x0, sp, #0x50
000000000030b334	bl	__ZN9CDXStringD1Ev
000000000030b338	mov	x0, x19
000000000030b33c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXText::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CDXText17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：206 行

```asm
000000000030a12c	sub	sp, sp, #0x170
000000000030a130	stp	x22, x21, [sp, #0x140]
000000000030a134	stp	x20, x19, [sp, #0x150]
000000000030a138	stp	x29, x30, [sp, #0x160]
000000000030a13c	add	x29, sp, #0x160
000000000030a140	mov	x19, x0
000000000030a144	sub	w8, w1, #0x701
000000000030a148	cmp	w8, #0x9
000000000030a14c	b.hi	0x30a180
000000000030a150	adrp	x9, 1623 ; 0x961000
000000000030a154	add	x9, x9, #0xe81
000000000030a158	adr	x10, #16
000000000030a15c	ldrb	w11, [x9, x8]
000000000030a160	add	x10, x10, x11, lsl #2
000000000030a164	br	x10
000000000030a168	adrp	x0, 1771 ; 0x9f5000
000000000030a16c	add	x0, x0, #0x698
000000000030a170	mov	x1, x2
000000000030a174	bl	__ZN10XMLPutEnumI20CDXTextJustificationE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000030a178	str	w0, [x19, #0x14c]
000000000030a17c	b	0x30a434
000000000030a180	cmp	w1, #0x205
000000000030a184	b.ne	0x30a1ac
000000000030a188	ldrsb	w8, [x2, #0x17]
000000000030a18c	ldr	x9, [x2]
000000000030a190	cmp	w8, #0x0
000000000030a194	csel	x0, x9, x2, lt
000000000030a198	mov	x1, #0x0
000000000030a19c	mov	w2, #0xa
000000000030a1a0	bl	0x889c28 ; symbol stub for: _strtoul
000000000030a1a4	str	w0, [x19, #0x140]
000000000030a1a8	b	0x30a434
000000000030a1ac	mov	x0, x19
000000000030a1b0	ldp	x29, x30, [sp, #0x160]
000000000030a1b4	ldp	x20, x19, [sp, #0x150]
000000000030a1b8	ldp	x22, x21, [sp, #0x140]
000000000030a1bc	add	sp, sp, #0x170
000000000030a1c0	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000030a1c4	ldrsb	w8, [x2, #0x17]
000000000030a1c8	tbnz	w8, #0x1f, 0x30a2fc
000000000030a1cc	and	w8, w8, #0xff
000000000030a1d0	cmp	w8, #0x4
000000000030a1d4	b.eq	0x30a3dc
000000000030a1d8	cmp	w8, #0x8
000000000030a1dc	b.eq	0x30a32c
000000000030a1e0	b	0x30a3f8
000000000030a1e4	ldrsb	w8, [x2, #0x17]
000000000030a1e8	ldr	x9, [x2]
000000000030a1ec	cmp	w8, #0x0
000000000030a1f0	csel	x0, x9, x2, lt
000000000030a1f4	bl	0x889430 ; symbol stub for: _atof
000000000030a1f8	fcvtzs	w8, d0, #0x10
000000000030a1fc	str	w8, [x19, #0x148]
000000000030a200	b	0x30a434
000000000030a204	add	x20, sp, #0x10
000000000030a208	add	x0, sp, #0x10
000000000030a20c	mov	x1, x2
000000000030a210	mov	w2, #0x8
000000000030a214	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000030a218	add	x19, x19, #0x138
000000000030a21c	mov	x0, x19
000000000030a220	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
000000000030a224	mov	w0, #0x18
000000000030a228	bl	0x889298 ; symbol stub for: __Znwm
000000000030a22c	stp	xzr, xzr, [x0]
000000000030a230	str	xzr, [x0, #0x10]
000000000030a234	str	x0, [x19]
000000000030a238	mov	x8, sp
000000000030a23c	add	x1, x8, #0x8
000000000030a240	str	x20, [sp]
000000000030a244	add	x0, sp, #0x10
000000000030a248	bl	0x888ee4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERt
000000000030a24c	ldr	x8, [x0]
000000000030a250	ldur	x8, [x8, #-0x18]
000000000030a254	add	x8, x0, x8
000000000030a258	ldrb	w8, [x8, #0x20]
000000000030a25c	mov	w9, #0x5
000000000030a260	tst	w8, w9
000000000030a264	b.eq	0x30a350
000000000030a268	mov	x1, #0x0
000000000030a26c	str	xzr, [sp]
000000000030a270	b	0x30a354
000000000030a274	adrp	x0, 1754 ; 0x9e4000
000000000030a278	add	x0, x0, #0x160
000000000030a27c	mov	x1, x2
000000000030a280	bl	__ZN10XMLPutEnumI15CDXLabelDisplayE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000030a284	str	w0, [x19, #0x150]
000000000030a288	b	0x30a434
000000000030a28c	ldrsb	w8, [x2, #0x17]
000000000030a290	tbnz	w8, #0x1f, 0x30a2ac
000000000030a294	and	w8, w8, #0xff
000000000030a298	cmp	w8, #0x3
000000000030a29c	b.eq	0x30a40c
000000000030a2a0	cmp	w8, #0x4
000000000030a2a4	b.eq	0x30a2e8
000000000030a2a8	b	0x30a3d4
000000000030a2ac	ldr	x8, [x2, #0x8]
000000000030a2b0	cmp	x8, #0x3
000000000030a2b4	b.ne	0x30a2dc
000000000030a2b8	ldr	x9, [x2]
000000000030a2bc	ldrh	w10, [x9]
000000000030a2c0	mov	w11, #0x6579
000000000030a2c4	eor	w10, w10, w11
000000000030a2c8	ldrb	w9, [x9, #0x2]
000000000030a2cc	mov	w11, #0x73
000000000030a2d0	eor	w9, w9, w11
000000000030a2d4	orr	w9, w10, w9
000000000030a2d8	cbz	w9, 0x30a448
000000000030a2dc	cmp	x8, #0x4
000000000030a2e0	b.ne	0x30a3d4
000000000030a2e4	ldr	x2, [x2]
000000000030a2e8	ldr	w8, [x2]
000000000030a2ec	mov	w9, #0x7274
000000000030a2f0	movk	w9, #0x6575, lsl #16
000000000030a2f4	cmp	w8, w9
000000000030a2f8	b	0x30a42c
000000000030a2fc	ldr	x8, [x2, #0x8]
000000000030a300	cmp	x8, #0x4
000000000030a304	b.ne	0x30a320
000000000030a308	ldr	x9, [x2]
000000000030a30c	ldr	w9, [x9]
000000000030a310	mov	w10, #0x7561
000000000030a314	movk	w10, #0x6f74, lsl #16
000000000030a318	cmp	w9, w10
000000000030a31c	b.eq	0x30a3f0
000000000030a320	ldr	x2, [x2]
000000000030a324	cmp	x8, #0x8
000000000030a328	b.ne	0x30a3f8
000000000030a32c	ldr	x8, [x2]
000000000030a330	mov	x9, #0x6176
000000000030a334	movk	x9, #0x6972, lsl #16
000000000030a338	movk	x9, #0x6261, lsl #32
000000000030a33c	movk	x9, #0x656c, lsl #48
000000000030a340	cmp	x8, x9
000000000030a344	b.ne	0x30a3f8
000000000030a348	str	wzr, [x19, #0x144]
000000000030a34c	b	0x30a434
000000000030a350	ldr	x1, [sp]
000000000030a354	ldr	x5, [x19]
000000000030a358	ldr	x2, [sp, #0x8]
000000000030a35c	sub	x8, x29, #0x38
000000000030a360	sub	x0, x29, #0x40
000000000030a364	mov	x3, #0x0
000000000030a368	mov	x4, #0x0
000000000030a36c	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_16istream_iteratorItcNS_11char_traitsIcEElEES7_NS_20back_insert_iteratorINS_6vectorItNS_9allocatorItEEEEEEEENS_4pairIT_T1_EESF_T0_SG_
000000000030a370	adrp	x20, 1690 ; 0x9a4000
000000000030a374	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000030a378	ldr	x8, [x20]
000000000030a37c	str	x8, [sp, #0x10]
000000000030a380	ldr	x9, [x20, #0x18]
000000000030a384	ldur	x8, [x8, #-0x18]
000000000030a388	add	x21, sp, #0x10
000000000030a38c	str	x9, [x21, x8]
000000000030a390	add	x19, x21, #0x10
000000000030a394	adrp	x8, 1742 ; 0x9d8000
000000000030a398	add	x8, x8, #0x750
000000000030a39c	add	x8, x8, #0x10
000000000030a3a0	str	x8, [sp, #0x20]
000000000030a3a4	ldrsb	w8, [sp, #0x77]
000000000030a3a8	tbz	w8, #0x1f, 0x30a3b4
000000000030a3ac	ldr	x0, [sp, #0x60]
000000000030a3b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030a3b4	mov	x0, x19
000000000030a3b8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000030a3bc	add	x1, x20, #0x8
000000000030a3c0	add	x0, sp, #0x10
000000000030a3c4	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000030a3c8	add	x0, x21, #0x78
000000000030a3cc	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000030a3d0	b	0x30a434
000000000030a3d4	mov	w8, #0x0
000000000030a3d8	b	0x30a430
000000000030a3dc	ldr	w8, [x2]
000000000030a3e0	mov	w9, #0x7561
000000000030a3e4	movk	w9, #0x6f74, lsl #16
000000000030a3e8	cmp	w8, w9
000000000030a3ec	b.ne	0x30a3f8
000000000030a3f0	mov	w8, #0x1
000000000030a3f4	b	0x30a404
000000000030a3f8	mov	x0, x2
000000000030a3fc	bl	0x889430 ; symbol stub for: _atof
000000000030a400	fcvtzs	w8, d0, #0x10
000000000030a404	str	w8, [x19, #0x144]
000000000030a408	b	0x30a434
000000000030a40c	ldrh	w8, [x2]
000000000030a410	mov	w9, #0x6579
000000000030a414	eor	w8, w8, w9
000000000030a418	ldrb	w9, [x2, #0x2]
000000000030a41c	mov	w10, #0x73
000000000030a420	eor	w9, w9, w10
000000000030a424	orr	w8, w8, w9
000000000030a428	cmp	w8, #0x0
000000000030a42c	cset	w8, eq
000000000030a430	strb	w8, [x19, #0x154]
000000000030a434	ldp	x29, x30, [sp, #0x160]
000000000030a438	ldp	x20, x19, [sp, #0x150]
000000000030a43c	ldp	x22, x21, [sp, #0x140]
000000000030a440	add	sp, sp, #0x170
000000000030a444	ret
000000000030a448	mov	w8, #0x1
000000000030a44c	b	0x30a430
000000000030a450	mov	x19, x0
000000000030a454	add	x0, sp, #0x10
000000000030a458	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000030a45c	mov	x0, x19
000000000030a460	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXText::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN7CDXText14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：167 行

```asm
0000000000309e30	stp	x22, x21, [sp, #-0x30]!
0000000000309e34	stp	x20, x19, [sp, #0x10]
0000000000309e38	stp	x29, x30, [sp, #0x20]
0000000000309e3c	add	x29, sp, #0x20
0000000000309e40	mov	x21, x3
0000000000309e44	mov	x20, x1
0000000000309e48	mov	x19, x0
0000000000309e4c	sub	w8, w2, #0x700
0000000000309e50	cmp	w8, #0xa
0000000000309e54	b.hi	0x309e8c
0000000000309e58	adrp	x9, 1624 ; 0x961000
0000000000309e5c	add	x9, x9, #0xe6d
0000000000309e60	adr	x10, #16
0000000000309e64	ldrb	w11, [x9, x8]
0000000000309e68	add	x10, x10, x11, lsl #2
0000000000309e6c	br	x10
0000000000309e70	add	x0, x19, #0x158
0000000000309e74	mov	x1, x20
0000000000309e78	mov	x2, x21
0000000000309e7c	ldp	x29, x30, [sp, #0x20]
0000000000309e80	ldp	x20, x19, [sp, #0x10]
0000000000309e84	ldp	x22, x21, [sp], #0x30
0000000000309e88	b	__ZN9CDXString4ReadER13CDXDataSourcem
0000000000309e8c	cmp	w2, #0x205
0000000000309e90	b.ne	0x309ea8
0000000000309e94	mov	x0, x20
0000000000309e98	mov	x1, x21
0000000000309e9c	bl	__ZN13CDXDataSource7GetUINTEm
0000000000309ea0	str	w0, [x19, #0x140]
0000000000309ea4	b	0x30a054
0000000000309ea8	mov	x0, x19
0000000000309eac	mov	x1, x20
0000000000309eb0	mov	x3, x21
0000000000309eb4	ldp	x29, x30, [sp, #0x20]
0000000000309eb8	ldp	x20, x19, [sp, #0x10]
0000000000309ebc	ldp	x22, x21, [sp], #0x30
0000000000309ec0	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
0000000000309ec4	mov	x0, x20
0000000000309ec8	mov	x1, x21
0000000000309ecc	bl	__ZN13CDXDataSource6GetINTEm
0000000000309ed0	str	w0, [x19, #0x14c]
0000000000309ed4	b	0x30a054
0000000000309ed8	mov	x0, x20
0000000000309edc	mov	x1, x21
0000000000309ee0	bl	__ZN13CDXDataSource7GetUINTEm
0000000000309ee4	str	w0, [x19, #0x144]
0000000000309ee8	cmp	x21, #0x2
0000000000309eec	b.ne	0x30a054
0000000000309ef0	cmp	w0, #0x2
0000000000309ef4	b.lo	0x30a054
0000000000309ef8	lsl	w8, w0, #16
0000000000309efc	mov	w9, #0x6667
0000000000309f00	movk	w9, #0x6666, lsl #16
0000000000309f04	smull	x8, w8, w9
0000000000309f08	lsr	x9, x8, #63
0000000000309f0c	asr	x8, x8, #35
0000000000309f10	add	w8, w8, w9
0000000000309f14	str	w8, [x19, #0x144]
0000000000309f18	b	0x30a054
0000000000309f1c	add	x0, x19, #0x188
0000000000309f20	mov	x1, x20
0000000000309f24	mov	x2, x21
0000000000309f28	bl	__ZN9CDXString4ReadER13CDXDataSourcem
0000000000309f2c	ldrsb	w8, [x19, #0x16f]
0000000000309f30	tbnz	w8, #0x1f, 0x30a010
0000000000309f34	strb	wzr, [x19, #0x158]
0000000000309f38	strb	wzr, [x19, #0x16f]
0000000000309f3c	b	0x30a01c
0000000000309f40	cbz	x21, 0x30a028
0000000000309f44	mov	x0, x20
0000000000309f48	mov	x1, x21
0000000000309f4c	bl	__ZN13CDXDataSource7GetUINTEm
0000000000309f50	cmp	w0, #0x0
0000000000309f54	cset	w8, ne
0000000000309f58	b	0x30a02c
0000000000309f5c	mov	x0, x20
0000000000309f60	mov	x1, x21
0000000000309f64	bl	__ZN13CDXDataSource7GetUINTEm
0000000000309f68	str	w0, [x19, #0x148]
0000000000309f6c	cmp	x21, #0x2
0000000000309f70	b.ne	0x30a054
0000000000309f74	lsl	w8, w0, #16
0000000000309f78	str	w8, [x19, #0x148]
0000000000309f7c	b	0x30a054
0000000000309f80	mov	x0, x20
0000000000309f84	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000309f88	ubfiz	x8, x0, #1, #32
0000000000309f8c	add	x8, x8, #0x2
0000000000309f90	cmp	x8, x21
0000000000309f94	b.ne	0x30a06c
0000000000309f98	mov	w21, w0
0000000000309f9c	add	x0, x19, #0x138
0000000000309fa0	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
0000000000309fa4	mov	w0, #0x18
0000000000309fa8	bl	0x889298 ; symbol stub for: __Znwm
0000000000309fac	stp	xzr, xzr, [x0, #0x8]
0000000000309fb0	str	xzr, [x0]
0000000000309fb4	str	x0, [x19, #0x138]
0000000000309fb8	mov	x1, x21
0000000000309fbc	mov	x2, x20
0000000000309fc0	ldp	x29, x30, [sp, #0x20]
0000000000309fc4	ldp	x20, x19, [sp, #0x10]
0000000000309fc8	ldp	x22, x21, [sp], #0x30
0000000000309fcc	b	__Z12CDXReadItemsINSt3__16vectorItNS0_9allocatorItEEEEEvRT_mR13CDXDataSource
0000000000309fd0	mov	x0, x20
0000000000309fd4	mov	x1, x21
0000000000309fd8	bl	__ZN13CDXDataSource7GetUINTEm
0000000000309fdc	str	w0, [x19, #0x150]
0000000000309fe0	subs	w8, w0, #0x7
0000000000309fe4	b.lt	0x30a054
0000000000309fe8	cmp	w8, #0x8
0000000000309fec	b.hi	0x30a054
0000000000309ff0	adrp	x9, 1624 ; 0x961000
0000000000309ff4	add	x9, x9, #0xe78
0000000000309ff8	adr	x10, #16
0000000000309ffc	ldrb	w11, [x9, x8]
000000000030a000	add	x10, x10, x11, lsl #2
000000000030a004	br	x10
000000000030a008	mov	w8, #0x1
000000000030a00c	b	0x30a050
000000000030a010	ldr	x8, [x19, #0x158]
000000000030a014	strb	wzr, [x8]
000000000030a018	str	xzr, [x19, #0x160]
000000000030a01c	ldr	x8, [x19, #0x170]
000000000030a020	str	x8, [x19, #0x178]
000000000030a024	b	0x30a054
000000000030a028	mov	w8, #0x1
000000000030a02c	strb	w8, [x19, #0x154]
000000000030a030	b	0x30a054
000000000030a034	mov	w8, #0x2
000000000030a038	b	0x30a050
000000000030a03c	mov	w8, #0x3
000000000030a040	b	0x30a050
000000000030a044	mov	w8, #0x4
000000000030a048	b	0x30a050
000000000030a04c	mov	w8, #0x5
000000000030a050	str	w8, [x19, #0x150]
000000000030a054	ldp	x29, x30, [sp, #0x20]
000000000030a058	ldp	x20, x19, [sp, #0x10]
000000000030a05c	ldp	x22, x21, [sp], #0x30
000000000030a060	ret
000000000030a064	str	wzr, [x19, #0x150]
000000000030a068	b	0x30a054
000000000030a06c	mov	w0, #0x28
000000000030a070	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000030a074	mov	x20, x0
000000000030a078	ldr	w21, [x19, #0x8]
000000000030a07c	ldr	x8, [x19]
000000000030a080	ldr	x8, [x8, #0x60]
000000000030a084	mov	x0, x19
000000000030a088	blr	x8
000000000030a08c	mov	x2, x0
000000000030a090	mov	x0, x20
000000000030a094	mov	x1, x21
000000000030a098	mov	w3, #0x704
000000000030a09c	bl	__ZN17invalid_cdx_errorC1Eitt
000000000030a0a0	adrp	x1, 1692 ; 0x9a6000
000000000030a0a4	add	x1, x1, #0x310
000000000030a0a8	adrp	x2, -699 ; 0x4f000
000000000030a0ac	add	x2, x2, #0xbe4
000000000030a0b0	mov	x0, x20
000000000030a0b4	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000030a0b8	mov	x19, x0
000000000030a0bc	mov	x0, x20
000000000030a0c0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000030a0c4	mov	x0, x19
000000000030a0c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXText::PrepareTextForWrite(CDXFontTable const&)`

- **符号原名**：`__ZN7CDXText19PrepareTextForWriteERK12CDXFontTable`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：158 行

```asm
000000000030b648	sub	sp, sp, #0xb0
000000000030b64c	stp	x28, x27, [sp, #0x50]
000000000030b650	stp	x26, x25, [sp, #0x60]
000000000030b654	stp	x24, x23, [sp, #0x70]
000000000030b658	stp	x22, x21, [sp, #0x80]
000000000030b65c	stp	x20, x19, [sp, #0x90]
000000000030b660	stp	x29, x30, [sp, #0xa0]
000000000030b664	add	x29, sp, #0xa0
000000000030b668	str	x1, [sp, #0x8]
000000000030b66c	mov	x20, x0
000000000030b670	ldrsb	w8, [x0, #0x16f]
000000000030b674	tbnz	w8, #0x1f, 0x30b684
000000000030b678	strb	wzr, [x20, #0x158]
000000000030b67c	strb	wzr, [x20, #0x16f]
000000000030b680	b	0x30b690
000000000030b684	ldr	x8, [x20, #0x158]
000000000030b688	strb	wzr, [x8]
000000000030b68c	str	xzr, [x20, #0x160]
000000000030b690	add	x21, x20, #0x158
000000000030b694	ldr	x8, [x20, #0x170]
000000000030b698	str	x8, [x20, #0x178]
000000000030b69c	ldrh	w1, [x20, #0x9e]
000000000030b6a0	ldr	x0, [sp, #0x8]
000000000030b6a4	bl	__ZNK12CDXFontTable17EncodingForFontIDEi
000000000030b6a8	mov	x22, x0
000000000030b6ac	cbnz	w0, 0x30b6c0
000000000030b6b0	ldrh	w1, [x20, #0x96]
000000000030b6b4	ldr	x0, [sp, #0x8]
000000000030b6b8	bl	__ZNK12CDXFontTable17EncodingForFontIDEi
000000000030b6bc	mov	x22, x0
000000000030b6c0	add	x23, x20, #0x188
000000000030b6c4	ldp	x8, x9, [x20, #0x1a0]
000000000030b6c8	subs	x9, x9, x8
000000000030b6cc	b.eq	0x30b838
000000000030b6d0	mov	x25, #0x0
000000000030b6d4	mov	x26, #0x0
000000000030b6d8	asr	x9, x9, #1
000000000030b6dc	mov	x10, #0x6db7
000000000030b6e0	movk	x10, #0xb6db, lsl #16
000000000030b6e4	movk	x10, #0xdb6d, lsl #32
000000000030b6e8	movk	x10, #0x6db6, lsl #48
000000000030b6ec	mul	x9, x9, x10
000000000030b6f0	mov	x27, #0x100000000
000000000030b6f4	add	x26, x26, #0x1
000000000030b6f8	cmp	x26, x9
000000000030b6fc	b.hs	0x30b714
000000000030b700	asr	x9, x27, #32
000000000030b704	mov	w10, #0xe
000000000030b708	smull	x9, w9, w10
000000000030b70c	ldrh	w28, [x8, x9]
000000000030b710	b	0x30b728
000000000030b714	ldrsb	w9, [x20, #0x19f]
000000000030b718	tbnz	w9, #0x1f, 0x30b724
000000000030b71c	and	x28, x9, #0xff
000000000030b720	b	0x30b728
000000000030b724	ldr	x28, [x20, #0x190]
000000000030b728	add	x8, x8, x25
000000000030b72c	ldrh	w19, [x8]
000000000030b730	ldur	x9, [x8, #0x6]
000000000030b734	ldr	x8, [x8]
000000000030b738	str	x8, [sp, #0x28]
000000000030b73c	stur	x9, [sp, #0x2e]
000000000030b740	ubfx	x1, x8, #16, #16
000000000030b744	mov	x24, x22
000000000030b748	mov	w8, #0xffff
000000000030b74c	cmp	w1, w8
000000000030b750	b.eq	0x30b760
000000000030b754	ldr	x0, [sp, #0x8]
000000000030b758	bl	__ZNK12CDXFontTable17EncodingForFontIDEi
000000000030b75c	mov	x24, x0
000000000030b760	ldrsb	w9, [x20, #0x19f]
000000000030b764	mov	x8, x23
000000000030b768	tbz	w9, #0x1f, 0x30b770
000000000030b76c	ldr	x8, [x23]
000000000030b770	add	x1, x8, x19
000000000030b774	add	x2, x8, x28
000000000030b778	sub	x3, x28, x19
000000000030b77c	add	x0, sp, #0x38
000000000030b780	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__init_with_sizeB8ue170006INS_11__wrap_iterIPKcEESA_EEvT_T0_m
000000000030b784	add	x8, sp, #0x10
000000000030b788	add	x0, sp, #0x38
000000000030b78c	mov	w1, #0xfde9
000000000030b790	mov	x2, x24
000000000030b794	bl	__Z15TranscodeStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE10CDXCharSetS8_
000000000030b798	ldrb	w9, [sp, #0x27]
000000000030b79c	sxtb	w8, w9
000000000030b7a0	ldr	x10, [sp, #0x18]
000000000030b7a4	cmp	w8, #0x0
000000000030b7a8	csel	x9, x10, x9, lt
000000000030b7ac	cbz	x9, 0x30b7e4
000000000030b7b0	ldrsb	w8, [x20, #0x16f]
000000000030b7b4	tbnz	w8, #0x1f, 0x30b7c0
000000000030b7b8	and	x8, x8, #0xff
000000000030b7bc	b	0x30b7c4
000000000030b7c0	ldr	x8, [x20, #0x160]
000000000030b7c4	strh	w8, [sp, #0x28]
000000000030b7c8	add	x1, sp, #0x10
000000000030b7cc	mov	x0, x21
000000000030b7d0	bl	__ZN9CDXStringpLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000030b7d4	add	x1, sp, #0x28
000000000030b7d8	mov	x0, x21
000000000030b7dc	bl	__ZN9CDXString8AddStyleERK8CDXStyle
000000000030b7e0	ldrb	w8, [sp, #0x27]
000000000030b7e4	tbz	w8, #0x7, 0x30b7f0
000000000030b7e8	ldr	x0, [sp, #0x10]
000000000030b7ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030b7f0	ldrsb	w8, [sp, #0x4f]
000000000030b7f4	tbz	w8, #0x1f, 0x30b800
000000000030b7f8	ldr	x0, [sp, #0x38]
000000000030b7fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030b800	ldp	x8, x9, [x20, #0x1a0]
000000000030b804	sub	x9, x9, x8
000000000030b808	asr	x9, x9, #1
000000000030b80c	mov	x10, #0x6db7
000000000030b810	movk	x10, #0xb6db, lsl #16
000000000030b814	movk	x10, #0xdb6d, lsl #32
000000000030b818	movk	x10, #0x6db6, lsl #48
000000000030b81c	mul	x9, x9, x10
000000000030b820	mov	x10, #0x100000000
000000000030b824	add	x27, x27, x10
000000000030b828	add	x25, x25, #0xe
000000000030b82c	cmp	x26, x9
000000000030b830	b.lo	0x30b6f4
000000000030b834	b	0x30b868
000000000030b838	add	x8, sp, #0x38
000000000030b83c	mov	x0, x23
000000000030b840	mov	w1, #0xfde9
000000000030b844	mov	x2, x22
000000000030b848	bl	__Z15TranscodeStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE10CDXCharSetS8_
000000000030b84c	add	x1, sp, #0x38
000000000030b850	mov	x0, x21
000000000030b854	bl	__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000030b858	ldrsb	w8, [sp, #0x4f]
000000000030b85c	tbz	w8, #0x1f, 0x30b868
000000000030b860	ldr	x0, [sp, #0x38]
000000000030b864	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030b868	ldp	x29, x30, [sp, #0xa0]
000000000030b86c	ldp	x20, x19, [sp, #0x90]
000000000030b870	ldp	x22, x21, [sp, #0x80]
000000000030b874	ldp	x24, x23, [sp, #0x70]
000000000030b878	ldp	x26, x25, [sp, #0x60]
000000000030b87c	ldp	x28, x27, [sp, #0x50]
000000000030b880	add	sp, sp, #0xb0
000000000030b884	ret
000000000030b888	b	0x30b88c
000000000030b88c	mov	x19, x0
000000000030b890	b	0x30b8a8
000000000030b894	mov	x19, x0
000000000030b898	ldrsb	w8, [sp, #0x27]
000000000030b89c	tbz	w8, #0x1f, 0x30b8a8
000000000030b8a0	ldr	x0, [sp, #0x10]
000000000030b8a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030b8a8	ldrsb	w8, [sp, #0x4f]
000000000030b8ac	tbz	w8, #0x1f, 0x30b8b8
000000000030b8b0	ldr	x0, [sp, #0x38]
000000000030b8b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030b8b8	mov	x0, x19
000000000030b8bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXText::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK7CDXText17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：126 行

```asm
000000000030a520	stp	x22, x21, [sp, #-0x30]!
000000000030a524	stp	x20, x19, [sp, #0x10]
000000000030a528	stp	x29, x30, [sp, #0x20]
000000000030a52c	add	x29, sp, #0x20
000000000030a530	mov	x19, x1
000000000030a534	mov	x20, x0
000000000030a538	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
000000000030a53c	ldr	w2, [x20, #0x140]
000000000030a540	cbz	w2, 0x30a550
000000000030a544	mov	x0, x19
000000000030a548	mov	w1, #0x205
000000000030a54c	bl	__ZN11CDXDataSink12PutAttributeEtj
000000000030a550	ldr	w8, [x20, #0x14c]
000000000030a554	cbz	w8, 0x30a568
000000000030a558	and	w2, w8, #0xff
000000000030a55c	mov	x0, x19
000000000030a560	mov	w1, #0x701
000000000030a564	bl	__ZN11CDXDataSink12PutAttributeEth
000000000030a568	ldr	w8, [x20, #0x144]
000000000030a56c	cmp	w8, #0x1
000000000030a570	b.ne	0x30a57c
000000000030a574	mov	w2, #0x1
000000000030a578	b	0x30a5a0
000000000030a57c	scvtf	d0, w8
000000000030a580	fmov	d1, #20.00000000
000000000030a584	fmul	d0, d0, d1
000000000030a588	mov	x8, #0x3ef0000000000000
000000000030a58c	fmov	d1, x8
000000000030a590	fmul	d0, d0, d1
000000000030a594	fmov	d1, #0.50000000
000000000030a598	fadd	d0, d0, d1
000000000030a59c	fcvtzs	w2, d0
000000000030a5a0	mov	x0, x19
000000000030a5a4	mov	w1, #0x702
000000000030a5a8	bl	__ZN11CDXDataSink12PutAttributeEts
000000000030a5ac	ldr	w8, [x20, #0x148]
000000000030a5b0	cbz	w8, 0x30a5dc
000000000030a5b4	scvtf	d0, w8
000000000030a5b8	mov	x8, #0x3ef0000000000000
000000000030a5bc	fmov	d1, x8
000000000030a5c0	fmul	d0, d0, d1
000000000030a5c4	fmov	d1, #0.50000000
000000000030a5c8	fadd	d0, d0, d1
000000000030a5cc	fcvtzs	w2, d0
000000000030a5d0	mov	x0, x19
000000000030a5d4	mov	w1, #0x703
000000000030a5d8	bl	__ZN11CDXDataSink12PutAttributeEts
000000000030a5dc	ldr	w8, [x20, #0x150]
000000000030a5e0	cbz	w8, 0x30a5f4
000000000030a5e4	and	w2, w8, #0xff
000000000030a5e8	mov	x0, x19
000000000030a5ec	mov	w1, #0x705
000000000030a5f0	bl	__ZN11CDXDataSink12PutAttributeEth
000000000030a5f4	ldr	x8, [x20, #0x138]
000000000030a5f8	cbz	x8, 0x30a674
000000000030a5fc	ldp	x9, x8, [x8]
000000000030a600	cmp	x9, x8
000000000030a604	b.eq	0x30a674
000000000030a608	mov	x0, x19
000000000030a60c	mov	w1, #0x704
000000000030a610	bl	__ZN11CDXDataSink3PutEt
000000000030a614	ldr	x8, [x20, #0x138]
000000000030a618	ldr	w9, [x8, #0x8]
000000000030a61c	ldr	w8, [x8]
000000000030a620	sub	w8, w9, w8
000000000030a624	and	w8, w8, #0xfffe
000000000030a628	add	w8, w8, #0x2
000000000030a62c	and	w1, w8, #0xfffe
000000000030a630	mov	x0, x19
000000000030a634	bl	__ZN11CDXDataSink3PutEt
000000000030a638	ldr	x8, [x20, #0x138]
000000000030a63c	ldr	w9, [x8, #0x8]
000000000030a640	ldr	w8, [x8]
000000000030a644	sub	w8, w9, w8
000000000030a648	ubfx	w1, w8, #1, #16
000000000030a64c	mov	x0, x19
000000000030a650	bl	__ZN11CDXDataSink3PutEt
000000000030a654	ldr	x8, [x20, #0x138]
000000000030a658	ldp	x21, x22, [x8]
000000000030a65c	cmp	x21, x22
000000000030a660	b.eq	0x30a674
000000000030a664	ldrh	w1, [x21], #0x2
000000000030a668	mov	x0, x19
000000000030a66c	bl	__ZN11CDXDataSink3PutEt
000000000030a670	b	0x30a65c
000000000030a674	ldrsb	w8, [x20, #0x16f]
000000000030a678	tbnz	w8, #0x1f, 0x30a6f0
000000000030a67c	and	x8, x8, #0xff
000000000030a680	cbz	x8, 0x30a69c
000000000030a684	add	x2, x20, #0x158
000000000030a688	ldr	x8, [x19]
000000000030a68c	ldr	x8, [x8, #0x18]
000000000030a690	mov	x0, x19
000000000030a694	mov	w1, #0x700
000000000030a698	blr	x8
000000000030a69c	ldrsb	w8, [x20, #0x19f]
000000000030a6a0	tbnz	w8, #0x1f, 0x30a6fc
000000000030a6a4	and	x8, x8, #0xff
000000000030a6a8	cbz	x8, 0x30a6c4
000000000030a6ac	add	x2, x20, #0x188
000000000030a6b0	ldr	x8, [x19]
000000000030a6b4	ldr	x8, [x8, #0x18]
000000000030a6b8	mov	x0, x19
000000000030a6bc	mov	w1, #0x709
000000000030a6c0	blr	x8
000000000030a6c4	ldrb	w8, [x20, #0x154]
000000000030a6c8	cbz	w8, 0x30a708
000000000030a6cc	mov	x0, x19
000000000030a6d0	mov	w1, #0x70a
000000000030a6d4	bl	__ZN11CDXDataSink3PutEt
000000000030a6d8	mov	x0, x19
000000000030a6dc	mov	w1, #0x0
000000000030a6e0	ldp	x29, x30, [sp, #0x20]
000000000030a6e4	ldp	x20, x19, [sp, #0x10]
000000000030a6e8	ldp	x22, x21, [sp], #0x30
000000000030a6ec	b	__ZN11CDXDataSink3PutEt
000000000030a6f0	ldr	x8, [x20, #0x160]
000000000030a6f4	cbnz	x8, 0x30a684
000000000030a6f8	b	0x30a69c
000000000030a6fc	ldr	x8, [x20, #0x190]
000000000030a700	cbnz	x8, 0x30a6ac
000000000030a704	b	0x30a6c4
000000000030a708	ldp	x29, x30, [sp, #0x20]
000000000030a70c	ldp	x20, x19, [sp, #0x10]
000000000030a710	ldp	x22, x21, [sp], #0x30
000000000030a714	ret
```

### `CDXText::CDXText(CDXText const&)`

- **符号原名**：`__ZN7CDXTextC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：107 行

```asm
0000000000309b5c	stp	x22, x21, [sp, #-0x30]!
0000000000309b60	stp	x20, x19, [sp, #0x10]
0000000000309b64	stp	x29, x30, [sp, #0x20]
0000000000309b68	add	x29, sp, #0x20
0000000000309b6c	mov	x20, x1
0000000000309b70	mov	x19, x0
0000000000309b74	bl	__ZN16CDXGraphicObjectC2ERKS_
0000000000309b78	adrp	x8, 1724 ; 0x9c5000
0000000000309b7c	add	x8, x8, #0xcf8
0000000000309b80	str	x8, [x0]
0000000000309b84	ldr	x22, [x20, #0x138]
0000000000309b88	cbz	x22, 0x309bb4
0000000000309b8c	mov	w0, #0x18
0000000000309b90	bl	0x889298 ; symbol stub for: __Znwm
0000000000309b94	mov	x21, x0
0000000000309b98	stp	xzr, xzr, [x0, #0x8]
0000000000309b9c	str	xzr, [x0]
0000000000309ba0	ldp	x1, x2, [x22]
0000000000309ba4	sub	x8, x2, x1
0000000000309ba8	asr	x3, x8, #1
0000000000309bac	bl	__ZNSt3__16vectorItNS_9allocatorItEEE16__init_with_sizeB8ue170006IPtS5_EEvT_T0_m
0000000000309bb0	b	0x309bb8
0000000000309bb4	mov	x21, #0x0
0000000000309bb8	str	x21, [x19, #0x138]
0000000000309bbc	ldr	q0, [x20, #0x140]
0000000000309bc0	str	q0, [x19, #0x140]
0000000000309bc4	ldr	w8, [x20, #0x150]
0000000000309bc8	str	w8, [x19, #0x150]
0000000000309bcc	ldrb	w8, [x20, #0x154]
0000000000309bd0	strb	w8, [x19, #0x154]
0000000000309bd4	add	x21, x19, #0x158
0000000000309bd8	ldrsb	w8, [x20, #0x16f]
0000000000309bdc	tbnz	w8, #0x1f, 0x309bf8
0000000000309be0	add	x8, x20, #0x158
0000000000309be4	ldr	q0, [x8]
0000000000309be8	ldr	x8, [x8, #0x10]
0000000000309bec	str	x8, [x21, #0x10]
0000000000309bf0	str	q0, [x21]
0000000000309bf4	b	0x309c04
0000000000309bf8	ldp	x1, x2, [x20, #0x158]
0000000000309bfc	mov	x0, x21
0000000000309c00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000309c04	add	x0, x19, #0x170
0000000000309c08	stp	xzr, xzr, [x19, #0x178]
0000000000309c0c	str	xzr, [x19, #0x170]
0000000000309c10	ldp	x1, x2, [x20, #0x170]
0000000000309c14	sub	x8, x2, x1
0000000000309c18	asr	x8, x8, #1
0000000000309c1c	mov	x9, #0x6db7
0000000000309c20	movk	x9, #0xb6db, lsl #16
0000000000309c24	movk	x9, #0xdb6d, lsl #32
0000000000309c28	movk	x9, #0x6db6, lsl #48
0000000000309c2c	mul	x3, x8, x9
0000000000309c30	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000309c34	add	x22, x19, #0x188
0000000000309c38	ldrsb	w8, [x20, #0x19f]
0000000000309c3c	tbnz	w8, #0x1f, 0x309c58
0000000000309c40	add	x8, x20, #0x188
0000000000309c44	ldr	q0, [x8]
0000000000309c48	ldr	x8, [x8, #0x10]
0000000000309c4c	str	x8, [x22, #0x10]
0000000000309c50	str	q0, [x22]
0000000000309c54	b	0x309c64
0000000000309c58	ldp	x1, x2, [x20, #0x188]
0000000000309c5c	mov	x0, x22
0000000000309c60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000309c64	add	x0, x19, #0x1a0
0000000000309c68	stp	xzr, xzr, [x19, #0x1a8]
0000000000309c6c	str	xzr, [x19, #0x1a0]
0000000000309c70	ldp	x1, x2, [x20, #0x1a0]
0000000000309c74	sub	x8, x2, x1
0000000000309c78	asr	x8, x8, #1
0000000000309c7c	mov	x9, #0x6db7
0000000000309c80	movk	x9, #0xb6db, lsl #16
0000000000309c84	movk	x9, #0xdb6d, lsl #32
0000000000309c88	movk	x9, #0x6db6, lsl #48
0000000000309c8c	mul	x3, x8, x9
0000000000309c90	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000309c94	mov	x0, x19
0000000000309c98	ldp	x29, x30, [sp, #0x20]
0000000000309c9c	ldp	x20, x19, [sp, #0x10]
0000000000309ca0	ldp	x22, x21, [sp], #0x30
0000000000309ca4	ret
0000000000309ca8	mov	x20, x0
0000000000309cac	b	0x309cd0
0000000000309cb0	mov	x20, x0
0000000000309cb4	mov	x0, x21
0000000000309cb8	b	0x309cec
0000000000309cbc	mov	x20, x0
0000000000309cc0	ldrsb	w8, [x19, #0x19f]
0000000000309cc4	tbz	w8, #0x1f, 0x309cd0
0000000000309cc8	ldr	x0, [x22]
0000000000309ccc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000309cd0	mov	x0, x21
0000000000309cd4	bl	__ZN9CDXStringD1Ev
0000000000309cd8	b	0x309cf8
0000000000309cdc	mov	x20, x0
0000000000309ce0	ldrsb	w8, [x19, #0x16f]
0000000000309ce4	tbz	w8, #0x1f, 0x309cf8
0000000000309ce8	ldr	x0, [x21]
0000000000309cec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000309cf0	b	0x309cf8
0000000000309cf4	mov	x20, x0
0000000000309cf8	mov	x0, x19
0000000000309cfc	bl	__ZN16CDXGraphicObjectD2Ev
0000000000309d00	mov	x0, x20
0000000000309d04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXText::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK7CDXText18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
000000000030a718	sub	sp, sp, #0x40
000000000030a71c	stp	x20, x19, [sp, #0x20]
000000000030a720	stp	x29, x30, [sp, #0x30]
000000000030a724	add	x29, sp, #0x30
000000000030a728	mov	x19, x1
000000000030a72c	mov	x20, x0
000000000030a730	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
000000000030a734	ldr	w8, [x20, #0x140]
000000000030a738	cbz	w8, 0x30a74c
000000000030a73c	add	x2, x20, #0x140
000000000030a740	mov	x0, x19
000000000030a744	mov	w1, #0x205
000000000030a748	bl	__Z17CDXMLPutAttributeIjEvR11XMLDataSinktRKT_
000000000030a74c	ldr	w8, [x20, #0x14c]
000000000030a750	cbz	w8, 0x30a764
000000000030a754	add	x2, x20, #0x14c
000000000030a758	mov	x0, x19
000000000030a75c	mov	w1, #0x701
000000000030a760	bl	__Z17CDXMLPutAttributeI20CDXTextJustificationEvR11XMLDataSinktRKT_
000000000030a764	ldr	w8, [x20, #0x144]
000000000030a768	cbz	w8, 0x30a7d4
000000000030a76c	cmp	w8, #0x1
000000000030a770	b.ne	0x30a798
000000000030a774	adrp	x1, 1561 ; 0x923000
000000000030a778	add	x1, x1, #0xa25 ; literal pool for: "auto"
000000000030a77c	add	x0, sp, #0x8
000000000030a780	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000030a784	add	x2, sp, #0x8
000000000030a788	mov	x0, x19
000000000030a78c	mov	w1, #0x702
000000000030a790	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000030a794	b	0x30a7c4
000000000030a798	scvtf	d0, w8
000000000030a79c	mov	x8, #0x3ef0000000000000
000000000030a7a0	fmov	d1, x8
000000000030a7a4	fmul	d0, d0, d1
000000000030a7a8	add	x8, sp, #0x8
000000000030a7ac	mov	w0, #0x2
000000000030a7b0	bl	__Z16CDXValueToStringdi
000000000030a7b4	add	x2, sp, #0x8
000000000030a7b8	mov	x0, x19
000000000030a7bc	mov	w1, #0x702
000000000030a7c0	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000030a7c4	ldrsb	w8, [sp, #0x1f]
000000000030a7c8	tbz	w8, #0x1f, 0x30a7d4
000000000030a7cc	ldr	x0, [sp, #0x8]
000000000030a7d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030a7d4	ldr	w8, [x20, #0x148]
000000000030a7d8	cbz	w8, 0x30a818
000000000030a7dc	scvtf	d0, w8
000000000030a7e0	mov	x8, #0x3ef0000000000000
000000000030a7e4	fmov	d1, x8
000000000030a7e8	fmul	d0, d0, d1
000000000030a7ec	add	x8, sp, #0x8
000000000030a7f0	mov	w0, #0x2
000000000030a7f4	bl	__Z16CDXValueToStringdi
000000000030a7f8	add	x2, sp, #0x8
000000000030a7fc	mov	x0, x19
000000000030a800	mov	w1, #0x703
000000000030a804	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000030a808	ldrsb	w8, [sp, #0x1f]
000000000030a80c	tbz	w8, #0x1f, 0x30a818
000000000030a810	ldr	x0, [sp, #0x8]
000000000030a814	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030a818	ldr	w8, [x20, #0x150]
000000000030a81c	cbz	w8, 0x30a830
000000000030a820	add	x2, x20, #0x150
000000000030a824	mov	x0, x19
000000000030a828	mov	w1, #0x705
000000000030a82c	bl	__Z17CDXMLPutAttributeI15CDXLabelDisplayEvR11XMLDataSinktRKT_
000000000030a830	ldr	x2, [x20, #0x138]
000000000030a834	cbz	x2, 0x30a850
000000000030a838	ldp	x8, x9, [x2]
000000000030a83c	cmp	x8, x9
000000000030a840	b.eq	0x30a850
000000000030a844	mov	x0, x19
000000000030a848	mov	w1, #0x704
000000000030a84c	bl	__Z17CDXMLPutAttributeINSt3__16vectorItNS0_9allocatorItEEEEEvR11XMLDataSinktRKT_
000000000030a850	ldrb	w8, [x20, #0x154]
000000000030a854	cbz	w8, 0x30a868
000000000030a858	mov	x0, x19
000000000030a85c	mov	w1, #0x70a
000000000030a860	mov	w2, #0x1
000000000030a864	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
000000000030a868	ldp	x29, x30, [sp, #0x30]
000000000030a86c	ldp	x20, x19, [sp, #0x20]
000000000030a870	add	sp, sp, #0x40
000000000030a874	ret
000000000030a878	b	0x30a880
000000000030a87c	b	0x30a880
000000000030a880	mov	x19, x0
000000000030a884	ldrsb	w8, [sp, #0x1f]
000000000030a888	tbz	w8, #0x1f, 0x30a894
000000000030a88c	ldr	x0, [sp, #0x8]
000000000030a890	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030a894	mov	x0, x19
000000000030a898	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXText::CDXText(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CDXTextC2EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
0000000000309a0c	sub	sp, sp, #0x60
0000000000309a10	stp	x22, x21, [sp, #0x30]
0000000000309a14	stp	x20, x19, [sp, #0x40]
0000000000309a18	stp	x29, x30, [sp, #0x50]
0000000000309a1c	add	x29, sp, #0x50
0000000000309a20	mov	x21, x2
0000000000309a24	mov	x2, x1
0000000000309a28	mov	x19, x0
0000000000309a2c	mov	w1, #0x8006
0000000000309a30	bl	__ZN16CDXGraphicObjectC2Eti
0000000000309a34	adrp	x8, 1724 ; 0x9c5000
0000000000309a38	add	x8, x8, #0xcf8
0000000000309a3c	str	x8, [x0]
0000000000309a40	add	x8, x0, #0x138
0000000000309a44	stp	xzr, xzr, [x0, #0x140]
0000000000309a48	add	x20, x0, #0x158
0000000000309a4c	str	xzr, [x0, #0x138]
0000000000309a50	stur	xzr, [x8, #0x15]
0000000000309a54	movi.2d	v0, #0000000000000000
0000000000309a58	stp	q0, q0, [x20]
0000000000309a5c	stp	q0, q0, [x20, #0x20]
0000000000309a60	stp	q0, q0, [x20, #0x40]
0000000000309a64	mov	x0, sp
0000000000309a68	mov	x1, x21
0000000000309a6c	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000309a70	mov	x1, sp
0000000000309a74	mov	x0, x19
0000000000309a78	bl	__ZN7CDXText7SetTextERK9CDXString
0000000000309a7c	ldr	x0, [sp, #0x18]
0000000000309a80	cbz	x0, 0x309a8c
0000000000309a84	str	x0, [sp, #0x20]
0000000000309a88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000309a8c	ldrsb	w8, [sp, #0x17]
0000000000309a90	tbz	w8, #0x1f, 0x309a9c
0000000000309a94	ldr	x0, [sp]
0000000000309a98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000309a9c	mov	x0, x19
0000000000309aa0	ldp	x29, x30, [sp, #0x50]
0000000000309aa4	ldp	x20, x19, [sp, #0x40]
0000000000309aa8	ldp	x22, x21, [sp, #0x30]
0000000000309aac	add	sp, sp, #0x60
0000000000309ab0	ret
0000000000309ab4	mov	x21, x0
0000000000309ab8	mov	x0, sp
0000000000309abc	bl	__ZN9CDXStringD1Ev
0000000000309ac0	b	0x309ac8
0000000000309ac4	mov	x21, x0
0000000000309ac8	add	x0, x19, #0x188
0000000000309acc	bl	__ZN9CDXStringD1Ev
0000000000309ad0	mov	x0, x20
0000000000309ad4	bl	__ZN9CDXStringD1Ev
0000000000309ad8	mov	x0, x19
0000000000309adc	bl	__ZN16CDXGraphicObjectD2Ev
0000000000309ae0	mov	x0, x21
0000000000309ae4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXText::~CDXText()`

- **符号原名**：`__ZN7CDXTextD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000309d0c	stp	x20, x19, [sp, #-0x20]!
0000000000309d10	stp	x29, x30, [sp, #0x10]
0000000000309d14	add	x29, sp, #0x10
0000000000309d18	mov	x19, x0
0000000000309d1c	adrp	x8, 1724 ; 0x9c5000
0000000000309d20	add	x8, x8, #0xcf8
0000000000309d24	str	x8, [x0]
0000000000309d28	add	x0, x0, #0x138
0000000000309d2c	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
0000000000309d30	ldr	x0, [x19, #0x1a0]
0000000000309d34	cbz	x0, 0x309d40
0000000000309d38	str	x0, [x19, #0x1a8]
0000000000309d3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000309d40	ldrsb	w8, [x19, #0x19f]
0000000000309d44	tbz	w8, #0x1f, 0x309d50
0000000000309d48	ldr	x0, [x19, #0x188]
0000000000309d4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000309d50	ldr	x0, [x19, #0x170]
0000000000309d54	cbz	x0, 0x309d60
0000000000309d58	str	x0, [x19, #0x178]
0000000000309d5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000309d60	ldrsb	w8, [x19, #0x16f]
0000000000309d64	tbz	w8, #0x1f, 0x309d70
0000000000309d68	ldr	x0, [x19, #0x158]
0000000000309d6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000309d70	mov	x0, x19
0000000000309d74	ldp	x29, x30, [sp, #0x10]
0000000000309d78	ldp	x20, x19, [sp], #0x20
0000000000309d7c	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXText::SetText(CDXString const&)`

- **符号原名**：`__ZN7CDXText7SetTextERK9CDXString`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000309ae8	stp	x22, x21, [sp, #-0x30]!
0000000000309aec	stp	x20, x19, [sp, #0x10]
0000000000309af0	stp	x29, x30, [sp, #0x20]
0000000000309af4	add	x29, sp, #0x20
0000000000309af8	mov	x19, x1
0000000000309afc	mov	x20, x0
0000000000309b00	add	x21, x0, #0x188
0000000000309b04	mov	x0, x21
0000000000309b08	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000309b0c	cmp	x21, x19
0000000000309b10	b.eq	0x309b48
0000000000309b14	add	x0, x20, #0x1a0
0000000000309b18	ldp	x1, x2, [x19, #0x18]
0000000000309b1c	sub	x8, x2, x1
0000000000309b20	asr	x8, x8, #1
0000000000309b24	mov	x9, #0x6db7
0000000000309b28	movk	x9, #0xb6db, lsl #16
0000000000309b2c	movk	x9, #0xdb6d, lsl #32
0000000000309b30	movk	x9, #0x6db6, lsl #48
0000000000309b34	mul	x3, x8, x9
0000000000309b38	ldp	x29, x30, [sp, #0x20]
0000000000309b3c	ldp	x20, x19, [sp, #0x10]
0000000000309b40	ldp	x22, x21, [sp], #0x30
0000000000309b44	b	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000309b48	ldp	x29, x30, [sp, #0x20]
0000000000309b4c	ldp	x20, x19, [sp, #0x10]
0000000000309b50	ldp	x22, x21, [sp], #0x30
0000000000309b54	ret
```

### `CDXText::Clone() const`

- **符号原名**：`__ZNK7CDXText5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000309dd8	stp	x20, x19, [sp, #-0x20]!
0000000000309ddc	stp	x29, x30, [sp, #0x10]
0000000000309de0	add	x29, sp, #0x10
0000000000309de4	mov	x20, x0
0000000000309de8	mov	w0, #0x1b8
0000000000309dec	bl	0x889298 ; symbol stub for: __Znwm
0000000000309df0	mov	x19, x0
0000000000309df4	mov	x1, x20
0000000000309df8	bl	__ZN7CDXTextC2ERKS_
0000000000309dfc	mov	x0, x19
0000000000309e00	ldp	x29, x30, [sp, #0x10]
0000000000309e04	ldp	x20, x19, [sp], #0x20
0000000000309e08	ret
0000000000309e0c	mov	x20, x0
0000000000309e10	mov	x0, x19
0000000000309e14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000309e18	mov	x0, x20
0000000000309e1c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXText::~CDXText()`

- **符号原名**：`__ZN7CDXTextD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000309dc4	stp	x29, x30, [sp, #-0x10]!
0000000000309dc8	mov	x29, sp
0000000000309dcc	bl	__ZN7CDXTextD2Ev
0000000000309dd0	ldp	x29, x30, [sp], #0x10
0000000000309dd4	b	0x889280 ; symbol stub for: __ZdlPv
```


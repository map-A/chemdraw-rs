# 类反汇编规范：`SVG`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SVG::StartElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 35 | Complex |
| `SVG::EndElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 72 | Complex |
| `SVG::EndEmptyElement()` | 33 | Complex |
| `SVG::Transform(ccMatrix const&)` | 105 | Complex |
| `SVG::ObjectRefFromID(unsigned int)` | 59 | Complex |
| `SVG::EncodeTextContent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 83 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SVG::Transform(ccMatrix const&)`

- **符号原名**：`__ZN3SVG9TransformERK8ccMatrix`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
000000000019be74	sub	sp, sp, #0x150
000000000019be78	stp	x22, x21, [sp, #0x120]
000000000019be7c	stp	x20, x19, [sp, #0x130]
000000000019be80	stp	x29, x30, [sp, #0x140]
000000000019be84	add	x29, sp, #0x140
000000000019be88	mov	x21, x0
000000000019be8c	mov	x19, x8
000000000019be90	add	x20, sp, #0x8
000000000019be94	add	x0, sp, #0x8
000000000019be98	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000019be9c	add	x20, x20, #0x10
000000000019bea0	adrp	x1, 1153 ; 0x61c000
000000000019bea4	add	x1, x1, #0x357 ; literal pool for: "matrix("
000000000019bea8	mov	x0, x20
000000000019beac	mov	w2, #0x7
000000000019beb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019beb4	ldr	x8, [x21, #0x8]
000000000019beb8	ldr	d0, [x8]
000000000019bebc	mov	x0, x20
000000000019bec0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000019bec4	adrp	x1, 1146 ; 0x615000
000000000019bec8	add	x1, x1, #0x774 ; literal pool for: " "
000000000019becc	mov	w2, #0x1
000000000019bed0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019bed4	ldrsw	x8, [x21, #0x24]
000000000019bed8	ldr	x9, [x21, #0x8]
000000000019bedc	ldr	d0, [x9, x8, lsl #3]
000000000019bee0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000019bee4	adrp	x1, 1146 ; 0x615000
000000000019bee8	add	x1, x1, #0x774 ; literal pool for: " "
000000000019beec	mov	w2, #0x1
000000000019bef0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019bef4	ldr	x8, [x21, #0x8]
000000000019bef8	ldr	d0, [x8, #0x8]
000000000019befc	mov	x0, x20
000000000019bf00	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000019bf04	adrp	x1, 1146 ; 0x615000
000000000019bf08	add	x1, x1, #0x774 ; literal pool for: " "
000000000019bf0c	mov	w2, #0x1
000000000019bf10	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019bf14	ldrsw	x8, [x21, #0x24]
000000000019bf18	ldr	x9, [x21, #0x8]
000000000019bf1c	add	x8, x9, x8, lsl #3
000000000019bf20	ldr	d0, [x8, #0x8]
000000000019bf24	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000019bf28	adrp	x1, 1146 ; 0x615000
000000000019bf2c	add	x1, x1, #0x774 ; literal pool for: " "
000000000019bf30	mov	w2, #0x1
000000000019bf34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019bf38	ldr	x8, [x21, #0x8]
000000000019bf3c	ldr	d0, [x8, #0x10]
000000000019bf40	mov	x0, x20
000000000019bf44	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000019bf48	adrp	x1, 1146 ; 0x615000
000000000019bf4c	add	x1, x1, #0x774 ; literal pool for: " "
000000000019bf50	mov	w2, #0x1
000000000019bf54	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019bf58	ldrsw	x8, [x21, #0x24]
000000000019bf5c	ldr	x9, [x21, #0x8]
000000000019bf60	add	x8, x9, x8, lsl #3
000000000019bf64	ldr	d0, [x8, #0x10]
000000000019bf68	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000019bf6c	adrp	x1, 1146 ; 0x615000
000000000019bf70	add	x1, x1, #0x84 ; literal pool for: ")"
000000000019bf74	mov	x0, x20
000000000019bf78	mov	w2, #0x1
000000000019bf7c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019bf80	add	x21, sp, #0x8
000000000019bf84	add	x20, x21, #0x18
000000000019bf88	mov	x8, x19
000000000019bf8c	mov	x0, x20
000000000019bf90	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000019bf94	adrp	x19, 1247 ; 0x67a000
000000000019bf98	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000019bf9c	ldr	x8, [x19]
000000000019bfa0	str	x8, [sp, #0x8]
000000000019bfa4	ldur	x8, [x8, #-0x18]
000000000019bfa8	ldp	x9, x10, [x19, #0x40]
000000000019bfac	str	x9, [x21, x8]
000000000019bfb0	adrp	x8, 1247 ; 0x67a000
000000000019bfb4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000019bfb8	add	x8, x8, #0x10
000000000019bfbc	stp	x10, x8, [sp, #0x18]
000000000019bfc0	ldrsb	w8, [sp, #0x77]
000000000019bfc4	tbz	w8, #0x1f, 0x19bfd0
000000000019bfc8	ldr	x0, [sp, #0x60]
000000000019bfcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019bfd0	mov	x0, x20
000000000019bfd4	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000019bfd8	add	x1, x19, #0x8
000000000019bfdc	add	x19, sp, #0x8
000000000019bfe0	add	x0, sp, #0x8
000000000019bfe4	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000019bfe8	add	x0, x19, #0x80
000000000019bfec	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000019bff0	ldp	x29, x30, [sp, #0x140]
000000000019bff4	ldp	x20, x19, [sp, #0x130]
000000000019bff8	ldp	x22, x21, [sp, #0x120]
000000000019bffc	add	sp, sp, #0x150
000000000019c000	ret
000000000019c004	mov	x19, x0
000000000019c008	add	x0, sp, #0x8
000000000019c00c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000019c010	mov	x0, x19
000000000019c014	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVG::EncodeTextContent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN3SVG17EncodeTextContentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
000000000019c104	sub	sp, sp, #0x180
000000000019c108	stp	x22, x21, [sp, #0x150]
000000000019c10c	stp	x20, x19, [sp, #0x160]
000000000019c110	stp	x29, x30, [sp, #0x170]
000000000019c114	add	x29, sp, #0x170
000000000019c118	mov	x20, x0
000000000019c11c	mov	x19, x8
000000000019c120	add	x21, sp, #0x38
000000000019c124	add	x0, sp, #0x38
000000000019c128	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000019c12c	add	x8, x21, #0x10
000000000019c130	str	x8, [sp, #0x30]
000000000019c134	adrp	x1, 1144 ; 0x614000
000000000019c138	add	x1, x1, #0xcff ; literal pool for: ""
000000000019c13c	mov	x0, sp
000000000019c140	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c144	add	x8, sp, #0x18
000000000019c148	mov	x0, sp
000000000019c14c	mov	x1, x20
000000000019c150	mov	w2, #0x0
000000000019c154	bl	0x573298 ; symbol stub for: __Z15StringToUnicodeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_10CDXCharSet
000000000019c158	add	x0, sp, #0x30
000000000019c15c	add	x1, sp, #0x18
000000000019c160	bl	0x5733e8 ; symbol stub for: __Z6XMLPutR11XMLDataSinkRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000019c164	ldrsb	w8, [sp, #0x2f]
000000000019c168	tbz	w8, #0x1f, 0x19c174
000000000019c16c	ldr	x0, [sp, #0x18]
000000000019c170	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c174	ldrsb	w8, [sp, #0x17]
000000000019c178	tbz	w8, #0x1f, 0x19c184
000000000019c17c	ldr	x0, [sp]
000000000019c180	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c184	add	x21, sp, #0x38
000000000019c188	add	x20, x21, #0x18
000000000019c18c	mov	x8, x19
000000000019c190	mov	x0, x20
000000000019c194	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000019c198	adrp	x19, 1246 ; 0x67a000
000000000019c19c	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000019c1a0	ldr	x8, [x19]
000000000019c1a4	str	x8, [sp, #0x38]
000000000019c1a8	ldur	x8, [x8, #-0x18]
000000000019c1ac	ldp	x9, x10, [x19, #0x40]
000000000019c1b0	str	x9, [x21, x8]
000000000019c1b4	adrp	x8, 1246 ; 0x67a000
000000000019c1b8	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000019c1bc	add	x8, x8, #0x10
000000000019c1c0	stp	x10, x8, [sp, #0x48]
000000000019c1c4	ldrsb	w8, [sp, #0xa7]
000000000019c1c8	tbz	w8, #0x1f, 0x19c1d4
000000000019c1cc	ldr	x0, [sp, #0x90]
000000000019c1d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c1d4	mov	x0, x20
000000000019c1d8	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000019c1dc	add	x1, x19, #0x8
000000000019c1e0	add	x19, sp, #0x38
000000000019c1e4	add	x0, sp, #0x38
000000000019c1e8	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000019c1ec	add	x0, x19, #0x80
000000000019c1f0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000019c1f4	ldp	x29, x30, [sp, #0x170]
000000000019c1f8	ldp	x20, x19, [sp, #0x160]
000000000019c1fc	ldp	x22, x21, [sp, #0x150]
000000000019c200	add	sp, sp, #0x180
000000000019c204	ret
000000000019c208	b	0x19c23c
000000000019c20c	mov	x19, x0
000000000019c210	ldrsb	w8, [sp, #0x2f]
000000000019c214	tbz	w8, #0x1f, 0x19c228
000000000019c218	ldr	x0, [sp, #0x18]
000000000019c21c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c220	b	0x19c228
000000000019c224	mov	x19, x0
000000000019c228	ldrsb	w8, [sp, #0x17]
000000000019c22c	tbz	w8, #0x1f, 0x19c240
000000000019c230	ldr	x0, [sp]
000000000019c234	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c238	b	0x19c240
000000000019c23c	mov	x19, x0
000000000019c240	add	x0, sp, #0x38
000000000019c244	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000019c248	mov	x0, x19
000000000019c24c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVG::EndElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN3SVG10EndElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000019bcd0	sub	sp, sp, #0x70
000000000019bcd4	stp	x20, x19, [sp, #0x50]
000000000019bcd8	stp	x29, x30, [sp, #0x60]
000000000019bcdc	add	x29, sp, #0x60
000000000019bce0	mov	x1, x0
000000000019bce4	mov	x19, x8
000000000019bce8	adrp	x0, 1150 ; 0x619000
000000000019bcec	add	x0, x0, #0xfc5 ; literal pool for: "</"
000000000019bcf0	add	x8, sp, #0x18
000000000019bcf4	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000019bcf8	adrp	x1, 1150 ; 0x619000
000000000019bcfc	add	x1, x1, #0xfae ; literal pool for: ">"
000000000019bd00	add	x0, sp, #0x18
000000000019bd04	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000019bd08	ldr	q0, [x0]
000000000019bd0c	ldr	x8, [x0, #0x10]
000000000019bd10	str	x8, [sp, #0x40]
000000000019bd14	str	q0, [sp, #0x30]
000000000019bd18	stp	xzr, xzr, [x0, #0x8]
000000000019bd1c	str	xzr, [x0]
000000000019bd20	mov	x20, sp
000000000019bd24	mov	x8, sp
000000000019bd28	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000019bd2c	ldrb	w8, [sp, #0x17]
000000000019bd30	sxtb	w9, w8
000000000019bd34	ldp	x10, x11, [sp]
000000000019bd38	cmp	w9, #0x0
000000000019bd3c	csel	x1, x10, x20, lt
000000000019bd40	csel	x2, x11, x8, lt
000000000019bd44	add	x0, sp, #0x30
000000000019bd48	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000019bd4c	ldr	q0, [x0]
000000000019bd50	str	q0, [x19]
000000000019bd54	ldr	x8, [x0, #0x10]
000000000019bd58	str	x8, [x19, #0x10]
000000000019bd5c	stp	xzr, xzr, [x0, #0x8]
000000000019bd60	str	xzr, [x0]
000000000019bd64	ldrsb	w8, [sp, #0x17]
000000000019bd68	tbz	w8, #0x1f, 0x19bd74
000000000019bd6c	ldr	x0, [sp]
000000000019bd70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019bd74	ldrsb	w8, [sp, #0x47]
000000000019bd78	tbz	w8, #0x1f, 0x19bd84
000000000019bd7c	ldr	x0, [sp, #0x30]
000000000019bd80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019bd84	ldrsb	w8, [sp, #0x2f]
000000000019bd88	tbz	w8, #0x1f, 0x19bd94
000000000019bd8c	ldr	x0, [sp, #0x18]
000000000019bd90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019bd94	ldp	x29, x30, [sp, #0x60]
000000000019bd98	ldp	x20, x19, [sp, #0x50]
000000000019bd9c	add	sp, sp, #0x70
000000000019bda0	ret
000000000019bda4	mov	x19, x0
000000000019bda8	ldrsb	w8, [sp, #0x17]
000000000019bdac	tbz	w8, #0x1f, 0x19bdc0
000000000019bdb0	ldr	x0, [sp]
000000000019bdb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019bdb8	b	0x19bdc0
000000000019bdbc	mov	x19, x0
000000000019bdc0	ldrsb	w8, [sp, #0x47]
000000000019bdc4	tbz	w8, #0x1f, 0x19bdd8
000000000019bdc8	ldr	x0, [sp, #0x30]
000000000019bdcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019bdd0	b	0x19bdd8
000000000019bdd4	mov	x19, x0
000000000019bdd8	ldrsb	w8, [sp, #0x2f]
000000000019bddc	tbz	w8, #0x1f, 0x19bde8
000000000019bde0	ldr	x0, [sp, #0x18]
000000000019bde4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019bde8	mov	x0, x19
000000000019bdec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVG::ObjectRefFromID(unsigned int)`

- **符号原名**：`__ZN3SVG15ObjectRefFromIDEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000019c018	sub	sp, sp, #0x150
000000000019c01c	stp	x22, x21, [sp, #0x120]
000000000019c020	stp	x20, x19, [sp, #0x130]
000000000019c024	stp	x29, x30, [sp, #0x140]
000000000019c028	add	x29, sp, #0x140
000000000019c02c	mov	x20, x0
000000000019c030	mov	x19, x8
000000000019c034	add	x21, sp, #0x8
000000000019c038	add	x0, sp, #0x8
000000000019c03c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000019c040	add	x0, x21, #0x10
000000000019c044	adrp	x1, 1152 ; 0x61c000
000000000019c048	add	x1, x1, #0x35f ; literal pool for: "url(#"
000000000019c04c	mov	w2, #0x5
000000000019c050	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c054	mov	x1, x20
000000000019c058	bl	0x5756d4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
000000000019c05c	adrp	x1, 1145 ; 0x615000
000000000019c060	add	x1, x1, #0x84 ; literal pool for: ")"
000000000019c064	mov	w2, #0x1
000000000019c068	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c06c	add	x21, sp, #0x8
000000000019c070	add	x20, x21, #0x18
000000000019c074	mov	x8, x19
000000000019c078	mov	x0, x20
000000000019c07c	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000019c080	adrp	x19, 1246 ; 0x67a000
000000000019c084	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000019c088	ldr	x8, [x19]
000000000019c08c	str	x8, [sp, #0x8]
000000000019c090	ldur	x8, [x8, #-0x18]
000000000019c094	ldp	x9, x10, [x19, #0x40]
000000000019c098	str	x9, [x21, x8]
000000000019c09c	adrp	x8, 1246 ; 0x67a000
000000000019c0a0	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000019c0a4	add	x8, x8, #0x10
000000000019c0a8	stp	x10, x8, [sp, #0x18]
000000000019c0ac	ldrsb	w8, [sp, #0x77]
000000000019c0b0	tbz	w8, #0x1f, 0x19c0bc
000000000019c0b4	ldr	x0, [sp, #0x60]
000000000019c0b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c0bc	mov	x0, x20
000000000019c0c0	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000019c0c4	add	x1, x19, #0x8
000000000019c0c8	add	x19, sp, #0x8
000000000019c0cc	add	x0, sp, #0x8
000000000019c0d0	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000019c0d4	add	x0, x19, #0x80
000000000019c0d8	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000019c0dc	ldp	x29, x30, [sp, #0x140]
000000000019c0e0	ldp	x20, x19, [sp, #0x130]
000000000019c0e4	ldp	x22, x21, [sp, #0x120]
000000000019c0e8	add	sp, sp, #0x150
000000000019c0ec	ret
000000000019c0f0	mov	x19, x0
000000000019c0f4	add	x0, sp, #0x8
000000000019c0f8	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000019c0fc	mov	x0, x19
000000000019c100	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVG::StartElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000019bc44	sub	sp, sp, #0x40
000000000019bc48	stp	x20, x19, [sp, #0x20]
000000000019bc4c	stp	x29, x30, [sp, #0x30]
000000000019bc50	add	x29, sp, #0x30
000000000019bc54	mov	x1, x0
000000000019bc58	mov	x19, x8
000000000019bc5c	adrp	x0, 1150 ; 0x619000
000000000019bc60	add	x0, x0, #0xf58 ; literal pool for: "<"
000000000019bc64	add	x8, sp, #0x8
000000000019bc68	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000019bc6c	adrp	x1, 1146 ; 0x615000
000000000019bc70	add	x1, x1, #0x774 ; literal pool for: " "
000000000019bc74	add	x0, sp, #0x8
000000000019bc78	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000019bc7c	ldr	q0, [x0]
000000000019bc80	str	q0, [x19]
000000000019bc84	ldr	x8, [x0, #0x10]
000000000019bc88	str	x8, [x19, #0x10]
000000000019bc8c	stp	xzr, xzr, [x0, #0x8]
000000000019bc90	str	xzr, [x0]
000000000019bc94	ldrsb	w8, [sp, #0x1f]
000000000019bc98	tbz	w8, #0x1f, 0x19bca4
000000000019bc9c	ldr	x0, [sp, #0x8]
000000000019bca0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019bca4	ldp	x29, x30, [sp, #0x30]
000000000019bca8	ldp	x20, x19, [sp, #0x20]
000000000019bcac	add	sp, sp, #0x40
000000000019bcb0	ret
000000000019bcb4	mov	x19, x0
000000000019bcb8	ldrsb	w8, [sp, #0x1f]
000000000019bcbc	tbz	w8, #0x1f, 0x19bcc8
000000000019bcc0	ldr	x0, [sp, #0x8]
000000000019bcc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019bcc8	mov	x0, x19
000000000019bccc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVG::EndEmptyElement()`

- **符号原名**：`__ZN3SVG15EndEmptyElementEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000019bdf0	sub	sp, sp, #0x40
000000000019bdf4	stp	x20, x19, [sp, #0x20]
000000000019bdf8	stp	x29, x30, [sp, #0x30]
000000000019bdfc	add	x29, sp, #0x30
000000000019be00	mov	x19, x8
000000000019be04	add	x8, sp, #0x8
000000000019be08	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000019be0c	adrp	x2, 1153 ; 0x61c000
000000000019be10	add	x2, x2, #0x354 ; literal pool for: "/>"
000000000019be14	add	x0, sp, #0x8
000000000019be18	mov	x1, #0x0
000000000019be1c	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000019be20	ldr	q0, [x0]
000000000019be24	str	q0, [x19]
000000000019be28	ldr	x8, [x0, #0x10]
000000000019be2c	str	x8, [x19, #0x10]
000000000019be30	stp	xzr, xzr, [x0, #0x8]
000000000019be34	str	xzr, [x0]
000000000019be38	ldrsb	w8, [sp, #0x1f]
000000000019be3c	tbz	w8, #0x1f, 0x19be48
000000000019be40	ldr	x0, [sp, #0x8]
000000000019be44	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019be48	ldp	x29, x30, [sp, #0x30]
000000000019be4c	ldp	x20, x19, [sp, #0x20]
000000000019be50	add	sp, sp, #0x40
000000000019be54	ret
000000000019be58	mov	x19, x0
000000000019be5c	ldrsb	w8, [sp, #0x1f]
000000000019be60	tbz	w8, #0x1f, 0x19be6c
000000000019be64	ldr	x0, [sp, #0x8]
000000000019be68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019be6c	mov	x0, x19
000000000019be70	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


# 类反汇编规范：`LiteXMLParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LiteXMLParser::SCreate(boost::shared_ptr<MacFileReference>&)` | 166 | Complex |
| `LiteXMLParser::SCreate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 70 | Complex |
| `LiteXMLParser::CountAttributes() const` | 2 | Trivial/Inline |
| `LiteXMLParser::GetName() const` | 4 | Trivial/Inline |
| `LiteXMLParser::GetNthAttribute(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 2 | Trivial/Inline |
| `LiteXMLParser::GetAttributeByTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LiteXMLParser::SCreate(boost::shared_ptr<MacFileReference>&)`

- **符号原名**：`__ZN13LiteXMLParser7SCreateERN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：166 行

```asm
00000000000350a4	sub	sp, sp, #0xd0
00000000000350a8	stp	x24, x23, [sp, #0x90]
00000000000350ac	stp	x22, x21, [sp, #0xa0]
00000000000350b0	stp	x20, x19, [sp, #0xb0]
00000000000350b4	stp	x29, x30, [sp, #0xc0]
00000000000350b8	add	x29, sp, #0xc0
00000000000350bc	mov	x20, x0
00000000000350c0	mov	x19, x8
00000000000350c4	stp	xzr, xzr, [x8]
00000000000350c8	stp	xzr, xzr, [x29, #-0x58]
00000000000350cc	stur	xzr, [x29, #-0x48]
00000000000350d0	ldr	x0, [x0]
00000000000350d4	cbz	x0, 0x35158
00000000000350d8	ldr	x8, [x0]
00000000000350dc	ldr	x8, [x8, #0x70]
00000000000350e0	blr	x8
00000000000350e4	cbz	w0, 0x35158
00000000000350e8	ldr	x0, [x20]
00000000000350ec	ldr	x8, [x0]
00000000000350f0	ldr	x8, [x8, #0x68]
00000000000350f4	blr	x8
00000000000350f8	tbnz	w0, #0x0, 0x35158
00000000000350fc	mov	x0, x20
0000000000035100	bl	__ZN16MacFileReference12SGetContentsERKN5boost10shared_ptrIS_EE
0000000000035104	mov	x21, x0
0000000000035108	cbz	x0, 0x35158
000000000003510c	mov	x0, x21
0000000000035110	bl	0x572818 ; symbol stub for: _CFDataGetLength
0000000000035114	mov	x22, x0
0000000000035118	cbz	x0, 0x35150
000000000003511c	mov	x0, x21
0000000000035120	bl	0x57280c ; symbol stub for: _CFDataGetBytePtr
0000000000035124	mov	x1, x0
0000000000035128	add	x0, sp, #0x8
000000000003512c	mov	x2, x22
0000000000035130	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000035134	sub	x0, x29, #0x58
0000000000035138	add	x1, sp, #0x8
000000000003513c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000035140	ldrsb	w8, [sp, #0x1f]
0000000000035144	tbz	w8, #0x1f, 0x35150
0000000000035148	ldr	x0, [sp, #0x8]
000000000003514c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000035150	mov	x0, x21
0000000000035154	bl	0x5728c0 ; symbol stub for: _CFRelease
0000000000035158	ldurb	w9, [x29, #-0x41]
000000000003515c	sxtb	w8, w9
0000000000035160	ldur	x10, [x29, #-0x50]
0000000000035164	cmp	w8, #0x0
0000000000035168	csel	x9, x10, x9, lt
000000000003516c	cbz	x9, 0x352a4
0000000000035170	mov	w0, #0x30
0000000000035174	bl	0x5759bc ; symbol stub for: __Znwm
0000000000035178	mov	x21, x0
000000000003517c	add	x8, sp, #0x58
0000000000035180	add	x22, x8, #0x8
0000000000035184	ldp	x9, x8, [x20]
0000000000035188	stp	x9, x8, [sp, #0x58]
000000000003518c	cbz	x8, 0x3519c
0000000000035190	add	x8, x8, #0x8
0000000000035194	mov	w9, #0x1
0000000000035198	ldadd	w9, w8, [x8]
000000000003519c	adrp	x8, 1651 ; 0x6a8000
00000000000351a0	add	x8, x8, #0x320
00000000000351a4	add	x8, x8, #0x10
00000000000351a8	str	x8, [x21]
00000000000351ac	str	xzr, [x21, #0x10]
00000000000351b0	mov	x0, x21
00000000000351b4	str	xzr, [x0, #0x8]!
00000000000351b8	add	x1, sp, #0x58
00000000000351bc	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
00000000000351c0	adrp	x8, 1607 ; 0x67c000
00000000000351c4	add	x8, x8, #0x968
00000000000351c8	str	x8, [x21]
00000000000351cc	stp	xzr, xzr, [x21, #0x20]
00000000000351d0	str	xzr, [x21, #0x18]
00000000000351d4	mov	x0, x22
00000000000351d8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000351dc	sub	x20, x29, #0x40
00000000000351e0	sub	x0, x29, #0x40
00000000000351e4	mov	x1, x21
00000000000351e8	bl	__ZN5boost10shared_ptrI13LiteXMLParserEC2I23LiteEXPATPPParserParserEEPT_
00000000000351ec	add	x8, sp, #0x8
00000000000351f0	add	x0, x8, #0x8
00000000000351f4	add	x20, x20, #0x8
00000000000351f8	ldp	x22, x23, [x29, #-0x40]
00000000000351fc	stp	xzr, xzr, [x29, #-0x40]
0000000000035200	ldp	x8, x9, [x19]
0000000000035204	stp	x22, x23, [x19]
0000000000035208	stp	x8, x9, [sp, #0x8]
000000000003520c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000035210	mov	x0, x20
0000000000035214	bl	__ZN5boost6detail12shared_countD2Ev
0000000000035218	add	x24, sp, #0x8
000000000003521c	add	x0, sp, #0x8
0000000000035220	mov	w1, #0x1
0000000000035224	bl	__ZN7expatppC2Eb
0000000000035228	adrp	x20, 1607 ; 0x67c000
000000000003522c	add	x20, x20, #0x7f0
0000000000035230	str	x20, [sp, #0x8]
0000000000035234	str	x21, [sp, #0x20]
0000000000035238	add	x21, x24, #0x20
000000000003523c	movi.2d	v0, #0000000000000000
0000000000035240	stur	q0, [sp, #0x28]
0000000000035244	stur	q0, [sp, #0x38]
0000000000035248	stur	q0, [sp, #0x48]
000000000003524c	ldurb	w8, [x29, #-0x41]
0000000000035250	sxtb	w9, w8
0000000000035254	ldp	x10, x11, [x29, #-0x58]
0000000000035258	cmp	w9, #0x0
000000000003525c	sub	x9, x29, #0x58
0000000000035260	csel	x1, x10, x9, lt
0000000000035264	csel	x2, x11, x8, lt
0000000000035268	add	x0, sp, #0x8
000000000003526c	mov	w3, #0x1
0000000000035270	bl	__ZN7expatpp9XML_ParseEPKcmi
0000000000035274	cbnz	w0, 0x3528c
0000000000035278	sub	x8, x29, #0x40
000000000003527c	add	x0, x8, #0x8
0000000000035280	stp	xzr, xzr, [x19]
0000000000035284	stp	x22, x23, [x29, #-0x40]
0000000000035288	bl	__ZN5boost6detail12shared_countD2Ev
000000000003528c	str	x20, [sp, #0x8]
0000000000035290	mov	x0, x21
0000000000035294	bl	__ZNSt3__15dequeIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEED2B8ue170006Ev
0000000000035298	add	x0, sp, #0x8
000000000003529c	bl	__ZN7expatppD2Ev
00000000000352a0	ldurb	w8, [x29, #-0x41]
00000000000352a4	tbz	w8, #0x7, 0x352b0
00000000000352a8	ldur	x0, [x29, #-0x58]
00000000000352ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000352b0	ldp	x29, x30, [sp, #0xc0]
00000000000352b4	ldp	x20, x19, [sp, #0xb0]
00000000000352b8	ldp	x22, x21, [sp, #0xa0]
00000000000352bc	ldp	x24, x23, [sp, #0x90]
00000000000352c0	add	sp, sp, #0xd0
00000000000352c4	ret
00000000000352c8	mov	x20, x0
00000000000352cc	ldrsb	w8, [sp, #0x1f]
00000000000352d0	tbz	w8, #0x1f, 0x3531c
00000000000352d4	ldr	x0, [sp, #0x8]
00000000000352d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000352dc	b	0x3531c
00000000000352e0	b	0x35318
00000000000352e4	b	0x35318
00000000000352e8	b	0x35318
00000000000352ec	mov	x8, x20
00000000000352f0	mov	x20, x0
00000000000352f4	str	x8, [sp, #0x8]
00000000000352f8	mov	x0, x21
00000000000352fc	bl	__ZNSt3__15dequeIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEED2B8ue170006Ev
0000000000035300	add	x0, sp, #0x8
0000000000035304	bl	__ZN7expatppD2Ev
0000000000035308	b	0x3531c
000000000003530c	b	0x35318
0000000000035310	b	0x35318
0000000000035314	b	0x35318
0000000000035318	mov	x20, x0
000000000003531c	ldursb	w8, [x29, #-0x41]
0000000000035320	tbz	w8, #0x1f, 0x3532c
0000000000035324	ldur	x0, [x29, #-0x58]
0000000000035328	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003532c	add	x0, x19, #0x8
0000000000035330	bl	__ZN5boost6detail12shared_countD2Ev
0000000000035334	mov	x0, x20
0000000000035338	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LiteXMLParser::SCreate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13LiteXMLParser7SCreateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
000000000003536c	sub	sp, sp, #0xa0
0000000000035370	stp	x24, x23, [sp, #0x60]
0000000000035374	stp	x22, x21, [sp, #0x70]
0000000000035378	stp	x20, x19, [sp, #0x80]
000000000003537c	stp	x29, x30, [sp, #0x90]
0000000000035380	add	x29, sp, #0x90
0000000000035384	mov	x21, x0
0000000000035388	mov	x19, x8
000000000003538c	mov	w0, #0x30
0000000000035390	bl	0x5759bc ; symbol stub for: __Znwm
0000000000035394	mov	x20, x0
0000000000035398	stp	xzr, xzr, [x0, #0x10]
000000000003539c	adrp	x8, 1607 ; 0x67c000
00000000000353a0	add	x8, x8, #0x968
00000000000353a4	stp	x8, xzr, [x0]
00000000000353a8	stp	xzr, xzr, [x0, #0x20]
00000000000353ac	mov	x0, x19
00000000000353b0	mov	x1, x20
00000000000353b4	bl	__ZN5boost10shared_ptrI13LiteXMLParserEC2I23LiteEXPATPPParserParserEEPT_
00000000000353b8	mov	x23, sp
00000000000353bc	mov	x0, sp
00000000000353c0	mov	w1, #0x1
00000000000353c4	bl	__ZN7expatppC2Eb
00000000000353c8	adrp	x22, 1607 ; 0x67c000
00000000000353cc	add	x22, x22, #0x7f0
00000000000353d0	str	x22, [sp]
00000000000353d4	str	x20, [sp, #0x18]
00000000000353d8	add	x20, x23, #0x20
00000000000353dc	movi.2d	v0, #0000000000000000
00000000000353e0	stp	q0, q0, [sp, #0x20]
00000000000353e4	str	q0, [sp, #0x40]
00000000000353e8	ldrb	w8, [x21, #0x17]
00000000000353ec	sxtb	w9, w8
00000000000353f0	ldp	x10, x11, [x21]
00000000000353f4	cmp	w9, #0x0
00000000000353f8	csel	x1, x10, x21, lt
00000000000353fc	csel	x2, x11, x8, lt
0000000000035400	mov	x0, sp
0000000000035404	mov	w3, #0x1
0000000000035408	bl	__ZN7expatpp9XML_ParseEPKcmi
000000000003540c	cbnz	w0, 0x35428
0000000000035410	ldp	x8, x9, [x19]
0000000000035414	stp	xzr, xzr, [x19]
0000000000035418	sub	x10, x29, #0x40
000000000003541c	add	x0, x10, #0x8
0000000000035420	stp	x8, x9, [x29, #-0x40]
0000000000035424	bl	__ZN5boost6detail12shared_countD2Ev
0000000000035428	str	x22, [sp]
000000000003542c	mov	x0, x20
0000000000035430	bl	__ZNSt3__15dequeIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEED2B8ue170006Ev
0000000000035434	mov	x0, sp
0000000000035438	bl	__ZN7expatppD2Ev
000000000003543c	ldp	x29, x30, [sp, #0x90]
0000000000035440	ldp	x20, x19, [sp, #0x80]
0000000000035444	ldp	x22, x21, [sp, #0x70]
0000000000035448	ldp	x24, x23, [sp, #0x60]
000000000003544c	add	sp, sp, #0xa0
0000000000035450	ret
0000000000035454	mov	x21, x0
0000000000035458	str	x22, [sp]
000000000003545c	mov	x0, x20
0000000000035460	bl	__ZNSt3__15dequeIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEED2B8ue170006Ev
0000000000035464	mov	x0, sp
0000000000035468	bl	__ZN7expatppD2Ev
000000000003546c	b	0x35474
0000000000035470	mov	x21, x0
0000000000035474	add	x0, x19, #0x8
0000000000035478	bl	__ZN5boost6detail12shared_countD2Ev
000000000003547c	mov	x0, x21
0000000000035480	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


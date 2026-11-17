# 类反汇编规范：`LiteEXPATPPParserNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LiteEXPATPPParserNode::LiteEXPATPPParserNode(boost::shared_ptr<MacFileReference>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `LiteEXPATPPParserNode::AddAttribute(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 23 | Medium |
| `LiteEXPATPPParserNode::ResetContent()` | 4 | Trivial/Inline |
| `LiteEXPATPPParserNode::AddSubElement(boost::shared_ptr<LiteXMLNode>&)` | 14 | Medium |
| `LiteEXPATPPParserNode::AppendContent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 21 | Medium |
| `LiteEXPATPPParserNode::LiteEXPATPPParserNode(boost::shared_ptr<MacFileReference>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 48 | Complex |
| `LiteEXPATPPParserNode::~LiteEXPATPPParserNode()` | 43 | Complex |
| `LiteEXPATPPParserNode::~LiteEXPATPPParserNode()` | 1 | Trivial/Inline |
| `LiteEXPATPPParserNode::~LiteEXPATPPParserNode()` | 5 | Medium |
| `LiteEXPATPPParserNode::GetNthElement(int) const` | 10 | Medium |
| `LiteEXPATPPParserNode::GetSubElements(LiteXMLSink*)` | 22 | Medium |
| `LiteEXPATPPParserNode::GetNthAttribute(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 31 | Medium |
| `LiteEXPATPPParserNode::GetAttributes(LiteXMLSink*)` | 28 | Medium |
| `LiteEXPATPPParserNode::GetAttributeByTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 72 | Complex |
| `LiteEXPATPPParserNode::GetContent() const` | 22 | Medium |
| `LiteEXPATPPParserNode::CountAttributes() const` | 7 | Medium |
| `LiteEXPATPPParserNode::CountSubElements() const` | 4 | Trivial/Inline |
| `LiteEXPATPPParserNode::GetName() const` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LiteEXPATPPParserNode::GetAttributeByTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK21LiteEXPATPPParserNode17GetAttributeByTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
0000000000034bf8	stp	x28, x27, [sp, #-0x60]!
0000000000034bfc	stp	x26, x25, [sp, #0x10]
0000000000034c00	stp	x24, x23, [sp, #0x20]
0000000000034c04	stp	x22, x21, [sp, #0x30]
0000000000034c08	stp	x20, x19, [sp, #0x40]
0000000000034c0c	stp	x29, x30, [sp, #0x50]
0000000000034c10	add	x29, sp, #0x50
0000000000034c14	stp	xzr, xzr, [x8]
0000000000034c18	str	xzr, [x8, #0x10]
0000000000034c1c	ldp	x24, x25, [x0, #0x50]
0000000000034c20	cmp	x24, x25
0000000000034c24	b.eq	0x34ce0
0000000000034c28	mov	x21, x1
0000000000034c2c	mov	x20, x0
0000000000034c30	mov	x19, x8
0000000000034c34	mov	w26, #0x0
0000000000034c38	ldrb	w27, [x1, #0x17]
0000000000034c3c	sxtb	w8, w27
0000000000034c40	cmp	w8, #0x0
0000000000034c44	ldp	x22, x8, [x1]
0000000000034c48	csel	x23, x8, x27, lt
0000000000034c4c	ldrb	w9, [x24, #0x17]
0000000000034c50	sxtb	w8, w9
0000000000034c54	ldr	x10, [x24, #0x8]
0000000000034c58	cmp	w8, #0x0
0000000000034c5c	csel	x9, x10, x9, lt
0000000000034c60	cmp	x23, x9
0000000000034c64	b.ne	0x34cb8
0000000000034c68	ldr	x9, [x24]
0000000000034c6c	cmp	w8, #0x0
0000000000034c70	csel	x1, x9, x24, lt
0000000000034c74	tbnz	w27, #0x7, 0x34ca8
0000000000034c78	cbz	x23, 0x34ccc
0000000000034c7c	mov	x8, x21
0000000000034c80	mov	x9, x27
0000000000034c84	ldrb	w10, [x8]
0000000000034c88	ldrb	w11, [x1]
0000000000034c8c	cmp	w10, w11
0000000000034c90	b.ne	0x34cb8
0000000000034c94	add	x8, x8, #0x1
0000000000034c98	add	x1, x1, #0x1
0000000000034c9c	subs	x9, x9, #0x1
0000000000034ca0	b.ne	0x34c84
0000000000034ca4	b	0x34ccc
0000000000034ca8	mov	x0, x22
0000000000034cac	mov	x2, x23
0000000000034cb0	bl	0x575e84 ; symbol stub for: _memcmp
0000000000034cb4	cbz	w0, 0x34ccc
0000000000034cb8	add	x24, x24, #0x18
0000000000034cbc	add	w26, w26, #0x1
0000000000034cc0	cmp	x24, x25
0000000000034cc4	b.ne	0x34c4c
0000000000034cc8	b	0x34ce0
0000000000034ccc	ldr	x8, [x20, #0x68]
0000000000034cd0	mov	w9, #0x18
0000000000034cd4	umaddl	x1, w26, w9, x8
0000000000034cd8	mov	x0, x19
0000000000034cdc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000034ce0	ldp	x29, x30, [sp, #0x50]
0000000000034ce4	ldp	x20, x19, [sp, #0x40]
0000000000034ce8	ldp	x22, x21, [sp, #0x30]
0000000000034cec	ldp	x24, x23, [sp, #0x20]
0000000000034cf0	ldp	x26, x25, [sp, #0x10]
0000000000034cf4	ldp	x28, x27, [sp], #0x60
0000000000034cf8	ret
0000000000034cfc	mov	x20, x0
0000000000034d00	ldrsb	w8, [x19, #0x17]
0000000000034d04	tbz	w8, #0x1f, 0x34d10
0000000000034d08	ldr	x0, [x19]
0000000000034d0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000034d10	mov	x0, x20
0000000000034d14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LiteEXPATPPParserNode::LiteEXPATPPParserNode(boost::shared_ptr<MacFileReference>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21LiteEXPATPPParserNodeC2EN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000000348ac	stp	x22, x21, [sp, #-0x30]!
00000000000348b0	stp	x20, x19, [sp, #0x10]
00000000000348b4	stp	x29, x30, [sp, #0x20]
00000000000348b8	add	x29, sp, #0x20
00000000000348bc	mov	x20, x2
00000000000348c0	mov	x19, x0
00000000000348c4	adrp	x21, 1652 ; 0x6a8000
00000000000348c8	add	x21, x21, #0x320
00000000000348cc	add	x8, x21, #0x10
00000000000348d0	str	x8, [x0]
00000000000348d4	str	xzr, [x0, #0x10]
00000000000348d8	str	xzr, [x0, #0x8]!
00000000000348dc	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
00000000000348e0	adrp	x8, 1608 ; 0x67c000
00000000000348e4	add	x8, x8, #0x8e0
00000000000348e8	str	x8, [x19]
00000000000348ec	adrp	x8, 1660 ; 0x6b0000
00000000000348f0	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000000348f4	str	x8, [x19, #0x18]
00000000000348f8	add	x0, x19, #0x20
00000000000348fc	ldrsb	w8, [x20, #0x17]
0000000000034900	tbnz	w8, #0x1f, 0x34918
0000000000034904	ldr	q0, [x20]
0000000000034908	ldr	x8, [x20, #0x10]
000000000003490c	str	x8, [x0, #0x10]
0000000000034910	str	q0, [x0]
0000000000034914	b	0x34920
0000000000034918	ldp	x1, x2, [x20]
000000000003491c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000034920	movi.2d	v0, #0000000000000000
0000000000034924	stur	q0, [x19, #0x88]
0000000000034928	stur	q0, [x19, #0x78]
000000000003492c	stur	q0, [x19, #0x68]
0000000000034930	stur	q0, [x19, #0x58]
0000000000034934	stur	q0, [x19, #0x48]
0000000000034938	stur	q0, [x19, #0x38]
000000000003493c	mov	x0, x19
0000000000034940	ldp	x29, x30, [sp, #0x20]
0000000000034944	ldp	x20, x19, [sp, #0x10]
0000000000034948	ldp	x22, x21, [sp], #0x30
000000000003494c	ret
0000000000034950	mov	x20, x0
0000000000034954	add	x8, x21, #0x10
0000000000034958	str	x8, [x19], #0x10
000000000003495c	mov	x0, x19
0000000000034960	bl	__ZN5boost6detail12shared_countD2Ev
0000000000034964	mov	x0, x20
0000000000034968	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LiteEXPATPPParserNode::~LiteEXPATPPParserNode()`

- **符号原名**：`__ZN21LiteEXPATPPParserNodeD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000003496c	sub	sp, sp, #0x30
0000000000034970	stp	x20, x19, [sp, #0x10]
0000000000034974	stp	x29, x30, [sp, #0x20]
0000000000034978	add	x29, sp, #0x20
000000000003497c	mov	x19, x0
0000000000034980	adrp	x8, 1608 ; 0x67c000
0000000000034984	add	x8, x8, #0x8e0
0000000000034988	str	x8, [x0]
000000000003498c	ldr	x0, [x0, #0x18]
0000000000034990	cbz	x0, 0x34998
0000000000034994	bl	0x5728c0 ; symbol stub for: _CFRelease
0000000000034998	ldrsb	w8, [x19, #0x97]
000000000003499c	tbz	w8, #0x1f, 0x349a8
00000000000349a0	ldr	x0, [x19, #0x80]
00000000000349a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000349a8	add	x8, x19, #0x68
00000000000349ac	str	x8, [sp, #0x8]
00000000000349b0	add	x0, sp, #0x8
00000000000349b4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000349b8	add	x8, x19, #0x50
00000000000349bc	str	x8, [sp, #0x8]
00000000000349c0	add	x0, sp, #0x8
00000000000349c4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000349c8	add	x8, x19, #0x38
00000000000349cc	str	x8, [sp, #0x8]
00000000000349d0	add	x0, sp, #0x8
00000000000349d4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000349d8	ldrsb	w8, [x19, #0x37]
00000000000349dc	tbz	w8, #0x1f, 0x349e8
00000000000349e0	ldr	x0, [x19, #0x20]
00000000000349e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000349e8	adrp	x8, 1652 ; 0x6a8000
00000000000349ec	add	x8, x8, #0x320
00000000000349f0	add	x8, x8, #0x10
00000000000349f4	mov	x0, x19
00000000000349f8	str	x8, [x0], #0x10
00000000000349fc	bl	__ZN5boost6detail12shared_countD2Ev
0000000000034a00	mov	x0, x19
0000000000034a04	ldp	x29, x30, [sp, #0x20]
0000000000034a08	ldp	x20, x19, [sp, #0x10]
0000000000034a0c	add	sp, sp, #0x30
0000000000034a10	ret
0000000000034a14	bl	___clang_call_terminate
```

### `LiteEXPATPPParserNode::GetNthAttribute(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK21LiteEXPATPPParserNode15GetNthAttributeEiRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
0000000000034b0c	stp	x24, x23, [sp, #-0x40]!
0000000000034b10	stp	x22, x21, [sp, #0x10]
0000000000034b14	stp	x20, x19, [sp, #0x20]
0000000000034b18	stp	x29, x30, [sp, #0x30]
0000000000034b1c	add	x29, sp, #0x30
0000000000034b20	mov	x20, x3
0000000000034b24	mov	x23, x2
0000000000034b28	mov	x19, x1
0000000000034b2c	mov	x22, x0
0000000000034b30	ldr	x8, [x0]
0000000000034b34	ldr	x8, [x8, #0x10]
0000000000034b38	blr	x8
0000000000034b3c	mov	x21, x0
0000000000034b40	cmp	w0, w19
0000000000034b44	b.le	0x34b6c
0000000000034b48	ldr	x8, [x22, #0x50]
0000000000034b4c	mov	w24, #0x18
0000000000034b50	smaddl	x1, w19, w24, x8
0000000000034b54	mov	x0, x23
0000000000034b58	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000034b5c	ldr	x8, [x22, #0x68]
0000000000034b60	smaddl	x1, w19, w24, x8
0000000000034b64	mov	x0, x20
0000000000034b68	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000034b6c	cmp	w21, w19
0000000000034b70	cset	w0, gt
0000000000034b74	ldp	x29, x30, [sp, #0x30]
0000000000034b78	ldp	x20, x19, [sp, #0x20]
0000000000034b7c	ldp	x22, x21, [sp, #0x10]
0000000000034b80	ldp	x24, x23, [sp], #0x40
0000000000034b84	ret
```

### `LiteEXPATPPParserNode::GetAttributes(LiteXMLSink*)`

- **符号原名**：`__ZN21LiteEXPATPPParserNode13GetAttributesEP11LiteXMLSink`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000034b88	stp	x22, x21, [sp, #-0x30]!
0000000000034b8c	stp	x20, x19, [sp, #0x10]
0000000000034b90	stp	x29, x30, [sp, #0x20]
0000000000034b94	add	x29, sp, #0x20
0000000000034b98	ldp	x21, x8, [x0, #0x50]
0000000000034b9c	cmp	x21, x8
0000000000034ba0	b.eq	0x34be8
0000000000034ba4	mov	x19, x1
0000000000034ba8	mov	x20, x0
0000000000034bac	ldr	x22, [x0, #0x68]
0000000000034bb0	ldr	x8, [x20, #0x70]
0000000000034bb4	cmp	x22, x8
0000000000034bb8	b.eq	0x34be8
0000000000034bbc	ldr	x8, [x19]
0000000000034bc0	ldr	x8, [x8, #0x18]
0000000000034bc4	mov	x0, x19
0000000000034bc8	mov	x1, x21
0000000000034bcc	mov	x2, x22
0000000000034bd0	blr	x8
0000000000034bd4	add	x21, x21, #0x18
0000000000034bd8	add	x22, x22, #0x18
0000000000034bdc	ldr	x8, [x20, #0x58]
0000000000034be0	cmp	x21, x8
0000000000034be4	b.ne	0x34bb0
0000000000034be8	ldp	x29, x30, [sp, #0x20]
0000000000034bec	ldp	x20, x19, [sp, #0x10]
0000000000034bf0	ldp	x22, x21, [sp], #0x30
0000000000034bf4	ret
```

### `LiteEXPATPPParserNode::AddAttribute(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21LiteEXPATPPParserNode12AddAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000034658	stp	x20, x19, [sp, #-0x20]!
000000000003465c	stp	x29, x30, [sp, #0x10]
0000000000034660	add	x29, sp, #0x10
0000000000034664	mov	x19, x2
0000000000034668	mov	x20, x0
000000000003466c	add	x0, x0, #0x50
0000000000034670	ldp	x8, x9, [x20, #0x58]
0000000000034674	cmp	x8, x9
0000000000034678	b.eq	0x34684
000000000003467c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
0000000000034680	b	0x34688
0000000000034684	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
0000000000034688	add	x0, x20, #0x68
000000000003468c	ldp	x8, x9, [x20, #0x70]
0000000000034690	mov	x1, x19
0000000000034694	cmp	x8, x9
0000000000034698	b.eq	0x346a8
000000000003469c	ldp	x29, x30, [sp, #0x10]
00000000000346a0	ldp	x20, x19, [sp], #0x20
00000000000346a4	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
00000000000346a8	ldp	x29, x30, [sp, #0x10]
00000000000346ac	ldp	x20, x19, [sp], #0x20
00000000000346b0	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
```

### `LiteEXPATPPParserNode::GetSubElements(LiteXMLSink*)`

- **符号原名**：`__ZN21LiteEXPATPPParserNode14GetSubElementsEP11LiteXMLSink`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000034ab4	stp	x22, x21, [sp, #-0x30]!
0000000000034ab8	stp	x20, x19, [sp, #0x10]
0000000000034abc	stp	x29, x30, [sp, #0x20]
0000000000034ac0	add	x29, sp, #0x20
0000000000034ac4	ldp	x21, x8, [x0, #0x38]
0000000000034ac8	cmp	x21, x8
0000000000034acc	b.eq	0x34afc
0000000000034ad0	mov	x19, x1
0000000000034ad4	mov	x20, x0
0000000000034ad8	ldr	x8, [x19]
0000000000034adc	ldr	x8, [x8, #0x10]
0000000000034ae0	mov	x0, x19
0000000000034ae4	mov	x1, x21
0000000000034ae8	blr	x8
0000000000034aec	add	x21, x21, #0x10
0000000000034af0	ldr	x8, [x20, #0x40]
0000000000034af4	cmp	x21, x8
0000000000034af8	b.ne	0x34ad8
0000000000034afc	ldp	x29, x30, [sp, #0x20]
0000000000034b00	ldp	x20, x19, [sp, #0x10]
0000000000034b04	ldp	x22, x21, [sp], #0x30
0000000000034b08	ret
```

### `LiteEXPATPPParserNode::GetContent() const`

- **符号原名**：`__ZNK21LiteEXPATPPParserNode10GetContentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000034d18	stp	x20, x19, [sp, #-0x20]!
0000000000034d1c	stp	x29, x30, [sp, #0x10]
0000000000034d20	add	x29, sp, #0x10
0000000000034d24	mov	x19, x0
0000000000034d28	ldr	x0, [x0, #0x18]
0000000000034d2c	cbz	x0, 0x34d38
0000000000034d30	bl	0x572950 ; symbol stub for: _CFStringGetLength
0000000000034d34	cbnz	x0, 0x34d54
0000000000034d38	ldrsb	w8, [x19, #0x97]
0000000000034d3c	tbnz	w8, #0x1f, 0x34d64
0000000000034d40	and	x8, x8, #0xff
0000000000034d44	cbz	x8, 0x34d54
0000000000034d48	add	x0, x19, #0x80
0000000000034d4c	bl	__Z27CFStringCreateWithStdStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000034d50	str	x0, [x19, #0x18]
0000000000034d54	ldr	x0, [x19, #0x18]
0000000000034d58	ldp	x29, x30, [sp, #0x10]
0000000000034d5c	ldp	x20, x19, [sp], #0x20
0000000000034d60	ret
0000000000034d64	ldr	x8, [x19, #0x88]
0000000000034d68	cbnz	x8, 0x34d48
0000000000034d6c	b	0x34d54
```

### `LiteEXPATPPParserNode::AppendContent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21LiteEXPATPPParserNode13AppendContentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000003483c	sub	sp, sp, #0x40
0000000000034840	stp	x20, x19, [sp, #0x20]
0000000000034844	stp	x29, x30, [sp, #0x30]
0000000000034848	add	x29, sp, #0x30
000000000003484c	mov	x20, x0
0000000000034850	add	x19, x0, #0x80
0000000000034854	add	x8, sp, #0x8
0000000000034858	mov	x0, x19
000000000003485c	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
0000000000034860	ldrsb	w8, [x20, #0x97]
0000000000034864	tbz	w8, #0x1f, 0x34870
0000000000034868	ldr	x0, [x19]
000000000003486c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000034870	ldur	q0, [sp, #0x8]
0000000000034874	str	q0, [x19]
0000000000034878	ldr	x8, [sp, #0x18]
000000000003487c	str	x8, [x19, #0x10]
0000000000034880	ldp	x29, x30, [sp, #0x30]
0000000000034884	ldp	x20, x19, [sp, #0x20]
0000000000034888	add	sp, sp, #0x40
000000000003488c	ret
```

### `LiteEXPATPPParserNode::AddSubElement(boost::shared_ptr<LiteXMLNode>&)`

- **符号原名**：`__ZN21LiteEXPATPPParserNode13AddSubElementERN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000000346fc	ldp	x8, x9, [x0, #0x40]
0000000000034700	cmp	x8, x9
0000000000034704	b.eq	0x3472c
0000000000034708	ldp	x10, x9, [x1]
000000000003470c	stp	x10, x9, [x8]
0000000000034710	cbz	x9, 0x34720
0000000000034714	add	x9, x9, #0x8
0000000000034718	mov	w10, #0x1
000000000003471c	ldadd	w10, w9, [x9]
0000000000034720	add	x8, x8, #0x10
0000000000034724	str	x8, [x0, #0x40]
0000000000034728	ret
000000000003472c	add	x0, x0, #0x38
0000000000034730	b	__ZNSt3__16vectorIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
```

### `LiteEXPATPPParserNode::GetName() const`

- **符号原名**：`__ZNK21LiteEXPATPPParserNode7GetNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000000354e8	ldrsb	w9, [x0, #0x37]
00000000000354ec	tbnz	w9, #0x1f, 0x35508
00000000000354f0	add	x9, x0, #0x20
00000000000354f4	ldr	q0, [x9]
00000000000354f8	str	q0, [x8]
00000000000354fc	ldr	x9, [x9, #0x10]
0000000000035500	str	x9, [x8, #0x10]
0000000000035504	ret
0000000000035508	ldp	x1, x2, [x0, #0x20]
000000000003550c	mov	x0, x8
0000000000035510	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `LiteEXPATPPParserNode::GetNthElement(int) const`

- **符号原名**：`__ZNK21LiteEXPATPPParserNode13GetNthElementEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000034a30	stp	xzr, xzr, [x8]
0000000000034a34	sxtw	x9, w1
0000000000034a38	ldp	x10, x11, [x0, #0x38]
0000000000034a3c	sub	x11, x11, x10
0000000000034a40	cmp	x9, x11, asr #4
0000000000034a44	b.hs	0x34a54
0000000000034a48	add	x1, x10, x9, lsl #4
0000000000034a4c	mov	x0, x8
0000000000034a50	b	__ZN5boost10shared_ptrI11LiteXMLNodeEaSERKS2_
0000000000034a54	ret
```

### `LiteEXPATPPParserNode::CountAttributes() const`

- **符号原名**：`__ZNK21LiteEXPATPPParserNode15CountAttributesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000354bc	ldp	x9, x8, [x0, #0x68]
00000000000354c0	sub	x8, x8, x9
00000000000354c4	lsr	x8, x8, #3
00000000000354c8	mov	w9, #0xaaab
00000000000354cc	movk	w9, #0xaaaa, lsl #16
00000000000354d0	mul	w0, w8, w9
00000000000354d4	ret
```

### `LiteEXPATPPParserNode::~LiteEXPATPPParserNode()`

- **符号原名**：`__ZN21LiteEXPATPPParserNodeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000034a1c	stp	x29, x30, [sp, #-0x10]!
0000000000034a20	mov	x29, sp
0000000000034a24	bl	__ZN21LiteEXPATPPParserNodeD2Ev
0000000000034a28	ldp	x29, x30, [sp], #0x10
0000000000034a2c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


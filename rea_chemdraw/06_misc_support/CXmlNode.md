# 类反汇编规范：`CXmlNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CXmlNode::CXmlNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 102 | Complex |
| `CXmlNode::CXmlNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CXmlNode::operator=(CXmlNode const&)` | 66 | Complex |
| `CXmlNode::CreateChild(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 65 | Complex |
| `CXmlNode::XMLPut1(XMLDataSink&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 185 | Complex |
| `CXmlNode::Encode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 75 | Complex |
| `CXmlNode::Decode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 33 | Complex |
| `CXmlNode::SelectChildNodes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CXmlNode const*, std::__1::allocator<CXmlNode const*>>&) const` | 93 | Complex |
| `CXmlNode::ParsePath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)` | 129 | Complex |
| `CXmlNode::SelectFirstChild(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 65 | Complex |
| `CXmlNode::MakePath(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 83 | Complex |
| `CXmlNode::GetChildNodes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CXmlNode const*, std::__1::allocator<CXmlNode const*>>&) const` | 109 | Complex |
| `CXmlNode::GetFirstChild(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, char const*) const` | 110 | Complex |
| `CXmlNode::GetAttribute(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 41 | Complex |
| `CXmlNode::GetNthAttribute(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 43 | Complex |
| `CXmlNode::Store(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 460 | Complex |
| `CXmlNode::GetNthComment(int) const` | 25 | Medium |
| `CXmlNode::GetXml(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 64 | Complex |
| `CXmlNode::IsValidTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `CXmlNode::CreateChild(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 14 | Medium |
| `CXmlNode::AddAttribute(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `CXmlNode::AddComment(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |
| `CXmlNode::~CXmlNode()` | 1 | Trivial/Inline |
| `CXmlNode::~CXmlNode()` | 5 | Medium |
| `CXmlNode::~CXmlNode()` | 54 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CXmlNode::Store(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK8CXmlNode5StoreERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：460 行

```asm
0000000000462a04	sub	sp, sp, #0xf0
0000000000462a08	stp	x28, x27, [sp, #0x90]
0000000000462a0c	stp	x26, x25, [sp, #0xa0]
0000000000462a10	stp	x24, x23, [sp, #0xb0]
0000000000462a14	stp	x22, x21, [sp, #0xc0]
0000000000462a18	stp	x20, x19, [sp, #0xd0]
0000000000462a1c	stp	x29, x30, [sp, #0xe0]
0000000000462a20	add	x29, sp, #0xe0
0000000000462a24	mov	x19, x1
0000000000462a28	mov	x20, x0
0000000000462a2c	ldrsb	w8, [x0, #0x37]
0000000000462a30	tbnz	w8, #0x1f, 0x462a40
0000000000462a34	and	x8, x8, #0xff
0000000000462a38	cbnz	x8, 0x462a48
0000000000462a3c	b	0x462db4
0000000000462a40	ldr	x8, [x20, #0x28]
0000000000462a44	cbz	x8, 0x462db4
0000000000462a48	mov	w8, #0x3c
0000000000462a4c	sturb	w8, [x29, #-0x68]
0000000000462a50	sub	x1, x29, #0x68
0000000000462a54	mov	x0, x19
0000000000462a58	mov	w2, #0x1
0000000000462a5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462a60	ldrsb	w9, [x20, #0x1f]
0000000000462a64	and	x8, x9, #0xff
0000000000462a68	tbnz	w9, #0x1f, 0x462a74
0000000000462a6c	mov	x9, x8
0000000000462a70	b	0x462a78
0000000000462a74	ldr	x9, [x20, #0x10]
0000000000462a78	add	x21, x20, #0x20
0000000000462a7c	add	x22, x20, #0x8
0000000000462a80	cbz	x9, 0x462ab4
0000000000462a84	sxtb	w9, w8
0000000000462a88	ldp	x10, x11, [x20, #0x8]
0000000000462a8c	cmp	w9, #0x0
0000000000462a90	csel	x1, x10, x22, lt
0000000000462a94	csel	x2, x11, x8, lt
0000000000462a98	mov	x0, x19
0000000000462a9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462aa0	mov	w8, #0x3a
0000000000462aa4	sturb	w8, [x29, #-0x68]
0000000000462aa8	sub	x1, x29, #0x68
0000000000462aac	mov	w2, #0x1
0000000000462ab0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462ab4	stp	x21, x22, [sp, #0x8]
0000000000462ab8	ldrb	w8, [x20, #0x37]
0000000000462abc	sxtb	w9, w8
0000000000462ac0	ldp	x10, x11, [x20, #0x20]
0000000000462ac4	cmp	w9, #0x0
0000000000462ac8	csel	x1, x10, x21, lt
0000000000462acc	csel	x2, x11, x8, lt
0000000000462ad0	mov	x0, x19
0000000000462ad4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462ad8	ldr	x8, [x20, #0x90]
0000000000462adc	cbz	x8, 0x462c2c
0000000000462ae0	mov	x21, #0x0
0000000000462ae4	sub	x28, x29, #0x68
0000000000462ae8	mov	w27, #0x20
0000000000462aec	add	x26, sp, #0x48
0000000000462af0	adrp	x22, 1203 ; 0x915000
0000000000462af4	add	x22, x22, #0x6c3 ; literal pool for: "=\""
0000000000462af8	adrp	x23, 1203 ; 0x915000
0000000000462afc	add	x23, x23, #0x2f9 ; literal pool for: ""
0000000000462b00	adrp	x24, 1203 ; 0x915000
0000000000462b04	add	x24, x24, #0x2e4 ; literal pool for: "\""
0000000000462b08	stp	xzr, xzr, [x29, #-0x68]
0000000000462b0c	stur	xzr, [x29, #-0x58]
0000000000462b10	stp	xzr, xzr, [sp, #0x60]
0000000000462b14	str	xzr, [sp, #0x70]
0000000000462b18	sub	x2, x29, #0x68
0000000000462b1c	add	x3, sp, #0x60
0000000000462b20	mov	x0, x20
0000000000462b24	mov	x1, x21
0000000000462b28	bl	__ZNK8CXmlNode15GetNthAttributeEiRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_
0000000000462b2c	tbz	w0, #0x0, 0x462d94
0000000000462b30	strb	w27, [sp, #0x48]
0000000000462b34	add	x1, sp, #0x48
0000000000462b38	mov	x0, x19
0000000000462b3c	mov	w2, #0x1
0000000000462b40	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462b44	ldurb	w8, [x29, #-0x51]
0000000000462b48	sxtb	w9, w8
0000000000462b4c	ldp	x10, x11, [x29, #-0x68]
0000000000462b50	cmp	w9, #0x0
0000000000462b54	csel	x1, x10, x28, lt
0000000000462b58	csel	x2, x11, x8, lt
0000000000462b5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462b60	mov	x1, x22
0000000000462b64	mov	w2, #0x2
0000000000462b68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462b6c	mov	x25, x0
0000000000462b70	add	x0, sp, #0x30
0000000000462b74	mov	x1, x23
0000000000462b78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000462b7c	add	x8, sp, #0x18
0000000000462b80	add	x0, sp, #0x60
0000000000462b84	mov	w1, #0x0
0000000000462b88	bl	__ZN8CXmlNode6EncodeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
0000000000462b8c	add	x8, sp, #0x48
0000000000462b90	add	x0, sp, #0x30
0000000000462b94	add	x1, sp, #0x18
0000000000462b98	mov	w2, #0x0
0000000000462b9c	bl	__Z15StringToUnicodeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_10CDXCharSet
0000000000462ba0	ldrb	w8, [sp, #0x5f]
0000000000462ba4	sxtb	w9, w8
0000000000462ba8	ldp	x10, x11, [sp, #0x48]
0000000000462bac	cmp	w9, #0x0
0000000000462bb0	csel	x1, x10, x26, lt
0000000000462bb4	csel	x2, x11, x8, lt
0000000000462bb8	mov	x0, x25
0000000000462bbc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462bc0	mov	x1, x24
0000000000462bc4	mov	w2, #0x1
0000000000462bc8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462bcc	ldrsb	w8, [sp, #0x5f]
0000000000462bd0	tbz	w8, #0x1f, 0x462bdc
0000000000462bd4	ldr	x0, [sp, #0x48]
0000000000462bd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462bdc	ldrsb	w8, [sp, #0x2f]
0000000000462be0	tbz	w8, #0x1f, 0x462bec
0000000000462be4	ldr	x0, [sp, #0x18]
0000000000462be8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462bec	ldrsb	w8, [sp, #0x47]
0000000000462bf0	tbz	w8, #0x1f, 0x462bfc
0000000000462bf4	ldr	x0, [sp, #0x30]
0000000000462bf8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462bfc	ldrsb	w8, [sp, #0x77]
0000000000462c00	tbz	w8, #0x1f, 0x462c0c
0000000000462c04	ldr	x0, [sp, #0x60]
0000000000462c08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462c0c	ldursb	w8, [x29, #-0x51]
0000000000462c10	tbz	w8, #0x1f, 0x462c1c
0000000000462c14	ldur	x0, [x29, #-0x68]
0000000000462c18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462c1c	add	x21, x21, #0x1
0000000000462c20	ldr	x8, [x20, #0x90]
0000000000462c24	cmp	x8, x21
0000000000462c28	b.hi	0x462b08
0000000000462c2c	ldp	x9, x8, [x20, #0x68]
0000000000462c30	cmp	x8, x9
0000000000462c34	b.ne	0x462c44
0000000000462c38	ldp	x9, x8, [x20, #0x50]
0000000000462c3c	cmp	x8, x9
0000000000462c40	b.eq	0x462fd8
0000000000462c44	mov	w8, #0x3e
0000000000462c48	sturb	w8, [x29, #-0x68]
0000000000462c4c	sub	x21, x29, #0x68
0000000000462c50	sub	x1, x29, #0x68
0000000000462c54	mov	x0, x19
0000000000462c58	mov	w2, #0x1
0000000000462c5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462c60	sub	x8, x29, #0x68
0000000000462c64	bl	__Z10GetTextEOLv
0000000000462c68	ldurb	w8, [x29, #-0x51]
0000000000462c6c	sxtb	w9, w8
0000000000462c70	ldp	x10, x11, [x29, #-0x68]
0000000000462c74	cmp	w9, #0x0
0000000000462c78	csel	x1, x10, x21, lt
0000000000462c7c	csel	x2, x11, x8, lt
0000000000462c80	mov	x0, x19
0000000000462c84	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462c88	ldursb	w8, [x29, #-0x51]
0000000000462c8c	tbz	w8, #0x1f, 0x462c98
0000000000462c90	ldur	x0, [x29, #-0x68]
0000000000462c94	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462c98	mov	w25, #0x0
0000000000462c9c	ldp	x9, x8, [x20, #0x50]
0000000000462ca0	cmp	x8, x9
0000000000462ca4	b.eq	0x462d84
0000000000462ca8	mov	x21, #0x0
0000000000462cac	adrp	x22, 1224 ; 0x92a000
0000000000462cb0	add	x22, x22, #0x28a ; literal pool for: "<!-- "
0000000000462cb4	sub	x26, x29, #0x68
0000000000462cb8	add	x27, sp, #0x60
0000000000462cbc	mov	x28, #-0x5555555555555556
0000000000462cc0	movk	x28, #0xaaab
0000000000462cc4	adrp	x23, 1224 ; 0x92a000
0000000000462cc8	add	x23, x23, #0x290 ; literal pool for: " -->"
0000000000462ccc	mov	x0, x19
0000000000462cd0	mov	x1, x22
0000000000462cd4	mov	w2, #0x5
0000000000462cd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462cdc	mov	x24, x0
0000000000462ce0	sub	x8, x29, #0x68
0000000000462ce4	mov	x0, x20
0000000000462ce8	mov	x1, x21
0000000000462cec	bl	__ZNK8CXmlNode13GetNthCommentEi
0000000000462cf0	ldurb	w8, [x29, #-0x51]
0000000000462cf4	sxtb	w9, w8
0000000000462cf8	ldp	x10, x11, [x29, #-0x68]
0000000000462cfc	cmp	w9, #0x0
0000000000462d00	csel	x1, x10, x26, lt
0000000000462d04	csel	x2, x11, x8, lt
0000000000462d08	mov	x0, x24
0000000000462d0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462d10	mov	x1, x23
0000000000462d14	mov	w2, #0x4
0000000000462d18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462d1c	mov	x24, x0
0000000000462d20	add	x8, sp, #0x60
0000000000462d24	bl	__Z10GetTextEOLv
0000000000462d28	ldrb	w8, [sp, #0x77]
0000000000462d2c	sxtb	w9, w8
0000000000462d30	ldp	x10, x11, [sp, #0x60]
0000000000462d34	cmp	w9, #0x0
0000000000462d38	csel	x1, x10, x27, lt
0000000000462d3c	csel	x2, x11, x8, lt
0000000000462d40	mov	x0, x24
0000000000462d44	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000462d48	ldrsb	w8, [sp, #0x77]
0000000000462d4c	tbz	w8, #0x1f, 0x462d58
0000000000462d50	ldr	x0, [sp, #0x60]
0000000000462d54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462d58	ldursb	w8, [x29, #-0x51]
0000000000462d5c	tbz	w8, #0x1f, 0x462d68
0000000000462d60	ldur	x0, [x29, #-0x68]
0000000000462d64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462d68	add	x21, x21, #0x1
0000000000462d6c	ldp	x9, x8, [x20, #0x50]
0000000000462d70	sub	x8, x8, x9
0000000000462d74	asr	x8, x8, #3
0000000000462d78	mul	x8, x8, x28
0000000000462d7c	cmp	x8, x21
0000000000462d80	b.hi	0x462ccc
0000000000462d84	ldrsb	w8, [x20, #0x4f]
0000000000462d88	tbnz	w8, #0x1f, 0x462dbc
0000000000462d8c	and	x8, x8, #0xff
0000000000462d90	b	0x462dc0
0000000000462d94	ldrsb	w8, [sp, #0x77]
0000000000462d98	tbz	w8, #0x1f, 0x462da4
0000000000462d9c	ldr	x0, [sp, #0x60]
0000000000462da0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462da4	ldursb	w8, [x29, #-0x51]
0000000000462da8	tbz	w8, #0x1f, 0x462db4
0000000000462dac	ldur	x0, [x29, #-0x68]
0000000000462db0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462db4	mov	w0, #0x0
0000000000462db8	b	0x462fb8
0000000000462dbc	ldr	x8, [x20, #0x40]
0000000000462dc0	ldr	x22, [sp, #0x10]
0000000000462dc4	cbz	x8, 0x462e9c
0000000000462dc8	add	x21, x20, #0x38
0000000000462dcc	adrp	x1, 1203 ; 0x915000
0000000000462dd0	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000462dd4	add	x0, sp, #0x60
0000000000462dd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000462ddc	add	x8, sp, #0x48
0000000000462de0	mov	x0, x21
0000000000462de4	mov	w1, #0x1
0000000000462de8	bl	__ZN8CXmlNode6EncodeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
; ... (truncated 210 instructions)
```

### `CXmlNode::XMLPut1(XMLDataSink&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8CXmlNode7XMLPut1ER11XMLDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEESA_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：185 行

```asm
0000000000461aec	sub	sp, sp, #0x80
0000000000461af0	stp	x28, x27, [sp, #0x20]
0000000000461af4	stp	x26, x25, [sp, #0x30]
0000000000461af8	stp	x24, x23, [sp, #0x40]
0000000000461afc	stp	x22, x21, [sp, #0x50]
0000000000461b00	stp	x20, x19, [sp, #0x60]
0000000000461b04	stp	x29, x30, [sp, #0x70]
0000000000461b08	add	x29, sp, #0x70
0000000000461b0c	mov	x20, x1
0000000000461b10	mov	x19, x0
0000000000461b14	ldrsb	w8, [x2, #0x17]
0000000000461b18	tbnz	w8, #0x1f, 0x461b30
0000000000461b1c	ldr	q0, [x2]
0000000000461b20	str	q0, [sp]
0000000000461b24	ldr	x8, [x2, #0x10]
0000000000461b28	str	x8, [sp, #0x10]
0000000000461b2c	b	0x461b3c
0000000000461b30	ldp	x1, x2, [x2]
0000000000461b34	mov	x0, sp
0000000000461b38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000461b3c	ldrb	w10, [sp, #0x17]
0000000000461b40	sxtb	w9, w10
0000000000461b44	ldr	x14, [sp, #0x8]
0000000000461b48	cmp	w9, #0x0
0000000000461b4c	csel	x8, x14, x10, lt
0000000000461b50	cbnz	x8, 0x461b70
0000000000461b54	adrp	x1, 1225 ; 0x92a000
0000000000461b58	add	x1, x1, #0x270 ; literal pool for: "&<>'\"\n\015"
0000000000461b5c	mov	x0, sp
0000000000461b60	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000461b64	ldrb	w10, [sp, #0x17]
0000000000461b68	ldr	x14, [sp, #0x8]
0000000000461b6c	mov	x9, x10
0000000000461b70	ldrsb	w13, [x20, #0x17]
0000000000461b74	lsr	w12, w13, #31
0000000000461b78	ldp	x8, x11, [x20]
0000000000461b7c	and	x15, x13, #0xff
0000000000461b80	cmp	w13, #0x0
0000000000461b84	csel	x17, x11, x15, lt
0000000000461b88	sxtb	w15, w9
0000000000461b8c	cmp	w15, #0x0
0000000000461b90	csel	x14, x14, x10, lt
0000000000461b94	cmp	x17, #0x0
0000000000461b98	mov	x10, #0x0
0000000000461b9c	ccmp	x14, #0x0, #0x4, ne
0000000000461ba0	b.ne	0x461bb4
0000000000461ba4	tbz	w12, #0x0, 0x461d5c
0000000000461ba8	cmp	x11, x10
0000000000461bac	b.hi	0x461d6c
0000000000461bb0	b	0x461d80
0000000000461bb4	cmp	w15, #0x0
0000000000461bb8	ldr	x15, [sp]
0000000000461bbc	mov	x21, sp
0000000000461bc0	csel	x16, x15, x21, lt
0000000000461bc4	cmp	w13, #0x0
0000000000461bc8	adrp	x23, 1225 ; 0x92a000
0000000000461bcc	add	x23, x23, #0x278 ; literal pool for: "&#010;"
0000000000461bd0	adrp	x24, 1225 ; 0x92a000
0000000000461bd4	add	x24, x24, #0x27f ; literal pool for: "&#013;"
0000000000461bd8	adrp	x25, 1208 ; 0x919000
0000000000461bdc	add	x25, x25, #0x66b ; literal pool for: "&quot;"
0000000000461be0	adrp	x26, 1208 ; 0x919000
0000000000461be4	add	x26, x26, #0x665 ; literal pool for: "&amp;"
0000000000461be8	csel	x15, x8, x20, lt
0000000000461bec	adrp	x27, 1208 ; 0x919000
0000000000461bf0	add	x27, x27, #0x672 ; literal pool for: "&apos;"
0000000000461bf4	adrp	x28, 1208 ; 0x919000
0000000000461bf8	add	x28, x28, #0x660 ; literal pool for: "&gt;"
0000000000461bfc	add	x0, x15, x10
0000000000461c00	add	x17, x15, x17
0000000000461c04	ldrb	w1, [x0]
0000000000461c08	mov	x2, x14
0000000000461c0c	mov	x3, x16
0000000000461c10	ldrb	w4, [x3]
0000000000461c14	cmp	w1, w4
0000000000461c18	b.eq	0x461c38
0000000000461c1c	add	x3, x3, #0x1
0000000000461c20	subs	x2, x2, #0x1
0000000000461c24	b.ne	0x461c10
0000000000461c28	add	x0, x0, #0x1
0000000000461c2c	cmp	x0, x17
0000000000461c30	b.ne	0x461c04
0000000000461c34	b	0x461ba4
0000000000461c38	cmp	x0, x17
0000000000461c3c	b.eq	0x461ba4
0000000000461c40	sub	x22, x0, x15
0000000000461c44	cmn	x22, #0x1
0000000000461c48	b.eq	0x461ba4
0000000000461c4c	subs	x2, x22, x10
0000000000461c50	b.ls	0x461c70
0000000000461c54	ldr	x0, [x19]
0000000000461c58	tst	w12, #0x1
0000000000461c5c	csel	x8, x8, x20, ne
0000000000461c60	add	x1, x8, x10
0000000000461c64	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
0000000000461c68	ldrb	w13, [x20, #0x17]
0000000000461c6c	ldr	x8, [x20]
0000000000461c70	sxtb	w9, w13
0000000000461c74	cmp	w9, #0x0
0000000000461c78	csel	x8, x8, x20, lt
0000000000461c7c	ldrsb	w8, [x8, x22]
0000000000461c80	cmp	w8, #0x25
0000000000461c84	b.le	0x461ca8
0000000000461c88	cmp	w8, #0x3b
0000000000461c8c	b.gt	0x461cc8
0000000000461c90	cmp	w8, #0x26
0000000000461c94	b.eq	0x461ce0
0000000000461c98	cmp	w8, #0x27
0000000000461c9c	b.ne	0x461d14
0000000000461ca0	mov	x1, x27
0000000000461ca4	b	0x461cf8
0000000000461ca8	cmp	w8, #0xa
0000000000461cac	b.eq	0x461cec
0000000000461cb0	cmp	w8, #0xd
0000000000461cb4	b.eq	0x461cf4
0000000000461cb8	cmp	w8, #0x22
0000000000461cbc	b.ne	0x461d14
0000000000461cc0	mov	x1, x25
0000000000461cc4	b	0x461cf8
0000000000461cc8	cmp	w8, #0x3c
0000000000461ccc	b.eq	0x461d00
0000000000461cd0	cmp	w8, #0x3e
0000000000461cd4	b.ne	0x461d14
0000000000461cd8	mov	x1, x28
0000000000461cdc	b	0x461d08
0000000000461ce0	mov	x1, x26
0000000000461ce4	mov	w2, #0x5
0000000000461ce8	b	0x461d0c
0000000000461cec	mov	x1, x23
0000000000461cf0	b	0x461cf8
0000000000461cf4	mov	x1, x24
0000000000461cf8	mov	w2, #0x6
0000000000461cfc	b	0x461d0c
0000000000461d00	adrp	x1, 1208 ; 0x919000
0000000000461d04	add	x1, x1, #0x65b ; literal pool for: "&lt;"
0000000000461d08	mov	w2, #0x4
0000000000461d0c	ldr	x0, [x19]
0000000000461d10	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000461d14	add	x10, x22, #0x1
0000000000461d18	ldrsb	w13, [x20, #0x17]
0000000000461d1c	lsr	w12, w13, #31
0000000000461d20	ldp	x8, x11, [x20]
0000000000461d24	and	x9, x13, #0xff
0000000000461d28	cmp	w13, #0x0
0000000000461d2c	csel	x15, x8, x20, lt
0000000000461d30	csel	x17, x11, x9, lt
0000000000461d34	ldrb	w14, [sp, #0x17]
0000000000461d38	sxtb	w9, w14
0000000000461d3c	ldp	x16, x0, [sp]
0000000000461d40	cmp	w9, #0x0
0000000000461d44	csel	x16, x16, x21, lt
0000000000461d48	csel	x14, x0, x14, lt
0000000000461d4c	cmp	x17, x10
0000000000461d50	b.ls	0x461ba4
0000000000461d54	cbnz	x14, 0x461bfc
0000000000461d58	b	0x461ba4
0000000000461d5c	cmp	x10, w13, uxtb
0000000000461d60	b.hs	0x461d80
0000000000461d64	and	x11, x13, #0xff
0000000000461d68	mov	x8, x20
0000000000461d6c	ldr	x0, [x19]
0000000000461d70	add	x1, x8, x10
0000000000461d74	sub	x2, x11, x10
0000000000461d78	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
0000000000461d7c	ldrb	w9, [sp, #0x17]
0000000000461d80	tbz	w9, #0x7, 0x461d8c
0000000000461d84	ldr	x0, [sp]
0000000000461d88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461d8c	ldp	x29, x30, [sp, #0x70]
0000000000461d90	ldp	x20, x19, [sp, #0x60]
0000000000461d94	ldp	x22, x21, [sp, #0x50]
0000000000461d98	ldp	x24, x23, [sp, #0x40]
0000000000461d9c	ldp	x26, x25, [sp, #0x30]
0000000000461da0	ldp	x28, x27, [sp, #0x20]
0000000000461da4	add	sp, sp, #0x80
0000000000461da8	ret
0000000000461dac	b	0x461db4
0000000000461db0	b	0x461db4
0000000000461db4	mov	x19, x0
0000000000461db8	ldrsb	w8, [sp, #0x17]
0000000000461dbc	tbz	w8, #0x1f, 0x461dc8
0000000000461dc0	ldr	x0, [sp]
0000000000461dc4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461dc8	mov	x0, x19
0000000000461dcc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::ParsePath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)`

- **符号原名**：`__ZN8CXmlNode9ParsePathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIS6_NS4_IS6_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
00000000004620f4	sub	sp, sp, #0x50
00000000004620f8	stp	x22, x21, [sp, #0x20]
00000000004620fc	stp	x20, x19, [sp, #0x30]
0000000000462100	stp	x29, x30, [sp, #0x40]
0000000000462104	add	x29, sp, #0x40
0000000000462108	mov	x19, x1
000000000046210c	mov	x20, x0
0000000000462110	mov	x0, x1
0000000000462114	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
0000000000462118	mov	x22, #0x0
000000000046211c	stp	xzr, xzr, [sp, #0x8]
0000000000462120	str	xzr, [sp, #0x18]
0000000000462124	ldrsb	w8, [x20, #0x17]
0000000000462128	tbnz	w8, #0x1f, 0x462150
000000000046212c	and	x8, x8, #0xff
0000000000462130	cmp	x22, x8
0000000000462134	b.hs	0x462214
0000000000462138	ldrb	w8, [x20, x22]
000000000046213c	cmp	w8, #0x2f
0000000000462140	b.eq	0x462174
0000000000462144	cmp	w8, #0x5c
0000000000462148	b.eq	0x462174
000000000046214c	b	0x4621b8
0000000000462150	ldr	x8, [x20, #0x8]
0000000000462154	cmp	x8, x22
0000000000462158	b.ls	0x462214
000000000046215c	ldr	x8, [x20]
0000000000462160	ldrb	w8, [x8, x22]
0000000000462164	cmp	w8, #0x5c
0000000000462168	b.eq	0x462174
000000000046216c	cmp	w8, #0x2f
0000000000462170	b.ne	0x4621b8
0000000000462174	ldrb	w9, [sp, #0x1f]
0000000000462178	sxtb	w8, w9
000000000046217c	ldr	x2, [sp, #0x10]
0000000000462180	cmp	w8, #0x0
0000000000462184	csel	x9, x2, x9, lt
0000000000462188	cmp	x9, #0x0
000000000046218c	ccmp	x22, #0x0, #0x4, eq
0000000000462190	b.ne	0x462250
0000000000462194	ldp	x21, x9, [x19, #0x8]
0000000000462198	cmp	x21, x9
000000000046219c	b.eq	0x4621c8
00000000004621a0	tbnz	w8, #0x1f, 0x4621d8
00000000004621a4	ldur	q0, [sp, #0x8]
00000000004621a8	ldr	x8, [sp, #0x18]
00000000004621ac	str	x8, [x21, #0x10]
00000000004621b0	str	q0, [x21]
00000000004621b4	b	0x4621e4
00000000004621b8	sxtb	w1, w8
00000000004621bc	add	x0, sp, #0x8
00000000004621c0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004621c4	b	0x46220c
00000000004621c8	add	x1, sp, #0x8
00000000004621cc	mov	x0, x19
00000000004621d0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000004621d4	b	0x4621ec
00000000004621d8	ldr	x1, [sp, #0x8]
00000000004621dc	mov	x0, x21
00000000004621e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004621e4	add	x8, x21, #0x18
00000000004621e8	str	x8, [x19, #0x8]
00000000004621ec	ldrsb	w8, [sp, #0x1f]
00000000004621f0	tbnz	w8, #0x1f, 0x462200
00000000004621f4	strb	wzr, [sp, #0x8]
00000000004621f8	strb	wzr, [sp, #0x1f]
00000000004621fc	b	0x46220c
0000000000462200	ldr	x8, [sp, #0x8]
0000000000462204	strb	wzr, [x8]
0000000000462208	str	xzr, [sp, #0x10]
000000000046220c	add	x22, x22, #0x1
0000000000462210	b	0x462124
0000000000462214	ldrb	w9, [sp, #0x1f]
0000000000462218	sxtb	w8, w9
000000000046221c	ldr	x2, [sp, #0x10]
0000000000462220	cmp	w8, #0x0
0000000000462224	csel	x9, x2, x9, lt
0000000000462228	cbz	x9, 0x462280
000000000046222c	ldp	x20, x9, [x19, #0x8]
0000000000462230	cmp	x20, x9
0000000000462234	b.eq	0x46225c
0000000000462238	tbnz	w8, #0x1f, 0x46226c
000000000046223c	ldur	q0, [sp, #0x8]
0000000000462240	ldr	x8, [sp, #0x18]
0000000000462244	str	x8, [x20, #0x10]
0000000000462248	str	q0, [x20]
000000000046224c	b	0x462278
0000000000462250	mov	x19, #0x0
0000000000462254	tbz	w8, #0x7, 0x4622a8
0000000000462258	b	0x4622a0
000000000046225c	add	x1, sp, #0x8
0000000000462260	mov	x0, x19
0000000000462264	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
0000000000462268	b	0x462280
000000000046226c	ldr	x1, [sp, #0x8]
0000000000462270	mov	x0, x20
0000000000462274	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000462278	add	x8, x20, #0x18
000000000046227c	str	x8, [x19, #0x8]
0000000000462280	ldp	x9, x8, [x19]
0000000000462284	sub	x8, x8, x9
0000000000462288	asr	x8, x8, #3
000000000046228c	mov	x9, #-0x5555555555555556
0000000000462290	movk	x9, #0xaaab
0000000000462294	mul	x19, x8, x9
0000000000462298	ldrb	w8, [sp, #0x1f]
000000000046229c	tbz	w8, #0x7, 0x4622a8
00000000004622a0	ldr	x0, [sp, #0x8]
00000000004622a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004622a8	mov	x0, x19
00000000004622ac	ldp	x29, x30, [sp, #0x40]
00000000004622b0	ldp	x20, x19, [sp, #0x30]
00000000004622b4	ldp	x22, x21, [sp, #0x20]
00000000004622b8	add	sp, sp, #0x50
00000000004622bc	ret
00000000004622c0	mov	x22, x0
00000000004622c4	str	x20, [x19, #0x8]
00000000004622c8	b	0x4622e0
00000000004622cc	b	0x4622dc
00000000004622d0	mov	x22, x0
00000000004622d4	str	x21, [x19, #0x8]
00000000004622d8	b	0x4622e0
00000000004622dc	mov	x22, x0
00000000004622e0	ldrsb	w8, [sp, #0x1f]
00000000004622e4	tbz	w8, #0x1f, 0x4622f0
00000000004622e8	ldr	x0, [sp, #0x8]
00000000004622ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004622f0	mov	x0, x22
00000000004622f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::GetFirstChild(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, char const*) const`

- **符号原名**：`__ZNK8CXmlNode13GetFirstChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
00000000004626fc	sub	sp, sp, #0x70
0000000000462700	stp	x26, x25, [sp, #0x20]
0000000000462704	stp	x24, x23, [sp, #0x30]
0000000000462708	stp	x22, x21, [sp, #0x40]
000000000046270c	stp	x20, x19, [sp, #0x50]
0000000000462710	stp	x29, x30, [sp, #0x60]
0000000000462714	add	x29, sp, #0x60
0000000000462718	mov	x19, x3
000000000046271c	mov	x20, x2
0000000000462720	mov	x22, x1
0000000000462724	mov	x21, x0
0000000000462728	adrp	x8, 1203 ; 0x915000
000000000046272c	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000462730	cmp	x2, #0x0
0000000000462734	csel	x1, x8, x2, eq
0000000000462738	add	x0, sp, #0x8
000000000046273c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000462740	ldp	x25, x8, [x21, #0x68]
0000000000462744	cmp	x8, x25
0000000000462748	b.eq	0x462848
000000000046274c	mov	x24, #0x0
0000000000462750	ldr	x23, [x25, x24, lsl #3]
0000000000462754	ldrb	w8, [x23, #0x37]
0000000000462758	sxtb	w9, w8
000000000046275c	ldr	x10, [x23, #0x28]
0000000000462760	cmp	w9, #0x0
0000000000462764	csel	x2, x10, x8, lt
0000000000462768	ldrb	w9, [x22, #0x17]
000000000046276c	sxtb	w10, w9
0000000000462770	ldr	x11, [x22, #0x8]
0000000000462774	cmp	w10, #0x0
0000000000462778	csel	x9, x11, x9, lt
000000000046277c	cmp	x2, x9
0000000000462780	b.ne	0x462834
0000000000462784	add	x9, x23, #0x20
0000000000462788	ldr	x11, [x22]
000000000046278c	cmp	w10, #0x0
0000000000462790	csel	x1, x11, x22, lt
0000000000462794	tbnz	w8, #0x7, 0x4627c0
0000000000462798	cbz	x2, 0x4627cc
000000000046279c	ldrb	w10, [x9]
00000000004627a0	ldrb	w11, [x1]
00000000004627a4	cmp	w10, w11
00000000004627a8	b.ne	0x462834
00000000004627ac	add	x9, x9, #0x1
00000000004627b0	add	x1, x1, #0x1
00000000004627b4	subs	x8, x8, #0x1
00000000004627b8	b.ne	0x46279c
00000000004627bc	b	0x4627cc
00000000004627c0	ldr	x0, [x9]
00000000004627c4	bl	0x88967c ; symbol stub for: _memcmp
00000000004627c8	cbnz	w0, 0x462834
00000000004627cc	cbz	x20, 0x462880
00000000004627d0	add	x1, sp, #0x8
00000000004627d4	mov	x0, x23
00000000004627d8	bl	__ZNK8CXmlNode12GetAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004627dc	mov	x23, x0
00000000004627e0	mov	x0, x19
00000000004627e4	bl	0x889ba4 ; symbol stub for: _strlen
00000000004627e8	mov	x2, x0
00000000004627ec	ldrsb	w8, [x23, #0x17]
00000000004627f0	tbnz	w8, #0x1f, 0x46280c
00000000004627f4	and	x8, x8, #0xff
00000000004627f8	cmp	x2, x8
00000000004627fc	b.ne	0x462834
0000000000462800	cmn	x2, #0x1
0000000000462804	b.ne	0x462824
0000000000462808	b	0x462888
000000000046280c	ldr	x8, [x23, #0x8]
0000000000462810	cmp	x2, x8
0000000000462814	b.ne	0x462834
0000000000462818	cmn	x2, #0x1
000000000046281c	b.eq	0x462888
0000000000462820	ldr	x23, [x23]
0000000000462824	mov	x0, x23
0000000000462828	mov	x1, x19
000000000046282c	bl	0x88967c ; symbol stub for: _memcmp
0000000000462830	cbz	w0, 0x46287c
0000000000462834	add	x24, x24, #0x1
0000000000462838	ldp	x25, x8, [x21, #0x68]
000000000046283c	sub	x8, x8, x25
0000000000462840	cmp	x24, x8, asr #3
0000000000462844	b.lo	0x462750
0000000000462848	mov	x19, #0x0
000000000046284c	ldrsb	w8, [sp, #0x1f]
0000000000462850	tbz	w8, #0x1f, 0x46285c
0000000000462854	ldr	x0, [sp, #0x8]
0000000000462858	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046285c	mov	x0, x19
0000000000462860	ldp	x29, x30, [sp, #0x60]
0000000000462864	ldp	x20, x19, [sp, #0x50]
0000000000462868	ldp	x22, x21, [sp, #0x40]
000000000046286c	ldp	x24, x23, [sp, #0x30]
0000000000462870	ldp	x26, x25, [sp, #0x20]
0000000000462874	add	sp, sp, #0x70
0000000000462878	ret
000000000046287c	ldr	x25, [x21, #0x68]
0000000000462880	ldr	x19, [x25, w24, uxtw #3]
0000000000462884	b	0x46284c
0000000000462888	mov	x0, x23
000000000046288c	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
0000000000462890	brk	#0x1
0000000000462894	bl	___clang_call_terminate
0000000000462898	mov	x19, x0
000000000046289c	ldrsb	w8, [sp, #0x1f]
00000000004628a0	tbz	w8, #0x1f, 0x4628ac
00000000004628a4	ldr	x0, [sp, #0x8]
00000000004628a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004628ac	mov	x0, x19
00000000004628b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::GetChildNodes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CXmlNode const*, std::__1::allocator<CXmlNode const*>>&) const`

- **符号原名**：`__ZNK8CXmlNode13GetChildNodesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIPKS_NS4_ISB_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
0000000000462548	stp	x28, x27, [sp, #-0x60]!
000000000046254c	stp	x26, x25, [sp, #0x10]
0000000000462550	stp	x24, x23, [sp, #0x20]
0000000000462554	stp	x22, x21, [sp, #0x30]
0000000000462558	stp	x20, x19, [sp, #0x40]
000000000046255c	stp	x29, x30, [sp, #0x50]
0000000000462560	add	x29, sp, #0x50
0000000000462564	ldr	x8, [x2]
0000000000462568	str	x8, [x2, #0x8]
000000000046256c	ldp	x26, x9, [x0, #0x68]
0000000000462570	cmp	x9, x26
0000000000462574	b.eq	0x4626cc
0000000000462578	mov	x19, x2
000000000046257c	mov	x20, x1
0000000000462580	mov	x21, x0
0000000000462584	mov	x23, #0x0
0000000000462588	add	x22, x2, #0x10
000000000046258c	mov	x24, #0x7ffffffffffffff8
0000000000462590	mov	x25, #0x1fffffffffffffff
0000000000462594	ldr	x27, [x26, x23, lsl #3]
0000000000462598	ldrb	w8, [x27, #0x37]
000000000046259c	sxtb	w9, w8
00000000004625a0	ldr	x10, [x27, #0x28]
00000000004625a4	cmp	w9, #0x0
00000000004625a8	csel	x2, x10, x8, lt
00000000004625ac	ldrb	w9, [x20, #0x17]
00000000004625b0	sxtb	w10, w9
00000000004625b4	ldr	x11, [x20, #0x8]
00000000004625b8	cmp	w10, #0x0
00000000004625bc	csel	x9, x11, x9, lt
00000000004625c0	cmp	x2, x9
00000000004625c4	b.ne	0x4626b0
00000000004625c8	add	x9, x27, #0x20
00000000004625cc	ldr	x11, [x20]
00000000004625d0	cmp	w10, #0x0
00000000004625d4	csel	x1, x11, x20, lt
00000000004625d8	tbnz	w8, #0x7, 0x462604
00000000004625dc	cbz	x2, 0x462610
00000000004625e0	ldrb	w10, [x9]
00000000004625e4	ldrb	w11, [x1]
00000000004625e8	cmp	w10, w11
00000000004625ec	b.ne	0x4626b0
00000000004625f0	add	x9, x9, #0x1
00000000004625f4	add	x1, x1, #0x1
00000000004625f8	subs	x8, x8, #0x1
00000000004625fc	b.ne	0x4625e0
0000000000462600	b	0x462610
0000000000462604	ldr	x0, [x9]
0000000000462608	bl	0x88967c ; symbol stub for: _memcmp
000000000046260c	cbnz	w0, 0x4626b0
0000000000462610	ldp	x8, x9, [x19, #0x8]
0000000000462614	cmp	x8, x9
0000000000462618	b.eq	0x462628
000000000046261c	str	x27, [x8], #0x8
0000000000462620	str	x8, [x19, #0x8]
0000000000462624	b	0x4626b0
0000000000462628	ldr	x9, [x19]
000000000046262c	sub	x8, x8, x9
0000000000462630	asr	x28, x8, #3
0000000000462634	add	x9, x28, #0x1
0000000000462638	lsr	x10, x9, #61
000000000046263c	cbnz	x10, 0x4626f4
0000000000462640	asr	x10, x8, #2
0000000000462644	cmp	x10, x9
0000000000462648	csel	x9, x10, x9, hi
000000000046264c	cmp	x8, x24
0000000000462650	csel	x1, x9, x25, lo
0000000000462654	cbz	x1, 0x462668
0000000000462658	mov	x0, x22
000000000046265c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK8CXmlNodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000462660	ldr	x27, [x26, x23, lsl #3]
0000000000462664	b	0x46266c
0000000000462668	mov	x0, #0x0
000000000046266c	add	x9, x0, x28, lsl #3
0000000000462670	mov	x10, x9
0000000000462674	str	x27, [x10], #0x8
0000000000462678	ldp	x11, x8, [x19]
000000000046267c	cmp	x8, x11
0000000000462680	b.eq	0x462698
0000000000462684	ldr	x12, [x8, #-0x8]!
0000000000462688	str	x12, [x9, #-0x8]!
000000000046268c	cmp	x8, x11
0000000000462690	b.ne	0x462684
0000000000462694	ldr	x8, [x19]
0000000000462698	add	x11, x0, x1, lsl #3
000000000046269c	stp	x9, x10, [x19]
00000000004626a0	str	x11, [x19, #0x10]
00000000004626a4	cbz	x8, 0x4626b0
00000000004626a8	mov	x0, x8
00000000004626ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004626b0	add	x23, x23, #0x1
00000000004626b4	ldp	x26, x8, [x21, #0x68]
00000000004626b8	sub	x8, x8, x26
00000000004626bc	cmp	x23, x8, asr #3
00000000004626c0	b.lo	0x462594
00000000004626c4	ldp	x8, x9, [x19]
00000000004626c8	b	0x4626d0
00000000004626cc	mov	x9, x8
00000000004626d0	sub	x8, x9, x8
00000000004626d4	asr	x0, x8, #3
00000000004626d8	ldp	x29, x30, [sp, #0x50]
00000000004626dc	ldp	x20, x19, [sp, #0x40]
00000000004626e0	ldp	x22, x21, [sp, #0x30]
00000000004626e4	ldp	x24, x23, [sp, #0x20]
00000000004626e8	ldp	x26, x25, [sp, #0x10]
00000000004626ec	ldp	x28, x27, [sp], #0x60
00000000004626f0	ret
00000000004626f4	mov	x0, x19
00000000004626f8	bl	__ZNKSt3__16vectorIPK8CXmlNodeNS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
```

### `CXmlNode::CXmlNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8CXmlNodeC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
0000000000461744	sub	sp, sp, #0x60
0000000000461748	stp	x24, x23, [sp, #0x20]
000000000046174c	stp	x22, x21, [sp, #0x30]
0000000000461750	stp	x20, x19, [sp, #0x40]
0000000000461754	stp	x29, x30, [sp, #0x50]
0000000000461758	add	x29, sp, #0x50
000000000046175c	mov	x22, x1
0000000000461760	mov	x19, x0
0000000000461764	adrp	x8, 1383 ; 0x9c8000
0000000000461768	add	x8, x8, #0xfa8
000000000046176c	add	x8, x8, #0x10
0000000000461770	str	x8, [x0]
0000000000461774	movi.2d	v0, #0000000000000000
0000000000461778	mov	x24, x0
000000000046177c	str	q0, [x24, #0x8]!
0000000000461780	mov	x8, x0
0000000000461784	str	xzr, [x8, #0x88]!
0000000000461788	mov	x21, x0
000000000046178c	str	x8, [x21, #0x80]!
0000000000461790	str	xzr, [x0, #0x90]
0000000000461794	add	x20, x0, #0x20
0000000000461798	stur	q0, [x0, #0x18]
000000000046179c	stur	q0, [x0, #0x28]
00000000004617a0	stur	q0, [x0, #0x38]
00000000004617a4	stur	q0, [x0, #0x48]
00000000004617a8	stur	q0, [x0, #0x58]
00000000004617ac	stur	q0, [x0, #0x68]
00000000004617b0	str	xzr, [x0, #0x78]
00000000004617b4	mov	x0, x1
00000000004617b8	mov	w1, #0x3a
00000000004617bc	mov	x2, #0x0
00000000004617c0	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000004617c4	cmn	x0, #0x1
00000000004617c8	b.eq	0x461844
00000000004617cc	mov	x23, x0
00000000004617d0	mov	x0, sp
00000000004617d4	add	x4, sp, #0x18
00000000004617d8	mov	x1, x22
00000000004617dc	mov	x2, #0x0
00000000004617e0	mov	x3, x23
00000000004617e4	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000004617e8	ldrsb	w8, [x19, #0x1f]
00000000004617ec	tbz	w8, #0x1f, 0x4617f8
00000000004617f0	ldr	x0, [x24]
00000000004617f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004617f8	ldr	q0, [sp]
00000000004617fc	str	q0, [x24]
0000000000461800	ldr	x8, [sp, #0x10]
0000000000461804	str	x8, [x24, #0x10]
0000000000461808	add	x2, x23, #0x1
000000000046180c	mov	x0, sp
0000000000461810	add	x4, sp, #0x18
0000000000461814	mov	x1, x22
0000000000461818	mov	x3, #-0x1
000000000046181c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000461820	ldrsb	w8, [x19, #0x37]
0000000000461824	tbz	w8, #0x1f, 0x461830
0000000000461828	ldr	x0, [x20]
000000000046182c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461830	ldr	q0, [sp]
0000000000461834	str	q0, [x20]
0000000000461838	ldr	x8, [sp, #0x10]
000000000046183c	str	x8, [x20, #0x10]
0000000000461840	b	0x461850
0000000000461844	mov	x0, x20
0000000000461848	mov	x1, x22
000000000046184c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000461850	mov	x0, x19
0000000000461854	ldp	x29, x30, [sp, #0x50]
0000000000461858	ldp	x20, x19, [sp, #0x40]
000000000046185c	ldp	x22, x21, [sp, #0x30]
0000000000461860	ldp	x24, x23, [sp, #0x20]
0000000000461864	add	sp, sp, #0x60
0000000000461868	ret
000000000046186c	b	0x461874
0000000000461870	b	0x461874
0000000000461874	mov	x22, x0
0000000000461878	add	x23, x19, #0x50
000000000046187c	ldr	x1, [x19, #0x88]
0000000000461880	mov	x0, x21
0000000000461884	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000461888	ldr	x0, [x19, #0x68]
000000000046188c	cbz	x0, 0x461898
0000000000461890	str	x0, [x19, #0x70]
0000000000461894	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461898	str	x23, [sp]
000000000046189c	mov	x0, sp
00000000004618a0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004618a4	ldrsb	w8, [x19, #0x4f]
00000000004618a8	tbz	w8, #0x1f, 0x4618b4
00000000004618ac	ldr	x0, [x19, #0x38]
00000000004618b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004618b4	ldrsb	w8, [x19, #0x37]
00000000004618b8	tbz	w8, #0x1f, 0x4618c4
00000000004618bc	ldr	x0, [x20]
00000000004618c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004618c4	ldrsb	w8, [x19, #0x1f]
00000000004618c8	tbz	w8, #0x1f, 0x4618d4
00000000004618cc	ldr	x0, [x24]
00000000004618d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004618d4	mov	x0, x22
00000000004618d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::SelectChildNodes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CXmlNode const*, std::__1::allocator<CXmlNode const*>>&) const`

- **符号原名**：`__ZNK8CXmlNode16SelectChildNodesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIPKS_NS4_ISB_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
0000000000461f80	sub	sp, sp, #0x80
0000000000461f84	stp	x22, x21, [sp, #0x50]
0000000000461f88	stp	x20, x19, [sp, #0x60]
0000000000461f8c	stp	x29, x30, [sp, #0x70]
0000000000461f90	add	x29, sp, #0x70
0000000000461f94	mov	x19, x2
0000000000461f98	mov	x8, x1
0000000000461f9c	mov	x20, x0
0000000000461fa0	stp	xzr, xzr, [sp, #0x38]
0000000000461fa4	str	xzr, [sp, #0x48]
0000000000461fa8	add	x1, sp, #0x38
0000000000461fac	mov	x0, x8
0000000000461fb0	bl	__ZN8CXmlNode9ParsePathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIS6_NS4_IS6_EEEE
0000000000461fb4	cbz	x0, 0x461fdc
0000000000461fb8	ldr	x8, [sp, #0x40]
0000000000461fbc	ldursb	w9, [x8, #-0x1]
0000000000461fc0	tbnz	w9, #0x1f, 0x461fe4
0000000000461fc4	sub	x9, x8, #0x18
0000000000461fc8	ldr	q0, [x9]
0000000000461fcc	ldr	x9, [x9, #0x10]
0000000000461fd0	str	x9, [sp, #0x30]
0000000000461fd4	str	q0, [sp, #0x20]
0000000000461fd8	b	0x461ff4
0000000000461fdc	mov	x19, #0x0
0000000000461fe0	b	0x462078
0000000000461fe4	ldp	x1, x2, [x8, #-0x18]
0000000000461fe8	add	x0, sp, #0x20
0000000000461fec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000461ff0	ldr	x8, [sp, #0x40]
0000000000461ff4	sub	x21, x8, #0x18
0000000000461ff8	ldursb	w8, [x8, #-0x1]
0000000000461ffc	tbz	w8, #0x1f, 0x462008
0000000000462000	ldr	x0, [x21]
0000000000462004	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462008	str	x21, [sp, #0x40]
000000000046200c	ldr	x8, [sp, #0x38]
0000000000462010	cmp	x8, x21
0000000000462014	b.eq	0x46203c
0000000000462018	add	x8, sp, #0x8
000000000046201c	add	x0, sp, #0x38
0000000000462020	bl	__ZN8CXmlNode8MakePathERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
0000000000462024	add	x1, sp, #0x8
0000000000462028	mov	x0, x20
000000000046202c	bl	__ZNK8CXmlNode16SelectFirstChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000462030	mov	x20, x0
0000000000462034	ldrsb	w8, [sp, #0x1f]
0000000000462038	tbnz	w8, #0x1f, 0x462058
000000000046203c	cbz	x20, 0x462064
0000000000462040	add	x1, sp, #0x20
0000000000462044	mov	x0, x20
0000000000462048	mov	x2, x19
000000000046204c	bl	__ZNK8CXmlNode13GetChildNodesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIPKS_NS4_ISB_EEEE
0000000000462050	mov	x19, x0
0000000000462054	b	0x462068
0000000000462058	ldr	x0, [sp, #0x8]
000000000046205c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462060	cbnz	x20, 0x462040
0000000000462064	mov	x19, #0x0
0000000000462068	ldrsb	w8, [sp, #0x37]
000000000046206c	tbz	w8, #0x1f, 0x462078
0000000000462070	ldr	x0, [sp, #0x20]
0000000000462074	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462078	add	x8, sp, #0x38
000000000046207c	str	x8, [sp, #0x20]
0000000000462080	add	x0, sp, #0x20
0000000000462084	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000462088	mov	x0, x19
000000000046208c	ldp	x29, x30, [sp, #0x70]
0000000000462090	ldp	x20, x19, [sp, #0x60]
0000000000462094	ldp	x22, x21, [sp, #0x50]
0000000000462098	add	sp, sp, #0x80
000000000046209c	ret
00000000004620a0	b	0x4620d8
00000000004620a4	b	0x4620c0
00000000004620a8	mov	x19, x0
00000000004620ac	ldrsb	w8, [sp, #0x1f]
00000000004620b0	tbz	w8, #0x1f, 0x4620c4
00000000004620b4	ldr	x0, [sp, #0x8]
00000000004620b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004620bc	b	0x4620c4
00000000004620c0	mov	x19, x0
00000000004620c4	ldrsb	w8, [sp, #0x37]
00000000004620c8	tbz	w8, #0x1f, 0x4620dc
00000000004620cc	ldr	x0, [sp, #0x20]
00000000004620d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004620d4	b	0x4620dc
00000000004620d8	mov	x19, x0
00000000004620dc	add	x8, sp, #0x38
00000000004620e0	str	x8, [sp, #0x20]
00000000004620e4	add	x0, sp, #0x20
00000000004620e8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004620ec	mov	x0, x19
00000000004620f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::MakePath(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN8CXmlNode8MakePathERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
00000000004623fc	sub	sp, sp, #0x60
0000000000462400	stp	x24, x23, [sp, #0x20]
0000000000462404	stp	x22, x21, [sp, #0x30]
0000000000462408	stp	x20, x19, [sp, #0x40]
000000000046240c	stp	x29, x30, [sp, #0x50]
0000000000462410	add	x29, sp, #0x50
0000000000462414	mov	x19, x8
0000000000462418	stp	xzr, xzr, [sp, #0x8]
000000000046241c	str	xzr, [sp, #0x18]
0000000000462420	ldp	x1, x8, [x0]
0000000000462424	cmp	x1, x8
0000000000462428	b.eq	0x462454
000000000046242c	sub	x8, x8, x1
0000000000462430	cmp	x8, #0x18
0000000000462434	b.ne	0x462460
0000000000462438	ldrsb	w8, [x1, #0x17]
000000000046243c	tbnz	w8, #0x1f, 0x462500
0000000000462440	ldr	q0, [x1]
0000000000462444	ldr	x8, [x1, #0x10]
0000000000462448	str	x8, [x19, #0x10]
000000000046244c	str	q0, [x19]
0000000000462450	b	0x462510
0000000000462454	stp	xzr, xzr, [x19]
0000000000462458	str	xzr, [x19, #0x10]
000000000046245c	b	0x462510
0000000000462460	mov	x20, x0
0000000000462464	add	x0, sp, #0x8
0000000000462468	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000046246c	ldp	x9, x8, [x20]
0000000000462470	sub	x8, x8, x9
0000000000462474	asr	x8, x8, #3
0000000000462478	mov	x21, #-0x5555555555555556
000000000046247c	movk	x21, #0xaaab
0000000000462480	mul	x8, x8, x21
0000000000462484	cmp	x8, #0x2
0000000000462488	b.lo	0x4624ec
000000000046248c	mov	x22, #0x0
0000000000462490	mov	w23, #0x1
0000000000462494	add	x0, sp, #0x8
0000000000462498	mov	w1, #0x2f
000000000046249c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004624a0	ldr	x8, [x20]
00000000004624a4	add	x8, x8, x22
00000000004624a8	ldr	x9, [x8, #0x18]!
00000000004624ac	ldrb	w10, [x8, #0x17]
00000000004624b0	sxtb	w11, w10
00000000004624b4	ldr	x12, [x8, #0x8]
00000000004624b8	cmp	w11, #0x0
00000000004624bc	csel	x1, x9, x8, lt
00000000004624c0	csel	x2, x12, x10, lt
00000000004624c4	add	x0, sp, #0x8
00000000004624c8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004624cc	add	x23, x23, #0x1
00000000004624d0	ldp	x9, x8, [x20]
00000000004624d4	sub	x8, x8, x9
00000000004624d8	asr	x8, x8, #3
00000000004624dc	mul	x8, x8, x21
00000000004624e0	add	x22, x22, #0x18
00000000004624e4	cmp	x8, x23
00000000004624e8	b.hi	0x462494
00000000004624ec	ldur	q0, [sp, #0x8]
00000000004624f0	str	q0, [x19]
00000000004624f4	ldr	x8, [sp, #0x18]
00000000004624f8	str	x8, [x19, #0x10]
00000000004624fc	b	0x462510
0000000000462500	ldp	x8, x2, [x1]
0000000000462504	mov	x0, x19
0000000000462508	mov	x1, x8
000000000046250c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000462510	ldp	x29, x30, [sp, #0x50]
0000000000462514	ldp	x20, x19, [sp, #0x40]
0000000000462518	ldp	x22, x21, [sp, #0x30]
000000000046251c	ldp	x24, x23, [sp, #0x20]
0000000000462520	add	sp, sp, #0x60
0000000000462524	ret
0000000000462528	b	0x46252c
000000000046252c	mov	x19, x0
0000000000462530	ldrsb	w8, [sp, #0x1f]
0000000000462534	tbz	w8, #0x1f, 0x462540
0000000000462538	ldr	x0, [sp, #0x8]
000000000046253c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000462540	mov	x0, x19
0000000000462544	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::Encode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN8CXmlNode6EncodeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
0000000000461dd0	sub	sp, sp, #0x170
0000000000461dd4	stp	x28, x27, [sp, #0x130]
0000000000461dd8	stp	x22, x21, [sp, #0x140]
0000000000461ddc	stp	x20, x19, [sp, #0x150]
0000000000461de0	stp	x29, x30, [sp, #0x160]
0000000000461de4	add	x29, sp, #0x160
0000000000461de8	mov	x21, x1
0000000000461dec	mov	x20, x0
0000000000461df0	mov	x19, x8
0000000000461df4	add	x22, sp, #0x28
0000000000461df8	add	x0, sp, #0x28
0000000000461dfc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000461e00	str	x22, [sp, #0x20]
0000000000461e04	adrp	x8, 1225 ; 0x92a000
0000000000461e08	add	x8, x8, #0x270 ; literal pool for: "&<>'\"\n\015"
0000000000461e0c	adrp	x9, 1225 ; 0x92a000
0000000000461e10	add	x9, x9, #0x286 ; literal pool for: "&<>"
0000000000461e14	cmp	w21, #0x0
0000000000461e18	csel	x1, x9, x8, ne
0000000000461e1c	add	x0, sp, #0x8
0000000000461e20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000461e24	add	x0, sp, #0x20
0000000000461e28	add	x2, sp, #0x8
0000000000461e2c	mov	x1, x20
0000000000461e30	bl	__ZN8CXmlNode7XMLPut1ER11XMLDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEESA_
0000000000461e34	ldrsb	w8, [sp, #0x1f]
0000000000461e38	tbz	w8, #0x1f, 0x461e44
0000000000461e3c	ldr	x0, [sp, #0x8]
0000000000461e40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461e44	add	x21, sp, #0x28
0000000000461e48	add	x20, x21, #0x8
0000000000461e4c	mov	x8, x19
0000000000461e50	mov	x0, x20
0000000000461e54	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000461e58	adrp	x19, 1399 ; 0x9d8000
0000000000461e5c	add	x19, x19, #0x6c8
0000000000461e60	ldr	x8, [x19]
0000000000461e64	str	x8, [sp, #0x28]
0000000000461e68	ldr	x9, [x19, #0x18]
0000000000461e6c	ldur	x8, [x8, #-0x18]
0000000000461e70	str	x9, [x21, x8]
0000000000461e74	adrp	x8, 1399 ; 0x9d8000
0000000000461e78	add	x8, x8, #0x750
0000000000461e7c	add	x8, x8, #0x10
0000000000461e80	str	x8, [sp, #0x30]
0000000000461e84	ldrsb	w8, [sp, #0x87]
0000000000461e88	tbz	w8, #0x1f, 0x461e94
0000000000461e8c	ldr	x0, [sp, #0x70]
0000000000461e90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461e94	mov	x0, x20
0000000000461e98	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000461e9c	add	x1, x19, #0x8
0000000000461ea0	add	x19, sp, #0x28
0000000000461ea4	add	x0, sp, #0x28
0000000000461ea8	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000461eac	add	x0, x19, #0x70
0000000000461eb0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000461eb4	ldp	x29, x30, [sp, #0x160]
0000000000461eb8	ldp	x20, x19, [sp, #0x150]
0000000000461ebc	ldp	x22, x21, [sp, #0x140]
0000000000461ec0	ldp	x28, x27, [sp, #0x130]
0000000000461ec4	add	sp, sp, #0x170
0000000000461ec8	ret
0000000000461ecc	b	0x461ee8
0000000000461ed0	mov	x19, x0
0000000000461ed4	ldrsb	w8, [sp, #0x1f]
0000000000461ed8	tbz	w8, #0x1f, 0x461eec
0000000000461edc	ldr	x0, [sp, #0x8]
0000000000461ee0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461ee4	b	0x461eec
0000000000461ee8	mov	x19, x0
0000000000461eec	add	x0, sp, #0x28
0000000000461ef0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000461ef4	mov	x0, x19
0000000000461ef8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::operator=(CXmlNode const&)`

- **符号原名**：`__ZN8CXmlNodeaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000004618e0	sub	sp, sp, #0x50
00000000004618e4	stp	x22, x21, [sp, #0x20]
00000000004618e8	stp	x20, x19, [sp, #0x30]
00000000004618ec	stp	x29, x30, [sp, #0x40]
00000000004618f0	add	x29, sp, #0x40
00000000004618f4	mov	x20, x1
00000000004618f8	mov	x19, x0
00000000004618fc	add	x1, x1, #0x20
0000000000461900	add	x0, x0, #0x20
0000000000461904	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000461908	add	x1, x20, #0x38
000000000046190c	add	x0, x19, #0x38
0000000000461910	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000461914	cmp	x19, x20
0000000000461918	b.eq	0x46194c
000000000046191c	add	x0, x19, #0x50
0000000000461920	ldp	x1, x2, [x20, #0x50]
0000000000461924	sub	x8, x2, x1
0000000000461928	asr	x8, x8, #3
000000000046192c	mov	x9, #-0x5555555555555556
0000000000461930	movk	x9, #0xaaab
0000000000461934	mul	x3, x8, x9
0000000000461938	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPS6_SA_EEvT_T0_l
000000000046193c	add	x0, x19, #0x80
0000000000461940	ldr	x1, [x20, #0x80]
0000000000461944	add	x2, x20, #0x88
0000000000461948	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SM_
000000000046194c	ldp	x8, x9, [x20, #0x68]
0000000000461950	subs	x9, x9, x8
0000000000461954	b.eq	0x4619b4
0000000000461958	mov	x22, #0x0
000000000046195c	lsr	x9, x9, #3
0000000000461960	cmp	x22, w9, sxtw
0000000000461964	b.ge	0x461970
0000000000461968	ldr	x21, [x8, x22, lsl #3]
000000000046196c	b	0x461974
0000000000461970	mov	x21, #0x0
0000000000461974	stp	xzr, xzr, [sp, #0x8]
0000000000461978	str	xzr, [sp, #0x18]
000000000046197c	add	x1, sp, #0x8
0000000000461980	mov	x0, x19
0000000000461984	bl	__ZN8CXmlNode11CreateChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000461988	mov	x1, x21
000000000046198c	bl	__ZN8CXmlNodeaSERKS_
0000000000461990	ldrsb	w8, [sp, #0x1f]
0000000000461994	tbz	w8, #0x1f, 0x4619a0
0000000000461998	ldr	x0, [sp, #0x8]
000000000046199c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004619a0	add	x22, x22, #0x1
00000000004619a4	ldp	x8, x9, [x20, #0x68]
00000000004619a8	sub	x9, x9, x8
00000000004619ac	cmp	x22, x9, asr #3
00000000004619b0	b.lo	0x46195c
00000000004619b4	mov	x0, x19
00000000004619b8	ldp	x29, x30, [sp, #0x40]
00000000004619bc	ldp	x20, x19, [sp, #0x30]
00000000004619c0	ldp	x22, x21, [sp, #0x20]
00000000004619c4	add	sp, sp, #0x50
00000000004619c8	ret
00000000004619cc	mov	x19, x0
00000000004619d0	ldrsb	w8, [sp, #0x1f]
00000000004619d4	tbz	w8, #0x1f, 0x4619e0
00000000004619d8	ldr	x0, [sp, #0x8]
00000000004619dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004619e0	mov	x0, x19
00000000004619e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::CreateChild(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8CXmlNode11CreateChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000004619e8	stp	x22, x21, [sp, #-0x30]!
00000000004619ec	stp	x20, x19, [sp, #0x10]
00000000004619f0	stp	x29, x30, [sp, #0x20]
00000000004619f4	add	x29, sp, #0x20
00000000004619f8	mov	x21, x1
00000000004619fc	mov	x20, x0
0000000000461a00	mov	w0, #0x98
0000000000461a04	bl	0x889298 ; symbol stub for: __Znwm
0000000000461a08	mov	x19, x0
0000000000461a0c	mov	x1, x21
0000000000461a10	bl	__ZN8CXmlNodeC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000461a14	mov	x0, x20
0000000000461a18	ldr	x9, [x0, #0x78]!
0000000000461a1c	ldur	x8, [x0, #-0x8]
0000000000461a20	cmp	x8, x9
0000000000461a24	b.eq	0x461a34
0000000000461a28	str	x19, [x8], #0x8
0000000000461a2c	str	x8, [x20, #0x70]
0000000000461a30	b	0x461abc
0000000000461a34	sub	x21, x0, #0x10
0000000000461a38	ldr	x9, [x21]
0000000000461a3c	sub	x8, x8, x9
0000000000461a40	asr	x22, x8, #3
0000000000461a44	add	x9, x22, #0x1
0000000000461a48	lsr	x10, x9, #61
0000000000461a4c	cbnz	x10, 0x461ad0
0000000000461a50	asr	x10, x8, #2
0000000000461a54	cmp	x10, x9
0000000000461a58	csel	x9, x10, x9, hi
0000000000461a5c	mov	x10, #0x7ffffffffffffff8
0000000000461a60	mov	x11, #0x1fffffffffffffff
0000000000461a64	cmp	x8, x10
0000000000461a68	csel	x1, x9, x11, lo
0000000000461a6c	cbz	x1, 0x461a78
0000000000461a70	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CXmlNodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000461a74	b	0x461a7c
0000000000461a78	mov	x0, #0x0
0000000000461a7c	add	x9, x0, x22, lsl #3
0000000000461a80	add	x8, x0, x1, lsl #3
0000000000461a84	mov	x10, x9
0000000000461a88	str	x19, [x10], #0x8
0000000000461a8c	ldp	x11, x0, [x20, #0x68]
0000000000461a90	cmp	x0, x11
0000000000461a94	b.eq	0x461aac
0000000000461a98	ldr	x12, [x0, #-0x8]!
0000000000461a9c	str	x12, [x9, #-0x8]!
0000000000461aa0	cmp	x0, x11
0000000000461aa4	b.ne	0x461a98
0000000000461aa8	ldr	x0, [x21]
0000000000461aac	stp	x9, x10, [x20, #0x68]
0000000000461ab0	str	x8, [x20, #0x78]
0000000000461ab4	cbz	x0, 0x461abc
0000000000461ab8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461abc	mov	x0, x19
0000000000461ac0	ldp	x29, x30, [sp, #0x20]
0000000000461ac4	ldp	x20, x19, [sp, #0x10]
0000000000461ac8	ldp	x22, x21, [sp], #0x30
0000000000461acc	ret
0000000000461ad0	mov	x0, x21
0000000000461ad4	bl	__ZNKSt3__16vectorIP8CXmlNodeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000461ad8	mov	x20, x0
0000000000461adc	mov	x0, x19
0000000000461ae0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461ae4	mov	x0, x20
0000000000461ae8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::SelectFirstChild(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK8CXmlNode16SelectFirstChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000004622f8	sub	sp, sp, #0x50
00000000004622fc	stp	x22, x21, [sp, #0x20]
0000000000462300	stp	x20, x19, [sp, #0x30]
0000000000462304	stp	x29, x30, [sp, #0x40]
0000000000462308	add	x29, sp, #0x40
000000000046230c	mov	x8, x1
0000000000462310	mov	x19, x0
0000000000462314	stp	xzr, xzr, [sp]
0000000000462318	str	xzr, [sp, #0x10]
000000000046231c	mov	x1, sp
0000000000462320	mov	x0, x8
0000000000462324	bl	__ZN8CXmlNode9ParsePathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIS6_NS4_IS6_EEEE
0000000000462328	cbz	x0, 0x4623b0
000000000046232c	ldr	x1, [sp]
0000000000462330	mov	x0, x19
0000000000462334	mov	x2, #0x0
0000000000462338	mov	x3, #0x0
000000000046233c	bl	__ZNK8CXmlNode13GetFirstChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_
0000000000462340	mov	x19, x0
0000000000462344	cbz	x0, 0x4623b4
0000000000462348	ldp	x8, x9, [sp]
000000000046234c	sub	x9, x9, x8
0000000000462350	asr	x9, x9, #3
0000000000462354	mov	x20, #-0x5555555555555556
0000000000462358	movk	x20, #0xaaab
000000000046235c	mul	x9, x9, x20
0000000000462360	cmp	x9, #0x2
0000000000462364	b.lo	0x4623b4
0000000000462368	mov	w21, #0x1
000000000046236c	mov	w22, #0x18
0000000000462370	add	x1, x8, x22
0000000000462374	mov	x0, x19
0000000000462378	mov	x2, #0x0
000000000046237c	mov	x3, #0x0
0000000000462380	bl	__ZNK8CXmlNode13GetFirstChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_
0000000000462384	mov	x19, x0
0000000000462388	cbz	x0, 0x4623b4
000000000046238c	add	x21, x21, #0x1
0000000000462390	ldp	x8, x9, [sp]
0000000000462394	sub	x9, x9, x8
0000000000462398	asr	x9, x9, #3
000000000046239c	mul	x9, x9, x20
00000000004623a0	add	x22, x22, #0x18
00000000004623a4	cmp	x9, x21
00000000004623a8	b.hi	0x462370
00000000004623ac	b	0x4623b4
00000000004623b0	mov	x19, #0x0
00000000004623b4	mov	x8, sp
00000000004623b8	str	x8, [sp, #0x18]
00000000004623bc	add	x0, sp, #0x18
00000000004623c0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004623c4	mov	x0, x19
00000000004623c8	ldp	x29, x30, [sp, #0x40]
00000000004623cc	ldp	x20, x19, [sp, #0x30]
00000000004623d0	ldp	x22, x21, [sp, #0x20]
00000000004623d4	add	sp, sp, #0x50
00000000004623d8	ret
00000000004623dc	b	0x4623e0
00000000004623e0	mov	x19, x0
00000000004623e4	mov	x8, sp
00000000004623e8	str	x8, [sp, #0x18]
00000000004623ec	add	x0, sp, #0x18
00000000004623f0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004623f4	mov	x0, x19
00000000004623f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::GetXml(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK8CXmlNode6GetXmlERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
0000000000463198	sub	sp, sp, #0x160
000000000046319c	stp	x28, x27, [sp, #0x120]
00000000004631a0	stp	x22, x21, [sp, #0x130]
00000000004631a4	stp	x20, x19, [sp, #0x140]
00000000004631a8	stp	x29, x30, [sp, #0x150]
00000000004631ac	add	x29, sp, #0x150
00000000004631b0	mov	x20, x1
00000000004631b4	mov	x19, x0
00000000004631b8	add	x0, sp, #0x18
00000000004631bc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004631c0	add	x1, sp, #0x18
00000000004631c4	mov	x0, x19
00000000004631c8	bl	__ZNK8CXmlNode5StoreERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE
00000000004631cc	mov	x19, x0
00000000004631d0	cbz	w0, 0x463204
00000000004631d4	add	x8, sp, #0x18
00000000004631d8	add	x0, x8, #0x8
00000000004631dc	mov	x8, sp
00000000004631e0	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004631e4	ldrsb	w8, [x20, #0x17]
00000000004631e8	tbz	w8, #0x1f, 0x4631f4
00000000004631ec	ldr	x0, [x20]
00000000004631f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004631f4	ldr	q0, [sp]
00000000004631f8	str	q0, [x20]
00000000004631fc	ldr	x8, [sp, #0x10]
0000000000463200	str	x8, [x20, #0x10]
0000000000463204	adrp	x21, 1397 ; 0x9d8000
0000000000463208	add	x21, x21, #0x6c8
000000000046320c	ldr	x8, [x21]
0000000000463210	str	x8, [sp, #0x18]
0000000000463214	ldr	x9, [x21, #0x18]
0000000000463218	ldur	x8, [x8, #-0x18]
000000000046321c	add	x22, sp, #0x18
0000000000463220	str	x9, [x22, x8]
0000000000463224	add	x20, x22, #0x8
0000000000463228	adrp	x8, 1397 ; 0x9d8000
000000000046322c	add	x8, x8, #0x750
0000000000463230	add	x8, x8, #0x10
0000000000463234	str	x8, [sp, #0x20]
0000000000463238	ldrsb	w8, [sp, #0x77]
000000000046323c	tbz	w8, #0x1f, 0x463248
0000000000463240	ldr	x0, [sp, #0x60]
0000000000463244	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463248	mov	x0, x20
000000000046324c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000463250	add	x1, x21, #0x8
0000000000463254	add	x0, sp, #0x18
0000000000463258	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000046325c	add	x0, x22, #0x70
0000000000463260	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000463264	mov	x0, x19
0000000000463268	ldp	x29, x30, [sp, #0x150]
000000000046326c	ldp	x20, x19, [sp, #0x140]
0000000000463270	ldp	x22, x21, [sp, #0x130]
0000000000463274	ldp	x28, x27, [sp, #0x120]
0000000000463278	add	sp, sp, #0x160
000000000046327c	ret
0000000000463280	b	0x463284
0000000000463284	mov	x19, x0
0000000000463288	add	x0, sp, #0x18
000000000046328c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000463290	mov	x0, x19
0000000000463294	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::~CXmlNode()`

- **符号原名**：`__ZN8CXmlNodeD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000004652e8	sub	sp, sp, #0x30
00000000004652ec	stp	x20, x19, [sp, #0x10]
00000000004652f0	stp	x29, x30, [sp, #0x20]
00000000004652f4	add	x29, sp, #0x20
00000000004652f8	mov	x19, x0
00000000004652fc	adrp	x8, 1379 ; 0x9c8000
0000000000465300	add	x8, x8, #0xfa8
0000000000465304	add	x8, x8, #0x10
0000000000465308	str	x8, [x0]
000000000046530c	ldp	x9, x8, [x0, #0x68]
0000000000465310	sub	x10, x8, x9
0000000000465314	lsr	x10, x10, #3
0000000000465318	cmp	w10, #0x1
000000000046531c	b.lt	0x465350
0000000000465320	mov	x20, #0x0
0000000000465324	ldr	x0, [x9, x20, lsl #3]
0000000000465328	cbz	x0, 0x46533c
000000000046532c	ldr	x8, [x0]
0000000000465330	ldr	x8, [x8, #0x8]
0000000000465334	blr	x8
0000000000465338	ldp	x9, x8, [x19, #0x68]
000000000046533c	add	x20, x20, #0x1
0000000000465340	sub	x10, x8, x9
0000000000465344	lsr	x10, x10, #3
0000000000465348	cmp	x20, w10, sxtw
000000000046534c	b.lt	0x465324
0000000000465350	add	x0, x19, #0x80
0000000000465354	ldr	x1, [x19, #0x88]
0000000000465358	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000046535c	ldr	x0, [x19, #0x68]
0000000000465360	cbz	x0, 0x46536c
0000000000465364	str	x0, [x19, #0x70]
0000000000465368	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046536c	add	x8, x19, #0x50
0000000000465370	str	x8, [sp, #0x8]
0000000000465374	add	x0, sp, #0x8
0000000000465378	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000046537c	ldrsb	w8, [x19, #0x4f]
0000000000465380	tbz	w8, #0x1f, 0x46538c
0000000000465384	ldr	x0, [x19, #0x38]
0000000000465388	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046538c	ldrsb	w8, [x19, #0x37]
0000000000465390	tbz	w8, #0x1f, 0x46539c
0000000000465394	ldr	x0, [x19, #0x20]
0000000000465398	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046539c	ldrsb	w8, [x19, #0x1f]
00000000004653a0	tbz	w8, #0x1f, 0x4653ac
00000000004653a4	ldr	x0, [x19, #0x8]
00000000004653a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004653ac	mov	x0, x19
00000000004653b0	ldp	x29, x30, [sp, #0x20]
00000000004653b4	ldp	x20, x19, [sp, #0x10]
00000000004653b8	add	sp, sp, #0x30
00000000004653bc	ret
```

### `CXmlNode::GetNthAttribute(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK8CXmlNode15GetNthAttributeEiRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000462958	stp	x20, x19, [sp, #-0x20]!
000000000046295c	stp	x29, x30, [sp, #0x10]
0000000000462960	add	x29, sp, #0x10
0000000000462964	tbnz	w1, #0x1f, 0x4629d4
0000000000462968	ldr	x8, [x0, #0x90]
000000000046296c	cmp	x8, w1, uxtw
0000000000462970	b.ls	0x4629d4
0000000000462974	ldr	x20, [x0, #0x80]
0000000000462978	add	x8, x0, #0x88
000000000046297c	cmp	x20, x8
0000000000462980	b.eq	0x4629f4
0000000000462984	mov	x19, x3
0000000000462988	mov	w9, #0x0
000000000046298c	cmp	w9, w1
0000000000462990	b.eq	0x4629dc
0000000000462994	ldr	x11, [x20, #0x8]
0000000000462998	cbz	x11, 0x4629ac
000000000046299c	mov	x10, x11
00000000004629a0	ldr	x11, [x11]
00000000004629a4	cbnz	x11, 0x46299c
00000000004629a8	b	0x4629c0
00000000004629ac	ldr	x10, [x20, #0x10]
00000000004629b0	ldr	x11, [x10]
00000000004629b4	cmp	x11, x20
00000000004629b8	mov	x20, x10
00000000004629bc	b.ne	0x4629ac
00000000004629c0	add	w9, w9, #0x1
00000000004629c4	mov	x20, x10
00000000004629c8	cmp	x10, x8
00000000004629cc	b.ne	0x46298c
00000000004629d0	b	0x4629f4
00000000004629d4	mov	w0, #0x0
00000000004629d8	b	0x4629f8
00000000004629dc	add	x1, x20, #0x20
00000000004629e0	mov	x0, x2
00000000004629e4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004629e8	add	x1, x20, #0x38
00000000004629ec	mov	x0, x19
00000000004629f0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004629f4	mov	w0, #0x1
00000000004629f8	ldp	x29, x30, [sp, #0x10]
00000000004629fc	ldp	x20, x19, [sp], #0x20
0000000000462a00	ret
```

### `CXmlNode::GetAttribute(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK8CXmlNode12GetAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000004628b4	stp	x20, x19, [sp, #-0x20]!
00000000004628b8	stp	x29, x30, [sp, #0x10]
00000000004628bc	add	x29, sp, #0x10
00000000004628c0	ldr	x8, [x0, #0x90]
00000000004628c4	cbz	x8, 0x4628e8
00000000004628c8	mov	x19, x0
00000000004628cc	add	x0, x0, #0x80
00000000004628d0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000004628d4	add	x8, x19, #0x88
00000000004628d8	cmp	x8, x0
00000000004628dc	b.eq	0x4628e8
00000000004628e0	add	x0, x0, #0x38
00000000004628e4	b	0x462900
00000000004628e8	adrp	x8, 1422 ; 0x9f0000
00000000004628ec	add	x8, x8, #0x178
00000000004628f0	ldaprb	w8, [x8]
00000000004628f4	tbz	w8, #0x0, 0x46290c
00000000004628f8	adrp	x0, 1422 ; 0x9f0000
00000000004628fc	add	x0, x0, #0x160
0000000000462900	ldp	x29, x30, [sp, #0x10]
0000000000462904	ldp	x20, x19, [sp], #0x20
0000000000462908	ret
000000000046290c	adrp	x0, 1422 ; 0x9f0000
0000000000462910	add	x0, x0, #0x178
0000000000462914	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
0000000000462918	adrp	x19, 1422 ; 0x9f0000
000000000046291c	add	x19, x19, #0x160
0000000000462920	cbz	w0, 0x462950
0000000000462924	stp	xzr, xzr, [x19]
0000000000462928	str	xzr, [x19, #0x10]
000000000046292c	adrp	x0, 1346 ; 0x9a4000
0000000000462930	ldr	x0, [x0, #0x540] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000462934	adrp	x2, -1122 ; 0x0
0000000000462938	add	x2, x2, #0x0
000000000046293c	mov	x1, x19
0000000000462940	bl	0x8892bc ; symbol stub for: ___cxa_atexit
0000000000462944	adrp	x0, 1422 ; 0x9f0000
0000000000462948	add	x0, x0, #0x178
000000000046294c	bl	0x88931c ; symbol stub for: ___cxa_guard_release
0000000000462950	mov	x0, x19
0000000000462954	b	0x462900
```

### `CXmlNode::Decode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8CXmlNode6DecodeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000461efc	sub	sp, sp, #0x40
0000000000461f00	stp	x20, x19, [sp, #0x20]
0000000000461f04	stp	x29, x30, [sp, #0x30]
0000000000461f08	add	x29, sp, #0x30
0000000000461f0c	mov	x19, x8
0000000000461f10	stp	xzr, xzr, [x8]
0000000000461f14	str	xzr, [x8, #0x10]
0000000000461f18	add	x8, sp, #0x8
0000000000461f1c	bl	__Z15UnicodeToStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000461f20	add	x0, sp, #0x8
0000000000461f24	mov	x1, x19
0000000000461f28	bl	__Z25XMLTranslateEscapedStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERS5_
0000000000461f2c	ldrsb	w8, [sp, #0x1f]
0000000000461f30	tbz	w8, #0x1f, 0x461f3c
0000000000461f34	ldr	x0, [sp, #0x8]
0000000000461f38	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461f3c	ldp	x29, x30, [sp, #0x30]
0000000000461f40	ldp	x20, x19, [sp, #0x20]
0000000000461f44	add	sp, sp, #0x40
0000000000461f48	ret
0000000000461f4c	mov	x20, x0
0000000000461f50	ldrsb	w8, [sp, #0x1f]
0000000000461f54	tbz	w8, #0x1f, 0x461f68
0000000000461f58	ldr	x0, [sp, #0x8]
0000000000461f5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461f60	b	0x461f68
0000000000461f64	mov	x20, x0
0000000000461f68	ldrsb	w8, [x19, #0x17]
0000000000461f6c	tbz	w8, #0x1f, 0x461f78
0000000000461f70	ldr	x0, [x19]
0000000000461f74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461f78	mov	x0, x20
0000000000461f7c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::AddAttribute(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8CXmlNode12AddAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000004634cc	sub	sp, sp, #0x50
00000000004634d0	stp	x20, x19, [sp, #0x30]
00000000004634d4	stp	x29, x30, [sp, #0x40]
00000000004634d8	add	x29, sp, #0x40
00000000004634dc	add	x19, x0, #0x80
00000000004634e0	mov	x0, sp
00000000004634e4	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006ILb1ELPv0EEERKS6_SB_
00000000004634e8	mov	x1, sp
00000000004634ec	mov	x2, sp
00000000004634f0	mov	x0, x19
00000000004634f4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004634f8	ldrsb	w8, [sp, #0x2f]
00000000004634fc	tbz	w8, #0x1f, 0x463508
0000000000463500	ldr	x0, [sp, #0x18]
0000000000463504	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463508	ldrsb	w8, [sp, #0x17]
000000000046350c	tbz	w8, #0x1f, 0x463518
0000000000463510	ldr	x0, [sp]
0000000000463514	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463518	ldp	x29, x30, [sp, #0x40]
000000000046351c	ldp	x20, x19, [sp, #0x30]
0000000000463520	add	sp, sp, #0x50
0000000000463524	ret
0000000000463528	mov	x19, x0
000000000046352c	mov	x0, sp
0000000000463530	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_ED1Ev
0000000000463534	mov	x0, x19
0000000000463538	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlNode::GetNthComment(int) const`

- **符号原名**：`__ZNK8CXmlNode13GetNthCommentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000463134	tbnz	w1, #0x1f, 0x46317c
0000000000463138	ldp	x9, x10, [x0, #0x50]
000000000046313c	sub	x10, x10, x9
0000000000463140	lsr	x10, x10, #3
0000000000463144	mov	w11, #0xaaab
0000000000463148	movk	w11, #0xaaaa, lsl #16
000000000046314c	mul	w10, w10, w11
0000000000463150	cmp	w10, w1
0000000000463154	b.le	0x46317c
0000000000463158	mov	w10, #0x18
000000000046315c	umaddl	x9, w1, w10, x9
0000000000463160	ldrsb	w10, [x9, #0x17]
0000000000463164	tbnz	w10, #0x1f, 0x46318c
0000000000463168	ldr	q0, [x9]
000000000046316c	ldr	x9, [x9, #0x10]
0000000000463170	str	x9, [x8, #0x10]
0000000000463174	str	q0, [x8]
0000000000463178	ret
000000000046317c	adrp	x1, 1202 ; 0x915000
0000000000463180	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000463184	mov	x0, x8
0000000000463188	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000046318c	ldp	x1, x2, [x9]
0000000000463190	mov	x0, x8
0000000000463194	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `CXmlNode::CreateChild(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8CXmlNode11CreateChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000004632a0	stp	x20, x19, [sp, #-0x20]!
00000000004632a4	stp	x29, x30, [sp, #0x10]
00000000004632a8	add	x29, sp, #0x10
00000000004632ac	mov	x19, x2
00000000004632b0	bl	__ZN8CXmlNode11CreateChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004632b4	mov	x20, x0
00000000004632b8	cbz	x0, 0x4632c8
00000000004632bc	add	x0, x20, #0x38
00000000004632c0	mov	x1, x19
00000000004632c4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004632c8	mov	x0, x20
00000000004632cc	ldp	x29, x30, [sp, #0x10]
00000000004632d0	ldp	x20, x19, [sp], #0x20
00000000004632d4	ret
```

### `CXmlNode::AddComment(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8CXmlNode10AddCommentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000463b64	mov	x8, x0
0000000000463b68	add	x0, x0, #0x50
0000000000463b6c	ldp	x9, x8, [x8, #0x58]
0000000000463b70	cmp	x9, x8
0000000000463b74	b.eq	0x463b7c
0000000000463b78	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
0000000000463b7c	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
```

### `CXmlNode::~CXmlNode()`

- **符号原名**：`__ZN8CXmlNodeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004644dc	stp	x29, x30, [sp, #-0x10]!
00000000004644e0	mov	x29, sp
00000000004644e4	bl	__ZN8CXmlNodeD2Ev
00000000004644e8	ldp	x29, x30, [sp], #0x10
00000000004644ec	b	0x889280 ; symbol stub for: __ZdlPv
```


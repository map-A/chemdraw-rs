# 类反汇编规范：`cceMonomerTemplateAttachment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerTemplateAttachment::~cceMonomerTemplateAttachment()` | 30 | Medium |
| `cceMonomerTemplateAttachment::cceMonomerTemplateAttachment(cceMonomerTemplateAttachment const&)` | 107 | Complex |
| `cceMonomerTemplateAttachment::operator=(cceMonomerTemplateAttachment&&)` | 84 | Complex |
| `cceMonomerTemplateAttachment::cceMonomerTemplateAttachment()` | 10 | Medium |
| `cceMonomerTemplateAttachment::cceMonomerTemplateAttachment()` | 10 | Medium |
| `cceMonomerTemplateAttachment::SerializeToRapidJsonObject(rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&) const` | 230 | Complex |
| `cceMonomerTemplateAttachment::GetCapGroupName() const` | 2 | Trivial/Inline |
| `cceMonomerTemplateAttachment::GetCapGroupSMILES() const` | 108 | Complex |
| `cceMonomerTemplateAttachment::DeserializeFromRapidJsonObject(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>> const&)` | 362 | Complex |
| `cceMonomerTemplateAttachment::SetCapGroupSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 174 | Complex |
| `cceMonomerTemplateAttachment::SetCapGroupName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 11 | Medium |
| `cceMonomerTemplateAttachment::GetCDXML() const` | 31 | Medium |
| `cceMonomerTemplateAttachment::UpdateCachedStructure() const` | 211 | Complex |
| `cceMonomerTemplateAttachment::GetCDXMLWithAttachmentPointsAsRGroups() const` | 27 | Medium |
| `cceMonomerTemplateAttachment::GetStructureWithAttachmentPointsAsRGroups() const` | 53 | Complex |
| `cceMonomerTemplateAttachment::SetCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 26 | Medium |
| `cceMonomerTemplateAttachment::GetStructure() const` | 15 | Medium |
| `cceMonomerTemplateAttachment::SetStructure(boost::shared_ptr<CDXDocument const> const&)` | 26 | Medium |
| `cceMonomerTemplateAttachment::GetCanonicalCapGroupSMILES() const` | 79 | Complex |
| `cceMonomerTemplateAttachment::SetSourceMonomer(cceMonomerTemplate const&)` | 2 | Trivial/Inline |
| `cceMonomerTemplateAttachment::GetStaticCappingGroup() const` | 84 | Complex |
| `cceMonomerTemplateAttachment::IsValid() const` | 55 | Complex |
| `cceMonomerTemplateAttachment::DoesTemplateAttachmentHitQuery(boost::shared_ptr<ccAbasQuery>&)` | 38 | Complex |
| `cceMonomerTemplateAttachment::~cceMonomerTemplateAttachment()` | 30 | Medium |
| `cceMonomerTemplateAttachment::cceMonomerTemplateAttachment(cceMonomerTemplateAttachment const&)` | 107 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerTemplateAttachment::DeserializeFromRapidJsonObject(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>> const&)`

- **符号原名**：`__ZN28cceMonomerTemplateAttachment30DeserializeFromRapidJsonObjectERKN9rapidjson12GenericValueINS0_4UTF8IcEENS0_19MemoryPoolAllocatorINS0_12CrtAllocatorEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：362 行

```asm
0000000000017978	sub	sp, sp, #0x80
000000000001797c	stp	x24, x23, [sp, #0x40]
0000000000017980	stp	x22, x21, [sp, #0x50]
0000000000017984	stp	x20, x19, [sp, #0x60]
0000000000017988	stp	x29, x30, [sp, #0x70]
000000000001798c	add	x29, sp, #0x70
0000000000017990	mov	x19, x1
0000000000017994	mov	x20, x0
0000000000017998	adrp	x8, 2445 ; 0x9a4000
000000000001799c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000179a0	ldr	x8, [x8]
00000000000179a4	str	x8, [sp, #0x38]
00000000000179a8	str	xzr, [x0]
00000000000179ac	ldrsb	w8, [x0, #0x1f]
00000000000179b0	tbnz	w8, #0x1f, 0x179c0
00000000000179b4	strb	wzr, [x20, #0x8]
00000000000179b8	strb	wzr, [x20, #0x1f]
00000000000179bc	b	0x179cc
00000000000179c0	ldr	x8, [x20, #0x8]
00000000000179c4	strb	wzr, [x8]
00000000000179c8	str	xzr, [x20, #0x10]
00000000000179cc	ldrsb	w8, [x20, #0x37]
00000000000179d0	tbnz	w8, #0x1f, 0x179e0
00000000000179d4	strb	wzr, [x20, #0x20]
00000000000179d8	strb	wzr, [x20, #0x37]
00000000000179dc	b	0x179ec
00000000000179e0	ldr	x8, [x20, #0x20]
00000000000179e4	strb	wzr, [x8]
00000000000179e8	str	xzr, [x20, #0x28]
00000000000179ec	ldrsb	w8, [x20, #0x4f]
00000000000179f0	tbnz	w8, #0x1f, 0x17a00
00000000000179f4	strb	wzr, [x20, #0x38]
00000000000179f8	strb	wzr, [x20, #0x4f]
00000000000179fc	b	0x17a0c
0000000000017a00	ldr	x8, [x20, #0x38]
0000000000017a04	strb	wzr, [x8]
0000000000017a08	str	xzr, [x20, #0x40]
0000000000017a0c	ldrsb	w8, [x20, #0x67]
0000000000017a10	tbnz	w8, #0x1f, 0x17a20
0000000000017a14	strb	wzr, [x20, #0x50]
0000000000017a18	strb	wzr, [x20, #0x67]
0000000000017a1c	b	0x17a2c
0000000000017a20	ldr	x8, [x20, #0x50]
0000000000017a24	strb	wzr, [x8]
0000000000017a28	str	xzr, [x20, #0x58]
0000000000017a2c	str	xzr, [x20, #0x70]
0000000000017a30	ldrsb	w8, [x20, #0x8f]
0000000000017a34	tbnz	w8, #0x1f, 0x17a44
0000000000017a38	strb	wzr, [x20, #0x78]
0000000000017a3c	strb	wzr, [x20, #0x8f]
0000000000017a40	b	0x17a50
0000000000017a44	ldr	x8, [x20, #0x78]
0000000000017a48	strb	wzr, [x8]
0000000000017a4c	str	xzr, [x20, #0x80]
0000000000017a50	ldp	x8, x9, [x20, #0x90]
0000000000017a54	stp	xzr, xzr, [x20, #0x90]
0000000000017a58	add	x10, sp, #0x20
0000000000017a5c	add	x0, x10, #0x8
0000000000017a60	stp	x8, x9, [sp, #0x20]
0000000000017a64	bl	__ZN5boost6detail12shared_countD2Ev
0000000000017a68	adrp	x21, 2302 ; 0x915000
0000000000017a6c	add	x21, x21, #0x6d2 ; literal pool for: "id"
0000000000017a70	mov	x0, x19
0000000000017a74	mov	x1, x21
0000000000017a78	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
0000000000017a7c	ldr	x8, [x19, #0x8]
0000000000017a80	ldr	w9, [x19]
0000000000017a84	mov	w10, #0x30
0000000000017a88	madd	x8, x9, x10, x8
0000000000017a8c	cmp	x8, x0
0000000000017a90	b.eq	0x17b44
0000000000017a94	stp	x21, xzr, [sp, #0x28]
0000000000017a98	mov	w23, #0x405
0000000000017a9c	strh	w23, [sp, #0x36]
0000000000017aa0	str	xzr, [sp, #0x20]
0000000000017aa4	mov	w22, #0x2
0000000000017aa8	str	w22, [sp, #0x20]
0000000000017aac	add	x1, sp, #0x20
0000000000017ab0	mov	x0, x19
0000000000017ab4	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017ab8	ldrh	w8, [x0, #0x16]
0000000000017abc	tbnz	w8, #0x7, 0x17b20
0000000000017ac0	stp	x21, xzr, [sp, #0x28]
0000000000017ac4	strh	w23, [sp, #0x36]
0000000000017ac8	str	xzr, [sp, #0x20]
0000000000017acc	str	w22, [sp, #0x20]
0000000000017ad0	add	x1, sp, #0x20
0000000000017ad4	mov	x0, x19
0000000000017ad8	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017adc	ldrh	w8, [x0, #0x16]
0000000000017ae0	tbz	w8, #0xa, 0x17b44
0000000000017ae4	stp	x21, xzr, [sp, #0x28]
0000000000017ae8	mov	w8, #0x405
0000000000017aec	strh	w8, [sp, #0x36]
0000000000017af0	str	xzr, [sp, #0x20]
0000000000017af4	mov	w8, #0x2
0000000000017af8	str	w8, [sp, #0x20]
0000000000017afc	add	x1, sp, #0x20
0000000000017b00	mov	x0, x19
0000000000017b04	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017b08	ldrh	w8, [x0, #0x16]
0000000000017b0c	ldr	x9, [x0, #0x8]
0000000000017b10	tst	w8, #0x1000
0000000000017b14	csel	x0, x9, x0, eq
0000000000017b18	bl	0x889448 ; symbol stub for: _atoll
0000000000017b1c	b	0x17b40
0000000000017b20	stp	x21, xzr, [sp, #0x28]
0000000000017b24	strh	w23, [sp, #0x36]
0000000000017b28	str	xzr, [sp, #0x20]
0000000000017b2c	str	w22, [sp, #0x20]
0000000000017b30	add	x1, sp, #0x20
0000000000017b34	mov	x0, x19
0000000000017b38	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017b3c	ldr	x0, [x0]
0000000000017b40	str	x0, [x20]
0000000000017b44	adrp	x21, 2302 ; 0x915000
0000000000017b48	add	x21, x21, #0x6d5 ; literal pool for: "label"
0000000000017b4c	mov	x0, x19
0000000000017b50	mov	x1, x21
0000000000017b54	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
0000000000017b58	ldr	x8, [x19, #0x8]
0000000000017b5c	ldr	w9, [x19]
0000000000017b60	mov	w10, #0x30
0000000000017b64	madd	x8, x9, x10, x8
0000000000017b68	cmp	x8, x0
0000000000017b6c	b.eq	0x17bd4
0000000000017b70	stp	x21, xzr, [sp, #0x28]
0000000000017b74	mov	w23, #0x405
0000000000017b78	strh	w23, [sp, #0x36]
0000000000017b7c	str	xzr, [sp, #0x20]
0000000000017b80	mov	w24, #0x5
0000000000017b84	str	w24, [sp, #0x20]
0000000000017b88	add	x1, sp, #0x20
0000000000017b8c	mov	x0, x19
0000000000017b90	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017b94	ldrh	w8, [x0, #0x16]
0000000000017b98	tbz	w8, #0xa, 0x17bd4
0000000000017b9c	add	x22, x20, #0x8
0000000000017ba0	stp	x21, xzr, [sp, #0x28]
0000000000017ba4	strh	w23, [sp, #0x36]
0000000000017ba8	str	xzr, [sp, #0x20]
0000000000017bac	str	w24, [sp, #0x20]
0000000000017bb0	add	x1, sp, #0x20
0000000000017bb4	mov	x0, x19
0000000000017bb8	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017bbc	ldrh	w8, [x0, #0x16]
0000000000017bc0	ldr	x9, [x0, #0x8]
0000000000017bc4	tst	w8, #0x1000
0000000000017bc8	csel	x1, x9, x0, eq
0000000000017bcc	mov	x0, x22
0000000000017bd0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000017bd4	adrp	x21, 2302 ; 0x915000
0000000000017bd8	add	x21, x21, #0x6ea ; literal pool for: "capGroupName"
0000000000017bdc	mov	x0, x19
0000000000017be0	mov	x1, x21
0000000000017be4	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
0000000000017be8	ldr	x8, [x19, #0x8]
0000000000017bec	ldr	w9, [x19]
0000000000017bf0	mov	w10, #0x30
0000000000017bf4	madd	x8, x9, x10, x8
0000000000017bf8	cmp	x8, x0
0000000000017bfc	b.eq	0x17c64
0000000000017c00	stp	x21, xzr, [sp, #0x28]
0000000000017c04	mov	w23, #0x405
0000000000017c08	strh	w23, [sp, #0x36]
0000000000017c0c	str	xzr, [sp, #0x20]
0000000000017c10	mov	w24, #0xc
0000000000017c14	str	w24, [sp, #0x20]
0000000000017c18	add	x1, sp, #0x20
0000000000017c1c	mov	x0, x19
0000000000017c20	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017c24	ldrh	w8, [x0, #0x16]
0000000000017c28	tbz	w8, #0xa, 0x17c64
0000000000017c2c	add	x22, x20, #0x20
0000000000017c30	stp	x21, xzr, [sp, #0x28]
0000000000017c34	strh	w23, [sp, #0x36]
0000000000017c38	str	xzr, [sp, #0x20]
0000000000017c3c	str	w24, [sp, #0x20]
0000000000017c40	add	x1, sp, #0x20
0000000000017c44	mov	x0, x19
0000000000017c48	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017c4c	ldrh	w8, [x0, #0x16]
0000000000017c50	ldr	x9, [x0, #0x8]
0000000000017c54	tst	w8, #0x1000
0000000000017c58	csel	x1, x9, x0, eq
0000000000017c5c	mov	x0, x22
0000000000017c60	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000017c64	adrp	x21, 2302 ; 0x915000
0000000000017c68	add	x21, x21, #0x6db ; literal pool for: "capGroupSMILES"
0000000000017c6c	mov	x0, x19
0000000000017c70	mov	x1, x21
0000000000017c74	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
0000000000017c78	ldr	x8, [x19, #0x8]
0000000000017c7c	ldr	w9, [x19]
0000000000017c80	mov	w10, #0x30
0000000000017c84	madd	x8, x9, x10, x8
0000000000017c88	cmp	x8, x0
0000000000017c8c	b.eq	0x17cbc
0000000000017c90	stp	x21, xzr, [sp, #0x28]
0000000000017c94	mov	w22, #0x405
0000000000017c98	strh	w22, [sp, #0x36]
0000000000017c9c	str	xzr, [sp, #0x20]
0000000000017ca0	mov	w23, #0xe
0000000000017ca4	str	w23, [sp, #0x20]
0000000000017ca8	add	x1, sp, #0x20
0000000000017cac	mov	x0, x19
0000000000017cb0	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017cb4	ldrh	w8, [x0, #0x16]
0000000000017cb8	tbnz	w8, #0xa, 0x17da8
0000000000017cbc	adrp	x21, 2302 ; 0x915000
0000000000017cc0	add	x21, x21, #0x6f7 ; literal pool for: "capGroupSmiles"
0000000000017cc4	mov	x0, x19
0000000000017cc8	mov	x1, x21
0000000000017ccc	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
0000000000017cd0	ldr	x8, [x19, #0x8]
0000000000017cd4	ldr	w9, [x19]
0000000000017cd8	mov	w10, #0x30
0000000000017cdc	madd	x8, x9, x10, x8
0000000000017ce0	cmp	x8, x0
0000000000017ce4	b.eq	0x17d14
0000000000017ce8	stp	x21, xzr, [sp, #0x28]
0000000000017cec	mov	w22, #0x405
0000000000017cf0	strh	w22, [sp, #0x36]
0000000000017cf4	str	xzr, [sp, #0x20]
0000000000017cf8	mov	w23, #0xe
0000000000017cfc	str	w23, [sp, #0x20]
0000000000017d00	add	x1, sp, #0x20
0000000000017d04	mov	x0, x19
0000000000017d08	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
0000000000017d0c	ldrh	w8, [x0, #0x16]
0000000000017d10	tbnz	w8, #0xa, 0x17dec
0000000000017d14	adrp	x21, 2302 ; 0x915000
0000000000017d18	add	x21, x21, #0x706 ; literal pool for: "capCdxml"
0000000000017d1c	mov	x0, x19
0000000000017d20	mov	x1, x21
0000000000017d24	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
0000000000017d28	ldr	x8, [x19, #0x8]
0000000000017d2c	ldr	w9, [x19]
0000000000017d30	mov	w10, #0x30
0000000000017d34	madd	x8, x9, x10, x8
0000000000017d38	cmp	x8, x0
0000000000017d3c	b.eq	0x17e3c
0000000000017d40	stp	x21, xzr, [sp, #0x28]
0000000000017d44	mov	w23, #0x405
0000000000017d48	strh	w23, [sp, #0x36]
0000000000017d4c	str	xzr, [sp, #0x20]
0000000000017d50	mov	w24, #0x8
0000000000017d54	str	w24, [sp, #0x20]
0000000000017d58	add	x1, sp, #0x20
0000000000017d5c	mov	x0, x19
; ... (truncated 112 instructions)
```

### `cceMonomerTemplateAttachment::SerializeToRapidJsonObject(rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&) const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment26SerializeToRapidJsonObjectERN9rapidjson19MemoryPoolAllocatorINS0_12CrtAllocatorEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：230 行

```asm
0000000000017374	sub	sp, sp, #0x90
0000000000017378	stp	x26, x25, [sp, #0x40]
000000000001737c	stp	x24, x23, [sp, #0x50]
0000000000017380	stp	x22, x21, [sp, #0x60]
0000000000017384	stp	x20, x19, [sp, #0x70]
0000000000017388	stp	x29, x30, [sp, #0x80]
000000000001738c	add	x29, sp, #0x80
0000000000017390	mov	x20, x1
0000000000017394	mov	x21, x0
0000000000017398	mov	x19, x8
000000000001739c	adrp	x8, 2445 ; 0x9a4000
00000000000173a0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000173a4	ldr	x8, [x8]
00000000000173a8	str	x8, [sp, #0x38]
00000000000173ac	mov	w8, #0x3
00000000000173b0	str	w8, [sp, #0x20]
00000000000173b4	add	x0, sp, #0x20
00000000000173b8	mov	x8, x19
00000000000173bc	bl	__ZN5boost11make_sharedIN9rapidjson12GenericValueINS1_4UTF8IcEENS1_19MemoryPoolAllocatorINS1_12CrtAllocatorEEEEEJNS1_4TypeEEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000000173c0	ldrsb	w24, [x21, #0x67]
00000000000173c4	tbnz	w24, #0x1f, 0x173d0
00000000000173c8	and	x8, x24, #0xff
00000000000173cc	b	0x173d4
00000000000173d0	ldr	x8, [x21, #0x58]
00000000000173d4	add	x22, x21, #0x50
00000000000173d8	cbz	x8, 0x175c0
00000000000173dc	ldr	x23, [x19]
00000000000173e0	tbz	w24, #0x7, 0x173e8
00000000000173e4	ldr	x22, [x22]
00000000000173e8	mov	x0, x22
00000000000173ec	bl	0x889ba4 ; symbol stub for: _strlen
00000000000173f0	stp	x22, xzr, [sp, #0x10]
00000000000173f4	mov	w24, #0x405
00000000000173f8	strh	w24, [sp, #0x1e]
00000000000173fc	str	xzr, [sp, #0x8]
0000000000017400	str	w0, [sp, #0x8]
0000000000017404	str	xzr, [sp, #0x30]
0000000000017408	strh	w24, [sp, #0x36]
000000000001740c	adrp	x8, 2302 ; 0x915000
0000000000017410	add	x8, x8, #0x6c6 ; literal pool for: "alternateId"
0000000000017414	stp	xzr, x8, [sp, #0x20]
0000000000017418	mov	w8, #0xb
000000000001741c	str	w8, [sp, #0x20]
0000000000017420	add	x1, sp, #0x20
0000000000017424	add	x2, sp, #0x8
0000000000017428	mov	x0, x23
000000000001742c	mov	x3, x20
0000000000017430	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
0000000000017434	ldr	x0, [x19]
0000000000017438	ldr	x2, [x21]
000000000001743c	str	xzr, [sp, #0x30]
0000000000017440	strh	w24, [sp, #0x36]
0000000000017444	adrp	x8, 2302 ; 0x915000
0000000000017448	add	x8, x8, #0x6d2 ; literal pool for: "id"
000000000001744c	stp	xzr, x8, [sp, #0x20]
0000000000017450	mov	w8, #0x2
0000000000017454	str	w8, [sp, #0x20]
0000000000017458	add	x1, sp, #0x20
000000000001745c	mov	x3, x20
0000000000017460	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberIxEENS_8internal9DisableIfINS8_15RemoveSfinaeTagIPFRNS8_9SfinaeTagENS8_6OrExprINS8_9IsPointerIT_EENS8_14IsGenericValueISF_EEEEEE4TypeERS6_E4TypeESO_SF_RS5_
0000000000017464	ldr	x22, [x19]
0000000000017468	add	x23, x21, #0x8
000000000001746c	ldrsb	w8, [x21, #0x1f]
0000000000017470	tbz	w8, #0x1f, 0x17478
0000000000017474	ldr	x23, [x23]
0000000000017478	mov	x0, x23
000000000001747c	bl	0x889ba4 ; symbol stub for: _strlen
0000000000017480	stp	x23, xzr, [sp, #0x10]
0000000000017484	mov	w8, #0x405
0000000000017488	strh	w8, [sp, #0x1e]
000000000001748c	str	xzr, [sp, #0x8]
0000000000017490	str	w0, [sp, #0x8]
0000000000017494	str	xzr, [sp, #0x30]
0000000000017498	strh	w8, [sp, #0x36]
000000000001749c	adrp	x8, 2302 ; 0x915000
00000000000174a0	add	x8, x8, #0x6d5 ; literal pool for: "label"
00000000000174a4	stp	xzr, x8, [sp, #0x20]
00000000000174a8	mov	w8, #0x5
00000000000174ac	str	w8, [sp, #0x20]
00000000000174b0	add	x1, sp, #0x20
00000000000174b4	add	x2, sp, #0x8
00000000000174b8	mov	x0, x22
00000000000174bc	mov	x3, x20
00000000000174c0	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
00000000000174c4	ldr	x22, [x19]
00000000000174c8	mov	x0, x21
00000000000174cc	bl	__ZNK28cceMonomerTemplateAttachment17GetCapGroupSMILESEv
00000000000174d0	ldrsb	w8, [x0, #0x17]
00000000000174d4	ldr	x9, [x0]
00000000000174d8	cmp	w8, #0x0
00000000000174dc	csel	x23, x9, x0, lt
00000000000174e0	mov	x0, x23
00000000000174e4	bl	0x889ba4 ; symbol stub for: _strlen
00000000000174e8	stp	x23, xzr, [sp, #0x10]
00000000000174ec	mov	w8, #0x405
00000000000174f0	strh	w8, [sp, #0x1e]
00000000000174f4	str	xzr, [sp, #0x8]
00000000000174f8	str	w0, [sp, #0x8]
00000000000174fc	str	xzr, [sp, #0x30]
0000000000017500	strh	w8, [sp, #0x36]
0000000000017504	adrp	x8, 2302 ; 0x915000
0000000000017508	add	x8, x8, #0x6db ; literal pool for: "capGroupSMILES"
000000000001750c	stp	xzr, x8, [sp, #0x20]
0000000000017510	mov	w8, #0xe
0000000000017514	str	w8, [sp, #0x20]
0000000000017518	add	x1, sp, #0x20
000000000001751c	add	x2, sp, #0x8
0000000000017520	mov	x0, x22
0000000000017524	mov	x3, x20
0000000000017528	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
000000000001752c	ldr	x22, [x19]
0000000000017530	add	x23, x21, #0x20
0000000000017534	ldrsb	w8, [x21, #0x37]
0000000000017538	tbz	w8, #0x1f, 0x17540
000000000001753c	ldr	x23, [x23]
0000000000017540	mov	x0, x23
0000000000017544	bl	0x889ba4 ; symbol stub for: _strlen
0000000000017548	stp	x23, xzr, [sp, #0x10]
000000000001754c	mov	w8, #0x405
0000000000017550	strh	w8, [sp, #0x1e]
0000000000017554	str	xzr, [sp, #0x8]
0000000000017558	str	w0, [sp, #0x8]
000000000001755c	str	xzr, [sp, #0x30]
0000000000017560	strh	w8, [sp, #0x36]
0000000000017564	adrp	x8, 2302 ; 0x915000
0000000000017568	add	x8, x8, #0x6ea ; literal pool for: "capGroupName"
000000000001756c	stp	xzr, x8, [sp, #0x20]
0000000000017570	mov	w8, #0xc
0000000000017574	str	w8, [sp, #0x20]
0000000000017578	add	x1, sp, #0x20
000000000001757c	add	x2, sp, #0x8
0000000000017580	mov	x0, x22
0000000000017584	mov	x3, x20
0000000000017588	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
000000000001758c	ldr	x8, [sp, #0x38]
0000000000017590	adrp	x9, 2445 ; 0x9a4000
0000000000017594	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000017598	ldr	x9, [x9]
000000000001759c	cmp	x9, x8
00000000000175a0	b.ne	0x176d8
00000000000175a4	ldp	x29, x30, [sp, #0x80]
00000000000175a8	ldp	x20, x19, [sp, #0x70]
00000000000175ac	ldp	x22, x21, [sp, #0x60]
00000000000175b0	ldp	x24, x23, [sp, #0x50]
00000000000175b4	ldp	x26, x25, [sp, #0x40]
00000000000175b8	add	sp, sp, #0x90
00000000000175bc	ret
00000000000175c0	ldrsb	w9, [x21, #0x1f]
00000000000175c4	and	x8, x9, #0xff
00000000000175c8	tbnz	w9, #0x1f, 0x175d8
00000000000175cc	mov	x9, x8
00000000000175d0	cbnz	x9, 0x175e0
00000000000175d4	b	0x173dc
00000000000175d8	ldr	x9, [x21, #0x10]
00000000000175dc	cbz	x9, 0x173dc
00000000000175e0	ldrsb	w9, [x21, #0x37]
00000000000175e4	tbnz	w9, #0x1f, 0x175f4
00000000000175e8	and	x9, x9, #0xff
00000000000175ec	cbnz	x9, 0x175fc
00000000000175f0	b	0x173dc
00000000000175f4	ldr	x9, [x21, #0x28]
00000000000175f8	cbz	x9, 0x173dc
00000000000175fc	sxtb	w9, w8
0000000000017600	ldr	x10, [x21, #0x10]
0000000000017604	cmp	w9, #0x0
0000000000017608	csel	x23, x10, x8, lt
000000000001760c	add	x1, x23, #0x1
0000000000017610	add	x24, sp, #0x20
0000000000017614	add	x0, sp, #0x20
0000000000017618	mov	x2, sp
000000000001761c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000017620	add	x25, x21, #0x20
0000000000017624	ldrsb	w8, [sp, #0x37]
0000000000017628	ldr	x9, [sp, #0x20]
000000000001762c	cmp	w8, #0x0
0000000000017630	csel	x24, x9, x24, lt
0000000000017634	cbz	x23, 0x17658
0000000000017638	add	x8, x21, #0x8
000000000001763c	ldrsb	w9, [x21, #0x1f]
0000000000017640	ldr	x10, [x21, #0x8]
0000000000017644	cmp	w9, #0x0
0000000000017648	csel	x1, x10, x8, lt
000000000001764c	mov	x0, x24
0000000000017650	mov	x2, x23
0000000000017654	bl	0x889694 ; symbol stub for: _memmove
0000000000017658	mov	w8, #0x2d
000000000001765c	strh	w8, [x24, x23]
0000000000017660	ldrb	w8, [x21, #0x37]
0000000000017664	sxtb	w9, w8
0000000000017668	ldp	x10, x11, [x21, #0x20]
000000000001766c	cmp	w9, #0x0
0000000000017670	csel	x1, x10, x25, lt
0000000000017674	csel	x2, x11, x8, lt
0000000000017678	add	x0, sp, #0x20
000000000001767c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000017680	ldp	x23, x8, [x0]
0000000000017684	str	x8, [sp, #0x8]
0000000000017688	ldur	x8, [x0, #0xf]
000000000001768c	stur	x8, [sp, #0xf]
0000000000017690	ldrb	w24, [x0, #0x17]
0000000000017694	stp	xzr, xzr, [x0, #0x8]
0000000000017698	str	xzr, [x0]
000000000001769c	ldrsb	w8, [x21, #0x67]
00000000000176a0	tbz	w8, #0x1f, 0x176ac
00000000000176a4	ldr	x0, [x22]
00000000000176a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000176ac	ldr	x8, [sp, #0x8]
00000000000176b0	stp	x23, x8, [x21, #0x50]
00000000000176b4	ldur	x8, [sp, #0xf]
00000000000176b8	stur	x8, [x21, #0x5f]
00000000000176bc	strb	w24, [x21, #0x67]
00000000000176c0	ldrsb	w8, [sp, #0x37]
00000000000176c4	tbz	w8, #0x1f, 0x173dc
00000000000176c8	ldr	x0, [sp, #0x20]
00000000000176cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000176d0	ldrb	w24, [x21, #0x67]
00000000000176d4	b	0x173dc
00000000000176d8	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000000176dc	mov	x20, x0
00000000000176e0	ldrsb	w8, [sp, #0x37]
00000000000176e4	tbz	w8, #0x1f, 0x176fc
00000000000176e8	ldr	x0, [sp, #0x20]
00000000000176ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000176f0	b	0x176fc
00000000000176f4	b	0x176f8
00000000000176f8	mov	x20, x0
00000000000176fc	add	x0, x19, #0x8
0000000000017700	bl	__ZN5boost6detail12shared_countD2Ev
0000000000017704	mov	x0, x20
0000000000017708	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::UpdateCachedStructure() const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment21UpdateCachedStructureEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：211 行

```asm
0000000000018280	sub	sp, sp, #0xd0
0000000000018284	stp	x22, x21, [sp, #0xa0]
0000000000018288	stp	x20, x19, [sp, #0xb0]
000000000001828c	stp	x29, x30, [sp, #0xc0]
0000000000018290	add	x29, sp, #0xc0
0000000000018294	mov	x19, x0
0000000000018298	ldr	x8, [x19, #0x90]!
000000000001829c	cbz	x8, 0x182b4
00000000000182a0	ldp	x29, x30, [sp, #0xc0]
00000000000182a4	ldp	x20, x19, [sp, #0xb0]
00000000000182a8	ldp	x22, x21, [sp, #0xa0]
00000000000182ac	add	sp, sp, #0xd0
00000000000182b0	ret
00000000000182b4	ldrsb	w8, [x0, #0x4f]
00000000000182b8	tbnz	w8, #0x1f, 0x18318
00000000000182bc	and	x8, x8, #0xff
00000000000182c0	cbz	x8, 0x18320
00000000000182c4	add	x1, x0, #0x38
00000000000182c8	add	x0, sp, #0x8
00000000000182cc	bl	__ZN22ccSmilesExtendedEditorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000182d0	sub	x8, x29, #0x38
00000000000182d4	add	x0, sp, #0x8
00000000000182d8	bl	__ZNK22ccSmilesExtendedEditor44ConvertFromHELMSpecificMonomerExtendedSmilesEv
00000000000182dc	sub	x0, x29, #0x38
00000000000182e0	mov	w1, #0x4
00000000000182e4	mov	x2, #0x0
00000000000182e8	mov	x3, #0x0
00000000000182ec	mov	x4, #0x0
00000000000182f0	bl	__Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
00000000000182f4	cbz	x0, 0x18398
00000000000182f8	adrp	x1, 2474 ; 0x9c2000
00000000000182fc	add	x1, x1, #0x98
0000000000018300	adrp	x2, 2493 ; 0x9d5000
0000000000018304	add	x2, x2, #0xc68
0000000000018308	mov	x3, #0x0
000000000001830c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000018310	mov	x1, x0
0000000000018314	b	0x1839c
0000000000018318	ldr	x8, [x0, #0x40]
000000000001831c	cbnz	x8, 0x182c4
0000000000018320	ldrsb	w8, [x0, #0x8f]
0000000000018324	tbnz	w8, #0x1f, 0x184e4
0000000000018328	and	x8, x8, #0xff
000000000001832c	cbz	x8, 0x184ec
0000000000018330	add	x20, x0, #0x78
0000000000018334	adrp	x1, 2301 ; 0x915000
0000000000018338	add	x1, x1, #0x745 ; literal pool for: "chemical/x-cdxml"
000000000001833c	add	x0, sp, #0x8
0000000000018340	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000018344	sub	x8, x29, #0x38
0000000000018348	add	x1, sp, #0x8
000000000001834c	mov	x0, x20
0000000000018350	bl	__Z20ConvertToCDXDocumentRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_
0000000000018354	ldrsb	w8, [sp, #0x1f]
0000000000018358	tbz	w8, #0x1f, 0x18364
000000000001835c	ldr	x0, [sp, #0x8]
0000000000018360	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018364	ldur	x0, [x29, #-0x38]
0000000000018368	add	x8, sp, #0x48
000000000001836c	bl	__Z40ConvertRGroupsToExternalConnectionPointsP11CDXDocument
0000000000018370	ldr	x0, [sp, #0x48]
0000000000018374	cbz	x0, 0x18380
0000000000018378	str	x0, [sp, #0x50]
000000000001837c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018380	sub	x20, x29, #0x38
0000000000018384	sub	x1, x29, #0x38
0000000000018388	mov	x0, x19
000000000001838c	bl	__ZN5boost10shared_ptrIK11CDXDocumentEaSIS1_EERS3_RKNS0_IT_EE
0000000000018390	add	x0, x20, #0x8
0000000000018394	b	0x1855c
0000000000018398	mov	x1, #0x0
000000000001839c	sub	x0, x29, #0x48
00000000000183a0	bl	__ZN5boost10shared_ptrI10ccMoleculeEC2IS1_EEPT_
00000000000183a4	ldur	x0, [x29, #-0x48]
00000000000183a8	cbz	x0, 0x184b4
00000000000183ac	mov	w20, #0x0
00000000000183b0	adrp	x21, 2444 ; 0x9a4000
00000000000183b4	ldr	x21, [x21, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000000183b8	ldr	x8, [x0]
00000000000183bc	ldr	x8, [x8, #0x130]
00000000000183c0	blr	x8
00000000000183c4	mov	x8, x0
00000000000183c8	ldur	x0, [x29, #-0x48]
00000000000183cc	cmp	w20, w8
00000000000183d0	b.ge	0x1846c
00000000000183d4	ldr	x8, [x0]
00000000000183d8	ldr	x8, [x8, #0x190]
00000000000183dc	mov	x1, x20
00000000000183e0	blr	x8
00000000000183e4	cbz	x0, 0x18460
00000000000183e8	ldr	w8, [x0, #0x14]
00000000000183ec	cmp	w8, #0xe5
00000000000183f0	b.ne	0x18460
00000000000183f4	bl	__ZNK6ccAtom8GetLabelEv
00000000000183f8	ldrsb	w8, [x0, #0x17]
00000000000183fc	tbnz	w8, #0x1f, 0x18414
0000000000018400	cmp	w8, #0x2
0000000000018404	b.ne	0x184b4
0000000000018408	ldrb	w10, [x0]
000000000001840c	mov	x9, x0
0000000000018410	b	0x18428
0000000000018414	ldr	x9, [x0, #0x8]
0000000000018418	cmp	x9, #0x2
000000000001841c	b.ne	0x184b4
0000000000018420	ldr	x9, [x0]
0000000000018424	ldrb	w10, [x9]
0000000000018428	cmp	w10, #0x52
000000000001842c	b.ne	0x184b4
0000000000018430	ldrsb	w9, [x9, #0x1]
0000000000018434	tbnz	w9, #0x1f, 0x184b4
0000000000018438	and	x9, x9, #0xff
000000000001843c	add	x9, x21, x9, lsl #2
0000000000018440	ldr	w9, [x9, #0x3c]
0000000000018444	tbz	w9, #0xa, 0x184b4
0000000000018448	ldr	x9, [x0]
000000000001844c	cmp	w8, #0x0
0000000000018450	csel	x8, x9, x0, lt
0000000000018454	ldrb	w8, [x8, #0x1]
0000000000018458	cmp	w8, #0x30
000000000001845c	b.eq	0x184b4
0000000000018460	add	w20, w20, #0x1
0000000000018464	ldur	x0, [x29, #-0x48]
0000000000018468	b	0x183b8
000000000001846c	mov	x1, #0x0
0000000000018470	mov	x2, #0x0
0000000000018474	mov	x3, #0x0
0000000000018478	mov	w4, #0x0
000000000001847c	mov	w5, #0x0
0000000000018480	mov	x6, #0x0
0000000000018484	mov	x7, #0x0
0000000000018488	bl	__Z15CcMoleculeToCdxRK20ccMoleculeOrReactionPKcPNSt3__13mapIPK10ccMoleculeNS4_6vectorIiNS4_9allocatorIiEEEENS4_4lessIS8_EENSA_INS4_4pairIKS8_SC_EEEEEESK_jbPK8ccRect2DPK17ccDrawingSettings
000000000001848c	mov	x20, x0
0000000000018490	add	x8, sp, #0x60
0000000000018494	bl	__Z40ConvertRGroupsToExternalConnectionPointsP11CDXDocument
0000000000018498	ldr	x0, [sp, #0x60]
000000000001849c	cbz	x0, 0x184a8
00000000000184a0	str	x0, [sp, #0x68]
00000000000184a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000184a8	mov	x0, x19
00000000000184ac	mov	x1, x20
00000000000184b0	bl	__ZN5boost10shared_ptrIK11CDXDocumentE5resetIS1_EEvPT_
00000000000184b4	sub	x8, x29, #0x48
00000000000184b8	add	x0, x8, #0x8
00000000000184bc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000184c0	ldursb	w8, [x29, #-0x21]
00000000000184c4	tbz	w8, #0x1f, 0x184d0
00000000000184c8	ldur	x0, [x29, #-0x38]
00000000000184cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000184d0	ldrsb	w8, [sp, #0x1f]
00000000000184d4	tbz	w8, #0x1f, 0x182a0
00000000000184d8	ldr	x0, [sp, #0x8]
00000000000184dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000184e0	b	0x182a0
00000000000184e4	ldr	x8, [x0, #0x80]
00000000000184e8	cbnz	x8, 0x18330
00000000000184ec	ldrb	w8, [x0, #0x68]
00000000000184f0	cbz	w8, 0x182a0
00000000000184f4	add	x20, sp, #0x8
00000000000184f8	add	x8, sp, #0x8
00000000000184fc	bl	__ZNK28cceMonomerTemplateAttachment21GetStaticCappingGroupEv
0000000000018500	add	x0, x20, #0x38
0000000000018504	ldp	x21, x8, [sp, #0x38]
0000000000018508	stp	x21, x8, [x29, #-0x38]
000000000001850c	cbz	x8, 0x1851c
0000000000018510	add	x8, x8, #0x8
0000000000018514	mov	w9, #0x1
0000000000018518	ldadd	w9, w8, [x8]
000000000001851c	sub	x20, x29, #0x38
0000000000018520	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018524	ldrsb	w8, [sp, #0x37]
0000000000018528	tbz	w8, #0x1f, 0x18534
000000000001852c	ldr	x0, [sp, #0x20]
0000000000018530	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018534	add	x20, x20, #0x8
0000000000018538	ldrsb	w8, [sp, #0x1f]
000000000001853c	tbz	w8, #0x1f, 0x18548
0000000000018540	ldr	x0, [sp, #0x8]
0000000000018544	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018548	cbz	x21, 0x18558
000000000001854c	sub	x1, x29, #0x38
0000000000018550	mov	x0, x19
0000000000018554	bl	__ZN5boost10shared_ptrIK11CDXDocumentEaSERKS3_
0000000000018558	mov	x0, x20
000000000001855c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018560	b	0x182a0
0000000000018564	mov	x19, x0
0000000000018568	sub	x8, x29, #0x38
000000000001856c	add	x0, x8, #0x8
0000000000018570	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018574	b	0x185c4
0000000000018578	b	0x18580
000000000001857c	b	0x18594
0000000000018580	mov	x19, x0
0000000000018584	b	0x185b4
0000000000018588	mov	x19, x0
000000000001858c	b	0x185a4
0000000000018590	b	0x18594
0000000000018594	mov	x19, x0
0000000000018598	sub	x8, x29, #0x48
000000000001859c	add	x0, x8, #0x8
00000000000185a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000185a4	ldursb	w8, [x29, #-0x21]
00000000000185a8	tbz	w8, #0x1f, 0x185b4
00000000000185ac	ldur	x0, [x29, #-0x38]
00000000000185b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000185b4	ldrsb	w8, [sp, #0x1f]
00000000000185b8	tbz	w8, #0x1f, 0x185c4
00000000000185bc	ldr	x0, [sp, #0x8]
00000000000185c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000185c4	mov	x0, x19
00000000000185c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::SetCapGroupSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28cceMonomerTemplateAttachment17SetCapGroupSMILESERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：174 行

```asm
0000000000017f20	sub	sp, sp, #0x60
0000000000017f24	stp	x22, x21, [sp, #0x30]
0000000000017f28	stp	x20, x19, [sp, #0x40]
0000000000017f2c	stp	x29, x30, [sp, #0x50]
0000000000017f30	add	x29, sp, #0x50
0000000000017f34	mov	x20, x1
0000000000017f38	mov	x19, x0
0000000000017f3c	ldrb	w8, [x1, #0x17]
0000000000017f40	sxtb	w9, w8
0000000000017f44	ldr	x10, [x1, #0x8]
0000000000017f48	cmp	w9, #0x0
0000000000017f4c	csel	x8, x10, x8, lt
0000000000017f50	cmp	x8, #0x9
0000000000017f54	b.lo	0x1811c
0000000000017f58	add	x0, sp, #0x18
0000000000017f5c	mov	x4, sp
0000000000017f60	mov	x1, x20
0000000000017f64	mov	x2, #0x0
0000000000017f68	mov	w3, #0x7
0000000000017f6c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000017f70	ldrsb	w8, [sp, #0x2f]
0000000000017f74	tbnz	w8, #0x1f, 0x17fac
0000000000017f78	cmp	w8, #0x7
0000000000017f7c	b.ne	0x18018
0000000000017f80	ldr	w8, [sp, #0x18]
0000000000017f84	mov	w9, #0x4e5b
0000000000017f88	movk	w9, #0x5d33, lsl #16
0000000000017f8c	eor	w8, w8, w9
0000000000017f90	ldur	w9, [sp, #0x1b]
0000000000017f94	mov	w10, #0x5b5d
0000000000017f98	movk	w10, #0x3a2a, lsl #16
0000000000017f9c	eor	w9, w9, w10
0000000000017fa0	orr	w8, w8, w9
0000000000017fa4	cbnz	w8, 0x18018
0000000000017fa8	b	0x17fe4
0000000000017fac	ldp	x0, x8, [sp, #0x18]
0000000000017fb0	cmp	x8, #0x7
0000000000017fb4	b.ne	0x18014
0000000000017fb8	ldr	w8, [x0]
0000000000017fbc	mov	w9, #0x4e5b
0000000000017fc0	movk	w9, #0x5d33, lsl #16
0000000000017fc4	eor	w8, w8, w9
0000000000017fc8	ldur	w9, [x0, #0x3]
0000000000017fcc	mov	w10, #0x5b5d
0000000000017fd0	movk	w10, #0x3a2a, lsl #16
0000000000017fd4	eor	w9, w9, w10
0000000000017fd8	orr	w21, w8, w9
0000000000017fdc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000017fe0	cbnz	w21, 0x18018
0000000000017fe4	add	x0, sp, #0x18
0000000000017fe8	mov	x4, sp
0000000000017fec	mov	x1, x20
0000000000017ff0	mov	w2, #0x7
0000000000017ff4	mov	x3, #-0x1
0000000000017ff8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000017ffc	adrp	x2, 2302 ; 0x915000
0000000000018000	add	x2, x2, #0x764 ; literal pool for: "[N-]=[N+]=N[*:"
0000000000018004	add	x0, sp, #0x18
0000000000018008	mov	x1, #0x0
000000000001800c	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000018010	b	0x180ec
0000000000018014	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018018	ldrb	w8, [x20, #0x17]
000000000001801c	sxtb	w9, w8
0000000000018020	ldr	x10, [x20, #0x8]
0000000000018024	cmp	w9, #0x0
0000000000018028	csel	x8, x10, x8, lt
000000000001802c	sub	x2, x8, #0x5
0000000000018030	add	x0, sp, #0x18
0000000000018034	mov	x4, sp
0000000000018038	mov	x1, x20
000000000001803c	mov	x3, #-0x1
0000000000018040	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000018044	ldrsb	w8, [sp, #0x2f]
0000000000018048	tbnz	w8, #0x1f, 0x1807c
000000000001804c	cmp	w8, #0x5
0000000000018050	b.ne	0x1811c
0000000000018054	ldr	w8, [sp, #0x18]
0000000000018058	mov	w9, #0x5b5d
000000000001805c	movk	w9, #0x334e, lsl #16
0000000000018060	eor	w8, w8, w9
0000000000018064	ldrb	w9, [sp, #0x1c]
0000000000018068	mov	w10, #0x5d
000000000001806c	eor	w9, w9, w10
0000000000018070	orr	w8, w8, w9
0000000000018074	cbnz	w8, 0x1811c
0000000000018078	b	0x180b0
000000000001807c	ldp	x0, x8, [sp, #0x18]
0000000000018080	cmp	x8, #0x5
0000000000018084	b.ne	0x18118
0000000000018088	ldr	w8, [x0]
000000000001808c	mov	w9, #0x5b5d
0000000000018090	movk	w9, #0x334e, lsl #16
0000000000018094	eor	w8, w8, w9
0000000000018098	ldrb	w9, [x0, #0x4]
000000000001809c	mov	w10, #0x5d
00000000000180a0	eor	w9, w9, w10
00000000000180a4	orr	w21, w8, w9
00000000000180a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000180ac	cbnz	w21, 0x1811c
00000000000180b0	ldrb	w8, [x20, #0x17]
00000000000180b4	sxtb	w9, w8
00000000000180b8	ldr	x10, [x20, #0x8]
00000000000180bc	cmp	w9, #0x0
00000000000180c0	csel	x8, x10, x8, lt
00000000000180c4	sub	x3, x8, #0x5
00000000000180c8	add	x0, sp, #0x18
00000000000180cc	mov	x4, sp
00000000000180d0	mov	x1, x20
00000000000180d4	mov	x2, #0x0
00000000000180d8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000180dc	adrp	x1, 2301 ; 0x915000
00000000000180e0	add	x1, x1, #0x779 ; literal pool for: "]N=[N+]=[N-]"
00000000000180e4	add	x0, sp, #0x18
00000000000180e8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000180ec	ldr	q0, [x0]
00000000000180f0	ldr	x8, [x0, #0x10]
00000000000180f4	str	x8, [sp, #0x10]
00000000000180f8	str	q0, [sp]
00000000000180fc	stp	xzr, xzr, [x0, #0x8]
0000000000018100	str	xzr, [x0]
0000000000018104	ldrsb	w8, [sp, #0x2f]
0000000000018108	tbz	w8, #0x1f, 0x18144
000000000001810c	ldr	x0, [sp, #0x18]
0000000000018110	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018114	b	0x18144
0000000000018118	bl	0x889280 ; symbol stub for: __ZdlPv
000000000001811c	ldrsb	w8, [x20, #0x17]
0000000000018120	tbnz	w8, #0x1f, 0x18138
0000000000018124	ldr	q0, [x20]
0000000000018128	str	q0, [sp]
000000000001812c	ldr	x8, [x20, #0x10]
0000000000018130	str	x8, [sp, #0x10]
0000000000018134	b	0x18144
0000000000018138	ldp	x1, x2, [x20]
000000000001813c	mov	x0, sp
0000000000018140	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000018144	add	x20, x19, #0x38
0000000000018148	ldrsb	w8, [x19, #0x4f]
000000000001814c	tbz	w8, #0x1f, 0x18158
0000000000018150	ldr	x0, [x20]
0000000000018154	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018158	ldr	q0, [sp]
000000000001815c	str	q0, [x20]
0000000000018160	ldr	x8, [sp, #0x10]
0000000000018164	str	x8, [x20, #0x10]
0000000000018168	ldrsb	w8, [x19, #0x8f]
000000000001816c	tbnz	w8, #0x1f, 0x1817c
0000000000018170	strb	wzr, [x19, #0x78]
0000000000018174	strb	wzr, [x19, #0x8f]
0000000000018178	b	0x18188
000000000001817c	ldr	x8, [x19, #0x78]
0000000000018180	strb	wzr, [x8]
0000000000018184	str	xzr, [x19, #0x80]
0000000000018188	ldp	x8, x9, [x19, #0x90]
000000000001818c	stp	xzr, xzr, [x19, #0x90]
0000000000018190	add	x10, sp, #0x18
0000000000018194	add	x0, x10, #0x8
0000000000018198	stp	x8, x9, [sp, #0x18]
000000000001819c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000181a0	strb	wzr, [x19, #0x68]
00000000000181a4	ldp	x29, x30, [sp, #0x50]
00000000000181a8	ldp	x20, x19, [sp, #0x40]
00000000000181ac	ldp	x22, x21, [sp, #0x30]
00000000000181b0	add	sp, sp, #0x60
00000000000181b4	ret
00000000000181b8	b	0x181bc
00000000000181bc	mov	x19, x0
00000000000181c0	ldrsb	w8, [sp, #0x2f]
00000000000181c4	tbz	w8, #0x1f, 0x181d0
00000000000181c8	ldr	x0, [sp, #0x18]
00000000000181cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000181d0	mov	x0, x19
00000000000181d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::GetCapGroupSMILES() const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment17GetCapGroupSMILESEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：108 行

```asm
00000000000177c8	sub	sp, sp, #0x130
00000000000177cc	stp	x28, x27, [sp, #0xf0]
00000000000177d0	stp	x22, x21, [sp, #0x100]
00000000000177d4	stp	x20, x19, [sp, #0x110]
00000000000177d8	stp	x29, x30, [sp, #0x120]
00000000000177dc	add	x29, sp, #0x120
00000000000177e0	mov	x21, x0
00000000000177e4	ldrsb	w8, [x0, #0x4f]
00000000000177e8	tbnz	w8, #0x1f, 0x177f4
00000000000177ec	and	x8, x8, #0xff
00000000000177f0	b	0x177f8
00000000000177f4	ldr	x8, [x21, #0x40]
00000000000177f8	add	x19, x21, #0x38
00000000000177fc	cbnz	x8, 0x178e8
0000000000017800	sub	x22, x29, #0x40
0000000000017804	sub	x8, x29, #0x40
0000000000017808	mov	x0, x21
000000000001780c	bl	__ZNK28cceMonomerTemplateAttachment41GetStructureWithAttachmentPointsAsRGroupsEv
0000000000017810	ldur	x1, [x29, #-0x40]
0000000000017814	cbz	x1, 0x178e0
0000000000017818	add	x0, sp, #0x48
000000000001781c	mov	w2, #0x0
0000000000017820	mov	w3, #0xff
0000000000017824	bl	__ZN6CdxMolC1EPK11CDXDocument17TransferOwnershipi
0000000000017828	add	x0, sp, #0x48
000000000001782c	mov	w1, #0x1
0000000000017830	bl	__ZN6CdxMol18TakeOwnershipOfMolEb
0000000000017834	cbz	x0, 0x17858
0000000000017838	adrp	x1, 2475 ; 0x9c2000
000000000001783c	add	x1, x1, #0x98
0000000000017840	adrp	x2, 2494 ; 0x9d5000
0000000000017844	add	x2, x2, #0xc68
0000000000017848	mov	x3, #0x0
000000000001784c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000017850	mov	x20, x0
0000000000017854	b	0x1785c
0000000000017858	mov	x20, #0x0
000000000001785c	add	x8, sp, #0x30
0000000000017860	mov	x0, x20
0000000000017864	mov	w1, #0x0
0000000000017868	mov	x2, #0x0
000000000001786c	bl	__Z13ccMolToSmilesRK20ccMoleculeOrReactionjPP5ccErr
0000000000017870	add	x0, sp, #0x18
0000000000017874	add	x1, sp, #0x30
0000000000017878	bl	__ZN22ccSmilesExtendedEditorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000001787c	mov	x8, sp
0000000000017880	add	x0, sp, #0x18
0000000000017884	bl	__ZNK22ccSmilesExtendedEditor47ConvertToHELMSpecificCappingGroupExtendedSmilesEv
0000000000017888	ldrsb	w8, [x21, #0x4f]
000000000001788c	tbz	w8, #0x1f, 0x17898
0000000000017890	ldr	x0, [x19]
0000000000017894	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000017898	ldr	q0, [sp]
000000000001789c	str	q0, [x19]
00000000000178a0	ldr	x8, [sp, #0x10]
00000000000178a4	str	x8, [x19, #0x10]
00000000000178a8	ldrsb	w8, [sp, #0x2f]
00000000000178ac	tbz	w8, #0x1f, 0x178b8
00000000000178b0	ldr	x0, [sp, #0x18]
00000000000178b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000178b8	ldrsb	w8, [sp, #0x47]
00000000000178bc	tbz	w8, #0x1f, 0x178c8
00000000000178c0	ldr	x0, [sp, #0x30]
00000000000178c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000178c8	ldr	x8, [x20]
00000000000178cc	ldr	x8, [x8, #0x8]
00000000000178d0	mov	x0, x20
00000000000178d4	blr	x8
00000000000178d8	add	x0, sp, #0x48
00000000000178dc	bl	__ZN6CdxMolD1Ev
00000000000178e0	add	x0, x22, #0x8
00000000000178e4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000178e8	mov	x0, x19
00000000000178ec	ldp	x29, x30, [sp, #0x120]
00000000000178f0	ldp	x20, x19, [sp, #0x110]
00000000000178f4	ldp	x22, x21, [sp, #0x100]
00000000000178f8	ldp	x28, x27, [sp, #0xf0]
00000000000178fc	add	sp, sp, #0x130
0000000000017900	ret
0000000000017904	mov	x19, x0
0000000000017908	ldrsb	w8, [sp, #0x2f]
000000000001790c	tbz	w8, #0x1f, 0x17920
0000000000017910	ldr	x0, [sp, #0x18]
0000000000017914	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000017918	b	0x17920
000000000001791c	mov	x19, x0
0000000000017920	ldrsb	w8, [sp, #0x47]
0000000000017924	tbz	w8, #0x1f, 0x17938
0000000000017928	ldr	x0, [sp, #0x30]
000000000001792c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000017930	b	0x17938
0000000000017934	mov	x19, x0
0000000000017938	cbz	x20, 0x17954
000000000001793c	ldr	x8, [x20]
0000000000017940	ldr	x8, [x8, #0x8]
0000000000017944	mov	x0, x20
0000000000017948	blr	x8
000000000001794c	b	0x17954
0000000000017950	mov	x19, x0
0000000000017954	add	x0, sp, #0x48
0000000000017958	bl	__ZN6CdxMolD1Ev
000000000001795c	b	0x17964
0000000000017960	mov	x19, x0
0000000000017964	sub	x8, x29, #0x40
0000000000017968	add	x0, x8, #0x8
000000000001796c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000017970	mov	x0, x19
0000000000017974	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::cceMonomerTemplateAttachment(cceMonomerTemplateAttachment const&)`

- **符号原名**：`__ZN28cceMonomerTemplateAttachmentC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
00000000000d470c	stp	x24, x23, [sp, #-0x40]!
00000000000d4710	stp	x22, x21, [sp, #0x10]
00000000000d4714	stp	x20, x19, [sp, #0x20]
00000000000d4718	stp	x29, x30, [sp, #0x30]
00000000000d471c	add	x29, sp, #0x30
00000000000d4720	mov	x22, x1
00000000000d4724	mov	x19, x0
00000000000d4728	ldr	x8, [x1]
00000000000d472c	mov	x20, x0
00000000000d4730	str	x8, [x20], #0x8
00000000000d4734	ldrsb	w8, [x1, #0x1f]
00000000000d4738	tbnz	w8, #0x1f, 0xd4754
00000000000d473c	add	x8, x22, #0x8
00000000000d4740	ldr	q0, [x8]
00000000000d4744	ldr	x8, [x8, #0x10]
00000000000d4748	str	x8, [x20, #0x10]
00000000000d474c	str	q0, [x20]
00000000000d4750	b	0xd4760
00000000000d4754	ldp	x1, x2, [x22, #0x8]
00000000000d4758	mov	x0, x20
00000000000d475c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d4760	add	x21, x19, #0x20
00000000000d4764	ldrsb	w8, [x22, #0x37]
00000000000d4768	tbnz	w8, #0x1f, 0xd4784
00000000000d476c	add	x8, x22, #0x20
00000000000d4770	ldr	q0, [x8]
00000000000d4774	ldr	x8, [x8, #0x10]
00000000000d4778	str	x8, [x21, #0x10]
00000000000d477c	str	q0, [x21]
00000000000d4780	b	0xd4790
00000000000d4784	ldp	x1, x2, [x22, #0x20]
00000000000d4788	mov	x0, x21
00000000000d478c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d4790	add	x23, x19, #0x38
00000000000d4794	ldrsb	w8, [x22, #0x4f]
00000000000d4798	tbnz	w8, #0x1f, 0xd47b4
00000000000d479c	add	x8, x22, #0x38
00000000000d47a0	ldr	q0, [x8]
00000000000d47a4	ldr	x8, [x8, #0x10]
00000000000d47a8	str	x8, [x23, #0x10]
00000000000d47ac	str	q0, [x23]
00000000000d47b0	b	0xd47c0
00000000000d47b4	ldp	x1, x2, [x22, #0x38]
00000000000d47b8	mov	x0, x23
00000000000d47bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d47c0	add	x24, x19, #0x50
00000000000d47c4	ldrsb	w8, [x22, #0x67]
00000000000d47c8	tbnz	w8, #0x1f, 0xd47e4
00000000000d47cc	add	x8, x22, #0x50
00000000000d47d0	ldr	q0, [x8]
00000000000d47d4	ldr	x8, [x8, #0x10]
00000000000d47d8	str	x8, [x24, #0x10]
00000000000d47dc	str	q0, [x24]
00000000000d47e0	b	0xd47f0
00000000000d47e4	ldp	x1, x2, [x22, #0x50]
00000000000d47e8	mov	x0, x24
00000000000d47ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d47f0	ldur	q0, [x22, #0x68]
00000000000d47f4	stur	q0, [x19, #0x68]
00000000000d47f8	add	x0, x19, #0x78
00000000000d47fc	ldrsb	w8, [x22, #0x8f]
00000000000d4800	tbnz	w8, #0x1f, 0xd481c
00000000000d4804	add	x8, x22, #0x78
00000000000d4808	ldr	q0, [x8]
00000000000d480c	ldr	x8, [x8, #0x10]
00000000000d4810	str	x8, [x0, #0x10]
00000000000d4814	str	q0, [x0]
00000000000d4818	b	0xd4824
00000000000d481c	ldp	x1, x2, [x22, #0x78]
00000000000d4820	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d4824	ldp	x9, x8, [x22, #0x90]
00000000000d4828	stp	x9, x8, [x19, #0x90]
00000000000d482c	cbz	x8, 0xd483c
00000000000d4830	add	x8, x8, #0x8
00000000000d4834	mov	w9, #0x1
00000000000d4838	ldadd	w9, w8, [x8]
00000000000d483c	mov	x0, x19
00000000000d4840	ldp	x29, x30, [sp, #0x30]
00000000000d4844	ldp	x20, x19, [sp, #0x20]
00000000000d4848	ldp	x22, x21, [sp, #0x10]
00000000000d484c	ldp	x24, x23, [sp], #0x40
00000000000d4850	ret
00000000000d4854	mov	x22, x0
00000000000d4858	ldrsb	w8, [x19, #0x67]
00000000000d485c	tbz	w8, #0x1f, 0xd4870
00000000000d4860	ldr	x0, [x24]
00000000000d4864	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d4868	b	0xd4870
00000000000d486c	mov	x22, x0
00000000000d4870	ldrsb	w8, [x19, #0x4f]
00000000000d4874	tbz	w8, #0x1f, 0xd4888
00000000000d4878	ldr	x0, [x23]
00000000000d487c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d4880	b	0xd4888
00000000000d4884	mov	x22, x0
00000000000d4888	ldrsb	w8, [x19, #0x37]
00000000000d488c	tbz	w8, #0x1f, 0xd48a0
00000000000d4890	ldr	x0, [x21]
00000000000d4894	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d4898	b	0xd48a0
00000000000d489c	mov	x22, x0
00000000000d48a0	ldrsb	w8, [x19, #0x1f]
00000000000d48a4	tbz	w8, #0x1f, 0xd48b0
00000000000d48a8	ldr	x0, [x20]
00000000000d48ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d48b0	mov	x0, x22
00000000000d48b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::cceMonomerTemplateAttachment(cceMonomerTemplateAttachment const&)`

- **符号原名**：`__ZN28cceMonomerTemplateAttachmentC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：107 行

```asm
00000000002b3e24	stp	x24, x23, [sp, #-0x40]!
00000000002b3e28	stp	x22, x21, [sp, #0x10]
00000000002b3e2c	stp	x20, x19, [sp, #0x20]
00000000002b3e30	stp	x29, x30, [sp, #0x30]
00000000002b3e34	add	x29, sp, #0x30
00000000002b3e38	mov	x22, x1
00000000002b3e3c	mov	x19, x0
00000000002b3e40	ldr	x8, [x1]
00000000002b3e44	mov	x20, x0
00000000002b3e48	str	x8, [x20], #0x8
00000000002b3e4c	ldrsb	w8, [x1, #0x1f]
00000000002b3e50	tbnz	w8, #0x1f, 0x2b3e6c
00000000002b3e54	add	x8, x22, #0x8
00000000002b3e58	ldr	q0, [x8]
00000000002b3e5c	ldr	x8, [x8, #0x10]
00000000002b3e60	str	x8, [x20, #0x10]
00000000002b3e64	str	q0, [x20]
00000000002b3e68	b	0x2b3e78
00000000002b3e6c	ldp	x1, x2, [x22, #0x8]
00000000002b3e70	mov	x0, x20
00000000002b3e74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002b3e78	add	x21, x19, #0x20
00000000002b3e7c	ldrsb	w8, [x22, #0x37]
00000000002b3e80	tbnz	w8, #0x1f, 0x2b3e9c
00000000002b3e84	add	x8, x22, #0x20
00000000002b3e88	ldr	q0, [x8]
00000000002b3e8c	ldr	x8, [x8, #0x10]
00000000002b3e90	str	x8, [x21, #0x10]
00000000002b3e94	str	q0, [x21]
00000000002b3e98	b	0x2b3ea8
00000000002b3e9c	ldp	x1, x2, [x22, #0x20]
00000000002b3ea0	mov	x0, x21
00000000002b3ea4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002b3ea8	add	x23, x19, #0x38
00000000002b3eac	ldrsb	w8, [x22, #0x4f]
00000000002b3eb0	tbnz	w8, #0x1f, 0x2b3ecc
00000000002b3eb4	add	x8, x22, #0x38
00000000002b3eb8	ldr	q0, [x8]
00000000002b3ebc	ldr	x8, [x8, #0x10]
00000000002b3ec0	str	x8, [x23, #0x10]
00000000002b3ec4	str	q0, [x23]
00000000002b3ec8	b	0x2b3ed8
00000000002b3ecc	ldp	x1, x2, [x22, #0x38]
00000000002b3ed0	mov	x0, x23
00000000002b3ed4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002b3ed8	add	x24, x19, #0x50
00000000002b3edc	ldrsb	w8, [x22, #0x67]
00000000002b3ee0	tbnz	w8, #0x1f, 0x2b3efc
00000000002b3ee4	add	x8, x22, #0x50
00000000002b3ee8	ldr	q0, [x8]
00000000002b3eec	ldr	x8, [x8, #0x10]
00000000002b3ef0	str	x8, [x24, #0x10]
00000000002b3ef4	str	q0, [x24]
00000000002b3ef8	b	0x2b3f08
00000000002b3efc	ldp	x1, x2, [x22, #0x50]
00000000002b3f00	mov	x0, x24
00000000002b3f04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002b3f08	ldur	q0, [x22, #0x68]
00000000002b3f0c	stur	q0, [x19, #0x68]
00000000002b3f10	add	x0, x19, #0x78
00000000002b3f14	ldrsb	w8, [x22, #0x8f]
00000000002b3f18	tbnz	w8, #0x1f, 0x2b3f34
00000000002b3f1c	add	x8, x22, #0x78
00000000002b3f20	ldr	q0, [x8]
00000000002b3f24	ldr	x8, [x8, #0x10]
00000000002b3f28	str	x8, [x0, #0x10]
00000000002b3f2c	str	q0, [x0]
00000000002b3f30	b	0x2b3f3c
00000000002b3f34	ldp	x1, x2, [x22, #0x78]
00000000002b3f38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002b3f3c	ldp	x9, x8, [x22, #0x90]
00000000002b3f40	stp	x9, x8, [x19, #0x90]
00000000002b3f44	cbz	x8, 0x2b3f54
00000000002b3f48	add	x8, x8, #0x8
00000000002b3f4c	mov	w9, #0x1
00000000002b3f50	ldadd	w9, w8, [x8]
00000000002b3f54	mov	x0, x19
00000000002b3f58	ldp	x29, x30, [sp, #0x30]
00000000002b3f5c	ldp	x20, x19, [sp, #0x20]
00000000002b3f60	ldp	x22, x21, [sp, #0x10]
00000000002b3f64	ldp	x24, x23, [sp], #0x40
00000000002b3f68	ret
00000000002b3f6c	mov	x22, x0
00000000002b3f70	ldrsb	w8, [x19, #0x67]
00000000002b3f74	tbz	w8, #0x1f, 0x2b3f88
00000000002b3f78	ldr	x0, [x24]
00000000002b3f7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b3f80	b	0x2b3f88
00000000002b3f84	mov	x22, x0
00000000002b3f88	ldrsb	w8, [x19, #0x4f]
00000000002b3f8c	tbz	w8, #0x1f, 0x2b3fa0
00000000002b3f90	ldr	x0, [x23]
00000000002b3f94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b3f98	b	0x2b3fa0
00000000002b3f9c	mov	x22, x0
00000000002b3fa0	ldrsb	w8, [x19, #0x37]
00000000002b3fa4	tbz	w8, #0x1f, 0x2b3fb8
00000000002b3fa8	ldr	x0, [x21]
00000000002b3fac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b3fb0	b	0x2b3fb8
00000000002b3fb4	mov	x22, x0
00000000002b3fb8	ldrsb	w8, [x19, #0x1f]
00000000002b3fbc	tbz	w8, #0x1f, 0x2b3fc8
00000000002b3fc0	ldr	x0, [x20]
00000000002b3fc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b3fc8	mov	x0, x22
00000000002b3fcc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::operator=(cceMonomerTemplateAttachment&&)`

- **符号原名**：`__ZN28cceMonomerTemplateAttachmentaSEOS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
000000000045eea0	sub	sp, sp, #0x40
000000000045eea4	stp	x22, x21, [sp, #0x10]
000000000045eea8	stp	x20, x19, [sp, #0x20]
000000000045eeac	stp	x29, x30, [sp, #0x30]
000000000045eeb0	add	x29, sp, #0x30
000000000045eeb4	mov	x20, x1
000000000045eeb8	mov	x19, x0
000000000045eebc	mov	x21, x1
000000000045eec0	ldr	x8, [x21], #0x8
000000000045eec4	str	x8, [x0]
000000000045eec8	add	x22, x0, #0x8
000000000045eecc	ldrsb	w8, [x0, #0x1f]
000000000045eed0	tbz	w8, #0x1f, 0x45eedc
000000000045eed4	ldr	x0, [x22]
000000000045eed8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045eedc	ldr	q0, [x21]
000000000045eee0	ldr	x8, [x21, #0x10]
000000000045eee4	str	x8, [x22, #0x10]
000000000045eee8	str	q0, [x22]
000000000045eeec	strb	wzr, [x20, #0x1f]
000000000045eef0	strb	wzr, [x20, #0x8]
000000000045eef4	add	x21, x19, #0x20
000000000045eef8	add	x22, x20, #0x20
000000000045eefc	ldrsb	w8, [x19, #0x37]
000000000045ef00	tbz	w8, #0x1f, 0x45ef0c
000000000045ef04	ldr	x0, [x21]
000000000045ef08	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ef0c	ldr	q0, [x22]
000000000045ef10	ldr	x8, [x22, #0x10]
000000000045ef14	str	x8, [x21, #0x10]
000000000045ef18	str	q0, [x21]
000000000045ef1c	strb	wzr, [x20, #0x37]
000000000045ef20	strb	wzr, [x20, #0x20]
000000000045ef24	add	x21, x19, #0x38
000000000045ef28	add	x22, x20, #0x38
000000000045ef2c	ldrsb	w8, [x19, #0x4f]
000000000045ef30	tbz	w8, #0x1f, 0x45ef3c
000000000045ef34	ldr	x0, [x21]
000000000045ef38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ef3c	ldr	q0, [x22]
000000000045ef40	ldr	x8, [x22, #0x10]
000000000045ef44	str	x8, [x21, #0x10]
000000000045ef48	str	q0, [x21]
000000000045ef4c	strb	wzr, [x20, #0x4f]
000000000045ef50	strb	wzr, [x20, #0x38]
000000000045ef54	add	x21, x19, #0x50
000000000045ef58	add	x22, x20, #0x50
000000000045ef5c	ldrsb	w8, [x19, #0x67]
000000000045ef60	tbz	w8, #0x1f, 0x45ef6c
000000000045ef64	ldr	x0, [x21]
000000000045ef68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ef6c	ldr	q0, [x22]
000000000045ef70	ldr	x8, [x22, #0x10]
000000000045ef74	str	x8, [x21, #0x10]
000000000045ef78	str	q0, [x21]
000000000045ef7c	strb	wzr, [x20, #0x67]
000000000045ef80	strb	wzr, [x20, #0x50]
000000000045ef84	ldur	q0, [x20, #0x68]
000000000045ef88	stur	q0, [x19, #0x68]
000000000045ef8c	add	x21, x19, #0x78
000000000045ef90	ldrsb	w8, [x19, #0x8f]
000000000045ef94	tbz	w8, #0x1f, 0x45efa0
000000000045ef98	ldr	x0, [x21]
000000000045ef9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045efa0	ldur	q0, [x20, #0x78]
000000000045efa4	ldr	x8, [x20, #0x88]
000000000045efa8	str	x8, [x21, #0x10]
000000000045efac	str	q0, [x21]
000000000045efb0	strb	wzr, [x20, #0x8f]
000000000045efb4	strb	wzr, [x20, #0x78]
000000000045efb8	mov	x8, sp
000000000045efbc	add	x0, x8, #0x8
000000000045efc0	ldp	x8, x9, [x20, #0x90]
000000000045efc4	stp	xzr, xzr, [x20, #0x90]
000000000045efc8	ldp	x10, x11, [x19, #0x90]
000000000045efcc	stp	x8, x9, [x19, #0x90]
000000000045efd0	stp	x10, x11, [sp]
000000000045efd4	bl	__ZN5boost6detail12shared_countD2Ev
000000000045efd8	mov	x0, x19
000000000045efdc	ldp	x29, x30, [sp, #0x30]
000000000045efe0	ldp	x20, x19, [sp, #0x20]
000000000045efe4	ldp	x22, x21, [sp, #0x10]
000000000045efe8	add	sp, sp, #0x40
000000000045efec	ret
```

### `cceMonomerTemplateAttachment::GetStaticCappingGroup() const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment21GetStaticCappingGroupEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
0000000000018ae0	sub	sp, sp, #0x60
0000000000018ae4	stp	x20, x19, [sp, #0x40]
0000000000018ae8	stp	x29, x30, [sp, #0x50]
0000000000018aec	add	x29, sp, #0x50
0000000000018af0	mov	x20, x0
0000000000018af4	mov	x19, x8
0000000000018af8	ldrsb	w8, [x0, #0x37]
0000000000018afc	tbnz	w8, #0x1f, 0x18b18
0000000000018b00	add	x8, x20, #0x20
0000000000018b04	ldr	q0, [x8]
0000000000018b08	str	q0, [sp, #0x20]
0000000000018b0c	ldr	x8, [x8, #0x10]
0000000000018b10	str	x8, [sp, #0x30]
0000000000018b14	b	0x18b24
0000000000018b18	ldp	x1, x2, [x20, #0x20]
0000000000018b1c	add	x0, sp, #0x20
0000000000018b20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000018b24	ldr	x0, [x20, #0x70]
0000000000018b28	cbz	x0, 0x18ba8
0000000000018b2c	ldrsb	w8, [sp, #0x37]
0000000000018b30	tbnz	w8, #0x1f, 0x18b54
0000000000018b34	cmp	w8, #0x2
0000000000018b38	b.ne	0x18ba8
0000000000018b3c	ldrh	w8, [sp, #0x20]
0000000000018b40	mov	w9, #0x2735
0000000000018b44	cmp	w8, w9
0000000000018b48	b.eq	0x18b84
0000000000018b4c	add	x8, sp, #0x20
0000000000018b50	b	0x18b74
0000000000018b54	ldr	x8, [sp, #0x28]
0000000000018b58	cmp	x8, #0x2
0000000000018b5c	b.ne	0x18ba8
0000000000018b60	ldr	x8, [sp, #0x20]
0000000000018b64	ldrh	w9, [x8]
0000000000018b68	mov	w10, #0x2735
0000000000018b6c	cmp	w9, w10
0000000000018b70	b.eq	0x18b84
0000000000018b74	ldrh	w8, [x8]
0000000000018b78	mov	w9, #0x2733
0000000000018b7c	cmp	w8, w9
0000000000018b80	b.ne	0x18ba8
0000000000018b84	bl	__ZNK18cceMonomerTemplate16GetNaturalAnalogEv
0000000000018b88	ldrb	w8, [x0, #0x17]
0000000000018b8c	sxtb	w9, w8
0000000000018b90	ldp	x10, x11, [x0]
0000000000018b94	cmp	w9, #0x0
0000000000018b98	csel	x1, x10, x0, lt
0000000000018b9c	csel	x2, x11, x8, lt
0000000000018ba0	add	x0, sp, #0x20
0000000000018ba4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000018ba8	add	x0, x20, #0x8
0000000000018bac	add	x8, sp, #0x8
0000000000018bb0	add	x1, sp, #0x20
0000000000018bb4	bl	__ZN22cceStaticCappingGroups7MakeKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000018bb8	bl	__ZN22cceStaticCappingGroups11GetInstanceEv
0000000000018bbc	add	x1, sp, #0x8
0000000000018bc0	mov	x8, x19
0000000000018bc4	bl	__ZNK22cceStaticCappingGroups28GetStaticCappingGroupByLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000018bc8	ldrsb	w8, [sp, #0x1f]
0000000000018bcc	tbz	w8, #0x1f, 0x18bd8
0000000000018bd0	ldr	x0, [sp, #0x8]
0000000000018bd4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018bd8	ldrsb	w8, [sp, #0x37]
0000000000018bdc	tbz	w8, #0x1f, 0x18be8
0000000000018be0	ldr	x0, [sp, #0x20]
0000000000018be4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018be8	ldp	x29, x30, [sp, #0x50]
0000000000018bec	ldp	x20, x19, [sp, #0x40]
0000000000018bf0	add	sp, sp, #0x60
0000000000018bf4	ret
0000000000018bf8	b	0x18bfc
0000000000018bfc	mov	x19, x0
0000000000018c00	b	0x18c18
0000000000018c04	mov	x19, x0
0000000000018c08	ldrsb	w8, [sp, #0x1f]
0000000000018c0c	tbz	w8, #0x1f, 0x18c18
0000000000018c10	ldr	x0, [sp, #0x8]
0000000000018c14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018c18	ldrsb	w8, [sp, #0x37]
0000000000018c1c	tbz	w8, #0x1f, 0x18c28
0000000000018c20	ldr	x0, [sp, #0x20]
0000000000018c24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018c28	mov	x0, x19
0000000000018c2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::GetCanonicalCapGroupSMILES() const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment26GetCanonicalCapGroupSMILESEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
0000000000018874	sub	sp, sp, #0x50
0000000000018878	stp	x22, x21, [sp, #0x20]
000000000001887c	stp	x20, x19, [sp, #0x30]
0000000000018880	stp	x29, x30, [sp, #0x40]
0000000000018884	add	x29, sp, #0x40
0000000000018888	mov	x19, x8
000000000001888c	add	x8, sp, #0x10
0000000000018890	bl	__ZNK28cceMonomerTemplateAttachment41GetStructureWithAttachmentPointsAsRGroupsEv
0000000000018894	ldr	x0, [sp, #0x10]
0000000000018898	add	x8, sp, #0x8
000000000001889c	mov	x1, #0x0
00000000000188a0	mov	x2, #0x0
00000000000188a4	mov	w3, #0x4
00000000000188a8	mov	x4, #0x0
00000000000188ac	mov	x5, #0x0
00000000000188b0	bl	__Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
00000000000188b4	ldr	x0, [sp, #0x8]
00000000000188b8	ldr	x8, [x0]
00000000000188bc	ldr	x9, [x8, #0x100]
00000000000188c0	mov	x8, x19
00000000000188c4	mov	w1, #0x20
00000000000188c8	blr	x9
00000000000188cc	ldrb	w8, [x19, #0x17]
00000000000188d0	sxtb	w9, w8
00000000000188d4	ldr	x10, [x19, #0x8]
00000000000188d8	cmp	w9, #0x0
00000000000188dc	csel	x8, x10, x8, lt
00000000000188e0	cbz	x8, 0x1891c
00000000000188e4	ldr	x0, [sp, #0x8]
00000000000188e8	str	xzr, [sp, #0x8]
00000000000188ec	cbz	x0, 0x188fc
00000000000188f0	ldr	x8, [x0]
00000000000188f4	ldr	x8, [x8, #0x8]
00000000000188f8	blr	x8
00000000000188fc	add	x8, sp, #0x10
0000000000018900	add	x0, x8, #0x8
0000000000018904	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018908	ldp	x29, x30, [sp, #0x40]
000000000001890c	ldp	x20, x19, [sp, #0x30]
0000000000018910	ldp	x22, x21, [sp, #0x20]
0000000000018914	add	sp, sp, #0x50
0000000000018918	ret
000000000001891c	mov	w0, #0x10
0000000000018920	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000018924	mov	x21, x0
0000000000018928	adrp	x1, 2301 ; 0x915000
000000000001892c	add	x1, x1, #0x70f ; literal pool for: "Unable to generate canonical SMILES for capping group"
0000000000018930	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000018934	adrp	x1, 2444 ; 0x9a4000
0000000000018938	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000001893c	adrp	x2, 2444 ; 0x9a4000
0000000000018940	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000018944	mov	x0, x21
0000000000018948	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000001894c	brk	#0x1
0000000000018950	mov	x20, x0
0000000000018954	b	0x18964
0000000000018958	mov	x20, x0
000000000001895c	mov	x0, x21
0000000000018960	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000018964	ldrsb	w8, [x19, #0x17]
0000000000018968	tbz	w8, #0x1f, 0x1897c
000000000001896c	ldr	x0, [x19]
0000000000018970	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018974	b	0x1897c
0000000000018978	mov	x20, x0
000000000001897c	ldr	x0, [sp, #0x8]
0000000000018980	str	xzr, [sp, #0x8]
0000000000018984	cbz	x0, 0x1899c
0000000000018988	ldr	x8, [x0]
000000000001898c	ldr	x8, [x8, #0x8]
0000000000018990	blr	x8
0000000000018994	b	0x1899c
0000000000018998	mov	x20, x0
000000000001899c	add	x8, sp, #0x10
00000000000189a0	add	x0, x8, #0x8
00000000000189a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000189a8	mov	x0, x20
00000000000189ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::IsValid() const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment7IsValidEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
0000000000018c30	sub	sp, sp, #0x60
0000000000018c34	stp	x20, x19, [sp, #0x40]
0000000000018c38	stp	x29, x30, [sp, #0x50]
0000000000018c3c	add	x29, sp, #0x50
0000000000018c40	ldrsb	w8, [x0, #0x1f]
0000000000018c44	tbnz	w8, #0x1f, 0x18c54
0000000000018c48	and	x8, x8, #0xff
0000000000018c4c	cbnz	x8, 0x18c5c
0000000000018c50	b	0x18cf4
0000000000018c54	ldr	x8, [x0, #0x10]
0000000000018c58	cbz	x8, 0x18cf4
0000000000018c5c	ldrsb	w8, [x0, #0x4f]
0000000000018c60	tbnz	w8, #0x1f, 0x18c70
0000000000018c64	and	x8, x8, #0xff
0000000000018c68	cbnz	x8, 0x18c88
0000000000018c6c	b	0x18c78
0000000000018c70	ldr	x8, [x0, #0x40]
0000000000018c74	cbnz	x8, 0x18c88
0000000000018c78	ldrsb	w8, [x0, #0x8f]
0000000000018c7c	tbnz	w8, #0x1f, 0x18c90
0000000000018c80	and	x8, x8, #0xff
0000000000018c84	cbz	x8, 0x18c98
0000000000018c88	mov	w19, #0x1
0000000000018c8c	b	0x18cf8
0000000000018c90	ldr	x8, [x0, #0x80]
0000000000018c94	cbnz	x8, 0x18c88
0000000000018c98	ldrsb	w8, [x0, #0x37]
0000000000018c9c	tbnz	w8, #0x1f, 0x18cec
0000000000018ca0	and	x8, x8, #0xff
0000000000018ca4	cbz	x8, 0x18cf4
0000000000018ca8	mov	x20, sp
0000000000018cac	mov	x8, sp
0000000000018cb0	bl	__ZNK28cceMonomerTemplateAttachment21GetStaticCappingGroupEv
0000000000018cb4	ldr	x8, [sp, #0x30]
0000000000018cb8	cmp	x8, #0x0
0000000000018cbc	cset	w19, ne
0000000000018cc0	add	x0, x20, #0x38
0000000000018cc4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018cc8	ldrsb	w8, [sp, #0x2f]
0000000000018ccc	tbz	w8, #0x1f, 0x18cd8
0000000000018cd0	ldr	x0, [sp, #0x18]
0000000000018cd4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018cd8	ldrsb	w8, [sp, #0x17]
0000000000018cdc	tbz	w8, #0x1f, 0x18cf8
0000000000018ce0	ldr	x0, [sp]
0000000000018ce4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000018ce8	b	0x18cf8
0000000000018cec	ldr	x8, [x0, #0x28]
0000000000018cf0	cbnz	x8, 0x18ca8
0000000000018cf4	mov	w19, #0x0
0000000000018cf8	mov	x0, x19
0000000000018cfc	ldp	x29, x30, [sp, #0x50]
0000000000018d00	ldp	x20, x19, [sp, #0x40]
0000000000018d04	add	sp, sp, #0x60
0000000000018d08	ret
```

### `cceMonomerTemplateAttachment::GetStructureWithAttachmentPointsAsRGroups() const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment41GetStructureWithAttachmentPointsAsRGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
0000000000018638	sub	sp, sp, #0x60
000000000001863c	stp	x22, x21, [sp, #0x30]
0000000000018640	stp	x20, x19, [sp, #0x40]
0000000000018644	stp	x29, x30, [sp, #0x50]
0000000000018648	add	x29, sp, #0x50
000000000001864c	mov	x22, x0
0000000000018650	mov	x19, x8
0000000000018654	stp	xzr, xzr, [x8]
0000000000018658	bl	__ZNK28cceMonomerTemplateAttachment21UpdateCachedStructureEv
000000000001865c	add	x8, sp, #0x20
0000000000018660	add	x20, x8, #0x8
0000000000018664	ldp	x21, x8, [x22, #0x90]
0000000000018668	stp	x21, x8, [sp, #0x20]
000000000001866c	cbz	x8, 0x1867c
0000000000018670	add	x8, x8, #0x8
0000000000018674	mov	w9, #0x1
0000000000018678	ldadd	w9, w8, [x8]
000000000001867c	cbz	x21, 0x186bc
0000000000018680	mov	w0, #0x2b8
0000000000018684	bl	0x889298 ; symbol stub for: __Znwm
0000000000018688	mov	x22, x0
000000000001868c	mov	x1, x21
0000000000018690	bl	__ZN11CDXDocumentC1ERKS_
0000000000018694	mov	x0, x19
0000000000018698	mov	x1, x22
000000000001869c	bl	__ZN5boost10shared_ptrI11CDXDocumentE5resetIS1_EEvPT_
00000000000186a0	ldr	x0, [x19]
00000000000186a4	add	x8, sp, #0x8
00000000000186a8	bl	__Z40ConvertExternalConnectionPointsToRGroupsP11CDXDocument
00000000000186ac	ldr	x0, [sp, #0x8]
00000000000186b0	cbz	x0, 0x186bc
00000000000186b4	str	x0, [sp, #0x10]
00000000000186b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000186bc	mov	x0, x20
00000000000186c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000186c4	ldp	x29, x30, [sp, #0x50]
00000000000186c8	ldp	x20, x19, [sp, #0x40]
00000000000186cc	ldp	x22, x21, [sp, #0x30]
00000000000186d0	add	sp, sp, #0x60
00000000000186d4	ret
00000000000186d8	mov	x21, x0
00000000000186dc	mov	x0, x22
00000000000186e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000186e4	b	0x186f4
00000000000186e8	mov	x21, x0
00000000000186ec	b	0x186fc
00000000000186f0	mov	x21, x0
00000000000186f4	mov	x0, x20
00000000000186f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000186fc	add	x0, x19, #0x8
0000000000018700	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018704	mov	x0, x21
0000000000018708	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::DoesTemplateAttachmentHitQuery(boost::shared_ptr<ccAbasQuery>&)`

- **符号原名**：`__ZN28cceMonomerTemplateAttachment30DoesTemplateAttachmentHitQueryERN5boost10shared_ptrI11ccAbasQueryEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
0000000000018d0c	sub	sp, sp, #0x40
0000000000018d10	stp	x22, x21, [sp, #0x10]
0000000000018d14	stp	x20, x19, [sp, #0x20]
0000000000018d18	stp	x29, x30, [sp, #0x30]
0000000000018d1c	add	x29, sp, #0x30
0000000000018d20	ldr	x8, [x1]
0000000000018d24	cbz	x8, 0x18d88
0000000000018d28	mov	x19, x1
0000000000018d2c	mov	x21, x0
0000000000018d30	bl	__ZNK28cceMonomerTemplateAttachment21UpdateCachedStructureEv
0000000000018d34	mov	x8, sp
0000000000018d38	add	x0, x8, #0x8
0000000000018d3c	ldp	x20, x8, [x21, #0x90]
0000000000018d40	stp	x20, x8, [sp]
0000000000018d44	cbz	x8, 0x18d54
0000000000018d48	add	x8, x8, #0x8
0000000000018d4c	mov	w9, #0x1
0000000000018d50	ldadd	w9, w8, [x8]
0000000000018d54	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018d58	cbz	x20, 0x18d88
0000000000018d5c	mov	x0, x20
0000000000018d60	mov	x1, #0x0
0000000000018d64	bl	__ZN18cceMonomerTemplate23GetMoleculeForSearchingEPK11CDXDocumentPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
0000000000018d68	cbz	x0, 0x18d88
0000000000018d6c	mov	x1, x0
0000000000018d70	ldr	x0, [x19]
0000000000018d74	mov	w19, #0x1
0000000000018d78	mov	w2, #0x1
0000000000018d7c	mov	w3, #0x0
0000000000018d80	bl	__ZN11ccAbasQuery13TargetMatchesEPK20ccMoleculeOrReaction17TransferOwnershipb
0000000000018d84	tbnz	w0, #0x0, 0x18d8c
0000000000018d88	mov	w19, #0x0
0000000000018d8c	mov	x0, x19
0000000000018d90	ldp	x29, x30, [sp, #0x30]
0000000000018d94	ldp	x20, x19, [sp, #0x20]
0000000000018d98	ldp	x22, x21, [sp, #0x10]
0000000000018d9c	add	sp, sp, #0x40
0000000000018da0	ret
```

### `cceMonomerTemplateAttachment::GetCDXML() const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment8GetCDXMLEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
0000000000018204	sub	sp, sp, #0x40
0000000000018208	stp	x20, x19, [sp, #0x20]
000000000001820c	stp	x29, x30, [sp, #0x30]
0000000000018210	add	x29, sp, #0x30
0000000000018214	mov	x19, x0
0000000000018218	ldrsb	w8, [x0, #0x8f]
000000000001821c	tbnz	w8, #0x1f, 0x18228
0000000000018220	and	x8, x8, #0xff
0000000000018224	b	0x1822c
0000000000018228	ldr	x8, [x19, #0x80]
000000000001822c	add	x20, x19, #0x78
0000000000018230	cbnz	x8, 0x1826c
0000000000018234	mov	x0, x19
0000000000018238	bl	__ZNK28cceMonomerTemplateAttachment21UpdateCachedStructureEv
000000000001823c	ldr	x0, [x19, #0x90]
0000000000018240	cbz	x0, 0x1826c
0000000000018244	add	x8, sp, #0x8
0000000000018248	bl	__Z14GetCDXMLStringRK11CDXDocument
000000000001824c	ldrsb	w8, [x19, #0x8f]
0000000000018250	tbz	w8, #0x1f, 0x1825c
0000000000018254	ldr	x0, [x20]
0000000000018258	bl	0x889280 ; symbol stub for: __ZdlPv
000000000001825c	ldur	q0, [sp, #0x8]
0000000000018260	str	q0, [x20]
0000000000018264	ldr	x8, [sp, #0x18]
0000000000018268	str	x8, [x20, #0x10]
000000000001826c	mov	x0, x20
0000000000018270	ldp	x29, x30, [sp, #0x30]
0000000000018274	ldp	x20, x19, [sp, #0x20]
0000000000018278	add	sp, sp, #0x40
000000000001827c	ret
```

### `cceMonomerTemplateAttachment::~cceMonomerTemplateAttachment()`

- **符号原名**：`__ZN28cceMonomerTemplateAttachmentD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000003d1f8	stp	x20, x19, [sp, #-0x20]!
000000000003d1fc	stp	x29, x30, [sp, #0x10]
000000000003d200	add	x29, sp, #0x10
000000000003d204	mov	x19, x0
000000000003d208	add	x0, x0, #0x98
000000000003d20c	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d210	ldrsb	w8, [x19, #0x8f]
000000000003d214	tbz	w8, #0x1f, 0x3d220
000000000003d218	ldr	x0, [x19, #0x78]
000000000003d21c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d220	ldrsb	w8, [x19, #0x67]
000000000003d224	tbz	w8, #0x1f, 0x3d230
000000000003d228	ldr	x0, [x19, #0x50]
000000000003d22c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d230	ldrsb	w8, [x19, #0x4f]
000000000003d234	tbz	w8, #0x1f, 0x3d240
000000000003d238	ldr	x0, [x19, #0x38]
000000000003d23c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d240	ldrsb	w8, [x19, #0x37]
000000000003d244	tbz	w8, #0x1f, 0x3d250
000000000003d248	ldr	x0, [x19, #0x20]
000000000003d24c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d250	ldrsb	w8, [x19, #0x1f]
000000000003d254	tbz	w8, #0x1f, 0x3d260
000000000003d258	ldr	x0, [x19, #0x8]
000000000003d25c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d260	mov	x0, x19
000000000003d264	ldp	x29, x30, [sp, #0x10]
000000000003d268	ldp	x20, x19, [sp], #0x20
000000000003d26c	ret
```

### `cceMonomerTemplateAttachment::~cceMonomerTemplateAttachment()`

- **符号原名**：`__ZN28cceMonomerTemplateAttachmentD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000002ad81c	stp	x20, x19, [sp, #-0x20]!
00000000002ad820	stp	x29, x30, [sp, #0x10]
00000000002ad824	add	x29, sp, #0x10
00000000002ad828	mov	x19, x0
00000000002ad82c	add	x0, x0, #0x98
00000000002ad830	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ad834	ldrsb	w8, [x19, #0x8f]
00000000002ad838	tbz	w8, #0x1f, 0x2ad844
00000000002ad83c	ldr	x0, [x19, #0x78]
00000000002ad840	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad844	ldrsb	w8, [x19, #0x67]
00000000002ad848	tbz	w8, #0x1f, 0x2ad854
00000000002ad84c	ldr	x0, [x19, #0x50]
00000000002ad850	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad854	ldrsb	w8, [x19, #0x4f]
00000000002ad858	tbz	w8, #0x1f, 0x2ad864
00000000002ad85c	ldr	x0, [x19, #0x38]
00000000002ad860	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad864	ldrsb	w8, [x19, #0x37]
00000000002ad868	tbz	w8, #0x1f, 0x2ad874
00000000002ad86c	ldr	x0, [x19, #0x20]
00000000002ad870	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad874	ldrsb	w8, [x19, #0x1f]
00000000002ad878	tbz	w8, #0x1f, 0x2ad884
00000000002ad87c	ldr	x0, [x19, #0x8]
00000000002ad880	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad884	mov	x0, x19
00000000002ad888	ldp	x29, x30, [sp, #0x10]
00000000002ad88c	ldp	x20, x19, [sp], #0x20
00000000002ad890	ret
```

### `cceMonomerTemplateAttachment::GetCDXMLWithAttachmentPointsAsRGroups() const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment37GetCDXMLWithAttachmentPointsAsRGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000000185cc	sub	sp, sp, #0x30
00000000000185d0	stp	x20, x19, [sp, #0x10]
00000000000185d4	stp	x29, x30, [sp, #0x20]
00000000000185d8	add	x29, sp, #0x20
00000000000185dc	mov	x19, x8
00000000000185e0	mov	x8, sp
00000000000185e4	bl	__ZNK28cceMonomerTemplateAttachment41GetStructureWithAttachmentPointsAsRGroupsEv
00000000000185e8	ldr	x0, [sp]
00000000000185ec	cbz	x0, 0x185fc
00000000000185f0	mov	x8, x19
00000000000185f4	bl	__Z14GetCDXMLStringRK11CDXDocument
00000000000185f8	b	0x18604
00000000000185fc	stp	xzr, xzr, [x19]
0000000000018600	str	xzr, [x19, #0x10]
0000000000018604	mov	x8, sp
0000000000018608	add	x0, x8, #0x8
000000000001860c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018610	ldp	x29, x30, [sp, #0x20]
0000000000018614	ldp	x20, x19, [sp, #0x10]
0000000000018618	add	sp, sp, #0x30
000000000001861c	ret
0000000000018620	mov	x19, x0
0000000000018624	mov	x8, sp
0000000000018628	add	x0, x8, #0x8
000000000001862c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018630	mov	x0, x19
0000000000018634	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateAttachment::SetCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28cceMonomerTemplateAttachment8SetCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000001870c	sub	sp, sp, #0x30
0000000000018710	stp	x20, x19, [sp, #0x10]
0000000000018714	stp	x29, x30, [sp, #0x20]
0000000000018718	add	x29, sp, #0x20
000000000001871c	mov	x19, x0
0000000000018720	add	x0, x0, #0x78
0000000000018724	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000018728	ldrsb	w8, [x19, #0x4f]
000000000001872c	tbnz	w8, #0x1f, 0x1873c
0000000000018730	strb	wzr, [x19, #0x38]
0000000000018734	strb	wzr, [x19, #0x4f]
0000000000018738	b	0x18748
000000000001873c	ldr	x8, [x19, #0x38]
0000000000018740	strb	wzr, [x8]
0000000000018744	str	xzr, [x19, #0x40]
0000000000018748	ldp	x8, x9, [x19, #0x90]
000000000001874c	stp	xzr, xzr, [x19, #0x90]
0000000000018750	mov	x10, sp
0000000000018754	add	x0, x10, #0x8
0000000000018758	stp	x8, x9, [sp]
000000000001875c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000018760	strb	wzr, [x19, #0x68]
0000000000018764	ldp	x29, x30, [sp, #0x20]
0000000000018768	ldp	x20, x19, [sp, #0x10]
000000000001876c	add	sp, sp, #0x30
0000000000018770	ret
```

### `cceMonomerTemplateAttachment::SetStructure(boost::shared_ptr<CDXDocument const> const&)`

- **符号原名**：`__ZN28cceMonomerTemplateAttachment12SetStructureERKN5boost10shared_ptrIK11CDXDocumentEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000000187b0	stp	x20, x19, [sp, #-0x20]!
00000000000187b4	stp	x29, x30, [sp, #0x10]
00000000000187b8	add	x29, sp, #0x10
00000000000187bc	mov	x19, x0
00000000000187c0	add	x0, x0, #0x90
00000000000187c4	bl	__ZN5boost10shared_ptrIK11CDXDocumentEaSERKS3_
00000000000187c8	ldrsb	w8, [x19, #0x4f]
00000000000187cc	tbnz	w8, #0x1f, 0x187dc
00000000000187d0	strb	wzr, [x19, #0x38]
00000000000187d4	strb	wzr, [x19, #0x4f]
00000000000187d8	b	0x187e8
00000000000187dc	ldr	x8, [x19, #0x38]
00000000000187e0	strb	wzr, [x8]
00000000000187e4	str	xzr, [x19, #0x40]
00000000000187e8	ldrsb	w8, [x19, #0x8f]
00000000000187ec	tbnz	w8, #0x1f, 0x187fc
00000000000187f0	strb	wzr, [x19, #0x78]
00000000000187f4	strb	wzr, [x19, #0x8f]
00000000000187f8	b	0x18808
00000000000187fc	ldr	x8, [x19, #0x78]
0000000000018800	strb	wzr, [x8]
0000000000018804	str	xzr, [x19, #0x80]
0000000000018808	strb	wzr, [x19, #0x68]
000000000001880c	ldp	x29, x30, [sp, #0x10]
0000000000018810	ldp	x20, x19, [sp], #0x20
0000000000018814	ret
```

### `cceMonomerTemplateAttachment::GetStructure() const`

- **符号原名**：`__ZNK28cceMonomerTemplateAttachment12GetStructureEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000018774	stp	x20, x19, [sp, #-0x20]!
0000000000018778	stp	x29, x30, [sp, #0x10]
000000000001877c	add	x29, sp, #0x10
0000000000018780	mov	x19, x0
0000000000018784	mov	x20, x8
0000000000018788	bl	__ZNK28cceMonomerTemplateAttachment21UpdateCachedStructureEv
000000000001878c	ldp	x9, x8, [x19, #0x90]
0000000000018790	stp	x9, x8, [x20]
0000000000018794	cbz	x8, 0x187a4
0000000000018798	add	x8, x8, #0x8
000000000001879c	mov	w9, #0x1
00000000000187a0	ldadd	w9, w8, [x8]
00000000000187a4	ldp	x29, x30, [sp, #0x10]
00000000000187a8	ldp	x20, x19, [sp], #0x20
00000000000187ac	ret
```

### `cceMonomerTemplateAttachment::SetCapGroupName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28cceMonomerTemplateAttachment15SetCapGroupNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000000181d8	stp	x20, x19, [sp, #-0x20]!
00000000000181dc	stp	x29, x30, [sp, #0x10]
00000000000181e0	add	x29, sp, #0x10
00000000000181e4	mov	x19, x0
00000000000181e8	add	x0, x0, #0x20
00000000000181ec	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000181f0	mov	w8, #0x1
00000000000181f4	strb	w8, [x19, #0x68]
00000000000181f8	ldp	x29, x30, [sp, #0x10]
00000000000181fc	ldp	x20, x19, [sp], #0x20
0000000000018200	ret
```

### `cceMonomerTemplateAttachment::cceMonomerTemplateAttachment()`

- **符号原名**：`__ZN28cceMonomerTemplateAttachmentC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000017324	str	xzr, [x0, #0x60]
0000000000017328	movi.2d	v0, #0000000000000000
000000000001732c	stp	q0, q0, [x0, #0x40]
0000000000017330	stp	q0, q0, [x0, #0x20]
0000000000017334	stp	q0, q0, [x0]
0000000000017338	mov	w8, #0x1
000000000001733c	strb	w8, [x0, #0x68]
0000000000017340	stp	q0, q0, [x0, #0x70]
0000000000017344	str	q0, [x0, #0x90]
0000000000017348	ret
```

### `cceMonomerTemplateAttachment::cceMonomerTemplateAttachment()`

- **符号原名**：`__ZN28cceMonomerTemplateAttachmentC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000001734c	str	xzr, [x0, #0x60]
0000000000017350	movi.2d	v0, #0000000000000000
0000000000017354	stp	q0, q0, [x0, #0x40]
0000000000017358	stp	q0, q0, [x0, #0x20]
000000000001735c	stp	q0, q0, [x0]
0000000000017360	mov	w8, #0x1
0000000000017364	strb	w8, [x0, #0x68]
0000000000017368	stp	q0, q0, [x0, #0x70]
000000000001736c	str	q0, [x0, #0x90]
0000000000017370	ret
```


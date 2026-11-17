# 类反汇编规范：`cceBioMolecule`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceBioMolecule::TryGetConnection(cceNode const*, cceNode const*, cceConnection*&)` | 68 | Complex |
| `cceBioMolecule::TryGetConnection(cceNode const*, cceNode const*, cceConnection const*&) const` | 68 | Complex |
| `cceBioMolecule::RemoveConnection(cceNode const*, cceNode const*)` | 67 | Complex |
| `cceBioMolecule::FindNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long)` | 91 | Complex |
| `cceBioMolecule::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 159 | Complex |
| `cceBioMolecule::GenerateHELMStringForSequences(std::__1::function<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> (cceGroup const*)> const&) const` | 169 | Complex |
| `cceBioMolecule::GenerateFASTAString() const` | 95 | Complex |
| `cceBioMolecule::GenerateHELMStringForConnections() const` | 101 | Complex |
| `cceBioMolecule::GenerateHELMStringForAnnotations() const` | 241 | Complex |
| `cceBioMolecule::GenerateHELMString() const` | 147 | Complex |
| `cceBioMolecule::GenerateComplementaryHELMString() const` | 131 | Complex |
| `cceBioMolecule::ThrowIfNotValidForComplement() const` | 102 | Complex |
| `cceBioMolecule::ValidateInlineRGroups() const` | 124 | Complex |
| `cceBioMolecule::PostParseValidation() const` | 1 | Trivial/Inline |
| `cceBioMolecule::~cceBioMolecule()` | 1 | Trivial/Inline |
| `cceBioMolecule::~cceBioMolecule()` | 5 | Medium |
| `cceBioMolecule::GetType() const` | 2 | Trivial/Inline |
| `cceBioMolecule::GetTypePlusBases() const` | 3 | Trivial/Inline |
| `cceBioMolecule::~cceBioMolecule()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceBioMolecule::GenerateHELMStringForAnnotations() const`

- **符号原名**：`__ZNK14cceBioMolecule32GenerateHELMStringForAnnotationsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：241 行

```asm
00000000003b4c58	sub	sp, sp, #0x1c0
00000000003b4c5c	stp	x28, x27, [sp, #0x160]
00000000003b4c60	stp	x26, x25, [sp, #0x170]
00000000003b4c64	stp	x24, x23, [sp, #0x180]
00000000003b4c68	stp	x22, x21, [sp, #0x190]
00000000003b4c6c	stp	x20, x19, [sp, #0x1a0]
00000000003b4c70	stp	x29, x30, [sp, #0x1b0]
00000000003b4c74	add	x29, sp, #0x1b0
00000000003b4c78	mov	x21, x0
00000000003b4c7c	mov	x19, x8
00000000003b4c80	stp	xzr, xzr, [x29, #-0x78]
00000000003b4c84	stur	xzr, [x29, #-0x68]
00000000003b4c88	mov	w0, #0x20
00000000003b4c8c	bl	0x889298 ; symbol stub for: __Znwm
00000000003b4c90	mov	x20, x0
00000000003b4c94	mov	w0, #0x60
00000000003b4c98	bl	0x889298 ; symbol stub for: __Znwm
00000000003b4c9c	str	x0, [x20, #0x8]
00000000003b4ca0	mov	x8, x0
00000000003b4ca4	str	xzr, [x8, #0x38]!
00000000003b4ca8	stp	x8, x8, [x0, #0x40]
00000000003b4cac	add	x8, x0, #0x50
00000000003b4cb0	stp	x8, x8, [x0, #0x50]
00000000003b4cb4	str	xzr, [x20, #0x18]
00000000003b4cb8	stur	x20, [x29, #-0x60]
00000000003b4cbc	ldr	x25, [x21, #0xa0]
00000000003b4cc0	add	x24, x21, #0xa8
00000000003b4cc4	cmp	x25, x24
00000000003b4cc8	b.eq	0x3b4eb8
00000000003b4ccc	adrp	x20, 1546 ; 0x9be000
00000000003b4cd0	add	x20, x20, #0xd60
00000000003b4cd4	adrp	x21, 1548 ; 0x9c0000
00000000003b4cd8	add	x21, x21, #0xf78
00000000003b4cdc	mov	x26, sp
00000000003b4ce0	mov	w27, #0x2e
00000000003b4ce4	ldr	x0, [x25, #0x38]
00000000003b4ce8	cbz	x0, 0x3b4e7c
00000000003b4cec	mov	x1, x20
00000000003b4cf0	mov	x2, x21
00000000003b4cf4	mov	x3, #0x0
00000000003b4cf8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b4cfc	cbz	x0, 0x3b4e7c
00000000003b4d00	mov	x22, x0
00000000003b4d04	ldr	x8, [x0]
00000000003b4d08	ldr	x8, [x8, #0x78]
00000000003b4d0c	blr	x8
00000000003b4d10	ldr	x8, [x0, #0x10]
00000000003b4d14	cbz	x8, 0x3b4e7c
00000000003b4d18	stp	xzr, xzr, [x29, #-0x98]
00000000003b4d1c	stur	xzr, [x29, #-0x88]
00000000003b4d20	mov	w0, #0x20
00000000003b4d24	bl	0x889298 ; symbol stub for: __Znwm
00000000003b4d28	mov	x23, x0
00000000003b4d2c	mov	w0, #0x60
00000000003b4d30	bl	0x889298 ; symbol stub for: __Znwm
00000000003b4d34	str	x0, [x23, #0x8]
00000000003b4d38	mov	x8, x0
00000000003b4d3c	str	xzr, [x8, #0x38]!
00000000003b4d40	stp	x8, x8, [x0, #0x40]
00000000003b4d44	add	x8, x0, #0x50
00000000003b4d48	stp	x8, x8, [x0, #0x50]
00000000003b4d4c	str	xzr, [x23, #0x18]
00000000003b4d50	stur	x23, [x29, #-0x80]
00000000003b4d54	ldr	x8, [x22]
00000000003b4d58	ldr	x8, [x8, #0x78]
00000000003b4d5c	mov	x0, x22
00000000003b4d60	blr	x8
00000000003b4d64	mov	x23, x0
00000000003b4d68	ldr	x28, [x23], #0x8
00000000003b4d6c	cmp	x28, x23
00000000003b4d70	b.eq	0x3b4e10
00000000003b4d74	ldrsb	w8, [x28, #0x37]
00000000003b4d78	tbnz	w8, #0x1f, 0x3b4d94
00000000003b4d7c	add	x8, x28, #0x20
00000000003b4d80	ldr	q0, [x8]
00000000003b4d84	str	q0, [sp]
00000000003b4d88	ldr	x8, [x8, #0x10]
00000000003b4d8c	str	x8, [sp, #0x10]
00000000003b4d90	b	0x3b4da0
00000000003b4d94	ldp	x1, x2, [x28, #0x20]
00000000003b4d98	mov	x0, sp
00000000003b4d9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003b4da0	strb	w27, [sp, #0x18]
00000000003b4da4	ldrsb	w8, [sp, #0x17]
00000000003b4da8	ldr	x9, [sp]
00000000003b4dac	cmp	w8, #0x0
00000000003b4db0	csel	x8, x9, x26, lt
00000000003b4db4	str	x8, [sp, #0x20]
00000000003b4db8	add	x2, x28, #0x38
00000000003b4dbc	sub	x0, x29, #0x98
00000000003b4dc0	mov	x1, sp
00000000003b4dc4	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE3putIS8_NS0_13id_translatorIS8_EEEERSB_RKNS0_11string_pathIS8_SE_EERKT_T0_
00000000003b4dc8	ldrsb	w8, [sp, #0x17]
00000000003b4dcc	tbz	w8, #0x1f, 0x3b4dd8
00000000003b4dd0	ldr	x0, [sp]
00000000003b4dd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4dd8	ldr	x9, [x28, #0x8]
00000000003b4ddc	cbz	x9, 0x3b4df0
00000000003b4de0	mov	x8, x9
00000000003b4de4	ldr	x9, [x9]
00000000003b4de8	cbnz	x9, 0x3b4de0
00000000003b4dec	b	0x3b4e04
00000000003b4df0	ldr	x8, [x28, #0x10]
00000000003b4df4	ldr	x9, [x8]
00000000003b4df8	cmp	x9, x28
00000000003b4dfc	mov	x28, x8
00000000003b4e00	b.ne	0x3b4df0
00000000003b4e04	mov	x28, x8
00000000003b4e08	cmp	x8, x23
00000000003b4e0c	b.ne	0x3b4d74
00000000003b4e10	ldrsb	w8, [x22, #0x1f]
00000000003b4e14	tbnz	w8, #0x1f, 0x3b4e30
00000000003b4e18	add	x8, x22, #0x8
00000000003b4e1c	ldr	q0, [x8]
00000000003b4e20	ldr	x8, [x8, #0x10]
00000000003b4e24	str	x8, [sp, #0x10]
00000000003b4e28	str	q0, [sp]
00000000003b4e2c	b	0x3b4e3c
00000000003b4e30	ldp	x1, x2, [x22, #0x8]
00000000003b4e34	mov	x0, sp
00000000003b4e38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003b4e3c	strb	w27, [sp, #0x18]
00000000003b4e40	ldrsb	w8, [sp, #0x17]
00000000003b4e44	ldr	x9, [sp]
00000000003b4e48	cmp	w8, #0x0
00000000003b4e4c	csel	x8, x9, x26, lt
00000000003b4e50	str	x8, [sp, #0x20]
00000000003b4e54	sub	x0, x29, #0x78
00000000003b4e58	mov	x1, sp
00000000003b4e5c	sub	x2, x29, #0x98
00000000003b4e60	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE9put_childERKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEERKSB_
00000000003b4e64	ldrsb	w8, [sp, #0x17]
00000000003b4e68	tbz	w8, #0x1f, 0x3b4e74
00000000003b4e6c	ldr	x0, [sp]
00000000003b4e70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4e74	sub	x0, x29, #0x98
00000000003b4e78	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEED2Ev
00000000003b4e7c	ldr	x9, [x25, #0x8]
00000000003b4e80	cbz	x9, 0x3b4e94
00000000003b4e84	mov	x8, x9
00000000003b4e88	ldr	x9, [x9]
00000000003b4e8c	cbnz	x9, 0x3b4e84
00000000003b4e90	b	0x3b4ea8
00000000003b4e94	ldr	x8, [x25, #0x10]
00000000003b4e98	ldr	x9, [x8]
00000000003b4e9c	cmp	x9, x25
00000000003b4ea0	mov	x25, x8
00000000003b4ea4	b.ne	0x3b4e94
00000000003b4ea8	mov	x25, x8
00000000003b4eac	cmp	x8, x24
00000000003b4eb0	b.ne	0x3b4ce4
00000000003b4eb4	ldur	x20, [x29, #-0x60]
00000000003b4eb8	ldr	x8, [x20, #0x18]
00000000003b4ebc	cbz	x8, 0x3b4f50
00000000003b4ec0	mov	x20, sp
00000000003b4ec4	mov	x0, sp
00000000003b4ec8	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003b4ecc	add	x0, x20, #0x10
00000000003b4ed0	sub	x1, x29, #0x78
00000000003b4ed4	mov	w2, #0x0
00000000003b4ed8	bl	__ZN5boost13property_tree11json_parser10write_jsonINS0_11basic_ptreeINSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESA_NS4_4lessISA_EEEEEEvRNS4_13basic_ostreamINT_8key_type10value_typeENS6_ISG_EEEERKSF_b
00000000003b4edc	mov	x21, sp
00000000003b4ee0	add	x20, x21, #0x18
00000000003b4ee4	mov	x8, x19
00000000003b4ee8	mov	x0, x20
00000000003b4eec	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003b4ef0	adrp	x19, 1572 ; 0x9d8000
00000000003b4ef4	add	x19, x19, #0x860
00000000003b4ef8	ldr	x8, [x19]
00000000003b4efc	str	x8, [sp]
00000000003b4f00	ldur	x8, [x8, #-0x18]
00000000003b4f04	ldp	x9, x10, [x19, #0x40]
00000000003b4f08	str	x9, [x21, x8]
00000000003b4f0c	adrp	x8, 1572 ; 0x9d8000
00000000003b4f10	add	x8, x8, #0x750
00000000003b4f14	add	x8, x8, #0x10
00000000003b4f18	stp	x10, x8, [sp, #0x10]
00000000003b4f1c	ldrsb	w8, [sp, #0x6f]
00000000003b4f20	tbz	w8, #0x1f, 0x3b4f2c
00000000003b4f24	ldr	x0, [sp, #0x58]
00000000003b4f28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4f2c	mov	x0, x20
00000000003b4f30	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003b4f34	add	x1, x19, #0x8
00000000003b4f38	mov	x19, sp
00000000003b4f3c	mov	x0, sp
00000000003b4f40	bl	0x88901c ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000003b4f44	add	x0, x19, #0x80
00000000003b4f48	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003b4f4c	b	0x3b4f60
00000000003b4f50	adrp	x1, 1377 ; 0x915000
00000000003b4f54	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003b4f58	mov	x0, x19
00000000003b4f5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b4f60	sub	x0, x29, #0x78
00000000003b4f64	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEED2Ev
00000000003b4f68	ldp	x29, x30, [sp, #0x1b0]
00000000003b4f6c	ldp	x20, x19, [sp, #0x1a0]
00000000003b4f70	ldp	x22, x21, [sp, #0x190]
00000000003b4f74	ldp	x24, x23, [sp, #0x180]
00000000003b4f78	ldp	x26, x25, [sp, #0x170]
00000000003b4f7c	ldp	x28, x27, [sp, #0x160]
00000000003b4f80	add	sp, sp, #0x1c0
00000000003b4f84	ret
00000000003b4f88	b	0x3b4fe0
00000000003b4f8c	b	0x3b4fe0
00000000003b4f90	mov	x19, x0
00000000003b4f94	mov	x0, x20
00000000003b4f98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4f9c	b	0x3b5014
00000000003b4fa0	mov	x19, x0
00000000003b4fa4	mov	x0, sp
00000000003b4fa8	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003b4fac	b	0x3b500c
00000000003b4fb0	b	0x3b4fe8
00000000003b4fb4	b	0x3b4ff0
00000000003b4fb8	b	0x3b4fe8
00000000003b4fbc	mov	x19, x0
00000000003b4fc0	mov	x0, x23
00000000003b4fc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4fc8	ldursb	w8, [x29, #-0x81]
00000000003b4fcc	tbz	w8, #0x1f, 0x3b500c
00000000003b4fd0	ldur	x0, [x29, #-0x98]
00000000003b4fd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4fd8	b	0x3b500c
00000000003b4fdc	b	0x3b4fe0
00000000003b4fe0	mov	x19, x0
00000000003b4fe4	b	0x3b500c
00000000003b4fe8	mov	x19, x0
00000000003b4fec	b	0x3b5004
00000000003b4ff0	mov	x19, x0
00000000003b4ff4	ldrsb	w8, [sp, #0x17]
00000000003b4ff8	tbz	w8, #0x1f, 0x3b5004
00000000003b4ffc	ldr	x0, [sp]
00000000003b5000	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b5004	sub	x0, x29, #0x98
00000000003b5008	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEED2Ev
00000000003b500c	sub	x0, x29, #0x78
00000000003b5010	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEED2Ev
00000000003b5014	mov	x0, x19
00000000003b5018	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::GenerateHELMStringForSequences(std::__1::function<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> (cceGroup const*)> const&) const`

- **符号原名**：`__ZNK14cceBioMolecule30GenerateHELMStringForSequencesERKNSt3__18functionIFNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK8cceGroupEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：169 行

```asm
00000000003b46a4	sub	sp, sp, #0x1c0
00000000003b46a8	stp	x28, x27, [sp, #0x160]
00000000003b46ac	stp	x26, x25, [sp, #0x170]
00000000003b46b0	stp	x24, x23, [sp, #0x180]
00000000003b46b4	stp	x22, x21, [sp, #0x190]
00000000003b46b8	stp	x20, x19, [sp, #0x1a0]
00000000003b46bc	stp	x29, x30, [sp, #0x1b0]
00000000003b46c0	add	x29, sp, #0x1b0
00000000003b46c4	mov	x21, x1
00000000003b46c8	mov	x22, x0
00000000003b46cc	str	x8, [sp, #0x8]
00000000003b46d0	add	x0, sp, #0x48
00000000003b46d4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003b46d8	mov	w0, #0x10
00000000003b46dc	bl	0x889298 ; symbol stub for: __Znwm
00000000003b46e0	mov	x19, x0
00000000003b46e4	add	x8, x22, #0x98
00000000003b46e8	ldr	x9, [x22, #0xa0]
00000000003b46ec	stp	x8, x9, [x0]
00000000003b46f0	stp	xzr, xzr, [sp, #0x30]
00000000003b46f4	str	xzr, [sp, #0x40]
00000000003b46f8	mov	w20, #0x1
00000000003b46fc	adrp	x22, 1387 ; 0x91f000
00000000003b4700	add	x22, x22, #0xa76 ; literal pool for: "{"
00000000003b4704	add	x27, sp, #0x10
00000000003b4708	adrp	x23, 1387 ; 0x91f000
00000000003b470c	add	x23, x23, #0xa78 ; literal pool for: "}"
00000000003b4710	adrp	x28, 1596 ; 0x9f0000
00000000003b4714	add	x28, x28, #0x80
00000000003b4718	adrp	x24, 1546 ; 0x9be000
00000000003b471c	add	x24, x24, #0xd60
00000000003b4720	adrp	x25, 1548 ; 0x9c0000
00000000003b4724	add	x25, x25, #0xf78
00000000003b4728	ldp	x8, x9, [x19]
00000000003b472c	add	x8, x8, #0x10
00000000003b4730	cmp	x9, x8
00000000003b4734	b.eq	0x3b483c
00000000003b4738	add	x1, sp, #0x30
00000000003b473c	add	x2, sp, #0x28
00000000003b4740	mov	x0, x19
00000000003b4744	bl	__ZN44cceOwnerRandomAccessContainerConstEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE7cceNodeE4NextERS6_RPKS7_
00000000003b4748	ldr	x0, [sp, #0x28]
00000000003b474c	cbz	x0, 0x3b476c
00000000003b4750	mov	x1, x24
00000000003b4754	mov	x2, x25
00000000003b4758	mov	x3, #0x0
00000000003b475c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b4760	mov	x26, x0
00000000003b4764	tbz	w20, #0x0, 0x3b4774
00000000003b4768	b	0x3b4794
00000000003b476c	mov	x26, #0x0
00000000003b4770	tbnz	w20, #0x0, 0x3b4794
00000000003b4774	ldrb	w8, [x28, #0x17]
00000000003b4778	sxtb	w9, w8
00000000003b477c	ldp	x10, x11, [x28]
00000000003b4780	cmp	w9, #0x0
00000000003b4784	csel	x1, x10, x28, lt
00000000003b4788	csel	x2, x11, x8, lt
00000000003b478c	add	x0, sp, #0x48
00000000003b4790	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b4794	mov	x8, x26
00000000003b4798	ldr	x9, [x8, #0x8]!
00000000003b479c	ldrb	w10, [x8, #0x17]
00000000003b47a0	sxtb	w11, w10
00000000003b47a4	ldr	x12, [x8, #0x8]
00000000003b47a8	cmp	w11, #0x0
00000000003b47ac	csel	x1, x9, x8, lt
00000000003b47b0	csel	x2, x12, x10, lt
00000000003b47b4	add	x0, sp, #0x48
00000000003b47b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b47bc	mov	x1, x22
00000000003b47c0	mov	w2, #0x1
00000000003b47c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b47c8	stur	x26, [x29, #-0x60]
00000000003b47cc	ldr	x0, [x21, #0x18]
00000000003b47d0	cbz	x0, 0x3b48e4
00000000003b47d4	ldr	x8, [x0]
00000000003b47d8	ldr	x9, [x8, #0x30]
00000000003b47dc	add	x8, sp, #0x10
00000000003b47e0	sub	x1, x29, #0x60
00000000003b47e4	blr	x9
00000000003b47e8	ldrb	w8, [sp, #0x27]
00000000003b47ec	sxtb	w9, w8
00000000003b47f0	ldp	x10, x11, [sp, #0x10]
00000000003b47f4	cmp	w9, #0x0
00000000003b47f8	csel	x1, x10, x27, lt
00000000003b47fc	csel	x2, x11, x8, lt
00000000003b4800	add	x0, sp, #0x48
00000000003b4804	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b4808	ldrsb	w8, [sp, #0x27]
00000000003b480c	tbz	w8, #0x1f, 0x3b4818
00000000003b4810	ldr	x0, [sp, #0x10]
00000000003b4814	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4818	add	x0, sp, #0x48
00000000003b481c	mov	x1, x23
00000000003b4820	mov	w2, #0x1
00000000003b4824	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b4828	add	x1, sp, #0x48
00000000003b482c	mov	x0, x26
00000000003b4830	bl	__ZNK7cceNode24GenerateInlineAnnotationERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003b4834	mov	w20, #0x0
00000000003b4838	b	0x3b4728
00000000003b483c	add	x8, sp, #0x48
00000000003b4840	add	x21, x8, #0x8
00000000003b4844	ldr	x8, [sp, #0x8]
00000000003b4848	mov	x0, x21
00000000003b484c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003b4850	ldrsb	w8, [sp, #0x47]
00000000003b4854	tbz	w8, #0x1f, 0x3b4860
00000000003b4858	ldr	x0, [sp, #0x30]
00000000003b485c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4860	mov	x0, x19
00000000003b4864	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4868	adrp	x19, 1572 ; 0x9d8000
00000000003b486c	add	x19, x19, #0x6c8
00000000003b4870	ldr	x8, [x19]
00000000003b4874	str	x8, [sp, #0x48]
00000000003b4878	ldr	x9, [x19, #0x18]
00000000003b487c	ldur	x8, [x8, #-0x18]
00000000003b4880	add	x20, sp, #0x48
00000000003b4884	str	x9, [x20, x8]
00000000003b4888	adrp	x8, 1572 ; 0x9d8000
00000000003b488c	add	x8, x8, #0x750
00000000003b4890	add	x8, x8, #0x10
00000000003b4894	str	x8, [sp, #0x50]
00000000003b4898	ldrsb	w8, [sp, #0xa7]
00000000003b489c	tbz	w8, #0x1f, 0x3b48a8
00000000003b48a0	ldr	x0, [sp, #0x90]
00000000003b48a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b48a8	mov	x0, x21
00000000003b48ac	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003b48b0	add	x1, x19, #0x8
00000000003b48b4	add	x0, sp, #0x48
00000000003b48b8	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003b48bc	add	x0, x20, #0x70
00000000003b48c0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003b48c4	ldp	x29, x30, [sp, #0x1b0]
00000000003b48c8	ldp	x20, x19, [sp, #0x1a0]
00000000003b48cc	ldp	x22, x21, [sp, #0x190]
00000000003b48d0	ldp	x24, x23, [sp, #0x180]
00000000003b48d4	ldp	x26, x25, [sp, #0x170]
00000000003b48d8	ldp	x28, x27, [sp, #0x160]
00000000003b48dc	add	sp, sp, #0x1c0
00000000003b48e0	ret
00000000003b48e4	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
00000000003b48e8	brk	#0x1
00000000003b48ec	b	0x3b491c
00000000003b48f0	mov	x20, x0
00000000003b48f4	b	0x3b4938
00000000003b48f8	b	0x3b491c
00000000003b48fc	b	0x3b491c
00000000003b4900	b	0x3b491c
00000000003b4904	mov	x20, x0
00000000003b4908	ldrsb	w8, [sp, #0x27]
00000000003b490c	tbz	w8, #0x1f, 0x3b4920
00000000003b4910	ldr	x0, [sp, #0x10]
00000000003b4914	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4918	b	0x3b4920
00000000003b491c	mov	x20, x0
00000000003b4920	ldrsb	w8, [sp, #0x47]
00000000003b4924	tbz	w8, #0x1f, 0x3b4930
00000000003b4928	ldr	x0, [sp, #0x30]
00000000003b492c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4930	mov	x0, x19
00000000003b4934	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4938	add	x0, sp, #0x48
00000000003b493c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003b4940	mov	x0, x20
00000000003b4944	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK14cceBioMolecule4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：159 行

```asm
00000000003b4338	sub	sp, sp, #0xa0
00000000003b433c	stp	x24, x23, [sp, #0x60]
00000000003b4340	stp	x22, x21, [sp, #0x70]
00000000003b4344	stp	x20, x19, [sp, #0x80]
00000000003b4348	stp	x29, x30, [sp, #0x90]
00000000003b434c	add	x29, sp, #0x90
00000000003b4350	mov	x22, x3
00000000003b4354	mov	x19, x2
00000000003b4358	mov	x21, x1
00000000003b435c	mov	x20, x0
00000000003b4360	stp	xzr, xzr, [sp, #0x48]
00000000003b4364	str	xzr, [sp, #0x58]
00000000003b4368	add	x23, sp, #0x30
00000000003b436c	add	x0, sp, #0x30
00000000003b4370	mov	w2, #0x20
00000000003b4374	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000003b4378	ldrb	w8, [sp, #0x47]
00000000003b437c	sxtb	w9, w8
00000000003b4380	ldp	x10, x11, [sp, #0x30]
00000000003b4384	cmp	w9, #0x0
00000000003b4388	csel	x1, x10, x23, lt
00000000003b438c	csel	x2, x11, x8, lt
00000000003b4390	mov	x0, x19
00000000003b4394	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b4398	adrp	x1, 1396 ; 0x928000
00000000003b439c	add	x1, x1, #0x18e ; literal pool for: "BioMolecule: "
00000000003b43a0	mov	w2, #0xd
00000000003b43a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b43a8	mov	x8, x20
00000000003b43ac	ldr	x9, [x8, #0x8]!
00000000003b43b0	ldrb	w10, [x8, #0x17]
00000000003b43b4	sxtb	w11, w10
00000000003b43b8	ldr	x12, [x8, #0x8]
00000000003b43bc	cmp	w11, #0x0
00000000003b43c0	csel	x1, x9, x8, lt
00000000003b43c4	csel	x2, x12, x10, lt
00000000003b43c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b43cc	tbz	w22, #0x0, 0x3b4408
00000000003b43d0	ldrsb	w8, [sp, #0x47]
00000000003b43d4	tbz	w8, #0x1f, 0x3b43e0
00000000003b43d8	ldr	x0, [sp, #0x30]
00000000003b43dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b43e0	ldrsb	w8, [sp, #0x5f]
00000000003b43e4	tbz	w8, #0x1f, 0x3b43f0
00000000003b43e8	ldr	x0, [sp, #0x48]
00000000003b43ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b43f0	ldp	x29, x30, [sp, #0x90]
00000000003b43f4	ldp	x20, x19, [sp, #0x80]
00000000003b43f8	ldp	x22, x21, [sp, #0x70]
00000000003b43fc	ldp	x24, x23, [sp, #0x60]
00000000003b4400	add	sp, sp, #0xa0
00000000003b4404	ret
00000000003b4408	ldrb	w8, [sp, #0x47]
00000000003b440c	sxtb	w9, w8
00000000003b4410	ldp	x10, x11, [sp, #0x30]
00000000003b4414	cmp	w9, #0x0
00000000003b4418	add	x9, sp, #0x30
00000000003b441c	csel	x1, x10, x9, lt
00000000003b4420	csel	x2, x11, x8, lt
00000000003b4424	mov	x0, x19
00000000003b4428	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b442c	adrp	x1, 1380 ; 0x918000
00000000003b4430	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000003b4434	mov	w2, #0x1
00000000003b4438	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b443c	add	x8, x20, #0x98
00000000003b4440	ldr	x9, [x20, #0xa0]
00000000003b4444	stp	x8, x9, [sp, #0x20]
00000000003b4448	ldrb	w8, [sp, #0x47]
00000000003b444c	sxtb	w9, w8
00000000003b4450	ldp	x10, x11, [sp, #0x30]
00000000003b4454	cmp	w9, #0x0
00000000003b4458	add	x9, sp, #0x30
00000000003b445c	csel	x1, x10, x9, lt
00000000003b4460	csel	x2, x11, x8, lt
00000000003b4464	mov	x0, x19
00000000003b4468	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b446c	adrp	x1, 1396 ; 0x928000
00000000003b4470	add	x1, x1, #0x19c ; literal pool for: "Groups on BioMolecule: "
00000000003b4474	mov	w2, #0x17
00000000003b4478	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b447c	adrp	x1, 1380 ; 0x918000
00000000003b4480	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000003b4484	mov	w2, #0x1
00000000003b4488	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b448c	add	x21, x21, #0x3
00000000003b4490	adrp	x22, 1520 ; 0x9a4000
00000000003b4494	ldr	x22, [x22, #0x750] ; literal pool symbol address: __ZNSt3__14coutE
00000000003b4498	ldp	x8, x9, [sp, #0x20]
00000000003b449c	add	x8, x8, #0x10
00000000003b44a0	cmp	x9, x8
00000000003b44a4	b.eq	0x3b44d8
00000000003b44a8	add	x0, sp, #0x20
00000000003b44ac	add	x1, sp, #0x48
00000000003b44b0	add	x2, sp, #0x18
00000000003b44b4	bl	__ZN39cceOwnerRandomAccessContainerEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE7cceNodeE4NextERS6_RPS7_
00000000003b44b8	ldr	x0, [sp, #0x18]
00000000003b44bc	ldr	x8, [x0]
00000000003b44c0	ldr	x8, [x8, #0x20]
00000000003b44c4	mov	x1, x21
00000000003b44c8	mov	x2, x22
00000000003b44cc	mov	w3, #0x0
00000000003b44d0	blr	x8
00000000003b44d4	b	0x3b4498
00000000003b44d8	add	x8, x20, #0xb8
00000000003b44dc	ldr	x9, [x20, #0xc0]
00000000003b44e0	stp	x8, x9, [sp, #0x8]
00000000003b44e4	ldrb	w8, [sp, #0x47]
00000000003b44e8	sxtb	w9, w8
00000000003b44ec	ldp	x10, x11, [sp, #0x30]
00000000003b44f0	cmp	w9, #0x0
00000000003b44f4	add	x9, sp, #0x30
00000000003b44f8	csel	x1, x10, x9, lt
00000000003b44fc	csel	x2, x11, x8, lt
00000000003b4500	mov	x0, x19
00000000003b4504	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b4508	adrp	x1, 1396 ; 0x928000
00000000003b450c	add	x1, x1, #0x1b4 ; literal pool for: "Connections on BioMolecule: "
00000000003b4510	mov	w2, #0x1c
00000000003b4514	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b4518	adrp	x1, 1380 ; 0x918000
00000000003b451c	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000003b4520	mov	w2, #0x1
00000000003b4524	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b4528	adrp	x19, 1520 ; 0x9a4000
00000000003b452c	ldr	x19, [x19, #0x750] ; literal pool symbol address: __ZNSt3__14coutE
00000000003b4530	ldp	x8, x9, [sp, #0x8]
00000000003b4534	add	x8, x8, #0x10
00000000003b4538	cmp	x9, x8
00000000003b453c	b.eq	0x3b43d0
00000000003b4540	add	x0, sp, #0x8
00000000003b4544	add	x1, sp, #0x48
00000000003b4548	mov	x2, sp
00000000003b454c	bl	__ZN39cceOwnerRandomAccessContainerEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE13cceConnectionE4NextERS6_RPS7_
00000000003b4550	ldr	x0, [sp]
00000000003b4554	ldr	x8, [x0]
00000000003b4558	ldr	x8, [x8, #0x20]
00000000003b455c	mov	x1, x21
00000000003b4560	mov	x2, x19
00000000003b4564	mov	w3, #0x0
00000000003b4568	blr	x8
00000000003b456c	b	0x3b4530
00000000003b4570	mov	x19, x0
00000000003b4574	b	0x3b459c
00000000003b4578	b	0x3b4588
00000000003b457c	b	0x3b4588
00000000003b4580	b	0x3b4588
00000000003b4584	b	0x3b4588
00000000003b4588	mov	x19, x0
00000000003b458c	ldrsb	w8, [sp, #0x47]
00000000003b4590	tbz	w8, #0x1f, 0x3b459c
00000000003b4594	ldr	x0, [sp, #0x30]
00000000003b4598	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b459c	ldrsb	w8, [sp, #0x5f]
00000000003b45a0	tbz	w8, #0x1f, 0x3b45ac
00000000003b45a4	ldr	x0, [sp, #0x48]
00000000003b45a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b45ac	mov	x0, x19
00000000003b45b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::GenerateHELMString() const`

- **符号原名**：`__ZNK14cceBioMolecule18GenerateHELMStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：147 行

```asm
00000000003b507c	sub	sp, sp, #0x60
00000000003b5080	stp	x22, x21, [sp, #0x30]
00000000003b5084	stp	x20, x19, [sp, #0x40]
00000000003b5088	stp	x29, x30, [sp, #0x50]
00000000003b508c	add	x29, sp, #0x50
00000000003b5090	mov	x20, x0
00000000003b5094	mov	x19, x8
00000000003b5098	adrp	x8, 1519 ; 0x9a4000
00000000003b509c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b50a0	ldr	x8, [x8]
00000000003b50a4	str	x8, [sp, #0x28]
00000000003b50a8	adrp	x8, 1554 ; 0x9c7000
00000000003b50ac	add	x8, x8, #0xd80
00000000003b50b0	add	x21, sp, #0x8
00000000003b50b4	str	x8, [sp, #0x8]
00000000003b50b8	str	x21, [sp, #0x20]
00000000003b50bc	add	x1, sp, #0x8
00000000003b50c0	mov	x8, x19
00000000003b50c4	bl	__ZNK14cceBioMolecule30GenerateHELMStringForSequencesERKNSt3__18functionIFNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK8cceGroupEEE
00000000003b50c8	ldr	x0, [sp, #0x20]
00000000003b50cc	cmp	x0, x21
00000000003b50d0	b.eq	0x3b50e0
00000000003b50d4	cbz	x0, 0x3b50f4
00000000003b50d8	mov	w8, #0x5
00000000003b50dc	b	0x3b50e8
00000000003b50e0	mov	w8, #0x4
00000000003b50e4	add	x0, sp, #0x8
00000000003b50e8	ldr	x9, [x0]
00000000003b50ec	ldr	x8, [x9, x8, lsl #3]
00000000003b50f0	blr	x8
00000000003b50f4	adrp	x21, 1595 ; 0x9f0000
00000000003b50f8	add	x21, x21, #0x68
00000000003b50fc	ldrb	w8, [x21, #0x17]
00000000003b5100	sxtb	w9, w8
00000000003b5104	ldp	x10, x11, [x21]
00000000003b5108	cmp	w9, #0x0
00000000003b510c	csel	x1, x10, x21, lt
00000000003b5110	csel	x2, x11, x8, lt
00000000003b5114	mov	x0, x19
00000000003b5118	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b511c	add	x22, sp, #0x8
00000000003b5120	add	x8, sp, #0x8
00000000003b5124	mov	x0, x20
00000000003b5128	bl	__ZNK14cceBioMolecule32GenerateHELMStringForConnectionsEv
00000000003b512c	ldrb	w8, [sp, #0x1f]
00000000003b5130	sxtb	w9, w8
00000000003b5134	ldp	x10, x11, [sp, #0x8]
00000000003b5138	cmp	w9, #0x0
00000000003b513c	csel	x1, x10, x22, lt
00000000003b5140	csel	x2, x11, x8, lt
00000000003b5144	mov	x0, x19
00000000003b5148	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b514c	ldrsb	w8, [sp, #0x1f]
00000000003b5150	tbz	w8, #0x1f, 0x3b515c
00000000003b5154	ldr	x0, [sp, #0x8]
00000000003b5158	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b515c	ldrb	w8, [x21, #0x17]
00000000003b5160	sxtb	w9, w8
00000000003b5164	ldp	x10, x11, [x21]
00000000003b5168	cmp	w9, #0x0
00000000003b516c	csel	x1, x10, x21, lt
00000000003b5170	csel	x2, x11, x8, lt
00000000003b5174	mov	x0, x19
00000000003b5178	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b517c	ldrb	w8, [x21, #0x17]
00000000003b5180	sxtb	w9, w8
00000000003b5184	ldp	x10, x11, [x21]
00000000003b5188	cmp	w9, #0x0
00000000003b518c	csel	x1, x10, x21, lt
00000000003b5190	csel	x2, x11, x8, lt
00000000003b5194	mov	x0, x19
00000000003b5198	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b519c	add	x22, sp, #0x8
00000000003b51a0	add	x8, sp, #0x8
00000000003b51a4	mov	x0, x20
00000000003b51a8	bl	__ZNK14cceBioMolecule32GenerateHELMStringForAnnotationsEv
00000000003b51ac	ldrb	w8, [sp, #0x1f]
00000000003b51b0	sxtb	w9, w8
00000000003b51b4	ldp	x10, x11, [sp, #0x8]
00000000003b51b8	cmp	w9, #0x0
00000000003b51bc	csel	x1, x10, x22, lt
00000000003b51c0	csel	x2, x11, x8, lt
00000000003b51c4	mov	x0, x19
00000000003b51c8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b51cc	ldrsb	w8, [sp, #0x1f]
00000000003b51d0	tbz	w8, #0x1f, 0x3b51dc
00000000003b51d4	ldr	x0, [sp, #0x8]
00000000003b51d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b51dc	ldrb	w8, [x21, #0x17]
00000000003b51e0	sxtb	w9, w8
00000000003b51e4	ldp	x10, x11, [x21]
00000000003b51e8	cmp	w9, #0x0
00000000003b51ec	csel	x1, x10, x21, lt
00000000003b51f0	csel	x2, x11, x8, lt
00000000003b51f4	mov	x0, x19
00000000003b51f8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b51fc	adrp	x8, 1595 ; 0x9f0000
00000000003b5200	add	x8, x8, #0x98
00000000003b5204	ldrb	w9, [x8, #0x17]
00000000003b5208	sxtb	w10, w9
00000000003b520c	ldp	x11, x12, [x8]
00000000003b5210	cmp	w10, #0x0
00000000003b5214	csel	x1, x11, x8, lt
00000000003b5218	csel	x2, x12, x9, lt
00000000003b521c	mov	x0, x19
00000000003b5220	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b5224	ldr	x8, [sp, #0x28]
00000000003b5228	adrp	x9, 1519 ; 0x9a4000
00000000003b522c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b5230	ldr	x9, [x9]
00000000003b5234	cmp	x9, x8
00000000003b5238	b.ne	0x3b5250
00000000003b523c	ldp	x29, x30, [sp, #0x50]
00000000003b5240	ldp	x20, x19, [sp, #0x40]
00000000003b5244	ldp	x22, x21, [sp, #0x30]
00000000003b5248	add	sp, sp, #0x60
00000000003b524c	ret
00000000003b5250	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003b5254	b	0x3b525c
00000000003b5258	b	0x3b52ac
00000000003b525c	mov	x20, x0
00000000003b5260	ldrsb	w8, [sp, #0x1f]
00000000003b5264	tbz	w8, #0x1f, 0x3b52b0
00000000003b5268	ldr	x0, [sp, #0x8]
00000000003b526c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b5270	b	0x3b52b0
00000000003b5274	b	0x3b52ac
00000000003b5278	mov	x20, x0
00000000003b527c	ldr	x0, [sp, #0x20]
00000000003b5280	cmp	x0, x21
00000000003b5284	b.ne	0x3b5294
00000000003b5288	mov	w8, #0x4
00000000003b528c	add	x0, sp, #0x8
00000000003b5290	b	0x3b529c
00000000003b5294	cbz	x0, 0x3b52c0
00000000003b5298	mov	w8, #0x5
00000000003b529c	ldr	x9, [x0]
00000000003b52a0	ldr	x8, [x9, x8, lsl #3]
00000000003b52a4	blr	x8
00000000003b52a8	b	0x3b52c0
00000000003b52ac	mov	x20, x0
00000000003b52b0	ldrsb	w8, [x19, #0x17]
00000000003b52b4	tbz	w8, #0x1f, 0x3b52c0
00000000003b52b8	ldr	x0, [x19]
00000000003b52bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b52c0	mov	x0, x20
00000000003b52c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::GenerateComplementaryHELMString() const`

- **符号原名**：`__ZNK14cceBioMolecule31GenerateComplementaryHELMStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
00000000003b52c8	sub	sp, sp, #0x60
00000000003b52cc	stp	x22, x21, [sp, #0x30]
00000000003b52d0	stp	x20, x19, [sp, #0x40]
00000000003b52d4	stp	x29, x30, [sp, #0x50]
00000000003b52d8	add	x29, sp, #0x50
00000000003b52dc	mov	x20, x0
00000000003b52e0	mov	x19, x8
00000000003b52e4	adrp	x8, 1519 ; 0x9a4000
00000000003b52e8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b52ec	ldr	x8, [x8]
00000000003b52f0	str	x8, [sp, #0x28]
00000000003b52f4	bl	__ZNK14cceBioMolecule28ThrowIfNotValidForComplementEv
00000000003b52f8	adrp	x8, 1554 ; 0x9c7000
00000000003b52fc	add	x8, x8, #0xe10
00000000003b5300	add	x21, sp, #0x8
00000000003b5304	str	x8, [sp, #0x8]
00000000003b5308	str	x21, [sp, #0x20]
00000000003b530c	add	x1, sp, #0x8
00000000003b5310	mov	x8, x19
00000000003b5314	mov	x0, x20
00000000003b5318	bl	__ZNK14cceBioMolecule30GenerateHELMStringForSequencesERKNSt3__18functionIFNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK8cceGroupEEE
00000000003b531c	ldr	x0, [sp, #0x20]
00000000003b5320	cmp	x0, x21
00000000003b5324	b.eq	0x3b5334
00000000003b5328	cbz	x0, 0x3b5348
00000000003b532c	mov	w8, #0x5
00000000003b5330	b	0x3b533c
00000000003b5334	mov	w8, #0x4
00000000003b5338	add	x0, sp, #0x8
00000000003b533c	ldr	x9, [x0]
00000000003b5340	ldr	x8, [x9, x8, lsl #3]
00000000003b5344	blr	x8
00000000003b5348	adrp	x21, 1595 ; 0x9f0000
00000000003b534c	add	x21, x21, #0x68
00000000003b5350	ldrb	w8, [x21, #0x17]
00000000003b5354	sxtb	w9, w8
00000000003b5358	ldp	x10, x11, [x21]
00000000003b535c	cmp	w9, #0x0
00000000003b5360	csel	x1, x10, x21, lt
00000000003b5364	csel	x2, x11, x8, lt
00000000003b5368	mov	x0, x19
00000000003b536c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b5370	add	x22, sp, #0x8
00000000003b5374	add	x8, sp, #0x8
00000000003b5378	mov	x0, x20
00000000003b537c	bl	__ZNK14cceBioMolecule32GenerateHELMStringForConnectionsEv
00000000003b5380	ldrb	w8, [sp, #0x1f]
00000000003b5384	sxtb	w9, w8
00000000003b5388	ldp	x10, x11, [sp, #0x8]
00000000003b538c	cmp	w9, #0x0
00000000003b5390	csel	x1, x10, x22, lt
00000000003b5394	csel	x2, x11, x8, lt
00000000003b5398	mov	x0, x19
00000000003b539c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b53a0	ldrsb	w8, [sp, #0x1f]
00000000003b53a4	tbz	w8, #0x1f, 0x3b53b0
00000000003b53a8	ldr	x0, [sp, #0x8]
00000000003b53ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b53b0	ldrb	w8, [x21, #0x17]
00000000003b53b4	sxtb	w9, w8
00000000003b53b8	ldp	x10, x11, [x21]
00000000003b53bc	cmp	w9, #0x0
00000000003b53c0	csel	x1, x10, x21, lt
00000000003b53c4	csel	x2, x11, x8, lt
00000000003b53c8	mov	x0, x19
00000000003b53cc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b53d0	ldrb	w8, [x21, #0x17]
00000000003b53d4	sxtb	w9, w8
00000000003b53d8	ldp	x10, x11, [x21]
00000000003b53dc	cmp	w9, #0x0
00000000003b53e0	csel	x1, x10, x21, lt
00000000003b53e4	csel	x2, x11, x8, lt
00000000003b53e8	mov	x0, x19
00000000003b53ec	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b53f0	ldrb	w8, [x21, #0x17]
00000000003b53f4	sxtb	w9, w8
00000000003b53f8	ldp	x10, x11, [x21]
00000000003b53fc	cmp	w9, #0x0
00000000003b5400	csel	x1, x10, x21, lt
00000000003b5404	csel	x2, x11, x8, lt
00000000003b5408	mov	x0, x19
00000000003b540c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b5410	adrp	x8, 1595 ; 0x9f0000
00000000003b5414	add	x8, x8, #0x98
00000000003b5418	ldrb	w9, [x8, #0x17]
00000000003b541c	sxtb	w10, w9
00000000003b5420	ldp	x11, x12, [x8]
00000000003b5424	cmp	w10, #0x0
00000000003b5428	csel	x1, x11, x8, lt
00000000003b542c	csel	x2, x12, x9, lt
00000000003b5430	mov	x0, x19
00000000003b5434	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003b5438	ldr	x8, [sp, #0x28]
00000000003b543c	adrp	x9, 1519 ; 0x9a4000
00000000003b5440	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b5444	ldr	x9, [x9]
00000000003b5448	cmp	x9, x8
00000000003b544c	b.ne	0x3b5464
00000000003b5450	ldp	x29, x30, [sp, #0x50]
00000000003b5454	ldp	x20, x19, [sp, #0x40]
00000000003b5458	ldp	x22, x21, [sp, #0x30]
00000000003b545c	add	sp, sp, #0x60
00000000003b5460	ret
00000000003b5464	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003b5468	mov	x20, x0
00000000003b546c	ldrsb	w8, [sp, #0x1f]
00000000003b5470	tbz	w8, #0x1f, 0x3b54bc
00000000003b5474	ldr	x0, [sp, #0x8]
00000000003b5478	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b547c	b	0x3b54bc
00000000003b5480	b	0x3b54b8
00000000003b5484	mov	x20, x0
00000000003b5488	ldr	x0, [sp, #0x20]
00000000003b548c	cmp	x0, x21
00000000003b5490	b.ne	0x3b54a0
00000000003b5494	mov	w8, #0x4
00000000003b5498	add	x0, sp, #0x8
00000000003b549c	b	0x3b54a8
00000000003b54a0	cbz	x0, 0x3b54cc
00000000003b54a4	mov	w8, #0x5
00000000003b54a8	ldr	x9, [x0]
00000000003b54ac	ldr	x8, [x9, x8, lsl #3]
00000000003b54b0	blr	x8
00000000003b54b4	b	0x3b54cc
00000000003b54b8	mov	x20, x0
00000000003b54bc	ldrsb	w8, [x19, #0x17]
00000000003b54c0	tbz	w8, #0x1f, 0x3b54cc
00000000003b54c4	ldr	x0, [x19]
00000000003b54c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b54cc	mov	x0, x20
00000000003b54d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::ValidateInlineRGroups() const`

- **符号原名**：`__ZNK14cceBioMolecule21ValidateInlineRGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：124 行

```asm
00000000003b566c	sub	sp, sp, #0x160
00000000003b5670	stp	x22, x21, [sp, #0x130]
00000000003b5674	stp	x20, x19, [sp, #0x140]
00000000003b5678	stp	x29, x30, [sp, #0x150]
00000000003b567c	add	x29, sp, #0x150
00000000003b5680	mov	x20, x0
00000000003b5684	add	x21, x0, #0x98
00000000003b5688	mov	w0, #0x10
00000000003b568c	bl	0x889298 ; symbol stub for: __Znwm
00000000003b5690	mov	x19, x0
00000000003b5694	ldr	x8, [x20, #0xa0]
00000000003b5698	stp	x21, x8, [x0]
00000000003b569c	adrp	x1, 1395 ; 0x928000
00000000003b56a0	add	x1, x1, #0x1d1 ; literal pool for: "R1"
00000000003b56a4	sub	x0, x29, #0x38
00000000003b56a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b56ac	adrp	x1, 1395 ; 0x928000
00000000003b56b0	add	x1, x1, #0x1d4 ; literal pool for: "R2"
00000000003b56b4	sub	x0, x29, #0x50
00000000003b56b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b56bc	stp	xzr, xzr, [x29, #-0x68]
00000000003b56c0	stur	xzr, [x29, #-0x58]
00000000003b56c4	ldp	x8, x9, [x19]
00000000003b56c8	add	x8, x8, #0x10
00000000003b56cc	cmp	x9, x8
00000000003b56d0	b.eq	0x3b5790
00000000003b56d4	adrp	x20, 1545 ; 0x9be000
00000000003b56d8	add	x20, x20, #0xd60
00000000003b56dc	adrp	x21, 1556 ; 0x9c9000
00000000003b56e0	add	x21, x21, #0x820
00000000003b56e4	sub	x1, x29, #0x68
00000000003b56e8	sub	x2, x29, #0x70
00000000003b56ec	mov	x0, x19
00000000003b56f0	bl	__ZN44cceOwnerRandomAccessContainerConstEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE7cceNodeE4NextERS6_RPKS7_
00000000003b56f4	tbz	w0, #0x0, 0x3b5780
00000000003b56f8	ldur	x0, [x29, #-0x70]
00000000003b56fc	cbz	x0, 0x3b5780
00000000003b5700	mov	x1, x20
00000000003b5704	mov	x2, x21
00000000003b5708	mov	x3, #0x0
00000000003b570c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b5710	cbz	x0, 0x3b5780
00000000003b5714	mov	x1, x0
00000000003b5718	add	x0, sp, #0x20
00000000003b571c	mov	w2, #0x0
00000000003b5720	mov	w3, #0x0
00000000003b5724	bl	__ZN27ccePolymerMonomerEnumeratorC1ERK10ccePolymerNS_19ccePMEAmbiguityTypeENS_27ccePMERepeatCountExpandTypeE
00000000003b5728	add	x0, sp, #0x20
00000000003b572c	add	x1, sp, #0x18
00000000003b5730	add	x2, sp, #0x10
00000000003b5734	add	x3, sp, #0x8
00000000003b5738	mov	x4, sp
00000000003b573c	bl	__ZN27ccePolymerMonomerEnumerator4NextERmRP10cceMonomerS3_S0_
00000000003b5740	cmp	w0, #0x1
00000000003b5744	b.eq	0x3b5778
00000000003b5748	ldp	x8, x0, [sp, #0x8]
00000000003b574c	cmp	x0, #0x0
00000000003b5750	ccmp	x8, #0x0, #0x4, ne
00000000003b5754	b.eq	0x3b5728
00000000003b5758	sub	x1, x29, #0x38
00000000003b575c	bl	__ZNK10cceMonomer14HasInlineGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003b5760	tbz	w0, #0x0, 0x3b5798
00000000003b5764	ldr	x0, [sp, #0x8]
00000000003b5768	sub	x1, x29, #0x50
00000000003b576c	bl	__ZNK10cceMonomer14HasInlineGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003b5770	tbnz	w0, #0x0, 0x3b5728
00000000003b5774	b	0x3b5798
00000000003b5778	add	x0, sp, #0x20
00000000003b577c	bl	__ZN27ccePolymerMonomerEnumeratorD1Ev
00000000003b5780	ldp	x8, x9, [x19]
00000000003b5784	add	x8, x8, #0x10
00000000003b5788	cmp	x9, x8
00000000003b578c	b.ne	0x3b56e4
00000000003b5790	mov	w20, #0x1
00000000003b5794	b	0x3b57a4
00000000003b5798	add	x0, sp, #0x20
00000000003b579c	bl	__ZN27ccePolymerMonomerEnumeratorD1Ev
00000000003b57a0	mov	w20, #0x0
00000000003b57a4	ldursb	w8, [x29, #-0x51]
00000000003b57a8	tbz	w8, #0x1f, 0x3b57b4
00000000003b57ac	ldur	x0, [x29, #-0x68]
00000000003b57b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b57b4	ldursb	w8, [x29, #-0x39]
00000000003b57b8	tbz	w8, #0x1f, 0x3b57c4
00000000003b57bc	ldur	x0, [x29, #-0x50]
00000000003b57c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b57c4	ldursb	w8, [x29, #-0x21]
00000000003b57c8	tbz	w8, #0x1f, 0x3b57d4
00000000003b57cc	ldur	x0, [x29, #-0x38]
00000000003b57d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b57d4	mov	x0, x19
00000000003b57d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b57dc	mov	x0, x20
00000000003b57e0	ldp	x29, x30, [sp, #0x150]
00000000003b57e4	ldp	x20, x19, [sp, #0x140]
00000000003b57e8	ldp	x22, x21, [sp, #0x130]
00000000003b57ec	add	sp, sp, #0x160
00000000003b57f0	ret
00000000003b57f4	b	0x3b5808
00000000003b57f8	mov	x20, x0
00000000003b57fc	b	0x3b583c
00000000003b5800	mov	x20, x0
00000000003b5804	b	0x3b584c
00000000003b5808	mov	x20, x0
00000000003b580c	b	0x3b581c
00000000003b5810	mov	x20, x0
00000000003b5814	add	x0, sp, #0x20
00000000003b5818	bl	__ZN27ccePolymerMonomerEnumeratorD1Ev
00000000003b581c	ldursb	w8, [x29, #-0x51]
00000000003b5820	tbz	w8, #0x1f, 0x3b582c
00000000003b5824	ldur	x0, [x29, #-0x68]
00000000003b5828	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b582c	ldursb	w8, [x29, #-0x39]
00000000003b5830	tbz	w8, #0x1f, 0x3b583c
00000000003b5834	ldur	x0, [x29, #-0x50]
00000000003b5838	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b583c	ldursb	w8, [x29, #-0x21]
00000000003b5840	tbz	w8, #0x1f, 0x3b584c
00000000003b5844	ldur	x0, [x29, #-0x38]
00000000003b5848	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b584c	mov	x0, x19
00000000003b5850	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b5854	mov	x0, x20
00000000003b5858	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::ThrowIfNotValidForComplement() const`

- **符号原名**：`__ZNK14cceBioMolecule28ThrowIfNotValidForComplementEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
00000000003b54d4	sub	sp, sp, #0x60
00000000003b54d8	stp	x22, x21, [sp, #0x30]
00000000003b54dc	stp	x20, x19, [sp, #0x40]
00000000003b54e0	stp	x29, x30, [sp, #0x50]
00000000003b54e4	add	x29, sp, #0x50
00000000003b54e8	ldr	x8, [x0, #0xb0]
00000000003b54ec	cmp	x8, #0x1
00000000003b54f0	b.ne	0x3b5554
00000000003b54f4	ldr	x8, [x0, #0xa0]
00000000003b54f8	ldr	x19, [x8, #0x38]
00000000003b54fc	ldr	x8, [x19]
00000000003b5500	ldr	x8, [x8, #0x10]
00000000003b5504	mov	x0, x19
00000000003b5508	blr	x8
00000000003b550c	cmp	w0, #0x80, lsl #12
00000000003b5510	b.ne	0x3b5540
00000000003b5514	adrp	x1, 1545 ; 0x9be000
00000000003b5518	add	x1, x1, #0xd60
00000000003b551c	adrp	x2, 1556 ; 0x9c9000
00000000003b5520	add	x2, x2, #0x820
00000000003b5524	mov	x0, x19
00000000003b5528	mov	x3, #0x0
00000000003b552c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b5530	cbz	x0, 0x3b5570
00000000003b5534	ldr	w8, [x0, #0xb8]
00000000003b5538	cmp	w8, #0x8
00000000003b553c	b.ne	0x3b55d4
00000000003b5540	ldp	x29, x30, [sp, #0x50]
00000000003b5544	ldp	x20, x19, [sp, #0x40]
00000000003b5548	ldp	x22, x21, [sp, #0x30]
00000000003b554c	add	sp, sp, #0x60
00000000003b5550	ret
00000000003b5554	mov	w0, #0x10
00000000003b5558	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003b555c	mov	x19, x0
00000000003b5560	adrp	x1, 1395 ; 0x928000
00000000003b5564	add	x1, x1, #0x1d7 ; literal pool for: "A complementary HELM string can only be generated for a single RNA or DNA sequence"
00000000003b5568	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003b556c	b	0x3b55ec
00000000003b5570	mov	w0, #0x20
00000000003b5574	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003b5578	mov	x19, x0
00000000003b557c	adrp	x1, 1388 ; 0x921000
00000000003b5580	add	x1, x1, #0x42b ; literal pool for: "polymer"
00000000003b5584	add	x0, sp, #0x18
00000000003b5588	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b558c	adrp	x1, 1395 ; 0x928000
00000000003b5590	add	x1, x1, #0x22a ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCCE/src/cceBioMolecule.cpp"
00000000003b5594	mov	x0, sp
00000000003b5598	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b559c	mov	w21, #0x1
00000000003b55a0	add	x1, sp, #0x18
00000000003b55a4	mov	x2, sp
00000000003b55a8	mov	x0, x19
00000000003b55ac	mov	w3, #0x18c
00000000003b55b0	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003b55b4	mov	w21, #0x0
00000000003b55b8	adrp	x1, 1548 ; 0x9c1000
00000000003b55bc	add	x1, x1, #0x48
00000000003b55c0	adrp	x2, -640 ; 0x135000
00000000003b55c4	add	x2, x2, #0x1c0
00000000003b55c8	mov	x0, x19
00000000003b55cc	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003b55d0	brk	#0x1
00000000003b55d4	mov	w0, #0x10
00000000003b55d8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003b55dc	mov	x19, x0
00000000003b55e0	adrp	x1, 1395 ; 0x928000
00000000003b55e4	add	x1, x1, #0x289 ; literal pool for: "A complementary HELM string can only be generated for a RNA or DNA sequence"
00000000003b55e8	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003b55ec	adrp	x1, 1519 ; 0x9a4000
00000000003b55f0	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000003b55f4	adrp	x2, 1519 ; 0x9a4000
00000000003b55f8	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003b55fc	mov	x0, x19
00000000003b5600	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003b5604	mov	x20, x0
00000000003b5608	ldrsb	w8, [sp, #0x17]
00000000003b560c	tbz	w8, #0x1f, 0x3b5618
00000000003b5610	ldr	x0, [sp]
00000000003b5614	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b5618	ldrsb	w8, [sp, #0x2f]
00000000003b561c	tbz	w8, #0x1f, 0x3b5630
00000000003b5620	ldr	x0, [sp, #0x18]
00000000003b5624	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b5628	tbnz	w21, #0x0, 0x3b565c
00000000003b562c	b	0x3b5664
00000000003b5630	cbnz	w21, 0x3b565c
00000000003b5634	b	0x3b5664
00000000003b5638	mov	x20, x0
00000000003b563c	ldrsb	w8, [sp, #0x2f]
00000000003b5640	tbz	w8, #0x1f, 0x3b565c
00000000003b5644	ldr	x0, [sp, #0x18]
00000000003b5648	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b564c	b	0x3b565c
00000000003b5650	b	0x3b5658
00000000003b5654	b	0x3b5658
00000000003b5658	mov	x20, x0
00000000003b565c	mov	x0, x19
00000000003b5660	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003b5664	mov	x0, x20
00000000003b5668	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::GenerateHELMStringForConnections() const`

- **符号原名**：`__ZNK14cceBioMolecule32GenerateHELMStringForConnectionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
00000000003b4ac4	sub	sp, sp, #0x170
00000000003b4ac8	stp	x28, x27, [sp, #0x130]
00000000003b4acc	stp	x22, x21, [sp, #0x140]
00000000003b4ad0	stp	x20, x19, [sp, #0x150]
00000000003b4ad4	stp	x29, x30, [sp, #0x160]
00000000003b4ad8	add	x29, sp, #0x160
00000000003b4adc	mov	x21, x0
00000000003b4ae0	mov	x20, x8
00000000003b4ae4	add	x0, sp, #0x28
00000000003b4ae8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003b4aec	mov	w0, #0x10
00000000003b4af0	bl	0x889298 ; symbol stub for: __Znwm
00000000003b4af4	mov	x19, x0
00000000003b4af8	add	x8, x21, #0xb8
00000000003b4afc	ldr	x9, [x21, #0xc0]
00000000003b4b00	stp	x8, x9, [x0]
00000000003b4b04	stp	xzr, xzr, [sp, #0x10]
00000000003b4b08	str	xzr, [sp, #0x20]
00000000003b4b0c	add	x8, x21, #0xc8
00000000003b4b10	cmp	x9, x8
00000000003b4b14	b.eq	0x3b4b80
00000000003b4b18	mov	w21, #0x0
00000000003b4b1c	adrp	x22, 1596 ; 0x9f0000
00000000003b4b20	add	x22, x22, #0x80
00000000003b4b24	cbz	w21, 0x3b4b48
00000000003b4b28	ldrb	w8, [x22, #0x17]
00000000003b4b2c	sxtb	w9, w8
00000000003b4b30	ldp	x10, x11, [x22]
00000000003b4b34	cmp	w9, #0x0
00000000003b4b38	csel	x1, x10, x22, lt
00000000003b4b3c	csel	x2, x11, x8, lt
00000000003b4b40	add	x0, sp, #0x28
00000000003b4b44	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b4b48	add	x1, sp, #0x10
00000000003b4b4c	add	x2, sp, #0x8
00000000003b4b50	mov	x0, x19
00000000003b4b54	bl	__ZN44cceOwnerRandomAccessContainerConstEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE13cceConnectionE4NextERS6_RPKS7_
00000000003b4b58	ldr	x0, [sp, #0x8]
00000000003b4b5c	ldr	x8, [x0]
00000000003b4b60	ldr	x8, [x8, #0x28]
00000000003b4b64	add	x1, sp, #0x28
00000000003b4b68	blr	x8
00000000003b4b6c	ldp	x8, x9, [x19]
00000000003b4b70	add	x8, x8, #0x10
00000000003b4b74	sub	w21, w21, #0x1
00000000003b4b78	cmp	x9, x8
00000000003b4b7c	b.ne	0x3b4b24
00000000003b4b80	add	x8, sp, #0x28
00000000003b4b84	add	x21, x8, #0x8
00000000003b4b88	mov	x8, x20
00000000003b4b8c	mov	x0, x21
00000000003b4b90	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003b4b94	ldrsb	w8, [sp, #0x27]
00000000003b4b98	tbz	w8, #0x1f, 0x3b4ba4
00000000003b4b9c	ldr	x0, [sp, #0x10]
00000000003b4ba0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4ba4	mov	x0, x19
00000000003b4ba8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4bac	adrp	x19, 1572 ; 0x9d8000
00000000003b4bb0	add	x19, x19, #0x6c8
00000000003b4bb4	ldr	x8, [x19]
00000000003b4bb8	str	x8, [sp, #0x28]
00000000003b4bbc	ldr	x9, [x19, #0x18]
00000000003b4bc0	ldur	x8, [x8, #-0x18]
00000000003b4bc4	add	x20, sp, #0x28
00000000003b4bc8	str	x9, [x20, x8]
00000000003b4bcc	adrp	x8, 1572 ; 0x9d8000
00000000003b4bd0	add	x8, x8, #0x750
00000000003b4bd4	add	x8, x8, #0x10
00000000003b4bd8	str	x8, [sp, #0x30]
00000000003b4bdc	ldrsb	w8, [sp, #0x87]
00000000003b4be0	tbz	w8, #0x1f, 0x3b4bec
00000000003b4be4	ldr	x0, [sp, #0x70]
00000000003b4be8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4bec	mov	x0, x21
00000000003b4bf0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003b4bf4	add	x1, x19, #0x8
00000000003b4bf8	add	x0, sp, #0x28
00000000003b4bfc	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003b4c00	add	x0, x20, #0x70
00000000003b4c04	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003b4c08	ldp	x29, x30, [sp, #0x160]
00000000003b4c0c	ldp	x20, x19, [sp, #0x150]
00000000003b4c10	ldp	x22, x21, [sp, #0x140]
00000000003b4c14	ldp	x28, x27, [sp, #0x130]
00000000003b4c18	add	sp, sp, #0x170
00000000003b4c1c	ret
00000000003b4c20	b	0x3b4c2c
00000000003b4c24	mov	x20, x0
00000000003b4c28	b	0x3b4c48
00000000003b4c2c	mov	x20, x0
00000000003b4c30	ldrsb	w8, [sp, #0x27]
00000000003b4c34	tbz	w8, #0x1f, 0x3b4c40
00000000003b4c38	ldr	x0, [sp, #0x10]
00000000003b4c3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4c40	mov	x0, x19
00000000003b4c44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4c48	add	x0, sp, #0x28
00000000003b4c4c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003b4c50	mov	x0, x20
00000000003b4c54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::GenerateFASTAString() const`

- **符号原名**：`__ZNK14cceBioMolecule19GenerateFASTAStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000003b4948	sub	sp, sp, #0x170
00000000003b494c	stp	x28, x27, [sp, #0x130]
00000000003b4950	stp	x22, x21, [sp, #0x140]
00000000003b4954	stp	x20, x19, [sp, #0x150]
00000000003b4958	stp	x29, x30, [sp, #0x160]
00000000003b495c	add	x29, sp, #0x160
00000000003b4960	mov	x21, x0
00000000003b4964	mov	x20, x8
00000000003b4968	add	x0, sp, #0x28
00000000003b496c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003b4970	mov	w0, #0x10
00000000003b4974	bl	0x889298 ; symbol stub for: __Znwm
00000000003b4978	mov	x19, x0
00000000003b497c	add	x8, x21, #0x98
00000000003b4980	ldr	x9, [x21, #0xa0]
00000000003b4984	stp	x8, x9, [x0]
00000000003b4988	stp	xzr, xzr, [sp, #0x10]
00000000003b498c	str	xzr, [sp, #0x20]
00000000003b4990	adrp	x21, 1546 ; 0x9be000
00000000003b4994	add	x21, x21, #0xd60
00000000003b4998	adrp	x22, 1548 ; 0x9c0000
00000000003b499c	add	x22, x22, #0xf78
00000000003b49a0	ldp	x8, x9, [x19]
00000000003b49a4	add	x8, x8, #0x10
00000000003b49a8	cmp	x9, x8
00000000003b49ac	b.eq	0x3b49e8
00000000003b49b0	add	x1, sp, #0x10
00000000003b49b4	add	x2, sp, #0x8
00000000003b49b8	mov	x0, x19
00000000003b49bc	bl	__ZN44cceOwnerRandomAccessContainerConstEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE7cceNodeE4NextERS6_RPKS7_
00000000003b49c0	ldr	x0, [sp, #0x8]
00000000003b49c4	mov	x1, x21
00000000003b49c8	mov	x2, x22
00000000003b49cc	mov	x3, #0x0
00000000003b49d0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b49d4	ldr	x8, [x0]
00000000003b49d8	ldr	x8, [x8, #0x48]
00000000003b49dc	add	x1, sp, #0x28
00000000003b49e0	blr	x8
00000000003b49e4	b	0x3b49a0
00000000003b49e8	add	x8, sp, #0x28
00000000003b49ec	add	x21, x8, #0x8
00000000003b49f0	mov	x8, x20
00000000003b49f4	mov	x0, x21
00000000003b49f8	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003b49fc	ldrsb	w8, [sp, #0x27]
00000000003b4a00	tbz	w8, #0x1f, 0x3b4a0c
00000000003b4a04	ldr	x0, [sp, #0x10]
00000000003b4a08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4a0c	mov	x0, x19
00000000003b4a10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4a14	adrp	x19, 1572 ; 0x9d8000
00000000003b4a18	add	x19, x19, #0x6c8
00000000003b4a1c	ldr	x8, [x19]
00000000003b4a20	str	x8, [sp, #0x28]
00000000003b4a24	ldr	x9, [x19, #0x18]
00000000003b4a28	ldur	x8, [x8, #-0x18]
00000000003b4a2c	add	x20, sp, #0x28
00000000003b4a30	str	x9, [x20, x8]
00000000003b4a34	adrp	x8, 1572 ; 0x9d8000
00000000003b4a38	add	x8, x8, #0x750
00000000003b4a3c	add	x8, x8, #0x10
00000000003b4a40	str	x8, [sp, #0x30]
00000000003b4a44	ldrsb	w8, [sp, #0x87]
00000000003b4a48	tbz	w8, #0x1f, 0x3b4a54
00000000003b4a4c	ldr	x0, [sp, #0x70]
00000000003b4a50	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4a54	mov	x0, x21
00000000003b4a58	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003b4a5c	add	x1, x19, #0x8
00000000003b4a60	add	x0, sp, #0x28
00000000003b4a64	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003b4a68	add	x0, x20, #0x70
00000000003b4a6c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003b4a70	ldp	x29, x30, [sp, #0x160]
00000000003b4a74	ldp	x20, x19, [sp, #0x150]
00000000003b4a78	ldp	x22, x21, [sp, #0x140]
00000000003b4a7c	ldp	x28, x27, [sp, #0x130]
00000000003b4a80	add	sp, sp, #0x170
00000000003b4a84	ret
00000000003b4a88	b	0x3b4a98
00000000003b4a8c	mov	x20, x0
00000000003b4a90	b	0x3b4ab4
00000000003b4a94	b	0x3b4a98
00000000003b4a98	mov	x20, x0
00000000003b4a9c	ldrsb	w8, [sp, #0x27]
00000000003b4aa0	tbz	w8, #0x1f, 0x3b4aac
00000000003b4aa4	ldr	x0, [sp, #0x10]
00000000003b4aa8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4aac	mov	x0, x19
00000000003b4ab0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4ab4	add	x0, sp, #0x28
00000000003b4ab8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003b4abc	mov	x0, x20
00000000003b4ac0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::FindNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long)`

- **符号原名**：`__ZN14cceBioMolecule8FindNodeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000003b41cc	sub	sp, sp, #0x60
00000000003b41d0	stp	x26, x25, [sp, #0x10]
00000000003b41d4	stp	x24, x23, [sp, #0x20]
00000000003b41d8	stp	x22, x21, [sp, #0x30]
00000000003b41dc	stp	x20, x19, [sp, #0x40]
00000000003b41e0	stp	x29, x30, [sp, #0x50]
00000000003b41e4	add	x29, sp, #0x50
00000000003b41e8	mov	x19, x2
00000000003b41ec	mov	x20, x0
00000000003b41f0	add	x0, x0, #0xa0
00000000003b41f4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPvEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_S8_EElEERKT_
00000000003b41f8	add	x8, x20, #0xa8
00000000003b41fc	cmp	x8, x0
00000000003b4200	b.eq	0x3b4318
00000000003b4204	ldr	x0, [x0, #0x38]
00000000003b4208	cbz	x0, 0x3b422c
00000000003b420c	adrp	x1, 1546 ; 0x9be000
00000000003b4210	add	x1, x1, #0xd60
00000000003b4214	adrp	x2, 1548 ; 0x9c0000
00000000003b4218	add	x2, x2, #0xf78
00000000003b421c	mov	x3, #0x0
00000000003b4220	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b4224	mov	x20, x0
00000000003b4228	b	0x3b4230
00000000003b422c	mov	x20, #0x0
00000000003b4230	ldr	x0, [x20, #0x68]
00000000003b4234	ldr	x8, [x0]
00000000003b4238	ldr	x8, [x8, #0x10]
00000000003b423c	blr	x8
00000000003b4240	mov	x21, x0
00000000003b4244	ldr	x0, [x20, #0x68]
00000000003b4248	ldr	x8, [x0]
00000000003b424c	ldr	x8, [x8, #0x10]
00000000003b4250	blr	x8
00000000003b4254	cbz	x0, 0x3b42f8
00000000003b4258	mov	x25, #0x0
00000000003b425c	adrp	x22, 1546 ; 0x9be000
00000000003b4260	add	x22, x22, #0xd60
00000000003b4264	adrp	x23, 1548 ; 0x9c0000
00000000003b4268	add	x23, x23, #0xf78
00000000003b426c	str	x25, [sp, #0x8]
00000000003b4270	ldr	x0, [x20, #0x68]
00000000003b4274	ldr	x8, [x0]
00000000003b4278	ldr	x8, [x8, #0x40]
00000000003b427c	add	x1, sp, #0x8
00000000003b4280	blr	x8
00000000003b4284	cbz	x0, 0x3b42dc
00000000003b4288	mov	x1, x22
00000000003b428c	mov	x2, x23
00000000003b4290	mov	x3, #0x0
00000000003b4294	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b4298	cbz	x0, 0x3b42dc
00000000003b429c	mov	x24, x0
00000000003b42a0	ldr	x0, [x0, #0x68]
00000000003b42a4	ldr	x8, [x0]
00000000003b42a8	ldr	x8, [x8, #0x10]
00000000003b42ac	blr	x8
00000000003b42b0	cbz	x0, 0x3b42d0
00000000003b42b4	ldr	x0, [x24, #0x68]
00000000003b42b8	ldr	x8, [x0]
00000000003b42bc	ldr	x8, [x8, #0x10]
00000000003b42c0	blr	x8
00000000003b42c4	ldrsw	x8, [x24, #0x78]
00000000003b42c8	madd	x8, x0, x8, x21
00000000003b42cc	b	0x3b42d8
00000000003b42d0	ldrsw	x8, [x24, #0x78]
00000000003b42d4	add	x8, x8, x21
00000000003b42d8	sub	x21, x8, #0x1
00000000003b42dc	add	x25, x25, #0x1
00000000003b42e0	ldr	x0, [x20, #0x68]
00000000003b42e4	ldr	x8, [x0]
00000000003b42e8	ldr	x8, [x8, #0x10]
00000000003b42ec	blr	x8
00000000003b42f0	cmp	x25, x0
00000000003b42f4	b.lo	0x3b426c
00000000003b42f8	cmp	x21, x19
00000000003b42fc	b.ls	0x3b4318
00000000003b4300	ldr	x8, [x20]
00000000003b4304	ldr	x8, [x8, #0x70]
00000000003b4308	mov	x0, x20
00000000003b430c	mov	x1, x19
00000000003b4310	blr	x8
00000000003b4314	b	0x3b431c
00000000003b4318	mov	x0, #0x0
00000000003b431c	ldp	x29, x30, [sp, #0x50]
00000000003b4320	ldp	x20, x19, [sp, #0x40]
00000000003b4324	ldp	x22, x21, [sp, #0x30]
00000000003b4328	ldp	x24, x23, [sp, #0x20]
00000000003b432c	ldp	x26, x25, [sp, #0x10]
00000000003b4330	add	sp, sp, #0x60
00000000003b4334	ret
```

### `cceBioMolecule::TryGetConnection(cceNode const*, cceNode const*, cceConnection*&)`

- **符号原名**：`__ZN14cceBioMolecule16TryGetConnectionEPK7cceNodeS2_RP13cceConnection`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000003b3ea0	sub	sp, sp, #0x60
00000000003b3ea4	stp	x24, x23, [sp, #0x20]
00000000003b3ea8	stp	x22, x21, [sp, #0x30]
00000000003b3eac	stp	x20, x19, [sp, #0x40]
00000000003b3eb0	stp	x29, x30, [sp, #0x50]
00000000003b3eb4	add	x29, sp, #0x50
00000000003b3eb8	mov	x20, x3
00000000003b3ebc	mov	x21, x2
00000000003b3ec0	mov	x22, x1
00000000003b3ec4	mov	x23, x0
00000000003b3ec8	add	x24, x0, #0xb8
00000000003b3ecc	mov	w0, #0x10
00000000003b3ed0	bl	0x889298 ; symbol stub for: __Znwm
00000000003b3ed4	mov	x19, x0
00000000003b3ed8	ldr	x8, [x23, #0xc0]
00000000003b3edc	stp	x24, x8, [x0]
00000000003b3ee0	stp	xzr, xzr, [sp, #0x8]
00000000003b3ee4	str	xzr, [sp, #0x18]
00000000003b3ee8	add	x9, x23, #0xc8
00000000003b3eec	cmp	x8, x9
00000000003b3ef0	b.eq	0x3b3f4c
00000000003b3ef4	add	x1, sp, #0x8
00000000003b3ef8	mov	x0, x19
00000000003b3efc	mov	x2, x20
00000000003b3f00	bl	__ZN39cceOwnerRandomAccessContainerEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE13cceConnectionE4NextERS6_RPS7_
00000000003b3f04	ldr	x8, [x20]
00000000003b3f08	ldr	x9, [x8, #0x28]
00000000003b3f0c	cmp	x9, x22
00000000003b3f10	b.ne	0x3b3f20
00000000003b3f14	ldr	x10, [x8, #0x30]
00000000003b3f18	cmp	x10, x21
00000000003b3f1c	b.eq	0x3b3f54
00000000003b3f20	cmp	x9, x21
00000000003b3f24	b.ne	0x3b3f34
00000000003b3f28	ldr	x8, [x8, #0x30]
00000000003b3f2c	cmp	x8, x22
00000000003b3f30	b.eq	0x3b3f54
00000000003b3f34	ldp	x8, x9, [x19]
00000000003b3f38	add	x8, x8, #0x10
00000000003b3f3c	cmp	x9, x8
00000000003b3f40	b.ne	0x3b3ef4
00000000003b3f44	mov	w20, #0x0
00000000003b3f48	b	0x3b3f58
00000000003b3f4c	mov	w20, #0x0
00000000003b3f50	b	0x3b3f68
00000000003b3f54	mov	w20, #0x1
00000000003b3f58	ldrsb	w8, [sp, #0x1f]
00000000003b3f5c	tbz	w8, #0x1f, 0x3b3f68
00000000003b3f60	ldr	x0, [sp, #0x8]
00000000003b3f64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b3f68	mov	x0, x19
00000000003b3f6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b3f70	mov	x0, x20
00000000003b3f74	ldp	x29, x30, [sp, #0x50]
00000000003b3f78	ldp	x20, x19, [sp, #0x40]
00000000003b3f7c	ldp	x22, x21, [sp, #0x30]
00000000003b3f80	ldp	x24, x23, [sp, #0x20]
00000000003b3f84	add	sp, sp, #0x60
00000000003b3f88	ret
00000000003b3f8c	mov	x20, x0
00000000003b3f90	ldrsb	w8, [sp, #0x1f]
00000000003b3f94	tbz	w8, #0x1f, 0x3b3fa0
00000000003b3f98	ldr	x0, [sp, #0x8]
00000000003b3f9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b3fa0	mov	x0, x19
00000000003b3fa4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b3fa8	mov	x0, x20
00000000003b3fac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::TryGetConnection(cceNode const*, cceNode const*, cceConnection const*&) const`

- **符号原名**：`__ZNK14cceBioMolecule16TryGetConnectionEPK7cceNodeS2_RPK13cceConnection`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000003b3fb0	sub	sp, sp, #0x60
00000000003b3fb4	stp	x24, x23, [sp, #0x20]
00000000003b3fb8	stp	x22, x21, [sp, #0x30]
00000000003b3fbc	stp	x20, x19, [sp, #0x40]
00000000003b3fc0	stp	x29, x30, [sp, #0x50]
00000000003b3fc4	add	x29, sp, #0x50
00000000003b3fc8	mov	x20, x3
00000000003b3fcc	mov	x21, x2
00000000003b3fd0	mov	x22, x1
00000000003b3fd4	mov	x23, x0
00000000003b3fd8	add	x24, x0, #0xb8
00000000003b3fdc	mov	w0, #0x10
00000000003b3fe0	bl	0x889298 ; symbol stub for: __Znwm
00000000003b3fe4	mov	x19, x0
00000000003b3fe8	ldr	x8, [x23, #0xc0]
00000000003b3fec	stp	x24, x8, [x0]
00000000003b3ff0	stp	xzr, xzr, [sp, #0x8]
00000000003b3ff4	str	xzr, [sp, #0x18]
00000000003b3ff8	add	x9, x23, #0xc8
00000000003b3ffc	cmp	x8, x9
00000000003b4000	b.eq	0x3b405c
00000000003b4004	add	x1, sp, #0x8
00000000003b4008	mov	x0, x19
00000000003b400c	mov	x2, x20
00000000003b4010	bl	__ZN44cceOwnerRandomAccessContainerConstEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE13cceConnectionE4NextERS6_RPKS7_
00000000003b4014	ldr	x8, [x20]
00000000003b4018	ldr	x9, [x8, #0x28]
00000000003b401c	cmp	x9, x22
00000000003b4020	b.ne	0x3b4030
00000000003b4024	ldr	x10, [x8, #0x30]
00000000003b4028	cmp	x10, x21
00000000003b402c	b.eq	0x3b4064
00000000003b4030	cmp	x9, x21
00000000003b4034	b.ne	0x3b4044
00000000003b4038	ldr	x8, [x8, #0x30]
00000000003b403c	cmp	x8, x22
00000000003b4040	b.eq	0x3b4064
00000000003b4044	ldp	x8, x9, [x19]
00000000003b4048	add	x8, x8, #0x10
00000000003b404c	cmp	x9, x8
00000000003b4050	b.ne	0x3b4004
00000000003b4054	mov	w20, #0x0
00000000003b4058	b	0x3b4068
00000000003b405c	mov	w20, #0x0
00000000003b4060	b	0x3b4078
00000000003b4064	mov	w20, #0x1
00000000003b4068	ldrsb	w8, [sp, #0x1f]
00000000003b406c	tbz	w8, #0x1f, 0x3b4078
00000000003b4070	ldr	x0, [sp, #0x8]
00000000003b4074	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4078	mov	x0, x19
00000000003b407c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4080	mov	x0, x20
00000000003b4084	ldp	x29, x30, [sp, #0x50]
00000000003b4088	ldp	x20, x19, [sp, #0x40]
00000000003b408c	ldp	x22, x21, [sp, #0x30]
00000000003b4090	ldp	x24, x23, [sp, #0x20]
00000000003b4094	add	sp, sp, #0x60
00000000003b4098	ret
00000000003b409c	mov	x20, x0
00000000003b40a0	ldrsb	w8, [sp, #0x1f]
00000000003b40a4	tbz	w8, #0x1f, 0x3b40b0
00000000003b40a8	ldr	x0, [sp, #0x8]
00000000003b40ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b40b0	mov	x0, x19
00000000003b40b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b40b8	mov	x0, x20
00000000003b40bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::RemoveConnection(cceNode const*, cceNode const*)`

- **符号原名**：`__ZN14cceBioMolecule16RemoveConnectionEPK7cceNodeS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000003b40c0	sub	sp, sp, #0x50
00000000003b40c4	stp	x22, x21, [sp, #0x20]
00000000003b40c8	stp	x20, x19, [sp, #0x30]
00000000003b40cc	stp	x29, x30, [sp, #0x40]
00000000003b40d0	add	x29, sp, #0x40
00000000003b40d4	mov	x21, x2
00000000003b40d8	mov	x22, x1
00000000003b40dc	mov	x20, x0
00000000003b40e0	mov	w0, #0x10
00000000003b40e4	bl	0x889298 ; symbol stub for: __Znwm
00000000003b40e8	mov	x19, x0
00000000003b40ec	ldr	x8, [x20, #0xc0]!
00000000003b40f0	sub	x9, x20, #0x8
00000000003b40f4	stp	x9, x8, [x0]
00000000003b40f8	stp	xzr, xzr, [sp, #0x8]
00000000003b40fc	str	xzr, [sp, #0x18]
00000000003b4100	add	x9, x20, #0x8
00000000003b4104	cmp	x8, x9
00000000003b4108	b.eq	0x3b415c
00000000003b410c	add	x1, sp, #0x8
00000000003b4110	mov	x2, sp
00000000003b4114	mov	x0, x19
00000000003b4118	bl	__ZN39cceOwnerRandomAccessContainerEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE13cceConnectionE4NextERS6_RPS7_
00000000003b411c	ldr	x8, [sp]
00000000003b4120	ldr	x9, [x8, #0x28]
00000000003b4124	cmp	x9, x22
00000000003b4128	b.ne	0x3b4138
00000000003b412c	ldr	x10, [x8, #0x30]
00000000003b4130	cmp	x10, x21
00000000003b4134	b.eq	0x3b4164
00000000003b4138	cmp	x9, x21
00000000003b413c	b.ne	0x3b414c
00000000003b4140	ldr	x8, [x8, #0x30]
00000000003b4144	cmp	x8, x22
00000000003b4148	b.eq	0x3b4164
00000000003b414c	ldp	x8, x9, [x19]
00000000003b4150	add	x8, x8, #0x10
00000000003b4154	cmp	x9, x8
00000000003b4158	b.ne	0x3b410c
00000000003b415c	mov	w20, #0x0
00000000003b4160	b	0x3b4174
00000000003b4164	add	x1, sp, #0x8
00000000003b4168	mov	x0, x20
00000000003b416c	bl	__ZN5boost20ptr_container_detail25associative_ptr_containerINS0_10map_configI13cceConnectionNSt3__13mapINS4_12basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEPvNS4_4lessISB_EENS9_INS4_4pairIKSB_SC_EEEEEELb1EEENS_20heap_clone_allocatorEE5eraseERSG_
00000000003b4170	mov	w20, #0x1
00000000003b4174	ldrsb	w8, [sp, #0x1f]
00000000003b4178	tbz	w8, #0x1f, 0x3b4184
00000000003b417c	ldr	x0, [sp, #0x8]
00000000003b4180	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b4184	mov	x0, x19
00000000003b4188	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b418c	mov	x0, x20
00000000003b4190	ldp	x29, x30, [sp, #0x40]
00000000003b4194	ldp	x20, x19, [sp, #0x30]
00000000003b4198	ldp	x22, x21, [sp, #0x20]
00000000003b419c	add	sp, sp, #0x50
00000000003b41a0	ret
00000000003b41a4	b	0x3b41a8
00000000003b41a8	mov	x20, x0
00000000003b41ac	ldrsb	w8, [sp, #0x1f]
00000000003b41b0	tbz	w8, #0x1f, 0x3b41bc
00000000003b41b4	ldr	x0, [sp, #0x8]
00000000003b41b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b41bc	mov	x0, x19
00000000003b41c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b41c4	mov	x0, x20
00000000003b41c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceBioMolecule::~cceBioMolecule()`

- **符号原名**：`__ZN14cceBioMoleculeD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000003b597c	stp	x20, x19, [sp, #-0x20]!
00000000003b5980	stp	x29, x30, [sp, #0x10]
00000000003b5984	add	x29, sp, #0x10
00000000003b5988	mov	x19, x0
00000000003b598c	adrp	x8, 1554 ; 0x9c7000
00000000003b5990	add	x8, x8, #0xcd0
00000000003b5994	str	x8, [x0]
00000000003b5998	adrp	x8, 1553 ; 0x9c6000
00000000003b599c	add	x8, x8, #0xa10
00000000003b59a0	add	x8, x8, #0x10
00000000003b59a4	str	x8, [x0, #0xb8]
00000000003b59a8	add	x0, x0, #0xc0
00000000003b59ac	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_10map_configI13cceConnectionNSt3__13mapINS4_12basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEPvNS4_4lessISB_EENS9_INS4_4pairIKSB_SC_EEEEEELb1EEENS_20heap_clone_allocatorEED2Ev
00000000003b59b0	adrp	x8, 1553 ; 0x9c6000
00000000003b59b4	add	x8, x8, #0x988
00000000003b59b8	add	x8, x8, #0x10
00000000003b59bc	str	x8, [x19, #0x98]
00000000003b59c0	add	x0, x19, #0xa0
00000000003b59c4	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_10map_configI7cceNodeNSt3__13mapINS4_12basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEPvNS4_4lessISB_EENS9_INS4_4pairIKSB_SC_EEEEEELb1EEENS_20heap_clone_allocatorEED2Ev
00000000003b59c8	mov	x0, x19
00000000003b59cc	ldp	x29, x30, [sp, #0x10]
00000000003b59d0	ldp	x20, x19, [sp], #0x20
00000000003b59d4	b	__ZN8cceGroupD2Ev
```

### `cceBioMolecule::~cceBioMolecule()`

- **符号原名**：`__ZN14cceBioMoleculeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003b5864	stp	x29, x30, [sp, #-0x10]!
00000000003b5868	mov	x29, sp
00000000003b586c	bl	__ZN14cceBioMoleculeD2Ev
00000000003b5870	ldp	x29, x30, [sp], #0x10
00000000003b5874	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`DocumentProperty`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentProperty::~DocumentProperty()` | 16 | Medium |
| `DocumentProperty::operator==(DocumentProperty const&) const` | 79 | Complex |
| `DocumentProperty::CompareByName::operator()(DocumentProperty const&)` | 39 | Complex |
| `DocumentProperty::DocumentProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, DocumentProperty::DocumentPropertyType, DocumentProperty::DocumentPropertyRule)` | 42 | Complex |
| `DocumentProperty::DocumentProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, DocumentProperty::DocumentPropertyType, DocumentProperty::DocumentPropertyRule)` | 1 | Trivial/Inline |
| `DocumentProperty::SetName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `DocumentProperty::SetValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `DocumentProperty::SetType(DocumentProperty::DocumentPropertyType)` | 2 | Trivial/Inline |
| `DocumentProperty::SetRule(DocumentProperty::DocumentPropertyRule)` | 2 | Trivial/Inline |
| `DocumentProperty::Validate() const` | 25 | Medium |
| `DocumentProperty::ValidateType() const` | 94 | Complex |
| `DocumentProperty::ValidateRule() const` | 15 | Medium |
| `DocumentProperty::PropertyTypeToString(DocumentProperty::DocumentPropertyType)` | 42 | Complex |
| `DocumentProperty::PropertyRuleToString(DocumentProperty::DocumentPropertyRule)` | 42 | Complex |
| `DocumentProperty::StringToPropertyType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 110 | Complex |
| `DocumentProperty::StringToPropertyRule(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 110 | Complex |
| `DocumentProperty::CompareByName::operator()(DocumentProperty const&, DocumentProperty const&)` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentProperty::StringToPropertyType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN16DocumentProperty20StringToPropertyTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
00000000001b4cc8	stp	x22, x21, [sp, #-0x30]!
00000000001b4ccc	stp	x20, x19, [sp, #0x10]
00000000001b4cd0	stp	x29, x30, [sp, #0x20]
00000000001b4cd4	add	x29, sp, #0x20
00000000001b4cd8	mov	x19, x0
00000000001b4cdc	ldrb	w21, [x0, #0x17]
00000000001b4ce0	sxtb	w8, w21
00000000001b4ce4	ldr	x9, [x0, #0x8]
00000000001b4ce8	cmp	w8, #0x0
00000000001b4cec	csel	x20, x9, x21, lt
00000000001b4cf0	adrp	x9, 1308 ; 0x6d0000
00000000001b4cf4	add	x9, x9, #0x8f0
00000000001b4cf8	ldrb	w10, [x9, #0xf]
00000000001b4cfc	sxtb	w8, w10
00000000001b4d00	ldr	x9, [x9]
00000000001b4d04	cmp	w8, #0x0
00000000001b4d08	csel	x9, x9, x10, lt
00000000001b4d0c	cmp	x20, x9
00000000001b4d10	b.ne	0x1b4d6c
00000000001b4d14	adrp	x9, 1308 ; 0x6d0000
00000000001b4d18	add	x9, x9, #0x8e8
00000000001b4d1c	ldr	x10, [x9]
00000000001b4d20	cmp	w8, #0x0
00000000001b4d24	csel	x1, x10, x9, lt
00000000001b4d28	tbnz	w21, #0x7, 0x1b4d5c
00000000001b4d2c	cbz	x20, 0x1b4dd8
00000000001b4d30	mov	x8, x19
00000000001b4d34	mov	x9, x21
00000000001b4d38	ldrb	w10, [x8]
00000000001b4d3c	ldrb	w11, [x1]
00000000001b4d40	cmp	w10, w11
00000000001b4d44	b.ne	0x1b4d6c
00000000001b4d48	add	x8, x8, #0x1
00000000001b4d4c	add	x1, x1, #0x1
00000000001b4d50	subs	x9, x9, #0x1
00000000001b4d54	b.ne	0x1b4d38
00000000001b4d58	b	0x1b4dd8
00000000001b4d5c	ldr	x0, [x19]
00000000001b4d60	mov	x2, x20
00000000001b4d64	bl	0x575e84 ; symbol stub for: _memcmp
00000000001b4d68	cbz	w0, 0x1b4dd8
00000000001b4d6c	adrp	x9, 1308 ; 0x6d0000
00000000001b4d70	add	x9, x9, #0x908
00000000001b4d74	ldrb	w10, [x9, #0xf]
00000000001b4d78	sxtb	w8, w10
00000000001b4d7c	ldr	x9, [x9]
00000000001b4d80	cmp	w8, #0x0
00000000001b4d84	csel	x9, x9, x10, lt
00000000001b4d88	cmp	x20, x9
00000000001b4d8c	b.ne	0x1b4df0
00000000001b4d90	adrp	x9, 1308 ; 0x6d0000
00000000001b4d94	add	x9, x9, #0x900
00000000001b4d98	ldr	x10, [x9]
00000000001b4d9c	cmp	w8, #0x0
00000000001b4da0	csel	x1, x10, x9, lt
00000000001b4da4	tbnz	w21, #0x7, 0x1b4de0
00000000001b4da8	cbz	x20, 0x1b4e64
00000000001b4dac	mov	x8, x19
00000000001b4db0	mov	x9, x21
00000000001b4db4	ldrb	w10, [x8]
00000000001b4db8	ldrb	w11, [x1]
00000000001b4dbc	cmp	w10, w11
00000000001b4dc0	b.ne	0x1b4df0
00000000001b4dc4	add	x8, x8, #0x1
00000000001b4dc8	add	x1, x1, #0x1
00000000001b4dcc	subs	x9, x9, #0x1
00000000001b4dd0	b.ne	0x1b4db4
00000000001b4dd4	b	0x1b4e64
00000000001b4dd8	mov	w0, #0x1
00000000001b4ddc	b	0x1b4e70
00000000001b4de0	ldr	x0, [x19]
00000000001b4de4	mov	x2, x20
00000000001b4de8	bl	0x575e84 ; symbol stub for: _memcmp
00000000001b4dec	cbz	w0, 0x1b4e70
00000000001b4df0	adrp	x9, 1308 ; 0x6d0000
00000000001b4df4	add	x9, x9, #0x920
00000000001b4df8	ldrb	w10, [x9, #0xf]
00000000001b4dfc	sxtb	w8, w10
00000000001b4e00	ldr	x9, [x9]
00000000001b4e04	cmp	w8, #0x0
00000000001b4e08	csel	x9, x9, x10, lt
00000000001b4e0c	cmp	x20, x9
00000000001b4e10	b.ne	0x1b4e64
00000000001b4e14	adrp	x9, 1308 ; 0x6d0000
00000000001b4e18	add	x9, x9, #0x918
00000000001b4e1c	ldr	x10, [x9]
00000000001b4e20	cmp	w8, #0x0
00000000001b4e24	csel	x1, x10, x9, lt
00000000001b4e28	tbnz	w21, #0x7, 0x1b4e54
00000000001b4e2c	cbz	x20, 0x1b4e6c
00000000001b4e30	ldrb	w8, [x19]
00000000001b4e34	ldrb	w9, [x1]
00000000001b4e38	cmp	w8, w9
00000000001b4e3c	b.ne	0x1b4e64
00000000001b4e40	add	x19, x19, #0x1
00000000001b4e44	add	x1, x1, #0x1
00000000001b4e48	subs	x21, x21, #0x1
00000000001b4e4c	b.ne	0x1b4e30
00000000001b4e50	b	0x1b4e6c
00000000001b4e54	ldr	x0, [x19]
00000000001b4e58	mov	x2, x20
00000000001b4e5c	bl	0x575e84 ; symbol stub for: _memcmp
00000000001b4e60	cbz	w0, 0x1b4e6c
00000000001b4e64	mov	w0, #0x0
00000000001b4e68	b	0x1b4e70
00000000001b4e6c	mov	w0, #0x2
00000000001b4e70	ldp	x29, x30, [sp, #0x20]
00000000001b4e74	ldp	x20, x19, [sp, #0x10]
00000000001b4e78	ldp	x22, x21, [sp], #0x30
00000000001b4e7c	ret
```

### `DocumentProperty::StringToPropertyRule(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN16DocumentProperty20StringToPropertyRuleERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
00000000001b4e80	stp	x22, x21, [sp, #-0x30]!
00000000001b4e84	stp	x20, x19, [sp, #0x10]
00000000001b4e88	stp	x29, x30, [sp, #0x20]
00000000001b4e8c	add	x29, sp, #0x20
00000000001b4e90	mov	x19, x0
00000000001b4e94	ldrb	w21, [x0, #0x17]
00000000001b4e98	sxtb	w8, w21
00000000001b4e9c	ldr	x9, [x0, #0x8]
00000000001b4ea0	cmp	w8, #0x0
00000000001b4ea4	csel	x20, x9, x21, lt
00000000001b4ea8	adrp	x9, 1308 ; 0x6d0000
00000000001b4eac	add	x9, x9, #0x938
00000000001b4eb0	ldrb	w10, [x9, #0xf]
00000000001b4eb4	sxtb	w8, w10
00000000001b4eb8	ldr	x9, [x9]
00000000001b4ebc	cmp	w8, #0x0
00000000001b4ec0	csel	x9, x9, x10, lt
00000000001b4ec4	cmp	x20, x9
00000000001b4ec8	b.ne	0x1b4f24
00000000001b4ecc	adrp	x9, 1308 ; 0x6d0000
00000000001b4ed0	add	x9, x9, #0x930
00000000001b4ed4	ldr	x10, [x9]
00000000001b4ed8	cmp	w8, #0x0
00000000001b4edc	csel	x1, x10, x9, lt
00000000001b4ee0	tbnz	w21, #0x7, 0x1b4f14
00000000001b4ee4	cbz	x20, 0x1b501c
00000000001b4ee8	mov	x8, x19
00000000001b4eec	mov	x9, x21
00000000001b4ef0	ldrb	w10, [x8]
00000000001b4ef4	ldrb	w11, [x1]
00000000001b4ef8	cmp	w10, w11
00000000001b4efc	b.ne	0x1b4f24
00000000001b4f00	add	x8, x8, #0x1
00000000001b4f04	add	x1, x1, #0x1
00000000001b4f08	subs	x9, x9, #0x1
00000000001b4f0c	b.ne	0x1b4ef0
00000000001b4f10	b	0x1b501c
00000000001b4f14	ldr	x0, [x19]
00000000001b4f18	mov	x2, x20
00000000001b4f1c	bl	0x575e84 ; symbol stub for: _memcmp
00000000001b4f20	cbz	w0, 0x1b5028
00000000001b4f24	adrp	x9, 1308 ; 0x6d0000
00000000001b4f28	add	x9, x9, #0x950
00000000001b4f2c	ldrb	w10, [x9, #0xf]
00000000001b4f30	sxtb	w8, w10
00000000001b4f34	ldr	x9, [x9]
00000000001b4f38	cmp	w8, #0x0
00000000001b4f3c	csel	x9, x9, x10, lt
00000000001b4f40	cmp	x20, x9
00000000001b4f44	b.ne	0x1b4fa0
00000000001b4f48	adrp	x9, 1308 ; 0x6d0000
00000000001b4f4c	add	x9, x9, #0x948
00000000001b4f50	ldr	x10, [x9]
00000000001b4f54	cmp	w8, #0x0
00000000001b4f58	csel	x1, x10, x9, lt
00000000001b4f5c	tbnz	w21, #0x7, 0x1b4f90
00000000001b4f60	cbz	x20, 0x1b5004
00000000001b4f64	mov	x8, x19
00000000001b4f68	mov	x9, x21
00000000001b4f6c	ldrb	w10, [x8]
00000000001b4f70	ldrb	w11, [x1]
00000000001b4f74	cmp	w10, w11
00000000001b4f78	b.ne	0x1b4fa0
00000000001b4f7c	add	x8, x8, #0x1
00000000001b4f80	add	x1, x1, #0x1
00000000001b4f84	subs	x9, x9, #0x1
00000000001b4f88	b.ne	0x1b4f6c
00000000001b4f8c	b	0x1b5004
00000000001b4f90	ldr	x0, [x19]
00000000001b4f94	mov	x2, x20
00000000001b4f98	bl	0x575e84 ; symbol stub for: _memcmp
00000000001b4f9c	cbz	w0, 0x1b5004
00000000001b4fa0	adrp	x9, 1308 ; 0x6d0000
00000000001b4fa4	add	x9, x9, #0x968
00000000001b4fa8	ldrb	w10, [x9, #0xf]
00000000001b4fac	sxtb	w8, w10
00000000001b4fb0	ldr	x9, [x9]
00000000001b4fb4	cmp	w8, #0x0
00000000001b4fb8	csel	x9, x9, x10, lt
00000000001b4fbc	cmp	x20, x9
00000000001b4fc0	b.ne	0x1b501c
00000000001b4fc4	adrp	x9, 1308 ; 0x6d0000
00000000001b4fc8	add	x9, x9, #0x960
00000000001b4fcc	ldr	x10, [x9]
00000000001b4fd0	cmp	w8, #0x0
00000000001b4fd4	csel	x1, x10, x9, lt
00000000001b4fd8	tbnz	w21, #0x7, 0x1b500c
00000000001b4fdc	cbz	x20, 0x1b5024
00000000001b4fe0	ldrb	w8, [x19]
00000000001b4fe4	ldrb	w9, [x1]
00000000001b4fe8	cmp	w8, w9
00000000001b4fec	b.ne	0x1b501c
00000000001b4ff0	add	x19, x19, #0x1
00000000001b4ff4	add	x1, x1, #0x1
00000000001b4ff8	subs	x21, x21, #0x1
00000000001b4ffc	b.ne	0x1b4fe0
00000000001b5000	b	0x1b5024
00000000001b5004	mov	w0, #0x1
00000000001b5008	b	0x1b5028
00000000001b500c	ldr	x0, [x19]
00000000001b5010	mov	x2, x20
00000000001b5014	bl	0x575e84 ; symbol stub for: _memcmp
00000000001b5018	cbz	w0, 0x1b5024
00000000001b501c	mov	w0, #0x0
00000000001b5020	b	0x1b5028
00000000001b5024	mov	w0, #0x2
00000000001b5028	ldp	x29, x30, [sp, #0x20]
00000000001b502c	ldp	x20, x19, [sp, #0x10]
00000000001b5030	ldp	x22, x21, [sp], #0x30
00000000001b5034	ret
```

### `DocumentProperty::ValidateType() const`

- **符号原名**：`__ZNK16DocumentProperty12ValidateTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000001b49c4	sub	sp, sp, #0x40
00000000001b49c8	stp	x20, x19, [sp, #0x20]
00000000001b49cc	stp	x29, x30, [sp, #0x30]
00000000001b49d0	add	x29, sp, #0x30
00000000001b49d4	ldrsb	w9, [x0, #0x2f]
00000000001b49d8	and	x8, x9, #0xff
00000000001b49dc	tbnz	w9, #0x1f, 0x1b49ec
00000000001b49e0	mov	x9, x8
00000000001b49e4	cbnz	x9, 0x1b49f4
00000000001b49e8	b	0x1b4aac
00000000001b49ec	ldr	x9, [x0, #0x20]
00000000001b49f0	cbz	x9, 0x1b4aac
00000000001b49f4	add	x9, x0, #0x18
00000000001b49f8	ldr	w10, [x0, #0x30]
00000000001b49fc	cmp	w10, #0x2
00000000001b4a00	b.eq	0x1b4a78
00000000001b4a04	cmp	w10, #0x1
00000000001b4a08	b.ne	0x1b4aac
00000000001b4a0c	sxtb	w8, w8
00000000001b4a10	ldr	x10, [x9]
00000000001b4a14	cmp	w8, #0x0
00000000001b4a18	csel	x19, x10, x9, lt
00000000001b4a1c	str	xzr, [sp]
00000000001b4a20	mov	x0, x19
00000000001b4a24	bl	0x5762c8 ; symbol stub for: _strlen
00000000001b4a28	add	x8, x19, x0
00000000001b4a2c	stp	x19, x8, [sp, #0x8]
00000000001b4a30	add	x0, sp, #0x8
00000000001b4a34	mov	x1, sp
00000000001b4a38	bl	__ZN5boost6detail5lcast16to_target_streamIcNSt3__111char_traitsIcEEE10shr_signedIxEEbRT_
00000000001b4a3c	tbnz	w0, #0x0, 0x1b4aac
00000000001b4a40	add	x0, sp, #0x8
00000000001b4a44	bl	0x575920 ; symbol stub for: __ZNSt8bad_castC2Ev
00000000001b4a48	adrp	x8, 1223 ; 0x67b000
00000000001b4a4c	add	x8, x8, #0xaf8
00000000001b4a50	adrp	x9, 1222 ; 0x67a000
00000000001b4a54	ldr	x9, [x9, #0x950] ; literal pool symbol address: __ZTIPKc
00000000001b4a58	add	x8, x8, #0x10
00000000001b4a5c	stp	x8, x9, [sp, #0x8]
00000000001b4a60	adrp	x8, 1222 ; 0x67a000
00000000001b4a64	ldr	x8, [x8, #0x9c8] ; literal pool symbol address: __ZTIx
00000000001b4a68	str	x8, [sp, #0x18]
00000000001b4a6c	add	x0, sp, #0x8
00000000001b4a70	bl	__ZN5boost15throw_exceptionINS_16bad_lexical_castEEEvRKT_
00000000001b4a74	b	0x1b4af4
00000000001b4a78	sxtb	w8, w8
00000000001b4a7c	ldr	x10, [x9]
00000000001b4a80	cmp	w8, #0x0
00000000001b4a84	csel	x19, x10, x9, lt
00000000001b4a88	str	xzr, [sp]
00000000001b4a8c	mov	x0, x19
00000000001b4a90	bl	0x5762c8 ; symbol stub for: _strlen
00000000001b4a94	add	x8, x19, x0
00000000001b4a98	stp	x19, x8, [sp, #0x8]
00000000001b4a9c	add	x0, sp, #0x8
00000000001b4aa0	mov	x1, sp
00000000001b4aa4	bl	__ZN5boost6detail5lcast16to_target_streamIcNSt3__111char_traitsIcEEE30float_types_converter_internalIdEEbRT_
00000000001b4aa8	tbz	w0, #0x0, 0x1b4ac0
00000000001b4aac	mov	w0, #0x0
00000000001b4ab0	ldp	x29, x30, [sp, #0x30]
00000000001b4ab4	ldp	x20, x19, [sp, #0x20]
00000000001b4ab8	add	sp, sp, #0x40
00000000001b4abc	ret
00000000001b4ac0	add	x0, sp, #0x8
00000000001b4ac4	bl	0x575920 ; symbol stub for: __ZNSt8bad_castC2Ev
00000000001b4ac8	adrp	x8, 1223 ; 0x67b000
00000000001b4acc	add	x8, x8, #0xaf8
00000000001b4ad0	adrp	x9, 1222 ; 0x67a000
00000000001b4ad4	ldr	x9, [x9, #0x950] ; literal pool symbol address: __ZTIPKc
00000000001b4ad8	add	x8, x8, #0x10
00000000001b4adc	stp	x8, x9, [sp, #0x8]
00000000001b4ae0	adrp	x8, 1222 ; 0x67a000
00000000001b4ae4	ldr	x8, [x8, #0x990] ; literal pool symbol address: __ZTId
00000000001b4ae8	str	x8, [sp, #0x18]
00000000001b4aec	add	x0, sp, #0x8
00000000001b4af0	bl	__ZN5boost15throw_exceptionINS_16bad_lexical_castEEEvRKT_
00000000001b4af4	brk	#0x1
00000000001b4af8	b	0x1b4afc
00000000001b4afc	mov	x20, x1
00000000001b4b00	mov	x19, x0
00000000001b4b04	add	x0, sp, #0x8
00000000001b4b08	bl	0x57592c ; symbol stub for: __ZNSt8bad_castD2Ev
00000000001b4b0c	b	0x1b4b1c
00000000001b4b10	b	0x1b4b14
00000000001b4b14	mov	x20, x1
00000000001b4b18	mov	x19, x0
00000000001b4b1c	mov	x0, x19
00000000001b4b20	cmp	w20, #0x1
00000000001b4b24	b.ne	0x1b4b38
00000000001b4b28	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000001b4b2c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000001b4b30	mov	w0, #0x1
00000000001b4b34	b	0x1b4ab0
00000000001b4b38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentProperty::operator==(DocumentProperty const&) const`

- **符号原名**：`__ZNK16DocumentPropertyeqERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
000000000018b1f8	stp	x20, x19, [sp, #-0x20]!
000000000018b1fc	stp	x29, x30, [sp, #0x10]
000000000018b200	add	x29, sp, #0x10
000000000018b204	ldrb	w8, [x0, #0x17]
000000000018b208	sxtb	w9, w8
000000000018b20c	ldr	x10, [x0, #0x8]
000000000018b210	cmp	w9, #0x0
000000000018b214	csel	x2, x10, x8, lt
000000000018b218	ldrb	w10, [x1, #0x17]
000000000018b21c	sxtb	w9, w10
000000000018b220	ldr	x11, [x1, #0x8]
000000000018b224	cmp	w9, #0x0
000000000018b228	csel	x10, x11, x10, lt
000000000018b22c	cmp	x2, x10
000000000018b230	b.ne	0x18b324
000000000018b234	mov	x19, x1
000000000018b238	mov	x20, x0
000000000018b23c	ldr	x10, [x1]
000000000018b240	cmp	w9, #0x0
000000000018b244	csel	x1, x10, x1, lt
000000000018b248	tbnz	w8, #0x7, 0x18b278
000000000018b24c	cbz	x2, 0x18b284
000000000018b250	mov	x9, x20
000000000018b254	ldrb	w10, [x9]
000000000018b258	ldrb	w11, [x1]
000000000018b25c	cmp	w10, w11
000000000018b260	b.ne	0x18b324
000000000018b264	add	x9, x9, #0x1
000000000018b268	add	x1, x1, #0x1
000000000018b26c	subs	x8, x8, #0x1
000000000018b270	b.ne	0x18b254
000000000018b274	b	0x18b284
000000000018b278	ldr	x0, [x20]
000000000018b27c	bl	0x575e84 ; symbol stub for: _memcmp
000000000018b280	cbnz	w0, 0x18b324
000000000018b284	ldrb	w8, [x20, #0x2f]
000000000018b288	sxtb	w9, w8
000000000018b28c	ldr	x10, [x20, #0x20]
000000000018b290	cmp	w9, #0x0
000000000018b294	csel	x2, x10, x8, lt
000000000018b298	ldrb	w9, [x19, #0x2f]
000000000018b29c	sxtb	w10, w9
000000000018b2a0	ldr	x11, [x19, #0x20]
000000000018b2a4	cmp	w10, #0x0
000000000018b2a8	csel	x9, x11, x9, lt
000000000018b2ac	cmp	x2, x9
000000000018b2b0	b.ne	0x18b324
000000000018b2b4	add	x9, x20, #0x18
000000000018b2b8	mov	x11, x19
000000000018b2bc	ldr	x12, [x11, #0x18]!
000000000018b2c0	cmp	w10, #0x0
000000000018b2c4	csel	x1, x12, x11, lt
000000000018b2c8	tbnz	w8, #0x7, 0x18b2f4
000000000018b2cc	cbz	x2, 0x18b300
000000000018b2d0	ldrb	w10, [x9]
000000000018b2d4	ldrb	w11, [x1]
000000000018b2d8	cmp	w10, w11
000000000018b2dc	b.ne	0x18b324
000000000018b2e0	add	x9, x9, #0x1
000000000018b2e4	add	x1, x1, #0x1
000000000018b2e8	subs	x8, x8, #0x1
000000000018b2ec	b.ne	0x18b2d0
000000000018b2f0	b	0x18b300
000000000018b2f4	ldr	x0, [x9]
000000000018b2f8	bl	0x575e84 ; symbol stub for: _memcmp
000000000018b2fc	cbnz	w0, 0x18b324
000000000018b300	ldr	w8, [x20, #0x30]
000000000018b304	ldr	w9, [x19, #0x30]
000000000018b308	cmp	w8, w9
000000000018b30c	b.ne	0x18b324
000000000018b310	ldr	w8, [x20, #0x34]
000000000018b314	ldr	w9, [x19, #0x34]
000000000018b318	cmp	w8, w9
000000000018b31c	cset	w0, eq
000000000018b320	b	0x18b328
000000000018b324	mov	w0, #0x0
000000000018b328	ldp	x29, x30, [sp, #0x10]
000000000018b32c	ldp	x20, x19, [sp], #0x20
000000000018b330	ret
```

### `DocumentProperty::DocumentProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, DocumentProperty::DocumentPropertyType, DocumentProperty::DocumentPropertyRule)`

- **符号原名**：`__ZN16DocumentPropertyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_20DocumentPropertyTypeENS_20DocumentPropertyRuleE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000001b4898	stp	x22, x21, [sp, #-0x30]!
00000000001b489c	stp	x20, x19, [sp, #0x10]
00000000001b48a0	stp	x29, x30, [sp, #0x20]
00000000001b48a4	add	x29, sp, #0x20
00000000001b48a8	mov	x20, x4
00000000001b48ac	mov	x21, x3
00000000001b48b0	mov	x22, x2
00000000001b48b4	mov	x19, x0
00000000001b48b8	ldrsb	w8, [x1, #0x17]
00000000001b48bc	tbnz	w8, #0x1f, 0x1b48d4
00000000001b48c0	ldr	q0, [x1]
00000000001b48c4	ldr	x8, [x1, #0x10]
00000000001b48c8	str	x8, [x19, #0x10]
00000000001b48cc	str	q0, [x19]
00000000001b48d0	b	0x1b48e4
00000000001b48d4	ldp	x8, x2, [x1]
00000000001b48d8	mov	x0, x19
00000000001b48dc	mov	x1, x8
00000000001b48e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001b48e4	add	x0, x19, #0x18
00000000001b48e8	ldrsb	w8, [x22, #0x17]
00000000001b48ec	tbnz	w8, #0x1f, 0x1b4904
00000000001b48f0	ldr	q0, [x22]
00000000001b48f4	ldr	x8, [x22, #0x10]
00000000001b48f8	str	x8, [x0, #0x10]
00000000001b48fc	str	q0, [x0]
00000000001b4900	b	0x1b490c
00000000001b4904	ldp	x1, x2, [x22]
00000000001b4908	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001b490c	stp	w21, w20, [x19, #0x30]
00000000001b4910	mov	x0, x19
00000000001b4914	ldp	x29, x30, [sp, #0x20]
00000000001b4918	ldp	x20, x19, [sp, #0x10]
00000000001b491c	ldp	x22, x21, [sp], #0x30
00000000001b4920	ret
00000000001b4924	mov	x20, x0
00000000001b4928	ldrsb	w8, [x19, #0x17]
00000000001b492c	tbz	w8, #0x1f, 0x1b4938
00000000001b4930	ldr	x0, [x19]
00000000001b4934	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b4938	mov	x0, x20
00000000001b493c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentProperty::PropertyTypeToString(DocumentProperty::DocumentPropertyType)`

- **符号原名**：`__ZN16DocumentProperty20PropertyTypeToStringENS_20DocumentPropertyTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000001b4b78	cbz	w0, 0x1b4ba4
00000000001b4b7c	cmp	w0, #0x2
00000000001b4b80	b.eq	0x1b4bbc
00000000001b4b84	cmp	w0, #0x1
00000000001b4b88	b.ne	0x1b4be4
00000000001b4b8c	adrp	x9, 1308 ; 0x6d0000
00000000001b4b90	ldrsb	w9, [x9, #0x8ff]
00000000001b4b94	tbnz	w9, #0x1f, 0x1b4bf4
00000000001b4b98	adrp	x9, 1308 ; 0x6d0000
00000000001b4b9c	add	x9, x9, #0x8e8
00000000001b4ba0	b	0x1b4bd0
00000000001b4ba4	adrp	x9, 1308 ; 0x6d0000
00000000001b4ba8	ldrsb	w9, [x9, #0x917]
00000000001b4bac	tbnz	w9, #0x1f, 0x1b4c00
00000000001b4bb0	adrp	x9, 1308 ; 0x6d0000
00000000001b4bb4	add	x9, x9, #0x900
00000000001b4bb8	b	0x1b4bd0
00000000001b4bbc	adrp	x9, 1308 ; 0x6d0000
00000000001b4bc0	ldrsb	w9, [x9, #0x92f]
00000000001b4bc4	tbnz	w9, #0x1f, 0x1b4c0c
00000000001b4bc8	adrp	x9, 1308 ; 0x6d0000
00000000001b4bcc	add	x9, x9, #0x918
00000000001b4bd0	ldr	q0, [x9]
00000000001b4bd4	str	q0, [x8]
00000000001b4bd8	ldr	x9, [x9, #0x10]
00000000001b4bdc	str	x9, [x8, #0x10]
00000000001b4be0	ret
00000000001b4be4	adrp	x1, 1120 ; 0x614000
00000000001b4be8	add	x1, x1, #0xcff ; literal pool for: ""
00000000001b4bec	mov	x0, x8
00000000001b4bf0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b4bf4	adrp	x9, 1308 ; 0x6d0000
00000000001b4bf8	add	x9, x9, #0x8e8
00000000001b4bfc	b	0x1b4c14
00000000001b4c00	adrp	x9, 1308 ; 0x6d0000
00000000001b4c04	add	x9, x9, #0x900
00000000001b4c08	b	0x1b4c14
00000000001b4c0c	adrp	x9, 1308 ; 0x6d0000
00000000001b4c10	add	x9, x9, #0x918
00000000001b4c14	ldp	x1, x2, [x9]
00000000001b4c18	mov	x0, x8
00000000001b4c1c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `DocumentProperty::PropertyRuleToString(DocumentProperty::DocumentPropertyRule)`

- **符号原名**：`__ZN16DocumentProperty20PropertyRuleToStringENS_20DocumentPropertyRuleE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000001b4c20	cmp	w0, #0x2
00000000001b4c24	b.eq	0x1b4c4c
00000000001b4c28	cmp	w0, #0x1
00000000001b4c2c	b.eq	0x1b4c64
00000000001b4c30	cbnz	w0, 0x1b4c8c
00000000001b4c34	adrp	x9, 1308 ; 0x6d0000
00000000001b4c38	ldrsb	w9, [x9, #0x947]
00000000001b4c3c	tbnz	w9, #0x1f, 0x1b4c9c
00000000001b4c40	adrp	x9, 1308 ; 0x6d0000
00000000001b4c44	add	x9, x9, #0x930
00000000001b4c48	b	0x1b4c78
00000000001b4c4c	adrp	x9, 1308 ; 0x6d0000
00000000001b4c50	ldrsb	w9, [x9, #0x977]
00000000001b4c54	tbnz	w9, #0x1f, 0x1b4ca8
00000000001b4c58	adrp	x9, 1308 ; 0x6d0000
00000000001b4c5c	add	x9, x9, #0x960
00000000001b4c60	b	0x1b4c78
00000000001b4c64	adrp	x9, 1308 ; 0x6d0000
00000000001b4c68	ldrsb	w9, [x9, #0x95f]
00000000001b4c6c	tbnz	w9, #0x1f, 0x1b4cb4
00000000001b4c70	adrp	x9, 1308 ; 0x6d0000
00000000001b4c74	add	x9, x9, #0x948
00000000001b4c78	ldr	q0, [x9]
00000000001b4c7c	str	q0, [x8]
00000000001b4c80	ldr	x9, [x9, #0x10]
00000000001b4c84	str	x9, [x8, #0x10]
00000000001b4c88	ret
00000000001b4c8c	adrp	x1, 1120 ; 0x614000
00000000001b4c90	add	x1, x1, #0xcff ; literal pool for: ""
00000000001b4c94	mov	x0, x8
00000000001b4c98	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b4c9c	adrp	x9, 1308 ; 0x6d0000
00000000001b4ca0	add	x9, x9, #0x930
00000000001b4ca4	b	0x1b4cbc
00000000001b4ca8	adrp	x9, 1308 ; 0x6d0000
00000000001b4cac	add	x9, x9, #0x960
00000000001b4cb0	b	0x1b4cbc
00000000001b4cb4	adrp	x9, 1308 ; 0x6d0000
00000000001b4cb8	add	x9, x9, #0x948
00000000001b4cbc	ldp	x1, x2, [x9]
00000000001b4cc0	mov	x0, x8
00000000001b4cc4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `DocumentProperty::CompareByName::operator()(DocumentProperty const&)`

- **符号原名**：`__ZN16DocumentProperty13CompareByNameclERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
000000000018b450	stp	x29, x30, [sp, #-0x10]!
000000000018b454	mov	x29, sp
000000000018b458	ldrb	w9, [x1, #0x17]
000000000018b45c	sxtb	w8, w9
000000000018b460	ldr	x10, [x1, #0x8]
000000000018b464	cmp	w8, #0x0
000000000018b468	csel	x2, x10, x9, lt
000000000018b46c	ldrb	w10, [x0, #0x17]
000000000018b470	sxtb	w8, w10
000000000018b474	ldr	x11, [x0, #0x8]
000000000018b478	cmp	w8, #0x0
000000000018b47c	csel	x10, x11, x10, lt
000000000018b480	cmp	x2, x10
000000000018b484	b.ne	0x18b4c0
000000000018b488	ldr	x10, [x0]
000000000018b48c	cmp	w8, #0x0
000000000018b490	csel	x8, x10, x0, lt
000000000018b494	tbnz	w9, #0x7, 0x18b4c8
000000000018b498	cbz	x2, 0x18b4e0
000000000018b49c	sub	x9, x9, #0x1
000000000018b4a0	ldrb	w10, [x1], #0x1
000000000018b4a4	ldrb	w11, [x8], #0x1
000000000018b4a8	cmp	w10, w11
000000000018b4ac	cset	w0, eq
000000000018b4b0	ccmp	x9, #0x0, #0x4, eq
000000000018b4b4	sub	x9, x9, #0x1
000000000018b4b8	b.ne	0x18b4a0
000000000018b4bc	b	0x18b4e4
000000000018b4c0	mov	w0, #0x0
000000000018b4c4	b	0x18b4e4
000000000018b4c8	ldr	x0, [x1]
000000000018b4cc	mov	x1, x8
000000000018b4d0	bl	0x575e84 ; symbol stub for: _memcmp
000000000018b4d4	cmp	w0, #0x0
000000000018b4d8	cset	w0, eq
000000000018b4dc	b	0x18b4e4
000000000018b4e0	mov	w0, #0x1
000000000018b4e4	ldp	x29, x30, [sp], #0x10
000000000018b4e8	ret
```

### `DocumentProperty::CompareByName::operator()(DocumentProperty const&, DocumentProperty const&)`

- **符号原名**：`__ZN16DocumentProperty13CompareByNameclERKS_S2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000003dca38	stp	x20, x19, [sp, #-0x20]!
00000000003dca3c	stp	x29, x30, [sp, #0x10]
00000000003dca40	add	x29, sp, #0x10
00000000003dca44	ldrb	w8, [x2, #0x17]
00000000003dca48	sxtb	w9, w8
00000000003dca4c	ldp	x10, x11, [x2]
00000000003dca50	ldrb	w12, [x1, #0x17]
00000000003dca54	sxtb	w13, w12
00000000003dca58	ldp	x15, x14, [x1]
00000000003dca5c	cmp	w13, #0x0
00000000003dca60	csel	x19, x14, x12, lt
00000000003dca64	csel	x0, x15, x1, lt
00000000003dca68	cmp	w9, #0x0
00000000003dca6c	csel	x20, x11, x8, lt
00000000003dca70	csel	x1, x10, x2, lt
00000000003dca74	cmp	x20, x19
00000000003dca78	csel	x2, x20, x19, lo
00000000003dca7c	bl	0x575e84 ; symbol stub for: _memcmp
00000000003dca80	cmp	x19, x20
00000000003dca84	cset	w8, lo
00000000003dca88	cmp	w0, #0x0
00000000003dca8c	cset	w9, lt
00000000003dca90	csel	w0, w8, w9, eq
00000000003dca94	ldp	x29, x30, [sp, #0x10]
00000000003dca98	ldp	x20, x19, [sp], #0x20
00000000003dca9c	ret
```

### `DocumentProperty::Validate() const`

- **符号原名**：`__ZNK16DocumentProperty8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000001b4960	stp	x20, x19, [sp, #-0x20]!
00000000001b4964	stp	x29, x30, [sp, #0x10]
00000000001b4968	add	x29, sp, #0x10
00000000001b496c	mov	x19, x0
00000000001b4970	bl	__ZNK16DocumentProperty12ValidateTypeEv
00000000001b4974	cbz	w0, 0x1b4980
00000000001b4978	mov	w0, #0x1
00000000001b497c	b	0x1b49b8
00000000001b4980	ldrsb	w8, [x19, #0x2f]
00000000001b4984	tbnz	w8, #0x1f, 0x1b4998
00000000001b4988	and	x8, x8, #0xff
00000000001b498c	cbz	x8, 0x1b49a0
00000000001b4990	mov	w0, #0x0
00000000001b4994	b	0x1b49b8
00000000001b4998	ldr	x8, [x19, #0x20]
00000000001b499c	cbnz	x8, 0x1b4990
00000000001b49a0	ldr	w8, [x19, #0x34]
00000000001b49a4	mov	w9, #0x3
00000000001b49a8	cmp	w8, #0x1
00000000001b49ac	csel	w9, w9, wzr, eq
00000000001b49b0	cmp	w8, #0x2
00000000001b49b4	csel	w0, w8, w9, eq
00000000001b49b8	ldp	x29, x30, [sp, #0x10]
00000000001b49bc	ldp	x20, x19, [sp], #0x20
00000000001b49c0	ret
```

### `DocumentProperty::~DocumentProperty()`

- **符号原名**：`__ZN16DocumentPropertyD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000018a074	stp	x20, x19, [sp, #-0x20]!
000000000018a078	stp	x29, x30, [sp, #0x10]
000000000018a07c	add	x29, sp, #0x10
000000000018a080	mov	x19, x0
000000000018a084	ldrsb	w8, [x0, #0x2f]
000000000018a088	tbz	w8, #0x1f, 0x18a094
000000000018a08c	ldr	x0, [x19, #0x18]
000000000018a090	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018a094	ldrsb	w8, [x19, #0x17]
000000000018a098	tbz	w8, #0x1f, 0x18a0a4
000000000018a09c	ldr	x0, [x19]
000000000018a0a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018a0a4	mov	x0, x19
000000000018a0a8	ldp	x29, x30, [sp, #0x10]
000000000018a0ac	ldp	x20, x19, [sp], #0x20
000000000018a0b0	ret
```

### `DocumentProperty::ValidateRule() const`

- **符号原名**：`__ZNK16DocumentProperty12ValidateRuleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001b4b3c	ldrsb	w8, [x0, #0x2f]
00000000001b4b40	tbnz	w8, #0x1f, 0x1b4b54
00000000001b4b44	and	x8, x8, #0xff
00000000001b4b48	cbz	x8, 0x1b4b5c
00000000001b4b4c	mov	w0, #0x0
00000000001b4b50	ret
00000000001b4b54	ldr	x8, [x0, #0x20]
00000000001b4b58	cbnz	x8, 0x1b4b4c
00000000001b4b5c	ldr	w8, [x0, #0x34]
00000000001b4b60	mov	w9, #0x3
00000000001b4b64	cmp	w8, #0x1
00000000001b4b68	csel	w9, w9, wzr, eq
00000000001b4b6c	cmp	w8, #0x2
00000000001b4b70	csel	w0, w8, w9, eq
00000000001b4b74	ret
```


# 类反汇编规范：`XMLBasedObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `XMLBasedObject::GetContent() const` | 2 | Trivial/Inline |
| `XMLBasedObject::GetAuxData() const` | 2 | Trivial/Inline |
| `XMLBasedObject::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 2 | Trivial/Inline |
| `XMLBasedObject::ValueToInt(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 14 | Medium |
| `XMLBasedObject::XMLBasedObject()` | 9 | Medium |
| `XMLBasedObject::XMLBasedObject()` | 9 | Medium |
| `XMLBasedObject::~XMLBasedObject()` | 21 | Medium |
| `XMLBasedObject::~XMLBasedObject()` | 1 | Trivial/Inline |
| `XMLBasedObject::~XMLBasedObject()` | 5 | Medium |
| `XMLBasedObject::SetAuxData(boost::shared_ptr<AuxData> const&)` | 2 | Trivial/Inline |
| `XMLBasedObject::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 85 | Complex |
| `XMLBasedObject::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 65 | Complex |
| `XMLBasedObject::SetContent(__CFString const* const&)` | 16 | Medium |
| `XMLBasedObject::Load(boost::shared_ptr<LiteXMLNode> const&)` | 44 | Complex |
| `XMLBasedObject::ValueToBoolean(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `XMLBasedObject::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14XMLBasedObject13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
00000000004449d8	sub	sp, sp, #0x80
00000000004449dc	stp	x22, x21, [sp, #0x50]
00000000004449e0	stp	x20, x19, [sp, #0x60]
00000000004449e4	stp	x29, x30, [sp, #0x70]
00000000004449e8	add	x29, sp, #0x70
00000000004449ec	mov	x21, x1
00000000004449f0	mov	x20, x0
00000000004449f4	ldr	x0, [x1]
00000000004449f8	ldr	x8, [x0]
00000000004449fc	ldr	x9, [x8, #0x28]
0000000000444a00	add	x8, sp, #0x38
0000000000444a04	blr	x9
0000000000444a08	ldrsb	w8, [sp, #0x4f]
0000000000444a0c	tbnz	w8, #0x1f, 0x444a20
0000000000444a10	cmp	w8, #0x4
0000000000444a14	b.ne	0x444a50
0000000000444a18	add	x9, sp, #0x38
0000000000444a1c	b	0x444a30
0000000000444a20	ldr	x9, [sp, #0x40]
0000000000444a24	cmp	x9, #0x4
0000000000444a28	b.ne	0x444a58
0000000000444a2c	ldr	x9, [sp, #0x38]
0000000000444a30	ldr	w9, [x9]
0000000000444a34	mov	w10, #0x6144
0000000000444a38	movk	w10, #0x6174, lsl #16
0000000000444a3c	cmp	w9, w10
0000000000444a40	cset	w19, eq
0000000000444a44	b.eq	0x444a60
0000000000444a48	tbz	w8, #0x7, 0x444ad8
0000000000444a4c	b	0x444ad0
0000000000444a50	mov	w19, #0x0
0000000000444a54	b	0x444ad8
0000000000444a58	mov	w19, #0x0
0000000000444a5c	b	0x444ad0
0000000000444a60	add	x8, sp, #0x20
0000000000444a64	stp	xzr, xzr, [sp, #0x28]
0000000000444a68	add	x8, x8, #0x8
0000000000444a6c	str	x8, [sp, #0x20]
0000000000444a70	stp	xzr, xzr, [sp]
0000000000444a74	adrp	x2, 620 ; 0x6b0000
0000000000444a78	add	x2, x2, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000444a7c	mov	x22, sp
0000000000444a80	add	x8, sp, #0x10
0000000000444a84	add	x1, sp, #0x20
0000000000444a88	mov	x3, sp
0000000000444a8c	mov	x0, x21
0000000000444a90	bl	__ZN7AuxData7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEERKNSt3__13mapINS6_12basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEESD_NS6_4lessISD_EENSB_INS6_4pairIKSD_SD_EEEEEEPK10__CFStringNS1_I16MacFileReferenceEE
0000000000444a94	add	x0, x22, #0x8
0000000000444a98	bl	__ZN5boost6detail12shared_countD2Ev
0000000000444a9c	ldr	x8, [x20]
0000000000444aa0	ldr	x8, [x8, #0x38]
0000000000444aa4	add	x21, sp, #0x10
0000000000444aa8	add	x1, sp, #0x10
0000000000444aac	mov	x0, x20
0000000000444ab0	blr	x8
0000000000444ab4	add	x0, x21, #0x8
0000000000444ab8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000444abc	ldr	x1, [sp, #0x28]
0000000000444ac0	add	x0, sp, #0x20
0000000000444ac4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000444ac8	ldrb	w8, [sp, #0x4f]
0000000000444acc	tbz	w8, #0x7, 0x444ad8
0000000000444ad0	ldr	x0, [sp, #0x38]
0000000000444ad4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000444ad8	mov	x0, x19
0000000000444adc	ldp	x29, x30, [sp, #0x70]
0000000000444ae0	ldp	x20, x19, [sp, #0x60]
0000000000444ae4	ldp	x22, x21, [sp, #0x50]
0000000000444ae8	add	sp, sp, #0x80
0000000000444aec	ret
0000000000444af0	mov	x19, x0
0000000000444af4	add	x0, x21, #0x8
0000000000444af8	b	0x444b04
0000000000444afc	mov	x19, x0
0000000000444b00	add	x0, x22, #0x8
0000000000444b04	bl	__ZN5boost6detail12shared_countD2Ev
0000000000444b08	ldr	x1, [sp, #0x28]
0000000000444b0c	add	x0, sp, #0x20
0000000000444b10	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000444b14	ldrsb	w8, [sp, #0x4f]
0000000000444b18	tbz	w8, #0x1f, 0x444b24
0000000000444b1c	ldr	x0, [sp, #0x38]
0000000000444b20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000444b24	mov	x0, x19
0000000000444b28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLBasedObject::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14XMLBasedObject11SetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
0000000000444b2c	sub	sp, sp, #0x60
0000000000444b30	stp	x24, x23, [sp, #0x20]
0000000000444b34	stp	x22, x21, [sp, #0x30]
0000000000444b38	stp	x20, x19, [sp, #0x40]
0000000000444b3c	stp	x29, x30, [sp, #0x50]
0000000000444b40	add	x29, sp, #0x50
0000000000444b44	mov	x19, x2
0000000000444b48	mov	x21, x1
0000000000444b4c	mov	x20, x0
0000000000444b50	adrp	x1, 495 ; 0x633000
0000000000444b54	add	x1, x1, #0xb81 ; literal pool for: "uniqueID"
0000000000444b58	add	x22, sp, #0x8
0000000000444b5c	add	x0, sp, #0x8
0000000000444b60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000444b64	ldrb	w8, [x21, #0x17]
0000000000444b68	sxtb	w9, w8
0000000000444b6c	ldr	x10, [x21, #0x8]
0000000000444b70	cmp	w9, #0x0
0000000000444b74	csel	x2, x10, x8, lt
0000000000444b78	ldrb	w9, [sp, #0x1f]
0000000000444b7c	sxtb	w23, w9
0000000000444b80	ldr	x10, [sp, #0x10]
0000000000444b84	cmp	w23, #0x0
0000000000444b88	csel	x9, x10, x9, lt
0000000000444b8c	cmp	x2, x9
0000000000444b90	b.ne	0x444bcc
0000000000444b94	ldr	x9, [sp, #0x8]
0000000000444b98	cmp	w23, #0x0
0000000000444b9c	csel	x1, x9, x22, lt
0000000000444ba0	tbnz	w8, #0x7, 0x444bd8
0000000000444ba4	cbz	x2, 0x444c18
0000000000444ba8	sub	x8, x8, #0x1
0000000000444bac	ldrb	w9, [x21], #0x1
0000000000444bb0	ldrb	w10, [x1], #0x1
0000000000444bb4	cmp	w9, w10
0000000000444bb8	cset	w22, eq
0000000000444bbc	ccmp	x8, #0x0, #0x4, eq
0000000000444bc0	sub	x8, x8, #0x1
0000000000444bc4	b.ne	0x444bac
0000000000444bc8	b	0x444be8
0000000000444bcc	mov	w22, #0x0
0000000000444bd0	tbz	w23, #0x1f, 0x444bec
0000000000444bd4	b	0x444c20
0000000000444bd8	ldr	x0, [x21]
0000000000444bdc	bl	0x575e84 ; symbol stub for: _memcmp
0000000000444be0	cmp	w0, #0x0
0000000000444be4	cset	w22, eq
0000000000444be8	tbnz	w23, #0x1f, 0x444c20
0000000000444bec	cbz	w22, 0x444bfc
0000000000444bf0	add	x0, x20, #0x8
0000000000444bf4	mov	x1, x19
0000000000444bf8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000444bfc	mov	x0, x22
0000000000444c00	ldp	x29, x30, [sp, #0x50]
0000000000444c04	ldp	x20, x19, [sp, #0x40]
0000000000444c08	ldp	x22, x21, [sp, #0x30]
0000000000444c0c	ldp	x24, x23, [sp, #0x20]
0000000000444c10	add	sp, sp, #0x60
0000000000444c14	ret
0000000000444c18	mov	w22, #0x1
0000000000444c1c	tbz	w23, #0x1f, 0x444bec
0000000000444c20	ldr	x0, [sp, #0x8]
0000000000444c24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000444c28	cbnz	w22, 0x444bf0
0000000000444c2c	b	0x444bfc
```

### `XMLBasedObject::Load(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14XMLBasedObject4LoadERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
0000000000444c70	sub	sp, sp, #0x40
0000000000444c74	stp	x22, x21, [sp, #0x10]
0000000000444c78	stp	x20, x19, [sp, #0x20]
0000000000444c7c	stp	x29, x30, [sp, #0x30]
0000000000444c80	add	x29, sp, #0x30
0000000000444c84	mov	x19, x1
0000000000444c88	mov	x20, x0
0000000000444c8c	ldr	x0, [x1]
0000000000444c90	ldr	x8, [x0]
0000000000444c94	ldr	x8, [x8, #0x30]
0000000000444c98	blr	x8
0000000000444c9c	str	x0, [sp, #0x8]
0000000000444ca0	cbz	x0, 0x444cc8
0000000000444ca4	bl	0x572950 ; symbol stub for: _CFStringGetLength
0000000000444ca8	cbz	x0, 0x444cc8
0000000000444cac	ldr	x8, [x20]
0000000000444cb0	ldr	x8, [x8, #0x40]
0000000000444cb4	add	x1, sp, #0x8
0000000000444cb8	mov	x0, x20
0000000000444cbc	blr	x8
0000000000444cc0	mov	x21, x0
0000000000444cc4	b	0x444ccc
0000000000444cc8	mov	w21, #0x1
0000000000444ccc	ldr	x0, [x19]
0000000000444cd0	ldr	x8, [x0]
0000000000444cd4	ldr	x8, [x8, #0x50]
0000000000444cd8	mov	x1, x20
0000000000444cdc	blr	x8
0000000000444ce0	ldr	x0, [x19]
0000000000444ce4	ldr	x8, [x0]
0000000000444ce8	ldr	x8, [x8, #0x58]
0000000000444cec	mov	x1, x20
0000000000444cf0	blr	x8
0000000000444cf4	ldr	x8, [x20]
0000000000444cf8	ldr	x8, [x8, #0x48]
0000000000444cfc	mov	x0, x20
0000000000444d00	mov	x1, x19
0000000000444d04	blr	x8
0000000000444d08	mov	x0, x21
0000000000444d0c	ldp	x29, x30, [sp, #0x30]
0000000000444d10	ldp	x20, x19, [sp, #0x20]
0000000000444d14	ldp	x22, x21, [sp, #0x10]
0000000000444d18	add	sp, sp, #0x40
0000000000444d1c	ret
```

### `XMLBasedObject::ValueToBoolean(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14XMLBasedObject14ValueToBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000444d20	ldrsb	w8, [x0, #0x17]
0000000000444d24	tbnz	w8, #0x1f, 0x444d50
0000000000444d28	and	w8, w8, #0xff
0000000000444d2c	cmp	w8, #0x1
0000000000444d30	b.eq	0x444d88
0000000000444d34	cmp	w8, #0x4
0000000000444d38	b.ne	0x444d98
0000000000444d3c	ldr	w8, [x0]
0000000000444d40	mov	w9, #0x7274
0000000000444d44	movk	w9, #0x6575, lsl #16
0000000000444d48	cmp	w8, w9
0000000000444d4c	b	0x444d90
0000000000444d50	ldr	x8, [x0, #0x8]
0000000000444d54	cmp	x8, #0x1
0000000000444d58	b.eq	0x444d84
0000000000444d5c	cmp	x8, #0x4
0000000000444d60	b.ne	0x444d98
0000000000444d64	ldr	x9, [x0]
0000000000444d68	ldr	w9, [x9]
0000000000444d6c	mov	w10, #0x7274
0000000000444d70	movk	w10, #0x6575, lsl #16
0000000000444d74	cmp	w9, w10
0000000000444d78	b.eq	0x444da0
0000000000444d7c	cmp	x8, #0x1
0000000000444d80	b.ne	0x444d98
0000000000444d84	ldr	x0, [x0]
0000000000444d88	ldrb	w8, [x0]
0000000000444d8c	cmp	w8, #0x31
0000000000444d90	cset	w0, eq
0000000000444d94	ret
0000000000444d98	mov	w0, #0x0
0000000000444d9c	ret
0000000000444da0	mov	w0, #0x1
0000000000444da4	ret
```

### `XMLBasedObject::~XMLBasedObject()`

- **符号原名**：`__ZN14XMLBasedObjectD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000444964	stp	x20, x19, [sp, #-0x20]!
0000000000444968	stp	x29, x30, [sp, #0x10]
000000000044496c	add	x29, sp, #0x10
0000000000444970	mov	x19, x0
0000000000444974	adrp	x8, 612 ; 0x6a8000
0000000000444978	add	x8, x8, #0x2d0
000000000044497c	str	x8, [x0]
0000000000444980	ldr	x0, [x0, #0x20]
0000000000444984	cbz	x0, 0x44498c
0000000000444988	bl	0x5728c0 ; symbol stub for: _CFRelease
000000000044498c	add	x0, x19, #0x30
0000000000444990	bl	__ZN5boost6detail12shared_countD2Ev
0000000000444994	ldrsb	w8, [x19, #0x1f]
0000000000444998	tbz	w8, #0x1f, 0x4449a4
000000000044499c	ldr	x0, [x19, #0x8]
00000000004449a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004449a4	mov	x0, x19
00000000004449a8	ldp	x29, x30, [sp, #0x10]
00000000004449ac	ldp	x20, x19, [sp], #0x20
00000000004449b0	ret
00000000004449b4	bl	___clang_call_terminate
```

### `XMLBasedObject::SetContent(__CFString const* const&)`

- **符号原名**：`__ZN14XMLBasedObject10SetContentERKPK10__CFString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000444c30	stp	x20, x19, [sp, #-0x20]!
0000000000444c34	stp	x29, x30, [sp, #0x10]
0000000000444c38	add	x29, sp, #0x10
0000000000444c3c	mov	x20, x1
0000000000444c40	mov	x19, x0
0000000000444c44	ldr	x0, [x0, #0x20]
0000000000444c48	cbz	x0, 0x444c50
0000000000444c4c	bl	0x5728c0 ; symbol stub for: _CFRelease
0000000000444c50	ldr	x0, [x20]
0000000000444c54	str	x0, [x19, #0x20]
0000000000444c58	cbz	x0, 0x444c60
0000000000444c5c	bl	0x5728cc ; symbol stub for: _CFRetain
0000000000444c60	mov	w0, #0x1
0000000000444c64	ldp	x29, x30, [sp, #0x10]
0000000000444c68	ldp	x20, x19, [sp], #0x20
0000000000444c6c	ret
```

### `XMLBasedObject::ValueToInt(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000443e88	sub	sp, sp, #0x20
0000000000443e8c	stp	x29, x30, [sp, #0x10]
0000000000443e90	add	x29, sp, #0x10
0000000000443e94	str	xzr, [sp, #0x8]
0000000000443e98	ldrsb	w8, [x0, #0x17]
0000000000443e9c	ldr	x9, [x0]
0000000000443ea0	cmp	w8, #0x0
0000000000443ea4	csel	x0, x9, x0, lt
0000000000443ea8	add	x1, sp, #0x8
0000000000443eac	mov	w2, #0xa
0000000000443eb0	bl	0x576304 ; symbol stub for: _strtol
0000000000443eb4	ldp	x29, x30, [sp, #0x10]
0000000000443eb8	add	sp, sp, #0x20
0000000000443ebc	ret
```

### `XMLBasedObject::XMLBasedObject()`

- **符号原名**：`__ZN14XMLBasedObjectC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
000000000044491c	adrp	x8, 612 ; 0x6a8000
0000000000444920	add	x8, x8, #0x2d0
0000000000444924	stp	x8, xzr, [x0]
0000000000444928	stp	xzr, xzr, [x0, #0x10]
000000000044492c	adrp	x8, 620 ; 0x6b0000
0000000000444930	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000444934	stp	xzr, xzr, [x0, #0x28]
0000000000444938	str	x8, [x0, #0x20]
000000000044493c	ret
```

### `XMLBasedObject::XMLBasedObject()`

- **符号原名**：`__ZN14XMLBasedObjectC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000444940	adrp	x8, 612 ; 0x6a8000
0000000000444944	add	x8, x8, #0x2d0
0000000000444948	stp	x8, xzr, [x0]
000000000044494c	stp	xzr, xzr, [x0, #0x10]
0000000000444950	adrp	x8, 620 ; 0x6b0000
0000000000444954	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000444958	stp	xzr, xzr, [x0, #0x28]
000000000044495c	str	x8, [x0, #0x20]
0000000000444960	ret
```

### `XMLBasedObject::~XMLBasedObject()`

- **符号原名**：`__ZN14XMLBasedObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004449bc	stp	x29, x30, [sp, #-0x10]!
00000000004449c0	mov	x29, sp
00000000004449c4	bl	__ZN14XMLBasedObjectD2Ev
00000000004449c8	ldp	x29, x30, [sp], #0x10
00000000004449cc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


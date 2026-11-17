# 类反汇编规范：`SNFGHeteroatomOxide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGHeteroatomOxide::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 93 | Complex |
| `SNFGHeteroatomOxide::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 49 | Complex |
| `SNFGHeteroatomOxide::UseSpaceSeparator(std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 2 | Trivial/Inline |
| `SNFGHeteroatomOxide::~SNFGHeteroatomOxide()` | 1 | Trivial/Inline |
| `SNFGHeteroatomOxide::~SNFGHeteroatomOxide()` | 1 | Trivial/Inline |
| `SNFGHeteroatomOxide::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGHeteroatomOxide::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK19SNFGHeteroatomOxide18GetSubstituentNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
0000000000644ba8	sub	sp, sp, #0x40
0000000000644bac	stp	x22, x21, [sp, #0x10]
0000000000644bb0	stp	x20, x19, [sp, #0x20]
0000000000644bb4	stp	x29, x30, [sp, #0x30]
0000000000644bb8	add	x29, sp, #0x30
0000000000644bbc	mov	x20, x1
0000000000644bc0	mov	x19, x8
0000000000644bc4	ldr	x22, [x2]
0000000000644bc8	add	x21, x22, #0x10
0000000000644bcc	ldr	w0, [x22, #0x64]
0000000000644bd0	tbz	w0, #0x1f, 0x644be0
0000000000644bd4	mov	x0, x21
0000000000644bd8	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000644bdc	str	w0, [x22, #0x64]
0000000000644be0	cmp	w0, #0x1
0000000000644be4	b.ne	0x644c2c
0000000000644be8	ldr	x8, [x20]
0000000000644bec	ldr	x8, [x8, #0x10]
0000000000644bf0	mov	x0, x20
0000000000644bf4	blr	x8
0000000000644bf8	cbz	w0, 0x644c34
0000000000644bfc	ldr	x8, [x20]
0000000000644c00	ldr	x8, [x8, #0x208]
0000000000644c04	mov	x0, x20
0000000000644c08	blr	x8
0000000000644c0c	mov	x22, x0
0000000000644c10	ldr	w0, [x0, #0x54]
0000000000644c14	tbz	w0, #0x1f, 0x644c24
0000000000644c18	mov	x0, x22
0000000000644c1c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000644c20	str	w0, [x22, #0x54]
0000000000644c24	cmp	w0, #0x1
0000000000644c28	b.eq	0x644c34
0000000000644c2c	mov	w0, #0x494
0000000000644c30	bl	__Z16ThrowSNExceptioni
0000000000644c34	mov	x0, x21
0000000000644c38	mov	w1, #-0x1
0000000000644c3c	bl	__ZNK5ccSet7NextMemEi
0000000000644c40	mov	x21, x0
0000000000644c44	ldr	x8, [x20]
0000000000644c48	ldr	x8, [x8, #0x20]
0000000000644c4c	mov	x0, x20
0000000000644c50	blr	x8
0000000000644c54	ldr	x8, [x0]
0000000000644c58	ldr	x8, [x8, #0x198]
0000000000644c5c	mov	x1, x21
0000000000644c60	blr	x8
0000000000644c64	ldr	w8, [x0, #0x14]
0000000000644c68	str	w8, [sp, #0xc]
0000000000644c6c	add	x0, sp, #0xc
0000000000644c70	bl	__Z31GetChalcogenFunctionalClassNameRKi
0000000000644c74	ldrsb	w8, [x0, #0x17]
0000000000644c78	tbnz	w8, #0x1f, 0x644c90
0000000000644c7c	ldr	q0, [x0]
0000000000644c80	ldr	x8, [x0, #0x10]
0000000000644c84	str	x8, [x19, #0x10]
0000000000644c88	str	q0, [x19]
0000000000644c8c	b	0x644c9c
0000000000644c90	ldp	x1, x2, [x0]
0000000000644c94	mov	x0, x19
0000000000644c98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000644c9c	ldr	x8, [x20]
0000000000644ca0	ldr	x8, [x8, #0x10]
0000000000644ca4	mov	x0, x20
0000000000644ca8	blr	x8
0000000000644cac	cbz	w0, 0x644cec
0000000000644cb0	ldrsb	w8, [x19, #0x17]
0000000000644cb4	tbnz	w8, #0x1f, 0x644cc8
0000000000644cb8	and	x8, x8, #0xff
0000000000644cbc	cbz	w8, 0x644cec
0000000000644cc0	sub	x8, x8, #0x1
0000000000644cc4	b	0x644cd8
0000000000644cc8	ldr	x8, [x19, #0x8]
0000000000644ccc	cbz	x8, 0x644cec
0000000000644cd0	sub	x8, x8, #0x1
0000000000644cd4	ldr	x19, [x19]
0000000000644cd8	ldrb	w9, [x19, x8]
0000000000644cdc	cmp	w9, #0x65
0000000000644ce0	b.ne	0x644cec
0000000000644ce4	mov	w9, #0x6f
0000000000644ce8	strb	w9, [x19, x8]
0000000000644cec	ldp	x29, x30, [sp, #0x30]
0000000000644cf0	ldp	x20, x19, [sp, #0x20]
0000000000644cf4	ldp	x22, x21, [sp, #0x10]
0000000000644cf8	add	sp, sp, #0x40
0000000000644cfc	ret
0000000000644d00	mov	x20, x0
0000000000644d04	ldrsb	w8, [x19, #0x17]
0000000000644d08	tbz	w8, #0x1f, 0x644d14
0000000000644d0c	ldr	x0, [x19]
0000000000644d10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000644d14	mov	x0, x20
0000000000644d18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGHeteroatomOxide::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK19SNFGHeteroatomOxide19GetParentSuffixNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
0000000000644d1c	sub	sp, sp, #0x40
0000000000644d20	stp	x22, x21, [sp, #0x10]
0000000000644d24	stp	x20, x19, [sp, #0x20]
0000000000644d28	stp	x29, x30, [sp, #0x30]
0000000000644d2c	add	x29, sp, #0x30
0000000000644d30	mov	x20, x1
0000000000644d34	mov	x19, x8
0000000000644d38	ldr	x22, [x2]
0000000000644d3c	add	x21, x22, #0x10
0000000000644d40	ldr	w0, [x22, #0x64]
0000000000644d44	tbz	w0, #0x1f, 0x644d54
0000000000644d48	mov	x0, x21
0000000000644d4c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000644d50	str	w0, [x22, #0x64]
0000000000644d54	cmp	w0, #0x1
0000000000644d58	b.eq	0x644d64
0000000000644d5c	mov	w0, #0x494
0000000000644d60	bl	__Z16ThrowSNExceptioni
0000000000644d64	mov	x0, x21
0000000000644d68	mov	w1, #-0x1
0000000000644d6c	bl	__ZNK5ccSet7NextMemEi
0000000000644d70	mov	x21, x0
0000000000644d74	ldr	x8, [x20]
0000000000644d78	ldr	x8, [x8, #0x20]
0000000000644d7c	mov	x0, x20
0000000000644d80	blr	x8
0000000000644d84	ldr	x8, [x0]
0000000000644d88	ldr	x8, [x8, #0x198]
0000000000644d8c	mov	x1, x21
0000000000644d90	blr	x8
0000000000644d94	ldr	w8, [x0, #0x14]
0000000000644d98	str	w8, [sp, #0xc]
0000000000644d9c	add	x0, sp, #0xc
0000000000644da0	bl	__Z31GetChalcogenFunctionalClassNameRKi
0000000000644da4	ldrsb	w8, [x0, #0x17]
0000000000644da8	tbnz	w8, #0x1f, 0x644dc0
0000000000644dac	ldr	q0, [x0]
0000000000644db0	ldr	x8, [x0, #0x10]
0000000000644db4	str	x8, [x19, #0x10]
0000000000644db8	str	q0, [x19]
0000000000644dbc	b	0x644dcc
0000000000644dc0	ldp	x1, x2, [x0]
0000000000644dc4	mov	x0, x19
0000000000644dc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000644dcc	ldp	x29, x30, [sp, #0x30]
0000000000644dd0	ldp	x20, x19, [sp, #0x20]
0000000000644dd4	ldp	x22, x21, [sp, #0x10]
0000000000644dd8	add	sp, sp, #0x40
0000000000644ddc	ret
```


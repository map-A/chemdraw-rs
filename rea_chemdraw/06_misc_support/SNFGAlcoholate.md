# 类反汇编规范：`SNFGAlcoholate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGAlcoholate::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 12 | Medium |
| `SNFGAlcoholate::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 61 | Complex |
| `SNFGAlcoholate::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 32 | Medium |
| `SNFGAlcoholate::~SNFGAlcoholate()` | 1 | Trivial/Inline |
| `SNFGAlcoholate::~SNFGAlcoholate()` | 1 | Trivial/Inline |
| `SNFGAlcoholate::AlwaysUseKisPrefixes(SNNamedObject const&) const` | 2 | Trivial/Inline |
| `SNFGAlcoholate::AllowedCharge(int, int) const` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGAlcoholate::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK14SNFGAlcoholate18GetSubstituentNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
0000000000645bb4	stp	x22, x21, [sp, #-0x30]!
0000000000645bb8	stp	x20, x19, [sp, #0x10]
0000000000645bbc	stp	x29, x30, [sp, #0x20]
0000000000645bc0	add	x29, sp, #0x20
0000000000645bc4	mov	x20, x1
0000000000645bc8	mov	x19, x8
0000000000645bcc	ldr	x22, [x2]
0000000000645bd0	add	x21, x22, #0x10
0000000000645bd4	ldr	w0, [x22, #0x64]
0000000000645bd8	tbz	w0, #0x1f, 0x645be8
0000000000645bdc	mov	x0, x21
0000000000645be0	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000645be4	str	w0, [x22, #0x64]
0000000000645be8	cmp	w0, #0x1
0000000000645bec	b.eq	0x645bf8
0000000000645bf0	mov	w0, #0x48d
0000000000645bf4	bl	__Z16ThrowSNExceptioni
0000000000645bf8	mov	x0, x21
0000000000645bfc	mov	w1, #-0x1
0000000000645c00	bl	__ZNK5ccSet7NextMemEi
0000000000645c04	mov	x21, x0
0000000000645c08	ldr	x8, [x20]
0000000000645c0c	ldr	x8, [x8, #0x20]
0000000000645c10	mov	x0, x20
0000000000645c14	blr	x8
0000000000645c18	ldr	x8, [x0]
0000000000645c1c	ldr	x8, [x8, #0x198]
0000000000645c20	mov	x1, x21
0000000000645c24	blr	x8
0000000000645c28	ldr	w8, [x0, #0x14]
0000000000645c2c	cmp	w8, #0x21
0000000000645c30	b.gt	0x645c50
0000000000645c34	cmp	w8, #0x8
0000000000645c38	b.eq	0x645c80
0000000000645c3c	cmp	w8, #0x10
0000000000645c40	b.ne	0x645c6c
0000000000645c44	adrp	x1, 722 ; 0x917000
0000000000645c48	add	x1, x1, #0x5a7 ; literal pool for: "sulfido"
0000000000645c4c	b	0x645c94
0000000000645c50	cmp	w8, #0x22
0000000000645c54	b.eq	0x645c8c
0000000000645c58	cmp	w8, #0x34
0000000000645c5c	b.ne	0x645c6c
0000000000645c60	adrp	x1, 722 ; 0x917000
0000000000645c64	add	x1, x1, #0x5ec ; literal pool for: "tellurido"
0000000000645c68	b	0x645c94
0000000000645c6c	mov	w0, #0x3f5
0000000000645c70	bl	__Z16ThrowSNExceptioni
0000000000645c74	adrp	x1, 720 ; 0x915000
0000000000645c78	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000645c7c	b	0x645c94
0000000000645c80	adrp	x1, 722 ; 0x917000
0000000000645c84	add	x1, x1, #0x58e ; literal pool for: "oxido"
0000000000645c88	b	0x645c94
0000000000645c8c	adrp	x1, 722 ; 0x917000
0000000000645c90	add	x1, x1, #0x5c6 ; literal pool for: "selenido"
0000000000645c94	mov	x0, x19
0000000000645c98	ldp	x29, x30, [sp, #0x20]
0000000000645c9c	ldp	x20, x19, [sp, #0x10]
0000000000645ca0	ldp	x22, x21, [sp], #0x30
0000000000645ca4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `SNFGAlcoholate::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK14SNFGAlcoholate19GetParentSuffixNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000645ca8	sub	sp, sp, #0x40
0000000000645cac	stp	x20, x19, [sp, #0x20]
0000000000645cb0	stp	x29, x30, [sp, #0x30]
0000000000645cb4	add	x29, sp, #0x30
0000000000645cb8	mov	x19, x8
0000000000645cbc	add	x8, sp, #0x8
0000000000645cc0	bl	__ZNK11SNFGAlcohol19GetParentSuffixNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE
0000000000645cc4	adrp	x1, 731 ; 0x920000
0000000000645cc8	add	x1, x1, #0xe25 ; literal pool for: "ate"
0000000000645ccc	add	x0, sp, #0x8
0000000000645cd0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000645cd4	ldr	q0, [x0]
0000000000645cd8	str	q0, [x19]
0000000000645cdc	ldr	x8, [x0, #0x10]
0000000000645ce0	str	x8, [x19, #0x10]
0000000000645ce4	stp	xzr, xzr, [x0, #0x8]
0000000000645ce8	str	xzr, [x0]
0000000000645cec	ldrsb	w8, [sp, #0x1f]
0000000000645cf0	tbz	w8, #0x1f, 0x645cfc
0000000000645cf4	ldr	x0, [sp, #0x8]
0000000000645cf8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000645cfc	ldp	x29, x30, [sp, #0x30]
0000000000645d00	ldp	x20, x19, [sp, #0x20]
0000000000645d04	add	sp, sp, #0x40
0000000000645d08	ret
0000000000645d0c	mov	x19, x0
0000000000645d10	ldrsb	w8, [sp, #0x1f]
0000000000645d14	tbz	w8, #0x1f, 0x645d20
0000000000645d18	ldr	x0, [sp, #0x8]
0000000000645d1c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000645d20	mov	x0, x19
0000000000645d24	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAlcoholate::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK14SNFGAlcoholate22GetSubstituentBaseNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000645b84	stp	x20, x19, [sp, #-0x20]!
0000000000645b88	stp	x29, x30, [sp, #0x10]
0000000000645b8c	add	x29, sp, #0x10
0000000000645b90	mov	x19, x8
0000000000645b94	mov	w0, #0x3f5
0000000000645b98	bl	__Z16ThrowSNExceptioni
0000000000645b9c	adrp	x1, 720 ; 0x915000
0000000000645ba0	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000645ba4	mov	x0, x19
0000000000645ba8	ldp	x29, x30, [sp, #0x10]
0000000000645bac	ldp	x20, x19, [sp], #0x20
0000000000645bb0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `SNFGAlcoholate::AllowedCharge(int, int) const`

- **符号原名**：`__ZNK14SNFGAlcoholate13AllowedChargeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000066d43c	mov	x8, #0x100
000000000066d440	movk	x8, #0x1, lsl #16
000000000066d444	movk	x8, #0x4, lsl #32
000000000066d448	movk	x8, #0x10, lsl #48
000000000066d44c	lsr	x8, x8, x1
000000000066d450	and	w8, w8, #0x1
000000000066d454	cmp	w1, #0x34
000000000066d458	csel	w8, wzr, w8, hi
000000000066d45c	cmn	w2, #0x1
000000000066d460	csel	w0, wzr, w8, ne
000000000066d464	ret
```


# 类反汇编规范：`csEnumFiles_Unix`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csEnumFiles_Unix::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 296 | Complex |
| `csEnumFiles_Unix::~csEnumFiles_Unix()` | 1 | Trivial/Inline |
| `csEnumFiles_Unix::~csEnumFiles_Unix()` | 5 | Medium |
| `csEnumFiles_Unix::~csEnumFiles_Unix()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csEnumFiles_Unix::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN16csEnumFiles_Unix4NextERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：296 行

```asm
00000000002f396c	sub	sp, sp, #0xd0
00000000002f3970	stp	x28, x27, [sp, #0x70]
00000000002f3974	stp	x26, x25, [sp, #0x80]
00000000002f3978	stp	x24, x23, [sp, #0x90]
00000000002f397c	stp	x22, x21, [sp, #0xa0]
00000000002f3980	stp	x20, x19, [sp, #0xb0]
00000000002f3984	stp	x29, x30, [sp, #0xc0]
00000000002f3988	add	x29, sp, #0xc0
00000000002f398c	mov	x19, x1
00000000002f3990	mov	x20, x0
00000000002f3994	adrp	x8, 1713 ; 0x9a4000
00000000002f3998	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002f399c	ldr	x8, [x8]
00000000002f39a0	stur	x8, [x29, #-0x58]
00000000002f39a4	ldrb	w8, [x0, #0x8]
00000000002f39a8	cbz	w8, 0x2f39ec
00000000002f39ac	ldur	x8, [x29, #-0x58]
00000000002f39b0	adrp	x9, 1713 ; 0x9a4000
00000000002f39b4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002f39b8	ldr	x9, [x9]
00000000002f39bc	cmp	x9, x8
00000000002f39c0	b.ne	0x2f3d98
00000000002f39c4	mov	x0, x20
00000000002f39c8	mov	x1, x19
00000000002f39cc	ldp	x29, x30, [sp, #0xc0]
00000000002f39d0	ldp	x20, x19, [sp, #0xb0]
00000000002f39d4	ldp	x22, x21, [sp, #0xa0]
00000000002f39d8	ldp	x24, x23, [sp, #0x90]
00000000002f39dc	ldp	x26, x25, [sp, #0x80]
00000000002f39e0	ldp	x28, x27, [sp, #0x70]
00000000002f39e4	add	sp, sp, #0xd0
00000000002f39e8	b	__ZN16csEnumFiles_Base11Next_CommonERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f39ec	ldr	x8, [x20, #0x80]
00000000002f39f0	cbnz	x8, 0x2f3a40
00000000002f39f4	add	x0, x20, #0x18
00000000002f39f8	add	x1, x20, #0x30
00000000002f39fc	add	x21, sp, #0x38
00000000002f3a00	add	x8, sp, #0x38
00000000002f3a04	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000002f3a08	ldrsb	w8, [sp, #0x4f]
00000000002f3a0c	ldr	x9, [sp, #0x38]
00000000002f3a10	cmp	w8, #0x0
00000000002f3a14	csel	x0, x9, x21, lt
00000000002f3a18	bl	0x889748 ; symbol stub for: _opendir
00000000002f3a1c	mov	x21, x0
00000000002f3a20	str	x0, [x20, #0x80]
00000000002f3a24	ldrsb	w8, [sp, #0x4f]
00000000002f3a28	tbnz	w8, #0x1f, 0x2f3a34
00000000002f3a2c	cbnz	x21, 0x2f3a40
00000000002f3a30	b	0x2f3c74
00000000002f3a34	ldr	x0, [sp, #0x38]
00000000002f3a38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3a3c	cbz	x21, 0x2f3c74
00000000002f3a40	mov	w22, #0x0
00000000002f3a44	add	x23, x20, #0x18
00000000002f3a48	add	x21, x20, #0x48
00000000002f3a4c	add	x25, sp, #0x38
00000000002f3a50	add	x26, sp, #0x50
00000000002f3a54	mov	w27, #0x2e2e
00000000002f3a58	add	x28, sp, #0x20
00000000002f3a5c	ldr	x0, [x20, #0x80]
00000000002f3a60	bl	0x8898d4 ; symbol stub for: _readdir
00000000002f3a64	cbz	x0, 0x2f3c1c
00000000002f3a68	add	x1, x0, #0x15
00000000002f3a6c	add	x0, sp, #0x38
00000000002f3a70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f3a74	add	x8, sp, #0x50
00000000002f3a78	add	x1, sp, #0x38
00000000002f3a7c	mov	x0, x23
00000000002f3a80	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000002f3a84	ldrsb	w8, [sp, #0x4f]
00000000002f3a88	tbnz	w8, #0x1f, 0x2f3aa8
00000000002f3a8c	and	w8, w8, #0xff
00000000002f3a90	cmp	w8, #0x1
00000000002f3a94	b.eq	0x2f3ae0
00000000002f3a98	cmp	w8, #0x2
00000000002f3a9c	b.ne	0x2f3aec
00000000002f3aa0	add	x8, sp, #0x38
00000000002f3aa4	b	0x2f3ad0
00000000002f3aa8	ldr	x8, [sp, #0x40]
00000000002f3aac	cmp	x8, #0x1
00000000002f3ab0	b.ne	0x2f3ac4
00000000002f3ab4	ldr	x9, [sp, #0x38]
00000000002f3ab8	ldrb	w9, [x9]
00000000002f3abc	cmp	w9, #0x2e
00000000002f3ac0	b.eq	0x2f3be8
00000000002f3ac4	cmp	x8, #0x2
00000000002f3ac8	b.ne	0x2f3aec
00000000002f3acc	ldr	x8, [sp, #0x38]
00000000002f3ad0	ldrh	w8, [x8]
00000000002f3ad4	cmp	w8, w27
00000000002f3ad8	b.ne	0x2f3aec
00000000002f3adc	b	0x2f3be8
00000000002f3ae0	ldrb	w8, [sp, #0x38]
00000000002f3ae4	cmp	w8, #0x2e
00000000002f3ae8	b.eq	0x2f3be8
00000000002f3aec	add	x0, sp, #0x50
00000000002f3af0	mov	x1, #0x0
00000000002f3af4	bl	__Z13IsExistingDirRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPi
00000000002f3af8	mov	x24, x0
00000000002f3afc	cbz	w0, 0x2f3b90
00000000002f3b00	ldrb	w8, [x20, #0x9]
00000000002f3b04	cbz	w8, 0x2f3b90
00000000002f3b08	mov	w8, #0x1
00000000002f3b0c	strb	w8, [sp, #0x1f]
00000000002f3b10	mov	w8, #0x3f
00000000002f3b14	strh	w8, [sp, #0x8]
00000000002f3b18	ldrb	w8, [sp, #0x67]
00000000002f3b1c	sxtb	w9, w8
00000000002f3b20	ldp	x10, x11, [sp, #0x50]
00000000002f3b24	cmp	w9, #0x0
00000000002f3b28	csel	x1, x10, x26, lt
00000000002f3b2c	csel	x2, x11, x8, lt
00000000002f3b30	add	x0, sp, #0x8
00000000002f3b34	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f3b38	ldr	q0, [x0]
00000000002f3b3c	ldr	x8, [x0, #0x10]
00000000002f3b40	str	x8, [sp, #0x30]
00000000002f3b44	str	q0, [sp, #0x20]
00000000002f3b48	stp	xzr, xzr, [x0, #0x8]
00000000002f3b4c	str	xzr, [x0]
00000000002f3b50	ldrb	w8, [sp, #0x37]
00000000002f3b54	sxtb	w9, w8
00000000002f3b58	ldp	x10, x11, [sp, #0x20]
00000000002f3b5c	cmp	w9, #0x0
00000000002f3b60	csel	x1, x10, x28, lt
00000000002f3b64	csel	x2, x11, x8, lt
00000000002f3b68	mov	x0, x21
00000000002f3b6c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f3b70	ldrsb	w8, [sp, #0x37]
00000000002f3b74	tbz	w8, #0x1f, 0x2f3b80
00000000002f3b78	ldr	x0, [sp, #0x20]
00000000002f3b7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3b80	ldrsb	w8, [sp, #0x1f]
00000000002f3b84	tbz	w8, #0x1f, 0x2f3b90
00000000002f3b88	ldr	x0, [sp, #0x8]
00000000002f3b8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3b90	ldrsb	w8, [sp, #0x4f]
00000000002f3b94	ldr	x9, [sp, #0x38]
00000000002f3b98	cmp	w8, #0x0
00000000002f3b9c	csel	x8, x9, x25, lt
00000000002f3ba0	ldrb	w8, [x8]
00000000002f3ba4	orr	w9, w24, #0x2
00000000002f3ba8	cmp	w8, #0x5f
00000000002f3bac	csel	w8, w9, w24, eq
00000000002f3bb0	ldr	w9, [x20, #0x10]
00000000002f3bb4	tst	w8, w9
00000000002f3bb8	b.ne	0x2f3be8
00000000002f3bbc	ldr	w9, [x20, #0xc]
00000000002f3bc0	bics	wzr, w9, w8
00000000002f3bc4	b.ne	0x2f3be8
00000000002f3bc8	ldrb	w8, [x20, #0xa]
00000000002f3bcc	cmp	w8, #0x0
00000000002f3bd0	csel	x1, x26, x25, eq
00000000002f3bd4	mov	x0, x19
00000000002f3bd8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002f3bdc	mov	w24, #0x1
00000000002f3be0	mov	w22, #0x1
00000000002f3be4	b	0x2f3bec
00000000002f3be8	mov	w24, #0x0
00000000002f3bec	ldrsb	w8, [sp, #0x67]
00000000002f3bf0	tbz	w8, #0x1f, 0x2f3bfc
00000000002f3bf4	ldr	x0, [sp, #0x50]
00000000002f3bf8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3bfc	ldrsb	w8, [sp, #0x4f]
00000000002f3c00	tbnz	w8, #0x1f, 0x2f3c0c
00000000002f3c04	cbz	w24, 0x2f3a5c
00000000002f3c08	b	0x2f3d5c
00000000002f3c0c	ldr	x0, [sp, #0x38]
00000000002f3c10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3c14	cbz	w24, 0x2f3a5c
00000000002f3c18	b	0x2f3d5c
00000000002f3c1c	ldr	x0, [x20, #0x80]
00000000002f3c20	bl	0x889490 ; symbol stub for: _closedir
00000000002f3c24	str	xzr, [x20, #0x80]
00000000002f3c28	ldrb	w8, [x20, #0x9]
00000000002f3c2c	cbz	w8, 0x2f3c74
00000000002f3c30	ldrsb	w8, [x20, #0x5f]
00000000002f3c34	tbnz	w8, #0x1f, 0x2f3c6c
00000000002f3c38	and	x8, x8, #0xff
00000000002f3c3c	cbz	x8, 0x2f3c74
00000000002f3c40	mov	x0, x21
00000000002f3c44	mov	w1, #0x3f
00000000002f3c48	mov	w2, #0x1
00000000002f3c4c	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000002f3c50	mov	x22, x0
00000000002f3c54	cmn	x0, #0x1
00000000002f3c58	b.ne	0x2f3c80
00000000002f3c5c	ldrsb	w8, [x20, #0x5f]
00000000002f3c60	tbnz	w8, #0x1f, 0x2f3c7c
00000000002f3c64	and	x22, x8, #0xff
00000000002f3c68	b	0x2f3c80
00000000002f3c6c	ldr	x8, [x20, #0x50]
00000000002f3c70	cbnz	x8, 0x2f3c40
00000000002f3c74	mov	w22, #0x0
00000000002f3c78	b	0x2f3d5c
00000000002f3c7c	ldr	x22, [x20, #0x50]
00000000002f3c80	sub	x3, x22, #0x1
00000000002f3c84	add	x0, sp, #0x38
00000000002f3c88	add	x4, sp, #0x20
00000000002f3c8c	mov	x1, x21
00000000002f3c90	mov	w2, #0x1
00000000002f3c94	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002f3c98	add	x0, sp, #0x38
00000000002f3c9c	mov	w1, #0x2f
00000000002f3ca0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002f3ca4	ldp	x24, x8, [sp, #0x38]
00000000002f3ca8	str	x8, [sp, #0x50]
00000000002f3cac	ldur	x8, [sp, #0x47]
00000000002f3cb0	stur	x8, [sp, #0x57]
00000000002f3cb4	ldrb	w23, [sp, #0x4f]
00000000002f3cb8	stp	xzr, xzr, [sp, #0x40]
00000000002f3cbc	str	xzr, [sp, #0x38]
00000000002f3cc0	ldrsb	w8, [x20, #0x2f]
00000000002f3cc4	tbnz	w8, #0x1f, 0x2f3ce0
00000000002f3cc8	ldr	x8, [sp, #0x50]
00000000002f3ccc	stp	x24, x8, [x20, #0x18]
00000000002f3cd0	ldur	x8, [sp, #0x57]
00000000002f3cd4	stur	x8, [x20, #0x27]
00000000002f3cd8	strb	w23, [x20, #0x2f]
00000000002f3cdc	b	0x2f3d0c
00000000002f3ce0	ldr	x0, [x20, #0x18]
00000000002f3ce4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3ce8	ldrsb	w8, [sp, #0x4f]
00000000002f3cec	ldr	x9, [sp, #0x50]
00000000002f3cf0	stp	x24, x9, [x20, #0x18]
00000000002f3cf4	ldur	x9, [sp, #0x57]
00000000002f3cf8	stur	x9, [x20, #0x27]
00000000002f3cfc	strb	w23, [x20, #0x2f]
00000000002f3d00	tbz	w8, #0x1f, 0x2f3d0c
00000000002f3d04	ldr	x0, [sp, #0x38]
00000000002f3d08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3d0c	add	x0, sp, #0x38
00000000002f3d10	add	x4, sp, #0x50
00000000002f3d14	mov	x1, x21
00000000002f3d18	mov	x2, x22
00000000002f3d1c	mov	x3, #-0x1
00000000002f3d20	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002f3d24	ldrsb	w8, [x20, #0x5f]
00000000002f3d28	tbz	w8, #0x1f, 0x2f3d34
00000000002f3d2c	ldr	x0, [x21]
00000000002f3d30	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3d34	ldur	q0, [sp, #0x38]
00000000002f3d38	str	q0, [x21]
00000000002f3d3c	ldr	x8, [sp, #0x48]
00000000002f3d40	str	x8, [x21, #0x10]
00000000002f3d44	ldr	x8, [x20]
00000000002f3d48	ldr	x8, [x8, #0x10]
00000000002f3d4c	mov	x0, x20
00000000002f3d50	mov	x1, x19
; ... (truncated 46 instructions)
```

### `csEnumFiles_Unix::~csEnumFiles_Unix()`

- **符号原名**：`__ZN16csEnumFiles_UnixD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000002f3f4c	stp	x20, x19, [sp, #-0x20]!
00000000002f3f50	stp	x29, x30, [sp, #0x10]
00000000002f3f54	add	x29, sp, #0x10
00000000002f3f58	mov	x19, x0
00000000002f3f5c	adrp	x8, 1746 ; 0x9c5000
00000000002f3f60	add	x8, x8, #0x958
00000000002f3f64	str	x8, [x0]
00000000002f3f68	ldr	x0, [x0, #0x80]
00000000002f3f6c	bl	0x889490 ; symbol stub for: _closedir
00000000002f3f70	mov	x0, x19
00000000002f3f74	ldp	x29, x30, [sp, #0x10]
00000000002f3f78	ldp	x20, x19, [sp], #0x20
00000000002f3f7c	b	__ZN16csEnumFiles_BaseD2Ev
00000000002f3f80	bl	___clang_call_terminate
```

### `csEnumFiles_Unix::~csEnumFiles_Unix()`

- **符号原名**：`__ZN16csEnumFiles_UnixD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002f3f38	stp	x29, x30, [sp, #-0x10]!
00000000002f3f3c	mov	x29, sp
00000000002f3f40	bl	__ZN16csEnumFiles_UnixD2Ev
00000000002f3f44	ldp	x29, x30, [sp], #0x10
00000000002f3f48	b	0x889280 ; symbol stub for: __ZdlPv
```


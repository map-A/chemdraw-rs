# 类反汇编规范：`lmsStructureHit`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `lmsStructureHit::lmsStructureHit(int, ccMoleculeOrReaction*, int, float)` | 36 | Complex |
| `lmsStructureHit::~lmsStructureHit()` | 22 | Medium |
| `lmsStructureHit::PopulateComponents(ccMoleculeOrReaction*)` | 137 | Complex |
| `lmsStructureHit::SetMappedFraction(float)` | 7 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `lmsStructureHit::PopulateComponents(ccMoleculeOrReaction*)`

- **符号原名**：`__ZN15lmsStructureHit18PopulateComponentsEP20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
000000000049bb74	stp	x28, x27, [sp, #-0x60]!
000000000049bb78	stp	x26, x25, [sp, #0x10]
000000000049bb7c	stp	x24, x23, [sp, #0x20]
000000000049bb80	stp	x22, x21, [sp, #0x30]
000000000049bb84	stp	x20, x19, [sp, #0x40]
000000000049bb88	stp	x29, x30, [sp, #0x50]
000000000049bb8c	add	x29, sp, #0x50
000000000049bb90	cbz	x1, 0x49bd74
000000000049bb94	mov	x19, x0
000000000049bb98	adrp	x8, 1319 ; 0x9c2000
000000000049bb9c	add	x8, x8, #0x98
000000000049bba0	adrp	x2, 1321 ; 0x9c4000
000000000049bba4	add	x2, x2, #0x78
000000000049bba8	mov	x0, x1
000000000049bbac	mov	x1, x8
000000000049bbb0	mov	x3, #0x0
000000000049bbb4	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000049bbb8	cbz	x0, 0x49bd74
000000000049bbbc	ldp	x8, x9, [x0, #0xe8]
000000000049bbc0	cmp	x9, x8
000000000049bbc4	b.eq	0x49bd74
000000000049bbc8	ldr	x22, [x8]
000000000049bbcc	ldr	x23, [x22]
000000000049bbd0	cbz	x23, 0x49bd74
000000000049bbd4	ldp	x24, x8, [x23]
000000000049bbd8	cmp	x24, x8
000000000049bbdc	b.eq	0x49bca0
000000000049bbe0	add	x20, x19, #0x8
000000000049bbe4	add	x21, x19, #0x18
000000000049bbe8	mov	x25, #0x7ffffffffffffff8
000000000049bbec	mov	x26, #0x1fffffffffffffff
000000000049bbf0	ldr	x27, [x24]
000000000049bbf4	ldp	x8, x9, [x19, #0x10]
000000000049bbf8	cmp	x8, x9
000000000049bbfc	b.eq	0x49bc0c
000000000049bc00	str	x27, [x8], #0x8
000000000049bc04	str	x8, [x19, #0x10]
000000000049bc08	b	0x49bc90
000000000049bc0c	ldr	x9, [x20]
000000000049bc10	sub	x8, x8, x9
000000000049bc14	asr	x28, x8, #3
000000000049bc18	add	x9, x28, #0x1
000000000049bc1c	lsr	x10, x9, #61
000000000049bc20	cbnz	x10, 0x49bd90
000000000049bc24	asr	x10, x8, #2
000000000049bc28	cmp	x10, x9
000000000049bc2c	csel	x9, x10, x9, hi
000000000049bc30	cmp	x8, x25
000000000049bc34	csel	x1, x9, x26, lo
000000000049bc38	cbz	x1, 0x49bc48
000000000049bc3c	mov	x0, x21
000000000049bc40	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000049bc44	b	0x49bc4c
000000000049bc48	mov	x0, #0x0
000000000049bc4c	add	x9, x0, x28, lsl #3
000000000049bc50	mov	x10, x9
000000000049bc54	str	x27, [x10], #0x8
000000000049bc58	ldp	x11, x8, [x19, #0x8]
000000000049bc5c	cmp	x8, x11
000000000049bc60	b.eq	0x49bc78
000000000049bc64	ldr	x12, [x8, #-0x8]!
000000000049bc68	str	x12, [x9, #-0x8]!
000000000049bc6c	cmp	x8, x11
000000000049bc70	b.ne	0x49bc64
000000000049bc74	ldr	x8, [x20]
000000000049bc78	add	x11, x0, x1, lsl #3
000000000049bc7c	stp	x9, x10, [x19, #0x8]
000000000049bc80	str	x11, [x19, #0x18]
000000000049bc84	cbz	x8, 0x49bc90
000000000049bc88	mov	x0, x8
000000000049bc8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049bc90	add	x24, x24, #0x8
000000000049bc94	ldr	x8, [x23, #0x8]
000000000049bc98	cmp	x24, x8
000000000049bc9c	b.ne	0x49bbf0
000000000049bca0	ldr	x22, [x22, #0x18]
000000000049bca4	cbz	x22, 0x49bd74
000000000049bca8	ldp	x23, x8, [x22]
000000000049bcac	cmp	x23, x8
000000000049bcb0	b.eq	0x49bd74
000000000049bcb4	add	x20, x19, #0x20
000000000049bcb8	add	x21, x19, #0x30
000000000049bcbc	mov	x24, #0x7ffffffffffffff8
000000000049bcc0	mov	x25, #0x1fffffffffffffff
000000000049bcc4	ldr	x26, [x23]
000000000049bcc8	ldp	x8, x9, [x19, #0x28]
000000000049bccc	cmp	x8, x9
000000000049bcd0	b.eq	0x49bce0
000000000049bcd4	str	x26, [x8], #0x8
000000000049bcd8	str	x8, [x19, #0x28]
000000000049bcdc	b	0x49bd64
000000000049bce0	ldr	x9, [x20]
000000000049bce4	sub	x8, x8, x9
000000000049bce8	asr	x27, x8, #3
000000000049bcec	add	x9, x27, #0x1
000000000049bcf0	lsr	x10, x9, #61
000000000049bcf4	cbnz	x10, 0x49bd90
000000000049bcf8	asr	x10, x8, #2
000000000049bcfc	cmp	x10, x9
000000000049bd00	csel	x9, x10, x9, hi
000000000049bd04	cmp	x8, x24
000000000049bd08	csel	x1, x9, x25, lo
000000000049bd0c	cbz	x1, 0x49bd1c
000000000049bd10	mov	x0, x21
000000000049bd14	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000049bd18	b	0x49bd20
000000000049bd1c	mov	x0, #0x0
000000000049bd20	add	x9, x0, x27, lsl #3
000000000049bd24	mov	x10, x9
000000000049bd28	str	x26, [x10], #0x8
000000000049bd2c	ldp	x11, x8, [x19, #0x20]
000000000049bd30	cmp	x8, x11
000000000049bd34	b.eq	0x49bd4c
000000000049bd38	ldr	x12, [x8, #-0x8]!
000000000049bd3c	str	x12, [x9, #-0x8]!
000000000049bd40	cmp	x8, x11
000000000049bd44	b.ne	0x49bd38
000000000049bd48	ldr	x8, [x20]
000000000049bd4c	add	x11, x0, x1, lsl #3
000000000049bd50	stp	x9, x10, [x19, #0x20]
000000000049bd54	str	x11, [x19, #0x30]
000000000049bd58	cbz	x8, 0x49bd64
000000000049bd5c	mov	x0, x8
000000000049bd60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049bd64	add	x23, x23, #0x8
000000000049bd68	ldr	x8, [x22, #0x8]
000000000049bd6c	cmp	x23, x8
000000000049bd70	b.ne	0x49bcc4
000000000049bd74	ldp	x29, x30, [sp, #0x50]
000000000049bd78	ldp	x20, x19, [sp, #0x40]
000000000049bd7c	ldp	x22, x21, [sp, #0x30]
000000000049bd80	ldp	x24, x23, [sp, #0x20]
000000000049bd84	ldp	x26, x25, [sp, #0x10]
000000000049bd88	ldp	x28, x27, [sp], #0x60
000000000049bd8c	ret
000000000049bd90	mov	x0, x20
000000000049bd94	bl	__ZNKSt3__16vectorIP10ccMoleculeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `lmsStructureHit::lmsStructureHit(int, ccMoleculeOrReaction*, int, float)`

- **符号原名**：`__ZN15lmsStructureHitC2EiP20ccMoleculeOrReactionif`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000000d5b28	stp	d9, d8, [sp, #-0x40]!
00000000000d5b2c	stp	x22, x21, [sp, #0x10]
00000000000d5b30	stp	x20, x19, [sp, #0x20]
00000000000d5b34	stp	x29, x30, [sp, #0x30]
00000000000d5b38	add	x29, sp, #0x30
00000000000d5b3c	fmov	s8, s0
00000000000d5b40	mov	x19, x0
00000000000d5b44	movi.2d	v0, #0000000000000000
00000000000d5b48	mov	x21, x0
00000000000d5b4c	str	q0, [x21, #0x8]!
00000000000d5b50	stur	q0, [x0, #0x28]
00000000000d5b54	stur	q0, [x0, #0x18]
00000000000d5b58	str	x2, [x0]
00000000000d5b5c	stp	w1, w3, [x0, #0x38]
00000000000d5b60	mov	x1, x2
00000000000d5b64	bl	__ZN15lmsStructureHit18PopulateComponentsEP20ccMoleculeOrReaction
00000000000d5b68	mov	x0, x19
00000000000d5b6c	fmov	s0, s8
00000000000d5b70	bl	__ZN15lmsStructureHit17SetMappedFractionEf
00000000000d5b74	mov	x0, x19
00000000000d5b78	ldp	x29, x30, [sp, #0x30]
00000000000d5b7c	ldp	x20, x19, [sp, #0x20]
00000000000d5b80	ldp	x22, x21, [sp, #0x10]
00000000000d5b84	ldp	d9, d8, [sp], #0x40
00000000000d5b88	ret
00000000000d5b8c	mov	x20, x0
00000000000d5b90	ldr	x0, [x19, #0x20]
00000000000d5b94	cbz	x0, 0xd5ba0
00000000000d5b98	str	x0, [x19, #0x28]
00000000000d5b9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d5ba0	ldr	x0, [x21]
00000000000d5ba4	cbz	x0, 0xd5bb0
00000000000d5ba8	str	x0, [x19, #0x10]
00000000000d5bac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d5bb0	mov	x0, x20
00000000000d5bb4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lmsStructureHit::~lmsStructureHit()`

- **符号原名**：`__ZN15lmsStructureHitD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000000d5d6c	stp	x20, x19, [sp, #-0x20]!
00000000000d5d70	stp	x29, x30, [sp, #0x10]
00000000000d5d74	add	x29, sp, #0x10
00000000000d5d78	mov	x19, x0
00000000000d5d7c	ldr	x0, [x0]
00000000000d5d80	cbz	x0, 0xd5d94
00000000000d5d84	ldr	x8, [x0]
00000000000d5d88	ldr	x8, [x8, #0x8]
00000000000d5d8c	blr	x8
00000000000d5d90	str	xzr, [x19]
00000000000d5d94	ldr	x0, [x19, #0x20]
00000000000d5d98	cbz	x0, 0xd5da4
00000000000d5d9c	str	x0, [x19, #0x28]
00000000000d5da0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d5da4	ldr	x0, [x19, #0x8]
00000000000d5da8	cbz	x0, 0xd5db4
00000000000d5dac	str	x0, [x19, #0x10]
00000000000d5db0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d5db4	mov	x0, x19
00000000000d5db8	ldp	x29, x30, [sp, #0x10]
00000000000d5dbc	ldp	x20, x19, [sp], #0x20
00000000000d5dc0	ret
```

### `lmsStructureHit::SetMappedFraction(float)`

- **符号原名**：`__ZN15lmsStructureHit17SetMappedFractionEf`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000049bd98	fmov	s1, #1.00000000
000000000049bd9c	fmin	s1, s0, s1
000000000049bda0	fcmp	s0, #0.0
000000000049bda4	movi	d0, #0000000000000000
000000000049bda8	fcsel	s0, s0, s1, mi
000000000049bdac	str	s0, [x0, #0x40]
000000000049bdb0	ret
```


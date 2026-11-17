# 类反汇编规范：`SNTrivialNameParentGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNTrivialNameParentGroup::SNTrivialNameParentGroup(SNTrivialName const&)` | 77 | Complex |
| `SNTrivialNameParentGroup::~SNTrivialNameParentGroup()` | 60 | Complex |
| `SNTrivialNameParentGroup::~SNTrivialNameParentGroup()` | 1 | Trivial/Inline |
| `SNTrivialNameParentGroup::~SNTrivialNameParentGroup()` | 5 | Medium |
| `SNTrivialNameParentGroup::GetBaseGroupAtoms()` | 43 | Complex |
| `SNTrivialNameParentGroup::GetIgnoredAtomStereo()` | 41 | Complex |
| `SNTrivialNameParentGroup::GetIgnoredBondStereo()` | 41 | Complex |
| `SNTrivialNameParentGroup::GetFunctionalPositions()` | 41 | Complex |
| `SNTrivialNameParentGroup::GetSubstitutedPositions()` | 41 | Complex |
| `SNTrivialNameParentGroup::GetLocants()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNTrivialNameParentGroup::SNTrivialNameParentGroup(SNTrivialName const&)`

- **符号原名**：`__ZN24SNTrivialNameParentGroupC2ERK13SNTrivialName`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000001cf850	stp	x24, x23, [sp, #-0x40]!
00000000001cf854	stp	x22, x21, [sp, #0x10]
00000000001cf858	stp	x20, x19, [sp, #0x20]
00000000001cf85c	stp	x29, x30, [sp, #0x30]
00000000001cf860	add	x29, sp, #0x30
00000000001cf864	mov	x22, x1
00000000001cf868	mov	x19, x0
00000000001cf86c	adrp	x8, 2039 ; 0x9c6000
00000000001cf870	add	x8, x8, #0x270
00000000001cf874	add	x8, x8, #0x10
00000000001cf878	mov	x20, x0
00000000001cf87c	str	x8, [x20], #0x8
00000000001cf880	ldrsb	w8, [x1, #0x6bf]
00000000001cf884	tbnz	w8, #0x1f, 0x1cf8a0
00000000001cf888	add	x8, x22, #0x6a8
00000000001cf88c	ldr	q0, [x8]
00000000001cf890	ldr	x8, [x8, #0x10]
00000000001cf894	str	x8, [x20, #0x10]
00000000001cf898	str	q0, [x20]
00000000001cf89c	b	0x1cf8b0
00000000001cf8a0	ldr	x1, [x22, #0x6a8]
00000000001cf8a4	ldr	x2, [x22, #0x6b0]
00000000001cf8a8	mov	x0, x20
00000000001cf8ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001cf8b0	add	x21, x19, #0x20
00000000001cf8b4	ldrsb	w8, [x22, #0x6d7]
00000000001cf8b8	tbnz	w8, #0x1f, 0x1cf8d4
00000000001cf8bc	add	x8, x22, #0x6c0
00000000001cf8c0	ldr	q0, [x8]
00000000001cf8c4	ldr	x8, [x8, #0x10]
00000000001cf8c8	str	x8, [x21, #0x10]
00000000001cf8cc	str	q0, [x21]
00000000001cf8d0	b	0x1cf8e4
00000000001cf8d4	ldr	x1, [x22, #0x6c0]
00000000001cf8d8	ldr	x2, [x22, #0x6c8]
00000000001cf8dc	mov	x0, x21
00000000001cf8e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001cf8e4	add	x23, x19, #0x38
00000000001cf8e8	mov	x0, x23
00000000001cf8ec	mov	x1, x22
00000000001cf8f0	bl	__ZN17SNTrivialNameSpecC2ERKS_
00000000001cf8f4	add	x0, x19, #0x710
00000000001cf8f8	add	x1, x22, #0x6d8
00000000001cf8fc	bl	__ZN12SNQueryMatchC2ERKS_
00000000001cf900	adrp	x8, 2035 ; 0x9c2000
00000000001cf904	add	x8, x8, #0x788
00000000001cf908	add	x9, x8, #0x10
00000000001cf90c	str	x9, [x19, #0x38]
00000000001cf910	add	x8, x8, #0x30
00000000001cf914	str	x8, [x19, #0x710]
00000000001cf918	movi.2d	v0, #0000000000000000
00000000001cf91c	str	q0, [x19, #0x890]
00000000001cf920	str	q0, [x19, #0x8a0]
00000000001cf924	str	q0, [x19, #0x8b0]
00000000001cf928	mov	x0, x19
00000000001cf92c	ldp	x29, x30, [sp, #0x30]
00000000001cf930	ldp	x20, x19, [sp, #0x20]
00000000001cf934	ldp	x22, x21, [sp, #0x10]
00000000001cf938	ldp	x24, x23, [sp], #0x40
00000000001cf93c	ret
00000000001cf940	mov	x22, x0
00000000001cf944	b	0x1cf96c
00000000001cf948	mov	x22, x0
00000000001cf94c	mov	x0, x23
00000000001cf950	bl	__ZN17SNTrivialNameSpecD2Ev
00000000001cf954	b	0x1cf95c
00000000001cf958	mov	x22, x0
00000000001cf95c	ldrsb	w8, [x19, #0x37]
00000000001cf960	tbz	w8, #0x1f, 0x1cf96c
00000000001cf964	ldr	x0, [x21]
00000000001cf968	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cf96c	ldrsb	w8, [x19, #0x1f]
00000000001cf970	tbz	w8, #0x1f, 0x1cf97c
00000000001cf974	ldr	x0, [x20]
00000000001cf978	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cf97c	mov	x0, x22
00000000001cf980	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameParentGroup::~SNTrivialNameParentGroup()`

- **符号原名**：`__ZN24SNTrivialNameParentGroupD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
0000000000326a14	stp	x20, x19, [sp, #-0x20]!
0000000000326a18	stp	x29, x30, [sp, #0x10]
0000000000326a1c	add	x29, sp, #0x10
0000000000326a20	mov	x19, x0
0000000000326a24	adrp	x8, 1696 ; 0x9c6000
0000000000326a28	add	x8, x8, #0x280
0000000000326a2c	str	x8, [x0]
0000000000326a30	ldr	x0, [x0, #0x8b8]
0000000000326a34	cbz	x0, 0x326a44
0000000000326a38	ldr	x8, [x0]
0000000000326a3c	ldr	x8, [x8, #0x8]
0000000000326a40	blr	x8
0000000000326a44	str	xzr, [x19, #0x8b8]
0000000000326a48	ldr	x0, [x19, #0x890]
0000000000326a4c	cbz	x0, 0x326a5c
0000000000326a50	ldr	x8, [x0]
0000000000326a54	ldr	x8, [x8, #0x8]
0000000000326a58	blr	x8
0000000000326a5c	str	xzr, [x19, #0x890]
0000000000326a60	ldr	x0, [x19, #0x8a8]
0000000000326a64	cbz	x0, 0x326a74
0000000000326a68	ldr	x8, [x0]
0000000000326a6c	ldr	x8, [x8, #0x8]
0000000000326a70	blr	x8
0000000000326a74	str	xzr, [x19, #0x8a8]
0000000000326a78	ldr	x0, [x19, #0x8b0]
0000000000326a7c	cbz	x0, 0x326a8c
0000000000326a80	ldr	x8, [x0]
0000000000326a84	ldr	x8, [x8, #0x8]
0000000000326a88	blr	x8
0000000000326a8c	str	xzr, [x19, #0x8b0]
0000000000326a90	ldr	x0, [x19, #0x898]
0000000000326a94	cbz	x0, 0x326aa4
0000000000326a98	ldr	x8, [x0]
0000000000326a9c	ldr	x8, [x8, #0x8]
0000000000326aa0	blr	x8
0000000000326aa4	str	xzr, [x19, #0x898]
0000000000326aa8	ldr	x0, [x19, #0x8a0]
0000000000326aac	cbz	x0, 0x326abc
0000000000326ab0	ldr	x8, [x0]
0000000000326ab4	ldr	x8, [x8, #0x8]
0000000000326ab8	blr	x8
0000000000326abc	str	xzr, [x19, #0x8a0]
0000000000326ac0	add	x20, x19, #0x38
0000000000326ac4	add	x0, x19, #0x710
0000000000326ac8	bl	__ZN12SNQueryMatchD2Ev
0000000000326acc	mov	x0, x20
0000000000326ad0	bl	__ZN17SNTrivialNameSpecD2Ev
0000000000326ad4	ldrsb	w8, [x19, #0x37]
0000000000326ad8	tbz	w8, #0x1f, 0x326ae4
0000000000326adc	ldr	x0, [x19, #0x20]
0000000000326ae0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326ae4	ldrsb	w8, [x19, #0x1f]
0000000000326ae8	tbz	w8, #0x1f, 0x326af4
0000000000326aec	ldr	x0, [x19, #0x8]
0000000000326af0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326af4	mov	x0, x19
0000000000326af8	ldp	x29, x30, [sp, #0x10]
0000000000326afc	ldp	x20, x19, [sp], #0x20
0000000000326b00	ret
```

### `SNTrivialNameParentGroup::GetBaseGroupAtoms()`

- **符号原名**：`__ZN24SNTrivialNameParentGroup17GetBaseGroupAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000326b1c	stp	x22, x21, [sp, #-0x30]!
0000000000326b20	stp	x20, x19, [sp, #0x10]
0000000000326b24	stp	x29, x30, [sp, #0x20]
0000000000326b28	add	x29, sp, #0x20
0000000000326b2c	mov	x19, x0
0000000000326b30	ldr	x8, [x0, #0x890]
0000000000326b34	cbnz	x8, 0x326ba0
0000000000326b38	mov	w0, #0x58
0000000000326b3c	bl	0x889298 ; symbol stub for: __Znwm
0000000000326b40	mov	x20, x0
0000000000326b44	mov	w1, #-0x1
0000000000326b48	bl	__ZN5ccSetC1Ei
0000000000326b4c	str	x20, [x19, #0x890]
0000000000326b50	add	x20, x19, #0x720
0000000000326b54	mov	x0, x20
0000000000326b58	mov	w1, #-0x1
0000000000326b5c	bl	__ZNK5ccSet7NextMemEi
0000000000326b60	cmn	w0, #0x1
0000000000326b64	b.eq	0x326ba0
0000000000326b68	mov	x21, x0
0000000000326b6c	ldr	x0, [x19, #0x890]
0000000000326b70	ldr	x8, [x19, #0x7d0]
0000000000326b74	ldrsw	x8, [x8, w21, sxtw #2]
0000000000326b78	ldr	x9, [x19, #0x800]
0000000000326b7c	ldr	w1, [x9, x8, lsl #2]
0000000000326b80	mov	w2, #0x1
0000000000326b84	bl	__ZN5ccSet6SetMemEib
0000000000326b88	mov	x0, x20
0000000000326b8c	mov	x1, x21
0000000000326b90	bl	__ZNK5ccSet7NextMemEi
0000000000326b94	mov	x21, x0
0000000000326b98	cmn	w0, #0x1
0000000000326b9c	b.ne	0x326b6c
0000000000326ba0	ldr	x0, [x19, #0x890]
0000000000326ba4	ldp	x29, x30, [sp, #0x20]
0000000000326ba8	ldp	x20, x19, [sp, #0x10]
0000000000326bac	ldp	x22, x21, [sp], #0x30
0000000000326bb0	ret
0000000000326bb4	mov	x19, x0
0000000000326bb8	mov	x0, x20
0000000000326bbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326bc0	mov	x0, x19
0000000000326bc4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameParentGroup::GetIgnoredAtomStereo()`

- **符号原名**：`__ZN24SNTrivialNameParentGroup20GetIgnoredAtomStereoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000326bc8	stp	x22, x21, [sp, #-0x30]!
0000000000326bcc	stp	x20, x19, [sp, #0x10]
0000000000326bd0	stp	x29, x30, [sp, #0x20]
0000000000326bd4	add	x29, sp, #0x20
0000000000326bd8	mov	x19, x0
0000000000326bdc	ldr	x8, [x0, #0x898]
0000000000326be0	cbnz	x8, 0x326c44
0000000000326be4	mov	w0, #0x58
0000000000326be8	bl	0x889298 ; symbol stub for: __Znwm
0000000000326bec	mov	x20, x0
0000000000326bf0	mov	w1, #-0x1
0000000000326bf4	bl	__ZN5ccSetC1Ei
0000000000326bf8	str	x20, [x19, #0x898]
0000000000326bfc	add	x20, x19, #0x4b8
0000000000326c00	mov	x0, x20
0000000000326c04	mov	w1, #-0x1
0000000000326c08	bl	__ZNK5ccSet7NextMemEi
0000000000326c0c	cmn	w0, #0x1
0000000000326c10	b.eq	0x326c44
0000000000326c14	mov	x21, x0
0000000000326c18	ldr	x0, [x19, #0x898]
0000000000326c1c	ldr	x8, [x19, #0x800]
0000000000326c20	ldr	w1, [x8, w21, sxtw #2]
0000000000326c24	mov	w2, #0x1
0000000000326c28	bl	__ZN5ccSet6SetMemEib
0000000000326c2c	mov	x0, x20
0000000000326c30	mov	x1, x21
0000000000326c34	bl	__ZNK5ccSet7NextMemEi
0000000000326c38	mov	x21, x0
0000000000326c3c	cmn	w0, #0x1
0000000000326c40	b.ne	0x326c18
0000000000326c44	ldr	x0, [x19, #0x898]
0000000000326c48	ldp	x29, x30, [sp, #0x20]
0000000000326c4c	ldp	x20, x19, [sp, #0x10]
0000000000326c50	ldp	x22, x21, [sp], #0x30
0000000000326c54	ret
0000000000326c58	mov	x19, x0
0000000000326c5c	mov	x0, x20
0000000000326c60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326c64	mov	x0, x19
0000000000326c68	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameParentGroup::GetIgnoredBondStereo()`

- **符号原名**：`__ZN24SNTrivialNameParentGroup20GetIgnoredBondStereoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000326c6c	stp	x22, x21, [sp, #-0x30]!
0000000000326c70	stp	x20, x19, [sp, #0x10]
0000000000326c74	stp	x29, x30, [sp, #0x20]
0000000000326c78	add	x29, sp, #0x20
0000000000326c7c	mov	x19, x0
0000000000326c80	ldr	x8, [x0, #0x8a0]
0000000000326c84	cbnz	x8, 0x326ce8
0000000000326c88	mov	w0, #0x58
0000000000326c8c	bl	0x889298 ; symbol stub for: __Znwm
0000000000326c90	mov	x20, x0
0000000000326c94	mov	w1, #-0x1
0000000000326c98	bl	__ZN5ccSetC1Ei
0000000000326c9c	str	x20, [x19, #0x8a0]
0000000000326ca0	add	x20, x19, #0x510
0000000000326ca4	mov	x0, x20
0000000000326ca8	mov	w1, #-0x1
0000000000326cac	bl	__ZNK5ccSet7NextMemEi
0000000000326cb0	cmn	w0, #0x1
0000000000326cb4	b.eq	0x326ce8
0000000000326cb8	mov	x21, x0
0000000000326cbc	ldr	x0, [x19, #0x8a0]
0000000000326cc0	ldr	x8, [x19, #0x860]
0000000000326cc4	ldr	w1, [x8, w21, sxtw #2]
0000000000326cc8	mov	w2, #0x1
0000000000326ccc	bl	__ZN5ccSet6SetMemEib
0000000000326cd0	mov	x0, x20
0000000000326cd4	mov	x1, x21
0000000000326cd8	bl	__ZNK5ccSet7NextMemEi
0000000000326cdc	mov	x21, x0
0000000000326ce0	cmn	w0, #0x1
0000000000326ce4	b.ne	0x326cbc
0000000000326ce8	ldr	x0, [x19, #0x8a0]
0000000000326cec	ldp	x29, x30, [sp, #0x20]
0000000000326cf0	ldp	x20, x19, [sp, #0x10]
0000000000326cf4	ldp	x22, x21, [sp], #0x30
0000000000326cf8	ret
0000000000326cfc	mov	x19, x0
0000000000326d00	mov	x0, x20
0000000000326d04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326d08	mov	x0, x19
0000000000326d0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameParentGroup::GetFunctionalPositions()`

- **符号原名**：`__ZN24SNTrivialNameParentGroup22GetFunctionalPositionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000326d10	stp	x22, x21, [sp, #-0x30]!
0000000000326d14	stp	x20, x19, [sp, #0x10]
0000000000326d18	stp	x29, x30, [sp, #0x20]
0000000000326d1c	add	x29, sp, #0x20
0000000000326d20	mov	x19, x0
0000000000326d24	ldr	x8, [x0, #0x8a8]
0000000000326d28	cbnz	x8, 0x326d8c
0000000000326d2c	mov	w0, #0x58
0000000000326d30	bl	0x889298 ; symbol stub for: __Znwm
0000000000326d34	mov	x20, x0
0000000000326d38	mov	w1, #-0x1
0000000000326d3c	bl	__ZN5ccSetC1Ei
0000000000326d40	str	x20, [x19, #0x8a8]
0000000000326d44	add	x20, x19, #0x3b0
0000000000326d48	mov	x0, x20
0000000000326d4c	mov	w1, #-0x1
0000000000326d50	bl	__ZNK5ccSet7NextMemEi
0000000000326d54	cmn	w0, #0x1
0000000000326d58	b.eq	0x326d8c
0000000000326d5c	mov	x21, x0
0000000000326d60	ldr	x0, [x19, #0x8a8]
0000000000326d64	ldr	x8, [x19, #0x800]
0000000000326d68	ldr	w1, [x8, w21, sxtw #2]
0000000000326d6c	mov	w2, #0x1
0000000000326d70	bl	__ZN5ccSet6SetMemEib
0000000000326d74	mov	x0, x20
0000000000326d78	mov	x1, x21
0000000000326d7c	bl	__ZNK5ccSet7NextMemEi
0000000000326d80	mov	x21, x0
0000000000326d84	cmn	w0, #0x1
0000000000326d88	b.ne	0x326d60
0000000000326d8c	ldr	x0, [x19, #0x8a8]
0000000000326d90	ldp	x29, x30, [sp, #0x20]
0000000000326d94	ldp	x20, x19, [sp, #0x10]
0000000000326d98	ldp	x22, x21, [sp], #0x30
0000000000326d9c	ret
0000000000326da0	mov	x19, x0
0000000000326da4	mov	x0, x20
0000000000326da8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326dac	mov	x0, x19
0000000000326db0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameParentGroup::GetSubstitutedPositions()`

- **符号原名**：`__ZN24SNTrivialNameParentGroup23GetSubstitutedPositionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000326db4	stp	x22, x21, [sp, #-0x30]!
0000000000326db8	stp	x20, x19, [sp, #0x10]
0000000000326dbc	stp	x29, x30, [sp, #0x20]
0000000000326dc0	add	x29, sp, #0x20
0000000000326dc4	mov	x19, x0
0000000000326dc8	ldr	x8, [x0, #0x8b0]
0000000000326dcc	cbnz	x8, 0x326e30
0000000000326dd0	mov	w0, #0x58
0000000000326dd4	bl	0x889298 ; symbol stub for: __Znwm
0000000000326dd8	mov	x20, x0
0000000000326ddc	mov	w1, #-0x1
0000000000326de0	bl	__ZN5ccSetC1Ei
0000000000326de4	str	x20, [x19, #0x8b0]
0000000000326de8	add	x20, x19, #0x1a0
0000000000326dec	mov	x0, x20
0000000000326df0	mov	w1, #-0x1
0000000000326df4	bl	__ZNK5ccSet7NextMemEi
0000000000326df8	cmn	w0, #0x1
0000000000326dfc	b.eq	0x326e30
0000000000326e00	mov	x21, x0
0000000000326e04	ldr	x0, [x19, #0x8b0]
0000000000326e08	ldr	x8, [x19, #0x800]
0000000000326e0c	ldr	w1, [x8, w21, sxtw #2]
0000000000326e10	mov	w2, #0x1
0000000000326e14	bl	__ZN5ccSet6SetMemEib
0000000000326e18	mov	x0, x20
0000000000326e1c	mov	x1, x21
0000000000326e20	bl	__ZNK5ccSet7NextMemEi
0000000000326e24	mov	x21, x0
0000000000326e28	cmn	w0, #0x1
0000000000326e2c	b.ne	0x326e04
0000000000326e30	ldr	x0, [x19, #0x8b0]
0000000000326e34	ldp	x29, x30, [sp, #0x20]
0000000000326e38	ldp	x20, x19, [sp, #0x10]
0000000000326e3c	ldp	x22, x21, [sp], #0x30
0000000000326e40	ret
0000000000326e44	mov	x19, x0
0000000000326e48	mov	x0, x20
0000000000326e4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326e50	mov	x0, x19
0000000000326e54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameParentGroup::GetLocants()`

- **符号原名**：`__ZN24SNTrivialNameParentGroup10GetLocantsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000326e58	stp	x20, x19, [sp, #-0x20]!
0000000000326e5c	stp	x29, x30, [sp, #0x10]
0000000000326e60	add	x29, sp, #0x10
0000000000326e64	ldr	x19, [x0, #0x8b8]
0000000000326e68	cbnz	x19, 0x326e90
0000000000326e6c	mov	x20, x0
0000000000326e70	mov	w0, #0x148
0000000000326e74	bl	0x889298 ; symbol stub for: __Znwm
0000000000326e78	mov	x19, x0
0000000000326e7c	add	x1, x20, #0x40
0000000000326e80	add	x2, x20, #0x5a8
0000000000326e84	add	x3, x20, #0x800
0000000000326e88	bl	__ZN18SNFixedABASLocantsC2ERK5ccSetRKNSt3__13mapIi8SNLocantNS3_4lessIiEENS3_9allocatorINS3_4pairIKiS5_EEEEEERKN10AbasHitMap3MapE
0000000000326e8c	str	x19, [x20, #0x8b8]
0000000000326e90	mov	x0, x19
0000000000326e94	ldp	x29, x30, [sp, #0x10]
0000000000326e98	ldp	x20, x19, [sp], #0x20
0000000000326e9c	ret
0000000000326ea0	mov	x20, x0
0000000000326ea4	mov	x0, x19
0000000000326ea8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326eac	mov	x0, x20
0000000000326eb0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameParentGroup::~SNTrivialNameParentGroup()`

- **符号原名**：`__ZN24SNTrivialNameParentGroupD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000326b08	stp	x29, x30, [sp, #-0x10]!
0000000000326b0c	mov	x29, sp
0000000000326b10	bl	__ZN24SNTrivialNameParentGroupD2Ev
0000000000326b14	ldp	x29, x30, [sp], #0x10
0000000000326b18	b	0x889280 ; symbol stub for: __ZdlPv
```


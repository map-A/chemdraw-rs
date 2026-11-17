# 类反汇编规范：`CDStructureName`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDStructureName::CDStructureName()` | 43 | Complex |
| `CDStructureName::CDStructureName()` | 1 | Trivial/Inline |
| `CDStructureName::IsAvailable() const` | 8 | Medium |
| `CDStructureName::IsUpdating() const` | 4 | Trivial/Inline |
| `CDStructureName::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDStructureName::UpdateSelf()` | 61 | Complex |
| `CDStructureName::HandleGeneratedName(StyledCaptionText const&)` | 68 | Complex |
| `CDStructureName::HandleErrorGeneratingName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 27 | Medium |
| `CDStructureName::~CDStructureName()` | 12 | Medium |
| `CDStructureName::~CDStructureName()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDStructureName::HandleGeneratedName(StyledCaptionText const&)`

- **符号原名**：`__ZN15CDStructureName19HandleGeneratedNameERK17StyledCaptionText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000003c9c08	sub	sp, sp, #0xa0
00000000003c9c0c	stp	x22, x21, [sp, #0x70]
00000000003c9c10	stp	x20, x19, [sp, #0x80]
00000000003c9c14	stp	x29, x30, [sp, #0x90]
00000000003c9c18	add	x29, sp, #0x90
00000000003c9c1c	mov	x20, x1
00000000003c9c20	mov	x19, x0
00000000003c9c24	ldp	x8, x9, [x0, #0x80]
00000000003c9c28	stp	xzr, xzr, [x0, #0x80]
00000000003c9c2c	add	x10, sp, #0x40
00000000003c9c30	add	x0, x10, #0x8
00000000003c9c34	stp	x8, x9, [sp, #0x40]
00000000003c9c38	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c9c3c	add	x8, sp, #0x40
00000000003c9c40	mov	x0, x20
00000000003c9c44	bl	__ZNK17StyledCaptionText7GetTextEv
00000000003c9c48	ldrsb	w8, [sp, #0x57]
00000000003c9c4c	tbnz	w8, #0x1f, 0x3c9c64
00000000003c9c50	cbz	w8, 0x3c9c70
00000000003c9c54	mov	x0, x19
00000000003c9c58	mov	x1, x20
00000000003c9c5c	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000003c9c60	b	0x3c9cd8
00000000003c9c64	ldp	x0, x21, [sp, #0x40]
00000000003c9c68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c9c6c	cbnz	x21, 0x3c9c54
00000000003c9c70	adrp	x1, 617 ; 0x632000
00000000003c9c74	add	x1, x1, #0x40a ; literal pool for: "A name could not be generated for this structure."
00000000003c9c78	add	x0, sp, #0x28
00000000003c9c7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c9c80	mov	x8, sp
00000000003c9c84	mov	x0, x19
00000000003c9c88	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000003c9c8c	add	x0, sp, #0x40
00000000003c9c90	add	x1, sp, #0x28
00000000003c9c94	mov	x2, sp
00000000003c9c98	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000003c9c9c	add	x1, sp, #0x40
00000000003c9ca0	mov	x0, x19
00000000003c9ca4	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000003c9ca8	ldr	x0, [sp, #0x58]
00000000003c9cac	cbz	x0, 0x3c9cb8
00000000003c9cb0	str	x0, [sp, #0x60]
00000000003c9cb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c9cb8	ldrsb	w8, [sp, #0x57]
00000000003c9cbc	tbz	w8, #0x1f, 0x3c9cc8
00000000003c9cc0	ldr	x0, [sp, #0x40]
00000000003c9cc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c9cc8	ldrsb	w8, [sp, #0x3f]
00000000003c9ccc	tbz	w8, #0x1f, 0x3c9cd8
00000000003c9cd0	ldr	x0, [sp, #0x28]
00000000003c9cd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c9cd8	ldp	x29, x30, [sp, #0x90]
00000000003c9cdc	ldp	x20, x19, [sp, #0x80]
00000000003c9ce0	ldp	x22, x21, [sp, #0x70]
00000000003c9ce4	add	sp, sp, #0xa0
00000000003c9ce8	ret
00000000003c9cec	mov	x19, x0
00000000003c9cf0	add	x0, sp, #0x40
00000000003c9cf4	bl	__ZN17StyledCaptionTextD1Ev
00000000003c9cf8	b	0x3c9d00
00000000003c9cfc	mov	x19, x0
00000000003c9d00	ldrsb	w8, [sp, #0x3f]
00000000003c9d04	tbz	w8, #0x1f, 0x3c9d10
00000000003c9d08	ldr	x0, [sp, #0x28]
00000000003c9d0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c9d10	mov	x0, x19
00000000003c9d14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStructureName::UpdateSelf()`

- **符号原名**：`__ZN15CDStructureName10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000003c9ab4	sub	sp, sp, #0x80
00000000003c9ab8	stp	x20, x19, [sp, #0x60]
00000000003c9abc	stp	x29, x30, [sp, #0x70]
00000000003c9ac0	add	x29, sp, #0x70
00000000003c9ac4	mov	x19, x0
00000000003c9ac8	ldr	x20, [x0, #0x60]
00000000003c9acc	mov	x0, x20
00000000003c9ad0	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
00000000003c9ad4	ldr	x8, [x20, #0xf0]
00000000003c9ad8	ldr	x8, [x8, #0x10]
00000000003c9adc	cbnz	x8, 0x3c9b7c
00000000003c9ae0	adrp	x8, 0 ; 0x3c9000
00000000003c9ae4	add	x8, x8, #0xc08
00000000003c9ae8	stp	xzr, x19, [sp, #0x30]
00000000003c9aec	adrp	x9, 689 ; 0x67a000
00000000003c9af0	ldr	x9, [x9, #0xb40] ; literal pool symbol address: __ZZN5boost10function_nIvJRK17StyledCaptionTextEE9assign_toINS_3_bi6bind_tINS6_11unspecifiedENS_4_mfi2mfIM15CDStructureNameFvS3_EvSB_JS3_EEENS6_4listIJNS6_5valueIPSB_EENS_3argILi1EEEEEEEEEEvT_E13stored_vtable
00000000003c9af4	stp	x9, x8, [sp, #0x20]
00000000003c9af8	adrp	x8, 0 ; 0x3c9000
00000000003c9afc	add	x8, x8, #0xd18
00000000003c9b00	stp	xzr, x19, [sp, #0x10]
00000000003c9b04	adrp	x9, 689 ; 0x67a000
00000000003c9b08	ldr	x9, [x9, #0xb48] ; literal pool symbol address: __ZZN5boost10function_nIvJRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEE9assign_toINS_3_bi6bind_tINSC_11unspecifiedENS_4_mfi2mfIM15CDStructureNameFvS9_EvSH_JS9_EEENSC_4listIJNSC_5valueIPSH_EENS_3argILi1EEEEEEEEEEvT_E13stored_vtable
00000000003c9b0c	stp	x9, x8, [sp]
00000000003c9b10	sub	x20, x29, #0x30
00000000003c9b14	sub	x8, x29, #0x30
00000000003c9b18	add	x0, sp, #0x20
00000000003c9b1c	mov	x1, sp
00000000003c9b20	bl	__ZN7PromiseI17StyledCaptionTextNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEE11MakePromiseERKN5boost8functionIFvRKS0_EEERKNSA_IFvRKS7_EEE
00000000003c9b24	sub	x8, x29, #0x20
00000000003c9b28	add	x0, x8, #0x8
00000000003c9b2c	add	x20, x20, #0x8
00000000003c9b30	ldp	x8, x9, [x29, #-0x30]
00000000003c9b34	ldp	x10, x11, [x19, #0x80]!
00000000003c9b38	stp	xzr, xzr, [x29, #-0x30]
00000000003c9b3c	stp	x8, x9, [x19]
00000000003c9b40	stp	x10, x11, [x29, #-0x20]
00000000003c9b44	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c9b48	mov	x0, x20
00000000003c9b4c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c9b50	mov	x0, sp
00000000003c9b54	bl	__ZN5boost10function_nIvJRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEED2Ev
00000000003c9b58	add	x0, sp, #0x20
00000000003c9b5c	bl	__ZN5boost10function_nIvJRK17StyledCaptionTextEED2Ev
00000000003c9b60	bl	__ZN22StructureToNameService16GetSharedServiceEv
00000000003c9b64	ldr	x0, [x0]
00000000003c9b68	ldur	x1, [x19, #-0x20]
00000000003c9b6c	ldr	x8, [x0]
00000000003c9b70	ldr	x8, [x8, #0x20]
00000000003c9b74	mov	x2, x19
00000000003c9b78	blr	x8
00000000003c9b7c	ldp	x29, x30, [sp, #0x70]
00000000003c9b80	ldp	x20, x19, [sp, #0x60]
00000000003c9b84	add	sp, sp, #0x80
00000000003c9b88	ret
00000000003c9b8c	mov	x19, x0
00000000003c9b90	mov	x0, sp
00000000003c9b94	bl	__ZN5boost10function_nIvJRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEED2Ev
00000000003c9b98	add	x0, sp, #0x20
00000000003c9b9c	bl	__ZN5boost10function_nIvJRK17StyledCaptionTextEED2Ev
00000000003c9ba0	mov	x0, x19
00000000003c9ba4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStructureName::CDStructureName()`

- **符号原名**：`__ZN15CDStructureNameC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000003c99cc	sub	sp, sp, #0x40
00000000003c99d0	stp	x20, x19, [sp, #0x20]
00000000003c99d4	stp	x29, x30, [sp, #0x30]
00000000003c99d8	add	x29, sp, #0x30
00000000003c99dc	mov	x19, x0
00000000003c99e0	bl	__ZN21ChemicalPropertyValueC2Ev
00000000003c99e4	adrp	x8, 731 ; 0x6a4000
00000000003c99e8	add	x8, x8, #0x378
00000000003c99ec	str	x8, [x0]
00000000003c99f0	stp	xzr, xzr, [x0, #0x80]
00000000003c99f4	adrp	x1, 587 ; 0x614000
00000000003c99f8	add	x1, x1, #0xcff ; literal pool for: ""
00000000003c99fc	add	x0, sp, #0x8
00000000003c9a00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c9a04	add	x1, sp, #0x8
00000000003c9a08	mov	x0, x19
00000000003c9a0c	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003c9a10	ldrsb	w8, [sp, #0x1f]
00000000003c9a14	tbz	w8, #0x1f, 0x3c9a20
00000000003c9a18	ldr	x0, [sp, #0x8]
00000000003c9a1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c9a20	mov	x0, x19
00000000003c9a24	mov	w1, #0xbb4
00000000003c9a28	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000003c9a2c	mov	x0, x19
00000000003c9a30	ldp	x29, x30, [sp, #0x30]
00000000003c9a34	ldp	x20, x19, [sp, #0x20]
00000000003c9a38	add	sp, sp, #0x40
00000000003c9a3c	ret
00000000003c9a40	b	0x3c9a5c
00000000003c9a44	mov	x20, x0
00000000003c9a48	ldrsb	w8, [sp, #0x1f]
00000000003c9a4c	tbz	w8, #0x1f, 0x3c9a60
00000000003c9a50	ldr	x0, [sp, #0x8]
00000000003c9a54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c9a58	b	0x3c9a60
00000000003c9a5c	mov	x20, x0
00000000003c9a60	add	x0, x19, #0x88
00000000003c9a64	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c9a68	mov	x0, x19
00000000003c9a6c	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003c9a70	mov	x0, x20
00000000003c9a74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStructureName::HandleErrorGeneratingName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15CDStructureName25HandleErrorGeneratingNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003c9d18	sub	sp, sp, #0x50
00000000003c9d1c	stp	x20, x19, [sp, #0x30]
00000000003c9d20	stp	x29, x30, [sp, #0x40]
00000000003c9d24	add	x29, sp, #0x40
00000000003c9d28	mov	x19, x0
00000000003c9d2c	mov	x0, sp
00000000003c9d30	bl	__ZN17StyledCaptionTextC1Ev
00000000003c9d34	mov	x1, sp
00000000003c9d38	mov	x0, x19
00000000003c9d3c	bl	__ZN15CDStructureName19HandleGeneratedNameERK17StyledCaptionText
00000000003c9d40	ldr	x0, [sp, #0x18]
00000000003c9d44	cbz	x0, 0x3c9d50
00000000003c9d48	str	x0, [sp, #0x20]
00000000003c9d4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c9d50	ldrsb	w8, [sp, #0x17]
00000000003c9d54	tbz	w8, #0x1f, 0x3c9d60
00000000003c9d58	ldr	x0, [sp]
00000000003c9d5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c9d60	ldp	x29, x30, [sp, #0x40]
00000000003c9d64	ldp	x20, x19, [sp, #0x30]
00000000003c9d68	add	sp, sp, #0x50
00000000003c9d6c	ret
00000000003c9d70	mov	x19, x0
00000000003c9d74	mov	x0, sp
00000000003c9d78	bl	__ZN17StyledCaptionTextD1Ev
00000000003c9d7c	mov	x0, x19
00000000003c9d80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStructureName::~CDStructureName()`

- **符号原名**：`__ZN15CDStructureNameD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000003c9db4	stp	x20, x19, [sp, #-0x20]!
00000000003c9db8	stp	x29, x30, [sp, #0x10]
00000000003c9dbc	add	x29, sp, #0x10
00000000003c9dc0	mov	x19, x0
00000000003c9dc4	adrp	x8, 731 ; 0x6a4000
00000000003c9dc8	add	x8, x8, #0x378
00000000003c9dcc	str	x8, [x0], #0x88
00000000003c9dd0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c9dd4	mov	x0, x19
00000000003c9dd8	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003c9ddc	ldp	x29, x30, [sp, #0x10]
00000000003c9de0	ldp	x20, x19, [sp], #0x20
00000000003c9de4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CDStructureName::~CDStructureName()`

- **符号原名**：`__ZN15CDStructureNameD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000003c9d84	stp	x20, x19, [sp, #-0x20]!
00000000003c9d88	stp	x29, x30, [sp, #0x10]
00000000003c9d8c	add	x29, sp, #0x10
00000000003c9d90	mov	x19, x0
00000000003c9d94	adrp	x8, 731 ; 0x6a4000
00000000003c9d98	add	x8, x8, #0x378
00000000003c9d9c	str	x8, [x0], #0x88
00000000003c9da0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c9da4	mov	x0, x19
00000000003c9da8	ldp	x29, x30, [sp, #0x10]
00000000003c9dac	ldp	x20, x19, [sp], #0x20
00000000003c9db0	b	__ZN21ChemicalPropertyValueD2Ev
```

### `CDStructureName::IsAvailable() const`

- **符号原名**：`__ZNK15CDStructureName11IsAvailableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000003c9a7c	stp	x29, x30, [sp, #-0x10]!
00000000003c9a80	mov	x29, sp
00000000003c9a84	bl	__ZN22StructureToNameService16GetSharedServiceEv
00000000003c9a88	ldr	x0, [x0]
00000000003c9a8c	ldr	x8, [x0]
00000000003c9a90	ldr	x1, [x8, #0x10]
00000000003c9a94	ldp	x29, x30, [sp], #0x10
00000000003c9a98	br	x1
```


# 类反汇编规范：`ChemPropsChemicalPropertyValue`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemPropsChemicalPropertyValue::ChemPropsChemicalPropertyValue(CDXChemicalPropertyType, CDXDatumID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 41 | Complex |
| `ChemPropsChemicalPropertyValue::ChemPropsChemicalPropertyValue(CDXChemicalPropertyType, CDXDatumID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `ChemPropsChemicalPropertyValue::GetPropertyType() const` | 2 | Trivial/Inline |
| `ChemPropsChemicalPropertyValue::UpdateSelf()` | 175 | Complex |
| `ChemPropsChemicalPropertyValue::SetHelper(boost::shared_ptr<ChemPropsChemicalPropertyValue::ChemPropsHelper> const&)` | 2 | Trivial/Inline |
| `ChemPropsChemicalPropertyValue::ChemPropsHelper::GetValueFromSelection(CDXChemicalPropertyType, CdSelection const&) const` | 17 | Medium |
| `ChemPropsChemicalPropertyValue::ChemPropsHelper::~ChemPropsHelper()` | 1 | Trivial/Inline |
| `ChemPropsChemicalPropertyValue::ChemPropsHelper::~ChemPropsHelper()` | 1 | Trivial/Inline |
| `ChemPropsChemicalPropertyValue::~ChemPropsChemicalPropertyValue()` | 12 | Medium |
| `ChemPropsChemicalPropertyValue::~ChemPropsChemicalPropertyValue()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemPropsChemicalPropertyValue::UpdateSelf()`

- **符号原名**：`__ZN30ChemPropsChemicalPropertyValue10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：175 行

```asm
00000000001a6988	sub	sp, sp, #0xb0
00000000001a698c	stp	x22, x21, [sp, #0x80]
00000000001a6990	stp	x20, x19, [sp, #0x90]
00000000001a6994	stp	x29, x30, [sp, #0xa0]
00000000001a6998	add	x29, sp, #0xa0
00000000001a699c	mov	x19, x0
00000000001a69a0	mov	w0, #0x35
00000000001a69a4	bl	__Z18IsFeatureAvailable7Feature
00000000001a69a8	tbz	w0, #0x0, 0x1a6b18
00000000001a69ac	ldp	x20, x8, [x19, #0x60]
00000000001a69b0	stp	x20, x8, [x29, #-0x30]
00000000001a69b4	cbz	x8, 0x1a69c4
00000000001a69b8	add	x8, x8, #0x8
00000000001a69bc	mov	w9, #0x1
00000000001a69c0	ldadd	x9, x8, [x8]
00000000001a69c4	mov	x0, x20
00000000001a69c8	bl	__ZNK11CdSelection15GetNumFragmentsEv
00000000001a69cc	cmp	w0, #0x2
00000000001a69d0	b.ge	0x1a6b48
00000000001a69d4	mov	x0, x20
00000000001a69d8	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000001a69dc	bl	0x57505c ; symbol stub for: __ZNK2cs19csFormulaProperties12GetExactMassEv
00000000001a69e0	ldr	d0, [x0]
00000000001a69e4	fcmp	d0, #0.0
00000000001a69e8	b.eq	0x1a6b64
00000000001a69ec	adrp	x8, 1322 ; 0x6d0000
00000000001a69f0	add	x8, x8, #0x828
00000000001a69f4	ldaprb	w8, [x8]
00000000001a69f8	tbz	w8, #0x0, 0x1a6b98
00000000001a69fc	ldur	x20, [x29, #-0x30]
00000000001a6a00	mov	x0, x20
00000000001a6a04	bl	__ZNK11CdSelection16HasQuadrupleBondEv
00000000001a6a08	cmp	w0, #0x0
00000000001a6a0c	b.gt	0x1a6afc
00000000001a6a10	mov	x0, x20
00000000001a6a14	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000001a6a18	bl	0x575050 ; symbol stub for: __ZNK2cs19csFormulaProperties11GetNumAtomsEv
00000000001a6a1c	adrp	x8, 1322 ; 0x6d0000
00000000001a6a20	ldr	w8, [x8, #0x820]
00000000001a6a24	scvtf	d1, w8
00000000001a6a28	fcmp	d0, d1
00000000001a6a2c	b.gt	0x1a6afc
00000000001a6a30	ldr	x21, [x19, #0x88]
00000000001a6a34	ldr	x8, [x19]
00000000001a6a38	ldr	x8, [x8, #0x10]
00000000001a6a3c	mov	x0, x19
00000000001a6a40	blr	x8
00000000001a6a44	mov	x1, x0
00000000001a6a48	ldr	x8, [x21]
00000000001a6a4c	ldr	x9, [x8, #0x10]
00000000001a6a50	sub	x8, x29, #0x48
00000000001a6a54	mov	x0, x21
00000000001a6a58	mov	x2, x20
00000000001a6a5c	blr	x9
00000000001a6a60	mov	x8, sp
00000000001a6a64	mov	x0, x19
00000000001a6a68	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000001a6a6c	add	x0, sp, #0x28
00000000001a6a70	sub	x1, x29, #0x48
00000000001a6a74	mov	x2, sp
00000000001a6a78	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000001a6a7c	add	x1, sp, #0x28
00000000001a6a80	mov	x0, x19
00000000001a6a84	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000001a6a88	ldr	x0, [sp, #0x40]
00000000001a6a8c	cbz	x0, 0x1a6a98
00000000001a6a90	str	x0, [sp, #0x48]
00000000001a6a94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a6a98	ldrsb	w8, [sp, #0x3f]
00000000001a6a9c	tbz	w8, #0x1f, 0x1a6aa8
00000000001a6aa0	ldr	x0, [sp, #0x28]
00000000001a6aa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a6aa8	ldursb	w8, [x29, #-0x31]
00000000001a6aac	tbz	w8, #0x1f, 0x1a6ab8
00000000001a6ab0	ldur	x0, [x29, #-0x48]
00000000001a6ab4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a6ab8	ldur	x19, [x29, #-0x28]
00000000001a6abc	cbz	x19, 0x1a6ae8
00000000001a6ac0	add	x8, x19, #0x8
00000000001a6ac4	mov	x9, #-0x1
00000000001a6ac8	ldaddal	x9, x8, [x8]
00000000001a6acc	cbnz	x8, 0x1a6ae8
00000000001a6ad0	ldr	x8, [x19]
00000000001a6ad4	ldr	x8, [x8, #0x10]
00000000001a6ad8	mov	x0, x19
00000000001a6adc	blr	x8
00000000001a6ae0	mov	x0, x19
00000000001a6ae4	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001a6ae8	ldp	x29, x30, [sp, #0xa0]
00000000001a6aec	ldp	x20, x19, [sp, #0x90]
00000000001a6af0	ldp	x22, x21, [sp, #0x80]
00000000001a6af4	add	sp, sp, #0xb0
00000000001a6af8	ret
00000000001a6afc	mov	w0, #0x10
00000000001a6b00	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001a6b04	mov	x20, x0
00000000001a6b08	adrp	x1, 1142 ; 0x61c000
00000000001a6b0c	add	x1, x1, #0x671 ; literal pool for: "The property can't be calculated because the structure is too complex"
00000000001a6b10	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001a6b14	b	0x1a6b7c
00000000001a6b18	mov	w0, #0x10
00000000001a6b1c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001a6b20	mov	x20, x0
00000000001a6b24	adrp	x1, 1142 ; 0x61c000
00000000001a6b28	add	x1, x1, #0x5b5 ; literal pool for: "The property can't be calculated because ChemProp is not available"
00000000001a6b2c	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001a6b30	adrp	x1, 1236 ; 0x67a000
00000000001a6b34	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001a6b38	adrp	x2, 1236 ; 0x67a000
00000000001a6b3c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001a6b40	mov	x0, x20
00000000001a6b44	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001a6b48	mov	w0, #0x10
00000000001a6b4c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001a6b50	mov	x20, x0
00000000001a6b54	adrp	x1, 1142 ; 0x61c000
00000000001a6b58	add	x1, x1, #0x5f8 ; literal pool for: "The property can't be calculated for multiple structures"
00000000001a6b5c	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001a6b60	b	0x1a6b7c
00000000001a6b64	mov	w0, #0x10
00000000001a6b68	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001a6b6c	mov	x20, x0
00000000001a6b70	adrp	x1, 1142 ; 0x61c000
00000000001a6b74	add	x1, x1, #0x631 ; literal pool for: "The property can't be calculated because the structure is empty"
00000000001a6b78	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001a6b7c	adrp	x1, 1236 ; 0x67a000
00000000001a6b80	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001a6b84	adrp	x2, 1236 ; 0x67a000
00000000001a6b88	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001a6b8c	mov	x0, x20
00000000001a6b90	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001a6b94	brk	#0x1
00000000001a6b98	adrp	x0, 1322 ; 0x6d0000
00000000001a6b9c	add	x0, x0, #0x828
00000000001a6ba0	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000001a6ba4	cbz	w0, 0x1a69fc
00000000001a6ba8	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
00000000001a6bac	mov	w8, #0x63
00000000001a6bb0	adrp	x9, 1322 ; 0x6d0000
00000000001a6bb4	str	w8, [x9, #0x820]
00000000001a6bb8	adrp	x0, 1322 ; 0x6d0000
00000000001a6bbc	add	x0, x0, #0x828
00000000001a6bc0	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000001a6bc4	b	0x1a69fc
00000000001a6bc8	mov	x19, x0
00000000001a6bcc	adrp	x0, 1322 ; 0x6d0000
00000000001a6bd0	add	x0, x0, #0x828
00000000001a6bd4	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
00000000001a6bd8	b	0x1a6c34
00000000001a6bdc	b	0x1a6c04
00000000001a6be0	b	0x1a6c04
00000000001a6be4	mov	x19, x0
00000000001a6be8	mov	x0, x20
00000000001a6bec	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001a6bf0	b	0x1a6c3c
00000000001a6bf4	mov	x19, x0
00000000001a6bf8	add	x0, sp, #0x28
00000000001a6bfc	bl	__ZN17StyledCaptionTextD1Ev
00000000001a6c00	b	0x1a6c18
00000000001a6c04	mov	x19, x0
00000000001a6c08	mov	x0, x20
00000000001a6c0c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001a6c10	b	0x1a6c34
00000000001a6c14	mov	x19, x0
00000000001a6c18	ldursb	w8, [x29, #-0x31]
00000000001a6c1c	tbz	w8, #0x1f, 0x1a6c34
00000000001a6c20	ldur	x0, [x29, #-0x48]
00000000001a6c24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a6c28	b	0x1a6c34
00000000001a6c2c	b	0x1a6c30
00000000001a6c30	mov	x19, x0
00000000001a6c34	sub	x0, x29, #0x30
00000000001a6c38	bl	__ZNSt3__110shared_ptrI14CdSetSelectionED2B8ue170006Ev
00000000001a6c3c	mov	x0, x19
00000000001a6c40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemPropsChemicalPropertyValue::ChemPropsChemicalPropertyValue(CDXChemicalPropertyType, CDXDatumID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN30ChemPropsChemicalPropertyValueC2E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000001a68d8	stp	x22, x21, [sp, #-0x30]!
00000000001a68dc	stp	x20, x19, [sp, #0x10]
00000000001a68e0	stp	x29, x30, [sp, #0x20]
00000000001a68e4	add	x29, sp, #0x20
00000000001a68e8	mov	x20, x3
00000000001a68ec	mov	x21, x2
00000000001a68f0	mov	x22, x1
00000000001a68f4	mov	x19, x0
00000000001a68f8	bl	__ZN21ChemicalPropertyValueC2Ev
00000000001a68fc	adrp	x8, 1252 ; 0x68a000
00000000001a6900	add	x8, x8, #0x3e8
00000000001a6904	str	x8, [x0]
00000000001a6908	str	w22, [x0, #0x80]
00000000001a690c	mov	w0, #0x8
00000000001a6910	bl	0x5759bc ; symbol stub for: __Znwm
00000000001a6914	mov	x1, x0
00000000001a6918	add	x0, x19, #0x88
00000000001a691c	adrp	x8, 1252 ; 0x68a000
00000000001a6920	add	x8, x8, #0x428
00000000001a6924	str	x8, [x1]
00000000001a6928	bl	__ZN5boost10shared_ptrIN30ChemPropsChemicalPropertyValue15ChemPropsHelperEEC2IS2_EEPT_
00000000001a692c	mov	x0, x19
00000000001a6930	mov	x1, x21
00000000001a6934	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000001a6938	mov	x0, x19
00000000001a693c	mov	x1, x20
00000000001a6940	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a6944	mov	x0, x19
00000000001a6948	ldp	x29, x30, [sp, #0x20]
00000000001a694c	ldp	x20, x19, [sp, #0x10]
00000000001a6950	ldp	x22, x21, [sp], #0x30
00000000001a6954	ret
00000000001a6958	mov	x20, x0
00000000001a695c	add	x0, x19, #0x90
00000000001a6960	bl	__ZN5boost6detail12shared_countD2Ev
00000000001a6964	b	0x1a696c
00000000001a6968	mov	x20, x0
00000000001a696c	mov	x0, x19
00000000001a6970	bl	__ZN21ChemicalPropertyValueD2Ev
00000000001a6974	mov	x0, x20
00000000001a6978	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemPropsChemicalPropertyValue::ChemPropsHelper::GetValueFromSelection(CDXChemicalPropertyType, CdSelection const&) const`

- **符号原名**：`__ZNK30ChemPropsChemicalPropertyValue15ChemPropsHelper21GetValueFromSelectionE23CDXChemicalPropertyTypeRK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001a6ca8	stp	x22, x21, [sp, #-0x30]!
00000000001a6cac	stp	x20, x19, [sp, #0x10]
00000000001a6cb0	stp	x29, x30, [sp, #0x20]
00000000001a6cb4	add	x29, sp, #0x20
00000000001a6cb8	mov	x19, x2
00000000001a6cbc	mov	x20, x1
00000000001a6cc0	mov	x21, x8
00000000001a6cc4	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
00000000001a6cc8	ldr	x8, [x0]
00000000001a6ccc	ldr	x3, [x8, #0x50]
00000000001a6cd0	mov	x8, x21
00000000001a6cd4	mov	x1, x19
00000000001a6cd8	mov	x2, x20
00000000001a6cdc	ldp	x29, x30, [sp, #0x20]
00000000001a6ce0	ldp	x20, x19, [sp, #0x10]
00000000001a6ce4	ldp	x22, x21, [sp], #0x30
00000000001a6ce8	br	x3
```

### `ChemPropsChemicalPropertyValue::~ChemPropsChemicalPropertyValue()`

- **符号原名**：`__ZN30ChemPropsChemicalPropertyValueD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000001a6d24	stp	x20, x19, [sp, #-0x20]!
00000000001a6d28	stp	x29, x30, [sp, #0x10]
00000000001a6d2c	add	x29, sp, #0x10
00000000001a6d30	mov	x19, x0
00000000001a6d34	adrp	x8, 1252 ; 0x68a000
00000000001a6d38	add	x8, x8, #0x3e8
00000000001a6d3c	str	x8, [x0], #0x90
00000000001a6d40	bl	__ZN5boost6detail12shared_countD2Ev
00000000001a6d44	mov	x0, x19
00000000001a6d48	bl	__ZN21ChemicalPropertyValueD2Ev
00000000001a6d4c	ldp	x29, x30, [sp, #0x10]
00000000001a6d50	ldp	x20, x19, [sp], #0x20
00000000001a6d54	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `ChemPropsChemicalPropertyValue::~ChemPropsChemicalPropertyValue()`

- **符号原名**：`__ZN30ChemPropsChemicalPropertyValueD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000001a6cf4	stp	x20, x19, [sp, #-0x20]!
00000000001a6cf8	stp	x29, x30, [sp, #0x10]
00000000001a6cfc	add	x29, sp, #0x10
00000000001a6d00	mov	x19, x0
00000000001a6d04	adrp	x8, 1252 ; 0x68a000
00000000001a6d08	add	x8, x8, #0x3e8
00000000001a6d0c	str	x8, [x0], #0x90
00000000001a6d10	bl	__ZN5boost6detail12shared_countD2Ev
00000000001a6d14	mov	x0, x19
00000000001a6d18	ldp	x29, x30, [sp, #0x10]
00000000001a6d1c	ldp	x20, x19, [sp], #0x20
00000000001a6d20	b	__ZN21ChemicalPropertyValueD2Ev
```


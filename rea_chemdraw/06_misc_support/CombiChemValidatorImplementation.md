# 类反汇编规范：`CombiChemValidatorImplementation`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CombiChemValidatorImplementation::ValidateReactants(DocumentMac const&, std::__1::vector<DocumentMac const*, std::__1::allocator<DocumentMac const*>> const&) const` | 1405 | Complex |
| `CombiChemValidatorImplementation::SetGenericReaction(DocumentMac&)` | 40 | Complex |
| `CombiChemValidatorImplementation::~CombiChemValidatorImplementation()` | 1 | Trivial/Inline |
| `CombiChemValidatorImplementation::~CombiChemValidatorImplementation()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CombiChemValidatorImplementation::ValidateReactants(DocumentMac const&, std::__1::vector<DocumentMac const*, std::__1::allocator<DocumentMac const*>> const&) const`

- **符号原名**：`__ZNK32CombiChemValidatorImplementation17ValidateReactantsERK11DocumentMacRKNSt3__16vectorIPS1_NS3_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1405 行

```asm
000000000047acbc	stp	x28, x27, [sp, #-0x60]!
000000000047acc0	stp	x26, x25, [sp, #0x10]
000000000047acc4	stp	x24, x23, [sp, #0x20]
000000000047acc8	stp	x22, x21, [sp, #0x30]
000000000047accc	stp	x20, x19, [sp, #0x40]
000000000047acd0	stp	x29, x30, [sp, #0x50]
000000000047acd4	add	x29, sp, #0x50
000000000047acd8	sub	sp, sp, #0x7a0
000000000047acdc	mov	x19, x2
000000000047ace0	mov	x20, x1
000000000047ace4	mov	x28, x0
000000000047ace8	mov	x22, x8
000000000047acec	stp	xzr, xzr, [x8]
000000000047acf0	str	xzr, [x8, #0x10]
000000000047acf4	add	x0, sp, #0x518
000000000047acf8	mov	w1, #0x0
000000000047acfc	bl	__ZN15ccSearchOptionsC2Eb
000000000047ad00	add	x0, sp, #0x518
000000000047ad04	bl	0x5733d0 ; symbol stub for: __Z31ccMakeDefaultCombiSearchOptionsR15ccSearchOptions
000000000047ad08	mov	x0, x20
000000000047ad0c	bl	__ZNK12DocumentBase10AllObjectsEv
000000000047ad10	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
000000000047ad14	add	x8, sp, #0x3a8
000000000047ad18	mov	x1, #0x0
000000000047ad1c	mov	x2, #0x0
000000000047ad20	mov	w3, #0x48
000000000047ad24	mov	x4, #0x0
000000000047ad28	mov	x5, #0x0
000000000047ad2c	bl	0x57328c ; symbol stub for: __Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
000000000047ad30	ldr	x0, [sp, #0x3a8]
000000000047ad34	str	xzr, [sp, #0x3a8]
000000000047ad38	str	x22, [sp, #0x40]
000000000047ad3c	cbz	x0, 0x47bcf8
000000000047ad40	adrp	x1, 512 ; 0x67a000
000000000047ad44	ldr	x1, [x1, #0x870] ; literal pool symbol address: __ZTI20ccMoleculeOrReaction
000000000047ad48	adrp	x2, 512 ; 0x67a000
000000000047ad4c	ldr	x2, [x2, #0x728] ; literal pool symbol address: __ZTI10ccMolecule
000000000047ad50	mov	x3, #0x0
000000000047ad54	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000047ad58	cbz	x0, 0x47bcf8
000000000047ad5c	mov	x20, x0
000000000047ad60	ldr	x8, [x0]
000000000047ad64	ldr	x8, [x8, #0x70]
000000000047ad68	mov	w1, #0x1
000000000047ad6c	blr	x8
000000000047ad70	str	xzr, [sp, #0x508]
000000000047ad74	str	xzr, [sp, #0x500]
000000000047ad78	str	xzr, [sp, #0x510]
000000000047ad7c	add	x8, sp, #0x500
000000000047ad80	add	x21, x8, #0x10
000000000047ad84	mov	x0, x21
000000000047ad88	mov	w1, #0x1
000000000047ad8c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI19ccNormalizationRuleEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000047ad90	mov	x8, x0
000000000047ad94	ldr	x11, [sp, #0x508]
000000000047ad98	ldr	x0, [sp, #0x500]
000000000047ad9c	add	x9, x8, x1, lsl #2
000000000047ada0	mov	w12, #0x16
000000000047ada4	mov	x10, x8
000000000047ada8	str	w12, [x10], #0x4
000000000047adac	cmp	x11, x0
000000000047adb0	b.eq	0x47adc0
000000000047adb4	ldr	w12, [x11, #-0x4]!
000000000047adb8	str	w12, [x8, #-0x4]!
000000000047adbc	b	0x47adac
000000000047adc0	str	x8, [sp, #0x500]
000000000047adc4	str	x10, [sp, #0x508]
000000000047adc8	str	x9, [sp, #0x510]
000000000047adcc	cbz	x0, 0x47addc
000000000047add0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047add4	ldr	x10, [sp, #0x508]
000000000047add8	ldr	x9, [sp, #0x510]
000000000047addc	cmp	x10, x9
000000000047ade0	str	x20, [sp, #0xb0]
000000000047ade4	b.hs	0x47adfc
000000000047ade8	mov	w8, #0x2d
000000000047adec	str	w8, [x10], #0x4
000000000047adf0	str	x10, [sp, #0x508]
000000000047adf4	mov	x11, x10
000000000047adf8	b	0x47aea8
000000000047adfc	ldr	x0, [sp, #0x500]
000000000047ae00	sub	x8, x10, x0
000000000047ae04	asr	x20, x8, #2
000000000047ae08	add	x8, x20, #0x1
000000000047ae0c	lsr	x11, x8, #62
000000000047ae10	cbnz	x11, 0x47bd5c
000000000047ae14	mov	x11, #0x7ffffffffffffffc
000000000047ae18	sub	x9, x9, x0
000000000047ae1c	asr	x12, x9, #1
000000000047ae20	cmp	x12, x8
000000000047ae24	csel	x8, x12, x8, hi
000000000047ae28	cmp	x9, x11
000000000047ae2c	mov	x9, #0x3fffffffffffffff
000000000047ae30	csel	x1, x8, x9, lo
000000000047ae34	cbz	x1, 0x47ae50
000000000047ae38	mov	x0, x21
000000000047ae3c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI19ccNormalizationRuleEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000047ae40	mov	x8, x0
000000000047ae44	ldr	x10, [sp, #0x508]
000000000047ae48	ldr	x0, [sp, #0x500]
000000000047ae4c	b	0x47ae54
000000000047ae50	mov	x8, #0x0
000000000047ae54	add	x12, x8, x20, lsl #2
000000000047ae58	add	x9, x8, x1, lsl #2
000000000047ae5c	mov	w8, #0x2d
000000000047ae60	mov	x11, x12
000000000047ae64	str	w8, [x11], #0x4
000000000047ae68	cmp	x10, x0
000000000047ae6c	b.eq	0x47ae88
000000000047ae70	ldr	x20, [sp, #0xb0]
000000000047ae74	ldr	w8, [x10, #-0x4]!
000000000047ae78	str	w8, [x12, #-0x4]!
000000000047ae7c	cmp	x10, x0
000000000047ae80	b.ne	0x47ae74
000000000047ae84	b	0x47ae8c
000000000047ae88	ldr	x20, [sp, #0xb0]
000000000047ae8c	str	x12, [sp, #0x500]
000000000047ae90	str	x11, [sp, #0x508]
000000000047ae94	str	x9, [sp, #0x510]
000000000047ae98	cbz	x0, 0x47aea8
000000000047ae9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047aea0	ldr	x11, [sp, #0x508]
000000000047aea4	ldr	x9, [sp, #0x510]
000000000047aea8	cmp	x11, x9
000000000047aeac	b.hs	0x47aec0
000000000047aeb0	mov	w8, #0x2b
000000000047aeb4	str	w8, [x11], #0x4
000000000047aeb8	str	x11, [sp, #0x508]
000000000047aebc	b	0x47af64
000000000047aec0	ldr	x0, [sp, #0x500]
000000000047aec4	sub	x8, x11, x0
000000000047aec8	asr	x20, x8, #2
000000000047aecc	add	x8, x20, #0x1
000000000047aed0	lsr	x10, x8, #62
000000000047aed4	cbnz	x10, 0x47bd68
000000000047aed8	mov	x10, #0x7ffffffffffffffc
000000000047aedc	sub	x9, x9, x0
000000000047aee0	asr	x12, x9, #1
000000000047aee4	cmp	x12, x8
000000000047aee8	csel	x8, x12, x8, hi
000000000047aeec	cmp	x9, x10
000000000047aef0	mov	x9, #0x3fffffffffffffff
000000000047aef4	csel	x1, x8, x9, lo
000000000047aef8	cbz	x1, 0x47af14
000000000047aefc	mov	x0, x21
000000000047af00	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI19ccNormalizationRuleEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000047af04	mov	x8, x0
000000000047af08	ldr	x11, [sp, #0x508]
000000000047af0c	ldr	x0, [sp, #0x500]
000000000047af10	b	0x47af18
000000000047af14	mov	x8, #0x0
000000000047af18	add	x9, x8, x20, lsl #2
000000000047af1c	add	x8, x8, x1, lsl #2
000000000047af20	mov	w12, #0x2b
000000000047af24	mov	x10, x9
000000000047af28	str	w12, [x10], #0x4
000000000047af2c	cmp	x11, x0
000000000047af30	b.eq	0x47af4c
000000000047af34	ldr	x20, [sp, #0xb0]
000000000047af38	ldr	w12, [x11, #-0x4]!
000000000047af3c	str	w12, [x9, #-0x4]!
000000000047af40	cmp	x11, x0
000000000047af44	b.ne	0x47af38
000000000047af48	b	0x47af50
000000000047af4c	ldr	x20, [sp, #0xb0]
000000000047af50	str	x9, [sp, #0x500]
000000000047af54	str	x10, [sp, #0x508]
000000000047af58	str	x8, [sp, #0x510]
000000000047af5c	cbz	x0, 0x47af64
000000000047af60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047af64	add	x4, sp, #0x500
000000000047af68	mov	x0, x20
000000000047af6c	mov	w1, #0x0
000000000047af70	mov	x2, #0x0
000000000047af74	mov	x3, #0x0
000000000047af78	bl	0x573208 ; symbol stub for: __Z11ccNormalizeR20ccMoleculeOrReactiontPP5ccErrPNSt3__16vectorI21ccNormalizationOutputNS4_9allocatorIS6_EEEEPNS5_I19ccNormalizationRuleNS7_ISB_EEEE
000000000047af7c	mov	w21, #0x0
000000000047af80	str	xzr, [sp, #0x4f0]
000000000047af84	str	xzr, [sp, #0x4e8]
000000000047af88	str	xzr, [sp, #0x4f8]
000000000047af8c	add	x8, sp, #0x4e8
000000000047af90	add	x22, x8, #0x10
000000000047af94	mov	x20, #0x7ffffffffffffffc
000000000047af98	mov	x24, #0x3fffffffffffffff
000000000047af9c	ldr	x0, [sp, #0xb0]
000000000047afa0	ldr	x8, [x0]
000000000047afa4	ldr	x8, [x8, #0x130]
000000000047afa8	blr	x8
000000000047afac	cmp	w21, w0
000000000047afb0	b.ge	0x47b084
000000000047afb4	ldr	x0, [sp, #0xb0]
000000000047afb8	ldr	x8, [x0]
000000000047afbc	ldr	x8, [x8, #0x190]
000000000047afc0	mov	x1, x21
000000000047afc4	blr	x8
000000000047afc8	mov	x1, x0
000000000047afcc	mov	x0, x28
000000000047afd0	bl	__ZNK13CombiChemBase14IsAtomAnRGroupERK6ccAtom
000000000047afd4	cbz	w0, 0x47b07c
000000000047afd8	ldr	x9, [sp, #0x4f0]
000000000047afdc	ldr	x8, [sp, #0x4f8]
000000000047afe0	cmp	x9, x8
000000000047afe4	b.hs	0x47aff4
000000000047afe8	str	w21, [x9], #0x4
000000000047afec	str	x9, [sp, #0x4f0]
000000000047aff0	b	0x47b07c
000000000047aff4	ldr	x0, [sp, #0x4e8]
000000000047aff8	sub	x10, x9, x0
000000000047affc	asr	x23, x10, #2
000000000047b000	add	x10, x23, #0x1
000000000047b004	lsr	x11, x10, #62
000000000047b008	cbnz	x11, 0x47bc88
000000000047b00c	sub	x8, x8, x0
000000000047b010	asr	x11, x8, #1
000000000047b014	cmp	x11, x10
000000000047b018	csel	x10, x11, x10, hi
000000000047b01c	cmp	x8, x20
000000000047b020	csel	x1, x10, x24, lo
000000000047b024	cbz	x1, 0x47b040
000000000047b028	mov	x0, x22
000000000047b02c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000047b030	mov	x8, x0
000000000047b034	ldr	x9, [sp, #0x4f0]
000000000047b038	ldr	x0, [sp, #0x4e8]
000000000047b03c	b	0x47b044
000000000047b040	mov	x8, #0x0
000000000047b044	add	x10, x8, x23, lsl #2
000000000047b048	mov	x11, x10
000000000047b04c	str	w21, [x11], #0x4
000000000047b050	cmp	x9, x0
000000000047b054	b.eq	0x47b064
000000000047b058	ldr	w12, [x9, #-0x4]!
000000000047b05c	str	w12, [x10, #-0x4]!
000000000047b060	b	0x47b050
000000000047b064	add	x8, x8, x1, lsl #2
000000000047b068	str	x10, [sp, #0x4e8]
000000000047b06c	str	x11, [sp, #0x4f0]
000000000047b070	str	x8, [sp, #0x4f8]
000000000047b074	cbz	x0, 0x47b07c
000000000047b078	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047b07c	add	w21, w21, #0x1
000000000047b080	b	0x47af9c
000000000047b084	ldp	x20, x8, [x19]
000000000047b088	str	x8, [sp, #0x10]
000000000047b08c	cmp	x20, x8
000000000047b090	ldr	x22, [sp, #0x40]
000000000047b094	b.eq	0x47bc34
000000000047b098	add	x10, sp, #0x3a8
000000000047b09c	add	x21, x10, #0x8
000000000047b0a0	add	x8, sp, #0x4b0
; ... (truncated 1155 instructions)
```

### `CombiChemValidatorImplementation::SetGenericReaction(DocumentMac&)`

- **符号原名**：`__ZN32CombiChemValidatorImplementation18SetGenericReactionER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000047c3f4	sub	sp, sp, #0x50
000000000047c3f8	stp	x22, x21, [sp, #0x20]
000000000047c3fc	stp	x20, x19, [sp, #0x30]
000000000047c400	stp	x29, x30, [sp, #0x40]
000000000047c404	add	x29, sp, #0x40
000000000047c408	mov	x19, x1
000000000047c40c	mov	x20, x0
000000000047c410	mov	x0, x1
000000000047c414	bl	__ZNK12DocumentBase10AllObjectsEv
000000000047c418	ldr	x8, [x0]
000000000047c41c	ldr	x8, [x8, #0x10]
000000000047c420	blr	x8
000000000047c424	mov	x1, x0
000000000047c428	mov	x0, x20
000000000047c42c	bl	__ZNK13CombiChemBase32ClearAssociationMarkersIfPresentERK11CDObjectSetI8CDObjectE
000000000047c430	mov	x21, sp
000000000047c434	mov	x8, sp
000000000047c438	mov	x0, x20
000000000047c43c	mov	x1, x19
000000000047c440	bl	__ZNK13CombiChemBase31GetAttachedDataInfoFromDocumentERK11DocumentMac
000000000047c444	mov	x1, sp
000000000047c448	mov	x0, x20
000000000047c44c	bl	__ZNK13CombiChemBase16MarkAttachedDataERKNSt3__16vectorINS_16AttachedDataInfoENS0_9allocatorIS2_EEEE
000000000047c450	str	x21, [sp, #0x18]
000000000047c454	add	x0, sp, #0x18
000000000047c458	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000047c45c	mov	x0, x20
000000000047c460	mov	x1, x19
000000000047c464	bl	__ZN13CombiChemBase18SetGenericReactionER11DocumentMac
000000000047c468	ldp	x29, x30, [sp, #0x40]
000000000047c46c	ldp	x20, x19, [sp, #0x30]
000000000047c470	ldp	x22, x21, [sp, #0x20]
000000000047c474	add	sp, sp, #0x50
000000000047c478	ret
000000000047c47c	mov	x19, x0
000000000047c480	str	x21, [sp, #0x18]
000000000047c484	add	x0, sp, #0x18
000000000047c488	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000047c48c	mov	x0, x19
000000000047c490	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemValidatorImplementation::~CombiChemValidatorImplementation()`

- **符号原名**：`__ZN32CombiChemValidatorImplementationD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000047c498	stp	x29, x30, [sp, #-0x10]!
000000000047c49c	mov	x29, sp
000000000047c4a0	bl	__ZN13CombiChemBaseD2Ev
000000000047c4a4	ldp	x29, x30, [sp], #0x10
000000000047c4a8	b	0x5759a4 ; symbol stub for: __ZdlPv
```


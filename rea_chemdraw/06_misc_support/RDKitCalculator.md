# 类反汇编规范：`RDKitCalculator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：30

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RDKitCalculator::RDKitCalculator(CdSelection const&)` | 2 | Trivial/Inline |
| `RDKitCalculator::RDKitCalculator(CdSelection const&)` | 2 | Trivial/Inline |
| `RDKitCalculator::CalculateLogP() const` | 85 | Complex |
| `RDKitCalculator::GetFluorineCount() const` | 19 | Medium |
| `RDKitCalculator::GetHeavyAtomCount() const` | 19 | Medium |
| `RDKitCalculator::GetRDMolecule() const` | 137 | Complex |
| `RDKitCalculator::CalculateMolarRefractivity() const` | 52 | Complex |
| `RDKitCalculator::CalculateLabuteASA() const` | 7 | Medium |
| `RDKitCalculator::CalculateFractionCSP3() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfAliphaticHeterocycles() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfAliphaticRings() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfAmideBonds() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfAtomStereoCenters() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfAtoms() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfAromaticHeterocycles() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfAromaticRings() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfBridgeheadAtoms() const` | 6 | Medium |
| `RDKitCalculator::CalculateNumberOfHeavyAtoms() const` | 1 | Trivial/Inline |
| `RDKitCalculator::CalculateNumberOfHeteroatoms() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfHeterocycles() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfHBA() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfHBD() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfLipinskiHBA() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfLipinskiHBD() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfRings() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfRotatableBonds() const` | 6 | Medium |
| `RDKitCalculator::CalculateNumberOfSaturatedHeterocycles() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfSaturatedRings() const` | 5 | Medium |
| `RDKitCalculator::CalculateNumberOfSpiroAtoms() const` | 6 | Medium |
| `RDKitCalculator::CalculateNumberOfUnspecifiedAtomStereoCenters() const` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RDKitCalculator::GetRDMolecule() const`

- **符号原名**：`__ZNK15RDKitCalculator13GetRDMoleculeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：137 行

```asm
0000000000444fa4	sub	sp, sp, #0x70
0000000000444fa8	stp	x22, x21, [sp, #0x40]
0000000000444fac	stp	x20, x19, [sp, #0x50]
0000000000444fb0	stp	x29, x30, [sp, #0x60]
0000000000444fb4	add	x29, sp, #0x60
0000000000444fb8	ldr	x20, [x0, #0x8]
0000000000444fbc	cbnz	x20, 0x4450b0
0000000000444fc0	mov	x19, x0
0000000000444fc4	ldr	x0, [x0]
0000000000444fc8	stp	xzr, xzr, [sp, #0x20]
0000000000444fcc	str	xzr, [sp, #0x30]
0000000000444fd0	add	x3, sp, #0x20
0000000000444fd4	mov	w1, #0x497e
0000000000444fd8	movk	w1, #0x534d, lsl #16
0000000000444fdc	mov	x2, #0x0
0000000000444fe0	bl	__ZNK11CdSelection13GetFileFormatE14FinderFileTypePsRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000444fe4	ldrsb	w8, [x0, #0x17]
0000000000444fe8	tbnz	w8, #0x1f, 0x445000
0000000000444fec	ldr	q0, [x0]
0000000000444ff0	ldr	x8, [x0, #0x10]
0000000000444ff4	str	x8, [sp, #0x10]
0000000000444ff8	str	q0, [sp]
0000000000444ffc	b	0x44500c
0000000000445000	ldp	x1, x2, [x0]
0000000000445004	mov	x0, sp
0000000000445008	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000044500c	ldrsb	w8, [sp, #0x37]
0000000000445010	tbz	w8, #0x1f, 0x44501c
0000000000445014	ldr	x0, [sp, #0x20]
0000000000445018	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044501c	ldrb	w8, [sp, #0x17]
0000000000445020	sxtb	w9, w8
0000000000445024	ldr	x10, [sp, #0x8]
0000000000445028	cmp	w9, #0x0
000000000044502c	csel	x8, x10, x8, lt
0000000000445030	cbz	x8, 0x4450c8
0000000000445034	mov	w8, #0x1010101
0000000000445038	str	w8, [sp, #0x20]
000000000044503c	add	x8, sp, #0x20
0000000000445040	add	x21, x8, #0x8
0000000000445044	stp	xzr, xzr, [sp, #0x30]
0000000000445048	add	x8, x8, #0x10
000000000044504c	str	x8, [sp, #0x28]
0000000000445050	strb	wzr, [sp, #0x26]
0000000000445054	mov	w8, #0x1
0000000000445058	strh	w8, [sp, #0x24]
000000000044505c	add	x8, sp, #0x18
0000000000445060	mov	x0, sp
0000000000445064	add	x1, sp, #0x20
0000000000445068	bl	0x5745e8 ; symbol stub for: __ZN5RDKit2v211SmilesParse13MolFromSmilesERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKNS1_18SmilesParserParamsE
000000000044506c	ldr	x20, [sp, #0x18]
0000000000445070	ldr	x1, [sp, #0x30]
0000000000445074	mov	x0, x21
0000000000445078	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000044507c	ldr	x0, [x19, #0x8]
0000000000445080	str	x20, [x19, #0x8]
0000000000445084	cbz	x0, 0x445098
0000000000445088	ldr	x8, [x0]
000000000044508c	ldr	x8, [x8, #0x8]
0000000000445090	blr	x8
0000000000445094	ldr	x20, [x19, #0x8]
0000000000445098	cbz	x20, 0x4450fc
000000000044509c	ldrsb	w8, [sp, #0x17]
00000000004450a0	tbz	w8, #0x1f, 0x4450b0
00000000004450a4	ldr	x0, [sp]
00000000004450a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004450ac	ldr	x20, [x19, #0x8]
00000000004450b0	mov	x0, x20
00000000004450b4	ldp	x29, x30, [sp, #0x60]
00000000004450b8	ldp	x20, x19, [sp, #0x50]
00000000004450bc	ldp	x22, x21, [sp, #0x40]
00000000004450c0	add	sp, sp, #0x70
00000000004450c4	ret
00000000004450c8	mov	w0, #0x10
00000000004450cc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004450d0	mov	x20, x0
00000000004450d4	adrp	x1, 494 ; 0x633000
00000000004450d8	add	x1, x1, #0xc57 ; literal pool for: "Error creating molecule from empty SMILES"
00000000004450dc	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000004450e0	adrp	x1, 565 ; 0x67a000
00000000004450e4	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000004450e8	adrp	x2, 565 ; 0x67a000
00000000004450ec	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000004450f0	mov	x0, x20
00000000004450f4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004450f8	b	0x445148
00000000004450fc	mov	w0, #0x10
0000000000445100	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000445104	mov	x20, x0
0000000000445108	adrp	x0, 494 ; 0x633000
000000000044510c	add	x0, x0, #0xc81 ; literal pool for: "Error creating molecule from SMILES: "
0000000000445110	add	x8, sp, #0x20
0000000000445114	mov	x1, sp
0000000000445118	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000044511c	mov	w21, #0x1
0000000000445120	add	x1, sp, #0x20
0000000000445124	mov	x0, x20
0000000000445128	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000044512c	mov	w21, #0x0
0000000000445130	adrp	x1, 565 ; 0x67a000
0000000000445134	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000445138	adrp	x2, 565 ; 0x67a000
000000000044513c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000445140	mov	x0, x20
0000000000445144	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000445148	brk	#0x1
000000000044514c	mov	x19, x0
0000000000445150	ldrsb	w8, [sp, #0x37]
0000000000445154	tbz	w8, #0x1f, 0x445168
0000000000445158	ldr	x0, [sp, #0x20]
000000000044515c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000445160	tbnz	w21, #0x0, 0x445180
0000000000445164	b	0x44519c
0000000000445168	cbnz	w21, 0x445180
000000000044516c	b	0x44519c
0000000000445170	b	0x44517c
0000000000445174	mov	x19, x0
0000000000445178	b	0x44519c
000000000044517c	mov	x19, x0
0000000000445180	mov	x0, x20
0000000000445184	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000445188	b	0x44519c
000000000044518c	mov	x19, x0
0000000000445190	ldr	x1, [sp, #0x30]
0000000000445194	mov	x0, x21
0000000000445198	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000044519c	ldrsb	w8, [sp, #0x17]
00000000004451a0	tbz	w8, #0x1f, 0x4451c0
00000000004451a4	ldr	x0, [sp]
00000000004451a8	b	0x4451bc
00000000004451ac	mov	x19, x0
00000000004451b0	ldrsb	w8, [sp, #0x37]
00000000004451b4	tbz	w8, #0x1f, 0x4451c0
00000000004451b8	ldr	x0, [sp, #0x20]
00000000004451bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004451c0	mov	x0, x19
00000000004451c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RDKitCalculator::CalculateLogP() const`

- **符号原名**：`__ZNK15RDKitCalculator13CalculateLogPEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
0000000000444db8	stp	x20, x19, [sp, #-0x20]!
0000000000444dbc	stp	x29, x30, [sp, #0x10]
0000000000444dc0	add	x29, sp, #0x10
0000000000444dc4	mov	x19, x0
0000000000444dc8	adrp	x8, 654 ; 0x6d2000
0000000000444dcc	add	x8, x8, #0x4b0
0000000000444dd0	ldaprb	w8, [x8]
0000000000444dd4	adrp	x20, 654 ; 0x6d2000
0000000000444dd8	tbz	w8, #0x0, 0x444e2c
0000000000444ddc	mov	x0, x19
0000000000444de0	bl	__ZNK15RDKitCalculator16GetFluorineCountEv
0000000000444de4	ldr	w8, [x20, #0x4a8]
0000000000444de8	cmp	w0, w8
0000000000444dec	b.hi	0x444e58
0000000000444df0	adrp	x8, 654 ; 0x6d2000
0000000000444df4	add	x8, x8, #0x4c0
0000000000444df8	ldaprb	w8, [x8]
0000000000444dfc	adrp	x20, 654 ; 0x6d2000
0000000000444e00	tbz	w8, #0x0, 0x444e74
0000000000444e04	mov	x0, x19
0000000000444e08	bl	__ZNK15RDKitCalculator17GetHeavyAtomCountEv
0000000000444e0c	ldr	w8, [x20, #0x4b8]
0000000000444e10	cmp	w0, w8
0000000000444e14	b.hi	0x444ea0
0000000000444e18	mov	x0, x19
0000000000444e1c	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000444e20	ldp	x29, x30, [sp, #0x10]
0000000000444e24	ldp	x20, x19, [sp], #0x20
0000000000444e28	b	0x5745dc ; symbol stub for: __ZN5RDKit11Descriptors9calcClogPERKNS_5ROMolE
0000000000444e2c	adrp	x0, 654 ; 0x6d2000
0000000000444e30	add	x0, x0, #0x4b0
0000000000444e34	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000444e38	cbz	w0, 0x444ddc
0000000000444e3c	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
0000000000444e40	mov	w8, #0x32
0000000000444e44	str	w8, [x20, #0x4a8]
0000000000444e48	adrp	x0, 654 ; 0x6d2000
0000000000444e4c	add	x0, x0, #0x4b0
0000000000444e50	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000444e54	b	0x444ddc
0000000000444e58	mov	w0, #0x10
0000000000444e5c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000444e60	mov	x20, x0
0000000000444e64	adrp	x1, 495 ; 0x633000
0000000000444e68	add	x1, x1, #0xb8a ; literal pool for: "Fluorine atom count exceeds maximum allowed for Log P calculation"
0000000000444e6c	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000444e70	b	0x444eb8
0000000000444e74	adrp	x0, 654 ; 0x6d2000
0000000000444e78	add	x0, x0, #0x4c0
0000000000444e7c	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000444e80	cbz	w0, 0x444e04
0000000000444e84	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
0000000000444e88	mov	w8, #0x96
0000000000444e8c	str	w8, [x20, #0x4b8]
0000000000444e90	adrp	x0, 654 ; 0x6d2000
0000000000444e94	add	x0, x0, #0x4c0
0000000000444e98	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000444e9c	b	0x444e04
0000000000444ea0	mov	w0, #0x10
0000000000444ea4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000444ea8	mov	x20, x0
0000000000444eac	adrp	x1, 495 ; 0x633000
0000000000444eb0	add	x1, x1, #0xbcc ; literal pool for: "Heavy atom count exceeds maximum allowed for Log P calculation"
0000000000444eb4	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000444eb8	adrp	x1, 566 ; 0x67a000
0000000000444ebc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000444ec0	adrp	x2, 566 ; 0x67a000
0000000000444ec4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000444ec8	mov	x0, x20
0000000000444ecc	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000444ed0	mov	x19, x0
0000000000444ed4	adrp	x0, 654 ; 0x6d2000
0000000000444ed8	add	x0, x0, #0x4c0
0000000000444edc	b	0x444eec
0000000000444ee0	mov	x19, x0
0000000000444ee4	adrp	x0, 654 ; 0x6d2000
0000000000444ee8	add	x0, x0, #0x4b0
0000000000444eec	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
0000000000444ef0	b	0x444f04
0000000000444ef4	b	0x444ef8
0000000000444ef8	mov	x19, x0
0000000000444efc	mov	x0, x20
0000000000444f00	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000444f04	mov	x0, x19
0000000000444f08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RDKitCalculator::CalculateMolarRefractivity() const`

- **符号原名**：`__ZNK15RDKitCalculator26CalculateMolarRefractivityEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000004451c8	stp	x20, x19, [sp, #-0x20]!
00000000004451cc	stp	x29, x30, [sp, #0x10]
00000000004451d0	add	x29, sp, #0x10
00000000004451d4	mov	x19, x0
00000000004451d8	adrp	x8, 653 ; 0x6d2000
00000000004451dc	add	x8, x8, #0x4d0
00000000004451e0	ldaprb	w8, [x8]
00000000004451e4	adrp	x20, 653 ; 0x6d2000
00000000004451e8	tbz	w8, #0x0, 0x445214
00000000004451ec	mov	x0, x19
00000000004451f0	bl	__ZNK15RDKitCalculator17GetHeavyAtomCountEv
00000000004451f4	ldr	w8, [x20, #0x4c8]
00000000004451f8	cmp	w0, w8
00000000004451fc	b.hi	0x445240
0000000000445200	mov	x0, x19
0000000000445204	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445208	ldp	x29, x30, [sp, #0x10]
000000000044520c	ldp	x20, x19, [sp], #0x20
0000000000445210	b	0x5745d0 ; symbol stub for: __ZN5RDKit11Descriptors6calcMRERKNS_5ROMolE
0000000000445214	adrp	x0, 653 ; 0x6d2000
0000000000445218	add	x0, x0, #0x4d0
000000000044521c	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000445220	cbz	w0, 0x4451ec
0000000000445224	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
0000000000445228	mov	w8, #0x96
000000000044522c	str	w8, [x20, #0x4c8]
0000000000445230	adrp	x0, 653 ; 0x6d2000
0000000000445234	add	x0, x0, #0x4d0
0000000000445238	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000044523c	b	0x4451ec
0000000000445240	mov	w0, #0x10
0000000000445244	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000445248	mov	x19, x0
000000000044524c	adrp	x1, 494 ; 0x633000
0000000000445250	add	x1, x1, #0xc0b ; literal pool for: "Heavy atom count exceeds maximum allowed for molar refractivity calculation"
0000000000445254	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000445258	adrp	x1, 565 ; 0x67a000
000000000044525c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000445260	adrp	x2, 565 ; 0x67a000
0000000000445264	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000445268	mov	x0, x19
000000000044526c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000445270	mov	x20, x0
0000000000445274	adrp	x0, 653 ; 0x6d2000
0000000000445278	add	x0, x0, #0x4d0
000000000044527c	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
0000000000445280	b	0x445290
0000000000445284	mov	x20, x0
0000000000445288	mov	x0, x19
000000000044528c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000445290	mov	x0, x20
0000000000445294	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RDKitCalculator::GetFluorineCount() const`

- **符号原名**：`__ZNK15RDKitCalculator16GetFluorineCountEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000444f0c	stp	x29, x30, [sp, #-0x10]!
0000000000444f10	mov	x29, sp
0000000000444f14	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000444f18	ldp	x9, x8, [x0, #0x40]
0000000000444f1c	subs	x8, x8, x9
0000000000444f20	b.eq	0x444f4c
0000000000444f24	mov	x0, #0x0
0000000000444f28	asr	x8, x8, #5
0000000000444f2c	add	x9, x9, #0x18
0000000000444f30	ldr	x10, [x9], #0x20
0000000000444f34	ldrb	w10, [x10, #0x2c]
0000000000444f38	cmp	w10, #0x9
0000000000444f3c	cinc	x0, x0, eq
0000000000444f40	subs	x8, x8, #0x1
0000000000444f44	b.ne	0x444f30
0000000000444f48	b	0x444f50
0000000000444f4c	mov	w0, #0x0
0000000000444f50	ldp	x29, x30, [sp], #0x10
0000000000444f54	ret
```

### `RDKitCalculator::GetHeavyAtomCount() const`

- **符号原名**：`__ZNK15RDKitCalculator17GetHeavyAtomCountEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000444f58	stp	x29, x30, [sp, #-0x10]!
0000000000444f5c	mov	x29, sp
0000000000444f60	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000444f64	ldp	x9, x8, [x0, #0x40]
0000000000444f68	subs	x8, x8, x9
0000000000444f6c	b.eq	0x444f98
0000000000444f70	mov	x0, #0x0
0000000000444f74	asr	x8, x8, #5
0000000000444f78	add	x9, x9, #0x18
0000000000444f7c	ldr	x10, [x9], #0x20
0000000000444f80	ldrb	w10, [x10, #0x2c]
0000000000444f84	cmp	w10, #0x1
0000000000444f88	cinc	x0, x0, hi
0000000000444f8c	subs	x8, x8, #0x1
0000000000444f90	b.ne	0x444f7c
0000000000444f94	b	0x444f9c
0000000000444f98	mov	w0, #0x0
0000000000444f9c	ldp	x29, x30, [sp], #0x10
0000000000444fa0	ret
```

### `RDKitCalculator::CalculateLabuteASA() const`

- **符号原名**：`__ZNK15RDKitCalculator18CalculateLabuteASAEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000445298	stp	x29, x30, [sp, #-0x10]!
000000000044529c	mov	x29, sp
00000000004452a0	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004452a4	mov	w1, #0x1
00000000004452a8	mov	w2, #0x0
00000000004452ac	ldp	x29, x30, [sp], #0x10
00000000004452b0	b	0x5744f8 ; symbol stub for: __ZN5RDKit11Descriptors13calcLabuteASAERKNS_5ROMolEbb
```

### `RDKitCalculator::CalculateNumberOfBridgeheadAtoms() const`

- **符号原名**：`__ZNK15RDKitCalculator32CalculateNumberOfBridgeheadAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
0000000000445354	stp	x29, x30, [sp, #-0x10]!
0000000000445358	mov	x29, sp
000000000044535c	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445360	mov	x1, #0x0
0000000000445364	ldp	x29, x30, [sp], #0x10
0000000000445368	b	0x574594 ; symbol stub for: __ZN5RDKit11Descriptors22calcNumBridgeheadAtomsERKNS_5ROMolEPNSt3__16vectorIjNS4_9allocatorIjEEEE
```

### `RDKitCalculator::CalculateNumberOfRotatableBonds() const`

- **符号原名**：`__ZNK15RDKitCalculator31CalculateNumberOfRotatableBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000004453fc	stp	x29, x30, [sp, #-0x10]!
0000000000445400	mov	x29, sp
0000000000445404	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445408	mov	w1, #-0x1
000000000044540c	ldp	x29, x30, [sp], #0x10
0000000000445410	b	0x57457c ; symbol stub for: __ZN5RDKit11Descriptors21calcNumRotatableBondsERKNS_5ROMolENS0_24NumRotatableBondsOptionsE
```

### `RDKitCalculator::CalculateNumberOfSpiroAtoms() const`

- **符号原名**：`__ZNK15RDKitCalculator27CalculateNumberOfSpiroAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000044543c	stp	x29, x30, [sp, #-0x10]!
0000000000445440	mov	x29, sp
0000000000445444	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445448	mov	x1, #0x0
000000000044544c	ldp	x29, x30, [sp], #0x10
0000000000445450	b	0x574534 ; symbol stub for: __ZN5RDKit11Descriptors17calcNumSpiroAtomsERKNS_5ROMolEPNSt3__16vectorIjNS4_9allocatorIjEEEE
```

### `RDKitCalculator::CalculateFractionCSP3() const`

- **符号原名**：`__ZNK15RDKitCalculator21CalculateFractionCSP3Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004452b4	stp	x29, x30, [sp, #-0x10]!
00000000004452b8	mov	x29, sp
00000000004452bc	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004452c0	ldp	x29, x30, [sp], #0x10
00000000004452c4	b	0x57451c ; symbol stub for: __ZN5RDKit11Descriptors16calcFractionCSP3ERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfAliphaticHeterocycles() const`

- **符号原名**：`__ZNK15RDKitCalculator38CalculateNumberOfAliphaticHeterocyclesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004452c8	stp	x29, x30, [sp, #-0x10]!
00000000004452cc	mov	x29, sp
00000000004452d0	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004452d4	ldp	x29, x30, [sp], #0x10
00000000004452d8	b	0x5745ac ; symbol stub for: __ZN5RDKit11Descriptors28calcNumAliphaticHeterocyclesERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfAliphaticRings() const`

- **符号原名**：`__ZNK15RDKitCalculator31CalculateNumberOfAliphaticRingsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004452dc	stp	x29, x30, [sp, #-0x10]!
00000000004452e0	mov	x29, sp
00000000004452e4	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004452e8	ldp	x29, x30, [sp], #0x10
00000000004452ec	b	0x574570 ; symbol stub for: __ZN5RDKit11Descriptors21calcNumAliphaticRingsERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfAmideBonds() const`

- **符号原名**：`__ZNK15RDKitCalculator27CalculateNumberOfAmideBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004452f0	stp	x29, x30, [sp, #-0x10]!
00000000004452f4	mov	x29, sp
00000000004452f8	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004452fc	ldp	x29, x30, [sp], #0x10
0000000000445300	b	0x574528 ; symbol stub for: __ZN5RDKit11Descriptors17calcNumAmideBondsERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfAtomStereoCenters() const`

- **符号原名**：`__ZNK15RDKitCalculator34CalculateNumberOfAtomStereoCentersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000445304	stp	x29, x30, [sp, #-0x10]!
0000000000445308	mov	x29, sp
000000000044530c	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445310	ldp	x29, x30, [sp], #0x10
0000000000445314	b	0x574564 ; symbol stub for: __ZN5RDKit11Descriptors20numAtomStereoCentersERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfAtoms() const`

- **符号原名**：`__ZNK15RDKitCalculator22CalculateNumberOfAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000445318	stp	x29, x30, [sp, #-0x10]!
000000000044531c	mov	x29, sp
0000000000445320	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445324	ldp	x29, x30, [sp], #0x10
0000000000445328	b	0x5744e0 ; symbol stub for: __ZN5RDKit11Descriptors12calcNumAtomsERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfAromaticHeterocycles() const`

- **符号原名**：`__ZNK15RDKitCalculator37CalculateNumberOfAromaticHeterocyclesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000044532c	stp	x29, x30, [sp, #-0x10]!
0000000000445330	mov	x29, sp
0000000000445334	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445338	ldp	x29, x30, [sp], #0x10
000000000044533c	b	0x5745a0 ; symbol stub for: __ZN5RDKit11Descriptors27calcNumAromaticHeterocyclesERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfAromaticRings() const`

- **符号原名**：`__ZNK15RDKitCalculator30CalculateNumberOfAromaticRingsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000445340	stp	x29, x30, [sp, #-0x10]!
0000000000445344	mov	x29, sp
0000000000445348	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
000000000044534c	ldp	x29, x30, [sp], #0x10
0000000000445350	b	0x574558 ; symbol stub for: __ZN5RDKit11Descriptors20calcNumAromaticRingsERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfHeteroatoms() const`

- **符号原名**：`__ZNK15RDKitCalculator28CalculateNumberOfHeteroatomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000445370	stp	x29, x30, [sp, #-0x10]!
0000000000445374	mov	x29, sp
0000000000445378	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
000000000044537c	ldp	x29, x30, [sp], #0x10
0000000000445380	b	0x574540 ; symbol stub for: __ZN5RDKit11Descriptors18calcNumHeteroatomsERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfHeterocycles() const`

- **符号原名**：`__ZNK15RDKitCalculator29CalculateNumberOfHeterocyclesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000445384	stp	x29, x30, [sp, #-0x10]!
0000000000445388	mov	x29, sp
000000000044538c	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445390	ldp	x29, x30, [sp], #0x10
0000000000445394	b	0x57454c ; symbol stub for: __ZN5RDKit11Descriptors19calcNumHeterocyclesERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfHBA() const`

- **符号原名**：`__ZNK15RDKitCalculator20CalculateNumberOfHBAEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000445398	stp	x29, x30, [sp, #-0x10]!
000000000044539c	mov	x29, sp
00000000004453a0	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004453a4	ldp	x29, x30, [sp], #0x10
00000000004453a8	b	0x5744c8 ; symbol stub for: __ZN5RDKit11Descriptors10calcNumHBAERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfHBD() const`

- **符号原名**：`__ZNK15RDKitCalculator20CalculateNumberOfHBDEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004453ac	stp	x29, x30, [sp, #-0x10]!
00000000004453b0	mov	x29, sp
00000000004453b4	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004453b8	ldp	x29, x30, [sp], #0x10
00000000004453bc	b	0x5744d4 ; symbol stub for: __ZN5RDKit11Descriptors10calcNumHBDERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfLipinskiHBA() const`

- **符号原名**：`__ZNK15RDKitCalculator28CalculateNumberOfLipinskiHBAEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004453c0	stp	x29, x30, [sp, #-0x10]!
00000000004453c4	mov	x29, sp
00000000004453c8	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004453cc	ldp	x29, x30, [sp], #0x10
00000000004453d0	b	0x574504 ; symbol stub for: __ZN5RDKit11Descriptors15calcLipinskiHBAERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfLipinskiHBD() const`

- **符号原名**：`__ZNK15RDKitCalculator28CalculateNumberOfLipinskiHBDEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004453d4	stp	x29, x30, [sp, #-0x10]!
00000000004453d8	mov	x29, sp
00000000004453dc	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004453e0	ldp	x29, x30, [sp], #0x10
00000000004453e4	b	0x574510 ; symbol stub for: __ZN5RDKit11Descriptors15calcLipinskiHBDERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfRings() const`

- **符号原名**：`__ZNK15RDKitCalculator22CalculateNumberOfRingsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004453e8	stp	x29, x30, [sp, #-0x10]!
00000000004453ec	mov	x29, sp
00000000004453f0	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
00000000004453f4	ldp	x29, x30, [sp], #0x10
00000000004453f8	b	0x5744ec ; symbol stub for: __ZN5RDKit11Descriptors12calcNumRingsERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfSaturatedHeterocycles() const`

- **符号原名**：`__ZNK15RDKitCalculator38CalculateNumberOfSaturatedHeterocyclesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000445414	stp	x29, x30, [sp, #-0x10]!
0000000000445418	mov	x29, sp
000000000044541c	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445420	ldp	x29, x30, [sp], #0x10
0000000000445424	b	0x5745b8 ; symbol stub for: __ZN5RDKit11Descriptors28calcNumSaturatedHeterocyclesERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfSaturatedRings() const`

- **符号原名**：`__ZNK15RDKitCalculator31CalculateNumberOfSaturatedRingsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000445428	stp	x29, x30, [sp, #-0x10]!
000000000044542c	mov	x29, sp
0000000000445430	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445434	ldp	x29, x30, [sp], #0x10
0000000000445438	b	0x574588 ; symbol stub for: __ZN5RDKit11Descriptors21calcNumSaturatedRingsERKNS_5ROMolE
```

### `RDKitCalculator::CalculateNumberOfUnspecifiedAtomStereoCenters() const`

- **符号原名**：`__ZNK15RDKitCalculator45CalculateNumberOfUnspecifiedAtomStereoCentersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000445454	stp	x29, x30, [sp, #-0x10]!
0000000000445458	mov	x29, sp
000000000044545c	bl	__ZNK15RDKitCalculator13GetRDMoleculeEv
0000000000445460	ldp	x29, x30, [sp], #0x10
0000000000445464	b	0x5745c4 ; symbol stub for: __ZN5RDKit11Descriptors31numUnspecifiedAtomStereoCentersERKNS_5ROMolE
```


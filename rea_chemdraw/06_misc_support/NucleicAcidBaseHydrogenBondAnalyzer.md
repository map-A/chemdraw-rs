# 类反汇编规范：`NucleicAcidBaseHydrogenBondAnalyzer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NucleicAcidBaseHydrogenBondAnalyzer::NucleicAcidBaseHydrogenBondAnalyzer(cceMonomerTemplate const&)` | 24 | Medium |
| `NucleicAcidBaseHydrogenBondAnalyzer::Analyze(cceMonomerTemplate const&)` | 117 | Complex |
| `NucleicAcidBaseHydrogenBondAnalyzer::NucleicAcidBaseHydrogenBondAnalyzer(cceMonomerTemplate const&)` | 1 | Trivial/Inline |
| `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeAsG(ccMolecule const&)` | 525 | Complex |
| `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeAsC(ccMolecule const&)` | 525 | Complex |
| `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeAsA(ccMolecule const&)` | 525 | Complex |
| `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeAsU(ccMolecule const&)` | 525 | Complex |
| `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeOrientation(ccMolecule const&)` | 58 | Complex |
| `NucleicAcidBaseHydrogenBondAnalyzer::AdjustResultsForConnectionPoints(ccMolecule const&)` | 187 | Complex |
| `NucleicAcidBaseHydrogenBondAnalyzer::GetMajorGrooveMapping() const` | 2 | Trivial/Inline |
| `NucleicAcidBaseHydrogenBondAnalyzer::GetInteriorPositionMapping() const` | 2 | Trivial/Inline |
| `NucleicAcidBaseHydrogenBondAnalyzer::GetMinorGrooveMapping() const` | 2 | Trivial/Inline |
| `NucleicAcidBaseHydrogenBondAnalyzer::GetPotentialHydrogenBondCount() const` | 12 | Medium |
| `NucleicAcidBaseHydrogenBondAnalyzer::GetDerivedNaturalAnalog() const` | 1 | Trivial/Inline |
| `NucleicAcidBaseHydrogenBondAnalyzer::GetStructuralClass() const` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeAsG(ccMolecule const&)`

- **符号原名**：`__ZN35NucleicAcidBaseHydrogenBondAnalyzer10AnalyzeAsGERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：525 行

```asm
00000000006fb038	sub	sp, sp, #0xa0
00000000006fb03c	stp	x24, x23, [sp, #0x60]
00000000006fb040	stp	x22, x21, [sp, #0x70]
00000000006fb044	stp	x20, x19, [sp, #0x80]
00000000006fb048	stp	x29, x30, [sp, #0x90]
00000000006fb04c	add	x29, sp, #0x90
00000000006fb050	mov	x19, x1
00000000006fb054	mov	x20, x0
00000000006fb058	adrp	x8, 681 ; 0x9a4000
00000000006fb05c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006fb060	ldr	x8, [x8]
00000000006fb064	stur	x8, [x29, #-0x38]
00000000006fb068	adrp	x8, 758 ; 0x9f1000
00000000006fb06c	add	x8, x8, #0x738
00000000006fb070	ldaprb	w8, [x8]
00000000006fb074	tbz	w8, #0x0, 0x6fb244
00000000006fb078	adrp	x8, 758 ; 0x9f1000
00000000006fb07c	add	x8, x8, #0x858
00000000006fb080	ldaprb	w8, [x8]
00000000006fb084	tbz	w8, #0x0, 0x6fb2dc
00000000006fb088	adrp	x8, 758 ; 0x9f1000
00000000006fb08c	add	x8, x8, #0x978
00000000006fb090	ldaprb	w8, [x8]
00000000006fb094	tbz	w8, #0x0, 0x6fb37c
00000000006fb098	adrp	x8, 758 ; 0x9f1000
00000000006fb09c	add	x8, x8, #0x988
00000000006fb0a0	ldaprb	w8, [x8]
00000000006fb0a4	tbz	w8, #0x0, 0x6fb418
00000000006fb0a8	adrp	x8, 758 ; 0x9f1000
00000000006fb0ac	add	x8, x8, #0x998
00000000006fb0b0	ldaprb	w8, [x8]
00000000006fb0b4	tbz	w8, #0x0, 0x6fb48c
00000000006fb0b8	adrp	x8, 758 ; 0x9f1000
00000000006fb0bc	add	x8, x8, #0x9a8
00000000006fb0c0	ldaprb	w8, [x8]
00000000006fb0c4	tbz	w8, #0x0, 0x6fb508
00000000006fb0c8	adrp	x8, 758 ; 0x9f1000
00000000006fb0cc	add	x8, x8, #0x9b8
00000000006fb0d0	ldaprb	w8, [x8]
00000000006fb0d4	tbz	w8, #0x0, 0x6fb558
00000000006fb0d8	adrp	x8, 758 ; 0x9f1000
00000000006fb0dc	add	x8, x8, #0x9c8
00000000006fb0e0	ldaprb	w8, [x8]
00000000006fb0e4	tbz	w8, #0x0, 0x6fb5cc
00000000006fb0e8	adrp	x8, 758 ; 0x9f1000
00000000006fb0ec	add	x8, x8, #0x9d8
00000000006fb0f0	ldaprb	w8, [x8]
00000000006fb0f4	tbz	w8, #0x0, 0x6fb648
00000000006fb0f8	adrp	x0, 758 ; 0x9f1000
00000000006fb0fc	add	x0, x0, #0x740
00000000006fb100	add	x21, sp, #0x8
00000000006fb104	add	x8, sp, #0x8
00000000006fb108	mov	x1, x19
00000000006fb10c	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fb110	ldp	x22, x23, [sp, #0x8]
00000000006fb114	str	x21, [sp, #0x40]
00000000006fb118	add	x0, sp, #0x40
00000000006fb11c	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fb120	cmp	x22, x23
00000000006fb124	b.eq	0x6fb20c
00000000006fb128	mov	w8, #0x1
00000000006fb12c	mov	x21, x20
00000000006fb130	str	w8, [x21], #0x4
00000000006fb134	adrp	x0, 758 ; 0x9f1000
00000000006fb138	add	x0, x0, #0x620
00000000006fb13c	add	x8, sp, #0x8
00000000006fb140	mov	x1, x19
00000000006fb144	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fb148	adrp	x8, 758 ; 0x9f1000
00000000006fb14c	ldr	w3, [x8, #0x980]
00000000006fb150	adrp	x8, 758 ; 0x9f1000
00000000006fb154	ldr	w4, [x8, #0x9b0]
00000000006fb158	add	x2, sp, #0x8
00000000006fb15c	mov	x0, x19
00000000006fb160	mov	x1, x21
00000000006fb164	mov	w5, #0x2
00000000006fb168	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fb16c	adrp	x0, 758 ; 0x9f1000
00000000006fb170	add	x0, x0, #0x740
00000000006fb174	add	x8, sp, #0x40
00000000006fb178	mov	x1, x19
00000000006fb17c	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fb180	add	x1, x20, #0xc
00000000006fb184	adrp	x8, 758 ; 0x9f1000
00000000006fb188	ldr	w3, [x8, #0x990]
00000000006fb18c	adrp	x8, 758 ; 0x9f1000
00000000006fb190	ldr	w4, [x8, #0x9c0]
00000000006fb194	add	x2, sp, #0x40
00000000006fb198	mov	x0, x19
00000000006fb19c	mov	w5, #0x1
00000000006fb1a0	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fb1a4	adrp	x0, 758 ; 0x9f1000
00000000006fb1a8	add	x0, x0, #0x860
00000000006fb1ac	add	x8, sp, #0x28
00000000006fb1b0	mov	x1, x19
00000000006fb1b4	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fb1b8	add	x1, x20, #0x14
00000000006fb1bc	adrp	x8, 758 ; 0x9f1000
00000000006fb1c0	ldr	w3, [x8, #0x9a0]
00000000006fb1c4	adrp	x8, 758 ; 0x9f1000
00000000006fb1c8	ldr	w4, [x8, #0x9d0]
00000000006fb1cc	add	x20, sp, #0x28
00000000006fb1d0	add	x2, sp, #0x28
00000000006fb1d4	mov	x0, x19
00000000006fb1d8	mov	w5, #0x1
00000000006fb1dc	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fb1e0	str	x20, [sp, #0x20]
00000000006fb1e4	add	x0, sp, #0x20
00000000006fb1e8	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fb1ec	add	x8, sp, #0x40
00000000006fb1f0	str	x8, [sp, #0x28]
00000000006fb1f4	add	x0, sp, #0x28
00000000006fb1f8	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fb1fc	add	x8, sp, #0x8
00000000006fb200	str	x8, [sp, #0x40]
00000000006fb204	add	x0, sp, #0x40
00000000006fb208	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fb20c	cmp	x22, x23
00000000006fb210	cset	w0, ne
00000000006fb214	ldur	x8, [x29, #-0x38]
00000000006fb218	adrp	x9, 681 ; 0x9a4000
00000000006fb21c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006fb220	ldr	x9, [x9]
00000000006fb224	cmp	x9, x8
00000000006fb228	b.ne	0x6fb6c0
00000000006fb22c	ldp	x29, x30, [sp, #0x90]
00000000006fb230	ldp	x20, x19, [sp, #0x80]
00000000006fb234	ldp	x22, x21, [sp, #0x70]
00000000006fb238	ldp	x24, x23, [sp, #0x60]
00000000006fb23c	add	sp, sp, #0xa0
00000000006fb240	ret
00000000006fb244	adrp	x0, 758 ; 0x9f1000
00000000006fb248	add	x0, x0, #0x738
00000000006fb24c	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fb250	cbz	w0, 0x6fb078
00000000006fb254	add	x8, sp, #0x40
00000000006fb258	bl	__ZN12_GLOBAL__N_114GenerateQueryGEv
00000000006fb25c	ldr	x21, [sp, #0x40]
00000000006fb260	str	wzr, [sp, #0x28]
00000000006fb264	add	x0, sp, #0x8
00000000006fb268	add	x1, sp, #0x28
00000000006fb26c	mov	w2, #0x1
00000000006fb270	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fb274	add	x1, sp, #0x8
00000000006fb278	mov	x0, x21
00000000006fb27c	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fb280	adrp	x0, 758 ; 0x9f1000
00000000006fb284	add	x0, x0, #0x620
00000000006fb288	mov	x1, x21
00000000006fb28c	bl	__ZN10ccMoleculeC1ERKS_
00000000006fb290	ldr	x0, [sp, #0x8]
00000000006fb294	cbz	x0, 0x6fb2a0
00000000006fb298	str	x0, [sp, #0x10]
00000000006fb29c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fb2a0	ldr	x8, [x21]
00000000006fb2a4	ldr	x8, [x8, #0x8]
00000000006fb2a8	mov	x0, x21
00000000006fb2ac	blr	x8
00000000006fb2b0	adrp	x0, -71 ; 0x6b4000
00000000006fb2b4	add	x0, x0, #0xe04
00000000006fb2b8	adrp	x1, 758 ; 0x9f1000
00000000006fb2bc	add	x1, x1, #0x620
00000000006fb2c0	adrp	x2, -1787 ; 0x0
00000000006fb2c4	add	x2, x2, #0x0
00000000006fb2c8	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fb2cc	adrp	x0, 758 ; 0x9f1000
00000000006fb2d0	add	x0, x0, #0x738
00000000006fb2d4	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fb2d8	b	0x6fb078
00000000006fb2dc	adrp	x0, 758 ; 0x9f1000
00000000006fb2e0	add	x0, x0, #0x858
00000000006fb2e4	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fb2e8	cbz	w0, 0x6fb088
00000000006fb2ec	add	x8, sp, #0x40
00000000006fb2f0	bl	__ZN12_GLOBAL__N_114GenerateQueryGEv
00000000006fb2f4	ldr	x21, [sp, #0x40]
00000000006fb2f8	adrp	x8, 616 ; 0x963000
00000000006fb2fc	ldr	d0, [x8, #0x988]
00000000006fb300	str	d0, [sp, #0x28]
00000000006fb304	add	x0, sp, #0x8
00000000006fb308	add	x1, sp, #0x28
00000000006fb30c	mov	w2, #0x2
00000000006fb310	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fb314	add	x1, sp, #0x8
00000000006fb318	mov	x0, x21
00000000006fb31c	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fb320	adrp	x0, 758 ; 0x9f1000
00000000006fb324	add	x0, x0, #0x740
00000000006fb328	mov	x1, x21
00000000006fb32c	bl	__ZN10ccMoleculeC1ERKS_
00000000006fb330	ldr	x0, [sp, #0x8]
00000000006fb334	cbz	x0, 0x6fb340
00000000006fb338	str	x0, [sp, #0x10]
00000000006fb33c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fb340	ldr	x8, [x21]
00000000006fb344	ldr	x8, [x8, #0x8]
00000000006fb348	mov	x0, x21
00000000006fb34c	blr	x8
00000000006fb350	adrp	x0, -71 ; 0x6b4000
00000000006fb354	add	x0, x0, #0xe04
00000000006fb358	adrp	x1, 758 ; 0x9f1000
00000000006fb35c	add	x1, x1, #0x740
00000000006fb360	adrp	x2, -1787 ; 0x0
00000000006fb364	add	x2, x2, #0x0
00000000006fb368	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fb36c	adrp	x0, 758 ; 0x9f1000
00000000006fb370	add	x0, x0, #0x858
00000000006fb374	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fb378	b	0x6fb088
00000000006fb37c	adrp	x0, 758 ; 0x9f1000
00000000006fb380	add	x0, x0, #0x978
00000000006fb384	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fb388	cbz	w0, 0x6fb098
00000000006fb38c	add	x8, sp, #0x40
00000000006fb390	bl	__ZN12_GLOBAL__N_114GenerateQueryGEv
00000000006fb394	ldr	x21, [sp, #0x40]
00000000006fb398	mov	w8, #0x4
00000000006fb39c	str	w8, [sp, #0x28]
00000000006fb3a0	add	x0, sp, #0x8
00000000006fb3a4	add	x1, sp, #0x28
00000000006fb3a8	mov	w2, #0x1
00000000006fb3ac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fb3b0	add	x1, sp, #0x8
00000000006fb3b4	mov	x0, x21
00000000006fb3b8	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fb3bc	adrp	x0, 758 ; 0x9f1000
00000000006fb3c0	add	x0, x0, #0x860
00000000006fb3c4	mov	x1, x21
00000000006fb3c8	bl	__ZN10ccMoleculeC1ERKS_
00000000006fb3cc	ldr	x0, [sp, #0x8]
00000000006fb3d0	cbz	x0, 0x6fb3dc
00000000006fb3d4	str	x0, [sp, #0x10]
00000000006fb3d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fb3dc	ldr	x8, [x21]
00000000006fb3e0	ldr	x8, [x8, #0x8]
00000000006fb3e4	mov	x0, x21
00000000006fb3e8	blr	x8
00000000006fb3ec	adrp	x0, -71 ; 0x6b4000
00000000006fb3f0	add	x0, x0, #0xe04
00000000006fb3f4	adrp	x1, 758 ; 0x9f1000
00000000006fb3f8	add	x1, x1, #0x860
00000000006fb3fc	adrp	x2, -1787 ; 0x0
00000000006fb400	add	x2, x2, #0x0
00000000006fb404	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fb408	adrp	x0, 758 ; 0x9f1000
00000000006fb40c	add	x0, x0, #0x978
00000000006fb410	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fb414	b	0x6fb098
00000000006fb418	adrp	x0, 758 ; 0x9f1000
00000000006fb41c	add	x0, x0, #0x988
; ... (truncated 275 instructions)
```

### `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeAsC(ccMolecule const&)`

- **符号原名**：`__ZN35NucleicAcidBaseHydrogenBondAnalyzer10AnalyzeAsCERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：525 行

```asm
00000000006fb86c	sub	sp, sp, #0xa0
00000000006fb870	stp	x24, x23, [sp, #0x60]
00000000006fb874	stp	x22, x21, [sp, #0x70]
00000000006fb878	stp	x20, x19, [sp, #0x80]
00000000006fb87c	stp	x29, x30, [sp, #0x90]
00000000006fb880	add	x29, sp, #0x90
00000000006fb884	mov	x19, x1
00000000006fb888	mov	x20, x0
00000000006fb88c	adrp	x8, 681 ; 0x9a4000
00000000006fb890	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006fb894	ldr	x8, [x8]
00000000006fb898	stur	x8, [x29, #-0x38]
00000000006fb89c	adrp	x8, 758 ; 0x9f1000
00000000006fb8a0	add	x8, x8, #0xaf8
00000000006fb8a4	ldaprb	w8, [x8]
00000000006fb8a8	tbz	w8, #0x0, 0x6fba78
00000000006fb8ac	adrp	x8, 758 ; 0x9f1000
00000000006fb8b0	add	x8, x8, #0xc18
00000000006fb8b4	ldaprb	w8, [x8]
00000000006fb8b8	tbz	w8, #0x0, 0x6fbb10
00000000006fb8bc	adrp	x8, 758 ; 0x9f1000
00000000006fb8c0	add	x8, x8, #0xd38
00000000006fb8c4	ldaprb	w8, [x8]
00000000006fb8c8	tbz	w8, #0x0, 0x6fbbb0
00000000006fb8cc	adrp	x8, 758 ; 0x9f1000
00000000006fb8d0	add	x8, x8, #0xd48
00000000006fb8d4	ldaprb	w8, [x8]
00000000006fb8d8	tbz	w8, #0x0, 0x6fbc4c
00000000006fb8dc	adrp	x8, 758 ; 0x9f1000
00000000006fb8e0	add	x8, x8, #0xd58
00000000006fb8e4	ldaprb	w8, [x8]
00000000006fb8e8	tbz	w8, #0x0, 0x6fbcc0
00000000006fb8ec	adrp	x8, 758 ; 0x9f1000
00000000006fb8f0	add	x8, x8, #0xd68
00000000006fb8f4	ldaprb	w8, [x8]
00000000006fb8f8	tbz	w8, #0x0, 0x6fbd3c
00000000006fb8fc	adrp	x8, 758 ; 0x9f1000
00000000006fb900	add	x8, x8, #0xd78
00000000006fb904	ldaprb	w8, [x8]
00000000006fb908	tbz	w8, #0x0, 0x6fbd8c
00000000006fb90c	adrp	x8, 758 ; 0x9f1000
00000000006fb910	add	x8, x8, #0xd88
00000000006fb914	ldaprb	w8, [x8]
00000000006fb918	tbz	w8, #0x0, 0x6fbe00
00000000006fb91c	adrp	x8, 758 ; 0x9f1000
00000000006fb920	add	x8, x8, #0xd98
00000000006fb924	ldaprb	w8, [x8]
00000000006fb928	tbz	w8, #0x0, 0x6fbe7c
00000000006fb92c	adrp	x0, 758 ; 0x9f1000
00000000006fb930	add	x0, x0, #0xb00
00000000006fb934	add	x21, sp, #0x8
00000000006fb938	add	x8, sp, #0x8
00000000006fb93c	mov	x1, x19
00000000006fb940	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fb944	ldp	x22, x23, [sp, #0x8]
00000000006fb948	str	x21, [sp, #0x40]
00000000006fb94c	add	x0, sp, #0x40
00000000006fb950	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fb954	cmp	x22, x23
00000000006fb958	b.eq	0x6fba40
00000000006fb95c	mov	w8, #0x2
00000000006fb960	mov	x21, x20
00000000006fb964	str	w8, [x21], #0x4
00000000006fb968	adrp	x0, 758 ; 0x9f1000
00000000006fb96c	add	x0, x0, #0x9e0
00000000006fb970	add	x8, sp, #0x8
00000000006fb974	mov	x1, x19
00000000006fb978	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fb97c	adrp	x8, 758 ; 0x9f1000
00000000006fb980	ldr	w3, [x8, #0xd40]
00000000006fb984	adrp	x8, 758 ; 0x9f1000
00000000006fb988	ldr	w4, [x8, #0xd70]
00000000006fb98c	add	x2, sp, #0x8
00000000006fb990	mov	x0, x19
00000000006fb994	mov	x1, x21
00000000006fb998	mov	w5, #0x1
00000000006fb99c	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fb9a0	adrp	x0, 758 ; 0x9f1000
00000000006fb9a4	add	x0, x0, #0xb00
00000000006fb9a8	add	x8, sp, #0x40
00000000006fb9ac	mov	x1, x19
00000000006fb9b0	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fb9b4	add	x1, x20, #0xc
00000000006fb9b8	adrp	x8, 758 ; 0x9f1000
00000000006fb9bc	ldr	w3, [x8, #0xd50]
00000000006fb9c0	adrp	x8, 758 ; 0x9f1000
00000000006fb9c4	ldr	w4, [x8, #0xd80]
00000000006fb9c8	add	x2, sp, #0x40
00000000006fb9cc	mov	x0, x19
00000000006fb9d0	mov	w5, #0x2
00000000006fb9d4	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fb9d8	adrp	x0, 758 ; 0x9f1000
00000000006fb9dc	add	x0, x0, #0xc20
00000000006fb9e0	add	x8, sp, #0x28
00000000006fb9e4	mov	x1, x19
00000000006fb9e8	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fb9ec	add	x1, x20, #0x14
00000000006fb9f0	adrp	x8, 758 ; 0x9f1000
00000000006fb9f4	ldr	w3, [x8, #0xd60]
00000000006fb9f8	adrp	x8, 758 ; 0x9f1000
00000000006fb9fc	ldr	w4, [x8, #0xd90]
00000000006fba00	add	x20, sp, #0x28
00000000006fba04	add	x2, sp, #0x28
00000000006fba08	mov	x0, x19
00000000006fba0c	mov	w5, #0x2
00000000006fba10	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fba14	str	x20, [sp, #0x20]
00000000006fba18	add	x0, sp, #0x20
00000000006fba1c	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fba20	add	x8, sp, #0x40
00000000006fba24	str	x8, [sp, #0x28]
00000000006fba28	add	x0, sp, #0x28
00000000006fba2c	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fba30	add	x8, sp, #0x8
00000000006fba34	str	x8, [sp, #0x40]
00000000006fba38	add	x0, sp, #0x40
00000000006fba3c	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fba40	cmp	x22, x23
00000000006fba44	cset	w0, ne
00000000006fba48	ldur	x8, [x29, #-0x38]
00000000006fba4c	adrp	x9, 681 ; 0x9a4000
00000000006fba50	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006fba54	ldr	x9, [x9]
00000000006fba58	cmp	x9, x8
00000000006fba5c	b.ne	0x6fbef4
00000000006fba60	ldp	x29, x30, [sp, #0x90]
00000000006fba64	ldp	x20, x19, [sp, #0x80]
00000000006fba68	ldp	x22, x21, [sp, #0x70]
00000000006fba6c	ldp	x24, x23, [sp, #0x60]
00000000006fba70	add	sp, sp, #0xa0
00000000006fba74	ret
00000000006fba78	adrp	x0, 758 ; 0x9f1000
00000000006fba7c	add	x0, x0, #0xaf8
00000000006fba80	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fba84	cbz	w0, 0x6fb8ac
00000000006fba88	add	x8, sp, #0x40
00000000006fba8c	bl	__ZN12_GLOBAL__N_114GenerateQueryCEv
00000000006fba90	ldr	x21, [sp, #0x40]
00000000006fba94	str	wzr, [sp, #0x28]
00000000006fba98	add	x0, sp, #0x8
00000000006fba9c	add	x1, sp, #0x28
00000000006fbaa0	mov	w2, #0x1
00000000006fbaa4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fbaa8	add	x1, sp, #0x8
00000000006fbaac	mov	x0, x21
00000000006fbab0	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fbab4	adrp	x0, 758 ; 0x9f1000
00000000006fbab8	add	x0, x0, #0x9e0
00000000006fbabc	mov	x1, x21
00000000006fbac0	bl	__ZN10ccMoleculeC1ERKS_
00000000006fbac4	ldr	x0, [sp, #0x8]
00000000006fbac8	cbz	x0, 0x6fbad4
00000000006fbacc	str	x0, [sp, #0x10]
00000000006fbad0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fbad4	ldr	x8, [x21]
00000000006fbad8	ldr	x8, [x8, #0x8]
00000000006fbadc	mov	x0, x21
00000000006fbae0	blr	x8
00000000006fbae4	adrp	x0, -71 ; 0x6b4000
00000000006fbae8	add	x0, x0, #0xe04
00000000006fbaec	adrp	x1, 758 ; 0x9f1000
00000000006fbaf0	add	x1, x1, #0x9e0
00000000006fbaf4	adrp	x2, -1787 ; 0x0
00000000006fbaf8	add	x2, x2, #0x0
00000000006fbafc	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fbb00	adrp	x0, 758 ; 0x9f1000
00000000006fbb04	add	x0, x0, #0xaf8
00000000006fbb08	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fbb0c	b	0x6fb8ac
00000000006fbb10	adrp	x0, 758 ; 0x9f1000
00000000006fbb14	add	x0, x0, #0xc18
00000000006fbb18	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fbb1c	cbz	w0, 0x6fb8bc
00000000006fbb20	add	x8, sp, #0x40
00000000006fbb24	bl	__ZN12_GLOBAL__N_114GenerateQueryCEv
00000000006fbb28	ldr	x21, [sp, #0x40]
00000000006fbb2c	adrp	x8, 623 ; 0x96a000
00000000006fbb30	ldr	d0, [x8, #0x928]
00000000006fbb34	str	d0, [sp, #0x28]
00000000006fbb38	add	x0, sp, #0x8
00000000006fbb3c	add	x1, sp, #0x28
00000000006fbb40	mov	w2, #0x2
00000000006fbb44	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fbb48	add	x1, sp, #0x8
00000000006fbb4c	mov	x0, x21
00000000006fbb50	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fbb54	adrp	x0, 758 ; 0x9f1000
00000000006fbb58	add	x0, x0, #0xb00
00000000006fbb5c	mov	x1, x21
00000000006fbb60	bl	__ZN10ccMoleculeC1ERKS_
00000000006fbb64	ldr	x0, [sp, #0x8]
00000000006fbb68	cbz	x0, 0x6fbb74
00000000006fbb6c	str	x0, [sp, #0x10]
00000000006fbb70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fbb74	ldr	x8, [x21]
00000000006fbb78	ldr	x8, [x8, #0x8]
00000000006fbb7c	mov	x0, x21
00000000006fbb80	blr	x8
00000000006fbb84	adrp	x0, -71 ; 0x6b4000
00000000006fbb88	add	x0, x0, #0xe04
00000000006fbb8c	adrp	x1, 758 ; 0x9f1000
00000000006fbb90	add	x1, x1, #0xb00
00000000006fbb94	adrp	x2, -1787 ; 0x0
00000000006fbb98	add	x2, x2, #0x0
00000000006fbb9c	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fbba0	adrp	x0, 758 ; 0x9f1000
00000000006fbba4	add	x0, x0, #0xc18
00000000006fbba8	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fbbac	b	0x6fb8bc
00000000006fbbb0	adrp	x0, 758 ; 0x9f1000
00000000006fbbb4	add	x0, x0, #0xd38
00000000006fbbb8	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fbbbc	cbz	w0, 0x6fb8cc
00000000006fbbc0	add	x8, sp, #0x40
00000000006fbbc4	bl	__ZN12_GLOBAL__N_114GenerateQueryCEv
00000000006fbbc8	ldr	x21, [sp, #0x40]
00000000006fbbcc	mov	w8, #0x6
00000000006fbbd0	str	w8, [sp, #0x28]
00000000006fbbd4	add	x0, sp, #0x8
00000000006fbbd8	add	x1, sp, #0x28
00000000006fbbdc	mov	w2, #0x1
00000000006fbbe0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fbbe4	add	x1, sp, #0x8
00000000006fbbe8	mov	x0, x21
00000000006fbbec	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fbbf0	adrp	x0, 758 ; 0x9f1000
00000000006fbbf4	add	x0, x0, #0xc20
00000000006fbbf8	mov	x1, x21
00000000006fbbfc	bl	__ZN10ccMoleculeC1ERKS_
00000000006fbc00	ldr	x0, [sp, #0x8]
00000000006fbc04	cbz	x0, 0x6fbc10
00000000006fbc08	str	x0, [sp, #0x10]
00000000006fbc0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fbc10	ldr	x8, [x21]
00000000006fbc14	ldr	x8, [x8, #0x8]
00000000006fbc18	mov	x0, x21
00000000006fbc1c	blr	x8
00000000006fbc20	adrp	x0, -71 ; 0x6b4000
00000000006fbc24	add	x0, x0, #0xe04
00000000006fbc28	adrp	x1, 758 ; 0x9f1000
00000000006fbc2c	add	x1, x1, #0xc20
00000000006fbc30	adrp	x2, -1787 ; 0x0
00000000006fbc34	add	x2, x2, #0x0
00000000006fbc38	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fbc3c	adrp	x0, 758 ; 0x9f1000
00000000006fbc40	add	x0, x0, #0xd38
00000000006fbc44	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fbc48	b	0x6fb8cc
00000000006fbc4c	adrp	x0, 758 ; 0x9f1000
00000000006fbc50	add	x0, x0, #0xd48
; ... (truncated 275 instructions)
```

### `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeAsA(ccMolecule const&)`

- **符号原名**：`__ZN35NucleicAcidBaseHydrogenBondAnalyzer10AnalyzeAsAERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：525 行

```asm
00000000006fc0a0	sub	sp, sp, #0xa0
00000000006fc0a4	stp	x24, x23, [sp, #0x60]
00000000006fc0a8	stp	x22, x21, [sp, #0x70]
00000000006fc0ac	stp	x20, x19, [sp, #0x80]
00000000006fc0b0	stp	x29, x30, [sp, #0x90]
00000000006fc0b4	add	x29, sp, #0x90
00000000006fc0b8	mov	x19, x1
00000000006fc0bc	mov	x20, x0
00000000006fc0c0	adrp	x8, 680 ; 0x9a4000
00000000006fc0c4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006fc0c8	ldr	x8, [x8]
00000000006fc0cc	stur	x8, [x29, #-0x38]
00000000006fc0d0	adrp	x8, 757 ; 0x9f1000
00000000006fc0d4	add	x8, x8, #0xeb8
00000000006fc0d8	ldaprb	w8, [x8]
00000000006fc0dc	tbz	w8, #0x0, 0x6fc2ac
00000000006fc0e0	adrp	x8, 757 ; 0x9f1000
00000000006fc0e4	add	x8, x8, #0xfd8
00000000006fc0e8	ldaprb	w8, [x8]
00000000006fc0ec	tbz	w8, #0x0, 0x6fc348
00000000006fc0f0	adrp	x8, 758 ; 0x9f2000
00000000006fc0f4	add	x8, x8, #0xf8
00000000006fc0f8	ldaprb	w8, [x8]
00000000006fc0fc	tbz	w8, #0x0, 0x6fc3e8
00000000006fc100	adrp	x8, 758 ; 0x9f2000
00000000006fc104	add	x8, x8, #0x108
00000000006fc108	ldaprb	w8, [x8]
00000000006fc10c	tbz	w8, #0x0, 0x6fc480
00000000006fc110	adrp	x8, 758 ; 0x9f2000
00000000006fc114	add	x8, x8, #0x118
00000000006fc118	ldaprb	w8, [x8]
00000000006fc11c	tbz	w8, #0x0, 0x6fc4d0
00000000006fc120	adrp	x8, 758 ; 0x9f2000
00000000006fc124	add	x8, x8, #0x128
00000000006fc128	ldaprb	w8, [x8]
00000000006fc12c	tbz	w8, #0x0, 0x6fc54c
00000000006fc130	adrp	x8, 758 ; 0x9f2000
00000000006fc134	add	x8, x8, #0x138
00000000006fc138	ldaprb	w8, [x8]
00000000006fc13c	tbz	w8, #0x0, 0x6fc5c0
00000000006fc140	adrp	x8, 758 ; 0x9f2000
00000000006fc144	add	x8, x8, #0x148
00000000006fc148	ldaprb	w8, [x8]
00000000006fc14c	tbz	w8, #0x0, 0x6fc638
00000000006fc150	adrp	x8, 758 ; 0x9f2000
00000000006fc154	add	x8, x8, #0x158
00000000006fc158	ldaprb	w8, [x8]
00000000006fc15c	tbz	w8, #0x0, 0x6fc6b4
00000000006fc160	adrp	x0, 757 ; 0x9f1000
00000000006fc164	add	x0, x0, #0xec0
00000000006fc168	add	x21, sp, #0x8
00000000006fc16c	add	x8, sp, #0x8
00000000006fc170	mov	x1, x19
00000000006fc174	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fc178	ldp	x22, x23, [sp, #0x8]
00000000006fc17c	str	x21, [sp, #0x40]
00000000006fc180	add	x0, sp, #0x40
00000000006fc184	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fc188	cmp	x22, x23
00000000006fc18c	b.eq	0x6fc274
00000000006fc190	mov	w8, #0x3
00000000006fc194	mov	x21, x20
00000000006fc198	str	w8, [x21], #0x4
00000000006fc19c	adrp	x0, 757 ; 0x9f1000
00000000006fc1a0	add	x0, x0, #0xda0
00000000006fc1a4	add	x8, sp, #0x8
00000000006fc1a8	mov	x1, x19
00000000006fc1ac	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fc1b0	adrp	x8, 758 ; 0x9f2000
00000000006fc1b4	ldr	w3, [x8, #0x100]
00000000006fc1b8	adrp	x8, 758 ; 0x9f2000
00000000006fc1bc	ldr	w4, [x8, #0x130]
00000000006fc1c0	add	x2, sp, #0x8
00000000006fc1c4	mov	x0, x19
00000000006fc1c8	mov	x1, x21
00000000006fc1cc	mov	w5, #0x1
00000000006fc1d0	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fc1d4	adrp	x0, 757 ; 0x9f1000
00000000006fc1d8	add	x0, x0, #0xec0
00000000006fc1dc	add	x8, sp, #0x40
00000000006fc1e0	mov	x1, x19
00000000006fc1e4	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fc1e8	add	x1, x20, #0xc
00000000006fc1ec	adrp	x8, 758 ; 0x9f2000
00000000006fc1f0	ldr	w3, [x8, #0x110]
00000000006fc1f4	adrp	x8, 758 ; 0x9f2000
00000000006fc1f8	ldr	w4, [x8, #0x140]
00000000006fc1fc	add	x2, sp, #0x40
00000000006fc200	mov	x0, x19
00000000006fc204	mov	w5, #0x2
00000000006fc208	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fc20c	adrp	x0, 757 ; 0x9f1000
00000000006fc210	add	x0, x0, #0xfe0
00000000006fc214	add	x8, sp, #0x28
00000000006fc218	mov	x1, x19
00000000006fc21c	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fc220	add	x1, x20, #0x14
00000000006fc224	adrp	x8, 758 ; 0x9f2000
00000000006fc228	ldr	w3, [x8, #0x120]
00000000006fc22c	adrp	x8, 758 ; 0x9f2000
00000000006fc230	ldr	w4, [x8, #0x150]
00000000006fc234	add	x20, sp, #0x28
00000000006fc238	add	x2, sp, #0x28
00000000006fc23c	mov	x0, x19
00000000006fc240	mov	w5, #0x1
00000000006fc244	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fc248	str	x20, [sp, #0x20]
00000000006fc24c	add	x0, sp, #0x20
00000000006fc250	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fc254	add	x8, sp, #0x40
00000000006fc258	str	x8, [sp, #0x28]
00000000006fc25c	add	x0, sp, #0x28
00000000006fc260	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fc264	add	x8, sp, #0x8
00000000006fc268	str	x8, [sp, #0x40]
00000000006fc26c	add	x0, sp, #0x40
00000000006fc270	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fc274	cmp	x22, x23
00000000006fc278	cset	w0, ne
00000000006fc27c	ldur	x8, [x29, #-0x38]
00000000006fc280	adrp	x9, 680 ; 0x9a4000
00000000006fc284	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006fc288	ldr	x9, [x9]
00000000006fc28c	cmp	x9, x8
00000000006fc290	b.ne	0x6fc728
00000000006fc294	ldp	x29, x30, [sp, #0x90]
00000000006fc298	ldp	x20, x19, [sp, #0x80]
00000000006fc29c	ldp	x22, x21, [sp, #0x70]
00000000006fc2a0	ldp	x24, x23, [sp, #0x60]
00000000006fc2a4	add	sp, sp, #0xa0
00000000006fc2a8	ret
00000000006fc2ac	adrp	x0, 757 ; 0x9f1000
00000000006fc2b0	add	x0, x0, #0xeb8
00000000006fc2b4	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fc2b8	cbz	w0, 0x6fc0e0
00000000006fc2bc	add	x8, sp, #0x40
00000000006fc2c0	bl	__ZN12_GLOBAL__N_114GenerateQueryAEv
00000000006fc2c4	ldr	x21, [sp, #0x40]
00000000006fc2c8	mov	w8, #0x4
00000000006fc2cc	str	w8, [sp, #0x28]
00000000006fc2d0	add	x0, sp, #0x8
00000000006fc2d4	add	x1, sp, #0x28
00000000006fc2d8	mov	w2, #0x1
00000000006fc2dc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fc2e0	add	x1, sp, #0x8
00000000006fc2e4	mov	x0, x21
00000000006fc2e8	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fc2ec	adrp	x0, 757 ; 0x9f1000
00000000006fc2f0	add	x0, x0, #0xda0
00000000006fc2f4	mov	x1, x21
00000000006fc2f8	bl	__ZN10ccMoleculeC1ERKS_
00000000006fc2fc	ldr	x0, [sp, #0x8]
00000000006fc300	cbz	x0, 0x6fc30c
00000000006fc304	str	x0, [sp, #0x10]
00000000006fc308	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fc30c	ldr	x8, [x21]
00000000006fc310	ldr	x8, [x8, #0x8]
00000000006fc314	mov	x0, x21
00000000006fc318	blr	x8
00000000006fc31c	adrp	x0, -72 ; 0x6b4000
00000000006fc320	add	x0, x0, #0xe04
00000000006fc324	adrp	x1, 757 ; 0x9f1000
00000000006fc328	add	x1, x1, #0xda0
00000000006fc32c	adrp	x2, -1788 ; 0x0
00000000006fc330	add	x2, x2, #0x0
00000000006fc334	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fc338	adrp	x0, 757 ; 0x9f1000
00000000006fc33c	add	x0, x0, #0xeb8
00000000006fc340	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fc344	b	0x6fc0e0
00000000006fc348	adrp	x0, 757 ; 0x9f1000
00000000006fc34c	add	x0, x0, #0xfd8
00000000006fc350	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fc354	cbz	w0, 0x6fc0f0
00000000006fc358	add	x8, sp, #0x40
00000000006fc35c	bl	__ZN12_GLOBAL__N_114GenerateQueryAEv
00000000006fc360	ldr	x21, [sp, #0x40]
00000000006fc364	adrp	x8, 615 ; 0x963000
00000000006fc368	ldr	d0, [x8, #0x988]
00000000006fc36c	str	d0, [sp, #0x28]
00000000006fc370	add	x0, sp, #0x8
00000000006fc374	add	x1, sp, #0x28
00000000006fc378	mov	w2, #0x2
00000000006fc37c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fc380	add	x1, sp, #0x8
00000000006fc384	mov	x0, x21
00000000006fc388	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fc38c	adrp	x0, 757 ; 0x9f1000
00000000006fc390	add	x0, x0, #0xec0
00000000006fc394	mov	x1, x21
00000000006fc398	bl	__ZN10ccMoleculeC1ERKS_
00000000006fc39c	ldr	x0, [sp, #0x8]
00000000006fc3a0	cbz	x0, 0x6fc3ac
00000000006fc3a4	str	x0, [sp, #0x10]
00000000006fc3a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fc3ac	ldr	x8, [x21]
00000000006fc3b0	ldr	x8, [x8, #0x8]
00000000006fc3b4	mov	x0, x21
00000000006fc3b8	blr	x8
00000000006fc3bc	adrp	x0, -72 ; 0x6b4000
00000000006fc3c0	add	x0, x0, #0xe04
00000000006fc3c4	adrp	x1, 757 ; 0x9f1000
00000000006fc3c8	add	x1, x1, #0xec0
00000000006fc3cc	adrp	x2, -1788 ; 0x0
00000000006fc3d0	add	x2, x2, #0x0
00000000006fc3d4	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fc3d8	adrp	x0, 757 ; 0x9f1000
00000000006fc3dc	add	x0, x0, #0xfd8
00000000006fc3e0	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fc3e4	b	0x6fc0f0
00000000006fc3e8	adrp	x0, 758 ; 0x9f2000
00000000006fc3ec	add	x0, x0, #0xf8
00000000006fc3f0	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fc3f4	cbz	w0, 0x6fc100
00000000006fc3f8	add	x8, sp, #0x40
00000000006fc3fc	bl	__ZN12_GLOBAL__N_114GenerateQueryAEv
00000000006fc400	ldr	x21, [sp, #0x40]
00000000006fc404	str	wzr, [sp, #0x28]
00000000006fc408	add	x0, sp, #0x8
00000000006fc40c	add	x1, sp, #0x28
00000000006fc410	mov	w2, #0x1
00000000006fc414	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fc418	add	x1, sp, #0x8
00000000006fc41c	mov	x0, x21
00000000006fc420	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fc424	adrp	x0, 757 ; 0x9f1000
00000000006fc428	add	x0, x0, #0xfe0
00000000006fc42c	mov	x1, x21
00000000006fc430	bl	__ZN10ccMoleculeC1ERKS_
00000000006fc434	ldr	x0, [sp, #0x8]
00000000006fc438	cbz	x0, 0x6fc444
00000000006fc43c	str	x0, [sp, #0x10]
00000000006fc440	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fc444	ldr	x8, [x21]
00000000006fc448	ldr	x8, [x8, #0x8]
00000000006fc44c	mov	x0, x21
00000000006fc450	blr	x8
00000000006fc454	adrp	x0, -72 ; 0x6b4000
00000000006fc458	add	x0, x0, #0xe04
00000000006fc45c	adrp	x1, 757 ; 0x9f1000
00000000006fc460	add	x1, x1, #0xfe0
00000000006fc464	adrp	x2, -1788 ; 0x0
00000000006fc468	add	x2, x2, #0x0
00000000006fc46c	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fc470	adrp	x0, 758 ; 0x9f2000
00000000006fc474	add	x0, x0, #0xf8
00000000006fc478	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fc47c	b	0x6fc100
00000000006fc480	adrp	x0, 758 ; 0x9f2000
00000000006fc484	add	x0, x0, #0x108
; ... (truncated 275 instructions)
```

### `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeAsU(ccMolecule const&)`

- **符号原名**：`__ZN35NucleicAcidBaseHydrogenBondAnalyzer10AnalyzeAsUERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：525 行

```asm
00000000006fc8d4	sub	sp, sp, #0xa0
00000000006fc8d8	stp	x24, x23, [sp, #0x60]
00000000006fc8dc	stp	x22, x21, [sp, #0x70]
00000000006fc8e0	stp	x20, x19, [sp, #0x80]
00000000006fc8e4	stp	x29, x30, [sp, #0x90]
00000000006fc8e8	add	x29, sp, #0x90
00000000006fc8ec	mov	x19, x1
00000000006fc8f0	mov	x20, x0
00000000006fc8f4	adrp	x8, 680 ; 0x9a4000
00000000006fc8f8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006fc8fc	ldr	x8, [x8]
00000000006fc900	stur	x8, [x29, #-0x38]
00000000006fc904	adrp	x8, 758 ; 0x9f2000
00000000006fc908	add	x8, x8, #0x278
00000000006fc90c	ldaprb	w8, [x8]
00000000006fc910	tbz	w8, #0x0, 0x6fcae0
00000000006fc914	adrp	x8, 758 ; 0x9f2000
00000000006fc918	add	x8, x8, #0x398
00000000006fc91c	ldaprb	w8, [x8]
00000000006fc920	tbz	w8, #0x0, 0x6fcb7c
00000000006fc924	adrp	x8, 758 ; 0x9f2000
00000000006fc928	add	x8, x8, #0x4b8
00000000006fc92c	ldaprb	w8, [x8]
00000000006fc930	tbz	w8, #0x0, 0x6fcc1c
00000000006fc934	adrp	x8, 758 ; 0x9f2000
00000000006fc938	add	x8, x8, #0x4c8
00000000006fc93c	ldaprb	w8, [x8]
00000000006fc940	tbz	w8, #0x0, 0x6fccb4
00000000006fc944	adrp	x8, 758 ; 0x9f2000
00000000006fc948	add	x8, x8, #0x4d8
00000000006fc94c	ldaprb	w8, [x8]
00000000006fc950	tbz	w8, #0x0, 0x6fcd04
00000000006fc954	adrp	x8, 758 ; 0x9f2000
00000000006fc958	add	x8, x8, #0x4e8
00000000006fc95c	ldaprb	w8, [x8]
00000000006fc960	tbz	w8, #0x0, 0x6fcd80
00000000006fc964	adrp	x8, 758 ; 0x9f2000
00000000006fc968	add	x8, x8, #0x4f8
00000000006fc96c	ldaprb	w8, [x8]
00000000006fc970	tbz	w8, #0x0, 0x6fcdf4
00000000006fc974	adrp	x8, 758 ; 0x9f2000
00000000006fc978	add	x8, x8, #0x508
00000000006fc97c	ldaprb	w8, [x8]
00000000006fc980	tbz	w8, #0x0, 0x6fce6c
00000000006fc984	adrp	x8, 758 ; 0x9f2000
00000000006fc988	add	x8, x8, #0x518
00000000006fc98c	ldaprb	w8, [x8]
00000000006fc990	tbz	w8, #0x0, 0x6fcee8
00000000006fc994	adrp	x0, 758 ; 0x9f2000
00000000006fc998	add	x0, x0, #0x280
00000000006fc99c	add	x21, sp, #0x8
00000000006fc9a0	add	x8, sp, #0x8
00000000006fc9a4	mov	x1, x19
00000000006fc9a8	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fc9ac	ldp	x22, x23, [sp, #0x8]
00000000006fc9b0	str	x21, [sp, #0x40]
00000000006fc9b4	add	x0, sp, #0x40
00000000006fc9b8	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fc9bc	cmp	x22, x23
00000000006fc9c0	b.eq	0x6fcaa8
00000000006fc9c4	mov	w8, #0x4
00000000006fc9c8	mov	x21, x20
00000000006fc9cc	str	w8, [x21], #0x4
00000000006fc9d0	adrp	x0, 758 ; 0x9f2000
00000000006fc9d4	add	x0, x0, #0x160
00000000006fc9d8	add	x8, sp, #0x8
00000000006fc9dc	mov	x1, x19
00000000006fc9e0	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fc9e4	adrp	x8, 758 ; 0x9f2000
00000000006fc9e8	ldr	w3, [x8, #0x4c0]
00000000006fc9ec	adrp	x8, 758 ; 0x9f2000
00000000006fc9f0	ldr	w4, [x8, #0x4f0]
00000000006fc9f4	add	x2, sp, #0x8
00000000006fc9f8	mov	x0, x19
00000000006fc9fc	mov	x1, x21
00000000006fca00	mov	w5, #0x2
00000000006fca04	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fca08	adrp	x0, 758 ; 0x9f2000
00000000006fca0c	add	x0, x0, #0x280
00000000006fca10	add	x8, sp, #0x40
00000000006fca14	mov	x1, x19
00000000006fca18	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fca1c	add	x1, x20, #0xc
00000000006fca20	adrp	x8, 758 ; 0x9f2000
00000000006fca24	ldr	w3, [x8, #0x4d0]
00000000006fca28	adrp	x8, 758 ; 0x9f2000
00000000006fca2c	ldr	w4, [x8, #0x500]
00000000006fca30	add	x2, sp, #0x40
00000000006fca34	mov	x0, x19
00000000006fca38	mov	w5, #0x1
00000000006fca3c	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fca40	adrp	x0, 758 ; 0x9f2000
00000000006fca44	add	x0, x0, #0x3a0
00000000006fca48	add	x8, sp, #0x28
00000000006fca4c	mov	x1, x19
00000000006fca50	bl	__ZN12_GLOBAL__N_18RunQueryERK10ccMoleculeRK20ccMoleculeOrReaction
00000000006fca54	add	x1, x20, #0x14
00000000006fca58	adrp	x8, 758 ; 0x9f2000
00000000006fca5c	ldr	w3, [x8, #0x4e0]
00000000006fca60	adrp	x8, 758 ; 0x9f2000
00000000006fca64	ldr	w4, [x8, #0x510]
00000000006fca68	add	x20, sp, #0x28
00000000006fca6c	add	x2, sp, #0x28
00000000006fca70	mov	x0, x19
00000000006fca74	mov	w5, #0x2
00000000006fca78	bl	__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_
00000000006fca7c	str	x20, [sp, #0x20]
00000000006fca80	add	x0, sp, #0x20
00000000006fca84	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fca88	add	x8, sp, #0x40
00000000006fca8c	str	x8, [sp, #0x28]
00000000006fca90	add	x0, sp, #0x28
00000000006fca94	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fca98	add	x8, sp, #0x8
00000000006fca9c	str	x8, [sp, #0x40]
00000000006fcaa0	add	x0, sp, #0x40
00000000006fcaa4	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006fcaa8	cmp	x22, x23
00000000006fcaac	cset	w0, ne
00000000006fcab0	ldur	x8, [x29, #-0x38]
00000000006fcab4	adrp	x9, 680 ; 0x9a4000
00000000006fcab8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006fcabc	ldr	x9, [x9]
00000000006fcac0	cmp	x9, x8
00000000006fcac4	b.ne	0x6fcf5c
00000000006fcac8	ldp	x29, x30, [sp, #0x90]
00000000006fcacc	ldp	x20, x19, [sp, #0x80]
00000000006fcad0	ldp	x22, x21, [sp, #0x70]
00000000006fcad4	ldp	x24, x23, [sp, #0x60]
00000000006fcad8	add	sp, sp, #0xa0
00000000006fcadc	ret
00000000006fcae0	adrp	x0, 758 ; 0x9f2000
00000000006fcae4	add	x0, x0, #0x278
00000000006fcae8	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fcaec	cbz	w0, 0x6fc914
00000000006fcaf0	add	x8, sp, #0x40
00000000006fcaf4	bl	__ZN12_GLOBAL__N_114GenerateQueryUEv
00000000006fcaf8	ldr	x21, [sp, #0x40]
00000000006fcafc	mov	w8, #0x7
00000000006fcb00	str	w8, [sp, #0x28]
00000000006fcb04	add	x0, sp, #0x8
00000000006fcb08	add	x1, sp, #0x28
00000000006fcb0c	mov	w2, #0x1
00000000006fcb10	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fcb14	add	x1, sp, #0x8
00000000006fcb18	mov	x0, x21
00000000006fcb1c	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fcb20	adrp	x0, 758 ; 0x9f2000
00000000006fcb24	add	x0, x0, #0x160
00000000006fcb28	mov	x1, x21
00000000006fcb2c	bl	__ZN10ccMoleculeC1ERKS_
00000000006fcb30	ldr	x0, [sp, #0x8]
00000000006fcb34	cbz	x0, 0x6fcb40
00000000006fcb38	str	x0, [sp, #0x10]
00000000006fcb3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fcb40	ldr	x8, [x21]
00000000006fcb44	ldr	x8, [x8, #0x8]
00000000006fcb48	mov	x0, x21
00000000006fcb4c	blr	x8
00000000006fcb50	adrp	x0, -72 ; 0x6b4000
00000000006fcb54	add	x0, x0, #0xe04
00000000006fcb58	adrp	x1, 758 ; 0x9f2000
00000000006fcb5c	add	x1, x1, #0x160
00000000006fcb60	adrp	x2, -1788 ; 0x0
00000000006fcb64	add	x2, x2, #0x0
00000000006fcb68	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fcb6c	adrp	x0, 758 ; 0x9f2000
00000000006fcb70	add	x0, x0, #0x278
00000000006fcb74	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fcb78	b	0x6fc914
00000000006fcb7c	adrp	x0, 758 ; 0x9f2000
00000000006fcb80	add	x0, x0, #0x398
00000000006fcb84	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fcb88	cbz	w0, 0x6fc924
00000000006fcb8c	add	x8, sp, #0x40
00000000006fcb90	bl	__ZN12_GLOBAL__N_114GenerateQueryUEv
00000000006fcb94	ldr	x21, [sp, #0x40]
00000000006fcb98	adrp	x8, 622 ; 0x96a000
00000000006fcb9c	ldr	d0, [x8, #0x930]
00000000006fcba0	str	d0, [sp, #0x28]
00000000006fcba4	add	x0, sp, #0x8
00000000006fcba8	add	x1, sp, #0x28
00000000006fcbac	mov	w2, #0x2
00000000006fcbb0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fcbb4	add	x1, sp, #0x8
00000000006fcbb8	mov	x0, x21
00000000006fcbbc	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fcbc0	adrp	x0, 758 ; 0x9f2000
00000000006fcbc4	add	x0, x0, #0x280
00000000006fcbc8	mov	x1, x21
00000000006fcbcc	bl	__ZN10ccMoleculeC1ERKS_
00000000006fcbd0	ldr	x0, [sp, #0x8]
00000000006fcbd4	cbz	x0, 0x6fcbe0
00000000006fcbd8	str	x0, [sp, #0x10]
00000000006fcbdc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fcbe0	ldr	x8, [x21]
00000000006fcbe4	ldr	x8, [x8, #0x8]
00000000006fcbe8	mov	x0, x21
00000000006fcbec	blr	x8
00000000006fcbf0	adrp	x0, -72 ; 0x6b4000
00000000006fcbf4	add	x0, x0, #0xe04
00000000006fcbf8	adrp	x1, 758 ; 0x9f2000
00000000006fcbfc	add	x1, x1, #0x280
00000000006fcc00	adrp	x2, -1788 ; 0x0
00000000006fcc04	add	x2, x2, #0x0
00000000006fcc08	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fcc0c	adrp	x0, 758 ; 0x9f2000
00000000006fcc10	add	x0, x0, #0x398
00000000006fcc14	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fcc18	b	0x6fc924
00000000006fcc1c	adrp	x0, 758 ; 0x9f2000
00000000006fcc20	add	x0, x0, #0x4b8
00000000006fcc24	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006fcc28	cbz	w0, 0x6fc934
00000000006fcc2c	add	x8, sp, #0x40
00000000006fcc30	bl	__ZN12_GLOBAL__N_114GenerateQueryUEv
00000000006fcc34	ldr	x21, [sp, #0x40]
00000000006fcc38	str	wzr, [sp, #0x28]
00000000006fcc3c	add	x0, sp, #0x8
00000000006fcc40	add	x1, sp, #0x28
00000000006fcc44	mov	w2, #0x1
00000000006fcc48	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC1B8ue170006ESt16initializer_listIiE
00000000006fcc4c	add	x1, sp, #0x8
00000000006fcc50	mov	x0, x21
00000000006fcc54	bl	__ZN12_GLOBAL__N_127RemoveCertainAtomsFromQueryER10ccMoleculeRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006fcc58	adrp	x0, 758 ; 0x9f2000
00000000006fcc5c	add	x0, x0, #0x3a0
00000000006fcc60	mov	x1, x21
00000000006fcc64	bl	__ZN10ccMoleculeC1ERKS_
00000000006fcc68	ldr	x0, [sp, #0x8]
00000000006fcc6c	cbz	x0, 0x6fcc78
00000000006fcc70	str	x0, [sp, #0x10]
00000000006fcc74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fcc78	ldr	x8, [x21]
00000000006fcc7c	ldr	x8, [x8, #0x8]
00000000006fcc80	mov	x0, x21
00000000006fcc84	blr	x8
00000000006fcc88	adrp	x0, -72 ; 0x6b4000
00000000006fcc8c	add	x0, x0, #0xe04
00000000006fcc90	adrp	x1, 758 ; 0x9f2000
00000000006fcc94	add	x1, x1, #0x3a0
00000000006fcc98	adrp	x2, -1788 ; 0x0
00000000006fcc9c	add	x2, x2, #0x0
00000000006fcca0	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006fcca4	adrp	x0, 758 ; 0x9f2000
00000000006fcca8	add	x0, x0, #0x4b8
00000000006fccac	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006fccb0	b	0x6fc934
00000000006fccb4	adrp	x0, 758 ; 0x9f2000
00000000006fccb8	add	x0, x0, #0x4c8
; ... (truncated 275 instructions)
```

### `NucleicAcidBaseHydrogenBondAnalyzer::AdjustResultsForConnectionPoints(ccMolecule const&)`

- **符号原名**：`__ZN35NucleicAcidBaseHydrogenBondAnalyzer32AdjustResultsForConnectionPointsERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：187 行

```asm
00000000006fd1f0	sub	sp, sp, #0x80
00000000006fd1f4	stp	x26, x25, [sp, #0x30]
00000000006fd1f8	stp	x24, x23, [sp, #0x40]
00000000006fd1fc	stp	x22, x21, [sp, #0x50]
00000000006fd200	stp	x20, x19, [sp, #0x60]
00000000006fd204	stp	x29, x30, [sp, #0x70]
00000000006fd208	add	x29, sp, #0x70
00000000006fd20c	mov	x20, x1
00000000006fd210	mov	x19, x0
00000000006fd214	mov	w21, #0x0
00000000006fd218	mov	w23, #0x0
00000000006fd21c	stp	xzr, xzr, [sp, #0x18]
00000000006fd220	str	xzr, [sp, #0x28]
00000000006fd224	add	x8, sp, #0x18
00000000006fd228	add	x22, x8, #0x10
00000000006fd22c	mov	x8, sp
00000000006fd230	stp	xzr, xzr, [sp, #0x8]
00000000006fd234	add	x8, x8, #0x8
00000000006fd238	str	x8, [sp]
00000000006fd23c	mov	x24, #0x7ffffffffffffffc
00000000006fd240	mov	x25, #0x3fffffffffffffff
00000000006fd244	ldr	x8, [x20]
00000000006fd248	ldr	x8, [x8, #0x130]
00000000006fd24c	mov	x0, x20
00000000006fd250	blr	x8
00000000006fd254	cmp	w21, w0
00000000006fd258	b.ge	0x6fd32c
00000000006fd25c	ldr	x8, [x20]
00000000006fd260	ldr	x8, [x8, #0x198]
00000000006fd264	mov	x0, x20
00000000006fd268	mov	x1, x21
00000000006fd26c	blr	x8
00000000006fd270	ldr	w8, [x0, #0x14]
00000000006fd274	ldr	w9, [x0, #0x38]
00000000006fd278	and	w9, w9, #0xfffc
00000000006fd27c	cmp	w8, #0x9
00000000006fd280	ccmp	w9, #0x14, #0x0, eq
00000000006fd284	b.hs	0x6fd290
00000000006fd288	add	w23, w23, #0x1
00000000006fd28c	b	0x6fd324
00000000006fd290	ldp	x9, x8, [sp, #0x20]
00000000006fd294	cmp	x9, x8
00000000006fd298	b.eq	0x6fd2a8
00000000006fd29c	str	w21, [x9], #0x4
00000000006fd2a0	str	x9, [sp, #0x20]
00000000006fd2a4	b	0x6fd324
00000000006fd2a8	ldr	x0, [sp, #0x18]
00000000006fd2ac	sub	x8, x9, x0
00000000006fd2b0	asr	x26, x8, #2
00000000006fd2b4	add	x10, x26, #0x1
00000000006fd2b8	lsr	x11, x10, #62
00000000006fd2bc	cbnz	x11, 0x6fd4a0
00000000006fd2c0	asr	x11, x8, #1
00000000006fd2c4	cmp	x11, x10
00000000006fd2c8	csel	x10, x11, x10, hi
00000000006fd2cc	cmp	x8, x24
00000000006fd2d0	csel	x1, x10, x25, lo
00000000006fd2d4	cbz	x1, 0x6fd2ec
00000000006fd2d8	mov	x0, x22
00000000006fd2dc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006fd2e0	mov	x8, x0
00000000006fd2e4	ldp	x0, x9, [sp, #0x18]
00000000006fd2e8	b	0x6fd2f0
00000000006fd2ec	mov	x8, #0x0
00000000006fd2f0	add	x10, x8, x26, lsl #2
00000000006fd2f4	mov	x11, x10
00000000006fd2f8	str	w21, [x11], #0x4
00000000006fd2fc	cmp	x9, x0
00000000006fd300	b.eq	0x6fd310
00000000006fd304	ldr	w12, [x9, #-0x4]!
00000000006fd308	str	w12, [x10, #-0x4]!
00000000006fd30c	b	0x6fd2fc
00000000006fd310	add	x8, x8, x1, lsl #2
00000000006fd314	stp	x10, x11, [sp, #0x18]
00000000006fd318	str	x8, [sp, #0x28]
00000000006fd31c	cbz	x0, 0x6fd324
00000000006fd320	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fd324	add	w21, w21, #0x1
00000000006fd328	b	0x6fd244
00000000006fd32c	ldr	w8, [x19, #0x4]
00000000006fd330	cmn	w8, #0x1
00000000006fd334	b.eq	0x6fd36c
00000000006fd338	ldp	x9, x10, [sp, #0x18]
00000000006fd33c	cmp	x9, x10
00000000006fd340	b.eq	0x6fd364
00000000006fd344	mov	x11, x8
00000000006fd348	ldr	w12, [x9], #0x4
00000000006fd34c	cmp	w12, w8
00000000006fd350	cset	w12, lt
00000000006fd354	sub	w11, w11, w12
00000000006fd358	cmp	x9, x10
00000000006fd35c	b.ne	0x6fd348
00000000006fd360	b	0x6fd368
00000000006fd364	mov	x11, x8
00000000006fd368	str	w11, [x19, #0x4]
00000000006fd36c	ldr	w8, [x19, #0xc]
00000000006fd370	cmn	w8, #0x1
00000000006fd374	b.eq	0x6fd3ac
00000000006fd378	ldp	x9, x10, [sp, #0x18]
00000000006fd37c	cmp	x9, x10
00000000006fd380	b.eq	0x6fd3a4
00000000006fd384	mov	x11, x8
00000000006fd388	ldr	w12, [x9], #0x4
00000000006fd38c	cmp	w12, w8
00000000006fd390	cset	w12, lt
00000000006fd394	sub	w11, w11, w12
00000000006fd398	cmp	x9, x10
00000000006fd39c	b.ne	0x6fd388
00000000006fd3a0	b	0x6fd3a8
00000000006fd3a4	mov	x11, x8
00000000006fd3a8	str	w11, [x19, #0xc]
00000000006fd3ac	ldr	w8, [x19, #0x14]
00000000006fd3b0	cmn	w8, #0x1
00000000006fd3b4	b.eq	0x6fd3ec
00000000006fd3b8	ldp	x9, x10, [sp, #0x18]
00000000006fd3bc	cmp	x9, x10
00000000006fd3c0	b.eq	0x6fd3e4
00000000006fd3c4	mov	x11, x8
00000000006fd3c8	ldr	w12, [x9], #0x4
00000000006fd3cc	cmp	w12, w8
00000000006fd3d0	cset	w12, lt
00000000006fd3d4	sub	w11, w11, w12
00000000006fd3d8	cmp	x9, x10
00000000006fd3dc	b.ne	0x6fd3c8
00000000006fd3e0	b	0x6fd3e8
00000000006fd3e4	mov	x11, x8
00000000006fd3e8	str	w11, [x19, #0x14]
00000000006fd3ec	ldr	w8, [x19, #0x1c]
00000000006fd3f0	cmn	w8, #0x1
00000000006fd3f4	b.eq	0x6fd42c
00000000006fd3f8	ldp	x9, x10, [sp, #0x18]
00000000006fd3fc	cmp	x9, x10
00000000006fd400	b.eq	0x6fd424
00000000006fd404	mov	x11, x8
00000000006fd408	ldr	w12, [x9], #0x4
00000000006fd40c	cmp	w12, w8
00000000006fd410	cset	w12, lt
00000000006fd414	sub	w11, w11, w12
00000000006fd418	cmp	x9, x10
00000000006fd41c	b.ne	0x6fd408
00000000006fd420	b	0x6fd428
00000000006fd424	mov	x11, x8
00000000006fd428	str	w11, [x19, #0x1c]
00000000006fd42c	ldr	w8, [x19, #0x20]
00000000006fd430	cmn	w8, #0x1
00000000006fd434	b.eq	0x6fd468
00000000006fd438	ldp	x9, x10, [sp, #0x18]
00000000006fd43c	mov	x11, x8
00000000006fd440	cmp	x9, x10
00000000006fd444	b.eq	0x6fd45c
00000000006fd448	ldr	w12, [x9], #0x4
00000000006fd44c	cmp	w12, w8
00000000006fd450	cset	w12, lt
00000000006fd454	sub	w11, w11, w12
00000000006fd458	b	0x6fd440
00000000006fd45c	add	w8, w8, w23
00000000006fd460	sub	w8, w8, w11
00000000006fd464	str	w8, [x19, #0x20]
00000000006fd468	ldr	x1, [sp, #0x8]
00000000006fd46c	mov	x0, sp
00000000006fd470	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006fd474	ldr	x0, [sp, #0x18]
00000000006fd478	cbz	x0, 0x6fd484
00000000006fd47c	str	x0, [sp, #0x20]
00000000006fd480	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fd484	ldp	x29, x30, [sp, #0x70]
00000000006fd488	ldp	x20, x19, [sp, #0x60]
00000000006fd48c	ldp	x22, x21, [sp, #0x50]
00000000006fd490	ldp	x24, x23, [sp, #0x40]
00000000006fd494	ldp	x26, x25, [sp, #0x30]
00000000006fd498	add	sp, sp, #0x80
00000000006fd49c	ret
00000000006fd4a0	add	x0, sp, #0x18
00000000006fd4a4	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000006fd4a8	brk	#0x1
00000000006fd4ac	b	0x6fd4b4
00000000006fd4b0	b	0x6fd4b4
00000000006fd4b4	mov	x19, x0
00000000006fd4b8	ldr	x1, [sp, #0x8]
00000000006fd4bc	mov	x0, sp
00000000006fd4c0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006fd4c4	ldr	x0, [sp, #0x18]
00000000006fd4c8	cbz	x0, 0x6fd4d4
00000000006fd4cc	str	x0, [sp, #0x20]
00000000006fd4d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fd4d4	mov	x0, x19
00000000006fd4d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `NucleicAcidBaseHydrogenBondAnalyzer::Analyze(cceMonomerTemplate const&)`

- **符号原名**：`__ZN35NucleicAcidBaseHydrogenBondAnalyzer7AnalyzeERK18cceMonomerTemplate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
00000000006fae60	sub	sp, sp, #0x60
00000000006fae64	stp	x22, x21, [sp, #0x30]
00000000006fae68	stp	x20, x19, [sp, #0x40]
00000000006fae6c	stp	x29, x30, [sp, #0x50]
00000000006fae70	add	x29, sp, #0x50
00000000006fae74	mov	x20, x0
00000000006fae78	add	x21, sp, #0x18
00000000006fae7c	add	x8, sp, #0x18
00000000006fae80	mov	x0, x1
00000000006fae84	bl	__ZNK18cceMonomerTemplate12GetStructureEv
00000000006fae88	ldr	x19, [sp, #0x18]
00000000006fae8c	add	x0, x21, #0x8
00000000006fae90	bl	__ZN5boost6detail12shared_countD2Ev
00000000006fae94	mov	x0, x19
00000000006fae98	mov	x1, #0x0
00000000006fae9c	bl	__ZN18cceMonomerTemplate23GetMoleculeForSearchingEPK11CDXDocumentPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000006faea0	mov	x19, x0
00000000006faea4	cbz	x0, 0x6faf54
00000000006faea8	adrp	x1, 712 ; 0x9c2000
00000000006faeac	add	x1, x1, #0x98
00000000006faeb0	adrp	x2, 731 ; 0x9d5000
00000000006faeb4	add	x2, x2, #0xc68
00000000006faeb8	mov	x0, x19
00000000006faebc	mov	x3, #0x0
00000000006faec0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006faec4	cbz	x0, 0x6faf54
00000000006faec8	mov	x21, x0
00000000006faecc	mov	x0, x20
00000000006faed0	mov	x1, x21
00000000006faed4	bl	__ZN35NucleicAcidBaseHydrogenBondAnalyzer10AnalyzeAsGERK10ccMolecule
00000000006faed8	tbnz	w0, #0x0, 0x6faefc
00000000006faedc	mov	x0, x20
00000000006faee0	mov	x1, x21
00000000006faee4	bl	__ZN35NucleicAcidBaseHydrogenBondAnalyzer10AnalyzeAsCERK10ccMolecule
00000000006faee8	tbnz	w0, #0x0, 0x6faefc
00000000006faeec	mov	x0, x20
00000000006faef0	mov	x1, x21
00000000006faef4	bl	__ZN35NucleicAcidBaseHydrogenBondAnalyzer10AnalyzeAsAERK10ccMolecule
00000000006faef8	tbz	w0, #0x0, 0x6faf40
00000000006faefc	mov	w22, #0x1
00000000006faf00	mov	x0, x20
00000000006faf04	mov	x1, x21
00000000006faf08	bl	__ZN35NucleicAcidBaseHydrogenBondAnalyzer18AnalyzeOrientationERK10ccMolecule
00000000006faf0c	mov	x0, x20
00000000006faf10	mov	x1, x21
00000000006faf14	bl	__ZN35NucleicAcidBaseHydrogenBondAnalyzer32AdjustResultsForConnectionPointsERK10ccMolecule
00000000006faf18	ldr	x8, [x19]
00000000006faf1c	ldr	x8, [x8, #0x8]
00000000006faf20	mov	x0, x19
00000000006faf24	blr	x8
00000000006faf28	mov	x0, x22
00000000006faf2c	ldp	x29, x30, [sp, #0x50]
00000000006faf30	ldp	x20, x19, [sp, #0x40]
00000000006faf34	ldp	x22, x21, [sp, #0x30]
00000000006faf38	add	sp, sp, #0x60
00000000006faf3c	ret
00000000006faf40	mov	x0, x20
00000000006faf44	mov	x1, x21
00000000006faf48	bl	__ZN35NucleicAcidBaseHydrogenBondAnalyzer10AnalyzeAsUERK10ccMolecule
00000000006faf4c	mov	x22, x0
00000000006faf50	b	0x6faf00
00000000006faf54	mov	w0, #0x20
00000000006faf58	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006faf5c	mov	x20, x0
00000000006faf60	adrp	x1, 551 ; 0x921000
00000000006faf64	add	x1, x1, #0xd51 ; literal pool for: "targetAsMol"
00000000006faf68	add	x0, sp, #0x18
00000000006faf6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006faf70	adrp	x1, 598 ; 0x950000
00000000006faf74	add	x1, x1, #0x6 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCCE/src/NucleicAcidBaseHydrogenBondAnalyzer.cpp"
00000000006faf78	mov	x0, sp
00000000006faf7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006faf80	mov	w22, #0x1
00000000006faf84	add	x1, sp, #0x18
00000000006faf88	mov	x2, sp
00000000006faf8c	mov	x0, x20
00000000006faf90	mov	w3, #0x1c6
00000000006faf94	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000006faf98	mov	w22, #0x0
00000000006faf9c	adrp	x1, 711 ; 0x9c1000
00000000006fafa0	add	x1, x1, #0x48
00000000006fafa4	adrp	x2, -1477 ; 0x135000
00000000006fafa8	add	x2, x2, #0x1c0
00000000006fafac	mov	x0, x20
00000000006fafb0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006fafb4	brk	#0x1
00000000006fafb8	mov	x21, x0
00000000006fafbc	ldrsb	w8, [sp, #0x17]
00000000006fafc0	tbz	w8, #0x1f, 0x6fafcc
00000000006fafc4	ldr	x0, [sp]
00000000006fafc8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fafcc	ldrsb	w8, [sp, #0x2f]
00000000006fafd0	tbz	w8, #0x1f, 0x6fafe4
00000000006fafd4	ldr	x0, [sp, #0x18]
00000000006fafd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fafdc	tbnz	w22, #0x0, 0x6fb008
00000000006fafe0	b	0x6fb010
00000000006fafe4	cbnz	w22, 0x6fb008
00000000006fafe8	b	0x6fb010
00000000006fafec	mov	x21, x0
00000000006faff0	ldrsb	w8, [sp, #0x2f]
00000000006faff4	tbz	w8, #0x1f, 0x6fb008
00000000006faff8	ldr	x0, [sp, #0x18]
00000000006faffc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006fb000	b	0x6fb008
00000000006fb004	mov	x21, x0
00000000006fb008	mov	x0, x20
00000000006fb00c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006fb010	cbnz	x19, 0x6fb01c
00000000006fb014	b	0x6fb02c
00000000006fb018	mov	x21, x0
00000000006fb01c	ldr	x8, [x19]
00000000006fb020	ldr	x8, [x8, #0x8]
00000000006fb024	mov	x0, x19
00000000006fb028	blr	x8
00000000006fb02c	mov	x0, x21
00000000006fb030	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `NucleicAcidBaseHydrogenBondAnalyzer::AnalyzeOrientation(ccMolecule const&)`

- **符号原名**：`__ZN35NucleicAcidBaseHydrogenBondAnalyzer18AnalyzeOrientationERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000006fd108	stp	x24, x23, [sp, #-0x40]!
00000000006fd10c	stp	x22, x21, [sp, #0x10]
00000000006fd110	stp	x20, x19, [sp, #0x20]
00000000006fd114	stp	x29, x30, [sp, #0x30]
00000000006fd118	add	x29, sp, #0x30
00000000006fd11c	mov	x19, x1
00000000006fd120	mov	x20, x0
00000000006fd124	ldr	x8, [x1]
00000000006fd128	ldr	x8, [x8, #0x130]
00000000006fd12c	mov	x0, x1
00000000006fd130	blr	x8
00000000006fd134	cmp	w0, #0x1
00000000006fd138	b.lt	0x6fd1dc
00000000006fd13c	mov	x22, #0x0
00000000006fd140	mov	x21, #0x0
00000000006fd144	mov	w23, #0x38
00000000006fd148	ldr	x8, [x19]
00000000006fd14c	ldr	x8, [x8, #0x198]
00000000006fd150	mov	x0, x19
00000000006fd154	mov	x1, x21
00000000006fd158	blr	x8
00000000006fd15c	ldr	w8, [x0, #0x14]
00000000006fd160	ldr	w9, [x0, #0x38]
00000000006fd164	and	w10, w9, #0xffff
00000000006fd168	and	w9, w9, #0xfffc
00000000006fd16c	cmp	w8, #0x9
00000000006fd170	ccmp	w9, #0x14, #0x0, eq
00000000006fd174	ccmp	w10, #0x14, #0x0, hs
00000000006fd178	b.ne	0x6fd1bc
00000000006fd17c	str	w21, [x20, #0x20]
00000000006fd180	mov	x0, x19
00000000006fd184	mov	w1, #0x20
00000000006fd188	mov	w2, #0x10
00000000006fd18c	mov	w3, #0x0
00000000006fd190	mov	x4, #0x0
00000000006fd194	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006fd198	ldr	x8, [x0, #0x38]
00000000006fd19c	ldr	w9, [x8, x22]
00000000006fd1a0	cmp	w9, #0x1
00000000006fd1a4	b.ne	0x6fd1bc
00000000006fd1a8	ldrsw	x9, [x20, #0x20]
00000000006fd1ac	smaddl	x8, w9, w23, x8
00000000006fd1b0	ldr	x8, [x8, #0x28]
00000000006fd1b4	ldr	w8, [x8]
00000000006fd1b8	str	w8, [x20, #0x1c]
00000000006fd1bc	add	x21, x21, #0x1
00000000006fd1c0	ldr	x8, [x19]
00000000006fd1c4	ldr	x8, [x8, #0x130]
00000000006fd1c8	mov	x0, x19
00000000006fd1cc	blr	x8
00000000006fd1d0	add	x22, x22, #0x38
00000000006fd1d4	cmp	x21, w0, sxtw
00000000006fd1d8	b.lt	0x6fd148
00000000006fd1dc	ldp	x29, x30, [sp, #0x30]
00000000006fd1e0	ldp	x20, x19, [sp, #0x20]
00000000006fd1e4	ldp	x22, x21, [sp, #0x10]
00000000006fd1e8	ldp	x24, x23, [sp], #0x40
00000000006fd1ec	ret
```

### `NucleicAcidBaseHydrogenBondAnalyzer::NucleicAcidBaseHydrogenBondAnalyzer(cceMonomerTemplate const&)`

- **符号原名**：`__ZN35NucleicAcidBaseHydrogenBondAnalyzerC2ERK18cceMonomerTemplate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000006fae00	stp	x20, x19, [sp, #-0x20]!
00000000006fae04	stp	x29, x30, [sp, #0x10]
00000000006fae08	add	x29, sp, #0x10
00000000006fae0c	mov	x20, x1
00000000006fae10	mov	x19, x0
00000000006fae14	movi.2d	v0, #0xffffffff00000000
00000000006fae18	stp	q0, q0, [x0]
00000000006fae1c	mov	w8, #-0x1
00000000006fae20	str	w8, [x0, #0x20]
00000000006fae24	mov	x0, x1
00000000006fae28	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000006fae2c	cmp	w0, #0x8
00000000006fae30	b.ne	0x6fae50
00000000006fae34	mov	x0, x20
00000000006fae38	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000006fae3c	cmp	w0, #0x4
00000000006fae40	b.ne	0x6fae50
00000000006fae44	mov	x0, x19
00000000006fae48	mov	x1, x20
00000000006fae4c	bl	__ZN35NucleicAcidBaseHydrogenBondAnalyzer7AnalyzeERK18cceMonomerTemplate
00000000006fae50	mov	x0, x19
00000000006fae54	ldp	x29, x30, [sp, #0x10]
00000000006fae58	ldp	x20, x19, [sp], #0x20
00000000006fae5c	ret
```

### `NucleicAcidBaseHydrogenBondAnalyzer::GetPotentialHydrogenBondCount() const`

- **符号原名**：`__ZNK35NucleicAcidBaseHydrogenBondAnalyzer29GetPotentialHydrogenBondCountEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006fe08c	ldr	w8, [x0, #0x4]
00000000006fe090	cmn	w8, #0x1
00000000006fe094	cset	w8, ne
00000000006fe098	ldr	w9, [x0, #0xc]
00000000006fe09c	mov	w10, #0x1
00000000006fe0a0	cinc	x10, x10, ne
00000000006fe0a4	cmn	w9, #0x1
00000000006fe0a8	csel	x8, x8, x10, eq
00000000006fe0ac	ldr	w9, [x0, #0x14]
00000000006fe0b0	cmn	w9, #0x1
00000000006fe0b4	cinc	x0, x8, ne
00000000006fe0b8	ret
```

### `NucleicAcidBaseHydrogenBondAnalyzer::GetStructuralClass() const`

- **符号原名**：`__ZNK35NucleicAcidBaseHydrogenBondAnalyzer18GetStructuralClassEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006fe0c0	ldr	w8, [x0]
00000000006fe0c4	sub	w8, w8, #0x1
00000000006fe0c8	cmp	w8, #0x3
00000000006fe0cc	b.hi	0x6fe0e0
00000000006fe0d0	adrp	x9, 620 ; 0x96a000
00000000006fe0d4	add	x9, x9, #0x950
00000000006fe0d8	ldr	w0, [x9, w8, sxtw #2]
00000000006fe0dc	ret
00000000006fe0e0	mov	w0, #0x0
00000000006fe0e4	ret
```


# 类反汇编规范：`FileExporter3MF`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FileExporter3MF::FileExporter3MF(AspectProfile)` | 8 | Medium |
| `FileExporter3MF::FileExporter3MF(AspectProfile)` | 8 | Medium |
| `FileExporter3MF::SetMeshingMode(MeshingMode)` | 3 | Trivial/Inline |
| `FileExporter3MF::GetMeshingMode() const` | 46 | Complex |
| `FileExporter3MF::GetAspectProfile() const` | 2 | Trivial/Inline |
| `FileExporter3MF::GetMimeTypes() const` | 86 | Complex |
| `FileExporter3MF::GetFileExtensions() const` | 59 | Complex |
| `FileExporter3MF::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 127 | Complex |
| `FileExporter3MF::~FileExporter3MF()` | 1 | Trivial/Inline |
| `FileExporter3MF::~FileExporter3MF()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FileExporter3MF::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN15FileExporter3MF6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：127 行

```asm
00000000001c30cc	stp	x24, x23, [sp, #-0x40]!
00000000001c30d0	stp	x22, x21, [sp, #0x10]
00000000001c30d4	stp	x20, x19, [sp, #0x20]
00000000001c30d8	stp	x29, x30, [sp, #0x30]
00000000001c30dc	add	x29, sp, #0x30
00000000001c30e0	sub	sp, sp, #0x310
00000000001c30e4	mov	x19, x2
00000000001c30e8	mov	x21, x1
00000000001c30ec	mov	x20, x0
00000000001c30f0	sub	x8, x29, #0x50
00000000001c30f4	stp	xzr, xzr, [x29, #-0x48]
00000000001c30f8	add	x8, x8, #0x8
00000000001c30fc	stur	x8, [x29, #-0x50]
00000000001c3100	mov	x0, x1
00000000001c3104	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
00000000001c3108	ldr	x22, [x21, #0x68]
00000000001c310c	ldr	x23, [x22], #0x8
00000000001c3110	cmp	x23, x22
00000000001c3114	b.eq	0x1c317c
00000000001c3118	ldr	x8, [x23, #0x20]
00000000001c311c	cbz	x8, 0x1c3144
00000000001c3120	ldrb	w9, [x8, #0x38]
00000000001c3124	cbnz	w9, 0x1c3144
00000000001c3128	ldrb	w9, [x8, #0x3c]
00000000001c312c	cbz	w9, 0x1c3144
00000000001c3130	str	x8, [sp, #0x98]
00000000001c3134	sub	x0, x29, #0x50
00000000001c3138	add	x1, sp, #0x98
00000000001c313c	add	x2, sp, #0x98
00000000001c3140	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001c3144	ldr	x9, [x23, #0x8]
00000000001c3148	cbz	x9, 0x1c315c
00000000001c314c	mov	x8, x9
00000000001c3150	ldr	x9, [x9]
00000000001c3154	cbnz	x9, 0x1c314c
00000000001c3158	b	0x1c3170
00000000001c315c	ldr	x8, [x23, #0x10]
00000000001c3160	ldr	x9, [x8]
00000000001c3164	cmp	x9, x23
00000000001c3168	mov	x23, x8
00000000001c316c	b.ne	0x1c315c
00000000001c3170	mov	x23, x8
00000000001c3174	cmp	x8, x22
00000000001c3178	b.ne	0x1c3118
00000000001c317c	ldr	x1, [x21, #0x10]
00000000001c3180	add	x0, sp, #0x98
00000000001c3184	sub	x2, x29, #0x50
00000000001c3188	mov	w3, #0x0
00000000001c318c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001c3190	add	x0, sp, #0x98
00000000001c3194	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
00000000001c3198	mov	x21, x0
00000000001c319c	mov	x0, x20
00000000001c31a0	bl	__ZNK15FileExporter3MF14GetMeshingModeEv
00000000001c31a4	mov	x2, x0
00000000001c31a8	ldr	w3, [x20, #0x10]
00000000001c31ac	mov	x0, sp
00000000001c31b0	mov	x1, x21
00000000001c31b4	bl	0x5739f4 ; symbol stub for: __ZN15Chem3MFExporterC1EPK11CDXDocument11MeshingMode13AspectProfile
00000000001c31b8	mov	x0, sp
00000000001c31bc	mov	x1, x19
00000000001c31c0	bl	0x5739e8 ; symbol stub for: __ZN15Chem3MFExporter18Export3DChemStructERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE
00000000001c31c4	ldr	x19, [sp, #0x90]
00000000001c31c8	cbz	x19, 0x1c31f4
00000000001c31cc	add	x8, x19, #0x8
00000000001c31d0	mov	x9, #-0x1
00000000001c31d4	ldaddal	x9, x8, [x8]
00000000001c31d8	cbnz	x8, 0x1c31f4
00000000001c31dc	ldr	x8, [x19]
00000000001c31e0	ldr	x8, [x8, #0x10]
00000000001c31e4	mov	x0, x19
00000000001c31e8	blr	x8
00000000001c31ec	mov	x0, x19
00000000001c31f0	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001c31f4	mov	x19, sp
00000000001c31f8	add	x0, x19, #0x70
00000000001c31fc	ldr	x1, [sp, #0x78]
00000000001c3200	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000001c3204	add	x0, x19, #0x58
00000000001c3208	ldr	x1, [sp, #0x60]
00000000001c320c	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000001c3210	add	x8, x19, #0x40
00000000001c3214	stur	x8, [x29, #-0x38]
00000000001c3218	sub	x0, x29, #0x38
00000000001c321c	bl	__ZNSt3__16vectorINS_4pairINS_3setIiNS_4lessIiEENS_9allocatorIiEEEEtEENS5_IS8_EEE16__destroy_vectorclB8ue170006Ev
00000000001c3220	add	x0, x19, #0x28
00000000001c3224	ldr	x1, [sp, #0x30]
00000000001c3228	bl	__ZNSt3__16__treeINS_12__value_typeIitEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c322c	add	x0, x19, #0x10
00000000001c3230	ldr	x1, [sp, #0x18]
00000000001c3234	bl	__ZNSt3__16__treeINS_12__value_typeIitEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c3238	adrp	x8, 1212 ; 0x67f000
00000000001c323c	add	x8, x8, #0x120
00000000001c3240	add	x8, x8, #0x10
00000000001c3244	str	x8, [sp, #0x98]
00000000001c3248	add	x8, sp, #0x98
00000000001c324c	add	x0, x8, #0x238
00000000001c3250	ldr	x1, [sp, #0x2d8]
00000000001c3254	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c3258	add	x0, sp, #0x98
00000000001c325c	bl	__ZN11CdSelectionD2Ev
00000000001c3260	ldur	x1, [x29, #-0x48]
00000000001c3264	sub	x0, x29, #0x50
00000000001c3268	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c326c	add	sp, sp, #0x310
00000000001c3270	ldp	x29, x30, [sp, #0x30]
00000000001c3274	ldp	x20, x19, [sp, #0x20]
00000000001c3278	ldp	x22, x21, [sp, #0x10]
00000000001c327c	ldp	x24, x23, [sp], #0x40
00000000001c3280	ret
00000000001c3284	mov	x19, x0
00000000001c3288	mov	x0, sp
00000000001c328c	bl	__ZN15Chem3MFExporterD1Ev
00000000001c3290	b	0x1c32a4
00000000001c3294	b	0x1c32a0
00000000001c3298	b	0x1c32b0
00000000001c329c	b	0x1c32b0
00000000001c32a0	mov	x19, x0
00000000001c32a4	add	x0, sp, #0x98
00000000001c32a8	bl	__ZN14CdSetSelectionD1Ev
00000000001c32ac	b	0x1c32b4
00000000001c32b0	mov	x19, x0
00000000001c32b4	ldur	x1, [x29, #-0x48]
00000000001c32b8	sub	x0, x29, #0x50
00000000001c32bc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c32c0	mov	x0, x19
00000000001c32c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileExporter3MF::GetMimeTypes() const`

- **符号原名**：`__ZNK15FileExporter3MF12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000001c2e88	sub	sp, sp, #0x50
00000000001c2e8c	stp	x20, x19, [sp, #0x30]
00000000001c2e90	stp	x29, x30, [sp, #0x40]
00000000001c2e94	add	x29, sp, #0x40
00000000001c2e98	mov	x19, x8
00000000001c2e9c	adrp	x8, 1208 ; 0x67a000
00000000001c2ea0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001c2ea4	ldr	x8, [x8]
00000000001c2ea8	stur	x8, [x29, #-0x18]
00000000001c2eac	ldr	w8, [x0, #0x10]
00000000001c2eb0	cbz	w8, 0x1c2f08
00000000001c2eb4	adrp	x1, 1110 ; 0x618000
00000000001c2eb8	add	x1, x1, #0x612 ; literal pool for: "application/vnd.ms-printing.printticket+xml"
00000000001c2ebc	add	x0, sp, #0x10
00000000001c2ec0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c2ec4	stp	xzr, xzr, [x19]
00000000001c2ec8	str	xzr, [x19, #0x10]
00000000001c2ecc	str	x19, [sp]
00000000001c2ed0	strb	wzr, [sp, #0x8]
00000000001c2ed4	mov	w0, #0x18
00000000001c2ed8	bl	0x5759bc ; symbol stub for: __Znwm
00000000001c2edc	mov	x20, x0
00000000001c2ee0	stp	x0, x0, [x19]
00000000001c2ee4	add	x8, x0, #0x18
00000000001c2ee8	mov	x0, x19
00000000001c2eec	str	x8, [x0, #0x10]!
00000000001c2ef0	add	x8, sp, #0x10
00000000001c2ef4	add	x2, x8, #0x18
00000000001c2ef8	add	x1, sp, #0x10
00000000001c2efc	mov	x3, x20
00000000001c2f00	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000001c2f04	b	0x1c2f58
00000000001c2f08	adrp	x1, 1110 ; 0x618000
00000000001c2f0c	add	x1, x1, #0x5db ; literal pool for: "application/vnd.ms-package.3dmanufacturing-3dmodel+xml"
00000000001c2f10	add	x0, sp, #0x10
00000000001c2f14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c2f18	stp	xzr, xzr, [x19]
00000000001c2f1c	str	xzr, [x19, #0x10]
00000000001c2f20	str	x19, [sp]
00000000001c2f24	strb	wzr, [sp, #0x8]
00000000001c2f28	mov	w0, #0x18
00000000001c2f2c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001c2f30	mov	x20, x0
00000000001c2f34	stp	x0, x0, [x19]
00000000001c2f38	add	x8, x0, #0x18
00000000001c2f3c	mov	x0, x19
00000000001c2f40	str	x8, [x0, #0x10]!
00000000001c2f44	add	x8, sp, #0x10
00000000001c2f48	add	x2, x8, #0x18
00000000001c2f4c	add	x1, sp, #0x10
00000000001c2f50	mov	x3, x20
00000000001c2f54	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000001c2f58	str	x0, [x19, #0x8]
00000000001c2f5c	ldrsb	w8, [sp, #0x27]
00000000001c2f60	tbz	w8, #0x1f, 0x1c2f6c
00000000001c2f64	ldr	x0, [sp, #0x10]
00000000001c2f68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c2f6c	ldur	x8, [x29, #-0x18]
00000000001c2f70	adrp	x9, 1208 ; 0x67a000
00000000001c2f74	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001c2f78	ldr	x9, [x9]
00000000001c2f7c	cmp	x9, x8
00000000001c2f80	b.ne	0x1c2f94
00000000001c2f84	ldp	x29, x30, [sp, #0x40]
00000000001c2f88	ldp	x20, x19, [sp, #0x30]
00000000001c2f8c	add	sp, sp, #0x50
00000000001c2f90	ret
00000000001c2f94	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001c2f98	b	0x1c2fa4
00000000001c2f9c	b	0x1c2fb4
00000000001c2fa0	b	0x1c2fd4
00000000001c2fa4	mov	x8, x20
00000000001c2fa8	mov	x20, x0
00000000001c2fac	str	x8, [x19, #0x8]
00000000001c2fb0	b	0x1c2fb8
00000000001c2fb4	mov	x20, x0
00000000001c2fb8	mov	x0, sp
00000000001c2fbc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000001c2fc0	ldrsb	w8, [sp, #0x27]
00000000001c2fc4	tbz	w8, #0x1f, 0x1c2fd8
00000000001c2fc8	ldr	x0, [sp, #0x10]
00000000001c2fcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c2fd0	b	0x1c2fd8
00000000001c2fd4	mov	x20, x0
00000000001c2fd8	mov	x0, x20
00000000001c2fdc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileExporter3MF::GetFileExtensions() const`

- **符号原名**：`__ZNK15FileExporter3MF17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001c2fe0	sub	sp, sp, #0x60
00000000001c2fe4	stp	x22, x21, [sp, #0x30]
00000000001c2fe8	stp	x20, x19, [sp, #0x40]
00000000001c2fec	stp	x29, x30, [sp, #0x50]
00000000001c2ff0	add	x29, sp, #0x50
00000000001c2ff4	mov	x19, x8
00000000001c2ff8	adrp	x8, 1208 ; 0x67a000
00000000001c2ffc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001c3000	ldr	x8, [x8]
00000000001c3004	str	x8, [sp, #0x28]
00000000001c3008	adrp	x1, 1109 ; 0x618000
00000000001c300c	add	x1, x1, #0x767 ; literal pool for: "3mf"
00000000001c3010	add	x21, sp, #0x10
00000000001c3014	add	x0, sp, #0x10
00000000001c3018	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c301c	stp	xzr, xzr, [x19]
00000000001c3020	str	xzr, [x19, #0x10]
00000000001c3024	str	x19, [sp]
00000000001c3028	strb	wzr, [sp, #0x8]
00000000001c302c	mov	w0, #0x18
00000000001c3030	bl	0x5759bc ; symbol stub for: __Znwm
00000000001c3034	mov	x20, x0
00000000001c3038	stp	x0, x0, [x19]
00000000001c303c	add	x8, x0, #0x18
00000000001c3040	mov	x0, x19
00000000001c3044	str	x8, [x0, #0x10]!
00000000001c3048	add	x2, x21, #0x18
00000000001c304c	add	x1, sp, #0x10
00000000001c3050	mov	x3, x20
00000000001c3054	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000001c3058	str	x0, [x19, #0x8]
00000000001c305c	ldrsb	w8, [sp, #0x27]
00000000001c3060	tbz	w8, #0x1f, 0x1c306c
00000000001c3064	ldr	x0, [sp, #0x10]
00000000001c3068	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c306c	ldr	x8, [sp, #0x28]
00000000001c3070	adrp	x9, 1207 ; 0x67a000
00000000001c3074	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001c3078	ldr	x9, [x9]
00000000001c307c	cmp	x9, x8
00000000001c3080	b.ne	0x1c3098
00000000001c3084	ldp	x29, x30, [sp, #0x50]
00000000001c3088	ldp	x20, x19, [sp, #0x40]
00000000001c308c	ldp	x22, x21, [sp, #0x30]
00000000001c3090	add	sp, sp, #0x60
00000000001c3094	ret
00000000001c3098	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001c309c	mov	x21, x0
00000000001c30a0	str	x20, [x19, #0x8]
00000000001c30a4	b	0x1c30ac
00000000001c30a8	mov	x21, x0
00000000001c30ac	mov	x0, sp
00000000001c30b0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000001c30b4	ldrsb	w8, [sp, #0x27]
00000000001c30b8	tbz	w8, #0x1f, 0x1c30c4
00000000001c30bc	ldr	x0, [sp, #0x10]
00000000001c30c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c30c4	mov	x0, x21
00000000001c30c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileExporter3MF::GetMeshingMode() const`

- **符号原名**：`__ZNK15FileExporter3MF14GetMeshingModeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000001c2dc8	sub	sp, sp, #0x50
00000000001c2dcc	stp	x20, x19, [sp, #0x30]
00000000001c2dd0	stp	x29, x30, [sp, #0x40]
00000000001c2dd4	add	x29, sp, #0x40
00000000001c2dd8	ldrb	w8, [x0, #0xc]
00000000001c2ddc	cbz	w8, 0x1c2e40
00000000001c2de0	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000001c2de4	mov	x19, x0
00000000001c2de8	adrp	x1, 1115 ; 0x61d000
00000000001c2dec	add	x1, x1, #0xa31 ; literal pool for: "3MFMode"
00000000001c2df0	add	x0, sp, #0x18
00000000001c2df4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c2df8	stp	xzr, xzr, [sp]
00000000001c2dfc	str	xzr, [sp, #0x10]
00000000001c2e00	add	x1, sp, #0x18
00000000001c2e04	mov	x2, sp
00000000001c2e08	mov	x0, x19
00000000001c2e0c	bl	__ZN17PreferenceManager11ReadIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001c2e10	mov	x19, x0
00000000001c2e14	ldrsb	w8, [sp, #0x17]
00000000001c2e18	tbz	w8, #0x1f, 0x1c2e24
00000000001c2e1c	ldr	x0, [sp]
00000000001c2e20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c2e24	ldrsb	w8, [sp, #0x2f]
00000000001c2e28	tbz	w8, #0x1f, 0x1c2e34
00000000001c2e2c	ldr	x0, [sp, #0x18]
00000000001c2e30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c2e34	cmp	w19, #0x0
00000000001c2e38	cset	w0, gt
00000000001c2e3c	b	0x1c2e44
00000000001c2e40	ldr	w0, [x0, #0x8]
00000000001c2e44	ldp	x29, x30, [sp, #0x40]
00000000001c2e48	ldp	x20, x19, [sp, #0x30]
00000000001c2e4c	add	sp, sp, #0x50
00000000001c2e50	ret
00000000001c2e54	mov	x19, x0
00000000001c2e58	ldrsb	w8, [sp, #0x17]
00000000001c2e5c	tbz	w8, #0x1f, 0x1c2e68
00000000001c2e60	ldr	x0, [sp]
00000000001c2e64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c2e68	ldrsb	w8, [sp, #0x2f]
00000000001c2e6c	tbz	w8, #0x1f, 0x1c2e78
00000000001c2e70	ldr	x0, [sp, #0x18]
00000000001c2e74	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c2e78	mov	x0, x19
00000000001c2e7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileExporter3MF::FileExporter3MF(AspectProfile)`

- **符号原名**：`__ZN15FileExporter3MFC2E13AspectProfile`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001c2d7c	adrp	x8, 1225 ; 0x68b000
00000000001c2d80	add	x8, x8, #0xa40
00000000001c2d84	str	x8, [x0]
00000000001c2d88	str	wzr, [x0, #0x8]
00000000001c2d8c	mov	w8, #0x1
00000000001c2d90	strb	w8, [x0, #0xc]
00000000001c2d94	str	w1, [x0, #0x10]
00000000001c2d98	ret
```

### `FileExporter3MF::FileExporter3MF(AspectProfile)`

- **符号原名**：`__ZN15FileExporter3MFC1E13AspectProfile`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001c2d9c	adrp	x8, 1225 ; 0x68b000
00000000001c2da0	add	x8, x8, #0xa40
00000000001c2da4	str	x8, [x0]
00000000001c2da8	str	wzr, [x0, #0x8]
00000000001c2dac	mov	w8, #0x1
00000000001c2db0	strb	w8, [x0, #0xc]
00000000001c2db4	str	w1, [x0, #0x10]
00000000001c2db8	ret
```


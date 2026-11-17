# 类反汇编规范：`MDLSDFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSDFileExporter::MDLSDFileExporter(MDLConnTabVersion)` | 8 | Medium |
| `MDLSDFileExporter::MDLSDFileExporter(MDLConnTabVersion)` | 8 | Medium |
| `MDLSDFileExporter::GetMimeTypes() const` | 87 | Complex |
| `MDLSDFileExporter::GetFileExtensions() const` | 59 | Complex |
| `MDLSDFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 92 | Complex |
| `MDLSDFileExporter::~MDLSDFileExporter()` | 1 | Trivial/Inline |
| `MDLSDFileExporter::~MDLSDFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSDFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN17MDLSDFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
00000000000c2f94	sub	sp, sp, #0x60
00000000000c2f98	stp	x24, x23, [sp, #0x20]
00000000000c2f9c	stp	x22, x21, [sp, #0x30]
00000000000c2fa0	stp	x20, x19, [sp, #0x40]
00000000000c2fa4	stp	x29, x30, [sp, #0x50]
00000000000c2fa8	add	x29, sp, #0x50
00000000000c2fac	mov	x21, x3
00000000000c2fb0	mov	x20, x2
00000000000c2fb4	mov	x23, x1
00000000000c2fb8	mov	x22, x0
00000000000c2fbc	mov	w0, #0x2b
00000000000c2fc0	bl	__Z18IsFeatureAvailable7Feature
00000000000c2fc4	tbz	w0, #0x0, 0xc307c
00000000000c2fc8	ldrb	w8, [x21, #0x34]
00000000000c2fcc	cbz	w8, 0xc2ff0
00000000000c2fd0	mov	x8, sp
00000000000c2fd4	mov	x0, x23
00000000000c2fd8	bl	__ZN15MDLFileExporter25ExpandLabelsToNewDocumentERK11CdSelection
00000000000c2fdc	ldr	x19, [sp]
00000000000c2fe0	mov	x0, x19
00000000000c2fe4	bl	__ZNK12DocumentBase10AllObjectsEv
00000000000c2fe8	mov	x23, x0
00000000000c2fec	b	0xc2ff4
00000000000c2ff0	mov	x19, #0x0
00000000000c2ff4	add	x0, sp, #0x18
00000000000c2ff8	mov	x1, x23
00000000000c2ffc	bl	__ZN26HydrogenBondFragmentMergerC1ERK11CdSelection
00000000000c3000	ldr	w1, [x22, #0x8]
00000000000c3004	mov	x22, sp
00000000000c3008	mov	x8, sp
00000000000c300c	mov	x0, x23
00000000000c3010	mov	x2, x21
00000000000c3014	bl	__Z11WriteSDFileRK11CdSelection17MDLConnTabVersionRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000000c3018	ldrb	w8, [sp, #0x17]
00000000000c301c	sxtb	w9, w8
00000000000c3020	ldp	x10, x11, [sp]
00000000000c3024	cmp	w9, #0x0
00000000000c3028	csel	x1, x10, x22, lt
00000000000c302c	csel	x2, x11, x8, lt
00000000000c3030	mov	x0, x20
00000000000c3034	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c3038	ldrsb	w8, [sp, #0x17]
00000000000c303c	tbz	w8, #0x1f, 0xc3048
00000000000c3040	ldr	x0, [sp]
00000000000c3044	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3048	add	x0, sp, #0x18
00000000000c304c	bl	__ZN26HydrogenBondFragmentMergerD1Ev
00000000000c3050	cbz	x19, 0xc3064
00000000000c3054	ldr	x8, [x19]
00000000000c3058	ldr	x8, [x8, #0x8]
00000000000c305c	mov	x0, x19
00000000000c3060	blr	x8
00000000000c3064	ldp	x29, x30, [sp, #0x50]
00000000000c3068	ldp	x20, x19, [sp, #0x40]
00000000000c306c	ldp	x22, x21, [sp, #0x30]
00000000000c3070	ldp	x24, x23, [sp, #0x20]
00000000000c3074	add	sp, sp, #0x60
00000000000c3078	ret
00000000000c307c	mov	w0, #0x28
00000000000c3080	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000c3084	mov	x19, x0
00000000000c3088	mov	w1, #0x3c0
00000000000c308c	bl	__ZN14OSErrExceptionC1Es
00000000000c3090	adrp	x1, 1464 ; 0x67b000
00000000000c3094	add	x1, x1, #0x480
00000000000c3098	adrp	x2, -190 ; 0x5000
00000000000c309c	add	x2, x2, #0x68c
00000000000c30a0	mov	x0, x19
00000000000c30a4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000c30a8	mov	x20, x0
00000000000c30ac	mov	x0, x19
00000000000c30b0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000c30b4	b	0xc30fc
00000000000c30b8	b	0xc30e4
00000000000c30bc	mov	x20, x0
00000000000c30c0	ldrsb	w8, [sp, #0x17]
00000000000c30c4	tbz	w8, #0x1f, 0xc30d8
00000000000c30c8	ldr	x0, [sp]
00000000000c30cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c30d0	b	0xc30d8
00000000000c30d4	mov	x20, x0
00000000000c30d8	add	x0, sp, #0x18
00000000000c30dc	bl	__ZN26HydrogenBondFragmentMergerD1Ev
00000000000c30e0	b	0xc30e8
00000000000c30e4	mov	x20, x0
00000000000c30e8	cbz	x19, 0xc30fc
00000000000c30ec	ldr	x8, [x19]
00000000000c30f0	ldr	x8, [x8, #0x8]
00000000000c30f4	mov	x0, x19
00000000000c30f8	blr	x8
00000000000c30fc	mov	x0, x20
00000000000c3100	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLSDFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK17MDLSDFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
00000000000c2d4c	sub	sp, sp, #0x50
00000000000c2d50	stp	x20, x19, [sp, #0x30]
00000000000c2d54	stp	x29, x30, [sp, #0x40]
00000000000c2d58	add	x29, sp, #0x40
00000000000c2d5c	mov	x19, x8
00000000000c2d60	adrp	x8, 1464 ; 0x67a000
00000000000c2d64	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000c2d68	ldr	x8, [x8]
00000000000c2d6c	stur	x8, [x29, #-0x18]
00000000000c2d70	ldr	w8, [x0, #0x8]
00000000000c2d74	cmp	w8, #0x1
00000000000c2d78	b.ne	0xc2dd0
00000000000c2d7c	adrp	x1, 1365 ; 0x617000
00000000000c2d80	add	x1, x1, #0x85d ; literal pool for: "chemical/x-mdl-sdfile"
00000000000c2d84	add	x0, sp, #0x10
00000000000c2d88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c2d8c	stp	xzr, xzr, [x19]
00000000000c2d90	str	xzr, [x19, #0x10]
00000000000c2d94	str	x19, [sp]
00000000000c2d98	strb	wzr, [sp, #0x8]
00000000000c2d9c	mov	w0, #0x18
00000000000c2da0	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c2da4	mov	x20, x0
00000000000c2da8	stp	x0, x0, [x19]
00000000000c2dac	add	x8, x0, #0x18
00000000000c2db0	mov	x0, x19
00000000000c2db4	str	x8, [x0, #0x10]!
00000000000c2db8	add	x8, sp, #0x10
00000000000c2dbc	add	x2, x8, #0x18
00000000000c2dc0	add	x1, sp, #0x10
00000000000c2dc4	mov	x3, x20
00000000000c2dc8	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000000c2dcc	b	0xc2e20
00000000000c2dd0	adrp	x1, 1365 ; 0x617000
00000000000c2dd4	add	x1, x1, #0x873 ; literal pool for: "chemical/x-mdl-sdfile-v3000"
00000000000c2dd8	add	x0, sp, #0x10
00000000000c2ddc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c2de0	stp	xzr, xzr, [x19]
00000000000c2de4	str	xzr, [x19, #0x10]
00000000000c2de8	str	x19, [sp]
00000000000c2dec	strb	wzr, [sp, #0x8]
00000000000c2df0	mov	w0, #0x18
00000000000c2df4	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c2df8	mov	x20, x0
00000000000c2dfc	stp	x0, x0, [x19]
00000000000c2e00	add	x8, x0, #0x18
00000000000c2e04	mov	x0, x19
00000000000c2e08	str	x8, [x0, #0x10]!
00000000000c2e0c	add	x8, sp, #0x10
00000000000c2e10	add	x2, x8, #0x18
00000000000c2e14	add	x1, sp, #0x10
00000000000c2e18	mov	x3, x20
00000000000c2e1c	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000000c2e20	str	x0, [x19, #0x8]
00000000000c2e24	ldrsb	w8, [sp, #0x27]
00000000000c2e28	tbz	w8, #0x1f, 0xc2e34
00000000000c2e2c	ldr	x0, [sp, #0x10]
00000000000c2e30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2e34	ldur	x8, [x29, #-0x18]
00000000000c2e38	adrp	x9, 1464 ; 0x67a000
00000000000c2e3c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000c2e40	ldr	x9, [x9]
00000000000c2e44	cmp	x9, x8
00000000000c2e48	b.ne	0xc2e5c
00000000000c2e4c	ldp	x29, x30, [sp, #0x40]
00000000000c2e50	ldp	x20, x19, [sp, #0x30]
00000000000c2e54	add	sp, sp, #0x50
00000000000c2e58	ret
00000000000c2e5c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000c2e60	b	0xc2e6c
00000000000c2e64	b	0xc2e7c
00000000000c2e68	b	0xc2e9c
00000000000c2e6c	mov	x8, x20
00000000000c2e70	mov	x20, x0
00000000000c2e74	str	x8, [x19, #0x8]
00000000000c2e78	b	0xc2e80
00000000000c2e7c	mov	x20, x0
00000000000c2e80	mov	x0, sp
00000000000c2e84	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000c2e88	ldrsb	w8, [sp, #0x27]
00000000000c2e8c	tbz	w8, #0x1f, 0xc2ea0
00000000000c2e90	ldr	x0, [sp, #0x10]
00000000000c2e94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2e98	b	0xc2ea0
00000000000c2e9c	mov	x20, x0
00000000000c2ea0	mov	x0, x20
00000000000c2ea4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLSDFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK17MDLSDFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000000c2ea8	sub	sp, sp, #0x60
00000000000c2eac	stp	x22, x21, [sp, #0x30]
00000000000c2eb0	stp	x20, x19, [sp, #0x40]
00000000000c2eb4	stp	x29, x30, [sp, #0x50]
00000000000c2eb8	add	x29, sp, #0x50
00000000000c2ebc	mov	x19, x8
00000000000c2ec0	adrp	x8, 1464 ; 0x67a000
00000000000c2ec4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000c2ec8	ldr	x8, [x8]
00000000000c2ecc	str	x8, [sp, #0x28]
00000000000c2ed0	adrp	x1, 1365 ; 0x617000
00000000000c2ed4	add	x1, x1, #0x88f ; literal pool for: "sd"
00000000000c2ed8	add	x21, sp, #0x10
00000000000c2edc	add	x0, sp, #0x10
00000000000c2ee0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c2ee4	stp	xzr, xzr, [x19]
00000000000c2ee8	str	xzr, [x19, #0x10]
00000000000c2eec	str	x19, [sp]
00000000000c2ef0	strb	wzr, [sp, #0x8]
00000000000c2ef4	mov	w0, #0x18
00000000000c2ef8	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c2efc	mov	x20, x0
00000000000c2f00	stp	x0, x0, [x19]
00000000000c2f04	add	x8, x0, #0x18
00000000000c2f08	mov	x0, x19
00000000000c2f0c	str	x8, [x0, #0x10]!
00000000000c2f10	add	x2, x21, #0x18
00000000000c2f14	add	x1, sp, #0x10
00000000000c2f18	mov	x3, x20
00000000000c2f1c	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000000c2f20	str	x0, [x19, #0x8]
00000000000c2f24	ldrsb	w8, [sp, #0x27]
00000000000c2f28	tbz	w8, #0x1f, 0xc2f34
00000000000c2f2c	ldr	x0, [sp, #0x10]
00000000000c2f30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2f34	ldr	x8, [sp, #0x28]
00000000000c2f38	adrp	x9, 1464 ; 0x67a000
00000000000c2f3c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000c2f40	ldr	x9, [x9]
00000000000c2f44	cmp	x9, x8
00000000000c2f48	b.ne	0xc2f60
00000000000c2f4c	ldp	x29, x30, [sp, #0x50]
00000000000c2f50	ldp	x20, x19, [sp, #0x40]
00000000000c2f54	ldp	x22, x21, [sp, #0x30]
00000000000c2f58	add	sp, sp, #0x60
00000000000c2f5c	ret
00000000000c2f60	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000c2f64	mov	x21, x0
00000000000c2f68	str	x20, [x19, #0x8]
00000000000c2f6c	b	0xc2f74
00000000000c2f70	mov	x21, x0
00000000000c2f74	mov	x0, sp
00000000000c2f78	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000c2f7c	ldrsb	w8, [sp, #0x27]
00000000000c2f80	tbz	w8, #0x1f, 0xc2f8c
00000000000c2f84	ldr	x0, [sp, #0x10]
00000000000c2f88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2f8c	mov	x0, x21
00000000000c2f90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLSDFileExporter::MDLSDFileExporter(MDLConnTabVersion)`

- **符号原名**：`__ZN17MDLSDFileExporterC2E17MDLConnTabVersion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000c2d0c	stp	x29, x30, [sp, #-0x10]!
00000000000c2d10	mov	x29, sp
00000000000c2d14	bl	__ZN15MDLFileExporterC2E17MDLConnTabVersion
00000000000c2d18	adrp	x8, 1472 ; 0x682000
00000000000c2d1c	add	x8, x8, #0x208
00000000000c2d20	str	x8, [x0]
00000000000c2d24	ldp	x29, x30, [sp], #0x10
00000000000c2d28	ret
```

### `MDLSDFileExporter::MDLSDFileExporter(MDLConnTabVersion)`

- **符号原名**：`__ZN17MDLSDFileExporterC1E17MDLConnTabVersion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000c2d2c	stp	x29, x30, [sp, #-0x10]!
00000000000c2d30	mov	x29, sp
00000000000c2d34	bl	__ZN15MDLFileExporterC2E17MDLConnTabVersion
00000000000c2d38	adrp	x8, 1472 ; 0x682000
00000000000c2d3c	add	x8, x8, #0x208
00000000000c2d40	str	x8, [x0]
00000000000c2d44	ldp	x29, x30, [sp], #0x10
00000000000c2d48	ret
```


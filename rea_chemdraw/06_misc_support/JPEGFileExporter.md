# 类反汇编规范：`JPEGFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `JPEGFileExporter::GetMimeTypes() const` | 59 | Complex |
| `JPEGFileExporter::GetFileExtensions() const` | 59 | Complex |
| `JPEGFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 42 | Complex |
| `JPEGFileExporter::~JPEGFileExporter()` | 1 | Trivial/Inline |
| `JPEGFileExporter::~JPEGFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `JPEGFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK16JPEGFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000142138	sub	sp, sp, #0x60
000000000014213c	stp	x22, x21, [sp, #0x30]
0000000000142140	stp	x20, x19, [sp, #0x40]
0000000000142144	stp	x29, x30, [sp, #0x50]
0000000000142148	add	x29, sp, #0x50
000000000014214c	mov	x19, x8
0000000000142150	adrp	x8, 1336 ; 0x67a000
0000000000142154	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000142158	ldr	x8, [x8]
000000000014215c	str	x8, [sp, #0x28]
0000000000142160	adrp	x1, 1238 ; 0x618000
0000000000142164	add	x1, x1, #0x4d3 ; literal pool for: "image/jpeg"
0000000000142168	add	x21, sp, #0x10
000000000014216c	add	x0, sp, #0x10
0000000000142170	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000142174	stp	xzr, xzr, [x19]
0000000000142178	str	xzr, [x19, #0x10]
000000000014217c	str	x19, [sp]
0000000000142180	strb	wzr, [sp, #0x8]
0000000000142184	mov	w0, #0x18
0000000000142188	bl	0x5759bc ; symbol stub for: __Znwm
000000000014218c	mov	x20, x0
0000000000142190	stp	x0, x0, [x19]
0000000000142194	add	x8, x0, #0x18
0000000000142198	mov	x0, x19
000000000014219c	str	x8, [x0, #0x10]!
00000000001421a0	add	x2, x21, #0x18
00000000001421a4	add	x1, sp, #0x10
00000000001421a8	mov	x3, x20
00000000001421ac	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000001421b0	str	x0, [x19, #0x8]
00000000001421b4	ldrsb	w8, [sp, #0x27]
00000000001421b8	tbz	w8, #0x1f, 0x1421c4
00000000001421bc	ldr	x0, [sp, #0x10]
00000000001421c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001421c4	ldr	x8, [sp, #0x28]
00000000001421c8	adrp	x9, 1336 ; 0x67a000
00000000001421cc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001421d0	ldr	x9, [x9]
00000000001421d4	cmp	x9, x8
00000000001421d8	b.ne	0x1421f0
00000000001421dc	ldp	x29, x30, [sp, #0x50]
00000000001421e0	ldp	x20, x19, [sp, #0x40]
00000000001421e4	ldp	x22, x21, [sp, #0x30]
00000000001421e8	add	sp, sp, #0x60
00000000001421ec	ret
00000000001421f0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001421f4	mov	x21, x0
00000000001421f8	str	x20, [x19, #0x8]
00000000001421fc	b	0x142204
0000000000142200	mov	x21, x0
0000000000142204	mov	x0, sp
0000000000142208	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000014220c	ldrsb	w8, [sp, #0x27]
0000000000142210	tbz	w8, #0x1f, 0x14221c
0000000000142214	ldr	x0, [sp, #0x10]
0000000000142218	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014221c	mov	x0, x21
0000000000142220	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `JPEGFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK16JPEGFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000142224	sub	sp, sp, #0x60
0000000000142228	stp	x22, x21, [sp, #0x30]
000000000014222c	stp	x20, x19, [sp, #0x40]
0000000000142230	stp	x29, x30, [sp, #0x50]
0000000000142234	add	x29, sp, #0x50
0000000000142238	mov	x19, x8
000000000014223c	adrp	x8, 1336 ; 0x67a000
0000000000142240	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000142244	ldr	x8, [x8]
0000000000142248	str	x8, [sp, #0x28]
000000000014224c	adrp	x1, 1238 ; 0x618000
0000000000142250	add	x1, x1, #0x727 ; literal pool for: "jpg"
0000000000142254	add	x21, sp, #0x10
0000000000142258	add	x0, sp, #0x10
000000000014225c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000142260	stp	xzr, xzr, [x19]
0000000000142264	str	xzr, [x19, #0x10]
0000000000142268	str	x19, [sp]
000000000014226c	strb	wzr, [sp, #0x8]
0000000000142270	mov	w0, #0x18
0000000000142274	bl	0x5759bc ; symbol stub for: __Znwm
0000000000142278	mov	x20, x0
000000000014227c	stp	x0, x0, [x19]
0000000000142280	add	x8, x0, #0x18
0000000000142284	mov	x0, x19
0000000000142288	str	x8, [x0, #0x10]!
000000000014228c	add	x2, x21, #0x18
0000000000142290	add	x1, sp, #0x10
0000000000142294	mov	x3, x20
0000000000142298	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000014229c	str	x0, [x19, #0x8]
00000000001422a0	ldrsb	w8, [sp, #0x27]
00000000001422a4	tbz	w8, #0x1f, 0x1422b0
00000000001422a8	ldr	x0, [sp, #0x10]
00000000001422ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001422b0	ldr	x8, [sp, #0x28]
00000000001422b4	adrp	x9, 1336 ; 0x67a000
00000000001422b8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001422bc	ldr	x9, [x9]
00000000001422c0	cmp	x9, x8
00000000001422c4	b.ne	0x1422dc
00000000001422c8	ldp	x29, x30, [sp, #0x50]
00000000001422cc	ldp	x20, x19, [sp, #0x40]
00000000001422d0	ldp	x22, x21, [sp, #0x30]
00000000001422d4	add	sp, sp, #0x60
00000000001422d8	ret
00000000001422dc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001422e0	mov	x21, x0
00000000001422e4	str	x20, [x19, #0x8]
00000000001422e8	b	0x1422f0
00000000001422ec	mov	x21, x0
00000000001422f0	mov	x0, sp
00000000001422f4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000001422f8	ldrsb	w8, [sp, #0x27]
00000000001422fc	tbz	w8, #0x1f, 0x142308
0000000000142300	ldr	x0, [sp, #0x10]
0000000000142304	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000142308	mov	x0, x21
000000000014230c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `JPEGFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN16JPEGFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
0000000000142310	sub	sp, sp, #0x70
0000000000142314	stp	x22, x21, [sp, #0x40]
0000000000142318	stp	x20, x19, [sp, #0x50]
000000000014231c	stp	x29, x30, [sp, #0x60]
0000000000142320	add	x29, sp, #0x60
0000000000142324	mov	x22, x3
0000000000142328	mov	x19, x2
000000000014232c	mov	x20, x1
0000000000142330	mov	x21, x0
0000000000142334	mov	x0, sp
0000000000142338	bl	__ZN23ImageGeneratorInterfaceC2Ev
000000000014233c	adrp	x8, 1387 ; 0x6ad000
0000000000142340	add	x8, x8, #0x20
0000000000142344	add	x8, x8, #0x10
0000000000142348	str	x8, [sp]
000000000014234c	mov	x1, sp
0000000000142350	mov	x0, x21
0000000000142354	bl	__ZN17ImageFileExporter23ConfigureImageGeneratorER17ImageGeneratorMac
0000000000142358	ldr	d0, [x22, #0x18]
000000000014235c	fcmp	d0, #0.0
0000000000142360	b.ne	0x142368
0000000000142364	ldr	d0, [x21, #0x8]
0000000000142368	mov	x0, sp
000000000014236c	bl	__ZN23ImageGeneratorInterface18SetScaleMultiplierEd
0000000000142370	strb	wzr, [sp, #0x8]
0000000000142374	mov	x0, sp
0000000000142378	mov	x1, x20
000000000014237c	mov	x2, x19
0000000000142380	bl	__ZNK23ImageGeneratorInterface23GenerateJPEGFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE
0000000000142384	mov	x0, sp
0000000000142388	bl	__ZN23ImageGeneratorInterfaceD2Ev
000000000014238c	ldp	x29, x30, [sp, #0x60]
0000000000142390	ldp	x20, x19, [sp, #0x50]
0000000000142394	ldp	x22, x21, [sp, #0x40]
0000000000142398	add	sp, sp, #0x70
000000000014239c	ret
00000000001423a0	b	0x1423a4
00000000001423a4	mov	x19, x0
00000000001423a8	mov	x0, sp
00000000001423ac	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000001423b0	mov	x0, x19
00000000001423b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


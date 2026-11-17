# 类反汇编规范：`SVGFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SVGFileExporter::GetMimeTypes() const` | 59 | Complex |
| `SVGFileExporter::GetFileExtensions() const` | 59 | Complex |
| `SVGFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 36 | Complex |
| `SVGFileExporter::~SVGFileExporter()` | 1 | Trivial/Inline |
| `SVGFileExporter::~SVGFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SVGFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK15SVGFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000002c6224	sub	sp, sp, #0x60
00000000002c6228	stp	x22, x21, [sp, #0x30]
00000000002c622c	stp	x20, x19, [sp, #0x40]
00000000002c6230	stp	x29, x30, [sp, #0x50]
00000000002c6234	add	x29, sp, #0x50
00000000002c6238	mov	x19, x8
00000000002c623c	adrp	x8, 948 ; 0x67a000
00000000002c6240	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c6244	ldr	x8, [x8]
00000000002c6248	str	x8, [sp, #0x28]
00000000002c624c	adrp	x1, 850 ; 0x618000
00000000002c6250	add	x1, x1, #0x1e6 ; literal pool for: "image/svg+xml"
00000000002c6254	add	x21, sp, #0x10
00000000002c6258	add	x0, sp, #0x10
00000000002c625c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c6260	stp	xzr, xzr, [x19]
00000000002c6264	str	xzr, [x19, #0x10]
00000000002c6268	str	x19, [sp]
00000000002c626c	strb	wzr, [sp, #0x8]
00000000002c6270	mov	w0, #0x18
00000000002c6274	bl	0x5759bc ; symbol stub for: __Znwm
00000000002c6278	mov	x20, x0
00000000002c627c	stp	x0, x0, [x19]
00000000002c6280	add	x8, x0, #0x18
00000000002c6284	mov	x0, x19
00000000002c6288	str	x8, [x0, #0x10]!
00000000002c628c	add	x2, x21, #0x18
00000000002c6290	add	x1, sp, #0x10
00000000002c6294	mov	x3, x20
00000000002c6298	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000002c629c	str	x0, [x19, #0x8]
00000000002c62a0	ldrsb	w8, [sp, #0x27]
00000000002c62a4	tbz	w8, #0x1f, 0x2c62b0
00000000002c62a8	ldr	x0, [sp, #0x10]
00000000002c62ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c62b0	ldr	x8, [sp, #0x28]
00000000002c62b4	adrp	x9, 948 ; 0x67a000
00000000002c62b8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c62bc	ldr	x9, [x9]
00000000002c62c0	cmp	x9, x8
00000000002c62c4	b.ne	0x2c62dc
00000000002c62c8	ldp	x29, x30, [sp, #0x50]
00000000002c62cc	ldp	x20, x19, [sp, #0x40]
00000000002c62d0	ldp	x22, x21, [sp, #0x30]
00000000002c62d4	add	sp, sp, #0x60
00000000002c62d8	ret
00000000002c62dc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002c62e0	mov	x21, x0
00000000002c62e4	str	x20, [x19, #0x8]
00000000002c62e8	b	0x2c62f0
00000000002c62ec	mov	x21, x0
00000000002c62f0	mov	x0, sp
00000000002c62f4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002c62f8	ldrsb	w8, [sp, #0x27]
00000000002c62fc	tbz	w8, #0x1f, 0x2c6308
00000000002c6300	ldr	x0, [sp, #0x10]
00000000002c6304	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c6308	mov	x0, x21
00000000002c630c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK15SVGFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000002c6310	sub	sp, sp, #0x60
00000000002c6314	stp	x22, x21, [sp, #0x30]
00000000002c6318	stp	x20, x19, [sp, #0x40]
00000000002c631c	stp	x29, x30, [sp, #0x50]
00000000002c6320	add	x29, sp, #0x50
00000000002c6324	mov	x19, x8
00000000002c6328	adrp	x8, 948 ; 0x67a000
00000000002c632c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c6330	ldr	x8, [x8]
00000000002c6334	str	x8, [sp, #0x28]
00000000002c6338	adrp	x1, 850 ; 0x618000
00000000002c633c	add	x1, x1, #0x6c1 ; literal pool for: "svg"
00000000002c6340	add	x21, sp, #0x10
00000000002c6344	add	x0, sp, #0x10
00000000002c6348	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c634c	stp	xzr, xzr, [x19]
00000000002c6350	str	xzr, [x19, #0x10]
00000000002c6354	str	x19, [sp]
00000000002c6358	strb	wzr, [sp, #0x8]
00000000002c635c	mov	w0, #0x18
00000000002c6360	bl	0x5759bc ; symbol stub for: __Znwm
00000000002c6364	mov	x20, x0
00000000002c6368	stp	x0, x0, [x19]
00000000002c636c	add	x8, x0, #0x18
00000000002c6370	mov	x0, x19
00000000002c6374	str	x8, [x0, #0x10]!
00000000002c6378	add	x2, x21, #0x18
00000000002c637c	add	x1, sp, #0x10
00000000002c6380	mov	x3, x20
00000000002c6384	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000002c6388	str	x0, [x19, #0x8]
00000000002c638c	ldrsb	w8, [sp, #0x27]
00000000002c6390	tbz	w8, #0x1f, 0x2c639c
00000000002c6394	ldr	x0, [sp, #0x10]
00000000002c6398	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c639c	ldr	x8, [sp, #0x28]
00000000002c63a0	adrp	x9, 948 ; 0x67a000
00000000002c63a4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c63a8	ldr	x9, [x9]
00000000002c63ac	cmp	x9, x8
00000000002c63b0	b.ne	0x2c63c8
00000000002c63b4	ldp	x29, x30, [sp, #0x50]
00000000002c63b8	ldp	x20, x19, [sp, #0x40]
00000000002c63bc	ldp	x22, x21, [sp, #0x30]
00000000002c63c0	add	sp, sp, #0x60
00000000002c63c4	ret
00000000002c63c8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002c63cc	mov	x21, x0
00000000002c63d0	str	x20, [x19, #0x8]
00000000002c63d4	b	0x2c63dc
00000000002c63d8	mov	x21, x0
00000000002c63dc	mov	x0, sp
00000000002c63e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002c63e4	ldrsb	w8, [sp, #0x27]
00000000002c63e8	tbz	w8, #0x1f, 0x2c63f4
00000000002c63ec	ldr	x0, [sp, #0x10]
00000000002c63f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c63f4	mov	x0, x21
00000000002c63f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN15SVGFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000002c63fc	sub	sp, sp, #0x70
00000000002c6400	stp	x22, x21, [sp, #0x40]
00000000002c6404	stp	x20, x19, [sp, #0x50]
00000000002c6408	stp	x29, x30, [sp, #0x60]
00000000002c640c	add	x29, sp, #0x60
00000000002c6410	mov	x21, x3
00000000002c6414	mov	x19, x2
00000000002c6418	mov	x20, x1
00000000002c641c	mov	x22, x0
00000000002c6420	mov	x0, sp
00000000002c6424	bl	__ZN23ImageGeneratorInterfaceC2Ev
00000000002c6428	adrp	x8, 999 ; 0x6ad000
00000000002c642c	add	x8, x8, #0x20
00000000002c6430	add	x8, x8, #0x10
00000000002c6434	str	x8, [sp]
00000000002c6438	mov	x1, sp
00000000002c643c	mov	x0, x22
00000000002c6440	bl	__ZN17ImageFileExporter23ConfigureImageGeneratorER17ImageGeneratorMac
00000000002c6444	ldr	d0, [x21, #0x20]
00000000002c6448	str	d0, [sp, #0x18]
00000000002c644c	mov	x0, sp
00000000002c6450	mov	x1, x20
00000000002c6454	mov	x2, x19
00000000002c6458	bl	__ZNK23ImageGeneratorInterface22GenerateSVGFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE
00000000002c645c	mov	x0, sp
00000000002c6460	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000002c6464	ldp	x29, x30, [sp, #0x60]
00000000002c6468	ldp	x20, x19, [sp, #0x50]
00000000002c646c	ldp	x22, x21, [sp, #0x40]
00000000002c6470	add	sp, sp, #0x70
00000000002c6474	ret
00000000002c6478	mov	x19, x0
00000000002c647c	mov	x0, sp
00000000002c6480	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000002c6484	mov	x0, x19
00000000002c6488	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


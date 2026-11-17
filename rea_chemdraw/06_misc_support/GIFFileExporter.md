# 类反汇编规范：`GIFFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GIFFileExporter::GetMimeTypes() const` | 59 | Complex |
| `GIFFileExporter::GetFileExtensions() const` | 59 | Complex |
| `GIFFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 45 | Complex |
| `GIFFileExporter::~GIFFileExporter()` | 1 | Trivial/Inline |
| `GIFFileExporter::~GIFFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GIFFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK15GIFFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001d888c	sub	sp, sp, #0x60
00000000001d8890	stp	x22, x21, [sp, #0x30]
00000000001d8894	stp	x20, x19, [sp, #0x40]
00000000001d8898	stp	x29, x30, [sp, #0x50]
00000000001d889c	add	x29, sp, #0x50
00000000001d88a0	mov	x19, x8
00000000001d88a4	adrp	x8, 1186 ; 0x67a000
00000000001d88a8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001d88ac	ldr	x8, [x8]
00000000001d88b0	str	x8, [sp, #0x28]
00000000001d88b4	adrp	x1, 1088 ; 0x618000
00000000001d88b8	add	x1, x1, #0x4b4 ; literal pool for: "image/gif"
00000000001d88bc	add	x21, sp, #0x10
00000000001d88c0	add	x0, sp, #0x10
00000000001d88c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001d88c8	stp	xzr, xzr, [x19]
00000000001d88cc	str	xzr, [x19, #0x10]
00000000001d88d0	str	x19, [sp]
00000000001d88d4	strb	wzr, [sp, #0x8]
00000000001d88d8	mov	w0, #0x18
00000000001d88dc	bl	0x5759bc ; symbol stub for: __Znwm
00000000001d88e0	mov	x20, x0
00000000001d88e4	stp	x0, x0, [x19]
00000000001d88e8	add	x8, x0, #0x18
00000000001d88ec	mov	x0, x19
00000000001d88f0	str	x8, [x0, #0x10]!
00000000001d88f4	add	x2, x21, #0x18
00000000001d88f8	add	x1, sp, #0x10
00000000001d88fc	mov	x3, x20
00000000001d8900	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000001d8904	str	x0, [x19, #0x8]
00000000001d8908	ldrsb	w8, [sp, #0x27]
00000000001d890c	tbz	w8, #0x1f, 0x1d8918
00000000001d8910	ldr	x0, [sp, #0x10]
00000000001d8914	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8918	ldr	x8, [sp, #0x28]
00000000001d891c	adrp	x9, 1186 ; 0x67a000
00000000001d8920	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001d8924	ldr	x9, [x9]
00000000001d8928	cmp	x9, x8
00000000001d892c	b.ne	0x1d8944
00000000001d8930	ldp	x29, x30, [sp, #0x50]
00000000001d8934	ldp	x20, x19, [sp, #0x40]
00000000001d8938	ldp	x22, x21, [sp, #0x30]
00000000001d893c	add	sp, sp, #0x60
00000000001d8940	ret
00000000001d8944	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001d8948	mov	x21, x0
00000000001d894c	str	x20, [x19, #0x8]
00000000001d8950	b	0x1d8958
00000000001d8954	mov	x21, x0
00000000001d8958	mov	x0, sp
00000000001d895c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000001d8960	ldrsb	w8, [sp, #0x27]
00000000001d8964	tbz	w8, #0x1f, 0x1d8970
00000000001d8968	ldr	x0, [sp, #0x10]
00000000001d896c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8970	mov	x0, x21
00000000001d8974	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GIFFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK15GIFFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001d8978	sub	sp, sp, #0x60
00000000001d897c	stp	x22, x21, [sp, #0x30]
00000000001d8980	stp	x20, x19, [sp, #0x40]
00000000001d8984	stp	x29, x30, [sp, #0x50]
00000000001d8988	add	x29, sp, #0x50
00000000001d898c	mov	x19, x8
00000000001d8990	adrp	x8, 1186 ; 0x67a000
00000000001d8994	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001d8998	ldr	x8, [x8]
00000000001d899c	str	x8, [sp, #0x28]
00000000001d89a0	adrp	x1, 1088 ; 0x618000
00000000001d89a4	add	x1, x1, #0x712 ; literal pool for: "gif"
00000000001d89a8	add	x21, sp, #0x10
00000000001d89ac	add	x0, sp, #0x10
00000000001d89b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001d89b4	stp	xzr, xzr, [x19]
00000000001d89b8	str	xzr, [x19, #0x10]
00000000001d89bc	str	x19, [sp]
00000000001d89c0	strb	wzr, [sp, #0x8]
00000000001d89c4	mov	w0, #0x18
00000000001d89c8	bl	0x5759bc ; symbol stub for: __Znwm
00000000001d89cc	mov	x20, x0
00000000001d89d0	stp	x0, x0, [x19]
00000000001d89d4	add	x8, x0, #0x18
00000000001d89d8	mov	x0, x19
00000000001d89dc	str	x8, [x0, #0x10]!
00000000001d89e0	add	x2, x21, #0x18
00000000001d89e4	add	x1, sp, #0x10
00000000001d89e8	mov	x3, x20
00000000001d89ec	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000001d89f0	str	x0, [x19, #0x8]
00000000001d89f4	ldrsb	w8, [sp, #0x27]
00000000001d89f8	tbz	w8, #0x1f, 0x1d8a04
00000000001d89fc	ldr	x0, [sp, #0x10]
00000000001d8a00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8a04	ldr	x8, [sp, #0x28]
00000000001d8a08	adrp	x9, 1186 ; 0x67a000
00000000001d8a0c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001d8a10	ldr	x9, [x9]
00000000001d8a14	cmp	x9, x8
00000000001d8a18	b.ne	0x1d8a30
00000000001d8a1c	ldp	x29, x30, [sp, #0x50]
00000000001d8a20	ldp	x20, x19, [sp, #0x40]
00000000001d8a24	ldp	x22, x21, [sp, #0x30]
00000000001d8a28	add	sp, sp, #0x60
00000000001d8a2c	ret
00000000001d8a30	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001d8a34	mov	x21, x0
00000000001d8a38	str	x20, [x19, #0x8]
00000000001d8a3c	b	0x1d8a44
00000000001d8a40	mov	x21, x0
00000000001d8a44	mov	x0, sp
00000000001d8a48	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000001d8a4c	ldrsb	w8, [sp, #0x27]
00000000001d8a50	tbz	w8, #0x1f, 0x1d8a5c
00000000001d8a54	ldr	x0, [sp, #0x10]
00000000001d8a58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8a5c	mov	x0, x21
00000000001d8a60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GIFFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN15GIFFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
00000000001d8a64	sub	sp, sp, #0x70
00000000001d8a68	stp	x22, x21, [sp, #0x40]
00000000001d8a6c	stp	x20, x19, [sp, #0x50]
00000000001d8a70	stp	x29, x30, [sp, #0x60]
00000000001d8a74	add	x29, sp, #0x60
00000000001d8a78	mov	x21, x3
00000000001d8a7c	mov	x19, x2
00000000001d8a80	mov	x20, x1
00000000001d8a84	mov	x22, x0
00000000001d8a88	mov	x0, sp
00000000001d8a8c	bl	__ZN23ImageGeneratorInterfaceC2Ev
00000000001d8a90	adrp	x8, 1237 ; 0x6ad000
00000000001d8a94	add	x8, x8, #0x20
00000000001d8a98	add	x8, x8, #0x10
00000000001d8a9c	str	x8, [sp]
00000000001d8aa0	mov	x1, sp
00000000001d8aa4	mov	x0, x22
00000000001d8aa8	bl	__ZN17ImageFileExporter23ConfigureImageGeneratorER17ImageGeneratorMac
00000000001d8aac	ldr	d0, [x21, #0x18]
00000000001d8ab0	fcmp	d0, #0.0
00000000001d8ab4	b.ne	0x1d8abc
00000000001d8ab8	ldr	d0, [x22, #0x8]
00000000001d8abc	mov	x0, sp
00000000001d8ac0	bl	__ZN23ImageGeneratorInterface18SetScaleMultiplierEd
00000000001d8ac4	ldrb	w8, [x21, #0x28]
00000000001d8ac8	strb	w8, [sp, #0x8]
00000000001d8acc	ldrb	w8, [x21, #0x29]
00000000001d8ad0	strb	w8, [sp, #0x38]
00000000001d8ad4	mov	x0, sp
00000000001d8ad8	mov	x1, x20
00000000001d8adc	mov	x2, x19
00000000001d8ae0	bl	__ZNK23ImageGeneratorInterface22GenerateGIFFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE
00000000001d8ae4	mov	x0, sp
00000000001d8ae8	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000001d8aec	ldp	x29, x30, [sp, #0x60]
00000000001d8af0	ldp	x20, x19, [sp, #0x50]
00000000001d8af4	ldp	x22, x21, [sp, #0x40]
00000000001d8af8	add	sp, sp, #0x70
00000000001d8afc	ret
00000000001d8b00	b	0x1d8b04
00000000001d8b04	mov	x19, x0
00000000001d8b08	mov	x0, sp
00000000001d8b0c	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000001d8b10	mov	x0, x19
00000000001d8b14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


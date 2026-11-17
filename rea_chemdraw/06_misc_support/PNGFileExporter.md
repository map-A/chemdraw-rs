# 类反汇编规范：`PNGFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PNGFileExporter::GetMimeTypes() const` | 59 | Complex |
| `PNGFileExporter::GetFileExtensions() const` | 59 | Complex |
| `PNGFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 53 | Complex |
| `PNGFileExporter::~PNGFileExporter()` | 1 | Trivial/Inline |
| `PNGFileExporter::~PNGFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PNGFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK15PNGFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000004cfa74	sub	sp, sp, #0x60
00000000004cfa78	stp	x22, x21, [sp, #0x30]
00000000004cfa7c	stp	x20, x19, [sp, #0x40]
00000000004cfa80	stp	x29, x30, [sp, #0x50]
00000000004cfa84	add	x29, sp, #0x50
00000000004cfa88	mov	x19, x8
00000000004cfa8c	adrp	x8, 427 ; 0x67a000
00000000004cfa90	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004cfa94	ldr	x8, [x8]
00000000004cfa98	str	x8, [sp, #0x28]
00000000004cfa9c	adrp	x1, 329 ; 0x618000
00000000004cfaa0	add	x1, x1, #0x4de ; literal pool for: "image/x-png"
00000000004cfaa4	add	x21, sp, #0x10
00000000004cfaa8	add	x0, sp, #0x10
00000000004cfaac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004cfab0	stp	xzr, xzr, [x19]
00000000004cfab4	str	xzr, [x19, #0x10]
00000000004cfab8	str	x19, [sp]
00000000004cfabc	strb	wzr, [sp, #0x8]
00000000004cfac0	mov	w0, #0x18
00000000004cfac4	bl	0x5759bc ; symbol stub for: __Znwm
00000000004cfac8	mov	x20, x0
00000000004cfacc	stp	x0, x0, [x19]
00000000004cfad0	add	x8, x0, #0x18
00000000004cfad4	mov	x0, x19
00000000004cfad8	str	x8, [x0, #0x10]!
00000000004cfadc	add	x2, x21, #0x18
00000000004cfae0	add	x1, sp, #0x10
00000000004cfae4	mov	x3, x20
00000000004cfae8	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000004cfaec	str	x0, [x19, #0x8]
00000000004cfaf0	ldrsb	w8, [sp, #0x27]
00000000004cfaf4	tbz	w8, #0x1f, 0x4cfb00
00000000004cfaf8	ldr	x0, [sp, #0x10]
00000000004cfafc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cfb00	ldr	x8, [sp, #0x28]
00000000004cfb04	adrp	x9, 427 ; 0x67a000
00000000004cfb08	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004cfb0c	ldr	x9, [x9]
00000000004cfb10	cmp	x9, x8
00000000004cfb14	b.ne	0x4cfb2c
00000000004cfb18	ldp	x29, x30, [sp, #0x50]
00000000004cfb1c	ldp	x20, x19, [sp, #0x40]
00000000004cfb20	ldp	x22, x21, [sp, #0x30]
00000000004cfb24	add	sp, sp, #0x60
00000000004cfb28	ret
00000000004cfb2c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004cfb30	mov	x21, x0
00000000004cfb34	str	x20, [x19, #0x8]
00000000004cfb38	b	0x4cfb40
00000000004cfb3c	mov	x21, x0
00000000004cfb40	mov	x0, sp
00000000004cfb44	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004cfb48	ldrsb	w8, [sp, #0x27]
00000000004cfb4c	tbz	w8, #0x1f, 0x4cfb58
00000000004cfb50	ldr	x0, [sp, #0x10]
00000000004cfb54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cfb58	mov	x0, x21
00000000004cfb5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PNGFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK15PNGFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000004cfb60	sub	sp, sp, #0x60
00000000004cfb64	stp	x22, x21, [sp, #0x30]
00000000004cfb68	stp	x20, x19, [sp, #0x40]
00000000004cfb6c	stp	x29, x30, [sp, #0x50]
00000000004cfb70	add	x29, sp, #0x50
00000000004cfb74	mov	x19, x8
00000000004cfb78	adrp	x8, 427 ; 0x67a000
00000000004cfb7c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004cfb80	ldr	x8, [x8]
00000000004cfb84	str	x8, [sp, #0x28]
00000000004cfb88	adrp	x1, 329 ; 0x618000
00000000004cfb8c	add	x1, x1, #0x71a ; literal pool for: "png"
00000000004cfb90	add	x21, sp, #0x10
00000000004cfb94	add	x0, sp, #0x10
00000000004cfb98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004cfb9c	stp	xzr, xzr, [x19]
00000000004cfba0	str	xzr, [x19, #0x10]
00000000004cfba4	str	x19, [sp]
00000000004cfba8	strb	wzr, [sp, #0x8]
00000000004cfbac	mov	w0, #0x18
00000000004cfbb0	bl	0x5759bc ; symbol stub for: __Znwm
00000000004cfbb4	mov	x20, x0
00000000004cfbb8	stp	x0, x0, [x19]
00000000004cfbbc	add	x8, x0, #0x18
00000000004cfbc0	mov	x0, x19
00000000004cfbc4	str	x8, [x0, #0x10]!
00000000004cfbc8	add	x2, x21, #0x18
00000000004cfbcc	add	x1, sp, #0x10
00000000004cfbd0	mov	x3, x20
00000000004cfbd4	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000004cfbd8	str	x0, [x19, #0x8]
00000000004cfbdc	ldrsb	w8, [sp, #0x27]
00000000004cfbe0	tbz	w8, #0x1f, 0x4cfbec
00000000004cfbe4	ldr	x0, [sp, #0x10]
00000000004cfbe8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cfbec	ldr	x8, [sp, #0x28]
00000000004cfbf0	adrp	x9, 427 ; 0x67a000
00000000004cfbf4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004cfbf8	ldr	x9, [x9]
00000000004cfbfc	cmp	x9, x8
00000000004cfc00	b.ne	0x4cfc18
00000000004cfc04	ldp	x29, x30, [sp, #0x50]
00000000004cfc08	ldp	x20, x19, [sp, #0x40]
00000000004cfc0c	ldp	x22, x21, [sp, #0x30]
00000000004cfc10	add	sp, sp, #0x60
00000000004cfc14	ret
00000000004cfc18	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004cfc1c	mov	x21, x0
00000000004cfc20	str	x20, [x19, #0x8]
00000000004cfc24	b	0x4cfc2c
00000000004cfc28	mov	x21, x0
00000000004cfc2c	mov	x0, sp
00000000004cfc30	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004cfc34	ldrsb	w8, [sp, #0x27]
00000000004cfc38	tbz	w8, #0x1f, 0x4cfc44
00000000004cfc3c	ldr	x0, [sp, #0x10]
00000000004cfc40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cfc44	mov	x0, x21
00000000004cfc48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PNGFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN15PNGFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000004cfc4c	sub	sp, sp, #0x70
00000000004cfc50	stp	x22, x21, [sp, #0x40]
00000000004cfc54	stp	x20, x19, [sp, #0x50]
00000000004cfc58	stp	x29, x30, [sp, #0x60]
00000000004cfc5c	add	x29, sp, #0x60
00000000004cfc60	mov	x21, x3
00000000004cfc64	mov	x19, x2
00000000004cfc68	mov	x20, x1
00000000004cfc6c	mov	x22, x0
00000000004cfc70	mov	x0, sp
00000000004cfc74	bl	__ZN23ImageGeneratorInterfaceC2Ev
00000000004cfc78	adrp	x8, 478 ; 0x6ad000
00000000004cfc7c	add	x8, x8, #0x20
00000000004cfc80	add	x8, x8, #0x10
00000000004cfc84	str	x8, [sp]
00000000004cfc88	mov	x1, sp
00000000004cfc8c	mov	x0, x22
00000000004cfc90	bl	__ZN17ImageFileExporter23ConfigureImageGeneratorER17ImageGeneratorMac
00000000004cfc94	ldr	d1, [x21, #0x18]
00000000004cfc98	mov	x8, #0x4052000000000000
00000000004cfc9c	fmov	d0, x8
00000000004cfca0	fcmp	d1, d0
00000000004cfca4	b.mi	0x4cfcc0
00000000004cfca8	adrp	x8, 185 ; 0x588000
00000000004cfcac	ldr	d2, [x8, #0x3b8]
00000000004cfcb0	fcmp	d1, d2
00000000004cfcb4	fmov	d0, d1
00000000004cfcb8	b.le	0x4cfcc0
00000000004cfcbc	fmov	d0, d2
00000000004cfcc0	mov	x8, #0x4052000000000000
00000000004cfcc4	fmov	d1, x8
00000000004cfcc8	fdiv	d0, d0, d1
00000000004cfccc	mov	x0, sp
00000000004cfcd0	bl	__ZN23ImageGeneratorInterface18SetScaleMultiplierEd
00000000004cfcd4	ldrb	w8, [x21, #0x28]
00000000004cfcd8	strb	w8, [sp, #0x8]
00000000004cfcdc	mov	x0, sp
00000000004cfce0	mov	x1, x20
00000000004cfce4	mov	x2, x19
00000000004cfce8	bl	__ZNK23ImageGeneratorInterface22GeneratePNGFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE
00000000004cfcec	mov	x0, sp
00000000004cfcf0	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000004cfcf4	ldp	x29, x30, [sp, #0x60]
00000000004cfcf8	ldp	x20, x19, [sp, #0x50]
00000000004cfcfc	ldp	x22, x21, [sp, #0x40]
00000000004cfd00	add	sp, sp, #0x70
00000000004cfd04	ret
00000000004cfd08	b	0x4cfd0c
00000000004cfd0c	mov	x19, x0
00000000004cfd10	mov	x0, sp
00000000004cfd14	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000004cfd18	mov	x0, x19
00000000004cfd1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


# 类反汇编规范：`BMPFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BMPFileExporter::SetScaleFactor(double)` | 2 | Trivial/Inline |
| `BMPFileExporter::GetMimeTypes() const` | 59 | Complex |
| `BMPFileExporter::GetFileExtensions() const` | 59 | Complex |
| `BMPFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 37 | Complex |
| `BMPFileExporter::~BMPFileExporter()` | 1 | Trivial/Inline |
| `BMPFileExporter::~BMPFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BMPFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK15BMPFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000434738	sub	sp, sp, #0x60
000000000043473c	stp	x22, x21, [sp, #0x30]
0000000000434740	stp	x20, x19, [sp, #0x40]
0000000000434744	stp	x29, x30, [sp, #0x50]
0000000000434748	add	x29, sp, #0x50
000000000043474c	mov	x19, x8
0000000000434750	adrp	x8, 582 ; 0x67a000
0000000000434754	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000434758	ldr	x8, [x8]
000000000043475c	str	x8, [sp, #0x28]
0000000000434760	adrp	x1, 484 ; 0x618000
0000000000434764	add	x1, x1, #0x4be ; literal pool for: "image/bmp"
0000000000434768	add	x21, sp, #0x10
000000000043476c	add	x0, sp, #0x10
0000000000434770	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000434774	stp	xzr, xzr, [x19]
0000000000434778	str	xzr, [x19, #0x10]
000000000043477c	str	x19, [sp]
0000000000434780	strb	wzr, [sp, #0x8]
0000000000434784	mov	w0, #0x18
0000000000434788	bl	0x5759bc ; symbol stub for: __Znwm
000000000043478c	mov	x20, x0
0000000000434790	stp	x0, x0, [x19]
0000000000434794	add	x8, x0, #0x18
0000000000434798	mov	x0, x19
000000000043479c	str	x8, [x0, #0x10]!
00000000004347a0	add	x2, x21, #0x18
00000000004347a4	add	x1, sp, #0x10
00000000004347a8	mov	x3, x20
00000000004347ac	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000004347b0	str	x0, [x19, #0x8]
00000000004347b4	ldrsb	w8, [sp, #0x27]
00000000004347b8	tbz	w8, #0x1f, 0x4347c4
00000000004347bc	ldr	x0, [sp, #0x10]
00000000004347c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004347c4	ldr	x8, [sp, #0x28]
00000000004347c8	adrp	x9, 582 ; 0x67a000
00000000004347cc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004347d0	ldr	x9, [x9]
00000000004347d4	cmp	x9, x8
00000000004347d8	b.ne	0x4347f0
00000000004347dc	ldp	x29, x30, [sp, #0x50]
00000000004347e0	ldp	x20, x19, [sp, #0x40]
00000000004347e4	ldp	x22, x21, [sp, #0x30]
00000000004347e8	add	sp, sp, #0x60
00000000004347ec	ret
00000000004347f0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004347f4	mov	x21, x0
00000000004347f8	str	x20, [x19, #0x8]
00000000004347fc	b	0x434804
0000000000434800	mov	x21, x0
0000000000434804	mov	x0, sp
0000000000434808	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000043480c	ldrsb	w8, [sp, #0x27]
0000000000434810	tbz	w8, #0x1f, 0x43481c
0000000000434814	ldr	x0, [sp, #0x10]
0000000000434818	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043481c	mov	x0, x21
0000000000434820	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BMPFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK15BMPFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000434824	sub	sp, sp, #0x60
0000000000434828	stp	x22, x21, [sp, #0x30]
000000000043482c	stp	x20, x19, [sp, #0x40]
0000000000434830	stp	x29, x30, [sp, #0x50]
0000000000434834	add	x29, sp, #0x50
0000000000434838	mov	x19, x8
000000000043483c	adrp	x8, 582 ; 0x67a000
0000000000434840	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000434844	ldr	x8, [x8]
0000000000434848	str	x8, [sp, #0x28]
000000000043484c	adrp	x1, 484 ; 0x618000
0000000000434850	add	x1, x1, #0x716 ; literal pool for: "bmp"
0000000000434854	add	x21, sp, #0x10
0000000000434858	add	x0, sp, #0x10
000000000043485c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000434860	stp	xzr, xzr, [x19]
0000000000434864	str	xzr, [x19, #0x10]
0000000000434868	str	x19, [sp]
000000000043486c	strb	wzr, [sp, #0x8]
0000000000434870	mov	w0, #0x18
0000000000434874	bl	0x5759bc ; symbol stub for: __Znwm
0000000000434878	mov	x20, x0
000000000043487c	stp	x0, x0, [x19]
0000000000434880	add	x8, x0, #0x18
0000000000434884	mov	x0, x19
0000000000434888	str	x8, [x0, #0x10]!
000000000043488c	add	x2, x21, #0x18
0000000000434890	add	x1, sp, #0x10
0000000000434894	mov	x3, x20
0000000000434898	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000043489c	str	x0, [x19, #0x8]
00000000004348a0	ldrsb	w8, [sp, #0x27]
00000000004348a4	tbz	w8, #0x1f, 0x4348b0
00000000004348a8	ldr	x0, [sp, #0x10]
00000000004348ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004348b0	ldr	x8, [sp, #0x28]
00000000004348b4	adrp	x9, 582 ; 0x67a000
00000000004348b8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004348bc	ldr	x9, [x9]
00000000004348c0	cmp	x9, x8
00000000004348c4	b.ne	0x4348dc
00000000004348c8	ldp	x29, x30, [sp, #0x50]
00000000004348cc	ldp	x20, x19, [sp, #0x40]
00000000004348d0	ldp	x22, x21, [sp, #0x30]
00000000004348d4	add	sp, sp, #0x60
00000000004348d8	ret
00000000004348dc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004348e0	mov	x21, x0
00000000004348e4	str	x20, [x19, #0x8]
00000000004348e8	b	0x4348f0
00000000004348ec	mov	x21, x0
00000000004348f0	mov	x0, sp
00000000004348f4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004348f8	ldrsb	w8, [sp, #0x27]
00000000004348fc	tbz	w8, #0x1f, 0x434908
0000000000434900	ldr	x0, [sp, #0x10]
0000000000434904	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000434908	mov	x0, x21
000000000043490c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BMPFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN15BMPFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000434910	sub	sp, sp, #0x70
0000000000434914	stp	x22, x21, [sp, #0x40]
0000000000434918	stp	x20, x19, [sp, #0x50]
000000000043491c	stp	x29, x30, [sp, #0x60]
0000000000434920	add	x29, sp, #0x60
0000000000434924	mov	x19, x2
0000000000434928	mov	x20, x1
000000000043492c	mov	x21, x0
0000000000434930	mov	x0, sp
0000000000434934	bl	__ZN23ImageGeneratorInterfaceC2Ev
0000000000434938	adrp	x8, 633 ; 0x6ad000
000000000043493c	add	x8, x8, #0x20
0000000000434940	add	x8, x8, #0x10
0000000000434944	str	x8, [sp]
0000000000434948	mov	x1, sp
000000000043494c	mov	x0, x21
0000000000434950	bl	__ZN17ImageFileExporter23ConfigureImageGeneratorER17ImageGeneratorMac
0000000000434954	ldr	d0, [x21, #0x10]
0000000000434958	mov	x0, sp
000000000043495c	bl	__ZN23ImageGeneratorInterface18SetScaleMultiplierEd
0000000000434960	strb	wzr, [sp, #0x8]
0000000000434964	mov	x0, sp
0000000000434968	mov	x1, x20
000000000043496c	mov	x2, x19
0000000000434970	bl	__ZNK23ImageGeneratorInterface22GenerateBMPFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE
0000000000434974	mov	x0, sp
0000000000434978	bl	__ZN23ImageGeneratorInterfaceD2Ev
000000000043497c	ldp	x29, x30, [sp, #0x60]
0000000000434980	ldp	x20, x19, [sp, #0x50]
0000000000434984	ldp	x22, x21, [sp, #0x40]
0000000000434988	add	sp, sp, #0x70
000000000043498c	ret
0000000000434990	mov	x19, x0
0000000000434994	mov	x0, sp
0000000000434998	bl	__ZN23ImageGeneratorInterfaceD2Ev
000000000043499c	mov	x0, x19
00000000004349a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


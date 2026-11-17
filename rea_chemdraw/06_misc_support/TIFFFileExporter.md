# 类反汇编规范：`TIFFFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TIFFFileExporter::GetMimeTypes() const` | 59 | Complex |
| `TIFFFileExporter::GetFileExtensions() const` | 59 | Complex |
| `TIFFFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 40 | Complex |
| `TIFFFileExporter::~TIFFFileExporter()` | 1 | Trivial/Inline |
| `TIFFFileExporter::~TIFFFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TIFFFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK16TIFFFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000003171a8	sub	sp, sp, #0x60
00000000003171ac	stp	x22, x21, [sp, #0x30]
00000000003171b0	stp	x20, x19, [sp, #0x40]
00000000003171b4	stp	x29, x30, [sp, #0x50]
00000000003171b8	add	x29, sp, #0x50
00000000003171bc	mov	x19, x8
00000000003171c0	adrp	x8, 867 ; 0x67a000
00000000003171c4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003171c8	ldr	x8, [x8]
00000000003171cc	str	x8, [sp, #0x28]
00000000003171d0	adrp	x1, 769 ; 0x618000
00000000003171d4	add	x1, x1, #0x4c8 ; literal pool for: "image/tiff"
00000000003171d8	add	x21, sp, #0x10
00000000003171dc	add	x0, sp, #0x10
00000000003171e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003171e4	stp	xzr, xzr, [x19]
00000000003171e8	str	xzr, [x19, #0x10]
00000000003171ec	str	x19, [sp]
00000000003171f0	strb	wzr, [sp, #0x8]
00000000003171f4	mov	w0, #0x18
00000000003171f8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003171fc	mov	x20, x0
0000000000317200	stp	x0, x0, [x19]
0000000000317204	add	x8, x0, #0x18
0000000000317208	mov	x0, x19
000000000031720c	str	x8, [x0, #0x10]!
0000000000317210	add	x2, x21, #0x18
0000000000317214	add	x1, sp, #0x10
0000000000317218	mov	x3, x20
000000000031721c	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000317220	str	x0, [x19, #0x8]
0000000000317224	ldrsb	w8, [sp, #0x27]
0000000000317228	tbz	w8, #0x1f, 0x317234
000000000031722c	ldr	x0, [sp, #0x10]
0000000000317230	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000317234	ldr	x8, [sp, #0x28]
0000000000317238	adrp	x9, 867 ; 0x67a000
000000000031723c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000317240	ldr	x9, [x9]
0000000000317244	cmp	x9, x8
0000000000317248	b.ne	0x317260
000000000031724c	ldp	x29, x30, [sp, #0x50]
0000000000317250	ldp	x20, x19, [sp, #0x40]
0000000000317254	ldp	x22, x21, [sp, #0x30]
0000000000317258	add	sp, sp, #0x60
000000000031725c	ret
0000000000317260	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000317264	mov	x21, x0
0000000000317268	str	x20, [x19, #0x8]
000000000031726c	b	0x317274
0000000000317270	mov	x21, x0
0000000000317274	mov	x0, sp
0000000000317278	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000031727c	ldrsb	w8, [sp, #0x27]
0000000000317280	tbz	w8, #0x1f, 0x31728c
0000000000317284	ldr	x0, [sp, #0x10]
0000000000317288	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031728c	mov	x0, x21
0000000000317290	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TIFFFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK16TIFFFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000317294	sub	sp, sp, #0x60
0000000000317298	stp	x22, x21, [sp, #0x30]
000000000031729c	stp	x20, x19, [sp, #0x40]
00000000003172a0	stp	x29, x30, [sp, #0x50]
00000000003172a4	add	x29, sp, #0x50
00000000003172a8	mov	x19, x8
00000000003172ac	adrp	x8, 867 ; 0x67a000
00000000003172b0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003172b4	ldr	x8, [x8]
00000000003172b8	str	x8, [sp, #0x28]
00000000003172bc	adrp	x1, 769 ; 0x618000
00000000003172c0	add	x1, x1, #0x71e ; literal pool for: "tif"
00000000003172c4	add	x21, sp, #0x10
00000000003172c8	add	x0, sp, #0x10
00000000003172cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003172d0	stp	xzr, xzr, [x19]
00000000003172d4	str	xzr, [x19, #0x10]
00000000003172d8	str	x19, [sp]
00000000003172dc	strb	wzr, [sp, #0x8]
00000000003172e0	mov	w0, #0x18
00000000003172e4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003172e8	mov	x20, x0
00000000003172ec	stp	x0, x0, [x19]
00000000003172f0	add	x8, x0, #0x18
00000000003172f4	mov	x0, x19
00000000003172f8	str	x8, [x0, #0x10]!
00000000003172fc	add	x2, x21, #0x18
0000000000317300	add	x1, sp, #0x10
0000000000317304	mov	x3, x20
0000000000317308	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000031730c	str	x0, [x19, #0x8]
0000000000317310	ldrsb	w8, [sp, #0x27]
0000000000317314	tbz	w8, #0x1f, 0x317320
0000000000317318	ldr	x0, [sp, #0x10]
000000000031731c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000317320	ldr	x8, [sp, #0x28]
0000000000317324	adrp	x9, 867 ; 0x67a000
0000000000317328	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000031732c	ldr	x9, [x9]
0000000000317330	cmp	x9, x8
0000000000317334	b.ne	0x31734c
0000000000317338	ldp	x29, x30, [sp, #0x50]
000000000031733c	ldp	x20, x19, [sp, #0x40]
0000000000317340	ldp	x22, x21, [sp, #0x30]
0000000000317344	add	sp, sp, #0x60
0000000000317348	ret
000000000031734c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000317350	mov	x21, x0
0000000000317354	str	x20, [x19, #0x8]
0000000000317358	b	0x317360
000000000031735c	mov	x21, x0
0000000000317360	mov	x0, sp
0000000000317364	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000317368	ldrsb	w8, [sp, #0x27]
000000000031736c	tbz	w8, #0x1f, 0x317378
0000000000317370	ldr	x0, [sp, #0x10]
0000000000317374	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000317378	mov	x0, x21
000000000031737c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TIFFFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN16TIFFFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000317380	sub	sp, sp, #0x70
0000000000317384	stp	x22, x21, [sp, #0x40]
0000000000317388	stp	x20, x19, [sp, #0x50]
000000000031738c	stp	x29, x30, [sp, #0x60]
0000000000317390	add	x29, sp, #0x60
0000000000317394	mov	x21, x3
0000000000317398	mov	x19, x2
000000000031739c	mov	x20, x1
00000000003173a0	mov	x22, x0
00000000003173a4	mov	x0, sp
00000000003173a8	bl	__ZN23ImageGeneratorInterfaceC2Ev
00000000003173ac	adrp	x8, 918 ; 0x6ad000
00000000003173b0	add	x8, x8, #0x20
00000000003173b4	add	x8, x8, #0x10
00000000003173b8	str	x8, [sp]
00000000003173bc	mov	x1, sp
00000000003173c0	mov	x0, x22
00000000003173c4	bl	__ZN17ImageFileExporter23ConfigureImageGeneratorER17ImageGeneratorMac
00000000003173c8	ldr	w8, [x21, #0x2c]
00000000003173cc	str	w8, [sp, #0x28]
00000000003173d0	ldr	d0, [x21, #0x18]
00000000003173d4	mov	x0, sp
00000000003173d8	bl	__ZN23ImageGeneratorInterface18SetScaleMultiplierEd
00000000003173dc	strb	wzr, [sp, #0x8]
00000000003173e0	mov	x0, sp
00000000003173e4	mov	x1, x20
00000000003173e8	mov	x2, x19
00000000003173ec	bl	__ZNK23ImageGeneratorInterface23GenerateTIFFFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE
00000000003173f0	mov	x0, sp
00000000003173f4	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000003173f8	ldp	x29, x30, [sp, #0x60]
00000000003173fc	ldp	x20, x19, [sp, #0x50]
0000000000317400	ldp	x22, x21, [sp, #0x40]
0000000000317404	add	sp, sp, #0x70
0000000000317408	ret
000000000031740c	mov	x19, x0
0000000000317410	mov	x0, sp
0000000000317414	bl	__ZN23ImageGeneratorInterfaceD2Ev
0000000000317418	mov	x0, x19
000000000031741c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


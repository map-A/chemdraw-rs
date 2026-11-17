# 类反汇编规范：`InChIFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `InChIFileExporter::GetMimeTypes() const` | 59 | Complex |
| `InChIFileExporter::GetFileExtensions() const` | 59 | Complex |
| `InChIFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 359 | Complex |
| `InChIFileExporter::GetFromCDXObject(CDXObject const&)` | 2 | Trivial/Inline |
| `InChIFileExporter::~InChIFileExporter()` | 1 | Trivial/Inline |
| `InChIFileExporter::~InChIFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `InChIFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN17InChIFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：359 行

```asm
00000000004434a8	stp	x28, x27, [sp, #-0x60]!
00000000004434ac	stp	x26, x25, [sp, #0x10]
00000000004434b0	stp	x24, x23, [sp, #0x20]
00000000004434b4	stp	x22, x21, [sp, #0x30]
00000000004434b8	stp	x20, x19, [sp, #0x40]
00000000004434bc	stp	x29, x30, [sp, #0x50]
00000000004434c0	add	x29, sp, #0x50
00000000004434c4	sub	sp, sp, #0x3b0
00000000004434c8	mov	x19, x2
00000000004434cc	mov	x21, x1
00000000004434d0	mov	x20, x0
00000000004434d4	add	x0, sp, #0x20
00000000004434d8	bl	__ZN24LocatableServiceRebinderI19AlertDisplayService25AlertDisplayServiceSilentEC2Ev
00000000004434dc	mov	w0, #0x2d
00000000004434e0	bl	__Z18IsFeatureAvailable7Feature
00000000004434e4	tbz	w0, #0x0, 0x44390c
00000000004434e8	stp	x19, x20, [sp, #0x8]
00000000004434ec	mov	x0, x21
00000000004434f0	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
00000000004434f4	ldr	x22, [x21, #0x68]
00000000004434f8	add	x0, sp, #0x40
00000000004434fc	mov	x1, x22
0000000000443500	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000443504	ldr	x27, [x22], #0x8
0000000000443508	cmp	x27, x22
000000000044350c	b.eq	0x4435e8
0000000000443510	adrp	x23, 592 ; 0x693000
0000000000443514	add	x23, x23, #0x818
0000000000443518	adrp	x24, 594 ; 0x695000
000000000044351c	add	x24, x24, #0xa68
0000000000443520	ldr	x0, [x27, #0x20]
0000000000443524	cbz	x0, 0x4435b0
0000000000443528	mov	x1, x23
000000000044352c	mov	x2, x24
0000000000443530	mov	x3, #0x0
0000000000443534	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000443538	cbz	x0, 0x4435b0
000000000044353c	mov	x25, x0
0000000000443540	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000443544	ldp	x28, x19, [x0]
0000000000443548	cmp	x28, x19
000000000044354c	b.eq	0x4435b0
0000000000443550	ldr	x20, [x28]
0000000000443554	ldp	x8, x9, [x20, #0xf0]
0000000000443558	cmp	x9, x25
000000000044355c	csel	x10, x8, xzr, eq
0000000000443560	cmp	x8, x25
0000000000443564	csel	x26, x9, x10, eq
0000000000443568	mov	x0, x26
000000000044356c	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
0000000000443570	cbz	w0, 0x4435a8
0000000000443574	mov	x0, x26
0000000000443578	bl	__ZNK6CDAtom24ShouldShowUnlinkedBranchEv
000000000044357c	tbnz	w0, #0x0, 0x4435a8
0000000000443580	stur	x20, [x29, #-0x78]
0000000000443584	add	x0, sp, #0x40
0000000000443588	sub	x1, x29, #0x78
000000000044358c	sub	x2, x29, #0x78
0000000000443590	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000443594	stur	x26, [x29, #-0x78]
0000000000443598	add	x0, sp, #0x40
000000000044359c	sub	x1, x29, #0x78
00000000004435a0	sub	x2, x29, #0x78
00000000004435a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004435a8	add	x28, x28, #0x8
00000000004435ac	b	0x443548
00000000004435b0	ldr	x9, [x27, #0x8]
00000000004435b4	cbz	x9, 0x4435c8
00000000004435b8	mov	x8, x9
00000000004435bc	ldr	x9, [x9]
00000000004435c0	cbnz	x9, 0x4435b8
00000000004435c4	b	0x4435dc
00000000004435c8	ldr	x8, [x27, #0x10]
00000000004435cc	ldr	x9, [x8]
00000000004435d0	cmp	x9, x27
00000000004435d4	mov	x27, x8
00000000004435d8	b.ne	0x4435c8
00000000004435dc	mov	x27, x8
00000000004435e0	cmp	x8, x22
00000000004435e4	b.ne	0x443520
00000000004435e8	ldr	x1, [x21, #0x10]
00000000004435ec	add	x0, sp, #0x130
00000000004435f0	add	x2, sp, #0x40
00000000004435f4	mov	w3, #0x0
00000000004435f8	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000004435fc	ldr	x1, [sp, #0x48]
0000000000443600	add	x0, sp, #0x40
0000000000443604	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000443608	bl	__ZN15DocumentFactory16GetSharedFactoryEv
000000000044360c	mov	x22, x0
0000000000443610	mov	x0, x21
0000000000443614	bl	__ZNK11CdSelection11GetDocumentEv
0000000000443618	mov	x1, x0
000000000044361c	ldr	x8, [x22]
0000000000443620	ldr	x9, [x8, #0x10]
0000000000443624	add	x8, sp, #0x18
0000000000443628	mov	x0, x22
000000000044362c	mov	x2, #0x0
0000000000443630	blr	x9
0000000000443634	ldr	x0, [sp, #0x18]
0000000000443638	bl	__ZN12DocumentBase11GetMainPageEv
000000000044363c	mov	x21, x0
0000000000443640	add	x0, sp, #0x130
0000000000443644	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
0000000000443648	mov	x22, x0
000000000044364c	stp	xzr, xzr, [sp, #0x40]
0000000000443650	str	xzr, [sp, #0x50]
0000000000443654	adrp	x1, 465 ; 0x614000
0000000000443658	add	x1, x1, #0xcff ; literal pool for: ""
000000000044365c	sub	x0, x29, #0x78
0000000000443660	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000443664	add	x5, sp, #0x40
0000000000443668	sub	x7, x29, #0x78
000000000044366c	mov	x0, x21
0000000000443670	mov	x1, x22
0000000000443674	mov	w2, #0x1
0000000000443678	mov	w3, #0x1
000000000044367c	mov	x4, #0x0
0000000000443680	mov	x6, #0x0
0000000000443684	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
0000000000443688	ldursb	w8, [x29, #-0x61]
000000000044368c	tbz	w8, #0x1f, 0x443698
0000000000443690	ldur	x0, [x29, #-0x78]
0000000000443694	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000443698	mov	x8, #0x101
000000000044369c	movk	x8, #0x1, lsl #16
00000000004436a0	movk	x8, #0xa831, lsl #32
00000000004436a4	movk	x8, #0x1722, lsl #48
00000000004436a8	str	x8, [sp, #0x40]
00000000004436ac	strb	wzr, [sp, #0x48]
00000000004436b0	add	x8, sp, #0x40
00000000004436b4	add	x9, x8, #0x18
00000000004436b8	stp	x9, xzr, [sp, #0x50]
00000000004436bc	add	x9, x8, #0x30
00000000004436c0	stp	xzr, xzr, [sp, #0x70]
00000000004436c4	stp	xzr, x9, [sp, #0x60]
00000000004436c8	add	x9, x8, #0x50
00000000004436cc	stp	xzr, xzr, [sp, #0x90]
00000000004436d0	stp	xzr, x9, [sp, #0x80]
00000000004436d4	add	x9, x8, #0x68
00000000004436d8	stp	x9, xzr, [sp, #0xa0]
00000000004436dc	add	x9, x8, #0x80
00000000004436e0	stp	xzr, xzr, [sp, #0xc0]
00000000004436e4	stp	xzr, x9, [sp, #0xb0]
00000000004436e8	add	x9, x8, #0x98
00000000004436ec	stp	x9, xzr, [sp, #0xd0]
00000000004436f0	stp	xzr, xzr, [sp, #0xe0]
00000000004436f4	add	x9, x8, #0xb8
00000000004436f8	stp	x9, xzr, [sp, #0xf0]
00000000004436fc	stp	xzr, xzr, [sp, #0x100]
0000000000443700	add	x8, x8, #0xd8
0000000000443704	stp	xzr, xzr, [sp, #0x118]
0000000000443708	str	x8, [sp, #0x110]
000000000044370c	strb	wzr, [sp, #0x128]
0000000000443710	add	x0, sp, #0x40
0000000000443714	mov	w1, #0x0
0000000000443718	bl	__ZN13LabelExpander26SetCreateResiduePropertiesEb
000000000044371c	ldr	x0, [sp, #0x18]
0000000000443720	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000443724	mov	x21, x0
0000000000443728	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
000000000044372c	ldr	x1, [x21, #0x68]
0000000000443730	add	x0, sp, #0x40
0000000000443734	bl	__ZN13LabelExpander12ExpandLabelsERK11CDObjectSetI8CDObjectE
0000000000443738	ldr	x0, [sp, #0x18]
000000000044373c	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000443740	mov	x21, x0
0000000000443744	ldr	x8, [x0]
0000000000443748	ldr	x8, [x8, #0xe8]
000000000044374c	blr	x8
0000000000443750	ldr	x19, [x21, #0x20]
0000000000443754	stp	xzr, xzr, [x29, #-0x70]
0000000000443758	stur	xzr, [x29, #-0x78]
000000000044375c	ldr	x21, [x19], #0x8
0000000000443760	sub	x8, x29, #0x78
0000000000443764	stur	x8, [x29, #-0x60]
0000000000443768	cmp	x21, x19
000000000044376c	b.eq	0x443800
0000000000443770	mov	x1, x21
0000000000443774	ldr	x8, [x1, #0x20]!
0000000000443778	ldr	w8, [x8, #0xf0]
000000000044377c	cmp	w8, #0x10
0000000000443780	b.ne	0x44378c
0000000000443784	sub	x0, x29, #0x60
0000000000443788	bl	__ZNSt3__120back_insert_iteratorINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000044378c	ldr	x9, [x21, #0x8]
0000000000443790	cbz	x9, 0x4437a4
0000000000443794	mov	x8, x9
0000000000443798	ldr	x9, [x9]
000000000044379c	cbnz	x9, 0x443794
00000000004437a0	b	0x4437b8
00000000004437a4	ldr	x8, [x21, #0x10]
00000000004437a8	ldr	x9, [x8]
00000000004437ac	cmp	x9, x21
00000000004437b0	mov	x21, x8
00000000004437b4	b.ne	0x4437a4
00000000004437b8	mov	x21, x8
00000000004437bc	cmp	x8, x19
00000000004437c0	b.ne	0x443770
00000000004437c4	ldp	x21, x19, [x29, #-0x78]
00000000004437c8	cmp	x21, x19
00000000004437cc	b.eq	0x4437f0
00000000004437d0	ldr	x0, [x21]
00000000004437d4	ldr	x8, [x0]
00000000004437d8	ldr	x8, [x8, #0x270]
00000000004437dc	blr	x8
00000000004437e0	add	x21, x21, #0x8
00000000004437e4	cmp	x21, x19
00000000004437e8	b.ne	0x4437d0
00000000004437ec	ldur	x21, [x29, #-0x78]
00000000004437f0	cbz	x21, 0x443800
00000000004437f4	stur	x21, [x29, #-0x70]
00000000004437f8	mov	x0, x21
00000000004437fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000443800	add	x0, sp, #0x40
0000000000443804	bl	__ZN13LabelExpanderD2Ev
0000000000443808	adrp	x23, 572 ; 0x67f000
000000000044380c	add	x23, x23, #0x120
0000000000443810	add	x8, x23, #0x10
0000000000443814	str	x8, [sp, #0x130]
0000000000443818	add	x8, sp, #0x130
000000000044381c	add	x0, x8, #0x238
0000000000443820	ldr	x1, [sp, #0x370]
0000000000443824	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000443828	add	x0, sp, #0x130
000000000044382c	bl	__ZN11CdSelectionD2Ev
0000000000443830	ldr	x0, [sp, #0x18]
0000000000443834	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000443838	mov	x22, x0
000000000044383c	ldr	x21, [x0, #0x10]
0000000000443840	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000443844	ldr	x2, [x22, #0x68]
0000000000443848	add	x0, sp, #0x130
000000000044384c	mov	x1, x21
0000000000443850	mov	w3, #0x0
0000000000443854	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000443858	add	x0, sp, #0x130
000000000044385c	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
0000000000443860	mov	x1, x0
0000000000443864	ldr	x0, [sp, #0x10]
0000000000443868	ldr	x8, [x0]
000000000044386c	ldr	x9, [x8, #0x28]
0000000000443870	add	x19, sp, #0x40
0000000000443874	add	x8, sp, #0x40
0000000000443878	blr	x9
000000000044387c	ldrb	w8, [sp, #0x57]
0000000000443880	sxtb	w9, w8
0000000000443884	ldp	x10, x11, [sp, #0x40]
0000000000443888	cmp	w9, #0x0
000000000044388c	csel	x1, x10, x19, lt
; ... (truncated 109 instructions)
```

### `InChIFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK17InChIFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000004432d0	sub	sp, sp, #0x60
00000000004432d4	stp	x22, x21, [sp, #0x30]
00000000004432d8	stp	x20, x19, [sp, #0x40]
00000000004432dc	stp	x29, x30, [sp, #0x50]
00000000004432e0	add	x29, sp, #0x50
00000000004432e4	mov	x19, x8
00000000004432e8	adrp	x8, 567 ; 0x67a000
00000000004432ec	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004432f0	ldr	x8, [x8]
00000000004432f4	str	x8, [sp, #0x28]
00000000004432f8	adrp	x1, 469 ; 0x618000
00000000004432fc	add	x1, x1, #0x326 ; literal pool for: "chemical/x-inchi"
0000000000443300	add	x21, sp, #0x10
0000000000443304	add	x0, sp, #0x10
0000000000443308	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000044330c	stp	xzr, xzr, [x19]
0000000000443310	str	xzr, [x19, #0x10]
0000000000443314	str	x19, [sp]
0000000000443318	strb	wzr, [sp, #0x8]
000000000044331c	mov	w0, #0x18
0000000000443320	bl	0x5759bc ; symbol stub for: __Znwm
0000000000443324	mov	x20, x0
0000000000443328	stp	x0, x0, [x19]
000000000044332c	add	x8, x0, #0x18
0000000000443330	mov	x0, x19
0000000000443334	str	x8, [x0, #0x10]!
0000000000443338	add	x2, x21, #0x18
000000000044333c	add	x1, sp, #0x10
0000000000443340	mov	x3, x20
0000000000443344	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000443348	str	x0, [x19, #0x8]
000000000044334c	ldrsb	w8, [sp, #0x27]
0000000000443350	tbz	w8, #0x1f, 0x44335c
0000000000443354	ldr	x0, [sp, #0x10]
0000000000443358	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044335c	ldr	x8, [sp, #0x28]
0000000000443360	adrp	x9, 567 ; 0x67a000
0000000000443364	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000443368	ldr	x9, [x9]
000000000044336c	cmp	x9, x8
0000000000443370	b.ne	0x443388
0000000000443374	ldp	x29, x30, [sp, #0x50]
0000000000443378	ldp	x20, x19, [sp, #0x40]
000000000044337c	ldp	x22, x21, [sp, #0x30]
0000000000443380	add	sp, sp, #0x60
0000000000443384	ret
0000000000443388	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000044338c	mov	x21, x0
0000000000443390	str	x20, [x19, #0x8]
0000000000443394	b	0x44339c
0000000000443398	mov	x21, x0
000000000044339c	mov	x0, sp
00000000004433a0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004433a4	ldrsb	w8, [sp, #0x27]
00000000004433a8	tbz	w8, #0x1f, 0x4433b4
00000000004433ac	ldr	x0, [sp, #0x10]
00000000004433b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004433b4	mov	x0, x21
00000000004433b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `InChIFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK17InChIFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000004433bc	sub	sp, sp, #0x60
00000000004433c0	stp	x22, x21, [sp, #0x30]
00000000004433c4	stp	x20, x19, [sp, #0x40]
00000000004433c8	stp	x29, x30, [sp, #0x50]
00000000004433cc	add	x29, sp, #0x50
00000000004433d0	mov	x19, x8
00000000004433d4	adrp	x8, 567 ; 0x67a000
00000000004433d8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004433dc	ldr	x8, [x8]
00000000004433e0	str	x8, [sp, #0x28]
00000000004433e4	adrp	x1, 496 ; 0x633000
00000000004433e8	add	x1, x1, #0xb76 ; literal pool for: "inchi"
00000000004433ec	add	x21, sp, #0x10
00000000004433f0	add	x0, sp, #0x10
00000000004433f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004433f8	stp	xzr, xzr, [x19]
00000000004433fc	str	xzr, [x19, #0x10]
0000000000443400	str	x19, [sp]
0000000000443404	strb	wzr, [sp, #0x8]
0000000000443408	mov	w0, #0x18
000000000044340c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000443410	mov	x20, x0
0000000000443414	stp	x0, x0, [x19]
0000000000443418	add	x8, x0, #0x18
000000000044341c	mov	x0, x19
0000000000443420	str	x8, [x0, #0x10]!
0000000000443424	add	x2, x21, #0x18
0000000000443428	add	x1, sp, #0x10
000000000044342c	mov	x3, x20
0000000000443430	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000443434	str	x0, [x19, #0x8]
0000000000443438	ldrsb	w8, [sp, #0x27]
000000000044343c	tbz	w8, #0x1f, 0x443448
0000000000443440	ldr	x0, [sp, #0x10]
0000000000443444	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000443448	ldr	x8, [sp, #0x28]
000000000044344c	adrp	x9, 567 ; 0x67a000
0000000000443450	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000443454	ldr	x9, [x9]
0000000000443458	cmp	x9, x8
000000000044345c	b.ne	0x443474
0000000000443460	ldp	x29, x30, [sp, #0x50]
0000000000443464	ldp	x20, x19, [sp, #0x40]
0000000000443468	ldp	x22, x21, [sp, #0x30]
000000000044346c	add	sp, sp, #0x60
0000000000443470	ret
0000000000443474	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000443478	mov	x21, x0
000000000044347c	str	x20, [x19, #0x8]
0000000000443480	b	0x443488
0000000000443484	mov	x21, x0
0000000000443488	mov	x0, sp
000000000044348c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000443490	ldrsb	w8, [sp, #0x27]
0000000000443494	tbz	w8, #0x1f, 0x4434a0
0000000000443498	ldr	x0, [sp, #0x10]
000000000044349c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004434a0	mov	x0, x21
00000000004434a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


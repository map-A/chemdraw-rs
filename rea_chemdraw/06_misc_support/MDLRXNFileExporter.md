# 类反汇编规范：`MDLRXNFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLRXNFileExporter::MDLRXNFileExporter(MDLConnTabVersion)` | 8 | Medium |
| `MDLRXNFileExporter::MDLRXNFileExporter(MDLConnTabVersion)` | 8 | Medium |
| `MDLRXNFileExporter::GetMimeTypes() const` | 87 | Complex |
| `MDLRXNFileExporter::GetFileExtensions() const` | 59 | Complex |
| `MDLRXNFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 146 | Complex |
| `MDLRXNFileExporter::~MDLRXNFileExporter()` | 1 | Trivial/Inline |
| `MDLRXNFileExporter::~MDLRXNFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLRXNFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN18MDLRXNFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：146 行

```asm
00000000003544ec	sub	sp, sp, #0x1a0
00000000003544f0	stp	x24, x23, [sp, #0x160]
00000000003544f4	stp	x22, x21, [sp, #0x170]
00000000003544f8	stp	x20, x19, [sp, #0x180]
00000000003544fc	stp	x29, x30, [sp, #0x190]
0000000000354500	add	x29, sp, #0x190
0000000000354504	mov	x21, x3
0000000000354508	mov	x20, x2
000000000035450c	mov	x23, x1
0000000000354510	mov	x22, x0
0000000000354514	ldrb	w8, [x3, #0x34]
0000000000354518	cbz	w8, 0x35453c
000000000035451c	add	x8, sp, #0x20
0000000000354520	mov	x0, x23
0000000000354524	bl	__ZN15MDLFileExporter25ExpandLabelsToNewDocumentERK11CdSelection
0000000000354528	ldr	x19, [sp, #0x20]
000000000035452c	mov	x0, x19
0000000000354530	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000354534	mov	x23, x0
0000000000354538	b	0x354540
000000000035453c	mov	x19, #0x0
0000000000354540	mov	x0, x23
0000000000354544	bl	__ZNK11CdSelection17GetRxnInterpreterEv
0000000000354548	bl	__ZNK14RxnInterpreter11IsAReactionEv
000000000035454c	tbz	w0, #0x0, 0x354638
0000000000354550	mov	x0, x23
0000000000354554	bl	__ZNK11CdSelection17GetRxnInterpreterEv
0000000000354558	bl	__ZNK14RxnInterpreter21IsASingleStepReactionEv
000000000035455c	tbz	w0, #0x0, 0x354650
0000000000354560	sub	x0, x29, #0x38
0000000000354564	mov	x1, x23
0000000000354568	bl	__ZN26HydrogenBondFragmentMergerC1ERK11CdSelection
000000000035456c	mov	x0, x23
0000000000354570	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
0000000000354574	mov	x1, x0
0000000000354578	ldr	w2, [x21, #0x30]
000000000035457c	add	x0, sp, #0x20
0000000000354580	mov	w3, #0x0
0000000000354584	bl	0x5734c0 ; symbol stub for: __ZN10MDLRxnFileC1EPK9CDXObject15MDLWriteESCModeNS_19ArrowFragmentPolicyE
0000000000354588	add	x0, sp, #0x20
000000000035458c	bl	0x5749d8 ; symbol stub for: __ZNK10MDLRxnFile12numReactantsEv
0000000000354590	cbnz	w0, 0x3545a0
0000000000354594	add	x0, sp, #0x20
0000000000354598	bl	0x5749cc ; symbol stub for: __ZNK10MDLRxnFile11numProductsEv
000000000035459c	cbz	w0, 0x354680
00000000003545a0	ldr	w1, [x22, #0x8]
00000000003545a4	add	x0, sp, #0x20
00000000003545a8	bl	0x5734a8 ; symbol stub for: __ZN10MDLRxnFile10SetVersionE17MDLConnTabVersion
00000000003545ac	add	x0, sp, #0x20
00000000003545b0	mov	x1, x21
00000000003545b4	bl	0x5734b4 ; symbol stub for: __ZN10MDLRxnFile7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003545b8	add	x21, sp, #0x8
00000000003545bc	add	x8, sp, #0x8
00000000003545c0	add	x0, sp, #0x20
00000000003545c4	mov	w1, #0x1
00000000003545c8	bl	0x5749e4 ; symbol stub for: __ZNK10MDLRxnFile3strEb
00000000003545cc	ldrb	w8, [sp, #0x1f]
00000000003545d0	sxtb	w9, w8
00000000003545d4	ldp	x10, x11, [sp, #0x8]
00000000003545d8	cmp	w9, #0x0
00000000003545dc	csel	x1, x10, x21, lt
00000000003545e0	csel	x2, x11, x8, lt
00000000003545e4	mov	x0, x20
00000000003545e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003545ec	ldrsb	w8, [sp, #0x1f]
00000000003545f0	tbz	w8, #0x1f, 0x3545fc
00000000003545f4	ldr	x0, [sp, #0x8]
00000000003545f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003545fc	add	x0, sp, #0x20
0000000000354600	bl	__ZN10MDLRxnFileD2Ev
0000000000354604	sub	x0, x29, #0x38
0000000000354608	bl	__ZN26HydrogenBondFragmentMergerD1Ev
000000000035460c	cbz	x19, 0x354620
0000000000354610	ldr	x8, [x19]
0000000000354614	ldr	x8, [x8, #0x8]
0000000000354618	mov	x0, x19
000000000035461c	blr	x8
0000000000354620	ldp	x29, x30, [sp, #0x190]
0000000000354624	ldp	x20, x19, [sp, #0x180]
0000000000354628	ldp	x22, x21, [sp, #0x170]
000000000035462c	ldp	x24, x23, [sp, #0x160]
0000000000354630	add	sp, sp, #0x1a0
0000000000354634	ret
0000000000354638	mov	w0, #0x28
000000000035463c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000354640	mov	x21, x0
0000000000354644	mov	w1, #0x231
0000000000354648	bl	__ZN14OSErrExceptionC1Es
000000000035464c	b	0x354664
0000000000354650	mov	w0, #0x28
0000000000354654	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000354658	mov	x21, x0
000000000035465c	mov	w1, #0x235
0000000000354660	bl	__ZN14OSErrExceptionC1Es
0000000000354664	adrp	x1, 807 ; 0x67b000
0000000000354668	add	x1, x1, #0x480
000000000035466c	adrp	x2, -847 ; 0x5000
0000000000354670	add	x2, x2, #0x68c
0000000000354674	mov	x0, x21
0000000000354678	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000035467c	b	0x3546ac
0000000000354680	mov	w0, #0x28
0000000000354684	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000354688	mov	x21, x0
000000000035468c	mov	w1, #0x231
0000000000354690	bl	__ZN14OSErrExceptionC1Es
0000000000354694	adrp	x1, 807 ; 0x67b000
0000000000354698	add	x1, x1, #0x480
000000000035469c	adrp	x2, -847 ; 0x5000
00000000003546a0	add	x2, x2, #0x68c
00000000003546a4	mov	x0, x21
00000000003546a8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003546ac	brk	#0x1
00000000003546b0	mov	x20, x0
00000000003546b4	mov	x0, x21
00000000003546b8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003546bc	b	0x354700
00000000003546c0	b	0x3546c4
00000000003546c4	mov	x20, x0
00000000003546c8	mov	x0, x21
00000000003546cc	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003546d0	b	0x354718
00000000003546d4	mov	x20, x0
00000000003546d8	ldrsb	w8, [sp, #0x1f]
00000000003546dc	tbz	w8, #0x1f, 0x354700
00000000003546e0	ldr	x0, [sp, #0x8]
00000000003546e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003546e8	b	0x354700
00000000003546ec	b	0x3546fc
00000000003546f0	b	0x354714
00000000003546f4	mov	x20, x0
00000000003546f8	b	0x354708
00000000003546fc	mov	x20, x0
0000000000354700	add	x0, sp, #0x20
0000000000354704	bl	__ZN10MDLRxnFileD2Ev
0000000000354708	sub	x0, x29, #0x38
000000000035470c	bl	__ZN26HydrogenBondFragmentMergerD1Ev
0000000000354710	b	0x354718
0000000000354714	mov	x20, x0
0000000000354718	cbz	x19, 0x35472c
000000000035471c	ldr	x8, [x19]
0000000000354720	ldr	x8, [x8, #0x8]
0000000000354724	mov	x0, x19
0000000000354728	blr	x8
000000000035472c	mov	x0, x20
0000000000354730	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLRXNFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK18MDLRXNFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
00000000003542a4	sub	sp, sp, #0x50
00000000003542a8	stp	x20, x19, [sp, #0x30]
00000000003542ac	stp	x29, x30, [sp, #0x40]
00000000003542b0	add	x29, sp, #0x40
00000000003542b4	mov	x19, x8
00000000003542b8	adrp	x8, 806 ; 0x67a000
00000000003542bc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003542c0	ldr	x8, [x8]
00000000003542c4	stur	x8, [x29, #-0x18]
00000000003542c8	ldr	w8, [x0, #0x8]
00000000003542cc	cmp	w8, #0x1
00000000003542d0	b.ne	0x354328
00000000003542d4	adrp	x1, 708 ; 0x618000
00000000003542d8	add	x1, x1, #0x27c ; literal pool for: "chemical/x-mdl-rxn"
00000000003542dc	add	x0, sp, #0x10
00000000003542e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003542e4	stp	xzr, xzr, [x19]
00000000003542e8	str	xzr, [x19, #0x10]
00000000003542ec	str	x19, [sp]
00000000003542f0	strb	wzr, [sp, #0x8]
00000000003542f4	mov	w0, #0x18
00000000003542f8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003542fc	mov	x20, x0
0000000000354300	stp	x0, x0, [x19]
0000000000354304	add	x8, x0, #0x18
0000000000354308	mov	x0, x19
000000000035430c	str	x8, [x0, #0x10]!
0000000000354310	add	x8, sp, #0x10
0000000000354314	add	x2, x8, #0x18
0000000000354318	add	x1, sp, #0x10
000000000035431c	mov	x3, x20
0000000000354320	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000354324	b	0x354378
0000000000354328	adrp	x1, 708 ; 0x618000
000000000035432c	add	x1, x1, #0x2a0 ; literal pool for: "chemical/x-mdl-rxn-v3000"
0000000000354330	add	x0, sp, #0x10
0000000000354334	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000354338	stp	xzr, xzr, [x19]
000000000035433c	str	xzr, [x19, #0x10]
0000000000354340	str	x19, [sp]
0000000000354344	strb	wzr, [sp, #0x8]
0000000000354348	mov	w0, #0x18
000000000035434c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000354350	mov	x20, x0
0000000000354354	stp	x0, x0, [x19]
0000000000354358	add	x8, x0, #0x18
000000000035435c	mov	x0, x19
0000000000354360	str	x8, [x0, #0x10]!
0000000000354364	add	x8, sp, #0x10
0000000000354368	add	x2, x8, #0x18
000000000035436c	add	x1, sp, #0x10
0000000000354370	mov	x3, x20
0000000000354374	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000354378	str	x0, [x19, #0x8]
000000000035437c	ldrsb	w8, [sp, #0x27]
0000000000354380	tbz	w8, #0x1f, 0x35438c
0000000000354384	ldr	x0, [sp, #0x10]
0000000000354388	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035438c	ldur	x8, [x29, #-0x18]
0000000000354390	adrp	x9, 806 ; 0x67a000
0000000000354394	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000354398	ldr	x9, [x9]
000000000035439c	cmp	x9, x8
00000000003543a0	b.ne	0x3543b4
00000000003543a4	ldp	x29, x30, [sp, #0x40]
00000000003543a8	ldp	x20, x19, [sp, #0x30]
00000000003543ac	add	sp, sp, #0x50
00000000003543b0	ret
00000000003543b4	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003543b8	b	0x3543c4
00000000003543bc	b	0x3543d4
00000000003543c0	b	0x3543f4
00000000003543c4	mov	x8, x20
00000000003543c8	mov	x20, x0
00000000003543cc	str	x8, [x19, #0x8]
00000000003543d0	b	0x3543d8
00000000003543d4	mov	x20, x0
00000000003543d8	mov	x0, sp
00000000003543dc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003543e0	ldrsb	w8, [sp, #0x27]
00000000003543e4	tbz	w8, #0x1f, 0x3543f8
00000000003543e8	ldr	x0, [sp, #0x10]
00000000003543ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003543f0	b	0x3543f8
00000000003543f4	mov	x20, x0
00000000003543f8	mov	x0, x20
00000000003543fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLRXNFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK18MDLRXNFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000354400	sub	sp, sp, #0x60
0000000000354404	stp	x22, x21, [sp, #0x30]
0000000000354408	stp	x20, x19, [sp, #0x40]
000000000035440c	stp	x29, x30, [sp, #0x50]
0000000000354410	add	x29, sp, #0x50
0000000000354414	mov	x19, x8
0000000000354418	adrp	x8, 806 ; 0x67a000
000000000035441c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000354420	ldr	x8, [x8]
0000000000354424	str	x8, [sp, #0x28]
0000000000354428	adrp	x1, 708 ; 0x618000
000000000035442c	add	x1, x1, #0x740 ; literal pool for: "rxn"
0000000000354430	add	x21, sp, #0x10
0000000000354434	add	x0, sp, #0x10
0000000000354438	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035443c	stp	xzr, xzr, [x19]
0000000000354440	str	xzr, [x19, #0x10]
0000000000354444	str	x19, [sp]
0000000000354448	strb	wzr, [sp, #0x8]
000000000035444c	mov	w0, #0x18
0000000000354450	bl	0x5759bc ; symbol stub for: __Znwm
0000000000354454	mov	x20, x0
0000000000354458	stp	x0, x0, [x19]
000000000035445c	add	x8, x0, #0x18
0000000000354460	mov	x0, x19
0000000000354464	str	x8, [x0, #0x10]!
0000000000354468	add	x2, x21, #0x18
000000000035446c	add	x1, sp, #0x10
0000000000354470	mov	x3, x20
0000000000354474	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000354478	str	x0, [x19, #0x8]
000000000035447c	ldrsb	w8, [sp, #0x27]
0000000000354480	tbz	w8, #0x1f, 0x35448c
0000000000354484	ldr	x0, [sp, #0x10]
0000000000354488	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035448c	ldr	x8, [sp, #0x28]
0000000000354490	adrp	x9, 806 ; 0x67a000
0000000000354494	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000354498	ldr	x9, [x9]
000000000035449c	cmp	x9, x8
00000000003544a0	b.ne	0x3544b8
00000000003544a4	ldp	x29, x30, [sp, #0x50]
00000000003544a8	ldp	x20, x19, [sp, #0x40]
00000000003544ac	ldp	x22, x21, [sp, #0x30]
00000000003544b0	add	sp, sp, #0x60
00000000003544b4	ret
00000000003544b8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003544bc	mov	x21, x0
00000000003544c0	str	x20, [x19, #0x8]
00000000003544c4	b	0x3544cc
00000000003544c8	mov	x21, x0
00000000003544cc	mov	x0, sp
00000000003544d0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003544d4	ldrsb	w8, [sp, #0x27]
00000000003544d8	tbz	w8, #0x1f, 0x3544e4
00000000003544dc	ldr	x0, [sp, #0x10]
00000000003544e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003544e4	mov	x0, x21
00000000003544e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLRXNFileExporter::MDLRXNFileExporter(MDLConnTabVersion)`

- **符号原名**：`__ZN18MDLRXNFileExporterC2E17MDLConnTabVersion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000354264	stp	x29, x30, [sp, #-0x10]!
0000000000354268	mov	x29, sp
000000000035426c	bl	__ZN15MDLFileExporterC2E17MDLConnTabVersion
0000000000354270	adrp	x8, 843 ; 0x69f000
0000000000354274	add	x8, x8, #0x6a8
0000000000354278	str	x8, [x0]
000000000035427c	ldp	x29, x30, [sp], #0x10
0000000000354280	ret
```

### `MDLRXNFileExporter::MDLRXNFileExporter(MDLConnTabVersion)`

- **符号原名**：`__ZN18MDLRXNFileExporterC1E17MDLConnTabVersion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000354284	stp	x29, x30, [sp, #-0x10]!
0000000000354288	mov	x29, sp
000000000035428c	bl	__ZN15MDLFileExporterC2E17MDLConnTabVersion
0000000000354290	adrp	x8, 843 ; 0x69f000
0000000000354294	add	x8, x8, #0x6a8
0000000000354298	str	x8, [x0]
000000000035429c	ldp	x29, x30, [sp], #0x10
00000000003542a0	ret
```


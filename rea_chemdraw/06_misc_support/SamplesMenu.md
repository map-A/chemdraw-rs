# 类反汇编规范：`SamplesMenu`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SamplesMenu::~SamplesMenu()` | 1 | Trivial/Inline |
| `SamplesMenu::~SamplesMenu()` | 1 | Trivial/Inline |
| `SamplesMenu::~SamplesMenu()` | 1 | Trivial/Inline |
| `SamplesMenu::Load(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 157 | Complex |
| `SamplesMenu::GetPossibleLocations() const` | 33 | Complex |
| `SamplesMenu::OpenSample(boost::shared_ptr<MacFileReference>&) const` | 44 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SamplesMenu::Load(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK11SamplesMenu4LoadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：157 行

```asm
0000000000317434	sub	sp, sp, #0x190
0000000000317438	stp	x28, x27, [sp, #0x130]
000000000031743c	stp	x26, x25, [sp, #0x140]
0000000000317440	stp	x24, x23, [sp, #0x150]
0000000000317444	stp	x22, x21, [sp, #0x160]
0000000000317448	stp	x20, x19, [sp, #0x170]
000000000031744c	stp	x29, x30, [sp, #0x180]
0000000000317450	add	x29, sp, #0x180
0000000000317454	mov	x22, x1
0000000000317458	mov	x23, x0
000000000031745c	mov	x21, x8
0000000000317460	bl	__Z15IsPluginVersionv
0000000000317464	tbnz	w0, #0x0, 0x317574
0000000000317468	ldr	x8, [x23]
000000000031746c	ldr	x9, [x8, #0x10]
0000000000317470	sub	x8, x29, #0x70
0000000000317474	mov	x0, x23
0000000000317478	blr	x9
000000000031747c	ldp	x25, x28, [x29, #-0x70]
0000000000317480	cmp	x25, x28
0000000000317484	b.eq	0x317564
0000000000317488	add	x8, sp, #0x38
000000000031748c	add	x20, x8, #0x8
0000000000317490	add	x8, sp, #0x48
0000000000317494	add	x24, x8, #0x8
0000000000317498	add	x8, sp, #0x58
000000000031749c	add	x19, x8, #0x48
00000000003174a0	adrp	x8, 892 ; 0x693000
00000000003174a4	add	x8, x8, #0x88
00000000003174a8	add	x27, x8, #0x10
00000000003174ac	add	x0, sp, #0x58
00000000003174b0	mov	x1, x25
00000000003174b4	bl	__ZN6CwFileC1ERKS_
00000000003174b8	add	x0, sp, #0x58
00000000003174bc	bl	__ZNK13FileInterface9TestExistEv
00000000003174c0	cbnz	w0, 0x317544
00000000003174c4	add	x8, sp, #0x38
00000000003174c8	add	x0, sp, #0x58
00000000003174cc	bl	__ZNK6CwFile12GetReferenceEv
00000000003174d0	ldr	x26, [sp, #0x38]
00000000003174d4	mov	x0, sp
00000000003174d8	mov	x1, x22
00000000003174dc	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003174e0	add	x8, sp, #0x20
00000000003174e4	mov	x0, sp
00000000003174e8	bl	0x5749fc ; symbol stub for: __ZNK10UTF8String16GetUnicodeStringEv
00000000003174ec	ldr	x8, [x26]
00000000003174f0	ldr	x9, [x8, #0x88]
00000000003174f4	add	x8, sp, #0x48
00000000003174f8	add	x1, sp, #0x20
00000000003174fc	mov	x0, x26
0000000000317500	blr	x9
0000000000317504	ldrsb	w8, [sp, #0x37]
0000000000317508	tbz	w8, #0x1f, 0x317514
000000000031750c	ldr	x0, [sp, #0x20]
0000000000317510	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000317514	mov	x0, sp
0000000000317518	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000031751c	mov	x0, x20
0000000000317520	bl	__ZN5boost6detail12shared_countD2Ev
0000000000317524	ldr	x8, [x23]
0000000000317528	ldr	x8, [x8, #0x18]
000000000031752c	add	x1, sp, #0x48
0000000000317530	mov	x0, x23
0000000000317534	blr	x8
0000000000317538	cbz	w0, 0x3175a4
000000000031753c	mov	x0, x24
0000000000317540	bl	__ZN5boost6detail12shared_countD2Ev
0000000000317544	str	x27, [sp, #0x58]
0000000000317548	mov	x0, x19
000000000031754c	bl	__ZN16MacFileReferenceD1Ev
0000000000317550	add	x0, sp, #0x58
0000000000317554	bl	__ZN13FileInterfaceD2Ev
0000000000317558	add	x25, x25, #0xb8
000000000031755c	cmp	x25, x28
0000000000317560	b.ne	0x3174ac
0000000000317564	sub	x8, x29, #0x70
0000000000317568	str	x8, [sp, #0x58]
000000000031756c	add	x0, sp, #0x58
0000000000317570	bl	__ZNSt3__16vectorI6CwFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000317574	mov	w0, #0x10
0000000000317578	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000031757c	mov	x19, x0
0000000000317580	adrp	x1, 789 ; 0x62c000
0000000000317584	add	x1, x1, #0x676 ; literal pool for: "Sample file does not exist"
0000000000317588	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000031758c	adrp	x1, 867 ; 0x67a000
0000000000317590	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000317594	adrp	x2, 867 ; 0x67a000
0000000000317598	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000031759c	mov	x0, x19
00000000003175a0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003175a4	add	x1, sp, #0x48
00000000003175a8	mov	x0, x21
00000000003175ac	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
00000000003175b0	mov	x0, x24
00000000003175b4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003175b8	adrp	x8, 892 ; 0x693000
00000000003175bc	add	x8, x8, #0x88
00000000003175c0	add	x8, x8, #0x10
00000000003175c4	str	x8, [sp, #0x58]
00000000003175c8	mov	x0, x19
00000000003175cc	bl	__ZN16MacFileReferenceD1Ev
00000000003175d0	add	x0, sp, #0x58
00000000003175d4	bl	__ZN13FileInterfaceD2Ev
00000000003175d8	sub	x8, x29, #0x70
00000000003175dc	str	x8, [sp, #0x58]
00000000003175e0	add	x0, sp, #0x58
00000000003175e4	bl	__ZNSt3__16vectorI6CwFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003175e8	ldp	x29, x30, [sp, #0x180]
00000000003175ec	ldp	x20, x19, [sp, #0x170]
00000000003175f0	ldp	x22, x21, [sp, #0x160]
00000000003175f4	ldp	x24, x23, [sp, #0x150]
00000000003175f8	ldp	x26, x25, [sp, #0x140]
00000000003175fc	ldp	x28, x27, [sp, #0x130]
0000000000317600	add	sp, sp, #0x190
0000000000317604	ret
0000000000317608	b	0x31760c
000000000031760c	mov	x21, x0
0000000000317610	mov	x0, x24
0000000000317614	b	0x317648
0000000000317618	mov	x21, x0
000000000031761c	ldrsb	w8, [sp, #0x37]
0000000000317620	tbz	w8, #0x1f, 0x317634
0000000000317624	ldr	x0, [sp, #0x20]
0000000000317628	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031762c	b	0x317634
0000000000317630	mov	x21, x0
0000000000317634	mov	x0, sp
0000000000317638	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000031763c	b	0x317644
0000000000317640	mov	x21, x0
0000000000317644	mov	x0, x20
0000000000317648	bl	__ZN5boost6detail12shared_countD2Ev
000000000031764c	b	0x317668
0000000000317650	b	0x317664
0000000000317654	mov	x21, x0
0000000000317658	mov	x0, x19
000000000031765c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000317660	b	0x3176a0
0000000000317664	mov	x21, x0
0000000000317668	adrp	x8, 892 ; 0x693000
000000000031766c	add	x8, x8, #0x88
0000000000317670	add	x8, x8, #0x10
0000000000317674	str	x8, [sp, #0x58]
0000000000317678	mov	x0, x19
000000000031767c	bl	__ZN16MacFileReferenceD1Ev
0000000000317680	add	x0, sp, #0x58
0000000000317684	bl	__ZN13FileInterfaceD2Ev
0000000000317688	b	0x317690
000000000031768c	mov	x21, x0
0000000000317690	sub	x8, x29, #0x70
0000000000317694	str	x8, [sp, #0x58]
0000000000317698	add	x0, sp, #0x58
000000000031769c	bl	__ZNSt3__16vectorI6CwFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003176a0	mov	x0, x21
00000000003176a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SamplesMenu::OpenSample(boost::shared_ptr<MacFileReference>&) const`

- **符号原名**：`__ZNK11SamplesMenu10OpenSampleERN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000031772c	sub	sp, sp, #0xe0
0000000000317730	stp	x20, x19, [sp, #0xc0]
0000000000317734	stp	x29, x30, [sp, #0xd0]
0000000000317738	add	x29, sp, #0xd0
000000000031773c	ldr	x0, [x1]
0000000000317740	cbz	x0, 0x317798
0000000000317744	mov	x19, x1
0000000000317748	ldr	x8, [x0]
000000000031774c	ldr	x8, [x8, #0x70]
0000000000317750	blr	x8
0000000000317754	cbz	w0, 0x317798
0000000000317758	add	x20, sp, #0x8
000000000031775c	add	x0, sp, #0x8
0000000000317760	mov	x1, x19
0000000000317764	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
0000000000317768	add	x0, sp, #0x8
000000000031776c	bl	__Z15OpenSpecialFileP6CwFile
0000000000317770	mov	x19, x0
0000000000317774	adrp	x8, 892 ; 0x693000
0000000000317778	add	x8, x8, #0x88
000000000031777c	add	x8, x8, #0x10
0000000000317780	str	x8, [sp, #0x8]
0000000000317784	add	x0, x20, #0x48
0000000000317788	bl	__ZN16MacFileReferenceD1Ev
000000000031778c	add	x0, sp, #0x8
0000000000317790	bl	__ZN13FileInterfaceD2Ev
0000000000317794	b	0x31779c
0000000000317798	mov	w19, #0xffff
000000000031779c	sxth	w0, w19
00000000003177a0	ldp	x29, x30, [sp, #0xd0]
00000000003177a4	ldp	x20, x19, [sp, #0xc0]
00000000003177a8	add	sp, sp, #0xe0
00000000003177ac	ret
00000000003177b0	mov	x19, x0
00000000003177b4	adrp	x8, 892 ; 0x693000
00000000003177b8	add	x8, x8, #0x88
00000000003177bc	add	x8, x8, #0x10
00000000003177c0	str	x8, [sp, #0x8]
00000000003177c4	add	x0, x20, #0x48
00000000003177c8	bl	__ZN16MacFileReferenceD1Ev
00000000003177cc	add	x0, sp, #0x8
00000000003177d0	bl	__ZN13FileInterfaceD2Ev
00000000003177d4	mov	x0, x19
00000000003177d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SamplesMenu::GetPossibleLocations() const`

- **符号原名**：`__ZNK11SamplesMenu20GetPossibleLocationsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000003176a8	sub	sp, sp, #0x40
00000000003176ac	stp	x20, x19, [sp, #0x20]
00000000003176b0	stp	x29, x30, [sp, #0x30]
00000000003176b4	add	x29, sp, #0x30
00000000003176b8	mov	x19, x8
00000000003176bc	stp	xzr, xzr, [x8]
00000000003176c0	str	xzr, [x8, #0x10]
00000000003176c4	add	x8, sp, #0x8
00000000003176c8	bl	__Z14GetSamplesNamev
00000000003176cc	add	x0, sp, #0x8
00000000003176d0	mov	x1, x19
00000000003176d4	mov	w2, #0x0
00000000003176d8	bl	__Z20GetSupportingFoldersRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_6vectorI6CwFileNS3_IS9_EEEEb
00000000003176dc	ldrsb	w8, [sp, #0x1f]
00000000003176e0	tbz	w8, #0x1f, 0x3176ec
00000000003176e4	ldr	x0, [sp, #0x8]
00000000003176e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003176ec	ldp	x29, x30, [sp, #0x30]
00000000003176f0	ldp	x20, x19, [sp, #0x20]
00000000003176f4	add	sp, sp, #0x40
00000000003176f8	ret
00000000003176fc	mov	x20, x0
0000000000317700	ldrsb	w8, [sp, #0x1f]
0000000000317704	tbz	w8, #0x1f, 0x317718
0000000000317708	ldr	x0, [sp, #0x8]
000000000031770c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000317710	b	0x317718
0000000000317714	mov	x20, x0
0000000000317718	str	x19, [sp, #0x8]
000000000031771c	add	x0, sp, #0x8
0000000000317720	bl	__ZNSt3__16vectorI6CwFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000317724	mov	x0, x20
0000000000317728	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


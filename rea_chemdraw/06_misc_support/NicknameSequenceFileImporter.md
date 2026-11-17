# 类反汇编规范：`NicknameSequenceFileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NicknameSequenceFileImporter::GetMimeTypes() const` | 59 | Complex |
| `NicknameSequenceFileImporter::GetFileExtensions() const` | 3 | Trivial/Inline |
| `NicknameSequenceFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)` | 1407 | Complex |
| `NicknameSequenceFileImporter::~NicknameSequenceFileImporter()` | 1 | Trivial/Inline |
| `NicknameSequenceFileImporter::~NicknameSequenceFileImporter()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NicknameSequenceFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)`

- **符号原名**：`__ZN28NicknameSequenceFileImporter6ImportERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEER4PageRKN12FileImporter13ImportOptionsENS0_8functionIFbRKNS8_18ImportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1407 行

```asm
000000000048f49c	stp	d9, d8, [sp, #-0x70]!
000000000048f4a0	stp	x28, x27, [sp, #0x10]
000000000048f4a4	stp	x26, x25, [sp, #0x20]
000000000048f4a8	stp	x24, x23, [sp, #0x30]
000000000048f4ac	stp	x22, x21, [sp, #0x40]
000000000048f4b0	stp	x20, x19, [sp, #0x50]
000000000048f4b4	stp	x29, x30, [sp, #0x60]
000000000048f4b8	add	x29, sp, #0x60
000000000048f4bc	sub	sp, sp, #0x520
000000000048f4c0	mov	x19, x2
000000000048f4c4	mov	x20, x1
000000000048f4c8	adrp	x8, 491 ; 0x67a000
000000000048f4cc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000048f4d0	ldr	x8, [x8]
000000000048f4d4	stur	x8, [x29, #-0x78]
000000000048f4d8	bl	__ZN17LocatableServiceTI15NicknameServiceE10GetServiceEv
000000000048f4dc	ldr	x8, [x0]
000000000048f4e0	ldr	x8, [x8, #0x18]
000000000048f4e4	blr	x8
000000000048f4e8	mov	x0, x20
000000000048f4ec	mov	x1, #0x0
000000000048f4f0	mov	w2, #0x0
000000000048f4f4	bl	0x5755cc ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgExNS_8ios_base7seekdirE
000000000048f4f8	adrp	x1, 421 ; 0x634000
000000000048f4fc	add	x1, x1, #0xfb7 ; literal pool for: " -\n\t\015"
000000000048f500	sub	x0, x29, #0xa8
000000000048f504	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048f508	stp	xzr, xzr, [x29, #-0xc0]
000000000048f50c	stur	xzr, [x29, #-0xb0]
000000000048f510	stp	xzr, xzr, [x29, #-0xd8]
000000000048f514	stur	xzr, [x29, #-0xc8]
000000000048f518	stp	xzr, xzr, [x29, #-0xf0]
000000000048f51c	stur	xzr, [x29, #-0xe0]
000000000048f520	str	xzr, [sp, #0x480]
000000000048f524	str	xzr, [sp, #0x478]
000000000048f528	str	xzr, [sp, #0x488]
000000000048f52c	str	xzr, [sp, #0x468]
000000000048f530	str	xzr, [sp, #0x460]
000000000048f534	str	xzr, [sp, #0x470]
000000000048f538	adrp	x1, 390 ; 0x615000
000000000048f53c	add	x1, x1, #0x987 ; literal pool for: "H"
000000000048f540	add	x0, sp, #0x308
000000000048f544	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048f548	add	x8, sp, #0x478
000000000048f54c	add	x21, x8, #0x10
000000000048f550	str	x21, [sp, #0x30]
000000000048f554	mov	w0, #0x18
000000000048f558	bl	0x5759bc ; symbol stub for: __Znwm
000000000048f55c	add	x27, sp, #0x308
000000000048f560	stp	x0, x0, [sp, #0x10]
000000000048f564	add	x8, x0, #0x18
000000000048f568	ldr	q0, [x27]
000000000048f56c	str	q0, [x0]
000000000048f570	ldr	x9, [sp, #0x318]
000000000048f574	str	x9, [x0, #0x10]
000000000048f578	str	xzr, [sp, #0x310]
000000000048f57c	str	xzr, [sp, #0x308]
000000000048f580	str	xzr, [sp, #0x318]
000000000048f584	stp	x8, x8, [sp, #0x20]
000000000048f588	add	x0, sp, #0x478
000000000048f58c	add	x1, sp, #0x10
000000000048f590	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000048f594	add	x0, sp, #0x10
000000000048f598	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000048f59c	ldrsb	w8, [sp, #0x31f]
000000000048f5a0	tbz	w8, #0x1f, 0x48f5ac
000000000048f5a4	ldr	x0, [sp, #0x308]
000000000048f5a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048f5ac	adrp	x1, 390 ; 0x615000
000000000048f5b0	add	x1, x1, #0x755 ; literal pool for: "OH"
000000000048f5b4	add	x0, sp, #0x308
000000000048f5b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048f5bc	mov	x22, #-0x5555555555555556
000000000048f5c0	movk	x22, #0xaaa, lsl #48
000000000048f5c4	mov	x23, #0x5555555555555555
000000000048f5c8	movk	x23, #0x555, lsl #48
000000000048f5cc	ldr	x9, [sp, #0x480]
000000000048f5d0	ldr	x8, [sp, #0x488]
000000000048f5d4	cmp	x9, x8
000000000048f5d8	b.hs	0x48f5f8
000000000048f5dc	ldr	q0, [x27]
000000000048f5e0	ldr	x8, [sp, #0x318]
000000000048f5e4	str	x8, [x9, #0x10]
000000000048f5e8	str	q0, [x9]
000000000048f5ec	add	x8, x9, #0x18
000000000048f5f0	str	x8, [sp, #0x480]
000000000048f5f4	b	0x48f6b0
000000000048f5f8	ldr	x10, [sp, #0x478]
000000000048f5fc	sub	x9, x9, x10
000000000048f600	asr	x9, x9, #3
000000000048f604	mov	x11, #-0x5555555555555556
000000000048f608	movk	x11, #0xaaab
000000000048f60c	mul	x24, x9, x11
000000000048f610	add	x9, x24, #0x1
000000000048f614	cmp	x9, x22
000000000048f618	b.hi	0x490704
000000000048f61c	sub	x8, x8, x10
000000000048f620	asr	x8, x8, #3
000000000048f624	mul	x8, x8, x11
000000000048f628	lsl	x10, x8, #1
000000000048f62c	cmp	x10, x9
000000000048f630	csel	x9, x10, x9, hi
000000000048f634	cmp	x8, x23
000000000048f638	csel	x1, x9, x22, lo
000000000048f63c	str	x21, [sp, #0x30]
000000000048f640	cbz	x1, 0x48f650
000000000048f644	mov	x0, x21
000000000048f648	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000048f64c	b	0x48f654
000000000048f650	mov	x0, #0x0
000000000048f654	mov	w8, #0x18
000000000048f658	madd	x9, x24, x8, x0
000000000048f65c	stp	x0, x9, [sp, #0x10]
000000000048f660	madd	x8, x1, x8, x0
000000000048f664	str	x8, [sp, #0x28]
000000000048f668	ldr	q0, [x27]
000000000048f66c	ldr	x8, [sp, #0x318]
000000000048f670	str	x8, [x9, #0x10]
000000000048f674	str	q0, [x9]
000000000048f678	str	xzr, [sp, #0x318]
000000000048f67c	str	xzr, [sp, #0x310]
000000000048f680	str	xzr, [sp, #0x308]
000000000048f684	add	x8, x9, #0x18
000000000048f688	str	x8, [sp, #0x20]
000000000048f68c	add	x0, sp, #0x478
000000000048f690	add	x1, sp, #0x10
000000000048f694	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000048f698	add	x0, sp, #0x10
000000000048f69c	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000048f6a0	ldrsb	w8, [sp, #0x31f]
000000000048f6a4	tbz	w8, #0x1f, 0x48f6b0
000000000048f6a8	ldr	x0, [sp, #0x308]
000000000048f6ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048f6b0	adrp	x1, 391 ; 0x616000
000000000048f6b4	add	x1, x1, #0xf9b ; literal pool for: "NH2"
000000000048f6b8	add	x0, sp, #0x308
000000000048f6bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048f6c0	add	x8, sp, #0x460
000000000048f6c4	add	x21, x8, #0x10
000000000048f6c8	ldr	x9, [sp, #0x468]
000000000048f6cc	ldr	x8, [sp, #0x470]
000000000048f6d0	cmp	x9, x8
000000000048f6d4	b.hs	0x48f6f4
000000000048f6d8	ldr	q0, [x27]
000000000048f6dc	ldr	x8, [sp, #0x318]
000000000048f6e0	str	x8, [x9, #0x10]
000000000048f6e4	str	q0, [x9]
000000000048f6e8	add	x8, x9, #0x18
000000000048f6ec	str	x8, [sp, #0x468]
000000000048f6f0	b	0x48f7ac
000000000048f6f4	ldr	x10, [sp, #0x460]
000000000048f6f8	sub	x9, x9, x10
000000000048f6fc	asr	x9, x9, #3
000000000048f700	mov	x11, #-0x5555555555555556
000000000048f704	movk	x11, #0xaaab
000000000048f708	mul	x24, x9, x11
000000000048f70c	add	x9, x24, #0x1
000000000048f710	cmp	x9, x22
000000000048f714	b.hi	0x490710
000000000048f718	sub	x8, x8, x10
000000000048f71c	asr	x8, x8, #3
000000000048f720	mul	x8, x8, x11
000000000048f724	lsl	x10, x8, #1
000000000048f728	cmp	x10, x9
000000000048f72c	csel	x9, x10, x9, hi
000000000048f730	cmp	x8, x23
000000000048f734	csel	x1, x9, x22, lo
000000000048f738	str	x21, [sp, #0x30]
000000000048f73c	cbz	x1, 0x48f74c
000000000048f740	mov	x0, x21
000000000048f744	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000048f748	b	0x48f750
000000000048f74c	mov	x0, #0x0
000000000048f750	mov	w8, #0x18
000000000048f754	madd	x9, x24, x8, x0
000000000048f758	stp	x0, x9, [sp, #0x10]
000000000048f75c	madd	x8, x1, x8, x0
000000000048f760	str	x8, [sp, #0x28]
000000000048f764	ldr	q0, [x27]
000000000048f768	ldr	x8, [sp, #0x318]
000000000048f76c	str	x8, [x9, #0x10]
000000000048f770	str	q0, [x9]
000000000048f774	str	xzr, [sp, #0x318]
000000000048f778	str	xzr, [sp, #0x310]
000000000048f77c	str	xzr, [sp, #0x308]
000000000048f780	add	x8, x9, #0x18
000000000048f784	str	x8, [sp, #0x20]
000000000048f788	add	x0, sp, #0x460
000000000048f78c	add	x1, sp, #0x10
000000000048f790	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000048f794	add	x0, sp, #0x10
000000000048f798	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000048f79c	ldrsb	w8, [sp, #0x31f]
000000000048f7a0	tbz	w8, #0x1f, 0x48f7ac
000000000048f7a4	ldr	x0, [sp, #0x308]
000000000048f7a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048f7ac	adrp	x1, 407 ; 0x626000
000000000048f7b0	add	x1, x1, #0x124 ; literal pool for: "COOH"
000000000048f7b4	add	x0, sp, #0x308
000000000048f7b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048f7bc	ldr	x9, [sp, #0x468]
000000000048f7c0	ldr	x8, [sp, #0x470]
000000000048f7c4	cmp	x9, x8
000000000048f7c8	b.hs	0x48f7e8
000000000048f7cc	ldr	q0, [x27]
000000000048f7d0	ldr	x8, [sp, #0x318]
000000000048f7d4	str	x8, [x9, #0x10]
000000000048f7d8	str	q0, [x9]
000000000048f7dc	add	x8, x9, #0x18
000000000048f7e0	str	x8, [sp, #0x468]
000000000048f7e4	b	0x48f8a0
000000000048f7e8	ldr	x10, [sp, #0x460]
000000000048f7ec	sub	x9, x9, x10
000000000048f7f0	asr	x9, x9, #3
000000000048f7f4	mov	x11, #-0x5555555555555556
000000000048f7f8	movk	x11, #0xaaab
000000000048f7fc	mul	x24, x9, x11
000000000048f800	add	x9, x24, #0x1
000000000048f804	cmp	x9, x22
000000000048f808	b.hi	0x49071c
000000000048f80c	sub	x8, x8, x10
000000000048f810	asr	x8, x8, #3
000000000048f814	mul	x8, x8, x11
000000000048f818	lsl	x10, x8, #1
000000000048f81c	cmp	x10, x9
000000000048f820	csel	x9, x10, x9, hi
000000000048f824	cmp	x8, x23
000000000048f828	csel	x1, x9, x22, lo
000000000048f82c	str	x21, [sp, #0x30]
000000000048f830	cbz	x1, 0x48f840
000000000048f834	mov	x0, x21
000000000048f838	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000048f83c	b	0x48f844
000000000048f840	mov	x0, #0x0
000000000048f844	mov	w8, #0x18
000000000048f848	madd	x9, x24, x8, x0
000000000048f84c	stp	x0, x9, [sp, #0x10]
000000000048f850	madd	x8, x1, x8, x0
000000000048f854	str	x8, [sp, #0x28]
000000000048f858	ldr	q0, [x27]
000000000048f85c	ldr	x8, [sp, #0x318]
000000000048f860	str	x8, [x9, #0x10]
000000000048f864	str	q0, [x9]
000000000048f868	str	xzr, [sp, #0x318]
000000000048f86c	str	xzr, [sp, #0x310]
000000000048f870	str	xzr, [sp, #0x308]
000000000048f874	add	x8, x9, #0x18
000000000048f878	str	x8, [sp, #0x20]
000000000048f87c	add	x0, sp, #0x460
000000000048f880	add	x1, sp, #0x10
; ... (truncated 1157 instructions)
```

### `NicknameSequenceFileImporter::GetMimeTypes() const`

- **符号原名**：`__ZNK28NicknameSequenceFileImporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000048f3a4	sub	sp, sp, #0x60
000000000048f3a8	stp	x22, x21, [sp, #0x30]
000000000048f3ac	stp	x20, x19, [sp, #0x40]
000000000048f3b0	stp	x29, x30, [sp, #0x50]
000000000048f3b4	add	x29, sp, #0x50
000000000048f3b8	mov	x19, x8
000000000048f3bc	adrp	x8, 491 ; 0x67a000
000000000048f3c0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000048f3c4	ldr	x8, [x8]
000000000048f3c8	str	x8, [sp, #0x28]
000000000048f3cc	adrp	x1, 393 ; 0x618000
000000000048f3d0	add	x1, x1, #0x6a1 ; literal pool for: "chemical/seq-nickname"
000000000048f3d4	add	x21, sp, #0x10
000000000048f3d8	add	x0, sp, #0x10
000000000048f3dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048f3e0	stp	xzr, xzr, [x19]
000000000048f3e4	str	xzr, [x19, #0x10]
000000000048f3e8	str	x19, [sp]
000000000048f3ec	strb	wzr, [sp, #0x8]
000000000048f3f0	mov	w0, #0x18
000000000048f3f4	bl	0x5759bc ; symbol stub for: __Znwm
000000000048f3f8	mov	x20, x0
000000000048f3fc	stp	x0, x0, [x19]
000000000048f400	add	x8, x0, #0x18
000000000048f404	mov	x0, x19
000000000048f408	str	x8, [x0, #0x10]!
000000000048f40c	add	x2, x21, #0x18
000000000048f410	add	x1, sp, #0x10
000000000048f414	mov	x3, x20
000000000048f418	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000048f41c	str	x0, [x19, #0x8]
000000000048f420	ldrsb	w8, [sp, #0x27]
000000000048f424	tbz	w8, #0x1f, 0x48f430
000000000048f428	ldr	x0, [sp, #0x10]
000000000048f42c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048f430	ldr	x8, [sp, #0x28]
000000000048f434	adrp	x9, 491 ; 0x67a000
000000000048f438	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000048f43c	ldr	x9, [x9]
000000000048f440	cmp	x9, x8
000000000048f444	b.ne	0x48f45c
000000000048f448	ldp	x29, x30, [sp, #0x50]
000000000048f44c	ldp	x20, x19, [sp, #0x40]
000000000048f450	ldp	x22, x21, [sp, #0x30]
000000000048f454	add	sp, sp, #0x60
000000000048f458	ret
000000000048f45c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000048f460	mov	x21, x0
000000000048f464	str	x20, [x19, #0x8]
000000000048f468	b	0x48f470
000000000048f46c	mov	x21, x0
000000000048f470	mov	x0, sp
000000000048f474	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000048f478	ldrsb	w8, [sp, #0x27]
000000000048f47c	tbz	w8, #0x1f, 0x48f488
000000000048f480	ldr	x0, [sp, #0x10]
000000000048f484	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048f488	mov	x0, x21
000000000048f48c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameSequenceFileImporter::~NicknameSequenceFileImporter()`

- **符号原名**：`__ZN28NicknameSequenceFileImporterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000490a9c	stp	x29, x30, [sp, #-0x10]!
0000000000490aa0	mov	x29, sp
0000000000490aa4	bl	__ZN12FileImporterD2Ev
0000000000490aa8	ldp	x29, x30, [sp], #0x10
0000000000490aac	b	0x5759a4 ; symbol stub for: __ZdlPv
```


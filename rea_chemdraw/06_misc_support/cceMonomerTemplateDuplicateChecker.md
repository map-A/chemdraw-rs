# 类反汇编规范：`cceMonomerTemplateDuplicateChecker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerTemplateDuplicateChecker::GetSearchLibraries(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)` | 4 | Trivial/Inline |
| `cceMonomerTemplateDuplicateChecker::GetDuplicates(cceMonomerTemplate const&, cceMonomerTemplateDuplicateFinder::SearchOptions, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)` | 200 | Complex |
| `cceMonomerTemplateDuplicateChecker::IsDuplicate(cceMonomerTemplate const&, std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&, cceMonomerTemplateDuplicateFinder::SearchOptions)` | 73 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerTemplateDuplicateChecker::GetDuplicates(cceMonomerTemplate const&, cceMonomerTemplateDuplicateFinder::SearchOptions, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)`

- **符号原名**：`__ZN34cceMonomerTemplateDuplicateChecker13GetDuplicatesERK18cceMonomerTemplateN33cceMonomerTemplateDuplicateFinder13SearchOptionsEPNSt3__16vectorINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEENSA_ISC_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：200 行

```asm
000000000075b388	sub	sp, sp, #0xf0
000000000075b38c	stp	x26, x25, [sp, #0xa0]
000000000075b390	stp	x24, x23, [sp, #0xb0]
000000000075b394	stp	x22, x21, [sp, #0xc0]
000000000075b398	stp	x20, x19, [sp, #0xd0]
000000000075b39c	stp	x29, x30, [sp, #0xe0]
000000000075b3a0	add	x29, sp, #0xe0
000000000075b3a4	mov	x22, x3
000000000075b3a8	mov	x21, x2
000000000075b3ac	mov	x19, x1
000000000075b3b0	mov	x23, x0
000000000075b3b4	mov	x20, x8
000000000075b3b8	add	x24, sp, #0x8
000000000075b3bc	add	x8, sp, #0x8
000000000075b3c0	mov	x0, x1
000000000075b3c4	bl	__ZNK18cceMonomerTemplate12GetStructureEv
000000000075b3c8	ldr	x25, [sp, #0x8]
000000000075b3cc	add	x0, x24, #0x8
000000000075b3d0	bl	__ZN5boost6detail12shared_countD2Ev
000000000075b3d4	cbz	x25, 0x75b55c
000000000075b3d8	sub	x8, x29, #0x60
000000000075b3dc	mov	x0, x23
000000000075b3e0	mov	x1, x22
000000000075b3e4	bl	__ZN34cceMonomerTemplateDuplicateChecker18GetSearchLibrariesEPNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
000000000075b3e8	ldp	x8, x9, [x29, #-0x60]
000000000075b3ec	cmp	x8, x9
000000000075b3f0	b.eq	0x75b588
000000000075b3f4	stp	xzr, xzr, [sp, #0x68]
000000000075b3f8	str	xzr, [sp, #0x78]
000000000075b3fc	stp	xzr, xzr, [sp, #0x58]
000000000075b400	add	x8, sp, #0x40
000000000075b404	add	x8, x8, #0x8
000000000075b408	stp	xzr, xzr, [sp, #0x48]
000000000075b40c	str	x8, [sp, #0x40]
000000000075b410	add	x2, sp, #0x68
000000000075b414	add	x3, sp, #0x58
000000000075b418	add	x4, sp, #0x40
000000000075b41c	mov	x0, x19
000000000075b420	mov	w1, #0x1
000000000075b424	bl	__ZNK18cceMonomerTemplate33GenerateObjectsForDuplicateSearchEbRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERN5boost10shared_ptrI11ccAbasQueryEERNS0_3mapIS6_SB_NS0_4lessIS6_EENS4_INS0_4pairIKS6_SB_EEEEEE
000000000075b428	tbz	w0, #0x0, 0x75b5b8
000000000075b42c	stp	xzr, xzr, [sp, #0x28]
000000000075b430	str	xzr, [sp, #0x38]
000000000075b434	ldp	x22, x8, [x29, #-0x60]
000000000075b438	cmp	x22, x8
000000000075b43c	b.eq	0x75b4bc
000000000075b440	add	x23, sp, #0x8
000000000075b444	ldr	x0, [x22]
000000000075b448	bl	__ZNK17cceMonomerLibrary11GetMonomersEv
000000000075b44c	stp	xzr, xzr, [sp, #0x10]
000000000075b450	str	xzr, [sp, #0x8]
000000000075b454	ldp	x1, x2, [x0]
000000000075b458	sub	x8, x2, x1
000000000075b45c	asr	x3, x8, #4
000000000075b460	add	x0, sp, #0x8
000000000075b464	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
000000000075b468	ldp	x9, x8, [sp, #0x28]
000000000075b46c	sub	x8, x8, x9
000000000075b470	ldp	x10, x9, [sp, #0x8]
000000000075b474	sub	x9, x9, x10
000000000075b478	asr	x9, x9, #4
000000000075b47c	add	x1, x9, x8, asr #4
000000000075b480	add	x0, sp, #0x28
000000000075b484	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE7reserveEm
000000000075b488	ldr	x1, [sp, #0x30]
000000000075b48c	ldp	x2, x3, [sp, #0x8]
000000000075b490	sub	x8, x3, x2
000000000075b494	asr	x4, x8, #4
000000000075b498	add	x0, sp, #0x28
000000000075b49c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS4_EESC_EENS9_IPS4_EESC_T_T0_l
000000000075b4a0	stur	x23, [x29, #-0x48]
000000000075b4a4	sub	x0, x29, #0x48
000000000075b4a8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b4ac	add	x22, x22, #0x10
000000000075b4b0	ldur	x8, [x29, #-0x58]
000000000075b4b4	cmp	x22, x8
000000000075b4b8	b.ne	0x75b444
000000000075b4bc	add	x0, sp, #0x8
000000000075b4c0	add	x1, sp, #0x28
000000000075b4c4	bl	__ZN33cceMonomerTemplateDuplicateFinderC1ERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE
000000000075b4c8	add	x22, sp, #0x8
000000000075b4cc	add	x0, sp, #0x8
000000000075b4d0	mov	x1, x21
000000000075b4d4	bl	__ZN33cceMonomerTemplateDuplicateFinder16SetSearchOptionsENS_13SearchOptionsE
000000000075b4d8	add	x21, sp, #0x8
000000000075b4dc	add	x0, sp, #0x8
000000000075b4e0	mov	x8, x20
000000000075b4e4	mov	x1, x19
000000000075b4e8	bl	__ZN33cceMonomerTemplateDuplicateFinder13GetDuplicatesERK18cceMonomerTemplate
000000000075b4ec	stur	x21, [x29, #-0x48]
000000000075b4f0	sub	x0, x29, #0x48
000000000075b4f4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b4f8	add	x8, sp, #0x28
000000000075b4fc	str	x8, [sp, #0x8]
000000000075b500	add	x0, sp, #0x8
000000000075b504	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b508	ldr	x1, [sp, #0x48]
000000000075b50c	add	x0, sp, #0x40
000000000075b510	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrI11ccAbasQueryEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
000000000075b514	add	x8, sp, #0x58
000000000075b518	add	x0, x8, #0x8
000000000075b51c	bl	__ZN5boost6detail12shared_countD2Ev
000000000075b520	ldrsb	w8, [sp, #0x7f]
000000000075b524	tbz	w8, #0x1f, 0x75b530
000000000075b528	ldr	x0, [sp, #0x68]
000000000075b52c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075b530	sub	x8, x29, #0x60
000000000075b534	str	x8, [sp, #0x8]
000000000075b538	add	x0, sp, #0x8
000000000075b53c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b540	ldp	x29, x30, [sp, #0xe0]
000000000075b544	ldp	x20, x19, [sp, #0xd0]
000000000075b548	ldp	x22, x21, [sp, #0xc0]
000000000075b54c	ldp	x24, x23, [sp, #0xb0]
000000000075b550	ldp	x26, x25, [sp, #0xa0]
000000000075b554	add	sp, sp, #0xf0
000000000075b558	ret
000000000075b55c	mov	w0, #0x18
000000000075b560	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000075b564	mov	x20, x0
000000000075b568	mov	w1, #0x9
000000000075b56c	bl	__ZN12cceExceptionC1E12cceErrorCode
000000000075b570	adrp	x1, 612 ; 0x9bf000
000000000075b574	add	x1, x1, #0x668
000000000075b578	adrp	x2, -1639 ; 0xf4000
000000000075b57c	add	x2, x2, #0x5b4
000000000075b580	mov	x0, x20
000000000075b584	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000075b588	mov	w0, #0x18
000000000075b58c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000075b590	mov	x20, x0
000000000075b594	mov	w1, #0x9
000000000075b598	bl	__ZN12cceExceptionC2E12cceErrorCode
000000000075b59c	adrp	x1, 612 ; 0x9bf000
000000000075b5a0	add	x1, x1, #0x668
000000000075b5a4	adrp	x2, -1639 ; 0xf4000
000000000075b5a8	add	x2, x2, #0x5b4
000000000075b5ac	mov	x0, x20
000000000075b5b0	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000075b5b4	b	0x75b5e4
000000000075b5b8	mov	w0, #0x18
000000000075b5bc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000075b5c0	mov	x20, x0
000000000075b5c4	mov	w1, #0x9
000000000075b5c8	bl	__ZN12cceExceptionC2E12cceErrorCode
000000000075b5cc	adrp	x1, 612 ; 0x9bf000
000000000075b5d0	add	x1, x1, #0x668
000000000075b5d4	adrp	x2, -1639 ; 0xf4000
000000000075b5d8	add	x2, x2, #0x5b4
000000000075b5dc	mov	x0, x20
000000000075b5e0	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000075b5e4	brk	#0x1
000000000075b5e8	mov	x19, x0
000000000075b5ec	mov	x0, x20
000000000075b5f0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000075b5f4	b	0x75b668
000000000075b5f8	mov	x19, x0
000000000075b5fc	b	0x75b690
000000000075b600	mov	x19, x0
000000000075b604	mov	x0, x20
000000000075b608	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000075b60c	b	0x75b690
000000000075b610	mov	x19, x0
000000000075b614	mov	x0, x20
000000000075b618	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000075b61c	b	0x75b6a0
000000000075b620	b	0x75b654
000000000075b624	mov	x19, x0
000000000075b628	b	0x75b668
000000000075b62c	mov	x19, x0
000000000075b630	stur	x22, [x29, #-0x48]
000000000075b634	b	0x75b648
000000000075b638	b	0x75b63c
000000000075b63c	mov	x19, x0
000000000075b640	add	x8, sp, #0x8
000000000075b644	stur	x8, [x29, #-0x48]
000000000075b648	sub	x0, x29, #0x48
000000000075b64c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b650	b	0x75b658
000000000075b654	mov	x19, x0
000000000075b658	add	x8, sp, #0x28
000000000075b65c	str	x8, [sp, #0x8]
000000000075b660	add	x0, sp, #0x8
000000000075b664	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b668	ldr	x1, [sp, #0x48]
000000000075b66c	add	x0, sp, #0x40
000000000075b670	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrI11ccAbasQueryEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
000000000075b674	add	x8, sp, #0x58
000000000075b678	add	x0, x8, #0x8
000000000075b67c	bl	__ZN5boost6detail12shared_countD2Ev
000000000075b680	ldrsb	w8, [sp, #0x7f]
000000000075b684	tbz	w8, #0x1f, 0x75b690
000000000075b688	ldr	x0, [sp, #0x68]
000000000075b68c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075b690	sub	x8, x29, #0x60
000000000075b694	str	x8, [sp, #0x8]
000000000075b698	add	x0, sp, #0x8
000000000075b69c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b6a0	mov	x0, x19
000000000075b6a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateDuplicateChecker::IsDuplicate(cceMonomerTemplate const&, std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&, cceMonomerTemplateDuplicateFinder::SearchOptions)`

- **符号原名**：`__ZN34cceMonomerTemplateDuplicateChecker11IsDuplicateERK18cceMonomerTemplateRKNSt3__16vectorIN5boost10shared_ptrIS0_EENS3_9allocatorIS7_EEEEN33cceMonomerTemplateDuplicateFinder13SearchOptionsE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
000000000075b768	sub	sp, sp, #0x90
000000000075b76c	stp	x22, x21, [sp, #0x60]
000000000075b770	stp	x20, x19, [sp, #0x70]
000000000075b774	stp	x29, x30, [sp, #0x80]
000000000075b778	add	x29, sp, #0x80
000000000075b77c	mov	x20, x3
000000000075b780	mov	x19, x1
000000000075b784	stp	xzr, xzr, [sp, #0x40]
000000000075b788	str	xzr, [sp, #0x50]
000000000075b78c	add	x0, sp, #0x20
000000000075b790	mov	x1, x2
000000000075b794	bl	__ZN33cceMonomerTemplateDuplicateFinderC1ERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE
000000000075b798	orr	w1, w20, #0x4
000000000075b79c	add	x0, sp, #0x20
000000000075b7a0	bl	__ZN33cceMonomerTemplateDuplicateFinder16SetSearchOptionsENS_13SearchOptionsE
000000000075b7a4	add	x21, sp, #0x8
000000000075b7a8	add	x20, sp, #0x20
000000000075b7ac	add	x8, sp, #0x8
000000000075b7b0	add	x0, sp, #0x20
000000000075b7b4	mov	x1, x19
000000000075b7b8	bl	__ZN33cceMonomerTemplateDuplicateFinder13GetDuplicatesERK18cceMonomerTemplate
000000000075b7bc	add	x0, sp, #0x40
000000000075b7c0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE13__vdeallocateEv
000000000075b7c4	ldur	q0, [sp, #0x8]
000000000075b7c8	str	q0, [sp, #0x40]
000000000075b7cc	ldr	x8, [sp, #0x18]
000000000075b7d0	str	x8, [sp, #0x50]
000000000075b7d4	stp	xzr, xzr, [sp, #0x8]
000000000075b7d8	str	xzr, [sp, #0x18]
000000000075b7dc	stur	x21, [x29, #-0x28]
000000000075b7e0	sub	x0, x29, #0x28
000000000075b7e4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b7e8	str	x20, [sp, #0x8]
000000000075b7ec	add	x0, sp, #0x8
000000000075b7f0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b7f4	ldp	x8, x9, [sp, #0x40]
000000000075b7f8	cmp	x8, x9
000000000075b7fc	cset	w19, ne
000000000075b800	add	x8, sp, #0x40
000000000075b804	str	x8, [sp, #0x20]
000000000075b808	add	x0, sp, #0x20
000000000075b80c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b810	mov	x0, x19
000000000075b814	ldp	x29, x30, [sp, #0x80]
000000000075b818	ldp	x20, x19, [sp, #0x70]
000000000075b81c	ldp	x22, x21, [sp, #0x60]
000000000075b820	add	sp, sp, #0x90
000000000075b824	ret
000000000075b828	b	0x75b82c
000000000075b82c	mov	x20, x1
000000000075b830	mov	x19, x0
000000000075b834	add	x8, sp, #0x20
000000000075b838	str	x8, [sp, #0x8]
000000000075b83c	add	x0, sp, #0x8
000000000075b840	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b844	b	0x75b850
000000000075b848	mov	x20, x1
000000000075b84c	mov	x19, x0
000000000075b850	cmp	w20, #0x1
000000000075b854	b.ne	0x75b874
000000000075b858	mov	x0, x19
000000000075b85c	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000075b860	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000075b864	mov	x9, #0x0
000000000075b868	mov	x8, #0x0
000000000075b86c	b	0x75b7f8
000000000075b870	mov	x19, x0
000000000075b874	add	x8, sp, #0x40
000000000075b878	str	x8, [sp, #0x20]
000000000075b87c	add	x0, sp, #0x20
000000000075b880	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000075b884	mov	x0, x19
000000000075b888	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


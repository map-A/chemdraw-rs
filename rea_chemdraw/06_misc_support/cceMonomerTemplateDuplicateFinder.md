# 类反汇编规范：`cceMonomerTemplateDuplicateFinder`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerTemplateDuplicateFinder::cceMonomerTemplateDuplicateFinder(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&)` | 17 | Medium |
| `cceMonomerTemplateDuplicateFinder::cceMonomerTemplateDuplicateFinder(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&)` | 17 | Medium |
| `cceMonomerTemplateDuplicateFinder::SetSearchOptions(cceMonomerTemplateDuplicateFinder::SearchOptions)` | 2 | Trivial/Inline |
| `cceMonomerTemplateDuplicateFinder::GetDuplicates(cceMonomerTemplate const&)` | 61 | Complex |
| `cceMonomerTemplateDuplicateFinder::GetDuplicatesInSpecifiedScope(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&, cceMonomerTemplate const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ccAbasQuery>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ccAbasQuery>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ccAbasQuery>>>>&, cceMonomerTemplateDuplicateFinder::SearchOptions)` | 93 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerTemplateDuplicateFinder::GetDuplicatesInSpecifiedScope(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&, cceMonomerTemplate const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ccAbasQuery>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ccAbasQuery>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ccAbasQuery>>>>&, cceMonomerTemplateDuplicateFinder::SearchOptions)`

- **符号原名**：`__ZN33cceMonomerTemplateDuplicateFinder29GetDuplicatesInSpecifiedScopeERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEERKS4_RKNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEERNS3_I11ccAbasQueryEERNS0_3mapISH_SL_NS0_4lessISH_EENS6_INS0_4pairISI_SL_EEEEEENS_13SearchOptionsE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
000000000033a7bc	sub	sp, sp, #0x70
000000000033a7c0	stp	x28, x27, [sp, #0x10]
000000000033a7c4	stp	x26, x25, [sp, #0x20]
000000000033a7c8	stp	x24, x23, [sp, #0x30]
000000000033a7cc	stp	x22, x21, [sp, #0x40]
000000000033a7d0	stp	x20, x19, [sp, #0x50]
000000000033a7d4	stp	x29, x30, [sp, #0x60]
000000000033a7d8	add	x29, sp, #0x60
000000000033a7dc	stp	xzr, xzr, [x8]
000000000033a7e0	str	xzr, [x8, #0x10]
000000000033a7e4	ldp	x25, x27, [x1]
000000000033a7e8	cmp	x25, x27
000000000033a7ec	b.eq	0x33a8f0
000000000033a7f0	mov	x20, x6
000000000033a7f4	mov	x21, x5
000000000033a7f8	mov	x22, x4
000000000033a7fc	mov	x23, x3
000000000033a800	mov	x24, x2
000000000033a804	mov	x19, x8
000000000033a808	mov	w28, #0x1
000000000033a80c	tbz	w20, #0x2, 0x33a81c
000000000033a810	ldp	x8, x9, [x19]
000000000033a814	cmp	x8, x9
000000000033a818	b.ne	0x33a8f0
000000000033a81c	ldr	x0, [x25]
000000000033a820	cmp	x0, x24
000000000033a824	b.eq	0x33a894
000000000033a828	tbz	w20, #0x1, 0x33a848
000000000033a82c	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000033a830	mov	x26, x0
000000000033a834	mov	x0, x24
000000000033a838	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000033a83c	cmp	w26, w0
000000000033a840	b.ne	0x33a8d0
000000000033a844	ldr	x0, [x25]
000000000033a848	mov	x1, x24
000000000033a84c	bl	__ZNK18cceMonomerTemplate16CollectionsMatchERKS_
000000000033a850	cbz	w0, 0x33a8d0
000000000033a854	ldr	x0, [x25]
000000000033a858	mov	x1, x23
000000000033a85c	mov	x2, x22
000000000033a860	bl	__ZN18cceMonomerTemplate20DoesTemplateHitQueryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERN5boost10shared_ptrI11ccAbasQueryEE
000000000033a864	tbz	w0, #0x0, 0x33a8d0
000000000033a868	tbnz	w20, #0x0, 0x33a87c
000000000033a86c	ldr	x0, [x25]
000000000033a870	mov	x1, x21
000000000033a874	bl	__ZN18cceMonomerTemplate29DoTemplateAttachmentsHitQueryERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEN5boost10shared_ptrI11ccAbasQueryEENS0_4lessIS7_EENS5_INS0_4pairIKS7_SB_EEEEEE
000000000033a878	tbz	w0, #0x0, 0x33a8d0
000000000033a87c	ldp	x8, x9, [x19, #0x8]
000000000033a880	cmp	x8, x9
000000000033a884	b.eq	0x33a8e0
000000000033a888	ldp	x10, x9, [x25]
000000000033a88c	str	x10, [x8]
000000000033a890	b	0x33a8a8
000000000033a894	ldp	x8, x9, [x19, #0x8]
000000000033a898	cmp	x8, x9
000000000033a89c	b.eq	0x33a8c4
000000000033a8a0	ldr	x9, [x25, #0x8]
000000000033a8a4	str	x24, [x8]
000000000033a8a8	str	x9, [x8, #0x8]
000000000033a8ac	cbz	x9, 0x33a8b8
000000000033a8b0	add	x9, x9, #0x8
000000000033a8b4	ldadd	w28, w9, [x9]
000000000033a8b8	add	x8, x8, #0x10
000000000033a8bc	str	x8, [x19, #0x8]
000000000033a8c0	b	0x33a8d0
000000000033a8c4	mov	x0, x19
000000000033a8c8	mov	x1, x25
000000000033a8cc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000033a8d0	add	x25, x25, #0x10
000000000033a8d4	cmp	x25, x27
000000000033a8d8	b.ne	0x33a80c
000000000033a8dc	b	0x33a8f0
000000000033a8e0	mov	x0, x19
000000000033a8e4	mov	x1, x25
000000000033a8e8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000033a8ec	b	0x33a8d0
000000000033a8f0	ldp	x29, x30, [sp, #0x60]
000000000033a8f4	ldp	x20, x19, [sp, #0x50]
000000000033a8f8	ldp	x22, x21, [sp, #0x40]
000000000033a8fc	ldp	x24, x23, [sp, #0x30]
000000000033a900	ldp	x26, x25, [sp, #0x20]
000000000033a904	ldp	x28, x27, [sp, #0x10]
000000000033a908	add	sp, sp, #0x70
000000000033a90c	ret
000000000033a910	b	0x33a918
000000000033a914	b	0x33a918
000000000033a918	mov	x20, x0
000000000033a91c	str	x19, [sp, #0x8]
000000000033a920	add	x0, sp, #0x8
000000000033a924	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000033a928	mov	x0, x20
000000000033a92c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateDuplicateFinder::GetDuplicates(cceMonomerTemplate const&)`

- **符号原名**：`__ZN33cceMonomerTemplateDuplicateFinder13GetDuplicatesERK18cceMonomerTemplate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000033a6c8	sub	sp, sp, #0x70
000000000033a6cc	stp	x22, x21, [sp, #0x40]
000000000033a6d0	stp	x20, x19, [sp, #0x50]
000000000033a6d4	stp	x29, x30, [sp, #0x60]
000000000033a6d8	add	x29, sp, #0x60
000000000033a6dc	mov	x20, x1
000000000033a6e0	mov	x21, x0
000000000033a6e4	mov	x19, x8
000000000033a6e8	stp	xzr, xzr, [sp, #0x28]
000000000033a6ec	str	xzr, [sp, #0x38]
000000000033a6f0	stp	xzr, xzr, [sp, #0x18]
000000000033a6f4	mov	x8, sp
000000000033a6f8	add	x8, x8, #0x8
000000000033a6fc	stp	xzr, xzr, [sp, #0x8]
000000000033a700	str	x8, [sp]
000000000033a704	add	x22, sp, #0x18
000000000033a708	add	x2, sp, #0x28
000000000033a70c	add	x3, sp, #0x18
000000000033a710	mov	x4, sp
000000000033a714	mov	x0, x1
000000000033a718	mov	w1, #0x1
000000000033a71c	bl	__ZNK18cceMonomerTemplate33GenerateObjectsForDuplicateSearchEbRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERN5boost10shared_ptrI11ccAbasQueryEERNS0_3mapIS6_SB_NS0_4lessIS6_EENS4_INS0_4pairIKS6_SB_EEEEEE
000000000033a720	tbz	w0, #0x0, 0x33a748
000000000033a724	ldr	w6, [x21, #0x18]
000000000033a728	add	x3, sp, #0x28
000000000033a72c	add	x4, sp, #0x18
000000000033a730	mov	x5, sp
000000000033a734	mov	x8, x19
000000000033a738	mov	x1, x21
000000000033a73c	mov	x2, x20
000000000033a740	bl	__ZN33cceMonomerTemplateDuplicateFinder29GetDuplicatesInSpecifiedScopeERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEERKS4_RKNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEERNS3_I11ccAbasQueryEERNS0_3mapISH_SL_NS0_4lessISH_EENS6_INS0_4pairISI_SL_EEEEEENS_13SearchOptionsE
000000000033a744	b	0x33a750
000000000033a748	stp	xzr, xzr, [x19]
000000000033a74c	str	xzr, [x19, #0x10]
000000000033a750	ldr	x1, [sp, #0x8]
000000000033a754	mov	x0, sp
000000000033a758	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrI11ccAbasQueryEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
000000000033a75c	add	x8, sp, #0x18
000000000033a760	add	x0, x8, #0x8
000000000033a764	bl	__ZN5boost6detail12shared_countD2Ev
000000000033a768	ldrsb	w8, [sp, #0x3f]
000000000033a76c	tbz	w8, #0x1f, 0x33a778
000000000033a770	ldr	x0, [sp, #0x28]
000000000033a774	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033a778	ldp	x29, x30, [sp, #0x60]
000000000033a77c	ldp	x20, x19, [sp, #0x50]
000000000033a780	ldp	x22, x21, [sp, #0x40]
000000000033a784	add	sp, sp, #0x70
000000000033a788	ret
000000000033a78c	mov	x19, x0
000000000033a790	ldr	x1, [sp, #0x8]
000000000033a794	mov	x0, sp
000000000033a798	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrI11ccAbasQueryEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
000000000033a79c	add	x0, x22, #0x8
000000000033a7a0	bl	__ZN5boost6detail12shared_countD2Ev
000000000033a7a4	ldrsb	w8, [sp, #0x3f]
000000000033a7a8	tbz	w8, #0x1f, 0x33a7b4
000000000033a7ac	ldr	x0, [sp, #0x28]
000000000033a7b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033a7b4	mov	x0, x19
000000000033a7b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateDuplicateFinder::cceMonomerTemplateDuplicateFinder(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&)`

- **符号原名**：`__ZN33cceMonomerTemplateDuplicateFinderC2ERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000033a638	stp	x20, x19, [sp, #-0x20]!
000000000033a63c	stp	x29, x30, [sp, #0x10]
000000000033a640	add	x29, sp, #0x10
000000000033a644	mov	x19, x0
000000000033a648	stp	xzr, xzr, [x0, #0x8]
000000000033a64c	str	xzr, [x0]
000000000033a650	ldp	x8, x2, [x1]
000000000033a654	sub	x9, x2, x8
000000000033a658	asr	x3, x9, #4
000000000033a65c	mov	x1, x8
000000000033a660	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
000000000033a664	mov	w8, #0x1
000000000033a668	str	w8, [x19, #0x18]
000000000033a66c	mov	x0, x19
000000000033a670	ldp	x29, x30, [sp, #0x10]
000000000033a674	ldp	x20, x19, [sp], #0x20
000000000033a678	ret
```

### `cceMonomerTemplateDuplicateFinder::cceMonomerTemplateDuplicateFinder(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&)`

- **符号原名**：`__ZN33cceMonomerTemplateDuplicateFinderC1ERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000033a67c	stp	x20, x19, [sp, #-0x20]!
000000000033a680	stp	x29, x30, [sp, #0x10]
000000000033a684	add	x29, sp, #0x10
000000000033a688	mov	x19, x0
000000000033a68c	stp	xzr, xzr, [x0, #0x8]
000000000033a690	str	xzr, [x0]
000000000033a694	ldp	x8, x2, [x1]
000000000033a698	sub	x9, x2, x8
000000000033a69c	asr	x3, x9, #4
000000000033a6a0	mov	x1, x8
000000000033a6a4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
000000000033a6a8	mov	w8, #0x1
000000000033a6ac	str	w8, [x19, #0x18]
000000000033a6b0	mov	x0, x19
000000000033a6b4	ldp	x29, x30, [sp, #0x10]
000000000033a6b8	ldp	x20, x19, [sp], #0x20
000000000033a6bc	ret
```


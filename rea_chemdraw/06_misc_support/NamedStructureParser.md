# 类反汇编规范：`NamedStructureParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NamedStructureParser::NamedStructureParser()` | 10 | Medium |
| `NamedStructureParser::NamedStructureParser()` | 10 | Medium |
| `NamedStructureParser::~NamedStructureParser()` | 16 | Medium |
| `NamedStructureParser::PurgeDictionaryArray()` | 23 | Medium |
| `NamedStructureParser::~NamedStructureParser()` | 1 | Trivial/Inline |
| `NamedStructureParser::~NamedStructureParser()` | 5 | Medium |
| `NamedStructureParser::GetInstance()` | 27 | Medium |
| `NamedStructureParser::LoadNamedStructFilesFromFolder()` | 138 | Complex |
| `NamedStructureParser::ValidateAndParseNamedStructFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 40 | Complex |
| `NamedStructureParser::SaveStructToDictionary(CDXObject const*)` | 114 | Complex |
| `NamedStructureParser::AddDictionaryToArray(NamedStructureDictionary*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 59 | Complex |
| `NamedStructureParser::GetSmilesFromUserNamedStructLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 175 | Complex |
| `NamedStructureParser::GetUserNamedStructFilePtr(bool)` | 189 | Complex |
| `NamedStructureParser::GetSmilesFromDictionary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 69 | Complex |
| `NamedStructureParser::GetSmilesString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 177 | Complex |
| `NamedStructureParser::SaveStructureToUserDictionaryFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 251 | Complex |
| `NamedStructureParser::CreateUserNameStructFile(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 96 | Complex |
| `NamedStructureParser::ValidateStructNameAlreadyExists(NamedStructureDictionary*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 76 | Complex |
| `NamedStructureParser::GetUserNameStructDictionaryHandle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 78 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NamedStructureParser::SaveStructureToUserDictionaryFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20NamedStructureParser33SaveStructureToUserDictionaryFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：251 行

```asm
000000000014e55c	sub	sp, sp, #0x100
000000000014e560	stp	x24, x23, [sp, #0xc0]
000000000014e564	stp	x22, x21, [sp, #0xd0]
000000000014e568	stp	x20, x19, [sp, #0xe0]
000000000014e56c	stp	x29, x30, [sp, #0xf0]
000000000014e570	add	x29, sp, #0xf0
000000000014e574	mov	x19, x2
000000000014e578	mov	x20, x1
000000000014e57c	mov	x21, x0
000000000014e580	stp	xzr, xzr, [x29, #-0x48]
000000000014e584	stur	xzr, [x29, #-0x38]
000000000014e588	stp	xzr, xzr, [x29, #-0x60]
000000000014e58c	stur	xzr, [x29, #-0x50]
000000000014e590	stp	xzr, xzr, [sp, #0x70]
000000000014e594	str	xzr, [sp, #0x80]
000000000014e598	stp	xzr, xzr, [sp, #0x60]
000000000014e59c	add	x22, sp, #0x30
000000000014e5a0	add	x8, sp, #0x30
000000000014e5a4	mov	w1, #0x1
000000000014e5a8	bl	__ZN20NamedStructureParser25GetUserNamedStructFilePtrEb
000000000014e5ac	add	x8, sp, #0x48
000000000014e5b0	add	x0, x8, #0x8
000000000014e5b4	add	x23, x22, #0x8
000000000014e5b8	ldp	x22, x8, [sp, #0x30]
000000000014e5bc	stp	xzr, xzr, [sp, #0x30]
000000000014e5c0	stp	xzr, xzr, [sp, #0x48]
000000000014e5c4	stp	x22, x8, [sp, #0x60]
000000000014e5c8	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e5cc	mov	x0, x23
000000000014e5d0	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e5d4	cbz	x22, 0x14e62c
000000000014e5d8	ldr	x8, [x22]
000000000014e5dc	ldr	x9, [x8, #0x30]
000000000014e5e0	add	x8, sp, #0x48
000000000014e5e4	mov	x0, x22
000000000014e5e8	blr	x9
000000000014e5ec	ldrsb	w8, [sp, #0x87]
000000000014e5f0	tbz	w8, #0x1f, 0x14e5fc
000000000014e5f4	ldr	x0, [sp, #0x70]
000000000014e5f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e5fc	ldur	q0, [sp, #0x48]
000000000014e600	str	q0, [sp, #0x70]
000000000014e604	ldr	x8, [sp, #0x58]
000000000014e608	str	x8, [sp, #0x80]
000000000014e60c	add	x1, sp, #0x70
000000000014e610	mov	x0, x21
000000000014e614	bl	__ZN20NamedStructureParser31ValidateAndParseNamedStructFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014e618	cbz	w0, 0x14e69c
000000000014e61c	ldr	x8, [x22]
000000000014e620	ldr	x8, [x8, #0x78]
000000000014e624	mov	x0, x22
000000000014e628	blr	x8
000000000014e62c	add	x8, sp, #0x48
000000000014e630	mov	w0, #0x1
000000000014e634	bl	__Z30GetNamedStructFileSaveLocationb
000000000014e638	add	x22, sp, #0x48
000000000014e63c	add	x1, sp, #0x48
000000000014e640	add	x2, sp, #0x70
000000000014e644	bl	__ZN20NamedStructureParser24CreateUserNameStructFileERKN5boost10shared_ptrI16MacFileReferenceEERNSt3__112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEE
000000000014e648	cbz	w0, 0x14e660
000000000014e64c	add	x8, sp, #0x48
000000000014e650	add	x0, x8, #0x8
000000000014e654	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e658	mov	w22, #0xffff
000000000014e65c	b	0x14e7e8
000000000014e660	mov	w0, #0x48
000000000014e664	bl	0x5759bc ; symbol stub for: __Znwm
000000000014e668	mov	x21, x0
000000000014e66c	str	xzr, [x0, #0x10]
000000000014e670	mov	x8, x0
000000000014e674	str	xzr, [x8, #0x8]!
000000000014e678	str	x8, [x0]
000000000014e67c	movi.2d	v0, #0000000000000000
000000000014e680	stur	q0, [x0, #0x18]
000000000014e684	stur	q0, [x0, #0x28]
000000000014e688	stur	q0, [x0, #0x38]
000000000014e68c	add	x8, sp, #0x48
000000000014e690	add	x0, x8, #0x8
000000000014e694	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e698	b	0x14e6ac
000000000014e69c	ldr	x1, [x21, #0x70]
000000000014e6a0	mov	x0, x21
000000000014e6a4	bl	__ZN20NamedStructureParser22SaveStructToDictionaryEPK9CDXObject
000000000014e6a8	mov	x21, x0
000000000014e6ac	mov	x1, x21
000000000014e6b0	mov	x2, x20
000000000014e6b4	bl	__ZN20NamedStructureParser31ValidateStructNameAlreadyExistsEP24NamedStructureDictionaryRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000014e6b8	mov	x22, x0
000000000014e6bc	mov	w8, #-0x10000
000000000014e6c0	cmp	w8, w0, lsl #16
000000000014e6c4	b.eq	0x14e788
000000000014e6c8	adrp	x1, 1222 ; 0x614000
000000000014e6cc	add	x1, x1, #0xcff ; literal pool for: ""
000000000014e6d0	add	x0, sp, #0x48
000000000014e6d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014e6d8	adrp	x1, 1222 ; 0x614000
000000000014e6dc	add	x1, x1, #0xcff ; literal pool for: ""
000000000014e6e0	add	x0, sp, #0x30
000000000014e6e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014e6e8	adrp	x1, 1222 ; 0x614000
000000000014e6ec	add	x1, x1, #0xcff ; literal pool for: ""
000000000014e6f0	add	x0, sp, #0x18
000000000014e6f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014e6f8	adrp	x1, 1222 ; 0x614000
000000000014e6fc	add	x1, x1, #0xcff ; literal pool for: ""
000000000014e700	mov	x0, sp
000000000014e704	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014e708	sxth	w22, w22
000000000014e70c	add	x2, sp, #0x48
000000000014e710	add	x3, sp, #0x30
000000000014e714	add	x4, sp, #0x18
000000000014e718	mov	x5, sp
000000000014e71c	mov	x1, x22
000000000014e720	mov	w0, #0x1
000000000014e724	bl	__Z11StringAlertssRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
000000000014e728	mov	x23, x0
000000000014e72c	ldrsb	w8, [sp, #0x17]
000000000014e730	tbz	w8, #0x1f, 0x14e73c
000000000014e734	ldr	x0, [sp]
000000000014e738	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e73c	ldrsb	w8, [sp, #0x2f]
000000000014e740	tbz	w8, #0x1f, 0x14e74c
000000000014e744	ldr	x0, [sp, #0x18]
000000000014e748	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e74c	ldrsb	w8, [sp, #0x47]
000000000014e750	tbz	w8, #0x1f, 0x14e75c
000000000014e754	ldr	x0, [sp, #0x30]
000000000014e758	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e75c	ldrsb	w8, [sp, #0x5f]
000000000014e760	tbz	w8, #0x1f, 0x14e76c
000000000014e764	ldr	x0, [sp, #0x48]
000000000014e768	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e76c	cmp	w22, #0x3c6
000000000014e770	b.eq	0x14e79c
000000000014e774	cmp	w22, #0x3c7
000000000014e778	b.ne	0x14e788
000000000014e77c	mov	w8, #0x0
000000000014e780	mov	w22, #0xff80
000000000014e784	b	0x14e790
000000000014e788	mov	w22, #0x0
000000000014e78c	mov	w8, #0x1
000000000014e790	cbz	x21, 0x14e7e8
000000000014e794	cbnz	w8, 0x14e7bc
000000000014e798	b	0x14e7dc
000000000014e79c	mov	w8, #0x0
000000000014e7a0	mov	w22, #0xff80
000000000014e7a4	cbz	x21, 0x14e790
000000000014e7a8	cmp	w23, #0x1
000000000014e7ac	b.ne	0x14e790
000000000014e7b0	mov	x0, x21
000000000014e7b4	mov	x1, x20
000000000014e7b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE14__erase_uniqueIS7_EEmRKT_
000000000014e7bc	mov	x0, x21
000000000014e7c0	mov	x1, x20
000000000014e7c4	mov	x2, x19
000000000014e7c8	bl	__ZN24NamedStructureDictionary15AddToDictionaryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000014e7cc	add	x1, sp, #0x70
000000000014e7d0	mov	x0, x21
000000000014e7d4	bl	__ZN24NamedStructureDictionary32WriteNamedStructDictionaryToFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014e7d8	mov	w22, #0x0
000000000014e7dc	mov	x0, x21
000000000014e7e0	bl	__ZN24NamedStructureDictionaryD2Ev
000000000014e7e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e7e8	add	x8, sp, #0x60
000000000014e7ec	add	x0, x8, #0x8
000000000014e7f0	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e7f4	ldrsb	w8, [sp, #0x87]
000000000014e7f8	tbz	w8, #0x1f, 0x14e804
000000000014e7fc	ldr	x0, [sp, #0x70]
000000000014e800	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e804	sub	x8, x29, #0x60
000000000014e808	str	x8, [sp, #0x70]
000000000014e80c	add	x0, sp, #0x70
000000000014e810	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014e814	sub	x8, x29, #0x48
000000000014e818	stur	x8, [x29, #-0x60]
000000000014e81c	sub	x0, x29, #0x60
000000000014e820	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014e824	sxth	w0, w22
000000000014e828	ldp	x29, x30, [sp, #0xf0]
000000000014e82c	ldp	x20, x19, [sp, #0xe0]
000000000014e830	ldp	x22, x21, [sp, #0xd0]
000000000014e834	ldp	x24, x23, [sp, #0xc0]
000000000014e838	add	sp, sp, #0x100
000000000014e83c	ret
000000000014e840	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000014e844	b	0x14e8c8
000000000014e848	b	0x14e8dc
000000000014e84c	mov	x19, x0
000000000014e850	ldrsb	w8, [sp, #0x17]
000000000014e854	tbz	w8, #0x1f, 0x14e868
000000000014e858	ldr	x0, [sp]
000000000014e85c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e860	b	0x14e868
000000000014e864	mov	x19, x0
000000000014e868	ldrsb	w8, [sp, #0x2f]
000000000014e86c	tbz	w8, #0x1f, 0x14e880
000000000014e870	ldr	x0, [sp, #0x18]
000000000014e874	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e878	b	0x14e880
000000000014e87c	mov	x19, x0
000000000014e880	ldrsb	w8, [sp, #0x47]
000000000014e884	tbz	w8, #0x1f, 0x14e898
000000000014e888	ldr	x0, [sp, #0x30]
000000000014e88c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e890	b	0x14e898
000000000014e894	mov	x19, x0
000000000014e898	ldrsb	w8, [sp, #0x5f]
000000000014e89c	tbz	w8, #0x1f, 0x14e8bc
000000000014e8a0	ldr	x0, [sp, #0x48]
000000000014e8a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e8a8	b	0x14e8bc
000000000014e8ac	b	0x14e8b8
000000000014e8b0	b	0x14e8dc
000000000014e8b4	b	0x14e8dc
000000000014e8b8	mov	x19, x0
000000000014e8bc	mov	x0, x19
000000000014e8c0	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000014e8c4	cbz	x21, 0x14e8f8
000000000014e8c8	mov	x0, x21
000000000014e8cc	bl	__ZN24NamedStructureDictionaryD2Ev
000000000014e8d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e8d4	b	0x14e8f8
000000000014e8d8	b	0x14e8dc
000000000014e8dc	mov	x19, x0
000000000014e8e0	b	0x14e8f0
000000000014e8e4	mov	x19, x0
000000000014e8e8	add	x0, x22, #0x8
000000000014e8ec	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e8f0	mov	x0, x19
000000000014e8f4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000014e8f8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000014e8fc	b	0x14e658
000000000014e900	mov	x19, x0
000000000014e904	add	x8, sp, #0x60
000000000014e908	add	x0, x8, #0x8
000000000014e90c	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e910	ldrsb	w8, [sp, #0x87]
000000000014e914	tbz	w8, #0x1f, 0x14e920
000000000014e918	ldr	x0, [sp, #0x70]
000000000014e91c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e920	sub	x8, x29, #0x60
000000000014e924	str	x8, [sp, #0x70]
000000000014e928	add	x0, sp, #0x70
000000000014e92c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014e930	sub	x8, x29, #0x48
000000000014e934	stur	x8, [x29, #-0x60]
000000000014e938	sub	x0, x29, #0x60
000000000014e93c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014e940	mov	x0, x19
; ... (truncated 1 instructions)
```

### `NamedStructureParser::GetUserNamedStructFilePtr(bool)`

- **符号原名**：`__ZN20NamedStructureParser25GetUserNamedStructFilePtrEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：189 行

```asm
000000000014ddc0	sub	sp, sp, #0xe0
000000000014ddc4	stp	x26, x25, [sp, #0x90]
000000000014ddc8	stp	x24, x23, [sp, #0xa0]
000000000014ddcc	stp	x22, x21, [sp, #0xb0]
000000000014ddd0	stp	x20, x19, [sp, #0xc0]
000000000014ddd4	stp	x29, x30, [sp, #0xd0]
000000000014ddd8	add	x29, sp, #0xd0
000000000014dddc	mov	x0, x1
000000000014dde0	mov	x19, x8
000000000014dde4	stp	xzr, xzr, [x29, #-0x58]
000000000014dde8	stur	xzr, [x29, #-0x48]
000000000014ddec	stp	xzr, xzr, [sp, #0x60]
000000000014ddf0	str	xzr, [sp, #0x70]
000000000014ddf4	stp	xzr, xzr, [x8]
000000000014ddf8	add	x8, sp, #0x50
000000000014ddfc	bl	__Z30GetNamedStructFileSaveLocationb
000000000014de00	ldr	x8, [sp, #0x50]
000000000014de04	cbz	x8, 0x14dfbc
000000000014de08	adrp	x1, 1228 ; 0x619000
000000000014de0c	add	x1, x1, #0xf46 ; literal pool for: "name_struct.xml"
000000000014de10	add	x0, sp, #0x20
000000000014de14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014de18	add	x8, sp, #0x38
000000000014de1c	add	x0, sp, #0x20
000000000014de20	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014de24	ldrsb	w8, [sp, #0x37]
000000000014de28	tbz	w8, #0x1f, 0x14de34
000000000014de2c	ldr	x0, [sp, #0x20]
000000000014de30	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014de34	adrp	x8, 1406 ; 0x6cb000
000000000014de38	ldr	x1, [x8, #0x278]
000000000014de3c	add	x0, sp, #0x20
000000000014de40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014de44	add	x0, sp, #0x50
000000000014de48	add	x1, sp, #0x20
000000000014de4c	sub	x2, x29, #0x58
000000000014de50	bl	__Z28GetFilesCollectionFromFolderRKN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEERNS5_6vectorIS2_NS9_IS2_EEEE
000000000014de54	ldrsb	w8, [sp, #0x37]
000000000014de58	tbz	w8, #0x1f, 0x14de64
000000000014de5c	ldr	x0, [sp, #0x20]
000000000014de60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014de64	ldp	x21, x8, [x29, #-0x58]
000000000014de68	cmp	x21, x8
000000000014de6c	b.eq	0x14dfac
000000000014de70	add	x8, sp, #0x10
000000000014de74	add	x20, x8, #0x8
000000000014de78	add	x22, sp, #0x20
000000000014de7c	add	x23, sp, #0x38
000000000014de80	mov	w24, #0x1
000000000014de84	ldp	x0, x8, [x21]
000000000014de88	stp	x0, x8, [sp, #0x10]
000000000014de8c	cbz	x8, 0x14de98
000000000014de90	add	x8, x8, #0x8
000000000014de94	ldadd	w24, w8, [x8]
000000000014de98	ldr	x8, [x0]
000000000014de9c	ldr	x9, [x8, #0x20]
000000000014dea0	add	x8, sp, #0x20
000000000014dea4	blr	x9
000000000014dea8	ldrb	w9, [sp, #0x37]
000000000014deac	sxtb	w8, w9
000000000014deb0	ldr	x10, [sp, #0x28]
000000000014deb4	cmp	w8, #0x0
000000000014deb8	csel	x11, x10, x9, lt
000000000014debc	ldrb	w10, [sp, #0x4f]
000000000014dec0	sxtb	w9, w10
000000000014dec4	ldr	x12, [sp, #0x40]
000000000014dec8	cmp	w9, #0x0
000000000014decc	csel	x10, x12, x10, lt
000000000014ded0	cmp	x11, x10
000000000014ded4	b.ne	0x14df18
000000000014ded8	cbz	x11, 0x14df48
000000000014dedc	ldr	x10, [sp, #0x38]
000000000014dee0	cmp	w9, #0x0
000000000014dee4	csel	x9, x10, x23, lt
000000000014dee8	ldr	x10, [sp, #0x20]
000000000014deec	cmp	w8, #0x0
000000000014def0	csel	x10, x10, x22, lt
000000000014def4	sub	x11, x11, #0x1
000000000014def8	ldrh	w12, [x10], #0x2
000000000014defc	ldrh	w13, [x9], #0x2
000000000014df00	cmp	w13, w12
000000000014df04	cset	w25, eq
000000000014df08	ccmp	x11, #0x0, #0x4, eq
000000000014df0c	sub	x11, x11, #0x1
000000000014df10	b.ne	0x14def8
000000000014df14	b	0x14df1c
000000000014df18	mov	w25, #0x0
000000000014df1c	tbz	w8, #0x1f, 0x14df28
000000000014df20	ldr	x0, [sp, #0x20]
000000000014df24	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014df28	cbnz	w25, 0x14df54
000000000014df2c	mov	x0, x20
000000000014df30	bl	__ZN5boost6detail12shared_countD2Ev
000000000014df34	add	x21, x21, #0x10
000000000014df38	ldur	x8, [x29, #-0x50]
000000000014df3c	cmp	x21, x8
000000000014df40	b.ne	0x14de84
000000000014df44	b	0x14dfac
000000000014df48	mov	w25, #0x1
000000000014df4c	tbz	w8, #0x1f, 0x14df28
000000000014df50	b	0x14df20
000000000014df54	mov	w0, #0xb8
000000000014df58	bl	0x5759bc ; symbol stub for: __Znwm
000000000014df5c	mov	x22, x0
000000000014df60	mov	x1, x21
000000000014df64	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000014df68	mov	x21, sp
000000000014df6c	mov	x0, sp
000000000014df70	mov	x1, x22
000000000014df74	bl	__ZN5boost10shared_ptrI6CwFileEC2IS1_EEPT_
000000000014df78	add	x8, sp, #0x20
000000000014df7c	add	x0, x8, #0x8
000000000014df80	add	x21, x21, #0x8
000000000014df84	ldp	x8, x9, [sp]
000000000014df88	stp	xzr, xzr, [sp]
000000000014df8c	ldp	x10, x11, [x19]
000000000014df90	stp	x8, x9, [x19]
000000000014df94	stp	x10, x11, [sp, #0x20]
000000000014df98	bl	__ZN5boost6detail12shared_countD2Ev
000000000014df9c	mov	x0, x21
000000000014dfa0	bl	__ZN5boost6detail12shared_countD2Ev
000000000014dfa4	mov	x0, x20
000000000014dfa8	bl	__ZN5boost6detail12shared_countD2Ev
000000000014dfac	ldrsb	w8, [sp, #0x4f]
000000000014dfb0	tbz	w8, #0x1f, 0x14dfbc
000000000014dfb4	ldr	x0, [sp, #0x38]
000000000014dfb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014dfbc	add	x8, sp, #0x50
000000000014dfc0	add	x0, x8, #0x8
000000000014dfc4	bl	__ZN5boost6detail12shared_countD2Ev
000000000014dfc8	add	x8, sp, #0x60
000000000014dfcc	str	x8, [sp, #0x38]
000000000014dfd0	add	x0, sp, #0x38
000000000014dfd4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014dfd8	sub	x8, x29, #0x58
000000000014dfdc	str	x8, [sp, #0x60]
000000000014dfe0	add	x0, sp, #0x60
000000000014dfe4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014dfe8	ldp	x29, x30, [sp, #0xd0]
000000000014dfec	ldp	x20, x19, [sp, #0xc0]
000000000014dff0	ldp	x22, x21, [sp, #0xb0]
000000000014dff4	ldp	x24, x23, [sp, #0xa0]
000000000014dff8	ldp	x26, x25, [sp, #0x90]
000000000014dffc	add	sp, sp, #0xe0
000000000014e000	ret
000000000014e004	mov	x21, x0
000000000014e008	mov	x0, x22
000000000014e00c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e010	b	0x14e060
000000000014e014	b	0x14e05c
000000000014e018	mov	x21, x0
000000000014e01c	ldrsb	w8, [sp, #0x37]
000000000014e020	tbz	w8, #0x1f, 0x14e068
000000000014e024	ldr	x0, [sp, #0x20]
000000000014e028	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e02c	b	0x14e068
000000000014e030	mov	x21, x0
000000000014e034	b	0x14e068
000000000014e038	mov	x21, x0
000000000014e03c	ldrsb	w8, [sp, #0x37]
000000000014e040	tbz	w8, #0x1f, 0x14e078
000000000014e044	ldr	x0, [sp, #0x20]
000000000014e048	b	0x14e074
000000000014e04c	mov	x21, x0
000000000014e050	b	0x14e078
000000000014e054	mov	x21, x0
000000000014e058	b	0x14e084
000000000014e05c	mov	x21, x0
000000000014e060	mov	x0, x20
000000000014e064	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e068	ldrsb	w8, [sp, #0x4f]
000000000014e06c	tbz	w8, #0x1f, 0x14e078
000000000014e070	ldr	x0, [sp, #0x38]
000000000014e074	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e078	add	x8, sp, #0x50
000000000014e07c	add	x0, x8, #0x8
000000000014e080	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e084	add	x0, x19, #0x8
000000000014e088	bl	__ZN5boost6detail12shared_countD2Ev
000000000014e08c	add	x8, sp, #0x60
000000000014e090	str	x8, [sp, #0x38]
000000000014e094	add	x0, sp, #0x38
000000000014e098	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014e09c	sub	x8, x29, #0x58
000000000014e0a0	str	x8, [sp, #0x60]
000000000014e0a4	add	x0, sp, #0x60
000000000014e0a8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014e0ac	mov	x0, x21
000000000014e0b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NamedStructureParser::GetSmilesString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN20NamedStructureParser15GetSmilesStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：177 行

```asm
000000000014e298	sub	sp, sp, #0xc0
000000000014e29c	stp	x26, x25, [sp, #0x70]
000000000014e2a0	stp	x24, x23, [sp, #0x80]
000000000014e2a4	stp	x22, x21, [sp, #0x90]
000000000014e2a8	stp	x20, x19, [sp, #0xa0]
000000000014e2ac	stp	x29, x30, [sp, #0xb0]
000000000014e2b0	add	x29, sp, #0xb0
000000000014e2b4	mov	x21, x2
000000000014e2b8	mov	x22, x0
000000000014e2bc	mov	x20, x8
000000000014e2c0	stur	wzr, [x29, #-0x4d]
000000000014e2c4	stur	wzr, [x29, #-0x50]
000000000014e2c8	ldrsb	w8, [x1, #0x17]
000000000014e2cc	tbnz	w8, #0x1f, 0x14e2e4
000000000014e2d0	ldr	q0, [x1]
000000000014e2d4	str	q0, [sp, #0x40]
000000000014e2d8	ldr	x8, [x1, #0x10]
000000000014e2dc	str	x8, [sp, #0x50]
000000000014e2e0	b	0x14e2f4
000000000014e2e4	ldp	x8, x2, [x1]
000000000014e2e8	add	x0, sp, #0x40
000000000014e2ec	mov	x1, x8
000000000014e2f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000014e2f4	add	x0, sp, #0x40
000000000014e2f8	mov	x1, #0x0
000000000014e2fc	bl	0x57424c ; symbol stub for: __ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000014e300	add	x0, sp, #0x40
000000000014e304	mov	x1, #0x0
000000000014e308	bl	0x574258 ; symbol stub for: __ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000014e30c	add	x0, sp, #0x40
000000000014e310	mov	w1, #0x20
000000000014e314	bl	0x574348 ; symbol stub for: __ZN2cs21str_removeExtraSpacesERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEc
000000000014e318	ldrsb	w8, [sp, #0x57]
000000000014e31c	tbnz	w8, #0x1f, 0x14e334
000000000014e320	ldr	q0, [sp, #0x40]
000000000014e324	str	q0, [sp, #0x20]
000000000014e328	ldr	x8, [sp, #0x50]
000000000014e32c	str	x8, [sp, #0x30]
000000000014e330	b	0x14e340
000000000014e334	ldp	x1, x2, [sp, #0x40]
000000000014e338	add	x0, sp, #0x20
000000000014e33c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000014e340	mov	x19, #0x0
000000000014e344	mov	w24, #0x0
000000000014e348	add	x8, sp, #0x8
000000000014e34c	add	x25, x8, #0x10
000000000014e350	mov	x23, #-0x1
000000000014e354	add	x0, sp, #0x20
000000000014e358	mov	x1, #0x0
000000000014e35c	bl	0x57424c ; symbol stub for: __ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000014e360	add	x0, sp, #0x20
000000000014e364	mov	x1, #0x0
000000000014e368	bl	0x574258 ; symbol stub for: __ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000014e36c	add	x8, sp, #0x8
000000000014e370	add	x1, sp, #0x20
000000000014e374	mov	x0, x22
000000000014e378	bl	__ZN20NamedStructureParser23GetSmilesFromDictionaryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014e37c	tbz	w24, #0x7, 0x14e388
000000000014e380	mov	x0, x19
000000000014e384	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e388	ldp	x19, x26, [sp, #0x8]
000000000014e38c	ldr	w8, [x25]
000000000014e390	stur	w8, [x29, #-0x50]
000000000014e394	ldur	w8, [x25, #0x3]
000000000014e398	stur	w8, [x29, #-0x4d]
000000000014e39c	ldrb	w8, [sp, #0x1f]
000000000014e3a0	sxtb	w24, w8
000000000014e3a4	cmp	w24, #0x0
000000000014e3a8	csel	x8, x26, x8, lt
000000000014e3ac	cbnz	x8, 0x14e408
000000000014e3b0	add	x0, sp, #0x20
000000000014e3b4	mov	w1, #0x20
000000000014e3b8	mov	x2, #-0x1
000000000014e3bc	bl	0x5752e4 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5rfindEcm
000000000014e3c0	cmn	x0, #0x1
000000000014e3c4	b.eq	0x14e4a8
000000000014e3c8	mov	x23, x0
000000000014e3cc	add	x0, sp, #0x8
000000000014e3d0	add	x1, sp, #0x20
000000000014e3d4	sub	x4, x29, #0x48
000000000014e3d8	mov	x2, #0x0
000000000014e3dc	mov	x3, x23
000000000014e3e0	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000014e3e4	ldrsb	w8, [sp, #0x37]
000000000014e3e8	tbz	w8, #0x1f, 0x14e3f4
000000000014e3ec	ldr	x0, [sp, #0x20]
000000000014e3f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e3f4	ldur	q0, [sp, #0x8]
000000000014e3f8	str	q0, [sp, #0x20]
000000000014e3fc	ldr	x8, [sp, #0x18]
000000000014e400	str	x8, [sp, #0x30]
000000000014e404	b	0x14e354
000000000014e408	cmn	x23, #0x1
000000000014e40c	b.eq	0x14e484
000000000014e410	ldrb	w8, [sp, #0x37]
000000000014e414	sxtb	w9, w8
000000000014e418	ldr	x10, [sp, #0x28]
000000000014e41c	cmp	w9, #0x0
000000000014e420	csel	x2, x10, x8, lt
000000000014e424	ldrb	w8, [sp, #0x57]
000000000014e428	sxtb	w9, w8
000000000014e42c	ldr	x10, [sp, #0x48]
000000000014e430	cmp	w9, #0x0
000000000014e434	csel	x8, x10, x8, lt
000000000014e438	sub	x3, x8, #0x1
000000000014e43c	add	x0, sp, #0x8
000000000014e440	add	x1, sp, #0x40
000000000014e444	sub	x4, x29, #0x48
000000000014e448	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000014e44c	ldrsb	w8, [x21, #0x17]
000000000014e450	tbz	w8, #0x1f, 0x14e45c
000000000014e454	ldr	x0, [x21]
000000000014e458	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e45c	ldur	q0, [sp, #0x8]
000000000014e460	str	q0, [x21]
000000000014e464	ldr	x8, [sp, #0x18]
000000000014e468	str	x8, [x21, #0x10]
000000000014e46c	mov	x0, x21
000000000014e470	mov	x1, #0x0
000000000014e474	bl	0x57424c ; symbol stub for: __ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000014e478	mov	x0, x21
000000000014e47c	mov	x1, #0x0
000000000014e480	bl	0x574258 ; symbol stub for: __ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000014e484	stp	x19, x26, [x20]
000000000014e488	ldur	w8, [x29, #-0x50]
000000000014e48c	str	w8, [x20, #0x10]
000000000014e490	ldur	w8, [x29, #-0x4d]
000000000014e494	stur	w8, [x20, #0x13]
000000000014e498	strb	w24, [x20, #0x17]
000000000014e49c	mov	x19, #0x0
000000000014e4a0	mov	w24, #0x0
000000000014e4a4	b	0x14e4b0
000000000014e4a8	stp	xzr, xzr, [x20]
000000000014e4ac	str	xzr, [x20, #0x10]
000000000014e4b0	ldrsb	w8, [sp, #0x37]
000000000014e4b4	tbz	w8, #0x1f, 0x14e4c0
000000000014e4b8	ldr	x0, [sp, #0x20]
000000000014e4bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e4c0	ldrsb	w8, [sp, #0x57]
000000000014e4c4	tbnz	w8, #0x1f, 0x14e4e8
000000000014e4c8	tbnz	w24, #0x1f, 0x14e4f4
000000000014e4cc	ldp	x29, x30, [sp, #0xb0]
000000000014e4d0	ldp	x20, x19, [sp, #0xa0]
000000000014e4d4	ldp	x22, x21, [sp, #0x90]
000000000014e4d8	ldp	x24, x23, [sp, #0x80]
000000000014e4dc	ldp	x26, x25, [sp, #0x70]
000000000014e4e0	add	sp, sp, #0xc0
000000000014e4e4	ret
000000000014e4e8	ldr	x0, [sp, #0x40]
000000000014e4ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e4f0	tbz	w24, #0x1f, 0x14e4cc
000000000014e4f4	mov	x0, x19
000000000014e4f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e4fc	b	0x14e4cc
000000000014e500	b	0x14e524
000000000014e504	b	0x14e50c
000000000014e508	b	0x14e524
000000000014e50c	mov	x20, x0
000000000014e510	mov	x19, #0x0
000000000014e514	mov	w24, #0x0
000000000014e518	b	0x14e538
000000000014e51c	b	0x14e524
000000000014e520	b	0x14e524
000000000014e524	mov	x20, x0
000000000014e528	ldrsb	w8, [sp, #0x37]
000000000014e52c	tbz	w8, #0x1f, 0x14e538
000000000014e530	ldr	x0, [sp, #0x20]
000000000014e534	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e538	ldrsb	w8, [sp, #0x57]
000000000014e53c	tbz	w8, #0x1f, 0x14e548
000000000014e540	ldr	x0, [sp, #0x40]
000000000014e544	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e548	tbz	w24, #0x7, 0x14e554
000000000014e54c	mov	x0, x19
000000000014e550	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e554	mov	x0, x20
000000000014e558	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NamedStructureParser::GetSmilesFromUserNamedStructLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20NamedStructureParser35GetSmilesFromUserNamedStructLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：175 行

```asm
000000000014db04	sub	sp, sp, #0xa0
000000000014db08	stp	x26, x25, [sp, #0x50]
000000000014db0c	stp	x24, x23, [sp, #0x60]
000000000014db10	stp	x22, x21, [sp, #0x70]
000000000014db14	stp	x20, x19, [sp, #0x80]
000000000014db18	stp	x29, x30, [sp, #0x90]
000000000014db1c	add	x29, sp, #0x90
000000000014db20	mov	x21, x1
000000000014db24	mov	x22, x0
000000000014db28	mov	x19, x8
000000000014db2c	stp	xzr, xzr, [sp, #0x40]
000000000014db30	mov	x20, sp
000000000014db34	mov	x8, sp
000000000014db38	mov	w1, #0x0
000000000014db3c	bl	__ZN20NamedStructureParser25GetUserNamedStructFilePtrEb
000000000014db40	add	x8, sp, #0x28
000000000014db44	add	x0, x8, #0x8
000000000014db48	add	x24, x20, #0x8
000000000014db4c	ldp	x23, x8, [sp]
000000000014db50	stp	xzr, xzr, [sp]
000000000014db54	stp	xzr, xzr, [sp, #0x28]
000000000014db58	add	x9, sp, #0x40
000000000014db5c	add	x20, x9, #0x8
000000000014db60	stp	x23, x8, [sp, #0x40]
000000000014db64	bl	__ZN5boost6detail12shared_countD2Ev
000000000014db68	mov	x0, x24
000000000014db6c	bl	__ZN5boost6detail12shared_countD2Ev
000000000014db70	cbz	x23, 0x14dba8
000000000014db74	ldr	x8, [x23]
000000000014db78	ldr	x9, [x8, #0x30]
000000000014db7c	add	x8, sp, #0x28
000000000014db80	mov	x0, x23
000000000014db84	blr	x9
000000000014db88	add	x1, sp, #0x28
000000000014db8c	mov	x0, x22
000000000014db90	bl	__ZN20NamedStructureParser31ValidateAndParseNamedStructFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014db94	cbz	w0, 0x14dbbc
000000000014db98	stp	xzr, xzr, [x19]
000000000014db9c	mov	w23, #0x1
000000000014dba0	str	xzr, [x19, #0x10]
000000000014dba4	b	0x14dd20
000000000014dba8	stp	xzr, xzr, [x19]
000000000014dbac	str	xzr, [x19, #0x10]
000000000014dbb0	mov	x0, x20
000000000014dbb4	bl	__ZN5boost6detail12shared_countD2Ev
000000000014dbb8	b	0x14dd44
000000000014dbbc	ldr	x0, [x22, #0x70]
000000000014dbc0	bl	0x575278 ; symbol stub for: __ZNK9CDXObject16ContainedObjectsEv
000000000014dbc4	stp	x0, x1, [sp, #0x18]
000000000014dbc8	add	x0, sp, #0x18
000000000014dbcc	bl	0x574c48 ; symbol stub for: __ZNK15CDXObjectsRange4sizeEv
000000000014dbd0	cbz	w0, 0x14db98
000000000014dbd4	ldp	x25, x8, [sp, #0x18]
000000000014dbd8	cmp	x25, x8
000000000014dbdc	b.eq	0x14dd1c
000000000014dbe0	ldr	x23, [x25, #0x28]
000000000014dbe4	cbz	x23, 0x14dce0
000000000014dbe8	ldr	x8, [x23]
000000000014dbec	ldr	x8, [x8, #0x60]
000000000014dbf0	mov	x0, x23
000000000014dbf4	blr	x8
000000000014dbf8	cmp	w0, #0x3e9
000000000014dbfc	b.ne	0x14dce0
000000000014dc00	mov	x8, sp
000000000014dc04	mov	x0, x22
000000000014dc08	mov	x1, x23
000000000014dc0c	mov	w2, #0x7d0
000000000014dc10	bl	__ZNK18NamedStructureBase17getAttributeValueEP9CDXObjecti
000000000014dc14	ldrb	w9, [sp, #0x17]
000000000014dc18	sxtb	w8, w9
000000000014dc1c	ldr	x10, [sp, #0x8]
000000000014dc20	cmp	w8, #0x0
000000000014dc24	csel	x2, x10, x9, lt
000000000014dc28	ldrb	w11, [x21, #0x17]
000000000014dc2c	sxtb	w10, w11
000000000014dc30	ldr	x12, [x21, #0x8]
000000000014dc34	cmp	w10, #0x0
000000000014dc38	csel	x11, x12, x11, lt
000000000014dc3c	cmp	x2, x11
000000000014dc40	b.ne	0x14dc80
000000000014dc44	ldr	x11, [x21]
000000000014dc48	cmp	w10, #0x0
000000000014dc4c	csel	x1, x11, x21, lt
000000000014dc50	tbnz	w8, #0x1f, 0x14dc94
000000000014dc54	cbz	x2, 0x14dcb0
000000000014dc58	mov	x10, sp
000000000014dc5c	ldrb	w11, [x10]
000000000014dc60	ldrb	w12, [x1]
000000000014dc64	cmp	w11, w12
000000000014dc68	b.ne	0x14dc80
000000000014dc6c	add	x10, x10, #0x1
000000000014dc70	add	x1, x1, #0x1
000000000014dc74	subs	x9, x9, #0x1
000000000014dc78	b.ne	0x14dc5c
000000000014dc7c	b	0x14dcb0
000000000014dc80	mov	w23, #0x0
000000000014dc84	mov	w24, #0x1
000000000014dc88	tbnz	w8, #0x7, 0x14dcd4
000000000014dc8c	cbnz	w24, 0x14dce0
000000000014dc90	b	0x14dd20
000000000014dc94	ldr	x24, [sp]
000000000014dc98	mov	x0, x24
000000000014dc9c	bl	0x575e84 ; symbol stub for: _memcmp
000000000014dca0	cbz	w0, 0x14dcb0
000000000014dca4	mov	x0, x24
000000000014dca8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014dcac	b	0x14dce0
000000000014dcb0	mov	x8, x19
000000000014dcb4	mov	x0, x22
000000000014dcb8	mov	x1, x23
000000000014dcbc	mov	w2, #0x7d1
000000000014dcc0	bl	__ZNK18NamedStructureBase17getAttributeValueEP9CDXObjecti
000000000014dcc4	mov	w24, #0x0
000000000014dcc8	mov	w23, #0x1
000000000014dccc	ldrb	w8, [sp, #0x17]
000000000014dcd0	tbz	w8, #0x7, 0x14dc8c
000000000014dcd4	ldr	x0, [sp]
000000000014dcd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014dcdc	tbz	w24, #0x0, 0x14dd20
000000000014dce0	ldr	x9, [x25, #0x8]
000000000014dce4	cbz	x9, 0x14dcf8
000000000014dce8	mov	x8, x9
000000000014dcec	ldr	x9, [x9]
000000000014dcf0	cbnz	x9, 0x14dce8
000000000014dcf4	b	0x14dd0c
000000000014dcf8	ldr	x8, [x25, #0x10]
000000000014dcfc	ldr	x9, [x8]
000000000014dd00	cmp	x9, x25
000000000014dd04	mov	x25, x8
000000000014dd08	b.ne	0x14dcf8
000000000014dd0c	ldr	x9, [sp, #0x20]
000000000014dd10	mov	x25, x8
000000000014dd14	cmp	x8, x9
000000000014dd18	b.ne	0x14dbe0
000000000014dd1c	mov	w23, #0x0
000000000014dd20	ldrsb	w8, [sp, #0x3f]
000000000014dd24	tbz	w8, #0x1f, 0x14dd30
000000000014dd28	ldr	x0, [sp, #0x28]
000000000014dd2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014dd30	mov	x0, x20
000000000014dd34	bl	__ZN5boost6detail12shared_countD2Ev
000000000014dd38	cbnz	w23, 0x14dd44
000000000014dd3c	stp	xzr, xzr, [x19]
000000000014dd40	str	xzr, [x19, #0x10]
000000000014dd44	ldp	x29, x30, [sp, #0x90]
000000000014dd48	ldp	x20, x19, [sp, #0x80]
000000000014dd4c	ldp	x22, x21, [sp, #0x70]
000000000014dd50	ldp	x24, x23, [sp, #0x60]
000000000014dd54	ldp	x26, x25, [sp, #0x50]
000000000014dd58	add	sp, sp, #0xa0
000000000014dd5c	ret
000000000014dd60	mov	x20, x0
000000000014dd64	ldrsb	w8, [sp, #0x17]
000000000014dd68	tbz	w8, #0x1f, 0x14dd94
000000000014dd6c	ldr	x0, [sp]
000000000014dd70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014dd74	b	0x14dd94
000000000014dd78	b	0x14dd90
000000000014dd7c	b	0x14dd90
000000000014dd80	b	0x14dd88
000000000014dd84	b	0x14dd90
000000000014dd88	mov	x20, x0
000000000014dd8c	b	0x14dda4
000000000014dd90	mov	x20, x0
000000000014dd94	ldrsb	w8, [sp, #0x3f]
000000000014dd98	tbz	w8, #0x1f, 0x14dda4
000000000014dd9c	ldr	x0, [sp, #0x28]
000000000014dda0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014dda4	add	x8, sp, #0x40
000000000014dda8	add	x0, x8, #0x8
000000000014ddac	bl	__ZN5boost6detail12shared_countD2Ev
000000000014ddb0	mov	x0, x20
000000000014ddb4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000014ddb8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000014ddbc	b	0x14dd3c
```

### `NamedStructureParser::LoadNamedStructFilesFromFolder()`

- **符号原名**：`__ZN20NamedStructureParser30LoadNamedStructFilesFromFolderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
000000000014d588	sub	sp, sp, #0xa0
000000000014d58c	stp	x24, x23, [sp, #0x60]
000000000014d590	stp	x22, x21, [sp, #0x70]
000000000014d594	stp	x20, x19, [sp, #0x80]
000000000014d598	stp	x29, x30, [sp, #0x90]
000000000014d59c	add	x29, sp, #0x90
000000000014d5a0	mov	x19, x0
000000000014d5a4	adrp	x8, 1406 ; 0x6cb000
000000000014d5a8	ldr	x1, [x8, #0x278]
000000000014d5ac	add	x0, sp, #0x30
000000000014d5b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014d5b4	add	x8, sp, #0x48
000000000014d5b8	add	x0, sp, #0x30
000000000014d5bc	bl	__Z22GetNamedStructureFilesRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000014d5c0	ldrsb	w8, [sp, #0x47]
000000000014d5c4	tbz	w8, #0x1f, 0x14d5d0
000000000014d5c8	ldr	x0, [sp, #0x30]
000000000014d5cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d5d0	ldp	x21, x8, [sp, #0x48]
000000000014d5d4	cmp	x21, x8
000000000014d5d8	b.eq	0x14d6f8
000000000014d5dc	mov	x23, #0x616e
000000000014d5e0	movk	x23, #0x656d, lsl #16
000000000014d5e4	movk	x23, #0x735f, lsl #32
000000000014d5e8	movk	x23, #0x7274, lsl #48
000000000014d5ec	mov	x24, #0x7572
000000000014d5f0	movk	x24, #0x7463, lsl #16
000000000014d5f4	movk	x24, #0x782e, lsl #32
000000000014d5f8	movk	x24, #0x6c6d, lsl #48
000000000014d5fc	add	x8, sp, #0x20
000000000014d600	add	x20, x8, #0x8
000000000014d604	mov	w0, #0xb8
000000000014d608	bl	0x5759bc ; symbol stub for: __Znwm
000000000014d60c	mov	x22, x0
000000000014d610	mov	x1, x21
000000000014d614	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000014d618	add	x0, sp, #0x20
000000000014d61c	mov	x1, x22
000000000014d620	bl	__ZN5boost10shared_ptrI6CwFileEC2IS1_EEPT_
000000000014d624	ldr	x0, [sp, #0x20]
000000000014d628	ldr	x8, [x0]
000000000014d62c	ldr	x9, [x8, #0x30]
000000000014d630	add	x8, sp, #0x30
000000000014d634	blr	x9
000000000014d638	ldr	x0, [sp, #0x20]
000000000014d63c	add	x8, sp, #0x8
000000000014d640	bl	__ZNK13FileInterface14GetDisplayNameEv
000000000014d644	ldrsb	w8, [sp, #0x1f]
000000000014d648	tbnz	w8, #0x1f, 0x14d670
000000000014d64c	cmp	w8, #0xf
000000000014d650	b.ne	0x14d6a0
000000000014d654	ldr	x8, [sp, #0x8]
000000000014d658	eor	x8, x8, x23
000000000014d65c	ldur	x9, [sp, #0xf]
000000000014d660	eor	x9, x9, x24
000000000014d664	orr	x8, x8, x9
000000000014d668	cbnz	x8, 0x14d6a0
000000000014d66c	b	0x14d6d0
000000000014d670	ldp	x0, x8, [sp, #0x8]
000000000014d674	cmp	x8, #0xf
000000000014d678	b.ne	0x14d69c
000000000014d67c	ldr	x8, [x0]
000000000014d680	eor	x8, x8, x23
000000000014d684	ldur	x9, [x0, #0x7]
000000000014d688	eor	x9, x9, x24
000000000014d68c	orr	x22, x8, x9
000000000014d690	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d694	cbnz	x22, 0x14d6a0
000000000014d698	b	0x14d6d0
000000000014d69c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d6a0	add	x1, sp, #0x30
000000000014d6a4	mov	x0, x19
000000000014d6a8	bl	__ZN20NamedStructureParser31ValidateAndParseNamedStructFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014d6ac	cbnz	w0, 0x14d6d0
000000000014d6b0	ldr	x1, [x19, #0x70]
000000000014d6b4	mov	x0, x19
000000000014d6b8	bl	__ZN20NamedStructureParser22SaveStructToDictionaryEPK9CDXObject
000000000014d6bc	mov	x1, x0
000000000014d6c0	cbz	x1, 0x14d6d0
000000000014d6c4	add	x2, sp, #0x30
000000000014d6c8	mov	x0, x19
000000000014d6cc	bl	__ZN20NamedStructureParser20AddDictionaryToArrayEP24NamedStructureDictionaryRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000014d6d0	ldrsb	w8, [sp, #0x47]
000000000014d6d4	tbz	w8, #0x1f, 0x14d6e0
000000000014d6d8	ldr	x0, [sp, #0x30]
000000000014d6dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d6e0	mov	x0, x20
000000000014d6e4	bl	__ZN5boost6detail12shared_countD2Ev
000000000014d6e8	add	x21, x21, #0x10
000000000014d6ec	ldr	x8, [sp, #0x50]
000000000014d6f0	cmp	x21, x8
000000000014d6f4	b.ne	0x14d604
000000000014d6f8	add	x8, sp, #0x48
000000000014d6fc	str	x8, [sp, #0x30]
000000000014d700	add	x0, sp, #0x30
000000000014d704	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014d708	mov	w8, #0x0
000000000014d70c	sxth	w0, w8
000000000014d710	ldp	x29, x30, [sp, #0x90]
000000000014d714	ldp	x20, x19, [sp, #0x80]
000000000014d718	ldp	x22, x21, [sp, #0x70]
000000000014d71c	ldp	x24, x23, [sp, #0x60]
000000000014d720	add	sp, sp, #0xa0
000000000014d724	ret
000000000014d728	mov	x19, x0
000000000014d72c	ldrsb	w8, [sp, #0x47]
000000000014d730	tbz	w8, #0x1f, 0x14d79c
000000000014d734	ldr	x0, [sp, #0x30]
000000000014d738	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d73c	b	0x14d79c
000000000014d740	mov	x19, x0
000000000014d744	b	0x14d79c
000000000014d748	b	0x14d750
000000000014d74c	b	0x14d750
000000000014d750	mov	x19, x0
000000000014d754	ldrsb	w8, [sp, #0x47]
000000000014d758	tbz	w8, #0x1f, 0x14d76c
000000000014d75c	ldr	x0, [sp, #0x30]
000000000014d760	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d764	b	0x14d76c
000000000014d768	mov	x19, x0
000000000014d76c	mov	x0, x20
000000000014d770	bl	__ZN5boost6detail12shared_countD2Ev
000000000014d774	b	0x14d78c
000000000014d778	mov	x19, x0
000000000014d77c	mov	x0, x22
000000000014d780	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d784	b	0x14d78c
000000000014d788	mov	x19, x0
000000000014d78c	add	x8, sp, #0x48
000000000014d790	str	x8, [sp, #0x30]
000000000014d794	add	x0, sp, #0x30
000000000014d798	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014d79c	mov	x0, x19
000000000014d7a0	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000014d7a4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000014d7a8	mov	w8, #0xffff
000000000014d7ac	b	0x14d70c
```

### `NamedStructureParser::SaveStructToDictionary(CDXObject const*)`

- **符号原名**：`__ZN20NamedStructureParser22SaveStructToDictionaryEPK9CDXObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
000000000014d850	sub	sp, sp, #0x70
000000000014d854	stp	x22, x21, [sp, #0x40]
000000000014d858	stp	x20, x19, [sp, #0x50]
000000000014d85c	stp	x29, x30, [sp, #0x60]
000000000014d860	add	x29, sp, #0x60
000000000014d864	mov	x20, x0
000000000014d868	mov	x0, x1
000000000014d86c	bl	0x575278 ; symbol stub for: __ZNK9CDXObject16ContainedObjectsEv
000000000014d870	stp	x0, x1, [sp, #0x30]
000000000014d874	add	x0, sp, #0x30
000000000014d878	bl	0x574c48 ; symbol stub for: __ZNK15CDXObjectsRange4sizeEv
000000000014d87c	cbz	w0, 0x14d9a8
000000000014d880	ldp	x22, x8, [sp, #0x30]
000000000014d884	cmp	x22, x8
000000000014d888	b.eq	0x14d9a8
000000000014d88c	mov	x19, #0x0
000000000014d890	ldr	x21, [x22, #0x28]
000000000014d894	cbz	x21, 0x14d968
000000000014d898	ldr	x8, [x21]
000000000014d89c	ldr	x8, [x8, #0x60]
000000000014d8a0	mov	x0, x21
000000000014d8a4	blr	x8
000000000014d8a8	cmp	w0, #0x3e9
000000000014d8ac	b.ne	0x14d968
000000000014d8b0	add	x8, sp, #0x18
000000000014d8b4	mov	x0, x20
000000000014d8b8	mov	x1, x21
000000000014d8bc	mov	w2, #0x7d0
000000000014d8c0	bl	__ZNK18NamedStructureBase17getAttributeValueEP9CDXObjecti
000000000014d8c4	ldrb	w9, [sp, #0x2f]
000000000014d8c8	sxtb	w8, w9
000000000014d8cc	ldr	x10, [sp, #0x20]
000000000014d8d0	cmp	w8, #0x0
000000000014d8d4	csel	x9, x10, x9, lt
000000000014d8d8	cbz	x9, 0x14d95c
000000000014d8dc	mov	x8, sp
000000000014d8e0	mov	x0, x20
000000000014d8e4	mov	x1, x21
000000000014d8e8	mov	w2, #0x7d1
000000000014d8ec	bl	__ZNK18NamedStructureBase17getAttributeValueEP9CDXObjecti
000000000014d8f0	ldrb	w9, [sp, #0x17]
000000000014d8f4	sxtb	w8, w9
000000000014d8f8	ldr	x10, [sp, #0x8]
000000000014d8fc	cmp	w8, #0x0
000000000014d900	csel	x9, x10, x9, lt
000000000014d904	cbz	x9, 0x14d94c
000000000014d908	cbnz	x19, 0x14d938
000000000014d90c	mov	w0, #0x48
000000000014d910	bl	0x5759bc ; symbol stub for: __Znwm
000000000014d914	mov	x8, x0
000000000014d918	str	xzr, [x8, #0x8]!
000000000014d91c	str	xzr, [x0, #0x10]
000000000014d920	str	x8, [x0]
000000000014d924	movi.2d	v0, #0000000000000000
000000000014d928	stur	q0, [x0, #0x18]
000000000014d92c	stur	q0, [x0, #0x28]
000000000014d930	stur	q0, [x0, #0x38]
000000000014d934	mov	x19, x0
000000000014d938	add	x1, sp, #0x18
000000000014d93c	mov	x2, sp
000000000014d940	mov	x0, x19
000000000014d944	bl	__ZN24NamedStructureDictionary15AddToDictionaryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000014d948	ldrb	w8, [sp, #0x17]
000000000014d94c	tbz	w8, #0x7, 0x14d958
000000000014d950	ldr	x0, [sp]
000000000014d954	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d958	ldrb	w8, [sp, #0x2f]
000000000014d95c	tbz	w8, #0x7, 0x14d968
000000000014d960	ldr	x0, [sp, #0x18]
000000000014d964	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d968	ldr	x9, [x22, #0x8]
000000000014d96c	cbz	x9, 0x14d980
000000000014d970	mov	x8, x9
000000000014d974	ldr	x9, [x9]
000000000014d978	cbnz	x9, 0x14d970
000000000014d97c	b	0x14d994
000000000014d980	ldr	x8, [x22, #0x10]
000000000014d984	ldr	x9, [x8]
000000000014d988	cmp	x9, x22
000000000014d98c	mov	x22, x8
000000000014d990	b.ne	0x14d980
000000000014d994	ldr	x9, [sp, #0x38]
000000000014d998	mov	x22, x8
000000000014d99c	cmp	x8, x9
000000000014d9a0	b.ne	0x14d890
000000000014d9a4	b	0x14d9ac
000000000014d9a8	mov	x19, #0x0
000000000014d9ac	mov	x0, x19
000000000014d9b0	ldp	x29, x30, [sp, #0x60]
000000000014d9b4	ldp	x20, x19, [sp, #0x50]
000000000014d9b8	ldp	x22, x21, [sp, #0x40]
000000000014d9bc	add	sp, sp, #0x70
000000000014d9c0	ret
000000000014d9c4	mov	x20, x0
000000000014d9c8	mov	x19, #0x0
000000000014d9cc	b	0x14da08
000000000014d9d0	mov	x20, x0
000000000014d9d4	ldrsb	w8, [sp, #0x17]
000000000014d9d8	tbz	w8, #0x1f, 0x14d9ec
000000000014d9dc	ldr	x0, [sp]
000000000014d9e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d9e4	b	0x14d9ec
000000000014d9e8	mov	x20, x0
000000000014d9ec	ldrsb	w8, [sp, #0x2f]
000000000014d9f0	tbz	w8, #0x1f, 0x14da08
000000000014d9f4	ldr	x0, [sp, #0x18]
000000000014d9f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d9fc	b	0x14da08
000000000014da00	b	0x14da04
000000000014da04	mov	x20, x0
000000000014da08	mov	x0, x20
000000000014da0c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000014da10	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000014da14	b	0x14d9ac
```

### `NamedStructureParser::CreateUserNameStructFile(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN20NamedStructureParser24CreateUserNameStructFileERKN5boost10shared_ptrI16MacFileReferenceEERNSt3__112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
000000000014e948	sub	sp, sp, #0x1c0
000000000014e94c	stp	x22, x21, [sp, #0x190]
000000000014e950	stp	x20, x19, [sp, #0x1a0]
000000000014e954	stp	x29, x30, [sp, #0x1b0]
000000000014e958	add	x29, sp, #0x1b0
000000000014e95c	mov	x19, x2
000000000014e960	mov	x20, x1
000000000014e964	adrp	x1, 1227 ; 0x619000
000000000014e968	add	x1, x1, #0xf46 ; literal pool for: "name_struct.xml"
000000000014e96c	add	x0, sp, #0xc0
000000000014e970	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014e974	add	x0, sp, #0x8
000000000014e978	mov	x1, x20
000000000014e97c	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000014e980	add	x21, sp, #0x8
000000000014e984	add	x0, sp, #0xd8
000000000014e988	add	x1, sp, #0xc0
000000000014e98c	add	x2, sp, #0x8
000000000014e990	bl	__ZN6CwFileC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS_
000000000014e994	adrp	x20, 1349 ; 0x693000
000000000014e998	add	x20, x20, #0x88
000000000014e99c	add	x8, x20, #0x10
000000000014e9a0	str	x8, [sp, #0x8]
000000000014e9a4	add	x0, x21, #0x48
000000000014e9a8	bl	__ZN16MacFileReferenceD1Ev
000000000014e9ac	add	x0, sp, #0x8
000000000014e9b0	bl	__ZN13FileInterfaceD2Ev
000000000014e9b4	ldrsb	w8, [sp, #0xd7]
000000000014e9b8	tbz	w8, #0x1f, 0x14e9c4
000000000014e9bc	ldr	x0, [sp, #0xc0]
000000000014e9c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e9c4	add	x0, sp, #0xd8
000000000014e9c8	mov	w1, #0x1
000000000014e9cc	bl	__ZN13FileInterface11SetWritableEb
000000000014e9d0	add	x0, sp, #0xd8
000000000014e9d4	mov	w1, #0x4d44
000000000014e9d8	movk	w1, #0x4348, lsl #16
000000000014e9dc	bl	__ZN13FileInterface10CreateFileEj
000000000014e9e0	add	x0, sp, #0xd8
000000000014e9e4	bl	__ZN13FileInterface5CloseEv
000000000014e9e8	add	x8, sp, #0x8
000000000014e9ec	add	x0, sp, #0xd8
000000000014e9f0	bl	__ZNK13FileInterface15GetFullPathNameEv
000000000014e9f4	ldrsb	w8, [x19, #0x17]
000000000014e9f8	tbz	w8, #0x1f, 0x14ea04
000000000014e9fc	ldr	x0, [x19]
000000000014ea00	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014ea04	mov	w21, #0x0
000000000014ea08	ldur	q0, [sp, #0x8]
000000000014ea0c	str	q0, [x19]
000000000014ea10	ldr	x8, [sp, #0x18]
000000000014ea14	str	x8, [x19, #0x10]
000000000014ea18	add	x8, x20, #0x10
000000000014ea1c	str	x8, [sp, #0xd8]
000000000014ea20	add	x8, sp, #0xd8
000000000014ea24	add	x0, x8, #0x48
000000000014ea28	bl	__ZN16MacFileReferenceD1Ev
000000000014ea2c	add	x0, sp, #0xd8
000000000014ea30	bl	__ZN13FileInterfaceD2Ev
000000000014ea34	sxth	w0, w21
000000000014ea38	ldp	x29, x30, [sp, #0x1b0]
000000000014ea3c	ldp	x20, x19, [sp, #0x1a0]
000000000014ea40	ldp	x22, x21, [sp, #0x190]
000000000014ea44	add	sp, sp, #0x1c0
000000000014ea48	ret
000000000014ea4c	mov	x19, x0
000000000014ea50	add	x8, x20, #0x10
000000000014ea54	str	x8, [sp, #0xd8]
000000000014ea58	add	x8, sp, #0xd8
000000000014ea5c	add	x0, x8, #0x48
000000000014ea60	bl	__ZN16MacFileReferenceD1Ev
000000000014ea64	add	x0, sp, #0xd8
000000000014ea68	bl	__ZN13FileInterfaceD2Ev
000000000014ea6c	b	0x14eaac
000000000014ea70	mov	x19, x0
000000000014ea74	adrp	x8, 1349 ; 0x693000
000000000014ea78	add	x8, x8, #0x88
000000000014ea7c	add	x8, x8, #0x10
000000000014ea80	str	x8, [sp, #0x8]
000000000014ea84	add	x0, x21, #0x48
000000000014ea88	bl	__ZN16MacFileReferenceD1Ev
000000000014ea8c	add	x0, sp, #0x8
000000000014ea90	bl	__ZN13FileInterfaceD2Ev
000000000014ea94	b	0x14ea9c
000000000014ea98	mov	x19, x0
000000000014ea9c	ldrsb	w8, [sp, #0xd7]
000000000014eaa0	tbz	w8, #0x1f, 0x14eaac
000000000014eaa4	ldr	x0, [sp, #0xc0]
000000000014eaa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014eaac	mov	x0, x19
000000000014eab0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000014eab4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000014eab8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000014eabc	mov	w21, #0xffff
000000000014eac0	b	0x14ea18
000000000014eac4	b	0x14ea4c
```

### `NamedStructureParser::GetUserNameStructDictionaryHandle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20NamedStructureParser33GetUserNameStructDictionaryHandleERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
000000000014f108	sub	sp, sp, #0x60
000000000014f10c	stp	x24, x23, [sp, #0x20]
000000000014f110	stp	x22, x21, [sp, #0x30]
000000000014f114	stp	x20, x19, [sp, #0x40]
000000000014f118	stp	x29, x30, [sp, #0x50]
000000000014f11c	add	x29, sp, #0x50
000000000014f120	ldp	x21, x8, [x0, #0xc0]
000000000014f124	cmp	x21, x8
000000000014f128	b.hs	0x14f21c
000000000014f12c	mov	x19, x1
000000000014f130	mov	x20, x0
000000000014f134	mov	x22, sp
000000000014f138	ldr	x8, [x21]
000000000014f13c	ldrsb	w9, [x8, #0x47]
000000000014f140	tbnz	w9, #0x1f, 0x14f158
000000000014f144	ldr	q0, [x8, #0x30]!
000000000014f148	str	q0, [sp]
000000000014f14c	ldr	x8, [x8, #0x10]
000000000014f150	str	x8, [sp, #0x10]
000000000014f154	b	0x14f164
000000000014f158	ldp	x1, x2, [x8, #0x30]
000000000014f15c	mov	x0, sp
000000000014f160	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000014f164	ldrb	w8, [x19, #0x17]
000000000014f168	sxtb	w9, w8
000000000014f16c	ldr	x10, [x19, #0x8]
000000000014f170	cmp	w9, #0x0
000000000014f174	csel	x2, x10, x8, lt
000000000014f178	ldrb	w9, [sp, #0x17]
000000000014f17c	sxtb	w23, w9
000000000014f180	ldr	x10, [sp, #0x8]
000000000014f184	cmp	w23, #0x0
000000000014f188	csel	x9, x10, x9, lt
000000000014f18c	cmp	x2, x9
000000000014f190	b.ne	0x14f1d0
000000000014f194	ldr	x9, [sp]
000000000014f198	cmp	w23, #0x0
000000000014f19c	csel	x1, x9, x22, lt
000000000014f1a0	tbnz	w8, #0x7, 0x14f1dc
000000000014f1a4	cbz	x2, 0x14f210
000000000014f1a8	sub	x8, x8, #0x1
000000000014f1ac	mov	x9, x19
000000000014f1b0	ldrb	w10, [x9], #0x1
000000000014f1b4	ldrb	w11, [x1], #0x1
000000000014f1b8	cmp	w10, w11
000000000014f1bc	cset	w24, eq
000000000014f1c0	ccmp	x8, #0x0, #0x4, eq
000000000014f1c4	sub	x8, x8, #0x1
000000000014f1c8	b.ne	0x14f1b0
000000000014f1cc	b	0x14f1ec
000000000014f1d0	mov	w24, #0x0
000000000014f1d4	tbz	w23, #0x1f, 0x14f1f8
000000000014f1d8	b	0x14f1f0
000000000014f1dc	ldr	x0, [x19]
000000000014f1e0	bl	0x575e84 ; symbol stub for: _memcmp
000000000014f1e4	cmp	w0, #0x0
000000000014f1e8	cset	w24, eq
000000000014f1ec	tbz	w23, #0x1f, 0x14f1f8
000000000014f1f0	ldr	x0, [sp]
000000000014f1f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014f1f8	cbnz	w24, 0x14f224
000000000014f1fc	add	x21, x21, #0x8
000000000014f200	ldr	x8, [x20, #0xc8]
000000000014f204	cmp	x21, x8
000000000014f208	b.lo	0x14f138
000000000014f20c	b	0x14f21c
000000000014f210	mov	w24, #0x1
000000000014f214	tbz	w23, #0x1f, 0x14f1f8
000000000014f218	b	0x14f1f0
000000000014f21c	mov	x0, #0x0
000000000014f220	b	0x14f228
000000000014f224	ldr	x0, [x21]
000000000014f228	ldp	x29, x30, [sp, #0x50]
000000000014f22c	ldp	x20, x19, [sp, #0x40]
000000000014f230	ldp	x22, x21, [sp, #0x30]
000000000014f234	ldp	x24, x23, [sp, #0x20]
000000000014f238	add	sp, sp, #0x60
000000000014f23c	ret
```

### `NamedStructureParser::ValidateStructNameAlreadyExists(NamedStructureDictionary*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20NamedStructureParser31ValidateStructNameAlreadyExistsEP24NamedStructureDictionaryRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
000000000014eac8	sub	sp, sp, #0x50
000000000014eacc	stp	x20, x19, [sp, #0x30]
000000000014ead0	stp	x29, x30, [sp, #0x40]
000000000014ead4	add	x29, sp, #0x40
000000000014ead8	mov	x19, x2
000000000014eadc	mov	x20, x1
000000000014eae0	bl	__ZN17LocatableServiceTI22NameToStructureServiceE10GetServiceEv
000000000014eae4	ldr	x8, [x0]
000000000014eae8	ldr	x8, [x8, #0x28]
000000000014eaec	mov	x1, x19
000000000014eaf0	blr	x8
000000000014eaf4	tbz	w0, #0x0, 0x14eb00
000000000014eaf8	mov	w19, #0x3c7
000000000014eafc	b	0x14ebb4
000000000014eb00	cbz	x20, 0x14eb24
000000000014eb04	mov	x0, x20
000000000014eb08	mov	x1, x19
000000000014eb0c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000014eb10	add	x8, x20, #0x8
000000000014eb14	cmp	x8, x0
000000000014eb18	b.eq	0x14eb24
000000000014eb1c	mov	w19, #0x3c6
000000000014eb20	b	0x14ebb4
000000000014eb24	stp	xzr, xzr, [sp, #0x18]
000000000014eb28	str	xzr, [sp, #0x28]
000000000014eb2c	bl	__ZN20NamedStructureParser11GetInstanceEv
000000000014eb30	mov	x8, sp
000000000014eb34	add	x2, sp, #0x18
000000000014eb38	mov	x1, x19
000000000014eb3c	bl	__ZN20NamedStructureParser15GetSmilesStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_
000000000014eb40	ldrb	w8, [sp, #0x17]
000000000014eb44	sxtb	w20, w8
000000000014eb48	ldr	x9, [sp, #0x8]
000000000014eb4c	cmp	w20, #0x0
000000000014eb50	csel	x8, x9, x8, lt
000000000014eb54	cbz	x8, 0x14eb94
000000000014eb58	ldrb	w8, [sp, #0x2f]
000000000014eb5c	sxtb	w9, w8
000000000014eb60	ldr	x10, [sp, #0x20]
000000000014eb64	cmp	w9, #0x0
000000000014eb68	csel	x8, x10, x8, lt
000000000014eb6c	cbz	x8, 0x14eb88
000000000014eb70	bl	__ZN17LocatableServiceTI22NameToStructureServiceE10GetServiceEv
000000000014eb74	ldr	x8, [x0]
000000000014eb78	ldr	x8, [x8, #0x28]
000000000014eb7c	add	x1, sp, #0x18
000000000014eb80	blr	x8
000000000014eb84	tbz	w0, #0x0, 0x14eb94
000000000014eb88	mov	w19, #0x3c7
000000000014eb8c	tbz	w20, #0x1f, 0x14eba4
000000000014eb90	b	0x14eb9c
000000000014eb94	mov	w19, #-0x1
000000000014eb98	tbz	w20, #0x1f, 0x14eba4
000000000014eb9c	ldr	x0, [sp]
000000000014eba0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014eba4	ldrsb	w8, [sp, #0x2f]
000000000014eba8	tbz	w8, #0x1f, 0x14ebb4
000000000014ebac	ldr	x0, [sp, #0x18]
000000000014ebb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014ebb4	mov	x0, x19
000000000014ebb8	ldp	x29, x30, [sp, #0x40]
000000000014ebbc	ldp	x20, x19, [sp, #0x30]
000000000014ebc0	add	sp, sp, #0x50
000000000014ebc4	ret
000000000014ebc8	mov	x19, x0
000000000014ebcc	tbz	w20, #0x1f, 0x14ebe0
000000000014ebd0	ldr	x0, [sp]
000000000014ebd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014ebd8	b	0x14ebe0
000000000014ebdc	mov	x19, x0
000000000014ebe0	ldrsb	w8, [sp, #0x2f]
000000000014ebe4	tbz	w8, #0x1f, 0x14ebf0
000000000014ebe8	ldr	x0, [sp, #0x18]
000000000014ebec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014ebf0	mov	x0, x19
000000000014ebf4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NamedStructureParser::GetSmilesFromDictionary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20NamedStructureParser23GetSmilesFromDictionaryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
000000000014e0b4	sub	sp, sp, #0x70
000000000014e0b8	stp	x26, x25, [sp, #0x20]
000000000014e0bc	stp	x24, x23, [sp, #0x30]
000000000014e0c0	stp	x22, x21, [sp, #0x40]
000000000014e0c4	stp	x20, x19, [sp, #0x50]
000000000014e0c8	stp	x29, x30, [sp, #0x60]
000000000014e0cc	add	x29, sp, #0x60
000000000014e0d0	mov	x21, x1
000000000014e0d4	mov	x22, x0
000000000014e0d8	mov	x20, x8
000000000014e0dc	ldp	x24, x8, [x0, #0xc0]
000000000014e0e0	cmp	x24, x8
000000000014e0e4	b.hs	0x14e150
000000000014e0e8	mov	x19, #0x0
000000000014e0ec	mov	w23, #0x0
000000000014e0f0	mov	x8, sp
000000000014e0f4	add	x25, x8, #0x10
000000000014e0f8	ldr	x0, [x24]
000000000014e0fc	mov	x8, sp
000000000014e100	mov	x1, x21
000000000014e104	bl	__ZN24NamedStructureDictionary18GetStructureSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014e108	tbz	w23, #0x7, 0x14e114
000000000014e10c	mov	x0, x19
000000000014e110	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e114	ldp	x19, x8, [sp]
000000000014e118	ldr	w9, [x25]
000000000014e11c	str	w9, [sp, #0x18]
000000000014e120	ldur	w9, [x25, #0x3]
000000000014e124	stur	w9, [sp, #0x1b]
000000000014e128	ldrb	w9, [sp, #0x17]
000000000014e12c	sxtb	w23, w9
000000000014e130	cmp	w23, #0x0
000000000014e134	csel	x9, x8, x9, lt
000000000014e138	cbnz	x9, 0x14e178
000000000014e13c	add	x24, x24, #0x8
000000000014e140	ldr	x8, [x22, #0xc8]
000000000014e144	cmp	x24, x8
000000000014e148	b.lo	0x14e0f8
000000000014e14c	b	0x14e158
000000000014e150	mov	w23, #0x0
000000000014e154	mov	x19, #0x0
000000000014e158	mov	x8, x20
000000000014e15c	mov	x0, x22
000000000014e160	mov	x1, x21
000000000014e164	bl	__ZN20NamedStructureParser35GetSmilesFromUserNamedStructLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014e168	tbz	w23, #0x1f, 0x14e190
000000000014e16c	mov	x0, x19
000000000014e170	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e174	b	0x14e190
000000000014e178	stp	x19, x8, [x20]
000000000014e17c	ldr	w8, [sp, #0x18]
000000000014e180	str	w8, [x20, #0x10]
000000000014e184	ldur	w8, [sp, #0x1b]
000000000014e188	stur	w8, [x20, #0x13]
000000000014e18c	strb	w23, [x20, #0x17]
000000000014e190	ldp	x29, x30, [sp, #0x60]
000000000014e194	ldp	x20, x19, [sp, #0x50]
000000000014e198	ldp	x22, x21, [sp, #0x40]
000000000014e19c	ldp	x24, x23, [sp, #0x30]
000000000014e1a0	ldp	x26, x25, [sp, #0x20]
000000000014e1a4	add	sp, sp, #0x70
000000000014e1a8	ret
000000000014e1ac	b	0x14e1b0
000000000014e1b0	mov	x20, x0
000000000014e1b4	tbz	w23, #0x7, 0x14e1c0
000000000014e1b8	mov	x0, x19
000000000014e1bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e1c0	mov	x0, x20
000000000014e1c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NamedStructureParser::AddDictionaryToArray(NamedStructureDictionary*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20NamedStructureParser20AddDictionaryToArrayEP24NamedStructureDictionaryRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000014da18	stp	x22, x21, [sp, #-0x30]!
000000000014da1c	stp	x20, x19, [sp, #0x10]
000000000014da20	stp	x29, x30, [sp, #0x20]
000000000014da24	add	x29, sp, #0x20
000000000014da28	mov	x21, x1
000000000014da2c	mov	x19, x0
000000000014da30	add	x0, x1, #0x30
000000000014da34	mov	x1, x2
000000000014da38	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000014da3c	mov	x0, x19
000000000014da40	ldr	x9, [x0, #0xd0]!
000000000014da44	ldur	x8, [x0, #-0x8]
000000000014da48	cmp	x8, x9
000000000014da4c	b.eq	0x14da68
000000000014da50	str	x21, [x8], #0x8
000000000014da54	str	x8, [x19, #0xc8]
000000000014da58	ldp	x29, x30, [sp, #0x20]
000000000014da5c	ldp	x20, x19, [sp, #0x10]
000000000014da60	ldp	x22, x21, [sp], #0x30
000000000014da64	ret
000000000014da68	sub	x20, x0, #0x10
000000000014da6c	ldr	x9, [x20]
000000000014da70	sub	x8, x8, x9
000000000014da74	asr	x22, x8, #3
000000000014da78	add	x9, x22, #0x1
000000000014da7c	lsr	x10, x9, #61
000000000014da80	cbnz	x10, 0x14dafc
000000000014da84	asr	x10, x8, #2
000000000014da88	cmp	x10, x9
000000000014da8c	csel	x9, x10, x9, hi
000000000014da90	mov	x10, #0x7ffffffffffffff8
000000000014da94	mov	x11, #0x1fffffffffffffff
000000000014da98	cmp	x8, x10
000000000014da9c	csel	x1, x9, x11, lo
000000000014daa0	cbz	x1, 0x14daac
000000000014daa4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP24NamedStructureDictionaryEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000014daa8	b	0x14dab0
000000000014daac	mov	x0, #0x0
000000000014dab0	add	x9, x0, x22, lsl #3
000000000014dab4	add	x8, x0, x1, lsl #3
000000000014dab8	mov	x10, x9
000000000014dabc	str	x21, [x10], #0x8
000000000014dac0	ldp	x11, x0, [x19, #0xc0]
000000000014dac4	cmp	x0, x11
000000000014dac8	b.eq	0x14dae0
000000000014dacc	ldr	x12, [x0, #-0x8]!
000000000014dad0	str	x12, [x9, #-0x8]!
000000000014dad4	cmp	x0, x11
000000000014dad8	b.ne	0x14dacc
000000000014dadc	ldr	x0, [x20]
000000000014dae0	stp	x9, x10, [x19, #0xc0]
000000000014dae4	str	x8, [x19, #0xd0]
000000000014dae8	cbz	x0, 0x14da58
000000000014daec	ldp	x29, x30, [sp, #0x20]
000000000014daf0	ldp	x20, x19, [sp, #0x10]
000000000014daf4	ldp	x22, x21, [sp], #0x30
000000000014daf8	b	0x5759a4 ; symbol stub for: __ZdlPv
000000000014dafc	mov	x0, x20
000000000014db00	bl	__ZNKSt3__16vectorIP24NamedStructureDictionaryNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `NamedStructureParser::ValidateAndParseNamedStructFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20NamedStructureParser31ValidateAndParseNamedStructFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000014d7b0	stp	x22, x21, [sp, #-0x30]!
000000000014d7b4	stp	x20, x19, [sp, #0x10]
000000000014d7b8	stp	x29, x30, [sp, #0x20]
000000000014d7bc	add	x29, sp, #0x20
000000000014d7c0	mov	x19, x0
000000000014d7c4	ldrsb	w8, [x1, #0x17]
000000000014d7c8	ldr	x9, [x1]
000000000014d7cc	cmp	w8, #0x0
000000000014d7d0	csel	x0, x9, x1, lt
000000000014d7d4	adrp	x1, 1228 ; 0x619000
000000000014d7d8	add	x1, x1, #0xf56 ; literal pool for: "r"
000000000014d7dc	bl	0x575d10 ; symbol stub for: _fopen
000000000014d7e0	mov	x20, x0
000000000014d7e4	cbz	x0, 0x14d838
000000000014d7e8	ldr	x8, [x19]
000000000014d7ec	ldr	x8, [x8, #0xb0]
000000000014d7f0	mov	x0, x19
000000000014d7f4	mov	x1, x20
000000000014d7f8	blr	x8
000000000014d7fc	mov	x21, x0
000000000014d800	mov	x0, x20
000000000014d804	bl	0x575cbc ; symbol stub for: _fclose
000000000014d808	cmp	w21, #0x1
000000000014d80c	b.ne	0x14d838
000000000014d810	ldr	x8, [x19, #0x70]
000000000014d814	cmp	x8, #0x0
000000000014d818	csetm	w8, eq
000000000014d81c	b	0x14d83c
000000000014d820	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000014d824	mov	x0, x20
000000000014d828	bl	0x575cbc ; symbol stub for: _fclose
000000000014d82c	b	0x14d834
000000000014d830	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000014d834	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000014d838	mov	w8, #0xffff
000000000014d83c	sxth	w0, w8
000000000014d840	ldp	x29, x30, [sp, #0x20]
000000000014d844	ldp	x20, x19, [sp, #0x10]
000000000014d848	ldp	x22, x21, [sp], #0x30
000000000014d84c	ret
```

### `NamedStructureParser::GetInstance()`

- **符号原名**：`__ZN20NamedStructureParser11GetInstanceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000014d51c	stp	x20, x19, [sp, #-0x20]!
000000000014d520	stp	x29, x30, [sp, #0x10]
000000000014d524	add	x29, sp, #0x10
000000000014d528	adrp	x20, 1471 ; 0x70c000
000000000014d52c	ldr	x19, [x20, #0x9c8]
000000000014d530	cbnz	x19, 0x14d564
000000000014d534	mov	w0, #0xd8
000000000014d538	bl	0x5759bc ; symbol stub for: __Znwm
000000000014d53c	mov	x19, x0
000000000014d540	bl	__ZN18NamedStructureBaseC2Ev
000000000014d544	adrp	x8, 1337 ; 0x686000
000000000014d548	add	x8, x8, #0x2b8
000000000014d54c	str	x8, [x19]
000000000014d550	stp	xzr, xzr, [x19, #0xc8]
000000000014d554	str	xzr, [x19, #0xc0]
000000000014d558	str	x19, [x20, #0x9c8]
000000000014d55c	adrp	x8, 1471 ; 0x70c000
000000000014d560	str	x19, [x8, #0x9d0]
000000000014d564	mov	x0, x19
000000000014d568	ldp	x29, x30, [sp, #0x10]
000000000014d56c	ldp	x20, x19, [sp], #0x20
000000000014d570	ret
000000000014d574	mov	x20, x0
000000000014d578	mov	x0, x19
000000000014d57c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d580	mov	x0, x20
000000000014d584	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NamedStructureParser::PurgeDictionaryArray()`

- **符号原名**：`__ZN20NamedStructureParser20PurgeDictionaryArrayEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000014d474	stp	x20, x19, [sp, #-0x20]!
000000000014d478	stp	x29, x30, [sp, #0x10]
000000000014d47c	add	x29, sp, #0x10
000000000014d480	mov	x19, x0
000000000014d484	ldp	x9, x8, [x0, #0xc0]
000000000014d488	cmp	x8, x9
000000000014d48c	b.eq	0x14d4bc
000000000014d490	mov	x20, #0x0
000000000014d494	ldr	x0, [x9, x20, lsl #3]
000000000014d498	cbz	x0, 0x14d4a8
000000000014d49c	bl	__ZN24NamedStructureDictionaryD2Ev
000000000014d4a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d4a4	ldp	x9, x8, [x19, #0xc0]
000000000014d4a8	add	x20, x20, #0x1
000000000014d4ac	sub	x10, x8, x9
000000000014d4b0	cmp	x20, x10, asr #3
000000000014d4b4	b.lo	0x14d494
000000000014d4b8	b	0x14d4c0
000000000014d4bc	mov	x9, x8
000000000014d4c0	str	x9, [x19, #0xc8]
000000000014d4c4	ldp	x29, x30, [sp, #0x10]
000000000014d4c8	ldp	x20, x19, [sp], #0x20
000000000014d4cc	ret
```

### `NamedStructureParser::~NamedStructureParser()`

- **符号原名**：`__ZN20NamedStructureParserD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000014d434	stp	x20, x19, [sp, #-0x20]!
000000000014d438	stp	x29, x30, [sp, #0x10]
000000000014d43c	add	x29, sp, #0x10
000000000014d440	mov	x19, x0
000000000014d444	adrp	x8, 1337 ; 0x686000
000000000014d448	add	x8, x8, #0x2b8
000000000014d44c	str	x8, [x0]
000000000014d450	bl	__ZN20NamedStructureParser20PurgeDictionaryArrayEv
000000000014d454	ldr	x0, [x19, #0xc0]
000000000014d458	cbz	x0, 0x14d464
000000000014d45c	str	x0, [x19, #0xc8]
000000000014d460	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014d464	mov	x0, x19
000000000014d468	ldp	x29, x30, [sp, #0x10]
000000000014d46c	ldp	x20, x19, [sp], #0x20
000000000014d470	b	__ZN18NamedStructureBaseD2Ev
```

### `NamedStructureParser::NamedStructureParser()`

- **符号原名**：`__ZN20NamedStructureParserC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000014d3e4	stp	x29, x30, [sp, #-0x10]!
000000000014d3e8	mov	x29, sp
000000000014d3ec	bl	__ZN18NamedStructureBaseC2Ev
000000000014d3f0	adrp	x8, 1337 ; 0x686000
000000000014d3f4	add	x8, x8, #0x2b8
000000000014d3f8	str	x8, [x0]
000000000014d3fc	stp	xzr, xzr, [x0, #0xc8]
000000000014d400	str	xzr, [x0, #0xc0]
000000000014d404	ldp	x29, x30, [sp], #0x10
000000000014d408	ret
```

### `NamedStructureParser::NamedStructureParser()`

- **符号原名**：`__ZN20NamedStructureParserC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000014d40c	stp	x29, x30, [sp, #-0x10]!
000000000014d410	mov	x29, sp
000000000014d414	bl	__ZN18NamedStructureBaseC2Ev
000000000014d418	adrp	x8, 1337 ; 0x686000
000000000014d41c	add	x8, x8, #0x2b8
000000000014d420	str	x8, [x0]
000000000014d424	stp	xzr, xzr, [x0, #0xc8]
000000000014d428	str	xzr, [x0, #0xc0]
000000000014d42c	ldp	x29, x30, [sp], #0x10
000000000014d430	ret
```

### `NamedStructureParser::~NamedStructureParser()`

- **符号原名**：`__ZN20NamedStructureParserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000014d4d4	stp	x29, x30, [sp, #-0x10]!
000000000014d4d8	mov	x29, sp
000000000014d4dc	bl	__ZN20NamedStructureParserD2Ev
000000000014d4e0	ldp	x29, x30, [sp], #0x10
000000000014d4e4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


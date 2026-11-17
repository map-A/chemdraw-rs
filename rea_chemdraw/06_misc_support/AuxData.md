# 类反汇编规范：`AuxData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AuxData::SCreate(boost::shared_ptr<LiteXMLNode> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&, __CFString const*, boost::shared_ptr<MacFileReference>)` | 32 | Medium |
| `AuxData::AuxData(boost::shared_ptr<LiteXMLNode> const&, __CFString const* const&, boost::shared_ptr<MacFileReference> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)` | 1 | Trivial/Inline |
| `AuxData::SCreate(__CFString const* const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&, boost::shared_ptr<MacFileReference>)` | 37 | Complex |
| `AuxData::AuxData()` | 13 | Medium |
| `AuxData::AuxData()` | 13 | Medium |
| `AuxData::AuxData(boost::shared_ptr<LiteXMLNode> const&, __CFString const* const&, boost::shared_ptr<MacFileReference> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)` | 51 | Complex |
| `AuxData::~AuxData()` | 22 | Medium |
| `AuxData::~AuxData()` | 1 | Trivial/Inline |
| `AuxData::~AuxData()` | 5 | Medium |
| `AuxData::SetText(__CFString const* const&)` | 17 | Medium |
| `AuxData::GetContent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 8 | Medium |
| `AuxData::GetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>) const` | 84 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AuxData::GetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>) const`

- **符号原名**：`__ZNK7AuxData11GetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
00000000002bf5a8	sub	sp, sp, #0x60
00000000002bf5ac	stp	x22, x21, [sp, #0x30]
00000000002bf5b0	stp	x20, x19, [sp, #0x40]
00000000002bf5b4	stp	x29, x30, [sp, #0x50]
00000000002bf5b8	add	x29, sp, #0x50
00000000002bf5bc	mov	x21, x2
00000000002bf5c0	mov	x20, x1
00000000002bf5c4	mov	x22, x0
00000000002bf5c8	mov	x19, x8
00000000002bf5cc	ldrsb	w8, [x2, #0x17]
00000000002bf5d0	tbnz	w8, #0x1f, 0x2bf5e8
00000000002bf5d4	ldr	q0, [x21]
00000000002bf5d8	str	q0, [x19]
00000000002bf5dc	ldr	x8, [x21, #0x10]
00000000002bf5e0	str	x8, [x19, #0x10]
00000000002bf5e4	b	0x2bf5f4
00000000002bf5e8	ldp	x1, x2, [x21]
00000000002bf5ec	mov	x0, x19
00000000002bf5f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002bf5f4	add	x0, x22, #0x30
00000000002bf5f8	mov	x1, x20
00000000002bf5fc	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000002bf600	add	x8, x22, #0x38
00000000002bf604	cmp	x8, x0
00000000002bf608	b.eq	0x2bf62c
00000000002bf60c	add	x1, x0, #0x38
00000000002bf610	mov	x0, x19
00000000002bf614	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002bf618	ldp	x29, x30, [sp, #0x50]
00000000002bf61c	ldp	x20, x19, [sp, #0x40]
00000000002bf620	ldp	x22, x21, [sp, #0x30]
00000000002bf624	add	sp, sp, #0x60
00000000002bf628	ret
00000000002bf62c	ldr	x22, [x22, #0x8]
00000000002bf630	cbz	x22, 0x2bf618
00000000002bf634	ldrsb	w8, [x21, #0x17]
00000000002bf638	tbnz	w8, #0x1f, 0x2bf650
00000000002bf63c	ldr	q0, [x21]
00000000002bf640	str	q0, [sp]
00000000002bf644	ldr	x8, [x21, #0x10]
00000000002bf648	str	x8, [sp, #0x10]
00000000002bf64c	b	0x2bf65c
00000000002bf650	ldp	x1, x2, [x21]
00000000002bf654	mov	x0, sp
00000000002bf658	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002bf65c	ldr	x8, [x22]
00000000002bf660	ldr	x9, [x8, #0x70]
00000000002bf664	add	x8, sp, #0x18
00000000002bf668	mov	x2, sp
00000000002bf66c	mov	x0, x22
00000000002bf670	mov	x1, x20
00000000002bf674	blr	x9
00000000002bf678	add	x1, sp, #0x18
00000000002bf67c	mov	x0, x19
00000000002bf680	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002bf684	ldrsb	w8, [sp, #0x2f]
00000000002bf688	tbz	w8, #0x1f, 0x2bf694
00000000002bf68c	ldr	x0, [sp, #0x18]
00000000002bf690	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bf694	ldrsb	w8, [sp, #0x17]
00000000002bf698	tbz	w8, #0x1f, 0x2bf618
00000000002bf69c	ldr	x0, [sp]
00000000002bf6a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bf6a4	b	0x2bf618
00000000002bf6a8	b	0x2bf6dc
00000000002bf6ac	mov	x20, x0
00000000002bf6b0	ldrsb	w8, [sp, #0x2f]
00000000002bf6b4	tbz	w8, #0x1f, 0x2bf6c8
00000000002bf6b8	ldr	x0, [sp, #0x18]
00000000002bf6bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bf6c0	b	0x2bf6c8
00000000002bf6c4	mov	x20, x0
00000000002bf6c8	ldrsb	w8, [sp, #0x17]
00000000002bf6cc	tbz	w8, #0x1f, 0x2bf6e0
00000000002bf6d0	ldr	x0, [sp]
00000000002bf6d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bf6d8	b	0x2bf6e0
00000000002bf6dc	mov	x20, x0
00000000002bf6e0	ldrsb	w8, [x19, #0x17]
00000000002bf6e4	tbz	w8, #0x1f, 0x2bf6f0
00000000002bf6e8	ldr	x0, [x19]
00000000002bf6ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bf6f0	mov	x0, x20
00000000002bf6f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AuxData::AuxData(boost::shared_ptr<LiteXMLNode> const&, __CFString const* const&, boost::shared_ptr<MacFileReference> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)`

- **符号原名**：`__ZN7AuxDataC2ERKN5boost10shared_ptrI11LiteXMLNodeEERKPK10__CFStringRKNS1_I16MacFileReferenceEERKNSt3__13mapINSF_12basic_stringIcNSF_11char_traitsIcEENSF_9allocatorIcEEEESM_NSF_4lessISM_EENSK_INSF_4pairIKSM_SM_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000002bf408	stp	x24, x23, [sp, #-0x40]!
00000000002bf40c	stp	x22, x21, [sp, #0x10]
00000000002bf410	stp	x20, x19, [sp, #0x20]
00000000002bf414	stp	x29, x30, [sp, #0x30]
00000000002bf418	add	x29, sp, #0x30
00000000002bf41c	mov	x20, x0
00000000002bf420	ldp	x9, x8, [x1]
00000000002bf424	adrp	x10, 988 ; 0x69b000
00000000002bf428	add	x10, x10, #0x500
00000000002bf42c	stp	x10, x9, [x0]
00000000002bf430	mov	x19, x0
00000000002bf434	str	x8, [x19, #0x10]!
00000000002bf438	cbz	x8, 0x2bf448
00000000002bf43c	add	x8, x8, #0x8
00000000002bf440	mov	w9, #0x1
00000000002bf444	ldadd	w9, w8, [x8]
00000000002bf448	ldp	x9, x8, [x3]
00000000002bf44c	mov	x21, x20
00000000002bf450	str	x8, [x21, #0x20]!
00000000002bf454	stur	x9, [x21, #-0x8]
00000000002bf458	cbz	x8, 0x2bf468
00000000002bf45c	add	x8, x8, #0x8
00000000002bf460	mov	w9, #0x1
00000000002bf464	ldadd	w9, w8, [x8]
00000000002bf468	ldr	x8, [x2]
00000000002bf46c	str	x8, [x20, #0x28]
00000000002bf470	add	x22, x20, #0x30
00000000002bf474	mov	x0, x22
00000000002bf478	mov	x1, x4
00000000002bf47c	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_NS_4lessIS6_EENS4_INS_4pairIKS6_S6_EEEEEC2B8ue170006ERKSD_
00000000002bf480	ldr	x0, [x20, #0x28]
00000000002bf484	bl	__Z33CFStringCreateStrippingAmpersandsPK10__CFString
00000000002bf488	str	x0, [x20, #0x28]
00000000002bf48c	mov	x0, x20
00000000002bf490	ldp	x29, x30, [sp, #0x30]
00000000002bf494	ldp	x20, x19, [sp, #0x20]
00000000002bf498	ldp	x22, x21, [sp, #0x10]
00000000002bf49c	ldp	x24, x23, [sp], #0x40
00000000002bf4a0	ret
00000000002bf4a4	mov	x23, x0
00000000002bf4a8	ldr	x1, [x20, #0x38]
00000000002bf4ac	mov	x0, x22
00000000002bf4b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002bf4b4	b	0x2bf4bc
00000000002bf4b8	mov	x23, x0
00000000002bf4bc	mov	x0, x21
00000000002bf4c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf4c4	mov	x0, x19
00000000002bf4c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf4cc	mov	x0, x23
00000000002bf4d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AuxData::SCreate(__CFString const* const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&, boost::shared_ptr<MacFileReference>)`

- **符号原名**：`__ZN7AuxData7SCreateERKPK10__CFStringRKNSt3__13mapINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEESC_NS5_4lessISC_EENSA_INS5_4pairIKSC_SC_EEEEEEN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000002bf30c	sub	sp, sp, #0x50
00000000002bf310	stp	x22, x21, [sp, #0x20]
00000000002bf314	stp	x20, x19, [sp, #0x30]
00000000002bf318	stp	x29, x30, [sp, #0x40]
00000000002bf31c	add	x29, sp, #0x40
00000000002bf320	mov	x9, x2
00000000002bf324	stp	xzr, xzr, [sp, #0x10]
00000000002bf328	ldr	x2, [x0]
00000000002bf32c	mov	x10, sp
00000000002bf330	add	x19, x10, #0x8
00000000002bf334	ldp	x10, x9, [x9]
00000000002bf338	stp	x10, x9, [sp]
00000000002bf33c	cbz	x9, 0x2bf34c
00000000002bf340	add	x9, x9, #0x8
00000000002bf344	mov	w10, #0x1
00000000002bf348	ldadd	w10, w9, [x9]
00000000002bf34c	add	x20, sp, #0x10
00000000002bf350	add	x0, sp, #0x10
00000000002bf354	mov	x3, sp
00000000002bf358	bl	__ZN7AuxData7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEERKNSt3__13mapINS6_12basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEESD_NS6_4lessISD_EENSB_INS6_4pairIKSD_SD_EEEEEEPK10__CFStringNS1_I16MacFileReferenceEE
00000000002bf35c	mov	x0, x19
00000000002bf360	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf364	add	x0, x20, #0x8
00000000002bf368	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf36c	ldp	x29, x30, [sp, #0x40]
00000000002bf370	ldp	x20, x19, [sp, #0x30]
00000000002bf374	ldp	x22, x21, [sp, #0x20]
00000000002bf378	add	sp, sp, #0x50
00000000002bf37c	ret
00000000002bf380	add	x21, sp, #0x10
00000000002bf384	mov	x20, x0
00000000002bf388	mov	x0, x19
00000000002bf38c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf390	add	x0, x21, #0x8
00000000002bf394	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf398	mov	x0, x20
00000000002bf39c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AuxData::SCreate(boost::shared_ptr<LiteXMLNode> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&, __CFString const*, boost::shared_ptr<MacFileReference>)`

- **符号原名**：`__ZN7AuxData7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEERKNSt3__13mapINS6_12basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEESD_NS6_4lessISD_EENSB_INS6_4pairIKSD_SD_EEEEEEPK10__CFStringNS1_I16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000002bf288	sub	sp, sp, #0x50
00000000002bf28c	stp	x24, x23, [sp, #0x10]
00000000002bf290	stp	x22, x21, [sp, #0x20]
00000000002bf294	stp	x20, x19, [sp, #0x30]
00000000002bf298	stp	x29, x30, [sp, #0x40]
00000000002bf29c	add	x29, sp, #0x40
00000000002bf2a0	mov	x21, x3
00000000002bf2a4	mov	x22, x1
00000000002bf2a8	mov	x23, x0
00000000002bf2ac	mov	x19, x8
00000000002bf2b0	str	x2, [sp, #0x8]
00000000002bf2b4	mov	w0, #0x48
00000000002bf2b8	bl	0x5759bc ; symbol stub for: __Znwm
00000000002bf2bc	mov	x20, x0
00000000002bf2c0	add	x2, sp, #0x8
00000000002bf2c4	mov	x1, x23
00000000002bf2c8	mov	x3, x21
00000000002bf2cc	mov	x4, x22
00000000002bf2d0	bl	__ZN7AuxDataC2ERKN5boost10shared_ptrI11LiteXMLNodeEERKPK10__CFStringRKNS1_I16MacFileReferenceEERKNSt3__13mapINSF_12basic_stringIcNSF_11char_traitsIcEENSF_9allocatorIcEEEESM_NSF_4lessISM_EENSK_INSF_4pairIKSM_SM_EEEEEE
00000000002bf2d4	mov	x0, x19
00000000002bf2d8	mov	x1, x20
00000000002bf2dc	ldp	x29, x30, [sp, #0x40]
00000000002bf2e0	ldp	x20, x19, [sp, #0x30]
00000000002bf2e4	ldp	x22, x21, [sp, #0x20]
00000000002bf2e8	ldp	x24, x23, [sp, #0x10]
00000000002bf2ec	add	sp, sp, #0x50
00000000002bf2f0	b	__ZN5boost10shared_ptrI7AuxDataEC2IS1_EEPT_
00000000002bf2f4	mov	x19, x0
00000000002bf2f8	mov	x0, x20
00000000002bf2fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bf300	mov	x0, x19
00000000002bf304	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AuxData::~AuxData()`

- **符号原名**：`__ZN7AuxDataD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000002bf4d4	stp	x20, x19, [sp, #-0x20]!
00000000002bf4d8	stp	x29, x30, [sp, #0x10]
00000000002bf4dc	add	x29, sp, #0x10
00000000002bf4e0	mov	x19, x0
00000000002bf4e4	adrp	x8, 988 ; 0x69b000
00000000002bf4e8	add	x8, x8, #0x500
00000000002bf4ec	str	x8, [x0]
00000000002bf4f0	ldr	x0, [x0, #0x28]
00000000002bf4f4	cbz	x0, 0x2bf4fc
00000000002bf4f8	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000002bf4fc	add	x0, x19, #0x30
00000000002bf500	ldr	x1, [x19, #0x38]
00000000002bf504	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002bf508	add	x0, x19, #0x20
00000000002bf50c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf510	add	x0, x19, #0x10
00000000002bf514	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf518	mov	x0, x19
00000000002bf51c	ldp	x29, x30, [sp, #0x10]
00000000002bf520	ldp	x20, x19, [sp], #0x20
00000000002bf524	ret
00000000002bf528	bl	___clang_call_terminate
```

### `AuxData::SetText(__CFString const* const&)`

- **符号原名**：`__ZN7AuxData7SetTextERKPK10__CFString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000002bf544	stp	x20, x19, [sp, #-0x20]!
00000000002bf548	stp	x29, x30, [sp, #0x10]
00000000002bf54c	add	x29, sp, #0x10
00000000002bf550	mov	x20, x1
00000000002bf554	mov	x19, x0
00000000002bf558	ldr	x0, [x0, #0x28]
00000000002bf55c	cbz	x0, 0x2bf564
00000000002bf560	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000002bf564	ldr	x0, [x20]
00000000002bf568	str	x0, [x19, #0x28]
00000000002bf56c	cbz	x0, 0x2bf57c
00000000002bf570	ldp	x29, x30, [sp, #0x10]
00000000002bf574	ldp	x20, x19, [sp], #0x20
00000000002bf578	b	0x5728cc ; symbol stub for: _CFRetain
00000000002bf57c	ldp	x29, x30, [sp, #0x10]
00000000002bf580	ldp	x20, x19, [sp], #0x20
00000000002bf584	ret
```

### `AuxData::AuxData()`

- **符号原名**：`__ZN7AuxDataC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000002bf3a0	adrp	x8, 988 ; 0x69b000
00000000002bf3a4	add	x8, x8, #0x500
00000000002bf3a8	str	x8, [x0]
00000000002bf3ac	movi.2d	v0, #0000000000000000
00000000002bf3b0	stur	q0, [x0, #0x8]
00000000002bf3b4	stur	q0, [x0, #0x18]
00000000002bf3b8	adrp	x8, 1009 ; 0x6b0000
00000000002bf3bc	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002bf3c0	str	xzr, [x0, #0x40]
00000000002bf3c4	mov	x9, x0
00000000002bf3c8	str	xzr, [x9, #0x38]!
00000000002bf3cc	stp	x8, x9, [x0, #0x28]
00000000002bf3d0	ret
```

### `AuxData::AuxData()`

- **符号原名**：`__ZN7AuxDataC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000002bf3d4	adrp	x8, 988 ; 0x69b000
00000000002bf3d8	add	x8, x8, #0x500
00000000002bf3dc	str	x8, [x0]
00000000002bf3e0	movi.2d	v0, #0000000000000000
00000000002bf3e4	stur	q0, [x0, #0x8]
00000000002bf3e8	stur	q0, [x0, #0x18]
00000000002bf3ec	adrp	x8, 1009 ; 0x6b0000
00000000002bf3f0	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002bf3f4	str	xzr, [x0, #0x40]
00000000002bf3f8	mov	x9, x0
00000000002bf3fc	str	xzr, [x9, #0x38]!
00000000002bf400	stp	x8, x9, [x0, #0x28]
00000000002bf404	ret
```

### `AuxData::GetContent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK7AuxData10GetContentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000002bf588	ldr	x0, [x0, #0x8]
00000000002bf58c	cbz	x0, 0x2bf59c
00000000002bf590	ldr	x8, [x0]
00000000002bf594	ldr	x2, [x8, #0x68]
00000000002bf598	br	x2
00000000002bf59c	adrp	x0, 1009 ; 0x6b0000
00000000002bf5a0	add	x0, x0, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002bf5a4	ret
```

### `AuxData::~AuxData()`

- **符号原名**：`__ZN7AuxDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002bf530	stp	x29, x30, [sp, #-0x10]!
00000000002bf534	mov	x29, sp
00000000002bf538	bl	__ZN7AuxDataD2Ev
00000000002bf53c	ldp	x29, x30, [sp], #0x10
00000000002bf540	b	0x5759a4 ; symbol stub for: __ZdlPv
```


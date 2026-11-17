# 类反汇编规范：`cceHELMParserAssistant`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：40

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceHELMParserAssistant::GetWorkingPolymer()` | 38 | Complex |
| `cceHELMParserAssistant::GetMonomerFromDB(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cceNode*)` | 160 | Complex |
| `cceHELMParserAssistant::CalculateBranchedState()` | 33 | Complex |
| `cceHELMParserAssistant::RegisterStandardMonomerDefinition(char const*, bool)` | 130 | Complex |
| `cceHELMParserAssistant::RegisterUnknownMonomerDefinition(char const*)` | 100 | Complex |
| `cceHELMParserAssistant::MakeInlineMonomer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 87 | Complex |
| `cceHELMParserAssistant::RegisterCustomMonomerDefinition(char const*)` | 131 | Complex |
| `cceHELMParserAssistant::GenerateNextInlineMonomerName()` | 75 | Complex |
| `cceHELMParserAssistant::RegisterRepeatCounts(int, int)` | 127 | Complex |
| `cceHELMParserAssistant::StartSequence(char const*)` | 150 | Complex |
| `cceHELMParserAssistant::ResetForConnection()` | 28 | Medium |
| `cceHELMParserAssistant::EndSequence()` | 43 | Complex |
| `cceHELMParserAssistant::HandleLeftParentheses()` | 65 | Complex |
| `cceHELMParserAssistant::ParenthesesAffectDepth() const` | 16 | Medium |
| `cceHELMParserAssistant::SetCurDepth(unsigned long)` | 3 | Trivial/Inline |
| `cceHELMParserAssistant::HandleRightParentheses()` | 106 | Complex |
| `cceHELMParserAssistant::BuildNodeCollection(cceNodeCollectionType, cceGroup*)` | 268 | Complex |
| `cceHELMParserAssistant::EndMonomerList(cceNodeCollectionType)` | 73 | Complex |
| `cceHELMParserAssistant::PopParenthesesAffectDepth()` | 9 | Medium |
| `cceHELMParserAssistant::EndANDMonomerList()` | 2 | Trivial/Inline |
| `cceHELMParserAssistant::EndORMonomerList()` | 2 | Trivial/Inline |
| `cceHELMParserAssistant::AddMonomerRatio(double)` | 54 | Complex |
| `cceHELMParserAssistant::AddInlineAnnotationForMonomer(char const*)` | 74 | Complex |
| `cceHELMParserAssistant::AddInlineAnnotationForPolymer(char const*)` | 39 | Complex |
| `cceHELMParserAssistant::AddExtendedAnnotation(char const*)` | 395 | Complex |
| `cceHELMParserAssistant::RegisterBlob(char const*)` | 275 | Complex |
| `cceHELMParserAssistant::RegisterChem(char const*)` | 126 | Complex |
| `cceHELMParserAssistant::MakeConnectionDataPtr(cceNode*, cceHELMParserAssistant::MonomerPosition&, cceHELMParserAssistant::MonomerAttachmentPoint&, cceNode*&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 370 | Complex |
| `cceHELMParserAssistant::RegisterConnection(char const*, char const*)` | 188 | Complex |
| `cceHELMParserAssistant::RegisterConnectionMonomerPosition(int)` | 29 | Medium |
| `cceHELMParserAssistant::RegisterConnectionMonomerPositionUnknown(char)` | 38 | Complex |
| `cceHELMParserAssistant::RegisterConnectionMonomerPositionSingle(char const*)` | 29 | Medium |
| `cceHELMParserAssistant::RegisterConnectionRGroup(char const*)` | 34 | Complex |
| `cceHELMParserAssistant::RegisterConnectionRGroupUnknown(char)` | 44 | Complex |
| `cceHELMParserAssistant::PushParenthesesAffectDepth(bool)` | 10 | Medium |
| `cceHELMParserAssistant::AddToken(char const*)` | 56 | Complex |
| `cceHELMParserAssistant::cceHELMParserAssistant(char const*, cceBioMolecule*)` | 112 | Complex |
| `cceHELMParserAssistant::MonomerPosition::MonomerPosition()` | 23 | Medium |
| `cceHELMParserAssistant::MonomerAttachmentPoint::MonomerAttachmentPoint()` | 20 | Medium |
| `cceHELMParserAssistant::~cceHELMParserAssistant()` | 60 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceHELMParserAssistant::AddExtendedAnnotation(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant21AddExtendedAnnotationEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：395 行

```asm
000000000035b930	stp	x28, x27, [sp, #-0x60]!
000000000035b934	stp	x26, x25, [sp, #0x10]
000000000035b938	stp	x24, x23, [sp, #0x20]
000000000035b93c	stp	x22, x21, [sp, #0x30]
000000000035b940	stp	x20, x19, [sp, #0x40]
000000000035b944	stp	x29, x30, [sp, #0x50]
000000000035b948	add	x29, sp, #0x50
000000000035b94c	sub	sp, sp, #0x1e0
000000000035b950	mov	x19, x0
000000000035b954	mov	x0, sp
000000000035b958	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035b95c	add	x0, sp, #0xc0
000000000035b960	mov	x1, sp
000000000035b964	mov	w2, #0x18
000000000035b968	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000035b96c	ldrsb	w8, [sp, #0x17]
000000000035b970	tbz	w8, #0x1f, 0x35b97c
000000000035b974	ldr	x0, [sp]
000000000035b978	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035b97c	stp	xzr, xzr, [sp, #0xa0]
000000000035b980	str	xzr, [sp, #0xb0]
000000000035b984	mov	w0, #0x28
000000000035b988	bl	0x889298 ; symbol stub for: __Znwm
000000000035b98c	mov	x21, x0
000000000035b990	bl	__ZN5boost11multi_index21multi_index_containerINSt3__14pairIKNS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS_13property_tree11basic_ptreeIS9_S9_NSB_6detail11less_nocaseIS9_EEEEEENS0_10indexed_byINS0_9sequencedINS0_3tagIN4mpl_2naESM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_EEEENS0_18ordered_non_uniqueINSK_INSG_4subs7by_nameESM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_EENS0_6memberISH_SA_XadL_ZNSH_5firstEEEEESF_EESM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_EENS7_ISH_EEEC2Ev
000000000035b994	str	x21, [sp, #0xb8]
000000000035b998	add	x0, sp, #0xc0
000000000035b99c	add	x1, sp, #0xa0
000000000035b9a0	bl	__ZN5boost13property_tree11json_parser9read_jsonINS0_11basic_ptreeINSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESA_NS0_6detail11less_nocaseISA_EEEEEEvRNS4_13basic_istreamINT_8key_type10value_typeENS6_ISH_EEEERSG_
000000000035b9a4	ldr	x8, [sp, #0xb8]
000000000035b9a8	ldr	x23, [x8, #0x8]
000000000035b9ac	ldr	x8, [x23, #0x58]
000000000035b9b0	sub	x9, x8, #0x50
000000000035b9b4	cmp	x8, #0x0
000000000035b9b8	csel	x24, xzr, x9, eq
000000000035b9bc	cmp	x24, x23
000000000035b9c0	b.eq	0x35bb4c
000000000035b9c4	add	x8, sp, #0x60
000000000035b9c8	add	x25, x8, #0x8
000000000035b9cc	mov	x8, sp
000000000035b9d0	add	x26, x8, #0x18
000000000035b9d4	adrp	x20, 1635 ; 0x9be000
000000000035b9d8	add	x20, x20, #0xd60
000000000035b9dc	adrp	x21, 1637 ; 0x9c0000
000000000035b9e0	add	x21, x21, #0xf78
000000000035b9e4	ldrsb	w8, [x24, #0x17]
000000000035b9e8	tbnz	w8, #0x1f, 0x35ba00
000000000035b9ec	ldr	q0, [x24]
000000000035b9f0	ldr	x8, [x24, #0x10]
000000000035b9f4	str	x8, [sp, #0x90]
000000000035b9f8	str	q0, [sp, #0x80]
000000000035b9fc	b	0x35ba0c
000000000035ba00	ldp	x1, x2, [x24]
000000000035ba04	add	x0, sp, #0x80
000000000035ba08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035ba0c	ldr	x22, [x19, #0x90]
000000000035ba10	add	x0, x22, #0xa0
000000000035ba14	add	x1, sp, #0x80
000000000035ba18	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPvEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_S8_EElEERKT_
000000000035ba1c	add	x8, x22, #0xa8
000000000035ba20	cmp	x8, x0
000000000035ba24	b.eq	0x35bc38
000000000035ba28	ldr	x0, [x0, #0x38]
000000000035ba2c	cbz	x0, 0x35bbd4
000000000035ba30	mov	x1, x20
000000000035ba34	mov	x2, x21
000000000035ba38	mov	x3, #0x0
000000000035ba3c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000035ba40	cbz	x0, 0x35bbd4
000000000035ba44	mov	x22, x0
000000000035ba48	stp	xzr, xzr, [x25]
000000000035ba4c	str	x25, [sp, #0x60]
000000000035ba50	ldr	x8, [x24, #0x30]
000000000035ba54	ldr	x27, [x8, #0x8]
000000000035ba58	ldr	x8, [x27, #0x58]
000000000035ba5c	sub	x9, x8, #0x50
000000000035ba60	cmp	x8, #0x0
000000000035ba64	csel	x28, xzr, x9, eq
000000000035ba68	cmp	x28, x27
000000000035ba6c	b.eq	0x35bb04
000000000035ba70	add	x0, x28, #0x18
000000000035ba74	add	x8, sp, #0x48
000000000035ba78	bl	__ZNK5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS0_6detail11less_nocaseIS8_EEE9get_valueIS8_NS0_13id_translatorIS8_EEEENS_9enable_ifINS9_13is_translatorIT0_EET_E4typeESI_
000000000035ba7c	ldrsb	w8, [x28, #0x17]
000000000035ba80	tbnz	w8, #0x1f, 0x35ba98
000000000035ba84	ldr	q0, [x28]
000000000035ba88	ldr	x8, [x28, #0x10]
000000000035ba8c	str	x8, [sp, #0x10]
000000000035ba90	str	q0, [sp]
000000000035ba94	b	0x35baa4
000000000035ba98	ldp	x1, x2, [x28]
000000000035ba9c	mov	x0, sp
000000000035baa0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035baa4	ldur	q0, [sp, #0x48]
000000000035baa8	str	q0, [x26]
000000000035baac	ldr	x8, [sp, #0x58]
000000000035bab0	str	x8, [x26, #0x10]
000000000035bab4	stp	xzr, xzr, [sp, #0x50]
000000000035bab8	str	xzr, [sp, #0x48]
000000000035babc	add	x0, sp, #0x60
000000000035bac0	mov	x1, sp
000000000035bac4	mov	x2, sp
000000000035bac8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S7_EEEEENSF_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000035bacc	ldrsb	w8, [sp, #0x2f]
000000000035bad0	tbz	w8, #0x1f, 0x35badc
000000000035bad4	ldr	x0, [sp, #0x18]
000000000035bad8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035badc	ldrsb	w8, [sp, #0x17]
000000000035bae0	tbz	w8, #0x1f, 0x35baec
000000000035bae4	ldr	x0, [sp]
000000000035bae8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035baec	ldrsb	w8, [sp, #0x5f]
000000000035baf0	tbz	w8, #0x1f, 0x35bafc
000000000035baf4	ldr	x0, [sp, #0x48]
000000000035baf8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035bafc	ldr	x8, [x28, #0x58]
000000000035bb00	b	0x35ba5c
000000000035bb04	ldr	x8, [x22]
000000000035bb08	ldr	x8, [x8, #0x80]
000000000035bb0c	add	x1, sp, #0x60
000000000035bb10	mov	x0, x22
000000000035bb14	blr	x8
000000000035bb18	ldr	x1, [sp, #0x68]
000000000035bb1c	add	x0, sp, #0x60
000000000035bb20	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000035bb24	ldrsb	w8, [sp, #0x97]
000000000035bb28	tbz	w8, #0x1f, 0x35bb34
000000000035bb2c	ldr	x0, [sp, #0x80]
000000000035bb30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035bb34	ldr	x8, [x24, #0x58]
000000000035bb38	sub	x9, x8, #0x50
000000000035bb3c	cmp	x8, #0x0
000000000035bb40	csel	x24, xzr, x9, eq
000000000035bb44	cmp	x24, x23
000000000035bb48	b.ne	0x35b9e4
000000000035bb4c	add	x0, sp, #0xa0
000000000035bb50	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS0_6detail11less_nocaseIS8_EEED2Ev
000000000035bb54	adrp	x20, 1661 ; 0x9d8000
000000000035bb58	add	x20, x20, #0x860
000000000035bb5c	ldr	x8, [x20]
000000000035bb60	str	x8, [sp, #0xc0]
000000000035bb64	ldur	x8, [x8, #-0x18]
000000000035bb68	add	x21, sp, #0xc0
000000000035bb6c	ldp	x9, x10, [x20, #0x40]
000000000035bb70	str	x9, [x21, x8]
000000000035bb74	add	x19, x21, #0x18
000000000035bb78	adrp	x8, 1661 ; 0x9d8000
000000000035bb7c	add	x8, x8, #0x750
000000000035bb80	add	x8, x8, #0x10
000000000035bb84	stp	x10, x8, [sp, #0xd0]
000000000035bb88	ldrsb	w8, [sp, #0x12f]
000000000035bb8c	tbz	w8, #0x1f, 0x35bb98
000000000035bb90	ldr	x0, [sp, #0x118]
000000000035bb94	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035bb98	mov	x0, x19
000000000035bb9c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000035bba0	add	x1, x20, #0x8
000000000035bba4	add	x0, sp, #0xc0
000000000035bba8	bl	0x88901c ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000035bbac	add	x0, x21, #0x80
000000000035bbb0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000035bbb4	add	sp, sp, #0x1e0
000000000035bbb8	ldp	x29, x30, [sp, #0x50]
000000000035bbbc	ldp	x20, x19, [sp, #0x40]
000000000035bbc0	ldp	x22, x21, [sp, #0x30]
000000000035bbc4	ldp	x24, x23, [sp, #0x20]
000000000035bbc8	ldp	x26, x25, [sp, #0x10]
000000000035bbcc	ldp	x28, x27, [sp], #0x60
000000000035bbd0	ret
000000000035bbd4	mov	w0, #0x20
000000000035bbd8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035bbdc	mov	x21, x0
000000000035bbe0	adrp	x1, 1483 ; 0x926000
000000000035bbe4	add	x1, x1, #0x9dd ; literal pool for: "groupPtr != nullptr"
000000000035bbe8	mov	x0, sp
000000000035bbec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035bbf0	adrp	x1, 1483 ; 0x926000
000000000035bbf4	add	x1, x1, #0x9f1 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibHELMParser/src/cceHELMParserAssistant.cpp"
000000000035bbf8	add	x0, sp, #0x60
000000000035bbfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035bc00	mov	w22, #0x1
000000000035bc04	mov	x1, sp
000000000035bc08	add	x2, sp, #0x60
000000000035bc0c	mov	x0, x21
000000000035bc10	mov	w3, #0x2a4
000000000035bc14	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000035bc18	mov	w22, #0x0
000000000035bc1c	adrp	x1, 1638 ; 0x9c1000
000000000035bc20	add	x1, x1, #0x48
000000000035bc24	adrp	x2, -550 ; 0x135000
000000000035bc28	add	x2, x2, #0x1c0
000000000035bc2c	mov	x0, x21
000000000035bc30	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035bc34	b	0x35bf34
000000000035bc38	mov	w0, #0x10
000000000035bc3c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035bc40	mov	x21, x0
000000000035bc44	adrp	x1, 1483 ; 0x926000
000000000035bc48	add	x1, x1, #0x99c ; literal pool for: "The sequence \""
000000000035bc4c	add	x0, sp, #0x48
000000000035bc50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035bc54	ldrb	w8, [sp, #0x97]
000000000035bc58	sxtb	w9, w8
000000000035bc5c	ldp	x10, x11, [sp, #0x80]
000000000035bc60	cmp	w9, #0x0
000000000035bc64	add	x9, sp, #0x80
000000000035bc68	csel	x1, x10, x9, lt
000000000035bc6c	csel	x2, x11, x8, lt
000000000035bc70	add	x0, sp, #0x48
000000000035bc74	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000035bc78	ldr	q0, [x0]
000000000035bc7c	ldr	x8, [x0, #0x10]
000000000035bc80	str	x8, [sp, #0x70]
000000000035bc84	str	q0, [sp, #0x60]
000000000035bc88	stp	xzr, xzr, [x0, #0x8]
000000000035bc8c	str	xzr, [x0]
000000000035bc90	adrp	x1, 1483 ; 0x926000
000000000035bc94	add	x1, x1, #0x9ab ; literal pool for: "\" specified in the HELM annotation does not exist"
000000000035bc98	add	x19, sp, #0x30
000000000035bc9c	add	x0, sp, #0x30
000000000035bca0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035bca4	ldrb	w8, [sp, #0x47]
000000000035bca8	sxtb	w9, w8
000000000035bcac	ldp	x10, x11, [sp, #0x30]
000000000035bcb0	cmp	w9, #0x0
000000000035bcb4	csel	x1, x10, x19, lt
000000000035bcb8	csel	x2, x11, x8, lt
000000000035bcbc	add	x0, sp, #0x60
000000000035bcc0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000035bcc4	ldr	q0, [x0]
000000000035bcc8	ldr	x8, [x0, #0x10]
000000000035bccc	str	x8, [sp, #0x10]
000000000035bcd0	str	q0, [sp]
000000000035bcd4	stp	xzr, xzr, [x0, #0x8]
000000000035bcd8	str	xzr, [x0]
000000000035bcdc	mov	w22, #0x1
000000000035bce0	mov	x1, sp
000000000035bce4	mov	x0, x21
000000000035bce8	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035bcec	adrp	x8, 1643 ; 0x9c6000
000000000035bcf0	add	x8, x8, #0xa98
000000000035bcf4	add	x8, x8, #0x10
000000000035bcf8	str	x8, [x21]
000000000035bcfc	mov	w22, #0x0
000000000035bd00	adrp	x1, 1643 ; 0x9c6000
000000000035bd04	add	x1, x1, #0x970
000000000035bd08	adrp	x2, -2 ; 0x359000
000000000035bd0c	add	x2, x2, #0xee4
000000000035bd10	mov	x0, x21
000000000035bd14	bl	0x889334 ; symbol stub for: ___cxa_throw
; ... (truncated 145 instructions)
```

### `cceHELMParserAssistant::MakeConnectionDataPtr(cceNode*, cceHELMParserAssistant::MonomerPosition&, cceHELMParserAssistant::MonomerAttachmentPoint&, cceNode*&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN22cceHELMParserAssistant21MakeConnectionDataPtrEP7cceNodeRNS_15MonomerPositionERNS_22MonomerAttachmentPointERS1_RNSt3__112basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：370 行

```asm
000000000035c978	sub	sp, sp, #0x1a0
000000000035c97c	stp	x28, x27, [sp, #0x140]
000000000035c980	stp	x26, x25, [sp, #0x150]
000000000035c984	stp	x24, x23, [sp, #0x160]
000000000035c988	stp	x22, x21, [sp, #0x170]
000000000035c98c	stp	x20, x19, [sp, #0x180]
000000000035c990	stp	x29, x30, [sp, #0x190]
000000000035c994	add	x29, sp, #0x190
000000000035c998	mov	x19, x5
000000000035c99c	mov	x22, x4
000000000035c9a0	mov	x21, x3
000000000035c9a4	mov	x23, x2
000000000035c9a8	mov	x20, x1
000000000035c9ac	mov	x24, x0
000000000035c9b0	adrp	x8, 1608 ; 0x9a4000
000000000035c9b4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000035c9b8	ldr	x8, [x8]
000000000035c9bc	stur	x8, [x29, #-0x58]
000000000035c9c0	add	x0, sp, #0x18
000000000035c9c4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000035c9c8	ldrsw	x8, [x23, #0x18]
000000000035c9cc	tbnz	w8, #0x1f, 0x35cabc
000000000035c9d0	sub	x23, x8, #0x1
000000000035c9d4	ldr	x0, [x24, #0x90]
000000000035c9d8	add	x24, x20, #0x8
000000000035c9dc	mov	x1, x24
000000000035c9e0	mov	x2, x23
000000000035c9e4	bl	__ZN14cceBioMolecule8FindNodeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm
000000000035c9e8	str	x0, [x22]
000000000035c9ec	cbz	x0, 0x35ce04
000000000035c9f0	stp	xzr, xzr, [sp]
000000000035c9f4	str	xzr, [sp, #0x10]
000000000035c9f8	mov	x8, sp
000000000035c9fc	add	x0, x8, #0x10
000000000035ca00	mov	w1, #0x1
000000000035ca04	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000035ca08	ldp	x8, x11, [sp]
000000000035ca0c	add	x9, x0, x1, lsl #2
000000000035ca10	mov	x10, x0
000000000035ca14	str	w23, [x10], #0x4
000000000035ca18	cmp	x11, x8
000000000035ca1c	b.eq	0x35ca2c
000000000035ca20	ldr	w12, [x11, #-0x4]!
000000000035ca24	str	w12, [x0, #-0x4]!
000000000035ca28	b	0x35ca18
000000000035ca2c	stp	x0, x10, [sp]
000000000035ca30	str	x9, [sp, #0x10]
000000000035ca34	cbz	x8, 0x35ca40
000000000035ca38	mov	x0, x8
000000000035ca3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035ca40	mov	w0, #0x48
000000000035ca44	bl	0x889298 ; symbol stub for: __Znwm
000000000035ca48	mov	x22, x0
000000000035ca4c	mov	x3, sp
000000000035ca50	mov	x1, x20
000000000035ca54	mov	x2, x21
000000000035ca58	mov	w4, #0x0
000000000035ca5c	bl	__ZN13cceConnection10DataWithIDC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKNS3_6vectorIjNS7_IjEEEENS_25cceMonomerAttachmentTypesE
000000000035ca60	adrp	x1, 1469 ; 0x919000
000000000035ca64	add	x1, x1, #0x27f ; literal pool for: "_"
000000000035ca68	add	x0, sp, #0x18
000000000035ca6c	mov	w2, #0x1
000000000035ca70	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035ca74	ldrb	w8, [x20, #0x1f]
000000000035ca78	sxtb	w9, w8
000000000035ca7c	ldp	x10, x11, [x20, #0x8]
000000000035ca80	cmp	w9, #0x0
000000000035ca84	csel	x1, x10, x24, lt
000000000035ca88	csel	x2, x11, x8, lt
000000000035ca8c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035ca90	adrp	x1, 1469 ; 0x919000
000000000035ca94	add	x1, x1, #0x27f ; literal pool for: "_"
000000000035ca98	mov	w2, #0x1
000000000035ca9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035caa0	mov	x1, x23
000000000035caa4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000035caa8	ldr	x0, [sp]
000000000035caac	cbz	x0, 0x35ccd0
000000000035cab0	str	x0, [sp, #0x8]
000000000035cab4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035cab8	b	0x35ccd0
000000000035cabc	ldrsb	w8, [x23, #0x17]
000000000035cac0	tbnz	w8, #0x1f, 0x35cb6c
000000000035cac4	cbz	w8, 0x35cb74
000000000035cac8	str	xzr, [x22]
000000000035cacc	stp	xzr, xzr, [sp]
000000000035cad0	str	xzr, [sp, #0x10]
000000000035cad4	mov	x0, sp
000000000035cad8	mov	x1, x23
000000000035cadc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000035cae0	mov	w0, #0x48
000000000035cae4	bl	0x889298 ; symbol stub for: __Znwm
000000000035cae8	mov	x22, x0
000000000035caec	mov	x3, sp
000000000035caf0	mov	x1, x20
000000000035caf4	mov	x2, x21
000000000035caf8	mov	w4, #0x0
000000000035cafc	bl	__ZN13cceConnection13DataWithLabelC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERNS3_6vectorIS9_NS7_IS9_EEEENS_25cceMonomerAttachmentTypesE
000000000035cb00	adrp	x1, 1469 ; 0x919000
000000000035cb04	add	x1, x1, #0x27f ; literal pool for: "_"
000000000035cb08	add	x0, sp, #0x18
000000000035cb0c	mov	w2, #0x1
000000000035cb10	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035cb14	ldr	x8, [x20, #0x8]!
000000000035cb18	ldrb	w9, [x20, #0x17]
000000000035cb1c	sxtb	w10, w9
000000000035cb20	ldr	x11, [x20, #0x8]
000000000035cb24	cmp	w10, #0x0
000000000035cb28	csel	x1, x8, x20, lt
000000000035cb2c	csel	x2, x11, x9, lt
000000000035cb30	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035cb34	adrp	x1, 1469 ; 0x919000
000000000035cb38	add	x1, x1, #0x27f ; literal pool for: "_"
000000000035cb3c	mov	w2, #0x1
000000000035cb40	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035cb44	ldrb	w8, [x23, #0x17]
000000000035cb48	sxtb	w9, w8
000000000035cb4c	ldp	x10, x11, [x23]
000000000035cb50	cmp	w9, #0x0
000000000035cb54	csel	x1, x10, x23, lt
000000000035cb58	csel	x2, x11, x8, lt
000000000035cb5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035cb60	mov	x8, sp
000000000035cb64	stur	x8, [x29, #-0x68]
000000000035cb68	b	0x35ccc8
000000000035cb6c	ldr	x8, [x23, #0x8]
000000000035cb70	cbnz	x8, 0x35cac8
000000000035cb74	ldr	x8, [x23, #0x20]
000000000035cb78	cbz	x8, 0x35ce48
000000000035cb7c	str	xzr, [x22]
000000000035cb80	stp	xzr, xzr, [sp]
000000000035cb84	str	xzr, [sp, #0x10]
000000000035cb88	adrp	x1, 1469 ; 0x919000
000000000035cb8c	add	x1, x1, #0x27f ; literal pool for: "_"
000000000035cb90	add	x0, sp, #0x18
000000000035cb94	mov	w2, #0x1
000000000035cb98	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035cb9c	mov	x8, x20
000000000035cba0	ldr	x9, [x8, #0x8]!
000000000035cba4	ldrb	w10, [x8, #0x17]
000000000035cba8	sxtb	w11, w10
000000000035cbac	ldr	x12, [x8, #0x8]
000000000035cbb0	cmp	w11, #0x0
000000000035cbb4	csel	x1, x9, x8, lt
000000000035cbb8	csel	x2, x12, x10, lt
000000000035cbbc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035cbc0	mov	x27, #0x0
000000000035cbc4	adrp	x22, 1469 ; 0x919000
000000000035cbc8	add	x22, x22, #0x27f ; literal pool for: "_"
000000000035cbcc	ldr	x8, [x23, #0x20]
000000000035cbd0	ldr	x0, [x8, #0x68]
000000000035cbd4	ldr	x8, [x0]
000000000035cbd8	ldr	x8, [x8, #0x10]
000000000035cbdc	blr	x8
000000000035cbe0	cmp	x27, x0
000000000035cbe4	b.hs	0x35cca0
000000000035cbe8	ldr	x8, [x23, #0x20]
000000000035cbec	stur	x27, [x29, #-0x70]
000000000035cbf0	ldr	x0, [x8, #0x68]
000000000035cbf4	ldr	x8, [x0]
000000000035cbf8	ldr	x8, [x8, #0x40]
000000000035cbfc	sub	x1, x29, #0x70
000000000035cc00	blr	x8
000000000035cc04	mov	x24, x0
000000000035cc08	ldr	x8, [x0]
000000000035cc0c	ldr	x8, [x8, #0x10]
000000000035cc10	blr	x8
000000000035cc14	cmp	w0, #0x8, lsl #12
000000000035cc18	b.ne	0x35cc98
000000000035cc1c	add	x25, x24, #0x8
000000000035cc20	ldp	x26, x8, [sp, #0x8]
000000000035cc24	cmp	x26, x8
000000000035cc28	b.eq	0x35cc48
000000000035cc2c	ldrsb	w8, [x24, #0x1f]
000000000035cc30	tbnz	w8, #0x1f, 0x35cc58
000000000035cc34	ldr	q0, [x25]
000000000035cc38	ldr	x8, [x25, #0x10]
000000000035cc3c	str	x8, [x26, #0x10]
000000000035cc40	str	q0, [x26]
000000000035cc44	b	0x35cc64
000000000035cc48	mov	x0, sp
000000000035cc4c	mov	x1, x25
000000000035cc50	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000035cc54	b	0x35cc6c
000000000035cc58	ldp	x1, x2, [x24, #0x8]
000000000035cc5c	mov	x0, x26
000000000035cc60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035cc64	add	x8, x26, #0x18
000000000035cc68	str	x8, [sp, #0x8]
000000000035cc6c	add	x0, sp, #0x18
000000000035cc70	mov	x1, x22
000000000035cc74	mov	w2, #0x1
000000000035cc78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035cc7c	ldrb	w8, [x24, #0x1f]
000000000035cc80	sxtb	w9, w8
000000000035cc84	ldp	x10, x11, [x24, #0x8]
000000000035cc88	cmp	w9, #0x0
000000000035cc8c	csel	x1, x10, x25, lt
000000000035cc90	csel	x2, x11, x8, lt
000000000035cc94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035cc98	add	x27, x27, #0x1
000000000035cc9c	b	0x35cbcc
000000000035cca0	mov	w0, #0x48
000000000035cca4	bl	0x889298 ; symbol stub for: __Znwm
000000000035cca8	mov	x22, x0
000000000035ccac	mov	x23, sp
000000000035ccb0	mov	x3, sp
000000000035ccb4	mov	x1, x20
000000000035ccb8	mov	x2, x21
000000000035ccbc	mov	w4, #0x0
000000000035ccc0	bl	__ZN13cceConnection13DataWithLabelC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERNS3_6vectorIS9_NS7_IS9_EEEENS_25cceMonomerAttachmentTypesE
000000000035ccc4	stur	x23, [x29, #-0x68]
000000000035ccc8	sub	x0, x29, #0x68
000000000035cccc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000035ccd0	add	x8, sp, #0x18
000000000035ccd4	add	x20, x8, #0x8
000000000035ccd8	mov	x8, sp
000000000035ccdc	mov	x0, x20
000000000035cce0	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000035cce4	ldrb	w8, [x19, #0x17]
000000000035cce8	sxtb	w9, w8
000000000035ccec	ldr	x10, [x19]
000000000035ccf0	mov	x21, x19
000000000035ccf4	ldr	x11, [x21, #0x8]!
000000000035ccf8	cmp	w9, #0x0
000000000035ccfc	csel	x2, x10, x19, lt
000000000035cd00	csel	x3, x11, x8, lt
000000000035cd04	mov	x0, sp
000000000035cd08	mov	x1, #0x0
000000000035cd0c	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
000000000035cd10	sub	x23, x29, #0x68
000000000035cd14	ldp	x24, x8, [x0]
000000000035cd18	stur	x8, [x29, #-0x68]
000000000035cd1c	ldur	x8, [x0, #0xf]
000000000035cd20	stur	x8, [x23, #0x7]
000000000035cd24	ldrb	w25, [x0, #0x17]
000000000035cd28	stp	xzr, xzr, [x0, #0x8]
000000000035cd2c	str	xzr, [x0]
000000000035cd30	ldrsb	w8, [x19, #0x17]
000000000035cd34	tbz	w8, #0x1f, 0x35cd40
000000000035cd38	ldr	x0, [x19]
000000000035cd3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035cd40	str	x24, [x19]
000000000035cd44	ldur	x8, [x29, #-0x68]
000000000035cd48	str	x8, [x21]
000000000035cd4c	ldur	x8, [x23, #0x7]
000000000035cd50	stur	x8, [x21, #0x7]
000000000035cd54	strb	w25, [x19, #0x17]
000000000035cd58	ldrsb	w8, [sp, #0x17]
000000000035cd5c	tbz	w8, #0x1f, 0x35cd68
; ... (truncated 120 instructions)
```

### `cceHELMParserAssistant::RegisterBlob(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant12RegisterBlobEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：275 行

```asm
000000000035bfb8	sub	sp, sp, #0x1b0
000000000035bfbc	stp	x24, x23, [sp, #0x170]
000000000035bfc0	stp	x22, x21, [sp, #0x180]
000000000035bfc4	stp	x20, x19, [sp, #0x190]
000000000035bfc8	stp	x29, x30, [sp, #0x1a0]
000000000035bfcc	add	x29, sp, #0x1a0
000000000035bfd0	mov	x20, x1
000000000035bfd4	mov	x19, x0
000000000035bfd8	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000035bfdc	mov	x21, x0
000000000035bfe0	stp	xzr, xzr, [x29, #-0x48]
000000000035bfe4	stur	xzr, [x29, #-0x38]
000000000035bfe8	stp	xzr, xzr, [x29, #-0x58]
000000000035bfec	sub	x8, x29, #0x70
000000000035bff0	bl	__ZNK17cceMonomerManager34GetOrderedMonomerLibraryNamespacesEv
000000000035bff4	add	x0, sp, #0x88
000000000035bff8	bl	__ZN18cceMonomerANDQueryC1Ev
000000000035bffc	mov	w8, #0x20
000000000035c000	str	w8, [sp, #0x90]
000000000035c004	add	x0, sp, #0x30
000000000035c008	mov	x1, x20
000000000035c00c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035c010	add	x8, sp, #0x88
000000000035c014	add	x0, x8, #0x18
000000000035c018	add	x1, sp, #0x30
000000000035c01c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000035c020	ldrsb	w8, [sp, #0x47]
000000000035c024	tbz	w8, #0x1f, 0x35c030
000000000035c028	ldr	x0, [sp, #0x30]
000000000035c02c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c030	add	x22, sp, #0x30
000000000035c034	add	x8, sp, #0x30
000000000035c038	add	x1, sp, #0x88
000000000035c03c	sub	x3, x29, #0x70
000000000035c040	mov	x0, x21
000000000035c044	mov	w4, #0x0
000000000035c048	mov	w2, #0x1
000000000035c04c	bl	__ZNK17cceMonomerManager14FilterMonomersER18cceMonomerANDQuerybPKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE13cceFilterMode
000000000035c050	sub	x0, x29, #0x48
000000000035c054	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE13__vdeallocateEv
000000000035c058	ldr	q0, [sp, #0x30]
000000000035c05c	stur	q0, [x29, #-0x48]
000000000035c060	ldr	x8, [sp, #0x40]
000000000035c064	stur	x8, [x29, #-0x38]
000000000035c068	stp	xzr, xzr, [sp, #0x30]
000000000035c06c	str	xzr, [sp, #0x40]
000000000035c070	str	x22, [sp, #0x18]
000000000035c074	add	x0, sp, #0x18
000000000035c078	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000035c07c	ldp	x8, x9, [x29, #-0x48]
000000000035c080	cmp	x9, x8
000000000035c084	b.eq	0x35c0b4
000000000035c088	add	x9, sp, #0x30
000000000035c08c	add	x0, x9, #0x8
000000000035c090	ldp	x21, x8, [x8]
000000000035c094	str	x8, [sp, #0x38]
000000000035c098	cbz	x8, 0x35c190
000000000035c09c	add	x8, x8, #0x8
000000000035c0a0	mov	w9, #0x1
000000000035c0a4	ldadd	w9, w8, [x8]
000000000035c0a8	ldr	x23, [sp, #0x38]
000000000035c0ac	ldur	x8, [x29, #-0x50]
000000000035c0b0	b	0x35c194
000000000035c0b4	add	x0, sp, #0x30
000000000035c0b8	bl	__ZN20cceMonomerIdentifierC1Ev
000000000035c0bc	add	x0, sp, #0x18
000000000035c0c0	mov	x1, x20
000000000035c0c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035c0c8	add	x0, sp, #0x30
000000000035c0cc	add	x1, sp, #0x18
000000000035c0d0	bl	__ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035c0d4	ldrsb	w8, [sp, #0x2f]
000000000035c0d8	tbz	w8, #0x1f, 0x35c0e4
000000000035c0dc	ldr	x0, [sp, #0x18]
000000000035c0e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c0e4	add	x0, sp, #0x30
000000000035c0e8	mov	w1, #0x20
000000000035c0ec	bl	__ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
000000000035c0f0	add	x0, sp, #0x30
000000000035c0f4	mov	w1, #0x1
000000000035c0f8	bl	__ZN20cceMonomerIdentifier14SetMonomerTypeE14cceMonomerType
000000000035c0fc	add	x21, sp, #0x8
000000000035c100	add	x8, sp, #0x8
000000000035c104	add	x0, sp, #0x30
000000000035c108	bl	__ZN17cceMonomerManager24MakeEmptyMonomerTemplateERK20cceMonomerIdentifier
000000000035c10c	add	x8, sp, #0x18
000000000035c110	add	x0, x8, #0x8
000000000035c114	add	x22, x21, #0x8
000000000035c118	ldp	x21, x23, [sp, #0x8]
000000000035c11c	stp	xzr, xzr, [sp, #0x8]
000000000035c120	stp	xzr, xzr, [sp, #0x18]
000000000035c124	stp	x21, x23, [x29, #-0x58]
000000000035c128	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c12c	mov	x0, x22
000000000035c130	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c134	add	x0, sp, #0x18
000000000035c138	mov	x1, x20
000000000035c13c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035c140	add	x1, sp, #0x18
000000000035c144	mov	x0, x21
000000000035c148	bl	__ZN18cceMonomerTemplate11SetFullNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035c14c	ldrsb	w8, [sp, #0x2f]
000000000035c150	tbz	w8, #0x1f, 0x35c15c
000000000035c154	ldr	x0, [sp, #0x18]
000000000035c158	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c15c	ldrsb	w8, [sp, #0x87]
000000000035c160	tbz	w8, #0x1f, 0x35c16c
000000000035c164	ldr	x0, [sp, #0x70]
000000000035c168	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c16c	ldrsb	w8, [sp, #0x5f]
000000000035c170	tbz	w8, #0x1f, 0x35c17c
000000000035c174	ldr	x0, [sp, #0x48]
000000000035c178	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c17c	ldrsb	w8, [sp, #0x47]
000000000035c180	tbz	w8, #0x1f, 0x35c1a0
000000000035c184	ldr	x0, [sp, #0x30]
000000000035c188	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c18c	b	0x35c1a0
000000000035c190	mov	x23, #0x0
000000000035c194	stp	x21, x23, [x29, #-0x58]
000000000035c198	stp	xzr, x8, [sp, #0x30]
000000000035c19c	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c1a0	add	x8, sp, #0x30
000000000035c1a4	add	x22, x8, #0x8
000000000035c1a8	stp	x21, x23, [sp, #0x30]
000000000035c1ac	cbz	x23, 0x35c1bc
000000000035c1b0	add	x8, x23, #0x8
000000000035c1b4	mov	w9, #0x1
000000000035c1b8	ldadd	w9, w8, [x8]
000000000035c1bc	add	x0, sp, #0x30
000000000035c1c0	bl	__ZN17cceMonomerManager13CreateMonomerERKN5boost10shared_ptrIK18cceMonomerTemplateEE
000000000035c1c4	mov	x21, x0
000000000035c1c8	mov	x0, x22
000000000035c1cc	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c1d0	cbz	x21, 0x35c2ec
000000000035c1d4	ldrsb	w8, [x21, #0x1f]
000000000035c1d8	tbnz	w8, #0x1f, 0x35c1e4
000000000035c1dc	cbnz	w8, 0x35c214
000000000035c1e0	b	0x35c1ec
000000000035c1e4	ldr	x8, [x21, #0x10]
000000000035c1e8	cbnz	x8, 0x35c214
000000000035c1ec	add	x0, sp, #0x30
000000000035c1f0	mov	x1, x20
000000000035c1f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035c1f8	add	x0, x21, #0x8
000000000035c1fc	add	x1, sp, #0x30
000000000035c200	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000035c204	ldrsb	w8, [sp, #0x47]
000000000035c208	tbz	w8, #0x1f, 0x35c214
000000000035c20c	ldr	x0, [sp, #0x30]
000000000035c210	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c214	ldr	x19, [x19, #0xa0]
000000000035c218	ldr	x0, [x19, #0x68]
000000000035c21c	ldr	x8, [x0]
000000000035c220	ldr	x8, [x8, #0x50]
000000000035c224	mov	x1, x21
000000000035c228	blr	x8
000000000035c22c	cbz	w0, 0x35c234
000000000035c230	str	x19, [x21, #0x20]
000000000035c234	ldr	x8, [x19, #0x60]
000000000035c238	add	x8, x8, #0x1
000000000035c23c	str	x8, [x21, #0x60]
000000000035c240	ldr	x8, [x21]
000000000035c244	ldr	x8, [x8, #0x50]
000000000035c248	mov	x0, x21
000000000035c24c	blr	x8
000000000035c250	add	x19, sp, #0x88
000000000035c254	add	x0, x19, #0xa0
000000000035c258	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c25c	add	x0, x19, #0x90
000000000035c260	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c264	add	x0, x19, #0x80
000000000035c268	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c26c	add	x0, x19, #0x68
000000000035c270	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c274	add	x8, x19, #0x48
000000000035c278	str	x8, [sp, #0x30]
000000000035c27c	add	x0, sp, #0x30
000000000035c280	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000035c284	ldrsb	w8, [sp, #0xcf]
000000000035c288	tbz	w8, #0x1f, 0x35c294
000000000035c28c	ldr	x0, [sp, #0xb8]
000000000035c290	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c294	ldrsb	w8, [sp, #0xb7]
000000000035c298	tbz	w8, #0x1f, 0x35c2a4
000000000035c29c	ldr	x0, [sp, #0xa0]
000000000035c2a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c2a4	sub	x8, x29, #0x58
000000000035c2a8	add	x19, x8, #0x8
000000000035c2ac	sub	x8, x29, #0x70
000000000035c2b0	str	x8, [sp, #0x88]
000000000035c2b4	add	x0, sp, #0x88
000000000035c2b8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000035c2bc	mov	x0, x19
000000000035c2c0	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c2c4	sub	x8, x29, #0x48
000000000035c2c8	str	x8, [sp, #0x88]
000000000035c2cc	add	x0, sp, #0x88
000000000035c2d0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000035c2d4	ldp	x29, x30, [sp, #0x1a0]
000000000035c2d8	ldp	x20, x19, [sp, #0x190]
000000000035c2dc	ldp	x22, x21, [sp, #0x180]
000000000035c2e0	ldp	x24, x23, [sp, #0x170]
000000000035c2e4	add	sp, sp, #0x1b0
000000000035c2e8	ret
000000000035c2ec	mov	w0, #0x10
000000000035c2f0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035c2f4	mov	x20, x0
000000000035c2f8	adrp	x1, 1482 ; 0x926000
000000000035c2fc	add	x1, x1, #0xa83 ; literal pool for: "Unknown blob monomer."
000000000035c300	bl	0x888c50 ; symbol stub for: __ZNSt13runtime_errorC2EPKc
000000000035c304	adrp	x8, 1642 ; 0x9c6000
000000000035c308	add	x8, x8, #0xa98
000000000035c30c	add	x8, x8, #0x10
000000000035c310	str	x8, [x20]
000000000035c314	adrp	x1, 1642 ; 0x9c6000
000000000035c318	add	x1, x1, #0x970
000000000035c31c	adrp	x2, -3 ; 0x359000
000000000035c320	add	x2, x2, #0xee4
000000000035c324	mov	x0, x20
000000000035c328	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035c32c	brk	#0x1
000000000035c330	b	0x35c344
000000000035c334	b	0x35c398
000000000035c338	b	0x35c374
000000000035c33c	b	0x35c3c4
000000000035c340	b	0x35c374
000000000035c344	mov	x19, x0
000000000035c348	ldrsb	w8, [sp, #0x2f]
000000000035c34c	tbz	w8, #0x1f, 0x35c378
000000000035c350	ldr	x0, [sp, #0x18]
000000000035c354	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c358	b	0x35c378
000000000035c35c	b	0x35c374
000000000035c360	b	0x35c3c4
000000000035c364	mov	x19, x0
000000000035c368	mov	x0, x20
000000000035c36c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035c370	b	0x35c3c8
000000000035c374	mov	x19, x0
000000000035c378	add	x0, sp, #0x30
000000000035c37c	bl	__ZN20cceMonomerIdentifierD1Ev
000000000035c380	b	0x35c3c8
000000000035c384	mov	x19, x0
000000000035c388	mov	x0, x22
000000000035c38c	bl	__ZN5boost6detail12shared_countD2Ev
000000000035c390	b	0x35c3c8
000000000035c394	b	0x35c3c4
000000000035c398	mov	x19, x0
000000000035c39c	ldrsb	w8, [sp, #0x47]
; ... (truncated 25 instructions)
```

### `cceHELMParserAssistant::BuildNodeCollection(cceNodeCollectionType, cceGroup*)`

- **符号原名**：`__ZN22cceHELMParserAssistant19BuildNodeCollectionE21cceNodeCollectionTypeP8cceGroup`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：268 行

```asm
000000000035af70	sub	sp, sp, #0xb0
000000000035af74	stp	d11, d10, [sp, #0x30]
000000000035af78	stp	d9, d8, [sp, #0x40]
000000000035af7c	stp	x28, x27, [sp, #0x50]
000000000035af80	stp	x26, x25, [sp, #0x60]
000000000035af84	stp	x24, x23, [sp, #0x70]
000000000035af88	stp	x22, x21, [sp, #0x80]
000000000035af8c	stp	x20, x19, [sp, #0x90]
000000000035af90	stp	x29, x30, [sp, #0xa0]
000000000035af94	add	x29, sp, #0xa0
000000000035af98	mov	x21, x2
000000000035af9c	mov	x22, x1
000000000035afa0	mov	x20, x0
000000000035afa4	mov	w0, #0xa8
000000000035afa8	bl	0x889298 ; symbol stub for: __Znwm
000000000035afac	mov	x19, x0
000000000035afb0	mov	w1, #0x1
000000000035afb4	mov	w2, #0x1
000000000035afb8	bl	__ZN17cceNodeCollectionC2Ebb
000000000035afbc	str	w22, [x19, #0x98]
000000000035afc0	adrp	x1, 1484 ; 0x926000
000000000035afc4	add	x1, x1, #0x8f2 ; literal pool for: "NodeCollection"
000000000035afc8	add	x0, sp, #0x10
000000000035afcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035afd0	add	x0, x19, #0x8
000000000035afd4	add	x1, sp, #0x10
000000000035afd8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000035afdc	ldrsb	w8, [sp, #0x27]
000000000035afe0	tbz	w8, #0x1f, 0x35afec
000000000035afe4	ldr	x0, [sp, #0x10]
000000000035afe8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035afec	ldr	x0, [x21, #0x68]
000000000035aff0	ldr	x8, [x0]
000000000035aff4	ldr	x8, [x8, #0x10]
000000000035aff8	blr	x8
000000000035affc	stp	xzr, xzr, [sp, #0x10]
000000000035b000	str	xzr, [sp, #0x20]
000000000035b004	cbz	x0, 0x35b168
000000000035b008	mov	x22, x0
000000000035b00c	add	x8, sp, #0x10
000000000035b010	add	x23, x8, #0x10
000000000035b014	mov	x24, #0x7ffffffffffffff8
000000000035b018	mov	x25, #0x1fffffffffffffff
000000000035b01c	mov	x26, x0
000000000035b020	sub	x26, x26, #0x1
000000000035b024	str	x26, [sp, #0x28]
000000000035b028	ldr	x0, [x21, #0x68]
000000000035b02c	ldr	x8, [x0]
000000000035b030	ldr	x9, [x8, #0x58]
000000000035b034	add	x8, sp, #0x8
000000000035b038	add	x1, sp, #0x28
000000000035b03c	blr	x9
000000000035b040	ldr	x27, [sp, #0x8]
000000000035b044	cbz	x27, 0x35b058
000000000035b048	ldr	x8, [x27, #0x20]
000000000035b04c	cmp	x8, x21
000000000035b050	b.ne	0x35b058
000000000035b054	str	xzr, [x27, #0x20]
000000000035b058	str	xzr, [sp, #0x8]
000000000035b05c	ldp	x9, x8, [sp, #0x18]
000000000035b060	cmp	x9, x8
000000000035b064	b.hs	0x35b074
000000000035b068	str	x27, [x9], #0x8
000000000035b06c	str	x9, [sp, #0x18]
000000000035b070	b	0x35b0fc
000000000035b074	ldr	x10, [sp, #0x10]
000000000035b078	sub	x9, x9, x10
000000000035b07c	asr	x28, x9, #3
000000000035b080	add	x9, x28, #0x1
000000000035b084	lsr	x11, x9, #61
000000000035b088	cbnz	x11, 0x35b31c
000000000035b08c	sub	x8, x8, x10
000000000035b090	asr	x10, x8, #2
000000000035b094	cmp	x10, x9
000000000035b098	csel	x9, x10, x9, hi
000000000035b09c	cmp	x8, x24
000000000035b0a0	csel	x1, x9, x25, lo
000000000035b0a4	cbz	x1, 0x35b0b4
000000000035b0a8	mov	x0, x23
000000000035b0ac	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7cceNodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000035b0b0	b	0x35b0b8
000000000035b0b4	mov	x0, #0x0
000000000035b0b8	add	x9, x0, x28, lsl #3
000000000035b0bc	mov	x10, x9
000000000035b0c0	str	x27, [x10], #0x8
000000000035b0c4	ldp	x11, x8, [sp, #0x10]
000000000035b0c8	cmp	x8, x11
000000000035b0cc	b.eq	0x35b0e4
000000000035b0d0	ldr	x12, [x8, #-0x8]!
000000000035b0d4	str	x12, [x9, #-0x8]!
000000000035b0d8	cmp	x8, x11
000000000035b0dc	b.ne	0x35b0d0
000000000035b0e0	ldr	x8, [sp, #0x10]
000000000035b0e4	add	x11, x0, x1, lsl #3
000000000035b0e8	stp	x9, x10, [sp, #0x10]
000000000035b0ec	str	x11, [sp, #0x20]
000000000035b0f0	cbz	x8, 0x35b0fc
000000000035b0f4	mov	x0, x8
000000000035b0f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035b0fc	ldr	x0, [sp, #0x8]
000000000035b100	str	xzr, [sp, #0x8]
000000000035b104	cbz	x0, 0x35b114
000000000035b108	ldr	x8, [x0]
000000000035b10c	ldr	x8, [x8, #0x8]
000000000035b110	blr	x8
000000000035b114	cbnz	x26, 0x35b020
000000000035b118	sub	x22, x22, #0x1
000000000035b11c	ldr	x8, [sp, #0x10]
000000000035b120	ldr	x21, [x8, x22, lsl #3]
000000000035b124	ldr	x0, [x19, #0x68]
000000000035b128	ldr	x8, [x0]
000000000035b12c	ldr	x8, [x8, #0x50]
000000000035b130	mov	x1, x21
000000000035b134	blr	x8
000000000035b138	cbz	w0, 0x35b140
000000000035b13c	str	x19, [x21, #0x20]
000000000035b140	ldr	x8, [x19, #0x60]
000000000035b144	add	x8, x8, #0x1
000000000035b148	str	x8, [x21, #0x60]
000000000035b14c	ldr	x8, [x21]
000000000035b150	ldr	x8, [x8, #0x50]
000000000035b154	mov	x0, x21
000000000035b158	blr	x8
000000000035b15c	sub	x22, x22, #0x1
000000000035b160	cmn	x22, #0x1
000000000035b164	b.ne	0x35b11c
000000000035b168	mov	x23, #0x0
000000000035b16c	add	x22, x20, #0x168
000000000035b170	movi	d8, #0000000000000000
000000000035b174	ldr	x0, [x19, #0x68]
000000000035b178	ldr	x8, [x0]
000000000035b17c	ldr	x8, [x8, #0x10]
000000000035b180	blr	x8
000000000035b184	cmp	x23, x0
000000000035b188	b.hs	0x35b220
000000000035b18c	str	x23, [sp, #0x28]
000000000035b190	ldr	x0, [x19, #0x68]
000000000035b194	ldr	x8, [x0]
000000000035b198	ldr	x8, [x8, #0x40]
000000000035b19c	add	x1, sp, #0x28
000000000035b1a0	blr	x8
000000000035b1a4	ldr	x9, [x22]
000000000035b1a8	fmov	d9, #1.00000000
000000000035b1ac	cbz	x9, 0x35b1e8
000000000035b1b0	mov	x8, x22
000000000035b1b4	ldr	x10, [x9, #0x20]
000000000035b1b8	add	x11, x9, #0x8
000000000035b1bc	cmp	x10, x0
000000000035b1c0	csel	x10, x11, x9, lo
000000000035b1c4	csel	x8, x8, x9, lo
000000000035b1c8	ldr	x9, [x10]
000000000035b1cc	cbnz	x9, 0x35b1b4
000000000035b1d0	cmp	x8, x22
000000000035b1d4	b.eq	0x35b1e8
000000000035b1d8	ldr	x9, [x8, #0x20]
000000000035b1dc	cmp	x0, x9
000000000035b1e0	b.lo	0x35b1e8
000000000035b1e4	ldr	d9, [x8, #0x28]
000000000035b1e8	ldr	x21, [x19, #0xa0]
000000000035b1ec	ldp	x8, x9, [x21, #0x10]!
000000000035b1f0	sub	x9, x9, x8
000000000035b1f4	add	x20, x23, #0x1
000000000035b1f8	cmp	x23, x9, asr #3
000000000035b1fc	b.lo	0x35b210
000000000035b200	mov	x0, x21
000000000035b204	mov	x1, x20
000000000035b208	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
000000000035b20c	ldr	x8, [x21]
000000000035b210	str	d9, [x8, x23, lsl #3]
000000000035b214	fadd	d8, d8, d9
000000000035b218	mov	x23, x20
000000000035b21c	b	0x35b174
000000000035b220	mov	x22, #0x0
000000000035b224	mov	x8, #0x7fefffffffffffff
000000000035b228	fmov	d9, x8
000000000035b22c	ldr	x0, [x19, #0x68]
000000000035b230	ldr	x8, [x0]
000000000035b234	ldr	x8, [x8, #0x10]
000000000035b238	blr	x8
000000000035b23c	cmp	x22, x0
000000000035b240	b.hs	0x35b288
000000000035b244	ldr	x21, [x19, #0xa0]
000000000035b248	ldp	x8, x9, [x21, #0x10]!
000000000035b24c	ldr	d10, [x8, x22, lsl #3]
000000000035b250	sub	x9, x9, x8
000000000035b254	add	x20, x22, #0x1
000000000035b258	cmp	x22, x9, asr #3
000000000035b25c	b.lo	0x35b270
000000000035b260	mov	x0, x21
000000000035b264	mov	x1, x20
000000000035b268	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
000000000035b26c	ldr	x8, [x21]
000000000035b270	fdiv	d0, d10, d8
000000000035b274	str	d0, [x8, x22, lsl #3]
000000000035b278	fcmp	d0, d9
000000000035b27c	fcsel	d9, d0, d9, mi
000000000035b280	mov	x22, x20
000000000035b284	b	0x35b22c
000000000035b288	mov	x22, #0x0
000000000035b28c	ldr	x0, [x19, #0x68]
000000000035b290	ldr	x8, [x0]
000000000035b294	ldr	x8, [x8, #0x10]
000000000035b298	blr	x8
000000000035b29c	cmp	x22, x0
000000000035b2a0	b.hs	0x35b2e0
000000000035b2a4	ldr	x21, [x19, #0xa0]
000000000035b2a8	ldp	x8, x9, [x21, #0x10]!
000000000035b2ac	ldr	d8, [x8, x22, lsl #3]
000000000035b2b0	sub	x9, x9, x8
000000000035b2b4	add	x20, x22, #0x1
000000000035b2b8	cmp	x22, x9, asr #3
000000000035b2bc	b.lo	0x35b2d0
000000000035b2c0	mov	x0, x21
000000000035b2c4	mov	x1, x20
000000000035b2c8	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
000000000035b2cc	ldr	x8, [x21]
000000000035b2d0	fdiv	d0, d8, d9
000000000035b2d4	str	d0, [x8, x22, lsl #3]
000000000035b2d8	mov	x22, x20
000000000035b2dc	b	0x35b28c
000000000035b2e0	ldr	x0, [sp, #0x10]
000000000035b2e4	cbz	x0, 0x35b2f0
000000000035b2e8	str	x0, [sp, #0x18]
000000000035b2ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035b2f0	mov	x0, x19
000000000035b2f4	ldp	x29, x30, [sp, #0xa0]
000000000035b2f8	ldp	x20, x19, [sp, #0x90]
000000000035b2fc	ldp	x22, x21, [sp, #0x80]
000000000035b300	ldp	x24, x23, [sp, #0x70]
000000000035b304	ldp	x26, x25, [sp, #0x60]
000000000035b308	ldp	x28, x27, [sp, #0x50]
000000000035b30c	ldp	d9, d8, [sp, #0x40]
000000000035b310	ldp	d11, d10, [sp, #0x30]
000000000035b314	add	sp, sp, #0xb0
000000000035b318	ret
000000000035b31c	add	x0, sp, #0x10
000000000035b320	bl	__ZNKSt3__16vectorIP7cceNodeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000035b324	brk	#0x1
000000000035b328	mov	x20, x0
000000000035b32c	ldrsb	w8, [sp, #0x27]
000000000035b330	tbz	w8, #0x1f, 0x35b398
000000000035b334	ldr	x0, [sp, #0x10]
000000000035b338	b	0x35b394
000000000035b33c	mov	x20, x0
000000000035b340	mov	x0, x19
000000000035b344	b	0x35b394
000000000035b348	b	0x35b34c
000000000035b34c	mov	x20, x0
000000000035b350	ldr	x0, [sp, #0x8]
000000000035b354	str	xzr, [sp, #0x8]
; ... (truncated 18 instructions)
```

### `cceHELMParserAssistant::RegisterConnection(char const*, char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant18RegisterConnectionEPKcS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：188 行

```asm
000000000035cf40	sub	sp, sp, #0x90
000000000035cf44	stp	x22, x21, [sp, #0x60]
000000000035cf48	stp	x20, x19, [sp, #0x70]
000000000035cf4c	stp	x29, x30, [sp, #0x80]
000000000035cf50	add	x29, sp, #0x80
000000000035cf54	ldr	w8, [x0, #0xd8]
000000000035cf58	cmp	w8, #0x2
000000000035cf5c	b.ne	0x35d09c
000000000035cf60	mov	x20, x2
000000000035cf64	mov	x19, x0
000000000035cf68	sub	x0, x29, #0x38
000000000035cf6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035cf70	add	x0, sp, #0x30
000000000035cf74	mov	x1, x20
000000000035cf78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035cf7c	ldr	x20, [x19, #0x90]
000000000035cf80	add	x0, x20, #0xa0
000000000035cf84	sub	x1, x29, #0x38
000000000035cf88	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPvEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_S8_EElEERKT_
000000000035cf8c	add	x8, x20, #0xa8
000000000035cf90	cmp	x8, x0
000000000035cf94	b.eq	0x35d0cc
000000000035cf98	ldr	x20, [x0, #0x38]
000000000035cf9c	str	x20, [sp, #0x28]
000000000035cfa0	ldr	x21, [x19, #0x90]
000000000035cfa4	add	x0, x21, #0xa0
000000000035cfa8	add	x1, sp, #0x30
000000000035cfac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPvEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_S8_EElEERKT_
000000000035cfb0	add	x8, x21, #0xa8
000000000035cfb4	cmp	x8, x0
000000000035cfb8	b.eq	0x35d12c
000000000035cfbc	ldr	x21, [x0, #0x38]
000000000035cfc0	stp	x21, xzr, [sp, #0x8]
000000000035cfc4	stp	xzr, xzr, [sp, #0x18]
000000000035cfc8	add	x2, x19, #0xe0
000000000035cfcc	add	x3, x19, #0x130
000000000035cfd0	add	x4, sp, #0x28
000000000035cfd4	add	x5, sp, #0x10
000000000035cfd8	mov	x0, x19
000000000035cfdc	mov	x1, x20
000000000035cfe0	bl	__ZN22cceHELMParserAssistant21MakeConnectionDataPtrEP7cceNodeRNS_15MonomerPositionERNS_22MonomerAttachmentPointERS1_RNSt3__112basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEE
000000000035cfe4	mov	x20, x0
000000000035cfe8	add	x2, x19, #0x108
000000000035cfec	add	x3, x19, #0x148
000000000035cff0	add	x4, sp, #0x8
000000000035cff4	add	x5, sp, #0x10
000000000035cff8	mov	x0, x19
000000000035cffc	mov	x1, x21
000000000035d000	bl	__ZN22cceHELMParserAssistant21MakeConnectionDataPtrEP7cceNodeRNS_15MonomerPositionERNS_22MonomerAttachmentPointERS1_RNSt3__112basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEE
000000000035d004	mov	x21, x0
000000000035d008	mov	w0, #0x48
000000000035d00c	bl	0x889298 ; symbol stub for: __Znwm
000000000035d010	mov	x2, x0
000000000035d014	ldr	x8, [sp, #0x28]
000000000035d018	ldr	x9, [sp, #0x8]
000000000035d01c	movi.2d	v0, #0000000000000000
000000000035d020	stur	q0, [x0, #0x8]
000000000035d024	stur	q0, [x0, #0x18]
000000000035d028	stp	x8, x9, [x0, #0x28]
000000000035d02c	adrp	x8, 1646 ; 0x9cb000
000000000035d030	add	x8, x8, #0x378
000000000035d034	add	x8, x8, #0x10
000000000035d038	str	x8, [x0]
000000000035d03c	stp	x20, x21, [x0, #0x38]
000000000035d040	ldr	x8, [x19, #0x90]
000000000035d044	add	x0, x8, #0xb8
000000000035d048	add	x1, sp, #0x10
000000000035d04c	bl	__ZN29cceOwnerRandomAccessContainerINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE13cceConnectionE3SetERKS6_PS7_
000000000035d050	mov	x0, x19
000000000035d054	bl	__ZN22cceHELMParserAssistant18ResetForConnectionEv
000000000035d058	ldrsb	w8, [sp, #0x27]
000000000035d05c	tbz	w8, #0x1f, 0x35d068
000000000035d060	ldr	x0, [sp, #0x10]
000000000035d064	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035d068	ldrsb	w8, [sp, #0x47]
000000000035d06c	tbz	w8, #0x1f, 0x35d078
000000000035d070	ldr	x0, [sp, #0x30]
000000000035d074	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035d078	ldursb	w8, [x29, #-0x21]
000000000035d07c	tbz	w8, #0x1f, 0x35d088
000000000035d080	ldur	x0, [x29, #-0x38]
000000000035d084	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035d088	ldp	x29, x30, [sp, #0x80]
000000000035d08c	ldp	x20, x19, [sp, #0x70]
000000000035d090	ldp	x22, x21, [sp, #0x60]
000000000035d094	add	sp, sp, #0x90
000000000035d098	ret
000000000035d09c	mov	w0, #0x10
000000000035d0a0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035d0a4	mov	x20, x0
000000000035d0a8	adrp	x1, 1481 ; 0x926000
000000000035d0ac	add	x1, x1, #0xaed ; literal pool for: "A connection definition is incomplete"
000000000035d0b0	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035d0b4	adrp	x1, 1641 ; 0x9c6000
000000000035d0b8	add	x1, x1, #0x970
000000000035d0bc	adrp	x2, -4 ; 0x359000
000000000035d0c0	add	x2, x2, #0xee4
000000000035d0c4	mov	x0, x20
000000000035d0c8	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035d0cc	mov	w0, #0x10
000000000035d0d0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035d0d4	mov	x20, x0
000000000035d0d8	adrp	x0, 1481 ; 0x926000
000000000035d0dc	add	x0, x0, #0xb13 ; literal pool for: "No sequence found with name: "
000000000035d0e0	add	x8, sp, #0x10
000000000035d0e4	sub	x1, x29, #0x38
000000000035d0e8	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000035d0ec	mov	w21, #0x1
000000000035d0f0	add	x1, sp, #0x10
000000000035d0f4	mov	x0, x20
000000000035d0f8	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035d0fc	adrp	x8, 1641 ; 0x9c6000
000000000035d100	add	x8, x8, #0xa98
000000000035d104	add	x8, x8, #0x10
000000000035d108	str	x8, [x20]
000000000035d10c	mov	w21, #0x0
000000000035d110	adrp	x1, 1641 ; 0x9c6000
000000000035d114	add	x1, x1, #0x970
000000000035d118	adrp	x2, -4 ; 0x359000
000000000035d11c	add	x2, x2, #0xee4
000000000035d120	mov	x0, x20
000000000035d124	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035d128	b	0x35d188
000000000035d12c	mov	w0, #0x10
000000000035d130	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035d134	mov	x20, x0
000000000035d138	adrp	x0, 1481 ; 0x926000
000000000035d13c	add	x0, x0, #0xb13 ; literal pool for: "No sequence found with name: "
000000000035d140	add	x8, sp, #0x10
000000000035d144	add	x1, sp, #0x30
000000000035d148	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000035d14c	mov	w21, #0x1
000000000035d150	add	x1, sp, #0x10
000000000035d154	mov	x0, x20
000000000035d158	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035d15c	adrp	x8, 1641 ; 0x9c6000
000000000035d160	add	x8, x8, #0xa98
000000000035d164	add	x8, x8, #0x10
000000000035d168	str	x8, [x20]
000000000035d16c	mov	w21, #0x0
000000000035d170	adrp	x1, 1641 ; 0x9c6000
000000000035d174	add	x1, x1, #0x970
000000000035d178	adrp	x2, -4 ; 0x359000
000000000035d17c	add	x2, x2, #0xee4
000000000035d180	mov	x0, x20
000000000035d184	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035d188	brk	#0x1
000000000035d18c	b	0x35d194
000000000035d190	b	0x35d1b8
000000000035d194	mov	x19, x0
000000000035d198	ldrsb	w8, [sp, #0x27]
000000000035d19c	tbz	w8, #0x1f, 0x35d1b0
000000000035d1a0	ldr	x0, [sp, #0x10]
000000000035d1a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035d1a8	tbnz	w21, #0x0, 0x35d1bc
000000000035d1ac	b	0x35d208
000000000035d1b0	cbnz	w21, 0x35d1bc
000000000035d1b4	b	0x35d208
000000000035d1b8	mov	x19, x0
000000000035d1bc	mov	x0, x20
000000000035d1c0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035d1c4	b	0x35d208
000000000035d1c8	mov	x19, x0
000000000035d1cc	mov	x0, x20
000000000035d1d0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035d1d4	b	0x35d228
000000000035d1d8	b	0x35d1f4
000000000035d1dc	b	0x35d1f4
000000000035d1e0	b	0x35d1e4
000000000035d1e4	mov	x19, x0
000000000035d1e8	b	0x35d208
000000000035d1ec	mov	x19, x0
000000000035d1f0	b	0x35d218
000000000035d1f4	mov	x19, x0
000000000035d1f8	ldrsb	w8, [sp, #0x27]
000000000035d1fc	tbz	w8, #0x1f, 0x35d208
000000000035d200	ldr	x0, [sp, #0x10]
000000000035d204	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035d208	ldrsb	w8, [sp, #0x47]
000000000035d20c	tbz	w8, #0x1f, 0x35d218
000000000035d210	ldr	x0, [sp, #0x30]
000000000035d214	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035d218	ldursb	w8, [x29, #-0x21]
000000000035d21c	tbz	w8, #0x1f, 0x35d228
000000000035d220	ldur	x0, [x29, #-0x38]
000000000035d224	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035d228	mov	x0, x19
000000000035d22c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::GetMonomerFromDB(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cceNode*)`

- **符号原名**：`__ZN22cceHELMParserAssistant16GetMonomerFromDBERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP7cceNode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：160 行

```asm
00000000003597f8	sub	sp, sp, #0xd0
00000000003597fc	stp	x24, x23, [sp, #0x90]
0000000000359800	stp	x22, x21, [sp, #0xa0]
0000000000359804	stp	x20, x19, [sp, #0xb0]
0000000000359808	stp	x29, x30, [sp, #0xc0]
000000000035980c	add	x29, sp, #0xc0
0000000000359810	mov	x20, x2
0000000000359814	mov	x21, x1
0000000000359818	mov	x19, x0
000000000035981c	add	x0, sp, #0x38
0000000000359820	bl	__ZN20cceMonomerIdentifierC1Ev
0000000000359824	add	x0, sp, #0x38
0000000000359828	mov	x1, x21
000000000035982c	bl	__ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000359830	cbz	x20, 0x359848
0000000000359834	ldr	x8, [x20]
0000000000359838	ldr	x8, [x8, #0x18]
000000000035983c	mov	x0, x20
0000000000359840	blr	x8
0000000000359844	tbnz	w0, #0x13, 0x359850
0000000000359848	mov	w20, #0x1
000000000035984c	b	0x359854
0000000000359850	ldr	w20, [x20, #0xb8]
0000000000359854	add	x0, sp, #0x38
0000000000359858	mov	x1, x20
000000000035985c	bl	__ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
0000000000359860	mov	x0, x19
0000000000359864	bl	__ZN22cceHELMParserAssistant22CalculateBranchedStateEv
0000000000359868	mov	w8, #0x2
000000000035986c	mov	w9, #0x1
0000000000359870	mov	w10, #0x4
0000000000359874	cmp	w0, #0x0
0000000000359878	csel	w10, w10, w8, ne
000000000035987c	cmp	w20, #0x8
0000000000359880	csel	w9, w9, w10, ne
0000000000359884	cmp	w20, #0x4
0000000000359888	csel	w1, w8, w9, eq
000000000035988c	add	x0, sp, #0x38
0000000000359890	bl	__ZN20cceMonomerIdentifier14SetMonomerTypeE14cceMonomerType
0000000000359894	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000359898	add	x1, sp, #0x38
000000000035989c	mov	w2, #0x1
00000000003598a0	mov	x3, #0x0
00000000003598a4	bl	__ZN17cceMonomerManager13CreateMonomerERK20cceMonomerIdentifier16cceMonomerStatusPKNSt3__16vectorINS4_12basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS9_ISB_EEEE
00000000003598a8	mov	x19, x0
00000000003598ac	cbz	x0, 0x35992c
00000000003598b0	add	x8, sp, #0x28
00000000003598b4	add	x21, x8, #0x8
00000000003598b8	ldp	x8, x9, [x19, #0xd0]
00000000003598bc	stp	x8, x9, [sp, #0x28]
00000000003598c0	cbz	x9, 0x3598d0
00000000003598c4	add	x9, x9, #0x8
00000000003598c8	mov	w10, #0x1
00000000003598cc	ldadd	w10, w9, [x9]
00000000003598d0	cbz	x8, 0x359924
00000000003598d4	add	x8, sp, #0x8
00000000003598d8	add	x22, x8, #0x8
00000000003598dc	ldp	x0, x8, [x19, #0xd0]
00000000003598e0	stp	x0, x8, [sp, #0x8]
00000000003598e4	cbz	x8, 0x3598f4
00000000003598e8	add	x8, x8, #0x8
00000000003598ec	mov	w9, #0x1
00000000003598f0	ldadd	w9, w8, [x8]
00000000003598f4	add	x23, sp, #0x18
00000000003598f8	add	x8, sp, #0x18
00000000003598fc	bl	__ZNK18cceMonomerTemplate12GetStructureEv
0000000000359900	ldr	x24, [sp, #0x18]
0000000000359904	add	x0, x23, #0x8
0000000000359908	bl	__ZN5boost6detail12shared_countD2Ev
000000000035990c	mov	x0, x22
0000000000359910	bl	__ZN5boost6detail12shared_countD2Ev
0000000000359914	mov	x0, x21
0000000000359918	bl	__ZN5boost6detail12shared_countD2Ev
000000000035991c	cbnz	x24, 0x3599e8
0000000000359920	b	0x35992c
0000000000359924	mov	x0, x21
0000000000359928	bl	__ZN5boost6detail12shared_countD2Ev
000000000035992c	cmp	w20, #0x8
0000000000359930	b.ne	0x3599e8
0000000000359934	add	x0, sp, #0x38
0000000000359938	bl	__ZNK20cceMonomerIdentifier14GetMonomerTypeEv
000000000035993c	cmp	w0, #0x2
0000000000359940	b.ne	0x3599e8
0000000000359944	add	x0, sp, #0x38
0000000000359948	mov	w1, #0x4
000000000035994c	bl	__ZN20cceMonomerIdentifier14SetMonomerTypeE14cceMonomerType
0000000000359950	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000359954	add	x1, sp, #0x38
0000000000359958	mov	w2, #0x1
000000000035995c	mov	x3, #0x0
0000000000359960	bl	__ZN17cceMonomerManager13CreateMonomerERK20cceMonomerIdentifier16cceMonomerStatusPKNSt3__16vectorINS4_12basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS9_ISB_EEEE
0000000000359964	mov	x20, x0
0000000000359968	cbz	x0, 0x3599e8
000000000035996c	add	x8, sp, #0x28
0000000000359970	add	x21, x8, #0x8
0000000000359974	ldp	x8, x9, [x20, #0xd0]
0000000000359978	stp	x8, x9, [sp, #0x28]
000000000035997c	cbz	x9, 0x35998c
0000000000359980	add	x9, x9, #0x8
0000000000359984	mov	w10, #0x1
0000000000359988	ldadd	w10, w9, [x9]
000000000035998c	cbz	x8, 0x3599e0
0000000000359990	add	x8, sp, #0x8
0000000000359994	add	x22, x8, #0x8
0000000000359998	ldp	x0, x8, [x20, #0xd0]
000000000035999c	stp	x0, x8, [sp, #0x8]
00000000003599a0	cbz	x8, 0x3599b0
00000000003599a4	add	x8, x8, #0x8
00000000003599a8	mov	w9, #0x1
00000000003599ac	ldadd	w9, w8, [x8]
00000000003599b0	add	x23, sp, #0x18
00000000003599b4	add	x8, sp, #0x18
00000000003599b8	bl	__ZNK18cceMonomerTemplate12GetStructureEv
00000000003599bc	ldr	x24, [sp, #0x18]
00000000003599c0	add	x0, x23, #0x8
00000000003599c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003599c8	mov	x0, x22
00000000003599cc	bl	__ZN5boost6detail12shared_countD2Ev
00000000003599d0	mov	x0, x21
00000000003599d4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003599d8	cbnz	x24, 0x3599ec
00000000003599dc	b	0x3599e8
00000000003599e0	mov	x0, x21
00000000003599e4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003599e8	mov	x20, x19
00000000003599ec	ldrsb	w8, [sp, #0x8f]
00000000003599f0	tbz	w8, #0x1f, 0x3599fc
00000000003599f4	ldr	x0, [sp, #0x78]
00000000003599f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003599fc	ldrsb	w8, [sp, #0x67]
0000000000359a00	tbz	w8, #0x1f, 0x359a0c
0000000000359a04	ldr	x0, [sp, #0x50]
0000000000359a08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000359a0c	ldrsb	w8, [sp, #0x4f]
0000000000359a10	tbz	w8, #0x1f, 0x359a1c
0000000000359a14	ldr	x0, [sp, #0x38]
0000000000359a18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000359a1c	mov	x0, x20
0000000000359a20	ldp	x29, x30, [sp, #0xc0]
0000000000359a24	ldp	x20, x19, [sp, #0xb0]
0000000000359a28	ldp	x22, x21, [sp, #0xa0]
0000000000359a2c	ldp	x24, x23, [sp, #0x90]
0000000000359a30	add	sp, sp, #0xd0
0000000000359a34	ret
0000000000359a38	b	0x359a40
0000000000359a3c	b	0x359a64
0000000000359a40	mov	x19, x0
0000000000359a44	mov	x0, x22
0000000000359a48	bl	__ZN5boost6detail12shared_countD2Ev
0000000000359a4c	mov	x0, x21
0000000000359a50	bl	__ZN5boost6detail12shared_countD2Ev
0000000000359a54	b	0x359a68
0000000000359a58	b	0x359a64
0000000000359a5c	b	0x359a64
0000000000359a60	b	0x359a64
0000000000359a64	mov	x19, x0
0000000000359a68	add	x0, sp, #0x38
0000000000359a6c	bl	__ZN20cceMonomerIdentifierD1Ev
0000000000359a70	mov	x0, x19
0000000000359a74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::StartSequence(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant13StartSequenceEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：150 行

```asm
000000000035a72c	sub	sp, sp, #0x60
000000000035a730	stp	x22, x21, [sp, #0x30]
000000000035a734	stp	x20, x19, [sp, #0x40]
000000000035a738	stp	x29, x30, [sp, #0x50]
000000000035a73c	add	x29, sp, #0x50
000000000035a740	mov	x20, x1
000000000035a744	mov	x19, x0
000000000035a748	add	x0, sp, #0x18
000000000035a74c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035a750	ldr	x22, [x19, #0x90]
000000000035a754	mov	x0, sp
000000000035a758	mov	x1, x20
000000000035a75c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035a760	add	x0, x22, #0xa0
000000000035a764	mov	x1, sp
000000000035a768	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPvEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_S8_EElEERKT_
000000000035a76c	mov	x21, x0
000000000035a770	add	x22, x22, #0xa8
000000000035a774	ldrsb	w8, [sp, #0x17]
000000000035a778	tbz	w8, #0x1f, 0x35a784
000000000035a77c	ldr	x0, [sp]
000000000035a780	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a784	cmp	x22, x21
000000000035a788	b.ne	0x35a848
000000000035a78c	mov	x0, x19
000000000035a790	bl	__ZN22cceHELMParserAssistant17GetWorkingPolymerEv
000000000035a794	add	x0, x0, #0x8
000000000035a798	add	x1, sp, #0x18
000000000035a79c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000035a7a0	mov	x0, x19
000000000035a7a4	bl	__ZN22cceHELMParserAssistant17GetWorkingPolymerEv
000000000035a7a8	mov	x21, x0
000000000035a7ac	add	x0, sp, #0x18
000000000035a7b0	bl	__Z18GetPolymerTypeEnumRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000035a7b4	str	w0, [x21, #0xb8]
000000000035a7b8	mov	x0, x19
000000000035a7bc	bl	__ZN22cceHELMParserAssistant17GetWorkingPolymerEv
000000000035a7c0	ldr	x8, [x19, #0x198]
000000000035a7c4	str	x8, [x0, #0xc0]
000000000035a7c8	add	x8, x8, #0x1
000000000035a7cc	str	x8, [x19, #0x198]
000000000035a7d0	ldr	x21, [x19, #0x90]
000000000035a7d4	mov	x0, sp
000000000035a7d8	mov	x1, x20
000000000035a7dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035a7e0	mov	x0, x19
000000000035a7e4	bl	__ZN22cceHELMParserAssistant17GetWorkingPolymerEv
000000000035a7e8	mov	x2, x0
000000000035a7ec	add	x0, x21, #0x98
000000000035a7f0	mov	x1, sp
000000000035a7f4	bl	__ZN29cceOwnerRandomAccessContainerINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE7cceNodeE3SetERKS6_PS7_
000000000035a7f8	ldrsb	w8, [sp, #0x17]
000000000035a7fc	tbz	w8, #0x1f, 0x35a808
000000000035a800	ldr	x0, [sp]
000000000035a804	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a808	mov	x0, x19
000000000035a80c	bl	__ZN22cceHELMParserAssistant17GetWorkingPolymerEv
000000000035a810	ldr	w8, [x0, #0xb8]
000000000035a814	cmp	w8, #0x1
000000000035a818	b.eq	0x35a8a8
000000000035a81c	mov	x0, x19
000000000035a820	bl	__ZN22cceHELMParserAssistant18ResetForConnectionEv
000000000035a824	ldrsb	w8, [sp, #0x2f]
000000000035a828	tbz	w8, #0x1f, 0x35a834
000000000035a82c	ldr	x0, [sp, #0x18]
000000000035a830	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a834	ldp	x29, x30, [sp, #0x50]
000000000035a838	ldp	x20, x19, [sp, #0x40]
000000000035a83c	ldp	x22, x21, [sp, #0x30]
000000000035a840	add	sp, sp, #0x60
000000000035a844	ret
000000000035a848	mov	w0, #0x10
000000000035a84c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035a850	mov	x20, x0
000000000035a854	adrp	x0, 1484 ; 0x926000
000000000035a858	add	x0, x0, #0x7f6 ; literal pool for: "Already have a group called: "
000000000035a85c	mov	x8, sp
000000000035a860	add	x1, sp, #0x18
000000000035a864	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000035a868	mov	w21, #0x1
000000000035a86c	mov	x1, sp
000000000035a870	mov	x0, x20
000000000035a874	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a878	adrp	x8, 1644 ; 0x9c6000
000000000035a87c	add	x8, x8, #0xa98
000000000035a880	add	x8, x8, #0x10
000000000035a884	str	x8, [x20]
000000000035a888	mov	w21, #0x0
000000000035a88c	adrp	x1, 1644 ; 0x9c6000
000000000035a890	add	x1, x1, #0x970
000000000035a894	adrp	x2, -1 ; 0x359000
000000000035a898	add	x2, x2, #0xee4
000000000035a89c	mov	x0, x20
000000000035a8a0	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035a8a4	b	0x35a904
000000000035a8a8	mov	w0, #0x10
000000000035a8ac	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035a8b0	mov	x20, x0
000000000035a8b4	adrp	x0, 1484 ; 0x926000
000000000035a8b8	add	x0, x0, #0x814 ; literal pool for: "Unrecognized polymer type: "
000000000035a8bc	mov	x8, sp
000000000035a8c0	add	x1, sp, #0x18
000000000035a8c4	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000035a8c8	mov	w21, #0x1
000000000035a8cc	mov	x1, sp
000000000035a8d0	mov	x0, x20
000000000035a8d4	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a8d8	adrp	x8, 1644 ; 0x9c6000
000000000035a8dc	add	x8, x8, #0xa98
000000000035a8e0	add	x8, x8, #0x10
000000000035a8e4	str	x8, [x20]
000000000035a8e8	mov	w21, #0x0
000000000035a8ec	adrp	x1, 1644 ; 0x9c6000
000000000035a8f0	add	x1, x1, #0x970
000000000035a8f4	adrp	x2, -1 ; 0x359000
000000000035a8f8	add	x2, x2, #0xee4
000000000035a8fc	mov	x0, x20
000000000035a900	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035a904	brk	#0x1
000000000035a908	b	0x35a910
000000000035a90c	b	0x35a934
000000000035a910	mov	x19, x0
000000000035a914	ldrsb	w8, [sp, #0x17]
000000000035a918	tbz	w8, #0x1f, 0x35a92c
000000000035a91c	ldr	x0, [sp]
000000000035a920	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a924	tbnz	w21, #0x0, 0x35a938
000000000035a928	b	0x35a96c
000000000035a92c	cbnz	w21, 0x35a938
000000000035a930	b	0x35a96c
000000000035a934	mov	x19, x0
000000000035a938	mov	x0, x20
000000000035a93c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035a940	b	0x35a96c
000000000035a944	b	0x35a968
000000000035a948	b	0x35a950
000000000035a94c	b	0x35a968
000000000035a950	mov	x19, x0
000000000035a954	ldrsb	w8, [sp, #0x17]
000000000035a958	tbz	w8, #0x1f, 0x35a96c
000000000035a95c	ldr	x0, [sp]
000000000035a960	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a964	b	0x35a96c
000000000035a968	mov	x19, x0
000000000035a96c	ldrsb	w8, [sp, #0x2f]
000000000035a970	tbz	w8, #0x1f, 0x35a97c
000000000035a974	ldr	x0, [sp, #0x18]
000000000035a978	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a97c	mov	x0, x19
000000000035a980	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::RegisterCustomMonomerDefinition(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant31RegisterCustomMonomerDefinitionEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
000000000035a1d4	sub	sp, sp, #0x60
000000000035a1d8	stp	x22, x21, [sp, #0x30]
000000000035a1dc	stp	x20, x19, [sp, #0x40]
000000000035a1e0	stp	x29, x30, [sp, #0x50]
000000000035a1e4	add	x29, sp, #0x50
000000000035a1e8	mov	x19, x0
000000000035a1ec	add	x0, sp, #0x18
000000000035a1f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035a1f4	add	x0, sp, #0x18
000000000035a1f8	bl	__ZN10cceMonomer18IsHELMInlineSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a1fc	cbz	w0, 0x35a294
000000000035a200	mov	x8, sp
000000000035a204	mov	x0, x19
000000000035a208	bl	__ZN22cceHELMParserAssistant29GenerateNextInlineMonomerNameEv
000000000035a20c	mov	x1, sp
000000000035a210	add	x2, sp, #0x18
000000000035a214	mov	x0, x19
000000000035a218	bl	__ZN22cceHELMParserAssistant17MakeInlineMonomerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000035a21c	mov	x20, x0
000000000035a220	ldrsb	w8, [sp, #0x17]
000000000035a224	tbz	w8, #0x1f, 0x35a230
000000000035a228	ldr	x0, [sp]
000000000035a22c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a230	cbnz	x20, 0x35a2ac
000000000035a234	mov	w0, #0x10
000000000035a238	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035a23c	mov	x20, x0
000000000035a240	adrp	x0, 1484 ; 0x926000
000000000035a244	add	x0, x0, #0x721 ; literal pool for: "Bad inline monomer: "
000000000035a248	mov	x8, sp
000000000035a24c	add	x1, sp, #0x18
000000000035a250	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000035a254	mov	w21, #0x1
000000000035a258	mov	x1, sp
000000000035a25c	mov	x0, x20
000000000035a260	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a264	adrp	x8, 1644 ; 0x9c6000
000000000035a268	add	x8, x8, #0xa98
000000000035a26c	add	x8, x8, #0x10
000000000035a270	str	x8, [x20]
000000000035a274	mov	w21, #0x0
000000000035a278	adrp	x1, 1644 ; 0x9c6000
000000000035a27c	add	x1, x1, #0x970
000000000035a280	adrp	x2, -1 ; 0x359000
000000000035a284	add	x2, x2, #0xee4
000000000035a288	mov	x0, x20
000000000035a28c	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035a290	b	0x35a368
000000000035a294	ldr	x2, [x19, #0x98]
000000000035a298	add	x1, sp, #0x18
000000000035a29c	mov	x0, x19
000000000035a2a0	bl	__ZN22cceHELMParserAssistant16GetMonomerFromDBERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP7cceNode
000000000035a2a4	mov	x20, x0
000000000035a2a8	cbz	x0, 0x35a30c
000000000035a2ac	ldr	x19, [x19, #0xa0]
000000000035a2b0	ldr	x0, [x19, #0x68]
000000000035a2b4	ldr	x8, [x0]
000000000035a2b8	ldr	x8, [x8, #0x50]
000000000035a2bc	mov	x1, x20
000000000035a2c0	blr	x8
000000000035a2c4	cbz	w0, 0x35a2cc
000000000035a2c8	str	x19, [x20, #0x20]
000000000035a2cc	ldr	x8, [x19, #0x60]
000000000035a2d0	add	x8, x8, #0x1
000000000035a2d4	str	x8, [x20, #0x60]
000000000035a2d8	ldr	x8, [x20]
000000000035a2dc	ldr	x8, [x8, #0x50]
000000000035a2e0	mov	x0, x20
000000000035a2e4	blr	x8
000000000035a2e8	ldrsb	w8, [sp, #0x2f]
000000000035a2ec	tbz	w8, #0x1f, 0x35a2f8
000000000035a2f0	ldr	x0, [sp, #0x18]
000000000035a2f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a2f8	ldp	x29, x30, [sp, #0x50]
000000000035a2fc	ldp	x20, x19, [sp, #0x40]
000000000035a300	ldp	x22, x21, [sp, #0x30]
000000000035a304	add	sp, sp, #0x60
000000000035a308	ret
000000000035a30c	mov	w0, #0x10
000000000035a310	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035a314	mov	x20, x0
000000000035a318	adrp	x0, 1484 ; 0x926000
000000000035a31c	add	x0, x0, #0x736 ; literal pool for: "Complex monomer not found: "
000000000035a320	mov	x8, sp
000000000035a324	add	x1, sp, #0x18
000000000035a328	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000035a32c	mov	w21, #0x1
000000000035a330	mov	x1, sp
000000000035a334	mov	x0, x20
000000000035a338	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a33c	adrp	x8, 1644 ; 0x9c6000
000000000035a340	add	x8, x8, #0xa98
000000000035a344	add	x8, x8, #0x10
000000000035a348	str	x8, [x20]
000000000035a34c	mov	w21, #0x0
000000000035a350	adrp	x1, 1644 ; 0x9c6000
000000000035a354	add	x1, x1, #0x970
000000000035a358	adrp	x2, -1 ; 0x359000
000000000035a35c	add	x2, x2, #0xee4
000000000035a360	mov	x0, x20
000000000035a364	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035a368	brk	#0x1
000000000035a36c	b	0x35a374
000000000035a370	b	0x35a398
000000000035a374	mov	x19, x0
000000000035a378	ldrsb	w8, [sp, #0x17]
000000000035a37c	tbz	w8, #0x1f, 0x35a390
000000000035a380	ldr	x0, [sp]
000000000035a384	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a388	tbnz	w21, #0x0, 0x35a39c
000000000035a38c	b	0x35a3c8
000000000035a390	cbnz	w21, 0x35a39c
000000000035a394	b	0x35a3c8
000000000035a398	mov	x19, x0
000000000035a39c	mov	x0, x20
000000000035a3a0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035a3a4	b	0x35a3c8
000000000035a3a8	mov	x19, x0
000000000035a3ac	ldrsb	w8, [sp, #0x17]
000000000035a3b0	tbz	w8, #0x1f, 0x35a3c8
000000000035a3b4	ldr	x0, [sp]
000000000035a3b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a3bc	b	0x35a3c8
000000000035a3c0	b	0x35a3c4
000000000035a3c4	mov	x19, x0
000000000035a3c8	ldrsb	w8, [sp, #0x2f]
000000000035a3cc	tbz	w8, #0x1f, 0x35a3d8
000000000035a3d0	ldr	x0, [sp, #0x18]
000000000035a3d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a3d8	mov	x0, x19
000000000035a3dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::RegisterStandardMonomerDefinition(char const*, bool)`

- **符号原名**：`__ZN22cceHELMParserAssistant33RegisterStandardMonomerDefinitionEPKcb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：130 行

```asm
0000000000359cdc	sub	sp, sp, #0x60
0000000000359ce0	stp	x22, x21, [sp, #0x30]
0000000000359ce4	stp	x20, x19, [sp, #0x40]
0000000000359ce8	stp	x29, x30, [sp, #0x50]
0000000000359cec	add	x29, sp, #0x50
0000000000359cf0	mov	x21, x2
0000000000359cf4	mov	x20, x1
0000000000359cf8	mov	x19, x0
0000000000359cfc	add	x0, sp, #0x18
0000000000359d00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000359d04	ldrb	w8, [sp, #0x2f]
0000000000359d08	sxtb	w9, w8
0000000000359d0c	ldr	x10, [sp, #0x20]
0000000000359d10	cmp	w9, #0x0
0000000000359d14	csel	x8, x10, x8, lt
0000000000359d18	cmp	x8, #0x2
0000000000359d1c	b.hs	0x359dc8
0000000000359d20	ldr	x8, [x19, #0x98]
0000000000359d24	cbz	x8, 0x359d48
0000000000359d28	mov	x1, x20
0000000000359d2c	mov	x2, x21
0000000000359d30	bl	__Z16IsMonomerUnknown14ccePolymerTypePKcb
0000000000359d34	tbz	w0, #0x0, 0x359d50
0000000000359d38	mov	x0, x19
0000000000359d3c	mov	x1, x20
0000000000359d40	bl	__ZN22cceHELMParserAssistant32RegisterUnknownMonomerDefinitionEPKc
0000000000359d44	b	0x359da4
0000000000359d48	mov	x2, #0x0
0000000000359d4c	b	0x359d54
0000000000359d50	ldr	x2, [x19, #0x98]
0000000000359d54	add	x1, sp, #0x18
0000000000359d58	mov	x0, x19
0000000000359d5c	bl	__ZN22cceHELMParserAssistant16GetMonomerFromDBERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP7cceNode
0000000000359d60	mov	x20, x0
0000000000359d64	cbz	x0, 0x359e28
0000000000359d68	ldr	x19, [x19, #0xa0]
0000000000359d6c	ldr	x0, [x19, #0x68]
0000000000359d70	ldr	x8, [x0]
0000000000359d74	ldr	x8, [x8, #0x50]
0000000000359d78	mov	x1, x20
0000000000359d7c	blr	x8
0000000000359d80	cbz	w0, 0x359d88
0000000000359d84	str	x19, [x20, #0x20]
0000000000359d88	ldr	x8, [x19, #0x60]
0000000000359d8c	add	x8, x8, #0x1
0000000000359d90	str	x8, [x20, #0x60]
0000000000359d94	ldr	x8, [x20]
0000000000359d98	ldr	x8, [x8, #0x50]
0000000000359d9c	mov	x0, x20
0000000000359da0	blr	x8
0000000000359da4	ldrsb	w8, [sp, #0x2f]
0000000000359da8	tbz	w8, #0x1f, 0x359db4
0000000000359dac	ldr	x0, [sp, #0x18]
0000000000359db0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000359db4	ldp	x29, x30, [sp, #0x50]
0000000000359db8	ldp	x20, x19, [sp, #0x40]
0000000000359dbc	ldp	x22, x21, [sp, #0x30]
0000000000359dc0	add	sp, sp, #0x60
0000000000359dc4	ret
0000000000359dc8	mov	w0, #0x10
0000000000359dcc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000359dd0	mov	x20, x0
0000000000359dd4	adrp	x0, 1485 ; 0x926000
0000000000359dd8	add	x0, x0, #0x6cd ; literal pool for: "Unexpected standard monomer name: "
0000000000359ddc	mov	x8, sp
0000000000359de0	add	x1, sp, #0x18
0000000000359de4	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000359de8	mov	w21, #0x1
0000000000359dec	mov	x1, sp
0000000000359df0	mov	x0, x20
0000000000359df4	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000359df8	adrp	x8, 1645 ; 0x9c6000
0000000000359dfc	add	x8, x8, #0xa98
0000000000359e00	add	x8, x8, #0x10
0000000000359e04	str	x8, [x20]
0000000000359e08	mov	w21, #0x0
0000000000359e0c	adrp	x1, 1645 ; 0x9c6000
0000000000359e10	add	x1, x1, #0x970
0000000000359e14	adrp	x2, 0 ; 0x359000
0000000000359e18	add	x2, x2, #0xee4
0000000000359e1c	mov	x0, x20
0000000000359e20	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000359e24	b	0x359e84
0000000000359e28	mov	w0, #0x10
0000000000359e2c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000359e30	mov	x20, x0
0000000000359e34	adrp	x0, 1485 ; 0x926000
0000000000359e38	add	x0, x0, #0x6f0 ; literal pool for: "Unknown standard monomer: "
0000000000359e3c	mov	x8, sp
0000000000359e40	add	x1, sp, #0x18
0000000000359e44	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000359e48	mov	w21, #0x1
0000000000359e4c	mov	x1, sp
0000000000359e50	mov	x0, x20
0000000000359e54	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000359e58	adrp	x8, 1645 ; 0x9c6000
0000000000359e5c	add	x8, x8, #0xa98
0000000000359e60	add	x8, x8, #0x10
0000000000359e64	str	x8, [x20]
0000000000359e68	mov	w21, #0x0
0000000000359e6c	adrp	x1, 1645 ; 0x9c6000
0000000000359e70	add	x1, x1, #0x970
0000000000359e74	adrp	x2, 0 ; 0x359000
0000000000359e78	add	x2, x2, #0xee4
0000000000359e7c	mov	x0, x20
0000000000359e80	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000359e84	brk	#0x1
0000000000359e88	b	0x359e90
0000000000359e8c	b	0x359eb4
0000000000359e90	mov	x19, x0
0000000000359e94	ldrsb	w8, [sp, #0x17]
0000000000359e98	tbz	w8, #0x1f, 0x359eac
0000000000359e9c	ldr	x0, [sp]
0000000000359ea0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000359ea4	tbnz	w21, #0x0, 0x359eb8
0000000000359ea8	b	0x359ecc
0000000000359eac	cbnz	w21, 0x359eb8
0000000000359eb0	b	0x359ecc
0000000000359eb4	mov	x19, x0
0000000000359eb8	mov	x0, x20
0000000000359ebc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000359ec0	b	0x359ecc
0000000000359ec4	b	0x359ec8
0000000000359ec8	mov	x19, x0
0000000000359ecc	ldrsb	w8, [sp, #0x2f]
0000000000359ed0	tbz	w8, #0x1f, 0x359edc
0000000000359ed4	ldr	x0, [sp, #0x18]
0000000000359ed8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000359edc	mov	x0, x19
0000000000359ee0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::RegisterRepeatCounts(int, int)`

- **符号原名**：`__ZN22cceHELMParserAssistant20RegisterRepeatCountsEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：127 行

```asm
000000000035a50c	sub	sp, sp, #0x160
000000000035a510	stp	x28, x27, [sp, #0x120]
000000000035a514	stp	x22, x21, [sp, #0x130]
000000000035a518	stp	x20, x19, [sp, #0x140]
000000000035a51c	stp	x29, x30, [sp, #0x150]
000000000035a520	add	x29, sp, #0x150
000000000035a524	mov	x19, x1
000000000035a528	mov	x21, x0
000000000035a52c	mov	x22, x1
000000000035a530	tbnz	w2, #0x1f, 0x35a544
000000000035a534	mov	x20, x2
000000000035a538	cmp	w2, w19
000000000035a53c	b.lt	0x35a614
000000000035a540	mov	x22, x20
000000000035a544	ldr	x8, [x21, #0xa0]
000000000035a548	ldr	x0, [x8, #0x68]
000000000035a54c	ldr	x8, [x0]
000000000035a550	ldr	x8, [x8, #0x10]
000000000035a554	blr	x8
000000000035a558	cbz	x0, 0x35a5e4
000000000035a55c	ldr	x20, [x21, #0xa0]
000000000035a560	ldr	x0, [x20, #0x68]
000000000035a564	ldr	x8, [x0]
000000000035a568	ldr	x8, [x8, #0x10]
000000000035a56c	blr	x8
000000000035a570	sub	x8, x0, #0x1
000000000035a574	str	x8, [sp, #0x18]
000000000035a578	ldr	x0, [x20, #0x68]
000000000035a57c	ldr	x8, [x0]
000000000035a580	ldr	x8, [x8, #0x40]
000000000035a584	add	x1, sp, #0x18
000000000035a588	blr	x8
000000000035a58c	cbz	x0, 0x35a5c8
000000000035a590	adrp	x1, 1636 ; 0x9be000
000000000035a594	add	x1, x1, #0xd60
000000000035a598	adrp	x2, 1638 ; 0x9c0000
000000000035a59c	add	x2, x2, #0xf78
000000000035a5a0	mov	x3, #0x0
000000000035a5a4	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000035a5a8	cbz	x0, 0x35a5c8
000000000035a5ac	stp	w19, w22, [x0, #0x78]
000000000035a5b0	ldp	x29, x30, [sp, #0x150]
000000000035a5b4	ldp	x20, x19, [sp, #0x140]
000000000035a5b8	ldp	x22, x21, [sp, #0x130]
000000000035a5bc	ldp	x28, x27, [sp, #0x120]
000000000035a5c0	add	sp, sp, #0x160
000000000035a5c4	ret
000000000035a5c8	mov	w0, #0x10
000000000035a5cc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035a5d0	mov	x19, x0
000000000035a5d4	adrp	x1, 1484 ; 0x926000
000000000035a5d8	add	x1, x1, #0x7b3 ; literal pool for: "Null matching group for repeat count - possibly in the wrong place"
000000000035a5dc	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035a5e0	b	0x35a5fc
000000000035a5e4	mov	w0, #0x10
000000000035a5e8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035a5ec	mov	x19, x0
000000000035a5f0	adrp	x1, 1484 ; 0x926000
000000000035a5f4	add	x1, x1, #0x772 ; literal pool for: "No matching group for repeat count - possibly in the wrong place"
000000000035a5f8	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035a5fc	adrp	x1, 1644 ; 0x9c6000
000000000035a600	add	x1, x1, #0x970
000000000035a604	adrp	x2, -1 ; 0x359000
000000000035a608	add	x2, x2, #0xee4
000000000035a60c	mov	x0, x19
000000000035a610	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035a614	add	x0, sp, #0x18
000000000035a618	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000035a61c	adrp	x1, 1484 ; 0x926000
000000000035a620	add	x1, x1, #0x752 ; literal pool for: "Bad repeat count: lw = "
000000000035a624	add	x0, sp, #0x18
000000000035a628	mov	w2, #0x17
000000000035a62c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035a630	mov	x1, x19
000000000035a634	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000035a638	adrp	x1, 1484 ; 0x926000
000000000035a63c	add	x1, x1, #0x76a ; literal pool for: ", hi = "
000000000035a640	mov	w2, #0x7
000000000035a644	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035a648	mov	x1, x20
000000000035a64c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000035a650	mov	w0, #0x10
000000000035a654	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035a658	mov	x19, x0
000000000035a65c	add	x8, sp, #0x18
000000000035a660	add	x0, x8, #0x8
000000000035a664	mov	x8, sp
000000000035a668	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000035a66c	mov	w21, #0x1
000000000035a670	mov	x1, sp
000000000035a674	mov	x0, x19
000000000035a678	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a67c	adrp	x8, 1644 ; 0x9c6000
000000000035a680	add	x8, x8, #0xa98
000000000035a684	add	x8, x8, #0x10
000000000035a688	str	x8, [x19]
000000000035a68c	mov	w21, #0x0
000000000035a690	adrp	x1, 1644 ; 0x9c6000
000000000035a694	add	x1, x1, #0x970
000000000035a698	adrp	x2, -1 ; 0x359000
000000000035a69c	add	x2, x2, #0xee4
000000000035a6a0	mov	x0, x19
000000000035a6a4	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035a6a8	brk	#0x1
000000000035a6ac	mov	x20, x0
000000000035a6b0	ldrsb	w8, [sp, #0x17]
000000000035a6b4	tbz	w8, #0x1f, 0x35a6c8
000000000035a6b8	ldr	x0, [sp]
000000000035a6bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a6c0	tbnz	w21, #0x0, 0x35a6d4
000000000035a6c4	b	0x35a6e8
000000000035a6c8	cbnz	w21, 0x35a6d4
000000000035a6cc	b	0x35a6e8
000000000035a6d0	mov	x20, x0
000000000035a6d4	mov	x0, x19
000000000035a6d8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035a6dc	b	0x35a6e8
000000000035a6e0	b	0x35a6f4
000000000035a6e4	mov	x20, x0
000000000035a6e8	add	x0, sp, #0x18
000000000035a6ec	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000035a6f0	b	0x35a700
000000000035a6f4	mov	x20, x0
000000000035a6f8	mov	x0, x19
000000000035a6fc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035a700	mov	x0, x20
000000000035a704	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::RegisterChem(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant12RegisterChemEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：126 行

```asm
000000000035c47c	sub	sp, sp, #0x90
000000000035c480	stp	x20, x19, [sp, #0x70]
000000000035c484	stp	x29, x30, [sp, #0x80]
000000000035c488	add	x29, sp, #0x80
000000000035c48c	mov	x19, x0
000000000035c490	adrp	x8, 1608 ; 0x9a4000
000000000035c494	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000035c498	ldr	x8, [x8]
000000000035c49c	stur	x8, [x29, #-0x18]
000000000035c4a0	add	x0, sp, #0x20
000000000035c4a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035c4a8	add	x0, sp, #0x20
000000000035c4ac	bl	__ZN10cceMonomer18IsHELMInlineSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035c4b0	cbz	w0, 0x35c4f0
000000000035c4b4	add	x8, sp, #0x8
000000000035c4b8	mov	x0, x19
000000000035c4bc	bl	__ZN22cceHELMParserAssistant29GenerateNextInlineMonomerNameEv
000000000035c4c0	add	x1, sp, #0x8
000000000035c4c4	add	x2, sp, #0x20
000000000035c4c8	mov	x0, x19
000000000035c4cc	bl	__ZN22cceHELMParserAssistant17MakeInlineMonomerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000035c4d0	mov	x20, x0
000000000035c4d4	ldrsb	w8, [sp, #0x1f]
000000000035c4d8	tbnz	w8, #0x1f, 0x35c4e4
000000000035c4dc	cbnz	x20, 0x35c588
000000000035c4e0	b	0x35c4f0
000000000035c4e4	ldr	x0, [sp, #0x8]
000000000035c4e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c4ec	cbnz	x20, 0x35c588
000000000035c4f0	adrp	x8, 1482 ; 0x926000
000000000035c4f4	add	x8, x8, #0xa99 ; literal pool for: "[ \015\n"
000000000035c4f8	add	x9, x8, #0x4
000000000035c4fc	stp	x8, x9, [sp, #0x8]
000000000035c500	sub	x0, x29, #0x30
000000000035c504	add	x1, sp, #0x8
000000000035c508	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeIPKcEEEERKT_
000000000035c50c	add	x0, sp, #0x20
000000000035c510	sub	x1, x29, #0x30
000000000035c514	bl	__ZN5boost9algorithm12trim_left_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail10is_any_ofFIcEEEEvRT_T0_
000000000035c518	ldur	x8, [x29, #-0x20]
000000000035c51c	cmp	x8, #0x11
000000000035c520	b.lo	0x35c530
000000000035c524	ldur	x0, [x29, #-0x30]
000000000035c528	cbz	x0, 0x35c530
000000000035c52c	bl	0x889274 ; symbol stub for: __ZdaPv
000000000035c530	adrp	x8, 1482 ; 0x926000
000000000035c534	add	x8, x8, #0xa9e ; literal pool for: "] \015\n"
000000000035c538	add	x9, x8, #0x4
000000000035c53c	stp	x8, x9, [sp, #0x8]
000000000035c540	add	x0, sp, #0x38
000000000035c544	add	x1, sp, #0x8
000000000035c548	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeIPKcEEEERKT_
000000000035c54c	add	x0, sp, #0x20
000000000035c550	add	x1, sp, #0x38
000000000035c554	bl	__ZN5boost9algorithm13trim_right_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail10is_any_ofFIcEEEEvRT_T0_
000000000035c558	ldr	x8, [sp, #0x48]
000000000035c55c	cmp	x8, #0x11
000000000035c560	b.lo	0x35c570
000000000035c564	ldr	x0, [sp, #0x38]
000000000035c568	cbz	x0, 0x35c570
000000000035c56c	bl	0x889274 ; symbol stub for: __ZdaPv
000000000035c570	ldr	x2, [x19, #0x98]
000000000035c574	add	x1, sp, #0x20
000000000035c578	mov	x0, x19
000000000035c57c	bl	__ZN22cceHELMParserAssistant16GetMonomerFromDBERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP7cceNode
000000000035c580	mov	x20, x0
000000000035c584	cbz	x0, 0x35c5c4
000000000035c588	ldr	x19, [x19, #0xa0]
000000000035c58c	ldr	x0, [x19, #0x68]
000000000035c590	ldr	x8, [x0]
000000000035c594	ldr	x8, [x8, #0x50]
000000000035c598	mov	x1, x20
000000000035c59c	blr	x8
000000000035c5a0	cbz	w0, 0x35c5a8
000000000035c5a4	str	x19, [x20, #0x20]
000000000035c5a8	ldr	x8, [x19, #0x60]
000000000035c5ac	add	x8, x8, #0x1
000000000035c5b0	str	x8, [x20, #0x60]
000000000035c5b4	ldr	x8, [x20]
000000000035c5b8	ldr	x8, [x8, #0x50]
000000000035c5bc	mov	x0, x20
000000000035c5c0	blr	x8
000000000035c5c4	ldrsb	w8, [sp, #0x37]
000000000035c5c8	tbz	w8, #0x1f, 0x35c5d4
000000000035c5cc	ldr	x0, [sp, #0x20]
000000000035c5d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c5d4	ldur	x8, [x29, #-0x18]
000000000035c5d8	adrp	x9, 1608 ; 0x9a4000
000000000035c5dc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000035c5e0	ldr	x9, [x9]
000000000035c5e4	cmp	x9, x8
000000000035c5e8	b.ne	0x35c5fc
000000000035c5ec	ldp	x29, x30, [sp, #0x80]
000000000035c5f0	ldp	x20, x19, [sp, #0x70]
000000000035c5f4	add	sp, sp, #0x90
000000000035c5f8	ret
000000000035c5fc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000035c600	mov	x19, x0
000000000035c604	ldrsb	w8, [sp, #0x1f]
000000000035c608	tbz	w8, #0x1f, 0x35c65c
000000000035c60c	ldr	x0, [sp, #0x8]
000000000035c610	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c614	b	0x35c65c
000000000035c618	b	0x35c658
000000000035c61c	mov	x19, x0
000000000035c620	ldr	x8, [sp, #0x48]
000000000035c624	cmp	x8, #0x11
000000000035c628	b.lo	0x35c65c
000000000035c62c	ldr	x0, [sp, #0x38]
000000000035c630	cbnz	x0, 0x35c650
000000000035c634	b	0x35c65c
000000000035c638	mov	x19, x0
000000000035c63c	ldur	x8, [x29, #-0x20]
000000000035c640	cmp	x8, #0x11
000000000035c644	b.lo	0x35c65c
000000000035c648	ldur	x0, [x29, #-0x30]
000000000035c64c	cbz	x0, 0x35c65c
000000000035c650	bl	0x889274 ; symbol stub for: __ZdaPv
000000000035c654	b	0x35c65c
000000000035c658	mov	x19, x0
000000000035c65c	ldrsb	w8, [sp, #0x37]
000000000035c660	tbz	w8, #0x1f, 0x35c66c
000000000035c664	ldr	x0, [sp, #0x20]
000000000035c668	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035c66c	mov	x0, x19
000000000035c670	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::cceHELMParserAssistant(char const*, cceBioMolecule*)`

- **符号原名**：`__ZN22cceHELMParserAssistantC2EPKcP14cceBioMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：112 行

```asm
000000000070b5a8	stp	x26, x25, [sp, #-0x50]!
000000000070b5ac	stp	x24, x23, [sp, #0x10]
000000000070b5b0	stp	x22, x21, [sp, #0x20]
000000000070b5b4	stp	x20, x19, [sp, #0x30]
000000000070b5b8	stp	x29, x30, [sp, #0x40]
000000000070b5bc	add	x29, sp, #0x40
000000000070b5c0	mov	x21, x2
000000000070b5c4	mov	x19, x0
000000000070b5c8	stp	xzr, xzr, [x0]
000000000070b5cc	stp	xzr, x1, [x0, #0x10]
000000000070b5d0	mov	x0, x1
000000000070b5d4	bl	0x889ba4 ; symbol stub for: _strlen
000000000070b5d8	mov	x25, #0x0
000000000070b5dc	movi.2d	v0, #0000000000000000
000000000070b5e0	mov	x20, x19
000000000070b5e4	str	q0, [x20, #0xa8]!
000000000070b5e8	stp	x0, xzr, [x20, #-0x88]
000000000070b5ec	stur	wzr, [x20, #-0x78]
000000000070b5f0	mov	x22, x20
000000000070b5f4	str	xzr, [x22, #-0x70]!
000000000070b5f8	mov	x23, x20
000000000070b5fc	str	xzr, [x23, #-0x50]!
000000000070b600	stp	xzr, x21, [x20, #-0x20]
000000000070b604	mov	x24, x20
000000000070b608	str	xzr, [x24, #-0x30]!
000000000070b60c	stur	xzr, [x20, #-0x28]
000000000070b610	stp	xzr, xzr, [x20, #-0x68]
000000000070b614	stur	wzr, [x20, #-0x58]
000000000070b618	stp	xzr, xzr, [x20, #-0x48]
000000000070b61c	stur	wzr, [x20, #-0x38]
000000000070b620	stur	q0, [x20, #-0x10]
000000000070b624	stp	q0, q0, [x20, #0x10]
000000000070b628	str	wzr, [x20, #0x30]
000000000070b62c	add	x8, x19, x25
000000000070b630	add	x0, x8, #0xe0
000000000070b634	bl	__ZN22cceHELMParserAssistant15MonomerPositionC2Ev
000000000070b638	add	x25, x25, #0x28
000000000070b63c	cmp	x25, #0x50
000000000070b640	b.ne	0x70b62c
000000000070b644	mov	x25, #0x0
000000000070b648	add	x8, x19, x25
000000000070b64c	add	x0, x8, #0x130
000000000070b650	bl	__ZN22cceHELMParserAssistant22MonomerAttachmentPointC2Ev
000000000070b654	add	x25, x25, #0x18
000000000070b658	cmp	x25, #0x30
000000000070b65c	b.ne	0x70b648
000000000070b660	add	x8, x19, #0x168
000000000070b664	stp	xzr, xzr, [x19, #0x168]
000000000070b668	str	x8, [x19, #0x160]
000000000070b66c	str	wzr, [x19, #0x178]
000000000070b670	add	x8, x19, #0x198
000000000070b674	stp	xzr, xzr, [x19, #0x180]
000000000070b678	str	wzr, [x19, #0x190]
000000000070b67c	str	xzr, [x19, #0x1c8]
000000000070b680	movi.2d	v0, #0000000000000000
000000000070b684	stp	q0, q0, [x8]
000000000070b688	str	q0, [x8, #0x20]
000000000070b68c	mov	x0, x19
000000000070b690	ldp	x29, x30, [sp, #0x40]
000000000070b694	ldp	x20, x19, [sp, #0x30]
000000000070b698	ldp	x22, x21, [sp, #0x20]
000000000070b69c	ldp	x24, x23, [sp, #0x10]
000000000070b6a0	ldp	x26, x25, [sp], #0x50
000000000070b6a4	ret
000000000070b6a8	mov	x21, x0
000000000070b6ac	cbz	x25, 0x70b6cc
000000000070b6b0	add	x8, x19, x25
000000000070b6b4	ldrsb	w9, [x8, #0x12f]
000000000070b6b8	tbz	w9, #0x1f, 0x70b6c4
000000000070b6bc	ldr	x0, [x8, #0x118]
000000000070b6c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b6c4	subs	x25, x25, #0x18
000000000070b6c8	b.ne	0x70b6b0
000000000070b6cc	mov	x25, #0x0
000000000070b6d0	add	x8, x19, x25
000000000070b6d4	ldrsb	w9, [x8, #0x11f]
000000000070b6d8	tbz	w9, #0x1f, 0x70b6e4
000000000070b6dc	ldr	x0, [x8, #0x108]
000000000070b6e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b6e4	sub	x25, x25, #0x28
000000000070b6e8	cmn	x25, #0x50
000000000070b6ec	b.ne	0x70b6d0
000000000070b6f0	b	0x70b718
000000000070b6f4	mov	x21, x0
000000000070b6f8	cbz	x25, 0x70b718
000000000070b6fc	add	x8, x19, x25
000000000070b700	ldrsb	w9, [x8, #0xcf]
000000000070b704	tbz	w9, #0x1f, 0x70b710
000000000070b708	ldr	x0, [x8, #0xb8]
000000000070b70c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b710	subs	x25, x25, #0x28
000000000070b714	b.ne	0x70b6fc
000000000070b718	mov	x0, x20
000000000070b71c	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEED2B8ue170006Ev
000000000070b720	ldrsb	w8, [x19, #0x8f]
000000000070b724	tbz	w8, #0x1f, 0x70b730
000000000070b728	ldr	x0, [x24]
000000000070b72c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b730	ldrsb	w8, [x19, #0x6f]
000000000070b734	tbz	w8, #0x1f, 0x70b740
000000000070b738	ldr	x0, [x23]
000000000070b73c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b740	ldrsb	w8, [x19, #0x4f]
000000000070b744	tbz	w8, #0x1f, 0x70b750
000000000070b748	ldr	x0, [x22]
000000000070b74c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b750	ldr	x0, [x19]
000000000070b754	cbz	x0, 0x70b760
000000000070b758	str	x0, [x19, #0x8]
000000000070b75c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b760	mov	x0, x21
000000000070b764	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::HandleRightParentheses()`

- **符号原名**：`__ZN22cceHELMParserAssistant22HandleRightParenthesesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：106 行

```asm
000000000035adc8	stp	x22, x21, [sp, #-0x30]!
000000000035adcc	stp	x20, x19, [sp, #0x10]
000000000035add0	stp	x29, x30, [sp, #0x20]
000000000035add4	add	x29, sp, #0x20
000000000035add8	ldr	x8, [x0, #0xd0]
000000000035addc	cbz	x8, 0x35aef8
000000000035ade0	mov	x19, x0
000000000035ade4	add	x0, x0, #0xa8
000000000035ade8	ldr	x9, [x19, #0xc8]
000000000035adec	sub	x8, x8, #0x1
000000000035adf0	add	x9, x9, x8
000000000035adf4	ldr	x10, [x19, #0xb0]
000000000035adf8	lsr	x11, x9, #6
000000000035adfc	and	x11, x11, #0x3fffffffffffff8
000000000035ae00	ldr	x10, [x10, x11]
000000000035ae04	and	x9, x9, #0x1ff
000000000035ae08	ldr	x20, [x10, x9, lsl #3]
000000000035ae0c	str	x8, [x19, #0xd0]
000000000035ae10	mov	w1, #0x1
000000000035ae14	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEE25__maybe_remove_back_spareB8ue170006Eb
000000000035ae18	ldr	x8, [x19, #0xd0]
000000000035ae1c	cbz	x8, 0x35ae48
000000000035ae20	ldr	x9, [x19, #0xc8]
000000000035ae24	add	x8, x8, x9
000000000035ae28	sub	x8, x8, #0x1
000000000035ae2c	ldr	x9, [x19, #0xb0]
000000000035ae30	lsr	x10, x8, #6
000000000035ae34	and	x10, x10, #0x3fffffffffffff8
000000000035ae38	ldr	x9, [x9, x10]
000000000035ae3c	and	x8, x8, #0x1ff
000000000035ae40	add	x8, x9, x8, lsl #3
000000000035ae44	b	0x35ae4c
000000000035ae48	add	x8, x19, #0x98
000000000035ae4c	ldr	x21, [x8]
000000000035ae50	str	x21, [x19, #0xa0]
000000000035ae54	cbz	x21, 0x35ae94
000000000035ae58	ldr	x0, [x21, #0x68]
000000000035ae5c	ldr	x8, [x0]
000000000035ae60	ldr	x8, [x8, #0x50]
000000000035ae64	mov	x1, x20
000000000035ae68	blr	x8
000000000035ae6c	cbz	w0, 0x35ae74
000000000035ae70	str	x21, [x20, #0x20]
000000000035ae74	ldr	x8, [x21, #0x60]
000000000035ae78	add	x8, x8, #0x1
000000000035ae7c	str	x8, [x20, #0x60]
000000000035ae80	ldr	x8, [x20]
000000000035ae84	ldr	x8, [x8, #0x50]
000000000035ae88	mov	x0, x20
000000000035ae8c	blr	x8
000000000035ae90	b	0x35aeac
000000000035ae94	ldr	w8, [x19, #0xd8]
000000000035ae98	cmp	w8, #0x1
000000000035ae9c	b.hi	0x35af14
000000000035aea0	mov	w9, #0x28
000000000035aea4	madd	x8, x8, x9, x19
000000000035aea8	str	x20, [x8, #0x100]
000000000035aeac	ldr	x8, [x19, #0x1c8]
000000000035aeb0	cbz	x8, 0x35aee8
000000000035aeb4	ldr	x9, [x19, #0x1c0]
000000000035aeb8	add	x8, x8, x9
000000000035aebc	sub	x8, x8, #0x1
000000000035aec0	ldr	x9, [x19, #0x1a8]
000000000035aec4	lsr	x10, x8, #9
000000000035aec8	and	x10, x10, #0x7ffffffffffff8
000000000035aecc	ldr	x9, [x9, x10]
000000000035aed0	and	x8, x8, #0xfff
000000000035aed4	ldrb	w8, [x9, x8]
000000000035aed8	cbz	w8, 0x35aee8
000000000035aedc	ldr	x8, [x19, #0x180]
000000000035aee0	sub	x9, x8, #0x1
000000000035aee4	stp	x9, x8, [x19, #0x180]
000000000035aee8	ldp	x29, x30, [sp, #0x20]
000000000035aeec	ldp	x20, x19, [sp, #0x10]
000000000035aef0	ldp	x22, x21, [sp], #0x30
000000000035aef4	ret
000000000035aef8	mov	w0, #0x10
000000000035aefc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035af00	mov	x19, x0
000000000035af04	adrp	x1, 1484 ; 0x926000
000000000035af08	add	x1, x1, #0x877 ; literal pool for: "No matching group found. Probably a mismatched parenthesis"
000000000035af0c	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035af10	b	0x35af40
000000000035af14	cbz	x20, 0x35af28
000000000035af18	ldr	x8, [x20]
000000000035af1c	ldr	x8, [x8, #0x8]
000000000035af20	mov	x0, x20
000000000035af24	blr	x8
000000000035af28	mov	w0, #0x10
000000000035af2c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035af30	mov	x19, x0
000000000035af34	adrp	x1, 1484 ; 0x926000
000000000035af38	add	x1, x1, #0x8b2 ; literal pool for: "Cannot complete a connection. Probably a mismatched parenthesis"
000000000035af3c	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035af40	adrp	x1, 1644 ; 0x9c6000
000000000035af44	add	x1, x1, #0x970
000000000035af48	adrp	x2, -1 ; 0x359000
000000000035af4c	add	x2, x2, #0xee4
000000000035af50	mov	x0, x19
000000000035af54	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035af58	b	0x35af5c
000000000035af5c	mov	x20, x0
000000000035af60	mov	x0, x19
000000000035af64	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035af68	mov	x0, x20
000000000035af6c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::RegisterUnknownMonomerDefinition(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant32RegisterUnknownMonomerDefinitionEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
0000000000359ee8	sub	sp, sp, #0x60
0000000000359eec	stp	x22, x21, [sp, #0x30]
0000000000359ef0	stp	x20, x19, [sp, #0x40]
0000000000359ef4	stp	x29, x30, [sp, #0x50]
0000000000359ef8	add	x29, sp, #0x50
0000000000359efc	mov	x19, x0
0000000000359f00	add	x0, sp, #0x18
0000000000359f04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000359f08	ldr	x8, [x19, #0x98]
0000000000359f0c	ldr	w20, [x8, #0xb8]
0000000000359f10	mov	x0, x19
0000000000359f14	bl	__ZN22cceHELMParserAssistant22CalculateBranchedStateEv
0000000000359f18	cmp	w20, #0x4
0000000000359f1c	b.eq	0x359f3c
0000000000359f20	cmp	w20, #0x8
0000000000359f24	b.ne	0x359f44
0000000000359f28	mov	w8, #0x2
0000000000359f2c	mov	w9, #0x4
0000000000359f30	cmp	w0, #0x0
0000000000359f34	csel	w1, w9, w8, ne
0000000000359f38	b	0x359f48
0000000000359f3c	mov	w1, #0x2
0000000000359f40	b	0x359f48
0000000000359f44	mov	w1, #0x1
0000000000359f48	add	x0, sp, #0x18
0000000000359f4c	bl	__Z18MakeUnknownMonomerRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14cceMonomerType
0000000000359f50	mov	x20, x0
0000000000359f54	cbz	x0, 0x359fc8
0000000000359f58	add	x0, x20, #0x8
0000000000359f5c	add	x1, sp, #0x18
0000000000359f60	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000359f64	ldr	x19, [x19, #0xa0]
0000000000359f68	ldr	x0, [x19, #0x68]
0000000000359f6c	ldr	x8, [x0]
0000000000359f70	ldr	x8, [x8, #0x50]
0000000000359f74	mov	x1, x20
0000000000359f78	blr	x8
0000000000359f7c	cbz	w0, 0x359f84
0000000000359f80	str	x19, [x20, #0x20]
0000000000359f84	ldr	x8, [x19, #0x60]
0000000000359f88	add	x8, x8, #0x1
0000000000359f8c	str	x8, [x20, #0x60]
0000000000359f90	ldr	x8, [x20]
0000000000359f94	ldr	x8, [x8, #0x50]
0000000000359f98	mov	x0, x20
0000000000359f9c	blr	x8
0000000000359fa0	strb	wzr, [x20, #0xe0]
0000000000359fa4	ldrsb	w8, [sp, #0x2f]
0000000000359fa8	tbz	w8, #0x1f, 0x359fb4
0000000000359fac	ldr	x0, [sp, #0x18]
0000000000359fb0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000359fb4	ldp	x29, x30, [sp, #0x50]
0000000000359fb8	ldp	x20, x19, [sp, #0x40]
0000000000359fbc	ldp	x22, x21, [sp, #0x30]
0000000000359fc0	add	sp, sp, #0x60
0000000000359fc4	ret
0000000000359fc8	mov	w0, #0x10
0000000000359fcc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000359fd0	mov	x19, x0
0000000000359fd4	adrp	x0, 1485 ; 0x926000
0000000000359fd8	add	x0, x0, #0x70b ; literal pool for: "Bad unknown monomer: "
0000000000359fdc	mov	x8, sp
0000000000359fe0	add	x1, sp, #0x18
0000000000359fe4	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000359fe8	mov	w21, #0x1
0000000000359fec	mov	x1, sp
0000000000359ff0	mov	x0, x19
0000000000359ff4	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000359ff8	adrp	x8, 1645 ; 0x9c6000
0000000000359ffc	add	x8, x8, #0xa98
000000000035a000	add	x8, x8, #0x10
000000000035a004	str	x8, [x19]
000000000035a008	mov	w21, #0x0
000000000035a00c	adrp	x1, 1644 ; 0x9c6000
000000000035a010	add	x1, x1, #0x970
000000000035a014	adrp	x2, -1 ; 0x359000
000000000035a018	add	x2, x2, #0xee4
000000000035a01c	mov	x0, x19
000000000035a020	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035a024	brk	#0x1
000000000035a028	mov	x20, x0
000000000035a02c	ldrsb	w8, [sp, #0x17]
000000000035a030	tbz	w8, #0x1f, 0x35a044
000000000035a034	ldr	x0, [sp]
000000000035a038	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a03c	tbnz	w21, #0x0, 0x35a050
000000000035a040	b	0x35a060
000000000035a044	cbnz	w21, 0x35a050
000000000035a048	b	0x35a060
000000000035a04c	mov	x20, x0
000000000035a050	mov	x0, x19
000000000035a054	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035a058	b	0x35a060
000000000035a05c	mov	x20, x0
000000000035a060	ldrsb	w8, [sp, #0x2f]
000000000035a064	tbz	w8, #0x1f, 0x35a070
000000000035a068	ldr	x0, [sp, #0x18]
000000000035a06c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a070	mov	x0, x20
000000000035a074	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::MakeInlineMonomer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN22cceHELMParserAssistant17MakeInlineMonomerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
000000000035a078	sub	sp, sp, #0x70
000000000035a07c	stp	x22, x21, [sp, #0x40]
000000000035a080	stp	x20, x19, [sp, #0x50]
000000000035a084	stp	x29, x30, [sp, #0x60]
000000000035a088	add	x29, sp, #0x60
000000000035a08c	mov	x21, x2
000000000035a090	mov	x19, x1
000000000035a094	mov	x20, x0
000000000035a098	ldrsb	w8, [x2, #0x17]
000000000035a09c	tbnz	w8, #0x1f, 0x35a0b4
000000000035a0a0	ldr	q0, [x21]
000000000035a0a4	str	q0, [sp, #0x20]
000000000035a0a8	ldr	x8, [x21, #0x10]
000000000035a0ac	str	x8, [sp, #0x30]
000000000035a0b0	b	0x35a0c0
000000000035a0b4	ldp	x1, x2, [x21]
000000000035a0b8	add	x0, sp, #0x20
000000000035a0bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035a0c0	add	x0, sp, #0x20
000000000035a0c4	bl	__ZN10cceMonomer28IsHELMInlineAtomMappedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a0c8	cbz	w0, 0x35a0f8
000000000035a0cc	add	x8, sp, #0x8
000000000035a0d0	add	x0, sp, #0x20
000000000035a0d4	bl	__ZN10cceMonomer33ConvertAtomMappedToExtendedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a0d8	ldrsb	w8, [sp, #0x37]
000000000035a0dc	tbz	w8, #0x1f, 0x35a0e8
000000000035a0e0	ldr	x0, [sp, #0x20]
000000000035a0e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a0e8	ldur	q0, [sp, #0x8]
000000000035a0ec	str	q0, [sp, #0x20]
000000000035a0f0	ldr	x8, [sp, #0x18]
000000000035a0f4	str	x8, [sp, #0x30]
000000000035a0f8	add	x0, sp, #0x20
000000000035a0fc	bl	__ZN10cceMonomer18IsHELMRGroupSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a100	cbz	w0, 0x35a130
000000000035a104	add	x8, sp, #0x8
000000000035a108	mov	x0, x21
000000000035a10c	bl	__ZN10cceMonomer29ConvertRGroupToExtendedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035a110	ldrsb	w8, [sp, #0x37]
000000000035a114	tbz	w8, #0x1f, 0x35a120
000000000035a118	ldr	x0, [sp, #0x20]
000000000035a11c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a120	ldur	q0, [sp, #0x8]
000000000035a124	str	q0, [sp, #0x20]
000000000035a128	ldr	x8, [sp, #0x18]
000000000035a12c	str	x8, [sp, #0x30]
000000000035a130	mov	x0, x20
000000000035a134	bl	__ZN22cceHELMParserAssistant17GetWorkingPolymerEv
000000000035a138	ldr	w21, [x0, #0xb8]
000000000035a13c	mov	x0, x20
000000000035a140	bl	__ZN22cceHELMParserAssistant22CalculateBranchedStateEv
000000000035a144	mov	w8, #0x2
000000000035a148	mov	w9, #0x1
000000000035a14c	mov	w10, #0x4
000000000035a150	cmp	w0, #0x0
000000000035a154	csel	w10, w10, w8, ne
000000000035a158	cmp	w21, #0x8
000000000035a15c	csel	w9, w9, w10, ne
000000000035a160	cmp	w21, #0x4
000000000035a164	csel	w3, w8, w9, eq
000000000035a168	ldr	x8, [x20, #0x98]
000000000035a16c	ldr	w2, [x8, #0xb8]
000000000035a170	add	x1, sp, #0x20
000000000035a174	mov	x0, x19
000000000035a178	bl	__ZN10cceMonomer17MakeInlineMonomerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_14ccePolymerType14cceMonomerType
000000000035a17c	mov	x19, x0
000000000035a180	ldrsb	w8, [sp, #0x37]
000000000035a184	tbz	w8, #0x1f, 0x35a190
000000000035a188	ldr	x0, [sp, #0x20]
000000000035a18c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a190	mov	x0, x19
000000000035a194	ldp	x29, x30, [sp, #0x60]
000000000035a198	ldp	x20, x19, [sp, #0x50]
000000000035a19c	ldp	x22, x21, [sp, #0x40]
000000000035a1a0	add	sp, sp, #0x70
000000000035a1a4	ret
000000000035a1a8	b	0x35a1b8
000000000035a1ac	b	0x35a1b8
000000000035a1b0	b	0x35a1b8
000000000035a1b4	b	0x35a1b8
000000000035a1b8	mov	x19, x0
000000000035a1bc	ldrsb	w8, [sp, #0x37]
000000000035a1c0	tbz	w8, #0x1f, 0x35a1cc
000000000035a1c4	ldr	x0, [sp, #0x20]
000000000035a1c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a1cc	mov	x0, x19
000000000035a1d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::GenerateNextInlineMonomerName()`

- **符号原名**：`__ZN22cceHELMParserAssistant29GenerateNextInlineMonomerNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
000000000035a3e0	sub	sp, sp, #0x150
000000000035a3e4	stp	x22, x21, [sp, #0x120]
000000000035a3e8	stp	x20, x19, [sp, #0x130]
000000000035a3ec	stp	x29, x30, [sp, #0x140]
000000000035a3f0	add	x29, sp, #0x140
000000000035a3f4	mov	x20, x0
000000000035a3f8	mov	x19, x8
000000000035a3fc	add	x0, sp, #0x18
000000000035a400	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000035a404	ldr	w8, [x20, #0x178]
000000000035a408	add	w8, w8, #0x1
000000000035a40c	str	w8, [x20, #0x178]
000000000035a410	ldr	x8, [x20, #0x98]
000000000035a414	ldr	w0, [x8, #0xb8]
000000000035a418	mov	x21, sp
000000000035a41c	mov	x8, sp
000000000035a420	bl	__ZN10ccePolymer22GetInlineMonomerPrefixE14ccePolymerType
000000000035a424	ldrb	w8, [sp, #0x17]
000000000035a428	sxtb	w9, w8
000000000035a42c	ldp	x10, x11, [sp]
000000000035a430	cmp	w9, #0x0
000000000035a434	csel	x1, x10, x21, lt
000000000035a438	csel	x2, x11, x8, lt
000000000035a43c	add	x0, sp, #0x18
000000000035a440	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000035a444	ldr	w1, [x20, #0x178]
000000000035a448	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000035a44c	add	x8, sp, #0x18
000000000035a450	add	x20, x8, #0x8
000000000035a454	mov	x8, x19
000000000035a458	mov	x0, x20
000000000035a45c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000035a460	ldrsb	w8, [sp, #0x17]
000000000035a464	tbz	w8, #0x1f, 0x35a470
000000000035a468	ldr	x0, [sp]
000000000035a46c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a470	adrp	x19, 1662 ; 0x9d8000
000000000035a474	add	x19, x19, #0x6c8
000000000035a478	ldr	x8, [x19]
000000000035a47c	str	x8, [sp, #0x18]
000000000035a480	ldr	x9, [x19, #0x18]
000000000035a484	ldur	x8, [x8, #-0x18]
000000000035a488	add	x21, sp, #0x18
000000000035a48c	str	x9, [x21, x8]
000000000035a490	adrp	x8, 1662 ; 0x9d8000
000000000035a494	add	x8, x8, #0x750
000000000035a498	add	x8, x8, #0x10
000000000035a49c	str	x8, [sp, #0x20]
000000000035a4a0	ldrsb	w8, [sp, #0x77]
000000000035a4a4	tbz	w8, #0x1f, 0x35a4b0
000000000035a4a8	ldr	x0, [sp, #0x60]
000000000035a4ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a4b0	mov	x0, x20
000000000035a4b4	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000035a4b8	add	x1, x19, #0x8
000000000035a4bc	add	x0, sp, #0x18
000000000035a4c0	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000035a4c4	add	x0, x21, #0x70
000000000035a4c8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000035a4cc	ldp	x29, x30, [sp, #0x140]
000000000035a4d0	ldp	x20, x19, [sp, #0x130]
000000000035a4d4	ldp	x22, x21, [sp, #0x120]
000000000035a4d8	add	sp, sp, #0x150
000000000035a4dc	ret
000000000035a4e0	mov	x19, x0
000000000035a4e4	b	0x35a4fc
000000000035a4e8	mov	x19, x0
000000000035a4ec	ldrsb	w8, [sp, #0x17]
000000000035a4f0	tbz	w8, #0x1f, 0x35a4fc
000000000035a4f4	ldr	x0, [sp]
000000000035a4f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035a4fc	add	x0, sp, #0x18
000000000035a500	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000035a504	mov	x0, x19
000000000035a508	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::AddInlineAnnotationForMonomer(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant29AddInlineAnnotationForMonomerEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
000000000035b5d0	sub	sp, sp, #0x50
000000000035b5d4	stp	x20, x19, [sp, #0x30]
000000000035b5d8	stp	x29, x30, [sp, #0x40]
000000000035b5dc	add	x29, sp, #0x40
000000000035b5e0	ldr	x8, [x0, #0xa0]
000000000035b5e4	cbz	x8, 0x35b688
000000000035b5e8	mov	x20, x1
000000000035b5ec	mov	x19, x0
000000000035b5f0	ldr	x0, [x8, #0x68]
000000000035b5f4	ldr	x8, [x0]
000000000035b5f8	ldr	x8, [x8, #0x10]
000000000035b5fc	blr	x8
000000000035b600	mov	x0, sp
000000000035b604	mov	x1, x20
000000000035b608	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035b60c	add	x8, sp, #0x18
000000000035b610	mov	x0, sp
000000000035b614	bl	__ZN12_GLOBAL__N_114TidyAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035b618	ldrsb	w8, [sp, #0x17]
000000000035b61c	tbz	w8, #0x1f, 0x35b628
000000000035b620	ldr	x0, [sp]
000000000035b624	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035b628	ldr	x19, [x19, #0xa0]
000000000035b62c	ldr	x0, [x19, #0x68]
000000000035b630	ldr	x8, [x0]
000000000035b634	ldr	x8, [x8, #0x10]
000000000035b638	blr	x8
000000000035b63c	sub	x8, x0, #0x1
000000000035b640	str	x8, [sp]
000000000035b644	ldr	x0, [x19, #0x68]
000000000035b648	ldr	x8, [x0]
000000000035b64c	ldr	x8, [x8, #0x40]
000000000035b650	mov	x1, sp
000000000035b654	blr	x8
000000000035b658	ldr	x8, [x0]
000000000035b65c	ldr	x8, [x8, #0x38]
000000000035b660	add	x1, sp, #0x18
000000000035b664	blr	x8
000000000035b668	ldrsb	w8, [sp, #0x2f]
000000000035b66c	tbz	w8, #0x1f, 0x35b678
000000000035b670	ldr	x0, [sp, #0x18]
000000000035b674	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035b678	ldp	x29, x30, [sp, #0x40]
000000000035b67c	ldp	x20, x19, [sp, #0x30]
000000000035b680	add	sp, sp, #0x50
000000000035b684	ret
000000000035b688	mov	w0, #0x10
000000000035b68c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035b690	mov	x20, x0
000000000035b694	adrp	x1, 1483 ; 0x926000
000000000035b698	add	x1, x1, #0x956 ; literal pool for: "No matching group found. Is the inline annotation in the wrong place?"
000000000035b69c	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035b6a0	adrp	x1, 1643 ; 0x9c6000
000000000035b6a4	add	x1, x1, #0x970
000000000035b6a8	adrp	x2, -2 ; 0x359000
000000000035b6ac	add	x2, x2, #0xee4
000000000035b6b0	mov	x0, x20
000000000035b6b4	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035b6b8	mov	x19, x0
000000000035b6bc	mov	x0, x20
000000000035b6c0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035b6c4	b	0x35b6f0
000000000035b6c8	mov	x19, x0
000000000035b6cc	ldrsb	w8, [sp, #0x17]
000000000035b6d0	tbz	w8, #0x1f, 0x35b6f0
000000000035b6d4	ldr	x0, [sp]
000000000035b6d8	b	0x35b6ec
000000000035b6dc	mov	x19, x0
000000000035b6e0	ldrsb	w8, [sp, #0x2f]
000000000035b6e4	tbz	w8, #0x1f, 0x35b6f0
000000000035b6e8	ldr	x0, [sp, #0x18]
000000000035b6ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035b6f0	mov	x0, x19
000000000035b6f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::EndMonomerList(cceNodeCollectionType)`

- **符号原名**：`__ZN22cceHELMParserAssistant14EndMonomerListE21cceNodeCollectionType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
000000000035b3a0	sub	sp, sp, #0x40
000000000035b3a4	stp	x22, x21, [sp, #0x10]
000000000035b3a8	stp	x20, x19, [sp, #0x20]
000000000035b3ac	stp	x29, x30, [sp, #0x30]
000000000035b3b0	add	x29, sp, #0x30
000000000035b3b4	ldr	x8, [x0, #0xd0]
000000000035b3b8	cbz	x8, 0x35b480
000000000035b3bc	mov	x21, x1
000000000035b3c0	mov	x19, x0
000000000035b3c4	add	x22, x0, #0xa8
000000000035b3c8	ldr	x9, [x0, #0xc8]
000000000035b3cc	sub	x8, x8, #0x1
000000000035b3d0	add	x9, x9, x8
000000000035b3d4	ldr	x10, [x0, #0xb0]
000000000035b3d8	lsr	x11, x9, #6
000000000035b3dc	and	x11, x11, #0x3fffffffffffff8
000000000035b3e0	ldr	x10, [x10, x11]
000000000035b3e4	and	x9, x9, #0x1ff
000000000035b3e8	ldr	x20, [x10, x9, lsl #3]
000000000035b3ec	str	x8, [x0, #0xd0]
000000000035b3f0	mov	x0, x22
000000000035b3f4	mov	w1, #0x1
000000000035b3f8	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEE25__maybe_remove_back_spareB8ue170006Eb
000000000035b3fc	mov	x0, x19
000000000035b400	mov	x1, x21
000000000035b404	mov	x2, x20
000000000035b408	bl	__ZN22cceHELMParserAssistant19BuildNodeCollectionE21cceNodeCollectionTypeP8cceGroup
000000000035b40c	str	x0, [sp, #0x8]
000000000035b410	add	x1, sp, #0x8
000000000035b414	mov	x0, x22
000000000035b418	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEE9push_backEOS2_
000000000035b41c	cbz	x20, 0x35b430
000000000035b420	ldr	x8, [x20]
000000000035b424	ldr	x8, [x8, #0x8]
000000000035b428	mov	x0, x20
000000000035b42c	blr	x8
000000000035b430	mov	x0, x19
000000000035b434	bl	__ZN22cceHELMParserAssistant22HandleRightParenthesesEv
000000000035b438	ldr	x8, [x19, #0x1c8]
000000000035b43c	cbz	x8, 0x35b454
000000000035b440	add	x0, x19, #0x1a0
000000000035b444	sub	x8, x8, #0x1
000000000035b448	str	x8, [x19, #0x1c8]
000000000035b44c	mov	w1, #0x1
000000000035b450	bl	__ZNSt3__15dequeIbNS_9allocatorIbEEE25__maybe_remove_back_spareB8ue170006Eb
000000000035b454	add	x0, x19, #0x160
000000000035b458	add	x20, x19, #0x168
000000000035b45c	ldr	x1, [x19, #0x168]
000000000035b460	bl	__ZNSt3__16__treeINS_12__value_typeIP7cceNodedEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000035b464	stp	xzr, xzr, [x19, #0x168]
000000000035b468	str	x20, [x19, #0x160]
000000000035b46c	ldp	x29, x30, [sp, #0x30]
000000000035b470	ldp	x20, x19, [sp, #0x20]
000000000035b474	ldp	x22, x21, [sp, #0x10]
000000000035b478	add	sp, sp, #0x40
000000000035b47c	ret
000000000035b480	mov	w0, #0x10
000000000035b484	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035b488	mov	x19, x0
000000000035b48c	adrp	x1, 1483 ; 0x926000
000000000035b490	add	x1, x1, #0x877 ; literal pool for: "No matching group found. Probably a mismatched parenthesis"
000000000035b494	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035b498	adrp	x1, 1643 ; 0x9c6000
000000000035b49c	add	x1, x1, #0x970
000000000035b4a0	adrp	x2, -2 ; 0x359000
000000000035b4a4	add	x2, x2, #0xee4
000000000035b4a8	mov	x0, x19
000000000035b4ac	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035b4b0	mov	x20, x0
000000000035b4b4	mov	x0, x19
000000000035b4b8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035b4bc	mov	x0, x20
000000000035b4c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::HandleLeftParentheses()`

- **符号原名**：`__ZN22cceHELMParserAssistant21HandleLeftParenthesesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
000000000035ac78	sub	sp, sp, #0x40
000000000035ac7c	stp	x20, x19, [sp, #0x20]
000000000035ac80	stp	x29, x30, [sp, #0x30]
000000000035ac84	add	x29, sp, #0x30
000000000035ac88	mov	x20, x0
000000000035ac8c	mov	w0, #0xb8
000000000035ac90	bl	0x889298 ; symbol stub for: __Znwm
000000000035ac94	mov	x19, x0
000000000035ac98	mov	w1, #0x1
000000000035ac9c	mov	w2, #0x1
000000000035aca0	bl	__ZN8cceGroupC2Ebb
000000000035aca4	adrp	x8, 1659 ; 0x9d5000
000000000035aca8	add	x8, x8, #0xcc8
000000000035acac	add	x8, x8, #0x10
000000000035acb0	str	x8, [x19]
000000000035acb4	adrp	x8, 1637 ; 0x9bf000
000000000035acb8	add	x8, x8, #0x8f8
000000000035acbc	add	x8, x8, #0x10
000000000035acc0	stp	x8, xzr, [x19, #0x98]
000000000035acc4	stp	xzr, xzr, [x19, #0xa8]
000000000035acc8	add	x0, x20, #0xa8
000000000035accc	str	x19, [sp, #0x8]
000000000035acd0	add	x1, sp, #0x8
000000000035acd4	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEE9push_backEOS2_
000000000035acd8	str	x19, [x20, #0xa0]
000000000035acdc	ldr	x8, [x20, #0x1c8]
000000000035ace0	cbz	x8, 0x35ad44
000000000035ace4	ldr	x9, [x20, #0x1c0]
000000000035ace8	add	x8, x8, x9
000000000035acec	sub	x8, x8, #0x1
000000000035acf0	ldr	x9, [x20, #0x1a8]
000000000035acf4	lsr	x10, x8, #9
000000000035acf8	and	x10, x10, #0x7ffffffffffff8
000000000035acfc	ldr	x9, [x9, x10]
000000000035ad00	and	x8, x8, #0xfff
000000000035ad04	ldrb	w8, [x9, x8]
000000000035ad08	cbz	w8, 0x35ad44
000000000035ad0c	ldr	x8, [x20, #0x180]
000000000035ad10	add	x9, x8, #0x1
000000000035ad14	stp	x9, x8, [x20, #0x180]
000000000035ad18	adrp	x1, 1484 ; 0x926000
000000000035ad1c	add	x1, x1, #0x869 ; literal pool for: "Internal Node"
000000000035ad20	add	x0, sp, #0x8
000000000035ad24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035ad28	add	x0, x19, #0x8
000000000035ad2c	add	x1, sp, #0x8
000000000035ad30	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000035ad34	ldrsb	w8, [sp, #0x1f]
000000000035ad38	tbz	w8, #0x1f, 0x35ad44
000000000035ad3c	ldr	x0, [sp, #0x8]
000000000035ad40	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035ad44	ldp	x29, x30, [sp, #0x30]
000000000035ad48	ldp	x20, x19, [sp, #0x20]
000000000035ad4c	add	sp, sp, #0x40
000000000035ad50	ret
000000000035ad54	mov	x20, x0
000000000035ad58	ldrsb	w8, [sp, #0x1f]
000000000035ad5c	tbz	w8, #0x1f, 0x35ad74
000000000035ad60	ldr	x0, [sp, #0x8]
000000000035ad64	b	0x35ad70
000000000035ad68	mov	x20, x0
000000000035ad6c	mov	x0, x19
000000000035ad70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035ad74	mov	x0, x20
000000000035ad78	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::~cceHELMParserAssistant()`

- **符号原名**：`__ZN22cceHELMParserAssistantD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
000000000070b814	stp	x20, x19, [sp, #-0x20]!
000000000070b818	stp	x29, x30, [sp, #0x10]
000000000070b81c	add	x29, sp, #0x10
000000000070b820	mov	x19, x0
000000000070b824	ldp	x8, x9, [x0]
000000000070b828	cmp	x9, x8
000000000070b82c	b.eq	0x70b850
000000000070b830	mov	x20, #0x0
000000000070b834	ldr	x0, [x8, x20, lsl #3]
000000000070b838	bl	0x889574 ; symbol stub for: _free
000000000070b83c	add	x20, x20, #0x1
000000000070b840	ldp	x8, x9, [x19]
000000000070b844	sub	x9, x9, x8
000000000070b848	cmp	x20, x9, asr #3
000000000070b84c	b.lo	0x70b834
000000000070b850	add	x0, x19, #0x1a0
000000000070b854	bl	__ZNSt3__15dequeIbNS_9allocatorIbEEED2B8ue170006Ev
000000000070b858	add	x0, x19, #0x160
000000000070b85c	ldr	x1, [x19, #0x168]
000000000070b860	bl	__ZNSt3__16__treeINS_12__value_typeIP7cceNodedEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000070b864	mov	x20, #0x0
000000000070b868	add	x8, x19, x20
000000000070b86c	ldrsb	w9, [x8, #0x15f]
000000000070b870	tbz	w9, #0x1f, 0x70b87c
000000000070b874	ldr	x0, [x8, #0x148]
000000000070b878	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b87c	sub	x20, x20, #0x18
000000000070b880	cmn	x20, #0x30
000000000070b884	b.ne	0x70b868
000000000070b888	mov	x20, #0x0
000000000070b88c	add	x8, x19, x20
000000000070b890	ldrsb	w9, [x8, #0x11f]
000000000070b894	tbz	w9, #0x1f, 0x70b8a0
000000000070b898	ldr	x0, [x8, #0x108]
000000000070b89c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b8a0	sub	x20, x20, #0x28
000000000070b8a4	cmn	x20, #0x50
000000000070b8a8	b.ne	0x70b88c
000000000070b8ac	add	x0, x19, #0xa8
000000000070b8b0	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEED2B8ue170006Ev
000000000070b8b4	ldrsb	w8, [x19, #0x8f]
000000000070b8b8	tbz	w8, #0x1f, 0x70b8c4
000000000070b8bc	ldr	x0, [x19, #0x78]
000000000070b8c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b8c4	ldrsb	w8, [x19, #0x6f]
000000000070b8c8	tbz	w8, #0x1f, 0x70b8d4
000000000070b8cc	ldr	x0, [x19, #0x58]
000000000070b8d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b8d4	ldrsb	w8, [x19, #0x4f]
000000000070b8d8	tbz	w8, #0x1f, 0x70b8e4
000000000070b8dc	ldr	x0, [x19, #0x38]
000000000070b8e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b8e4	ldr	x0, [x19]
000000000070b8e8	cbz	x0, 0x70b8f4
000000000070b8ec	str	x0, [x19, #0x8]
000000000070b8f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b8f4	mov	x0, x19
000000000070b8f8	ldp	x29, x30, [sp, #0x10]
000000000070b8fc	ldp	x20, x19, [sp], #0x20
000000000070b900	ret
```

### `cceHELMParserAssistant::AddToken(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant8AddTokenEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
000000000070aad4	stp	x22, x21, [sp, #-0x30]!
000000000070aad8	stp	x20, x19, [sp, #0x10]
000000000070aadc	stp	x29, x30, [sp, #0x20]
000000000070aae0	add	x29, sp, #0x20
000000000070aae4	mov	x20, x0
000000000070aae8	mov	x0, x1
000000000070aaec	bl	0x889b80 ; symbol stub for: _strdup
000000000070aaf0	mov	x19, x0
000000000070aaf4	mov	x0, x20
000000000070aaf8	ldr	x9, [x0, #0x10]!
000000000070aafc	ldur	x8, [x0, #-0x8]
000000000070ab00	cmp	x8, x9
000000000070ab04	b.eq	0x70ab14
000000000070ab08	str	x19, [x8], #0x8
000000000070ab0c	str	x8, [x20, #0x8]
000000000070ab10	b	0x70ab98
000000000070ab14	ldr	x9, [x20]
000000000070ab18	sub	x8, x8, x9
000000000070ab1c	asr	x21, x8, #3
000000000070ab20	add	x9, x21, #0x1
000000000070ab24	lsr	x10, x9, #61
000000000070ab28	cbnz	x10, 0x70abac
000000000070ab2c	asr	x10, x8, #2
000000000070ab30	cmp	x10, x9
000000000070ab34	csel	x9, x10, x9, hi
000000000070ab38	mov	x10, #0x7ffffffffffffff8
000000000070ab3c	mov	x11, #0x1fffffffffffffff
000000000070ab40	cmp	x8, x10
000000000070ab44	csel	x1, x9, x11, lo
000000000070ab48	cbz	x1, 0x70ab54
000000000070ab4c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKcEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000070ab50	b	0x70ab58
000000000070ab54	mov	x0, #0x0
000000000070ab58	add	x9, x0, x21, lsl #3
000000000070ab5c	add	x8, x0, x1, lsl #3
000000000070ab60	mov	x10, x9
000000000070ab64	str	x19, [x10], #0x8
000000000070ab68	ldp	x11, x0, [x20]
000000000070ab6c	cmp	x0, x11
000000000070ab70	b.eq	0x70ab88
000000000070ab74	ldr	x12, [x0, #-0x8]!
000000000070ab78	str	x12, [x9, #-0x8]!
000000000070ab7c	cmp	x0, x11
000000000070ab80	b.ne	0x70ab74
000000000070ab84	ldr	x0, [x20]
000000000070ab88	stp	x9, x10, [x20]
000000000070ab8c	str	x8, [x20, #0x10]
000000000070ab90	cbz	x0, 0x70ab98
000000000070ab94	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070ab98	mov	x0, x19
000000000070ab9c	ldp	x29, x30, [sp, #0x20]
000000000070aba0	ldp	x20, x19, [sp, #0x10]
000000000070aba4	ldp	x22, x21, [sp], #0x30
000000000070aba8	ret
000000000070abac	mov	x0, x20
000000000070abb0	bl	__ZNKSt3__16vectorIPKcNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `cceHELMParserAssistant::AddMonomerRatio(double)`

- **符号原名**：`__ZN22cceHELMParserAssistant15AddMonomerRatioEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000035b4f8	sub	sp, sp, #0x40
000000000035b4fc	stp	d9, d8, [sp, #0x10]
000000000035b500	stp	x20, x19, [sp, #0x20]
000000000035b504	stp	x29, x30, [sp, #0x30]
000000000035b508	add	x29, sp, #0x30
000000000035b50c	fmov	d8, d0
000000000035b510	mov	x19, x0
000000000035b514	ldr	x8, [x0, #0xa0]
000000000035b518	ldr	x0, [x8, #0x68]
000000000035b51c	ldr	x8, [x0]
000000000035b520	ldr	x8, [x8, #0x10]
000000000035b524	blr	x8
000000000035b528	cbz	x0, 0x35b58c
000000000035b52c	add	x20, x19, #0x160
000000000035b530	ldr	x19, [x19, #0xa0]
000000000035b534	ldr	x0, [x19, #0x68]
000000000035b538	ldr	x8, [x0]
000000000035b53c	ldr	x8, [x8, #0x10]
000000000035b540	blr	x8
000000000035b544	sub	x8, x0, #0x1
000000000035b548	str	x8, [sp]
000000000035b54c	ldr	x0, [x19, #0x68]
000000000035b550	ldr	x8, [x0]
000000000035b554	ldr	x8, [x8, #0x40]
000000000035b558	mov	x1, sp
000000000035b55c	blr	x8
000000000035b560	str	x0, [sp]
000000000035b564	str	d8, [sp, #0x8]
000000000035b568	mov	x1, sp
000000000035b56c	mov	x2, sp
000000000035b570	mov	x0, x20
000000000035b574	bl	__ZNSt3__16__treeINS_12__value_typeIP7cceNodedEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_dEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000035b578	ldp	x29, x30, [sp, #0x30]
000000000035b57c	ldp	x20, x19, [sp, #0x20]
000000000035b580	ldp	d9, d8, [sp, #0x10]
000000000035b584	add	sp, sp, #0x40
000000000035b588	ret
000000000035b58c	mov	w0, #0x10
000000000035b590	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035b594	mov	x19, x0
000000000035b598	adrp	x1, 1483 ; 0x926000
000000000035b59c	add	x1, x1, #0x901 ; literal pool for: "No monomer found to associate with a ratio. Is the monomer ratio in the wrong place?"
000000000035b5a0	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035b5a4	adrp	x1, 1643 ; 0x9c6000
000000000035b5a8	add	x1, x1, #0x970
000000000035b5ac	adrp	x2, -2 ; 0x359000
000000000035b5b0	add	x2, x2, #0xee4
000000000035b5b4	mov	x0, x19
000000000035b5b8	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035b5bc	mov	x20, x0
000000000035b5c0	mov	x0, x19
000000000035b5c4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035b5c8	mov	x0, x20
000000000035b5cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::RegisterConnectionRGroupUnknown(char)`

- **符号原名**：`__ZN22cceHELMParserAssistant31RegisterConnectionRGroupUnknownEc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000035d438	stp	x22, x21, [sp, #-0x30]!
000000000035d43c	stp	x20, x19, [sp, #0x10]
000000000035d440	stp	x29, x30, [sp, #0x20]
000000000035d444	add	x29, sp, #0x20
000000000035d448	ldr	w8, [x0, #0xd8]
000000000035d44c	cmp	w8, #0x1
000000000035d450	b.hi	0x35d4a4
000000000035d454	mov	x20, x1
000000000035d458	mov	x19, x0
000000000035d45c	mov	w9, #0x18
000000000035d460	madd	x9, x8, x9, x0
000000000035d464	add	x21, x9, #0x130
000000000035d468	ldrsb	w9, [x9, #0x147]
000000000035d46c	tbz	w9, #0x1f, 0x35d47c
000000000035d470	ldr	x0, [x21]
000000000035d474	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035d478	ldr	w8, [x19, #0xd8]
000000000035d47c	and	x9, x20, #0xff
000000000035d480	str	x9, [x21]
000000000035d484	mov	w9, #0x1
000000000035d488	strb	w9, [x21, #0x17]
000000000035d48c	add	w8, w8, #0x1
000000000035d490	str	w8, [x19, #0xd8]
000000000035d494	ldp	x29, x30, [sp, #0x20]
000000000035d498	ldp	x20, x19, [sp, #0x10]
000000000035d49c	ldp	x22, x21, [sp], #0x30
000000000035d4a0	ret
000000000035d4a4	mov	w0, #0x10
000000000035d4a8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035d4ac	mov	x19, x0
000000000035d4b0	adrp	x1, 1481 ; 0x926000
000000000035d4b4	add	x1, x1, #0xb6d ; literal pool for: "No RGroup position found?"
000000000035d4b8	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035d4bc	adrp	x1, 1641 ; 0x9c6000
000000000035d4c0	add	x1, x1, #0x970
000000000035d4c4	adrp	x2, -4 ; 0x359000
000000000035d4c8	add	x2, x2, #0xee4
000000000035d4cc	mov	x0, x19
000000000035d4d0	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035d4d4	mov	x20, x0
000000000035d4d8	mov	x0, x19
000000000035d4dc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035d4e0	mov	x0, x20
000000000035d4e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::EndSequence()`

- **符号原名**：`__ZN22cceHELMParserAssistant11EndSequenceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000035abcc	sub	sp, sp, #0x50
000000000035abd0	stp	x20, x19, [sp, #0x30]
000000000035abd4	stp	x29, x30, [sp, #0x40]
000000000035abd8	add	x29, sp, #0x40
000000000035abdc	ldr	x8, [x0, #0xd0]
000000000035abe0	cbnz	x8, 0x35ac34
000000000035abe4	mov	x19, x0
000000000035abe8	add	x20, x0, #0xa8
000000000035abec	ldr	x0, [x0, #0x98]
000000000035abf0	mov	x1, #0x0
000000000035abf4	mov	x2, x0
000000000035abf8	mov	w3, #0x0
000000000035abfc	bl	__Z15AddEdgesRecurseP10ccePolymerP8cceGroupS2_i
000000000035ac00	stp	xzr, xzr, [x19, #0x98]
000000000035ac04	movi.2d	v0, #0000000000000000
000000000035ac08	stp	q0, q0, [sp, #0x10]
000000000035ac0c	str	q0, [sp]
000000000035ac10	mov	x1, sp
000000000035ac14	mov	x0, x20
000000000035ac18	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
000000000035ac1c	mov	x0, sp
000000000035ac20	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEED2B8ue170006Ev
000000000035ac24	ldp	x29, x30, [sp, #0x40]
000000000035ac28	ldp	x20, x19, [sp, #0x30]
000000000035ac2c	add	sp, sp, #0x50
000000000035ac30	ret
000000000035ac34	mov	w0, #0x10
000000000035ac38	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035ac3c	mov	x19, x0
000000000035ac40	adrp	x1, 1484 ; 0x926000
000000000035ac44	add	x1, x1, #0x830 ; literal pool for: "Dangling groups found. Probably a mismatched parenthesis"
000000000035ac48	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035ac4c	adrp	x1, 1644 ; 0x9c6000
000000000035ac50	add	x1, x1, #0x970
000000000035ac54	adrp	x2, -1 ; 0x359000
000000000035ac58	add	x2, x2, #0xee4
000000000035ac5c	mov	x0, x19
000000000035ac60	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035ac64	mov	x20, x0
000000000035ac68	mov	x0, x19
000000000035ac6c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035ac70	mov	x0, x20
000000000035ac74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::AddInlineAnnotationForPolymer(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant29AddInlineAnnotationForPolymerEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000035b894	sub	sp, sp, #0x50
000000000035b898	stp	x20, x19, [sp, #0x30]
000000000035b89c	stp	x29, x30, [sp, #0x40]
000000000035b8a0	add	x29, sp, #0x40
000000000035b8a4	mov	x19, x0
000000000035b8a8	mov	x0, sp
000000000035b8ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035b8b0	add	x8, sp, #0x18
000000000035b8b4	mov	x0, sp
000000000035b8b8	bl	__ZN12_GLOBAL__N_114TidyAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035b8bc	ldrsb	w8, [sp, #0x17]
000000000035b8c0	tbz	w8, #0x1f, 0x35b8cc
000000000035b8c4	ldr	x0, [sp]
000000000035b8c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035b8cc	ldr	x0, [x19, #0xa0]
000000000035b8d0	ldr	x8, [x0]
000000000035b8d4	ldr	x8, [x8, #0x38]
000000000035b8d8	add	x1, sp, #0x18
000000000035b8dc	blr	x8
000000000035b8e0	ldrsb	w8, [sp, #0x2f]
000000000035b8e4	tbz	w8, #0x1f, 0x35b8f0
000000000035b8e8	ldr	x0, [sp, #0x18]
000000000035b8ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035b8f0	ldp	x29, x30, [sp, #0x40]
000000000035b8f4	ldp	x20, x19, [sp, #0x30]
000000000035b8f8	add	sp, sp, #0x50
000000000035b8fc	ret
000000000035b900	mov	x19, x0
000000000035b904	ldrsb	w8, [sp, #0x2f]
000000000035b908	tbz	w8, #0x1f, 0x35b928
000000000035b90c	ldr	x0, [sp, #0x18]
000000000035b910	b	0x35b924
000000000035b914	mov	x19, x0
000000000035b918	ldrsb	w8, [sp, #0x17]
000000000035b91c	tbz	w8, #0x1f, 0x35b928
000000000035b920	ldr	x0, [sp]
000000000035b924	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035b928	mov	x0, x19
000000000035b92c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::GetWorkingPolymer()`

- **符号原名**：`__ZN22cceHELMParserAssistant17GetWorkingPolymerEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
0000000000359760	stp	x22, x21, [sp, #-0x30]!
0000000000359764	stp	x20, x19, [sp, #0x10]
0000000000359768	stp	x29, x30, [sp, #0x20]
000000000035976c	add	x29, sp, #0x20
0000000000359770	ldr	x19, [x0, #0x98]
0000000000359774	cbnz	x19, 0x3597d0
0000000000359778	mov	x20, x0
000000000035977c	mov	w0, #0xc8
0000000000359780	bl	0x889298 ; symbol stub for: __Znwm
0000000000359784	mov	x19, x0
0000000000359788	mov	w21, #0x1
000000000035978c	mov	w1, #0x1
0000000000359790	mov	w2, #0x1
0000000000359794	bl	__ZN8cceGroupC2Ebb
0000000000359798	adrp	x8, 1638 ; 0x9bf000
000000000035979c	add	x8, x8, #0x8f8
00000000003597a0	add	x8, x8, #0x10
00000000003597a4	stp	x8, xzr, [x19, #0x98]
00000000003597a8	stp	xzr, xzr, [x19, #0xa8]
00000000003597ac	adrp	x8, 1648 ; 0x9c9000
00000000003597b0	add	x8, x8, #0x788
00000000003597b4	add	x8, x8, #0x10
00000000003597b8	str	x8, [x19]
00000000003597bc	str	w21, [x19, #0xb8]
00000000003597c0	mov	x8, #-0x1
00000000003597c4	str	x8, [x19, #0xc0]
00000000003597c8	stp	x19, x19, [x20, #0x98]
00000000003597cc	str	xzr, [x19, #0x60]
00000000003597d0	mov	x0, x19
00000000003597d4	ldp	x29, x30, [sp, #0x20]
00000000003597d8	ldp	x20, x19, [sp, #0x10]
00000000003597dc	ldp	x22, x21, [sp], #0x30
00000000003597e0	ret
00000000003597e4	mov	x20, x0
00000000003597e8	mov	x0, x19
00000000003597ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003597f0	mov	x0, x20
00000000003597f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::RegisterConnectionMonomerPositionUnknown(char)`

- **符号原名**：`__ZN22cceHELMParserAssistant40RegisterConnectionMonomerPositionUnknownEc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
000000000035d2a4	stp	x20, x19, [sp, #-0x20]!
000000000035d2a8	stp	x29, x30, [sp, #0x10]
000000000035d2ac	add	x29, sp, #0x10
000000000035d2b0	ldr	w8, [x0, #0xd8]
000000000035d2b4	cmp	w8, #0x1
000000000035d2b8	b.hi	0x35d2f8
000000000035d2bc	mov	x19, x1
000000000035d2c0	mov	w9, #0x28
000000000035d2c4	madd	x8, x8, x9, x0
000000000035d2c8	add	x20, x8, #0xe0
000000000035d2cc	ldrsb	w8, [x8, #0xf7]
000000000035d2d0	tbz	w8, #0x1f, 0x35d2dc
000000000035d2d4	ldr	x0, [x20]
000000000035d2d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035d2dc	and	x8, x19, #0xff
000000000035d2e0	str	x8, [x20]
000000000035d2e4	mov	w8, #0x1
000000000035d2e8	strb	w8, [x20, #0x17]
000000000035d2ec	ldp	x29, x30, [sp, #0x10]
000000000035d2f0	ldp	x20, x19, [sp], #0x20
000000000035d2f4	ret
000000000035d2f8	mov	w0, #0x10
000000000035d2fc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035d300	mov	x19, x0
000000000035d304	adrp	x1, 1481 ; 0x926000
000000000035d308	add	x1, x1, #0xb4f ; literal pool for: "No connection position found?"
000000000035d30c	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035d310	adrp	x1, 1641 ; 0x9c6000
000000000035d314	add	x1, x1, #0x970
000000000035d318	adrp	x2, -4 ; 0x359000
000000000035d31c	add	x2, x2, #0xee4
000000000035d320	mov	x0, x19
000000000035d324	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035d328	mov	x20, x0
000000000035d32c	mov	x0, x19
000000000035d330	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035d334	mov	x0, x20
000000000035d338	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::RegisterConnectionRGroup(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant24RegisterConnectionRGroupEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000035d3b0	stp	x20, x19, [sp, #-0x20]!
000000000035d3b4	stp	x29, x30, [sp, #0x10]
000000000035d3b8	add	x29, sp, #0x10
000000000035d3bc	ldr	w8, [x0, #0xd8]
000000000035d3c0	cmp	w8, #0x1
000000000035d3c4	b.hi	0x35d3f4
000000000035d3c8	mov	x19, x0
000000000035d3cc	mov	w9, #0x18
000000000035d3d0	madd	x8, x8, x9, x0
000000000035d3d4	add	x0, x8, #0x130
000000000035d3d8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000035d3dc	ldr	w8, [x19, #0xd8]
000000000035d3e0	add	w8, w8, #0x1
000000000035d3e4	str	w8, [x19, #0xd8]
000000000035d3e8	ldp	x29, x30, [sp, #0x10]
000000000035d3ec	ldp	x20, x19, [sp], #0x20
000000000035d3f0	ret
000000000035d3f4	mov	w0, #0x10
000000000035d3f8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035d3fc	mov	x19, x0
000000000035d400	adrp	x1, 1481 ; 0x926000
000000000035d404	add	x1, x1, #0xb6d ; literal pool for: "No RGroup position found?"
000000000035d408	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035d40c	adrp	x1, 1641 ; 0x9c6000
000000000035d410	add	x1, x1, #0x970
000000000035d414	adrp	x2, -4 ; 0x359000
000000000035d418	add	x2, x2, #0xee4
000000000035d41c	mov	x0, x19
000000000035d420	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035d424	mov	x20, x0
000000000035d428	mov	x0, x19
000000000035d42c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035d430	mov	x0, x20
000000000035d434	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::CalculateBranchedState()`

- **符号原名**：`__ZN22cceHELMParserAssistant22CalculateBranchedStateEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000359a78	ldr	x8, [x0, #0x98]
0000000000359a7c	cbz	x8, 0x359aa8
0000000000359a80	ldr	w8, [x8, #0xb8]
0000000000359a84	cmp	w8, #0x8
0000000000359a88	b.ne	0x359aa8
0000000000359a8c	ldr	w8, [x0, #0x190]
0000000000359a90	cmp	w8, #0x2
0000000000359a94	b.eq	0x359ad8
0000000000359a98	cmp	w8, #0x1
0000000000359a9c	b.eq	0x359ab8
0000000000359aa0	cbz	w8, 0x359acc
0000000000359aa4	b	0x359af4
0000000000359aa8	mov	w8, #0x0
0000000000359aac	str	wzr, [x0, #0x190]
0000000000359ab0	mov	x0, x8
0000000000359ab4	ret
0000000000359ab8	ldp	x8, x9, [x0, #0x180]
0000000000359abc	sub	x9, x9, #0x1
0000000000359ac0	cmp	x8, x9
0000000000359ac4	b.ne	0x359af4
0000000000359ac8	mov	w8, #0x0
0000000000359acc	mov	w9, #0x2
0000000000359ad0	str	w9, [x0, #0x190]
0000000000359ad4	b	0x359ab0
0000000000359ad8	ldp	x8, x9, [x0, #0x180]
0000000000359adc	add	x9, x9, #0x1
0000000000359ae0	cmp	x8, x9
0000000000359ae4	b.ne	0x359af4
0000000000359ae8	mov	w8, #0x1
0000000000359aec	str	w8, [x0, #0x190]
0000000000359af0	b	0x359ab0
0000000000359af4	mov	w8, #0x0
0000000000359af8	b	0x359ab0
```

### `cceHELMParserAssistant::RegisterConnectionMonomerPosition(int)`

- **符号原名**：`__ZN22cceHELMParserAssistant33RegisterConnectionMonomerPositionEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000035d230	stp	x20, x19, [sp, #-0x20]!
000000000035d234	stp	x29, x30, [sp, #0x10]
000000000035d238	add	x29, sp, #0x10
000000000035d23c	ldr	w8, [x0, #0xd8]
000000000035d240	cmp	w8, #0x1
000000000035d244	b.hi	0x35d260
000000000035d248	mov	w9, #0x28
000000000035d24c	madd	x8, x8, x9, x0
000000000035d250	str	w1, [x8, #0xf8]
000000000035d254	ldp	x29, x30, [sp, #0x10]
000000000035d258	ldp	x20, x19, [sp], #0x20
000000000035d25c	ret
000000000035d260	mov	w0, #0x10
000000000035d264	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035d268	mov	x19, x0
000000000035d26c	adrp	x1, 1481 ; 0x926000
000000000035d270	add	x1, x1, #0xb31 ; literal pool for: "No connection position found."
000000000035d274	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035d278	adrp	x1, 1641 ; 0x9c6000
000000000035d27c	add	x1, x1, #0x970
000000000035d280	adrp	x2, -4 ; 0x359000
000000000035d284	add	x2, x2, #0xee4
000000000035d288	mov	x0, x19
000000000035d28c	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035d290	mov	x20, x0
000000000035d294	mov	x0, x19
000000000035d298	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035d29c	mov	x0, x20
000000000035d2a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::RegisterConnectionMonomerPositionSingle(char const*)`

- **符号原名**：`__ZN22cceHELMParserAssistant39RegisterConnectionMonomerPositionSingleEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000035d33c	stp	x20, x19, [sp, #-0x20]!
000000000035d340	stp	x29, x30, [sp, #0x10]
000000000035d344	add	x29, sp, #0x10
000000000035d348	ldr	w8, [x0, #0xd8]
000000000035d34c	cmp	w8, #0x1
000000000035d350	b.hi	0x35d36c
000000000035d354	mov	w9, #0x28
000000000035d358	madd	x8, x8, x9, x0
000000000035d35c	add	x0, x8, #0xe0
000000000035d360	ldp	x29, x30, [sp, #0x10]
000000000035d364	ldp	x20, x19, [sp], #0x20
000000000035d368	b	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000035d36c	mov	w0, #0x10
000000000035d370	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000035d374	mov	x19, x0
000000000035d378	adrp	x1, 1481 ; 0x926000
000000000035d37c	add	x1, x1, #0xb4f ; literal pool for: "No connection position found?"
000000000035d380	bl	__ZN17cceHelmParseErrorC1EPKc
000000000035d384	adrp	x1, 1641 ; 0x9c6000
000000000035d388	add	x1, x1, #0x970
000000000035d38c	adrp	x2, -4 ; 0x359000
000000000035d390	add	x2, x2, #0xee4
000000000035d394	mov	x0, x19
000000000035d398	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000035d39c	mov	x20, x0
000000000035d3a0	mov	x0, x19
000000000035d3a4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000035d3a8	mov	x0, x20
000000000035d3ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::ResetForConnection()`

- **符号原名**：`__ZN22cceHELMParserAssistant18ResetForConnectionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000035a984	stp	x22, x21, [sp, #-0x30]!
000000000035a988	stp	x20, x19, [sp, #0x10]
000000000035a98c	stp	x29, x30, [sp, #0x20]
000000000035a990	add	x29, sp, #0x20
000000000035a994	mov	x19, x0
000000000035a998	str	wzr, [x0, #0xd8]
000000000035a99c	add	x0, x0, #0xe0
000000000035a9a0	adrp	x20, 1467 ; 0x915000
000000000035a9a4	add	x20, x20, #0x2f9 ; literal pool for: ""
000000000035a9a8	mov	x1, x20
000000000035a9ac	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000035a9b0	mov	w21, #-0x1
000000000035a9b4	str	w21, [x19, #0xf8]
000000000035a9b8	str	xzr, [x19, #0x100]
000000000035a9bc	add	x0, x19, #0x130
000000000035a9c0	mov	x1, x20
000000000035a9c4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000035a9c8	add	x0, x19, #0x108
000000000035a9cc	mov	x1, x20
000000000035a9d0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000035a9d4	str	w21, [x19, #0x120]
000000000035a9d8	str	xzr, [x19, #0x128]
000000000035a9dc	add	x0, x19, #0x148
000000000035a9e0	mov	x1, x20
000000000035a9e4	ldp	x29, x30, [sp, #0x20]
000000000035a9e8	ldp	x20, x19, [sp, #0x10]
000000000035a9ec	ldp	x22, x21, [sp], #0x30
000000000035a9f0	b	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
```

### `cceHELMParserAssistant::MonomerPosition::MonomerPosition()`

- **符号原名**：`__ZN22cceHELMParserAssistant15MonomerPositionC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000070b768	stp	x20, x19, [sp, #-0x20]!
000000000070b76c	stp	x29, x30, [sp, #0x10]
000000000070b770	add	x29, sp, #0x10
000000000070b774	mov	x19, x0
000000000070b778	stp	xzr, xzr, [x0]
000000000070b77c	str	xzr, [x0, #0x10]
000000000070b780	adrp	x1, 522 ; 0x915000
000000000070b784	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000070b788	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000070b78c	mov	w8, #-0x1
000000000070b790	str	w8, [x19, #0x18]
000000000070b794	str	xzr, [x19, #0x20]
000000000070b798	mov	x0, x19
000000000070b79c	ldp	x29, x30, [sp, #0x10]
000000000070b7a0	ldp	x20, x19, [sp], #0x20
000000000070b7a4	ret
000000000070b7a8	mov	x20, x0
000000000070b7ac	ldrsb	w8, [x19, #0x17]
000000000070b7b0	tbz	w8, #0x1f, 0x70b7bc
000000000070b7b4	ldr	x0, [x19]
000000000070b7b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b7bc	mov	x0, x20
000000000070b7c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::MonomerAttachmentPoint::MonomerAttachmentPoint()`

- **符号原名**：`__ZN22cceHELMParserAssistant22MonomerAttachmentPointC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000070b7c4	stp	x20, x19, [sp, #-0x20]!
000000000070b7c8	stp	x29, x30, [sp, #0x10]
000000000070b7cc	add	x29, sp, #0x10
000000000070b7d0	mov	x19, x0
000000000070b7d4	stp	xzr, xzr, [x0]
000000000070b7d8	str	xzr, [x0, #0x10]
000000000070b7dc	adrp	x1, 522 ; 0x915000
000000000070b7e0	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000070b7e4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000070b7e8	mov	x0, x19
000000000070b7ec	ldp	x29, x30, [sp, #0x10]
000000000070b7f0	ldp	x20, x19, [sp], #0x20
000000000070b7f4	ret
000000000070b7f8	mov	x20, x0
000000000070b7fc	ldrsb	w8, [x19, #0x17]
000000000070b800	tbz	w8, #0x1f, 0x70b80c
000000000070b804	ldr	x0, [x19]
000000000070b808	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070b80c	mov	x0, x20
000000000070b810	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceHELMParserAssistant::ParenthesesAffectDepth() const`

- **符号原名**：`__ZNK22cceHELMParserAssistant22ParenthesesAffectDepthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000035ad7c	ldr	x8, [x0, #0x1c8]
000000000035ad80	cbz	x8, 0x35adb4
000000000035ad84	ldr	x9, [x0, #0x1c0]
000000000035ad88	add	x8, x8, x9
000000000035ad8c	sub	x8, x8, #0x1
000000000035ad90	ldr	x9, [x0, #0x1a8]
000000000035ad94	lsr	x10, x8, #9
000000000035ad98	and	x10, x10, #0x7ffffffffffff8
000000000035ad9c	ldr	x9, [x9, x10]
000000000035ada0	and	x8, x8, #0xfff
000000000035ada4	ldrb	w8, [x9, x8]
000000000035ada8	cmp	w8, #0x0
000000000035adac	cset	w0, ne
000000000035adb0	ret
000000000035adb4	mov	w0, #0x0
000000000035adb8	ret
```

### `cceHELMParserAssistant::PushParenthesesAffectDepth(bool)`

- **符号原名**：`__ZN22cceHELMParserAssistant26PushParenthesesAffectDepthEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000035d4e8	sub	sp, sp, #0x20
000000000035d4ec	stp	x29, x30, [sp, #0x10]
000000000035d4f0	add	x29, sp, #0x10
000000000035d4f4	sturb	w1, [x29, #-0x1]
000000000035d4f8	add	x0, x0, #0x1a0
000000000035d4fc	sub	x1, x29, #0x1
000000000035d500	bl	__ZNSt3__15dequeIbNS_9allocatorIbEEE9push_backERKb
000000000035d504	ldp	x29, x30, [sp, #0x10]
000000000035d508	add	sp, sp, #0x20
000000000035d50c	ret
```

### `cceHELMParserAssistant::PopParenthesesAffectDepth()`

- **符号原名**：`__ZN22cceHELMParserAssistant25PopParenthesesAffectDepthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000035b4c4	ldr	x9, [x0, #0x1c8]
000000000035b4c8	cbz	x9, 0x35b4e4
000000000035b4cc	add	x8, x0, #0x1a0
000000000035b4d0	sub	x9, x9, #0x1
000000000035b4d4	str	x9, [x0, #0x1c8]
000000000035b4d8	mov	x0, x8
000000000035b4dc	mov	w1, #0x1
000000000035b4e0	b	__ZNSt3__15dequeIbNS_9allocatorIbEEE25__maybe_remove_back_spareB8ue170006Eb
000000000035b4e4	ret
```


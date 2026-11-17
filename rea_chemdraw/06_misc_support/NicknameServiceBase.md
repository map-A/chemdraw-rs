# 类反汇编规范：`NicknameServiceBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NicknameServiceBase::NicknameServiceBase()` | 69 | Complex |
| `NicknameServiceBase::NicknameServiceBase()` | 1 | Trivial/Inline |
| `NicknameServiceBase::~NicknameServiceBase()` | 30 | Medium |
| `NicknameServiceBase::~NicknameServiceBase()` | 1 | Trivial/Inline |
| `NicknameServiceBase::~NicknameServiceBase()` | 5 | Medium |
| `NicknameServiceBase::Load()` | 39 | Complex |
| `NicknameServiceBase::GetPersistenceDelegate() const` | 7 | Medium |
| `NicknameServiceBase::LoadNicknameContent(Nickname&)` | 39 | Complex |
| `NicknameServiceBase::GetNicknames() const` | 3 | Trivial/Inline |
| `NicknameServiceBase::GetNickname(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 98 | Complex |
| `NicknameServiceBase::GetLongestMatching(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, unsigned long)` | 202 | Complex |
| `NicknameServiceBase::AddNickname(Nickname*)` | 30 | Medium |
| `NicknameServiceBase::RemoveNickname(Nickname*)` | 24 | Medium |
| `NicknameServiceBase::RemoveNickname(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 100 | Complex |
| `NicknameServiceBase::ClearNicknames()` | 17 | Medium |
| `NicknameServiceBase::IsNicknameDefined(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 67 | Complex |
| `NicknameServiceBase::IsNicknameValid(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 90 | Complex |
| `NicknameServiceBase::DeleteNicknameByName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `NicknameServiceBase::SaveNicknameToFolder(Nickname*)` | 45 | Complex |
| `NicknameServiceBase::SaveNicknamesToFolder()` | 39 | Complex |
| `NicknameServiceBase::ChooseNickname() const` | 3 | Trivial/Inline |
| `NicknameServiceBase::SetPersistenceDelegate(std::__1::shared_ptr<NicknameServiceBase::NicknamePersistenceDelegate>)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NicknameServiceBase::GetLongestMatching(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, unsigned long)`

- **符号原名**：`__ZN19NicknameServiceBase18GetLongestMatchingERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：202 行

```asm
00000000001bd02c	sub	sp, sp, #0xb0
00000000001bd030	stp	x28, x27, [sp, #0x50]
00000000001bd034	stp	x26, x25, [sp, #0x60]
00000000001bd038	stp	x24, x23, [sp, #0x70]
00000000001bd03c	stp	x22, x21, [sp, #0x80]
00000000001bd040	stp	x20, x19, [sp, #0x90]
00000000001bd044	stp	x29, x30, [sp, #0xa0]
00000000001bd048	add	x29, sp, #0xa0
00000000001bd04c	mov	x19, x2
00000000001bd050	mov	x20, x0
00000000001bd054	add	x21, sp, #0x38
00000000001bd058	add	x0, sp, #0x38
00000000001bd05c	add	x4, sp, #0x10
00000000001bd060	mov	x2, x3
00000000001bd064	mov	x3, #-0x1
00000000001bd068	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001bd06c	cbz	w19, 0x1bd0c4
00000000001bd070	mov	x22, #0x0
00000000001bd074	ldrsb	w8, [sp, #0x4f]
00000000001bd078	tbnz	w8, #0x1f, 0x1bd090
00000000001bd07c	and	x8, x8, #0xff
00000000001bd080	cmp	x22, x8
00000000001bd084	b.hs	0x1bd0c4
00000000001bd088	add	x8, sp, #0x38
00000000001bd08c	b	0x1bd0a0
00000000001bd090	ldr	x8, [sp, #0x40]
00000000001bd094	cmp	x22, x8
00000000001bd098	b.hs	0x1bd0c4
00000000001bd09c	ldr	x8, [sp, #0x38]
00000000001bd0a0	ldrsb	w0, [x8, x22]
00000000001bd0a4	bl	0x575af4 ; symbol stub for: ___toupper
00000000001bd0a8	ldrsb	w8, [sp, #0x4f]
00000000001bd0ac	ldr	x9, [sp, #0x38]
00000000001bd0b0	cmp	w8, #0x0
00000000001bd0b4	csel	x8, x9, x21, lt
00000000001bd0b8	strb	w0, [x8, x22]
00000000001bd0bc	add	x22, x22, #0x1
00000000001bd0c0	b	0x1bd074
00000000001bd0c4	add	x21, x20, #0x30
00000000001bd0c8	add	x1, sp, #0x38
00000000001bd0cc	mov	x0, x21
00000000001bd0d0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP8NicknameEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
00000000001bd0d4	add	x8, x20, #0x38
00000000001bd0d8	cmp	x8, x0
00000000001bd0dc	b.eq	0x1bd0e8
00000000001bd0e0	ldr	x20, [x0, #0x38]
00000000001bd0e4	b	0x1bd2cc
00000000001bd0e8	str	x21, [sp, #0x8]
00000000001bd0ec	ldr	x25, [x20, #0x18]
00000000001bd0f0	add	x22, x20, #0x20
00000000001bd0f4	cmp	x25, x22
00000000001bd0f8	b.eq	0x1bd278
00000000001bd0fc	mov	x23, #0x0
00000000001bd100	mov	x20, #0x0
00000000001bd104	add	x24, sp, #0x10
00000000001bd108	ldr	x8, [x25, #0x20]
00000000001bd10c	ldrsb	w9, [x8, #0x1f]
00000000001bd110	tbnz	w9, #0x1f, 0x1bd128
00000000001bd114	ldr	q0, [x8, #0x8]!
00000000001bd118	ldr	x8, [x8, #0x10]
00000000001bd11c	str	x8, [sp, #0x20]
00000000001bd120	str	q0, [sp, #0x10]
00000000001bd124	b	0x1bd134
00000000001bd128	ldp	x1, x2, [x8, #0x8]
00000000001bd12c	add	x0, sp, #0x10
00000000001bd130	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001bd134	cbz	w19, 0x1bd18c
00000000001bd138	mov	x26, #0x0
00000000001bd13c	ldrsb	w8, [sp, #0x27]
00000000001bd140	and	x27, x8, #0xff
00000000001bd144	tbnz	w8, #0x1f, 0x1bd158
00000000001bd148	cmp	x26, x27
00000000001bd14c	b.hs	0x1bd190
00000000001bd150	add	x8, sp, #0x10
00000000001bd154	b	0x1bd168
00000000001bd158	ldr	x9, [sp, #0x18]
00000000001bd15c	cmp	x26, x9
00000000001bd160	b.hs	0x1bd194
00000000001bd164	ldr	x8, [sp, #0x10]
00000000001bd168	ldrsb	w0, [x8, x26]
00000000001bd16c	bl	0x575af4 ; symbol stub for: ___toupper
00000000001bd170	ldrsb	w8, [sp, #0x27]
00000000001bd174	ldr	x9, [sp, #0x10]
00000000001bd178	cmp	w8, #0x0
00000000001bd17c	csel	x8, x9, x24, lt
00000000001bd180	strb	w0, [x8, x26]
00000000001bd184	add	x26, x26, #0x1
00000000001bd188	b	0x1bd13c
00000000001bd18c	ldrb	w27, [sp, #0x27]
00000000001bd190	ldr	x9, [sp, #0x18]
00000000001bd194	sxtb	w26, w27
00000000001bd198	cmp	w26, #0x0
00000000001bd19c	csel	x28, x9, x27, lt
00000000001bd1a0	ldrsb	w8, [sp, #0x4f]
00000000001bd1a4	tbnz	w8, #0x1f, 0x1bd1dc
00000000001bd1a8	and	x10, x8, #0xff
00000000001bd1ac	cmp	x28, x10
00000000001bd1b0	ccmp	x28, x23, #0x0, ls
00000000001bd1b4	b.ls	0x1bd230
00000000001bd1b8	ldr	x8, [sp, #0x10]
00000000001bd1bc	tbz	w26, #0x1f, 0x1bd1cc
00000000001bd1c0	mov	x27, x9
00000000001bd1c4	cmn	x9, #0x1
00000000001bd1c8	b.eq	0x1bd300
00000000001bd1cc	cmp	x10, x28
00000000001bd1d0	csel	x21, x10, x28, lo
00000000001bd1d4	add	x0, sp, #0x38
00000000001bd1d8	b	0x1bd208
00000000001bd1dc	ldr	x9, [sp, #0x40]
00000000001bd1e0	cmp	x28, x9
00000000001bd1e4	ccmp	x28, x23, #0x0, ls
00000000001bd1e8	b.ls	0x1bd230
00000000001bd1ec	cmn	x28, #0x1
00000000001bd1f0	b.eq	0x1bd300
00000000001bd1f4	ldr	x8, [sp, #0x10]
00000000001bd1f8	cmp	x9, x28
00000000001bd1fc	csel	x21, x9, x28, lo
00000000001bd200	ldr	x0, [sp, #0x38]
00000000001bd204	mov	x27, x28
00000000001bd208	cmp	w26, #0x0
00000000001bd20c	csel	x1, x8, x24, lt
00000000001bd210	cmp	x21, x27
00000000001bd214	csel	x2, x21, x27, lo
00000000001bd218	bl	0x575e84 ; symbol stub for: _memcmp
00000000001bd21c	cmp	w0, #0x0
00000000001bd220	ccmp	x21, x27, #0x0, eq
00000000001bd224	b.ne	0x1bd230
00000000001bd228	ldr	x20, [x25, #0x20]
00000000001bd22c	mov	x23, x28
00000000001bd230	tbz	w26, #0x1f, 0x1bd23c
00000000001bd234	ldr	x0, [sp, #0x10]
00000000001bd238	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bd23c	ldr	x9, [x25, #0x8]
00000000001bd240	cbz	x9, 0x1bd254
00000000001bd244	mov	x8, x9
00000000001bd248	ldr	x9, [x9]
00000000001bd24c	cbnz	x9, 0x1bd244
00000000001bd250	b	0x1bd268
00000000001bd254	ldr	x8, [x25, #0x10]
00000000001bd258	ldr	x9, [x8]
00000000001bd25c	cmp	x9, x25
00000000001bd260	mov	x25, x8
00000000001bd264	b.ne	0x1bd254
00000000001bd268	mov	x25, x8
00000000001bd26c	cmp	x8, x22
00000000001bd270	b.ne	0x1bd108
00000000001bd274	b	0x1bd27c
00000000001bd278	mov	x20, #0x0
00000000001bd27c	ldrsb	w8, [sp, #0x4f]
00000000001bd280	tbnz	w8, #0x1f, 0x1bd29c
00000000001bd284	ldur	q0, [sp, #0x38]
00000000001bd288	str	q0, [sp, #0x10]
00000000001bd28c	ldr	x8, [sp, #0x48]
00000000001bd290	str	x8, [sp, #0x20]
00000000001bd294	ldr	x0, [sp, #0x8]
00000000001bd298	b	0x1bd2ac
00000000001bd29c	ldp	x1, x2, [sp, #0x38]
00000000001bd2a0	add	x0, sp, #0x10
00000000001bd2a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001bd2a8	ldr	x0, [sp, #0x8]
00000000001bd2ac	str	x20, [sp, #0x28]
00000000001bd2b0	add	x1, sp, #0x10
00000000001bd2b4	add	x2, sp, #0x10
00000000001bd2b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP8NicknameEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S9_EEEEENSI_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000001bd2bc	ldrsb	w8, [sp, #0x27]
00000000001bd2c0	tbz	w8, #0x1f, 0x1bd2cc
00000000001bd2c4	ldr	x0, [sp, #0x10]
00000000001bd2c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bd2cc	ldrsb	w8, [sp, #0x4f]
00000000001bd2d0	tbz	w8, #0x1f, 0x1bd2dc
00000000001bd2d4	ldr	x0, [sp, #0x38]
00000000001bd2d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bd2dc	mov	x0, x20
00000000001bd2e0	ldp	x29, x30, [sp, #0xa0]
00000000001bd2e4	ldp	x20, x19, [sp, #0x90]
00000000001bd2e8	ldp	x22, x21, [sp, #0x80]
00000000001bd2ec	ldp	x24, x23, [sp, #0x70]
00000000001bd2f0	ldp	x26, x25, [sp, #0x60]
00000000001bd2f4	ldp	x28, x27, [sp, #0x50]
00000000001bd2f8	add	sp, sp, #0xb0
00000000001bd2fc	ret
00000000001bd300	add	x0, sp, #0x38
00000000001bd304	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000001bd308	brk	#0x1
00000000001bd30c	b	0x1bd320
00000000001bd310	b	0x1bd328
00000000001bd314	b	0x1bd320
00000000001bd318	b	0x1bd328
00000000001bd31c	b	0x1bd320
00000000001bd320	mov	x19, x0
00000000001bd324	b	0x1bd33c
00000000001bd328	mov	x19, x0
00000000001bd32c	ldrsb	w8, [sp, #0x27]
00000000001bd330	tbz	w8, #0x1f, 0x1bd33c
00000000001bd334	ldr	x0, [sp, #0x10]
00000000001bd338	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bd33c	ldrsb	w8, [sp, #0x4f]
00000000001bd340	tbz	w8, #0x1f, 0x1bd34c
00000000001bd344	ldr	x0, [sp, #0x38]
00000000001bd348	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bd34c	mov	x0, x19
00000000001bd350	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::RemoveNickname(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19NicknameServiceBase14RemoveNicknameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
00000000001bd42c	sub	sp, sp, #0xc0
00000000001bd430	stp	x24, x23, [sp, #0x80]
00000000001bd434	stp	x22, x21, [sp, #0x90]
00000000001bd438	stp	x20, x19, [sp, #0xa0]
00000000001bd43c	stp	x29, x30, [sp, #0xb0]
00000000001bd440	add	x29, sp, #0xb0
00000000001bd444	ldrb	w8, [x1, #0x17]
00000000001bd448	sxtb	w9, w8
00000000001bd44c	ldr	x10, [x1, #0x8]
00000000001bd450	cmp	w9, #0x0
00000000001bd454	csel	x8, x10, x8, lt
00000000001bd458	cbz	x8, 0x1bd588
00000000001bd45c	mov	x19, x0
00000000001bd460	add	x0, sp, #0x8
00000000001bd464	mov	x2, #0x0
00000000001bd468	bl	__ZN8NicknameC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK11CDXDocument
00000000001bd46c	str	xzr, [sp]
00000000001bd470	ldr	x22, [x19, #0x18]
00000000001bd474	add	x21, x19, #0x20
00000000001bd478	mov	x8, sp
00000000001bd47c	stur	x8, [x29, #-0x48]
00000000001bd480	cmp	x22, x21
00000000001bd484	b.eq	0x1bd580
00000000001bd488	mov	x23, #0x0
00000000001bd48c	mov	x8, x22
00000000001bd490	ldr	x10, [x8, #0x8]
00000000001bd494	cbz	x10, 0x1bd4a8
00000000001bd498	mov	x9, x10
00000000001bd49c	ldr	x10, [x10]
00000000001bd4a0	cbnz	x10, 0x1bd498
00000000001bd4a4	b	0x1bd4bc
00000000001bd4a8	ldr	x9, [x8, #0x10]
00000000001bd4ac	ldr	x10, [x9]
00000000001bd4b0	cmp	x10, x8
00000000001bd4b4	mov	x8, x9
00000000001bd4b8	b.ne	0x1bd4a8
00000000001bd4bc	add	x23, x23, #0x1
00000000001bd4c0	mov	x8, x9
00000000001bd4c4	cmp	x9, x21
00000000001bd4c8	b.ne	0x1bd490
00000000001bd4cc	lsr	x20, x23, #1
00000000001bd4d0	stur	x22, [x29, #-0x40]
00000000001bd4d4	sub	x0, x29, #0x40
00000000001bd4d8	mov	x1, x20
00000000001bd4dc	bl	__ZNSt3__19__advanceB8ue170006INS_21__tree_const_iteratorIP8NicknamePNS_11__tree_nodeIS3_PvEElEEEEvRT_NS_15iterator_traitsIS9_E15difference_typeENS_26bidirectional_iterator_tagE
00000000001bd4e0	ldur	x8, [x29, #-0x40]
00000000001bd4e4	ldr	x8, [x8, #0x20]
00000000001bd4e8	stur	x8, [x29, #-0x38]
00000000001bd4ec	sub	x0, x29, #0x48
00000000001bd4f0	sub	x1, x29, #0x38
00000000001bd4f4	add	x2, sp, #0x8
00000000001bd4f8	bl	__ZN12_GLOBAL__N_123BinarySearchForNicknameINS_17SearchForNicknameEEclERKS1_S1_
00000000001bd4fc	cbz	w0, 0x1bd538
00000000001bd500	ldur	x8, [x29, #-0x40]
00000000001bd504	ldr	x9, [x8, #0x8]
00000000001bd508	cbz	x9, 0x1bd51c
00000000001bd50c	mov	x22, x9
00000000001bd510	ldr	x9, [x9]
00000000001bd514	cbnz	x9, 0x1bd50c
00000000001bd518	b	0x1bd530
00000000001bd51c	ldr	x22, [x8, #0x10]
00000000001bd520	ldr	x9, [x22]
00000000001bd524	cmp	x9, x8
00000000001bd528	mov	x8, x22
00000000001bd52c	b.ne	0x1bd51c
00000000001bd530	mvn	x8, x20
00000000001bd534	add	x20, x23, x8
00000000001bd538	mov	x23, x20
00000000001bd53c	cbnz	x20, 0x1bd4cc
00000000001bd540	cmp	x22, x21
00000000001bd544	b.eq	0x1bd580
00000000001bd548	add	x8, sp, #0x8
00000000001bd54c	stur	x8, [x29, #-0x38]
00000000001bd550	ldr	x2, [x22, #0x20]
00000000001bd554	sub	x0, x29, #0x48
00000000001bd558	sub	x1, x29, #0x38
00000000001bd55c	bl	__ZN12_GLOBAL__N_123BinarySearchForNicknameINS_17SearchForNicknameEEclERKS1_S1_
00000000001bd560	tbnz	w0, #0x0, 0x1bd580
00000000001bd564	adrp	x8, 1299 ; 0x6d0000
00000000001bd568	ldr	x1, [x8, #0x998]
00000000001bd56c	cbz	x1, 0x1bd580
00000000001bd570	ldr	x8, [x19]
00000000001bd574	ldr	x8, [x8, #0x50]
00000000001bd578	mov	x0, x19
00000000001bd57c	blr	x8
00000000001bd580	add	x0, sp, #0x8
00000000001bd584	bl	__ZN8NicknameD2Ev
00000000001bd588	ldp	x29, x30, [sp, #0xb0]
00000000001bd58c	ldp	x20, x19, [sp, #0xa0]
00000000001bd590	ldp	x22, x21, [sp, #0x90]
00000000001bd594	ldp	x24, x23, [sp, #0x80]
00000000001bd598	add	sp, sp, #0xc0
00000000001bd59c	ret
00000000001bd5a0	b	0x1bd5a8
00000000001bd5a4	b	0x1bd5a8
00000000001bd5a8	mov	x19, x0
00000000001bd5ac	add	x0, sp, #0x8
00000000001bd5b0	bl	__ZN8NicknameD2Ev
00000000001bd5b4	mov	x0, x19
00000000001bd5b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::GetNickname(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK19NicknameServiceBase11GetNicknameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000001bcea0	sub	sp, sp, #0xb0
00000000001bcea4	stp	x22, x21, [sp, #0x80]
00000000001bcea8	stp	x20, x19, [sp, #0x90]
00000000001bceac	stp	x29, x30, [sp, #0xa0]
00000000001bceb0	add	x29, sp, #0xa0
00000000001bceb4	ldrb	w8, [x1, #0x17]
00000000001bceb8	sxtb	w9, w8
00000000001bcebc	ldr	x10, [x1, #0x8]
00000000001bcec0	cmp	w9, #0x0
00000000001bcec4	csel	x8, x10, x8, lt
00000000001bcec8	cbz	x8, 0x1bcff4
00000000001bcecc	mov	x19, x0
00000000001bced0	add	x0, sp, #0x8
00000000001bced4	mov	x2, #0x0
00000000001bced8	bl	__ZN8NicknameC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK11CDXDocument
00000000001bcedc	str	xzr, [sp]
00000000001bcee0	ldr	x21, [x19, #0x18]
00000000001bcee4	add	x20, x19, #0x20
00000000001bcee8	mov	x8, sp
00000000001bceec	stur	x8, [x29, #-0x38]
00000000001bcef0	cmp	x21, x20
00000000001bcef4	b.eq	0x1bcfe4
00000000001bcef8	mov	x22, #0x0
00000000001bcefc	mov	x8, x21
00000000001bcf00	ldr	x10, [x8, #0x8]
00000000001bcf04	cbz	x10, 0x1bcf18
00000000001bcf08	mov	x9, x10
00000000001bcf0c	ldr	x10, [x10]
00000000001bcf10	cbnz	x10, 0x1bcf08
00000000001bcf14	b	0x1bcf2c
00000000001bcf18	ldr	x9, [x8, #0x10]
00000000001bcf1c	ldr	x10, [x9]
00000000001bcf20	cmp	x10, x8
00000000001bcf24	mov	x8, x9
00000000001bcf28	b.ne	0x1bcf18
00000000001bcf2c	add	x22, x22, #0x1
00000000001bcf30	mov	x8, x9
00000000001bcf34	cmp	x9, x20
00000000001bcf38	b.ne	0x1bcf00
00000000001bcf3c	lsr	x19, x22, #1
00000000001bcf40	stur	x21, [x29, #-0x30]
00000000001bcf44	sub	x0, x29, #0x30
00000000001bcf48	mov	x1, x19
00000000001bcf4c	bl	__ZNSt3__19__advanceB8ue170006INS_21__tree_const_iteratorIP8NicknamePNS_11__tree_nodeIS3_PvEElEEEEvRT_NS_15iterator_traitsIS9_E15difference_typeENS_26bidirectional_iterator_tagE
00000000001bcf50	ldur	x8, [x29, #-0x30]
00000000001bcf54	ldr	x8, [x8, #0x20]
00000000001bcf58	stur	x8, [x29, #-0x28]
00000000001bcf5c	sub	x0, x29, #0x38
00000000001bcf60	sub	x1, x29, #0x28
00000000001bcf64	add	x2, sp, #0x8
00000000001bcf68	bl	__ZN12_GLOBAL__N_123BinarySearchForNicknameINS_17SearchForNicknameEEclERKS1_S1_
00000000001bcf6c	cbz	w0, 0x1bcfa8
00000000001bcf70	ldur	x8, [x29, #-0x30]
00000000001bcf74	ldr	x9, [x8, #0x8]
00000000001bcf78	cbz	x9, 0x1bcf8c
00000000001bcf7c	mov	x21, x9
00000000001bcf80	ldr	x9, [x9]
00000000001bcf84	cbnz	x9, 0x1bcf7c
00000000001bcf88	b	0x1bcfa0
00000000001bcf8c	ldr	x21, [x8, #0x10]
00000000001bcf90	ldr	x9, [x21]
00000000001bcf94	cmp	x9, x8
00000000001bcf98	mov	x8, x21
00000000001bcf9c	b.ne	0x1bcf8c
00000000001bcfa0	mvn	x8, x19
00000000001bcfa4	add	x19, x22, x8
00000000001bcfa8	mov	x22, x19
00000000001bcfac	cbnz	x19, 0x1bcf3c
00000000001bcfb0	cmp	x21, x20
00000000001bcfb4	b.eq	0x1bcfe4
00000000001bcfb8	add	x8, sp, #0x8
00000000001bcfbc	stur	x8, [x29, #-0x28]
00000000001bcfc0	ldr	x2, [x21, #0x20]
00000000001bcfc4	sub	x0, x29, #0x38
00000000001bcfc8	sub	x1, x29, #0x28
00000000001bcfcc	bl	__ZN12_GLOBAL__N_123BinarySearchForNicknameINS_17SearchForNicknameEEclERKS1_S1_
00000000001bcfd0	adrp	x8, 1300 ; 0x6d0000
00000000001bcfd4	ldr	x8, [x8, #0x998]
00000000001bcfd8	cmp	w0, #0x0
00000000001bcfdc	csel	x19, xzr, x8, ne
00000000001bcfe0	b	0x1bcfe8
00000000001bcfe4	mov	x19, #0x0
00000000001bcfe8	add	x0, sp, #0x8
00000000001bcfec	bl	__ZN8NicknameD2Ev
00000000001bcff0	b	0x1bcff8
00000000001bcff4	mov	x19, #0x0
00000000001bcff8	mov	x0, x19
00000000001bcffc	ldp	x29, x30, [sp, #0xa0]
00000000001bd000	ldp	x20, x19, [sp, #0x90]
00000000001bd004	ldp	x22, x21, [sp, #0x80]
00000000001bd008	add	sp, sp, #0xb0
00000000001bd00c	ret
00000000001bd010	b	0x1bd014
00000000001bd014	mov	x19, x0
00000000001bd018	add	x0, sp, #0x8
00000000001bd01c	bl	__ZN8NicknameD2Ev
00000000001bd020	mov	x0, x19
00000000001bd024	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::IsNicknameValid(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK19NicknameServiceBase15IsNicknameValidERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
00000000001bd72c	sub	sp, sp, #0x50
00000000001bd730	stp	x22, x21, [sp, #0x20]
00000000001bd734	stp	x20, x19, [sp, #0x30]
00000000001bd738	stp	x29, x30, [sp, #0x40]
00000000001bd73c	add	x29, sp, #0x40
00000000001bd740	mov	x19, x1
00000000001bd744	ldrb	w8, [x1, #0x17]
00000000001bd748	sxtb	w9, w8
00000000001bd74c	ldr	x10, [x1, #0x8]
00000000001bd750	cmp	w9, #0x0
00000000001bd754	csel	x20, x10, x8, lt
00000000001bd758	adrp	x1, 1120 ; 0x61d000
00000000001bd75c	add	x1, x1, #0x843 ; literal pool for: "\\/:?\"<>|`%*"
00000000001bd760	add	x21, sp, #0x8
00000000001bd764	add	x0, sp, #0x8
00000000001bd768	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001bd76c	ldrb	w9, [x19, #0x17]
00000000001bd770	sxtb	w8, w9
00000000001bd774	ldp	x10, x11, [x19]
00000000001bd778	cmp	w8, #0x0
00000000001bd77c	csel	x8, x10, x19, lt
00000000001bd780	csel	x11, x11, x9, lt
00000000001bd784	ldrb	w10, [sp, #0x1f]
00000000001bd788	sxtb	w9, w10
00000000001bd78c	ldp	x12, x13, [sp, #0x8]
00000000001bd790	cmp	w9, #0x0
00000000001bd794	csel	x9, x12, x21, lt
00000000001bd798	csel	x10, x13, x10, lt
00000000001bd79c	cmp	x11, #0x0
00000000001bd7a0	ccmp	x10, #0x0, #0x4, ne
00000000001bd7a4	b.ne	0x1bd7cc
00000000001bd7a8	sub	x20, x20, #0x1
00000000001bd7ac	ldrsb	w0, [x8, x20]
00000000001bd7b0	tbnz	w0, #0x1f, 0x1bd820
00000000001bd7b4	adrp	x8, 1211 ; 0x678000
00000000001bd7b8	ldr	x8, [x8, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
00000000001bd7bc	add	x8, x8, w0, uxtw #2
00000000001bd7c0	ldr	w8, [x8, #0x3c]
00000000001bd7c4	and	w0, w8, #0x4000
00000000001bd7c8	b	0x1bd828
00000000001bd7cc	add	x12, x8, x11
00000000001bd7d0	mov	x11, x8
00000000001bd7d4	ldrb	w13, [x11]
00000000001bd7d8	mov	x14, x10
00000000001bd7dc	mov	x15, x9
00000000001bd7e0	ldrb	w16, [x15]
00000000001bd7e4	cmp	w13, w16
00000000001bd7e8	b.eq	0x1bd808
00000000001bd7ec	add	x15, x15, #0x1
00000000001bd7f0	subs	x14, x14, #0x1
00000000001bd7f4	b.ne	0x1bd7e0
00000000001bd7f8	add	x11, x11, #0x1
00000000001bd7fc	cmp	x11, x12
00000000001bd800	b.ne	0x1bd7d4
00000000001bd804	b	0x1bd7a8
00000000001bd808	cmp	x11, x12
00000000001bd80c	b.eq	0x1bd7a8
00000000001bd810	sub	x9, x11, x8
00000000001bd814	cmn	x9, #0x1
00000000001bd818	b.ne	0x1bd82c
00000000001bd81c	b	0x1bd7a8
00000000001bd820	mov	w1, #0x4000
00000000001bd824	bl	0x575a88 ; symbol stub for: ___maskrune
00000000001bd828	cbz	w0, 0x1bd834
00000000001bd82c	mov	w19, #0x0
00000000001bd830	b	0x1bd850
00000000001bd834	ldrsb	w8, [x19, #0x17]
00000000001bd838	ldr	x9, [x19]
00000000001bd83c	cmp	w8, #0x0
00000000001bd840	csel	x8, x9, x19, lt
00000000001bd844	ldrb	w8, [x8, x20]
00000000001bd848	cmp	w8, #0x2e
00000000001bd84c	cset	w19, ne
00000000001bd850	ldrsb	w8, [sp, #0x1f]
00000000001bd854	tbz	w8, #0x1f, 0x1bd860
00000000001bd858	ldr	x0, [sp, #0x8]
00000000001bd85c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bd860	mov	x0, x19
00000000001bd864	ldp	x29, x30, [sp, #0x40]
00000000001bd868	ldp	x20, x19, [sp, #0x30]
00000000001bd86c	ldp	x22, x21, [sp, #0x20]
00000000001bd870	add	sp, sp, #0x50
00000000001bd874	ret
00000000001bd878	mov	x19, x0
00000000001bd87c	ldrsb	w8, [sp, #0x1f]
00000000001bd880	tbz	w8, #0x1f, 0x1bd88c
00000000001bd884	ldr	x0, [sp, #0x8]
00000000001bd888	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bd88c	mov	x0, x19
00000000001bd890	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::NicknameServiceBase()`

- **符号原名**：`__ZN19NicknameServiceBaseC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
00000000001bcb3c	sub	sp, sp, #0x50
00000000001bcb40	stp	x24, x23, [sp, #0x10]
00000000001bcb44	stp	x22, x21, [sp, #0x20]
00000000001bcb48	stp	x20, x19, [sp, #0x30]
00000000001bcb4c	stp	x29, x30, [sp, #0x40]
00000000001bcb50	add	x29, sp, #0x40
00000000001bcb54	mov	x19, x0
00000000001bcb58	adrp	x8, 1231 ; 0x68b000
00000000001bcb5c	add	x8, x8, #0x7e0
00000000001bcb60	str	x8, [x0]
00000000001bcb64	mov	x20, x0
00000000001bcb68	str	xzr, [x20, #0x8]!
00000000001bcb6c	mov	x23, x0
00000000001bcb70	str	xzr, [x23, #0x20]!
00000000001bcb74	str	xzr, [x0, #0x10]
00000000001bcb78	mov	x21, x0
00000000001bcb7c	str	x23, [x21, #0x18]!
00000000001bcb80	str	xzr, [x0, #0x28]
00000000001bcb84	mov	x8, x0
00000000001bcb88	str	xzr, [x8, #0x38]!
00000000001bcb8c	mov	x22, x0
00000000001bcb90	str	x8, [x22, #0x30]!
00000000001bcb94	str	xzr, [x0, #0x40]
00000000001bcb98	mov	w0, #0x20
00000000001bcb9c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001bcba0	adrp	x8, 1231 ; 0x68b000
00000000001bcba4	add	x8, x8, #0x8b8
00000000001bcba8	stp	xzr, xzr, [x0, #0x8]
00000000001bcbac	add	x8, x8, #0x10
00000000001bcbb0	str	x8, [x0]
00000000001bcbb4	adrp	x8, 1242 ; 0x696000
00000000001bcbb8	add	x8, x8, #0x7c8
00000000001bcbbc	add	x8, x8, #0x10
00000000001bcbc0	mov	x9, x0
00000000001bcbc4	str	x8, [x9, #0x18]!
00000000001bcbc8	stp	x9, x0, [sp]
00000000001bcbcc	mov	x1, sp
00000000001bcbd0	mov	x0, x20
00000000001bcbd4	bl	__ZNSt3__110shared_ptrIN19NicknameServiceBase27NicknamePersistenceDelegateEEaSB8ue170006I37NicknamePersistenceDelegateFileSystemvEERS3_ONS0_IT_EE
00000000001bcbd8	ldr	x20, [sp, #0x8]
00000000001bcbdc	cbz	x20, 0x1bcc08
00000000001bcbe0	add	x8, x20, #0x8
00000000001bcbe4	mov	x9, #-0x1
00000000001bcbe8	ldaddal	x9, x8, [x8]
00000000001bcbec	cbnz	x8, 0x1bcc08
00000000001bcbf0	ldr	x8, [x20]
00000000001bcbf4	ldr	x8, [x8, #0x10]
00000000001bcbf8	mov	x0, x20
00000000001bcbfc	blr	x8
00000000001bcc00	mov	x0, x20
00000000001bcc04	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001bcc08	mov	x0, x19
00000000001bcc0c	ldp	x29, x30, [sp, #0x40]
00000000001bcc10	ldp	x20, x19, [sp, #0x30]
00000000001bcc14	ldp	x22, x21, [sp, #0x20]
00000000001bcc18	ldp	x24, x23, [sp, #0x10]
00000000001bcc1c	add	sp, sp, #0x50
00000000001bcc20	ret
00000000001bcc24	mov	x19, x0
00000000001bcc28	mov	x0, x22
00000000001bcc2c	mov	x1, #0x0
00000000001bcc30	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP8NicknameEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000001bcc34	ldr	x1, [x23]
00000000001bcc38	mov	x0, x21
00000000001bcc3c	bl	__ZNSt3__16__treeIP8NicknameNS1_18NicknameComparatorENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001bcc40	mov	x0, x20
00000000001bcc44	bl	__ZNSt3__110shared_ptrIN19NicknameServiceBase27NicknamePersistenceDelegateEED2B8ue170006Ev
00000000001bcc48	mov	x0, x19
00000000001bcc4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::IsNicknameDefined(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK19NicknameServiceBase17IsNicknameDefinedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
00000000001bd600	sub	sp, sp, #0xb0
00000000001bd604	stp	x22, x21, [sp, #0x80]
00000000001bd608	stp	x20, x19, [sp, #0x90]
00000000001bd60c	stp	x29, x30, [sp, #0xa0]
00000000001bd610	add	x29, sp, #0xa0
00000000001bd614	mov	x19, x1
00000000001bd618	mov	x20, x0
00000000001bd61c	ldrb	w8, [x1, #0x17]
00000000001bd620	sxtb	w9, w8
00000000001bd624	ldr	x10, [x1, #0x8]
00000000001bd628	cmp	w9, #0x0
00000000001bd62c	csel	x8, x10, x8, lt
00000000001bd630	cbz	x8, 0x1bd6ac
00000000001bd634	add	x22, sp, #0x10
00000000001bd638	add	x0, sp, #0x10
00000000001bd63c	mov	x1, x19
00000000001bd640	mov	x2, #0x0
00000000001bd644	bl	__ZN8NicknameC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK11CDXDocument
00000000001bd648	ldr	x0, [x20, #0x18]
00000000001bd64c	add	x21, x20, #0x20
00000000001bd650	str	x22, [sp, #0x8]
00000000001bd654	adrp	x8, 0 ; 0x1bd000
00000000001bd658	add	x8, x8, #0x70c
00000000001bd65c	stur	x8, [x29, #-0x30]
00000000001bd660	add	x2, sp, #0x8
00000000001bd664	sub	x3, x29, #0x30
00000000001bd668	sub	x4, x29, #0x28
00000000001bd66c	mov	x1, x21
00000000001bd670	bl	__ZNSt3__113__lower_boundB8ue170006INS_17_ClassicAlgPolicyENS_21__tree_const_iteratorIP8NicknamePNS_11__tree_nodeIS4_PvEElEES9_S4_NS_10__identityEPFbPKS3_SC_EEET0_SF_T1_RKT2_RT4_RT3_
00000000001bd674	cmp	x21, x0
00000000001bd678	b.eq	0x1bd6a4
00000000001bd67c	ldur	x9, [x29, #-0x30]
00000000001bd680	ldr	x8, [sp, #0x8]
00000000001bd684	ldr	x1, [x0, #0x20]
00000000001bd688	mov	x0, x8
00000000001bd68c	blr	x9
00000000001bd690	mov	x21, x0
00000000001bd694	add	x0, sp, #0x10
00000000001bd698	bl	__ZN8NicknameD2Ev
00000000001bd69c	cbnz	w21, 0x1bd6ac
00000000001bd6a0	b	0x1bd6e0
00000000001bd6a4	add	x0, sp, #0x10
00000000001bd6a8	bl	__ZN8NicknameD2Ev
00000000001bd6ac	ldr	x8, [x20]
00000000001bd6b0	ldr	x8, [x8, #0x30]
00000000001bd6b4	mov	x0, x20
00000000001bd6b8	mov	x1, x19
00000000001bd6bc	blr	x8
00000000001bd6c0	mov	x8, x0
00000000001bd6c4	cmp	x0, #0x0
00000000001bd6c8	cset	w0, ne
00000000001bd6cc	cbz	x8, 0x1bd6e4
00000000001bd6d0	ldr	x9, [x8]
00000000001bd6d4	ldr	x9, [x9, #0x8]
00000000001bd6d8	mov	x0, x8
00000000001bd6dc	blr	x9
00000000001bd6e0	mov	w0, #0x1
00000000001bd6e4	ldp	x29, x30, [sp, #0xa0]
00000000001bd6e8	ldp	x20, x19, [sp, #0x90]
00000000001bd6ec	ldp	x22, x21, [sp, #0x80]
00000000001bd6f0	add	sp, sp, #0xb0
00000000001bd6f4	ret
00000000001bd6f8	mov	x19, x0
00000000001bd6fc	add	x0, sp, #0x10
00000000001bd700	bl	__ZN8NicknameD2Ev
00000000001bd704	mov	x0, x19
00000000001bd708	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::SaveNicknameToFolder(Nickname*)`

- **符号原名**：`__ZN19NicknameServiceBase20SaveNicknameToFolderEP8Nickname`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
00000000001bd940	sub	sp, sp, #0x30
00000000001bd944	stp	x20, x19, [sp, #0x10]
00000000001bd948	stp	x29, x30, [sp, #0x20]
00000000001bd94c	add	x29, sp, #0x20
00000000001bd950	mov	x8, x0
00000000001bd954	ldr	x0, [x0, #0x8]
00000000001bd958	ldr	x8, [x8, #0x10]
00000000001bd95c	stp	x0, x8, [sp]
00000000001bd960	cbz	x8, 0x1bd970
00000000001bd964	add	x8, x8, #0x8
00000000001bd968	mov	w9, #0x1
00000000001bd96c	ldadd	x9, x8, [x8]
00000000001bd970	ldr	x8, [x0]
00000000001bd974	ldr	x8, [x8, #0x28]
00000000001bd978	blr	x8
00000000001bd97c	ldr	x19, [sp, #0x8]
00000000001bd980	cbz	x19, 0x1bd9ac
00000000001bd984	add	x8, x19, #0x8
00000000001bd988	mov	x9, #-0x1
00000000001bd98c	ldaddal	x9, x8, [x8]
00000000001bd990	cbnz	x8, 0x1bd9ac
00000000001bd994	ldr	x8, [x19]
00000000001bd998	ldr	x8, [x8, #0x10]
00000000001bd99c	mov	x0, x19
00000000001bd9a0	blr	x8
00000000001bd9a4	mov	x0, x19
00000000001bd9a8	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001bd9ac	mov	w19, #0x0
00000000001bd9b0	sxth	w0, w19
00000000001bd9b4	ldp	x29, x30, [sp, #0x20]
00000000001bd9b8	ldp	x20, x19, [sp, #0x10]
00000000001bd9bc	add	sp, sp, #0x30
00000000001bd9c0	ret
00000000001bd9c4	mov	x20, x1
00000000001bd9c8	mov	x19, x0
00000000001bd9cc	mov	x0, sp
00000000001bd9d0	bl	__ZNSt3__110shared_ptrIN19NicknameServiceBase27NicknamePersistenceDelegateEED2B8ue170006Ev
00000000001bd9d4	mov	x0, x19
00000000001bd9d8	cmp	w20, #0x1
00000000001bd9dc	b.ne	0x1bd9f0
00000000001bd9e0	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000001bd9e4	ldrh	w19, [x0]
00000000001bd9e8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000001bd9ec	b	0x1bd9b0
00000000001bd9f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::DeleteNicknameByName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19NicknameServiceBase20DeleteNicknameByNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000001bd894	sub	sp, sp, #0x30
00000000001bd898	stp	x20, x19, [sp, #0x10]
00000000001bd89c	stp	x29, x30, [sp, #0x20]
00000000001bd8a0	add	x29, sp, #0x20
00000000001bd8a4	mov	x19, x1
00000000001bd8a8	mov	x20, x0
00000000001bd8ac	ldr	x8, [x0]
00000000001bd8b0	ldr	x8, [x8, #0x58]
00000000001bd8b4	blr	x8
00000000001bd8b8	ldp	x0, x8, [x20, #0x8]
00000000001bd8bc	stp	x0, x8, [sp]
00000000001bd8c0	cbz	x8, 0x1bd8d0
00000000001bd8c4	add	x8, x8, #0x8
00000000001bd8c8	mov	w9, #0x1
00000000001bd8cc	ldadd	x9, x8, [x8]
00000000001bd8d0	ldr	x8, [x0]
00000000001bd8d4	ldr	x8, [x8, #0x30]
00000000001bd8d8	mov	x1, x19
00000000001bd8dc	blr	x8
00000000001bd8e0	ldr	x19, [sp, #0x8]
00000000001bd8e4	cbz	x19, 0x1bd8f8
00000000001bd8e8	add	x8, x19, #0x8
00000000001bd8ec	mov	x9, #-0x1
00000000001bd8f0	ldaddal	x9, x8, [x8]
00000000001bd8f4	cbz	x8, 0x1bd908
00000000001bd8f8	ldp	x29, x30, [sp, #0x20]
00000000001bd8fc	ldp	x20, x19, [sp, #0x10]
00000000001bd900	add	sp, sp, #0x30
00000000001bd904	ret
00000000001bd908	ldr	x8, [x19]
00000000001bd90c	ldr	x8, [x8, #0x10]
00000000001bd910	mov	x0, x19
00000000001bd914	blr	x8
00000000001bd918	mov	x0, x19
00000000001bd91c	ldp	x29, x30, [sp, #0x20]
00000000001bd920	ldp	x20, x19, [sp, #0x10]
00000000001bd924	add	sp, sp, #0x30
00000000001bd928	b	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001bd92c	mov	x19, x0
00000000001bd930	mov	x0, sp
00000000001bd934	bl	__ZNSt3__110shared_ptrIN19NicknameServiceBase27NicknamePersistenceDelegateEED2B8ue170006Ev
00000000001bd938	mov	x0, x19
00000000001bd93c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::Load()`

- **符号原名**：`__ZN19NicknameServiceBase4LoadEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000001bcd40	sub	sp, sp, #0x30
00000000001bcd44	stp	x20, x19, [sp, #0x10]
00000000001bcd48	stp	x29, x30, [sp, #0x20]
00000000001bcd4c	add	x29, sp, #0x20
00000000001bcd50	mov	x1, x0
00000000001bcd54	ldr	x0, [x0, #0x8]
00000000001bcd58	ldr	x8, [x1, #0x10]
00000000001bcd5c	stp	x0, x8, [sp]
00000000001bcd60	cbz	x8, 0x1bcd70
00000000001bcd64	add	x8, x8, #0x8
00000000001bcd68	mov	w9, #0x1
00000000001bcd6c	ldadd	x9, x8, [x8]
00000000001bcd70	ldr	x8, [x0]
00000000001bcd74	ldr	x8, [x8, #0x10]
00000000001bcd78	blr	x8
00000000001bcd7c	ldr	x19, [sp, #0x8]
00000000001bcd80	cbz	x19, 0x1bcd94
00000000001bcd84	add	x8, x19, #0x8
00000000001bcd88	mov	x9, #-0x1
00000000001bcd8c	ldaddal	x9, x8, [x8]
00000000001bcd90	cbz	x8, 0x1bcda4
00000000001bcd94	ldp	x29, x30, [sp, #0x20]
00000000001bcd98	ldp	x20, x19, [sp, #0x10]
00000000001bcd9c	add	sp, sp, #0x30
00000000001bcda0	ret
00000000001bcda4	ldr	x8, [x19]
00000000001bcda8	ldr	x8, [x8, #0x10]
00000000001bcdac	mov	x0, x19
00000000001bcdb0	blr	x8
00000000001bcdb4	mov	x0, x19
00000000001bcdb8	ldp	x29, x30, [sp, #0x20]
00000000001bcdbc	ldp	x20, x19, [sp, #0x10]
00000000001bcdc0	add	sp, sp, #0x30
00000000001bcdc4	b	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001bcdc8	mov	x19, x0
00000000001bcdcc	mov	x0, sp
00000000001bcdd0	bl	__ZNSt3__110shared_ptrIN19NicknameServiceBase27NicknamePersistenceDelegateEED2B8ue170006Ev
00000000001bcdd4	mov	x0, x19
00000000001bcdd8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::LoadNicknameContent(Nickname&)`

- **符号原名**：`__ZN19NicknameServiceBase19LoadNicknameContentER8Nickname`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000001bcdf8	sub	sp, sp, #0x30
00000000001bcdfc	stp	x20, x19, [sp, #0x10]
00000000001bce00	stp	x29, x30, [sp, #0x20]
00000000001bce04	add	x29, sp, #0x20
00000000001bce08	mov	x8, x0
00000000001bce0c	ldr	x0, [x0, #0x8]
00000000001bce10	ldr	x8, [x8, #0x10]
00000000001bce14	stp	x0, x8, [sp]
00000000001bce18	cbz	x8, 0x1bce28
00000000001bce1c	add	x8, x8, #0x8
00000000001bce20	mov	w9, #0x1
00000000001bce24	ldadd	x9, x8, [x8]
00000000001bce28	ldr	x8, [x0]
00000000001bce2c	ldr	x8, [x8, #0x18]
00000000001bce30	blr	x8
00000000001bce34	ldr	x19, [sp, #0x8]
00000000001bce38	cbz	x19, 0x1bce4c
00000000001bce3c	add	x8, x19, #0x8
00000000001bce40	mov	x9, #-0x1
00000000001bce44	ldaddal	x9, x8, [x8]
00000000001bce48	cbz	x8, 0x1bce5c
00000000001bce4c	ldp	x29, x30, [sp, #0x20]
00000000001bce50	ldp	x20, x19, [sp, #0x10]
00000000001bce54	add	sp, sp, #0x30
00000000001bce58	ret
00000000001bce5c	ldr	x8, [x19]
00000000001bce60	ldr	x8, [x8, #0x10]
00000000001bce64	mov	x0, x19
00000000001bce68	blr	x8
00000000001bce6c	mov	x0, x19
00000000001bce70	ldp	x29, x30, [sp, #0x20]
00000000001bce74	ldp	x20, x19, [sp, #0x10]
00000000001bce78	add	sp, sp, #0x30
00000000001bce7c	b	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001bce80	mov	x19, x0
00000000001bce84	mov	x0, sp
00000000001bce88	bl	__ZNSt3__110shared_ptrIN19NicknameServiceBase27NicknamePersistenceDelegateEED2B8ue170006Ev
00000000001bce8c	mov	x0, x19
00000000001bce90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::SaveNicknamesToFolder()`

- **符号原名**：`__ZN19NicknameServiceBase21SaveNicknamesToFolderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000001bd9f4	sub	sp, sp, #0x30
00000000001bd9f8	stp	x20, x19, [sp, #0x10]
00000000001bd9fc	stp	x29, x30, [sp, #0x20]
00000000001bda00	add	x29, sp, #0x20
00000000001bda04	mov	x1, x0
00000000001bda08	ldr	x0, [x0, #0x8]
00000000001bda0c	ldr	x8, [x1, #0x10]
00000000001bda10	stp	x0, x8, [sp]
00000000001bda14	cbz	x8, 0x1bda24
00000000001bda18	add	x8, x8, #0x8
00000000001bda1c	mov	w9, #0x1
00000000001bda20	ldadd	x9, x8, [x8]
00000000001bda24	ldr	x8, [x0]
00000000001bda28	ldr	x8, [x8, #0x20]
00000000001bda2c	blr	x8
00000000001bda30	ldr	x19, [sp, #0x8]
00000000001bda34	cbz	x19, 0x1bda48
00000000001bda38	add	x8, x19, #0x8
00000000001bda3c	mov	x9, #-0x1
00000000001bda40	ldaddal	x9, x8, [x8]
00000000001bda44	cbz	x8, 0x1bda58
00000000001bda48	ldp	x29, x30, [sp, #0x20]
00000000001bda4c	ldp	x20, x19, [sp, #0x10]
00000000001bda50	add	sp, sp, #0x30
00000000001bda54	ret
00000000001bda58	ldr	x8, [x19]
00000000001bda5c	ldr	x8, [x8, #0x10]
00000000001bda60	mov	x0, x19
00000000001bda64	blr	x8
00000000001bda68	mov	x0, x19
00000000001bda6c	ldp	x29, x30, [sp, #0x20]
00000000001bda70	ldp	x20, x19, [sp, #0x10]
00000000001bda74	add	sp, sp, #0x30
00000000001bda78	b	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001bda7c	mov	x19, x0
00000000001bda80	mov	x0, sp
00000000001bda84	bl	__ZNSt3__110shared_ptrIN19NicknameServiceBase27NicknamePersistenceDelegateEED2B8ue170006Ev
00000000001bda88	mov	x0, x19
00000000001bda8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknameServiceBase::~NicknameServiceBase()`

- **符号原名**：`__ZN19NicknameServiceBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000001bccb0	stp	x20, x19, [sp, #-0x20]!
00000000001bccb4	stp	x29, x30, [sp, #0x10]
00000000001bccb8	add	x29, sp, #0x10
00000000001bccbc	mov	x19, x0
00000000001bccc0	adrp	x8, 1231 ; 0x68b000
00000000001bccc4	add	x8, x8, #0x7e0
00000000001bccc8	str	x8, [x0]
00000000001bcccc	ldr	x8, [x0, #0x28]
00000000001bccd0	cbz	x8, 0x1bccf4
00000000001bccd4	ldr	x8, [x19, #0x18]
00000000001bccd8	ldr	x1, [x8, #0x20]
00000000001bccdc	ldr	x8, [x19]
00000000001bcce0	ldr	x8, [x8, #0x50]
00000000001bcce4	mov	x0, x19
00000000001bcce8	blr	x8
00000000001bccec	ldr	x8, [x19, #0x28]
00000000001bccf0	cbnz	x8, 0x1bccd4
00000000001bccf4	add	x0, x19, #0x30
00000000001bccf8	ldr	x1, [x19, #0x38]
00000000001bccfc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP8NicknameEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000001bcd00	add	x0, x19, #0x18
00000000001bcd04	ldr	x1, [x19, #0x20]
00000000001bcd08	bl	__ZNSt3__16__treeIP8NicknameNS1_18NicknameComparatorENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001bcd0c	add	x0, x19, #0x8
00000000001bcd10	bl	__ZNSt3__110shared_ptrIN19NicknameServiceBase27NicknamePersistenceDelegateEED2B8ue170006Ev
00000000001bcd14	mov	x0, x19
00000000001bcd18	ldp	x29, x30, [sp, #0x10]
00000000001bcd1c	ldp	x20, x19, [sp], #0x20
00000000001bcd20	ret
00000000001bcd24	bl	___clang_call_terminate
```

### `NicknameServiceBase::AddNickname(Nickname*)`

- **符号原名**：`__ZN19NicknameServiceBase11AddNicknameEP8Nickname`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000001bd354	sub	sp, sp, #0x30
00000000001bd358	stp	x20, x19, [sp, #0x10]
00000000001bd35c	stp	x29, x30, [sp, #0x20]
00000000001bd360	add	x29, sp, #0x20
00000000001bd364	mov	x19, x0
00000000001bd368	str	x1, [sp, #0x8]
00000000001bd36c	add	x20, x1, #0x8
00000000001bd370	ldr	x8, [x0]
00000000001bd374	ldr	x8, [x8, #0x60]
00000000001bd378	mov	x1, x20
00000000001bd37c	blr	x8
00000000001bd380	cbz	w0, 0x1bd398
00000000001bd384	ldr	x8, [x19]
00000000001bd388	ldr	x8, [x8, #0x58]
00000000001bd38c	mov	x0, x19
00000000001bd390	mov	x1, x20
00000000001bd394	blr	x8
00000000001bd398	add	x0, x19, #0x18
00000000001bd39c	add	x1, sp, #0x8
00000000001bd3a0	add	x2, sp, #0x8
00000000001bd3a4	bl	__ZNSt3__16__treeIP8NicknameNS1_18NicknameComparatorENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001bd3a8	ldr	x1, [x19, #0x38]!
00000000001bd3ac	sub	x0, x19, #0x8
00000000001bd3b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP8NicknameEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000001bd3b4	stp	x19, xzr, [x19, #-0x8]
00000000001bd3b8	str	xzr, [x19, #0x8]
00000000001bd3bc	ldp	x29, x30, [sp, #0x20]
00000000001bd3c0	ldp	x20, x19, [sp, #0x10]
00000000001bd3c4	add	sp, sp, #0x30
00000000001bd3c8	ret
```

### `NicknameServiceBase::RemoveNickname(Nickname*)`

- **符号原名**：`__ZN19NicknameServiceBase14RemoveNicknameEP8Nickname`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000001bd3cc	sub	sp, sp, #0x30
00000000001bd3d0	stp	x20, x19, [sp, #0x10]
00000000001bd3d4	stp	x29, x30, [sp, #0x20]
00000000001bd3d8	add	x29, sp, #0x20
00000000001bd3dc	str	x1, [sp, #0x8]
00000000001bd3e0	cbz	x1, 0x1bd41c
00000000001bd3e4	mov	x19, x0
00000000001bd3e8	add	x0, x0, #0x18
00000000001bd3ec	add	x1, sp, #0x8
00000000001bd3f0	bl	__ZNSt3__16__treeIP8NicknameNS1_18NicknameComparatorENS_9allocatorIS2_EEE14__erase_uniqueIS2_EEmRKT_
00000000001bd3f4	ldr	x1, [x19, #0x38]!
00000000001bd3f8	sub	x0, x19, #0x8
00000000001bd3fc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP8NicknameEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000001bd400	stp	x19, xzr, [x19, #-0x8]
00000000001bd404	str	xzr, [x19, #0x8]
00000000001bd408	ldr	x0, [sp, #0x8]
00000000001bd40c	cbz	x0, 0x1bd41c
00000000001bd410	ldr	x8, [x0]
00000000001bd414	ldr	x8, [x8, #0x8]
00000000001bd418	blr	x8
00000000001bd41c	ldp	x29, x30, [sp, #0x20]
00000000001bd420	ldp	x20, x19, [sp, #0x10]
00000000001bd424	add	sp, sp, #0x30
00000000001bd428	ret
```

### `NicknameServiceBase::ClearNicknames()`

- **符号原名**：`__ZN19NicknameServiceBase14ClearNicknamesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001bd5bc	stp	x20, x19, [sp, #-0x20]!
00000000001bd5c0	stp	x29, x30, [sp, #0x10]
00000000001bd5c4	add	x29, sp, #0x10
00000000001bd5c8	ldr	x8, [x0, #0x28]
00000000001bd5cc	cbz	x8, 0x1bd5f4
00000000001bd5d0	mov	x19, x0
00000000001bd5d4	ldr	x8, [x19, #0x18]
00000000001bd5d8	ldr	x1, [x8, #0x20]
00000000001bd5dc	ldr	x8, [x19]
00000000001bd5e0	ldr	x8, [x8, #0x50]
00000000001bd5e4	mov	x0, x19
00000000001bd5e8	blr	x8
00000000001bd5ec	ldr	x8, [x19, #0x28]
00000000001bd5f0	cbnz	x8, 0x1bd5d4
00000000001bd5f4	ldp	x29, x30, [sp, #0x10]
00000000001bd5f8	ldp	x20, x19, [sp], #0x20
00000000001bd5fc	ret
```

### `NicknameServiceBase::GetPersistenceDelegate() const`

- **符号原名**：`__ZNK19NicknameServiceBase22GetPersistenceDelegateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000001bcddc	ldp	x10, x9, [x0, #0x8]
00000000001bcde0	stp	x10, x9, [x8]
00000000001bcde4	cbz	x9, 0x1bcdf4
00000000001bcde8	add	x8, x9, #0x8
00000000001bcdec	mov	w9, #0x1
00000000001bcdf0	ldadd	x9, x8, [x8]
00000000001bcdf4	ret
```

### `NicknameServiceBase::~NicknameServiceBase()`

- **符号原名**：`__ZN19NicknameServiceBaseD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001bcd2c	stp	x29, x30, [sp, #-0x10]!
00000000001bcd30	mov	x29, sp
00000000001bcd34	bl	__ZN19NicknameServiceBaseD2Ev
00000000001bcd38	ldp	x29, x30, [sp], #0x10
00000000001bcd3c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


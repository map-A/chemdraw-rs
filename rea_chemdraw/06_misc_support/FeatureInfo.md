# 类反汇编规范：`FeatureInfo`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FeatureInfo::FeatureInfo()` | 25 | Medium |
| `FeatureInfo::FeatureInfo()` | 1 | Trivial/Inline |
| `FeatureInfo::UpdateFeaturesFromProduct()` | 42 | Complex |
| `FeatureInfo::EnablePreReleaseFeaturesFromCommandLineArgument(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 207 | Complex |
| `FeatureInfo::EnablePreReleaseFeatureByName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 133 | Complex |
| `FeatureInfo::EnableFeatureByName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 91 | Complex |
| `FeatureInfo::~FeatureInfo()` | 13 | Medium |
| `FeatureInfo::~FeatureInfo()` | 13 | Medium |
| `FeatureInfo::IsAvailable(Feature) const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FeatureInfo::EnablePreReleaseFeaturesFromCommandLineArgument(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11FeatureInfo47EnablePreReleaseFeaturesFromCommandLineArgumentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：207 行

```asm
000000000043a194	sub	sp, sp, #0xc0
000000000043a198	stp	x24, x23, [sp, #0x80]
000000000043a19c	stp	x22, x21, [sp, #0x90]
000000000043a1a0	stp	x20, x19, [sp, #0xa0]
000000000043a1a4	stp	x29, x30, [sp, #0xb0]
000000000043a1a8	add	x29, sp, #0xb0
000000000043a1ac	mov	x20, x1
000000000043a1b0	mov	x19, x0
000000000043a1b4	adrp	x8, 576 ; 0x67a000
000000000043a1b8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043a1bc	ldr	x8, [x8]
000000000043a1c0	stur	x8, [x29, #-0x38]
000000000043a1c4	adrp	x8, 664 ; 0x6d2000
000000000043a1c8	add	x8, x8, #0x1b8
000000000043a1cc	ldaprb	w8, [x8]
000000000043a1d0	tbz	w8, #0x0, 0x43a3f8
000000000043a1d4	adrp	x8, 505 ; 0x633000
000000000043a1d8	add	x8, x8, #0x83a ; literal pool for: "-? "
000000000043a1dc	add	x9, x8, #0x3
000000000043a1e0	stp	x8, x9, [sp]
000000000043a1e4	sub	x0, x29, #0x50
000000000043a1e8	mov	x1, sp
000000000043a1ec	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeIPKcEEEERKT_
000000000043a1f0	add	x8, sp, #0x18
000000000043a1f4	sub	x1, x29, #0x50
000000000043a1f8	mov	x0, x20
000000000043a1fc	bl	__ZN5boost9algorithm12trim_copy_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail10is_any_ofFIcEEEET_RKSC_T0_
000000000043a200	ldur	x8, [x29, #-0x40]
000000000043a204	cmp	x8, #0x11
000000000043a208	b.lo	0x43a218
000000000043a20c	ldur	x0, [x29, #-0x50]
000000000043a210	cbz	x0, 0x43a218
000000000043a214	bl	0x575998 ; symbol stub for: __ZdaPv
000000000043a218	ldrsb	w8, [sp, #0x2f]
000000000043a21c	cmp	w8, #0x0
000000000043a220	add	x9, sp, #0x18
000000000043a224	ldp	x10, x11, [sp, #0x18]
000000000043a228	csel	x10, x10, x9, lt
000000000043a22c	and	x9, x8, #0xff
000000000043a230	csel	x12, x11, x9, lt
000000000043a234	adrp	x21, 664 ; 0x6d2000
000000000043a238	add	x21, x21, #0x1a0
000000000043a23c	ldrsb	w11, [x21, #0x17]
000000000043a240	cmp	w11, #0x0
000000000043a244	ldp	x9, x13, [x21]
000000000043a248	csel	x9, x9, x21, lt
000000000043a24c	and	x11, x11, #0xff
000000000043a250	csel	x11, x13, x11, lt
000000000043a254	cbz	x12, 0x43a298
000000000043a258	cbz	x11, 0x43a298
000000000043a25c	sub	x13, x11, #0x1
000000000043a260	sub	x14, x12, #0x1
000000000043a264	mov	x12, x9
000000000043a268	ldrb	w15, [x10]
000000000043a26c	ldrb	w16, [x12]
000000000043a270	cmp	w15, w16
000000000043a274	b.ne	0x43a2a8
000000000043a278	add	x12, x12, #0x1
000000000043a27c	cbz	x14, 0x43a29c
000000000043a280	add	x10, x10, #0x1
000000000043a284	mov	x15, x13
000000000043a288	sub	x13, x13, #0x1
000000000043a28c	sub	x14, x14, #0x1
000000000043a290	cbnz	x15, 0x43a268
000000000043a294	b	0x43a29c
000000000043a298	mov	x12, x9
000000000043a29c	add	x9, x9, x11
000000000043a2a0	cmp	x12, x9
000000000043a2a4	b.eq	0x43a2e4
000000000043a2a8	tbz	w8, #0x7, 0x43a2b4
000000000043a2ac	ldr	x0, [sp, #0x18]
000000000043a2b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043a2b4	ldur	x8, [x29, #-0x38]
000000000043a2b8	adrp	x9, 576 ; 0x67a000
000000000043a2bc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043a2c0	ldr	x9, [x9]
000000000043a2c4	cmp	x9, x8
000000000043a2c8	b.ne	0x43a448
000000000043a2cc	ldp	x29, x30, [sp, #0xb0]
000000000043a2d0	ldp	x20, x19, [sp, #0xa0]
000000000043a2d4	ldp	x22, x21, [sp, #0x90]
000000000043a2d8	ldp	x24, x23, [sp, #0x80]
000000000043a2dc	add	sp, sp, #0xc0
000000000043a2e0	ret
000000000043a2e4	stp	xzr, xzr, [sp]
000000000043a2e8	str	xzr, [sp, #0x10]
000000000043a2ec	adrp	x8, 505 ; 0x633000
000000000043a2f0	add	x8, x8, #0x83e ; literal pool for: "=,:"
000000000043a2f4	add	x9, x8, #0x3
000000000043a2f8	stp	x8, x9, [sp, #0x30]
000000000043a2fc	add	x0, sp, #0x48
000000000043a300	add	x1, sp, #0x30
000000000043a304	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeIPKcEEEERKT_
000000000043a308	mov	x0, sp
000000000043a30c	add	x2, sp, #0x48
000000000043a310	mov	x1, x20
000000000043a314	mov	w3, #0x1
000000000043a318	bl	__ZN5boost9algorithm5splitINSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEERKS9_NS0_6detail10is_any_ofFIcEEEERT_SI_OT0_T1_NS0_24token_compress_mode_typeE
000000000043a31c	ldr	x8, [sp, #0x58]
000000000043a320	cmp	x8, #0x11
000000000043a324	b.lo	0x43a334
000000000043a328	ldr	x0, [sp, #0x48]
000000000043a32c	cbz	x0, 0x43a334
000000000043a330	bl	0x575998 ; symbol stub for: __ZdaPv
000000000043a334	ldp	x20, x22, [sp]
000000000043a338	cmp	x20, x22
000000000043a33c	b.eq	0x43a3dc
000000000043a340	adrp	x23, 664 ; 0x6d2000
000000000043a344	add	x23, x23, #0x1a8
000000000043a348	ldrb	w8, [x20, #0x17]
000000000043a34c	sxtb	w9, w8
000000000043a350	ldr	x10, [x20, #0x8]
000000000043a354	cmp	w9, #0x0
000000000043a358	csel	x2, x10, x8, lt
000000000043a35c	ldrb	w10, [x23, #0xf]
000000000043a360	sxtb	w9, w10
000000000043a364	ldr	x11, [x23]
000000000043a368	cmp	w9, #0x0
000000000043a36c	csel	x10, x11, x10, lt
000000000043a370	cmp	x2, x10
000000000043a374	b.ne	0x43a3c4
000000000043a378	ldr	x10, [x21]
000000000043a37c	cmp	w9, #0x0
000000000043a380	csel	x1, x10, x21, lt
000000000043a384	tbnz	w8, #0x7, 0x43a3b8
000000000043a388	cbz	x2, 0x43a3d0
000000000043a38c	mov	x9, #0x0
000000000043a390	sub	x8, x8, #0x1
000000000043a394	ldrb	w10, [x20, x9]
000000000043a398	ldrb	w11, [x1, x9]
000000000043a39c	cmp	w10, w11
000000000043a3a0	ccmp	x8, x9, #0x4, eq
000000000043a3a4	add	x9, x9, #0x1
000000000043a3a8	b.ne	0x43a394
000000000043a3ac	cmp	w10, w11
000000000043a3b0	b.ne	0x43a3c4
000000000043a3b4	b	0x43a3d0
000000000043a3b8	ldr	x0, [x20]
000000000043a3bc	bl	0x575e84 ; symbol stub for: _memcmp
000000000043a3c0	cbz	w0, 0x43a3d0
000000000043a3c4	mov	x0, x19
000000000043a3c8	mov	x1, x20
000000000043a3cc	bl	__ZN11FeatureInfo29EnablePreReleaseFeatureByNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000043a3d0	add	x20, x20, #0x18
000000000043a3d4	cmp	x20, x22
000000000043a3d8	b.ne	0x43a348
000000000043a3dc	mov	x8, sp
000000000043a3e0	str	x8, [sp, #0x30]
000000000043a3e4	add	x0, sp, #0x30
000000000043a3e8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000043a3ec	ldrb	w8, [sp, #0x2f]
000000000043a3f0	tbz	w8, #0x7, 0x43a2b4
000000000043a3f4	b	0x43a2ac
000000000043a3f8	adrp	x0, 664 ; 0x6d2000
000000000043a3fc	add	x0, x0, #0x1b8
000000000043a400	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000043a404	cbz	w0, 0x43a1d4
000000000043a408	adrp	x0, 664 ; 0x6d2000
000000000043a40c	add	x0, x0, #0x1a0
000000000043a410	adrp	x1, 505 ; 0x633000
000000000043a414	add	x1, x1, #0x825 ; literal pool for: "pre-release-features"
000000000043a418	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043a41c	adrp	x0, 576 ; 0x67a000
000000000043a420	ldr	x0, [x0, #0x3c0] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000043a424	adrp	x1, 664 ; 0x6d2000
000000000043a428	add	x1, x1, #0x1a0
000000000043a42c	adrp	x2, -1082 ; 0x0
000000000043a430	add	x2, x2, #0x0
000000000043a434	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
000000000043a438	adrp	x0, 664 ; 0x6d2000
000000000043a43c	add	x0, x0, #0x1b8
000000000043a440	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000043a444	b	0x43a1d4
000000000043a448	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000043a44c	mov	x19, x0
000000000043a450	adrp	x0, 664 ; 0x6d2000
000000000043a454	add	x0, x0, #0x1b8
000000000043a458	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
000000000043a45c	b	0x43a4c8
000000000043a460	mov	x19, x0
000000000043a464	ldr	x8, [sp, #0x58]
000000000043a468	cmp	x8, #0x11
000000000043a46c	b.lo	0x43a4a8
000000000043a470	ldr	x0, [sp, #0x48]
000000000043a474	cbz	x0, 0x43a4a8
000000000043a478	bl	0x575998 ; symbol stub for: __ZdaPv
000000000043a47c	b	0x43a4a8
000000000043a480	b	0x43a4a4
000000000043a484	mov	x19, x0
000000000043a488	ldur	x8, [x29, #-0x40]
000000000043a48c	cmp	x8, #0x11
000000000043a490	b.lo	0x43a4c8
000000000043a494	ldur	x0, [x29, #-0x50]
000000000043a498	cbz	x0, 0x43a4c8
000000000043a49c	bl	0x575998 ; symbol stub for: __ZdaPv
000000000043a4a0	b	0x43a4c8
000000000043a4a4	mov	x19, x0
000000000043a4a8	mov	x8, sp
000000000043a4ac	str	x8, [sp, #0x40]
000000000043a4b0	add	x0, sp, #0x40
000000000043a4b4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000043a4b8	ldrsb	w8, [sp, #0x2f]
000000000043a4bc	tbz	w8, #0x1f, 0x43a4c8
000000000043a4c0	ldr	x0, [sp, #0x18]
000000000043a4c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043a4c8	mov	x0, x19
000000000043a4cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FeatureInfo::EnablePreReleaseFeatureByName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11FeatureInfo29EnablePreReleaseFeatureByNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
000000000043a4d0	sub	sp, sp, #0xc0
000000000043a4d4	stp	x22, x21, [sp, #0x90]
000000000043a4d8	stp	x20, x19, [sp, #0xa0]
000000000043a4dc	stp	x29, x30, [sp, #0xb0]
000000000043a4e0	add	x29, sp, #0xb0
000000000043a4e4	mov	x20, x1
000000000043a4e8	mov	x19, x0
000000000043a4ec	adrp	x8, 576 ; 0x67a000
000000000043a4f0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043a4f4	ldr	x8, [x8]
000000000043a4f8	stur	x8, [x29, #-0x28]
000000000043a4fc	adrp	x8, 664 ; 0x6d2000
000000000043a500	add	x8, x8, #0x1d8
000000000043a504	ldaprb	w8, [x8]
000000000043a508	tbz	w8, #0x0, 0x43a578
000000000043a50c	adrp	x21, 664 ; 0x6d2000
000000000043a510	add	x21, x21, #0x1c0
000000000043a514	mov	x0, x21
000000000043a518	mov	x1, x20
000000000043a51c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE7FeatureEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
000000000043a520	add	x8, x21, #0x8
000000000043a524	cmp	x0, x8
000000000043a528	b.eq	0x43a54c
000000000043a52c	mov	x1, x0
000000000043a530	ldrsw	x8, [x1, #0x38]!
000000000043a534	add	x8, x19, x8
000000000043a538	mov	w9, #0x1
000000000043a53c	strb	w9, [x8, #0x8]
000000000043a540	add	x0, x19, #0x70
000000000043a544	mov	x2, x1
000000000043a548	bl	__ZNSt3__16__treeI7FeatureNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000043a54c	ldur	x8, [x29, #-0x28]
000000000043a550	adrp	x9, 576 ; 0x67a000
000000000043a554	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043a558	ldr	x9, [x9]
000000000043a55c	cmp	x9, x8
000000000043a560	b.ne	0x43a668
000000000043a564	ldp	x29, x30, [sp, #0xb0]
000000000043a568	ldp	x20, x19, [sp, #0xa0]
000000000043a56c	ldp	x22, x21, [sp, #0x90]
000000000043a570	add	sp, sp, #0xc0
000000000043a574	ret
000000000043a578	adrp	x0, 664 ; 0x6d2000
000000000043a57c	add	x0, x0, #0x1d8
000000000043a580	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000043a584	cbz	w0, 0x43a50c
000000000043a588	adrp	x1, 505 ; 0x633000
000000000043a58c	add	x1, x1, #0x842 ; literal pool for: "FEATURE_SLASHEXPANSIONINHELM"
000000000043a590	add	x21, sp, #0x8
000000000043a594	add	x0, sp, #0x8
000000000043a598	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043a59c	mov	w8, #0x5f
000000000043a5a0	str	w8, [sp, #0x20]
000000000043a5a4	add	x21, x21, #0x20
000000000043a5a8	adrp	x1, 505 ; 0x633000
000000000043a5ac	add	x1, x1, #0x85f ; literal pool for: "FEATURE_LEGACY_BIOPOLYMER_CLEANUP"
000000000043a5b0	mov	x0, x21
000000000043a5b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043a5b8	mov	w8, #0x60
000000000043a5bc	str	w8, [sp, #0x40]
000000000043a5c0	add	x22, sp, #0x8
000000000043a5c4	add	x21, x22, #0x40
000000000043a5c8	adrp	x1, 505 ; 0x633000
000000000043a5cc	add	x1, x1, #0x881 ; literal pool for: "FEATURE_SMARTER_REACTION_ARROWS"
000000000043a5d0	mov	x0, x21
000000000043a5d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043a5d8	mov	w8, #0x61
000000000043a5dc	str	w8, [sp, #0x60]
000000000043a5e0	add	x21, x22, #0x60
000000000043a5e4	adrp	x1, 505 ; 0x633000
000000000043a5e8	add	x1, x1, #0x8a1 ; literal pool for: "FEATURE_HOVER_HIGHLIGHT_WHOLE_BOND"
000000000043a5ec	mov	x0, x21
000000000043a5f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043a5f4	mov	w8, #0x62
000000000043a5f8	str	w8, [sp, #0x80]
000000000043a5fc	adrp	x0, 664 ; 0x6d2000
000000000043a600	add	x0, x0, #0x1c0
000000000043a604	add	x21, sp, #0x8
000000000043a608	add	x1, sp, #0x8
000000000043a60c	mov	x3, sp
000000000043a610	mov	w2, #0x4
000000000043a614	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE7FeatureNS_4lessIS6_EENS4_INS_4pairIKS6_S7_EEEEEC2B8ue170006ESt16initializer_listISC_ERKS9_
000000000043a618	mov	x22, #0x0
000000000043a61c	add	x8, x21, x22
000000000043a620	ldrsb	w9, [x8, #0x77]
000000000043a624	tbz	w9, #0x1f, 0x43a630
000000000043a628	ldr	x0, [x8, #0x60]
000000000043a62c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043a630	sub	x22, x22, #0x20
000000000043a634	cmn	x22, #0x80
000000000043a638	b.ne	0x43a61c
000000000043a63c	adrp	x0, 0 ; 0x43a000
000000000043a640	add	x0, x0, #0x6e4
000000000043a644	adrp	x1, 664 ; 0x6d2000
000000000043a648	add	x1, x1, #0x1c0
000000000043a64c	adrp	x2, -1082 ; 0x0
000000000043a650	add	x2, x2, #0x0
000000000043a654	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
000000000043a658	adrp	x0, 664 ; 0x6d2000
000000000043a65c	add	x0, x0, #0x1d8
000000000043a660	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000043a664	b	0x43a50c
000000000043a668	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000043a66c	mov	x19, x0
000000000043a670	mov	x20, #0x0
000000000043a674	add	x8, x21, x20
000000000043a678	ldrsb	w9, [x8, #0x77]
000000000043a67c	tbz	w9, #0x1f, 0x43a688
000000000043a680	ldr	x0, [x8, #0x60]
000000000043a684	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043a688	sub	x20, x20, #0x20
000000000043a68c	cmn	x20, #0x80
000000000043a690	b.ne	0x43a674
000000000043a694	b	0x43a6d0
000000000043a698	b	0x43a6a0
000000000043a69c	b	0x43a6a0
000000000043a6a0	mov	x19, x0
000000000043a6a4	add	x20, sp, #0x8
000000000043a6a8	sub	x22, x21, #0x20
000000000043a6ac	ldursb	w8, [x21, #-0x9]
000000000043a6b0	tbz	w8, #0x1f, 0x43a6bc
000000000043a6b4	ldur	x0, [x21, #-0x20]
000000000043a6b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043a6bc	mov	x21, x22
000000000043a6c0	cmp	x22, x20
000000000043a6c4	b.ne	0x43a6a8
000000000043a6c8	b	0x43a6d0
000000000043a6cc	mov	x19, x0
000000000043a6d0	adrp	x0, 664 ; 0x6d2000
000000000043a6d4	add	x0, x0, #0x1d8
000000000043a6d8	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
000000000043a6dc	mov	x0, x19
000000000043a6e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FeatureInfo::EnableFeatureByName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11FeatureInfo19EnableFeatureByNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
000000000043a70c	sub	sp, sp, #0x70
000000000043a710	stp	x22, x21, [sp, #0x40]
000000000043a714	stp	x20, x19, [sp, #0x50]
000000000043a718	stp	x29, x30, [sp, #0x60]
000000000043a71c	add	x29, sp, #0x60
000000000043a720	mov	x20, x1
000000000043a724	ldrsb	w9, [x1, #0x17]
000000000043a728	tbnz	w9, #0x1f, 0x43a73c
000000000043a72c	mov	x8, x20
000000000043a730	cmp	w9, #0xe
000000000043a734	b.eq	0x43a74c
000000000043a738	b	0x43a7a0
000000000043a73c	ldr	x8, [x20, #0x8]
000000000043a740	cmp	x8, #0xe
000000000043a744	b.ne	0x43a7a0
000000000043a748	ldr	x8, [x20]
000000000043a74c	ldr	x9, [x8]
000000000043a750	mov	x10, #0x4546
000000000043a754	movk	x10, #0x5441, lsl #16
000000000043a758	movk	x10, #0x5255, lsl #32
000000000043a75c	movk	x10, #0x5f45, lsl #48
000000000043a760	eor	x9, x9, x10
000000000043a764	ldur	x8, [x8, #0x6]
000000000043a768	mov	x10, #0x5f45
000000000043a76c	movk	x10, #0x4432, lsl #16
000000000043a770	movk	x10, #0x4f54, lsl #32
000000000043a774	movk	x10, #0x4433, lsl #48
000000000043a778	eor	x8, x8, x10
000000000043a77c	orr	x8, x9, x8
000000000043a780	cbnz	x8, 0x43a7a0
000000000043a784	mov	w8, #0x1
000000000043a788	strb	w8, [x0, #0x5b]
000000000043a78c	ldp	x29, x30, [sp, #0x60]
000000000043a790	ldp	x20, x19, [sp, #0x50]
000000000043a794	ldp	x22, x21, [sp, #0x40]
000000000043a798	add	sp, sp, #0x70
000000000043a79c	ret
000000000043a7a0	mov	w0, #0x10
000000000043a7a4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000043a7a8	mov	x19, x0
000000000043a7ac	adrp	x0, 505 ; 0x633000
000000000043a7b0	add	x0, x0, #0x8d3 ; literal pool for: "Feature "
000000000043a7b4	add	x8, sp, #0x8
000000000043a7b8	mov	x1, x20
000000000043a7bc	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000043a7c0	adrp	x1, 505 ; 0x633000
000000000043a7c4	add	x1, x1, #0x8dc ; literal pool for: " doesn't exist"
000000000043a7c8	add	x0, sp, #0x8
000000000043a7cc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043a7d0	ldr	q0, [x0]
000000000043a7d4	ldr	x8, [x0, #0x10]
000000000043a7d8	str	x8, [sp, #0x30]
000000000043a7dc	str	q0, [sp, #0x20]
000000000043a7e0	stp	xzr, xzr, [x0, #0x8]
000000000043a7e4	str	xzr, [x0]
000000000043a7e8	mov	w21, #0x1
000000000043a7ec	add	x1, sp, #0x20
000000000043a7f0	mov	x0, x19
000000000043a7f4	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000043a7f8	mov	w21, #0x0
000000000043a7fc	adrp	x1, 576 ; 0x67a000
000000000043a800	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000043a804	adrp	x2, 576 ; 0x67a000
000000000043a808	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000043a80c	mov	x0, x19
000000000043a810	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000043a814	brk	#0x1
000000000043a818	mov	x20, x0
000000000043a81c	ldrsb	w8, [sp, #0x37]
000000000043a820	tbz	w8, #0x1f, 0x43a82c
000000000043a824	ldr	x0, [sp, #0x20]
000000000043a828	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043a82c	ldrsb	w8, [sp, #0x1f]
000000000043a830	tbz	w8, #0x1f, 0x43a844
000000000043a834	ldr	x0, [sp, #0x8]
000000000043a838	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043a83c	tbnz	w21, #0x0, 0x43a868
000000000043a840	b	0x43a870
000000000043a844	cbnz	w21, 0x43a868
000000000043a848	b	0x43a870
000000000043a84c	mov	x20, x0
000000000043a850	ldrsb	w8, [sp, #0x1f]
000000000043a854	tbz	w8, #0x1f, 0x43a868
000000000043a858	ldr	x0, [sp, #0x8]
000000000043a85c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043a860	b	0x43a868
000000000043a864	mov	x20, x0
000000000043a868	mov	x0, x19
000000000043a86c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000043a870	mov	x0, x20
000000000043a874	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FeatureInfo::UpdateFeaturesFromProduct()`

- **符号原名**：`__ZN11FeatureInfo25UpdateFeaturesFromProductEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000043a0ec	stp	x20, x19, [sp, #-0x20]!
000000000043a0f0	stp	x29, x30, [sp, #0x10]
000000000043a0f4	add	x29, sp, #0x10
000000000043a0f8	mov	x19, x0
000000000043a0fc	mov	x8, #0x0
000000000043a100	mov	x9, x0
000000000043a104	ldr	x10, [x9, #0x78]!
000000000043a108	cbz	x10, 0x43a144
000000000043a10c	mov	x11, x9
000000000043a110	mov	x12, x10
000000000043a114	ldrsw	x13, [x12, #0x1c]
000000000043a118	add	x14, x12, #0x8
000000000043a11c	cmp	x8, x13
000000000043a120	csel	x13, x14, x12, gt
000000000043a124	csel	x11, x11, x12, gt
000000000043a128	ldr	x12, [x13]
000000000043a12c	cbnz	x12, 0x43a114
000000000043a130	cmp	x11, x9
000000000043a134	b.eq	0x43a144
000000000043a138	ldrsw	x11, [x11, #0x1c]
000000000043a13c	cmp	x8, x11
000000000043a140	b.ge	0x43a14c
000000000043a144	add	x11, x19, x8
000000000043a148	strb	wzr, [x11, #0x8]
000000000043a14c	add	x8, x8, #0x1
000000000043a150	cmp	x8, #0x63
000000000043a154	b.ne	0x43a108
000000000043a158	mov	w20, #0x1
000000000043a15c	strb	w20, [x19, #0x54]
000000000043a160	mov	x8, #0x101010101010101
000000000043a164	stur	x8, [x19, #0x9]
000000000043a168	stur	w8, [x19, #0x11]
000000000043a16c	bl	__Z15IsPluginVersionv
000000000043a170	tbnz	w0, #0x0, 0x43a178
000000000043a174	strb	w20, [x19, #0x35]
000000000043a178	mov	w8, #0x101
000000000043a17c	sturh	w8, [x19, #0x3f]
000000000043a180	mov	w8, #0x1010101
000000000043a184	stur	w8, [x19, #0x42]
000000000043a188	ldp	x29, x30, [sp, #0x10]
000000000043a18c	ldp	x20, x19, [sp], #0x20
000000000043a190	ret
```

### `FeatureInfo::FeatureInfo()`

- **符号原名**：`__ZN11FeatureInfoC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000043a084	stp	x22, x21, [sp, #-0x30]!
000000000043a088	stp	x20, x19, [sp, #0x10]
000000000043a08c	stp	x29, x30, [sp, #0x20]
000000000043a090	add	x29, sp, #0x20
000000000043a094	mov	x19, x0
000000000043a098	adrp	x8, 621 ; 0x6a7000
000000000043a09c	add	x8, x8, #0xc70
000000000043a0a0	str	x8, [x0]
000000000043a0a4	mov	x21, x0
000000000043a0a8	str	xzr, [x21, #0x78]!
000000000043a0ac	mov	x20, x0
000000000043a0b0	str	x21, [x20, #0x70]!
000000000043a0b4	str	xzr, [x0, #0x80]
000000000043a0b8	bl	__ZN11FeatureInfo25UpdateFeaturesFromProductEv
000000000043a0bc	mov	x0, x19
000000000043a0c0	ldp	x29, x30, [sp, #0x20]
000000000043a0c4	ldp	x20, x19, [sp, #0x10]
000000000043a0c8	ldp	x22, x21, [sp], #0x30
000000000043a0cc	ret
000000000043a0d0	mov	x19, x0
000000000043a0d4	ldr	x1, [x21]
000000000043a0d8	mov	x0, x20
000000000043a0dc	bl	__ZNSt3__16__treeI7FeatureNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000043a0e0	mov	x0, x19
000000000043a0e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FeatureInfo::~FeatureInfo()`

- **符号原名**：`__ZN11FeatureInfoD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000043a8a4	stp	x20, x19, [sp, #-0x20]!
000000000043a8a8	stp	x29, x30, [sp, #0x10]
000000000043a8ac	add	x29, sp, #0x10
000000000043a8b0	mov	x19, x0
000000000043a8b4	adrp	x8, 621 ; 0x6a7000
000000000043a8b8	add	x8, x8, #0xc70
000000000043a8bc	str	x8, [x0], #0x70
000000000043a8c0	ldr	x1, [x19, #0x78]
000000000043a8c4	bl	__ZNSt3__16__treeI7FeatureNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000043a8c8	mov	x0, x19
000000000043a8cc	ldp	x29, x30, [sp, #0x10]
000000000043a8d0	ldp	x20, x19, [sp], #0x20
000000000043a8d4	ret
```

### `FeatureInfo::~FeatureInfo()`

- **符号原名**：`__ZN11FeatureInfoD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000043a8d8	stp	x20, x19, [sp, #-0x20]!
000000000043a8dc	stp	x29, x30, [sp, #0x10]
000000000043a8e0	add	x29, sp, #0x10
000000000043a8e4	mov	x19, x0
000000000043a8e8	adrp	x8, 621 ; 0x6a7000
000000000043a8ec	add	x8, x8, #0xc70
000000000043a8f0	str	x8, [x0], #0x70
000000000043a8f4	ldr	x1, [x19, #0x78]
000000000043a8f8	bl	__ZNSt3__16__treeI7FeatureNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000043a8fc	mov	x0, x19
000000000043a900	ldp	x29, x30, [sp, #0x10]
000000000043a904	ldp	x20, x19, [sp], #0x20
000000000043a908	b	0x5759a4 ; symbol stub for: __ZdlPv
```


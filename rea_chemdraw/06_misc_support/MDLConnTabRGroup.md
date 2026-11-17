# 类反汇编规范：`MDLConnTabRGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTabRGroup::MDLConnTabRGroup(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::vector<MDLConnTabRGroup, std::__1::allocator<MDLConnTabRGroup>>*, bool)` | 1 | Trivial/Inline |
| `MDLConnTabRGroup::MDLConnTabRGroup(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::vector<MDLConnTabRGroup, std::__1::allocator<MDLConnTabRGroup>>*, bool)` | 102 | Complex |
| `MDLConnTabRGroup::SetVersion(MDLConnTabVersion)` | 20 | Medium |
| `MDLConnTabRGroup::str() const` | 148 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTabRGroup::str() const`

- **符号原名**：`__ZNK16MDLConnTabRGroup3strEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
0000000000188324	sub	sp, sp, #0x180
0000000000188328	stp	x28, x27, [sp, #0x120]
000000000018832c	stp	x26, x25, [sp, #0x130]
0000000000188330	stp	x24, x23, [sp, #0x140]
0000000000188334	stp	x22, x21, [sp, #0x150]
0000000000188338	stp	x20, x19, [sp, #0x160]
000000000018833c	stp	x29, x30, [sp, #0x170]
0000000000188340	add	x29, sp, #0x170
0000000000188344	mov	x21, x0
0000000000188348	mov	x19, x8
000000000018834c	add	x24, sp, #0x18
0000000000188350	add	x0, sp, #0x18
0000000000188354	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000188358	ldp	x20, x25, [x21, #0x8]
000000000018835c	cmp	x20, x25
0000000000188360	b.eq	0x18849c
0000000000188364	mov	x26, sp
0000000000188368	adrp	x21, 1939 ; 0x91b000
000000000018836c	add	x21, x21, #0xfd4 ; literal pool for: "$CTAB"
0000000000188370	adrp	x22, 1939 ; 0x91b000
0000000000188374	add	x22, x22, #0xfda ; literal pool for: "$END CTAB"
0000000000188378	mov	x0, x20
000000000018837c	bl	__ZNK10MDLConnTab10GetVersionEv
0000000000188380	cmp	w0, #0x2
0000000000188384	b.ne	0x1883b8
0000000000188388	mov	x8, sp
000000000018838c	mov	x0, x20
0000000000188390	bl	__ZNK10MDLConnTab20ConnTabV3000ToStringEv
0000000000188394	ldrb	w8, [sp, #0x17]
0000000000188398	sxtb	w9, w8
000000000018839c	ldp	x10, x11, [sp]
00000000001883a0	cmp	w9, #0x0
00000000001883a4	csel	x1, x10, x26, lt
00000000001883a8	csel	x2, x11, x8, lt
00000000001883ac	add	x0, sp, #0x18
00000000001883b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001883b4	b	0x188480
00000000001883b8	add	x0, sp, #0x18
00000000001883bc	mov	x1, x21
00000000001883c0	mov	w2, #0x5
00000000001883c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001883c8	mov	x23, x0
00000000001883cc	mov	x8, sp
00000000001883d0	bl	__Z10GetTextEOLv
00000000001883d4	ldrb	w8, [sp, #0x17]
00000000001883d8	sxtb	w9, w8
00000000001883dc	ldp	x10, x11, [sp]
00000000001883e0	cmp	w9, #0x0
00000000001883e4	csel	x1, x10, x26, lt
00000000001883e8	csel	x2, x11, x8, lt
00000000001883ec	mov	x0, x23
00000000001883f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001883f4	ldrsb	w8, [sp, #0x17]
00000000001883f8	tbz	w8, #0x1f, 0x188404
00000000001883fc	ldr	x0, [sp]
0000000000188400	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000188404	mov	x8, sp
0000000000188408	mov	x0, x20
000000000018840c	mov	w1, #0x7f
0000000000188410	bl	__ZNK10MDLConnTab15ConnTabToStringEi
0000000000188414	ldrb	w8, [sp, #0x17]
0000000000188418	sxtb	w9, w8
000000000018841c	ldp	x10, x11, [sp]
0000000000188420	cmp	w9, #0x0
0000000000188424	csel	x1, x10, x26, lt
0000000000188428	csel	x2, x11, x8, lt
000000000018842c	add	x0, sp, #0x18
0000000000188430	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000188434	ldrsb	w8, [sp, #0x17]
0000000000188438	tbz	w8, #0x1f, 0x188444
000000000018843c	ldr	x0, [sp]
0000000000188440	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000188444	add	x0, sp, #0x18
0000000000188448	mov	x1, x22
000000000018844c	mov	w2, #0x9
0000000000188450	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000188454	mov	x23, x0
0000000000188458	mov	x8, sp
000000000018845c	bl	__Z10GetTextEOLv
0000000000188460	ldrb	w8, [sp, #0x17]
0000000000188464	sxtb	w9, w8
0000000000188468	ldp	x10, x11, [sp]
000000000018846c	cmp	w9, #0x0
0000000000188470	csel	x1, x10, x26, lt
0000000000188474	csel	x2, x11, x8, lt
0000000000188478	mov	x0, x23
000000000018847c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000188480	ldrsb	w8, [sp, #0x17]
0000000000188484	tbz	w8, #0x1f, 0x188490
0000000000188488	ldr	x0, [sp]
000000000018848c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000188490	add	x20, x20, #0x228
0000000000188494	cmp	x20, x25
0000000000188498	b.ne	0x188378
000000000018849c	add	x20, x24, #0x8
00000000001884a0	mov	x8, x19
00000000001884a4	mov	x0, x20
00000000001884a8	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001884ac	adrp	x19, 2128 ; 0x9d8000
00000000001884b0	add	x19, x19, #0x6c8
00000000001884b4	ldr	x8, [x19]
00000000001884b8	str	x8, [sp, #0x18]
00000000001884bc	ldr	x9, [x19, #0x18]
00000000001884c0	ldur	x8, [x8, #-0x18]
00000000001884c4	add	x21, sp, #0x18
00000000001884c8	str	x9, [x21, x8]
00000000001884cc	adrp	x8, 2128 ; 0x9d8000
00000000001884d0	add	x8, x8, #0x750
00000000001884d4	add	x8, x8, #0x10
00000000001884d8	str	x8, [sp, #0x20]
00000000001884dc	ldrsb	w8, [sp, #0x77]
00000000001884e0	tbz	w8, #0x1f, 0x1884ec
00000000001884e4	ldr	x0, [sp, #0x60]
00000000001884e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001884ec	mov	x0, x20
00000000001884f0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001884f4	add	x1, x19, #0x8
00000000001884f8	add	x0, sp, #0x18
00000000001884fc	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000188500	add	x0, x21, #0x70
0000000000188504	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000188508	ldp	x29, x30, [sp, #0x170]
000000000018850c	ldp	x20, x19, [sp, #0x160]
0000000000188510	ldp	x22, x21, [sp, #0x150]
0000000000188514	ldp	x24, x23, [sp, #0x140]
0000000000188518	ldp	x26, x25, [sp, #0x130]
000000000018851c	ldp	x28, x27, [sp, #0x120]
0000000000188520	add	sp, sp, #0x180
0000000000188524	ret
0000000000188528	b	0x188560
000000000018852c	b	0x188544
0000000000188530	b	0x188560
0000000000188534	b	0x188544
0000000000188538	b	0x188560
000000000018853c	b	0x188544
0000000000188540	b	0x188560
0000000000188544	mov	x19, x0
0000000000188548	ldrsb	w8, [sp, #0x17]
000000000018854c	tbz	w8, #0x1f, 0x188564
0000000000188550	ldr	x0, [sp]
0000000000188554	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000188558	b	0x188564
000000000018855c	b	0x188560
0000000000188560	mov	x19, x0
0000000000188564	add	x0, sp, #0x18
0000000000188568	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000018856c	mov	x0, x19
0000000000188570	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabRGroup::MDLConnTabRGroup(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::vector<MDLConnTabRGroup, std::__1::allocator<MDLConnTabRGroup>>*, bool)`

- **符号原名**：`__ZN16MDLConnTabRGroupC2EPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEEPNS3_6vectorIS_NS7_IS_EEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
000000000017bab0	stp	x28, x27, [sp, #-0x60]!
000000000017bab4	stp	x26, x25, [sp, #0x10]
000000000017bab8	stp	x24, x23, [sp, #0x20]
000000000017babc	stp	x22, x21, [sp, #0x30]
000000000017bac0	stp	x20, x19, [sp, #0x40]
000000000017bac4	stp	x29, x30, [sp, #0x50]
000000000017bac8	add	x29, sp, #0x50
000000000017bacc	sub	sp, sp, #0x290
000000000017bad0	mov	x21, x4
000000000017bad4	mov	x22, x3
000000000017bad8	mov	x23, x2
000000000017badc	mov	x20, x0
000000000017bae0	str	wzr, [x0]
000000000017bae4	mov	x19, x0
000000000017bae8	str	xzr, [x19, #0x8]!
000000000017baec	stp	xzr, xzr, [x0, #0x10]
000000000017baf0	sub	x0, x29, #0x80
000000000017baf4	mov	w2, #0x8003
000000000017baf8	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
000000000017bafc	sub	x8, x29, #0x98
000000000017bb00	add	x8, x8, #0x8
000000000017bb04	stp	xzr, xzr, [x29, #-0x90]
000000000017bb08	stp	xzr, x8, [x29, #-0xa0]
000000000017bb0c	sub	x8, x29, #0xb0
000000000017bb10	add	x8, x8, #0x8
000000000017bb14	stp	x8, xzr, [x29, #-0xb0]
000000000017bb18	adrp	x24, 2138 ; 0x9d5000
000000000017bb1c	add	x24, x24, #0x3e0
000000000017bb20	adrp	x25, 2138 ; 0x9d5000
000000000017bb24	add	x25, x25, #0x1e0
000000000017bb28	sub	x0, x29, #0x80
000000000017bb2c	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
000000000017bb30	cbz	x0, 0x17bba0
000000000017bb34	mov	x1, x24
000000000017bb38	mov	x2, x25
000000000017bb3c	mov	x3, #0x0
000000000017bb40	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017bb44	cbz	x0, 0x17bb28
000000000017bb48	mov	x26, x0
000000000017bb4c	add	x0, sp, #0x8
000000000017bb50	mov	w1, #0x1
000000000017bb54	mov	w2, #0x0
000000000017bb58	mov	w3, #0x0
000000000017bb5c	mov	x4, #0x0
000000000017bb60	bl	__ZN10MDLConnTabC1Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
000000000017bb64	add	x0, sp, #0x8
000000000017bb68	sub	x2, x29, #0x98
000000000017bb6c	sub	x3, x29, #0xb0
000000000017bb70	mov	x1, x26
000000000017bb74	mov	x4, x23
000000000017bb78	mov	x5, x22
000000000017bb7c	mov	x6, #0x0
000000000017bb80	mov	x7, x21
000000000017bb84	bl	__ZN10MDLConnTab12ReadFragmentEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IiNS3_3setIiS6_NS7_IiEEEES6_NS7_INS8_IS9_SG_EEEEEESD_PNS3_6vectorI16MDLConnTabRGroupNS7_ISM_EEEEPK7CDXNodeb
000000000017bb88	add	x1, sp, #0x8
000000000017bb8c	mov	x0, x19
000000000017bb90	bl	__ZNSt3__16vectorI10MDLConnTabNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000017bb94	add	x0, sp, #0x8
000000000017bb98	bl	__ZN10MDLConnTabD2Ev
000000000017bb9c	b	0x17bb28
000000000017bba0	ldur	x1, [x29, #-0xa8]
000000000017bba4	sub	x0, x29, #0xb0
000000000017bba8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000017bbac	ldur	x1, [x29, #-0x90]
000000000017bbb0	sub	x0, x29, #0x98
000000000017bbb4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000017bbb8	ldur	x0, [x29, #-0x70]
000000000017bbbc	cbz	x0, 0x17bbc8
000000000017bbc0	stur	x0, [x29, #-0x68]
000000000017bbc4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017bbc8	mov	x0, x20
000000000017bbcc	add	sp, sp, #0x290
000000000017bbd0	ldp	x29, x30, [sp, #0x50]
000000000017bbd4	ldp	x20, x19, [sp, #0x40]
000000000017bbd8	ldp	x22, x21, [sp, #0x30]
000000000017bbdc	ldp	x24, x23, [sp, #0x20]
000000000017bbe0	ldp	x26, x25, [sp, #0x10]
000000000017bbe4	ldp	x28, x27, [sp], #0x60
000000000017bbe8	ret
000000000017bbec	mov	x20, x0
000000000017bbf0	b	0x17bc34
000000000017bbf4	b	0x17bbf8
000000000017bbf8	mov	x20, x0
000000000017bbfc	b	0x17bc0c
000000000017bc00	mov	x20, x0
000000000017bc04	add	x0, sp, #0x8
000000000017bc08	bl	__ZN10MDLConnTabD2Ev
000000000017bc0c	ldur	x1, [x29, #-0xa8]
000000000017bc10	sub	x0, x29, #0xb0
000000000017bc14	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000017bc18	ldur	x1, [x29, #-0x90]
000000000017bc1c	sub	x0, x29, #0x98
000000000017bc20	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000017bc24	ldur	x0, [x29, #-0x70]
000000000017bc28	cbz	x0, 0x17bc34
000000000017bc2c	stur	x0, [x29, #-0x68]
000000000017bc30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017bc34	str	x19, [sp, #0x8]
000000000017bc38	add	x0, sp, #0x8
000000000017bc3c	bl	__ZNSt3__16vectorI10MDLConnTabNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000017bc40	mov	x0, x20
000000000017bc44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabRGroup::SetVersion(MDLConnTabVersion)`

- **符号原名**：`__ZN16MDLConnTabRGroup10SetVersionE17MDLConnTabVersion`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000017bc48	stp	x22, x21, [sp, #-0x30]!
000000000017bc4c	stp	x20, x19, [sp, #0x10]
000000000017bc50	stp	x29, x30, [sp, #0x20]
000000000017bc54	add	x29, sp, #0x20
000000000017bc58	ldp	x20, x21, [x0, #0x8]
000000000017bc5c	cmp	x20, x21
000000000017bc60	b.eq	0x17bc88
000000000017bc64	mov	x19, x1
000000000017bc68	ldr	x8, [x20]
000000000017bc6c	ldr	x8, [x8, #0x10]
000000000017bc70	mov	x0, x20
000000000017bc74	mov	x1, x19
000000000017bc78	blr	x8
000000000017bc7c	add	x20, x20, #0x228
000000000017bc80	cmp	x20, x21
000000000017bc84	b.ne	0x17bc68
000000000017bc88	ldp	x29, x30, [sp, #0x20]
000000000017bc8c	ldp	x20, x19, [sp, #0x10]
000000000017bc90	ldp	x22, x21, [sp], #0x30
000000000017bc94	ret
```


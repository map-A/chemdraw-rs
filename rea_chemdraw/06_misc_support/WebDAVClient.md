# 类反汇编规范：`WebDAVClient`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `WebDAVClient::WebDAVClient(URL const&)` | 82 | Complex |
| `WebDAVClient::RefreshLock()` | 143 | Complex |
| `WebDAVClient::WebDAVClient(URL const&)` | 1 | Trivial/Inline |
| `WebDAVClient::~WebDAVClient()` | 24 | Medium |
| `WebDAVClient::ReleaseLock()` | 106 | Complex |
| `WebDAVClient::~WebDAVClient()` | 1 | Trivial/Inline |
| `WebDAVClient::~WebDAVClient()` | 5 | Medium |
| `WebDAVClient::ReadData()` | 138 | Complex |
| `WebDAVClient::WriteData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 140 | Complex |
| `WebDAVClient::ReadContentLength()` | 190 | Complex |
| `WebDAVClient::RequestLock()` | 390 | Complex |
| `WebDAVClient::GetLockRefreshSeconds() const` | 2 | Trivial/Inline |
| `WebDAVClient::GetURL() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `WebDAVClient::RequestLock()`

- **符号原名**：`__ZN12WebDAVClient11RequestLockEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：390 行

```asm
000000000000a3bc	stp	x26, x25, [sp, #-0x50]!
000000000000a3c0	stp	x24, x23, [sp, #0x10]
000000000000a3c4	stp	x22, x21, [sp, #0x20]
000000000000a3c8	stp	x20, x19, [sp, #0x30]
000000000000a3cc	stp	x29, x30, [sp, #0x40]
000000000000a3d0	add	x29, sp, #0x40
000000000000a3d4	sub	sp, sp, #0x250
000000000000a3d8	mov	x19, x0
000000000000a3dc	ldrsb	w8, [x0, #0x2f]
000000000000a3e0	tbnz	w8, #0x1f, 0xa3fc
000000000000a3e4	and	x8, x8, #0xff
000000000000a3e8	cbz	x8, 0xa404
000000000000a3ec	mov	x0, x19
000000000000a3f0	bl	__ZN12WebDAVClient11RefreshLockEv
000000000000a3f4	mov	w19, #0x1
000000000000a3f8	b	0xa7d4
000000000000a3fc	ldr	x8, [x19, #0x20]
000000000000a400	cbnz	x8, 0xa3ec
000000000000a404	adrp	x1, 1546 ; 0x614000
000000000000a408	add	x1, x1, #0xfcb ; literal pool for: "<?xml version=\"1.0\" encoding=\"utf-8\" ?><D:lockinfo xmlns:D='DAV:'><D:lockscope><D:exclusive/></D:lockscope><D:locktype><D:write/></D:locktype></D:lockinfo>"
000000000000a40c	add	x0, sp, #0xb0
000000000000a410	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000a414	add	x0, x19, #0x8
000000000000a418	add	x8, sp, #0x110
000000000000a41c	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
000000000000a420	add	x0, sp, #0x50
000000000000a424	add	x1, sp, #0x110
000000000000a428	bl	0x57373c ; symbol stub for: __ZN11HTTPService7RequestC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000000a42c	ldrsb	w8, [sp, #0x127]
000000000000a430	tbz	w8, #0x1f, 0xa43c
000000000000a434	ldr	x0, [sp, #0x110]
000000000000a438	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a43c	add	x20, sp, #0x50
000000000000a440	add	x0, x20, #0x18
000000000000a444	adrp	x1, 1547 ; 0x615000
000000000000a448	add	x1, x1, #0x67 ; literal pool for: "LOCK"
000000000000a44c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000000a450	add	x0, x20, #0x30
000000000000a454	add	x1, sp, #0xb0
000000000000a458	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000000a45c	adrp	x1, 1547 ; 0x615000
000000000000a460	add	x1, x1, #0x75 ; literal pool for: "Content-Type"
000000000000a464	add	x21, sp, #0x110
000000000000a468	add	x0, sp, #0x110
000000000000a46c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000a470	add	x8, sp, #0x50
000000000000a474	add	x20, x8, #0x48
000000000000a478	str	x21, [sp]
000000000000a47c	adrp	x2, 1648 ; 0x67a000
000000000000a480	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000000a484	add	x1, sp, #0x110
000000000000a488	mov	x3, sp
000000000000a48c	add	x4, sp, #0xc8
000000000000a490	mov	x0, x20
000000000000a494	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000000a498	add	x0, x0, #0x38
000000000000a49c	adrp	x1, 1547 ; 0x615000
000000000000a4a0	add	x1, x1, #0x6c ; literal pool for: "text/xml"
000000000000a4a4	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000000a4a8	ldrsb	w8, [sp, #0x127]
000000000000a4ac	tbz	w8, #0x1f, 0xa4b8
000000000000a4b0	ldr	x0, [sp, #0x110]
000000000000a4b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a4b8	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
000000000000a4bc	ldr	x8, [x0]
000000000000a4c0	ldr	x9, [x8, #0x18]
000000000000a4c4	mov	x8, sp
000000000000a4c8	add	x1, sp, #0x50
000000000000a4cc	blr	x9
000000000000a4d0	ldr	w8, [sp]
000000000000a4d4	sub	w8, w8, #0x12c
000000000000a4d8	cmn	w8, #0x64
000000000000a4dc	b.lo	0xa72c
000000000000a4e0	adrp	x1, 1546 ; 0x614000
000000000000a4e4	add	x1, x1, #0xf31 ; literal pool for: "Lock-Token"
000000000000a4e8	add	x0, sp, #0x110
000000000000a4ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000a4f0	mov	x8, sp
000000000000a4f4	add	x21, x8, #0x8
000000000000a4f8	add	x1, sp, #0x110
000000000000a4fc	mov	x0, x21
000000000000a500	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000000a504	mov	x22, x0
000000000000a508	mov	x8, sp
000000000000a50c	add	x23, x8, #0x10
000000000000a510	ldrsb	w8, [sp, #0x127]
000000000000a514	tbz	w8, #0x1f, 0xa520
000000000000a518	ldr	x0, [sp, #0x110]
000000000000a51c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a520	cmp	x23, x22
000000000000a524	b.eq	0xa72c
000000000000a528	adrp	x1, 1546 ; 0x614000
000000000000a52c	add	x1, x1, #0xf31 ; literal pool for: "Lock-Token"
000000000000a530	add	x22, sp, #0x110
000000000000a534	add	x0, sp, #0x110
000000000000a538	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000a53c	str	x22, [sp, #0xc8]
000000000000a540	adrp	x2, 1648 ; 0x67a000
000000000000a544	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000000a548	add	x1, sp, #0x110
000000000000a54c	add	x3, sp, #0xc8
000000000000a550	sub	x4, x29, #0x68
000000000000a554	mov	x0, x21
000000000000a558	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000000a55c	add	x8, x19, #0x18
000000000000a560	add	x1, x0, #0x38
000000000000a564	mov	x0, x8
000000000000a568	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000000a56c	ldrsb	w8, [sp, #0x127]
000000000000a570	tbz	w8, #0x1f, 0xa57c
000000000000a574	ldr	x0, [sp, #0x110]
000000000000a578	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a57c	stp	xzr, xzr, [x29, #-0x68]
000000000000a580	stur	xzr, [x29, #-0x58]
000000000000a584	mov	w0, #0x20
000000000000a588	bl	0x5759bc ; symbol stub for: __Znwm
000000000000a58c	mov	x21, x0
000000000000a590	mov	w0, #0x60
000000000000a594	bl	0x5759bc ; symbol stub for: __Znwm
000000000000a598	str	x0, [x21, #0x8]
000000000000a59c	mov	x8, x0
000000000000a5a0	str	xzr, [x8, #0x38]!
000000000000a5a4	stp	x8, x8, [x0, #0x40]
000000000000a5a8	add	x8, x0, #0x50
000000000000a5ac	stp	x8, x8, [x0, #0x50]
000000000000a5b0	str	xzr, [x21, #0x18]
000000000000a5b4	mov	x8, sp
000000000000a5b8	add	x1, x8, #0x38
000000000000a5bc	stur	x21, [x29, #-0x50]
000000000000a5c0	add	x0, sp, #0x110
000000000000a5c4	mov	w2, #0x18
000000000000a5c8	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000000a5cc	add	x0, sp, #0x110
000000000000a5d0	sub	x1, x29, #0x68
000000000000a5d4	mov	w2, #0x0
000000000000a5d8	bl	__ZN5boost13property_tree10xml_parser8read_xmlINS0_11basic_ptreeINSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESA_NS4_4lessISA_EEEEEEvRNS4_13basic_istreamINT_8key_type10value_typeENS6_ISG_EEEERSF_i
000000000000a5dc	adrp	x1, 1547 ; 0x615000
000000000000a5e0	add	x1, x1, #0x90 ; literal pool for: "D:prop.D:lockdiscovery.D:activelock.D:timeout"
000000000000a5e4	add	x21, sp, #0xc8
000000000000a5e8	add	x0, sp, #0xc8
000000000000a5ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000a5f0	mov	w8, #0x2e
000000000000a5f4	strb	w8, [sp, #0xe0]
000000000000a5f8	ldrsb	w8, [sp, #0xdf]
000000000000a5fc	ldr	x9, [sp, #0xc8]
000000000000a600	cmp	w8, #0x0
000000000000a604	csel	x8, x9, x21, lt
000000000000a608	str	x8, [sp, #0xe8]
000000000000a60c	sub	x0, x29, #0x68
000000000000a610	add	x1, sp, #0xc8
000000000000a614	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE9get_childERKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEE
000000000000a618	add	x8, sp, #0xf0
000000000000a61c	bl	__ZNK5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE9get_valueIS8_NS0_13id_translatorIS8_EEEENS_9enable_ifINS0_6detail13is_translatorIT0_EET_E4typeESI_
000000000000a620	ldrsb	w8, [sp, #0xdf]
000000000000a624	tbz	w8, #0x1f, 0xa630
000000000000a628	ldr	x0, [sp, #0xc8]
000000000000a62c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a630	ldrb	w9, [sp, #0x107]
000000000000a634	sxtb	w8, w9
000000000000a638	ldr	x10, [sp, #0xf8]
000000000000a63c	cmp	w8, #0x0
000000000000a640	csel	x10, x10, x9, lt
000000000000a644	cbz	x10, 0xa6a8
000000000000a648	ldr	x9, [sp, #0xf0]
000000000000a64c	cmp	w8, #0x0
000000000000a650	add	x11, sp, #0xf0
000000000000a654	csel	x9, x9, x11, lt
000000000000a658	sub	x10, x10, #0x1
000000000000a65c	mov	w11, #0x6
000000000000a660	cmp	x10, #0x6
000000000000a664	csel	x10, x10, x11, lo
000000000000a668	add	x11, x10, #0x1
000000000000a66c	adrp	x12, 1547 ; 0x615000
000000000000a670	add	x12, x12, #0xbe ; literal pool for: "Second-"
000000000000a674	add	x10, x12, x11
000000000000a678	ldrb	w13, [x9]
000000000000a67c	ldrb	w14, [x12]
000000000000a680	cmp	w13, w14
000000000000a684	b.ne	0xa6a8
000000000000a688	add	x9, x9, #0x1
000000000000a68c	add	x12, x12, #0x1
000000000000a690	subs	x11, x11, #0x1
000000000000a694	b.ne	0xa678
000000000000a698	adrp	x9, 1547 ; 0x615000
000000000000a69c	add	x9, x9, #0xc5 ; literal pool for: ""
000000000000a6a0	cmp	x10, x9
000000000000a6a4	b.eq	0xa7f4
000000000000a6a8	mov	w22, #0x1
000000000000a6ac	tbz	w8, #0x7, 0xa6b8
000000000000a6b0	ldr	x0, [sp, #0xf0]
000000000000a6b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a6b8	adrp	x24, 1648 ; 0x67a000
000000000000a6bc	ldr	x24, [x24, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000000a6c0	ldr	x8, [x24]
000000000000a6c4	str	x8, [sp, #0x110]
000000000000a6c8	ldur	x8, [x8, #-0x18]
000000000000a6cc	add	x25, sp, #0x110
000000000000a6d0	ldp	x9, x10, [x24, #0x40]
000000000000a6d4	str	x9, [x25, x8]
000000000000a6d8	add	x21, x25, #0x18
000000000000a6dc	adrp	x8, 1648 ; 0x67a000
000000000000a6e0	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000000a6e4	add	x8, x8, #0x10
000000000000a6e8	stp	x10, x8, [sp, #0x120]
000000000000a6ec	ldrsb	w8, [sp, #0x17f]
000000000000a6f0	tbz	w8, #0x1f, 0xa6fc
000000000000a6f4	ldr	x0, [sp, #0x168]
000000000000a6f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a6fc	mov	x0, x21
000000000000a700	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000000a704	add	x1, x24, #0x8
000000000000a708	add	x0, sp, #0x110
000000000000a70c	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000000a710	add	x0, x25, #0x80
000000000000a714	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000000a718	sub	x0, x29, #0x68
000000000000a71c	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEED2Ev
000000000000a720	tbz	w22, #0x0, 0xa734
000000000000a724	str	wzr, [x19, #0x30]
000000000000a728	b	0xa754
000000000000a72c	mov	w19, #0x0
000000000000a730	b	0xa758
000000000000a734	lsr	w8, w23, #1
000000000000a738	str	w8, [x19, #0x30]
000000000000a73c	cmp	w23, #0x2
000000000000a740	b.lo	0xa754
000000000000a744	add	x0, x19, #0x38
000000000000a748	mov	w9, #0x3e8
000000000000a74c	mul	w1, w8, w9
000000000000a750	bl	__ZN11DelayedTask28PrimeWithDelayInMillisecondsEj
000000000000a754	mov	w19, #0x1
000000000000a758	ldrsb	w8, [sp, #0x4f]
000000000000a75c	tbz	w8, #0x1f, 0xa768
000000000000a760	ldr	x0, [sp, #0x38]
000000000000a764	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a768	ldrsb	w8, [sp, #0x37]
000000000000a76c	tbz	w8, #0x1f, 0xa778
000000000000a770	ldr	x0, [sp, #0x20]
000000000000a774	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a778	mov	x8, sp
000000000000a77c	add	x0, x8, #0x8
000000000000a780	ldr	x1, [sp, #0x10]
000000000000a784	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000000a788	ldr	x1, [sp, #0xa0]
000000000000a78c	mov	x0, x20
000000000000a790	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000000a794	ldrsb	w8, [sp, #0x97]
000000000000a798	tbz	w8, #0x1f, 0xa7a4
000000000000a79c	ldr	x0, [sp, #0x80]
000000000000a7a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 140 instructions)
```

### `WebDAVClient::ReadContentLength()`

- **符号原名**：`__ZN12WebDAVClient17ReadContentLengthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：190 行

```asm
000000000000a0c4	sub	sp, sp, #0x110
000000000000a0c8	stp	x22, x21, [sp, #0xe0]
000000000000a0cc	stp	x20, x19, [sp, #0xf0]
000000000000a0d0	stp	x29, x30, [sp, #0x100]
000000000000a0d4	add	x29, sp, #0x100
000000000000a0d8	mov	x19, x0
000000000000a0dc	add	x0, x0, #0x8
000000000000a0e0	add	x8, sp, #0x20
000000000000a0e4	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
000000000000a0e8	add	x0, sp, #0x70
000000000000a0ec	add	x1, sp, #0x20
000000000000a0f0	bl	0x57373c ; symbol stub for: __ZN11HTTPService7RequestC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000000a0f4	ldrsb	w8, [sp, #0x37]
000000000000a0f8	tbz	w8, #0x1f, 0xa104
000000000000a0fc	ldr	x0, [sp, #0x20]
000000000000a100	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a104	add	x8, sp, #0x70
000000000000a108	add	x0, x8, #0x18
000000000000a10c	adrp	x1, 1546 ; 0x614000
000000000000a110	add	x1, x1, #0xf87 ; literal pool for: "HEAD"
000000000000a114	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000000a118	ldrsb	w8, [x19, #0x2f]
000000000000a11c	tbnz	w8, #0x1f, 0xa12c
000000000000a120	and	x8, x8, #0xff
000000000000a124	cbnz	x8, 0xa134
000000000000a128	b	0xa188
000000000000a12c	ldr	x8, [x19, #0x20]
000000000000a130	cbz	x8, 0xa188
000000000000a134	adrp	x1, 1546 ; 0x614000
000000000000a138	add	x1, x1, #0xf31 ; literal pool for: "Lock-Token"
000000000000a13c	add	x20, sp, #0x20
000000000000a140	add	x0, sp, #0x20
000000000000a144	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000a148	add	x8, sp, #0x70
000000000000a14c	add	x0, x8, #0x48
000000000000a150	str	x20, [sp, #0x8]
000000000000a154	adrp	x2, 1648 ; 0x67a000
000000000000a158	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000000a15c	add	x1, sp, #0x20
000000000000a160	add	x3, sp, #0x8
000000000000a164	sub	x4, x29, #0x28
000000000000a168	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000000a16c	add	x1, x19, #0x18
000000000000a170	add	x0, x0, #0x38
000000000000a174	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000000a178	ldrsb	w8, [sp, #0x37]
000000000000a17c	tbz	w8, #0x1f, 0xa188
000000000000a180	ldr	x0, [sp, #0x20]
000000000000a184	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a188	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
000000000000a18c	ldr	x8, [x0]
000000000000a190	ldr	x9, [x8, #0x18]
000000000000a194	add	x8, sp, #0x20
000000000000a198	add	x1, sp, #0x70
000000000000a19c	blr	x9
000000000000a1a0	ldr	w8, [sp, #0x20]
000000000000a1a4	sub	w8, w8, #0x12c
000000000000a1a8	cmn	w8, #0x65
000000000000a1ac	b.ls	0xa2d8
000000000000a1b0	adrp	x1, 1546 ; 0x614000
000000000000a1b4	add	x1, x1, #0xfbc ; literal pool for: "Content-Length"
000000000000a1b8	add	x0, sp, #0x8
000000000000a1bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000a1c0	add	x8, sp, #0x20
000000000000a1c4	add	x19, x8, #0x8
000000000000a1c8	add	x1, sp, #0x8
000000000000a1cc	mov	x0, x19
000000000000a1d0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000000a1d4	mov	x20, x0
000000000000a1d8	add	x8, sp, #0x20
000000000000a1dc	add	x21, x8, #0x10
000000000000a1e0	ldrsb	w8, [sp, #0x1f]
000000000000a1e4	tbz	w8, #0x1f, 0xa1f0
000000000000a1e8	ldr	x0, [sp, #0x8]
000000000000a1ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a1f0	cmp	x21, x20
000000000000a1f4	b.eq	0xa2f4
000000000000a1f8	adrp	x1, 1546 ; 0x614000
000000000000a1fc	add	x1, x1, #0xfbc ; literal pool for: "Content-Length"
000000000000a200	add	x20, sp, #0x8
000000000000a204	add	x0, sp, #0x8
000000000000a208	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000a20c	stur	x20, [x29, #-0x28]
000000000000a210	adrp	x2, 1648 ; 0x67a000
000000000000a214	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000000a218	add	x1, sp, #0x8
000000000000a21c	sub	x3, x29, #0x28
000000000000a220	sub	x4, x29, #0x30
000000000000a224	mov	x0, x19
000000000000a228	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000000a22c	ldr	x8, [x0, #0x38]!
000000000000a230	ldrsb	w9, [x0, #0x17]
000000000000a234	cmp	w9, #0x0
000000000000a238	csel	x0, x8, x0, lt
000000000000a23c	bl	0x5741a4 ; symbol stub for: __ZN2cs10csStrToIntEPKc
000000000000a240	mov	x20, x0
000000000000a244	ldrsb	w8, [sp, #0x1f]
000000000000a248	tbz	w8, #0x1f, 0xa254
000000000000a24c	ldr	x0, [sp, #0x8]
000000000000a250	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a254	ldrsb	w8, [sp, #0x6f]
000000000000a258	tbz	w8, #0x1f, 0xa264
000000000000a25c	ldr	x0, [sp, #0x58]
000000000000a260	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a264	ldrsb	w8, [sp, #0x57]
000000000000a268	tbz	w8, #0x1f, 0xa274
000000000000a26c	ldr	x0, [sp, #0x40]
000000000000a270	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a274	ldr	x1, [sp, #0x30]
000000000000a278	mov	x0, x19
000000000000a27c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000000a280	add	x8, sp, #0x70
000000000000a284	add	x0, x8, #0x48
000000000000a288	ldr	x1, [sp, #0xc0]
000000000000a28c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000000a290	ldrsb	w8, [sp, #0xb7]
000000000000a294	tbz	w8, #0x1f, 0xa2a0
000000000000a298	ldr	x0, [sp, #0xa0]
000000000000a29c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a2a0	ldrsb	w8, [sp, #0x9f]
000000000000a2a4	tbz	w8, #0x1f, 0xa2b0
000000000000a2a8	ldr	x0, [sp, #0x88]
000000000000a2ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a2b0	ldrsb	w8, [sp, #0x87]
000000000000a2b4	tbz	w8, #0x1f, 0xa2c0
000000000000a2b8	ldr	x0, [sp, #0x70]
000000000000a2bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a2c0	sxtw	x0, w20
000000000000a2c4	ldp	x29, x30, [sp, #0x100]
000000000000a2c8	ldp	x20, x19, [sp, #0xf0]
000000000000a2cc	ldp	x22, x21, [sp, #0xe0]
000000000000a2d0	add	sp, sp, #0x110
000000000000a2d4	ret
000000000000a2d8	mov	w0, #0x10
000000000000a2dc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000000a2e0	mov	x20, x0
000000000000a2e4	adrp	x1, 1546 ; 0x614000
000000000000a2e8	add	x1, x1, #0xf8c ; literal pool for: "Unable to read the content size from the server"
000000000000a2ec	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000000a2f0	b	0xa30c
000000000000a2f4	mov	w0, #0x10
000000000000a2f8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000000a2fc	mov	x20, x0
000000000000a300	adrp	x1, 1546 ; 0x614000
000000000000a304	add	x1, x1, #0xf8c ; literal pool for: "Unable to read the content size from the server"
000000000000a308	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000000a30c	adrp	x1, 1648 ; 0x67a000
000000000000a310	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000000a314	adrp	x2, 1648 ; 0x67a000
000000000000a318	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000000a31c	mov	x0, x20
000000000000a320	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000000a324	brk	#0x1
000000000000a328	b	0xa32c
000000000000a32c	mov	x19, x0
000000000000a330	mov	x0, x20
000000000000a334	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000000a338	b	0xa39c
000000000000a33c	b	0xa3a8
000000000000a340	b	0xa34c
000000000000a344	b	0xa388
000000000000a348	b	0xa34c
000000000000a34c	mov	x19, x0
000000000000a350	b	0xa39c
000000000000a354	b	0xa3a8
000000000000a358	mov	x19, x0
000000000000a35c	ldrsb	w8, [sp, #0x37]
000000000000a360	tbz	w8, #0x1f, 0xa3b4
000000000000a364	ldr	x0, [sp, #0x20]
000000000000a368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a36c	b	0xa3b4
000000000000a370	mov	x19, x0
000000000000a374	ldrsb	w8, [sp, #0x37]
000000000000a378	tbz	w8, #0x1f, 0xa3ac
000000000000a37c	ldr	x0, [sp, #0x20]
000000000000a380	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a384	b	0xa3ac
000000000000a388	mov	x19, x0
000000000000a38c	ldrsb	w8, [sp, #0x1f]
000000000000a390	tbz	w8, #0x1f, 0xa39c
000000000000a394	ldr	x0, [sp, #0x8]
000000000000a398	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a39c	add	x0, sp, #0x20
000000000000a3a0	bl	__ZN11HTTPService8ResponseD1Ev
000000000000a3a4	b	0xa3ac
000000000000a3a8	mov	x19, x0
000000000000a3ac	add	x0, sp, #0x70
000000000000a3b0	bl	__ZN11HTTPService7RequestD1Ev
000000000000a3b4	mov	x0, x19
000000000000a3b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `WebDAVClient::RefreshLock()`

- **符号原名**：`__ZN12WebDAVClient11RefreshLockEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
00000000000096e0	sub	sp, sp, #0x130
00000000000096e4	stp	x22, x21, [sp, #0x100]
00000000000096e8	stp	x20, x19, [sp, #0x110]
00000000000096ec	stp	x29, x30, [sp, #0x120]
00000000000096f0	add	x29, sp, #0x120
00000000000096f4	mov	x19, x0
00000000000096f8	add	x0, x0, #0x8
00000000000096fc	add	x8, sp, #0x70
0000000000009700	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
0000000000009704	add	x0, sp, #0x90
0000000000009708	add	x1, sp, #0x70
000000000000970c	bl	0x57373c ; symbol stub for: __ZN11HTTPService7RequestC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000009710	ldrsb	w8, [sp, #0x87]
0000000000009714	tbz	w8, #0x1f, 0x9720
0000000000009718	ldr	x0, [sp, #0x70]
000000000000971c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009720	add	x8, sp, #0x90
0000000000009724	add	x0, x8, #0x18
0000000000009728	adrp	x1, 1548 ; 0x615000
000000000000972c	add	x1, x1, #0x67 ; literal pool for: "LOCK"
0000000000009730	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000009734	add	x1, x19, #0x18
0000000000009738	adrp	x0, 1548 ; 0x615000
000000000000973c	add	x0, x0, #0x82 ; literal pool for: "("
0000000000009740	add	x8, sp, #0x58
0000000000009744	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000009748	adrp	x1, 1548 ; 0x615000
000000000000974c	add	x1, x1, #0x84 ; literal pool for: ")"
0000000000009750	add	x0, sp, #0x58
0000000000009754	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000009758	ldr	q0, [x0]
000000000000975c	ldr	x8, [x0, #0x10]
0000000000009760	str	x8, [sp, #0x80]
0000000000009764	str	q0, [sp, #0x70]
0000000000009768	stp	xzr, xzr, [x0, #0x8]
000000000000976c	str	xzr, [x0]
0000000000009770	ldrsb	w8, [sp, #0x6f]
0000000000009774	tbz	w8, #0x1f, 0x9780
0000000000009778	ldr	x0, [sp, #0x58]
000000000000977c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009780	adrp	x1, 1548 ; 0x615000
0000000000009784	add	x1, x1, #0x86 ; literal pool for: "If"
0000000000009788	add	x21, sp, #0x58
000000000000978c	add	x0, sp, #0x58
0000000000009790	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000009794	add	x8, sp, #0x90
0000000000009798	add	x20, x8, #0x48
000000000000979c	stur	x21, [x29, #-0x28]
00000000000097a0	adrp	x2, 1649 ; 0x67a000
00000000000097a4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000097a8	add	x1, sp, #0x58
00000000000097ac	sub	x3, x29, #0x28
00000000000097b0	sub	x4, x29, #0x30
00000000000097b4	mov	x0, x20
00000000000097b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000000097bc	add	x0, x0, #0x38
00000000000097c0	add	x1, sp, #0x70
00000000000097c4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000097c8	ldrsb	w8, [sp, #0x6f]
00000000000097cc	tbz	w8, #0x1f, 0x97d8
00000000000097d0	ldr	x0, [sp, #0x58]
00000000000097d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000097d8	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
00000000000097dc	ldr	x8, [x0]
00000000000097e0	ldr	x9, [x8, #0x18]
00000000000097e4	add	x8, sp, #0x8
00000000000097e8	add	x1, sp, #0x90
00000000000097ec	blr	x9
00000000000097f0	ldrsb	w8, [sp, #0x57]
00000000000097f4	tbz	w8, #0x1f, 0x9800
00000000000097f8	ldr	x0, [sp, #0x40]
00000000000097fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009800	ldrsb	w8, [sp, #0x3f]
0000000000009804	tbz	w8, #0x1f, 0x9810
0000000000009808	ldr	x0, [sp, #0x28]
000000000000980c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009810	add	x8, sp, #0x8
0000000000009814	add	x0, x8, #0x8
0000000000009818	ldr	x1, [sp, #0x18]
000000000000981c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009820	ldr	w8, [x19, #0x30]
0000000000009824	cbz	w8, 0x9838
0000000000009828	add	x0, x19, #0x38
000000000000982c	mov	w9, #0x3e8
0000000000009830	mul	w1, w8, w9
0000000000009834	bl	__ZN11DelayedTask28PrimeWithDelayInMillisecondsEj
0000000000009838	ldrsb	w8, [sp, #0x87]
000000000000983c	tbz	w8, #0x1f, 0x9848
0000000000009840	ldr	x0, [sp, #0x70]
0000000000009844	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009848	ldr	x1, [sp, #0xe0]
000000000000984c	mov	x0, x20
0000000000009850	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009854	ldrsb	w8, [sp, #0xd7]
0000000000009858	tbz	w8, #0x1f, 0x9864
000000000000985c	ldr	x0, [sp, #0xc0]
0000000000009860	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009864	ldrsb	w8, [sp, #0xbf]
0000000000009868	tbz	w8, #0x1f, 0x9874
000000000000986c	ldr	x0, [sp, #0xa8]
0000000000009870	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009874	ldrsb	w8, [sp, #0xa7]
0000000000009878	tbz	w8, #0x1f, 0x9884
000000000000987c	ldr	x0, [sp, #0x90]
0000000000009880	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009884	ldp	x29, x30, [sp, #0x120]
0000000000009888	ldp	x20, x19, [sp, #0x110]
000000000000988c	ldp	x22, x21, [sp, #0x100]
0000000000009890	add	sp, sp, #0x130
0000000000009894	ret
0000000000009898	b	0x98e0
000000000000989c	mov	x19, x0
00000000000098a0	ldrsb	w8, [sp, #0x6f]
00000000000098a4	tbz	w8, #0x1f, 0x990c
00000000000098a8	ldr	x0, [sp, #0x58]
00000000000098ac	b	0x9908
00000000000098b0	b	0x98b4
00000000000098b4	mov	x19, x0
00000000000098b8	b	0x990c
00000000000098bc	mov	x19, x0
00000000000098c0	ldrsb	w8, [sp, #0x87]
00000000000098c4	tbz	w8, #0x1f, 0x9914
00000000000098c8	ldr	x0, [sp, #0x70]
00000000000098cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000098d0	b	0x9914
00000000000098d4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000000098d8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000098dc	b	0x9820
00000000000098e0	mov	x19, x0
00000000000098e4	b	0x98fc
00000000000098e8	mov	x19, x0
00000000000098ec	ldrsb	w8, [sp, #0x6f]
00000000000098f0	tbz	w8, #0x1f, 0x98fc
00000000000098f4	ldr	x0, [sp, #0x58]
00000000000098f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000098fc	ldrsb	w8, [sp, #0x87]
0000000000009900	tbz	w8, #0x1f, 0x990c
0000000000009904	ldr	x0, [sp, #0x70]
0000000000009908	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000990c	add	x0, sp, #0x90
0000000000009910	bl	__ZN11HTTPService7RequestD1Ev
0000000000009914	mov	x0, x19
0000000000009918	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `WebDAVClient::WriteData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12WebDAVClient9WriteDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：140 行

```asm
0000000000009e94	sub	sp, sp, #0xf0
0000000000009e98	stp	x22, x21, [sp, #0xc0]
0000000000009e9c	stp	x20, x19, [sp, #0xd0]
0000000000009ea0	stp	x29, x30, [sp, #0xe0]
0000000000009ea4	add	x29, sp, #0xe0
0000000000009ea8	mov	x20, x1
0000000000009eac	mov	x19, x0
0000000000009eb0	mov	x21, x0
0000000000009eb4	ldr	x8, [x21], #0x8
0000000000009eb8	ldr	x8, [x8, #0x30]
0000000000009ebc	blr	x8
0000000000009ec0	mov	x8, sp
0000000000009ec4	mov	x0, x21
0000000000009ec8	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
0000000000009ecc	add	x0, sp, #0x50
0000000000009ed0	mov	x1, sp
0000000000009ed4	bl	0x57373c ; symbol stub for: __ZN11HTTPService7RequestC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000009ed8	ldrsb	w8, [sp, #0x17]
0000000000009edc	tbz	w8, #0x1f, 0x9ee8
0000000000009ee0	ldr	x0, [sp]
0000000000009ee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009ee8	add	x21, sp, #0x50
0000000000009eec	add	x0, x21, #0x18
0000000000009ef0	adrp	x1, 1547 ; 0x614000
0000000000009ef4	add	x1, x1, #0xf60 ; literal pool for: "PUT"
0000000000009ef8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000009efc	add	x0, x21, #0x30
0000000000009f00	mov	x1, x20
0000000000009f04	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000009f08	ldrsb	w8, [x19, #0x2f]
0000000000009f0c	tbnz	w8, #0x1f, 0x9f1c
0000000000009f10	and	x8, x8, #0xff
0000000000009f14	cbnz	x8, 0x9f24
0000000000009f18	b	0x9f78
0000000000009f1c	ldr	x8, [x19, #0x20]
0000000000009f20	cbz	x8, 0x9f78
0000000000009f24	adrp	x1, 1547 ; 0x614000
0000000000009f28	add	x1, x1, #0xf31 ; literal pool for: "Lock-Token"
0000000000009f2c	mov	x20, sp
0000000000009f30	mov	x0, sp
0000000000009f34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000009f38	add	x8, sp, #0x50
0000000000009f3c	add	x0, x8, #0x48
0000000000009f40	stur	x20, [x29, #-0x28]
0000000000009f44	adrp	x2, 1649 ; 0x67a000
0000000000009f48	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000009f4c	mov	x1, sp
0000000000009f50	sub	x3, x29, #0x28
0000000000009f54	sub	x4, x29, #0x30
0000000000009f58	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000009f5c	add	x1, x19, #0x18
0000000000009f60	add	x0, x0, #0x38
0000000000009f64	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000009f68	ldrsb	w8, [sp, #0x17]
0000000000009f6c	tbz	w8, #0x1f, 0x9f78
0000000000009f70	ldr	x0, [sp]
0000000000009f74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009f78	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
0000000000009f7c	ldr	x8, [x0]
0000000000009f80	ldr	x9, [x8, #0x18]
0000000000009f84	mov	x8, sp
0000000000009f88	add	x1, sp, #0x50
0000000000009f8c	blr	x9
0000000000009f90	ldr	w8, [sp]
0000000000009f94	sub	w8, w8, #0x12c
0000000000009f98	cmn	w8, #0x65
0000000000009f9c	b.ls	0xa024
0000000000009fa0	ldrsb	w8, [sp, #0x4f]
0000000000009fa4	tbz	w8, #0x1f, 0x9fb0
0000000000009fa8	ldr	x0, [sp, #0x38]
0000000000009fac	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009fb0	ldrsb	w8, [sp, #0x37]
0000000000009fb4	tbz	w8, #0x1f, 0x9fc0
0000000000009fb8	ldr	x0, [sp, #0x20]
0000000000009fbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009fc0	mov	x8, sp
0000000000009fc4	add	x0, x8, #0x8
0000000000009fc8	ldr	x1, [sp, #0x10]
0000000000009fcc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009fd0	add	x8, sp, #0x50
0000000000009fd4	add	x0, x8, #0x48
0000000000009fd8	ldr	x1, [sp, #0xa0]
0000000000009fdc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009fe0	ldrsb	w8, [sp, #0x97]
0000000000009fe4	tbz	w8, #0x1f, 0x9ff0
0000000000009fe8	ldr	x0, [sp, #0x80]
0000000000009fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009ff0	ldrsb	w8, [sp, #0x7f]
0000000000009ff4	tbz	w8, #0x1f, 0xa000
0000000000009ff8	ldr	x0, [sp, #0x68]
0000000000009ffc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a000	ldrsb	w8, [sp, #0x67]
000000000000a004	tbz	w8, #0x1f, 0xa010
000000000000a008	ldr	x0, [sp, #0x50]
000000000000a00c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a010	ldp	x29, x30, [sp, #0xe0]
000000000000a014	ldp	x20, x19, [sp, #0xd0]
000000000000a018	ldp	x22, x21, [sp, #0xc0]
000000000000a01c	add	sp, sp, #0xf0
000000000000a020	ret
000000000000a024	mov	w0, #0x10
000000000000a028	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000000a02c	mov	x20, x0
000000000000a030	adrp	x1, 1546 ; 0x614000
000000000000a034	add	x1, x1, #0xf64 ; literal pool for: "Unable to write data to the server"
000000000000a038	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000000a03c	adrp	x1, 1648 ; 0x67a000
000000000000a040	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000000a044	adrp	x2, 1648 ; 0x67a000
000000000000a048	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000000a04c	mov	x0, x20
000000000000a050	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000000a054	brk	#0x1
000000000000a058	mov	x19, x0
000000000000a05c	b	0xa06c
000000000000a060	mov	x19, x0
000000000000a064	mov	x0, x20
000000000000a068	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000000a06c	mov	x0, sp
000000000000a070	bl	__ZN11HTTPService8ResponseD1Ev
000000000000a074	b	0xa0b4
000000000000a078	b	0xa0b0
000000000000a07c	mov	x19, x0
000000000000a080	ldrsb	w8, [sp, #0x17]
000000000000a084	tbz	w8, #0x1f, 0xa0bc
000000000000a088	ldr	x0, [sp]
000000000000a08c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a090	b	0xa0bc
000000000000a094	mov	x19, x0
000000000000a098	ldrsb	w8, [sp, #0x17]
000000000000a09c	tbz	w8, #0x1f, 0xa0b4
000000000000a0a0	ldr	x0, [sp]
000000000000a0a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000000a0a8	b	0xa0b4
000000000000a0ac	b	0xa0b0
000000000000a0b0	mov	x19, x0
000000000000a0b4	add	x0, sp, #0x50
000000000000a0b8	bl	__ZN11HTTPService7RequestD1Ev
000000000000a0bc	mov	x0, x19
000000000000a0c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `WebDAVClient::ReadData()`

- **符号原名**：`__ZN12WebDAVClient8ReadDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
0000000000009b40	sub	sp, sp, #0xf0
0000000000009b44	stp	x22, x21, [sp, #0xc0]
0000000000009b48	stp	x20, x19, [sp, #0xd0]
0000000000009b4c	stp	x29, x30, [sp, #0xe0]
0000000000009b50	add	x29, sp, #0xe0
0000000000009b54	mov	x20, x0
0000000000009b58	mov	x19, x8
0000000000009b5c	add	x0, x0, #0x8
0000000000009b60	mov	x8, sp
0000000000009b64	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
0000000000009b68	add	x0, sp, #0x50
0000000000009b6c	mov	x1, sp
0000000000009b70	bl	0x57373c ; symbol stub for: __ZN11HTTPService7RequestC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000009b74	ldrsb	w8, [sp, #0x17]
0000000000009b78	tbz	w8, #0x1f, 0x9b84
0000000000009b7c	ldr	x0, [sp]
0000000000009b80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009b84	ldrsb	w8, [x20, #0x2f]
0000000000009b88	tbnz	w8, #0x1f, 0x9b98
0000000000009b8c	and	x8, x8, #0xff
0000000000009b90	cbnz	x8, 0x9ba0
0000000000009b94	b	0x9bf4
0000000000009b98	ldr	x8, [x20, #0x20]
0000000000009b9c	cbz	x8, 0x9bf4
0000000000009ba0	adrp	x1, 1547 ; 0x614000
0000000000009ba4	add	x1, x1, #0xf31 ; literal pool for: "Lock-Token"
0000000000009ba8	mov	x21, sp
0000000000009bac	mov	x0, sp
0000000000009bb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000009bb4	add	x8, sp, #0x50
0000000000009bb8	add	x0, x8, #0x48
0000000000009bbc	stur	x21, [x29, #-0x28]
0000000000009bc0	adrp	x2, 1649 ; 0x67a000
0000000000009bc4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000009bc8	mov	x1, sp
0000000000009bcc	sub	x3, x29, #0x28
0000000000009bd0	sub	x4, x29, #0x30
0000000000009bd4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000009bd8	add	x1, x20, #0x18
0000000000009bdc	add	x0, x0, #0x38
0000000000009be0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000009be4	ldrsb	w8, [sp, #0x17]
0000000000009be8	tbz	w8, #0x1f, 0x9bf4
0000000000009bec	ldr	x0, [sp]
0000000000009bf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009bf4	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
0000000000009bf8	ldr	x8, [x0]
0000000000009bfc	ldr	x9, [x8, #0x18]
0000000000009c00	mov	x8, sp
0000000000009c04	add	x1, sp, #0x50
0000000000009c08	blr	x9
0000000000009c0c	ldr	w8, [sp]
0000000000009c10	sub	w8, w8, #0x12c
0000000000009c14	cmn	w8, #0x65
0000000000009c18	b.ls	0x9ccc
0000000000009c1c	ldrsb	w8, [sp, #0x4f]
0000000000009c20	tbnz	w8, #0x1f, 0x9c3c
0000000000009c24	mov	x8, sp
0000000000009c28	ldr	q0, [x8, #0x38]!
0000000000009c2c	str	q0, [x19]
0000000000009c30	ldr	x8, [x8, #0x10]
0000000000009c34	str	x8, [x19, #0x10]
0000000000009c38	b	0x9c58
0000000000009c3c	ldp	x1, x2, [sp, #0x38]
0000000000009c40	mov	x0, x19
0000000000009c44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000009c48	ldrsb	w8, [sp, #0x4f]
0000000000009c4c	tbz	w8, #0x1f, 0x9c58
0000000000009c50	ldr	x0, [sp, #0x38]
0000000000009c54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009c58	ldrsb	w8, [sp, #0x37]
0000000000009c5c	tbz	w8, #0x1f, 0x9c68
0000000000009c60	ldr	x0, [sp, #0x20]
0000000000009c64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009c68	mov	x8, sp
0000000000009c6c	add	x0, x8, #0x8
0000000000009c70	ldr	x1, [sp, #0x10]
0000000000009c74	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009c78	add	x8, sp, #0x50
0000000000009c7c	add	x0, x8, #0x48
0000000000009c80	ldr	x1, [sp, #0xa0]
0000000000009c84	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009c88	ldrsb	w8, [sp, #0x97]
0000000000009c8c	tbz	w8, #0x1f, 0x9c98
0000000000009c90	ldr	x0, [sp, #0x80]
0000000000009c94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009c98	ldrsb	w8, [sp, #0x7f]
0000000000009c9c	tbz	w8, #0x1f, 0x9ca8
0000000000009ca0	ldr	x0, [sp, #0x68]
0000000000009ca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009ca8	ldrsb	w8, [sp, #0x67]
0000000000009cac	tbz	w8, #0x1f, 0x9cb8
0000000000009cb0	ldr	x0, [sp, #0x50]
0000000000009cb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009cb8	ldp	x29, x30, [sp, #0xe0]
0000000000009cbc	ldp	x20, x19, [sp, #0xd0]
0000000000009cc0	ldp	x22, x21, [sp, #0xc0]
0000000000009cc4	add	sp, sp, #0xf0
0000000000009cc8	ret
0000000000009ccc	mov	w0, #0x10
0000000000009cd0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000009cd4	mov	x20, x0
0000000000009cd8	adrp	x1, 1547 ; 0x614000
0000000000009cdc	add	x1, x1, #0xf3c ; literal pool for: "Unable to read data from the server"
0000000000009ce0	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000009ce4	adrp	x1, 1649 ; 0x67a000
0000000000009ce8	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000009cec	adrp	x2, 1649 ; 0x67a000
0000000000009cf0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000009cf4	mov	x0, x20
0000000000009cf8	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000009cfc	brk	#0x1
0000000000009d00	mov	x19, x0
0000000000009d04	mov	x0, x20
0000000000009d08	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000009d0c	b	0x9d18
0000000000009d10	b	0x9d54
0000000000009d14	mov	x19, x0
0000000000009d18	mov	x0, sp
0000000000009d1c	bl	__ZN11HTTPService8ResponseD1Ev
0000000000009d20	b	0x9d58
0000000000009d24	mov	x19, x0
0000000000009d28	ldrsb	w8, [sp, #0x17]
0000000000009d2c	tbz	w8, #0x1f, 0x9d60
0000000000009d30	ldr	x0, [sp]
0000000000009d34	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009d38	b	0x9d60
0000000000009d3c	mov	x19, x0
0000000000009d40	ldrsb	w8, [sp, #0x17]
0000000000009d44	tbz	w8, #0x1f, 0x9d58
0000000000009d48	ldr	x0, [sp]
0000000000009d4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009d50	b	0x9d58
0000000000009d54	mov	x19, x0
0000000000009d58	add	x0, sp, #0x50
0000000000009d5c	bl	__ZN11HTTPService7RequestD1Ev
0000000000009d60	mov	x0, x19
0000000000009d64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `WebDAVClient::ReleaseLock()`

- **符号原名**：`__ZN12WebDAVClient11ReleaseLockEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
0000000000009980	sub	sp, sp, #0x110
0000000000009984	stp	x22, x21, [sp, #0xe0]
0000000000009988	stp	x20, x19, [sp, #0xf0]
000000000000998c	stp	x29, x30, [sp, #0x100]
0000000000009990	add	x29, sp, #0x100
0000000000009994	mov	x20, x0
0000000000009998	ldrsb	w8, [x0, #0x2f]
000000000000999c	tbnz	w8, #0x1f, 0x99ac
00000000000099a0	and	x8, x8, #0xff
00000000000099a4	cbnz	x8, 0x99b4
00000000000099a8	b	0x9acc
00000000000099ac	ldr	x8, [x20, #0x20]
00000000000099b0	cbz	x8, 0x9acc
00000000000099b4	add	x0, x20, #0x8
00000000000099b8	add	x8, sp, #0x58
00000000000099bc	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
00000000000099c0	add	x0, sp, #0x70
00000000000099c4	add	x1, sp, #0x58
00000000000099c8	bl	0x57373c ; symbol stub for: __ZN11HTTPService7RequestC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000099cc	ldrsb	w8, [sp, #0x6f]
00000000000099d0	tbz	w8, #0x1f, 0x99dc
00000000000099d4	ldr	x0, [sp, #0x58]
00000000000099d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000099dc	add	x8, sp, #0x70
00000000000099e0	add	x0, x8, #0x18
00000000000099e4	adrp	x1, 1548 ; 0x615000
00000000000099e8	add	x1, x1, #0x89 ; literal pool for: "UNLOCK"
00000000000099ec	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000000099f0	adrp	x1, 1547 ; 0x614000
00000000000099f4	add	x1, x1, #0xf31 ; literal pool for: "Lock-Token"
00000000000099f8	add	x21, sp, #0x58
00000000000099fc	add	x0, sp, #0x58
0000000000009a00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000009a04	add	x8, sp, #0x70
0000000000009a08	add	x19, x8, #0x48
0000000000009a0c	stur	x21, [x29, #-0x28]
0000000000009a10	adrp	x2, 1649 ; 0x67a000
0000000000009a14	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000009a18	add	x1, sp, #0x58
0000000000009a1c	sub	x3, x29, #0x28
0000000000009a20	sub	x4, x29, #0x30
0000000000009a24	mov	x0, x19
0000000000009a28	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000009a2c	add	x1, x20, #0x18
0000000000009a30	add	x0, x0, #0x38
0000000000009a34	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000009a38	ldrsb	w8, [sp, #0x6f]
0000000000009a3c	tbz	w8, #0x1f, 0x9a48
0000000000009a40	ldr	x0, [sp, #0x58]
0000000000009a44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009a48	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
0000000000009a4c	ldr	x8, [x0]
0000000000009a50	ldr	x9, [x8, #0x18]
0000000000009a54	add	x8, sp, #0x8
0000000000009a58	add	x1, sp, #0x70
0000000000009a5c	blr	x9
0000000000009a60	ldrsb	w8, [sp, #0x57]
0000000000009a64	tbz	w8, #0x1f, 0x9a70
0000000000009a68	ldr	x0, [sp, #0x40]
0000000000009a6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009a70	ldrsb	w8, [sp, #0x3f]
0000000000009a74	tbz	w8, #0x1f, 0x9a80
0000000000009a78	ldr	x0, [sp, #0x28]
0000000000009a7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009a80	add	x8, sp, #0x8
0000000000009a84	add	x0, x8, #0x8
0000000000009a88	ldr	x1, [sp, #0x18]
0000000000009a8c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009a90	ldr	x1, [sp, #0xc0]
0000000000009a94	mov	x0, x19
0000000000009a98	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009a9c	ldrsb	w8, [sp, #0xb7]
0000000000009aa0	tbz	w8, #0x1f, 0x9aac
0000000000009aa4	ldr	x0, [sp, #0xa0]
0000000000009aa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009aac	ldrsb	w8, [sp, #0x9f]
0000000000009ab0	tbz	w8, #0x1f, 0x9abc
0000000000009ab4	ldr	x0, [sp, #0x88]
0000000000009ab8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009abc	ldrsb	w8, [sp, #0x87]
0000000000009ac0	tbz	w8, #0x1f, 0x9acc
0000000000009ac4	ldr	x0, [sp, #0x70]
0000000000009ac8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009acc	ldp	x29, x30, [sp, #0x100]
0000000000009ad0	ldp	x20, x19, [sp, #0xf0]
0000000000009ad4	ldp	x22, x21, [sp, #0xe0]
0000000000009ad8	add	sp, sp, #0x110
0000000000009adc	ret
0000000000009ae0	b	0x9b14
0000000000009ae4	mov	x19, x0
0000000000009ae8	ldrsb	w8, [sp, #0x6f]
0000000000009aec	tbz	w8, #0x1f, 0x9b20
0000000000009af0	ldr	x0, [sp, #0x58]
0000000000009af4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009af8	b	0x9b20
0000000000009afc	mov	x19, x0
0000000000009b00	ldrsb	w8, [sp, #0x6f]
0000000000009b04	tbz	w8, #0x1f, 0x9b18
0000000000009b08	ldr	x0, [sp, #0x58]
0000000000009b0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009b10	b	0x9b18
0000000000009b14	mov	x19, x0
0000000000009b18	add	x0, sp, #0x70
0000000000009b1c	bl	__ZN11HTTPService7RequestD1Ev
0000000000009b20	mov	x0, x19
0000000000009b24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `WebDAVClient::WebDAVClient(URL const&)`

- **符号原名**：`__ZN12WebDAVClientC2ERK3URL`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
0000000000009598	sub	sp, sp, #0x60
000000000000959c	stp	x22, x21, [sp, #0x30]
00000000000095a0	stp	x20, x19, [sp, #0x40]
00000000000095a4	stp	x29, x30, [sp, #0x50]
00000000000095a8	add	x29, sp, #0x50
00000000000095ac	mov	x19, x0
00000000000095b0	adrp	x8, 1649 ; 0x67a000
00000000000095b4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000095b8	ldr	x8, [x8]
00000000000095bc	str	x8, [sp, #0x28]
00000000000095c0	adrp	x8, 1650 ; 0x67b000
00000000000095c4	add	x8, x8, #0xb30
00000000000095c8	mov	x20, x0
00000000000095cc	str	x8, [x20], #0x8
00000000000095d0	mov	x0, x20
00000000000095d4	bl	0x574468 ; symbol stub for: __ZN3URLC1ERKS_
00000000000095d8	mov	x22, x19
00000000000095dc	str	xzr, [x22, #0x18]!
00000000000095e0	str	wzr, [x22, #0x18]
00000000000095e4	stp	xzr, xzr, [x22, #0x8]
00000000000095e8	mov	w0, #0x20
00000000000095ec	bl	0x5759bc ; symbol stub for: __Znwm
00000000000095f0	add	x8, x19, #0x38
00000000000095f4	adrp	x9, 1650 ; 0x67b000
00000000000095f8	add	x9, x9, #0xee8
00000000000095fc	adrp	x10, 0 ; 0x9000
0000000000009600	add	x10, x10, #0x6e0
0000000000009604	add	x9, x9, #0x10
0000000000009608	stp	x9, x10, [x0]
000000000000960c	stp	xzr, x19, [x0, #0x10]
0000000000009610	str	x0, [sp, #0x20]
0000000000009614	add	x21, sp, #0x8
0000000000009618	add	x1, sp, #0x8
000000000000961c	mov	x0, x8
0000000000009620	bl	__ZN11DelayedTaskC1ERKNSt3__18functionIFvvEEE
0000000000009624	ldr	x0, [sp, #0x20]
0000000000009628	cmp	x0, x21
000000000000962c	b.eq	0x963c
0000000000009630	cbz	x0, 0x9650
0000000000009634	mov	w8, #0x5
0000000000009638	b	0x9644
000000000000963c	mov	w8, #0x4
0000000000009640	add	x0, sp, #0x8
0000000000009644	ldr	x9, [x0]
0000000000009648	ldr	x8, [x9, x8, lsl #3]
000000000000964c	blr	x8
0000000000009650	ldr	x8, [sp, #0x28]
0000000000009654	adrp	x9, 1649 ; 0x67a000
0000000000009658	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000000965c	ldr	x9, [x9]
0000000000009660	cmp	x9, x8
0000000000009664	b.ne	0x9680
0000000000009668	mov	x0, x19
000000000000966c	ldp	x29, x30, [sp, #0x50]
0000000000009670	ldp	x20, x19, [sp, #0x40]
0000000000009674	ldp	x22, x21, [sp, #0x30]
0000000000009678	add	sp, sp, #0x60
000000000000967c	ret
0000000000009680	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000009684	add	x8, sp, #0x8
0000000000009688	mov	x21, x0
000000000000968c	ldr	x0, [sp, #0x20]
0000000000009690	cmp	x0, x8
0000000000009694	b.ne	0x96a4
0000000000009698	mov	w8, #0x4
000000000000969c	add	x0, sp, #0x8
00000000000096a0	b	0x96ac
00000000000096a4	cbz	x0, 0x96c0
00000000000096a8	mov	w8, #0x5
00000000000096ac	ldr	x9, [x0]
00000000000096b0	ldr	x8, [x9, x8, lsl #3]
00000000000096b4	blr	x8
00000000000096b8	b	0x96c0
00000000000096bc	mov	x21, x0
00000000000096c0	ldrsb	w8, [x19, #0x2f]
00000000000096c4	tbz	w8, #0x1f, 0x96d0
00000000000096c8	ldr	x0, [x22]
00000000000096cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000096d0	mov	x0, x20
00000000000096d4	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000000096d8	mov	x0, x21
00000000000096dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `WebDAVClient::~WebDAVClient()`

- **符号原名**：`__ZN12WebDAVClientD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000009920	stp	x20, x19, [sp, #-0x20]!
0000000000009924	stp	x29, x30, [sp, #0x10]
0000000000009928	add	x29, sp, #0x10
000000000000992c	mov	x19, x0
0000000000009930	adrp	x8, 1650 ; 0x67b000
0000000000009934	add	x8, x8, #0xb30
0000000000009938	str	x8, [x0]
000000000000993c	bl	__ZN12WebDAVClient11ReleaseLockEv
0000000000009940	add	x0, x19, #0x38
0000000000009944	bl	__ZN11DelayedTaskD1Ev
0000000000009948	ldrsb	w8, [x19, #0x2f]
000000000000994c	tbz	w8, #0x1f, 0x9958
0000000000009950	ldr	x0, [x19, #0x18]
0000000000009954	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009958	add	x0, x19, #0x8
000000000000995c	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
0000000000009960	mov	x0, x19
0000000000009964	ldp	x29, x30, [sp, #0x10]
0000000000009968	ldp	x20, x19, [sp], #0x20
000000000000996c	ret
0000000000009970	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000009974	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000009978	b	0x9940
000000000000997c	bl	___clang_call_terminate
```

### `WebDAVClient::~WebDAVClient()`

- **符号原名**：`__ZN12WebDAVClientD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000009b2c	stp	x29, x30, [sp, #-0x10]!
0000000000009b30	mov	x29, sp
0000000000009b34	bl	__ZN12WebDAVClientD2Ev
0000000000009b38	ldp	x29, x30, [sp], #0x10
0000000000009b3c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


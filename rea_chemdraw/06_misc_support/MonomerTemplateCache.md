# 类反汇编规范：`MonomerTemplateCache`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerTemplateCache::AddTemplate(boost::shared_ptr<cceMonomerTemplate const>, boost::uuids::uuid const&)` | 286 | Complex |
| `MonomerTemplateCache::FindTemplateByID(boost::uuids::uuid const&) const` | 20 | Medium |
| `MonomerTemplateCache::FindIDByTemplate(boost::shared_ptr<cceMonomerTemplate const>) const` | 21 | Medium |
| `MonomerTemplateCache::GetNilCacheID()` | 3 | Trivial/Inline |
| `MonomerTemplateCache::StringFromCacheID(boost::uuids::uuid const&)` | 39 | Complex |
| `MonomerTemplateCache::CacheIDFromString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 10 | Medium |
| `MonomerTemplateCache::~MonomerTemplateCache()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerTemplateCache::AddTemplate(boost::shared_ptr<cceMonomerTemplate const>, boost::uuids::uuid const&)`

- **符号原名**：`__ZN20MonomerTemplateCache11AddTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEERKNS0_5uuids4uuidE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：286 行

```asm
0000000000263944	sub	sp, sp, #0xf0
0000000000263948	stp	x24, x23, [sp, #0xb0]
000000000026394c	stp	x22, x21, [sp, #0xc0]
0000000000263950	stp	x20, x19, [sp, #0xd0]
0000000000263954	stp	x29, x30, [sp, #0xe0]
0000000000263958	add	x29, sp, #0xe0
000000000026395c	adrp	x8, 1047 ; 0x67a000
0000000000263960	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000263964	ldr	x8, [x8]
0000000000263968	stur	x8, [x29, #-0x38]
000000000026396c	ldr	x8, [x1]
0000000000263970	cbz	x8, 0x263c88
0000000000263974	mov	x21, x2
0000000000263978	mov	x19, x1
000000000026397c	mov	x20, x0
0000000000263980	mov	x1, x2
0000000000263984	bl	__ZNKSt3__16__treeINS_12__value_typeIN5boost5uuids4uuidENS2_10shared_ptrIK18cceMonomerTemplateEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS_9allocatorIS9_EEE4findIS4_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
0000000000263988	add	x8, x20, #0x8
000000000026398c	cmp	x8, x0
0000000000263990	b.eq	0x263a24
0000000000263994	add	x8, sp, #0x58
0000000000263998	add	x8, x8, #0x8
000000000026399c	ldp	x22, x9, [x0, #0x30]
00000000002639a0	stp	x22, x9, [sp, #0x58]
00000000002639a4	cbz	x9, 0x2639b4
00000000002639a8	add	x9, x9, #0x8
00000000002639ac	mov	w10, #0x1
00000000002639b0	ldadd	w10, w9, [x9]
00000000002639b4	mov	x0, x8
00000000002639b8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002639bc	cbz	x22, 0x263a34
00000000002639c0	mov	w0, #0x20
00000000002639c4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002639c8	mov	x20, x0
00000000002639cc	adrp	x1, 964 ; 0x627000
00000000002639d0	add	x1, x1, #0x3e ; literal pool for: "FindTemplateByID(inID) == nullptr"
00000000002639d4	add	x0, sp, #0x58
00000000002639d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002639dc	adrp	x1, 963 ; 0x626000
00000000002639e0	add	x1, x1, #0xfc7 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerTemplateCache.cpp"
00000000002639e4	sub	x0, x29, #0x68
00000000002639e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002639ec	mov	w21, #0x1
00000000002639f0	add	x1, sp, #0x58
00000000002639f4	sub	x2, x29, #0x68
00000000002639f8	mov	x0, x20
00000000002639fc	mov	w3, #0x2a
0000000000263a00	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000263a04	mov	w21, #0x0
0000000000263a08	adrp	x1, 1047 ; 0x67a000
0000000000263a0c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000263a10	adrp	x2, 1046 ; 0x679000
0000000000263a14	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000263a18	mov	x0, x20
0000000000263a1c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000263a20	b	0x263ce8
0000000000263a24	stp	xzr, xzr, [sp, #0x58]
0000000000263a28	add	x8, sp, #0x58
0000000000263a2c	add	x0, x8, #0x8
0000000000263a30	bl	__ZN5boost6detail12shared_countD2Ev
0000000000263a34	add	x8, sp, #0x38
0000000000263a38	add	x22, x8, #0x8
0000000000263a3c	ldp	x9, x8, [x19]
0000000000263a40	stp	x9, x8, [sp, #0x38]
0000000000263a44	cbz	x8, 0x263a54
0000000000263a48	add	x8, x8, #0x8
0000000000263a4c	mov	w9, #0x1
0000000000263a50	ldadd	w9, w8, [x8]
0000000000263a54	add	x1, sp, #0x38
0000000000263a58	mov	x0, x20
0000000000263a5c	bl	__ZNK20MonomerTemplateCache16FindIDByTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
0000000000263a60	mov	x23, x0
0000000000263a64	stp	x0, x1, [x29, #-0x68]
0000000000263a68	mov	x0, x22
0000000000263a6c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000263a70	tst	x23, #0xff
0000000000263a74	b.eq	0x263a84
0000000000263a78	ldur	q0, [x29, #-0x68]
0000000000263a7c	stur	q0, [x29, #-0x50]
0000000000263a80	b	0x263c54
0000000000263a84	mov	w8, #0x1
0000000000263a88	sub	x9, x29, #0x68
0000000000263a8c	cmp	x8, #0x10
0000000000263a90	b.eq	0x263aac
0000000000263a94	ldrb	w10, [x9, x8]
0000000000263a98	add	x8, x8, #0x1
0000000000263a9c	cbz	w10, 0x263a8c
0000000000263aa0	sub	x8, x8, #0x2
0000000000263aa4	cmp	x8, #0xe
0000000000263aa8	b.ls	0x263a78
0000000000263aac	ldr	q0, [x21]
0000000000263ab0	stur	q0, [x29, #-0x50]
0000000000263ab4	ldurb	w8, [x29, #-0x50]
0000000000263ab8	cbnz	w8, 0x263af4
0000000000263abc	mov	w8, #0x1
0000000000263ac0	sub	x9, x29, #0x50
0000000000263ac4	cmp	x8, #0x10
0000000000263ac8	b.eq	0x263ae4
0000000000263acc	ldrb	w10, [x9, x8]
0000000000263ad0	add	x8, x8, #0x1
0000000000263ad4	cbz	w10, 0x263ac4
0000000000263ad8	sub	x8, x8, #0x2
0000000000263adc	cmp	x8, #0xf
0000000000263ae0	b.lo	0x263af4
0000000000263ae4	adrp	x0, 1133 ; 0x6d0000
0000000000263ae8	add	x0, x0, #0xc34
0000000000263aec	bl	__ZN5boost5uuids21random_generator_pureclEv
0000000000263af0	stp	x0, x1, [x29, #-0x50]
0000000000263af4	sub	x8, x29, #0x50
0000000000263af8	str	x8, [sp, #0x58]
0000000000263afc	adrp	x21, 1047 ; 0x67a000
0000000000263b00	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000263b04	sub	x1, x29, #0x50
0000000000263b08	add	x3, sp, #0x58
0000000000263b0c	add	x4, sp, #0x28
0000000000263b10	mov	x0, x20
0000000000263b14	mov	x2, x21
0000000000263b18	bl	__ZNSt3__16__treeINS_12__value_typeIN5boost5uuids4uuidENS2_10shared_ptrIK18cceMonomerTemplateEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS_9allocatorIS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000263b1c	add	x0, x0, #0x30
0000000000263b20	mov	x1, x19
0000000000263b24	bl	__ZN5boost10shared_ptrIK18cceMonomerTemplateEaSERKS3_
0000000000263b28	add	x0, x20, #0x18
0000000000263b2c	str	x19, [sp, #0x58]
0000000000263b30	add	x22, sp, #0x28
0000000000263b34	add	x3, sp, #0x58
0000000000263b38	add	x4, sp, #0x28
0000000000263b3c	mov	x1, x19
0000000000263b40	mov	x2, x21
0000000000263b44	bl	__ZNSt3__16__treeINS_12__value_typeIN5boost10shared_ptrIK18cceMonomerTemplateEENS2_5uuids4uuidEEENS_19__map_value_compareIS6_S9_NS_4lessIS6_EELb1EEENS_9allocatorIS9_EEE25__emplace_unique_key_argsIS6_JRKNS_21piecewise_construct_tENS_5tupleIJRKS6_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000263b48	ldur	q0, [x29, #-0x50]
0000000000263b4c	str	q0, [x0, #0x30]
0000000000263b50	add	x21, x22, #0x8
0000000000263b54	ldp	x23, x8, [x19]
0000000000263b58	stp	x23, x8, [sp, #0x28]
0000000000263b5c	cbz	x8, 0x263b94
0000000000263b60	add	x9, x8, #0x8
0000000000263b64	mov	w8, #0x1
0000000000263b68	ldadd	w8, w9, [x9]
0000000000263b6c	ldp	x10, x9, [x19]
0000000000263b70	mov	x11, sp
0000000000263b74	add	x24, x11, #0x8
0000000000263b78	stp	x20, x10, [sp]
0000000000263b7c	add	x22, x11, #0x10
0000000000263b80	str	x9, [sp, #0x10]
0000000000263b84	cbz	x9, 0x263ba8
0000000000263b88	add	x9, x9, #0x8
0000000000263b8c	ldadd	w8, w8, [x9]
0000000000263b90	b	0x263ba8
0000000000263b94	mov	x8, sp
0000000000263b98	add	x24, x8, #0x8
0000000000263b9c	stp	x20, x23, [sp]
0000000000263ba0	add	x22, x8, #0x10
0000000000263ba4	str	xzr, [sp, #0x10]
0000000000263ba8	str	xzr, [sp, #0x70]
0000000000263bac	mov	w0, #0x20
0000000000263bb0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000263bb4	adrp	x8, 1075 ; 0x696000
0000000000263bb8	add	x8, x8, #0x908
0000000000263bbc	stp	x8, x20, [x0]
0000000000263bc0	ldp	x8, x9, [sp, #0x8]
0000000000263bc4	stp	x8, x9, [x0, #0x10]
0000000000263bc8	stp	xzr, xzr, [x24]
0000000000263bcc	str	x0, [sp, #0x70]
0000000000263bd0	add	x8, sp, #0x18
0000000000263bd4	add	x1, sp, #0x58
0000000000263bd8	mov	x0, x23
0000000000263bdc	bl	0x573e5c ; symbol stub for: __ZN18cceMonomerTemplate37SubscribeToTemplateRemovedFromLibraryERKNSt3__18functionIFvvEEE
0000000000263be0	add	x0, x20, #0x30
0000000000263be4	str	x19, [sp, #0x50]
0000000000263be8	adrp	x2, 1047 ; 0x67a000
0000000000263bec	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000263bf0	add	x3, sp, #0x50
0000000000263bf4	add	x4, sp, #0x48
0000000000263bf8	mov	x1, x19
0000000000263bfc	bl	__ZNSt3__16__treeINS_12__value_typeIN5boost10shared_ptrIK18cceMonomerTemplateEE12SubscriptionEENS_19__map_value_compareIS6_S8_NS_4lessIS6_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS6_JRKNS_21piecewise_construct_tENS_5tupleIJRKS6_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000263c00	add	x0, x0, #0x30
0000000000263c04	add	x1, sp, #0x18
0000000000263c08	bl	0x5737fc ; symbol stub for: __ZN12SubscriptionaSERKS_
0000000000263c0c	add	x0, sp, #0x18
0000000000263c10	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
0000000000263c14	ldr	x0, [sp, #0x70]
0000000000263c18	add	x8, sp, #0x58
0000000000263c1c	cmp	x0, x8
0000000000263c20	b.eq	0x263c30
0000000000263c24	cbz	x0, 0x263c44
0000000000263c28	mov	w8, #0x5
0000000000263c2c	b	0x263c38
0000000000263c30	mov	w8, #0x4
0000000000263c34	add	x0, sp, #0x58
0000000000263c38	ldr	x9, [x0]
0000000000263c3c	ldr	x8, [x9, x8, lsl #3]
0000000000263c40	blr	x8
0000000000263c44	mov	x0, x22
0000000000263c48	bl	__ZN5boost6detail12shared_countD2Ev
0000000000263c4c	mov	x0, x21
0000000000263c50	bl	__ZN5boost6detail12shared_countD2Ev
0000000000263c54	ldp	x0, x1, [x29, #-0x50]
0000000000263c58	ldur	x8, [x29, #-0x38]
0000000000263c5c	adrp	x9, 1047 ; 0x67a000
0000000000263c60	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000263c64	ldr	x9, [x9]
0000000000263c68	cmp	x9, x8
0000000000263c6c	b.ne	0x263cec
0000000000263c70	ldp	x29, x30, [sp, #0xe0]
0000000000263c74	ldp	x20, x19, [sp, #0xd0]
0000000000263c78	ldp	x22, x21, [sp, #0xc0]
0000000000263c7c	ldp	x24, x23, [sp, #0xb0]
0000000000263c80	add	sp, sp, #0xf0
0000000000263c84	ret
0000000000263c88	mov	w0, #0x20
0000000000263c8c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000263c90	mov	x20, x0
0000000000263c94	adrp	x1, 963 ; 0x626000
0000000000263c98	add	x1, x1, #0xfb1 ; literal pool for: "inTemplate != nullptr"
0000000000263c9c	add	x0, sp, #0x58
0000000000263ca0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000263ca4	adrp	x1, 963 ; 0x626000
0000000000263ca8	add	x1, x1, #0xfc7 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerTemplateCache.cpp"
0000000000263cac	sub	x0, x29, #0x68
0000000000263cb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000263cb4	mov	w21, #0x1
0000000000263cb8	add	x1, sp, #0x58
0000000000263cbc	sub	x2, x29, #0x68
0000000000263cc0	mov	x0, x20
0000000000263cc4	mov	w3, #0x27
0000000000263cc8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000263ccc	mov	w21, #0x0
0000000000263cd0	adrp	x1, 1047 ; 0x67a000
0000000000263cd4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000263cd8	adrp	x2, 1046 ; 0x679000
0000000000263cdc	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000263ce0	mov	x0, x20
0000000000263ce4	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000263ce8	brk	#0x1
0000000000263cec	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000263cf0	b	0x263cf8
0000000000263cf4	b	0x263d2c
0000000000263cf8	mov	x19, x0
0000000000263cfc	ldursb	w8, [x29, #-0x51]
0000000000263d00	tbz	w8, #0x1f, 0x263d0c
0000000000263d04	ldur	x0, [x29, #-0x68]
0000000000263d08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000263d0c	ldrsb	w8, [sp, #0x6f]
0000000000263d10	tbz	w8, #0x1f, 0x263d24
0000000000263d14	ldr	x0, [sp, #0x58]
0000000000263d18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000263d1c	tbnz	w21, #0x0, 0x263d5c
0000000000263d20	b	0x263db4
0000000000263d24	cbnz	w21, 0x263d5c
0000000000263d28	b	0x263db4
; ... (truncated 36 instructions)
```

### `MonomerTemplateCache::StringFromCacheID(boost::uuids::uuid const&)`

- **符号原名**：`__ZN20MonomerTemplateCache17StringFromCacheIDERKN5boost5uuids4uuidE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000263e6c	sub	sp, sp, #0x40
0000000000263e70	stp	x20, x19, [sp, #0x20]
0000000000263e74	stp	x29, x30, [sp, #0x30]
0000000000263e78	add	x29, sp, #0x30
0000000000263e7c	mov	x19, x8
0000000000263e80	stp	xzr, xzr, [x8]
0000000000263e84	str	xzr, [x8, #0x10]
0000000000263e88	mov	x1, x8
0000000000263e8c	bl	__ZN5boost10conversion6detail19try_lexical_convertINSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS_5uuids4uuidEEEbRKT0_RT_
0000000000263e90	tbz	w0, #0x0, 0x263ea4
0000000000263e94	ldp	x29, x30, [sp, #0x30]
0000000000263e98	ldp	x20, x19, [sp, #0x20]
0000000000263e9c	add	sp, sp, #0x40
0000000000263ea0	ret
0000000000263ea4	add	x0, sp, #0x8
0000000000263ea8	bl	0x575920 ; symbol stub for: __ZNSt8bad_castC2Ev
0000000000263eac	adrp	x8, 1048 ; 0x67b000
0000000000263eb0	add	x8, x8, #0xaf8
0000000000263eb4	adrp	x9, 1075 ; 0x696000
0000000000263eb8	add	x9, x9, #0xa28
0000000000263ebc	add	x8, x8, #0x10
0000000000263ec0	stp	x8, x9, [sp, #0x8]
0000000000263ec4	adrp	x8, 1048 ; 0x67b000
0000000000263ec8	add	x8, x8, #0xa10
0000000000263ecc	str	x8, [sp, #0x18]
0000000000263ed0	add	x0, sp, #0x8
0000000000263ed4	bl	__ZN5boost15throw_exceptionINS_16bad_lexical_castEEEvRKT_
0000000000263ed8	brk	#0x1
0000000000263edc	mov	x20, x0
0000000000263ee0	add	x0, sp, #0x8
0000000000263ee4	bl	0x57592c ; symbol stub for: __ZNSt8bad_castD2Ev
0000000000263ee8	b	0x263ef0
0000000000263eec	mov	x20, x0
0000000000263ef0	ldrsb	w8, [x19, #0x17]
0000000000263ef4	tbz	w8, #0x1f, 0x263f00
0000000000263ef8	ldr	x0, [x19]
0000000000263efc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000263f00	mov	x0, x20
0000000000263f04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerTemplateCache::FindIDByTemplate(boost::shared_ptr<cceMonomerTemplate const>) const`

- **符号原名**：`__ZNK20MonomerTemplateCache16FindIDByTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000263e0c	ldr	x10, [x0, #0x20]!
0000000000263e10	cbz	x10, 0x263e4c
0000000000263e14	ldr	x9, [x1, #0x8]
0000000000263e18	mov	x8, x0
0000000000263e1c	ldr	x11, [x10, #0x28]
0000000000263e20	add	x12, x10, #0x8
0000000000263e24	cmp	x11, x9
0000000000263e28	csel	x11, x12, x10, lo
0000000000263e2c	csel	x8, x8, x10, lo
0000000000263e30	ldr	x10, [x11]
0000000000263e34	cbnz	x10, 0x263e1c
0000000000263e38	cmp	x8, x0
0000000000263e3c	b.eq	0x263e4c
0000000000263e40	ldr	x10, [x8, #0x28]
0000000000263e44	cmp	x9, x10
0000000000263e48	b.hs	0x263e58
0000000000263e4c	mov	x0, #0x0
0000000000263e50	mov	x1, #0x0
0000000000263e54	ret
0000000000263e58	ldp	x0, x1, [x8, #0x30]
0000000000263e5c	ret
```

### `MonomerTemplateCache::FindTemplateByID(boost::uuids::uuid const&) const`

- **符号原名**：`__ZNK20MonomerTemplateCache16FindTemplateByIDERKN5boost5uuids4uuidE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000263dbc	stp	x20, x19, [sp, #-0x20]!
0000000000263dc0	stp	x29, x30, [sp, #0x10]
0000000000263dc4	add	x29, sp, #0x10
0000000000263dc8	mov	x20, x0
0000000000263dcc	mov	x19, x8
0000000000263dd0	bl	__ZNKSt3__16__treeINS_12__value_typeIN5boost5uuids4uuidENS2_10shared_ptrIK18cceMonomerTemplateEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS_9allocatorIS9_EEE4findIS4_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
0000000000263dd4	add	x8, x20, #0x8
0000000000263dd8	cmp	x8, x0
0000000000263ddc	b.eq	0x263dfc
0000000000263de0	ldp	x9, x8, [x0, #0x30]
0000000000263de4	stp	x9, x8, [x19]
0000000000263de8	cbz	x8, 0x263e00
0000000000263dec	add	x8, x8, #0x8
0000000000263df0	mov	w9, #0x1
0000000000263df4	ldadd	w9, w8, [x8]
0000000000263df8	b	0x263e00
0000000000263dfc	stp	xzr, xzr, [x19]
0000000000263e00	ldp	x29, x30, [sp, #0x10]
0000000000263e04	ldp	x20, x19, [sp], #0x20
0000000000263e08	ret
```

### `MonomerTemplateCache::~MonomerTemplateCache()`

- **符号原名**：`__ZN20MonomerTemplateCacheD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003caa3c	stp	x20, x19, [sp, #-0x20]!
00000000003caa40	stp	x29, x30, [sp, #0x10]
00000000003caa44	add	x29, sp, #0x10
00000000003caa48	mov	x19, x0
00000000003caa4c	add	x0, x0, #0x30
00000000003caa50	ldr	x1, [x19, #0x38]
00000000003caa54	bl	__ZNSt3__16__treeINS_12__value_typeIN5boost10shared_ptrIK18cceMonomerTemplateEE12SubscriptionEENS_19__map_value_compareIS6_S8_NS_4lessIS6_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003caa58	add	x0, x19, #0x18
00000000003caa5c	ldr	x1, [x19, #0x20]
00000000003caa60	bl	__ZNSt3__16__treeINS_12__value_typeIN5boost10shared_ptrIK18cceMonomerTemplateEENS2_5uuids4uuidEEENS_19__map_value_compareIS6_S9_NS_4lessIS6_EELb1EEENS_9allocatorIS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003caa64	ldr	x1, [x19, #0x8]
00000000003caa68	mov	x0, x19
00000000003caa6c	bl	__ZNSt3__16__treeINS_12__value_typeIN5boost5uuids4uuidENS2_10shared_ptrIK18cceMonomerTemplateEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS_9allocatorIS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003caa70	mov	x0, x19
00000000003caa74	ldp	x29, x30, [sp, #0x10]
00000000003caa78	ldp	x20, x19, [sp], #0x20
00000000003caa7c	ret
```

### `MonomerTemplateCache::CacheIDFromString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20MonomerTemplateCache17CacheIDFromStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000263f08	ldrb	w8, [x0, #0x17]
0000000000263f0c	sxtb	w9, w8
0000000000263f10	ldp	x10, x11, [x0]
0000000000263f14	cmp	w9, #0x0
0000000000263f18	csel	x1, x10, x0, lt
0000000000263f1c	csel	x8, x11, x8, lt
0000000000263f20	add	x2, x1, x8
0000000000263f24	adrp	x0, 1133 ; 0x6d0000
0000000000263f28	add	x0, x0, #0xc38
0000000000263f2c	b	__ZNK5boost5uuids16string_generatorclINSt3__111__wrap_iterIPKcEEEENS0_4uuidET_S9_
```


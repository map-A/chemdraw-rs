# 类反汇编规范：`CDXBracketedGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXBracketedGroup::CDXBracketedGroup(int)` | 18 | Medium |
| `CDXBracketedGroup::CDXBracketedGroup(int)` | 18 | Medium |
| `CDXBracketedGroup::CDXBracketedGroup(CDXBracketedGroup const&)` | 53 | Complex |
| `CDXBracketedGroup::CDXBracketedGroup(CDXBracketedGroup const&)` | 1 | Trivial/Inline |
| `CDXBracketedGroup::~CDXBracketedGroup()` | 19 | Medium |
| `CDXBracketedGroup::~CDXBracketedGroup()` | 1 | Trivial/Inline |
| `CDXBracketedGroup::~CDXBracketedGroup()` | 5 | Medium |
| `CDXBracketedGroup::Clone() const` | 18 | Medium |
| `CDXBracketedGroup::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXBracketedGroup::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 84 | Complex |
| `CDXBracketedGroup::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 130 | Complex |
| `CDXBracketedGroup::WriteAttributesTo(CDXDataSink&) const` | 92 | Complex |
| `CDXBracketedGroup::XMLWriteAttributes(XMLDataSink&) const` | 94 | Complex |
| `CDXBracketedGroup::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXBracketedGroup::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17CDXBracketedGroup17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：130 行

```asm
000000000047be70	sub	sp, sp, #0x170
000000000047be74	stp	x22, x21, [sp, #0x140]
000000000047be78	stp	x20, x19, [sp, #0x150]
000000000047be7c	stp	x29, x30, [sp, #0x160]
000000000047be80	add	x29, sp, #0x160
000000000047be84	mov	x19, x0
000000000047be88	sub	w8, w1, #0xa24
000000000047be8c	cmp	w8, #0x6
000000000047be90	b.hi	0x47bf50
000000000047be94	adrp	x9, 1259 ; 0x966000
000000000047be98	add	x9, x9, #0x207
000000000047be9c	adr	x10, #16
000000000047bea0	ldrb	w11, [x9, x8]
000000000047bea4	add	x10, x10, x11, lsl #2
000000000047bea8	br	x10
000000000047beac	adrp	x0, 1390 ; 0x9e9000
000000000047beb0	add	x0, x0, #0x390
000000000047beb4	mov	x1, x2
000000000047beb8	bl	__ZN10XMLPutEnumI15CDXBracketUsageE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000047bebc	str	w0, [x19, #0x48]
000000000047bec0	b	0x47c050
000000000047bec4	adrp	x0, 1390 ; 0x9e9000
000000000047bec8	add	x0, x0, #0x410
000000000047becc	mov	x1, x2
000000000047bed0	bl	__ZN10XMLPutEnumI18CDXPolymerFlipTypeE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000047bed4	str	w0, [x19, #0x50]
000000000047bed8	b	0x47c050
000000000047bedc	add	x20, sp, #0x10
000000000047bee0	add	x0, sp, #0x10
000000000047bee4	mov	x1, x2
000000000047bee8	mov	w2, #0x8
000000000047beec	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000047bef0	ldr	x8, [x19, #0x30]!
000000000047bef4	str	x8, [x19, #0x8]
000000000047bef8	str	x20, [sp]
000000000047befc	mov	x8, sp
000000000047bf00	add	x1, x8, #0x8
000000000047bf04	add	x0, sp, #0x10
000000000047bf08	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
000000000047bf0c	ldr	x8, [x0]
000000000047bf10	ldur	x8, [x8, #-0x18]
000000000047bf14	add	x8, x0, x8
000000000047bf18	ldrb	w8, [x8, #0x20]
000000000047bf1c	mov	w9, #0x5
000000000047bf20	tst	w8, w9
000000000047bf24	b.eq	0x47bfd0
000000000047bf28	mov	x1, #0x0
000000000047bf2c	str	xzr, [sp]
000000000047bf30	b	0x47bfd4
000000000047bf34	ldrsb	w8, [x2, #0x17]
000000000047bf38	ldr	x9, [x2]
000000000047bf3c	cmp	w8, #0x0
000000000047bf40	csel	x0, x9, x2, lt
000000000047bf44	bl	0x889430 ; symbol stub for: _atof
000000000047bf48	str	d0, [x19, #0x58]
000000000047bf4c	b	0x47c050
000000000047bf50	mov	x0, x19
000000000047bf54	ldp	x29, x30, [sp, #0x160]
000000000047bf58	ldp	x20, x19, [sp, #0x150]
000000000047bf5c	ldp	x22, x21, [sp, #0x140]
000000000047bf60	add	sp, sp, #0x170
000000000047bf64	b	__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000047bf68	adrp	x0, 1390 ; 0x9e9000
000000000047bf6c	add	x0, x0, #0x3d0
000000000047bf70	mov	x1, x2
000000000047bf74	bl	__ZN10XMLPutEnumI23CDXPolymerRepeatPatternE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000047bf78	str	w0, [x19, #0x4c]
000000000047bf7c	b	0x47c050
000000000047bf80	ldrsb	w8, [x2, #0x17]
000000000047bf84	ldr	x9, [x2]
000000000047bf88	cmp	w8, #0x0
000000000047bf8c	csel	x0, x9, x2, lt
000000000047bf90	bl	0x88943c ; symbol stub for: _atoi
000000000047bf94	str	w0, [x19, #0x60]
000000000047bf98	b	0x47c050
000000000047bf9c	add	x8, sp, #0x10
000000000047bfa0	mov	x0, x2
000000000047bfa4	bl	__Z15UnicodeToStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000047bfa8	add	x20, x19, #0x68
000000000047bfac	ldrsb	w8, [x19, #0x7f]
000000000047bfb0	tbz	w8, #0x1f, 0x47bfbc
000000000047bfb4	ldr	x0, [x20]
000000000047bfb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047bfbc	ldr	q0, [sp, #0x10]
000000000047bfc0	str	q0, [x20]
000000000047bfc4	ldr	x8, [sp, #0x20]
000000000047bfc8	str	x8, [x20, #0x10]
000000000047bfcc	b	0x47c050
000000000047bfd0	ldr	x1, [sp]
000000000047bfd4	ldr	x2, [sp, #0x8]
000000000047bfd8	sub	x8, x29, #0x38
000000000047bfdc	sub	x0, x29, #0x40
000000000047bfe0	mov	x3, #0x0
000000000047bfe4	mov	x4, #0x0
000000000047bfe8	mov	x5, x19
000000000047bfec	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_16istream_iteratorIicNS_11char_traitsIcEElEES7_NS_20back_insert_iteratorINS_6vectorIiNS_9allocatorIiEEEEEEEENS_4pairIT_T1_EESF_T0_SG_
000000000047bff0	adrp	x20, 1321 ; 0x9a4000
000000000047bff4	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000047bff8	ldr	x8, [x20]
000000000047bffc	str	x8, [sp, #0x10]
000000000047c000	ldr	x9, [x20, #0x18]
000000000047c004	ldur	x8, [x8, #-0x18]
000000000047c008	add	x21, sp, #0x10
000000000047c00c	str	x9, [x21, x8]
000000000047c010	add	x19, x21, #0x10
000000000047c014	adrp	x8, 1372 ; 0x9d8000
000000000047c018	add	x8, x8, #0x750
000000000047c01c	add	x8, x8, #0x10
000000000047c020	str	x8, [sp, #0x20]
000000000047c024	ldrsb	w8, [sp, #0x77]
000000000047c028	tbz	w8, #0x1f, 0x47c034
000000000047c02c	ldr	x0, [sp, #0x60]
000000000047c030	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047c034	mov	x0, x19
000000000047c038	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000047c03c	add	x1, x20, #0x8
000000000047c040	add	x0, sp, #0x10
000000000047c044	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000047c048	add	x0, x21, #0x78
000000000047c04c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000047c050	ldp	x29, x30, [sp, #0x160]
000000000047c054	ldp	x20, x19, [sp, #0x150]
000000000047c058	ldp	x22, x21, [sp, #0x140]
000000000047c05c	add	sp, sp, #0x170
000000000047c060	ret
000000000047c064	mov	x19, x0
000000000047c068	add	x0, sp, #0x10
000000000047c06c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000047c070	mov	x0, x19
000000000047c074	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketedGroup::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK17CDXBracketedGroup18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：94 行

```asm
000000000047c41c	sub	sp, sp, #0x60
000000000047c420	stp	x22, x21, [sp, #0x30]
000000000047c424	stp	x20, x19, [sp, #0x40]
000000000047c428	stp	x29, x30, [sp, #0x50]
000000000047c42c	add	x29, sp, #0x50
000000000047c430	mov	x19, x1
000000000047c434	mov	x20, x0
000000000047c438	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
000000000047c43c	mov	x2, x20
000000000047c440	ldp	x8, x9, [x2, #0x30]!
000000000047c444	cmp	x8, x9
000000000047c448	b.eq	0x47c458
000000000047c44c	mov	x0, x19
000000000047c450	mov	w1, #0xa27
000000000047c454	bl	__Z17CDXMLPutAttributeINSt3__16vectorIiNS0_9allocatorIiEEEEEvR11XMLDataSinktRKT_
000000000047c458	mov	x21, x20
000000000047c45c	ldr	w8, [x21, #0x48]!
000000000047c460	cbz	w8, 0x47c474
000000000047c464	mov	x0, x19
000000000047c468	mov	w1, #0xa24
000000000047c46c	mov	x2, x21
000000000047c470	bl	__Z17CDXMLPutAttributeI15CDXBracketUsageEvR11XMLDataSinktRKT_
000000000047c474	mov	x2, x20
000000000047c478	ldr	w8, [x2, #0x4c]!
000000000047c47c	cbz	w8, 0x47c48c
000000000047c480	mov	x0, x19
000000000047c484	mov	w1, #0xa25
000000000047c488	bl	__Z17CDXMLPutAttributeI23CDXPolymerRepeatPatternEvR11XMLDataSinktRKT_
000000000047c48c	mov	x2, x20
000000000047c490	ldr	w8, [x2, #0x50]!
000000000047c494	cbz	w8, 0x47c4a4
000000000047c498	mov	x0, x19
000000000047c49c	mov	w1, #0xa26
000000000047c4a0	bl	__Z17CDXMLPutAttributeI18CDXPolymerFlipTypeEvR11XMLDataSinktRKT_
000000000047c4a4	ldr	w8, [x21]
000000000047c4a8	cmp	w8, #0x10
000000000047c4ac	b.ne	0x47c4c0
000000000047c4b0	add	x2, x20, #0x58
000000000047c4b4	mov	x0, x19
000000000047c4b8	mov	w1, #0xa28
000000000047c4bc	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
000000000047c4c0	mov	x2, x20
000000000047c4c4	ldr	w8, [x2, #0x60]!
000000000047c4c8	cbz	w8, 0x47c4d8
000000000047c4cc	mov	x0, x19
000000000047c4d0	mov	w1, #0xa29
000000000047c4d4	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
000000000047c4d8	ldrsb	w8, [x20, #0x7f]
000000000047c4dc	tbnz	w8, #0x1f, 0x47c4ec
000000000047c4e0	and	x8, x8, #0xff
000000000047c4e4	cbnz	x8, 0x47c4f4
000000000047c4e8	b	0x47c54c
000000000047c4ec	ldr	x8, [x20, #0x70]
000000000047c4f0	cbz	x8, 0x47c54c
000000000047c4f4	add	x20, x20, #0x68
000000000047c4f8	adrp	x1, 1177 ; 0x915000
000000000047c4fc	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000047c500	mov	x0, sp
000000000047c504	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000047c508	add	x8, sp, #0x18
000000000047c50c	mov	x0, sp
000000000047c510	mov	x1, x20
000000000047c514	mov	w2, #0x0
000000000047c518	bl	__Z15StringToUnicodeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_10CDXCharSet
000000000047c51c	add	x2, sp, #0x18
000000000047c520	mov	x0, x19
000000000047c524	mov	w1, #0xa2a
000000000047c528	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000047c52c	ldrsb	w8, [sp, #0x2f]
000000000047c530	tbz	w8, #0x1f, 0x47c53c
000000000047c534	ldr	x0, [sp, #0x18]
000000000047c538	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047c53c	ldrsb	w8, [sp, #0x17]
000000000047c540	tbz	w8, #0x1f, 0x47c54c
000000000047c544	ldr	x0, [sp]
000000000047c548	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047c54c	ldp	x29, x30, [sp, #0x50]
000000000047c550	ldp	x20, x19, [sp, #0x40]
000000000047c554	ldp	x22, x21, [sp, #0x30]
000000000047c558	add	sp, sp, #0x60
000000000047c55c	ret
000000000047c560	mov	x19, x0
000000000047c564	ldrsb	w8, [sp, #0x2f]
000000000047c568	tbz	w8, #0x1f, 0x47c57c
000000000047c56c	ldr	x0, [sp, #0x18]
000000000047c570	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047c574	b	0x47c57c
000000000047c578	mov	x19, x0
000000000047c57c	ldrsb	w8, [sp, #0x17]
000000000047c580	tbz	w8, #0x1f, 0x47c58c
000000000047c584	ldr	x0, [sp]
000000000047c588	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047c58c	mov	x0, x19
000000000047c590	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketedGroup::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK17CDXBracketedGroup17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
000000000047c2ac	sub	sp, sp, #0x60
000000000047c2b0	stp	x22, x21, [sp, #0x30]
000000000047c2b4	stp	x20, x19, [sp, #0x40]
000000000047c2b8	stp	x29, x30, [sp, #0x50]
000000000047c2bc	add	x29, sp, #0x50
000000000047c2c0	mov	x19, x1
000000000047c2c4	mov	x20, x0
000000000047c2c8	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
000000000047c2cc	ldp	x8, x9, [x20, #0x30]
000000000047c2d0	cmp	x8, x9
000000000047c2d4	b.eq	0x47c318
000000000047c2d8	mov	x0, x19
000000000047c2dc	mov	w1, #0xa27
000000000047c2e0	bl	__ZN11CDXDataSink3PutEt
000000000047c2e4	ldr	w8, [x20, #0x38]
000000000047c2e8	ldr	w9, [x20, #0x30]
000000000047c2ec	sub	w8, w8, w9
000000000047c2f0	and	w1, w8, #0xfffc
000000000047c2f4	mov	x0, x19
000000000047c2f8	bl	__ZN11CDXDataSink3PutEt
000000000047c2fc	ldp	x21, x22, [x20, #0x30]
000000000047c300	cmp	x21, x22
000000000047c304	b.eq	0x47c318
000000000047c308	ldr	w1, [x21], #0x4
000000000047c30c	mov	x0, x19
000000000047c310	bl	__ZN11CDXDataSink3PutEj
000000000047c314	b	0x47c300
000000000047c318	ldr	w8, [x20, #0x48]
000000000047c31c	cbz	w8, 0x47c330
000000000047c320	sxth	w2, w8
000000000047c324	mov	x0, x19
000000000047c328	mov	w1, #0xa24
000000000047c32c	bl	__ZN11CDXDataSink12PutAttributeEts
000000000047c330	ldr	w8, [x20, #0x4c]
000000000047c334	cbz	w8, 0x47c348
000000000047c338	sxth	w2, w8
000000000047c33c	mov	x0, x19
000000000047c340	mov	w1, #0xa25
000000000047c344	bl	__ZN11CDXDataSink12PutAttributeEts
000000000047c348	ldr	w8, [x20, #0x50]
000000000047c34c	cbz	w8, 0x47c360
000000000047c350	sxth	w2, w8
000000000047c354	mov	x0, x19
000000000047c358	mov	w1, #0xa26
000000000047c35c	bl	__ZN11CDXDataSink12PutAttributeEts
000000000047c360	ldr	w8, [x20, #0x48]
000000000047c364	cmp	w8, #0x10
000000000047c368	b.ne	0x47c37c
000000000047c36c	ldr	d0, [x20, #0x58]
000000000047c370	mov	x0, x19
000000000047c374	mov	w1, #0xa28
000000000047c378	bl	__ZN11CDXDataSink12PutAttributeEtd
000000000047c37c	ldr	w8, [x20, #0x60]
000000000047c380	cbz	w8, 0x47c394
000000000047c384	sxth	w2, w8
000000000047c388	mov	x0, x19
000000000047c38c	mov	w1, #0xa29
000000000047c390	bl	__ZN11CDXDataSink12PutAttributeEts
000000000047c394	ldrsb	w8, [x20, #0x7f]
000000000047c398	tbnz	w8, #0x1f, 0x47c3a8
000000000047c39c	and	x8, x8, #0xff
000000000047c3a0	cbnz	x8, 0x47c3b0
000000000047c3a4	b	0x47c3f4
000000000047c3a8	ldr	x8, [x20, #0x70]
000000000047c3ac	cbz	x8, 0x47c3f4
000000000047c3b0	add	x1, x20, #0x68
000000000047c3b4	mov	x0, sp
000000000047c3b8	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000047c3bc	ldr	x8, [x19]
000000000047c3c0	ldr	x8, [x8, #0x18]
000000000047c3c4	mov	x2, sp
000000000047c3c8	mov	x0, x19
000000000047c3cc	mov	w1, #0xa2a
000000000047c3d0	blr	x8
000000000047c3d4	ldr	x0, [sp, #0x18]
000000000047c3d8	cbz	x0, 0x47c3e4
000000000047c3dc	str	x0, [sp, #0x20]
000000000047c3e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047c3e4	ldrsb	w8, [sp, #0x17]
000000000047c3e8	tbz	w8, #0x1f, 0x47c3f4
000000000047c3ec	ldr	x0, [sp]
000000000047c3f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047c3f4	ldp	x29, x30, [sp, #0x50]
000000000047c3f8	ldp	x20, x19, [sp, #0x40]
000000000047c3fc	ldp	x22, x21, [sp, #0x30]
000000000047c400	add	sp, sp, #0x60
000000000047c404	ret
000000000047c408	mov	x19, x0
000000000047c40c	mov	x0, sp
000000000047c410	bl	__ZN9CDXStringD1Ev
000000000047c414	mov	x0, x19
000000000047c418	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketedGroup::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN17CDXBracketedGroup14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
000000000047bd20	sub	sp, sp, #0x50
000000000047bd24	stp	x20, x19, [sp, #0x30]
000000000047bd28	stp	x29, x30, [sp, #0x40]
000000000047bd2c	add	x29, sp, #0x40
000000000047bd30	mov	x8, x1
000000000047bd34	mov	x19, x0
000000000047bd38	sub	w9, w2, #0xa24
000000000047bd3c	cmp	w9, #0x6
000000000047bd40	b.hi	0x47bd70
000000000047bd44	adrp	x10, 1259 ; 0x966000
000000000047bd48	add	x10, x10, #0x200
000000000047bd4c	adr	x11, #16
000000000047bd50	ldrb	w12, [x10, x9]
000000000047bd54	add	x11, x11, x12, lsl #2
000000000047bd58	br	x11
000000000047bd5c	mov	x0, x8
000000000047bd60	mov	x1, x3
000000000047bd64	bl	__ZN13CDXDataSource7GetUINTEm
000000000047bd68	str	w0, [x19, #0x48]
000000000047bd6c	b	0x47be4c
000000000047bd70	mov	x0, x19
000000000047bd74	mov	x1, x8
000000000047bd78	ldp	x29, x30, [sp, #0x40]
000000000047bd7c	ldp	x20, x19, [sp, #0x30]
000000000047bd80	add	sp, sp, #0x50
000000000047bd84	b	__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm
000000000047bd88	mov	x0, x8
000000000047bd8c	mov	x1, x3
000000000047bd90	bl	__ZN13CDXDataSource7GetUINTEm
000000000047bd94	str	w0, [x19, #0x4c]
000000000047bd98	b	0x47be4c
000000000047bd9c	mov	x0, x8
000000000047bda0	mov	x1, x3
000000000047bda4	bl	__ZN13CDXDataSource7GetUINTEm
000000000047bda8	str	w0, [x19, #0x50]
000000000047bdac	b	0x47be4c
000000000047bdb0	add	x0, x19, #0x30
000000000047bdb4	lsr	x1, x3, #2
000000000047bdb8	mov	x2, x8
000000000047bdbc	ldp	x29, x30, [sp, #0x40]
000000000047bdc0	ldp	x20, x19, [sp, #0x30]
000000000047bdc4	add	sp, sp, #0x50
000000000047bdc8	b	__Z12CDXReadItemsINSt3__16vectorIiNS0_9allocatorIiEEEEEvRT_mR13CDXDataSource
000000000047bdcc	ldr	x9, [x8]
000000000047bdd0	ldr	x9, [x9, #0x10]
000000000047bdd4	mov	x1, sp
000000000047bdd8	mov	x0, x8
000000000047bddc	mov	w2, #0x8
000000000047bde0	blr	x9
000000000047bde4	ldr	d0, [sp]
000000000047bde8	str	d0, [x19, #0x58]
000000000047bdec	b	0x47be4c
000000000047bdf0	mov	x0, x8
000000000047bdf4	mov	x1, x3
000000000047bdf8	bl	__ZN13CDXDataSource7GetUINTEm
000000000047bdfc	str	w0, [x19, #0x60]
000000000047be00	b	0x47be4c
000000000047be04	movi.2d	v0, #0000000000000000
000000000047be08	stp	q0, q0, [sp, #0x10]
000000000047be0c	str	q0, [sp]
000000000047be10	mov	x0, sp
000000000047be14	mov	x1, x8
000000000047be18	mov	x2, x3
000000000047be1c	bl	__ZN9CDXString4ReadER13CDXDataSourcem
000000000047be20	add	x0, x19, #0x68
000000000047be24	mov	x1, sp
000000000047be28	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000047be2c	ldr	x0, [sp, #0x18]
000000000047be30	cbz	x0, 0x47be3c
000000000047be34	str	x0, [sp, #0x20]
000000000047be38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047be3c	ldrsb	w8, [sp, #0x17]
000000000047be40	tbz	w8, #0x1f, 0x47be4c
000000000047be44	ldr	x0, [sp]
000000000047be48	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047be4c	ldp	x29, x30, [sp, #0x40]
000000000047be50	ldp	x20, x19, [sp, #0x30]
000000000047be54	add	sp, sp, #0x50
000000000047be58	ret
000000000047be5c	mov	x19, x0
000000000047be60	mov	x0, sp
000000000047be64	bl	__ZN9CDXStringD1Ev
000000000047be68	mov	x0, x19
000000000047be6c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketedGroup::CDXBracketedGroup(CDXBracketedGroup const&)`

- **符号原名**：`__ZN17CDXBracketedGroupC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
000000000047bb8c	stp	x22, x21, [sp, #-0x30]!
000000000047bb90	stp	x20, x19, [sp, #0x10]
000000000047bb94	stp	x29, x30, [sp, #0x20]
000000000047bb98	add	x29, sp, #0x20
000000000047bb9c	mov	x21, x1
000000000047bba0	mov	x19, x0
000000000047bba4	bl	__ZN9CDXObjectC2ERKS_
000000000047bba8	adrp	x8, 1358 ; 0x9c9000
000000000047bbac	add	x8, x8, #0xf0
000000000047bbb0	str	x8, [x0]
000000000047bbb4	mov	x20, x0
000000000047bbb8	str	xzr, [x20, #0x30]!
000000000047bbbc	stp	xzr, xzr, [x0, #0x38]
000000000047bbc0	ldp	x1, x2, [x21, #0x30]
000000000047bbc4	sub	x8, x2, x1
000000000047bbc8	asr	x3, x8, #2
000000000047bbcc	mov	x0, x20
000000000047bbd0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000047bbd4	ldr	d0, [x21, #0x48]
000000000047bbd8	str	d0, [x19, #0x48]
000000000047bbdc	ldr	w8, [x21, #0x50]
000000000047bbe0	str	w8, [x19, #0x50]
000000000047bbe4	ldr	d0, [x21, #0x58]
000000000047bbe8	str	d0, [x19, #0x58]
000000000047bbec	ldr	w8, [x21, #0x60]
000000000047bbf0	str	w8, [x19, #0x60]
000000000047bbf4	add	x0, x19, #0x68
000000000047bbf8	ldrsb	w8, [x21, #0x7f]
000000000047bbfc	tbnz	w8, #0x1f, 0x47bc18
000000000047bc00	add	x8, x21, #0x68
000000000047bc04	ldr	q0, [x8]
000000000047bc08	ldr	x8, [x8, #0x10]
000000000047bc0c	str	x8, [x0, #0x10]
000000000047bc10	str	q0, [x0]
000000000047bc14	b	0x47bc20
000000000047bc18	ldp	x1, x2, [x21, #0x68]
000000000047bc1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000047bc20	mov	x0, x19
000000000047bc24	ldp	x29, x30, [sp, #0x20]
000000000047bc28	ldp	x20, x19, [sp, #0x10]
000000000047bc2c	ldp	x22, x21, [sp], #0x30
000000000047bc30	ret
000000000047bc34	mov	x21, x0
000000000047bc38	ldr	x0, [x20]
000000000047bc3c	cbz	x0, 0x47bc50
000000000047bc40	str	x0, [x19, #0x38]
000000000047bc44	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047bc48	b	0x47bc50
000000000047bc4c	mov	x21, x0
000000000047bc50	mov	x0, x19
000000000047bc54	bl	__ZN9CDXObjectD2Ev
000000000047bc58	mov	x0, x21
000000000047bc5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketedGroup::~CDXBracketedGroup()`

- **符号原名**：`__ZN17CDXBracketedGroupD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000047bc64	stp	x20, x19, [sp, #-0x20]!
000000000047bc68	stp	x29, x30, [sp, #0x10]
000000000047bc6c	add	x29, sp, #0x10
000000000047bc70	mov	x19, x0
000000000047bc74	adrp	x8, 1358 ; 0x9c9000
000000000047bc78	add	x8, x8, #0xf0
000000000047bc7c	str	x8, [x0]
000000000047bc80	ldrsb	w8, [x0, #0x7f]
000000000047bc84	tbz	w8, #0x1f, 0x47bc90
000000000047bc88	ldr	x0, [x19, #0x68]
000000000047bc8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047bc90	ldr	x0, [x19, #0x30]
000000000047bc94	cbz	x0, 0x47bca0
000000000047bc98	str	x0, [x19, #0x38]
000000000047bc9c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047bca0	mov	x0, x19
000000000047bca4	ldp	x29, x30, [sp, #0x10]
000000000047bca8	ldp	x20, x19, [sp], #0x20
000000000047bcac	b	__ZN9CDXObjectD2Ev
```

### `CDXBracketedGroup::CDXBracketedGroup(int)`

- **符号原名**：`__ZN17CDXBracketedGroupC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000047bafc	stp	x29, x30, [sp, #-0x10]!
000000000047bb00	mov	x29, sp
000000000047bb04	mov	x2, x1
000000000047bb08	mov	w1, #0x8017
000000000047bb0c	bl	__ZN9CDXObjectC2Eti
000000000047bb10	adrp	x8, 1358 ; 0x9c9000
000000000047bb14	add	x8, x8, #0xf0
000000000047bb18	str	x8, [x0]
000000000047bb1c	movi.2d	v0, #0000000000000000
000000000047bb20	stp	q0, q0, [x0, #0x30]
000000000047bb24	str	wzr, [x0, #0x50]
000000000047bb28	mov	x8, #0x4000000000000000
000000000047bb2c	str	x8, [x0, #0x58]
000000000047bb30	str	wzr, [x0, #0x60]
000000000047bb34	stp	xzr, xzr, [x0, #0x70]
000000000047bb38	str	xzr, [x0, #0x68]
000000000047bb3c	ldp	x29, x30, [sp], #0x10
000000000047bb40	ret
```

### `CDXBracketedGroup::CDXBracketedGroup(int)`

- **符号原名**：`__ZN17CDXBracketedGroupC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000047bb44	stp	x29, x30, [sp, #-0x10]!
000000000047bb48	mov	x29, sp
000000000047bb4c	mov	x2, x1
000000000047bb50	mov	w1, #0x8017
000000000047bb54	bl	__ZN9CDXObjectC2Eti
000000000047bb58	adrp	x8, 1358 ; 0x9c9000
000000000047bb5c	add	x8, x8, #0xf0
000000000047bb60	str	x8, [x0]
000000000047bb64	movi.2d	v0, #0000000000000000
000000000047bb68	stp	q0, q0, [x0, #0x30]
000000000047bb6c	str	wzr, [x0, #0x50]
000000000047bb70	mov	x8, #0x4000000000000000
000000000047bb74	str	x8, [x0, #0x58]
000000000047bb78	str	wzr, [x0, #0x60]
000000000047bb7c	stp	xzr, xzr, [x0, #0x70]
000000000047bb80	str	xzr, [x0, #0x68]
000000000047bb84	ldp	x29, x30, [sp], #0x10
000000000047bb88	ret
```

### `CDXBracketedGroup::Clone() const`

- **符号原名**：`__ZNK17CDXBracketedGroup5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000047bcc8	stp	x20, x19, [sp, #-0x20]!
000000000047bccc	stp	x29, x30, [sp, #0x10]
000000000047bcd0	add	x29, sp, #0x10
000000000047bcd4	mov	x20, x0
000000000047bcd8	mov	w0, #0x80
000000000047bcdc	bl	0x889298 ; symbol stub for: __Znwm
000000000047bce0	mov	x19, x0
000000000047bce4	mov	x1, x20
000000000047bce8	bl	__ZN17CDXBracketedGroupC2ERKS_
000000000047bcec	mov	x0, x19
000000000047bcf0	ldp	x29, x30, [sp, #0x10]
000000000047bcf4	ldp	x20, x19, [sp], #0x20
000000000047bcf8	ret
000000000047bcfc	mov	x20, x0
000000000047bd00	mov	x0, x19
000000000047bd04	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047bd08	mov	x0, x20
000000000047bd0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketedGroup::~CDXBracketedGroup()`

- **符号原名**：`__ZN17CDXBracketedGroupD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000047bcb4	stp	x29, x30, [sp, #-0x10]!
000000000047bcb8	mov	x29, sp
000000000047bcbc	bl	__ZN17CDXBracketedGroupD2Ev
000000000047bcc0	ldp	x29, x30, [sp], #0x10
000000000047bcc4	b	0x889280 ; symbol stub for: __ZdlPv
```


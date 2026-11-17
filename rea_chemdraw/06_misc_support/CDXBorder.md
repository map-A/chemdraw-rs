# 类反汇编规范：`CDXBorder`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXBorder::CDXBorder(int)` | 18 | Medium |
| `CDXBorder::CDXBorder(int)` | 18 | Medium |
| `CDXBorder::CDXBorder(CDXBorder const&)` | 23 | Medium |
| `CDXBorder::CDXBorder(CDXBorder const&)` | 1 | Trivial/Inline |
| `CDXBorder::Clone() const` | 18 | Medium |
| `CDXBorder::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXBorder::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 54 | Complex |
| `CDXBorder::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 63 | Complex |
| `CDXBorder::WriteAttributesTo(CDXDataSink&) const` | 41 | Complex |
| `CDXBorder::XMLWriteAttributes(XMLDataSink&) const` | 73 | Complex |
| `CDXBorder::~CDXBorder()` | 1 | Trivial/Inline |
| `CDXBorder::~CDXBorder()` | 5 | Medium |
| `CDXBorder::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXBorder::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK9CDXBorder18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000005415a0	sub	sp, sp, #0x40
00000000005415a4	stp	x20, x19, [sp, #0x20]
00000000005415a8	stp	x29, x30, [sp, #0x30]
00000000005415ac	add	x29, sp, #0x30
00000000005415b0	mov	x20, x1
00000000005415b4	mov	x19, x0
00000000005415b8	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
00000000005415bc	mov	x2, x19
00000000005415c0	ldr	w8, [x2, #0x34]!
00000000005415c4	cbz	w8, 0x5415d4
00000000005415c8	mov	x0, x20
00000000005415cc	mov	w1, #0xa01
00000000005415d0	bl	__Z17CDXMLPutAttributeI11CDXLineTypeEvR11XMLDataSinktRKT_
00000000005415d4	ldrb	w8, [x19, #0x30]
00000000005415d8	cbz	w8, 0x54161c
00000000005415dc	ldr	w8, [x19, #0x38]
00000000005415e0	scvtf	d0, w8
00000000005415e4	mov	x8, #0x3ef0000000000000
00000000005415e8	fmov	d1, x8
00000000005415ec	fmul	d0, d0, d1
00000000005415f0	add	x8, sp, #0x8
00000000005415f4	mov	w0, #0x2
00000000005415f8	bl	__Z16CDXValueToStringdi
00000000005415fc	add	x2, sp, #0x8
0000000000541600	mov	x0, x20
0000000000541604	mov	w1, #0x807
0000000000541608	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000054160c	ldrsb	w8, [sp, #0x1f]
0000000000541610	tbz	w8, #0x1f, 0x54161c
0000000000541614	ldr	x0, [sp, #0x8]
0000000000541618	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054161c	ldrb	w8, [x19, #0x31]
0000000000541620	cbz	w8, 0x541634
0000000000541624	add	x2, x19, #0x3c
0000000000541628	mov	x0, x20
000000000054162c	mov	w1, #0x301
0000000000541630	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
0000000000541634	ldrb	w8, [x19, #0x32]
0000000000541638	cbz	w8, 0x54167c
000000000054163c	ldr	h0, [x19, #0x40]
0000000000541640	ucvtf	d0, d0
0000000000541644	adrp	x8, 1047 ; 0x958000
0000000000541648	ldr	d1, [x8, #0x798]
000000000054164c	fdiv	d0, d0, d1
0000000000541650	add	x8, sp, #0x8
0000000000541654	mov	w0, #0x4
0000000000541658	bl	__Z16CDXValueToStringdi
000000000054165c	add	x2, sp, #0x8
0000000000541660	mov	x0, x20
0000000000541664	mov	w1, #0x306
0000000000541668	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000054166c	ldrsb	w8, [sp, #0x1f]
0000000000541670	tbz	w8, #0x1f, 0x54167c
0000000000541674	ldr	x0, [sp, #0x8]
0000000000541678	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054167c	ldr	w8, [x19, #0x44]!
0000000000541680	cbz	w8, 0x541694
0000000000541684	mov	x0, x20
0000000000541688	mov	w1, #0x825
000000000054168c	mov	x2, x19
0000000000541690	bl	__Z17CDXMLPutAttributeI11CDXSideTypeEvR11XMLDataSinktRKT_
0000000000541694	ldp	x29, x30, [sp, #0x30]
0000000000541698	ldp	x20, x19, [sp, #0x20]
000000000054169c	add	sp, sp, #0x40
00000000005416a0	ret
00000000005416a4	b	0x5416a8
00000000005416a8	mov	x19, x0
00000000005416ac	ldrsb	w8, [sp, #0x1f]
00000000005416b0	tbz	w8, #0x1f, 0x5416bc
00000000005416b4	ldr	x0, [sp, #0x8]
00000000005416b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005416bc	mov	x0, x19
00000000005416c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBorder::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDXBorder17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
0000000000541344	stp	x20, x19, [sp, #-0x20]!
0000000000541348	stp	x29, x30, [sp, #0x10]
000000000054134c	add	x29, sp, #0x10
0000000000541350	mov	x19, x0
0000000000541354	cmp	w1, #0x806
0000000000541358	b.le	0x54138c
000000000054135c	cmp	w1, #0x807
0000000000541360	b.eq	0x5413c4
0000000000541364	cmp	w1, #0x825
0000000000541368	b.eq	0x5413ec
000000000054136c	cmp	w1, #0xa01
0000000000541370	b.ne	0x541430
0000000000541374	adrp	x0, 1189 ; 0x9e6000
0000000000541378	add	x0, x0, #0x650
000000000054137c	mov	x1, x2
0000000000541380	bl	__ZN10XMLPutEnumI11CDXLineTypeE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000541384	str	w0, [x19, #0x34]
0000000000541388	b	0x541424
000000000054138c	cmp	w1, #0x301
0000000000541390	b.eq	0x541404
0000000000541394	cmp	w1, #0x306
0000000000541398	b.ne	0x541430
000000000054139c	ldrsb	w8, [x2, #0x17]
00000000005413a0	ldr	x9, [x2]
00000000005413a4	cmp	w8, #0x0
00000000005413a8	csel	x0, x9, x2, lt
00000000005413ac	bl	0x88943c ; symbol stub for: _atoi
00000000005413b0	neg	w8, w0
00000000005413b4	strh	w8, [x19, #0x40]
00000000005413b8	mov	w8, #0x1
00000000005413bc	strb	w8, [x19, #0x32]
00000000005413c0	b	0x541424
00000000005413c4	ldrsb	w8, [x2, #0x17]
00000000005413c8	ldr	x9, [x2]
00000000005413cc	cmp	w8, #0x0
00000000005413d0	csel	x0, x9, x2, lt
00000000005413d4	bl	0x889430 ; symbol stub for: _atof
00000000005413d8	fcvtzs	w8, d0, #0x10
00000000005413dc	str	w8, [x19, #0x38]
00000000005413e0	mov	w8, #0x1
00000000005413e4	strb	w8, [x19, #0x30]
00000000005413e8	b	0x541424
00000000005413ec	adrp	x0, 1190 ; 0x9e7000
00000000005413f0	add	x0, x0, #0x328
00000000005413f4	mov	x1, x2
00000000005413f8	bl	__ZN10XMLPutEnumI11CDXSideTypeE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000005413fc	str	w0, [x19, #0x44]
0000000000541400	b	0x541424
0000000000541404	ldrsb	w8, [x2, #0x17]
0000000000541408	ldr	x9, [x2]
000000000054140c	cmp	w8, #0x0
0000000000541410	csel	x0, x9, x2, lt
0000000000541414	bl	0x88943c ; symbol stub for: _atoi
0000000000541418	str	w0, [x19, #0x3c]
000000000054141c	mov	w8, #0x1
0000000000541420	strb	w8, [x19, #0x31]
0000000000541424	ldp	x29, x30, [sp, #0x10]
0000000000541428	ldp	x20, x19, [sp], #0x20
000000000054142c	ret
0000000000541430	mov	x0, x19
0000000000541434	ldp	x29, x30, [sp, #0x10]
0000000000541438	ldp	x20, x19, [sp], #0x20
000000000054143c	b	__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXBorder::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN9CDXBorder14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000054126c	stp	x20, x19, [sp, #-0x20]!
0000000000541270	stp	x29, x30, [sp, #0x10]
0000000000541274	add	x29, sp, #0x10
0000000000541278	mov	x19, x0
000000000054127c	cmp	w2, #0x806
0000000000541280	b.le	0x5412b8
0000000000541284	cmp	w2, #0xa01
0000000000541288	b.eq	0x5412e4
000000000054128c	cmp	w2, #0x825
0000000000541290	b.eq	0x5412f8
0000000000541294	cmp	w2, #0x807
0000000000541298	b.ne	0x541334
000000000054129c	mov	x0, x1
00000000005412a0	mov	x1, x3
00000000005412a4	bl	__ZN13CDXDataSource7GetUINTEm
00000000005412a8	str	w0, [x19, #0x38]
00000000005412ac	mov	w8, #0x1
00000000005412b0	strb	w8, [x19, #0x30]
00000000005412b4	b	0x541328
00000000005412b8	cmp	w2, #0x301
00000000005412bc	b.eq	0x54130c
00000000005412c0	cmp	w2, #0x306
00000000005412c4	b.ne	0x541334
00000000005412c8	mov	x0, x1
00000000005412cc	mov	x1, x3
00000000005412d0	bl	__ZN13CDXDataSource7GetUINTEm
00000000005412d4	strh	w0, [x19, #0x40]
00000000005412d8	mov	w8, #0x1
00000000005412dc	strb	w8, [x19, #0x32]
00000000005412e0	b	0x541328
00000000005412e4	mov	x0, x1
00000000005412e8	mov	x1, x3
00000000005412ec	bl	__ZN13CDXDataSource7GetUINTEm
00000000005412f0	str	w0, [x19, #0x34]
00000000005412f4	b	0x541328
00000000005412f8	mov	x0, x1
00000000005412fc	mov	x1, x3
0000000000541300	bl	__ZN13CDXDataSource7GetUINTEm
0000000000541304	str	w0, [x19, #0x44]
0000000000541308	b	0x541328
000000000054130c	mov	x0, x1
0000000000541310	mov	x1, x3
0000000000541314	bl	__ZN13CDXDataSource7GetUINTEm
0000000000541318	and	w8, w0, #0xffff
000000000054131c	str	w8, [x19, #0x3c]
0000000000541320	mov	w8, #0x1
0000000000541324	strb	w8, [x19, #0x31]
0000000000541328	ldp	x29, x30, [sp, #0x10]
000000000054132c	ldp	x20, x19, [sp], #0x20
0000000000541330	ret
0000000000541334	mov	x0, x19
0000000000541338	ldp	x29, x30, [sp, #0x10]
000000000054133c	ldp	x20, x19, [sp], #0x20
0000000000541340	b	__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm
```

### `CDXBorder::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK9CDXBorder17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000005414fc	stp	x20, x19, [sp, #-0x20]!
0000000000541500	stp	x29, x30, [sp, #0x10]
0000000000541504	add	x29, sp, #0x10
0000000000541508	mov	x19, x1
000000000054150c	mov	x20, x0
0000000000541510	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
0000000000541514	ldr	w8, [x20, #0x34]
0000000000541518	cbz	w8, 0x54152c
000000000054151c	sxtb	w2, w8
0000000000541520	mov	x0, x19
0000000000541524	mov	w1, #0xa01
0000000000541528	bl	__ZN11CDXDataSink12PutAttributeEta
000000000054152c	ldrb	w8, [x20, #0x30]
0000000000541530	cbz	w8, 0x541544
0000000000541534	ldr	w2, [x20, #0x38]
0000000000541538	mov	x0, x19
000000000054153c	mov	w1, #0x807
0000000000541540	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000541544	ldrb	w8, [x20, #0x31]
0000000000541548	cbz	w8, 0x54155c
000000000054154c	ldrsb	w2, [x20, #0x3c]
0000000000541550	mov	x0, x19
0000000000541554	mov	w1, #0x301
0000000000541558	bl	__ZN11CDXDataSink12PutAttributeEta
000000000054155c	ldrb	w8, [x20, #0x32]
0000000000541560	cbz	w8, 0x541574
0000000000541564	ldrh	w2, [x20, #0x40]
0000000000541568	mov	x0, x19
000000000054156c	mov	w1, #0x306
0000000000541570	bl	__ZN11CDXDataSink12PutAttributeEtt
0000000000541574	ldr	w8, [x20, #0x44]
0000000000541578	cbz	w8, 0x541594
000000000054157c	sxth	w2, w8
0000000000541580	mov	x0, x19
0000000000541584	mov	w1, #0x825
0000000000541588	ldp	x29, x30, [sp, #0x10]
000000000054158c	ldp	x20, x19, [sp], #0x20
0000000000541590	b	__ZN11CDXDataSink12PutAttributeEts
0000000000541594	ldp	x29, x30, [sp, #0x10]
0000000000541598	ldp	x20, x19, [sp], #0x20
000000000054159c	ret
```

### `CDXBorder::CDXBorder(CDXBorder const&)`

- **符号原名**：`__ZN9CDXBorderC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000005411b4	stp	x20, x19, [sp, #-0x20]!
00000000005411b8	stp	x29, x30, [sp, #0x10]
00000000005411bc	add	x29, sp, #0x10
00000000005411c0	mov	x19, x1
00000000005411c4	bl	__ZN9CDXObjectC2ERKS_
00000000005411c8	adrp	x8, 1162 ; 0x9cb000
00000000005411cc	add	x8, x8, #0x170
00000000005411d0	str	x8, [x0]
00000000005411d4	ldrb	w8, [x19, #0x30]
00000000005411d8	strb	w8, [x0, #0x30]
00000000005411dc	ldurh	w8, [x19, #0x31]
00000000005411e0	sturh	w8, [x0, #0x31]
00000000005411e4	ldur	d0, [x19, #0x34]
00000000005411e8	stur	d0, [x0, #0x34]
00000000005411ec	ldr	w8, [x19, #0x3c]
00000000005411f0	str	w8, [x0, #0x3c]
00000000005411f4	ldrh	w8, [x19, #0x40]
00000000005411f8	strh	w8, [x0, #0x40]
00000000005411fc	ldr	w8, [x19, #0x44]
0000000000541200	str	w8, [x0, #0x44]
0000000000541204	ldp	x29, x30, [sp, #0x10]
0000000000541208	ldp	x20, x19, [sp], #0x20
000000000054120c	ret
```

### `CDXBorder::CDXBorder(int)`

- **符号原名**：`__ZN9CDXBorderC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000541124	stp	x29, x30, [sp, #-0x10]!
0000000000541128	mov	x29, sp
000000000054112c	mov	x2, x1
0000000000541130	mov	w1, #0x801a
0000000000541134	bl	__ZN9CDXObjectC2Eti
0000000000541138	adrp	x8, 1162 ; 0x9cb000
000000000054113c	add	x8, x8, #0x170
0000000000541140	str	x8, [x0]
0000000000541144	strh	wzr, [x0, #0x30]
0000000000541148	strb	wzr, [x0, #0x32]
000000000054114c	adrp	x8, 1047 ; 0x958000
0000000000541150	ldr	d0, [x8, #0xa48]
0000000000541154	stur	d0, [x0, #0x34]
0000000000541158	str	wzr, [x0, #0x3c]
000000000054115c	strh	wzr, [x0, #0x40]
0000000000541160	str	wzr, [x0, #0x44]
0000000000541164	ldp	x29, x30, [sp], #0x10
0000000000541168	ret
```

### `CDXBorder::CDXBorder(int)`

- **符号原名**：`__ZN9CDXBorderC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000054116c	stp	x29, x30, [sp, #-0x10]!
0000000000541170	mov	x29, sp
0000000000541174	mov	x2, x1
0000000000541178	mov	w1, #0x801a
000000000054117c	bl	__ZN9CDXObjectC2Eti
0000000000541180	adrp	x8, 1162 ; 0x9cb000
0000000000541184	add	x8, x8, #0x170
0000000000541188	str	x8, [x0]
000000000054118c	strh	wzr, [x0, #0x30]
0000000000541190	strb	wzr, [x0, #0x32]
0000000000541194	adrp	x8, 1047 ; 0x958000
0000000000541198	ldr	d0, [x8, #0xa48]
000000000054119c	stur	d0, [x0, #0x34]
00000000005411a0	str	wzr, [x0, #0x3c]
00000000005411a4	strh	wzr, [x0, #0x40]
00000000005411a8	str	wzr, [x0, #0x44]
00000000005411ac	ldp	x29, x30, [sp], #0x10
00000000005411b0	ret
```

### `CDXBorder::Clone() const`

- **符号原名**：`__ZNK9CDXBorder5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000541214	stp	x20, x19, [sp, #-0x20]!
0000000000541218	stp	x29, x30, [sp, #0x10]
000000000054121c	add	x29, sp, #0x10
0000000000541220	mov	x20, x0
0000000000541224	mov	w0, #0x48
0000000000541228	bl	0x889298 ; symbol stub for: __Znwm
000000000054122c	mov	x19, x0
0000000000541230	mov	x1, x20
0000000000541234	bl	__ZN9CDXBorderC2ERKS_
0000000000541238	mov	x0, x19
000000000054123c	ldp	x29, x30, [sp, #0x10]
0000000000541240	ldp	x20, x19, [sp], #0x20
0000000000541244	ret
0000000000541248	mov	x20, x0
000000000054124c	mov	x0, x19
0000000000541250	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000541254	mov	x0, x20
0000000000541258	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBorder::~CDXBorder()`

- **符号原名**：`__ZN9CDXBorderD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005417c8	stp	x29, x30, [sp, #-0x10]!
00000000005417cc	mov	x29, sp
00000000005417d0	bl	__ZN9CDXObjectD2Ev
00000000005417d4	ldp	x29, x30, [sp], #0x10
00000000005417d8	b	0x889280 ; symbol stub for: __ZdlPv
```


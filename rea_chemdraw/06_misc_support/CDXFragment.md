# 类反汇编规范：`CDXFragment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXFragment::CDXFragment(int)` | 12 | Medium |
| `CDXFragment::CDXFragment(int)` | 12 | Medium |
| `CDXFragment::CDXFragment(CDXFragment const&)` | 23 | Medium |
| `CDXFragment::CDXFragment(CDXFragment const&)` | 1 | Trivial/Inline |
| `CDXFragment::~CDXFragment()` | 1 | Trivial/Inline |
| `CDXFragment::~CDXFragment()` | 1 | Trivial/Inline |
| `CDXFragment::~CDXFragment()` | 5 | Medium |
| `CDXFragment::Clone() const` | 18 | Medium |
| `CDXFragment::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXFragment::CountElements(std::__1::map<short, short, std::__1::less<short>, std::__1::allocator<std::__1::pair<short const, short>>>&)` | 124 | Complex |
| `CDXFragment::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 41 | Complex |
| `CDXFragment::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 49 | Complex |
| `CDXFragment::WriteAttributesTo(CDXDataSink&) const` | 21 | Medium |
| `CDXFragment::XMLWriteAttributes(XMLDataSink&) const` | 21 | Medium |
| `CDXFragment::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXFragment::CountElements(std::__1::map<short, short, std::__1::less<short>, std::__1::allocator<std::__1::pair<short const, short>>>&)`

- **符号原名**：`__ZN11CDXFragment13CountElementsERNSt3__13mapIssNS0_4lessIsEENS0_9allocatorINS0_4pairIKssEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：124 行

```asm
0000000000690578	sub	sp, sp, #0x80
000000000069057c	stp	x28, x27, [sp, #0x20]
0000000000690580	stp	x26, x25, [sp, #0x30]
0000000000690584	stp	x24, x23, [sp, #0x40]
0000000000690588	stp	x22, x21, [sp, #0x50]
000000000069058c	stp	x20, x19, [sp, #0x60]
0000000000690590	stp	x29, x30, [sp, #0x70]
0000000000690594	add	x29, sp, #0x70
0000000000690598	mov	x19, x1
000000000069059c	mov	w1, #0x8004
00000000006905a0	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000006905a4	cmp	x0, x1
00000000006905a8	b.eq	0x6906e4
00000000006905ac	mov	x24, x0
00000000006905b0	mov	x20, x1
00000000006905b4	adrp	x21, 837 ; 0x9d5000
00000000006905b8	add	x21, x21, #0x3e0
00000000006905bc	adrp	x22, 814 ; 0x9be000
00000000006905c0	add	x22, x22, #0xc00
00000000006905c4	add	x28, sp, #0xe
00000000006905c8	adrp	x23, 788 ; 0x9a4000
00000000006905cc	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006905d0	adrp	x25, 837 ; 0x9d5000
00000000006905d4	add	x25, x25, #0x1e0
00000000006905d8	ldr	x0, [x24, #0x28]
00000000006905dc	cbz	x0, 0x690734
00000000006905e0	mov	x1, x21
00000000006905e4	mov	x2, x22
00000000006905e8	mov	x3, #0x0
00000000006905ec	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006905f0	cbz	x0, 0x690734
00000000006905f4	mov	x26, x0
00000000006905f8	ldr	w8, [x0, #0x13c]
00000000006905fc	cmp	w8, #0x1
0000000000690600	b.ne	0x690634
0000000000690604	ldrh	w8, [x26, #0x140]
0000000000690608	strh	w8, [sp, #0xe]
000000000069060c	str	x28, [sp, #0x18]
0000000000690610	add	x1, sp, #0xe
0000000000690614	add	x3, sp, #0x18
0000000000690618	add	x4, sp, #0x10
000000000069061c	mov	x0, x19
0000000000690620	mov	x2, x23
0000000000690624	bl	__ZNSt3__16__treeINS_12__value_typeIssEENS_19__map_value_compareIsS2_NS_4lessIsEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIsJRKNS_21piecewise_construct_tENS_5tupleIJOsEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000690628	ldrh	w8, [x0, #0x1c]
000000000069062c	add	w8, w8, #0x1
0000000000690630	strh	w8, [x0, #0x1c]
0000000000690634	mov	x0, x26
0000000000690638	mov	w1, #0x8003
000000000069063c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000690640	cmp	x0, x1
0000000000690644	b.eq	0x6906ac
0000000000690648	mov	x27, x0
000000000069064c	mov	x26, x1
0000000000690650	ldr	x0, [x27, #0x28]
0000000000690654	cbz	x0, 0x690704
0000000000690658	mov	x1, x21
000000000069065c	mov	x2, x25
0000000000690660	mov	x3, #0x0
0000000000690664	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000690668	cbz	x0, 0x690704
000000000069066c	mov	x1, x19
0000000000690670	bl	__ZN11CDXFragment13CountElementsERNSt3__13mapIssNS0_4lessIsEENS0_9allocatorINS0_4pairIKssEEEEEE
0000000000690674	ldr	x9, [x27, #0x8]
0000000000690678	cbz	x9, 0x69068c
000000000069067c	mov	x8, x9
0000000000690680	ldr	x9, [x9]
0000000000690684	cbnz	x9, 0x69067c
0000000000690688	b	0x6906a0
000000000069068c	ldr	x8, [x27, #0x10]
0000000000690690	ldr	x9, [x8]
0000000000690694	cmp	x9, x27
0000000000690698	mov	x27, x8
000000000069069c	b.ne	0x69068c
00000000006906a0	mov	x27, x8
00000000006906a4	cmp	x8, x26
00000000006906a8	b.ne	0x690650
00000000006906ac	ldr	x9, [x24, #0x8]
00000000006906b0	cbz	x9, 0x6906c4
00000000006906b4	mov	x8, x9
00000000006906b8	ldr	x9, [x9]
00000000006906bc	cbnz	x9, 0x6906b4
00000000006906c0	b	0x6906d8
00000000006906c4	ldr	x8, [x24, #0x10]
00000000006906c8	ldr	x9, [x8]
00000000006906cc	cmp	x9, x24
00000000006906d0	mov	x24, x8
00000000006906d4	b.ne	0x6906c4
00000000006906d8	mov	x24, x8
00000000006906dc	cmp	x8, x20
00000000006906e0	b.ne	0x6905d8
00000000006906e4	ldp	x29, x30, [sp, #0x70]
00000000006906e8	ldp	x20, x19, [sp, #0x60]
00000000006906ec	ldp	x22, x21, [sp, #0x50]
00000000006906f0	ldp	x24, x23, [sp, #0x40]
00000000006906f4	ldp	x26, x25, [sp, #0x30]
00000000006906f8	ldp	x28, x27, [sp, #0x20]
00000000006906fc	add	sp, sp, #0x80
0000000000690700	ret
0000000000690704	mov	w0, #0x10
0000000000690708	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000069070c	mov	x19, x0
0000000000690710	adrp	x1, 682 ; 0x93a000
0000000000690714	add	x1, x1, #0x74c ; literal pool for: "Object with fragment tag is not a fragment"
0000000000690718	bl	0x888ba8 ; symbol stub for: __ZNSt11logic_errorC1EPKc
000000000069071c	adrp	x1, 788 ; 0x9a4000
0000000000690720	ldr	x1, [x1, #0x9a8] ; literal pool symbol address: __ZTISt11logic_error
0000000000690724	adrp	x2, 788 ; 0x9a4000
0000000000690728	ldr	x2, [x2, #0x3e8] ; literal pool symbol address: __ZNSt11logic_errorD1Ev
000000000069072c	mov	x0, x19
0000000000690730	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000690734	mov	w0, #0x10
0000000000690738	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000069073c	mov	x19, x0
0000000000690740	adrp	x1, 682 ; 0x93a000
0000000000690744	add	x1, x1, #0x729 ; literal pool for: "Object with node tag is not a node"
0000000000690748	bl	0x888ba8 ; symbol stub for: __ZNSt11logic_errorC1EPKc
000000000069074c	b	0x69071c
0000000000690750	b	0x690754
0000000000690754	mov	x20, x0
0000000000690758	mov	x0, x19
000000000069075c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000690760	mov	x0, x20
0000000000690764	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXFragment::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDXFragment17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
000000000069080c	cmp	w1, #0x508
0000000000690810	b.eq	0x690830
0000000000690814	cmp	w1, #0x507
0000000000690818	b.ne	0x690844
000000000069081c	ldrsb	w8, [x2, #0x17]
0000000000690820	tbnz	w8, #0x1f, 0x690848
0000000000690824	cmp	w8, #0x3
0000000000690828	b.eq	0x690858
000000000069082c	b	0x690880
0000000000690830	ldrsb	w8, [x2, #0x17]
0000000000690834	tbnz	w8, #0x1f, 0x69088c
0000000000690838	cmp	w8, #0x3
000000000069083c	b.eq	0x69089c
0000000000690840	b	0x6908c4
0000000000690844	b	__ZN18CDXGroupOrFragment17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000690848	ldr	x8, [x2, #0x8]
000000000069084c	cmp	x8, #0x3
0000000000690850	b.ne	0x690880
0000000000690854	ldr	x2, [x2]
0000000000690858	ldrh	w8, [x2]
000000000069085c	mov	w9, #0x6579
0000000000690860	eor	w8, w8, w9
0000000000690864	ldrb	w9, [x2, #0x2]
0000000000690868	mov	w10, #0x73
000000000069086c	eor	w9, w9, w10
0000000000690870	orr	w8, w8, w9
0000000000690874	cmp	w8, #0x0
0000000000690878	cset	w8, eq
000000000069087c	b	0x690884
0000000000690880	mov	w8, #0x0
0000000000690884	strb	w8, [x0, #0x155]
0000000000690888	ret
000000000069088c	ldr	x8, [x2, #0x8]
0000000000690890	cmp	x8, #0x3
0000000000690894	b.ne	0x6908c4
0000000000690898	ldr	x2, [x2]
000000000069089c	ldrh	w8, [x2]
00000000006908a0	mov	w9, #0x6579
00000000006908a4	eor	w8, w8, w9
00000000006908a8	ldrb	w9, [x2, #0x2]
00000000006908ac	mov	w10, #0x73
00000000006908b0	eor	w9, w9, w10
00000000006908b4	orr	w8, w8, w9
00000000006908b8	cmp	w8, #0x0
00000000006908bc	cset	w8, eq
00000000006908c0	b	0x6908c8
00000000006908c4	mov	w8, #0x0
00000000006908c8	strb	w8, [x0, #0x156]
00000000006908cc	ret
```

### `CDXFragment::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN11CDXFragment14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000690768	sub	sp, sp, #0x30
000000000069076c	stp	x20, x19, [sp, #0x10]
0000000000690770	stp	x29, x30, [sp, #0x20]
0000000000690774	add	x29, sp, #0x20
0000000000690778	mov	x8, x1
000000000069077c	mov	x19, x0
0000000000690780	cmp	w2, #0x508
0000000000690784	b.eq	0x6907bc
0000000000690788	cmp	w2, #0x507
000000000069078c	b.ne	0x6907f4
0000000000690790	ldr	x9, [x8]
0000000000690794	ldr	x9, [x9, #0x10]
0000000000690798	add	x1, sp, #0xe
000000000069079c	mov	x0, x8
00000000006907a0	mov	w2, #0x1
00000000006907a4	blr	x9
00000000006907a8	ldrb	w8, [sp, #0xe]
00000000006907ac	cmp	w8, #0x0
00000000006907b0	cset	w8, ne
00000000006907b4	strb	w8, [x19, #0x155]
00000000006907b8	b	0x6907e4
00000000006907bc	ldr	x9, [x8]
00000000006907c0	ldr	x9, [x9, #0x10]
00000000006907c4	add	x1, sp, #0xf
00000000006907c8	mov	x0, x8
00000000006907cc	mov	w2, #0x1
00000000006907d0	blr	x9
00000000006907d4	ldrb	w8, [sp, #0xf]
00000000006907d8	cmp	w8, #0x0
00000000006907dc	cset	w8, ne
00000000006907e0	strb	w8, [x19, #0x156]
00000000006907e4	ldp	x29, x30, [sp, #0x20]
00000000006907e8	ldp	x20, x19, [sp, #0x10]
00000000006907ec	add	sp, sp, #0x30
00000000006907f0	ret
00000000006907f4	mov	x0, x19
00000000006907f8	mov	x1, x8
00000000006907fc	ldp	x29, x30, [sp, #0x20]
0000000000690800	ldp	x20, x19, [sp, #0x10]
0000000000690804	add	sp, sp, #0x30
0000000000690808	b	__ZN18CDXGroupOrFragment14StoreAttributeER13CDXDataSourcetm
```

### `CDXFragment::CDXFragment(CDXFragment const&)`

- **符号原名**：`__ZN11CDXFragmentC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006904a4	stp	x20, x19, [sp, #-0x20]!
00000000006904a8	stp	x29, x30, [sp, #0x10]
00000000006904ac	add	x29, sp, #0x10
00000000006904b0	mov	x20, x1
00000000006904b4	mov	x19, x0
00000000006904b8	bl	__ZN18CDXGroupOrFragmentC2ERKS_
00000000006904bc	adrp	x8, 837 ; 0x9d5000
00000000006904c0	add	x8, x8, #0x148
00000000006904c4	str	x8, [x0]
00000000006904c8	add	x8, x0, #0x155
00000000006904cc	add	x9, x20, #0x155
00000000006904d0	ldrh	w9, [x9]
00000000006904d4	strh	w9, [x8]
00000000006904d8	bl	__Z12ConnectBondsP9CDXObject
00000000006904dc	mov	x0, x19
00000000006904e0	ldp	x29, x30, [sp, #0x10]
00000000006904e4	ldp	x20, x19, [sp], #0x20
00000000006904e8	ret
00000000006904ec	mov	x20, x0
00000000006904f0	mov	x0, x19
00000000006904f4	bl	__ZN18CDXGroupOrFragmentD2Ev
00000000006904f8	mov	x0, x20
00000000006904fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXFragment::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK11CDXFragment17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000006908d0	stp	x20, x19, [sp, #-0x20]!
00000000006908d4	stp	x29, x30, [sp, #0x10]
00000000006908d8	add	x29, sp, #0x10
00000000006908dc	mov	x19, x1
00000000006908e0	mov	x20, x0
00000000006908e4	bl	__ZNK18CDXGroupOrFragment17WriteAttributesToER11CDXDataSink
00000000006908e8	ldrb	w8, [x20, #0x155]
00000000006908ec	cbz	w8, 0x6908f8
00000000006908f0	mov	w1, #0x507
00000000006908f4	b	0x690904
00000000006908f8	ldrb	w8, [x20, #0x156]
00000000006908fc	cbz	w8, 0x690918
0000000000690900	mov	w1, #0x508
0000000000690904	mov	x0, x19
0000000000690908	mov	w2, #0x1
000000000069090c	ldp	x29, x30, [sp, #0x10]
0000000000690910	ldp	x20, x19, [sp], #0x20
0000000000690914	b	__ZN11CDXDataSink12PutAttributeEth
0000000000690918	ldp	x29, x30, [sp, #0x10]
000000000069091c	ldp	x20, x19, [sp], #0x20
0000000000690920	ret
```

### `CDXFragment::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK11CDXFragment18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000690924	stp	x20, x19, [sp, #-0x20]!
0000000000690928	stp	x29, x30, [sp, #0x10]
000000000069092c	add	x29, sp, #0x10
0000000000690930	mov	x19, x1
0000000000690934	mov	x20, x0
0000000000690938	bl	__ZNK18CDXGroupOrFragment18XMLWriteAttributesER11XMLDataSink
000000000069093c	ldrb	w8, [x20, #0x155]
0000000000690940	cbz	w8, 0x69094c
0000000000690944	mov	w1, #0x507
0000000000690948	b	0x690958
000000000069094c	ldrb	w8, [x20, #0x156]
0000000000690950	cbz	w8, 0x69096c
0000000000690954	mov	w1, #0x508
0000000000690958	mov	x0, x19
000000000069095c	mov	w2, #0x1
0000000000690960	ldp	x29, x30, [sp, #0x10]
0000000000690964	ldp	x20, x19, [sp], #0x20
0000000000690968	b	__Z17CDXMLPutAttributeR11XMLDataSinktb
000000000069096c	ldp	x29, x30, [sp, #0x10]
0000000000690970	ldp	x20, x19, [sp], #0x20
0000000000690974	ret
```

### `CDXFragment::Clone() const`

- **符号原名**：`__ZNK11CDXFragment5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000690520	stp	x20, x19, [sp, #-0x20]!
0000000000690524	stp	x29, x30, [sp, #0x10]
0000000000690528	add	x29, sp, #0x10
000000000069052c	mov	x20, x0
0000000000690530	mov	w0, #0x158
0000000000690534	bl	0x889298 ; symbol stub for: __Znwm
0000000000690538	mov	x19, x0
000000000069053c	mov	x1, x20
0000000000690540	bl	__ZN11CDXFragmentC2ERKS_
0000000000690544	mov	x0, x19
0000000000690548	ldp	x29, x30, [sp, #0x10]
000000000069054c	ldp	x20, x19, [sp], #0x20
0000000000690550	ret
0000000000690554	mov	x20, x0
0000000000690558	mov	x0, x19
000000000069055c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000690560	mov	x0, x20
0000000000690564	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXFragment::CDXFragment(int)`

- **符号原名**：`__ZN11CDXFragmentC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000690444	stp	x29, x30, [sp, #-0x10]!
0000000000690448	mov	x29, sp
000000000069044c	mov	x2, x1
0000000000690450	mov	w1, #0x8003
0000000000690454	bl	__ZN18CDXGroupOrFragmentC2Eti
0000000000690458	adrp	x8, 837 ; 0x9d5000
000000000069045c	add	x8, x8, #0x148
0000000000690460	str	x8, [x0]
0000000000690464	add	x8, x0, #0x155
0000000000690468	strh	wzr, [x8]
000000000069046c	ldp	x29, x30, [sp], #0x10
0000000000690470	ret
```

### `CDXFragment::CDXFragment(int)`

- **符号原名**：`__ZN11CDXFragmentC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000690474	stp	x29, x30, [sp, #-0x10]!
0000000000690478	mov	x29, sp
000000000069047c	mov	x2, x1
0000000000690480	mov	w1, #0x8003
0000000000690484	bl	__ZN18CDXGroupOrFragmentC2Eti
0000000000690488	adrp	x8, 837 ; 0x9d5000
000000000069048c	add	x8, x8, #0x148
0000000000690490	str	x8, [x0]
0000000000690494	add	x8, x0, #0x155
0000000000690498	strh	wzr, [x8]
000000000069049c	ldp	x29, x30, [sp], #0x10
00000000006904a0	ret
```

### `CDXFragment::~CDXFragment()`

- **符号原名**：`__ZN11CDXFragmentD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000069050c	stp	x29, x30, [sp, #-0x10]!
0000000000690510	mov	x29, sp
0000000000690514	bl	__ZN18CDXGroupOrFragmentD2Ev
0000000000690518	ldp	x29, x30, [sp], #0x10
000000000069051c	b	0x889280 ; symbol stub for: __ZdlPv
```


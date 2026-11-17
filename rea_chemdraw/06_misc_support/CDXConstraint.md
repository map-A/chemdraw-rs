# 类反汇编规范：`CDXConstraint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXConstraint::CDXConstraint(int)` | 15 | Medium |
| `CDXConstraint::CDXConstraint(int)` | 15 | Medium |
| `CDXConstraint::CDXConstraint(CDXConstraint const&)` | 31 | Medium |
| `CDXConstraint::CDXConstraint(CDXConstraint const&)` | 1 | Trivial/Inline |
| `CDXConstraint::Clone() const` | 18 | Medium |
| `CDXConstraint::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXConstraint::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 82 | Complex |
| `CDXConstraint::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 191 | Complex |
| `CDXConstraint::WriteAttributesTo(CDXDataSink&) const` | 42 | Complex |
| `CDXConstraint::XMLWriteAttributes(XMLDataSink&) const` | 38 | Complex |
| `CDXConstraint::~CDXConstraint()` | 1 | Trivial/Inline |
| `CDXConstraint::~CDXConstraint()` | 5 | Medium |
| `CDXConstraint::GetTag() const` | 2 | Trivial/Inline |
| `CDXConstraint::~CDXConstraint()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXConstraint::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13CDXConstraint17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：191 行

```asm
000000000033b6b8	sub	sp, sp, #0x170
000000000033b6bc	stp	x22, x21, [sp, #0x140]
000000000033b6c0	stp	x20, x19, [sp, #0x150]
000000000033b6c4	stp	x29, x30, [sp, #0x160]
000000000033b6c8	add	x29, sp, #0x160
000000000033b6cc	mov	x19, x0
000000000033b6d0	sub	w8, w1, #0xb82
000000000033b6d4	cmp	w8, #0x5
000000000033b6d8	b.hi	0x33b7a8
000000000033b6dc	adrp	x9, 1575 ; 0x962000
000000000033b6e0	add	x9, x9, #0x3e5
000000000033b6e4	adr	x10, #16
000000000033b6e8	ldrb	w11, [x9, x8]
000000000033b6ec	add	x10, x10, x11, lsl #2
000000000033b6f0	br	x10
000000000033b6f4	add	x20, sp, #0x10
000000000033b6f8	add	x0, sp, #0x10
000000000033b6fc	mov	x1, x2
000000000033b700	mov	w2, #0x8
000000000033b704	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000033b708	ldr	x8, [x19, #0x158]
000000000033b70c	str	x8, [x19, #0x160]
000000000033b710	str	x20, [sp]
000000000033b714	mov	x8, sp
000000000033b718	add	x1, x8, #0x8
000000000033b71c	add	x0, sp, #0x10
000000000033b720	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
000000000033b724	add	x5, x19, #0x158
000000000033b728	ldr	x8, [x0]
000000000033b72c	ldur	x8, [x8, #-0x18]
000000000033b730	add	x8, x0, x8
000000000033b734	ldrb	w8, [x8, #0x20]
000000000033b738	mov	w9, #0x5
000000000033b73c	tst	w8, w9
000000000033b740	b.eq	0x33b898
000000000033b744	mov	x1, #0x0
000000000033b748	str	xzr, [sp]
000000000033b74c	b	0x33b89c
000000000033b750	ldrsb	w8, [x2, #0x17]
000000000033b754	ldr	x9, [x2]
000000000033b758	cmp	w8, #0x0
000000000033b75c	csel	x0, x9, x2, lt
000000000033b760	bl	0x889430 ; symbol stub for: _atof
000000000033b764	str	d0, [x19, #0x140]
000000000033b768	b	0x33b97c
000000000033b76c	ldrsb	w8, [x2, #0x17]
000000000033b770	ldr	x9, [x2]
000000000033b774	cmp	w8, #0x0
000000000033b778	csel	x0, x9, x2, lt
000000000033b77c	bl	0x889430 ; symbol stub for: _atof
000000000033b780	str	d0, [x19, #0x148]
000000000033b784	b	0x33b97c
000000000033b788	ldrsb	w8, [x2, #0x17]
000000000033b78c	tbnz	w8, #0x1f, 0x33b7f8
000000000033b790	and	w8, w8, #0xff
000000000033b794	cmp	w8, #0x3
000000000033b798	b.eq	0x33b928
000000000033b79c	cmp	w8, #0x4
000000000033b7a0	b.eq	0x33b834
000000000033b7a4	b	0x33b918
000000000033b7a8	mov	x0, x19
000000000033b7ac	ldp	x29, x30, [sp, #0x160]
000000000033b7b0	ldp	x20, x19, [sp, #0x150]
000000000033b7b4	ldp	x22, x21, [sp, #0x140]
000000000033b7b8	add	sp, sp, #0x170
000000000033b7bc	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000033b7c0	adrp	x0, 1707 ; 0x9e6000
000000000033b7c4	add	x0, x0, #0xa0
000000000033b7c8	mov	x1, x2
000000000033b7cc	bl	__ZN10XMLPutEnumI17CDXConstraintTypeE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000033b7d0	str	w0, [x19, #0x138]
000000000033b7d4	b	0x33b97c
000000000033b7d8	ldrsb	w8, [x2, #0x17]
000000000033b7dc	tbnz	w8, #0x1f, 0x33b848
000000000033b7e0	and	w8, w8, #0xff
000000000033b7e4	cmp	w8, #0x3
000000000033b7e8	b.eq	0x33b954
000000000033b7ec	cmp	w8, #0x4
000000000033b7f0	b.eq	0x33b884
000000000033b7f4	b	0x33b920
000000000033b7f8	ldr	x8, [x2, #0x8]
000000000033b7fc	cmp	x8, #0x3
000000000033b800	b.ne	0x33b828
000000000033b804	ldr	x9, [x2]
000000000033b808	ldrh	w10, [x9]
000000000033b80c	mov	w11, #0x6579
000000000033b810	eor	w10, w10, w11
000000000033b814	ldrb	w9, [x9, #0x2]
000000000033b818	mov	w11, #0x73
000000000033b81c	eor	w9, w9, w11
000000000033b820	orr	w9, w10, w9
000000000033b824	cbz	w9, 0x33b990
000000000033b828	cmp	x8, #0x4
000000000033b82c	b.ne	0x33b918
000000000033b830	ldr	x2, [x2]
000000000033b834	ldr	w8, [x2]
000000000033b838	mov	w9, #0x7274
000000000033b83c	movk	w9, #0x6575, lsl #16
000000000033b840	cmp	w8, w9
000000000033b844	b	0x33b948
000000000033b848	ldr	x8, [x2, #0x8]
000000000033b84c	cmp	x8, #0x3
000000000033b850	b.ne	0x33b878
000000000033b854	ldr	x9, [x2]
000000000033b858	ldrh	w10, [x9]
000000000033b85c	mov	w11, #0x6579
000000000033b860	eor	w10, w10, w11
000000000033b864	ldrb	w9, [x9, #0x2]
000000000033b868	mov	w11, #0x73
000000000033b86c	eor	w9, w9, w11
000000000033b870	orr	w9, w10, w9
000000000033b874	cbz	w9, 0x33b998
000000000033b878	cmp	x8, #0x4
000000000033b87c	b.ne	0x33b920
000000000033b880	ldr	x2, [x2]
000000000033b884	ldr	w8, [x2]
000000000033b888	mov	w9, #0x7274
000000000033b88c	movk	w9, #0x6575, lsl #16
000000000033b890	cmp	w8, w9
000000000033b894	b	0x33b974
000000000033b898	ldr	x1, [sp]
000000000033b89c	ldr	x2, [sp, #0x8]
000000000033b8a0	sub	x8, x29, #0x38
000000000033b8a4	sub	x0, x29, #0x40
000000000033b8a8	mov	x3, #0x0
000000000033b8ac	mov	x4, #0x0
000000000033b8b0	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_16istream_iteratorIicNS_11char_traitsIcEElEES7_NS_20back_insert_iteratorINS_6vectorIiNS_9allocatorIiEEEEEEEENS_4pairIT_T1_EESF_T0_SG_
000000000033b8b4	adrp	x20, 1641 ; 0x9a4000
000000000033b8b8	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000033b8bc	ldr	x8, [x20]
000000000033b8c0	str	x8, [sp, #0x10]
000000000033b8c4	ldr	x9, [x20, #0x18]
000000000033b8c8	ldur	x8, [x8, #-0x18]
000000000033b8cc	add	x21, sp, #0x10
000000000033b8d0	str	x9, [x21, x8]
000000000033b8d4	add	x19, x21, #0x10
000000000033b8d8	adrp	x8, 1693 ; 0x9d8000
000000000033b8dc	add	x8, x8, #0x750
000000000033b8e0	add	x8, x8, #0x10
000000000033b8e4	str	x8, [sp, #0x20]
000000000033b8e8	ldrsb	w8, [sp, #0x77]
000000000033b8ec	tbz	w8, #0x1f, 0x33b8f8
000000000033b8f0	ldr	x0, [sp, #0x60]
000000000033b8f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033b8f8	mov	x0, x19
000000000033b8fc	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000033b900	add	x1, x20, #0x8
000000000033b904	add	x0, sp, #0x10
000000000033b908	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000033b90c	add	x0, x21, #0x78
000000000033b910	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000033b914	b	0x33b97c
000000000033b918	mov	w8, #0x0
000000000033b91c	b	0x33b94c
000000000033b920	mov	w8, #0x0
000000000033b924	b	0x33b978
000000000033b928	ldrh	w8, [x2]
000000000033b92c	mov	w9, #0x6579
000000000033b930	eor	w8, w8, w9
000000000033b934	ldrb	w9, [x2, #0x2]
000000000033b938	mov	w10, #0x73
000000000033b93c	eor	w9, w9, w10
000000000033b940	orr	w8, w8, w9
000000000033b944	cmp	w8, #0x0
000000000033b948	cset	w8, eq
000000000033b94c	strb	w8, [x19, #0x150]
000000000033b950	b	0x33b97c
000000000033b954	ldrh	w8, [x2]
000000000033b958	mov	w9, #0x6579
000000000033b95c	eor	w8, w8, w9
000000000033b960	ldrb	w9, [x2, #0x2]
000000000033b964	mov	w10, #0x73
000000000033b968	eor	w9, w9, w10
000000000033b96c	orr	w8, w8, w9
000000000033b970	cmp	w8, #0x0
000000000033b974	cset	w8, eq
000000000033b978	strb	w8, [x19, #0x151]
000000000033b97c	ldp	x29, x30, [sp, #0x160]
000000000033b980	ldp	x20, x19, [sp, #0x150]
000000000033b984	ldp	x22, x21, [sp, #0x140]
000000000033b988	add	sp, sp, #0x170
000000000033b98c	ret
000000000033b990	mov	w8, #0x1
000000000033b994	b	0x33b94c
000000000033b998	mov	w8, #0x1
000000000033b99c	b	0x33b978
000000000033b9a0	mov	x19, x0
000000000033b9a4	add	x0, sp, #0x10
000000000033b9a8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000033b9ac	mov	x0, x19
000000000033b9b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXConstraint::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN13CDXConstraint14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
000000000033b570	sub	sp, sp, #0x40
000000000033b574	stp	x20, x19, [sp, #0x20]
000000000033b578	stp	x29, x30, [sp, #0x30]
000000000033b57c	add	x29, sp, #0x30
000000000033b580	mov	x9, x1
000000000033b584	mov	x19, x0
000000000033b588	sub	w8, w2, #0xb82
000000000033b58c	cmp	w8, #0x5
000000000033b590	b.hi	0x33b5e8
000000000033b594	adrp	x10, 1575 ; 0x962000
000000000033b598	add	x10, x10, #0x3df
000000000033b59c	adr	x11, #16
000000000033b5a0	ldrb	w12, [x10, x8]
000000000033b5a4	add	x11, x11, x12, lsl #2
000000000033b5a8	br	x11
000000000033b5ac	add	x8, sp, #0x8
000000000033b5b0	mov	x0, x19
000000000033b5b4	mov	x1, x9
000000000033b5b8	mov	x2, x3
000000000033b5bc	bl	__ZN9CDXObject16ReadObjectIDListER13CDXDataSourcem
000000000033b5c0	ldr	x0, [x19, #0x158]
000000000033b5c4	cbz	x0, 0x33b5d0
000000000033b5c8	str	x0, [x19, #0x160]
000000000033b5cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033b5d0	ldur	q0, [sp, #0x8]
000000000033b5d4	add	x8, x19, #0x158
000000000033b5d8	str	q0, [x8]
000000000033b5dc	ldr	x8, [sp, #0x18]
000000000033b5e0	str	x8, [x19, #0x168]
000000000033b5e4	b	0x33b6a8
000000000033b5e8	mov	x0, x19
000000000033b5ec	mov	x1, x9
000000000033b5f0	ldp	x29, x30, [sp, #0x30]
000000000033b5f4	ldp	x20, x19, [sp, #0x20]
000000000033b5f8	add	sp, sp, #0x40
000000000033b5fc	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
000000000033b600	mov	x0, x9
000000000033b604	mov	x1, x3
000000000033b608	bl	__ZN13CDXDataSource7GetUINTEm
000000000033b60c	str	w0, [x19, #0x138]
000000000033b610	b	0x33b6a8
000000000033b614	ldr	x8, [x9]
000000000033b618	ldr	x8, [x8, #0x10]
000000000033b61c	add	x1, sp, #0x8
000000000033b620	mov	x0, x9
000000000033b624	mov	w2, #0x8
000000000033b628	blr	x8
000000000033b62c	ldr	d0, [sp, #0x8]
000000000033b630	str	d0, [x19, #0x140]
000000000033b634	b	0x33b6a8
000000000033b638	ldr	x8, [x9]
000000000033b63c	ldr	x8, [x8, #0x10]
000000000033b640	add	x1, sp, #0x8
000000000033b644	mov	x0, x9
000000000033b648	mov	w2, #0x8
000000000033b64c	blr	x8
000000000033b650	ldr	d0, [sp, #0x8]
000000000033b654	str	d0, [x19, #0x148]
000000000033b658	b	0x33b6a8
000000000033b65c	cbz	x3, 0x33b694
000000000033b660	mov	x0, x9
000000000033b664	mov	x1, x3
000000000033b668	bl	__ZN13CDXDataSource7GetUINTEm
000000000033b66c	cmp	w0, #0x0
000000000033b670	cset	w8, ne
000000000033b674	b	0x33b698
000000000033b678	cbz	x3, 0x33b6a0
000000000033b67c	mov	x0, x9
000000000033b680	mov	x1, x3
000000000033b684	bl	__ZN13CDXDataSource7GetUINTEm
000000000033b688	cmp	w0, #0x0
000000000033b68c	cset	w8, ne
000000000033b690	b	0x33b6a4
000000000033b694	mov	w8, #0x1
000000000033b698	strb	w8, [x19, #0x150]
000000000033b69c	b	0x33b6a8
000000000033b6a0	mov	w8, #0x1
000000000033b6a4	strb	w8, [x19, #0x151]
000000000033b6a8	ldp	x29, x30, [sp, #0x30]
000000000033b6ac	ldp	x20, x19, [sp, #0x20]
000000000033b6b0	add	sp, sp, #0x40
000000000033b6b4	ret
```

### `CDXConstraint::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK13CDXConstraint17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000033ba70	stp	x20, x19, [sp, #-0x20]!
000000000033ba74	stp	x29, x30, [sp, #0x10]
000000000033ba78	add	x29, sp, #0x10
000000000033ba7c	mov	x19, x1
000000000033ba80	mov	x20, x0
000000000033ba84	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
000000000033ba88	ldr	w8, [x20, #0x138]
000000000033ba8c	cbz	w8, 0x33baa0
000000000033ba90	sxtb	w2, w8
000000000033ba94	mov	x0, x19
000000000033ba98	mov	w1, #0xb83
000000000033ba9c	bl	__ZN11CDXDataSink12PutAttributeEta
000000000033baa0	ldr	d0, [x20, #0x140]
000000000033baa4	mov	x0, x19
000000000033baa8	mov	w1, #0xb84
000000000033baac	bl	__ZN11CDXDataSink12PutAttributeEtd
000000000033bab0	ldr	d0, [x20, #0x148]
000000000033bab4	mov	x0, x19
000000000033bab8	mov	w1, #0xb85
000000000033babc	bl	__ZN11CDXDataSink12PutAttributeEtd
000000000033bac0	ldrb	w8, [x20, #0x150]
000000000033bac4	cbz	w8, 0x33bae0
000000000033bac8	mov	x0, x19
000000000033bacc	mov	w1, #0xb86
000000000033bad0	bl	__ZN11CDXDataSink3PutEt
000000000033bad4	mov	x0, x19
000000000033bad8	mov	w1, #0x0
000000000033badc	bl	__ZN11CDXDataSink3PutEt
000000000033bae0	ldrb	w8, [x20, #0x151]
000000000033bae4	cbz	w8, 0x33bb00
000000000033bae8	mov	x0, x19
000000000033baec	mov	w1, #0xb87
000000000033baf0	bl	__ZN11CDXDataSink3PutEt
000000000033baf4	mov	x0, x19
000000000033baf8	mov	w1, #0x0
000000000033bafc	bl	__ZN11CDXDataSink3PutEt
000000000033bb00	add	x2, x20, #0x158
000000000033bb04	mov	x0, x19
000000000033bb08	mov	w1, #0xb82
000000000033bb0c	ldp	x29, x30, [sp, #0x10]
000000000033bb10	ldp	x20, x19, [sp], #0x20
000000000033bb14	b	__ZN11CDXDataSink27PutAttributeForObjectIDListEtRKNSt3__16vectorIiNS0_9allocatorIiEEEE
```

### `CDXConstraint::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK13CDXConstraint18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
000000000033bb18	stp	x20, x19, [sp, #-0x20]!
000000000033bb1c	stp	x29, x30, [sp, #0x10]
000000000033bb20	add	x29, sp, #0x10
000000000033bb24	mov	x19, x1
000000000033bb28	mov	x20, x0
000000000033bb2c	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
000000000033bb30	ldr	w8, [x20, #0x138]
000000000033bb34	cbz	w8, 0x33bb48
000000000033bb38	add	x2, x20, #0x138
000000000033bb3c	mov	x0, x19
000000000033bb40	mov	w1, #0xb83
000000000033bb44	bl	__Z17CDXMLPutAttributeI17CDXConstraintTypeEvR11XMLDataSinktRKT_
000000000033bb48	add	x2, x20, #0x140
000000000033bb4c	mov	x0, x19
000000000033bb50	mov	w1, #0xb84
000000000033bb54	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
000000000033bb58	add	x2, x20, #0x148
000000000033bb5c	mov	x0, x19
000000000033bb60	mov	w1, #0xb85
000000000033bb64	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
000000000033bb68	ldrb	w8, [x20, #0x150]
000000000033bb6c	cbz	w8, 0x33bb80
000000000033bb70	mov	x0, x19
000000000033bb74	mov	w1, #0xb86
000000000033bb78	mov	w2, #0x1
000000000033bb7c	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
000000000033bb80	ldrb	w8, [x20, #0x151]
000000000033bb84	cbz	w8, 0x33bb98
000000000033bb88	mov	x0, x19
000000000033bb8c	mov	w1, #0xb87
000000000033bb90	mov	w2, #0x1
000000000033bb94	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
000000000033bb98	add	x2, x20, #0x158
000000000033bb9c	mov	x0, x19
000000000033bba0	mov	w1, #0xb82
000000000033bba4	ldp	x29, x30, [sp, #0x10]
000000000033bba8	ldp	x20, x19, [sp], #0x20
000000000033bbac	b	__Z32CDXMLPutAttributeForObjectIDListR11XMLDataSinktRKNSt3__16vectorIiNS1_9allocatorIiEEEE
```

### `CDXConstraint::CDXConstraint(CDXConstraint const&)`

- **符号原名**：`__ZN13CDXConstraintC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000033b498	stp	x20, x19, [sp, #-0x20]!
000000000033b49c	stp	x29, x30, [sp, #0x10]
000000000033b4a0	add	x29, sp, #0x10
000000000033b4a4	mov	x20, x1
000000000033b4a8	mov	x19, x0
000000000033b4ac	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000033b4b0	adrp	x8, 1675 ; 0x9c6000
000000000033b4b4	add	x8, x8, #0x678
000000000033b4b8	str	x8, [x0]
000000000033b4bc	ldr	w8, [x20, #0x138]
000000000033b4c0	str	w8, [x0, #0x138]
000000000033b4c4	ldr	q0, [x20, #0x140]
000000000033b4c8	str	q0, [x0, #0x140]
000000000033b4cc	ldrh	w8, [x20, #0x150]
000000000033b4d0	strh	w8, [x0, #0x150]
000000000033b4d4	add	x0, x0, #0x158
000000000033b4d8	stp	xzr, xzr, [x19, #0x160]
000000000033b4dc	str	xzr, [x19, #0x158]
000000000033b4e0	ldp	x1, x2, [x20, #0x158]
000000000033b4e4	sub	x8, x2, x1
000000000033b4e8	asr	x3, x8, #2
000000000033b4ec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000033b4f0	mov	x0, x19
000000000033b4f4	ldp	x29, x30, [sp, #0x10]
000000000033b4f8	ldp	x20, x19, [sp], #0x20
000000000033b4fc	ret
000000000033b500	mov	x20, x0
000000000033b504	mov	x0, x19
000000000033b508	bl	__ZN16CDXGraphicObjectD2Ev
000000000033b50c	mov	x0, x20
000000000033b510	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXConstraint::Clone() const`

- **符号原名**：`__ZNK13CDXConstraint5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000033b518	stp	x20, x19, [sp, #-0x20]!
000000000033b51c	stp	x29, x30, [sp, #0x10]
000000000033b520	add	x29, sp, #0x10
000000000033b524	mov	x20, x0
000000000033b528	mov	w0, #0x170
000000000033b52c	bl	0x889298 ; symbol stub for: __Znwm
000000000033b530	mov	x19, x0
000000000033b534	mov	x1, x20
000000000033b538	bl	__ZN13CDXConstraintC2ERKS_
000000000033b53c	mov	x0, x19
000000000033b540	ldp	x29, x30, [sp, #0x10]
000000000033b544	ldp	x20, x19, [sp], #0x20
000000000033b548	ret
000000000033b54c	mov	x20, x0
000000000033b550	mov	x0, x19
000000000033b554	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033b558	mov	x0, x20
000000000033b55c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXConstraint::CDXConstraint(int)`

- **符号原名**：`__ZN13CDXConstraintC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000033b420	stp	x29, x30, [sp, #-0x10]!
000000000033b424	mov	x29, sp
000000000033b428	mov	x2, x1
000000000033b42c	mov	w1, #0x801c
000000000033b430	bl	__ZN16CDXGraphicObjectC2Eti
000000000033b434	adrp	x8, 1675 ; 0x9c6000
000000000033b438	add	x8, x8, #0x678
000000000033b43c	str	x8, [x0]
000000000033b440	str	wzr, [x0, #0x138]
000000000033b444	stp	xzr, xzr, [x0, #0x160]
000000000033b448	str	xzr, [x0, #0x158]
000000000033b44c	stp	xzr, xzr, [x0, #0x140]
000000000033b450	strh	wzr, [x0, #0x150]
000000000033b454	ldp	x29, x30, [sp], #0x10
000000000033b458	ret
```

### `CDXConstraint::CDXConstraint(int)`

- **符号原名**：`__ZN13CDXConstraintC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000033b45c	stp	x29, x30, [sp, #-0x10]!
000000000033b460	mov	x29, sp
000000000033b464	mov	x2, x1
000000000033b468	mov	w1, #0x801c
000000000033b46c	bl	__ZN16CDXGraphicObjectC2Eti
000000000033b470	adrp	x8, 1675 ; 0x9c6000
000000000033b474	add	x8, x8, #0x678
000000000033b478	str	x8, [x0]
000000000033b47c	str	wzr, [x0, #0x138]
000000000033b480	stp	xzr, xzr, [x0, #0x160]
000000000033b484	str	xzr, [x0, #0x158]
000000000033b488	stp	xzr, xzr, [x0, #0x140]
000000000033b48c	strh	wzr, [x0, #0x150]
000000000033b490	ldp	x29, x30, [sp], #0x10
000000000033b494	ret
```

### `CDXConstraint::~CDXConstraint()`

- **符号原名**：`__ZN13CDXConstraintD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000033bcd0	stp	x20, x19, [sp, #-0x20]!
000000000033bcd4	stp	x29, x30, [sp, #0x10]
000000000033bcd8	add	x29, sp, #0x10
000000000033bcdc	mov	x19, x0
000000000033bce0	adrp	x8, 1675 ; 0x9c6000
000000000033bce4	add	x8, x8, #0x678
000000000033bce8	str	x8, [x0]
000000000033bcec	ldr	x0, [x0, #0x158]
000000000033bcf0	cbz	x0, 0x33bcfc
000000000033bcf4	str	x0, [x19, #0x160]
000000000033bcf8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033bcfc	mov	x0, x19
000000000033bd00	ldp	x29, x30, [sp, #0x10]
000000000033bd04	ldp	x20, x19, [sp], #0x20
000000000033bd08	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXConstraint::~CDXConstraint()`

- **符号原名**：`__ZN13CDXConstraintD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000033bcb4	stp	x29, x30, [sp, #-0x10]!
000000000033bcb8	mov	x29, sp
000000000033bcbc	bl	__ZN13CDXConstraintD2Ev
000000000033bcc0	ldp	x29, x30, [sp], #0x10
000000000033bcc4	b	0x889280 ; symbol stub for: __ZdlPv
```


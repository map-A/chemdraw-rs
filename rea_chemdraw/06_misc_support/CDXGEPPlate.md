# 类反汇编规范：`CDXGEPPlate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXGEPPlate::CDXGEPPlate(int)` | 15 | Medium |
| `CDXGEPPlate::CDXGEPPlate(int)` | 15 | Medium |
| `CDXGEPPlate::CDXGEPPlate(CDXGEPPlate const&)` | 23 | Medium |
| `CDXGEPPlate::CDXGEPPlate(CDXGEPPlate const&)` | 23 | Medium |
| `CDXGEPPlate::Clone() const` | 33 | Complex |
| `CDXGEPPlate::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXGEPPlate::XMLWriteAttributes(XMLDataSink&) const` | 49 | Complex |
| `CDXGEPPlate::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 97 | Complex |
| `CDXGEPPlate::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 42 | Complex |
| `CDXGEPPlate::WriteAttributesTo(CDXDataSink&) const` | 44 | Complex |
| `CDXGEPPlate::~CDXGEPPlate()` | 1 | Trivial/Inline |
| `CDXGEPPlate::~CDXGEPPlate()` | 5 | Medium |
| `CDXGEPPlate::GetTag() const` | 2 | Trivial/Inline |
| `CDXGEPPlate::GetItemTypeID() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXGEPPlate::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDXGEPPlate17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
00000000003d8240	stp	x20, x19, [sp, #-0x20]!
00000000003d8244	stp	x29, x30, [sp, #0x10]
00000000003d8248	add	x29, sp, #0x10
00000000003d824c	mov	x19, x0
00000000003d8250	sub	w8, w1, #0xab3
00000000003d8254	cmp	w8, #0x7
00000000003d8258	b.hi	0x3d82e8
00000000003d825c	adrp	x9, 1421 ; 0x965000
00000000003d8260	add	x9, x9, #0xb5c
00000000003d8264	adr	x10, #16
00000000003d8268	ldrb	w11, [x9, x8]
00000000003d826c	add	x10, x10, x11, lsl #2
00000000003d8270	br	x10
00000000003d8274	ldrsb	w8, [x2, #0x17]
00000000003d8278	tbnz	w8, #0x1f, 0x3d8330
00000000003d827c	and	w8, w8, #0xff
00000000003d8280	cmp	w8, #0x3
00000000003d8284	b.eq	0x3d8388
00000000003d8288	cmp	w8, #0x4
00000000003d828c	b.eq	0x3d836c
00000000003d8290	b	0x3d8380
00000000003d8294	ldrsb	w8, [x2, #0x17]
00000000003d8298	ldr	x9, [x2]
00000000003d829c	cmp	w8, #0x0
00000000003d82a0	csel	x0, x9, x2, lt
00000000003d82a4	bl	0x88943c ; symbol stub for: _atoi
00000000003d82a8	str	w0, [x19, #0x15c]
00000000003d82ac	b	0x3d83b0
00000000003d82b0	ldrsb	w8, [x2, #0x17]
00000000003d82b4	ldr	x9, [x2]
00000000003d82b8	cmp	w8, #0x0
00000000003d82bc	csel	x0, x9, x2, lt
00000000003d82c0	bl	0x88943c ; symbol stub for: _atoi
00000000003d82c4	str	w0, [x19, #0x164]
00000000003d82c8	b	0x3d83b0
00000000003d82cc	ldrsb	w8, [x2, #0x17]
00000000003d82d0	ldr	x9, [x2]
00000000003d82d4	cmp	w8, #0x0
00000000003d82d8	csel	x0, x9, x2, lt
00000000003d82dc	bl	0x88943c ; symbol stub for: _atoi
00000000003d82e0	str	w0, [x19, #0x168]
00000000003d82e4	b	0x3d83b0
00000000003d82e8	mov	x0, x19
00000000003d82ec	ldp	x29, x30, [sp, #0x10]
00000000003d82f0	ldp	x20, x19, [sp], #0x20
00000000003d82f4	b	__ZN12CDXPlateBase17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003d82f8	ldrsb	w8, [x2, #0x17]
00000000003d82fc	ldr	x9, [x2]
00000000003d8300	cmp	w8, #0x0
00000000003d8304	csel	x0, x9, x2, lt
00000000003d8308	bl	0x88943c ; symbol stub for: _atoi
00000000003d830c	str	w0, [x19, #0x16c]
00000000003d8310	b	0x3d83b0
00000000003d8314	ldrsb	w8, [x2, #0x17]
00000000003d8318	ldr	x9, [x2]
00000000003d831c	cmp	w8, #0x0
00000000003d8320	csel	x0, x9, x2, lt
00000000003d8324	bl	0x889430 ; symbol stub for: _atof
00000000003d8328	str	d0, [x19, #0x170]
00000000003d832c	b	0x3d83b0
00000000003d8330	ldr	x8, [x2, #0x8]
00000000003d8334	cmp	x8, #0x3
00000000003d8338	b.ne	0x3d8360
00000000003d833c	ldr	x9, [x2]
00000000003d8340	ldrh	w10, [x9]
00000000003d8344	mov	w11, #0x6579
00000000003d8348	eor	w10, w10, w11
00000000003d834c	ldrb	w9, [x9, #0x2]
00000000003d8350	mov	w11, #0x73
00000000003d8354	eor	w9, w9, w11
00000000003d8358	orr	w9, w10, w9
00000000003d835c	cbz	w9, 0x3d83bc
00000000003d8360	cmp	x8, #0x4
00000000003d8364	b.ne	0x3d8380
00000000003d8368	ldr	x2, [x2]
00000000003d836c	ldr	w8, [x2]
00000000003d8370	mov	w9, #0x7274
00000000003d8374	movk	w9, #0x6575, lsl #16
00000000003d8378	cmp	w8, w9
00000000003d837c	b	0x3d83a8
00000000003d8380	mov	w8, #0x0
00000000003d8384	b	0x3d83ac
00000000003d8388	ldrh	w8, [x2]
00000000003d838c	mov	w9, #0x6579
00000000003d8390	eor	w8, w8, w9
00000000003d8394	ldrb	w9, [x2, #0x2]
00000000003d8398	mov	w10, #0x73
00000000003d839c	eor	w9, w9, w10
00000000003d83a0	orr	w8, w8, w9
00000000003d83a4	cmp	w8, #0x0
00000000003d83a8	cset	w8, eq
00000000003d83ac	strb	w8, [x19, #0x160]
00000000003d83b0	ldp	x29, x30, [sp, #0x10]
00000000003d83b4	ldp	x20, x19, [sp], #0x20
00000000003d83b8	ret
00000000003d83bc	mov	w8, #0x1
00000000003d83c0	b	0x3d83ac
```

### `CDXGEPPlate::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK11CDXGEPPlate18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
00000000003d817c	stp	x22, x21, [sp, #-0x30]!
00000000003d8180	stp	x20, x19, [sp, #0x10]
00000000003d8184	stp	x29, x30, [sp, #0x20]
00000000003d8188	add	x29, sp, #0x20
00000000003d818c	mov	x19, x1
00000000003d8190	mov	x20, x0
00000000003d8194	bl	__ZNK12CDXPlateBase18XMLWriteAttributesER11XMLDataSink
00000000003d8198	ldr	w8, [x20, #0x15c]
00000000003d819c	cbz	w8, 0x3d81b0
00000000003d81a0	add	x2, x20, #0x15c
00000000003d81a4	mov	x0, x19
00000000003d81a8	mov	w1, #0xab4
00000000003d81ac	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
00000000003d81b0	ldr	w8, [x20, #0x164]
00000000003d81b4	ldr	w9, [x20, #0x168]
00000000003d81b8	cmp	w8, w9
00000000003d81bc	b.ge	0x3d81e4
00000000003d81c0	add	x2, x20, #0x164
00000000003d81c4	add	x21, x20, #0x168
00000000003d81c8	mov	x0, x19
00000000003d81cc	mov	w1, #0xab5
00000000003d81d0	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
00000000003d81d4	mov	x0, x19
00000000003d81d8	mov	w1, #0xab6
00000000003d81dc	mov	x2, x21
00000000003d81e0	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
00000000003d81e4	ldrb	w8, [x20, #0x160]
00000000003d81e8	cbz	w8, 0x3d820c
00000000003d81ec	mov	x0, x19
00000000003d81f0	mov	w1, #0xab3
00000000003d81f4	mov	w2, #0x1
00000000003d81f8	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
00000000003d81fc	add	x2, x20, #0x170
00000000003d8200	mov	x0, x19
00000000003d8204	mov	w1, #0xaba
00000000003d8208	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
00000000003d820c	ldr	w8, [x20, #0x16c]
00000000003d8210	cbz	w8, 0x3d8230
00000000003d8214	add	x2, x20, #0x16c
00000000003d8218	mov	x0, x19
00000000003d821c	mov	w1, #0xab9
00000000003d8220	ldp	x29, x30, [sp, #0x20]
00000000003d8224	ldp	x20, x19, [sp, #0x10]
00000000003d8228	ldp	x22, x21, [sp], #0x30
00000000003d822c	b	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
00000000003d8230	ldp	x29, x30, [sp, #0x20]
00000000003d8234	ldp	x20, x19, [sp, #0x10]
00000000003d8238	ldp	x22, x21, [sp], #0x30
00000000003d823c	ret
```

### `CDXGEPPlate::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK11CDXGEPPlate17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000003d846c	stp	x20, x19, [sp, #-0x20]!
00000000003d8470	stp	x29, x30, [sp, #0x10]
00000000003d8474	add	x29, sp, #0x10
00000000003d8478	mov	x19, x1
00000000003d847c	mov	x20, x0
00000000003d8480	bl	__ZNK12CDXPlateBase17WriteAttributesToER11CDXDataSink
00000000003d8484	ldr	w2, [x20, #0x15c]
00000000003d8488	cbz	w2, 0x3d8498
00000000003d848c	mov	x0, x19
00000000003d8490	mov	w1, #0xab4
00000000003d8494	bl	__ZN11CDXDataSink12PutAttributeEti
00000000003d8498	ldr	w2, [x20, #0x164]
00000000003d849c	ldr	w8, [x20, #0x168]
00000000003d84a0	cmp	w2, w8
00000000003d84a4	b.ge	0x3d84c4
00000000003d84a8	mov	x0, x19
00000000003d84ac	mov	w1, #0xab5
00000000003d84b0	bl	__ZN11CDXDataSink12PutAttributeEti
00000000003d84b4	ldr	w2, [x20, #0x168]
00000000003d84b8	mov	x0, x19
00000000003d84bc	mov	w1, #0xab6
00000000003d84c0	bl	__ZN11CDXDataSink12PutAttributeEti
00000000003d84c4	ldrb	w8, [x20, #0x160]
00000000003d84c8	cbz	w8, 0x3d84f4
00000000003d84cc	mov	x0, x19
00000000003d84d0	mov	w1, #0xab3
00000000003d84d4	bl	__ZN11CDXDataSink3PutEt
00000000003d84d8	mov	x0, x19
00000000003d84dc	mov	w1, #0x0
00000000003d84e0	bl	__ZN11CDXDataSink3PutEt
00000000003d84e4	ldr	d0, [x20, #0x170]
00000000003d84e8	mov	x0, x19
00000000003d84ec	mov	w1, #0xaba
00000000003d84f0	bl	__ZN11CDXDataSink12PutAttributeEtd
00000000003d84f4	ldr	w2, [x20, #0x16c]
00000000003d84f8	cbz	w2, 0x3d8510
00000000003d84fc	mov	x0, x19
00000000003d8500	mov	w1, #0xab9
00000000003d8504	ldp	x29, x30, [sp, #0x10]
00000000003d8508	ldp	x20, x19, [sp], #0x20
00000000003d850c	b	__ZN11CDXDataSink12PutAttributeEti
00000000003d8510	ldp	x29, x30, [sp, #0x10]
00000000003d8514	ldp	x20, x19, [sp], #0x20
00000000003d8518	ret
```

### `CDXGEPPlate::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN11CDXGEPPlate14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000003d83c4	stp	x20, x19, [sp, #-0x20]!
00000000003d83c8	stp	x29, x30, [sp, #0x10]
00000000003d83cc	add	x29, sp, #0x10
00000000003d83d0	mov	x19, x0
00000000003d83d4	sub	w8, w2, #0xab3
00000000003d83d8	cmp	w8, #0x7
00000000003d83dc	b.hi	0x3d8434
00000000003d83e0	adrp	x9, 1421 ; 0x965000
00000000003d83e4	add	x9, x9, #0xb64
00000000003d83e8	adr	x10, #16
00000000003d83ec	ldrb	w11, [x9, x8]
00000000003d83f0	add	x10, x10, x11, lsl #2
00000000003d83f4	br	x10
00000000003d83f8	mov	w8, #0x1
00000000003d83fc	strb	w8, [x19, #0x160]
00000000003d8400	b	0x3d8460
00000000003d8404	mov	x0, x1
00000000003d8408	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000003d840c	str	w0, [x19, #0x15c]
00000000003d8410	b	0x3d8460
00000000003d8414	mov	x0, x1
00000000003d8418	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000003d841c	str	w0, [x19, #0x164]
00000000003d8420	b	0x3d8460
00000000003d8424	mov	x0, x1
00000000003d8428	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000003d842c	str	w0, [x19, #0x168]
00000000003d8430	b	0x3d8460
00000000003d8434	mov	x0, x19
00000000003d8438	ldp	x29, x30, [sp, #0x10]
00000000003d843c	ldp	x20, x19, [sp], #0x20
00000000003d8440	b	__ZN12CDXPlateBase14StoreAttributeER13CDXDataSourcetm
00000000003d8444	mov	x0, x1
00000000003d8448	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000003d844c	str	w0, [x19, #0x16c]
00000000003d8450	b	0x3d8460
00000000003d8454	mov	x0, x1
00000000003d8458	bl	__ZN13CDXDataSource10GetFLOAT64Ev
00000000003d845c	str	d0, [x19, #0x170]
00000000003d8460	ldp	x29, x30, [sp, #0x10]
00000000003d8464	ldp	x20, x19, [sp], #0x20
00000000003d8468	ret
```

### `CDXGEPPlate::Clone() const`

- **符号原名**：`__ZNK11CDXGEPPlate5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000003d80e8	stp	x20, x19, [sp, #-0x20]!
00000000003d80ec	stp	x29, x30, [sp, #0x10]
00000000003d80f0	add	x29, sp, #0x10
00000000003d80f4	mov	x19, x0
00000000003d80f8	mov	w0, #0x178
00000000003d80fc	bl	0x889298 ; symbol stub for: __Znwm
00000000003d8100	mov	x20, x0
00000000003d8104	mov	x1, x19
00000000003d8108	bl	__ZN12CDXPlateBaseC2ERKS_
00000000003d810c	adrp	x8, 1520 ; 0x9c8000
00000000003d8110	add	x8, x8, #0x3f0
00000000003d8114	str	x8, [x20]
00000000003d8118	ldr	w8, [x19, #0x15c]
00000000003d811c	str	w8, [x20, #0x15c]
00000000003d8120	ldrb	w8, [x19, #0x160]
00000000003d8124	strb	w8, [x20, #0x160]
00000000003d8128	add	x8, x20, #0x164
00000000003d812c	add	x9, x19, #0x164
00000000003d8130	ldr	d0, [x9]
00000000003d8134	str	d0, [x8]
00000000003d8138	ldr	w8, [x19, #0x16c]
00000000003d813c	str	w8, [x20, #0x16c]
00000000003d8140	ldr	d0, [x19, #0x170]
00000000003d8144	str	d0, [x20, #0x170]
00000000003d8148	mov	x0, x20
00000000003d814c	ldp	x29, x30, [sp, #0x10]
00000000003d8150	ldp	x20, x19, [sp], #0x20
00000000003d8154	ret
00000000003d8158	mov	x19, x0
00000000003d815c	mov	x0, x20
00000000003d8160	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d8164	mov	x0, x19
00000000003d8168	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXGEPPlate::CDXGEPPlate(CDXGEPPlate const&)`

- **符号原名**：`__ZN11CDXGEPPlateC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000003d8030	stp	x20, x19, [sp, #-0x20]!
00000000003d8034	stp	x29, x30, [sp, #0x10]
00000000003d8038	add	x29, sp, #0x10
00000000003d803c	mov	x19, x1
00000000003d8040	bl	__ZN12CDXPlateBaseC2ERKS_
00000000003d8044	adrp	x8, 1520 ; 0x9c8000
00000000003d8048	add	x8, x8, #0x3f0
00000000003d804c	str	x8, [x0]
00000000003d8050	ldr	w8, [x19, #0x15c]
00000000003d8054	str	w8, [x0, #0x15c]
00000000003d8058	ldrb	w8, [x19, #0x160]
00000000003d805c	strb	w8, [x0, #0x160]
00000000003d8060	add	x8, x0, #0x164
00000000003d8064	add	x9, x19, #0x164
00000000003d8068	ldr	d0, [x9]
00000000003d806c	str	d0, [x8]
00000000003d8070	ldr	w8, [x19, #0x16c]
00000000003d8074	str	w8, [x0, #0x16c]
00000000003d8078	ldr	d0, [x19, #0x170]
00000000003d807c	str	d0, [x0, #0x170]
00000000003d8080	ldp	x29, x30, [sp, #0x10]
00000000003d8084	ldp	x20, x19, [sp], #0x20
00000000003d8088	ret
```

### `CDXGEPPlate::CDXGEPPlate(CDXGEPPlate const&)`

- **符号原名**：`__ZN11CDXGEPPlateC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000003d808c	stp	x20, x19, [sp, #-0x20]!
00000000003d8090	stp	x29, x30, [sp, #0x10]
00000000003d8094	add	x29, sp, #0x10
00000000003d8098	mov	x19, x1
00000000003d809c	bl	__ZN12CDXPlateBaseC2ERKS_
00000000003d80a0	adrp	x8, 1520 ; 0x9c8000
00000000003d80a4	add	x8, x8, #0x3f0
00000000003d80a8	str	x8, [x0]
00000000003d80ac	ldr	w8, [x19, #0x15c]
00000000003d80b0	str	w8, [x0, #0x15c]
00000000003d80b4	ldrb	w8, [x19, #0x160]
00000000003d80b8	strb	w8, [x0, #0x160]
00000000003d80bc	add	x8, x0, #0x164
00000000003d80c0	add	x9, x19, #0x164
00000000003d80c4	ldr	d0, [x9]
00000000003d80c8	str	d0, [x8]
00000000003d80cc	ldr	w8, [x19, #0x16c]
00000000003d80d0	str	w8, [x0, #0x16c]
00000000003d80d4	ldr	d0, [x19, #0x170]
00000000003d80d8	str	d0, [x0, #0x170]
00000000003d80dc	ldp	x29, x30, [sp, #0x10]
00000000003d80e0	ldp	x20, x19, [sp], #0x20
00000000003d80e4	ret
```

### `CDXGEPPlate::CDXGEPPlate(int)`

- **符号原名**：`__ZN11CDXGEPPlateC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003d7fb8	stp	x29, x30, [sp, #-0x10]!
00000000003d7fbc	mov	x29, sp
00000000003d7fc0	bl	__ZN12CDXPlateBaseC2Ei
00000000003d7fc4	adrp	x8, 1521 ; 0x9c8000
00000000003d7fc8	add	x8, x8, #0x3f0
00000000003d7fcc	str	x8, [x0]
00000000003d7fd0	str	wzr, [x0, #0x15c]
00000000003d7fd4	strb	wzr, [x0, #0x160]
00000000003d7fd8	add	x8, x0, #0x164
00000000003d7fdc	movi.2d	v0, #0xffffffffffffffff
00000000003d7fe0	str	d0, [x8]
00000000003d7fe4	str	wzr, [x0, #0x16c]
00000000003d7fe8	str	xzr, [x0, #0x170]
00000000003d7fec	ldp	x29, x30, [sp], #0x10
00000000003d7ff0	ret
```

### `CDXGEPPlate::CDXGEPPlate(int)`

- **符号原名**：`__ZN11CDXGEPPlateC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003d7ff4	stp	x29, x30, [sp, #-0x10]!
00000000003d7ff8	mov	x29, sp
00000000003d7ffc	bl	__ZN12CDXPlateBaseC2Ei
00000000003d8000	adrp	x8, 1520 ; 0x9c8000
00000000003d8004	add	x8, x8, #0x3f0
00000000003d8008	str	x8, [x0]
00000000003d800c	str	wzr, [x0, #0x15c]
00000000003d8010	strb	wzr, [x0, #0x160]
00000000003d8014	add	x8, x0, #0x164
00000000003d8018	movi.2d	v0, #0xffffffffffffffff
00000000003d801c	str	d0, [x8]
00000000003d8020	str	wzr, [x0, #0x16c]
00000000003d8024	str	xzr, [x0, #0x170]
00000000003d8028	ldp	x29, x30, [sp], #0x10
00000000003d802c	ret
```

### `CDXGEPPlate::~CDXGEPPlate()`

- **符号原名**：`__ZN11CDXGEPPlateD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003d8520	stp	x29, x30, [sp, #-0x10]!
00000000003d8524	mov	x29, sp
00000000003d8528	bl	__ZN16CDXGraphicObjectD2Ev
00000000003d852c	ldp	x29, x30, [sp], #0x10
00000000003d8530	b	0x889280 ; symbol stub for: __ZdlPv
```


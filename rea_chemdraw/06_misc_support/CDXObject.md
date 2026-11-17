# 类反汇编规范：`CDXObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：46

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXObject::GetAttribute(CDXDatumID) const` | 22 | Medium |
| `CDXObject::FinishReading()` | 1 | Trivial/Inline |
| `CDXObject::IsValid() const` | 2 | Trivial/Inline |
| `CDXObject::AppendText(CDXString const&)` | 1 | Trivial/Inline |
| `CDXObject::FinalizeTextAfterRead(CDXFontTable const&)` | 1 | Trivial/Inline |
| `CDXObject::PrepareTextForWrite(CDXFontTable const&)` | 1 | Trivial/Inline |
| `CDXObject::FinishReading()` | 1 | Trivial/Inline |
| `CDXObject::IsValid() const` | 2 | Trivial/Inline |
| `CDXObject::AppendText(CDXString const&)` | 1 | Trivial/Inline |
| `CDXObject::FinalizeTextAfterRead(CDXFontTable const&)` | 1 | Trivial/Inline |
| `CDXObject::PrepareTextForWrite(CDXFontTable const&)` | 1 | Trivial/Inline |
| `CDXObject::FindByID(int) const` | 29 | Medium |
| `CDXObject::GetAttribute(CDXDatumID) const` | 22 | Medium |
| `CDXObject::ReadOneAttribute(CDXDataSource&, unsigned short)` | 62 | Complex |
| `CDXObject::ReadFrom(CDXDataSource&, CDXObjectFactory&)` | 62 | Complex |
| `CDXObject::CDXObject(CDXObject const&)` | 97 | Complex |
| `CDXObject::AddChild(CDXObject*)` | 44 | Complex |
| `CDXObject::AddAttribute(CDXAttribute*)` | 20 | Medium |
| `CDXObject::RemoveAttribute(CDXDatumID)` | 15 | Medium |
| `CDXObject::AddAttribute(unsigned short, void*, unsigned long)` | 32 | Medium |
| `CDXObject::~CDXObject()` | 25 | Medium |
| `CDXObject::~CDXObject()` | 1 | Trivial/Inline |
| `CDXObject::~CDXObject()` | 1 | Trivial/Inline |
| `CDXObject::ContainedObjects() const` | 10 | Medium |
| `CDXObject::ContainedObjects(CDXDatumID) const` | 16 | Medium |
| `CDXObject::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 72 | Complex |
| `CDXObject::WriteAttributesTo(CDXDataSink&) const` | 4 | Trivial/Inline |
| `CDXObject::XMLWriteAttributes(XMLDataSink&) const` | 4 | Trivial/Inline |
| `CDXObject::XMLObjectName() const` | 60 | Complex |
| `CDXObject::SkipFrom(CDXDataSource&)` | 19 | Medium |
| `CDXObject::SkipOneAttribute(CDXDataSource&, unsigned short)` | 38 | Complex |
| `CDXObject::WriteTo(CDXDataSink&) const` | 32 | Medium |
| `CDXObject::XMLWrite(XMLDataSink&) const` | 172 | Complex |
| `CDXObject::XMLNeedToWriteContent() const` | 2 | Trivial/Inline |
| `CDXObject::XMLWriteContent(XMLDataSink&) const` | 1 | Trivial/Inline |
| `CDXObject::XMLWriteContentDone(XMLDataSink&) const` | 1 | Trivial/Inline |
| `CDXObject::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 113 | Complex |
| `CDXObject::XMLStoreCharacterData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDXObject::CDXObject(unsigned short, int)` | 7 | Medium |
| `CDXObject::RemoveChild(CDXObject*, bool)` | 82 | Complex |
| `CDXObject::TransferChildTo(CDXObject*, CDXObject*)` | 12 | Medium |
| `CDXObject::TransferChildrenTo(CDXObject*)` | 26 | Medium |
| `CDXObject::GenerateContentsByID() const` | 52 | Complex |
| `CDXObject::FindByIDRecursive(int) const` | 37 | Complex |
| `CDXObject::ReadObjectIDList(CDXDataSource&, unsigned long)` | 96 | Complex |
| `CDXObject::BoundsIncludingChildren() const` | 64 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXObject::XMLWrite(XMLDataSink&) const`

- **符号原名**：`__ZNK9CDXObject8XMLWriteER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：172 行

```asm
000000000069219c	sub	sp, sp, #0x60
00000000006921a0	stp	x22, x21, [sp, #0x30]
00000000006921a4	stp	x20, x19, [sp, #0x40]
00000000006921a8	stp	x29, x30, [sp, #0x50]
00000000006921ac	add	x29, sp, #0x50
00000000006921b0	mov	x20, x1
00000000006921b4	mov	x19, x0
00000000006921b8	ldr	x0, [x1]
00000000006921bc	adrp	x1, 643 ; 0x915000
00000000006921c0	add	x1, x1, #0xe07 ; literal pool for: "<"
00000000006921c4	mov	w2, #0x1
00000000006921c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006921cc	mov	x21, x0
00000000006921d0	ldr	x8, [x19]
00000000006921d4	ldr	x9, [x8, #0x18]
00000000006921d8	add	x22, sp, #0x18
00000000006921dc	add	x8, sp, #0x18
00000000006921e0	mov	x0, x19
00000000006921e4	blr	x9
00000000006921e8	ldrb	w8, [sp, #0x2f]
00000000006921ec	sxtb	w9, w8
00000000006921f0	ldp	x10, x11, [sp, #0x18]
00000000006921f4	cmp	w9, #0x0
00000000006921f8	csel	x1, x10, x22, lt
00000000006921fc	csel	x2, x11, x8, lt
0000000000692200	mov	x0, x21
0000000000692204	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000692208	mov	x21, x0
000000000069220c	mov	x22, sp
0000000000692210	mov	x8, sp
0000000000692214	bl	__Z10GetTextEOLv
0000000000692218	ldrb	w8, [sp, #0x17]
000000000069221c	sxtb	w9, w8
0000000000692220	ldp	x10, x11, [sp]
0000000000692224	cmp	w9, #0x0
0000000000692228	csel	x1, x10, x22, lt
000000000069222c	csel	x2, x11, x8, lt
0000000000692230	mov	x0, x21
0000000000692234	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000692238	ldrsb	w8, [sp, #0x17]
000000000069223c	tbz	w8, #0x1f, 0x692248
0000000000692240	ldr	x0, [sp]
0000000000692244	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692248	ldrsb	w8, [sp, #0x2f]
000000000069224c	tbz	w8, #0x1f, 0x692258
0000000000692250	ldr	x0, [sp, #0x18]
0000000000692254	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692258	ldr	w8, [x19, #0x8]
000000000069225c	cbz	w8, 0x6922ec
0000000000692260	ldr	x0, [x20]
0000000000692264	adrp	x1, 643 ; 0x915000
0000000000692268	add	x1, x1, #0x6c1 ; literal pool for: " "
000000000069226c	mov	w2, #0x1
0000000000692270	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000692274	adrp	x1, 643 ; 0x915000
0000000000692278	add	x1, x1, #0x6d2 ; literal pool for: "id"
000000000069227c	mov	w2, #0x2
0000000000692280	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000692284	adrp	x1, 643 ; 0x915000
0000000000692288	add	x1, x1, #0x6c3 ; literal pool for: "=\""
000000000069228c	mov	w2, #0x2
0000000000692290	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000692294	ldr	w1, [x19, #0x8]
0000000000692298	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000069229c	adrp	x1, 643 ; 0x915000
00000000006922a0	add	x1, x1, #0x2e4 ; literal pool for: "\""
00000000006922a4	mov	w2, #0x1
00000000006922a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006922ac	mov	x21, x0
00000000006922b0	add	x22, sp, #0x18
00000000006922b4	add	x8, sp, #0x18
00000000006922b8	bl	__Z10GetTextEOLv
00000000006922bc	ldrb	w8, [sp, #0x2f]
00000000006922c0	sxtb	w9, w8
00000000006922c4	ldp	x10, x11, [sp, #0x18]
00000000006922c8	cmp	w9, #0x0
00000000006922cc	csel	x1, x10, x22, lt
00000000006922d0	csel	x2, x11, x8, lt
00000000006922d4	mov	x0, x21
00000000006922d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006922dc	ldrsb	w8, [sp, #0x2f]
00000000006922e0	tbz	w8, #0x1f, 0x6922ec
00000000006922e4	ldr	x0, [sp, #0x18]
00000000006922e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006922ec	ldr	x8, [x19]
00000000006922f0	ldr	x8, [x8, #0x20]
00000000006922f4	mov	x0, x19
00000000006922f8	mov	x1, x20
00000000006922fc	blr	x8
0000000000692300	ldr	x8, [x19]
0000000000692304	ldr	x8, [x8, #0x28]
0000000000692308	mov	x0, x19
000000000069230c	blr	x8
0000000000692310	tbnz	w0, #0x0, 0x692324
0000000000692314	ldr	x8, [x19, #0x10]
0000000000692318	cbz	x8, 0x6923e4
000000000069231c	ldr	x8, [x8, #0x18]
0000000000692320	cbz	x8, 0x6923e4
0000000000692324	ldr	x0, [x20]
0000000000692328	adrp	x1, 643 ; 0x915000
000000000069232c	add	x1, x1, #0xe09 ; literal pool for: ">"
0000000000692330	mov	w2, #0x1
0000000000692334	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000692338	ldr	x8, [x19]
000000000069233c	ldr	x8, [x8, #0x30]
0000000000692340	mov	x0, x19
0000000000692344	mov	x1, x20
0000000000692348	blr	x8
000000000069234c	ldr	x0, [x19, #0x10]
0000000000692350	cbz	x0, 0x69235c
0000000000692354	mov	x1, x20
0000000000692358	bl	__ZNK15CDXObjectsByTag8XMLWriteER11XMLDataSink
000000000069235c	ldr	x8, [x19]
0000000000692360	ldr	x8, [x8, #0x38]
0000000000692364	mov	x0, x19
0000000000692368	mov	x1, x20
000000000069236c	blr	x8
0000000000692370	ldr	x0, [x20]
0000000000692374	adrp	x1, 647 ; 0x919000
0000000000692378	add	x1, x1, #0x69f ; literal pool for: "</"
000000000069237c	mov	w2, #0x2
0000000000692380	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000692384	mov	x20, x0
0000000000692388	ldr	x8, [x19]
000000000069238c	ldr	x9, [x8, #0x18]
0000000000692390	add	x21, sp, #0x18
0000000000692394	add	x8, sp, #0x18
0000000000692398	mov	x0, x19
000000000069239c	blr	x9
00000000006923a0	ldrb	w8, [sp, #0x2f]
00000000006923a4	sxtb	w9, w8
00000000006923a8	ldp	x10, x11, [sp, #0x18]
00000000006923ac	cmp	w9, #0x0
00000000006923b0	csel	x1, x10, x21, lt
00000000006923b4	csel	x2, x11, x8, lt
00000000006923b8	mov	x0, x20
00000000006923bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006923c0	adrp	x1, 643 ; 0x915000
00000000006923c4	add	x1, x1, #0xe09 ; literal pool for: ">"
00000000006923c8	mov	w2, #0x1
00000000006923cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006923d0	ldrsb	w8, [sp, #0x2f]
00000000006923d4	tbz	w8, #0x1f, 0x6923f8
00000000006923d8	ldr	x0, [sp, #0x18]
00000000006923dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006923e0	b	0x6923f8
00000000006923e4	ldr	x0, [x20]
00000000006923e8	adrp	x1, 647 ; 0x919000
00000000006923ec	add	x1, x1, #0x691 ; literal pool for: "/>"
00000000006923f0	mov	w2, #0x2
00000000006923f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006923f8	ldp	x29, x30, [sp, #0x50]
00000000006923fc	ldp	x20, x19, [sp, #0x40]
0000000000692400	ldp	x22, x21, [sp, #0x30]
0000000000692404	add	sp, sp, #0x60
0000000000692408	ret
000000000069240c	b	0x692430
0000000000692410	mov	x19, x0
0000000000692414	ldrsb	w8, [sp, #0x17]
0000000000692418	tbz	w8, #0x1f, 0x692434
000000000069241c	ldr	x0, [sp]
0000000000692420	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692424	b	0x692434
0000000000692428	b	0x692430
000000000069242c	b	0x692430
0000000000692430	mov	x19, x0
0000000000692434	ldrsb	w8, [sp, #0x2f]
0000000000692438	tbz	w8, #0x1f, 0x692444
000000000069243c	ldr	x0, [sp, #0x18]
0000000000692440	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692444	mov	x0, x19
0000000000692448	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObject::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：113 行

```asm
00000000006926cc	sub	sp, sp, #0x80
00000000006926d0	stp	x22, x21, [sp, #0x50]
00000000006926d4	stp	x20, x19, [sp, #0x60]
00000000006926d8	stp	x29, x30, [sp, #0x70]
00000000006926dc	add	x29, sp, #0x70
00000000006926e0	mov	x21, x2
00000000006926e4	mov	x20, x1
00000000006926e8	mov	x19, x0
00000000006926ec	stp	xzr, xzr, [sp, #0x30]
00000000006926f0	str	xzr, [sp, #0x40]
00000000006926f4	add	x0, sp, #0x18
00000000006926f8	mov	x4, sp
00000000006926fc	mov	x1, x2
0000000000692700	mov	x2, #0x0
0000000000692704	mov	w3, #0x3
0000000000692708	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000069270c	ldrsb	w8, [sp, #0x2f]
0000000000692710	tbnz	w8, #0x1f, 0x69273c
0000000000692714	cmp	w8, #0x3
0000000000692718	b.ne	0x6927c0
000000000069271c	ldrh	w8, [sp, #0x18]
0000000000692720	mov	w9, #0x787c
0000000000692724	eor	w8, w8, w9
0000000000692728	ldrb	w9, [sp, #0x1a]
000000000069272c	eor	w9, w9, #0x7c
0000000000692730	orr	w8, w8, w9
0000000000692734	cbnz	w8, 0x6927c0
0000000000692738	b	0x692768
000000000069273c	ldp	x0, x8, [sp, #0x18]
0000000000692740	cmp	x8, #0x3
0000000000692744	b.ne	0x6927bc
0000000000692748	ldrh	w8, [x0]
000000000069274c	mov	w9, #0x787c
0000000000692750	eor	w8, w8, w9
0000000000692754	ldrb	w9, [x0, #0x2]
0000000000692758	eor	w9, w9, #0x7c
000000000069275c	orr	w22, w8, w9
0000000000692760	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692764	cbnz	w22, 0x6927c0
0000000000692768	mov	x0, sp
000000000069276c	sub	x4, x29, #0x28
0000000000692770	mov	x1, x21
0000000000692774	mov	w2, #0x3
0000000000692778	mov	x3, #-0x1
000000000069277c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000692780	add	x8, sp, #0x18
0000000000692784	mov	x0, sp
0000000000692788	bl	__Z11HexToBinaryRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000069278c	ldrsb	w8, [sp, #0x17]
0000000000692790	ldur	q0, [sp, #0x18]
0000000000692794	str	q0, [sp, #0x30]
0000000000692798	ldr	x9, [sp, #0x28]
000000000069279c	str	x9, [sp, #0x40]
00000000006927a0	strb	wzr, [sp, #0x2f]
00000000006927a4	strb	wzr, [sp, #0x18]
00000000006927a8	tbz	w8, #0x1f, 0x6927b4
00000000006927ac	ldr	x0, [sp]
00000000006927b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006927b4	add	x21, sp, #0x30
00000000006927b8	b	0x6927c0
00000000006927bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006927c0	ldrsb	w8, [x21, #0x17]
00000000006927c4	tbnz	w8, #0x1f, 0x6927d0
00000000006927c8	and	x0, x8, #0xff
00000000006927cc	b	0x6927d4
00000000006927d0	ldr	x0, [x21, #0x8]
00000000006927d4	bl	0x88928c ; symbol stub for: __Znam
00000000006927d8	mov	x22, x0
00000000006927dc	ldrsb	w8, [x21, #0x17]
00000000006927e0	tbnz	w8, #0x1f, 0x692814
00000000006927e4	and	x2, x8, #0xff
00000000006927e8	mov	x1, x21
00000000006927ec	cbz	x2, 0x6927f8
00000000006927f0	mov	x0, x22
00000000006927f4	bl	0x889694 ; symbol stub for: _memmove
00000000006927f8	mov	w0, #0x18
00000000006927fc	bl	0x889298 ; symbol stub for: __Znwm
0000000000692800	mov	x1, x0
0000000000692804	ldrsb	w8, [x21, #0x17]
0000000000692808	tbnz	w8, #0x1f, 0x692820
000000000069280c	and	x8, x8, #0xff
0000000000692810	b	0x692824
0000000000692814	ldp	x1, x2, [x21]
0000000000692818	cbnz	x2, 0x6927f0
000000000069281c	b	0x6927f8
0000000000692820	ldr	x8, [x21, #0x8]
0000000000692824	stp	x22, x8, [x1]
0000000000692828	strh	w20, [x1, #0x10]
000000000069282c	mov	x0, x19
0000000000692830	bl	__ZN9CDXObject12AddAttributeEP12CDXAttribute
0000000000692834	ldrsb	w8, [sp, #0x47]
0000000000692838	tbz	w8, #0x1f, 0x692844
000000000069283c	ldr	x0, [sp, #0x30]
0000000000692840	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692844	ldp	x29, x30, [sp, #0x70]
0000000000692848	ldp	x20, x19, [sp, #0x60]
000000000069284c	ldp	x22, x21, [sp, #0x50]
0000000000692850	add	sp, sp, #0x80
0000000000692854	ret
0000000000692858	mov	x19, x0
000000000069285c	ldrsb	w8, [sp, #0x17]
0000000000692860	tbz	w8, #0x1f, 0x692888
0000000000692864	ldr	x0, [sp]
0000000000692868	b	0x692884
000000000069286c	mov	x19, x0
0000000000692870	b	0x692888
0000000000692874	mov	x19, x0
0000000000692878	ldrsb	w8, [sp, #0x47]
000000000069287c	tbz	w8, #0x1f, 0x692888
0000000000692880	ldr	x0, [sp, #0x30]
0000000000692884	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692888	mov	x0, x19
000000000069288c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObject::CDXObject(CDXObject const&)`

- **符号原名**：`__ZN9CDXObjectC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
0000000000691734	stp	x24, x23, [sp, #-0x40]!
0000000000691738	stp	x22, x21, [sp, #0x10]
000000000069173c	stp	x20, x19, [sp, #0x20]
0000000000691740	stp	x29, x30, [sp, #0x30]
0000000000691744	add	x29, sp, #0x30
0000000000691748	mov	x20, x1
000000000069174c	mov	x19, x0
0000000000691750	adrp	x8, 836 ; 0x9d5000
0000000000691754	add	x8, x8, #0x228
0000000000691758	str	x8, [x0]
000000000069175c	ldr	w8, [x1, #0x8]
0000000000691760	str	w8, [x0, #0x8]
0000000000691764	movi.2d	v0, #0000000000000000
0000000000691768	mov	x21, x0
000000000069176c	str	q0, [x21, #0x10]!
0000000000691770	str	q0, [x0, #0x20]
0000000000691774	ldr	x8, [x1, #0x10]
0000000000691778	cbz	x8, 0x691810
000000000069177c	mov	w0, #0x20
0000000000691780	bl	0x889298 ; symbol stub for: __Znwm
0000000000691784	str	xzr, [x0, #0x18]
0000000000691788	mov	x8, x0
000000000069178c	str	xzr, [x8, #0x10]!
0000000000691790	adrp	x9, 836 ; 0x9d5000
0000000000691794	add	x9, x9, #0x2d0
0000000000691798	stp	x9, x8, [x0]
000000000069179c	str	x0, [x21]
00000000006917a0	ldr	x8, [x20, #0x10]
00000000006917a4	ldr	x21, [x8, #0x8]
00000000006917a8	add	x8, x8, #0x10
00000000006917ac	cmp	x21, x8
00000000006917b0	b.eq	0x691810
00000000006917b4	ldr	x0, [x21, #0x28]
00000000006917b8	ldr	x8, [x0]
00000000006917bc	ldr	x8, [x8, #0x50]
00000000006917c0	blr	x8
00000000006917c4	mov	x1, x0
00000000006917c8	mov	x0, x19
00000000006917cc	bl	__ZN9CDXObject8AddChildEPS_
00000000006917d0	ldr	x9, [x21, #0x8]
00000000006917d4	cbz	x9, 0x6917e8
00000000006917d8	mov	x8, x9
00000000006917dc	ldr	x9, [x9]
00000000006917e0	cbnz	x9, 0x6917d8
00000000006917e4	b	0x6917fc
00000000006917e8	ldr	x8, [x21, #0x10]
00000000006917ec	ldr	x9, [x8]
00000000006917f0	cmp	x9, x21
00000000006917f4	mov	x21, x8
00000000006917f8	b.ne	0x6917e8
00000000006917fc	ldr	x9, [x20, #0x10]
0000000000691800	add	x9, x9, #0x10
0000000000691804	mov	x21, x8
0000000000691808	cmp	x8, x9
000000000069180c	b.ne	0x6917b4
0000000000691810	ldr	x8, [x20, #0x20]
0000000000691814	cbz	x8, 0x69188c
0000000000691818	ldr	x23, [x8, #0x8]
000000000069181c	add	x8, x8, #0x10
0000000000691820	cmp	x23, x8
0000000000691824	b.eq	0x69188c
0000000000691828	ldr	x22, [x23, #0x28]
000000000069182c	mov	w0, #0x18
0000000000691830	bl	0x889298 ; symbol stub for: __Znwm
0000000000691834	mov	x21, x0
0000000000691838	mov	x1, x22
000000000069183c	bl	__ZN12CDXAttributeC2ERKS_
0000000000691840	mov	x0, x19
0000000000691844	mov	x1, x21
0000000000691848	bl	__ZN9CDXObject12AddAttributeEP12CDXAttribute
000000000069184c	ldr	x9, [x23, #0x8]
0000000000691850	cbz	x9, 0x691864
0000000000691854	mov	x8, x9
0000000000691858	ldr	x9, [x9]
000000000069185c	cbnz	x9, 0x691854
0000000000691860	b	0x691878
0000000000691864	ldr	x8, [x23, #0x10]
0000000000691868	ldr	x9, [x8]
000000000069186c	cmp	x9, x23
0000000000691870	mov	x23, x8
0000000000691874	b.ne	0x691864
0000000000691878	ldr	x9, [x20, #0x20]
000000000069187c	add	x9, x9, #0x10
0000000000691880	mov	x23, x8
0000000000691884	cmp	x8, x9
0000000000691888	b.ne	0x691828
000000000069188c	mov	x0, x19
0000000000691890	ldp	x29, x30, [sp, #0x30]
0000000000691894	ldp	x20, x19, [sp, #0x20]
0000000000691898	ldp	x22, x21, [sp, #0x10]
000000000069189c	ldp	x24, x23, [sp], #0x40
00000000006918a0	ret
00000000006918a4	mov	x19, x0
00000000006918a8	mov	x0, x21
00000000006918ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006918b0	mov	x0, x19
00000000006918b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObject::ReadObjectIDList(CDXDataSource&, unsigned long)`

- **符号原名**：`__ZN9CDXObject16ReadObjectIDListER13CDXDataSourcem`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
0000000000692c74	stp	x26, x25, [sp, #-0x50]!
0000000000692c78	stp	x24, x23, [sp, #0x10]
0000000000692c7c	stp	x22, x21, [sp, #0x20]
0000000000692c80	stp	x20, x19, [sp, #0x30]
0000000000692c84	stp	x29, x30, [sp, #0x40]
0000000000692c88	add	x29, sp, #0x40
0000000000692c8c	mov	x19, x8
0000000000692c90	stp	xzr, xzr, [x8]
0000000000692c94	str	xzr, [x8, #0x10]
0000000000692c98	tst	x2, #0x3
0000000000692c9c	b.ne	0x692d8c
0000000000692ca0	cmp	x2, #0x4
0000000000692ca4	b.lo	0x692d68
0000000000692ca8	mov	x20, x1
0000000000692cac	lsr	x23, x2, #2
0000000000692cb0	add	x21, x19, #0x10
0000000000692cb4	mov	x24, #0x7ffffffffffffffc
0000000000692cb8	mov	x25, #0x3fffffffffffffff
0000000000692cbc	mov	x0, x20
0000000000692cc0	bl	__ZN13CDXDataSource9GetUINT32Ev
0000000000692cc4	mov	x22, x0
0000000000692cc8	tbnz	w0, #0x1f, 0x692d60
0000000000692ccc	ldp	x9, x8, [x19, #0x8]
0000000000692cd0	cmp	x9, x8
0000000000692cd4	b.eq	0x692ce4
0000000000692cd8	str	w22, [x9], #0x4
0000000000692cdc	str	x9, [x19, #0x8]
0000000000692ce0	b	0x692d60
0000000000692ce4	ldr	x0, [x19]
0000000000692ce8	sub	x8, x9, x0
0000000000692cec	asr	x26, x8, #2
0000000000692cf0	add	x10, x26, #0x1
0000000000692cf4	lsr	x11, x10, #62
0000000000692cf8	cbnz	x11, 0x692d80
0000000000692cfc	asr	x11, x8, #1
0000000000692d00	cmp	x11, x10
0000000000692d04	csel	x10, x11, x10, hi
0000000000692d08	cmp	x8, x24
0000000000692d0c	csel	x1, x10, x25, lo
0000000000692d10	cbz	x1, 0x692d28
0000000000692d14	mov	x0, x21
0000000000692d18	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000692d1c	mov	x8, x0
0000000000692d20	ldp	x0, x9, [x19]
0000000000692d24	b	0x692d2c
0000000000692d28	mov	x8, #0x0
0000000000692d2c	add	x10, x8, x26, lsl #2
0000000000692d30	mov	x11, x10
0000000000692d34	str	w22, [x11], #0x4
0000000000692d38	cmp	x9, x0
0000000000692d3c	b.eq	0x692d4c
0000000000692d40	ldr	w12, [x9, #-0x4]!
0000000000692d44	str	w12, [x10, #-0x4]!
0000000000692d48	b	0x692d38
0000000000692d4c	add	x8, x8, x1, lsl #2
0000000000692d50	stp	x10, x11, [x19]
0000000000692d54	str	x8, [x19, #0x10]
0000000000692d58	cbz	x0, 0x692d60
0000000000692d5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692d60	sub	x23, x23, #0x1
0000000000692d64	cbnz	x23, 0x692cbc
0000000000692d68	ldp	x29, x30, [sp, #0x40]
0000000000692d6c	ldp	x20, x19, [sp, #0x30]
0000000000692d70	ldp	x22, x21, [sp, #0x20]
0000000000692d74	ldp	x24, x23, [sp, #0x10]
0000000000692d78	ldp	x26, x25, [sp], #0x50
0000000000692d7c	ret
0000000000692d80	mov	x0, x19
0000000000692d84	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000692d88	b	0x692dbc
0000000000692d8c	mov	w0, #0x10
0000000000692d90	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000692d94	mov	x21, x0
0000000000692d98	adrp	x1, 680 ; 0x93a000
0000000000692d9c	add	x1, x1, #0x7ca ; literal pool for: "Object list attribute value is invalid"
0000000000692da0	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000692da4	adrp	x1, 786 ; 0x9a4000
0000000000692da8	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000692dac	adrp	x2, 786 ; 0x9a4000
0000000000692db0	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000692db4	mov	x0, x21
0000000000692db8	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000692dbc	brk	#0x1
0000000000692dc0	b	0x692dd8
0000000000692dc4	mov	x20, x0
0000000000692dc8	mov	x0, x21
0000000000692dcc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000692dd0	b	0x692ddc
0000000000692dd4	b	0x692dd8
0000000000692dd8	mov	x20, x0
0000000000692ddc	ldr	x0, [x19]
0000000000692de0	cbz	x0, 0x692dec
0000000000692de4	str	x0, [x19, #0x8]
0000000000692de8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692dec	mov	x0, x20
0000000000692df0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObject::RemoveChild(CDXObject*, bool)`

- **符号原名**：`__ZN9CDXObject11RemoveChildEPS_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
0000000000692930	sub	sp, sp, #0x40
0000000000692934	stp	x22, x21, [sp, #0x10]
0000000000692938	stp	x20, x19, [sp, #0x20]
000000000069293c	stp	x29, x30, [sp, #0x30]
0000000000692940	add	x29, sp, #0x30
0000000000692944	mov	x20, x2
0000000000692948	mov	x19, x1
000000000069294c	mov	x21, x0
0000000000692950	ldr	x8, [x0, #0x10]
0000000000692954	cbz	x8, 0x6929e8
0000000000692958	add	x22, x8, #0x8
000000000069295c	ldr	x8, [x19]
0000000000692960	ldr	x8, [x8, #0x60]
0000000000692964	mov	x0, x19
0000000000692968	blr	x8
000000000069296c	strh	w0, [sp, #0xe]
0000000000692970	add	x1, sp, #0xe
0000000000692974	mov	x0, x22
0000000000692978	bl	__ZNSt3__16__treeINS_12__value_typeItP9CDXObjectEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE19__equal_range_multiItEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEESJ_EERKT_
000000000069297c	cmp	x0, x1
0000000000692980	b.eq	0x6929e8
0000000000692984	mov	x22, x0
0000000000692988	ldr	x8, [x22, #0x28]
000000000069298c	cmp	x8, x19
0000000000692990	b.eq	0x6929d0
0000000000692994	ldr	x9, [x22, #0x8]
0000000000692998	cbz	x9, 0x6929ac
000000000069299c	mov	x8, x9
00000000006929a0	ldr	x9, [x9]
00000000006929a4	cbnz	x9, 0x69299c
00000000006929a8	b	0x6929c0
00000000006929ac	ldr	x8, [x22, #0x10]
00000000006929b0	ldr	x9, [x8]
00000000006929b4	cmp	x9, x22
00000000006929b8	mov	x22, x8
00000000006929bc	b.ne	0x6929ac
00000000006929c0	mov	x22, x8
00000000006929c4	cmp	x8, x1
00000000006929c8	b.ne	0x692988
00000000006929cc	b	0x6929e8
00000000006929d0	ldr	x8, [x21, #0x10]
00000000006929d4	add	x0, x8, #0x8
00000000006929d8	mov	x1, x22
00000000006929dc	bl	__ZNSt3__16__treeINS_12__value_typeItP9CDXObjectEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
00000000006929e0	mov	x0, x22
00000000006929e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006929e8	ldr	x0, [x21, #0x18]
00000000006929ec	cbz	x0, 0x692a44
00000000006929f0	mov	x9, x0
00000000006929f4	ldr	x10, [x9, #0x8]!
00000000006929f8	cbz	x10, 0x692a44
00000000006929fc	ldr	w8, [x19, #0x8]
0000000000692a00	mov	x21, x9
0000000000692a04	ldr	w11, [x10, #0x20]
0000000000692a08	add	x12, x10, #0x8
0000000000692a0c	cmp	w11, w8
0000000000692a10	csel	x11, x12, x10, lt
0000000000692a14	csel	x21, x21, x10, lt
0000000000692a18	ldr	x10, [x11]
0000000000692a1c	cbnz	x10, 0x692a04
0000000000692a20	cmp	x21, x9
0000000000692a24	b.eq	0x692a44
0000000000692a28	ldr	w9, [x21, #0x20]
0000000000692a2c	cmp	w8, w9
0000000000692a30	b.lt	0x692a44
0000000000692a34	mov	x1, x21
0000000000692a38	bl	__ZNSt3__16__treeINS_12__value_typeIiP9CDXObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
0000000000692a3c	mov	x0, x21
0000000000692a40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000692a44	cbz	w20, 0x692a60
0000000000692a48	cbz	x19, 0x692a64
0000000000692a4c	ldr	x8, [x19]
0000000000692a50	ldr	x8, [x8, #0x48]
0000000000692a54	mov	x0, x19
0000000000692a58	blr	x8
0000000000692a5c	b	0x692a64
0000000000692a60	str	xzr, [x19, #0x28]
0000000000692a64	ldp	x29, x30, [sp, #0x30]
0000000000692a68	ldp	x20, x19, [sp, #0x20]
0000000000692a6c	ldp	x22, x21, [sp, #0x10]
0000000000692a70	add	sp, sp, #0x40
0000000000692a74	ret
```

### `CDXObject::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
0000000000691ca0	sub	sp, sp, #0x50
0000000000691ca4	stp	x24, x23, [sp, #0x10]
0000000000691ca8	stp	x22, x21, [sp, #0x20]
0000000000691cac	stp	x20, x19, [sp, #0x30]
0000000000691cb0	stp	x29, x30, [sp, #0x40]
0000000000691cb4	add	x29, sp, #0x40
0000000000691cb8	mov	x22, x2
0000000000691cbc	mov	x19, x0
0000000000691cc0	str	xzr, [sp, #0x8]
0000000000691cc4	cbz	x3, 0x691d2c
0000000000691cc8	mov	x20, x3
0000000000691ccc	mov	x21, x1
0000000000691cd0	mov	w0, #0x18
0000000000691cd4	bl	0x889298 ; symbol stub for: __Znwm
0000000000691cd8	mov	x1, x0
0000000000691cdc	stp	xzr, xzr, [x1]
0000000000691ce0	strh	w22, [x1, #0x10]
0000000000691ce4	str	xzr, [sp]
0000000000691ce8	add	x0, sp, #0x8
0000000000691cec	bl	__ZNSt3__110unique_ptrI12CDXAttributeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
0000000000691cf0	mov	x0, x20
0000000000691cf4	bl	0x88928c ; symbol stub for: __Znam
0000000000691cf8	mov	x22, x0
0000000000691cfc	ldr	x23, [sp, #0x8]
0000000000691d00	ldr	x0, [x23]
0000000000691d04	cbz	x0, 0x691d0c
0000000000691d08	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000691d0c	stp	x22, x20, [x23]
0000000000691d10	ldr	x8, [x21]
0000000000691d14	ldr	x8, [x8, #0x10]
0000000000691d18	mov	x0, x21
0000000000691d1c	mov	x1, x22
0000000000691d20	mov	x2, x20
0000000000691d24	blr	x8
0000000000691d28	b	0x691d4c
0000000000691d2c	mov	w0, #0x18
0000000000691d30	bl	0x889298 ; symbol stub for: __Znwm
0000000000691d34	mov	x1, x0
0000000000691d38	stp	xzr, xzr, [x1]
0000000000691d3c	strh	w22, [x1, #0x10]
0000000000691d40	str	xzr, [sp]
0000000000691d44	add	x0, sp, #0x8
0000000000691d48	bl	__ZNSt3__110unique_ptrI12CDXAttributeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
0000000000691d4c	mov	x0, sp
0000000000691d50	mov	x1, #0x0
0000000000691d54	bl	__ZNSt3__110unique_ptrI12CDXAttributeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
0000000000691d58	ldr	x1, [sp, #0x8]
0000000000691d5c	mov	x0, x19
0000000000691d60	bl	__ZN9CDXObject12AddAttributeEP12CDXAttribute
0000000000691d64	str	xzr, [sp, #0x8]
0000000000691d68	add	x0, sp, #0x8
0000000000691d6c	mov	x1, #0x0
0000000000691d70	bl	__ZNSt3__110unique_ptrI12CDXAttributeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
0000000000691d74	ldp	x29, x30, [sp, #0x40]
0000000000691d78	ldp	x20, x19, [sp, #0x30]
0000000000691d7c	ldp	x22, x21, [sp, #0x20]
0000000000691d80	ldp	x24, x23, [sp, #0x10]
0000000000691d84	add	sp, sp, #0x50
0000000000691d88	ret
0000000000691d8c	b	0x691d94
0000000000691d90	b	0x691d94
0000000000691d94	mov	x19, x0
0000000000691d98	b	0x691dac
0000000000691d9c	mov	x19, x0
0000000000691da0	mov	x0, sp
0000000000691da4	mov	x1, #0x0
0000000000691da8	bl	__ZNSt3__110unique_ptrI12CDXAttributeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
0000000000691dac	add	x0, sp, #0x8
0000000000691db0	mov	x1, #0x0
0000000000691db4	bl	__ZNSt3__110unique_ptrI12CDXAttributeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
0000000000691db8	mov	x0, x19
0000000000691dbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObject::BoundsIncludingChildren() const`

- **符号原名**：`__ZNK9CDXObject23BoundsIncludingChildrenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000006933b0	stp	x22, x21, [sp, #-0x30]!
00000000006933b4	stp	x20, x19, [sp, #0x10]
00000000006933b8	stp	x29, x30, [sp, #0x20]
00000000006933bc	add	x29, sp, #0x20
00000000006933c0	ldr	x8, [x0, #0x10]
00000000006933c4	add	x9, x8, #0x10
00000000006933c8	adrp	x10, 866 ; 0x9f5000
00000000006933cc	add	x10, x10, #0xe38
00000000006933d0	cmp	x8, #0x0
00000000006933d4	csel	x8, x10, x8, eq
00000000006933d8	ldr	x21, [x8, #0x8]
00000000006933dc	add	x8, x10, #0x10
00000000006933e0	csel	x20, x8, x9, eq
00000000006933e4	cmp	x21, x20
00000000006933e8	b.eq	0x693498
00000000006933ec	mov	x19, #0x0
00000000006933f0	ldr	x0, [x21, #0x28]
00000000006933f4	ldr	x8, [x0]
00000000006933f8	ldr	x8, [x8, #0x70]
00000000006933fc	blr	x8
0000000000693400	cbz	x0, 0x69345c
0000000000693404	cbz	x19, 0x693458
0000000000693408	ldr	w8, [x0, #0x4]
000000000069340c	ldp	w10, w9, [x19]
0000000000693410	cmp	w9, w8
0000000000693414	csel	w8, w9, w8, lt
0000000000693418	str	w8, [x19, #0x4]
000000000069341c	ldr	w8, [x0]
0000000000693420	cmp	w10, w8
0000000000693424	csel	w8, w10, w8, lt
0000000000693428	str	w8, [x19]
000000000069342c	ldr	w8, [x0, #0xc]
0000000000693430	ldp	w10, w9, [x19, #0x8]
0000000000693434	cmp	w9, w8
0000000000693438	csel	w8, w9, w8, gt
000000000069343c	str	w8, [x19, #0xc]
0000000000693440	ldr	w8, [x0, #0x8]
0000000000693444	cmp	w10, w8
0000000000693448	csel	w8, w10, w8, gt
000000000069344c	str	w8, [x19, #0x8]
0000000000693450	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000693454	b	0x69345c
0000000000693458	mov	x19, x0
000000000069345c	ldr	x9, [x21, #0x8]
0000000000693460	cbz	x9, 0x693474
0000000000693464	mov	x8, x9
0000000000693468	ldr	x9, [x9]
000000000069346c	cbnz	x9, 0x693464
0000000000693470	b	0x693488
0000000000693474	ldr	x8, [x21, #0x10]
0000000000693478	ldr	x9, [x8]
000000000069347c	cmp	x9, x21
0000000000693480	mov	x21, x8
0000000000693484	b.ne	0x693474
0000000000693488	mov	x21, x8
000000000069348c	cmp	x8, x20
0000000000693490	b.ne	0x6933f0
0000000000693494	b	0x69349c
0000000000693498	mov	x19, #0x0
000000000069349c	mov	x0, x19
00000000006934a0	ldp	x29, x30, [sp, #0x20]
00000000006934a4	ldp	x20, x19, [sp, #0x10]
00000000006934a8	ldp	x22, x21, [sp], #0x30
00000000006934ac	ret
```

### `CDXObject::ReadOneAttribute(CDXDataSource&, unsigned short)`

- **符号原名**：`__ZN9CDXObject16ReadOneAttributeER13CDXDataSourcet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000006914a8	stp	x22, x21, [sp, #-0x30]!
00000000006914ac	stp	x20, x19, [sp, #0x10]
00000000006914b0	stp	x29, x30, [sp, #0x20]
00000000006914b4	add	x29, sp, #0x20
00000000006914b8	mov	x20, x2
00000000006914bc	mov	x19, x1
00000000006914c0	mov	x21, x0
00000000006914c4	mov	x0, x1
00000000006914c8	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000006914cc	mov	x22, x0
00000000006914d0	mov	w8, #0xffff
00000000006914d4	cmp	w0, w8
00000000006914d8	b.ne	0x6914f8
00000000006914dc	mov	x0, x19
00000000006914e0	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000006914e4	mov	x22, x0
00000000006914e8	mov	w8, #0x1
00000000006914ec	movk	w8, #0x1000, lsl #16
00000000006914f0	cmp	w0, w8
00000000006914f4	b.hs	0x69155c
00000000006914f8	ldr	x8, [x19]
00000000006914fc	ldr	x8, [x8, #0x20]
0000000000691500	mov	x0, x19
0000000000691504	mov	x1, x20
0000000000691508	mov	x2, x21
000000000069150c	blr	x8
0000000000691510	mov	w3, w22
0000000000691514	cbz	w0, 0x691538
0000000000691518	ldr	x8, [x19]
000000000069151c	ldr	x2, [x8, #0x18]
0000000000691520	mov	x0, x19
0000000000691524	mov	x1, x3
0000000000691528	ldp	x29, x30, [sp, #0x20]
000000000069152c	ldp	x20, x19, [sp, #0x10]
0000000000691530	ldp	x22, x21, [sp], #0x30
0000000000691534	br	x2
0000000000691538	ldr	x8, [x21]
000000000069153c	ldr	x4, [x8]
0000000000691540	mov	x0, x21
0000000000691544	mov	x1, x19
0000000000691548	mov	x2, x20
000000000069154c	ldp	x29, x30, [sp, #0x20]
0000000000691550	ldp	x20, x19, [sp, #0x10]
0000000000691554	ldp	x22, x21, [sp], #0x30
0000000000691558	br	x4
000000000069155c	mov	w0, #0x10
0000000000691560	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000691564	mov	x19, x0
0000000000691568	adrp	x1, 681 ; 0x93a000
000000000069156c	add	x1, x1, #0x77d ; literal pool for: "CDX data format error"
0000000000691570	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000691574	adrp	x1, 787 ; 0x9a4000
0000000000691578	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000069157c	adrp	x2, 787 ; 0x9a4000
0000000000691580	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000691584	mov	x0, x19
0000000000691588	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000069158c	mov	x20, x0
0000000000691590	mov	x0, x19
0000000000691594	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000691598	mov	x0, x20
000000000069159c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObject::ReadFrom(CDXDataSource&, CDXObjectFactory&)`

- **符号原名**：`__ZN9CDXObject8ReadFromER13CDXDataSourceR16CDXObjectFactory`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000006915a0	stp	x22, x21, [sp, #-0x30]!
00000000006915a4	stp	x20, x19, [sp, #0x10]
00000000006915a8	stp	x29, x30, [sp, #0x20]
00000000006915ac	add	x29, sp, #0x20
00000000006915b0	mov	x19, x2
00000000006915b4	mov	x20, x1
00000000006915b8	mov	x21, x0
00000000006915bc	mov	x0, x1
00000000006915c0	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000006915c4	cbz	w0, 0x691660
00000000006915c8	mov	x22, x0
00000000006915cc	ldr	x8, [x20]
00000000006915d0	ldr	x8, [x8, #0x28]
00000000006915d4	and	w1, w22, #0xffff
00000000006915d8	mov	x0, x20
00000000006915dc	mov	x2, x21
00000000006915e0	blr	x8
00000000006915e4	cbz	w0, 0x6915f4
00000000006915e8	mov	x0, x20
00000000006915ec	bl	__ZN9CDXObject8SkipFromER13CDXDataSource
00000000006915f0	b	0x691650
00000000006915f4	tbnz	w22, #0xf, 0x69160c
00000000006915f8	and	w2, w22, #0xffff
00000000006915fc	mov	x0, x21
0000000000691600	mov	x1, x20
0000000000691604	bl	__ZN9CDXObject16ReadOneAttributeER13CDXDataSourcet
0000000000691608	b	0x691650
000000000069160c	mov	x0, x20
0000000000691610	bl	__ZN13CDXDataSource9GetUINT32Ev
0000000000691614	mov	x1, x0
0000000000691618	and	w2, w22, #0xffff
000000000069161c	mov	x0, x19
0000000000691620	bl	__ZN16CDXObjectFactory14AllocateObjectEit
0000000000691624	mov	x22, x0
0000000000691628	mov	x1, x20
000000000069162c	mov	x2, x19
0000000000691630	bl	__ZN9CDXObject8ReadFromER13CDXDataSourceR16CDXObjectFactory
0000000000691634	ldr	x8, [x22]
0000000000691638	ldr	x8, [x8, #0x10]
000000000069163c	mov	x0, x22
0000000000691640	blr	x8
0000000000691644	mov	x0, x21
0000000000691648	mov	x1, x22
000000000069164c	bl	__ZN9CDXObject8AddChildEPS_
0000000000691650	mov	x0, x20
0000000000691654	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000691658	mov	x22, x0
000000000069165c	cbnz	w0, 0x6915cc
0000000000691660	ldp	x29, x30, [sp, #0x20]
0000000000691664	ldp	x20, x19, [sp, #0x10]
0000000000691668	ldp	x22, x21, [sp], #0x30
000000000069166c	ret
0000000000691670	mov	x19, x0
0000000000691674	b	0x691680
0000000000691678	mov	x19, x0
000000000069167c	cbz	x22, 0x691690
0000000000691680	ldr	x8, [x22]
0000000000691684	ldr	x8, [x8, #0x48]
0000000000691688	mov	x0, x22
000000000069168c	blr	x8
0000000000691690	mov	x0, x19
0000000000691694	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObject::XMLObjectName() const`

- **符号原名**：`__ZNK9CDXObject13XMLObjectNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
0000000000691ed0	sub	sp, sp, #0x140
0000000000691ed4	stp	x22, x21, [sp, #0x110]
0000000000691ed8	stp	x20, x19, [sp, #0x120]
0000000000691edc	stp	x29, x30, [sp, #0x130]
0000000000691ee0	add	x29, sp, #0x130
0000000000691ee4	mov	x20, x0
0000000000691ee8	mov	x19, x8
0000000000691eec	add	x0, sp, #0x8
0000000000691ef0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000691ef4	adrp	x1, 654 ; 0x91f000
0000000000691ef8	add	x1, x1, #0xc51 ; literal pool for: "object"
0000000000691efc	add	x0, sp, #0x8
0000000000691f00	mov	w2, #0x6
0000000000691f04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000691f08	mov	x21, x0
0000000000691f0c	ldr	x8, [x20]
0000000000691f10	ldr	x8, [x8, #0x60]
0000000000691f14	mov	x0, x20
0000000000691f18	blr	x8
0000000000691f1c	mov	x1, x0
0000000000691f20	mov	x0, x21
0000000000691f24	bl	0x888fbc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEt
0000000000691f28	add	x21, sp, #0x8
0000000000691f2c	add	x20, x21, #0x8
0000000000691f30	mov	x8, x19
0000000000691f34	mov	x0, x20
0000000000691f38	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000691f3c	adrp	x19, 839 ; 0x9d8000
0000000000691f40	add	x19, x19, #0x6c8
0000000000691f44	ldr	x8, [x19]
0000000000691f48	str	x8, [sp, #0x8]
0000000000691f4c	ldr	x9, [x19, #0x18]
0000000000691f50	ldur	x8, [x8, #-0x18]
0000000000691f54	str	x9, [x21, x8]
0000000000691f58	adrp	x8, 839 ; 0x9d8000
0000000000691f5c	add	x8, x8, #0x750
0000000000691f60	add	x8, x8, #0x10
0000000000691f64	str	x8, [sp, #0x10]
0000000000691f68	ldrsb	w8, [sp, #0x67]
0000000000691f6c	tbz	w8, #0x1f, 0x691f78
0000000000691f70	ldr	x0, [sp, #0x50]
0000000000691f74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000691f78	mov	x0, x20
0000000000691f7c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000691f80	add	x1, x19, #0x8
0000000000691f84	add	x19, sp, #0x8
0000000000691f88	add	x0, sp, #0x8
0000000000691f8c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000691f90	add	x0, x19, #0x70
0000000000691f94	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000691f98	ldp	x29, x30, [sp, #0x130]
0000000000691f9c	ldp	x20, x19, [sp, #0x120]
0000000000691fa0	ldp	x22, x21, [sp, #0x110]
0000000000691fa4	add	sp, sp, #0x140
0000000000691fa8	ret
0000000000691fac	mov	x19, x0
0000000000691fb0	add	x0, sp, #0x8
0000000000691fb4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000691fb8	mov	x0, x19
0000000000691fbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObject::GenerateContentsByID() const`

- **符号原名**：`__ZNK9CDXObject20GenerateContentsByIDEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
0000000000692b10	sub	sp, sp, #0x40
0000000000692b14	stp	x22, x21, [sp, #0x10]
0000000000692b18	stp	x20, x19, [sp, #0x20]
0000000000692b1c	stp	x29, x30, [sp, #0x30]
0000000000692b20	add	x29, sp, #0x30
0000000000692b24	ldr	x8, [x0, #0x18]
0000000000692b28	cbz	x8, 0x692b40
0000000000692b2c	ldp	x29, x30, [sp, #0x30]
0000000000692b30	ldp	x20, x19, [sp, #0x20]
0000000000692b34	ldp	x22, x21, [sp, #0x10]
0000000000692b38	add	sp, sp, #0x40
0000000000692b3c	ret
0000000000692b40	mov	x19, x0
0000000000692b44	ldr	x21, [x0, #0x10]
0000000000692b48	cbz	x21, 0x692b2c
0000000000692b4c	mov	w0, #0x18
0000000000692b50	bl	0x889298 ; symbol stub for: __Znwm
0000000000692b54	mov	x8, x0
0000000000692b58	str	xzr, [x8, #0x8]!
0000000000692b5c	str	xzr, [x0, #0x10]
0000000000692b60	str	x8, [x0]
0000000000692b64	str	x0, [x19, #0x18]
0000000000692b68	ldr	x20, [x21, #0x8]
0000000000692b6c	add	x8, x21, #0x10
0000000000692b70	cmp	x20, x8
0000000000692b74	b.eq	0x692b2c
0000000000692b78	ldr	x8, [x20, #0x28]
0000000000692b7c	ldr	w9, [x8, #0x8]
0000000000692b80	cbz	w9, 0x692b9c
0000000000692b84	ldr	x0, [x19, #0x18]
0000000000692b88	str	w9, [sp]
0000000000692b8c	str	x8, [sp, #0x8]
0000000000692b90	mov	x1, sp
0000000000692b94	mov	x2, sp
0000000000692b98	bl	__ZNSt3__16__treeINS_12__value_typeIiP9CDXObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJNS_4pairIKiS3_EEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000692b9c	ldr	x9, [x20, #0x8]
0000000000692ba0	cbz	x9, 0x692bb4
0000000000692ba4	mov	x8, x9
0000000000692ba8	ldr	x9, [x9]
0000000000692bac	cbnz	x9, 0x692ba4
0000000000692bb0	b	0x692bc8
0000000000692bb4	ldr	x8, [x20, #0x10]
0000000000692bb8	ldr	x9, [x8]
0000000000692bbc	cmp	x9, x20
0000000000692bc0	mov	x20, x8
0000000000692bc4	b.ne	0x692bb4
0000000000692bc8	ldr	x9, [x19, #0x10]
0000000000692bcc	add	x9, x9, #0x10
0000000000692bd0	mov	x20, x8
0000000000692bd4	cmp	x8, x9
0000000000692bd8	b.ne	0x692b78
0000000000692bdc	b	0x692b2c
```

### `CDXObject::AddChild(CDXObject*)`

- **符号原名**：`__ZN9CDXObject8AddChildEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000006918b8	cbz	x1, 0x691964
00000000006918bc	sub	sp, sp, #0x40
00000000006918c0	stp	x22, x21, [sp, #0x10]
00000000006918c4	stp	x20, x19, [sp, #0x20]
00000000006918c8	stp	x29, x30, [sp, #0x30]
00000000006918cc	add	x29, sp, #0x30
00000000006918d0	mov	x19, x1
00000000006918d4	mov	x20, x0
00000000006918d8	ldr	x0, [x0, #0x18]
00000000006918dc	cbz	x0, 0x6918fc
00000000006918e0	ldr	w8, [x19, #0x8]
00000000006918e4	cbz	w8, 0x6918fc
00000000006918e8	str	w8, [sp]
00000000006918ec	str	x19, [sp, #0x8]
00000000006918f0	mov	x1, sp
00000000006918f4	mov	x2, sp
00000000006918f8	bl	__ZNSt3__16__treeINS_12__value_typeIiP9CDXObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJNS_4pairIKiS3_EEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000006918fc	ldr	x0, [x20, #0x10]
0000000000691900	cbnz	x0, 0x691928
0000000000691904	mov	w0, #0x20
0000000000691908	bl	0x889298 ; symbol stub for: __Znwm
000000000069190c	mov	x8, x0
0000000000691910	str	xzr, [x8, #0x10]!
0000000000691914	str	xzr, [x0, #0x18]
0000000000691918	adrp	x9, 836 ; 0x9d5000
000000000069191c	add	x9, x9, #0x2d0
0000000000691920	stp	x9, x8, [x0]
0000000000691924	str	x0, [x20, #0x10]
0000000000691928	add	x21, x0, #0x8
000000000069192c	ldr	x8, [x19]
0000000000691930	ldr	x8, [x8, #0x60]
0000000000691934	mov	x0, x19
0000000000691938	blr	x8
000000000069193c	strh	w0, [sp]
0000000000691940	str	x19, [sp, #0x8]
0000000000691944	mov	x1, sp
0000000000691948	mov	x0, x21
000000000069194c	bl	__ZNSt3__16__treeINS_12__value_typeItP9CDXObjectEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIKtS3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
0000000000691950	str	x20, [x19, #0x28]
0000000000691954	ldp	x29, x30, [sp, #0x30]
0000000000691958	ldp	x20, x19, [sp, #0x20]
000000000069195c	ldp	x22, x21, [sp, #0x10]
0000000000691960	add	sp, sp, #0x40
0000000000691964	ret
```

### `CDXObject::SkipOneAttribute(CDXDataSource&, unsigned short)`

- **符号原名**：`__ZN9CDXObject16SkipOneAttributeER13CDXDataSourcet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
000000000069200c	stp	x20, x19, [sp, #-0x20]!
0000000000692010	stp	x29, x30, [sp, #0x10]
0000000000692014	add	x29, sp, #0x10
0000000000692018	mov	x19, x0
000000000069201c	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000692020	mov	w8, #0xffff
0000000000692024	cmp	w0, w8
0000000000692028	b.ne	0x692044
000000000069202c	mov	x0, x19
0000000000692030	bl	__ZN13CDXDataSource9GetUINT32Ev
0000000000692034	mov	w8, #0x1
0000000000692038	movk	w8, #0x1000, lsl #16
000000000069203c	cmp	w0, w8
0000000000692040	b.hs	0x692060
0000000000692044	mov	w1, w0
0000000000692048	ldr	x8, [x19]
000000000069204c	ldr	x2, [x8, #0x18]
0000000000692050	mov	x0, x19
0000000000692054	ldp	x29, x30, [sp, #0x10]
0000000000692058	ldp	x20, x19, [sp], #0x20
000000000069205c	br	x2
0000000000692060	mov	w0, #0x10
0000000000692064	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000692068	mov	x19, x0
000000000069206c	adrp	x1, 680 ; 0x93a000
0000000000692070	add	x1, x1, #0x77d ; literal pool for: "CDX data format error"
0000000000692074	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000692078	adrp	x1, 786 ; 0x9a4000
000000000069207c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000692080	adrp	x2, 786 ; 0x9a4000
0000000000692084	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000692088	mov	x0, x19
000000000069208c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000692090	mov	x20, x0
0000000000692094	mov	x0, x19
0000000000692098	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000069209c	mov	x0, x20
00000000006920a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObject::FindByIDRecursive(int) const`

- **符号原名**：`__ZNK9CDXObject17FindByIDRecursiveEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000692be0	stp	x22, x21, [sp, #-0x30]!
0000000000692be4	stp	x20, x19, [sp, #0x10]
0000000000692be8	stp	x29, x30, [sp, #0x20]
0000000000692bec	add	x29, sp, #0x20
0000000000692bf0	mov	x19, x1
0000000000692bf4	mov	x20, x0
0000000000692bf8	bl	__ZNK9CDXObject8FindByIDEi
0000000000692bfc	cbnz	x0, 0x692c64
0000000000692c00	ldr	x8, [x20, #0x10]
0000000000692c04	cbz	x8, 0x692c60
0000000000692c08	ldr	x21, [x8, #0x8]
0000000000692c0c	ldr	x8, [x20, #0x10]
0000000000692c10	add	x8, x8, #0x10
0000000000692c14	cmp	x21, x8
0000000000692c18	b.eq	0x692c60
0000000000692c1c	ldr	x0, [x21, #0x28]
0000000000692c20	mov	x1, x19
0000000000692c24	bl	__ZNK9CDXObject17FindByIDRecursiveEi
0000000000692c28	ldr	x9, [x21, #0x8]
0000000000692c2c	cbz	x9, 0x692c40
0000000000692c30	mov	x8, x9
0000000000692c34	ldr	x9, [x9]
0000000000692c38	cbnz	x9, 0x692c30
0000000000692c3c	b	0x692c54
0000000000692c40	ldr	x8, [x21, #0x10]
0000000000692c44	ldr	x9, [x8]
0000000000692c48	cmp	x9, x21
0000000000692c4c	mov	x21, x8
0000000000692c50	b.ne	0x692c40
0000000000692c54	mov	x21, x8
0000000000692c58	cbz	x0, 0x692c0c
0000000000692c5c	b	0x692c64
0000000000692c60	mov	x0, #0x0
0000000000692c64	ldp	x29, x30, [sp, #0x20]
0000000000692c68	ldp	x20, x19, [sp, #0x10]
0000000000692c6c	ldp	x22, x21, [sp], #0x30
0000000000692c70	ret
```

### `CDXObject::AddAttribute(unsigned short, void*, unsigned long)`

- **符号原名**：`__ZN9CDXObject12AddAttributeEtPvm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000691a98	stp	x24, x23, [sp, #-0x40]!
0000000000691a9c	stp	x22, x21, [sp, #0x10]
0000000000691aa0	stp	x20, x19, [sp, #0x20]
0000000000691aa4	stp	x29, x30, [sp, #0x30]
0000000000691aa8	add	x29, sp, #0x30
0000000000691aac	mov	x19, x3
0000000000691ab0	mov	x21, x2
0000000000691ab4	mov	x20, x1
0000000000691ab8	ldr	x22, [x0, #0x20]
0000000000691abc	cbnz	x22, 0x691aec
0000000000691ac0	mov	x23, x0
0000000000691ac4	mov	w0, #0x20
0000000000691ac8	bl	0x889298 ; symbol stub for: __Znwm
0000000000691acc	mov	x22, x0
0000000000691ad0	mov	x8, x0
0000000000691ad4	str	xzr, [x8, #0x10]!
0000000000691ad8	str	xzr, [x0, #0x18]
0000000000691adc	adrp	x9, 836 ; 0x9d5000
0000000000691ae0	add	x9, x9, #0x2f0
0000000000691ae4	stp	x9, x8, [x0]
0000000000691ae8	str	x0, [x23, #0x20]
0000000000691aec	mov	w0, #0x18
0000000000691af0	bl	0x889298 ; symbol stub for: __Znwm
0000000000691af4	mov	x1, x0
0000000000691af8	stp	x21, x19, [x0]
0000000000691afc	strh	w20, [x0, #0x10]
0000000000691b00	mov	x0, x22
0000000000691b04	ldp	x29, x30, [sp, #0x30]
0000000000691b08	ldp	x20, x19, [sp, #0x20]
0000000000691b0c	ldp	x22, x21, [sp, #0x10]
0000000000691b10	ldp	x24, x23, [sp], #0x40
0000000000691b14	b	__ZN13CDXAttributes6InsertEP12CDXAttribute
```

### `CDXObject::WriteTo(CDXDataSink&) const`

- **符号原名**：`__ZNK9CDXObject7WriteToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000006920a4	stp	x20, x19, [sp, #-0x20]!
00000000006920a8	stp	x29, x30, [sp, #0x10]
00000000006920ac	add	x29, sp, #0x10
00000000006920b0	mov	x19, x1
00000000006920b4	mov	x20, x0
00000000006920b8	ldr	x8, [x0]
00000000006920bc	ldr	x8, [x8, #0x60]
00000000006920c0	blr	x8
00000000006920c4	ldr	x8, [x20]
00000000006920c8	ldr	x8, [x8, #0x60]
00000000006920cc	mov	x0, x20
00000000006920d0	blr	x8
00000000006920d4	mov	x1, x0
00000000006920d8	mov	x0, x19
00000000006920dc	bl	__ZN11CDXDataSink3PutEt
00000000006920e0	ldr	w1, [x20, #0x8]
00000000006920e4	mov	x0, x19
00000000006920e8	bl	__ZN11CDXDataSink3PutEj
00000000006920ec	ldr	x8, [x20]
00000000006920f0	ldr	x8, [x8, #0x8]
00000000006920f4	mov	x0, x20
00000000006920f8	mov	x1, x19
00000000006920fc	blr	x8
0000000000692100	ldr	x0, [x20, #0x10]
0000000000692104	cbz	x0, 0x692110
0000000000692108	mov	x1, x19
000000000069210c	bl	__ZNK15CDXObjectsByTag7WriteToER11CDXDataSink
0000000000692110	mov	x0, x19
0000000000692114	mov	w1, #0x0
0000000000692118	ldp	x29, x30, [sp, #0x10]
000000000069211c	ldp	x20, x19, [sp], #0x20
0000000000692120	b	__ZN11CDXDataSink3PutEt
```

### `CDXObject::FindByID(int) const`

- **符号原名**：`__ZNK9CDXObject8FindByIDEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000033cdc4	stp	x20, x19, [sp, #-0x20]!
000000000033cdc8	stp	x29, x30, [sp, #0x10]
000000000033cdcc	add	x29, sp, #0x10
000000000033cdd0	mov	x19, x1
000000000033cdd4	mov	x20, x0
000000000033cdd8	bl	__ZNK9CDXObject20GenerateContentsByIDEv
000000000033cddc	ldr	x8, [x20, #0x18]
000000000033cde0	cbz	x8, 0x33ce20
000000000033cde4	ldr	x10, [x8, #0x8]!
000000000033cde8	cbz	x10, 0x33ce20
000000000033cdec	mov	x9, x8
000000000033cdf0	ldr	w11, [x10, #0x20]
000000000033cdf4	add	x12, x10, #0x8
000000000033cdf8	cmp	w11, w19
000000000033cdfc	csel	x11, x12, x10, lt
000000000033ce00	csel	x9, x9, x10, lt
000000000033ce04	ldr	x10, [x11]
000000000033ce08	cbnz	x10, 0x33cdf0
000000000033ce0c	cmp	x9, x8
000000000033ce10	b.eq	0x33ce20
000000000033ce14	ldr	w8, [x9, #0x20]
000000000033ce18	cmp	w8, w19
000000000033ce1c	b.le	0x33ce30
000000000033ce20	mov	x0, #0x0
000000000033ce24	ldp	x29, x30, [sp, #0x10]
000000000033ce28	ldp	x20, x19, [sp], #0x20
000000000033ce2c	ret
000000000033ce30	ldr	x0, [x9, #0x28]
000000000033ce34	b	0x33ce24
```

### `CDXObject::TransferChildrenTo(CDXObject*)`

- **符号原名**：`__ZN9CDXObject18TransferChildrenToEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
0000000000692aa8	stp	x22, x21, [sp, #-0x30]!
0000000000692aac	stp	x20, x19, [sp, #0x10]
0000000000692ab0	stp	x29, x30, [sp, #0x20]
0000000000692ab4	add	x29, sp, #0x20
0000000000692ab8	ldr	x8, [x0, #0x10]
0000000000692abc	cbz	x8, 0x692b00
0000000000692ac0	ldr	x9, [x8, #0x18]
0000000000692ac4	cbz	x9, 0x692b00
0000000000692ac8	mov	x19, x1
0000000000692acc	mov	x20, x0
0000000000692ad0	ldr	x8, [x8, #0x8]
0000000000692ad4	ldr	x21, [x8, #0x28]
0000000000692ad8	mov	x0, x20
0000000000692adc	mov	x1, x21
0000000000692ae0	mov	w2, #0x0
0000000000692ae4	bl	__ZN9CDXObject11RemoveChildEPS_b
0000000000692ae8	mov	x0, x19
0000000000692aec	mov	x1, x21
0000000000692af0	bl	__ZN9CDXObject8AddChildEPS_
0000000000692af4	ldr	x8, [x20, #0x10]
0000000000692af8	ldr	x9, [x8, #0x18]
0000000000692afc	cbnz	x9, 0x692ad0
0000000000692b00	ldp	x29, x30, [sp, #0x20]
0000000000692b04	ldp	x20, x19, [sp, #0x10]
0000000000692b08	ldp	x22, x21, [sp], #0x30
0000000000692b0c	ret
```

### `CDXObject::~CDXObject()`

- **符号原名**：`__ZN9CDXObjectD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000691b64	stp	x20, x19, [sp, #-0x20]!
0000000000691b68	stp	x29, x30, [sp, #0x10]
0000000000691b6c	add	x29, sp, #0x10
0000000000691b70	mov	x19, x0
0000000000691b74	adrp	x8, 836 ; 0x9d5000
0000000000691b78	add	x8, x8, #0x228
0000000000691b7c	str	x8, [x0]
0000000000691b80	ldr	x0, [x0, #0x10]
0000000000691b84	cbz	x0, 0x691b94
0000000000691b88	ldr	x8, [x0]
0000000000691b8c	ldr	x8, [x8, #0x8]
0000000000691b90	blr	x8
0000000000691b94	str	xzr, [x19, #0x10]
0000000000691b98	add	x0, x19, #0x18
0000000000691b9c	bl	__Z13DeleteAndNullI14CDXObjectsByIDEvRPT_
0000000000691ba0	ldr	x0, [x19, #0x20]
0000000000691ba4	cbz	x0, 0x691bb4
0000000000691ba8	ldr	x8, [x0]
0000000000691bac	ldr	x8, [x8, #0x8]
0000000000691bb0	blr	x8
0000000000691bb4	str	xzr, [x19, #0x20]
0000000000691bb8	mov	x0, x19
0000000000691bbc	ldp	x29, x30, [sp, #0x10]
0000000000691bc0	ldp	x20, x19, [sp], #0x20
0000000000691bc4	ret
```

### `CDXObject::GetAttribute(CDXDatumID) const`

- **符号原名**：`__ZNK9CDXObject12GetAttributeE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000002b9398	ldr	x8, [x0, #0x20]
00000000002b939c	cbz	x8, 0x2b93e0
00000000002b93a0	ldr	x11, [x8, #0x10]!
00000000002b93a4	cbz	x11, 0x2b93e0
00000000002b93a8	and	w9, w1, #0xffff
00000000002b93ac	mov	x10, x8
00000000002b93b0	ldrh	w12, [x11, #0x20]
00000000002b93b4	add	x13, x11, #0x8
00000000002b93b8	cmp	w12, w9
00000000002b93bc	csel	x12, x13, x11, lo
00000000002b93c0	csel	x10, x10, x11, lo
00000000002b93c4	ldr	x11, [x12]
00000000002b93c8	cbnz	x11, 0x2b93b0
00000000002b93cc	cmp	x10, x8
00000000002b93d0	b.eq	0x2b93e0
00000000002b93d4	ldrh	w8, [x10, #0x20]
00000000002b93d8	cmp	w8, w9
00000000002b93dc	b.ls	0x2b93e8
00000000002b93e0	mov	x0, #0x0
00000000002b93e4	ret
00000000002b93e8	ldr	x0, [x10, #0x28]
00000000002b93ec	ret
```

### `CDXObject::GetAttribute(CDXDatumID) const`

- **符号原名**：`__ZNK9CDXObject12GetAttributeE10CDXDatumID`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000003dc874	ldr	x8, [x0, #0x20]
00000000003dc878	cbz	x8, 0x3dc8bc
00000000003dc87c	ldr	x11, [x8, #0x10]!
00000000003dc880	cbz	x11, 0x3dc8bc
00000000003dc884	and	w9, w1, #0xffff
00000000003dc888	mov	x10, x8
00000000003dc88c	ldrh	w12, [x11, #0x20]
00000000003dc890	add	x13, x11, #0x8
00000000003dc894	cmp	w12, w9
00000000003dc898	csel	x12, x13, x11, lo
00000000003dc89c	csel	x10, x10, x11, lo
00000000003dc8a0	ldr	x11, [x12]
00000000003dc8a4	cbnz	x11, 0x3dc88c
00000000003dc8a8	cmp	x10, x8
00000000003dc8ac	b.eq	0x3dc8bc
00000000003dc8b0	ldrh	w8, [x10, #0x20]
00000000003dc8b4	cmp	w8, w9
00000000003dc8b8	b.ls	0x3dc8c4
00000000003dc8bc	mov	x0, #0x0
00000000003dc8c0	ret
00000000003dc8c4	ldr	x0, [x10, #0x28]
00000000003dc8c8	ret
```

### `CDXObject::AddAttribute(CDXAttribute*)`

- **符号原名**：`__ZN9CDXObject12AddAttributeEP12CDXAttribute`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000691968	stp	x20, x19, [sp, #-0x20]!
000000000069196c	stp	x29, x30, [sp, #0x10]
0000000000691970	add	x29, sp, #0x10
0000000000691974	mov	x19, x1
0000000000691978	mov	x20, x0
000000000069197c	ldr	x0, [x0, #0x20]
0000000000691980	cbnz	x0, 0x6919a8
0000000000691984	mov	w0, #0x20
0000000000691988	bl	0x889298 ; symbol stub for: __Znwm
000000000069198c	mov	x8, x0
0000000000691990	str	xzr, [x8, #0x10]!
0000000000691994	str	xzr, [x0, #0x18]
0000000000691998	adrp	x9, 836 ; 0x9d5000
000000000069199c	add	x9, x9, #0x2f0
00000000006919a0	stp	x9, x8, [x0]
00000000006919a4	str	x0, [x20, #0x20]
00000000006919a8	mov	x1, x19
00000000006919ac	ldp	x29, x30, [sp, #0x10]
00000000006919b0	ldp	x20, x19, [sp], #0x20
00000000006919b4	b	__ZN13CDXAttributes6InsertEP12CDXAttribute
```

### `CDXObject::SkipFrom(CDXDataSource&)`

- **符号原名**：`__ZN9CDXObject8SkipFromER13CDXDataSource`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000691fc0	stp	x20, x19, [sp, #-0x20]!
0000000000691fc4	stp	x29, x30, [sp, #0x10]
0000000000691fc8	add	x29, sp, #0x10
0000000000691fcc	mov	x19, x0
0000000000691fd0	bl	__ZN13CDXDataSource9GetUINT32Ev
0000000000691fd4	mov	x0, x19
0000000000691fd8	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000691fdc	cbz	w0, 0x692000
0000000000691fe0	tbnz	w0, #0xf, 0x691ff4
0000000000691fe4	mov	x0, x19
0000000000691fe8	mov	w1, #0x0
0000000000691fec	bl	__ZN9CDXObject16SkipOneAttributeER13CDXDataSourcet
0000000000691ff0	b	0x691fd4
0000000000691ff4	mov	x0, x19
0000000000691ff8	bl	__ZN9CDXObject8SkipFromER13CDXDataSource
0000000000691ffc	b	0x691fd4
0000000000692000	ldp	x29, x30, [sp, #0x10]
0000000000692004	ldp	x20, x19, [sp], #0x20
0000000000692008	ret
```

### `CDXObject::ContainedObjects(CDXDatumID) const`

- **符号原名**：`__ZNK9CDXObject16ContainedObjectsE10CDXDatumID`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000691c60	sub	sp, sp, #0x20
0000000000691c64	stp	x29, x30, [sp, #0x10]
0000000000691c68	add	x29, sp, #0x10
0000000000691c6c	ldr	x8, [x0, #0x10]
0000000000691c70	cbz	x8, 0x691c88
0000000000691c74	add	x0, x8, #0x8
0000000000691c78	sturh	w1, [x29, #-0x2]
0000000000691c7c	sub	x1, x29, #0x2
0000000000691c80	bl	__ZNSt3__16__treeINS_12__value_typeItP9CDXObjectEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE19__equal_range_multiItEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEESJ_EERKT_
0000000000691c84	b	0x691c94
0000000000691c88	adrp	x1, 868 ; 0x9f5000
0000000000691c8c	add	x1, x1, #0xe40
0000000000691c90	ldr	x0, [x1], #0x8
0000000000691c94	ldp	x29, x30, [sp, #0x10]
0000000000691c98	add	sp, sp, #0x20
0000000000691c9c	ret
```

### `CDXObject::RemoveAttribute(CDXDatumID)`

- **符号原名**：`__ZN9CDXObject15RemoveAttributeE10CDXDatumID`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006919b8	stp	x20, x19, [sp, #-0x20]!
00000000006919bc	stp	x29, x30, [sp, #0x10]
00000000006919c0	add	x29, sp, #0x10
00000000006919c4	ldr	x19, [x0, #0x20]
00000000006919c8	cbz	x19, 0x6919e4
00000000006919cc	bl	__ZNK9CDXObject12GetAttributeE10CDXDatumID
00000000006919d0	mov	x1, x0
00000000006919d4	mov	x0, x19
00000000006919d8	ldp	x29, x30, [sp, #0x10]
00000000006919dc	ldp	x20, x19, [sp], #0x20
00000000006919e0	b	__ZN13CDXAttributes6RemoveEP12CDXAttribute
00000000006919e4	mov	w0, #0x0
00000000006919e8	ldp	x29, x30, [sp, #0x10]
00000000006919ec	ldp	x20, x19, [sp], #0x20
00000000006919f0	ret
```

### `CDXObject::TransferChildTo(CDXObject*, CDXObject*)`

- **符号原名**：`__ZN9CDXObject15TransferChildToEPS_S0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000692a78	stp	x20, x19, [sp, #-0x20]!
0000000000692a7c	stp	x29, x30, [sp, #0x10]
0000000000692a80	add	x29, sp, #0x10
0000000000692a84	mov	x19, x2
0000000000692a88	mov	x20, x1
0000000000692a8c	mov	w2, #0x0
0000000000692a90	bl	__ZN9CDXObject11RemoveChildEPS_b
0000000000692a94	mov	x0, x19
0000000000692a98	mov	x1, x20
0000000000692a9c	ldp	x29, x30, [sp, #0x10]
0000000000692aa0	ldp	x20, x19, [sp], #0x20
0000000000692aa4	b	__ZN9CDXObject8AddChildEPS_
```

### `CDXObject::ContainedObjects() const`

- **符号原名**：`__ZNK9CDXObject16ContainedObjectsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000691c38	ldr	x8, [x0, #0x10]
0000000000691c3c	add	x9, x8, #0x10
0000000000691c40	adrp	x10, 868 ; 0x9f5000
0000000000691c44	add	x10, x10, #0xe38
0000000000691c48	cmp	x8, #0x0
0000000000691c4c	csel	x8, x10, x8, eq
0000000000691c50	add	x10, x10, #0x10
0000000000691c54	csel	x1, x10, x9, eq
0000000000691c58	ldr	x0, [x8, #0x8]
0000000000691c5c	ret
```

### `CDXObject::CDXObject(unsigned short, int)`

- **符号原名**：`__ZN9CDXObjectC2Eti`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000692894	adrp	x8, 835 ; 0x9d5000
0000000000692898	add	x8, x8, #0x228
000000000069289c	str	x8, [x0]
00000000006928a0	str	w2, [x0, #0x8]
00000000006928a4	movi.2d	v0, #0000000000000000
00000000006928a8	stp	q0, q0, [x0, #0x10]
00000000006928ac	ret
```


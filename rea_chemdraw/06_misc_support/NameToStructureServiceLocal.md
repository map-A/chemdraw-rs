# 类反汇编规范：`NameToStructureServiceLocal`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NameToStructureServiceLocal::NameToStructureServiceLocal()` | 40 | Complex |
| `NameToStructureServiceLocal::NameToStructureServiceLocal()` | 1 | Trivial/Inline |
| `NameToStructureServiceLocal::PasteIntoPage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, bool) const` | 47 | Complex |
| `NameToStructureServiceLocal::PasteFromDictionary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, bool) const` | 193 | Complex |
| `NameToStructureServiceLocal::PasteFromParser(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, bool) const` | 48 | Complex |
| `NameToStructureServiceLocal::CanParseStructureName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 29 | Medium |
| `NameToStructureServiceLocal::ParseStructureName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 347 | Complex |
| `NameToStructureServiceLocal::NameToStructResult::~NameToStructResult()` | 22 | Medium |
| `NameToStructureServiceLocal::Initialise() const` | 74 | Complex |
| `NameToStructureServiceLocal::PasteParsedNameIntoPage(NameToStructureServiceLocal::NameToStructResult const&, Page&) const` | 540 | Complex |
| `NameToStructureServiceLocal::PasteFromChemACX(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, bool) const` | 2 | Trivial/Inline |
| `NameToStructureServiceLocal::~NameToStructureServiceLocal()` | 21 | Medium |
| `NameToStructureServiceLocal::~NameToStructureServiceLocal()` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NameToStructureServiceLocal::PasteParsedNameIntoPage(NameToStructureServiceLocal::NameToStructResult const&, Page&) const`

- **符号原名**：`__ZNK27NameToStructureServiceLocal23PasteParsedNameIntoPageERKNS_18NameToStructResultER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：540 行

```asm
00000000001fac54	stp	d11, d10, [sp, #-0x60]!
00000000001fac58	stp	d9, d8, [sp, #0x10]
00000000001fac5c	stp	x28, x27, [sp, #0x20]
00000000001fac60	stp	x22, x21, [sp, #0x30]
00000000001fac64	stp	x20, x19, [sp, #0x40]
00000000001fac68	stp	x29, x30, [sp, #0x50]
00000000001fac6c	add	x29, sp, #0x50
00000000001fac70	sub	sp, sp, #0x330
00000000001fac74	mov	x19, x2
00000000001fac78	mov	x20, x1
00000000001fac7c	ldr	x0, [x2, #0x8]
00000000001fac80	bl	__ZN12DocumentBase14NothingLassoedEv
00000000001fac84	ldr	x0, [x19, #0x8]
00000000001fac88	bl	__ZN12DocumentBase15ClearNewObjectsEv
00000000001fac8c	ldr	x21, [x20]
00000000001fac90	movi.2d	v0, #0000000000000000
00000000001fac94	stp	q0, q0, [x29, #-0x70]
00000000001fac98	stur	q0, [x29, #-0x80]
00000000001fac9c	mov	x0, x19
00000000001faca0	mov	w1, #0x805
00000000001faca4	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001faca8	bl	__ZNK9CDVariant8AsDoubleEv
00000000001facac	adrp	x8, 918 ; 0x590000
00000000001facb0	ldr	d1, [x8, #0xb70]
00000000001facb4	fdiv	d0, d0, d1
00000000001facb8	str	d0, [sp, #0x20]
00000000001facbc	add	x0, sp, #0xa0
00000000001facc0	mov	x1, x21
00000000001facc4	bl	0x57355c ; symbol stub for: __ZN10ccMoleculeC1ERKS_
00000000001facc8	ldp	x8, x9, [sp, #0x180]
00000000001faccc	sub	x9, x9, x8
00000000001facd0	lsr	x9, x9, #3
00000000001facd4	cmp	w9, #0x1
00000000001facd8	b.lt	0x1fad1c
00000000001facdc	mov	x21, #0x0
00000000001face0	ldr	x22, [x8, x21, lsl #3]
00000000001face4	cbz	x22, 0x1fad04
00000000001face8	ldr	w0, [x22, #0x14]
00000000001facec	bl	__ZN20AtomPropertiesHelper27GetDefaultIsotopeForElementEN2cs13ElementNumberE
00000000001facf0	cmp	w0, #0x1
00000000001facf4	b.lt	0x1fad04
00000000001facf8	ldrh	w8, [x22, #0x38]
00000000001facfc	cbnz	w8, 0x1fad04
00000000001fad00	str	w0, [x22, #0x38]
00000000001fad04	add	x21, x21, #0x1
00000000001fad08	ldp	x8, x9, [sp, #0x180]
00000000001fad0c	sub	x9, x9, x8
00000000001fad10	lsr	x9, x9, #3
00000000001fad14	cmp	x21, w9, sxtw
00000000001fad18	b.lt	0x1face0
00000000001fad1c	add	x0, sp, #0xa0
00000000001fad20	sub	x1, x29, #0x80
00000000001fad24	add	x4, sp, #0x20
00000000001fad28	mov	x2, #0x0
00000000001fad2c	mov	w3, #0x0
00000000001fad30	bl	__Z9CcMol2AbtRK10ccMoleculeR13AtomBondTableP9SdgStylesbRKd
00000000001fad34	add	x0, sp, #0xa0
00000000001fad38	bl	0x573580 ; symbol stub for: __ZN10ccMoleculeD1Ev
00000000001fad3c	mov	x8, sp
00000000001fad40	stp	xzr, xzr, [sp, #0x8]
00000000001fad44	add	x22, x8, #0x8
00000000001fad48	str	x22, [sp]
00000000001fad4c	sub	x1, x29, #0x80
00000000001fad50	mov	x3, sp
00000000001fad54	mov	x0, x19
00000000001fad58	mov	x2, #0x0
00000000001fad5c	mov	x4, #0x0
00000000001fad60	mov	w5, #0x0
00000000001fad64	bl	__Z11PasteAddABTP4PageRK13AtomBondTableP6CDAtomP11CDObjectSetI8CDObjectEPS5_b
00000000001fad68	mov	x21, x0
00000000001fad6c	cbnz	w0, 0x1fb390
00000000001fad70	mov	x0, x19
00000000001fad74	bl	__ZN4Page14NothingLassoedEv
00000000001fad78	ldr	x21, [sp]
00000000001fad7c	cmp	x21, x22
00000000001fad80	b.eq	0x1fadd0
00000000001fad84	ldr	x0, [x21, #0x20]
00000000001fad88	ldr	x8, [x0]
00000000001fad8c	ldr	x8, [x8, #0x10]
00000000001fad90	mov	w1, #0x1
00000000001fad94	blr	x8
00000000001fad98	ldr	x9, [x21, #0x8]
00000000001fad9c	cbz	x9, 0x1fadb0
00000000001fada0	mov	x8, x9
00000000001fada4	ldr	x9, [x9]
00000000001fada8	cbnz	x9, 0x1fada0
00000000001fadac	b	0x1fadc4
00000000001fadb0	ldr	x8, [x21, #0x10]
00000000001fadb4	ldr	x9, [x8]
00000000001fadb8	cmp	x9, x21
00000000001fadbc	mov	x21, x8
00000000001fadc0	b.ne	0x1fadb0
00000000001fadc4	mov	x21, x8
00000000001fadc8	cmp	x8, x22
00000000001fadcc	b.ne	0x1fad84
00000000001fadd0	add	x21, x19, #0x2b8
00000000001fadd4	mov	x0, x21
00000000001fadd8	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
00000000001faddc	ldr	x8, [x19, #0x358]
00000000001fade0	ldr	x8, [x8, #0x10]
00000000001fade4	cmp	x8, #0x2
00000000001fade8	b.lo	0x1fae10
00000000001fadec	adrp	x8, 918 ; 0x590000
00000000001fadf0	add	x8, x8, #0xd94
00000000001fadf4	ldr	w1, [x8]
00000000001fadf8	mov	x0, x19
00000000001fadfc	bl	__ZN4Page11MakeCDGroupEi
00000000001fae00	mov	x1, x0
00000000001fae04	cbz	x1, 0x1fae10
00000000001fae08	mov	x0, x21
00000000001fae0c	bl	__Z11SetGroupingRK11CdSelectionP7CDGroup
00000000001fae10	add	x0, sp, #0xa0
00000000001fae14	mov	x2, sp
00000000001fae18	mov	x1, x19
00000000001fae1c	mov	w3, #0x0
00000000001fae20	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001fae24	add	x8, sp, #0x80
00000000001fae28	add	x0, sp, #0xa0
00000000001fae2c	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000001fae30	ldp	d8, d9, [sp, #0x80]
00000000001fae34	ldp	d10, d11, [sp, #0x90]
00000000001fae38	ldr	x22, [x19, #0x2b0]
00000000001fae3c	ldr	x0, [x19, #0x8]
00000000001fae40	ldr	x8, [x0]
00000000001fae44	ldr	x9, [x8, #0x70]
00000000001fae48	add	x8, sp, #0x38
00000000001fae4c	blr	x9
00000000001fae50	add	x8, sp, #0x50
00000000001fae54	add	x1, sp, #0x38
00000000001fae58	mov	x0, x22
00000000001fae5c	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
00000000001fae60	fadd	d0, d9, d11
00000000001fae64	fmov	d1, #0.50000000
00000000001fae68	fmul	d0, d0, d1
00000000001fae6c	fadd	d2, d8, d10
00000000001fae70	fmul	d1, d2, d1
00000000001fae74	ldp	d3, d2, [sp, #0x50]
00000000001fae78	ldp	d5, d4, [sp, #0x60]
00000000001fae7c	fadd	d2, d2, d4
00000000001fae80	fmov	d4, #0.50000000
00000000001fae84	fmul	d2, d2, d4
00000000001fae88	fadd	d3, d3, d5
00000000001fae8c	fmul	d3, d3, d4
00000000001fae90	mov	x8, #0x3ff0000000000000
00000000001fae94	stp	x8, xzr, [sp, #0x50]
00000000001fae98	stp	xzr, x8, [sp, #0x60]
00000000001fae9c	fsub	d0, d2, d0
00000000001faea0	fsub	d1, d3, d1
00000000001faea4	movi	d2, #0000000000000000
00000000001faea8	fadd	d0, d0, d2
00000000001faeac	fadd	d1, d1, d2
00000000001faeb0	stp	d0, d1, [sp, #0x70]
00000000001faeb4	add	x22, sp, #0xa0
00000000001faeb8	add	x0, sp, #0xa0
00000000001faebc	add	x1, sp, #0x50
00000000001faec0	mov	w2, #0x1
00000000001faec4	bl	__Z13MoveStructureRK11CdSelectionRKN2cs16MatrixTemplate2DIdEEb
00000000001faec8	adrp	x8, 1157 ; 0x67f000
00000000001faecc	add	x8, x8, #0x120
00000000001faed0	add	x8, x8, #0x10
00000000001faed4	str	x8, [sp, #0xa0]
00000000001faed8	add	x0, x22, #0x238
00000000001faedc	ldr	x1, [sp, #0x2e0]
00000000001faee0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001faee4	add	x0, sp, #0xa0
00000000001faee8	bl	__ZN11CdSelectionD2Ev
00000000001faeec	ldr	x1, [sp, #0x8]
00000000001faef0	mov	x0, sp
00000000001faef4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001faef8	ldur	x0, [x29, #-0x68]
00000000001faefc	cbz	x0, 0x1faf08
00000000001faf00	stur	x0, [x29, #-0x60]
00000000001faf04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001faf08	sub	x8, x29, #0x80
00000000001faf0c	str	x8, [sp, #0xa0]
00000000001faf10	add	x0, sp, #0xa0
00000000001faf14	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001faf18	add	x8, sp, #0x80
00000000001faf1c	mov	x0, x21
00000000001faf20	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000001faf24	str	xzr, [sp, #0x48]
00000000001faf28	ldp	d8, d0, [sp, #0x90]
00000000001faf2c	ldr	d1, [sp, #0x88]
00000000001faf30	fadd	d0, d1, d0
00000000001faf34	fmov	d1, #0.50000000
00000000001faf38	fmul	d0, d0, d1
00000000001faf3c	stp	d0, d8, [sp, #0x38]
00000000001faf40	str	wzr, [sp, #0x50]
00000000001faf44	str	xzr, [sp, #0x58]
00000000001faf48	strb	wzr, [sp, #0x60]
00000000001faf4c	add	x8, sp, #0x50
00000000001faf50	add	x0, x8, #0x14
00000000001faf54	mov	w1, #0x3
00000000001faf58	bl	__ZN7CDColorC1E11ColorMethod
00000000001faf5c	strh	wzr, [sp, #0x50]
00000000001faf60	mov	x0, x19
00000000001faf64	mov	w1, #0x81b
00000000001faf68	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001faf6c	bl	__ZNK9CDVariant5AsIntEv
00000000001faf70	strh	w0, [sp, #0x52]
00000000001faf74	mov	x0, x19
00000000001faf78	mov	w1, #0x81f
00000000001faf7c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001faf80	bl	__ZNK9CDVariant5AsIntEv
00000000001faf84	strb	w0, [sp, #0x60]
00000000001faf88	mov	x0, x19
00000000001faf8c	mov	w1, #0x81d
00000000001faf90	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001faf94	bl	__ZNK9CDVariant8AsDoubleEv
00000000001faf98	str	d0, [sp, #0x58]
00000000001faf9c	ldr	x0, [x19, #0x8]
00000000001fafa0	add	x8, sp, #0xa0
00000000001fafa4	bl	__ZNK12DocumentBase18GetForegroundColorEv
00000000001fafa8	ldr	q0, [sp, #0xa0]
00000000001fafac	stur	q0, [sp, #0x64]
00000000001fafb0	ldrb	w8, [sp, #0x60]
00000000001fafb4	and	w8, w8, #0xffffff9f
00000000001fafb8	strb	w8, [sp, #0x60]
00000000001fafbc	ldrb	w8, [x20, #0x47]
00000000001fafc0	sxtb	w9, w8
00000000001fafc4	ldr	x10, [x20, #0x38]
00000000001fafc8	cmp	w9, #0x0
00000000001fafcc	csel	x8, x10, x8, lt
00000000001fafd0	cbz	x8, 0x1fb16c
00000000001fafd4	add	x1, x20, #0x30
00000000001fafd8	add	x0, sp, #0xa0
00000000001fafdc	add	x2, sp, #0x50
00000000001fafe0	bl	__ZN12StyledStringIcEC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERK19CaptionStyleElement
00000000001fafe4	add	x2, sp, #0xa0
00000000001fafe8	mov	w0, #0x1
00000000001fafec	mov	x1, x21
00000000001faff0	bl	__ZN18CDChemicalProperty27AddTextDisplayPropertyBelowE23CDXChemicalPropertyTypeRK11CdSelectionP12StyledStringIcE
00000000001faff4	mov	x22, x0
00000000001faff8	cbz	x0, 0x1fb164
00000000001faffc	bl	__ZN22StructureToNameService16GetSharedServiceEv
00000000001fb000	ldr	x0, [x0]
00000000001fb004	sub	x8, x29, #0x80
00000000001fb008	mov	x1, x21
00000000001fb00c	bl	__ZN22StructureToNameService20GetNameFromStructureERK11CdSelection
00000000001fb010	add	x8, sp, #0x20
00000000001fb014	sub	x0, x29, #0x80
00000000001fb018	bl	__ZNK17StyledCaptionText7GetTextEv
00000000001fb01c	ldur	x0, [x29, #-0x68]
00000000001fb020	cbz	x0, 0x1fb02c
00000000001fb024	stur	x0, [x29, #-0x60]
00000000001fb028	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fb02c	ldursb	w8, [x29, #-0x69]
00000000001fb030	tbz	w8, #0x1f, 0x1fb03c
00000000001fb034	ldur	x0, [x29, #-0x80]
00000000001fb038	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 290 instructions)
```

### `NameToStructureServiceLocal::ParseStructureName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK27NameToStructureServiceLocal18ParseStructureNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：347 行

```asm
00000000001fa568	sub	sp, sp, #0x170
00000000001fa56c	stp	x26, x25, [sp, #0x120]
00000000001fa570	stp	x24, x23, [sp, #0x130]
00000000001fa574	stp	x22, x21, [sp, #0x140]
00000000001fa578	stp	x20, x19, [sp, #0x150]
00000000001fa57c	stp	x29, x30, [sp, #0x160]
00000000001fa580	add	x29, sp, #0x160
00000000001fa584	mov	x21, x1
00000000001fa588	mov	x20, x0
00000000001fa58c	mov	x19, x8
00000000001fa590	stp	xzr, xzr, [x8]
00000000001fa594	strb	wzr, [x8, #0x10]
00000000001fa598	movi.2d	v0, #0000000000000000
00000000001fa59c	stur	q0, [x8, #0x28]
00000000001fa5a0	stur	q0, [x8, #0x38]
00000000001fa5a4	stur	q0, [x8, #0x48]
00000000001fa5a8	str	xzr, [x8, #0x58]
00000000001fa5ac	mov	x0, x8
00000000001fa5b0	str	q0, [x0, #0x18]!
00000000001fa5b4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001fa5b8	add	x22, x19, #0x30
00000000001fa5bc	mov	x0, x22
00000000001fa5c0	mov	x1, x21
00000000001fa5c4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001fa5c8	adrp	x1, 1055 ; 0x619000
00000000001fa5cc	add	x1, x1, #0x44c ; literal pool for: "RevvitySignalsSoftware"
00000000001fa5d0	add	x0, sp, #0x58
00000000001fa5d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fa5d8	add	x23, x20, #0x10
00000000001fa5dc	add	x0, sp, #0x70
00000000001fa5e0	add	x1, sp, #0x58
00000000001fa5e4	mov	x2, #0x0
00000000001fa5e8	mov	x3, x23
00000000001fa5ec	mov	w4, #-0x1
00000000001fa5f0	bl	0x573d90 ; symbol stub for: __ZN17csFeatureThrottleC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEmPK18csThrottledFeaturei
00000000001fa5f4	ldrsb	w8, [sp, #0x6f]
00000000001fa5f8	tbz	w8, #0x1f, 0x1fa604
00000000001fa5fc	ldr	x0, [sp, #0x58]
00000000001fa600	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa604	add	x20, x19, #0x48
00000000001fa608	add	x25, x19, #0x10
00000000001fa60c	str	x25, [sp]
00000000001fa610	add	x4, sp, #0x70
00000000001fa614	mov	x0, x23
00000000001fa618	mov	x1, x21
00000000001fa61c	mov	x2, x22
00000000001fa620	mov	x3, x20
00000000001fa624	mov	w5, #0x1
00000000001fa628	mov	w6, #0x0
00000000001fa62c	mov	w7, #0x1
00000000001fa630	bl	0x57379c ; symbol stub for: __ZN12NameToStruct14NameToMoleculeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_S9_R17csFeatureThrottlebbbPb
00000000001fa634	mov	x1, x0
00000000001fa638	add	x24, sp, #0x40
00000000001fa63c	add	x0, sp, #0x40
00000000001fa640	bl	__ZN5boost10shared_ptrI10ccMoleculeEC2IS1_EEPT_
00000000001fa644	add	x8, sp, #0x58
00000000001fa648	add	x0, x8, #0x8
00000000001fa64c	add	x24, x24, #0x8
00000000001fa650	ldp	x8, x9, [sp, #0x40]
00000000001fa654	stp	xzr, xzr, [sp, #0x40]
00000000001fa658	ldp	x10, x11, [x19]
00000000001fa65c	stp	x8, x9, [x19]
00000000001fa660	stp	x10, x11, [sp, #0x58]
00000000001fa664	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa668	mov	x0, x24
00000000001fa66c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa670	ldr	x8, [x19]
00000000001fa674	cbz	x8, 0x1fa724
00000000001fa678	ldp	x9, x10, [x8, #0x90]
00000000001fa67c	cmp	x9, x10
00000000001fa680	b.eq	0x1fa6b4
00000000001fa684	ldr	x9, [x19, #0x8]
00000000001fa688	stp	xzr, xzr, [x19]
00000000001fa68c	add	x10, sp, #0x58
00000000001fa690	add	x0, x10, #0x8
00000000001fa694	stp	x8, x9, [sp, #0x58]
00000000001fa698	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa69c	adrp	x1, 1066 ; 0x624000
00000000001fa6a0	add	x1, x1, #0x3fd ; literal pool for: "failure"
00000000001fa6a4	mov	x0, x20
00000000001fa6a8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001fa6ac	ldr	x8, [x19]
00000000001fa6b0	cbz	x8, 0x1fa934
00000000001fa6b4	ldrb	w8, [x19, #0x47]
00000000001fa6b8	sxtb	w9, w8
00000000001fa6bc	ldr	x10, [x19, #0x38]
00000000001fa6c0	cmp	w9, #0x0
00000000001fa6c4	csel	x2, x10, x8, lt
00000000001fa6c8	ldrb	w10, [x21, #0x17]
00000000001fa6cc	sxtb	w9, w10
00000000001fa6d0	ldr	x11, [x21, #0x8]
00000000001fa6d4	cmp	w9, #0x0
00000000001fa6d8	csel	x10, x11, x10, lt
00000000001fa6dc	cmp	x2, x10
00000000001fa6e0	b.ne	0x1fa79c
00000000001fa6e4	ldr	x10, [x21]
00000000001fa6e8	cmp	w9, #0x0
00000000001fa6ec	csel	x1, x10, x21, lt
00000000001fa6f0	tbnz	w8, #0x7, 0x1fa790
00000000001fa6f4	cbz	x2, 0x1fa84c
00000000001fa6f8	sub	x8, x8, #0x1
00000000001fa6fc	mov	x9, x22
00000000001fa700	ldrb	w10, [x9], #0x1
00000000001fa704	ldrb	w11, [x1], #0x1
00000000001fa708	cmp	w10, w11
00000000001fa70c	ccmp	x8, #0x0, #0x4, eq
00000000001fa710	sub	x8, x8, #0x1
00000000001fa714	b.ne	0x1fa700
00000000001fa718	cmp	w10, w11
00000000001fa71c	b.ne	0x1fa79c
00000000001fa720	b	0x1fa84c
00000000001fa724	ldrb	w8, [x19, #0x47]
00000000001fa728	sxtb	w9, w8
00000000001fa72c	ldr	x10, [x19, #0x38]
00000000001fa730	cmp	w9, #0x0
00000000001fa734	csel	x2, x10, x8, lt
00000000001fa738	ldrb	w10, [x21, #0x17]
00000000001fa73c	sxtb	w9, w10
00000000001fa740	ldr	x11, [x21, #0x8]
00000000001fa744	cmp	w9, #0x0
00000000001fa748	csel	x10, x11, x10, lt
00000000001fa74c	cmp	x2, x10
00000000001fa750	b.ne	0x1fa934
00000000001fa754	ldr	x10, [x21]
00000000001fa758	cmp	w9, #0x0
00000000001fa75c	csel	x1, x10, x21, lt
00000000001fa760	tbnz	w8, #0x7, 0x1fa864
00000000001fa764	cbz	x2, 0x1fa870
00000000001fa768	mov	x9, x22
00000000001fa76c	ldrb	w10, [x9]
00000000001fa770	ldrb	w11, [x1]
00000000001fa774	cmp	w10, w11
00000000001fa778	b.ne	0x1fa934
00000000001fa77c	add	x9, x9, #0x1
00000000001fa780	add	x1, x1, #0x1
00000000001fa784	subs	x8, x8, #0x1
00000000001fa788	b.ne	0x1fa76c
00000000001fa78c	b	0x1fa870
00000000001fa790	ldr	x0, [x22]
00000000001fa794	bl	0x575e84 ; symbol stub for: _memcmp
00000000001fa798	cbz	w0, 0x1fa84c
00000000001fa79c	adrp	x1, 1050 ; 0x614000
00000000001fa7a0	add	x1, x1, #0xcff ; literal pool for: ""
00000000001fa7a4	add	x0, sp, #0x40
00000000001fa7a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fa7ac	adrp	x1, 1050 ; 0x614000
00000000001fa7b0	add	x1, x1, #0xcff ; literal pool for: ""
00000000001fa7b4	add	x0, sp, #0x18
00000000001fa7b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fa7bc	add	x8, sp, #0x58
00000000001fa7c0	add	x3, sp, #0x40
00000000001fa7c4	add	x4, sp, #0x18
00000000001fa7c8	mov	w0, #0x2c3
00000000001fa7cc	mov	x1, x21
00000000001fa7d0	mov	x2, x22
00000000001fa7d4	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000001fa7d8	add	x1, sp, #0x58
00000000001fa7dc	mov	w0, #0x2
00000000001fa7e0	mov	x2, #0x0
00000000001fa7e4	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
00000000001fa7e8	mov	x21, x0
00000000001fa7ec	ldrsb	w8, [sp, #0x6f]
00000000001fa7f0	tbz	w8, #0x1f, 0x1fa7fc
00000000001fa7f4	ldr	x0, [sp, #0x58]
00000000001fa7f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa7fc	ldrsb	w8, [sp, #0x2f]
00000000001fa800	tbz	w8, #0x1f, 0x1fa80c
00000000001fa804	ldr	x0, [sp, #0x18]
00000000001fa808	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa80c	ldrsb	w8, [sp, #0x57]
00000000001fa810	tbz	w8, #0x1f, 0x1fa81c
00000000001fa814	ldr	x0, [sp, #0x40]
00000000001fa818	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa81c	cmp	w21, #0x2
00000000001fa820	b.ne	0x1fa84c
00000000001fa824	ldp	x8, x9, [x19]
00000000001fa828	stp	xzr, xzr, [x19]
00000000001fa82c	add	x10, sp, #0x58
00000000001fa830	add	x0, x10, #0x8
00000000001fa834	stp	x8, x9, [sp, #0x58]
00000000001fa838	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa83c	adrp	x1, 1066 ; 0x624000
00000000001fa840	add	x1, x1, #0x3fd ; literal pool for: "failure"
00000000001fa844	mov	x0, x20
00000000001fa848	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001fa84c	ldr	x8, [x19]
00000000001fa850	cbz	x8, 0x1fa934
00000000001fa854	ldrb	w8, [x19, #0x5f]
00000000001fa858	ldr	x9, [x19, #0x50]
00000000001fa85c	mov	x10, x8
00000000001fa860	b	0x1fa958
00000000001fa864	ldr	x0, [x22]
00000000001fa868	bl	0x575e84 ; symbol stub for: _memcmp
00000000001fa86c	cbnz	w0, 0x1fa934
00000000001fa870	stp	xzr, xzr, [sp, #0x58]
00000000001fa874	str	xzr, [sp, #0x68]
00000000001fa878	stp	xzr, xzr, [sp, #0x40]
00000000001fa87c	str	xzr, [sp, #0x50]
00000000001fa880	stp	xzr, x25, [sp]
00000000001fa884	add	x2, sp, #0x58
00000000001fa888	add	x3, sp, #0x40
00000000001fa88c	add	x4, sp, #0x70
00000000001fa890	mov	x0, x23
00000000001fa894	mov	x1, x21
00000000001fa898	mov	w5, #0x1
00000000001fa89c	mov	w6, #0x0
00000000001fa8a0	mov	w7, #0xb
00000000001fa8a4	bl	0x5737b4 ; symbol stub for: __ZN12NameToStruct29NameToMoleculeCorrectingTyposERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIS6_NS4_IS6_EEEERS6_R17csFeatureThrottlebbiPNS0_13basic_ostreamIcS3_EEPb
00000000001fa8a8	mov	x1, x0
00000000001fa8ac	add	x23, sp, #0x30
00000000001fa8b0	add	x0, sp, #0x30
00000000001fa8b4	bl	__ZN5boost10shared_ptrI10ccMoleculeEC2IS1_EEPT_
00000000001fa8b8	add	x8, sp, #0x18
00000000001fa8bc	add	x0, x8, #0x8
00000000001fa8c0	add	x23, x23, #0x8
00000000001fa8c4	ldp	x8, x9, [sp, #0x30]
00000000001fa8c8	stp	xzr, xzr, [sp, #0x30]
00000000001fa8cc	ldp	x10, x11, [x19]
00000000001fa8d0	stp	x8, x9, [x19]
00000000001fa8d4	stp	x10, x11, [sp, #0x18]
00000000001fa8d8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa8dc	mov	x0, x23
00000000001fa8e0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa8e4	ldr	x8, [x19]
00000000001fa8e8	cbz	x8, 0x1fa90c
00000000001fa8ec	ldp	x1, x8, [sp, #0x58]
00000000001fa8f0	cmp	x1, x8
00000000001fa8f4	b.eq	0x1fa90c
00000000001fa8f8	mov	x0, x22
00000000001fa8fc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001fa900	add	x1, sp, #0x40
00000000001fa904	mov	x0, x20
00000000001fa908	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001fa90c	ldrsb	w8, [sp, #0x57]
00000000001fa910	tbz	w8, #0x1f, 0x1fa91c
00000000001fa914	ldr	x0, [sp, #0x40]
00000000001fa918	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa91c	add	x8, sp, #0x58
00000000001fa920	str	x8, [sp, #0x40]
00000000001fa924	add	x0, sp, #0x40
00000000001fa928	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000001fa92c	ldr	x8, [x19]
00000000001fa930	cbnz	x8, 0x1fa678
00000000001fa934	ldrb	w8, [x19, #0x5f]
00000000001fa938	sxtb	w10, w8
00000000001fa93c	ldr	x9, [x19, #0x50]
00000000001fa940	cmp	w10, #0x0
00000000001fa944	csel	x11, x9, x8, lt
00000000001fa948	ldrb	w12, [x19, #0x10]
00000000001fa94c	cmp	x11, #0x0
; ... (truncated 97 instructions)
```

### `NameToStructureServiceLocal::PasteFromDictionary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, bool) const`

- **符号原名**：`__ZNK27NameToStructureServiceLocal19PasteFromDictionaryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：193 行

```asm
00000000001fa12c	sub	sp, sp, #0x110
00000000001fa130	stp	x26, x25, [sp, #0xc0]
00000000001fa134	stp	x24, x23, [sp, #0xd0]
00000000001fa138	stp	x22, x21, [sp, #0xe0]
00000000001fa13c	stp	x20, x19, [sp, #0xf0]
00000000001fa140	stp	x29, x30, [sp, #0x100]
00000000001fa144	add	x29, sp, #0x100
00000000001fa148	mov	x21, x3
00000000001fa14c	mov	x19, x2
00000000001fa150	mov	x20, x1
00000000001fa154	mov	x22, x0
00000000001fa158	stp	xzr, xzr, [x29, #-0x58]
00000000001fa15c	stur	xzr, [x29, #-0x48]
00000000001fa160	sub	x8, x29, #0x70
00000000001fa164	sub	x1, x29, #0x58
00000000001fa168	mov	x0, x20
00000000001fa16c	bl	__Z33NamedStructure_GetStructureSmilesRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERS5_
00000000001fa170	ldurb	w8, [x29, #-0x59]
00000000001fa174	sxtb	w9, w8
00000000001fa178	ldur	x10, [x29, #-0x68]
00000000001fa17c	cmp	w9, #0x0
00000000001fa180	csel	x8, x10, x8, lt
00000000001fa184	cbz	x8, 0x1fa370
00000000001fa188	ldurb	w8, [x29, #-0x41]
00000000001fa18c	sxtb	w9, w8
00000000001fa190	ldur	x10, [x29, #-0x50]
00000000001fa194	cmp	w9, #0x0
00000000001fa198	csel	x8, x10, x8, lt
00000000001fa19c	cbz	x8, 0x1fa2e4
00000000001fa1a0	add	x8, sp, #0x30
00000000001fa1a4	sub	x1, x29, #0x58
00000000001fa1a8	mov	x0, x22
00000000001fa1ac	bl	__ZNK27NameToStructureServiceLocal18ParseStructureNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001fa1b0	ldr	x22, [sp, #0x30]
00000000001fa1b4	cbz	x22, 0x1fa334
00000000001fa1b8	ldr	x8, [x22]
00000000001fa1bc	ldr	x8, [x8, #0x130]
00000000001fa1c0	mov	x0, x22
00000000001fa1c4	blr	x8
00000000001fa1c8	cmp	w0, #0x1
00000000001fa1cc	b.lt	0x1fa21c
00000000001fa1d0	mov	w24, #0x0
00000000001fa1d4	mov	w23, #0x0
00000000001fa1d8	ldr	x8, [x22]
00000000001fa1dc	ldr	x8, [x8, #0x190]
00000000001fa1e0	mov	x0, x22
00000000001fa1e4	mov	x1, x23
00000000001fa1e8	blr	x8
00000000001fa1ec	ldr	w25, [x0, #0x30]
00000000001fa1f0	ldr	x8, [x22]
00000000001fa1f4	ldr	x8, [x8, #0x130]
00000000001fa1f8	mov	x0, x22
00000000001fa1fc	blr	x8
00000000001fa200	add	w24, w25, w24
00000000001fa204	add	w23, w23, #0x1
00000000001fa208	cmp	w23, w0
00000000001fa20c	b.lt	0x1fa1d8
00000000001fa210	cbz	w24, 0x1fa21c
00000000001fa214	mov	x0, x22
00000000001fa218	bl	0x573244 ; symbol stub for: __Z12ccNeutralizeR20ccMoleculeOrReaction
00000000001fa21c	ldr	x8, [x22]
00000000001fa220	ldr	x9, [x8, #0xf8]
00000000001fa224	add	x8, sp, #0x18
00000000001fa228	mov	x0, x22
00000000001fa22c	mov	w1, #0x0
00000000001fa230	mov	x2, #0x0
00000000001fa234	blr	x9
00000000001fa238	ldrb	w9, [sp, #0x2f]
00000000001fa23c	sxtb	w8, w9
00000000001fa240	ldr	x10, [sp, #0x20]
00000000001fa244	cmp	w8, #0x0
00000000001fa248	csel	x9, x10, x9, lt
00000000001fa24c	cbz	x9, 0x1fa29c
00000000001fa250	adrp	x0, 1052 ; 0x616000
00000000001fa254	add	x0, x0, #0x9d1 ; literal pool for: "."
00000000001fa258	mov	x22, sp
00000000001fa25c	mov	x8, sp
00000000001fa260	add	x1, sp, #0x18
00000000001fa264	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000001fa268	ldrb	w8, [sp, #0x17]
00000000001fa26c	sxtb	w9, w8
00000000001fa270	ldp	x10, x11, [sp]
00000000001fa274	cmp	w9, #0x0
00000000001fa278	csel	x1, x10, x22, lt
00000000001fa27c	csel	x2, x11, x8, lt
00000000001fa280	sub	x0, x29, #0x70
00000000001fa284	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001fa288	ldrsb	w8, [sp, #0x17]
00000000001fa28c	tbz	w8, #0x1f, 0x1fa298
00000000001fa290	ldr	x0, [sp]
00000000001fa294	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa298	ldrb	w8, [sp, #0x2f]
00000000001fa29c	tbz	w8, #0x7, 0x1fa2a8
00000000001fa2a0	ldr	x0, [sp, #0x18]
00000000001fa2a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa2a8	ldrsb	w8, [sp, #0x8f]
00000000001fa2ac	tbz	w8, #0x1f, 0x1fa2b8
00000000001fa2b0	ldr	x0, [sp, #0x78]
00000000001fa2b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa2b8	ldrsb	w8, [sp, #0x77]
00000000001fa2bc	tbz	w8, #0x1f, 0x1fa2c8
00000000001fa2c0	ldr	x0, [sp, #0x60]
00000000001fa2c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa2c8	ldrsb	w8, [sp, #0x5f]
00000000001fa2cc	tbz	w8, #0x1f, 0x1fa2d8
00000000001fa2d0	ldr	x0, [sp, #0x48]
00000000001fa2d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa2d8	add	x8, sp, #0x30
00000000001fa2dc	add	x0, x8, #0x8
00000000001fa2e0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa2e4	sub	x1, x29, #0x70
00000000001fa2e8	mov	x0, x19
00000000001fa2ec	mov	w2, #0x497e
00000000001fa2f0	movk	w2, #0x534d, lsl #16
00000000001fa2f4	mov	w3, #0x1
00000000001fa2f8	mov	w4, #0x0
00000000001fa2fc	mov	x5, #0x0
00000000001fa300	mov	w6, #0x1
00000000001fa304	bl	__Z9PasteFromP4PageRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14FinderFileTypeb15PastePreferencePSA_b
00000000001fa308	cbnz	w0, 0x1fa370
00000000001fa30c	cbz	w21, 0x1fa324
00000000001fa310	add	x0, x19, #0x2b8
00000000001fa314	mov	x1, x20
00000000001fa318	bl	__ZN22NameToStructureService22UpdateNameForStructureERK11CdSelectionRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000001fa31c	ldr	x0, [x19, #0x8]
00000000001fa320	bl	__ZN12DocumentBase15LassoNewObjectsEv
00000000001fa324	add	x0, x19, #0x2b8
00000000001fa328	bl	__ZN17CDIUPACAtomNumber34PossiblyAddIUPACAtomNumberPropertyERK11CdSelection
00000000001fa32c	mov	w19, #0x1
00000000001fa330	b	0x1fa374
00000000001fa334	ldrsb	w8, [sp, #0x8f]
00000000001fa338	tbz	w8, #0x1f, 0x1fa344
00000000001fa33c	ldr	x0, [sp, #0x78]
00000000001fa340	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa344	ldrsb	w8, [sp, #0x77]
00000000001fa348	tbz	w8, #0x1f, 0x1fa354
00000000001fa34c	ldr	x0, [sp, #0x60]
00000000001fa350	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa354	ldrsb	w8, [sp, #0x5f]
00000000001fa358	tbz	w8, #0x1f, 0x1fa364
00000000001fa35c	ldr	x0, [sp, #0x48]
00000000001fa360	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa364	add	x8, sp, #0x30
00000000001fa368	add	x0, x8, #0x8
00000000001fa36c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa370	mov	w19, #0x0
00000000001fa374	ldursb	w8, [x29, #-0x59]
00000000001fa378	tbz	w8, #0x1f, 0x1fa384
00000000001fa37c	ldur	x0, [x29, #-0x70]
00000000001fa380	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa384	ldursb	w8, [x29, #-0x41]
00000000001fa388	tbz	w8, #0x1f, 0x1fa394
00000000001fa38c	ldur	x0, [x29, #-0x58]
00000000001fa390	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa394	mov	x0, x19
00000000001fa398	ldp	x29, x30, [sp, #0x100]
00000000001fa39c	ldp	x20, x19, [sp, #0xf0]
00000000001fa3a0	ldp	x22, x21, [sp, #0xe0]
00000000001fa3a4	ldp	x24, x23, [sp, #0xd0]
00000000001fa3a8	ldp	x26, x25, [sp, #0xc0]
00000000001fa3ac	add	sp, sp, #0x110
00000000001fa3b0	ret
00000000001fa3b4	mov	x19, x0
00000000001fa3b8	ldrsb	w8, [sp, #0x17]
00000000001fa3bc	tbz	w8, #0x1f, 0x1fa3d0
00000000001fa3c0	ldr	x0, [sp]
00000000001fa3c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa3c8	b	0x1fa3d0
00000000001fa3cc	mov	x19, x0
00000000001fa3d0	ldrsb	w8, [sp, #0x2f]
00000000001fa3d4	tbz	w8, #0x1f, 0x1fa400
00000000001fa3d8	ldr	x0, [sp, #0x18]
00000000001fa3dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa3e0	b	0x1fa400
00000000001fa3e4	b	0x1fa3ec
00000000001fa3e8	b	0x1fa3fc
00000000001fa3ec	mov	x19, x0
00000000001fa3f0	b	0x1fa408
00000000001fa3f4	mov	x19, x0
00000000001fa3f8	b	0x1fa418
00000000001fa3fc	mov	x19, x0
00000000001fa400	add	x0, sp, #0x30
00000000001fa404	bl	__ZN27NameToStructureServiceLocal18NameToStructResultD1Ev
00000000001fa408	ldursb	w8, [x29, #-0x59]
00000000001fa40c	tbz	w8, #0x1f, 0x1fa418
00000000001fa410	ldur	x0, [x29, #-0x70]
00000000001fa414	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa418	ldursb	w8, [x29, #-0x41]
00000000001fa41c	tbz	w8, #0x1f, 0x1fa428
00000000001fa420	ldur	x0, [x29, #-0x58]
00000000001fa424	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa428	mov	x0, x19
00000000001fa42c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NameToStructureServiceLocal::Initialise() const`

- **符号原名**：`__ZNK27NameToStructureServiceLocal10InitialiseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000001fab2c	sub	sp, sp, #0xf0
00000000001fab30	stp	x20, x19, [sp, #0xd0]
00000000001fab34	stp	x29, x30, [sp, #0xe0]
00000000001fab38	add	x29, sp, #0xe0
00000000001fab3c	mov	x19, x0
00000000001fab40	add	x0, sp, #0x18
00000000001fab44	bl	__ZN6CwFileC1Ev
00000000001fab48	adrp	x1, 1066 ; 0x624000
00000000001fab4c	add	x1, x1, #0x3e9 ; literal pool for: "NameToStructure.dat"
00000000001fab50	mov	x0, sp
00000000001fab54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fab58	mov	x0, sp
00000000001fab5c	add	x1, sp, #0x18
00000000001fab60	mov	w2, #0x0
00000000001fab64	mov	w3, #0x0
00000000001fab68	bl	__Z22InitChemDrawFolderFileRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CwFileb14FinderFileType
00000000001fab6c	mov	x20, x0
00000000001fab70	ldrsb	w8, [sp, #0x17]
00000000001fab74	tbnz	w8, #0x1f, 0x1fab84
00000000001fab78	cbz	w20, 0x1fab90
00000000001fab7c	mov	w19, #0x0
00000000001fab80	b	0x1fabcc
00000000001fab84	ldr	x0, [sp]
00000000001fab88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fab8c	cbnz	w20, 0x1fab7c
00000000001fab90	mov	x20, sp
00000000001fab94	mov	x8, sp
00000000001fab98	add	x0, sp, #0x18
00000000001fab9c	bl	__ZNK13FileInterface25GetFullPathNameForExternCEv
00000000001faba0	add	x0, x19, #0x10
00000000001faba4	ldrsb	w8, [sp, #0x17]
00000000001faba8	ldr	x9, [sp]
00000000001fabac	cmp	w8, #0x0
00000000001fabb0	csel	x1, x9, x20, lt
00000000001fabb4	bl	0x5737a8 ; symbol stub for: __ZN12NameToStruct25LoadLexiconFromBinaryFileEPKc
00000000001fabb8	mov	x19, x0
00000000001fabbc	ldrsb	w8, [sp, #0x17]
00000000001fabc0	tbz	w8, #0x1f, 0x1fabcc
00000000001fabc4	ldr	x0, [sp]
00000000001fabc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fabcc	adrp	x8, 1177 ; 0x693000
00000000001fabd0	add	x8, x8, #0x88
00000000001fabd4	add	x8, x8, #0x10
00000000001fabd8	str	x8, [sp, #0x18]
00000000001fabdc	add	x8, sp, #0x18
00000000001fabe0	add	x0, x8, #0x48
00000000001fabe4	bl	__ZN16MacFileReferenceD1Ev
00000000001fabe8	add	x0, sp, #0x18
00000000001fabec	bl	__ZN13FileInterfaceD2Ev
00000000001fabf0	mov	x0, x19
00000000001fabf4	ldp	x29, x30, [sp, #0xe0]
00000000001fabf8	ldp	x20, x19, [sp, #0xd0]
00000000001fabfc	add	sp, sp, #0xf0
00000000001fac00	ret
00000000001fac04	b	0x1fac0c
00000000001fac08	b	0x1fac24
00000000001fac0c	mov	x19, x0
00000000001fac10	ldrsb	w8, [sp, #0x17]
00000000001fac14	tbz	w8, #0x1f, 0x1fac28
00000000001fac18	ldr	x0, [sp]
00000000001fac1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fac20	b	0x1fac28
00000000001fac24	mov	x19, x0
00000000001fac28	adrp	x8, 1177 ; 0x693000
00000000001fac2c	add	x8, x8, #0x88
00000000001fac30	add	x8, x8, #0x10
00000000001fac34	str	x8, [sp, #0x18]
00000000001fac38	add	x8, sp, #0x18
00000000001fac3c	add	x0, x8, #0x48
00000000001fac40	bl	__ZN16MacFileReferenceD1Ev
00000000001fac44	add	x0, sp, #0x18
00000000001fac48	bl	__ZN13FileInterfaceD2Ev
00000000001fac4c	mov	x0, x19
00000000001fac50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NameToStructureServiceLocal::PasteFromParser(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, bool) const`

- **符号原名**：`__ZNK27NameToStructureServiceLocal15PasteFromParserERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000001fa430	sub	sp, sp, #0x90
00000000001fa434	stp	x22, x21, [sp, #0x60]
00000000001fa438	stp	x20, x19, [sp, #0x70]
00000000001fa43c	stp	x29, x30, [sp, #0x80]
00000000001fa440	add	x29, sp, #0x80
00000000001fa444	mov	x20, x3
00000000001fa448	mov	x19, x2
00000000001fa44c	mov	x8, sp
00000000001fa450	bl	__ZNK27NameToStructureServiceLocal18ParseStructureNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001fa454	ldr	x21, [sp]
00000000001fa458	cbz	x21, 0x1fa480
00000000001fa45c	tbnz	w20, #0x0, 0x1fa474
00000000001fa460	mov	x8, sp
00000000001fa464	add	x0, x8, #0x30
00000000001fa468	adrp	x1, 1050 ; 0x614000
00000000001fa46c	add	x1, x1, #0xcff ; literal pool for: ""
00000000001fa470	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001fa474	mov	x1, sp
00000000001fa478	mov	x2, x19
00000000001fa47c	bl	__ZNK27NameToStructureServiceLocal23PasteParsedNameIntoPageERKNS_18NameToStructResultER4Page
00000000001fa480	ldrsb	w8, [sp, #0x5f]
00000000001fa484	tbz	w8, #0x1f, 0x1fa490
00000000001fa488	ldr	x0, [sp, #0x48]
00000000001fa48c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa490	ldrsb	w8, [sp, #0x47]
00000000001fa494	tbz	w8, #0x1f, 0x1fa4a0
00000000001fa498	ldr	x0, [sp, #0x30]
00000000001fa49c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa4a0	ldrsb	w8, [sp, #0x2f]
00000000001fa4a4	tbz	w8, #0x1f, 0x1fa4b0
00000000001fa4a8	ldr	x0, [sp, #0x18]
00000000001fa4ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa4b0	cmp	x21, #0x0
00000000001fa4b4	cset	w19, ne
00000000001fa4b8	mov	x8, sp
00000000001fa4bc	add	x0, x8, #0x8
00000000001fa4c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa4c4	mov	x0, x19
00000000001fa4c8	ldp	x29, x30, [sp, #0x80]
00000000001fa4cc	ldp	x20, x19, [sp, #0x70]
00000000001fa4d0	ldp	x22, x21, [sp, #0x60]
00000000001fa4d4	add	sp, sp, #0x90
00000000001fa4d8	ret
00000000001fa4dc	mov	x19, x0
00000000001fa4e0	mov	x0, sp
00000000001fa4e4	bl	__ZN27NameToStructureServiceLocal18NameToStructResultD1Ev
00000000001fa4e8	mov	x0, x19
00000000001fa4ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NameToStructureServiceLocal::PasteIntoPage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, bool) const`

- **符号原名**：`__ZNK27NameToStructureServiceLocal13PasteIntoPageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000001fa070	stp	x22, x21, [sp, #-0x30]!
00000000001fa074	stp	x20, x19, [sp, #0x10]
00000000001fa078	stp	x29, x30, [sp, #0x20]
00000000001fa07c	add	x29, sp, #0x20
00000000001fa080	mov	x19, x3
00000000001fa084	mov	x20, x2
00000000001fa088	mov	x21, x1
00000000001fa08c	mov	x22, x0
00000000001fa090	ldr	x8, [x0]
00000000001fa094	ldr	x8, [x8, #0x18]
00000000001fa098	blr	x8
00000000001fa09c	cbz	w0, 0x1fa0f0
00000000001fa0a0	mov	x0, x22
00000000001fa0a4	mov	x1, x21
00000000001fa0a8	mov	x2, x20
00000000001fa0ac	mov	x3, x19
00000000001fa0b0	bl	__ZNK27NameToStructureServiceLocal19PasteFromDictionaryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Pageb
00000000001fa0b4	tbnz	w0, #0x0, 0x1fa0f0
00000000001fa0b8	mov	x0, x22
00000000001fa0bc	mov	x1, x21
00000000001fa0c0	mov	x2, x20
00000000001fa0c4	mov	x3, x19
00000000001fa0c8	bl	__ZNK27NameToStructureServiceLocal15PasteFromParserERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Pageb
00000000001fa0cc	tbnz	w0, #0x0, 0x1fa0f0
00000000001fa0d0	ldr	x8, [x22]
00000000001fa0d4	ldr	x8, [x8, #0x38]
00000000001fa0d8	mov	x0, x22
00000000001fa0dc	mov	x1, x21
00000000001fa0e0	mov	x2, x20
00000000001fa0e4	mov	x3, x19
00000000001fa0e8	blr	x8
00000000001fa0ec	tbz	w0, #0x0, 0x1fa100
00000000001fa0f0	ldp	x29, x30, [sp, #0x20]
00000000001fa0f4	ldp	x20, x19, [sp, #0x10]
00000000001fa0f8	ldp	x22, x21, [sp], #0x30
00000000001fa0fc	ret
00000000001fa100	mov	w0, #0x8
00000000001fa104	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001fa108	adrp	x8, 1177 ; 0x693000
00000000001fa10c	add	x8, x8, #0x218
00000000001fa110	add	x8, x8, #0x10
00000000001fa114	str	x8, [x0]
00000000001fa118	adrp	x1, 1154 ; 0x67c000
00000000001fa11c	add	x1, x1, #0x3b8
00000000001fa120	adrp	x2, 0 ; 0x1fa000
00000000001fa124	add	x2, x2, #0x4f0
00000000001fa128	bl	0x575a58 ; symbol stub for: ___cxa_throw
```

### `NameToStructureServiceLocal::NameToStructureServiceLocal()`

- **符号原名**：`__ZN27NameToStructureServiceLocalC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000001f9fcc	stp	x22, x21, [sp, #-0x30]!
00000000001f9fd0	stp	x20, x19, [sp, #0x10]
00000000001f9fd4	stp	x29, x30, [sp, #0x20]
00000000001f9fd8	add	x29, sp, #0x20
00000000001f9fdc	mov	x19, x0
00000000001f9fe0	bl	__ZN22NameToStructureServiceC2Ev
00000000001f9fe4	adrp	x8, 1178 ; 0x693000
00000000001f9fe8	add	x8, x8, #0x1c0
00000000001f9fec	mov	x20, x0
00000000001f9ff0	str	x8, [x20], #0x10
00000000001f9ff4	mov	x0, x20
00000000001f9ff8	bl	0x5737c0 ; symbol stub for: __ZN12NameToStructC1Ev
00000000001f9ffc	add	x22, x19, #0x40
00000000001fa000	mov	x0, x22
00000000001fa004	bl	__ZN6CwFileC1Ev
00000000001fa008	bl	__Z24NamedStructure_LoadFilesv
00000000001fa00c	mov	x0, x19
00000000001fa010	ldp	x29, x30, [sp, #0x20]
00000000001fa014	ldp	x20, x19, [sp, #0x10]
00000000001fa018	ldp	x22, x21, [sp], #0x30
00000000001fa01c	ret
00000000001fa020	mov	x21, x0
00000000001fa024	adrp	x8, 1177 ; 0x693000
00000000001fa028	add	x8, x8, #0x88
00000000001fa02c	add	x8, x8, #0x10
00000000001fa030	str	x8, [x19, #0x40]
00000000001fa034	add	x0, x19, #0x88
00000000001fa038	bl	__ZN16MacFileReferenceD1Ev
00000000001fa03c	mov	x0, x22
00000000001fa040	bl	__ZN13FileInterfaceD2Ev
00000000001fa044	b	0x1fa04c
00000000001fa048	mov	x21, x0
00000000001fa04c	mov	x0, x20
00000000001fa050	bl	0x5737cc ; symbol stub for: __ZN12NameToStructD1Ev
00000000001fa054	b	0x1fa05c
00000000001fa058	mov	x21, x0
00000000001fa05c	mov	x0, x19
00000000001fa060	bl	__ZN22NameToStructureServiceD2Ev
00000000001fa064	mov	x0, x21
00000000001fa068	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NameToStructureServiceLocal::CanParseStructureName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK27NameToStructureServiceLocal21CanParseStructureNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000001fa4f4	sub	sp, sp, #0x80
00000000001fa4f8	stp	x20, x19, [sp, #0x60]
00000000001fa4fc	stp	x29, x30, [sp, #0x70]
00000000001fa500	add	x29, sp, #0x70
00000000001fa504	mov	x8, sp
00000000001fa508	bl	__ZNK27NameToStructureServiceLocal18ParseStructureNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001fa50c	ldr	x19, [sp]
00000000001fa510	ldrsb	w8, [sp, #0x5f]
00000000001fa514	tbz	w8, #0x1f, 0x1fa520
00000000001fa518	ldr	x0, [sp, #0x48]
00000000001fa51c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa520	ldrsb	w8, [sp, #0x47]
00000000001fa524	tbz	w8, #0x1f, 0x1fa530
00000000001fa528	ldr	x0, [sp, #0x30]
00000000001fa52c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa530	ldrsb	w8, [sp, #0x2f]
00000000001fa534	tbz	w8, #0x1f, 0x1fa540
00000000001fa538	ldr	x0, [sp, #0x18]
00000000001fa53c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fa540	cmp	x19, #0x0
00000000001fa544	cset	w19, ne
00000000001fa548	mov	x8, sp
00000000001fa54c	add	x0, x8, #0x8
00000000001fa550	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fa554	mov	x0, x19
00000000001fa558	ldp	x29, x30, [sp, #0x70]
00000000001fa55c	ldp	x20, x19, [sp, #0x60]
00000000001fa560	add	sp, sp, #0x80
00000000001fa564	ret
```

### `NameToStructureServiceLocal::NameToStructResult::~NameToStructResult()`

- **符号原名**：`__ZN27NameToStructureServiceLocal18NameToStructResultD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001faad4	stp	x20, x19, [sp, #-0x20]!
00000000001faad8	stp	x29, x30, [sp, #0x10]
00000000001faadc	add	x29, sp, #0x10
00000000001faae0	mov	x19, x0
00000000001faae4	ldrsb	w8, [x0, #0x5f]
00000000001faae8	tbz	w8, #0x1f, 0x1faaf4
00000000001faaec	ldr	x0, [x19, #0x48]
00000000001faaf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001faaf4	ldrsb	w8, [x19, #0x47]
00000000001faaf8	tbz	w8, #0x1f, 0x1fab04
00000000001faafc	ldr	x0, [x19, #0x30]
00000000001fab00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fab04	ldrsb	w8, [x19, #0x2f]
00000000001fab08	tbz	w8, #0x1f, 0x1fab14
00000000001fab0c	ldr	x0, [x19, #0x18]
00000000001fab10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fab14	add	x0, x19, #0x8
00000000001fab18	bl	__ZN5boost6detail12shared_countD2Ev
00000000001fab1c	mov	x0, x19
00000000001fab20	ldp	x29, x30, [sp, #0x10]
00000000001fab24	ldp	x20, x19, [sp], #0x20
00000000001fab28	ret
```

### `NameToStructureServiceLocal::~NameToStructureServiceLocal()`

- **符号原名**：`__ZN27NameToStructureServiceLocalD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001fb520	stp	x20, x19, [sp, #-0x20]!
00000000001fb524	stp	x29, x30, [sp, #0x10]
00000000001fb528	add	x29, sp, #0x10
00000000001fb52c	mov	x19, x0
00000000001fb530	adrp	x8, 1176 ; 0x693000
00000000001fb534	add	x8, x8, #0x1c0
00000000001fb538	str	x8, [x0], #0x88
00000000001fb53c	adrp	x8, 1176 ; 0x693000
00000000001fb540	add	x8, x8, #0x88
00000000001fb544	add	x8, x8, #0x10
00000000001fb548	mov	x20, x19
00000000001fb54c	str	x8, [x20, #0x40]!
00000000001fb550	bl	__ZN16MacFileReferenceD1Ev
00000000001fb554	mov	x0, x20
00000000001fb558	bl	__ZN13FileInterfaceD2Ev
00000000001fb55c	add	x0, x19, #0x10
00000000001fb560	bl	0x5737cc ; symbol stub for: __ZN12NameToStructD1Ev
00000000001fb564	mov	x0, x19
00000000001fb568	bl	__ZN22NameToStructureServiceD2Ev
00000000001fb56c	ldp	x29, x30, [sp, #0x10]
00000000001fb570	ldp	x20, x19, [sp], #0x20
00000000001fb574	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `NameToStructureServiceLocal::~NameToStructureServiceLocal()`

- **符号原名**：`__ZN27NameToStructureServiceLocalD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001fb4cc	stp	x20, x19, [sp, #-0x20]!
00000000001fb4d0	stp	x29, x30, [sp, #0x10]
00000000001fb4d4	add	x29, sp, #0x10
00000000001fb4d8	mov	x19, x0
00000000001fb4dc	adrp	x8, 1176 ; 0x693000
00000000001fb4e0	add	x8, x8, #0x1c0
00000000001fb4e4	str	x8, [x0], #0x88
00000000001fb4e8	adrp	x8, 1176 ; 0x693000
00000000001fb4ec	add	x8, x8, #0x88
00000000001fb4f0	add	x8, x8, #0x10
00000000001fb4f4	mov	x20, x19
00000000001fb4f8	str	x8, [x20, #0x40]!
00000000001fb4fc	bl	__ZN16MacFileReferenceD1Ev
00000000001fb500	mov	x0, x20
00000000001fb504	bl	__ZN13FileInterfaceD2Ev
00000000001fb508	add	x0, x19, #0x10
00000000001fb50c	bl	0x5737cc ; symbol stub for: __ZN12NameToStructD1Ev
00000000001fb510	mov	x0, x19
00000000001fb514	ldp	x29, x30, [sp, #0x10]
00000000001fb518	ldp	x20, x19, [sp], #0x20
00000000001fb51c	b	__ZN22NameToStructureServiceD2Ev
```


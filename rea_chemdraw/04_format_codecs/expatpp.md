# 类反汇编规范：`expatpp`

- **所属子系统**：`04_format_codecs`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：120

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `expatpp::CheckFinalStatus(XML_Status)` | 1 | Trivial/Inline |
| `expatpp::expatpp(bool)` | 20 | Medium |
| `expatpp::expatpp(bool)` | 20 | Medium |
| `expatpp::SetupHandlers()` | 81 | Complex |
| `expatpp::startElementCallback(void*, char const*, char const**)` | 3 | Trivial/Inline |
| `expatpp::endElementCallback(void*, char const*)` | 3 | Trivial/Inline |
| `expatpp::charDataCallback(void*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::processingInstructionCallback(void*, char const*, char const*)` | 3 | Trivial/Inline |
| `expatpp::defaultHandlerCallback(void*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::unParsedEntityDeclCallback(void*, char const*, char const*, char const*, char const*, char const*)` | 3 | Trivial/Inline |
| `expatpp::notationDeclCallback(void*, char const*, char const*, char const*, char const*)` | 3 | Trivial/Inline |
| `expatpp::notStandaloneHandlerCallback(void*)` | 3 | Trivial/Inline |
| `expatpp::startNamespaceCallback(void*, char const*, char const*)` | 3 | Trivial/Inline |
| `expatpp::endNamespaceCallback(void*, char const*)` | 3 | Trivial/Inline |
| `expatpp::attlistDeclCallback(void*, char const*, char const*, char const*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::startCdataSectionCallback(void*)` | 3 | Trivial/Inline |
| `expatpp::endCdataSectionCallback(void*)` | 3 | Trivial/Inline |
| `expatpp::commentCallback(void*, char const*)` | 3 | Trivial/Inline |
| `expatpp::startDoctypeDeclCallback(void*, char const*, char const*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::endDoctypeDeclCallback(void*)` | 3 | Trivial/Inline |
| `expatpp::elementDeclCallback(void*, char const*, XML_cp*)` | 3 | Trivial/Inline |
| `expatpp::entityDeclCallback(void*, char const*, int, char const*, int, char const*, char const*, char const*, char const*)` | 5 | Medium |
| `expatpp::skippedEntityCallback(void*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::xmlDeclCallback(void*, char const*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::~expatpp()` | 16 | Medium |
| `expatpp::~expatpp()` | 1 | Trivial/Inline |
| `expatpp::~expatpp()` | 5 | Medium |
| `expatpp::ReleaseParser()` | 10 | Medium |
| `expatpp::ResetParser()` | 17 | Medium |
| `expatpp::parseFile(__sFILE*)` | 61 | Complex |
| `expatpp::XML_Parse(char const*, unsigned long, int)` | 22 | Medium |
| `expatpp::XML_GetErrorCode()` | 2 | Trivial/Inline |
| `expatpp::XML_GetCurrentLineNumber()` | 2 | Trivial/Inline |
| `expatpp::XML_GetCurrentColumnNumber()` | 2 | Trivial/Inline |
| `expatpp::parseString(char const*)` | 27 | Medium |
| `expatpp::startElement(char const*, char const**)` | 1 | Trivial/Inline |
| `expatpp::endElement(char const*)` | 1 | Trivial/Inline |
| `expatpp::startNamespace(char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::endNamespace(char const*)` | 1 | Trivial/Inline |
| `expatpp::charData(char const*, int)` | 1 | Trivial/Inline |
| `expatpp::processingInstruction(char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::defaultHandler(char const*, int)` | 1 | Trivial/Inline |
| `expatpp::notStandaloneHandler()` | 2 | Trivial/Inline |
| `expatpp::unparsedEntityDecl(char const*, char const*, char const*, char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::notationDecl(char const*, char const*, char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::skipWhiteSpace(char const*)` | 14 | Medium |
| `expatpp::getAttribute(char const*, char const**)` | 24 | Medium |
| `expatpp::getIntegerAttribute(char const*, char const**, int&)` | 23 | Medium |
| `expatpp::getDoubleAttribute(char const*, char const**, double&)` | 24 | Medium |
| `expatpp::emptyCharData(char const*, int)` | 43 | Complex |
| `expatpp::attlistDecl(char const*, char const*, char const*, char const*, int)` | 1 | Trivial/Inline |
| `expatpp::comment(char const*)` | 1 | Trivial/Inline |
| `expatpp::elementDecl(char const*, XML_cp*)` | 1 | Trivial/Inline |
| `expatpp::endCdataSection()` | 1 | Trivial/Inline |
| `expatpp::endDoctypeDecl()` | 1 | Trivial/Inline |
| `expatpp::entityDecl(char const*, int, char const*, int, char const*, char const*, char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::skippedEntity(char const*, int)` | 1 | Trivial/Inline |
| `expatpp::startCdataSection()` | 1 | Trivial/Inline |
| `expatpp::startDoctypeDecl(char const*, char const*, char const*, int)` | 1 | Trivial/Inline |
| `expatpp::xmlDecl(char const*, char const*, int)` | 1 | Trivial/Inline |
| `expatpp::CheckFinalStatus(XML_Status)` | 1 | Trivial/Inline |
| `expatpp::expatpp(bool)` | 20 | Medium |
| `expatpp::expatpp(bool)` | 20 | Medium |
| `expatpp::SetupHandlers()` | 81 | Complex |
| `expatpp::startElementCallback(void*, char const*, char const**)` | 3 | Trivial/Inline |
| `expatpp::endElementCallback(void*, char const*)` | 3 | Trivial/Inline |
| `expatpp::charDataCallback(void*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::processingInstructionCallback(void*, char const*, char const*)` | 3 | Trivial/Inline |
| `expatpp::defaultHandlerCallback(void*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::unParsedEntityDeclCallback(void*, char const*, char const*, char const*, char const*, char const*)` | 3 | Trivial/Inline |
| `expatpp::notationDeclCallback(void*, char const*, char const*, char const*, char const*)` | 3 | Trivial/Inline |
| `expatpp::notStandaloneHandlerCallback(void*)` | 3 | Trivial/Inline |
| `expatpp::startNamespaceCallback(void*, char const*, char const*)` | 3 | Trivial/Inline |
| `expatpp::endNamespaceCallback(void*, char const*)` | 3 | Trivial/Inline |
| `expatpp::attlistDeclCallback(void*, char const*, char const*, char const*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::startCdataSectionCallback(void*)` | 3 | Trivial/Inline |
| `expatpp::endCdataSectionCallback(void*)` | 3 | Trivial/Inline |
| `expatpp::commentCallback(void*, char const*)` | 3 | Trivial/Inline |
| `expatpp::startDoctypeDeclCallback(void*, char const*, char const*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::endDoctypeDeclCallback(void*)` | 3 | Trivial/Inline |
| `expatpp::elementDeclCallback(void*, char const*, XML_cp*)` | 3 | Trivial/Inline |
| `expatpp::entityDeclCallback(void*, char const*, int, char const*, int, char const*, char const*, char const*, char const*)` | 5 | Medium |
| `expatpp::skippedEntityCallback(void*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::xmlDeclCallback(void*, char const*, char const*, int)` | 3 | Trivial/Inline |
| `expatpp::~expatpp()` | 16 | Medium |
| `expatpp::~expatpp()` | 1 | Trivial/Inline |
| `expatpp::~expatpp()` | 5 | Medium |
| `expatpp::ReleaseParser()` | 10 | Medium |
| `expatpp::ResetParser()` | 17 | Medium |
| `expatpp::parseFile(__sFILE*)` | 61 | Complex |
| `expatpp::XML_Parse(char const*, unsigned long, int)` | 22 | Medium |
| `expatpp::XML_GetErrorCode()` | 2 | Trivial/Inline |
| `expatpp::XML_GetCurrentLineNumber()` | 2 | Trivial/Inline |
| `expatpp::XML_GetCurrentColumnNumber()` | 2 | Trivial/Inline |
| `expatpp::parseString(char const*)` | 27 | Medium |
| `expatpp::startElement(char const*, char const**)` | 1 | Trivial/Inline |
| `expatpp::endElement(char const*)` | 1 | Trivial/Inline |
| `expatpp::startNamespace(char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::endNamespace(char const*)` | 1 | Trivial/Inline |
| `expatpp::charData(char const*, int)` | 1 | Trivial/Inline |
| `expatpp::processingInstruction(char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::defaultHandler(char const*, int)` | 1 | Trivial/Inline |
| `expatpp::notStandaloneHandler()` | 2 | Trivial/Inline |
| `expatpp::unparsedEntityDecl(char const*, char const*, char const*, char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::notationDecl(char const*, char const*, char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::skipWhiteSpace(char const*)` | 14 | Medium |
| `expatpp::getAttribute(char const*, char const**)` | 24 | Medium |
| `expatpp::getIntegerAttribute(char const*, char const**, int&)` | 23 | Medium |
| `expatpp::getDoubleAttribute(char const*, char const**, double&)` | 24 | Medium |
| `expatpp::emptyCharData(char const*, int)` | 43 | Complex |
| `expatpp::attlistDecl(char const*, char const*, char const*, char const*, int)` | 1 | Trivial/Inline |
| `expatpp::comment(char const*)` | 1 | Trivial/Inline |
| `expatpp::elementDecl(char const*, XML_cp*)` | 1 | Trivial/Inline |
| `expatpp::endCdataSection()` | 1 | Trivial/Inline |
| `expatpp::endDoctypeDecl()` | 1 | Trivial/Inline |
| `expatpp::entityDecl(char const*, int, char const*, int, char const*, char const*, char const*, char const*)` | 1 | Trivial/Inline |
| `expatpp::skippedEntity(char const*, int)` | 1 | Trivial/Inline |
| `expatpp::startCdataSection()` | 1 | Trivial/Inline |
| `expatpp::startDoctypeDecl(char const*, char const*, char const*, int)` | 1 | Trivial/Inline |
| `expatpp::xmlDecl(char const*, char const*, int)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `expatpp::SetupHandlers()`

- **符号原名**：`__ZN7expatpp13SetupHandlersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
000000000055f130	stp	x20, x19, [sp, #-0x20]!
000000000055f134	stp	x29, x30, [sp, #0x10]
000000000055f138	add	x29, sp, #0x10
000000000055f13c	mov	x19, x0
000000000055f140	ldr	x0, [x0, #0x8]
000000000055f144	mov	x1, x19
000000000055f148	bl	_XML_SetUserData
000000000055f14c	ldr	x0, [x19, #0x8]
000000000055f150	adrp	x1, 0 ; 0x55f000
000000000055f154	add	x1, x1, #0x274
000000000055f158	adrp	x2, 0 ; 0x55f000
000000000055f15c	add	x2, x2, #0x280
000000000055f160	bl	_XML_SetElementHandler
000000000055f164	ldr	x0, [x19, #0x8]
000000000055f168	adrp	x1, 0 ; 0x55f000
000000000055f16c	add	x1, x1, #0x28c
000000000055f170	bl	_XML_SetCharacterDataHandler
000000000055f174	ldr	x0, [x19, #0x8]
000000000055f178	adrp	x1, 0 ; 0x55f000
000000000055f17c	add	x1, x1, #0x298
000000000055f180	bl	_XML_SetProcessingInstructionHandler
000000000055f184	ldr	x0, [x19, #0x8]
000000000055f188	adrp	x1, 0 ; 0x55f000
000000000055f18c	add	x1, x1, #0x2a4
000000000055f190	bl	_XML_SetDefaultHandler
000000000055f194	ldr	x0, [x19, #0x8]
000000000055f198	adrp	x1, 0 ; 0x55f000
000000000055f19c	add	x1, x1, #0x2b0
000000000055f1a0	bl	_XML_SetUnparsedEntityDeclHandler
000000000055f1a4	ldr	x0, [x19, #0x8]
000000000055f1a8	adrp	x1, 0 ; 0x55f000
000000000055f1ac	add	x1, x1, #0x2bc
000000000055f1b0	bl	_XML_SetNotationDeclHandler
000000000055f1b4	ldr	x0, [x19, #0x8]
000000000055f1b8	adrp	x1, 0 ; 0x55f000
000000000055f1bc	add	x1, x1, #0x2c8
000000000055f1c0	bl	_XML_SetNotStandaloneHandler
000000000055f1c4	ldr	x0, [x19, #0x8]
000000000055f1c8	adrp	x1, 0 ; 0x55f000
000000000055f1cc	add	x1, x1, #0x2d4
000000000055f1d0	adrp	x2, 0 ; 0x55f000
000000000055f1d4	add	x2, x2, #0x2e0
000000000055f1d8	bl	_XML_SetNamespaceDeclHandler
000000000055f1dc	ldr	x0, [x19, #0x8]
000000000055f1e0	adrp	x1, 0 ; 0x55f000
000000000055f1e4	add	x1, x1, #0x2ec
000000000055f1e8	bl	_XML_SetAttlistDeclHandler
000000000055f1ec	ldr	x0, [x19, #0x8]
000000000055f1f0	adrp	x1, 0 ; 0x55f000
000000000055f1f4	add	x1, x1, #0x2f8
000000000055f1f8	adrp	x2, 0 ; 0x55f000
000000000055f1fc	add	x2, x2, #0x304
000000000055f200	bl	_XML_SetCdataSectionHandler
000000000055f204	ldr	x0, [x19, #0x8]
000000000055f208	adrp	x1, 0 ; 0x55f000
000000000055f20c	add	x1, x1, #0x310
000000000055f210	bl	_XML_SetCommentHandler
000000000055f214	ldr	x0, [x19, #0x8]
000000000055f218	adrp	x1, 0 ; 0x55f000
000000000055f21c	add	x1, x1, #0x31c
000000000055f220	adrp	x2, 0 ; 0x55f000
000000000055f224	add	x2, x2, #0x328
000000000055f228	bl	_XML_SetDoctypeDeclHandler
000000000055f22c	ldr	x0, [x19, #0x8]
000000000055f230	adrp	x1, 0 ; 0x55f000
000000000055f234	add	x1, x1, #0x334
000000000055f238	bl	_XML_SetElementDeclHandler
000000000055f23c	ldr	x0, [x19, #0x8]
000000000055f240	adrp	x1, 0 ; 0x55f000
000000000055f244	add	x1, x1, #0x340
000000000055f248	bl	_XML_SetEntityDeclHandler
000000000055f24c	ldr	x0, [x19, #0x8]
000000000055f250	adrp	x1, 0 ; 0x55f000
000000000055f254	add	x1, x1, #0x354
000000000055f258	bl	_XML_SetSkippedEntityHandler
000000000055f25c	ldr	x0, [x19, #0x8]
000000000055f260	adrp	x1, 0 ; 0x55f000
000000000055f264	add	x1, x1, #0x360
000000000055f268	ldp	x29, x30, [sp, #0x10]
000000000055f26c	ldp	x20, x19, [sp], #0x20
000000000055f270	b	_XML_SetXmlDeclHandler
```

### `expatpp::SetupHandlers()`

- **符号原名**：`__ZN7expatpp13SetupHandlersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
000000000086b1f0	stp	x20, x19, [sp, #-0x20]!
000000000086b1f4	stp	x29, x30, [sp, #0x10]
000000000086b1f8	add	x29, sp, #0x10
000000000086b1fc	mov	x19, x0
000000000086b200	ldr	x0, [x0, #0x8]
000000000086b204	mov	x1, x19
000000000086b208	bl	_XML_SetUserData
000000000086b20c	ldr	x0, [x19, #0x8]
000000000086b210	adrp	x1, 0 ; 0x86b000
000000000086b214	add	x1, x1, #0x334
000000000086b218	adrp	x2, 0 ; 0x86b000
000000000086b21c	add	x2, x2, #0x340
000000000086b220	bl	_XML_SetElementHandler
000000000086b224	ldr	x0, [x19, #0x8]
000000000086b228	adrp	x1, 0 ; 0x86b000
000000000086b22c	add	x1, x1, #0x34c
000000000086b230	bl	_XML_SetCharacterDataHandler
000000000086b234	ldr	x0, [x19, #0x8]
000000000086b238	adrp	x1, 0 ; 0x86b000
000000000086b23c	add	x1, x1, #0x358
000000000086b240	bl	_XML_SetProcessingInstructionHandler
000000000086b244	ldr	x0, [x19, #0x8]
000000000086b248	adrp	x1, 0 ; 0x86b000
000000000086b24c	add	x1, x1, #0x364
000000000086b250	bl	_XML_SetDefaultHandler
000000000086b254	ldr	x0, [x19, #0x8]
000000000086b258	adrp	x1, 0 ; 0x86b000
000000000086b25c	add	x1, x1, #0x370
000000000086b260	bl	_XML_SetUnparsedEntityDeclHandler
000000000086b264	ldr	x0, [x19, #0x8]
000000000086b268	adrp	x1, 0 ; 0x86b000
000000000086b26c	add	x1, x1, #0x37c
000000000086b270	bl	_XML_SetNotationDeclHandler
000000000086b274	ldr	x0, [x19, #0x8]
000000000086b278	adrp	x1, 0 ; 0x86b000
000000000086b27c	add	x1, x1, #0x388
000000000086b280	bl	_XML_SetNotStandaloneHandler
000000000086b284	ldr	x0, [x19, #0x8]
000000000086b288	adrp	x1, 0 ; 0x86b000
000000000086b28c	add	x1, x1, #0x394
000000000086b290	adrp	x2, 0 ; 0x86b000
000000000086b294	add	x2, x2, #0x3a0
000000000086b298	bl	_XML_SetNamespaceDeclHandler
000000000086b29c	ldr	x0, [x19, #0x8]
000000000086b2a0	adrp	x1, 0 ; 0x86b000
000000000086b2a4	add	x1, x1, #0x3ac
000000000086b2a8	bl	_XML_SetAttlistDeclHandler
000000000086b2ac	ldr	x0, [x19, #0x8]
000000000086b2b0	adrp	x1, 0 ; 0x86b000
000000000086b2b4	add	x1, x1, #0x3b8
000000000086b2b8	adrp	x2, 0 ; 0x86b000
000000000086b2bc	add	x2, x2, #0x3c4
000000000086b2c0	bl	_XML_SetCdataSectionHandler
000000000086b2c4	ldr	x0, [x19, #0x8]
000000000086b2c8	adrp	x1, 0 ; 0x86b000
000000000086b2cc	add	x1, x1, #0x3d0
000000000086b2d0	bl	_XML_SetCommentHandler
000000000086b2d4	ldr	x0, [x19, #0x8]
000000000086b2d8	adrp	x1, 0 ; 0x86b000
000000000086b2dc	add	x1, x1, #0x3dc
000000000086b2e0	adrp	x2, 0 ; 0x86b000
000000000086b2e4	add	x2, x2, #0x3e8
000000000086b2e8	bl	_XML_SetDoctypeDeclHandler
000000000086b2ec	ldr	x0, [x19, #0x8]
000000000086b2f0	adrp	x1, 0 ; 0x86b000
000000000086b2f4	add	x1, x1, #0x3f4
000000000086b2f8	bl	_XML_SetElementDeclHandler
000000000086b2fc	ldr	x0, [x19, #0x8]
000000000086b300	adrp	x1, 0 ; 0x86b000
000000000086b304	add	x1, x1, #0x400
000000000086b308	bl	_XML_SetEntityDeclHandler
000000000086b30c	ldr	x0, [x19, #0x8]
000000000086b310	adrp	x1, 0 ; 0x86b000
000000000086b314	add	x1, x1, #0x414
000000000086b318	bl	_XML_SetSkippedEntityHandler
000000000086b31c	ldr	x0, [x19, #0x8]
000000000086b320	adrp	x1, 0 ; 0x86b000
000000000086b324	add	x1, x1, #0x420
000000000086b328	ldp	x29, x30, [sp, #0x10]
000000000086b32c	ldp	x20, x19, [sp], #0x20
000000000086b330	b	_XML_SetXmlDeclHandler
```

### `expatpp::parseFile(__sFILE*)`

- **符号原名**：`__ZN7expatpp9parseFileEP7__sFILE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000055f430	stp	x24, x23, [sp, #-0x40]!
000000000055f434	stp	x22, x21, [sp, #0x10]
000000000055f438	stp	x20, x19, [sp, #0x20]
000000000055f43c	stp	x29, x30, [sp, #0x30]
000000000055f440	add	x29, sp, #0x30
000000000055f444	sub	sp, sp, #0x410
000000000055f448	mov	x20, x1
000000000055f44c	mov	x19, x0
000000000055f450	adrp	x8, 283 ; 0x67a000
000000000055f454	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000055f458	ldr	x8, [x8]
000000000055f45c	stur	x8, [x29, #-0x38]
000000000055f460	ldr	x8, [x0]
000000000055f464	ldr	x8, [x8, #0xc8]
000000000055f468	blr	x8
000000000055f46c	cbz	x20, 0x55f4d0
000000000055f470	mov	x0, x20
000000000055f474	mov	x1, #0x0
000000000055f478	mov	w2, #0x0
000000000055f47c	bl	0x575d70 ; symbol stub for: _fseek
000000000055f480	mov	w23, #0x1
000000000055f484	add	x0, sp, #0x8
000000000055f488	mov	w1, #0x1
000000000055f48c	mov	w2, #0x400
000000000055f490	mov	x3, x20
000000000055f494	bl	0x575d40 ; symbol stub for: _fread
000000000055f498	mov	x22, x0
000000000055f49c	cmp	x0, #0x400
000000000055f4a0	cset	w3, lo
000000000055f4a4	strb	w23, [x19, #0x10]
000000000055f4a8	ldr	x0, [x19, #0x8]
000000000055f4ac	add	x1, sp, #0x8
000000000055f4b0	mov	x2, x22
000000000055f4b4	bl	_XML_Parse
000000000055f4b8	mov	x21, x0
000000000055f4bc	cmp	x22, #0x3ff
000000000055f4c0	b.ls	0x55f4d8
000000000055f4c4	cmp	w21, #0x1
000000000055f4c8	b.eq	0x55f484
000000000055f4cc	b	0x55f4ec
000000000055f4d0	mov	w21, #0x0
000000000055f4d4	b	0x55f4ec
000000000055f4d8	ldr	x8, [x19]
000000000055f4dc	ldr	x8, [x8, #0xd8]
000000000055f4e0	mov	x0, x19
000000000055f4e4	mov	x1, x21
000000000055f4e8	blr	x8
000000000055f4ec	ldur	x8, [x29, #-0x38]
000000000055f4f0	adrp	x9, 283 ; 0x67a000
000000000055f4f4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000055f4f8	ldr	x9, [x9]
000000000055f4fc	cmp	x9, x8
000000000055f500	b.ne	0x55f520
000000000055f504	mov	x0, x21
000000000055f508	add	sp, sp, #0x410
000000000055f50c	ldp	x29, x30, [sp, #0x30]
000000000055f510	ldp	x20, x19, [sp, #0x20]
000000000055f514	ldp	x22, x21, [sp, #0x10]
000000000055f518	ldp	x24, x23, [sp], #0x40
000000000055f51c	ret
000000000055f520	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `expatpp::parseFile(__sFILE*)`

- **符号原名**：`__ZN7expatpp9parseFileEP7__sFILE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000086b4f0	stp	x24, x23, [sp, #-0x40]!
000000000086b4f4	stp	x22, x21, [sp, #0x10]
000000000086b4f8	stp	x20, x19, [sp, #0x20]
000000000086b4fc	stp	x29, x30, [sp, #0x30]
000000000086b500	add	x29, sp, #0x30
000000000086b504	sub	sp, sp, #0x410
000000000086b508	mov	x20, x1
000000000086b50c	mov	x19, x0
000000000086b510	adrp	x8, 313 ; 0x9a4000
000000000086b514	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000086b518	ldr	x8, [x8]
000000000086b51c	stur	x8, [x29, #-0x38]
000000000086b520	ldr	x8, [x0]
000000000086b524	ldr	x8, [x8, #0xc8]
000000000086b528	blr	x8
000000000086b52c	cbz	x20, 0x86b590
000000000086b530	mov	x0, x20
000000000086b534	mov	x1, #0x0
000000000086b538	mov	w2, #0x0
000000000086b53c	bl	0x889580 ; symbol stub for: _fseek
000000000086b540	mov	w23, #0x1
000000000086b544	add	x0, sp, #0x8
000000000086b548	mov	w1, #0x1
000000000086b54c	mov	w2, #0x400
000000000086b550	mov	x3, x20
000000000086b554	bl	0x889568 ; symbol stub for: _fread
000000000086b558	mov	x22, x0
000000000086b55c	cmp	x0, #0x400
000000000086b560	cset	w3, lo
000000000086b564	strb	w23, [x19, #0x10]
000000000086b568	ldr	x0, [x19, #0x8]
000000000086b56c	add	x1, sp, #0x8
000000000086b570	mov	x2, x22
000000000086b574	bl	_XML_Parse
000000000086b578	mov	x21, x0
000000000086b57c	cmp	x22, #0x3ff
000000000086b580	b.ls	0x86b598
000000000086b584	cmp	w21, #0x1
000000000086b588	b.eq	0x86b544
000000000086b58c	b	0x86b5ac
000000000086b590	mov	w21, #0x0
000000000086b594	b	0x86b5ac
000000000086b598	ldr	x8, [x19]
000000000086b59c	ldr	x8, [x8, #0xd8]
000000000086b5a0	mov	x0, x19
000000000086b5a4	mov	x1, x21
000000000086b5a8	blr	x8
000000000086b5ac	ldur	x8, [x29, #-0x38]
000000000086b5b0	adrp	x9, 313 ; 0x9a4000
000000000086b5b4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000086b5b8	ldr	x9, [x9]
000000000086b5bc	cmp	x9, x8
000000000086b5c0	b.ne	0x86b5e0
000000000086b5c4	mov	x0, x21
000000000086b5c8	add	sp, sp, #0x410
000000000086b5cc	ldp	x29, x30, [sp, #0x30]
000000000086b5d0	ldp	x20, x19, [sp, #0x20]
000000000086b5d4	ldp	x22, x21, [sp, #0x10]
000000000086b5d8	ldp	x24, x23, [sp], #0x40
000000000086b5dc	ret
000000000086b5e0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `expatpp::emptyCharData(char const*, int)`

- **符号原名**：`__ZN7expatpp13emptyCharDataEPKci`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000055f780	cbz	w2, 0x55f81c
000000000055f784	cmp	w2, #0x2
000000000055f788	b.eq	0x55f7b8
000000000055f78c	subs	w8, w2, #0x1
000000000055f790	b.ne	0x55f7d0
000000000055f794	ldrb	w9, [x1]
000000000055f798	cmp	w9, #0xa
000000000055f79c	ccmp	w9, #0xd, #0x4, ne
000000000055f7a0	b.eq	0x55f81c
000000000055f7a4	ldrb	w8, [x1, w8, uxtw]
000000000055f7a8	cmp	w8, #0x20
000000000055f7ac	b.ne	0x55f824
000000000055f7b0	mov	w8, #0x0
000000000055f7b4	b	0x55f810
000000000055f7b8	ldrb	w8, [x1]
000000000055f7bc	cmp	w8, #0xd
000000000055f7c0	b.ne	0x55f7d0
000000000055f7c4	ldrb	w8, [x1, #0x1]
000000000055f7c8	cmp	w8, #0xa
000000000055f7cc	b.eq	0x55f81c
000000000055f7d0	sxtw	x8, w2
000000000055f7d4	sub	x8, x8, #0x1
000000000055f7d8	ldrb	w9, [x1, x8]
000000000055f7dc	cmp	w9, #0x20
000000000055f7e0	b.ne	0x55f824
000000000055f7e4	cmp	w2, #0x2
000000000055f7e8	b.lt	0x55f810
000000000055f7ec	mov	x9, #0x0
000000000055f7f0	mov	w10, w8
000000000055f7f4	ldrb	w11, [x1, x9]
000000000055f7f8	cmp	w11, #0x20
000000000055f7fc	b.ne	0x55f814
000000000055f800	add	x9, x9, #0x1
000000000055f804	cmp	x10, x9
000000000055f808	b.ne	0x55f7f4
000000000055f80c	b	0x55f81c
000000000055f810	mov	w9, #0x0
000000000055f814	cmp	w9, w8
000000000055f818	b.ne	0x55f824
000000000055f81c	mov	w0, #0x1
000000000055f820	ret
000000000055f824	mov	w0, #0x0
000000000055f828	ret
```

### `expatpp::emptyCharData(char const*, int)`

- **符号原名**：`__ZN7expatpp13emptyCharDataEPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000086b840	cbz	w2, 0x86b8dc
000000000086b844	cmp	w2, #0x2
000000000086b848	b.eq	0x86b878
000000000086b84c	subs	w8, w2, #0x1
000000000086b850	b.ne	0x86b890
000000000086b854	ldrb	w9, [x1]
000000000086b858	cmp	w9, #0xa
000000000086b85c	ccmp	w9, #0xd, #0x4, ne
000000000086b860	b.eq	0x86b8dc
000000000086b864	ldrb	w8, [x1, w8, uxtw]
000000000086b868	cmp	w8, #0x20
000000000086b86c	b.ne	0x86b8e4
000000000086b870	mov	w8, #0x0
000000000086b874	b	0x86b8d0
000000000086b878	ldrb	w8, [x1]
000000000086b87c	cmp	w8, #0xd
000000000086b880	b.ne	0x86b890
000000000086b884	ldrb	w8, [x1, #0x1]
000000000086b888	cmp	w8, #0xa
000000000086b88c	b.eq	0x86b8dc
000000000086b890	sxtw	x8, w2
000000000086b894	sub	x8, x8, #0x1
000000000086b898	ldrb	w9, [x1, x8]
000000000086b89c	cmp	w9, #0x20
000000000086b8a0	b.ne	0x86b8e4
000000000086b8a4	cmp	w2, #0x2
000000000086b8a8	b.lt	0x86b8d0
000000000086b8ac	mov	x9, #0x0
000000000086b8b0	mov	w10, w8
000000000086b8b4	ldrb	w11, [x1, x9]
000000000086b8b8	cmp	w11, #0x20
000000000086b8bc	b.ne	0x86b8d4
000000000086b8c0	add	x9, x9, #0x1
000000000086b8c4	cmp	x10, x9
000000000086b8c8	b.ne	0x86b8b4
000000000086b8cc	b	0x86b8dc
000000000086b8d0	mov	w9, #0x0
000000000086b8d4	cmp	w9, w8
000000000086b8d8	b.ne	0x86b8e4
000000000086b8dc	mov	w0, #0x1
000000000086b8e0	ret
000000000086b8e4	mov	w0, #0x0
000000000086b8e8	ret
```

### `expatpp::parseString(char const*)`

- **符号原名**：`__ZN7expatpp11parseStringEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000055f594	stp	x20, x19, [sp, #-0x20]!
000000000055f598	stp	x29, x30, [sp, #0x10]
000000000055f59c	add	x29, sp, #0x10
000000000055f5a0	mov	x19, x1
000000000055f5a4	mov	x20, x0
000000000055f5a8	ldr	x8, [x0]
000000000055f5ac	ldr	x8, [x8, #0xc8]
000000000055f5b0	blr	x8
000000000055f5b4	mov	x0, x19
000000000055f5b8	bl	0x5762c8 ; symbol stub for: _strlen
000000000055f5bc	mov	x2, x0
000000000055f5c0	mov	w8, #0x1
000000000055f5c4	strb	w8, [x20, #0x10]
000000000055f5c8	ldr	x0, [x20, #0x8]
000000000055f5cc	mov	x1, x19
000000000055f5d0	mov	w3, #0x1
000000000055f5d4	bl	_XML_Parse
000000000055f5d8	mov	x19, x0
000000000055f5dc	ldr	x8, [x20]
000000000055f5e0	ldr	x8, [x8, #0xd8]
000000000055f5e4	mov	x0, x20
000000000055f5e8	mov	x1, x19
000000000055f5ec	blr	x8
000000000055f5f0	mov	x0, x19
000000000055f5f4	ldp	x29, x30, [sp, #0x10]
000000000055f5f8	ldp	x20, x19, [sp], #0x20
000000000055f5fc	ret
```

### `expatpp::parseString(char const*)`

- **符号原名**：`__ZN7expatpp11parseStringEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000086b654	stp	x20, x19, [sp, #-0x20]!
000000000086b658	stp	x29, x30, [sp, #0x10]
000000000086b65c	add	x29, sp, #0x10
000000000086b660	mov	x19, x1
000000000086b664	mov	x20, x0
000000000086b668	ldr	x8, [x0]
000000000086b66c	ldr	x8, [x8, #0xc8]
000000000086b670	blr	x8
000000000086b674	mov	x0, x19
000000000086b678	bl	0x889ba4 ; symbol stub for: _strlen
000000000086b67c	mov	x2, x0
000000000086b680	mov	w8, #0x1
000000000086b684	strb	w8, [x20, #0x10]
000000000086b688	ldr	x0, [x20, #0x8]
000000000086b68c	mov	x1, x19
000000000086b690	mov	w3, #0x1
000000000086b694	bl	_XML_Parse
000000000086b698	mov	x19, x0
000000000086b69c	ldr	x8, [x20]
000000000086b6a0	ldr	x8, [x8, #0xd8]
000000000086b6a4	mov	x0, x20
000000000086b6a8	mov	x1, x19
000000000086b6ac	blr	x8
000000000086b6b0	mov	x0, x19
000000000086b6b4	ldp	x29, x30, [sp, #0x10]
000000000086b6b8	ldp	x20, x19, [sp], #0x20
000000000086b6bc	ret
```

### `expatpp::getAttribute(char const*, char const**)`

- **符号原名**：`__ZN7expatpp12getAttributeEPKcPS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000055f664	stp	x22, x21, [sp, #-0x30]!
000000000055f668	stp	x20, x19, [sp, #0x10]
000000000055f66c	stp	x29, x30, [sp, #0x20]
000000000055f670	add	x29, sp, #0x20
000000000055f674	mov	x20, x0
000000000055f678	ldr	x0, [x1]
000000000055f67c	cbz	x0, 0x55f6b4
000000000055f680	mov	x19, x1
000000000055f684	mov	x21, #0x0
000000000055f688	add	x22, x1, #0x10
000000000055f68c	mov	x1, x20
000000000055f690	bl	0x5762a4 ; symbol stub for: _strcmp
000000000055f694	cbz	w0, 0x55f6a8
000000000055f698	ldr	x0, [x22, x21, lsl #3]
000000000055f69c	add	x21, x21, #0x2
000000000055f6a0	cbnz	x0, 0x55f68c
000000000055f6a4	b	0x55f6b4
000000000055f6a8	and	x8, x21, #0xfffffffe
000000000055f6ac	add	x8, x19, x8, lsl #3
000000000055f6b0	ldr	x0, [x8, #0x8]
000000000055f6b4	ldp	x29, x30, [sp, #0x20]
000000000055f6b8	ldp	x20, x19, [sp, #0x10]
000000000055f6bc	ldp	x22, x21, [sp], #0x30
000000000055f6c0	ret
```

### `expatpp::getDoubleAttribute(char const*, char const**, double&)`

- **符号原名**：`__ZN7expatpp18getDoubleAttributeEPKcPS1_Rd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000055f720	sub	sp, sp, #0x30
000000000055f724	stp	x20, x19, [sp, #0x10]
000000000055f728	stp	x29, x30, [sp, #0x20]
000000000055f72c	add	x29, sp, #0x20
000000000055f730	mov	x19, x2
000000000055f734	bl	__ZN7expatpp12getAttributeEPKcPS1_
000000000055f738	mov	x20, x0
000000000055f73c	cbz	x0, 0x55f768
000000000055f740	str	wzr, [sp, #0xc]
000000000055f744	add	x8, sp, #0xc
000000000055f748	str	x8, [sp]
000000000055f74c	adrp	x1, 221 ; 0x63c000
000000000055f750	add	x1, x1, #0xf45 ; literal pool for: "%f"
000000000055f754	mov	x0, x20
000000000055f758	bl	0x576268 ; symbol stub for: _sscanf
000000000055f75c	ldr	s0, [sp, #0xc]
000000000055f760	fcvt	d0, s0
000000000055f764	str	d0, [x19]
000000000055f768	cmp	x20, #0x0
000000000055f76c	cset	w0, ne
000000000055f770	ldp	x29, x30, [sp, #0x20]
000000000055f774	ldp	x20, x19, [sp, #0x10]
000000000055f778	add	sp, sp, #0x30
000000000055f77c	ret
```

### `expatpp::getAttribute(char const*, char const**)`

- **符号原名**：`__ZN7expatpp12getAttributeEPKcPS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000086b724	stp	x22, x21, [sp, #-0x30]!
000000000086b728	stp	x20, x19, [sp, #0x10]
000000000086b72c	stp	x29, x30, [sp, #0x20]
000000000086b730	add	x29, sp, #0x20
000000000086b734	mov	x20, x0
000000000086b738	ldr	x0, [x1]
000000000086b73c	cbz	x0, 0x86b774
000000000086b740	mov	x19, x1
000000000086b744	mov	x21, #0x0
000000000086b748	add	x22, x1, #0x10
000000000086b74c	mov	x1, x20
000000000086b750	bl	0x889b5c ; symbol stub for: _strcmp
000000000086b754	cbz	w0, 0x86b768
000000000086b758	ldr	x0, [x22, x21, lsl #3]
000000000086b75c	add	x21, x21, #0x2
000000000086b760	cbnz	x0, 0x86b74c
000000000086b764	b	0x86b774
000000000086b768	and	x8, x21, #0xfffffffe
000000000086b76c	add	x8, x19, x8, lsl #3
000000000086b770	ldr	x0, [x8, #0x8]
000000000086b774	ldp	x29, x30, [sp, #0x20]
000000000086b778	ldp	x20, x19, [sp, #0x10]
000000000086b77c	ldp	x22, x21, [sp], #0x30
000000000086b780	ret
```

### `expatpp::getDoubleAttribute(char const*, char const**, double&)`

- **符号原名**：`__ZN7expatpp18getDoubleAttributeEPKcPS1_Rd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000086b7e0	sub	sp, sp, #0x30
000000000086b7e4	stp	x20, x19, [sp, #0x10]
000000000086b7e8	stp	x29, x30, [sp, #0x20]
000000000086b7ec	add	x29, sp, #0x20
000000000086b7f0	mov	x19, x2
000000000086b7f4	bl	__ZN7expatpp12getAttributeEPKcPS1_
000000000086b7f8	mov	x20, x0
000000000086b7fc	cbz	x0, 0x86b828
000000000086b800	str	wzr, [sp, #0xc]
000000000086b804	add	x8, sp, #0xc
000000000086b808	str	x8, [sp]
000000000086b80c	adrp	x1, 236 ; 0x957000
000000000086b810	add	x1, x1, #0x877 ; literal pool for: "%f"
000000000086b814	mov	x0, x20
000000000086b818	bl	0x889b20 ; symbol stub for: _sscanf
000000000086b81c	ldr	s0, [sp, #0xc]
000000000086b820	fcvt	d0, s0
000000000086b824	str	d0, [x19]
000000000086b828	cmp	x20, #0x0
000000000086b82c	cset	w0, ne
000000000086b830	ldp	x29, x30, [sp, #0x20]
000000000086b834	ldp	x20, x19, [sp, #0x10]
000000000086b838	add	sp, sp, #0x30
000000000086b83c	ret
```

### `expatpp::getIntegerAttribute(char const*, char const**, int&)`

- **符号原名**：`__ZN7expatpp19getIntegerAttributeEPKcPS1_Ri`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000055f6c4	sub	sp, sp, #0x30
000000000055f6c8	stp	x20, x19, [sp, #0x10]
000000000055f6cc	stp	x29, x30, [sp, #0x20]
000000000055f6d0	add	x29, sp, #0x20
000000000055f6d4	mov	x19, x2
000000000055f6d8	bl	__ZN7expatpp12getAttributeEPKcPS1_
000000000055f6dc	mov	x20, x0
000000000055f6e0	cbz	x0, 0x55f708
000000000055f6e4	str	wzr, [sp, #0xc]
000000000055f6e8	add	x8, sp, #0xc
000000000055f6ec	str	x8, [sp]
000000000055f6f0	adrp	x1, 190 ; 0x61d000
000000000055f6f4	add	x1, x1, #0x84f ; literal pool for: "%d"
000000000055f6f8	mov	x0, x20
000000000055f6fc	bl	0x576268 ; symbol stub for: _sscanf
000000000055f700	ldr	w8, [sp, #0xc]
000000000055f704	str	w8, [x19]
000000000055f708	cmp	x20, #0x0
000000000055f70c	cset	w0, ne
000000000055f710	ldp	x29, x30, [sp, #0x20]
000000000055f714	ldp	x20, x19, [sp, #0x10]
000000000055f718	add	sp, sp, #0x30
000000000055f71c	ret
```

### `expatpp::getIntegerAttribute(char const*, char const**, int&)`

- **符号原名**：`__ZN7expatpp19getIntegerAttributeEPKcPS1_Ri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000086b784	sub	sp, sp, #0x30
000000000086b788	stp	x20, x19, [sp, #0x10]
000000000086b78c	stp	x29, x30, [sp, #0x20]
000000000086b790	add	x29, sp, #0x20
000000000086b794	mov	x19, x2
000000000086b798	bl	__ZN7expatpp12getAttributeEPKcPS1_
000000000086b79c	mov	x20, x0
000000000086b7a0	cbz	x0, 0x86b7c8
000000000086b7a4	str	wzr, [sp, #0xc]
000000000086b7a8	add	x8, sp, #0xc
000000000086b7ac	str	x8, [sp]
000000000086b7b0	adrp	x1, 172 ; 0x917000
000000000086b7b4	add	x1, x1, #0x83b ; literal pool for: "%d"
000000000086b7b8	mov	x0, x20
000000000086b7bc	bl	0x889b20 ; symbol stub for: _sscanf
000000000086b7c0	ldr	w8, [sp, #0xc]
000000000086b7c4	str	w8, [x19]
000000000086b7c8	cmp	x20, #0x0
000000000086b7cc	cset	w0, ne
000000000086b7d0	ldp	x29, x30, [sp, #0x20]
000000000086b7d4	ldp	x20, x19, [sp, #0x10]
000000000086b7d8	add	sp, sp, #0x30
000000000086b7dc	ret
```

### `expatpp::XML_Parse(char const*, unsigned long, int)`

- **符号原名**：`__ZN7expatpp9XML_ParseEPKcmi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000055f524	stp	x22, x21, [sp, #-0x30]!
000000000055f528	stp	x20, x19, [sp, #0x10]
000000000055f52c	stp	x29, x30, [sp, #0x20]
000000000055f530	add	x29, sp, #0x20
000000000055f534	mov	x21, x3
000000000055f538	mov	x19, x0
000000000055f53c	mov	w8, #0x1
000000000055f540	strb	w8, [x0, #0x10]
000000000055f544	ldr	x0, [x0, #0x8]
000000000055f548	bl	_XML_Parse
000000000055f54c	mov	x20, x0
000000000055f550	cbz	w21, 0x55f568
000000000055f554	ldr	x8, [x19]
000000000055f558	ldr	x8, [x8, #0xd8]
000000000055f55c	mov	x0, x19
000000000055f560	mov	x1, x20
000000000055f564	blr	x8
000000000055f568	mov	x0, x20
000000000055f56c	ldp	x29, x30, [sp, #0x20]
000000000055f570	ldp	x20, x19, [sp, #0x10]
000000000055f574	ldp	x22, x21, [sp], #0x30
000000000055f578	ret
```

### `expatpp::XML_Parse(char const*, unsigned long, int)`

- **符号原名**：`__ZN7expatpp9XML_ParseEPKcmi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000086b5e4	stp	x22, x21, [sp, #-0x30]!
000000000086b5e8	stp	x20, x19, [sp, #0x10]
000000000086b5ec	stp	x29, x30, [sp, #0x20]
000000000086b5f0	add	x29, sp, #0x20
000000000086b5f4	mov	x21, x3
000000000086b5f8	mov	x19, x0
000000000086b5fc	mov	w8, #0x1
000000000086b600	strb	w8, [x0, #0x10]
000000000086b604	ldr	x0, [x0, #0x8]
000000000086b608	bl	_XML_Parse
000000000086b60c	mov	x20, x0
000000000086b610	cbz	w21, 0x86b628
000000000086b614	ldr	x8, [x19]
000000000086b618	ldr	x8, [x8, #0xd8]
000000000086b61c	mov	x0, x19
000000000086b620	mov	x1, x20
000000000086b624	blr	x8
000000000086b628	mov	x0, x20
000000000086b62c	ldp	x29, x30, [sp, #0x20]
000000000086b630	ldp	x20, x19, [sp, #0x10]
000000000086b634	ldp	x22, x21, [sp], #0x30
000000000086b638	ret
```

### `expatpp::expatpp(bool)`

- **符号原名**：`__ZN7expatppC2Eb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000055f090	stp	x20, x19, [sp, #-0x20]!
000000000055f094	stp	x29, x30, [sp, #0x10]
000000000055f098	add	x29, sp, #0x10
000000000055f09c	mov	x19, x0
000000000055f0a0	adrp	x8, 336 ; 0x6af000
000000000055f0a4	add	x8, x8, #0xe98
000000000055f0a8	stp	x8, xzr, [x0]
000000000055f0ac	strb	wzr, [x0, #0x10]
000000000055f0b0	cbz	w1, 0x55f0d0
000000000055f0b4	mov	x0, #0x0
000000000055f0b8	bl	_XML_ParserCreate
000000000055f0bc	str	x0, [x19, #0x8]
000000000055f0c0	ldr	x8, [x19]
000000000055f0c4	ldr	x8, [x8, #0xd0]
000000000055f0c8	mov	x0, x19
000000000055f0cc	blr	x8
000000000055f0d0	mov	x0, x19
000000000055f0d4	ldp	x29, x30, [sp, #0x10]
000000000055f0d8	ldp	x20, x19, [sp], #0x20
000000000055f0dc	ret
```

### `expatpp::expatpp(bool)`

- **符号原名**：`__ZN7expatppC1Eb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000055f0e0	stp	x20, x19, [sp, #-0x20]!
000000000055f0e4	stp	x29, x30, [sp, #0x10]
000000000055f0e8	add	x29, sp, #0x10
000000000055f0ec	mov	x19, x0
000000000055f0f0	adrp	x8, 336 ; 0x6af000
000000000055f0f4	add	x8, x8, #0xe98
000000000055f0f8	stp	x8, xzr, [x0]
000000000055f0fc	strb	wzr, [x0, #0x10]
000000000055f100	cbz	w1, 0x55f120
000000000055f104	mov	x0, #0x0
000000000055f108	bl	_XML_ParserCreate
000000000055f10c	str	x0, [x19, #0x8]
000000000055f110	ldr	x8, [x19]
000000000055f114	ldr	x8, [x8, #0xd0]
000000000055f118	mov	x0, x19
000000000055f11c	blr	x8
000000000055f120	mov	x0, x19
000000000055f124	ldp	x29, x30, [sp, #0x10]
000000000055f128	ldp	x20, x19, [sp], #0x20
000000000055f12c	ret
```

### `expatpp::expatpp(bool)`

- **符号原名**：`__ZN7expatppC2Eb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000086b150	stp	x20, x19, [sp, #-0x20]!
000000000086b154	stp	x29, x30, [sp, #0x10]
000000000086b158	add	x29, sp, #0x10
000000000086b15c	mov	x19, x0
000000000086b160	adrp	x8, 368 ; 0x9db000
000000000086b164	add	x8, x8, #0x710
000000000086b168	stp	x8, xzr, [x0]
000000000086b16c	strb	wzr, [x0, #0x10]
000000000086b170	cbz	w1, 0x86b190
000000000086b174	mov	x0, #0x0
000000000086b178	bl	_XML_ParserCreate
000000000086b17c	str	x0, [x19, #0x8]
000000000086b180	ldr	x8, [x19]
000000000086b184	ldr	x8, [x8, #0xd0]
000000000086b188	mov	x0, x19
000000000086b18c	blr	x8
000000000086b190	mov	x0, x19
000000000086b194	ldp	x29, x30, [sp, #0x10]
000000000086b198	ldp	x20, x19, [sp], #0x20
000000000086b19c	ret
```

### `expatpp::expatpp(bool)`

- **符号原名**：`__ZN7expatppC1Eb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000086b1a0	stp	x20, x19, [sp, #-0x20]!
000000000086b1a4	stp	x29, x30, [sp, #0x10]
000000000086b1a8	add	x29, sp, #0x10
000000000086b1ac	mov	x19, x0
000000000086b1b0	adrp	x8, 368 ; 0x9db000
000000000086b1b4	add	x8, x8, #0x710
000000000086b1b8	stp	x8, xzr, [x0]
000000000086b1bc	strb	wzr, [x0, #0x10]
000000000086b1c0	cbz	w1, 0x86b1e0
000000000086b1c4	mov	x0, #0x0
000000000086b1c8	bl	_XML_ParserCreate
000000000086b1cc	str	x0, [x19, #0x8]
000000000086b1d0	ldr	x8, [x19]
000000000086b1d4	ldr	x8, [x8, #0xd0]
000000000086b1d8	mov	x0, x19
000000000086b1dc	blr	x8
000000000086b1e0	mov	x0, x19
000000000086b1e4	ldp	x29, x30, [sp, #0x10]
000000000086b1e8	ldp	x20, x19, [sp], #0x20
000000000086b1ec	ret
```

### `expatpp::ResetParser()`

- **符号原名**：`__ZN7expatpp11ResetParserEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000055f3ec	stp	x20, x19, [sp, #-0x20]!
000000000055f3f0	stp	x29, x30, [sp, #0x10]
000000000055f3f4	add	x29, sp, #0x10
000000000055f3f8	ldrb	w8, [x0, #0x10]
000000000055f3fc	cbz	w8, 0x55f424
000000000055f400	mov	x19, x0
000000000055f404	ldr	x0, [x0, #0x8]
000000000055f408	mov	x1, #0x0
000000000055f40c	bl	_XML_ParserReset
000000000055f410	ldr	x8, [x19]
000000000055f414	ldr	x8, [x8, #0xd0]
000000000055f418	mov	x0, x19
000000000055f41c	blr	x8
000000000055f420	strb	wzr, [x19, #0x10]
000000000055f424	ldp	x29, x30, [sp, #0x10]
000000000055f428	ldp	x20, x19, [sp], #0x20
000000000055f42c	ret
```

### `expatpp::ResetParser()`

- **符号原名**：`__ZN7expatpp11ResetParserEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000086b4ac	stp	x20, x19, [sp, #-0x20]!
000000000086b4b0	stp	x29, x30, [sp, #0x10]
000000000086b4b4	add	x29, sp, #0x10
000000000086b4b8	ldrb	w8, [x0, #0x10]
000000000086b4bc	cbz	w8, 0x86b4e4
000000000086b4c0	mov	x19, x0
000000000086b4c4	ldr	x0, [x0, #0x8]
000000000086b4c8	mov	x1, #0x0
000000000086b4cc	bl	_XML_ParserReset
000000000086b4d0	ldr	x8, [x19]
000000000086b4d4	ldr	x8, [x8, #0xd0]
000000000086b4d8	mov	x0, x19
000000000086b4dc	blr	x8
000000000086b4e0	strb	wzr, [x19, #0x10]
000000000086b4e4	ldp	x29, x30, [sp, #0x10]
000000000086b4e8	ldp	x20, x19, [sp], #0x20
000000000086b4ec	ret
```

### `expatpp::~expatpp()`

- **符号原名**：`__ZN7expatppD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000055f36c	stp	x20, x19, [sp, #-0x20]!
000000000055f370	stp	x29, x30, [sp, #0x10]
000000000055f374	add	x29, sp, #0x10
000000000055f378	mov	x19, x0
000000000055f37c	adrp	x8, 336 ; 0x6af000
000000000055f380	add	x8, x8, #0xe98
000000000055f384	str	x8, [x0]
000000000055f388	ldr	x0, [x0, #0x8]
000000000055f38c	cbz	x0, 0x55f398
000000000055f390	bl	_XML_ParserFree
000000000055f394	str	xzr, [x19, #0x8]
000000000055f398	mov	x0, x19
000000000055f39c	ldp	x29, x30, [sp, #0x10]
000000000055f3a0	ldp	x20, x19, [sp], #0x20
000000000055f3a4	ret
000000000055f3a8	bl	___clang_call_terminate
```

### `expatpp::~expatpp()`

- **符号原名**：`__ZN7expatppD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000086b42c	stp	x20, x19, [sp, #-0x20]!
000000000086b430	stp	x29, x30, [sp, #0x10]
000000000086b434	add	x29, sp, #0x10
000000000086b438	mov	x19, x0
000000000086b43c	adrp	x8, 368 ; 0x9db000
000000000086b440	add	x8, x8, #0x710
000000000086b444	str	x8, [x0]
000000000086b448	ldr	x0, [x0, #0x8]
000000000086b44c	cbz	x0, 0x86b458
000000000086b450	bl	_XML_ParserFree
000000000086b454	str	xzr, [x19, #0x8]
000000000086b458	mov	x0, x19
000000000086b45c	ldp	x29, x30, [sp, #0x10]
000000000086b460	ldp	x20, x19, [sp], #0x20
000000000086b464	ret
000000000086b468	bl	___clang_call_terminate
```

### `expatpp::skipWhiteSpace(char const*)`

- **符号原名**：`__ZN7expatpp14skipWhiteSpaceEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000055f62c	mov	x8, x0
000000000055f630	mov	x0, #0x0
000000000055f634	mov	w9, #0x1
000000000055f638	mov	x10, #0x2600
000000000055f63c	movk	x10, #0x1, lsl #32
000000000055f640	ldrb	w11, [x8, x0]
000000000055f644	cmp	w11, #0x20
000000000055f648	lsl	x11, x9, x11
000000000055f64c	and	x11, x11, x10
000000000055f650	ccmp	x11, #0x0, #0x4, ls
000000000055f654	b.eq	0x55f660
000000000055f658	add	x0, x0, #0x1
000000000055f65c	b	0x55f640
000000000055f660	ret
```

### `expatpp::skipWhiteSpace(char const*)`

- **符号原名**：`__ZN7expatpp14skipWhiteSpaceEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000086b6ec	mov	x8, x0
000000000086b6f0	mov	x0, #0x0
000000000086b6f4	mov	w9, #0x1
000000000086b6f8	mov	x10, #0x2600
000000000086b6fc	movk	x10, #0x1, lsl #32
000000000086b700	ldrb	w11, [x8, x0]
000000000086b704	cmp	w11, #0x20
000000000086b708	lsl	x11, x9, x11
000000000086b70c	and	x11, x11, x10
000000000086b710	ccmp	x11, #0x0, #0x4, ls
000000000086b714	b.eq	0x86b720
000000000086b718	add	x0, x0, #0x1
000000000086b71c	b	0x86b700
000000000086b720	ret
```

### `expatpp::ReleaseParser()`

- **符号原名**：`__ZN7expatpp13ReleaseParserEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000055f3c4	stp	x20, x19, [sp, #-0x20]!
000000000055f3c8	stp	x29, x30, [sp, #0x10]
000000000055f3cc	add	x29, sp, #0x10
000000000055f3d0	mov	x19, x0
000000000055f3d4	ldr	x0, [x0, #0x8]
000000000055f3d8	bl	_XML_ParserFree
000000000055f3dc	str	xzr, [x19, #0x8]
000000000055f3e0	ldp	x29, x30, [sp, #0x10]
000000000055f3e4	ldp	x20, x19, [sp], #0x20
000000000055f3e8	ret
```

### `expatpp::ReleaseParser()`

- **符号原名**：`__ZN7expatpp13ReleaseParserEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000086b484	stp	x20, x19, [sp, #-0x20]!
000000000086b488	stp	x29, x30, [sp, #0x10]
000000000086b48c	add	x29, sp, #0x10
000000000086b490	mov	x19, x0
000000000086b494	ldr	x0, [x0, #0x8]
000000000086b498	bl	_XML_ParserFree
000000000086b49c	str	xzr, [x19, #0x8]
000000000086b4a0	ldp	x29, x30, [sp, #0x10]
000000000086b4a4	ldp	x20, x19, [sp], #0x20
000000000086b4a8	ret
```

### `expatpp::entityDeclCallback(void*, char const*, int, char const*, int, char const*, char const*, char const*, char const*)`

- **符号原名**：`__ZN7expatpp18entityDeclCallbackEPvPKciS2_iS2_S2_S2_S2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000055f340	ldr	x8, [sp]
000000000055f344	ldr	x9, [x0]
000000000055f348	ldr	x9, [x9, #0x88]
000000000055f34c	str	x8, [sp]
000000000055f350	br	x9
```

### `expatpp::~expatpp()`

- **符号原名**：`__ZN7expatppD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000055f3b0	stp	x29, x30, [sp, #-0x10]!
000000000055f3b4	mov	x29, sp
000000000055f3b8	bl	__ZN7expatppD2Ev
000000000055f3bc	ldp	x29, x30, [sp], #0x10
000000000055f3c0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `expatpp::entityDeclCallback(void*, char const*, int, char const*, int, char const*, char const*, char const*, char const*)`

- **符号原名**：`__ZN7expatpp18entityDeclCallbackEPvPKciS2_iS2_S2_S2_S2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000086b400	ldr	x8, [sp]
000000000086b404	ldr	x9, [x0]
000000000086b408	ldr	x9, [x9, #0x88]
000000000086b40c	str	x8, [sp]
000000000086b410	br	x9
```

### `expatpp::~expatpp()`

- **符号原名**：`__ZN7expatppD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000086b470	stp	x29, x30, [sp, #-0x10]!
000000000086b474	mov	x29, sp
000000000086b478	bl	__ZN7expatppD2Ev
000000000086b47c	ldp	x29, x30, [sp], #0x10
000000000086b480	b	0x889280 ; symbol stub for: __ZdlPv
```


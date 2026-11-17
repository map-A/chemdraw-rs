# 类反汇编规范：`CDXMLFontTableHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXMLFontTableHandler::CDXMLFontTableHandler(XMLParser*, char const**)` | 49 | Complex |
| `CDXMLFontTableHandler::CDXMLFontTableHandler(XMLParser*, char const**)` | 1 | Trivial/Inline |
| `CDXMLFontTableHandler::startElement(char const*, char const**)` | 90 | Complex |
| `CDXMLFontTableHandler::~CDXMLFontTableHandler()` | 1 | Trivial/Inline |
| `CDXMLFontTableHandler::~CDXMLFontTableHandler()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXMLFontTableHandler::startElement(char const*, char const**)`

- **符号原名**：`__ZN21CDXMLFontTableHandler12startElementEPKcPS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
000000000036659c	sub	sp, sp, #0x60
00000000003665a0	stp	x22, x21, [sp, #0x30]
00000000003665a4	stp	x20, x19, [sp, #0x40]
00000000003665a8	stp	x29, x30, [sp, #0x50]
00000000003665ac	add	x29, sp, #0x50
00000000003665b0	ldr	x19, [x0, #0x8]
00000000003665b4	cbz	x19, 0x36662c
00000000003665b8	mov	x20, x2
00000000003665bc	adrp	x8, 1465 ; 0x91f000
00000000003665c0	add	x8, x8, #0xba0 ; literal pool for: "font"
00000000003665c4	mov	x0, x1
00000000003665c8	mov	x1, x8
00000000003665cc	bl	0x889b5c ; symbol stub for: _strcmp
00000000003665d0	mov	x22, x0
00000000003665d4	mov	w0, #0x10
00000000003665d8	bl	0x889298 ; symbol stub for: __Znwm
00000000003665dc	mov	x21, x0
00000000003665e0	cbz	w22, 0x3665f8
00000000003665e4	mov	x0, x21
00000000003665e8	mov	x1, x19
00000000003665ec	mov	x2, x20
00000000003665f0	bl	__ZN17XMLUnknownHandlerC1EP9XMLParserPPKc
00000000003665f4	b	0x366608
00000000003665f8	mov	x0, x21
00000000003665fc	mov	x1, x19
0000000000366600	mov	x2, x20
0000000000366604	bl	__ZN16CDXMLFontHandlerC2EP9XMLParserPPKc
0000000000366608	str	x21, [sp, #0x18]
000000000036660c	add	x0, x19, #0x40
0000000000366610	add	x1, sp, #0x18
0000000000366614	bl	__ZNSt3__15dequeIP17XMLElementHandlerNS_9allocatorIS2_EEE9push_backERKS2_
0000000000366618	ldp	x29, x30, [sp, #0x50]
000000000036661c	ldp	x20, x19, [sp, #0x40]
0000000000366620	ldp	x22, x21, [sp, #0x30]
0000000000366624	add	sp, sp, #0x60
0000000000366628	ret
000000000036662c	mov	w0, #0x20
0000000000366630	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000366634	mov	x19, x0
0000000000366638	adrp	x1, 1465 ; 0x91f000
000000000036663c	add	x1, x1, #0xbd6 ; literal pool for: "parser != nullptr"
0000000000366640	add	x0, sp, #0x18
0000000000366644	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000366648	adrp	x1, 1473 ; 0x927000
000000000036664c	add	x1, x1, #0x293 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCommon/Src/CDXFontTable.cpp"
0000000000366650	mov	x0, sp
0000000000366654	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000366658	mov	w21, #0x1
000000000036665c	add	x1, sp, #0x18
0000000000366660	mov	x2, sp
0000000000366664	mov	x0, x19
0000000000366668	mov	w3, #0x148
000000000036666c	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000366670	mov	w21, #0x0
0000000000366674	adrp	x1, 1627 ; 0x9c1000
0000000000366678	add	x1, x1, #0x48
000000000036667c	adrp	x2, -561 ; 0x135000
0000000000366680	add	x2, x2, #0x1c0
0000000000366684	mov	x0, x19
0000000000366688	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000036668c	brk	#0x1
0000000000366690	mov	x20, x0
0000000000366694	ldrsb	w8, [sp, #0x17]
0000000000366698	tbz	w8, #0x1f, 0x3666a4
000000000036669c	ldr	x0, [sp]
00000000003666a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003666a4	ldrsb	w8, [sp, #0x2f]
00000000003666a8	tbz	w8, #0x1f, 0x3666bc
00000000003666ac	ldr	x0, [sp, #0x18]
00000000003666b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003666b4	tbnz	w21, #0x0, 0x3666e4
00000000003666b8	b	0x3666fc
00000000003666bc	cbnz	w21, 0x3666e4
00000000003666c0	b	0x3666fc
00000000003666c4	mov	x20, x0
00000000003666c8	ldrsb	w8, [sp, #0x2f]
00000000003666cc	tbz	w8, #0x1f, 0x3666e4
00000000003666d0	ldr	x0, [sp, #0x18]
00000000003666d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003666d8	b	0x3666e4
00000000003666dc	b	0x3666f0
00000000003666e0	mov	x20, x0
00000000003666e4	mov	x0, x19
00000000003666e8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003666ec	b	0x3666fc
00000000003666f0	mov	x20, x0
00000000003666f4	mov	x0, x21
00000000003666f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003666fc	mov	x0, x20
0000000000366700	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXMLFontTableHandler::CDXMLFontTableHandler(XMLParser*, char const**)`

- **符号原名**：`__ZN21CDXMLFontTableHandlerC2EP9XMLParserPPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
00000000003664d4	stp	x20, x19, [sp, #-0x20]!
00000000003664d8	stp	x29, x30, [sp, #0x10]
00000000003664dc	add	x29, sp, #0x10
00000000003664e0	mov	x19, x0
00000000003664e4	adrp	x8, 1632 ; 0x9c6000
00000000003664e8	add	x8, x8, #0xc60
00000000003664ec	stp	x8, x1, [x0]
00000000003664f0	ldr	x8, [x1, #0xa0]
00000000003664f4	cbz	x8, 0x366550
00000000003664f8	ldr	x9, [x1, #0x98]
00000000003664fc	add	x8, x8, x9
0000000000366500	sub	x8, x8, #0x1
0000000000366504	ldr	x9, [x1, #0x80]
0000000000366508	lsr	x10, x8, #6
000000000036650c	and	x10, x10, #0x3fffffffffffff8
0000000000366510	ldr	x9, [x9, x10]
0000000000366514	and	x8, x8, #0x1ff
0000000000366518	ldr	x0, [x9, x8, lsl #3]
000000000036651c	cbz	x0, 0x366550
0000000000366520	adrp	x1, 1647 ; 0x9d5000
0000000000366524	add	x1, x1, #0x3e0
0000000000366528	adrp	x2, 1640 ; 0x9ce000
000000000036652c	add	x2, x2, #0x9f0
0000000000366530	mov	x3, #0x0
0000000000366534	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000366538	str	x0, [x19, #0x10]
000000000036653c	cbz	x0, 0x366554
0000000000366540	mov	x0, x19
0000000000366544	ldp	x29, x30, [sp, #0x10]
0000000000366548	ldp	x20, x19, [sp], #0x20
000000000036654c	ret
0000000000366550	str	xzr, [x19, #0x10]
0000000000366554	mov	w0, #0x10
0000000000366558	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000036655c	mov	x19, x0
0000000000366560	adrp	x1, 1473 ; 0x927000
0000000000366564	add	x1, x1, #0x26d ; literal pool for: "fonttable not contained in a document"
0000000000366568	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000036656c	adrp	x1, 1598 ; 0x9a4000
0000000000366570	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000366574	adrp	x2, 1598 ; 0x9a4000
0000000000366578	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036657c	mov	x0, x19
0000000000366580	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000366584	mov	x20, x0
0000000000366588	mov	x0, x19
000000000036658c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000366590	mov	x0, x20
0000000000366594	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


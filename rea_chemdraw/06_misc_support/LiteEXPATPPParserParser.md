# 类反汇编规范：`LiteEXPATPPParserParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LiteEXPATPPParserParser::AddSubElement(boost::shared_ptr<LiteXMLNode>&)` | 14 | Medium |
| `LiteEXPATPPParserParser::~LiteEXPATPPParserParser()` | 23 | Medium |
| `LiteEXPATPPParserParser::~LiteEXPATPPParserParser()` | 23 | Medium |
| `LiteEXPATPPParserParser::~LiteEXPATPPParserParser()` | 24 | Medium |
| `LiteEXPATPPParserParser::LiteEXPATPPParserParser(boost::shared_ptr<MacFileReference>)` | 20 | Medium |
| `LiteEXPATPPParserParser::LiteEXPATPPParserParser(boost::shared_ptr<MacFileReference>)` | 20 | Medium |
| `LiteEXPATPPParserParser::LiteEXPATPPParserParser()` | 6 | Medium |
| `LiteEXPATPPParserParser::LiteEXPATPPParserParser()` | 6 | Medium |
| `LiteEXPATPPParserParser::GetNthElement(int) const` | 10 | Medium |
| `LiteEXPATPPParserParser::GetAttributes(LiteXMLSink*)` | 1 | Trivial/Inline |
| `LiteEXPATPPParserParser::GetSubElements(LiteXMLSink*)` | 22 | Medium |
| `LiteEXPATPPParserParser::CountSubElements() const` | 4 | Trivial/Inline |
| `LiteEXPATPPParserParser::GetContent() const` | 3 | Trivial/Inline |
| `LiteEXPATPPParserParser::Valid() const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LiteEXPATPPParserParser::~LiteEXPATPPParserParser()`

- **符号原名**：`__ZN23LiteEXPATPPParserParserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000034ef0	sub	sp, sp, #0x30
0000000000034ef4	stp	x20, x19, [sp, #0x10]
0000000000034ef8	stp	x29, x30, [sp, #0x20]
0000000000034efc	add	x29, sp, #0x20
0000000000034f00	mov	x19, x0
0000000000034f04	adrp	x8, 1608 ; 0x67c000
0000000000034f08	add	x8, x8, #0x968
0000000000034f0c	mov	x9, x0
0000000000034f10	str	x8, [x9], #0x18
0000000000034f14	str	x9, [sp, #0x8]
0000000000034f18	add	x0, sp, #0x8
0000000000034f1c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000034f20	adrp	x8, 1652 ; 0x6a8000
0000000000034f24	add	x8, x8, #0x320
0000000000034f28	add	x8, x8, #0x10
0000000000034f2c	mov	x0, x19
0000000000034f30	str	x8, [x0], #0x10
0000000000034f34	bl	__ZN5boost6detail12shared_countD2Ev
0000000000034f38	mov	x0, x19
0000000000034f3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000034f40	ldp	x29, x30, [sp, #0x20]
0000000000034f44	ldp	x20, x19, [sp, #0x10]
0000000000034f48	add	sp, sp, #0x30
0000000000034f4c	ret
```

### `LiteEXPATPPParserParser::~LiteEXPATPPParserParser()`

- **符号原名**：`__ZN23LiteEXPATPPParserParserD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000034e38	sub	sp, sp, #0x30
0000000000034e3c	stp	x20, x19, [sp, #0x10]
0000000000034e40	stp	x29, x30, [sp, #0x20]
0000000000034e44	add	x29, sp, #0x20
0000000000034e48	mov	x19, x0
0000000000034e4c	adrp	x8, 1608 ; 0x67c000
0000000000034e50	add	x8, x8, #0x968
0000000000034e54	mov	x9, x0
0000000000034e58	str	x8, [x9], #0x18
0000000000034e5c	str	x9, [sp, #0x8]
0000000000034e60	add	x0, sp, #0x8
0000000000034e64	bl	__ZNSt3__16vectorIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000034e68	adrp	x8, 1652 ; 0x6a8000
0000000000034e6c	add	x8, x8, #0x320
0000000000034e70	add	x8, x8, #0x10
0000000000034e74	mov	x0, x19
0000000000034e78	str	x8, [x0], #0x10
0000000000034e7c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000034e80	mov	x0, x19
0000000000034e84	ldp	x29, x30, [sp, #0x20]
0000000000034e88	ldp	x20, x19, [sp, #0x10]
0000000000034e8c	add	sp, sp, #0x30
0000000000034e90	ret
```

### `LiteEXPATPPParserParser::~LiteEXPATPPParserParser()`

- **符号原名**：`__ZN23LiteEXPATPPParserParserD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000034e94	sub	sp, sp, #0x30
0000000000034e98	stp	x20, x19, [sp, #0x10]
0000000000034e9c	stp	x29, x30, [sp, #0x20]
0000000000034ea0	add	x29, sp, #0x20
0000000000034ea4	mov	x19, x0
0000000000034ea8	adrp	x8, 1608 ; 0x67c000
0000000000034eac	add	x8, x8, #0x968
0000000000034eb0	mov	x9, x0
0000000000034eb4	str	x8, [x9], #0x18
0000000000034eb8	str	x9, [sp, #0x8]
0000000000034ebc	add	x0, sp, #0x8
0000000000034ec0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000034ec4	adrp	x8, 1652 ; 0x6a8000
0000000000034ec8	add	x8, x8, #0x320
0000000000034ecc	add	x8, x8, #0x10
0000000000034ed0	mov	x0, x19
0000000000034ed4	str	x8, [x0], #0x10
0000000000034ed8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000034edc	mov	x0, x19
0000000000034ee0	ldp	x29, x30, [sp, #0x20]
0000000000034ee4	ldp	x20, x19, [sp, #0x10]
0000000000034ee8	add	sp, sp, #0x30
0000000000034eec	ret
```

### `LiteEXPATPPParserParser::GetSubElements(LiteXMLSink*)`

- **符号原名**：`__ZN23LiteEXPATPPParserParser14GetSubElementsEP11LiteXMLSink`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000003504c	stp	x22, x21, [sp, #-0x30]!
0000000000035050	stp	x20, x19, [sp, #0x10]
0000000000035054	stp	x29, x30, [sp, #0x20]
0000000000035058	add	x29, sp, #0x20
000000000003505c	ldp	x21, x8, [x0, #0x18]
0000000000035060	cmp	x21, x8
0000000000035064	b.eq	0x35094
0000000000035068	mov	x19, x1
000000000003506c	mov	x20, x0
0000000000035070	ldr	x8, [x19]
0000000000035074	ldr	x8, [x8, #0x10]
0000000000035078	mov	x0, x19
000000000003507c	mov	x1, x21
0000000000035080	blr	x8
0000000000035084	add	x21, x21, #0x10
0000000000035088	ldr	x8, [x20, #0x20]
000000000003508c	cmp	x21, x8
0000000000035090	b.ne	0x35070
0000000000035094	ldp	x29, x30, [sp, #0x20]
0000000000035098	ldp	x20, x19, [sp, #0x10]
000000000003509c	ldp	x22, x21, [sp], #0x30
00000000000350a0	ret
```

### `LiteEXPATPPParserParser::LiteEXPATPPParserParser(boost::shared_ptr<MacFileReference>)`

- **符号原名**：`__ZN23LiteEXPATPPParserParserC2EN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000034f50	stp	x20, x19, [sp, #-0x20]!
0000000000034f54	stp	x29, x30, [sp, #0x10]
0000000000034f58	add	x29, sp, #0x10
0000000000034f5c	mov	x19, x0
0000000000034f60	adrp	x8, 1652 ; 0x6a8000
0000000000034f64	add	x8, x8, #0x320
0000000000034f68	add	x8, x8, #0x10
0000000000034f6c	str	x8, [x0]
0000000000034f70	str	xzr, [x0, #0x10]
0000000000034f74	str	xzr, [x0, #0x8]!
0000000000034f78	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
0000000000034f7c	adrp	x8, 1608 ; 0x67c000
0000000000034f80	add	x8, x8, #0x968
0000000000034f84	str	x8, [x19]
0000000000034f88	stp	xzr, xzr, [x19, #0x20]
0000000000034f8c	str	xzr, [x19, #0x18]
0000000000034f90	mov	x0, x19
0000000000034f94	ldp	x29, x30, [sp, #0x10]
0000000000034f98	ldp	x20, x19, [sp], #0x20
0000000000034f9c	ret
```

### `LiteEXPATPPParserParser::LiteEXPATPPParserParser(boost::shared_ptr<MacFileReference>)`

- **符号原名**：`__ZN23LiteEXPATPPParserParserC1EN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000034fa0	stp	x20, x19, [sp, #-0x20]!
0000000000034fa4	stp	x29, x30, [sp, #0x10]
0000000000034fa8	add	x29, sp, #0x10
0000000000034fac	mov	x19, x0
0000000000034fb0	adrp	x8, 1652 ; 0x6a8000
0000000000034fb4	add	x8, x8, #0x320
0000000000034fb8	add	x8, x8, #0x10
0000000000034fbc	str	x8, [x0]
0000000000034fc0	str	xzr, [x0, #0x10]
0000000000034fc4	str	xzr, [x0, #0x8]!
0000000000034fc8	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
0000000000034fcc	adrp	x8, 1608 ; 0x67c000
0000000000034fd0	add	x8, x8, #0x968
0000000000034fd4	str	x8, [x19]
0000000000034fd8	stp	xzr, xzr, [x19, #0x20]
0000000000034fdc	str	xzr, [x19, #0x18]
0000000000034fe0	mov	x0, x19
0000000000034fe4	ldp	x29, x30, [sp, #0x10]
0000000000034fe8	ldp	x20, x19, [sp], #0x20
0000000000034fec	ret
```

### `LiteEXPATPPParserParser::AddSubElement(boost::shared_ptr<LiteXMLNode>&)`

- **符号原名**：`__ZN23LiteEXPATPPParserParser13AddSubElementERN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000000346b4	ldp	x8, x9, [x0, #0x20]
00000000000346b8	cmp	x8, x9
00000000000346bc	b.eq	0x346e4
00000000000346c0	ldp	x10, x9, [x1]
00000000000346c4	stp	x10, x9, [x8]
00000000000346c8	cbz	x9, 0x346d8
00000000000346cc	add	x9, x9, #0x8
00000000000346d0	mov	w10, #0x1
00000000000346d4	ldadd	w10, w9, [x9]
00000000000346d8	add	x8, x8, #0x10
00000000000346dc	str	x8, [x0, #0x20]
00000000000346e0	ret
00000000000346e4	add	x0, x0, #0x18
00000000000346e8	b	__ZNSt3__16vectorIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
```

### `LiteEXPATPPParserParser::GetNthElement(int) const`

- **符号原名**：`__ZNK23LiteEXPATPPParserParser13GetNthElementEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000035020	stp	xzr, xzr, [x8]
0000000000035024	sxtw	x9, w1
0000000000035028	ldp	x10, x11, [x0, #0x18]
000000000003502c	sub	x11, x11, x10
0000000000035030	cmp	x9, x11, asr #4
0000000000035034	b.hs	0x35044
0000000000035038	add	x1, x10, x9, lsl #4
000000000003503c	mov	x0, x8
0000000000035040	b	__ZN5boost10shared_ptrI11LiteXMLNodeEaSERKS2_
0000000000035044	ret
```

### `LiteEXPATPPParserParser::LiteEXPATPPParserParser()`

- **符号原名**：`__ZN23LiteEXPATPPParserParserC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
0000000000034ff0	adrp	x8, 1608 ; 0x67c000
0000000000034ff4	add	x8, x8, #0x968
0000000000034ff8	stp	x8, xzr, [x0]
0000000000034ffc	stp	xzr, xzr, [x0, #0x10]
0000000000035000	stp	xzr, xzr, [x0, #0x20]
0000000000035004	ret
```

### `LiteEXPATPPParserParser::LiteEXPATPPParserParser()`

- **符号原名**：`__ZN23LiteEXPATPPParserParserC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
0000000000035008	adrp	x8, 1607 ; 0x67c000
000000000003500c	add	x8, x8, #0x968
0000000000035010	stp	x8, xzr, [x0]
0000000000035014	stp	xzr, xzr, [x0, #0x10]
0000000000035018	stp	xzr, xzr, [x0, #0x20]
000000000003501c	ret
```


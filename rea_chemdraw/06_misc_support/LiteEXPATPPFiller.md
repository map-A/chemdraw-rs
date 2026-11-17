# 类反汇编规范：`LiteEXPATPPFiller`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LiteEXPATPPFiller::LiteEXPATPPFiller(LiteEXPATPPParserParser*)` | 16 | Medium |
| `LiteEXPATPPFiller::LiteEXPATPPFiller(LiteEXPATPPParserParser*)` | 16 | Medium |
| `LiteEXPATPPFiller::startElement(char const*, char const**)` | 136 | Complex |
| `LiteEXPATPPFiller::endElement(char const*)` | 5 | Medium |
| `LiteEXPATPPFiller::charData(char const*, int)` | 61 | Complex |
| `LiteEXPATPPFiller::processingInstruction(char const*, char const*)` | 1 | Trivial/Inline |
| `LiteEXPATPPFiller::defaultHandler(char const*, int)` | 1 | Trivial/Inline |
| `LiteEXPATPPFiller::notStandaloneHandler()` | 1 | Trivial/Inline |
| `LiteEXPATPPFiller::unparsedEntityDecl(char const*, char const*, char const*, char const*, char const*)` | 1 | Trivial/Inline |
| `LiteEXPATPPFiller::notationDecl(char const*, char const*, char const*, char const*)` | 1 | Trivial/Inline |
| `LiteEXPATPPFiller::startNamespace(char const*, char const*)` | 1 | Trivial/Inline |
| `LiteEXPATPPFiller::endNamespace(char const*)` | 1 | Trivial/Inline |
| `LiteEXPATPPFiller::~LiteEXPATPPFiller()` | 12 | Medium |
| `LiteEXPATPPFiller::~LiteEXPATPPFiller()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LiteEXPATPPFiller::startElement(char const*, char const**)`

- **符号原名**：`__ZN17LiteEXPATPPFiller12startElementEPKcPS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：136 行

```asm
0000000000034434	sub	sp, sp, #0xa0
0000000000034438	stp	x22, x21, [sp, #0x70]
000000000003443c	stp	x20, x19, [sp, #0x80]
0000000000034440	stp	x29, x30, [sp, #0x90]
0000000000034444	add	x29, sp, #0x90
0000000000034448	mov	x21, x2
000000000003444c	mov	x19, x0
0000000000034450	sub	x0, x29, #0x38
0000000000034454	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000034458	mov	w0, #0x98
000000000003445c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000034460	mov	x20, x0
0000000000034464	ldr	x0, [x19, #0x18]
0000000000034468	ldr	x8, [x0]
000000000003446c	ldr	x9, [x8, #0x48]
0000000000034470	add	x8, sp, #0x48
0000000000034474	blr	x9
0000000000034478	add	x22, sp, #0x48
000000000003447c	add	x1, sp, #0x48
0000000000034480	sub	x2, x29, #0x38
0000000000034484	mov	x0, x20
0000000000034488	bl	__ZN21LiteEXPATPPParserNodeC2EN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE
000000000003448c	add	x0, x22, #0x8
0000000000034490	bl	__ZN5boost6detail12shared_countD2Ev
0000000000034494	add	x0, sp, #0x38
0000000000034498	mov	x1, x20
000000000003449c	bl	__ZN5boost10shared_ptrI11LiteXMLNodeEC2I21LiteEXPATPPParserNodeEEPT_
00000000000344a0	ldr	x1, [x21]
00000000000344a4	cbz	x1, 0x344f8
00000000000344a8	add	x21, x21, #0x10
00000000000344ac	add	x0, sp, #0x20
00000000000344b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000344b4	ldur	x1, [x21, #-0x8]
00000000000344b8	add	x0, sp, #0x8
00000000000344bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000344c0	add	x1, sp, #0x20
00000000000344c4	add	x2, sp, #0x8
00000000000344c8	mov	x0, x20
00000000000344cc	bl	__ZN21LiteEXPATPPParserNode12AddAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000000344d0	ldrsb	w8, [sp, #0x1f]
00000000000344d4	tbz	w8, #0x1f, 0x344e0
00000000000344d8	ldr	x0, [sp, #0x8]
00000000000344dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000344e0	ldrsb	w8, [sp, #0x37]
00000000000344e4	tbz	w8, #0x1f, 0x344f0
00000000000344e8	ldr	x0, [sp, #0x20]
00000000000344ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000344f0	ldr	x1, [x21], #0x10
00000000000344f4	cbnz	x1, 0x344ac
00000000000344f8	ldr	x8, [x19, #0x48]
00000000000344fc	cbz	x8, 0x34574
0000000000034500	ldr	x9, [x19, #0x40]
0000000000034504	add	x8, x8, x9
0000000000034508	sub	x8, x8, #0x1
000000000003450c	ldr	x9, [x19, #0x28]
0000000000034510	lsr	x10, x8, #5
0000000000034514	and	x10, x10, #0x7fffffffffffff8
0000000000034518	ldr	x9, [x9, x10]
000000000003451c	add	x8, x9, w8, uxtb #4
0000000000034520	ldr	x21, [x8]
0000000000034524	str	x21, [sp, #0x20]
0000000000034528	add	x9, sp, #0x20
000000000003452c	add	x20, x9, #0x8
0000000000034530	ldr	x8, [x8, #0x8]
0000000000034534	str	x8, [sp, #0x28]
0000000000034538	cbz	x8, 0x34548
000000000003453c	add	x8, x8, #0x8
0000000000034540	mov	w9, #0x1
0000000000034544	ldadd	w9, w8, [x8]
0000000000034548	cbz	x21, 0x34568
000000000003454c	add	x0, x21, #0x80
0000000000034550	adrp	x1, 1504 ; 0x614000
0000000000034554	add	x1, x1, #0xcff ; literal pool for: ""
0000000000034558	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000003455c	add	x1, sp, #0x38
0000000000034560	mov	x0, x21
0000000000034564	bl	__ZN21LiteEXPATPPParserNode13AddSubElementERN5boost10shared_ptrI11LiteXMLNodeEE
0000000000034568	mov	x0, x20
000000000003456c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000034570	b	0x34580
0000000000034574	ldr	x0, [x19, #0x18]
0000000000034578	add	x1, sp, #0x38
000000000003457c	bl	__ZN23LiteEXPATPPParserParser13AddSubElementERN5boost10shared_ptrI11LiteXMLNodeEE
0000000000034580	add	x0, x19, #0x20
0000000000034584	add	x19, sp, #0x38
0000000000034588	add	x1, sp, #0x38
000000000003458c	bl	__ZNSt3__15dequeIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEE9push_backERKS4_
0000000000034590	add	x0, x19, #0x8
0000000000034594	bl	__ZN5boost6detail12shared_countD2Ev
0000000000034598	ldursb	w8, [x29, #-0x21]
000000000003459c	tbz	w8, #0x1f, 0x345a8
00000000000345a0	ldur	x0, [x29, #-0x38]
00000000000345a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000345a8	ldp	x29, x30, [sp, #0x90]
00000000000345ac	ldp	x20, x19, [sp, #0x80]
00000000000345b0	ldp	x22, x21, [sp, #0x70]
00000000000345b4	add	sp, sp, #0xa0
00000000000345b8	ret
00000000000345bc	mov	x19, x0
00000000000345c0	mov	x0, x20
00000000000345c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000345c8	b	0x34630
00000000000345cc	b	0x345f0
00000000000345d0	mov	x19, x0
00000000000345d4	add	x0, x22, #0x8
00000000000345d8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000345dc	b	0x345e4
00000000000345e0	mov	x19, x0
00000000000345e4	mov	x0, x20
00000000000345e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000345ec	b	0x3463c
00000000000345f0	mov	x19, x0
00000000000345f4	b	0x3463c
00000000000345f8	b	0x3462c
00000000000345fc	mov	x19, x0
0000000000034600	ldrsb	w8, [sp, #0x1f]
0000000000034604	tbz	w8, #0x1f, 0x34618
0000000000034608	ldr	x0, [sp, #0x8]
000000000003460c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000034610	b	0x34618
0000000000034614	mov	x19, x0
0000000000034618	ldrsb	w8, [sp, #0x37]
000000000003461c	tbz	w8, #0x1f, 0x34630
0000000000034620	ldr	x0, [sp, #0x20]
0000000000034624	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000034628	b	0x34630
000000000003462c	mov	x19, x0
0000000000034630	add	x8, sp, #0x38
0000000000034634	add	x0, x8, #0x8
0000000000034638	bl	__ZN5boost6detail12shared_countD2Ev
000000000003463c	ldursb	w8, [x29, #-0x21]
0000000000034640	tbz	w8, #0x1f, 0x3464c
0000000000034644	ldur	x0, [x29, #-0x38]
0000000000034648	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003464c	mov	x0, x19
0000000000034650	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LiteEXPATPPFiller::charData(char const*, int)`

- **符号原名**：`__ZN17LiteEXPATPPFiller8charDataEPKci`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000034748	sub	sp, sp, #0x60
000000000003474c	stp	x22, x21, [sp, #0x30]
0000000000034750	stp	x20, x19, [sp, #0x40]
0000000000034754	stp	x29, x30, [sp, #0x50]
0000000000034758	add	x29, sp, #0x50
000000000003475c	mov	x21, x2
0000000000034760	mov	x20, x1
0000000000034764	mov	x19, x0
0000000000034768	bl	__ZN7expatpp8charDataEPKci
000000000003476c	cmp	w21, #0x1
0000000000034770	b.lt	0x347fc
0000000000034774	ldr	x8, [x19, #0x48]
0000000000034778	cbz	x8, 0x347fc
000000000003477c	ldr	x9, [x19, #0x40]
0000000000034780	add	x8, x8, x9
0000000000034784	sub	x8, x8, #0x1
0000000000034788	ldr	x9, [x19, #0x28]
000000000003478c	lsr	x10, x8, #5
0000000000034790	and	x10, x10, #0x7fffffffffffff8
0000000000034794	ldr	x9, [x9, x10]
0000000000034798	add	x8, x9, w8, uxtb #4
000000000003479c	ldr	x22, [x8]
00000000000347a0	str	x22, [sp, #0x20]
00000000000347a4	add	x9, sp, #0x20
00000000000347a8	add	x19, x9, #0x8
00000000000347ac	ldr	x8, [x8, #0x8]
00000000000347b0	str	x8, [sp, #0x28]
00000000000347b4	cbz	x8, 0x347c4
00000000000347b8	add	x8, x8, #0x8
00000000000347bc	mov	w9, #0x1
00000000000347c0	ldadd	w9, w8, [x8]
00000000000347c4	cbz	x22, 0x347f4
00000000000347c8	mov	w2, w21
00000000000347cc	add	x0, sp, #0x8
00000000000347d0	mov	x1, x20
00000000000347d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000000347d8	add	x1, sp, #0x8
00000000000347dc	mov	x0, x22
00000000000347e0	bl	__ZN21LiteEXPATPPParserNode13AppendContentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000347e4	ldrsb	w8, [sp, #0x1f]
00000000000347e8	tbz	w8, #0x1f, 0x347f4
00000000000347ec	ldr	x0, [sp, #0x8]
00000000000347f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000347f4	mov	x0, x19
00000000000347f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000347fc	ldp	x29, x30, [sp, #0x50]
0000000000034800	ldp	x20, x19, [sp, #0x40]
0000000000034804	ldp	x22, x21, [sp, #0x30]
0000000000034808	add	sp, sp, #0x60
000000000003480c	ret
0000000000034810	mov	x20, x0
0000000000034814	ldrsb	w8, [sp, #0x1f]
0000000000034818	tbz	w8, #0x1f, 0x3482c
000000000003481c	ldr	x0, [sp, #0x8]
0000000000034820	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000034824	b	0x3482c
0000000000034828	mov	x20, x0
000000000003482c	mov	x0, x19
0000000000034830	bl	__ZN5boost6detail12shared_countD2Ev
0000000000034834	mov	x0, x20
0000000000034838	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LiteEXPATPPFiller::LiteEXPATPPFiller(LiteEXPATPPParserParser*)`

- **符号原名**：`__ZN17LiteEXPATPPFillerC2EP23LiteEXPATPPParserParser`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000343b4	stp	x20, x19, [sp, #-0x20]!
00000000000343b8	stp	x29, x30, [sp, #0x10]
00000000000343bc	add	x29, sp, #0x10
00000000000343c0	mov	x19, x1
00000000000343c4	mov	w1, #0x1
00000000000343c8	bl	__ZN7expatppC2Eb
00000000000343cc	adrp	x8, 1608 ; 0x67c000
00000000000343d0	add	x8, x8, #0x7f0
00000000000343d4	str	x8, [x0]
00000000000343d8	str	x19, [x0, #0x18]
00000000000343dc	movi.2d	v0, #0000000000000000
00000000000343e0	stp	q0, q0, [x0, #0x20]
00000000000343e4	str	q0, [x0, #0x40]
00000000000343e8	ldp	x29, x30, [sp, #0x10]
00000000000343ec	ldp	x20, x19, [sp], #0x20
00000000000343f0	ret
```

### `LiteEXPATPPFiller::LiteEXPATPPFiller(LiteEXPATPPParserParser*)`

- **符号原名**：`__ZN17LiteEXPATPPFillerC1EP23LiteEXPATPPParserParser`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000343f4	stp	x20, x19, [sp, #-0x20]!
00000000000343f8	stp	x29, x30, [sp, #0x10]
00000000000343fc	add	x29, sp, #0x10
0000000000034400	mov	x19, x1
0000000000034404	mov	w1, #0x1
0000000000034408	bl	__ZN7expatppC2Eb
000000000003440c	adrp	x8, 1608 ; 0x67c000
0000000000034410	add	x8, x8, #0x7f0
0000000000034414	str	x8, [x0]
0000000000034418	str	x19, [x0, #0x18]
000000000003441c	movi.2d	v0, #0000000000000000
0000000000034420	stp	q0, q0, [x0, #0x20]
0000000000034424	str	q0, [x0, #0x40]
0000000000034428	ldp	x29, x30, [sp, #0x10]
000000000003442c	ldp	x20, x19, [sp], #0x20
0000000000034430	ret
```

### `LiteEXPATPPFiller::~LiteEXPATPPFiller()`

- **符号原名**：`__ZN17LiteEXPATPPFillerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000035484	stp	x20, x19, [sp, #-0x20]!
0000000000035488	stp	x29, x30, [sp, #0x10]
000000000003548c	add	x29, sp, #0x10
0000000000035490	mov	x19, x0
0000000000035494	adrp	x8, 1607 ; 0x67c000
0000000000035498	add	x8, x8, #0x7f0
000000000003549c	str	x8, [x0], #0x20
00000000000354a0	bl	__ZNSt3__15dequeIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEED2B8ue170006Ev
00000000000354a4	mov	x0, x19
00000000000354a8	bl	__ZN7expatppD2Ev
00000000000354ac	ldp	x29, x30, [sp, #0x10]
00000000000354b0	ldp	x20, x19, [sp], #0x20
00000000000354b4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `LiteEXPATPPFiller::~LiteEXPATPPFiller()`

- **符号原名**：`__ZN17LiteEXPATPPFillerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000003533c	stp	x20, x19, [sp, #-0x20]!
0000000000035340	stp	x29, x30, [sp, #0x10]
0000000000035344	add	x29, sp, #0x10
0000000000035348	mov	x19, x0
000000000003534c	adrp	x8, 1607 ; 0x67c000
0000000000035350	add	x8, x8, #0x7f0
0000000000035354	str	x8, [x0], #0x20
0000000000035358	bl	__ZNSt3__15dequeIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEED2B8ue170006Ev
000000000003535c	mov	x0, x19
0000000000035360	ldp	x29, x30, [sp, #0x10]
0000000000035364	ldp	x20, x19, [sp], #0x20
0000000000035368	b	__ZN7expatppD2Ev
```

### `LiteEXPATPPFiller::endElement(char const*)`

- **符号原名**：`__ZN17LiteEXPATPPFiller10endElementEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000034734	ldr	x8, [x0, #0x48]
0000000000034738	cbz	x8, 0x34744
000000000003473c	add	x0, x0, #0x20
0000000000034740	b	__ZNSt3__15dequeIN5boost10shared_ptrI11LiteXMLNodeEENS_9allocatorIS4_EEE8pop_backEv
0000000000034744	ret
```


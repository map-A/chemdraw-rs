# 类反汇编规范：`CommandHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CommandHandler::CommandHandler(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, EnableStatus (*)(EnableVisitor*), SelectionResult (*)(EnableVisitor*, unsigned int, EnableStatus))` | 52 | Complex |
| `CommandHandler::CommandHandler(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, EnableStatus (*)(EnableVisitor*), SelectionResult (*)(EnableVisitor*, unsigned int, EnableStatus))` | 1 | Trivial/Inline |
| `CommandHandler::~CommandHandler()` | 19 | Medium |
| `CommandHandler::~CommandHandler()` | 1 | Trivial/Inline |
| `CommandHandler::~CommandHandler()` | 5 | Medium |
| `CommandHandler::SGetLastCommand()` | 3 | Trivial/Inline |
| `CommandHandler::SGetLastCommandString()` | 3 | Trivial/Inline |
| `CommandHandler::SLastCommandEnabled()` | 50 | Complex |
| `CommandHandler::SSetLastCommand(unsigned int)` | 152 | Complex |
| `CommandHandler::SetLastCommand()` | 7 | Medium |
| `CommandHandler::Execute(CdSelection const&)` | 23 | Medium |
| `CommandHandler::GetDocSelection(DocumentMac*)` | 60 | Complex |
| `CommandHandler::GetDocTitleBeingEdited(DocumentMac*)` | 23 | Medium |
| `CommandHandler::GetPageSelection(Page*)` | 54 | Complex |
| `CommandHandler::GetPageDoc(Page*)` | 15 | Medium |
| `CommandHandler::Execute()` | 2 | Trivial/Inline |
| `CommandHandler::Execute(DocumentMac*)` | 17 | Medium |
| `CommandHandler::Execute(CdToolBar*)` | 4 | Trivial/Inline |
| `CommandHandler::Execute(Page*)` | 12 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CommandHandler::SSetLastCommand(unsigned int)`

- **符号原名**：`__ZN14CommandHandler15SSetLastCommandEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：152 行

```asm
00000000000e1088	sub	sp, sp, #0x60
00000000000e108c	stp	x22, x21, [sp, #0x30]
00000000000e1090	stp	x20, x19, [sp, #0x40]
00000000000e1094	stp	x29, x30, [sp, #0x50]
00000000000e1098	add	x29, sp, #0x50
00000000000e109c	cmp	w0, #0x38
00000000000e10a0	b.eq	0xe129c
00000000000e10a4	mov	x19, x0
00000000000e10a8	mov	w8, #0x6c6c
00000000000e10ac	movk	w8, #0x7361, lsl #16
00000000000e10b0	cmp	w0, w8
00000000000e10b4	b.eq	0xe129c
00000000000e10b8	adrp	x21, 1513 ; 0x6ca000
00000000000e10bc	ldr	w8, [x21, #0xfc8]
00000000000e10c0	cmp	w8, w19
00000000000e10c4	b.eq	0xe129c
00000000000e10c8	str	w19, [x21, #0xfc8]
00000000000e10cc	adrp	x20, 1513 ; 0x6ca000
00000000000e10d0	ldr	x0, [x20, #0xfd0]
00000000000e10d4	cbz	x0, 0xe10dc
00000000000e10d8	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000000e10dc	adrp	x8, 1487 ; 0x6b0000
00000000000e10e0	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000000e10e4	str	x8, [x20, #0xfd0]
00000000000e10e8	bl	__ZN14ToolbarContext7Context11SHasContextEv
00000000000e10ec	cbz	w0, 0xe129c
00000000000e10f0	ldr	w8, [x21, #0xfc8]
00000000000e10f4	mov	w9, #0xf3
00000000000e10f8	mov	w10, #0xf4
00000000000e10fc	mov	w11, #0x7079
00000000000e1100	movk	w11, #0x636f, lsl #16
00000000000e1104	cmp	w8, #0x2c0
00000000000e1108	csel	w11, w8, w11, ne
00000000000e110c	cmp	w8, #0x2c2
00000000000e1110	csel	w10, w10, w11, eq
00000000000e1114	cmp	w8, #0x2c3
00000000000e1118	csel	w0, w9, w10, eq
00000000000e111c	bl	__ZN14ToolbarContext7Command22SGetUserViewableStringEj
00000000000e1120	str	x0, [x20, #0xfd0]
00000000000e1124	cbz	x0, 0xe112c
00000000000e1128	bl	0x5728cc ; symbol stub for: _CFRetain
00000000000e112c	cbz	w19, 0xe1194
00000000000e1130	bl	__ZN14CommandHandler19SLastCommandEnabledEv
00000000000e1134	tbz	w0, #0x0, 0xe11b0
00000000000e1138	sub	w8, w19, #0x2c0
00000000000e113c	cmp	w8, #0x3
00000000000e1140	b.hi	0xe11d8
00000000000e1144	mov	w19, #0x7079
00000000000e1148	movk	w19, #0x636f, lsl #16
00000000000e114c	adrp	x9, 1194 ; 0x58b000
00000000000e1150	add	x9, x9, #0x168
00000000000e1154	adr	x10, #16
00000000000e1158	ldrb	w11, [x9, x8]
00000000000e115c	add	x10, x10, x11, lsl #2
00000000000e1160	br	x10
00000000000e1164	adrp	x1, 1335 ; 0x618000
00000000000e1168	add	x1, x1, #0x11e ; literal pool for: "MenuItem_FakeMove"
00000000000e116c	add	x0, sp, #0x10
00000000000e1170	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e1174	add	x0, sp, #0x10
00000000000e1178	bl	__ZN14ToolbarContext7Context17SGetLocalizedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000e117c	mov	x19, x0
00000000000e1180	ldrsb	w8, [sp, #0x27]
00000000000e1184	tbz	w8, #0x1f, 0xe11e4
00000000000e1188	ldr	x0, [sp, #0x10]
00000000000e118c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e1190	b	0xe11e4
00000000000e1194	adrp	x1, 1335 ; 0x618000
00000000000e1198	add	x1, x1, #0x102 ; literal pool for: "MenuItem_Repeat_Unavailable"
00000000000e119c	add	x0, sp, #0x10
00000000000e11a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e11a4	add	x0, sp, #0x10
00000000000e11a8	bl	__ZN14ToolbarContext7Context17SGetLocalizedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000e11ac	b	0xe1258
00000000000e11b0	adrp	x1, 1335 ; 0x618000
00000000000e11b4	add	x1, x1, #0x102 ; literal pool for: "MenuItem_Repeat_Unavailable"
00000000000e11b8	add	x0, sp, #0x10
00000000000e11bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e11c0	add	x0, sp, #0x10
00000000000e11c4	bl	__ZN14ToolbarContext7Context17SGetLocalizedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000e11c8	b	0xe1258
00000000000e11cc	mov	w19, #0xf4
00000000000e11d0	b	0xe11d8
00000000000e11d4	mov	w19, #0xf3
00000000000e11d8	mov	x0, x19
00000000000e11dc	bl	__ZN14ToolbarContext7Command22SGetUserViewableStringEj
00000000000e11e0	mov	x19, x0
00000000000e11e4	cbz	x19, 0xe1240
00000000000e11e8	mov	x0, x19
00000000000e11ec	bl	0x572950 ; symbol stub for: _CFStringGetLength
00000000000e11f0	cbz	x0, 0xe1240
00000000000e11f4	adrp	x1, 1335 ; 0x618000
00000000000e11f8	add	x1, x1, #0x130 ; literal pool for: "MenuItem_RepeatPrefix"
00000000000e11fc	add	x0, sp, #0x10
00000000000e1200	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e1204	add	x0, sp, #0x10
00000000000e1208	bl	__ZN14ToolbarContext7Context17SGetLocalizedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000e120c	mov	x20, x0
00000000000e1210	ldrsb	w8, [sp, #0x27]
00000000000e1214	tbz	w8, #0x1f, 0xe1220
00000000000e1218	ldr	x0, [sp, #0x10]
00000000000e121c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e1220	cbz	x20, 0xe12b0
00000000000e1224	stp	x20, x19, [sp]
00000000000e1228	adrp	x2, 1488 ; 0x6b1000
00000000000e122c	add	x2, x2, #0x738 ; Objc cfstring ref: @"bad cfstring ref"
00000000000e1230	mov	x0, #0x0
00000000000e1234	mov	x1, #0x0
00000000000e1238	bl	0x572944 ; symbol stub for: _CFStringCreateWithFormat
00000000000e123c	b	0xe12b4
00000000000e1240	adrp	x1, 1335 ; 0x618000
00000000000e1244	add	x1, x1, #0x102 ; literal pool for: "MenuItem_Repeat_Unavailable"
00000000000e1248	add	x0, sp, #0x10
00000000000e124c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e1250	add	x0, sp, #0x10
00000000000e1254	bl	__ZN14ToolbarContext7Context17SGetLocalizedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000e1258	mov	x19, x0
00000000000e125c	str	x0, [sp, #0x28]
00000000000e1260	ldrsb	w8, [sp, #0x27]
00000000000e1264	tbz	w8, #0x1f, 0xe1270
00000000000e1268	ldr	x0, [sp, #0x10]
00000000000e126c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e1270	cbz	x19, 0xe127c
00000000000e1274	mov	x0, x19
00000000000e1278	bl	0x5728cc ; symbol stub for: _CFRetain
00000000000e127c	adrp	x0, 1579 ; 0x70c000
00000000000e1280	add	x0, x0, #0x8c0
00000000000e1284	bl	__ZNK14ToolbarContext19DataSourceInstaller13GetDataSourceEv
00000000000e1288	add	x1, sp, #0x28
00000000000e128c	bl	__ZN14ToolbarContext17StatusBroadcaster17SSetSourcedStringEjRKPK10__CFString
00000000000e1290	ldr	x0, [sp, #0x28]
00000000000e1294	cbz	x0, 0xe129c
00000000000e1298	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000000e129c	ldp	x29, x30, [sp, #0x50]
00000000000e12a0	ldp	x20, x19, [sp, #0x40]
00000000000e12a4	ldp	x22, x21, [sp, #0x30]
00000000000e12a8	add	sp, sp, #0x60
00000000000e12ac	ret
00000000000e12b0	mov	x0, #0x0
00000000000e12b4	str	x0, [sp, #0x28]
00000000000e12b8	b	0xe127c
00000000000e12bc	b	0xe12cc
00000000000e12c0	b	0xe12cc
00000000000e12c4	b	0xe12cc
00000000000e12c8	b	0xe12cc
00000000000e12cc	mov	x19, x0
00000000000e12d0	ldrsb	w8, [sp, #0x27]
00000000000e12d4	tbz	w8, #0x1f, 0xe12e0
00000000000e12d8	ldr	x0, [sp, #0x10]
00000000000e12dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e12e0	mov	x0, x19
00000000000e12e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CommandHandler::GetDocSelection(DocumentMac*)`

- **符号原名**：`__ZN14CommandHandler15GetDocSelectionEP11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000000e1360	stp	x20, x19, [sp, #-0x20]!
00000000000e1364	stp	x29, x30, [sp, #0x10]
00000000000e1368	add	x29, sp, #0x10
00000000000e136c	mov	x19, x1
00000000000e1370	bl	__Z18GetContextMenuPagev
00000000000e1374	cbz	x0, 0xe1384
00000000000e1378	bl	__Z18GetContextMenuPagev
00000000000e137c	add	x0, x0, #0x2b8
00000000000e1380	b	0xe13d4
00000000000e1384	cbnz	x19, 0xe1394
00000000000e1388	bl	__Z13FrontDocumentv
00000000000e138c	mov	x19, x0
00000000000e1390	cbz	x0, 0xe13bc
00000000000e1394	mov	x0, x19
00000000000e1398	bl	__ZNK12DocumentBase11LassoedOnlyEv
00000000000e139c	bl	__ZNK13CdLassoedOnly14GetPageOfLassoEv
00000000000e13a0	cbz	x0, 0xe13ac
00000000000e13a4	add	x0, x0, #0x7e0
00000000000e13a8	b	0xe13d4
00000000000e13ac	mov	x0, x19
00000000000e13b0	ldp	x29, x30, [sp, #0x10]
00000000000e13b4	ldp	x20, x19, [sp], #0x20
00000000000e13b8	b	__ZNK12DocumentBase11LassoedOnlyEv
00000000000e13bc	adrp	x8, 1519 ; 0x6d0000
00000000000e13c0	add	x8, x8, #0x1e8
00000000000e13c4	ldaprb	w8, [x8]
00000000000e13c8	tbz	w8, #0x0, 0xe13e0
00000000000e13cc	adrp	x0, 1518 ; 0x6cf000
00000000000e13d0	add	x0, x0, #0xf88
00000000000e13d4	ldp	x29, x30, [sp, #0x10]
00000000000e13d8	ldp	x20, x19, [sp], #0x20
00000000000e13dc	ret
00000000000e13e0	adrp	x0, 1519 ; 0x6d0000
00000000000e13e4	add	x0, x0, #0x1e8
00000000000e13e8	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000000e13ec	cbz	w0, 0xe13cc
00000000000e13f0	adrp	x0, 1518 ; 0x6cf000
00000000000e13f4	add	x0, x0, #0xf88
00000000000e13f8	mov	x1, #0x0
00000000000e13fc	mov	w2, #0x0
00000000000e1400	bl	__ZN13CdLassoedOnlyC1EPK4Pageb
00000000000e1404	adrp	x0, 0 ; 0xe1000
00000000000e1408	add	x0, x0, #0x450
00000000000e140c	adrp	x19, 1518 ; 0x6cf000
00000000000e1410	add	x19, x19, #0xf88
00000000000e1414	adrp	x2, -225 ; 0x0
00000000000e1418	add	x2, x2, #0x0
00000000000e141c	mov	x1, x19
00000000000e1420	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000000e1424	adrp	x0, 1519 ; 0x6d0000
00000000000e1428	add	x0, x0, #0x1e8
00000000000e142c	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000000e1430	mov	x0, x19
00000000000e1434	b	0xe13d4
00000000000e1438	mov	x19, x0
00000000000e143c	adrp	x0, 1519 ; 0x6d0000
00000000000e1440	add	x0, x0, #0x1e8
00000000000e1444	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
00000000000e1448	mov	x0, x19
00000000000e144c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CommandHandler::GetPageSelection(Page*)`

- **符号原名**：`__ZN14CommandHandler16GetPageSelectionEP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000000e14ec	stp	x20, x19, [sp, #-0x20]!
00000000000e14f0	stp	x29, x30, [sp, #0x10]
00000000000e14f4	add	x29, sp, #0x10
00000000000e14f8	cbz	x1, 0xe1504
00000000000e14fc	add	x0, x1, #0x2b8
00000000000e1500	b	0xe1514
00000000000e1504	bl	__Z18GetContextMenuPagev
00000000000e1508	cbz	x0, 0xe1520
00000000000e150c	bl	__Z18GetContextMenuPagev
00000000000e1510	add	x0, x0, #0x2b8
00000000000e1514	ldp	x29, x30, [sp, #0x10]
00000000000e1518	ldp	x20, x19, [sp], #0x20
00000000000e151c	ret
00000000000e1520	bl	__Z13FrontDocumentv
00000000000e1524	cbz	x0, 0xe1538
00000000000e1528	bl	__Z13FrontDocumentv
00000000000e152c	ldp	x29, x30, [sp, #0x10]
00000000000e1530	ldp	x20, x19, [sp], #0x20
00000000000e1534	b	__ZNK12DocumentBase11LassoedOnlyEv
00000000000e1538	adrp	x8, 1519 ; 0x6d0000
00000000000e153c	add	x8, x8, #0x450
00000000000e1540	ldaprb	w8, [x8]
00000000000e1544	tbz	w8, #0x0, 0xe1554
00000000000e1548	adrp	x0, 1519 ; 0x6d0000
00000000000e154c	add	x0, x0, #0x1f0
00000000000e1550	b	0xe1514
00000000000e1554	adrp	x0, 1519 ; 0x6d0000
00000000000e1558	add	x0, x0, #0x450
00000000000e155c	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000000e1560	cbz	w0, 0xe1548
00000000000e1564	adrp	x0, 1519 ; 0x6d0000
00000000000e1568	add	x0, x0, #0x1f0
00000000000e156c	mov	x1, #0x0
00000000000e1570	mov	w2, #0x0
00000000000e1574	bl	__ZN13CdLassoedOnlyC1EPK4Pageb
00000000000e1578	adrp	x0, 0 ; 0xe1000
00000000000e157c	add	x0, x0, #0x450
00000000000e1580	adrp	x19, 1519 ; 0x6d0000
00000000000e1584	add	x19, x19, #0x1f0
00000000000e1588	adrp	x2, -225 ; 0x0
00000000000e158c	add	x2, x2, #0x0
00000000000e1590	mov	x1, x19
00000000000e1594	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000000e1598	adrp	x0, 1519 ; 0x6d0000
00000000000e159c	add	x0, x0, #0x450
00000000000e15a0	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000000e15a4	mov	x0, x19
00000000000e15a8	b	0xe1514
00000000000e15ac	mov	x19, x0
00000000000e15b0	adrp	x0, 1519 ; 0x6d0000
00000000000e15b4	add	x0, x0, #0x450
00000000000e15b8	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
00000000000e15bc	mov	x0, x19
00000000000e15c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CommandHandler::CommandHandler(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, EnableStatus (*)(EnableVisitor*), SelectionResult (*)(EnableVisitor*, unsigned int, EnableStatus))`

- **符号原名**：`__ZN14CommandHandlerC2EjRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPF12EnableStatusP13EnableVisitorEPF15SelectionResultSB_jS9_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000000e0e44	stp	x22, x21, [sp, #-0x30]!
00000000000e0e48	stp	x20, x19, [sp, #0x10]
00000000000e0e4c	stp	x29, x30, [sp, #0x20]
00000000000e0e50	add	x29, sp, #0x20
00000000000e0e54	mov	x22, x3
00000000000e0e58	mov	x20, x2
00000000000e0e5c	mov	x21, x1
00000000000e0e60	mov	x19, x0
00000000000e0e64	str	x3, [x0, #0x8]
00000000000e0e68	adrp	x8, 1442 ; 0x682000
00000000000e0e6c	add	x8, x8, #0x4f8
00000000000e0e70	add	x8, x8, #0x10
00000000000e0e74	str	x8, [x0]
00000000000e0e78	str	x4, [x0, #0x10]
00000000000e0e7c	bl	__ZN12CommandStash8InstanceEv
00000000000e0e80	mov	x1, x22
00000000000e0e84	bl	__ZN12CommandStash3AddEPF12EnableStatusP13EnableVisitorE
00000000000e0e88	adrp	x8, 1442 ; 0x682000
00000000000e0e8c	add	x8, x8, #0x528
00000000000e0e90	str	x8, [x19]
00000000000e0e94	str	w21, [x19, #0x18]
00000000000e0e98	add	x22, x19, #0x20
00000000000e0e9c	ldrsb	w8, [x20, #0x17]
00000000000e0ea0	tbnz	w8, #0x1f, 0xe0eb8
00000000000e0ea4	ldr	q0, [x20]
00000000000e0ea8	ldr	x8, [x20, #0x10]
00000000000e0eac	str	x8, [x22, #0x10]
00000000000e0eb0	str	q0, [x22]
00000000000e0eb4	b	0xe0ec4
00000000000e0eb8	ldp	x1, x2, [x20]
00000000000e0ebc	mov	x0, x22
00000000000e0ec0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000e0ec4	strb	wzr, [x19, #0x38]
00000000000e0ec8	mov	x0, x21
00000000000e0ecc	bl	__Z13RemoveHandlerj
00000000000e0ed0	bl	__ZN12CommandStash8InstanceEv
00000000000e0ed4	mov	x1, x21
00000000000e0ed8	mov	x2, x20
00000000000e0edc	mov	x3, x19
00000000000e0ee0	bl	__ZN12CommandStash3AddEjRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CommandHandler
00000000000e0ee4	mov	x0, x19
00000000000e0ee8	ldp	x29, x30, [sp, #0x20]
00000000000e0eec	ldp	x20, x19, [sp, #0x10]
00000000000e0ef0	ldp	x22, x21, [sp], #0x30
00000000000e0ef4	ret
00000000000e0ef8	mov	x20, x0
00000000000e0efc	ldrsb	w8, [x19, #0x37]
00000000000e0f00	tbz	w8, #0x1f, 0xe0f0c
00000000000e0f04	ldr	x0, [x22]
00000000000e0f08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e0f0c	mov	x0, x20
00000000000e0f10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CommandHandler::SLastCommandEnabled()`

- **符号原名**：`__ZN14CommandHandler19SLastCommandEnabledEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000000e0fc0	stp	x20, x19, [sp, #-0x20]!
00000000000e0fc4	stp	x29, x30, [sp, #0x10]
00000000000e0fc8	add	x29, sp, #0x10
00000000000e0fcc	sub	sp, sp, #0x200
00000000000e0fd0	adrp	x8, 1514 ; 0x6ca000
00000000000e0fd4	ldr	w8, [x8, #0xfc8]
00000000000e0fd8	mov	w9, #0xf3
00000000000e0fdc	mov	w10, #0xf4
00000000000e0fe0	mov	w11, #0x7079
00000000000e0fe4	movk	w11, #0x636f, lsl #16
00000000000e0fe8	cmp	w8, #0x2c0
00000000000e0fec	csel	w11, w8, w11, ne
00000000000e0ff0	cmp	w8, #0x2c2
00000000000e0ff4	csel	w10, w10, w11, eq
00000000000e0ff8	cmp	w8, #0x2c3
00000000000e0ffc	csel	w19, w9, w10, eq
00000000000e1000	bl	__ZN12CommandStash8InstanceEv
00000000000e1004	mov	x1, x19
00000000000e1008	bl	__ZNK12CommandStash10GetHandlerEj
00000000000e100c	cbz	x0, 0xe105c
00000000000e1010	ldr	x19, [x0, #0x8]
00000000000e1014	cbz	x19, 0xe1060
00000000000e1018	stp	xzr, xzr, [x29, #-0x28]
00000000000e101c	stur	xzr, [x29, #-0x18]
00000000000e1020	bl	__Z13FrontDocumentv
00000000000e1024	mov	x1, x0
00000000000e1028	mov	x0, sp
00000000000e102c	sub	x4, x29, #0x28
00000000000e1030	mov	x2, #0x0
00000000000e1034	mov	x3, #0x0
00000000000e1038	bl	__ZN13EnableVisitorC1EPK11DocumentMacPK4PagePK8CDObjectRKN2cs15PointTemplate3DIdEE
00000000000e103c	mov	x0, sp
00000000000e1040	blr	x19
00000000000e1044	cmp	w0, #0x1
00000000000e1048	ccmp	w0, #0x4, #0x4, ne
00000000000e104c	cset	w19, eq
00000000000e1050	mov	x0, sp
00000000000e1054	bl	__ZN13EnableVisitorD1Ev
00000000000e1058	b	0xe1060
00000000000e105c	mov	w19, #0x0
00000000000e1060	mov	x0, x19
00000000000e1064	add	sp, sp, #0x200
00000000000e1068	ldp	x29, x30, [sp, #0x10]
00000000000e106c	ldp	x20, x19, [sp], #0x20
00000000000e1070	ret
00000000000e1074	mov	x19, x0
00000000000e1078	mov	x0, sp
00000000000e107c	bl	__ZN13EnableVisitorD1Ev
00000000000e1080	mov	x0, x19
00000000000e1084	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CommandHandler::Execute(CdSelection const&)`

- **符号原名**：`__ZN14CommandHandler7ExecuteERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000e1304	stp	x20, x19, [sp, #-0x20]!
00000000000e1308	stp	x29, x30, [sp, #0x10]
00000000000e130c	add	x29, sp, #0x10
00000000000e1310	mov	x19, x1
00000000000e1314	mov	x20, x0
00000000000e1318	adrp	x8, 1579 ; 0x70c000
00000000000e131c	add	x8, x8, #0x820
00000000000e1320	ldrh	w9, [x8]
00000000000e1324	add	w9, w9, #0x1
00000000000e1328	strh	w9, [x8]
00000000000e132c	ldr	w0, [x0, #0x18]
00000000000e1330	bl	__ZN14CommandHandler15SSetLastCommandEj
00000000000e1334	ldr	x8, [x19]
00000000000e1338	ldr	x8, [x8, #0x98]
00000000000e133c	mov	x0, x19
00000000000e1340	blr	x8
00000000000e1344	mov	x1, x0
00000000000e1348	ldr	x8, [x20]
00000000000e134c	ldr	x2, [x8, #0x28]
00000000000e1350	mov	x0, x20
00000000000e1354	ldp	x29, x30, [sp, #0x10]
00000000000e1358	ldp	x20, x19, [sp], #0x20
00000000000e135c	br	x2
```

### `CommandHandler::GetDocTitleBeingEdited(DocumentMac*)`

- **符号原名**：`__ZN14CommandHandler22GetDocTitleBeingEditedEP11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000e1490	stp	x20, x19, [sp, #-0x20]!
00000000000e1494	stp	x29, x30, [sp, #0x10]
00000000000e1498	add	x29, sp, #0x10
00000000000e149c	mov	x19, x1
00000000000e14a0	bl	__Z18GetContextMenuPagev
00000000000e14a4	cbz	x0, 0xe14b8
00000000000e14a8	bl	__Z18GetContextMenuPagev
00000000000e14ac	ldr	x19, [x0, #0x8]
00000000000e14b0	cbnz	x19, 0xe14c8
00000000000e14b4	b	0xe14dc
00000000000e14b8	cbnz	x19, 0xe14c8
00000000000e14bc	bl	__Z13FrontDocumentv
00000000000e14c0	mov	x19, x0
00000000000e14c4	cbz	x19, 0xe14dc
00000000000e14c8	mov	x0, x19
00000000000e14cc	bl	__ZNK12DocumentBase10AllObjectsEv
00000000000e14d0	ldp	x29, x30, [sp, #0x10]
00000000000e14d4	ldp	x20, x19, [sp], #0x20
00000000000e14d8	b	__ZNK11CdSelection19GetTitleBeingEditedEv
00000000000e14dc	mov	x0, #0x0
00000000000e14e0	ldp	x29, x30, [sp, #0x10]
00000000000e14e4	ldp	x20, x19, [sp], #0x20
00000000000e14e8	ret
```

### `CommandHandler::~CommandHandler()`

- **符号原名**：`__ZN14CommandHandlerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000e0f18	stp	x20, x19, [sp, #-0x20]!
00000000000e0f1c	stp	x29, x30, [sp, #0x10]
00000000000e0f20	add	x29, sp, #0x10
00000000000e0f24	mov	x19, x0
00000000000e0f28	adrp	x8, 1442 ; 0x682000
00000000000e0f2c	add	x8, x8, #0x528
00000000000e0f30	str	x8, [x0]
00000000000e0f34	bl	__ZN12CommandStash8InstanceEv
00000000000e0f38	ldr	w1, [x19, #0x18]
00000000000e0f3c	bl	__ZN12CommandStash6RemoveEj
00000000000e0f40	ldrsb	w8, [x19, #0x37]
00000000000e0f44	tbz	w8, #0x1f, 0xe0f50
00000000000e0f48	ldr	x0, [x19, #0x20]
00000000000e0f4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e0f50	mov	x0, x19
00000000000e0f54	ldp	x29, x30, [sp, #0x10]
00000000000e0f58	ldp	x20, x19, [sp], #0x20
00000000000e0f5c	ret
00000000000e0f60	bl	___clang_call_terminate
```

### `CommandHandler::Execute(DocumentMac*)`

- **符号原名**：`__ZN14CommandHandler7ExecuteEP11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000e1690	stp	x20, x19, [sp, #-0x20]!
00000000000e1694	stp	x29, x30, [sp, #0x10]
00000000000e1698	add	x29, sp, #0x10
00000000000e169c	mov	x19, x0
00000000000e16a0	adrp	x8, 1579 ; 0x70c000
00000000000e16a4	add	x8, x8, #0x820
00000000000e16a8	ldrh	w9, [x8]
00000000000e16ac	add	w9, w9, #0x1
00000000000e16b0	strh	w9, [x8]
00000000000e16b4	ldr	w0, [x0, #0x18]
00000000000e16b8	bl	__ZN14CommandHandler15SSetLastCommandEj
00000000000e16bc	ldr	x8, [x19]
00000000000e16c0	ldr	x1, [x8, #0x10]
00000000000e16c4	mov	x0, x19
00000000000e16c8	ldp	x29, x30, [sp, #0x10]
00000000000e16cc	ldp	x20, x19, [sp], #0x20
00000000000e16d0	br	x1
```

### `CommandHandler::GetPageDoc(Page*)`

- **符号原名**：`__ZN14CommandHandler10GetPageDocEP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000e15c4	stp	x29, x30, [sp, #-0x10]!
00000000000e15c8	mov	x29, sp
00000000000e15cc	cbz	x1, 0xe15d8
00000000000e15d0	ldr	x0, [x1, #0x8]
00000000000e15d4	b	0xe15e8
00000000000e15d8	bl	__Z18GetContextMenuPagev
00000000000e15dc	cbz	x0, 0xe15f0
00000000000e15e0	bl	__Z18GetContextMenuPagev
00000000000e15e4	ldr	x0, [x0, #0x8]
00000000000e15e8	ldp	x29, x30, [sp], #0x10
00000000000e15ec	ret
00000000000e15f0	bl	__Z13FrontDocumentv
00000000000e15f4	cbz	x0, 0xe15e8
00000000000e15f8	ldp	x29, x30, [sp], #0x10
00000000000e15fc	b	__Z13FrontDocumentv
```

### `CommandHandler::Execute(Page*)`

- **符号原名**：`__ZN14CommandHandler7ExecuteEP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000e16e4	stp	x20, x19, [sp, #-0x20]!
00000000000e16e8	stp	x29, x30, [sp, #0x10]
00000000000e16ec	add	x29, sp, #0x10
00000000000e16f0	mov	x19, x0
00000000000e16f4	bl	__ZN14CommandHandler10GetPageDocEP4Page
00000000000e16f8	mov	x1, x0
00000000000e16fc	ldr	x8, [x19]
00000000000e1700	ldr	x2, [x8, #0x18]
00000000000e1704	mov	x0, x19
00000000000e1708	ldp	x29, x30, [sp, #0x10]
00000000000e170c	ldp	x20, x19, [sp], #0x20
00000000000e1710	br	x2
```

### `CommandHandler::SetLastCommand()`

- **符号原名**：`__ZN14CommandHandler14SetLastCommandEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000e12e8	adrp	x8, 1579 ; 0x70c000
00000000000e12ec	add	x8, x8, #0x820
00000000000e12f0	ldrh	w9, [x8]
00000000000e12f4	add	w9, w9, #0x1
00000000000e12f8	strh	w9, [x8]
00000000000e12fc	ldr	w0, [x0, #0x18]
00000000000e1300	b	__ZN14CommandHandler15SSetLastCommandEj
```

### `CommandHandler::~CommandHandler()`

- **符号原名**：`__ZN14CommandHandlerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000e0f68	stp	x29, x30, [sp, #-0x10]!
00000000000e0f6c	mov	x29, sp
00000000000e0f70	bl	__ZN14CommandHandlerD2Ev
00000000000e0f74	ldp	x29, x30, [sp], #0x10
00000000000e0f78	b	0x5759a4 ; symbol stub for: __ZdlPv
```


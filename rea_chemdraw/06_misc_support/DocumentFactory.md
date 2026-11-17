# 类反汇编规范：`DocumentFactory`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentFactory::DocumentFactory()` | 4 | Trivial/Inline |
| `DocumentFactory::DocumentFactory()` | 4 | Trivial/Inline |
| `DocumentFactory::~DocumentFactory()` | 1 | Trivial/Inline |
| `DocumentFactory::~DocumentFactory()` | 1 | Trivial/Inline |
| `DocumentFactory::~DocumentFactory()` | 1 | Trivial/Inline |
| `DocumentFactory::GetSharedFactory()` | 20 | Medium |
| `DocumentFactory::SetSharedFactory(boost::shared_ptr<DocumentFactory> const&)` | 12 | Medium |
| `DocumentFactory::CreateTemporaryDocument(DocumentMac const*, CwPortBase*) const` | 66 | Complex |
| `DocumentFactory::CreateTemporaryDocument(CdSelection const&, CwPortBase*) const` | 65 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentFactory::CreateTemporaryDocument(DocumentMac const*, CwPortBase*) const`

- **符号原名**：`__ZNK15DocumentFactory23CreateTemporaryDocumentEPK11DocumentMacP10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004d11dc	sub	sp, sp, #0x60
00000000004d11e0	stp	x22, x21, [sp, #0x30]
00000000004d11e4	stp	x20, x19, [sp, #0x40]
00000000004d11e8	stp	x29, x30, [sp, #0x50]
00000000004d11ec	add	x29, sp, #0x50
00000000004d11f0	mov	x0, x1
00000000004d11f4	mov	x19, x8
00000000004d11f8	mov	x1, x2
00000000004d11fc	bl	__ZN12DocumentBase23CreateTemporaryDocumentEPK11DocumentMacP10CwPortBase
00000000004d1200	str	x0, [x19]
00000000004d1204	cbz	x0, 0x4d121c
00000000004d1208	ldp	x29, x30, [sp, #0x50]
00000000004d120c	ldp	x20, x19, [sp, #0x40]
00000000004d1210	ldp	x22, x21, [sp, #0x30]
00000000004d1214	add	sp, sp, #0x60
00000000004d1218	ret
00000000004d121c	mov	w0, #0x20
00000000004d1220	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004d1224	mov	x20, x0
00000000004d1228	adrp	x1, 361 ; 0x63a000
00000000004d122c	add	x1, x1, #0x2f3 ; literal pool for: "document"
00000000004d1230	add	x0, sp, #0x18
00000000004d1234	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d1238	adrp	x1, 361 ; 0x63a000
00000000004d123c	add	x1, x1, #0x6b0 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/DocumentFactory.cpp"
00000000004d1240	mov	x0, sp
00000000004d1244	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d1248	mov	w22, #0x1
00000000004d124c	add	x1, sp, #0x18
00000000004d1250	mov	x2, sp
00000000004d1254	mov	x0, x20
00000000004d1258	mov	w3, #0x3b
00000000004d125c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d1260	mov	w22, #0x0
00000000004d1264	adrp	x1, 425 ; 0x67a000
00000000004d1268	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004d126c	adrp	x2, 424 ; 0x679000
00000000004d1270	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004d1274	mov	x0, x20
00000000004d1278	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004d127c	brk	#0x1
00000000004d1280	mov	x21, x0
00000000004d1284	ldrsb	w8, [sp, #0x17]
00000000004d1288	tbz	w8, #0x1f, 0x4d1294
00000000004d128c	ldr	x0, [sp]
00000000004d1290	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1294	ldrsb	w8, [sp, #0x2f]
00000000004d1298	tbz	w8, #0x1f, 0x4d12ac
00000000004d129c	ldr	x0, [sp, #0x18]
00000000004d12a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d12a4	tbnz	w22, #0x0, 0x4d12d0
00000000004d12a8	b	0x4d12d8
00000000004d12ac	cbnz	w22, 0x4d12d0
00000000004d12b0	b	0x4d12d8
00000000004d12b4	mov	x21, x0
00000000004d12b8	ldrsb	w8, [sp, #0x2f]
00000000004d12bc	tbz	w8, #0x1f, 0x4d12d0
00000000004d12c0	ldr	x0, [sp, #0x18]
00000000004d12c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d12c8	b	0x4d12d0
00000000004d12cc	mov	x21, x0
00000000004d12d0	mov	x0, x20
00000000004d12d4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004d12d8	str	xzr, [x19]
00000000004d12dc	mov	x0, x21
00000000004d12e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentFactory::CreateTemporaryDocument(CdSelection const&, CwPortBase*) const`

- **符号原名**：`__ZNK15DocumentFactory23CreateTemporaryDocumentERK11CdSelectionP10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000004d12e4	sub	sp, sp, #0x60
00000000004d12e8	stp	x22, x21, [sp, #0x30]
00000000004d12ec	stp	x20, x19, [sp, #0x40]
00000000004d12f0	stp	x29, x30, [sp, #0x50]
00000000004d12f4	add	x29, sp, #0x50
00000000004d12f8	mov	x20, x2
00000000004d12fc	mov	x21, x1
00000000004d1300	mov	x22, x0
00000000004d1304	mov	x19, x8
00000000004d1308	mov	x0, x1
00000000004d130c	bl	__ZNK11CdSelection11GetDocumentEv
00000000004d1310	mov	x1, x0
00000000004d1314	ldr	x8, [x22]
00000000004d1318	ldr	x9, [x8, #0x10]
00000000004d131c	mov	x8, x19
00000000004d1320	mov	x0, x22
00000000004d1324	mov	x2, x20
00000000004d1328	blr	x9
00000000004d132c	ldr	x0, [x19]
00000000004d1330	bl	__ZN12DocumentBase11GetMainPageEv
00000000004d1334	mov	x20, x0
00000000004d1338	mov	x0, x21
00000000004d133c	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
00000000004d1340	mov	x21, x0
00000000004d1344	stp	xzr, xzr, [sp, #0x18]
00000000004d1348	str	xzr, [sp, #0x28]
00000000004d134c	adrp	x1, 323 ; 0x614000
00000000004d1350	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d1354	mov	x0, sp
00000000004d1358	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d135c	add	x5, sp, #0x18
00000000004d1360	mov	x7, sp
00000000004d1364	mov	x0, x20
00000000004d1368	mov	x1, x21
00000000004d136c	mov	w2, #0x1
00000000004d1370	mov	w3, #0x1
00000000004d1374	mov	x4, #0x0
00000000004d1378	mov	x6, #0x0
00000000004d137c	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
00000000004d1380	bl	__ZN14OSErrException10ThrowIfErrEs
00000000004d1384	ldrsb	w8, [sp, #0x17]
00000000004d1388	tbz	w8, #0x1f, 0x4d1394
00000000004d138c	ldr	x0, [sp]
00000000004d1390	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1394	ldp	x29, x30, [sp, #0x50]
00000000004d1398	ldp	x20, x19, [sp, #0x40]
00000000004d139c	ldp	x22, x21, [sp, #0x30]
00000000004d13a0	add	sp, sp, #0x60
00000000004d13a4	ret
00000000004d13a8	b	0x4d13c4
00000000004d13ac	mov	x20, x0
00000000004d13b0	ldrsb	w8, [sp, #0x17]
00000000004d13b4	tbz	w8, #0x1f, 0x4d13c8
00000000004d13b8	ldr	x0, [sp]
00000000004d13bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d13c0	b	0x4d13c8
00000000004d13c4	mov	x20, x0
00000000004d13c8	ldr	x0, [x19]
00000000004d13cc	str	xzr, [x19]
00000000004d13d0	cbz	x0, 0x4d13e0
00000000004d13d4	ldr	x8, [x0]
00000000004d13d8	ldr	x8, [x8, #0x8]
00000000004d13dc	blr	x8
00000000004d13e0	mov	x0, x20
00000000004d13e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentFactory::GetSharedFactory()`

- **符号原名**：`__ZN15DocumentFactory16GetSharedFactoryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000004d10b8	stp	x20, x19, [sp, #-0x20]!
00000000004d10bc	stp	x29, x30, [sp, #0x10]
00000000004d10c0	add	x29, sp, #0x10
00000000004d10c4	adrp	x8, 574 ; 0x70f000
00000000004d10c8	ldr	x0, [x8, #0xd98]
00000000004d10cc	cbnz	x0, 0x4d10fc
00000000004d10d0	mov	w0, #0x8
00000000004d10d4	bl	0x5759bc ; symbol stub for: __Znwm
00000000004d10d8	mov	x1, x0
00000000004d10dc	adrp	x8, 476 ; 0x6ad000
00000000004d10e0	add	x8, x8, #0xd90
00000000004d10e4	str	x8, [x0]
00000000004d10e8	adrp	x19, 574 ; 0x70f000
00000000004d10ec	add	x19, x19, #0xd98
00000000004d10f0	mov	x0, x19
00000000004d10f4	bl	__ZN5boost10shared_ptrI15DocumentFactoryE5resetIS1_EEvPT_
00000000004d10f8	ldr	x0, [x19]
00000000004d10fc	ldp	x29, x30, [sp, #0x10]
00000000004d1100	ldp	x20, x19, [sp], #0x20
00000000004d1104	ret
```

### `DocumentFactory::SetSharedFactory(boost::shared_ptr<DocumentFactory> const&)`

- **符号原名**：`__ZN15DocumentFactory16SetSharedFactoryERKN5boost10shared_ptrIS_EE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000004d1150	mov	x1, x0
00000000004d1154	adrp	x9, 574 ; 0x70f000
00000000004d1158	add	x9, x9, #0xd98
00000000004d115c	ldp	x10, x9, [x9]
00000000004d1160	stp	x10, x9, [x8]
00000000004d1164	cbz	x9, 0x4d1174
00000000004d1168	add	x8, x9, #0x8
00000000004d116c	mov	w9, #0x1
00000000004d1170	ldadd	w9, w8, [x8]
00000000004d1174	adrp	x0, 574 ; 0x70f000
00000000004d1178	add	x0, x0, #0xd98
00000000004d117c	b	__ZN5boost10shared_ptrI15DocumentFactoryEaSERKS2_
```


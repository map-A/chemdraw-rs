# 类反汇编规范：`DocumentPropertyCollectionValidator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentPropertyCollectionValidator::~DocumentPropertyCollectionValidator()` | 447 | Complex |
| `DocumentPropertyCollectionValidator::DocumentPropertyCollectionValidator()` | 7 | Medium |
| `DocumentPropertyCollectionValidator::DocumentPropertyCollectionValidator()` | 7 | Medium |
| `DocumentPropertyCollectionValidator::DocumentPropertyCollectionValidator(DocumentPropertyCollection const&)` | 170 | Complex |
| `DocumentPropertyCollectionValidator::DocumentPropertyCollectionValidator(DocumentPropertyCollection const&)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentPropertyCollectionValidator::~DocumentPropertyCollectionValidator()`

- **符号原名**：`__ZN35DocumentPropertyCollectionValidatorD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：447 行

```asm
0000000000155e94	sub	sp, sp, #0x30
0000000000155e98	stp	x20, x19, [sp, #0x10]
0000000000155e9c	stp	x29, x30, [sp, #0x20]
0000000000155ea0	add	x29, sp, #0x20
0000000000155ea4	mov	x19, x0
0000000000155ea8	add	x8, x0, #0x60
0000000000155eac	str	x8, [sp, #0x8]
0000000000155eb0	add	x0, sp, #0x8
0000000000155eb4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000155eb8	add	x8, x19, #0x48
0000000000155ebc	str	x8, [sp, #0x8]
0000000000155ec0	add	x0, sp, #0x8
0000000000155ec4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000155ec8	add	x8, x19, #0x30
0000000000155ecc	str	x8, [sp, #0x8]
0000000000155ed0	add	x0, sp, #0x8
0000000000155ed4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000155ed8	add	x8, x19, #0x18
0000000000155edc	str	x8, [sp, #0x8]
0000000000155ee0	add	x0, sp, #0x8
0000000000155ee4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000155ee8	str	x19, [sp, #0x8]
0000000000155eec	add	x0, sp, #0x8
0000000000155ef0	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000155ef4	mov	x0, x19
0000000000155ef8	ldp	x29, x30, [sp, #0x20]
0000000000155efc	ldp	x20, x19, [sp, #0x10]
0000000000155f00	add	sp, sp, #0x30
0000000000155f04	ret
-[CDDocument autosavingFileType]:
0000000000155f08	sub	sp, sp, #0x60
0000000000155f0c	stp	x24, x23, [sp, #0x20]
0000000000155f10	stp	x22, x21, [sp, #0x30]
0000000000155f14	stp	x20, x19, [sp, #0x40]
0000000000155f18	stp	x29, x30, [sp, #0x50]
0000000000155f1c	add	x29, sp, #0x50
0000000000155f20	mov	x19, x0
0000000000155f24	adrp	x8, 1395 ; 0x6c8000
0000000000155f28	ldr	x22, [x8, #0x9a0] ; Objc class ref: bad class ref
0000000000155f2c	adrp	x23, 1395 ; 0x6c8000
0000000000155f30	ldr	x8, [x23, #0xcf0] ; Objc class ref: bad class ref
0000000000155f34	stp	x0, x8, [sp, #0x10]
0000000000155f38	adrp	x8, 1392 ; 0x6c5000
0000000000155f3c	ldr	x20, [x8, #0x20]
0000000000155f40	add	x0, sp, #0x10
0000000000155f44	mov	x1, x20
0000000000155f48	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000155f4c	mov	x29, x29
0000000000155f50	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000155f54	mov	x21, x0
0000000000155f58	mov	x0, x22
0000000000155f5c	mov	x2, x21
0000000000155f60	bl	"_objc_msgSend$isNativeFileType:"
0000000000155f64	mov	x22, x0
0000000000155f68	mov	x0, x21
0000000000155f6c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000155f70	tbz	w22, #0x0, 0x155f94
0000000000155f74	ldr	x8, [x23, #0xcf0]
0000000000155f78	stp	x19, x8, [sp]
0000000000155f7c	mov	x0, sp
0000000000155f80	mov	x1, x20
0000000000155f84	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000155f88	mov	x29, x29
0000000000155f8c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000155f90	b	0x155f9c
0000000000155f94	adrp	x0, 1372 ; 0x6b1000
0000000000155f98	add	x0, x0, #0x9b8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000155f9c	ldp	x29, x30, [sp, #0x50]
0000000000155fa0	ldp	x20, x19, [sp, #0x40]
0000000000155fa4	ldp	x22, x21, [sp, #0x30]
0000000000155fa8	ldp	x24, x23, [sp, #0x20]
0000000000155fac	add	sp, sp, #0x60
0000000000155fb0	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
0000000000155fb4	mov	x19, x0
0000000000155fb8	mov	x0, x21
0000000000155fbc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000155fc0	mov	x0, x19
0000000000155fc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDDocument autosaveWithImplicitCancellability:completionHandler:]:
0000000000155fc8	sub	sp, sp, #0xc0
0000000000155fcc	stp	x28, x27, [sp, #0x60]
0000000000155fd0	stp	x26, x25, [sp, #0x70]
0000000000155fd4	stp	x24, x23, [sp, #0x80]
0000000000155fd8	stp	x22, x21, [sp, #0x90]
0000000000155fdc	stp	x20, x19, [sp, #0xa0]
0000000000155fe0	stp	x29, x30, [sp, #0xb0]
0000000000155fe4	add	x29, sp, #0xb0
0000000000155fe8	mov	x21, x2
0000000000155fec	mov	x20, x0
0000000000155ff0	mov	x0, x3
0000000000155ff4	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000155ff8	mov	x19, x0
0000000000155ffc	mov	x0, x20
0000000000156000	bl	_objc_msgSend$isWebDocument
0000000000156004	cbz	w0, 0x15601c
0000000000156008	mov	x0, x20
000000000015600c	mov	x2, x21
0000000000156010	mov	x3, x19
0000000000156014	bl	"_objc_msgSend$autosaveWebDocumentWithImplicitCancellability:completionHandler:"
0000000000156018	b	0x156310
000000000015601c	mov	x0, x20
0000000000156020	bl	_objc_msgSend$autosavingFileType
0000000000156024	mov	x29, x29
0000000000156028	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015602c	mov	x22, x0
0000000000156030	mov	x0, x20
0000000000156034	bl	_objc_msgSend$fileType
0000000000156038	mov	x29, x29
000000000015603c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000156040	mov	x23, x0
0000000000156044	mov	x0, x22
0000000000156048	mov	x2, x23
000000000015604c	bl	"_objc_msgSend$isEqualToString:"
0000000000156050	mov	x24, x0
0000000000156054	mov	x0, x23
0000000000156058	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015605c	mov	x0, x22
0000000000156060	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000156064	cbz	w24, 0x156090
0000000000156068	adrp	x8, 1394 ; 0x6c8000
000000000015606c	ldr	x8, [x8, #0xcf0] ; Objc class ref: bad class ref
0000000000156070	stp	x20, x8, [sp, #0x50]
0000000000156074	adrp	x8, 1391 ; 0x6c5000
0000000000156078	ldr	x1, [x8, #0x8]
000000000015607c	add	x0, sp, #0x50
0000000000156080	mov	x2, x21
0000000000156084	mov	x3, x19
0000000000156088	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000015608c	b	0x156310
0000000000156090	mov	x0, x20
0000000000156094	bl	_objc_msgSend$hasUnautosavedChanges
0000000000156098	cbz	w0, 0x1562dc
000000000015609c	mov	x0, x20
00000000001560a0	bl	_objc_msgSend$autosavedContentsFileURL
00000000001560a4	mov	x29, x29
00000000001560a8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001560ac	mov	x25, x0
00000000001560b0	cbnz	x0, 0x156228
00000000001560b4	mov	w0, #0xb
00000000001560b8	mov	w1, #0x1
00000000001560bc	mov	w2, #0x1
00000000001560c0	bl	0x5730ac ; symbol stub for: _NSSearchPathForDirectoriesInDomains
00000000001560c4	mov	x29, x29
00000000001560c8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001560cc	mov	x21, x0
00000000001560d0	adrp	x8, 1316 ; 0x67a000
00000000001560d4	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
00000000001560d8	ldr	x22, [x8]
00000000001560dc	mov	x0, x22
00000000001560e0	bl	0x572998 ; symbol stub for: _CFUUIDCreate
00000000001560e4	mov	x23, x0
00000000001560e8	mov	x0, x22
00000000001560ec	mov	x1, x23
00000000001560f0	bl	0x5729a4 ; symbol stub for: _CFUUIDCreateString
00000000001560f4	mov	x22, x0
00000000001560f8	mov	x0, x23
00000000001560fc	bl	0x5728c0 ; symbol stub for: _CFRelease
0000000000156100	mov	x0, x20
0000000000156104	bl	_objc_msgSend$autosavingFileType
0000000000156108	mov	x29, x29
000000000015610c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000156110	mov	x24, x0
0000000000156114	mov	x0, x20
0000000000156118	mov	x2, x24
000000000015611c	mov	w3, #0x3
0000000000156120	bl	"_objc_msgSend$fileNameExtensionForType:saveOperation:"
0000000000156124	mov	x29, x29
0000000000156128	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015612c	mov	x23, x0
0000000000156130	mov	x0, x24
0000000000156134	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000156138	adrp	x8, 1394 ; 0x6c8000
000000000015613c	ldr	x24, [x8, #0x778] ; Objc class ref: bad class ref
0000000000156140	mov	x0, x20
0000000000156144	bl	_objc_msgSend$fileURL
0000000000156148	mov	x29, x29
000000000015614c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000156150	mov	x25, x0
0000000000156154	bl	_objc_msgSend$lastPathComponent
0000000000156158	mov	x29, x29
000000000015615c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000156160	mov	x26, x0
0000000000156164	bl	_objc_msgSend$stringByDeletingPathExtension
0000000000156168	mov	x29, x29
000000000015616c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000156170	mov	x27, x0
0000000000156174	stp	x22, x23, [sp, #0x8]
0000000000156178	str	x0, [sp]
000000000015617c	adrp	x2, 1372 ; 0x6b2000
0000000000156180	add	x2, x2, #0x358 ; Objc cfstring ref: @"bad cfstring ref"
0000000000156184	mov	x0, x24
0000000000156188	bl	"_objc_msgSend$stringWithFormat:"
000000000015618c	mov	x29, x29
0000000000156190	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000156194	mov	x24, x0
0000000000156198	mov	x0, x27
000000000015619c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001561a0	mov	x0, x26
00000000001561a4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001561a8	mov	x0, x25
00000000001561ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001561b0	mov	x0, x21
00000000001561b4	mov	x2, #0x0
00000000001561b8	bl	"_objc_msgSend$objectAtIndexedSubscript:"
00000000001561bc	mov	x29, x29
00000000001561c0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001561c4	mov	x25, x0
00000000001561c8	mov	x2, x24
00000000001561cc	bl	"_objc_msgSend$stringByAppendingPathComponent:"
00000000001561d0	mov	x29, x29
00000000001561d4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001561d8	mov	x26, x0
00000000001561dc	mov	x0, x25
00000000001561e0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001561e4	adrp	x8, 1394 ; 0x6c8000
00000000001561e8	ldr	x0, [x8, #0x798] ; Objc class ref: bad class ref
00000000001561ec	mov	x2, x26
00000000001561f0	bl	"_objc_msgSend$fileURLWithPath:"
00000000001561f4	mov	x29, x29
00000000001561f8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001561fc	mov	x25, x0
0000000000156200	mov	x0, x26
0000000000156204	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000156208	mov	x0, x24
000000000015620c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000156210	mov	x0, x23
0000000000156214	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000156218	mov	x0, x22
000000000015621c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000156220	mov	x0, x21
0000000000156224	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000156228	mov	x0, x25
000000000015622c	mov	x2, #0x0
0000000000156230	bl	"_objc_msgSend$checkResourceIsReachableAndReturnError:"
0000000000156234	mov	x22, x0
0000000000156238	mov	x0, x20
000000000015623c	bl	_objc_msgSend$autosavingFileType
0000000000156240	mov	x29, x29
0000000000156244	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000156248	mov	x21, x0
000000000015624c	cmp	w22, #0x0
0000000000156250	mov	w8, #0x7
0000000000156254	mov	w9, #0x3
0000000000156258	csel	x23, x9, x8, ne
000000000015625c	adrp	x8, 1314 ; 0x678000
0000000000156260	ldr	x8, [x8, #0x8e0] ; literal pool symbol address: __NSConcreteStackBlock
0000000000156264	str	x8, [sp, #0x18]
0000000000156268	adrp	x8, 1076 ; 0x58a000
000000000015626c	ldr	d0, [x8, #0x198]
0000000000156270	str	d0, [sp, #0x20]
; ... (truncated 197 instructions)
```

### `DocumentPropertyCollectionValidator::DocumentPropertyCollectionValidator(DocumentPropertyCollection const&)`

- **符号原名**：`__ZN35DocumentPropertyCollectionValidatorC2ERK26DocumentPropertyCollection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：170 行

```asm
00000000002b117c	sub	sp, sp, #0xa0
00000000002b1180	stp	x28, x27, [sp, #0x40]
00000000002b1184	stp	x26, x25, [sp, #0x50]
00000000002b1188	stp	x24, x23, [sp, #0x60]
00000000002b118c	stp	x22, x21, [sp, #0x70]
00000000002b1190	stp	x20, x19, [sp, #0x80]
00000000002b1194	stp	x29, x30, [sp, #0x90]
00000000002b1198	add	x29, sp, #0x90
00000000002b119c	mov	x19, x0
00000000002b11a0	movi.2d	v0, #0000000000000000
00000000002b11a4	mov	x22, x0
00000000002b11a8	str	q0, [x22, #0x30]!
00000000002b11ac	mov	x25, x0
00000000002b11b0	str	q0, [x25, #0x60]!
00000000002b11b4	str	xzr, [x0, #0x70]
00000000002b11b8	add	x23, x0, #0x18
00000000002b11bc	add	x24, x0, #0x48
00000000002b11c0	stp	q0, q0, [x0, #0x40]
00000000002b11c4	stp	q0, q0, [x0, #0x10]
00000000002b11c8	str	q0, [x0]
00000000002b11cc	add	x8, sp, #0x8
00000000002b11d0	mov	x0, x1
00000000002b11d4	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
00000000002b11d8	ldp	x20, x21, [sp, #0x8]
00000000002b11dc	cmp	x20, x21
00000000002b11e0	b.eq	0x2b1380
00000000002b11e4	mov	x0, x20
00000000002b11e8	bl	__ZNK16DocumentProperty12ValidateTypeEv
00000000002b11ec	cmp	w0, #0x1
00000000002b11f0	b.ne	0x2b1204
00000000002b11f4	str	x23, [sp, #0x20]
00000000002b11f8	add	x0, sp, #0x20
00000000002b11fc	mov	x1, x20
00000000002b1200	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI16DocumentPropertyNS_9allocatorIS2_EEEEEaSB8ue170006ERKS2_
00000000002b1204	add	x20, x20, #0x38
00000000002b1208	cmp	x20, x21
00000000002b120c	b.ne	0x2b11e4
00000000002b1210	ldp	x20, x21, [sp, #0x8]
00000000002b1214	cmp	x20, x21
00000000002b1218	b.eq	0x2b1380
00000000002b121c	mov	x0, x20
00000000002b1220	bl	__ZNK16DocumentProperty12ValidateRuleEv
00000000002b1224	cmp	w0, #0x2
00000000002b1228	b.ne	0x2b123c
00000000002b122c	str	x22, [sp, #0x20]
00000000002b1230	add	x0, sp, #0x20
00000000002b1234	mov	x1, x20
00000000002b1238	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI16DocumentPropertyNS_9allocatorIS2_EEEEEaSB8ue170006ERKS2_
00000000002b123c	add	x20, x20, #0x38
00000000002b1240	cmp	x20, x21
00000000002b1244	b.ne	0x2b121c
00000000002b1248	ldp	x20, x21, [sp, #0x8]
00000000002b124c	cmp	x20, x21
00000000002b1250	b.eq	0x2b1380
00000000002b1254	mov	x0, x20
00000000002b1258	bl	__ZNK16DocumentProperty12ValidateRuleEv
00000000002b125c	cmp	w0, #0x3
00000000002b1260	b.ne	0x2b1274
00000000002b1264	str	x24, [sp, #0x20]
00000000002b1268	add	x0, sp, #0x20
00000000002b126c	mov	x1, x20
00000000002b1270	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI16DocumentPropertyNS_9allocatorIS2_EEEEEaSB8ue170006ERKS2_
00000000002b1274	add	x20, x20, #0x38
00000000002b1278	cmp	x20, x21
00000000002b127c	b.ne	0x2b1254
00000000002b1280	ldp	x20, x21, [sp, #0x8]
00000000002b1284	cmp	x20, x21
00000000002b1288	b.eq	0x2b1380
00000000002b128c	ldrb	w8, [x20, #0x17]
00000000002b1290	sxtb	w9, w8
00000000002b1294	ldr	x10, [x20, #0x8]
00000000002b1298	cmp	w9, #0x0
00000000002b129c	csel	x8, x10, x8, lt
00000000002b12a0	cbnz	x8, 0x2b12cc
00000000002b12a4	ldrb	w8, [x20, #0x2f]
00000000002b12a8	sxtb	w9, w8
00000000002b12ac	ldr	x10, [x20, #0x20]
00000000002b12b0	cmp	w9, #0x0
00000000002b12b4	csel	x8, x10, x8, lt
00000000002b12b8	cbz	x8, 0x2b12cc
00000000002b12bc	str	x19, [sp, #0x20]
00000000002b12c0	add	x0, sp, #0x20
00000000002b12c4	mov	x1, x20
00000000002b12c8	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI16DocumentPropertyNS_9allocatorIS2_EEEEEaSB8ue170006ERKS2_
00000000002b12cc	add	x20, x20, #0x38
00000000002b12d0	cmp	x20, x21
00000000002b12d4	b.ne	0x2b128c
00000000002b12d8	ldp	x20, x26, [sp, #0x8]
00000000002b12dc	cmp	x20, x26
00000000002b12e0	b.eq	0x2b1380
00000000002b12e4	ldrsb	w8, [x20, #0x17]
00000000002b12e8	tbnz	w8, #0x1f, 0x2b1308
00000000002b12ec	cbz	w8, 0x2b1378
00000000002b12f0	ldp	x21, x27, [sp, #0x8]
00000000002b12f4	ldr	x8, [x20, #0x10]
00000000002b12f8	ldr	q0, [x20]
00000000002b12fc	str	q0, [sp, #0x20]
00000000002b1300	str	x8, [sp, #0x30]
00000000002b1304	b	0x2b1320
00000000002b1308	ldr	x2, [x20, #0x8]
00000000002b130c	cbz	x2, 0x2b1378
00000000002b1310	ldp	x21, x27, [sp, #0x8]
00000000002b1314	ldr	x1, [x20]
00000000002b1318	add	x0, sp, #0x20
00000000002b131c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002b1320	cmp	x21, x27
00000000002b1324	b.eq	0x2b134c
00000000002b1328	mov	x28, #0x0
00000000002b132c	add	x0, sp, #0x20
00000000002b1330	mov	x1, x21
00000000002b1334	bl	__ZN16DocumentProperty13CompareByNameclERKS_
00000000002b1338	add	x28, x28, w0, uxtw
00000000002b133c	add	x21, x21, #0x38
00000000002b1340	cmp	x21, x27
00000000002b1344	b.ne	0x2b132c
00000000002b1348	b	0x2b1350
00000000002b134c	mov	x28, #0x0
00000000002b1350	ldrsb	w8, [sp, #0x37]
00000000002b1354	tbz	w8, #0x1f, 0x2b1360
00000000002b1358	ldr	x0, [sp, #0x20]
00000000002b135c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1360	cmp	x28, #0x2
00000000002b1364	b.lo	0x2b1378
00000000002b1368	str	x25, [sp, #0x20]
00000000002b136c	add	x0, sp, #0x20
00000000002b1370	mov	x1, x20
00000000002b1374	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI16DocumentPropertyNS_9allocatorIS2_EEEEEaSB8ue170006ERKS2_
00000000002b1378	add	x20, x20, #0x38
00000000002b137c	b	0x2b12dc
00000000002b1380	add	x8, sp, #0x8
00000000002b1384	str	x8, [sp, #0x20]
00000000002b1388	add	x0, sp, #0x20
00000000002b138c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002b1390	mov	x0, x19
00000000002b1394	ldp	x29, x30, [sp, #0x90]
00000000002b1398	ldp	x20, x19, [sp, #0x80]
00000000002b139c	ldp	x22, x21, [sp, #0x70]
00000000002b13a0	ldp	x24, x23, [sp, #0x60]
00000000002b13a4	ldp	x26, x25, [sp, #0x50]
00000000002b13a8	ldp	x28, x27, [sp, #0x40]
00000000002b13ac	add	sp, sp, #0xa0
00000000002b13b0	ret
00000000002b13b4	mov	x20, x0
00000000002b13b8	b	0x2b13e0
00000000002b13bc	b	0x2b13cc
00000000002b13c0	b	0x2b13cc
00000000002b13c4	b	0x2b13cc
00000000002b13c8	b	0x2b13cc
00000000002b13cc	mov	x20, x0
00000000002b13d0	add	x8, sp, #0x8
00000000002b13d4	str	x8, [sp, #0x38]
00000000002b13d8	add	x0, sp, #0x38
00000000002b13dc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002b13e0	str	x25, [sp, #0x8]
00000000002b13e4	add	x0, sp, #0x8
00000000002b13e8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002b13ec	str	x24, [sp, #0x8]
00000000002b13f0	add	x0, sp, #0x8
00000000002b13f4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002b13f8	str	x22, [sp, #0x8]
00000000002b13fc	add	x0, sp, #0x8
00000000002b1400	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002b1404	str	x23, [sp, #0x8]
00000000002b1408	add	x0, sp, #0x8
00000000002b140c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002b1410	str	x19, [sp, #0x8]
00000000002b1414	add	x0, sp, #0x8
00000000002b1418	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002b141c	mov	x0, x20
00000000002b1420	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertyCollectionValidator::DocumentPropertyCollectionValidator()`

- **符号原名**：`__ZN35DocumentPropertyCollectionValidatorC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000002b1144	str	xzr, [x0, #0x70]
00000000002b1148	movi.2d	v0, #0000000000000000
00000000002b114c	stp	q0, q0, [x0, #0x50]
00000000002b1150	stp	q0, q0, [x0, #0x30]
00000000002b1154	stp	q0, q0, [x0, #0x10]
00000000002b1158	str	q0, [x0]
00000000002b115c	ret
```

### `DocumentPropertyCollectionValidator::DocumentPropertyCollectionValidator()`

- **符号原名**：`__ZN35DocumentPropertyCollectionValidatorC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000002b1160	str	xzr, [x0, #0x70]
00000000002b1164	movi.2d	v0, #0000000000000000
00000000002b1168	stp	q0, q0, [x0, #0x50]
00000000002b116c	stp	q0, q0, [x0, #0x30]
00000000002b1170	stp	q0, q0, [x0, #0x10]
00000000002b1174	str	q0, [x0]
00000000002b1178	ret
```


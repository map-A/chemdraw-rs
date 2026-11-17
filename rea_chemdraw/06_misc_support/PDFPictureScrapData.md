# 类反汇编规范：`PDFPictureScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PDFPictureScrapData::PDFPictureScrapData(CwPictMac*)` | 12 | Medium |
| `PDFPictureScrapData::PDFPictureScrapData(CwPictMac*)` | 12 | Medium |
| `PDFPictureScrapData::PasteInDocument(Page*, PastePreference) const` | 133 | Complex |
| `PDFPictureScrapData::~PDFPictureScrapData()` | 1 | Trivial/Inline |
| `PDFPictureScrapData::~PDFPictureScrapData()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PDFPictureScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK19PDFPictureScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
000000000020fa04	sub	sp, sp, #0xa0
000000000020fa08	stp	x26, x25, [sp, #0x50]
000000000020fa0c	stp	x24, x23, [sp, #0x60]
000000000020fa10	stp	x22, x21, [sp, #0x70]
000000000020fa14	stp	x20, x19, [sp, #0x80]
000000000020fa18	stp	x29, x30, [sp, #0x90]
000000000020fa1c	add	x29, sp, #0x90
000000000020fa20	mov	x21, x2
000000000020fa24	mov	x22, x1
000000000020fa28	mov	x23, x0
000000000020fa2c	ldr	x8, [x0]
000000000020fa30	ldr	x8, [x8, #0x70]
000000000020fa34	blr	x8
000000000020fa38	cbz	x0, 0x20fbe4
000000000020fa3c	bl	__ZNK9CwPictMac6GetPDFEv
000000000020fa40	mov	x29, x29
000000000020fa44	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000020fa48	mov	x19, x0
000000000020fa4c	cbz	x0, 0x20fbdc
000000000020fa50	mov	x0, x19
000000000020fa54	bl	__Z22FindExtendedPDFXMLDataP6NSData
000000000020fa58	mov	x29, x29
000000000020fa5c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000020fa60	mov	x24, x0
000000000020fa64	cbz	x0, 0x20fbd4
000000000020fa68	mov	x0, x24
000000000020fa6c	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
000000000020fa70	mov	x20, x0
000000000020fa74	bl	_objc_msgSend$bytes
000000000020fa78	mov	x25, x0
000000000020fa7c	mov	x0, x20
000000000020fa80	bl	_objc_msgSend$length
000000000020fa84	mov	x2, x0
000000000020fa88	add	x0, sp, #0x38
000000000020fa8c	mov	x1, x25
000000000020fa90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
000000000020fa94	add	x0, sp, #0x38
000000000020fa98	bl	__Z22StringAppearsToBeCDXMLRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000020fa9c	cbz	w0, 0x20fbc4
000000000020faa0	add	x0, sp, #0x8
000000000020faa4	bl	__ZN12DataImporterC1Ev
000000000020faa8	add	x0, sp, #0x8
000000000020faac	mov	x1, x21
000000000020fab0	bl	__ZN12DataImporter18SetPastePreferenceE15PastePreference
000000000020fab4	add	x0, sp, #0x8
000000000020fab8	mov	w1, #0x784d
000000000020fabc	movk	w1, #0x4364, lsl #16
000000000020fac0	bl	__ZN12DataImporter18SetSpecifiedFormatE14FinderFileType
000000000020fac4	add	x0, sp, #0x8
000000000020fac8	mov	w1, #0x1
000000000020facc	bl	__ZN12DataImporter22SetFormatDetectionModeENS_19FormatDetectionModeE
000000000020fad0	add	x0, sp, #0x8
000000000020fad4	mov	w1, #0x1
000000000020fad8	bl	__ZN12DataImporter24SetSelectImportedObjectsEb
000000000020fadc	add	x0, sp, #0x8
000000000020fae0	mov	w1, #0x1
000000000020fae4	bl	__ZN12DataImporter39SetIgnoreDocumentLevelCustomAnnotationsEb
000000000020fae8	add	x0, sp, #0x8
000000000020faec	add	x1, sp, #0x38
000000000020faf0	mov	x2, x22
000000000020faf4	bl	__ZN12DataImporter6ImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Page
000000000020faf8	ldrsb	w8, [sp, #0x1f]
000000000020fafc	tbz	w8, #0x1f, 0x20fb08
000000000020fb00	ldr	x0, [sp, #0x8]
000000000020fb04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020fb08	ldrsb	w8, [sp, #0x4f]
000000000020fb0c	tbz	w8, #0x1f, 0x20fb18
000000000020fb10	ldr	x0, [sp, #0x38]
000000000020fb14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020fb18	mov	x0, x20
000000000020fb1c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000020fb20	mov	x0, x19
000000000020fb24	bl	0x575fd4 ; symbol stub for: _objc_release
000000000020fb28	mov	w0, #0x1
000000000020fb2c	b	0x20fbf4
000000000020fb30	mov	x26, x1
000000000020fb34	mov	x25, x0
000000000020fb38	b	0x20fb94
000000000020fb3c	mov	x25, x0
000000000020fb40	ldrsb	w8, [sp, #0x4f]
000000000020fb44	tbz	w8, #0x1f, 0x20fb64
000000000020fb48	ldr	x0, [sp, #0x38]
000000000020fb4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020fb50	b	0x20fb64
000000000020fb54	b	0x20fb60
000000000020fb58	mov	x25, x0
000000000020fb5c	b	0x20fb6c
000000000020fb60	mov	x25, x0
000000000020fb64	mov	x0, x20
000000000020fb68	bl	0x575fd4 ; symbol stub for: _objc_release
000000000020fb6c	mov	x0, x19
000000000020fb70	bl	0x575fd4 ; symbol stub for: _objc_release
000000000020fb74	mov	x0, x25
000000000020fb78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000020fb7c	mov	x26, x1
000000000020fb80	mov	x25, x0
000000000020fb84	ldrsb	w8, [sp, #0x1f]
000000000020fb88	tbz	w8, #0x1f, 0x20fb94
000000000020fb8c	ldr	x0, [sp, #0x8]
000000000020fb90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020fb94	cmp	w26, #0x1
000000000020fb98	b.ne	0x20fb40
000000000020fb9c	mov	x0, x25
000000000020fba0	bl	0x575a1c ; symbol stub for: ___cxa_get_exception_ptr
000000000020fba4	mov	x1, x0
000000000020fba8	add	x0, sp, #0x8
000000000020fbac	bl	__ZN14OSErrExceptionC1ERKS_
000000000020fbb0	mov	x0, x25
000000000020fbb4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000020fbb8	add	x0, sp, #0x8
000000000020fbbc	bl	__ZN14OSErrExceptionD2Ev
000000000020fbc0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000020fbc4	ldrsb	w8, [sp, #0x4f]
000000000020fbc8	tbz	w8, #0x1f, 0x20fbd4
000000000020fbcc	ldr	x0, [sp, #0x38]
000000000020fbd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020fbd4	mov	x0, x24
000000000020fbd8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000020fbdc	mov	x0, x19
000000000020fbe0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000020fbe4	mov	x0, x23
000000000020fbe8	mov	x1, x22
000000000020fbec	mov	x2, x21
000000000020fbf0	bl	__ZNK18CdPictureScrapData15PasteInDocumentEP4Page15PastePreference
000000000020fbf4	ldp	x29, x30, [sp, #0x90]
000000000020fbf8	ldp	x20, x19, [sp, #0x80]
000000000020fbfc	ldp	x22, x21, [sp, #0x70]
000000000020fc00	ldp	x24, x23, [sp, #0x60]
000000000020fc04	ldp	x26, x25, [sp, #0x50]
000000000020fc08	add	sp, sp, #0xa0
000000000020fc0c	ret
000000000020fc10	b	0x20fb3c
000000000020fc14	bl	___clang_call_terminate
```

### `PDFPictureScrapData::PDFPictureScrapData(CwPictMac*)`

- **符号原名**：`__ZN19PDFPictureScrapDataC2EP9CwPictMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000020f9a4	stp	x20, x19, [sp, #-0x20]!
000000000020f9a8	stp	x29, x30, [sp, #0x10]
000000000020f9ac	add	x29, sp, #0x10
000000000020f9b0	mov	x19, x1
000000000020f9b4	bl	__ZN11CwReferenceC2Ev
000000000020f9b8	str	x19, [x0, #0x10]
000000000020f9bc	adrp	x8, 1157 ; 0x694000
000000000020f9c0	add	x8, x8, #0x3b8
000000000020f9c4	str	x8, [x0]
000000000020f9c8	ldp	x29, x30, [sp, #0x10]
000000000020f9cc	ldp	x20, x19, [sp], #0x20
000000000020f9d0	ret
```

### `PDFPictureScrapData::PDFPictureScrapData(CwPictMac*)`

- **符号原名**：`__ZN19PDFPictureScrapDataC1EP9CwPictMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000020f9d4	stp	x20, x19, [sp, #-0x20]!
000000000020f9d8	stp	x29, x30, [sp, #0x10]
000000000020f9dc	add	x29, sp, #0x10
000000000020f9e0	mov	x19, x1
000000000020f9e4	bl	__ZN11CwReferenceC2Ev
000000000020f9e8	str	x19, [x0, #0x10]
000000000020f9ec	adrp	x8, 1157 ; 0x694000
000000000020f9f0	add	x8, x8, #0x3b8
000000000020f9f4	str	x8, [x0]
000000000020f9f8	ldp	x29, x30, [sp, #0x10]
000000000020f9fc	ldp	x20, x19, [sp], #0x20
000000000020fa00	ret
```

### `PDFPictureScrapData::~PDFPictureScrapData()`

- **符号原名**：`__ZN19PDFPictureScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000020fc1c	stp	x29, x30, [sp, #-0x10]!
000000000020fc20	mov	x29, sp
000000000020fc24	bl	__ZN18CdPictureScrapDataD2Ev
000000000020fc28	ldp	x29, x30, [sp], #0x10
000000000020fc2c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


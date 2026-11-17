# 类反汇编规范：`CdTextScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdTextScrapData::CdTextScrapData(TextPasteType)` | 51 | Complex |
| `CdTextScrapData::CdTextScrapData(TextPasteType)` | 1 | Trivial/Inline |
| `CdTextScrapData::~CdTextScrapData()` | 27 | Medium |
| `CdTextScrapData::~CdTextScrapData()` | 1 | Trivial/Inline |
| `CdTextScrapData::~CdTextScrapData()` | 5 | Medium |
| `CdTextScrapData::GetFromClipboard()` | 210 | Complex |
| `CdTextScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 144 | Complex |
| `CdTextScrapData::IsPresentIn(CwPasteContext*) const` | 14 | Medium |
| `CdTextScrapData::CopyFromDocument(CdSelection const&)` | 67 | Complex |
| `CdTextScrapData::PutOnClipboard(bool) const` | 49 | Complex |
| `CdTextScrapData::PasteInDocument(Page*, PastePreference) const` | 374 | Complex |
| `CdTextScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const` | 133 | Complex |
| `CdTextScrapData::HasData() const` | 8 | Medium |
| `CdTextScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdTextScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK15CdTextScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：374 行

```asm
000000000001da78	sub	sp, sp, #0x70
000000000001da7c	stp	x24, x23, [sp, #0x30]
000000000001da80	stp	x22, x21, [sp, #0x40]
000000000001da84	stp	x20, x19, [sp, #0x50]
000000000001da88	stp	x29, x30, [sp, #0x60]
000000000001da8c	add	x29, sp, #0x60
000000000001da90	mov	x19, x1
000000000001da94	mov	x20, x0
000000000001da98	ldr	x8, [x0]
000000000001da9c	ldr	x8, [x8, #0x18]
000000000001daa0	blr	x8
000000000001daa4	cbz	w0, 0x1dd98
000000000001daa8	bl	__Z18GetContextMenuPagev
000000000001daac	cbz	x0, 0x1dab8
000000000001dab0	bl	__Z18GetContextMenuPagev
000000000001dab4	mov	x19, x0
000000000001dab8	ldr	w21, [x20, #0x58]
000000000001dabc	cmp	w21, #0xa
000000000001dac0	b.hi	0x1dd54
000000000001dac4	adrp	x8, 1387 ; 0x588000
000000000001dac8	add	x8, x8, #0x458
000000000001dacc	adr	x9, #16
000000000001dad0	ldrb	w10, [x8, x21]
000000000001dad4	add	x9, x9, x10, lsl #2
000000000001dad8	br	x9
000000000001dadc	mov	x0, sp
000000000001dae0	bl	__ZN12DataImporterC1Ev
000000000001dae4	mov	x0, sp
000000000001dae8	mov	w1, #0x0
000000000001daec	bl	__ZN12DataImporter18SetPastePreferenceE15PastePreference
000000000001daf0	mov	x0, sp
000000000001daf4	mov	w1, #0x1
000000000001daf8	bl	__ZN12DataImporter24SetSelectImportedObjectsEb
000000000001dafc	mov	x0, sp
000000000001db00	mov	w1, #0x1
000000000001db04	bl	__ZN12DataImporter22SetFormatDetectionModeENS_19FormatDetectionModeE
000000000001db08	mov	x0, sp
000000000001db0c	mov	w1, #0x1
000000000001db10	bl	__ZN12DataImporter39SetIgnoreDocumentLevelCustomAnnotationsEb
000000000001db14	mov	w8, #0x4f4c
000000000001db18	movk	w8, #0x6d4d, lsl #16
000000000001db1c	mov	w9, #0x784d
000000000001db20	movk	w9, #0x4364, lsl #16
000000000001db24	cmp	w21, #0x8
000000000001db28	csel	w1, w9, w8, eq
000000000001db2c	mov	x0, sp
000000000001db30	bl	__ZN12DataImporter18SetSpecifiedFormatE14FinderFileType
000000000001db34	add	x1, x20, #0x28
000000000001db38	mov	x0, sp
000000000001db3c	mov	x2, x19
000000000001db40	bl	__ZN12DataImporter6ImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Page
000000000001db44	ldrsb	w8, [sp, #0x17]
000000000001db48	tbz	w8, #0x1f, 0x1dd54
000000000001db4c	ldr	x0, [sp]
000000000001db50	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001db54	b	0x1dd54
000000000001db58	mov	w0, #0x1e
000000000001db5c	bl	__Z18IsFeatureAvailable7Feature
000000000001db60	tbz	w0, #0x0, 0x1dd54
000000000001db64	mov	w2, #0x5345
000000000001db68	movk	w2, #0x4e4e, lsl #16
000000000001db6c	b	0x1dc38
000000000001db70	bl	__ZN17LocatableServiceTI22NameToStructureServiceE10GetServiceEv
000000000001db74	add	x1, x20, #0x28
000000000001db78	ldr	x8, [x0]
000000000001db7c	ldr	x8, [x8, #0x20]
000000000001db80	mov	x2, x19
000000000001db84	mov	w3, #0x0
000000000001db88	blr	x8
000000000001db8c	b	0x1dd54
000000000001db90	mov	w0, #0x2d
000000000001db94	bl	__Z18IsFeatureAvailable7Feature
000000000001db98	tbz	w0, #0x0, 0x1dd54
000000000001db9c	mov	w2, #0x4368
000000000001dba0	movk	w2, #0x496e, lsl #16
000000000001dba4	b	0x1dc38
000000000001dba8	mov	w0, #0x1e
000000000001dbac	bl	__Z18IsFeatureAvailable7Feature
000000000001dbb0	tbz	w0, #0x0, 0x1dd54
000000000001dbb4	mov	w8, #0x5344
000000000001dbb8	movk	w8, #0x4641, lsl #16
000000000001dbbc	add	w2, w8, #0xe
000000000001dbc0	b	0x1dc38
000000000001dbc4	add	x21, x20, #0x28
000000000001dbc8	ldrsb	w8, [x20, #0x3f]
000000000001dbcc	tbnz	w8, #0x1f, 0x1dcb4
000000000001dbd0	and	x8, x8, #0xff
000000000001dbd4	b	0x1dcb8
000000000001dbd8	mov	w0, #0x26
000000000001dbdc	bl	__Z18IsFeatureAvailable7Feature
000000000001dbe0	tbz	w0, #0x0, 0x1dd54
000000000001dbe4	mov	w2, #0x497e
000000000001dbe8	movk	w2, #0x534d, lsl #16
000000000001dbec	b	0x1dc38
000000000001dbf0	mov	w0, #0x1e
000000000001dbf4	bl	__Z18IsFeatureAvailable7Feature
000000000001dbf8	tbz	w0, #0x0, 0x1dd54
000000000001dbfc	mov	w8, #0x5344
000000000001dc00	movk	w8, #0x4641, lsl #16
000000000001dc04	add	w2, w8, #0xc
000000000001dc08	b	0x1dc38
000000000001dc0c	mov	w0, #0x1e
000000000001dc10	bl	__Z18IsFeatureAvailable7Feature
000000000001dc14	cbz	w0, 0x1dd54
000000000001dc18	mov	w2, #0x4c4d
000000000001dc1c	movk	w2, #0x4845, lsl #16
000000000001dc20	b	0x1dc38
000000000001dc24	mov	w0, #0x1e
000000000001dc28	bl	__Z18IsFeatureAvailable7Feature
000000000001dc2c	tbz	w0, #0x0, 0x1dd54
000000000001dc30	mov	w2, #0x5344
000000000001dc34	movk	w2, #0x4641, lsl #16
000000000001dc38	add	x1, x20, #0x28
000000000001dc3c	mov	x0, x19
000000000001dc40	mov	w3, #0x1
000000000001dc44	mov	w4, #0x0
000000000001dc48	mov	x5, #0x0
000000000001dc4c	mov	w6, #0x1
000000000001dc50	bl	__Z9PasteFromP4PageRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14FinderFileTypeb15PastePreferencePSA_b
000000000001dc54	mov	x21, x0
000000000001dc58	tst	w21, #0xffff
000000000001dc5c	b.eq	0x1dd54
000000000001dc60	mov	x0, x19
000000000001dc64	bl	__ZN17CdStringScrapData16UndoPartialPasteER4Page
000000000001dc68	ldr	w8, [x20, #0x58]
000000000001dc6c	sub	w8, w8, #0x1
000000000001dc70	cmp	w8, #0x9
000000000001dc74	b.hi	0x1ddb0
000000000001dc78	adrp	x9, 1387 ; 0x588000
000000000001dc7c	add	x9, x9, #0x463
000000000001dc80	adr	x10, #16
000000000001dc84	ldrb	w11, [x9, x8]
000000000001dc88	add	x10, x10, x11, lsl #2
000000000001dc8c	br	x10
000000000001dc90	adrp	x1, 1528 ; 0x615000
000000000001dc94	add	x1, x1, #0x4eb ; literal pool for: "Sorry, unable to parse the SMILES string, unexpected character"
000000000001dc98	mov	x0, sp
000000000001dc9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001dca0	ldr	x2, [x19, #0x8]
000000000001dca4	mov	x1, sp
000000000001dca8	mov	w0, #0x0
000000000001dcac	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
000000000001dcb0	b	0x1dea4
000000000001dcb4	ldr	x8, [x20, #0x30]
000000000001dcb8	mov	w9, #0x2711
000000000001dcbc	cmp	w8, w9
000000000001dcc0	b.lt	0x1dd2c
000000000001dcc4	adrp	x1, 1528 ; 0x615000
000000000001dcc8	add	x1, x1, #0x459 ; literal pool for: "There is a large amount of data on the clipboard. Pasting such large data as text may cause problems. Continue to paste as text?\001OK\001DEFAULTCancel"
000000000001dccc	mov	x0, sp
000000000001dcd0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001dcd4	mov	x1, sp
000000000001dcd8	mov	w0, #0x2
000000000001dcdc	mov	x2, #0x0
000000000001dce0	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
000000000001dce4	mov	x22, x0
000000000001dce8	ldrsb	w8, [sp, #0x17]
000000000001dcec	tbz	w8, #0x1f, 0x1dcf8
000000000001dcf0	ldr	x0, [sp]
000000000001dcf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001dcf8	cmp	w22, #0x1
000000000001dcfc	b.ne	0x1dd54
000000000001dd00	ldp	x22, x23, [x20, #0x48]
000000000001dd04	mov	x8, sp
000000000001dd08	mov	x0, x19
000000000001dd0c	bl	__ZNK4Page12GetDropPointEv
000000000001dd10	mov	x4, sp
000000000001dd14	mov	x0, x19
000000000001dd18	mov	x1, x21
000000000001dd1c	mov	x2, x22
000000000001dd20	mov	x3, x23
000000000001dd24	bl	__ZN4Page9PasteTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP9StScrpRecPPcRKN2cs15PointTemplate3DIdEE
000000000001dd28	b	0x1dd54
000000000001dd2c	ldp	x22, x23, [x20, #0x48]
000000000001dd30	mov	x8, sp
000000000001dd34	mov	x0, x19
000000000001dd38	bl	__ZNK4Page12GetDropPointEv
000000000001dd3c	mov	x4, sp
000000000001dd40	mov	x0, x19
000000000001dd44	mov	x1, x21
000000000001dd48	mov	x2, x22
000000000001dd4c	mov	x3, x23
000000000001dd50	bl	__ZN4Page9PasteTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP9StScrpRecPPcRKN2cs15PointTemplate3DIdEE
000000000001dd54	bl	__Z18GetContextMenuPagev
000000000001dd58	cbnz	x0, 0x1dd94
000000000001dd5c	ldr	x8, [x19, #0x8]
000000000001dd60	ldr	x8, [x8, #0x210]
000000000001dd64	cbz	x8, 0x1dd94
000000000001dd68	mov	x20, sp
000000000001dd6c	mov	x0, sp
000000000001dd70	mov	x1, x19
000000000001dd74	bl	__ZN19SpatialObjectPlacerC1ER4Page
000000000001dd78	ldr	x8, [x19, #0x8]
000000000001dd7c	add	x1, x8, #0x200
000000000001dd80	mov	x0, sp
000000000001dd84	bl	__ZN19SpatialObjectPlacer22PlaceObjectsAtFreeSpotER11CDObjectSetI8CDObjectE
000000000001dd88	add	x0, x20, #0x8
000000000001dd8c	ldr	x1, [sp, #0x10]
000000000001dd90	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000001dd94	mov	w0, #0x1
000000000001dd98	ldp	x29, x30, [sp, #0x60]
000000000001dd9c	ldp	x20, x19, [sp, #0x50]
000000000001dda0	ldp	x22, x21, [sp, #0x40]
000000000001dda4	ldp	x24, x23, [sp, #0x30]
000000000001dda8	add	sp, sp, #0x70
000000000001ddac	ret
000000000001ddb0	ldr	x2, [x19, #0x8]
000000000001ddb4	sxth	w1, w21
000000000001ddb8	mov	w0, #0x0
000000000001ddbc	bl	__Z8ErrCheckssPK12DocumentBase
000000000001ddc0	b	0x1deb4
000000000001ddc4	adrp	x1, 1528 ; 0x615000
000000000001ddc8	add	x1, x1, #0x637 ; literal pool for: "Sorry, the RNA string has invalid data"
000000000001ddcc	mov	x0, sp
000000000001ddd0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001ddd4	ldr	x2, [x19, #0x8]
000000000001ddd8	mov	x1, sp
000000000001dddc	mov	w0, #0x0
000000000001dde0	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
000000000001dde4	b	0x1dea4
000000000001dde8	and	w8, w21, #0xffff
000000000001ddec	cmp	w8, #0x218
000000000001ddf0	b.ne	0x1deb4
000000000001ddf4	adrp	x1, 1528 ; 0x615000
000000000001ddf8	add	x1, x1, #0x52a ; literal pool for: "Sorry, unable to parse the InChI string, unexpected character"
000000000001ddfc	mov	x0, sp
000000000001de00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001de04	ldr	x2, [x19, #0x8]
000000000001de08	mov	x1, sp
000000000001de0c	mov	w0, #0x0
000000000001de10	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
000000000001de14	b	0x1dea4
000000000001de18	adrp	x1, 1528 ; 0x615000
000000000001de1c	add	x1, x1, #0x65e ; literal pool for: "Failed to parse the HELM text, unexpected character"
000000000001de20	mov	x0, sp
000000000001de24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001de28	ldr	x2, [x19, #0x8]
000000000001de2c	mov	x1, sp
000000000001de30	mov	w0, #0x0
000000000001de34	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
000000000001de38	b	0x1dea4
000000000001de3c	adrp	x1, 1528 ; 0x615000
000000000001de40	add	x1, x1, #0x568 ; literal pool for: "Sorry, the Biopolymer string has invalid data.\nIt may contain nicknames which are unknown or have too few attachment points."
000000000001de44	mov	x0, sp
000000000001de48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001de4c	ldr	x2, [x19, #0x8]
000000000001de50	mov	x1, sp
000000000001de54	mov	w0, #0x0
000000000001de58	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
000000000001de5c	b	0x1dea4
; ... (truncated 124 instructions)
```

### `CdTextScrapData::GetFromClipboard()`

- **符号原名**：`__ZN15CdTextScrapData16GetFromClipboardEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：210 行

```asm
000000000001c6fc	sub	sp, sp, #0x80
000000000001c700	stp	x22, x21, [sp, #0x50]
000000000001c704	stp	x20, x19, [sp, #0x60]
000000000001c708	stp	x29, x30, [sp, #0x70]
000000000001c70c	add	x29, sp, #0x70
000000000001c710	mov	x19, x0
000000000001c714	ldr	x8, [x0]
000000000001c718	ldr	x8, [x8, #0x18]
000000000001c71c	blr	x8
000000000001c720	tbz	w0, #0x0, 0x1c72c
000000000001c724	mov	w0, #0x0
000000000001c728	b	0x1c9ec
000000000001c72c	mov	w22, #0x5854
000000000001c730	movk	w22, #0x5445, lsl #16
000000000001c734	ldr	x8, [x19]
000000000001c738	ldr	x8, [x8, #0x60]
000000000001c73c	mov	x0, x19
000000000001c740	blr	x8
000000000001c744	mov	w8, #0x7472
000000000001c748	movk	w8, #0x7573, lsl #16
000000000001c74c	cmp	w0, w8
000000000001c750	ccmp	w0, w22, #0x4, ne
000000000001c754	b.ne	0x1c7a8
000000000001c758	mov	x20, x0
000000000001c75c	add	x8, sp, #0x30
000000000001c760	sub	x1, x29, #0x24
000000000001c764	mov	w0, #0x7472
000000000001c768	movk	w0, #0x7573, lsl #16
000000000001c76c	bl	__Z9ClpBd_Get17ClipboardDataTypePi
000000000001c770	add	x21, x19, #0x28
000000000001c774	ldrsb	w8, [x19, #0x3f]
000000000001c778	tbz	w8, #0x1f, 0x1c784
000000000001c77c	ldr	x0, [x21]
000000000001c780	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001c784	ldr	q0, [sp, #0x30]
000000000001c788	str	q0, [x21]
000000000001c78c	ldr	x8, [sp, #0x40]
000000000001c790	str	x8, [x21, #0x10]
000000000001c794	ldrsb	w8, [x19, #0x3f]
000000000001c798	tbnz	w8, #0x1f, 0x1c7ec
000000000001c79c	and	x8, x8, #0xff
000000000001c7a0	cbz	x8, 0x1c7f4
000000000001c7a4	b	0x1c830
000000000001c7a8	ldr	x8, [x19]
000000000001c7ac	ldr	x8, [x8, #0x60]
000000000001c7b0	mov	x0, x19
000000000001c7b4	blr	x8
000000000001c7b8	add	x8, sp, #0x30
000000000001c7bc	sub	x1, x29, #0x24
000000000001c7c0	bl	__Z9ClpBd_Get17ClipboardDataTypePi
000000000001c7c4	add	x20, x19, #0x28
000000000001c7c8	ldrsb	w8, [x19, #0x3f]
000000000001c7cc	tbz	w8, #0x1f, 0x1c7d8
000000000001c7d0	ldr	x0, [x20]
000000000001c7d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001c7d8	ldr	q0, [sp, #0x30]
000000000001c7dc	str	q0, [x20]
000000000001c7e0	ldr	x8, [sp, #0x40]
000000000001c7e4	str	x8, [x20, #0x10]
000000000001c7e8	b	0x1c830
000000000001c7ec	ldr	x8, [x19, #0x30]
000000000001c7f0	cbnz	x8, 0x1c830
000000000001c7f4	cmp	w20, w22
000000000001c7f8	b.ne	0x1c830
000000000001c7fc	add	x8, sp, #0x30
000000000001c800	sub	x1, x29, #0x24
000000000001c804	mov	w0, #0x5854
000000000001c808	movk	w0, #0x5445, lsl #16
000000000001c80c	bl	__Z9ClpBd_Get17ClipboardDataTypePi
000000000001c810	ldrsb	w8, [x19, #0x3f]
000000000001c814	tbz	w8, #0x1f, 0x1c820
000000000001c818	ldr	x0, [x21]
000000000001c81c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001c820	ldr	q0, [sp, #0x30]
000000000001c824	str	q0, [x21]
000000000001c828	ldr	x8, [sp, #0x40]
000000000001c82c	str	x8, [x21, #0x10]
000000000001c830	add	x0, x19, #0x28
000000000001c834	ldrsb	w9, [x19, #0x3f]
000000000001c838	and	x8, x9, #0xff
000000000001c83c	tbnz	w9, #0x1f, 0x1c84c
000000000001c840	mov	x9, x0
000000000001c844	cbnz	w8, 0x1c858
000000000001c848	b	0x1c9dc
000000000001c84c	ldr	x9, [x19, #0x30]
000000000001c850	cbz	x9, 0x1c9dc
000000000001c854	ldr	x9, [x0]
000000000001c858	mov	x10, x0
000000000001c85c	mov	x11, x8
000000000001c860	tbz	w8, #0x7, 0x1c868
000000000001c864	ldp	x10, x11, [x19, #0x28]
000000000001c868	add	x10, x10, x11
000000000001c86c	cmp	x9, x10
000000000001c870	b.eq	0x1c888
000000000001c874	ldrb	w10, [x9]
000000000001c878	cmp	w10, #0x20
000000000001c87c	b.ne	0x1c888
000000000001c880	add	x9, x9, #0x1
000000000001c884	b	0x1c858
000000000001c888	stp	xzr, xzr, [sp, #0x30]
000000000001c88c	str	xzr, [sp, #0x40]
000000000001c890	stp	xzr, xzr, [sp, #0x18]
000000000001c894	mov	x10, x0
000000000001c898	str	xzr, [sp, #0x28]
000000000001c89c	tbz	w8, #0x7, 0x1c8a4
000000000001c8a0	ldp	x10, x8, [x19, #0x28]
000000000001c8a4	add	x8, x10, x8
000000000001c8a8	cmp	x9, x8
000000000001c8ac	b.eq	0x1c8e0
000000000001c8b0	ldr	x0, [x19, #0x60]
000000000001c8b4	add	x1, sp, #0x18
000000000001c8b8	sub	x2, x29, #0x24
000000000001c8bc	bl	__ZN19CdTextScrapDataImpl19GetRtfFromClipboardERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERi
000000000001c8c0	ldr	x20, [x19, #0x60]
000000000001c8c4	ldrsb	w8, [sp, #0x2f]
000000000001c8c8	tbnz	w8, #0x1f, 0x1c8f0
000000000001c8cc	ldur	q0, [sp, #0x18]
000000000001c8d0	str	q0, [sp]
000000000001c8d4	ldr	x8, [sp, #0x28]
000000000001c8d8	str	x8, [sp, #0x10]
000000000001c8dc	b	0x1c8fc
000000000001c8e0	mov	x1, #0x0
000000000001c8e4	mov	x2, #-0x1
000000000001c8e8	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000001c8ec	b	0x1c9cc
000000000001c8f0	ldp	x1, x2, [sp, #0x18]
000000000001c8f4	mov	x0, sp
000000000001c8f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000001c8fc	add	x1, sp, #0x30
000000000001c900	mov	x2, sp
000000000001c904	sub	x3, x29, #0x24
000000000001c908	mov	x0, x20
000000000001c90c	bl	__ZN19CdTextScrapDataImpl22GetStylesFromClipboardERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_Ri
000000000001c910	ldrsb	w8, [sp, #0x17]
000000000001c914	tbz	w8, #0x1f, 0x1c920
000000000001c918	ldr	x0, [sp]
000000000001c91c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001c920	ldrb	w9, [sp, #0x47]
000000000001c924	sxtb	w8, w9
000000000001c928	ldr	x10, [sp, #0x38]
000000000001c92c	cmp	w8, #0x0
000000000001c930	csel	x2, x10, x9, lt
000000000001c934	cbz	x2, 0x1c984
000000000001c938	mov	x1, x19
000000000001c93c	ldr	x9, [x1, #0x40]!
000000000001c940	cbnz	x9, 0x1c984
000000000001c944	ldr	x9, [sp, #0x30]
000000000001c948	cmp	w8, #0x0
000000000001c94c	add	x20, sp, #0x30
000000000001c950	csel	x0, x9, x20, lt
000000000001c954	bl	__Z17Handle_NewFromPtrPKvPPPcm
000000000001c958	ldrb	w8, [sp, #0x47]
000000000001c95c	sxtb	w9, w8
000000000001c960	add	x1, x19, #0x48
000000000001c964	ldp	x10, x11, [sp, #0x30]
000000000001c968	cmp	w9, #0x0
000000000001c96c	csel	x0, x10, x20, lt
000000000001c970	csel	x2, x11, x8, lt
000000000001c974	bl	__Z17Handle_NewFromPtrPKvPPPcm
000000000001c978	ldr	x0, [x19, #0x60]
000000000001c97c	ldr	x1, [x19, #0x48]
000000000001c980	bl	__ZN19CdTextScrapDataImpl24ConvertSizeToScreenStyleEPP9StScrpRec
000000000001c984	ldrb	w9, [sp, #0x2f]
000000000001c988	sxtb	w8, w9
000000000001c98c	ldr	x10, [sp, #0x20]
000000000001c990	cmp	w8, #0x0
000000000001c994	csel	x2, x10, x9, lt
000000000001c998	cbz	x2, 0x1c9c0
000000000001c99c	mov	x1, x19
000000000001c9a0	ldr	x9, [x1, #0x50]!
000000000001c9a4	cbnz	x9, 0x1c9c0
000000000001c9a8	ldr	x9, [sp, #0x18]
000000000001c9ac	cmp	w8, #0x0
000000000001c9b0	add	x8, sp, #0x18
000000000001c9b4	csel	x0, x9, x8, lt
000000000001c9b8	bl	__Z17Handle_NewFromPtrPKvPPPcm
000000000001c9bc	ldrb	w8, [sp, #0x2f]
000000000001c9c0	tbz	w8, #0x7, 0x1c9cc
000000000001c9c4	ldr	x0, [sp, #0x18]
000000000001c9c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001c9cc	ldrsb	w8, [sp, #0x47]
000000000001c9d0	tbz	w8, #0x1f, 0x1c9dc
000000000001c9d4	ldr	x0, [sp, #0x30]
000000000001c9d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001c9dc	ldr	x8, [x19]
000000000001c9e0	ldr	x8, [x8, #0x18]
000000000001c9e4	mov	x0, x19
000000000001c9e8	blr	x8
000000000001c9ec	ldp	x29, x30, [sp, #0x70]
000000000001c9f0	ldp	x20, x19, [sp, #0x60]
000000000001c9f4	ldp	x22, x21, [sp, #0x50]
000000000001c9f8	add	sp, sp, #0x80
000000000001c9fc	ret
000000000001ca00	mov	x19, x0
000000000001ca04	ldrsb	w8, [sp, #0x17]
000000000001ca08	tbz	w8, #0x1f, 0x1ca1c
000000000001ca0c	ldr	x0, [sp]
000000000001ca10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001ca14	b	0x1ca1c
000000000001ca18	mov	x19, x0
000000000001ca1c	ldrsb	w8, [sp, #0x2f]
000000000001ca20	tbz	w8, #0x1f, 0x1ca2c
000000000001ca24	ldr	x0, [sp, #0x18]
000000000001ca28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001ca2c	ldrsb	w8, [sp, #0x47]
000000000001ca30	tbz	w8, #0x1f, 0x1ca3c
000000000001ca34	ldr	x0, [sp, #0x30]
000000000001ca38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001ca3c	mov	x0, x19
000000000001ca40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdTextScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const`

- **符号原名**：`__ZNK15CdTextScrapData12CopyDirectToEPNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：144 行

```asm
000000000001ca44	sub	sp, sp, #0x1b0
000000000001ca48	stp	x26, x25, [sp, #0x160]
000000000001ca4c	stp	x24, x23, [sp, #0x170]
000000000001ca50	stp	x22, x21, [sp, #0x180]
000000000001ca54	stp	x20, x19, [sp, #0x190]
000000000001ca58	stp	x29, x30, [sp, #0x1a0]
000000000001ca5c	add	x29, sp, #0x1a0
000000000001ca60	mov	x22, x2
000000000001ca64	mov	x19, x1
000000000001ca68	mov	x20, x0
000000000001ca6c	ldr	w8, [x0, #0x58]
000000000001ca70	cmp	w8, #0x8
000000000001ca74	b.ne	0x1cb58
000000000001ca78	add	x0, sp, #0x58
000000000001ca7c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000001ca80	add	x0, sp, #0x20
000000000001ca84	bl	__ZN12FileExporter13ExportOptionsC1Ev
000000000001ca88	add	x2, sp, #0x58
000000000001ca8c	add	x4, sp, #0x20
000000000001ca90	mov	w0, #0x784d
000000000001ca94	movk	w0, #0x4364, lsl #16
000000000001ca98	mov	x1, x22
000000000001ca9c	mov	w3, #0x0
000000000001caa0	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
000000000001caa4	mov	x22, x0
000000000001caa8	ldrsb	w8, [sp, #0x37]
000000000001caac	tbz	w8, #0x1f, 0x1cab8
000000000001cab0	ldr	x0, [sp, #0x20]
000000000001cab4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001cab8	add	x8, sp, #0x58
000000000001cabc	add	x23, x8, #0x8
000000000001cac0	add	x8, sp, #0x20
000000000001cac4	mov	x0, x23
000000000001cac8	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000001cacc	add	x21, x20, #0x28
000000000001cad0	ldrsb	w8, [x20, #0x3f]
000000000001cad4	tbz	w8, #0x1f, 0x1cae0
000000000001cad8	ldr	x0, [x21]
000000000001cadc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001cae0	ldr	q0, [sp, #0x20]
000000000001cae4	str	q0, [x21]
000000000001cae8	ldr	x8, [sp, #0x30]
000000000001caec	str	x8, [x21, #0x10]
000000000001caf0	adrp	x24, 1630 ; 0x67a000
000000000001caf4	ldr	x24, [x24, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001caf8	ldr	x8, [x24]
000000000001cafc	str	x8, [sp, #0x58]
000000000001cb00	ldr	x9, [x24, #0x18]
000000000001cb04	ldur	x8, [x8, #-0x18]
000000000001cb08	add	x25, sp, #0x58
000000000001cb0c	str	x9, [x25, x8]
000000000001cb10	adrp	x8, 1630 ; 0x67a000
000000000001cb14	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001cb18	add	x8, x8, #0x10
000000000001cb1c	str	x8, [sp, #0x60]
000000000001cb20	ldrsb	w8, [sp, #0xb7]
000000000001cb24	tbz	w8, #0x1f, 0x1cb30
000000000001cb28	ldr	x0, [sp, #0xa0]
000000000001cb2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001cb30	mov	x0, x23
000000000001cb34	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000001cb38	add	x1, x24, #0x8
000000000001cb3c	add	x0, sp, #0x58
000000000001cb40	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000001cb44	add	x0, x25, #0x70
000000000001cb48	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000001cb4c	ldrsb	w8, [x20, #0x3f]
000000000001cb50	tbz	w8, #0x1f, 0x1cbf4
000000000001cb54	b	0x1cc00
000000000001cb58	mov	x0, x22
000000000001cb5c	bl	__ZNK11CdSelection8OneLabelEv
000000000001cb60	cbz	x0, 0x1cb74
000000000001cb64	mov	x0, x22
000000000001cb68	bl	__ZNK11CdSelection8OneLabelEv
000000000001cb6c	ldr	x24, [x0, #0xf8]
000000000001cb70	cbnz	x24, 0x1cb84
000000000001cb74	mov	x0, x22
000000000001cb78	bl	__ZNK11CdSelection8OneTitleEv
000000000001cb7c	mov	x24, x0
000000000001cb80	cbz	x0, 0x1cc34
000000000001cb84	add	x1, x24, #0xf0
000000000001cb88	add	x21, x20, #0x28
000000000001cb8c	mov	x0, x21
000000000001cb90	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000001cb94	ldr	x23, [x20, #0x60]
000000000001cb98	add	x24, x24, #0x108
000000000001cb9c	ldrsb	w8, [x20, #0x3f]
000000000001cba0	tbnz	w8, #0x1f, 0x1cbb8
000000000001cba4	ldr	q0, [x21]
000000000001cba8	str	q0, [sp]
000000000001cbac	ldr	x8, [x21, #0x10]
000000000001cbb0	str	x8, [sp, #0x10]
000000000001cbb4	b	0x1cbc4
000000000001cbb8	ldp	x1, x2, [x20, #0x28]
000000000001cbbc	mov	x0, sp
000000000001cbc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000001cbc4	mov	x3, sp
000000000001cbc8	mov	x0, x23
000000000001cbcc	mov	x1, x22
000000000001cbd0	mov	x2, x24
000000000001cbd4	bl	__ZN19CdTextScrapDataImpl14DoCopyDirectToERK11CdSelectionRKNSt3__16vectorI19CaptionStyleElementNS3_9allocatorIS5_EEEENS3_12basic_stringIcNS3_11char_traitsIcEENS6_IcEEEE
000000000001cbd8	ldrsb	w8, [sp, #0x17]
000000000001cbdc	tbz	w8, #0x1f, 0x1cbe8
000000000001cbe0	ldr	x0, [sp]
000000000001cbe4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001cbe8	ldrsb	w8, [x20, #0x3f]
000000000001cbec	tbnz	w8, #0x1f, 0x1cbfc
000000000001cbf0	mov	w22, #0x0
000000000001cbf4	and	x8, x8, #0xff
000000000001cbf8	b	0x1cc04
000000000001cbfc	mov	w22, #0x0
000000000001cc00	ldp	x21, x8, [x20, #0x28]
000000000001cc04	add	x2, x8, #0x1
000000000001cc08	mov	x0, x19
000000000001cc0c	mov	x1, x21
000000000001cc10	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000001cc14	sxth	w0, w22
000000000001cc18	ldp	x29, x30, [sp, #0x1a0]
000000000001cc1c	ldp	x20, x19, [sp, #0x190]
000000000001cc20	ldp	x22, x21, [sp, #0x180]
000000000001cc24	ldp	x24, x23, [sp, #0x170]
000000000001cc28	ldp	x26, x25, [sp, #0x160]
000000000001cc2c	add	sp, sp, #0x1b0
000000000001cc30	ret
000000000001cc34	mov	w22, #0xff80
000000000001cc38	b	0x1cc14
000000000001cc3c	mov	x19, x0
000000000001cc40	ldrsb	w8, [sp, #0x17]
000000000001cc44	tbz	w8, #0x1f, 0x1cc7c
000000000001cc48	ldr	x0, [sp]
000000000001cc4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001cc50	b	0x1cc7c
000000000001cc54	b	0x1cc70
000000000001cc58	mov	x19, x0
000000000001cc5c	ldrsb	w8, [sp, #0x37]
000000000001cc60	tbz	w8, #0x1f, 0x1cc74
000000000001cc64	ldr	x0, [sp, #0x20]
000000000001cc68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001cc6c	b	0x1cc74
000000000001cc70	mov	x19, x0
000000000001cc74	add	x0, sp, #0x58
000000000001cc78	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000001cc7c	mov	x0, x19
000000000001cc80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdTextScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const`

- **符号原名**：`__ZNK15CdTextScrapData15PasteDirectFromEP4PagePNSt3__113basic_istreamIcNS2_11char_traitsIcEEEE15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
000000000001e148	sub	sp, sp, #0x90
000000000001e14c	stp	d9, d8, [sp, #0x40]
000000000001e150	stp	x24, x23, [sp, #0x50]
000000000001e154	stp	x22, x21, [sp, #0x60]
000000000001e158	stp	x20, x19, [sp, #0x70]
000000000001e15c	stp	x29, x30, [sp, #0x80]
000000000001e160	add	x29, sp, #0x80
000000000001e164	mov	x22, x2
000000000001e168	mov	x21, x1
000000000001e16c	ldr	x8, [x2]
000000000001e170	ldur	x8, [x8, #-0x18]
000000000001e174	add	x8, x2, x8
000000000001e178	ldr	x0, [x8, #0x28]
000000000001e17c	ldp	x8, x9, [x0, #0x18]
000000000001e180	cmp	x8, x9
000000000001e184	b.hs	0x1e1a8
000000000001e188	sub	x19, x9, x8
000000000001e18c	cbz	x19, 0x1e1bc
000000000001e190	mov	x0, x19
000000000001e194	bl	0x5759b0 ; symbol stub for: __Znam
000000000001e198	mov	x20, x0
000000000001e19c	mov	x1, x19
000000000001e1a0	bl	0x575b84 ; symbol stub for: _bzero
000000000001e1a4	b	0x1e1c0
000000000001e1a8	ldr	x8, [x0]
000000000001e1ac	ldr	x8, [x8, #0x38]
000000000001e1b0	blr	x8
000000000001e1b4	mov	x19, x0
000000000001e1b8	cbnz	x19, 0x1e190
000000000001e1bc	mov	x20, #0x0
000000000001e1c0	mov	x0, x22
000000000001e1c4	mov	x1, x20
000000000001e1c8	mov	x2, x19
000000000001e1cc	bl	0x5755b4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000001e1d0	add	x0, sp, #0x28
000000000001e1d4	mov	x1, x20
000000000001e1d8	mov	x2, x19
000000000001e1dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
000000000001e1e0	stp	xzr, xzr, [sp, #0x10]
000000000001e1e4	add	x22, x21, #0x2b8
000000000001e1e8	str	xzr, [sp, #0x20]
000000000001e1ec	mov	x0, x22
000000000001e1f0	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
000000000001e1f4	cmp	w0, #0x1
000000000001e1f8	b.lt	0x1e258
000000000001e1fc	mov	x0, x22
000000000001e200	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
000000000001e204	ldp	d0, d8, [x0, #0x8]
000000000001e208	ldr	d1, [x0, #0x18]
000000000001e20c	fadd	d0, d0, d1
000000000001e210	fmov	d1, #0.50000000
000000000001e214	fmul	d0, d0, d1
000000000001e218	str	d0, [sp, #0x10]
000000000001e21c	str	xzr, [sp, #0x20]
000000000001e220	mov	x0, x21
000000000001e224	mov	w1, #0x81c
000000000001e228	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000001e22c	bl	__ZNK9CDVariant8AsDoubleEv
000000000001e230	adrp	x8, 1708 ; 0x6ca000
000000000001e234	add	x8, x8, #0xb18
000000000001e238	ldr	d1, [x8]
000000000001e23c	fdiv	d0, d0, d1
000000000001e240	fmov	d1, #15.00000000
000000000001e244	fmul	d0, d0, d1
000000000001e248	fmov	d1, #2.00000000
000000000001e24c	fmadd	d0, d0, d1, d8
000000000001e250	str	d0, [sp, #0x18]
000000000001e254	b	0x1e2bc
000000000001e258	ldr	x22, [x21, #0x2b0]
000000000001e25c	ldr	x0, [x21, #0x8]
000000000001e260	ldr	x8, [x0]
000000000001e264	ldr	x9, [x8, #0x70]
000000000001e268	mov	x8, sp
000000000001e26c	blr	x9
000000000001e270	ldp	w23, w8, [sp]
000000000001e274	ldp	w24, w9, [sp, #0x8]
000000000001e278	add	w8, w9, w8
000000000001e27c	cmp	w8, #0x0
000000000001e280	cinc	w8, w8, lt
000000000001e284	asr	w8, w8, #1
000000000001e288	scvtf	d0, w8
000000000001e28c	mov	x0, x22
000000000001e290	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000001e294	fmov	d8, d0
000000000001e298	add	w8, w24, w23
000000000001e29c	cmp	w8, #0x0
000000000001e2a0	cinc	w8, w8, lt
000000000001e2a4	asr	w8, w8, #1
000000000001e2a8	scvtf	d0, w8
000000000001e2ac	mov	x0, x22
000000000001e2b0	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000001e2b4	stp	d8, d0, [sp, #0x10]
000000000001e2b8	str	xzr, [sp, #0x20]
000000000001e2bc	add	x1, sp, #0x28
000000000001e2c0	add	x4, sp, #0x10
000000000001e2c4	mov	x0, x21
000000000001e2c8	mov	x2, #0x0
000000000001e2cc	mov	x3, #0x0
000000000001e2d0	bl	__ZN4Page9PasteTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP9StScrpRecPPcRKN2cs15PointTemplate3DIdEE
000000000001e2d4	ldrsb	w8, [sp, #0x3f]
000000000001e2d8	tbz	w8, #0x1f, 0x1e2e4
000000000001e2dc	ldr	x0, [sp, #0x28]
000000000001e2e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001e2e4	cmp	x19, #0x0
000000000001e2e8	ccmp	x20, #0x0, #0x4, ne
000000000001e2ec	b.eq	0x1e2f8
000000000001e2f0	mov	x0, x20
000000000001e2f4	bl	0x575998 ; symbol stub for: __ZdaPv
000000000001e2f8	mov	w0, #0x0
000000000001e2fc	ldp	x29, x30, [sp, #0x80]
000000000001e300	ldp	x20, x19, [sp, #0x70]
000000000001e304	ldp	x22, x21, [sp, #0x60]
000000000001e308	ldp	x24, x23, [sp, #0x50]
000000000001e30c	ldp	d9, d8, [sp, #0x40]
000000000001e310	add	sp, sp, #0x90
000000000001e314	ret
000000000001e318	b	0x1e32c
000000000001e31c	b	0x1e320
000000000001e320	mov	x21, x0
000000000001e324	b	0x1e340
000000000001e328	b	0x1e32c
000000000001e32c	mov	x21, x0
000000000001e330	ldrsb	w8, [sp, #0x3f]
000000000001e334	tbz	w8, #0x1f, 0x1e340
000000000001e338	ldr	x0, [sp, #0x28]
000000000001e33c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001e340	cmp	x19, #0x0
000000000001e344	ccmp	x20, #0x0, #0x4, ne
000000000001e348	b.eq	0x1e354
000000000001e34c	mov	x0, x20
000000000001e350	bl	0x575998 ; symbol stub for: __ZdaPv
000000000001e354	mov	x0, x21
000000000001e358	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdTextScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN15CdTextScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000001d8a8	sub	sp, sp, #0x160
000000000001d8ac	stp	x28, x27, [sp, #0x120]
000000000001d8b0	stp	x22, x21, [sp, #0x130]
000000000001d8b4	stp	x20, x19, [sp, #0x140]
000000000001d8b8	stp	x29, x30, [sp, #0x150]
000000000001d8bc	add	x29, sp, #0x150
000000000001d8c0	mov	x19, x1
000000000001d8c4	mov	x21, x0
000000000001d8c8	add	x20, sp, #0x18
000000000001d8cc	add	x0, sp, #0x18
000000000001d8d0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000001d8d4	ldr	x8, [x21]
000000000001d8d8	ldr	x8, [x8, #0x58]
000000000001d8dc	add	x1, sp, #0x18
000000000001d8e0	mov	x0, x21
000000000001d8e4	mov	x2, x19
000000000001d8e8	blr	x8
000000000001d8ec	mov	x19, x0
000000000001d8f0	add	x20, x20, #0x8
000000000001d8f4	mov	x8, sp
000000000001d8f8	mov	x0, x20
000000000001d8fc	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000001d900	add	x22, x21, #0x10
000000000001d904	ldrsb	w8, [x21, #0x27]
000000000001d908	tbz	w8, #0x1f, 0x1d914
000000000001d90c	ldr	x0, [x22]
000000000001d910	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d914	ldr	q0, [sp]
000000000001d918	str	q0, [x22]
000000000001d91c	ldr	x8, [sp, #0x10]
000000000001d920	str	x8, [x22, #0x10]
000000000001d924	adrp	x21, 1629 ; 0x67a000
000000000001d928	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d92c	ldr	x8, [x21]
000000000001d930	str	x8, [sp, #0x18]
000000000001d934	ldr	x9, [x21, #0x18]
000000000001d938	ldur	x8, [x8, #-0x18]
000000000001d93c	add	x22, sp, #0x18
000000000001d940	str	x9, [x22, x8]
000000000001d944	adrp	x8, 1629 ; 0x67a000
000000000001d948	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d94c	add	x8, x8, #0x10
000000000001d950	str	x8, [sp, #0x20]
000000000001d954	ldrsb	w8, [sp, #0x77]
000000000001d958	tbz	w8, #0x1f, 0x1d964
000000000001d95c	ldr	x0, [sp, #0x60]
000000000001d960	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d964	mov	x0, x20
000000000001d968	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000001d96c	add	x1, x21, #0x8
000000000001d970	add	x0, sp, #0x18
000000000001d974	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000001d978	add	x0, x22, #0x70
000000000001d97c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000001d980	mov	x0, x19
000000000001d984	ldp	x29, x30, [sp, #0x150]
000000000001d988	ldp	x20, x19, [sp, #0x140]
000000000001d98c	ldp	x22, x21, [sp, #0x130]
000000000001d990	ldp	x28, x27, [sp, #0x120]
000000000001d994	add	sp, sp, #0x160
000000000001d998	ret
000000000001d99c	b	0x1d9a0
000000000001d9a0	mov	x19, x0
000000000001d9a4	add	x0, sp, #0x18
000000000001d9a8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000001d9ac	mov	x0, x19
000000000001d9b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdTextScrapData::CdTextScrapData(TextPasteType)`

- **符号原名**：`__ZN15CdTextScrapDataC2E13TextPasteType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
000000000001c568	sub	sp, sp, #0x50
000000000001c56c	stp	x22, x21, [sp, #0x20]
000000000001c570	stp	x20, x19, [sp, #0x30]
000000000001c574	stp	x29, x30, [sp, #0x40]
000000000001c578	add	x29, sp, #0x40
000000000001c57c	mov	x20, x1
000000000001c580	mov	x19, x0
000000000001c584	bl	__ZN11CwReferenceC2Ev
000000000001c588	stp	xzr, xzr, [x0, #0x10]
000000000001c58c	str	xzr, [x0, #0x20]
000000000001c590	adrp	x8, 1632 ; 0x67c000
000000000001c594	add	x8, x8, #0x320
000000000001c598	movi.2d	v0, #0000000000000000
000000000001c59c	mov	x21, x0
000000000001c5a0	str	q0, [x21, #0x28]!
000000000001c5a4	str	x8, [x0]
000000000001c5a8	stur	q0, [x0, #0x38]
000000000001c5ac	stur	q0, [x0, #0x48]
000000000001c5b0	str	w20, [x0, #0x58]
000000000001c5b4	stp	xzr, xzr, [x0, #0x60]
000000000001c5b8	mov	x20, sp
000000000001c5bc	mov	x8, sp
000000000001c5c0	bl	__ZN19CdTextScrapDataImpl7SCreateEP15CdTextScrapData
000000000001c5c4	add	x8, sp, #0x10
000000000001c5c8	add	x0, x8, #0x8
000000000001c5cc	add	x20, x20, #0x8
000000000001c5d0	ldp	x8, x9, [sp]
000000000001c5d4	stp	xzr, xzr, [sp]
000000000001c5d8	ldp	x10, x11, [x19, #0x60]
000000000001c5dc	stp	x8, x9, [x19, #0x60]
000000000001c5e0	stp	x10, x11, [sp, #0x10]
000000000001c5e4	bl	__ZN5boost6detail12shared_countD2Ev
000000000001c5e8	mov	x0, x20
000000000001c5ec	bl	__ZN5boost6detail12shared_countD2Ev
000000000001c5f0	mov	x0, x19
000000000001c5f4	ldp	x29, x30, [sp, #0x40]
000000000001c5f8	ldp	x20, x19, [sp, #0x30]
000000000001c5fc	ldp	x22, x21, [sp, #0x20]
000000000001c600	add	sp, sp, #0x50
000000000001c604	ret
000000000001c608	mov	x20, x0
000000000001c60c	add	x0, x19, #0x68
000000000001c610	bl	__ZN5boost6detail12shared_countD2Ev
000000000001c614	ldrsb	w8, [x19, #0x3f]
000000000001c618	tbz	w8, #0x1f, 0x1c624
000000000001c61c	ldr	x0, [x21]
000000000001c620	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001c624	mov	x0, x19
000000000001c628	bl	__ZN17CdStringScrapDataD2Ev
000000000001c62c	mov	x0, x20
000000000001c630	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdTextScrapData::PutOnClipboard(bool) const`

- **符号原名**：`__ZNK15CdTextScrapData14PutOnClipboardEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000001d9b4	sub	sp, sp, #0x40
000000000001d9b8	stp	x22, x21, [sp, #0x10]
000000000001d9bc	stp	x20, x19, [sp, #0x20]
000000000001d9c0	stp	x29, x30, [sp, #0x30]
000000000001d9c4	add	x29, sp, #0x30
000000000001d9c8	mov	x20, x1
000000000001d9cc	mov	x19, x0
000000000001d9d0	ldr	x8, [x0]
000000000001d9d4	ldr	x8, [x8, #0x78]
000000000001d9d8	blr	x8
000000000001d9dc	cbz	w0, 0x1da60
000000000001d9e0	tbnz	w20, #0x0, 0x1d9f8
000000000001d9e4	ldr	x8, [x19]
000000000001d9e8	ldr	x8, [x8, #0x18]
000000000001d9ec	mov	x0, x19
000000000001d9f0	blr	x8
000000000001d9f4	cbz	w0, 0x1da60
000000000001d9f8	ldrsb	w8, [x19, #0x27]
000000000001d9fc	tbnz	w8, #0x1f, 0x1da08
000000000001da00	and	x20, x8, #0xff
000000000001da04	b	0x1da0c
000000000001da08	ldr	x20, [x19, #0x18]
000000000001da0c	add	x21, x19, #0x10
000000000001da10	ldr	x8, [x19]
000000000001da14	ldr	x8, [x8, #0x60]
000000000001da18	mov	x0, x19
000000000001da1c	blr	x8
000000000001da20	mov	x1, x0
000000000001da24	ldrsb	w8, [x19, #0x27]
000000000001da28	tbz	w8, #0x1f, 0x1da30
000000000001da2c	ldr	x21, [x21]
000000000001da30	mov	x0, x20
000000000001da34	mov	x2, x21
000000000001da38	bl	__Z9ClpBd_Puti17ClipboardDataTypePKv
000000000001da3c	strh	w0, [sp, #0xe]
000000000001da40	cbnz	w0, 0x1da60
000000000001da44	ldr	x0, [x19, #0x60]
000000000001da48	ldr	x8, [x0]
000000000001da4c	ldr	x8, [x8, #0x10]
000000000001da50	add	x2, sp, #0xe
000000000001da54	mov	x1, x19
000000000001da58	blr	x8
000000000001da5c	ldrh	w0, [sp, #0xe]
000000000001da60	sxth	w0, w0
000000000001da64	ldp	x29, x30, [sp, #0x30]
000000000001da68	ldp	x20, x19, [sp, #0x20]
000000000001da6c	ldp	x22, x21, [sp, #0x10]
000000000001da70	add	sp, sp, #0x40
000000000001da74	ret
```

### `CdTextScrapData::~CdTextScrapData()`

- **符号原名**：`__ZN15CdTextScrapDataD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000001c678	stp	x20, x19, [sp, #-0x20]!
000000000001c67c	stp	x29, x30, [sp, #0x10]
000000000001c680	add	x29, sp, #0x10
000000000001c684	mov	x19, x0
000000000001c688	adrp	x8, 1632 ; 0x67c000
000000000001c68c	add	x8, x8, #0x320
000000000001c690	str	x8, [x0]
000000000001c694	ldr	x0, [x0, #0x40]
000000000001c698	cbz	x0, 0x1c6a0
000000000001c69c	bl	__Z14Handle_DisposePPc
000000000001c6a0	ldr	x0, [x19, #0x50]
000000000001c6a4	cbz	x0, 0x1c6ac
000000000001c6a8	bl	__Z14Handle_DisposePPc
000000000001c6ac	ldr	x0, [x19, #0x48]
000000000001c6b0	cbz	x0, 0x1c6b8
000000000001c6b4	bl	__Z14Handle_DisposePPc
000000000001c6b8	add	x0, x19, #0x68
000000000001c6bc	bl	__ZN5boost6detail12shared_countD2Ev
000000000001c6c0	ldrsb	w8, [x19, #0x3f]
000000000001c6c4	tbz	w8, #0x1f, 0x1c6d0
000000000001c6c8	ldr	x0, [x19, #0x28]
000000000001c6cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001c6d0	mov	x0, x19
000000000001c6d4	ldp	x29, x30, [sp, #0x10]
000000000001c6d8	ldp	x20, x19, [sp], #0x20
000000000001c6dc	b	__ZN17CdStringScrapDataD2Ev
000000000001c6e0	bl	___clang_call_terminate
```

### `CdTextScrapData::IsPresentIn(CwPasteContext*) const`

- **符号原名**：`__ZNK15CdTextScrapData11IsPresentInEP14CwPasteContext`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000001d870	stp	x20, x19, [sp, #-0x20]!
000000000001d874	stp	x29, x30, [sp, #0x10]
000000000001d878	add	x29, sp, #0x10
000000000001d87c	mov	x19, x1
000000000001d880	ldr	x8, [x0]
000000000001d884	ldr	x8, [x8, #0x60]
000000000001d888	blr	x8
000000000001d88c	mov	x1, x0
000000000001d890	ldr	x8, [x19]
000000000001d894	ldr	x2, [x8, #0x18]
000000000001d898	mov	x0, x19
000000000001d89c	ldp	x29, x30, [sp, #0x10]
000000000001d8a0	ldp	x20, x19, [sp], #0x20
000000000001d8a4	br	x2
```

### `CdTextScrapData::HasData() const`

- **符号原名**：`__ZNK15CdTextScrapData7HasDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000001e47c	ldrsb	w8, [x0, #0x3f]
000000000001e480	tbnz	w8, #0x1f, 0x1e48c
000000000001e484	and	x8, x8, #0xff
000000000001e488	b	0x1e490
000000000001e48c	ldr	x8, [x0, #0x30]
000000000001e490	cmp	x8, #0x0
000000000001e494	cset	w0, ne
000000000001e498	ret
```

### `CdTextScrapData::~CdTextScrapData()`

- **符号原名**：`__ZN15CdTextScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000001c6e8	stp	x29, x30, [sp, #-0x10]!
000000000001c6ec	mov	x29, sp
000000000001c6f0	bl	__ZN15CdTextScrapDataD2Ev
000000000001c6f4	ldp	x29, x30, [sp], #0x10
000000000001c6f8	b	0x5759a4 ; symbol stub for: __ZdlPv
```


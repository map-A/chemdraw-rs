# 类反汇编规范：`CdCDXScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdCDXScrapData::CopyFromDocument(CdSelection const&)` | 37 | Complex |
| `CdCDXScrapData::PasteInDocument(Page*, PastePreference) const` | 179 | Complex |
| `CdCDXScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const` | 46 | Complex |
| `CdCDXScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 38 | Complex |
| `CdCDXScrapData::GoesOnClipboard() const` | 3 | Trivial/Inline |
| `CdCDXScrapData::~CdCDXScrapData()` | 1 | Trivial/Inline |
| `CdCDXScrapData::~CdCDXScrapData()` | 5 | Medium |
| `CdCDXScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |
| `CdCDXScrapData::GetScrapID() const` | 3 | Trivial/Inline |
| `CdCDXScrapData::GetScrapIDSize() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdCDXScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK14CdCDXScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：179 行

```asm
0000000000210e58	stp	x28, x27, [sp, #-0x40]!
0000000000210e5c	stp	x22, x21, [sp, #0x10]
0000000000210e60	stp	x20, x19, [sp, #0x20]
0000000000210e64	stp	x29, x30, [sp, #0x30]
0000000000210e68	add	x29, sp, #0x30
0000000000210e6c	sub	sp, sp, #0x270
0000000000210e70	mov	x21, x2
0000000000210e74	mov	x19, x1
0000000000210e78	mov	x20, x0
0000000000210e7c	ldr	x8, [x0]
0000000000210e80	ldr	x8, [x8, #0x18]
0000000000210e84	blr	x8
0000000000210e88	cbz	w0, 0x210eb8
0000000000210e8c	add	x0, x19, #0x518
0000000000210e90	ldr	x8, [x19, #0x518]
0000000000210e94	ldr	x8, [x8, #0xf8]
0000000000210e98	blr	x8
0000000000210e9c	ldr	x1, [x19, #0x570]
0000000000210ea0	sub	x0, x29, #0x48
0000000000210ea4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000210ea8	ldrsb	w8, [x20, #0x27]
0000000000210eac	tbnz	w8, #0x1f, 0x210ec0
0000000000210eb0	and	x2, x8, #0xff
0000000000210eb4	b	0x210ec4
0000000000210eb8	mov	w20, #0x0
0000000000210ebc	b	0x211054
0000000000210ec0	ldr	x2, [x20, #0x18]
0000000000210ec4	mov	x0, x20
0000000000210ec8	mov	x1, x19
0000000000210ecc	bl	__ZNK11CdScrapData10BeginPasteEP4Pagel
0000000000210ed0	mov	x0, sp
0000000000210ed4	bl	__ZN12DataImporterC1Ev
0000000000210ed8	mov	x0, sp
0000000000210edc	mov	x1, x21
0000000000210ee0	bl	__ZN12DataImporter18SetPastePreferenceE15PastePreference
0000000000210ee4	mov	x0, sp
0000000000210ee8	mov	w1, #0x4d53
0000000000210eec	movk	w1, #0x4348, lsl #16
0000000000210ef0	bl	__ZN12DataImporter18SetSpecifiedFormatE14FinderFileType
0000000000210ef4	mov	x0, sp
0000000000210ef8	mov	w1, #0x0
0000000000210efc	bl	__ZN12DataImporter22SetFormatDetectionModeENS_19FormatDetectionModeE
0000000000210f00	mov	x0, sp
0000000000210f04	mov	w1, #0x1
0000000000210f08	bl	__ZN12DataImporter39SetIgnoreDocumentLevelCustomAnnotationsEb
0000000000210f0c	add	x1, x20, #0x10
0000000000210f10	mov	x0, sp
0000000000210f14	mov	x2, x19
0000000000210f18	bl	__ZN12DataImporter6ImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Page
0000000000210f1c	ldrsb	w8, [sp, #0x17]
0000000000210f20	tbz	w8, #0x1f, 0x210f2c
0000000000210f24	ldr	x0, [sp]
0000000000210f28	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000210f2c	mov	w21, #0x0
0000000000210f30	ldr	x0, [x19, #0x8]
0000000000210f34	ldr	x8, [x0]
0000000000210f38	ldr	x8, [x8, #0x208]
0000000000210f3c	blr	x8
0000000000210f40	cbz	w0, 0x210fa0
0000000000210f44	bl	__Z18GetContextMenuPagev
0000000000210f48	cbnz	x0, 0x210fa0
0000000000210f4c	ldr	x8, [x19, #0x8]
0000000000210f50	add	x2, x8, #0x200
0000000000210f54	mov	x0, sp
0000000000210f58	mov	x1, x19
0000000000210f5c	mov	w3, #0x0
0000000000210f60	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000210f64	ldr	x0, [x19, #0x8]
0000000000210f68	ldr	x8, [x0]
0000000000210f6c	ldr	x8, [x8, #0x180]
0000000000210f70	mov	x22, sp
0000000000210f74	mov	x1, sp
0000000000210f78	blr	x8
0000000000210f7c	adrp	x8, 1135 ; 0x67f000
0000000000210f80	add	x8, x8, #0x120
0000000000210f84	add	x8, x8, #0x10
0000000000210f88	str	x8, [sp]
0000000000210f8c	add	x0, x22, #0x238
0000000000210f90	ldr	x1, [sp, #0x240]
0000000000210f94	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000210f98	mov	x0, sp
0000000000210f9c	bl	__ZN11CdSelectionD2Ev
0000000000210fa0	sxth	w2, w21
0000000000210fa4	mov	x0, x20
0000000000210fa8	mov	x1, x19
0000000000210fac	bl	__ZNK11CdScrapData8EndPasteEPK4Pages
0000000000210fb0	cmp	w0, #0x0
0000000000210fb4	cset	w20, eq
0000000000210fb8	cbz	w0, 0x211008
0000000000210fbc	ldr	x8, [x19, #0x8]
0000000000210fc0	add	x2, x8, #0x200
0000000000210fc4	mov	x0, sp
0000000000210fc8	mov	x1, x19
0000000000210fcc	mov	w3, #0x0
0000000000210fd0	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000210fd4	mov	x19, sp
0000000000210fd8	mov	x0, sp
0000000000210fdc	bl	__ZNK11CdSelection5ClearEv
0000000000210fe0	adrp	x8, 1135 ; 0x67f000
0000000000210fe4	add	x8, x8, #0x120
0000000000210fe8	add	x8, x8, #0x10
0000000000210fec	str	x8, [sp]
0000000000210ff0	add	x0, x19, #0x238
0000000000210ff4	ldr	x1, [sp, #0x240]
0000000000210ff8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000210ffc	mov	x0, sp
0000000000211000	bl	__ZN11CdSelectionD2Ev
0000000000211004	b	0x211048
0000000000211008	bl	__Z18GetContextMenuPagev
000000000021100c	cbnz	x0, 0x211048
0000000000211010	ldr	x8, [x19, #0x8]
0000000000211014	ldr	x8, [x8, #0x210]
0000000000211018	cbz	x8, 0x211048
000000000021101c	mov	x0, sp
0000000000211020	mov	x1, x19
0000000000211024	bl	__ZN19SpatialObjectPlacerC1ER4Page
0000000000211028	ldr	x8, [x19, #0x8]
000000000021102c	add	x1, x8, #0x200
0000000000211030	mov	x19, sp
0000000000211034	mov	x0, sp
0000000000211038	bl	__ZN19SpatialObjectPlacer22PlaceObjectsAtFreeSpotER11CDObjectSetI8CDObjectE
000000000021103c	add	x0, x19, #0x8
0000000000211040	ldr	x1, [sp, #0x10]
0000000000211044	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000211048	ldur	x1, [x29, #-0x40]
000000000021104c	sub	x0, x29, #0x48
0000000000211050	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000211054	mov	x0, x20
0000000000211058	add	sp, sp, #0x270
000000000021105c	ldp	x29, x30, [sp, #0x30]
0000000000211060	ldp	x20, x19, [sp, #0x20]
0000000000211064	ldp	x22, x21, [sp, #0x10]
0000000000211068	ldp	x28, x27, [sp], #0x40
000000000021106c	ret
0000000000211070	mov	x21, x0
0000000000211074	add	x0, x19, #0x8
0000000000211078	ldr	x1, [sp, #0x10]
000000000021107c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000211080	b	0x2110b8
0000000000211084	b	0x2110b4
0000000000211088	b	0x211090
000000000021108c	b	0x2110b4
0000000000211090	mov	x21, x0
0000000000211094	mov	x0, sp
0000000000211098	bl	__ZN14CdSetSelectionD1Ev
000000000021109c	b	0x2110b8
00000000002110a0	b	0x2110b4
00000000002110a4	mov	x22, x1
00000000002110a8	mov	x21, x0
00000000002110ac	b	0x2110e4
00000000002110b0	b	0x2110b4
00000000002110b4	mov	x21, x0
00000000002110b8	ldur	x1, [x29, #-0x40]
00000000002110bc	sub	x0, x29, #0x48
00000000002110c0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002110c4	mov	x0, x21
00000000002110c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000002110cc	mov	x22, x1
00000000002110d0	mov	x21, x0
00000000002110d4	ldrsb	w8, [sp, #0x17]
00000000002110d8	tbz	w8, #0x1f, 0x2110e4
00000000002110dc	ldr	x0, [sp]
00000000002110e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002110e4	cmp	w22, #0x1
00000000002110e8	b.ne	0x2110b8
00000000002110ec	mov	x0, x21
00000000002110f0	bl	0x575a1c ; symbol stub for: ___cxa_get_exception_ptr
00000000002110f4	mov	x1, x0
00000000002110f8	mov	x0, sp
00000000002110fc	bl	__ZN14OSErrExceptionC1ERKS_
0000000000211100	mov	x0, x21
0000000000211104	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000211108	ldrh	w21, [sp, #0x20]
000000000021110c	mov	x0, sp
0000000000211110	bl	__ZN14OSErrExceptionD2Ev
0000000000211114	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000211118	b	0x210f30
000000000021111c	b	0x2110b4
0000000000211120	bl	___clang_call_terminate
```

### `CdCDXScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const`

- **符号原名**：`__ZNK14CdCDXScrapData15PasteDirectFromEP4PagePNSt3__113basic_istreamIcNS2_11char_traitsIcEEEE15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
0000000000211124	sub	sp, sp, #0x70
0000000000211128	stp	x22, x21, [sp, #0x40]
000000000021112c	stp	x20, x19, [sp, #0x50]
0000000000211130	stp	x29, x30, [sp, #0x60]
0000000000211134	add	x29, sp, #0x60
0000000000211138	mov	x19, x3
000000000021113c	mov	x20, x2
0000000000211140	mov	x21, x1
0000000000211144	mov	w8, #0x1
0000000000211148	sturb	w8, [x29, #-0x21]
000000000021114c	stp	xzr, xzr, [sp, #0x20]
0000000000211150	str	xzr, [sp, #0x30]
0000000000211154	adrp	x1, 1027 ; 0x614000
0000000000211158	add	x1, x1, #0xcff ; literal pool for: ""
000000000021115c	add	x0, sp, #0x8
0000000000211160	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000211164	add	x5, sp, #0x20
0000000000211168	sub	x6, x29, #0x21
000000000021116c	add	x7, sp, #0x8
0000000000211170	mov	x0, x21
0000000000211174	mov	x1, x20
0000000000211178	mov	w2, #0x1
000000000021117c	mov	x3, x19
0000000000211180	mov	x4, #0x0
0000000000211184	bl	__Z7ReadCDXP4PagePNSt3__113basic_istreamIcNS1_11char_traitsIcEEEE11CDXReadType15PastePreferencePNS1_3mapIiP6CDAtomNS1_4lessIiEENS1_9allocatorINS1_4pairIKiSB_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS1_12basic_stringIcS4_NSE_IcEEEE
0000000000211188	mov	x19, x0
000000000021118c	ldrsb	w8, [sp, #0x1f]
0000000000211190	tbz	w8, #0x1f, 0x21119c
0000000000211194	ldr	x0, [sp, #0x8]
0000000000211198	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000021119c	ldurb	w8, [x29, #-0x21]
00000000002111a0	mov	w9, #-0x66
00000000002111a4	cmp	w8, #0x0
00000000002111a8	csel	w0, w19, w9, eq
00000000002111ac	ldp	x29, x30, [sp, #0x60]
00000000002111b0	ldp	x20, x19, [sp, #0x50]
00000000002111b4	ldp	x22, x21, [sp, #0x40]
00000000002111b8	add	sp, sp, #0x70
00000000002111bc	ret
00000000002111c0	mov	x19, x0
00000000002111c4	ldrsb	w8, [sp, #0x1f]
00000000002111c8	tbz	w8, #0x1f, 0x2111d4
00000000002111cc	ldr	x0, [sp, #0x8]
00000000002111d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002111d4	mov	x0, x19
00000000002111d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdCDXScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const`

- **符号原名**：`__ZNK14CdCDXScrapData12CopyDirectToEPNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000002111dc	sub	sp, sp, #0x40
00000000002111e0	stp	x20, x19, [sp, #0x20]
00000000002111e4	stp	x29, x30, [sp, #0x30]
00000000002111e8	add	x29, sp, #0x30
00000000002111ec	mov	x0, x2
00000000002111f0	mov	x19, x1
00000000002111f4	stp	xzr, xzr, [sp, #0x8]
00000000002111f8	str	xzr, [sp, #0x18]
00000000002111fc	add	x3, sp, #0x8
0000000000211200	mov	w1, #0x4d53
0000000000211204	movk	w1, #0x4348, lsl #16
0000000000211208	mov	x2, #0x0
000000000021120c	bl	__ZNK11CdSelection13GetFileFormatE14FinderFileTypePsRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000211210	mov	x20, x0
0000000000211214	ldrsb	w8, [sp, #0x1f]
0000000000211218	tbz	w8, #0x1f, 0x211224
000000000021121c	ldr	x0, [sp, #0x8]
0000000000211220	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000211224	ldrb	w8, [x20, #0x17]
0000000000211228	sxtb	w9, w8
000000000021122c	ldp	x10, x11, [x20]
0000000000211230	cmp	w9, #0x0
0000000000211234	csel	x1, x10, x20, lt
0000000000211238	csel	x2, x11, x8, lt
000000000021123c	mov	x0, x19
0000000000211240	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
0000000000211244	mov	w0, #0x0
0000000000211248	ldp	x29, x30, [sp, #0x30]
000000000021124c	ldp	x20, x19, [sp, #0x20]
0000000000211250	add	sp, sp, #0x40
0000000000211254	ret
0000000000211258	mov	x19, x0
000000000021125c	ldrsb	w8, [sp, #0x1f]
0000000000211260	tbz	w8, #0x1f, 0x21126c
0000000000211264	ldr	x0, [sp, #0x8]
0000000000211268	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000021126c	mov	x0, x19
0000000000211270	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdCDXScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN14CdCDXScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000210dc4	sub	sp, sp, #0x40
0000000000210dc8	stp	x20, x19, [sp, #0x20]
0000000000210dcc	stp	x29, x30, [sp, #0x30]
0000000000210dd0	add	x29, sp, #0x30
0000000000210dd4	mov	x20, x1
0000000000210dd8	mov	x19, x0
0000000000210ddc	ldr	x8, [x0]
0000000000210de0	ldr	x8, [x8, #0x18]
0000000000210de4	blr	x8
0000000000210de8	tbnz	w0, #0x0, 0x210e28
0000000000210dec	stp	xzr, xzr, [sp, #0x8]
0000000000210df0	str	xzr, [sp, #0x18]
0000000000210df4	add	x3, sp, #0x8
0000000000210df8	mov	x0, x20
0000000000210dfc	mov	w1, #0x4d53
0000000000210e00	movk	w1, #0x4348, lsl #16
0000000000210e04	mov	x2, #0x0
0000000000210e08	bl	__ZNK11CdSelection13GetFileFormatE14FinderFileTypePsRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000210e0c	mov	x1, x0
0000000000210e10	add	x0, x19, #0x10
0000000000210e14	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000210e18	ldrsb	w8, [sp, #0x1f]
0000000000210e1c	tbz	w8, #0x1f, 0x210e28
0000000000210e20	ldr	x0, [sp, #0x8]
0000000000210e24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000210e28	mov	w0, #0x0
0000000000210e2c	ldp	x29, x30, [sp, #0x30]
0000000000210e30	ldp	x20, x19, [sp, #0x20]
0000000000210e34	add	sp, sp, #0x40
0000000000210e38	ret
0000000000210e3c	mov	x19, x0
0000000000210e40	ldrsb	w8, [sp, #0x1f]
0000000000210e44	tbz	w8, #0x1f, 0x210e50
0000000000210e48	ldr	x0, [sp, #0x8]
0000000000210e4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000210e50	mov	x0, x19
0000000000210e54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdCDXScrapData::~CdCDXScrapData()`

- **符号原名**：`__ZN14CdCDXScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000211284	stp	x29, x30, [sp, #-0x10]!
0000000000211288	mov	x29, sp
000000000021128c	bl	__ZN17CdStringScrapDataD2Ev
0000000000211290	ldp	x29, x30, [sp], #0x10
0000000000211294	b	0x5759a4 ; symbol stub for: __ZdlPv
```


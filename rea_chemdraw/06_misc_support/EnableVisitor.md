# 类反汇编规范：`EnableVisitor`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `EnableVisitor::EnableVisitor(DocumentMac const*, Page const*, CDObject const*, cs::PointTemplate3D<double> const&)` | 86 | Complex |
| `EnableVisitor::EnableVisitor(DocumentMac const*, Page const*, CDObject const*, cs::PointTemplate3D<double> const&)` | 1 | Trivial/Inline |
| `EnableVisitor::~EnableVisitor()` | 27 | Medium |
| `EnableVisitor::~EnableVisitor()` | 1 | Trivial/Inline |
| `EnableVisitor::~EnableVisitor()` | 5 | Medium |
| `EnableVisitor::SGetCommandStatus(GUIVisitor*, unsigned int)` | 31 | Medium |
| `EnableVisitor::IsClickingInATemplate() const` | 42 | Complex |
| `EnableVisitor::HasOpenSheetDialogOverDocument() const` | 6 | Medium |
| `EnableVisitor::GetChemicalProperties() const` | 40 | Complex |
| `EnableVisitor::GetActiveSelection(bool) const` | 28 | Medium |
| `EnableVisitor::GetLabelChemicalProperties() const` | 90 | Complex |
| `EnableVisitor::GetSplineStats() const` | 15 | Medium |
| `EnableVisitor::TestCallback(EnableStatus (*)(EnableVisitor*))` | 29 | Medium |
| `EnableVisitor::TestEnableCondition(int)` | 46 | Complex |
| `EnableVisitor::GetGeometryData(int&, int&, int&, int&) const` | 131 | Complex |
| `EnableVisitor::VisitEnableable(Enableable*)` | 27 | Medium |
| `EnableVisitor::FindStatus(Enableable const*)` | 34 | Complex |
| `EnableVisitor::FindSelectionStatus(Enableable const*, EnableStatus)` | 32 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `EnableVisitor::GetGeometryData(int&, int&, int&, int&) const`

- **符号原名**：`__ZNK13EnableVisitor15GetGeometryDataERiS0_S0_S0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
000000000009f010	stp	d9, d8, [sp, #-0x70]!
000000000009f014	stp	x28, x27, [sp, #0x10]
000000000009f018	stp	x26, x25, [sp, #0x20]
000000000009f01c	stp	x24, x23, [sp, #0x30]
000000000009f020	stp	x22, x21, [sp, #0x40]
000000000009f024	stp	x20, x19, [sp, #0x50]
000000000009f028	stp	x29, x30, [sp, #0x60]
000000000009f02c	add	x29, sp, #0x60
000000000009f030	mov	x19, x4
000000000009f034	mov	x20, x3
000000000009f038	mov	x21, x2
000000000009f03c	mov	x23, x1
000000000009f040	mov	x22, x0
000000000009f044	mov	w0, #0x21
000000000009f048	bl	__Z18IsFeatureAvailable7Feature
000000000009f04c	cbz	w0, 0x9f07c
000000000009f050	ldr	w8, [x22, #0x1d8]
000000000009f054	cmn	w8, #0x1
000000000009f058	b.eq	0x9f0b0
000000000009f05c	ldr	w8, [x22, #0x1d8]
000000000009f060	str	w8, [x23]
000000000009f064	ldr	w8, [x22, #0x1dc]
000000000009f068	str	w8, [x21]
000000000009f06c	ldr	w8, [x22, #0x1e0]
000000000009f070	str	w8, [x20]
000000000009f074	ldr	w8, [x22, #0x1e4]
000000000009f078	b	0x9f08c
000000000009f07c	mov	w8, #0x0
000000000009f080	str	wzr, [x23]
000000000009f084	str	wzr, [x21]
000000000009f088	str	wzr, [x20]
000000000009f08c	str	w8, [x19]
000000000009f090	ldp	x29, x30, [sp, #0x60]
000000000009f094	ldp	x20, x19, [sp, #0x50]
000000000009f098	ldp	x22, x21, [sp, #0x40]
000000000009f09c	ldp	x24, x23, [sp, #0x30]
000000000009f0a0	ldp	x26, x25, [sp, #0x20]
000000000009f0a4	ldp	x28, x27, [sp, #0x10]
000000000009f0a8	ldp	d9, d8, [sp], #0x70
000000000009f0ac	ret
000000000009f0b0	mov	x0, x22
000000000009f0b4	mov	w1, #0x1
000000000009f0b8	bl	__ZNK13EnableVisitor18GetActiveSelectionEb
000000000009f0bc	cbz	x0, 0x9f05c
000000000009f0c0	mov	x24, x0
000000000009f0c4	ldr	x8, [x0]
000000000009f0c8	ldr	x8, [x8, #0xe8]
000000000009f0cc	blr	x8
000000000009f0d0	ldr	x8, [x24, #0x20]
000000000009f0d4	ldr	x8, [x8, #0x10]
000000000009f0d8	str	w8, [x22, #0x1d8]
000000000009f0dc	str	xzr, [x22, #0x1e0]
000000000009f0e0	str	wzr, [x22, #0x1dc]
000000000009f0e4	mov	x0, x24
000000000009f0e8	bl	__ZNK11CdSelection23RefreshCachedGeometriesEv
000000000009f0ec	ldr	x8, [x24, #0xc8]
000000000009f0f0	ldr	x26, [x8]
000000000009f0f4	mov	x0, x24
000000000009f0f8	bl	__ZNK11CdSelection23RefreshCachedGeometriesEv
000000000009f0fc	ldr	x8, [x24, #0xc8]
000000000009f100	add	x8, x8, #0x8
000000000009f104	cmp	x26, x8
000000000009f108	b.eq	0x9f05c
000000000009f10c	adrp	x25, 1519 ; 0x68e000
000000000009f110	add	x25, x25, #0xe58
000000000009f114	add	x27, x22, #0x1dc
000000000009f118	movi.2s	v8, #0x1
000000000009f11c	ldr	x28, [x26, #0x20]
000000000009f120	cbz	x28, 0x9f1d0
000000000009f124	mov	x0, x28
000000000009f128	mov	x1, x25
000000000009f12c	adrp	x2, 1520 ; 0x68f000
000000000009f130	add	x2, x2, #0x3c8
000000000009f134	mov	x3, #0x0
000000000009f138	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000009f13c	cbz	x0, 0x9f150
000000000009f140	ldr	w8, [x22, #0x1d8]
000000000009f144	add	w8, w8, #0x1
000000000009f148	str	w8, [x22, #0x1d8]
000000000009f14c	b	0x9f1d0
000000000009f150	mov	x0, x28
000000000009f154	mov	x1, x25
000000000009f158	adrp	x2, 1519 ; 0x68e000
000000000009f15c	add	x2, x2, #0xea8
000000000009f160	mov	x3, #0x0
000000000009f164	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000009f168	cbz	x0, 0x9f17c
000000000009f16c	ldr	d0, [x27]
000000000009f170	add.2s	v0, v0, v8
000000000009f174	str	d0, [x27]
000000000009f178	b	0x9f1d0
000000000009f17c	mov	x0, x28
000000000009f180	mov	x1, x25
000000000009f184	adrp	x2, 1519 ; 0x68e000
000000000009f188	add	x2, x2, #0xe90
000000000009f18c	mov	x3, #0x0
000000000009f190	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000009f194	cbz	x0, 0x9f1a8
000000000009f198	ldr	w8, [x27]
000000000009f19c	add	w8, w8, #0x1
000000000009f1a0	str	w8, [x27]
000000000009f1a4	b	0x9f1d0
000000000009f1a8	mov	x0, x28
000000000009f1ac	mov	x1, x25
000000000009f1b0	adrp	x2, 1520 ; 0x68f000
000000000009f1b4	add	x2, x2, #0xdf8
000000000009f1b8	mov	x3, #0x0
000000000009f1bc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000009f1c0	cbz	x0, 0x9f1d0
000000000009f1c4	ldr	w8, [x22, #0x1e4]
000000000009f1c8	add	w8, w8, #0x1
000000000009f1cc	str	w8, [x22, #0x1e4]
000000000009f1d0	ldr	x8, [x26, #0x8]
000000000009f1d4	cbz	x8, 0x9f1e8
000000000009f1d8	mov	x28, x8
000000000009f1dc	ldr	x8, [x8]
000000000009f1e0	cbnz	x8, 0x9f1d8
000000000009f1e4	b	0x9f1fc
000000000009f1e8	ldr	x28, [x26, #0x10]
000000000009f1ec	ldr	x8, [x28]
000000000009f1f0	cmp	x8, x26
000000000009f1f4	mov	x26, x28
000000000009f1f8	b.ne	0x9f1e8
000000000009f1fc	mov	x0, x24
000000000009f200	bl	__ZNK11CdSelection23RefreshCachedGeometriesEv
000000000009f204	ldr	x8, [x24, #0xc8]
000000000009f208	add	x8, x8, #0x8
000000000009f20c	mov	x26, x28
000000000009f210	cmp	x28, x8
000000000009f214	b.ne	0x9f11c
000000000009f218	b	0x9f05c
```

### `EnableVisitor::GetLabelChemicalProperties() const`

- **符号原名**：`__ZNK13EnableVisitor26GetLabelChemicalPropertiesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000009ed40	stp	x24, x23, [sp, #-0x40]!
000000000009ed44	stp	x22, x21, [sp, #0x10]
000000000009ed48	stp	x20, x19, [sp, #0x20]
000000000009ed4c	stp	x29, x30, [sp, #0x30]
000000000009ed50	add	x29, sp, #0x30
000000000009ed54	mov	x19, x0
000000000009ed58	ldrb	w8, [x0, #0x58]
000000000009ed5c	cbnz	w8, 0x9ee90
000000000009ed60	mov	w8, #0x1
000000000009ed64	strb	w8, [x19, #0x58]
000000000009ed68	ldr	x20, [x19, #0x50]
000000000009ed6c	cbnz	x20, 0x9ed90
000000000009ed70	ldr	x0, [x19, #0x20]
000000000009ed74	cbz	x0, 0x9ed84
000000000009ed78	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000009ed7c	mov	x20, x0
000000000009ed80	b	0x9ed90
000000000009ed84	ldr	x8, [x19, #0x28]
000000000009ed88	cbz	x8, 0x9ee90
000000000009ed8c	add	x20, x8, #0x2b8
000000000009ed90	mov	x0, x20
000000000009ed94	bl	__ZNK11CdSelection19RefreshCachedTitlesEv
000000000009ed98	ldr	x8, [x20, #0x70]
000000000009ed9c	ldr	x8, [x8, #0x10]
000000000009eda0	cbnz	x8, 0x9edb8
000000000009eda4	mov	x0, x20
000000000009eda8	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000009edac	ldr	x8, [x20, #0xb0]
000000000009edb0	ldr	x8, [x8, #0x10]
000000000009edb4	cbz	x8, 0x9ee90
000000000009edb8	mov	x0, x20
000000000009edbc	bl	__ZNK11CdSelection19RefreshCachedTitlesEv
000000000009edc0	ldr	x22, [x20, #0x70]
000000000009edc4	ldr	x23, [x22], #0x8
000000000009edc8	cmp	x23, x22
000000000009edcc	b.eq	0x9ee24
000000000009edd0	add	x21, x19, #0x60
000000000009edd4	ldr	x8, [x23, #0x20]
000000000009edd8	cbz	x8, 0x9edec
000000000009eddc	ldr	x1, [x8, #0x80]
000000000009ede0	add	x2, x8, #0x88
000000000009ede4	mov	x0, x21
000000000009ede8	bl	__ZNSt3__13setIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE6insertB8ue170006INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000009edec	ldr	x9, [x23, #0x8]
000000000009edf0	cbz	x9, 0x9ee04
000000000009edf4	mov	x8, x9
000000000009edf8	ldr	x9, [x9]
000000000009edfc	cbnz	x9, 0x9edf4
000000000009ee00	b	0x9ee18
000000000009ee04	ldr	x8, [x23, #0x10]
000000000009ee08	ldr	x9, [x8]
000000000009ee0c	cmp	x9, x23
000000000009ee10	mov	x23, x8
000000000009ee14	b.ne	0x9ee04
000000000009ee18	mov	x23, x8
000000000009ee1c	cmp	x8, x22
000000000009ee20	b.ne	0x9edd4
000000000009ee24	mov	x0, x20
000000000009ee28	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000009ee2c	ldr	x21, [x20, #0xb0]
000000000009ee30	ldr	x22, [x21], #0x8
000000000009ee34	cmp	x22, x21
000000000009ee38	b.eq	0x9ee90
000000000009ee3c	add	x20, x19, #0x60
000000000009ee40	ldr	x8, [x22, #0x20]
000000000009ee44	cbz	x8, 0x9ee58
000000000009ee48	ldr	x1, [x8, #0x80]
000000000009ee4c	add	x2, x8, #0x88
000000000009ee50	mov	x0, x20
000000000009ee54	bl	__ZNSt3__13setIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE6insertB8ue170006INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000009ee58	ldr	x9, [x22, #0x8]
000000000009ee5c	cbz	x9, 0x9ee70
000000000009ee60	mov	x8, x9
000000000009ee64	ldr	x9, [x9]
000000000009ee68	cbnz	x9, 0x9ee60
000000000009ee6c	b	0x9ee84
000000000009ee70	ldr	x8, [x22, #0x10]
000000000009ee74	ldr	x9, [x8]
000000000009ee78	cmp	x9, x22
000000000009ee7c	mov	x22, x8
000000000009ee80	b.ne	0x9ee70
000000000009ee84	mov	x22, x8
000000000009ee88	cmp	x8, x21
000000000009ee8c	b.ne	0x9ee40
000000000009ee90	add	x0, x19, #0x60
000000000009ee94	ldp	x29, x30, [sp, #0x30]
000000000009ee98	ldp	x20, x19, [sp, #0x20]
000000000009ee9c	ldp	x22, x21, [sp, #0x10]
000000000009eea0	ldp	x24, x23, [sp], #0x40
000000000009eea4	ret
```

### `EnableVisitor::EnableVisitor(DocumentMac const*, Page const*, CDObject const*, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN13EnableVisitorC2EPK11DocumentMacPK4PagePK8CDObjectRKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
000000000009e910	stp	x28, x27, [sp, #-0x60]!
000000000009e914	stp	x26, x25, [sp, #0x10]
000000000009e918	stp	x24, x23, [sp, #0x20]
000000000009e91c	stp	x22, x21, [sp, #0x30]
000000000009e920	stp	x20, x19, [sp, #0x40]
000000000009e924	stp	x29, x30, [sp, #0x50]
000000000009e928	add	x29, sp, #0x50
000000000009e92c	mov	x20, x0
000000000009e930	str	wzr, [x0, #0x8]
000000000009e934	adrp	x8, 1506 ; 0x680000
000000000009e938	add	x8, x8, #0xe10
000000000009e93c	str	x8, [x0]
000000000009e940	mov	x27, x0
000000000009e944	str	xzr, [x27, #0x10]!
000000000009e948	stp	xzr, x1, [x0, #0x18]
000000000009e94c	stp	x2, x3, [x0, #0x28]
000000000009e950	ldr	q0, [x4]
000000000009e954	stur	q0, [x0, #0x38]
000000000009e958	ldr	d0, [x4, #0x10]
000000000009e95c	str	d0, [x0, #0x48]
000000000009e960	str	xzr, [x0, #0x50]
000000000009e964	strb	wzr, [x0, #0x58]
000000000009e968	mov	x25, x0
000000000009e96c	str	xzr, [x25, #0x68]!
000000000009e970	mov	x19, x0
000000000009e974	str	x25, [x19, #0x60]!
000000000009e978	str	xzr, [x0, #0x70]
000000000009e97c	strb	wzr, [x0, #0x78]
000000000009e980	str	xzr, [x0, #0x90]
000000000009e984	mov	x26, x0
000000000009e988	str	xzr, [x26, #0x88]!
000000000009e98c	mov	x21, x0
000000000009e990	str	x26, [x21, #0x80]!
000000000009e994	add	x22, x21, #0x18
000000000009e998	mov	x0, x22
000000000009e99c	bl	__ZN11SplineStatsC2Ev
000000000009e9a0	add	x8, x21, #0x158
000000000009e9a4	adrp	x9, 1260 ; 0x58a000
000000000009e9a8	ldr	q0, [x9, #0x340]
000000000009e9ac	str	q0, [x8]
000000000009e9b0	ldr	x24, [x20, #0x30]
000000000009e9b4	cbz	x24, 0x9e9d0
000000000009e9b8	mov	w0, #0x240
000000000009e9bc	bl	0x5759bc ; symbol stub for: __Znwm
000000000009e9c0	mov	x23, x0
000000000009e9c4	mov	x1, x24
000000000009e9c8	bl	__ZN16CdSpecificObjectC1EPK8CDObject
000000000009e9cc	str	x23, [x20, #0x50]
000000000009e9d0	bl	__ZN12CommandStash8InstanceEv
000000000009e9d4	ldp	x9, x8, [x0, #0x68]
000000000009e9d8	subs	x8, x8, x9
000000000009e9dc	asr	x23, x8, #3
000000000009e9e0	str	x23, [x20, #0x18]
000000000009e9e4	b.eq	0x9ea0c
000000000009e9e8	asr	x9, x8, #1
000000000009e9ec	cmp	x8, #0x0
000000000009e9f0	csinv	x0, x9, xzr, ge
000000000009e9f4	bl	0x5759b0 ; symbol stub for: __Znam
000000000009e9f8	str	x0, [x27]
000000000009e9fc	cmp	x23, #0x1
000000000009ea00	csinc	x8, x23, xzr, hi
000000000009ea04	lsl	x1, x8, #2
000000000009ea08	bl	0x575b84 ; symbol stub for: _bzero
000000000009ea0c	mov	x0, x20
000000000009ea10	ldp	x29, x30, [sp, #0x50]
000000000009ea14	ldp	x20, x19, [sp, #0x40]
000000000009ea18	ldp	x22, x21, [sp, #0x30]
000000000009ea1c	ldp	x24, x23, [sp, #0x20]
000000000009ea20	ldp	x26, x25, [sp, #0x10]
000000000009ea24	ldp	x28, x27, [sp], #0x60
000000000009ea28	ret
000000000009ea2c	mov	x20, x0
000000000009ea30	mov	x0, x23
000000000009ea34	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009ea38	b	0x9ea40
000000000009ea3c	mov	x20, x0
000000000009ea40	mov	x0, x22
000000000009ea44	bl	__ZN11SplineStatsD2Ev
000000000009ea48	ldr	x1, [x26]
000000000009ea4c	mov	x0, x21
000000000009ea50	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000009ea54	ldr	x1, [x25]
000000000009ea58	mov	x0, x19
000000000009ea5c	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000009ea60	mov	x0, x20
000000000009ea64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `EnableVisitor::TestEnableCondition(int)`

- **符号原名**：`__ZN13EnableVisitor19TestEnableConditionEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000009ef58	stp	x22, x21, [sp, #-0x30]!
000000000009ef5c	stp	x20, x19, [sp, #0x10]
000000000009ef60	stp	x29, x30, [sp, #0x20]
000000000009ef64	add	x29, sp, #0x20
000000000009ef68	cmn	w1, #0x1
000000000009ef6c	b.eq	0x9efdc
000000000009ef70	mov	x20, x1
000000000009ef74	mov	x19, x0
000000000009ef78	ldr	x8, [x0, #0x18]
000000000009ef7c	cmp	x8, w1, sxtw
000000000009ef80	b.ls	0x9efdc
000000000009ef84	sxtw	x21, w20
000000000009ef88	ldr	x8, [x19, #0x10]
000000000009ef8c	ldr	w0, [x8, x21, lsl #2]
000000000009ef90	cmp	w0, #0x3
000000000009ef94	b.eq	0x9efe0
000000000009ef98	cmp	w0, #0x1
000000000009ef9c	b.eq	0x9efe0
000000000009efa0	cbnz	w0, 0x9eff0
000000000009efa4	bl	__ZN12CommandStash8InstanceEv
000000000009efa8	mov	x1, x20
000000000009efac	bl	__ZNK12CommandStash20GetNthEnableCallbackEi
000000000009efb0	cbz	x0, 0x9efdc
000000000009efb4	mov	x8, x0
000000000009efb8	mov	x0, x19
000000000009efbc	blr	x8
000000000009efc0	sub	w8, w0, #0x1
000000000009efc4	cmp	w8, #0x4
000000000009efc8	b.hi	0x9eff8
000000000009efcc	adrp	x9, 1260 ; 0x58a000
000000000009efd0	add	x9, x9, #0x380
000000000009efd4	ldr	w0, [x9, w8, sxtw #2]
000000000009efd8	b	0x9effc
000000000009efdc	mov	w0, #0x3
000000000009efe0	ldp	x29, x30, [sp, #0x20]
000000000009efe4	ldp	x20, x19, [sp, #0x10]
000000000009efe8	ldp	x22, x21, [sp], #0x30
000000000009efec	ret
000000000009eff0	mov	w0, #0x2
000000000009eff4	b	0x9efe0
000000000009eff8	mov	w0, #0x3
000000000009effc	cmp	w8, #0x2
000000000009f000	b.hi	0x9efe0
000000000009f004	ldr	x8, [x19, #0x10]
000000000009f008	str	w0, [x8, x21, lsl #2]
000000000009f00c	b	0x9efe0
```

### `EnableVisitor::IsClickingInATemplate() const`

- **符号原名**：`__ZNK13EnableVisitor21IsClickingInATemplateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000009eb70	sub	sp, sp, #0x40
000000000009eb74	stp	x22, x21, [sp, #0x10]
000000000009eb78	stp	x20, x19, [sp, #0x20]
000000000009eb7c	stp	x29, x30, [sp, #0x30]
000000000009eb80	add	x29, sp, #0x30
000000000009eb84	mov	x19, x0
000000000009eb88	ldr	x0, [x0, #0x20]
000000000009eb8c	cbz	x0, 0x9ebe8
000000000009eb90	ldr	x20, [x19, #0x28]
000000000009eb94	cbz	x20, 0x9ebe8
000000000009eb98	ldr	x8, [x0]
000000000009eb9c	ldr	x9, [x8, #0x70]
000000000009eba0	mov	x8, sp
000000000009eba4	blr	x9
000000000009eba8	ldr	x20, [x20, #0x2b0]
000000000009ebac	ldr	d0, [x19, #0x38]
000000000009ebb0	mov	x0, x20
000000000009ebb4	bl	__ZNK8DocScale17InternToCurXCoordEd
000000000009ebb8	mov	x21, x0
000000000009ebbc	ldr	d0, [x19, #0x40]
000000000009ebc0	mov	x0, x20
000000000009ebc4	bl	__ZNK8DocScale17InternToCurYCoordEd
000000000009ebc8	ldr	w8, [sp, #0xc]
000000000009ebcc	ldp	w10, w9, [sp]
000000000009ebd0	cmp	w9, w21
000000000009ebd4	ccmp	w8, w21, #0x4, le
000000000009ebd8	ccmp	w10, w0, #0x0, gt
000000000009ebdc	b.le	0x9ebf0
000000000009ebe0	mov	w8, #0x1
000000000009ebe4	b	0x9ec00
000000000009ebe8	mov	w8, #0x0
000000000009ebec	b	0x9ec00
000000000009ebf0	ldr	w8, [sp, #0x8]
000000000009ebf4	cmp	w8, w0
000000000009ebf8	cset	w8, gt
000000000009ebfc	eor	w8, w8, #0x1
000000000009ec00	and	w0, w8, #0x1
000000000009ec04	ldp	x29, x30, [sp, #0x30]
000000000009ec08	ldp	x20, x19, [sp, #0x20]
000000000009ec0c	ldp	x22, x21, [sp, #0x10]
000000000009ec10	add	sp, sp, #0x40
000000000009ec14	ret
```

### `EnableVisitor::GetChemicalProperties() const`

- **符号原名**：`__ZNK13EnableVisitor21GetChemicalPropertiesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000009ec30	stp	x22, x21, [sp, #-0x30]!
000000000009ec34	stp	x20, x19, [sp, #0x10]
000000000009ec38	stp	x29, x30, [sp, #0x20]
000000000009ec3c	add	x29, sp, #0x20
000000000009ec40	mov	x19, x0
000000000009ec44	ldrb	w8, [x0, #0x78]
000000000009ec48	cbnz	w8, 0x9ecbc
000000000009ec4c	mov	w8, #0x1
000000000009ec50	strb	w8, [x19, #0x78]
000000000009ec54	mov	x0, x19
000000000009ec58	mov	w1, #0x1
000000000009ec5c	bl	__ZNK13EnableVisitor18GetActiveSelectionEb
000000000009ec60	mov	x21, x0
000000000009ec64	add	x20, x19, #0x80
000000000009ec68	mov	x0, x19
000000000009ec6c	bl	__ZNK13EnableVisitor26GetLabelChemicalPropertiesEv
000000000009ec70	ldr	x22, [x0]
000000000009ec74	mov	x0, x19
000000000009ec78	bl	__ZNK13EnableVisitor26GetLabelChemicalPropertiesEv
000000000009ec7c	add	x2, x0, #0x8
000000000009ec80	mov	x0, x20
000000000009ec84	mov	x1, x22
000000000009ec88	bl	__ZNSt3__13setIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE6insertB8ue170006INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000009ec8c	cbz	x21, 0x9ecbc
000000000009ec90	mov	x0, x21
000000000009ec94	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
000000000009ec98	ldr	x8, [x21, #0xe8]
000000000009ec9c	ldr	x22, [x8]
000000000009eca0	mov	x0, x21
000000000009eca4	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
000000000009eca8	ldr	x8, [x21, #0xe8]
000000000009ecac	add	x2, x8, #0x8
000000000009ecb0	mov	x0, x20
000000000009ecb4	mov	x1, x22
000000000009ecb8	bl	__ZNSt3__13setIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE6insertB8ue170006INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000009ecbc	add	x0, x19, #0x80
000000000009ecc0	ldp	x29, x30, [sp, #0x20]
000000000009ecc4	ldp	x20, x19, [sp, #0x10]
000000000009ecc8	ldp	x22, x21, [sp], #0x30
000000000009eccc	ret
```

### `EnableVisitor::FindStatus(Enableable const*)`

- **符号原名**：`__ZN13EnableVisitor10FindStatusEPK10Enableable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000009f288	stp	x22, x21, [sp, #-0x30]!
000000000009f28c	stp	x20, x19, [sp, #0x10]
000000000009f290	stp	x29, x30, [sp, #0x20]
000000000009f294	add	x29, sp, #0x20
000000000009f298	mov	x19, x1
000000000009f29c	mov	x20, x0
000000000009f2a0	mov	x0, x1
000000000009f2a4	bl	__ZNK10Enableable14GetEnableIndexEv
000000000009f2a8	tbnz	w0, #0x1f, 0x9f2d8
000000000009f2ac	mov	x21, x0
000000000009f2b0	ldr	x8, [x19]
000000000009f2b4	ldr	x8, [x8, #0x10]
000000000009f2b8	mov	x0, x19
000000000009f2bc	blr	x8
000000000009f2c0	str	w0, [x20, #0x8]
000000000009f2c4	mov	x0, x20
000000000009f2c8	mov	x1, x21
000000000009f2cc	bl	__ZN13EnableVisitor19TestEnableConditionEi
000000000009f2d0	cmp	w0, #0x3
000000000009f2d4	b.ne	0x9f2e4
000000000009f2d8	mov	x8, #0x0
000000000009f2dc	mov	w9, #0x3
000000000009f2e0	b	0x9f2fc
000000000009f2e4	mov	x2, x0
000000000009f2e8	mov	x0, x20
000000000009f2ec	mov	x1, x19
000000000009f2f0	bl	__ZN13EnableVisitor19FindSelectionStatusEPK10Enableable12EnableStatus
000000000009f2f4	and	x8, x0, #0xffffffff00000000
000000000009f2f8	and	x9, x0, #0xffffffff
000000000009f2fc	orr	x0, x9, x8
000000000009f300	ldp	x29, x30, [sp, #0x20]
000000000009f304	ldp	x20, x19, [sp, #0x10]
000000000009f308	ldp	x22, x21, [sp], #0x30
000000000009f30c	ret
```

### `EnableVisitor::FindSelectionStatus(Enableable const*, EnableStatus)`

- **符号原名**：`__ZN13EnableVisitor19FindSelectionStatusEPK10Enableable12EnableStatus`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000009f310	stp	x22, x21, [sp, #-0x30]!
000000000009f314	stp	x20, x19, [sp, #0x10]
000000000009f318	stp	x29, x30, [sp, #0x20]
000000000009f31c	add	x29, sp, #0x20
000000000009f320	mov	x19, x2
000000000009f324	mov	x20, x0
000000000009f328	ldr	x8, [x1]
000000000009f32c	ldr	x8, [x8, #0x10]
000000000009f330	mov	x0, x1
000000000009f334	blr	x8
000000000009f338	cbz	w0, 0x9f374
000000000009f33c	mov	x21, x0
000000000009f340	bl	__ZN12CommandStash8InstanceEv
000000000009f344	mov	x1, x21
000000000009f348	bl	__ZNK12CommandStash10GetHandlerEj
000000000009f34c	cbz	x0, 0x9f374
000000000009f350	ldr	x8, [x0, #0x10]
000000000009f354	cbz	x8, 0x9f378
000000000009f358	mov	x0, x20
000000000009f35c	mov	x1, x21
000000000009f360	mov	x2, x19
000000000009f364	blr	x8
000000000009f368	mov	x19, x0
000000000009f36c	and	x8, x0, #0xffffffff00000000
000000000009f370	b	0x9f378
000000000009f374	mov	x8, #0x0
000000000009f378	mov	w9, w19
000000000009f37c	orr	x0, x8, x9
000000000009f380	ldp	x29, x30, [sp, #0x20]
000000000009f384	ldp	x20, x19, [sp, #0x10]
000000000009f388	ldp	x22, x21, [sp], #0x30
000000000009f38c	ret
```

### `EnableVisitor::SGetCommandStatus(GUIVisitor*, unsigned int)`

- **符号原名**：`__ZN13EnableVisitor17SGetCommandStatusEP10GUIVisitorj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000009eaf0	sub	sp, sp, #0x40
000000000009eaf4	stp	x20, x19, [sp, #0x20]
000000000009eaf8	stp	x29, x30, [sp, #0x30]
000000000009eafc	add	x29, sp, #0x30
000000000009eb00	mov	x19, x0
000000000009eb04	cbz	x0, 0x9eb44
000000000009eb08	add	x0, sp, #0x8
000000000009eb0c	bl	__ZN10EnableableC2Ej
000000000009eb10	adrp	x8, 1506 ; 0x680000
000000000009eb14	add	x8, x8, #0xe50
000000000009eb18	add	x8, x8, #0x10
000000000009eb1c	str	x8, [sp, #0x8]
000000000009eb20	str	xzr, [sp, #0x18]
000000000009eb24	ldr	x8, [x19]
000000000009eb28	ldr	x8, [x8, #0x10]
000000000009eb2c	add	x1, sp, #0x8
000000000009eb30	mov	x0, x19
000000000009eb34	blr	x8
000000000009eb38	ldr	w19, [sp, #0x18]
000000000009eb3c	add	x0, sp, #0x8
000000000009eb40	bl	__ZN10EnableableD2Ev
000000000009eb44	mov	x0, x19
000000000009eb48	ldp	x29, x30, [sp, #0x30]
000000000009eb4c	ldp	x20, x19, [sp, #0x20]
000000000009eb50	add	sp, sp, #0x40
000000000009eb54	ret
000000000009eb58	mov	x19, x0
000000000009eb5c	add	x0, sp, #0x8
000000000009eb60	bl	__ZN10EnableableD2Ev
000000000009eb64	mov	x0, x19
000000000009eb68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `EnableVisitor::TestCallback(EnableStatus (*)(EnableVisitor*))`

- **符号原名**：`__ZN13EnableVisitor12TestCallbackEPF12EnableStatusPS_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000009eee4	sub	sp, sp, #0x30
000000000009eee8	stp	x20, x19, [sp, #0x10]
000000000009eeec	stp	x29, x30, [sp, #0x20]
000000000009eef0	add	x29, sp, #0x20
000000000009eef4	str	x1, [sp, #0x8]
000000000009eef8	cbz	x1, 0x9ef2c
000000000009eefc	mov	x19, x0
000000000009ef00	bl	__ZN12CommandStash8InstanceEv
000000000009ef04	ldr	x1, [sp, #0x8]
000000000009ef08	bl	__ZNK12CommandStash25GetEnableIndexForCallbackEPF12EnableStatusP13EnableVisitorE
000000000009ef0c	cmn	w0, #0x1
000000000009ef10	b.eq	0x9ef40
000000000009ef14	mov	x1, x0
000000000009ef18	mov	x0, x19
000000000009ef1c	ldp	x29, x30, [sp, #0x20]
000000000009ef20	ldp	x20, x19, [sp, #0x10]
000000000009ef24	add	sp, sp, #0x30
000000000009ef28	b	__ZN13EnableVisitor19TestEnableConditionEi
000000000009ef2c	mov	w0, #0x3
000000000009ef30	ldp	x29, x30, [sp, #0x20]
000000000009ef34	ldp	x20, x19, [sp, #0x10]
000000000009ef38	add	sp, sp, #0x30
000000000009ef3c	ret
000000000009ef40	mov	x0, x19
000000000009ef44	ldr	x1, [sp, #0x8]
000000000009ef48	ldp	x29, x30, [sp, #0x20]
000000000009ef4c	ldp	x20, x19, [sp, #0x10]
000000000009ef50	add	sp, sp, #0x30
000000000009ef54	br	x1
```

### `EnableVisitor::GetActiveSelection(bool) const`

- **符号原名**：`__ZNK13EnableVisitor18GetActiveSelectionEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000009ecd0	stp	x20, x19, [sp, #-0x20]!
000000000009ecd4	stp	x29, x30, [sp, #0x10]
000000000009ecd8	add	x29, sp, #0x10
000000000009ecdc	mov	x19, x0
000000000009ece0	cbz	w1, 0x9ed00
000000000009ece4	ldr	x0, [x19, #0x20]
000000000009ece8	cbz	x0, 0x9ed00
000000000009ecec	bl	__ZNK12DocumentBase10AllObjectsEv
000000000009ecf0	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
000000000009ecf4	cbz	x0, 0x9ed30
000000000009ecf8	ldr	x0, [x19, #0x50]
000000000009ecfc	cbnz	x0, 0x9ed08
000000000009ed00	ldr	x0, [x19, #0x50]
000000000009ed04	cbz	x0, 0x9ed14
000000000009ed08	ldp	x29, x30, [sp, #0x10]
000000000009ed0c	ldp	x20, x19, [sp], #0x20
000000000009ed10	ret
000000000009ed14	ldp	x8, x9, [x19, #0x20]
000000000009ed18	add	x10, x9, #0x2b8
000000000009ed1c	cmp	x9, #0x0
000000000009ed20	csel	x0, xzr, x10, eq
000000000009ed24	cbz	x8, 0x9ed08
000000000009ed28	mov	x0, x8
000000000009ed2c	b	0x9ed34
000000000009ed30	ldr	x0, [x19, #0x20]
000000000009ed34	ldp	x29, x30, [sp, #0x10]
000000000009ed38	ldp	x20, x19, [sp], #0x20
000000000009ed3c	b	__ZNK12DocumentBase11LassoedOnlyEv
```

### `EnableVisitor::~EnableVisitor()`

- **符号原名**：`__ZN13EnableVisitorD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000009ea6c	stp	x20, x19, [sp, #-0x20]!
000000000009ea70	stp	x29, x30, [sp, #0x10]
000000000009ea74	add	x29, sp, #0x10
000000000009ea78	mov	x19, x0
000000000009ea7c	adrp	x8, 1506 ; 0x680000
000000000009ea80	add	x8, x8, #0xe10
000000000009ea84	str	x8, [x0]
000000000009ea88	ldr	x0, [x0, #0x10]
000000000009ea8c	cbz	x0, 0x9ea94
000000000009ea90	bl	0x575998 ; symbol stub for: __ZdaPv
000000000009ea94	ldr	x0, [x19, #0x50]
000000000009ea98	cbz	x0, 0x9eaa8
000000000009ea9c	ldr	x8, [x0]
000000000009eaa0	ldr	x8, [x8, #0x8]
000000000009eaa4	blr	x8
000000000009eaa8	add	x0, x19, #0x98
000000000009eaac	bl	__ZN11SplineStatsD2Ev
000000000009eab0	add	x0, x19, #0x80
000000000009eab4	ldr	x1, [x19, #0x88]
000000000009eab8	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000009eabc	add	x0, x19, #0x60
000000000009eac0	ldr	x1, [x19, #0x68]
000000000009eac4	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000009eac8	mov	x0, x19
000000000009eacc	ldp	x29, x30, [sp, #0x10]
000000000009ead0	ldp	x20, x19, [sp], #0x20
000000000009ead4	ret
```

### `EnableVisitor::VisitEnableable(Enableable*)`

- **符号原名**：`__ZN13EnableVisitor15VisitEnableableEP10Enableable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000009f21c	stp	x20, x19, [sp, #-0x20]!
000000000009f220	stp	x29, x30, [sp, #0x10]
000000000009f224	add	x29, sp, #0x10
000000000009f228	mov	x19, x1
000000000009f22c	bl	__ZN13EnableVisitor10FindStatusEPK10Enableable
000000000009f230	mov	x20, x0
000000000009f234	ldr	x8, [x19]
000000000009f238	ldr	x8, [x8, #0x18]
000000000009f23c	mov	x0, x19
000000000009f240	mov	x1, x20
000000000009f244	blr	x8
000000000009f248	mov	w0, #0x0
000000000009f24c	cmp	w20, #0x3
000000000009f250	b.eq	0x9f27c
000000000009f254	cmp	w20, #0x6
000000000009f258	b.eq	0x9f27c
000000000009f25c	lsr	x1, x20, #32
000000000009f260	ldr	x8, [x19]
000000000009f264	ldr	x8, [x8, #0x20]
000000000009f268	mov	x0, x19
000000000009f26c	blr	x8
000000000009f270	cmp	w20, #0x1
000000000009f274	ccmp	w20, #0x4, #0x4, ne
000000000009f278	cset	w0, eq
000000000009f27c	ldp	x29, x30, [sp, #0x10]
000000000009f280	ldp	x20, x19, [sp], #0x20
000000000009f284	ret
```

### `EnableVisitor::GetSplineStats() const`

- **符号原名**：`__ZNK13EnableVisitor14GetSplineStatsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000009eea8	stp	x20, x19, [sp, #-0x20]!
000000000009eeac	stp	x29, x30, [sp, #0x10]
000000000009eeb0	add	x29, sp, #0x10
000000000009eeb4	add	x19, x0, #0x98
000000000009eeb8	ldrb	w8, [x0, #0x1d7]
000000000009eebc	cbnz	w8, 0x9eed4
000000000009eec0	mov	w1, #0x1
000000000009eec4	bl	__ZNK13EnableVisitor18GetActiveSelectionEb
000000000009eec8	mov	x1, x0
000000000009eecc	mov	x0, x19
000000000009eed0	bl	__ZN11SplineStats8PopulateEPK11CdSelection
000000000009eed4	mov	x0, x19
000000000009eed8	ldp	x29, x30, [sp, #0x10]
000000000009eedc	ldp	x20, x19, [sp], #0x20
000000000009eee0	ret
```

### `EnableVisitor::HasOpenSheetDialogOverDocument() const`

- **符号原名**：`__ZNK13EnableVisitor30HasOpenSheetDialogOverDocumentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000009ec18	ldr	x0, [x0, #0x20]
000000000009ec1c	cbz	x0, 0x9ec2c
000000000009ec20	ldr	x8, [x0]
000000000009ec24	ldr	x1, [x8, #0x210]
000000000009ec28	br	x1
000000000009ec2c	ret
```

### `EnableVisitor::~EnableVisitor()`

- **符号原名**：`__ZN13EnableVisitorD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000009eadc	stp	x29, x30, [sp, #-0x10]!
000000000009eae0	mov	x29, sp
000000000009eae4	bl	__ZN13EnableVisitorD2Ev
000000000009eae8	ldp	x29, x30, [sp], #0x10
000000000009eaec	b	0x5759a4 ; symbol stub for: __ZdlPv
```


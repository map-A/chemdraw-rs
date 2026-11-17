# 类反汇编规范：`CdAllObjects`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdAllObjects::Invalidate() const` | 25 | Medium |
| `CdAllObjects::InvalidateParent() const` | 8 | Medium |
| `CdAllObjects::InvalidateDocument() const` | 22 | Medium |
| `CdAllObjects::InvalidateChemistry() const` | 22 | Medium |
| `CdAllObjects::InvalidateParentChemistry() const` | 8 | Medium |
| `CdAllObjects::InvalidateAnalyzer() const` | 22 | Medium |
| `CdAllObjects::InvalidateSelectableObjects() const` | 22 | Medium |
| `CdAllObjects::InvalidateChargeEffects() const` | 22 | Medium |
| `CdAllObjects::InvalidateMedianBond() const` | 27 | Medium |
| `CdAllObjects::GetObjectsRectForGraphicsOutput() const` | 13 | Medium |
| `CdAllObjects::Clear() const` | 18 | Medium |
| `CdAllObjects::~CdAllObjects()` | 13 | Medium |
| `CdAllObjects::~CdAllObjects()` | 14 | Medium |
| `CdAllObjects::Contains(CDObject const*) const` | 2 | Trivial/Inline |
| `CdAllObjects::ContainsAllObjects() const` | 2 | Trivial/Inline |
| `CdAllObjects::TreatAsIsolated() const` | 2 | Trivial/Inline |
| `CdAllObjects::CdAllObjects(Page const*, bool)` | 41 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdAllObjects::CdAllObjects(Page const*, bool)`

- **符号原名**：`__ZN12CdAllObjectsC2EPK4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000024a5d0	sub	sp, sp, #0x40
000000000024a5d4	stp	x20, x19, [sp, #0x20]
000000000024a5d8	stp	x29, x30, [sp, #0x30]
000000000024a5dc	add	x29, sp, #0x30
000000000024a5e0	mov	x19, x0
000000000024a5e4	bl	__ZN11CdSelectionC2EPK4Pageb
000000000024a5e8	adrp	x8, 1077 ; 0x67f000
000000000024a5ec	add	x8, x8, #0x360
000000000024a5f0	add	x8, x8, #0x10
000000000024a5f4	str	x8, [x0]
000000000024a5f8	add	x8, x0, #0x238
000000000024a5fc	movi.2d	v0, #0000000000000000
000000000024a600	str	q0, [x8]
000000000024a604	mov	x20, sp
000000000024a608	mov	x8, sp
000000000024a60c	bl	__ZN20CdAllObjectsUtilBase7SCreateEP12CdAllObjects
000000000024a610	add	x8, sp, #0x10
000000000024a614	add	x0, x8, #0x8
000000000024a618	add	x20, x20, #0x8
000000000024a61c	ldp	x8, x9, [sp]
000000000024a620	stp	xzr, xzr, [sp]
000000000024a624	ldr	x10, [x19, #0x238]
000000000024a628	str	x8, [x19, #0x238]
000000000024a62c	ldr	x8, [x19, #0x240]
000000000024a630	str	x9, [x19, #0x240]
000000000024a634	stp	x10, x8, [sp, #0x10]
000000000024a638	bl	__ZN5boost6detail12shared_countD2Ev
000000000024a63c	mov	x0, x20
000000000024a640	bl	__ZN5boost6detail12shared_countD2Ev
000000000024a644	mov	x0, x19
000000000024a648	ldp	x29, x30, [sp, #0x30]
000000000024a64c	ldp	x20, x19, [sp, #0x20]
000000000024a650	add	sp, sp, #0x40
000000000024a654	ret
000000000024a658	mov	x20, x0
000000000024a65c	add	x0, x19, #0x240
000000000024a660	bl	__ZN5boost6detail12shared_countD2Ev
000000000024a664	mov	x0, x19
000000000024a668	bl	__ZN11CdSelectionD2Ev
000000000024a66c	mov	x0, x20
000000000024a670	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdAllObjects::InvalidateMedianBond() const`

- **符号原名**：`__ZNK12CdAllObjects20InvalidateMedianBondEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000007af74	stp	x20, x19, [sp, #-0x20]!
000000000007af78	stp	x29, x30, [sp, #0x10]
000000000007af7c	add	x29, sp, #0x10
000000000007af80	mov	x19, x0
000000000007af84	ldr	x20, [x0, #0x10]
000000000007af88	cbz	x20, 0x7afbc
000000000007af8c	ldr	x0, [x20, #0x8]
000000000007af90	bl	__ZN12DocumentBase11GetMainPageEv
000000000007af94	cmp	x20, x0
000000000007af98	b.ne	0x7afa4
000000000007af9c	ldrb	w8, [x19, #0x8]
000000000007afa0	cbnz	w8, 0x7afbc
000000000007afa4	ldr	x8, [x19, #0x10]
000000000007afa8	ldr	x0, [x8, #0x8]
000000000007afac	bl	__ZNK12DocumentBase10AllObjectsEv
000000000007afb0	ldr	x8, [x0]
000000000007afb4	ldr	x8, [x8, #0x58]
000000000007afb8	blr	x8
000000000007afbc	ldr	d0, [x19, #0x158]
000000000007afc0	fmov	d1, #-1.00000000
000000000007afc4	fcmp	d0, d1
000000000007afc8	b.eq	0x7afd4
000000000007afcc	mov	x8, #-0x4010000000000000
000000000007afd0	str	x8, [x19, #0x158]
000000000007afd4	ldp	x29, x30, [sp, #0x10]
000000000007afd8	ldp	x20, x19, [sp], #0x20
000000000007afdc	ret
```

### `CdAllObjects::Invalidate() const`

- **符号原名**：`__ZNK12CdAllObjects10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000007a890	stp	x20, x19, [sp, #-0x20]!
000000000007a894	stp	x29, x30, [sp, #0x10]
000000000007a898	add	x29, sp, #0x10
000000000007a89c	mov	x19, x0
000000000007a8a0	ldr	x20, [x0, #0x10]
000000000007a8a4	cbz	x20, 0x7a8e4
000000000007a8a8	ldrb	w8, [x19, #0x8]
000000000007a8ac	cbnz	w8, 0x7a8c0
000000000007a8b0	add	x0, x20, #0xa40
000000000007a8b4	bl	__ZNK12CdAllObjects10InvalidateEv
000000000007a8b8	ldr	x20, [x19, #0x10]
000000000007a8bc	cbz	x20, 0x7a8e4
000000000007a8c0	ldr	x0, [x20, #0x8]
000000000007a8c4	bl	__ZN12DocumentBase11GetMainPageEv
000000000007a8c8	cmp	x20, x0
000000000007a8cc	b.eq	0x7a8e4
000000000007a8d0	ldr	x8, [x19, #0x10]
000000000007a8d4	ldr	x0, [x8, #0x8]
000000000007a8d8	bl	__ZN12DocumentBase11GetMainPageEv
000000000007a8dc	add	x0, x0, #0x518
000000000007a8e0	bl	__ZNK12CdAllObjects10InvalidateEv
000000000007a8e4	mov	x0, x19
000000000007a8e8	ldp	x29, x30, [sp, #0x10]
000000000007a8ec	ldp	x20, x19, [sp], #0x20
000000000007a8f0	b	__ZNK11CdSelection10InvalidateEv
```

### `CdAllObjects::InvalidateDocument() const`

- **符号原名**：`__ZNK12CdAllObjects18InvalidateDocumentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000007aab4	stp	x20, x19, [sp, #-0x20]!
000000000007aab8	stp	x29, x30, [sp, #0x10]
000000000007aabc	add	x29, sp, #0x10
000000000007aac0	mov	x19, x0
000000000007aac4	ldr	x20, [x0, #0x10]
000000000007aac8	cbz	x20, 0x7aafc
000000000007aacc	ldr	x0, [x20, #0x8]
000000000007aad0	bl	__ZN12DocumentBase11GetMainPageEv
000000000007aad4	cmp	x20, x0
000000000007aad8	b.ne	0x7aae4
000000000007aadc	ldrb	w8, [x19, #0x8]
000000000007aae0	cbnz	w8, 0x7aafc
000000000007aae4	ldr	x8, [x19, #0x10]
000000000007aae8	ldr	x0, [x8, #0x8]
000000000007aaec	bl	__ZNK12DocumentBase10AllObjectsEv
000000000007aaf0	ldr	x8, [x0]
000000000007aaf4	ldr	x8, [x8, #0x28]
000000000007aaf8	blr	x8
000000000007aafc	mov	x0, x19
000000000007ab00	ldp	x29, x30, [sp, #0x10]
000000000007ab04	ldp	x20, x19, [sp], #0x20
000000000007ab08	b	__ZNK11CdSelection18InvalidateDocumentEv
```

### `CdAllObjects::InvalidateChemistry() const`

- **符号原名**：`__ZNK12CdAllObjects19InvalidateChemistryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000007ac18	stp	x20, x19, [sp, #-0x20]!
000000000007ac1c	stp	x29, x30, [sp, #0x10]
000000000007ac20	add	x29, sp, #0x10
000000000007ac24	mov	x19, x0
000000000007ac28	ldr	x20, [x0, #0x10]
000000000007ac2c	cbz	x20, 0x7ac60
000000000007ac30	ldr	x0, [x20, #0x8]
000000000007ac34	bl	__ZN12DocumentBase11GetMainPageEv
000000000007ac38	cmp	x20, x0
000000000007ac3c	b.ne	0x7ac48
000000000007ac40	ldrb	w8, [x19, #0x8]
000000000007ac44	cbnz	w8, 0x7ac60
000000000007ac48	ldr	x8, [x19, #0x10]
000000000007ac4c	ldr	x0, [x8, #0x8]
000000000007ac50	bl	__ZNK12DocumentBase10AllObjectsEv
000000000007ac54	ldr	x8, [x0]
000000000007ac58	ldr	x8, [x8, #0x30]
000000000007ac5c	blr	x8
000000000007ac60	mov	x0, x19
000000000007ac64	ldp	x29, x30, [sp, #0x10]
000000000007ac68	ldp	x20, x19, [sp], #0x20
000000000007ac6c	b	__ZNK11CdSelection19InvalidateChemistryEv
```

### `CdAllObjects::InvalidateAnalyzer() const`

- **符号原名**：`__ZNK12CdAllObjects18InvalidateAnalyzerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000007ad2c	stp	x20, x19, [sp, #-0x20]!
000000000007ad30	stp	x29, x30, [sp, #0x10]
000000000007ad34	add	x29, sp, #0x10
000000000007ad38	mov	x19, x0
000000000007ad3c	ldr	x20, [x0, #0x10]
000000000007ad40	cbz	x20, 0x7ad74
000000000007ad44	ldr	x0, [x20, #0x8]
000000000007ad48	bl	__ZN12DocumentBase11GetMainPageEv
000000000007ad4c	cmp	x20, x0
000000000007ad50	b.ne	0x7ad5c
000000000007ad54	ldrb	w8, [x19, #0x8]
000000000007ad58	cbnz	w8, 0x7ad74
000000000007ad5c	ldr	x8, [x19, #0x10]
000000000007ad60	ldr	x0, [x8, #0x8]
000000000007ad64	bl	__ZNK12DocumentBase10AllObjectsEv
000000000007ad68	ldr	x8, [x0]
000000000007ad6c	ldr	x8, [x8, #0x40]
000000000007ad70	blr	x8
000000000007ad74	mov	x0, x19
000000000007ad78	ldp	x29, x30, [sp, #0x10]
000000000007ad7c	ldp	x20, x19, [sp], #0x20
000000000007ad80	b	__ZNK11CdSelection18InvalidateAnalyzerEv
```

### `CdAllObjects::InvalidateSelectableObjects() const`

- **符号原名**：`__ZNK12CdAllObjects27InvalidateSelectableObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000007ae08	stp	x20, x19, [sp, #-0x20]!
000000000007ae0c	stp	x29, x30, [sp, #0x10]
000000000007ae10	add	x29, sp, #0x10
000000000007ae14	mov	x19, x0
000000000007ae18	ldr	x20, [x0, #0x10]
000000000007ae1c	cbz	x20, 0x7ae50
000000000007ae20	ldr	x0, [x20, #0x8]
000000000007ae24	bl	__ZN12DocumentBase11GetMainPageEv
000000000007ae28	cmp	x20, x0
000000000007ae2c	b.ne	0x7ae38
000000000007ae30	ldrb	w8, [x19, #0x8]
000000000007ae34	cbnz	w8, 0x7ae50
000000000007ae38	ldr	x8, [x19, #0x10]
000000000007ae3c	ldr	x0, [x8, #0x8]
000000000007ae40	bl	__ZNK12DocumentBase10AllObjectsEv
000000000007ae44	ldr	x8, [x0]
000000000007ae48	ldr	x8, [x8, #0x48]
000000000007ae4c	blr	x8
000000000007ae50	mov	x0, x19
000000000007ae54	ldp	x29, x30, [sp, #0x10]
000000000007ae58	ldp	x20, x19, [sp], #0x20
000000000007ae5c	b	__ZNK11CdSelection27InvalidateSelectableObjectsEv
```

### `CdAllObjects::InvalidateChargeEffects() const`

- **符号原名**：`__ZNK12CdAllObjects23InvalidateChargeEffectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000007aee4	stp	x20, x19, [sp, #-0x20]!
000000000007aee8	stp	x29, x30, [sp, #0x10]
000000000007aeec	add	x29, sp, #0x10
000000000007aef0	mov	x19, x0
000000000007aef4	ldr	x20, [x0, #0x10]
000000000007aef8	cbz	x20, 0x7af2c
000000000007aefc	ldr	x0, [x20, #0x8]
000000000007af00	bl	__ZN12DocumentBase11GetMainPageEv
000000000007af04	cmp	x20, x0
000000000007af08	b.ne	0x7af14
000000000007af0c	ldrb	w8, [x19, #0x8]
000000000007af10	cbnz	w8, 0x7af2c
000000000007af14	ldr	x8, [x19, #0x10]
000000000007af18	ldr	x0, [x8, #0x8]
000000000007af1c	bl	__ZNK12DocumentBase10AllObjectsEv
000000000007af20	ldr	x8, [x0]
000000000007af24	ldr	x8, [x8, #0x50]
000000000007af28	blr	x8
000000000007af2c	mov	x0, x19
000000000007af30	ldp	x29, x30, [sp, #0x10]
000000000007af34	ldp	x20, x19, [sp], #0x20
000000000007af38	b	__ZNK11CdSelection23InvalidateChargeEffectsEv
```

### `CdAllObjects::Clear() const`

- **符号原名**：`__ZNK12CdAllObjects5ClearEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000008431c	stp	x20, x19, [sp, #-0x20]!
0000000000084320	stp	x29, x30, [sp, #0x10]
0000000000084324	add	x29, sp, #0x10
0000000000084328	mov	x19, x0
000000000008432c	ldr	x8, [x0, #0x10]
0000000000084330	ldr	x20, [x8, #0x8]
0000000000084334	mov	x0, x20
0000000000084338	bl	__ZN12DocumentBase14NothingLassoedEv
000000000008433c	mov	x0, x20
0000000000084340	bl	__Z13KillStructureP11DocumentMac
0000000000084344	ldr	x8, [x20]
0000000000084348	ldr	x8, [x8, #0x118]
000000000008434c	mov	x0, x20
0000000000084350	blr	x8
0000000000084354	mov	x0, x19
0000000000084358	ldp	x29, x30, [sp, #0x10]
000000000008435c	ldp	x20, x19, [sp], #0x20
0000000000084360	b	__ZNK11CdSelection18ValidateAllObjectsEv
```

### `CdAllObjects::~CdAllObjects()`

- **符号原名**：`__ZN12CdAllObjectsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000085610	stp	x20, x19, [sp, #-0x20]!
0000000000085614	stp	x29, x30, [sp, #0x10]
0000000000085618	add	x29, sp, #0x10
000000000008561c	mov	x19, x0
0000000000085620	adrp	x8, 1530 ; 0x67f000
0000000000085624	add	x8, x8, #0x370
0000000000085628	str	x8, [x0]
000000000008562c	add	x0, x0, #0x240
0000000000085630	bl	__ZN5boost6detail12shared_countD2Ev
0000000000085634	mov	x0, x19
0000000000085638	bl	__ZN11CdSelectionD2Ev
000000000008563c	ldp	x29, x30, [sp, #0x10]
0000000000085640	ldp	x20, x19, [sp], #0x20
0000000000085644	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CdAllObjects::GetObjectsRectForGraphicsOutput() const`

- **符号原名**：`__ZNK12CdAllObjects31GetObjectsRectForGraphicsOutputEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000081750	stp	x20, x19, [sp, #-0x20]!
0000000000081754	stp	x29, x30, [sp, #0x10]
0000000000081758	add	x29, sp, #0x10
000000000008175c	mov	x19, x0
0000000000081760	mov	x20, x8
0000000000081764	bl	__ZNK11CdSelection31GetObjectsRectForGraphicsOutputEv
0000000000081768	ldr	x0, [x19, #0x238]
000000000008176c	ldr	x8, [x0]
0000000000081770	ldr	x2, [x8, #0x10]
0000000000081774	mov	x1, x20
0000000000081778	ldp	x29, x30, [sp, #0x10]
000000000008177c	ldp	x20, x19, [sp], #0x20
0000000000081780	br	x2
```

### `CdAllObjects::~CdAllObjects()`

- **符号原名**：`__ZN12CdAllObjectsD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000000855dc	stp	x20, x19, [sp, #-0x20]!
00000000000855e0	stp	x29, x30, [sp, #0x10]
00000000000855e4	add	x29, sp, #0x10
00000000000855e8	mov	x19, x0
00000000000855ec	adrp	x8, 1530 ; 0x67f000
00000000000855f0	add	x8, x8, #0x370
00000000000855f4	str	x8, [x0]
00000000000855f8	add	x0, x0, #0x240
00000000000855fc	bl	__ZN5boost6detail12shared_countD2Ev
0000000000085600	mov	x0, x19
0000000000085604	ldp	x29, x30, [sp, #0x10]
0000000000085608	ldp	x20, x19, [sp], #0x20
000000000008560c	b	__ZN11CdSelectionD2Ev
```

### `CdAllObjects::InvalidateParent() const`

- **符号原名**：`__ZNK12CdAllObjects16InvalidateParentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000007a8f4	ldr	x8, [x0, #0x10]
000000000007a8f8	cbz	x8, 0x7a910
000000000007a8fc	ldr	x8, [x8, #0x10]
000000000007a900	cbz	x8, 0x7a910
000000000007a904	ldr	x8, [x8, #0x70]
000000000007a908	add	x0, x8, #0x518
000000000007a90c	b	__ZNK12CdAllObjects10InvalidateEv
000000000007a910	ret
```

### `CdAllObjects::InvalidateParentChemistry() const`

- **符号原名**：`__ZNK12CdAllObjects25InvalidateParentChemistryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000007ac70	ldr	x8, [x0, #0x10]
000000000007ac74	cbz	x8, 0x7ac8c
000000000007ac78	ldr	x8, [x8, #0x10]
000000000007ac7c	cbz	x8, 0x7ac8c
000000000007ac80	ldr	x8, [x8, #0x70]
000000000007ac84	add	x0, x8, #0x518
000000000007ac88	b	__ZNK12CdAllObjects19InvalidateChemistryEv
000000000007ac8c	ret
```


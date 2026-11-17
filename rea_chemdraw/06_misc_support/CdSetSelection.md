# 类反汇编规范：`CdSetSelection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdSetSelection::~CdSetSelection()` | 15 | Medium |
| `CdSetSelection::CdSetSelection(Page const*, CDObjectSet<CDObject> const&, bool)` | 27 | Medium |
| `CdSetSelection::RefreshCachedAtoms() const` | 72 | Complex |
| `CdSetSelection::RefreshCachedBonds() const` | 72 | Complex |
| `CdSetSelection::RefreshCachedObjects() const` | 34 | Complex |
| `CdSetSelection::RefreshCachedObjectCount() const` | 3 | Trivial/Inline |
| `CdSetSelection::CdSetSelection(Page const*, unsigned long, unsigned long, bool)` | 143 | Complex |
| `CdSetSelection::CdSetSelection(Page const*, unsigned long, unsigned long, bool)` | 1 | Trivial/Inline |
| `CdSetSelection::GetActualObjectsInkBounds() const` | 42 | Complex |
| `CdSetSelection::Invalidate() const` | 19 | Medium |
| `CdSetSelection::~CdSetSelection()` | 15 | Medium |
| `CdSetSelection::GetObjects() const` | 2 | Trivial/Inline |
| `CdSetSelection::Contains(CDObject const*) const` | 19 | Medium |
| `CdSetSelection::GetActualObjectsLogicalBounds() const` | 3 | Trivial/Inline |
| `CdSetSelection::TreatAsIsolated() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdSetSelection::CdSetSelection(Page const*, unsigned long, unsigned long, bool)`

- **符号原名**：`__ZN14CdSetSelectionC2EPK4Pagemmb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
00000000000844dc	sub	sp, sp, #0x50
00000000000844e0	stp	x24, x23, [sp, #0x10]
00000000000844e4	stp	x22, x21, [sp, #0x20]
00000000000844e8	stp	x20, x19, [sp, #0x30]
00000000000844ec	stp	x29, x30, [sp, #0x40]
00000000000844f0	add	x29, sp, #0x40
00000000000844f4	mov	x21, x4
00000000000844f8	mov	x22, x3
00000000000844fc	mov	x20, x2
0000000000084500	mov	x19, x0
0000000000084504	mov	w2, #0x1
0000000000084508	bl	__ZN11CdSelectionC2EPK4Pageb
000000000008450c	adrp	x8, 1531 ; 0x67f000
0000000000084510	add	x8, x8, #0x130
0000000000084514	str	x8, [x0]
0000000000084518	add	x8, x0, #0x240
000000000008451c	str	xzr, [x0, #0x248]
0000000000084520	str	xzr, [x0, #0x240]
0000000000084524	str	x8, [x0, #0x238]
0000000000084528	strb	w21, [x0, #0x250]
000000000008452c	ldr	x9, [x0, #0x10]
0000000000084530	ldr	x8, [x9, #0xd8]
0000000000084534	cmp	x8, x22
0000000000084538	csel	x22, x8, x22, lo
000000000008453c	cmp	x22, x20
0000000000084540	b.lo	0x846d8
0000000000084544	add	x21, x19, #0x238
0000000000084548	sub	x8, x8, x22
000000000008454c	cmp	x8, x20
0000000000084550	b.ls	0x845a0
0000000000084554	ldr	x9, [x9, #0xc8]
0000000000084558	cbz	x20, 0x845e4
000000000008455c	mov	x8, #0x0
0000000000084560	ldr	x10, [x9, #0x8]
0000000000084564	cbz	x10, 0x84578
0000000000084568	mov	x23, x10
000000000008456c	ldr	x10, [x10]
0000000000084570	cbnz	x10, 0x84568
0000000000084574	b	0x8458c
0000000000084578	ldr	x23, [x9, #0x10]
000000000008457c	ldr	x10, [x23]
0000000000084580	cmp	x10, x9
0000000000084584	mov	x9, x23
0000000000084588	b.ne	0x84578
000000000008458c	add	x8, x8, #0x1
0000000000084590	mov	x9, x23
0000000000084594	cmp	x8, x20
0000000000084598	b.ne	0x84560
000000000008459c	b	0x845e8
00000000000845a0	add	x9, x9, #0xd0
00000000000845a4	cbz	x8, 0x84648
00000000000845a8	ldr	x10, [x9]
00000000000845ac	cbz	x10, 0x845c0
00000000000845b0	mov	x23, x10
00000000000845b4	ldr	x10, [x10, #0x8]
00000000000845b8	cbnz	x10, 0x845b0
00000000000845bc	b	0x845d4
00000000000845c0	ldr	x23, [x9, #0x10]
00000000000845c4	ldr	x10, [x23]
00000000000845c8	cmp	x10, x9
00000000000845cc	mov	x9, x23
00000000000845d0	b.eq	0x845c0
00000000000845d4	mov	x9, x23
00000000000845d8	subs	x8, x8, #0x1
00000000000845dc	b.ne	0x845a8
00000000000845e0	b	0x8464c
00000000000845e4	mov	x23, x9
00000000000845e8	cmp	x22, x20
00000000000845ec	b.ls	0x846d8
00000000000845f0	ldr	x8, [x23, #0x20]
00000000000845f4	str	x8, [sp, #0x8]
00000000000845f8	add	x1, sp, #0x8
00000000000845fc	add	x2, sp, #0x8
0000000000084600	mov	x0, x21
0000000000084604	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000084608	ldr	x9, [x23, #0x8]
000000000008460c	cbz	x9, 0x84620
0000000000084610	mov	x8, x9
0000000000084614	ldr	x9, [x9]
0000000000084618	cbnz	x9, 0x84610
000000000008461c	b	0x84634
0000000000084620	ldr	x8, [x23, #0x10]
0000000000084624	ldr	x9, [x8]
0000000000084628	cmp	x9, x23
000000000008462c	mov	x23, x8
0000000000084630	b.ne	0x84620
0000000000084634	add	x20, x20, #0x1
0000000000084638	mov	x23, x8
000000000008463c	cmp	x20, x22
0000000000084640	b.ne	0x845f0
0000000000084644	b	0x846d8
0000000000084648	mov	x23, x9
000000000008464c	cmp	x22, x20
0000000000084650	b.ls	0x846d8
0000000000084654	ldr	x9, [x23]
0000000000084658	mov	x10, x23
000000000008465c	cbz	x9, 0x84670
0000000000084660	mov	x8, x9
0000000000084664	ldr	x9, [x9, #0x8]
0000000000084668	cbnz	x9, 0x84660
000000000008466c	b	0x84684
0000000000084670	ldr	x8, [x10, #0x10]
0000000000084674	ldr	x9, [x8]
0000000000084678	cmp	x9, x10
000000000008467c	mov	x10, x8
0000000000084680	b.eq	0x84670
0000000000084684	ldr	x8, [x8, #0x20]
0000000000084688	str	x8, [sp, #0x8]
000000000008468c	add	x1, sp, #0x8
0000000000084690	add	x2, sp, #0x8
0000000000084694	mov	x0, x21
0000000000084698	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000008469c	ldr	x9, [x23]
00000000000846a0	cbz	x9, 0x846b4
00000000000846a4	mov	x8, x9
00000000000846a8	ldr	x9, [x9, #0x8]
00000000000846ac	cbnz	x9, 0x846a4
00000000000846b0	b	0x846c8
00000000000846b4	ldr	x8, [x23, #0x10]
00000000000846b8	ldr	x9, [x8]
00000000000846bc	cmp	x9, x23
00000000000846c0	mov	x23, x8
00000000000846c4	b.eq	0x846b4
00000000000846c8	add	x20, x20, #0x1
00000000000846cc	mov	x23, x8
00000000000846d0	cmp	x20, x22
00000000000846d4	b.ne	0x84654
00000000000846d8	mov	x0, x19
00000000000846dc	ldp	x29, x30, [sp, #0x40]
00000000000846e0	ldp	x20, x19, [sp, #0x30]
00000000000846e4	ldp	x22, x21, [sp, #0x20]
00000000000846e8	ldp	x24, x23, [sp, #0x10]
00000000000846ec	add	sp, sp, #0x50
00000000000846f0	ret
00000000000846f4	b	0x846f8
00000000000846f8	mov	x20, x0
00000000000846fc	ldr	x1, [x19, #0x240]
0000000000084700	mov	x0, x21
0000000000084704	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000084708	mov	x0, x19
000000000008470c	bl	__ZN11CdSelectionD2Ev
0000000000084710	mov	x0, x20
0000000000084714	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSetSelection::RefreshCachedAtoms() const`

- **符号原名**：`__ZNK14CdSetSelection18RefreshCachedAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000007b744	sub	sp, sp, #0x50
000000000007b748	stp	x24, x23, [sp, #0x10]
000000000007b74c	stp	x22, x21, [sp, #0x20]
000000000007b750	stp	x20, x19, [sp, #0x30]
000000000007b754	stp	x29, x30, [sp, #0x40]
000000000007b758	add	x29, sp, #0x40
000000000007b75c	mov	x20, x0
000000000007b760	ldr	x8, [x20, #0x20]!
000000000007b764	cbnz	x8, 0x7b84c
000000000007b768	mov	x19, x0
000000000007b76c	mov	x0, x20
000000000007b770	bl	__Z14AllocateIfNullI11CDObjectSetI6CDAtomEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007b774	ldr	x8, [x19]
000000000007b778	ldr	x8, [x8, #0xf8]
000000000007b77c	mov	x0, x19
000000000007b780	blr	x8
000000000007b784	ldr	x8, [x19]
000000000007b788	ldr	x8, [x8, #0x10]
000000000007b78c	mov	x0, x19
000000000007b790	blr	x8
000000000007b794	ldr	x23, [x0]
000000000007b798	ldr	x8, [x19]
000000000007b79c	ldr	x8, [x8, #0x10]
000000000007b7a0	mov	x0, x19
000000000007b7a4	blr	x8
000000000007b7a8	add	x8, x0, #0x8
000000000007b7ac	cmp	x23, x8
000000000007b7b0	b.eq	0x7b84c
000000000007b7b4	adrp	x21, 1560 ; 0x693000
000000000007b7b8	add	x21, x21, #0x818
000000000007b7bc	adrp	x22, 1562 ; 0x695000
000000000007b7c0	add	x22, x22, #0xa68
000000000007b7c4	ldr	x0, [x23, #0x20]
000000000007b7c8	cbz	x0, 0x7b800
000000000007b7cc	ldrb	w8, [x0, #0x38]
000000000007b7d0	cbnz	w8, 0x7b800
000000000007b7d4	mov	x1, x21
000000000007b7d8	mov	x2, x22
000000000007b7dc	mov	x3, #0x0
000000000007b7e0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007b7e4	cbz	x0, 0x7b800
000000000007b7e8	ldr	x8, [x20]
000000000007b7ec	str	x0, [sp, #0x8]
000000000007b7f0	add	x1, sp, #0x8
000000000007b7f4	add	x2, sp, #0x8
000000000007b7f8	mov	x0, x8
000000000007b7fc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007b800	ldr	x8, [x23, #0x8]
000000000007b804	cbz	x8, 0x7b818
000000000007b808	mov	x24, x8
000000000007b80c	ldr	x8, [x8]
000000000007b810	cbnz	x8, 0x7b808
000000000007b814	b	0x7b82c
000000000007b818	ldr	x24, [x23, #0x10]
000000000007b81c	ldr	x8, [x24]
000000000007b820	cmp	x8, x23
000000000007b824	mov	x23, x24
000000000007b828	b.ne	0x7b818
000000000007b82c	ldr	x8, [x19]
000000000007b830	ldr	x8, [x8, #0x10]
000000000007b834	mov	x0, x19
000000000007b838	blr	x8
000000000007b83c	add	x8, x0, #0x8
000000000007b840	mov	x23, x24
000000000007b844	cmp	x24, x8
000000000007b848	b.ne	0x7b7c4
000000000007b84c	ldp	x29, x30, [sp, #0x40]
000000000007b850	ldp	x20, x19, [sp, #0x30]
000000000007b854	ldp	x22, x21, [sp, #0x20]
000000000007b858	ldp	x24, x23, [sp, #0x10]
000000000007b85c	add	sp, sp, #0x50
000000000007b860	ret
```

### `CdSetSelection::RefreshCachedBonds() const`

- **符号原名**：`__ZNK14CdSetSelection18RefreshCachedBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000007bb1c	sub	sp, sp, #0x50
000000000007bb20	stp	x24, x23, [sp, #0x10]
000000000007bb24	stp	x22, x21, [sp, #0x20]
000000000007bb28	stp	x20, x19, [sp, #0x30]
000000000007bb2c	stp	x29, x30, [sp, #0x40]
000000000007bb30	add	x29, sp, #0x40
000000000007bb34	mov	x20, x0
000000000007bb38	ldr	x8, [x20, #0x28]!
000000000007bb3c	cbnz	x8, 0x7bc24
000000000007bb40	mov	x19, x0
000000000007bb44	mov	x0, x20
000000000007bb48	bl	__Z14AllocateIfNullI11CDObjectSetI6CDBondEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007bb4c	ldr	x8, [x19]
000000000007bb50	ldr	x8, [x8, #0xf8]
000000000007bb54	mov	x0, x19
000000000007bb58	blr	x8
000000000007bb5c	ldr	x8, [x19]
000000000007bb60	ldr	x8, [x8, #0x10]
000000000007bb64	mov	x0, x19
000000000007bb68	blr	x8
000000000007bb6c	ldr	x23, [x0]
000000000007bb70	ldr	x8, [x19]
000000000007bb74	ldr	x8, [x8, #0x10]
000000000007bb78	mov	x0, x19
000000000007bb7c	blr	x8
000000000007bb80	add	x8, x0, #0x8
000000000007bb84	cmp	x23, x8
000000000007bb88	b.eq	0x7bc24
000000000007bb8c	adrp	x21, 1560 ; 0x693000
000000000007bb90	add	x21, x21, #0x818
000000000007bb94	adrp	x22, 1565 ; 0x698000
000000000007bb98	add	x22, x22, #0x948
000000000007bb9c	ldr	x0, [x23, #0x20]
000000000007bba0	cbz	x0, 0x7bbd8
000000000007bba4	ldrb	w8, [x0, #0x38]
000000000007bba8	cbnz	w8, 0x7bbd8
000000000007bbac	mov	x1, x21
000000000007bbb0	mov	x2, x22
000000000007bbb4	mov	x3, #0x0
000000000007bbb8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007bbbc	cbz	x0, 0x7bbd8
000000000007bbc0	ldr	x8, [x20]
000000000007bbc4	str	x0, [sp, #0x8]
000000000007bbc8	add	x1, sp, #0x8
000000000007bbcc	add	x2, sp, #0x8
000000000007bbd0	mov	x0, x8
000000000007bbd4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007bbd8	ldr	x8, [x23, #0x8]
000000000007bbdc	cbz	x8, 0x7bbf0
000000000007bbe0	mov	x24, x8
000000000007bbe4	ldr	x8, [x8]
000000000007bbe8	cbnz	x8, 0x7bbe0
000000000007bbec	b	0x7bc04
000000000007bbf0	ldr	x24, [x23, #0x10]
000000000007bbf4	ldr	x8, [x24]
000000000007bbf8	cmp	x8, x23
000000000007bbfc	mov	x23, x24
000000000007bc00	b.ne	0x7bbf0
000000000007bc04	ldr	x8, [x19]
000000000007bc08	ldr	x8, [x8, #0x10]
000000000007bc0c	mov	x0, x19
000000000007bc10	blr	x8
000000000007bc14	add	x8, x0, #0x8
000000000007bc18	mov	x23, x24
000000000007bc1c	cmp	x24, x8
000000000007bc20	b.ne	0x7bb9c
000000000007bc24	ldp	x29, x30, [sp, #0x40]
000000000007bc28	ldp	x20, x19, [sp, #0x30]
000000000007bc2c	ldp	x22, x21, [sp, #0x20]
000000000007bc30	ldp	x24, x23, [sp, #0x10]
000000000007bc34	add	sp, sp, #0x50
000000000007bc38	ret
```

### `CdSetSelection::GetActualObjectsInkBounds() const`

- **符号原名**：`__ZNK14CdSetSelection25GetActualObjectsInkBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000008471c	sub	sp, sp, #0x70
0000000000084720	stp	x22, x21, [sp, #0x40]
0000000000084724	stp	x20, x19, [sp, #0x50]
0000000000084728	stp	x29, x30, [sp, #0x60]
000000000008472c	add	x29, sp, #0x60
0000000000084730	movi.2d	v0, #0000000000000000
0000000000084734	stp	q0, q0, [x8]
0000000000084738	ldr	x21, [x0, #0x238]
000000000008473c	add	x20, x0, #0x240
0000000000084740	cmp	x21, x20
0000000000084744	b.eq	0x847b0
0000000000084748	mov	x19, x8
000000000008474c	ldr	x0, [x21, #0x20]
0000000000084750	ldr	x8, [x0]
0000000000084754	ldr	x9, [x8, #0x1e0]
0000000000084758	mov	x8, sp
000000000008475c	blr	x9
0000000000084760	add	x8, sp, #0x20
0000000000084764	mov	x1, sp
0000000000084768	mov	x0, x19
000000000008476c	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000084770	ldp	q0, q1, [sp, #0x20]
0000000000084774	stp	q0, q1, [x19]
0000000000084778	ldr	x9, [x21, #0x8]
000000000008477c	cbz	x9, 0x84790
0000000000084780	mov	x8, x9
0000000000084784	ldr	x9, [x9]
0000000000084788	cbnz	x9, 0x84780
000000000008478c	b	0x847a4
0000000000084790	ldr	x8, [x21, #0x10]
0000000000084794	ldr	x9, [x8]
0000000000084798	cmp	x9, x21
000000000008479c	mov	x21, x8
00000000000847a0	b.ne	0x84790
00000000000847a4	mov	x21, x8
00000000000847a8	cmp	x8, x20
00000000000847ac	b.ne	0x8474c
00000000000847b0	ldp	x29, x30, [sp, #0x60]
00000000000847b4	ldp	x20, x19, [sp, #0x50]
00000000000847b8	ldp	x22, x21, [sp, #0x40]
00000000000847bc	add	sp, sp, #0x70
00000000000847c0	ret
```

### `CdSetSelection::RefreshCachedObjects() const`

- **符号原名**：`__ZNK14CdSetSelection20RefreshCachedObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000007cc68	stp	x22, x21, [sp, #-0x30]!
000000000007cc6c	stp	x20, x19, [sp, #0x10]
000000000007cc70	stp	x29, x30, [sp, #0x20]
000000000007cc74	add	x29, sp, #0x20
000000000007cc78	mov	x19, x0
000000000007cc7c	ldr	x8, [x19, #0x58]!
000000000007cc80	cbz	x8, 0x7cc94
000000000007cc84	ldp	x29, x30, [sp, #0x20]
000000000007cc88	ldp	x20, x19, [sp, #0x10]
000000000007cc8c	ldp	x22, x21, [sp], #0x30
000000000007cc90	ret
000000000007cc94	mov	x20, x0
000000000007cc98	mov	x0, x19
000000000007cc9c	bl	__Z14AllocateIfNullI11CDObjectSetI8CDObjectEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007cca0	ldr	x8, [x20]
000000000007cca4	ldr	x8, [x8, #0xe0]
000000000007cca8	mov	x0, x20
000000000007ccac	blr	x8
000000000007ccb0	mov	w0, #0x18
000000000007ccb4	bl	0x5759bc ; symbol stub for: __Znwm
000000000007ccb8	mov	x21, x0
000000000007ccbc	add	x1, x20, #0x238
000000000007ccc0	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000007ccc4	mov	x0, x19
000000000007ccc8	mov	x1, x21
000000000007cccc	ldp	x29, x30, [sp, #0x20]
000000000007ccd0	ldp	x20, x19, [sp, #0x10]
000000000007ccd4	ldp	x22, x21, [sp], #0x30
000000000007ccd8	b	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007ccdc	mov	x19, x0
000000000007cce0	mov	x0, x21
000000000007cce4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007cce8	mov	x0, x19
000000000007ccec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSetSelection::CdSetSelection(Page const*, CDObjectSet<CDObject> const&, bool)`

- **符号原名**：`__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000003f24	stp	x22, x21, [sp, #-0x30]!
0000000000003f28	stp	x20, x19, [sp, #0x10]
0000000000003f2c	stp	x29, x30, [sp, #0x20]
0000000000003f30	add	x29, sp, #0x20
0000000000003f34	mov	x20, x3
0000000000003f38	mov	x21, x2
0000000000003f3c	mov	x19, x0
0000000000003f40	mov	w2, #0x0
0000000000003f44	bl	__ZN11CdSelectionC2EPK4Pageb
0000000000003f48	adrp	x8, 1660 ; 0x67f000
0000000000003f4c	add	x8, x8, #0x120
0000000000003f50	add	x8, x8, #0x10
0000000000003f54	str	x8, [x0]
0000000000003f58	add	x0, x0, #0x238
0000000000003f5c	mov	x1, x21
0000000000003f60	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000003f64	strb	w20, [x19, #0x250]
0000000000003f68	mov	x0, x19
0000000000003f6c	ldp	x29, x30, [sp, #0x20]
0000000000003f70	ldp	x20, x19, [sp, #0x10]
0000000000003f74	ldp	x22, x21, [sp], #0x30
0000000000003f78	ret
0000000000003f7c	mov	x20, x0
0000000000003f80	mov	x0, x19
0000000000003f84	bl	__ZN11CdSelectionD2Ev
0000000000003f88	mov	x0, x20
0000000000003f8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSetSelection::Invalidate() const`

- **符号原名**：`__ZNK14CdSetSelection10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000847c4	stp	x22, x21, [sp, #-0x30]!
00000000000847c8	stp	x20, x19, [sp, #0x10]
00000000000847cc	stp	x29, x30, [sp, #0x20]
00000000000847d0	add	x29, sp, #0x20
00000000000847d4	mov	x19, x0
00000000000847d8	add	x20, x0, #0x238
00000000000847dc	ldr	x21, [x0, #0x10]
00000000000847e0	add	x0, x21, #0x518
00000000000847e4	ldr	x8, [x21, #0x518]
00000000000847e8	ldr	x8, [x8, #0xf8]
00000000000847ec	blr	x8
00000000000847f0	ldr	x1, [x21, #0x570]
00000000000847f4	mov	x0, x20
00000000000847f8	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
00000000000847fc	mov	x0, x19
0000000000084800	ldp	x29, x30, [sp, #0x20]
0000000000084804	ldp	x20, x19, [sp, #0x10]
0000000000084808	ldp	x22, x21, [sp], #0x30
000000000008480c	b	__ZNK11CdSelection10InvalidateEv
```

### `CdSetSelection::Contains(CDObject const*) const`

- **符号原名**：`__ZNK14CdSetSelection8ContainsEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000085754	cbz	x1, 0x85798
0000000000085758	sub	sp, sp, #0x30
000000000008575c	stp	x20, x19, [sp, #0x10]
0000000000085760	stp	x29, x30, [sp, #0x20]
0000000000085764	add	x29, sp, #0x20
0000000000085768	mov	x19, x0
000000000008576c	add	x0, x0, #0x238
0000000000085770	str	x1, [sp, #0x8]
0000000000085774	add	x1, sp, #0x8
0000000000085778	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000008577c	add	x8, x19, #0x240
0000000000085780	cmp	x8, x0
0000000000085784	cset	w0, ne
0000000000085788	ldp	x29, x30, [sp, #0x20]
000000000008578c	ldp	x20, x19, [sp, #0x10]
0000000000085790	add	sp, sp, #0x30
0000000000085794	ret
0000000000085798	mov	w0, #0x0
000000000008579c	ret
```

### `CdSetSelection::~CdSetSelection()`

- **符号原名**：`__ZN14CdSetSelectionD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000003ee8	stp	x20, x19, [sp, #-0x20]!
0000000000003eec	stp	x29, x30, [sp, #0x10]
0000000000003ef0	add	x29, sp, #0x10
0000000000003ef4	mov	x19, x0
0000000000003ef8	adrp	x8, 1660 ; 0x67f000
0000000000003efc	add	x8, x8, #0x120
0000000000003f00	add	x8, x8, #0x10
0000000000003f04	str	x8, [x0]
0000000000003f08	add	x0, x0, #0x238
0000000000003f0c	ldr	x1, [x19, #0x240]
0000000000003f10	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000003f14	mov	x0, x19
0000000000003f18	ldp	x29, x30, [sp, #0x10]
0000000000003f1c	ldp	x20, x19, [sp], #0x20
0000000000003f20	b	__ZN11CdSelectionD2Ev
```

### `CdSetSelection::~CdSetSelection()`

- **符号原名**：`__ZN14CdSetSelectionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000085710	stp	x20, x19, [sp, #-0x20]!
0000000000085714	stp	x29, x30, [sp, #0x10]
0000000000085718	add	x29, sp, #0x10
000000000008571c	mov	x19, x0
0000000000085720	adrp	x8, 1530 ; 0x67f000
0000000000085724	add	x8, x8, #0x130
0000000000085728	str	x8, [x0]
000000000008572c	add	x0, x0, #0x238
0000000000085730	ldr	x1, [x19, #0x240]
0000000000085734	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000085738	mov	x0, x19
000000000008573c	bl	__ZN11CdSelectionD2Ev
0000000000085740	ldp	x29, x30, [sp, #0x10]
0000000000085744	ldp	x20, x19, [sp], #0x20
0000000000085748	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`CdGroupedObjectSelection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdGroupedObjectSelection::~CdGroupedObjectSelection()` | 15 | Medium |
| `CdGroupedObjectSelection::RefreshCachedAtoms() const` | 72 | Complex |
| `CdGroupedObjectSelection::RefreshCachedBonds() const` | 72 | Complex |
| `CdGroupedObjectSelection::RefreshCachedObjects() const` | 34 | Complex |
| `CdGroupedObjectSelection::RefreshCachedObjectCount() const` | 3 | Trivial/Inline |
| `CdGroupedObjectSelection::CdGroupedObjectSelection(Page const*, CDObjectSet<CDObject> const&, bool)` | 117 | Complex |
| `CdGroupedObjectSelection::CdGroupedObjectSelection(Page const*, CDObjectSet<CDObject> const&, bool)` | 1 | Trivial/Inline |
| `CdGroupedObjectSelection::GetActualObjectsInkBounds() const` | 42 | Complex |
| `CdGroupedObjectSelection::Invalidate() const` | 19 | Medium |
| `CdGroupedObjectSelection::~CdGroupedObjectSelection()` | 15 | Medium |
| `CdGroupedObjectSelection::GetObjects() const` | 2 | Trivial/Inline |
| `CdGroupedObjectSelection::Contains(CDObject const*) const` | 19 | Medium |
| `CdGroupedObjectSelection::GetActualObjectsLogicalBounds() const` | 3 | Trivial/Inline |
| `CdGroupedObjectSelection::IncludesProperties() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdGroupedObjectSelection::CdGroupedObjectSelection(Page const*, CDObjectSet<CDObject> const&, bool)`

- **符号原名**：`__ZN24CdGroupedObjectSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000000852bc	stp	x28, x27, [sp, #-0x50]!
00000000000852c0	stp	x24, x23, [sp, #0x10]
00000000000852c4	stp	x22, x21, [sp, #0x20]
00000000000852c8	stp	x20, x19, [sp, #0x30]
00000000000852cc	stp	x29, x30, [sp, #0x40]
00000000000852d0	add	x29, sp, #0x40
00000000000852d4	sub	sp, sp, #0x260
00000000000852d8	mov	x22, x3
00000000000852dc	mov	x21, x2
00000000000852e0	mov	x19, x0
00000000000852e4	mov	w2, #0x0
00000000000852e8	bl	__ZN11CdSelectionC2EPK4Pageb
00000000000852ec	adrp	x8, 1530 ; 0x67f000
00000000000852f0	add	x8, x8, #0x250
00000000000852f4	str	x8, [x0]
00000000000852f8	add	x20, x0, #0x238
00000000000852fc	add	x23, x0, #0x240
0000000000085300	str	xzr, [x0, #0x248]
0000000000085304	str	xzr, [x0, #0x240]
0000000000085308	str	x23, [x0, #0x238]
000000000008530c	strb	w22, [x0, #0x250]
0000000000085310	ldr	x24, [x21], #0x8
0000000000085314	cmp	x24, x21
0000000000085318	b.eq	0x85390
000000000008531c	ldr	x22, [x24, #0x20]
0000000000085320	str	x22, [sp]
0000000000085324	cbz	x22, 0x8533c
0000000000085328	mov	x1, sp
000000000008532c	mov	x0, x20
0000000000085330	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000085334	cmp	x23, x0
0000000000085338	b.ne	0x85354
000000000008533c	ldr	x8, [x22]
0000000000085340	ldr	x8, [x8, #0x350]
0000000000085344	mov	x0, x22
0000000000085348	mov	x1, x20
000000000008534c	mov	w2, #0x0
0000000000085350	blr	x8
0000000000085354	ldr	x9, [x24, #0x8]
0000000000085358	cbz	x9, 0x8536c
000000000008535c	mov	x8, x9
0000000000085360	ldr	x9, [x9]
0000000000085364	cbnz	x9, 0x8535c
0000000000085368	b	0x85380
000000000008536c	ldr	x8, [x24, #0x10]
0000000000085370	ldr	x9, [x8]
0000000000085374	cmp	x9, x24
0000000000085378	mov	x24, x8
000000000008537c	b.ne	0x8536c
0000000000085380	mov	x24, x8
0000000000085384	cmp	x8, x21
0000000000085388	b.ne	0x8531c
000000000008538c	ldrb	w22, [x19, #0x250]
0000000000085390	cbz	w22, 0x85438
0000000000085394	ldr	x1, [x19, #0x10]
0000000000085398	mov	x0, sp
000000000008539c	mov	x2, x20
00000000000853a0	mov	w3, #0x0
00000000000853a4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000853a8	mov	x0, sp
00000000000853ac	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
00000000000853b0	ldr	x21, [sp, #0xe8]
00000000000853b4	ldr	x22, [x21], #0x8
00000000000853b8	cmp	x22, x21
00000000000853bc	b.eq	0x85414
00000000000853c0	ldr	x8, [x22, #0x20]
00000000000853c4	ldr	x8, [x8, #0xe0]
00000000000853c8	stur	x8, [x29, #-0x48]
00000000000853cc	sub	x1, x29, #0x48
00000000000853d0	sub	x2, x29, #0x48
00000000000853d4	mov	x0, x20
00000000000853d8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000853dc	ldr	x9, [x22, #0x8]
00000000000853e0	cbz	x9, 0x853f4
00000000000853e4	mov	x8, x9
00000000000853e8	ldr	x9, [x9]
00000000000853ec	cbnz	x9, 0x853e4
00000000000853f0	b	0x85408
00000000000853f4	ldr	x8, [x22, #0x10]
00000000000853f8	ldr	x9, [x8]
00000000000853fc	cmp	x9, x22
0000000000085400	mov	x22, x8
0000000000085404	b.ne	0x853f4
0000000000085408	mov	x22, x8
000000000008540c	cmp	x8, x21
0000000000085410	b.ne	0x853c0
0000000000085414	adrp	x8, 1530 ; 0x67f000
0000000000085418	add	x8, x8, #0x130
000000000008541c	str	x8, [sp]
0000000000085420	mov	x8, sp
0000000000085424	add	x0, x8, #0x238
0000000000085428	ldr	x1, [sp, #0x240]
000000000008542c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000085430	mov	x0, sp
0000000000085434	bl	__ZN11CdSelectionD2Ev
0000000000085438	mov	x0, x19
000000000008543c	add	sp, sp, #0x260
0000000000085440	ldp	x29, x30, [sp, #0x40]
0000000000085444	ldp	x20, x19, [sp, #0x30]
0000000000085448	ldp	x22, x21, [sp, #0x20]
000000000008544c	ldp	x24, x23, [sp, #0x10]
0000000000085450	ldp	x28, x27, [sp], #0x50
0000000000085454	ret
0000000000085458	b	0x85460
000000000008545c	b	0x85470
0000000000085460	mov	x21, x0
0000000000085464	mov	x0, sp
0000000000085468	bl	__ZN14CdSetSelectionD1Ev
000000000008546c	b	0x85474
0000000000085470	mov	x21, x0
0000000000085474	ldr	x1, [x19, #0x240]
0000000000085478	mov	x0, x20
000000000008547c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000085480	mov	x0, x19
0000000000085484	bl	__ZN11CdSelectionD2Ev
0000000000085488	mov	x0, x21
000000000008548c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdGroupedObjectSelection::RefreshCachedAtoms() const`

- **符号原名**：`__ZNK24CdGroupedObjectSelection18RefreshCachedAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000007b864	sub	sp, sp, #0x50
000000000007b868	stp	x24, x23, [sp, #0x10]
000000000007b86c	stp	x22, x21, [sp, #0x20]
000000000007b870	stp	x20, x19, [sp, #0x30]
000000000007b874	stp	x29, x30, [sp, #0x40]
000000000007b878	add	x29, sp, #0x40
000000000007b87c	mov	x20, x0
000000000007b880	ldr	x8, [x20, #0x20]!
000000000007b884	cbnz	x8, 0x7b96c
000000000007b888	mov	x19, x0
000000000007b88c	mov	x0, x20
000000000007b890	bl	__Z14AllocateIfNullI11CDObjectSetI6CDAtomEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007b894	ldr	x8, [x19]
000000000007b898	ldr	x8, [x8, #0xf8]
000000000007b89c	mov	x0, x19
000000000007b8a0	blr	x8
000000000007b8a4	ldr	x8, [x19]
000000000007b8a8	ldr	x8, [x8, #0x10]
000000000007b8ac	mov	x0, x19
000000000007b8b0	blr	x8
000000000007b8b4	ldr	x23, [x0]
000000000007b8b8	ldr	x8, [x19]
000000000007b8bc	ldr	x8, [x8, #0x10]
000000000007b8c0	mov	x0, x19
000000000007b8c4	blr	x8
000000000007b8c8	add	x8, x0, #0x8
000000000007b8cc	cmp	x23, x8
000000000007b8d0	b.eq	0x7b96c
000000000007b8d4	adrp	x21, 1560 ; 0x693000
000000000007b8d8	add	x21, x21, #0x818
000000000007b8dc	adrp	x22, 1562 ; 0x695000
000000000007b8e0	add	x22, x22, #0xa68
000000000007b8e4	ldr	x0, [x23, #0x20]
000000000007b8e8	cbz	x0, 0x7b920
000000000007b8ec	ldrb	w8, [x0, #0x38]
000000000007b8f0	cbnz	w8, 0x7b920
000000000007b8f4	mov	x1, x21
000000000007b8f8	mov	x2, x22
000000000007b8fc	mov	x3, #0x0
000000000007b900	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007b904	cbz	x0, 0x7b920
000000000007b908	ldr	x8, [x20]
000000000007b90c	str	x0, [sp, #0x8]
000000000007b910	add	x1, sp, #0x8
000000000007b914	add	x2, sp, #0x8
000000000007b918	mov	x0, x8
000000000007b91c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007b920	ldr	x8, [x23, #0x8]
000000000007b924	cbz	x8, 0x7b938
000000000007b928	mov	x24, x8
000000000007b92c	ldr	x8, [x8]
000000000007b930	cbnz	x8, 0x7b928
000000000007b934	b	0x7b94c
000000000007b938	ldr	x24, [x23, #0x10]
000000000007b93c	ldr	x8, [x24]
000000000007b940	cmp	x8, x23
000000000007b944	mov	x23, x24
000000000007b948	b.ne	0x7b938
000000000007b94c	ldr	x8, [x19]
000000000007b950	ldr	x8, [x8, #0x10]
000000000007b954	mov	x0, x19
000000000007b958	blr	x8
000000000007b95c	add	x8, x0, #0x8
000000000007b960	mov	x23, x24
000000000007b964	cmp	x24, x8
000000000007b968	b.ne	0x7b8e4
000000000007b96c	ldp	x29, x30, [sp, #0x40]
000000000007b970	ldp	x20, x19, [sp, #0x30]
000000000007b974	ldp	x22, x21, [sp, #0x20]
000000000007b978	ldp	x24, x23, [sp, #0x10]
000000000007b97c	add	sp, sp, #0x50
000000000007b980	ret
```

### `CdGroupedObjectSelection::RefreshCachedBonds() const`

- **符号原名**：`__ZNK24CdGroupedObjectSelection18RefreshCachedBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000007bc3c	sub	sp, sp, #0x50
000000000007bc40	stp	x24, x23, [sp, #0x10]
000000000007bc44	stp	x22, x21, [sp, #0x20]
000000000007bc48	stp	x20, x19, [sp, #0x30]
000000000007bc4c	stp	x29, x30, [sp, #0x40]
000000000007bc50	add	x29, sp, #0x40
000000000007bc54	mov	x20, x0
000000000007bc58	ldr	x8, [x20, #0x28]!
000000000007bc5c	cbnz	x8, 0x7bd44
000000000007bc60	mov	x19, x0
000000000007bc64	mov	x0, x20
000000000007bc68	bl	__Z14AllocateIfNullI11CDObjectSetI6CDBondEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007bc6c	ldr	x8, [x19]
000000000007bc70	ldr	x8, [x8, #0xf8]
000000000007bc74	mov	x0, x19
000000000007bc78	blr	x8
000000000007bc7c	ldr	x8, [x19]
000000000007bc80	ldr	x8, [x8, #0x10]
000000000007bc84	mov	x0, x19
000000000007bc88	blr	x8
000000000007bc8c	ldr	x23, [x0]
000000000007bc90	ldr	x8, [x19]
000000000007bc94	ldr	x8, [x8, #0x10]
000000000007bc98	mov	x0, x19
000000000007bc9c	blr	x8
000000000007bca0	add	x8, x0, #0x8
000000000007bca4	cmp	x23, x8
000000000007bca8	b.eq	0x7bd44
000000000007bcac	adrp	x21, 1560 ; 0x693000
000000000007bcb0	add	x21, x21, #0x818
000000000007bcb4	adrp	x22, 1565 ; 0x698000
000000000007bcb8	add	x22, x22, #0x948
000000000007bcbc	ldr	x0, [x23, #0x20]
000000000007bcc0	cbz	x0, 0x7bcf8
000000000007bcc4	ldrb	w8, [x0, #0x38]
000000000007bcc8	cbnz	w8, 0x7bcf8
000000000007bccc	mov	x1, x21
000000000007bcd0	mov	x2, x22
000000000007bcd4	mov	x3, #0x0
000000000007bcd8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007bcdc	cbz	x0, 0x7bcf8
000000000007bce0	ldr	x8, [x20]
000000000007bce4	str	x0, [sp, #0x8]
000000000007bce8	add	x1, sp, #0x8
000000000007bcec	add	x2, sp, #0x8
000000000007bcf0	mov	x0, x8
000000000007bcf4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007bcf8	ldr	x8, [x23, #0x8]
000000000007bcfc	cbz	x8, 0x7bd10
000000000007bd00	mov	x24, x8
000000000007bd04	ldr	x8, [x8]
000000000007bd08	cbnz	x8, 0x7bd00
000000000007bd0c	b	0x7bd24
000000000007bd10	ldr	x24, [x23, #0x10]
000000000007bd14	ldr	x8, [x24]
000000000007bd18	cmp	x8, x23
000000000007bd1c	mov	x23, x24
000000000007bd20	b.ne	0x7bd10
000000000007bd24	ldr	x8, [x19]
000000000007bd28	ldr	x8, [x8, #0x10]
000000000007bd2c	mov	x0, x19
000000000007bd30	blr	x8
000000000007bd34	add	x8, x0, #0x8
000000000007bd38	mov	x23, x24
000000000007bd3c	cmp	x24, x8
000000000007bd40	b.ne	0x7bcbc
000000000007bd44	ldp	x29, x30, [sp, #0x40]
000000000007bd48	ldp	x20, x19, [sp, #0x30]
000000000007bd4c	ldp	x22, x21, [sp, #0x20]
000000000007bd50	ldp	x24, x23, [sp, #0x10]
000000000007bd54	add	sp, sp, #0x50
000000000007bd58	ret
```

### `CdGroupedObjectSelection::GetActualObjectsInkBounds() const`

- **符号原名**：`__ZNK24CdGroupedObjectSelection25GetActualObjectsInkBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
0000000000085494	sub	sp, sp, #0x70
0000000000085498	stp	x22, x21, [sp, #0x40]
000000000008549c	stp	x20, x19, [sp, #0x50]
00000000000854a0	stp	x29, x30, [sp, #0x60]
00000000000854a4	add	x29, sp, #0x60
00000000000854a8	movi.2d	v0, #0000000000000000
00000000000854ac	stp	q0, q0, [x8]
00000000000854b0	ldr	x21, [x0, #0x238]
00000000000854b4	add	x20, x0, #0x240
00000000000854b8	cmp	x21, x20
00000000000854bc	b.eq	0x85528
00000000000854c0	mov	x19, x8
00000000000854c4	ldr	x0, [x21, #0x20]
00000000000854c8	ldr	x8, [x0]
00000000000854cc	ldr	x9, [x8, #0x1e0]
00000000000854d0	mov	x8, sp
00000000000854d4	blr	x9
00000000000854d8	add	x8, sp, #0x20
00000000000854dc	mov	x1, sp
00000000000854e0	mov	x0, x19
00000000000854e4	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000000854e8	ldp	q0, q1, [sp, #0x20]
00000000000854ec	stp	q0, q1, [x19]
00000000000854f0	ldr	x9, [x21, #0x8]
00000000000854f4	cbz	x9, 0x85508
00000000000854f8	mov	x8, x9
00000000000854fc	ldr	x9, [x9]
0000000000085500	cbnz	x9, 0x854f8
0000000000085504	b	0x8551c
0000000000085508	ldr	x8, [x21, #0x10]
000000000008550c	ldr	x9, [x8]
0000000000085510	cmp	x9, x21
0000000000085514	mov	x21, x8
0000000000085518	b.ne	0x85508
000000000008551c	mov	x21, x8
0000000000085520	cmp	x8, x20
0000000000085524	b.ne	0x854c4
0000000000085528	ldp	x29, x30, [sp, #0x60]
000000000008552c	ldp	x20, x19, [sp, #0x50]
0000000000085530	ldp	x22, x21, [sp, #0x40]
0000000000085534	add	sp, sp, #0x70
0000000000085538	ret
```

### `CdGroupedObjectSelection::RefreshCachedObjects() const`

- **符号原名**：`__ZNK24CdGroupedObjectSelection20RefreshCachedObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000007cd30	stp	x22, x21, [sp, #-0x30]!
000000000007cd34	stp	x20, x19, [sp, #0x10]
000000000007cd38	stp	x29, x30, [sp, #0x20]
000000000007cd3c	add	x29, sp, #0x20
000000000007cd40	mov	x19, x0
000000000007cd44	ldr	x8, [x19, #0x58]!
000000000007cd48	cbz	x8, 0x7cd5c
000000000007cd4c	ldp	x29, x30, [sp, #0x20]
000000000007cd50	ldp	x20, x19, [sp, #0x10]
000000000007cd54	ldp	x22, x21, [sp], #0x30
000000000007cd58	ret
000000000007cd5c	mov	x20, x0
000000000007cd60	mov	x0, x19
000000000007cd64	bl	__Z14AllocateIfNullI11CDObjectSetI8CDObjectEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007cd68	ldr	x8, [x20]
000000000007cd6c	ldr	x8, [x8, #0xe0]
000000000007cd70	mov	x0, x20
000000000007cd74	blr	x8
000000000007cd78	mov	w0, #0x18
000000000007cd7c	bl	0x5759bc ; symbol stub for: __Znwm
000000000007cd80	mov	x21, x0
000000000007cd84	add	x1, x20, #0x238
000000000007cd88	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000007cd8c	mov	x0, x19
000000000007cd90	mov	x1, x21
000000000007cd94	ldp	x29, x30, [sp, #0x20]
000000000007cd98	ldp	x20, x19, [sp, #0x10]
000000000007cd9c	ldp	x22, x21, [sp], #0x30
000000000007cda0	b	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007cda4	mov	x19, x0
000000000007cda8	mov	x0, x21
000000000007cdac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007cdb0	mov	x0, x19
000000000007cdb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdGroupedObjectSelection::Invalidate() const`

- **符号原名**：`__ZNK24CdGroupedObjectSelection10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000008553c	stp	x22, x21, [sp, #-0x30]!
0000000000085540	stp	x20, x19, [sp, #0x10]
0000000000085544	stp	x29, x30, [sp, #0x20]
0000000000085548	add	x29, sp, #0x20
000000000008554c	mov	x19, x0
0000000000085550	add	x20, x0, #0x238
0000000000085554	ldr	x21, [x0, #0x10]
0000000000085558	add	x0, x21, #0x518
000000000008555c	ldr	x8, [x21, #0x518]
0000000000085560	ldr	x8, [x8, #0xf8]
0000000000085564	blr	x8
0000000000085568	ldr	x1, [x21, #0x570]
000000000008556c	mov	x0, x20
0000000000085570	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
0000000000085574	mov	x0, x19
0000000000085578	ldp	x29, x30, [sp, #0x20]
000000000008557c	ldp	x20, x19, [sp, #0x10]
0000000000085580	ldp	x22, x21, [sp], #0x30
0000000000085584	b	__ZNK11CdSelection10InvalidateEv
```

### `CdGroupedObjectSelection::Contains(CDObject const*) const`

- **符号原名**：`__ZNK24CdGroupedObjectSelection8ContainsEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000085834	cbz	x1, 0x85878
0000000000085838	sub	sp, sp, #0x30
000000000008583c	stp	x20, x19, [sp, #0x10]
0000000000085840	stp	x29, x30, [sp, #0x20]
0000000000085844	add	x29, sp, #0x20
0000000000085848	mov	x19, x0
000000000008584c	add	x0, x0, #0x238
0000000000085850	str	x1, [sp, #0x8]
0000000000085854	add	x1, sp, #0x8
0000000000085858	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000008585c	add	x8, x19, #0x240
0000000000085860	cmp	x8, x0
0000000000085864	cset	w0, ne
0000000000085868	ldp	x29, x30, [sp, #0x20]
000000000008586c	ldp	x20, x19, [sp, #0x10]
0000000000085870	add	sp, sp, #0x30
0000000000085874	ret
0000000000085878	mov	w0, #0x0
000000000008587c	ret
```

### `CdGroupedObjectSelection::~CdGroupedObjectSelection()`

- **符号原名**：`__ZN24CdGroupedObjectSelectionD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000027fe4	stp	x20, x19, [sp, #-0x20]!
0000000000027fe8	stp	x29, x30, [sp, #0x10]
0000000000027fec	add	x29, sp, #0x10
0000000000027ff0	mov	x19, x0
0000000000027ff4	adrp	x8, 1624 ; 0x67f000
0000000000027ff8	add	x8, x8, #0x240
0000000000027ffc	add	x8, x8, #0x10
0000000000028000	str	x8, [x0]
0000000000028004	add	x0, x0, #0x238
0000000000028008	ldr	x1, [x19, #0x240]
000000000002800c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000028010	mov	x0, x19
0000000000028014	ldp	x29, x30, [sp, #0x10]
0000000000028018	ldp	x20, x19, [sp], #0x20
000000000002801c	b	__ZN11CdSelectionD2Ev
```

### `CdGroupedObjectSelection::~CdGroupedObjectSelection()`

- **符号原名**：`__ZN24CdGroupedObjectSelectionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000857f0	stp	x20, x19, [sp, #-0x20]!
00000000000857f4	stp	x29, x30, [sp, #0x10]
00000000000857f8	add	x29, sp, #0x10
00000000000857fc	mov	x19, x0
0000000000085800	adrp	x8, 1530 ; 0x67f000
0000000000085804	add	x8, x8, #0x250
0000000000085808	str	x8, [x0]
000000000008580c	add	x0, x0, #0x238
0000000000085810	ldr	x1, [x19, #0x240]
0000000000085814	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000085818	mov	x0, x19
000000000008581c	bl	__ZN11CdSelectionD2Ev
0000000000085820	ldp	x29, x30, [sp, #0x10]
0000000000085824	ldp	x20, x19, [sp], #0x20
0000000000085828	b	0x5759a4 ; symbol stub for: __ZdlPv
```


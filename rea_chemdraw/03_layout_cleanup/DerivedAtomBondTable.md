# 类反汇编规范：`DerivedAtomBondTable`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DerivedAtomBondTable::~DerivedAtomBondTable()` | 31 | Medium |
| `DerivedAtomBondTable::DerivedAtomBondTable(CdSelection const&, int)` | 3024 | Complex |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::Add(CDAtom const*, int)` | 34 | Complex |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::Add(CDBond const*, int)` | 34 | Complex |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::operator[](CDAtom const*) const` | 19 | Medium |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::~GraphObjectTwoWayMap()` | 14 | Medium |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::~GraphObjectTwoWayMap()` | 14 | Medium |
| `DerivedAtomBondTable::DerivedAtomBondTable(CdSelection const&, int)` | 1 | Trivial/Inline |
| `DerivedAtomBondTable::DerivedAtomBondTable(AtomBondTable const&)` | 52 | Complex |
| `DerivedAtomBondTable::DerivedAtomBondTable(AtomBondTable const&)` | 1 | Trivial/Inline |
| `DerivedAtomBondTable::GraphToAbt_AtomSet(CDObjectSet<CDAtom> const&) const` | 62 | Complex |
| `DerivedAtomBondTable::GraphToAbt_BondSet(CDObjectSet<CDBond> const&) const` | 62 | Complex |
| `DerivedAtomBondTable::RemoveAtomsByIndexes(std::__1::vector<int, std::__1::allocator<int>> const&)` | 17 | Medium |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::Remove(int)` | 28 | Medium |
| `DerivedAtomBondTable::RemoveBondsByIndexes(std::__1::vector<int, std::__1::allocator<int>> const&)` | 17 | Medium |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::Remove(int)` | 28 | Medium |
| `DerivedAtomBondTable::ReorderMapItemsByIndex()` | 120 | Complex |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::Remove(CDAtom const*)` | 26 | Medium |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::size() const` | 2 | Trivial/Inline |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::operator[](int) const` | 19 | Medium |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::Remove(CDBond const*)` | 26 | Medium |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::size() const` | 2 | Trivial/Inline |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::operator[](int) const` | 19 | Medium |
| `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::operator[](CDBond const*) const` | 19 | Medium |
| `DerivedAtomBondTable::DerivedAtomBondTable(DerivedAtomBondTable const&)` | 73 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DerivedAtomBondTable::DerivedAtomBondTable(CdSelection const&, int)`

- **符号原名**：`__ZN20DerivedAtomBondTableC2ERK11CdSelectioni`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：3024 行

```asm
000000000011c7e4	stp	d9, d8, [sp, #-0x70]!
000000000011c7e8	stp	x28, x27, [sp, #0x10]
000000000011c7ec	stp	x26, x25, [sp, #0x20]
000000000011c7f0	stp	x24, x23, [sp, #0x30]
000000000011c7f4	stp	x22, x21, [sp, #0x40]
000000000011c7f8	stp	x20, x19, [sp, #0x50]
000000000011c7fc	stp	x29, x30, [sp, #0x60]
000000000011c800	add	x29, sp, #0x60
000000000011c804	sub	sp, sp, #0x320
000000000011c808	str	w2, [sp, #0xb4]
000000000011c80c	mov	x21, x1
000000000011c810	mov	x27, x0
000000000011c814	movi.2d	v0, #0000000000000000
000000000011c818	stp	q0, q0, [x0, #0x10]
000000000011c81c	str	q0, [x0]
000000000011c820	mov	x19, x0
000000000011c824	str	xzr, [x19, #0x38]!
000000000011c828	mov	x8, x0
000000000011c82c	str	x19, [x8, #0x30]!
000000000011c830	str	x8, [sp, #0xc0]
000000000011c834	mov	x8, x0
000000000011c838	str	xzr, [x8, #0x50]!
000000000011c83c	str	xzr, [x0, #0x58]
000000000011c840	stp	xzr, x8, [x0, #0x40]
000000000011c844	str	x8, [sp, #0x20]
000000000011c848	mov	x8, x0
000000000011c84c	str	xzr, [x8, #0x68]!
000000000011c850	mov	x9, x0
000000000011c854	str	x8, [x9, #0x60]!
000000000011c858	str	x9, [sp, #0x70]
000000000011c85c	str	xzr, [x0, #0x88]
000000000011c860	mov	x8, x0
000000000011c864	str	xzr, [x8, #0x80]!
000000000011c868	stp	xzr, x8, [x0, #0x70]
000000000011c86c	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
000000000011c870	ldp	x9, x8, [x0, #0x8]
000000000011c874	sub	x8, x8, x9
000000000011c878	lsr	x8, x8, #3
000000000011c87c	mov	w10, #0xaf8b
000000000011c880	movk	w10, #0x8af8, lsl #16
000000000011c884	mul	w8, w8, w10
000000000011c888	add	x9, x9, #0x690
000000000011c88c	cmp	w8, #0x6
000000000011c890	csel	x8, x9, xzr, gt
000000000011c894	str	x8, [sp, #0x50]
000000000011c898	sub	x8, x29, #0x88
000000000011c89c	stp	xzr, xzr, [x29, #-0x80]
000000000011c8a0	add	x8, x8, #0x8
000000000011c8a4	str	x8, [sp, #0x40]
000000000011c8a8	stur	x8, [x29, #-0x88]
000000000011c8ac	mov	x0, x21
000000000011c8b0	bl	__ZNK11CdSelection27RefreshCachedOrderedObjectsEv
000000000011c8b4	ldr	x22, [x21, #0x60]
000000000011c8b8	sub	x8, x29, #0xa0
000000000011c8bc	add	x8, x8, #0x8
000000000011c8c0	stp	xzr, xzr, [x29, #-0x98]
000000000011c8c4	stur	x8, [x29, #-0xa0]
000000000011c8c8	ldr	x8, [x22, #0x10]
000000000011c8cc	cbnz	x8, 0x11c908
000000000011c8d0	ldr	x8, [x21]
000000000011c8d4	ldr	x8, [x8, #0x10]
000000000011c8d8	mov	x0, x21
000000000011c8dc	blr	x8
000000000011c8e0	ldr	x20, [x0]
000000000011c8e4	ldr	x8, [x21]
000000000011c8e8	ldr	x8, [x8, #0x10]
000000000011c8ec	mov	x0, x21
000000000011c8f0	blr	x8
000000000011c8f4	add	x2, x0, #0x8
000000000011c8f8	sub	x22, x29, #0xa0
000000000011c8fc	sub	x0, x29, #0xa0
000000000011c900	mov	x1, x20
000000000011c904	bl	__ZNSt3__13setIP8CDObject6CDlessNS_9allocatorIS2_EEE6insertB8ue170006INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SE_
000000000011c908	ldr	x8, [x21]
000000000011c90c	ldr	x8, [x8, #0xf0]
000000000011c910	mov	x0, x21
000000000011c914	blr	x8
000000000011c918	str	x19, [sp, #0xd0]
000000000011c91c	ldr	x9, [x21, #0x28]
000000000011c920	sub	x8, x29, #0xb8
000000000011c924	add	x8, x8, #0x8
000000000011c928	stp	xzr, xzr, [x29, #-0xb0]
000000000011c92c	stur	x8, [x29, #-0xb8]
000000000011c930	str	x9, [sp, #0x68]
000000000011c934	ldr	x8, [x9, #0x10]
000000000011c938	cbnz	x8, 0x11c96c
000000000011c93c	ldr	x8, [x21]
000000000011c940	ldr	x8, [x8, #0x10]
000000000011c944	mov	x0, x21
000000000011c948	blr	x8
000000000011c94c	mov	x1, x0
000000000011c950	sub	x8, x29, #0xb8
000000000011c954	cbz	x1, 0x11c968
000000000011c958	str	x8, [sp, #0x68]
000000000011c95c	sub	x0, x29, #0xb8
000000000011c960	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
000000000011c964	b	0x11c96c
000000000011c968	str	x8, [sp, #0x68]
000000000011c96c	str	x21, [sp, #0xb8]
000000000011c970	stp	xzr, xzr, [x29, #-0xc8]
000000000011c974	stur	xzr, [x29, #-0xd0]
000000000011c978	str	x22, [sp, #0x28]
000000000011c97c	mov	x8, x22
000000000011c980	ldr	x28, [x8], #0x8
000000000011c984	str	x8, [sp, #0xc8]
000000000011c988	cmp	x28, x8
000000000011c98c	str	x27, [sp, #0xd8]
000000000011c990	b.eq	0x11de7c
000000000011c994	add	x8, sp, #0x1c0
000000000011c998	add	x10, x8, #0x8
000000000011c99c	add	x8, sp, #0x1a8
000000000011c9a0	add	x11, x8, #0x8
000000000011c9a4	add	x9, sp, #0x1d8
000000000011c9a8	add	x8, x9, #0x60
000000000011c9ac	str	x8, [sp, #0xa8]
000000000011c9b0	add	x8, x9, #0x38
000000000011c9b4	str	x8, [sp, #0x60]
000000000011c9b8	add	x8, x9, #0x50
000000000011c9bc	str	x8, [sp, #0xa0]
000000000011c9c0	add	x8, x9, #0xb8
000000000011c9c4	str	x8, [sp, #0x58]
000000000011c9c8	add	x8, sp, #0x140
000000000011c9cc	add	x8, x8, #0x8
000000000011c9d0	stp	x8, x10, [sp, #0x8]
000000000011c9d4	add	x8, x27, #0x18
000000000011c9d8	stp	x8, x11, [sp, #0x30]
000000000011c9dc	add	x8, x27, #0x28
000000000011c9e0	str	x8, [sp, #0x18]
000000000011c9e4	add	x21, x9, #0x48
000000000011c9e8	sub	x8, x29, #0xd0
000000000011c9ec	add	x8, x8, #0x10
000000000011c9f0	str	x8, [sp]
000000000011c9f4	adrp	x26, 1374 ; 0x67a000
000000000011c9f8	ldr	x26, [x26, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000011c9fc	mov	w23, #0xd0
000000000011ca00	str	x21, [sp, #0x98]
000000000011ca04	ldr	x0, [x28, #0x20]
000000000011ca08	cbz	x0, 0x11d9fc
000000000011ca0c	adrp	x1, 1399 ; 0x693000
000000000011ca10	add	x1, x1, #0x818
000000000011ca14	adrp	x2, 1401 ; 0x695000
000000000011ca18	add	x2, x2, #0xa68
000000000011ca1c	mov	x3, #0x0
000000000011ca20	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000011ca24	stur	x0, [x29, #-0xd8]
000000000011ca28	cbz	x0, 0x11d9fc
000000000011ca2c	ldr	w8, [sp, #0xb4]
000000000011ca30	tbnz	w8, #0x3, 0x11ca54
000000000011ca34	ldr	w8, [x0, #0x138]
000000000011ca38	cmp	w8, #0x3
000000000011ca3c	b.eq	0x11d9fc
000000000011ca40	ldr	w9, [x0, #0xf0]
000000000011ca44	cmp	w9, #0x10
000000000011ca48	ccmp	w8, #0x4, #0x2, eq
000000000011ca4c	ccmp	w8, #0x3, #0x4, ls
000000000011ca50	b.ne	0x11cae0
000000000011ca54	add	x0, sp, #0x1d8
000000000011ca58	bl	__ZN12AtomTabEntryC2Ev
000000000011ca5c	ldur	x0, [x29, #-0xd8]
000000000011ca60	bl	__ZNK6CDAtom9IsLabeledEv
000000000011ca64	cbz	w0, 0x11cab4
000000000011ca68	ldur	x8, [x29, #-0xd8]
000000000011ca6c	ldr	x8, [x8, #0xf8]
000000000011ca70	add	x1, x8, #0xf0
000000000011ca74	add	x0, sp, #0x140
000000000011ca78	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000011ca7c	add	x8, sp, #0xe0
000000000011ca80	add	x0, sp, #0x140
000000000011ca84	bl	0x574c18 ; symbol stub for: __ZNK14UTF8StringBase14GetUTF32StringEv
000000000011ca88	add	x0, sp, #0x140
000000000011ca8c	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000011ca90	ldrsb	w8, [sp, #0xf7]
000000000011ca94	tbnz	w8, #0x1f, 0x11cabc
000000000011ca98	cmp	w8, #0x1
000000000011ca9c	b.ne	0x11cab4
000000000011caa0	ldr	w8, [sp, #0xe0]
000000000011caa4	mov	w9, #0x2022
000000000011caa8	cmp	w8, w9
000000000011caac	cset	w19, eq
000000000011cab0	b	0x11caf4
000000000011cab4	mov	w19, #0x0
000000000011cab8	b	0x11caf4
000000000011cabc	ldr	x8, [sp, #0xe8]
000000000011cac0	cmp	x8, #0x1
000000000011cac4	b.ne	0x11cae8
000000000011cac8	ldr	x8, [sp, #0xe0]
000000000011cacc	ldr	w8, [x8]
000000000011cad0	mov	w9, #0x2022
000000000011cad4	cmp	w8, w9
000000000011cad8	cset	w19, eq
000000000011cadc	b	0x11caec
000000000011cae0	bl	__ZNK6CDAtom17GetAttachmentRankEv
000000000011cae4	b	0x11d9fc
000000000011cae8	mov	w19, #0x0
000000000011caec	ldr	x0, [sp, #0xe0]
000000000011caf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000011caf4	ldur	x0, [x29, #-0xd8]
000000000011caf8	bl	__ZNK6CDAtom9IsLabeledEv
000000000011cafc	ldur	x20, [x29, #-0xd8]
000000000011cb00	cbz	w0, 0x11cb78
000000000011cb04	ldr	x24, [x20, #0xf8]
000000000011cb08	add	x14, x24, #0xf0
000000000011cb0c	ldrsb	w8, [x24, #0x107]
000000000011cb10	tbnz	w8, #0x1f, 0x11cb24
000000000011cb14	and	x9, x8, #0xff
000000000011cb18	mov	x8, x14
000000000011cb1c	cbnz	x9, 0x11cb2c
000000000011cb20	b	0x11cb78
000000000011cb24	ldp	x8, x9, [x24, #0xf0]
000000000011cb28	cbz	x9, 0x11cb78
000000000011cb2c	mov	x10, #0x0
000000000011cb30	ldrb	w11, [x8, x10]
000000000011cb34	mov	w12, #0x1
000000000011cb38	lsl	x12, x12, x11
000000000011cb3c	mov	x13, #0x2600
000000000011cb40	movk	x13, #0x1, lsl #32
000000000011cb44	and	x12, x12, x13
000000000011cb48	cmp	x11, #0x3f
000000000011cb4c	ccmp	x12, #0x0, #0x4, ls
000000000011cb50	b.eq	0x11cb64
000000000011cb54	add	x10, x10, #0x1
000000000011cb58	cmp	x9, x10
000000000011cb5c	b.ne	0x11cb30
000000000011cb60	b	0x11cb78
000000000011cb64	cmn	x10, #0x1
000000000011cb68	cset	w8, eq
000000000011cb6c	orr	w8, w8, w19
000000000011cb70	cmp	w8, #0x1
000000000011cb74	b.ne	0x11cc44
000000000011cb78	add	x0, sp, #0x1d8
000000000011cb7c	ldr	x1, [sp, #0xb8]
000000000011cb80	mov	x2, x20
000000000011cb84	bl	__ZN12_GLOBAL__N_110DefaultAteER12AtomTabEntryRK11CdSelectionPK6CDAtom
000000000011cb88	mov	w8, #0x6
000000000011cb8c	strh	w8, [sp, #0x1f0]
000000000011cb90	ldur	x0, [x29, #-0xd8]
000000000011cb94	ldr	x1, [sp, #0xb8]
000000000011cb98	mov	w2, #0x6
000000000011cb9c	bl	__Z12UsedValencesRK6CDAtomRK11CdSelectionN2cs13ElementNumberE
000000000011cba0	mov	x20, x0
000000000011cba4	ldrsb	w1, [sp, #0x22d]
000000000011cba8	ldr	x0, [sp, #0x50]
000000000011cbac	bl	0x5750c8 ; symbol stub for: __ZNK2cs9csElement11GetValencesEi
000000000011cbb0	mov	x24, x0
000000000011cbb4	mov	x1, x20
000000000011cbb8	bl	0x575008 ; symbol stub for: __ZNK2cs13csValenceList12FindSmallestEi
000000000011cbbc	ldr	w8, [x24, #0x18]
000000000011cbc0	cmp	w0, w8
000000000011cbc4	csel	w8, w0, w8, gt
000000000011cbc8	sub	w9, w8, w20
; ... (truncated 2774 instructions)
```

### `DerivedAtomBondTable::ReorderMapItemsByIndex()`

- **符号原名**：`__ZN20DerivedAtomBondTable22ReorderMapItemsByIndexEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
000000000011ff70	sub	sp, sp, #0xb0
000000000011ff74	stp	x26, x25, [sp, #0x60]
000000000011ff78	stp	x24, x23, [sp, #0x70]
000000000011ff7c	stp	x22, x21, [sp, #0x80]
000000000011ff80	stp	x20, x19, [sp, #0x90]
000000000011ff84	stp	x29, x30, [sp, #0xa0]
000000000011ff88	add	x29, sp, #0xa0
000000000011ff8c	mov	x19, x0
000000000011ff90	add	x24, sp, #0x30
000000000011ff94	add	x22, x24, #0x8
000000000011ff98	stp	x22, xzr, [sp, #0x30]
000000000011ff9c	add	x20, x24, #0x20
000000000011ffa0	stp	xzr, xzr, [sp, #0x50]
000000000011ffa4	stp	xzr, x20, [sp, #0x40]
000000000011ffa8	mov	x21, x0
000000000011ffac	ldr	x26, [x21, #0x48]!
000000000011ffb0	add	x25, x21, #0x8
000000000011ffb4	cmp	x26, x25
000000000011ffb8	b.eq	0x12000c
000000000011ffbc	mov	w23, #0x0
000000000011ffc0	ldr	x1, [x26, #0x28]
000000000011ffc4	add	x0, sp, #0x30
000000000011ffc8	mov	x2, x23
000000000011ffcc	bl	0x573ec8 ; symbol stub for: __ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomE3AddES3_i
000000000011ffd0	ldr	x9, [x26, #0x8]
000000000011ffd4	cbz	x9, 0x11ffe8
000000000011ffd8	mov	x8, x9
000000000011ffdc	ldr	x9, [x9]
000000000011ffe0	cbnz	x9, 0x11ffd8
000000000011ffe4	b	0x11fffc
000000000011ffe8	ldr	x8, [x26, #0x10]
000000000011ffec	ldr	x9, [x8]
000000000011fff0	cmp	x9, x26
000000000011fff4	mov	x26, x8
000000000011fff8	b.ne	0x11ffe8
000000000011fffc	add	w23, w23, #0x1
0000000000120000	mov	x26, x8
0000000000120004	cmp	x8, x25
0000000000120008	b.ne	0x11ffc0
000000000012000c	sub	x0, x21, #0x18
0000000000120010	cmp	x0, x24
0000000000120014	b.eq	0x120034
0000000000120018	ldr	x1, [sp, #0x30]
000000000012001c	mov	x2, x22
0000000000120020	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
0000000000120024	ldr	x1, [sp, #0x48]
0000000000120028	mov	x0, x21
000000000012002c	mov	x2, x20
0000000000120030	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
0000000000120034	mov	x23, sp
0000000000120038	add	x21, x23, #0x8
000000000012003c	stp	x21, xzr, [sp]
0000000000120040	add	x20, x23, #0x20
0000000000120044	stp	xzr, xzr, [sp, #0x20]
0000000000120048	stp	xzr, x20, [sp, #0x10]
000000000012004c	ldr	x26, [x19, #0x78]!
0000000000120050	add	x25, x19, #0x8
0000000000120054	cmp	x26, x25
0000000000120058	b.eq	0x1200ac
000000000012005c	mov	w22, #0x0
0000000000120060	ldr	x1, [x26, #0x28]
0000000000120064	mov	x0, sp
0000000000120068	mov	x2, x22
000000000012006c	bl	0x573ee0 ; symbol stub for: __ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondE3AddES3_i
0000000000120070	ldr	x9, [x26, #0x8]
0000000000120074	cbz	x9, 0x120088
0000000000120078	mov	x8, x9
000000000012007c	ldr	x9, [x9]
0000000000120080	cbnz	x9, 0x120078
0000000000120084	b	0x12009c
0000000000120088	ldr	x8, [x26, #0x10]
000000000012008c	ldr	x9, [x8]
0000000000120090	cmp	x9, x26
0000000000120094	mov	x26, x8
0000000000120098	b.ne	0x120088
000000000012009c	add	w22, w22, #0x1
00000000001200a0	mov	x26, x8
00000000001200a4	cmp	x8, x25
00000000001200a8	b.ne	0x120060
00000000001200ac	sub	x0, x19, #0x18
00000000001200b0	cmp	x0, x23
00000000001200b4	b.eq	0x1200d4
00000000001200b8	ldr	x1, [sp]
00000000001200bc	mov	x2, x21
00000000001200c0	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
00000000001200c4	ldr	x1, [sp, #0x18]
00000000001200c8	mov	x0, x19
00000000001200cc	mov	x2, x20
00000000001200d0	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
00000000001200d4	add	x19, x24, #0x18
00000000001200d8	add	x0, x23, #0x18
00000000001200dc	ldr	x1, [sp, #0x20]
00000000001200e0	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001200e4	ldr	x1, [sp, #0x8]
00000000001200e8	mov	x0, sp
00000000001200ec	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001200f0	ldr	x1, [sp, #0x50]
00000000001200f4	mov	x0, x19
00000000001200f8	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001200fc	ldr	x1, [sp, #0x38]
0000000000120100	add	x0, sp, #0x30
0000000000120104	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000120108	ldp	x29, x30, [sp, #0xa0]
000000000012010c	ldp	x20, x19, [sp, #0x90]
0000000000120110	ldp	x22, x21, [sp, #0x80]
0000000000120114	ldp	x24, x23, [sp, #0x70]
0000000000120118	ldp	x26, x25, [sp, #0x60]
000000000012011c	add	sp, sp, #0xb0
0000000000120120	ret
0000000000120124	b	0x12012c
0000000000120128	b	0x12013c
000000000012012c	mov	x19, x0
0000000000120130	mov	x0, sp
0000000000120134	bl	__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondED1Ev
0000000000120138	b	0x120140
000000000012013c	mov	x19, x0
0000000000120140	add	x0, sp, #0x30
0000000000120144	bl	__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomED1Ev
0000000000120148	mov	x0, x19
000000000012014c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DerivedAtomBondTable::DerivedAtomBondTable(DerivedAtomBondTable const&)`

- **符号原名**：`__ZN20DerivedAtomBondTableC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
0000000000414af4	sub	sp, sp, #0x40
0000000000414af8	stp	x22, x21, [sp, #0x10]
0000000000414afc	stp	x20, x19, [sp, #0x20]
0000000000414b00	stp	x29, x30, [sp, #0x30]
0000000000414b04	add	x29, sp, #0x30
0000000000414b08	mov	x20, x1
0000000000414b0c	mov	x19, x0
0000000000414b10	stp	xzr, xzr, [x0, #0x8]
0000000000414b14	str	xzr, [x0]
0000000000414b18	ldr	x1, [x1]
0000000000414b1c	ldr	x2, [x20, #0x8]
0000000000414b20	sub	x8, x2, x1
0000000000414b24	asr	x8, x8, #4
0000000000414b28	mov	x9, #0x4ec5
0000000000414b2c	movk	x9, #0xc4ec, lsl #16
0000000000414b30	movk	x9, #0xec4e, lsl #32
0000000000414b34	movk	x9, #0x4ec4, lsl #48
0000000000414b38	mul	x3, x8, x9
0000000000414b3c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000414b40	mov	x0, x19
0000000000414b44	str	xzr, [x0, #0x18]!
0000000000414b48	stp	xzr, xzr, [x0, #0x8]
0000000000414b4c	ldp	x1, x2, [x20, #0x18]
0000000000414b50	sub	x8, x2, x1
0000000000414b54	asr	x8, x8, #1
0000000000414b58	mov	x9, #-0x5555555555555556
0000000000414b5c	movk	x9, #0xaaab
0000000000414b60	mul	x3, x8, x9
0000000000414b64	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000414b68	add	x21, x19, #0x30
0000000000414b6c	add	x1, x20, #0x30
0000000000414b70	mov	x0, x21
0000000000414b74	bl	__ZNSt3__13mapIPK6CDAtomiNS_4lessIS3_EENS_9allocatorINS_4pairIKS3_iEEEEEC2B8ue170006ERKSB_
0000000000414b78	add	x0, x19, #0x48
0000000000414b7c	add	x1, x20, #0x48
0000000000414b80	bl	__ZNSt3__13mapIiPK6CDAtomNS_4lessIiEENS_9allocatorINS_4pairIKiS3_EEEEEC2B8ue170006ERKSB_
0000000000414b84	add	x22, x19, #0x60
0000000000414b88	add	x1, x20, #0x60
0000000000414b8c	mov	x0, x22
0000000000414b90	bl	__ZNSt3__13mapIPK6CDBondiNS_4lessIS3_EENS_9allocatorINS_4pairIKS3_iEEEEEC2B8ue170006ERKSB_
0000000000414b94	add	x0, x19, #0x78
0000000000414b98	add	x1, x20, #0x78
0000000000414b9c	bl	__ZNSt3__13mapIiPK6CDBondNS_4lessIiEENS_9allocatorINS_4pairIKiS3_EEEEEC2B8ue170006ERKSB_
0000000000414ba0	mov	x0, x19
0000000000414ba4	ldp	x29, x30, [sp, #0x30]
0000000000414ba8	ldp	x20, x19, [sp, #0x20]
0000000000414bac	ldp	x22, x21, [sp, #0x10]
0000000000414bb0	add	sp, sp, #0x40
0000000000414bb4	ret
0000000000414bb8	mov	x20, x0
0000000000414bbc	ldr	x1, [x19, #0x68]
0000000000414bc0	mov	x0, x22
0000000000414bc4	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000414bc8	b	0x414bd0
0000000000414bcc	mov	x20, x0
0000000000414bd0	mov	x0, x21
0000000000414bd4	bl	__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomED1Ev
0000000000414bd8	b	0x414bf4
0000000000414bdc	mov	x20, x0
0000000000414be0	ldr	x1, [x19, #0x38]
0000000000414be4	mov	x0, x21
0000000000414be8	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000414bec	b	0x414bf4
0000000000414bf0	mov	x20, x0
0000000000414bf4	mov	x0, x19
0000000000414bf8	bl	__ZN13AtomBondTableD1Ev
0000000000414bfc	b	0x414c10
0000000000414c00	mov	x20, x0
0000000000414c04	str	x19, [sp, #0x8]
0000000000414c08	add	x0, sp, #0x8
0000000000414c0c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000414c10	mov	x0, x20
0000000000414c14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DerivedAtomBondTable::GraphToAbt_AtomSet(CDObjectSet<CDAtom> const&) const`

- **符号原名**：`__ZNK20DerivedAtomBondTable18GraphToAbt_AtomSetERK11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
000000000011fc18	sub	sp, sp, #0x40
000000000011fc1c	stp	x22, x21, [sp, #0x10]
000000000011fc20	stp	x20, x19, [sp, #0x20]
000000000011fc24	stp	x29, x30, [sp, #0x30]
000000000011fc28	add	x29, sp, #0x30
000000000011fc2c	mov	x20, x1
000000000011fc30	mov	x19, x8
000000000011fc34	str	xzr, [x8, #0x10]
000000000011fc38	str	xzr, [x8, #0x8]!
000000000011fc3c	str	x8, [x19]
000000000011fc40	ldr	x22, [x20], #0x8
000000000011fc44	cmp	x22, x20
000000000011fc48	b.eq	0x11fce4
000000000011fc4c	add	x21, x0, #0x38
000000000011fc50	ldr	x10, [x21]
000000000011fc54	cbz	x10, 0x11fcac
000000000011fc58	ldr	x9, [x22, #0x20]
000000000011fc5c	mov	x8, x21
000000000011fc60	ldr	x11, [x10, #0x20]
000000000011fc64	add	x12, x10, #0x8
000000000011fc68	cmp	x11, x9
000000000011fc6c	csel	x11, x12, x10, lo
000000000011fc70	csel	x8, x8, x10, lo
000000000011fc74	ldr	x10, [x11]
000000000011fc78	cbnz	x10, 0x11fc60
000000000011fc7c	cmp	x8, x21
000000000011fc80	b.eq	0x11fcac
000000000011fc84	ldr	x10, [x8, #0x20]
000000000011fc88	cmp	x10, x9
000000000011fc8c	b.hi	0x11fcac
000000000011fc90	ldr	w8, [x8, #0x28]
000000000011fc94	str	w8, [sp, #0xc]
000000000011fc98	tbnz	w8, #0x1f, 0x11fcac
000000000011fc9c	add	x1, sp, #0xc
000000000011fca0	add	x2, sp, #0xc
000000000011fca4	mov	x0, x19
000000000011fca8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000011fcac	ldr	x9, [x22, #0x8]
000000000011fcb0	cbz	x9, 0x11fcc4
000000000011fcb4	mov	x8, x9
000000000011fcb8	ldr	x9, [x9]
000000000011fcbc	cbnz	x9, 0x11fcb4
000000000011fcc0	b	0x11fcd8
000000000011fcc4	ldr	x8, [x22, #0x10]
000000000011fcc8	ldr	x9, [x8]
000000000011fccc	cmp	x9, x22
000000000011fcd0	mov	x22, x8
000000000011fcd4	b.ne	0x11fcc4
000000000011fcd8	mov	x22, x8
000000000011fcdc	cmp	x8, x20
000000000011fce0	b.ne	0x11fc50
000000000011fce4	ldp	x29, x30, [sp, #0x30]
000000000011fce8	ldp	x20, x19, [sp, #0x20]
000000000011fcec	ldp	x22, x21, [sp, #0x10]
000000000011fcf0	add	sp, sp, #0x40
000000000011fcf4	ret
000000000011fcf8	mov	x20, x0
000000000011fcfc	ldr	x1, [x19, #0x8]
000000000011fd00	mov	x0, x19
000000000011fd04	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000011fd08	mov	x0, x20
000000000011fd0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DerivedAtomBondTable::GraphToAbt_BondSet(CDObjectSet<CDBond> const&) const`

- **符号原名**：`__ZNK20DerivedAtomBondTable18GraphToAbt_BondSetERK11CDObjectSetI6CDBondE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
000000000011fd10	sub	sp, sp, #0x40
000000000011fd14	stp	x22, x21, [sp, #0x10]
000000000011fd18	stp	x20, x19, [sp, #0x20]
000000000011fd1c	stp	x29, x30, [sp, #0x30]
000000000011fd20	add	x29, sp, #0x30
000000000011fd24	mov	x20, x1
000000000011fd28	mov	x19, x8
000000000011fd2c	str	xzr, [x8, #0x10]
000000000011fd30	str	xzr, [x8, #0x8]!
000000000011fd34	str	x8, [x19]
000000000011fd38	ldr	x22, [x20], #0x8
000000000011fd3c	cmp	x22, x20
000000000011fd40	b.eq	0x11fddc
000000000011fd44	add	x21, x0, #0x68
000000000011fd48	ldr	x10, [x21]
000000000011fd4c	cbz	x10, 0x11fda4
000000000011fd50	ldr	x9, [x22, #0x20]
000000000011fd54	mov	x8, x21
000000000011fd58	ldr	x11, [x10, #0x20]
000000000011fd5c	add	x12, x10, #0x8
000000000011fd60	cmp	x11, x9
000000000011fd64	csel	x11, x12, x10, lo
000000000011fd68	csel	x8, x8, x10, lo
000000000011fd6c	ldr	x10, [x11]
000000000011fd70	cbnz	x10, 0x11fd58
000000000011fd74	cmp	x8, x21
000000000011fd78	b.eq	0x11fda4
000000000011fd7c	ldr	x10, [x8, #0x20]
000000000011fd80	cmp	x10, x9
000000000011fd84	b.hi	0x11fda4
000000000011fd88	ldr	w8, [x8, #0x28]
000000000011fd8c	str	w8, [sp, #0xc]
000000000011fd90	tbnz	w8, #0x1f, 0x11fda4
000000000011fd94	add	x1, sp, #0xc
000000000011fd98	add	x2, sp, #0xc
000000000011fd9c	mov	x0, x19
000000000011fda0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000011fda4	ldr	x9, [x22, #0x8]
000000000011fda8	cbz	x9, 0x11fdbc
000000000011fdac	mov	x8, x9
000000000011fdb0	ldr	x9, [x9]
000000000011fdb4	cbnz	x9, 0x11fdac
000000000011fdb8	b	0x11fdd0
000000000011fdbc	ldr	x8, [x22, #0x10]
000000000011fdc0	ldr	x9, [x8]
000000000011fdc4	cmp	x9, x22
000000000011fdc8	mov	x22, x8
000000000011fdcc	b.ne	0x11fdbc
000000000011fdd0	mov	x22, x8
000000000011fdd4	cmp	x8, x20
000000000011fdd8	b.ne	0x11fd48
000000000011fddc	ldp	x29, x30, [sp, #0x30]
000000000011fde0	ldp	x20, x19, [sp, #0x20]
000000000011fde4	ldp	x22, x21, [sp, #0x10]
000000000011fde8	add	sp, sp, #0x40
000000000011fdec	ret
000000000011fdf0	mov	x20, x0
000000000011fdf4	ldr	x1, [x19, #0x8]
000000000011fdf8	mov	x0, x19
000000000011fdfc	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000011fe00	mov	x0, x20
000000000011fe04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DerivedAtomBondTable::DerivedAtomBondTable(AtomBondTable const&)`

- **符号原名**：`__ZN20DerivedAtomBondTableC2ERK13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000011fb44	sub	sp, sp, #0x30
000000000011fb48	stp	x20, x19, [sp, #0x10]
000000000011fb4c	stp	x29, x30, [sp, #0x20]
000000000011fb50	add	x29, sp, #0x20
000000000011fb54	mov	x20, x1
000000000011fb58	mov	x19, x0
000000000011fb5c	stp	xzr, xzr, [x0, #0x8]
000000000011fb60	str	xzr, [x0]
000000000011fb64	ldr	x1, [x1]
000000000011fb68	ldr	x2, [x20, #0x8]
000000000011fb6c	sub	x8, x2, x1
000000000011fb70	asr	x8, x8, #4
000000000011fb74	mov	x9, #0x4ec5
000000000011fb78	movk	x9, #0xc4ec, lsl #16
000000000011fb7c	movk	x9, #0xec4e, lsl #32
000000000011fb80	movk	x9, #0x4ec4, lsl #48
000000000011fb84	mul	x3, x8, x9
000000000011fb88	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000011fb8c	mov	x0, x19
000000000011fb90	str	xzr, [x0, #0x18]!
000000000011fb94	stp	xzr, xzr, [x0, #0x8]
000000000011fb98	ldp	x1, x2, [x20, #0x18]
000000000011fb9c	sub	x8, x2, x1
000000000011fba0	asr	x8, x8, #1
000000000011fba4	mov	x9, #-0x5555555555555556
000000000011fba8	movk	x9, #0xaaab
000000000011fbac	mul	x3, x8, x9
000000000011fbb0	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000011fbb4	mov	x8, x19
000000000011fbb8	str	xzr, [x8, #0x38]!
000000000011fbbc	str	x8, [x19, #0x30]
000000000011fbc0	mov	x8, x19
000000000011fbc4	str	xzr, [x8, #0x50]!
000000000011fbc8	stp	xzr, x8, [x19, #0x40]
000000000011fbcc	mov	x8, x19
000000000011fbd0	str	xzr, [x8, #0x68]!
000000000011fbd4	stp	xzr, x8, [x19, #0x58]
000000000011fbd8	str	xzr, [x19, #0x88]
000000000011fbdc	mov	x8, x19
000000000011fbe0	str	xzr, [x8, #0x80]!
000000000011fbe4	stp	xzr, x8, [x19, #0x70]
000000000011fbe8	mov	x0, x19
000000000011fbec	ldp	x29, x30, [sp, #0x20]
000000000011fbf0	ldp	x20, x19, [sp, #0x10]
000000000011fbf4	add	sp, sp, #0x30
000000000011fbf8	ret
000000000011fbfc	mov	x20, x0
000000000011fc00	str	x19, [sp, #0x8]
000000000011fc04	add	x0, sp, #0x8
000000000011fc08	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000011fc0c	mov	x0, x20
000000000011fc10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::Add(CDAtom const*, int)`

- **符号原名**：`__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomE3AddES3_i`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000011f7c0	sub	sp, sp, #0x50
000000000011f7c4	stp	x22, x21, [sp, #0x20]
000000000011f7c8	stp	x20, x19, [sp, #0x30]
000000000011f7cc	stp	x29, x30, [sp, #0x40]
000000000011f7d0	add	x29, sp, #0x40
000000000011f7d4	mov	x19, x2
000000000011f7d8	mov	x20, x0
000000000011f7dc	str	x1, [sp, #0x8]
000000000011f7e0	str	w2, [sp, #0x4]
000000000011f7e4	add	x8, sp, #0x8
000000000011f7e8	str	x8, [sp, #0x18]
000000000011f7ec	adrp	x21, 1371 ; 0x67a000
000000000011f7f0	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000011f7f4	add	x1, sp, #0x8
000000000011f7f8	add	x3, sp, #0x18
000000000011f7fc	add	x4, sp, #0x10
000000000011f800	mov	x2, x21
000000000011f804	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000011f808	str	w19, [x0, #0x28]
000000000011f80c	ldr	x19, [sp, #0x8]
000000000011f810	add	x0, x20, #0x18
000000000011f814	add	x8, sp, #0x4
000000000011f818	str	x8, [sp, #0x18]
000000000011f81c	add	x1, sp, #0x4
000000000011f820	add	x3, sp, #0x18
000000000011f824	add	x4, sp, #0x10
000000000011f828	mov	x2, x21
000000000011f82c	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000011f830	str	x19, [x0, #0x28]
000000000011f834	ldp	x29, x30, [sp, #0x40]
000000000011f838	ldp	x20, x19, [sp, #0x30]
000000000011f83c	ldp	x22, x21, [sp, #0x20]
000000000011f840	add	sp, sp, #0x50
000000000011f844	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::Add(CDBond const*, int)`

- **符号原名**：`__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondE3AddES3_i`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000011f9fc	sub	sp, sp, #0x50
000000000011fa00	stp	x22, x21, [sp, #0x20]
000000000011fa04	stp	x20, x19, [sp, #0x30]
000000000011fa08	stp	x29, x30, [sp, #0x40]
000000000011fa0c	add	x29, sp, #0x40
000000000011fa10	mov	x19, x2
000000000011fa14	mov	x20, x0
000000000011fa18	str	x1, [sp, #0x8]
000000000011fa1c	str	w2, [sp, #0x4]
000000000011fa20	add	x8, sp, #0x8
000000000011fa24	str	x8, [sp, #0x18]
000000000011fa28	adrp	x21, 1371 ; 0x67a000
000000000011fa2c	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000011fa30	add	x1, sp, #0x8
000000000011fa34	add	x3, sp, #0x18
000000000011fa38	add	x4, sp, #0x10
000000000011fa3c	mov	x2, x21
000000000011fa40	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000011fa44	str	w19, [x0, #0x28]
000000000011fa48	ldr	x19, [sp, #0x8]
000000000011fa4c	add	x0, x20, #0x18
000000000011fa50	add	x8, sp, #0x4
000000000011fa54	str	x8, [sp, #0x18]
000000000011fa58	add	x1, sp, #0x4
000000000011fa5c	add	x3, sp, #0x18
000000000011fa60	add	x4, sp, #0x10
000000000011fa64	mov	x2, x21
000000000011fa68	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000011fa6c	str	x19, [x0, #0x28]
000000000011fa70	ldp	x29, x30, [sp, #0x40]
000000000011fa74	ldp	x20, x19, [sp, #0x30]
000000000011fa78	ldp	x22, x21, [sp, #0x20]
000000000011fa7c	add	sp, sp, #0x50
000000000011fa80	ret
```

### `DerivedAtomBondTable::~DerivedAtomBondTable()`

- **符号原名**：`__ZN20DerivedAtomBondTableD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000002af60	sub	sp, sp, #0x30
000000000002af64	stp	x20, x19, [sp, #0x10]
000000000002af68	stp	x29, x30, [sp, #0x20]
000000000002af6c	add	x29, sp, #0x20
000000000002af70	mov	x19, x0
000000000002af74	add	x20, x0, #0x60
000000000002af78	add	x0, x0, #0x78
000000000002af7c	ldr	x1, [x19, #0x80]
000000000002af80	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000002af84	ldr	x1, [x19, #0x68]
000000000002af88	mov	x0, x20
000000000002af8c	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000002af90	add	x20, x19, #0x30
000000000002af94	add	x0, x19, #0x48
000000000002af98	ldr	x1, [x19, #0x50]
000000000002af9c	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000002afa0	ldr	x1, [x19, #0x38]
000000000002afa4	mov	x0, x20
000000000002afa8	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000002afac	ldr	x0, [x19, #0x18]
000000000002afb0	cbz	x0, 0x2afbc
000000000002afb4	str	x0, [x19, #0x20]
000000000002afb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000002afbc	str	x19, [sp, #0x8]
000000000002afc0	add	x0, sp, #0x8
000000000002afc4	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000002afc8	mov	x0, x19
000000000002afcc	ldp	x29, x30, [sp, #0x20]
000000000002afd0	ldp	x20, x19, [sp, #0x10]
000000000002afd4	add	sp, sp, #0x30
000000000002afd8	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::Remove(int)`

- **符号原名**：`__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomE6RemoveEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000011fe4c	sub	sp, sp, #0x40
000000000011fe50	stp	x20, x19, [sp, #0x20]
000000000011fe54	stp	x29, x30, [sp, #0x30]
000000000011fe58	add	x29, sp, #0x30
000000000011fe5c	mov	x19, x0
000000000011fe60	str	w1, [sp, #0xc]
000000000011fe64	add	x20, x0, #0x18
000000000011fe68	add	x8, sp, #0xc
000000000011fe6c	str	x8, [sp, #0x18]
000000000011fe70	adrp	x2, 1371 ; 0x67a000
000000000011fe74	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000011fe78	add	x1, sp, #0xc
000000000011fe7c	add	x3, sp, #0x18
000000000011fe80	add	x4, sp, #0x10
000000000011fe84	mov	x0, x20
000000000011fe88	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000011fe8c	ldr	x8, [x0, #0x28]
000000000011fe90	str	x8, [sp, #0x18]
000000000011fe94	add	x1, sp, #0xc
000000000011fe98	mov	x0, x20
000000000011fe9c	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__erase_uniqueIiEEmRKT_
000000000011fea0	add	x1, sp, #0x18
000000000011fea4	mov	x0, x19
000000000011fea8	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE14__erase_uniqueIS4_EEmRKT_
000000000011feac	ldp	x29, x30, [sp, #0x30]
000000000011feb0	ldp	x20, x19, [sp, #0x20]
000000000011feb4	add	sp, sp, #0x40
000000000011feb8	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::Remove(int)`

- **符号原名**：`__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondE6RemoveEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000011ff00	sub	sp, sp, #0x40
000000000011ff04	stp	x20, x19, [sp, #0x20]
000000000011ff08	stp	x29, x30, [sp, #0x30]
000000000011ff0c	add	x29, sp, #0x30
000000000011ff10	mov	x19, x0
000000000011ff14	str	w1, [sp, #0xc]
000000000011ff18	add	x20, x0, #0x18
000000000011ff1c	add	x8, sp, #0xc
000000000011ff20	str	x8, [sp, #0x18]
000000000011ff24	adrp	x2, 1371 ; 0x67a000
000000000011ff28	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000011ff2c	add	x1, sp, #0xc
000000000011ff30	add	x3, sp, #0x18
000000000011ff34	add	x4, sp, #0x10
000000000011ff38	mov	x0, x20
000000000011ff3c	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000011ff40	ldr	x8, [x0, #0x28]
000000000011ff44	str	x8, [sp, #0x18]
000000000011ff48	add	x1, sp, #0xc
000000000011ff4c	mov	x0, x20
000000000011ff50	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__erase_uniqueIiEEmRKT_
000000000011ff54	add	x1, sp, #0x18
000000000011ff58	mov	x0, x19
000000000011ff5c	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE14__erase_uniqueIS4_EEmRKT_
000000000011ff60	ldp	x29, x30, [sp, #0x30]
000000000011ff64	ldp	x20, x19, [sp, #0x20]
000000000011ff68	add	sp, sp, #0x40
000000000011ff6c	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::Remove(CDAtom const*)`

- **符号原名**：`__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomE6RemoveES3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000120150	sub	sp, sp, #0x40
0000000000120154	stp	x20, x19, [sp, #0x20]
0000000000120158	stp	x29, x30, [sp, #0x30]
000000000012015c	add	x29, sp, #0x30
0000000000120160	mov	x19, x0
0000000000120164	str	x1, [sp, #0x8]
0000000000120168	add	x8, sp, #0x8
000000000012016c	str	x8, [sp, #0x18]
0000000000120170	adrp	x2, 1370 ; 0x67a000
0000000000120174	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000120178	add	x1, sp, #0x8
000000000012017c	add	x3, sp, #0x18
0000000000120180	add	x4, sp, #0x10
0000000000120184	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000120188	ldr	w8, [x0, #0x28]
000000000012018c	str	w8, [sp, #0x18]
0000000000120190	add	x1, sp, #0x8
0000000000120194	mov	x0, x19
0000000000120198	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE14__erase_uniqueIS4_EEmRKT_
000000000012019c	add	x0, x19, #0x18
00000000001201a0	add	x1, sp, #0x18
00000000001201a4	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__erase_uniqueIiEEmRKT_
00000000001201a8	ldp	x29, x30, [sp, #0x30]
00000000001201ac	ldp	x20, x19, [sp, #0x20]
00000000001201b0	add	sp, sp, #0x40
00000000001201b4	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::Remove(CDBond const*)`

- **符号原名**：`__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondE6RemoveES3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000012020c	sub	sp, sp, #0x40
0000000000120210	stp	x20, x19, [sp, #0x20]
0000000000120214	stp	x29, x30, [sp, #0x30]
0000000000120218	add	x29, sp, #0x30
000000000012021c	mov	x19, x0
0000000000120220	str	x1, [sp, #0x8]
0000000000120224	add	x8, sp, #0x8
0000000000120228	str	x8, [sp, #0x18]
000000000012022c	adrp	x2, 1370 ; 0x67a000
0000000000120230	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000120234	add	x1, sp, #0x8
0000000000120238	add	x3, sp, #0x18
000000000012023c	add	x4, sp, #0x10
0000000000120240	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000120244	ldr	w8, [x0, #0x28]
0000000000120248	str	w8, [sp, #0x18]
000000000012024c	add	x1, sp, #0x8
0000000000120250	mov	x0, x19
0000000000120254	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE14__erase_uniqueIS4_EEmRKT_
0000000000120258	add	x0, x19, #0x18
000000000012025c	add	x1, sp, #0x18
0000000000120260	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__erase_uniqueIiEEmRKT_
0000000000120264	ldp	x29, x30, [sp, #0x30]
0000000000120268	ldp	x20, x19, [sp, #0x20]
000000000012026c	add	sp, sp, #0x40
0000000000120270	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::operator[](CDAtom const*) const`

- **符号原名**：`__ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomEixES3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000011fa84	ldr	x9, [x0, #0x8]!
000000000011fa88	cbz	x9, 0x11fac0
000000000011fa8c	mov	x8, x0
000000000011fa90	ldr	x10, [x9, #0x20]
000000000011fa94	add	x11, x9, #0x8
000000000011fa98	cmp	x10, x1
000000000011fa9c	csel	x10, x11, x9, lo
000000000011faa0	csel	x8, x8, x9, lo
000000000011faa4	ldr	x9, [x10]
000000000011faa8	cbnz	x9, 0x11fa90
000000000011faac	cmp	x8, x0
000000000011fab0	b.eq	0x11fac0
000000000011fab4	ldr	x9, [x8, #0x20]
000000000011fab8	cmp	x9, x1
000000000011fabc	b.ls	0x11fac8
000000000011fac0	mov	w0, #-0x1
000000000011fac4	ret
000000000011fac8	ldr	w0, [x8, #0x28]
000000000011facc	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::operator[](int) const`

- **符号原名**：`__ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomEixEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001201c0	ldr	x9, [x0, #0x20]!
00000000001201c4	cbz	x9, 0x1201fc
00000000001201c8	mov	x8, x0
00000000001201cc	ldr	w10, [x9, #0x20]
00000000001201d0	add	x11, x9, #0x8
00000000001201d4	cmp	w10, w1
00000000001201d8	csel	x10, x11, x9, lt
00000000001201dc	csel	x8, x8, x9, lt
00000000001201e0	ldr	x9, [x10]
00000000001201e4	cbnz	x9, 0x1201cc
00000000001201e8	cmp	x8, x0
00000000001201ec	b.eq	0x1201fc
00000000001201f0	ldr	w9, [x8, #0x20]
00000000001201f4	cmp	w9, w1
00000000001201f8	b.le	0x120204
00000000001201fc	mov	x0, #0x0
0000000000120200	ret
0000000000120204	ldr	x0, [x8, #0x28]
0000000000120208	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::operator[](int) const`

- **符号原名**：`__ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondEixEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000012027c	ldr	x9, [x0, #0x20]!
0000000000120280	cbz	x9, 0x1202b8
0000000000120284	mov	x8, x0
0000000000120288	ldr	w10, [x9, #0x20]
000000000012028c	add	x11, x9, #0x8
0000000000120290	cmp	w10, w1
0000000000120294	csel	x10, x11, x9, lt
0000000000120298	csel	x8, x8, x9, lt
000000000012029c	ldr	x9, [x10]
00000000001202a0	cbnz	x9, 0x120288
00000000001202a4	cmp	x8, x0
00000000001202a8	b.eq	0x1202b8
00000000001202ac	ldr	w9, [x8, #0x20]
00000000001202b0	cmp	w9, w1
00000000001202b4	b.le	0x1202c0
00000000001202b8	mov	x0, #0x0
00000000001202bc	ret
00000000001202c0	ldr	x0, [x8, #0x28]
00000000001202c4	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::operator[](CDBond const*) const`

- **符号原名**：`__ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondEixES3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001202c8	ldr	x9, [x0, #0x8]!
00000000001202cc	cbz	x9, 0x120304
00000000001202d0	mov	x8, x0
00000000001202d4	ldr	x10, [x9, #0x20]
00000000001202d8	add	x11, x9, #0x8
00000000001202dc	cmp	x10, x1
00000000001202e0	csel	x10, x11, x9, lo
00000000001202e4	csel	x8, x8, x9, lo
00000000001202e8	ldr	x9, [x10]
00000000001202ec	cbnz	x9, 0x1202d4
00000000001202f0	cmp	x8, x0
00000000001202f4	b.eq	0x120304
00000000001202f8	ldr	x9, [x8, #0x20]
00000000001202fc	cmp	x9, x1
0000000000120300	b.ls	0x12030c
0000000000120304	mov	w0, #-0x1
0000000000120308	ret
000000000012030c	ldr	w0, [x8, #0x28]
0000000000120310	ret
```

### `DerivedAtomBondTable::RemoveAtomsByIndexes(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN20DerivedAtomBondTable20RemoveAtomsByIndexesERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000011fe08	stp	x22, x21, [sp, #-0x30]!
000000000011fe0c	stp	x20, x19, [sp, #0x10]
000000000011fe10	stp	x29, x30, [sp, #0x20]
000000000011fe14	add	x29, sp, #0x20
000000000011fe18	ldp	x20, x21, [x1]
000000000011fe1c	cmp	x20, x21
000000000011fe20	b.eq	0x11fe3c
000000000011fe24	add	x19, x0, #0x30
000000000011fe28	ldr	w1, [x20], #0x4
000000000011fe2c	mov	x0, x19
000000000011fe30	bl	0x573ed4 ; symbol stub for: __ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomE6RemoveEi
000000000011fe34	cmp	x20, x21
000000000011fe38	b.ne	0x11fe28
000000000011fe3c	ldp	x29, x30, [sp, #0x20]
000000000011fe40	ldp	x20, x19, [sp, #0x10]
000000000011fe44	ldp	x22, x21, [sp], #0x30
000000000011fe48	ret
```

### `DerivedAtomBondTable::RemoveBondsByIndexes(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN20DerivedAtomBondTable20RemoveBondsByIndexesERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000011febc	stp	x22, x21, [sp, #-0x30]!
000000000011fec0	stp	x20, x19, [sp, #0x10]
000000000011fec4	stp	x29, x30, [sp, #0x20]
000000000011fec8	add	x29, sp, #0x20
000000000011fecc	ldp	x20, x21, [x1]
000000000011fed0	cmp	x20, x21
000000000011fed4	b.eq	0x11fef0
000000000011fed8	add	x19, x0, #0x60
000000000011fedc	ldr	w1, [x20], #0x4
000000000011fee0	mov	x0, x19
000000000011fee4	bl	0x573eec ; symbol stub for: __ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondE6RemoveEi
000000000011fee8	cmp	x20, x21
000000000011feec	b.ne	0x11fedc
000000000011fef0	ldp	x29, x30, [sp, #0x20]
000000000011fef4	ldp	x20, x19, [sp, #0x10]
000000000011fef8	ldp	x22, x21, [sp], #0x30
000000000011fefc	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDBond const*>::~GraphObjectTwoWayMap()`

- **符号原名**：`__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondED1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000011fad0	stp	x20, x19, [sp, #-0x20]!
000000000011fad4	stp	x29, x30, [sp, #0x10]
000000000011fad8	add	x29, sp, #0x10
000000000011fadc	mov	x19, x0
000000000011fae0	add	x0, x0, #0x18
000000000011fae4	ldr	x1, [x19, #0x20]
000000000011fae8	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000011faec	ldr	x1, [x19, #0x8]
000000000011faf0	mov	x0, x19
000000000011faf4	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000011faf8	mov	x0, x19
000000000011fafc	ldp	x29, x30, [sp, #0x10]
000000000011fb00	ldp	x20, x19, [sp], #0x20
000000000011fb04	ret
```

### `DerivedAtomBondTable::GraphObjectTwoWayMap<CDAtom const*>::~GraphObjectTwoWayMap()`

- **符号原名**：`__ZN20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomED1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000011fb08	stp	x20, x19, [sp, #-0x20]!
000000000011fb0c	stp	x29, x30, [sp, #0x10]
000000000011fb10	add	x29, sp, #0x10
000000000011fb14	mov	x19, x0
000000000011fb18	add	x0, x0, #0x18
000000000011fb1c	ldr	x1, [x19, #0x20]
000000000011fb20	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000011fb24	ldr	x1, [x19, #0x8]
000000000011fb28	mov	x0, x19
000000000011fb2c	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000011fb30	mov	x0, x19
000000000011fb34	ldp	x29, x30, [sp, #0x10]
000000000011fb38	ldp	x20, x19, [sp], #0x20
000000000011fb3c	ret
```


# 类反汇编规范：`DeleteAndRestoreBridgedBonds`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DeleteAndRestoreBridgedBonds::DeleteAndRestoreBridgedBonds(CDObjectSet<CDBond> const&)` | 357 | Complex |
| `DeleteAndRestoreBridgedBonds::DeleteAndRestoreBridgedBonds(CDObjectSet<CDBond> const&)` | 1 | Trivial/Inline |
| `DeleteAndRestoreBridgedBonds::~DeleteAndRestoreBridgedBonds()` | 26 | Medium |
| `DeleteAndRestoreBridgedBonds::Release()` | 11 | Medium |
| `DeleteAndRestoreBridgedBonds::~DeleteAndRestoreBridgedBonds()` | 1 | Trivial/Inline |
| `DeleteAndRestoreBridgedBonds::RestoreBridges()` | 432 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DeleteAndRestoreBridgedBonds::RestoreBridges()`

- **符号原名**：`__ZN28DeleteAndRestoreBridgedBonds14RestoreBridgesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：432 行

```asm
000000000045cf48	sub	sp, sp, #0xe0
000000000045cf4c	stp	x28, x27, [sp, #0x80]
000000000045cf50	stp	x26, x25, [sp, #0x90]
000000000045cf54	stp	x24, x23, [sp, #0xa0]
000000000045cf58	stp	x22, x21, [sp, #0xb0]
000000000045cf5c	stp	x20, x19, [sp, #0xc0]
000000000045cf60	stp	x29, x30, [sp, #0xd0]
000000000045cf64	add	x29, sp, #0xd0
000000000045cf68	mov	x20, x0
000000000045cf6c	ldr	x21, [x20], #0x8
000000000045cf70	cmp	x21, x20
000000000045cf74	b.eq	0x45d55c
000000000045cf78	add	x8, sp, #0x58
000000000045cf7c	add	x9, x8, #0x10
000000000045cf80	add	x22, x0, #0x18
000000000045cf84	add	x19, x0, #0x20
000000000045cf88	add	x8, x0, #0x30
000000000045cf8c	str	x8, [sp, #0x18]
000000000045cf90	add	x8, x0, #0x48
000000000045cf94	stp	x9, x8, [sp, #0x8]
000000000045cf98	adrp	x23, 542 ; 0x67a000
000000000045cf9c	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000045cfa0	str	x22, [sp, #0x20]
000000000045cfa4	ldr	x0, [x21, #0x20]
000000000045cfa8	stur	x0, [x29, #-0x60]
000000000045cfac	ldp	x25, x24, [x0, #0xf0]
000000000045cfb0	mov	w1, #0x0
000000000045cfb4	bl	__ZN8CDObject10SetDeletedEb
000000000045cfb8	ldur	x1, [x29, #-0x60]
000000000045cfbc	ldr	x0, [x1, #0x70]
000000000045cfc0	bl	__ZN4Page12InsertObjectEP6CDBond
000000000045cfc4	mov	x0, x25
000000000045cfc8	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045cfcc	stp	xzr, xzr, [sp, #0x60]
000000000045cfd0	str	xzr, [sp, #0x58]
000000000045cfd4	ldp	x1, x2, [x0]
000000000045cfd8	sub	x8, x2, x1
000000000045cfdc	asr	x3, x8, #3
000000000045cfe0	add	x0, sp, #0x58
000000000045cfe4	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000045cfe8	ldp	x8, x9, [sp, #0x60]
000000000045cfec	cmp	x8, x9
000000000045cff0	b.eq	0x45d004
000000000045cff4	ldur	x9, [x29, #-0x60]
000000000045cff8	str	x9, [x8], #0x8
000000000045cffc	str	x8, [sp, #0x60]
000000000045d000	b	0x45d094
000000000045d004	ldr	x9, [sp, #0x58]
000000000045d008	sub	x8, x8, x9
000000000045d00c	asr	x26, x8, #3
000000000045d010	add	x9, x26, #0x1
000000000045d014	lsr	x10, x9, #61
000000000045d018	cbnz	x10, 0x45d57c
000000000045d01c	asr	x10, x8, #2
000000000045d020	cmp	x10, x9
000000000045d024	csel	x9, x10, x9, hi
000000000045d028	mov	x10, #0x7ffffffffffffff8
000000000045d02c	cmp	x8, x10
000000000045d030	mov	x8, #0x1fffffffffffffff
000000000045d034	csel	x1, x9, x8, lo
000000000045d038	cbz	x1, 0x45d048
000000000045d03c	ldr	x0, [sp, #0x8]
000000000045d040	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000045d044	b	0x45d04c
000000000045d048	mov	x0, #0x0
000000000045d04c	add	x9, x0, x26, lsl #3
000000000045d050	ldur	x8, [x29, #-0x60]
000000000045d054	mov	x10, x9
000000000045d058	str	x8, [x10], #0x8
000000000045d05c	ldp	x11, x8, [sp, #0x58]
000000000045d060	cmp	x8, x11
000000000045d064	b.eq	0x45d07c
000000000045d068	ldr	x12, [x8, #-0x8]!
000000000045d06c	str	x12, [x9, #-0x8]!
000000000045d070	cmp	x8, x11
000000000045d074	b.ne	0x45d068
000000000045d078	ldr	x8, [sp, #0x58]
000000000045d07c	add	x11, x0, x1, lsl #3
000000000045d080	stp	x9, x10, [sp, #0x58]
000000000045d084	str	x11, [sp, #0x68]
000000000045d088	cbz	x8, 0x45d094
000000000045d08c	mov	x0, x8
000000000045d090	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045d094	add	x1, sp, #0x58
000000000045d098	mov	x0, x25
000000000045d09c	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
000000000045d0a0	mov	x0, x24
000000000045d0a4	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045d0a8	stp	xzr, xzr, [sp, #0x48]
000000000045d0ac	str	xzr, [sp, #0x40]
000000000045d0b0	ldp	x1, x2, [x0]
000000000045d0b4	sub	x8, x2, x1
000000000045d0b8	asr	x3, x8, #3
000000000045d0bc	add	x0, sp, #0x40
000000000045d0c0	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000045d0c4	ldr	x1, [sp, #0x40]
000000000045d0c8	add	x0, sp, #0x40
000000000045d0cc	sub	x2, x29, #0x60
000000000045d0d0	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EERS7_
000000000045d0d4	add	x1, sp, #0x40
000000000045d0d8	mov	x0, x24
000000000045d0dc	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
000000000045d0e0	ldur	x0, [x29, #-0x60]
000000000045d0e4	ldr	x1, [x25, #0x30]
000000000045d0e8	ldr	x8, [x0]
000000000045d0ec	ldr	x8, [x8, #0x1a0]
000000000045d0f0	blr	x8
000000000045d0f4	ldr	x10, [x19]
000000000045d0f8	cbz	x10, 0x45d134
000000000045d0fc	ldur	x8, [x29, #-0x60]
000000000045d100	mov	x9, x19
000000000045d104	ldr	x11, [x10, #0x20]
000000000045d108	add	x12, x10, #0x8
000000000045d10c	cmp	x11, x8
000000000045d110	csel	x11, x12, x10, lo
000000000045d114	csel	x9, x9, x10, lo
000000000045d118	ldr	x10, [x11]
000000000045d11c	cbnz	x10, 0x45d104
000000000045d120	cmp	x9, x19
000000000045d124	b.eq	0x45d134
000000000045d128	ldr	x9, [x9, #0x20]
000000000045d12c	cmp	x8, x9
000000000045d130	b.hs	0x45d250
000000000045d134	mov	x26, #0x0
000000000045d138	mov	x27, #0x0
000000000045d13c	ldur	x0, [x29, #-0x60]
000000000045d140	mov	x1, x25
000000000045d144	mov	x2, x26
000000000045d148	bl	__ZN6CDBond20FixConnectionsToAtomEP6CDAtomPS_
000000000045d14c	ldur	x0, [x29, #-0x60]
000000000045d150	mov	x1, x24
000000000045d154	mov	x2, x27
000000000045d158	bl	__ZN6CDBond20FixConnectionsToAtomEP6CDAtomPS_
000000000045d15c	ldr	x10, [x19]
000000000045d160	cbz	x10, 0x45d388
000000000045d164	ldur	x8, [x29, #-0x60]
000000000045d168	mov	x9, x19
000000000045d16c	ldr	x11, [x10, #0x20]
000000000045d170	add	x12, x10, #0x8
000000000045d174	cmp	x11, x8
000000000045d178	csel	x11, x12, x10, lo
000000000045d17c	csel	x9, x9, x10, lo
000000000045d180	ldr	x10, [x11]
000000000045d184	cbnz	x10, 0x45d16c
000000000045d188	cmp	x9, x19
000000000045d18c	b.eq	0x45d388
000000000045d190	ldr	x9, [x9, #0x20]
000000000045d194	cmp	x8, x9
000000000045d198	b.lo	0x45d388
000000000045d19c	mov	x22, x20
000000000045d1a0	mov	x28, x19
000000000045d1a4	sub	x26, x29, #0x60
000000000045d1a8	str	x26, [sp, #0x28]
000000000045d1ac	sub	x1, x29, #0x60
000000000045d1b0	add	x3, sp, #0x28
000000000045d1b4	sub	x4, x29, #0x58
000000000045d1b8	ldr	x20, [sp, #0x20]
000000000045d1bc	mov	x0, x20
000000000045d1c0	mov	x19, x23
000000000045d1c4	mov	x2, x23
000000000045d1c8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_6vectorIP6CDAtomNS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000045d1cc	ldr	x8, [x0, #0x30]
000000000045d1d0	ldur	x27, [x8, #-0x8]
000000000045d1d4	str	x26, [sp, #0x28]
000000000045d1d8	sub	x1, x29, #0x60
000000000045d1dc	add	x3, sp, #0x28
000000000045d1e0	sub	x4, x29, #0x58
000000000045d1e4	mov	x0, x20
000000000045d1e8	mov	x2, x19
000000000045d1ec	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_6vectorIP6CDAtomNS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000045d1f0	ldr	x8, [x0, #0x28]
000000000045d1f4	ldr	x26, [x8]
000000000045d1f8	mov	x19, x28
000000000045d1fc	mov	x20, x22
000000000045d200	cbz	x27, 0x45d318
000000000045d204	mov	x0, x27
000000000045d208	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045d20c	stp	xzr, xzr, [sp, #0x30]
000000000045d210	str	xzr, [sp, #0x28]
000000000045d214	ldp	x1, x2, [x0]
000000000045d218	sub	x8, x2, x1
000000000045d21c	asr	x3, x8, #3
000000000045d220	add	x0, sp, #0x28
000000000045d224	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000045d228	ldr	x28, [sp, #0x28]
000000000045d22c	ldr	x8, [sp, #0x30]
000000000045d230	cmp	x28, x8
000000000045d234	b.eq	0x45d2f8
000000000045d238	ldr	x0, [x28]
000000000045d23c	mov	w1, #0x0
000000000045d240	mov	w2, #0x1
000000000045d244	bl	__Z9DoDelBondP6CDBondb16DeleteBondOption
000000000045d248	add	x28, x28, #0x8
000000000045d24c	b	0x45d22c
000000000045d250	sub	x8, x29, #0x60
000000000045d254	str	x8, [sp, #0x28]
000000000045d258	sub	x1, x29, #0x60
000000000045d25c	add	x3, sp, #0x28
000000000045d260	sub	x4, x29, #0x58
000000000045d264	ldr	x0, [sp, #0x20]
000000000045d268	mov	x2, x23
000000000045d26c	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_6vectorIP6CDAtomNS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000045d270	ldr	x8, [x0, #0x30]
000000000045d274	ldur	x8, [x8, #-0x8]
000000000045d278	cbz	x8, 0x45d49c
000000000045d27c	sub	x8, x29, #0x60
000000000045d280	str	x8, [sp, #0x28]
000000000045d284	sub	x1, x29, #0x60
000000000045d288	add	x3, sp, #0x28
000000000045d28c	sub	x4, x29, #0x58
000000000045d290	ldr	x0, [sp, #0x20]
000000000045d294	mov	x2, x23
000000000045d298	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_6vectorIP6CDAtomNS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000045d29c	ldr	x8, [x0, #0x30]
000000000045d2a0	ldur	x1, [x8, #-0x8]
000000000045d2a4	mov	x0, x25
000000000045d2a8	mov	w2, #-0x1
000000000045d2ac	mov	w3, #-0x1
000000000045d2b0	bl	__Z11BondBetweenPK6CDAtomS1_aa
000000000045d2b4	mov	x26, x0
000000000045d2b8	sub	x8, x29, #0x60
000000000045d2bc	str	x8, [sp, #0x28]
000000000045d2c0	sub	x1, x29, #0x60
000000000045d2c4	add	x3, sp, #0x28
000000000045d2c8	sub	x4, x29, #0x58
000000000045d2cc	ldr	x0, [sp, #0x20]
000000000045d2d0	mov	x2, x23
000000000045d2d4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_6vectorIP6CDAtomNS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000045d2d8	ldr	x8, [x0, #0x30]
000000000045d2dc	ldur	x1, [x8, #-0x8]
000000000045d2e0	mov	x0, x24
000000000045d2e4	mov	w2, #-0x1
000000000045d2e8	mov	w3, #-0x1
000000000045d2ec	bl	__Z11BondBetweenPK6CDAtomS1_aa
000000000045d2f0	mov	x27, x0
000000000045d2f4	b	0x45d4a4
000000000045d2f8	ldr	x8, [x27]
000000000045d2fc	ldr	x8, [x8, #0x270]
000000000045d300	mov	x0, x27
000000000045d304	blr	x8
000000000045d308	ldr	x0, [sp, #0x28]
000000000045d30c	cbz	x0, 0x45d318
000000000045d310	str	x0, [sp, #0x30]
000000000045d314	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045d318	cbz	x26, 0x45d388
000000000045d31c	mov	x0, x26
000000000045d320	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045d324	stp	xzr, xzr, [sp, #0x30]
000000000045d328	str	xzr, [sp, #0x28]
000000000045d32c	ldp	x1, x2, [x0]
; ... (truncated 182 instructions)
```

### `DeleteAndRestoreBridgedBonds::DeleteAndRestoreBridgedBonds(CDObjectSet<CDBond> const&)`

- **符号原名**：`__ZN28DeleteAndRestoreBridgedBondsC2ERK11CDObjectSetI6CDBondE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：357 行

```asm
000000000045c8c4	sub	sp, sp, #0xb0
000000000045c8c8	stp	x28, x27, [sp, #0x50]
000000000045c8cc	stp	x26, x25, [sp, #0x60]
000000000045c8d0	stp	x24, x23, [sp, #0x70]
000000000045c8d4	stp	x22, x21, [sp, #0x80]
000000000045c8d8	stp	x20, x19, [sp, #0x90]
000000000045c8dc	stp	x29, x30, [sp, #0xa0]
000000000045c8e0	add	x29, sp, #0xa0
000000000045c8e4	mov	x27, x1
000000000045c8e8	mov	x19, x0
000000000045c8ec	str	xzr, [x0, #0x10]
000000000045c8f0	mov	x8, x0
000000000045c8f4	str	xzr, [x8, #0x8]!
000000000045c8f8	str	x8, [x0]
000000000045c8fc	mov	x8, x0
000000000045c900	str	xzr, [x8, #0x20]!
000000000045c904	mov	x9, x0
000000000045c908	str	x8, [x9, #0x18]!
000000000045c90c	str	x9, [sp, #0x18]
000000000045c910	mov	x8, x0
000000000045c914	str	xzr, [x8, #0x38]!
000000000045c918	mov	x21, x0
000000000045c91c	str	x8, [x21, #0x30]!
000000000045c920	str	xzr, [x0, #0x28]
000000000045c924	str	xzr, [x0, #0x40]
000000000045c928	mov	x8, x0
000000000045c92c	str	xzr, [x8, #0x50]!
000000000045c930	mov	x22, x0
000000000045c934	str	x8, [x22, #0x48]!
000000000045c938	str	xzr, [x0, #0x58]
000000000045c93c	mov	w8, #0x1
000000000045c940	strb	w8, [x0, #0x60]
000000000045c944	cmp	x0, x1
000000000045c948	b.eq	0x45c95c
000000000045c94c	mov	x2, x27
000000000045c950	ldr	x1, [x2], #0x8
000000000045c954	mov	x0, x19
000000000045c958	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000045c95c	str	x19, [sp, #0x8]
000000000045c960	mov	x23, x27
000000000045c964	ldr	x20, [x23], #0x8
000000000045c968	cmp	x20, x23
000000000045c96c	b.eq	0x45cd98
000000000045c970	adrp	x24, 542 ; 0x67a000
000000000045c974	ldr	x24, [x24, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000045c978	mov	x25, x20
000000000045c97c	ldr	x8, [x25, #0x20]!
000000000045c980	ldr	x9, [x8, #0x18]
000000000045c984	cbz	x9, 0x45c990
000000000045c988	mov	w19, #0x1
000000000045c98c	b	0x45c99c
000000000045c990	ldrb	w8, [x8, #0x20]
000000000045c994	cmp	w8, #0x0
000000000045c998	cset	w19, ne
000000000045c99c	str	x25, [sp, #0x20]
000000000045c9a0	add	x3, sp, #0x20
000000000045c9a4	add	x4, sp, #0x48
000000000045c9a8	mov	x0, x21
000000000045c9ac	mov	x1, x25
000000000045c9b0	mov	x2, x24
000000000045c9b4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondbEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000045c9b8	strb	w19, [x0, #0x28]
000000000045c9bc	ldr	x8, [x25]
000000000045c9c0	ldr	x9, [x8, #0x70]
000000000045c9c4	ldr	x19, [x9, #0x8]
000000000045c9c8	add	x0, x19, #0x200
000000000045c9cc	str	x8, [sp, #0x20]
000000000045c9d0	add	x1, sp, #0x20
000000000045c9d4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000045c9d8	mov	x26, x0
000000000045c9dc	str	x25, [sp, #0x20]
000000000045c9e0	add	x3, sp, #0x20
000000000045c9e4	add	x4, sp, #0x48
000000000045c9e8	mov	x0, x22
000000000045c9ec	mov	x1, x25
000000000045c9f0	mov	x2, x24
000000000045c9f4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondbEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000045c9f8	add	x8, x19, #0x208
000000000045c9fc	cmp	x8, x26
000000000045ca00	cset	w8, ne
000000000045ca04	strb	w8, [x0, #0x28]
000000000045ca08	ldr	x9, [x20, #0x8]
000000000045ca0c	cbz	x9, 0x45ca20
000000000045ca10	mov	x8, x9
000000000045ca14	ldr	x9, [x9]
000000000045ca18	cbnz	x9, 0x45ca10
000000000045ca1c	b	0x45ca34
000000000045ca20	ldr	x8, [x20, #0x10]
000000000045ca24	ldr	x9, [x8]
000000000045ca28	cmp	x9, x20
000000000045ca2c	mov	x20, x8
000000000045ca30	b.ne	0x45ca20
000000000045ca34	mov	x20, x8
000000000045ca38	cmp	x8, x23
000000000045ca3c	b.ne	0x45c978
000000000045ca40	ldr	x24, [x27]
000000000045ca44	cmp	x24, x23
000000000045ca48	b.eq	0x45cd98
000000000045ca4c	add	x8, sp, #0x20
000000000045ca50	add	x8, x8, #0x10
000000000045ca54	str	x8, [sp, #0x10]
000000000045ca58	ldr	x0, [x24, #0x20]
000000000045ca5c	str	x0, [sp, #0x38]
000000000045ca60	mov	w1, #0x1
000000000045ca64	bl	__ZN8CDObject10SetDeletedEb
000000000045ca68	ldr	x1, [sp, #0x38]
000000000045ca6c	ldr	x0, [x1, #0x70]
000000000045ca70	bl	__ZN4Page12RemoveObjectEP8CDObject
000000000045ca74	ldr	x8, [sp, #0x38]
000000000045ca78	ldp	x25, x27, [x8, #0xf0]
000000000045ca7c	mov	x0, x25
000000000045ca80	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000045ca84	cbz	x0, 0x45ca98
000000000045ca88	ldr	x8, [sp, #0x38]
000000000045ca8c	ldr	w20, [x8, #0x118]
000000000045ca90	mov	x26, x25
000000000045ca94	b	0x45caf8
000000000045ca98	mov	x0, x25
000000000045ca9c	bl	__ZNK6CDAtom9IsResidueEv
000000000045caa0	cbz	w0, 0x45cae8
000000000045caa4	ldr	x1, [sp, #0x38]
000000000045caa8	mov	x0, x25
000000000045caac	mov	x2, #0x0
000000000045cab0	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000045cab4	mov	x26, x0
000000000045cab8	cbz	x0, 0x45caf4
000000000045cabc	ldr	w20, [x26, #0x13c]
000000000045cac0	mov	x0, x26
000000000045cac4	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045cac8	ldr	x8, [x0]
000000000045cacc	ldr	x8, [x8]
000000000045cad0	ldp	x9, x8, [x8, #0xf0]
000000000045cad4	cmp	x8, x26
000000000045cad8	csel	x10, x9, xzr, eq
000000000045cadc	cmp	x9, x26
000000000045cae0	csel	x26, x8, x10, eq
000000000045cae4	b	0x45caf8
000000000045cae8	mov	w20, #0x0
000000000045caec	mov	x26, #0x0
000000000045caf0	b	0x45caf8
000000000045caf4	mov	w20, #0x0
000000000045caf8	mov	x0, x27
000000000045cafc	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000045cb00	cbz	x0, 0x45cb14
000000000045cb04	ldr	x8, [sp, #0x38]
000000000045cb08	ldr	w19, [x8, #0x11c]
000000000045cb0c	mov	x28, x27
000000000045cb10	b	0x45cb74
000000000045cb14	mov	x0, x27
000000000045cb18	bl	__ZNK6CDAtom9IsResidueEv
000000000045cb1c	cbz	w0, 0x45cb64
000000000045cb20	ldr	x1, [sp, #0x38]
000000000045cb24	mov	x0, x27
000000000045cb28	mov	x2, #0x0
000000000045cb2c	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000045cb30	mov	x28, x0
000000000045cb34	cbz	x0, 0x45cb70
000000000045cb38	ldr	w19, [x28, #0x13c]
000000000045cb3c	mov	x0, x28
000000000045cb40	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045cb44	ldr	x8, [x0]
000000000045cb48	ldr	x8, [x8]
000000000045cb4c	ldp	x9, x8, [x8, #0xf0]
000000000045cb50	cmp	x8, x28
000000000045cb54	csel	x10, x9, xzr, eq
000000000045cb58	cmp	x9, x28
000000000045cb5c	csel	x28, x8, x10, eq
000000000045cb60	b	0x45cb74
000000000045cb64	mov	w19, #0x0
000000000045cb68	mov	x28, #0x0
000000000045cb6c	b	0x45cb74
000000000045cb70	mov	w19, #0x0
000000000045cb74	ldr	x0, [sp, #0x38]
000000000045cb78	mov	x1, x25
000000000045cb7c	bl	__ZN12_GLOBAL__N_121TemporaryBondDeletionEP6CDBondP6CDAtom
000000000045cb80	ldr	x0, [sp, #0x38]
000000000045cb84	mov	x1, x27
000000000045cb88	bl	__ZN12_GLOBAL__N_121TemporaryBondDeletionEP6CDBondP6CDAtom
000000000045cb8c	stp	xzr, xzr, [sp, #0x20]
000000000045cb90	sxtw	x2, w19
000000000045cb94	str	xzr, [sp, #0x30]
000000000045cb98	mov	x0, x27
000000000045cb9c	mov	x1, x28
000000000045cba0	bl	__Z14ReplaceTerminiP6CDAtomS0_m
000000000045cba4	mov	x27, x0
000000000045cba8	ldp	x9, x8, [sp, #0x28]
000000000045cbac	cmp	x9, x8
000000000045cbb0	b.hs	0x45cbc0
000000000045cbb4	str	x27, [x9], #0x8
000000000045cbb8	str	x9, [sp, #0x28]
000000000045cbbc	b	0x45cc50
000000000045cbc0	ldr	x10, [sp, #0x20]
000000000045cbc4	sub	x9, x9, x10
000000000045cbc8	asr	x19, x9, #3
000000000045cbcc	add	x9, x19, #0x1
000000000045cbd0	lsr	x11, x9, #61
000000000045cbd4	cbnz	x11, 0x45cdc8
000000000045cbd8	sub	x8, x8, x10
000000000045cbdc	asr	x10, x8, #2
000000000045cbe0	cmp	x10, x9
000000000045cbe4	csel	x9, x10, x9, hi
000000000045cbe8	mov	x10, #0x7ffffffffffffff8
000000000045cbec	cmp	x8, x10
000000000045cbf0	mov	x8, #0x1fffffffffffffff
000000000045cbf4	csel	x1, x9, x8, lo
000000000045cbf8	cbz	x1, 0x45cc08
000000000045cbfc	ldr	x0, [sp, #0x10]
000000000045cc00	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000045cc04	b	0x45cc0c
000000000045cc08	mov	x0, #0x0
000000000045cc0c	add	x9, x0, x19, lsl #3
000000000045cc10	mov	x10, x9
000000000045cc14	str	x27, [x10], #0x8
000000000045cc18	ldp	x11, x8, [sp, #0x20]
000000000045cc1c	cmp	x8, x11
000000000045cc20	b.eq	0x45cc38
000000000045cc24	ldr	x12, [x8, #-0x8]!
000000000045cc28	str	x12, [x9, #-0x8]!
000000000045cc2c	cmp	x8, x11
000000000045cc30	b.ne	0x45cc24
000000000045cc34	ldr	x8, [sp, #0x20]
000000000045cc38	add	x11, x0, x1, lsl #3
000000000045cc3c	stp	x9, x10, [sp, #0x20]
000000000045cc40	str	x11, [sp, #0x30]
000000000045cc44	cbz	x8, 0x45cc50
000000000045cc48	mov	x0, x8
000000000045cc4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045cc50	sxtw	x2, w20
000000000045cc54	mov	x0, x25
000000000045cc58	mov	x1, x26
000000000045cc5c	bl	__Z14ReplaceTerminiP6CDAtomS0_m
000000000045cc60	mov	x25, x0
000000000045cc64	ldp	x9, x8, [sp, #0x28]
000000000045cc68	cmp	x9, x8
000000000045cc6c	b.hs	0x45cc7c
000000000045cc70	str	x25, [x9], #0x8
000000000045cc74	str	x9, [sp, #0x28]
000000000045cc78	b	0x45cd0c
000000000045cc7c	ldr	x10, [sp, #0x20]
000000000045cc80	sub	x9, x9, x10
000000000045cc84	asr	x19, x9, #3
000000000045cc88	add	x9, x19, #0x1
000000000045cc8c	lsr	x11, x9, #61
000000000045cc90	cbnz	x11, 0x45cdbc
000000000045cc94	sub	x8, x8, x10
000000000045cc98	asr	x10, x8, #2
000000000045cc9c	cmp	x10, x9
000000000045cca0	csel	x9, x10, x9, hi
000000000045cca4	mov	x10, #0x7ffffffffffffff8
000000000045cca8	cmp	x8, x10
; ... (truncated 107 instructions)
```

### `DeleteAndRestoreBridgedBonds::~DeleteAndRestoreBridgedBonds()`

- **符号原名**：`__ZN28DeleteAndRestoreBridgedBondsD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000045ceb0	stp	x20, x19, [sp, #-0x20]!
000000000045ceb4	stp	x29, x30, [sp, #0x10]
000000000045ceb8	add	x29, sp, #0x10
000000000045cebc	mov	x19, x0
000000000045cec0	ldrb	w8, [x0, #0x60]
000000000045cec4	cbz	w8, 0x45ced4
000000000045cec8	mov	x0, x19
000000000045cecc	bl	__ZN28DeleteAndRestoreBridgedBonds14RestoreBridgesEv
000000000045ced0	strb	wzr, [x19, #0x60]
000000000045ced4	add	x0, x19, #0x48
000000000045ced8	ldr	x1, [x19, #0x50]
000000000045cedc	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondbEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000045cee0	add	x0, x19, #0x30
000000000045cee4	ldr	x1, [x19, #0x38]
000000000045cee8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondbEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000045ceec	add	x0, x19, #0x18
000000000045cef0	ldr	x1, [x19, #0x20]
000000000045cef4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_6vectorIP6CDAtomNS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000045cef8	ldr	x1, [x19, #0x8]
000000000045cefc	mov	x0, x19
000000000045cf00	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045cf04	mov	x0, x19
000000000045cf08	ldp	x29, x30, [sp, #0x10]
000000000045cf0c	ldp	x20, x19, [sp], #0x20
000000000045cf10	ret
000000000045cf14	bl	___clang_call_terminate
```

### `DeleteAndRestoreBridgedBonds::Release()`

- **符号原名**：`__ZN28DeleteAndRestoreBridgedBonds7ReleaseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000045cf18	stp	x20, x19, [sp, #-0x20]!
000000000045cf1c	stp	x29, x30, [sp, #0x10]
000000000045cf20	add	x29, sp, #0x10
000000000045cf24	ldrb	w8, [x0, #0x60]
000000000045cf28	cbz	w8, 0x45cf38
000000000045cf2c	mov	x19, x0
000000000045cf30	bl	__ZN28DeleteAndRestoreBridgedBonds14RestoreBridgesEv
000000000045cf34	strb	wzr, [x19, #0x60]
000000000045cf38	ldp	x29, x30, [sp, #0x10]
000000000045cf3c	ldp	x20, x19, [sp], #0x20
000000000045cf40	ret
```


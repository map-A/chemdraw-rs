# 类反汇编规范：`SequenceBondsRouter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SequenceBondsRouter::CalculateBondsRoute(CDFragment const&)` | 888 | Complex |
| `SequenceBondsRouter::GetRoute(CDBond const&) const` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SequenceBondsRouter::CalculateBondsRoute(CDFragment const&)`

- **符号原名**：`__ZN19SequenceBondsRouter19CalculateBondsRouteERK10CDFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：888 行

```asm
00000000001fb880	stp	d15, d14, [sp, #-0xa0]!
00000000001fb884	stp	d13, d12, [sp, #0x10]
00000000001fb888	stp	d11, d10, [sp, #0x20]
00000000001fb88c	stp	d9, d8, [sp, #0x30]
00000000001fb890	stp	x28, x27, [sp, #0x40]
00000000001fb894	stp	x26, x25, [sp, #0x50]
00000000001fb898	stp	x24, x23, [sp, #0x60]
00000000001fb89c	stp	x22, x21, [sp, #0x70]
00000000001fb8a0	stp	x20, x19, [sp, #0x80]
00000000001fb8a4	stp	x29, x30, [sp, #0x90]
00000000001fb8a8	add	x29, sp, #0x90
00000000001fb8ac	sub	sp, sp, #0x840
00000000001fb8b0	mov	x20, x1
00000000001fb8b4	mov	x19, x0
00000000001fb8b8	mov	x0, x1
00000000001fb8bc	bl	__ZNK16CDGroupLikeThing10IsSequenceEv
00000000001fb8c0	cbz	w0, 0x1fc4f4
00000000001fb8c4	add	x8, sp, #0x7b8
00000000001fb8c8	add	x8, x8, #0x8
00000000001fb8cc	str	xzr, [sp, #0x7c8]
00000000001fb8d0	str	xzr, [sp, #0x7c0]
00000000001fb8d4	str	x8, [sp, #0x7b8]
00000000001fb8d8	ldr	x1, [x20, #0x70]
00000000001fb8dc	add	x2, x20, #0xf0
00000000001fb8e0	add	x0, sp, #0x560
00000000001fb8e4	mov	w3, #0x0
00000000001fb8e8	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001fb8ec	add	x8, sp, #0x540
00000000001fb8f0	add	x23, x8, #0x8
00000000001fb8f4	adrp	x8, 1 ; 0x1fc000
00000000001fb8f8	add	x8, x8, #0xbbc
00000000001fb8fc	str	xzr, [sp, #0x550]
00000000001fb900	str	x8, [sp, #0x558]
00000000001fb904	str	xzr, [sp, #0x548]
00000000001fb908	str	x23, [sp, #0x540]
00000000001fb90c	ldr	x8, [sp, #0x560]
00000000001fb910	ldr	x8, [x8, #0xf0]
00000000001fb914	add	x0, sp, #0x560
00000000001fb918	blr	x8
00000000001fb91c	ldr	x1, [sp, #0x588]
00000000001fb920	add	x20, sp, #0x180
00000000001fb924	add	x0, sp, #0x180
00000000001fb928	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001fb92c	ldr	x24, [sp, #0x180]
00000000001fb930	add	x21, x20, #0x8
00000000001fb934	cmp	x24, x21
00000000001fb938	b.eq	0x1fb9b0
00000000001fb93c	sub	x22, x29, #0x100
00000000001fb940	adrp	x20, 1151 ; 0x67a000
00000000001fb944	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001fb948	ldr	x8, [x24, #0x20]
00000000001fb94c	stur	x8, [x29, #-0x100]
00000000001fb950	ldrb	w8, [x8, #0x128]
00000000001fb954	cbz	w8, 0x1fb978
00000000001fb958	str	x22, [sp, #0x150]
00000000001fb95c	add	x0, sp, #0x540
00000000001fb960	sub	x1, x29, #0x100
00000000001fb964	add	x3, sp, #0x150
00000000001fb968	add	x4, sp, #0x130
00000000001fb96c	mov	x2, x20
00000000001fb970	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondjEENS_19__map_value_compareIS3_S4_PFbPKS2_S7_ELb0EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000001fb974	str	wzr, [x0, #0x28]
00000000001fb978	ldr	x9, [x24, #0x8]
00000000001fb97c	cbz	x9, 0x1fb990
00000000001fb980	mov	x8, x9
00000000001fb984	ldr	x9, [x9]
00000000001fb988	cbnz	x9, 0x1fb980
00000000001fb98c	b	0x1fb9a4
00000000001fb990	ldr	x8, [x24, #0x10]
00000000001fb994	ldr	x9, [x8]
00000000001fb998	cmp	x9, x24
00000000001fb99c	mov	x24, x8
00000000001fb9a0	b.ne	0x1fb990
00000000001fb9a4	mov	x24, x8
00000000001fb9a8	cmp	x8, x21
00000000001fb9ac	b.ne	0x1fb948
00000000001fb9b0	ldr	x1, [sp, #0x188]
00000000001fb9b4	add	x0, sp, #0x180
00000000001fb9b8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001fb9bc	ldr	x8, [sp, #0x550]
00000000001fb9c0	cbz	x8, 0x1fc4b4
00000000001fb9c4	add	x0, sp, #0x180
00000000001fb9c8	bl	0x573be0 ; symbol stub for: __ZN17AdaptagramsRouterC1Ev
00000000001fb9cc	mov	x8, #0x4059000000000000
00000000001fb9d0	fmov	d0, x8
00000000001fb9d4	add	x0, sp, #0x180
00000000001fb9d8	bl	0x573bbc ; symbol stub for: __ZN17AdaptagramsRouter21SetBoundingBoxPaddingEd
00000000001fb9dc	adrp	x8, 909 ; 0x588000
00000000001fb9e0	ldr	d0, [x8, #0xd28]
00000000001fb9e4	add	x0, sp, #0x180
00000000001fb9e8	bl	0x573bc8 ; symbol stub for: __ZN17AdaptagramsRouter23SetIdealNudgingDistanceEd
00000000001fb9ec	add	x8, sp, #0x130
00000000001fb9f0	add	x8, x8, #0x8
00000000001fb9f4	stp	xzr, xzr, [sp, #0x138]
00000000001fb9f8	str	x8, [sp, #0x130]
00000000001fb9fc	ldr	x21, [sp, #0x540]
00000000001fba00	cmp	x21, x23
00000000001fba04	b.eq	0x1fbaa8
00000000001fba08	ldr	x8, [x21, #0x20]
00000000001fba0c	ldr	x20, [x8, #0xf0]
00000000001fba10	cbz	x20, 0x1fba3c
00000000001fba14	mov	x0, x20
00000000001fba18	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000001fba1c	cbz	w0, 0x1fba3c
00000000001fba20	mov	x0, x20
00000000001fba24	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000001fba28	stur	x0, [x29, #-0x100]
00000000001fba2c	add	x0, sp, #0x130
00000000001fba30	sub	x1, x29, #0x100
00000000001fba34	sub	x2, x29, #0x100
00000000001fba38	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001fba3c	ldr	x8, [x21, #0x20]
00000000001fba40	ldr	x20, [x8, #0xf8]
00000000001fba44	cbz	x20, 0x1fba70
00000000001fba48	mov	x0, x20
00000000001fba4c	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000001fba50	cbz	w0, 0x1fba70
00000000001fba54	mov	x0, x20
00000000001fba58	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000001fba5c	stur	x0, [x29, #-0x100]
00000000001fba60	add	x0, sp, #0x130
00000000001fba64	sub	x1, x29, #0x100
00000000001fba68	sub	x2, x29, #0x100
00000000001fba6c	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001fba70	ldr	x9, [x21, #0x8]
00000000001fba74	cbz	x9, 0x1fba88
00000000001fba78	mov	x8, x9
00000000001fba7c	ldr	x9, [x9]
00000000001fba80	cbnz	x9, 0x1fba78
00000000001fba84	b	0x1fba9c
00000000001fba88	ldr	x8, [x21, #0x10]
00000000001fba8c	ldr	x9, [x8]
00000000001fba90	cmp	x9, x21
00000000001fba94	mov	x21, x8
00000000001fba98	b.ne	0x1fba88
00000000001fba9c	mov	x21, x8
00000000001fbaa0	cmp	x8, x23
00000000001fbaa4	b.ne	0x1fba08
00000000001fbaa8	add	x24, sp, #0x100
00000000001fbaac	movi.2d	v0, #0000000000000000
00000000001fbab0	stp	q0, q0, [x24, #0x50]
00000000001fbab4	mov	w8, #0x3f800000
00000000001fbab8	str	w8, [sp, #0x170]
00000000001fbabc	sub	x8, x29, #0xc0
00000000001fbac0	add	x21, x8, #0x8
00000000001fbac4	stp	xzr, xzr, [x29, #-0xb8]
00000000001fbac8	stur	x21, [x29, #-0xc0]
00000000001fbacc	ldr	x8, [sp, #0x560]
00000000001fbad0	ldr	x8, [x8, #0xf0]
00000000001fbad4	add	x0, sp, #0x560
00000000001fbad8	blr	x8
00000000001fbadc	ldr	x22, [sp, #0x588]
00000000001fbae0	ldr	x28, [x22], #0x8
00000000001fbae4	cmp	x28, x22
00000000001fbae8	b.eq	0x1fbb94
00000000001fbaec	add	x25, sp, #0x130
00000000001fbaf0	add	x26, sp, #0x150
00000000001fbaf4	sub	x27, x29, #0xe0
00000000001fbaf8	ldr	x0, [x28, #0x20]
00000000001fbafc	stur	x0, [x29, #-0xe0]
00000000001fbb00	bl	__ZNK8CDObject11GetFragmentEv
00000000001fbb04	cbz	x0, 0x1fbb24
00000000001fbb08	ldur	x0, [x29, #-0xe0]
00000000001fbb0c	bl	__ZNK8CDObject11GetFragmentEv
00000000001fbb10	stur	x0, [x29, #-0x100]
00000000001fbb14	sub	x0, x29, #0xc0
00000000001fbb18	sub	x1, x29, #0x100
00000000001fbb1c	sub	x2, x29, #0x100
00000000001fbb20	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001fbb24	ldur	x0, [x29, #-0xe0]
00000000001fbb28	ldr	x8, [x0]
00000000001fbb2c	ldr	x8, [x8, #0xc0]
00000000001fbb30	blr	x8
00000000001fbb34	cbz	w0, 0x1fbb5c
00000000001fbb38	ldur	x8, [x29, #-0xe0]
00000000001fbb3c	ldp	x1, x20, [x8, #0xf0]
00000000001fbb40	stp	x25, x26, [x29, #-0x100]
00000000001fbb44	stur	x27, [x29, #-0xf0]
00000000001fbb48	sub	x0, x29, #0x100
00000000001fbb4c	bl	__ZZN12_GLOBAL__N_124GetSequenceObjectsBoundsERK11CdSelectionRKNSt3__13mapIP6CDBondjPFbPKS5_S8_ENS3_9allocatorINS3_4pairIKS6_jEEEEEEENK3$_2clEP6CDAtom
00000000001fbb50	sub	x0, x29, #0x100
00000000001fbb54	mov	x1, x20
00000000001fbb58	bl	__ZZN12_GLOBAL__N_124GetSequenceObjectsBoundsERK11CdSelectionRKNSt3__13mapIP6CDBondjPFbPKS5_S8_ENS3_9allocatorINS3_4pairIKS6_jEEEEEEENK3$_2clEP6CDAtom
00000000001fbb5c	ldr	x9, [x28, #0x8]
00000000001fbb60	cbz	x9, 0x1fbb74
00000000001fbb64	mov	x8, x9
00000000001fbb68	ldr	x9, [x9]
00000000001fbb6c	cbnz	x9, 0x1fbb64
00000000001fbb70	b	0x1fbb88
00000000001fbb74	ldr	x8, [x28, #0x10]
00000000001fbb78	ldr	x9, [x8]
00000000001fbb7c	cmp	x9, x28
00000000001fbb80	mov	x28, x8
00000000001fbb84	b.ne	0x1fbb74
00000000001fbb88	mov	x28, x8
00000000001fbb8c	cmp	x8, x22
00000000001fbb90	b.ne	0x1fbaf8
00000000001fbb94	add	x0, sp, #0x560
00000000001fbb98	bl	__ZNK11CdSelection22RefreshCachedTextItemsEv
00000000001fbb9c	ldr	x20, [sp, #0x5d8]
00000000001fbba0	ldr	x22, [x20], #0x8
00000000001fbba4	cmp	x22, x20
00000000001fbba8	b.eq	0x1fbc40
00000000001fbbac	ldr	x0, [x22, #0x20]
00000000001fbbb0	stur	x0, [x29, #-0xe0]
00000000001fbbb4	ldr	x8, [x0]
00000000001fbbb8	ldr	x8, [x8, #0xc0]
00000000001fbbbc	blr	x8
00000000001fbbc0	cbz	w0, 0x1fbc08
00000000001fbbc4	ldur	x0, [x29, #-0xe0]
00000000001fbbc8	ldr	x8, [x0, #0x190]
00000000001fbbcc	cbz	x8, 0x1fbbe8
00000000001fbbd0	ldr	x9, [x8]
00000000001fbbd4	ldr	x9, [x9, #0xc0]
00000000001fbbd8	mov	x0, x8
00000000001fbbdc	blr	x9
00000000001fbbe0	cbz	w0, 0x1fbc08
00000000001fbbe4	ldur	x0, [x29, #-0xe0]
00000000001fbbe8	ldr	x8, [x0]
00000000001fbbec	ldr	x9, [x8, #0x1d8]
00000000001fbbf0	sub	x8, x29, #0x100
00000000001fbbf4	blr	x9
00000000001fbbf8	add	x0, sp, #0x150
00000000001fbbfc	sub	x1, x29, #0xe0
00000000001fbc00	sub	x2, x29, #0x100
00000000001fbc04	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeINS_7variantIJP8CDObjectP18CDChemicalPropertyEEEN2cs12RectTemplateIdEEEENS_22__unordered_map_hasherIS7_SB_NS_4hashIS7_EENS_8equal_toIS7_EELb1EEENS_21__unordered_map_equalIS7_SB_SG_SE_Lb1EEENS_9allocatorISB_EEE21__emplace_unique_implIJRP6CDTextSA_EEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeISB_PvEEEEbEEDpOT_
00000000001fbc08	ldr	x9, [x22, #0x8]
00000000001fbc0c	cbz	x9, 0x1fbc20
00000000001fbc10	mov	x8, x9
00000000001fbc14	ldr	x9, [x9]
00000000001fbc18	cbnz	x9, 0x1fbc10
00000000001fbc1c	b	0x1fbc34
00000000001fbc20	ldr	x8, [x22, #0x10]
00000000001fbc24	ldr	x9, [x8]
00000000001fbc28	cmp	x9, x22
00000000001fbc2c	mov	x22, x8
00000000001fbc30	b.ne	0x1fbc20
00000000001fbc34	mov	x22, x8
00000000001fbc38	cmp	x8, x20
00000000001fbc3c	b.ne	0x1fbbac
00000000001fbc40	ldur	x20, [x29, #-0xc0]
00000000001fbc44	cmp	x20, x21
00000000001fbc48	b.eq	0x1fbd10
00000000001fbc4c	ldr	x8, [x20, #0x20]
00000000001fbc50	ldr	x25, [x8, #0xb0]
00000000001fbc54	add	x22, x8, #0xb8
00000000001fbc58	cmp	x25, x22
00000000001fbc5c	b.eq	0x1fbcd8
00000000001fbc60	ldr	x0, [x25, #0x20]
00000000001fbc64	stur	x0, [x29, #-0xe0]
; ... (truncated 638 instructions)
```

### `SequenceBondsRouter::GetRoute(CDBond const&) const`

- **符号原名**：`__ZNK19SequenceBondsRouter8GetRouteERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000001fcb4c	ldr	x10, [x0, #0x8]!
00000000001fcb50	cbz	x10, 0x1fcb88
00000000001fcb54	mov	x9, x0
00000000001fcb58	ldr	x11, [x10, #0x20]
00000000001fcb5c	add	x12, x10, #0x8
00000000001fcb60	cmp	x11, x1
00000000001fcb64	csel	x11, x12, x10, lo
00000000001fcb68	csel	x9, x9, x10, lo
00000000001fcb6c	ldr	x10, [x11]
00000000001fcb70	cbnz	x10, 0x1fcb58
00000000001fcb74	cmp	x9, x0
00000000001fcb78	b.eq	0x1fcb88
00000000001fcb7c	ldr	x10, [x9, #0x20]
00000000001fcb80	cmp	x10, x1
00000000001fcb84	b.ls	0x1fcb94
00000000001fcb88	stp	xzr, xzr, [x8]
00000000001fcb8c	str	xzr, [x8, #0x10]
00000000001fcb90	ret
00000000001fcb94	stp	xzr, xzr, [x8, #0x8]
00000000001fcb98	str	xzr, [x8]
00000000001fcb9c	ldp	x1, x2, [x9, #0x28]
00000000001fcba0	sub	x9, x2, x1
00000000001fcba4	asr	x9, x9, #3
00000000001fcba8	mov	x10, #-0x5555555555555556
00000000001fcbac	movk	x10, #0xaaab
00000000001fcbb0	mul	x3, x9, x10
00000000001fcbb4	mov	x0, x8
00000000001fcbb8	b	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
```


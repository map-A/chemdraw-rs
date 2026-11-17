# 类反汇编规范：`DragOrResizeBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DragOrResizeBase::DragOrResizeBase(Page*, cs::PointTemplate3D<double> const&)` | 29 | Medium |
| `DragOrResizeBase::DragOrResizeBase(Page*, cs::PointTemplate3D<double> const&)` | 1 | Trivial/Inline |
| `DragOrResizeBase::~DragOrResizeBase()` | 30 | Medium |
| `DragOrResizeBase::~DragOrResizeBase()` | 1 | Trivial/Inline |
| `DragOrResizeBase::~DragOrResizeBase()` | 5 | Medium |
| `DragOrResizeBase::SaveMyLassoedSubselections()` | 17 | Medium |
| `DragOrResizeBase::UpdateMovingObjects(cs::RectTemplate<double>&, bool)` | 305 | Complex |
| `DragOrResizeBase::InitRulers()` | 27 | Medium |
| `DragOrResizeBase::FinishTracking()` | 68 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DragOrResizeBase::UpdateMovingObjects(cs::RectTemplate<double>&, bool)`

- **符号原名**：`__ZN16DragOrResizeBase19UpdateMovingObjectsERN2cs12RectTemplateIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：305 行

```asm
0000000000016e90	sub	sp, sp, #0xd0
0000000000016e94	stp	x26, x25, [sp, #0x80]
0000000000016e98	stp	x24, x23, [sp, #0x90]
0000000000016e9c	stp	x22, x21, [sp, #0xa0]
0000000000016ea0	stp	x20, x19, [sp, #0xb0]
0000000000016ea4	stp	x29, x30, [sp, #0xc0]
0000000000016ea8	add	x29, sp, #0xc0
0000000000016eac	mov	x22, x2
0000000000016eb0	mov	x21, x1
0000000000016eb4	mov	x20, x0
0000000000016eb8	ldr	x19, [x0, #0x8]
0000000000016ebc	add	x0, x19, #0x2b8
0000000000016ec0	ldr	x8, [x19, #0x2b8]
0000000000016ec4	ldr	x8, [x8, #0xf8]
0000000000016ec8	blr	x8
0000000000016ecc	ldr	x0, [x19, #0x310]
0000000000016ed0	add	x8, sp, #0x48
0000000000016ed4	bl	__Z44GetGeometriesConstraintsAndArrowsFromObjectsRK11CDObjectSetI8CDObjectE
0000000000016ed8	add	x8, sp, #0x30
0000000000016edc	stp	xzr, xzr, [sp, #0x38]
0000000000016ee0	add	x19, x8, #0x8
0000000000016ee4	str	x19, [sp, #0x30]
0000000000016ee8	cbz	w22, 0x16f70
0000000000016eec	ldr	x8, [x20, #0x8]
0000000000016ef0	ldr	x22, [x8, #0x1690]
0000000000016ef4	ldr	x23, [x8, #0x1698]
0000000000016ef8	cmp	x22, x23
0000000000016efc	b.eq	0x16f70
0000000000016f00	ldr	x24, [x22]
0000000000016f04	ldr	w8, [x24, #0x30]
0000000000016f08	cmp	w8, #0x3
0000000000016f0c	b.eq	0x16f68
0000000000016f10	ldr	x25, [x20, #0x8]
0000000000016f14	add	x0, x25, #0x2b8
0000000000016f18	ldr	x8, [x25, #0x2b8]
0000000000016f1c	ldr	x8, [x8, #0xf8]
0000000000016f20	blr	x8
0000000000016f24	ldr	x1, [x25, #0x310]
0000000000016f28	add	x0, sp, #0x60
0000000000016f2c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000016f30	add	x1, x24, #0x10
0000000000016f34	add	x0, sp, #0x60
0000000000016f38	bl	0x573670 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionERKS1_
0000000000016f3c	ldr	x8, [sp, #0x70]
0000000000016f40	cbz	x8, 0x16f5c
0000000000016f44	ldr	x8, [x24, #0xe0]
0000000000016f48	str	x8, [sp, #0x10]
0000000000016f4c	add	x0, sp, #0x30
0000000000016f50	add	x1, sp, #0x10
0000000000016f54	add	x2, sp, #0x10
0000000000016f58	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000016f5c	ldr	x1, [sp, #0x68]
0000000000016f60	add	x0, sp, #0x60
0000000000016f64	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000016f68	add	x22, x22, #0x8
0000000000016f6c	b	0x16ef8
0000000000016f70	ldr	x22, [x20, #0x8]
0000000000016f74	ldr	x0, [x22, #0x8]
0000000000016f78	bl	__ZN12DocumentBase11GetMainPageEv
0000000000016f7c	cmp	x22, x0
0000000000016f80	b.ne	0x17020
0000000000016f84	ldr	x8, [x20, #0x8]
0000000000016f88	ldr	x0, [x8, #0x8]
0000000000016f8c	bl	__ZNK12DocumentBase11LassoedOnlyEv
0000000000016f90	ldr	x8, [x0]
0000000000016f94	ldr	x8, [x8, #0xa0]
0000000000016f98	blr	x8
0000000000016f9c	tbz	w0, #0x0, 0x17020
0000000000016fa0	add	x8, sp, #0x60
0000000000016fa4	stp	xzr, xzr, [sp, #0x68]
0000000000016fa8	add	x8, x8, #0x8
0000000000016fac	str	x8, [sp, #0x60]
0000000000016fb0	add	x1, sp, #0x60
0000000000016fb4	mov	x0, x20
0000000000016fb8	bl	__ZN19TrackingHandlerBase19SetNonMovingObjectsERK11CDObjectSetI8CDObjectE
0000000000016fbc	ldr	x1, [sp, #0x68]
0000000000016fc0	add	x0, sp, #0x60
0000000000016fc4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000016fc8	ldr	x0, [x20, #0x8]
0000000000016fcc	add	x8, sp, #0x60
0000000000016fd0	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
0000000000016fd4	fmov.2d	v0, #1.00000000
0000000000016fd8	mov	x1, x20
0000000000016fdc	ldr	q1, [x1, #0x88]!
0000000000016fe0	ldp	q2, q3, [sp, #0x60]
0000000000016fe4	fadd.2d	v0, v2, v0
0000000000016fe8	fcmgt.2d	v2, v1, v0
0000000000016fec	bit.16b	v0, v1, v2
0000000000016ff0	str	q0, [x1]
0000000000016ff4	fmov.2d	v1, #-1.00000000
0000000000016ff8	fadd.2d	v1, v3, v1
0000000000016ffc	ldur	q2, [x20, #0x98]
0000000000017000	fcmgt.2d	v3, v1, v2
0000000000017004	bit.16b	v1, v2, v3
0000000000017008	fcmgt.2d	v2, v1, v0
000000000001700c	bit.16b	v0, v1, v2
0000000000017010	stur	q0, [x20, #0x98]
0000000000017014	mov	x0, x20
0000000000017018	bl	__ZN19TrackingHandlerBase15SetBlankingRectERKN2cs12RectTemplateIdEE
000000000001701c	b	0x1723c
0000000000017020	ldr	x8, [sp, #0x40]
0000000000017024	cbz	x8, 0x17050
0000000000017028	add	x8, sp, #0x10
000000000001702c	add	x0, sp, #0x30
0000000000017030	mov	w1, #0x0
0000000000017034	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
0000000000017038	add	x8, sp, #0x60
000000000001703c	add	x1, sp, #0x10
0000000000017040	mov	x0, x21
0000000000017044	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000017048	ldp	q0, q1, [sp, #0x60]
000000000001704c	stp	q0, q1, [x21]
0000000000017050	add	x1, x20, #0xa8
0000000000017054	add	x8, sp, #0x60
0000000000017058	mov	x0, x21
000000000001705c	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000017060	ldr	x8, [x20, #0x150]
0000000000017064	cbz	x8, 0x17084
0000000000017068	add	x0, x20, #0x140
000000000001706c	add	x8, sp, #0x10
0000000000017070	mov	w1, #0x0
0000000000017074	bl	__ZNK11CDObjectSetI6CDBondE7GetRectEb
0000000000017078	add	x0, sp, #0x60
000000000001707c	add	x1, sp, #0x10
0000000000017080	bl	__ZN2cs12RectTemplateIdE5UnionERKS1_
0000000000017084	add	x8, sp, #0x10
0000000000017088	add	x0, sp, #0x48
000000000001708c	mov	w1, #0x0
0000000000017090	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
0000000000017094	add	x0, sp, #0x60
0000000000017098	add	x1, sp, #0x10
000000000001709c	bl	__ZN2cs12RectTemplateIdE5UnionERKS1_
00000000000170a0	add	x8, sp, #0x10
00000000000170a4	add	x0, sp, #0x30
00000000000170a8	mov	w1, #0x0
00000000000170ac	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000170b0	add	x0, sp, #0x60
00000000000170b4	add	x1, sp, #0x10
00000000000170b8	bl	__ZN2cs12RectTemplateIdE5UnionERKS1_
00000000000170bc	ldr	x8, [x20, #0x8]
00000000000170c0	ldr	x21, [x8, #0x2b0]
00000000000170c4	adrp	x0, 1534 ; 0x615000
00000000000170c8	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
00000000000170cc	bl	__Z14GetPrefIntegerPKc
00000000000170d0	scvtf	d0, w0
00000000000170d4	ldr	d1, [x21, #0x8]
00000000000170d8	fmul	d0, d1, d0
00000000000170dc	dup.2d	v0, v0[0]
00000000000170e0	ldp	q1, q2, [sp, #0x60]
00000000000170e4	fsub.2d	v1, v1, v0
00000000000170e8	fadd.2d	v0, v0, v2
00000000000170ec	stp	q1, q0, [sp, #0x60]
00000000000170f0	add	x1, sp, #0x60
00000000000170f4	mov	x0, x20
00000000000170f8	bl	__ZN19TrackingHandlerBase15SetBlankingRectERKN2cs12RectTemplateIdEE
00000000000170fc	ldr	x21, [x20, #0x8]
0000000000017100	add	x0, x21, #0x518
0000000000017104	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000017108	ldr	x1, [x21, #0x580]
000000000001710c	add	x0, sp, #0x10
0000000000017110	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000017114	ldr	x21, [x20, #0x8]
0000000000017118	add	x0, x21, #0x2b8
000000000001711c	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000017120	ldr	x1, [x21, #0x320]
0000000000017124	add	x0, sp, #0x10
0000000000017128	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
000000000001712c	add	x0, sp, #0x10
0000000000017130	add	x1, sp, #0x48
0000000000017134	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
0000000000017138	add	x0, sp, #0x10
000000000001713c	add	x1, sp, #0x30
0000000000017140	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
0000000000017144	ldr	x23, [x20, #0x128]
0000000000017148	add	x22, x20, #0x130
000000000001714c	cmp	x23, x22
0000000000017150	b.eq	0x171b4
0000000000017154	add	x21, x20, #0x158
0000000000017158	ldr	x8, [x23, #0x20]
000000000001715c	str	x8, [sp, #0x8]
0000000000017160	add	x1, sp, #0x8
0000000000017164	add	x2, sp, #0x8
0000000000017168	mov	x0, x21
000000000001716c	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000017170	ldr	x1, [x23, #0x20]
0000000000017174	add	x0, sp, #0x10
0000000000017178	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000001717c	ldr	x9, [x23, #0x8]
0000000000017180	cbz	x9, 0x17194
0000000000017184	mov	x8, x9
0000000000017188	ldr	x9, [x9]
000000000001718c	cbnz	x9, 0x17184
0000000000017190	b	0x171a8
0000000000017194	ldr	x8, [x23, #0x10]
0000000000017198	ldr	x9, [x8]
000000000001719c	cmp	x9, x23
00000000000171a0	mov	x23, x8
00000000000171a4	b.ne	0x17194
00000000000171a8	mov	x23, x8
00000000000171ac	cmp	x8, x22
00000000000171b0	b.ne	0x17158
00000000000171b4	ldr	x23, [x20, #0x140]
00000000000171b8	add	x22, x20, #0x148
00000000000171bc	cmp	x23, x22
00000000000171c0	b.eq	0x17224
00000000000171c4	add	x21, x20, #0x158
00000000000171c8	ldr	x8, [x23, #0x20]
00000000000171cc	str	x8, [sp, #0x8]
00000000000171d0	add	x1, sp, #0x8
00000000000171d4	add	x2, sp, #0x8
00000000000171d8	mov	x0, x21
00000000000171dc	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000171e0	ldr	x1, [x23, #0x20]
00000000000171e4	add	x0, sp, #0x10
00000000000171e8	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000000171ec	ldr	x9, [x23, #0x8]
00000000000171f0	cbz	x9, 0x17204
00000000000171f4	mov	x8, x9
00000000000171f8	ldr	x9, [x9]
00000000000171fc	cbnz	x9, 0x171f4
0000000000017200	b	0x17218
0000000000017204	ldr	x8, [x23, #0x10]
0000000000017208	ldr	x9, [x8]
000000000001720c	cmp	x9, x23
0000000000017210	mov	x23, x8
0000000000017214	b.ne	0x17204
0000000000017218	mov	x23, x8
000000000001721c	cmp	x8, x22
0000000000017220	b.ne	0x171c8
0000000000017224	add	x1, sp, #0x10
0000000000017228	mov	x0, x20
000000000001722c	bl	__ZN19TrackingHandlerBase19SetNonMovingObjectsERK11CDObjectSetI8CDObjectE
0000000000017230	ldr	x1, [sp, #0x18]
0000000000017234	add	x0, sp, #0x10
0000000000017238	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000001723c	ldr	x21, [x20, #0x8]
0000000000017240	add	x0, x21, #0x2b8
0000000000017244	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000017248	ldr	x2, [x21, #0x320]
000000000001724c	add	x21, x20, #0x158
0000000000017250	ldr	x1, [x2], #0x8
0000000000017254	mov	x0, x21
0000000000017258	bl	__ZNSt3__13setIP8CDObject6CDlessNS_9allocatorIS2_EEE6insertB8ue170006INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SE_
000000000001725c	ldr	x1, [x20, #0x128]
0000000000017260	add	x2, x20, #0x130
0000000000017264	mov	x0, x21
0000000000017268	bl	__ZNSt3__13setIP8CDObject6CDlessNS_9allocatorIS2_EEE6insertB8ue170006INS_21__tree_const_iteratorIP6CDAtomPNS_11__tree_nodeISA_PvEElEEEEvT_SG_
000000000001726c	ldr	x1, [x20, #0x140]
0000000000017270	add	x2, x20, #0x148
0000000000017274	mov	x0, x21
; ... (truncated 55 instructions)
```

### `DragOrResizeBase::FinishTracking()`

- **符号原名**：`__ZN16DragOrResizeBase14FinishTrackingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000000178bc	sub	sp, sp, #0x60
00000000000178c0	stp	x22, x21, [sp, #0x30]
00000000000178c4	stp	x20, x19, [sp, #0x40]
00000000000178c8	stp	x29, x30, [sp, #0x50]
00000000000178cc	add	x29, sp, #0x50
00000000000178d0	mov	x19, x0
00000000000178d4	ldr	x8, [x0, #0x1a0]
00000000000178d8	cbz	x8, 0x17900
00000000000178dc	add	x20, x19, #0x190
00000000000178e0	mov	x0, x20
00000000000178e4	bl	__Z27RestoreLassoedSubselectionsRNSt3__13setINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEEE
00000000000178e8	add	x21, x19, #0x198
00000000000178ec	ldr	x1, [x19, #0x198]
00000000000178f0	mov	x0, x20
00000000000178f4	bl	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000178f8	stp	xzr, xzr, [x19, #0x198]
00000000000178fc	str	x21, [x19, #0x190]
0000000000017900	ldr	x8, [x19, #0x8]
0000000000017904	ldr	x0, [x8, #0x8]
0000000000017908	bl	__Z23SetScrollBarsVisibilityP11DocumentMac
000000000001790c	mov	w0, #0x39
0000000000017910	bl	__Z18IsFeatureAvailable7Feature
0000000000017914	cbz	w0, 0x17950
0000000000017918	ldr	x8, [x19, #0x8]
000000000001791c	ldr	x9, [x8, #0x8]
0000000000017920	ldrb	w9, [x9, #0x129]
0000000000017924	cbz	w9, 0x17950
0000000000017928	mov	x9, #-0x1
000000000001792c	stp	x9, x9, [sp]
0000000000017930	fmov.2d	v0, #-1.00000000
0000000000017934	stur	q0, [x19, #0xa8]
0000000000017938	stur	q0, [x19, #0xb8]
000000000001793c	ldr	x0, [x8, #0x8]
0000000000017940	ldr	x8, [x0]
0000000000017944	ldr	x8, [x8, #0xc0]
0000000000017948	mov	x1, sp
000000000001794c	blr	x8
0000000000017950	ldr	x8, [x19, #0x8]
0000000000017954	ldr	x0, [x8, #0x8]
0000000000017958	ldr	x8, [x0]
000000000001795c	ldr	x8, [x8, #0x120]
0000000000017960	blr	x8
0000000000017964	ldr	x8, [x19, #0x8]
0000000000017968	add	x0, x8, #0x2b8
000000000001796c	bl	__ZNK13CdLassoedOnly19InvalidateLassoRectEv
0000000000017970	ldr	x8, [x19, #0x8]
0000000000017974	ldr	x9, [x8, #0x8]
0000000000017978	ldr	x20, [x9, #0x268]
000000000001797c	ldr	x21, [x8, #0x2b0]
0000000000017980	add	x0, x19, #0x140
0000000000017984	mov	x8, sp
0000000000017988	mov	w1, #0x0
000000000001798c	bl	__ZNK11CDObjectSetI6CDBondE7GetRectEb
0000000000017990	add	x8, sp, #0x20
0000000000017994	mov	x1, sp
0000000000017998	mov	x0, x21
000000000001799c	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000000179a0	ldr	x8, [x20]
00000000000179a4	ldr	x8, [x8, #0xb0]
00000000000179a8	add	x1, sp, #0x20
00000000000179ac	mov	x0, x20
00000000000179b0	blr	x8
00000000000179b4	mov	w0, #0x0
00000000000179b8	ldp	x29, x30, [sp, #0x50]
00000000000179bc	ldp	x20, x19, [sp, #0x40]
00000000000179c0	ldp	x22, x21, [sp, #0x30]
00000000000179c4	add	sp, sp, #0x60
00000000000179c8	ret
```

### `DragOrResizeBase::~DragOrResizeBase()`

- **符号原名**：`__ZN16DragOrResizeBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000016dbc	stp	x20, x19, [sp, #-0x20]!
0000000000016dc0	stp	x29, x30, [sp, #0x10]
0000000000016dc4	add	x29, sp, #0x10
0000000000016dc8	mov	x19, x0
0000000000016dcc	adrp	x8, 1637 ; 0x67b000
0000000000016dd0	add	x8, x8, #0xfb8
0000000000016dd4	str	x8, [x0]
0000000000016dd8	ldrb	w8, [x0, #0x1a8]
0000000000016ddc	adrp	x9, 1782 ; 0x70c000
0000000000016de0	add	x9, x9, #0x782
0000000000016de4	strb	w8, [x9]
0000000000016de8	add	x0, x0, #0x190
0000000000016dec	ldr	x1, [x19, #0x198]
0000000000016df0	bl	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000016df4	add	x0, x19, #0x158
0000000000016df8	ldr	x1, [x19, #0x160]
0000000000016dfc	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000016e00	add	x0, x19, #0x140
0000000000016e04	ldr	x1, [x19, #0x148]
0000000000016e08	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000016e0c	add	x0, x19, #0x128
0000000000016e10	ldr	x1, [x19, #0x130]
0000000000016e14	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000016e18	add	x0, x19, #0x110
0000000000016e1c	ldr	x1, [x19, #0x118]
0000000000016e20	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000016e24	mov	x0, x19
0000000000016e28	ldp	x29, x30, [sp, #0x10]
0000000000016e2c	ldp	x20, x19, [sp], #0x20
0000000000016e30	b	__ZN19TrackingHandlerBaseD2Ev
```

### `DragOrResizeBase::DragOrResizeBase(Page*, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN16DragOrResizeBaseC2EP4PageRKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000016d44	stp	x29, x30, [sp, #-0x10]!
0000000000016d48	mov	x29, sp
0000000000016d4c	mov	w3, #0x1
0000000000016d50	mov	w4, #0x0
0000000000016d54	bl	__ZN18TrackingHandlerMacC2EP4PageRKN2cs15PointTemplate3DIdEEbb
0000000000016d58	adrp	x8, 1637 ; 0x67b000
0000000000016d5c	add	x8, x8, #0xfb8
0000000000016d60	str	x8, [x0]
0000000000016d64	add	x8, x0, #0x118
0000000000016d68	stp	x8, xzr, [x0, #0x110]
0000000000016d6c	add	x8, x0, #0x130
0000000000016d70	stp	xzr, xzr, [x0, #0x130]
0000000000016d74	stp	xzr, x8, [x0, #0x120]
0000000000016d78	add	x8, x0, #0x148
0000000000016d7c	stp	x8, xzr, [x0, #0x140]
0000000000016d80	add	x8, x0, #0x160
0000000000016d84	stp	xzr, xzr, [x0, #0x160]
0000000000016d88	stp	xzr, x8, [x0, #0x150]
0000000000016d8c	movi.2d	v0, #0000000000000000
0000000000016d90	stp	q0, q0, [x0, #0x170]
0000000000016d94	add	x8, x0, #0x198
0000000000016d98	stp	xzr, xzr, [x0, #0x198]
0000000000016d9c	str	x8, [x0, #0x190]
0000000000016da0	adrp	x8, 1782 ; 0x70c000
0000000000016da4	add	x8, x8, #0x782
0000000000016da8	ldrb	w8, [x8]
0000000000016dac	strb	w8, [x0, #0x1a8]
0000000000016db0	ldp	x29, x30, [sp], #0x10
0000000000016db4	ret
```

### `DragOrResizeBase::InitRulers()`

- **符号原名**：`__ZN16DragOrResizeBase10InitRulersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000017850	sub	sp, sp, #0x30
0000000000017854	stp	x20, x19, [sp, #0x10]
0000000000017858	stp	x29, x30, [sp, #0x20]
000000000001785c	add	x29, sp, #0x20
0000000000017860	mov	x20, x0
0000000000017864	mov	w0, #0x39
0000000000017868	bl	__Z18IsFeatureAvailable7Feature
000000000001786c	cbz	w0, 0x178ac
0000000000017870	ldr	x8, [x20, #0x8]
0000000000017874	ldr	x19, [x8, #0x8]
0000000000017878	ldrb	w9, [x19, #0x129]
000000000001787c	cbz	w9, 0x178ac
0000000000017880	mov	x9, #-0x1
0000000000017884	stp	x9, x9, [x19, #0x1f0]
0000000000017888	ldr	x0, [x8, #0x2b0]
000000000001788c	add	x1, x20, #0xa8
0000000000017890	mov	x8, sp
0000000000017894	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
0000000000017898	ldr	x8, [x19]
000000000001789c	ldr	x8, [x8, #0xc0]
00000000000178a0	mov	x1, sp
00000000000178a4	mov	x0, x19
00000000000178a8	blr	x8
00000000000178ac	ldp	x29, x30, [sp, #0x20]
00000000000178b0	ldp	x20, x19, [sp, #0x10]
00000000000178b4	add	sp, sp, #0x30
00000000000178b8	ret
```

### `DragOrResizeBase::SaveMyLassoedSubselections()`

- **符号原名**：`__ZN16DragOrResizeBase26SaveMyLassoedSubselectionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000016e4c	stp	x20, x19, [sp, #-0x20]!
0000000000016e50	stp	x29, x30, [sp, #0x10]
0000000000016e54	add	x29, sp, #0x10
0000000000016e58	mov	x19, x0
0000000000016e5c	add	x0, x0, #0x190
0000000000016e60	ldr	x1, [x19, #0x8]
0000000000016e64	mov	w2, #0x1
0000000000016e68	bl	__Z24SaveLassoedSubselectionsRNSt3__13setINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEEEP4Pageb
0000000000016e6c	ldr	x8, [x19, #0x1a0]
0000000000016e70	cbz	x8, 0x16e84
0000000000016e74	ldr	x0, [x19, #0x8]
0000000000016e78	ldp	x29, x30, [sp, #0x10]
0000000000016e7c	ldp	x20, x19, [sp], #0x20
0000000000016e80	b	__ZN4Page13ModifiedLassoEv
0000000000016e84	ldp	x29, x30, [sp, #0x10]
0000000000016e88	ldp	x20, x19, [sp], #0x20
0000000000016e8c	ret
```

### `DragOrResizeBase::~DragOrResizeBase()`

- **符号原名**：`__ZN16DragOrResizeBaseD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000016e38	stp	x29, x30, [sp, #-0x10]!
0000000000016e3c	mov	x29, sp
0000000000016e40	bl	__ZN16DragOrResizeBaseD2Ev
0000000000016e44	ldp	x29, x30, [sp], #0x10
0000000000016e48	b	0x5759a4 ; symbol stub for: __ZdlPv
```


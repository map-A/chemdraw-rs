# 类反汇编规范：`SpatialObjectPlacer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SpatialObjectPlacer::SpatialObjectPlacer(Page&)` | 5 | Medium |
| `SpatialObjectPlacer::SpatialObjectPlacer(Page&)` | 5 | Medium |
| `SpatialObjectPlacer::PlaceObjectsAtFreeSpot(CDObjectSet<CDObject>&)` | 154 | Complex |
| `SpatialObjectPlacer::CollidesWithExisting(cs::RectTemplate<double> const&) const` | 122 | Complex |
| `SpatialObjectPlacer::FindFreeSpot() const` | 170 | Complex |
| `SpatialObjectPlacer::FindBottomMostObject() const` | 129 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SpatialObjectPlacer::FindFreeSpot() const`

- **符号原名**：`__ZNK19SpatialObjectPlacer12FindFreeSpotEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：170 行

```asm
00000000001c9ec4	sub	sp, sp, #0x150
00000000001c9ec8	stp	d11, d10, [sp, #0xd0]
00000000001c9ecc	stp	d9, d8, [sp, #0xe0]
00000000001c9ed0	stp	x28, x27, [sp, #0xf0]
00000000001c9ed4	stp	x26, x25, [sp, #0x100]
00000000001c9ed8	stp	x24, x23, [sp, #0x110]
00000000001c9edc	stp	x22, x21, [sp, #0x120]
00000000001c9ee0	stp	x20, x19, [sp, #0x130]
00000000001c9ee4	stp	x29, x30, [sp, #0x140]
00000000001c9ee8	add	x29, sp, #0x140
00000000001c9eec	mov	x20, x0
00000000001c9ef0	mov	x19, x8
00000000001c9ef4	add	x0, x0, #0x8
00000000001c9ef8	sub	x8, x29, #0x90
00000000001c9efc	mov	w1, #0x0
00000000001c9f00	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000001c9f04	bl	__ZN16MoleculeAnalyzer12GetToleranceEv
00000000001c9f08	fadd	d0, d0, d0
00000000001c9f0c	str	q0, [sp, #0x10]
00000000001c9f10	dup.2d	v0, v0[0]
00000000001c9f14	ldp	q1, q2, [x29, #-0x90]
00000000001c9f18	fsub.2d	v1, v1, v0
00000000001c9f1c	fadd.2d	v0, v0, v2
00000000001c9f20	stp	q1, q0, [x29, #-0x90]
00000000001c9f24	ldr	x8, [x20]
00000000001c9f28	ldr	x21, [x8, #0x2b0]
00000000001c9f2c	ldr	x0, [x8, #0x8]
00000000001c9f30	ldr	x8, [x0]
00000000001c9f34	ldr	x9, [x8, #0x70]
00000000001c9f38	add	x8, sp, #0x40
00000000001c9f3c	blr	x9
00000000001c9f40	add	x8, sp, #0x90
00000000001c9f44	add	x1, sp, #0x40
00000000001c9f48	mov	x0, x21
00000000001c9f4c	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
00000000001c9f50	ldr	x0, [x20]
00000000001c9f54	add	x8, sp, #0x40
00000000001c9f58	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000001c9f5c	ldp	q0, q1, [sp, #0x90]
00000000001c9f60	ldp	q2, q3, [sp, #0x40]
00000000001c9f64	fcmgt.2d	v4, v0, v2
00000000001c9f68	bit.16b	v2, v0, v4
00000000001c9f6c	fcmgt.2d	v0, v3, v1
00000000001c9f70	bsl.16b	v0, v1, v3
00000000001c9f74	fcmgt.2d	v1, v0, v2
00000000001c9f78	bif.16b	v0, v2, v1
00000000001c9f7c	stp	q2, q0, [sp, #0x90]
00000000001c9f80	str	q0, [sp]
00000000001c9f84	mov	d0, v2[1]
00000000001c9f88	ldr	q1, [sp, #0x10]
00000000001c9f8c	fadd	d0, d1, d0
00000000001c9f90	stp	q2, q0, [sp, #0x20]
00000000001c9f94	fadd	d8, d1, d2
00000000001c9f98	ldr	x0, [x20]
00000000001c9f9c	add	x8, sp, #0x40
00000000001c9fa0	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
00000000001c9fa4	ldr	d0, [sp, #0x50]
00000000001c9fa8	fsub	d1, d0, d8
00000000001c9fac	ldur	d0, [x29, #-0x80]
00000000001c9fb0	ldur	d2, [x29, #-0x90]
00000000001c9fb4	fsub	d0, d0, d2
00000000001c9fb8	fdiv	d1, d1, d0
00000000001c9fbc	fcvtzs	w8, d1
00000000001c9fc0	cmp	w8, #0x1
00000000001c9fc4	b.lt	0x1ca098
00000000001c9fc8	mov	w21, #0x0
00000000001c9fcc	ldur	d1, [x29, #-0x78]
00000000001c9fd0	ldur	d2, [x29, #-0x88]
00000000001c9fd4	fsub	d1, d1, d2
00000000001c9fd8	fmov	d2, #0.25000000
00000000001c9fdc	fmul	d9, d1, d2
00000000001c9fe0	fmul	d10, d0, d2
00000000001c9fe4	lsl	w22, w8, #2
00000000001c9fe8	ldr	q0, [sp, #0x20]
00000000001c9fec	ldr	q2, [sp]
00000000001c9ff0	fsub.2d	v0, v2, v0
00000000001c9ff4	mov	d0, v0[1]
00000000001c9ff8	ldr	q2, [sp, #0x10]
00000000001c9ffc	fsub	d0, d0, d2
00000000001ca000	fdiv	d0, d0, d1
00000000001ca004	fcvtzs	w8, d0
00000000001ca008	cmp	w8, #0x1
00000000001ca00c	csinc	w8, w8, wzr, gt
00000000001ca010	lsl	w8, w8, #2
00000000001ca014	cmp	w8, #0x1
00000000001ca018	csinc	w23, w8, wzr, hi
00000000001ca01c	cmp	w22, #0x1
00000000001ca020	csinc	w24, w22, wzr, gt
00000000001ca024	mov	w25, #0x1
00000000001ca028	mov	w26, #0x0
00000000001ca02c	scvtf	d0, w21
00000000001ca030	fmadd	d0, d0, d10, d8
00000000001ca034	str	q0, [sp, #0x20]
00000000001ca038	scvtf	d0, w26
00000000001ca03c	ldp	q3, q1, [sp, #0x20]
00000000001ca040	fmadd	d0, d0, d9, d1
00000000001ca044	stp	d3, d0, [x19]
00000000001ca048	ldp	q2, q1, [x29, #-0x90]
00000000001ca04c	fsub.2d	v1, v1, v2
00000000001ca050	mov.16b	v2, v3
00000000001ca054	mov.d	v2[1], v0[0]
00000000001ca058	fadd.2d	v0, v2, v1
00000000001ca05c	str	q0, [x19, #0x10]
00000000001ca060	mov	x0, x20
00000000001ca064	mov	x1, x19
00000000001ca068	bl	__ZNK19SpatialObjectPlacer20CollidesWithExistingERKN2cs12RectTemplateIdEE
00000000001ca06c	tbz	w0, #0x0, 0x1ca094
00000000001ca070	add	w26, w26, #0x1
00000000001ca074	cmp	w23, w26
00000000001ca078	b.ne	0x1ca038
00000000001ca07c	add	w21, w21, #0x1
00000000001ca080	cmp	w21, w22
00000000001ca084	cset	w25, lt
00000000001ca088	cmp	w21, w24
00000000001ca08c	b.ne	0x1ca028
00000000001ca090	b	0x1ca098
00000000001ca094	tbnz	w25, #0x0, 0x1ca144
00000000001ca098	mov	x0, x20
00000000001ca09c	bl	__ZNK19SpatialObjectPlacer20FindBottomMostObjectEv
00000000001ca0a0	ldr	x8, [x0]
00000000001ca0a4	ldr	x9, [x8, #0x1d0]
00000000001ca0a8	add	x8, sp, #0x40
00000000001ca0ac	blr	x9
00000000001ca0b0	ldr	d1, [sp, #0x50]
00000000001ca0b4	fmov	d0, #0.50000000
00000000001ca0b8	ldr	q2, [sp, #0x10]
00000000001ca0bc	fmul	d2, d2, d0
00000000001ca0c0	fadd	d1, d2, d1
00000000001ca0c4	ldr	q4, [sp, #0x30]
00000000001ca0c8	stp	d1, d4, [x19]
00000000001ca0cc	ldp	q3, q2, [x29, #-0x90]
00000000001ca0d0	mov.d	v1[1], v4[0]
00000000001ca0d4	fsub.2d	v2, v2, v3
00000000001ca0d8	fadd.2d	v1, v1, v2
00000000001ca0dc	str	q1, [x19, #0x10]
00000000001ca0e0	ldr	x8, [x20]
00000000001ca0e4	ldr	x8, [x8, #0x8]
00000000001ca0e8	ldrb	w9, [x8, #0x218]
00000000001ca0ec	cbz	w9, 0x1ca114
00000000001ca0f0	mov	d2, v1[1]
00000000001ca0f4	fadd	d2, d4, d2
00000000001ca0f8	fmul	d0, d2, d0
00000000001ca0fc	stp	d0, d1, [sp, #0x40]
00000000001ca100	str	xzr, [sp, #0x50]
00000000001ca104	add	x1, sp, #0x40
00000000001ca108	mov	x0, x8
00000000001ca10c	bl	__ZN12DocumentBase11ExpandToFitERKN2cs15PointTemplate3DIdEE
00000000001ca110	b	0x1ca144
00000000001ca114	add	x0, sp, #0x40
00000000001ca118	mov	x1, x8
00000000001ca11c	bl	__ZN28DocumentPageLayoutCalculatorC1ER12DocumentBase
00000000001ca120	ldr	d0, [sp, #0x58]
00000000001ca124	ldr	d1, [x19, #0x10]
00000000001ca128	ldr	d2, [x19]
00000000001ca12c	fsub	d1, d1, d2
00000000001ca130	fadd	d0, d0, d1
00000000001ca134	add	x0, sp, #0x40
00000000001ca138	bl	__ZN28DocumentPageLayoutCalculator17SetDocumentHeightEd
00000000001ca13c	add	x0, sp, #0x40
00000000001ca140	bl	__ZNK28DocumentPageLayoutCalculator15ApplyToDocumentEv
00000000001ca144	ldp	x29, x30, [sp, #0x140]
00000000001ca148	ldp	x20, x19, [sp, #0x130]
00000000001ca14c	ldp	x22, x21, [sp, #0x120]
00000000001ca150	ldp	x24, x23, [sp, #0x110]
00000000001ca154	ldp	x26, x25, [sp, #0x100]
00000000001ca158	ldp	x28, x27, [sp, #0xf0]
00000000001ca15c	ldp	d9, d8, [sp, #0xe0]
00000000001ca160	ldp	d11, d10, [sp, #0xd0]
00000000001ca164	add	sp, sp, #0x150
00000000001ca168	ret
```

### `SpatialObjectPlacer::PlaceObjectsAtFreeSpot(CDObjectSet<CDObject>&)`

- **符号原名**：`__ZN19SpatialObjectPlacer22PlaceObjectsAtFreeSpotER11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：154 行

```asm
00000000001c9a74	sub	sp, sp, #0xe0
00000000001c9a78	stp	x22, x21, [sp, #0xb0]
00000000001c9a7c	stp	x20, x19, [sp, #0xc0]
00000000001c9a80	stp	x29, x30, [sp, #0xd0]
00000000001c9a84	add	x29, sp, #0xd0
00000000001c9a88	ldr	x8, [x1, #0x10]
00000000001c9a8c	cbz	x8, 0x1c9bf4
00000000001c9a90	mov	x20, x1
00000000001c9a94	mov	x19, x0
00000000001c9a98	add	x0, x0, #0x8
00000000001c9a9c	cmp	x0, x1
00000000001c9aa0	b.eq	0x1c9ab0
00000000001c9aa4	mov	x2, x20
00000000001c9aa8	ldr	x1, [x2], #0x8
00000000001c9aac	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000001c9ab0	ldr	x8, [x19]
00000000001c9ab4	ldr	x1, [x8, #0x8]
00000000001c9ab8	sub	x0, x29, #0x38
00000000001c9abc	bl	__ZN12UndoResetterC1EP12DocumentBase
00000000001c9ac0	sub	x8, x29, #0x60
00000000001c9ac4	mov	x0, x20
00000000001c9ac8	mov	w1, #0x0
00000000001c9acc	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000001c9ad0	sub	x1, x29, #0x60
00000000001c9ad4	mov	x0, x19
00000000001c9ad8	bl	__ZNK19SpatialObjectPlacer20CollidesWithExistingERKN2cs12RectTemplateIdEE
00000000001c9adc	cbz	w0, 0x1c9bd8
00000000001c9ae0	ldr	x8, [x19]
00000000001c9ae4	ldr	x21, [x8, #0x2b0]
00000000001c9ae8	ldr	x0, [x8, #0x8]
00000000001c9aec	ldr	x8, [x0]
00000000001c9af0	ldr	x9, [x8, #0x70]
00000000001c9af4	mov	x8, sp
00000000001c9af8	blr	x9
00000000001c9afc	add	x8, sp, #0x50
00000000001c9b00	mov	x1, sp
00000000001c9b04	mov	x0, x21
00000000001c9b08	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
00000000001c9b0c	ldr	x0, [x19]
00000000001c9b10	mov	x8, sp
00000000001c9b14	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000001c9b18	ldp	q0, q1, [sp, #0x50]
00000000001c9b1c	ldp	q2, q3, [sp]
00000000001c9b20	fcmgt.2d	v4, v0, v2
00000000001c9b24	bif.16b	v0, v2, v4
00000000001c9b28	fcmgt.2d	v2, v3, v1
00000000001c9b2c	bif.16b	v1, v3, v2
00000000001c9b30	fcmgt.2d	v2, v1, v0
00000000001c9b34	bif.16b	v1, v0, v2
00000000001c9b38	stp	q0, q1, [sp, #0x50]
00000000001c9b3c	add	x8, sp, #0x30
00000000001c9b40	mov	x0, x19
00000000001c9b44	bl	__ZNK19SpatialObjectPlacer12FindFreeSpotEv
00000000001c9b48	mov	x8, #0x3ff0000000000000
00000000001c9b4c	stp	x8, xzr, [sp]
00000000001c9b50	stp	xzr, x8, [sp, #0x10]
00000000001c9b54	ldp	q0, q1, [x29, #-0x60]
00000000001c9b58	fadd.2d	v0, v0, v1
00000000001c9b5c	fmov.2d	v1, #0.50000000
00000000001c9b60	fmul.2d	v0, v0, v1
00000000001c9b64	movi.2d	v2, #0000000000000000
00000000001c9b68	fsub.2d	v0, v2, v0
00000000001c9b6c	ldp	q2, q3, [sp, #0x30]
00000000001c9b70	fadd.2d	v2, v2, v3
00000000001c9b74	fmul.2d	v1, v2, v1
00000000001c9b78	fadd.2d	v0, v0, v1
00000000001c9b7c	ext.16b	v0, v0, v0, #0x8
00000000001c9b80	str	q0, [sp, #0x20]
00000000001c9b84	mov	x0, sp
00000000001c9b88	mov	x1, x20
00000000001c9b8c	mov	w2, #0x1
00000000001c9b90	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000001c9b94	ldr	x8, [x19]
00000000001c9b98	ldr	x19, [x8, #0x8]
00000000001c9b9c	mov	x0, x19
00000000001c9ba0	bl	__ZNK12DocumentBase11LassoedOnlyEv
00000000001c9ba4	mov	x1, x0
00000000001c9ba8	ldr	x8, [x19]
00000000001c9bac	ldr	x8, [x8, #0x218]
00000000001c9bb0	mov	x0, x19
00000000001c9bb4	blr	x8
00000000001c9bb8	ldr	x8, [x19]
00000000001c9bbc	ldr	x8, [x8, #0x38]
00000000001c9bc0	mov	x0, x19
00000000001c9bc4	blr	x8
00000000001c9bc8	ldr	x8, [x19]
00000000001c9bcc	ldr	x8, [x8, #0x120]
00000000001c9bd0	mov	x0, x19
00000000001c9bd4	blr	x8
00000000001c9bd8	sub	x0, x29, #0x38
00000000001c9bdc	bl	__ZN12UndoResetterD1Ev
00000000001c9be0	ldp	x29, x30, [sp, #0xd0]
00000000001c9be4	ldp	x20, x19, [sp, #0xc0]
00000000001c9be8	ldp	x22, x21, [sp, #0xb0]
00000000001c9bec	add	sp, sp, #0xe0
00000000001c9bf0	ret
00000000001c9bf4	mov	w0, #0x20
00000000001c9bf8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001c9bfc	mov	x19, x0
00000000001c9c00	adrp	x1, 1108 ; 0x61d000
00000000001c9c04	add	x1, x1, #0xcc5 ; literal pool for: "newObjects.size() > 0"
00000000001c9c08	mov	x0, sp
00000000001c9c0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c9c10	adrp	x1, 1108 ; 0x61d000
00000000001c9c14	add	x1, x1, #0xcdb ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SpatialObjectPlacer.cpp"
00000000001c9c18	sub	x0, x29, #0x60
00000000001c9c1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c9c20	mov	w21, #0x1
00000000001c9c24	mov	x1, sp
00000000001c9c28	sub	x2, x29, #0x60
00000000001c9c2c	mov	x0, x19
00000000001c9c30	mov	w3, #0x20
00000000001c9c34	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001c9c38	mov	w21, #0x0
00000000001c9c3c	adrp	x1, 1201 ; 0x67a000
00000000001c9c40	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001c9c44	adrp	x2, 1200 ; 0x679000
00000000001c9c48	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001c9c4c	mov	x0, x19
00000000001c9c50	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001c9c54	brk	#0x1
00000000001c9c58	mov	x20, x0
00000000001c9c5c	ldursb	w8, [x29, #-0x49]
00000000001c9c60	tbz	w8, #0x1f, 0x1c9c6c
00000000001c9c64	ldur	x0, [x29, #-0x60]
00000000001c9c68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c9c6c	ldrsb	w8, [sp, #0x17]
00000000001c9c70	tbz	w8, #0x1f, 0x1c9c84
00000000001c9c74	ldr	x0, [sp]
00000000001c9c78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c9c7c	tbnz	w21, #0x0, 0x1c9cb4
00000000001c9c80	b	0x1c9cd4
00000000001c9c84	cbnz	w21, 0x1c9cb4
00000000001c9c88	b	0x1c9cd4
00000000001c9c8c	mov	x20, x0
00000000001c9c90	ldrsb	w8, [sp, #0x17]
00000000001c9c94	tbz	w8, #0x1f, 0x1c9cb4
00000000001c9c98	ldr	x0, [sp]
00000000001c9c9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c9ca0	b	0x1c9cb4
00000000001c9ca4	b	0x1c9cc8
00000000001c9ca8	b	0x1c9cc8
00000000001c9cac	b	0x1c9cc8
00000000001c9cb0	mov	x20, x0
00000000001c9cb4	mov	x0, x19
00000000001c9cb8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001c9cbc	b	0x1c9cd4
00000000001c9cc0	b	0x1c9cc8
00000000001c9cc4	b	0x1c9cc8
00000000001c9cc8	mov	x20, x0
00000000001c9ccc	sub	x0, x29, #0x38
00000000001c9cd0	bl	__ZN12UndoResetterD1Ev
00000000001c9cd4	mov	x0, x20
00000000001c9cd8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SpatialObjectPlacer::FindBottomMostObject() const`

- **符号原名**：`__ZNK19SpatialObjectPlacer20FindBottomMostObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：129 行

```asm
00000000001ca16c	stp	d9, d8, [sp, #-0x50]!
00000000001ca170	stp	x28, x27, [sp, #0x10]
00000000001ca174	stp	x22, x21, [sp, #0x20]
00000000001ca178	stp	x20, x19, [sp, #0x30]
00000000001ca17c	stp	x29, x30, [sp, #0x40]
00000000001ca180	add	x29, sp, #0x40
00000000001ca184	sub	sp, sp, #0x2d0
00000000001ca188	mov	x19, x0
00000000001ca18c	mov	x20, x0
00000000001ca190	ldr	x21, [x20], #0x8
00000000001ca194	add	x0, x21, #0x518
00000000001ca198	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
00000000001ca19c	ldr	x1, [x21, #0x580]
00000000001ca1a0	sub	x0, x29, #0x98
00000000001ca1a4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001ca1a8	sub	x0, x29, #0x98
00000000001ca1ac	mov	x1, x20
00000000001ca1b0	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000001ca1b4	ldr	x1, [x19]
00000000001ca1b8	add	x0, sp, #0x20
00000000001ca1bc	sub	x2, x29, #0x98
00000000001ca1c0	mov	w3, #0x0
00000000001ca1c4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001ca1c8	add	x0, sp, #0x20
00000000001ca1cc	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
00000000001ca1d0	ldr	x1, [sp, #0xc0]
00000000001ca1d4	add	x19, sp, #0x8
00000000001ca1d8	add	x0, sp, #0x8
00000000001ca1dc	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001ca1e0	ldr	x20, [sp, #0x8]
00000000001ca1e4	add	x19, x19, #0x8
00000000001ca1e8	cmp	x20, x19
00000000001ca1ec	b.eq	0x1ca238
00000000001ca1f0	ldr	x8, [x20, #0x20]
00000000001ca1f4	add	x1, x8, #0xf0
00000000001ca1f8	sub	x0, x29, #0x98
00000000001ca1fc	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000001ca200	ldr	x9, [x20, #0x8]
00000000001ca204	cbz	x9, 0x1ca218
00000000001ca208	mov	x8, x9
00000000001ca20c	ldr	x9, [x9]
00000000001ca210	cbnz	x9, 0x1ca208
00000000001ca214	b	0x1ca22c
00000000001ca218	ldr	x8, [x20, #0x10]
00000000001ca21c	ldr	x9, [x8]
00000000001ca220	cmp	x9, x20
00000000001ca224	mov	x20, x8
00000000001ca228	b.ne	0x1ca218
00000000001ca22c	mov	x20, x8
00000000001ca230	cmp	x8, x19
00000000001ca234	b.ne	0x1ca1f0
00000000001ca238	ldur	x20, [x29, #-0x98]
00000000001ca23c	sub	x8, x29, #0x98
00000000001ca240	add	x21, x8, #0x8
00000000001ca244	cmp	x20, x21
00000000001ca248	b.eq	0x1ca2c8
00000000001ca24c	mov	x22, x20
00000000001ca250	ldr	x8, [x22, #0x8]
00000000001ca254	mov	x9, x22
00000000001ca258	cbz	x8, 0x1ca26c
00000000001ca25c	mov	x22, x8
00000000001ca260	ldr	x8, [x8]
00000000001ca264	cbnz	x8, 0x1ca25c
00000000001ca268	b	0x1ca280
00000000001ca26c	ldr	x22, [x9, #0x10]
00000000001ca270	ldr	x8, [x22]
00000000001ca274	cmp	x8, x9
00000000001ca278	mov	x9, x22
00000000001ca27c	b.ne	0x1ca26c
00000000001ca280	cmp	x22, x21
00000000001ca284	b.eq	0x1ca2c8
00000000001ca288	ldr	x0, [x22, #0x20]
00000000001ca28c	ldr	x19, [x20, #0x20]
00000000001ca290	ldr	x8, [x0]
00000000001ca294	ldr	x9, [x8, #0x1d0]
00000000001ca298	sub	x8, x29, #0x60
00000000001ca29c	blr	x9
00000000001ca2a0	ldur	d8, [x29, #-0x50]
00000000001ca2a4	ldr	x8, [x19]
00000000001ca2a8	ldr	x9, [x8, #0x1d0]
00000000001ca2ac	sub	x8, x29, #0x80
00000000001ca2b0	mov	x0, x19
00000000001ca2b4	blr	x9
00000000001ca2b8	ldur	d0, [x29, #-0x70]
00000000001ca2bc	fcmp	d8, d0
00000000001ca2c0	csel	x20, x22, x20, gt
00000000001ca2c4	b	0x1ca250
00000000001ca2c8	ldr	x19, [x20, #0x20]
00000000001ca2cc	ldr	x1, [sp, #0x10]
00000000001ca2d0	add	x0, sp, #0x8
00000000001ca2d4	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001ca2d8	adrp	x8, 1205 ; 0x67f000
00000000001ca2dc	add	x8, x8, #0x120
00000000001ca2e0	add	x8, x8, #0x10
00000000001ca2e4	str	x8, [sp, #0x20]
00000000001ca2e8	add	x8, sp, #0x20
00000000001ca2ec	add	x0, x8, #0x238
00000000001ca2f0	ldr	x1, [sp, #0x260]
00000000001ca2f4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001ca2f8	add	x0, sp, #0x20
00000000001ca2fc	bl	__ZN11CdSelectionD2Ev
00000000001ca300	ldur	x1, [x29, #-0x90]
00000000001ca304	sub	x0, x29, #0x98
00000000001ca308	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001ca30c	mov	x0, x19
00000000001ca310	add	sp, sp, #0x2d0
00000000001ca314	ldp	x29, x30, [sp, #0x40]
00000000001ca318	ldp	x20, x19, [sp, #0x30]
00000000001ca31c	ldp	x22, x21, [sp, #0x20]
00000000001ca320	ldp	x28, x27, [sp, #0x10]
00000000001ca324	ldp	d9, d8, [sp], #0x50
00000000001ca328	ret
00000000001ca32c	b	0x1ca330
00000000001ca330	mov	x19, x0
00000000001ca334	b	0x1ca35c
00000000001ca338	mov	x19, x0
00000000001ca33c	b	0x1ca354
00000000001ca340	b	0x1ca344
00000000001ca344	mov	x19, x0
00000000001ca348	ldr	x1, [sp, #0x10]
00000000001ca34c	add	x0, sp, #0x8
00000000001ca350	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001ca354	add	x0, sp, #0x20
00000000001ca358	bl	__ZN14CdSetSelectionD1Ev
00000000001ca35c	ldur	x1, [x29, #-0x90]
00000000001ca360	sub	x0, x29, #0x98
00000000001ca364	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001ca368	mov	x0, x19
00000000001ca36c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SpatialObjectPlacer::CollidesWithExisting(cs::RectTemplate<double> const&) const`

- **符号原名**：`__ZNK19SpatialObjectPlacer20CollidesWithExistingERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
00000000001c9cdc	stp	x28, x27, [sp, #-0x40]!
00000000001c9ce0	stp	x22, x21, [sp, #0x10]
00000000001c9ce4	stp	x20, x19, [sp, #0x20]
00000000001c9ce8	stp	x29, x30, [sp, #0x30]
00000000001c9cec	add	x29, sp, #0x30
00000000001c9cf0	sub	sp, sp, #0x2b0
00000000001c9cf4	mov	x19, x1
00000000001c9cf8	mov	x20, x0
00000000001c9cfc	mov	x21, x0
00000000001c9d00	ldr	x22, [x21], #0x8
00000000001c9d04	add	x0, x22, #0x518
00000000001c9d08	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
00000000001c9d0c	ldr	x1, [x22, #0x580]
00000000001c9d10	sub	x0, x29, #0x68
00000000001c9d14	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001c9d18	sub	x0, x29, #0x68
00000000001c9d1c	mov	x1, x21
00000000001c9d20	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000001c9d24	ldr	x1, [x20]
00000000001c9d28	add	x0, sp, #0x20
00000000001c9d2c	sub	x2, x29, #0x68
00000000001c9d30	mov	w3, #0x0
00000000001c9d34	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001c9d38	add	x0, sp, #0x20
00000000001c9d3c	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
00000000001c9d40	ldr	x1, [sp, #0xc0]
00000000001c9d44	add	x20, sp, #0x8
00000000001c9d48	add	x0, sp, #0x8
00000000001c9d4c	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001c9d50	ldr	x21, [sp, #0x8]
00000000001c9d54	add	x20, x20, #0x8
00000000001c9d58	cmp	x21, x20
00000000001c9d5c	b.eq	0x1c9da8
00000000001c9d60	ldr	x8, [x21, #0x20]
00000000001c9d64	add	x1, x8, #0xf0
00000000001c9d68	sub	x0, x29, #0x68
00000000001c9d6c	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000001c9d70	ldr	x9, [x21, #0x8]
00000000001c9d74	cbz	x9, 0x1c9d88
00000000001c9d78	mov	x8, x9
00000000001c9d7c	ldr	x9, [x9]
00000000001c9d80	cbnz	x9, 0x1c9d78
00000000001c9d84	b	0x1c9d9c
00000000001c9d88	ldr	x8, [x21, #0x10]
00000000001c9d8c	ldr	x9, [x8]
00000000001c9d90	cmp	x9, x21
00000000001c9d94	mov	x21, x8
00000000001c9d98	b.ne	0x1c9d88
00000000001c9d9c	mov	x21, x8
00000000001c9da0	cmp	x8, x20
00000000001c9da4	b.ne	0x1c9d60
00000000001c9da8	ldur	x21, [x29, #-0x68]
00000000001c9dac	sub	x8, x29, #0x68
00000000001c9db0	add	x20, x8, #0x8
00000000001c9db4	cmp	x21, x20
00000000001c9db8	b.eq	0x1c9e1c
00000000001c9dbc	ldr	x0, [x21, #0x20]
00000000001c9dc0	ldr	x8, [x0]
00000000001c9dc4	ldr	x9, [x8, #0x1d0]
00000000001c9dc8	sub	x8, x29, #0x50
00000000001c9dcc	blr	x9
00000000001c9dd0	sub	x0, x29, #0x50
00000000001c9dd4	mov	x1, x19
00000000001c9dd8	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000001c9ddc	tbnz	w0, #0x0, 0x1c9e1c
00000000001c9de0	ldr	x9, [x21, #0x8]
00000000001c9de4	cbz	x9, 0x1c9df8
00000000001c9de8	mov	x8, x9
00000000001c9dec	ldr	x9, [x9]
00000000001c9df0	cbnz	x9, 0x1c9de8
00000000001c9df4	b	0x1c9e0c
00000000001c9df8	ldr	x8, [x21, #0x10]
00000000001c9dfc	ldr	x9, [x8]
00000000001c9e00	cmp	x9, x21
00000000001c9e04	mov	x21, x8
00000000001c9e08	b.ne	0x1c9df8
00000000001c9e0c	mov	x21, x8
00000000001c9e10	cmp	x8, x20
00000000001c9e14	b.ne	0x1c9dbc
00000000001c9e18	mov	x21, x20
00000000001c9e1c	cmp	x21, x20
00000000001c9e20	cset	w19, ne
00000000001c9e24	ldr	x1, [sp, #0x10]
00000000001c9e28	add	x0, sp, #0x8
00000000001c9e2c	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c9e30	adrp	x8, 1206 ; 0x67f000
00000000001c9e34	add	x8, x8, #0x120
00000000001c9e38	add	x8, x8, #0x10
00000000001c9e3c	str	x8, [sp, #0x20]
00000000001c9e40	add	x8, sp, #0x20
00000000001c9e44	add	x0, x8, #0x238
00000000001c9e48	ldr	x1, [sp, #0x260]
00000000001c9e4c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c9e50	add	x0, sp, #0x20
00000000001c9e54	bl	__ZN11CdSelectionD2Ev
00000000001c9e58	ldur	x1, [x29, #-0x60]
00000000001c9e5c	sub	x0, x29, #0x68
00000000001c9e60	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c9e64	mov	x0, x19
00000000001c9e68	add	sp, sp, #0x2b0
00000000001c9e6c	ldp	x29, x30, [sp, #0x30]
00000000001c9e70	ldp	x20, x19, [sp, #0x20]
00000000001c9e74	ldp	x22, x21, [sp, #0x10]
00000000001c9e78	ldp	x28, x27, [sp], #0x40
00000000001c9e7c	ret
00000000001c9e80	b	0x1c9e84
00000000001c9e84	mov	x19, x0
00000000001c9e88	b	0x1c9eb0
00000000001c9e8c	mov	x19, x0
00000000001c9e90	b	0x1c9ea8
00000000001c9e94	b	0x1c9e98
00000000001c9e98	mov	x19, x0
00000000001c9e9c	ldr	x1, [sp, #0x10]
00000000001c9ea0	add	x0, sp, #0x8
00000000001c9ea4	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c9ea8	add	x0, sp, #0x20
00000000001c9eac	bl	__ZN14CdSetSelectionD1Ev
00000000001c9eb0	ldur	x1, [x29, #-0x60]
00000000001c9eb4	sub	x0, x29, #0x68
00000000001c9eb8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001c9ebc	mov	x0, x19
00000000001c9ec0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SpatialObjectPlacer::SpatialObjectPlacer(Page&)`

- **符号原名**：`__ZN19SpatialObjectPlacerC2ER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001c9a4c	str	xzr, [x0, #0x18]
00000000001c9a50	mov	x8, x0
00000000001c9a54	str	xzr, [x8, #0x10]!
00000000001c9a58	stp	x1, x8, [x0]
00000000001c9a5c	ret
```

### `SpatialObjectPlacer::SpatialObjectPlacer(Page&)`

- **符号原名**：`__ZN19SpatialObjectPlacerC1ER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001c9a60	str	xzr, [x0, #0x18]
00000000001c9a64	mov	x8, x0
00000000001c9a68	str	xzr, [x8, #0x10]!
00000000001c9a6c	stp	x1, x8, [x0]
00000000001c9a70	ret
```


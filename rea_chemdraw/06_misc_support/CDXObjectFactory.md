# 类反汇编规范：`CDXObjectFactory`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXObjectFactory::CDXObjectFactory()` | 7 | Medium |
| `CDXObjectFactory::CDXObjectFactory()` | 7 | Medium |
| `CDXObjectFactory::~CDXObjectFactory()` | 13 | Medium |
| `CDXObjectFactory::~CDXObjectFactory()` | 13 | Medium |
| `CDXObjectFactory::~CDXObjectFactory()` | 13 | Medium |
| `CDXObjectFactory::ReadOneObject(CDXDataSource&)` | 49 | Complex |
| `CDXObjectFactory::AllocateObject(int, unsigned short)` | 38 | Complex |
| `CDXObjectFactory::AddFactory(unsigned short, CDXObject* (*)(unsigned short, int))` | 39 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXObjectFactory::ReadOneObject(CDXDataSource&)`

- **符号原名**：`__ZN16CDXObjectFactory13ReadOneObjectER13CDXDataSource`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
000000000069134c	stp	x22, x21, [sp, #-0x30]!
0000000000691350	stp	x20, x19, [sp, #0x10]
0000000000691354	stp	x29, x30, [sp, #0x20]
0000000000691358	add	x29, sp, #0x20
000000000069135c	mov	x21, x1
0000000000691360	mov	x20, x0
0000000000691364	mov	x19, #0x0
0000000000691368	mov	x0, x1
000000000069136c	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000691370	sxth	w22, w0
0000000000691374	tbnz	w22, #0x1f, 0x69139c
0000000000691378	mov	x0, x20
000000000069137c	mov	w1, #0x0
0000000000691380	mov	w2, #0x8000
0000000000691384	bl	__ZN16CDXObjectFactory14AllocateObjectEit
0000000000691388	mov	x19, x0
000000000069138c	and	w2, w22, #0xffff
0000000000691390	mov	x1, x21
0000000000691394	bl	__ZN9CDXObject16ReadOneAttributeER13CDXDataSourcet
0000000000691398	b	0x6913b8
000000000069139c	mov	x0, x21
00000000006913a0	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000006913a4	mov	x1, x0
00000000006913a8	and	w2, w22, #0xffff
00000000006913ac	mov	x0, x20
00000000006913b0	bl	__ZN16CDXObjectFactory14AllocateObjectEit
00000000006913b4	mov	x19, x0
00000000006913b8	mov	x0, x19
00000000006913bc	mov	x1, x21
00000000006913c0	mov	x2, x20
00000000006913c4	bl	__ZN9CDXObject8ReadFromER13CDXDataSourceR16CDXObjectFactory
00000000006913c8	ldr	x8, [x19]
00000000006913cc	ldr	x8, [x8, #0x10]
00000000006913d0	mov	x0, x19
00000000006913d4	blr	x8
00000000006913d8	mov	x0, x19
00000000006913dc	ldp	x29, x30, [sp, #0x20]
00000000006913e0	ldp	x20, x19, [sp, #0x10]
00000000006913e4	ldp	x22, x21, [sp], #0x30
00000000006913e8	ret
00000000006913ec	b	0x6913f0
00000000006913f0	mov	x20, x0
00000000006913f4	cbz	x19, 0x691408
00000000006913f8	ldr	x8, [x19]
00000000006913fc	ldr	x8, [x8, #0x48]
0000000000691400	mov	x0, x19
0000000000691404	blr	x8
0000000000691408	mov	x0, x20
000000000069140c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObjectFactory::AddFactory(unsigned short, CDXObject* (*)(unsigned short, int))`

- **符号原名**：`__ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
0000000000691698	sub	sp, sp, #0x40
000000000069169c	stp	x22, x21, [sp, #0x10]
00000000006916a0	stp	x20, x19, [sp, #0x20]
00000000006916a4	stp	x29, x30, [sp, #0x30]
00000000006916a8	add	x29, sp, #0x30
00000000006916ac	mov	x19, x2
00000000006916b0	mov	x21, x1
00000000006916b4	ldr	x8, [x0, #0x10]!
00000000006916b8	sub	x20, x0, #0x8
00000000006916bc	cbz	x8, 0x691708
00000000006916c0	mov	x22, x0
00000000006916c4	ldrh	w9, [x8, #0x20]
00000000006916c8	add	x10, x8, #0x8
00000000006916cc	cmp	w9, w21
00000000006916d0	csel	x9, x10, x8, lo
00000000006916d4	csel	x22, x22, x8, lo
00000000006916d8	ldr	x8, [x9]
00000000006916dc	cbnz	x8, 0x6916c4
00000000006916e0	cmp	x22, x0
00000000006916e4	b.eq	0x691708
00000000006916e8	ldrh	w8, [x22, #0x20]
00000000006916ec	cmp	w8, w21
00000000006916f0	b.hi	0x691708
00000000006916f4	mov	x0, x20
00000000006916f8	mov	x1, x22
00000000006916fc	bl	__ZNSt3__16__treeINS_12__value_typeItPFP9CDXObjecttiEEENS_19__map_value_compareItS6_NS_4lessItEELb1EEENS_9allocatorIS6_EEE21__remove_node_pointerEPNS_11__tree_nodeIS6_PvEE
0000000000691700	mov	x0, x22
0000000000691704	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000691708	strh	w21, [sp]
000000000069170c	str	x19, [sp, #0x8]
0000000000691710	mov	x1, sp
0000000000691714	mov	x2, sp
0000000000691718	mov	x0, x20
000000000069171c	bl	__ZNSt3__16__treeINS_12__value_typeItPFP9CDXObjecttiEEENS_19__map_value_compareItS6_NS_4lessItEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsItJNS_4pairIKtS5_EEEEENSF_INS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000691720	ldp	x29, x30, [sp, #0x30]
0000000000691724	ldp	x20, x19, [sp, #0x20]
0000000000691728	ldp	x22, x21, [sp, #0x10]
000000000069172c	add	sp, sp, #0x40
0000000000691730	ret
```

### `CDXObjectFactory::AllocateObject(int, unsigned short)`

- **符号原名**：`__ZN16CDXObjectFactory14AllocateObjectEit`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
0000000000691410	stp	x20, x19, [sp, #-0x20]!
0000000000691414	stp	x29, x30, [sp, #0x10]
0000000000691418	add	x29, sp, #0x10
000000000069141c	mov	x19, x2
0000000000691420	mov	x20, x1
0000000000691424	ldr	x9, [x0, #0x10]!
0000000000691428	cbz	x9, 0x691460
000000000069142c	mov	x8, x0
0000000000691430	ldrh	w10, [x9, #0x20]
0000000000691434	add	x11, x9, #0x8
0000000000691438	cmp	w10, w19
000000000069143c	csel	x10, x11, x9, lo
0000000000691440	csel	x8, x8, x9, lo
0000000000691444	ldr	x9, [x10]
0000000000691448	cbnz	x9, 0x691430
000000000069144c	cmp	x8, x0
0000000000691450	b.eq	0x691460
0000000000691454	ldrh	w9, [x8, #0x20]
0000000000691458	cmp	w9, w19
000000000069145c	b.ls	0x691490
0000000000691460	mov	w0, #0x38
0000000000691464	bl	0x889298 ; symbol stub for: __Znwm
0000000000691468	str	w20, [x0, #0x8]
000000000069146c	movi.2d	v0, #0000000000000000
0000000000691470	stp	q0, q0, [x0, #0x10]
0000000000691474	adrp	x8, 836 ; 0x9d5000
0000000000691478	add	x8, x8, #0x348
000000000069147c	str	x8, [x0]
0000000000691480	strh	w19, [x0, #0x30]
0000000000691484	ldp	x29, x30, [sp, #0x10]
0000000000691488	ldp	x20, x19, [sp], #0x20
000000000069148c	ret
0000000000691490	ldr	x2, [x8, #0x28]
0000000000691494	mov	x0, x19
0000000000691498	mov	x1, x20
000000000069149c	ldp	x29, x30, [sp, #0x10]
00000000006914a0	ldp	x20, x19, [sp], #0x20
00000000006914a4	br	x2
```

### `CDXObjectFactory::~CDXObjectFactory()`

- **符号原名**：`__ZN16CDXObjectFactoryD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006912b0	stp	x20, x19, [sp, #-0x20]!
00000000006912b4	stp	x29, x30, [sp, #0x10]
00000000006912b8	add	x29, sp, #0x10
00000000006912bc	mov	x19, x0
00000000006912c0	adrp	x8, 836 ; 0x9d5000
00000000006912c4	add	x8, x8, #0x208
00000000006912c8	str	x8, [x0], #0x8
00000000006912cc	ldr	x1, [x19, #0x10]
00000000006912d0	bl	__ZNSt3__16__treeINS_12__value_typeItPFP9CDXObjecttiEEENS_19__map_value_compareItS6_NS_4lessItEELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000006912d4	mov	x0, x19
00000000006912d8	ldp	x29, x30, [sp, #0x10]
00000000006912dc	ldp	x20, x19, [sp], #0x20
00000000006912e0	ret
```

### `CDXObjectFactory::~CDXObjectFactory()`

- **符号原名**：`__ZN16CDXObjectFactoryD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006912e4	stp	x20, x19, [sp, #-0x20]!
00000000006912e8	stp	x29, x30, [sp, #0x10]
00000000006912ec	add	x29, sp, #0x10
00000000006912f0	mov	x19, x0
00000000006912f4	adrp	x8, 836 ; 0x9d5000
00000000006912f8	add	x8, x8, #0x208
00000000006912fc	str	x8, [x0], #0x8
0000000000691300	ldr	x1, [x19, #0x10]
0000000000691304	bl	__ZNSt3__16__treeINS_12__value_typeItPFP9CDXObjecttiEEENS_19__map_value_compareItS6_NS_4lessItEELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000691308	mov	x0, x19
000000000069130c	ldp	x29, x30, [sp, #0x10]
0000000000691310	ldp	x20, x19, [sp], #0x20
0000000000691314	ret
```

### `CDXObjectFactory::~CDXObjectFactory()`

- **符号原名**：`__ZN16CDXObjectFactoryD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000691318	stp	x20, x19, [sp, #-0x20]!
000000000069131c	stp	x29, x30, [sp, #0x10]
0000000000691320	add	x29, sp, #0x10
0000000000691324	mov	x19, x0
0000000000691328	adrp	x8, 836 ; 0x9d5000
000000000069132c	add	x8, x8, #0x208
0000000000691330	str	x8, [x0], #0x8
0000000000691334	ldr	x1, [x19, #0x10]
0000000000691338	bl	__ZNSt3__16__treeINS_12__value_typeItPFP9CDXObjecttiEEENS_19__map_value_compareItS6_NS_4lessItEELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000069133c	mov	x0, x19
0000000000691340	ldp	x29, x30, [sp, #0x10]
0000000000691344	ldp	x20, x19, [sp], #0x20
0000000000691348	b	0x889280 ; symbol stub for: __ZdlPv
```

### `CDXObjectFactory::CDXObjectFactory()`

- **符号原名**：`__ZN16CDXObjectFactoryC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000691278	mov	x8, x0
000000000069127c	str	xzr, [x8, #0x10]!
0000000000691280	str	xzr, [x0, #0x18]
0000000000691284	adrp	x9, 836 ; 0x9d5000
0000000000691288	add	x9, x9, #0x208
000000000069128c	stp	x9, x8, [x0]
0000000000691290	ret
```

### `CDXObjectFactory::CDXObjectFactory()`

- **符号原名**：`__ZN16CDXObjectFactoryC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000691294	mov	x8, x0
0000000000691298	str	xzr, [x8, #0x10]!
000000000069129c	str	xzr, [x0, #0x18]
00000000006912a0	adrp	x9, 836 ; 0x9d5000
00000000006912a4	add	x9, x9, #0x208
00000000006912a8	stp	x9, x8, [x0]
00000000006912ac	ret
```


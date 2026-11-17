# 类反汇编规范：`CDBasisSet`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDBasisSet::Size() const` | 2 | Trivial/Inline |
| `CDBasisSet::AddBasisObject(CDObject*)` | 48 | Complex |
| `CDBasisSet::AddBasisObjects(CDObjectSet<CDObject> const&)` | 19 | Medium |
| `CDBasisSet::RemoveBasisObject(CDObject*)` | 30 | Medium |
| `CDBasisSet::RemoveBasisObjects(CDObjectSet<CDObject> const&)` | 39 | Complex |
| `CDBasisSet::ReplaceBasisObjects(CDObjectSet<CDObject> const&)` | 49 | Complex |
| `CDBasisSet::EqualBasis(CdSelection const&)` | 70 | Complex |
| `CDBasisSet::BasisWithin(CdSelection const&)` | 35 | Complex |
| `CDBasisSet::UndoBasisObject()` | 18 | Medium |
| `CDBasisSet::~CDBasisSet()` | 13 | Medium |
| `CDBasisSet::~CDBasisSet()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDBasisSet::EqualBasis(CdSelection const&)`

- **符号原名**：`__ZN10CDBasisSet10EqualBasisERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000002101c8	sub	sp, sp, #0x50
00000000002101cc	stp	x24, x23, [sp, #0x10]
00000000002101d0	stp	x22, x21, [sp, #0x20]
00000000002101d4	stp	x20, x19, [sp, #0x30]
00000000002101d8	stp	x29, x30, [sp, #0x40]
00000000002101dc	add	x29, sp, #0x40
00000000002101e0	mov	x19, x1
00000000002101e4	mov	x20, x0
00000000002101e8	ldr	x8, [x0]
00000000002101ec	ldr	x8, [x8, #0x60]
00000000002101f0	blr	x8
00000000002101f4	cbz	w0, 0x2102c8
00000000002101f8	ldr	x8, [x19]
00000000002101fc	ldr	x8, [x8, #0x10]
0000000000210200	mov	x0, x19
0000000000210204	blr	x8
0000000000210208	ldr	x23, [x0]
000000000021020c	ldr	x8, [x19]
0000000000210210	ldr	x8, [x8, #0x10]
0000000000210214	mov	x0, x19
0000000000210218	blr	x8
000000000021021c	add	x8, x0, #0x8
0000000000210220	cmp	x23, x8
0000000000210224	b.eq	0x2102bc
0000000000210228	add	x21, x20, #0x10
000000000021022c	add	x22, x20, #0x18
0000000000210230	ldr	x8, [x23, #0x20]
0000000000210234	str	x8, [sp, #0x8]
0000000000210238	cbz	x8, 0x210258
000000000021023c	add	x1, sp, #0x8
0000000000210240	mov	x0, x21
0000000000210244	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000210248	cmp	x22, x0
000000000021024c	b.ne	0x210270
0000000000210250	ldr	x1, [x23, #0x20]
0000000000210254	b	0x21025c
0000000000210258	mov	x1, #0x0
000000000021025c	ldr	x8, [x20]
0000000000210260	ldr	x8, [x8, #0x50]
0000000000210264	mov	x0, x20
0000000000210268	blr	x8
000000000021026c	tbnz	w0, #0x0, 0x2102c4
0000000000210270	ldr	x8, [x23, #0x8]
0000000000210274	cbz	x8, 0x210288
0000000000210278	mov	x24, x8
000000000021027c	ldr	x8, [x8]
0000000000210280	cbnz	x8, 0x210278
0000000000210284	b	0x21029c
0000000000210288	ldr	x24, [x23, #0x10]
000000000021028c	ldr	x8, [x24]
0000000000210290	cmp	x8, x23
0000000000210294	mov	x23, x24
0000000000210298	b.ne	0x210288
000000000021029c	ldr	x8, [x19]
00000000002102a0	ldr	x8, [x8, #0x10]
00000000002102a4	mov	x0, x19
00000000002102a8	blr	x8
00000000002102ac	add	x8, x0, #0x8
00000000002102b0	mov	x23, x24
00000000002102b4	cmp	x24, x8
00000000002102b8	b.ne	0x210230
00000000002102bc	mov	w0, #0x1
00000000002102c0	b	0x2102c8
00000000002102c4	mov	w0, #0x0
00000000002102c8	ldp	x29, x30, [sp, #0x40]
00000000002102cc	ldp	x20, x19, [sp, #0x30]
00000000002102d0	ldp	x22, x21, [sp, #0x20]
00000000002102d4	ldp	x24, x23, [sp, #0x10]
00000000002102d8	add	sp, sp, #0x50
00000000002102dc	ret
```

### `CDBasisSet::ReplaceBasisObjects(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN10CDBasisSet19ReplaceBasisObjectsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
0000000000210104	sub	sp, sp, #0x40
0000000000210108	stp	x22, x21, [sp, #0x10]
000000000021010c	stp	x20, x19, [sp, #0x20]
0000000000210110	stp	x29, x30, [sp, #0x30]
0000000000210114	add	x29, sp, #0x30
0000000000210118	mov	x19, x1
000000000021011c	mov	x20, x0
0000000000210120	bl	__ZN7CDBasis7SetUndoEv
0000000000210124	mov	x22, x20
0000000000210128	ldr	x1, [x22, #0x18]!
000000000021012c	sub	x21, x22, #0x8
0000000000210130	mov	x0, x21
0000000000210134	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000210138	stp	x22, xzr, [x22, #-0x8]
000000000021013c	str	xzr, [x22, #0x8]
0000000000210140	ldr	x22, [x19], #0x8
0000000000210144	cmp	x22, x19
0000000000210148	b.eq	0x2101b4
000000000021014c	ldr	x1, [x22, #0x20]
0000000000210150	ldr	x8, [x20]
0000000000210154	ldr	x8, [x8, #0x50]
0000000000210158	mov	x0, x20
000000000021015c	blr	x8
0000000000210160	cbz	w0, 0x21017c
0000000000210164	ldr	x8, [x22, #0x20]
0000000000210168	str	x8, [sp, #0x8]
000000000021016c	add	x1, sp, #0x8
0000000000210170	add	x2, sp, #0x8
0000000000210174	mov	x0, x21
0000000000210178	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000021017c	ldr	x9, [x22, #0x8]
0000000000210180	cbz	x9, 0x210194
0000000000210184	mov	x8, x9
0000000000210188	ldr	x9, [x9]
000000000021018c	cbnz	x9, 0x210184
0000000000210190	b	0x2101a8
0000000000210194	ldr	x8, [x22, #0x10]
0000000000210198	ldr	x9, [x8]
000000000021019c	cmp	x9, x22
00000000002101a0	mov	x22, x8
00000000002101a4	b.ne	0x210194
00000000002101a8	mov	x22, x8
00000000002101ac	cmp	x8, x19
00000000002101b0	b.ne	0x21014c
00000000002101b4	ldp	x29, x30, [sp, #0x30]
00000000002101b8	ldp	x20, x19, [sp, #0x20]
00000000002101bc	ldp	x22, x21, [sp, #0x10]
00000000002101c0	add	sp, sp, #0x40
00000000002101c4	ret
```

### `CDBasisSet::AddBasisObject(CDObject*)`

- **符号原名**：`__ZN10CDBasisSet14AddBasisObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000020fe90	sub	sp, sp, #0x40
000000000020fe94	stp	x22, x21, [sp, #0x10]
000000000020fe98	stp	x20, x19, [sp, #0x20]
000000000020fe9c	stp	x29, x30, [sp, #0x30]
000000000020fea0	add	x29, sp, #0x30
000000000020fea4	mov	x19, x1
000000000020fea8	mov	x20, x0
000000000020feac	ldr	x8, [x0]
000000000020feb0	ldr	x8, [x8, #0x50]
000000000020feb4	blr	x8
000000000020feb8	cbz	w0, 0x20ff3c
000000000020febc	mov	x21, x20
000000000020fec0	ldr	x9, [x21, #0x10]!
000000000020fec4	add	x8, x21, #0x8
000000000020fec8	cmp	x9, x8
000000000020fecc	b.eq	0x20ff18
000000000020fed0	ldr	x10, [x9, #0x20]
000000000020fed4	cmp	x10, x19
000000000020fed8	b.eq	0x20ff18
000000000020fedc	ldr	x11, [x9, #0x8]
000000000020fee0	cbz	x11, 0x20fef4
000000000020fee4	mov	x10, x11
000000000020fee8	ldr	x11, [x11]
000000000020feec	cbnz	x11, 0x20fee4
000000000020fef0	b	0x20ff08
000000000020fef4	ldr	x10, [x9, #0x10]
000000000020fef8	ldr	x11, [x10]
000000000020fefc	cmp	x11, x9
000000000020ff00	mov	x9, x10
000000000020ff04	b.ne	0x20fef4
000000000020ff08	mov	x9, x10
000000000020ff0c	cmp	x10, x8
000000000020ff10	b.ne	0x20fed0
000000000020ff14	b	0x20ff20
000000000020ff18	cmp	x9, x8
000000000020ff1c	b.ne	0x20ff3c
000000000020ff20	mov	x0, x20
000000000020ff24	bl	__ZN7CDBasis7SetUndoEv
000000000020ff28	str	x19, [sp, #0x8]
000000000020ff2c	add	x1, sp, #0x8
000000000020ff30	add	x2, sp, #0x8
000000000020ff34	mov	x0, x21
000000000020ff38	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000020ff3c	ldp	x29, x30, [sp, #0x30]
000000000020ff40	ldp	x20, x19, [sp, #0x20]
000000000020ff44	ldp	x22, x21, [sp, #0x10]
000000000020ff48	add	sp, sp, #0x40
000000000020ff4c	ret
```

### `CDBasisSet::RemoveBasisObjects(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN10CDBasisSet18RemoveBasisObjectsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000210068	sub	sp, sp, #0x50
000000000021006c	stp	x22, x21, [sp, #0x20]
0000000000210070	stp	x20, x19, [sp, #0x30]
0000000000210074	stp	x29, x30, [sp, #0x40]
0000000000210078	add	x29, sp, #0x40
000000000021007c	mov	x21, x1
0000000000210080	mov	x19, x0
0000000000210084	add	x20, x0, #0x10
0000000000210088	add	x0, sp, #0x8
000000000021008c	mov	x1, x20
0000000000210090	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000210094	add	x0, sp, #0x8
0000000000210098	mov	x1, x21
000000000021009c	bl	0x573670 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionERKS1_
00000000002100a0	ldr	x8, [sp, #0x18]
00000000002100a4	cbz	x8, 0x2100cc
00000000002100a8	mov	x0, x19
00000000002100ac	bl	__ZN7CDBasis7SetUndoEv
00000000002100b0	add	x1, sp, #0x8
00000000002100b4	mov	x0, x20
00000000002100b8	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000002100bc	ldr	x8, [x19]
00000000002100c0	ldr	x8, [x8, #0x28]
00000000002100c4	mov	x0, x19
00000000002100c8	blr	x8
00000000002100cc	ldr	x1, [sp, #0x10]
00000000002100d0	add	x0, sp, #0x8
00000000002100d4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002100d8	ldp	x29, x30, [sp, #0x40]
00000000002100dc	ldp	x20, x19, [sp, #0x30]
00000000002100e0	ldp	x22, x21, [sp, #0x20]
00000000002100e4	add	sp, sp, #0x50
00000000002100e8	ret
00000000002100ec	mov	x19, x0
00000000002100f0	ldr	x1, [sp, #0x10]
00000000002100f4	add	x0, sp, #0x8
00000000002100f8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002100fc	mov	x0, x19
0000000000210100	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBasisSet::BasisWithin(CdSelection const&)`

- **符号原名**：`__ZN10CDBasisSet11BasisWithinERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000002102e0	stp	x22, x21, [sp, #-0x30]!
00000000002102e4	stp	x20, x19, [sp, #0x10]
00000000002102e8	stp	x29, x30, [sp, #0x20]
00000000002102ec	add	x29, sp, #0x20
00000000002102f0	ldr	x21, [x0, #0x10]
00000000002102f4	add	x20, x0, #0x18
00000000002102f8	cmp	x21, x20
00000000002102fc	b.eq	0x210358
0000000000210300	mov	x19, x1
0000000000210304	ldr	x1, [x21, #0x20]
0000000000210308	ldr	x8, [x19]
000000000021030c	ldr	x8, [x8, #0x68]
0000000000210310	mov	x0, x19
0000000000210314	blr	x8
0000000000210318	cbz	w0, 0x21035c
000000000021031c	ldr	x9, [x21, #0x8]
0000000000210320	cbz	x9, 0x210334
0000000000210324	mov	x8, x9
0000000000210328	ldr	x9, [x9]
000000000021032c	cbnz	x9, 0x210324
0000000000210330	b	0x210348
0000000000210334	ldr	x8, [x21, #0x10]
0000000000210338	ldr	x9, [x8]
000000000021033c	cmp	x9, x21
0000000000210340	mov	x21, x8
0000000000210344	b.ne	0x210334
0000000000210348	mov	x21, x8
000000000021034c	cmp	x8, x20
0000000000210350	b.ne	0x210304
0000000000210354	b	0x21035c
0000000000210358	mov	w0, #0x1
000000000021035c	ldp	x29, x30, [sp, #0x20]
0000000000210360	ldp	x20, x19, [sp, #0x10]
0000000000210364	ldp	x22, x21, [sp], #0x30
0000000000210368	ret
```

### `CDBasisSet::RemoveBasisObject(CDObject*)`

- **符号原名**：`__ZN10CDBasisSet17RemoveBasisObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000020fff0	sub	sp, sp, #0x40
000000000020fff4	stp	x22, x21, [sp, #0x10]
000000000020fff8	stp	x20, x19, [sp, #0x20]
000000000020fffc	stp	x29, x30, [sp, #0x30]
0000000000210000	add	x29, sp, #0x30
0000000000210004	str	x1, [sp, #0x8]
0000000000210008	cbz	x1, 0x210054
000000000021000c	mov	x20, x1
0000000000210010	mov	x19, x0
0000000000210014	add	x21, x0, #0x10
0000000000210018	add	x1, sp, #0x8
000000000021001c	mov	x0, x21
0000000000210020	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000210024	add	x8, x19, #0x18
0000000000210028	cmp	x8, x0
000000000021002c	b.eq	0x210054
0000000000210030	mov	x0, x19
0000000000210034	bl	__ZN7CDBasis7SetUndoEv
0000000000210038	mov	x0, x21
000000000021003c	mov	x1, x20
0000000000210040	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000210044	ldr	x8, [x19]
0000000000210048	ldr	x8, [x8, #0x28]
000000000021004c	mov	x0, x19
0000000000210050	blr	x8
0000000000210054	ldp	x29, x30, [sp, #0x30]
0000000000210058	ldp	x20, x19, [sp, #0x20]
000000000021005c	ldp	x22, x21, [sp, #0x10]
0000000000210060	add	sp, sp, #0x40
0000000000210064	ret
```

### `CDBasisSet::AddBasisObjects(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN10CDBasisSet15AddBasisObjectsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000020ffa4	stp	x20, x19, [sp, #-0x20]!
000000000020ffa8	stp	x29, x30, [sp, #0x10]
000000000020ffac	add	x29, sp, #0x10
000000000020ffb0	mov	x19, x1
000000000020ffb4	ldr	x8, [x0, #0x20]
000000000020ffb8	cbz	x8, 0x20ffd8
000000000020ffbc	add	x20, x0, #0x10
000000000020ffc0	bl	__ZN7CDBasis7SetUndoEv
000000000020ffc4	mov	x0, x20
000000000020ffc8	mov	x1, x19
000000000020ffcc	ldp	x29, x30, [sp, #0x10]
000000000020ffd0	ldp	x20, x19, [sp], #0x20
000000000020ffd4	b	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000020ffd8	ldr	x8, [x0]
000000000020ffdc	ldr	x2, [x8, #0x80]
000000000020ffe0	mov	x1, x19
000000000020ffe4	ldp	x29, x30, [sp, #0x10]
000000000020ffe8	ldp	x20, x19, [sp], #0x20
000000000020ffec	br	x2
```

### `CDBasisSet::UndoBasisObject()`

- **符号原名**：`__ZN10CDBasisSet15UndoBasisObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000210a94	stp	x20, x19, [sp, #-0x20]!
0000000000210a98	stp	x29, x30, [sp, #0x10]
0000000000210a9c	add	x29, sp, #0x10
0000000000210aa0	mov	x20, x0
0000000000210aa4	mov	w0, #0x38
0000000000210aa8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000210aac	mov	x19, x0
0000000000210ab0	mov	x1, x20
0000000000210ab4	bl	__ZN15UndoBasisSetObjC2EP10CDBasisSet
0000000000210ab8	mov	x0, x19
0000000000210abc	ldp	x29, x30, [sp, #0x10]
0000000000210ac0	ldp	x20, x19, [sp], #0x20
0000000000210ac4	ret
0000000000210ac8	mov	x20, x0
0000000000210acc	mov	x0, x19
0000000000210ad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000210ad4	mov	x0, x20
0000000000210ad8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBasisSet::~CDBasisSet()`

- **符号原名**：`__ZN10CDBasisSetD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000210bb0	stp	x20, x19, [sp, #-0x20]!
0000000000210bb4	stp	x29, x30, [sp, #0x10]
0000000000210bb8	add	x29, sp, #0x10
0000000000210bbc	mov	x19, x0
0000000000210bc0	adrp	x8, 1156 ; 0x694000
0000000000210bc4	add	x8, x8, #0x548
0000000000210bc8	str	x8, [x0], #0x10
0000000000210bcc	ldr	x1, [x19, #0x18]
0000000000210bd0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000210bd4	mov	x0, x19
0000000000210bd8	ldp	x29, x30, [sp, #0x10]
0000000000210bdc	ldp	x20, x19, [sp], #0x20
0000000000210be0	ret
```

### `CDBasisSet::~CDBasisSet()`

- **符号原名**：`__ZN10CDBasisSetD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000210be4	stp	x20, x19, [sp, #-0x20]!
0000000000210be8	stp	x29, x30, [sp, #0x10]
0000000000210bec	add	x29, sp, #0x10
0000000000210bf0	mov	x19, x0
0000000000210bf4	adrp	x8, 1156 ; 0x694000
0000000000210bf8	add	x8, x8, #0x548
0000000000210bfc	str	x8, [x0], #0x10
0000000000210c00	ldr	x1, [x19, #0x18]
0000000000210c04	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000210c08	mov	x0, x19
0000000000210c0c	ldp	x29, x30, [sp, #0x10]
0000000000210c10	ldp	x20, x19, [sp], #0x20
0000000000210c14	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`ChemNmrMoleculeImpl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemNmrMoleculeImpl::Add(ChemNmrAtomImpl*, int)` | 40 | Complex |
| `ChemNmrMoleculeImpl::Add(ChemNmrBondImpl*, int)` | 24 | Medium |
| `ChemNmrMoleculeImpl::~ChemNmrMoleculeImpl()` | 65 | Complex |
| `ChemNmrMoleculeImpl::~ChemNmrMoleculeImpl()` | 1 | Trivial/Inline |
| `ChemNmrMoleculeImpl::~ChemNmrMoleculeImpl()` | 5 | Medium |
| `ChemNmrMoleculeImpl::GetAtomById(int) const` | 19 | Medium |
| `ChemNmrMoleculeImpl::GetAtoms() const` | 2 | Trivial/Inline |
| `ChemNmrMoleculeImpl::GetBonds() const` | 2 | Trivial/Inline |
| `ChemNmrMoleculeImpl::GetSproutedAtoms() const` | 2 | Trivial/Inline |
| `ChemNmrMoleculeImpl::GetSproutedAtoms()` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemNmrMoleculeImpl::~ChemNmrMoleculeImpl()`

- **符号原名**：`__ZN19ChemNmrMoleculeImplD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000001428f4	sub	sp, sp, #0x50
00000000001428f8	stp	x24, x23, [sp, #0x10]
00000000001428fc	stp	x22, x21, [sp, #0x20]
0000000000142900	stp	x20, x19, [sp, #0x30]
0000000000142904	stp	x29, x30, [sp, #0x40]
0000000000142908	add	x29, sp, #0x40
000000000014290c	mov	x19, x0
0000000000142910	adrp	x8, 1347 ; 0x685000
0000000000142914	add	x8, x8, #0xf78
0000000000142918	mov	x20, x0
000000000014291c	str	x8, [x20], #0x8
0000000000142920	mov	x0, x20
0000000000142924	bl	__Z26csEraseContainerOfPointersINSt3__13setIPN7ChemNMR4AtomENS2_9PtrIsLessENS0_9allocatorIS4_EEEEEvRT_
0000000000142928	add	x21, x19, #0x20
000000000014292c	mov	x0, x21
0000000000142930	bl	__Z26csEraseContainerOfPointersINSt3__13setIPN7ChemNMR4BondENS2_9PtrIsLessENS0_9allocatorIS4_EEEEEvRT_
0000000000142934	ldr	x22, [x19, #0x70]
0000000000142938	cbz	x22, 0x142998
000000000014293c	add	x23, x22, #0x60
0000000000142940	add	x0, x22, #0x78
0000000000142944	ldr	x1, [x22, #0x80]
0000000000142948	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000014294c	ldr	x1, [x22, #0x68]
0000000000142950	mov	x0, x23
0000000000142954	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000142958	add	x23, x22, #0x30
000000000014295c	add	x0, x22, #0x48
0000000000142960	ldr	x1, [x22, #0x50]
0000000000142964	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000142968	ldr	x1, [x22, #0x38]
000000000014296c	mov	x0, x23
0000000000142970	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000142974	ldr	x0, [x22, #0x18]
0000000000142978	cbz	x0, 0x142984
000000000014297c	str	x0, [x22, #0x20]
0000000000142980	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000142984	str	x22, [sp, #0x8]
0000000000142988	add	x0, sp, #0x8
000000000014298c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000142990	mov	x0, x22
0000000000142994	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000142998	add	x0, x19, #0x78
000000000014299c	ldr	x1, [x19, #0x80]
00000000001429a0	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000001429a4	add	x0, x19, #0x58
00000000001429a8	ldr	x1, [x19, #0x60]
00000000001429ac	bl	__ZNSt3__16__treeINS_12__value_typeIiP15ChemNmrAtomImplEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000001429b0	ldr	x0, [x19, #0x38]
00000000001429b4	cbz	x0, 0x1429c0
00000000001429b8	str	x0, [x19, #0x40]
00000000001429bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001429c0	ldr	x1, [x19, #0x28]
00000000001429c4	mov	x0, x21
00000000001429c8	bl	__ZNSt3__16__treeIPN7ChemNMR4BondENS1_9PtrIsLessENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000001429cc	ldr	x1, [x19, #0x10]
00000000001429d0	mov	x0, x20
00000000001429d4	bl	__ZNSt3__16__treeIPN7ChemNMR4AtomENS1_9PtrIsLessENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000001429d8	mov	x0, x19
00000000001429dc	ldp	x29, x30, [sp, #0x40]
00000000001429e0	ldp	x20, x19, [sp, #0x30]
00000000001429e4	ldp	x22, x21, [sp, #0x20]
00000000001429e8	ldp	x24, x23, [sp, #0x10]
00000000001429ec	add	sp, sp, #0x50
00000000001429f0	ret
00000000001429f4	bl	___clang_call_terminate
```

### `ChemNmrMoleculeImpl::Add(ChemNmrAtomImpl*, int)`

- **符号原名**：`__ZN19ChemNmrMoleculeImpl3AddEP15ChemNmrAtomImpli`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000014273c	sub	sp, sp, #0x50
0000000000142740	stp	x22, x21, [sp, #0x20]
0000000000142744	stp	x20, x19, [sp, #0x30]
0000000000142748	stp	x29, x30, [sp, #0x40]
000000000014274c	add	x29, sp, #0x40
0000000000142750	mov	x21, x2
0000000000142754	mov	x19, x1
0000000000142758	mov	x20, x0
000000000014275c	str	w2, [sp, #0xc]
0000000000142760	add	x0, x0, #0x8
0000000000142764	str	x1, [sp, #0x18]
0000000000142768	add	x1, sp, #0x18
000000000014276c	add	x2, sp, #0x18
0000000000142770	bl	__ZNSt3__16__treeIPN7ChemNMR4AtomENS1_9PtrIsLessENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000142774	ldr	w8, [x20, #0x50]
0000000000142778	tbnz	w21, #0x1f, 0x142790
000000000014277c	cmp	w8, w21
0000000000142780	b.gt	0x14279c
0000000000142784	add	w8, w21, #0x1
0000000000142788	str	w8, [x20, #0x50]
000000000014278c	b	0x14279c
0000000000142790	add	w9, w8, #0x1
0000000000142794	str	w9, [x20, #0x50]
0000000000142798	str	w8, [sp, #0xc]
000000000014279c	add	x0, x20, #0x58
00000000001427a0	add	x8, sp, #0xc
00000000001427a4	str	x8, [sp, #0x18]
00000000001427a8	adrp	x2, 1336 ; 0x67a000
00000000001427ac	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001427b0	add	x1, sp, #0xc
00000000001427b4	add	x3, sp, #0x18
00000000001427b8	add	x4, sp, #0x10
00000000001427bc	bl	__ZNSt3__16__treeINS_12__value_typeIiP15ChemNmrAtomImplEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000001427c0	str	x19, [x0, #0x28]
00000000001427c4	ldr	w0, [sp, #0xc]
00000000001427c8	ldp	x29, x30, [sp, #0x40]
00000000001427cc	ldp	x20, x19, [sp, #0x30]
00000000001427d0	ldp	x22, x21, [sp, #0x20]
00000000001427d4	add	sp, sp, #0x50
00000000001427d8	ret
```

### `ChemNmrMoleculeImpl::Add(ChemNmrBondImpl*, int)`

- **符号原名**：`__ZN19ChemNmrMoleculeImpl3AddEP15ChemNmrBondImpli`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000142890	sub	sp, sp, #0x30
0000000000142894	stp	x20, x19, [sp, #0x10]
0000000000142898	stp	x29, x30, [sp, #0x20]
000000000014289c	add	x29, sp, #0x20
00000000001428a0	mov	x19, x2
00000000001428a4	mov	x20, x0
00000000001428a8	add	x0, x0, #0x20
00000000001428ac	str	x1, [sp, #0x8]
00000000001428b0	add	x1, sp, #0x8
00000000001428b4	add	x2, sp, #0x8
00000000001428b8	bl	__ZNSt3__16__treeIPN7ChemNMR4BondENS1_9PtrIsLessENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000001428bc	ldr	w8, [x20, #0x50]
00000000001428c0	tbnz	w19, #0x1f, 0x1428d0
00000000001428c4	cmp	w8, w19
00000000001428c8	b.le	0x1428d4
00000000001428cc	b	0x1428dc
00000000001428d0	mov	x19, x8
00000000001428d4	add	w8, w19, #0x1
00000000001428d8	str	w8, [x20, #0x50]
00000000001428dc	mov	x0, x19
00000000001428e0	ldp	x29, x30, [sp, #0x20]
00000000001428e4	ldp	x20, x19, [sp, #0x10]
00000000001428e8	add	sp, sp, #0x30
00000000001428ec	ret
```

### `ChemNmrMoleculeImpl::GetAtomById(int) const`

- **符号原名**：`__ZNK19ChemNmrMoleculeImpl11GetAtomByIdEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000142b38	ldr	x9, [x0, #0x60]!
0000000000142b3c	cbz	x9, 0x142b74
0000000000142b40	mov	x8, x0
0000000000142b44	ldr	w10, [x9, #0x20]
0000000000142b48	add	x11, x9, #0x8
0000000000142b4c	cmp	w10, w1
0000000000142b50	csel	x10, x11, x9, lt
0000000000142b54	csel	x8, x8, x9, lt
0000000000142b58	ldr	x9, [x10]
0000000000142b5c	cbnz	x9, 0x142b44
0000000000142b60	cmp	x8, x0
0000000000142b64	b.eq	0x142b74
0000000000142b68	ldr	w9, [x8, #0x20]
0000000000142b6c	cmp	w9, w1
0000000000142b70	b.le	0x142b7c
0000000000142b74	mov	x0, #0x0
0000000000142b78	ret
0000000000142b7c	ldr	x0, [x8, #0x28]
0000000000142b80	ret
```

### `ChemNmrMoleculeImpl::~ChemNmrMoleculeImpl()`

- **符号原名**：`__ZN19ChemNmrMoleculeImplD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000142b24	stp	x29, x30, [sp, #-0x10]!
0000000000142b28	mov	x29, sp
0000000000142b2c	bl	__ZN19ChemNmrMoleculeImplD2Ev
0000000000142b30	ldp	x29, x30, [sp], #0x10
0000000000142b34	b	0x5759a4 ; symbol stub for: __ZdlPv
```


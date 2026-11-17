# 类反汇编规范：`BondTree`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondTree::AddBond(CDBond const&)` | 82 | Complex |
| `BondTree::RemoveBond(CDBond const&)` | 18 | Medium |
| `BondTree::Clear()` | 41 | Complex |
| `BondTree::Invalidate(CDBond const&)` | 26 | Medium |
| `BondTree::CountUniqueBonds()` | 33 | Complex |
| `BondTree::AddInvalidBonds()` | 50 | Complex |
| `BondTree::CountTotalBonds()` | 18 | Medium |
| `BondTree::Contains(CDBond const&)` | 30 | Medium |
| `BondTree::FindNearbyBonds(CDBond const&)` | 28 | Medium |
| `BondTree::FindNearbyBonds(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 71 | Complex |
| `BondTree::~BondTree()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondTree::AddBond(CDBond const&)`

- **符号原名**：`__ZN8BondTree7AddBondERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000002869a8	sub	sp, sp, #0xf0
00000000002869ac	stp	x24, x23, [sp, #0xb0]
00000000002869b0	stp	x22, x21, [sp, #0xc0]
00000000002869b4	stp	x20, x19, [sp, #0xd0]
00000000002869b8	stp	x29, x30, [sp, #0xe0]
00000000002869bc	add	x29, sp, #0xe0
00000000002869c0	mov	x19, x1
00000000002869c4	mov	x21, x0
00000000002869c8	ldr	x0, [x1, #0xf0]
00000000002869cc	ldr	x8, [x0]
00000000002869d0	ldr	x9, [x8, #0x1f8]
00000000002869d4	add	x8, sp, #0x40
00000000002869d8	blr	x9
00000000002869dc	ldr	x0, [x19, #0xf8]
00000000002869e0	ldr	x8, [x0]
00000000002869e4	ldr	x9, [x8, #0x1f8]
00000000002869e8	add	x8, sp, #0x20
00000000002869ec	blr	x9
00000000002869f0	ldr	x0, [x19, #0x70]
00000000002869f4	mov	x8, sp
00000000002869f8	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000002869fc	ldr	q0, [sp, #0x40]
0000000000286a00	str	q0, [sp, #0x60]
0000000000286a04	ldr	d0, [sp, #0x50]
0000000000286a08	str	d0, [sp, #0x70]
0000000000286a0c	ldp	q1, q0, [sp, #0x10]
0000000000286a10	stur	q0, [sp, #0x78]
0000000000286a14	ldr	d0, [sp, #0x30]
0000000000286a18	str	d0, [sp, #0x88]
0000000000286a1c	ldr	q0, [sp]
0000000000286a20	stp	q0, q1, [sp, #0x90]
0000000000286a24	mov	x8, sp
0000000000286a28	add	x0, sp, #0x60
0000000000286a2c	bl	__ZNK12_GLOBAL__N_111TreeIndexer15FindLeafIndicesEv
0000000000286a30	ldp	x20, x22, [sp]
0000000000286a34	cmp	x20, x22
0000000000286a38	b.eq	0x286aa8
0000000000286a3c	add	x23, x21, #0x8
0000000000286a40	ldr	x8, [x20]
0000000000286a44	add	x21, x23, x8, lsl #3
0000000000286a48	ldr	x0, [x21]
0000000000286a4c	cbnz	x0, 0x286a88
0000000000286a50	mov	w0, #0x18
0000000000286a54	bl	0x5759bc ; symbol stub for: __Znwm
0000000000286a58	mov	x1, x0
0000000000286a5c	str	xzr, [x1, #0x10]
0000000000286a60	mov	x8, x1
0000000000286a64	str	xzr, [x8, #0x8]!
0000000000286a68	str	x8, [x1]
0000000000286a6c	str	xzr, [sp, #0x40]
0000000000286a70	mov	x0, x21
0000000000286a74	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
0000000000286a78	add	x0, sp, #0x40
0000000000286a7c	mov	x1, #0x0
0000000000286a80	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
0000000000286a84	ldr	x0, [x21]
0000000000286a88	str	x19, [sp, #0x40]
0000000000286a8c	add	x1, sp, #0x40
0000000000286a90	add	x2, sp, #0x40
0000000000286a94	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000286a98	add	x20, x20, #0x8
0000000000286a9c	cmp	x20, x22
0000000000286aa0	b.ne	0x286a40
0000000000286aa4	ldr	x20, [sp]
0000000000286aa8	cbz	x20, 0x286ab8
0000000000286aac	str	x20, [sp, #0x8]
0000000000286ab0	mov	x0, x20
0000000000286ab4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000286ab8	ldp	x29, x30, [sp, #0xe0]
0000000000286abc	ldp	x20, x19, [sp, #0xd0]
0000000000286ac0	ldp	x22, x21, [sp, #0xc0]
0000000000286ac4	ldp	x24, x23, [sp, #0xb0]
0000000000286ac8	add	sp, sp, #0xf0
0000000000286acc	ret
0000000000286ad0	b	0x286ad4
0000000000286ad4	mov	x19, x0
0000000000286ad8	ldr	x0, [sp]
0000000000286adc	cbz	x0, 0x286ae8
0000000000286ae0	str	x0, [sp, #0x8]
0000000000286ae4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000286ae8	mov	x0, x19
0000000000286aec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondTree::FindNearbyBonds(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN8BondTree15FindNearbyBondsERKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
0000000000286f28	sub	sp, sp, #0xa0
0000000000286f2c	stp	x22, x21, [sp, #0x70]
0000000000286f30	stp	x20, x19, [sp, #0x80]
0000000000286f34	stp	x29, x30, [sp, #0x90]
0000000000286f38	add	x29, sp, #0x90
0000000000286f3c	mov	x20, x2
0000000000286f40	mov	x22, x1
0000000000286f44	mov	x21, x0
0000000000286f48	mov	x19, x8
0000000000286f4c	bl	__ZN8BondTree15AddInvalidBondsEv
0000000000286f50	ldr	x0, [x21]
0000000000286f54	mov	x8, sp
0000000000286f58	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
0000000000286f5c	ldr	q0, [x22]
0000000000286f60	str	q0, [sp, #0x20]
0000000000286f64	ldr	d0, [x22, #0x10]
0000000000286f68	str	d0, [sp, #0x30]
0000000000286f6c	ldr	q0, [x20]
0000000000286f70	stur	q0, [sp, #0x38]
0000000000286f74	ldr	d0, [x20, #0x10]
0000000000286f78	str	d0, [sp, #0x48]
0000000000286f7c	ldp	q0, q1, [sp]
0000000000286f80	stp	q0, q1, [sp, #0x50]
0000000000286f84	mov	x8, sp
0000000000286f88	add	x0, sp, #0x20
0000000000286f8c	bl	__ZNK12_GLOBAL__N_111TreeIndexer15FindLeafIndicesEv
0000000000286f90	str	xzr, [x19, #0x10]
0000000000286f94	mov	x8, x19
0000000000286f98	str	xzr, [x8, #0x8]!
0000000000286f9c	str	x8, [x19]
0000000000286fa0	ldp	x20, x22, [sp]
0000000000286fa4	cmp	x20, x22
0000000000286fa8	b.eq	0x286fe4
0000000000286fac	add	x21, x21, #0x8
0000000000286fb0	ldr	x8, [x20]
0000000000286fb4	cmp	x8, #0x100
0000000000286fb8	b.hs	0x287008
0000000000286fbc	ldr	x1, [x21, x8, lsl #3]
0000000000286fc0	cbz	x1, 0x286fd4
0000000000286fc4	ldr	x8, [x1, #0x10]
0000000000286fc8	cbz	x8, 0x286fd4
0000000000286fcc	mov	x0, x19
0000000000286fd0	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
0000000000286fd4	add	x20, x20, #0x8
0000000000286fd8	cmp	x20, x22
0000000000286fdc	b.ne	0x286fb0
0000000000286fe0	ldr	x20, [sp]
0000000000286fe4	cbz	x20, 0x286ff4
0000000000286fe8	str	x20, [sp, #0x8]
0000000000286fec	mov	x0, x20
0000000000286ff0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000286ff4	ldp	x29, x30, [sp, #0x90]
0000000000286ff8	ldp	x20, x19, [sp, #0x80]
0000000000286ffc	ldp	x22, x21, [sp, #0x70]
0000000000287000	add	sp, sp, #0xa0
0000000000287004	ret
0000000000287008	adrp	x0, 929 ; 0x628000
000000000028700c	add	x0, x0, #0x439 ; literal pool for: "array::at"
0000000000287010	bl	__ZNSt3__120__throw_out_of_rangeB8ue170006EPKc
0000000000287014	brk	#0x1
0000000000287018	b	0x28701c
000000000028701c	mov	x20, x0
0000000000287020	ldr	x1, [x19, #0x8]
0000000000287024	mov	x0, x19
0000000000287028	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000028702c	ldr	x0, [sp]
0000000000287030	cbz	x0, 0x28703c
0000000000287034	str	x0, [sp, #0x8]
0000000000287038	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028703c	mov	x0, x20
0000000000287040	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondTree::AddInvalidBonds()`

- **符号原名**：`__ZN8BondTree15AddInvalidBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
0000000000286d30	stp	x22, x21, [sp, #-0x30]!
0000000000286d34	stp	x20, x19, [sp, #0x10]
0000000000286d38	stp	x29, x30, [sp, #0x20]
0000000000286d3c	add	x29, sp, #0x20
0000000000286d40	mov	x19, x0
0000000000286d44	add	x20, x0, #0x808
0000000000286d48	ldr	x22, [x0, #0x808]
0000000000286d4c	add	x21, x0, #0x810
0000000000286d50	cmp	x22, x21
0000000000286d54	b.eq	0x286dd0
0000000000286d58	ldr	x1, [x22, #0x20]
0000000000286d5c	ldr	x8, [x19]
0000000000286d60	ldp	x9, x8, [x8, #0x38]
0000000000286d64	cmp	x9, x8
0000000000286d68	b.eq	0x286d88
0000000000286d6c	ldr	x10, [x9]
0000000000286d70	cmp	x10, x1
0000000000286d74	b.eq	0x286d88
0000000000286d78	add	x9, x9, #0x8
0000000000286d7c	cmp	x9, x8
0000000000286d80	b.ne	0x286d6c
0000000000286d84	mov	x9, x8
0000000000286d88	cmp	x9, x8
0000000000286d8c	b.eq	0x286d98
0000000000286d90	mov	x0, x19
0000000000286d94	bl	__ZN8BondTree7AddBondERK6CDBond
0000000000286d98	ldr	x9, [x22, #0x8]
0000000000286d9c	cbz	x9, 0x286db0
0000000000286da0	mov	x8, x9
0000000000286da4	ldr	x9, [x9]
0000000000286da8	cbnz	x9, 0x286da0
0000000000286dac	b	0x286dc4
0000000000286db0	ldr	x8, [x22, #0x10]
0000000000286db4	ldr	x9, [x8]
0000000000286db8	cmp	x9, x22
0000000000286dbc	mov	x22, x8
0000000000286dc0	b.ne	0x286db0
0000000000286dc4	mov	x22, x8
0000000000286dc8	cmp	x8, x21
0000000000286dcc	b.ne	0x286d58
0000000000286dd0	ldr	x1, [x19, #0x810]
0000000000286dd4	mov	x0, x20
0000000000286dd8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000286ddc	str	x21, [x19, #0x808]
0000000000286de0	movi.2d	v0, #0000000000000000
0000000000286de4	str	q0, [x19, #0x810]
0000000000286de8	ldp	x29, x30, [sp, #0x20]
0000000000286dec	ldp	x20, x19, [sp, #0x10]
0000000000286df0	ldp	x22, x21, [sp], #0x30
0000000000286df4	ret
```

### `BondTree::Clear()`

- **符号原名**：`__ZN8BondTree5ClearEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000286ba0	stp	x28, x27, [sp, #-0x40]!
0000000000286ba4	stp	x22, x21, [sp, #0x10]
0000000000286ba8	stp	x20, x19, [sp, #0x20]
0000000000286bac	stp	x29, x30, [sp, #0x30]
0000000000286bb0	add	x29, sp, #0x30
0000000000286bb4	sub	sp, sp, #0x800
0000000000286bb8	mov	x19, x0
0000000000286bbc	mov	x20, sp
0000000000286bc0	mov	x0, sp
0000000000286bc4	mov	w1, #0x800
0000000000286bc8	bl	0x575b84 ; symbol stub for: _bzero
0000000000286bcc	mov	x21, #0x0
0000000000286bd0	add	x22, x19, #0x8
0000000000286bd4	add	x0, x22, x21
0000000000286bd8	ldr	x1, [x20, x21]
0000000000286bdc	str	xzr, [x20, x21]
0000000000286be0	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
0000000000286be4	add	x21, x21, #0x8
0000000000286be8	cmp	x21, #0x800
0000000000286bec	b.ne	0x286bd4
0000000000286bf0	mov	w20, #0x7f8
0000000000286bf4	mov	x21, sp
0000000000286bf8	add	x0, x21, x20
0000000000286bfc	mov	x1, #0x0
0000000000286c00	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
0000000000286c04	sub	x20, x20, #0x8
0000000000286c08	cmn	x20, #0x8
0000000000286c0c	b.ne	0x286bf8
0000000000286c10	add	x0, x19, #0x808
0000000000286c14	add	x20, x19, #0x810
0000000000286c18	ldr	x1, [x19, #0x810]
0000000000286c1c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000286c20	str	x20, [x19, #0x808]
0000000000286c24	str	xzr, [x19, #0x818]
0000000000286c28	str	xzr, [x19, #0x810]
0000000000286c2c	add	sp, sp, #0x800
0000000000286c30	ldp	x29, x30, [sp, #0x30]
0000000000286c34	ldp	x20, x19, [sp, #0x20]
0000000000286c38	ldp	x22, x21, [sp, #0x10]
0000000000286c3c	ldp	x28, x27, [sp], #0x40
0000000000286c40	ret
```

### `BondTree::CountUniqueBonds()`

- **符号原名**：`__ZN8BondTree16CountUniqueBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000286cac	sub	sp, sp, #0x40
0000000000286cb0	stp	x20, x19, [sp, #0x20]
0000000000286cb4	stp	x29, x30, [sp, #0x30]
0000000000286cb8	add	x29, sp, #0x30
0000000000286cbc	mov	x19, x0
0000000000286cc0	bl	__ZN8BondTree15AddInvalidBondsEv
0000000000286cc4	mov	x20, #0x0
0000000000286cc8	add	x8, sp, #0x8
0000000000286ccc	stp	xzr, xzr, [sp, #0x10]
0000000000286cd0	add	x8, x8, #0x8
0000000000286cd4	str	x8, [sp, #0x8]
0000000000286cd8	add	x19, x19, #0x8
0000000000286cdc	ldr	x1, [x19, x20]
0000000000286ce0	cbz	x1, 0x286cec
0000000000286ce4	add	x0, sp, #0x8
0000000000286ce8	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
0000000000286cec	add	x20, x20, #0x8
0000000000286cf0	cmp	x20, #0x800
0000000000286cf4	b.ne	0x286cdc
0000000000286cf8	ldp	x1, x19, [sp, #0x10]
0000000000286cfc	add	x0, sp, #0x8
0000000000286d00	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000286d04	mov	x0, x19
0000000000286d08	ldp	x29, x30, [sp, #0x30]
0000000000286d0c	ldp	x20, x19, [sp, #0x20]
0000000000286d10	add	sp, sp, #0x40
0000000000286d14	ret
0000000000286d18	mov	x19, x0
0000000000286d1c	ldr	x1, [sp, #0x10]
0000000000286d20	add	x0, sp, #0x8
0000000000286d24	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000286d28	mov	x0, x19
0000000000286d2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondTree::Contains(CDBond const&)`

- **符号原名**：`__ZN8BondTree8ContainsERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000286e40	sub	sp, sp, #0x40
0000000000286e44	stp	x22, x21, [sp, #0x10]
0000000000286e48	stp	x20, x19, [sp, #0x20]
0000000000286e4c	stp	x29, x30, [sp, #0x30]
0000000000286e50	add	x29, sp, #0x30
0000000000286e54	mov	x19, x1
0000000000286e58	mov	x20, x0
0000000000286e5c	bl	__ZN8BondTree15AddInvalidBondsEv
0000000000286e60	mov	x21, #0x0
0000000000286e64	add	x22, x20, #0x8
0000000000286e68	ldr	x20, [x22, x21]
0000000000286e6c	cbz	x20, 0x286e8c
0000000000286e70	str	x19, [sp, #0x8]
0000000000286e74	add	x1, sp, #0x8
0000000000286e78	mov	x0, x20
0000000000286e7c	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000286e80	add	x8, x20, #0x8
0000000000286e84	cmp	x8, x0
0000000000286e88	b.ne	0x286ea0
0000000000286e8c	add	x21, x21, #0x8
0000000000286e90	cmp	x21, #0x800
0000000000286e94	b.ne	0x286e68
0000000000286e98	mov	w0, #0x0
0000000000286e9c	b	0x286ea4
0000000000286ea0	mov	w0, #0x1
0000000000286ea4	ldp	x29, x30, [sp, #0x30]
0000000000286ea8	ldp	x20, x19, [sp, #0x20]
0000000000286eac	ldp	x22, x21, [sp, #0x10]
0000000000286eb0	add	sp, sp, #0x40
0000000000286eb4	ret
```

### `BondTree::FindNearbyBonds(CDBond const&)`

- **符号原名**：`__ZN8BondTree15FindNearbyBondsERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000286eb8	sub	sp, sp, #0x60
0000000000286ebc	stp	x22, x21, [sp, #0x30]
0000000000286ec0	stp	x20, x19, [sp, #0x40]
0000000000286ec4	stp	x29, x30, [sp, #0x50]
0000000000286ec8	add	x29, sp, #0x50
0000000000286ecc	mov	x19, x1
0000000000286ed0	mov	x20, x0
0000000000286ed4	mov	x21, x8
0000000000286ed8	ldr	x0, [x1, #0xf0]
0000000000286edc	ldr	x8, [x0]
0000000000286ee0	ldr	x9, [x8, #0x1f8]
0000000000286ee4	add	x8, sp, #0x18
0000000000286ee8	blr	x9
0000000000286eec	ldr	x0, [x19, #0xf8]
0000000000286ef0	ldr	x8, [x0]
0000000000286ef4	ldr	x9, [x8, #0x1f8]
0000000000286ef8	mov	x8, sp
0000000000286efc	blr	x9
0000000000286f00	add	x1, sp, #0x18
0000000000286f04	mov	x2, sp
0000000000286f08	mov	x8, x21
0000000000286f0c	mov	x0, x20
0000000000286f10	bl	__ZN8BondTree15FindNearbyBondsERKN2cs15PointTemplate3DIdEES4_
0000000000286f14	ldp	x29, x30, [sp, #0x50]
0000000000286f18	ldp	x20, x19, [sp, #0x40]
0000000000286f1c	ldp	x22, x21, [sp, #0x30]
0000000000286f20	add	sp, sp, #0x60
0000000000286f24	ret
```

### `BondTree::Invalidate(CDBond const&)`

- **符号原名**：`__ZN8BondTree10InvalidateERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000286c44	sub	sp, sp, #0x40
0000000000286c48	stp	x22, x21, [sp, #0x10]
0000000000286c4c	stp	x20, x19, [sp, #0x20]
0000000000286c50	stp	x29, x30, [sp, #0x30]
0000000000286c54	add	x29, sp, #0x30
0000000000286c58	mov	x20, x1
0000000000286c5c	mov	x21, #0x0
0000000000286c60	add	x22, x0, #0x8
0000000000286c64	add	x19, x0, #0x808
0000000000286c68	ldr	x0, [x22, x21]
0000000000286c6c	cbz	x0, 0x286c78
0000000000286c70	mov	x1, x20
0000000000286c74	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000286c78	add	x21, x21, #0x8
0000000000286c7c	cmp	x21, #0x800
0000000000286c80	b.ne	0x286c68
0000000000286c84	str	x20, [sp, #0x8]
0000000000286c88	add	x1, sp, #0x8
0000000000286c8c	add	x2, sp, #0x8
0000000000286c90	mov	x0, x19
0000000000286c94	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000286c98	ldp	x29, x30, [sp, #0x30]
0000000000286c9c	ldp	x20, x19, [sp, #0x20]
0000000000286ca0	ldp	x22, x21, [sp, #0x10]
0000000000286ca4	add	sp, sp, #0x40
0000000000286ca8	ret
```

### `BondTree::RemoveBond(CDBond const&)`

- **符号原名**：`__ZN8BondTree10RemoveBondERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000286b58	stp	x22, x21, [sp, #-0x30]!
0000000000286b5c	stp	x20, x19, [sp, #0x10]
0000000000286b60	stp	x29, x30, [sp, #0x20]
0000000000286b64	add	x29, sp, #0x20
0000000000286b68	mov	x19, x1
0000000000286b6c	mov	x20, #0x0
0000000000286b70	add	x21, x0, #0x8
0000000000286b74	ldr	x0, [x21, x20]
0000000000286b78	cbz	x0, 0x286b84
0000000000286b7c	mov	x1, x19
0000000000286b80	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000286b84	add	x20, x20, #0x8
0000000000286b88	cmp	x20, #0x800
0000000000286b8c	b.ne	0x286b74
0000000000286b90	ldp	x29, x30, [sp, #0x20]
0000000000286b94	ldp	x20, x19, [sp, #0x10]
0000000000286b98	ldp	x22, x21, [sp], #0x30
0000000000286b9c	ret
```

### `BondTree::CountTotalBonds()`

- **符号原名**：`__ZN8BondTree15CountTotalBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000286df8	stp	x20, x19, [sp, #-0x20]!
0000000000286dfc	stp	x29, x30, [sp, #0x10]
0000000000286e00	add	x29, sp, #0x10
0000000000286e04	mov	x19, x0
0000000000286e08	bl	__ZN8BondTree15AddInvalidBondsEv
0000000000286e0c	mov	x8, #0x0
0000000000286e10	mov	x0, #0x0
0000000000286e14	add	x9, x19, #0x8
0000000000286e18	ldr	x10, [x9, x8]
0000000000286e1c	cbz	x10, 0x286e28
0000000000286e20	ldr	x10, [x10, #0x10]
0000000000286e24	add	x0, x10, x0
0000000000286e28	add	x8, x8, #0x8
0000000000286e2c	cmp	x8, #0x800
0000000000286e30	b.ne	0x286e18
0000000000286e34	ldp	x29, x30, [sp, #0x10]
0000000000286e38	ldp	x20, x19, [sp], #0x20
0000000000286e3c	ret
```

### `BondTree::~BondTree()`

- **符号原名**：`__ZN8BondTreeD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000035a294	stp	x20, x19, [sp, #-0x20]!
000000000035a298	stp	x29, x30, [sp, #0x10]
000000000035a29c	add	x29, sp, #0x10
000000000035a2a0	mov	x19, x0
000000000035a2a4	add	x0, x0, #0x808
000000000035a2a8	ldr	x1, [x19, #0x810]
000000000035a2ac	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035a2b0	mov	w20, #0x800
000000000035a2b4	add	x0, x19, x20
000000000035a2b8	mov	x1, #0x0
000000000035a2bc	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000035a2c0	subs	x20, x20, #0x8
000000000035a2c4	b.ne	0x35a2b4
000000000035a2c8	mov	x0, x19
000000000035a2cc	ldp	x29, x30, [sp, #0x10]
000000000035a2d0	ldp	x20, x19, [sp], #0x20
000000000035a2d4	ret
```


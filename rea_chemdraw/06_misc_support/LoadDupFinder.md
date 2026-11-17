# 类反汇编规范：`LoadDupFinder`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LoadDupFinder::LoadDupFinder()` | 5 | Medium |
| `LoadDupFinder::LoadDupFinder()` | 5 | Medium |
| `LoadDupFinder::Init(Keyfile_normal&)` | 39 | Complex |
| `LoadDupFinder::GetCandList(ccMoleculeOrReaction const&, HitList&)` | 20 | Medium |
| `LoadDupFinder::GetCandList(unsigned short, HitList&)` | 52 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LoadDupFinder::GetCandList(unsigned short, HitList&)`

- **符号原名**：`__ZN13LoadDupFinder11GetCandListEtR7HitList`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
000000000002c928	stp	x22, x21, [sp, #-0x30]!
000000000002c92c	stp	x20, x19, [sp, #0x10]
000000000002c930	stp	x29, x30, [sp, #0x20]
000000000002c934	add	x29, sp, #0x20
000000000002c938	mov	x20, x0
000000000002c93c	ldr	x8, [x20, #0x8]!
000000000002c940	cbz	x8, 0x2c9e4
000000000002c944	mov	x19, x2
000000000002c948	mov	x21, x20
000000000002c94c	mov	x9, x8
000000000002c950	ldrh	w10, [x9, #0x1c]
000000000002c954	add	x11, x9, #0x8
000000000002c958	cmp	w10, w1
000000000002c95c	csel	x10, x11, x9, lo
000000000002c960	csel	x21, x21, x9, lo
000000000002c964	ldr	x9, [x10]
000000000002c968	cbnz	x9, 0x2c950
000000000002c96c	ldrh	w9, [x8, #0x1c]
000000000002c970	add	x10, x8, #0x8
000000000002c974	cmp	w9, w1
000000000002c978	csel	x9, x8, x10, hi
000000000002c97c	csel	x20, x8, x20, hi
000000000002c980	ldr	x8, [x9]
000000000002c984	cbnz	x8, 0x2c96c
000000000002c988	cmp	x21, x20
000000000002c98c	b.eq	0x2c9e4
000000000002c990	mov	x22, x21
000000000002c994	ldr	w1, [x22, #0x20]
000000000002c998	mov	x0, x19
000000000002c99c	bl	__ZN11csSetVector6AddHitEi
000000000002c9a0	ldr	x9, [x22, #0x8]
000000000002c9a4	cbz	x9, 0x2c9b8
000000000002c9a8	mov	x8, x9
000000000002c9ac	ldr	x9, [x9]
000000000002c9b0	cbnz	x9, 0x2c9a8
000000000002c9b4	b	0x2c9cc
000000000002c9b8	ldr	x8, [x22, #0x10]
000000000002c9bc	ldr	x9, [x8]
000000000002c9c0	cmp	x9, x22
000000000002c9c4	mov	x22, x8
000000000002c9c8	b.ne	0x2c9b8
000000000002c9cc	mov	x22, x8
000000000002c9d0	cmp	x8, x20
000000000002c9d4	b.ne	0x2c994
000000000002c9d8	cmp	x21, x20
000000000002c9dc	cset	w0, ne
000000000002c9e0	b	0x2c9e8
000000000002c9e4	mov	w0, #0x0
000000000002c9e8	ldp	x29, x30, [sp, #0x20]
000000000002c9ec	ldp	x20, x19, [sp, #0x10]
000000000002c9f0	ldp	x22, x21, [sp], #0x30
000000000002c9f4	ret
```

### `LoadDupFinder::Init(Keyfile_normal&)`

- **符号原名**：`__ZN13LoadDupFinder4InitER14Keyfile_normal`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000002c83c	sub	sp, sp, #0x40
000000000002c840	stp	x22, x21, [sp, #0x10]
000000000002c844	stp	x20, x19, [sp, #0x20]
000000000002c848	stp	x29, x30, [sp, #0x30]
000000000002c84c	add	x29, sp, #0x30
000000000002c850	mov	x19, x1
000000000002c854	mov	x20, x0
000000000002c858	mov	x21, x0
000000000002c85c	ldr	x1, [x21, #0x8]!
000000000002c860	bl	__ZNSt3__16__treeINS_12__value_typeItiEENS_19__map_value_compareItS2_NS_4lessItEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000002c864	str	x21, [x20]
000000000002c868	str	xzr, [x20, #0x10]
000000000002c86c	str	xzr, [x21]
000000000002c870	mov	x0, x19
000000000002c874	bl	__ZNK7Keyfile7NumKeysEv
000000000002c878	cmp	w0, #0x1
000000000002c87c	b.lt	0x2c8c4
000000000002c880	mov	x21, x0
000000000002c884	mov	w22, #0x0
000000000002c888	add	w22, w22, #0x1
000000000002c88c	mov	x0, x19
000000000002c890	mov	x1, x22
000000000002c894	mov	w2, #0x1
000000000002c898	bl	__ZNK7Keyfile6GetKeyEib
000000000002c89c	cbz	x0, 0x2c8bc
000000000002c8a0	ldrh	w8, [x0, #0x10]
000000000002c8a4	cbz	w8, 0x2c8bc
000000000002c8a8	strh	w8, [sp, #0x8]
000000000002c8ac	str	w22, [sp, #0xc]
000000000002c8b0	add	x1, sp, #0x8
000000000002c8b4	mov	x0, x20
000000000002c8b8	bl	__ZNSt3__16__treeINS_12__value_typeItiEENS_19__map_value_compareItS2_NS_4lessItEELb1EEENS_9allocatorIS2_EEE15__emplace_multiIJNS_4pairItiEEEEENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEDpOT_
000000000002c8bc	cmp	w21, w22
000000000002c8c0	b.ne	0x2c888
000000000002c8c4	ldp	x29, x30, [sp, #0x30]
000000000002c8c8	ldp	x20, x19, [sp, #0x20]
000000000002c8cc	ldp	x22, x21, [sp, #0x10]
000000000002c8d0	add	sp, sp, #0x40
000000000002c8d4	ret
```

### `LoadDupFinder::GetCandList(ccMoleculeOrReaction const&, HitList&)`

- **符号原名**：`__ZN13LoadDupFinder11GetCandListERK20ccMoleculeOrReactionR7HitList`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000002c8d8	stp	x20, x19, [sp, #-0x20]!
000000000002c8dc	stp	x29, x30, [sp, #0x10]
000000000002c8e0	add	x29, sp, #0x10
000000000002c8e4	mov	x19, x2
000000000002c8e8	mov	x20, x0
000000000002c8ec	mov	x0, x1
000000000002c8f0	mov	w1, #0x1
000000000002c8f4	mov	w2, #0x1
000000000002c8f8	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
000000000002c8fc	bl	__ZNK2cs19csFormulaProperties12GetMolWeightEv
000000000002c900	ldr	d0, [x0]
000000000002c904	adrp	x8, 2348 ; 0x958000
000000000002c908	ldr	d1, [x8, #0x798]
000000000002c90c	fmin	d0, d0, d1
000000000002c910	fcvtzs	w1, d0
000000000002c914	mov	x0, x20
000000000002c918	mov	x2, x19
000000000002c91c	ldp	x29, x30, [sp, #0x10]
000000000002c920	ldp	x20, x19, [sp], #0x20
000000000002c924	b	__ZN13LoadDupFinder11GetCandListEtR7HitList
```

### `LoadDupFinder::LoadDupFinder()`

- **符号原名**：`__ZN13LoadDupFinderC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000002c814	str	xzr, [x0, #0x10]
000000000002c818	mov	x8, x0
000000000002c81c	str	xzr, [x8, #0x8]!
000000000002c820	str	x8, [x0]
000000000002c824	ret
```

### `LoadDupFinder::LoadDupFinder()`

- **符号原名**：`__ZN13LoadDupFinderC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000002c828	str	xzr, [x0, #0x10]
000000000002c82c	mov	x8, x0
000000000002c830	str	xzr, [x8, #0x8]!
000000000002c834	str	x8, [x0]
000000000002c838	ret
```


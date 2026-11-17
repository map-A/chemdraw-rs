# 类反汇编规范：`ChemNmrBondImpl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemNmrBondImpl::ChemNmrBondImpl(ChemNmrMoleculeImpl*, int)` | 44 | Complex |
| `ChemNmrBondImpl::ChemNmrBondImpl(ChemNmrMoleculeImpl*, int)` | 1 | Trivial/Inline |
| `ChemNmrBondImpl::~ChemNmrBondImpl()` | 1 | Trivial/Inline |
| `ChemNmrBondImpl::~ChemNmrBondImpl()` | 1 | Trivial/Inline |
| `ChemNmrBondImpl::GetId() const` | 2 | Trivial/Inline |
| `ChemNmrBondImpl::GetType() const` | 2 | Trivial/Inline |
| `ChemNmrBondImpl::GetAttr() const` | 2 | Trivial/Inline |
| `ChemNmrBondImpl::GetAtom1() const` | 2 | Trivial/Inline |
| `ChemNmrBondImpl::GetAtom2() const` | 2 | Trivial/Inline |
| `ChemNmrBondImpl::GetAtomId1() const` | 4 | Trivial/Inline |
| `ChemNmrBondImpl::GetAtomId2() const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemNmrBondImpl::ChemNmrBondImpl(ChemNmrMoleculeImpl*, int)`

- **符号原名**：`__ZN15ChemNmrBondImplC2EP19ChemNmrMoleculeImpli`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000001427e0	sub	sp, sp, #0x40
00000000001427e4	stp	x22, x21, [sp, #0x10]
00000000001427e8	stp	x20, x19, [sp, #0x20]
00000000001427ec	stp	x29, x30, [sp, #0x30]
00000000001427f0	add	x29, sp, #0x30
00000000001427f4	mov	x20, x1
00000000001427f8	mov	x19, x0
00000000001427fc	adrp	x8, 1347 ; 0x685000
0000000000142800	add	x8, x8, #0xf10
0000000000142804	add	x8, x8, #0x10
0000000000142808	str	x8, [x0]
000000000014280c	adrp	x8, 1095 ; 0x589000
0000000000142810	ldr	d0, [x8, #0x540]
0000000000142814	stur	d0, [x0, #0xc]
0000000000142818	stp	xzr, xzr, [x0, #0x18]
000000000014281c	tbnz	w2, #0x1f, 0x142854
0000000000142820	mov	x21, x2
0000000000142824	str	w2, [x19, #0x8]
0000000000142828	add	x0, x20, #0x20
000000000014282c	str	x19, [sp, #0x8]
0000000000142830	add	x1, sp, #0x8
0000000000142834	add	x2, sp, #0x8
0000000000142838	bl	__ZNSt3__16__treeIPN7ChemNMR4BondENS1_9PtrIsLessENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000014283c	ldr	w8, [x20, #0x50]
0000000000142840	cmp	w8, w21
0000000000142844	b.gt	0x142878
0000000000142848	add	w8, w21, #0x1
000000000014284c	str	w8, [x20, #0x50]
0000000000142850	b	0x142878
0000000000142854	add	x0, x20, #0x20
0000000000142858	str	x19, [sp, #0x8]
000000000014285c	add	x1, sp, #0x8
0000000000142860	add	x2, sp, #0x8
0000000000142864	bl	__ZNSt3__16__treeIPN7ChemNMR4BondENS1_9PtrIsLessENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000142868	ldr	w8, [x20, #0x50]
000000000014286c	add	w9, w8, #0x1
0000000000142870	str	w9, [x20, #0x50]
0000000000142874	str	w8, [x19, #0x8]
0000000000142878	mov	x0, x19
000000000014287c	ldp	x29, x30, [sp, #0x30]
0000000000142880	ldp	x20, x19, [sp, #0x20]
0000000000142884	ldp	x22, x21, [sp, #0x10]
0000000000142888	add	sp, sp, #0x40
000000000014288c	ret
```


# 类反汇编规范：`AddToFilterTypeMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AddToFilterTypeMap::~AddToFilterTypeMap()` | 1 | Trivial/Inline |
| `AddToFilterTypeMap::~AddToFilterTypeMap()` | 1 | Trivial/Inline |
| `AddToFilterTypeMap::operator()(ExtensionTypeFilterEntry const&)` | 38 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AddToFilterTypeMap::operator()(ExtensionTypeFilterEntry const&)`

- **符号原名**：`__ZN18AddToFilterTypeMapclERK24ExtensionTypeFilterEntry`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000000e87f4	sub	sp, sp, #0x30
00000000000e87f8	stp	x20, x19, [sp, #0x10]
00000000000e87fc	stp	x29, x30, [sp, #0x20]
00000000000e8800	add	x29, sp, #0x20
00000000000e8804	mov	x19, x1
00000000000e8808	ldr	x0, [x0, #0x8]
00000000000e880c	add	x1, x1, #0xc
00000000000e8810	mov	x8, x0
00000000000e8814	ldr	x11, [x8, #0x8]!
00000000000e8818	cbz	x11, 0xe8854
00000000000e881c	ldr	w9, [x1]
00000000000e8820	mov	x10, x8
00000000000e8824	ldr	w12, [x11, #0x20]
00000000000e8828	add	x13, x11, #0x8
00000000000e882c	cmp	w12, w9
00000000000e8830	csel	x12, x13, x11, lt
00000000000e8834	csel	x10, x10, x11, lt
00000000000e8838	ldr	x11, [x12]
00000000000e883c	cbnz	x11, 0xe8824
00000000000e8840	cmp	x10, x8
00000000000e8844	b.eq	0xe8854
00000000000e8848	ldr	w8, [x10, #0x20]
00000000000e884c	cmp	w9, w8
00000000000e8850	b.ge	0xe887c
00000000000e8854	str	x1, [sp, #0x8]
00000000000e8858	adrp	x2, 1426 ; 0x67a000
00000000000e885c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000e8860	add	x3, sp, #0x8
00000000000e8864	mov	x4, sp
00000000000e8868	bl	__ZNSt3__16__treeINS_12__value_typeI12CdFilterType24ExtensionTypeFilterEntryEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000000e886c	ldr	q0, [x19]
00000000000e8870	ldr	x8, [x19, #0x10]
00000000000e8874	str	x8, [x0, #0x38]
00000000000e8878	stur	q0, [x0, #0x28]
00000000000e887c	ldp	x29, x30, [sp, #0x20]
00000000000e8880	ldp	x20, x19, [sp, #0x10]
00000000000e8884	add	sp, sp, #0x30
00000000000e8888	ret
```


# 类反汇编规范：`AddToTypeMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AddToTypeMap::~AddToTypeMap()` | 1 | Trivial/Inline |
| `AddToTypeMap::~AddToTypeMap()` | 1 | Trivial/Inline |
| `AddToTypeMap::operator()(ExtensionTypeFilterEntry const&)` | 69 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AddToTypeMap::operator()(ExtensionTypeFilterEntry const&)`

- **符号原名**：`__ZN12AddToTypeMapclERK24ExtensionTypeFilterEntry`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
00000000000e8588	sub	sp, sp, #0x30
00000000000e858c	stp	x20, x19, [sp, #0x10]
00000000000e8590	stp	x29, x30, [sp, #0x20]
00000000000e8594	add	x29, sp, #0x20
00000000000e8598	mov	x19, x1
00000000000e859c	mov	x20, x0
00000000000e85a0	ldr	x0, [x0, #0x8]
00000000000e85a4	add	x1, x1, #0x8
00000000000e85a8	mov	x9, x0
00000000000e85ac	ldr	x8, [x9, #0x8]!
00000000000e85b0	cbz	x8, 0xe85f0
00000000000e85b4	ldr	w10, [x1]
00000000000e85b8	mov	x11, x9
00000000000e85bc	mov	x12, x8
00000000000e85c0	ldr	w13, [x12, #0x20]
00000000000e85c4	add	x14, x12, #0x8
00000000000e85c8	cmp	w13, w10
00000000000e85cc	csel	x13, x14, x12, lt
00000000000e85d0	csel	x11, x11, x12, lt
00000000000e85d4	ldr	x12, [x13]
00000000000e85d8	cbnz	x12, 0xe85c0
00000000000e85dc	cmp	x11, x9
00000000000e85e0	b.eq	0xe85f0
00000000000e85e4	ldr	w9, [x11, #0x20]
00000000000e85e8	cmp	w10, w9
00000000000e85ec	b.ge	0xe8620
00000000000e85f0	str	x1, [sp, #0x8]
00000000000e85f4	adrp	x2, 1426 ; 0x67a000
00000000000e85f8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000e85fc	add	x3, sp, #0x8
00000000000e8600	mov	x4, sp
00000000000e8604	bl	__ZNSt3__16__treeINS_12__value_typeI14FinderFileType24ExtensionTypeFilterEntryEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000000e8608	ldr	q0, [x19]
00000000000e860c	ldr	x8, [x19, #0x10]
00000000000e8610	str	x8, [x0, #0x38]
00000000000e8614	stur	q0, [x0, #0x28]
00000000000e8618	ldr	x0, [x20, #0x8]
00000000000e861c	ldr	x8, [x0, #0x8]
00000000000e8620	add	x1, x19, #0x10
00000000000e8624	cbz	x8, 0xe8664
00000000000e8628	add	x11, x0, #0x8
00000000000e862c	ldr	w9, [x1]
00000000000e8630	mov	x10, x11
00000000000e8634	ldr	w12, [x8, #0x20]
00000000000e8638	add	x13, x8, #0x8
00000000000e863c	cmp	w12, w9
00000000000e8640	csel	x12, x13, x8, lt
00000000000e8644	csel	x10, x10, x8, lt
00000000000e8648	ldr	x8, [x12]
00000000000e864c	cbnz	x8, 0xe8634
00000000000e8650	cmp	x10, x11
00000000000e8654	b.eq	0xe8664
00000000000e8658	ldr	w8, [x10, #0x20]
00000000000e865c	cmp	w9, w8
00000000000e8660	b.ge	0xe868c
00000000000e8664	str	x1, [sp, #0x8]
00000000000e8668	adrp	x2, 1426 ; 0x67a000
00000000000e866c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000e8670	add	x3, sp, #0x8
00000000000e8674	mov	x4, sp
00000000000e8678	bl	__ZNSt3__16__treeINS_12__value_typeI14FinderFileType24ExtensionTypeFilterEntryEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000000e867c	ldr	q0, [x19]
00000000000e8680	ldr	x8, [x19, #0x10]
00000000000e8684	str	x8, [x0, #0x38]
00000000000e8688	stur	q0, [x0, #0x28]
00000000000e868c	ldp	x29, x30, [sp, #0x20]
00000000000e8690	ldp	x20, x19, [sp, #0x10]
00000000000e8694	add	sp, sp, #0x30
00000000000e8698	ret
```


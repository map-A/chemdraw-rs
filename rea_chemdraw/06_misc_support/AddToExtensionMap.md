# 类反汇编规范：`AddToExtensionMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AddToExtensionMap::~AddToExtensionMap()` | 1 | Trivial/Inline |
| `AddToExtensionMap::~AddToExtensionMap()` | 1 | Trivial/Inline |
| `AddToExtensionMap::operator()(ExtensionTypeFilterEntry const&)` | 39 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AddToExtensionMap::operator()(ExtensionTypeFilterEntry const&)`

- **符号原名**：`__ZN17AddToExtensionMapclERK24ExtensionTypeFilterEntry`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000000e8294	sub	sp, sp, #0x60
00000000000e8298	stp	x22, x21, [sp, #0x30]
00000000000e829c	stp	x20, x19, [sp, #0x40]
00000000000e82a0	stp	x29, x30, [sp, #0x50]
00000000000e82a4	add	x29, sp, #0x50
00000000000e82a8	mov	x19, x1
00000000000e82ac	ldr	x20, [x0, #0x8]
00000000000e82b0	ldr	x1, [x1]
00000000000e82b4	add	x21, sp, #0x8
00000000000e82b8	add	x0, sp, #0x8
00000000000e82bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e82c0	str	x21, [sp, #0x28]
00000000000e82c4	adrp	x2, 1426 ; 0x67a000
00000000000e82c8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000e82cc	add	x1, sp, #0x8
00000000000e82d0	add	x3, sp, #0x28
00000000000e82d4	add	x4, sp, #0x20
00000000000e82d8	mov	x0, x20
00000000000e82dc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE24ExtensionTypeFilterEntryEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000000e82e0	ldr	q0, [x19]
00000000000e82e4	ldr	x8, [x19, #0x10]
00000000000e82e8	str	x8, [x0, #0x48]
00000000000e82ec	stur	q0, [x0, #0x38]
00000000000e82f0	ldrsb	w8, [sp, #0x1f]
00000000000e82f4	tbz	w8, #0x1f, 0xe8300
00000000000e82f8	ldr	x0, [sp, #0x8]
00000000000e82fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e8300	ldp	x29, x30, [sp, #0x50]
00000000000e8304	ldp	x20, x19, [sp, #0x40]
00000000000e8308	ldp	x22, x21, [sp, #0x30]
00000000000e830c	add	sp, sp, #0x60
00000000000e8310	ret
00000000000e8314	mov	x19, x0
00000000000e8318	ldrsb	w8, [sp, #0x1f]
00000000000e831c	tbz	w8, #0x1f, 0xe8328
00000000000e8320	ldr	x0, [sp, #0x8]
00000000000e8324	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e8328	mov	x0, x19
00000000000e832c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


# 类反汇编规范：`UndoModifyPageAnnotations`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoModifyPageAnnotations::Perform()` | 4 | Trivial/Inline |
| `UndoModifyPageAnnotations::~UndoModifyPageAnnotations()` | 13 | Medium |
| `UndoModifyPageAnnotations::~UndoModifyPageAnnotations()` | 14 | Medium |
| `UndoModifyPageAnnotations::UndoModifyPageAnnotations(Page*)` | 38 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoModifyPageAnnotations::UndoModifyPageAnnotations(Page*)`

- **符号原名**：`__ZN25UndoModifyPageAnnotationsC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
0000000000369814	stp	x22, x21, [sp, #-0x30]!
0000000000369818	stp	x20, x19, [sp, #0x10]
000000000036981c	stp	x29, x30, [sp, #0x20]
0000000000369820	add	x29, sp, #0x20
0000000000369824	mov	x20, x1
0000000000369828	mov	x19, x0
000000000036982c	ldr	x1, [x1, #0x8]
0000000000369830	mov	w2, #0x11b
0000000000369834	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000369838	adrp	x8, 822 ; 0x69f000
000000000036983c	add	x8, x8, #0xc58
0000000000369840	str	x8, [x0]
0000000000369844	str	x20, [x0, #0x18]
0000000000369848	mov	x8, x0
000000000036984c	str	xzr, [x8, #0x28]!
0000000000369850	mov	x21, x0
0000000000369854	str	x8, [x21, #0x20]!
0000000000369858	str	xzr, [x0, #0x30]
000000000036985c	add	x8, x20, #0x258
0000000000369860	cmp	x21, x8
0000000000369864	b.eq	0x369878
0000000000369868	ldr	x1, [x20, #0x258]
000000000036986c	add	x2, x20, #0x260
0000000000369870	mov	x0, x21
0000000000369874	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SM_
0000000000369878	mov	x0, x19
000000000036987c	ldp	x29, x30, [sp, #0x20]
0000000000369880	ldp	x20, x19, [sp, #0x10]
0000000000369884	ldp	x22, x21, [sp], #0x30
0000000000369888	ret
000000000036988c	mov	x20, x0
0000000000369890	ldr	x1, [x19, #0x28]
0000000000369894	mov	x0, x21
0000000000369898	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000036989c	mov	x0, x19
00000000003698a0	bl	__ZN11UndoCommandD2Ev
00000000003698a4	mov	x0, x20
00000000003698a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoModifyPageAnnotations::~UndoModifyPageAnnotations()`

- **符号原名**：`__ZN25UndoModifyPageAnnotationsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000367d2c	stp	x20, x19, [sp, #-0x20]!
0000000000367d30	stp	x29, x30, [sp, #0x10]
0000000000367d34	add	x29, sp, #0x10
0000000000367d38	mov	x19, x0
0000000000367d3c	adrp	x8, 824 ; 0x69f000
0000000000367d40	add	x8, x8, #0xc58
0000000000367d44	str	x8, [x0], #0x20
0000000000367d48	ldr	x1, [x19, #0x28]
0000000000367d4c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000367d50	mov	x0, x19
0000000000367d54	bl	__ZN11UndoCommandD2Ev
0000000000367d58	ldp	x29, x30, [sp, #0x10]
0000000000367d5c	ldp	x20, x19, [sp], #0x20
0000000000367d60	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoModifyPageAnnotations::~UndoModifyPageAnnotations()`

- **符号原名**：`__ZN25UndoModifyPageAnnotationsD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000367cf8	stp	x20, x19, [sp, #-0x20]!
0000000000367cfc	stp	x29, x30, [sp, #0x10]
0000000000367d00	add	x29, sp, #0x10
0000000000367d04	mov	x19, x0
0000000000367d08	adrp	x8, 824 ; 0x69f000
0000000000367d0c	add	x8, x8, #0xc58
0000000000367d10	str	x8, [x0], #0x20
0000000000367d14	ldr	x1, [x19, #0x28]
0000000000367d18	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000367d1c	mov	x0, x19
0000000000367d20	ldp	x29, x30, [sp, #0x10]
0000000000367d24	ldp	x20, x19, [sp], #0x20
0000000000367d28	b	__ZN11UndoCommandD2Ev
```


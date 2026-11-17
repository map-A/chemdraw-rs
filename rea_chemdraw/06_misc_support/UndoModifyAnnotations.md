# 类反汇编规范：`UndoModifyAnnotations`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoModifyAnnotations::Perform()` | 4 | Trivial/Inline |
| `UndoModifyAnnotations::~UndoModifyAnnotations()` | 13 | Medium |
| `UndoModifyAnnotations::~UndoModifyAnnotations()` | 14 | Medium |
| `UndoModifyAnnotations::UndoModifyAnnotations(CDObject*)` | 39 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoModifyAnnotations::UndoModifyAnnotations(CDObject*)`

- **符号原名**：`__ZN21UndoModifyAnnotationsC2EP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000002058d4	stp	x22, x21, [sp, #-0x30]!
00000000002058d8	stp	x20, x19, [sp, #0x10]
00000000002058dc	stp	x29, x30, [sp, #0x20]
00000000002058e0	add	x29, sp, #0x20
00000000002058e4	mov	x20, x1
00000000002058e8	mov	x19, x0
00000000002058ec	ldr	x8, [x1, #0x70]
00000000002058f0	ldr	x1, [x8, #0x8]
00000000002058f4	mov	w2, #0x11b
00000000002058f8	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002058fc	adrp	x8, 1166 ; 0x693000
0000000000205900	add	x8, x8, #0xa90
0000000000205904	str	x8, [x0]
0000000000205908	str	x20, [x0, #0x18]
000000000020590c	mov	x8, x0
0000000000205910	str	xzr, [x8, #0x28]!
0000000000205914	mov	x21, x0
0000000000205918	str	x8, [x21, #0x20]!
000000000020591c	str	xzr, [x0, #0x30]
0000000000205920	add	x8, x20, #0xc8
0000000000205924	cmp	x21, x8
0000000000205928	b.eq	0x20593c
000000000020592c	ldr	x1, [x20, #0xc8]
0000000000205930	add	x2, x20, #0xd0
0000000000205934	mov	x0, x21
0000000000205938	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SM_
000000000020593c	mov	x0, x19
0000000000205940	ldp	x29, x30, [sp, #0x20]
0000000000205944	ldp	x20, x19, [sp, #0x10]
0000000000205948	ldp	x22, x21, [sp], #0x30
000000000020594c	ret
0000000000205950	mov	x20, x0
0000000000205954	ldr	x1, [x19, #0x28]
0000000000205958	mov	x0, x21
000000000020595c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000205960	mov	x0, x19
0000000000205964	bl	__ZN11UndoCommandD2Ev
0000000000205968	mov	x0, x20
000000000020596c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoModifyAnnotations::~UndoModifyAnnotations()`

- **符号原名**：`__ZN21UndoModifyAnnotationsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000205798	stp	x20, x19, [sp, #-0x20]!
000000000020579c	stp	x29, x30, [sp, #0x10]
00000000002057a0	add	x29, sp, #0x10
00000000002057a4	mov	x19, x0
00000000002057a8	adrp	x8, 1166 ; 0x693000
00000000002057ac	add	x8, x8, #0xa90
00000000002057b0	str	x8, [x0], #0x20
00000000002057b4	ldr	x1, [x19, #0x28]
00000000002057b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002057bc	mov	x0, x19
00000000002057c0	bl	__ZN11UndoCommandD2Ev
00000000002057c4	ldp	x29, x30, [sp, #0x10]
00000000002057c8	ldp	x20, x19, [sp], #0x20
00000000002057cc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoModifyAnnotations::~UndoModifyAnnotations()`

- **符号原名**：`__ZN21UndoModifyAnnotationsD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000205764	stp	x20, x19, [sp, #-0x20]!
0000000000205768	stp	x29, x30, [sp, #0x10]
000000000020576c	add	x29, sp, #0x10
0000000000205770	mov	x19, x0
0000000000205774	adrp	x8, 1166 ; 0x693000
0000000000205778	add	x8, x8, #0xa90
000000000020577c	str	x8, [x0], #0x20
0000000000205780	ldr	x1, [x19, #0x28]
0000000000205784	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000205788	mov	x0, x19
000000000020578c	ldp	x29, x30, [sp, #0x10]
0000000000205790	ldp	x20, x19, [sp], #0x20
0000000000205794	b	__ZN11UndoCommandD2Ev
```


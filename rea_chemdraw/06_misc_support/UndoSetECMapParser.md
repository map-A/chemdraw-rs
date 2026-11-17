# 类反汇编规范：`UndoSetECMapParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSetECMapParser::Perform()` | 12 | Medium |
| `UndoSetECMapParser::~UndoSetECMapParser()` | 16 | Medium |
| `UndoSetECMapParser::~UndoSetECMapParser()` | 17 | Medium |
| `UndoSetECMapParser::UndoSetECMapParser(DocumentMac*, LabelParserContracted*)` | 35 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSetECMapParser::UndoSetECMapParser(DocumentMac*, LabelParserContracted*)`

- **符号原名**：`__ZN18UndoSetECMapParserC2EP11DocumentMacP21LabelParserContracted`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000030e6a0	stp	x22, x21, [sp, #-0x30]!
000000000030e6a4	stp	x20, x19, [sp, #0x10]
000000000030e6a8	stp	x29, x30, [sp, #0x20]
000000000030e6ac	add	x29, sp, #0x20
000000000030e6b0	mov	x21, x2
000000000030e6b4	mov	x19, x0
000000000030e6b8	mov	w2, #0xcf
000000000030e6bc	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000030e6c0	adrp	x8, 883 ; 0x681000
000000000030e6c4	add	x8, x8, #0xf78
000000000030e6c8	add	x8, x8, #0x10
000000000030e6cc	str	x8, [x0]
000000000030e6d0	str	x21, [x0, #0x18]
000000000030e6d4	add	x20, x0, #0x20
000000000030e6d8	add	x1, x21, #0x48
000000000030e6dc	mov	x0, x20
000000000030e6e0	bl	__ZNSt3__13mapIP6CDAtomP6CDBond6CDlessNS_9allocatorINS_4pairIKS2_S4_EEEEEC2B8ue170006ERKSB_
000000000030e6e4	add	x0, x19, #0x38
000000000030e6e8	add	x1, x21, #0x60
000000000030e6ec	bl	__ZNSt3__13mapIP6CDAtomP6CDBond6CDlessNS_9allocatorINS_4pairIKS2_S4_EEEEEC2B8ue170006ERKSB_
000000000030e6f0	mov	x0, x19
000000000030e6f4	ldp	x29, x30, [sp, #0x20]
000000000030e6f8	ldp	x20, x19, [sp, #0x10]
000000000030e6fc	ldp	x22, x21, [sp], #0x30
000000000030e700	ret
000000000030e704	mov	x21, x0
000000000030e708	ldr	x1, [x19, #0x28]
000000000030e70c	mov	x0, x20
000000000030e710	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000030e714	b	0x30e71c
000000000030e718	mov	x21, x0
000000000030e71c	mov	x0, x19
000000000030e720	bl	__ZN11UndoCommandD2Ev
000000000030e724	mov	x0, x21
000000000030e728	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSetECMapParser::~UndoSetECMapParser()`

- **符号原名**：`__ZN18UndoSetECMapParserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000bb428	stp	x20, x19, [sp, #-0x20]!
00000000000bb42c	stp	x29, x30, [sp, #0x10]
00000000000bb430	add	x29, sp, #0x10
00000000000bb434	mov	x19, x0
00000000000bb438	adrp	x8, 1478 ; 0x681000
00000000000bb43c	add	x8, x8, #0xf88
00000000000bb440	str	x8, [x0], #0x38
00000000000bb444	ldr	x1, [x19, #0x40]
00000000000bb448	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000bb44c	add	x0, x19, #0x20
00000000000bb450	ldr	x1, [x19, #0x28]
00000000000bb454	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000bb458	mov	x0, x19
00000000000bb45c	bl	__ZN11UndoCommandD2Ev
00000000000bb460	ldp	x29, x30, [sp, #0x10]
00000000000bb464	ldp	x20, x19, [sp], #0x20
00000000000bb468	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoSetECMapParser::~UndoSetECMapParser()`

- **符号原名**：`__ZN18UndoSetECMapParserD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000bb3e8	stp	x20, x19, [sp, #-0x20]!
00000000000bb3ec	stp	x29, x30, [sp, #0x10]
00000000000bb3f0	add	x29, sp, #0x10
00000000000bb3f4	mov	x19, x0
00000000000bb3f8	adrp	x8, 1478 ; 0x681000
00000000000bb3fc	add	x8, x8, #0xf88
00000000000bb400	str	x8, [x0], #0x38
00000000000bb404	ldr	x1, [x19, #0x40]
00000000000bb408	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000bb40c	add	x0, x19, #0x20
00000000000bb410	ldr	x1, [x19, #0x28]
00000000000bb414	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000bb418	mov	x0, x19
00000000000bb41c	ldp	x29, x30, [sp, #0x10]
00000000000bb420	ldp	x20, x19, [sp], #0x20
00000000000bb424	b	__ZN11UndoCommandD2Ev
```

### `UndoSetECMapParser::Perform()`

- **符号原名**：`__ZN18UndoSetECMapParser7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000b5260	stp	x20, x19, [sp, #-0x20]!
00000000000b5264	stp	x29, x30, [sp, #0x10]
00000000000b5268	add	x29, sp, #0x10
00000000000b526c	mov	x19, x0
00000000000b5270	ldr	x0, [x0, #0x18]
00000000000b5274	add	x1, x19, #0x20
00000000000b5278	add	x2, x19, #0x38
00000000000b527c	bl	__ZN21LabelParserContracted9SetECMapsERKNSt3__13mapIP6CDAtomP6CDBond6CDlessNS0_9allocatorINS0_4pairIKS3_S5_EEEEEESE_
00000000000b5280	str	xzr, [x19, #0x18]
00000000000b5284	ldp	x29, x30, [sp, #0x10]
00000000000b5288	ldp	x20, x19, [sp], #0x20
00000000000b528c	ret
```


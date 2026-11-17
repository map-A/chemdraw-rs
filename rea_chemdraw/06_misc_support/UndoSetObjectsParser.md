# 类反汇编规范：`UndoSetObjectsParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSetObjectsParser::Perform()` | 13 | Medium |
| `UndoSetObjectsParser::~UndoSetObjectsParser()` | 13 | Medium |
| `UndoSetObjectsParser::~UndoSetObjectsParser()` | 14 | Medium |
| `UndoSetObjectsParser::UndoSetObjectsParser(DocumentMac*, LabelParserContracted*)` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSetObjectsParser::UndoSetObjectsParser(DocumentMac*, LabelParserContracted*)`

- **符号原名**：`__ZN20UndoSetObjectsParserC2EP11DocumentMacP21LabelParserContracted`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000030e640	stp	x20, x19, [sp, #-0x20]!
000000000030e644	stp	x29, x30, [sp, #0x10]
000000000030e648	add	x29, sp, #0x10
000000000030e64c	mov	x20, x2
000000000030e650	mov	x19, x0
000000000030e654	mov	w2, #0xcf
000000000030e658	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000030e65c	adrp	x8, 883 ; 0x681000
000000000030e660	add	x8, x8, #0xf30
000000000030e664	add	x8, x8, #0x10
000000000030e668	str	x8, [x0]
000000000030e66c	str	x20, [x0, #0x18]
000000000030e670	add	x8, x0, #0x20
000000000030e674	mov	x0, x20
000000000030e678	bl	__ZNK21LabelParserContracted10GetObjectsEv
000000000030e67c	mov	x0, x19
000000000030e680	ldp	x29, x30, [sp, #0x10]
000000000030e684	ldp	x20, x19, [sp], #0x20
000000000030e688	ret
000000000030e68c	mov	x20, x0
000000000030e690	mov	x0, x19
000000000030e694	bl	__ZN11UndoCommandD2Ev
000000000030e698	mov	x0, x20
000000000030e69c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSetObjectsParser::~UndoSetObjectsParser()`

- **符号原名**：`__ZN20UndoSetObjectsParserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000000bb3b0	stp	x20, x19, [sp, #-0x20]!
00000000000bb3b4	stp	x29, x30, [sp, #0x10]
00000000000bb3b8	add	x29, sp, #0x10
00000000000bb3bc	mov	x19, x0
00000000000bb3c0	adrp	x8, 1478 ; 0x681000
00000000000bb3c4	add	x8, x8, #0xf40
00000000000bb3c8	str	x8, [x0], #0x20
00000000000bb3cc	ldr	x1, [x19, #0x28]
00000000000bb3d0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000bb3d4	mov	x0, x19
00000000000bb3d8	bl	__ZN11UndoCommandD2Ev
00000000000bb3dc	ldp	x29, x30, [sp, #0x10]
00000000000bb3e0	ldp	x20, x19, [sp], #0x20
00000000000bb3e4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoSetObjectsParser::Perform()`

- **符号原名**：`__ZN20UndoSetObjectsParser7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000000b5290	stp	x20, x19, [sp, #-0x20]!
00000000000b5294	stp	x29, x30, [sp, #0x10]
00000000000b5298	add	x29, sp, #0x10
00000000000b529c	mov	x19, x0
00000000000b52a0	ldr	x0, [x0, #0x18]
00000000000b52a4	add	x1, x19, #0x20
00000000000b52a8	mov	w2, #0x1
00000000000b52ac	mov	w3, #0x1
00000000000b52b0	bl	__ZN21LabelParserContracted10SetObjectsERK11CDObjectSetI8CDObjectEbb
00000000000b52b4	str	xzr, [x19, #0x18]
00000000000b52b8	ldp	x29, x30, [sp, #0x10]
00000000000b52bc	ldp	x20, x19, [sp], #0x20
00000000000b52c0	ret
```

### `UndoSetObjectsParser::~UndoSetObjectsParser()`

- **符号原名**：`__ZN20UndoSetObjectsParserD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000000bb37c	stp	x20, x19, [sp, #-0x20]!
00000000000bb380	stp	x29, x30, [sp, #0x10]
00000000000bb384	add	x29, sp, #0x10
00000000000bb388	mov	x19, x0
00000000000bb38c	adrp	x8, 1478 ; 0x681000
00000000000bb390	add	x8, x8, #0xf40
00000000000bb394	str	x8, [x0], #0x20
00000000000bb398	ldr	x1, [x19, #0x28]
00000000000bb39c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000bb3a0	mov	x0, x19
00000000000bb3a4	ldp	x29, x30, [sp, #0x10]
00000000000bb3a8	ldp	x20, x19, [sp], #0x20
00000000000bb3ac	b	__ZN11UndoCommandD2Ev
```


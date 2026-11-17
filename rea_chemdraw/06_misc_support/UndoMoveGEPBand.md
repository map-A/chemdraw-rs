# 类反汇编规范：`UndoMoveGEPBand`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveGEPBand::UndoMoveGEPBand(GEPBand*, int)` | 9 | Medium |
| `UndoMoveGEPBand::UndoMoveGEPBand(GEPBand*, int)` | 9 | Medium |
| `UndoMoveGEPBand::~UndoMoveGEPBand()` | 1 | Trivial/Inline |
| `UndoMoveGEPBand::~UndoMoveGEPBand()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveGEPBand::UndoMoveGEPBand(GEPBand*, int)`

- **符号原名**：`__ZN15UndoMoveGEPBandC2EP7GEPBandi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000004a114c	stp	x29, x30, [sp, #-0x10]!
00000000004a1150	mov	x29, sp
00000000004a1154	bl	__ZN17UndoMovePlateItemC2EP13PlateItemBasei
00000000004a1158	adrp	x8, 521 ; 0x6aa000
00000000004a115c	add	x8, x8, #0xed0
00000000004a1160	add	x8, x8, #0x10
00000000004a1164	str	x8, [x0]
00000000004a1168	ldp	x29, x30, [sp], #0x10
00000000004a116c	ret
```

### `UndoMoveGEPBand::UndoMoveGEPBand(GEPBand*, int)`

- **符号原名**：`__ZN15UndoMoveGEPBandC1EP7GEPBandi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000004a1170	stp	x29, x30, [sp, #-0x10]!
00000000004a1174	mov	x29, sp
00000000004a1178	bl	__ZN17UndoMovePlateItemC2EP13PlateItemBasei
00000000004a117c	adrp	x8, 521 ; 0x6aa000
00000000004a1180	add	x8, x8, #0xed0
00000000004a1184	add	x8, x8, #0x10
00000000004a1188	str	x8, [x0]
00000000004a118c	ldp	x29, x30, [sp], #0x10
00000000004a1190	ret
```

### `UndoMoveGEPBand::~UndoMoveGEPBand()`

- **符号原名**：`__ZN15UndoMoveGEPBandD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a11c8	stp	x29, x30, [sp, #-0x10]!
00000000004a11cc	mov	x29, sp
00000000004a11d0	bl	__ZN11UndoCommandD2Ev
00000000004a11d4	ldp	x29, x30, [sp], #0x10
00000000004a11d8	b	0x5759a4 ; symbol stub for: __ZdlPv
```


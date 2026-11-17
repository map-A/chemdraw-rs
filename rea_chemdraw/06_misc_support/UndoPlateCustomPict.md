# 类反汇编规范：`UndoPlateCustomPict`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoPlateCustomPict::~UndoPlateCustomPict()` | 17 | Medium |
| `UndoPlateCustomPict::~UndoPlateCustomPict()` | 18 | Medium |
| `UndoPlateCustomPict::Perform()` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoPlateCustomPict::~UndoPlateCustomPict()`

- **符号原名**：`__ZN19UndoPlateCustomPictD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000187884	stp	x20, x19, [sp, #-0x20]!
0000000000187888	stp	x29, x30, [sp, #0x10]
000000000018788c	add	x29, sp, #0x10
0000000000187890	mov	x19, x0
0000000000187894	adrp	x8, 1282 ; 0x689000
0000000000187898	add	x8, x8, #0x3e0
000000000018789c	add	x8, x8, #0x10
00000000001878a0	str	x8, [x0]
00000000001878a4	ldr	x0, [x0, #0x20]
00000000001878a8	cbz	x0, 0x1878b8
00000000001878ac	ldr	x8, [x0]
00000000001878b0	ldr	x8, [x8, #0x8]
00000000001878b4	blr	x8
00000000001878b8	mov	x0, x19
00000000001878bc	bl	__ZN11UndoCommandD2Ev
00000000001878c0	ldp	x29, x30, [sp, #0x10]
00000000001878c4	ldp	x20, x19, [sp], #0x20
00000000001878c8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoPlateCustomPict::~UndoPlateCustomPict()`

- **符号原名**：`__ZN19UndoPlateCustomPictD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000187840	stp	x20, x19, [sp, #-0x20]!
0000000000187844	stp	x29, x30, [sp, #0x10]
0000000000187848	add	x29, sp, #0x10
000000000018784c	mov	x19, x0
0000000000187850	adrp	x8, 1282 ; 0x689000
0000000000187854	add	x8, x8, #0x3e0
0000000000187858	add	x8, x8, #0x10
000000000018785c	str	x8, [x0]
0000000000187860	ldr	x0, [x0, #0x20]
0000000000187864	cbz	x0, 0x187874
0000000000187868	ldr	x8, [x0]
000000000018786c	ldr	x8, [x8, #0x8]
0000000000187870	blr	x8
0000000000187874	mov	x0, x19
0000000000187878	ldp	x29, x30, [sp, #0x10]
000000000018787c	ldp	x20, x19, [sp], #0x20
0000000000187880	b	__ZN11UndoCommandD2Ev
```

### `UndoPlateCustomPict::Perform()`

- **符号原名**：`__ZN19UndoPlateCustomPict7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000001878cc	stp	x20, x19, [sp, #-0x20]!
00000000001878d0	stp	x29, x30, [sp, #0x10]
00000000001878d4	add	x29, sp, #0x10
00000000001878d8	mov	x19, x0
00000000001878dc	ldr	x0, [x0, #0x18]
00000000001878e0	ldr	x1, [x19, #0x20]
00000000001878e4	bl	__ZN13PlateItemBase13SetCustomPictEP10CDPictDesc
00000000001878e8	str	xzr, [x19, #0x20]
00000000001878ec	ldp	x29, x30, [sp, #0x10]
00000000001878f0	ldp	x20, x19, [sp], #0x20
00000000001878f4	ret
```


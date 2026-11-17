# 类反汇编规范：`UndoMoveTLCSpot`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveTLCSpot::UndoMoveTLCSpot(TLCSpot*, int)` | 23 | Medium |
| `UndoMoveTLCSpot::UndoMoveTLCSpot(TLCSpot*, int)` | 1 | Trivial/Inline |
| `UndoMoveTLCSpot::Perform()` | 23 | Medium |
| `UndoMoveTLCSpot::~UndoMoveTLCSpot()` | 1 | Trivial/Inline |
| `UndoMoveTLCSpot::~UndoMoveTLCSpot()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveTLCSpot::UndoMoveTLCSpot(TLCSpot*, int)`

- **符号原名**：`__ZN15UndoMoveTLCSpotC2EP7TLCSpoti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000004a1090	stp	x20, x19, [sp, #-0x20]!
00000000004a1094	stp	x29, x30, [sp, #0x10]
00000000004a1098	add	x29, sp, #0x10
00000000004a109c	mov	x20, x1
00000000004a10a0	mov	x19, x0
00000000004a10a4	bl	__ZN17UndoMovePlateItemC2EP13PlateItemBasei
00000000004a10a8	adrp	x8, 521 ; 0x6aa000
00000000004a10ac	add	x8, x8, #0xeb0
00000000004a10b0	str	x8, [x0]
00000000004a10b4	ldr	x8, [x20]
00000000004a10b8	ldr	x8, [x8, #0x30]
00000000004a10bc	mov	x0, x20
00000000004a10c0	blr	x8
00000000004a10c4	str	d0, [x19, #0x38]
00000000004a10c8	mov	x0, x19
00000000004a10cc	ldp	x29, x30, [sp, #0x10]
00000000004a10d0	ldp	x20, x19, [sp], #0x20
00000000004a10d4	ret
00000000004a10d8	mov	x20, x0
00000000004a10dc	mov	x0, x19
00000000004a10e0	bl	__ZN11UndoCommandD2Ev
00000000004a10e4	mov	x0, x20
00000000004a10e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveTLCSpot::Perform()`

- **符号原名**：`__ZN15UndoMoveTLCSpot7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000004a10f0	stp	x20, x19, [sp, #-0x20]!
00000000004a10f4	stp	x29, x30, [sp, #0x10]
00000000004a10f8	add	x29, sp, #0x10
00000000004a10fc	mov	x19, x0
00000000004a1100	bl	__ZN17UndoMovePlateItem7PerformEv
00000000004a1104	ldr	x0, [x19, #0x18]
00000000004a1108	cbz	x0, 0x4a1140
00000000004a110c	adrp	x1, 488 ; 0x689000
00000000004a1110	add	x1, x1, #0x2f8
00000000004a1114	adrp	x2, 517 ; 0x6a6000
00000000004a1118	add	x2, x2, #0xc00
00000000004a111c	mov	x3, #0x0
00000000004a1120	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004a1124	cbz	x0, 0x4a1140
00000000004a1128	ldr	d0, [x19, #0x38]
00000000004a112c	ldr	x8, [x0]
00000000004a1130	ldr	x1, [x8, #0x48]
00000000004a1134	ldp	x29, x30, [sp, #0x10]
00000000004a1138	ldp	x20, x19, [sp], #0x20
00000000004a113c	br	x1
00000000004a1140	ldp	x29, x30, [sp, #0x10]
00000000004a1144	ldp	x20, x19, [sp], #0x20
00000000004a1148	ret
```

### `UndoMoveTLCSpot::~UndoMoveTLCSpot()`

- **符号原名**：`__ZN15UndoMoveTLCSpotD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a11b0	stp	x29, x30, [sp, #-0x10]!
00000000004a11b4	mov	x29, sp
00000000004a11b8	bl	__ZN11UndoCommandD2Ev
00000000004a11bc	ldp	x29, x30, [sp], #0x10
00000000004a11c0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


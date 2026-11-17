# 类反汇编规范：`lcsfSingleScreen`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `lcsfSingleScreen::~lcsfSingleScreen()` | 17 | Medium |
| `lcsfSingleScreen::~lcsfSingleScreen()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `lcsfSingleScreen::~lcsfSingleScreen()`

- **符号原名**：`__ZN16lcsfSingleScreenD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000047464	stp	x20, x19, [sp, #-0x20]!
0000000000047468	stp	x29, x30, [sp, #0x10]
000000000004746c	add	x29, sp, #0x10
0000000000047470	mov	x19, x0
0000000000047474	adrp	x8, 2398 ; 0x9a5000
0000000000047478	add	x8, x8, #0xe38
000000000004747c	add	x8, x8, #0x10
0000000000047480	str	x8, [x0]
0000000000047484	ldr	x0, [x0, #0x8]
0000000000047488	cbz	x0, 0x47498
000000000004748c	ldr	x8, [x0]
0000000000047490	ldr	x8, [x8, #0x8]
0000000000047494	blr	x8
0000000000047498	mov	x0, x19
000000000004749c	ldp	x29, x30, [sp, #0x10]
00000000000474a0	ldp	x20, x19, [sp], #0x20
00000000000474a4	ret
```

### `lcsfSingleScreen::~lcsfSingleScreen()`

- **符号原名**：`__ZN16lcsfSingleScreenD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000000474a8	stp	x20, x19, [sp, #-0x20]!
00000000000474ac	stp	x29, x30, [sp, #0x10]
00000000000474b0	add	x29, sp, #0x10
00000000000474b4	mov	x19, x0
00000000000474b8	adrp	x8, 2398 ; 0x9a5000
00000000000474bc	add	x8, x8, #0xe38
00000000000474c0	add	x8, x8, #0x10
00000000000474c4	str	x8, [x0]
00000000000474c8	ldr	x0, [x0, #0x8]
00000000000474cc	cbz	x0, 0x474dc
00000000000474d0	ldr	x8, [x0]
00000000000474d4	ldr	x8, [x8, #0x8]
00000000000474d8	blr	x8
00000000000474dc	mov	x0, x19
00000000000474e0	ldp	x29, x30, [sp, #0x10]
00000000000474e4	ldp	x20, x19, [sp], #0x20
00000000000474e8	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`ccCoordinateSource_Geom_Target`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCoordinateSource_Geom_Target::~ccCoordinateSource_Geom_Target()` | 1 | Trivial/Inline |
| `ccCoordinateSource_Geom_Target::~ccCoordinateSource_Geom_Target()` | 5 | Medium |
| `ccCoordinateSource_Geom_Target::GetAtom(int) const` | 5 | Medium |
| `ccCoordinateSource_Geom_Target::GetPoint(int) const` | 37 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCoordinateSource_Geom_Target::GetPoint(int) const`

- **符号原名**：`__ZNK30ccCoordinateSource_Geom_Target8GetPointEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000006098e0	stp	x20, x19, [sp, #-0x20]!
00000000006098e4	stp	x29, x30, [sp, #0x10]
00000000006098e8	add	x29, sp, #0x10
00000000006098ec	mov	x20, x1
00000000006098f0	mov	x19, x0
00000000006098f4	ldr	x8, [x0, #0xd8]
00000000006098f8	add	x0, x8, #0x560
00000000006098fc	bl	__ZNK5ccSet5IsMemEi
0000000000609900	cbz	w0, 0x609918
0000000000609904	mov	x0, x19
0000000000609908	mov	x1, x20
000000000060990c	ldp	x29, x30, [sp, #0x10]
0000000000609910	ldp	x20, x19, [sp], #0x20
0000000000609914	b	__ZNK23ccCoordinateSource_Geom8GetPointEi
0000000000609918	ldr	x8, [x19, #0xd8]
000000000060991c	ldr	w11, [x8, #0xb88]
0000000000609920	cmp	w11, #0x1
0000000000609924	b.lt	0x60994c
0000000000609928	mov	x9, #0x0
000000000060992c	ldr	x10, [x8, #0xd20]
0000000000609930	lsl	x11, x11, #2
0000000000609934	ldr	w12, [x10, x9]
0000000000609938	cmp	w12, w20
000000000060993c	b.eq	0x609954
0000000000609940	add	x9, x9, #0x4
0000000000609944	cmp	x11, x9
0000000000609948	b.ne	0x609934
000000000060994c	mov	w1, #-0x1
0000000000609950	b	0x60995c
0000000000609954	ldr	x8, [x8, #0xd38]
0000000000609958	ldr	w1, [x8, x9]
000000000060995c	ldr	x0, [x19, #0xe0]
0000000000609960	ldr	x8, [x0]
0000000000609964	ldr	x2, [x8, #0x110]
0000000000609968	ldp	x29, x30, [sp, #0x10]
000000000060996c	ldp	x20, x19, [sp], #0x20
0000000000609970	br	x2
```

### `ccCoordinateSource_Geom_Target::~ccCoordinateSource_Geom_Target()`

- **符号原名**：`__ZN30ccCoordinateSource_Geom_TargetD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006098b8	stp	x29, x30, [sp, #-0x10]!
00000000006098bc	mov	x29, sp
00000000006098c0	bl	__ZN23ccCoordinateSource_GeomD2Ev
00000000006098c4	ldp	x29, x30, [sp], #0x10
00000000006098c8	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccCoordinateSource_Geom_Target::GetAtom(int) const`

- **符号原名**：`__ZNK30ccCoordinateSource_Geom_Target7GetAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006098cc	ldr	x8, [x0, #0xd8]
00000000006098d0	ldr	x0, [x8, #0x448]
00000000006098d4	ldr	x8, [x0]
00000000006098d8	ldr	x2, [x8, #0x198]
00000000006098dc	br	x2
```


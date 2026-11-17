# 类反汇编规范：`UndoMoveStoichiometryGrid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveStoichiometryGrid::UndoMoveStoichiometryGrid(CDStoichiometryGrid*)` | 28 | Medium |
| `UndoMoveStoichiometryGrid::~UndoMoveStoichiometryGrid()` | 1 | Trivial/Inline |
| `UndoMoveStoichiometryGrid::~UndoMoveStoichiometryGrid()` | 5 | Medium |
| `UndoMoveStoichiometryGrid::Perform()` | 30 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveStoichiometryGrid::Perform()`

- **符号原名**：`__ZN25UndoMoveStoichiometryGrid7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003315e4	stp	x22, x21, [sp, #-0x30]!
00000000003315e8	stp	x20, x19, [sp, #0x10]
00000000003315ec	stp	x29, x30, [sp, #0x20]
00000000003315f0	add	x29, sp, #0x20
00000000003315f4	mov	x19, x0
00000000003315f8	ldr	x20, [x0, #0x18]
00000000003315fc	mov	w0, #0x38
0000000000331600	bl	0x5759bc ; symbol stub for: __Znwm
0000000000331604	mov	x21, x0
0000000000331608	mov	x1, x20
000000000033160c	bl	__ZN25UndoMoveStoichiometryGridC2EP19CDStoichiometryGrid
0000000000331610	ldr	x8, [x20]
0000000000331614	ldr	x8, [x8, #0x1c8]
0000000000331618	mov	x0, x20
000000000033161c	mov	x1, x21
0000000000331620	mov	w2, #0x1
0000000000331624	blr	x8
0000000000331628	ldr	x0, [x19, #0x18]
000000000033162c	add	x1, x19, #0x20
0000000000331630	ldr	x8, [x0]
0000000000331634	ldr	x2, [x8, #0x200]
0000000000331638	ldp	x29, x30, [sp, #0x20]
000000000033163c	ldp	x20, x19, [sp, #0x10]
0000000000331640	ldp	x22, x21, [sp], #0x30
0000000000331644	br	x2
0000000000331648	mov	x19, x0
000000000033164c	mov	x0, x21
0000000000331650	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000331654	mov	x0, x19
0000000000331658	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveStoichiometryGrid::UndoMoveStoichiometryGrid(CDStoichiometryGrid*)`

- **符号原名**：`__ZN25UndoMoveStoichiometryGridC2EP19CDStoichiometryGrid`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000033155c	stp	x20, x19, [sp, #-0x20]!
0000000000331560	stp	x29, x30, [sp, #0x10]
0000000000331564	add	x29, sp, #0x10
0000000000331568	mov	x20, x1
000000000033156c	mov	x19, x0
0000000000331570	ldr	x8, [x1, #0x70]
0000000000331574	ldr	x1, [x8, #0x8]
0000000000331578	mov	w2, #0xcb
000000000033157c	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000331580	adrp	x8, 876 ; 0x69d000
0000000000331584	add	x8, x8, #0x638
0000000000331588	add	x8, x8, #0x10
000000000033158c	str	x8, [x0]
0000000000331590	str	x20, [x0, #0x18]
0000000000331594	add	x8, x0, #0x20
0000000000331598	ldr	x9, [x20]
000000000033159c	ldr	x9, [x9, #0x1f8]
00000000003315a0	mov	x0, x20
00000000003315a4	blr	x9
00000000003315a8	mov	x0, x19
00000000003315ac	ldp	x29, x30, [sp, #0x10]
00000000003315b0	ldp	x20, x19, [sp], #0x20
00000000003315b4	ret
00000000003315b8	mov	x20, x0
00000000003315bc	mov	x0, x19
00000000003315c0	bl	__ZN11UndoCommandD2Ev
00000000003315c4	mov	x0, x20
00000000003315c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveStoichiometryGrid::~UndoMoveStoichiometryGrid()`

- **符号原名**：`__ZN25UndoMoveStoichiometryGridD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003315d0	stp	x29, x30, [sp, #-0x10]!
00000000003315d4	mov	x29, sp
00000000003315d8	bl	__ZN11UndoCommandD2Ev
00000000003315dc	ldp	x29, x30, [sp], #0x10
00000000003315e0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


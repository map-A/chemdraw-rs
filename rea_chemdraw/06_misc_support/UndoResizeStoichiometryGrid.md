# 类反汇编规范：`UndoResizeStoichiometryGrid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoResizeStoichiometryGrid::UndoResizeStoichiometryGrid(CDStoichiometryGrid*, int, double)` | 22 | Medium |
| `UndoResizeStoichiometryGrid::UndoResizeStoichiometryGrid(CDStoichiometryGrid*, int, double)` | 22 | Medium |
| `UndoResizeStoichiometryGrid::Perform()` | 43 | Complex |
| `UndoResizeStoichiometryGrid::~UndoResizeStoichiometryGrid()` | 1 | Trivial/Inline |
| `UndoResizeStoichiometryGrid::~UndoResizeStoichiometryGrid()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoResizeStoichiometryGrid::Perform()`

- **符号原名**：`__ZN27UndoResizeStoichiometryGrid7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000322ca0	stp	d9, d8, [sp, #-0x40]!
0000000000322ca4	stp	x22, x21, [sp, #0x10]
0000000000322ca8	stp	x20, x19, [sp, #0x20]
0000000000322cac	stp	x29, x30, [sp, #0x30]
0000000000322cb0	add	x29, sp, #0x30
0000000000322cb4	mov	x19, x0
0000000000322cb8	ldr	x20, [x0, #0x18]
0000000000322cbc	mov	w0, #0x30
0000000000322cc0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000322cc4	mov	x21, x0
0000000000322cc8	ldr	w22, [x19, #0x20]
0000000000322ccc	ldr	d8, [x19, #0x28]
0000000000322cd0	ldr	x8, [x20, #0x70]
0000000000322cd4	ldr	x1, [x8, #0x8]
0000000000322cd8	mov	w2, #0xcd
0000000000322cdc	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000322ce0	adrp	x8, 891 ; 0x69d000
0000000000322ce4	add	x8, x8, #0x20
0000000000322ce8	str	x8, [x21]
0000000000322cec	str	x20, [x21, #0x18]
0000000000322cf0	str	w22, [x21, #0x20]
0000000000322cf4	fneg	d0, d8
0000000000322cf8	str	d0, [x21, #0x28]
0000000000322cfc	ldr	x8, [x20]
0000000000322d00	ldr	x8, [x8, #0x1c8]
0000000000322d04	mov	x0, x20
0000000000322d08	mov	x1, x21
0000000000322d0c	mov	w2, #0x1
0000000000322d10	blr	x8
0000000000322d14	ldr	x0, [x19, #0x18]
0000000000322d18	ldr	w1, [x19, #0x20]
0000000000322d1c	ldr	d0, [x19, #0x28]
0000000000322d20	fcvtzs	w2, d0
0000000000322d24	ldp	x29, x30, [sp, #0x30]
0000000000322d28	ldp	x20, x19, [sp, #0x20]
0000000000322d2c	ldp	x22, x21, [sp, #0x10]
0000000000322d30	ldp	d9, d8, [sp], #0x40
0000000000322d34	b	__ZN19CDStoichiometryGrid15ShiftColumnEdgeEii
0000000000322d38	mov	x19, x0
0000000000322d3c	mov	x0, x21
0000000000322d40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000322d44	mov	x0, x19
0000000000322d48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoResizeStoichiometryGrid::UndoResizeStoichiometryGrid(CDStoichiometryGrid*, int, double)`

- **符号原名**：`__ZN27UndoResizeStoichiometryGridC2EP19CDStoichiometryGridid`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000322bf0	stp	d9, d8, [sp, #-0x30]!
0000000000322bf4	stp	x20, x19, [sp, #0x10]
0000000000322bf8	stp	x29, x30, [sp, #0x20]
0000000000322bfc	add	x29, sp, #0x20
0000000000322c00	fmov	d8, d0
0000000000322c04	mov	x19, x2
0000000000322c08	mov	x20, x1
0000000000322c0c	ldr	x8, [x1, #0x70]
0000000000322c10	ldr	x1, [x8, #0x8]
0000000000322c14	mov	w2, #0xcd
0000000000322c18	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000322c1c	adrp	x8, 891 ; 0x69d000
0000000000322c20	add	x8, x8, #0x20
0000000000322c24	str	x8, [x0]
0000000000322c28	str	x20, [x0, #0x18]
0000000000322c2c	str	w19, [x0, #0x20]
0000000000322c30	fneg	d0, d8
0000000000322c34	str	d0, [x0, #0x28]
0000000000322c38	ldp	x29, x30, [sp, #0x20]
0000000000322c3c	ldp	x20, x19, [sp, #0x10]
0000000000322c40	ldp	d9, d8, [sp], #0x30
0000000000322c44	ret
```

### `UndoResizeStoichiometryGrid::UndoResizeStoichiometryGrid(CDStoichiometryGrid*, int, double)`

- **符号原名**：`__ZN27UndoResizeStoichiometryGridC1EP19CDStoichiometryGridid`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000322c48	stp	d9, d8, [sp, #-0x30]!
0000000000322c4c	stp	x20, x19, [sp, #0x10]
0000000000322c50	stp	x29, x30, [sp, #0x20]
0000000000322c54	add	x29, sp, #0x20
0000000000322c58	fmov	d8, d0
0000000000322c5c	mov	x19, x2
0000000000322c60	mov	x20, x1
0000000000322c64	ldr	x8, [x1, #0x70]
0000000000322c68	ldr	x1, [x8, #0x8]
0000000000322c6c	mov	w2, #0xcd
0000000000322c70	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000322c74	adrp	x8, 891 ; 0x69d000
0000000000322c78	add	x8, x8, #0x20
0000000000322c7c	str	x8, [x0]
0000000000322c80	str	x20, [x0, #0x18]
0000000000322c84	str	w19, [x0, #0x20]
0000000000322c88	fneg	d0, d8
0000000000322c8c	str	d0, [x0, #0x28]
0000000000322c90	ldp	x29, x30, [sp, #0x20]
0000000000322c94	ldp	x20, x19, [sp, #0x10]
0000000000322c98	ldp	d9, d8, [sp], #0x30
0000000000322c9c	ret
```

### `UndoResizeStoichiometryGrid::~UndoResizeStoichiometryGrid()`

- **符号原名**：`__ZN27UndoResizeStoichiometryGridD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003302a0	stp	x29, x30, [sp, #-0x10]!
00000000003302a4	mov	x29, sp
00000000003302a8	bl	__ZN11UndoCommandD2Ev
00000000003302ac	ldp	x29, x30, [sp], #0x10
00000000003302b0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


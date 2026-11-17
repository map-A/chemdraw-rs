# 类反汇编规范：`UndoSetBasePairs`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSetBasePairs::~UndoSetBasePairs()` | 1 | Trivial/Inline |
| `UndoSetBasePairs::~UndoSetBasePairs()` | 5 | Medium |
| `UndoSetBasePairs::Perform()` | 36 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSetBasePairs::Perform()`

- **符号原名**：`__ZN16UndoSetBasePairs7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000003eba1c	stp	x22, x21, [sp, #-0x30]!
00000000003eba20	stp	x20, x19, [sp, #0x10]
00000000003eba24	stp	x29, x30, [sp, #0x20]
00000000003eba28	add	x29, sp, #0x20
00000000003eba2c	mov	x19, x0
00000000003eba30	ldr	x20, [x0, #0x18]
00000000003eba34	mov	w0, #0x28
00000000003eba38	bl	0x5759bc ; symbol stub for: __Znwm
00000000003eba3c	mov	x21, x0
00000000003eba40	ldr	x8, [x20, #0x70]
00000000003eba44	ldr	x1, [x8, #0x8]
00000000003eba48	mov	w2, #0xcd
00000000003eba4c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003eba50	adrp	x8, 699 ; 0x6a6000
00000000003eba54	add	x8, x8, #0x430
00000000003eba58	add	x8, x8, #0x10
00000000003eba5c	str	x8, [x21]
00000000003eba60	ldrsw	x8, [x20, #0x120]
00000000003eba64	stp	x20, x8, [x21, #0x18]
00000000003eba68	ldr	x8, [x20]
00000000003eba6c	ldr	x8, [x8, #0x1c8]
00000000003eba70	mov	x0, x20
00000000003eba74	mov	x1, x21
00000000003eba78	mov	w2, #0x1
00000000003eba7c	blr	x8
00000000003eba80	ldr	x0, [x19, #0x18]
00000000003eba84	ldr	w1, [x19, #0x20]
00000000003eba88	ldp	x29, x30, [sp, #0x20]
00000000003eba8c	ldp	x20, x19, [sp, #0x10]
00000000003eba90	ldp	x22, x21, [sp], #0x30
00000000003eba94	b	__ZN12CDPlasmidMap18SetNumberBasePairsEi
00000000003eba98	mov	x19, x0
00000000003eba9c	mov	x0, x21
00000000003ebaa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ebaa4	mov	x0, x19
00000000003ebaa8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSetBasePairs::~UndoSetBasePairs()`

- **符号原名**：`__ZN16UndoSetBasePairsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003eba08	stp	x29, x30, [sp, #-0x10]!
00000000003eba0c	mov	x29, sp
00000000003eba10	bl	__ZN11UndoCommandD2Ev
00000000003eba14	ldp	x29, x30, [sp], #0x10
00000000003eba18	b	0x5759a4 ; symbol stub for: __ZdlPv
```


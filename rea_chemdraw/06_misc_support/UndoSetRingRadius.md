# 类反汇编规范：`UndoSetRingRadius`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSetRingRadius::~UndoSetRingRadius()` | 1 | Trivial/Inline |
| `UndoSetRingRadius::~UndoSetRingRadius()` | 5 | Medium |
| `UndoSetRingRadius::Perform()` | 37 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSetRingRadius::Perform()`

- **符号原名**：`__ZN17UndoSetRingRadius7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000003eb970	stp	x22, x21, [sp, #-0x30]!
00000000003eb974	stp	x20, x19, [sp, #0x10]
00000000003eb978	stp	x29, x30, [sp, #0x20]
00000000003eb97c	add	x29, sp, #0x20
00000000003eb980	mov	x19, x0
00000000003eb984	ldr	x20, [x0, #0x18]
00000000003eb988	mov	w0, #0x28
00000000003eb98c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003eb990	mov	x21, x0
00000000003eb994	ldr	x8, [x20, #0x70]
00000000003eb998	ldr	x1, [x8, #0x8]
00000000003eb99c	mov	w2, #0xcd
00000000003eb9a0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003eb9a4	adrp	x8, 699 ; 0x6a6000
00000000003eb9a8	add	x8, x8, #0x3e8
00000000003eb9ac	add	x8, x8, #0x10
00000000003eb9b0	str	x8, [x21]
00000000003eb9b4	str	x20, [x21, #0x18]
00000000003eb9b8	ldr	d0, [x20, #0x128]
00000000003eb9bc	str	d0, [x21, #0x20]
00000000003eb9c0	ldr	x8, [x20]
00000000003eb9c4	ldr	x8, [x8, #0x1c8]
00000000003eb9c8	mov	x0, x20
00000000003eb9cc	mov	x1, x21
00000000003eb9d0	mov	w2, #0x1
00000000003eb9d4	blr	x8
00000000003eb9d8	ldr	x0, [x19, #0x18]
00000000003eb9dc	ldr	d0, [x19, #0x20]
00000000003eb9e0	ldp	x29, x30, [sp, #0x20]
00000000003eb9e4	ldp	x20, x19, [sp, #0x10]
00000000003eb9e8	ldp	x22, x21, [sp], #0x30
00000000003eb9ec	b	__ZN12CDPlasmidMap13SetRingRadiusEd
00000000003eb9f0	mov	x19, x0
00000000003eb9f4	mov	x0, x21
00000000003eb9f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eb9fc	mov	x0, x19
00000000003eba00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSetRingRadius::~UndoSetRingRadius()`

- **符号原名**：`__ZN17UndoSetRingRadiusD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003eb95c	stp	x29, x30, [sp, #-0x10]!
00000000003eb960	mov	x29, sp
00000000003eb964	bl	__ZN11UndoCommandD2Ev
00000000003eb968	ldp	x29, x30, [sp], #0x10
00000000003eb96c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


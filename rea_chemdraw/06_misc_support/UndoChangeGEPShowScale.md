# 类反汇编规范：`UndoChangeGEPShowScale`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeGEPShowScale::~UndoChangeGEPShowScale()` | 1 | Trivial/Inline |
| `UndoChangeGEPShowScale::~UndoChangeGEPShowScale()` | 5 | Medium |
| `UndoChangeGEPShowScale::Perform()` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeGEPShowScale::Perform()`

- **符号原名**：`__ZN22UndoChangeGEPShowScale7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000033a9c4	stp	x20, x19, [sp, #-0x20]!
000000000033a9c8	stp	x29, x30, [sp, #0x10]
000000000033a9cc	add	x29, sp, #0x10
000000000033a9d0	mov	x19, x0
000000000033a9d4	ldr	x0, [x0, #0x18]
000000000033a9d8	ldrb	w1, [x19, #0x28]
000000000033a9dc	ldr	x8, [x0]
000000000033a9e0	ldr	x8, [x8, #0x550]
000000000033a9e4	blr	x8
000000000033a9e8	ldp	x0, x8, [x19, #0x18]
000000000033a9ec	ldr	x9, [x0, #0xf0]
000000000033a9f0	cmp	x9, x8
000000000033a9f4	b.eq	0x33aa0c
000000000033a9f8	str	x8, [x0, #0xf0]
000000000033a9fc	ldr	x8, [x0]
000000000033aa00	ldr	x8, [x8, #0xb0]
000000000033aa04	blr	x8
000000000033aa08	ldr	x0, [x19, #0x18]
000000000033aa0c	ldr	w1, [x19, #0x2c]
000000000033aa10	bl	__ZN10CDGEPPlate12SetScaleUnitE9PlateUnit
000000000033aa14	ldr	x0, [x19, #0x18]
000000000033aa18	ldp	d0, d1, [x19, #0x38]
000000000033aa1c	bl	__ZN10CDGEPPlate8SetRangeEdd
000000000033aa20	ldr	x0, [x19, #0x18]
000000000033aa24	bl	__ZN10CDGEPPlate15RepositionBandsEv
000000000033aa28	ldr	x0, [x19, #0x20]
000000000033aa2c	cbz	x0, 0x33aa3c
000000000033aa30	ldp	x29, x30, [sp, #0x10]
000000000033aa34	ldp	x20, x19, [sp], #0x20
000000000033aa38	b	__ZN11SXPlateView12GenerateMapsEv
000000000033aa3c	ldp	x29, x30, [sp, #0x10]
000000000033aa40	ldp	x20, x19, [sp], #0x20
000000000033aa44	ret
```

### `UndoChangeGEPShowScale::~UndoChangeGEPShowScale()`

- **符号原名**：`__ZN22UndoChangeGEPShowScaleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000033a9b0	stp	x29, x30, [sp, #-0x10]!
000000000033a9b4	mov	x29, sp
000000000033a9b8	bl	__ZN11UndoCommandD2Ev
000000000033a9bc	ldp	x29, x30, [sp], #0x10
000000000033a9c0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


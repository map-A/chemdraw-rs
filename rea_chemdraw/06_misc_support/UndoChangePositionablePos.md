# 类反汇编规范：`UndoChangePositionablePos`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangePositionablePos::Perform()` | 37 | Complex |
| `UndoChangePositionablePos::~UndoChangePositionablePos()` | 1 | Trivial/Inline |
| `UndoChangePositionablePos::~UndoChangePositionablePos()` | 5 | Medium |
| `UndoChangePositionablePos::UndoChangePositionablePos(CDPositionableObject*)` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangePositionablePos::Perform()`

- **符号原名**：`__ZN25UndoChangePositionablePos7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000027fac4	stp	x20, x19, [sp, #-0x20]!
000000000027fac8	stp	x29, x30, [sp, #0x10]
000000000027facc	add	x29, sp, #0x10
000000000027fad0	mov	x19, x0
000000000027fad4	mov	w0, #0x48
000000000027fad8	bl	0x5759bc ; symbol stub for: __Znwm
000000000027fadc	mov	x20, x0
000000000027fae0	ldr	x1, [x19, #0x18]
000000000027fae4	bl	__ZN25UndoChangePositionablePosC2EP20CDPositionableObject
000000000027fae8	mov	x0, x19
000000000027faec	mov	x1, x20
000000000027faf0	mov	w2, #0x1
000000000027faf4	bl	__ZN11UndoCommand12UndoByObjectEPS_b
000000000027faf8	ldr	x0, [x19, #0x18]
000000000027fafc	ldr	x8, [x0]
000000000027fb00	ldr	x8, [x8, #0x10]
000000000027fb04	blr	x8
000000000027fb08	ldr	x0, [x19, #0x18]
000000000027fb0c	ldr	w1, [x19, #0x20]
000000000027fb10	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
000000000027fb14	ldr	x0, [x19, #0x18]
000000000027fb18	ldr	d0, [x19, #0x28]
000000000027fb1c	bl	__ZN20CDPositionableObject19SetPositioningAngleEd
000000000027fb20	ldr	x0, [x19, #0x18]
000000000027fb24	add	x1, x19, #0x30
000000000027fb28	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
000000000027fb2c	ldr	x0, [x19, #0x18]
000000000027fb30	ldr	x8, [x0]
000000000027fb34	ldr	x1, [x8, #0x10]
000000000027fb38	ldp	x29, x30, [sp, #0x10]
000000000027fb3c	ldp	x20, x19, [sp], #0x20
000000000027fb40	br	x1
000000000027fb44	mov	x19, x0
000000000027fb48	mov	x0, x20
000000000027fb4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027fb50	mov	x0, x19
000000000027fb54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangePositionablePos::UndoChangePositionablePos(CDPositionableObject*)`

- **符号原名**：`__ZN25UndoChangePositionablePosC2EP20CDPositionableObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000281070	stp	x20, x19, [sp, #-0x20]!
0000000000281074	stp	x29, x30, [sp, #0x10]
0000000000281078	add	x29, sp, #0x10
000000000028107c	mov	x19, x1
0000000000281080	mov	x20, x0
0000000000281084	ldr	x8, [x1]
0000000000281088	ldr	x8, [x8, #0x18]
000000000028108c	mov	x0, x1
0000000000281090	blr	x8
0000000000281094	ldr	x1, [x0, #0x8]
0000000000281098	mov	x0, x20
000000000028109c	mov	w2, #0xcb
00000000002810a0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002810a4	adrp	x8, 1046 ; 0x697000
00000000002810a8	add	x8, x8, #0x5e0
00000000002810ac	str	x8, [x20]
00000000002810b0	str	x19, [x20, #0x18]
00000000002810b4	ldr	w8, [x19, #0x8]
00000000002810b8	str	w8, [x20, #0x20]
00000000002810bc	ldr	q0, [x19, #0x10]
00000000002810c0	stur	q0, [x20, #0x28]
00000000002810c4	ldr	q0, [x19, #0x20]
00000000002810c8	stur	q0, [x20, #0x38]
00000000002810cc	ldp	x29, x30, [sp, #0x10]
00000000002810d0	ldp	x20, x19, [sp], #0x20
00000000002810d4	ret
```

### `UndoChangePositionablePos::~UndoChangePositionablePos()`

- **符号原名**：`__ZN25UndoChangePositionablePosD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000281034	stp	x29, x30, [sp, #-0x10]!
0000000000281038	mov	x29, sp
000000000028103c	bl	__ZN11UndoCommandD2Ev
0000000000281040	ldp	x29, x30, [sp], #0x10
0000000000281044	b	0x5759a4 ; symbol stub for: __ZdlPv
```


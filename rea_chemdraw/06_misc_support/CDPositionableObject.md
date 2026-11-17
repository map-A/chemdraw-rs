# 类反汇编规范：`CDPositionableObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPositionableObject::SetPositioning(PositioningType)` | 32 | Medium |
| `CDPositionableObject::SetPositioningAngle(double)` | 34 | Complex |
| `CDPositionableObject::SetPositioningOffset(cs::PointTemplate3D<double> const&)` | 45 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPositionableObject::SetPositioningOffset(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000027fb58	stp	x22, x21, [sp, #-0x30]!
000000000027fb5c	stp	x20, x19, [sp, #0x10]
000000000027fb60	stp	x29, x30, [sp, #0x20]
000000000027fb64	add	x29, sp, #0x20
000000000027fb68	mov	x20, x1
000000000027fb6c	mov	x19, x0
000000000027fb70	ldr	d0, [x1]
000000000027fb74	ldr	d1, [x0, #0x18]
000000000027fb78	fcmp	d0, d1
000000000027fb7c	b.ne	0x27fba0
000000000027fb80	ldr	d0, [x20, #0x8]
000000000027fb84	ldr	d1, [x19, #0x20]
000000000027fb88	fcmp	d0, d1
000000000027fb8c	b.ne	0x27fba0
000000000027fb90	ldr	d0, [x20, #0x10]
000000000027fb94	ldr	d1, [x19, #0x28]
000000000027fb98	fcmp	d0, d1
000000000027fb9c	b.eq	0x27fbe8
000000000027fba0	ldr	x8, [x19]
000000000027fba4	ldr	x8, [x8, #0x18]
000000000027fba8	mov	x0, x19
000000000027fbac	blr	x8
000000000027fbb0	ldr	x21, [x0, #0x8]
000000000027fbb4	mov	w0, #0x48
000000000027fbb8	bl	0x5759bc ; symbol stub for: __Znwm
000000000027fbbc	mov	x22, x0
000000000027fbc0	mov	x1, x19
000000000027fbc4	bl	__ZN25UndoChangePositionablePosC2EP20CDPositionableObject
000000000027fbc8	mov	x0, x21
000000000027fbcc	mov	x1, x22
000000000027fbd0	mov	w2, #0x0
000000000027fbd4	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
000000000027fbd8	ldr	q0, [x20]
000000000027fbdc	stur	q0, [x19, #0x18]
000000000027fbe0	ldr	d0, [x20, #0x10]
000000000027fbe4	str	d0, [x19, #0x28]
000000000027fbe8	ldp	x29, x30, [sp, #0x20]
000000000027fbec	ldp	x20, x19, [sp, #0x10]
000000000027fbf0	ldp	x22, x21, [sp], #0x30
000000000027fbf4	ret
000000000027fbf8	mov	x19, x0
000000000027fbfc	mov	x0, x22
000000000027fc00	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027fc04	mov	x0, x19
000000000027fc08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPositionableObject::SetPositioningAngle(double)`

- **符号原名**：`__ZN20CDPositionableObject19SetPositioningAngleEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000027f834	stp	d9, d8, [sp, #-0x40]!
000000000027f838	stp	x22, x21, [sp, #0x10]
000000000027f83c	stp	x20, x19, [sp, #0x20]
000000000027f840	stp	x29, x30, [sp, #0x30]
000000000027f844	add	x29, sp, #0x30
000000000027f848	fmov	d8, d0
000000000027f84c	ldr	d0, [x0, #0x10]
000000000027f850	fcmp	d0, d8
000000000027f854	b.eq	0x27f894
000000000027f858	mov	x19, x0
000000000027f85c	ldr	x8, [x0]
000000000027f860	ldr	x8, [x8, #0x18]
000000000027f864	blr	x8
000000000027f868	ldr	x20, [x0, #0x8]
000000000027f86c	mov	w0, #0x48
000000000027f870	bl	0x5759bc ; symbol stub for: __Znwm
000000000027f874	mov	x21, x0
000000000027f878	mov	x1, x19
000000000027f87c	bl	__ZN25UndoChangePositionablePosC2EP20CDPositionableObject
000000000027f880	mov	x0, x20
000000000027f884	mov	x1, x21
000000000027f888	mov	w2, #0x0
000000000027f88c	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
000000000027f890	str	d8, [x19, #0x10]
000000000027f894	ldp	x29, x30, [sp, #0x30]
000000000027f898	ldp	x20, x19, [sp, #0x20]
000000000027f89c	ldp	x22, x21, [sp, #0x10]
000000000027f8a0	ldp	d9, d8, [sp], #0x40
000000000027f8a4	ret
000000000027f8a8	mov	x19, x0
000000000027f8ac	mov	x0, x21
000000000027f8b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027f8b4	mov	x0, x19
000000000027f8b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPositionableObject::SetPositioning(PositioningType)`

- **符号原名**：`__ZN20CDPositionableObject14SetPositioningE15PositioningType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000027f7b4	stp	x22, x21, [sp, #-0x30]!
000000000027f7b8	stp	x20, x19, [sp, #0x10]
000000000027f7bc	stp	x29, x30, [sp, #0x20]
000000000027f7c0	add	x29, sp, #0x20
000000000027f7c4	ldr	w8, [x0, #0x8]
000000000027f7c8	cmp	w8, w1
000000000027f7cc	b.eq	0x27f810
000000000027f7d0	mov	x19, x1
000000000027f7d4	mov	x20, x0
000000000027f7d8	ldr	x8, [x0]
000000000027f7dc	ldr	x8, [x8, #0x18]
000000000027f7e0	blr	x8
000000000027f7e4	ldr	x21, [x0, #0x8]
000000000027f7e8	mov	w0, #0x48
000000000027f7ec	bl	0x5759bc ; symbol stub for: __Znwm
000000000027f7f0	mov	x22, x0
000000000027f7f4	mov	x1, x20
000000000027f7f8	bl	__ZN25UndoChangePositionablePosC2EP20CDPositionableObject
000000000027f7fc	mov	x0, x21
000000000027f800	mov	x1, x22
000000000027f804	mov	w2, #0x0
000000000027f808	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
000000000027f80c	str	w19, [x20, #0x8]
000000000027f810	ldp	x29, x30, [sp, #0x20]
000000000027f814	ldp	x20, x19, [sp, #0x10]
000000000027f818	ldp	x22, x21, [sp], #0x30
000000000027f81c	ret
000000000027f820	mov	x19, x0
000000000027f824	mov	x0, x22
000000000027f828	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027f82c	mov	x0, x19
000000000027f830	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


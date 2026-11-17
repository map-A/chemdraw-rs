# 类反汇编规范：`UndoColorObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoColorObject::UndoColorObject(CDObject*)` | 27 | Medium |
| `UndoColorObject::UndoColorObject(CDObject*)` | 1 | Trivial/Inline |
| `UndoColorObject::Perform()` | 44 | Complex |
| `UndoColorObject::~UndoColorObject()` | 1 | Trivial/Inline |
| `UndoColorObject::~UndoColorObject()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoColorObject::Perform()`

- **符号原名**：`__ZN15UndoColorObject7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000001eba24	stp	x22, x21, [sp, #-0x30]!
00000000001eba28	stp	x20, x19, [sp, #0x10]
00000000001eba2c	stp	x29, x30, [sp, #0x20]
00000000001eba30	add	x29, sp, #0x20
00000000001eba34	mov	x19, x0
00000000001eba38	ldr	x20, [x0, #0x18]
00000000001eba3c	mov	w0, #0x30
00000000001eba40	bl	0x5759bc ; symbol stub for: __Znwm
00000000001eba44	mov	x21, x0
00000000001eba48	mov	x1, x20
00000000001eba4c	bl	__ZN15UndoColorObjectC2EP8CDObject
00000000001eba50	ldr	x8, [x20]
00000000001eba54	ldr	x8, [x8, #0x1c8]
00000000001eba58	mov	x0, x20
00000000001eba5c	mov	x1, x21
00000000001eba60	mov	w2, #0x1
00000000001eba64	blr	x8
00000000001eba68	ldr	x20, [x19, #0x18]
00000000001eba6c	adrp	x1, 1192 ; 0x693000
00000000001eba70	add	x1, x1, #0x818
00000000001eba74	adrp	x2, 1211 ; 0x6a6000
00000000001eba78	add	x2, x2, #0x310
00000000001eba7c	mov	x0, x20
00000000001eba80	mov	x3, #0x0
00000000001eba84	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001eba88	cbz	x0, 0x1ebaa0
00000000001eba8c	ldr	x8, [x20]
00000000001eba90	ldr	x8, [x8, #0xb0]
00000000001eba94	mov	x0, x20
00000000001eba98	blr	x8
00000000001eba9c	ldr	x20, [x19, #0x18]
00000000001ebaa0	add	x1, x19, #0x20
00000000001ebaa4	ldr	x8, [x20]
00000000001ebaa8	ldr	x2, [x8, #0x318]
00000000001ebaac	mov	x0, x20
00000000001ebab0	ldp	x29, x30, [sp, #0x20]
00000000001ebab4	ldp	x20, x19, [sp, #0x10]
00000000001ebab8	ldp	x22, x21, [sp], #0x30
00000000001ebabc	br	x2
00000000001ebac0	mov	x19, x0
00000000001ebac4	mov	x0, x21
00000000001ebac8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebacc	mov	x0, x19
00000000001ebad0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoColorObject::UndoColorObject(CDObject*)`

- **符号原名**：`__ZN15UndoColorObjectC2EP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000001eb9b4	stp	x20, x19, [sp, #-0x20]!
00000000001eb9b8	stp	x29, x30, [sp, #0x10]
00000000001eb9bc	add	x29, sp, #0x10
00000000001eb9c0	mov	x20, x1
00000000001eb9c4	mov	x19, x0
00000000001eb9c8	ldr	x8, [x1, #0x70]
00000000001eb9cc	ldr	x1, [x8, #0x8]
00000000001eb9d0	mov	w2, #0xde
00000000001eb9d4	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001eb9d8	adrp	x8, 1191 ; 0x692000
00000000001eb9dc	add	x8, x8, #0xbe8
00000000001eb9e0	str	x8, [x0]
00000000001eb9e4	str	x20, [x0, #0x18]
00000000001eb9e8	add	x8, x0, #0x20
00000000001eb9ec	ldr	x9, [x20]
00000000001eb9f0	ldr	x9, [x9, #0x308]
00000000001eb9f4	mov	x0, x20
00000000001eb9f8	blr	x9
00000000001eb9fc	mov	x0, x19
00000000001eba00	ldp	x29, x30, [sp, #0x10]
00000000001eba04	ldp	x20, x19, [sp], #0x20
00000000001eba08	ret
00000000001eba0c	mov	x20, x0
00000000001eba10	mov	x0, x19
00000000001eba14	bl	__ZN11UndoCommandD2Ev
00000000001eba18	mov	x0, x20
00000000001eba1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoColorObject::~UndoColorObject()`

- **符号原名**：`__ZN15UndoColorObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001ebad8	stp	x29, x30, [sp, #-0x10]!
00000000001ebadc	mov	x29, sp
00000000001ebae0	bl	__ZN11UndoCommandD2Ev
00000000001ebae4	ldp	x29, x30, [sp], #0x10
00000000001ebae8	b	0x5759a4 ; symbol stub for: __ZdlPv
```


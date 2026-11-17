# 类反汇编规范：`UndoMoveObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveObject::UndoMoveObject(CDObject*)` | 27 | Medium |
| `UndoMoveObject::UndoMoveObject(CDObject*)` | 1 | Trivial/Inline |
| `UndoMoveObject::Perform()` | 50 | Complex |
| `UndoMoveObject::~UndoMoveObject()` | 1 | Trivial/Inline |
| `UndoMoveObject::~UndoMoveObject()` | 5 | Medium |
| `UndoMoveObject::GetMovedObject() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveObject::Perform()`

- **符号原名**：`__ZN14UndoMoveObject7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000046ee00	stp	x20, x19, [sp, #-0x20]!
000000000046ee04	stp	x29, x30, [sp, #0x10]
000000000046ee08	add	x29, sp, #0x10
000000000046ee0c	mov	x19, x0
000000000046ee10	mov	w0, #0x38
000000000046ee14	bl	0x5759bc ; symbol stub for: __Znwm
000000000046ee18	mov	x20, x0
000000000046ee1c	ldr	x1, [x19, #0x18]
000000000046ee20	bl	__ZN14UndoMoveObjectC2EP8CDObject
000000000046ee24	mov	x0, x19
000000000046ee28	mov	x1, x20
000000000046ee2c	mov	w2, #0x1
000000000046ee30	bl	__ZN11UndoCommand12UndoByObjectEPS_b
000000000046ee34	ldr	x0, [x19, #0x18]
000000000046ee38	ldr	x8, [x0]
000000000046ee3c	ldr	x8, [x8, #0x1c0]
000000000046ee40	blr	x8
000000000046ee44	ldr	x0, [x19, #0x18]
000000000046ee48	add	x1, x19, #0x20
000000000046ee4c	ldr	x8, [x0]
000000000046ee50	ldr	x8, [x8, #0x200]
000000000046ee54	blr	x8
000000000046ee58	ldr	x20, [x19, #0x18]
000000000046ee5c	adrp	x1, 549 ; 0x693000
000000000046ee60	add	x1, x1, #0x818
000000000046ee64	adrp	x2, 551 ; 0x695000
000000000046ee68	add	x2, x2, #0xa68
000000000046ee6c	mov	x0, x20
000000000046ee70	mov	x3, #0x0
000000000046ee74	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046ee78	cbz	x0, 0x46ee9c
000000000046ee7c	ldr	w8, [x0, #0x118]
000000000046ee80	cmp	w8, #0x1
000000000046ee84	b.eq	0x46ee9c
000000000046ee88	ldr	x8, [x20]
000000000046ee8c	ldr	x8, [x8, #0x348]
000000000046ee90	mov	x0, x20
000000000046ee94	blr	x8
000000000046ee98	ldr	x20, [x19, #0x18]
000000000046ee9c	ldr	x8, [x20]
000000000046eea0	ldr	x1, [x8, #0x1c0]
000000000046eea4	mov	x0, x20
000000000046eea8	ldp	x29, x30, [sp, #0x10]
000000000046eeac	ldp	x20, x19, [sp], #0x20
000000000046eeb0	br	x1
000000000046eeb4	mov	x19, x0
000000000046eeb8	mov	x0, x20
000000000046eebc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046eec0	mov	x0, x19
000000000046eec4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveObject::UndoMoveObject(CDObject*)`

- **符号原名**：`__ZN14UndoMoveObjectC2EP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000046ed90	stp	x20, x19, [sp, #-0x20]!
000000000046ed94	stp	x29, x30, [sp, #0x10]
000000000046ed98	add	x29, sp, #0x10
000000000046ed9c	mov	x20, x1
000000000046eda0	mov	x19, x0
000000000046eda4	ldr	x8, [x1, #0x70]
000000000046eda8	ldr	x1, [x8, #0x8]
000000000046edac	mov	w2, #0xcb
000000000046edb0	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000046edb4	adrp	x8, 571 ; 0x6a9000
000000000046edb8	add	x8, x8, #0xd8
000000000046edbc	str	x8, [x0]
000000000046edc0	str	x20, [x0, #0x18]
000000000046edc4	add	x8, x0, #0x20
000000000046edc8	ldr	x9, [x20]
000000000046edcc	ldr	x9, [x9, #0x1f8]
000000000046edd0	mov	x0, x20
000000000046edd4	blr	x9
000000000046edd8	mov	x0, x19
000000000046eddc	ldp	x29, x30, [sp, #0x10]
000000000046ede0	ldp	x20, x19, [sp], #0x20
000000000046ede4	ret
000000000046ede8	mov	x20, x0
000000000046edec	mov	x0, x19
000000000046edf0	bl	__ZN11UndoCommandD2Ev
000000000046edf4	mov	x0, x20
000000000046edf8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveObject::~UndoMoveObject()`

- **符号原名**：`__ZN14UndoMoveObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000046f42c	stp	x29, x30, [sp, #-0x10]!
000000000046f430	mov	x29, sp
000000000046f434	bl	__ZN11UndoCommandD2Ev
000000000046f438	ldp	x29, x30, [sp], #0x10
000000000046f43c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


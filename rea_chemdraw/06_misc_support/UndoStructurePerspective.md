# 类反汇编规范：`UndoStructurePerspective`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoStructurePerspective::UndoStructurePerspective(CDObject&)` | 25 | Medium |
| `UndoStructurePerspective::UndoStructurePerspective(CDObject&)` | 1 | Trivial/Inline |
| `UndoStructurePerspective::Perform()` | 34 | Complex |
| `UndoStructurePerspective::~UndoStructurePerspective()` | 1 | Trivial/Inline |
| `UndoStructurePerspective::~UndoStructurePerspective()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoStructurePerspective::Perform()`

- **符号原名**：`__ZN24UndoStructurePerspective7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000002cfee0	stp	x22, x21, [sp, #-0x30]!
00000000002cfee4	stp	x20, x19, [sp, #0x10]
00000000002cfee8	stp	x29, x30, [sp, #0x20]
00000000002cfeec	add	x29, sp, #0x20
00000000002cfef0	mov	x19, x0
00000000002cfef4	ldr	x20, [x0, #0x18]
00000000002cfef8	mov	w0, #0x28
00000000002cfefc	bl	0x5759bc ; symbol stub for: __Znwm
00000000002cff00	mov	x21, x0
00000000002cff04	mov	x1, x20
00000000002cff08	bl	__ZN24UndoStructurePerspectiveC2ER8CDObject
00000000002cff0c	ldr	x8, [x20]
00000000002cff10	ldr	x8, [x8, #0x1c8]
00000000002cff14	mov	x0, x20
00000000002cff18	mov	x1, x21
00000000002cff1c	mov	w2, #0x1
00000000002cff20	blr	x8
00000000002cff24	ldr	x0, [x19, #0x18]
00000000002cff28	ldrb	w1, [x19, #0x20]
00000000002cff2c	ldr	x8, [x0]
00000000002cff30	ldr	x8, [x8, #0x3b8]
00000000002cff34	blr	x8
00000000002cff38	ldr	x0, [x19, #0x18]
00000000002cff3c	ldr	x8, [x0]
00000000002cff40	ldr	x1, [x8, #0xb0]
00000000002cff44	ldp	x29, x30, [sp, #0x20]
00000000002cff48	ldp	x20, x19, [sp, #0x10]
00000000002cff4c	ldp	x22, x21, [sp], #0x30
00000000002cff50	br	x1
00000000002cff54	mov	x19, x0
00000000002cff58	mov	x0, x21
00000000002cff5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cff60	mov	x0, x19
00000000002cff64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoStructurePerspective::UndoStructurePerspective(CDObject&)`

- **符号原名**：`__ZN24UndoStructurePerspectiveC2ER8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000002cfe78	stp	x20, x19, [sp, #-0x20]!
00000000002cfe7c	stp	x29, x30, [sp, #0x10]
00000000002cfe80	add	x29, sp, #0x10
00000000002cfe84	mov	x20, x1
00000000002cfe88	mov	x19, x0
00000000002cfe8c	ldr	x8, [x1, #0x70]
00000000002cfe90	ldr	x1, [x8, #0x8]
00000000002cfe94	mov	w2, #0x124
00000000002cfe98	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002cfe9c	adrp	x8, 972 ; 0x69b000
00000000002cfea0	add	x8, x8, #0xba8
00000000002cfea4	str	x8, [x0]
00000000002cfea8	str	x20, [x0, #0x18]
00000000002cfeac	mov	x0, x20
00000000002cfeb0	bl	__ZNK8CDObject14HasPerspectiveEv
00000000002cfeb4	strb	w0, [x19, #0x20]
00000000002cfeb8	mov	x0, x19
00000000002cfebc	ldp	x29, x30, [sp, #0x10]
00000000002cfec0	ldp	x20, x19, [sp], #0x20
00000000002cfec4	ret
00000000002cfec8	mov	x20, x0
00000000002cfecc	mov	x0, x19
00000000002cfed0	bl	__ZN11UndoCommandD2Ev
00000000002cfed4	mov	x0, x20
00000000002cfed8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoStructurePerspective::~UndoStructurePerspective()`

- **符号原名**：`__ZN24UndoStructurePerspectiveD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002cff6c	stp	x29, x30, [sp, #-0x10]!
00000000002cff70	mov	x29, sp
00000000002cff74	bl	__ZN11UndoCommandD2Ev
00000000002cff78	ldp	x29, x30, [sp], #0x10
00000000002cff7c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`UndoAddObj`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAddObj::UndoAddObj(CDObject*)` | 16 | Medium |
| `UndoAddObj::UndoAddObj(CDObject*)` | 16 | Medium |
| `UndoAddObj::Perform()` | 35 | Complex |
| `UndoAddObj::~UndoAddObj()` | 1 | Trivial/Inline |
| `UndoAddObj::~UndoAddObj()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAddObj::Perform()`

- **符号原名**：`__ZN10UndoAddObj7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000004cbe64	stp	x22, x21, [sp, #-0x30]!
00000000004cbe68	stp	x20, x19, [sp, #0x10]
00000000004cbe6c	stp	x29, x30, [sp, #0x20]
00000000004cbe70	add	x29, sp, #0x20
00000000004cbe74	mov	x19, x0
00000000004cbe78	mov	w0, #0x28
00000000004cbe7c	bl	0x5759bc ; symbol stub for: __Znwm
00000000004cbe80	mov	x20, x0
00000000004cbe84	ldr	x21, [x19, #0x18]
00000000004cbe88	ldr	x8, [x21, #0x70]
00000000004cbe8c	ldr	x1, [x8, #0x8]
00000000004cbe90	mov	w2, #0xf4
00000000004cbe94	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cbe98	adrp	x8, 482 ; 0x6ad000
00000000004cbe9c	add	x8, x8, #0xb80
00000000004cbea0	str	x8, [x20]
00000000004cbea4	ldr	x8, [x21, #0x68]
00000000004cbea8	stp	x21, x8, [x20, #0x18]
00000000004cbeac	mov	x0, x19
00000000004cbeb0	mov	x1, x20
00000000004cbeb4	mov	w2, #0x1
00000000004cbeb8	bl	__ZN11UndoCommand12UndoByObjectEPS_b
00000000004cbebc	ldr	x1, [x19, #0x18]
00000000004cbec0	ldr	x0, [x1, #0x70]
00000000004cbec4	bl	__ZN4Page12RemoveObjectEP8CDObject
00000000004cbec8	ldp	x0, x1, [x19, #0x18]
00000000004cbecc	ldp	x29, x30, [sp, #0x20]
00000000004cbed0	ldp	x20, x19, [sp, #0x10]
00000000004cbed4	ldp	x22, x21, [sp], #0x30
00000000004cbed8	b	__ZN8CDObject9SetParentEPS_
00000000004cbedc	mov	x19, x0
00000000004cbee0	mov	x0, x20
00000000004cbee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cbee8	mov	x0, x19
00000000004cbeec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddObj::UndoAddObj(CDObject*)`

- **符号原名**：`__ZN10UndoAddObjC2EP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000004cbde4	stp	x20, x19, [sp, #-0x20]!
00000000004cbde8	stp	x29, x30, [sp, #0x10]
00000000004cbdec	add	x29, sp, #0x10
00000000004cbdf0	mov	x19, x1
00000000004cbdf4	ldr	x8, [x1, #0x70]
00000000004cbdf8	ldr	x1, [x8, #0x8]
00000000004cbdfc	mov	w2, #0xf4
00000000004cbe00	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cbe04	adrp	x8, 482 ; 0x6ad000
00000000004cbe08	add	x8, x8, #0xb50
00000000004cbe0c	str	x8, [x0]
00000000004cbe10	ldr	x8, [x19, #0x68]
00000000004cbe14	stp	x19, x8, [x0, #0x18]
00000000004cbe18	ldp	x29, x30, [sp, #0x10]
00000000004cbe1c	ldp	x20, x19, [sp], #0x20
00000000004cbe20	ret
```

### `UndoAddObj::UndoAddObj(CDObject*)`

- **符号原名**：`__ZN10UndoAddObjC1EP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000004cbe24	stp	x20, x19, [sp, #-0x20]!
00000000004cbe28	stp	x29, x30, [sp, #0x10]
00000000004cbe2c	add	x29, sp, #0x10
00000000004cbe30	mov	x19, x1
00000000004cbe34	ldr	x8, [x1, #0x70]
00000000004cbe38	ldr	x1, [x8, #0x8]
00000000004cbe3c	mov	w2, #0xf4
00000000004cbe40	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cbe44	adrp	x8, 482 ; 0x6ad000
00000000004cbe48	add	x8, x8, #0xb50
00000000004cbe4c	str	x8, [x0]
00000000004cbe50	ldr	x8, [x19, #0x68]
00000000004cbe54	stp	x19, x8, [x0, #0x18]
00000000004cbe58	ldp	x29, x30, [sp, #0x10]
00000000004cbe5c	ldp	x20, x19, [sp], #0x20
00000000004cbe60	ret
```

### `UndoAddObj::~UndoAddObj()`

- **符号原名**：`__ZN10UndoAddObjD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004cf324	stp	x29, x30, [sp, #-0x10]!
00000000004cf328	mov	x29, sp
00000000004cf32c	bl	__ZN11UndoCommandD2Ev
00000000004cf330	ldp	x29, x30, [sp], #0x10
00000000004cf334	b	0x5759a4 ; symbol stub for: __ZdlPv
```


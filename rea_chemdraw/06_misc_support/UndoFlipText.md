# 类反汇编规范：`UndoFlipText`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoFlipText::UndoFlipText(CDText*)` | 17 | Medium |
| `UndoFlipText::UndoFlipText(CDText*)` | 17 | Medium |
| `UndoFlipText::Perform()` | 37 | Complex |
| `UndoFlipText::~UndoFlipText()` | 1 | Trivial/Inline |
| `UndoFlipText::~UndoFlipText()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoFlipText::Perform()`

- **符号原名**：`__ZN12UndoFlipText7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000000b8d38	stp	x22, x21, [sp, #-0x30]!
00000000000b8d3c	stp	x20, x19, [sp, #0x10]
00000000000b8d40	stp	x29, x30, [sp, #0x20]
00000000000b8d44	add	x29, sp, #0x20
00000000000b8d48	mov	x19, x0
00000000000b8d4c	ldr	x20, [x0, #0x18]
00000000000b8d50	mov	w0, #0x28
00000000000b8d54	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b8d58	mov	x21, x0
00000000000b8d5c	ldr	x8, [x20, #0x70]
00000000000b8d60	ldr	x1, [x8, #0x8]
00000000000b8d64	mov	w2, #0xda
00000000000b8d68	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000b8d6c	adrp	x8, 1481 ; 0x681000
00000000000b8d70	add	x8, x8, #0xef8
00000000000b8d74	str	x8, [x21]
00000000000b8d78	str	x20, [x21, #0x18]
00000000000b8d7c	ldr	w8, [x20, #0x188]
00000000000b8d80	str	w8, [x21, #0x20]
00000000000b8d84	ldr	x8, [x20]
00000000000b8d88	ldr	x8, [x8, #0x1c8]
00000000000b8d8c	mov	x0, x20
00000000000b8d90	mov	x1, x21
00000000000b8d94	mov	w2, #0x1
00000000000b8d98	blr	x8
00000000000b8d9c	ldr	x8, [x19, #0x18]
00000000000b8da0	ldr	w9, [x19, #0x20]
00000000000b8da4	str	w9, [x8, #0x188]
00000000000b8da8	ldp	x29, x30, [sp, #0x20]
00000000000b8dac	ldp	x20, x19, [sp, #0x10]
00000000000b8db0	ldp	x22, x21, [sp], #0x30
00000000000b8db4	ret
00000000000b8db8	mov	x19, x0
00000000000b8dbc	mov	x0, x21
00000000000b8dc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b8dc4	mov	x0, x19
00000000000b8dc8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoFlipText::UndoFlipText(CDText*)`

- **符号原名**：`__ZN12UndoFlipTextC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000b8cb0	stp	x20, x19, [sp, #-0x20]!
00000000000b8cb4	stp	x29, x30, [sp, #0x10]
00000000000b8cb8	add	x29, sp, #0x10
00000000000b8cbc	mov	x19, x1
00000000000b8cc0	ldr	x8, [x1, #0x70]
00000000000b8cc4	ldr	x1, [x8, #0x8]
00000000000b8cc8	mov	w2, #0xda
00000000000b8ccc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000b8cd0	adrp	x8, 1481 ; 0x681000
00000000000b8cd4	add	x8, x8, #0xef8
00000000000b8cd8	str	x8, [x0]
00000000000b8cdc	str	x19, [x0, #0x18]
00000000000b8ce0	ldr	w8, [x19, #0x188]
00000000000b8ce4	str	w8, [x0, #0x20]
00000000000b8ce8	ldp	x29, x30, [sp, #0x10]
00000000000b8cec	ldp	x20, x19, [sp], #0x20
00000000000b8cf0	ret
```

### `UndoFlipText::UndoFlipText(CDText*)`

- **符号原名**：`__ZN12UndoFlipTextC1EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000b8cf4	stp	x20, x19, [sp, #-0x20]!
00000000000b8cf8	stp	x29, x30, [sp, #0x10]
00000000000b8cfc	add	x29, sp, #0x10
00000000000b8d00	mov	x19, x1
00000000000b8d04	ldr	x8, [x1, #0x70]
00000000000b8d08	ldr	x1, [x8, #0x8]
00000000000b8d0c	mov	w2, #0xda
00000000000b8d10	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000b8d14	adrp	x8, 1481 ; 0x681000
00000000000b8d18	add	x8, x8, #0xef8
00000000000b8d1c	str	x8, [x0]
00000000000b8d20	str	x19, [x0, #0x18]
00000000000b8d24	ldr	w8, [x19, #0x188]
00000000000b8d28	str	w8, [x0, #0x20]
00000000000b8d2c	ldp	x29, x30, [sp, #0x10]
00000000000b8d30	ldp	x20, x19, [sp], #0x20
00000000000b8d34	ret
```

### `UndoFlipText::~UndoFlipText()`

- **符号原名**：`__ZN12UndoFlipTextD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000bb470	stp	x29, x30, [sp, #-0x10]!
00000000000bb474	mov	x29, sp
00000000000bb478	bl	__ZN11UndoCommandD2Ev
00000000000bb47c	ldp	x29, x30, [sp], #0x10
00000000000bb480	b	0x5759a4 ; symbol stub for: __ZdlPv
```


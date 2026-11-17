# 类反汇编规范：`UndoLineHeight`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoLineHeight::UndoLineHeight(CDText*)` | 25 | Medium |
| `UndoLineHeight::UndoLineHeight(CDText*)` | 1 | Trivial/Inline |
| `UndoLineHeight::Perform()` | 42 | Complex |
| `UndoLineHeight::~UndoLineHeight()` | 1 | Trivial/Inline |
| `UndoLineHeight::~UndoLineHeight()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoLineHeight::Perform()`

- **符号原名**：`__ZN14UndoLineHeight7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
0000000000061c7c	stp	x20, x19, [sp, #-0x20]!
0000000000061c80	stp	x29, x30, [sp, #0x10]
0000000000061c84	add	x29, sp, #0x10
0000000000061c88	mov	x19, x0
0000000000061c8c	mov	w0, #0x28
0000000000061c90	bl	0x5759bc ; symbol stub for: __Znwm
0000000000061c94	mov	x20, x0
0000000000061c98	ldr	x1, [x19, #0x18]
0000000000061c9c	bl	__ZN14UndoLineHeightC2EP6CDText
0000000000061ca0	mov	x0, x19
0000000000061ca4	mov	x1, x20
0000000000061ca8	mov	w2, #0x1
0000000000061cac	bl	__ZN11UndoCommand12UndoByObjectEPS_b
0000000000061cb0	ldr	x0, [x19, #0x18]
0000000000061cb4	ldr	w1, [x19, #0x20]
0000000000061cb8	bl	__ZN6CDText13SetLineHeightEi
0000000000061cbc	ldr	x20, [x19, #0x18]
0000000000061cc0	ldr	x0, [x20, #0x70]
0000000000061cc4	bl	__ZNK4Page20GetEditingTextObjectEv
0000000000061cc8	cmp	x20, x0
0000000000061ccc	b.eq	0x61ce8
0000000000061cd0	ldr	x0, [x19, #0x18]
0000000000061cd4	ldr	x8, [x0]
0000000000061cd8	ldr	x1, [x8, #0xb0]
0000000000061cdc	ldp	x29, x30, [sp, #0x10]
0000000000061ce0	ldp	x20, x19, [sp], #0x20
0000000000061ce4	br	x1
0000000000061ce8	ldr	x8, [x19, #0x18]
0000000000061cec	ldr	x0, [x8, #0x70]
0000000000061cf0	bl	__ZNK4Page19GetActiveTextEditorEv
0000000000061cf4	cbz	x0, 0x61cd0
0000000000061cf8	ldr	x8, [x19, #0x18]
0000000000061cfc	ldr	x8, [x8, #0x70]
0000000000061d00	ldr	x0, [x8, #0x8]
0000000000061d04	ldp	x29, x30, [sp, #0x10]
0000000000061d08	ldp	x20, x19, [sp], #0x20
0000000000061d0c	b	__Z12InvalEditRecP12DocumentBase
0000000000061d10	mov	x19, x0
0000000000061d14	mov	x0, x20
0000000000061d18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000061d1c	mov	x0, x19
0000000000061d20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoLineHeight::UndoLineHeight(CDText*)`

- **符号原名**：`__ZN14UndoLineHeightC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000061c14	stp	x20, x19, [sp, #-0x20]!
0000000000061c18	stp	x29, x30, [sp, #0x10]
0000000000061c1c	add	x29, sp, #0x10
0000000000061c20	mov	x20, x1
0000000000061c24	mov	x19, x0
0000000000061c28	ldr	x8, [x1, #0x70]
0000000000061c2c	ldr	x1, [x8, #0x8]
0000000000061c30	mov	w2, #0xe0
0000000000061c34	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000061c38	adrp	x8, 1565 ; 0x67e000
0000000000061c3c	add	x8, x8, #0xa78
0000000000061c40	str	x8, [x0]
0000000000061c44	str	x20, [x0, #0x18]
0000000000061c48	mov	x0, x20
0000000000061c4c	bl	__ZNK6CDText13GetLineHeightEv
0000000000061c50	str	w0, [x19, #0x20]
0000000000061c54	mov	x0, x19
0000000000061c58	ldp	x29, x30, [sp, #0x10]
0000000000061c5c	ldp	x20, x19, [sp], #0x20
0000000000061c60	ret
0000000000061c64	mov	x20, x0
0000000000061c68	mov	x0, x19
0000000000061c6c	bl	__ZN11UndoCommandD2Ev
0000000000061c70	mov	x0, x20
0000000000061c74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoLineHeight::~UndoLineHeight()`

- **符号原名**：`__ZN14UndoLineHeightD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000061d58	stp	x29, x30, [sp, #-0x10]!
0000000000061d5c	mov	x29, sp
0000000000061d60	bl	__ZN11UndoCommandD2Ev
0000000000061d64	ldp	x29, x30, [sp], #0x10
0000000000061d68	b	0x5759a4 ; symbol stub for: __ZdlPv
```


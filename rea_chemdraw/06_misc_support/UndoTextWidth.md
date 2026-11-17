# 类反汇编规范：`UndoTextWidth`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTextWidth::UndoTextWidth(CDText*)` | 17 | Medium |
| `UndoTextWidth::UndoTextWidth(CDText*)` | 17 | Medium |
| `UndoTextWidth::UndoTextWidth(CDText*, int)` | 18 | Medium |
| `UndoTextWidth::UndoTextWidth(CDText*, int)` | 18 | Medium |
| `UndoTextWidth::Perform()` | 53 | Complex |
| `UndoTextWidth::~UndoTextWidth()` | 1 | Trivial/Inline |
| `UndoTextWidth::~UndoTextWidth()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTextWidth::Perform()`

- **符号原名**：`__ZN13UndoTextWidth7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000061b40	stp	x22, x21, [sp, #-0x30]!
0000000000061b44	stp	x20, x19, [sp, #0x10]
0000000000061b48	stp	x29, x30, [sp, #0x20]
0000000000061b4c	add	x29, sp, #0x20
0000000000061b50	mov	x19, x0
0000000000061b54	mov	w0, #0x28
0000000000061b58	bl	0x5759bc ; symbol stub for: __Znwm
0000000000061b5c	mov	x20, x0
0000000000061b60	ldr	x21, [x19, #0x18]
0000000000061b64	ldr	x8, [x21, #0x70]
0000000000061b68	ldr	x1, [x8, #0x8]
0000000000061b6c	mov	w2, #0xdf
0000000000061b70	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000061b74	adrp	x8, 1565 ; 0x67e000
0000000000061b78	add	x8, x8, #0xa48
0000000000061b7c	str	x8, [x20]
0000000000061b80	str	x21, [x20, #0x18]
0000000000061b84	ldr	d0, [x21, #0x1a0]
0000000000061b88	str	d0, [x20, #0x20]
0000000000061b8c	mov	x0, x19
0000000000061b90	mov	x1, x20
0000000000061b94	mov	w2, #0x1
0000000000061b98	bl	__ZN11UndoCommand12UndoByObjectEPS_b
0000000000061b9c	ldr	x20, [x19, #0x18]
0000000000061ba0	ldr	d0, [x19, #0x20]
0000000000061ba4	str	d0, [x20, #0x1a0]
0000000000061ba8	ldr	x0, [x20, #0x70]
0000000000061bac	bl	__ZNK4Page20GetEditingTextObjectEv
0000000000061bb0	cmp	x20, x0
0000000000061bb4	b.eq	0x61bd4
0000000000061bb8	ldr	x0, [x19, #0x18]
0000000000061bbc	ldr	x8, [x0]
0000000000061bc0	ldr	x1, [x8, #0xb0]
0000000000061bc4	ldp	x29, x30, [sp, #0x20]
0000000000061bc8	ldp	x20, x19, [sp, #0x10]
0000000000061bcc	ldp	x22, x21, [sp], #0x30
0000000000061bd0	br	x1
0000000000061bd4	ldr	x8, [x19, #0x18]
0000000000061bd8	ldr	x0, [x8, #0x70]
0000000000061bdc	bl	__ZNK4Page19GetActiveTextEditorEv
0000000000061be0	cbz	x0, 0x61bb8
0000000000061be4	ldr	x8, [x19, #0x18]
0000000000061be8	ldr	x8, [x8, #0x70]
0000000000061bec	ldr	x0, [x8, #0x8]
0000000000061bf0	ldp	x29, x30, [sp, #0x20]
0000000000061bf4	ldp	x20, x19, [sp, #0x10]
0000000000061bf8	ldp	x22, x21, [sp], #0x30
0000000000061bfc	b	__Z12InvalEditRecP12DocumentBase
0000000000061c00	mov	x19, x0
0000000000061c04	mov	x0, x20
0000000000061c08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000061c0c	mov	x0, x19
0000000000061c10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTextWidth::UndoTextWidth(CDText*, int)`

- **符号原名**：`__ZN13UndoTextWidthC2EP6CDTexti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000061ab0	stp	x20, x19, [sp, #-0x20]!
0000000000061ab4	stp	x29, x30, [sp, #0x10]
0000000000061ab8	add	x29, sp, #0x10
0000000000061abc	mov	x19, x2
0000000000061ac0	mov	x20, x1
0000000000061ac4	ldr	x8, [x1, #0x70]
0000000000061ac8	ldr	x1, [x8, #0x8]
0000000000061acc	mov	w2, #0xdf
0000000000061ad0	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000061ad4	adrp	x8, 1565 ; 0x67e000
0000000000061ad8	add	x8, x8, #0xa48
0000000000061adc	str	x8, [x0]
0000000000061ae0	str	x20, [x0, #0x18]
0000000000061ae4	scvtf	d0, w19
0000000000061ae8	str	d0, [x0, #0x20]
0000000000061aec	ldp	x29, x30, [sp, #0x10]
0000000000061af0	ldp	x20, x19, [sp], #0x20
0000000000061af4	ret
```

### `UndoTextWidth::UndoTextWidth(CDText*, int)`

- **符号原名**：`__ZN13UndoTextWidthC1EP6CDTexti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000061af8	stp	x20, x19, [sp, #-0x20]!
0000000000061afc	stp	x29, x30, [sp, #0x10]
0000000000061b00	add	x29, sp, #0x10
0000000000061b04	mov	x19, x2
0000000000061b08	mov	x20, x1
0000000000061b0c	ldr	x8, [x1, #0x70]
0000000000061b10	ldr	x1, [x8, #0x8]
0000000000061b14	mov	w2, #0xdf
0000000000061b18	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000061b1c	adrp	x8, 1565 ; 0x67e000
0000000000061b20	add	x8, x8, #0xa48
0000000000061b24	str	x8, [x0]
0000000000061b28	str	x20, [x0, #0x18]
0000000000061b2c	scvtf	d0, w19
0000000000061b30	str	d0, [x0, #0x20]
0000000000061b34	ldp	x29, x30, [sp, #0x10]
0000000000061b38	ldp	x20, x19, [sp], #0x20
0000000000061b3c	ret
```

### `UndoTextWidth::UndoTextWidth(CDText*)`

- **符号原名**：`__ZN13UndoTextWidthC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000061a28	stp	x20, x19, [sp, #-0x20]!
0000000000061a2c	stp	x29, x30, [sp, #0x10]
0000000000061a30	add	x29, sp, #0x10
0000000000061a34	mov	x19, x1
0000000000061a38	ldr	x8, [x1, #0x70]
0000000000061a3c	ldr	x1, [x8, #0x8]
0000000000061a40	mov	w2, #0xdf
0000000000061a44	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000061a48	adrp	x8, 1565 ; 0x67e000
0000000000061a4c	add	x8, x8, #0xa48
0000000000061a50	str	x8, [x0]
0000000000061a54	str	x19, [x0, #0x18]
0000000000061a58	ldr	d0, [x19, #0x1a0]
0000000000061a5c	str	d0, [x0, #0x20]
0000000000061a60	ldp	x29, x30, [sp, #0x10]
0000000000061a64	ldp	x20, x19, [sp], #0x20
0000000000061a68	ret
```

### `UndoTextWidth::UndoTextWidth(CDText*)`

- **符号原名**：`__ZN13UndoTextWidthC1EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000061a6c	stp	x20, x19, [sp, #-0x20]!
0000000000061a70	stp	x29, x30, [sp, #0x10]
0000000000061a74	add	x29, sp, #0x10
0000000000061a78	mov	x19, x1
0000000000061a7c	ldr	x8, [x1, #0x70]
0000000000061a80	ldr	x1, [x8, #0x8]
0000000000061a84	mov	w2, #0xdf
0000000000061a88	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000061a8c	adrp	x8, 1565 ; 0x67e000
0000000000061a90	add	x8, x8, #0xa48
0000000000061a94	str	x8, [x0]
0000000000061a98	str	x19, [x0, #0x18]
0000000000061a9c	ldr	d0, [x19, #0x1a0]
0000000000061aa0	str	d0, [x0, #0x20]
0000000000061aa4	ldp	x29, x30, [sp, #0x10]
0000000000061aa8	ldp	x20, x19, [sp], #0x20
0000000000061aac	ret
```

### `UndoTextWidth::~UndoTextWidth()`

- **符号原名**：`__ZN13UndoTextWidthD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000061d40	stp	x29, x30, [sp, #-0x10]!
0000000000061d44	mov	x29, sp
0000000000061d48	bl	__ZN11UndoCommandD2Ev
0000000000061d4c	ldp	x29, x30, [sp], #0x10
0000000000061d50	b	0x5759a4 ; symbol stub for: __ZdlPv
```


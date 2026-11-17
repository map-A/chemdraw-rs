# 类反汇编规范：`UndoDeleteArrow`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteArrow::Perform()` | 49 | Complex |
| `UndoDeleteArrow::~UndoDeleteArrow()` | 16 | Medium |
| `UndoDeleteArrow::~UndoDeleteArrow()` | 16 | Medium |
| `UndoDeleteArrow::~UndoDeleteArrow()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteArrow::Perform()`

- **符号原名**：`__ZN15UndoDeleteArrow7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
0000000000299a54	stp	x22, x21, [sp, #-0x30]!
0000000000299a58	stp	x20, x19, [sp, #0x10]
0000000000299a5c	stp	x29, x30, [sp, #0x20]
0000000000299a60	add	x29, sp, #0x20
0000000000299a64	mov	x19, x0
0000000000299a68	ldr	x0, [x0, #0x18]
0000000000299a6c	mov	w1, #0x0
0000000000299a70	bl	__ZN8CDObject10SetDeletedEb
0000000000299a74	ldr	x20, [x19, #0x18]
0000000000299a78	mov	w0, #0x30
0000000000299a7c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000299a80	mov	x21, x0
0000000000299a84	mov	x1, x20
0000000000299a88	bl	__ZN16UndoCreateObjectC1EP8CDObject
0000000000299a8c	ldr	x8, [x20]
0000000000299a90	ldr	x8, [x8, #0x1c8]
0000000000299a94	mov	x0, x20
0000000000299a98	mov	x1, x21
0000000000299a9c	mov	w2, #0x1
0000000000299aa0	blr	x8
0000000000299aa4	ldr	x1, [x19, #0x18]
0000000000299aa8	ldr	x0, [x1, #0x70]
0000000000299aac	bl	__ZN4Page12InsertObjectEP7CDArrow
0000000000299ab0	ldr	x20, [x19, #0x18]
0000000000299ab4	bl	__Z14GetCurrentToolv
0000000000299ab8	cmp	w0, #0x6
0000000000299abc	cset	w1, eq
0000000000299ac0	ldr	x8, [x20]
0000000000299ac4	ldr	x8, [x8, #0x10]
0000000000299ac8	mov	x0, x20
0000000000299acc	blr	x8
0000000000299ad0	ldr	x1, [x19, #0x18]
0000000000299ad4	ldr	x8, [x1, #0x70]
0000000000299ad8	ldr	x0, [x8, #0x8]
0000000000299adc	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
0000000000299ae0	ldr	x0, [x19, #0x18]
0000000000299ae4	ldr	x8, [x0]
0000000000299ae8	ldr	x8, [x8, #0x348]
0000000000299aec	blr	x8
0000000000299af0	str	xzr, [x19, #0x18]
0000000000299af4	ldp	x29, x30, [sp, #0x20]
0000000000299af8	ldp	x20, x19, [sp, #0x10]
0000000000299afc	ldp	x22, x21, [sp], #0x30
0000000000299b00	ret
0000000000299b04	mov	x19, x0
0000000000299b08	mov	x0, x21
0000000000299b0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000299b10	mov	x0, x19
0000000000299b14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteArrow::~UndoDeleteArrow()`

- **符号原名**：`__ZN15UndoDeleteArrowD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000299b98	stp	x20, x19, [sp, #-0x20]!
0000000000299b9c	stp	x29, x30, [sp, #0x10]
0000000000299ba0	add	x29, sp, #0x10
0000000000299ba4	mov	x19, x0
0000000000299ba8	adrp	x8, 1023 ; 0x698000
0000000000299bac	add	x8, x8, #0x438
0000000000299bb0	str	x8, [x0]
0000000000299bb4	ldr	x0, [x0, #0x18]
0000000000299bb8	cbz	x0, 0x299bc8
0000000000299bbc	ldr	x8, [x0]
0000000000299bc0	ldr	x8, [x8, #0x8]
0000000000299bc4	blr	x8
0000000000299bc8	mov	x0, x19
0000000000299bcc	bl	__ZN11UndoCommandD2Ev
0000000000299bd0	ldp	x29, x30, [sp, #0x10]
0000000000299bd4	ldp	x20, x19, [sp], #0x20
0000000000299bd8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteArrow::~UndoDeleteArrow()`

- **符号原名**：`__ZN15UndoDeleteArrowD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000299b18	stp	x20, x19, [sp, #-0x20]!
0000000000299b1c	stp	x29, x30, [sp, #0x10]
0000000000299b20	add	x29, sp, #0x10
0000000000299b24	mov	x19, x0
0000000000299b28	adrp	x8, 1023 ; 0x698000
0000000000299b2c	add	x8, x8, #0x438
0000000000299b30	str	x8, [x0]
0000000000299b34	ldr	x0, [x0, #0x18]
0000000000299b38	cbz	x0, 0x299b48
0000000000299b3c	ldr	x8, [x0]
0000000000299b40	ldr	x8, [x8, #0x8]
0000000000299b44	blr	x8
0000000000299b48	mov	x0, x19
0000000000299b4c	ldp	x29, x30, [sp, #0x10]
0000000000299b50	ldp	x20, x19, [sp], #0x20
0000000000299b54	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteArrow::~UndoDeleteArrow()`

- **符号原名**：`__ZN15UndoDeleteArrowD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000299b58	stp	x20, x19, [sp, #-0x20]!
0000000000299b5c	stp	x29, x30, [sp, #0x10]
0000000000299b60	add	x29, sp, #0x10
0000000000299b64	mov	x19, x0
0000000000299b68	adrp	x8, 1023 ; 0x698000
0000000000299b6c	add	x8, x8, #0x438
0000000000299b70	str	x8, [x0]
0000000000299b74	ldr	x0, [x0, #0x18]
0000000000299b78	cbz	x0, 0x299b88
0000000000299b7c	ldr	x8, [x0]
0000000000299b80	ldr	x8, [x8, #0x8]
0000000000299b84	blr	x8
0000000000299b88	mov	x0, x19
0000000000299b8c	ldp	x29, x30, [sp, #0x10]
0000000000299b90	ldp	x20, x19, [sp], #0x20
0000000000299b94	b	__ZN11UndoCommandD2Ev
```


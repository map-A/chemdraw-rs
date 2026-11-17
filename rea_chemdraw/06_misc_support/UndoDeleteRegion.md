# 类反汇编规范：`UndoDeleteRegion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteRegion::Perform()` | 38 | Complex |
| `UndoDeleteRegion::~UndoDeleteRegion()` | 16 | Medium |
| `UndoDeleteRegion::~UndoDeleteRegion()` | 16 | Medium |
| `UndoDeleteRegion::~UndoDeleteRegion()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteRegion::Perform()`

- **符号原名**：`__ZN16UndoDeleteRegion7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000003e6b60	stp	x22, x21, [sp, #-0x30]!
00000000003e6b64	stp	x20, x19, [sp, #0x10]
00000000003e6b68	stp	x29, x30, [sp, #0x20]
00000000003e6b6c	add	x29, sp, #0x20
00000000003e6b70	mov	x19, x0
00000000003e6b74	ldr	x0, [x0, #0x18]
00000000003e6b78	mov	w1, #0x0
00000000003e6b7c	bl	__ZN8CDObject10SetDeletedEb
00000000003e6b80	ldr	x20, [x19, #0x18]
00000000003e6b84	mov	w0, #0x30
00000000003e6b88	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e6b8c	mov	x21, x0
00000000003e6b90	mov	x1, x20
00000000003e6b94	bl	__ZN16UndoCreateObjectC1EP8CDObject
00000000003e6b98	ldr	x8, [x20]
00000000003e6b9c	ldr	x8, [x8, #0x1c8]
00000000003e6ba0	mov	x0, x20
00000000003e6ba4	mov	x1, x21
00000000003e6ba8	mov	w2, #0x1
00000000003e6bac	blr	x8
00000000003e6bb0	ldr	x20, [x19, #0x18]
00000000003e6bb4	bl	__Z14GetCurrentToolv
00000000003e6bb8	cmp	w0, #0x6
00000000003e6bbc	cset	w1, eq
00000000003e6bc0	ldr	x8, [x20]
00000000003e6bc4	ldr	x8, [x8, #0x10]
00000000003e6bc8	mov	x0, x20
00000000003e6bcc	blr	x8
00000000003e6bd0	str	xzr, [x19, #0x18]
00000000003e6bd4	ldp	x29, x30, [sp, #0x20]
00000000003e6bd8	ldp	x20, x19, [sp, #0x10]
00000000003e6bdc	ldp	x22, x21, [sp], #0x30
00000000003e6be0	ret
00000000003e6be4	mov	x19, x0
00000000003e6be8	mov	x0, x21
00000000003e6bec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e6bf0	mov	x0, x19
00000000003e6bf4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteRegion::~UndoDeleteRegion()`

- **符号原名**：`__ZN16UndoDeleteRegionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003e6c78	stp	x20, x19, [sp, #-0x20]!
00000000003e6c7c	stp	x29, x30, [sp, #0x10]
00000000003e6c80	add	x29, sp, #0x10
00000000003e6c84	mov	x19, x0
00000000003e6c88	adrp	x8, 703 ; 0x6a5000
00000000003e6c8c	add	x8, x8, #0xea0
00000000003e6c90	str	x8, [x0]
00000000003e6c94	ldr	x0, [x0, #0x18]
00000000003e6c98	cbz	x0, 0x3e6ca8
00000000003e6c9c	ldr	x8, [x0]
00000000003e6ca0	ldr	x8, [x8, #0x8]
00000000003e6ca4	blr	x8
00000000003e6ca8	mov	x0, x19
00000000003e6cac	bl	__ZN11UndoCommandD2Ev
00000000003e6cb0	ldp	x29, x30, [sp, #0x10]
00000000003e6cb4	ldp	x20, x19, [sp], #0x20
00000000003e6cb8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteRegion::~UndoDeleteRegion()`

- **符号原名**：`__ZN16UndoDeleteRegionD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003e6bf8	stp	x20, x19, [sp, #-0x20]!
00000000003e6bfc	stp	x29, x30, [sp, #0x10]
00000000003e6c00	add	x29, sp, #0x10
00000000003e6c04	mov	x19, x0
00000000003e6c08	adrp	x8, 703 ; 0x6a5000
00000000003e6c0c	add	x8, x8, #0xea0
00000000003e6c10	str	x8, [x0]
00000000003e6c14	ldr	x0, [x0, #0x18]
00000000003e6c18	cbz	x0, 0x3e6c28
00000000003e6c1c	ldr	x8, [x0]
00000000003e6c20	ldr	x8, [x8, #0x8]
00000000003e6c24	blr	x8
00000000003e6c28	mov	x0, x19
00000000003e6c2c	ldp	x29, x30, [sp, #0x10]
00000000003e6c30	ldp	x20, x19, [sp], #0x20
00000000003e6c34	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteRegion::~UndoDeleteRegion()`

- **符号原名**：`__ZN16UndoDeleteRegionD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003e6c38	stp	x20, x19, [sp, #-0x20]!
00000000003e6c3c	stp	x29, x30, [sp, #0x10]
00000000003e6c40	add	x29, sp, #0x10
00000000003e6c44	mov	x19, x0
00000000003e6c48	adrp	x8, 703 ; 0x6a5000
00000000003e6c4c	add	x8, x8, #0xea0
00000000003e6c50	str	x8, [x0]
00000000003e6c54	ldr	x0, [x0, #0x18]
00000000003e6c58	cbz	x0, 0x3e6c68
00000000003e6c5c	ldr	x8, [x0]
00000000003e6c60	ldr	x8, [x8, #0x8]
00000000003e6c64	blr	x8
00000000003e6c68	mov	x0, x19
00000000003e6c6c	ldp	x29, x30, [sp, #0x10]
00000000003e6c70	ldp	x20, x19, [sp], #0x20
00000000003e6c74	b	__ZN11UndoCommandD2Ev
```


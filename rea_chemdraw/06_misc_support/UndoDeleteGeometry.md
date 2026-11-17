# 类反汇编规范：`UndoDeleteGeometry`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteGeometry::Perform()` | 45 | Complex |
| `UndoDeleteGeometry::~UndoDeleteGeometry()` | 16 | Medium |
| `UndoDeleteGeometry::~UndoDeleteGeometry()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteGeometry::Perform()`

- **符号原名**：`__ZN18UndoDeleteGeometry7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
00000000001d9c10	stp	x22, x21, [sp, #-0x30]!
00000000001d9c14	stp	x20, x19, [sp, #0x10]
00000000001d9c18	stp	x29, x30, [sp, #0x20]
00000000001d9c1c	add	x29, sp, #0x20
00000000001d9c20	mov	x19, x0
00000000001d9c24	ldr	x20, [x0, #0x18]
00000000001d9c28	mov	w0, #0x30
00000000001d9c2c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001d9c30	mov	x21, x0
00000000001d9c34	mov	x1, x20
00000000001d9c38	bl	__ZN16UndoCreateObjectC1EP8CDObject
00000000001d9c3c	ldr	x8, [x20]
00000000001d9c40	ldr	x8, [x8, #0x1c8]
00000000001d9c44	mov	x0, x20
00000000001d9c48	mov	x1, x21
00000000001d9c4c	mov	w2, #0x1
00000000001d9c50	blr	x8
00000000001d9c54	ldr	x0, [x19, #0x18]
00000000001d9c58	mov	w1, #0x0
00000000001d9c5c	bl	__ZN8CDObject10SetDeletedEb
00000000001d9c60	ldr	x1, [x19, #0x18]
00000000001d9c64	ldr	x0, [x1, #0x70]
00000000001d9c68	bl	__ZN4Page12InsertObjectEP10CDGeometry
00000000001d9c6c	ldr	x20, [x19, #0x18]
00000000001d9c70	bl	__Z14GetCurrentToolv
00000000001d9c74	cmp	w0, #0x6
00000000001d9c78	cset	w1, eq
00000000001d9c7c	ldr	x8, [x20]
00000000001d9c80	ldr	x8, [x8, #0x10]
00000000001d9c84	mov	x0, x20
00000000001d9c88	blr	x8
00000000001d9c8c	ldr	x1, [x19, #0x18]
00000000001d9c90	ldr	x8, [x1, #0x70]
00000000001d9c94	ldr	x0, [x8, #0x8]
00000000001d9c98	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
00000000001d9c9c	str	xzr, [x19, #0x18]
00000000001d9ca0	ldp	x29, x30, [sp, #0x20]
00000000001d9ca4	ldp	x20, x19, [sp, #0x10]
00000000001d9ca8	ldp	x22, x21, [sp], #0x30
00000000001d9cac	ret
00000000001d9cb0	mov	x19, x0
00000000001d9cb4	mov	x0, x21
00000000001d9cb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d9cbc	mov	x0, x19
00000000001d9cc0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteGeometry::~UndoDeleteGeometry()`

- **符号原名**：`__ZN18UndoDeleteGeometryD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001dc6b0	stp	x20, x19, [sp, #-0x20]!
00000000001dc6b4	stp	x29, x30, [sp, #0x10]
00000000001dc6b8	add	x29, sp, #0x10
00000000001dc6bc	mov	x19, x0
00000000001dc6c0	adrp	x8, 1206 ; 0x692000
00000000001dc6c4	add	x8, x8, #0x728
00000000001dc6c8	str	x8, [x0]
00000000001dc6cc	ldr	x0, [x0, #0x18]
00000000001dc6d0	cbz	x0, 0x1dc6e0
00000000001dc6d4	ldr	x8, [x0]
00000000001dc6d8	ldr	x8, [x8, #0x8]
00000000001dc6dc	blr	x8
00000000001dc6e0	mov	x0, x19
00000000001dc6e4	bl	__ZN11UndoCommandD2Ev
00000000001dc6e8	ldp	x29, x30, [sp, #0x10]
00000000001dc6ec	ldp	x20, x19, [sp], #0x20
00000000001dc6f0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteGeometry::~UndoDeleteGeometry()`

- **符号原名**：`__ZN18UndoDeleteGeometryD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001dc670	stp	x20, x19, [sp, #-0x20]!
00000000001dc674	stp	x29, x30, [sp, #0x10]
00000000001dc678	add	x29, sp, #0x10
00000000001dc67c	mov	x19, x0
00000000001dc680	adrp	x8, 1206 ; 0x692000
00000000001dc684	add	x8, x8, #0x728
00000000001dc688	str	x8, [x0]
00000000001dc68c	ldr	x0, [x0, #0x18]
00000000001dc690	cbz	x0, 0x1dc6a0
00000000001dc694	ldr	x8, [x0]
00000000001dc698	ldr	x8, [x8, #0x8]
00000000001dc69c	blr	x8
00000000001dc6a0	mov	x0, x19
00000000001dc6a4	ldp	x29, x30, [sp, #0x10]
00000000001dc6a8	ldp	x20, x19, [sp], #0x20
00000000001dc6ac	b	__ZN11UndoCommandD2Ev
```


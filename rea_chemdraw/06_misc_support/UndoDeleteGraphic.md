# 类反汇编规范：`UndoDeleteGraphic`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteGraphic::Perform()` | 49 | Complex |
| `UndoDeleteGraphic::~UndoDeleteGraphic()` | 16 | Medium |
| `UndoDeleteGraphic::~UndoDeleteGraphic()` | 16 | Medium |
| `UndoDeleteGraphic::~UndoDeleteGraphic()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteGraphic::Perform()`

- **符号原名**：`__ZN17UndoDeleteGraphic7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000002b208c	stp	x22, x21, [sp, #-0x30]!
00000000002b2090	stp	x20, x19, [sp, #0x10]
00000000002b2094	stp	x29, x30, [sp, #0x20]
00000000002b2098	add	x29, sp, #0x20
00000000002b209c	mov	x19, x0
00000000002b20a0	ldr	x0, [x0, #0x18]
00000000002b20a4	mov	w1, #0x0
00000000002b20a8	bl	__ZN8CDObject10SetDeletedEb
00000000002b20ac	ldr	x20, [x19, #0x18]
00000000002b20b0	mov	w0, #0x30
00000000002b20b4	bl	0x5759bc ; symbol stub for: __Znwm
00000000002b20b8	mov	x21, x0
00000000002b20bc	mov	x1, x20
00000000002b20c0	bl	__ZN16UndoCreateObjectC1EP8CDObject
00000000002b20c4	ldr	x8, [x20]
00000000002b20c8	ldr	x8, [x8, #0x1c8]
00000000002b20cc	mov	x0, x20
00000000002b20d0	mov	x1, x21
00000000002b20d4	mov	w2, #0x1
00000000002b20d8	blr	x8
00000000002b20dc	ldr	x1, [x19, #0x18]
00000000002b20e0	ldr	x0, [x1, #0x70]
00000000002b20e4	bl	__ZN4Page12InsertObjectEP9CDGraphic
00000000002b20e8	ldr	x20, [x19, #0x18]
00000000002b20ec	bl	__Z14GetCurrentToolv
00000000002b20f0	cmp	w0, #0x6
00000000002b20f4	cset	w1, eq
00000000002b20f8	ldr	x8, [x20]
00000000002b20fc	ldr	x8, [x8, #0x10]
00000000002b2100	mov	x0, x20
00000000002b2104	blr	x8
00000000002b2108	ldr	x1, [x19, #0x18]
00000000002b210c	ldr	x8, [x1, #0x70]
00000000002b2110	ldr	x0, [x8, #0x8]
00000000002b2114	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
00000000002b2118	ldr	x0, [x19, #0x18]
00000000002b211c	ldr	x8, [x0]
00000000002b2120	ldr	x8, [x8, #0x348]
00000000002b2124	blr	x8
00000000002b2128	str	xzr, [x19, #0x18]
00000000002b212c	ldp	x29, x30, [sp, #0x20]
00000000002b2130	ldp	x20, x19, [sp, #0x10]
00000000002b2134	ldp	x22, x21, [sp], #0x30
00000000002b2138	ret
00000000002b213c	mov	x19, x0
00000000002b2140	mov	x0, x21
00000000002b2144	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b2148	mov	x0, x19
00000000002b214c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteGraphic::~UndoDeleteGraphic()`

- **符号原名**：`__ZN17UndoDeleteGraphicD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000002b21d0	stp	x20, x19, [sp, #-0x20]!
00000000002b21d4	stp	x29, x30, [sp, #0x10]
00000000002b21d8	add	x29, sp, #0x10
00000000002b21dc	mov	x19, x0
00000000002b21e0	adrp	x8, 999 ; 0x699000
00000000002b21e4	add	x8, x8, #0x9b0
00000000002b21e8	str	x8, [x0]
00000000002b21ec	ldr	x0, [x0, #0x18]
00000000002b21f0	cbz	x0, 0x2b2200
00000000002b21f4	ldr	x8, [x0]
00000000002b21f8	ldr	x8, [x8, #0x8]
00000000002b21fc	blr	x8
00000000002b2200	mov	x0, x19
00000000002b2204	bl	__ZN11UndoCommandD2Ev
00000000002b2208	ldp	x29, x30, [sp, #0x10]
00000000002b220c	ldp	x20, x19, [sp], #0x20
00000000002b2210	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteGraphic::~UndoDeleteGraphic()`

- **符号原名**：`__ZN17UndoDeleteGraphicD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000002b2150	stp	x20, x19, [sp, #-0x20]!
00000000002b2154	stp	x29, x30, [sp, #0x10]
00000000002b2158	add	x29, sp, #0x10
00000000002b215c	mov	x19, x0
00000000002b2160	adrp	x8, 999 ; 0x699000
00000000002b2164	add	x8, x8, #0x9b0
00000000002b2168	str	x8, [x0]
00000000002b216c	ldr	x0, [x0, #0x18]
00000000002b2170	cbz	x0, 0x2b2180
00000000002b2174	ldr	x8, [x0]
00000000002b2178	ldr	x8, [x8, #0x8]
00000000002b217c	blr	x8
00000000002b2180	mov	x0, x19
00000000002b2184	ldp	x29, x30, [sp, #0x10]
00000000002b2188	ldp	x20, x19, [sp], #0x20
00000000002b218c	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteGraphic::~UndoDeleteGraphic()`

- **符号原名**：`__ZN17UndoDeleteGraphicD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000002b2190	stp	x20, x19, [sp, #-0x20]!
00000000002b2194	stp	x29, x30, [sp, #0x10]
00000000002b2198	add	x29, sp, #0x10
00000000002b219c	mov	x19, x0
00000000002b21a0	adrp	x8, 999 ; 0x699000
00000000002b21a4	add	x8, x8, #0x9b0
00000000002b21a8	str	x8, [x0]
00000000002b21ac	ldr	x0, [x0, #0x18]
00000000002b21b0	cbz	x0, 0x2b21c0
00000000002b21b4	ldr	x8, [x0]
00000000002b21b8	ldr	x8, [x8, #0x8]
00000000002b21bc	blr	x8
00000000002b21c0	mov	x0, x19
00000000002b21c4	ldp	x29, x30, [sp, #0x10]
00000000002b21c8	ldp	x20, x19, [sp], #0x20
00000000002b21cc	b	__ZN11UndoCommandD2Ev
```


# 类反汇编规范：`UndoDeleteSpline`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteSpline::Perform()` | 120 | Complex |
| `UndoDeleteSpline::~UndoDeleteSpline()` | 16 | Medium |
| `UndoDeleteSpline::~UndoDeleteSpline()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteSpline::Perform()`

- **符号原名**：`__ZN16UndoDeleteSpline7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
000000000009aa70	sub	sp, sp, #0x60
000000000009aa74	stp	d11, d10, [sp, #0x20]
000000000009aa78	stp	d9, d8, [sp, #0x30]
000000000009aa7c	stp	x20, x19, [sp, #0x40]
000000000009aa80	stp	x29, x30, [sp, #0x50]
000000000009aa84	add	x29, sp, #0x50
000000000009aa88	mov	x19, x0
000000000009aa8c	mov	w0, #0x30
000000000009aa90	bl	0x5759bc ; symbol stub for: __Znwm
000000000009aa94	mov	x20, x0
000000000009aa98	ldr	x1, [x19, #0x18]
000000000009aa9c	bl	__ZN16UndoCreateObjectC1EP8CDObject
000000000009aaa0	mov	x0, x19
000000000009aaa4	mov	x1, x20
000000000009aaa8	mov	w2, #0x1
000000000009aaac	bl	__ZN11UndoCommand12UndoByObjectEPS_b
000000000009aab0	ldr	x1, [x19, #0x18]
000000000009aab4	ldr	x0, [x1, #0x70]
000000000009aab8	bl	__ZN4Page12InsertObjectEP8CDSpline
000000000009aabc	ldr	x0, [x19, #0x18]
000000000009aac0	ldr	x8, [x0]
000000000009aac4	ldr	x8, [x8, #0xb0]
000000000009aac8	blr	x8
000000000009aacc	ldr	x0, [x19, #0x18]
000000000009aad0	mov	w1, #0x0
000000000009aad4	bl	__ZN8CDObject10SetDeletedEb
000000000009aad8	mov	w0, #0x3b
000000000009aadc	bl	__Z18IsFeatureAvailable7Feature
000000000009aae0	cbz	w0, 0x9abd0
000000000009aae4	bl	__Z14GetCurrentToolv
000000000009aae8	cmp	w0, #0x8
000000000009aaec	b.eq	0x9aafc
000000000009aaf0	bl	__Z14GetCurrentToolv
000000000009aaf4	cmp	w0, #0x25
000000000009aaf8	b.ne	0x9abd0
000000000009aafc	ldr	x8, [x19, #0x18]
000000000009ab00	ldr	x8, [x8, #0x70]
000000000009ab04	ldr	x0, [x8, #0x8]
000000000009ab08	bl	__ZNK12DocumentBase10AllObjectsEv
000000000009ab0c	bl	__ZNK11CdSelection12GetCurSplineEv
000000000009ab10	cbz	x0, 0x9abc0
000000000009ab14	ldr	x20, [x0, #0x70]
000000000009ab18	ldp	x9, x8, [x0, #0x148]
000000000009ab1c	sub	x10, x8, x9
000000000009ab20	lsr	x10, x10, #3
000000000009ab24	mov	w11, #0xaaab
000000000009ab28	movk	w11, #0xaaaa, lsl #16
000000000009ab2c	mul	w10, w10, w11
000000000009ab30	cbz	w10, 0x9ab78
000000000009ab34	ldp	d8, d9, [x9], #0x18
000000000009ab38	cmp	x9, x8
000000000009ab3c	b.eq	0x9ab84
000000000009ab40	fmov	d11, d8
000000000009ab44	fmov	d10, d9
000000000009ab48	ldp	d0, d1, [x9], #0x18
000000000009ab4c	fcmp	d9, d1
000000000009ab50	fcsel	d9, d9, d1, mi
000000000009ab54	fcmp	d11, d0
000000000009ab58	fcsel	d11, d11, d0, mi
000000000009ab5c	fcmp	d10, d1
000000000009ab60	fcsel	d10, d10, d1, gt
000000000009ab64	fcmp	d8, d0
000000000009ab68	fcsel	d8, d8, d0, gt
000000000009ab6c	cmp	x9, x8
000000000009ab70	b.ne	0x9ab48
000000000009ab74	b	0x9ab8c
000000000009ab78	movi.2d	v0, #0000000000000000
000000000009ab7c	stp	q0, q0, [sp]
000000000009ab80	b	0x9abb4
000000000009ab84	fmov	d10, d9
000000000009ab88	fmov	d11, d8
000000000009ab8c	bl	__ZNK8CDObject8GetScaleEv
000000000009ab90	ldr	d0, [x0, #0x8]
000000000009ab94	fmov	d1, #4.00000000
000000000009ab98	fmul	d0, d0, d1
000000000009ab9c	fsub	d1, d11, d0
000000000009aba0	fsub	d2, d9, d0
000000000009aba4	stp	d2, d1, [sp]
000000000009aba8	fadd	d1, d8, d0
000000000009abac	fadd	d0, d10, d0
000000000009abb0	stp	d0, d1, [sp, #0x10]
000000000009abb4	mov	x1, sp
000000000009abb8	mov	x0, x20
000000000009abbc	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
000000000009abc0	ldr	x0, [x19, #0x18]
000000000009abc4	ldr	x8, [x0]
000000000009abc8	ldr	x8, [x8, #0x320]
000000000009abcc	blr	x8
000000000009abd0	ldr	x20, [x19, #0x18]
000000000009abd4	bl	__Z14GetCurrentToolv
000000000009abd8	cmp	w0, #0x6
000000000009abdc	cset	w1, eq
000000000009abe0	ldr	x8, [x20]
000000000009abe4	ldr	x8, [x8, #0x10]
000000000009abe8	mov	x0, x20
000000000009abec	blr	x8
000000000009abf0	ldr	x1, [x19, #0x18]
000000000009abf4	ldr	x8, [x1, #0x70]
000000000009abf8	ldr	x0, [x8, #0x8]
000000000009abfc	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
000000000009ac00	ldr	x0, [x19, #0x18]
000000000009ac04	ldr	x8, [x0]
000000000009ac08	ldr	x8, [x8, #0x348]
000000000009ac0c	blr	x8
000000000009ac10	ldr	x0, [x19, #0x18]
000000000009ac14	ldr	x8, [x0]
000000000009ac18	ldr	x8, [x8, #0xb0]
000000000009ac1c	blr	x8
000000000009ac20	str	xzr, [x19, #0x18]
000000000009ac24	ldp	x29, x30, [sp, #0x50]
000000000009ac28	ldp	x20, x19, [sp, #0x40]
000000000009ac2c	ldp	d9, d8, [sp, #0x30]
000000000009ac30	ldp	d11, d10, [sp, #0x20]
000000000009ac34	add	sp, sp, #0x60
000000000009ac38	ret
000000000009ac3c	mov	x19, x0
000000000009ac40	mov	x0, x20
000000000009ac44	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009ac48	mov	x0, x19
000000000009ac4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteSpline::~UndoDeleteSpline()`

- **符号原名**：`__ZN16UndoDeleteSplineD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000009b0d8	stp	x20, x19, [sp, #-0x20]!
000000000009b0dc	stp	x29, x30, [sp, #0x10]
000000000009b0e0	add	x29, sp, #0x10
000000000009b0e4	mov	x19, x0
000000000009b0e8	adrp	x8, 1509 ; 0x680000
000000000009b0ec	add	x8, x8, #0x368
000000000009b0f0	str	x8, [x0]
000000000009b0f4	ldr	x0, [x0, #0x18]
000000000009b0f8	cbz	x0, 0x9b108
000000000009b0fc	ldr	x8, [x0]
000000000009b100	ldr	x8, [x8, #0x8]
000000000009b104	blr	x8
000000000009b108	mov	x0, x19
000000000009b10c	bl	__ZN11UndoCommandD2Ev
000000000009b110	ldp	x29, x30, [sp, #0x10]
000000000009b114	ldp	x20, x19, [sp], #0x20
000000000009b118	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteSpline::~UndoDeleteSpline()`

- **符号原名**：`__ZN16UndoDeleteSplineD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000009b098	stp	x20, x19, [sp, #-0x20]!
000000000009b09c	stp	x29, x30, [sp, #0x10]
000000000009b0a0	add	x29, sp, #0x10
000000000009b0a4	mov	x19, x0
000000000009b0a8	adrp	x8, 1509 ; 0x680000
000000000009b0ac	add	x8, x8, #0x368
000000000009b0b0	str	x8, [x0]
000000000009b0b4	ldr	x0, [x0, #0x18]
000000000009b0b8	cbz	x0, 0x9b0c8
000000000009b0bc	ldr	x8, [x0]
000000000009b0c0	ldr	x8, [x8, #0x8]
000000000009b0c4	blr	x8
000000000009b0c8	mov	x0, x19
000000000009b0cc	ldp	x29, x30, [sp, #0x10]
000000000009b0d0	ldp	x20, x19, [sp], #0x20
000000000009b0d4	b	__ZN11UndoCommandD2Ev
```


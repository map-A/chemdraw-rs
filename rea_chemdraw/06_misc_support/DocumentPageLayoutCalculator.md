# 类反汇编规范：`DocumentPageLayoutCalculator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentPageLayoutCalculator::DocumentPageLayoutCalculator(DocumentBase&)` | 28 | Medium |
| `DocumentPageLayoutCalculator::Recalculate()` | 162 | Complex |
| `DocumentPageLayoutCalculator::DocumentPageLayoutCalculator(DocumentBase&)` | 28 | Medium |
| `DocumentPageLayoutCalculator::SetSizeInPages(bool)` | 2 | Trivial/Inline |
| `DocumentPageLayoutCalculator::SetNumPagesWide(int)` | 2 | Trivial/Inline |
| `DocumentPageLayoutCalculator::SetNumPagesHigh(int)` | 2 | Trivial/Inline |
| `DocumentPageLayoutCalculator::SetDocumentWidth(double)` | 2 | Trivial/Inline |
| `DocumentPageLayoutCalculator::SetDocumentHeight(double)` | 2 | Trivial/Inline |
| `DocumentPageLayoutCalculator::SetPosterPageOverlap(double)` | 2 | Trivial/Inline |
| `DocumentPageLayoutCalculator::SetPrintPageMargins(cs::RectTemplate<double> const&)` | 4 | Trivial/Inline |
| `DocumentPageLayoutCalculator::GetPageRect() const` | 4 | Trivial/Inline |
| `DocumentPageLayoutCalculator::ApplyToDocument() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentPageLayoutCalculator::Recalculate()`

- **符号原名**：`__ZN28DocumentPageLayoutCalculator11RecalculateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：162 行

```asm
0000000000016994	sub	sp, sp, #0x60
0000000000016998	stp	d11, d10, [sp, #0x20]
000000000001699c	stp	d9, d8, [sp, #0x30]
00000000000169a0	stp	x20, x19, [sp, #0x40]
00000000000169a4	stp	x29, x30, [sp, #0x50]
00000000000169a8	add	x29, sp, #0x50
00000000000169ac	mov	x19, x0
00000000000169b0	adrp	x8, 1782 ; 0x70c000
00000000000169b4	add	x8, x8, #0x808
00000000000169b8	ldrb	w8, [x8]
00000000000169bc	cbz	w8, 0x16af0
00000000000169c0	adrp	x8, 1394 ; 0x588000
00000000000169c4	ldr	d8, [x8, #0x3a8]
00000000000169c8	adrp	x8, 1394 ; 0x588000
00000000000169cc	ldr	d0, [x8, #0x3b0]
00000000000169d0	ldr	d2, [x19, #0x28]
00000000000169d4	fcmp	d2, #0.0
00000000000169d8	fccmp	d2, d0, #0x0, pl
00000000000169dc	adrp	x8, 1394 ; 0x588000
00000000000169e0	b.le	0x169f4
00000000000169e4	mov	x9, #0x800000000000
00000000000169e8	movk	x9, #0x4086, lsl #48
00000000000169ec	str	x9, [x19, #0x28]
00000000000169f0	ldr	d2, [x8, #0x3c0]
00000000000169f4	ldr	d1, [x19, #0x30]
00000000000169f8	fcmp	d1, #0.0
00000000000169fc	fccmp	d1, d8, #0x0, pl
0000000000016a00	b.le	0x16a14
0000000000016a04	mov	x9, #0x800000000000
0000000000016a08	movk	x9, #0x4086, lsl #48
0000000000016a0c	str	x9, [x19, #0x30]
0000000000016a10	ldr	d1, [x8, #0x3c0]
0000000000016a14	ldr	d3, [x19, #0x38]
0000000000016a18	fadd	d4, d3, d2
0000000000016a1c	fcmp	d3, #0.0
0000000000016a20	fccmp	d4, d0, #0x0, pl
0000000000016a24	b.le	0x16a38
0000000000016a28	mov	x9, #0x800000000000
0000000000016a2c	movk	x9, #0x4086, lsl #48
0000000000016a30	str	x9, [x19, #0x38]
0000000000016a34	ldr	d3, [x8, #0x3c0]
0000000000016a38	ldr	d4, [x19, #0x40]
0000000000016a3c	fadd	d5, d4, d1
0000000000016a40	fcmp	d4, #0.0
0000000000016a44	fccmp	d5, d8, #0x0, pl
0000000000016a48	b.le	0x16a5c
0000000000016a4c	mov	x9, #0x800000000000
0000000000016a50	movk	x9, #0x4086, lsl #48
0000000000016a54	str	x9, [x19, #0x40]
0000000000016a58	ldr	d4, [x8, #0x3c0]
0000000000016a5c	ldr	x8, [x19, #0x48]
0000000000016a60	fadd	d1, d1, d4
0000000000016a64	ldr	d4, [x8, #0x10]
0000000000016a68	fcmp	d4, #0.0
0000000000016a6c	fmov	d5, #1.00000000
0000000000016a70	fcsel	d4, d5, d4, eq
0000000000016a74	fdiv	d1, d1, d4
0000000000016a78	fsub	d1, d8, d1
0000000000016a7c	fadd	d2, d2, d3
0000000000016a80	fdiv	d2, d2, d4
0000000000016a84	ldr	d3, [x19, #0x20]
0000000000016a88	fcmp	d3, #0.0
0000000000016a8c	b.ls	0x16aa0
0000000000016a90	fmov	d4, #0.50000000
0000000000016a94	fmul	d4, d1, d4
0000000000016a98	fcmp	d3, d4
0000000000016a9c	b.le	0x16aa4
0000000000016aa0	str	xzr, [x19, #0x20]
0000000000016aa4	fsub	d0, d0, d2
0000000000016aa8	ldrb	w8, [x19]
0000000000016aac	cbz	w8, 0x16bc8
0000000000016ab0	ldr	w8, [x19, #0x4]
0000000000016ab4	cmp	w8, #0x0
0000000000016ab8	b.gt	0x16ac4
0000000000016abc	mov	w8, #0x1
0000000000016ac0	str	w8, [x19, #0x4]
0000000000016ac4	ldr	w9, [x19, #0x8]
0000000000016ac8	cmp	w9, #0x0
0000000000016acc	b.gt	0x16ad8
0000000000016ad0	mov	w9, #0x1
0000000000016ad4	str	w9, [x19, #0x8]
0000000000016ad8	scvtf	d2, w8
0000000000016adc	fmul	d1, d1, d2
0000000000016ae0	scvtf	d2, w9
0000000000016ae4	fmul	d0, d0, d2
0000000000016ae8	stp	d1, d0, [x19, #0x10]
0000000000016aec	b	0x16c04
0000000000016af0	ldr	x8, [x19, #0x48]
0000000000016af4	ldr	x0, [x8, #0x50]
0000000000016af8	cbz	x0, 0x169c0
0000000000016afc	ldr	x8, [x0]
0000000000016b00	ldr	x9, [x8, #0x18]
0000000000016b04	mov	x8, sp
0000000000016b08	blr	x9
0000000000016b0c	ldr	d0, [sp, #0x18]
0000000000016b10	ldr	d1, [sp, #0x8]
0000000000016b14	fsub	d0, d0, d1
0000000000016b18	fneg	d1, d0
0000000000016b1c	fcmp	d0, #0.0
0000000000016b20	fcsel	d1, d1, d0, mi
0000000000016b24	adrp	x8, 1394 ; 0x588000
0000000000016b28	ldr	d0, [x8, #0x3a0]
0000000000016b2c	fcmp	d1, d0
0000000000016b30	b.ls	0x169c0
0000000000016b34	ldr	d1, [sp, #0x10]
0000000000016b38	ldr	d2, [sp]
0000000000016b3c	fsub	d1, d1, d2
0000000000016b40	fneg	d2, d1
0000000000016b44	fcmp	d1, #0.0
0000000000016b48	fcsel	d1, d2, d1, mi
0000000000016b4c	fcmp	d1, d0
0000000000016b50	b.ls	0x169c0
0000000000016b54	ldr	x8, [x19, #0x48]
0000000000016b58	ldr	x0, [x8, #0x50]
0000000000016b5c	ldr	x8, [x0]
0000000000016b60	ldr	x9, [x8, #0x18]
0000000000016b64	mov	x8, sp
0000000000016b68	blr	x9
0000000000016b6c	ldr	d0, [sp, #0x18]
0000000000016b70	ldr	d1, [sp, #0x8]
0000000000016b74	fsub	d8, d0, d1
0000000000016b78	ldr	x8, [x19, #0x48]
0000000000016b7c	ldr	x0, [x8, #0x50]
0000000000016b80	ldr	x8, [x0]
0000000000016b84	ldr	x8, [x8, #0x20]
0000000000016b88	blr	x8
0000000000016b8c	fdiv	d0, d8, d0
0000000000016b90	adrp	x8, 1394 ; 0x588000
0000000000016b94	ldr	d9, [x8, #0x3b8]
0000000000016b98	fmul	d8, d0, d9
0000000000016b9c	ldr	d0, [sp, #0x10]
0000000000016ba0	ldr	d1, [sp]
0000000000016ba4	fsub	d10, d0, d1
0000000000016ba8	ldr	x8, [x19, #0x48]
0000000000016bac	ldr	x0, [x8, #0x50]
0000000000016bb0	ldr	x8, [x0]
0000000000016bb4	ldr	x8, [x8, #0x20]
0000000000016bb8	blr	x8
0000000000016bbc	fdiv	d0, d10, d0
0000000000016bc0	fmul	d0, d0, d9
0000000000016bc4	b	0x169d0
0000000000016bc8	ldr	d2, [x19, #0x10]
0000000000016bcc	fcmp	d2, #0.0
0000000000016bd0	b.hi	0x16bdc
0000000000016bd4	str	d1, [x19, #0x10]
0000000000016bd8	fmov	d2, d1
0000000000016bdc	ldr	d3, [x19, #0x18]
0000000000016be0	fcmp	d3, #0.0
0000000000016be4	b.hi	0x16bf0
0000000000016be8	str	d0, [x19, #0x18]
0000000000016bec	fmov	d3, d0
0000000000016bf0	fdiv	d1, d2, d1
0000000000016bf4	fcvtps	w8, d1
0000000000016bf8	fdiv	d0, d3, d0
0000000000016bfc	fcvtps	w9, d0
0000000000016c00	stp	w8, w9, [x19, #0x4]
0000000000016c04	ldp	x29, x30, [sp, #0x50]
0000000000016c08	ldp	x20, x19, [sp, #0x40]
0000000000016c0c	ldp	d9, d8, [sp, #0x30]
0000000000016c10	ldp	d11, d10, [sp, #0x20]
0000000000016c14	add	sp, sp, #0x60
0000000000016c18	ret
```

### `DocumentPageLayoutCalculator::DocumentPageLayoutCalculator(DocumentBase&)`

- **符号原名**：`__ZN28DocumentPageLayoutCalculatorC2ER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000016924	stp	x20, x19, [sp, #-0x20]!
0000000000016928	stp	x29, x30, [sp, #0x10]
000000000001692c	add	x29, sp, #0x10
0000000000016930	mov	x19, x0
0000000000016934	add	x8, x1, #0x21c
0000000000016938	movi.2d	v0, #0000000000000000
000000000001693c	stur	q0, [x0, #0x38]
0000000000016940	stur	q0, [x0, #0x28]
0000000000016944	str	x1, [x0, #0x48]
0000000000016948	ldrb	w9, [x1, #0x218]
000000000001694c	strb	w9, [x0]
0000000000016950	ldr	d0, [x8]
0000000000016954	rev64.2s	v0, v0
0000000000016958	stur	d0, [x0, #0x4]
000000000001695c	ldur	q0, [x8, #0xc]
0000000000016960	ext.16b	v0, v0, v0, #0x8
0000000000016964	str	q0, [x0, #0x10]
0000000000016968	ldr	d0, [x1, #0x238]
000000000001696c	str	d0, [x0, #0x20]
0000000000016970	ldur	q0, [x1, #0x18]
0000000000016974	ldur	q1, [x1, #0x28]
0000000000016978	stur	q1, [x0, #0x38]
000000000001697c	stur	q0, [x0, #0x28]
0000000000016980	bl	__ZN28DocumentPageLayoutCalculator11RecalculateEv
0000000000016984	mov	x0, x19
0000000000016988	ldp	x29, x30, [sp, #0x10]
000000000001698c	ldp	x20, x19, [sp], #0x20
0000000000016990	ret
```

### `DocumentPageLayoutCalculator::DocumentPageLayoutCalculator(DocumentBase&)`

- **符号原名**：`__ZN28DocumentPageLayoutCalculatorC1ER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000016c1c	stp	x20, x19, [sp, #-0x20]!
0000000000016c20	stp	x29, x30, [sp, #0x10]
0000000000016c24	add	x29, sp, #0x10
0000000000016c28	mov	x19, x0
0000000000016c2c	add	x8, x1, #0x21c
0000000000016c30	movi.2d	v0, #0000000000000000
0000000000016c34	stur	q0, [x0, #0x38]
0000000000016c38	stur	q0, [x0, #0x28]
0000000000016c3c	str	x1, [x0, #0x48]
0000000000016c40	ldrb	w9, [x1, #0x218]
0000000000016c44	strb	w9, [x0]
0000000000016c48	ldr	d0, [x8]
0000000000016c4c	rev64.2s	v0, v0
0000000000016c50	stur	d0, [x0, #0x4]
0000000000016c54	ldur	q0, [x8, #0xc]
0000000000016c58	ext.16b	v0, v0, v0, #0x8
0000000000016c5c	str	q0, [x0, #0x10]
0000000000016c60	ldr	d0, [x1, #0x238]
0000000000016c64	str	d0, [x0, #0x20]
0000000000016c68	ldur	q0, [x1, #0x18]
0000000000016c6c	ldur	q1, [x1, #0x28]
0000000000016c70	stur	q1, [x0, #0x38]
0000000000016c74	stur	q0, [x0, #0x28]
0000000000016c78	bl	__ZN28DocumentPageLayoutCalculator11RecalculateEv
0000000000016c7c	mov	x0, x19
0000000000016c80	ldp	x29, x30, [sp, #0x10]
0000000000016c84	ldp	x20, x19, [sp], #0x20
0000000000016c88	ret
```


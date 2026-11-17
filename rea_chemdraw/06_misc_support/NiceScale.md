# 类反汇编规范：`NiceScale`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NiceScale::NiceScale(double, double)` | 12 | Medium |
| `NiceScale::Calculate()` | 62 | Complex |
| `NiceScale::NiceScale(double, double)` | 12 | Medium |
| `NiceScale::NiceScale()` | 7 | Medium |
| `NiceScale::NiceScale()` | 7 | Medium |
| `NiceScale::SetMinMaxPoints(double, double)` | 2 | Trivial/Inline |
| `NiceScale::SetMaxTicks(double)` | 2 | Trivial/Inline |
| `NiceScale::NiceNum(double, bool)` | 39 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NiceScale::Calculate()`

- **符号原名**：`__ZN9NiceScale9CalculateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000004668dc	stp	d9, d8, [sp, #-0x30]!
00000000004668e0	stp	x20, x19, [sp, #0x10]
00000000004668e4	stp	x29, x30, [sp, #0x20]
00000000004668e8	add	x29, sp, #0x20
00000000004668ec	mov	x19, x0
00000000004668f0	ldp	d1, d0, [x0]
00000000004668f4	fsub	d8, d0, d1
00000000004668f8	fmov	d0, d8
00000000004668fc	bl	0x575e48 ; symbol stub for: _log10
0000000000466900	frintm	d0, d0
0000000000466904	bl	0x575a7c ; symbol stub for: ___exp10
0000000000466908	fdiv	d1, d8, d0
000000000046690c	fmov	d9, #1.00000000
0000000000466910	fcmp	d1, d9
0000000000466914	fmov	d2, #1.00000000
0000000000466918	b.ls	0x466938
000000000046691c	fmov	d2, #2.00000000
0000000000466920	fcmp	d1, d2
0000000000466924	b.ls	0x466938
0000000000466928	fmov	d2, #5.00000000
000000000046692c	fcmp	d1, d2
0000000000466930	fmov	d1, #10.00000000
0000000000466934	fcsel	d2, d1, d2, hi
0000000000466938	fmul	d0, d0, d2
000000000046693c	str	d0, [x19, #0x20]
0000000000466940	ldr	d1, [x19, #0x10]
0000000000466944	fmov	d2, #-1.00000000
0000000000466948	fadd	d1, d1, d2
000000000046694c	fdiv	d8, d0, d1
0000000000466950	fmov	d0, d8
0000000000466954	bl	0x575e48 ; symbol stub for: _log10
0000000000466958	frintm	d0, d0
000000000046695c	bl	0x575a7c ; symbol stub for: ___exp10
0000000000466960	fdiv	d1, d8, d0
0000000000466964	fmov	d2, #1.50000000
0000000000466968	fcmp	d1, d2
000000000046696c	b.mi	0x466994
0000000000466970	fmov	d9, #2.00000000
0000000000466974	fmov	d2, #3.00000000
0000000000466978	fcmp	d1, d2
000000000046697c	b.mi	0x466994
0000000000466980	fmov	d2, #7.00000000
0000000000466984	fcmp	d1, d2
0000000000466988	fmov	d1, #10.00000000
000000000046698c	fmov	d2, #5.00000000
0000000000466990	fcsel	d9, d2, d1, mi
0000000000466994	fmul	d0, d0, d9
0000000000466998	str	d0, [x19, #0x18]
000000000046699c	ldp	d1, d2, [x19]
00000000004669a0	fdiv	d1, d1, d0
00000000004669a4	frintm	d1, d1
00000000004669a8	fmul	d1, d0, d1
00000000004669ac	fdiv	d2, d2, d0
00000000004669b0	fmov	d3, #1.00000000
00000000004669b4	fadd	d2, d2, d3
00000000004669b8	frintm	d2, d2
00000000004669bc	fmul	d0, d0, d2
00000000004669c0	stp	d1, d0, [x19, #0x28]
00000000004669c4	ldp	x29, x30, [sp, #0x20]
00000000004669c8	ldp	x20, x19, [sp, #0x10]
00000000004669cc	ldp	d9, d8, [sp], #0x30
00000000004669d0	ret
```

### `NiceScale::NiceNum(double, bool)`

- **符号原名**：`__ZN9NiceScale7NiceNumEdb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000466a4c	stp	d9, d8, [sp, #-0x30]!
0000000000466a50	stp	x20, x19, [sp, #0x10]
0000000000466a54	stp	x29, x30, [sp, #0x20]
0000000000466a58	add	x29, sp, #0x20
0000000000466a5c	mov	x19, x1
0000000000466a60	fmov	d8, d0
0000000000466a64	bl	0x575e48 ; symbol stub for: _log10
0000000000466a68	frintm	d0, d0
0000000000466a6c	bl	0x575a7c ; symbol stub for: ___exp10
0000000000466a70	fdiv	d1, d8, d0
0000000000466a74	fmov	d2, #1.00000000
0000000000466a78	cbz	w19, 0x466ab0
0000000000466a7c	fmov	d3, #1.50000000
0000000000466a80	fcmp	d1, d3
0000000000466a84	b.mi	0x466ad4
0000000000466a88	fmov	d2, #2.00000000
0000000000466a8c	fmov	d3, #3.00000000
0000000000466a90	fcmp	d1, d3
0000000000466a94	b.mi	0x466ad4
0000000000466a98	fmov	d2, #7.00000000
0000000000466a9c	fcmp	d1, d2
0000000000466aa0	fmov	d1, #10.00000000
0000000000466aa4	fmov	d2, #5.00000000
0000000000466aa8	fcsel	d2, d2, d1, mi
0000000000466aac	b	0x466ad4
0000000000466ab0	fcmp	d1, d2
0000000000466ab4	b.ls	0x466ad4
0000000000466ab8	fmov	d2, #2.00000000
0000000000466abc	fcmp	d1, d2
0000000000466ac0	b.ls	0x466ad4
0000000000466ac4	fmov	d2, #5.00000000
0000000000466ac8	fcmp	d1, d2
0000000000466acc	fmov	d1, #10.00000000
0000000000466ad0	fcsel	d2, d1, d2, hi
0000000000466ad4	fmul	d0, d0, d2
0000000000466ad8	ldp	x29, x30, [sp, #0x20]
0000000000466adc	ldp	x20, x19, [sp, #0x10]
0000000000466ae0	ldp	d9, d8, [sp], #0x30
0000000000466ae4	ret
```

### `NiceScale::NiceScale(double, double)`

- **符号原名**：`__ZN9NiceScaleC2Edd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000004668ac	stp	x20, x19, [sp, #-0x20]!
00000000004668b0	stp	x29, x30, [sp, #0x10]
00000000004668b4	add	x29, sp, #0x10
00000000004668b8	mov	x19, x0
00000000004668bc	stp	d0, d1, [x0]
00000000004668c0	mov	x8, #0x401c000000000000
00000000004668c4	str	x8, [x0, #0x10]
00000000004668c8	bl	__ZN9NiceScale9CalculateEv
00000000004668cc	mov	x0, x19
00000000004668d0	ldp	x29, x30, [sp, #0x10]
00000000004668d4	ldp	x20, x19, [sp], #0x20
00000000004668d8	ret
```

### `NiceScale::NiceScale(double, double)`

- **符号原名**：`__ZN9NiceScaleC1Edd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000004669d4	stp	x20, x19, [sp, #-0x20]!
00000000004669d8	stp	x29, x30, [sp, #0x10]
00000000004669dc	add	x29, sp, #0x10
00000000004669e0	mov	x19, x0
00000000004669e4	stp	d0, d1, [x0]
00000000004669e8	mov	x8, #0x401c000000000000
00000000004669ec	str	x8, [x0, #0x10]
00000000004669f0	bl	__ZN9NiceScale9CalculateEv
00000000004669f4	mov	x0, x19
00000000004669f8	ldp	x29, x30, [sp, #0x10]
00000000004669fc	ldp	x20, x19, [sp], #0x20
0000000000466a00	ret
```

### `NiceScale::NiceScale()`

- **符号原名**：`__ZN9NiceScaleC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000466a04	stp	xzr, xzr, [x0]
0000000000466a08	mov	x8, #0x401c000000000000
0000000000466a0c	str	x8, [x0, #0x10]
0000000000466a10	movi.2d	v0, #0000000000000000
0000000000466a14	stur	q0, [x0, #0x18]
0000000000466a18	stur	q0, [x0, #0x28]
0000000000466a1c	ret
```

### `NiceScale::NiceScale()`

- **符号原名**：`__ZN9NiceScaleC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000466a20	stp	xzr, xzr, [x0]
0000000000466a24	mov	x8, #0x401c000000000000
0000000000466a28	str	x8, [x0, #0x10]
0000000000466a2c	movi.2d	v0, #0000000000000000
0000000000466a30	stur	q0, [x0, #0x18]
0000000000466a34	stur	q0, [x0, #0x28]
0000000000466a38	ret
```


# 类反汇编规范：`cc_ICPProp`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cc_ICPProp::ComputeProfileCost(double)` | 74 | Complex |
| `cc_ICPProp::~cc_ICPProp()` | 1 | Trivial/Inline |
| `cc_ICPProp::~cc_ICPProp()` | 5 | Medium |
| `cc_ICPProp::~cc_ICPProp()` | 36 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cc_ICPProp::ComputeProfileCost(double)`

- **符号原名**：`__ZN10cc_ICPProp18ComputeProfileCostEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000003a32c4	ldr	x9, [x0, #0x10]
00000000003a32c8	ldr	x8, [x9]
00000000003a32cc	ldr	x10, [x8]
00000000003a32d0	ldr	d1, [x10]
00000000003a32d4	fcmp	d1, d0
00000000003a32d8	b.ge	0x3a33a0
00000000003a32dc	ldr	x9, [x9, #0x20]
00000000003a32e0	add	x10, x8, x9, lsl #3
00000000003a32e4	ldur	x10, [x10, #-0x8]
00000000003a32e8	ldr	d1, [x10]
00000000003a32ec	fcmp	d1, d0
00000000003a32f0	b.ls	0x3a33a0
00000000003a32f4	cmp	x9, #0x1
00000000003a32f8	b.lt	0x3a33a0
00000000003a32fc	mov	x13, #0x0
00000000003a3300	mov	w11, #0x0
00000000003a3304	add	x12, x8, #0x8
00000000003a3308	mov	x14, #0x100000000
00000000003a330c	ldr	x13, [x8, x13, lsl #3]
00000000003a3310	ldr	d1, [x13]
00000000003a3314	fcmp	d1, d0
00000000003a3318	b.ge	0x3a3330
00000000003a331c	add	w11, w11, #0x1
00000000003a3320	sxtw	x13, w11
00000000003a3324	cmp	x9, w11, sxtw
00000000003a3328	b.gt	0x3a330c
00000000003a332c	b	0x3a33a0
00000000003a3330	cset	w13, gt
00000000003a3334	sub	w11, w11, w13
00000000003a3338	sxtw	x13, w11
00000000003a333c	add	w11, w11, #0x1
00000000003a3340	add	x16, x14, x13, lsl #32
00000000003a3344	mov	x17, x13
00000000003a3348	add	x15, x17, #0x1
00000000003a334c	cmp	x9, x15
00000000003a3350	b.le	0x3a331c
00000000003a3354	ldr	x17, [x12, x17, lsl #3]
00000000003a3358	ldr	d1, [x17]
00000000003a335c	add	w11, w11, #0x1
00000000003a3360	add	x16, x16, x14
00000000003a3364	fcmp	d1, d0
00000000003a3368	mov	x17, x15
00000000003a336c	b.lt	0x3a3348
00000000003a3370	b.ne	0x3a33ac
00000000003a3374	cmp	x9, x16, asr #32
00000000003a3378	b.le	0x3a33ac
00000000003a337c	sxtw	x10, w11
00000000003a3380	ldr	x11, [x8, x10, lsl #3]
00000000003a3384	ldr	d1, [x11]
00000000003a3388	fcmp	d1, d0
00000000003a338c	b.ne	0x3a33a8
00000000003a3390	add	x10, x10, #0x1
00000000003a3394	cmp	x9, x10
00000000003a3398	b.gt	0x3a3380
00000000003a339c	b	0x3a33ac
00000000003a33a0	ldr	d0, [x10, #0x8]
00000000003a33a4	ret
00000000003a33a8	sub	x15, x10, #0x1
00000000003a33ac	ldr	x9, [x8, x13, lsl #3]
00000000003a33b0	sbfiz	x10, x15, #3, #32
00000000003a33b4	ldr	x8, [x8, x10]
00000000003a33b8	ldp	d4, d2, [x8]
00000000003a33bc	ldp	d3, d1, [x9]
00000000003a33c0	fsub	d4, d4, d3
00000000003a33c4	fcmp	d4, #0.0
00000000003a33c8	b.ne	0x3a33d8
00000000003a33cc	fcmp	d2, d1
00000000003a33d0	fcsel	d0, d1, d2, mi
00000000003a33d4	ret
00000000003a33d8	fsub	d2, d2, d1
00000000003a33dc	fdiv	d2, d2, d4
00000000003a33e0	fsub	d0, d0, d3
00000000003a33e4	fmadd	d0, d2, d0, d1
00000000003a33e8	ret
```

### `cc_ICPProp::~cc_ICPProp()`

- **符号原名**：`__ZN10cc_ICPPropD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000003a46d4	stp	x22, x21, [sp, #-0x30]!
00000000003a46d8	stp	x20, x19, [sp, #0x10]
00000000003a46dc	stp	x29, x30, [sp, #0x20]
00000000003a46e0	add	x29, sp, #0x20
00000000003a46e4	mov	x19, x0
00000000003a46e8	adrp	x8, 1571 ; 0x9c7000
00000000003a46ec	add	x8, x8, #0x9e8
00000000003a46f0	add	x8, x8, #0x10
00000000003a46f4	str	x8, [x0]
00000000003a46f8	ldr	x20, [x0, #0x10]
00000000003a46fc	ldr	x21, [x20, #0x20]
00000000003a4700	cbz	x21, 0x3a4734
00000000003a4704	mov	x20, #0x0
00000000003a4708	ldr	x0, [x19, #0x10]
00000000003a470c	mov	x1, x20
00000000003a4710	bl	__ZN11fgen_TArrayIP9ccPoint2DE2fiEm
00000000003a4714	ldr	x0, [x0]
00000000003a4718	cbz	x0, 0x3a4720
00000000003a471c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a4720	add	x20, x20, #0x1
00000000003a4724	cmp	x21, x20
00000000003a4728	b.ne	0x3a4708
00000000003a472c	ldr	x20, [x19, #0x10]
00000000003a4730	cbz	x20, 0x3a474c
00000000003a4734	ldr	x0, [x20]
00000000003a4738	cbz	x0, 0x3a4744
00000000003a473c	str	x0, [x20, #0x8]
00000000003a4740	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a4744	mov	x0, x20
00000000003a4748	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a474c	mov	x0, x19
00000000003a4750	ldp	x29, x30, [sp, #0x20]
00000000003a4754	ldp	x20, x19, [sp, #0x10]
00000000003a4758	ldp	x22, x21, [sp], #0x30
00000000003a475c	ret
00000000003a4760	bl	___clang_call_terminate
```

### `cc_ICPProp::~cc_ICPProp()`

- **符号原名**：`__ZN10cc_ICPPropD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003a46c0	stp	x29, x30, [sp, #-0x10]!
00000000003a46c4	mov	x29, sp
00000000003a46c8	bl	__ZN10cc_ICPPropD2Ev
00000000003a46cc	ldp	x29, x30, [sp], #0x10
00000000003a46d0	b	0x889280 ; symbol stub for: __ZdlPv
```


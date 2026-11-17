# 类反汇编规范：`SystemState`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SystemState::CalcTotalEnergy(ccSet const&)` | 60 | Complex |
| `SystemState::Initialize(ccSet const&)` | 35 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SystemState::CalcTotalEnergy(ccSet const&)`

- **符号原名**：`__ZN11SystemState15CalcTotalEnergyERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000004e9ea8	stp	d9, d8, [sp, #-0x50]!
00000000004e9eac	stp	x24, x23, [sp, #0x10]
00000000004e9eb0	stp	x22, x21, [sp, #0x20]
00000000004e9eb4	stp	x20, x19, [sp, #0x30]
00000000004e9eb8	stp	x29, x30, [sp, #0x40]
00000000004e9ebc	add	x29, sp, #0x40
00000000004e9ec0	mov	x20, x1
00000000004e9ec4	mov	x19, x0
00000000004e9ec8	str	xzr, [x0, #0x18]
00000000004e9ecc	ldp	x9, x8, [x0]
00000000004e9ed0	sub	x8, x8, x9
00000000004e9ed4	lsr	x8, x8, #4
00000000004e9ed8	mov	w9, #0x8e39
00000000004e9edc	movk	w9, #0x38e3, lsl #16
00000000004e9ee0	mul	w22, w8, w9
00000000004e9ee4	mov	x0, x1
00000000004e9ee8	mov	w1, #-0x1
00000000004e9eec	bl	__ZNK5ccSet7NextMemEi
00000000004e9ef0	movi	d8, #0000000000000000
00000000004e9ef4	cmn	w0, #0x1
00000000004e9ef8	ccmp	w0, w22, #0x0, ne
00000000004e9efc	b.ge	0x4e9f60
00000000004e9f00	mov	x21, x0
00000000004e9f04	movi	d8, #0000000000000000
00000000004e9f08	mov	w23, #0x90
00000000004e9f0c	ldr	x8, [x19]
00000000004e9f10	smaddl	x0, w21, w23, x8
00000000004e9f14	bl	__ZN9AtomState18CalcNetForceVectorEv
00000000004e9f18	ldr	x8, [x19]
00000000004e9f1c	smaddl	x8, w21, w23, x8
00000000004e9f20	ldp	d0, d1, [x8, #0x80]
00000000004e9f24	fmul	d1, d1, d1
00000000004e9f28	fmadd	d0, d0, d0, d1
00000000004e9f2c	fsqrt	d0, d0
00000000004e9f30	ldr	d1, [x19, #0x18]
00000000004e9f34	fadd	d1, d1, d0
00000000004e9f38	str	d1, [x19, #0x18]
00000000004e9f3c	fadd	d8, d8, d0
00000000004e9f40	mov	x0, x20
00000000004e9f44	mov	x1, x21
00000000004e9f48	bl	__ZNK5ccSet7NextMemEi
00000000004e9f4c	cmn	w0, #0x1
00000000004e9f50	b.eq	0x4e9f60
00000000004e9f54	mov	x21, x0
00000000004e9f58	cmp	w0, w22
00000000004e9f5c	b.lt	0x4e9f0c
00000000004e9f60	ldr	w0, [x20, #0x54]
00000000004e9f64	tbz	w0, #0x1f, 0x4e9f74
00000000004e9f68	mov	x0, x20
00000000004e9f6c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e9f70	str	w0, [x20, #0x54]
00000000004e9f74	scvtf	d0, w0
00000000004e9f78	fdiv	d0, d8, d0
00000000004e9f7c	str	d0, [x19, #0x20]
00000000004e9f80	ldp	x29, x30, [sp, #0x40]
00000000004e9f84	ldp	x20, x19, [sp, #0x30]
00000000004e9f88	ldp	x22, x21, [sp, #0x20]
00000000004e9f8c	ldp	x24, x23, [sp, #0x10]
00000000004e9f90	ldp	d9, d8, [sp], #0x50
00000000004e9f94	ret
```

### `SystemState::Initialize(ccSet const&)`

- **符号原名**：`__ZN11SystemState10InitializeERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000004ebe50	stp	x22, x21, [sp, #-0x30]!
00000000004ebe54	stp	x20, x19, [sp, #0x10]
00000000004ebe58	stp	x29, x30, [sp, #0x20]
00000000004ebe5c	add	x29, sp, #0x20
00000000004ebe60	mov	x19, x1
00000000004ebe64	mov	x20, x0
00000000004ebe68	mov	x0, x1
00000000004ebe6c	bl	__ZNK5ccSet7LastMemEv
00000000004ebe70	add	w8, w0, #0x1
00000000004ebe74	sxtw	x1, w8
00000000004ebe78	mov	x0, x20
00000000004ebe7c	bl	__ZNSt3__16vectorI9AtomStateNS_9allocatorIS1_EEE6resizeEm
00000000004ebe80	mov	x0, x19
00000000004ebe84	mov	w1, #-0x1
00000000004ebe88	bl	__ZNK5ccSet7NextMemEi
00000000004ebe8c	cmn	w0, #0x1
00000000004ebe90	b.eq	0x4ebecc
00000000004ebe94	mov	x1, x0
00000000004ebe98	mov	w21, #0x90
00000000004ebe9c	ldr	x8, [x20]
00000000004ebea0	smaddl	x8, w1, w21, x8
00000000004ebea4	movi.2d	v0, #0000000000000000
00000000004ebea8	stp	q0, q0, [x8, #0x60]
00000000004ebeac	stp	q0, q0, [x8, #0x40]
00000000004ebeb0	stp	q0, q0, [x8, #0x20]
00000000004ebeb4	stp	q0, q0, [x8]
00000000004ebeb8	mov	x0, x19
00000000004ebebc	bl	__ZNK5ccSet7NextMemEi
00000000004ebec0	mov	x1, x0
00000000004ebec4	cmn	w0, #0x1
00000000004ebec8	b.ne	0x4ebe9c
00000000004ebecc	ldp	x29, x30, [sp, #0x20]
00000000004ebed0	ldp	x20, x19, [sp, #0x10]
00000000004ebed4	ldp	x22, x21, [sp], #0x30
00000000004ebed8	ret
```


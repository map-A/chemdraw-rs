# 类反汇编规范：`SXAxis`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SXAxis::TickLengthLong() const` | 44 | Complex |
| `SXAxis::TickLengthShort() const` | 10 | Medium |
| `SXAxis::TickGap() const` | 10 | Medium |
| `SXAxis::IsLabeled() const` | 2 | Trivial/Inline |
| `SXAxis::IsSecondaryAxis() const` | 2 | Trivial/Inline |
| `SXAxis::AxisLength() const` | 2 | Trivial/Inline |
| `SXAxis::~SXAxis()` | 1 | Trivial/Inline |
| `SXAxis::~SXAxis()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SXAxis::TickLengthLong() const`

- **符号原名**：`__ZNK6SXAxis14TickLengthLongEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000001a6ecc	stp	d9, d8, [sp, #-0x30]!
00000000001a6ed0	stp	x20, x19, [sp, #0x10]
00000000001a6ed4	stp	x29, x30, [sp, #0x20]
00000000001a6ed8	add	x29, sp, #0x20
00000000001a6edc	mov	x19, x0
00000000001a6ee0	ldr	x8, [x0]
00000000001a6ee4	ldr	x8, [x8, #0x28]
00000000001a6ee8	blr	x8
00000000001a6eec	fmov	d8, #25.00000000
00000000001a6ef0	mov	x8, #0x4079000000000000
00000000001a6ef4	fmov	d1, x8
00000000001a6ef8	fcmp	d0, d1
00000000001a6efc	b.mi	0x1a6f50
00000000001a6f00	ldr	x8, [x19]
00000000001a6f04	ldr	x8, [x8, #0x28]
00000000001a6f08	mov	x0, x19
00000000001a6f0c	blr	x8
00000000001a6f10	adrp	x8, 1000 ; 0x58e000
00000000001a6f14	ldr	d1, [x8, #0xce8]
00000000001a6f18	fcmp	d0, d1
00000000001a6f1c	b.pl	0x1a6f48
00000000001a6f20	ldr	x8, [x19]
00000000001a6f24	ldr	x8, [x8, #0x28]
00000000001a6f28	mov	x0, x19
00000000001a6f2c	blr	x8
00000000001a6f30	mov	x8, #0x4044000000000000
00000000001a6f34	fmov	d1, x8
00000000001a6f38	fdiv	d0, d0, d1
00000000001a6f3c	fmov	d1, #15.00000000
00000000001a6f40	fadd	d8, d0, d1
00000000001a6f44	b	0x1a6f50
00000000001a6f48	adrp	x8, 1001 ; 0x58f000
00000000001a6f4c	ldr	d8, [x8, #0x6d8]
00000000001a6f50	ldr	x8, [x19]
00000000001a6f54	ldr	x8, [x8, #0x20]
00000000001a6f58	mov	x0, x19
00000000001a6f5c	blr	x8
00000000001a6f60	fneg	d0, d8
00000000001a6f64	cmp	w0, #0x0
00000000001a6f68	fcsel	d0, d0, d8, ne
00000000001a6f6c	ldp	x29, x30, [sp, #0x20]
00000000001a6f70	ldp	x20, x19, [sp, #0x10]
00000000001a6f74	ldp	d9, d8, [sp], #0x30
00000000001a6f78	ret
```

### `SXAxis::TickLengthShort() const`

- **符号原名**：`__ZNK6SXAxis15TickLengthShortEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000001a6f7c	stp	x29, x30, [sp, #-0x10]!
00000000001a6f80	mov	x29, sp
00000000001a6f84	ldr	x8, [x0]
00000000001a6f88	ldr	x8, [x8, #0x30]
00000000001a6f8c	blr	x8
00000000001a6f90	adrp	x8, 1001 ; 0x58f000
00000000001a6f94	ldr	d1, [x8, #0x6e0]
00000000001a6f98	fmul	d0, d0, d1
00000000001a6f9c	ldp	x29, x30, [sp], #0x10
00000000001a6fa0	ret
```

### `SXAxis::TickGap() const`

- **符号原名**：`__ZNK6SXAxis7TickGapEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000001a6fa4	stp	x29, x30, [sp, #-0x10]!
00000000001a6fa8	mov	x29, sp
00000000001a6fac	ldr	x8, [x0]
00000000001a6fb0	ldr	x8, [x8, #0x30]
00000000001a6fb4	blr	x8
00000000001a6fb8	adrp	x8, 997 ; 0x58b000
00000000001a6fbc	ldr	d1, [x8, #0xd50]
00000000001a6fc0	fmul	d0, d0, d1
00000000001a6fc4	ldp	x29, x30, [sp], #0x10
00000000001a6fc8	ret
```


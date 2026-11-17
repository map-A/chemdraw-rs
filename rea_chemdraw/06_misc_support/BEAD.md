# 类反汇编规范：`BEAD`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BEAD::~BEAD()` | 1 | Trivial/Inline |
| `BEAD::~BEAD()` | 51 | Complex |
| `BEAD::BEAD()` | 41 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BEAD::~BEAD()`

- **符号原名**：`__ZN4BEADD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000068b510	stp	x20, x19, [sp, #-0x20]!
000000000068b514	stp	x29, x30, [sp, #0x10]
000000000068b518	add	x29, sp, #0x10
000000000068b51c	mov	x19, x0
000000000068b520	ldr	x0, [x0, #0xb8]
000000000068b524	cbz	x0, 0x68b534
000000000068b528	ldr	x8, [x0]
000000000068b52c	ldr	x8, [x8, #0x8]
000000000068b530	blr	x8
000000000068b534	ldr	x20, [x19, #0xe0]
000000000068b538	cbz	x20, 0x68b554
000000000068b53c	ldr	x0, [x20]
000000000068b540	cbz	x0, 0x68b54c
000000000068b544	str	x0, [x20, #0x8]
000000000068b548	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b54c	mov	x0, x20
000000000068b550	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b554	ldr	x20, [x19, #0xe8]
000000000068b558	cbz	x20, 0x68b574
000000000068b55c	ldr	x0, [x20]
000000000068b560	cbz	x0, 0x68b56c
000000000068b564	str	x0, [x20, #0x8]
000000000068b568	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b56c	mov	x0, x20
000000000068b570	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b574	ldr	x20, [x19, #0xf0]
000000000068b578	cbz	x20, 0x68b594
000000000068b57c	ldr	x0, [x20]
000000000068b580	cbz	x0, 0x68b58c
000000000068b584	str	x0, [x20, #0x8]
000000000068b588	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b58c	mov	x0, x20
000000000068b590	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b594	ldr	x20, [x19, #0xf8]
000000000068b598	cbz	x20, 0x68b5b4
000000000068b59c	ldr	x0, [x20]
000000000068b5a0	cbz	x0, 0x68b5ac
000000000068b5a4	str	x0, [x20, #0x8]
000000000068b5a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b5ac	mov	x0, x20
000000000068b5b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b5b4	ldrsb	w8, [x19, #0xd7]
000000000068b5b8	tbz	w8, #0x1f, 0x68b5c4
000000000068b5bc	ldr	x0, [x19, #0xc0]
000000000068b5c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b5c4	add	x0, x19, #0x58
000000000068b5c8	bl	__ZN5ccSetD1Ev
000000000068b5cc	mov	x0, x19
000000000068b5d0	ldp	x29, x30, [sp, #0x10]
000000000068b5d4	ldp	x20, x19, [sp], #0x20
000000000068b5d8	b	__ZN5ccSetD1Ev
```

### `BEAD::BEAD()`

- **符号原名**：`__ZN4BEADC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000068b6dc	stp	x22, x21, [sp, #-0x30]!
000000000068b6e0	stp	x20, x19, [sp, #0x10]
000000000068b6e4	stp	x29, x30, [sp, #0x20]
000000000068b6e8	add	x29, sp, #0x20
000000000068b6ec	mov	x19, x0
000000000068b6f0	mov	w1, #-0x1
000000000068b6f4	bl	__ZN5ccSetC1Ei
000000000068b6f8	add	x20, x0, #0x58
000000000068b6fc	mov	x0, x20
000000000068b700	mov	w1, #-0x1
000000000068b704	bl	__ZN5ccSetC1Ei
000000000068b708	add	x22, x19, #0xc0
000000000068b70c	movi.2d	v0, #0000000000000000
000000000068b710	stur	q0, [x19, #0xc8]
000000000068b714	stur	q0, [x19, #0xb8]
000000000068b718	stp	q0, q0, [x19, #0xe0]
000000000068b71c	movi.2d	v0, #0xffffffffffffffff
000000000068b720	str	d0, [x19, #0xb0]
000000000068b724	adrp	x1, 650 ; 0x915000
000000000068b728	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000068b72c	mov	x0, x22
000000000068b730	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000068b734	strb	wzr, [x19, #0xd8]
000000000068b738	mov	x0, x19
000000000068b73c	ldp	x29, x30, [sp, #0x20]
000000000068b740	ldp	x20, x19, [sp, #0x10]
000000000068b744	ldp	x22, x21, [sp], #0x30
000000000068b748	ret
000000000068b74c	mov	x21, x0
000000000068b750	ldrsb	w8, [x19, #0xd7]
000000000068b754	tbz	w8, #0x1f, 0x68b760
000000000068b758	ldr	x0, [x22]
000000000068b75c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000068b760	mov	x0, x20
000000000068b764	bl	__ZN5ccSetD1Ev
000000000068b768	b	0x68b770
000000000068b76c	mov	x21, x0
000000000068b770	mov	x0, x19
000000000068b774	bl	__ZN5ccSetD1Ev
000000000068b778	mov	x0, x21
000000000068b77c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


# 类反汇编规范：`State`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `State::~State()` | 22 | Medium |
| `State::operator=(State const&)` | 36 | Complex |
| `State::State(int, int, int)` | 62 | Complex |
| `State::State(State const&)` | 69 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `State::State(State const&)`

- **符号原名**：`__ZN5StateC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000006a5b64	stp	x26, x25, [sp, #-0x50]!
00000000006a5b68	stp	x24, x23, [sp, #0x10]
00000000006a5b6c	stp	x22, x21, [sp, #0x20]
00000000006a5b70	stp	x20, x19, [sp, #0x30]
00000000006a5b74	stp	x29, x30, [sp, #0x40]
00000000006a5b78	add	x29, sp, #0x40
00000000006a5b7c	mov	x23, x1
00000000006a5b80	mov	x22, x0
00000000006a5b84	ldr	q0, [x1]
00000000006a5b88	ldr	w8, [x1, #0x10]
00000000006a5b8c	str	w8, [x0, #0x10]
00000000006a5b90	str	q0, [x0]
00000000006a5b94	add	x19, x0, #0x18
00000000006a5b98	add	x1, x1, #0x18
00000000006a5b9c	mov	x0, x19
00000000006a5ba0	bl	__ZN5ccSetC1ERKS_
00000000006a5ba4	add	x20, x22, #0x70
00000000006a5ba8	add	x1, x23, #0x70
00000000006a5bac	mov	x0, x20
00000000006a5bb0	bl	__ZN5ccSetC1ERKS_
00000000006a5bb4	add	x21, x22, #0xc8
00000000006a5bb8	add	x1, x23, #0xc8
00000000006a5bbc	mov	x0, x21
00000000006a5bc0	bl	__ZN5ccSetC1ERKS_
00000000006a5bc4	add	x24, x22, #0x120
00000000006a5bc8	add	x1, x23, #0x120
00000000006a5bcc	mov	x0, x24
00000000006a5bd0	bl	__ZN5ccSetC1ERKS_
00000000006a5bd4	add	x25, x22, #0x178
00000000006a5bd8	add	x1, x23, #0x178
00000000006a5bdc	mov	x0, x25
00000000006a5be0	bl	__ZN5ccSetC1ERKS_
00000000006a5be4	ldr	w8, [x23, #0x1d0]
00000000006a5be8	str	w8, [x22, #0x1d0]
00000000006a5bec	add	x0, x22, #0x1d8
00000000006a5bf0	stp	xzr, xzr, [x22, #0x1e0]
00000000006a5bf4	str	xzr, [x22, #0x1d8]
00000000006a5bf8	ldp	x1, x2, [x23, #0x1d8]
00000000006a5bfc	sub	x8, x2, x1
00000000006a5c00	asr	x3, x8, #2
00000000006a5c04	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006a5c08	mov	x0, x22
00000000006a5c0c	ldp	x29, x30, [sp, #0x40]
00000000006a5c10	ldp	x20, x19, [sp, #0x30]
00000000006a5c14	ldp	x22, x21, [sp, #0x20]
00000000006a5c18	ldp	x24, x23, [sp, #0x10]
00000000006a5c1c	ldp	x26, x25, [sp], #0x50
00000000006a5c20	ret
00000000006a5c24	mov	x22, x0
00000000006a5c28	mov	x0, x25
00000000006a5c2c	bl	__ZN5ccSetD1Ev
00000000006a5c30	b	0x6a5c38
00000000006a5c34	mov	x22, x0
00000000006a5c38	mov	x0, x24
00000000006a5c3c	bl	__ZN5ccSetD1Ev
00000000006a5c40	b	0x6a5c48
00000000006a5c44	mov	x22, x0
00000000006a5c48	mov	x0, x21
00000000006a5c4c	bl	__ZN5ccSetD1Ev
00000000006a5c50	b	0x6a5c58
00000000006a5c54	mov	x22, x0
00000000006a5c58	mov	x0, x20
00000000006a5c5c	bl	__ZN5ccSetD1Ev
00000000006a5c60	b	0x6a5c68
00000000006a5c64	mov	x22, x0
00000000006a5c68	mov	x0, x19
00000000006a5c6c	bl	__ZN5ccSetD1Ev
00000000006a5c70	mov	x0, x22
00000000006a5c74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `State::State(int, int, int)`

- **符号原名**：`__ZN5StateC2Eiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000006a5960	stp	x26, x25, [sp, #-0x50]!
00000000006a5964	stp	x24, x23, [sp, #0x10]
00000000006a5968	stp	x22, x21, [sp, #0x20]
00000000006a596c	stp	x20, x19, [sp, #0x30]
00000000006a5970	stp	x29, x30, [sp, #0x40]
00000000006a5974	add	x29, sp, #0x40
00000000006a5978	mov	x21, x3
00000000006a597c	mov	x23, x2
00000000006a5980	mov	x24, x1
00000000006a5984	mov	x22, x0
00000000006a5988	add	x19, x0, #0x18
00000000006a598c	mov	x0, x19
00000000006a5990	mov	w1, #-0x1
00000000006a5994	bl	__ZN5ccSetC1Ei
00000000006a5998	add	x20, x22, #0x70
00000000006a599c	mov	x0, x20
00000000006a59a0	mov	w1, #-0x1
00000000006a59a4	bl	__ZN5ccSetC1Ei
00000000006a59a8	add	x25, x22, #0xc8
00000000006a59ac	mov	x0, x25
00000000006a59b0	mov	w1, #-0x1
00000000006a59b4	bl	__ZN5ccSetC1Ei
00000000006a59b8	add	x26, x22, #0x120
00000000006a59bc	mov	x0, x26
00000000006a59c0	mov	w1, #-0x1
00000000006a59c4	bl	__ZN5ccSetC1Ei
00000000006a59c8	add	x0, x22, #0x178
00000000006a59cc	mov	w1, #-0x1
00000000006a59d0	bl	__ZN5ccSetC1Ei
00000000006a59d4	stp	xzr, xzr, [x22, #0x1d8]
00000000006a59d8	str	xzr, [x22, #0x1e8]
00000000006a59dc	movi.2d	v0, #0xffffffffffffffff
00000000006a59e0	str	d0, [x22]
00000000006a59e4	mov	w8, #0xbdc0
00000000006a59e8	movk	w8, #0xfff0, lsl #16
00000000006a59ec	str	w8, [x22, #0x1d0]
00000000006a59f0	stp	w24, w23, [x22, #0x8]
00000000006a59f4	str	w21, [x22, #0x10]
00000000006a59f8	mov	x0, x22
00000000006a59fc	ldp	x29, x30, [sp, #0x40]
00000000006a5a00	ldp	x20, x19, [sp, #0x30]
00000000006a5a04	ldp	x22, x21, [sp, #0x20]
00000000006a5a08	ldp	x24, x23, [sp, #0x10]
00000000006a5a0c	ldp	x26, x25, [sp], #0x50
00000000006a5a10	ret
00000000006a5a14	mov	x21, x0
00000000006a5a18	mov	x0, x26
00000000006a5a1c	bl	__ZN5ccSetD1Ev
00000000006a5a20	b	0x6a5a28
00000000006a5a24	mov	x21, x0
00000000006a5a28	mov	x0, x25
00000000006a5a2c	bl	__ZN5ccSetD1Ev
00000000006a5a30	b	0x6a5a38
00000000006a5a34	mov	x21, x0
00000000006a5a38	mov	x0, x20
00000000006a5a3c	bl	__ZN5ccSetD1Ev
00000000006a5a40	b	0x6a5a48
00000000006a5a44	mov	x21, x0
00000000006a5a48	mov	x0, x19
00000000006a5a4c	bl	__ZN5ccSetD1Ev
00000000006a5a50	mov	x0, x21
00000000006a5a54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `State::operator=(State const&)`

- **符号原名**：`__ZN5StateaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000006a345c	stp	x20, x19, [sp, #-0x20]!
00000000006a3460	stp	x29, x30, [sp, #0x10]
00000000006a3464	add	x29, sp, #0x10
00000000006a3468	mov	x20, x1
00000000006a346c	mov	x19, x0
00000000006a3470	ldr	q0, [x1]
00000000006a3474	ldr	w8, [x1, #0x10]
00000000006a3478	str	w8, [x0, #0x10]
00000000006a347c	str	q0, [x0], #0x18
00000000006a3480	add	x1, x1, #0x18
00000000006a3484	bl	__ZN5ccSetaSERKS_
00000000006a3488	add	x0, x19, #0x70
00000000006a348c	add	x1, x20, #0x70
00000000006a3490	bl	__ZN5ccSetaSERKS_
00000000006a3494	add	x0, x19, #0xc8
00000000006a3498	add	x1, x20, #0xc8
00000000006a349c	bl	__ZN5ccSetaSERKS_
00000000006a34a0	add	x0, x19, #0x120
00000000006a34a4	add	x1, x20, #0x120
00000000006a34a8	bl	__ZN5ccSetaSERKS_
00000000006a34ac	add	x0, x19, #0x178
00000000006a34b0	add	x1, x20, #0x178
00000000006a34b4	bl	__ZN5ccSetaSERKS_
00000000006a34b8	ldr	w8, [x20, #0x1d0]
00000000006a34bc	str	w8, [x19, #0x1d0]
00000000006a34c0	cmp	x19, x20
00000000006a34c4	b.eq	0x6a34dc
00000000006a34c8	add	x0, x19, #0x1d8
00000000006a34cc	ldp	x1, x2, [x20, #0x1d8]
00000000006a34d0	sub	x8, x2, x1
00000000006a34d4	asr	x3, x8, #2
00000000006a34d8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000006a34dc	mov	x0, x19
00000000006a34e0	ldp	x29, x30, [sp, #0x10]
00000000006a34e4	ldp	x20, x19, [sp], #0x20
00000000006a34e8	ret
```

### `State::~State()`

- **符号原名**：`__ZN5StateD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000069ed84	stp	x20, x19, [sp, #-0x20]!
000000000069ed88	stp	x29, x30, [sp, #0x10]
000000000069ed8c	add	x29, sp, #0x10
000000000069ed90	mov	x19, x0
000000000069ed94	ldr	x0, [x0, #0x1d8]
000000000069ed98	cbz	x0, 0x69eda4
000000000069ed9c	str	x0, [x19, #0x1e0]
000000000069eda0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069eda4	add	x0, x19, #0x178
000000000069eda8	bl	__ZN5ccSetD1Ev
000000000069edac	add	x0, x19, #0x120
000000000069edb0	bl	__ZN5ccSetD1Ev
000000000069edb4	add	x0, x19, #0xc8
000000000069edb8	bl	__ZN5ccSetD1Ev
000000000069edbc	add	x0, x19, #0x70
000000000069edc0	bl	__ZN5ccSetD1Ev
000000000069edc4	add	x0, x19, #0x18
000000000069edc8	bl	__ZN5ccSetD1Ev
000000000069edcc	mov	x0, x19
000000000069edd0	ldp	x29, x30, [sp, #0x10]
000000000069edd4	ldp	x20, x19, [sp], #0x20
000000000069edd8	ret
```


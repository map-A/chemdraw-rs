# 类反汇编规范：`ccNormalizationOutput`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccNormalizationOutput::ccNormalizationOutput()` | 9 | Medium |
| `ccNormalizationOutput::ccNormalizationOutput()` | 9 | Medium |
| `ccNormalizationOutput::~ccNormalizationOutput()` | 22 | Medium |
| `ccNormalizationOutput::ccNormalizationOutput(ccNormalizationOutput const&)` | 59 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccNormalizationOutput::ccNormalizationOutput(ccNormalizationOutput const&)`

- **符号原名**：`__ZN21ccNormalizationOutputC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
0000000000509f50	stp	x22, x21, [sp, #-0x30]!
0000000000509f54	stp	x20, x19, [sp, #0x10]
0000000000509f58	stp	x29, x30, [sp, #0x20]
0000000000509f5c	add	x29, sp, #0x20
0000000000509f60	mov	x21, x1
0000000000509f64	mov	x19, x0
0000000000509f68	ldrb	w8, [x1]
0000000000509f6c	strb	w8, [x0]
0000000000509f70	mov	x20, x0
0000000000509f74	str	xzr, [x20, #0x8]!
0000000000509f78	stp	xzr, xzr, [x0, #0x10]
0000000000509f7c	ldr	x1, [x1, #0x8]
0000000000509f80	ldr	x2, [x21, #0x10]
0000000000509f84	sub	x8, x2, x1
0000000000509f88	asr	x3, x8, #2
0000000000509f8c	mov	x0, x20
0000000000509f90	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000509f94	mov	x22, x19
0000000000509f98	str	xzr, [x22, #0x20]!
0000000000509f9c	stp	xzr, xzr, [x22, #0x8]
0000000000509fa0	ldp	x1, x2, [x21, #0x20]
0000000000509fa4	sub	x8, x2, x1
0000000000509fa8	asr	x3, x8, #2
0000000000509fac	mov	x0, x22
0000000000509fb0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000509fb4	mov	x0, x19
0000000000509fb8	str	xzr, [x0, #0x38]!
0000000000509fbc	stp	xzr, xzr, [x0, #0x8]
0000000000509fc0	ldp	x1, x2, [x21, #0x38]
0000000000509fc4	sub	x8, x2, x1
0000000000509fc8	asr	x8, x8, #4
0000000000509fcc	mov	x9, #0x4ec5
0000000000509fd0	movk	x9, #0xc4ec, lsl #16
0000000000509fd4	movk	x9, #0xec4e, lsl #32
0000000000509fd8	movk	x9, #0x4ec4, lsl #48
0000000000509fdc	mul	x3, x8, x9
0000000000509fe0	bl	__ZNSt3__16vectorI21ccNormalizationChangeNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000509fe4	ldr	x8, [x21, #0x50]
0000000000509fe8	ldrb	w9, [x21, #0x58]
0000000000509fec	strb	w9, [x19, #0x58]
0000000000509ff0	str	x8, [x19, #0x50]
0000000000509ff4	mov	x0, x19
0000000000509ff8	ldp	x29, x30, [sp, #0x20]
0000000000509ffc	ldp	x20, x19, [sp, #0x10]
000000000050a000	ldp	x22, x21, [sp], #0x30
000000000050a004	ret
000000000050a008	mov	x21, x0
000000000050a00c	ldr	x0, [x22]
000000000050a010	cbz	x0, 0x50a024
000000000050a014	str	x0, [x19, #0x28]
000000000050a018	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050a01c	b	0x50a024
000000000050a020	mov	x21, x0
000000000050a024	ldr	x0, [x20]
000000000050a028	cbz	x0, 0x50a034
000000000050a02c	str	x0, [x19, #0x10]
000000000050a030	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050a034	mov	x0, x21
000000000050a038	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNormalizationOutput::~ccNormalizationOutput()`

- **符号原名**：`__ZN21ccNormalizationOutputD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000004f6404	sub	sp, sp, #0x30
00000000004f6408	stp	x20, x19, [sp, #0x10]
00000000004f640c	stp	x29, x30, [sp, #0x20]
00000000004f6410	add	x29, sp, #0x20
00000000004f6414	mov	x19, x0
00000000004f6418	add	x8, x0, #0x38
00000000004f641c	str	x8, [sp, #0x8]
00000000004f6420	add	x0, sp, #0x8
00000000004f6424	bl	__ZNSt3__16vectorI21ccNormalizationChangeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004f6428	ldr	x0, [x19, #0x20]
00000000004f642c	cbz	x0, 0x4f6438
00000000004f6430	str	x0, [x19, #0x28]
00000000004f6434	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f6438	ldr	x0, [x19, #0x8]
00000000004f643c	cbz	x0, 0x4f6448
00000000004f6440	str	x0, [x19, #0x10]
00000000004f6444	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f6448	mov	x0, x19
00000000004f644c	ldp	x29, x30, [sp, #0x20]
00000000004f6450	ldp	x20, x19, [sp, #0x10]
00000000004f6454	add	sp, sp, #0x30
00000000004f6458	ret
```

### `ccNormalizationOutput::ccNormalizationOutput()`

- **符号原名**：`__ZN21ccNormalizationOutputC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004f6044	strb	wzr, [x0]
00000000004f6048	movi.2d	v0, #0000000000000000
00000000004f604c	stur	q0, [x0, #0x8]
00000000004f6050	stur	q0, [x0, #0x18]
00000000004f6054	stur	q0, [x0, #0x28]
00000000004f6058	stur	q0, [x0, #0x38]
00000000004f605c	stur	q0, [x0, #0x48]
00000000004f6060	strb	wzr, [x0, #0x58]
00000000004f6064	ret
```

### `ccNormalizationOutput::ccNormalizationOutput()`

- **符号原名**：`__ZN21ccNormalizationOutputC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004f6068	strb	wzr, [x0]
00000000004f606c	movi.2d	v0, #0000000000000000
00000000004f6070	stur	q0, [x0, #0x8]
00000000004f6074	stur	q0, [x0, #0x18]
00000000004f6078	stur	q0, [x0, #0x28]
00000000004f607c	stur	q0, [x0, #0x38]
00000000004f6080	stur	q0, [x0, #0x48]
00000000004f6084	strb	wzr, [x0, #0x58]
00000000004f6088	ret
```


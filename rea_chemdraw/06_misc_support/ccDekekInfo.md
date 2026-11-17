# 类反汇编规范：`ccDekekInfo`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccDekekInfo::ccDekekInfo(ccMolecule&, unsigned int, csTimeout*, bool)` | 68 | Complex |
| `ccDekekInfo::ccDekekInfo(ccMolecule&, unsigned int, csTimeout*, bool)` | 1 | Trivial/Inline |
| `ccDekekInfo::~ccDekekInfo()` | 20 | Medium |
| `ccDekekInfo::~ccDekekInfo()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccDekekInfo::ccDekekInfo(ccMolecule&, unsigned int, csTimeout*, bool)`

- **符号原名**：`__ZN11ccDekekInfoC2ER10ccMoleculejP9csTimeoutb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
000000000069eabc	stp	x24, x23, [sp, #-0x40]!
000000000069eac0	stp	x22, x21, [sp, #0x10]
000000000069eac4	stp	x20, x19, [sp, #0x20]
000000000069eac8	stp	x29, x30, [sp, #0x30]
000000000069eacc	add	x29, sp, #0x30
000000000069ead0	mov	x22, x4
000000000069ead4	mov	x23, x3
000000000069ead8	mov	x21, x2
000000000069eadc	mov	x20, x0
000000000069eae0	str	x1, [x0]
000000000069eae4	add	x19, x0, #0x8
000000000069eae8	ldr	x8, [x1]
000000000069eaec	ldr	x8, [x8, #0x138]
000000000069eaf0	mov	x0, x1
000000000069eaf4	blr	x8
000000000069eaf8	mov	x1, x0
000000000069eafc	mov	x0, x19
000000000069eb00	bl	__ZN5ccSetC1Ei
000000000069eb04	str	w21, [x20, #0x60]
000000000069eb08	add	x21, x20, #0x78
000000000069eb0c	stur	xzr, [x20, #0x64]
000000000069eb10	stur	xzr, [x20, #0x6a]
000000000069eb14	mov	x0, x21
000000000069eb18	mov	w1, #-0x1
000000000069eb1c	bl	__ZN5ccSetC1Ei
000000000069eb20	str	x23, [x20, #0xd0]
000000000069eb24	strh	wzr, [x20, #0xd8]
000000000069eb28	strb	wzr, [x20, #0xda]
000000000069eb2c	strb	w22, [x20, #0xdb]
000000000069eb30	mov	x0, x19
000000000069eb34	mov	w1, #-0x1
000000000069eb38	bl	__ZN5ccSet4FillEi
000000000069eb3c	ldr	x8, [x20, #0xd0]
000000000069eb40	cbnz	x8, 0x69eb80
000000000069eb44	mov	w0, #0x40
000000000069eb48	bl	0x889298 ; symbol stub for: __Znwm
000000000069eb4c	mov	x22, x0
000000000069eb50	bl	__Z6ccGlobv
000000000069eb54	ldr	w8, [x0, #0x2e0]
000000000069eb58	mov	w9, #0x8889
000000000069eb5c	movk	w9, #0x8888, lsl #16
000000000069eb60	mul	x8, x8, x9
000000000069eb64	lsr	x1, x8, #36
000000000069eb68	mov	x0, x22
000000000069eb6c	mov	w2, #0x0
000000000069eb70	bl	__ZN9csTimeoutC2Eib
000000000069eb74	str	x22, [x20, #0xd0]
000000000069eb78	mov	w8, #0x1
000000000069eb7c	strb	w8, [x20, #0xd9]
000000000069eb80	mov	x0, x20
000000000069eb84	ldp	x29, x30, [sp, #0x30]
000000000069eb88	ldp	x20, x19, [sp, #0x20]
000000000069eb8c	ldp	x22, x21, [sp, #0x10]
000000000069eb90	ldp	x24, x23, [sp], #0x40
000000000069eb94	ret
000000000069eb98	mov	x20, x0
000000000069eb9c	mov	x0, x22
000000000069eba0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069eba4	b	0x69ebb4
000000000069eba8	mov	x20, x0
000000000069ebac	b	0x69ebbc
000000000069ebb0	mov	x20, x0
000000000069ebb4	mov	x0, x21
000000000069ebb8	bl	__ZN5ccSetD1Ev
000000000069ebbc	mov	x0, x19
000000000069ebc0	bl	__ZN5ccSetD1Ev
000000000069ebc4	mov	x0, x20
000000000069ebc8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekekInfo::~ccDekekInfo()`

- **符号原名**：`__ZN11ccDekekInfoD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000069ebd0	stp	x20, x19, [sp, #-0x20]!
000000000069ebd4	stp	x29, x30, [sp, #0x10]
000000000069ebd8	add	x29, sp, #0x10
000000000069ebdc	mov	x19, x0
000000000069ebe0	ldrb	w8, [x0, #0xd9]
000000000069ebe4	cbz	w8, 0x69ec00
000000000069ebe8	ldr	x0, [x19, #0xd0]
000000000069ebec	cbz	x0, 0x69ebfc
000000000069ebf0	ldr	x8, [x0]
000000000069ebf4	ldr	x8, [x8, #0x8]
000000000069ebf8	blr	x8
000000000069ebfc	str	xzr, [x19, #0xd0]
000000000069ec00	add	x0, x19, #0x78
000000000069ec04	bl	__ZN5ccSetD1Ev
000000000069ec08	add	x0, x19, #0x8
000000000069ec0c	bl	__ZN5ccSetD1Ev
000000000069ec10	mov	x0, x19
000000000069ec14	ldp	x29, x30, [sp, #0x10]
000000000069ec18	ldp	x20, x19, [sp], #0x20
000000000069ec1c	ret
```


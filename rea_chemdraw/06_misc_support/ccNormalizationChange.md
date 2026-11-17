# 类反汇编规范：`ccNormalizationChange`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccNormalizationChange::~ccNormalizationChange()` | 16 | Medium |
| `ccNormalizationChange::ccNormalizationChange()` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccNormalizationChange::ccNormalizationChange()`

- **符号原名**：`__ZN21ccNormalizationChangeC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000005097b4	stp	x22, x21, [sp, #-0x30]!
00000000005097b8	stp	x20, x19, [sp, #0x10]
00000000005097bc	stp	x29, x30, [sp, #0x20]
00000000005097c0	add	x29, sp, #0x20
00000000005097c4	mov	x19, x0
00000000005097c8	mov	w8, #-0x1
00000000005097cc	mov	x21, x0
00000000005097d0	str	w8, [x21], #0x60
00000000005097d4	add	x20, x0, #0x8
00000000005097d8	mov	x0, x20
00000000005097dc	mov	w1, #-0x1
00000000005097e0	bl	__ZN5ccSetC1Ei
00000000005097e4	mov	x0, x21
00000000005097e8	mov	w1, #-0x1
00000000005097ec	bl	__ZN5ccSetC1Ei
00000000005097f0	stp	xzr, xzr, [x19, #0xb8]
00000000005097f4	str	xzr, [x19, #0xc8]
00000000005097f8	mov	x0, x19
00000000005097fc	ldp	x29, x30, [sp, #0x20]
0000000000509800	ldp	x20, x19, [sp, #0x10]
0000000000509804	ldp	x22, x21, [sp], #0x30
0000000000509808	ret
000000000050980c	mov	x19, x0
0000000000509810	mov	x0, x20
0000000000509814	bl	__ZN5ccSetD1Ev
0000000000509818	mov	x0, x19
000000000050981c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNormalizationChange::~ccNormalizationChange()`

- **符号原名**：`__ZN21ccNormalizationChangeD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000509774	stp	x20, x19, [sp, #-0x20]!
0000000000509778	stp	x29, x30, [sp, #0x10]
000000000050977c	add	x29, sp, #0x10
0000000000509780	mov	x19, x0
0000000000509784	ldrsb	w8, [x0, #0xcf]
0000000000509788	tbz	w8, #0x1f, 0x509794
000000000050978c	ldr	x0, [x19, #0xb8]
0000000000509790	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000509794	add	x0, x19, #0x60
0000000000509798	bl	__ZN5ccSetD1Ev
000000000050979c	add	x0, x19, #0x8
00000000005097a0	bl	__ZN5ccSetD1Ev
00000000005097a4	mov	x0, x19
00000000005097a8	ldp	x29, x30, [sp, #0x10]
00000000005097ac	ldp	x20, x19, [sp], #0x20
00000000005097b0	ret
```


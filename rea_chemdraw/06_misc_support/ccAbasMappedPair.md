# 类反汇编规范：`ccAbasMappedPair`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAbasMappedPair::~ccAbasMappedPair()` | 16 | Medium |
| `ccAbasMappedPair::ccAbasMappedPair(unsigned int, unsigned int, bool)` | 27 | Medium |
| `ccAbasMappedPair::ccAbasMappedPair(ccAbasMappedPair const&)` | 42 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAbasMappedPair::ccAbasMappedPair(ccAbasMappedPair const&)`

- **符号原名**：`__ZN16ccAbasMappedPairC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000007b198	stp	x24, x23, [sp, #-0x40]!
000000000007b19c	stp	x22, x21, [sp, #0x10]
000000000007b1a0	stp	x20, x19, [sp, #0x20]
000000000007b1a4	stp	x29, x30, [sp, #0x30]
000000000007b1a8	add	x29, sp, #0x30
000000000007b1ac	mov	x22, x1
000000000007b1b0	mov	x20, x0
000000000007b1b4	mov	x23, x1
000000000007b1b8	ldr	d0, [x23], #0x60
000000000007b1bc	mov	x21, x0
000000000007b1c0	str	d0, [x21], #0x60
000000000007b1c4	add	x19, x0, #0x8
000000000007b1c8	add	x1, x1, #0x8
000000000007b1cc	mov	x0, x19
000000000007b1d0	bl	__ZN5ccSetC1ERKS_
000000000007b1d4	mov	x0, x21
000000000007b1d8	mov	x1, x23
000000000007b1dc	bl	__ZN5ccSetC1ERKS_
000000000007b1e0	mov	x0, x20
000000000007b1e4	str	xzr, [x0, #0xb8]!
000000000007b1e8	stp	xzr, xzr, [x0, #0x8]
000000000007b1ec	ldp	x1, x2, [x22, #0xb8]
000000000007b1f0	sub	x8, x2, x1
000000000007b1f4	asr	x3, x8, #2
000000000007b1f8	bl	__ZNSt3__16vectorI15ccRxnCenterMarkNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000007b1fc	ldrb	w8, [x22, #0xd0]
000000000007b200	strb	w8, [x20, #0xd0]
000000000007b204	mov	x0, x20
000000000007b208	ldp	x29, x30, [sp, #0x30]
000000000007b20c	ldp	x20, x19, [sp, #0x20]
000000000007b210	ldp	x22, x21, [sp, #0x10]
000000000007b214	ldp	x24, x23, [sp], #0x40
000000000007b218	ret
000000000007b21c	mov	x20, x0
000000000007b220	mov	x0, x21
000000000007b224	bl	__ZN5ccSetD1Ev
000000000007b228	b	0x7b230
000000000007b22c	mov	x20, x0
000000000007b230	mov	x0, x19
000000000007b234	bl	__ZN5ccSetD1Ev
000000000007b238	mov	x0, x20
000000000007b23c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasMappedPair::ccAbasMappedPair(unsigned int, unsigned int, bool)`

- **符号原名**：`__ZN16ccAbasMappedPairC2Ejjb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000006fa9c	stp	x22, x21, [sp, #-0x30]!
000000000006faa0	stp	x20, x19, [sp, #0x10]
000000000006faa4	stp	x29, x30, [sp, #0x20]
000000000006faa8	add	x29, sp, #0x20
000000000006faac	mov	x19, x3
000000000006fab0	mov	x20, x0
000000000006fab4	stp	w1, w2, [x0]
000000000006fab8	add	x21, x0, #0x8
000000000006fabc	mov	x0, x21
000000000006fac0	mov	w1, #-0x1
000000000006fac4	bl	__ZN5ccSetC1Ei
000000000006fac8	add	x0, x20, #0x60
000000000006facc	mov	w1, #-0x1
000000000006fad0	bl	__ZN5ccSetC1Ei
000000000006fad4	stp	xzr, xzr, [x20, #0xb8]
000000000006fad8	str	xzr, [x20, #0xc8]
000000000006fadc	strb	w19, [x20, #0xd0]
000000000006fae0	mov	x0, x20
000000000006fae4	ldp	x29, x30, [sp, #0x20]
000000000006fae8	ldp	x20, x19, [sp, #0x10]
000000000006faec	ldp	x22, x21, [sp], #0x30
000000000006faf0	ret
000000000006faf4	mov	x19, x0
000000000006faf8	mov	x0, x21
000000000006fafc	bl	__ZN5ccSetD1Ev
000000000006fb00	mov	x0, x19
000000000006fb04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasMappedPair::~ccAbasMappedPair()`

- **符号原名**：`__ZN16ccAbasMappedPairD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000006a16c	stp	x20, x19, [sp, #-0x20]!
000000000006a170	stp	x29, x30, [sp, #0x10]
000000000006a174	add	x29, sp, #0x10
000000000006a178	mov	x19, x0
000000000006a17c	ldr	x0, [x0, #0xb8]
000000000006a180	cbz	x0, 0x6a18c
000000000006a184	str	x0, [x19, #0xc0]
000000000006a188	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006a18c	add	x0, x19, #0x60
000000000006a190	bl	__ZN5ccSetD1Ev
000000000006a194	add	x0, x19, #0x8
000000000006a198	bl	__ZN5ccSetD1Ev
000000000006a19c	mov	x0, x19
000000000006a1a0	ldp	x29, x30, [sp, #0x10]
000000000006a1a4	ldp	x20, x19, [sp], #0x20
000000000006a1a8	ret
```


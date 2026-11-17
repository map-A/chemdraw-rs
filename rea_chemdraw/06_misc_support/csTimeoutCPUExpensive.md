# 类反汇编规范：`csTimeoutCPUExpensive`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csTimeoutCPUExpensive::operator=(csTimeoutCPUExpensive const&)` | 50 | Complex |
| `csTimeoutCPUExpensive::Reset(bool)` | 19 | Medium |
| `csTimeoutCPUExpensive::HasExceeded(int) const` | 39 | Complex |
| `csTimeoutCPUExpensive::~csTimeoutCPUExpensive()` | 17 | Medium |
| `csTimeoutCPUExpensive::~csTimeoutCPUExpensive()` | 16 | Medium |
| `csTimeoutCPUExpensive::TimeSinceLastCallback() const` | 10 | Medium |
| `csTimeoutCPUExpensive::ItsTimeToCallback() const` | 7 | Medium |
| `csTimeoutCPUExpensive::GetTimer()` | 2 | Trivial/Inline |
| `csTimeoutCPUExpensive::GetTimer() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csTimeoutCPUExpensive::operator=(csTimeoutCPUExpensive const&)`

- **符号原名**：`__ZN21csTimeoutCPUExpensiveaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
000000000048cec0	stp	x22, x21, [sp, #-0x30]!
000000000048cec4	stp	x20, x19, [sp, #0x10]
000000000048cec8	stp	x29, x30, [sp, #0x20]
000000000048cecc	add	x29, sp, #0x20
000000000048ced0	mov	x20, x1
000000000048ced4	mov	x19, x0
000000000048ced8	ldr	x0, [x0, #0x38]
000000000048cedc	cbz	x0, 0x48ceec
000000000048cee0	ldr	x8, [x0]
000000000048cee4	ldr	x8, [x8, #0x8]
000000000048cee8	blr	x8
000000000048ceec	str	xzr, [x19, #0x38]
000000000048cef0	mov	w0, #0x18
000000000048cef4	bl	0x889298 ; symbol stub for: __Znwm
000000000048cef8	mov	x21, x0
000000000048cefc	ldr	x22, [x20, #0x38]
000000000048cf00	adrp	x8, 1305 ; 0x9a5000
000000000048cf04	add	x8, x8, #0xb88
000000000048cf08	add	x8, x8, #0x10
000000000048cf0c	str	x8, [x0]
000000000048cf10	bl	__Z16csGetRealTime_msv
000000000048cf14	adrp	x8, 1341 ; 0x9c9000
000000000048cf18	add	x8, x8, #0x718
000000000048cf1c	add	x8, x8, #0x10
000000000048cf20	str	x8, [x21]
000000000048cf24	ldr	d0, [x22, #0x8]
000000000048cf28	str	d0, [x21, #0x8]
000000000048cf2c	ldrb	w8, [x22, #0x10]
000000000048cf30	strb	w8, [x21, #0x10]
000000000048cf34	str	x21, [x19, #0x38]
000000000048cf38	ldrh	w8, [x20, #0x8]
000000000048cf3c	strh	w8, [x19, #0x8]
000000000048cf40	ldp	x8, x9, [x20, #0x20]
000000000048cf44	stp	x8, x9, [x19, #0x20]
000000000048cf48	ldr	w8, [x20, #0x30]
000000000048cf4c	str	w8, [x19, #0x30]
000000000048cf50	ldur	q0, [x20, #0xc]
000000000048cf54	stur	q0, [x19, #0xc]
000000000048cf58	ldr	w8, [x20, #0x40]
000000000048cf5c	str	w8, [x19, #0x40]
000000000048cf60	mov	x0, x19
000000000048cf64	ldp	x29, x30, [sp, #0x20]
000000000048cf68	ldp	x20, x19, [sp, #0x10]
000000000048cf6c	ldp	x22, x21, [sp], #0x30
000000000048cf70	ret
000000000048cf74	mov	x19, x0
000000000048cf78	mov	x0, x21
000000000048cf7c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048cf80	mov	x0, x19
000000000048cf84	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csTimeoutCPUExpensive::HasExceeded(int) const`

- **符号原名**：`__ZNK21csTimeoutCPUExpensive11HasExceededEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000048d0e4	stp	x20, x19, [sp, #-0x20]!
000000000048d0e8	stp	x29, x30, [sp, #0x10]
000000000048d0ec	add	x29, sp, #0x10
000000000048d0f0	mov	x20, x1
000000000048d0f4	mov	x19, x0
000000000048d0f8	bl	__Z16csGetRealTime_msv
000000000048d0fc	ldr	w8, [x19, #0x14]
000000000048d100	sub	w8, w0, w8
000000000048d104	cmp	w8, w20
000000000048d108	b.le	0x48d170
000000000048d10c	bl	__Z16csGetRealTime_msv
000000000048d110	ldp	w8, w9, [x19, #0x14]
000000000048d114	sub	w8, w0, w8
000000000048d118	cbz	w9, 0x48d140
000000000048d11c	sub	w9, w8, w9
000000000048d120	mov	w10, #0x6667
000000000048d124	movk	w10, #0x6666, lsl #16
000000000048d128	smull	x10, w20, w10
000000000048d12c	lsr	x11, x10, #63
000000000048d130	asr	x10, x10, #34
000000000048d134	add	w10, w10, w11
000000000048d138	cmp	w9, w10
000000000048d13c	b.lt	0x48d170
000000000048d140	str	w8, [x19, #0x18]
000000000048d144	ldr	x8, [x19]
000000000048d148	ldr	x8, [x8, #0x18]
000000000048d14c	mov	x0, x19
000000000048d150	blr	x8
000000000048d154	cmp	w0, w20
000000000048d158	b.le	0x48d170
000000000048d15c	bl	__Z16csGetRealTime_msv
000000000048d160	str	w0, [x19, #0x40]
000000000048d164	str	wzr, [x19, #0x18]
000000000048d168	mov	w0, #0x1
000000000048d16c	b	0x48d174
000000000048d170	mov	w0, #0x0
000000000048d174	ldp	x29, x30, [sp, #0x10]
000000000048d178	ldp	x20, x19, [sp], #0x20
000000000048d17c	ret
```

### `csTimeoutCPUExpensive::Reset(bool)`

- **符号原名**：`__ZN21csTimeoutCPUExpensive5ResetEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000048d028	stp	x20, x19, [sp, #-0x20]!
000000000048d02c	stp	x29, x30, [sp, #0x10]
000000000048d030	add	x29, sp, #0x10
000000000048d034	mov	x20, x1
000000000048d038	mov	x19, x0
000000000048d03c	ldr	x0, [x0, #0x38]
000000000048d040	bl	__ZN19csTimerCPUExpensive5ResetEv
000000000048d044	mov	x0, x19
000000000048d048	mov	x1, x20
000000000048d04c	bl	__ZN14csTimeout_Base5ResetEb
000000000048d050	cbz	w20, 0x48d060
000000000048d054	ldr	x8, [x19, #0x38]
000000000048d058	ldr	w0, [x8, #0xc]
000000000048d05c	b	0x48d064
000000000048d060	bl	__Z16csGetRealTime_msv
000000000048d064	str	w0, [x19, #0x40]
000000000048d068	ldp	x29, x30, [sp, #0x10]
000000000048d06c	ldp	x20, x19, [sp], #0x20
000000000048d070	ret
```

### `csTimeoutCPUExpensive::~csTimeoutCPUExpensive()`

- **符号原名**：`__ZN21csTimeoutCPUExpensiveD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000048d35c	stp	x20, x19, [sp, #-0x20]!
000000000048d360	stp	x29, x30, [sp, #0x10]
000000000048d364	add	x29, sp, #0x10
000000000048d368	mov	x19, x0
000000000048d36c	adrp	x8, 1340 ; 0x9c9000
000000000048d370	add	x8, x8, #0x6c0
000000000048d374	str	x8, [x0]
000000000048d378	ldr	x0, [x0, #0x38]
000000000048d37c	cbz	x0, 0x48d38c
000000000048d380	ldr	x8, [x0]
000000000048d384	ldr	x8, [x8, #0x8]
000000000048d388	blr	x8
000000000048d38c	str	xzr, [x19, #0x38]
000000000048d390	mov	x0, x19
000000000048d394	ldp	x29, x30, [sp, #0x10]
000000000048d398	ldp	x20, x19, [sp], #0x20
000000000048d39c	ret
```

### `csTimeoutCPUExpensive::~csTimeoutCPUExpensive()`

- **符号原名**：`__ZN21csTimeoutCPUExpensiveD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000048d3a0	stp	x20, x19, [sp, #-0x20]!
000000000048d3a4	stp	x29, x30, [sp, #0x10]
000000000048d3a8	add	x29, sp, #0x10
000000000048d3ac	mov	x19, x0
000000000048d3b0	adrp	x8, 1340 ; 0x9c9000
000000000048d3b4	add	x8, x8, #0x6c0
000000000048d3b8	str	x8, [x0]
000000000048d3bc	ldr	x0, [x0, #0x38]
000000000048d3c0	cbz	x0, 0x48d3d0
000000000048d3c4	ldr	x8, [x0]
000000000048d3c8	ldr	x8, [x8, #0x8]
000000000048d3cc	blr	x8
000000000048d3d0	mov	x0, x19
000000000048d3d4	ldp	x29, x30, [sp, #0x10]
000000000048d3d8	ldp	x20, x19, [sp], #0x20
000000000048d3dc	b	0x889280 ; symbol stub for: __ZdlPv
```

### `csTimeoutCPUExpensive::TimeSinceLastCallback() const`

- **符号原名**：`__ZNK21csTimeoutCPUExpensive21TimeSinceLastCallbackEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000048d3e0	stp	x20, x19, [sp, #-0x20]!
000000000048d3e4	stp	x29, x30, [sp, #0x10]
000000000048d3e8	add	x29, sp, #0x10
000000000048d3ec	mov	x19, x0
000000000048d3f0	bl	__Z16csGetRealTime_msv
000000000048d3f4	ldr	w8, [x19, #0x40]
000000000048d3f8	sub	w0, w0, w8
000000000048d3fc	ldp	x29, x30, [sp, #0x10]
000000000048d400	ldp	x20, x19, [sp], #0x20
000000000048d404	ret
```

### `csTimeoutCPUExpensive::ItsTimeToCallback() const`

- **符号原名**：`__ZNK21csTimeoutCPUExpensive17ItsTimeToCallbackEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000048d408	ldr	w1, [x0, #0xc]
000000000048d40c	cbz	w1, 0x48d41c
000000000048d410	ldr	x8, [x0]
000000000048d414	ldr	x2, [x8, #0x20]
000000000048d418	br	x2
000000000048d41c	mov	w0, #0x1
000000000048d420	ret
```


# 类反汇编规范：`csTimeout`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csTimeout::~csTimeout()` | 18 | Medium |
| `csTimeout::csTimeout(int, bool)` | 43 | Complex |
| `csTimeout::~csTimeout()` | 17 | Medium |
| `csTimeout::ItsTimeToCallback() const` | 23 | Medium |
| `csTimeout::GetTimer()` | 2 | Trivial/Inline |
| `csTimeout::GetTimer() const` | 2 | Trivial/Inline |
| `csTimeout::~csTimeout()` | 18 | Medium |
| `csTimeout::csTimeout(int, bool)` | 43 | Complex |
| `csTimeout::~csTimeout()` | 17 | Medium |
| `csTimeout::ItsTimeToCallback() const` | 23 | Medium |
| `csTimeout::GetTimer()` | 2 | Trivial/Inline |
| `csTimeout::GetTimer() const` | 2 | Trivial/Inline |
| `csTimeout::operator=(csTimeout const&)` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csTimeout::csTimeout(int, bool)`

- **符号原名**：`__ZN9csTimeoutC2Eib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000001b9e2c	stp	x22, x21, [sp, #-0x30]!
00000000001b9e30	stp	x20, x19, [sp, #0x10]
00000000001b9e34	stp	x29, x30, [sp, #0x20]
00000000001b9e38	add	x29, sp, #0x20
00000000001b9e3c	mov	x20, x2
00000000001b9e40	mov	x21, x1
00000000001b9e44	mov	x19, x0
00000000001b9e48	strh	wzr, [x0, #0x8]
00000000001b9e4c	stur	xzr, [x0, #0x14]
00000000001b9e50	stur	xzr, [x0, #0xc]
00000000001b9e54	stp	xzr, xzr, [x0, #0x20]
00000000001b9e58	str	wzr, [x0, #0x30]
00000000001b9e5c	adrp	x8, 1234 ; 0x68b000
00000000001b9e60	add	x8, x8, #0x728
00000000001b9e64	add	x8, x8, #0x10
00000000001b9e68	str	x8, [x0]
00000000001b9e6c	mov	w0, #0x10
00000000001b9e70	bl	0x5759bc ; symbol stub for: __Znwm
00000000001b9e74	mov	x22, x0
00000000001b9e78	adrp	x8, 1234 ; 0x68b000
00000000001b9e7c	add	x8, x8, #0x790
00000000001b9e80	add	x8, x8, #0x10
00000000001b9e84	str	x8, [x0]
00000000001b9e88	bl	0x5732c8 ; symbol stub for: __Z16csGetRealTime_msv
00000000001b9e8c	str	w0, [x22, #0x8]
00000000001b9e90	str	x22, [x19, #0x38]
00000000001b9e94	mov	x0, x19
00000000001b9e98	mov	x1, x21
00000000001b9e9c	mov	x2, x20
00000000001b9ea0	mov	w3, #0x0
00000000001b9ea4	mov	x4, #0x0
00000000001b9ea8	mov	x5, #0x0
00000000001b9eac	bl	0x5739b8 ; symbol stub for: __ZN14csTimeout_Base9ConstructEibiPFbRS_EPv
00000000001b9eb0	mov	x0, x19
00000000001b9eb4	ldp	x29, x30, [sp, #0x20]
00000000001b9eb8	ldp	x20, x19, [sp, #0x10]
00000000001b9ebc	ldp	x22, x21, [sp], #0x30
00000000001b9ec0	ret
00000000001b9ec4	mov	x19, x0
00000000001b9ec8	mov	x0, x22
00000000001b9ecc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b9ed0	mov	x0, x19
00000000001b9ed4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `csTimeout::csTimeout(int, bool)`

- **符号原名**：`__ZN9csTimeoutC2Eib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000002d140	stp	x22, x21, [sp, #-0x30]!
000000000002d144	stp	x20, x19, [sp, #0x10]
000000000002d148	stp	x29, x30, [sp, #0x20]
000000000002d14c	add	x29, sp, #0x20
000000000002d150	mov	x20, x2
000000000002d154	mov	x21, x1
000000000002d158	mov	x19, x0
000000000002d15c	strh	wzr, [x0, #0x8]
000000000002d160	stur	xzr, [x0, #0x14]
000000000002d164	stur	xzr, [x0, #0xc]
000000000002d168	stp	xzr, xzr, [x0, #0x20]
000000000002d16c	str	wzr, [x0, #0x30]
000000000002d170	adrp	x8, 2424 ; 0x9a5000
000000000002d174	add	x8, x8, #0xb20
000000000002d178	add	x8, x8, #0x10
000000000002d17c	str	x8, [x0]
000000000002d180	mov	w0, #0x10
000000000002d184	bl	0x889298 ; symbol stub for: __Znwm
000000000002d188	mov	x22, x0
000000000002d18c	adrp	x8, 2424 ; 0x9a5000
000000000002d190	add	x8, x8, #0xb88
000000000002d194	add	x8, x8, #0x10
000000000002d198	str	x8, [x0]
000000000002d19c	bl	__Z16csGetRealTime_msv
000000000002d1a0	str	w0, [x22, #0x8]
000000000002d1a4	str	x22, [x19, #0x38]
000000000002d1a8	mov	x0, x19
000000000002d1ac	mov	x1, x21
000000000002d1b0	mov	x2, x20
000000000002d1b4	mov	w3, #0x0
000000000002d1b8	mov	x4, #0x0
000000000002d1bc	mov	x5, #0x0
000000000002d1c0	bl	__ZN14csTimeout_Base9ConstructEibiPFbRS_EPv
000000000002d1c4	mov	x0, x19
000000000002d1c8	ldp	x29, x30, [sp, #0x20]
000000000002d1cc	ldp	x20, x19, [sp, #0x10]
000000000002d1d0	ldp	x22, x21, [sp], #0x30
000000000002d1d4	ret
000000000002d1d8	mov	x19, x0
000000000002d1dc	mov	x0, x22
000000000002d1e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002d1e4	mov	x0, x19
000000000002d1e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csTimeout::operator=(csTimeout const&)`

- **符号原名**：`__ZN9csTimeoutaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
000000000048ce3c	stp	x20, x19, [sp, #-0x20]!
000000000048ce40	stp	x29, x30, [sp, #0x10]
000000000048ce44	add	x29, sp, #0x10
000000000048ce48	mov	x20, x1
000000000048ce4c	mov	x19, x0
000000000048ce50	ldr	x0, [x0, #0x38]
000000000048ce54	cbz	x0, 0x48ce64
000000000048ce58	ldr	x8, [x0]
000000000048ce5c	ldr	x8, [x8, #0x8]
000000000048ce60	blr	x8
000000000048ce64	str	xzr, [x19, #0x38]
000000000048ce68	mov	w0, #0x10
000000000048ce6c	bl	0x889298 ; symbol stub for: __Znwm
000000000048ce70	ldr	x8, [x20, #0x38]
000000000048ce74	adrp	x9, 1305 ; 0x9a5000
000000000048ce78	add	x9, x9, #0xb88
000000000048ce7c	add	x9, x9, #0x10
000000000048ce80	str	x9, [x0]
000000000048ce84	ldr	w8, [x8, #0x8]
000000000048ce88	str	w8, [x0, #0x8]
000000000048ce8c	str	x0, [x19, #0x38]
000000000048ce90	ldrh	w8, [x20, #0x8]
000000000048ce94	strh	w8, [x19, #0x8]
000000000048ce98	ldp	x8, x9, [x20, #0x20]
000000000048ce9c	stp	x8, x9, [x19, #0x20]
000000000048cea0	ldr	w8, [x20, #0x30]
000000000048cea4	str	w8, [x19, #0x30]
000000000048cea8	ldur	q0, [x20, #0xc]
000000000048ceac	stur	q0, [x19, #0xc]
000000000048ceb0	mov	x0, x19
000000000048ceb4	ldp	x29, x30, [sp, #0x10]
000000000048ceb8	ldp	x20, x19, [sp], #0x20
000000000048cebc	ret
```

### `csTimeout::ItsTimeToCallback() const`

- **符号原名**：`__ZNK9csTimeout17ItsTimeToCallbackEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000001b9f44	stp	x20, x19, [sp, #-0x20]!
00000000001b9f48	stp	x29, x30, [sp, #0x10]
00000000001b9f4c	add	x29, sp, #0x10
00000000001b9f50	ldr	w8, [x0, #0xc]
00000000001b9f54	cbz	w8, 0x1b9f90
00000000001b9f58	mov	x19, x0
00000000001b9f5c	ldr	w9, [x0, #0x14]
00000000001b9f60	add	w20, w9, w8
00000000001b9f64	ldr	x8, [x0]
00000000001b9f68	ldr	x8, [x8, #0x38]
00000000001b9f6c	blr	x8
00000000001b9f70	ldr	w8, [x0, #0x8]
00000000001b9f74	sub	w1, w20, w8
00000000001b9f78	ldr	x8, [x19]
00000000001b9f7c	ldr	x2, [x8, #0x20]
00000000001b9f80	mov	x0, x19
00000000001b9f84	ldp	x29, x30, [sp, #0x10]
00000000001b9f88	ldp	x20, x19, [sp], #0x20
00000000001b9f8c	br	x2
00000000001b9f90	mov	w0, #0x1
00000000001b9f94	ldp	x29, x30, [sp, #0x10]
00000000001b9f98	ldp	x20, x19, [sp], #0x20
00000000001b9f9c	ret
```

### `csTimeout::ItsTimeToCallback() const`

- **符号原名**：`__ZNK9csTimeout17ItsTimeToCallbackEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000002d258	stp	x20, x19, [sp, #-0x20]!
000000000002d25c	stp	x29, x30, [sp, #0x10]
000000000002d260	add	x29, sp, #0x10
000000000002d264	ldr	w8, [x0, #0xc]
000000000002d268	cbz	w8, 0x2d2a4
000000000002d26c	mov	x19, x0
000000000002d270	ldr	w9, [x0, #0x14]
000000000002d274	add	w20, w9, w8
000000000002d278	ldr	x8, [x0]
000000000002d27c	ldr	x8, [x8, #0x38]
000000000002d280	blr	x8
000000000002d284	ldr	w8, [x0, #0x8]
000000000002d288	sub	w1, w20, w8
000000000002d28c	ldr	x8, [x19]
000000000002d290	ldr	x2, [x8, #0x20]
000000000002d294	mov	x0, x19
000000000002d298	ldp	x29, x30, [sp, #0x10]
000000000002d29c	ldp	x20, x19, [sp], #0x20
000000000002d2a0	br	x2
000000000002d2a4	mov	w0, #0x1
000000000002d2a8	ldp	x29, x30, [sp, #0x10]
000000000002d2ac	ldp	x20, x19, [sp], #0x20
000000000002d2b0	ret
```

### `csTimeout::~csTimeout()`

- **符号原名**：`__ZN9csTimeoutD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001b9d74	stp	x20, x19, [sp, #-0x20]!
00000000001b9d78	stp	x29, x30, [sp, #0x10]
00000000001b9d7c	add	x29, sp, #0x10
00000000001b9d80	mov	x19, x0
00000000001b9d84	adrp	x8, 1234 ; 0x68b000
00000000001b9d88	add	x8, x8, #0x728
00000000001b9d8c	add	x8, x8, #0x10
00000000001b9d90	str	x8, [x0]
00000000001b9d94	ldr	x0, [x0, #0x38]
00000000001b9d98	cbz	x0, 0x1b9da8
00000000001b9d9c	ldr	x8, [x0]
00000000001b9da0	ldr	x8, [x8, #0x8]
00000000001b9da4	blr	x8
00000000001b9da8	str	xzr, [x19, #0x38]
00000000001b9dac	mov	x0, x19
00000000001b9db0	ldp	x29, x30, [sp, #0x10]
00000000001b9db4	ldp	x20, x19, [sp], #0x20
00000000001b9db8	ret
```

### `csTimeout::~csTimeout()`

- **符号原名**：`__ZN9csTimeoutD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000299b0	stp	x20, x19, [sp, #-0x20]!
00000000000299b4	stp	x29, x30, [sp, #0x10]
00000000000299b8	add	x29, sp, #0x10
00000000000299bc	mov	x19, x0
00000000000299c0	adrp	x8, 2428 ; 0x9a5000
00000000000299c4	add	x8, x8, #0xb20
00000000000299c8	add	x8, x8, #0x10
00000000000299cc	str	x8, [x0]
00000000000299d0	ldr	x0, [x0, #0x38]
00000000000299d4	cbz	x0, 0x299e4
00000000000299d8	ldr	x8, [x0]
00000000000299dc	ldr	x8, [x8, #0x8]
00000000000299e0	blr	x8
00000000000299e4	str	xzr, [x19, #0x38]
00000000000299e8	mov	x0, x19
00000000000299ec	ldp	x29, x30, [sp, #0x10]
00000000000299f0	ldp	x20, x19, [sp], #0x20
00000000000299f4	ret
```

### `csTimeout::~csTimeout()`

- **符号原名**：`__ZN9csTimeoutD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001b9ed8	stp	x20, x19, [sp, #-0x20]!
00000000001b9edc	stp	x29, x30, [sp, #0x10]
00000000001b9ee0	add	x29, sp, #0x10
00000000001b9ee4	mov	x19, x0
00000000001b9ee8	adrp	x8, 1234 ; 0x68b000
00000000001b9eec	add	x8, x8, #0x728
00000000001b9ef0	add	x8, x8, #0x10
00000000001b9ef4	str	x8, [x0]
00000000001b9ef8	ldr	x0, [x0, #0x38]
00000000001b9efc	cbz	x0, 0x1b9f0c
00000000001b9f00	ldr	x8, [x0]
00000000001b9f04	ldr	x8, [x8, #0x8]
00000000001b9f08	blr	x8
00000000001b9f0c	mov	x0, x19
00000000001b9f10	ldp	x29, x30, [sp, #0x10]
00000000001b9f14	ldp	x20, x19, [sp], #0x20
00000000001b9f18	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `csTimeout::~csTimeout()`

- **符号原名**：`__ZN9csTimeoutD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000002d1ec	stp	x20, x19, [sp, #-0x20]!
000000000002d1f0	stp	x29, x30, [sp, #0x10]
000000000002d1f4	add	x29, sp, #0x10
000000000002d1f8	mov	x19, x0
000000000002d1fc	adrp	x8, 2424 ; 0x9a5000
000000000002d200	add	x8, x8, #0xb20
000000000002d204	add	x8, x8, #0x10
000000000002d208	str	x8, [x0]
000000000002d20c	ldr	x0, [x0, #0x38]
000000000002d210	cbz	x0, 0x2d220
000000000002d214	ldr	x8, [x0]
000000000002d218	ldr	x8, [x8, #0x8]
000000000002d21c	blr	x8
000000000002d220	mov	x0, x19
000000000002d224	ldp	x29, x30, [sp, #0x10]
000000000002d228	ldp	x20, x19, [sp], #0x20
000000000002d22c	b	0x889280 ; symbol stub for: __ZdlPv
```


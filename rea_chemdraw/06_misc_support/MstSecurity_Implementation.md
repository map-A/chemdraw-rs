# 类反汇编规范：`MstSecurity_Implementation`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MstSecurity_Implementation::Username(char const*)` | 25 | Medium |
| `MstSecurity_Implementation::Password(char const*)` | 25 | Medium |
| `MstSecurity_Implementation::LoadFromBlob(void const*)` | 32 | Medium |
| `MstSecurity_Implementation::Decrypt(char*, int)` | 33 | Complex |
| `MstSecurity_Implementation::Encrypt(char*, int)` | 61 | Complex |
| `MstSecurity_Implementation::MstSecurity_Implementation(char const*, char const*)` | 35 | Complex |
| `MstSecurity_Implementation::~MstSecurity_Implementation()` | 1 | Trivial/Inline |
| `MstSecurity_Implementation::~MstSecurity_Implementation()` | 5 | Medium |
| `MstSecurity_Implementation::~MstSecurity_Implementation()` | 20 | Medium |
| `MstSecurity_Implementation::MstSecurity_Implementation(MstSecurity_Implementation const&)` | 42 | Complex |
| `MstSecurity_Implementation::SetUserOrPass(char*, char const*)` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MstSecurity_Implementation::Encrypt(char*, int)`

- **符号原名**：`__ZN26MstSecurity_Implementation7EncryptEPci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000002a9344	stp	x20, x19, [sp, #-0x20]!
00000000002a9348	stp	x29, x30, [sp, #0x10]
00000000002a934c	add	x29, sp, #0x10
00000000002a9350	mov	x20, x1
00000000002a9354	mov	x19, x0
00000000002a9358	ldrb	w8, [x0]
00000000002a935c	cbz	w8, 0x2a93a4
00000000002a9360	mov	x0, x19
00000000002a9364	bl	0x889ba4 ; symbol stub for: _strlen
00000000002a9368	cmp	w0, w20
00000000002a936c	b.ge	0x2a93b8
00000000002a9370	sxtw	x9, w0
00000000002a9374	mov	x8, x20
00000000002a9378	sxtw	x8, w8
00000000002a937c	mov	x10, x8
00000000002a9380	mov	x11, x19
00000000002a9384	ldrb	w12, [x11]
00000000002a9388	strb	w12, [x11, x9]
00000000002a938c	add	x11, x11, #0x1
00000000002a9390	sub	x10, x10, #0x1
00000000002a9394	cmp	x9, x10
00000000002a9398	b.ne	0x2a9384
00000000002a939c	cbnz	w20, 0x2a93c0
00000000002a93a0	b	0x2a93f4
00000000002a93a4	sxtw	x1, w20
00000000002a93a8	mov	x0, x19
00000000002a93ac	ldp	x29, x30, [sp, #0x10]
00000000002a93b0	ldp	x20, x19, [sp], #0x20
00000000002a93b4	b	0x889454 ; symbol stub for: _bzero
00000000002a93b8	sxtw	x8, w20
00000000002a93bc	cbz	w20, 0x2a93f4
00000000002a93c0	add	x8, x19, x8
00000000002a93c4	sub	x8, x8, #0x1
00000000002a93c8	cmp	x8, x19
00000000002a93cc	b.ls	0x2a93f4
00000000002a93d0	add	x9, x19, #0x1
00000000002a93d4	ldurb	w10, [x9, #-0x1]
00000000002a93d8	ldrb	w11, [x8]
00000000002a93dc	sturb	w11, [x9, #-0x1]
00000000002a93e0	strb	w10, [x8], #-0x1
00000000002a93e4	add	x10, x9, #0x1
00000000002a93e8	cmp	x9, x8
00000000002a93ec	mov	x9, x10
00000000002a93f0	b.lo	0x2a93d4
00000000002a93f4	cmp	w20, #0x1
00000000002a93f8	b.lt	0x2a942c
00000000002a93fc	mov	x8, #0x0
00000000002a9400	mov	w9, w20
00000000002a9404	ldrb	w10, [x19, x8]
00000000002a9408	add	w11, w8, w8, lsl #4
00000000002a940c	add	w11, w11, #0x77
00000000002a9410	eor	w10, w10, w11
00000000002a9414	add	w11, w8, w8, lsl #6
00000000002a9418	sub	w10, w10, w11
00000000002a941c	strb	w10, [x19, x8]
00000000002a9420	add	x8, x8, #0x1
00000000002a9424	cmp	x9, x8
00000000002a9428	b.ne	0x2a9404
00000000002a942c	ldp	x29, x30, [sp, #0x10]
00000000002a9430	ldp	x20, x19, [sp], #0x20
00000000002a9434	ret
```

### `MstSecurity_Implementation::MstSecurity_Implementation(MstSecurity_Implementation const&)`

- **符号原名**：`__ZN26MstSecurity_ImplementationC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000002a952c	stp	x22, x21, [sp, #-0x30]!
00000000002a9530	stp	x20, x19, [sp, #0x10]
00000000002a9534	stp	x29, x30, [sp, #0x20]
00000000002a9538	add	x29, sp, #0x20
00000000002a953c	mov	x21, x1
00000000002a9540	mov	x19, x0
00000000002a9544	adrp	x8, 1818 ; 0x9c3000
00000000002a9548	add	x8, x8, #0x878
00000000002a954c	add	x8, x8, #0x10
00000000002a9550	str	x8, [x0]
00000000002a9554	movi.2d	v0, #0000000000000000
00000000002a9558	mov	x20, x0
00000000002a955c	str	q0, [x20, #0x8]!
00000000002a9560	add	x22, x0, #0x20
00000000002a9564	add	x1, x1, #0x8
00000000002a9568	stur	q0, [x0, #0x18]
00000000002a956c	stur	q0, [x0, #0x28]
00000000002a9570	mov	x0, x20
00000000002a9574	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002a9578	add	x1, x21, #0x20
00000000002a957c	mov	x0, x22
00000000002a9580	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002a9584	ldur	q0, [x21, #0x38]
00000000002a9588	ldur	q1, [x21, #0x48]
00000000002a958c	stur	q1, [x19, #0x48]
00000000002a9590	stur	q0, [x19, #0x38]
00000000002a9594	mov	x0, x19
00000000002a9598	ldp	x29, x30, [sp, #0x20]
00000000002a959c	ldp	x20, x19, [sp, #0x10]
00000000002a95a0	ldp	x22, x21, [sp], #0x30
00000000002a95a4	ret
00000000002a95a8	mov	x21, x0
00000000002a95ac	ldrsb	w8, [x19, #0x37]
00000000002a95b0	tbz	w8, #0x1f, 0x2a95bc
00000000002a95b4	ldr	x0, [x22]
00000000002a95b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a95bc	ldrsb	w8, [x19, #0x1f]
00000000002a95c0	tbz	w8, #0x1f, 0x2a95cc
00000000002a95c4	ldr	x0, [x20]
00000000002a95c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a95cc	mov	x0, x21
00000000002a95d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MstSecurity_Implementation::MstSecurity_Implementation(char const*, char const*)`

- **符号原名**：`__ZN26MstSecurity_ImplementationC2EPKcS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000002a9438	stp	x22, x21, [sp, #-0x30]!
00000000002a943c	stp	x20, x19, [sp, #0x10]
00000000002a9440	stp	x29, x30, [sp, #0x20]
00000000002a9444	add	x29, sp, #0x20
00000000002a9448	mov	x20, x2
00000000002a944c	mov	x19, x0
00000000002a9450	adrp	x8, 1818 ; 0x9c3000
00000000002a9454	add	x8, x8, #0x878
00000000002a9458	add	x8, x8, #0x10
00000000002a945c	str	x8, [x0]
00000000002a9460	movi.2d	v0, #0000000000000000
00000000002a9464	mov	x21, x0
00000000002a9468	str	q0, [x21, #0x8]!
00000000002a946c	stur	q0, [x0, #0x18]
00000000002a9470	stur	q0, [x0, #0x28]
00000000002a9474	bl	__ZN26MstSecurity_Implementation8UsernameEPKc
00000000002a9478	mov	x0, x19
00000000002a947c	mov	x1, x20
00000000002a9480	bl	__ZN26MstSecurity_Implementation8PasswordEPKc
00000000002a9484	mov	x0, x19
00000000002a9488	ldp	x29, x30, [sp, #0x20]
00000000002a948c	ldp	x20, x19, [sp, #0x10]
00000000002a9490	ldp	x22, x21, [sp], #0x30
00000000002a9494	ret
00000000002a9498	mov	x20, x0
00000000002a949c	ldrsb	w8, [x19, #0x37]
00000000002a94a0	tbz	w8, #0x1f, 0x2a94ac
00000000002a94a4	ldr	x0, [x19, #0x20]
00000000002a94a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a94ac	ldrsb	w8, [x19, #0x1f]
00000000002a94b0	tbz	w8, #0x1f, 0x2a94bc
00000000002a94b4	ldr	x0, [x21]
00000000002a94b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a94bc	mov	x0, x20
00000000002a94c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MstSecurity_Implementation::Decrypt(char*, int)`

- **符号原名**：`__ZN26MstSecurity_Implementation7DecryptEPci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000002a92c0	ldrb	w8, [x0]
00000000002a92c4	cbz	w8, 0x2a933c
00000000002a92c8	cmp	w1, #0x1
00000000002a92cc	b.lt	0x2a9300
00000000002a92d0	mov	x8, #0x0
00000000002a92d4	mov	w9, w1
00000000002a92d8	ldrb	w10, [x0, x8]
00000000002a92dc	add	w11, w8, w8, lsl #6
00000000002a92e0	add	w12, w8, w8, lsl #4
00000000002a92e4	add	w12, w12, #0x77
00000000002a92e8	add	w10, w10, w11
00000000002a92ec	eor	w10, w10, w12
00000000002a92f0	strb	w10, [x0, x8]
00000000002a92f4	add	x8, x8, #0x1
00000000002a92f8	cmp	x9, x8
00000000002a92fc	b.ne	0x2a92d8
00000000002a9300	cbz	w1, 0x2a9338
00000000002a9304	add	x8, x0, w1, sxtw
00000000002a9308	sub	x8, x8, #0x1
00000000002a930c	cmp	x8, x0
00000000002a9310	b.ls	0x2a9338
00000000002a9314	add	x9, x0, #0x1
00000000002a9318	ldurb	w10, [x9, #-0x1]
00000000002a931c	ldrb	w11, [x8]
00000000002a9320	sturb	w11, [x9, #-0x1]
00000000002a9324	strb	w10, [x8], #-0x1
00000000002a9328	add	x10, x9, #0x1
00000000002a932c	cmp	x9, x8
00000000002a9330	mov	x9, x10
00000000002a9334	b.lo	0x2a9318
00000000002a9338	ret
00000000002a933c	sxtw	x1, w1
00000000002a9340	b	0x889454 ; symbol stub for: _bzero
```

### `MstSecurity_Implementation::LoadFromBlob(void const*)`

- **符号原名**：`__ZN26MstSecurity_Implementation12LoadFromBlobEPKv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000002a91e8	stp	x22, x21, [sp, #-0x30]!
00000000002a91ec	stp	x20, x19, [sp, #0x10]
00000000002a91f0	stp	x29, x30, [sp, #0x20]
00000000002a91f4	add	x29, sp, #0x20
00000000002a91f8	mov	x19, x0
00000000002a91fc	add	x22, x0, #0x38
00000000002a9200	ldp	q0, q1, [x1]
00000000002a9204	stur	q1, [x0, #0x48]
00000000002a9208	stur	q0, [x0, #0x38]
00000000002a920c	add	x1, x0, #0x48
00000000002a9210	add	x21, x0, #0x8
00000000002a9214	mov	x0, x21
00000000002a9218	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002a921c	add	x20, x19, #0x20
00000000002a9220	mov	x0, x20
00000000002a9224	mov	x1, x22
00000000002a9228	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002a922c	ldrsb	w8, [x19, #0x1f]
00000000002a9230	tbz	w8, #0x1f, 0x2a9238
00000000002a9234	ldr	x21, [x21]
00000000002a9238	mov	x0, x21
00000000002a923c	mov	w1, #0x10
00000000002a9240	bl	__ZN26MstSecurity_Implementation7DecryptEPci
00000000002a9244	ldrsb	w8, [x19, #0x37]
00000000002a9248	tbz	w8, #0x1f, 0x2a9250
00000000002a924c	ldr	x20, [x20]
00000000002a9250	mov	x0, x20
00000000002a9254	mov	w1, #0x10
00000000002a9258	ldp	x29, x30, [sp, #0x20]
00000000002a925c	ldp	x20, x19, [sp, #0x10]
00000000002a9260	ldp	x22, x21, [sp], #0x30
00000000002a9264	b	__ZN26MstSecurity_Implementation7DecryptEPci
```

### `MstSecurity_Implementation::Username(char const*)`

- **符号原名**：`__ZN26MstSecurity_Implementation8UsernameEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000002a9094	stp	x20, x19, [sp, #-0x20]!
00000000002a9098	stp	x29, x30, [sp, #0x10]
00000000002a909c	add	x29, sp, #0x10
00000000002a90a0	mov	x19, x1
00000000002a90a4	mov	x20, x0
00000000002a90a8	add	x1, x0, #0x48
00000000002a90ac	mov	x2, x19
00000000002a90b0	bl	__ZN26MstSecurity_Implementation13SetUserOrPassEPcPKc
00000000002a90b4	ldrsb	w8, [x20, #0x1f]
00000000002a90b8	tbnz	w8, #0x1f, 0x2a90dc
00000000002a90bc	strb	wzr, [x20, #0x8]
00000000002a90c0	strb	wzr, [x20, #0x1f]
00000000002a90c4	cbz	x19, 0x2a90ec
00000000002a90c8	add	x0, x20, #0x8
00000000002a90cc	mov	x1, x19
00000000002a90d0	ldp	x29, x30, [sp, #0x10]
00000000002a90d4	ldp	x20, x19, [sp], #0x20
00000000002a90d8	b	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002a90dc	ldr	x8, [x20, #0x8]
00000000002a90e0	strb	wzr, [x8]
00000000002a90e4	str	xzr, [x20, #0x10]
00000000002a90e8	cbnz	x19, 0x2a90c8
00000000002a90ec	ldp	x29, x30, [sp, #0x10]
00000000002a90f0	ldp	x20, x19, [sp], #0x20
00000000002a90f4	ret
```

### `MstSecurity_Implementation::Password(char const*)`

- **符号原名**：`__ZN26MstSecurity_Implementation8PasswordEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000002a9100	stp	x20, x19, [sp, #-0x20]!
00000000002a9104	stp	x29, x30, [sp, #0x10]
00000000002a9108	add	x29, sp, #0x10
00000000002a910c	mov	x19, x1
00000000002a9110	mov	x20, x0
00000000002a9114	add	x1, x0, #0x38
00000000002a9118	mov	x2, x19
00000000002a911c	bl	__ZN26MstSecurity_Implementation13SetUserOrPassEPcPKc
00000000002a9120	ldrsb	w8, [x20, #0x37]
00000000002a9124	tbnz	w8, #0x1f, 0x2a9148
00000000002a9128	strb	wzr, [x20, #0x20]
00000000002a912c	strb	wzr, [x20, #0x37]
00000000002a9130	cbz	x19, 0x2a9158
00000000002a9134	add	x0, x20, #0x20
00000000002a9138	mov	x1, x19
00000000002a913c	ldp	x29, x30, [sp, #0x10]
00000000002a9140	ldp	x20, x19, [sp], #0x20
00000000002a9144	b	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002a9148	ldr	x8, [x20, #0x20]
00000000002a914c	strb	wzr, [x8]
00000000002a9150	str	xzr, [x20, #0x28]
00000000002a9154	cbnz	x19, 0x2a9134
00000000002a9158	ldp	x29, x30, [sp, #0x10]
00000000002a915c	ldp	x20, x19, [sp], #0x20
00000000002a9160	ret
```

### `MstSecurity_Implementation::~MstSecurity_Implementation()`

- **符号原名**：`__ZN26MstSecurity_ImplementationD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000002a94dc	stp	x20, x19, [sp, #-0x20]!
00000000002a94e0	stp	x29, x30, [sp, #0x10]
00000000002a94e4	add	x29, sp, #0x10
00000000002a94e8	mov	x19, x0
00000000002a94ec	adrp	x8, 1818 ; 0x9c3000
00000000002a94f0	add	x8, x8, #0x878
00000000002a94f4	add	x8, x8, #0x10
00000000002a94f8	str	x8, [x0]
00000000002a94fc	ldrsb	w8, [x0, #0x37]
00000000002a9500	tbz	w8, #0x1f, 0x2a950c
00000000002a9504	ldr	x0, [x19, #0x20]
00000000002a9508	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a950c	ldrsb	w8, [x19, #0x1f]
00000000002a9510	tbz	w8, #0x1f, 0x2a951c
00000000002a9514	ldr	x0, [x19, #0x8]
00000000002a9518	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a951c	mov	x0, x19
00000000002a9520	ldp	x29, x30, [sp, #0x10]
00000000002a9524	ldp	x20, x19, [sp], #0x20
00000000002a9528	ret
```

### `MstSecurity_Implementation::SetUserOrPass(char*, char const*)`

- **符号原名**：`__ZN26MstSecurity_Implementation13SetUserOrPassEPcPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002a95d4	stp	x29, x30, [sp, #-0x10]!
00000000002a95d8	mov	x29, sp
00000000002a95dc	mov	x0, x1
00000000002a95e0	stp	xzr, xzr, [x1]
00000000002a95e4	cbz	x2, 0x2a95f4
00000000002a95e8	mov	x1, x2
00000000002a95ec	mov	w2, #0x10
00000000002a95f0	bl	0x889bc8 ; symbol stub for: _strncpy
00000000002a95f4	mov	w1, #0x10
00000000002a95f8	ldp	x29, x30, [sp], #0x10
00000000002a95fc	b	__ZN26MstSecurity_Implementation7EncryptEPci
```

### `MstSecurity_Implementation::~MstSecurity_Implementation()`

- **符号原名**：`__ZN26MstSecurity_ImplementationD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002a94c8	stp	x29, x30, [sp, #-0x10]!
00000000002a94cc	mov	x29, sp
00000000002a94d0	bl	__ZN26MstSecurity_ImplementationD2Ev
00000000002a94d4	ldp	x29, x30, [sp], #0x10
00000000002a94d8	b	0x889280 ; symbol stub for: __ZdlPv
```


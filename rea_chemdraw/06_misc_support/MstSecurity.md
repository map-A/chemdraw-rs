# 类反汇编规范：`MstSecurity`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MstSecurity::MstSecurity(char const*, char const*)` | 27 | Medium |
| `MstSecurity::MstSecurity(char const*, char const*)` | 1 | Trivial/Inline |
| `MstSecurity::MstSecurity(MstSecurity const&)` | 25 | Medium |
| `MstSecurity::MstSecurity(MstSecurity const&)` | 1 | Trivial/Inline |
| `MstSecurity::~MstSecurity()` | 17 | Medium |
| `MstSecurity::~MstSecurity()` | 17 | Medium |
| `MstSecurity::~MstSecurity()` | 16 | Medium |
| `MstSecurity::operator=(MstSecurity const&)` | 22 | Medium |
| `MstSecurity::operator==(MstSecurity const&) const` | 16 | Medium |
| `MstSecurity::Username(char const*)` | 2 | Trivial/Inline |
| `MstSecurity::Password(char const*)` | 2 | Trivial/Inline |
| `MstSecurity::Clear()` | 5 | Medium |
| `MstSecurity::IsPresent() const` | 21 | Medium |
| `MstSecurity::EncryptedBlob() const` | 3 | Trivial/Inline |
| `MstSecurity::EncryptedBlobSize()` | 2 | Trivial/Inline |
| `MstSecurity::LoadFromBlob(void const*)` | 2 | Trivial/Inline |
| `MstSecurity::GetUsername() const` | 11 | Medium |
| `MstSecurity::GetPassword() const` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MstSecurity::MstSecurity(char const*, char const*)`

- **符号原名**：`__ZN11MstSecurityC2EPKcS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000002a8e54	stp	x22, x21, [sp, #-0x30]!
00000000002a8e58	stp	x20, x19, [sp, #0x10]
00000000002a8e5c	stp	x29, x30, [sp, #0x20]
00000000002a8e60	add	x29, sp, #0x20
00000000002a8e64	mov	x21, x2
00000000002a8e68	mov	x22, x1
00000000002a8e6c	mov	x19, x0
00000000002a8e70	adrp	x8, 1819 ; 0x9c3000
00000000002a8e74	add	x8, x8, #0x858
00000000002a8e78	str	x8, [x0]
00000000002a8e7c	mov	w0, #0x58
00000000002a8e80	bl	0x889298 ; symbol stub for: __Znwm
00000000002a8e84	mov	x20, x0
00000000002a8e88	mov	x1, x22
00000000002a8e8c	mov	x2, x21
00000000002a8e90	bl	__ZN26MstSecurity_ImplementationC2EPKcS1_
00000000002a8e94	str	x20, [x19, #0x8]
00000000002a8e98	mov	x0, x19
00000000002a8e9c	ldp	x29, x30, [sp, #0x20]
00000000002a8ea0	ldp	x20, x19, [sp, #0x10]
00000000002a8ea4	ldp	x22, x21, [sp], #0x30
00000000002a8ea8	ret
00000000002a8eac	mov	x19, x0
00000000002a8eb0	mov	x0, x20
00000000002a8eb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a8eb8	mov	x0, x19
00000000002a8ebc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MstSecurity::MstSecurity(MstSecurity const&)`

- **符号原名**：`__ZN11MstSecurityC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000002a8ec4	stp	x22, x21, [sp, #-0x30]!
00000000002a8ec8	stp	x20, x19, [sp, #0x10]
00000000002a8ecc	stp	x29, x30, [sp, #0x20]
00000000002a8ed0	add	x29, sp, #0x20
00000000002a8ed4	mov	x21, x1
00000000002a8ed8	mov	x19, x0
00000000002a8edc	adrp	x8, 1819 ; 0x9c3000
00000000002a8ee0	add	x8, x8, #0x858
00000000002a8ee4	str	x8, [x0]
00000000002a8ee8	mov	w0, #0x58
00000000002a8eec	bl	0x889298 ; symbol stub for: __Znwm
00000000002a8ef0	mov	x20, x0
00000000002a8ef4	ldr	x1, [x21, #0x8]
00000000002a8ef8	bl	__ZN26MstSecurity_ImplementationC2ERKS_
00000000002a8efc	str	x20, [x19, #0x8]
00000000002a8f00	mov	x0, x19
00000000002a8f04	ldp	x29, x30, [sp, #0x20]
00000000002a8f08	ldp	x20, x19, [sp, #0x10]
00000000002a8f0c	ldp	x22, x21, [sp], #0x30
00000000002a8f10	ret
00000000002a8f14	mov	x19, x0
00000000002a8f18	mov	x0, x20
00000000002a8f1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a8f20	mov	x0, x19
00000000002a8f24	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MstSecurity::operator=(MstSecurity const&)`

- **符号原名**：`__ZN11MstSecurityaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000002a8ff4	stp	x22, x21, [sp, #-0x30]!
00000000002a8ff8	stp	x20, x19, [sp, #0x10]
00000000002a8ffc	stp	x29, x30, [sp, #0x20]
00000000002a9000	add	x29, sp, #0x20
00000000002a9004	mov	x19, x0
00000000002a9008	ldr	x20, [x1, #0x8]
00000000002a900c	ldr	x21, [x0, #0x8]
00000000002a9010	add	x0, x21, #0x8
00000000002a9014	add	x1, x20, #0x8
00000000002a9018	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002a901c	add	x0, x21, #0x20
00000000002a9020	add	x1, x20, #0x20
00000000002a9024	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002a9028	ldur	q0, [x20, #0x48]
00000000002a902c	ldur	q1, [x20, #0x38]
00000000002a9030	stur	q1, [x21, #0x38]
00000000002a9034	stur	q0, [x21, #0x48]
00000000002a9038	mov	x0, x19
00000000002a903c	ldp	x29, x30, [sp, #0x20]
00000000002a9040	ldp	x20, x19, [sp, #0x10]
00000000002a9044	ldp	x22, x21, [sp], #0x30
00000000002a9048	ret
```

### `MstSecurity::IsPresent() const`

- **符号原名**：`__ZNK11MstSecurity9IsPresentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000002a9178	ldr	x8, [x0, #0x8]
00000000002a917c	adrp	x9, 1851 ; 0x9e4000
00000000002a9180	ldrb	w10, [x9, #0x9e8]
00000000002a9184	adrp	x9, 1851 ; 0x9e4000
00000000002a9188	add	x9, x9, #0x9e8
00000000002a918c	cbz	w10, 0x2a9194
00000000002a9190	stp	xzr, xzr, [x9]
00000000002a9194	ldp	x10, x11, [x8, #0x38]
00000000002a9198	ldp	x12, x13, [x9]
00000000002a919c	eor	x10, x10, x12
00000000002a91a0	eor	x11, x11, x13
00000000002a91a4	ldp	x12, x8, [x8, #0x48]
00000000002a91a8	ldp	x13, x9, [x9, #0x10]
00000000002a91ac	eor	x12, x12, x13
00000000002a91b0	eor	x8, x8, x9
00000000002a91b4	orr	x9, x10, x11
00000000002a91b8	orr	x8, x12, x8
00000000002a91bc	orr	x8, x9, x8
00000000002a91c0	cmp	x8, #0x0
00000000002a91c4	cset	w0, ne
00000000002a91c8	ret
```

### `MstSecurity::~MstSecurity()`

- **符号原名**：`__ZN11MstSecurityD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000002a8f2c	stp	x20, x19, [sp, #-0x20]!
00000000002a8f30	stp	x29, x30, [sp, #0x10]
00000000002a8f34	add	x29, sp, #0x10
00000000002a8f38	mov	x19, x0
00000000002a8f3c	adrp	x8, 1819 ; 0x9c3000
00000000002a8f40	add	x8, x8, #0x858
00000000002a8f44	str	x8, [x0]
00000000002a8f48	ldr	x0, [x0, #0x8]
00000000002a8f4c	cbz	x0, 0x2a8f5c
00000000002a8f50	ldr	x8, [x0]
00000000002a8f54	ldr	x8, [x8, #0x8]
00000000002a8f58	blr	x8
00000000002a8f5c	str	xzr, [x19, #0x8]
00000000002a8f60	mov	x0, x19
00000000002a8f64	ldp	x29, x30, [sp, #0x10]
00000000002a8f68	ldp	x20, x19, [sp], #0x20
00000000002a8f6c	ret
```

### `MstSecurity::~MstSecurity()`

- **符号原名**：`__ZN11MstSecurityD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000002a8f70	stp	x20, x19, [sp, #-0x20]!
00000000002a8f74	stp	x29, x30, [sp, #0x10]
00000000002a8f78	add	x29, sp, #0x10
00000000002a8f7c	mov	x19, x0
00000000002a8f80	adrp	x8, 1819 ; 0x9c3000
00000000002a8f84	add	x8, x8, #0x858
00000000002a8f88	str	x8, [x0]
00000000002a8f8c	ldr	x0, [x0, #0x8]
00000000002a8f90	cbz	x0, 0x2a8fa0
00000000002a8f94	ldr	x8, [x0]
00000000002a8f98	ldr	x8, [x8, #0x8]
00000000002a8f9c	blr	x8
00000000002a8fa0	str	xzr, [x19, #0x8]
00000000002a8fa4	mov	x0, x19
00000000002a8fa8	ldp	x29, x30, [sp, #0x10]
00000000002a8fac	ldp	x20, x19, [sp], #0x20
00000000002a8fb0	ret
```

### `MstSecurity::~MstSecurity()`

- **符号原名**：`__ZN11MstSecurityD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002a8fb4	stp	x20, x19, [sp, #-0x20]!
00000000002a8fb8	stp	x29, x30, [sp, #0x10]
00000000002a8fbc	add	x29, sp, #0x10
00000000002a8fc0	mov	x19, x0
00000000002a8fc4	adrp	x8, 1819 ; 0x9c3000
00000000002a8fc8	add	x8, x8, #0x858
00000000002a8fcc	str	x8, [x0]
00000000002a8fd0	ldr	x0, [x0, #0x8]
00000000002a8fd4	cbz	x0, 0x2a8fe4
00000000002a8fd8	ldr	x8, [x0]
00000000002a8fdc	ldr	x8, [x8, #0x8]
00000000002a8fe0	blr	x8
00000000002a8fe4	mov	x0, x19
00000000002a8fe8	ldp	x29, x30, [sp, #0x10]
00000000002a8fec	ldp	x20, x19, [sp], #0x20
00000000002a8ff0	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MstSecurity::operator==(MstSecurity const&) const`

- **符号原名**：`__ZNK11MstSecurityeqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002a904c	ldr	x8, [x0, #0x8]
00000000002a9050	ldr	x9, [x1, #0x8]
00000000002a9054	ldp	x10, x11, [x8, #0x38]
00000000002a9058	ldp	x12, x13, [x9, #0x38]
00000000002a905c	eor	x10, x10, x12
00000000002a9060	eor	x11, x11, x13
00000000002a9064	ldp	x12, x8, [x8, #0x48]
00000000002a9068	ldp	x13, x9, [x9, #0x48]
00000000002a906c	eor	x12, x12, x13
00000000002a9070	eor	x8, x8, x9
00000000002a9074	orr	x9, x10, x11
00000000002a9078	orr	x8, x12, x8
00000000002a907c	orr	x8, x9, x8
00000000002a9080	cmp	x8, #0x0
00000000002a9084	cset	w0, eq
00000000002a9088	ret
```

### `MstSecurity::GetUsername() const`

- **符号原名**：`__ZNK11MstSecurity11GetUsernameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002a9268	ldr	x9, [x0, #0x8]
00000000002a926c	ldrsb	w10, [x9, #0x1f]
00000000002a9270	tbnz	w10, #0x1f, 0x2a9288
00000000002a9274	ldr	q0, [x9, #0x8]!
00000000002a9278	ldr	x9, [x9, #0x10]
00000000002a927c	str	x9, [x8, #0x10]
00000000002a9280	str	q0, [x8]
00000000002a9284	ret
00000000002a9288	ldp	x1, x2, [x9, #0x8]
00000000002a928c	mov	x0, x8
00000000002a9290	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MstSecurity::GetPassword() const`

- **符号原名**：`__ZNK11MstSecurity11GetPasswordEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002a9294	ldr	x9, [x0, #0x8]
00000000002a9298	ldrsb	w10, [x9, #0x37]
00000000002a929c	tbnz	w10, #0x1f, 0x2a92b4
00000000002a92a0	ldr	q0, [x9, #0x20]!
00000000002a92a4	ldr	x9, [x9, #0x10]
00000000002a92a8	str	x9, [x8, #0x10]
00000000002a92ac	str	q0, [x8]
00000000002a92b0	ret
00000000002a92b4	ldp	x1, x2, [x9, #0x20]
00000000002a92b8	mov	x0, x8
00000000002a92bc	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MstSecurity::Clear()`

- **符号原名**：`__ZN11MstSecurity5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002a9164	ldr	x8, [x0, #0x8]
00000000002a9168	movi.2d	v0, #0000000000000000
00000000002a916c	stur	q0, [x8, #0x48]
00000000002a9170	stur	q0, [x8, #0x38]
00000000002a9174	ret
```


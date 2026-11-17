# 类反汇编规范：`csFeatureThrottle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：37

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csFeatureThrottle::csFeatureThrottle(csFeatureThrottle const&)` | 121 | Complex |
| `csFeatureThrottle::~csFeatureThrottle()` | 36 | Complex |
| `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, csThrottledFeature const*, int)` | 49 | Complex |
| `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, csThrottledFeature const*, int)` | 1 | Trivial/Inline |
| `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csThrottledFeature const*, int)` | 55 | Complex |
| `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csThrottledFeature const*, int)` | 1 | Trivial/Inline |
| `csFeatureThrottle::Initialize(csThrottledFeature const*)` | 1 | Trivial/Inline |
| `csFeatureThrottle::UsageUnlimited() const` | 2 | Trivial/Inline |
| `csFeatureThrottle::Increment()` | 1 | Trivial/Inline |
| `csFeatureThrottle::IsAvailable()` | 3 | Trivial/Inline |
| `csFeatureThrottle::UsageCounts()` | 2 | Trivial/Inline |
| `csFeatureThrottle::ReadRegistryCounts()` | 1 | Trivial/Inline |
| `csFeatureThrottle::GetUsageCounts(short, short)` | 1 | Trivial/Inline |
| `csFeatureThrottle::GetRegistryValue(int)` | 1 | Trivial/Inline |
| `csFeatureThrottle::SetRegistryValue(int, int)` | 1 | Trivial/Inline |
| `csFeatureThrottle::UpdateRegistry(int)` | 1 | Trivial/Inline |
| `csFeatureThrottle::SanityCheck()` | 1 | Trivial/Inline |
| `csFeatureThrottle::GetCurrentLocalTime()` | 9 | Medium |
| `csFeatureThrottle::GetCurrentTimeYesterday()` | 9 | Medium |
| `csFeatureThrottle::GetMaxCountFromRegistry(int&)` | 1 | Trivial/Inline |
| `csFeatureThrottle::ResetUsageLimit(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `csFeatureThrottle::GetKeyLong()` | 2 | Trivial/Inline |
| `csFeatureThrottle::GetKeyText(unsigned char*)` | 1 | Trivial/Inline |
| `csFeatureThrottle::EncryptData(unsigned long, long)` | 3 | Trivial/Inline |
| `csFeatureThrottle::DecryptData(ThrottleLimitEntry const&, long)` | 2 | Trivial/Inline |
| `csFeatureThrottle::EncryptDataAsString(unsigned long, long)` | 3 | Trivial/Inline |
| `csFeatureThrottle::DecryptDataAsString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, long)` | 2 | Trivial/Inline |
| `csFeatureThrottle::ThrottleLimitEntryToString(ThrottleLimitEntry const&)` | 4 | Trivial/Inline |
| `csFeatureThrottle::StringToThrottleLimitEntry(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 3 | Trivial/Inline |
| `csFeatureThrottle::~csFeatureThrottle()` | 1 | Trivial/Inline |
| `csFeatureThrottle::~csFeatureThrottle()` | 5 | Medium |
| `csFeatureThrottle::GetDailyMaximum() const` | 2 | Trivial/Inline |
| `csFeatureThrottle::GetFeatureName() const` | 11 | Medium |
| `csFeatureThrottle::GetFeatureVersion() const` | 11 | Medium |
| `csFeatureThrottle::~csFeatureThrottle()` | 35 | Complex |
| `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, csThrottledFeature const*, int) (.cold.1)` | 17 | Medium |
| `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csThrottledFeature const*, int) (.cold.1)` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csFeatureThrottle::csFeatureThrottle(csFeatureThrottle const&)`

- **符号原名**：`__ZN17csFeatureThrottleC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
0000000000139b2c	stp	x26, x25, [sp, #-0x50]!
0000000000139b30	stp	x24, x23, [sp, #0x10]
0000000000139b34	stp	x22, x21, [sp, #0x20]
0000000000139b38	stp	x20, x19, [sp, #0x30]
0000000000139b3c	stp	x29, x30, [sp, #0x40]
0000000000139b40	add	x29, sp, #0x40
0000000000139b44	mov	x23, x1
0000000000139b48	mov	x19, x0
0000000000139b4c	adrp	x8, 1345 ; 0x67a000
0000000000139b50	ldr	x8, [x8, #0xa48] ; literal pool symbol address: __ZTV17csFeatureThrottle
0000000000139b54	add	x8, x8, #0x10
0000000000139b58	str	x8, [x0]
0000000000139b5c	ldur	q0, [x1, #0x8]
0000000000139b60	ldr	x8, [x1, #0x18]
0000000000139b64	str	x8, [x0, #0x18]
0000000000139b68	stur	q0, [x0, #0x8]
0000000000139b6c	add	x20, x0, #0x20
0000000000139b70	ldrsb	w8, [x1, #0x37]
0000000000139b74	tbnz	w8, #0x1f, 0x139b90
0000000000139b78	add	x8, x23, #0x20
0000000000139b7c	ldr	q0, [x8]
0000000000139b80	ldr	x8, [x8, #0x10]
0000000000139b84	str	x8, [x20, #0x10]
0000000000139b88	str	q0, [x20]
0000000000139b8c	b	0x139b9c
0000000000139b90	ldp	x1, x2, [x23, #0x20]
0000000000139b94	mov	x0, x20
0000000000139b98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000139b9c	add	x21, x19, #0x38
0000000000139ba0	ldrsb	w8, [x23, #0x4f]
0000000000139ba4	tbnz	w8, #0x1f, 0x139bc0
0000000000139ba8	add	x8, x23, #0x38
0000000000139bac	ldr	q0, [x8]
0000000000139bb0	ldr	x8, [x8, #0x10]
0000000000139bb4	str	x8, [x21, #0x10]
0000000000139bb8	str	q0, [x21]
0000000000139bbc	b	0x139bcc
0000000000139bc0	ldp	x1, x2, [x23, #0x38]
0000000000139bc4	mov	x0, x21
0000000000139bc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000139bcc	add	x22, x19, #0x50
0000000000139bd0	ldrsb	w8, [x23, #0x67]
0000000000139bd4	tbnz	w8, #0x1f, 0x139bf0
0000000000139bd8	add	x8, x23, #0x50
0000000000139bdc	ldr	q0, [x8]
0000000000139be0	ldr	x8, [x8, #0x10]
0000000000139be4	str	x8, [x22, #0x10]
0000000000139be8	str	q0, [x22]
0000000000139bec	b	0x139bfc
0000000000139bf0	ldp	x1, x2, [x23, #0x50]
0000000000139bf4	mov	x0, x22
0000000000139bf8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000139bfc	add	x24, x19, #0x68
0000000000139c00	ldrsb	w8, [x23, #0x7f]
0000000000139c04	tbnz	w8, #0x1f, 0x139c20
0000000000139c08	add	x8, x23, #0x68
0000000000139c0c	ldr	q0, [x8]
0000000000139c10	ldr	x8, [x8, #0x10]
0000000000139c14	str	x8, [x24, #0x10]
0000000000139c18	str	q0, [x24]
0000000000139c1c	b	0x139c2c
0000000000139c20	ldp	x1, x2, [x23, #0x68]
0000000000139c24	mov	x0, x24
0000000000139c28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000139c2c	add	x25, x19, #0x80
0000000000139c30	ldrsb	w8, [x23, #0x97]
0000000000139c34	tbnz	w8, #0x1f, 0x139c50
0000000000139c38	add	x8, x23, #0x80
0000000000139c3c	ldr	q0, [x8]
0000000000139c40	ldr	x8, [x8, #0x10]
0000000000139c44	str	x8, [x25, #0x10]
0000000000139c48	str	q0, [x25]
0000000000139c4c	b	0x139c5c
0000000000139c50	ldp	x1, x2, [x23, #0x80]
0000000000139c54	mov	x0, x25
0000000000139c58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000139c5c	mov	x0, x19
0000000000139c60	str	xzr, [x0, #0x98]!
0000000000139c64	stp	xzr, xzr, [x0, #0x8]
0000000000139c68	ldp	x1, x2, [x23, #0x98]
0000000000139c6c	sub	x8, x2, x1
0000000000139c70	asr	x3, x8, #2
0000000000139c74	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000139c78	mov	x0, x19
0000000000139c7c	ldp	x29, x30, [sp, #0x40]
0000000000139c80	ldp	x20, x19, [sp, #0x30]
0000000000139c84	ldp	x22, x21, [sp, #0x20]
0000000000139c88	ldp	x24, x23, [sp, #0x10]
0000000000139c8c	ldp	x26, x25, [sp], #0x50
0000000000139c90	ret
0000000000139c94	mov	x23, x0
0000000000139c98	b	0x139cc8
0000000000139c9c	mov	x23, x0
0000000000139ca0	b	0x139cd8
0000000000139ca4	mov	x23, x0
0000000000139ca8	b	0x139ce8
0000000000139cac	mov	x23, x0
0000000000139cb0	b	0x139cf8
0000000000139cb4	mov	x23, x0
0000000000139cb8	ldrsb	w8, [x19, #0x97]
0000000000139cbc	tbz	w8, #0x1f, 0x139cc8
0000000000139cc0	ldr	x0, [x25]
0000000000139cc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139cc8	ldrsb	w8, [x19, #0x7f]
0000000000139ccc	tbz	w8, #0x1f, 0x139cd8
0000000000139cd0	ldr	x0, [x24]
0000000000139cd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139cd8	ldrsb	w8, [x19, #0x67]
0000000000139cdc	tbz	w8, #0x1f, 0x139ce8
0000000000139ce0	ldr	x0, [x22]
0000000000139ce4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139ce8	ldrsb	w8, [x19, #0x4f]
0000000000139cec	tbz	w8, #0x1f, 0x139cf8
0000000000139cf0	ldr	x0, [x21]
0000000000139cf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139cf8	ldrsb	w8, [x19, #0x37]
0000000000139cfc	tbz	w8, #0x1f, 0x139d08
0000000000139d00	ldr	x0, [x20]
0000000000139d04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139d08	mov	x0, x23
0000000000139d0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csThrottledFeature const*, int)`

- **符号原名**：`__ZN17csFeatureThrottleC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PK18csThrottledFeaturei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
0000000000637ae8	stp	x22, x21, [sp, #-0x30]!
0000000000637aec	stp	x20, x19, [sp, #0x10]
0000000000637af0	stp	x29, x30, [sp, #0x20]
0000000000637af4	add	x29, sp, #0x20
0000000000637af8	mov	x21, x2
0000000000637afc	mov	x19, x0
0000000000637b00	adrp	x8, 919 ; 0x9ce000
0000000000637b04	add	x8, x8, #0x8b8
0000000000637b08	str	x8, [x0]
0000000000637b0c	str	w4, [x0, #0x8]
0000000000637b10	add	x20, x0, #0x20
0000000000637b14	ldrsb	w8, [x1, #0x17]
0000000000637b18	tbnz	w8, #0x1f, 0x637b30
0000000000637b1c	ldr	q0, [x1]
0000000000637b20	ldr	x8, [x1, #0x10]
0000000000637b24	str	x8, [x20, #0x10]
0000000000637b28	str	q0, [x20]
0000000000637b2c	b	0x637b40
0000000000637b30	ldp	x8, x2, [x1]
0000000000637b34	mov	x0, x20
0000000000637b38	mov	x1, x8
0000000000637b3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000637b40	movi.2d	v0, #0000000000000000
0000000000637b44	mov	x22, x19
0000000000637b48	str	q0, [x22, #0x38]!
0000000000637b4c	add	x0, x22, #0x30
0000000000637b50	stp	q0, q0, [x22, #0x10]
0000000000637b54	ldrsb	w8, [x21, #0x17]
0000000000637b58	tbnz	w8, #0x1f, 0x637b70
0000000000637b5c	ldr	q0, [x21]
0000000000637b60	ldr	x8, [x21, #0x10]
0000000000637b64	str	x8, [x0, #0x10]
0000000000637b68	str	q0, [x0]
0000000000637b6c	b	0x637b78
0000000000637b70	ldp	x1, x2, [x21]
0000000000637b74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000637b78	movi.2d	v0, #0000000000000000
0000000000637b7c	stp	q0, q0, [x19, #0x90]
0000000000637b80	str	q0, [x19, #0x80]
0000000000637b84	mov	x0, x19
0000000000637b88	ldp	x29, x30, [sp, #0x20]
0000000000637b8c	ldp	x20, x19, [sp, #0x10]
0000000000637b90	ldp	x22, x21, [sp], #0x30
0000000000637b94	ret
0000000000637b98	mov	x21, x0
0000000000637b9c	ldrsb	w8, [x19, #0x67]
0000000000637ba0	tbz	w8, #0x1f, 0x637bac
0000000000637ba4	ldr	x0, [x19, #0x50]
0000000000637ba8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000637bac	mov	x0, x19
0000000000637bb0	mov	x1, x22
0000000000637bb4	mov	x2, x20
0000000000637bb8	bl	__ZN17csFeatureThrottleC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PK18csThrottledFeaturei.cold.1
0000000000637bbc	mov	x0, x21
0000000000637bc0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, csThrottledFeature const*, int)`

- **符号原名**：`__ZN17csFeatureThrottleC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEmPK18csThrottledFeaturei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
0000000000637a20	stp	x22, x21, [sp, #-0x30]!
0000000000637a24	stp	x20, x19, [sp, #0x10]
0000000000637a28	stp	x29, x30, [sp, #0x20]
0000000000637a2c	add	x29, sp, #0x20
0000000000637a30	mov	x21, x2
0000000000637a34	mov	x19, x0
0000000000637a38	adrp	x8, 919 ; 0x9ce000
0000000000637a3c	add	x8, x8, #0x8b8
0000000000637a40	str	x8, [x0]
0000000000637a44	str	w4, [x0, #0x8]
0000000000637a48	add	x20, x0, #0x20
0000000000637a4c	ldrsb	w8, [x1, #0x17]
0000000000637a50	tbnz	w8, #0x1f, 0x637a68
0000000000637a54	ldr	q0, [x1]
0000000000637a58	ldr	x8, [x1, #0x10]
0000000000637a5c	str	x8, [x20, #0x10]
0000000000637a60	str	q0, [x20]
0000000000637a64	b	0x637a78
0000000000637a68	ldp	x8, x2, [x1]
0000000000637a6c	mov	x0, x20
0000000000637a70	mov	x1, x8
0000000000637a74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000637a78	movi.2d	v0, #0000000000000000
0000000000637a7c	mov	x22, x19
0000000000637a80	str	q0, [x22, #0x38]!
0000000000637a84	add	x8, x22, #0x30
0000000000637a88	stp	q0, q0, [x22, #0x10]
0000000000637a8c	mov	x0, x21
0000000000637a90	mov	x1, #0x0
0000000000637a94	bl	__ZN2cs8NumToStrEjPKc
0000000000637a98	movi.2d	v0, #0000000000000000
0000000000637a9c	stp	q0, q0, [x19, #0x90]
0000000000637aa0	str	q0, [x19, #0x80]
0000000000637aa4	mov	x0, x19
0000000000637aa8	ldp	x29, x30, [sp, #0x20]
0000000000637aac	ldp	x20, x19, [sp, #0x10]
0000000000637ab0	ldp	x22, x21, [sp], #0x30
0000000000637ab4	ret
0000000000637ab8	mov	x21, x0
0000000000637abc	ldrsb	w8, [x19, #0x67]
0000000000637ac0	tbz	w8, #0x1f, 0x637acc
0000000000637ac4	ldr	x0, [x19, #0x50]
0000000000637ac8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000637acc	mov	x0, x19
0000000000637ad0	mov	x1, x22
0000000000637ad4	mov	x2, x20
0000000000637ad8	bl	__ZN17csFeatureThrottleC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEmPK18csThrottledFeaturei.cold.1
0000000000637adc	mov	x0, x21
0000000000637ae0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csFeatureThrottle::~csFeatureThrottle()`

- **符号原名**：`__ZN17csFeatureThrottleD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000139f5c	stp	x20, x19, [sp, #-0x20]!
0000000000139f60	stp	x29, x30, [sp, #0x10]
0000000000139f64	add	x29, sp, #0x10
0000000000139f68	mov	x19, x0
0000000000139f6c	adrp	x8, 1345 ; 0x67a000
0000000000139f70	ldr	x8, [x8, #0xa48] ; literal pool symbol address: __ZTV17csFeatureThrottle
0000000000139f74	add	x8, x8, #0x10
0000000000139f78	str	x8, [x0]
0000000000139f7c	ldr	x0, [x0, #0x98]
0000000000139f80	cbz	x0, 0x139f8c
0000000000139f84	str	x0, [x19, #0xa0]
0000000000139f88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139f8c	ldrsb	w8, [x19, #0x97]
0000000000139f90	tbz	w8, #0x1f, 0x139f9c
0000000000139f94	ldr	x0, [x19, #0x80]
0000000000139f98	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139f9c	ldrsb	w8, [x19, #0x7f]
0000000000139fa0	tbz	w8, #0x1f, 0x139fac
0000000000139fa4	ldr	x0, [x19, #0x68]
0000000000139fa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139fac	ldrsb	w8, [x19, #0x67]
0000000000139fb0	tbz	w8, #0x1f, 0x139fbc
0000000000139fb4	ldr	x0, [x19, #0x50]
0000000000139fb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139fbc	ldrsb	w8, [x19, #0x4f]
0000000000139fc0	tbz	w8, #0x1f, 0x139fcc
0000000000139fc4	ldr	x0, [x19, #0x38]
0000000000139fc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139fcc	ldrsb	w8, [x19, #0x37]
0000000000139fd0	tbz	w8, #0x1f, 0x139fdc
0000000000139fd4	ldr	x0, [x19, #0x20]
0000000000139fd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139fdc	mov	x0, x19
0000000000139fe0	ldp	x29, x30, [sp, #0x10]
0000000000139fe4	ldp	x20, x19, [sp], #0x20
0000000000139fe8	ret
```

### `csFeatureThrottle::~csFeatureThrottle()`

- **符号原名**：`__ZN17csFeatureThrottleD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000637d20	stp	x20, x19, [sp, #-0x20]!
0000000000637d24	stp	x29, x30, [sp, #0x10]
0000000000637d28	add	x29, sp, #0x10
0000000000637d2c	mov	x19, x0
0000000000637d30	adrp	x8, 919 ; 0x9ce000
0000000000637d34	add	x8, x8, #0x8b8
0000000000637d38	str	x8, [x0]
0000000000637d3c	ldr	x0, [x0, #0x98]
0000000000637d40	cbz	x0, 0x637d4c
0000000000637d44	str	x0, [x19, #0xa0]
0000000000637d48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000637d4c	ldrsb	w8, [x19, #0x97]
0000000000637d50	tbz	w8, #0x1f, 0x637d5c
0000000000637d54	ldr	x0, [x19, #0x80]
0000000000637d58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000637d5c	ldrsb	w8, [x19, #0x7f]
0000000000637d60	tbz	w8, #0x1f, 0x637d6c
0000000000637d64	ldr	x0, [x19, #0x68]
0000000000637d68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000637d6c	ldrsb	w8, [x19, #0x67]
0000000000637d70	tbz	w8, #0x1f, 0x637d7c
0000000000637d74	ldr	x0, [x19, #0x50]
0000000000637d78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000637d7c	ldrsb	w8, [x19, #0x4f]
0000000000637d80	tbz	w8, #0x1f, 0x637d8c
0000000000637d84	ldr	x0, [x19, #0x38]
0000000000637d88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000637d8c	ldrsb	w8, [x19, #0x37]
0000000000637d90	tbz	w8, #0x1f, 0x637d9c
0000000000637d94	ldr	x0, [x19, #0x20]
0000000000637d98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000637d9c	mov	x0, x19
0000000000637da0	ldp	x29, x30, [sp, #0x10]
0000000000637da4	ldp	x20, x19, [sp], #0x20
0000000000637da8	ret
```

### `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, csThrottledFeature const*, int) (.cold.1)`

- **符号原名**：`__ZN17csFeatureThrottleC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEmPK18csThrottledFeaturei.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000008885c8	stp	x20, x19, [sp, #-0x20]!
00000000008885cc	stp	x29, x30, [sp, #0x10]
00000000008885d0	add	x29, sp, #0x10
00000000008885d4	mov	x19, x2
00000000008885d8	mov	x20, x0
00000000008885dc	ldrsb	w8, [x0, #0x4f]
00000000008885e0	tbz	w8, #0x1f, 0x8885ec
00000000008885e4	ldr	x0, [x1]
00000000008885e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000008885ec	ldrsb	w8, [x20, #0x37]
00000000008885f0	tbnz	w8, #0x1f, 0x888600
00000000008885f4	ldp	x29, x30, [sp, #0x10]
00000000008885f8	ldp	x20, x19, [sp], #0x20
00000000008885fc	ret
0000000000888600	ldr	x0, [x19]
0000000000888604	ldp	x29, x30, [sp, #0x10]
0000000000888608	b	_OUTLINED_FUNCTION_0
```

### `csFeatureThrottle::csFeatureThrottle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csThrottledFeature const*, int) (.cold.1)`

- **符号原名**：`__ZN17csFeatureThrottleC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PK18csThrottledFeaturei.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000088860c	stp	x20, x19, [sp, #-0x20]!
0000000000888610	stp	x29, x30, [sp, #0x10]
0000000000888614	add	x29, sp, #0x10
0000000000888618	mov	x19, x2
000000000088861c	mov	x20, x0
0000000000888620	ldrsb	w8, [x0, #0x4f]
0000000000888624	tbz	w8, #0x1f, 0x888630
0000000000888628	ldr	x0, [x1]
000000000088862c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000888630	ldrsb	w8, [x20, #0x37]
0000000000888634	tbnz	w8, #0x1f, 0x888644
0000000000888638	ldp	x29, x30, [sp, #0x10]
000000000088863c	ldp	x20, x19, [sp], #0x20
0000000000888640	ret
0000000000888644	ldr	x0, [x19]
0000000000888648	ldp	x29, x30, [sp, #0x10]
000000000088864c	b	_OUTLINED_FUNCTION_0
```

### `csFeatureThrottle::GetFeatureName() const`

- **符号原名**：`__ZNK17csFeatureThrottle14GetFeatureNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
0000000000637cc8	ldrsb	w9, [x0, #0x67]
0000000000637ccc	tbnz	w9, #0x1f, 0x637ce8
0000000000637cd0	add	x9, x0, #0x50
0000000000637cd4	ldr	q0, [x9]
0000000000637cd8	str	q0, [x8]
0000000000637cdc	ldr	x9, [x9, #0x10]
0000000000637ce0	str	x9, [x8, #0x10]
0000000000637ce4	ret
0000000000637ce8	ldp	x1, x2, [x0, #0x50]
0000000000637cec	mov	x0, x8
0000000000637cf0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `csFeatureThrottle::GetFeatureVersion() const`

- **符号原名**：`__ZNK17csFeatureThrottle17GetFeatureVersionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
0000000000637cf4	ldrsb	w9, [x0, #0x97]
0000000000637cf8	tbnz	w9, #0x1f, 0x637d14
0000000000637cfc	add	x9, x0, #0x80
0000000000637d00	ldr	q0, [x9]
0000000000637d04	str	q0, [x8]
0000000000637d08	ldr	x9, [x9, #0x10]
0000000000637d0c	str	x9, [x8, #0x10]
0000000000637d10	ret
0000000000637d14	ldp	x1, x2, [x0, #0x80]
0000000000637d18	mov	x0, x8
0000000000637d1c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `csFeatureThrottle::GetCurrentLocalTime()`

- **符号原名**：`__ZN17csFeatureThrottle19GetCurrentLocalTimeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000637c04	sub	sp, sp, #0x20
0000000000637c08	stp	x29, x30, [sp, #0x10]
0000000000637c0c	add	x29, sp, #0x10
0000000000637c10	add	x0, sp, #0x8
0000000000637c14	bl	0x889c4c ; symbol stub for: _time
0000000000637c18	ldr	x0, [sp, #0x8]
0000000000637c1c	ldp	x29, x30, [sp, #0x10]
0000000000637c20	add	sp, sp, #0x20
0000000000637c24	ret
```

### `csFeatureThrottle::GetCurrentTimeYesterday()`

- **符号原名**：`__ZN17csFeatureThrottle23GetCurrentTimeYesterdayEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000637c28	sub	sp, sp, #0x20
0000000000637c2c	stp	x29, x30, [sp, #0x10]
0000000000637c30	add	x29, sp, #0x10
0000000000637c34	add	x0, sp, #0x8
0000000000637c38	bl	0x889c4c ; symbol stub for: _time
0000000000637c3c	ldr	x0, [sp, #0x8]
0000000000637c40	ldp	x29, x30, [sp, #0x10]
0000000000637c44	add	sp, sp, #0x20
0000000000637c48	ret
```

### `csFeatureThrottle::~csFeatureThrottle()`

- **符号原名**：`__ZN17csFeatureThrottleD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000637cac	stp	x29, x30, [sp, #-0x10]!
0000000000637cb0	mov	x29, sp
0000000000637cb4	bl	__ZN17csFeatureThrottleD2Ev
0000000000637cb8	ldp	x29, x30, [sp], #0x10
0000000000637cbc	b	0x889280 ; symbol stub for: __ZdlPv
```


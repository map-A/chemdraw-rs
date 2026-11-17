# 类反汇编规范：`RegistrationData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RegistrationData::RegistrationData()` | 1 | Trivial/Inline |
| `RegistrationData::~RegistrationData()` | 1 | Trivial/Inline |
| `RegistrationData::SSetRegistrationData(RegistrationData const&)` | 4 | Trivial/Inline |
| `RegistrationData::operator=(RegistrationData const&)` | 93 | Complex |
| `RegistrationData::SGetRegistrationData()` | 4 | Trivial/Inline |
| `RegistrationData::RegistrationData(RegistrationData const&)` | 1 | Trivial/Inline |
| `RegistrationData::RegistrationData()` | 27 | Medium |
| `RegistrationData::RegistrationData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int)` | 79 | Complex |
| `RegistrationData::RegistrationData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int)` | 1 | Trivial/Inline |
| `RegistrationData::RegistrationData(RegistrationData const&)` | 77 | Complex |
| `RegistrationData::GetUserName() const` | 10 | Medium |
| `RegistrationData::GetCompanyName() const` | 11 | Medium |
| `RegistrationData::GetSerialNumber() const` | 11 | Medium |
| `RegistrationData::GetRegistrationCode() const` | 11 | Medium |
| `RegistrationData::GetCheckSum() const` | 2 | Trivial/Inline |
| `RegistrationData::~RegistrationData()` | 24 | Medium |
| `RegistrationData::IsRegistrationValid() const` | 2 | Trivial/Inline |
| `RegistrationData::RegistrationData() (.cold.1)` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RegistrationData::operator=(RegistrationData const&)`

- **符号原名**：`__ZN16RegistrationDataaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
00000000001498b0	sub	sp, sp, #0x50
00000000001498b4	stp	x22, x21, [sp, #0x20]
00000000001498b8	stp	x20, x19, [sp, #0x30]
00000000001498bc	stp	x29, x30, [sp, #0x40]
00000000001498c0	add	x29, sp, #0x40
00000000001498c4	mov	x20, x1
00000000001498c8	mov	x19, x0
00000000001498cc	ldrsb	w8, [x1, #0x17]
00000000001498d0	tbnz	w8, #0x1f, 0x1498e8
00000000001498d4	ldr	q0, [x20]
00000000001498d8	str	q0, [sp]
00000000001498dc	ldr	x8, [x20, #0x10]
00000000001498e0	str	x8, [sp, #0x10]
00000000001498e4	b	0x1498f4
00000000001498e8	ldp	x1, x2, [x20]
00000000001498ec	mov	x0, sp
00000000001498f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001498f4	ldrsb	w8, [x19, #0x17]
00000000001498f8	tbz	w8, #0x1f, 0x149904
00000000001498fc	ldr	x0, [x19]
0000000000149900	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149904	ldr	q0, [sp]
0000000000149908	str	q0, [x19]
000000000014990c	ldr	x8, [sp, #0x10]
0000000000149910	str	x8, [x19, #0x10]
0000000000149914	ldrsb	w8, [x20, #0x2f]
0000000000149918	tbnz	w8, #0x1f, 0x149934
000000000014991c	add	x8, x20, #0x18
0000000000149920	ldr	q0, [x8]
0000000000149924	str	q0, [sp]
0000000000149928	ldr	x8, [x8, #0x10]
000000000014992c	str	x8, [sp, #0x10]
0000000000149930	b	0x149940
0000000000149934	ldp	x1, x2, [x20, #0x18]
0000000000149938	mov	x0, sp
000000000014993c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149940	add	x21, x19, #0x18
0000000000149944	ldrsb	w8, [x19, #0x2f]
0000000000149948	tbz	w8, #0x1f, 0x149954
000000000014994c	ldr	x0, [x21]
0000000000149950	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149954	ldr	q0, [sp]
0000000000149958	str	q0, [x21]
000000000014995c	ldr	x8, [sp, #0x10]
0000000000149960	str	x8, [x21, #0x10]
0000000000149964	ldrsb	w8, [x20, #0x47]
0000000000149968	tbnz	w8, #0x1f, 0x149984
000000000014996c	add	x8, x20, #0x30
0000000000149970	ldr	q0, [x8]
0000000000149974	str	q0, [sp]
0000000000149978	ldr	x8, [x8, #0x10]
000000000014997c	str	x8, [sp, #0x10]
0000000000149980	b	0x149990
0000000000149984	ldp	x1, x2, [x20, #0x30]
0000000000149988	mov	x0, sp
000000000014998c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149990	add	x21, x19, #0x30
0000000000149994	ldrsb	w8, [x19, #0x47]
0000000000149998	tbz	w8, #0x1f, 0x1499a4
000000000014999c	ldr	x0, [x21]
00000000001499a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001499a4	ldr	q0, [sp]
00000000001499a8	str	q0, [x21]
00000000001499ac	ldr	x8, [sp, #0x10]
00000000001499b0	str	x8, [x21, #0x10]
00000000001499b4	ldrsb	w8, [x20, #0x5f]
00000000001499b8	tbnz	w8, #0x1f, 0x1499d4
00000000001499bc	add	x8, x20, #0x48
00000000001499c0	ldr	q0, [x8]
00000000001499c4	str	q0, [sp]
00000000001499c8	ldr	x8, [x8, #0x10]
00000000001499cc	str	x8, [sp, #0x10]
00000000001499d0	b	0x1499e0
00000000001499d4	ldp	x1, x2, [x20, #0x48]
00000000001499d8	mov	x0, sp
00000000001499dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001499e0	add	x21, x19, #0x48
00000000001499e4	ldrsb	w8, [x19, #0x5f]
00000000001499e8	tbz	w8, #0x1f, 0x1499f4
00000000001499ec	ldr	x0, [x21]
00000000001499f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001499f4	ldr	q0, [sp]
00000000001499f8	str	q0, [x21]
00000000001499fc	ldr	x8, [sp, #0x10]
0000000000149a00	str	x8, [x21, #0x10]
0000000000149a04	ldr	w8, [x20, #0x60]
0000000000149a08	str	w8, [x19, #0x60]
0000000000149a0c	mov	x0, x19
0000000000149a10	ldp	x29, x30, [sp, #0x40]
0000000000149a14	ldp	x20, x19, [sp, #0x30]
0000000000149a18	ldp	x22, x21, [sp, #0x20]
0000000000149a1c	add	sp, sp, #0x50
0000000000149a20	ret
```

### `RegistrationData::RegistrationData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int)`

- **符号原名**：`__ZN16RegistrationDataC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_S8_j`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
0000000000149aa4	stp	x24, x23, [sp, #-0x40]!
0000000000149aa8	stp	x22, x21, [sp, #0x10]
0000000000149aac	stp	x20, x19, [sp, #0x20]
0000000000149ab0	stp	x29, x30, [sp, #0x30]
0000000000149ab4	add	x29, sp, #0x30
0000000000149ab8	mov	x20, x5
0000000000149abc	mov	x22, x4
0000000000149ac0	mov	x23, x3
0000000000149ac4	mov	x24, x2
0000000000149ac8	mov	x19, x0
0000000000149acc	ldrsb	w8, [x1, #0x17]
0000000000149ad0	tbnz	w8, #0x1f, 0x149ae8
0000000000149ad4	ldr	q0, [x1]
0000000000149ad8	ldr	x8, [x1, #0x10]
0000000000149adc	str	x8, [x19, #0x10]
0000000000149ae0	str	q0, [x19]
0000000000149ae4	b	0x149af8
0000000000149ae8	ldp	x8, x2, [x1]
0000000000149aec	mov	x0, x19
0000000000149af0	mov	x1, x8
0000000000149af4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149af8	add	x21, x19, #0x18
0000000000149afc	ldrsb	w8, [x24, #0x17]
0000000000149b00	tbnz	w8, #0x1f, 0x149b18
0000000000149b04	ldr	q0, [x24]
0000000000149b08	ldr	x8, [x24, #0x10]
0000000000149b0c	str	x8, [x21, #0x10]
0000000000149b10	str	q0, [x21]
0000000000149b14	b	0x149b24
0000000000149b18	ldp	x1, x2, [x24]
0000000000149b1c	mov	x0, x21
0000000000149b20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149b24	add	x24, x19, #0x30
0000000000149b28	ldrsb	w8, [x23, #0x17]
0000000000149b2c	tbnz	w8, #0x1f, 0x149b44
0000000000149b30	ldr	q0, [x23]
0000000000149b34	ldr	x8, [x23, #0x10]
0000000000149b38	str	x8, [x24, #0x10]
0000000000149b3c	str	q0, [x24]
0000000000149b40	b	0x149b50
0000000000149b44	ldp	x1, x2, [x23]
0000000000149b48	mov	x0, x24
0000000000149b4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149b50	add	x0, x19, #0x48
0000000000149b54	ldrsb	w8, [x22, #0x17]
0000000000149b58	tbnz	w8, #0x1f, 0x149b70
0000000000149b5c	ldr	q0, [x22]
0000000000149b60	ldr	x8, [x22, #0x10]
0000000000149b64	str	x8, [x0, #0x10]
0000000000149b68	str	q0, [x0]
0000000000149b6c	b	0x149b78
0000000000149b70	ldp	x1, x2, [x22]
0000000000149b74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149b78	str	w20, [x19, #0x60]
0000000000149b7c	mov	x0, x19
0000000000149b80	ldp	x29, x30, [sp, #0x30]
0000000000149b84	ldp	x20, x19, [sp, #0x20]
0000000000149b88	ldp	x22, x21, [sp, #0x10]
0000000000149b8c	ldp	x24, x23, [sp], #0x40
0000000000149b90	ret
0000000000149b94	mov	x20, x0
0000000000149b98	ldrsb	w8, [x19, #0x47]
0000000000149b9c	tbz	w8, #0x1f, 0x149bb0
0000000000149ba0	ldr	x0, [x24]
0000000000149ba4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149ba8	b	0x149bb0
0000000000149bac	mov	x20, x0
0000000000149bb0	ldrsb	w8, [x19, #0x2f]
0000000000149bb4	tbz	w8, #0x1f, 0x149bc8
0000000000149bb8	ldr	x0, [x21]
0000000000149bbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149bc0	b	0x149bc8
0000000000149bc4	mov	x20, x0
0000000000149bc8	ldrsb	w8, [x19, #0x17]
0000000000149bcc	tbz	w8, #0x1f, 0x149bd8
0000000000149bd0	ldr	x0, [x19]
0000000000149bd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149bd8	mov	x0, x20
0000000000149bdc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RegistrationData::RegistrationData(RegistrationData const&)`

- **符号原名**：`__ZN16RegistrationDataC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
0000000000149be4	stp	x22, x21, [sp, #-0x30]!
0000000000149be8	stp	x20, x19, [sp, #0x10]
0000000000149bec	stp	x29, x30, [sp, #0x20]
0000000000149bf0	add	x29, sp, #0x20
0000000000149bf4	mov	x20, x1
0000000000149bf8	mov	x19, x0
0000000000149bfc	ldrsb	w8, [x1, #0x17]
0000000000149c00	tbnz	w8, #0x1f, 0x149c18
0000000000149c04	ldr	q0, [x20]
0000000000149c08	ldr	x8, [x20, #0x10]
0000000000149c0c	str	x8, [x19, #0x10]
0000000000149c10	str	q0, [x19]
0000000000149c14	b	0x149c24
0000000000149c18	ldp	x1, x2, [x20]
0000000000149c1c	mov	x0, x19
0000000000149c20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149c24	add	x21, x19, #0x18
0000000000149c28	ldrsb	w8, [x20, #0x2f]
0000000000149c2c	tbnz	w8, #0x1f, 0x149c48
0000000000149c30	add	x8, x20, #0x18
0000000000149c34	ldr	q0, [x8]
0000000000149c38	ldr	x8, [x8, #0x10]
0000000000149c3c	str	x8, [x21, #0x10]
0000000000149c40	str	q0, [x21]
0000000000149c44	b	0x149c54
0000000000149c48	ldp	x1, x2, [x20, #0x18]
0000000000149c4c	mov	x0, x21
0000000000149c50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149c54	add	x22, x19, #0x30
0000000000149c58	ldrsb	w8, [x20, #0x47]
0000000000149c5c	tbnz	w8, #0x1f, 0x149c78
0000000000149c60	add	x8, x20, #0x30
0000000000149c64	ldr	q0, [x8]
0000000000149c68	ldr	x8, [x8, #0x10]
0000000000149c6c	str	x8, [x22, #0x10]
0000000000149c70	str	q0, [x22]
0000000000149c74	b	0x149c84
0000000000149c78	ldp	x1, x2, [x20, #0x30]
0000000000149c7c	mov	x0, x22
0000000000149c80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149c84	add	x0, x19, #0x48
0000000000149c88	ldrsb	w8, [x20, #0x5f]
0000000000149c8c	tbnz	w8, #0x1f, 0x149ca8
0000000000149c90	add	x8, x20, #0x48
0000000000149c94	ldr	q0, [x8]
0000000000149c98	ldr	x8, [x8, #0x10]
0000000000149c9c	str	x8, [x0, #0x10]
0000000000149ca0	str	q0, [x0]
0000000000149ca4	b	0x149cb0
0000000000149ca8	ldp	x1, x2, [x20, #0x48]
0000000000149cac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000149cb0	ldr	w8, [x20, #0x60]
0000000000149cb4	str	w8, [x19, #0x60]
0000000000149cb8	mov	x0, x19
0000000000149cbc	ldp	x29, x30, [sp, #0x20]
0000000000149cc0	ldp	x20, x19, [sp, #0x10]
0000000000149cc4	ldp	x22, x21, [sp], #0x30
0000000000149cc8	ret
0000000000149ccc	mov	x20, x0
0000000000149cd0	ldrsb	w8, [x19, #0x47]
0000000000149cd4	tbz	w8, #0x1f, 0x149ce8
0000000000149cd8	ldr	x0, [x22]
0000000000149cdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149ce0	b	0x149ce8
0000000000149ce4	mov	x20, x0
0000000000149ce8	ldrsb	w8, [x19, #0x2f]
0000000000149cec	tbz	w8, #0x1f, 0x149d00
0000000000149cf0	ldr	x0, [x21]
0000000000149cf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149cf8	b	0x149d00
0000000000149cfc	mov	x20, x0
0000000000149d00	ldrsb	w8, [x19, #0x17]
0000000000149d04	tbz	w8, #0x1f, 0x149d10
0000000000149d08	ldr	x0, [x19]
0000000000149d0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149d10	mov	x0, x20
0000000000149d14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RegistrationData::RegistrationData()`

- **符号原名**：`__ZN16RegistrationDataC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000149a38	stp	x20, x19, [sp, #-0x20]!
0000000000149a3c	stp	x29, x30, [sp, #0x10]
0000000000149a40	add	x29, sp, #0x10
0000000000149a44	mov	x19, x0
0000000000149a48	movi.2d	v0, #0000000000000000
0000000000149a4c	str	q0, [x0, #0x20]
0000000000149a50	add	x0, x0, #0x30
0000000000149a54	stp	q0, q0, [x19]
0000000000149a58	adrp	x1, 1227 ; 0x614000
0000000000149a5c	add	x1, x1, #0xcff ; literal pool for: ""
0000000000149a60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000149a64	stp	xzr, xzr, [x19, #0x48]
0000000000149a68	str	wzr, [x19, #0x60]
0000000000149a6c	str	xzr, [x19, #0x58]
0000000000149a70	mov	x0, x19
0000000000149a74	ldp	x29, x30, [sp, #0x10]
0000000000149a78	ldp	x20, x19, [sp], #0x20
0000000000149a7c	ret
0000000000149a80	mov	x20, x0
0000000000149a84	ldrsb	w8, [x19, #0x2f]
0000000000149a88	tbz	w8, #0x1f, 0x149a94
0000000000149a8c	ldr	x0, [x19, #0x18]
0000000000149a90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149a94	mov	x0, x19
0000000000149a98	bl	__ZN16RegistrationDataC2Ev.cold.1
0000000000149a9c	mov	x0, x20
0000000000149aa0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RegistrationData::~RegistrationData()`

- **符号原名**：`__ZN16RegistrationDataD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000149dcc	stp	x20, x19, [sp, #-0x20]!
0000000000149dd0	stp	x29, x30, [sp, #0x10]
0000000000149dd4	add	x29, sp, #0x10
0000000000149dd8	mov	x19, x0
0000000000149ddc	ldrsb	w8, [x0, #0x5f]
0000000000149de0	tbz	w8, #0x1f, 0x149dec
0000000000149de4	ldr	x0, [x19, #0x48]
0000000000149de8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149dec	ldrsb	w8, [x19, #0x47]
0000000000149df0	tbz	w8, #0x1f, 0x149dfc
0000000000149df4	ldr	x0, [x19, #0x30]
0000000000149df8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149dfc	ldrsb	w8, [x19, #0x2f]
0000000000149e00	tbz	w8, #0x1f, 0x149e0c
0000000000149e04	ldr	x0, [x19, #0x18]
0000000000149e08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149e0c	ldrsb	w8, [x19, #0x17]
0000000000149e10	tbz	w8, #0x1f, 0x149e1c
0000000000149e14	ldr	x0, [x19]
0000000000149e18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000149e1c	mov	x0, x19
0000000000149e20	ldp	x29, x30, [sp, #0x10]
0000000000149e24	ldp	x20, x19, [sp], #0x20
0000000000149e28	ret
```

### `RegistrationData::GetCompanyName() const`

- **符号原名**：`__ZNK16RegistrationData14GetCompanyNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000149d40	ldrsb	w9, [x0, #0x2f]
0000000000149d44	tbnz	w9, #0x1f, 0x149d60
0000000000149d48	add	x9, x0, #0x18
0000000000149d4c	ldr	q0, [x9]
0000000000149d50	str	q0, [x8]
0000000000149d54	ldr	x9, [x9, #0x10]
0000000000149d58	str	x9, [x8, #0x10]
0000000000149d5c	ret
0000000000149d60	ldp	x1, x2, [x0, #0x18]
0000000000149d64	mov	x0, x8
0000000000149d68	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `RegistrationData::GetSerialNumber() const`

- **符号原名**：`__ZNK16RegistrationData15GetSerialNumberEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000149d6c	ldrsb	w9, [x0, #0x47]
0000000000149d70	tbnz	w9, #0x1f, 0x149d8c
0000000000149d74	add	x9, x0, #0x30
0000000000149d78	ldr	q0, [x9]
0000000000149d7c	str	q0, [x8]
0000000000149d80	ldr	x9, [x9, #0x10]
0000000000149d84	str	x9, [x8, #0x10]
0000000000149d88	ret
0000000000149d8c	ldp	x1, x2, [x0, #0x30]
0000000000149d90	mov	x0, x8
0000000000149d94	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `RegistrationData::GetRegistrationCode() const`

- **符号原名**：`__ZNK16RegistrationData19GetRegistrationCodeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000149d98	ldrsb	w9, [x0, #0x5f]
0000000000149d9c	tbnz	w9, #0x1f, 0x149db8
0000000000149da0	add	x9, x0, #0x48
0000000000149da4	ldr	q0, [x9]
0000000000149da8	str	q0, [x8]
0000000000149dac	ldr	x9, [x9, #0x10]
0000000000149db0	str	x9, [x8, #0x10]
0000000000149db4	ret
0000000000149db8	ldp	x1, x2, [x0, #0x48]
0000000000149dbc	mov	x0, x8
0000000000149dc0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `RegistrationData::GetUserName() const`

- **符号原名**：`__ZNK16RegistrationData11GetUserNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000149d18	ldrsb	w9, [x0, #0x17]
0000000000149d1c	tbnz	w9, #0x1f, 0x149d34
0000000000149d20	ldr	q0, [x0]
0000000000149d24	str	q0, [x8]
0000000000149d28	ldr	x9, [x0, #0x10]
0000000000149d2c	str	x9, [x8, #0x10]
0000000000149d30	ret
0000000000149d34	ldp	x1, x2, [x0]
0000000000149d38	mov	x0, x8
0000000000149d3c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `RegistrationData::RegistrationData() (.cold.1)`

- **符号原名**：`__ZN16RegistrationDataC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000572194	ldrsb	w8, [x0, #0x17]
0000000000572198	tbnz	w8, #0x1f, 0x5721a0
000000000057219c	ret
00000000005721a0	ldr	x0, [x0]
00000000005721a4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


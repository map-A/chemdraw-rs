# 类反汇编规范：`PhysicalPropertiesMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PhysicalPropertiesMac::IsChemPropAvailable() const` | 250 | Complex |
| `PhysicalPropertiesMac::IsCLogPAvailable() const` | 622 | Complex |
| `PhysicalPropertiesMac::CalculateCLogPFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 36 | Complex |
| `PhysicalPropertiesMac::CalculateCMRFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 112 | Complex |
| `PhysicalPropertiesMac::WriteReport(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, CdSelection const&) const` | 58 | Complex |
| `PhysicalPropertiesMac::CalculateChemPropProperties(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 326 | Complex |
| `PhysicalPropertiesMac::~PhysicalPropertiesMac()` | 18 | Medium |
| `PhysicalPropertiesMac::~PhysicalPropertiesMac()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PhysicalPropertiesMac::IsCLogPAvailable() const`

- **符号原名**：`__ZNK21PhysicalPropertiesMac16IsCLogPAvailableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：622 行

```asm
00000000004d79bc	sub	sp, sp, #0x170
00000000004d79c0	stp	x22, x21, [sp, #0x140]
00000000004d79c4	stp	x20, x19, [sp, #0x150]
00000000004d79c8	stp	x29, x30, [sp, #0x160]
00000000004d79cc	add	x29, sp, #0x160
00000000004d79d0	mov	x19, x0
00000000004d79d4	ldrb	w8, [x0, #0x3b]
00000000004d79d8	cbnz	w8, 0x4d8290
00000000004d79dc	mov	w8, #0x1
00000000004d79e0	strb	w8, [x19, #0x3b]
00000000004d79e4	adrp	x0, 577 ; 0x718000
00000000004d79e8	add	x0, x0, #0x5e8
00000000004d79ec	bl	0x576220 ; symbol stub for: _setjmp
00000000004d79f0	cbnz	w0, 0x4d8290
00000000004d79f4	add	x0, sp, #0x80
00000000004d79f8	bl	__ZN6CwFileC1Ev
00000000004d79fc	adrp	x1, 355 ; 0x63a000
00000000004d7a00	add	x1, x1, #0x87f ; literal pool for: "ClogP Data"
00000000004d7a04	add	x0, sp, #0x68
00000000004d7a08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7a0c	add	x0, sp, #0x68
00000000004d7a10	add	x1, sp, #0x80
00000000004d7a14	bl	__Z19GetSupportingFolderRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CwFile
00000000004d7a18	mov	x20, x0
00000000004d7a1c	ldrsb	w8, [sp, #0x7f]
00000000004d7a20	tbnz	w8, #0x1f, 0x4d7a2c
00000000004d7a24	cbnz	w20, 0x4d826c
00000000004d7a28	b	0x4d7a38
00000000004d7a2c	ldr	x0, [sp, #0x68]
00000000004d7a30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7a34	cbnz	w20, 0x4d826c
00000000004d7a38	add	x8, sp, #0x68
00000000004d7a3c	add	x0, sp, #0x80
00000000004d7a40	bl	__ZNK13FileInterface15GetFullPathNameEv
00000000004d7a44	ldrb	w8, [sp, #0x7f]
00000000004d7a48	sxtb	w9, w8
00000000004d7a4c	ldr	x10, [sp, #0x70]
00000000004d7a50	cmp	w9, #0x0
00000000004d7a54	csel	x20, x10, x8, lt
00000000004d7a58	add	x1, x20, #0x18
00000000004d7a5c	add	x0, sp, #0x50
00000000004d7a60	add	x2, sp, #0x38
00000000004d7a64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000004d7a68	ldrsb	w8, [sp, #0x67]
00000000004d7a6c	ldr	x9, [sp, #0x50]
00000000004d7a70	cmp	w8, #0x0
00000000004d7a74	csel	x21, x9, x0, lt
00000000004d7a78	cbz	x20, 0x4d7a9c
00000000004d7a7c	mov	x2, x20
00000000004d7a80	mov	x0, x21
00000000004d7a84	ldrsb	w8, [sp, #0x7f]
00000000004d7a88	ldr	x9, [sp, #0x68]
00000000004d7a8c	cmp	w8, #0x0
00000000004d7a90	add	x8, sp, #0x68
00000000004d7a94	csel	x1, x9, x8, lt
00000000004d7a98	bl	0x575e9c ; symbol stub for: _memmove
00000000004d7a9c	mov	w8, #0x0
00000000004d7aa0	add	x9, x21, x20
00000000004d7aa4	adrp	x10, 355 ; 0x63a000
00000000004d7aa8	add	x10, x10, #0x88a ; literal pool for: "/data/clogp/fragcalc.dat"
00000000004d7aac	ldr	q0, [x10]
00000000004d7ab0	ldr	x10, [x10, #0x10]
00000000004d7ab4	str	x10, [x9, #0x10]
00000000004d7ab8	str	q0, [x9]
00000000004d7abc	strb	wzr, [x9, #0x18]
00000000004d7ac0	ldrsb	w8, [sp, #0x67]
00000000004d7ac4	cmp	w8, #0x0
00000000004d7ac8	ldr	x8, [sp, #0x58]
00000000004d7acc	mov	w9, #0xfd
00000000004d7ad0	ccmp	x8, x9, #0x0, lt
00000000004d7ad4	cset	w20, hi
00000000004d7ad8	cmp	w20, #0x1
00000000004d7adc	b.ne	0x4d7b60
00000000004d7ae0	adrp	x1, 317 ; 0x614000
00000000004d7ae4	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7ae8	add	x0, sp, #0x38
00000000004d7aec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7af0	adrp	x1, 317 ; 0x614000
00000000004d7af4	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7af8	add	x0, sp, #0x20
00000000004d7afc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7b00	adrp	x1, 317 ; 0x614000
00000000004d7b04	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7b08	add	x0, sp, #0x8
00000000004d7b0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7b10	mov	w0, #0x2
00000000004d7b14	mov	w1, #0x3ce
00000000004d7b18	add	x2, sp, #0x50
00000000004d7b1c	add	x3, sp, #0x38
00000000004d7b20	add	x4, sp, #0x20
00000000004d7b24	add	x5, sp, #0x8
00000000004d7b28	bl	__Z11StringAlertssRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000004d7b2c	ldrsb	w8, [sp, #0x1f]
00000000004d7b30	tbz	w8, #0x1f, 0x4d7b3c
00000000004d7b34	ldr	x0, [sp, #0x8]
00000000004d7b38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7b3c	ldrsb	w8, [sp, #0x37]
00000000004d7b40	tbz	w8, #0x1f, 0x4d7b4c
00000000004d7b44	ldr	x0, [sp, #0x20]
00000000004d7b48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7b4c	ldrsb	w8, [sp, #0x4f]
00000000004d7b50	tbz	w8, #0x1f, 0x4d821c
00000000004d7b54	ldr	x0, [sp, #0x38]
00000000004d7b58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7b5c	b	0x4d821c
00000000004d7b60	ldrsb	w8, [sp, #0x7f]
00000000004d7b64	ldr	x9, [sp, #0x68]
00000000004d7b68	cmp	w8, #0x0
00000000004d7b6c	add	x8, sp, #0x68
00000000004d7b70	csel	x1, x9, x8, lt
00000000004d7b74	adrp	x0, 355 ; 0x63a000
00000000004d7b78	add	x0, x0, #0x9ce ; literal pool for: "BB_ROOT"
00000000004d7b7c	mov	w2, #0x1
00000000004d7b80	bl	0x576214 ; symbol stub for: _setenv
00000000004d7b84	mov	w8, #0x1068
00000000004d7b88	mov	x0, x8
00000000004d7b8c	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7b90	adrp	x8, 568 ; 0x70f000
00000000004d7b94	str	x0, [x8, #0xda8]
00000000004d7b98	cbz	x0, 0x4d82b0
00000000004d7b9c	mov	w8, #0x1068
00000000004d7ba0	mov	x0, x8
00000000004d7ba4	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7ba8	adrp	x8, 568 ; 0x70f000
00000000004d7bac	str	x0, [x8, #0xdb0]
00000000004d7bb0	cbz	x0, 0x4d82b0
00000000004d7bb4	mov	w8, #0x1068
00000000004d7bb8	mov	x0, x8
00000000004d7bbc	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7bc0	adrp	x8, 568 ; 0x70f000
00000000004d7bc4	str	x0, [x8, #0xdb8]
00000000004d7bc8	cbz	x0, 0x4d82b0
00000000004d7bcc	mov	w8, #0x1068
00000000004d7bd0	mov	x0, x8
00000000004d7bd4	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7bd8	adrp	x8, 568 ; 0x70f000
00000000004d7bdc	str	x0, [x8, #0xdc0]
00000000004d7be0	cbz	x0, 0x4d82b0
00000000004d7be4	mov	w8, #0x1f40
00000000004d7be8	mov	x0, x8
00000000004d7bec	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7bf0	adrp	x8, 568 ; 0x70f000
00000000004d7bf4	str	x0, [x8, #0xdc8]
00000000004d7bf8	cbz	x0, 0x4d82b0
00000000004d7bfc	mov	w8, #0x1f40
00000000004d7c00	mov	x0, x8
00000000004d7c04	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7c08	adrp	x8, 568 ; 0x70f000
00000000004d7c0c	str	x0, [x8, #0xdd0]
00000000004d7c10	cbz	x0, 0x4d82b0
00000000004d7c14	mov	w8, #0x1f40
00000000004d7c18	mov	x0, x8
00000000004d7c1c	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7c20	adrp	x8, 568 ; 0x70f000
00000000004d7c24	str	x0, [x8, #0xdd8]
00000000004d7c28	cbz	x0, 0x4d82b0
00000000004d7c2c	mov	w8, #0x1f40
00000000004d7c30	mov	x0, x8
00000000004d7c34	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7c38	adrp	x8, 568 ; 0x70f000
00000000004d7c3c	str	x0, [x8, #0xde0]
00000000004d7c40	cbz	x0, 0x4d82b0
00000000004d7c44	mov	w8, #0x960
00000000004d7c48	mov	x0, x8
00000000004d7c4c	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7c50	adrp	x8, 568 ; 0x70f000
00000000004d7c54	str	x0, [x8, #0xde8]
00000000004d7c58	cbz	x0, 0x4d82b0
00000000004d7c5c	mov	w8, #0x960
00000000004d7c60	mov	x0, x8
00000000004d7c64	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7c68	adrp	x8, 568 ; 0x70f000
00000000004d7c6c	str	x0, [x8, #0xdf0]
00000000004d7c70	cbz	x0, 0x4d82b0
00000000004d7c74	mov	w8, #0x960
00000000004d7c78	mov	x0, x8
00000000004d7c7c	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7c80	adrp	x8, 568 ; 0x70f000
00000000004d7c84	str	x0, [x8, #0xdf8]
00000000004d7c88	cbz	x0, 0x4d82b0
00000000004d7c8c	mov	w8, #0x960
00000000004d7c90	mov	x0, x8
00000000004d7c94	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7c98	adrp	x8, 568 ; 0x70f000
00000000004d7c9c	str	x0, [x8, #0xe00]
00000000004d7ca0	cbz	x0, 0x4d82b0
00000000004d7ca4	mov	w8, #0x960
00000000004d7ca8	mov	x0, x8
00000000004d7cac	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7cb0	adrp	x8, 568 ; 0x70f000
00000000004d7cb4	str	x0, [x8, #0xe08]
00000000004d7cb8	cbz	x0, 0x4d82b0
00000000004d7cbc	mov	w8, #0x1068
00000000004d7cc0	mov	x0, x8
00000000004d7cc4	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7cc8	adrp	x8, 568 ; 0x70f000
00000000004d7ccc	str	x0, [x8, #0xe10]
00000000004d7cd0	cbz	x0, 0x4d82b0
00000000004d7cd4	mov	w8, #0x1068
00000000004d7cd8	mov	x0, x8
00000000004d7cdc	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7ce0	adrp	x8, 568 ; 0x70f000
00000000004d7ce4	str	x0, [x8, #0xe18]
00000000004d7ce8	cbz	x0, 0x4d82b0
00000000004d7cec	mov	w8, #0x28a0
00000000004d7cf0	mov	x0, x8
00000000004d7cf4	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7cf8	adrp	x8, 568 ; 0x70f000
00000000004d7cfc	str	x0, [x8, #0xe20]
00000000004d7d00	cbz	x0, 0x4d82b0
00000000004d7d04	mov	w8, #0x28a0
00000000004d7d08	mov	x0, x8
00000000004d7d0c	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7d10	adrp	x8, 568 ; 0x70f000
00000000004d7d14	str	x0, [x8, #0xe28]
00000000004d7d18	cbz	x0, 0x4d82b0
00000000004d7d1c	mov	w8, #0x140
00000000004d7d20	mov	x0, x8
00000000004d7d24	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7d28	adrp	x8, 568 ; 0x70f000
00000000004d7d2c	str	x0, [x8, #0xe30]
00000000004d7d30	cbz	x0, 0x4d82b0
00000000004d7d34	mov	w8, #0x1fa4
00000000004d7d38	mov	x0, x8
00000000004d7d3c	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7d40	adrp	x8, 568 ; 0x70f000
00000000004d7d44	str	x0, [x8, #0xe38]
00000000004d7d48	cbz	x0, 0x4d82b0
00000000004d7d4c	mov	w8, #0x834
00000000004d7d50	mov	x0, x8
00000000004d7d54	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7d58	adrp	x8, 568 ; 0x70f000
00000000004d7d5c	str	x0, [x8, #0xe40]
00000000004d7d60	cbz	x0, 0x4d82b0
00000000004d7d64	mov	w8, #0x41a
00000000004d7d68	mov	x0, x8
00000000004d7d6c	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7d70	adrp	x8, 568 ; 0x70f000
00000000004d7d74	str	x0, [x8, #0xe48]
00000000004d7d78	cbz	x0, 0x4d82b0
00000000004d7d7c	mov	w8, #0x41a
00000000004d7d80	mov	x0, x8
00000000004d7d84	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7d88	adrp	x8, 568 ; 0x70f000
00000000004d7d8c	str	x0, [x8, #0xe50]
00000000004d7d90	cbz	x0, 0x4d82b0
00000000004d7d94	mov	w8, #0x7530
00000000004d7d98	mov	x0, x8
00000000004d7d9c	bl	0x575e6c ; symbol stub for: _malloc
00000000004d7da0	adrp	x8, 568 ; 0x70f000
; ... (truncated 372 instructions)
```

### `PhysicalPropertiesMac::CalculateChemPropProperties(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK21PhysicalPropertiesMac27CalculateChemPropPropertiesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：326 行

```asm
00000000004d89a4	sub	sp, sp, #0xe0
00000000004d89a8	stp	x28, x27, [sp, #0x80]
00000000004d89ac	stp	x26, x25, [sp, #0x90]
00000000004d89b0	stp	x24, x23, [sp, #0xa0]
00000000004d89b4	stp	x22, x21, [sp, #0xb0]
00000000004d89b8	stp	x20, x19, [sp, #0xc0]
00000000004d89bc	stp	x29, x30, [sp, #0xd0]
00000000004d89c0	add	x29, sp, #0xd0
00000000004d89c4	mov	x0, x1
00000000004d89c8	mov	x19, x8
00000000004d89cc	str	xzr, [x8, #0x10]
00000000004d89d0	str	xzr, [x8, #0x8]!
00000000004d89d4	str	x8, [x19]
00000000004d89d8	add	x8, sp, #0x68
00000000004d89dc	bl	__ZN12_GLOBAL__N_122GenerateChemPropReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004d89e0	ldrb	w8, [sp, #0x7f]
00000000004d89e4	sxtb	w22, w8
00000000004d89e8	ldr	x9, [sp, #0x70]
00000000004d89ec	cmp	w22, #0x0
00000000004d89f0	csel	x8, x9, x8, lt
00000000004d89f4	cbz	x8, 0x4d8ddc
00000000004d89f8	mov	w0, #0x20
00000000004d89fc	bl	0x5759bc ; symbol stub for: __Znwm
00000000004d8a00	mov	x20, x0
00000000004d8a04	mov	x26, #0x0
00000000004d8a08	adrp	x8, 197 ; 0x59d000
00000000004d8a0c	add	x8, x8, #0x2b8
00000000004d8a10	adrp	x28, 316 ; 0x614000
00000000004d8a14	add	x28, x28, #0xcff ; literal pool for: ""
00000000004d8a18	adrp	x21, 418 ; 0x67a000
00000000004d8a1c	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004d8a20	adrp	x22, 317 ; 0x615000
00000000004d8a24	add	x22, x22, #0x774 ; literal pool for: " "
00000000004d8a28	ldp	q0, q1, [x8]
00000000004d8a2c	add	x27, sp, #0x38
00000000004d8a30	stp	q0, q1, [x0]
00000000004d8a34	adrp	x23, 197 ; 0x59d000
00000000004d8a38	add	x23, x23, #0x2ac
00000000004d8a3c	adrp	x24, 354 ; 0x63a000
00000000004d8a40	add	x24, x24, #0x908 ; literal pool for: "[K]"
00000000004d8a44	add	x25, x20, x26
00000000004d8a48	stp	xzr, xzr, [sp, #0x50]
00000000004d8a4c	str	xzr, [sp, #0x60]
00000000004d8a50	stp	xzr, xzr, [sp, #0x38]
00000000004d8a54	str	xzr, [sp, #0x48]
00000000004d8a58	ldr	w8, [x25]
00000000004d8a5c	mov	x1, x28
00000000004d8a60	add	x0, sp, #0x50
00000000004d8a64	sub	w8, w8, #0x7
00000000004d8a68	cmp	w8, #0x9
00000000004d8a6c	b.hi	0x4d8d1c
00000000004d8a70	adr	x9, #16
00000000004d8a74	ldrb	w10, [x23, x8]
00000000004d8a78	add	x9, x9, x10, lsl #2
00000000004d8a7c	br	x9
00000000004d8a80	add	x0, sp, #0x8
00000000004d8a84	adrp	x1, 354 ; 0x63a000
00000000004d8a88	add	x1, x1, #0x8e9 ; literal pool for: "Normal Boiling Point [p=1atm]:"
00000000004d8a8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d8a90	add	x8, sp, #0x20
00000000004d8a94	add	x0, sp, #0x68
00000000004d8a98	add	x1, sp, #0x8
00000000004d8a9c	mov	w2, #0x1
00000000004d8aa0	bl	__ZN18PhysicalProperties22ExtractValueFromReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d8aa4	b	0x4d8af4
00000000004d8aa8	add	x0, sp, #0x8
00000000004d8aac	adrp	x1, 354 ; 0x63a000
00000000004d8ab0	add	x1, x1, #0x90c ; literal pool for: "Freezing Point [p=1atm]:"
00000000004d8ab4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d8ab8	add	x8, sp, #0x20
00000000004d8abc	add	x0, sp, #0x68
00000000004d8ac0	add	x1, sp, #0x8
00000000004d8ac4	mov	w2, #0x0
00000000004d8ac8	bl	__ZN18PhysicalProperties22ExtractValueFromReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d8acc	b	0x4d8af4
00000000004d8ad0	add	x0, sp, #0x8
00000000004d8ad4	adrp	x1, 354 ; 0x63a000
00000000004d8ad8	add	x1, x1, #0x925 ; literal pool for: "Critical Temperature:"
00000000004d8adc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d8ae0	add	x8, sp, #0x20
00000000004d8ae4	add	x0, sp, #0x68
00000000004d8ae8	add	x1, sp, #0x8
00000000004d8aec	mov	w2, #0x0
00000000004d8af0	bl	__ZN18PhysicalProperties22ExtractValueFromReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d8af4	ldrsb	w8, [sp, #0x67]
00000000004d8af8	tbz	w8, #0x1f, 0x4d8b04
00000000004d8afc	ldr	x0, [sp, #0x50]
00000000004d8b00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8b04	ldr	q0, [sp, #0x20]
00000000004d8b08	str	q0, [sp, #0x50]
00000000004d8b0c	ldr	x8, [sp, #0x30]
00000000004d8b10	str	x8, [sp, #0x60]
00000000004d8b14	strb	wzr, [sp, #0x37]
00000000004d8b18	strb	wzr, [sp, #0x20]
00000000004d8b1c	ldrsb	w8, [sp, #0x1f]
00000000004d8b20	tbz	w8, #0x1f, 0x4d8b2c
00000000004d8b24	ldr	x0, [sp, #0x8]
00000000004d8b28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8b2c	add	x0, sp, #0x38
00000000004d8b30	mov	x1, x24
00000000004d8b34	b	0x4d8d1c
00000000004d8b38	add	x0, sp, #0x8
00000000004d8b3c	adrp	x1, 354 ; 0x63a000
00000000004d8b40	add	x1, x1, #0x93b ; literal pool for: "Critical Pressure:"
00000000004d8b44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d8b48	add	x8, sp, #0x20
00000000004d8b4c	add	x0, sp, #0x68
00000000004d8b50	add	x1, sp, #0x8
00000000004d8b54	mov	w2, #0x0
00000000004d8b58	bl	__ZN18PhysicalProperties22ExtractValueFromReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d8b5c	ldrsb	w8, [sp, #0x67]
00000000004d8b60	tbz	w8, #0x1f, 0x4d8b6c
00000000004d8b64	ldr	x0, [sp, #0x50]
00000000004d8b68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8b6c	ldr	q0, [sp, #0x20]
00000000004d8b70	str	q0, [sp, #0x50]
00000000004d8b74	ldr	x8, [sp, #0x30]
00000000004d8b78	str	x8, [sp, #0x60]
00000000004d8b7c	strb	wzr, [sp, #0x37]
00000000004d8b80	strb	wzr, [sp, #0x20]
00000000004d8b84	ldrsb	w8, [sp, #0x1f]
00000000004d8b88	tbz	w8, #0x1f, 0x4d8b94
00000000004d8b8c	ldr	x0, [sp, #0x8]
00000000004d8b90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8b94	ldrb	w8, [sp, #0x67]
00000000004d8b98	sxtb	w9, w8
00000000004d8b9c	ldr	x10, [sp, #0x58]
00000000004d8ba0	cmp	w9, #0x0
00000000004d8ba4	csel	x8, x10, x8, lt
00000000004d8ba8	cbz	x8, 0x4d8d20
00000000004d8bac	add	x0, sp, #0x50
00000000004d8bb0	adrp	x1, 354 ; 0x63a000
00000000004d8bb4	add	x1, x1, #0x94e ; literal pool for: " [Bar]"
00000000004d8bb8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004d8bbc	b	0x4d8d20
00000000004d8bc0	add	x0, sp, #0x8
00000000004d8bc4	adrp	x1, 354 ; 0x63a000
00000000004d8bc8	add	x1, x1, #0x955 ; literal pool for: "Critical Volume:"
00000000004d8bcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d8bd0	add	x8, sp, #0x20
00000000004d8bd4	add	x0, sp, #0x68
00000000004d8bd8	add	x1, sp, #0x8
00000000004d8bdc	mov	w2, #0x0
00000000004d8be0	bl	__ZN18PhysicalProperties22ExtractValueFromReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d8be4	ldrsb	w8, [sp, #0x67]
00000000004d8be8	tbz	w8, #0x1f, 0x4d8bf4
00000000004d8bec	ldr	x0, [sp, #0x50]
00000000004d8bf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8bf4	ldr	q0, [sp, #0x20]
00000000004d8bf8	str	q0, [sp, #0x50]
00000000004d8bfc	ldr	x8, [sp, #0x30]
00000000004d8c00	str	x8, [sp, #0x60]
00000000004d8c04	strb	wzr, [sp, #0x37]
00000000004d8c08	strb	wzr, [sp, #0x20]
00000000004d8c0c	ldrsb	w8, [sp, #0x1f]
00000000004d8c10	tbz	w8, #0x1f, 0x4d8c1c
00000000004d8c14	ldr	x0, [sp, #0x8]
00000000004d8c18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8c1c	add	x0, sp, #0x38
00000000004d8c20	adrp	x1, 354 ; 0x63a000
00000000004d8c24	add	x1, x1, #0x966 ; literal pool for: "[cm3/mol]"
00000000004d8c28	b	0x4d8d1c
00000000004d8c2c	add	x0, sp, #0x8
00000000004d8c30	adrp	x1, 354 ; 0x63a000
00000000004d8c34	add	x1, x1, #0x970 ; literal pool for: "Gibbs Energy [T=298.15K, p=1atm]:"
00000000004d8c38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d8c3c	add	x8, sp, #0x20
00000000004d8c40	add	x0, sp, #0x68
00000000004d8c44	add	x1, sp, #0x8
00000000004d8c48	mov	w2, #0x0
00000000004d8c4c	bl	__ZN18PhysicalProperties22ExtractValueFromReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d8c50	b	0x4d8cd8
00000000004d8c54	add	x0, sp, #0x8
00000000004d8c58	adrp	x1, 354 ; 0x63a000
00000000004d8c5c	add	x1, x1, #0x99b ; literal pool for: "method: H ="
00000000004d8c60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d8c64	add	x8, sp, #0x20
00000000004d8c68	add	x0, sp, #0x68
00000000004d8c6c	add	x1, sp, #0x8
00000000004d8c70	mov	w2, #0x0
00000000004d8c74	bl	__ZN18PhysicalProperties22ExtractValueFromReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d8c78	ldrsb	w8, [sp, #0x67]
00000000004d8c7c	tbz	w8, #0x1f, 0x4d8c88
00000000004d8c80	ldr	x0, [sp, #0x50]
00000000004d8c84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8c88	ldr	q0, [sp, #0x20]
00000000004d8c8c	str	q0, [sp, #0x50]
00000000004d8c90	ldr	x8, [sp, #0x30]
00000000004d8c94	str	x8, [sp, #0x60]
00000000004d8c98	strb	wzr, [sp, #0x37]
00000000004d8c9c	strb	wzr, [sp, #0x20]
00000000004d8ca0	ldrsb	w8, [sp, #0x1f]
00000000004d8ca4	tbz	w8, #0x1f, 0x4d8d20
00000000004d8ca8	ldr	x0, [sp, #0x8]
00000000004d8cac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8cb0	b	0x4d8d20
00000000004d8cb4	add	x0, sp, #0x8
00000000004d8cb8	adrp	x1, 354 ; 0x63a000
00000000004d8cbc	add	x1, x1, #0x9a7 ; literal pool for: "Heat of Formation [T=298.15K, p=1atm]:"
00000000004d8cc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d8cc4	add	x8, sp, #0x20
00000000004d8cc8	add	x0, sp, #0x68
00000000004d8ccc	add	x1, sp, #0x8
00000000004d8cd0	mov	w2, #0x0
00000000004d8cd4	bl	__ZN18PhysicalProperties22ExtractValueFromReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d8cd8	ldrsb	w8, [sp, #0x67]
00000000004d8cdc	tbz	w8, #0x1f, 0x4d8ce8
00000000004d8ce0	ldr	x0, [sp, #0x50]
00000000004d8ce4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8ce8	ldr	q0, [sp, #0x20]
00000000004d8cec	str	q0, [sp, #0x50]
00000000004d8cf0	ldr	x8, [sp, #0x30]
00000000004d8cf4	str	x8, [sp, #0x60]
00000000004d8cf8	strb	wzr, [sp, #0x37]
00000000004d8cfc	strb	wzr, [sp, #0x20]
00000000004d8d00	ldrsb	w8, [sp, #0x1f]
00000000004d8d04	tbz	w8, #0x1f, 0x4d8d10
00000000004d8d08	ldr	x0, [sp, #0x8]
00000000004d8d0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8d10	add	x0, sp, #0x38
00000000004d8d14	adrp	x1, 354 ; 0x63a000
00000000004d8d18	add	x1, x1, #0x992 ; literal pool for: "[kJ/mol]"
00000000004d8d1c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004d8d20	ldrb	w8, [sp, #0x67]
00000000004d8d24	sxtb	w9, w8
00000000004d8d28	ldr	x10, [sp, #0x58]
00000000004d8d2c	cmp	w9, #0x0
00000000004d8d30	csel	x8, x10, x8, lt
00000000004d8d34	cbz	x8, 0x4d8da4
00000000004d8d38	ldrb	w8, [sp, #0x4f]
00000000004d8d3c	sxtb	w9, w8
00000000004d8d40	ldr	x10, [sp, #0x40]
00000000004d8d44	cmp	w9, #0x0
00000000004d8d48	csel	x8, x10, x8, lt
00000000004d8d4c	cbz	x8, 0x4d8d7c
00000000004d8d50	add	x0, sp, #0x50
00000000004d8d54	mov	x1, x22
00000000004d8d58	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004d8d5c	ldrb	w8, [sp, #0x4f]
00000000004d8d60	sxtb	w9, w8
00000000004d8d64	ldp	x10, x11, [sp, #0x38]
00000000004d8d68	cmp	w9, #0x0
00000000004d8d6c	csel	x1, x10, x27, lt
00000000004d8d70	csel	x2, x11, x8, lt
00000000004d8d74	add	x0, sp, #0x50
00000000004d8d78	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004d8d7c	str	x25, [sp, #0x20]
00000000004d8d80	add	x3, sp, #0x20
00000000004d8d84	add	x4, sp, #0x8
00000000004d8d88	mov	x0, x19
; ... (truncated 76 instructions)
```

### `PhysicalPropertiesMac::IsChemPropAvailable() const`

- **符号原名**：`__ZNK21PhysicalPropertiesMac19IsChemPropAvailableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：250 行

```asm
00000000004d75d4	sub	sp, sp, #0x170
00000000004d75d8	stp	x28, x27, [sp, #0x130]
00000000004d75dc	stp	x22, x21, [sp, #0x140]
00000000004d75e0	stp	x20, x19, [sp, #0x150]
00000000004d75e4	stp	x29, x30, [sp, #0x160]
00000000004d75e8	add	x29, sp, #0x160
00000000004d75ec	mov	x19, x0
00000000004d75f0	mov	w0, #0x35
00000000004d75f4	bl	__Z18IsFeatureAvailable7Feature
00000000004d75f8	cbz	w0, 0x4d7618
00000000004d75fc	ldrb	w8, [x19, #0x38]
00000000004d7600	cbnz	w8, 0x4d760c
00000000004d7604	ldrb	w9, [x19, #0x39]
00000000004d7608	cbz	w9, 0x4d7638
00000000004d760c	cmp	w8, #0x0
00000000004d7610	cset	w20, ne
00000000004d7614	b	0x4d761c
00000000004d7618	mov	w20, #0x0
00000000004d761c	mov	x0, x20
00000000004d7620	ldp	x29, x30, [sp, #0x160]
00000000004d7624	ldp	x20, x19, [sp, #0x150]
00000000004d7628	ldp	x22, x21, [sp, #0x140]
00000000004d762c	ldp	x28, x27, [sp, #0x130]
00000000004d7630	add	sp, sp, #0x170
00000000004d7634	ret
00000000004d7638	add	x0, sp, #0x78
00000000004d763c	bl	__ZN6CwFileC1Ev
00000000004d7640	adrp	x1, 317 ; 0x614000
00000000004d7644	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7648	add	x0, sp, #0x48
00000000004d764c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7650	adrp	x1, 317 ; 0x614000
00000000004d7654	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7658	add	x0, sp, #0x30
00000000004d765c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7660	adrp	x1, 317 ; 0x614000
00000000004d7664	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7668	add	x0, sp, #0x18
00000000004d766c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7670	adrp	x1, 317 ; 0x614000
00000000004d7674	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7678	mov	x0, sp
00000000004d767c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7680	add	x8, sp, #0x60
00000000004d7684	add	x1, sp, #0x48
00000000004d7688	add	x2, sp, #0x30
00000000004d768c	add	x3, sp, #0x18
00000000004d7690	mov	x4, sp
00000000004d7694	mov	w0, #0x5e6
00000000004d7698	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000004d769c	add	x0, sp, #0x60
00000000004d76a0	add	x1, sp, #0x78
00000000004d76a4	bl	__Z19GetSupportingFolderRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CwFile
00000000004d76a8	mov	x20, x0
00000000004d76ac	ldrsb	w8, [sp, #0x77]
00000000004d76b0	tbz	w8, #0x1f, 0x4d76bc
00000000004d76b4	ldr	x0, [sp, #0x60]
00000000004d76b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d76bc	ldrsb	w8, [sp, #0x17]
00000000004d76c0	tbz	w8, #0x1f, 0x4d76cc
00000000004d76c4	ldr	x0, [sp]
00000000004d76c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d76cc	ldrsb	w8, [sp, #0x2f]
00000000004d76d0	tbz	w8, #0x1f, 0x4d76dc
00000000004d76d4	ldr	x0, [sp, #0x18]
00000000004d76d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d76dc	ldrsb	w8, [sp, #0x47]
00000000004d76e0	tbz	w8, #0x1f, 0x4d76ec
00000000004d76e4	ldr	x0, [sp, #0x30]
00000000004d76e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d76ec	ldrsb	w8, [sp, #0x5f]
00000000004d76f0	tbz	w8, #0x1f, 0x4d76fc
00000000004d76f4	ldr	x0, [sp, #0x48]
00000000004d76f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d76fc	cbz	w20, 0x4d77f0
00000000004d7700	adrp	x1, 317 ; 0x614000
00000000004d7704	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7708	add	x0, sp, #0x48
00000000004d770c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7710	adrp	x1, 317 ; 0x614000
00000000004d7714	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7718	add	x0, sp, #0x30
00000000004d771c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7720	adrp	x1, 317 ; 0x614000
00000000004d7724	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7728	add	x0, sp, #0x18
00000000004d772c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7730	adrp	x1, 317 ; 0x614000
00000000004d7734	add	x1, x1, #0xcff ; literal pool for: ""
00000000004d7738	mov	x0, sp
00000000004d773c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d7740	add	x8, sp, #0x60
00000000004d7744	add	x1, sp, #0x48
00000000004d7748	add	x2, sp, #0x30
00000000004d774c	add	x3, sp, #0x18
00000000004d7750	mov	x4, sp
00000000004d7754	mov	w0, #0x5e6
00000000004d7758	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000004d775c	adrp	x2, 355 ; 0x63a000
00000000004d7760	add	x2, x2, #0x85b ; literal pool for: "Unable to find ChemProp directory: "
00000000004d7764	add	x0, sp, #0x60
00000000004d7768	mov	x1, #0x0
00000000004d776c	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000004d7770	ldr	x21, [x0]
00000000004d7774	ldrsb	w22, [x0, #0x17]
00000000004d7778	stp	xzr, xzr, [x0, #0x8]
00000000004d777c	str	xzr, [x0]
00000000004d7780	ldrsb	w8, [sp, #0x77]
00000000004d7784	tbz	w8, #0x1f, 0x4d7790
00000000004d7788	ldr	x0, [sp, #0x60]
00000000004d778c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7790	ldrsb	w8, [sp, #0x17]
00000000004d7794	tbz	w8, #0x1f, 0x4d77a0
00000000004d7798	ldr	x0, [sp]
00000000004d779c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d77a0	ldrsb	w8, [sp, #0x2f]
00000000004d77a4	tbz	w8, #0x1f, 0x4d77b0
00000000004d77a8	ldr	x0, [sp, #0x18]
00000000004d77ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d77b0	ldrsb	w8, [sp, #0x47]
00000000004d77b4	tbz	w8, #0x1f, 0x4d77c0
00000000004d77b8	ldr	x0, [sp, #0x30]
00000000004d77bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d77c0	ldrsb	w8, [sp, #0x5f]
00000000004d77c4	tbz	w8, #0x1f, 0x4d77d0
00000000004d77c8	ldr	x0, [sp, #0x48]
00000000004d77cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d77d0	mov	w8, #0x1
00000000004d77d4	strb	w8, [x19, #0x39]
00000000004d77d8	ldrb	w8, [x19, #0x38]
00000000004d77dc	cmp	w8, #0x0
00000000004d77e0	cset	w20, ne
00000000004d77e4	tbz	w22, #0x1f, 0x4d78b4
00000000004d77e8	mov	x0, x21
00000000004d77ec	b	0x4d78b0
00000000004d77f0	add	x0, sp, #0x78
00000000004d77f4	bl	__ZNK13FileInterface11IsDirectoryEv
00000000004d77f8	tbz	w0, #0x0, 0x4d7820
00000000004d77fc	add	x8, sp, #0x60
00000000004d7800	add	x0, sp, #0x78
00000000004d7804	bl	__ZNK13FileInterface15GetFullPathNameEv
00000000004d7808	ldrsb	w8, [sp, #0x77]
00000000004d780c	tbnz	w8, #0x1f, 0x4d7838
00000000004d7810	cbz	w8, 0x4d787c
00000000004d7814	and	x9, x8, #0xff
00000000004d7818	add	x10, sp, #0x60
00000000004d781c	b	0x4d7844
00000000004d7820	mov	w8, #0x1
00000000004d7824	strb	w8, [x19, #0x39]
00000000004d7828	ldrb	w8, [x19, #0x38]
00000000004d782c	cmp	w8, #0x0
00000000004d7830	cset	w20, ne
00000000004d7834	b	0x4d78b4
00000000004d7838	ldr	x9, [sp, #0x68]
00000000004d783c	cbz	x9, 0x4d7864
00000000004d7840	ldr	x10, [sp, #0x60]
00000000004d7844	add	x9, x9, x10
00000000004d7848	ldurb	w9, [x9, #-0x1]
00000000004d784c	cmp	w9, #0x2f
00000000004d7850	b.eq	0x4d7864
00000000004d7854	add	x0, sp, #0x60
00000000004d7858	mov	w1, #0x2f
00000000004d785c	bl	0x57553c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004d7860	ldrb	w8, [sp, #0x77]
00000000004d7864	sxtb	w8, w8
00000000004d7868	ldr	x9, [sp, #0x60]
00000000004d786c	cmp	w8, #0x0
00000000004d7870	add	x8, sp, #0x60
00000000004d7874	csel	x0, x9, x8, lt
00000000004d7878	b	0x4d7880
00000000004d787c	add	x0, sp, #0x60
00000000004d7880	bl	0x572f38 ; symbol stub for: _Delphi_DLLInitDB
00000000004d7884	mov	w20, #0x1
00000000004d7888	strb	w20, [x19, #0x39]
00000000004d788c	cbz	w0, 0x4d78a0
00000000004d7890	ldrb	w8, [x19, #0x38]
00000000004d7894	cmp	w8, #0x0
00000000004d7898	cset	w20, ne
00000000004d789c	b	0x4d78a4
00000000004d78a0	strb	w20, [x19, #0x38]
00000000004d78a4	ldrsb	w8, [sp, #0x77]
00000000004d78a8	tbz	w8, #0x1f, 0x4d78b4
00000000004d78ac	ldr	x0, [sp, #0x60]
00000000004d78b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d78b4	adrp	x8, 444 ; 0x693000
00000000004d78b8	add	x8, x8, #0x88
00000000004d78bc	add	x8, x8, #0x10
00000000004d78c0	str	x8, [sp, #0x78]
00000000004d78c4	add	x8, sp, #0x78
00000000004d78c8	add	x0, x8, #0x48
00000000004d78cc	bl	__ZN16MacFileReferenceD1Ev
00000000004d78d0	add	x0, sp, #0x78
00000000004d78d4	bl	__ZN13FileInterfaceD2Ev
00000000004d78d8	b	0x4d761c
00000000004d78dc	b	0x4d78e0
00000000004d78e0	mov	x19, x0
00000000004d78e4	ldrsb	w8, [sp, #0x77]
00000000004d78e8	tbz	w8, #0x1f, 0x4d7990
00000000004d78ec	ldr	x0, [sp, #0x60]
00000000004d78f0	b	0x4d7984
00000000004d78f4	b	0x4d798c
00000000004d78f8	b	0x4d798c
00000000004d78fc	b	0x4d7914
00000000004d7900	b	0x4d792c
00000000004d7904	b	0x4d7944
00000000004d7908	b	0x4d795c
00000000004d790c	b	0x4d7974
00000000004d7910	b	0x4d798c
00000000004d7914	mov	x19, x0
00000000004d7918	ldrsb	w8, [sp, #0x77]
00000000004d791c	tbz	w8, #0x1f, 0x4d7930
00000000004d7920	ldr	x0, [sp, #0x60]
00000000004d7924	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7928	b	0x4d7930
00000000004d792c	mov	x19, x0
00000000004d7930	ldrsb	w8, [sp, #0x17]
00000000004d7934	tbz	w8, #0x1f, 0x4d7948
00000000004d7938	ldr	x0, [sp]
00000000004d793c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7940	b	0x4d7948
00000000004d7944	mov	x19, x0
00000000004d7948	ldrsb	w8, [sp, #0x2f]
00000000004d794c	tbz	w8, #0x1f, 0x4d7960
00000000004d7950	ldr	x0, [sp, #0x18]
00000000004d7954	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7958	b	0x4d7960
00000000004d795c	mov	x19, x0
00000000004d7960	ldrsb	w8, [sp, #0x47]
00000000004d7964	tbz	w8, #0x1f, 0x4d7978
00000000004d7968	ldr	x0, [sp, #0x30]
00000000004d796c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7970	b	0x4d7978
00000000004d7974	mov	x19, x0
00000000004d7978	ldrsb	w8, [sp, #0x5f]
00000000004d797c	tbz	w8, #0x1f, 0x4d7990
00000000004d7980	ldr	x0, [sp, #0x48]
00000000004d7984	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7988	b	0x4d7990
00000000004d798c	mov	x19, x0
00000000004d7990	adrp	x8, 444 ; 0x693000
00000000004d7994	add	x8, x8, #0x88
00000000004d7998	add	x8, x8, #0x10
00000000004d799c	str	x8, [sp, #0x78]
00000000004d79a0	add	x8, sp, #0x78
00000000004d79a4	add	x0, x8, #0x48
00000000004d79a8	bl	__ZN16MacFileReferenceD1Ev
00000000004d79ac	add	x0, sp, #0x78
00000000004d79b0	bl	__ZN13FileInterfaceD2Ev
00000000004d79b4	mov	x0, x19
00000000004d79b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalPropertiesMac::CalculateCMRFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK21PhysicalPropertiesMac22CalculateCMRFromSMILESERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
00000000004d862c	sub	sp, sp, #0x40
00000000004d8630	stp	x22, x21, [sp, #0x10]
00000000004d8634	stp	x20, x19, [sp, #0x20]
00000000004d8638	stp	x29, x30, [sp, #0x30]
00000000004d863c	add	x29, sp, #0x30
00000000004d8640	ldrsb	w8, [x1, #0x17]
00000000004d8644	ldr	x9, [x1]
00000000004d8648	cmp	w8, #0x0
00000000004d864c	csel	x20, x9, x1, lt
00000000004d8650	mov	w8, #0x2
00000000004d8654	str	w8, [sp, #0x8]
00000000004d8658	mov	x0, x20
00000000004d865c	bl	0x5762c8 ; symbol stub for: _strlen
00000000004d8660	add	x0, x0, #0x2
00000000004d8664	bl	0x575e6c ; symbol stub for: _malloc
00000000004d8668	mov	x19, x0
00000000004d866c	mov	x1, x20
00000000004d8670	bl	0x5762b0 ; symbol stub for: _strcpy
00000000004d8674	bl	_stdSMILES
00000000004d8678	ldrb	w8, [x19]
00000000004d867c	cbz	w8, 0x4d8760
00000000004d8680	mov	x21, #0x0
00000000004d8684	mov	w20, #0x0
00000000004d8688	adrp	x22, 416 ; 0x678000
00000000004d868c	ldr	x22, [x22, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
00000000004d8690	ldrsb	w0, [x19, x21]
00000000004d8694	tbnz	w0, #0x1f, 0x4d86a8
00000000004d8698	add	x8, x22, w0, uxtw #2
00000000004d869c	ldr	w8, [x8, #0x3c]
00000000004d86a0	and	w0, w8, #0x8000
00000000004d86a4	b	0x4d86b0
00000000004d86a8	mov	w1, #0x8000
00000000004d86ac	bl	0x575a88 ; symbol stub for: ___maskrune
00000000004d86b0	cmp	w0, #0x0
00000000004d86b4	cinc	w20, w20, ne
00000000004d86b8	add	x21, x21, #0x1
00000000004d86bc	mov	x0, x19
00000000004d86c0	bl	0x5762c8 ; symbol stub for: _strlen
00000000004d86c4	cmp	x0, x21
00000000004d86c8	b.hi	0x4d8690
00000000004d86cc	adrp	x8, 506 ; 0x6d2000
00000000004d86d0	add	x8, x8, #0xba0
00000000004d86d4	ldaprb	w8, [x8]
00000000004d86d8	adrp	x21, 506 ; 0x6d2000
00000000004d86dc	tbz	w8, #0x0, 0x4d8798
00000000004d86e0	ldr	w8, [x21, #0xb9c]
00000000004d86e4	cmp	w20, w8
00000000004d86e8	b.gt	0x4d8760
00000000004d86ec	mov	x0, x19
00000000004d86f0	bl	0x5762c8 ; symbol stub for: _strlen
00000000004d86f4	mov	x3, x0
00000000004d86f8	adrp	x1, 506 ; 0x6d2000
00000000004d86fc	add	x1, x1, #0xb98
00000000004d8700	add	x2, sp, #0x4
00000000004d8704	mov	x0, x19
00000000004d8708	bl	_smilin_
00000000004d870c	mov	x0, x19
00000000004d8710	bl	0x575d4c ; symbol stub for: _free
00000000004d8714	ldr	w8, [sp, #0x4]
00000000004d8718	cmp	w8, #0x1
00000000004d871c	b.ne	0x4d8768
00000000004d8720	add	x0, sp, #0x8
00000000004d8724	mov	x1, sp
00000000004d8728	add	x2, sp, #0xc
00000000004d872c	bl	_cmr_
00000000004d8730	ldr	s0, [sp]
00000000004d8734	ldr	w8, [sp, #0xc]
00000000004d8738	cmp	w8, #0x3d
00000000004d873c	b.lt	0x4d8748
00000000004d8740	and	w8, w8, #0xffff
00000000004d8744	cbnz	w8, 0x4d8768
00000000004d8748	fcvt	d0, s0
00000000004d874c	ldp	x29, x30, [sp, #0x30]
00000000004d8750	ldp	x20, x19, [sp, #0x20]
00000000004d8754	ldp	x22, x21, [sp, #0x10]
00000000004d8758	add	sp, sp, #0x40
00000000004d875c	ret
00000000004d8760	mov	x0, x19
00000000004d8764	bl	0x575d4c ; symbol stub for: _free
00000000004d8768	mov	w0, #0x10
00000000004d876c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004d8770	mov	x19, x0
00000000004d8774	adrp	x1, 354 ; 0x63a000
00000000004d8778	add	x1, x1, #0x8c7 ; literal pool for: "Error while calculating CMR value"
00000000004d877c	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000004d8780	adrp	x1, 418 ; 0x67a000
00000000004d8784	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000004d8788	adrp	x2, 418 ; 0x67a000
00000000004d878c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000004d8790	mov	x0, x19
00000000004d8794	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004d8798	adrp	x0, 506 ; 0x6d2000
00000000004d879c	add	x0, x0, #0xba0
00000000004d87a0	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000004d87a4	cbz	w0, 0x4d86e0
00000000004d87a8	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
00000000004d87ac	mov	w8, #0x96
00000000004d87b0	str	w8, [x21, #0xb9c]
00000000004d87b4	adrp	x0, 506 ; 0x6d2000
00000000004d87b8	add	x0, x0, #0xba0
00000000004d87bc	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000004d87c0	b	0x4d86e0
00000000004d87c4	mov	x20, x0
00000000004d87c8	adrp	x0, 506 ; 0x6d2000
00000000004d87cc	add	x0, x0, #0xba0
00000000004d87d0	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
00000000004d87d4	b	0x4d87e4
00000000004d87d8	mov	x20, x0
00000000004d87dc	mov	x0, x19
00000000004d87e0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004d87e4	mov	x0, x20
00000000004d87e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalPropertiesMac::WriteReport(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, CdSelection const&) const`

- **符号原名**：`__ZNK21PhysicalPropertiesMac11WriteReportERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000004d87ec	sub	sp, sp, #0x60
00000000004d87f0	stp	x20, x19, [sp, #0x40]
00000000004d87f4	stp	x29, x30, [sp, #0x50]
00000000004d87f8	add	x29, sp, #0x50
00000000004d87fc	mov	x20, x2
00000000004d8800	mov	x19, x1
00000000004d8804	add	x8, sp, #0x8
00000000004d8808	mov	x0, x2
00000000004d880c	bl	__ZN18PhysicalProperties12GetMolStringERK11CdSelection
00000000004d8810	add	x8, sp, #0x20
00000000004d8814	add	x0, sp, #0x8
00000000004d8818	bl	__ZN12_GLOBAL__N_122GenerateChemPropReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004d881c	ldrsb	w8, [sp, #0x1f]
00000000004d8820	tbz	w8, #0x1f, 0x4d882c
00000000004d8824	ldr	x0, [sp, #0x8]
00000000004d8828	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d882c	add	x8, sp, #0x8
00000000004d8830	add	x0, sp, #0x20
00000000004d8834	mov	x1, x20
00000000004d8838	bl	__ZN23PhysicalPropertiesLocal28UpdateReportWithRDKitResultsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK11CdSelection
00000000004d883c	ldrsb	w8, [sp, #0x37]
00000000004d8840	tbz	w8, #0x1f, 0x4d884c
00000000004d8844	ldr	x0, [sp, #0x20]
00000000004d8848	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d884c	ldr	x8, [sp, #0x18]
00000000004d8850	str	x8, [sp, #0x30]
00000000004d8854	ldur	q0, [sp, #0x8]
00000000004d8858	str	q0, [sp, #0x20]
00000000004d885c	lsr	x8, x8, #56
00000000004d8860	sxtb	w9, w8
00000000004d8864	ldp	x10, x11, [sp, #0x20]
00000000004d8868	cmp	w9, #0x0
00000000004d886c	add	x9, sp, #0x20
00000000004d8870	csel	x1, x10, x9, lt
00000000004d8874	csel	x2, x11, x8, lt
00000000004d8878	mov	x0, x19
00000000004d887c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004d8880	ldrsb	w8, [sp, #0x37]
00000000004d8884	tbz	w8, #0x1f, 0x4d8890
00000000004d8888	ldr	x0, [sp, #0x20]
00000000004d888c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8890	ldp	x29, x30, [sp, #0x50]
00000000004d8894	ldp	x20, x19, [sp, #0x40]
00000000004d8898	add	sp, sp, #0x60
00000000004d889c	ret
00000000004d88a0	b	0x4d88a4
00000000004d88a4	mov	x19, x0
00000000004d88a8	ldrsb	w8, [sp, #0x37]
00000000004d88ac	tbz	w8, #0x1f, 0x4d88cc
00000000004d88b0	ldr	x0, [sp, #0x20]
00000000004d88b4	b	0x4d88c8
00000000004d88b8	mov	x19, x0
00000000004d88bc	ldrsb	w8, [sp, #0x1f]
00000000004d88c0	tbz	w8, #0x1f, 0x4d88cc
00000000004d88c4	ldr	x0, [sp, #0x8]
00000000004d88c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d88cc	mov	x0, x19
00000000004d88d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalPropertiesMac::CalculateCLogPFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK21PhysicalPropertiesMac24CalculateCLogPFromSMILESERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000004d859c	sub	sp, sp, #0x30
00000000004d85a0	stp	x20, x19, [sp, #0x10]
00000000004d85a4	stp	x29, x30, [sp, #0x20]
00000000004d85a8	add	x29, sp, #0x20
00000000004d85ac	str	wzr, [sp, #0xc]
00000000004d85b0	ldrsb	w8, [x1, #0x17]
00000000004d85b4	ldr	x9, [x1]
00000000004d85b8	cmp	w8, #0x0
00000000004d85bc	csel	x0, x9, x1, lt
00000000004d85c0	add	x1, sp, #0xc
00000000004d85c4	bl	__ZN12_GLOBAL__N_18calcLogPEPKcPf
00000000004d85c8	tst	w0, #0xffff
00000000004d85cc	b.ne	0x4d85e8
00000000004d85d0	ldr	s0, [sp, #0xc]
00000000004d85d4	fcvt	d0, s0
00000000004d85d8	ldp	x29, x30, [sp, #0x20]
00000000004d85dc	ldp	x20, x19, [sp, #0x10]
00000000004d85e0	add	sp, sp, #0x30
00000000004d85e4	ret
00000000004d85e8	mov	w0, #0x10
00000000004d85ec	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004d85f0	mov	x19, x0
00000000004d85f4	adrp	x1, 354 ; 0x63a000
00000000004d85f8	add	x1, x1, #0x8a3 ; literal pool for: "Error while calculating CLogP value"
00000000004d85fc	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000004d8600	adrp	x1, 418 ; 0x67a000
00000000004d8604	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000004d8608	adrp	x2, 418 ; 0x67a000
00000000004d860c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000004d8610	mov	x0, x19
00000000004d8614	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004d8618	mov	x20, x0
00000000004d861c	mov	x0, x19
00000000004d8620	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004d8624	mov	x0, x20
00000000004d8628	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalPropertiesMac::~PhysicalPropertiesMac()`

- **符号原名**：`__ZN21PhysicalPropertiesMacD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000004d8ebc	stp	x20, x19, [sp, #-0x20]!
00000000004d8ec0	stp	x29, x30, [sp, #0x10]
00000000004d8ec4	add	x29, sp, #0x10
00000000004d8ec8	mov	x19, x0
00000000004d8ecc	adrp	x8, 463 ; 0x6a7000
00000000004d8ed0	add	x8, x8, #0x8
00000000004d8ed4	add	x8, x8, #0x10
00000000004d8ed8	str	x8, [x0], #0x20
00000000004d8edc	ldr	x1, [x19, #0x28]
00000000004d8ee0	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000004d8ee4	ldrsb	w8, [x19, #0x1f]
00000000004d8ee8	tbz	w8, #0x1f, 0x4d8ef4
00000000004d8eec	ldr	x0, [x19, #0x8]
00000000004d8ef0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8ef4	mov	x0, x19
00000000004d8ef8	ldp	x29, x30, [sp, #0x10]
00000000004d8efc	ldp	x20, x19, [sp], #0x20
00000000004d8f00	ret
```

### `PhysicalPropertiesMac::~PhysicalPropertiesMac()`

- **符号原名**：`__ZN21PhysicalPropertiesMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000004d8f04	stp	x20, x19, [sp, #-0x20]!
00000000004d8f08	stp	x29, x30, [sp, #0x10]
00000000004d8f0c	add	x29, sp, #0x10
00000000004d8f10	mov	x19, x0
00000000004d8f14	adrp	x8, 463 ; 0x6a7000
00000000004d8f18	add	x8, x8, #0x8
00000000004d8f1c	add	x8, x8, #0x10
00000000004d8f20	str	x8, [x0], #0x20
00000000004d8f24	ldr	x1, [x19, #0x28]
00000000004d8f28	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000004d8f2c	ldrsb	w8, [x19, #0x1f]
00000000004d8f30	tbz	w8, #0x1f, 0x4d8f3c
00000000004d8f34	ldr	x0, [x19, #0x8]
00000000004d8f38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d8f3c	mov	x0, x19
00000000004d8f40	ldp	x29, x30, [sp, #0x10]
00000000004d8f44	ldp	x20, x19, [sp], #0x20
00000000004d8f48	b	0x5759a4 ; symbol stub for: __ZdlPv
```


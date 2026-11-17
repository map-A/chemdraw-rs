# 类反汇编规范：`CoreChemistryPreferencesServiceMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CoreChemistryPreferencesServiceMac::WriteString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 48 | Complex |
| `CoreChemistryPreferencesServiceMac::ReadString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 61 | Complex |
| `CoreChemistryPreferencesServiceMac::WriteData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 54 | Complex |
| `CoreChemistryPreferencesServiceMac::ReadData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 69 | Complex |
| `CoreChemistryPreferencesServiceMac::WriteEncryptedData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 229 | Complex |
| `CoreChemistryPreferencesServiceMac::ReadEncryptedData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 336 | Complex |
| `CoreChemistryPreferencesServiceMac::DeleteKey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 33 | Complex |
| `CoreChemistryPreferencesServiceMac::WriteCredential(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 86 | Complex |
| `CoreChemistryPreferencesServiceMac::ReadCredential(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 97 | Complex |
| `CoreChemistryPreferencesServiceMac::DeleteCredential(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 63 | Complex |
| `CoreChemistryPreferencesServiceMac::~CoreChemistryPreferencesServiceMac()` | 1 | Trivial/Inline |
| `CoreChemistryPreferencesServiceMac::~CoreChemistryPreferencesServiceMac()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CoreChemistryPreferencesServiceMac::ReadEncryptedData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac17ReadEncryptedDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：336 行

```asm
0000000000325c54	sub	sp, sp, #0xf0
0000000000325c58	stp	x26, x25, [sp, #0xa0]
0000000000325c5c	stp	x24, x23, [sp, #0xb0]
0000000000325c60	stp	x22, x21, [sp, #0xc0]
0000000000325c64	stp	x20, x19, [sp, #0xd0]
0000000000325c68	stp	x29, x30, [sp, #0xe0]
0000000000325c6c	add	x29, sp, #0xe0
0000000000325c70	mov	x20, x2
0000000000325c74	mov	x22, x1
0000000000325c78	mov	x21, x0
0000000000325c7c	mov	x19, x8
0000000000325c80	adrp	x1, 1520 ; 0x915000
0000000000325c84	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000325c88	add	x0, sp, #0x68
0000000000325c8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000325c90	ldr	x8, [x21]
0000000000325c94	ldr	x9, [x8, #0x30]
0000000000325c98	sub	x8, x29, #0x60
0000000000325c9c	add	x2, sp, #0x68
0000000000325ca0	mov	x0, x21
0000000000325ca4	mov	x1, x22
0000000000325ca8	blr	x9
0000000000325cac	ldrsb	w8, [sp, #0x7f]
0000000000325cb0	tbz	w8, #0x1f, 0x325cbc
0000000000325cb4	ldr	x0, [sp, #0x68]
0000000000325cb8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325cbc	ldrb	w8, [x22, #0x17]
0000000000325cc0	sxtb	w9, w8
0000000000325cc4	ldr	x10, [x22, #0x8]
0000000000325cc8	cmp	w9, #0x0
0000000000325ccc	csel	x23, x10, x8, lt
0000000000325cd0	add	x1, x23, #0x3
0000000000325cd4	add	x24, sp, #0x50
0000000000325cd8	add	x0, sp, #0x50
0000000000325cdc	add	x2, sp, #0x38
0000000000325ce0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000325ce4	ldrsb	w8, [sp, #0x67]
0000000000325ce8	ldr	x9, [sp, #0x50]
0000000000325cec	cmp	w8, #0x0
0000000000325cf0	csel	x24, x9, x24, lt
0000000000325cf4	cbz	x23, 0x325d14
0000000000325cf8	ldrsb	w8, [x22, #0x17]
0000000000325cfc	ldr	x9, [x22]
0000000000325d00	cmp	w8, #0x0
0000000000325d04	csel	x1, x9, x22, lt
0000000000325d08	mov	x0, x24
0000000000325d0c	mov	x2, x23
0000000000325d10	bl	0x889694 ; symbol stub for: _memmove
0000000000325d14	mov	w8, #0x692e
0000000000325d18	movk	w8, #0x76, lsl #16
0000000000325d1c	str	w8, [x24, x23]
0000000000325d20	adrp	x1, 1520 ; 0x915000
0000000000325d24	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000325d28	add	x0, sp, #0x38
0000000000325d2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000325d30	ldr	x8, [x21]
0000000000325d34	ldr	x9, [x8, #0x30]
0000000000325d38	add	x8, sp, #0x68
0000000000325d3c	add	x1, sp, #0x50
0000000000325d40	add	x2, sp, #0x38
0000000000325d44	mov	x0, x21
0000000000325d48	blr	x9
0000000000325d4c	ldrsb	w8, [sp, #0x4f]
0000000000325d50	tbz	w8, #0x1f, 0x325d5c
0000000000325d54	ldr	x0, [sp, #0x38]
0000000000325d58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325d5c	ldrsb	w8, [sp, #0x67]
0000000000325d60	tbz	w8, #0x1f, 0x325d6c
0000000000325d64	ldr	x0, [sp, #0x50]
0000000000325d68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325d6c	ldrb	w8, [x22, #0x17]
0000000000325d70	sxtb	w9, w8
0000000000325d74	ldr	x10, [x22, #0x8]
0000000000325d78	cmp	w9, #0x0
0000000000325d7c	csel	x23, x10, x8, lt
0000000000325d80	add	x1, x23, #0x5
0000000000325d84	add	x24, sp, #0x38
0000000000325d88	add	x0, sp, #0x38
0000000000325d8c	add	x2, sp, #0x20
0000000000325d90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000325d94	ldrsb	w8, [sp, #0x4f]
0000000000325d98	ldr	x9, [sp, #0x38]
0000000000325d9c	cmp	w8, #0x0
0000000000325da0	csel	x24, x9, x24, lt
0000000000325da4	cbz	x23, 0x325dc4
0000000000325da8	ldrsb	w8, [x22, #0x17]
0000000000325dac	ldr	x9, [x22]
0000000000325db0	cmp	w8, #0x0
0000000000325db4	csel	x1, x9, x22, lt
0000000000325db8	mov	x0, x24
0000000000325dbc	mov	x2, x23
0000000000325dc0	bl	0x889694 ; symbol stub for: _memmove
0000000000325dc4	add	x8, x24, x23
0000000000325dc8	mov	w9, #0x732e
0000000000325dcc	movk	w9, #0x6c61, lsl #16
0000000000325dd0	str	w9, [x8]
0000000000325dd4	mov	w9, #0x74
0000000000325dd8	strh	w9, [x8, #0x4]
0000000000325ddc	adrp	x1, 1520 ; 0x915000
0000000000325de0	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000325de4	add	x0, sp, #0x20
0000000000325de8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000325dec	ldr	x8, [x21]
0000000000325df0	ldr	x9, [x8, #0x30]
0000000000325df4	add	x8, sp, #0x50
0000000000325df8	add	x1, sp, #0x38
0000000000325dfc	add	x2, sp, #0x20
0000000000325e00	mov	x0, x21
0000000000325e04	blr	x9
0000000000325e08	ldrsb	w8, [sp, #0x37]
0000000000325e0c	tbz	w8, #0x1f, 0x325e18
0000000000325e10	ldr	x0, [sp, #0x20]
0000000000325e14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325e18	ldrsb	w8, [sp, #0x4f]
0000000000325e1c	tbz	w8, #0x1f, 0x325e28
0000000000325e20	ldr	x0, [sp, #0x38]
0000000000325e24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325e28	ldurb	w8, [x29, #-0x49]
0000000000325e2c	sxtb	w9, w8
0000000000325e30	ldur	x10, [x29, #-0x58]
0000000000325e34	cmp	w9, #0x0
0000000000325e38	csel	x8, x10, x8, lt
0000000000325e3c	cbz	x8, 0x325f60
0000000000325e40	ldrb	w8, [sp, #0x7f]
0000000000325e44	sxtb	w9, w8
0000000000325e48	ldr	x10, [sp, #0x70]
0000000000325e4c	cmp	w9, #0x0
0000000000325e50	csel	x8, x10, x8, lt
0000000000325e54	cbz	x8, 0x325f60
0000000000325e58	ldrb	w8, [sp, #0x67]
0000000000325e5c	sxtb	w9, w8
0000000000325e60	ldr	x10, [sp, #0x58]
0000000000325e64	cmp	w9, #0x0
0000000000325e68	csel	x8, x10, x8, lt
0000000000325e6c	cbz	x8, 0x325f60
0000000000325e70	add	x8, sp, #0x38
0000000000325e74	bl	__ZN12_GLOBAL__N_115GetPlatformUUIDEv
0000000000325e78	add	x22, sp, #0x20
0000000000325e7c	add	x8, sp, #0x20
0000000000325e80	add	x0, sp, #0x38
0000000000325e84	add	x1, sp, #0x50
0000000000325e88	bl	__ZN12_GLOBAL__N_118AESKeyFromPasswordERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000325e8c	add	x23, sp, #0x68
0000000000325e90	sub	x24, x29, #0x60
0000000000325e94	sub	x25, x29, #0x48
0000000000325e98	mov	w26, #-0x10cd
0000000000325e9c	ldurb	w8, [x29, #-0x49]
0000000000325ea0	sxtb	w9, w8
0000000000325ea4	ldur	x10, [x29, #-0x58]
0000000000325ea8	cmp	w9, #0x0
0000000000325eac	csel	x1, x10, x8, lt
0000000000325eb0	stur	x1, [x29, #-0x48]
0000000000325eb4	mov	x0, x19
0000000000325eb8	mov	w2, #0x0
0000000000325ebc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
0000000000325ec0	ldrb	w8, [sp, #0x37]
0000000000325ec4	sxtb	w9, w8
0000000000325ec8	ldp	x10, x11, [sp, #0x20]
0000000000325ecc	cmp	w9, #0x0
0000000000325ed0	csel	x3, x10, x22, lt
0000000000325ed4	csel	x4, x11, x8, lt
0000000000325ed8	ldrsb	w8, [sp, #0x7f]
0000000000325edc	ldr	x9, [sp, #0x68]
0000000000325ee0	cmp	w8, #0x0
0000000000325ee4	csel	x5, x9, x23, lt
0000000000325ee8	ldurb	w8, [x29, #-0x49]
0000000000325eec	sxtb	w9, w8
0000000000325ef0	ldp	x10, x11, [x29, #-0x60]
0000000000325ef4	cmp	w9, #0x0
0000000000325ef8	csel	x6, x10, x24, lt
0000000000325efc	csel	x7, x11, x8, lt
0000000000325f00	ldrb	w8, [x19, #0x17]
0000000000325f04	sxtb	w9, w8
0000000000325f08	ldp	x10, x11, [x19]
0000000000325f0c	cmp	w9, #0x0
0000000000325f10	csel	x9, x10, x19, lt
0000000000325f14	csel	x8, x11, x8, lt
0000000000325f18	stp	x8, x25, [sp, #0x8]
0000000000325f1c	str	x9, [sp]
0000000000325f20	mov	w0, #0x1
0000000000325f24	mov	w1, #0x0
0000000000325f28	mov	w2, #0x1
0000000000325f2c	bl	0x8889a4 ; symbol stub for: _CCCrypt
0000000000325f30	mov	x21, x0
0000000000325f34	ldur	x1, [x29, #-0x48]
0000000000325f38	mov	x0, x19
0000000000325f3c	mov	w2, #0x0
0000000000325f40	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
0000000000325f44	cmp	w21, w26
0000000000325f48	b.ne	0x325f8c
0000000000325f4c	ldrsb	w8, [x19, #0x17]
0000000000325f50	tbz	w8, #0x1f, 0x325e9c
0000000000325f54	ldr	x0, [x19]
0000000000325f58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325f5c	b	0x325e9c
0000000000325f60	ldrsb	w8, [x20, #0x17]
0000000000325f64	tbnz	w8, #0x1f, 0x325f7c
0000000000325f68	ldr	q0, [x20]
0000000000325f6c	str	q0, [x19]
0000000000325f70	ldr	x8, [x20, #0x10]
0000000000325f74	str	x8, [x19, #0x10]
0000000000325f78	b	0x325fb0
0000000000325f7c	ldp	x1, x2, [x20]
0000000000325f80	mov	x0, x19
0000000000325f84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000325f88	b	0x325fb0
0000000000325f8c	cbnz	w21, 0x325ffc
0000000000325f90	ldrsb	w8, [sp, #0x37]
0000000000325f94	tbz	w8, #0x1f, 0x325fa0
0000000000325f98	ldr	x0, [sp, #0x20]
0000000000325f9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325fa0	ldrsb	w8, [sp, #0x4f]
0000000000325fa4	tbz	w8, #0x1f, 0x325fb0
0000000000325fa8	ldr	x0, [sp, #0x38]
0000000000325fac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325fb0	ldrsb	w8, [sp, #0x67]
0000000000325fb4	tbz	w8, #0x1f, 0x325fc0
0000000000325fb8	ldr	x0, [sp, #0x50]
0000000000325fbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325fc0	ldrsb	w8, [sp, #0x7f]
0000000000325fc4	tbz	w8, #0x1f, 0x325fd0
0000000000325fc8	ldr	x0, [sp, #0x68]
0000000000325fcc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325fd0	ldursb	w8, [x29, #-0x49]
0000000000325fd4	tbz	w8, #0x1f, 0x325fe0
0000000000325fd8	ldur	x0, [x29, #-0x60]
0000000000325fdc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325fe0	ldp	x29, x30, [sp, #0xe0]
0000000000325fe4	ldp	x20, x19, [sp, #0xd0]
0000000000325fe8	ldp	x22, x21, [sp, #0xc0]
0000000000325fec	ldp	x24, x23, [sp, #0xb0]
0000000000325ff0	ldp	x26, x25, [sp, #0xa0]
0000000000325ff4	add	sp, sp, #0xf0
0000000000325ff8	ret
0000000000325ffc	mov	w0, #0x10
0000000000326000	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000326004	mov	x22, x0
0000000000326008	adrp	x1, 1534 ; 0x924000
000000000032600c	add	x1, x1, #0xcdf ; literal pool for: "Unable to encrypt data"
0000000000326010	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000326014	adrp	x1, 1662 ; 0x9a4000
0000000000326018	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000032601c	adrp	x2, 1662 ; 0x9a4000
0000000000326020	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000326024	mov	x0, x22
0000000000326028	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000032602c	brk	#0x1
0000000000326030	mov	x21, x0
0000000000326034	b	0x326108
0000000000326038	b	0x32603c
; ... (truncated 86 instructions)
```

### `CoreChemistryPreferencesServiceMac::WriteEncryptedData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac18WriteEncryptedDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：229 行

```asm
0000000000325668	sub	sp, sp, #0xe0
000000000032566c	stp	x22, x21, [sp, #0xb0]
0000000000325670	stp	x20, x19, [sp, #0xc0]
0000000000325674	stp	x29, x30, [sp, #0xd0]
0000000000325678	add	x29, sp, #0xd0
000000000032567c	mov	x21, x2
0000000000325680	mov	x20, x1
0000000000325684	mov	x19, x0
0000000000325688	sub	x8, x29, #0x40
000000000032568c	bl	__ZN12_GLOBAL__N_115GetPlatformUUIDEv
0000000000325690	sub	x8, x29, #0x58
0000000000325694	mov	w0, #0x8
0000000000325698	bl	__ZN12_GLOBAL__N_118GenerateRandomDataEm
000000000032569c	add	x8, sp, #0x60
00000000003256a0	mov	w0, #0x10
00000000003256a4	bl	__ZN12_GLOBAL__N_118GenerateRandomDataEm
00000000003256a8	add	x8, sp, #0x48
00000000003256ac	sub	x0, x29, #0x40
00000000003256b0	sub	x1, x29, #0x58
00000000003256b4	bl	__ZN12_GLOBAL__N_118AESKeyFromPasswordERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003256b8	ldrb	w8, [x21, #0x17]
00000000003256bc	sxtb	w9, w8
00000000003256c0	ldr	x10, [x21, #0x8]
00000000003256c4	cmp	w9, #0x0
00000000003256c8	csel	x8, x10, x8, lt
00000000003256cc	add	x1, x8, #0x10
00000000003256d0	add	x22, sp, #0x30
00000000003256d4	add	x0, sp, #0x30
00000000003256d8	mov	w2, #0x0
00000000003256dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000003256e0	str	xzr, [sp, #0x18]
00000000003256e4	ldrb	w8, [sp, #0x5f]
00000000003256e8	sxtb	w9, w8
00000000003256ec	ldp	x10, x11, [sp, #0x48]
00000000003256f0	cmp	w9, #0x0
00000000003256f4	add	x9, sp, #0x48
00000000003256f8	csel	x3, x10, x9, lt
00000000003256fc	csel	x4, x11, x8, lt
0000000000325700	ldrsb	w8, [sp, #0x77]
0000000000325704	ldr	x9, [sp, #0x60]
0000000000325708	cmp	w8, #0x0
000000000032570c	add	x8, sp, #0x60
0000000000325710	csel	x5, x9, x8, lt
0000000000325714	ldrb	w8, [x21, #0x17]
0000000000325718	sxtb	w9, w8
000000000032571c	ldp	x10, x11, [x21]
0000000000325720	cmp	w9, #0x0
0000000000325724	csel	x6, x10, x21, lt
0000000000325728	csel	x7, x11, x8, lt
000000000032572c	ldrb	w8, [sp, #0x47]
0000000000325730	sxtb	w9, w8
0000000000325734	ldp	x10, x11, [sp, #0x30]
0000000000325738	cmp	w9, #0x0
000000000032573c	csel	x9, x10, x22, lt
0000000000325740	csel	x8, x11, x8, lt
0000000000325744	add	x10, sp, #0x18
0000000000325748	stp	x8, x10, [sp, #0x8]
000000000032574c	str	x9, [sp]
0000000000325750	mov	w0, #0x0
0000000000325754	mov	w1, #0x0
0000000000325758	mov	w2, #0x1
000000000032575c	bl	0x8889a4 ; symbol stub for: _CCCrypt
0000000000325760	cbnz	w0, 0x325914
0000000000325764	ldr	x1, [sp, #0x18]
0000000000325768	add	x0, sp, #0x30
000000000032576c	mov	w2, #0x0
0000000000325770	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
0000000000325774	ldr	x8, [x19]
0000000000325778	ldr	x8, [x8, #0x28]
000000000032577c	add	x2, sp, #0x30
0000000000325780	mov	x0, x19
0000000000325784	mov	x1, x20
0000000000325788	blr	x8
000000000032578c	ldrb	w8, [x20, #0x17]
0000000000325790	sxtb	w9, w8
0000000000325794	ldr	x10, [x20, #0x8]
0000000000325798	cmp	w9, #0x0
000000000032579c	csel	x21, x10, x8, lt
00000000003257a0	add	x1, x21, #0x5
00000000003257a4	add	x22, sp, #0x18
00000000003257a8	add	x0, sp, #0x18
00000000003257ac	sub	x2, x29, #0x28
00000000003257b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000003257b4	ldrsb	w8, [sp, #0x2f]
00000000003257b8	ldr	x9, [sp, #0x18]
00000000003257bc	cmp	w8, #0x0
00000000003257c0	csel	x22, x9, x22, lt
00000000003257c4	cbz	x21, 0x3257e4
00000000003257c8	ldrsb	w8, [x20, #0x17]
00000000003257cc	ldr	x9, [x20]
00000000003257d0	cmp	w8, #0x0
00000000003257d4	csel	x1, x9, x20, lt
00000000003257d8	mov	x0, x22
00000000003257dc	mov	x2, x21
00000000003257e0	bl	0x889694 ; symbol stub for: _memmove
00000000003257e4	add	x8, x22, x21
00000000003257e8	mov	w9, #0x732e
00000000003257ec	movk	w9, #0x6c61, lsl #16
00000000003257f0	str	w9, [x8]
00000000003257f4	mov	w9, #0x74
00000000003257f8	strh	w9, [x8, #0x4]
00000000003257fc	ldr	x8, [x19]
0000000000325800	ldr	x8, [x8, #0x28]
0000000000325804	add	x1, sp, #0x18
0000000000325808	sub	x2, x29, #0x58
000000000032580c	mov	x0, x19
0000000000325810	blr	x8
0000000000325814	ldrsb	w8, [sp, #0x2f]
0000000000325818	tbz	w8, #0x1f, 0x325824
000000000032581c	ldr	x0, [sp, #0x18]
0000000000325820	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325824	ldrb	w8, [x20, #0x17]
0000000000325828	sxtb	w9, w8
000000000032582c	ldr	x10, [x20, #0x8]
0000000000325830	cmp	w9, #0x0
0000000000325834	csel	x21, x10, x8, lt
0000000000325838	add	x1, x21, #0x3
000000000032583c	add	x22, sp, #0x18
0000000000325840	add	x0, sp, #0x18
0000000000325844	sub	x2, x29, #0x28
0000000000325848	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000032584c	ldrsb	w8, [sp, #0x2f]
0000000000325850	ldr	x9, [sp, #0x18]
0000000000325854	cmp	w8, #0x0
0000000000325858	csel	x22, x9, x22, lt
000000000032585c	cbz	x21, 0x32587c
0000000000325860	ldrsb	w8, [x20, #0x17]
0000000000325864	ldr	x9, [x20]
0000000000325868	cmp	w8, #0x0
000000000032586c	csel	x1, x9, x20, lt
0000000000325870	mov	x0, x22
0000000000325874	mov	x2, x21
0000000000325878	bl	0x889694 ; symbol stub for: _memmove
000000000032587c	mov	w8, #0x692e
0000000000325880	movk	w8, #0x76, lsl #16
0000000000325884	str	w8, [x22, x21]
0000000000325888	ldr	x8, [x19]
000000000032588c	ldr	x8, [x8, #0x28]
0000000000325890	add	x1, sp, #0x18
0000000000325894	add	x2, sp, #0x60
0000000000325898	mov	x0, x19
000000000032589c	blr	x8
00000000003258a0	ldrsb	w8, [sp, #0x2f]
00000000003258a4	tbz	w8, #0x1f, 0x3258b0
00000000003258a8	ldr	x0, [sp, #0x18]
00000000003258ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003258b0	ldrsb	w8, [sp, #0x47]
00000000003258b4	tbz	w8, #0x1f, 0x3258c0
00000000003258b8	ldr	x0, [sp, #0x30]
00000000003258bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003258c0	ldrsb	w8, [sp, #0x5f]
00000000003258c4	tbz	w8, #0x1f, 0x3258d0
00000000003258c8	ldr	x0, [sp, #0x48]
00000000003258cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003258d0	ldrsb	w8, [sp, #0x77]
00000000003258d4	tbz	w8, #0x1f, 0x3258e0
00000000003258d8	ldr	x0, [sp, #0x60]
00000000003258dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003258e0	ldursb	w8, [x29, #-0x41]
00000000003258e4	tbz	w8, #0x1f, 0x3258f0
00000000003258e8	ldur	x0, [x29, #-0x58]
00000000003258ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003258f0	ldursb	w8, [x29, #-0x29]
00000000003258f4	tbz	w8, #0x1f, 0x325900
00000000003258f8	ldur	x0, [x29, #-0x40]
00000000003258fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325900	ldp	x29, x30, [sp, #0xd0]
0000000000325904	ldp	x20, x19, [sp, #0xc0]
0000000000325908	ldp	x22, x21, [sp, #0xb0]
000000000032590c	add	sp, sp, #0xe0
0000000000325910	ret
0000000000325914	mov	w0, #0x10
0000000000325918	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000032591c	mov	x20, x0
0000000000325920	adrp	x1, 1535 ; 0x924000
0000000000325924	add	x1, x1, #0xcdf ; literal pool for: "Unable to encrypt data"
0000000000325928	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000032592c	adrp	x1, 1663 ; 0x9a4000
0000000000325930	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000325934	adrp	x2, 1663 ; 0x9a4000
0000000000325938	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000032593c	mov	x0, x20
0000000000325940	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000325944	brk	#0x1
0000000000325948	mov	x19, x0
000000000032594c	mov	x0, x20
0000000000325950	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000325954	b	0x3259a4
0000000000325958	b	0x325960
000000000032595c	b	0x3259a0
0000000000325960	mov	x19, x0
0000000000325964	ldrsb	w8, [sp, #0x2f]
0000000000325968	tbz	w8, #0x1f, 0x3259a4
000000000032596c	ldr	x0, [sp, #0x18]
0000000000325970	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000325974	b	0x3259a4
0000000000325978	b	0x3259a0
000000000032597c	b	0x3259a0
0000000000325980	mov	x19, x0
0000000000325984	b	0x3259b4
0000000000325988	mov	x19, x0
000000000032598c	b	0x3259c4
0000000000325990	mov	x19, x0
0000000000325994	b	0x3259d4
0000000000325998	mov	x19, x0
000000000032599c	b	0x3259e4
00000000003259a0	mov	x19, x0
00000000003259a4	ldrsb	w8, [sp, #0x47]
00000000003259a8	tbz	w8, #0x1f, 0x3259b4
00000000003259ac	ldr	x0, [sp, #0x30]
00000000003259b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003259b4	ldrsb	w8, [sp, #0x5f]
00000000003259b8	tbz	w8, #0x1f, 0x3259c4
00000000003259bc	ldr	x0, [sp, #0x48]
00000000003259c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003259c4	ldrsb	w8, [sp, #0x77]
00000000003259c8	tbz	w8, #0x1f, 0x3259d4
00000000003259cc	ldr	x0, [sp, #0x60]
00000000003259d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003259d4	ldursb	w8, [x29, #-0x41]
00000000003259d8	tbz	w8, #0x1f, 0x3259e4
00000000003259dc	ldur	x0, [x29, #-0x58]
00000000003259e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003259e4	ldursb	w8, [x29, #-0x29]
00000000003259e8	tbz	w8, #0x1f, 0x3259f4
00000000003259ec	ldur	x0, [x29, #-0x40]
00000000003259f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003259f4	mov	x0, x19
00000000003259f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CoreChemistryPreferencesServiceMac::ReadCredential(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac14ReadCredentialERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
0000000000326370	sub	sp, sp, #0x90
0000000000326374	stp	x22, x21, [sp, #0x60]
0000000000326378	stp	x20, x19, [sp, #0x70]
000000000032637c	stp	x29, x30, [sp, #0x80]
0000000000326380	add	x29, sp, #0x80
0000000000326384	mov	x19, x8
0000000000326388	adrp	x8, 1662 ; 0x9a4000
000000000032638c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000326390	ldr	x8, [x8]
0000000000326394	stur	x8, [x29, #-0x28]
0000000000326398	stp	xzr, xzr, [x19]
000000000032639c	str	xzr, [x19, #0x10]
00000000003263a0	adrp	x8, 1662 ; 0x9a4000
00000000003263a4	ldr	x8, [x8, #0xe08] ; literal pool symbol address: _kSecClass
00000000003263a8	adrp	x9, 1662 ; 0x9a4000
00000000003263ac	ldr	x9, [x9, #0xe10] ; literal pool symbol address: _kSecClassGenericPassword
00000000003263b0	ldr	x9, [x9]
00000000003263b4	str	x9, [sp, #0x40]
00000000003263b8	adrp	x9, 1662 ; 0x9a4000
00000000003263bc	ldr	x9, [x9, #0xe00] ; literal pool symbol address: _kSecAttrService
00000000003263c0	ldr	x8, [x8]
00000000003263c4	ldr	x9, [x9]
00000000003263c8	stp	x8, x9, [sp, #0x28]
00000000003263cc	adrp	x8, 1722 ; 0x9e0000
00000000003263d0	ldr	x0, [x8, #0x220] ; Objc class ref: bad class ref
00000000003263d4	mov	x2, x1
00000000003263d8	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003263dc	mov	x29, x29
00000000003263e0	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003263e4	mov	x21, x0
00000000003263e8	adrp	x8, 1662 ; 0x9a4000
00000000003263ec	ldr	x8, [x8, #0xe20] ; literal pool symbol address: _kSecReturnData
00000000003263f0	ldr	x8, [x8]
00000000003263f4	str	x8, [sp, #0x38]
00000000003263f8	adrp	x8, 1662 ; 0x9a4000
00000000003263fc	ldr	x8, [x8, #0xbd8] ; literal pool symbol address: ___kCFBooleanTrue
0000000000326400	stp	x0, x8, [sp, #0x48]
0000000000326404	adrp	x8, 1722 ; 0x9e0000
0000000000326408	ldr	x0, [x8, #0x258] ; Objc class ref: bad class ref
000000000032640c	add	x2, sp, #0x40
0000000000326410	add	x3, sp, #0x28
0000000000326414	mov	w4, #0x3
0000000000326418	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
000000000032641c	mov	x29, x29
0000000000326420	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000326424	mov	x20, x0
0000000000326428	mov	x0, x21
000000000032642c	bl	0x88970c ; symbol stub for: _objc_release
0000000000326430	str	xzr, [sp, #0x20]
0000000000326434	add	x1, sp, #0x20
0000000000326438	mov	x0, x20
000000000032643c	bl	0x888ac4 ; symbol stub for: _SecItemCopyMatching
0000000000326440	cbnz	w0, 0x32648c
0000000000326444	ldr	x0, [sp, #0x20]
0000000000326448	cbz	x0, 0x32648c
000000000032644c	bl	0x889724 ; symbol stub for: _objc_retainAutorelease
0000000000326450	mov	x21, x0
0000000000326454	bl	_objc_msgSend$bytes
0000000000326458	mov	x22, x0
000000000032645c	mov	x0, x21
0000000000326460	bl	_objc_msgSend$length
0000000000326464	mov	x2, x0
0000000000326468	add	x0, sp, #0x8
000000000032646c	mov	x1, x22
0000000000326470	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000326474	ldur	q0, [sp, #0x8]
0000000000326478	str	q0, [x19]
000000000032647c	ldr	x8, [sp, #0x18]
0000000000326480	str	x8, [x19, #0x10]
0000000000326484	mov	x0, x21
0000000000326488	bl	0x88970c ; symbol stub for: _objc_release
000000000032648c	mov	x0, x20
0000000000326490	bl	0x88970c ; symbol stub for: _objc_release
0000000000326494	ldur	x8, [x29, #-0x28]
0000000000326498	adrp	x9, 1662 ; 0x9a4000
000000000032649c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003264a0	ldr	x9, [x9]
00000000003264a4	cmp	x9, x8
00000000003264a8	b.ne	0x3264c0
00000000003264ac	ldp	x29, x30, [sp, #0x80]
00000000003264b0	ldp	x20, x19, [sp, #0x70]
00000000003264b4	ldp	x22, x21, [sp, #0x60]
00000000003264b8	add	sp, sp, #0x90
00000000003264bc	ret
00000000003264c0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003264c4	mov	x19, x0
00000000003264c8	b	0x3264e4
00000000003264cc	mov	x19, x0
00000000003264d0	mov	x20, x21
00000000003264d4	b	0x3264e4
00000000003264d8	mov	x19, x0
00000000003264dc	mov	x0, x21
00000000003264e0	bl	0x88970c ; symbol stub for: _objc_release
00000000003264e4	mov	x0, x20
00000000003264e8	bl	0x88970c ; symbol stub for: _objc_release
00000000003264ec	mov	x0, x19
00000000003264f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CoreChemistryPreferencesServiceMac::WriteCredential(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac15WriteCredentialERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
0000000000326218	sub	sp, sp, #0x70
000000000032621c	stp	x22, x21, [sp, #0x40]
0000000000326220	stp	x20, x19, [sp, #0x50]
0000000000326224	stp	x29, x30, [sp, #0x60]
0000000000326228	add	x29, sp, #0x60
000000000032622c	mov	x20, x2
0000000000326230	mov	x19, x1
0000000000326234	adrp	x8, 1662 ; 0x9a4000
0000000000326238	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000032623c	ldr	x8, [x8]
0000000000326240	stur	x8, [x29, #-0x28]
0000000000326244	ldr	x8, [x0]
0000000000326248	ldr	x8, [x8, #0x60]
000000000032624c	blr	x8
0000000000326250	adrp	x8, 1662 ; 0x9a4000
0000000000326254	ldr	x8, [x8, #0xe08] ; literal pool symbol address: _kSecClass
0000000000326258	ldr	x8, [x8]
000000000032625c	adrp	x9, 1662 ; 0x9a4000
0000000000326260	ldr	x9, [x9, #0xe10] ; literal pool symbol address: _kSecClassGenericPassword
0000000000326264	ldr	x9, [x9]
0000000000326268	adrp	x10, 1662 ; 0x9a4000
000000000032626c	ldr	x10, [x10, #0xe00] ; literal pool symbol address: _kSecAttrService
0000000000326270	str	x9, [sp, #0x20]
0000000000326274	ldr	x9, [x10]
0000000000326278	stp	x8, x9, [sp, #0x8]
000000000032627c	adrp	x21, 1722 ; 0x9e0000
0000000000326280	ldr	x0, [x21, #0x220] ; Objc class ref: bad class ref
0000000000326284	mov	x2, x19
0000000000326288	bl	"_objc_msgSend$stringWithStdUTF8String:"
000000000032628c	mov	x29, x29
0000000000326290	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000326294	mov	x19, x0
0000000000326298	str	x0, [sp, #0x28]
000000000032629c	adrp	x8, 1662 ; 0x9a4000
00000000003262a0	ldr	x8, [x8, #0xe28] ; literal pool symbol address: _kSecValueData
00000000003262a4	ldr	x8, [x8]
00000000003262a8	str	x8, [sp, #0x18]
00000000003262ac	ldr	x0, [x21, #0x220]
00000000003262b0	mov	x2, x20
00000000003262b4	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003262b8	mov	x29, x29
00000000003262bc	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003262c0	mov	x20, x0
00000000003262c4	str	x0, [sp, #0x30]
00000000003262c8	adrp	x8, 1722 ; 0x9e0000
00000000003262cc	ldr	x0, [x8, #0x258] ; Objc class ref: bad class ref
00000000003262d0	add	x2, sp, #0x20
00000000003262d4	add	x3, sp, #0x8
00000000003262d8	mov	w4, #0x3
00000000003262dc	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
00000000003262e0	mov	x29, x29
00000000003262e4	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003262e8	mov	x21, x0
00000000003262ec	mov	x0, x20
00000000003262f0	bl	0x88970c ; symbol stub for: _objc_release
00000000003262f4	mov	x0, x19
00000000003262f8	bl	0x88970c ; symbol stub for: _objc_release
00000000003262fc	mov	x0, x21
0000000000326300	mov	x1, #0x0
0000000000326304	bl	0x888ab8 ; symbol stub for: _SecItemAdd
0000000000326308	mov	x0, x21
000000000032630c	bl	0x88970c ; symbol stub for: _objc_release
0000000000326310	ldur	x8, [x29, #-0x28]
0000000000326314	adrp	x9, 1662 ; 0x9a4000
0000000000326318	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000032631c	ldr	x9, [x9]
0000000000326320	cmp	x9, x8
0000000000326324	b.ne	0x32633c
0000000000326328	ldp	x29, x30, [sp, #0x60]
000000000032632c	ldp	x20, x19, [sp, #0x50]
0000000000326330	ldp	x22, x21, [sp, #0x40]
0000000000326334	add	sp, sp, #0x70
0000000000326338	ret
000000000032633c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000326340	mov	x22, x0
0000000000326344	mov	x19, x21
0000000000326348	b	0x326360
000000000032634c	mov	x22, x0
0000000000326350	mov	x0, x20
0000000000326354	bl	0x88970c ; symbol stub for: _objc_release
0000000000326358	b	0x326360
000000000032635c	mov	x22, x0
0000000000326360	mov	x0, x19
0000000000326364	bl	0x88970c ; symbol stub for: _objc_release
0000000000326368	mov	x0, x22
000000000032636c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CoreChemistryPreferencesServiceMac::ReadData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac8ReadDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
0000000000325554	stp	x24, x23, [sp, #-0x40]!
0000000000325558	stp	x22, x21, [sp, #0x10]
000000000032555c	stp	x20, x19, [sp, #0x20]
0000000000325560	stp	x29, x30, [sp, #0x30]
0000000000325564	add	x29, sp, #0x30
0000000000325568	mov	x23, x2
000000000032556c	mov	x0, x1
0000000000325570	mov	x21, x8
0000000000325574	bl	__ZN12_GLOBAL__N_122UserDefaultsKeyWithKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000325578	mov	x29, x29
000000000032557c	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000325580	mov	x19, x0
0000000000325584	adrp	x8, 1723 ; 0x9e0000
0000000000325588	ldr	x0, [x8, #0x248] ; Objc class ref: bad class ref
000000000032558c	bl	_objc_msgSend$standardUserDefaults
0000000000325590	mov	x29, x29
0000000000325594	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000325598	mov	x20, x0
000000000032559c	mov	x2, x19
00000000003255a0	bl	"_objc_msgSend$dataForKey:"
00000000003255a4	mov	x29, x29
00000000003255a8	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003255ac	mov	x22, x0
00000000003255b0	cbz	x0, 0x3255e4
00000000003255b4	mov	x0, x22
00000000003255b8	bl	0x889724 ; symbol stub for: _objc_retainAutorelease
00000000003255bc	mov	x24, x0
00000000003255c0	bl	_objc_msgSend$bytes
00000000003255c4	mov	x23, x0
00000000003255c8	mov	x0, x24
00000000003255cc	bl	_objc_msgSend$length
00000000003255d0	mov	x2, x0
00000000003255d4	mov	x0, x21
00000000003255d8	mov	x1, x23
00000000003255dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000003255e0	b	0x32560c
00000000003255e4	ldrsb	w8, [x23, #0x17]
00000000003255e8	tbnz	w8, #0x1f, 0x325600
00000000003255ec	ldr	q0, [x23]
00000000003255f0	str	q0, [x21]
00000000003255f4	ldr	x8, [x23, #0x10]
00000000003255f8	str	x8, [x21, #0x10]
00000000003255fc	b	0x32560c
0000000000325600	ldp	x1, x2, [x23]
0000000000325604	mov	x0, x21
0000000000325608	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000032560c	mov	x0, x22
0000000000325610	bl	0x88970c ; symbol stub for: _objc_release
0000000000325614	mov	x0, x20
0000000000325618	bl	0x88970c ; symbol stub for: _objc_release
000000000032561c	mov	x0, x19
0000000000325620	ldp	x29, x30, [sp, #0x30]
0000000000325624	ldp	x20, x19, [sp, #0x20]
0000000000325628	ldp	x22, x21, [sp, #0x10]
000000000032562c	ldp	x24, x23, [sp], #0x40
0000000000325630	b	0x88970c ; symbol stub for: _objc_release
0000000000325634	mov	x21, x0
0000000000325638	b	0x325650
000000000032563c	mov	x21, x0
0000000000325640	b	0x325658
0000000000325644	mov	x21, x0
0000000000325648	mov	x0, x22
000000000032564c	bl	0x88970c ; symbol stub for: _objc_release
0000000000325650	mov	x0, x20
0000000000325654	bl	0x88970c ; symbol stub for: _objc_release
0000000000325658	mov	x0, x19
000000000032565c	bl	0x88970c ; symbol stub for: _objc_release
0000000000325660	mov	x0, x21
0000000000325664	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CoreChemistryPreferencesServiceMac::DeleteCredential(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac16DeleteCredentialERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000003264f4	sub	sp, sp, #0x60
00000000003264f8	stp	x22, x21, [sp, #0x30]
00000000003264fc	stp	x20, x19, [sp, #0x40]
0000000000326500	stp	x29, x30, [sp, #0x50]
0000000000326504	add	x29, sp, #0x50
0000000000326508	adrp	x8, 1662 ; 0x9a4000
000000000032650c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000326510	ldr	x8, [x8]
0000000000326514	str	x8, [sp, #0x28]
0000000000326518	adrp	x8, 1662 ; 0x9a4000
000000000032651c	ldr	x8, [x8, #0xe08] ; literal pool symbol address: _kSecClass
0000000000326520	ldr	x8, [x8]
0000000000326524	adrp	x9, 1662 ; 0x9a4000
0000000000326528	ldr	x9, [x9, #0xe10] ; literal pool symbol address: _kSecClassGenericPassword
000000000032652c	ldr	x11, [x9]
0000000000326530	adrp	x10, 1662 ; 0x9a4000
0000000000326534	ldr	x10, [x10, #0xe00] ; literal pool symbol address: _kSecAttrService
0000000000326538	ldr	x9, [x10]
000000000032653c	str	x8, [sp, #0x8]
0000000000326540	stp	x9, x11, [sp, #0x10]
0000000000326544	adrp	x8, 1722 ; 0x9e0000
0000000000326548	ldr	x0, [x8, #0x220] ; Objc class ref: bad class ref
000000000032654c	mov	x2, x1
0000000000326550	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000326554	mov	x29, x29
0000000000326558	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000032655c	mov	x19, x0
0000000000326560	str	x0, [sp, #0x20]
0000000000326564	adrp	x8, 1722 ; 0x9e0000
0000000000326568	ldr	x0, [x8, #0x258] ; Objc class ref: bad class ref
000000000032656c	add	x2, sp, #0x18
0000000000326570	add	x3, sp, #0x8
0000000000326574	mov	w4, #0x2
0000000000326578	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
000000000032657c	mov	x29, x29
0000000000326580	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000326584	mov	x20, x0
0000000000326588	mov	x0, x19
000000000032658c	bl	0x88970c ; symbol stub for: _objc_release
0000000000326590	mov	x0, x20
0000000000326594	bl	0x888ad0 ; symbol stub for: _SecItemDelete
0000000000326598	mov	x0, x20
000000000032659c	bl	0x88970c ; symbol stub for: _objc_release
00000000003265a0	ldr	x8, [sp, #0x28]
00000000003265a4	adrp	x9, 1662 ; 0x9a4000
00000000003265a8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003265ac	ldr	x9, [x9]
00000000003265b0	cmp	x9, x8
00000000003265b4	b.ne	0x3265cc
00000000003265b8	ldp	x29, x30, [sp, #0x50]
00000000003265bc	ldp	x20, x19, [sp, #0x40]
00000000003265c0	ldp	x22, x21, [sp, #0x30]
00000000003265c4	add	sp, sp, #0x60
00000000003265c8	ret
00000000003265cc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003265d0	mov	x21, x0
00000000003265d4	mov	x19, x20
00000000003265d8	b	0x3265e0
00000000003265dc	mov	x21, x0
00000000003265e0	mov	x0, x19
00000000003265e4	bl	0x88970c ; symbol stub for: _objc_release
00000000003265e8	mov	x0, x21
00000000003265ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CoreChemistryPreferencesServiceMac::ReadString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac10ReadStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
0000000000325388	stp	x24, x23, [sp, #-0x40]!
000000000032538c	stp	x22, x21, [sp, #0x10]
0000000000325390	stp	x20, x19, [sp, #0x20]
0000000000325394	stp	x29, x30, [sp, #0x30]
0000000000325398	add	x29, sp, #0x30
000000000032539c	mov	x23, x2
00000000003253a0	mov	x0, x1
00000000003253a4	mov	x21, x8
00000000003253a8	bl	__ZN12_GLOBAL__N_122UserDefaultsKeyWithKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003253ac	mov	x29, x29
00000000003253b0	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003253b4	mov	x19, x0
00000000003253b8	adrp	x8, 1723 ; 0x9e0000
00000000003253bc	ldr	x0, [x8, #0x248] ; Objc class ref: bad class ref
00000000003253c0	bl	_objc_msgSend$standardUserDefaults
00000000003253c4	mov	x29, x29
00000000003253c8	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003253cc	mov	x20, x0
00000000003253d0	mov	x2, x19
00000000003253d4	bl	"_objc_msgSend$stringForKey:"
00000000003253d8	mov	x29, x29
00000000003253dc	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003253e0	mov	x22, x0
00000000003253e4	cbz	x0, 0x3253f8
00000000003253e8	mov	x8, x21
00000000003253ec	mov	x0, x22
00000000003253f0	bl	_objc_msgSend$stdUTF8String
00000000003253f4	b	0x325420
00000000003253f8	ldrsb	w8, [x23, #0x17]
00000000003253fc	tbnz	w8, #0x1f, 0x325414
0000000000325400	ldr	q0, [x23]
0000000000325404	str	q0, [x21]
0000000000325408	ldr	x8, [x23, #0x10]
000000000032540c	str	x8, [x21, #0x10]
0000000000325410	b	0x325420
0000000000325414	ldp	x1, x2, [x23]
0000000000325418	mov	x0, x21
000000000032541c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000325420	mov	x0, x22
0000000000325424	bl	0x88970c ; symbol stub for: _objc_release
0000000000325428	mov	x0, x20
000000000032542c	bl	0x88970c ; symbol stub for: _objc_release
0000000000325430	mov	x0, x19
0000000000325434	ldp	x29, x30, [sp, #0x30]
0000000000325438	ldp	x20, x19, [sp, #0x20]
000000000032543c	ldp	x22, x21, [sp, #0x10]
0000000000325440	ldp	x24, x23, [sp], #0x40
0000000000325444	b	0x88970c ; symbol stub for: _objc_release
0000000000325448	mov	x21, x0
000000000032544c	mov	x0, x22
0000000000325450	bl	0x88970c ; symbol stub for: _objc_release
0000000000325454	b	0x32545c
0000000000325458	mov	x21, x0
000000000032545c	mov	x0, x20
0000000000325460	bl	0x88970c ; symbol stub for: _objc_release
0000000000325464	b	0x32546c
0000000000325468	mov	x21, x0
000000000032546c	mov	x0, x19
0000000000325470	bl	0x88970c ; symbol stub for: _objc_release
0000000000325474	mov	x0, x21
0000000000325478	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CoreChemistryPreferencesServiceMac::WriteData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac9WriteDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000032547c	stp	x22, x21, [sp, #-0x30]!
0000000000325480	stp	x20, x19, [sp, #0x10]
0000000000325484	stp	x29, x30, [sp, #0x20]
0000000000325488	add	x29, sp, #0x20
000000000032548c	mov	x20, x1
0000000000325490	adrp	x8, 1723 ; 0x9e0000
0000000000325494	ldr	x0, [x8, #0x250] ; Objc class ref: bad class ref
0000000000325498	ldrb	w8, [x2, #0x17]
000000000032549c	sxtb	w9, w8
00000000003254a0	ldp	x10, x11, [x2]
00000000003254a4	cmp	w9, #0x0
00000000003254a8	csel	x2, x10, x2, lt
00000000003254ac	csel	x3, x11, x8, lt
00000000003254b0	bl	"_objc_msgSend$dataWithBytes:length:"
00000000003254b4	mov	x29, x29
00000000003254b8	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003254bc	mov	x19, x0
00000000003254c0	mov	x0, x20
00000000003254c4	bl	__ZN12_GLOBAL__N_122UserDefaultsKeyWithKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003254c8	mov	x29, x29
00000000003254cc	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003254d0	mov	x20, x0
00000000003254d4	adrp	x8, 1723 ; 0x9e0000
00000000003254d8	ldr	x0, [x8, #0x248] ; Objc class ref: bad class ref
00000000003254dc	bl	_objc_msgSend$standardUserDefaults
00000000003254e0	mov	x29, x29
00000000003254e4	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003254e8	mov	x21, x0
00000000003254ec	mov	x2, x19
00000000003254f0	mov	x3, x20
00000000003254f4	bl	"_objc_msgSend$setObject:forKey:"
00000000003254f8	mov	x0, x21
00000000003254fc	bl	0x88970c ; symbol stub for: _objc_release
0000000000325500	mov	x0, x20
0000000000325504	bl	0x88970c ; symbol stub for: _objc_release
0000000000325508	mov	x0, x19
000000000032550c	ldp	x29, x30, [sp, #0x20]
0000000000325510	ldp	x20, x19, [sp, #0x10]
0000000000325514	ldp	x22, x21, [sp], #0x30
0000000000325518	b	0x88970c ; symbol stub for: _objc_release
000000000032551c	mov	x1, x21
0000000000325520	mov	x21, x0
0000000000325524	mov	x0, x1
0000000000325528	bl	0x88970c ; symbol stub for: _objc_release
000000000032552c	b	0x325534
0000000000325530	mov	x21, x0
0000000000325534	mov	x0, x20
0000000000325538	bl	0x88970c ; symbol stub for: _objc_release
000000000032553c	b	0x325544
0000000000325540	mov	x21, x0
0000000000325544	mov	x0, x19
0000000000325548	bl	0x88970c ; symbol stub for: _objc_release
000000000032554c	mov	x0, x21
0000000000325550	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CoreChemistryPreferencesServiceMac::WriteString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac11WriteStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
0000000000325248	stp	x22, x21, [sp, #-0x30]!
000000000032524c	stp	x20, x19, [sp, #0x10]
0000000000325250	stp	x29, x30, [sp, #0x20]
0000000000325254	add	x29, sp, #0x20
0000000000325258	mov	x20, x1
000000000032525c	adrp	x8, 1723 ; 0x9e0000
0000000000325260	ldr	x0, [x8, #0x220] ; Objc class ref: bad class ref
0000000000325264	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000325268	mov	x29, x29
000000000032526c	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000325270	mov	x19, x0
0000000000325274	mov	x0, x20
0000000000325278	bl	__ZN12_GLOBAL__N_122UserDefaultsKeyWithKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000032527c	mov	x29, x29
0000000000325280	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000325284	mov	x20, x0
0000000000325288	adrp	x8, 1723 ; 0x9e0000
000000000032528c	ldr	x0, [x8, #0x248] ; Objc class ref: bad class ref
0000000000325290	bl	_objc_msgSend$standardUserDefaults
0000000000325294	mov	x29, x29
0000000000325298	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000032529c	mov	x21, x0
00000000003252a0	mov	x2, x19
00000000003252a4	mov	x3, x20
00000000003252a8	bl	"_objc_msgSend$setObject:forKey:"
00000000003252ac	mov	x0, x21
00000000003252b0	bl	0x88970c ; symbol stub for: _objc_release
00000000003252b4	mov	x0, x20
00000000003252b8	bl	0x88970c ; symbol stub for: _objc_release
00000000003252bc	mov	x0, x19
00000000003252c0	ldp	x29, x30, [sp, #0x20]
00000000003252c4	ldp	x20, x19, [sp, #0x10]
00000000003252c8	ldp	x22, x21, [sp], #0x30
00000000003252cc	b	0x88970c ; symbol stub for: _objc_release
00000000003252d0	mov	x1, x21
00000000003252d4	mov	x21, x0
00000000003252d8	mov	x0, x1
00000000003252dc	bl	0x88970c ; symbol stub for: _objc_release
00000000003252e0	b	0x3252e8
00000000003252e4	mov	x21, x0
00000000003252e8	mov	x0, x20
00000000003252ec	bl	0x88970c ; symbol stub for: _objc_release
00000000003252f0	b	0x3252f8
00000000003252f4	mov	x21, x0
00000000003252f8	mov	x0, x19
00000000003252fc	bl	0x88970c ; symbol stub for: _objc_release
0000000000325300	mov	x0, x21
0000000000325304	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CoreChemistryPreferencesServiceMac::DeleteKey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN34CoreChemistryPreferencesServiceMac9DeleteKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000326194	stp	x22, x21, [sp, #-0x30]!
0000000000326198	stp	x20, x19, [sp, #0x10]
000000000032619c	stp	x29, x30, [sp, #0x20]
00000000003261a0	add	x29, sp, #0x20
00000000003261a4	mov	x0, x1
00000000003261a8	bl	__ZN12_GLOBAL__N_122UserDefaultsKeyWithKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003261ac	mov	x29, x29
00000000003261b0	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003261b4	mov	x19, x0
00000000003261b8	adrp	x8, 1722 ; 0x9e0000
00000000003261bc	ldr	x0, [x8, #0x248] ; Objc class ref: bad class ref
00000000003261c0	bl	_objc_msgSend$standardUserDefaults
00000000003261c4	mov	x29, x29
00000000003261c8	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003261cc	mov	x20, x0
00000000003261d0	mov	x2, x19
00000000003261d4	bl	"_objc_msgSend$removeObjectForKey:"
00000000003261d8	mov	x0, x20
00000000003261dc	bl	0x88970c ; symbol stub for: _objc_release
00000000003261e0	mov	x0, x19
00000000003261e4	ldp	x29, x30, [sp, #0x20]
00000000003261e8	ldp	x20, x19, [sp, #0x10]
00000000003261ec	ldp	x22, x21, [sp], #0x30
00000000003261f0	b	0x88970c ; symbol stub for: _objc_release
00000000003261f4	mov	x21, x0
00000000003261f8	mov	x0, x20
00000000003261fc	bl	0x88970c ; symbol stub for: _objc_release
0000000000326200	b	0x326208
0000000000326204	mov	x21, x0
0000000000326208	mov	x0, x19
000000000032620c	bl	0x88970c ; symbol stub for: _objc_release
0000000000326210	mov	x0, x21
0000000000326214	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


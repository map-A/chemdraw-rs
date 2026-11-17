# 类反汇编规范：`mstConversion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstConversion::mstConversion(MolDB_Mst&)` | 37 | Complex |
| `mstConversion::mstConversion(MolDB_Mst&)` | 1 | Trivial/Inline |
| `mstConversion::~mstConversion()` | 29 | Medium |
| `mstConversion::~mstConversion()` | 1 | Trivial/Inline |
| `mstConversion::Prepare(int, std::__1::map<mstFileType, ScreenParameters, std::__1::less<mstFileType>, std::__1::allocator<std::__1::pair<mstFileType const, ScreenParameters>>> const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccLogOrganizer*, HitList const*, ccErr**)` | 577 | Complex |
| `mstConversion::ProcessOneRecord(int)` | 105 | Complex |
| `mstConversion::PutUpgrMol(int, ccMoleculeOrReaction*, unsigned short const&, unsigned int, ccErr**)` | 150 | Complex |
| `mstConversion::Finish(bool)` | 209 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstConversion::Prepare(int, std::__1::map<mstFileType, ScreenParameters, std::__1::less<mstFileType>, std::__1::allocator<std::__1::pair<mstFileType const, ScreenParameters>>> const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccLogOrganizer*, HitList const*, ccErr**)`

- **符号原名**：`__ZN13mstConversion7PrepareEiPKNSt3__13mapI11mstFileType16ScreenParametersNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEESK_P14ccLogOrganizerPK7HitListPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：577 行

```asm
0000000000029e0c	stp	x28, x27, [sp, #-0x60]!
0000000000029e10	stp	x26, x25, [sp, #0x10]
0000000000029e14	stp	x24, x23, [sp, #0x20]
0000000000029e18	stp	x22, x21, [sp, #0x30]
0000000000029e1c	stp	x20, x19, [sp, #0x40]
0000000000029e20	stp	x29, x30, [sp, #0x50]
0000000000029e24	add	x29, sp, #0x50
0000000000029e28	mov	w9, #0x14a0
0000000000029e2c	adrp	x16, 2427 ; 0x9a4000
0000000000029e30	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000029e34	blr	x16
0000000000029e38	sub	sp, sp, #0x1, lsl #12
0000000000029e3c	sub	sp, sp, #0x4a0
0000000000029e40	mov	x23, x7
0000000000029e44	mov	x24, x6
0000000000029e48	mov	x25, x5
0000000000029e4c	stp	x3, x4, [sp]
0000000000029e50	mov	x22, x2
0000000000029e54	mov	x19, x0
0000000000029e58	adrp	x8, 2427 ; 0x9a4000
0000000000029e5c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000029e60	ldr	x8, [x8]
0000000000029e64	stur	x8, [x29, #-0x60]
0000000000029e68	strh	w1, [x0, #0xc0]
0000000000029e6c	ldr	x0, [x0]
0000000000029e70	ldr	x8, [x0]
0000000000029e74	ldr	x8, [x8, #0x70]
0000000000029e78	blr	x8
0000000000029e7c	strh	w0, [x19, #0xc2]
0000000000029e80	str	x25, [x19, #0x2918]
0000000000029e84	str	x24, [x19, #0x2920]
0000000000029e88	ldr	x0, [x19]
0000000000029e8c	ldr	x8, [x0]
0000000000029e90	ldr	x9, [x8, #0x60]
0000000000029e94	add	x27, sp, #0x80
0000000000029e98	add	x8, sp, #0x80
0000000000029e9c	blr	x9
0000000000029ea0	add	x24, x19, #0xc8
0000000000029ea4	ldrsb	w8, [x19, #0xdf]
0000000000029ea8	tbz	w8, #0x1f, 0x29eb4
0000000000029eac	ldr	x0, [x24]
0000000000029eb0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000029eb4	ldr	q0, [sp, #0x80]
0000000000029eb8	str	q0, [x24]
0000000000029ebc	ldr	x8, [sp, #0x90]
0000000000029ec0	str	x8, [x24, #0x10]
0000000000029ec4	add	x0, x19, #0xe0
0000000000029ec8	mov	x1, x24
0000000000029ecc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000029ed0	adrp	x8, 2428 ; 0x9a5000
0000000000029ed4	add	x8, x8, #0xc00
0000000000029ed8	add	x20, x8, #0x10
0000000000029edc	str	x20, [sp, #0x80]
0000000000029ee0	add	x25, x27, #0x8
0000000000029ee4	ldrsb	w8, [x19, #0xdf]
0000000000029ee8	ldr	x9, [x19, #0xc8]
0000000000029eec	cmp	w8, #0x0
0000000000029ef0	csel	x1, x9, x24, lt
0000000000029ef4	mov	w28, #0x1
0000000000029ef8	strh	w28, [sp, #0x88]
0000000000029efc	mov	w21, #0x1009
0000000000029f00	strb	wzr, [x27, x21]
0000000000029f04	add	x26, x27, #0xc09
0000000000029f08	strb	wzr, [sp, #0xc89]
0000000000029f0c	strb	wzr, [sp, #0x889]
0000000000029f10	strb	wzr, [sp, #0x489]
0000000000029f14	mov	x0, x25
0000000000029f18	bl	__ZN7DosPath4PathEPKc
0000000000029f1c	add	x0, sp, #0x68
0000000000029f20	mov	x1, x26
0000000000029f24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000029f28	str	x20, [sp, #0x80]
0000000000029f2c	ldrsb	w8, [x19, #0xdf]
0000000000029f30	ldr	x9, [x19, #0xc8]
0000000000029f34	cmp	w8, #0x0
0000000000029f38	csel	x1, x9, x24, lt
0000000000029f3c	strh	w28, [sp, #0x88]
0000000000029f40	strb	wzr, [x27, x21]
0000000000029f44	strb	wzr, [sp, #0xc89]
0000000000029f48	strb	wzr, [sp, #0x889]
0000000000029f4c	strb	wzr, [sp, #0x489]
0000000000029f50	mov	x0, x25
0000000000029f54	bl	__ZN7DosPath4PathEPKc
0000000000029f58	mov	w8, #0x1508
0000000000029f5c	add	x0, x19, x8
0000000000029f60	add	x1, sp, #0x80
0000000000029f64	bl	__ZN8FilenameaSERKS_
0000000000029f68	mov	x1, x0
0000000000029f6c	add	x0, x19, #0xf8
0000000000029f70	bl	__ZN8FilenameaSERKS_
0000000000029f74	ldrb	w8, [sp, #0x7f]
0000000000029f78	sxtb	w9, w8
0000000000029f7c	ldr	x10, [sp, #0x70]
0000000000029f80	cmp	w9, #0x0
0000000000029f84	csel	x25, x10, x8, lt
0000000000029f88	add	x1, x25, #0xa
0000000000029f8c	add	x20, sp, #0x10
0000000000029f90	add	x0, sp, #0x10
0000000000029f94	add	x2, sp, #0x50
0000000000029f98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000029f9c	ldrsb	w8, [sp, #0x27]
0000000000029fa0	ldr	x9, [sp, #0x10]
0000000000029fa4	cmp	w8, #0x0
0000000000029fa8	csel	x26, x9, x20, lt
0000000000029fac	cbz	x25, 0x29fd0
0000000000029fb0	ldrsb	w8, [sp, #0x7f]
0000000000029fb4	ldr	x9, [sp, #0x68]
0000000000029fb8	cmp	w8, #0x0
0000000000029fbc	add	x8, sp, #0x68
0000000000029fc0	csel	x1, x9, x8, lt
0000000000029fc4	mov	x0, x26
0000000000029fc8	mov	x2, x25
0000000000029fcc	bl	0x889694 ; symbol stub for: _memmove
0000000000029fd0	add	x8, x26, x25
0000000000029fd4	adrp	x9, 2284 ; 0x915000
0000000000029fd8	add	x9, x9, #0xb91 ; literal pool for: "_previous_"
0000000000029fdc	ldr	x9, [x9]
0000000000029fe0	str	x9, [x8]
0000000000029fe4	mov	w9, #0x5f73
0000000000029fe8	strh	w9, [x8, #0x8]
0000000000029fec	strb	wzr, [x8, #0xa]
0000000000029ff0	ldrh	w0, [x19, #0xc2]
0000000000029ff4	add	x20, sp, #0x50
0000000000029ff8	add	x8, sp, #0x50
0000000000029ffc	bl	__ZL17FormVersionStringt
000000000002a000	ldrb	w8, [sp, #0x67]
000000000002a004	sxtb	w9, w8
000000000002a008	ldp	x10, x11, [sp, #0x50]
000000000002a00c	cmp	w9, #0x0
000000000002a010	csel	x1, x10, x20, lt
000000000002a014	csel	x2, x11, x8, lt
000000000002a018	add	x0, sp, #0x10
000000000002a01c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000002a020	ldr	q0, [x0]
000000000002a024	ldr	x8, [x0, #0x10]
000000000002a028	str	x8, [sp, #0x90]
000000000002a02c	str	q0, [sp, #0x80]
000000000002a030	stp	xzr, xzr, [x0, #0x8]
000000000002a034	str	xzr, [x0]
000000000002a038	ldrsb	w8, [sp, #0x97]
000000000002a03c	ldr	x9, [sp, #0x80]
000000000002a040	cmp	w8, #0x0
000000000002a044	add	x8, sp, #0x80
000000000002a048	csel	x2, x9, x8, lt
000000000002a04c	add	x0, x19, #0x100
000000000002a050	mov	w1, #0x3
000000000002a054	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000002a058	ldrsb	w8, [sp, #0x97]
000000000002a05c	tbz	w8, #0x1f, 0x2a068
000000000002a060	ldr	x0, [sp, #0x80]
000000000002a064	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002a068	ldrsb	w8, [sp, #0x67]
000000000002a06c	tbz	w8, #0x1f, 0x2a078
000000000002a070	ldr	x0, [sp, #0x50]
000000000002a074	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002a078	ldrsb	w8, [sp, #0x27]
000000000002a07c	tbz	w8, #0x1f, 0x2a088
000000000002a080	ldr	x0, [sp, #0x10]
000000000002a084	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002a088	ldrb	w8, [sp, #0x7f]
000000000002a08c	sxtb	w9, w8
000000000002a090	ldr	x10, [sp, #0x70]
000000000002a094	cmp	w9, #0x0
000000000002a098	csel	x25, x10, x8, lt
000000000002a09c	add	x1, x25, #0x5
000000000002a0a0	add	x20, sp, #0x10
000000000002a0a4	add	x0, sp, #0x10
000000000002a0a8	add	x2, sp, #0x50
000000000002a0ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000002a0b0	ldrsb	w8, [sp, #0x27]
000000000002a0b4	ldr	x9, [sp, #0x10]
000000000002a0b8	cmp	w8, #0x0
000000000002a0bc	csel	x26, x9, x20, lt
000000000002a0c0	cbz	x25, 0x2a0e4
000000000002a0c4	ldrsb	w8, [sp, #0x7f]
000000000002a0c8	ldr	x9, [sp, #0x68]
000000000002a0cc	cmp	w8, #0x0
000000000002a0d0	add	x8, sp, #0x68
000000000002a0d4	csel	x1, x9, x8, lt
000000000002a0d8	mov	x0, x26
000000000002a0dc	mov	x2, x25
000000000002a0e0	bl	0x889694 ; symbol stub for: _memmove
000000000002a0e4	add	x8, x26, x25
000000000002a0e8	mov	w9, #0x745f
000000000002a0ec	movk	w9, #0x706d, lsl #16
000000000002a0f0	str	w9, [x8]
000000000002a0f4	mov	w9, #0x5f
000000000002a0f8	strh	w9, [x8, #0x4]
000000000002a0fc	ldrh	w0, [x19, #0xc0]
000000000002a100	add	x20, sp, #0x50
000000000002a104	add	x8, sp, #0x50
000000000002a108	bl	__ZL17FormVersionStringt
000000000002a10c	ldrb	w8, [sp, #0x67]
000000000002a110	sxtb	w9, w8
000000000002a114	ldp	x10, x11, [sp, #0x50]
000000000002a118	cmp	w9, #0x0
000000000002a11c	csel	x1, x10, x20, lt
000000000002a120	csel	x2, x11, x8, lt
000000000002a124	add	x0, sp, #0x10
000000000002a128	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000002a12c	ldr	q0, [x0]
000000000002a130	ldr	x8, [x0, #0x10]
000000000002a134	str	x8, [sp, #0x90]
000000000002a138	str	q0, [sp, #0x80]
000000000002a13c	stp	xzr, xzr, [x0, #0x8]
000000000002a140	str	xzr, [x0]
000000000002a144	ldrsb	w8, [sp, #0x97]
000000000002a148	ldr	x9, [sp, #0x80]
000000000002a14c	cmp	w8, #0x0
000000000002a150	add	x8, sp, #0x80
000000000002a154	csel	x2, x9, x8, lt
000000000002a158	mov	w8, #0x1510
000000000002a15c	add	x0, x19, x8
000000000002a160	mov	w1, #0x3
000000000002a164	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000002a168	ldrsb	w8, [sp, #0x97]
000000000002a16c	tbz	w8, #0x1f, 0x2a178
000000000002a170	ldr	x0, [sp, #0x80]
000000000002a174	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002a178	ldrsb	w8, [sp, #0x67]
000000000002a17c	tbz	w8, #0x1f, 0x2a188
000000000002a180	ldr	x0, [sp, #0x50]
000000000002a184	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002a188	ldrsb	w8, [sp, #0x27]
000000000002a18c	tbz	w8, #0x1f, 0x2a198
000000000002a190	ldr	x0, [sp, #0x10]
000000000002a194	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002a198	add	x1, x19, #0x101
000000000002a19c	add	x0, sp, #0x80
000000000002a1a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002a1a4	add	x0, sp, #0x80
000000000002a1a8	mov	x1, x23
000000000002a1ac	bl	__ZN9MolDB_Mst11DeleteFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr
000000000002a1b0	mov	x25, x0
000000000002a1b4	ldrsb	w8, [sp, #0x97]
000000000002a1b8	tbnz	w8, #0x1f, 0x2a1c4
000000000002a1bc	tbnz	w25, #0x0, 0x2a1d0
000000000002a1c0	b	0x2a2cc
000000000002a1c4	ldr	x0, [sp, #0x80]
000000000002a1c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002a1cc	tbz	w25, #0x0, 0x2a2cc
000000000002a1d0	ldr	x0, [x19]
000000000002a1d4	ldr	x8, [x0]
000000000002a1d8	ldr	x8, [x8, #0x30]
000000000002a1dc	blr	x8
000000000002a1e0	cbz	w0, 0x2a1f4
000000000002a1e4	ldr	x0, [x19]
000000000002a1e8	ldr	x8, [x0]
000000000002a1ec	ldr	x8, [x8, #0x28]
000000000002a1f0	blr	x8
; ... (truncated 327 instructions)
```

### `mstConversion::Finish(bool)`

- **符号原名**：`__ZN13mstConversion6FinishEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：209 行

```asm
000000000002ada4	sub	sp, sp, #0x80
000000000002ada8	stp	x22, x21, [sp, #0x50]
000000000002adac	stp	x20, x19, [sp, #0x60]
000000000002adb0	stp	x29, x30, [sp, #0x70]
000000000002adb4	add	x29, sp, #0x70
000000000002adb8	mov	x20, x1
000000000002adbc	mov	x19, x0
000000000002adc0	ldr	x21, [x0, #0x2918]
000000000002adc4	cbz	x21, 0x2ade4
000000000002adc8	ldr	x8, [x21, #0x30]
000000000002adcc	sub	x22, x8, #0x18
000000000002add0	ldursb	w8, [x8, #-0x1]
000000000002add4	tbz	w8, #0x1f, 0x2ade0
000000000002add8	ldr	x0, [x22]
000000000002addc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002ade0	str	x22, [x21, #0x30]
000000000002ade4	add	x21, x19, #0x8
000000000002ade8	mov	x0, x21
000000000002adec	bl	__ZN9MolDB_Mst26FlushAccumulatedStatisticsEv
000000000002adf0	ldr	x0, [x19, #0x2928]
000000000002adf4	bl	__ZN9MolDBLock7ReleaseEv
000000000002adf8	mov	x0, x21
000000000002adfc	bl	__ZN9MolDB_Mst5CloseEv
000000000002ae00	ldr	x0, [x19]
000000000002ae04	ldr	x8, [x0]
000000000002ae08	ldr	x8, [x8, #0x28]
000000000002ae0c	blr	x8
000000000002ae10	tbz	w20, #0x0, 0x2ae48
000000000002ae14	mov	w8, #0x1511
000000000002ae18	add	x1, x19, x8
000000000002ae1c	add	x0, sp, #0x38
000000000002ae20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002ae24	add	x0, sp, #0x38
000000000002ae28	mov	w1, #0x20
000000000002ae2c	bl	__ZN9MolDB_Mst11DeleteFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr
000000000002ae30	ldrsb	w8, [sp, #0x4f]
000000000002ae34	tbz	w8, #0x1f, 0x2ae40
000000000002ae38	ldr	x0, [sp, #0x38]
000000000002ae3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002ae40	mov	w0, #0x0
000000000002ae44	b	0x2af50
000000000002ae48	add	x1, x19, #0xc8
000000000002ae4c	ldrsb	w8, [x19, #0xdf]
000000000002ae50	tbz	w8, #0x1f, 0x2ae58
000000000002ae54	ldr	x1, [x1]
000000000002ae58	add	x0, sp, #0x38
000000000002ae5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002ae60	add	x1, x19, #0x101
000000000002ae64	add	x20, sp, #0x8
000000000002ae68	add	x0, sp, #0x8
000000000002ae6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002ae70	ldrsb	w8, [sp, #0x1f]
000000000002ae74	ldr	x9, [sp, #0x8]
000000000002ae78	cmp	w8, #0x0
000000000002ae7c	csel	x1, x9, x20, lt
000000000002ae80	add	x0, sp, #0x20
000000000002ae84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002ae88	add	x0, sp, #0x38
000000000002ae8c	add	x1, sp, #0x20
000000000002ae90	mov	w2, #0x20
000000000002ae94	bl	__ZN9MolDB_Mst11RenameFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PP5ccErr
000000000002ae98	ldrsb	w8, [sp, #0x37]
000000000002ae9c	tbz	w8, #0x1f, 0x2aea8
000000000002aea0	ldr	x0, [sp, #0x20]
000000000002aea4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002aea8	ldrsb	w8, [sp, #0x1f]
000000000002aeac	tbz	w8, #0x1f, 0x2aeb8
000000000002aeb0	ldr	x0, [sp, #0x8]
000000000002aeb4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002aeb8	ldrsb	w8, [sp, #0x4f]
000000000002aebc	tbz	w8, #0x1f, 0x2aec8
000000000002aec0	ldr	x0, [sp, #0x38]
000000000002aec4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002aec8	mov	w8, #0x1511
000000000002aecc	add	x1, x19, x8
000000000002aed0	add	x20, sp, #0x20
000000000002aed4	add	x0, sp, #0x20
000000000002aed8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002aedc	ldrsb	w8, [sp, #0x37]
000000000002aee0	ldr	x9, [sp, #0x20]
000000000002aee4	cmp	w8, #0x0
000000000002aee8	csel	x1, x9, x20, lt
000000000002aeec	add	x0, sp, #0x38
000000000002aef0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002aef4	add	x1, x19, #0xe0
000000000002aef8	ldrsb	w8, [x19, #0xf7]
000000000002aefc	tbz	w8, #0x1f, 0x2af04
000000000002af00	ldr	x1, [x1]
000000000002af04	add	x0, sp, #0x8
000000000002af08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002af0c	add	x0, sp, #0x38
000000000002af10	add	x1, sp, #0x8
000000000002af14	mov	w2, #0x20
000000000002af18	bl	__ZN9MolDB_Mst11RenameFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PP5ccErr
000000000002af1c	ldrsb	w8, [sp, #0x1f]
000000000002af20	tbz	w8, #0x1f, 0x2af2c
000000000002af24	ldr	x0, [sp, #0x8]
000000000002af28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002af2c	ldrsb	w8, [sp, #0x4f]
000000000002af30	tbz	w8, #0x1f, 0x2af3c
000000000002af34	ldr	x0, [sp, #0x38]
000000000002af38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002af3c	ldrsb	w8, [sp, #0x37]
000000000002af40	tbz	w8, #0x1f, 0x2af4c
000000000002af44	ldr	x0, [sp, #0x20]
000000000002af48	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002af4c	mov	w0, #0x1
000000000002af50	ldp	x29, x30, [sp, #0x70]
000000000002af54	ldp	x20, x19, [sp, #0x60]
000000000002af58	ldp	x22, x21, [sp, #0x50]
000000000002af5c	add	sp, sp, #0x80
000000000002af60	ret
000000000002af64	mov	x20, x1
000000000002af68	mov	x21, x0
000000000002af6c	ldrsb	w8, [sp, #0x1f]
000000000002af70	tbz	w8, #0x1f, 0x2af88
000000000002af74	ldr	x0, [sp, #0x8]
000000000002af78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002af7c	b	0x2af88
000000000002af80	mov	x20, x1
000000000002af84	mov	x21, x0
000000000002af88	ldrsb	w8, [sp, #0x4f]
000000000002af8c	tbz	w8, #0x1f, 0x2afa4
000000000002af90	ldr	x0, [sp, #0x38]
000000000002af94	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002af98	b	0x2afa4
000000000002af9c	mov	x20, x1
000000000002afa0	mov	x21, x0
000000000002afa4	ldrsb	w8, [sp, #0x37]
000000000002afa8	tbz	w8, #0x1f, 0x2b014
000000000002afac	ldr	x0, [sp, #0x20]
000000000002afb0	b	0x2b004
000000000002afb4	b	0x2b00c
000000000002afb8	mov	x20, x1
000000000002afbc	mov	x21, x0
000000000002afc0	ldrsb	w8, [sp, #0x37]
000000000002afc4	tbz	w8, #0x1f, 0x2afdc
000000000002afc8	ldr	x0, [sp, #0x20]
000000000002afcc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002afd0	b	0x2afdc
000000000002afd4	mov	x20, x1
000000000002afd8	mov	x21, x0
000000000002afdc	ldrsb	w8, [sp, #0x1f]
000000000002afe0	tbz	w8, #0x1f, 0x2aff8
000000000002afe4	ldr	x0, [sp, #0x8]
000000000002afe8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002afec	b	0x2aff8
000000000002aff0	mov	x20, x1
000000000002aff4	mov	x21, x0
000000000002aff8	ldrsb	w8, [sp, #0x4f]
000000000002affc	tbz	w8, #0x1f, 0x2b014
000000000002b000	ldr	x0, [sp, #0x38]
000000000002b004	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b008	b	0x2b014
000000000002b00c	mov	x20, x1
000000000002b010	mov	x21, x0
000000000002b014	mov	x0, x21
000000000002b018	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000002b01c	cmp	w20, #0x2
000000000002b020	b.ne	0x2b038
000000000002b024	ldr	x20, [x0, #0x10]
000000000002b028	str	xzr, [x0, #0x10]
000000000002b02c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002b030	cbnz	x20, 0x2b054
000000000002b034	b	0x2af4c
000000000002b038	mov	w0, #0x60
000000000002b03c	bl	0x889298 ; symbol stub for: __Znwm
000000000002b040	mov	x20, x0
000000000002b044	adrp	x1, 2282 ; 0x915000
000000000002b048	add	x1, x1, #0xc0c ; literal pool for: "<unkown error>"
000000000002b04c	bl	__ZN5ccErrC1EPKcz
000000000002b050	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002b054	ldr	x0, [x19, #0x2918]
000000000002b058	cbz	x0, 0x2b09c
000000000002b05c	mov	x1, x20
000000000002b060	mov	x2, #0x0
000000000002b064	mov	x3, #0x0
000000000002b068	bl	__ZN14ccLogOrganizer8MakeNoteEPK5ccErrPNS_6LevelsEPS2_
000000000002b06c	ldr	x19, [x19, #0x2918]
000000000002b070	adrp	x1, 2282 ; 0x915000
000000000002b074	add	x1, x1, #0xc1b ; literal pool for: "Operation incomplete; old files unchanged"
000000000002b078	add	x0, sp, #0x38
000000000002b07c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002b080	add	x1, sp, #0x38
000000000002b084	mov	x0, x19
000000000002b088	bl	__ZN14ccLogOrganizer8MakeNoteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000002b08c	ldrsb	w8, [sp, #0x4f]
000000000002b090	tbz	w8, #0x1f, 0x2b09c
000000000002b094	ldr	x0, [sp, #0x38]
000000000002b098	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b09c	mov	x0, x20
000000000002b0a0	bl	__ZN5ccErr5ThrowEPS_
000000000002b0a4	b	0x2ae40
000000000002b0a8	b	0x2b0cc
000000000002b0ac	mov	x19, x0
000000000002b0b0	mov	x0, x20
000000000002b0b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b0b8	b	0x2b0c0
000000000002b0bc	mov	x19, x0
000000000002b0c0	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002b0c4	b	0x2b0e0
000000000002b0c8	bl	___clang_call_terminate
000000000002b0cc	mov	x19, x0
000000000002b0d0	ldrsb	w8, [sp, #0x4f]
000000000002b0d4	tbz	w8, #0x1f, 0x2b0e0
000000000002b0d8	ldr	x0, [sp, #0x38]
000000000002b0dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b0e0	mov	x0, x19
000000000002b0e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstConversion::PutUpgrMol(int, ccMoleculeOrReaction*, unsigned short const&, unsigned int, ccErr**)`

- **符号原名**：`__ZN13mstConversion10PutUpgrMolEiP20ccMoleculeOrReactionRKtjPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：150 行

```asm
000000000002ab4c	sub	sp, sp, #0x70
000000000002ab50	stp	x26, x25, [sp, #0x20]
000000000002ab54	stp	x24, x23, [sp, #0x30]
000000000002ab58	stp	x22, x21, [sp, #0x40]
000000000002ab5c	stp	x20, x19, [sp, #0x50]
000000000002ab60	stp	x29, x30, [sp, #0x60]
000000000002ab64	add	x29, sp, #0x60
000000000002ab68	mov	x19, x5
000000000002ab6c	mov	x25, x4
000000000002ab70	mov	x24, x3
000000000002ab74	mov	x21, x2
000000000002ab78	mov	x20, x1
000000000002ab7c	mov	x23, x0
000000000002ab80	ldrh	w8, [x3]
000000000002ab84	stp	xzr, xzr, [sp, #0x8]
000000000002ab88	str	xzr, [sp, #0x18]
000000000002ab8c	ubfx	w22, w8, #12, #1
000000000002ab90	cbz	x2, 0x2abbc
000000000002ab94	ldr	x8, [x21]
000000000002ab98	ldr	x8, [x8, #0x20]
000000000002ab9c	mov	x0, x21
000000000002aba0	blr	x8
000000000002aba4	cbz	w0, 0x2abbc
000000000002aba8	ldrh	w8, [x23, #0xc2]
000000000002abac	cmp	w8, #0x9
000000000002abb0	b.hi	0x2abbc
000000000002abb4	mov	x0, x21
000000000002abb8	bl	__ZN10ccReaction20ClearReactionCentersEv
000000000002abbc	add	x26, x23, #0x8
000000000002abc0	str	xzr, [sp]
000000000002abc4	mov	x0, x26
000000000002abc8	mov	x1, x21
000000000002abcc	mov	x2, x20
000000000002abd0	mov	w3, #0x0
000000000002abd4	mov	x4, x22
000000000002abd8	mov	w5, #0x1
000000000002abdc	mov	x6, x25
000000000002abe0	mov	w7, #0x1
000000000002abe4	bl	__ZN5MolDB6PutMolEP20ccMoleculeOrReactionibbbjbPP5ccErr
000000000002abe8	mov	x1, x0
000000000002abec	cmp	w1, #0x1
000000000002abf0	b.lt	0x2ac8c
000000000002abf4	ldrsh	w8, [x24]
000000000002abf8	tbz	w8, #0x1f, 0x2ac0c
000000000002abfc	mov	x0, x26
000000000002ac00	mov	w2, #0x0
000000000002ac04	mov	w3, #0x0
000000000002ac08	bl	__ZN5MolDB9DeleteMolEibb
000000000002ac0c	mov	w19, #0x1
000000000002ac10	b	0x2ad24
000000000002ac14	b	0x2ac18
000000000002ac18	mov	x25, x1
000000000002ac1c	cmp	w25, #0x3
000000000002ac20	b.ne	0x2ac48
000000000002ac24	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000002ac28	ldr	x8, [x0]
000000000002ac2c	ldr	x8, [x8, #0x10]
000000000002ac30	blr	x8
000000000002ac34	mov	x1, x0
000000000002ac38	add	x0, sp, #0x8
000000000002ac3c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000002ac40	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002ac44	b	0x2ac8c
000000000002ac48	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000002ac4c	cmp	w25, #0x2
000000000002ac50	b.ne	0x2ac88
000000000002ac54	mov	x24, x0
000000000002ac58	ldr	x8, [x0]
000000000002ac5c	ldr	x8, [x8, #0x10]
000000000002ac60	blr	x8
000000000002ac64	mov	x1, x0
000000000002ac68	add	x0, sp, #0x8
000000000002ac6c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000002ac70	ldr	x8, [x24]
000000000002ac74	ldr	x8, [x8, #0x8]
000000000002ac78	mov	x0, x24
000000000002ac7c	blr	x8
000000000002ac80	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002ac84	b	0x2ac8c
000000000002ac88	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002ac8c	ldrb	w8, [sp, #0x1f]
000000000002ac90	sxtb	w9, w8
000000000002ac94	ldr	x10, [sp, #0x10]
000000000002ac98	cmp	w9, #0x0
000000000002ac9c	csel	x8, x10, x8, lt
000000000002aca0	cbnz	x8, 0x2acb4
000000000002aca4	adrp	x1, 2283 ; 0x915000
000000000002aca8	add	x1, x1, #0xc45 ; literal pool for: "error"
000000000002acac	add	x0, sp, #0x8
000000000002acb0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000002acb4	bl	__Z6ccGlobv
000000000002acb8	mov	x24, x0
000000000002acbc	ldrb	w25, [x0, #0x2ec]
000000000002acc0	strb	wzr, [x0, #0x2ec]
000000000002acc4	add	x0, x23, #0x8
000000000002acc8	str	xzr, [sp]
000000000002accc	mov	x1, x21
000000000002acd0	mov	x2, x20
000000000002acd4	mov	w3, #0x0
000000000002acd8	mov	x4, x22
000000000002acdc	mov	w5, #0x1
000000000002ace0	mov	w6, #0x0
000000000002ace4	mov	w7, #0x1
000000000002ace8	bl	__ZN5MolDB6PutMolEP20ccMoleculeOrReactionibbbjbPP5ccErr
000000000002acec	strb	w25, [x24, #0x2ec]
000000000002acf0	mov	w0, #0x60
000000000002acf4	bl	0x889298 ; symbol stub for: __Znwm
000000000002acf8	mov	x20, x0
000000000002acfc	add	x1, sp, #0x8
000000000002ad00	bl	__ZN5ccErrC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000002ad04	mov	x0, x19
000000000002ad08	mov	x1, x20
000000000002ad0c	bl	__Z6SetFREPP5ccErrS0_
000000000002ad10	mov	x19, x0
000000000002ad14	ldrsb	w8, [sp, #0x1f]
000000000002ad18	tbz	w8, #0x1f, 0x2ad24
000000000002ad1c	ldr	x0, [sp, #0x8]
000000000002ad20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002ad24	mov	x0, x19
000000000002ad28	ldp	x29, x30, [sp, #0x60]
000000000002ad2c	ldp	x20, x19, [sp, #0x50]
000000000002ad30	ldp	x22, x21, [sp, #0x40]
000000000002ad34	ldp	x24, x23, [sp, #0x30]
000000000002ad38	ldp	x26, x25, [sp, #0x20]
000000000002ad3c	add	sp, sp, #0x70
000000000002ad40	ret
000000000002ad44	mov	x19, x0
000000000002ad48	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002ad4c	b	0x2ad8c
000000000002ad50	b	0x2ad88
000000000002ad54	mov	x19, x0
000000000002ad58	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002ad5c	b	0x2ad8c
000000000002ad60	bl	___clang_call_terminate
000000000002ad64	mov	x19, x0
000000000002ad68	mov	x0, x20
000000000002ad6c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002ad70	b	0x2ad8c
000000000002ad74	strb	w25, [x24, #0x2ec]
000000000002ad78	b	0x2ad7c
000000000002ad7c	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000002ad80	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002ad84	b	0x2acf0
000000000002ad88	mov	x19, x0
000000000002ad8c	ldrsb	w8, [sp, #0x1f]
000000000002ad90	tbz	w8, #0x1f, 0x2ad9c
000000000002ad94	ldr	x0, [sp, #0x8]
000000000002ad98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002ad9c	mov	x0, x19
000000000002ada0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstConversion::ProcessOneRecord(int)`

- **符号原名**：`__ZN13mstConversion16ProcessOneRecordEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：105 行

```asm
000000000002a9a8	sub	sp, sp, #0xf0
000000000002a9ac	stp	x24, x23, [sp, #0xb0]
000000000002a9b0	stp	x22, x21, [sp, #0xc0]
000000000002a9b4	stp	x20, x19, [sp, #0xd0]
000000000002a9b8	stp	x29, x30, [sp, #0xe0]
000000000002a9bc	add	x29, sp, #0xe0
000000000002a9c0	mov	x19, x1
000000000002a9c4	mov	x20, x0
000000000002a9c8	ldr	x0, [x0, #0x2920]
000000000002a9cc	cbz	x0, 0x2a9dc
000000000002a9d0	mov	x1, x19
000000000002a9d4	bl	__ZNK11csSetVector8ContainsEi
000000000002a9d8	tbnz	w0, #0x0, 0x2ab20
000000000002a9dc	ldr	x0, [x20]
000000000002a9e0	mov	x1, x19
000000000002a9e4	mov	w2, #0x2
000000000002a9e8	bl	__ZNK9MolDB_Mst6GetKeyEi11mstFileType
000000000002a9ec	cbz	x0, 0x2ab20
000000000002a9f0	mov	x22, x0
000000000002a9f4	mov	x21, x0
000000000002a9f8	ldrsh	w8, [x21, #0x12]!
000000000002a9fc	tbz	w8, #0x1f, 0x2aa08
000000000002aa00	and	w8, w8, #0x7fff
000000000002aa04	strh	w8, [x21]
000000000002aa08	ldr	x8, [x20, #0x2918]
000000000002aa0c	cbz	x8, 0x2aa50
000000000002aa10	adrp	x1, 2283 ; 0x915000
000000000002aa14	add	x1, x1, #0xba2 ; literal pool for: "Mol_id %d"
000000000002aa18	add	x8, sp, #0x8
000000000002aa1c	mov	x0, x19
000000000002aa20	bl	__ZN2cs8NumToStrEiPKc
000000000002aa24	ldr	x8, [x20, #0x2918]
000000000002aa28	ldr	x8, [x8, #0x30]
000000000002aa2c	sub	x23, x8, #0x18
000000000002aa30	ldursb	w8, [x8, #-0x1]
000000000002aa34	tbz	w8, #0x1f, 0x2aa40
000000000002aa38	ldr	x0, [x23]
000000000002aa3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002aa40	ldur	q0, [sp, #0x8]
000000000002aa44	ldr	x8, [sp, #0x18]
000000000002aa48	str	x8, [x23, #0x10]
000000000002aa4c	str	q0, [x23]
000000000002aa50	stur	xzr, [x29, #-0x38]
000000000002aa54	add	x0, sp, #0x8
000000000002aa58	bl	__ZN6CdxMolC1Ev
000000000002aa5c	ldr	x0, [x20]
000000000002aa60	add	x3, sp, #0x8
000000000002aa64	sub	x4, x29, #0x3c
000000000002aa68	sub	x5, x29, #0x38
000000000002aa6c	mov	x1, x19
000000000002aa70	mov	x2, x22
000000000002aa74	bl	__ZNK9MolDB_Mst16GetMolFromMolstgEiPK6MolKeyR6CdxMolPjPP5ccErr
000000000002aa78	tbz	w0, #0x0, 0x2aaf8
000000000002aa7c	add	x0, sp, #0x8
000000000002aa80	mov	w1, #0x1
000000000002aa84	mov	x2, #0x0
000000000002aa88	mov	x3, #0x0
000000000002aa8c	bl	__ZN6CdxMol3MolEbPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
000000000002aa90	cbz	x0, 0x2aab8
000000000002aa94	add	x0, sp, #0x8
000000000002aa98	mov	w1, #0x1
000000000002aa9c	mov	x2, #0x0
000000000002aaa0	mov	x3, #0x0
000000000002aaa4	bl	__ZN6CdxMol3MolEbPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
000000000002aaa8	ldr	x8, [x0]
000000000002aaac	ldr	x8, [x8, #0x90]
000000000002aab0	mov	w1, #0x0
000000000002aab4	blr	x8
000000000002aab8	add	x0, sp, #0x8
000000000002aabc	mov	w1, #0x1
000000000002aac0	mov	x2, #0x0
000000000002aac4	mov	x3, #0x0
000000000002aac8	bl	__ZN6CdxMol3MolEbPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
000000000002aacc	mov	x2, x0
000000000002aad0	ldur	w4, [x29, #-0x3c]
000000000002aad4	sub	x5, x29, #0x38
000000000002aad8	mov	x0, x20
000000000002aadc	mov	x1, x19
000000000002aae0	mov	x3, x21
000000000002aae4	bl	__ZN13mstConversion10PutUpgrMolEiP20ccMoleculeOrReactionRKtjPP5ccErr
000000000002aae8	tbnz	w0, #0x0, 0x2ab18
000000000002aaec	adrp	x1, 2283 ; 0x915000
000000000002aaf0	add	x1, x1, #0xbdc ; literal pool for: "Structure at mol ID %ld could not be re-stored."
000000000002aaf4	b	0x2ab00
000000000002aaf8	adrp	x1, 2283 ; 0x915000
000000000002aafc	add	x1, x1, #0xbac ; literal pool for: "Structure at mol ID %ld could not be retrieved."
000000000002ab00	ldur	x0, [x29, #-0x38]
000000000002ab04	str	x19, [sp]
000000000002ab08	bl	__ZN5ccErr5ChainEPKcz
000000000002ab0c	mov	w1, #0x10
000000000002ab10	mov	w2, #0x0
000000000002ab14	bl	__Z15ccShowAndDeleteP5ccErrj10ccFlowType
000000000002ab18	add	x0, sp, #0x8
000000000002ab1c	bl	__ZN6CdxMolD1Ev
000000000002ab20	ldp	x29, x30, [sp, #0xe0]
000000000002ab24	ldp	x20, x19, [sp, #0xd0]
000000000002ab28	ldp	x22, x21, [sp, #0xc0]
000000000002ab2c	ldp	x24, x23, [sp, #0xb0]
000000000002ab30	add	sp, sp, #0xf0
000000000002ab34	ret
000000000002ab38	mov	x19, x0
000000000002ab3c	add	x0, sp, #0x8
000000000002ab40	bl	__ZN6CdxMolD1Ev
000000000002ab44	mov	x0, x19
000000000002ab48	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstConversion::mstConversion(MolDB_Mst&)`

- **符号原名**：`__ZN13mstConversionC2ER9MolDB_Mst`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000029cfc	stp	x20, x19, [sp, #-0x20]!
0000000000029d00	stp	x29, x30, [sp, #0x10]
0000000000029d04	add	x29, sp, #0x10
0000000000029d08	mov	x19, x0
0000000000029d0c	mov	w8, #0x1911
0000000000029d10	add	x20, x0, x8
0000000000029d14	str	x1, [x0], #0x8
0000000000029d18	bl	__ZN9MolDB_MstC2Ev
0000000000029d1c	str	wzr, [x19, #0xc0]
0000000000029d20	movi.2d	v0, #0000000000000000
0000000000029d24	stur	q0, [x19, #0xc8]
0000000000029d28	stur	q0, [x19, #0xd8]
0000000000029d2c	stur	q0, [x19, #0xe8]
0000000000029d30	adrp	x8, 2428 ; 0x9a5000
0000000000029d34	add	x8, x8, #0xc00
0000000000029d38	add	x8, x8, #0x10
0000000000029d3c	str	x8, [x19, #0xf8]
0000000000029d40	mov	w9, #0x1
0000000000029d44	strh	w9, [x19, #0x100]
0000000000029d48	mov	w10, #0x1101
0000000000029d4c	strb	wzr, [x19, x10]
0000000000029d50	strb	wzr, [x19, #0xd01]
0000000000029d54	strb	wzr, [x19, #0x901]
0000000000029d58	strb	wzr, [x19, #0x501]
0000000000029d5c	str	x8, [x19, #0x1508]
0000000000029d60	strh	w9, [x19, #0x1510]
0000000000029d64	strb	wzr, [x20, #0xc00]
0000000000029d68	strb	wzr, [x20, #0x800]
0000000000029d6c	strb	wzr, [x20, #0x400]
0000000000029d70	strb	wzr, [x20]
0000000000029d74	mov	w8, #0x2918
0000000000029d78	str	q0, [x19, x8]
0000000000029d7c	str	xzr, [x19, #0x2928]
0000000000029d80	mov	x0, x19
0000000000029d84	ldp	x29, x30, [sp, #0x10]
0000000000029d88	ldp	x20, x19, [sp], #0x20
0000000000029d8c	ret
```

### `mstConversion::~mstConversion()`

- **符号原名**：`__ZN13mstConversionD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000029d94	stp	x20, x19, [sp, #-0x20]!
0000000000029d98	stp	x29, x30, [sp, #0x10]
0000000000029d9c	add	x29, sp, #0x10
0000000000029da0	mov	x19, x0
0000000000029da4	ldr	x0, [x0, #0x2928]
0000000000029da8	cbz	x0, 0x29db8
0000000000029dac	ldr	x8, [x0]
0000000000029db0	ldr	x8, [x8, #0x8]
0000000000029db4	blr	x8
0000000000029db8	str	xzr, [x19, #0x2928]
0000000000029dbc	ldr	x0, [x19]
0000000000029dc0	ldr	x8, [x0]
0000000000029dc4	ldr	x8, [x8, #0x28]
0000000000029dc8	blr	x8
0000000000029dcc	ldrsb	w8, [x19, #0xf7]
0000000000029dd0	tbz	w8, #0x1f, 0x29ddc
0000000000029dd4	ldr	x0, [x19, #0xe0]
0000000000029dd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000029ddc	ldrsb	w8, [x19, #0xdf]
0000000000029de0	tbz	w8, #0x1f, 0x29dec
0000000000029de4	ldr	x0, [x19, #0xc8]
0000000000029de8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000029dec	add	x0, x19, #0x8
0000000000029df0	bl	__ZN9MolDB_MstD2Ev
0000000000029df4	mov	x0, x19
0000000000029df8	ldp	x29, x30, [sp, #0x10]
0000000000029dfc	ldp	x20, x19, [sp], #0x20
0000000000029e00	ret
0000000000029e04	bl	___clang_call_terminate
```


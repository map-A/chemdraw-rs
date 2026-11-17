# 类反汇编规范：`VersionInfo`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `VersionInfo::SCreate()` | 18 | Medium |
| `VersionInfo::~VersionInfo()` | 28 | Medium |
| `VersionInfo::VersionInfo()` | 121 | Complex |
| `VersionInfo::GetUnifiedAppName() const` | 11 | Medium |
| `VersionInfo::GetUnifiedAppLevel() const` | 31 | Medium |
| `VersionInfo::GetProgramNameW() const` | 27 | Medium |
| `VersionInfo::GetProgramNameA() const` | 118 | Complex |
| `VersionInfo::GetControlString() const` | 17 | Medium |
| `VersionInfo::GetUIConfigFolderName() const` | 47 | Complex |
| `VersionInfo::GetOutOfPlaceEditMenuText() const` | 41 | Complex |
| `VersionInfo::GetVersionedProgramName() const` | 181 | Complex |
| `VersionInfo::~VersionInfo()` | 1 | Trivial/Inline |
| `VersionInfo::~VersionInfo()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `VersionInfo::GetVersionedProgramName() const`

- **符号原名**：`__ZNK11VersionInfo23GetVersionedProgramNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：181 行

```asm
00000000004b9f60	sub	sp, sp, #0x120
00000000004b9f64	stp	x22, x21, [sp, #0xf0]
00000000004b9f68	stp	x20, x19, [sp, #0x100]
00000000004b9f6c	stp	x29, x30, [sp, #0x110]
00000000004b9f70	add	x29, sp, #0x110
00000000004b9f74	mov	x19, x0
00000000004b9f78	ldr	x8, [x0]
00000000004b9f7c	ldr	x9, [x8, #0x20]
00000000004b9f80	add	x8, sp, #0x38
00000000004b9f84	blr	x9
00000000004b9f88	add	x20, sp, #0x20
00000000004b9f8c	add	x8, sp, #0x20
00000000004b9f90	mov	x0, x19
00000000004b9f94	bl	__ZNK11VersionInfo16GetControlStringEv
00000000004b9f98	ldrb	w8, [sp, #0x37]
00000000004b9f9c	sxtb	w9, w8
00000000004b9fa0	ldp	x10, x11, [sp, #0x20]
00000000004b9fa4	cmp	w9, #0x0
00000000004b9fa8	csel	x1, x10, x20, lt
00000000004b9fac	csel	x2, x11, x8, lt
00000000004b9fb0	add	x0, sp, #0x38
00000000004b9fb4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b9fb8	ldr	q0, [x0]
00000000004b9fbc	ldr	x8, [x0, #0x10]
00000000004b9fc0	str	x8, [sp, #0x60]
00000000004b9fc4	str	q0, [sp, #0x50]
00000000004b9fc8	stp	xzr, xzr, [x0, #0x8]
00000000004b9fcc	str	xzr, [x0]
00000000004b9fd0	mov	x20, x19
00000000004b9fd4	ldr	x8, [x20, #0x50]!
00000000004b9fd8	ldrb	w9, [x20, #0x17]
00000000004b9fdc	sxtb	w10, w9
00000000004b9fe0	ldr	x11, [x20, #0x8]
00000000004b9fe4	cmp	w10, #0x0
00000000004b9fe8	csel	x1, x8, x20, lt
00000000004b9fec	csel	x2, x11, x9, lt
00000000004b9ff0	add	x0, sp, #0x50
00000000004b9ff4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b9ff8	ldr	q0, [x0]
00000000004b9ffc	ldr	x8, [x0, #0x10]
00000000004ba000	str	x8, [sp, #0x80]
00000000004ba004	str	q0, [sp, #0x70]
00000000004ba008	stp	xzr, xzr, [x0, #0x8]
00000000004ba00c	str	xzr, [x0]
00000000004ba010	add	x21, sp, #0x8
00000000004ba014	add	x8, sp, #0x8
00000000004ba018	bl	__ZNK11VersionInfo18GetUnifiedAppLevelEv
00000000004ba01c	ldrb	w8, [sp, #0x1f]
00000000004ba020	sxtb	w9, w8
00000000004ba024	ldp	x10, x11, [sp, #0x8]
00000000004ba028	cmp	w9, #0x0
00000000004ba02c	csel	x1, x10, x21, lt
00000000004ba030	csel	x2, x11, x8, lt
00000000004ba034	add	x0, sp, #0x70
00000000004ba038	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004ba03c	sub	x21, x29, #0x80
00000000004ba040	ldr	q0, [x0]
00000000004ba044	ldr	x8, [x0, #0x10]
00000000004ba048	stur	x8, [x29, #-0x70]
00000000004ba04c	str	q0, [x21]
00000000004ba050	stp	xzr, xzr, [x0, #0x8]
00000000004ba054	str	xzr, [x0]
00000000004ba058	ldrb	w8, [x19, #0x67]
00000000004ba05c	sxtb	w9, w8
00000000004ba060	ldp	x10, x11, [x19, #0x50]
00000000004ba064	cmp	w9, #0x0
00000000004ba068	csel	x1, x10, x20, lt
00000000004ba06c	csel	x2, x11, x8, lt
00000000004ba070	sub	x0, x29, #0x80
00000000004ba074	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004ba078	ldr	q0, [x0]
00000000004ba07c	ldr	x8, [x0, #0x10]
00000000004ba080	stur	x8, [x29, #-0x50]
00000000004ba084	str	q0, [x21, #0x20]
00000000004ba088	stp	xzr, xzr, [x0, #0x8]
00000000004ba08c	str	xzr, [x0]
00000000004ba090	ldr	x8, [x19, #0x20]!
00000000004ba094	ldrb	w9, [x19, #0x17]
00000000004ba098	sxtb	w10, w9
00000000004ba09c	ldr	x11, [x19, #0x8]
00000000004ba0a0	cmp	w10, #0x0
00000000004ba0a4	csel	x1, x8, x19, lt
00000000004ba0a8	csel	x2, x11, x9, lt
00000000004ba0ac	sub	x0, x29, #0x60
00000000004ba0b0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004ba0b4	ldr	q0, [x0]
00000000004ba0b8	ldr	x8, [x0, #0x10]
00000000004ba0bc	stur	x8, [x29, #-0x30]
00000000004ba0c0	str	q0, [x21, #0x40]
00000000004ba0c4	stp	xzr, xzr, [x0, #0x8]
00000000004ba0c8	str	xzr, [x0]
00000000004ba0cc	sub	x0, x29, #0x40
00000000004ba0d0	bl	__Z20UserStringFromStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004ba0d4	mov	x19, x0
00000000004ba0d8	ldursb	w8, [x29, #-0x29]
00000000004ba0dc	tbz	w8, #0x1f, 0x4ba0e8
00000000004ba0e0	ldur	x0, [x29, #-0x40]
00000000004ba0e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba0e8	ldursb	w8, [x29, #-0x49]
00000000004ba0ec	tbz	w8, #0x1f, 0x4ba0f8
00000000004ba0f0	ldur	x0, [x29, #-0x60]
00000000004ba0f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba0f8	ldursb	w8, [x29, #-0x69]
00000000004ba0fc	tbz	w8, #0x1f, 0x4ba108
00000000004ba100	ldur	x0, [x29, #-0x80]
00000000004ba104	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba108	ldrsb	w8, [sp, #0x1f]
00000000004ba10c	tbz	w8, #0x1f, 0x4ba118
00000000004ba110	ldr	x0, [sp, #0x8]
00000000004ba114	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba118	ldrsb	w8, [sp, #0x87]
00000000004ba11c	tbz	w8, #0x1f, 0x4ba128
00000000004ba120	ldr	x0, [sp, #0x70]
00000000004ba124	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba128	ldrsb	w8, [sp, #0x67]
00000000004ba12c	tbz	w8, #0x1f, 0x4ba138
00000000004ba130	ldr	x0, [sp, #0x50]
00000000004ba134	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba138	ldrsb	w8, [sp, #0x37]
00000000004ba13c	tbz	w8, #0x1f, 0x4ba148
00000000004ba140	ldr	x0, [sp, #0x20]
00000000004ba144	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba148	ldrsb	w8, [sp, #0x4f]
00000000004ba14c	tbz	w8, #0x1f, 0x4ba158
00000000004ba150	ldr	x0, [sp, #0x38]
00000000004ba154	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba158	mov	x0, x19
00000000004ba15c	ldp	x29, x30, [sp, #0x110]
00000000004ba160	ldp	x20, x19, [sp, #0x100]
00000000004ba164	ldp	x22, x21, [sp, #0xf0]
00000000004ba168	add	sp, sp, #0x120
00000000004ba16c	ret
00000000004ba170	mov	x19, x0
00000000004ba174	ldursb	w8, [x29, #-0x29]
00000000004ba178	tbz	w8, #0x1f, 0x4ba18c
00000000004ba17c	ldur	x0, [x29, #-0x40]
00000000004ba180	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba184	b	0x4ba18c
00000000004ba188	mov	x19, x0
00000000004ba18c	ldursb	w8, [x29, #-0x49]
00000000004ba190	tbz	w8, #0x1f, 0x4ba1a4
00000000004ba194	ldur	x0, [x29, #-0x60]
00000000004ba198	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba19c	b	0x4ba1a4
00000000004ba1a0	mov	x19, x0
00000000004ba1a4	ldursb	w8, [x29, #-0x69]
00000000004ba1a8	tbz	w8, #0x1f, 0x4ba1bc
00000000004ba1ac	ldur	x0, [x29, #-0x80]
00000000004ba1b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba1b4	b	0x4ba1bc
00000000004ba1b8	mov	x19, x0
00000000004ba1bc	ldrsb	w8, [sp, #0x1f]
00000000004ba1c0	tbz	w8, #0x1f, 0x4ba1d4
00000000004ba1c4	ldr	x0, [sp, #0x8]
00000000004ba1c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba1cc	b	0x4ba1d4
00000000004ba1d0	mov	x19, x0
00000000004ba1d4	ldrsb	w8, [sp, #0x87]
00000000004ba1d8	tbz	w8, #0x1f, 0x4ba1ec
00000000004ba1dc	ldr	x0, [sp, #0x70]
00000000004ba1e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba1e4	b	0x4ba1ec
00000000004ba1e8	mov	x19, x0
00000000004ba1ec	ldrsb	w8, [sp, #0x67]
00000000004ba1f0	tbz	w8, #0x1f, 0x4ba204
00000000004ba1f4	ldr	x0, [sp, #0x50]
00000000004ba1f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba1fc	b	0x4ba204
00000000004ba200	mov	x19, x0
00000000004ba204	ldrsb	w8, [sp, #0x37]
00000000004ba208	tbz	w8, #0x1f, 0x4ba21c
00000000004ba20c	ldr	x0, [sp, #0x20]
00000000004ba210	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba214	b	0x4ba21c
00000000004ba218	mov	x19, x0
00000000004ba21c	ldrsb	w8, [sp, #0x4f]
00000000004ba220	tbz	w8, #0x1f, 0x4ba22c
00000000004ba224	ldr	x0, [sp, #0x38]
00000000004ba228	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba22c	mov	x0, x19
00000000004ba230	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `VersionInfo::VersionInfo()`

- **符号原名**：`__ZN11VersionInfoC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
00000000004b98ec	sub	sp, sp, #0x90
00000000004b98f0	stp	x24, x23, [sp, #0x50]
00000000004b98f4	stp	x22, x21, [sp, #0x60]
00000000004b98f8	stp	x20, x19, [sp, #0x70]
00000000004b98fc	stp	x29, x30, [sp, #0x80]
00000000004b9900	add	x29, sp, #0x80
00000000004b9904	mov	x19, x0
00000000004b9908	adrp	x8, 449 ; 0x67a000
00000000004b990c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004b9910	ldr	x8, [x8]
00000000004b9914	stur	x8, [x29, #-0x38]
00000000004b9918	adrp	x8, 499 ; 0x6ac000
00000000004b991c	add	x8, x8, #0xf48
00000000004b9920	str	x8, [x0]
00000000004b9924	movi.2d	v0, #0000000000000000
00000000004b9928	mov	x23, x0
00000000004b992c	str	q0, [x23, #0x8]!
00000000004b9930	add	x20, x0, #0x38
00000000004b9934	stur	q0, [x0, #0x18]
00000000004b9938	stur	q0, [x0, #0x28]
00000000004b993c	adrp	x1, 347 ; 0x614000
00000000004b9940	add	x1, x1, #0xcff ; literal pool for: ""
00000000004b9944	mov	x0, x20
00000000004b9948	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b994c	add	x21, x19, #0x50
00000000004b9950	adrp	x1, 348 ; 0x615000
00000000004b9954	add	x1, x1, #0x774 ; literal pool for: " "
00000000004b9958	mov	x0, x21
00000000004b995c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b9960	adrp	x1, 349 ; 0x616000
00000000004b9964	add	x1, x1, #0x9d1 ; literal pool for: "."
00000000004b9968	add	x0, sp, #0x8
00000000004b996c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b9970	adrp	x2, 385 ; 0x63a000
00000000004b9974	add	x2, x2, #0x44b ; literal pool for: "22"
00000000004b9978	add	x0, sp, #0x8
00000000004b997c	mov	x1, #0x0
00000000004b9980	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000004b9984	ldr	q0, [x0]
00000000004b9988	ldr	x8, [x0, #0x10]
00000000004b998c	str	x8, [sp, #0x30]
00000000004b9990	str	q0, [sp, #0x20]
00000000004b9994	stp	xzr, xzr, [x0, #0x8]
00000000004b9998	str	xzr, [x0]
00000000004b999c	adrp	x1, 349 ; 0x616000
00000000004b99a0	add	x1, x1, #0xeb7 ; literal pool for: "0"
00000000004b99a4	add	x0, sp, #0x20
00000000004b99a8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004b99ac	ldp	x20, x8, [x0]
00000000004b99b0	str	x8, [sp, #0x38]
00000000004b99b4	ldur	x8, [x0, #0xf]
00000000004b99b8	stur	x8, [sp, #0x3f]
00000000004b99bc	ldrb	w21, [x0, #0x17]
00000000004b99c0	stp	xzr, xzr, [x0, #0x8]
00000000004b99c4	str	xzr, [x0]
00000000004b99c8	ldrsb	w8, [x19, #0x37]
00000000004b99cc	tbz	w8, #0x1f, 0x4b99d8
00000000004b99d0	ldr	x0, [x19, #0x20]
00000000004b99d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b99d8	ldr	x8, [sp, #0x38]
00000000004b99dc	stp	x20, x8, [x19, #0x20]
00000000004b99e0	ldur	x8, [sp, #0x3f]
00000000004b99e4	stur	x8, [x19, #0x2f]
00000000004b99e8	strb	w21, [x19, #0x37]
00000000004b99ec	ldrsb	w8, [sp, #0x37]
00000000004b99f0	tbz	w8, #0x1f, 0x4b99fc
00000000004b99f4	ldr	x0, [sp, #0x20]
00000000004b99f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b99fc	ldrsb	w8, [sp, #0x1f]
00000000004b9a00	tbz	w8, #0x1f, 0x4b9a0c
00000000004b9a04	ldr	x0, [sp, #0x8]
00000000004b9a08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9a0c	ldur	x8, [x29, #-0x38]
00000000004b9a10	adrp	x9, 449 ; 0x67a000
00000000004b9a14	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004b9a18	ldr	x9, [x9]
00000000004b9a1c	cmp	x9, x8
00000000004b9a20	b.ne	0x4b9a40
00000000004b9a24	mov	x0, x19
00000000004b9a28	ldp	x29, x30, [sp, #0x80]
00000000004b9a2c	ldp	x20, x19, [sp, #0x70]
00000000004b9a30	ldp	x22, x21, [sp, #0x60]
00000000004b9a34	ldp	x24, x23, [sp, #0x50]
00000000004b9a38	add	sp, sp, #0x90
00000000004b9a3c	ret
00000000004b9a40	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004b9a44	mov	x22, x0
00000000004b9a48	ldrsb	w8, [sp, #0x37]
00000000004b9a4c	tbz	w8, #0x1f, 0x4b9a60
00000000004b9a50	ldr	x0, [sp, #0x20]
00000000004b9a54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9a58	b	0x4b9a60
00000000004b9a5c	mov	x22, x0
00000000004b9a60	ldrsb	w8, [sp, #0x1f]
00000000004b9a64	tbz	w8, #0x1f, 0x4b9a78
00000000004b9a68	ldr	x0, [sp, #0x8]
00000000004b9a6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9a70	b	0x4b9a78
00000000004b9a74	mov	x22, x0
00000000004b9a78	ldrsb	w8, [x19, #0x67]
00000000004b9a7c	tbz	w8, #0x1f, 0x4b9a90
00000000004b9a80	ldr	x0, [x21]
00000000004b9a84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9a88	b	0x4b9a90
00000000004b9a8c	mov	x22, x0
00000000004b9a90	ldrsb	w8, [x19, #0x4f]
00000000004b9a94	tbz	w8, #0x1f, 0x4b9aa8
00000000004b9a98	ldr	x0, [x20]
00000000004b9a9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9aa0	b	0x4b9aa8
00000000004b9aa4	mov	x22, x0
00000000004b9aa8	ldrsb	w8, [x19, #0x37]
00000000004b9aac	tbz	w8, #0x1f, 0x4b9ab8
00000000004b9ab0	ldr	x0, [x19, #0x20]
00000000004b9ab4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9ab8	ldrsb	w8, [x19, #0x1f]
00000000004b9abc	tbz	w8, #0x1f, 0x4b9ac8
00000000004b9ac0	ldr	x0, [x23]
00000000004b9ac4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9ac8	mov	x0, x22
00000000004b9acc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `VersionInfo::GetProgramNameA() const`

- **符号原名**：`__ZNK11VersionInfo15GetProgramNameAEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：118 行

```asm
00000000004b9be4	sub	sp, sp, #0xc0
00000000004b9be8	stp	x22, x21, [sp, #0x90]
00000000004b9bec	stp	x20, x19, [sp, #0xa0]
00000000004b9bf0	stp	x29, x30, [sp, #0xb0]
00000000004b9bf4	add	x29, sp, #0xb0
00000000004b9bf8	mov	x20, x0
00000000004b9bfc	mov	x19, x8
00000000004b9c00	ldr	x8, [x0]
00000000004b9c04	ldr	x9, [x8, #0x20]
00000000004b9c08	add	x8, sp, #0x38
00000000004b9c0c	blr	x9
00000000004b9c10	mov	x8, x20
00000000004b9c14	ldr	x9, [x8, #0x50]!
00000000004b9c18	ldrb	w10, [x8, #0x17]
00000000004b9c1c	sxtb	w11, w10
00000000004b9c20	ldr	x12, [x8, #0x8]
00000000004b9c24	cmp	w11, #0x0
00000000004b9c28	csel	x1, x9, x8, lt
00000000004b9c2c	csel	x2, x12, x10, lt
00000000004b9c30	add	x0, sp, #0x38
00000000004b9c34	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b9c38	ldr	q0, [x0]
00000000004b9c3c	ldr	x8, [x0, #0x10]
00000000004b9c40	str	x8, [sp, #0x60]
00000000004b9c44	str	q0, [sp, #0x50]
00000000004b9c48	stp	xzr, xzr, [x0, #0x8]
00000000004b9c4c	str	xzr, [x0]
00000000004b9c50	add	x21, sp, #0x20
00000000004b9c54	add	x8, sp, #0x20
00000000004b9c58	bl	__ZNK11VersionInfo18GetUnifiedAppLevelEv
00000000004b9c5c	ldrb	w8, [sp, #0x37]
00000000004b9c60	sxtb	w9, w8
00000000004b9c64	ldp	x10, x11, [sp, #0x20]
00000000004b9c68	cmp	w9, #0x0
00000000004b9c6c	csel	x1, x10, x21, lt
00000000004b9c70	csel	x2, x11, x8, lt
00000000004b9c74	add	x0, sp, #0x50
00000000004b9c78	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b9c7c	ldr	q0, [x0]
00000000004b9c80	ldr	x8, [x0, #0x10]
00000000004b9c84	stur	x8, [x29, #-0x30]
00000000004b9c88	stur	q0, [x29, #-0x40]
00000000004b9c8c	stp	xzr, xzr, [x0, #0x8]
00000000004b9c90	str	xzr, [x0]
00000000004b9c94	add	x21, sp, #0x8
00000000004b9c98	add	x8, sp, #0x8
00000000004b9c9c	mov	x0, x20
00000000004b9ca0	bl	__ZNK11VersionInfo16GetControlStringEv
00000000004b9ca4	ldrb	w8, [sp, #0x1f]
00000000004b9ca8	sxtb	w9, w8
00000000004b9cac	ldp	x10, x11, [sp, #0x8]
00000000004b9cb0	cmp	w9, #0x0
00000000004b9cb4	csel	x1, x10, x21, lt
00000000004b9cb8	csel	x2, x11, x8, lt
00000000004b9cbc	sub	x0, x29, #0x40
00000000004b9cc0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b9cc4	ldr	q0, [x0]
00000000004b9cc8	str	q0, [x19]
00000000004b9ccc	ldr	x8, [x0, #0x10]
00000000004b9cd0	str	x8, [x19, #0x10]
00000000004b9cd4	stp	xzr, xzr, [x0, #0x8]
00000000004b9cd8	str	xzr, [x0]
00000000004b9cdc	ldrsb	w8, [sp, #0x1f]
00000000004b9ce0	tbz	w8, #0x1f, 0x4b9cec
00000000004b9ce4	ldr	x0, [sp, #0x8]
00000000004b9ce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9cec	ldursb	w8, [x29, #-0x29]
00000000004b9cf0	tbz	w8, #0x1f, 0x4b9cfc
00000000004b9cf4	ldur	x0, [x29, #-0x40]
00000000004b9cf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9cfc	ldrsb	w8, [sp, #0x37]
00000000004b9d00	tbz	w8, #0x1f, 0x4b9d0c
00000000004b9d04	ldr	x0, [sp, #0x20]
00000000004b9d08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9d0c	ldrsb	w8, [sp, #0x67]
00000000004b9d10	tbz	w8, #0x1f, 0x4b9d1c
00000000004b9d14	ldr	x0, [sp, #0x50]
00000000004b9d18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9d1c	ldrsb	w8, [sp, #0x4f]
00000000004b9d20	tbz	w8, #0x1f, 0x4b9d2c
00000000004b9d24	ldr	x0, [sp, #0x38]
00000000004b9d28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9d2c	ldp	x29, x30, [sp, #0xb0]
00000000004b9d30	ldp	x20, x19, [sp, #0xa0]
00000000004b9d34	ldp	x22, x21, [sp, #0x90]
00000000004b9d38	add	sp, sp, #0xc0
00000000004b9d3c	ret
00000000004b9d40	mov	x19, x0
00000000004b9d44	ldrsb	w8, [sp, #0x1f]
00000000004b9d48	tbz	w8, #0x1f, 0x4b9d5c
00000000004b9d4c	ldr	x0, [sp, #0x8]
00000000004b9d50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9d54	b	0x4b9d5c
00000000004b9d58	mov	x19, x0
00000000004b9d5c	ldursb	w8, [x29, #-0x29]
00000000004b9d60	tbz	w8, #0x1f, 0x4b9d74
00000000004b9d64	ldur	x0, [x29, #-0x40]
00000000004b9d68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9d6c	b	0x4b9d74
00000000004b9d70	mov	x19, x0
00000000004b9d74	ldrsb	w8, [sp, #0x37]
00000000004b9d78	tbz	w8, #0x1f, 0x4b9d8c
00000000004b9d7c	ldr	x0, [sp, #0x20]
00000000004b9d80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9d84	b	0x4b9d8c
00000000004b9d88	mov	x19, x0
00000000004b9d8c	ldrsb	w8, [sp, #0x67]
00000000004b9d90	tbz	w8, #0x1f, 0x4b9da4
00000000004b9d94	ldr	x0, [sp, #0x50]
00000000004b9d98	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9d9c	b	0x4b9da4
00000000004b9da0	mov	x19, x0
00000000004b9da4	ldrsb	w8, [sp, #0x4f]
00000000004b9da8	tbz	w8, #0x1f, 0x4b9db4
00000000004b9dac	ldr	x0, [sp, #0x38]
00000000004b9db0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9db4	mov	x0, x19
00000000004b9db8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `VersionInfo::GetUIConfigFolderName() const`

- **符号原名**：`__ZNK11VersionInfo21GetUIConfigFolderNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000004b9e00	sub	sp, sp, #0x50
00000000004b9e04	stp	x22, x21, [sp, #0x20]
00000000004b9e08	stp	x20, x19, [sp, #0x30]
00000000004b9e0c	stp	x29, x30, [sp, #0x40]
00000000004b9e10	add	x29, sp, #0x40
00000000004b9e14	mov	x20, x0
00000000004b9e18	mov	x19, x8
00000000004b9e1c	add	x8, sp, #0x8
00000000004b9e20	bl	__ZNK11VersionInfo16GetControlStringEv
00000000004b9e24	ldrsb	w8, [sp, #0x1f]
00000000004b9e28	tbnz	w8, #0x1f, 0x4b9e88
00000000004b9e2c	cbz	w8, 0x4b9e94
00000000004b9e30	bl	__ZN17LocatableServiceTI16LicensingServiceE10GetServiceEv
00000000004b9e34	ldr	x8, [x0]
00000000004b9e38	ldr	x8, [x8, #0x18]
00000000004b9e3c	blr	x8
00000000004b9e40	cbz	w0, 0x4b9e74
00000000004b9e44	bl	__ZN17LocatableServiceTI16LicensingServiceE10GetServiceEv
00000000004b9e48	ldr	x8, [x0]
00000000004b9e4c	ldr	x8, [x8, #0x38]
00000000004b9e50	blr	x8
00000000004b9e54	ldr	x8, [x0]
00000000004b9e58	ldr	x8, [x8, #0x40]
00000000004b9e5c	blr	x8
00000000004b9e60	cmp	w0, #0x1
00000000004b9e64	b.ne	0x4b9e74
00000000004b9e68	adrp	x1, 385 ; 0x63a000
00000000004b9e6c	add	x1, x1, #0x461 ; literal pool for: "ChemDraw Plugin Prime"
00000000004b9e70	b	0x4b9e7c
00000000004b9e74	adrp	x1, 364 ; 0x625000
00000000004b9e78	add	x1, x1, #0xc1b ; literal pool for: "ChemDraw Plugin"
00000000004b9e7c	mov	x0, x19
00000000004b9e80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b9e84	b	0x4b9ea8
00000000004b9e88	ldp	x0, x21, [sp, #0x8]
00000000004b9e8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9e90	cbnz	x21, 0x4b9e30
00000000004b9e94	ldr	x8, [x20]
00000000004b9e98	ldr	x9, [x8, #0x10]
00000000004b9e9c	mov	x8, x19
00000000004b9ea0	mov	x0, x20
00000000004b9ea4	blr	x9
00000000004b9ea8	ldp	x29, x30, [sp, #0x40]
00000000004b9eac	ldp	x20, x19, [sp, #0x30]
00000000004b9eb0	ldp	x22, x21, [sp, #0x20]
00000000004b9eb4	add	sp, sp, #0x50
00000000004b9eb8	ret
```

### `VersionInfo::GetOutOfPlaceEditMenuText() const`

- **符号原名**：`__ZNK11VersionInfo25GetOutOfPlaceEditMenuTextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000004b9ebc	sub	sp, sp, #0x40
00000000004b9ec0	stp	x20, x19, [sp, #0x20]
00000000004b9ec4	stp	x29, x30, [sp, #0x30]
00000000004b9ec8	add	x29, sp, #0x30
00000000004b9ecc	mov	x20, x0
00000000004b9ed0	mov	x19, x8
00000000004b9ed4	add	x1, x0, #0x50
00000000004b9ed8	adrp	x0, 385 ; 0x63a000
00000000004b9edc	add	x0, x0, #0x477 ; literal pool for: "Edit &In"
00000000004b9ee0	add	x8, sp, #0x8
00000000004b9ee4	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000004b9ee8	ldr	x8, [x20, #0x8]!
00000000004b9eec	ldrb	w9, [x20, #0x17]
00000000004b9ef0	sxtb	w10, w9
00000000004b9ef4	ldr	x11, [x20, #0x8]
00000000004b9ef8	cmp	w10, #0x0
00000000004b9efc	csel	x1, x8, x20, lt
00000000004b9f00	csel	x2, x11, x9, lt
00000000004b9f04	add	x0, sp, #0x8
00000000004b9f08	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b9f0c	ldr	q0, [x0]
00000000004b9f10	str	q0, [x19]
00000000004b9f14	ldr	x8, [x0, #0x10]
00000000004b9f18	str	x8, [x19, #0x10]
00000000004b9f1c	stp	xzr, xzr, [x0, #0x8]
00000000004b9f20	str	xzr, [x0]
00000000004b9f24	ldrsb	w8, [sp, #0x1f]
00000000004b9f28	tbz	w8, #0x1f, 0x4b9f34
00000000004b9f2c	ldr	x0, [sp, #0x8]
00000000004b9f30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9f34	ldp	x29, x30, [sp, #0x30]
00000000004b9f38	ldp	x20, x19, [sp, #0x20]
00000000004b9f3c	add	sp, sp, #0x40
00000000004b9f40	ret
00000000004b9f44	mov	x19, x0
00000000004b9f48	ldrsb	w8, [sp, #0x1f]
00000000004b9f4c	tbz	w8, #0x1f, 0x4b9f58
00000000004b9f50	ldr	x0, [sp, #0x8]
00000000004b9f54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9f58	mov	x0, x19
00000000004b9f5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `VersionInfo::GetUnifiedAppLevel() const`

- **符号原名**：`__ZNK11VersionInfo18GetUnifiedAppLevelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000004b9afc	stp	x20, x19, [sp, #-0x20]!
00000000004b9b00	stp	x29, x30, [sp, #0x10]
00000000004b9b04	add	x29, sp, #0x10
00000000004b9b08	mov	x19, x8
00000000004b9b0c	bl	__ZN17LocatableServiceTI16LicensingServiceE10GetServiceEv
00000000004b9b10	ldr	x8, [x0]
00000000004b9b14	ldr	x8, [x8, #0x18]
00000000004b9b18	blr	x8
00000000004b9b1c	adrp	x20, 364 ; 0x625000
00000000004b9b20	add	x20, x20, #0xbdd ; literal pool for: "Viewer"
00000000004b9b24	cbz	w0, 0x4b9b64
00000000004b9b28	bl	__ZN17LocatableServiceTI16LicensingServiceE10GetServiceEv
00000000004b9b2c	ldr	x8, [x0]
00000000004b9b30	ldr	x8, [x8, #0x38]
00000000004b9b34	blr	x8
00000000004b9b38	ldr	x8, [x0]
00000000004b9b3c	ldr	x8, [x8, #0x40]
00000000004b9b40	blr	x8
00000000004b9b44	adrp	x8, 385 ; 0x63a000
00000000004b9b48	add	x8, x8, #0x44e ; literal pool for: "Professional"
00000000004b9b4c	adrp	x9, 385 ; 0x63a000
00000000004b9b50	add	x9, x9, #0x45b ; literal pool for: "Prime"
00000000004b9b54	cmp	w0, #0x1
00000000004b9b58	csel	x8, x9, x8, eq
00000000004b9b5c	cmp	w0, #0x0
00000000004b9b60	csel	x20, x20, x8, eq
00000000004b9b64	mov	x0, x19
00000000004b9b68	mov	x1, x20
00000000004b9b6c	ldp	x29, x30, [sp, #0x10]
00000000004b9b70	ldp	x20, x19, [sp], #0x20
00000000004b9b74	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `VersionInfo::~VersionInfo()`

- **符号原名**：`__ZN11VersionInfoD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000009a2e4	stp	x20, x19, [sp, #-0x20]!
000000000009a2e8	stp	x29, x30, [sp, #0x10]
000000000009a2ec	add	x29, sp, #0x10
000000000009a2f0	mov	x19, x0
000000000009a2f4	adrp	x8, 1554 ; 0x6ac000
000000000009a2f8	add	x8, x8, #0xf38
000000000009a2fc	add	x8, x8, #0x10
000000000009a300	str	x8, [x0]
000000000009a304	ldrsb	w8, [x0, #0x67]
000000000009a308	tbz	w8, #0x1f, 0x9a314
000000000009a30c	ldr	x0, [x19, #0x50]
000000000009a310	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009a314	ldrsb	w8, [x19, #0x4f]
000000000009a318	tbz	w8, #0x1f, 0x9a324
000000000009a31c	ldr	x0, [x19, #0x38]
000000000009a320	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009a324	ldrsb	w8, [x19, #0x37]
000000000009a328	tbz	w8, #0x1f, 0x9a334
000000000009a32c	ldr	x0, [x19, #0x20]
000000000009a330	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009a334	ldrsb	w8, [x19, #0x1f]
000000000009a338	tbz	w8, #0x1f, 0x9a344
000000000009a33c	ldr	x0, [x19, #0x8]
000000000009a340	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009a344	mov	x0, x19
000000000009a348	ldp	x29, x30, [sp, #0x10]
000000000009a34c	ldp	x20, x19, [sp], #0x20
000000000009a350	ret
```

### `VersionInfo::GetProgramNameW() const`

- **符号原名**：`__ZNK11VersionInfo15GetProgramNameWEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000004b9b78	sub	sp, sp, #0x40
00000000004b9b7c	stp	x20, x19, [sp, #0x20]
00000000004b9b80	stp	x29, x30, [sp, #0x30]
00000000004b9b84	add	x29, sp, #0x30
00000000004b9b88	ldr	x8, [x0]
00000000004b9b8c	ldr	x9, [x8, #0x10]
00000000004b9b90	add	x8, sp, #0x8
00000000004b9b94	blr	x9
00000000004b9b98	add	x0, sp, #0x8
00000000004b9b9c	bl	__Z20UserStringFromStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004b9ba0	mov	x19, x0
00000000004b9ba4	ldrsb	w8, [sp, #0x1f]
00000000004b9ba8	tbz	w8, #0x1f, 0x4b9bb4
00000000004b9bac	ldr	x0, [sp, #0x8]
00000000004b9bb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9bb4	mov	x0, x19
00000000004b9bb8	ldp	x29, x30, [sp, #0x30]
00000000004b9bbc	ldp	x20, x19, [sp, #0x20]
00000000004b9bc0	add	sp, sp, #0x40
00000000004b9bc4	ret
00000000004b9bc8	mov	x19, x0
00000000004b9bcc	ldrsb	w8, [sp, #0x1f]
00000000004b9bd0	tbz	w8, #0x1f, 0x4b9bdc
00000000004b9bd4	ldr	x0, [sp, #0x8]
00000000004b9bd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b9bdc	mov	x0, x19
00000000004b9be0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `VersionInfo::SCreate()`

- **符号原名**：`__ZN11VersionInfo7SCreateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000009a208	stp	x20, x19, [sp, #-0x20]!
000000000009a20c	stp	x29, x30, [sp, #0x10]
000000000009a210	add	x29, sp, #0x10
000000000009a214	mov	x19, x8
000000000009a218	mov	w0, #0x68
000000000009a21c	bl	0x5759bc ; symbol stub for: __Znwm
000000000009a220	mov	x20, x0
000000000009a224	bl	__ZN14VersionInfoMacC2Ev
000000000009a228	mov	x0, x19
000000000009a22c	mov	x1, x20
000000000009a230	ldp	x29, x30, [sp, #0x10]
000000000009a234	ldp	x20, x19, [sp], #0x20
000000000009a238	b	__ZN5boost10shared_ptrI11VersionInfoEC2I14VersionInfoMacEEPT_
000000000009a23c	mov	x19, x0
000000000009a240	mov	x0, x20
000000000009a244	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009a248	mov	x0, x19
000000000009a24c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `VersionInfo::GetControlString() const`

- **符号原名**：`__ZNK11VersionInfo16GetControlStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000004b9dbc	add	x1, x0, #0x38
00000000004b9dc0	ldrsb	w9, [x0, #0x4f]
00000000004b9dc4	tbnz	w9, #0x1f, 0x4b9de0
00000000004b9dc8	cbnz	w9, 0x4b9de8
00000000004b9dcc	ldr	q0, [x1]
00000000004b9dd0	str	q0, [x8]
00000000004b9dd4	ldr	x9, [x1, #0x10]
00000000004b9dd8	str	x9, [x8, #0x10]
00000000004b9ddc	ret
00000000004b9de0	ldr	x9, [x0, #0x40]
00000000004b9de4	cbz	x9, 0x4b9df0
00000000004b9de8	add	x0, x0, #0x50
00000000004b9dec	b	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000004b9df0	ldr	x1, [x1]
00000000004b9df4	mov	x0, x8
00000000004b9df8	mov	x2, #0x0
00000000004b9dfc	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `VersionInfo::GetUnifiedAppName() const`

- **符号原名**：`__ZNK11VersionInfo17GetUnifiedAppNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000004b9ad0	ldrsb	w9, [x0, #0x1f]
00000000004b9ad4	tbnz	w9, #0x1f, 0x4b9af0
00000000004b9ad8	add	x9, x0, #0x8
00000000004b9adc	ldr	q0, [x9]
00000000004b9ae0	str	q0, [x8]
00000000004b9ae4	ldr	x9, [x9, #0x10]
00000000004b9ae8	str	x9, [x8, #0x10]
00000000004b9aec	ret
00000000004b9af0	ldp	x1, x2, [x0, #0x8]
00000000004b9af4	mov	x0, x8
00000000004b9af8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```


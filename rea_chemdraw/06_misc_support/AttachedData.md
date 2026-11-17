# 类反汇编规范：`AttachedData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AttachedData::~AttachedData()` | 20 | Medium |
| `AttachedData::GetDisplayText() const` | 175 | Complex |
| `AttachedData::SetChemicallySignificant(bool)` | 2 | Trivial/Inline |
| `AttachedData::IsChemicallySignificant() const` | 2 | Trivial/Inline |
| `AttachedData::SetFieldData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `AttachedData::SetFieldName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `AttachedData::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `AttachedData::SetSearchOperatorIndex(int)` | 2 | Trivial/Inline |
| `AttachedData::SetTagPositionIndex(int)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AttachedData::GetDisplayText() const`

- **符号原名**：`__ZNK12AttachedData14GetDisplayTextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：175 行

```asm
00000000002a1e48	sub	sp, sp, #0x90
00000000002a1e4c	stp	x24, x23, [sp, #0x50]
00000000002a1e50	stp	x22, x21, [sp, #0x60]
00000000002a1e54	stp	x20, x19, [sp, #0x70]
00000000002a1e58	stp	x29, x30, [sp, #0x80]
00000000002a1e5c	add	x29, sp, #0x80
00000000002a1e60	mov	x20, x0
00000000002a1e64	mov	x19, x8
00000000002a1e68	adrp	x8, 985 ; 0x67a000
00000000002a1e6c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002a1e70	ldr	x8, [x8]
00000000002a1e74	stur	x8, [x29, #-0x38]
00000000002a1e78	ldrsb	w8, [x0, #0x57]
00000000002a1e7c	tbnz	w8, #0x1f, 0x2a1e98
00000000002a1e80	add	x8, x20, #0x40
00000000002a1e84	ldr	q0, [x8]
00000000002a1e88	str	q0, [x19]
00000000002a1e8c	ldr	x8, [x8, #0x10]
00000000002a1e90	str	x8, [x19, #0x10]
00000000002a1e94	b	0x2a1ea4
00000000002a1e98	ldp	x1, x2, [x20, #0x40]
00000000002a1e9c	mov	x0, x19
00000000002a1ea0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002a1ea4	ldr	w0, [x20, #0x8]
00000000002a1ea8	cmp	w0, #0x1
00000000002a1eac	b.lt	0x2a1f6c
00000000002a1eb0	add	x8, sp, #0x20
00000000002a1eb4	bl	0x573fd0 ; symbol stub for: __ZN21CDXAttachedDataHelper24GetSearchOperatorByIndexEi
00000000002a1eb8	adrp	x1, 884 ; 0x615000
00000000002a1ebc	add	x1, x1, #0x774 ; literal pool for: " "
00000000002a1ec0	add	x0, sp, #0x20
00000000002a1ec4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002a1ec8	ldr	q0, [x0]
00000000002a1ecc	ldr	x8, [x0, #0x10]
00000000002a1ed0	str	x8, [sp, #0x10]
00000000002a1ed4	str	q0, [sp]
00000000002a1ed8	stp	xzr, xzr, [x0, #0x8]
00000000002a1edc	str	xzr, [x0]
00000000002a1ee0	ldrb	w8, [x19, #0x17]
00000000002a1ee4	sxtb	w9, w8
00000000002a1ee8	ldr	x10, [x19]
00000000002a1eec	mov	x21, x19
00000000002a1ef0	ldr	x11, [x21, #0x8]!
00000000002a1ef4	cmp	w9, #0x0
00000000002a1ef8	csel	x1, x10, x19, lt
00000000002a1efc	csel	x2, x11, x8, lt
00000000002a1f00	mov	x0, sp
00000000002a1f04	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002a1f08	ldp	x22, x8, [x0]
00000000002a1f0c	str	x8, [sp, #0x38]
00000000002a1f10	ldur	x8, [x0, #0xf]
00000000002a1f14	stur	x8, [sp, #0x3f]
00000000002a1f18	ldrb	w23, [x0, #0x17]
00000000002a1f1c	stp	xzr, xzr, [x0, #0x8]
00000000002a1f20	str	xzr, [x0]
00000000002a1f24	ldrsb	w8, [x19, #0x17]
00000000002a1f28	tbz	w8, #0x1f, 0x2a1f34
00000000002a1f2c	ldr	x0, [x19]
00000000002a1f30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a1f34	str	x22, [x19]
00000000002a1f38	ldr	x8, [sp, #0x38]
00000000002a1f3c	str	x8, [x21]
00000000002a1f40	ldur	x8, [sp, #0x3f]
00000000002a1f44	stur	x8, [x21, #0x7]
00000000002a1f48	strb	w23, [x19, #0x17]
00000000002a1f4c	ldrsb	w8, [sp, #0x17]
00000000002a1f50	tbz	w8, #0x1f, 0x2a1f5c
00000000002a1f54	ldr	x0, [sp]
00000000002a1f58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a1f5c	ldrsb	w8, [sp, #0x37]
00000000002a1f60	tbz	w8, #0x1f, 0x2a1f6c
00000000002a1f64	ldr	x0, [sp, #0x20]
00000000002a1f68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a1f6c	ldrsb	w9, [x20, #0x27]
00000000002a1f70	and	x8, x9, #0xff
00000000002a1f74	tbnz	w9, #0x1f, 0x2a1f84
00000000002a1f78	mov	x9, x8
00000000002a1f7c	cbnz	x9, 0x2a1f8c
00000000002a1f80	b	0x2a206c
00000000002a1f84	ldr	x9, [x20, #0x18]
00000000002a1f88	cbz	x9, 0x2a206c
00000000002a1f8c	sxtb	w9, w8
00000000002a1f90	ldr	x10, [x20, #0x18]
00000000002a1f94	cmp	w9, #0x0
00000000002a1f98	csel	x21, x10, x8, lt
00000000002a1f9c	add	x1, x21, #0x3
00000000002a1fa0	mov	x22, sp
00000000002a1fa4	mov	x0, sp
00000000002a1fa8	add	x2, sp, #0x38
00000000002a1fac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000002a1fb0	ldrsb	w8, [sp, #0x17]
00000000002a1fb4	ldr	x9, [sp]
00000000002a1fb8	cmp	w8, #0x0
00000000002a1fbc	csel	x22, x9, x22, lt
00000000002a1fc0	cbz	x21, 0x2a1fe4
00000000002a1fc4	add	x8, x20, #0x10
00000000002a1fc8	ldrsb	w9, [x20, #0x27]
00000000002a1fcc	ldr	x10, [x20, #0x10]
00000000002a1fd0	cmp	w9, #0x0
00000000002a1fd4	csel	x1, x10, x8, lt
00000000002a1fd8	mov	x0, x22
00000000002a1fdc	mov	x2, x21
00000000002a1fe0	bl	0x575e9c ; symbol stub for: _memmove
00000000002a1fe4	mov	w8, #0x3d20
00000000002a1fe8	movk	w8, #0x20, lsl #16
00000000002a1fec	str	w8, [x22, x21]
00000000002a1ff0	ldrb	w8, [x19, #0x17]
00000000002a1ff4	sxtb	w9, w8
00000000002a1ff8	ldr	x10, [x19]
00000000002a1ffc	mov	x20, x19
00000000002a2000	ldr	x11, [x20, #0x8]!
00000000002a2004	cmp	w9, #0x0
00000000002a2008	csel	x1, x10, x19, lt
00000000002a200c	csel	x2, x11, x8, lt
00000000002a2010	mov	x0, sp
00000000002a2014	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002a2018	ldp	x21, x8, [x0]
00000000002a201c	str	x8, [sp, #0x20]
00000000002a2020	ldur	x8, [x0, #0xf]
00000000002a2024	stur	x8, [sp, #0x27]
00000000002a2028	ldrb	w22, [x0, #0x17]
00000000002a202c	stp	xzr, xzr, [x0, #0x8]
00000000002a2030	str	xzr, [x0]
00000000002a2034	ldrsb	w8, [x19, #0x17]
00000000002a2038	tbz	w8, #0x1f, 0x2a2044
00000000002a203c	ldr	x0, [x19]
00000000002a2040	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a2044	str	x21, [x19]
00000000002a2048	ldr	x8, [sp, #0x20]
00000000002a204c	str	x8, [x20]
00000000002a2050	ldur	x8, [sp, #0x27]
00000000002a2054	stur	x8, [x20, #0x7]
00000000002a2058	strb	w22, [x19, #0x17]
00000000002a205c	ldrsb	w8, [sp, #0x17]
00000000002a2060	tbz	w8, #0x1f, 0x2a206c
00000000002a2064	ldr	x0, [sp]
00000000002a2068	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a206c	ldur	x8, [x29, #-0x38]
00000000002a2070	adrp	x9, 984 ; 0x67a000
00000000002a2074	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002a2078	ldr	x9, [x9]
00000000002a207c	cmp	x9, x8
00000000002a2080	b.ne	0x2a209c
00000000002a2084	ldp	x29, x30, [sp, #0x80]
00000000002a2088	ldp	x20, x19, [sp, #0x70]
00000000002a208c	ldp	x22, x21, [sp, #0x60]
00000000002a2090	ldp	x24, x23, [sp, #0x50]
00000000002a2094	add	sp, sp, #0x90
00000000002a2098	ret
00000000002a209c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002a20a0	mov	x20, x0
00000000002a20a4	ldrsb	w8, [sp, #0x17]
00000000002a20a8	tbz	w8, #0x1f, 0x2a20ec
00000000002a20ac	ldr	x0, [sp]
00000000002a20b0	b	0x2a20e0
00000000002a20b4	b	0x2a20e8
00000000002a20b8	mov	x20, x0
00000000002a20bc	ldrsb	w8, [sp, #0x17]
00000000002a20c0	tbz	w8, #0x1f, 0x2a20d4
00000000002a20c4	ldr	x0, [sp]
00000000002a20c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a20cc	b	0x2a20d4
00000000002a20d0	mov	x20, x0
00000000002a20d4	ldrsb	w8, [sp, #0x37]
00000000002a20d8	tbz	w8, #0x1f, 0x2a20ec
00000000002a20dc	ldr	x0, [sp, #0x20]
00000000002a20e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a20e4	b	0x2a20ec
00000000002a20e8	mov	x20, x0
00000000002a20ec	ldrsb	w8, [x19, #0x17]
00000000002a20f0	tbz	w8, #0x1f, 0x2a20fc
00000000002a20f4	ldr	x0, [x19]
00000000002a20f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a20fc	mov	x0, x20
00000000002a2100	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachedData::~AttachedData()`

- **符号原名**：`__ZN12AttachedDataD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000000e4120	stp	x20, x19, [sp, #-0x20]!
00000000000e4124	stp	x29, x30, [sp, #0x10]
00000000000e4128	add	x29, sp, #0x10
00000000000e412c	mov	x19, x0
00000000000e4130	ldrsb	w8, [x0, #0x57]
00000000000e4134	tbz	w8, #0x1f, 0xe4140
00000000000e4138	ldr	x0, [x19, #0x40]
00000000000e413c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e4140	ldrsb	w8, [x19, #0x3f]
00000000000e4144	tbz	w8, #0x1f, 0xe4150
00000000000e4148	ldr	x0, [x19, #0x28]
00000000000e414c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e4150	ldrsb	w8, [x19, #0x27]
00000000000e4154	tbz	w8, #0x1f, 0xe4160
00000000000e4158	ldr	x0, [x19, #0x10]
00000000000e415c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e4160	mov	x0, x19
00000000000e4164	ldp	x29, x30, [sp, #0x10]
00000000000e4168	ldp	x20, x19, [sp], #0x20
00000000000e416c	ret
```


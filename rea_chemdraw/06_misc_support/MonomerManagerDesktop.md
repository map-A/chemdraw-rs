# 类反汇编规范：`MonomerManagerDesktop`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerManagerDesktop::Initialize()` | 143 | Complex |
| `MonomerManagerDesktop::CreateSystemLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 67 | Complex |
| `MonomerManagerDesktop::ReadUserLibraryPreferences()` | 382 | Complex |
| `MonomerManagerDesktop::SortLibrariesByOrder(std::__1::vector<CDVariant, std::__1::allocator<CDVariant>> const&)` | 105 | Complex |
| `MonomerManagerDesktop::CreateLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MonomerLibraryDesktop::LoadMode, bool)` | 71 | Complex |
| `MonomerManagerDesktop::IsReservedLibraryName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 54 | Complex |
| `MonomerManagerDesktop::AddLibrary(boost::shared_ptr<cceMonomerLibrary> const&)` | 11 | Medium |
| `MonomerManagerDesktop::RemoveLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 511 | Complex |
| `MonomerManagerDesktop::SaveState()` | 90 | Complex |
| `MonomerManagerDesktop::WriteUserLibraryPreferences()` | 381 | Complex |
| `MonomerManagerDesktop::CreateDefaultUserLibrary()` | 78 | Complex |
| `MonomerManagerDesktop::~MonomerManagerDesktop()` | 32 | Medium |
| `MonomerManagerDesktop::~MonomerManagerDesktop()` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerManagerDesktop::RemoveLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21MonomerManagerDesktop13RemoveLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：511 行

```asm
0000000000169aec	stp	x28, x27, [sp, #-0x60]!
0000000000169af0	stp	x26, x25, [sp, #0x10]
0000000000169af4	stp	x24, x23, [sp, #0x20]
0000000000169af8	stp	x22, x21, [sp, #0x30]
0000000000169afc	stp	x20, x19, [sp, #0x40]
0000000000169b00	stp	x29, x30, [sp, #0x50]
0000000000169b04	add	x29, sp, #0x50
0000000000169b08	sub	sp, sp, #0x1a0
0000000000169b0c	mov	x22, x1
0000000000169b10	mov	x20, x0
0000000000169b14	adrp	x8, 1297 ; 0x67a000
0000000000169b18	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000169b1c	ldr	x8, [x8]
0000000000169b20	stur	x8, [x29, #-0x60]
0000000000169b24	add	x8, sp, #0x60
0000000000169b28	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000169b2c	ldr	x0, [sp, #0x60]
0000000000169b30	cbz	x0, 0x169b4c
0000000000169b34	bl	0x574d38 ; symbol stub for: __ZNK17cceMonomerLibrary15IsMemoryLibraryEv
0000000000169b38	cbz	w0, 0x169b4c
0000000000169b3c	mov	x0, x20
0000000000169b40	mov	x1, x22
0000000000169b44	bl	0x573d24 ; symbol stub for: __ZN17cceMonomerManager13RemoveLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000169b48	b	0x16a05c
0000000000169b4c	stp	xzr, xzr, [sp, #0x48]
0000000000169b50	str	xzr, [sp, #0x58]
0000000000169b54	mov	w0, #0xc
0000000000169b58	bl	0x5759bc ; symbol stub for: __Znwm
0000000000169b5c	mov	x19, x0
0000000000169b60	str	x20, [sp, #0x8]
0000000000169b64	mov	x27, #0x0
0000000000169b68	adrp	x8, 1058 ; 0x58b000
0000000000169b6c	ldr	d0, [x8, #0x498]
0000000000169b70	mov	w8, #0x2
0000000000169b74	sub	x9, x29, #0xc8
0000000000169b78	str	d0, [x0]
0000000000169b7c	add	x23, x9, #0x18
0000000000169b80	add	x21, sp, #0xb8
0000000000169b84	str	w8, [x0, #0x8]
0000000000169b88	add	x9, x21, #0x10
0000000000169b8c	sub	x8, x29, #0x90
0000000000169b90	add	x8, x8, #0x18
0000000000169b94	stp	x8, x9, [sp, #0x20]
0000000000169b98	add	x8, sp, #0x70
0000000000169b9c	add	x26, x8, #0x8
0000000000169ba0	add	x8, sp, #0x48
0000000000169ba4	add	x9, x8, #0x10
0000000000169ba8	add	x8, sp, #0xa8
0000000000169bac	add	x25, x8, #0x8
0000000000169bb0	stp	x9, x25, [sp, #0x10]
0000000000169bb4	ldr	w28, [x19, x27, lsl #2]
0000000000169bb8	sub	x8, x29, #0xc8
0000000000169bbc	mov	x0, x28
0000000000169bc0	bl	__ZN15SequenceHandler18GetRNADefaultsDataENS_13RNAFilterTypeE
0000000000169bc4	add	x0, sp, #0xd0
0000000000169bc8	mov	x1, x22
0000000000169bcc	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000169bd0	sub	x0, x29, #0x90
0000000000169bd4	mov	x1, x23
0000000000169bd8	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000169bdc	add	x0, sp, #0xd0
0000000000169be0	sub	x1, x29, #0x90
0000000000169be4	bl	0x5749f0 ; symbol stub for: __ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
0000000000169be8	mov	x20, x0
0000000000169bec	sub	x0, x29, #0x90
0000000000169bf0	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000169bf4	add	x0, sp, #0xd0
0000000000169bf8	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000169bfc	cbz	w20, 0x169f5c
0000000000169c00	add	x0, sp, #0xd0
0000000000169c04	bl	0x573fac ; symbol stub for: __ZN20cceMonomerIdentifierC1Ev
0000000000169c08	add	x0, sp, #0xd0
0000000000169c0c	sub	x1, x29, #0xc8
0000000000169c10	bl	0x573fa0 ; symbol stub for: __ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000169c14	add	x0, sp, #0xd0
0000000000169c18	mov	w1, #0x8
0000000000169c1c	bl	0x573f94 ; symbol stub for: __ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
0000000000169c20	ldrsb	w8, [x22, #0x17]
0000000000169c24	tbnz	w8, #0x1f, 0x169c3c
0000000000169c28	ldr	q0, [x22]
0000000000169c2c	stur	q0, [x29, #-0x90]
0000000000169c30	ldr	x8, [x22, #0x10]
0000000000169c34	stur	x8, [x29, #-0x80]
0000000000169c38	b	0x169c48
0000000000169c3c	ldp	x1, x2, [x22]
0000000000169c40	sub	x0, x29, #0x90
0000000000169c44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000169c48	stp	xzr, xzr, [sp, #0xb8]
0000000000169c4c	str	xzr, [sp, #0xc8]
0000000000169c50	str	x21, [sp, #0x70]
0000000000169c54	strb	wzr, [sp, #0x78]
0000000000169c58	mov	w0, #0x18
0000000000169c5c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000169c60	mov	x20, x0
0000000000169c64	stp	x0, x0, [sp, #0xb8]
0000000000169c68	add	x8, x0, #0x18
0000000000169c6c	str	x8, [sp, #0xc8]
0000000000169c70	sub	x1, x29, #0x90
0000000000169c74	ldp	x2, x0, [sp, #0x20]
0000000000169c78	mov	x3, x20
0000000000169c7c	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000169c80	str	x0, [sp, #0xc0]
0000000000169c84	ldursb	w8, [x29, #-0x79]
0000000000169c88	tbz	w8, #0x1f, 0x169c94
0000000000169c8c	ldur	x0, [x29, #-0x90]
0000000000169c90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169c94	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000169c98	add	x8, sp, #0xa8
0000000000169c9c	add	x1, sp, #0xd0
0000000000169ca0	add	x2, sp, #0xb8
0000000000169ca4	bl	0x574d8c ; symbol stub for: __ZNK17cceMonomerManager18GetMonomerTemplateERK20cceMonomerIdentifierPKNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
0000000000169ca8	ldr	x20, [sp, #0xa8]
0000000000169cac	stp	xzr, xzr, [sp, #0x98]
0000000000169cb0	str	xzr, [sp, #0x90]
0000000000169cb4	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000169cb8	sub	x8, x29, #0x90
0000000000169cbc	mov	x1, x20
0000000000169cc0	bl	0x574dd4 ; symbol stub for: __ZNK17cceMonomerManager29GetLibrariesContainingMonomerERK18cceMonomerTemplate
0000000000169cc4	ldp	x21, x24, [x29, #-0x90]
0000000000169cc8	sub	x8, x24, x21
0000000000169ccc	cmp	x8, #0x11
0000000000169cd0	b.lo	0x169dd8
0000000000169cd4	ldrsb	w8, [x22, #0x17]
0000000000169cd8	tbnz	w8, #0x1f, 0x169cf0
0000000000169cdc	ldr	q0, [x22]
0000000000169ce0	str	q0, [sp, #0x70]
0000000000169ce4	ldr	x8, [x22, #0x10]
0000000000169ce8	str	x8, [sp, #0x80]
0000000000169cec	b	0x169cfc
0000000000169cf0	ldp	x1, x2, [x22]
0000000000169cf4	add	x0, sp, #0x70
0000000000169cf8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000169cfc	cmp	x21, x24
0000000000169d00	b.eq	0x169da0
0000000000169d04	ldr	x0, [x21]
0000000000169d08	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
0000000000169d0c	ldrb	w8, [sp, #0x87]
0000000000169d10	sxtb	w25, w8
0000000000169d14	ldr	x9, [sp, #0x78]
0000000000169d18	cmp	w25, #0x0
0000000000169d1c	csel	x2, x9, x8, lt
0000000000169d20	ldrb	w10, [x0, #0x17]
0000000000169d24	sxtb	w9, w10
0000000000169d28	ldr	x11, [x0, #0x8]
0000000000169d2c	cmp	w9, #0x0
0000000000169d30	csel	x10, x11, x10, lt
0000000000169d34	cmp	x2, x10
0000000000169d38	b.ne	0x169dac
0000000000169d3c	ldr	x10, [x0]
0000000000169d40	cmp	w9, #0x0
0000000000169d44	csel	x1, x10, x0, lt
0000000000169d48	tbnz	w25, #0x1f, 0x169d7c
0000000000169d4c	cbz	x2, 0x169d8c
0000000000169d50	sub	x8, x8, #0x1
0000000000169d54	add	x9, sp, #0x70
0000000000169d58	ldrb	w10, [x9], #0x1
0000000000169d5c	ldrb	w11, [x1], #0x1
0000000000169d60	cmp	w10, w11
0000000000169d64	ccmp	x8, #0x0, #0x4, eq
0000000000169d68	sub	x8, x8, #0x1
0000000000169d6c	b.ne	0x169d58
0000000000169d70	cmp	w10, w11
0000000000169d74	b.eq	0x169d8c
0000000000169d78	b	0x169dac
0000000000169d7c	ldr	x20, [sp, #0x70]
0000000000169d80	mov	x0, x20
0000000000169d84	bl	0x575e84 ; symbol stub for: _memcmp
0000000000169d88	cbnz	w0, 0x169f8c
0000000000169d8c	add	x21, x21, #0x10
0000000000169d90	cmp	x21, x24
0000000000169d94	b.ne	0x169d04
0000000000169d98	tbz	w25, #0x7, 0x169dc0
0000000000169d9c	b	0x169db4
0000000000169da0	ldrb	w25, [sp, #0x87]
0000000000169da4	tbz	w25, #0x7, 0x169dc0
0000000000169da8	b	0x169db4
0000000000169dac	mov	x24, x21
0000000000169db0	tbz	w25, #0x7, 0x169dc0
0000000000169db4	ldr	x20, [sp, #0x70]
0000000000169db8	mov	x0, x20
0000000000169dbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169dc0	ldr	x25, [sp, #0x18]
0000000000169dc4	ldr	x0, [x24]
0000000000169dc8	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
0000000000169dcc	mov	x1, x0
0000000000169dd0	add	x0, sp, #0x90
0000000000169dd4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000169dd8	sub	x8, x29, #0x90
0000000000169ddc	stur	x8, [x29, #-0x98]
0000000000169de0	sub	x0, x29, #0x98
0000000000169de4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000169de8	ldrsb	w8, [sp, #0xa7]
0000000000169dec	tbnz	w8, #0x1f, 0x169e10
0000000000169df0	add	x21, sp, #0xb8
0000000000169df4	cbz	w8, 0x16a0b4
0000000000169df8	str	w28, [sp, #0x70]
0000000000169dfc	ldr	q0, [sp, #0x90]
0000000000169e00	str	q0, [x26]
0000000000169e04	ldr	x8, [sp, #0xa0]
0000000000169e08	str	x8, [x26, #0x10]
0000000000169e0c	b	0x169e2c
0000000000169e10	ldr	x2, [sp, #0x98]
0000000000169e14	add	x21, sp, #0xb8
0000000000169e18	cbz	x2, 0x16a0ac
0000000000169e1c	str	w28, [sp, #0x70]
0000000000169e20	ldr	x1, [sp, #0x90]
0000000000169e24	mov	x0, x26
0000000000169e28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000169e2c	ldp	x8, x9, [sp, #0x50]
0000000000169e30	cmp	x8, x9
0000000000169e34	b.hs	0x169e5c
0000000000169e38	ldr	w9, [sp, #0x70]
0000000000169e3c	str	w9, [x8]
0000000000169e40	ldr	q0, [x26]
0000000000169e44	ldr	x9, [x26, #0x10]
0000000000169e48	str	x9, [x8, #0x18]
0000000000169e4c	stur	q0, [x8, #0x8]
0000000000169e50	add	x8, x8, #0x20
0000000000169e54	str	x8, [sp, #0x50]
0000000000169e58	b	0x169f08
0000000000169e5c	ldr	x10, [sp, #0x48]
0000000000169e60	sub	x8, x8, x10
0000000000169e64	asr	x20, x8, #5
0000000000169e68	add	x8, x20, #0x1
0000000000169e6c	lsr	x11, x8, #59
0000000000169e70	cbnz	x11, 0x16a0a0
0000000000169e74	sub	x9, x9, x10
0000000000169e78	asr	x10, x9, #4
0000000000169e7c	cmp	x10, x8
0000000000169e80	csel	x8, x10, x8, hi
0000000000169e84	mov	x10, #0x7fffffffffffffe0
0000000000169e88	cmp	x9, x10
0000000000169e8c	mov	x9, #0x7ffffffffffffff
0000000000169e90	csel	x1, x8, x9, lo
0000000000169e94	ldr	x0, [sp, #0x10]
0000000000169e98	stur	x0, [x29, #-0x70]
0000000000169e9c	cbz	x1, 0x169ea8
0000000000169ea0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIN15SequenceHandler13RNAFilterTypeENS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSE_m
0000000000169ea4	b	0x169eac
0000000000169ea8	mov	x0, #0x0
0000000000169eac	add	x8, x0, x20, lsl #5
0000000000169eb0	stp	x0, x8, [x29, #-0x90]
0000000000169eb4	add	x9, x0, x1, lsl #5
0000000000169eb8	stur	x9, [x29, #-0x78]
0000000000169ebc	ldr	w9, [sp, #0x70]
0000000000169ec0	str	w9, [x8]
0000000000169ec4	ldr	q0, [x26]
0000000000169ec8	ldr	x9, [x26, #0x10]
0000000000169ecc	str	x9, [x8, #0x18]
0000000000169ed0	stur	q0, [x8, #0x8]
; ... (truncated 261 instructions)
```

### `MonomerManagerDesktop::ReadUserLibraryPreferences()`

- **符号原名**：`__ZN21MonomerManagerDesktop26ReadUserLibraryPreferencesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：382 行

```asm
0000000000169130	sub	sp, sp, #0xf0
0000000000169134	stp	x24, x23, [sp, #0xb0]
0000000000169138	stp	x22, x21, [sp, #0xc0]
000000000016913c	stp	x20, x19, [sp, #0xd0]
0000000000169140	stp	x29, x30, [sp, #0xe0]
0000000000169144	add	x29, sp, #0xe0
0000000000169148	mov	x19, x0
000000000016914c	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000169150	mov	x20, x0
0000000000169154	adrp	x1, 1201 ; 0x61a000
0000000000169158	add	x1, x1, #0xcad ; literal pool for: "diskLocations"
000000000016915c	sub	x0, x29, #0x60
0000000000169160	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000169164	adrp	x1, 1201 ; 0x61a000
0000000000169168	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
000000000016916c	add	x0, sp, #0x68
0000000000169170	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000169174	sub	x8, x29, #0x48
0000000000169178	sub	x1, x29, #0x60
000000000016917c	add	x2, sp, #0x68
0000000000169180	mov	x0, x20
0000000000169184	bl	__ZN17PreferenceManager12ReadFileListERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000169188	ldrsb	w8, [sp, #0x7f]
000000000016918c	tbz	w8, #0x1f, 0x169198
0000000000169190	ldr	x0, [sp, #0x68]
0000000000169194	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169198	ldursb	w8, [x29, #-0x49]
000000000016919c	tbz	w8, #0x1f, 0x1691a8
00000000001691a0	ldur	x0, [x29, #-0x60]
00000000001691a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001691a8	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000001691ac	mov	x20, x0
00000000001691b0	adrp	x1, 1201 ; 0x61a000
00000000001691b4	add	x1, x1, #0xcbb ; literal pool for: "webLocations"
00000000001691b8	add	x0, sp, #0x68
00000000001691bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001691c0	adrp	x1, 1201 ; 0x61a000
00000000001691c4	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
00000000001691c8	add	x0, sp, #0x50
00000000001691cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001691d0	sub	x8, x29, #0x60
00000000001691d4	add	x1, sp, #0x68
00000000001691d8	add	x2, sp, #0x50
00000000001691dc	mov	x0, x20
00000000001691e0	bl	__ZN17PreferenceManager15ReadVariantListERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001691e4	ldrsb	w8, [sp, #0x67]
00000000001691e8	tbz	w8, #0x1f, 0x1691f4
00000000001691ec	ldr	x0, [sp, #0x50]
00000000001691f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001691f4	ldrsb	w8, [sp, #0x7f]
00000000001691f8	tbz	w8, #0x1f, 0x169204
00000000001691fc	ldr	x0, [sp, #0x68]
0000000000169200	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169204	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000169208	mov	x20, x0
000000000016920c	adrp	x1, 1201 ; 0x61a000
0000000000169210	add	x1, x1, #0xcc8 ; literal pool for: "cacheIDs"
0000000000169214	add	x0, sp, #0x50
0000000000169218	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016921c	adrp	x1, 1201 ; 0x61a000
0000000000169220	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
0000000000169224	add	x0, sp, #0x38
0000000000169228	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016922c	add	x8, sp, #0x68
0000000000169230	add	x1, sp, #0x50
0000000000169234	add	x2, sp, #0x38
0000000000169238	mov	x0, x20
000000000016923c	bl	__ZN17PreferenceManager15ReadVariantListERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000169240	ldrsb	w8, [sp, #0x4f]
0000000000169244	tbz	w8, #0x1f, 0x169250
0000000000169248	ldr	x0, [sp, #0x38]
000000000016924c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169250	ldrsb	w8, [sp, #0x67]
0000000000169254	tbz	w8, #0x1f, 0x169260
0000000000169258	ldr	x0, [sp, #0x50]
000000000016925c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169260	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000169264	mov	x20, x0
0000000000169268	adrp	x1, 1201 ; 0x61a000
000000000016926c	add	x1, x1, #0xcd1 ; literal pool for: "namespaces"
0000000000169270	add	x0, sp, #0x38
0000000000169274	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000169278	adrp	x1, 1201 ; 0x61a000
000000000016927c	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
0000000000169280	add	x0, sp, #0x20
0000000000169284	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000169288	add	x8, sp, #0x50
000000000016928c	add	x1, sp, #0x38
0000000000169290	add	x2, sp, #0x20
0000000000169294	mov	x0, x20
0000000000169298	bl	__ZN17PreferenceManager15ReadVariantListERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000016929c	ldrsb	w8, [sp, #0x37]
00000000001692a0	tbz	w8, #0x1f, 0x1692ac
00000000001692a4	ldr	x0, [sp, #0x20]
00000000001692a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001692ac	ldrsb	w8, [sp, #0x4f]
00000000001692b0	tbz	w8, #0x1f, 0x1692bc
00000000001692b4	ldr	x0, [sp, #0x38]
00000000001692b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001692bc	ldp	x11, x10, [x29, #-0x48]
00000000001692c0	sub	x8, x10, x11
00000000001692c4	asr	x8, x8, #3
00000000001692c8	mov	x9, #0x37a7
00000000001692cc	movk	x9, #0xe9bd, lsl #16
00000000001692d0	movk	x9, #0x6f4d, lsl #32
00000000001692d4	movk	x9, #0xd37a, lsl #48
00000000001692d8	mul	x12, x8, x9
00000000001692dc	ldp	x9, x8, [x29, #-0x60]
00000000001692e0	sub	x13, x8, x9
00000000001692e4	asr	x14, x13, #3
00000000001692e8	mov	x13, #0x8e39
00000000001692ec	movk	x13, #0x38e3, lsl #16
00000000001692f0	movk	x13, #0xe38e, lsl #32
00000000001692f4	movk	x13, #0x8e38, lsl #48
00000000001692f8	madd	x12, x14, x13, x12
00000000001692fc	cbz	x12, 0x16946c
0000000000169300	ldp	x15, x14, [sp, #0x68]
0000000000169304	sub	x14, x14, x15
0000000000169308	asr	x14, x14, #3
000000000016930c	mul	x13, x14, x13
0000000000169310	cmp	x12, x13
0000000000169314	b.ne	0x16946c
0000000000169318	ldp	x14, x13, [sp, #0x50]
000000000016931c	sub	x13, x13, x14
0000000000169320	asr	x13, x13, #3
0000000000169324	mov	x14, #0x8e39
0000000000169328	movk	x14, #0x38e3, lsl #16
000000000016932c	movk	x14, #0xe38e, lsl #32
0000000000169330	movk	x14, #0x8e38, lsl #48
0000000000169334	mul	x13, x13, x14
0000000000169338	cmp	x12, x13
000000000016933c	b.ne	0x16946c
0000000000169340	cmp	x10, x11
0000000000169344	b.eq	0x1694d4
0000000000169348	mov	x22, #0x0
000000000016934c	mov	x23, #0x0
0000000000169350	mov	x21, #0x0
0000000000169354	mov	x24, #0x37a7
0000000000169358	movk	x24, #0xe9bd, lsl #16
000000000016935c	movk	x24, #0x6f4d, lsl #32
0000000000169360	movk	x24, #0xd37a, lsl #48
0000000000169364	ldr	x8, [sp, #0x50]
0000000000169368	add	x0, x8, x23
000000000016936c	add	x8, sp, #0x38
0000000000169370	bl	__ZNK9CDVariant8AsStringEv
0000000000169374	ldur	x8, [x29, #-0x48]
0000000000169378	add	x0, x8, x22
000000000016937c	ldr	x8, [x0]
0000000000169380	ldr	x9, [x8, #0x30]
0000000000169384	add	x8, sp, #0x20
0000000000169388	blr	x9
000000000016938c	ldr	x8, [sp, #0x68]
0000000000169390	add	x0, x8, x23
0000000000169394	add	x8, sp, #0x8
0000000000169398	bl	__ZNK9CDVariant8AsStringEv
000000000016939c	add	x1, sp, #0x38
00000000001693a0	add	x2, sp, #0x20
00000000001693a4	add	x3, sp, #0x8
00000000001693a8	mov	x0, x19
00000000001693ac	mov	w4, #0x1
00000000001693b0	mov	w5, #0x0
00000000001693b4	bl	__ZN21MonomerManagerDesktop13CreateLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_N21MonomerLibraryDesktop8LoadModeEb
00000000001693b8	ldrsb	w8, [sp, #0x1f]
00000000001693bc	tbz	w8, #0x1f, 0x1693c8
00000000001693c0	ldr	x0, [sp, #0x8]
00000000001693c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001693c8	ldrsb	w8, [sp, #0x37]
00000000001693cc	tbz	w8, #0x1f, 0x1693d8
00000000001693d0	ldr	x0, [sp, #0x20]
00000000001693d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001693d8	ldrsb	w8, [sp, #0x4f]
00000000001693dc	tbz	w8, #0x1f, 0x1693e8
00000000001693e0	ldr	x0, [sp, #0x38]
00000000001693e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001693e8	add	x21, x21, #0x1
00000000001693ec	ldp	x9, x8, [x29, #-0x48]
00000000001693f0	sub	x8, x8, x9
00000000001693f4	asr	x8, x8, #3
00000000001693f8	mul	x8, x8, x24
00000000001693fc	add	x23, x23, #0x48
0000000000169400	add	x22, x22, #0xb8
0000000000169404	cmp	x21, x8
0000000000169408	b.lo	0x169364
000000000016940c	b	0x1694cc
0000000000169410	mov	x20, x0
0000000000169414	ldrsb	w8, [sp, #0x1f]
0000000000169418	tbz	w8, #0x1f, 0x16942c
000000000016941c	ldr	x0, [sp, #0x8]
0000000000169420	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169424	b	0x16942c
0000000000169428	mov	x20, x0
000000000016942c	ldrsb	w8, [sp, #0x37]
0000000000169430	tbz	w8, #0x1f, 0x169444
0000000000169434	ldr	x0, [sp, #0x20]
0000000000169438	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016943c	b	0x169444
0000000000169440	mov	x20, x0
0000000000169444	ldrsb	w8, [sp, #0x4f]
0000000000169448	tbz	w8, #0x1f, 0x16945c
000000000016944c	ldr	x0, [sp, #0x38]
0000000000169450	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169454	b	0x16945c
0000000000169458	mov	x20, x0
000000000016945c	mov	x0, x20
0000000000169460	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000169464	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000169468	b	0x1693e8
000000000016946c	mov	x0, x19
0000000000169470	bl	__ZN21MonomerManagerDesktop24CreateDefaultUserLibraryEv
0000000000169474	add	x8, sp, #0x50
0000000000169478	str	x8, [sp, #0x38]
000000000016947c	add	x0, sp, #0x38
0000000000169480	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000169484	add	x8, sp, #0x68
0000000000169488	str	x8, [sp, #0x50]
000000000016948c	add	x0, sp, #0x50
0000000000169490	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000169494	sub	x8, x29, #0x60
0000000000169498	str	x8, [sp, #0x68]
000000000016949c	add	x0, sp, #0x68
00000000001694a0	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001694a4	sub	x8, x29, #0x48
00000000001694a8	stur	x8, [x29, #-0x60]
00000000001694ac	sub	x0, x29, #0x60
00000000001694b0	bl	__ZNSt3__16vectorI6CwFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001694b4	ldp	x29, x30, [sp, #0xe0]
00000000001694b8	ldp	x20, x19, [sp, #0xd0]
00000000001694bc	ldp	x22, x21, [sp, #0xc0]
00000000001694c0	ldp	x24, x23, [sp, #0xb0]
00000000001694c4	add	sp, sp, #0xf0
00000000001694c8	ret
00000000001694cc	ldp	x9, x8, [x29, #-0x60]
00000000001694d0	b	0x1694d8
00000000001694d4	mov	x21, #0x0
00000000001694d8	cmp	x8, x9
00000000001694dc	b.eq	0x169474
00000000001694e0	mov	x20, #0x0
00000000001694e4	mov	x22, #0x0
00000000001694e8	add	x8, x21, x21, lsl #3
00000000001694ec	lsl	x21, x8, #3
00000000001694f0	mov	x23, #0x8e39
00000000001694f4	movk	x23, #0x38e3, lsl #16
00000000001694f8	movk	x23, #0xe38e, lsl #32
00000000001694fc	movk	x23, #0x8e38, lsl #48
0000000000169500	ldr	x8, [sp, #0x50]
0000000000169504	add	x8, x8, x21
0000000000169508	add	x0, x8, x20
000000000016950c	add	x8, sp, #0x38
0000000000169510	bl	__ZNK9CDVariant8AsStringEv
0000000000169514	ldur	x8, [x29, #-0x60]
; ... (truncated 132 instructions)
```

### `MonomerManagerDesktop::WriteUserLibraryPreferences()`

- **符号原名**：`__ZN21MonomerManagerDesktop27WriteUserLibraryPreferencesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：381 行

```asm
000000000016a4d8	sub	sp, sp, #0x1a0
000000000016a4dc	stp	x24, x23, [sp, #0x160]
000000000016a4e0	stp	x22, x21, [sp, #0x170]
000000000016a4e4	stp	x20, x19, [sp, #0x180]
000000000016a4e8	stp	x29, x30, [sp, #0x190]
000000000016a4ec	add	x29, sp, #0x190
000000000016a4f0	stp	xzr, xzr, [x29, #-0x48]
000000000016a4f4	stur	xzr, [x29, #-0x38]
000000000016a4f8	sub	x8, x29, #0x60
000000000016a4fc	bl	0x574dbc ; symbol stub for: __ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
000000000016a500	ldp	x19, x21, [x29, #-0x60]
000000000016a504	cmp	x19, x21
000000000016a508	b.eq	0x16a594
000000000016a50c	add	x8, sp, #0x18
000000000016a510	add	x20, x8, #0x8
000000000016a514	mov	w22, #0x1
000000000016a518	ldr	x0, [x19]
000000000016a51c	ldrb	w8, [x0, #0x60]
000000000016a520	cbnz	w8, 0x16a580
000000000016a524	bl	0x574d38 ; symbol stub for: __ZNK17cceMonomerLibrary15IsMemoryLibraryEv
000000000016a528	tbnz	w0, #0x0, 0x16a580
000000000016a52c	add	x8, sp, #0x18
000000000016a530	mov	x0, x19
000000000016a534	bl	__ZN5boost20dynamic_pointer_castI21MonomerLibraryDesktop17cceMonomerLibraryEENS_10shared_ptrIT_EERKNS3_IT0_EE
000000000016a538	ldp	x8, x9, [x29, #-0x40]
000000000016a53c	cmp	x8, x9
000000000016a540	b.eq	0x16a56c
000000000016a544	ldr	x9, [sp, #0x18]
000000000016a548	str	x9, [x8]
000000000016a54c	ldr	x9, [sp, #0x20]
000000000016a550	str	x9, [x8, #0x8]
000000000016a554	cbz	x9, 0x16a560
000000000016a558	add	x9, x9, #0x8
000000000016a55c	ldadd	w22, w9, [x9]
000000000016a560	add	x8, x8, #0x10
000000000016a564	stur	x8, [x29, #-0x40]
000000000016a568	b	0x16a578
000000000016a56c	sub	x0, x29, #0x48
000000000016a570	add	x1, sp, #0x18
000000000016a574	bl	__ZNSt3__16vectorIN5boost10shared_ptrI21MonomerLibraryDesktopEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000016a578	mov	x0, x20
000000000016a57c	bl	__ZN5boost6detail12shared_countD2Ev
000000000016a580	add	x19, x19, #0x10
000000000016a584	cmp	x19, x21
000000000016a588	b.ne	0x16a518
000000000016a58c	ldp	x21, x20, [x29, #-0x48]
000000000016a590	b	0x16a59c
000000000016a594	mov	x20, #0x0
000000000016a598	mov	x21, #0x0
000000000016a59c	stp	xzr, xzr, [x29, #-0x78]
000000000016a5a0	stur	xzr, [x29, #-0x68]
000000000016a5a4	stp	xzr, xzr, [x29, #-0x90]
000000000016a5a8	stur	xzr, [x29, #-0x80]
000000000016a5ac	stp	xzr, xzr, [x29, #-0xa8]
000000000016a5b0	stur	xzr, [x29, #-0x98]
000000000016a5b4	stp	xzr, xzr, [x29, #-0xc0]
000000000016a5b8	stur	xzr, [x29, #-0xb0]
000000000016a5bc	cmp	x21, x20
000000000016a5c0	b.eq	0x16a6ac
000000000016a5c4	add	x8, sp, #0x18
000000000016a5c8	add	x19, x8, #0x48
000000000016a5cc	adrp	x22, 1321 ; 0x693000
000000000016a5d0	add	x22, x22, #0x88
000000000016a5d4	add	x23, x22, #0x10
000000000016a5d8	ldr	x0, [x21]
000000000016a5dc	bl	__ZNK21MonomerLibraryDesktop13IsWebLocationEv
000000000016a5e0	tbnz	w0, #0x0, 0x16a69c
000000000016a5e4	ldr	x0, [x21]
000000000016a5e8	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000016a5ec	mov	x1, x0
000000000016a5f0	add	x0, sp, #0x18
000000000016a5f4	bl	__ZN6CwFileC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016a5f8	sub	x0, x29, #0x78
000000000016a5fc	add	x1, sp, #0x18
000000000016a600	bl	__ZNSt3__16vectorI6CwFileNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000016a604	str	x23, [sp, #0x18]
000000000016a608	mov	x0, x19
000000000016a60c	bl	__ZN16MacFileReferenceD1Ev
000000000016a610	add	x0, sp, #0x18
000000000016a614	bl	__ZN13FileInterfaceD2Ev
000000000016a618	ldr	x8, [x21]
000000000016a61c	ldrsb	w9, [x8, #0xa7]
000000000016a620	tbnz	w9, #0x1f, 0x16a638
000000000016a624	ldr	q0, [x8, #0x90]!
000000000016a628	str	q0, [sp]
000000000016a62c	ldr	x8, [x8, #0x10]
000000000016a630	str	x8, [sp, #0x10]
000000000016a634	b	0x16a644
000000000016a638	ldp	x1, x2, [x8, #0x90]
000000000016a63c	mov	x0, sp
000000000016a640	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000016a644	add	x0, sp, #0x18
000000000016a648	mov	x1, sp
000000000016a64c	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016a650	sub	x0, x29, #0xa8
000000000016a654	add	x1, sp, #0x18
000000000016a658	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000016a65c	add	x0, sp, #0x18
000000000016a660	bl	__ZN9CDVariantD1Ev
000000000016a664	ldrsb	w8, [sp, #0x17]
000000000016a668	tbz	w8, #0x1f, 0x16a674
000000000016a66c	ldr	x0, [sp]
000000000016a670	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a674	ldr	x0, [x21]
000000000016a678	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
000000000016a67c	mov	x1, x0
000000000016a680	add	x0, sp, #0x18
000000000016a684	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016a688	sub	x0, x29, #0xc0
000000000016a68c	add	x1, sp, #0x18
000000000016a690	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000016a694	add	x0, sp, #0x18
000000000016a698	bl	__ZN9CDVariantD1Ev
000000000016a69c	add	x21, x21, #0x10
000000000016a6a0	cmp	x21, x20
000000000016a6a4	b.ne	0x16a5d8
000000000016a6a8	ldur	x20, [x29, #-0x48]
000000000016a6ac	ldur	x19, [x29, #-0x40]
000000000016a6b0	cmp	x20, x19
000000000016a6b4	b.eq	0x16a778
000000000016a6b8	ldr	x0, [x20]
000000000016a6bc	bl	__ZNK21MonomerLibraryDesktop13IsWebLocationEv
000000000016a6c0	cbz	w0, 0x16a770
000000000016a6c4	ldr	x0, [x20]
000000000016a6c8	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000016a6cc	mov	x1, x0
000000000016a6d0	add	x0, sp, #0x18
000000000016a6d4	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016a6d8	sub	x0, x29, #0x90
000000000016a6dc	add	x1, sp, #0x18
000000000016a6e0	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000016a6e4	add	x0, sp, #0x18
000000000016a6e8	bl	__ZN9CDVariantD1Ev
000000000016a6ec	ldr	x8, [x20]
000000000016a6f0	ldrsb	w9, [x8, #0xa7]
000000000016a6f4	tbnz	w9, #0x1f, 0x16a70c
000000000016a6f8	ldr	q0, [x8, #0x90]!
000000000016a6fc	str	q0, [sp]
000000000016a700	ldr	x8, [x8, #0x10]
000000000016a704	str	x8, [sp, #0x10]
000000000016a708	b	0x16a718
000000000016a70c	ldp	x1, x2, [x8, #0x90]
000000000016a710	mov	x0, sp
000000000016a714	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000016a718	add	x0, sp, #0x18
000000000016a71c	mov	x1, sp
000000000016a720	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016a724	sub	x0, x29, #0xa8
000000000016a728	add	x1, sp, #0x18
000000000016a72c	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000016a730	add	x0, sp, #0x18
000000000016a734	bl	__ZN9CDVariantD1Ev
000000000016a738	ldrsb	w8, [sp, #0x17]
000000000016a73c	tbz	w8, #0x1f, 0x16a748
000000000016a740	ldr	x0, [sp]
000000000016a744	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a748	ldr	x0, [x20]
000000000016a74c	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
000000000016a750	mov	x1, x0
000000000016a754	add	x0, sp, #0x18
000000000016a758	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016a75c	sub	x0, x29, #0xc0
000000000016a760	add	x1, sp, #0x18
000000000016a764	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000016a768	add	x0, sp, #0x18
000000000016a76c	bl	__ZN9CDVariantD1Ev
000000000016a770	add	x20, x20, #0x10
000000000016a774	b	0x16a6b0
000000000016a778	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
000000000016a77c	mov	x19, x0
000000000016a780	adrp	x1, 1200 ; 0x61a000
000000000016a784	add	x1, x1, #0xcad ; literal pool for: "diskLocations"
000000000016a788	add	x0, sp, #0x18
000000000016a78c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a790	adrp	x1, 1200 ; 0x61a000
000000000016a794	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
000000000016a798	mov	x0, sp
000000000016a79c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a7a0	add	x1, sp, #0x18
000000000016a7a4	sub	x2, x29, #0x78
000000000016a7a8	mov	x3, sp
000000000016a7ac	mov	x0, x19
000000000016a7b0	bl	__ZN17PreferenceManager13WriteFileListERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI6CwFileNS4_ISA_EEEES8_
000000000016a7b4	ldrsb	w8, [sp, #0x17]
000000000016a7b8	tbz	w8, #0x1f, 0x16a7c4
000000000016a7bc	ldr	x0, [sp]
000000000016a7c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a7c4	ldrsb	w8, [sp, #0x2f]
000000000016a7c8	tbz	w8, #0x1f, 0x16a7d4
000000000016a7cc	ldr	x0, [sp, #0x18]
000000000016a7d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a7d4	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
000000000016a7d8	mov	x19, x0
000000000016a7dc	adrp	x1, 1200 ; 0x61a000
000000000016a7e0	add	x1, x1, #0xcbb ; literal pool for: "webLocations"
000000000016a7e4	add	x0, sp, #0x18
000000000016a7e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a7ec	adrp	x1, 1200 ; 0x61a000
000000000016a7f0	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
000000000016a7f4	mov	x0, sp
000000000016a7f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a7fc	add	x1, sp, #0x18
000000000016a800	sub	x2, x29, #0x90
000000000016a804	mov	x3, sp
000000000016a808	mov	x0, x19
000000000016a80c	bl	__ZN17PreferenceManager16WriteVariantListERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI9CDVariantNS4_ISA_EEEES8_
000000000016a810	ldrsb	w8, [sp, #0x17]
000000000016a814	tbz	w8, #0x1f, 0x16a820
000000000016a818	ldr	x0, [sp]
000000000016a81c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a820	ldrsb	w8, [sp, #0x2f]
000000000016a824	tbz	w8, #0x1f, 0x16a830
000000000016a828	ldr	x0, [sp, #0x18]
000000000016a82c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a830	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
000000000016a834	mov	x19, x0
000000000016a838	adrp	x1, 1200 ; 0x61a000
000000000016a83c	add	x1, x1, #0xcc8 ; literal pool for: "cacheIDs"
000000000016a840	add	x0, sp, #0x18
000000000016a844	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a848	adrp	x1, 1200 ; 0x61a000
000000000016a84c	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
000000000016a850	mov	x0, sp
000000000016a854	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a858	add	x1, sp, #0x18
000000000016a85c	sub	x2, x29, #0xa8
000000000016a860	mov	x3, sp
000000000016a864	mov	x0, x19
000000000016a868	bl	__ZN17PreferenceManager16WriteVariantListERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI9CDVariantNS4_ISA_EEEES8_
000000000016a86c	ldrsb	w8, [sp, #0x17]
000000000016a870	tbz	w8, #0x1f, 0x16a87c
000000000016a874	ldr	x0, [sp]
000000000016a878	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a87c	ldrsb	w8, [sp, #0x2f]
000000000016a880	tbz	w8, #0x1f, 0x16a88c
000000000016a884	ldr	x0, [sp, #0x18]
000000000016a888	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a88c	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
000000000016a890	mov	x19, x0
000000000016a894	adrp	x1, 1200 ; 0x61a000
000000000016a898	add	x1, x1, #0xcd1 ; literal pool for: "namespaces"
000000000016a89c	add	x0, sp, #0x18
000000000016a8a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a8a4	adrp	x1, 1200 ; 0x61a000
000000000016a8a8	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
000000000016a8ac	mov	x0, sp
000000000016a8b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a8b4	add	x1, sp, #0x18
000000000016a8b8	sub	x2, x29, #0xc0
000000000016a8bc	mov	x3, sp
; ... (truncated 131 instructions)
```

### `MonomerManagerDesktop::Initialize()`

- **符号原名**：`__ZN21MonomerManagerDesktop10InitializeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
0000000000168de8	sub	sp, sp, #0x70
0000000000168dec	stp	x20, x19, [sp, #0x50]
0000000000168df0	stp	x29, x30, [sp, #0x60]
0000000000168df4	add	x29, sp, #0x60
0000000000168df8	mov	x19, x0
0000000000168dfc	adrp	x1, 1202 ; 0x61a000
0000000000168e00	add	x1, x1, #0xb00 ; literal pool for: "Natural Monomers"
0000000000168e04	sub	x0, x29, #0x28
0000000000168e08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000168e0c	adrp	x1, 1202 ; 0x61a000
0000000000168e10	add	x1, x1, #0xb11 ; literal pool for: "natural-monomers.json"
0000000000168e14	add	x0, sp, #0x20
0000000000168e18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000168e1c	sub	x1, x29, #0x28
0000000000168e20	add	x2, sp, #0x20
0000000000168e24	mov	x0, x19
0000000000168e28	bl	__ZN21MonomerManagerDesktop19CreateSystemLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000168e2c	ldrsb	w8, [sp, #0x37]
0000000000168e30	tbz	w8, #0x1f, 0x168e3c
0000000000168e34	ldr	x0, [sp, #0x20]
0000000000168e38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000168e3c	ldursb	w8, [x29, #-0x11]
0000000000168e40	tbz	w8, #0x1f, 0x168e4c
0000000000168e44	ldur	x0, [x29, #-0x28]
0000000000168e48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000168e4c	mov	x0, x19
0000000000168e50	bl	__ZN21MonomerManagerDesktop26ReadUserLibraryPreferencesEv
0000000000168e54	adrp	x1, 1202 ; 0x61a000
0000000000168e58	add	x1, x1, #0xb27 ; literal pool for: "Signals Monomers"
0000000000168e5c	sub	x0, x29, #0x28
0000000000168e60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000168e64	adrp	x1, 1202 ; 0x61a000
0000000000168e68	add	x1, x1, #0xb38 ; literal pool for: "signals-monomers.json"
0000000000168e6c	add	x0, sp, #0x20
0000000000168e70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000168e74	sub	x1, x29, #0x28
0000000000168e78	add	x2, sp, #0x20
0000000000168e7c	mov	x0, x19
0000000000168e80	bl	__ZN21MonomerManagerDesktop19CreateSystemLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000168e84	ldrsb	w8, [sp, #0x37]
0000000000168e88	tbz	w8, #0x1f, 0x168e94
0000000000168e8c	ldr	x0, [sp, #0x20]
0000000000168e90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000168e94	ldursb	w8, [x29, #-0x11]
0000000000168e98	tbz	w8, #0x1f, 0x168ea4
0000000000168e9c	ldur	x0, [x29, #-0x28]
0000000000168ea0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000168ea4	adrp	x1, 1202 ; 0x61a000
0000000000168ea8	add	x1, x1, #0xb4e ; literal pool for: "Pistoia Alliance Monomers"
0000000000168eac	sub	x0, x29, #0x28
0000000000168eb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000168eb4	adrp	x1, 1202 ; 0x61a000
0000000000168eb8	add	x1, x1, #0xb68 ; literal pool for: "pistoia-alliance-monomers.json"
0000000000168ebc	add	x0, sp, #0x20
0000000000168ec0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000168ec4	sub	x1, x29, #0x28
0000000000168ec8	add	x2, sp, #0x20
0000000000168ecc	mov	x0, x19
0000000000168ed0	bl	__ZN21MonomerManagerDesktop19CreateSystemLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000168ed4	ldrsb	w8, [sp, #0x37]
0000000000168ed8	tbz	w8, #0x1f, 0x168ee4
0000000000168edc	ldr	x0, [sp, #0x20]
0000000000168ee0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000168ee4	ldursb	w8, [x29, #-0x11]
0000000000168ee8	tbz	w8, #0x1f, 0x168ef4
0000000000168eec	ldur	x0, [x29, #-0x28]
0000000000168ef0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000168ef4	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000168ef8	mov	x20, x0
0000000000168efc	adrp	x1, 1202 ; 0x61a000
0000000000168f00	add	x1, x1, #0xb87 ; literal pool for: "order"
0000000000168f04	add	x0, sp, #0x20
0000000000168f08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000168f0c	adrp	x1, 1202 ; 0x61a000
0000000000168f10	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
0000000000168f14	add	x0, sp, #0x8
0000000000168f18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000168f1c	sub	x8, x29, #0x28
0000000000168f20	add	x1, sp, #0x20
0000000000168f24	add	x2, sp, #0x8
0000000000168f28	mov	x0, x20
0000000000168f2c	bl	__ZN17PreferenceManager15ReadVariantListERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000168f30	ldrsb	w8, [sp, #0x1f]
0000000000168f34	tbz	w8, #0x1f, 0x168f40
0000000000168f38	ldr	x0, [sp, #0x8]
0000000000168f3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000168f40	ldrsb	w8, [sp, #0x37]
0000000000168f44	tbz	w8, #0x1f, 0x168f50
0000000000168f48	ldr	x0, [sp, #0x20]
0000000000168f4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000168f50	ldp	x9, x8, [x29, #-0x28]
0000000000168f54	cmp	x8, x9
0000000000168f58	b.eq	0x168f6c
0000000000168f5c	sub	x1, x29, #0x28
0000000000168f60	mov	x0, x19
0000000000168f64	bl	__ZN21MonomerManagerDesktop20SortLibrariesByOrderERKNSt3__16vectorI9CDVariantNS0_9allocatorIS2_EEEE
0000000000168f68	b	0x168f7c
0000000000168f6c	ldr	x8, [x19]
0000000000168f70	ldr	x8, [x8, #0x20]
0000000000168f74	mov	x0, x19
0000000000168f78	blr	x8
0000000000168f7c	sub	x8, x29, #0x28
0000000000168f80	str	x8, [sp, #0x20]
0000000000168f84	add	x0, sp, #0x20
0000000000168f88	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000168f8c	ldp	x29, x30, [sp, #0x60]
0000000000168f90	ldp	x20, x19, [sp, #0x50]
0000000000168f94	add	sp, sp, #0x70
0000000000168f98	ret
0000000000168f9c	mov	x19, x0
0000000000168fa0	sub	x8, x29, #0x28
0000000000168fa4	str	x8, [sp, #0x20]
0000000000168fa8	add	x0, sp, #0x20
0000000000168fac	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000168fb0	b	0x16901c
0000000000168fb4	mov	x19, x0
0000000000168fb8	ldrsb	w8, [sp, #0x1f]
0000000000168fbc	tbz	w8, #0x1f, 0x168fd0
0000000000168fc0	ldr	x0, [sp, #0x8]
0000000000168fc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000168fc8	b	0x168fd0
0000000000168fcc	mov	x19, x0
0000000000168fd0	ldrsb	w8, [sp, #0x37]
0000000000168fd4	tbz	w8, #0x1f, 0x16901c
0000000000168fd8	ldr	x0, [sp, #0x20]
0000000000168fdc	b	0x169018
0000000000168fe0	b	0x168ff0
0000000000168fe4	b	0x169008
0000000000168fe8	b	0x168ff0
0000000000168fec	b	0x169008
0000000000168ff0	mov	x19, x0
0000000000168ff4	ldrsb	w8, [sp, #0x37]
0000000000168ff8	tbz	w8, #0x1f, 0x16900c
0000000000168ffc	ldr	x0, [sp, #0x20]
0000000000169000	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169004	b	0x16900c
0000000000169008	mov	x19, x0
000000000016900c	ldursb	w8, [x29, #-0x11]
0000000000169010	tbz	w8, #0x1f, 0x16901c
0000000000169014	ldur	x0, [x29, #-0x28]
0000000000169018	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016901c	mov	x0, x19
0000000000169020	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerManagerDesktop::SortLibrariesByOrder(std::__1::vector<CDVariant, std::__1::allocator<CDVariant>> const&)`

- **符号原名**：`__ZN21MonomerManagerDesktop20SortLibrariesByOrderERKNSt3__16vectorI9CDVariantNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
0000000000169728	sub	sp, sp, #0xd0
000000000016972c	stp	x28, x27, [sp, #0x70]
0000000000169730	stp	x26, x25, [sp, #0x80]
0000000000169734	stp	x24, x23, [sp, #0x90]
0000000000169738	stp	x22, x21, [sp, #0xa0]
000000000016973c	stp	x20, x19, [sp, #0xb0]
0000000000169740	stp	x29, x30, [sp, #0xc0]
0000000000169744	add	x29, sp, #0xc0
0000000000169748	ldp	x8, x9, [x1]
000000000016974c	cmp	x9, x8
0000000000169750	b.eq	0x169854
0000000000169754	mov	x19, x1
0000000000169758	mov	x20, x0
000000000016975c	mov	x21, #0x0
0000000000169760	mov	x23, #0x0
0000000000169764	mov	w24, #0x48
0000000000169768	mov	x25, sp
000000000016976c	mov	x26, #0x8e39
0000000000169770	movk	x26, #0x38e3, lsl #16
0000000000169774	movk	x26, #0xe38e, lsl #32
0000000000169778	movk	x26, #0x8e38, lsl #48
000000000016977c	madd	x0, x23, x24, x8
0000000000169780	add	x8, sp, #0x18
0000000000169784	bl	__ZNK9CDVariant8AsStringEv
0000000000169788	mov	x8, sp
000000000016978c	mov	x0, x20
0000000000169790	bl	0x574dbc ; symbol stub for: __ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
0000000000169794	ldp	x27, x28, [sp]
0000000000169798	cmp	x27, x28
000000000016979c	b.eq	0x16981c
00000000001697a0	ldr	x0, [x27]
00000000001697a4	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
00000000001697a8	mov	x1, x0
00000000001697ac	add	x0, sp, #0x50
00000000001697b0	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001697b4	add	x0, sp, #0x30
00000000001697b8	add	x1, sp, #0x18
00000000001697bc	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001697c0	add	x0, sp, #0x50
00000000001697c4	add	x1, sp, #0x30
00000000001697c8	bl	0x5749f0 ; symbol stub for: __ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
00000000001697cc	mov	x22, x0
00000000001697d0	add	x0, sp, #0x30
00000000001697d4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000001697d8	add	x0, sp, #0x50
00000000001697dc	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000001697e0	tbnz	w22, #0x0, 0x1697f4
00000000001697e4	add	x27, x27, #0x10
00000000001697e8	cmp	x27, x28
00000000001697ec	b.ne	0x1697a0
00000000001697f0	mov	x27, x28
00000000001697f4	ldr	x8, [sp, #0x8]
00000000001697f8	cmp	x27, x8
00000000001697fc	b.eq	0x16981c
0000000000169800	ldr	x8, [sp]
0000000000169804	sub	x8, x27, x8
0000000000169808	asr	x1, x8, #4
000000000016980c	mov	x0, x20
0000000000169810	mov	x2, x21
0000000000169814	bl	0x573d6c ; symbol stub for: __ZN17cceMonomerManager31ChangeSharedLibraryOrderByIndexEmm
0000000000169818	add	x21, x21, #0x1
000000000016981c	str	x25, [sp, #0x50]
0000000000169820	add	x0, sp, #0x50
0000000000169824	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000169828	ldrsb	w8, [sp, #0x2f]
000000000016982c	tbz	w8, #0x1f, 0x169838
0000000000169830	ldr	x0, [sp, #0x18]
0000000000169834	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169838	add	x23, x23, #0x1
000000000016983c	ldp	x8, x9, [x19]
0000000000169840	sub	x9, x9, x8
0000000000169844	asr	x9, x9, #3
0000000000169848	mul	x9, x9, x26
000000000016984c	cmp	x23, x9
0000000000169850	b.lo	0x16977c
0000000000169854	ldp	x29, x30, [sp, #0xc0]
0000000000169858	ldp	x20, x19, [sp, #0xb0]
000000000016985c	ldp	x22, x21, [sp, #0xa0]
0000000000169860	ldp	x24, x23, [sp, #0x90]
0000000000169864	ldp	x26, x25, [sp, #0x80]
0000000000169868	ldp	x28, x27, [sp, #0x70]
000000000016986c	add	sp, sp, #0xd0
0000000000169870	ret
0000000000169874	b	0x1698a0
0000000000169878	mov	x19, x0
000000000016987c	b	0x1698b4
0000000000169880	mov	x19, x0
0000000000169884	add	x0, sp, #0x30
0000000000169888	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000016988c	b	0x169894
0000000000169890	mov	x19, x0
0000000000169894	add	x0, sp, #0x50
0000000000169898	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000016989c	b	0x1698a4
00000000001698a0	mov	x19, x0
00000000001698a4	mov	x8, sp
00000000001698a8	str	x8, [sp, #0x30]
00000000001698ac	add	x0, sp, #0x30
00000000001698b0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000001698b4	ldrsb	w8, [sp, #0x2f]
00000000001698b8	tbz	w8, #0x1f, 0x1698c4
00000000001698bc	ldr	x0, [sp, #0x18]
00000000001698c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001698c4	mov	x0, x19
00000000001698c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerManagerDesktop::SaveState()`

- **符号原名**：`__ZN21MonomerManagerDesktop9SaveStateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000016a370	sub	sp, sp, #0xb0
000000000016a374	stp	x20, x19, [sp, #0x90]
000000000016a378	stp	x29, x30, [sp, #0xa0]
000000000016a37c	add	x29, sp, #0xa0
000000000016a380	mov	x19, x0
000000000016a384	bl	__ZN21MonomerManagerDesktop27WriteUserLibraryPreferencesEv
000000000016a388	sub	x8, x29, #0x28
000000000016a38c	mov	x0, x19
000000000016a390	bl	0x574dbc ; symbol stub for: __ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
000000000016a394	stp	xzr, xzr, [x29, #-0x40]
000000000016a398	stur	xzr, [x29, #-0x30]
000000000016a39c	ldp	x19, x20, [x29, #-0x28]
000000000016a3a0	cmp	x19, x20
000000000016a3a4	b.eq	0x16a3d8
000000000016a3a8	ldr	x0, [x19]
000000000016a3ac	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000016a3b0	mov	x1, x0
000000000016a3b4	add	x0, sp, #0x18
000000000016a3b8	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016a3bc	sub	x0, x29, #0x40
000000000016a3c0	add	x1, sp, #0x18
000000000016a3c4	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000016a3c8	add	x0, sp, #0x18
000000000016a3cc	bl	__ZN9CDVariantD1Ev
000000000016a3d0	add	x19, x19, #0x10
000000000016a3d4	b	0x16a3a0
000000000016a3d8	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
000000000016a3dc	mov	x19, x0
000000000016a3e0	adrp	x1, 1200 ; 0x61a000
000000000016a3e4	add	x1, x1, #0xb87 ; literal pool for: "order"
000000000016a3e8	add	x0, sp, #0x18
000000000016a3ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a3f0	adrp	x1, 1200 ; 0x61a000
000000000016a3f4	add	x1, x1, #0xb8d ; literal pool for: "MonomerDatabases"
000000000016a3f8	mov	x0, sp
000000000016a3fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016a400	add	x1, sp, #0x18
000000000016a404	sub	x2, x29, #0x40
000000000016a408	mov	x3, sp
000000000016a40c	mov	x0, x19
000000000016a410	bl	__ZN17PreferenceManager16WriteVariantListERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI9CDVariantNS4_ISA_EEEES8_
000000000016a414	ldrsb	w8, [sp, #0x17]
000000000016a418	tbz	w8, #0x1f, 0x16a424
000000000016a41c	ldr	x0, [sp]
000000000016a420	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a424	ldrsb	w8, [sp, #0x2f]
000000000016a428	tbz	w8, #0x1f, 0x16a434
000000000016a42c	ldr	x0, [sp, #0x18]
000000000016a430	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a434	sub	x8, x29, #0x40
000000000016a438	str	x8, [sp, #0x18]
000000000016a43c	add	x0, sp, #0x18
000000000016a440	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000016a444	sub	x8, x29, #0x28
000000000016a448	str	x8, [sp, #0x18]
000000000016a44c	add	x0, sp, #0x18
000000000016a450	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000016a454	ldp	x29, x30, [sp, #0xa0]
000000000016a458	ldp	x20, x19, [sp, #0x90]
000000000016a45c	add	sp, sp, #0xb0
000000000016a460	ret
000000000016a464	mov	x19, x0
000000000016a468	ldrsb	w8, [sp, #0x17]
000000000016a46c	tbz	w8, #0x1f, 0x16a480
000000000016a470	ldr	x0, [sp]
000000000016a474	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a478	b	0x16a480
000000000016a47c	mov	x19, x0
000000000016a480	ldrsb	w8, [sp, #0x2f]
000000000016a484	tbz	w8, #0x1f, 0x16a4b0
000000000016a488	ldr	x0, [sp, #0x18]
000000000016a48c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016a490	b	0x16a4b0
000000000016a494	b	0x16a4ac
000000000016a498	b	0x16a4ac
000000000016a49c	mov	x19, x0
000000000016a4a0	add	x0, sp, #0x18
000000000016a4a4	bl	__ZN9CDVariantD1Ev
000000000016a4a8	b	0x16a4b0
000000000016a4ac	mov	x19, x0
000000000016a4b0	sub	x8, x29, #0x40
000000000016a4b4	str	x8, [sp, #0x18]
000000000016a4b8	add	x0, sp, #0x18
000000000016a4bc	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000016a4c0	sub	x8, x29, #0x28
000000000016a4c4	str	x8, [sp, #0x18]
000000000016a4c8	add	x0, sp, #0x18
000000000016a4cc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000016a4d0	mov	x0, x19
000000000016a4d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerManagerDesktop::CreateDefaultUserLibrary()`

- **符号原名**：`__ZN21MonomerManagerDesktop24CreateDefaultUserLibraryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
000000000016ac6c	sub	sp, sp, #0x80
000000000016ac70	stp	x20, x19, [sp, #0x60]
000000000016ac74	stp	x29, x30, [sp, #0x70]
000000000016ac78	add	x29, sp, #0x70
000000000016ac7c	mov	x19, x0
000000000016ac80	sub	x20, x29, #0x20
000000000016ac84	sub	x8, x29, #0x20
000000000016ac88	mov	w0, #0x1
000000000016ac8c	bl	__Z25GetUserMonomerLibraryFileb
000000000016ac90	ldur	x0, [x29, #-0x20]
000000000016ac94	cbz	x0, 0x16ad28
000000000016ac98	ldr	x8, [x0]
000000000016ac9c	ldr	x8, [x8, #0x70]
000000000016aca0	blr	x8
000000000016aca4	cbz	w0, 0x16ad28
000000000016aca8	adrp	x1, 1197 ; 0x617000
000000000016acac	add	x1, x1, #0xc29 ; literal pool for: "User"
000000000016acb0	add	x0, sp, #0x38
000000000016acb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016acb8	ldur	x0, [x29, #-0x20]
000000000016acbc	ldr	x8, [x0]
000000000016acc0	ldr	x9, [x8, #0x18]
000000000016acc4	add	x8, sp, #0x20
000000000016acc8	blr	x9
000000000016accc	adrp	x1, 1194 ; 0x614000
000000000016acd0	add	x1, x1, #0xcff ; literal pool for: ""
000000000016acd4	add	x0, sp, #0x8
000000000016acd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016acdc	add	x1, sp, #0x38
000000000016ace0	add	x2, sp, #0x20
000000000016ace4	add	x3, sp, #0x8
000000000016ace8	mov	x0, x19
000000000016acec	mov	w4, #0x0
000000000016acf0	mov	w5, #0x0
000000000016acf4	bl	__ZN21MonomerManagerDesktop13CreateLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_N21MonomerLibraryDesktop8LoadModeEb
000000000016acf8	ldrsb	w8, [sp, #0x1f]
000000000016acfc	tbz	w8, #0x1f, 0x16ad08
000000000016ad00	ldr	x0, [sp, #0x8]
000000000016ad04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016ad08	ldrsb	w8, [sp, #0x37]
000000000016ad0c	tbz	w8, #0x1f, 0x16ad18
000000000016ad10	ldr	x0, [sp, #0x20]
000000000016ad14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016ad18	ldrsb	w8, [sp, #0x4f]
000000000016ad1c	tbz	w8, #0x1f, 0x16ad28
000000000016ad20	ldr	x0, [sp, #0x38]
000000000016ad24	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016ad28	add	x0, x20, #0x8
000000000016ad2c	bl	__ZN5boost6detail12shared_countD2Ev
000000000016ad30	ldp	x29, x30, [sp, #0x70]
000000000016ad34	ldp	x20, x19, [sp, #0x60]
000000000016ad38	add	sp, sp, #0x80
000000000016ad3c	ret
000000000016ad40	mov	x19, x0
000000000016ad44	ldrsb	w8, [sp, #0x1f]
000000000016ad48	tbz	w8, #0x1f, 0x16ad5c
000000000016ad4c	ldr	x0, [sp, #0x8]
000000000016ad50	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016ad54	b	0x16ad5c
000000000016ad58	mov	x19, x0
000000000016ad5c	ldrsb	w8, [sp, #0x37]
000000000016ad60	tbz	w8, #0x1f, 0x16ad74
000000000016ad64	ldr	x0, [sp, #0x20]
000000000016ad68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016ad6c	b	0x16ad74
000000000016ad70	mov	x19, x0
000000000016ad74	ldrsb	w8, [sp, #0x4f]
000000000016ad78	tbz	w8, #0x1f, 0x16ad90
000000000016ad7c	ldr	x0, [sp, #0x38]
000000000016ad80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016ad84	b	0x16ad90
000000000016ad88	b	0x16ad8c
000000000016ad8c	mov	x19, x0
000000000016ad90	sub	x8, x29, #0x20
000000000016ad94	add	x0, x8, #0x8
000000000016ad98	bl	__ZN5boost6detail12shared_countD2Ev
000000000016ad9c	mov	x0, x19
000000000016ada0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerManagerDesktop::CreateLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MonomerLibraryDesktop::LoadMode, bool)`

- **符号原名**：`__ZN21MonomerManagerDesktop13CreateLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_N21MonomerLibraryDesktop8LoadModeEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
00000000001698cc	sub	sp, sp, #0x60
00000000001698d0	stp	x24, x23, [sp, #0x20]
00000000001698d4	stp	x22, x21, [sp, #0x30]
00000000001698d8	stp	x20, x19, [sp, #0x40]
00000000001698dc	stp	x29, x30, [sp, #0x50]
00000000001698e0	add	x29, sp, #0x50
00000000001698e4	mov	x22, x5
00000000001698e8	mov	x20, x4
00000000001698ec	mov	x21, x3
00000000001698f0	mov	x23, x2
00000000001698f4	mov	x24, x1
00000000001698f8	mov	x19, x0
00000000001698fc	add	x8, sp, #0x10
0000000000169900	bl	__ZN5boost11make_sharedI21MonomerLibraryDesktopJEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
0000000000169904	ldr	x0, [sp, #0x10]
0000000000169908	ldr	x8, [x0]
000000000016990c	ldr	x8, [x8, #0x10]
0000000000169910	mov	x1, x24
0000000000169914	blr	x8
0000000000169918	ldr	x0, [sp, #0x10]
000000000016991c	ldr	x8, [x0]
0000000000169920	ldr	x8, [x8, #0x18]
0000000000169924	mov	x1, x23
0000000000169928	blr	x8
000000000016992c	ldr	x0, [sp, #0x10]
0000000000169930	strb	w22, [x0, #0x60]
0000000000169934	cmp	w20, #0x1
0000000000169938	b.ne	0x16994c
000000000016993c	add	x0, x0, #0x90
0000000000169940	mov	x1, x21
0000000000169944	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000169948	ldr	x0, [sp, #0x10]
000000000016994c	str	w20, [x0, #0xb8]
0000000000169950	ldr	x8, [x0]
0000000000169954	ldr	x8, [x8, #0x28]
0000000000169958	blr	x8
000000000016995c	mov	x8, sp
0000000000169960	add	x20, x8, #0x8
0000000000169964	ldp	x9, x8, [sp, #0x10]
0000000000169968	stp	x9, x8, [sp]
000000000016996c	cbz	x8, 0x16997c
0000000000169970	add	x8, x8, #0x8
0000000000169974	mov	w9, #0x1
0000000000169978	ldadd	w9, w8, [x8]
000000000016997c	ldr	x8, [x19]
0000000000169980	ldr	x8, [x8, #0x18]
0000000000169984	mov	x1, sp
0000000000169988	mov	x0, x19
000000000016998c	blr	x8
0000000000169990	add	x8, sp, #0x10
0000000000169994	add	x19, x8, #0x8
0000000000169998	mov	x0, x20
000000000016999c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001699a0	mov	x0, x19
00000000001699a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000001699a8	ldp	x29, x30, [sp, #0x50]
00000000001699ac	ldp	x20, x19, [sp, #0x40]
00000000001699b0	ldp	x22, x21, [sp, #0x30]
00000000001699b4	ldp	x24, x23, [sp, #0x20]
00000000001699b8	add	sp, sp, #0x60
00000000001699bc	ret
00000000001699c0	mov	x19, x0
00000000001699c4	mov	x0, x20
00000000001699c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001699cc	b	0x1699d4
00000000001699d0	mov	x19, x0
00000000001699d4	add	x8, sp, #0x10
00000000001699d8	add	x0, x8, #0x8
00000000001699dc	bl	__ZN5boost6detail12shared_countD2Ev
00000000001699e0	mov	x0, x19
00000000001699e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerManagerDesktop::CreateSystemLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21MonomerManagerDesktop19CreateSystemLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
0000000000169024	sub	sp, sp, #0x70
0000000000169028	stp	x22, x21, [sp, #0x40]
000000000016902c	stp	x20, x19, [sp, #0x50]
0000000000169030	stp	x29, x30, [sp, #0x60]
0000000000169034	add	x29, sp, #0x60
0000000000169038	mov	x19, x1
000000000016903c	mov	x20, x0
0000000000169040	add	x21, sp, #0x30
0000000000169044	add	x8, sp, #0x30
0000000000169048	mov	x0, x2
000000000016904c	bl	__Z33GetSystemMonomerLibraryFileByNameRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000169050	ldr	x0, [sp, #0x30]
0000000000169054	cbz	x0, 0x1690c8
0000000000169058	ldr	x8, [x0]
000000000016905c	ldr	x8, [x8, #0x70]
0000000000169060	blr	x8
0000000000169064	cbz	w0, 0x1690c8
0000000000169068	ldr	x0, [sp, #0x30]
000000000016906c	ldr	x8, [x0]
0000000000169070	ldr	x9, [x8, #0x18]
0000000000169074	add	x8, sp, #0x18
0000000000169078	blr	x9
000000000016907c	adrp	x1, 1195 ; 0x614000
0000000000169080	add	x1, x1, #0xcff ; literal pool for: ""
0000000000169084	mov	x0, sp
0000000000169088	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016908c	add	x2, sp, #0x18
0000000000169090	mov	x3, sp
0000000000169094	mov	x0, x20
0000000000169098	mov	x1, x19
000000000016909c	mov	w4, #0x0
00000000001690a0	mov	w5, #0x1
00000000001690a4	bl	__ZN21MonomerManagerDesktop13CreateLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_N21MonomerLibraryDesktop8LoadModeEb
00000000001690a8	ldrsb	w8, [sp, #0x17]
00000000001690ac	tbz	w8, #0x1f, 0x1690b8
00000000001690b0	ldr	x0, [sp]
00000000001690b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001690b8	ldrsb	w8, [sp, #0x2f]
00000000001690bc	tbz	w8, #0x1f, 0x1690c8
00000000001690c0	ldr	x0, [sp, #0x18]
00000000001690c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001690c8	add	x0, x21, #0x8
00000000001690cc	bl	__ZN5boost6detail12shared_countD2Ev
00000000001690d0	ldp	x29, x30, [sp, #0x60]
00000000001690d4	ldp	x20, x19, [sp, #0x50]
00000000001690d8	ldp	x22, x21, [sp, #0x40]
00000000001690dc	add	sp, sp, #0x70
00000000001690e0	ret
00000000001690e4	mov	x19, x0
00000000001690e8	ldrsb	w8, [sp, #0x17]
00000000001690ec	tbz	w8, #0x1f, 0x169100
00000000001690f0	ldr	x0, [sp]
00000000001690f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001690f8	b	0x169100
00000000001690fc	mov	x19, x0
0000000000169100	ldrsb	w8, [sp, #0x2f]
0000000000169104	tbz	w8, #0x1f, 0x16911c
0000000000169108	ldr	x0, [sp, #0x18]
000000000016910c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169110	b	0x16911c
0000000000169114	b	0x169118
0000000000169118	mov	x19, x0
000000000016911c	add	x8, sp, #0x30
0000000000169120	add	x0, x8, #0x8
0000000000169124	bl	__ZN5boost6detail12shared_countD2Ev
0000000000169128	mov	x0, x19
000000000016912c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerManagerDesktop::IsReservedLibraryName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK21MonomerManagerDesktop21IsReservedLibraryNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000001699e8	sub	sp, sp, #0x90
00000000001699ec	stp	x22, x21, [sp, #0x60]
00000000001699f0	stp	x20, x19, [sp, #0x70]
00000000001699f4	stp	x29, x30, [sp, #0x80]
00000000001699f8	add	x29, sp, #0x80
00000000001699fc	mov	x19, x1
0000000000169a00	mov	x20, x0
0000000000169a04	add	x0, sp, #0x40
0000000000169a08	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000169a0c	adrp	x1, 1197 ; 0x616000
0000000000169a10	add	x1, x1, #0xe12 ; literal pool for: "Document"
0000000000169a14	add	x0, sp, #0x8
0000000000169a18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000169a1c	add	x0, sp, #0x20
0000000000169a20	add	x1, sp, #0x8
0000000000169a24	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000169a28	add	x0, sp, #0x40
0000000000169a2c	add	x1, sp, #0x20
0000000000169a30	bl	0x5749f0 ; symbol stub for: __ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
0000000000169a34	mov	x21, x0
0000000000169a38	add	x0, sp, #0x20
0000000000169a3c	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000169a40	ldrsb	w8, [sp, #0x1f]
0000000000169a44	tbz	w8, #0x1f, 0x169a50
0000000000169a48	ldr	x0, [sp, #0x8]
0000000000169a4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169a50	add	x0, sp, #0x40
0000000000169a54	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000169a58	tbz	w21, #0x0, 0x169a64
0000000000169a5c	mov	w0, #0x1
0000000000169a60	b	0x169a70
0000000000169a64	mov	x0, x20
0000000000169a68	mov	x1, x19
0000000000169a6c	bl	0x574db0 ; symbol stub for: __ZNK17cceMonomerManager21IsReservedLibraryNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000169a70	ldp	x29, x30, [sp, #0x80]
0000000000169a74	ldp	x20, x19, [sp, #0x70]
0000000000169a78	ldp	x22, x21, [sp, #0x60]
0000000000169a7c	add	sp, sp, #0x90
0000000000169a80	ret
0000000000169a84	mov	x19, x0
0000000000169a88	add	x0, sp, #0x20
0000000000169a8c	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000169a90	b	0x169a98
0000000000169a94	mov	x19, x0
0000000000169a98	ldrsb	w8, [sp, #0x1f]
0000000000169a9c	tbz	w8, #0x1f, 0x169ab0
0000000000169aa0	ldr	x0, [sp, #0x8]
0000000000169aa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000169aa8	b	0x169ab0
0000000000169aac	mov	x19, x0
0000000000169ab0	add	x0, sp, #0x40
0000000000169ab4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000169ab8	mov	x0, x19
0000000000169abc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerManagerDesktop::~MonomerManagerDesktop()`

- **符号原名**：`__ZN21MonomerManagerDesktopD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000016ae24	sub	sp, sp, #0x30
000000000016ae28	stp	x20, x19, [sp, #0x10]
000000000016ae2c	stp	x29, x30, [sp, #0x20]
000000000016ae30	add	x29, sp, #0x20
000000000016ae34	mov	x19, x0
000000000016ae38	adrp	x8, 1296 ; 0x67a000
000000000016ae3c	ldr	x8, [x8, #0xa40] ; literal pool symbol address: __ZTV17cceMonomerManager
000000000016ae40	add	x8, x8, #0x10
000000000016ae44	str	x8, [x0]
000000000016ae48	adrp	x8, 1307 ; 0x685000
000000000016ae4c	add	x8, x8, #0xd70
000000000016ae50	add	x8, x8, #0x10
000000000016ae54	str	x8, [x0, #0x48]
000000000016ae58	add	x0, x0, #0x58
000000000016ae5c	bl	__ZN5boost6detail12shared_countD2Ev
000000000016ae60	add	x0, x19, #0x40
000000000016ae64	bl	__ZN5boost6detail12shared_countD2Ev
000000000016ae68	add	x8, x19, #0x20
000000000016ae6c	str	x8, [sp, #0x8]
000000000016ae70	add	x0, sp, #0x8
000000000016ae74	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000016ae78	adrp	x8, 1307 ; 0x685000
000000000016ae7c	add	x8, x8, #0xde0
000000000016ae80	add	x8, x8, #0x10
000000000016ae84	str	x8, [x19, #0x8]
000000000016ae88	add	x0, x19, #0x18
000000000016ae8c	bl	__ZN5boost6detail12shared_countD2Ev
000000000016ae90	mov	x0, x19
000000000016ae94	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016ae98	ldp	x29, x30, [sp, #0x20]
000000000016ae9c	ldp	x20, x19, [sp, #0x10]
000000000016aea0	add	sp, sp, #0x30
000000000016aea4	ret
```

### `MonomerManagerDesktop::~MonomerManagerDesktop()`

- **符号原名**：`__ZN21MonomerManagerDesktopD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000016ada4	sub	sp, sp, #0x30
000000000016ada8	stp	x20, x19, [sp, #0x10]
000000000016adac	stp	x29, x30, [sp, #0x20]
000000000016adb0	add	x29, sp, #0x20
000000000016adb4	mov	x19, x0
000000000016adb8	adrp	x8, 1296 ; 0x67a000
000000000016adbc	ldr	x8, [x8, #0xa40] ; literal pool symbol address: __ZTV17cceMonomerManager
000000000016adc0	add	x8, x8, #0x10
000000000016adc4	str	x8, [x0]
000000000016adc8	adrp	x8, 1307 ; 0x685000
000000000016adcc	add	x8, x8, #0xd70
000000000016add0	add	x8, x8, #0x10
000000000016add4	str	x8, [x0, #0x48]
000000000016add8	add	x0, x0, #0x58
000000000016addc	bl	__ZN5boost6detail12shared_countD2Ev
000000000016ade0	add	x0, x19, #0x40
000000000016ade4	bl	__ZN5boost6detail12shared_countD2Ev
000000000016ade8	add	x8, x19, #0x20
000000000016adec	str	x8, [sp, #0x8]
000000000016adf0	add	x0, sp, #0x8
000000000016adf4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000016adf8	adrp	x8, 1307 ; 0x685000
000000000016adfc	add	x8, x8, #0xde0
000000000016ae00	add	x8, x8, #0x10
000000000016ae04	str	x8, [x19, #0x8]
000000000016ae08	add	x0, x19, #0x18
000000000016ae0c	bl	__ZN5boost6detail12shared_countD2Ev
000000000016ae10	mov	x0, x19
000000000016ae14	ldp	x29, x30, [sp, #0x20]
000000000016ae18	ldp	x20, x19, [sp, #0x10]
000000000016ae1c	add	sp, sp, #0x30
000000000016ae20	ret
```

### `MonomerManagerDesktop::AddLibrary(boost::shared_ptr<cceMonomerLibrary> const&)`

- **符号原名**：`__ZN21MonomerManagerDesktop10AddLibraryERKN5boost10shared_ptrI17cceMonomerLibraryEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000169ac0	stp	x20, x19, [sp, #-0x20]!
0000000000169ac4	stp	x29, x30, [sp, #0x10]
0000000000169ac8	add	x29, sp, #0x10
0000000000169acc	mov	x19, x1
0000000000169ad0	mov	x20, x0
0000000000169ad4	bl	0x573cf4 ; symbol stub for: __ZN17cceMonomerManager10AddLibraryERKN5boost10shared_ptrI17cceMonomerLibraryEE
0000000000169ad8	ldr	x1, [x19]
0000000000169adc	mov	x0, x20
0000000000169ae0	ldp	x29, x30, [sp, #0x10]
0000000000169ae4	ldp	x20, x19, [sp], #0x20
0000000000169ae8	b	0x573d78 ; symbol stub for: __ZN17cceMonomerManager43RemoveMatchingMonomersFromInMemoryLibrariesERK17cceMonomerLibrary
```


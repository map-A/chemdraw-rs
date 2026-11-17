# 类反汇编规范：`cceStaticCappingGroups`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceStaticCappingGroups::GetStaticCappingGroupByLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 35 | Complex |
| `cceStaticCappingGroups::GetStructureByLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 28 | Medium |
| `cceStaticCappingGroups::MakeKey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 67 | Complex |
| `cceStaticCappingGroups::GetInstance()` | 36 | Complex |
| `cceStaticCappingGroups::cceStaticCappingGroups()` | 1 | Trivial/Inline |
| `cceStaticCappingGroups::~cceStaticCappingGroups()` | 10 | Medium |
| `cceStaticCappingGroups::cceStaticCappingGroups()` | 558 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceStaticCappingGroups::cceStaticCappingGroups()`

- **符号原名**：`__ZN22cceStaticCappingGroupsC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：558 行

```asm
00000000003d8850	stp	x28, x27, [sp, #-0x60]!
00000000003d8854	stp	x26, x25, [sp, #0x10]
00000000003d8858	stp	x24, x23, [sp, #0x20]
00000000003d885c	stp	x22, x21, [sp, #0x30]
00000000003d8860	stp	x20, x19, [sp, #0x40]
00000000003d8864	stp	x29, x30, [sp, #0x50]
00000000003d8868	add	x29, sp, #0x50
00000000003d886c	sub	sp, sp, #0x4a0
00000000003d8870	adrp	x8, 1484 ; 0x9a4000
00000000003d8874	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d8878	ldr	x8, [x8]
00000000003d887c	stur	x8, [x29, #-0x60]
00000000003d8880	str	xzr, [x0, #0x10]
00000000003d8884	mov	x8, x0
00000000003d8888	str	xzr, [x8, #0x8]!
00000000003d888c	str	x0, [sp, #0x38]
00000000003d8890	str	x8, [x0]
00000000003d8894	adrp	x1, 1342 ; 0x916000
00000000003d8898	add	x1, x1, #0x415 ; literal pool for: "H"
00000000003d889c	add	x19, sp, #0x3a0
00000000003d88a0	add	x0, sp, #0x3a0
00000000003d88a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d88a8	add	x20, x19, #0x18
00000000003d88ac	adrp	x1, 1352 ; 0x920000
00000000003d88b0	add	x1, x1, #0x536 ; literal pool for: "OH"
00000000003d88b4	mov	x0, x20
00000000003d88b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d88bc	add	x19, sp, #0x3a0
00000000003d88c0	add	x20, x19, #0x30
00000000003d88c4	adrp	x1, 1342 ; 0x916000
00000000003d88c8	add	x1, x1, #0x4d9 ; literal pool for: "O"
00000000003d88cc	mov	x0, x20
00000000003d88d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d88d4	add	x20, x19, #0x48
00000000003d88d8	adrp	x1, 1360 ; 0x928000
00000000003d88dc	add	x1, x1, #0x5b9 ; literal pool for: "NH2"
00000000003d88e0	mov	x0, x20
00000000003d88e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d88e8	add	x19, sp, #0x3a0
00000000003d88ec	add	x20, x19, #0x60
00000000003d88f0	adrp	x1, 1360 ; 0x928000
00000000003d88f4	add	x1, x1, #0x5bd ; literal pool for: "5'p"
00000000003d88f8	mov	x0, x20
00000000003d88fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8900	add	x20, x19, #0x78
00000000003d8904	adrp	x1, 1360 ; 0x928000
00000000003d8908	add	x1, x1, #0x5c1 ; literal pool for: "5'r"
00000000003d890c	mov	x0, x20
00000000003d8910	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8914	add	x19, sp, #0x3a0
00000000003d8918	add	x20, x19, #0x90
00000000003d891c	adrp	x1, 1360 ; 0x928000
00000000003d8920	add	x1, x1, #0x5c5 ; literal pool for: "5'd"
00000000003d8924	mov	x0, x20
00000000003d8928	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d892c	add	x20, x19, #0xa8
00000000003d8930	adrp	x1, 1360 ; 0x928000
00000000003d8934	add	x1, x1, #0x5c9 ; literal pool for: "3'p"
00000000003d8938	mov	x0, x20
00000000003d893c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8940	add	x19, sp, #0x3a0
00000000003d8944	add	x20, x19, #0xc0
00000000003d8948	adrp	x1, 1360 ; 0x928000
00000000003d894c	add	x1, x1, #0x5cd ; literal pool for: "3'r"
00000000003d8950	mov	x0, x20
00000000003d8954	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8958	add	x20, x19, #0xd8
00000000003d895c	adrp	x1, 1360 ; 0x928000
00000000003d8960	add	x1, x1, #0x5d1 ; literal pool for: "3'd"
00000000003d8964	mov	x0, x20
00000000003d8968	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d896c	adrp	x1, 1342 ; 0x916000
00000000003d8970	add	x1, x1, #0x415 ; literal pool for: "H"
00000000003d8974	add	x19, sp, #0x2b0
00000000003d8978	add	x0, sp, #0x2b0
00000000003d897c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8980	add	x20, x19, #0x18
00000000003d8984	adrp	x1, 1352 ; 0x920000
00000000003d8988	add	x1, x1, #0x536 ; literal pool for: "OH"
00000000003d898c	mov	x0, x20
00000000003d8990	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8994	add	x19, sp, #0x2b0
00000000003d8998	add	x20, x19, #0x30
00000000003d899c	adrp	x1, 1352 ; 0x920000
00000000003d89a0	add	x1, x1, #0x536 ; literal pool for: "OH"
00000000003d89a4	mov	x0, x20
00000000003d89a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d89ac	add	x20, x19, #0x48
00000000003d89b0	adrp	x1, 1360 ; 0x928000
00000000003d89b4	add	x1, x1, #0x5b9 ; literal pool for: "NH2"
00000000003d89b8	mov	x0, x20
00000000003d89bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d89c0	add	x19, sp, #0x2b0
00000000003d89c4	add	x20, x19, #0x60
00000000003d89c8	adrp	x1, 1352 ; 0x920000
00000000003d89cc	add	x1, x1, #0x536 ; literal pool for: "OH"
00000000003d89d0	mov	x0, x20
00000000003d89d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d89d8	add	x20, x19, #0x78
00000000003d89dc	adrp	x1, 1342 ; 0x916000
00000000003d89e0	add	x1, x1, #0x415 ; literal pool for: "H"
00000000003d89e4	mov	x0, x20
00000000003d89e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d89ec	add	x19, sp, #0x2b0
00000000003d89f0	add	x20, x19, #0x90
00000000003d89f4	adrp	x1, 1342 ; 0x916000
00000000003d89f8	add	x1, x1, #0x415 ; literal pool for: "H"
00000000003d89fc	mov	x0, x20
00000000003d8a00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8a04	add	x20, x19, #0xa8
00000000003d8a08	adrp	x1, 1352 ; 0x920000
00000000003d8a0c	add	x1, x1, #0x536 ; literal pool for: "OH"
00000000003d8a10	mov	x0, x20
00000000003d8a14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8a18	add	x19, sp, #0x2b0
00000000003d8a1c	add	x20, x19, #0xc0
00000000003d8a20	adrp	x1, 1342 ; 0x916000
00000000003d8a24	add	x1, x1, #0x415 ; literal pool for: "H"
00000000003d8a28	mov	x0, x20
00000000003d8a2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8a30	add	x20, x19, #0xd8
00000000003d8a34	adrp	x1, 1342 ; 0x916000
00000000003d8a38	add	x1, x1, #0x415 ; literal pool for: "H"
00000000003d8a3c	mov	x0, x20
00000000003d8a40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d8a44	mov	x21, #0x0
00000000003d8a48	add	x10, sp, #0x1a8
00000000003d8a4c	add	x22, x10, #0x8
00000000003d8a50	add	x8, sp, #0xb0
00000000003d8a54	add	x9, x8, #0x8
00000000003d8a58	add	x8, sp, #0x118
00000000003d8a5c	add	x8, x8, #0x8
00000000003d8a60	stp	x9, x8, [sp, #0x20]
00000000003d8a64	add	x8, sp, #0x40
00000000003d8a68	add	x9, x8, #0x8
00000000003d8a6c	str	x9, [sp, #0x18]
00000000003d8a70	add	x9, sp, #0xc0
00000000003d8a74	add	x11, x9, #0x38
00000000003d8a78	add	x9, x9, #0x18
00000000003d8a7c	stp	x11, x9, [sp, #0x8]
00000000003d8a80	add	x8, x8, #0x50
00000000003d8a84	str	x8, [sp]
00000000003d8a88	add	x8, sp, #0x128
00000000003d8a8c	adrp	x9, 1536 ; 0x9d8000
00000000003d8a90	add	x9, x9, #0x6c8
00000000003d8a94	add	x8, x8, #0x8
00000000003d8a98	str	x8, [sp, #0x30]
00000000003d8a9c	ldr	x23, [x9]
00000000003d8aa0	ldr	x24, [x9, #0x18]
00000000003d8aa4	add	x28, x10, #0x70
00000000003d8aa8	mov	w27, #0x1
00000000003d8aac	adrp	x8, 1536 ; 0x9d8000
00000000003d8ab0	add	x8, x8, #0x750
00000000003d8ab4	add	x25, x8, #0x10
00000000003d8ab8	add	x8, x21, x21, lsl #1
00000000003d8abc	add	x9, sp, #0x2b0
00000000003d8ac0	add	x26, x9, x8, lsl #3
00000000003d8ac4	add	x9, sp, #0x3a0
00000000003d8ac8	add	x19, x9, x8, lsl #3
00000000003d8acc	mov	w20, #0x1
00000000003d8ad0	add	x0, sp, #0x1a8
00000000003d8ad4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003d8ad8	add	x0, sp, #0x1a8
00000000003d8adc	adrp	x1, 1341 ; 0x915000
00000000003d8ae0	add	x1, x1, #0x3cf ; literal pool for: "R"
00000000003d8ae4	mov	w2, #0x1
00000000003d8ae8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003d8aec	mov	x1, x20
00000000003d8af0	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000003d8af4	add	x8, sp, #0x190
00000000003d8af8	mov	x0, x22
00000000003d8afc	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003d8b00	ldrsb	w8, [x26, #0x17]
00000000003d8b04	tbnz	w8, #0x1f, 0x3d8b1c
00000000003d8b08	ldr	q0, [x26]
00000000003d8b0c	str	q0, [sp, #0x170]
00000000003d8b10	ldr	x8, [x26, #0x10]
00000000003d8b14	str	x8, [sp, #0x180]
00000000003d8b18	b	0x3d8b28
00000000003d8b1c	ldp	x1, x2, [x26]
00000000003d8b20	add	x0, sp, #0x170
00000000003d8b24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003d8b28	add	x8, sp, #0x138
00000000003d8b2c	add	x1, sp, #0x190
00000000003d8b30	adrp	x0, 1343 ; 0x917000
00000000003d8b34	add	x0, x0, #0x84f ; literal pool for: "["
00000000003d8b38	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000003d8b3c	add	x0, sp, #0x138
00000000003d8b40	adrp	x1, 1360 ; 0x928000
00000000003d8b44	add	x1, x1, #0x5d5 ; literal pool for: "]["
00000000003d8b48	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003d8b4c	ldr	q0, [x0]
00000000003d8b50	ldr	x8, [x0, #0x10]
00000000003d8b54	str	x8, [sp, #0xd0]
00000000003d8b58	str	q0, [sp, #0xc0]
00000000003d8b5c	stp	xzr, xzr, [x0, #0x8]
00000000003d8b60	str	xzr, [x0]
00000000003d8b64	ldrb	w8, [sp, #0x187]
00000000003d8b68	sxtb	w9, w8
00000000003d8b6c	ldp	x10, x11, [sp, #0x170]
00000000003d8b70	cmp	w9, #0x0
00000000003d8b74	add	x9, sp, #0x170
00000000003d8b78	csel	x1, x10, x9, lt
00000000003d8b7c	csel	x2, x11, x8, lt
00000000003d8b80	add	x0, sp, #0xc0
00000000003d8b84	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003d8b88	ldr	q0, [x0]
00000000003d8b8c	ldr	x8, [x0, #0x10]
00000000003d8b90	str	x8, [sp, #0x50]
00000000003d8b94	str	q0, [sp, #0x40]
00000000003d8b98	stp	xzr, xzr, [x0, #0x8]
00000000003d8b9c	str	xzr, [x0]
00000000003d8ba0	add	x0, sp, #0x40
00000000003d8ba4	adrp	x1, 1343 ; 0x917000
00000000003d8ba8	add	x1, x1, #0x857 ; literal pool for: "]"
00000000003d8bac	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003d8bb0	ldr	q0, [x0]
00000000003d8bb4	ldr	x8, [x0, #0x10]
00000000003d8bb8	str	x8, [sp, #0x160]
00000000003d8bbc	str	q0, [sp, #0x150]
00000000003d8bc0	stp	xzr, xzr, [x0, #0x8]
00000000003d8bc4	str	xzr, [x0]
00000000003d8bc8	ldrsb	w8, [sp, #0x57]
00000000003d8bcc	tbz	w8, #0x1f, 0x3d8bd8
00000000003d8bd0	ldr	x0, [sp, #0x40]
00000000003d8bd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d8bd8	ldrsb	w8, [sp, #0xd7]
00000000003d8bdc	tbz	w8, #0x1f, 0x3d8be8
00000000003d8be0	ldr	x0, [sp, #0xc0]
00000000003d8be4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d8be8	ldrsb	w8, [sp, #0x14f]
00000000003d8bec	tbz	w8, #0x1f, 0x3d8bf8
00000000003d8bf0	ldr	x0, [sp, #0x138]
00000000003d8bf4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d8bf8	add	x0, sp, #0x150
00000000003d8bfc	mov	w1, #0x0
00000000003d8c00	mov	x2, #0x0
00000000003d8c04	mov	x3, #0x0
00000000003d8c08	mov	x4, #0x0
00000000003d8c0c	bl	__Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
00000000003d8c10	cbz	x0, 0x3d8c34
00000000003d8c14	adrp	x1, 1514 ; 0x9c2000
00000000003d8c18	add	x1, x1, #0x98
00000000003d8c1c	adrp	x2, 1533 ; 0x9d5000
00000000003d8c20	add	x2, x2, #0xc68
00000000003d8c24	mov	x3, #0x0
00000000003d8c28	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003d8c2c	mov	x1, x0
00000000003d8c30	b	0x3d8c38
00000000003d8c34	mov	x1, #0x0
; ... (truncated 308 instructions)
```

### `cceStaticCappingGroups::MakeKey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN22cceStaticCappingGroups7MakeKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000003d8688	sub	sp, sp, #0x140
00000000003d868c	stp	x22, x21, [sp, #0x110]
00000000003d8690	stp	x20, x19, [sp, #0x120]
00000000003d8694	stp	x29, x30, [sp, #0x130]
00000000003d8698	add	x29, sp, #0x130
00000000003d869c	mov	x20, x1
00000000003d86a0	mov	x21, x0
00000000003d86a4	mov	x19, x8
00000000003d86a8	add	x0, sp, #0x8
00000000003d86ac	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003d86b0	ldrb	w8, [x21, #0x17]
00000000003d86b4	sxtb	w9, w8
00000000003d86b8	ldp	x10, x11, [x21]
00000000003d86bc	cmp	w9, #0x0
00000000003d86c0	csel	x1, x10, x21, lt
00000000003d86c4	csel	x2, x11, x8, lt
00000000003d86c8	add	x0, sp, #0x8
00000000003d86cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003d86d0	adrp	x1, 1348 ; 0x91c000
00000000003d86d4	add	x1, x1, #0x21e ; literal pool for: "--"
00000000003d86d8	mov	w2, #0x2
00000000003d86dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003d86e0	ldrb	w8, [x20, #0x17]
00000000003d86e4	sxtb	w9, w8
00000000003d86e8	ldp	x10, x11, [x20]
00000000003d86ec	cmp	w9, #0x0
00000000003d86f0	csel	x1, x10, x20, lt
00000000003d86f4	csel	x2, x11, x8, lt
00000000003d86f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003d86fc	add	x21, sp, #0x8
00000000003d8700	add	x20, x21, #0x8
00000000003d8704	mov	x8, x19
00000000003d8708	mov	x0, x20
00000000003d870c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003d8710	adrp	x19, 1536 ; 0x9d8000
00000000003d8714	add	x19, x19, #0x6c8
00000000003d8718	ldr	x8, [x19]
00000000003d871c	str	x8, [sp, #0x8]
00000000003d8720	ldr	x9, [x19, #0x18]
00000000003d8724	ldur	x8, [x8, #-0x18]
00000000003d8728	str	x9, [x21, x8]
00000000003d872c	adrp	x8, 1536 ; 0x9d8000
00000000003d8730	add	x8, x8, #0x750
00000000003d8734	add	x8, x8, #0x10
00000000003d8738	str	x8, [sp, #0x10]
00000000003d873c	ldrsb	w8, [sp, #0x67]
00000000003d8740	tbz	w8, #0x1f, 0x3d874c
00000000003d8744	ldr	x0, [sp, #0x50]
00000000003d8748	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d874c	mov	x0, x20
00000000003d8750	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003d8754	add	x1, x19, #0x8
00000000003d8758	add	x19, sp, #0x8
00000000003d875c	add	x0, sp, #0x8
00000000003d8760	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003d8764	add	x0, x19, #0x70
00000000003d8768	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003d876c	ldp	x29, x30, [sp, #0x130]
00000000003d8770	ldp	x20, x19, [sp, #0x120]
00000000003d8774	ldp	x22, x21, [sp, #0x110]
00000000003d8778	add	sp, sp, #0x140
00000000003d877c	ret
00000000003d8780	mov	x19, x0
00000000003d8784	add	x0, sp, #0x8
00000000003d8788	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003d878c	mov	x0, x19
00000000003d8790	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceStaticCappingGroups::GetInstance()`

- **符号原名**：`__ZN22cceStaticCappingGroups11GetInstanceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000003d8794	stp	x20, x19, [sp, #-0x20]!
00000000003d8798	stp	x29, x30, [sp, #0x10]
00000000003d879c	add	x29, sp, #0x10
00000000003d87a0	adrp	x8, 1560 ; 0x9f0000
00000000003d87a4	add	x8, x8, #0xd0
00000000003d87a8	ldaprb	w8, [x8]
00000000003d87ac	tbz	w8, #0x0, 0x3d87c4
00000000003d87b0	adrp	x0, 1560 ; 0x9f0000
00000000003d87b4	add	x0, x0, #0xb8
00000000003d87b8	ldp	x29, x30, [sp, #0x10]
00000000003d87bc	ldp	x20, x19, [sp], #0x20
00000000003d87c0	ret
00000000003d87c4	adrp	x0, 1560 ; 0x9f0000
00000000003d87c8	add	x0, x0, #0xd0
00000000003d87cc	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000003d87d0	cbz	w0, 0x3d87b0
00000000003d87d4	adrp	x0, 1560 ; 0x9f0000
00000000003d87d8	add	x0, x0, #0xb8
00000000003d87dc	bl	__ZN22cceStaticCappingGroupsC2Ev
00000000003d87e0	adrp	x0, 0 ; 0x3d8000
00000000003d87e4	add	x0, x0, #0x828
00000000003d87e8	adrp	x1, 1560 ; 0x9f0000
00000000003d87ec	add	x1, x1, #0xb8
00000000003d87f0	adrp	x2, -984 ; 0x0
00000000003d87f4	add	x2, x2, #0x0
00000000003d87f8	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000003d87fc	adrp	x0, 1560 ; 0x9f0000
00000000003d8800	add	x0, x0, #0xd0
00000000003d8804	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000003d8808	b	0x3d87b0
00000000003d880c	mov	x19, x0
00000000003d8810	adrp	x0, 1560 ; 0x9f0000
00000000003d8814	add	x0, x0, #0xd0
00000000003d8818	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000003d881c	mov	x0, x19
00000000003d8820	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceStaticCappingGroups::GetStaticCappingGroupByLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22cceStaticCappingGroups28GetStaticCappingGroupByLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000003d8544	stp	x22, x21, [sp, #-0x30]!
00000000003d8548	stp	x20, x19, [sp, #0x10]
00000000003d854c	stp	x29, x30, [sp, #0x20]
00000000003d8550	add	x29, sp, #0x20
00000000003d8554	mov	x21, x0
00000000003d8558	mov	x19, x8
00000000003d855c	movi.2d	v0, #0000000000000000
00000000003d8560	stp	q0, q0, [x8, #0x20]
00000000003d8564	stp	q0, q0, [x8]
00000000003d8568	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE21cceStaticCappingGroupEENS_19__map_value_compareIS7_S9_25CaseInsensitiveComparatorLb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000003d856c	mov	x20, x0
00000000003d8570	add	x8, x21, #0x8
00000000003d8574	cmp	x8, x0
00000000003d8578	b.eq	0x3d85ac
00000000003d857c	add	x1, x20, #0x38
00000000003d8580	mov	x0, x19
00000000003d8584	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003d8588	add	x0, x19, #0x18
00000000003d858c	add	x1, x20, #0x50
00000000003d8590	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003d8594	add	x0, x19, #0x30
00000000003d8598	add	x1, x20, #0x68
00000000003d859c	ldp	x29, x30, [sp, #0x20]
00000000003d85a0	ldp	x20, x19, [sp, #0x10]
00000000003d85a4	ldp	x22, x21, [sp], #0x30
00000000003d85a8	b	__ZN5boost10shared_ptrIK11CDXDocumentEaSERKS3_
00000000003d85ac	ldp	x29, x30, [sp, #0x20]
00000000003d85b0	ldp	x20, x19, [sp, #0x10]
00000000003d85b4	ldp	x22, x21, [sp], #0x30
00000000003d85b8	ret
00000000003d85bc	mov	x20, x0
00000000003d85c0	mov	x0, x19
00000000003d85c4	bl	__ZN21cceStaticCappingGroupD1Ev
00000000003d85c8	mov	x0, x20
00000000003d85cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceStaticCappingGroups::GetStructureByLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22cceStaticCappingGroups19GetStructureByLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003d8618	sub	sp, sp, #0x60
00000000003d861c	stp	x20, x19, [sp, #0x40]
00000000003d8620	stp	x29, x30, [sp, #0x50]
00000000003d8624	add	x29, sp, #0x50
00000000003d8628	mov	x19, x8
00000000003d862c	mov	x20, sp
00000000003d8630	mov	x8, sp
00000000003d8634	bl	__ZNK22cceStaticCappingGroups28GetStaticCappingGroupByLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003d8638	add	x0, x20, #0x38
00000000003d863c	ldp	x9, x8, [sp, #0x30]
00000000003d8640	stp	x9, x8, [x19]
00000000003d8644	cbz	x8, 0x3d8654
00000000003d8648	add	x8, x8, #0x8
00000000003d864c	mov	w9, #0x1
00000000003d8650	ldadd	w9, w8, [x8]
00000000003d8654	bl	__ZN5boost6detail12shared_countD2Ev
00000000003d8658	ldrsb	w8, [sp, #0x2f]
00000000003d865c	tbz	w8, #0x1f, 0x3d8668
00000000003d8660	ldr	x0, [sp, #0x18]
00000000003d8664	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d8668	ldrsb	w8, [sp, #0x17]
00000000003d866c	tbz	w8, #0x1f, 0x3d8678
00000000003d8670	ldr	x0, [sp]
00000000003d8674	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d8678	ldp	x29, x30, [sp, #0x50]
00000000003d867c	ldp	x20, x19, [sp, #0x40]
00000000003d8680	add	sp, sp, #0x60
00000000003d8684	ret
```

### `cceStaticCappingGroups::~cceStaticCappingGroups()`

- **符号原名**：`__ZN22cceStaticCappingGroupsD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000003d8828	stp	x20, x19, [sp, #-0x20]!
00000000003d882c	stp	x29, x30, [sp, #0x10]
00000000003d8830	add	x29, sp, #0x10
00000000003d8834	mov	x19, x0
00000000003d8838	ldr	x1, [x0, #0x8]
00000000003d883c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE21cceStaticCappingGroupEENS_19__map_value_compareIS7_S9_25CaseInsensitiveComparatorLb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003d8840	mov	x0, x19
00000000003d8844	ldp	x29, x30, [sp, #0x10]
00000000003d8848	ldp	x20, x19, [sp], #0x20
00000000003d884c	ret
```


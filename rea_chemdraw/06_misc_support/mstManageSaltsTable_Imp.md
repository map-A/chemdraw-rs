# 类反汇编规范：`mstManageSaltsTable_Imp`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstManageSaltsTable_Imp::mstManageSaltsTable_Imp(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `mstManageSaltsTable_Imp::SetDatabase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 33 | Complex |
| `mstManageSaltsTable_Imp::Load(ccIdentifyIncidentalFragments&)` | 62 | Complex |
| `mstManageSaltsTable_Imp::AddFragment(ccMolecule const&, ccIdentifyIncidentalFragments&)` | 41 | Complex |
| `mstManageSaltsTable_Imp::RemoveFragment(ccMolecule const&, ccIdentifyIncidentalFragments&)` | 66 | Complex |
| `mstManageSaltsTable_Imp::mstManageSaltsTable_Imp(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 45 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstManageSaltsTable_Imp::RemoveFragment(ccMolecule const&, ccIdentifyIncidentalFragments&)`

- **符号原名**：`__ZN23mstManageSaltsTable_Imp14RemoveFragmentERK10ccMoleculeR29ccIdentifyIncidentalFragments`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
0000000000016c00	sub	sp, sp, #0x90
0000000000016c04	stp	x22, x21, [sp, #0x60]
0000000000016c08	stp	x20, x19, [sp, #0x70]
0000000000016c0c	stp	x29, x30, [sp, #0x80]
0000000000016c10	add	x29, sp, #0x80
0000000000016c14	mov	x19, x2
0000000000016c18	mov	x21, x1
0000000000016c1c	add	x20, x0, #0x18
0000000000016c20	bl	__ZN29ccIdentifyIncidentalFragments23GetSearchOptionsForAbasEv
0000000000016c24	mov	x1, x0
0000000000016c28	mov	x0, sp
0000000000016c2c	mov	x2, x21
0000000000016c30	mov	w3, #0x0
0000000000016c34	mov	x4, #0x0
0000000000016c38	mov	x5, #0x0
0000000000016c3c	bl	__ZN8MolQueryC1ERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnershipPKcS8_
0000000000016c40	mov	x1, sp
0000000000016c44	mov	x0, x20
0000000000016c48	mov	x2, #0x0
0000000000016c4c	mov	x3, #0x0
0000000000016c50	mov	x4, #0x0
0000000000016c54	bl	__ZN5MolDB10PrepSearchERK8MolQueryP14csTimeout_BasePFbRK22AbasHitMapPerComponentPvES8_
0000000000016c58	mov	x0, sp
0000000000016c5c	bl	__ZN8MolQueryD1Ev
0000000000016c60	mov	x0, sp
0000000000016c64	mov	w1, #0x1
0000000000016c68	bl	__ZN11csSetVectorC1Ei
0000000000016c6c	mov	x1, sp
0000000000016c70	mov	x0, x20
0000000000016c74	mov	x2, #0x0
0000000000016c78	mov	x3, #0x0
0000000000016c7c	bl	__ZNK5MolDB8DoSearchER7HitListP14csTimeout_BasePFvRS2_iE
0000000000016c80	tbz	w0, #0x0, 0x16cb4
0000000000016c84	ldp	x8, x9, [sp, #0x8]
0000000000016c88	cmp	x8, x9
0000000000016c8c	b.eq	0x16c98
0000000000016c90	ldr	w1, [x8]
0000000000016c94	b	0x16c9c
0000000000016c98	mov	w1, #-0x1
0000000000016c9c	mov	x0, x20
0000000000016ca0	mov	w2, #0x0
0000000000016ca4	mov	w3, #0x0
0000000000016ca8	bl	__ZN5MolDB9DeleteMolEibb
0000000000016cac	mov	x0, x19
0000000000016cb0	bl	__ZN29ccIdentifyIncidentalFragments23ClearCustomFragmentListEv
0000000000016cb4	ldr	x0, [sp, #0x8]
0000000000016cb8	cbz	x0, 0x16cc4
0000000000016cbc	str	x0, [sp, #0x10]
0000000000016cc0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000016cc4	ldp	x29, x30, [sp, #0x80]
0000000000016cc8	ldp	x20, x19, [sp, #0x70]
0000000000016ccc	ldp	x22, x21, [sp, #0x60]
0000000000016cd0	add	sp, sp, #0x90
0000000000016cd4	ret
0000000000016cd8	b	0x16cdc
0000000000016cdc	mov	x19, x0
0000000000016ce0	ldr	x0, [sp, #0x8]
0000000000016ce4	cbz	x0, 0x16d00
0000000000016ce8	str	x0, [sp, #0x10]
0000000000016cec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000016cf0	b	0x16d00
0000000000016cf4	mov	x19, x0
0000000000016cf8	mov	x0, sp
0000000000016cfc	bl	__ZN8MolQueryD1Ev
0000000000016d00	mov	x0, x19
0000000000016d04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstManageSaltsTable_Imp::Load(ccIdentifyIncidentalFragments&)`

- **符号原名**：`__ZN23mstManageSaltsTable_Imp4LoadER29ccIdentifyIncidentalFragments`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
0000000000016a54	stp	x24, x23, [sp, #-0x40]!
0000000000016a58	stp	x22, x21, [sp, #0x10]
0000000000016a5c	stp	x20, x19, [sp, #0x20]
0000000000016a60	stp	x29, x30, [sp, #0x30]
0000000000016a64	add	x29, sp, #0x30
0000000000016a68	mov	x19, x1
0000000000016a6c	add	x20, x0, #0x18
0000000000016a70	mov	x0, x20
0000000000016a74	bl	__ZNK9MolDB_Mst5NMolsEv
0000000000016a78	cmp	w0, #0x1
0000000000016a7c	b.lt	0x16b1c
0000000000016a80	mov	w21, #0x0
0000000000016a84	adrp	x22, 2476 ; 0x9c2000
0000000000016a88	add	x22, x22, #0x98
0000000000016a8c	adrp	x23, 2495 ; 0x9d5000
0000000000016a90	add	x23, x23, #0xc68
0000000000016a94	add	w21, w21, #0x1
0000000000016a98	mov	x0, x20
0000000000016a9c	mov	x1, x21
0000000000016aa0	mov	x2, #0x0
0000000000016aa4	mov	w3, #0x0
0000000000016aa8	bl	__ZNK5MolDB6GetMolEiPP5ccErrb
0000000000016aac	cbz	x0, 0x16b0c
0000000000016ab0	mov	x1, x22
0000000000016ab4	mov	x2, x23
0000000000016ab8	mov	x3, #0x0
0000000000016abc	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000016ac0	cbz	x0, 0x16b0c
0000000000016ac4	mov	x24, x0
0000000000016ac8	ldr	x8, [x0]
0000000000016acc	ldr	x8, [x8, #0x128]
0000000000016ad0	blr	x8
0000000000016ad4	tbnz	w0, #0x0, 0x16afc
0000000000016ad8	mov	x0, x19
0000000000016adc	mov	x1, x24
0000000000016ae0	mov	w2, #0x0
0000000000016ae4	mov	w3, #0x0
0000000000016ae8	mov	w4, #0x0
0000000000016aec	mov	x5, #0x0
0000000000016af0	mov	w6, #0x0
0000000000016af4	mov	x7, #0x0
0000000000016af8	bl	__ZN29ccIdentifyIncidentalFragments22RegisterCustomFragmentERK10ccMoleculeibbPKcbPP5ccErr
0000000000016afc	ldr	x8, [x24]
0000000000016b00	ldr	x8, [x8, #0x8]
0000000000016b04	mov	x0, x24
0000000000016b08	blr	x8
0000000000016b0c	mov	x0, x20
0000000000016b10	bl	__ZNK9MolDB_Mst5NMolsEv
0000000000016b14	cmp	w21, w0
0000000000016b18	b.lt	0x16a94
0000000000016b1c	ldp	x29, x30, [sp, #0x30]
0000000000016b20	ldp	x20, x19, [sp, #0x20]
0000000000016b24	ldp	x22, x21, [sp, #0x10]
0000000000016b28	ldp	x24, x23, [sp], #0x40
0000000000016b2c	ret
0000000000016b30	mov	x19, x0
0000000000016b34	ldr	x8, [x24]
0000000000016b38	ldr	x8, [x8, #0x8]
0000000000016b3c	mov	x0, x24
0000000000016b40	blr	x8
0000000000016b44	mov	x0, x19
0000000000016b48	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstManageSaltsTable_Imp::mstManageSaltsTable_Imp(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN23mstManageSaltsTable_ImpC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
0000000000016d08	stp	x22, x21, [sp, #-0x30]!
0000000000016d0c	stp	x20, x19, [sp, #0x10]
0000000000016d10	stp	x29, x30, [sp, #0x20]
0000000000016d14	add	x29, sp, #0x20
0000000000016d18	mov	x20, x1
0000000000016d1c	mov	x19, x0
0000000000016d20	ldrsb	w8, [x1, #0x17]
0000000000016d24	tbnz	w8, #0x1f, 0x16d3c
0000000000016d28	ldr	q0, [x20]
0000000000016d2c	ldr	x8, [x20, #0x10]
0000000000016d30	str	x8, [x19, #0x10]
0000000000016d34	str	q0, [x19]
0000000000016d38	b	0x16d48
0000000000016d3c	ldp	x1, x2, [x20]
0000000000016d40	mov	x0, x19
0000000000016d44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000016d48	add	x21, x19, #0x18
0000000000016d4c	mov	x0, x21
0000000000016d50	bl	__ZN9MolDB_MstC1Ev
0000000000016d54	ldrb	w8, [x20, #0x17]
0000000000016d58	sxtb	w9, w8
0000000000016d5c	ldr	x10, [x20, #0x8]
0000000000016d60	cmp	w9, #0x0
0000000000016d64	csel	x8, x10, x8, lt
0000000000016d68	cbz	x8, 0x16d7c
0000000000016d6c	mov	x0, x19
0000000000016d70	mov	x1, x20
0000000000016d74	mov	w2, #0x20
0000000000016d78	bl	__ZN23mstManageSaltsTable_Imp11SetDatabaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr
0000000000016d7c	mov	x0, x19
0000000000016d80	ldp	x29, x30, [sp, #0x20]
0000000000016d84	ldp	x20, x19, [sp, #0x10]
0000000000016d88	ldp	x22, x21, [sp], #0x30
0000000000016d8c	ret
0000000000016d90	mov	x20, x0
0000000000016d94	mov	x0, x21
0000000000016d98	bl	__ZN9MolDB_MstD1Ev
0000000000016d9c	b	0x16da4
0000000000016da0	mov	x20, x0
0000000000016da4	ldrsb	w8, [x19, #0x17]
0000000000016da8	tbz	w8, #0x1f, 0x16db4
0000000000016dac	ldr	x0, [x19]
0000000000016db0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000016db4	mov	x0, x20
0000000000016db8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstManageSaltsTable_Imp::AddFragment(ccMolecule const&, ccIdentifyIncidentalFragments&)`

- **符号原名**：`__ZN23mstManageSaltsTable_Imp11AddFragmentERK10ccMoleculeR29ccIdentifyIncidentalFragments`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000016b54	sub	sp, sp, #0x150
0000000000016b58	stp	x22, x21, [sp, #0x120]
0000000000016b5c	stp	x20, x19, [sp, #0x130]
0000000000016b60	stp	x29, x30, [sp, #0x140]
0000000000016b64	add	x29, sp, #0x140
0000000000016b68	mov	x20, x2
0000000000016b6c	mov	x19, x1
0000000000016b70	mov	x21, x0
0000000000016b74	add	x0, sp, #0x8
0000000000016b78	bl	__ZN10ccMoleculeC1ERKS_
0000000000016b7c	add	x0, x21, #0x18
0000000000016b80	str	xzr, [sp]
0000000000016b84	add	x1, sp, #0x8
0000000000016b88	mov	w2, #-0x1
0000000000016b8c	mov	w3, #0x0
0000000000016b90	mov	w4, #0x0
0000000000016b94	mov	w5, #0x0
0000000000016b98	mov	w6, #0x0
0000000000016b9c	mov	w7, #0x1
0000000000016ba0	bl	__ZN5MolDB6PutMolEP20ccMoleculeOrReactionibbbjbPP5ccErr
0000000000016ba4	mov	x0, x20
0000000000016ba8	mov	x1, x19
0000000000016bac	mov	w2, #0x0
0000000000016bb0	mov	w3, #0x0
0000000000016bb4	mov	w4, #0x0
0000000000016bb8	mov	x5, #0x0
0000000000016bbc	mov	w6, #0x0
0000000000016bc0	mov	x7, #0x0
0000000000016bc4	bl	__ZN29ccIdentifyIncidentalFragments22RegisterCustomFragmentERK10ccMoleculeibbPKcbPP5ccErr
0000000000016bc8	add	x0, sp, #0x8
0000000000016bcc	bl	__ZN10ccMoleculeD1Ev
0000000000016bd0	ldp	x29, x30, [sp, #0x140]
0000000000016bd4	ldp	x20, x19, [sp, #0x130]
0000000000016bd8	ldp	x22, x21, [sp, #0x120]
0000000000016bdc	add	sp, sp, #0x150
0000000000016be0	ret
0000000000016be4	mov	x19, x0
0000000000016be8	add	x0, sp, #0x8
0000000000016bec	bl	__ZN10ccMoleculeD1Ev
0000000000016bf0	mov	x0, x19
0000000000016bf4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstManageSaltsTable_Imp::SetDatabase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN23mstManageSaltsTable_Imp11SetDatabaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000000169c8	sub	sp, sp, #0x40
00000000000169cc	stp	x22, x21, [sp, #0x10]
00000000000169d0	stp	x20, x19, [sp, #0x20]
00000000000169d4	stp	x29, x30, [sp, #0x30]
00000000000169d8	add	x29, sp, #0x30
00000000000169dc	mov	x19, x2
00000000000169e0	mov	x20, x1
00000000000169e4	add	x21, x0, #0x18
00000000000169e8	mov	x0, sp
00000000000169ec	mov	x1, #0x0
00000000000169f0	mov	x2, #0x0
00000000000169f4	bl	__ZN11MstSecurityC1EPKcS1_
00000000000169f8	mov	x5, sp
00000000000169fc	mov	x0, x21
0000000000016a00	mov	x1, x20
0000000000016a04	mov	x2, x19
0000000000016a08	mov	w3, #0x0
0000000000016a0c	mov	w4, #0x0
0000000000016a10	bl	__ZN9MolDB_Mst4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErrbbRK11MstSecurity
0000000000016a14	mov	x19, x0
0000000000016a18	mov	x0, sp
0000000000016a1c	bl	__ZN11MstSecurityD1Ev
0000000000016a20	mov	x0, x19
0000000000016a24	ldp	x29, x30, [sp, #0x30]
0000000000016a28	ldp	x20, x19, [sp, #0x20]
0000000000016a2c	ldp	x22, x21, [sp, #0x10]
0000000000016a30	add	sp, sp, #0x40
0000000000016a34	ret
0000000000016a38	mov	x19, x0
0000000000016a3c	mov	x0, sp
0000000000016a40	bl	__ZN11MstSecurityD1Ev
0000000000016a44	mov	x0, x19
0000000000016a48	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


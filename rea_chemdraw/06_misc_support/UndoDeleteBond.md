# 类反汇编规范：`UndoDeleteBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteBond::UndoDeleteBond(CDBond*)` | 32 | Medium |
| `UndoDeleteBond::UndoDeleteBond(CDBond*)` | 1 | Trivial/Inline |
| `UndoDeleteBond::Perform()` | 199 | Complex |
| `UndoDeleteBond::~UndoDeleteBond()` | 16 | Medium |
| `UndoDeleteBond::~UndoDeleteBond()` | 16 | Medium |
| `UndoDeleteBond::~UndoDeleteBond()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteBond::Perform()`

- **符号原名**：`__ZN14UndoDeleteBond7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：199 行

```asm
0000000000018a5c	sub	sp, sp, #0x60
0000000000018a60	stp	x22, x21, [sp, #0x30]
0000000000018a64	stp	x20, x19, [sp, #0x40]
0000000000018a68	stp	x29, x30, [sp, #0x50]
0000000000018a6c	add	x29, sp, #0x50
0000000000018a70	mov	x20, x0
0000000000018a74	mov	w0, #0x30
0000000000018a78	bl	0x5759bc ; symbol stub for: __Znwm
0000000000018a7c	mov	x21, x0
0000000000018a80	mov	x19, x20
0000000000018a84	ldr	x1, [x19, #0x18]!
0000000000018a88	bl	__ZN16UndoCreateObjectC1EP8CDObject
0000000000018a8c	mov	x0, x20
0000000000018a90	mov	x1, x21
0000000000018a94	mov	w2, #0x1
0000000000018a98	bl	__ZN11UndoCommand12UndoByObjectEPS_b
0000000000018a9c	ldr	x0, [x20, #0x18]
0000000000018aa0	bl	__ZNK6CDBond14IsHydrogenBondEv
0000000000018aa4	ldr	x0, [x20, #0x18]
0000000000018aa8	ldp	x1, x2, [x20, #0x70]
0000000000018aac	ldrsb	w3, [x0, #0x100]
0000000000018ab0	ldrsb	w4, [x0, #0x104]
0000000000018ab4	ldrsb	w5, [x0, #0x10c]
0000000000018ab8	ldrsb	w6, [x0, #0x108]
0000000000018abc	bl	__ZN6CDBond18SetBondConnectionsEP6CDAtomS1_aaaa
0000000000018ac0	mov	x0, x20
0000000000018ac4	bl	__ZN14UndoBondValues7PerformEv
0000000000018ac8	ldr	x0, [x20, #0x18]
0000000000018acc	mov	w1, #0x0
0000000000018ad0	bl	__ZN8CDObject10SetDeletedEb
0000000000018ad4	ldr	x1, [x20, #0x18]
0000000000018ad8	ldr	x0, [x1, #0x70]
0000000000018adc	bl	__ZN4Page12InsertObjectEP6CDBond
0000000000018ae0	ldr	x0, [x20, #0x18]
0000000000018ae4	bl	__ZNK6CDBond14IsHydrogenBondEv
0000000000018ae8	tbz	w0, #0x0, 0x18b10
0000000000018aec	ldr	x0, [x20, #0x70]
0000000000018af0	cbz	x0, 0x18afc
0000000000018af4	ldr	x1, [x19]
0000000000018af8	bl	__ZN6CDAtom15AddHydrogenBondER6CDBond
0000000000018afc	ldr	x0, [x20, #0x78]
0000000000018b00	cbz	x0, 0x18c5c
0000000000018b04	ldr	x1, [x19]
0000000000018b08	bl	__ZN6CDAtom15AddHydrogenBondER6CDBond
0000000000018b0c	b	0x18c5c
0000000000018b10	ldr	x8, [x19]
0000000000018b14	ldr	x0, [x8, #0xf0]
0000000000018b18	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000018b1c	stp	xzr, xzr, [sp, #0x20]
0000000000018b20	str	xzr, [sp, #0x18]
0000000000018b24	add	x22, sp, #0x18
0000000000018b28	ldp	x1, x2, [x0]
0000000000018b2c	sub	x8, x2, x1
0000000000018b30	asr	x3, x8, #3
0000000000018b34	add	x0, sp, #0x18
0000000000018b38	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000018b3c	ldp	x8, x9, [sp, #0x20]
0000000000018b40	cmp	x8, x9
0000000000018b44	b.eq	0x18b58
0000000000018b48	ldr	x9, [x19]
0000000000018b4c	str	x9, [x8], #0x8
0000000000018b50	str	x8, [sp, #0x20]
0000000000018b54	b	0x18be4
0000000000018b58	ldr	x9, [sp, #0x18]
0000000000018b5c	sub	x8, x8, x9
0000000000018b60	asr	x21, x8, #3
0000000000018b64	add	x9, x21, #0x1
0000000000018b68	lsr	x10, x9, #61
0000000000018b6c	cbnz	x10, 0x18d24
0000000000018b70	asr	x10, x8, #2
0000000000018b74	cmp	x10, x9
0000000000018b78	csel	x9, x10, x9, hi
0000000000018b7c	mov	x10, #0x7ffffffffffffff8
0000000000018b80	mov	x11, #0x1fffffffffffffff
0000000000018b84	cmp	x8, x10
0000000000018b88	csel	x1, x9, x11, lo
0000000000018b8c	cbz	x1, 0x18b9c
0000000000018b90	add	x0, x22, #0x10
0000000000018b94	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000018b98	b	0x18ba0
0000000000018b9c	mov	x0, #0x0
0000000000018ba0	add	x9, x0, x21, lsl #3
0000000000018ba4	add	x8, x0, x1, lsl #3
0000000000018ba8	ldr	x11, [x19]
0000000000018bac	mov	x10, x9
0000000000018bb0	str	x11, [x10], #0x8
0000000000018bb4	ldp	x11, x0, [sp, #0x18]
0000000000018bb8	cmp	x0, x11
0000000000018bbc	b.eq	0x18bd4
0000000000018bc0	ldr	x12, [x0, #-0x8]!
0000000000018bc4	str	x12, [x9, #-0x8]!
0000000000018bc8	cmp	x0, x11
0000000000018bcc	b.ne	0x18bc0
0000000000018bd0	ldr	x0, [sp, #0x18]
0000000000018bd4	stp	x9, x10, [sp, #0x18]
0000000000018bd8	str	x8, [sp, #0x28]
0000000000018bdc	cbz	x0, 0x18be4
0000000000018be0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000018be4	ldr	x8, [x19]
0000000000018be8	ldr	x0, [x8, #0xf0]
0000000000018bec	add	x1, sp, #0x18
0000000000018bf0	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
0000000000018bf4	ldr	x8, [x19]
0000000000018bf8	ldr	x0, [x8, #0xf8]
0000000000018bfc	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000018c00	stp	xzr, xzr, [sp, #0x8]
0000000000018c04	str	xzr, [sp]
0000000000018c08	ldp	x1, x2, [x0]
0000000000018c0c	sub	x8, x2, x1
0000000000018c10	asr	x3, x8, #3
0000000000018c14	mov	x0, sp
0000000000018c18	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000018c1c	ldr	x1, [sp]
0000000000018c20	mov	x0, sp
0000000000018c24	mov	x2, x19
0000000000018c28	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EERS7_
0000000000018c2c	ldr	x8, [x19]
0000000000018c30	ldr	x0, [x8, #0xf8]
0000000000018c34	mov	x1, sp
0000000000018c38	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
0000000000018c3c	ldr	x0, [sp]
0000000000018c40	cbz	x0, 0x18c4c
0000000000018c44	str	x0, [sp, #0x8]
0000000000018c48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000018c4c	ldr	x0, [sp, #0x18]
0000000000018c50	cbz	x0, 0x18c5c
0000000000018c54	str	x0, [sp, #0x20]
0000000000018c58	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000018c5c	bl	__Z14GetCurrentToolv
0000000000018c60	cmp	w0, #0x6
0000000000018c64	b.ne	0x18c7c
0000000000018c68	ldr	x0, [x19]
0000000000018c6c	ldr	x8, [x0]
0000000000018c70	ldr	x8, [x8, #0x10]
0000000000018c74	mov	w1, #0x1
0000000000018c78	blr	x8
0000000000018c7c	ldr	x1, [x20, #0x18]
0000000000018c80	ldr	x8, [x1, #0x70]
0000000000018c84	ldr	x0, [x8, #0x8]
0000000000018c88	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
0000000000018c8c	ldr	x0, [x20, #0x18]
0000000000018c90	ldr	x8, [x0]
0000000000018c94	ldr	x8, [x8, #0x348]
0000000000018c98	blr	x8
0000000000018c9c	ldr	x8, [x20, #0x10]
0000000000018ca0	ldrb	w8, [x8, #0x270]
0000000000018ca4	cbnz	w8, 0x18ce4
0000000000018ca8	ldr	x8, [x20, #0x18]
0000000000018cac	ldr	x0, [x8, #0xf0]
0000000000018cb0	mov	x1, #0x0
0000000000018cb4	mov	w2, #0x0
0000000000018cb8	mov	x3, #0x0
0000000000018cbc	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
0000000000018cc0	ldr	x8, [x20, #0x10]
0000000000018cc4	ldrb	w8, [x8, #0x270]
0000000000018cc8	cbnz	w8, 0x18ce4
0000000000018ccc	ldr	x8, [x19]
0000000000018cd0	ldr	x0, [x8, #0xf8]
0000000000018cd4	mov	x1, #0x0
0000000000018cd8	mov	w2, #0x0
0000000000018cdc	mov	x3, #0x0
0000000000018ce0	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
0000000000018ce4	ldr	x8, [x19]
0000000000018ce8	ldr	x0, [x8, #0xf0]
0000000000018cec	ldr	x8, [x0]
0000000000018cf0	ldr	x8, [x8, #0xb0]
0000000000018cf4	blr	x8
0000000000018cf8	ldr	x8, [x19]
0000000000018cfc	ldr	x0, [x8, #0xf8]
0000000000018d00	ldr	x8, [x0]
0000000000018d04	ldr	x8, [x8, #0xb0]
0000000000018d08	blr	x8
0000000000018d0c	str	xzr, [x19]
0000000000018d10	ldp	x29, x30, [sp, #0x50]
0000000000018d14	ldp	x20, x19, [sp, #0x40]
0000000000018d18	ldp	x22, x21, [sp, #0x30]
0000000000018d1c	add	sp, sp, #0x60
0000000000018d20	ret
0000000000018d24	add	x0, sp, #0x18
0000000000018d28	bl	__ZNKSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000018d2c	brk	#0x1
0000000000018d30	b	0x18d34
0000000000018d34	mov	x19, x0
0000000000018d38	ldr	x0, [sp]
0000000000018d3c	cbz	x0, 0x18d54
0000000000018d40	str	x0, [sp, #0x8]
0000000000018d44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000018d48	b	0x18d54
0000000000018d4c	b	0x18d50
0000000000018d50	mov	x19, x0
0000000000018d54	ldr	x0, [sp, #0x18]
0000000000018d58	cbz	x0, 0x18d70
0000000000018d5c	str	x0, [sp, #0x20]
0000000000018d60	b	0x18d6c
0000000000018d64	mov	x19, x0
0000000000018d68	mov	x0, x21
0000000000018d6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000018d70	mov	x0, x19
0000000000018d74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteBond::UndoDeleteBond(CDBond*)`

- **符号原名**：`__ZN14UndoDeleteBondC2EP6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000000189d8	stp	x20, x19, [sp, #-0x20]!
00000000000189dc	stp	x29, x30, [sp, #0x10]
00000000000189e0	add	x29, sp, #0x10
00000000000189e4	mov	x20, x1
00000000000189e8	mov	x19, x0
00000000000189ec	mov	w1, #0xcf
00000000000189f0	mov	x2, x20
00000000000189f4	bl	__ZN14UndoBondValuesC2EiP6CDBond
00000000000189f8	adrp	x8, 1636 ; 0x67c000
00000000000189fc	add	x8, x8, #0x168
0000000000018a00	str	x8, [x0]
0000000000018a04	ldp	x8, x0, [x20, #0xf0]
0000000000018a08	stp	x8, x0, [x19, #0x70]
0000000000018a0c	cbz	x8, 0x18a24
0000000000018a10	ldr	x9, [x8]
0000000000018a14	ldr	x9, [x9, #0x348]
0000000000018a18	mov	x0, x8
0000000000018a1c	blr	x9
0000000000018a20	ldr	x0, [x19, #0x78]
0000000000018a24	cbz	x0, 0x18a34
0000000000018a28	ldr	x8, [x0]
0000000000018a2c	ldr	x8, [x8, #0x348]
0000000000018a30	blr	x8
0000000000018a34	mov	x0, x19
0000000000018a38	ldp	x29, x30, [sp, #0x10]
0000000000018a3c	ldp	x20, x19, [sp], #0x20
0000000000018a40	ret
0000000000018a44	mov	x20, x0
0000000000018a48	mov	x0, x19
0000000000018a4c	bl	__ZN11UndoCommandD2Ev
0000000000018a50	mov	x0, x20
0000000000018a54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteBond::~UndoDeleteBond()`

- **符号原名**：`__ZN14UndoDeleteBondD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000001904c	stp	x20, x19, [sp, #-0x20]!
0000000000019050	stp	x29, x30, [sp, #0x10]
0000000000019054	add	x29, sp, #0x10
0000000000019058	mov	x19, x0
000000000001905c	adrp	x8, 1635 ; 0x67c000
0000000000019060	add	x8, x8, #0x168
0000000000019064	str	x8, [x0]
0000000000019068	ldr	x0, [x0, #0x18]
000000000001906c	cbz	x0, 0x1907c
0000000000019070	ldr	x8, [x0]
0000000000019074	ldr	x8, [x8, #0x8]
0000000000019078	blr	x8
000000000001907c	mov	x0, x19
0000000000019080	bl	__ZN11UndoCommandD2Ev
0000000000019084	ldp	x29, x30, [sp, #0x10]
0000000000019088	ldp	x20, x19, [sp], #0x20
000000000001908c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteBond::~UndoDeleteBond()`

- **符号原名**：`__ZN14UndoDeleteBondD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000018fcc	stp	x20, x19, [sp, #-0x20]!
0000000000018fd0	stp	x29, x30, [sp, #0x10]
0000000000018fd4	add	x29, sp, #0x10
0000000000018fd8	mov	x19, x0
0000000000018fdc	adrp	x8, 1636 ; 0x67c000
0000000000018fe0	add	x8, x8, #0x168
0000000000018fe4	str	x8, [x0]
0000000000018fe8	ldr	x0, [x0, #0x18]
0000000000018fec	cbz	x0, 0x18ffc
0000000000018ff0	ldr	x8, [x0]
0000000000018ff4	ldr	x8, [x8, #0x8]
0000000000018ff8	blr	x8
0000000000018ffc	mov	x0, x19
0000000000019000	ldp	x29, x30, [sp, #0x10]
0000000000019004	ldp	x20, x19, [sp], #0x20
0000000000019008	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteBond::~UndoDeleteBond()`

- **符号原名**：`__ZN14UndoDeleteBondD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000001900c	stp	x20, x19, [sp, #-0x20]!
0000000000019010	stp	x29, x30, [sp, #0x10]
0000000000019014	add	x29, sp, #0x10
0000000000019018	mov	x19, x0
000000000001901c	adrp	x8, 1635 ; 0x67c000
0000000000019020	add	x8, x8, #0x168
0000000000019024	str	x8, [x0]
0000000000019028	ldr	x0, [x0, #0x18]
000000000001902c	cbz	x0, 0x1903c
0000000000019030	ldr	x8, [x0]
0000000000019034	ldr	x8, [x8, #0x8]
0000000000019038	blr	x8
000000000001903c	mov	x0, x19
0000000000019040	ldp	x29, x30, [sp, #0x10]
0000000000019044	ldp	x20, x19, [sp], #0x20
0000000000019048	b	__ZN11UndoCommandD2Ev
```


# 类反汇编规范：`UndoAssignObjectsToParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAssignObjectsToParser::UndoAssignObjectsToParser(DocumentMac*, LabelParserContracted*, CDObjectSet<CDObject>&)` | 72 | Complex |
| `UndoAssignObjectsToParser::UndoAssignObjectsToParser(DocumentMac*, LabelParserContracted*, CDObjectSet<CDObject>&)` | 1 | Trivial/Inline |
| `UndoAssignObjectsToParser::Perform()` | 112 | Complex |
| `UndoAssignObjectsToParser::~UndoAssignObjectsToParser()` | 1 | Trivial/Inline |
| `UndoAssignObjectsToParser::~UndoAssignObjectsToParser()` | 5 | Medium |
| `UndoAssignObjectsToParser::~UndoAssignObjectsToParser()` | 25 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAssignObjectsToParser::Perform()`

- **符号原名**：`__ZN25UndoAssignObjectsToParser7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
00000000004cbc24	stp	x28, x27, [sp, #-0x40]!
00000000004cbc28	stp	x22, x21, [sp, #0x10]
00000000004cbc2c	stp	x20, x19, [sp, #0x20]
00000000004cbc30	stp	x29, x30, [sp, #0x30]
00000000004cbc34	add	x29, sp, #0x30
00000000004cbc38	sub	sp, sp, #0x280
00000000004cbc3c	mov	x19, x0
00000000004cbc40	ldr	x0, [x0, #0x18]
00000000004cbc44	sub	x8, x29, #0x48
00000000004cbc48	bl	__ZNK21LabelParserContracted10GetObjectsEv
00000000004cbc4c	ldur	x8, [x29, #-0x38]
00000000004cbc50	cbz	x8, 0x4cbcd4
00000000004cbc54	ldur	x8, [x29, #-0x48]
00000000004cbc58	ldr	x8, [x8, #0x20]
00000000004cbc5c	ldr	x1, [x8, #0x70]
00000000004cbc60	add	x21, sp, #0x10
00000000004cbc64	add	x0, sp, #0x10
00000000004cbc68	mov	w2, #0x1
00000000004cbc6c	bl	__ZN11CdSelectionC2EPK4Pageb
00000000004cbc70	adrp	x22, 436 ; 0x67f000
00000000004cbc74	add	x22, x22, #0x120
00000000004cbc78	add	x8, x22, #0x10
00000000004cbc7c	add	x9, x21, #0x240
00000000004cbc80	str	xzr, [sp, #0x258]
00000000004cbc84	str	xzr, [sp, #0x250]
00000000004cbc88	str	x8, [sp, #0x10]
00000000004cbc8c	str	x9, [sp, #0x248]
00000000004cbc90	strb	wzr, [sp, #0x260]
00000000004cbc94	ldr	x20, [x19, #0x38]
00000000004cbc98	mov	x8, sp
00000000004cbc9c	sub	x0, x29, #0x48
00000000004cbca0	bl	0x574b10 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE10GetCurRectEv
00000000004cbca4	ldr	x8, [x20]
00000000004cbca8	ldr	x8, [x8, #0x40]
00000000004cbcac	mov	x1, sp
00000000004cbcb0	mov	x0, x20
00000000004cbcb4	blr	x8
00000000004cbcb8	add	x0, x21, #0x238
00000000004cbcbc	add	x8, x22, #0x10
00000000004cbcc0	str	x8, [sp, #0x10]
00000000004cbcc4	ldr	x1, [sp, #0x250]
00000000004cbcc8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004cbccc	add	x0, sp, #0x10
00000000004cbcd0	bl	__ZN11CdSelectionD2Ev
00000000004cbcd4	mov	w0, #0x70
00000000004cbcd8	bl	0x5759bc ; symbol stub for: __Znwm
00000000004cbcdc	mov	x20, x0
00000000004cbce0	ldr	x1, [x19, #0x38]
00000000004cbce4	ldr	x2, [x19, #0x18]
00000000004cbce8	sub	x3, x29, #0x48
00000000004cbcec	bl	__ZN25UndoAssignObjectsToParserC2EP11DocumentMacP21LabelParserContractedR11CDObjectSetI8CDObjectE
00000000004cbcf0	mov	x0, x19
00000000004cbcf4	mov	x1, x20
00000000004cbcf8	mov	w2, #0x1
00000000004cbcfc	bl	__ZN11UndoCommand12UndoByObjectEPS_b
00000000004cbd00	ldr	x0, [x19, #0x18]
00000000004cbd04	add	x1, x19, #0x20
00000000004cbd08	mov	w2, #0x0
00000000004cbd0c	mov	w3, #0x1
00000000004cbd10	bl	__ZN21LabelParserContracted10SetObjectsERK11CDObjectSetI8CDObjectEbb
00000000004cbd14	ldr	x20, [x19, #0x18]
00000000004cbd18	ldrb	w8, [x20, #0x38]
00000000004cbd1c	cbnz	w8, 0x4cbd30
00000000004cbd20	ldr	x8, [x20]
00000000004cbd24	ldr	x8, [x8, #0x10]
00000000004cbd28	mov	x0, x20
00000000004cbd2c	blr	x8
00000000004cbd30	add	x0, x20, #0x8
00000000004cbd34	add	x8, x19, #0x40
00000000004cbd38	cmp	x0, x8
00000000004cbd3c	b.eq	0x4cbd84
00000000004cbd40	ldp	x1, x2, [x19, #0x40]
00000000004cbd44	sub	x8, x2, x1
00000000004cbd48	asr	x8, x8, #4
00000000004cbd4c	mov	x9, #0x4ec5
00000000004cbd50	movk	x9, #0xc4ec, lsl #16
00000000004cbd54	movk	x9, #0xec4e, lsl #32
00000000004cbd58	movk	x9, #0x4ec4, lsl #48
00000000004cbd5c	mul	x3, x8, x9
00000000004cbd60	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000004cbd64	add	x0, x20, #0x20
00000000004cbd68	ldp	x1, x2, [x19, #0x58]
00000000004cbd6c	sub	x8, x2, x1
00000000004cbd70	asr	x8, x8, #1
00000000004cbd74	mov	x9, #-0x5555555555555556
00000000004cbd78	movk	x9, #0xaaab
00000000004cbd7c	mul	x3, x8, x9
00000000004cbd80	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000004cbd84	ldur	x1, [x29, #-0x40]
00000000004cbd88	sub	x0, x29, #0x48
00000000004cbd8c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004cbd90	add	sp, sp, #0x280
00000000004cbd94	ldp	x29, x30, [sp, #0x30]
00000000004cbd98	ldp	x20, x19, [sp, #0x20]
00000000004cbd9c	ldp	x22, x21, [sp, #0x10]
00000000004cbda0	ldp	x28, x27, [sp], #0x40
00000000004cbda4	ret
00000000004cbda8	b	0x4cbdcc
00000000004cbdac	mov	x19, x0
00000000004cbdb0	mov	x0, x20
00000000004cbdb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cbdb8	b	0x4cbdd0
00000000004cbdbc	mov	x19, x0
00000000004cbdc0	add	x0, sp, #0x10
00000000004cbdc4	bl	__ZN14CdSetSelectionD1Ev
00000000004cbdc8	b	0x4cbdd0
00000000004cbdcc	mov	x19, x0
00000000004cbdd0	ldur	x1, [x29, #-0x40]
00000000004cbdd4	sub	x0, x29, #0x48
00000000004cbdd8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004cbddc	mov	x0, x19
00000000004cbde0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAssignObjectsToParser::UndoAssignObjectsToParser(DocumentMac*, LabelParserContracted*, CDObjectSet<CDObject>&)`

- **符号原名**：`__ZN25UndoAssignObjectsToParserC2EP11DocumentMacP21LabelParserContractedR11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000004cbb00	sub	sp, sp, #0x50
00000000004cbb04	stp	x24, x23, [sp, #0x10]
00000000004cbb08	stp	x22, x21, [sp, #0x20]
00000000004cbb0c	stp	x20, x19, [sp, #0x30]
00000000004cbb10	stp	x29, x30, [sp, #0x40]
00000000004cbb14	add	x29, sp, #0x40
00000000004cbb18	mov	x23, x3
00000000004cbb1c	mov	x21, x2
00000000004cbb20	mov	x22, x1
00000000004cbb24	mov	x19, x0
00000000004cbb28	mov	w2, #0xd6
00000000004cbb2c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cbb30	adrp	x8, 482 ; 0x6ad000
00000000004cbb34	add	x8, x8, #0xb20
00000000004cbb38	str	x8, [x0]
00000000004cbb3c	str	x21, [x0, #0x18]
00000000004cbb40	add	x20, x0, #0x20
00000000004cbb44	mov	x0, x20
00000000004cbb48	mov	x1, x23
00000000004cbb4c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000004cbb50	str	x22, [x19, #0x38]
00000000004cbb54	ldrb	w8, [x21, #0x38]
00000000004cbb58	cbnz	w8, 0x4cbb6c
00000000004cbb5c	ldr	x8, [x21]
00000000004cbb60	ldr	x8, [x8, #0x10]
00000000004cbb64	mov	x0, x21
00000000004cbb68	blr	x8
00000000004cbb6c	mov	x22, x19
00000000004cbb70	str	xzr, [x22, #0x40]!
00000000004cbb74	stp	xzr, xzr, [x22, #0x8]
00000000004cbb78	ldp	x1, x2, [x21, #0x8]
00000000004cbb7c	sub	x8, x2, x1
00000000004cbb80	asr	x8, x8, #4
00000000004cbb84	mov	x9, #0x4ec5
00000000004cbb88	movk	x9, #0xc4ec, lsl #16
00000000004cbb8c	movk	x9, #0xec4e, lsl #32
00000000004cbb90	movk	x9, #0x4ec4, lsl #48
00000000004cbb94	mul	x3, x8, x9
00000000004cbb98	mov	x0, x22
00000000004cbb9c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000004cbba0	mov	x0, x19
00000000004cbba4	str	xzr, [x0, #0x58]!
00000000004cbba8	stp	xzr, xzr, [x0, #0x8]
00000000004cbbac	ldp	x1, x2, [x21, #0x20]
00000000004cbbb0	sub	x8, x2, x1
00000000004cbbb4	asr	x8, x8, #1
00000000004cbbb8	mov	x9, #-0x5555555555555556
00000000004cbbbc	movk	x9, #0xaaab
00000000004cbbc0	mul	x3, x8, x9
00000000004cbbc4	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000004cbbc8	mov	x0, x19
00000000004cbbcc	ldp	x29, x30, [sp, #0x40]
00000000004cbbd0	ldp	x20, x19, [sp, #0x30]
00000000004cbbd4	ldp	x22, x21, [sp, #0x20]
00000000004cbbd8	ldp	x24, x23, [sp, #0x10]
00000000004cbbdc	add	sp, sp, #0x50
00000000004cbbe0	ret
00000000004cbbe4	mov	x21, x0
00000000004cbbe8	str	x22, [sp, #0x8]
00000000004cbbec	add	x0, sp, #0x8
00000000004cbbf0	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004cbbf4	b	0x4cbc04
00000000004cbbf8	mov	x21, x0
00000000004cbbfc	b	0x4cbc10
00000000004cbc00	mov	x21, x0
00000000004cbc04	ldr	x1, [x19, #0x28]
00000000004cbc08	mov	x0, x20
00000000004cbc0c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004cbc10	mov	x0, x19
00000000004cbc14	bl	__ZN11UndoCommandD2Ev
00000000004cbc18	mov	x0, x21
00000000004cbc1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAssignObjectsToParser::~UndoAssignObjectsToParser()`

- **符号原名**：`__ZN25UndoAssignObjectsToParserD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000004cf368	sub	sp, sp, #0x30
00000000004cf36c	stp	x20, x19, [sp, #0x10]
00000000004cf370	stp	x29, x30, [sp, #0x20]
00000000004cf374	add	x29, sp, #0x20
00000000004cf378	mov	x19, x0
00000000004cf37c	adrp	x8, 478 ; 0x6ad000
00000000004cf380	add	x8, x8, #0xb20
00000000004cf384	str	x8, [x0]
00000000004cf388	ldr	x0, [x0, #0x58]
00000000004cf38c	cbz	x0, 0x4cf398
00000000004cf390	str	x0, [x19, #0x60]
00000000004cf394	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cf398	add	x8, x19, #0x40
00000000004cf39c	str	x8, [sp, #0x8]
00000000004cf3a0	add	x0, sp, #0x8
00000000004cf3a4	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004cf3a8	add	x0, x19, #0x20
00000000004cf3ac	ldr	x1, [x19, #0x28]
00000000004cf3b0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004cf3b4	mov	x0, x19
00000000004cf3b8	bl	__ZN11UndoCommandD2Ev
00000000004cf3bc	ldp	x29, x30, [sp, #0x20]
00000000004cf3c0	ldp	x20, x19, [sp, #0x10]
00000000004cf3c4	add	sp, sp, #0x30
00000000004cf3c8	ret
```

### `UndoAssignObjectsToParser::~UndoAssignObjectsToParser()`

- **符号原名**：`__ZN25UndoAssignObjectsToParserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004cf30c	stp	x29, x30, [sp, #-0x10]!
00000000004cf310	mov	x29, sp
00000000004cf314	bl	__ZN25UndoAssignObjectsToParserD2Ev
00000000004cf318	ldp	x29, x30, [sp], #0x10
00000000004cf31c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


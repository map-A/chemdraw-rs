# 类反汇编规范：`MolQuery`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MolQuery::MolQuery(MolQuery const&)` | 60 | Complex |
| `MolQuery::MolQuery(MolQuery const&)` | 1 | Trivial/Inline |
| `MolQuery::MolQuery(ccSearchOptions const&, ccMoleculeOrReaction const*, TransferOwnership, char const*, char const*)` | 52 | Complex |
| `MolQuery::SetMol(ccMoleculeOrReaction const*, TransferOwnership)` | 24 | Medium |
| `MolQuery::MolQuery(ccSearchOptions const&, ccMoleculeOrReaction const*, TransferOwnership, char const*, char const*)` | 1 | Trivial/Inline |
| `MolQuery::~MolQuery()` | 22 | Medium |
| `MolQuery::~MolQuery()` | 1 | Trivial/Inline |
| `MolQuery::operator=(MolQuery const&)` | 35 | Complex |
| `MolQuery::IsEmpty() const` | 24 | Medium |
| `MolQuery::IsMolEmpty() const` | 20 | Medium |
| `MolQuery::SetDomain(HitList const&)` | 31 | Medium |
| `MolQuery::operator==(MolQuery const&) const` | 237 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MolQuery::operator==(MolQuery const&) const`

- **符号原名**：`__ZNK8MolQueryeqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：237 行

```asm
00000000002ba8a0	sub	sp, sp, #0xb0
00000000002ba8a4	stp	x24, x23, [sp, #0x70]
00000000002ba8a8	stp	x22, x21, [sp, #0x80]
00000000002ba8ac	stp	x20, x19, [sp, #0x90]
00000000002ba8b0	stp	x29, x30, [sp, #0xa0]
00000000002ba8b4	add	x29, sp, #0xa0
00000000002ba8b8	mov	x19, x1
00000000002ba8bc	mov	x20, x0
00000000002ba8c0	bl	__ZNK15ccSearchOptionseqERKS_
00000000002ba8c4	cbz	w0, 0x2bac20
00000000002ba8c8	ldrb	w9, [x20, #0x3f]
00000000002ba8cc	sxtb	w8, w9
00000000002ba8d0	ldr	x10, [x20, #0x30]
00000000002ba8d4	cmp	w8, #0x0
00000000002ba8d8	csel	x2, x10, x9, lt
00000000002ba8dc	ldrb	w8, [x19, #0x3f]
00000000002ba8e0	sxtb	w10, w8
00000000002ba8e4	ldr	x11, [x19, #0x30]
00000000002ba8e8	cmp	w10, #0x0
00000000002ba8ec	csel	x8, x11, x8, lt
00000000002ba8f0	cmp	x2, x8
00000000002ba8f4	b.ne	0x2bac20
00000000002ba8f8	add	x8, x20, #0x28
00000000002ba8fc	mov	x11, x19
00000000002ba900	ldr	x12, [x11, #0x28]!
00000000002ba904	cmp	w10, #0x0
00000000002ba908	csel	x1, x12, x11, lt
00000000002ba90c	tbnz	w9, #0x7, 0x2ba93c
00000000002ba910	cbz	x2, 0x2ba948
00000000002ba914	sub	x9, x9, #0x1
00000000002ba918	ldrb	w10, [x8], #0x1
00000000002ba91c	ldrb	w11, [x1], #0x1
00000000002ba920	cmp	w10, w11
00000000002ba924	ccmp	x9, #0x0, #0x4, eq
00000000002ba928	sub	x9, x9, #0x1
00000000002ba92c	b.ne	0x2ba918
00000000002ba930	cmp	w10, w11
00000000002ba934	b.eq	0x2ba948
00000000002ba938	b	0x2bac20
00000000002ba93c	ldr	x0, [x8]
00000000002ba940	bl	0x88967c ; symbol stub for: _memcmp
00000000002ba944	cbnz	w0, 0x2bac20
00000000002ba948	ldrb	w9, [x20, #0x57]
00000000002ba94c	sxtb	w8, w9
00000000002ba950	ldr	x10, [x20, #0x48]
00000000002ba954	cmp	w8, #0x0
00000000002ba958	csel	x2, x10, x9, lt
00000000002ba95c	ldrb	w8, [x19, #0x57]
00000000002ba960	sxtb	w10, w8
00000000002ba964	ldr	x11, [x19, #0x48]
00000000002ba968	cmp	w10, #0x0
00000000002ba96c	csel	x8, x11, x8, lt
00000000002ba970	cmp	x2, x8
00000000002ba974	b.ne	0x2bac20
00000000002ba978	add	x8, x20, #0x40
00000000002ba97c	mov	x11, x19
00000000002ba980	ldr	x12, [x11, #0x40]!
00000000002ba984	cmp	w10, #0x0
00000000002ba988	csel	x1, x12, x11, lt
00000000002ba98c	tbnz	w9, #0x7, 0x2ba9bc
00000000002ba990	cbz	x2, 0x2ba9c8
00000000002ba994	sub	x9, x9, #0x1
00000000002ba998	ldrb	w10, [x8], #0x1
00000000002ba99c	ldrb	w11, [x1], #0x1
00000000002ba9a0	cmp	w10, w11
00000000002ba9a4	ccmp	x9, #0x0, #0x4, eq
00000000002ba9a8	sub	x9, x9, #0x1
00000000002ba9ac	b.ne	0x2ba998
00000000002ba9b0	cmp	w10, w11
00000000002ba9b4	b.eq	0x2ba9c8
00000000002ba9b8	b	0x2bac20
00000000002ba9bc	ldr	x0, [x8]
00000000002ba9c0	bl	0x88967c ; symbol stub for: _memcmp
00000000002ba9c4	cbnz	w0, 0x2bac20
00000000002ba9c8	ldr	x0, [x20, #0x58]
00000000002ba9cc	cbz	x0, 0x2ba9f4
00000000002ba9d0	ldr	x8, [x0]
00000000002ba9d4	ldr	x8, [x8, #0x18]
00000000002ba9d8	blr	x8
00000000002ba9dc	mov	x8, x0
00000000002ba9e0	mov	x23, x19
00000000002ba9e4	ldr	x0, [x23, #0x58]!
00000000002ba9e8	cbz	x0, 0x2baa1c
00000000002ba9ec	eor	w21, w8, #0x1
00000000002ba9f0	b	0x2baa04
00000000002ba9f4	mov	x23, x19
00000000002ba9f8	ldr	x0, [x23, #0x58]!
00000000002ba9fc	cbz	x0, 0x2baa20
00000000002baa00	mov	w21, #0x0
00000000002baa04	ldr	x8, [x0]
00000000002baa08	ldr	x8, [x8, #0x18]
00000000002baa0c	blr	x8
00000000002baa10	cmp	w21, w0
00000000002baa14	b.ne	0x2baa20
00000000002baa18	b	0x2bac20
00000000002baa1c	tbz	w8, #0x0, 0x2bac20
00000000002baa20	ldr	x0, [x20, #0x58]
00000000002baa24	cbz	x0, 0x2baa38
00000000002baa28	ldr	x8, [x0]
00000000002baa2c	ldr	x8, [x8, #0x18]
00000000002baa30	blr	x8
00000000002baa34	tbz	w0, #0x0, 0x2baad4
00000000002baa38	add	x0, sp, #0x10
00000000002baa3c	mov	w1, #0x0
00000000002baa40	bl	__ZN11ccAtomFlagsC1Ej
00000000002baa44	add	x0, sp, #0x8
00000000002baa48	mov	w1, #0x0
00000000002baa4c	bl	__ZN11ccBondFlagsC1Ej
00000000002baa50	add	x8, sp, #0x18
00000000002baa54	add	x0, x8, #0xc
00000000002baa58	mov	w1, #0x0
00000000002baa5c	bl	__ZN10ccMolFlagsC1Ej
00000000002baa60	mov	w21, #0x0
00000000002baa64	mov	w8, #0x200
00000000002baa68	ldr	w9, [sp, #0x10]
00000000002baa6c	stp	w8, w9, [sp, #0x18]
00000000002baa70	ldr	w8, [sp, #0x8]
00000000002baa74	str	w8, [sp, #0x20]
00000000002baa78	movi.2d	v0, #0000000000000000
00000000002baa7c	stur	q0, [sp, #0x28]
00000000002baa80	stur	q0, [sp, #0x38]
00000000002baa84	stur	q0, [sp, #0x48]
00000000002baa88	ldr	x1, [x20, #0x20]
00000000002baa8c	ldr	x2, [x19, #0x20]
00000000002baa90	cmp	x1, #0x0
00000000002baa94	cset	w8, ne
00000000002baa98	cmp	x2, #0x0
00000000002baa9c	cset	w9, eq
00000000002baaa0	eor	w8, w8, w9
00000000002baaa4	mov	x9, #-0xff00
00000000002baaa8	movk	x9, #0x0, lsl #16
00000000002baaac	stp	x9, xzr, [sp, #0x58]
00000000002baab0	str	wzr, [sp, #0x68]
00000000002baab4	tbz	w8, #0x0, 0x2bab10
00000000002baab8	cbz	x1, 0x2bab0c
00000000002baabc	add	x0, sp, #0x18
00000000002baac0	mov	x3, #0x0
00000000002baac4	bl	__ZNK18ccComparisonPacket7CompareEPK20ccMoleculeOrReactionS2_Pb
00000000002baac8	cbz	w0, 0x2bab0c
00000000002baacc	mov	w21, #0x0
00000000002baad0	b	0x2bab10
00000000002baad4	ldr	x21, [x20, #0x58]
00000000002baad8	cbz	x21, 0x2bab34
00000000002baadc	adrp	x1, 1801 ; 0x9c3000
00000000002baae0	add	x1, x1, #0xac0
00000000002baae4	adrp	x2, 1801 ; 0x9c3000
00000000002baae8	add	x2, x2, #0xad0
00000000002baaec	mov	x0, x21
00000000002baaf0	mov	x3, #0x0
00000000002baaf4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002baaf8	mov	x22, x0
00000000002baafc	ldr	x0, [x23]
00000000002bab00	cbnz	x0, 0x2bab40
00000000002bab04	cbnz	x22, 0x2bac20
00000000002bab08	b	0x2bab90
00000000002bab0c	mov	w21, #0x1
00000000002bab10	ldr	x0, [sp, #0x40]
00000000002bab14	cbz	x0, 0x2bab20
00000000002bab18	str	x0, [sp, #0x48]
00000000002bab1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bab20	ldrsb	w8, [sp, #0x3f]
00000000002bab24	tbz	w8, #0x1f, 0x2bac24
00000000002bab28	ldr	x0, [sp, #0x28]
00000000002bab2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bab30	b	0x2bac24
00000000002bab34	ldr	x0, [x23]
00000000002bab38	cbz	x0, 0x2baa38
00000000002bab3c	mov	x22, #0x0
00000000002bab40	adrp	x1, 1801 ; 0x9c3000
00000000002bab44	add	x1, x1, #0xac0
00000000002bab48	adrp	x2, 1801 ; 0x9c3000
00000000002bab4c	add	x2, x2, #0xad0
00000000002bab50	mov	x3, #0x0
00000000002bab54	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002bab58	cmp	x22, #0x0
00000000002bab5c	cset	w8, ne
00000000002bab60	cmp	x0, #0x0
00000000002bab64	cset	w9, eq
00000000002bab68	cmp	w8, w9
00000000002bab6c	b.eq	0x2bac20
00000000002bab70	cbz	x22, 0x2bab8c
00000000002bab74	add	x8, x22, #0x8
00000000002bab78	add	x1, x0, #0x8
00000000002bab7c	mov	x0, x8
00000000002bab80	bl	__ZNK7HitListeqERKS_
00000000002bab84	cbz	w0, 0x2bac20
00000000002bab88	ldr	x21, [x20, #0x58]
00000000002bab8c	cbz	x21, 0x2babc0
00000000002bab90	adrp	x1, 1801 ; 0x9c3000
00000000002bab94	add	x1, x1, #0xac0
00000000002bab98	adrp	x2, 1801 ; 0x9c3000
00000000002bab9c	add	x2, x2, #0xae8
00000000002baba0	mov	x0, x21
00000000002baba4	mov	x3, #0x0
00000000002baba8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002babac	mov	x21, x0
00000000002babb0	ldr	x0, [x23]
00000000002babb4	cbnz	x0, 0x2babcc
00000000002babb8	cbnz	x21, 0x2bac20
00000000002babbc	b	0x2baa38
00000000002babc0	ldr	x0, [x23]
00000000002babc4	cbz	x0, 0x2baa38
00000000002babc8	mov	x21, #0x0
00000000002babcc	adrp	x1, 1801 ; 0x9c3000
00000000002babd0	add	x1, x1, #0xac0
00000000002babd4	adrp	x2, 1801 ; 0x9c3000
00000000002babd8	add	x2, x2, #0xae8
00000000002babdc	mov	x3, #0x0
00000000002babe0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002babe4	cmp	x21, #0x0
00000000002babe8	cset	w8, ne
00000000002babec	cmp	x0, #0x0
00000000002babf0	cset	w9, eq
00000000002babf4	cmp	w8, w9
00000000002babf8	b.eq	0x2bac20
00000000002babfc	cbz	x21, 0x2baa38
00000000002bac00	ldr	w8, [x21, #0x8]
00000000002bac04	ldr	w9, [x0, #0x8]
00000000002bac08	cmp	w8, w9
00000000002bac0c	b.ne	0x2bac20
00000000002bac10	ldr	w8, [x21, #0xc]
00000000002bac14	ldr	w9, [x0, #0xc]
00000000002bac18	cmp	w8, w9
00000000002bac1c	b.eq	0x2baa38
00000000002bac20	mov	w21, #0x0
00000000002bac24	mov	x0, x21
00000000002bac28	ldp	x29, x30, [sp, #0xa0]
00000000002bac2c	ldp	x20, x19, [sp, #0x90]
00000000002bac30	ldp	x22, x21, [sp, #0x80]
00000000002bac34	ldp	x24, x23, [sp, #0x70]
00000000002bac38	add	sp, sp, #0xb0
00000000002bac3c	ret
00000000002bac40	mov	x19, x0
00000000002bac44	add	x0, sp, #0x18
00000000002bac48	bl	__ZN18ccComparisonPacketD1Ev
00000000002bac4c	mov	x0, x19
00000000002bac50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolQuery::MolQuery(MolQuery const&)`

- **符号原名**：`__ZN8MolQueryC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000002ba464	stp	x22, x21, [sp, #-0x30]!
00000000002ba468	stp	x20, x19, [sp, #0x10]
00000000002ba46c	stp	x29, x30, [sp, #0x20]
00000000002ba470	add	x29, sp, #0x20
00000000002ba474	mov	x21, x1
00000000002ba478	mov	x19, x0
00000000002ba47c	bl	__ZN15ccSearchOptionsC2ERKS_
00000000002ba480	add	x20, x0, #0x28
00000000002ba484	ldrsb	w8, [x21, #0x3f]
00000000002ba488	tbnz	w8, #0x1f, 0x2ba4a4
00000000002ba48c	add	x8, x21, #0x28
00000000002ba490	ldr	q0, [x8]
00000000002ba494	ldr	x8, [x8, #0x10]
00000000002ba498	str	x8, [x20, #0x10]
00000000002ba49c	str	q0, [x20]
00000000002ba4a0	b	0x2ba4b0
00000000002ba4a4	ldp	x1, x2, [x21, #0x28]
00000000002ba4a8	mov	x0, x20
00000000002ba4ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002ba4b0	add	x22, x19, #0x40
00000000002ba4b4	ldrsb	w8, [x21, #0x57]
00000000002ba4b8	tbnz	w8, #0x1f, 0x2ba4d4
00000000002ba4bc	add	x8, x21, #0x40
00000000002ba4c0	ldr	q0, [x8]
00000000002ba4c4	ldr	x8, [x8, #0x10]
00000000002ba4c8	str	x8, [x22, #0x10]
00000000002ba4cc	str	q0, [x22]
00000000002ba4d0	b	0x2ba4e0
00000000002ba4d4	ldp	x1, x2, [x21, #0x40]
00000000002ba4d8	mov	x0, x22
00000000002ba4dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002ba4e0	ldr	x0, [x21, #0x58]
00000000002ba4e4	cbz	x0, 0x2ba4f4
00000000002ba4e8	ldr	x8, [x0]
00000000002ba4ec	ldr	x8, [x8, #0x10]
00000000002ba4f0	blr	x8
00000000002ba4f4	str	x0, [x19, #0x58]
00000000002ba4f8	ldr	x0, [x21, #0x20]
00000000002ba4fc	cbz	x0, 0x2ba508
00000000002ba500	mov	w1, #0x0
00000000002ba504	bl	__ZNK20ccMoleculeOrReaction5CloneEj
00000000002ba508	str	x0, [x19, #0x20]
00000000002ba50c	mov	x0, x19
00000000002ba510	ldp	x29, x30, [sp, #0x20]
00000000002ba514	ldp	x20, x19, [sp, #0x10]
00000000002ba518	ldp	x22, x21, [sp], #0x30
00000000002ba51c	ret
00000000002ba520	mov	x21, x0
00000000002ba524	b	0x2ba53c
00000000002ba528	mov	x21, x0
00000000002ba52c	ldrsb	w8, [x19, #0x57]
00000000002ba530	tbz	w8, #0x1f, 0x2ba53c
00000000002ba534	ldr	x0, [x22]
00000000002ba538	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ba53c	ldrsb	w8, [x19, #0x3f]
00000000002ba540	tbz	w8, #0x1f, 0x2ba54c
00000000002ba544	ldr	x0, [x20]
00000000002ba548	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ba54c	mov	x0, x21
00000000002ba550	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolQuery::MolQuery(ccSearchOptions const&, ccMoleculeOrReaction const*, TransferOwnership, char const*, char const*)`

- **符号原名**：`__ZN8MolQueryC2ERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnershipPKcS8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000002ba558	stp	x26, x25, [sp, #-0x50]!
00000000002ba55c	stp	x24, x23, [sp, #0x10]
00000000002ba560	stp	x22, x21, [sp, #0x20]
00000000002ba564	stp	x20, x19, [sp, #0x30]
00000000002ba568	stp	x29, x30, [sp, #0x40]
00000000002ba56c	add	x29, sp, #0x40
00000000002ba570	mov	x24, x5
00000000002ba574	mov	x23, x4
00000000002ba578	mov	x21, x3
00000000002ba57c	mov	x22, x2
00000000002ba580	mov	x19, x0
00000000002ba584	bl	__ZN15ccSearchOptionsC2ERKS_
00000000002ba588	str	xzr, [x0, #0x20]
00000000002ba58c	add	x20, x0, #0x28
00000000002ba590	adrp	x25, 1627 ; 0x915000
00000000002ba594	add	x25, x25, #0x2f9 ; literal pool for: ""
00000000002ba598	cmp	x23, #0x0
00000000002ba59c	csel	x1, x25, x23, eq
00000000002ba5a0	mov	x0, x20
00000000002ba5a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ba5a8	add	x23, x19, #0x40
00000000002ba5ac	cmp	x24, #0x0
00000000002ba5b0	csel	x1, x25, x24, eq
00000000002ba5b4	mov	x0, x23
00000000002ba5b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ba5bc	str	xzr, [x19, #0x58]
00000000002ba5c0	mov	x0, x19
00000000002ba5c4	bl	__ZN15ccSearchOptions8MakeSaneEv
00000000002ba5c8	mov	x0, x19
00000000002ba5cc	mov	x1, x22
00000000002ba5d0	mov	x2, x21
00000000002ba5d4	bl	__ZN8MolQuery6SetMolEPK20ccMoleculeOrReaction17TransferOwnership
00000000002ba5d8	mov	x0, x19
00000000002ba5dc	ldp	x29, x30, [sp, #0x40]
00000000002ba5e0	ldp	x20, x19, [sp, #0x30]
00000000002ba5e4	ldp	x22, x21, [sp, #0x20]
00000000002ba5e8	ldp	x24, x23, [sp, #0x10]
00000000002ba5ec	ldp	x26, x25, [sp], #0x50
00000000002ba5f0	ret
00000000002ba5f4	mov	x21, x0
00000000002ba5f8	b	0x2ba610
00000000002ba5fc	mov	x21, x0
00000000002ba600	ldrsb	w8, [x19, #0x57]
00000000002ba604	tbz	w8, #0x1f, 0x2ba610
00000000002ba608	ldr	x0, [x23]
00000000002ba60c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ba610	ldrsb	w8, [x19, #0x3f]
00000000002ba614	tbz	w8, #0x1f, 0x2ba620
00000000002ba618	ldr	x0, [x20]
00000000002ba61c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ba620	mov	x0, x21
00000000002ba624	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolQuery::operator=(MolQuery const&)`

- **符号原名**：`__ZN8MolQueryaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000002ba6e8	stp	x20, x19, [sp, #-0x20]!
00000000002ba6ec	stp	x29, x30, [sp, #0x10]
00000000002ba6f0	add	x29, sp, #0x10
00000000002ba6f4	mov	x20, x1
00000000002ba6f8	mov	x19, x0
00000000002ba6fc	ldr	x0, [x0, #0x20]
00000000002ba700	cbz	x0, 0x2ba710
00000000002ba704	ldr	x8, [x0]
00000000002ba708	ldr	x8, [x8, #0x8]
00000000002ba70c	blr	x8
00000000002ba710	str	xzr, [x19, #0x20]
00000000002ba714	mov	x0, x19
00000000002ba718	mov	x1, x20
00000000002ba71c	bl	__ZN15ccSearchOptionsaSERKS_
00000000002ba720	ldr	x0, [x20, #0x20]
00000000002ba724	cbz	x0, 0x2ba730
00000000002ba728	mov	w1, #0x0
00000000002ba72c	bl	__ZNK20ccMoleculeOrReaction5CloneEj
00000000002ba730	str	x0, [x19, #0x20]
00000000002ba734	add	x1, x20, #0x28
00000000002ba738	add	x0, x19, #0x28
00000000002ba73c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ba740	add	x1, x20, #0x40
00000000002ba744	add	x0, x19, #0x40
00000000002ba748	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ba74c	ldr	x0, [x20, #0x58]
00000000002ba750	cbz	x0, 0x2ba760
00000000002ba754	ldr	x8, [x0]
00000000002ba758	ldr	x8, [x8, #0x10]
00000000002ba75c	blr	x8
00000000002ba760	str	x0, [x19, #0x58]
00000000002ba764	mov	x0, x19
00000000002ba768	ldp	x29, x30, [sp, #0x10]
00000000002ba76c	ldp	x20, x19, [sp], #0x20
00000000002ba770	ret
```

### `MolQuery::SetDomain(HitList const&)`

- **符号原名**：`__ZN8MolQuery9SetDomainERK7HitList`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000002ba824	stp	x22, x21, [sp, #-0x30]!
00000000002ba828	stp	x20, x19, [sp, #0x10]
00000000002ba82c	stp	x29, x30, [sp, #0x20]
00000000002ba830	add	x29, sp, #0x20
00000000002ba834	mov	x20, x1
00000000002ba838	mov	x19, x0
00000000002ba83c	ldr	x0, [x0, #0x58]
00000000002ba840	cbz	x0, 0x2ba850
00000000002ba844	ldr	x8, [x0]
00000000002ba848	ldr	x8, [x8, #0x8]
00000000002ba84c	blr	x8
00000000002ba850	str	xzr, [x19, #0x58]
00000000002ba854	mov	w0, #0x38
00000000002ba858	bl	0x889298 ; symbol stub for: __Znwm
00000000002ba85c	mov	x21, x0
00000000002ba860	adrp	x8, 1801 ; 0x9c3000
00000000002ba864	add	x8, x8, #0xb00
00000000002ba868	add	x8, x8, #0x10
00000000002ba86c	str	x8, [x0], #0x8
00000000002ba870	mov	x1, x20
00000000002ba874	bl	__ZN11csSetVectorC1ERKS_
00000000002ba878	str	x21, [x19, #0x58]
00000000002ba87c	ldp	x29, x30, [sp, #0x20]
00000000002ba880	ldp	x20, x19, [sp, #0x10]
00000000002ba884	ldp	x22, x21, [sp], #0x30
00000000002ba888	ret
00000000002ba88c	mov	x19, x0
00000000002ba890	mov	x0, x21
00000000002ba894	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ba898	mov	x0, x19
00000000002ba89c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolQuery::SetMol(ccMoleculeOrReaction const*, TransferOwnership)`

- **符号原名**：`__ZN8MolQuery6SetMolEPK20ccMoleculeOrReaction17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002ba628	stp	x22, x21, [sp, #-0x30]!
00000000002ba62c	stp	x20, x19, [sp, #0x10]
00000000002ba630	stp	x29, x30, [sp, #0x20]
00000000002ba634	add	x29, sp, #0x20
00000000002ba638	mov	x21, x2
00000000002ba63c	mov	x20, x1
00000000002ba640	mov	x19, x0
00000000002ba644	ldr	x0, [x0, #0x20]
00000000002ba648	cbz	x0, 0x2ba658
00000000002ba64c	ldr	x8, [x0]
00000000002ba650	ldr	x8, [x8, #0x8]
00000000002ba654	blr	x8
00000000002ba658	str	xzr, [x19, #0x20]
00000000002ba65c	cbz	x20, 0x2ba674
00000000002ba660	cbnz	w21, 0x2ba674
00000000002ba664	mov	x0, x20
00000000002ba668	mov	w1, #0x0
00000000002ba66c	bl	__ZNK20ccMoleculeOrReaction5CloneEj
00000000002ba670	mov	x20, x0
00000000002ba674	str	x20, [x19, #0x20]
00000000002ba678	ldp	x29, x30, [sp, #0x20]
00000000002ba67c	ldp	x20, x19, [sp, #0x10]
00000000002ba680	ldp	x22, x21, [sp], #0x30
00000000002ba684	ret
```

### `MolQuery::IsEmpty() const`

- **符号原名**：`__ZNK8MolQuery7IsEmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002ba774	stp	x20, x19, [sp, #-0x20]!
00000000002ba778	stp	x29, x30, [sp, #0x10]
00000000002ba77c	add	x29, sp, #0x10
00000000002ba780	mov	x19, x0
00000000002ba784	bl	__ZNK8MolQuery10IsMolEmptyEv
00000000002ba788	cbz	w0, 0x2ba7c8
00000000002ba78c	ldrsb	w8, [x19, #0x3f]
00000000002ba790	tbnz	w8, #0x1f, 0x2ba7a4
00000000002ba794	and	x8, x8, #0xff
00000000002ba798	cbz	x8, 0x2ba7ac
00000000002ba79c	mov	w0, #0x0
00000000002ba7a0	b	0x2ba7c8
00000000002ba7a4	ldr	x8, [x19, #0x30]
00000000002ba7a8	cbnz	x8, 0x2ba79c
00000000002ba7ac	ldrsb	w8, [x19, #0x57]
00000000002ba7b0	tbnz	w8, #0x1f, 0x2ba7bc
00000000002ba7b4	and	x8, x8, #0xff
00000000002ba7b8	b	0x2ba7c0
00000000002ba7bc	ldr	x8, [x19, #0x48]
00000000002ba7c0	cmp	x8, #0x0
00000000002ba7c4	cset	w0, eq
00000000002ba7c8	ldp	x29, x30, [sp, #0x10]
00000000002ba7cc	ldp	x20, x19, [sp], #0x20
00000000002ba7d0	ret
```

### `MolQuery::~MolQuery()`

- **符号原名**：`__ZN8MolQueryD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000002ba68c	stp	x20, x19, [sp, #-0x20]!
00000000002ba690	stp	x29, x30, [sp, #0x10]
00000000002ba694	add	x29, sp, #0x10
00000000002ba698	mov	x19, x0
00000000002ba69c	ldr	x0, [x0, #0x20]
00000000002ba6a0	cbz	x0, 0x2ba6b0
00000000002ba6a4	ldr	x8, [x0]
00000000002ba6a8	ldr	x8, [x8, #0x8]
00000000002ba6ac	blr	x8
00000000002ba6b0	str	xzr, [x19, #0x20]
00000000002ba6b4	ldrsb	w8, [x19, #0x57]
00000000002ba6b8	tbz	w8, #0x1f, 0x2ba6c4
00000000002ba6bc	ldr	x0, [x19, #0x40]
00000000002ba6c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ba6c4	ldrsb	w8, [x19, #0x3f]
00000000002ba6c8	tbz	w8, #0x1f, 0x2ba6d4
00000000002ba6cc	ldr	x0, [x19, #0x28]
00000000002ba6d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ba6d4	mov	x0, x19
00000000002ba6d8	ldp	x29, x30, [sp, #0x10]
00000000002ba6dc	ldp	x20, x19, [sp], #0x20
00000000002ba6e0	ret
```

### `MolQuery::IsMolEmpty() const`

- **符号原名**：`__ZNK8MolQuery10IsMolEmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000002ba7d4	stp	x29, x30, [sp, #-0x10]!
00000000002ba7d8	mov	x29, sp
00000000002ba7dc	ldr	x0, [x0, #0x20]
00000000002ba7e0	cbz	x0, 0x2ba818
00000000002ba7e4	adrp	x1, 1800 ; 0x9c2000
00000000002ba7e8	add	x1, x1, #0x98
00000000002ba7ec	adrp	x2, 1819 ; 0x9d5000
00000000002ba7f0	add	x2, x2, #0xc68
00000000002ba7f4	mov	x3, #0x0
00000000002ba7f8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002ba7fc	cbz	x0, 0x2ba81c
00000000002ba800	ldr	x8, [x0]
00000000002ba804	ldr	x8, [x8, #0x130]
00000000002ba808	blr	x8
00000000002ba80c	cmp	w0, #0x0
00000000002ba810	cset	w0, eq
00000000002ba814	b	0x2ba81c
00000000002ba818	mov	w0, #0x1
00000000002ba81c	ldp	x29, x30, [sp], #0x10
00000000002ba820	ret
```


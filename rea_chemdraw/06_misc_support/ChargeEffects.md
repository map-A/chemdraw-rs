# 类反汇编规范：`ChargeEffects`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChargeEffects::~ChargeEffects()` | 17 | Medium |
| `ChargeEffects::~ChargeEffects()` | 17 | Medium |
| `ChargeEffects::GetBondsFromRadical(CDObject const*) const` | 10 | Medium |
| `ChargeEffects::GetObjectCharge(CDObject const*) const` | 34 | Complex |
| `ChargeEffects::InsertCharge(ChargeObject const&)` | 40 | Complex |
| `ChargeEffects::ChargeEffects(CdSelection const&)` | 703 | Complex |
| `ChargeEffects::ChargeEffects(CdSelection const&)` | 1 | Trivial/Inline |
| `ChargeEffects::GetObjectCharges(CDObject const*) const` | 32 | Medium |
| `ChargeEffects::ObjectChargeIterator::~ObjectChargeIterator()` | 1 | Trivial/Inline |
| `ChargeEffects::GetObjectRadical(CDObject const*) const` | 40 | Complex |
| `ChargeEffects::ObjectChargeIterator::~ObjectChargeIterator()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChargeEffects::ChargeEffects(CdSelection const&)`

- **符号原名**：`__ZN13ChargeEffectsC2ERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：703 行

```asm
000000000014ad38	sub	sp, sp, #0x190
000000000014ad3c	stp	d15, d14, [sp, #0xf0]
000000000014ad40	stp	d13, d12, [sp, #0x100]
000000000014ad44	stp	d11, d10, [sp, #0x110]
000000000014ad48	stp	d9, d8, [sp, #0x120]
000000000014ad4c	stp	x28, x27, [sp, #0x130]
000000000014ad50	stp	x26, x25, [sp, #0x140]
000000000014ad54	stp	x24, x23, [sp, #0x150]
000000000014ad58	stp	x22, x21, [sp, #0x160]
000000000014ad5c	stp	x20, x19, [sp, #0x170]
000000000014ad60	stp	x29, x30, [sp, #0x180]
000000000014ad64	add	x29, sp, #0x180
000000000014ad68	mov	x22, x1
000000000014ad6c	adrp	x8, 1330 ; 0x67c000
000000000014ad70	add	x8, x8, #0x6f8
000000000014ad74	add	x8, x8, #0x10
000000000014ad78	mov	x9, x0
000000000014ad7c	str	xzr, [x9, #0x10]!
000000000014ad80	str	x8, [x0]
000000000014ad84	mov	x8, x0
000000000014ad88	str	x9, [x8, #0x8]!
000000000014ad8c	stp	x8, x9, [sp, #0x18]
000000000014ad90	str	xzr, [x0, #0x18]
000000000014ad94	mov	x8, x0
000000000014ad98	str	xzr, [x8, #0x28]!
000000000014ad9c	mov	x9, x0
000000000014ada0	str	x8, [x9, #0x20]!
000000000014ada4	stp	x9, x8, [sp, #0x8]
000000000014ada8	str	x0, [sp, #0x38]
000000000014adac	str	xzr, [x0, #0x30]
000000000014adb0	mov	x0, x1
000000000014adb4	bl	__ZNK11CdSelection20RefreshCachedSymbolsEv
000000000014adb8	ldr	x1, [x22, #0x48]
000000000014adbc	sub	x19, x29, #0xb0
000000000014adc0	sub	x0, x29, #0xb0
000000000014adc4	bl	__ZNSt3__13setIP8CDSymbol16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000014adc8	ldur	x25, [x29, #-0xb0]
000000000014adcc	add	x8, x19, #0x8
000000000014add0	str	x8, [sp, #0x40]
000000000014add4	cmp	x25, x8
000000000014add8	ldr	x19, [sp, #0x38]
000000000014addc	b.eq	0x14b524
000000000014ade0	adrp	x23, 1340 ; 0x686000
000000000014ade4	add	x23, x23, #0x1c8
000000000014ade8	add	x8, x23, #0x10
000000000014adec	str	x8, [sp, #0x28]
000000000014adf0	fmov	d8, #0.50000000
000000000014adf4	adrp	x8, 1089 ; 0x58b000
000000000014adf8	ldr	d9, [x8, #0x6f8]
000000000014adfc	adrp	x8, 1089 ; 0x58b000
000000000014ae00	ldr	d10, [x8, #0x710]
000000000014ae04	ldr	x26, [x25, #0x20]
000000000014ae08	ldr	x8, [x26]
000000000014ae0c	ldr	x8, [x8, #0x4a0]
000000000014ae10	mov	x0, x26
000000000014ae14	blr	x8
000000000014ae18	tbnz	w0, #0x0, 0x14ae30
000000000014ae1c	ldr	x8, [x26]
000000000014ae20	ldr	x8, [x8, #0x490]
000000000014ae24	mov	x0, x26
000000000014ae28	blr	x8
000000000014ae2c	tbz	w0, #0x0, 0x14b424
000000000014ae30	mov	x0, x22
000000000014ae34	mov	x1, x26
000000000014ae38	bl	__ZNK11CdSelection25FindClosestObjectToSymbolEP8CDObject
000000000014ae3c	mov	x27, x0
000000000014ae40	cbz	x0, 0x14b424
000000000014ae44	ldr	x8, [x22]
000000000014ae48	ldr	x8, [x8, #0x68]
000000000014ae4c	mov	x0, x22
000000000014ae50	mov	x1, x27
000000000014ae54	blr	x8
000000000014ae58	tbz	w0, #0x0, 0x14b424
000000000014ae5c	mov	x0, x27
000000000014ae60	mov	x1, x26
000000000014ae64	bl	__ZN12_GLOBAL__N_131FindClosestCharacterInAtomLabelERK8CDObjectS2_
000000000014ae68	mov	x28, x0
000000000014ae6c	ldr	x8, [x26]
000000000014ae70	ldr	x8, [x8, #0x478]
000000000014ae74	mov	x0, x26
000000000014ae78	blr	x8
000000000014ae7c	cbz	w0, 0x14aed8
000000000014ae80	add	x8, x26, #0x118
000000000014ae84	ldr	d0, [x26, #0x128]
000000000014ae88	ldr	x9, [sp, #0x28]
000000000014ae8c	stp	x9, x26, [sp, #0x98]
000000000014ae90	str	x27, [sp, #0xa8]
000000000014ae94	mov	w9, #0x421
000000000014ae98	str	w9, [sp, #0xb0]
000000000014ae9c	mov	w9, #0x1
000000000014aea0	strh	w9, [sp, #0xb4]
000000000014aea4	strh	w28, [sp, #0xb6]
000000000014aea8	ldr	q1, [x8]
000000000014aeac	stur	q1, [sp, #0xb8]
000000000014aeb0	str	d0, [sp, #0xc8]
000000000014aeb4	ldr	x1, [x27, #0x30]
000000000014aeb8	cbz	x1, 0x14aecc
000000000014aebc	ldr	x8, [x26]
000000000014aec0	ldr	x8, [x8, #0x1a0]
000000000014aec4	mov	x0, x26
000000000014aec8	blr	x8
000000000014aecc	add	x1, sp, #0x98
000000000014aed0	mov	x0, x19
000000000014aed4	bl	__ZN13ChargeEffects12InsertChargeERK12ChargeObject
000000000014aed8	ldr	x8, [x26]
000000000014aedc	ldr	x8, [x8, #0x480]
000000000014aee0	mov	x0, x26
000000000014aee4	blr	x8
000000000014aee8	cbz	w0, 0x14af44
000000000014aeec	add	x8, x26, #0x118
000000000014aef0	ldr	d0, [x26, #0x128]
000000000014aef4	add	x9, x23, #0x10
000000000014aef8	stp	x9, x26, [sp, #0x98]
000000000014aefc	str	x27, [sp, #0xa8]
000000000014af00	mov	w9, #0x421
000000000014af04	str	w9, [sp, #0xb0]
000000000014af08	mov	w9, #0xffff
000000000014af0c	strh	w9, [sp, #0xb4]
000000000014af10	strh	w28, [sp, #0xb6]
000000000014af14	ldr	q1, [x8]
000000000014af18	stur	q1, [sp, #0xb8]
000000000014af1c	str	d0, [sp, #0xc8]
000000000014af20	ldr	x1, [x27, #0x30]
000000000014af24	cbz	x1, 0x14af38
000000000014af28	ldr	x8, [x26]
000000000014af2c	ldr	x8, [x8, #0x1a0]
000000000014af30	mov	x0, x26
000000000014af34	blr	x8
000000000014af38	add	x1, sp, #0x98
000000000014af3c	mov	x0, x19
000000000014af40	bl	__ZN13ChargeEffects12InsertChargeERK12ChargeObject
000000000014af44	ldr	x8, [x26]
000000000014af48	ldr	x8, [x8, #0x470]
000000000014af4c	mov	x0, x26
000000000014af50	blr	x8
000000000014af54	cbz	w0, 0x14af70
000000000014af58	ldp	d1, d0, [x26, #0x118]
000000000014af5c	ldp	d2, d3, [x26, #0x130]
000000000014af60	fcmp	d1, d2
000000000014af64	b.ne	0x14afe0
000000000014af68	fabd	d14, d0, d3
000000000014af6c	b	0x14b004
000000000014af70	ldr	x8, [x26]
000000000014af74	ldr	x8, [x8, #0x468]
000000000014af78	mov	x0, x26
000000000014af7c	blr	x8
000000000014af80	cbz	w0, 0x14b3bc
000000000014af84	add	x8, x26, #0x118
000000000014af88	ldr	d0, [x26, #0x128]
000000000014af8c	add	x9, x23, #0x10
000000000014af90	stp	x9, x26, [sp, #0x98]
000000000014af94	str	x27, [sp, #0xa8]
000000000014af98	mov	w9, #0x422
000000000014af9c	str	w9, [sp, #0xb0]
000000000014afa0	mov	w9, #0x1
000000000014afa4	strh	w9, [sp, #0xb4]
000000000014afa8	strh	w28, [sp, #0xb6]
000000000014afac	ldr	q1, [x8]
000000000014afb0	stur	q1, [sp, #0xb8]
000000000014afb4	str	d0, [sp, #0xc8]
000000000014afb8	ldr	x1, [x27, #0x30]
000000000014afbc	cbz	x1, 0x14afd0
000000000014afc0	ldr	x8, [x26]
000000000014afc4	ldr	x8, [x8, #0x1a0]
000000000014afc8	mov	x0, x26
000000000014afcc	blr	x8
000000000014afd0	add	x1, sp, #0x98
000000000014afd4	mov	x0, x19
000000000014afd8	bl	__ZN13ChargeEffects12InsertChargeERK12ChargeObject
000000000014afdc	b	0x14b3bc
000000000014afe0	fcmp	d0, d3
000000000014afe4	b.ne	0x14aff0
000000000014afe8	fabd	d14, d1, d2
000000000014afec	b	0x14b004
000000000014aff0	fsub	d4, d2, d1
000000000014aff4	fsub	d5, d3, d0
000000000014aff8	fmul	d5, d5, d5
000000000014affc	fmadd	d4, d4, d4, d5
000000000014b000	fsqrt	d14, d4
000000000014b004	fadd	d4, d1, d2
000000000014b008	fadd	d5, d0, d3
000000000014b00c	fmul	d12, d4, d8
000000000014b010	fmul	d13, d5, d8
000000000014b014	fsub	d0, d3, d0
000000000014b018	fsub	d1, d2, d1
000000000014b01c	bl	0x575b54 ; symbol stub for: _atan2
000000000014b020	fadd	d0, d0, d9
000000000014b024	bl	0x575aac ; symbol stub for: ___sincos_stret
000000000014b028	fmadd	d2, d14, d1, d12
000000000014b02c	fmadd	d3, d14, d0, d13
000000000014b030	stp	d2, d3, [sp, #0x80]
000000000014b034	str	xzr, [sp, #0x90]
000000000014b038	fmsub	d1, d14, d1, d12
000000000014b03c	fmsub	d0, d14, d0, d13
000000000014b040	stp	d1, d0, [sp, #0x60]
000000000014b044	str	xzr, [sp, #0x70]
000000000014b048	add	x2, sp, #0x80
000000000014b04c	mov	x0, x22
000000000014b050	mov	x1, x26
000000000014b054	mov	w3, #0x1
000000000014b058	bl	__Z42FindNearestChargeableObjectExcludingSymbolRK11CdSelectionRK8CDObjectPKN2cs15PointTemplate3DIdEEi
000000000014b05c	mov	x19, x0
000000000014b060	add	x2, sp, #0x60
000000000014b064	mov	x0, x22
000000000014b068	mov	x1, x26
000000000014b06c	mov	w3, #0x1
000000000014b070	bl	__Z42FindNearestChargeableObjectExcludingSymbolRK11CdSelectionRK8CDObjectPKN2cs15PointTemplate3DIdEEi
000000000014b074	mov	x20, x0
000000000014b078	mov	w8, #-0x1
000000000014b07c	str	w8, [sp, #0x34]
000000000014b080	mov	w23, #-0x1
000000000014b084	cbz	x19, 0x14b0ac
000000000014b088	cbz	x20, 0x14b0ac
000000000014b08c	mov	x0, x19
000000000014b090	mov	x1, x26
000000000014b094	bl	__ZN12_GLOBAL__N_131FindClosestCharacterInAtomLabelERK8CDObjectS2_
000000000014b098	mov	x23, x0
000000000014b09c	mov	x0, x20
000000000014b0a0	mov	x1, x26
000000000014b0a4	bl	__ZN12_GLOBAL__N_131FindClosestCharacterInAtomLabelERK8CDObjectS2_
000000000014b0a8	str	w0, [sp, #0x34]
000000000014b0ac	cbz	x20, 0x14b238
000000000014b0b0	cbz	x19, 0x14b238
000000000014b0b4	cmp	x19, x20
000000000014b0b8	b.eq	0x14b238
000000000014b0bc	mov	x0, x19
000000000014b0c0	adrp	x1, 1352 ; 0x693000
000000000014b0c4	add	x1, x1, #0x818
000000000014b0c8	mov	x24, x22
000000000014b0cc	mov	x22, x28
000000000014b0d0	mov	x28, x23
000000000014b0d4	adrp	x23, 1354 ; 0x695000
000000000014b0d8	add	x23, x23, #0xa68
000000000014b0dc	mov	x2, x23
000000000014b0e0	mov	x3, #0x0
000000000014b0e4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000014b0e8	mov	x21, x0
000000000014b0ec	mov	x0, x20
000000000014b0f0	adrp	x1, 1352 ; 0x693000
000000000014b0f4	add	x1, x1, #0x818
000000000014b0f8	mov	x2, x23
000000000014b0fc	mov	x23, x28
000000000014b100	mov	x28, x22
000000000014b104	mov	x22, x24
000000000014b108	mov	x3, #0x0
000000000014b10c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000014b110	mov	x24, x0
000000000014b114	cbz	x21, 0x14b12c
000000000014b118	mov	x0, x21
000000000014b11c	bl	__ZNK6CDAtom16GetChemicalBondsEv
; ... (truncated 453 instructions)
```

### `ChargeEffects::InsertCharge(ChargeObject const&)`

- **符号原名**：`__ZN13ChargeEffects12InsertChargeERK12ChargeObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000014ac98	sub	sp, sp, #0x70
000000000014ac9c	stp	x22, x21, [sp, #0x40]
000000000014aca0	stp	x20, x19, [sp, #0x50]
000000000014aca4	stp	x29, x30, [sp, #0x60]
000000000014aca8	add	x29, sp, #0x60
000000000014acac	mov	x19, x1
000000000014acb0	mov	x20, x0
000000000014acb4	adrp	x8, 1340 ; 0x686000
000000000014acb8	add	x8, x8, #0x1c8
000000000014acbc	add	x0, x0, #0x8
000000000014acc0	add	x21, x8, #0x10
000000000014acc4	ldp	x8, x9, [x1, #0x10]
000000000014acc8	stp	x8, x21, [sp]
000000000014accc	ldur	q0, [x1, #0x8]
000000000014acd0	str	q0, [sp, #0x10]
000000000014acd4	str	x9, [sp, #0x20]
000000000014acd8	ldr	q0, [x1, #0x20]
000000000014acdc	stur	q0, [sp, #0x28]
000000000014ace0	ldr	d0, [x1, #0x30]
000000000014ace4	str	d0, [sp, #0x38]
000000000014ace8	mov	x1, sp
000000000014acec	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject12ChargeObjectEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS_4pairIKS4_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
000000000014acf0	add	x0, x20, #0x20
000000000014acf4	ldr	x8, [x19, #0x8]
000000000014acf8	stp	x8, x21, [sp]
000000000014acfc	ldur	q0, [x19, #0x8]
000000000014ad00	str	q0, [sp, #0x10]
000000000014ad04	ldr	x8, [x19, #0x18]
000000000014ad08	str	x8, [sp, #0x20]
000000000014ad0c	ldr	q0, [x19, #0x20]
000000000014ad10	stur	q0, [sp, #0x28]
000000000014ad14	ldr	d0, [x19, #0x30]
000000000014ad18	str	d0, [sp, #0x38]
000000000014ad1c	mov	x1, sp
000000000014ad20	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject12ChargeObjectEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS_4pairIKS4_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
000000000014ad24	ldp	x29, x30, [sp, #0x60]
000000000014ad28	ldp	x20, x19, [sp, #0x50]
000000000014ad2c	ldp	x22, x21, [sp, #0x40]
000000000014ad30	add	sp, sp, #0x70
000000000014ad34	ret
```

### `ChargeEffects::GetObjectRadical(CDObject const*) const`

- **符号原名**：`__ZNK13ChargeEffects16GetObjectRadicalEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000014b9b4	sub	sp, sp, #0x30
000000000014b9b8	stp	x29, x30, [sp, #0x20]
000000000014b9bc	add	x29, sp, #0x20
000000000014b9c0	add	x8, sp, #0x8
000000000014b9c4	bl	__ZNK13ChargeEffects16GetObjectChargesEPK8CDObject
000000000014b9c8	ldp	x10, x9, [sp, #0x10]
000000000014b9cc	cmp	x10, x9
000000000014b9d0	b.eq	0x14ba44
000000000014b9d4	mov	w8, #0x0
000000000014b9d8	ldr	w11, [x10, #0x40]
000000000014b9dc	cmp	w11, #0x422
000000000014b9e0	b.ne	0x14b9ec
000000000014b9e4	ldrsh	w11, [x10, #0x44]
000000000014b9e8	add	w8, w8, w11
000000000014b9ec	ldr	x12, [x10, #0x8]
000000000014b9f0	cbz	x12, 0x14ba04
000000000014b9f4	mov	x11, x12
000000000014b9f8	ldr	x12, [x12]
000000000014b9fc	cbnz	x12, 0x14b9f4
000000000014ba00	b	0x14ba18
000000000014ba04	ldr	x11, [x10, #0x10]
000000000014ba08	ldr	x12, [x11]
000000000014ba0c	cmp	x12, x10
000000000014ba10	mov	x10, x11
000000000014ba14	b.ne	0x14ba04
000000000014ba18	mov	x10, x11
000000000014ba1c	cmp	x11, x9
000000000014ba20	b.ne	0x14b9d8
000000000014ba24	and	w9, w8, #0xffff
000000000014ba28	sxth	w10, w8
000000000014ba2c	cmp	w10, #0x1
000000000014ba30	cset	w10, gt
000000000014ba34	mov	w11, #0x2
000000000014ba38	cmp	w9, #0x1
000000000014ba3c	csel	w0, w11, w10, eq
000000000014ba40	cbnz	w8, 0x14ba48
000000000014ba44	mov	w0, #0x0
000000000014ba48	ldp	x29, x30, [sp, #0x20]
000000000014ba4c	add	sp, sp, #0x30
000000000014ba50	ret
```

### `ChargeEffects::GetObjectCharge(CDObject const*) const`

- **符号原名**：`__ZNK13ChargeEffects15GetObjectChargeEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000014a35c	sub	sp, sp, #0x30
000000000014a360	stp	x29, x30, [sp, #0x20]
000000000014a364	add	x29, sp, #0x20
000000000014a368	add	x8, sp, #0x8
000000000014a36c	bl	__ZNK13ChargeEffects16GetObjectChargesEPK8CDObject
000000000014a370	ldp	x10, x8, [sp, #0x10]
000000000014a374	cmp	x10, x8
000000000014a378	b.eq	0x14a3d0
000000000014a37c	mov	w9, #0x0
000000000014a380	ldr	w11, [x10, #0x40]
000000000014a384	cmp	w11, #0x421
000000000014a388	b.ne	0x14a394
000000000014a38c	ldrh	w11, [x10, #0x44]
000000000014a390	add	w9, w11, w9
000000000014a394	ldr	x12, [x10, #0x8]
000000000014a398	cbz	x12, 0x14a3ac
000000000014a39c	mov	x11, x12
000000000014a3a0	ldr	x12, [x12]
000000000014a3a4	cbnz	x12, 0x14a39c
000000000014a3a8	b	0x14a3c0
000000000014a3ac	ldr	x11, [x10, #0x10]
000000000014a3b0	ldr	x12, [x11]
000000000014a3b4	cmp	x12, x10
000000000014a3b8	mov	x10, x11
000000000014a3bc	b.ne	0x14a3ac
000000000014a3c0	mov	x10, x11
000000000014a3c4	cmp	x11, x8
000000000014a3c8	b.ne	0x14a380
000000000014a3cc	b	0x14a3d4
000000000014a3d0	mov	w9, #0x0
000000000014a3d4	sxth	w0, w9
000000000014a3d8	ldp	x29, x30, [sp, #0x20]
000000000014a3dc	add	sp, sp, #0x30
000000000014a3e0	ret
```

### `ChargeEffects::GetObjectCharges(CDObject const*) const`

- **符号原名**：`__ZNK13ChargeEffects16GetObjectChargesEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000014b930	sub	sp, sp, #0x30
000000000014b934	stp	x20, x19, [sp, #0x10]
000000000014b938	stp	x29, x30, [sp, #0x20]
000000000014b93c	add	x29, sp, #0x20
000000000014b940	mov	x20, x0
000000000014b944	mov	x19, x8
000000000014b948	str	x1, [sp, #0x8]
000000000014b94c	cbz	x1, 0x14b980
000000000014b950	adrp	x8, 1352 ; 0x693000
000000000014b954	add	x8, x8, #0x818
000000000014b958	adrp	x2, 1334 ; 0x681000
000000000014b95c	add	x2, x2, #0xf18
000000000014b960	mov	x0, x1
000000000014b964	mov	x1, x8
000000000014b968	mov	x3, #0x0
000000000014b96c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000014b970	cbz	x0, 0x14b980
000000000014b974	ldr	x8, [x0, #0x190]
000000000014b978	cbz	x8, 0x14b980
000000000014b97c	str	x8, [sp, #0x8]
000000000014b980	add	x0, x20, #0x8
000000000014b984	add	x1, sp, #0x8
000000000014b988	bl	__ZNKSt3__16__treeINS_12__value_typeIPK8CDObject12ChargeObjectEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE19__equal_range_multiIS4_EENS_4pairINS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEESL_EERKT_
000000000014b98c	adrp	x8, 1339 ; 0x686000
000000000014b990	add	x8, x8, #0x1f8
000000000014b994	add	x8, x8, #0x10
000000000014b998	stp	x8, x0, [x19]
000000000014b99c	str	x1, [x19, #0x10]
000000000014b9a0	ldp	x29, x30, [sp, #0x20]
000000000014b9a4	ldp	x20, x19, [sp, #0x10]
000000000014b9a8	add	sp, sp, #0x30
000000000014b9ac	ret
```

### `ChargeEffects::~ChargeEffects()`

- **符号原名**：`__ZN13ChargeEffectsD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000002afdc	stp	x20, x19, [sp, #-0x20]!
000000000002afe0	stp	x29, x30, [sp, #0x10]
000000000002afe4	add	x29, sp, #0x10
000000000002afe8	mov	x19, x0
000000000002afec	adrp	x8, 1618 ; 0x67c000
000000000002aff0	add	x8, x8, #0x6f8
000000000002aff4	add	x8, x8, #0x10
000000000002aff8	str	x8, [x0], #0x20
000000000002affc	ldr	x1, [x19, #0x28]
000000000002b000	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject12ChargeObjectEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000002b004	add	x0, x19, #0x8
000000000002b008	ldr	x1, [x19, #0x10]
000000000002b00c	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject12ChargeObjectEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000002b010	mov	x0, x19
000000000002b014	ldp	x29, x30, [sp, #0x10]
000000000002b018	ldp	x20, x19, [sp], #0x20
000000000002b01c	ret
```

### `ChargeEffects::~ChargeEffects()`

- **符号原名**：`__ZN13ChargeEffectsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000002f740	stp	x20, x19, [sp, #-0x20]!
000000000002f744	stp	x29, x30, [sp, #0x10]
000000000002f748	add	x29, sp, #0x10
000000000002f74c	mov	x19, x0
000000000002f750	adrp	x8, 1613 ; 0x67c000
000000000002f754	add	x8, x8, #0x6f8
000000000002f758	add	x8, x8, #0x10
000000000002f75c	str	x8, [x0], #0x20
000000000002f760	ldr	x1, [x19, #0x28]
000000000002f764	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject12ChargeObjectEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000002f768	add	x0, x19, #0x8
000000000002f76c	ldr	x1, [x19, #0x10]
000000000002f770	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject12ChargeObjectEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000002f774	mov	x0, x19
000000000002f778	ldp	x29, x30, [sp, #0x10]
000000000002f77c	ldp	x20, x19, [sp], #0x20
000000000002f780	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `ChargeEffects::GetBondsFromRadical(CDObject const*) const`

- **符号原名**：`__ZNK13ChargeEffects19GetBondsFromRadicalEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000014a280	stp	x29, x30, [sp, #-0x10]!
000000000014a284	mov	x29, sp
000000000014a288	bl	__ZNK13ChargeEffects16GetObjectRadicalEPK8CDObject
000000000014a28c	cmp	w0, #0x1
000000000014a290	cset	w8, eq
000000000014a294	lsl	w8, w8, #1
000000000014a298	cmp	w0, #0x2
000000000014a29c	csinc	w0, w8, wzr, ne
000000000014a2a0	ldp	x29, x30, [sp], #0x10
000000000014a2a4	ret
```


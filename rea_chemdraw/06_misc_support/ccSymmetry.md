# 类反汇编规范：`ccSymmetry`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：32

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSymmetry::GetSymmetryDriverVersion()` | 1 | Trivial/Inline |
| `ccSymmetry::Perceive(bool) const` | 3 | Trivial/Inline |
| `ccSymmetry::AllEquivalentAtoms() const` | 3 | Trivial/Inline |
| `ccSymmetry::AllEquivalentBonds() const` | 3 | Trivial/Inline |
| `ccSymmetry::UniqueAtoms() const` | 2 | Trivial/Inline |
| `ccSymmetry::UniqueBonds() const` | 2 | Trivial/Inline |
| `ccSymmetry::FalseTetrahedralStereoAtoms() const` | 3 | Trivial/Inline |
| `ccSymmetry::UnspecifiedButCapableStereoAtoms() const` | 3 | Trivial/Inline |
| `ccSymmetry::FalseStereoDoubleBonds() const` | 3 | Trivial/Inline |
| `ccSymmetry::AtomsOrbitNumber(int) const` | 14 | Medium |
| `ccSymmetry::BondsOrbitNumber(int) const` | 14 | Medium |
| `ccSymmetry::EquivalentAtoms() const` | 3 | Trivial/Inline |
| `ccSymmetry::EquivalentBonds() const` | 3 | Trivial/Inline |
| `ccSymmetry::ComputeRedundantAtoms(bool) const` | 2 | Trivial/Inline |
| `ccSymmetry::AtomsEquivalentTo(int) const` | 2 | Trivial/Inline |
| `ccSymmetry::BondsEquivalentTo(int) const` | 2 | Trivial/Inline |
| `ccSymmetry::ReducedAtoms() const` | 3 | Trivial/Inline |
| `ccSymmetry::ReducedBonds() const` | 3 | Trivial/Inline |
| `ccSymmetry::EquivalenceCriteria() const` | 3 | Trivial/Inline |
| `ccSymmetry::GetVersion() const` | 3 | Trivial/Inline |
| `ccSymmetry::TimedOut() const` | 3 | Trivial/Inline |
| `ccSymmetry::IsPerceived() const` | 3 | Trivial/Inline |
| `ccSymmetry::Dump(bool) const` | 2 | Trivial/Inline |
| `ccSymmetry::GetStructure() const` | 3 | Trivial/Inline |
| `ccSymmetry::CanonicalizeBySymmetry(ccOrbits&)` | 2 | Trivial/Inline |
| `ccSymmetry::ccSymmetry(ccMolecule const&, unsigned int const&, ccSet const*, ccSet const*, unsigned short, ccColoringData const*, ccColoringData const*)` | 48 | Complex |
| `ccSymmetry::ccSymmetry(ccMolecule const&, unsigned int const&, ccSet const*, ccSet const*, unsigned short, ccColoringData const*, ccColoringData const*)` | 1 | Trivial/Inline |
| `ccSymmetry::ccSymmetry(ccMolecule const&, unsigned int const&, ccSet const*, ccSet const*, unsigned short, ccSetArray const*, ccSetArray const*)` | 80 | Complex |
| `ccSymmetry::ccSymmetry(ccMolecule const&, unsigned int const&, ccSet const*, ccSet const*, unsigned short, ccSetArray const*, ccSetArray const*)` | 1 | Trivial/Inline |
| `ccSymmetry::~ccSymmetry()` | 17 | Medium |
| `ccSymmetry::~ccSymmetry()` | 17 | Medium |
| `ccSymmetry::~ccSymmetry()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSymmetry::ccSymmetry(ccMolecule const&, unsigned int const&, ccSet const*, ccSet const*, unsigned short, ccSetArray const*, ccSetArray const*)`

- **符号原名**：`__ZN10ccSymmetryC2ERK10ccMoleculeRKjPK5ccSetS7_tPK10ccSetArraySA_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000004ddfb4	sub	sp, sp, #0xa0
00000000004ddfb8	stp	x28, x27, [sp, #0x40]
00000000004ddfbc	stp	x26, x25, [sp, #0x50]
00000000004ddfc0	stp	x24, x23, [sp, #0x60]
00000000004ddfc4	stp	x22, x21, [sp, #0x70]
00000000004ddfc8	stp	x20, x19, [sp, #0x80]
00000000004ddfcc	stp	x29, x30, [sp, #0x90]
00000000004ddfd0	add	x29, sp, #0x90
00000000004ddfd4	mov	x25, x7
00000000004ddfd8	mov	x26, x6
00000000004ddfdc	mov	x20, x5
00000000004ddfe0	mov	x21, x4
00000000004ddfe4	mov	x22, x3
00000000004ddfe8	mov	x23, x2
00000000004ddfec	mov	x24, x1
00000000004ddff0	mov	x19, x0
00000000004ddff4	bl	__ZN8ccObjectC2Ev
00000000004ddff8	adrp	x8, 1261 ; 0x9ca000
00000000004ddffc	add	x8, x8, #0xce0
00000000004de000	str	x8, [x0]
00000000004de004	stp	xzr, xzr, [sp, #0x20]
00000000004de008	str	xzr, [sp, #0x30]
00000000004de00c	stp	xzr, xzr, [sp, #0x8]
00000000004de010	str	xzr, [sp, #0x18]
00000000004de014	cbz	x26, 0x4de028
00000000004de018	add	x0, sp, #0x20
00000000004de01c	mov	x1, x26
00000000004de020	mov	w2, #0x0
00000000004de024	bl	__ZN14ccColoringData13AppendRainbowERK10ccSetArray17TransferOwnership
00000000004de028	cbz	x25, 0x4de03c
00000000004de02c	add	x0, sp, #0x8
00000000004de030	mov	x1, x25
00000000004de034	mov	w2, #0x0
00000000004de038	bl	__ZN14ccColoringData13AppendRainbowERK10ccSetArray17TransferOwnership
00000000004de03c	mov	w0, #0xea0
00000000004de040	bl	0x889298 ; symbol stub for: __Znwm
00000000004de044	mov	x25, x0
00000000004de048	add	x26, sp, #0x20
00000000004de04c	add	x27, sp, #0x8
00000000004de050	add	x6, sp, #0x20
00000000004de054	add	x7, sp, #0x8
00000000004de058	mov	x1, x24
00000000004de05c	mov	x2, x23
00000000004de060	mov	x3, x22
00000000004de064	mov	x4, x21
00000000004de068	mov	x5, x20
00000000004de06c	bl	__ZN10ccSymm_ImpC2ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_
00000000004de070	str	x25, [x19, #0x18]
00000000004de074	str	x27, [sp, #0x38]
00000000004de078	add	x0, sp, #0x38
00000000004de07c	bl	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004de080	str	x26, [sp, #0x8]
00000000004de084	add	x0, sp, #0x8
00000000004de088	bl	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004de08c	mov	x0, x19
00000000004de090	ldp	x29, x30, [sp, #0x90]
00000000004de094	ldp	x20, x19, [sp, #0x80]
00000000004de098	ldp	x22, x21, [sp, #0x70]
00000000004de09c	ldp	x24, x23, [sp, #0x60]
00000000004de0a0	ldp	x26, x25, [sp, #0x50]
00000000004de0a4	ldp	x28, x27, [sp, #0x40]
00000000004de0a8	add	sp, sp, #0xa0
00000000004de0ac	ret
00000000004de0b0	mov	x20, x0
00000000004de0b4	mov	x0, x25
00000000004de0b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004de0bc	b	0x4de0c4
00000000004de0c0	mov	x20, x0
00000000004de0c4	add	x8, sp, #0x8
00000000004de0c8	str	x8, [sp, #0x38]
00000000004de0cc	add	x0, sp, #0x38
00000000004de0d0	bl	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004de0d4	add	x8, sp, #0x20
00000000004de0d8	str	x8, [sp, #0x8]
00000000004de0dc	add	x0, sp, #0x8
00000000004de0e0	bl	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004de0e4	mov	x0, x19
00000000004de0e8	bl	__ZN8ccObjectD2Ev
00000000004de0ec	mov	x0, x20
00000000004de0f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymmetry::ccSymmetry(ccMolecule const&, unsigned int const&, ccSet const*, ccSet const*, unsigned short, ccColoringData const*, ccColoringData const*)`

- **符号原名**：`__ZN10ccSymmetryC2ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000004ddeec	stp	x28, x27, [sp, #-0x60]!
00000000004ddef0	stp	x26, x25, [sp, #0x10]
00000000004ddef4	stp	x24, x23, [sp, #0x20]
00000000004ddef8	stp	x22, x21, [sp, #0x30]
00000000004ddefc	stp	x20, x19, [sp, #0x40]
00000000004ddf00	stp	x29, x30, [sp, #0x50]
00000000004ddf04	add	x29, sp, #0x50
00000000004ddf08	mov	x20, x7
00000000004ddf0c	mov	x21, x6
00000000004ddf10	mov	x22, x5
00000000004ddf14	mov	x23, x4
00000000004ddf18	mov	x24, x3
00000000004ddf1c	mov	x26, x2
00000000004ddf20	mov	x27, x1
00000000004ddf24	mov	x19, x0
00000000004ddf28	bl	__ZN8ccObjectC2Ev
00000000004ddf2c	adrp	x8, 1261 ; 0x9ca000
00000000004ddf30	add	x8, x8, #0xce0
00000000004ddf34	str	x8, [x0]
00000000004ddf38	mov	w0, #0xea0
00000000004ddf3c	bl	0x889298 ; symbol stub for: __Znwm
00000000004ddf40	mov	x25, x0
00000000004ddf44	mov	x1, x27
00000000004ddf48	mov	x2, x26
00000000004ddf4c	mov	x3, x24
00000000004ddf50	mov	x4, x23
00000000004ddf54	mov	x5, x22
00000000004ddf58	mov	x6, x21
00000000004ddf5c	mov	x7, x20
00000000004ddf60	bl	__ZN10ccSymm_ImpC2ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_
00000000004ddf64	str	x25, [x19, #0x18]
00000000004ddf68	mov	x0, x19
00000000004ddf6c	ldp	x29, x30, [sp, #0x50]
00000000004ddf70	ldp	x20, x19, [sp, #0x40]
00000000004ddf74	ldp	x22, x21, [sp, #0x30]
00000000004ddf78	ldp	x24, x23, [sp, #0x20]
00000000004ddf7c	ldp	x26, x25, [sp, #0x10]
00000000004ddf80	ldp	x28, x27, [sp], #0x60
00000000004ddf84	ret
00000000004ddf88	mov	x20, x0
00000000004ddf8c	mov	x0, x25
00000000004ddf90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ddf94	b	0x4ddf9c
00000000004ddf98	mov	x20, x0
00000000004ddf9c	mov	x0, x19
00000000004ddfa0	bl	__ZN8ccObjectD2Ev
00000000004ddfa4	mov	x0, x20
00000000004ddfa8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymmetry::~ccSymmetry()`

- **符号原名**：`__ZN10ccSymmetryD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000004de180	stp	x20, x19, [sp, #-0x20]!
00000000004de184	stp	x29, x30, [sp, #0x10]
00000000004de188	add	x29, sp, #0x10
00000000004de18c	mov	x19, x0
00000000004de190	adrp	x8, 1260 ; 0x9ca000
00000000004de194	add	x8, x8, #0xce0
00000000004de198	str	x8, [x0]
00000000004de19c	ldr	x0, [x0, #0x18]
00000000004de1a0	cbz	x0, 0x4de1b0
00000000004de1a4	ldr	x8, [x0]
00000000004de1a8	ldr	x8, [x8, #0x8]
00000000004de1ac	blr	x8
00000000004de1b0	str	xzr, [x19, #0x18]
00000000004de1b4	mov	x0, x19
00000000004de1b8	bl	__ZN8ccObjectD2Ev
00000000004de1bc	ldp	x29, x30, [sp, #0x10]
00000000004de1c0	ldp	x20, x19, [sp], #0x20
00000000004de1c4	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccSymmetry::~ccSymmetry()`

- **符号原名**：`__ZN10ccSymmetryD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000004de0f8	stp	x20, x19, [sp, #-0x20]!
00000000004de0fc	stp	x29, x30, [sp, #0x10]
00000000004de100	add	x29, sp, #0x10
00000000004de104	mov	x19, x0
00000000004de108	adrp	x8, 1260 ; 0x9ca000
00000000004de10c	add	x8, x8, #0xce0
00000000004de110	str	x8, [x0]
00000000004de114	ldr	x0, [x0, #0x18]
00000000004de118	cbz	x0, 0x4de128
00000000004de11c	ldr	x8, [x0]
00000000004de120	ldr	x8, [x8, #0x8]
00000000004de124	blr	x8
00000000004de128	str	xzr, [x19, #0x18]
00000000004de12c	mov	x0, x19
00000000004de130	ldp	x29, x30, [sp, #0x10]
00000000004de134	ldp	x20, x19, [sp], #0x20
00000000004de138	b	__ZN8ccObjectD2Ev
```

### `ccSymmetry::~ccSymmetry()`

- **符号原名**：`__ZN10ccSymmetryD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000004de13c	stp	x20, x19, [sp, #-0x20]!
00000000004de140	stp	x29, x30, [sp, #0x10]
00000000004de144	add	x29, sp, #0x10
00000000004de148	mov	x19, x0
00000000004de14c	adrp	x8, 1260 ; 0x9ca000
00000000004de150	add	x8, x8, #0xce0
00000000004de154	str	x8, [x0]
00000000004de158	ldr	x0, [x0, #0x18]
00000000004de15c	cbz	x0, 0x4de16c
00000000004de160	ldr	x8, [x0]
00000000004de164	ldr	x8, [x8, #0x8]
00000000004de168	blr	x8
00000000004de16c	str	xzr, [x19, #0x18]
00000000004de170	mov	x0, x19
00000000004de174	ldp	x29, x30, [sp, #0x10]
00000000004de178	ldp	x20, x19, [sp], #0x20
00000000004de17c	b	__ZN8ccObjectD2Ev
```

### `ccSymmetry::AtomsOrbitNumber(int) const`

- **符号原名**：`__ZNK10ccSymmetry16AtomsOrbitNumberEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000004dca78	mov	x8, x0
00000000004dca7c	mov	w0, #-0x1
00000000004dca80	tbnz	w1, #0x1f, 0x4dcaac
00000000004dca84	ldr	x8, [x8, #0x18]
00000000004dca88	ldr	x9, [x8, #0x460]
00000000004dca8c	ldr	x8, [x8, #0x458]
00000000004dca90	sub	x9, x9, x8
00000000004dca94	asr	x9, x9, #2
00000000004dca98	sub	x10, x9, #0x1
00000000004dca9c	sxtw	x9, w1
00000000004dcaa0	cmp	x10, x9
00000000004dcaa4	b.lo	0x4dcaac
00000000004dcaa8	ldr	w0, [x8, x9, lsl #2]
00000000004dcaac	ret
```

### `ccSymmetry::BondsOrbitNumber(int) const`

- **符号原名**：`__ZNK10ccSymmetry16BondsOrbitNumberEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000004dcab0	mov	x8, x0
00000000004dcab4	mov	w0, #-0x1
00000000004dcab8	tbnz	w1, #0x1f, 0x4dcae4
00000000004dcabc	ldr	x8, [x8, #0x18]
00000000004dcac0	ldr	x9, [x8, #0x478]
00000000004dcac4	ldr	x8, [x8, #0x470]
00000000004dcac8	sub	x9, x9, x8
00000000004dcacc	asr	x9, x9, #2
00000000004dcad0	sub	x10, x9, #0x1
00000000004dcad4	sxtw	x9, w1
00000000004dcad8	cmp	x10, x9
00000000004dcadc	b.lo	0x4dcae4
00000000004dcae0	ldr	w0, [x8, x9, lsl #2]
00000000004dcae4	ret
```


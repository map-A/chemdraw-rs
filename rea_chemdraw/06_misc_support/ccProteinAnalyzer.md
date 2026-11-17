# 类反汇编规范：`ccProteinAnalyzer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccProteinAnalyzer::FindAminoAcidsInMolecule(ccMolecule const&)` | 46 | Complex |
| `ccProteinAnalyzer::ccProteinAnalyzer(ccMolecule const&, ccSet const*)` | 32 | Medium |
| `ccProteinAnalyzer::ccProteinAnalyzer(ccMolecule const&, ccSet const*)` | 1 | Trivial/Inline |
| `ccProteinAnalyzer::ccProteinAnalyzer(ccProteinAnalyzer const&)` | 30 | Medium |
| `ccProteinAnalyzer::ccProteinAnalyzer(ccProteinAnalyzer const&)` | 1 | Trivial/Inline |
| `ccProteinAnalyzer::~ccProteinAnalyzer()` | 42 | Complex |
| `ccProteinAnalyzer::~ccProteinAnalyzer()` | 1 | Trivial/Inline |
| `ccProteinAnalyzer::~ccProteinAnalyzer()` | 5 | Medium |
| `ccProteinAnalyzer::operator=(ccProteinAnalyzer const&)` | 11 | Medium |
| `ccProteinAnalyzer::GetMfCorrection() const` | 3 | Trivial/Inline |
| `ccProteinAnalyzer::NumChains() const` | 8 | Medium |
| `ccProteinAnalyzer::GetChain(int) const` | 5 | Medium |
| `ccProteinAnalyzer::FindAtomsChain(int) const` | 2 | Trivial/Inline |
| `ccProteinAnalyzer::GetDisulfideCysteineAtoms() const` | 3 | Trivial/Inline |
| `ccProteinAnalyzer::GetDisulfideLinks() const` | 3 | Trivial/Inline |
| `ccProteinAnalyzer::GetErrors() const` | 3 | Trivial/Inline |
| `ccProteinAnalyzer::GetAnErrorMessage(ccSet*, bool, ccProteinAnalyzer::FormulaError) const` | 2 | Trivial/Inline |
| `ccProteinAnalyzer::Dump() const` | 2 | Trivial/Inline |
| `ccProteinAnalyzer::Deltas::Text() const` | 154 | Complex |
| `ccProteinAnalyzer::ChainDescription::ChainDescription(ccProteinAnalyzer::ChainDescription const&)` | 78 | Complex |
| `ccProteinAnalyzer::ChainDescription::ChainDescription()` | 71 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccProteinAnalyzer::Deltas::Text() const`

- **符号原名**：`__ZNK17ccProteinAnalyzer6Deltas4TextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：154 行

```asm
00000000000b9e94	sub	sp, sp, #0x40
00000000000b9e98	stp	x20, x19, [sp, #0x20]
00000000000b9e9c	stp	x29, x30, [sp, #0x30]
00000000000b9ea0	add	x29, sp, #0x30
00000000000b9ea4	mov	x20, x0
00000000000b9ea8	mov	x19, x8
00000000000b9eac	stp	xzr, xzr, [x8]
00000000000b9eb0	str	xzr, [x8, #0x10]
00000000000b9eb4	ldr	d0, [x0, #0x8]!
00000000000b9eb8	fcmp	d0, #0.0
00000000000b9ebc	b.eq	0xb9f2c
00000000000b9ec0	adrp	x1, 2143 ; 0x918000
00000000000b9ec4	add	x1, x1, #0xaa2 ; literal pool for: "C%d"
00000000000b9ec8	add	x8, sp, #0x8
00000000000b9ecc	bl	__ZN2cs8NumToStrERKdPKc
00000000000b9ed0	ldrb	w8, [x19, #0x17]
00000000000b9ed4	sxtb	w9, w8
00000000000b9ed8	ldr	x10, [x19, #0x8]
00000000000b9edc	cmp	w9, #0x0
00000000000b9ee0	csel	x8, x10, x8, lt
00000000000b9ee4	cbz	x8, 0xb9ef8
00000000000b9ee8	adrp	x1, 2142 ; 0x917000
00000000000b9eec	add	x1, x1, #0x859 ; literal pool for: ","
00000000000b9ef0	mov	x0, x19
00000000000b9ef4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000b9ef8	ldrb	w8, [sp, #0x1f]
00000000000b9efc	sxtb	w9, w8
00000000000b9f00	ldp	x10, x11, [sp, #0x8]
00000000000b9f04	cmp	w9, #0x0
00000000000b9f08	add	x9, sp, #0x8
00000000000b9f0c	csel	x1, x10, x9, lt
00000000000b9f10	csel	x2, x11, x8, lt
00000000000b9f14	mov	x0, x19
00000000000b9f18	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000b9f1c	ldrsb	w8, [sp, #0x1f]
00000000000b9f20	tbz	w8, #0x1f, 0xb9f2c
00000000000b9f24	ldr	x0, [sp, #0x8]
00000000000b9f28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b9f2c	ldr	d0, [x20]
00000000000b9f30	fcmp	d0, #0.0
00000000000b9f34	b.eq	0xb9fa8
00000000000b9f38	adrp	x1, 2143 ; 0x918000
00000000000b9f3c	add	x1, x1, #0xaa6 ; literal pool for: "H%d"
00000000000b9f40	add	x8, sp, #0x8
00000000000b9f44	mov	x0, x20
00000000000b9f48	bl	__ZN2cs8NumToStrERKdPKc
00000000000b9f4c	ldrb	w8, [x19, #0x17]
00000000000b9f50	sxtb	w9, w8
00000000000b9f54	ldr	x10, [x19, #0x8]
00000000000b9f58	cmp	w9, #0x0
00000000000b9f5c	csel	x8, x10, x8, lt
00000000000b9f60	cbz	x8, 0xb9f74
00000000000b9f64	adrp	x1, 2142 ; 0x917000
00000000000b9f68	add	x1, x1, #0x859 ; literal pool for: ","
00000000000b9f6c	mov	x0, x19
00000000000b9f70	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000b9f74	ldrb	w8, [sp, #0x1f]
00000000000b9f78	sxtb	w9, w8
00000000000b9f7c	ldp	x10, x11, [sp, #0x8]
00000000000b9f80	cmp	w9, #0x0
00000000000b9f84	add	x9, sp, #0x8
00000000000b9f88	csel	x1, x10, x9, lt
00000000000b9f8c	csel	x2, x11, x8, lt
00000000000b9f90	mov	x0, x19
00000000000b9f94	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000b9f98	ldrsb	w8, [sp, #0x1f]
00000000000b9f9c	tbz	w8, #0x1f, 0xb9fa8
00000000000b9fa0	ldr	x0, [sp, #0x8]
00000000000b9fa4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b9fa8	mov	x0, x20
00000000000b9fac	ldr	d0, [x0, #0x10]!
00000000000b9fb0	fcmp	d0, #0.0
00000000000b9fb4	b.eq	0xba024
00000000000b9fb8	adrp	x1, 2143 ; 0x918000
00000000000b9fbc	add	x1, x1, #0xaaa ; literal pool for: "N%d"
00000000000b9fc0	add	x8, sp, #0x8
00000000000b9fc4	bl	__ZN2cs8NumToStrERKdPKc
00000000000b9fc8	ldrb	w8, [x19, #0x17]
00000000000b9fcc	sxtb	w9, w8
00000000000b9fd0	ldr	x10, [x19, #0x8]
00000000000b9fd4	cmp	w9, #0x0
00000000000b9fd8	csel	x8, x10, x8, lt
00000000000b9fdc	cbz	x8, 0xb9ff0
00000000000b9fe0	adrp	x1, 2142 ; 0x917000
00000000000b9fe4	add	x1, x1, #0x859 ; literal pool for: ","
00000000000b9fe8	mov	x0, x19
00000000000b9fec	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000b9ff0	ldrb	w8, [sp, #0x1f]
00000000000b9ff4	sxtb	w9, w8
00000000000b9ff8	ldp	x10, x11, [sp, #0x8]
00000000000b9ffc	cmp	w9, #0x0
00000000000ba000	add	x9, sp, #0x8
00000000000ba004	csel	x1, x10, x9, lt
00000000000ba008	csel	x2, x11, x8, lt
00000000000ba00c	mov	x0, x19
00000000000ba010	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000ba014	ldrsb	w8, [sp, #0x1f]
00000000000ba018	tbz	w8, #0x1f, 0xba024
00000000000ba01c	ldr	x0, [sp, #0x8]
00000000000ba020	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ba024	ldr	d0, [x20, #0x18]!
00000000000ba028	fcmp	d0, #0.0
00000000000ba02c	b.eq	0xba0a0
00000000000ba030	adrp	x1, 2142 ; 0x918000
00000000000ba034	add	x1, x1, #0xaae ; literal pool for: "O%d"
00000000000ba038	add	x8, sp, #0x8
00000000000ba03c	mov	x0, x20
00000000000ba040	bl	__ZN2cs8NumToStrERKdPKc
00000000000ba044	ldrb	w8, [x19, #0x17]
00000000000ba048	sxtb	w9, w8
00000000000ba04c	ldr	x10, [x19, #0x8]
00000000000ba050	cmp	w9, #0x0
00000000000ba054	csel	x8, x10, x8, lt
00000000000ba058	cbz	x8, 0xba06c
00000000000ba05c	adrp	x1, 2141 ; 0x917000
00000000000ba060	add	x1, x1, #0x859 ; literal pool for: ","
00000000000ba064	mov	x0, x19
00000000000ba068	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000ba06c	ldrb	w8, [sp, #0x1f]
00000000000ba070	sxtb	w9, w8
00000000000ba074	ldp	x10, x11, [sp, #0x8]
00000000000ba078	cmp	w9, #0x0
00000000000ba07c	add	x9, sp, #0x8
00000000000ba080	csel	x1, x10, x9, lt
00000000000ba084	csel	x2, x11, x8, lt
00000000000ba088	mov	x0, x19
00000000000ba08c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000ba090	ldrsb	w8, [sp, #0x1f]
00000000000ba094	tbz	w8, #0x1f, 0xba0a0
00000000000ba098	ldr	x0, [sp, #0x8]
00000000000ba09c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ba0a0	ldp	x29, x30, [sp, #0x30]
00000000000ba0a4	ldp	x20, x19, [sp, #0x20]
00000000000ba0a8	add	sp, sp, #0x40
00000000000ba0ac	ret
00000000000ba0b0	b	0xba0bc
00000000000ba0b4	b	0xba0bc
00000000000ba0b8	b	0xba0bc
00000000000ba0bc	mov	x20, x0
00000000000ba0c0	b	0xba0e4
00000000000ba0c4	b	0xba0d0
00000000000ba0c8	b	0xba0d0
00000000000ba0cc	b	0xba0d0
00000000000ba0d0	mov	x20, x0
00000000000ba0d4	ldrsb	w8, [sp, #0x1f]
00000000000ba0d8	tbz	w8, #0x1f, 0xba0e4
00000000000ba0dc	ldr	x0, [sp, #0x8]
00000000000ba0e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ba0e4	ldrsb	w8, [x19, #0x17]
00000000000ba0e8	tbz	w8, #0x1f, 0xba0f4
00000000000ba0ec	ldr	x0, [x19]
00000000000ba0f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ba0f4	mov	x0, x20
00000000000ba0f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccProteinAnalyzer::ChainDescription::ChainDescription(ccProteinAnalyzer::ChainDescription const&)`

- **符号原名**：`__ZN17ccProteinAnalyzer16ChainDescriptionC2ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000000ba96c	stp	x26, x25, [sp, #-0x50]!
00000000000ba970	stp	x24, x23, [sp, #0x10]
00000000000ba974	stp	x22, x21, [sp, #0x20]
00000000000ba978	stp	x20, x19, [sp, #0x30]
00000000000ba97c	stp	x29, x30, [sp, #0x40]
00000000000ba980	add	x29, sp, #0x40
00000000000ba984	mov	x22, x1
00000000000ba988	mov	x19, x0
00000000000ba98c	stp	xzr, xzr, [x0, #0x8]
00000000000ba990	str	xzr, [x0]
00000000000ba994	ldr	x1, [x1]
00000000000ba998	ldr	x2, [x22, #0x8]
00000000000ba99c	sub	x8, x2, x1
00000000000ba9a0	asr	x3, x8, #2
00000000000ba9a4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000ba9a8	add	x20, x19, #0x18
00000000000ba9ac	add	x1, x22, #0x18
00000000000ba9b0	mov	x0, x20
00000000000ba9b4	bl	__ZN5ccSetC1ERKS_
00000000000ba9b8	add	x21, x19, #0x70
00000000000ba9bc	add	x1, x22, #0x70
00000000000ba9c0	mov	x0, x21
00000000000ba9c4	bl	__ZN5ccSetC1ERKS_
00000000000ba9c8	add	x23, x19, #0xc8
00000000000ba9cc	add	x1, x22, #0xc8
00000000000ba9d0	mov	x0, x23
00000000000ba9d4	bl	__ZN5ccSetC1ERKS_
00000000000ba9d8	add	x24, x19, #0x120
00000000000ba9dc	add	x1, x22, #0x120
00000000000ba9e0	mov	x0, x24
00000000000ba9e4	bl	__ZN5ccSetC1ERKS_
00000000000ba9e8	ldr	x8, [x22, #0x178]
00000000000ba9ec	str	x8, [x19, #0x178]
00000000000ba9f0	add	x25, x19, #0x180
00000000000ba9f4	add	x1, x22, #0x180
00000000000ba9f8	mov	x0, x25
00000000000ba9fc	bl	__ZN5ccSetC1ERKS_
00000000000baa00	add	x0, x19, #0x1d8
00000000000baa04	add	x1, x22, #0x1d8
00000000000baa08	bl	__ZN5ccSetC1ERKS_
00000000000baa0c	ldp	q0, q1, [x22, #0x230]
00000000000baa10	ldr	x8, [x22, #0x250]
00000000000baa14	str	x8, [x19, #0x250]
00000000000baa18	stp	q0, q1, [x19, #0x230]
00000000000baa1c	mov	x0, x19
00000000000baa20	ldp	x29, x30, [sp, #0x40]
00000000000baa24	ldp	x20, x19, [sp, #0x30]
00000000000baa28	ldp	x22, x21, [sp, #0x20]
00000000000baa2c	ldp	x24, x23, [sp, #0x10]
00000000000baa30	ldp	x26, x25, [sp], #0x50
00000000000baa34	ret
00000000000baa38	mov	x22, x0
00000000000baa3c	mov	x0, x25
00000000000baa40	bl	__ZN5ccSetD1Ev
00000000000baa44	b	0xbaa4c
00000000000baa48	mov	x22, x0
00000000000baa4c	mov	x0, x24
00000000000baa50	bl	__ZN5ccSetD1Ev
00000000000baa54	b	0xbaa5c
00000000000baa58	mov	x22, x0
00000000000baa5c	mov	x0, x23
00000000000baa60	bl	__ZN5ccSetD1Ev
00000000000baa64	b	0xbaa6c
00000000000baa68	mov	x22, x0
00000000000baa6c	mov	x0, x21
00000000000baa70	bl	__ZN5ccSetD1Ev
00000000000baa74	b	0xbaa7c
00000000000baa78	mov	x22, x0
00000000000baa7c	mov	x0, x20
00000000000baa80	bl	__ZN5ccSetD1Ev
00000000000baa84	ldr	x0, [x19]
00000000000baa88	cbz	x0, 0xbaa94
00000000000baa8c	str	x0, [x19, #0x8]
00000000000baa90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000baa94	mov	x0, x22
00000000000baa98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000000baa9c	mov	x22, x0
00000000000baaa0	b	0xbaa84
```

### `ccProteinAnalyzer::ChainDescription::ChainDescription()`

- **符号原名**：`__ZN17ccProteinAnalyzer16ChainDescriptionC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000000bb3ec	stp	x24, x23, [sp, #-0x40]!
00000000000bb3f0	stp	x22, x21, [sp, #0x10]
00000000000bb3f4	stp	x20, x19, [sp, #0x20]
00000000000bb3f8	stp	x29, x30, [sp, #0x30]
00000000000bb3fc	add	x29, sp, #0x30
00000000000bb400	mov	x19, x0
00000000000bb404	stp	xzr, xzr, [x0]
00000000000bb408	str	xzr, [x0, #0x10]
00000000000bb40c	add	x20, x0, #0x18
00000000000bb410	mov	x0, x20
00000000000bb414	mov	w1, #-0x1
00000000000bb418	bl	__ZN5ccSetC1Ei
00000000000bb41c	add	x21, x19, #0x70
00000000000bb420	mov	x0, x21
00000000000bb424	mov	w1, #-0x1
00000000000bb428	bl	__ZN5ccSetC1Ei
00000000000bb42c	add	x22, x19, #0xc8
00000000000bb430	mov	x0, x22
00000000000bb434	mov	w1, #-0x1
00000000000bb438	bl	__ZN5ccSetC1Ei
00000000000bb43c	add	x24, x19, #0x120
00000000000bb440	mov	x0, x24
00000000000bb444	mov	w1, #-0x1
00000000000bb448	bl	__ZN5ccSetC1Ei
00000000000bb44c	movi.2d	v0, #0xffffffffffffffff
00000000000bb450	str	d0, [x19, #0x178]
00000000000bb454	add	x23, x19, #0x180
00000000000bb458	mov	x0, x23
00000000000bb45c	mov	w1, #-0x1
00000000000bb460	bl	__ZN5ccSetC1Ei
00000000000bb464	add	x0, x19, #0x1d8
00000000000bb468	mov	w1, #-0x1
00000000000bb46c	bl	__ZN5ccSetC1Ei
00000000000bb470	strb	wzr, [x19, #0x230]
00000000000bb474	add	x8, x19, #0x238
00000000000bb478	movi.2d	v0, #0000000000000000
00000000000bb47c	stp	q0, q0, [x8]
00000000000bb480	mov	x0, x19
00000000000bb484	ldp	x29, x30, [sp, #0x30]
00000000000bb488	ldp	x20, x19, [sp, #0x20]
00000000000bb48c	ldp	x22, x21, [sp, #0x10]
00000000000bb490	ldp	x24, x23, [sp], #0x40
00000000000bb494	ret
00000000000bb498	mov	x8, x23
00000000000bb49c	mov	x23, x0
00000000000bb4a0	mov	x0, x8
00000000000bb4a4	bl	__ZN5ccSetD1Ev
00000000000bb4a8	b	0xbb4b0
00000000000bb4ac	mov	x23, x0
00000000000bb4b0	mov	x0, x24
00000000000bb4b4	bl	__ZN5ccSetD1Ev
00000000000bb4b8	b	0xbb4c0
00000000000bb4bc	mov	x23, x0
00000000000bb4c0	mov	x0, x22
00000000000bb4c4	bl	__ZN5ccSetD1Ev
00000000000bb4c8	b	0xbb4d0
00000000000bb4cc	mov	x23, x0
00000000000bb4d0	mov	x0, x21
00000000000bb4d4	bl	__ZN5ccSetD1Ev
00000000000bb4d8	b	0xbb4e0
00000000000bb4dc	mov	x23, x0
00000000000bb4e0	mov	x0, x20
00000000000bb4e4	bl	__ZN5ccSetD1Ev
00000000000bb4e8	ldr	x0, [x19]
00000000000bb4ec	cbz	x0, 0xbb4f8
00000000000bb4f0	str	x0, [x19, #0x8]
00000000000bb4f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bb4f8	mov	x0, x23
00000000000bb4fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000000bb500	mov	x23, x0
00000000000bb504	b	0xbb4e8
```

### `ccProteinAnalyzer::FindAminoAcidsInMolecule(ccMolecule const&)`

- **符号原名**：`__ZN17ccProteinAnalyzer24FindAminoAcidsInMoleculeERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000000b625c	stp	x22, x21, [sp, #-0x30]!
00000000000b6260	stp	x20, x19, [sp, #0x10]
00000000000b6264	stp	x29, x30, [sp, #0x20]
00000000000b6268	add	x29, sp, #0x20
00000000000b626c	mov	x20, x0
00000000000b6270	mov	x19, x8
00000000000b6274	ldr	x8, [x0]
00000000000b6278	ldr	x8, [x8, #0x130]
00000000000b627c	blr	x8
00000000000b6280	mov	x1, x0
00000000000b6284	mov	x0, x19
00000000000b6288	bl	__ZN5ccSetC1Ei
00000000000b628c	ldr	x8, [x20]
00000000000b6290	ldr	x8, [x8, #0x130]
00000000000b6294	mov	x0, x20
00000000000b6298	blr	x8
00000000000b629c	cmp	w0, #0x1
00000000000b62a0	b.lt	0xb62ec
00000000000b62a4	add	w22, w0, #0x1
00000000000b62a8	sub	w21, w22, #0x2
00000000000b62ac	ldr	x8, [x20]
00000000000b62b0	ldr	x8, [x8, #0x198]
00000000000b62b4	mov	x0, x20
00000000000b62b8	mov	x1, x21
00000000000b62bc	blr	x8
00000000000b62c0	ldr	w8, [x0, #0x14]
00000000000b62c4	sub	w8, w8, #0x80
00000000000b62c8	cmp	w8, #0x5a
00000000000b62cc	b.hi	0xb62e0
00000000000b62d0	mov	x0, x19
00000000000b62d4	mov	x1, x21
00000000000b62d8	mov	w2, #0x1
00000000000b62dc	bl	__ZN5ccSet6SetMemEib
00000000000b62e0	sub	w22, w22, #0x1
00000000000b62e4	cmp	w22, #0x1
00000000000b62e8	b.hi	0xb62a8
00000000000b62ec	ldp	x29, x30, [sp, #0x20]
00000000000b62f0	ldp	x20, x19, [sp, #0x10]
00000000000b62f4	ldp	x22, x21, [sp], #0x30
00000000000b62f8	ret
00000000000b62fc	b	0xb6300
00000000000b6300	mov	x20, x0
00000000000b6304	mov	x0, x19
00000000000b6308	bl	__ZN5ccSetD1Ev
00000000000b630c	mov	x0, x20
00000000000b6310	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccProteinAnalyzer::~ccProteinAnalyzer()`

- **符号原名**：`__ZN17ccProteinAnalyzerD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000000b6418	sub	sp, sp, #0x30
00000000000b641c	stp	x20, x19, [sp, #0x10]
00000000000b6420	stp	x29, x30, [sp, #0x20]
00000000000b6424	add	x29, sp, #0x20
00000000000b6428	mov	x19, x0
00000000000b642c	adrp	x8, 2312 ; 0x9be000
00000000000b6430	add	x8, x8, #0xad8
00000000000b6434	str	x8, [x0]
00000000000b6438	ldr	x20, [x0, #0x18]
00000000000b643c	cbz	x20, 0xb64a8
00000000000b6440	add	x8, x20, #0x1e0
00000000000b6444	str	x8, [sp, #0x8]
00000000000b6448	add	x0, sp, #0x8
00000000000b644c	bl	__ZNSt3__16vectorINS_4pairIN17ccProteinAnalyzer12FormulaErrorE5ccSetEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000b6450	ldr	x0, [x20, #0x1c0]
00000000000b6454	cbz	x0, 0xb6460
00000000000b6458	str	x0, [x20, #0x1c8]
00000000000b645c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b6460	add	x0, x20, #0x168
00000000000b6464	bl	__ZN5ccSetD1Ev
00000000000b6468	add	x0, x20, #0x110
00000000000b646c	bl	__ZN5ccSetD1Ev
00000000000b6470	add	x0, x20, #0xb8
00000000000b6474	bl	__ZN5ccSetD1Ev
00000000000b6478	ldr	x0, [x20, #0xa0]
00000000000b647c	cbz	x0, 0xb6488
00000000000b6480	str	x0, [x20, #0xa8]
00000000000b6484	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b6488	add	x8, x20, #0x68
00000000000b648c	str	x8, [sp, #0x8]
00000000000b6490	add	x0, sp, #0x8
00000000000b6494	bl	__ZNSt3__16vectorI21ChainDescription_ImplNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000b6498	add	x0, x20, #0x10
00000000000b649c	bl	__ZN5ccSetD1Ev
00000000000b64a0	mov	x0, x20
00000000000b64a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b64a8	mov	x0, x19
00000000000b64ac	bl	__ZN8ccObjectD2Ev
00000000000b64b0	ldp	x29, x30, [sp, #0x20]
00000000000b64b4	ldp	x20, x19, [sp, #0x10]
00000000000b64b8	add	sp, sp, #0x30
00000000000b64bc	ret
```

### `ccProteinAnalyzer::ccProteinAnalyzer(ccMolecule const&, ccSet const*)`

- **符号原名**：`__ZN17ccProteinAnalyzerC2ERK10ccMoleculePK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000000b6314	stp	x22, x21, [sp, #-0x30]!
00000000000b6318	stp	x20, x19, [sp, #0x10]
00000000000b631c	stp	x29, x30, [sp, #0x20]
00000000000b6320	add	x29, sp, #0x20
00000000000b6324	mov	x20, x2
00000000000b6328	mov	x21, x1
00000000000b632c	mov	x19, x0
00000000000b6330	bl	__ZN8ccObjectC2Ev
00000000000b6334	adrp	x8, 2312 ; 0x9be000
00000000000b6338	add	x8, x8, #0xad8
00000000000b633c	str	x8, [x0]
00000000000b6340	mov	w0, #0x1f8
00000000000b6344	bl	0x889298 ; symbol stub for: __Znwm
00000000000b6348	mov	x22, x0
00000000000b634c	mov	x1, x21
00000000000b6350	mov	x2, x20
00000000000b6354	bl	__ZN22ccProteinAnalyzer_ImplC2ERK10ccMoleculePK5ccSet
00000000000b6358	str	x22, [x19, #0x18]
00000000000b635c	mov	x0, x19
00000000000b6360	ldp	x29, x30, [sp, #0x20]
00000000000b6364	ldp	x20, x19, [sp, #0x10]
00000000000b6368	ldp	x22, x21, [sp], #0x30
00000000000b636c	ret
00000000000b6370	mov	x20, x0
00000000000b6374	mov	x0, x22
00000000000b6378	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b637c	b	0xb6384
00000000000b6380	mov	x20, x0
00000000000b6384	mov	x0, x19
00000000000b6388	bl	__ZN8ccObjectD2Ev
00000000000b638c	mov	x0, x20
00000000000b6390	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccProteinAnalyzer::ccProteinAnalyzer(ccProteinAnalyzer const&)`

- **符号原名**：`__ZN17ccProteinAnalyzerC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000000b639c	stp	x22, x21, [sp, #-0x30]!
00000000000b63a0	stp	x20, x19, [sp, #0x10]
00000000000b63a4	stp	x29, x30, [sp, #0x20]
00000000000b63a8	add	x29, sp, #0x20
00000000000b63ac	mov	x21, x1
00000000000b63b0	mov	x19, x0
00000000000b63b4	bl	__ZN8ccObjectC2Ev
00000000000b63b8	adrp	x8, 2312 ; 0x9be000
00000000000b63bc	add	x8, x8, #0xad8
00000000000b63c0	str	x8, [x0]
00000000000b63c4	mov	w0, #0x1f8
00000000000b63c8	bl	0x889298 ; symbol stub for: __Znwm
00000000000b63cc	mov	x20, x0
00000000000b63d0	ldr	x1, [x21, #0x18]
00000000000b63d4	bl	__ZN22ccProteinAnalyzer_ImplC2ERKS_
00000000000b63d8	str	x20, [x19, #0x18]
00000000000b63dc	mov	x0, x19
00000000000b63e0	ldp	x29, x30, [sp, #0x20]
00000000000b63e4	ldp	x20, x19, [sp, #0x10]
00000000000b63e8	ldp	x22, x21, [sp], #0x30
00000000000b63ec	ret
00000000000b63f0	mov	x21, x0
00000000000b63f4	mov	x0, x20
00000000000b63f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b63fc	b	0xb6404
00000000000b6400	mov	x21, x0
00000000000b6404	mov	x0, x19
00000000000b6408	bl	__ZN8ccObjectD2Ev
00000000000b640c	mov	x0, x21
00000000000b6410	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccProteinAnalyzer::operator=(ccProteinAnalyzer const&)`

- **符号原名**：`__ZN17ccProteinAnalyzeraSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000000b64d8	stp	x20, x19, [sp, #-0x20]!
00000000000b64dc	stp	x29, x30, [sp, #0x10]
00000000000b64e0	add	x29, sp, #0x10
00000000000b64e4	mov	x19, x0
00000000000b64e8	ldr	x0, [x0, #0x18]
00000000000b64ec	ldr	x1, [x1, #0x18]
00000000000b64f0	bl	__ZN22ccProteinAnalyzer_ImplaSERKS_
00000000000b64f4	mov	x0, x19
00000000000b64f8	ldp	x29, x30, [sp, #0x10]
00000000000b64fc	ldp	x20, x19, [sp], #0x20
00000000000b6500	ret
```

### `ccProteinAnalyzer::NumChains() const`

- **符号原名**：`__ZNK17ccProteinAnalyzer9NumChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000000b6608	ldr	x8, [x0, #0x18]
00000000000b660c	ldp	x8, x9, [x8, #0x68]
00000000000b6610	sub	x8, x9, x8
00000000000b6614	lsr	x8, x8, #5
00000000000b6618	mov	w9, #0xca1b
00000000000b661c	movk	w9, #0x286b, lsl #16
00000000000b6620	mul	w0, w8, w9
00000000000b6624	ret
```

### `ccProteinAnalyzer::~ccProteinAnalyzer()`

- **符号原名**：`__ZN17ccProteinAnalyzerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000b64c4	stp	x29, x30, [sp, #-0x10]!
00000000000b64c8	mov	x29, sp
00000000000b64cc	bl	__ZN17ccProteinAnalyzerD2Ev
00000000000b64d0	ldp	x29, x30, [sp], #0x10
00000000000b64d4	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccProteinAnalyzer::GetChain(int) const`

- **符号原名**：`__ZNK17ccProteinAnalyzer8GetChainEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000b6628	ldr	x8, [x0, #0x18]
00000000000b662c	ldr	x8, [x8, #0x68]
00000000000b6630	mov	w9, #0x260
00000000000b6634	smaddl	x0, w1, w9, x8
00000000000b6638	ret
```


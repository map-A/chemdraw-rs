# 类反汇编规范：`CDChemicalFormula`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDChemicalFormula::CDChemicalFormula()` | 40 | Complex |
| `CDChemicalFormula::CDChemicalFormula()` | 1 | Trivial/Inline |
| `CDChemicalFormula::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDChemicalFormula::UpdateSelf()` | 153 | Complex |
| `CDChemicalFormula::~CDChemicalFormula()` | 1 | Trivial/Inline |
| `CDChemicalFormula::~CDChemicalFormula()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDChemicalFormula::UpdateSelf()`

- **符号原名**：`__ZN17CDChemicalFormula10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：153 行

```asm
00000000004ae178	sub	sp, sp, #0x130
00000000004ae17c	stp	x24, x23, [sp, #0xf0]
00000000004ae180	stp	x22, x21, [sp, #0x100]
00000000004ae184	stp	x20, x19, [sp, #0x110]
00000000004ae188	stp	x29, x30, [sp, #0x120]
00000000004ae18c	add	x29, sp, #0x120
00000000004ae190	mov	x19, x0
00000000004ae194	sub	x0, x29, #0x60
00000000004ae198	bl	__ZN17StyledCaptionTextC1Ev
00000000004ae19c	ldr	x0, [x19, #0x70]
00000000004ae1a0	bl	__ZNK16MoleculeAnalyzer10FoundQueryEv
00000000004ae1a4	tbnz	w0, #0x0, 0x4ae330
00000000004ae1a8	stp	xzr, xzr, [x29, #-0x78]
00000000004ae1ac	stur	xzr, [x29, #-0x68]
00000000004ae1b0	ldr	x0, [x19, #0x70]
00000000004ae1b4	ldr	x8, [x0]
00000000004ae1b8	ldr	x8, [x8, #0x38]
00000000004ae1bc	sub	x1, x29, #0x78
00000000004ae1c0	blr	x8
00000000004ae1c4	ldrsb	w8, [x0, #0x17]
00000000004ae1c8	tbnz	w8, #0x1f, 0x4ae1e0
00000000004ae1cc	ldr	q0, [x0]
00000000004ae1d0	ldr	x8, [x0, #0x10]
00000000004ae1d4	str	x8, [sp, #0xa0]
00000000004ae1d8	str	q0, [sp, #0x90]
00000000004ae1dc	b	0x4ae1ec
00000000004ae1e0	ldp	x1, x2, [x0]
00000000004ae1e4	add	x0, sp, #0x90
00000000004ae1e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004ae1ec	add	x8, sp, #0x68
00000000004ae1f0	mov	x0, x19
00000000004ae1f4	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000004ae1f8	add	x0, sp, #0x40
00000000004ae1fc	add	x1, sp, #0x90
00000000004ae200	bl	0x573874 ; symbol stub for: __ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004ae204	stp	xzr, xzr, [sp, #0x28]
00000000004ae208	str	xzr, [sp, #0x38]
00000000004ae20c	ldp	x22, x8, [x29, #-0x78]
00000000004ae210	cmp	x22, x8
00000000004ae214	b.eq	0x4ae2f0
00000000004ae218	mov	x8, sp
00000000004ae21c	add	x20, x8, #0x14
00000000004ae220	add	x8, sp, #0x68
00000000004ae224	add	x21, x8, #0x14
00000000004ae228	ldur	q0, [sp, #0x68]
00000000004ae22c	str	q0, [sp]
00000000004ae230	ldrb	w8, [sp, #0x78]
00000000004ae234	strb	w8, [sp, #0x10]
00000000004ae238	mov	x0, x20
00000000004ae23c	mov	x1, x21
00000000004ae240	bl	__ZN7CDColorC1ERKS_
00000000004ae244	ldrb	w8, [x22]
00000000004ae248	and	w8, w8, #0x60
00000000004ae24c	cmp	w8, #0x20
00000000004ae250	b.eq	0x4ae26c
00000000004ae254	cmp	w8, #0x40
00000000004ae258	b.ne	0x4ae280
00000000004ae25c	ldrb	w8, [sp, #0x10]
00000000004ae260	and	w8, w8, #0xffffff9f
00000000004ae264	orr	w8, w8, #0x40
00000000004ae268	b	0x4ae288
00000000004ae26c	ldrb	w8, [sp, #0x10]
00000000004ae270	tbnz	w8, #0x5, 0x4ae284
00000000004ae274	and	w8, w8, #0xffffffbf
00000000004ae278	orr	w8, w8, #0x20
00000000004ae27c	b	0x4ae288
00000000004ae280	ldrb	w8, [sp, #0x10]
00000000004ae284	orr	w8, w8, #0x60
00000000004ae288	strb	w8, [sp, #0x10]
00000000004ae28c	add	x0, sp, #0x40
00000000004ae290	bl	0x574b58 ; symbol stub for: __ZNK12UTF8Iterator12GetByteIndexEv
00000000004ae294	strh	w0, [sp]
00000000004ae298	ldp	x23, x8, [sp, #0x30]
00000000004ae29c	cmp	x23, x8
00000000004ae2a0	b.eq	0x4ae2cc
00000000004ae2a4	ldr	q0, [sp]
00000000004ae2a8	ldrb	w8, [sp, #0x10]
00000000004ae2ac	strb	w8, [x23, #0x10]
00000000004ae2b0	str	q0, [x23]
00000000004ae2b4	add	x0, x23, #0x14
00000000004ae2b8	mov	x1, x20
00000000004ae2bc	bl	__ZN7CDColorC1ERKS_
00000000004ae2c0	add	x8, x23, #0x28
00000000004ae2c4	str	x8, [sp, #0x30]
00000000004ae2c8	b	0x4ae2d8
00000000004ae2cc	add	x0, sp, #0x28
00000000004ae2d0	mov	x1, sp
00000000004ae2d4	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000004ae2d8	add	x0, sp, #0x40
00000000004ae2dc	bl	0x573850 ; symbol stub for: __ZN12UTF8Iterator4NextEv
00000000004ae2e0	add	x22, x22, #0x1
00000000004ae2e4	ldur	x8, [x29, #-0x70]
00000000004ae2e8	cmp	x22, x8
00000000004ae2ec	b.ne	0x4ae228
00000000004ae2f0	sub	x0, x29, #0x60
00000000004ae2f4	add	x1, sp, #0x90
00000000004ae2f8	add	x2, sp, #0x28
00000000004ae2fc	bl	__ZN17StyledCaptionText14SetCaptionTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI19CaptionStyleElementNS4_ISA_EEEE
00000000004ae300	ldr	x0, [sp, #0x28]
00000000004ae304	cbz	x0, 0x4ae310
00000000004ae308	str	x0, [sp, #0x30]
00000000004ae30c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae310	ldrsb	w8, [sp, #0xa7]
00000000004ae314	tbz	w8, #0x1f, 0x4ae320
00000000004ae318	ldr	x0, [sp, #0x90]
00000000004ae31c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae320	ldur	x0, [x29, #-0x78]
00000000004ae324	cbz	x0, 0x4ae330
00000000004ae328	stur	x0, [x29, #-0x70]
00000000004ae32c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae330	sub	x1, x29, #0x60
00000000004ae334	mov	x0, x19
00000000004ae338	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000004ae33c	ldur	x0, [x29, #-0x48]
00000000004ae340	cbz	x0, 0x4ae34c
00000000004ae344	stur	x0, [x29, #-0x40]
00000000004ae348	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae34c	ldursb	w8, [x29, #-0x49]
00000000004ae350	tbz	w8, #0x1f, 0x4ae35c
00000000004ae354	ldur	x0, [x29, #-0x60]
00000000004ae358	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae35c	ldp	x29, x30, [sp, #0x120]
00000000004ae360	ldp	x20, x19, [sp, #0x110]
00000000004ae364	ldp	x22, x21, [sp, #0x100]
00000000004ae368	ldp	x24, x23, [sp, #0xf0]
00000000004ae36c	add	sp, sp, #0x130
00000000004ae370	ret
00000000004ae374	b	0x4ae398
00000000004ae378	b	0x4ae37c
00000000004ae37c	mov	x19, x0
00000000004ae380	b	0x4ae3ac
00000000004ae384	mov	x19, x0
00000000004ae388	b	0x4ae3bc
00000000004ae38c	mov	x19, x0
00000000004ae390	b	0x4ae3cc
00000000004ae394	b	0x4ae398
00000000004ae398	mov	x19, x0
00000000004ae39c	ldr	x0, [sp, #0x28]
00000000004ae3a0	cbz	x0, 0x4ae3ac
00000000004ae3a4	str	x0, [sp, #0x30]
00000000004ae3a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae3ac	ldrsb	w8, [sp, #0xa7]
00000000004ae3b0	tbz	w8, #0x1f, 0x4ae3bc
00000000004ae3b4	ldr	x0, [sp, #0x90]
00000000004ae3b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae3bc	ldur	x0, [x29, #-0x78]
00000000004ae3c0	cbz	x0, 0x4ae3cc
00000000004ae3c4	stur	x0, [x29, #-0x70]
00000000004ae3c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae3cc	sub	x0, x29, #0x60
00000000004ae3d0	bl	__ZN17StyledCaptionTextD1Ev
00000000004ae3d4	mov	x0, x19
00000000004ae3d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalFormula::CDChemicalFormula()`

- **符号原名**：`__ZN17CDChemicalFormulaC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000004ae0cc	sub	sp, sp, #0x40
00000000004ae0d0	stp	x20, x19, [sp, #0x20]
00000000004ae0d4	stp	x29, x30, [sp, #0x30]
00000000004ae0d8	add	x29, sp, #0x30
00000000004ae0dc	mov	x19, x0
00000000004ae0e0	bl	__ZN21ChemicalPropertyValueC2Ev
00000000004ae0e4	adrp	x8, 510 ; 0x6ac000
00000000004ae0e8	add	x8, x8, #0x918
00000000004ae0ec	str	x8, [x0]
00000000004ae0f0	adrp	x1, 389 ; 0x633000
00000000004ae0f4	add	x1, x1, #0xaa8 ; literal pool for: "Chemical formula: "
00000000004ae0f8	add	x0, sp, #0x8
00000000004ae0fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004ae100	add	x1, sp, #0x8
00000000004ae104	mov	x0, x19
00000000004ae108	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004ae10c	ldrsb	w8, [sp, #0x1f]
00000000004ae110	tbz	w8, #0x1f, 0x4ae11c
00000000004ae114	ldr	x0, [sp, #0x8]
00000000004ae118	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae11c	mov	x0, x19
00000000004ae120	mov	w1, #0xbb5
00000000004ae124	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000004ae128	mov	x0, x19
00000000004ae12c	ldp	x29, x30, [sp, #0x30]
00000000004ae130	ldp	x20, x19, [sp, #0x20]
00000000004ae134	add	sp, sp, #0x40
00000000004ae138	ret
00000000004ae13c	b	0x4ae158
00000000004ae140	mov	x20, x0
00000000004ae144	ldrsb	w8, [sp, #0x1f]
00000000004ae148	tbz	w8, #0x1f, 0x4ae15c
00000000004ae14c	ldr	x0, [sp, #0x8]
00000000004ae150	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae154	b	0x4ae15c
00000000004ae158	mov	x20, x0
00000000004ae15c	mov	x0, x19
00000000004ae160	bl	__ZN21ChemicalPropertyValueD2Ev
00000000004ae164	mov	x0, x20
00000000004ae168	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDChemicalFormula::~CDChemicalFormula()`

- **符号原名**：`__ZN17CDChemicalFormulaD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004ae3e0	stp	x29, x30, [sp, #-0x10]!
00000000004ae3e4	mov	x29, sp
00000000004ae3e8	bl	__ZN21ChemicalPropertyValueD2Ev
00000000004ae3ec	ldp	x29, x30, [sp], #0x10
00000000004ae3f0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


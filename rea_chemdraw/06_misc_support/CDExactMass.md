# 类反汇编规范：`CDExactMass`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDExactMass::CDExactMass()` | 40 | Complex |
| `CDExactMass::CDExactMass()` | 1 | Trivial/Inline |
| `CDExactMass::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDExactMass::UpdateSelf()` | 62 | Complex |
| `CDExactMass::~CDExactMass()` | 1 | Trivial/Inline |
| `CDExactMass::~CDExactMass()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDExactMass::UpdateSelf()`

- **符号原名**：`__ZN11CDExactMass10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
000000000048911c	sub	sp, sp, #0xa0
0000000000489120	stp	x20, x19, [sp, #0x80]
0000000000489124	stp	x29, x30, [sp, #0x90]
0000000000489128	add	x29, sp, #0x90
000000000048912c	mov	x19, x0
0000000000489130	stp	xzr, xzr, [x29, #-0x30]
0000000000489134	stur	xzr, [x29, #-0x20]
0000000000489138	ldr	x0, [x0, #0x70]
000000000048913c	bl	__ZNK16MoleculeAnalyzer10FoundQueryEv
0000000000489140	tbnz	w0, #0x0, 0x489180
0000000000489144	adrp	x0, 415 ; 0x628000
0000000000489148	add	x0, x0, #0xd44 ; literal pool for: "analyzeDecimals"
000000000048914c	bl	__Z14GetPrefIntegerPKc
0000000000489150	mov	x20, x0
0000000000489154	ldr	x0, [x19, #0x70]
0000000000489158	bl	0x57505c ; symbol stub for: __ZNK2cs19csFormulaProperties12GetExactMassEv
000000000048915c	ldr	d0, [x0]
0000000000489160	sxtb	w0, w20
0000000000489164	add	x8, sp, #0x30
0000000000489168	mov	w1, #0x1
000000000048916c	bl	__Z19FormatFloatingPointadb
0000000000489170	ldr	q0, [sp, #0x30]
0000000000489174	stur	q0, [x29, #-0x30]
0000000000489178	ldr	x8, [sp, #0x40]
000000000048917c	stur	x8, [x29, #-0x20]
0000000000489180	add	x8, sp, #0x8
0000000000489184	mov	x0, x19
0000000000489188	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
000000000048918c	add	x0, sp, #0x30
0000000000489190	sub	x1, x29, #0x30
0000000000489194	add	x2, sp, #0x8
0000000000489198	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
000000000048919c	add	x1, sp, #0x30
00000000004891a0	mov	x0, x19
00000000004891a4	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000004891a8	ldr	x0, [sp, #0x48]
00000000004891ac	cbz	x0, 0x4891b8
00000000004891b0	str	x0, [sp, #0x50]
00000000004891b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004891b8	ldrsb	w8, [sp, #0x47]
00000000004891bc	tbz	w8, #0x1f, 0x4891c8
00000000004891c0	ldr	x0, [sp, #0x30]
00000000004891c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004891c8	ldursb	w8, [x29, #-0x19]
00000000004891cc	tbz	w8, #0x1f, 0x4891d8
00000000004891d0	ldur	x0, [x29, #-0x30]
00000000004891d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004891d8	ldp	x29, x30, [sp, #0x90]
00000000004891dc	ldp	x20, x19, [sp, #0x80]
00000000004891e0	add	sp, sp, #0xa0
00000000004891e4	ret
00000000004891e8	mov	x19, x0
00000000004891ec	add	x0, sp, #0x30
00000000004891f0	bl	__ZN17StyledCaptionTextD1Ev
00000000004891f4	b	0x4891fc
00000000004891f8	mov	x19, x0
00000000004891fc	ldursb	w8, [x29, #-0x19]
0000000000489200	tbz	w8, #0x1f, 0x48920c
0000000000489204	ldur	x0, [x29, #-0x30]
0000000000489208	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048920c	mov	x0, x19
0000000000489210	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDExactMass::CDExactMass()`

- **符号原名**：`__ZN11CDExactMassC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000489070	sub	sp, sp, #0x40
0000000000489074	stp	x20, x19, [sp, #0x20]
0000000000489078	stp	x29, x30, [sp, #0x30]
000000000048907c	add	x29, sp, #0x30
0000000000489080	mov	x19, x0
0000000000489084	bl	__ZN21ChemicalPropertyValueC2Ev
0000000000489088	adrp	x8, 544 ; 0x6a9000
000000000048908c	add	x8, x8, #0x830
0000000000489090	str	x8, [x0]
0000000000489094	adrp	x1, 426 ; 0x633000
0000000000489098	add	x1, x1, #0xabb ; literal pool for: "Exact mass: "
000000000048909c	add	x0, sp, #0x8
00000000004890a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004890a4	add	x1, sp, #0x8
00000000004890a8	mov	x0, x19
00000000004890ac	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004890b0	ldrsb	w8, [sp, #0x1f]
00000000004890b4	tbz	w8, #0x1f, 0x4890c0
00000000004890b8	ldr	x0, [sp, #0x8]
00000000004890bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004890c0	mov	x0, x19
00000000004890c4	mov	w1, #0xbb6
00000000004890c8	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000004890cc	mov	x0, x19
00000000004890d0	ldp	x29, x30, [sp, #0x30]
00000000004890d4	ldp	x20, x19, [sp, #0x20]
00000000004890d8	add	sp, sp, #0x40
00000000004890dc	ret
00000000004890e0	b	0x4890fc
00000000004890e4	mov	x20, x0
00000000004890e8	ldrsb	w8, [sp, #0x1f]
00000000004890ec	tbz	w8, #0x1f, 0x489100
00000000004890f0	ldr	x0, [sp, #0x8]
00000000004890f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004890f8	b	0x489100
00000000004890fc	mov	x20, x0
0000000000489100	mov	x0, x19
0000000000489104	bl	__ZN21ChemicalPropertyValueD2Ev
0000000000489108	mov	x0, x20
000000000048910c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDExactMass::~CDExactMass()`

- **符号原名**：`__ZN11CDExactMassD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000489218	stp	x29, x30, [sp, #-0x10]!
000000000048921c	mov	x29, sp
0000000000489220	bl	__ZN21ChemicalPropertyValueD2Ev
0000000000489224	ldp	x29, x30, [sp], #0x10
0000000000489228	b	0x5759a4 ; symbol stub for: __ZdlPv
```


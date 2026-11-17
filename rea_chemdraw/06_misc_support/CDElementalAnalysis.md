# 类反汇编规范：`CDElementalAnalysis`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDElementalAnalysis::CDElementalAnalysis()` | 40 | Complex |
| `CDElementalAnalysis::CDElementalAnalysis()` | 1 | Trivial/Inline |
| `CDElementalAnalysis::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDElementalAnalysis::UpdateSelf()` | 53 | Complex |
| `CDElementalAnalysis::~CDElementalAnalysis()` | 1 | Trivial/Inline |
| `CDElementalAnalysis::~CDElementalAnalysis()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDElementalAnalysis::UpdateSelf()`

- **符号原名**：`__ZN19CDElementalAnalysis10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000003bfc78	sub	sp, sp, #0x90
00000000003bfc7c	stp	x20, x19, [sp, #0x70]
00000000003bfc80	stp	x29, x30, [sp, #0x80]
00000000003bfc84	add	x29, sp, #0x80
00000000003bfc88	mov	x19, x0
00000000003bfc8c	stp	xzr, xzr, [x29, #-0x28]
00000000003bfc90	stur	xzr, [x29, #-0x18]
00000000003bfc94	ldr	x0, [x0, #0x70]
00000000003bfc98	bl	__ZNK16MoleculeAnalyzer10FoundQueryEv
00000000003bfc9c	tbnz	w0, #0x0, 0x3bfcb4
00000000003bfca0	ldr	x0, [x19, #0x70]
00000000003bfca4	bl	0x575044 ; symbol stub for: __ZNK2cs19csFormulaProperties11GetAnalysisEv
00000000003bfca8	mov	x1, x0
00000000003bfcac	sub	x0, x29, #0x28
00000000003bfcb0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003bfcb4	mov	x8, sp
00000000003bfcb8	mov	x0, x19
00000000003bfcbc	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000003bfcc0	add	x0, sp, #0x28
00000000003bfcc4	sub	x1, x29, #0x28
00000000003bfcc8	mov	x2, sp
00000000003bfccc	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000003bfcd0	add	x1, sp, #0x28
00000000003bfcd4	mov	x0, x19
00000000003bfcd8	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000003bfcdc	ldr	x0, [sp, #0x40]
00000000003bfce0	cbz	x0, 0x3bfcec
00000000003bfce4	str	x0, [sp, #0x48]
00000000003bfce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bfcec	ldrsb	w8, [sp, #0x3f]
00000000003bfcf0	tbz	w8, #0x1f, 0x3bfcfc
00000000003bfcf4	ldr	x0, [sp, #0x28]
00000000003bfcf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bfcfc	ldursb	w8, [x29, #-0x11]
00000000003bfd00	tbz	w8, #0x1f, 0x3bfd0c
00000000003bfd04	ldur	x0, [x29, #-0x28]
00000000003bfd08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bfd0c	ldp	x29, x30, [sp, #0x80]
00000000003bfd10	ldp	x20, x19, [sp, #0x70]
00000000003bfd14	add	sp, sp, #0x90
00000000003bfd18	ret
00000000003bfd1c	mov	x19, x0
00000000003bfd20	add	x0, sp, #0x28
00000000003bfd24	bl	__ZN17StyledCaptionTextD1Ev
00000000003bfd28	b	0x3bfd34
00000000003bfd2c	b	0x3bfd30
00000000003bfd30	mov	x19, x0
00000000003bfd34	ldursb	w8, [x29, #-0x11]
00000000003bfd38	tbz	w8, #0x1f, 0x3bfd44
00000000003bfd3c	ldur	x0, [x29, #-0x28]
00000000003bfd40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bfd44	mov	x0, x19
00000000003bfd48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDElementalAnalysis::CDElementalAnalysis()`

- **符号原名**：`__ZN19CDElementalAnalysisC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003bfbcc	sub	sp, sp, #0x40
00000000003bfbd0	stp	x20, x19, [sp, #0x20]
00000000003bfbd4	stp	x29, x30, [sp, #0x30]
00000000003bfbd8	add	x29, sp, #0x30
00000000003bfbdc	mov	x19, x0
00000000003bfbe0	bl	__ZN21ChemicalPropertyValueC2Ev
00000000003bfbe4	adrp	x8, 741 ; 0x6a4000
00000000003bfbe8	add	x8, x8, #0x100
00000000003bfbec	str	x8, [x0]
00000000003bfbf0	adrp	x1, 627 ; 0x632000
00000000003bfbf4	add	x1, x1, #0x10f ; literal pool for: "Elemental analysis: "
00000000003bfbf8	add	x0, sp, #0x8
00000000003bfbfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bfc00	add	x1, sp, #0x8
00000000003bfc04	mov	x0, x19
00000000003bfc08	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003bfc0c	ldrsb	w8, [sp, #0x1f]
00000000003bfc10	tbz	w8, #0x1f, 0x3bfc1c
00000000003bfc14	ldr	x0, [sp, #0x8]
00000000003bfc18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bfc1c	mov	x0, x19
00000000003bfc20	mov	w1, #0xbb9
00000000003bfc24	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000003bfc28	mov	x0, x19
00000000003bfc2c	ldp	x29, x30, [sp, #0x30]
00000000003bfc30	ldp	x20, x19, [sp, #0x20]
00000000003bfc34	add	sp, sp, #0x40
00000000003bfc38	ret
00000000003bfc3c	b	0x3bfc58
00000000003bfc40	mov	x20, x0
00000000003bfc44	ldrsb	w8, [sp, #0x1f]
00000000003bfc48	tbz	w8, #0x1f, 0x3bfc5c
00000000003bfc4c	ldr	x0, [sp, #0x8]
00000000003bfc50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bfc54	b	0x3bfc5c
00000000003bfc58	mov	x20, x0
00000000003bfc5c	mov	x0, x19
00000000003bfc60	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003bfc64	mov	x0, x20
00000000003bfc68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDElementalAnalysis::~CDElementalAnalysis()`

- **符号原名**：`__ZN19CDElementalAnalysisD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003bfd50	stp	x29, x30, [sp, #-0x10]!
00000000003bfd54	mov	x29, sp
00000000003bfd58	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003bfd5c	ldp	x29, x30, [sp], #0x10
00000000003bfd60	b	0x5759a4 ; symbol stub for: __ZdlPv
```


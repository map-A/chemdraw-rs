# 类反汇编规范：`CDIUPACAtomNumber`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDIUPACAtomNumber::CDIUPACAtomNumber()` | 76 | Complex |
| `CDIUPACAtomNumber::CDIUPACAtomNumber()` | 1 | Trivial/Inline |
| `CDIUPACAtomNumber::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDIUPACAtomNumber::UpdateSelf()` | 24 | Medium |
| `CDIUPACAtomNumber::PossiblyAddIUPACAtomNumberProperty(CdSelection const&)` | 23 | Medium |
| `CDIUPACAtomNumber::~CDIUPACAtomNumber()` | 1 | Trivial/Inline |
| `CDIUPACAtomNumber::~CDIUPACAtomNumber()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDIUPACAtomNumber::CDIUPACAtomNumber()`

- **符号原名**：`__ZN17CDIUPACAtomNumberC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
0000000000057d88	sub	sp, sp, #0x90
0000000000057d8c	stp	x20, x19, [sp, #0x70]
0000000000057d90	stp	x29, x30, [sp, #0x80]
0000000000057d94	add	x29, sp, #0x80
0000000000057d98	mov	x19, x0
0000000000057d9c	bl	__ZN21ChemicalPropertyValueC2Ev
0000000000057da0	adrp	x8, 1575 ; 0x67e000
0000000000057da4	add	x8, x8, #0x3a8
0000000000057da8	str	x8, [x0]
0000000000057dac	adrp	x1, 1469 ; 0x614000
0000000000057db0	add	x1, x1, #0xcff ; literal pool for: ""
0000000000057db4	add	x0, sp, #0x40
0000000000057db8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000057dbc	add	x1, sp, #0x40
0000000000057dc0	mov	x0, x19
0000000000057dc4	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000057dc8	ldrsb	w8, [sp, #0x57]
0000000000057dcc	tbz	w8, #0x1f, 0x57dd8
0000000000057dd0	ldr	x0, [sp, #0x40]
0000000000057dd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000057dd8	mov	x0, x19
0000000000057ddc	mov	w1, #0xbcb
0000000000057de0	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
0000000000057de4	adrp	x1, 1469 ; 0x614000
0000000000057de8	add	x1, x1, #0xcff ; literal pool for: ""
0000000000057dec	add	x0, sp, #0x28
0000000000057df0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000057df4	mov	x8, sp
0000000000057df8	mov	x0, x19
0000000000057dfc	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
0000000000057e00	add	x0, sp, #0x40
0000000000057e04	add	x1, sp, #0x28
0000000000057e08	mov	x2, sp
0000000000057e0c	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
0000000000057e10	ldrsb	w8, [sp, #0x3f]
0000000000057e14	tbz	w8, #0x1f, 0x57e20
0000000000057e18	ldr	x0, [sp, #0x28]
0000000000057e1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000057e20	add	x1, sp, #0x40
0000000000057e24	mov	x0, x19
0000000000057e28	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
0000000000057e2c	ldr	x0, [sp, #0x58]
0000000000057e30	cbz	x0, 0x57e3c
0000000000057e34	str	x0, [sp, #0x60]
0000000000057e38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000057e3c	ldrsb	w8, [sp, #0x57]
0000000000057e40	tbz	w8, #0x1f, 0x57e4c
0000000000057e44	ldr	x0, [sp, #0x40]
0000000000057e48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000057e4c	mov	x0, x19
0000000000057e50	ldp	x29, x30, [sp, #0x80]
0000000000057e54	ldp	x20, x19, [sp, #0x70]
0000000000057e58	add	sp, sp, #0x90
0000000000057e5c	ret
0000000000057e60	mov	x20, x0
0000000000057e64	add	x0, sp, #0x40
0000000000057e68	bl	__ZN17StyledCaptionTextD1Ev
0000000000057e6c	b	0x57ea8
0000000000057e70	b	0x57e8c
0000000000057e74	b	0x57e8c
0000000000057e78	mov	x20, x0
0000000000057e7c	ldrsb	w8, [sp, #0x57]
0000000000057e80	tbz	w8, #0x1f, 0x57ea8
0000000000057e84	ldr	x0, [sp, #0x40]
0000000000057e88	b	0x57ea4
0000000000057e8c	mov	x20, x0
0000000000057e90	b	0x57ea8
0000000000057e94	mov	x20, x0
0000000000057e98	ldrsb	w8, [sp, #0x3f]
0000000000057e9c	tbz	w8, #0x1f, 0x57ea8
0000000000057ea0	ldr	x0, [sp, #0x28]
0000000000057ea4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000057ea8	mov	x0, x19
0000000000057eac	bl	__ZN21ChemicalPropertyValueD2Ev
0000000000057eb0	mov	x0, x20
0000000000057eb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDIUPACAtomNumber::UpdateSelf()`

- **符号原名**：`__ZN17CDIUPACAtomNumber10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000057f04	sub	sp, sp, #0x40
0000000000057f08	stp	x20, x19, [sp, #0x20]
0000000000057f0c	stp	x29, x30, [sp, #0x30]
0000000000057f10	add	x29, sp, #0x30
0000000000057f14	mov	x19, x0
0000000000057f18	adrp	x0, 1471 ; 0x616000
0000000000057f1c	add	x0, x0, #0x87 ; literal pool for: "retainIUPACAtomNumber"
0000000000057f20	bl	__Z11GetPrefBoolPKc
0000000000057f24	cbz	w0, 0x57f54
0000000000057f28	bl	__ZN22StructureToNameService16GetSharedServiceEv
0000000000057f2c	ldr	x0, [x0]
0000000000057f30	ldr	x1, [x19, #0x60]
0000000000057f34	ldr	x8, [x0]
0000000000057f38	ldr	x9, [x8, #0x18]
0000000000057f3c	add	x8, sp, #0x8
0000000000057f40	blr	x9
0000000000057f44	ldrsb	w8, [sp, #0x1f]
0000000000057f48	tbz	w8, #0x1f, 0x57f54
0000000000057f4c	ldr	x0, [sp, #0x8]
0000000000057f50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000057f54	ldp	x29, x30, [sp, #0x30]
0000000000057f58	ldp	x20, x19, [sp, #0x20]
0000000000057f5c	add	sp, sp, #0x40
0000000000057f60	ret
```

### `CDIUPACAtomNumber::PossiblyAddIUPACAtomNumberProperty(CdSelection const&)`

- **符号原名**：`__ZN17CDIUPACAtomNumber34PossiblyAddIUPACAtomNumberPropertyERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000057f64	stp	x20, x19, [sp, #-0x20]!
0000000000057f68	stp	x29, x30, [sp, #0x10]
0000000000057f6c	add	x29, sp, #0x10
0000000000057f70	mov	x19, x0
0000000000057f74	adrp	x0, 1471 ; 0x616000
0000000000057f78	add	x0, x0, #0x87 ; literal pool for: "retainIUPACAtomNumber"
0000000000057f7c	bl	__Z11GetPrefBoolPKc
0000000000057f80	cbz	w0, 0x57fb0
0000000000057f84	mov	x0, x19
0000000000057f88	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
0000000000057f8c	ldr	x8, [x19, #0xa0]
0000000000057f90	ldr	x8, [x8, #0x10]
0000000000057f94	cbz	x8, 0x57fb0
0000000000057f98	mov	w0, #0x19
0000000000057f9c	mov	x1, x19
0000000000057fa0	mov	x2, #0x0
0000000000057fa4	ldp	x29, x30, [sp, #0x10]
0000000000057fa8	ldp	x20, x19, [sp], #0x20
0000000000057fac	b	__ZN18CDChemicalProperty27AddTextDisplayPropertyBelowE23CDXChemicalPropertyTypeRK11CdSelectionP12StyledStringIcE
0000000000057fb0	mov	x0, #0x0
0000000000057fb4	ldp	x29, x30, [sp, #0x10]
0000000000057fb8	ldp	x20, x19, [sp], #0x20
0000000000057fbc	ret
```

### `CDIUPACAtomNumber::~CDIUPACAtomNumber()`

- **符号原名**：`__ZN17CDIUPACAtomNumberD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000057fc4	stp	x29, x30, [sp, #-0x10]!
0000000000057fc8	mov	x29, sp
0000000000057fcc	bl	__ZN21ChemicalPropertyValueD2Ev
0000000000057fd0	ldp	x29, x30, [sp], #0x10
0000000000057fd4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


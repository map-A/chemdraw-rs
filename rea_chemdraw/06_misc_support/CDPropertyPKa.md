# 类反汇编规范：`CDPropertyPKa`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPropertyPKa::CDPropertyPKa()` | 40 | Complex |
| `CDPropertyPKa::CDPropertyPKa()` | 1 | Trivial/Inline |
| `CDPropertyPKa::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDPropertyPKa::UpdateSelf()` | 49 | Complex |
| `CDPropertyPKa::~CDPropertyPKa()` | 1 | Trivial/Inline |
| `CDPropertyPKa::~CDPropertyPKa()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPropertyPKa::UpdateSelf()`

- **符号原名**：`__ZN13CDPropertyPKa10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000003576e4	sub	sp, sp, #0x90
00000000003576e8	stp	x20, x19, [sp, #0x70]
00000000003576ec	stp	x29, x30, [sp, #0x80]
00000000003576f0	add	x29, sp, #0x80
00000000003576f4	mov	x19, x0
00000000003576f8	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
00000000003576fc	ldr	x1, [x19, #0x60]
0000000000357700	ldr	x8, [x0]
0000000000357704	ldr	x9, [x8, #0x48]
0000000000357708	sub	x8, x29, #0x28
000000000035770c	mov	w2, #0x0
0000000000357710	blr	x9
0000000000357714	mov	x8, sp
0000000000357718	mov	x0, x19
000000000035771c	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
0000000000357720	add	x0, sp, #0x28
0000000000357724	sub	x1, x29, #0x28
0000000000357728	mov	x2, sp
000000000035772c	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
0000000000357730	add	x1, sp, #0x28
0000000000357734	mov	x0, x19
0000000000357738	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
000000000035773c	ldr	x0, [sp, #0x40]
0000000000357740	cbz	x0, 0x35774c
0000000000357744	str	x0, [sp, #0x48]
0000000000357748	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035774c	ldrsb	w8, [sp, #0x3f]
0000000000357750	tbz	w8, #0x1f, 0x35775c
0000000000357754	ldr	x0, [sp, #0x28]
0000000000357758	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035775c	ldursb	w8, [x29, #-0x11]
0000000000357760	tbz	w8, #0x1f, 0x35776c
0000000000357764	ldur	x0, [x29, #-0x28]
0000000000357768	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035776c	ldp	x29, x30, [sp, #0x80]
0000000000357770	ldp	x20, x19, [sp, #0x70]
0000000000357774	add	sp, sp, #0x90
0000000000357778	ret
000000000035777c	mov	x19, x0
0000000000357780	add	x0, sp, #0x28
0000000000357784	bl	__ZN17StyledCaptionTextD1Ev
0000000000357788	b	0x357790
000000000035778c	mov	x19, x0
0000000000357790	ldursb	w8, [x29, #-0x11]
0000000000357794	tbz	w8, #0x1f, 0x3577a0
0000000000357798	ldur	x0, [x29, #-0x28]
000000000035779c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003577a0	mov	x0, x19
00000000003577a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyPKa::CDPropertyPKa()`

- **符号原名**：`__ZN13CDPropertyPKaC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000357638	sub	sp, sp, #0x40
000000000035763c	stp	x20, x19, [sp, #0x20]
0000000000357640	stp	x29, x30, [sp, #0x30]
0000000000357644	add	x29, sp, #0x30
0000000000357648	mov	x19, x0
000000000035764c	bl	__ZN21ChemicalPropertyValueC2Ev
0000000000357650	adrp	x8, 840 ; 0x69f000
0000000000357654	add	x8, x8, #0x970
0000000000357658	str	x8, [x0]
000000000035765c	adrp	x1, 727 ; 0x62e000
0000000000357660	add	x1, x1, #0x669 ; literal pool for: "PKa: "
0000000000357664	add	x0, sp, #0x8
0000000000357668	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035766c	add	x1, sp, #0x8
0000000000357670	mov	x0, x19
0000000000357674	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000357678	ldrsb	w8, [sp, #0x1f]
000000000035767c	tbz	w8, #0x1f, 0x357688
0000000000357680	ldr	x0, [sp, #0x8]
0000000000357684	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000357688	mov	x0, x19
000000000035768c	mov	w1, #0xbc8
0000000000357690	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
0000000000357694	mov	x0, x19
0000000000357698	ldp	x29, x30, [sp, #0x30]
000000000035769c	ldp	x20, x19, [sp, #0x20]
00000000003576a0	add	sp, sp, #0x40
00000000003576a4	ret
00000000003576a8	b	0x3576c4
00000000003576ac	mov	x20, x0
00000000003576b0	ldrsb	w8, [sp, #0x1f]
00000000003576b4	tbz	w8, #0x1f, 0x3576c8
00000000003576b8	ldr	x0, [sp, #0x8]
00000000003576bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003576c0	b	0x3576c8
00000000003576c4	mov	x20, x0
00000000003576c8	mov	x0, x19
00000000003576cc	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003576d0	mov	x0, x20
00000000003576d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyPKa::~CDPropertyPKa()`

- **符号原名**：`__ZN13CDPropertyPKaD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003577ac	stp	x29, x30, [sp, #-0x10]!
00000000003577b0	mov	x29, sp
00000000003577b4	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003577b8	ldp	x29, x30, [sp], #0x10
00000000003577bc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


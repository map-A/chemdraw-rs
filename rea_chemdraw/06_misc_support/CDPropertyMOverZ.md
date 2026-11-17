# 类反汇编规范：`CDPropertyMOverZ`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPropertyMOverZ::CDPropertyMOverZ()` | 40 | Complex |
| `CDPropertyMOverZ::CDPropertyMOverZ()` | 1 | Trivial/Inline |
| `CDPropertyMOverZ::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDPropertyMOverZ::UpdateSelf()` | 58 | Complex |
| `CDPropertyMOverZ::~CDPropertyMOverZ()` | 1 | Trivial/Inline |
| `CDPropertyMOverZ::~CDPropertyMOverZ()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPropertyMOverZ::UpdateSelf()`

- **符号原名**：`__ZN16CDPropertyMOverZ10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000003ec680	sub	sp, sp, #0x90
00000000003ec684	stp	x20, x19, [sp, #0x70]
00000000003ec688	stp	x29, x30, [sp, #0x80]
00000000003ec68c	add	x29, sp, #0x80
00000000003ec690	mov	x19, x0
00000000003ec694	stp	xzr, xzr, [x29, #-0x28]
00000000003ec698	stur	xzr, [x29, #-0x18]
00000000003ec69c	ldr	x0, [x0, #0x70]
00000000003ec6a0	bl	__ZNK16MoleculeAnalyzer10FoundQueryEv
00000000003ec6a4	tbnz	w0, #0x0, 0x3ec6d0
00000000003ec6a8	ldr	x20, [x19, #0x70]
00000000003ec6ac	adrp	x0, 572 ; 0x628000
00000000003ec6b0	add	x0, x0, #0xd44 ; literal pool for: "analyzeDecimals"
00000000003ec6b4	bl	__Z14GetPrefIntegerPKc
00000000003ec6b8	mov	x1, x0
00000000003ec6bc	mov	x0, x20
00000000003ec6c0	bl	0x57508c ; symbol stub for: __ZNK2cs19csFormulaProperties9GetMOverZEi
00000000003ec6c4	mov	x1, x0
00000000003ec6c8	sub	x0, x29, #0x28
00000000003ec6cc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003ec6d0	mov	x8, sp
00000000003ec6d4	mov	x0, x19
00000000003ec6d8	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000003ec6dc	add	x0, sp, #0x28
00000000003ec6e0	sub	x1, x29, #0x28
00000000003ec6e4	mov	x2, sp
00000000003ec6e8	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000003ec6ec	add	x1, sp, #0x28
00000000003ec6f0	mov	x0, x19
00000000003ec6f4	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000003ec6f8	ldr	x0, [sp, #0x40]
00000000003ec6fc	cbz	x0, 0x3ec708
00000000003ec700	str	x0, [sp, #0x48]
00000000003ec704	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec708	ldrsb	w8, [sp, #0x3f]
00000000003ec70c	tbz	w8, #0x1f, 0x3ec718
00000000003ec710	ldr	x0, [sp, #0x28]
00000000003ec714	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec718	ldursb	w8, [x29, #-0x11]
00000000003ec71c	tbz	w8, #0x1f, 0x3ec728
00000000003ec720	ldur	x0, [x29, #-0x28]
00000000003ec724	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec728	ldp	x29, x30, [sp, #0x80]
00000000003ec72c	ldp	x20, x19, [sp, #0x70]
00000000003ec730	add	sp, sp, #0x90
00000000003ec734	ret
00000000003ec738	mov	x19, x0
00000000003ec73c	add	x0, sp, #0x28
00000000003ec740	bl	__ZN17StyledCaptionTextD1Ev
00000000003ec744	b	0x3ec750
00000000003ec748	b	0x3ec74c
00000000003ec74c	mov	x19, x0
00000000003ec750	ldursb	w8, [x29, #-0x11]
00000000003ec754	tbz	w8, #0x1f, 0x3ec760
00000000003ec758	ldur	x0, [x29, #-0x28]
00000000003ec75c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec760	mov	x0, x19
00000000003ec764	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyMOverZ::CDPropertyMOverZ()`

- **符号原名**：`__ZN16CDPropertyMOverZC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003ec5d4	sub	sp, sp, #0x40
00000000003ec5d8	stp	x20, x19, [sp, #0x20]
00000000003ec5dc	stp	x29, x30, [sp, #0x30]
00000000003ec5e0	add	x29, sp, #0x30
00000000003ec5e4	mov	x19, x0
00000000003ec5e8	bl	__ZN21ChemicalPropertyValueC2Ev
00000000003ec5ec	adrp	x8, 698 ; 0x6a6000
00000000003ec5f0	add	x8, x8, #0x560
00000000003ec5f4	str	x8, [x0]
00000000003ec5f8	adrp	x1, 582 ; 0x632000
00000000003ec5fc	add	x1, x1, #0xa44 ; literal pool for: "m/z: "
00000000003ec600	add	x0, sp, #0x8
00000000003ec604	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ec608	add	x1, sp, #0x8
00000000003ec60c	mov	x0, x19
00000000003ec610	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ec614	ldrsb	w8, [sp, #0x1f]
00000000003ec618	tbz	w8, #0x1f, 0x3ec624
00000000003ec61c	ldr	x0, [sp, #0x8]
00000000003ec620	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec624	mov	x0, x19
00000000003ec628	mov	w1, #0xbb8
00000000003ec62c	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000003ec630	mov	x0, x19
00000000003ec634	ldp	x29, x30, [sp, #0x30]
00000000003ec638	ldp	x20, x19, [sp, #0x20]
00000000003ec63c	add	sp, sp, #0x40
00000000003ec640	ret
00000000003ec644	b	0x3ec660
00000000003ec648	mov	x20, x0
00000000003ec64c	ldrsb	w8, [sp, #0x1f]
00000000003ec650	tbz	w8, #0x1f, 0x3ec664
00000000003ec654	ldr	x0, [sp, #0x8]
00000000003ec658	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec65c	b	0x3ec664
00000000003ec660	mov	x20, x0
00000000003ec664	mov	x0, x19
00000000003ec668	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003ec66c	mov	x0, x20
00000000003ec670	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyMOverZ::~CDPropertyMOverZ()`

- **符号原名**：`__ZN16CDPropertyMOverZD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003ec76c	stp	x29, x30, [sp, #-0x10]!
00000000003ec770	mov	x29, sp
00000000003ec774	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003ec778	ldp	x29, x30, [sp], #0x10
00000000003ec77c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


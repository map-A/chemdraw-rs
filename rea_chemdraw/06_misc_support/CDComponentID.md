# 类反汇编规范：`CDComponentID`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDComponentID::CDComponentID()` | 40 | Complex |
| `CDComponentID::CDComponentID()` | 1 | Trivial/Inline |
| `CDComponentID::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDComponentID::UpdateSelf()` | 303 | Complex |
| `CDComponentID::~CDComponentID()` | 1 | Trivial/Inline |
| `CDComponentID::~CDComponentID()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDComponentID::UpdateSelf()`

- **符号原名**：`__ZN13CDComponentID10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：303 行

```asm
000000000049662c	stp	x28, x27, [sp, #-0x50]!
0000000000496630	stp	x24, x23, [sp, #0x10]
0000000000496634	stp	x22, x21, [sp, #0x20]
0000000000496638	stp	x20, x19, [sp, #0x30]
000000000049663c	stp	x29, x30, [sp, #0x40]
0000000000496640	add	x29, sp, #0x40
0000000000496644	sub	sp, sp, #0x1c0
0000000000496648	mov	x19, x0
000000000049664c	adrp	x8, 484 ; 0x67a000
0000000000496650	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000496654	ldr	x8, [x8]
0000000000496658	stur	x8, [x29, #-0x48]
000000000049665c	sub	x0, x29, #0x90
0000000000496660	bl	__ZN17StyledCaptionTextC1Ev
0000000000496664	ldr	x20, [x19, #0x60]
0000000000496668	mov	x0, x20
000000000049666c	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
0000000000496670	ldr	x21, [x20, #0xa0]
0000000000496674	ldr	x20, [x19, #0x60]
0000000000496678	mov	x0, x20
000000000049667c	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
0000000000496680	ldr	x8, [x20, #0xf0]
0000000000496684	ldr	x8, [x8, #0x10]
0000000000496688	cbz	x8, 0x4966ec
000000000049668c	sub	x1, x29, #0x90
0000000000496690	mov	x0, x19
0000000000496694	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
0000000000496698	ldur	x0, [x29, #-0x78]
000000000049669c	cbz	x0, 0x4966a8
00000000004966a0	stur	x0, [x29, #-0x70]
00000000004966a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004966a8	ldursb	w8, [x29, #-0x79]
00000000004966ac	tbz	w8, #0x1f, 0x4966b8
00000000004966b0	ldur	x0, [x29, #-0x90]
00000000004966b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004966b8	ldur	x8, [x29, #-0x48]
00000000004966bc	adrp	x9, 484 ; 0x67a000
00000000004966c0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004966c4	ldr	x9, [x9]
00000000004966c8	cmp	x9, x8
00000000004966cc	b.ne	0x4969e8
00000000004966d0	add	sp, sp, #0x1c0
00000000004966d4	ldp	x29, x30, [sp, #0x40]
00000000004966d8	ldp	x20, x19, [sp, #0x30]
00000000004966dc	ldp	x22, x21, [sp, #0x20]
00000000004966e0	ldp	x24, x23, [sp, #0x10]
00000000004966e4	ldp	x28, x27, [sp], #0x50
00000000004966e8	ret
00000000004966ec	ldr	x8, [x21, #0x10]
00000000004966f0	cbz	x8, 0x49668c
00000000004966f4	ldr	x8, [x21]
00000000004966f8	ldr	x20, [x8, #0x20]
00000000004966fc	adrp	x1, 396 ; 0x622000
0000000000496700	add	x1, x1, #0xc07 ; literal pool for: "ComponentID"
0000000000496704	add	x0, sp, #0x60
0000000000496708	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049670c	add	x1, sp, #0x60
0000000000496710	mov	x0, x20
0000000000496714	bl	__ZNK8CDObject13GetAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000496718	ldrsb	w8, [x0, #0x17]
000000000049671c	ldr	x9, [x0]
0000000000496720	cmp	w8, #0x0
0000000000496724	csel	x0, x9, x0, lt
0000000000496728	bl	0x5741a4 ; symbol stub for: __ZN2cs10csStrToIntEPKc
000000000049672c	mov	x20, x0
0000000000496730	ldrsb	w8, [sp, #0x77]
0000000000496734	tbz	w8, #0x1f, 0x496740
0000000000496738	ldr	x0, [sp, #0x60]
000000000049673c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000496740	cmp	w20, #0x1
0000000000496744	b.lt	0x49668c
0000000000496748	stp	xzr, xzr, [x29, #-0xa8]
000000000049674c	stur	xzr, [x29, #-0xb0]
0000000000496750	ldr	x8, [x21]
0000000000496754	ldr	x0, [x8, #0x20]
0000000000496758	ldr	x8, [x0]
000000000049675c	ldr	x8, [x8, #0x50]
0000000000496760	mov	w1, #0xc09
0000000000496764	blr	x8
0000000000496768	bl	__ZNK9CDVariant5AsIntEv
000000000049676c	cbz	w0, 0x496814
0000000000496770	cmp	w0, #0x1
0000000000496774	b.eq	0x496800
0000000000496778	cmp	w0, #0x2
000000000049677c	b.ne	0x496840
0000000000496780	stp	xzr, xzr, [sp]
0000000000496784	mov	w22, #0xec4f
0000000000496788	movk	w22, #0x4ec4, lsl #16
000000000049678c	mov	w23, #0x1a
0000000000496790	str	xzr, [sp, #0x10]
0000000000496794	sub	w24, w20, #0x1
0000000000496798	umull	x8, w24, w22
000000000049679c	lsr	x20, x8, #35
00000000004967a0	msub	w8, w20, w23, w24
00000000004967a4	add	w8, w8, #0x61
00000000004967a8	sxtb	w0, w8
00000000004967ac	add	x8, sp, #0x60
00000000004967b0	mov	x1, sp
00000000004967b4	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EES6_RKS9_
00000000004967b8	ldrsb	w8, [sp, #0x17]
00000000004967bc	tbz	w8, #0x1f, 0x4967c8
00000000004967c0	ldr	x0, [sp]
00000000004967c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004967c8	ldr	q0, [sp, #0x60]
00000000004967cc	str	q0, [sp]
00000000004967d0	ldr	x8, [sp, #0x70]
00000000004967d4	str	x8, [sp, #0x10]
00000000004967d8	cmp	w24, #0x1a
00000000004967dc	b.hs	0x496794
00000000004967e0	ldursb	w8, [x29, #-0x99]
00000000004967e4	tbz	w8, #0x1f, 0x4967f0
00000000004967e8	ldur	x0, [x29, #-0xb0]
00000000004967ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004967f0	ldr	q0, [sp]
00000000004967f4	stur	q0, [x29, #-0xb0]
00000000004967f8	ldr	x8, [sp, #0x10]
00000000004967fc	b	0x49683c
0000000000496800	add	x8, sp, #0x60
0000000000496804	mov	x0, x20
0000000000496808	mov	x1, #0x0
000000000049680c	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
0000000000496810	b	0x496820
0000000000496814	add	x8, sp, #0x60
0000000000496818	mov	x0, x20
000000000049681c	bl	0x574204 ; symbol stub for: __ZN2cs12Arabic2RomanEi
0000000000496820	ldursb	w8, [x29, #-0x99]
0000000000496824	tbz	w8, #0x1f, 0x496830
0000000000496828	ldur	x0, [x29, #-0xb0]
000000000049682c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000496830	ldr	q0, [sp, #0x60]
0000000000496834	stur	q0, [x29, #-0xb0]
0000000000496838	ldr	x8, [sp, #0x70]
000000000049683c	stur	x8, [x29, #-0xa0]
0000000000496840	ldr	x8, [x21]
0000000000496844	ldr	x0, [x8, #0x20]
0000000000496848	ldr	x8, [x0]
000000000049684c	ldr	x8, [x8, #0x50]
0000000000496850	mov	w1, #0xc0c
0000000000496854	blr	x8
0000000000496858	sub	x8, x29, #0xc8
000000000049685c	bl	__ZNK9CDVariant8AsStringEv
0000000000496860	add	x0, sp, #0x60
0000000000496864	sub	x1, x29, #0xc8
0000000000496868	mov	x2, #0x0
000000000049686c	mov	w3, #0x2
0000000000496870	bl	0x5741ec ; symbol stub for: __ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
0000000000496874	adrp	x1, 384 ; 0x616000
0000000000496878	add	x1, x1, #0xf40 ; literal pool for: "#"
000000000049687c	mov	x0, sp
0000000000496880	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000496884	add	x0, sp, #0x60
0000000000496888	mov	x1, sp
000000000049688c	bl	0x5741bc ; symbol stub for: __ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000496890	ldrsb	w8, [sp, #0x17]
0000000000496894	tbz	w8, #0x1f, 0x4968a0
0000000000496898	ldr	x0, [sp]
000000000049689c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004968a0	stp	xzr, xzr, [sp, #0x48]
00000000004968a4	str	xzr, [sp, #0x58]
00000000004968a8	stp	xzr, xzr, [sp, #0x30]
00000000004968ac	str	xzr, [sp, #0x40]
00000000004968b0	add	x0, sp, #0x60
00000000004968b4	add	x1, sp, #0x48
00000000004968b8	mov	x2, #0x0
00000000004968bc	mov	x3, #0x0
00000000004968c0	bl	0x5741d4 ; symbol stub for: __ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000004968c4	add	x0, sp, #0x60
00000000004968c8	add	x1, sp, #0x30
00000000004968cc	mov	x2, #0x0
00000000004968d0	mov	x3, #0x0
00000000004968d4	bl	0x5741d4 ; symbol stub for: __ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000004968d8	mov	x8, sp
00000000004968dc	add	x0, sp, #0x48
00000000004968e0	sub	x1, x29, #0xb0
00000000004968e4	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000004968e8	ldrb	w8, [sp, #0x47]
00000000004968ec	sxtb	w9, w8
00000000004968f0	ldp	x10, x11, [sp, #0x30]
00000000004968f4	cmp	w9, #0x0
00000000004968f8	add	x9, sp, #0x30
00000000004968fc	csel	x1, x10, x9, lt
0000000000496900	csel	x2, x11, x8, lt
0000000000496904	mov	x0, sp
0000000000496908	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000049690c	sub	x20, x29, #0xb0
0000000000496910	ldp	x21, x8, [x0]
0000000000496914	stur	x8, [x29, #-0x60]
0000000000496918	ldur	x8, [x0, #0xf]
000000000049691c	stur	x8, [x20, #0x57]
0000000000496920	ldrb	w22, [x0, #0x17]
0000000000496924	stp	xzr, xzr, [x0, #0x8]
0000000000496928	str	xzr, [x0]
000000000049692c	ldursb	w8, [x29, #-0x99]
0000000000496930	tbz	w8, #0x1f, 0x49693c
0000000000496934	ldur	x0, [x29, #-0xb0]
0000000000496938	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049693c	ldur	x8, [x29, #-0x60]
0000000000496940	stp	x21, x8, [x29, #-0xb0]
0000000000496944	ldur	x8, [x20, #0x57]
0000000000496948	stur	x8, [x20, #0xf]
000000000049694c	sturb	w22, [x29, #-0x99]
0000000000496950	ldrsb	w8, [sp, #0x17]
0000000000496954	tbz	w8, #0x1f, 0x496960
0000000000496958	ldr	x0, [sp]
000000000049695c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000496960	mov	x8, sp
0000000000496964	mov	x0, x19
0000000000496968	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
000000000049696c	sub	x0, x29, #0x60
0000000000496970	mov	x2, sp
0000000000496974	mov	w1, #0x1
0000000000496978	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEEC2EmRKS1_
000000000049697c	sub	x0, x29, #0x90
0000000000496980	sub	x1, x29, #0xb0
0000000000496984	sub	x2, x29, #0x60
0000000000496988	bl	__ZN17StyledCaptionText14SetCaptionTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI19CaptionStyleElementNS4_ISA_EEEE
000000000049698c	ldur	x0, [x29, #-0x60]
0000000000496990	cbz	x0, 0x49699c
0000000000496994	stur	x0, [x29, #-0x58]
0000000000496998	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049699c	ldrsb	w8, [sp, #0x47]
00000000004969a0	tbz	w8, #0x1f, 0x4969ac
00000000004969a4	ldr	x0, [sp, #0x30]
00000000004969a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004969ac	ldrsb	w8, [sp, #0x5f]
00000000004969b0	tbz	w8, #0x1f, 0x4969bc
00000000004969b4	ldr	x0, [sp, #0x48]
00000000004969b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004969bc	add	x0, sp, #0x60
00000000004969c0	bl	__ZN2cs11csTokenizerD2Ev
00000000004969c4	ldursb	w8, [x29, #-0xb1]
00000000004969c8	tbz	w8, #0x1f, 0x4969d4
00000000004969cc	ldur	x0, [x29, #-0xc8]
00000000004969d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004969d4	ldursb	w8, [x29, #-0x99]
00000000004969d8	tbz	w8, #0x1f, 0x49668c
00000000004969dc	ldur	x0, [x29, #-0xb0]
00000000004969e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004969e4	b	0x49668c
00000000004969e8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004969ec	b	0x496a90
00000000004969f0	b	0x496a90
00000000004969f4	mov	x19, x0
00000000004969f8	ldur	x0, [x29, #-0x60]
00000000004969fc	cbz	x0, 0x496a54
0000000000496a00	stur	x0, [x29, #-0x58]
0000000000496a04	b	0x496a18
0000000000496a08	mov	x19, x0
0000000000496a0c	ldrsb	w8, [sp, #0x17]
0000000000496a10	tbz	w8, #0x1f, 0x496a54
; ... (truncated 53 instructions)
```

### `CDComponentID::CDComponentID()`

- **符号原名**：`__ZN13CDComponentIDC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000496580	sub	sp, sp, #0x40
0000000000496584	stp	x20, x19, [sp, #0x20]
0000000000496588	stp	x29, x30, [sp, #0x30]
000000000049658c	add	x29, sp, #0x30
0000000000496590	mov	x19, x0
0000000000496594	bl	__ZN21ChemicalPropertyValueC2Ev
0000000000496598	adrp	x8, 532 ; 0x6aa000
000000000049659c	add	x8, x8, #0x7b8
00000000004965a0	str	x8, [x0]
00000000004965a4	adrp	x1, 382 ; 0x614000
00000000004965a8	add	x1, x1, #0xcff ; literal pool for: ""
00000000004965ac	add	x0, sp, #0x8
00000000004965b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004965b4	add	x1, sp, #0x8
00000000004965b8	mov	x0, x19
00000000004965bc	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004965c0	ldrsb	w8, [sp, #0x1f]
00000000004965c4	tbz	w8, #0x1f, 0x4965d0
00000000004965c8	ldr	x0, [sp, #0x8]
00000000004965cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004965d0	mov	x0, x19
00000000004965d4	mov	w1, #0xbc9
00000000004965d8	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000004965dc	mov	x0, x19
00000000004965e0	ldp	x29, x30, [sp, #0x30]
00000000004965e4	ldp	x20, x19, [sp, #0x20]
00000000004965e8	add	sp, sp, #0x40
00000000004965ec	ret
00000000004965f0	b	0x49660c
00000000004965f4	mov	x20, x0
00000000004965f8	ldrsb	w8, [sp, #0x1f]
00000000004965fc	tbz	w8, #0x1f, 0x496610
0000000000496600	ldr	x0, [sp, #0x8]
0000000000496604	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000496608	b	0x496610
000000000049660c	mov	x20, x0
0000000000496610	mov	x0, x19
0000000000496614	bl	__ZN21ChemicalPropertyValueD2Ev
0000000000496618	mov	x0, x20
000000000049661c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDComponentID::~CDComponentID()`

- **符号原名**：`__ZN13CDComponentIDD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000496aec	stp	x29, x30, [sp, #-0x10]!
0000000000496af0	mov	x29, sp
0000000000496af4	bl	__ZN21ChemicalPropertyValueD2Ev
0000000000496af8	ldp	x29, x30, [sp], #0x10
0000000000496afc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


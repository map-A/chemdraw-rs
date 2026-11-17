# 类反汇编规范：`ccNormalizationInfo`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccNormalizationInfo::DisableRule(ccNormalizationRule)` | 17 | Medium |
| `ccNormalizationInfo::SetActiveRules(ccSet const&)` | 20 | Medium |
| `ccNormalizationInfo::GetDriverVersion()` | 74 | Complex |
| `ccNormalizationInfo::ccNormalizationInfo(ccMolecule&, ccSet const&, unsigned short)` | 222 | Complex |
| `ccNormalizationInfo::ccNormalizationInfo(ccMolecule&, ccSet const&, unsigned short)` | 1 | Trivial/Inline |
| `ccNormalizationInfo::ComputeActiveRules() const` | 34 | Complex |
| `ccNormalizationInfo::DumpActiveRules(ccNormalizationInfo::DumpChanges_Mode) const` | 436 | Complex |
| `ccNormalizationInfo::DumpChanges(std::__1::vector<ccNormalizationInfo*, std::__1::allocator<ccNormalizationInfo*>> const&, bool, ccNormalizationInfo::DumpChanges_Mode)` | 133 | Complex |
| `ccNormalizationInfo::DumpChangesHeader(bool, bool)` | 138 | Complex |
| `ccNormalizationInfo::DumpChangesBody(bool, ccNormalizationInfo::DumpChanges_Mode) const` | 204 | Complex |
| `ccNormalizationInfo::~ccNormalizationInfo()` | 30 | Medium |
| `ccNormalizationInfo::~ccNormalizationInfo()` | 1 | Trivial/Inline |
| `ccNormalizationInfo::IsRuleActive(ccNormalizationRule) const` | 14 | Medium |
| `ccNormalizationInfo::EnableRule(ccNormalizationRule)` | 17 | Medium |
| `ccNormalizationInfo::ccNormalizationInfo(ccNormalizationInfo const&)` | 52 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccNormalizationInfo::DumpActiveRules(ccNormalizationInfo::DumpChanges_Mode) const`

- **符号原名**：`__ZNK19ccNormalizationInfo15DumpActiveRulesENS_16DumpChanges_ModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：436 行

```asm
00000000004f6584	stp	x28, x27, [sp, #-0x60]!
00000000004f6588	stp	x26, x25, [sp, #0x10]
00000000004f658c	stp	x24, x23, [sp, #0x20]
00000000004f6590	stp	x22, x21, [sp, #0x30]
00000000004f6594	stp	x20, x19, [sp, #0x40]
00000000004f6598	stp	x29, x30, [sp, #0x50]
00000000004f659c	add	x29, sp, #0x50
00000000004f65a0	sub	sp, sp, #0x1d0
00000000004f65a4	cbz	w1, 0x4f6aec
00000000004f65a8	mov	x21, x1
00000000004f65ac	mov	x20, x0
00000000004f65b0	ldr	w8, [x0, #0x1d0]
00000000004f65b4	cbnz	w8, 0x4f65c0
00000000004f65b8	mov	x0, x20
00000000004f65bc	bl	__ZNK19ccNormalizationInfo18ComputeActiveRulesEv
00000000004f65c0	sub	x19, x29, #0xd8
00000000004f65c4	add	x22, x20, #0x188
00000000004f65c8	stp	xzr, xzr, [x29, #-0x80]
00000000004f65cc	stur	xzr, [x29, #-0x70]
00000000004f65d0	cmp	w21, #0x2
00000000004f65d4	b.eq	0x4f698c
00000000004f65d8	cmp	w21, #0x1
00000000004f65dc	b.ne	0x4f65f0
00000000004f65e0	sub	x8, x29, #0xd8
00000000004f65e4	mov	x0, x22
00000000004f65e8	bl	__ZNK5ccSet9SetToTextEv
00000000004f65ec	b	0x4f6998
00000000004f65f0	sub	x0, x29, #0xd8
00000000004f65f4	str	x22, [sp, #0x8]
00000000004f65f8	mov	x1, x22
00000000004f65fc	bl	__ZN5ccSetC1ERKS_
00000000004f6600	mov	w28, #0x0
00000000004f6604	mov	w21, #0x1
00000000004f6608	adrp	x22, 1274 ; 0x9f0000
00000000004f660c	add	x22, x22, #0x480
00000000004f6610	adrp	x23, 1077 ; 0x92b000
00000000004f6614	add	x23, x23, #0xb80 ; literal pool for: "kccNorm_"
00000000004f6618	add	x19, sp, #0x28
00000000004f661c	adrp	x25, 1056 ; 0x916000
00000000004f6620	add	x25, x25, #0x395 ; literal pool for: ")"
00000000004f6624	add	x8, sp, #0xf0
00000000004f6628	mov	x0, x21
00000000004f662c	bl	__ZN22ccNorm_RuleDescription15RulesInCategoryE23ccNormalizationCategory
00000000004f6630	add	x8, sp, #0x98
00000000004f6634	add	x0, sp, #0xf0
00000000004f6638	sub	x1, x29, #0xd8
00000000004f663c	bl	__ZNK5ccSetanERKS_
00000000004f6640	ldr	w8, [sp, #0xe8]
00000000004f6644	cmn	w8, #0x1
00000000004f6648	b.eq	0x4f67cc
00000000004f664c	ldr	w27, [sp, #0xec]
00000000004f6650	tbz	w27, #0x1f, 0x4f6664
00000000004f6654	add	x0, sp, #0x98
00000000004f6658	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004f665c	mov	x27, x0
00000000004f6660	str	w0, [sp, #0xec]
00000000004f6664	ldr	w0, [sp, #0x144]
00000000004f6668	tbz	w0, #0x1f, 0x4f6678
00000000004f666c	add	x0, sp, #0xf0
00000000004f6670	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004f6674	str	w0, [sp, #0x144]
00000000004f6678	cmp	w0, #0x0
00000000004f667c	cinc	w24, w0, lt
00000000004f6680	cmp	w27, w24, asr #1
00000000004f6684	b.le	0x4f669c
00000000004f6688	add	x8, sp, #0x40
00000000004f668c	add	x0, sp, #0xf0
00000000004f6690	add	x1, sp, #0x98
00000000004f6694	bl	__ZNK5ccSetmiERKS_
00000000004f6698	b	0x4f66a8
00000000004f669c	add	x0, sp, #0x40
00000000004f66a0	add	x1, sp, #0x98
00000000004f66a4	bl	__ZN5ccSetC1ERKS_
00000000004f66a8	ldr	w26, [sp, #0x94]
00000000004f66ac	tbz	w26, #0x1f, 0x4f66c0
00000000004f66b0	add	x0, sp, #0x40
00000000004f66b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004f66b8	mov	x26, x0
00000000004f66bc	str	w0, [sp, #0x94]
00000000004f66c0	str	w21, [sp, #0x10]
00000000004f66c4	bl	__ZL8GetNamesv
00000000004f66c8	add	x8, sp, #0x28
00000000004f66cc	add	x1, sp, #0x10
00000000004f66d0	mov	x0, x22
00000000004f66d4	mov	x2, x23
00000000004f66d8	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
00000000004f66dc	ldr	w8, [sp, #0x90]
00000000004f66e0	cmn	w8, #0x1
00000000004f66e4	b.eq	0x4f6758
00000000004f66e8	asr	w8, w24, #1
00000000004f66ec	cmp	w27, w8
00000000004f66f0	adrp	x8, 1077 ; 0x92b000
00000000004f66f4	add	x8, x8, #0xc89 ; literal pool for: "(only "
00000000004f66f8	adrp	x9, 1077 ; 0x92b000
00000000004f66fc	add	x9, x9, #0xc82 ; literal pool for: "(less "
00000000004f6700	csel	x1, x9, x8, gt
00000000004f6704	add	x0, sp, #0x28
00000000004f6708	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004f670c	add	x8, sp, #0x10
00000000004f6710	add	x0, sp, #0x40
00000000004f6714	bl	__ZN22ccNorm_RuleDescription9BaseNamesERK5ccSet
00000000004f6718	ldrb	w8, [sp, #0x27]
00000000004f671c	sxtb	w9, w8
00000000004f6720	ldp	x10, x11, [sp, #0x10]
00000000004f6724	cmp	w9, #0x0
00000000004f6728	add	x9, sp, #0x10
00000000004f672c	csel	x1, x10, x9, lt
00000000004f6730	csel	x2, x11, x8, lt
00000000004f6734	add	x0, sp, #0x28
00000000004f6738	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004f673c	ldrsb	w8, [sp, #0x27]
00000000004f6740	tbz	w8, #0x1f, 0x4f674c
00000000004f6744	ldr	x0, [sp, #0x10]
00000000004f6748	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f674c	add	x0, sp, #0x28
00000000004f6750	mov	x1, x25
00000000004f6754	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004f6758	ldurb	w8, [x29, #-0x69]
00000000004f675c	sxtb	w9, w8
00000000004f6760	ldur	x10, [x29, #-0x78]
00000000004f6764	cmp	w9, #0x0
00000000004f6768	csel	x8, x10, x8, lt
00000000004f676c	cbz	x8, 0x4f6780
00000000004f6770	sub	x0, x29, #0x80
00000000004f6774	adrp	x1, 1057 ; 0x917000
00000000004f6778	add	x1, x1, #0x859 ; literal pool for: ","
00000000004f677c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004f6780	ldrb	w8, [sp, #0x3f]
00000000004f6784	sxtb	w9, w8
00000000004f6788	ldp	x10, x11, [sp, #0x28]
00000000004f678c	cmp	w9, #0x0
00000000004f6790	csel	x1, x10, x19, lt
00000000004f6794	csel	x2, x11, x8, lt
00000000004f6798	sub	x0, x29, #0x80
00000000004f679c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004f67a0	sub	x0, x29, #0xd8
00000000004f67a4	add	x1, sp, #0x98
00000000004f67a8	bl	__ZN5ccSetmIERKS_
00000000004f67ac	ldrsb	w8, [sp, #0x3f]
00000000004f67b0	tbz	w8, #0x1f, 0x4f67bc
00000000004f67b4	ldr	x0, [sp, #0x28]
00000000004f67b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f67bc	add	w8, w28, w26
00000000004f67c0	add	w28, w8, #0x1
00000000004f67c4	add	x0, sp, #0x40
00000000004f67c8	bl	__ZN5ccSetD1Ev
00000000004f67cc	add	x0, sp, #0x98
00000000004f67d0	bl	__ZN5ccSetD1Ev
00000000004f67d4	add	x0, sp, #0xf0
00000000004f67d8	bl	__ZN5ccSetD1Ev
00000000004f67dc	lsl	w8, w21, #1
00000000004f67e0	cmp	w21, #0x81
00000000004f67e4	mov	x21, x8
00000000004f67e8	b.lo	0x4f6624
00000000004f67ec	ldur	w8, [x29, #-0x88]
00000000004f67f0	cmn	w8, #0x1
00000000004f67f4	ldr	x22, [sp, #0x8]
00000000004f67f8	b.eq	0x4f68d0
00000000004f67fc	adrp	x1, 1077 ; 0x92b000
00000000004f6800	add	x1, x1, #0xc90 ; literal pool for: "Rules: "
00000000004f6804	add	x0, sp, #0x98
00000000004f6808	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004f680c	add	x19, sp, #0x40
00000000004f6810	add	x8, sp, #0x40
00000000004f6814	sub	x0, x29, #0xd8
00000000004f6818	bl	__ZN22ccNorm_RuleDescription9BaseNamesERK5ccSet
00000000004f681c	ldrb	w8, [sp, #0x57]
00000000004f6820	sxtb	w9, w8
00000000004f6824	ldp	x10, x11, [sp, #0x40]
00000000004f6828	cmp	w9, #0x0
00000000004f682c	csel	x1, x10, x19, lt
00000000004f6830	csel	x2, x11, x8, lt
00000000004f6834	add	x0, sp, #0x98
00000000004f6838	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004f683c	ldr	q0, [x0]
00000000004f6840	ldr	x8, [x0, #0x10]
00000000004f6844	str	x8, [sp, #0x100]
00000000004f6848	str	q0, [sp, #0xf0]
00000000004f684c	stp	xzr, xzr, [x0, #0x8]
00000000004f6850	str	xzr, [x0]
00000000004f6854	ldurb	w8, [x29, #-0x69]
00000000004f6858	sxtb	w9, w8
00000000004f685c	ldur	x10, [x29, #-0x78]
00000000004f6860	cmp	w9, #0x0
00000000004f6864	csel	x8, x10, x8, lt
00000000004f6868	cbz	x8, 0x4f687c
00000000004f686c	adrp	x1, 1057 ; 0x917000
00000000004f6870	add	x1, x1, #0x859 ; literal pool for: ","
00000000004f6874	sub	x0, x29, #0x80
00000000004f6878	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004f687c	ldrb	w8, [sp, #0x107]
00000000004f6880	sxtb	w9, w8
00000000004f6884	ldp	x10, x11, [sp, #0xf0]
00000000004f6888	cmp	w9, #0x0
00000000004f688c	add	x9, sp, #0xf0
00000000004f6890	csel	x1, x10, x9, lt
00000000004f6894	csel	x2, x11, x8, lt
00000000004f6898	sub	x0, x29, #0x80
00000000004f689c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004f68a0	ldrsb	w8, [sp, #0x107]
00000000004f68a4	tbz	w8, #0x1f, 0x4f68b0
00000000004f68a8	ldr	x0, [sp, #0xf0]
00000000004f68ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f68b0	ldrsb	w8, [sp, #0x57]
00000000004f68b4	tbz	w8, #0x1f, 0x4f68c0
00000000004f68b8	ldr	x0, [sp, #0x40]
00000000004f68bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f68c0	ldrsb	w8, [sp, #0xaf]
00000000004f68c4	tbz	w8, #0x1f, 0x4f68d0
00000000004f68c8	ldr	x0, [sp, #0x98]
00000000004f68cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f68d0	ldr	w21, [x20, #0x1dc]
00000000004f68d4	tbz	w21, #0x1f, 0x4f68e8
00000000004f68d8	mov	x0, x22
00000000004f68dc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004f68e0	mov	x21, x0
00000000004f68e4	str	w0, [x20, #0x1dc]
00000000004f68e8	sub	x0, x29, #0xd8
00000000004f68ec	bl	__ZN5ccSetD1Ev
00000000004f68f0	cmp	w28, w21
00000000004f68f4	sub	x19, x29, #0xd8
00000000004f68f8	b.ge	0x4f698c
00000000004f68fc	adrp	x0, 1279 ; 0x9f5000
00000000004f6900	add	x0, x0, #0x968
00000000004f6904	adrp	x1, 1077 ; 0x92b000
00000000004f6908	add	x1, x1, #0xc98 ; literal pool for: "Categories allowed: "
00000000004f690c	bl	__ZN8ccOutputlsEPKc
00000000004f6910	ldursb	w8, [x29, #-0x69]
00000000004f6914	ldur	x9, [x29, #-0x80]
00000000004f6918	cmp	w8, #0x0
00000000004f691c	sub	x8, x29, #0x80
00000000004f6920	csel	x1, x9, x8, lt
00000000004f6924	bl	__ZN8ccOutputlsEPKc
00000000004f6928	mov	x19, x0
00000000004f692c	ldr	w8, [x0, #0x74]
00000000004f6930	cbnz	w8, 0x4f6adc
00000000004f6934	ldr	x8, [x19, #0x78]!
00000000004f6938	ldur	x8, [x8, #-0x18]
00000000004f693c	add	x0, x19, x8
00000000004f6940	sub	x8, x29, #0xd8
00000000004f6944	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004f6948	adrp	x1, 1198 ; 0x9a4000
00000000004f694c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004f6950	sub	x0, x29, #0xd8
00000000004f6954	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004f6958	ldr	x8, [x0]
00000000004f695c	ldr	x8, [x8, #0x38]
00000000004f6960	mov	w1, #0xa
00000000004f6964	blr	x8
00000000004f6968	mov	x20, x0
; ... (truncated 186 instructions)
```

### `ccNormalizationInfo::ccNormalizationInfo(ccMolecule&, ccSet const&, unsigned short)`

- **符号原名**：`__ZN19ccNormalizationInfoC2ER10ccMoleculeRK5ccSett`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：222 行

```asm
00000000004f608c	sub	sp, sp, #0xf0
00000000004f6090	stp	x24, x23, [sp, #0xb0]
00000000004f6094	stp	x22, x21, [sp, #0xc0]
00000000004f6098	stp	x20, x19, [sp, #0xd0]
00000000004f609c	stp	x29, x30, [sp, #0xe0]
00000000004f60a0	add	x29, sp, #0xe0
00000000004f60a4	mov	x23, x2
00000000004f60a8	mov	x19, x0
00000000004f60ac	strb	wzr, [x0]
00000000004f60b0	movi.2d	v0, #0000000000000000
00000000004f60b4	stur	q0, [x0, #0x8]
00000000004f60b8	stur	q0, [x0, #0x18]
00000000004f60bc	stur	q0, [x0, #0x28]
00000000004f60c0	stur	q0, [x0, #0x38]
00000000004f60c4	stur	q0, [x0, #0x48]
00000000004f60c8	strb	wzr, [x0, #0x58]
00000000004f60cc	str	x1, [x0, #0x60]
00000000004f60d0	mov	w8, #0x270f
00000000004f60d4	cmp	w3, #0x0
00000000004f60d8	csel	w8, w8, w3, eq
00000000004f60dc	strh	w8, [x0, #0x68]
00000000004f60e0	mov	w8, #0x12
00000000004f60e4	str	w8, [x0, #0x6c]
00000000004f60e8	strh	wzr, [x0, #0x70]
00000000004f60ec	add	x20, x0, #0x78
00000000004f60f0	strb	wzr, [x0, #0x72]
00000000004f60f4	mov	x0, x20
00000000004f60f8	mov	w1, #-0x1
00000000004f60fc	bl	__ZN5ccSetC1Ei
00000000004f6100	add	x21, x19, #0xd0
00000000004f6104	mov	x0, x21
00000000004f6108	mov	w1, #-0x1
00000000004f610c	bl	__ZN5ccSetC1Ei
00000000004f6110	bl	__Z6ccGlobv
00000000004f6114	ldrb	w8, [x0, #0x348]
00000000004f6118	strb	w8, [x19, #0x128]
00000000004f611c	strb	wzr, [x19, #0x129]
00000000004f6120	add	x22, x19, #0x130
00000000004f6124	mov	x0, x22
00000000004f6128	mov	x1, x23
00000000004f612c	bl	__ZN5ccSetC1ERKS_
00000000004f6130	add	x23, x19, #0x188
00000000004f6134	mov	x0, x23
00000000004f6138	mov	w1, #-0x1
00000000004f613c	bl	__ZN5ccSetC1Ei
00000000004f6140	mov	x0, x23
00000000004f6144	mov	w1, #0x0
00000000004f6148	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004f614c	bl	__Z6ccGlobv
00000000004f6150	ldr	w8, [x0, #0x340]
00000000004f6154	cmn	w8, #0x1
00000000004f6158	b.eq	0x4f6168
00000000004f615c	add	x1, x0, #0x2f0
00000000004f6160	mov	x0, x19
00000000004f6164	bl	__ZN19ccNormalizationInfo14SetActiveRulesERK5ccSet
00000000004f6168	add	x0, sp, #0x58
00000000004f616c	mov	w1, #0x40
00000000004f6170	bl	__ZN5ccSetC1Ei
00000000004f6174	mov	x0, sp
00000000004f6178	mov	w1, #0x40
00000000004f617c	bl	__ZN5ccSetC1Ei
00000000004f6180	ldrh	w8, [x19, #0x68]
00000000004f6184	cmp	w8, #0x38
00000000004f6188	b.hi	0x4f61c4
00000000004f618c	mov	x0, sp
00000000004f6190	mov	w1, #0x3
00000000004f6194	mov	w2, #0x1
00000000004f6198	bl	__ZN5ccSet6SetMemEib
00000000004f619c	mov	x0, sp
00000000004f61a0	mov	w1, #0xa
00000000004f61a4	mov	w2, #0x1
00000000004f61a8	bl	__ZN5ccSet6SetMemEib
00000000004f61ac	mov	x0, sp
00000000004f61b0	mov	w1, #0xc
00000000004f61b4	mov	w2, #0x1
00000000004f61b8	bl	__ZN5ccSet6SetMemEib
00000000004f61bc	mov	w1, #0x30
00000000004f61c0	b	0x4f6278
00000000004f61c4	cmp	w8, #0x46
00000000004f61c8	b.hi	0x4f6248
00000000004f61cc	add	x0, sp, #0x58
00000000004f61d0	mov	w1, #0x25
00000000004f61d4	mov	w2, #0x1
00000000004f61d8	bl	__ZN5ccSet6SetMemEib
00000000004f61dc	add	x0, sp, #0x58
00000000004f61e0	mov	w1, #0x26
00000000004f61e4	mov	w2, #0x1
00000000004f61e8	bl	__ZN5ccSet6SetMemEib
00000000004f61ec	add	x0, sp, #0x58
00000000004f61f0	mov	w1, #0x22
00000000004f61f4	mov	w2, #0x1
00000000004f61f8	bl	__ZN5ccSet6SetMemEib
00000000004f61fc	add	x0, sp, #0x58
00000000004f6200	mov	w1, #0x2a
00000000004f6204	mov	w2, #0x1
00000000004f6208	bl	__ZN5ccSet6SetMemEib
00000000004f620c	add	x0, sp, #0x58
00000000004f6210	mov	w1, #0x2d
00000000004f6214	mov	w2, #0x1
00000000004f6218	bl	__ZN5ccSet6SetMemEib
00000000004f621c	add	x0, sp, #0x58
00000000004f6220	mov	w1, #0x2e
00000000004f6224	mov	w2, #0x1
00000000004f6228	bl	__ZN5ccSet6SetMemEib
00000000004f622c	add	x0, sp, #0x58
00000000004f6230	mov	w1, #0x38
00000000004f6234	mov	w2, #0x1
00000000004f6238	bl	__ZN5ccSet6SetMemEib
00000000004f623c	ldrh	w8, [x19, #0x68]
00000000004f6240	cmp	w8, #0x45
00000000004f6244	b.lo	0x4f6284
00000000004f6248	mov	x0, sp
00000000004f624c	mov	w1, #0x2d
00000000004f6250	mov	w2, #0x1
00000000004f6254	bl	__ZN5ccSet6SetMemEib
00000000004f6258	mov	x0, sp
00000000004f625c	mov	w1, #0x2e
00000000004f6260	mov	w2, #0x1
00000000004f6264	bl	__ZN5ccSet6SetMemEib
00000000004f6268	ldrh	w8, [x19, #0x68]
00000000004f626c	cmp	w8, #0x4e
00000000004f6270	b.lo	0x4f6284
00000000004f6274	mov	w1, #0x3f
00000000004f6278	mov	x0, sp
00000000004f627c	mov	w2, #0x1
00000000004f6280	bl	__ZN5ccSet6SetMemEib
00000000004f6284	adrp	x8, 1279 ; 0x9f5000
00000000004f6288	ldrb	w8, [x8, #0xc80]
00000000004f628c	cbz	w8, 0x4f6320
00000000004f6290	add	x0, sp, #0x58
00000000004f6294	mov	w1, #0x3
00000000004f6298	mov	w2, #0x1
00000000004f629c	bl	__ZN5ccSet6SetMemEib
00000000004f62a0	add	x0, sp, #0x58
00000000004f62a4	mov	w1, #0x8
00000000004f62a8	mov	w2, #0x1
00000000004f62ac	bl	__ZN5ccSet6SetMemEib
00000000004f62b0	add	x0, sp, #0x58
00000000004f62b4	mov	w1, #0x1f
00000000004f62b8	mov	w2, #0x1
00000000004f62bc	bl	__ZN5ccSet6SetMemEib
00000000004f62c0	add	x0, sp, #0x58
00000000004f62c4	mov	w1, #0x20
00000000004f62c8	mov	w2, #0x1
00000000004f62cc	bl	__ZN5ccSet6SetMemEib
00000000004f62d0	add	x0, sp, #0x58
00000000004f62d4	mov	w1, #0x21
00000000004f62d8	mov	w2, #0x1
00000000004f62dc	bl	__ZN5ccSet6SetMemEib
00000000004f62e0	add	x0, sp, #0x58
00000000004f62e4	mov	w1, #0x2a
00000000004f62e8	mov	w2, #0x1
00000000004f62ec	bl	__ZN5ccSet6SetMemEib
00000000004f62f0	add	x0, sp, #0x58
00000000004f62f4	mov	w1, #0x2d
00000000004f62f8	mov	w2, #0x1
00000000004f62fc	bl	__ZN5ccSet6SetMemEib
00000000004f6300	add	x0, sp, #0x58
00000000004f6304	mov	w1, #0x2e
00000000004f6308	mov	w2, #0x1
00000000004f630c	bl	__ZN5ccSet6SetMemEib
00000000004f6310	add	x0, sp, #0x58
00000000004f6314	mov	w1, #0x27
00000000004f6318	mov	w2, #0x1
00000000004f631c	bl	__ZN5ccSet6SetMemEib
00000000004f6320	mov	x0, sp
00000000004f6324	add	x1, sp, #0x58
00000000004f6328	bl	__ZN5ccSetmIERKS_
00000000004f632c	add	x1, sp, #0x58
00000000004f6330	mov	x0, x21
00000000004f6334	bl	__ZN5ccSetpLERKS_
00000000004f6338	mov	x1, sp
00000000004f633c	mov	x0, x20
00000000004f6340	bl	__ZN5ccSetpLERKS_
00000000004f6344	mov	x1, sp
00000000004f6348	mov	x0, x21
00000000004f634c	bl	__ZN5ccSetmIERKS_
00000000004f6350	add	x1, sp, #0x58
00000000004f6354	mov	x0, x20
00000000004f6358	bl	__ZN5ccSetmIERKS_
00000000004f635c	mov	x0, sp
00000000004f6360	bl	__ZN5ccSetD1Ev
00000000004f6364	add	x0, sp, #0x58
00000000004f6368	bl	__ZN5ccSetD1Ev
00000000004f636c	mov	x0, x19
00000000004f6370	ldp	x29, x30, [sp, #0xe0]
00000000004f6374	ldp	x20, x19, [sp, #0xd0]
00000000004f6378	ldp	x22, x21, [sp, #0xc0]
00000000004f637c	ldp	x24, x23, [sp, #0xb0]
00000000004f6380	add	sp, sp, #0xf0
00000000004f6384	ret
00000000004f6388	mov	x24, x0
00000000004f638c	b	0x4f63cc
00000000004f6390	b	0x4f63b0
00000000004f6394	b	0x4f63b0
00000000004f6398	mov	x24, x0
00000000004f639c	b	0x4f63dc
00000000004f63a0	mov	x24, x0
00000000004f63a4	b	0x4f63ec
00000000004f63a8	mov	x24, x0
00000000004f63ac	b	0x4f63f4
00000000004f63b0	mov	x24, x0
00000000004f63b4	b	0x4f63d4
00000000004f63b8	mov	x24, x0
00000000004f63bc	b	0x4f63e4
00000000004f63c0	mov	x24, x0
00000000004f63c4	mov	x0, sp
00000000004f63c8	bl	__ZN5ccSetD1Ev
00000000004f63cc	add	x0, sp, #0x58
00000000004f63d0	bl	__ZN5ccSetD1Ev
00000000004f63d4	mov	x0, x23
00000000004f63d8	bl	__ZN5ccSetD1Ev
00000000004f63dc	mov	x0, x22
00000000004f63e0	bl	__ZN5ccSetD1Ev
00000000004f63e4	mov	x0, x21
00000000004f63e8	bl	__ZN5ccSetD1Ev
00000000004f63ec	mov	x0, x20
00000000004f63f0	bl	__ZN5ccSetD1Ev
00000000004f63f4	mov	x0, x19
00000000004f63f8	bl	__ZN21ccNormalizationOutputD2Ev
00000000004f63fc	mov	x0, x24
00000000004f6400	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNormalizationInfo::DumpChangesBody(bool, ccNormalizationInfo::DumpChanges_Mode) const`

- **符号原名**：`__ZNK19ccNormalizationInfo15DumpChangesBodyEbNS_16DumpChanges_ModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：204 行

```asm
00000000004f7090	sub	sp, sp, #0xa0
00000000004f7094	stp	x28, x27, [sp, #0x40]
00000000004f7098	stp	x26, x25, [sp, #0x50]
00000000004f709c	stp	x24, x23, [sp, #0x60]
00000000004f70a0	stp	x22, x21, [sp, #0x70]
00000000004f70a4	stp	x20, x19, [sp, #0x80]
00000000004f70a8	stp	x29, x30, [sp, #0x90]
00000000004f70ac	add	x29, sp, #0x90
00000000004f70b0	mov	x19, x1
00000000004f70b4	mov	x20, x0
00000000004f70b8	adrp	x21, 1278 ; 0x9f5000
00000000004f70bc	add	x21, x21, #0x968
00000000004f70c0	add	x0, sp, #0x18
00000000004f70c4	mov	w1, #0x3
00000000004f70c8	mov	x2, x21
00000000004f70cc	bl	__ZN10ccIndenterC1EiR8ccOutput
00000000004f70d0	ldp	x28, x8, [x20, #0x38]
00000000004f70d4	cmp	x8, x28
00000000004f70d8	b.eq	0x4f7324
00000000004f70dc	mov	x26, #0x0
00000000004f70e0	mov	x22, #0x0
00000000004f70e4	adrp	x27, 1263 ; 0x9e6000
00000000004f70e8	add	x27, x27, #0x9e0
00000000004f70ec	adrp	x23, 1057 ; 0x918000
00000000004f70f0	add	x23, x23, #0x649 ; literal pool for: "      "
00000000004f70f4	ldrsw	x25, [x28, x26]
00000000004f70f8	mov	x0, x21
00000000004f70fc	adrp	x1, 1076 ; 0x92b000
00000000004f7100	add	x1, x1, #0xd06 ; literal pool for: "Change "
00000000004f7104	bl	__ZN8ccOutputlsEPKc
00000000004f7108	mov	x1, x22
00000000004f710c	bl	__ZN8ccOutputlsEi
00000000004f7110	adrp	x1, 1055 ; 0x916000
00000000004f7114	add	x1, x1, #0x19d ; literal pool for: ": "
00000000004f7118	bl	__ZN8ccOutputlsEPKc
00000000004f711c	add	x8, x27, x25, lsl #5
00000000004f7120	ldr	x1, [x8, #0x8]
00000000004f7124	bl	__ZN8ccOutputlsEPKc
00000000004f7128	adrp	x1, 1056 ; 0x917000
00000000004f712c	add	x1, x1, #0x12b ; literal pool for: " ("
00000000004f7130	bl	__ZN8ccOutputlsEPKc
00000000004f7134	mov	x24, x0
00000000004f7138	add	x8, x27, x25, lsl #5
00000000004f713c	ldr	w8, [x8, #0x10]
00000000004f7140	str	w8, [sp, #0x3c]
00000000004f7144	bl	__ZL8GetNamesv
00000000004f7148	mov	x8, sp
00000000004f714c	add	x1, sp, #0x3c
00000000004f7150	adrp	x0, 1273 ; 0x9f0000
00000000004f7154	add	x0, x0, #0x480
00000000004f7158	adrp	x2, 1076 ; 0x92b000
00000000004f715c	add	x2, x2, #0xb80 ; literal pool for: "kccNorm_"
00000000004f7160	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
00000000004f7164	ldrsb	w8, [sp, #0x17]
00000000004f7168	ldr	x9, [sp]
00000000004f716c	cmp	w8, #0x0
00000000004f7170	mov	x8, sp
00000000004f7174	csel	x1, x9, x8, lt
00000000004f7178	mov	x0, x24
00000000004f717c	bl	__ZN8ccOutputlsEPKc
00000000004f7180	adrp	x1, 1055 ; 0x916000
00000000004f7184	add	x1, x1, #0x395 ; literal pool for: ")"
00000000004f7188	bl	__ZN8ccOutputlsEPKc
00000000004f718c	ldrsb	w8, [sp, #0x17]
00000000004f7190	tbnz	w8, #0x1f, 0x4f719c
00000000004f7194	cbnz	w19, 0x4f71a8
00000000004f7198	b	0x4f71c0
00000000004f719c	ldr	x0, [sp]
00000000004f71a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f71a4	cbz	w19, 0x4f71c0
00000000004f71a8	mov	x0, x21
00000000004f71ac	adrp	x1, 1076 ; 0x92b000
00000000004f71b0	add	x1, x1, #0xd0e ; literal pool for: ", Rule# "
00000000004f71b4	bl	__ZN8ccOutputlsEPKc
00000000004f71b8	ldr	w1, [x28, x26]
00000000004f71bc	bl	__ZN8ccOutputlsEi
00000000004f71c0	add	x24, x28, x26
00000000004f71c4	ldr	w8, [x24, #0x58]
00000000004f71c8	cmn	w8, #0x1
00000000004f71cc	b.eq	0x4f71e8
00000000004f71d0	mov	x0, x21
00000000004f71d4	adrp	x1, 1076 ; 0x92b000
00000000004f71d8	add	x1, x1, #0xd17 ; literal pool for: "; Atoms="
00000000004f71dc	bl	__ZN8ccOutputlsEPKc
00000000004f71e0	add	x1, x24, #0x8
00000000004f71e4	bl	__ZlsR8ccOutputRK5ccSet
00000000004f71e8	ldr	w8, [x24, #0xb0]
00000000004f71ec	cmn	w8, #0x1
00000000004f71f0	b.eq	0x4f720c
00000000004f71f4	mov	x0, x21
00000000004f71f8	adrp	x1, 1076 ; 0x92b000
00000000004f71fc	add	x1, x1, #0xd20 ; literal pool for: "; Bonds="
00000000004f7200	bl	__ZN8ccOutputlsEPKc
00000000004f7204	add	x1, x24, #0x60
00000000004f7208	bl	__ZlsR8ccOutputRK5ccSet
00000000004f720c	ldr	w8, [x21, #0x74]
00000000004f7210	cbnz	w8, 0x4f7270
00000000004f7214	mov	x8, x21
00000000004f7218	ldr	x9, [x8, #0x78]!
00000000004f721c	ldur	x9, [x9, #-0x18]
00000000004f7220	add	x0, x8, x9
00000000004f7224	mov	x8, sp
00000000004f7228	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004f722c	mov	x0, sp
00000000004f7230	adrp	x1, 1197 ; 0x9a4000
00000000004f7234	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004f7238	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004f723c	ldr	x8, [x0]
00000000004f7240	ldr	x8, [x8, #0x38]
00000000004f7244	mov	w1, #0xa
00000000004f7248	blr	x8
00000000004f724c	mov	x24, x0
00000000004f7250	mov	x0, sp
00000000004f7254	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f7258	add	x25, x21, #0x78
00000000004f725c	mov	x0, x25
00000000004f7260	mov	x1, x24
00000000004f7264	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004f7268	mov	x0, x25
00000000004f726c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004f7270	mov	x0, x21
00000000004f7274	mov	x1, x23
00000000004f7278	bl	__ZN8ccOutputlsEPKc
00000000004f727c	add	x8, x28, x26
00000000004f7280	ldr	x9, [x8, #0xb8]!
00000000004f7284	ldrsb	w10, [x8, #0x17]
00000000004f7288	cmp	w10, #0x0
00000000004f728c	csel	x1, x9, x8, lt
00000000004f7290	bl	__ZN8ccOutputlsEPKc
00000000004f7294	mov	x24, x0
00000000004f7298	ldr	w8, [x0, #0x74]
00000000004f729c	cbnz	w8, 0x4f72f4
00000000004f72a0	ldr	x8, [x24, #0x78]!
00000000004f72a4	ldur	x8, [x8, #-0x18]
00000000004f72a8	add	x0, x24, x8
00000000004f72ac	mov	x8, sp
00000000004f72b0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004f72b4	mov	x0, sp
00000000004f72b8	adrp	x1, 1197 ; 0x9a4000
00000000004f72bc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004f72c0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004f72c4	ldr	x8, [x0]
00000000004f72c8	ldr	x8, [x8, #0x38]
00000000004f72cc	mov	w1, #0xa
00000000004f72d0	blr	x8
00000000004f72d4	mov	x25, x0
00000000004f72d8	mov	x0, sp
00000000004f72dc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f72e0	mov	x0, x24
00000000004f72e4	mov	x1, x25
00000000004f72e8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004f72ec	mov	x0, x24
00000000004f72f0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004f72f4	add	x22, x22, #0x1
00000000004f72f8	ldp	x28, x8, [x20, #0x38]
00000000004f72fc	sub	x8, x8, x28
00000000004f7300	asr	x8, x8, #4
00000000004f7304	mov	x9, #0x4ec5
00000000004f7308	movk	x9, #0xc4ec, lsl #16
00000000004f730c	movk	x9, #0xec4e, lsl #32
00000000004f7310	movk	x9, #0x4ec4, lsl #48
00000000004f7314	mul	x8, x8, x9
00000000004f7318	add	x26, x26, #0xd0
00000000004f731c	cmp	x8, x22
00000000004f7320	b.hi	0x4f70f4
00000000004f7324	adrp	x8, 1233 ; 0x9c8000
00000000004f7328	add	x8, x8, #0xec0
00000000004f732c	add	x9, x8, #0x10
00000000004f7330	str	x9, [sp, #0x18]
00000000004f7334	ldr	x8, [x8, #0x20]
00000000004f7338	add	x0, sp, #0x18
00000000004f733c	blr	x8
00000000004f7340	ldp	x29, x30, [sp, #0x90]
00000000004f7344	ldp	x20, x19, [sp, #0x80]
00000000004f7348	ldp	x22, x21, [sp, #0x70]
00000000004f734c	ldp	x24, x23, [sp, #0x60]
00000000004f7350	ldp	x26, x25, [sp, #0x50]
00000000004f7354	ldp	x28, x27, [sp, #0x40]
00000000004f7358	add	sp, sp, #0xa0
00000000004f735c	ret
00000000004f7360	bl	___clang_call_terminate
00000000004f7364	b	0x4f7368
00000000004f7368	mov	x19, x0
00000000004f736c	mov	x0, sp
00000000004f7370	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f7374	b	0x4f7398
00000000004f7378	mov	x19, x0
00000000004f737c	ldrsb	w8, [sp, #0x17]
00000000004f7380	tbz	w8, #0x1f, 0x4f7398
00000000004f7384	ldr	x0, [sp]
00000000004f7388	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f738c	b	0x4f7398
00000000004f7390	b	0x4f7394
00000000004f7394	mov	x19, x0
00000000004f7398	adrp	x8, 1233 ; 0x9c8000
00000000004f739c	add	x8, x8, #0xec0
00000000004f73a0	add	x9, x8, #0x10
00000000004f73a4	str	x9, [sp, #0x18]
00000000004f73a8	ldr	x8, [x8, #0x20]
00000000004f73ac	add	x0, sp, #0x18
00000000004f73b0	blr	x8
00000000004f73b4	mov	x0, x19
00000000004f73b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000004f73bc	bl	___clang_call_terminate
```

### `ccNormalizationInfo::DumpChangesHeader(bool, bool)`

- **符号原名**：`__ZN19ccNormalizationInfo17DumpChangesHeaderEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
00000000004f6e68	sub	sp, sp, #0x60
00000000004f6e6c	stp	x22, x21, [sp, #0x30]
00000000004f6e70	stp	x20, x19, [sp, #0x40]
00000000004f6e74	stp	x29, x30, [sp, #0x50]
00000000004f6e78	add	x29, sp, #0x50
00000000004f6e7c	tbz	w0, #0x0, 0x4f6fb4
00000000004f6e80	mov	x19, x1
00000000004f6e84	adrp	x0, 1279 ; 0x9f5000
00000000004f6e88	add	x0, x0, #0x968
00000000004f6e8c	adrp	x1, 1077 ; 0x92b000
00000000004f6e90	add	x1, x1, #0xce3 ; literal pool for: "Normalization results:"
00000000004f6e94	bl	__ZN8ccOutputlsEPKc
00000000004f6e98	ldr	w8, [x0, #0x74]
00000000004f6e9c	cbnz	w8, 0x4f6ef8
00000000004f6ea0	mov	x20, x0
00000000004f6ea4	ldr	x8, [x20, #0x78]!
00000000004f6ea8	ldur	x8, [x8, #-0x18]
00000000004f6eac	add	x0, x20, x8
00000000004f6eb0	add	x8, sp, #0x8
00000000004f6eb4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004f6eb8	adrp	x1, 1198 ; 0x9a4000
00000000004f6ebc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004f6ec0	add	x0, sp, #0x8
00000000004f6ec4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004f6ec8	ldr	x8, [x0]
00000000004f6ecc	ldr	x8, [x8, #0x38]
00000000004f6ed0	mov	w1, #0xa
00000000004f6ed4	blr	x8
00000000004f6ed8	mov	x21, x0
00000000004f6edc	add	x0, sp, #0x8
00000000004f6ee0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f6ee4	mov	x0, x20
00000000004f6ee8	mov	x1, x21
00000000004f6eec	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004f6ef0	mov	x0, x20
00000000004f6ef4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004f6ef8	adrp	x20, 1279 ; 0x9f5000
00000000004f6efc	add	x20, x20, #0x968
00000000004f6f00	add	x0, sp, #0x8
00000000004f6f04	mov	w1, #0x3
00000000004f6f08	mov	x2, x20
00000000004f6f0c	bl	__ZN10ccIndenterC1EiR8ccOutput
00000000004f6f10	adrp	x1, 1077 ; 0x92b000
00000000004f6f14	add	x1, x1, #0xcfa ; literal pool for: "Modified = "
00000000004f6f18	mov	x0, x20
00000000004f6f1c	bl	__ZN8ccOutputlsEPKc
00000000004f6f20	mov	w8, #0x46
00000000004f6f24	mov	w9, #0x54
00000000004f6f28	cmp	w19, #0x0
00000000004f6f2c	csel	w1, w9, w8, ne
00000000004f6f30	bl	__ZN8ccOutputlsEc
00000000004f6f34	mov	x19, x0
00000000004f6f38	ldr	w8, [x0, #0x74]
00000000004f6f3c	cbnz	w8, 0x4f6f94
00000000004f6f40	ldr	x8, [x19, #0x78]!
00000000004f6f44	ldur	x8, [x8, #-0x18]
00000000004f6f48	add	x0, x19, x8
00000000004f6f4c	add	x8, sp, #0x28
00000000004f6f50	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004f6f54	adrp	x1, 1198 ; 0x9a4000
00000000004f6f58	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004f6f5c	add	x0, sp, #0x28
00000000004f6f60	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004f6f64	ldr	x8, [x0]
00000000004f6f68	ldr	x8, [x8, #0x38]
00000000004f6f6c	mov	w1, #0xa
00000000004f6f70	blr	x8
00000000004f6f74	mov	x20, x0
00000000004f6f78	add	x0, sp, #0x28
00000000004f6f7c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f6f80	mov	x0, x19
00000000004f6f84	mov	x1, x20
00000000004f6f88	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004f6f8c	mov	x0, x19
00000000004f6f90	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004f6f94	adrp	x8, 1234 ; 0x9c8000
00000000004f6f98	add	x8, x8, #0xec0
00000000004f6f9c	add	x9, x8, #0x10
00000000004f6fa0	str	x9, [sp, #0x8]
00000000004f6fa4	ldr	x8, [x8, #0x20]
00000000004f6fa8	add	x0, sp, #0x8
00000000004f6fac	blr	x8
00000000004f6fb0	b	0x4f7028
00000000004f6fb4	adrp	x0, 1279 ; 0x9f5000
00000000004f6fb8	add	x0, x0, #0x968
00000000004f6fbc	adrp	x1, 1077 ; 0x92b000
00000000004f6fc0	add	x1, x1, #0xcc9 ; literal pool for: "No normalization changes."
00000000004f6fc4	bl	__ZN8ccOutputlsEPKc
00000000004f6fc8	ldr	w8, [x0, #0x74]
00000000004f6fcc	cbnz	w8, 0x4f7028
00000000004f6fd0	mov	x19, x0
00000000004f6fd4	ldr	x8, [x19, #0x78]!
00000000004f6fd8	ldur	x8, [x8, #-0x18]
00000000004f6fdc	add	x0, x19, x8
00000000004f6fe0	add	x8, sp, #0x8
00000000004f6fe4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004f6fe8	adrp	x1, 1198 ; 0x9a4000
00000000004f6fec	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004f6ff0	add	x0, sp, #0x8
00000000004f6ff4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004f6ff8	ldr	x8, [x0]
00000000004f6ffc	ldr	x8, [x8, #0x38]
00000000004f7000	mov	w1, #0xa
00000000004f7004	blr	x8
00000000004f7008	mov	x20, x0
00000000004f700c	add	x0, sp, #0x8
00000000004f7010	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f7014	mov	x0, x19
00000000004f7018	mov	x1, x20
00000000004f701c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004f7020	mov	x0, x19
00000000004f7024	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004f7028	ldp	x29, x30, [sp, #0x50]
00000000004f702c	ldp	x20, x19, [sp, #0x40]
00000000004f7030	ldp	x22, x21, [sp, #0x30]
00000000004f7034	add	sp, sp, #0x60
00000000004f7038	ret
00000000004f703c	b	0x4f7050
00000000004f7040	mov	x19, x0
00000000004f7044	add	x0, sp, #0x28
00000000004f7048	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f704c	b	0x4f7068
00000000004f7050	mov	x19, x0
00000000004f7054	add	x0, sp, #0x8
00000000004f7058	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f705c	b	0x4f7084
00000000004f7060	bl	___clang_call_terminate
00000000004f7064	mov	x19, x0
00000000004f7068	adrp	x8, 1233 ; 0x9c8000
00000000004f706c	add	x8, x8, #0xec0
00000000004f7070	add	x9, x8, #0x10
00000000004f7074	str	x9, [sp, #0x8]
00000000004f7078	ldr	x8, [x8, #0x20]
00000000004f707c	add	x0, sp, #0x8
00000000004f7080	blr	x8
00000000004f7084	mov	x0, x19
00000000004f7088	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000004f708c	bl	___clang_call_terminate
```

### `ccNormalizationInfo::DumpChanges(std::__1::vector<ccNormalizationInfo*, std::__1::allocator<ccNormalizationInfo*>> const&, bool, ccNormalizationInfo::DumpChanges_Mode)`

- **符号原名**：`__ZN19ccNormalizationInfo11DumpChangesERKNSt3__16vectorIPS_NS0_9allocatorIS2_EEEEbNS_16DumpChanges_ModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：133 行

```asm
00000000004f6c54	sub	sp, sp, #0x90
00000000004f6c58	stp	x28, x27, [sp, #0x30]
00000000004f6c5c	stp	x26, x25, [sp, #0x40]
00000000004f6c60	stp	x24, x23, [sp, #0x50]
00000000004f6c64	stp	x22, x21, [sp, #0x60]
00000000004f6c68	stp	x20, x19, [sp, #0x70]
00000000004f6c6c	stp	x29, x30, [sp, #0x80]
00000000004f6c70	add	x29, sp, #0x80
00000000004f6c74	mov	x19, x2
00000000004f6c78	mov	x21, x1
00000000004f6c7c	mov	x20, x0
00000000004f6c80	ldp	x8, x9, [x0]
00000000004f6c84	cmp	x8, x9
00000000004f6c88	b.eq	0x4f6ccc
00000000004f6c8c	mov	w11, #0x0
00000000004f6c90	mov	w10, #0x0
00000000004f6c94	ldr	x13, [x8]
00000000004f6c98	ldrb	w14, [x13]
00000000004f6c9c	cmp	w14, #0x0
00000000004f6ca0	cset	w12, ne
00000000004f6ca4	cbnz	w14, 0x4f6cb4
00000000004f6ca8	ldp	x14, x13, [x13, #0x38]
00000000004f6cac	cmp	x14, x13
00000000004f6cb0	b.eq	0x4f6cb8
00000000004f6cb4	mov	w11, #0x1
00000000004f6cb8	orr	w10, w12, w10
00000000004f6cbc	add	x8, x8, #0x8
00000000004f6cc0	cmp	x8, x9
00000000004f6cc4	b.ne	0x4f6c94
00000000004f6cc8	b	0x4f6cd4
00000000004f6ccc	mov	w10, #0x0
00000000004f6cd0	mov	w11, #0x0
00000000004f6cd4	and	w0, w11, #0x1
00000000004f6cd8	and	w1, w10, #0x1
00000000004f6cdc	bl	__ZN19ccNormalizationInfo17DumpChangesHeaderEbb
00000000004f6ce0	ldp	x24, x8, [x20]
00000000004f6ce4	cmp	x24, x8
00000000004f6ce8	b.eq	0x4f6e0c
00000000004f6cec	str	w19, [sp, #0x4]
00000000004f6cf0	mov	w22, #0x0
00000000004f6cf4	adrp	x9, 1234 ; 0x9c8000
00000000004f6cf8	add	x9, x9, #0xec0
00000000004f6cfc	ldr	x19, [x9, #0x20]
00000000004f6d00	adrp	x23, 1279 ; 0x9f5000
00000000004f6d04	add	x23, x23, #0x968
00000000004f6d08	adrp	x25, 1077 ; 0x92b000
00000000004f6d0c	add	x25, x25, #0xcbc ; literal pool for: "Component # "
00000000004f6d10	ldr	x26, [x24]
00000000004f6d14	ldp	x9, x10, [x26, #0x38]
00000000004f6d18	cmp	x9, x10
00000000004f6d1c	b.eq	0x4f6dec
00000000004f6d20	add	x0, sp, #0x8
00000000004f6d24	mov	w1, #0x0
00000000004f6d28	mov	x2, x23
00000000004f6d2c	bl	__ZN10ccIndenterC1EiR8ccOutput
00000000004f6d30	ldp	x9, x8, [x20]
00000000004f6d34	sub	x8, x8, x9
00000000004f6d38	cmp	x8, #0x9
00000000004f6d3c	b.lo	0x4f6dc4
00000000004f6d40	mov	x0, x23
00000000004f6d44	mov	x1, x25
00000000004f6d48	bl	__ZN8ccOutputlsEPKc
00000000004f6d4c	mov	x1, x22
00000000004f6d50	bl	__ZN8ccOutputlsEi
00000000004f6d54	mov	x27, x0
00000000004f6d58	ldr	w8, [x0, #0x74]
00000000004f6d5c	cbnz	w8, 0x4f6db4
00000000004f6d60	ldr	x8, [x27, #0x78]!
00000000004f6d64	ldur	x8, [x8, #-0x18]
00000000004f6d68	add	x0, x27, x8
00000000004f6d6c	add	x8, sp, #0x28
00000000004f6d70	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004f6d74	add	x0, sp, #0x28
00000000004f6d78	adrp	x1, 1198 ; 0x9a4000
00000000004f6d7c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004f6d80	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004f6d84	ldr	x8, [x0]
00000000004f6d88	ldr	x8, [x8, #0x38]
00000000004f6d8c	mov	w1, #0xa
00000000004f6d90	blr	x8
00000000004f6d94	mov	x28, x0
00000000004f6d98	add	x0, sp, #0x28
00000000004f6d9c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f6da0	mov	x0, x27
00000000004f6da4	mov	x1, x28
00000000004f6da8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004f6dac	mov	x0, x27
00000000004f6db0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004f6db4	add	x0, sp, #0x8
00000000004f6db8	mov	w1, #0x3
00000000004f6dbc	mov	x2, x23
00000000004f6dc0	bl	__ZN10ccIndenter9SetIndentEiR8ccOutput
00000000004f6dc4	mov	x0, x26
00000000004f6dc8	mov	x1, x21
00000000004f6dcc	bl	__ZNK19ccNormalizationInfo15DumpChangesBodyEbNS_16DumpChanges_ModeE
00000000004f6dd0	adrp	x8, 1234 ; 0x9c8000
00000000004f6dd4	add	x8, x8, #0xec0
00000000004f6dd8	add	x8, x8, #0x10
00000000004f6ddc	str	x8, [sp, #0x8]
00000000004f6de0	add	x0, sp, #0x8
00000000004f6de4	blr	x19
00000000004f6de8	ldr	x8, [x20, #0x8]
00000000004f6dec	add	x24, x24, #0x8
00000000004f6df0	add	w22, w22, #0x1
00000000004f6df4	cmp	x24, x8
00000000004f6df8	b.ne	0x4f6d10
00000000004f6dfc	ldr	x8, [x20]
00000000004f6e00	ldr	x0, [x8]
00000000004f6e04	ldr	w1, [sp, #0x4]
00000000004f6e08	bl	__ZNK19ccNormalizationInfo15DumpActiveRulesENS_16DumpChanges_ModeE
00000000004f6e0c	ldp	x29, x30, [sp, #0x80]
00000000004f6e10	ldp	x20, x19, [sp, #0x70]
00000000004f6e14	ldp	x22, x21, [sp, #0x60]
00000000004f6e18	ldp	x24, x23, [sp, #0x50]
00000000004f6e1c	ldp	x26, x25, [sp, #0x40]
00000000004f6e20	ldp	x28, x27, [sp, #0x30]
00000000004f6e24	add	sp, sp, #0x90
00000000004f6e28	ret
00000000004f6e2c	mov	x20, x0
00000000004f6e30	add	x0, sp, #0x28
00000000004f6e34	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004f6e38	b	0x4f6e44
00000000004f6e3c	bl	___clang_call_terminate
00000000004f6e40	mov	x20, x0
00000000004f6e44	adrp	x8, 1234 ; 0x9c8000
00000000004f6e48	add	x8, x8, #0xec0
00000000004f6e4c	add	x8, x8, #0x10
00000000004f6e50	str	x8, [sp, #0x8]
00000000004f6e54	add	x0, sp, #0x8
00000000004f6e58	blr	x19
00000000004f6e5c	mov	x0, x20
00000000004f6e60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000004f6e64	bl	___clang_call_terminate
```

### `ccNormalizationInfo::GetDriverVersion()`

- **符号原名**：`__ZN19ccNormalizationInfo16GetDriverVersionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000004f5750	sub	sp, sp, #0x70
00000000004f5754	stp	x20, x19, [sp, #0x50]
00000000004f5758	stp	x29, x30, [sp, #0x60]
00000000004f575c	add	x29, sp, #0x60
00000000004f5760	mov	x19, x8
00000000004f5764	adrp	x8, 1266 ; 0x9e7000
00000000004f5768	add	x8, x8, #0xe86
00000000004f576c	ldrh	w0, [x8]
00000000004f5770	add	x8, sp, #0x18
00000000004f5774	mov	x1, #0x0
00000000004f5778	bl	__ZN2cs8NumToStrEiPKc
00000000004f577c	add	x0, sp, #0x18
00000000004f5780	mov	w1, #0x2f
00000000004f5784	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004f5788	ldur	q0, [sp, #0x18]
00000000004f578c	str	q0, [sp, #0x30]
00000000004f5790	ldr	x8, [sp, #0x28]
00000000004f5794	str	x8, [sp, #0x40]
00000000004f5798	stp	xzr, xzr, [sp, #0x20]
00000000004f579c	str	xzr, [sp, #0x18]
00000000004f57a0	adrp	x1, 1078 ; 0x92b000
00000000004f57a4	add	x1, x1, #0xb77 ; literal pool for: "08.02.19"
00000000004f57a8	mov	x20, sp
00000000004f57ac	mov	x0, sp
00000000004f57b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004f57b4	ldrb	w8, [sp, #0x17]
00000000004f57b8	sxtb	w9, w8
00000000004f57bc	ldp	x10, x11, [sp]
00000000004f57c0	cmp	w9, #0x0
00000000004f57c4	csel	x1, x10, x20, lt
00000000004f57c8	csel	x2, x11, x8, lt
00000000004f57cc	add	x0, sp, #0x30
00000000004f57d0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004f57d4	ldr	q0, [x0]
00000000004f57d8	str	q0, [x19]
00000000004f57dc	ldr	x8, [x0, #0x10]
00000000004f57e0	str	x8, [x19, #0x10]
00000000004f57e4	stp	xzr, xzr, [x0, #0x8]
00000000004f57e8	str	xzr, [x0]
00000000004f57ec	ldrsb	w8, [sp, #0x17]
00000000004f57f0	tbz	w8, #0x1f, 0x4f57fc
00000000004f57f4	ldr	x0, [sp]
00000000004f57f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f57fc	ldrsb	w8, [sp, #0x47]
00000000004f5800	tbz	w8, #0x1f, 0x4f580c
00000000004f5804	ldr	x0, [sp, #0x30]
00000000004f5808	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f580c	ldrsb	w8, [sp, #0x2f]
00000000004f5810	tbz	w8, #0x1f, 0x4f581c
00000000004f5814	ldr	x0, [sp, #0x18]
00000000004f5818	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f581c	ldp	x29, x30, [sp, #0x60]
00000000004f5820	ldp	x20, x19, [sp, #0x50]
00000000004f5824	add	sp, sp, #0x70
00000000004f5828	ret
00000000004f582c	mov	x19, x0
00000000004f5830	ldrsb	w8, [sp, #0x17]
00000000004f5834	tbz	w8, #0x1f, 0x4f5848
00000000004f5838	ldr	x0, [sp]
00000000004f583c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f5840	b	0x4f5848
00000000004f5844	mov	x19, x0
00000000004f5848	ldrsb	w8, [sp, #0x47]
00000000004f584c	tbz	w8, #0x1f, 0x4f5860
00000000004f5850	ldr	x0, [sp, #0x30]
00000000004f5854	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f5858	b	0x4f5860
00000000004f585c	mov	x19, x0
00000000004f5860	ldrsb	w8, [sp, #0x2f]
00000000004f5864	tbz	w8, #0x1f, 0x4f5870
00000000004f5868	ldr	x0, [sp, #0x18]
00000000004f586c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f5870	mov	x0, x19
00000000004f5874	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNormalizationInfo::ccNormalizationInfo(ccNormalizationInfo const&)`

- **符号原名**：`__ZN19ccNormalizationInfoC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
0000000000509e80	stp	x24, x23, [sp, #-0x40]!
0000000000509e84	stp	x22, x21, [sp, #0x10]
0000000000509e88	stp	x20, x19, [sp, #0x20]
0000000000509e8c	stp	x29, x30, [sp, #0x30]
0000000000509e90	add	x29, sp, #0x30
0000000000509e94	mov	x22, x1
0000000000509e98	mov	x19, x0
0000000000509e9c	bl	__ZN21ccNormalizationOutputC2ERKS_
0000000000509ea0	ldr	q0, [x22, #0x60]
0000000000509ea4	ldur	w8, [x22, #0x6f]
0000000000509ea8	stur	w8, [x0, #0x6f]
0000000000509eac	str	q0, [x0, #0x60]
0000000000509eb0	add	x20, x0, #0x78
0000000000509eb4	add	x1, x22, #0x78
0000000000509eb8	mov	x0, x20
0000000000509ebc	bl	__ZN5ccSetC1ERKS_
0000000000509ec0	add	x21, x19, #0xd0
0000000000509ec4	add	x1, x22, #0xd0
0000000000509ec8	mov	x0, x21
0000000000509ecc	bl	__ZN5ccSetC1ERKS_
0000000000509ed0	ldrh	w8, [x22, #0x128]
0000000000509ed4	strh	w8, [x19, #0x128]
0000000000509ed8	add	x23, x19, #0x130
0000000000509edc	add	x1, x22, #0x130
0000000000509ee0	mov	x0, x23
0000000000509ee4	bl	__ZN5ccSetC1ERKS_
0000000000509ee8	add	x0, x19, #0x188
0000000000509eec	add	x1, x22, #0x188
0000000000509ef0	bl	__ZN5ccSetC1ERKS_
0000000000509ef4	mov	x0, x19
0000000000509ef8	ldp	x29, x30, [sp, #0x30]
0000000000509efc	ldp	x20, x19, [sp, #0x20]
0000000000509f00	ldp	x22, x21, [sp, #0x10]
0000000000509f04	ldp	x24, x23, [sp], #0x40
0000000000509f08	ret
0000000000509f0c	mov	x22, x0
0000000000509f10	mov	x0, x23
0000000000509f14	bl	__ZN5ccSetD1Ev
0000000000509f18	b	0x509f20
0000000000509f1c	mov	x22, x0
0000000000509f20	mov	x0, x21
0000000000509f24	bl	__ZN5ccSetD1Ev
0000000000509f28	b	0x509f30
0000000000509f2c	mov	x22, x0
0000000000509f30	mov	x0, x20
0000000000509f34	bl	__ZN5ccSetD1Ev
0000000000509f38	b	0x509f40
0000000000509f3c	mov	x22, x0
0000000000509f40	mov	x0, x19
0000000000509f44	bl	__ZN21ccNormalizationOutputD2Ev
0000000000509f48	mov	x0, x22
0000000000509f4c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNormalizationInfo::ComputeActiveRules() const`

- **符号原名**：`__ZNK19ccNormalizationInfo18ComputeActiveRulesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000004f64fc	sub	sp, sp, #0x80
00000000004f6500	stp	x20, x19, [sp, #0x60]
00000000004f6504	stp	x29, x30, [sp, #0x70]
00000000004f6508	add	x29, sp, #0x70
00000000004f650c	mov	x20, x0
00000000004f6510	ldr	w0, [x0, #0x6c]
00000000004f6514	add	x8, sp, #0x8
00000000004f6518	bl	__Z33ccNorm_EnumerateRulesInCategoriesj
00000000004f651c	add	x19, x20, #0x188
00000000004f6520	add	x1, sp, #0x8
00000000004f6524	mov	x0, x19
00000000004f6528	bl	__ZN5ccSetaSERKS_
00000000004f652c	add	x0, sp, #0x8
00000000004f6530	bl	__ZN5ccSetD1Ev
00000000004f6534	add	x1, x20, #0x78
00000000004f6538	mov	x0, x19
00000000004f653c	bl	__ZN5ccSetpLERKS_
00000000004f6540	add	x1, x20, #0xd0
00000000004f6544	mov	x0, x19
00000000004f6548	bl	__ZN5ccSetmIERKS_
00000000004f654c	mov	x0, x19
00000000004f6550	mov	w1, #0x40
00000000004f6554	mov	w2, #0x0
00000000004f6558	mov	w3, #0x1
00000000004f655c	bl	__ZN5ccSet6ResizeEibb
00000000004f6560	ldp	x29, x30, [sp, #0x70]
00000000004f6564	ldp	x20, x19, [sp, #0x60]
00000000004f6568	add	sp, sp, #0x80
00000000004f656c	ret
00000000004f6570	mov	x19, x0
00000000004f6574	add	x0, sp, #0x8
00000000004f6578	bl	__ZN5ccSetD1Ev
00000000004f657c	mov	x0, x19
00000000004f6580	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNormalizationInfo::~ccNormalizationInfo()`

- **符号原名**：`__ZN19ccNormalizationInfoD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000004f73c0	sub	sp, sp, #0x30
00000000004f73c4	stp	x20, x19, [sp, #0x10]
00000000004f73c8	stp	x29, x30, [sp, #0x20]
00000000004f73cc	add	x29, sp, #0x20
00000000004f73d0	mov	x19, x0
00000000004f73d4	add	x0, x0, #0x188
00000000004f73d8	bl	__ZN5ccSetD1Ev
00000000004f73dc	add	x0, x19, #0x130
00000000004f73e0	bl	__ZN5ccSetD1Ev
00000000004f73e4	add	x0, x19, #0xd0
00000000004f73e8	bl	__ZN5ccSetD1Ev
00000000004f73ec	add	x0, x19, #0x78
00000000004f73f0	bl	__ZN5ccSetD1Ev
00000000004f73f4	add	x8, x19, #0x38
00000000004f73f8	str	x8, [sp, #0x8]
00000000004f73fc	add	x0, sp, #0x8
00000000004f7400	bl	__ZNSt3__16vectorI21ccNormalizationChangeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004f7404	ldr	x0, [x19, #0x20]
00000000004f7408	cbz	x0, 0x4f7414
00000000004f740c	str	x0, [x19, #0x28]
00000000004f7410	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f7414	ldr	x0, [x19, #0x8]
00000000004f7418	cbz	x0, 0x4f7424
00000000004f741c	str	x0, [x19, #0x10]
00000000004f7420	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f7424	mov	x0, x19
00000000004f7428	ldp	x29, x30, [sp, #0x20]
00000000004f742c	ldp	x20, x19, [sp, #0x10]
00000000004f7430	add	sp, sp, #0x30
00000000004f7434	ret
```

### `ccNormalizationInfo::SetActiveRules(ccSet const&)`

- **符号原名**：`__ZN19ccNormalizationInfo14SetActiveRulesERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000003dff44	stp	x20, x19, [sp, #-0x20]!
00000000003dff48	stp	x29, x30, [sp, #0x10]
00000000003dff4c	add	x29, sp, #0x10
00000000003dff50	mov	x19, x0
00000000003dff54	add	x20, x0, #0x78
00000000003dff58	mov	x0, x20
00000000003dff5c	bl	__ZN5ccSetaSERKS_
00000000003dff60	add	x0, x19, #0xd0
00000000003dff64	bl	__ZN5ccSet5clearEv
00000000003dff68	mov	x0, x20
00000000003dff6c	mov	w1, #0x40
00000000003dff70	mov	w2, #0x0
00000000003dff74	mov	w3, #0x1
00000000003dff78	bl	__ZN5ccSet6ResizeEibb
00000000003dff7c	str	wzr, [x19, #0x6c]
00000000003dff80	add	x0, x19, #0x188
00000000003dff84	mov	w1, #0x0
00000000003dff88	ldp	x29, x30, [sp, #0x10]
00000000003dff8c	ldp	x20, x19, [sp], #0x20
00000000003dff90	b	__ZN5ccSet14EmptyAndResizeEi
```

### `ccNormalizationInfo::DisableRule(ccNormalizationRule)`

- **符号原名**：`__ZN19ccNormalizationInfo11DisableRuleE19ccNormalizationRule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000000efba4	stp	x20, x19, [sp, #-0x20]!
00000000000efba8	stp	x29, x30, [sp, #0x10]
00000000000efbac	add	x29, sp, #0x10
00000000000efbb0	mov	x19, x1
00000000000efbb4	mov	x20, x0
00000000000efbb8	add	x0, x0, #0x78
00000000000efbbc	mov	w2, #0x0
00000000000efbc0	bl	__ZN5ccSet6SetMemEib
00000000000efbc4	add	x0, x20, #0xd0
00000000000efbc8	mov	x1, x19
00000000000efbcc	mov	w2, #0x1
00000000000efbd0	bl	__ZN5ccSet6SetMemEib
00000000000efbd4	add	x0, x20, #0x188
00000000000efbd8	mov	w1, #0x0
00000000000efbdc	ldp	x29, x30, [sp, #0x10]
00000000000efbe0	ldp	x20, x19, [sp], #0x20
00000000000efbe4	b	__ZN5ccSet14EmptyAndResizeEi
```

### `ccNormalizationInfo::EnableRule(ccNormalizationRule)`

- **符号原名**：`__ZN19ccNormalizationInfo10EnableRuleE19ccNormalizationRule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000501e34	stp	x20, x19, [sp, #-0x20]!
0000000000501e38	stp	x29, x30, [sp, #0x10]
0000000000501e3c	add	x29, sp, #0x10
0000000000501e40	mov	x19, x1
0000000000501e44	mov	x20, x0
0000000000501e48	add	x0, x0, #0x78
0000000000501e4c	mov	w2, #0x1
0000000000501e50	bl	__ZN5ccSet6SetMemEib
0000000000501e54	add	x0, x20, #0xd0
0000000000501e58	mov	x1, x19
0000000000501e5c	mov	w2, #0x0
0000000000501e60	bl	__ZN5ccSet6SetMemEib
0000000000501e64	add	x0, x20, #0x188
0000000000501e68	mov	w1, #0x0
0000000000501e6c	ldp	x29, x30, [sp, #0x10]
0000000000501e70	ldp	x20, x19, [sp], #0x20
0000000000501e74	b	__ZN5ccSet14EmptyAndResizeEi
```

### `ccNormalizationInfo::IsRuleActive(ccNormalizationRule) const`

- **符号原名**：`__ZNK19ccNormalizationInfo12IsRuleActiveE19ccNormalizationRule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000004f7da8	stp	x20, x19, [sp, #-0x20]!
00000000004f7dac	stp	x29, x30, [sp, #0x10]
00000000004f7db0	add	x29, sp, #0x10
00000000004f7db4	mov	x19, x1
00000000004f7db8	mov	x20, x0
00000000004f7dbc	ldr	w8, [x0, #0x1d0]
00000000004f7dc0	cbnz	w8, 0x4f7dcc
00000000004f7dc4	mov	x0, x20
00000000004f7dc8	bl	__ZNK19ccNormalizationInfo18ComputeActiveRulesEv
00000000004f7dcc	add	x0, x20, #0x188
00000000004f7dd0	mov	x1, x19
00000000004f7dd4	ldp	x29, x30, [sp, #0x10]
00000000004f7dd8	ldp	x20, x19, [sp], #0x20
00000000004f7ddc	b	__ZNK5ccSet5IsMemEi
```


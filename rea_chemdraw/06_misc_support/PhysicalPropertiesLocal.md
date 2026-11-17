# 类反汇编规范：`PhysicalPropertiesLocal`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PhysicalPropertiesLocal::CalculateLogP(CdSelection const&) const` | 31 | Medium |
| `PhysicalPropertiesLocal::CalculateMolarRefractivity(CdSelection const&) const` | 31 | Medium |
| `PhysicalPropertiesLocal::GetChemicalPropertyString(CdSelection const&, CDXChemicalPropertyType) const` | 72 | Complex |
| `PhysicalPropertiesLocal::CalculateAllChemicalProperties(CdSelection const&) const` | 283 | Complex |
| `PhysicalPropertiesLocal::CalculateChemPropProperties(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 5 | Medium |
| `PhysicalPropertiesLocal::UpdateReportWithRDKitResults(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CdSelection const&)` | 636 | Complex |
| `PhysicalPropertiesLocal::~PhysicalPropertiesLocal()` | 17 | Medium |
| `PhysicalPropertiesLocal::~PhysicalPropertiesLocal()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PhysicalPropertiesLocal::UpdateReportWithRDKitResults(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CdSelection const&)`

- **符号原名**：`__ZN23PhysicalPropertiesLocal28UpdateReportWithRDKitResultsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：636 行

```asm
0000000000424744	sub	sp, sp, #0x1e0
0000000000424748	stp	d9, d8, [sp, #0x1a0]
000000000042474c	stp	x22, x21, [sp, #0x1b0]
0000000000424750	stp	x20, x19, [sp, #0x1c0]
0000000000424754	stp	x29, x30, [sp, #0x1d0]
0000000000424758	add	x29, sp, #0x1d0
000000000042475c	mov	x20, x1
0000000000424760	mov	x21, x0
0000000000424764	mov	x19, x8
0000000000424768	adrp	x1, 527 ; 0x633000
000000000042476c	add	x1, x1, #0x40f ; literal pool for: "by Crippen's fragmentation: J.Chem.Inf.Comput.Sci.,27,21(1987)"
0000000000424770	sub	x0, x29, #0x48
0000000000424774	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000424778	adrp	x1, 527 ; 0x633000
000000000042477c	add	x1, x1, #0x44e ; literal pool for: "by Wildman-Crippen method: J.Chem.Inf.Comput.Sci.,39,868-873(1999)"
0000000000424780	sub	x0, x29, #0x60
0000000000424784	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000424788	add	x8, sp, #0xa0
000000000042478c	sub	x0, x29, #0x48
0000000000424790	bl	__ZN12_GLOBAL__N_111EscapeRegexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000424794	sub	x0, x29, #0xa0
0000000000424798	add	x1, sp, #0xa0
000000000042479c	mov	w2, #0x0
00000000004247a0	bl	__ZNSt3__111basic_regexIcNS_12regex_traitsIcEEEC2B8ue170006INS_11char_traitsIcEENS_9allocatorIcEEEERKNS_12basic_stringIcT_T0_EENS_15regex_constants18syntax_option_typeE
00000000004247a4	stp	xzr, xzr, [x19]
00000000004247a8	str	xzr, [x19, #0x10]
00000000004247ac	ldrb	w8, [x21, #0x17]
00000000004247b0	sxtb	w9, w8
00000000004247b4	ldp	x10, x11, [x21]
00000000004247b8	cmp	w9, #0x0
00000000004247bc	csel	x1, x10, x21, lt
00000000004247c0	csel	x8, x11, x8, lt
00000000004247c4	add	x2, x1, x8
00000000004247c8	ldursb	w8, [x29, #-0x49]
00000000004247cc	ldur	x9, [x29, #-0x60]
00000000004247d0	cmp	w8, #0x0
00000000004247d4	sub	x8, x29, #0x60
00000000004247d8	csel	x4, x9, x8, lt
00000000004247dc	sub	x3, x29, #0xa0
00000000004247e0	mov	x0, x19
00000000004247e4	mov	w5, #0x0
00000000004247e8	bl	__ZNSt3__113regex_replaceB8ue170006INS_20back_insert_iteratorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_11__wrap_iterIPKcEENS_12regex_traitsIcEEcEET_SF_T0_SG_RKNS_11basic_regexIT2_T1_EEPKSI_NS_15regex_constants15match_flag_typeE
00000000004247ec	ldur	x21, [x29, #-0x70]
00000000004247f0	cbz	x21, 0x42481c
00000000004247f4	add	x8, x21, #0x8
00000000004247f8	mov	x9, #-0x1
00000000004247fc	ldaddal	x9, x8, [x8]
0000000000424800	cbnz	x8, 0x42481c
0000000000424804	ldr	x8, [x21]
0000000000424808	ldr	x8, [x8, #0x10]
000000000042480c	mov	x0, x21
0000000000424810	blr	x8
0000000000424814	mov	x0, x21
0000000000424818	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000042481c	sub	x0, x29, #0xa0
0000000000424820	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000424824	ldrsb	w8, [sp, #0xb7]
0000000000424828	tbz	w8, #0x1f, 0x424834
000000000042482c	ldr	x0, [sp, #0xa0]
0000000000424830	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424834	adrp	x1, 527 ; 0x633000
0000000000424838	add	x1, x1, #0x491 ; literal pool for: "propertyLabel"
000000000042483c	sub	x0, x29, #0xb8
0000000000424840	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000424844	adrp	x0, 497 ; 0x615000
0000000000424848	add	x0, x0, #0x82 ; literal pool for: "("
000000000042484c	add	x8, sp, #0x40
0000000000424850	sub	x1, x29, #0xb8
0000000000424854	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000424858	adrp	x1, 527 ; 0x633000
000000000042485c	add	x1, x1, #0x49f ; literal pool for: "[^ \\r\\n]*)([ ]*[-\\d\\.]*)([^\\r\\n]*)([\\r\\n]+[^\\r\\n]*)([\\r\\n]+ *"
0000000000424860	add	x0, sp, #0x40
0000000000424864	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000424868	ldr	q0, [x0]
000000000042486c	ldr	x8, [x0, #0x10]
0000000000424870	str	x8, [sp, #0xb0]
0000000000424874	str	q0, [sp, #0xa0]
0000000000424878	stp	xzr, xzr, [x0, #0x8]
000000000042487c	str	xzr, [x0]
0000000000424880	add	x21, sp, #0xe0
0000000000424884	add	x8, sp, #0xe0
0000000000424888	sub	x0, x29, #0x60
000000000042488c	bl	__ZN12_GLOBAL__N_111EscapeRegexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000424890	ldrb	w8, [sp, #0xf7]
0000000000424894	sxtb	w9, w8
0000000000424898	ldp	x10, x11, [sp, #0xe0]
000000000042489c	cmp	w9, #0x0
00000000004248a0	csel	x1, x10, x21, lt
00000000004248a4	csel	x2, x11, x8, lt
00000000004248a8	add	x0, sp, #0xa0
00000000004248ac	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004248b0	ldr	q0, [x0]
00000000004248b4	ldr	x8, [x0, #0x10]
00000000004248b8	stur	x8, [x29, #-0x90]
00000000004248bc	stur	q0, [x29, #-0xa0]
00000000004248c0	stp	xzr, xzr, [x0, #0x8]
00000000004248c4	str	xzr, [x0]
00000000004248c8	adrp	x1, 497 ; 0x615000
00000000004248cc	add	x1, x1, #0x84 ; literal pool for: ")"
00000000004248d0	sub	x0, x29, #0xa0
00000000004248d4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004248d8	ldr	q0, [x0]
00000000004248dc	ldr	x8, [x0, #0x10]
00000000004248e0	stur	x8, [x29, #-0xc0]
00000000004248e4	stur	q0, [x29, #-0xd0]
00000000004248e8	stp	xzr, xzr, [x0, #0x8]
00000000004248ec	str	xzr, [x0]
00000000004248f0	ldursb	w8, [x29, #-0x89]
00000000004248f4	tbz	w8, #0x1f, 0x424900
00000000004248f8	ldur	x0, [x29, #-0xa0]
00000000004248fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424900	ldrsb	w8, [sp, #0xf7]
0000000000424904	tbz	w8, #0x1f, 0x424910
0000000000424908	ldr	x0, [sp, #0xe0]
000000000042490c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424910	ldrsb	w8, [sp, #0xb7]
0000000000424914	tbz	w8, #0x1f, 0x424920
0000000000424918	ldr	x0, [sp, #0xa0]
000000000042491c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424920	ldrsb	w8, [sp, #0x57]
0000000000424924	tbz	w8, #0x1f, 0x424930
0000000000424928	ldr	x0, [sp, #0x40]
000000000042492c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424930	add	x0, sp, #0xa0
0000000000424934	sub	x1, x29, #0xb8
0000000000424938	mov	w2, #0x0
000000000042493c	bl	__ZNSt3__111basic_regexIcNS_12regex_traitsIcEEEC2B8ue170006INS_11char_traitsIcEENS_9allocatorIcEEEERKNS_12basic_stringIcT_T0_EENS_15regex_constants18syntax_option_typeE
0000000000424940	adrp	x1, 527 ; 0x633000
0000000000424944	add	x1, x1, #0x4dd ; literal pool for: "Log(p)"
0000000000424948	add	x0, sp, #0x80
000000000042494c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000424950	add	x21, sp, #0xe0
0000000000424954	add	x8, sp, #0xe0
0000000000424958	add	x0, sp, #0x80
000000000042495c	bl	__ZN12_GLOBAL__N_111EscapeRegexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000424960	stp	xzr, xzr, [sp, #0x40]
0000000000424964	str	xzr, [sp, #0x50]
0000000000424968	ldurb	w8, [x29, #-0xb9]
000000000042496c	sxtb	w9, w8
0000000000424970	ldp	x10, x11, [x29, #-0xd0]
0000000000424974	cmp	w9, #0x0
0000000000424978	sub	x9, x29, #0xd0
000000000042497c	csel	x1, x10, x9, lt
0000000000424980	csel	x8, x11, x8, lt
0000000000424984	add	x2, x1, x8
0000000000424988	ldrsb	w8, [sp, #0xf7]
000000000042498c	ldr	x9, [sp, #0xe0]
0000000000424990	cmp	w8, #0x0
0000000000424994	csel	x4, x9, x21, lt
0000000000424998	add	x0, sp, #0x40
000000000042499c	add	x3, sp, #0xa0
00000000004249a0	mov	w5, #0x0
00000000004249a4	bl	__ZNSt3__113regex_replaceB8ue170006INS_20back_insert_iteratorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_11__wrap_iterIPKcEENS_12regex_traitsIcEEcEET_SF_T0_SG_RKNS_11basic_regexIT2_T1_EEPKSI_NS_15regex_constants15match_flag_typeE
00000000004249a8	sub	x0, x29, #0xa0
00000000004249ac	add	x1, sp, #0x40
00000000004249b0	mov	w2, #0x0
00000000004249b4	bl	__ZNSt3__111basic_regexIcNS_12regex_traitsIcEEEC2B8ue170006INS_11char_traitsIcEENS_9allocatorIcEEEERKNS_12basic_stringIcT_T0_EENS_15regex_constants18syntax_option_typeE
00000000004249b8	ldrsb	w8, [sp, #0x57]
00000000004249bc	tbz	w8, #0x1f, 0x4249c8
00000000004249c0	ldr	x0, [sp, #0x40]
00000000004249c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004249c8	ldrsb	w8, [sp, #0xf7]
00000000004249cc	tbz	w8, #0x1f, 0x4249d8
00000000004249d0	ldr	x0, [sp, #0xe0]
00000000004249d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004249d8	ldrsb	w8, [sp, #0x97]
00000000004249dc	tbz	w8, #0x1f, 0x4249e8
00000000004249e0	ldr	x0, [sp, #0x80]
00000000004249e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004249e8	ldr	x21, [sp, #0xd0]
00000000004249ec	cbz	x21, 0x424a18
00000000004249f0	add	x8, x21, #0x8
00000000004249f4	mov	x9, #-0x1
00000000004249f8	ldaddal	x9, x8, [x8]
00000000004249fc	cbnz	x8, 0x424a18
0000000000424a00	ldr	x8, [x21]
0000000000424a04	ldr	x8, [x8, #0x10]
0000000000424a08	mov	x0, x21
0000000000424a0c	blr	x8
0000000000424a10	mov	x0, x21
0000000000424a14	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000424a18	add	x0, sp, #0xa0
0000000000424a1c	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000424a20	add	x0, sp, #0x40
0000000000424a24	sub	x1, x29, #0xb8
0000000000424a28	mov	w2, #0x0
0000000000424a2c	bl	__ZNSt3__111basic_regexIcNS_12regex_traitsIcEEEC2B8ue170006INS_11char_traitsIcEENS_9allocatorIcEEEERKNS_12basic_stringIcT_T0_EENS_15regex_constants18syntax_option_typeE
0000000000424a30	stp	xzr, xzr, [sp, #0xe0]
0000000000424a34	str	xzr, [sp, #0xf0]
0000000000424a38	ldurb	w8, [x29, #-0xb9]
0000000000424a3c	sxtb	w9, w8
0000000000424a40	ldp	x10, x11, [x29, #-0xd0]
0000000000424a44	cmp	w9, #0x0
0000000000424a48	sub	x9, x29, #0xd0
0000000000424a4c	csel	x1, x10, x9, lt
0000000000424a50	csel	x8, x11, x8, lt
0000000000424a54	add	x2, x1, x8
0000000000424a58	adrp	x4, 526 ; 0x632000
0000000000424a5c	add	x4, x4, #0x590 ; literal pool for: "MR"
0000000000424a60	add	x0, sp, #0xe0
0000000000424a64	add	x3, sp, #0x40
0000000000424a68	mov	w5, #0x0
0000000000424a6c	bl	__ZNSt3__113regex_replaceB8ue170006INS_20back_insert_iteratorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_11__wrap_iterIPKcEENS_12regex_traitsIcEEcEET_SF_T0_SG_RKNS_11basic_regexIT2_T1_EEPKSI_NS_15regex_constants15match_flag_typeE
0000000000424a70	add	x0, sp, #0xa0
0000000000424a74	add	x1, sp, #0xe0
0000000000424a78	mov	w2, #0x0
0000000000424a7c	bl	__ZNSt3__111basic_regexIcNS_12regex_traitsIcEEEC2B8ue170006INS_11char_traitsIcEENS_9allocatorIcEEEERKNS_12basic_stringIcT_T0_EENS_15regex_constants18syntax_option_typeE
0000000000424a80	ldrsb	w8, [sp, #0xf7]
0000000000424a84	tbz	w8, #0x1f, 0x424a90
0000000000424a88	ldr	x0, [sp, #0xe0]
0000000000424a8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424a90	ldr	x21, [sp, #0x70]
0000000000424a94	cbz	x21, 0x424ac0
0000000000424a98	add	x8, x21, #0x8
0000000000424a9c	mov	x9, #-0x1
0000000000424aa0	ldaddal	x9, x8, [x8]
0000000000424aa4	cbnz	x8, 0x424ac0
0000000000424aa8	ldr	x8, [x21]
0000000000424aac	ldr	x8, [x8, #0x10]
0000000000424ab0	mov	x0, x21
0000000000424ab4	blr	x8
0000000000424ab8	mov	x0, x21
0000000000424abc	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000424ac0	add	x0, sp, #0x40
0000000000424ac4	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000424ac8	add	x0, sp, #0x30
0000000000424acc	mov	x1, x20
0000000000424ad0	bl	__ZN15RDKitCalculatorC1ERK11CdSelection
0000000000424ad4	add	x0, sp, #0x30
0000000000424ad8	bl	__ZNK15RDKitCalculator13CalculateLogPEv
0000000000424adc	fmov	d8, d0
0000000000424ae0	adrp	x1, 527 ; 0x633000
0000000000424ae4	add	x1, x1, #0x4e4 ; literal pool for: "$1"
0000000000424ae8	add	x0, sp, #0x18
0000000000424aec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000424af0	mov	x20, sp
0000000000424af4	mov	x8, sp
0000000000424af8	fmov	d0, d8
0000000000424afc	bl	__ZN12_GLOBAL__N_131FormatPropertyValueForReportingEdi
0000000000424b00	ldrb	w8, [sp, #0x17]
0000000000424b04	sxtb	w9, w8
0000000000424b08	ldp	x10, x11, [sp]
0000000000424b0c	cmp	w9, #0x0
0000000000424b10	csel	x1, x10, x20, lt
0000000000424b14	csel	x2, x11, x8, lt
0000000000424b18	add	x0, sp, #0x18
0000000000424b1c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000424b20	ldr	q0, [x0]
0000000000424b24	ldr	x8, [x0, #0x10]
0000000000424b28	str	x8, [sp, #0x90]
; ... (truncated 386 instructions)
```

### `PhysicalPropertiesLocal::CalculateAllChemicalProperties(CdSelection const&) const`

- **符号原名**：`__ZNK23PhysicalPropertiesLocal30CalculateAllChemicalPropertiesERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：283 行

```asm
00000000004242c4	sub	sp, sp, #0xe0
00000000004242c8	stp	x26, x25, [sp, #0x90]
00000000004242cc	stp	x24, x23, [sp, #0xa0]
00000000004242d0	stp	x22, x21, [sp, #0xb0]
00000000004242d4	stp	x20, x19, [sp, #0xc0]
00000000004242d8	stp	x29, x30, [sp, #0xd0]
00000000004242dc	add	x29, sp, #0xd0
00000000004242e0	mov	x22, x1
00000000004242e4	mov	x23, x0
00000000004242e8	mov	x19, x8
00000000004242ec	adrp	x8, 598 ; 0x67a000
00000000004242f0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004242f4	ldr	x8, [x8]
00000000004242f8	stur	x8, [x29, #-0x48]
00000000004242fc	ldr	x8, [x1]
0000000000424300	ldr	x9, [x8, #0xb8]
0000000000424304	add	x21, sp, #0x40
0000000000424308	add	x8, sp, #0x40
000000000042430c	mov	x0, x1
0000000000424310	blr	x9
0000000000424314	add	x20, x23, #0x8
0000000000424318	ldrb	w8, [x23, #0x1f]
000000000042431c	sxtb	w9, w8
0000000000424320	ldr	x10, [x23, #0x10]
0000000000424324	cmp	w9, #0x0
0000000000424328	csel	x2, x10, x8, lt
000000000042432c	ldrb	w10, [sp, #0x57]
0000000000424330	sxtb	w9, w10
0000000000424334	ldr	x11, [sp, #0x48]
0000000000424338	cmp	w9, #0x0
000000000042433c	csel	x10, x11, x10, lt
0000000000424340	cmp	x2, x10
0000000000424344	b.ne	0x424390
0000000000424348	ldr	x10, [sp, #0x40]
000000000042434c	cmp	w9, #0x0
0000000000424350	csel	x1, x10, x21, lt
0000000000424354	tbnz	w8, #0x7, 0x424384
0000000000424358	cbz	x2, 0x424468
000000000042435c	mov	x9, x20
0000000000424360	ldrb	w10, [x9]
0000000000424364	ldrb	w11, [x1]
0000000000424368	cmp	w10, w11
000000000042436c	b.ne	0x424390
0000000000424370	add	x9, x9, #0x1
0000000000424374	add	x1, x1, #0x1
0000000000424378	subs	x8, x8, #0x1
000000000042437c	b.ne	0x424360
0000000000424380	b	0x424468
0000000000424384	ldr	x0, [x20]
0000000000424388	bl	0x575e84 ; symbol stub for: _memcmp
000000000042438c	cbz	w0, 0x424468
0000000000424390	mov	x24, x23
0000000000424394	ldr	x1, [x24, #0x28]!
0000000000424398	sub	x21, x24, #0x8
000000000042439c	mov	x0, x21
00000000004243a0	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000004243a4	stp	x24, xzr, [x24, #-0x8]
00000000004243a8	str	xzr, [x24, #0x8]
00000000004243ac	adrp	x8, 685 ; 0x6d1000
00000000004243b0	add	x8, x8, #0xf90
00000000004243b4	ldaprb	w8, [x8]
00000000004243b8	tbz	w8, #0x0, 0x424628
00000000004243bc	ldr	x8, [x23]
00000000004243c0	ldr	x8, [x8, #0x18]
00000000004243c4	mov	x0, x23
00000000004243c8	blr	x8
00000000004243cc	cbz	w0, 0x424494
00000000004243d0	mov	x0, x22
00000000004243d4	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000004243d8	bl	0x575050 ; symbol stub for: __ZNK2cs19csFormulaProperties11GetNumAtomsEv
00000000004243dc	adrp	x8, 685 ; 0x6d1000
00000000004243e0	ldr	w8, [x8, #0xf88]
00000000004243e4	scvtf	d1, w8
00000000004243e8	fcmp	d0, d1
00000000004243ec	b.hi	0x424494
00000000004243f0	add	x8, sp, #0x28
00000000004243f4	mov	x0, x22
00000000004243f8	bl	__ZN18PhysicalProperties12GetMolStringERK11CdSelection
00000000004243fc	ldrb	w9, [sp, #0x3f]
0000000000424400	sxtb	w8, w9
0000000000424404	ldr	x10, [sp, #0x30]
0000000000424408	cmp	w8, #0x0
000000000042440c	csel	x9, x10, x9, lt
0000000000424410	cbz	x9, 0x424488
0000000000424414	ldr	x8, [x23]
0000000000424418	ldr	x9, [x8, #0x70]
000000000042441c	add	x25, sp, #0x10
0000000000424420	add	x8, sp, #0x10
0000000000424424	add	x1, sp, #0x28
0000000000424428	mov	x0, x23
000000000042442c	blr	x9
0000000000424430	ldr	x1, [x23, #0x28]
0000000000424434	mov	x0, x21
0000000000424438	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000042443c	ldp	x8, x1, [sp, #0x10]
0000000000424440	stp	x8, x1, [x23, #0x20]
0000000000424444	ldr	x8, [sp, #0x20]
0000000000424448	str	x8, [x23, #0x30]
000000000042444c	cbz	x8, 0x424478
0000000000424450	add	x8, x25, #0x8
0000000000424454	str	x24, [x1, #0x10]
0000000000424458	str	x8, [sp, #0x10]
000000000042445c	stp	xzr, xzr, [x8]
0000000000424460	mov	x1, #0x0
0000000000424464	b	0x42447c
0000000000424468	add	x1, x23, #0x20
000000000042446c	mov	x0, x19
0000000000424470	bl	__ZNSt3__13mapI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS1_EENS5_INS_4pairIKS1_S7_EEEEEC2B8ue170006ERKSE_
0000000000424474	b	0x4245e0
0000000000424478	str	x24, [x21]
000000000042447c	add	x0, sp, #0x10
0000000000424480	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
0000000000424484	ldrb	w8, [sp, #0x3f]
0000000000424488	tbz	w8, #0x7, 0x424494
000000000042448c	ldr	x0, [sp, #0x28]
0000000000424490	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424494	add	x0, sp, #0x10
0000000000424498	mov	x1, x22
000000000042449c	bl	__ZN15RDKitCalculatorC1ERK11CdSelection
00000000004244a0	add	x0, sp, #0x10
00000000004244a4	bl	__ZNK15RDKitCalculator13CalculateLogPEv
00000000004244a8	add	x8, sp, #0x28
00000000004244ac	mov	w0, #0x2
00000000004244b0	mov	w1, #0x0
00000000004244b4	bl	__Z19FormatFloatingPointadb
00000000004244b8	mov	w8, #0xd
00000000004244bc	stur	w8, [x29, #-0x58]
00000000004244c0	sub	x8, x29, #0x58
00000000004244c4	str	x8, [sp, #0x60]
00000000004244c8	adrp	x2, 598 ; 0x67a000
00000000004244cc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004244d0	sub	x1, x29, #0x58
00000000004244d4	add	x3, sp, #0x60
00000000004244d8	add	x4, sp, #0x58
00000000004244dc	mov	x0, x21
00000000004244e0	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000004244e4	add	x22, x0, #0x28
00000000004244e8	ldrsb	w8, [x0, #0x3f]
00000000004244ec	tbz	w8, #0x1f, 0x4244f8
00000000004244f0	ldr	x0, [x22]
00000000004244f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004244f8	ldur	q0, [sp, #0x28]
00000000004244fc	str	q0, [x22]
0000000000424500	ldr	x8, [sp, #0x38]
0000000000424504	str	x8, [x22, #0x10]
0000000000424508	add	x0, sp, #0x10
000000000042450c	bl	__ZNK15RDKitCalculator26CalculateMolarRefractivityEv
0000000000424510	add	x8, sp, #0x28
0000000000424514	mov	w0, #0x2
0000000000424518	mov	w1, #0x0
000000000042451c	bl	__Z19FormatFloatingPointadb
0000000000424520	adrp	x1, 527 ; 0x633000
0000000000424524	add	x1, x1, #0x404 ; literal pool for: " [cm3/mol]"
0000000000424528	add	x0, sp, #0x28
000000000042452c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000424530	ldp	x22, x8, [x0]
0000000000424534	stur	x8, [x29, #-0x58]
0000000000424538	ldur	x8, [x0, #0xf]
000000000042453c	stur	x8, [x29, #-0x51]
0000000000424540	ldrsb	w24, [x0, #0x17]
0000000000424544	stp	xzr, xzr, [x0, #0x8]
0000000000424548	str	xzr, [x0]
000000000042454c	mov	w8, #0xe
0000000000424550	str	w8, [sp, #0xc]
0000000000424554	add	x8, sp, #0xc
0000000000424558	stur	x8, [x29, #-0x60]
000000000042455c	adrp	x2, 598 ; 0x67a000
0000000000424560	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000424564	add	x1, sp, #0xc
0000000000424568	sub	x3, x29, #0x60
000000000042456c	add	x4, sp, #0x68
0000000000424570	mov	x0, x21
0000000000424574	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000424578	mov	x23, x0
000000000042457c	ldrsb	w8, [x0, #0x3f]
0000000000424580	tbz	w8, #0x1f, 0x42458c
0000000000424584	ldr	x0, [x23, #0x28]
0000000000424588	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042458c	ldur	x8, [x29, #-0x58]
0000000000424590	stp	x22, x8, [x23, #0x28]
0000000000424594	ldur	x8, [x29, #-0x51]
0000000000424598	stur	x8, [x23, #0x37]
000000000042459c	strb	w24, [x23, #0x3f]
00000000004245a0	ldrsb	w8, [sp, #0x3f]
00000000004245a4	tbz	w8, #0x1f, 0x4245b0
00000000004245a8	ldr	x0, [sp, #0x28]
00000000004245ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004245b0	add	x1, sp, #0x40
00000000004245b4	mov	x0, x20
00000000004245b8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004245bc	mov	x0, x19
00000000004245c0	mov	x1, x21
00000000004245c4	bl	__ZNSt3__13mapI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS1_EENS5_INS_4pairIKS1_S7_EEEEEC2B8ue170006ERKSE_
00000000004245c8	ldr	x0, [sp, #0x18]
00000000004245cc	str	xzr, [sp, #0x18]
00000000004245d0	cbz	x0, 0x4245e0
00000000004245d4	ldr	x8, [x0]
00000000004245d8	ldr	x8, [x8, #0x8]
00000000004245dc	blr	x8
00000000004245e0	ldrsb	w8, [sp, #0x57]
00000000004245e4	tbz	w8, #0x1f, 0x4245f0
00000000004245e8	ldr	x0, [sp, #0x40]
00000000004245ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004245f0	ldur	x8, [x29, #-0x48]
00000000004245f4	adrp	x9, 598 ; 0x67a000
00000000004245f8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004245fc	ldr	x9, [x9]
0000000000424600	cmp	x9, x8
0000000000424604	b.ne	0x424624
0000000000424608	ldp	x29, x30, [sp, #0xd0]
000000000042460c	ldp	x20, x19, [sp, #0xc0]
0000000000424610	ldp	x22, x21, [sp, #0xb0]
0000000000424614	ldp	x24, x23, [sp, #0xa0]
0000000000424618	ldp	x26, x25, [sp, #0x90]
000000000042461c	add	sp, sp, #0xe0
0000000000424620	ret
0000000000424624	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000424628	adrp	x0, 685 ; 0x6d1000
000000000042462c	add	x0, x0, #0xf90
0000000000424630	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000424634	cbz	w0, 0x4243bc
0000000000424638	mov	w8, #0x63
000000000042463c	adrp	x9, 685 ; 0x6d1000
0000000000424640	str	w8, [x9, #0xf88]
0000000000424644	adrp	x0, 685 ; 0x6d1000
0000000000424648	add	x0, x0, #0xf90
000000000042464c	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000424650	b	0x4243bc
0000000000424654	mov	x23, x0
0000000000424658	ldrsb	w8, [sp, #0x3f]
000000000042465c	tbz	w8, #0x1f, 0x424704
0000000000424660	ldr	x0, [sp, #0x28]
0000000000424664	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424668	b	0x424704
000000000042466c	b	0x424700
0000000000424670	mov	x23, x0
0000000000424674	tbz	w24, #0x1f, 0x424688
0000000000424678	mov	x0, x22
000000000042467c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424680	b	0x424688
0000000000424684	mov	x23, x0
0000000000424688	ldrsb	w8, [sp, #0x3f]
000000000042468c	tbz	w8, #0x1f, 0x4246bc
0000000000424690	ldr	x0, [sp, #0x28]
0000000000424694	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000424698	b	0x4246bc
000000000042469c	mov	x22, x0
00000000004246a0	ldrsb	w8, [sp, #0x3f]
00000000004246a4	tbz	w8, #0x1f, 0x4246d0
00000000004246a8	ldr	x0, [sp, #0x28]
; ... (truncated 33 instructions)
```

### `PhysicalPropertiesLocal::GetChemicalPropertyString(CdSelection const&, CDXChemicalPropertyType) const`

- **符号原名**：`__ZNK23PhysicalPropertiesLocal25GetChemicalPropertyStringERK11CdSelection23CDXChemicalPropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000004241a4	sub	sp, sp, #0x50
00000000004241a8	stp	x22, x21, [sp, #0x20]
00000000004241ac	stp	x20, x19, [sp, #0x30]
00000000004241b0	stp	x29, x30, [sp, #0x40]
00000000004241b4	add	x29, sp, #0x40
00000000004241b8	mov	x20, x2
00000000004241bc	mov	x19, x8
00000000004241c0	add	x21, sp, #0x8
00000000004241c4	add	x8, sp, #0x8
00000000004241c8	bl	__ZNK23PhysicalPropertiesLocal30CalculateAllChemicalPropertiesERK11CdSelection
00000000004241cc	ldr	x13, [sp, #0x10]
00000000004241d0	cbz	x13, 0x42421c
00000000004241d4	add	x9, x21, #0x8
00000000004241d8	mov	x8, x9
00000000004241dc	mov	x10, x13
00000000004241e0	mov	x11, x8
00000000004241e4	ldr	w12, [x13, #0x20]
00000000004241e8	add	x8, x13, #0x8
00000000004241ec	cmp	w12, w20
00000000004241f0	csel	x13, x8, x13, lt
00000000004241f4	csel	x8, x11, x10, lt
00000000004241f8	ldr	x13, [x13]
00000000004241fc	cbnz	x13, 0x4241dc
0000000000424200	cmp	x8, x9
0000000000424204	b.eq	0x42421c
0000000000424208	cmp	w12, w20
000000000042420c	csel	x9, x11, x10, lt
0000000000424210	ldr	w9, [x9, #0x20]
0000000000424214	cmp	w9, w20
0000000000424218	b.le	0x42424c
000000000042421c	adrp	x1, 496 ; 0x614000
0000000000424220	add	x1, x1, #0xcff ; literal pool for: ""
0000000000424224	mov	x0, x19
0000000000424228	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000042422c	ldr	x1, [sp, #0x10]
0000000000424230	add	x0, sp, #0x8
0000000000424234	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
0000000000424238	ldp	x29, x30, [sp, #0x40]
000000000042423c	ldp	x20, x19, [sp, #0x30]
0000000000424240	ldp	x22, x21, [sp, #0x20]
0000000000424244	add	sp, sp, #0x50
0000000000424248	ret
000000000042424c	ldrsb	w9, [x8, #0x3f]
0000000000424250	tbnz	w9, #0x1f, 0x424268
0000000000424254	ldr	q0, [x8, #0x28]!
0000000000424258	ldr	x8, [x8, #0x10]
000000000042425c	str	x8, [x19, #0x10]
0000000000424260	str	q0, [x19]
0000000000424264	b	0x42422c
0000000000424268	ldp	x1, x2, [x8, #0x28]
000000000042426c	mov	x0, x19
0000000000424270	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000424274	b	0x42422c
0000000000424278	mov	x20, x0
000000000042427c	ldr	x1, [sp, #0x10]
0000000000424280	add	x0, sp, #0x8
0000000000424284	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
0000000000424288	b	0x424290
000000000042428c	mov	x20, x0
0000000000424290	mov	x0, x20
0000000000424294	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000424298	adrp	x1, 496 ; 0x614000
000000000042429c	add	x1, x1, #0xcff ; literal pool for: ""
00000000004242a0	mov	x0, x19
00000000004242a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004242a8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000004242ac	b	0x424238
00000000004242b0	mov	x19, x0
00000000004242b4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000004242b8	mov	x0, x19
00000000004242bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000004242c0	bl	___clang_call_terminate
```

### `PhysicalPropertiesLocal::CalculateLogP(CdSelection const&) const`

- **符号原名**：`__ZNK23PhysicalPropertiesLocal13CalculateLogPERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000004240ac	sub	sp, sp, #0x40
00000000004240b0	stp	d9, d8, [sp, #0x10]
00000000004240b4	stp	x20, x19, [sp, #0x20]
00000000004240b8	stp	x29, x30, [sp, #0x30]
00000000004240bc	add	x29, sp, #0x30
00000000004240c0	mov	x0, sp
00000000004240c4	bl	__ZN15RDKitCalculatorC1ERK11CdSelection
00000000004240c8	mov	x0, sp
00000000004240cc	bl	__ZNK15RDKitCalculator13CalculateLogPEv
00000000004240d0	fmov	d8, d0
00000000004240d4	ldr	x0, [sp, #0x8]
00000000004240d8	str	xzr, [sp, #0x8]
00000000004240dc	cbz	x0, 0x4240ec
00000000004240e0	ldr	x8, [x0]
00000000004240e4	ldr	x8, [x8, #0x8]
00000000004240e8	blr	x8
00000000004240ec	fmov	d0, d8
00000000004240f0	ldp	x29, x30, [sp, #0x30]
00000000004240f4	ldp	x20, x19, [sp, #0x20]
00000000004240f8	ldp	d9, d8, [sp, #0x10]
00000000004240fc	add	sp, sp, #0x40
0000000000424100	ret
0000000000424104	mov	x19, x0
0000000000424108	ldr	x0, [sp, #0x8]
000000000042410c	str	xzr, [sp, #0x8]
0000000000424110	cbz	x0, 0x424120
0000000000424114	ldr	x8, [x0]
0000000000424118	ldr	x8, [x8, #0x8]
000000000042411c	blr	x8
0000000000424120	mov	x0, x19
0000000000424124	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalPropertiesLocal::CalculateMolarRefractivity(CdSelection const&) const`

- **符号原名**：`__ZNK23PhysicalPropertiesLocal26CalculateMolarRefractivityERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
0000000000424128	sub	sp, sp, #0x40
000000000042412c	stp	d9, d8, [sp, #0x10]
0000000000424130	stp	x20, x19, [sp, #0x20]
0000000000424134	stp	x29, x30, [sp, #0x30]
0000000000424138	add	x29, sp, #0x30
000000000042413c	mov	x0, sp
0000000000424140	bl	__ZN15RDKitCalculatorC1ERK11CdSelection
0000000000424144	mov	x0, sp
0000000000424148	bl	__ZNK15RDKitCalculator26CalculateMolarRefractivityEv
000000000042414c	fmov	d8, d0
0000000000424150	ldr	x0, [sp, #0x8]
0000000000424154	str	xzr, [sp, #0x8]
0000000000424158	cbz	x0, 0x424168
000000000042415c	ldr	x8, [x0]
0000000000424160	ldr	x8, [x8, #0x8]
0000000000424164	blr	x8
0000000000424168	fmov	d0, d8
000000000042416c	ldp	x29, x30, [sp, #0x30]
0000000000424170	ldp	x20, x19, [sp, #0x20]
0000000000424174	ldp	d9, d8, [sp, #0x10]
0000000000424178	add	sp, sp, #0x40
000000000042417c	ret
0000000000424180	mov	x19, x0
0000000000424184	ldr	x0, [sp, #0x8]
0000000000424188	str	xzr, [sp, #0x8]
000000000042418c	cbz	x0, 0x42419c
0000000000424190	ldr	x8, [x0]
0000000000424194	ldr	x8, [x8, #0x8]
0000000000424198	blr	x8
000000000042419c	mov	x0, x19
00000000004241a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalPropertiesLocal::~PhysicalPropertiesLocal()`

- **符号原名**：`__ZN23PhysicalPropertiesLocalD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000425338	stp	x20, x19, [sp, #-0x20]!
000000000042533c	stp	x29, x30, [sp, #0x10]
0000000000425340	add	x29, sp, #0x10
0000000000425344	mov	x19, x0
0000000000425348	adrp	x8, 642 ; 0x6a7000
000000000042534c	add	x8, x8, #0x18
0000000000425350	str	x8, [x0], #0x20
0000000000425354	ldr	x1, [x19, #0x28]
0000000000425358	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000042535c	ldrsb	w8, [x19, #0x1f]
0000000000425360	tbz	w8, #0x1f, 0x42536c
0000000000425364	ldr	x0, [x19, #0x8]
0000000000425368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042536c	mov	x0, x19
0000000000425370	ldp	x29, x30, [sp, #0x10]
0000000000425374	ldp	x20, x19, [sp], #0x20
0000000000425378	ret
```

### `PhysicalPropertiesLocal::~PhysicalPropertiesLocal()`

- **符号原名**：`__ZN23PhysicalPropertiesLocalD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000042537c	stp	x20, x19, [sp, #-0x20]!
0000000000425380	stp	x29, x30, [sp, #0x10]
0000000000425384	add	x29, sp, #0x10
0000000000425388	mov	x19, x0
000000000042538c	adrp	x8, 642 ; 0x6a7000
0000000000425390	add	x8, x8, #0x18
0000000000425394	str	x8, [x0], #0x20
0000000000425398	ldr	x1, [x19, #0x28]
000000000042539c	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000004253a0	ldrsb	w8, [x19, #0x1f]
00000000004253a4	tbz	w8, #0x1f, 0x4253b0
00000000004253a8	ldr	x0, [x19, #0x8]
00000000004253ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004253b0	mov	x0, x19
00000000004253b4	ldp	x29, x30, [sp, #0x10]
00000000004253b8	ldp	x20, x19, [sp], #0x20
00000000004253bc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `PhysicalPropertiesLocal::CalculateChemPropProperties(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK23PhysicalPropertiesLocal27CalculateChemPropPropertiesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000424730	str	xzr, [x8, #0x10]
0000000000424734	mov	x9, x8
0000000000424738	str	xzr, [x9, #0x8]!
000000000042473c	str	x9, [x8]
0000000000424740	ret
```


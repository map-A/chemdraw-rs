# 类反汇编规范：`ccNorm_RuleDescription`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccNorm_RuleDescription::NumRules()` | 2 | Trivial/Inline |
| `ccNorm_RuleDescription::GetRule(ccNormalizationRule)` | 5 | Medium |
| `ccNorm_RuleDescription::RuleNameToNumber(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 102 | Complex |
| `ccNorm_RuleDescription::RulesInCategory(ccNormalizationCategory)` | 66 | Complex |
| `ccNorm_RuleDescription::BaseNames(ccSet const&)` | 47 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccNorm_RuleDescription::RuleNameToNumber(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN22ccNorm_RuleDescription16RuleNameToNumberERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
00000000004f5894	sub	sp, sp, #0x90
00000000004f5898	stp	x26, x25, [sp, #0x40]
00000000004f589c	stp	x24, x23, [sp, #0x50]
00000000004f58a0	stp	x22, x21, [sp, #0x60]
00000000004f58a4	stp	x20, x19, [sp, #0x70]
00000000004f58a8	stp	x29, x30, [sp, #0x80]
00000000004f58ac	add	x29, sp, #0x80
00000000004f58b0	ldrsb	w8, [x0, #0x17]
00000000004f58b4	tbnz	w8, #0x1f, 0x4f58cc
00000000004f58b8	ldr	q0, [x0]
00000000004f58bc	str	q0, [sp, #0x20]
00000000004f58c0	ldr	x8, [x0, #0x10]
00000000004f58c4	str	x8, [sp, #0x30]
00000000004f58c8	b	0x4f58d8
00000000004f58cc	ldp	x1, x2, [x0]
00000000004f58d0	add	x0, sp, #0x20
00000000004f58d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004f58d8	adrp	x1, 1056 ; 0x915000
00000000004f58dc	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000004f58e0	adrp	x2, 1056 ; 0x915000
00000000004f58e4	add	x2, x2, #0x2f9 ; literal pool for: ""
00000000004f58e8	add	x0, sp, #0x20
00000000004f58ec	mov	w3, #0x1
00000000004f58f0	mov	w4, #0x0
00000000004f58f4	bl	__ZN2cs14str_replace_ipERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcS9_NS_11csMatchCaseEb
00000000004f58f8	adrp	x1, 1060 ; 0x919000
00000000004f58fc	add	x1, x1, #0x27f ; literal pool for: "_"
00000000004f5900	adrp	x2, 1056 ; 0x915000
00000000004f5904	add	x2, x2, #0x2f9 ; literal pool for: ""
00000000004f5908	add	x24, sp, #0x20
00000000004f590c	add	x0, sp, #0x20
00000000004f5910	mov	w3, #0x1
00000000004f5914	mov	w4, #0x0
00000000004f5918	bl	__ZN2cs14str_replace_ipERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcS9_NS_11csMatchCaseEb
00000000004f591c	mov	x22, #0x0
00000000004f5920	adrp	x25, 1265 ; 0x9e6000
00000000004f5924	add	x25, x25, #0x9e8
00000000004f5928	mov	w23, #0x1
00000000004f592c	add	x26, sp, #0x8
00000000004f5930	adrp	x19, 1060 ; 0x919000
00000000004f5934	add	x19, x19, #0x27f ; literal pool for: "_"
00000000004f5938	adrp	x20, 1056 ; 0x915000
00000000004f593c	add	x20, x20, #0x2f9 ; literal pool for: ""
00000000004f5940	ldr	x1, [x25]
00000000004f5944	add	x0, sp, #0x8
00000000004f5948	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004f594c	add	x0, sp, #0x8
00000000004f5950	mov	x1, x19
00000000004f5954	mov	x2, x20
00000000004f5958	mov	w3, #0x1
00000000004f595c	mov	w4, #0x0
00000000004f5960	bl	__ZN2cs14str_replace_ipERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcS9_NS_11csMatchCaseEb
00000000004f5964	ldrsb	w8, [sp, #0x37]
00000000004f5968	ldr	x9, [sp, #0x20]
00000000004f596c	cmp	w8, #0x0
00000000004f5970	csel	x1, x9, x24, lt
00000000004f5974	ldrsb	w8, [sp, #0x1f]
00000000004f5978	ldr	x9, [sp, #0x8]
00000000004f597c	cmp	w8, #0x0
00000000004f5980	csel	x0, x9, x26, lt
00000000004f5984	mov	w2, #0x0
00000000004f5988	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
00000000004f598c	mov	x21, x0
00000000004f5990	ldrsb	w8, [sp, #0x1f]
00000000004f5994	tbz	w8, #0x1f, 0x4f59a0
00000000004f5998	ldr	x0, [sp, #0x8]
00000000004f599c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f59a0	tbnz	w21, #0x0, 0x4f59c0
00000000004f59a4	cmp	x22, #0x3f
00000000004f59a8	add	x8, x22, #0x1
00000000004f59ac	cset	w23, lo
00000000004f59b0	add	x25, x25, #0x20
00000000004f59b4	mov	x22, x8
00000000004f59b8	cmp	x8, #0x40
00000000004f59bc	b.ne	0x4f5940
00000000004f59c0	ldrsb	w8, [sp, #0x37]
00000000004f59c4	tbz	w8, #0x1f, 0x4f59d0
00000000004f59c8	ldr	x0, [sp, #0x20]
00000000004f59cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f59d0	tst	w23, #0x1
00000000004f59d4	csinv	w0, w22, wzr, ne
00000000004f59d8	ldp	x29, x30, [sp, #0x80]
00000000004f59dc	ldp	x20, x19, [sp, #0x70]
00000000004f59e0	ldp	x22, x21, [sp, #0x60]
00000000004f59e4	ldp	x24, x23, [sp, #0x50]
00000000004f59e8	ldp	x26, x25, [sp, #0x40]
00000000004f59ec	add	sp, sp, #0x90
00000000004f59f0	ret
00000000004f59f4	b	0x4f59f8
00000000004f59f8	mov	x19, x0
00000000004f59fc	b	0x4f5a14
00000000004f5a00	mov	x19, x0
00000000004f5a04	ldrsb	w8, [sp, #0x1f]
00000000004f5a08	tbz	w8, #0x1f, 0x4f5a14
00000000004f5a0c	ldr	x0, [sp, #0x8]
00000000004f5a10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f5a14	ldrsb	w8, [sp, #0x37]
00000000004f5a18	tbz	w8, #0x1f, 0x4f5a24
00000000004f5a1c	ldr	x0, [sp, #0x20]
00000000004f5a20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f5a24	mov	x0, x19
00000000004f5a28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNorm_RuleDescription::RulesInCategory(ccNormalizationCategory)`

- **符号原名**：`__ZN22ccNorm_RuleDescription15RulesInCategoryE23ccNormalizationCategory`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000004f5a2c	stp	x20, x19, [sp, #-0x20]!
00000000004f5a30	stp	x29, x30, [sp, #0x10]
00000000004f5a34	add	x29, sp, #0x10
00000000004f5a38	mov	x20, x0
00000000004f5a3c	mov	x19, x8
00000000004f5a40	mov	x0, x8
00000000004f5a44	mov	w1, #0x40
00000000004f5a48	bl	__ZN5ccSetC1Ei
00000000004f5a4c	cmp	w20, #0x1f
00000000004f5a50	b.gt	0x4f5a8c
00000000004f5a54	sub	w8, w20, #0x1
00000000004f5a58	cmp	w8, #0x7
00000000004f5a5c	b.hi	0x4f5ac8
00000000004f5a60	mov	w1, #0x0
00000000004f5a64	mov	w2, #0x15
00000000004f5a68	adrp	x9, 1138 ; 0x967000
00000000004f5a6c	add	x9, x9, #0xd7b
00000000004f5a70	adr	x10, #16
00000000004f5a74	ldrb	w11, [x9, x8]
00000000004f5a78	add	x10, x10, x11, lsl #2
00000000004f5a7c	br	x10
00000000004f5a80	mov	x0, x19
00000000004f5a84	bl	__ZN5ccSet5clearEv
00000000004f5a88	b	0x4f5b14
00000000004f5a8c	cmp	w20, #0x7f
00000000004f5a90	b.gt	0x4f5aac
00000000004f5a94	cmp	w20, #0x20
00000000004f5a98	b.eq	0x4f5afc
00000000004f5a9c	cmp	w20, #0x40
00000000004f5aa0	b.ne	0x4f5b14
00000000004f5aa4	mov	w1, #0x3c
00000000004f5aa8	b	0x4f5b08
00000000004f5aac	cmp	w20, #0x80
00000000004f5ab0	b.eq	0x4f5b04
00000000004f5ab4	cmp	w20, #0x100
00000000004f5ab8	b.ne	0x4f5b14
00000000004f5abc	mov	w2, #0x3f
00000000004f5ac0	mov	w1, #0x3e
00000000004f5ac4	b	0x4f5af0
00000000004f5ac8	cmp	w20, #0x10
00000000004f5acc	b.ne	0x4f5b14
00000000004f5ad0	mov	w2, #0x2c
00000000004f5ad4	mov	w1, #0x16
00000000004f5ad8	b	0x4f5af0
00000000004f5adc	mov	w2, #0x2f
00000000004f5ae0	mov	w1, #0x2d
00000000004f5ae4	b	0x4f5af0
00000000004f5ae8	mov	w2, #0x3a
00000000004f5aec	mov	w1, #0x30
00000000004f5af0	mov	x0, x19
00000000004f5af4	bl	__ZN5ccSet9FillRangeEii
00000000004f5af8	b	0x4f5b14
00000000004f5afc	mov	w1, #0x3b
00000000004f5b00	b	0x4f5b08
00000000004f5b04	mov	w1, #0x3d
00000000004f5b08	mov	x0, x19
00000000004f5b0c	mov	w2, #0x1
00000000004f5b10	bl	__ZN5ccSet6SetMemEib
00000000004f5b14	ldp	x29, x30, [sp, #0x10]
00000000004f5b18	ldp	x20, x19, [sp], #0x20
00000000004f5b1c	ret
00000000004f5b20	mov	x20, x0
00000000004f5b24	mov	x0, x19
00000000004f5b28	bl	__ZN5ccSetD1Ev
00000000004f5b2c	mov	x0, x20
00000000004f5b30	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNorm_RuleDescription::BaseNames(ccSet const&)`

- **符号原名**：`__ZN22ccNorm_RuleDescription9BaseNamesERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000004f5b34	stp	x22, x21, [sp, #-0x30]!
00000000004f5b38	stp	x20, x19, [sp, #0x10]
00000000004f5b3c	stp	x29, x30, [sp, #0x20]
00000000004f5b40	add	x29, sp, #0x20
00000000004f5b44	mov	x20, x0
00000000004f5b48	mov	x19, x8
00000000004f5b4c	stp	xzr, xzr, [x8]
00000000004f5b50	str	xzr, [x8, #0x10]
00000000004f5b54	mov	w1, #-0x1
00000000004f5b58	bl	__ZNK5ccSet7NextMemEi
00000000004f5b5c	mov	x21, x0
00000000004f5b60	adrp	x22, 1265 ; 0x9e6000
00000000004f5b64	add	x22, x22, #0x9e0
00000000004f5b68	cmn	w21, #0x1
00000000004f5b6c	b.eq	0x4f5bbc
00000000004f5b70	ldrb	w8, [x19, #0x17]
00000000004f5b74	sxtb	w9, w8
00000000004f5b78	ldr	x10, [x19, #0x8]
00000000004f5b7c	cmp	w9, #0x0
00000000004f5b80	csel	x8, x10, x8, lt
00000000004f5b84	cbz	x8, 0x4f5b94
00000000004f5b88	mov	x0, x19
00000000004f5b8c	mov	w1, #0x2c
00000000004f5b90	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004f5b94	sxtw	x8, w21
00000000004f5b98	add	x8, x22, x8, lsl #5
00000000004f5b9c	ldr	x1, [x8, #0x8]
00000000004f5ba0	mov	x0, x19
00000000004f5ba4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004f5ba8	mov	x0, x20
00000000004f5bac	mov	x1, x21
00000000004f5bb0	bl	__ZNK5ccSet7NextMemEi
00000000004f5bb4	mov	x21, x0
00000000004f5bb8	b	0x4f5b68
00000000004f5bbc	ldp	x29, x30, [sp, #0x20]
00000000004f5bc0	ldp	x20, x19, [sp, #0x10]
00000000004f5bc4	ldp	x22, x21, [sp], #0x30
00000000004f5bc8	ret
00000000004f5bcc	b	0x4f5bd4
00000000004f5bd0	b	0x4f5bd4
00000000004f5bd4	mov	x20, x0
00000000004f5bd8	ldrsb	w8, [x19, #0x17]
00000000004f5bdc	tbz	w8, #0x1f, 0x4f5be8
00000000004f5be0	ldr	x0, [x19]
00000000004f5be4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f5be8	mov	x0, x20
00000000004f5bec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNorm_RuleDescription::GetRule(ccNormalizationRule)`

- **符号原名**：`__ZN22ccNorm_RuleDescription7GetRuleE19ccNormalizationRule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004f5880	sxtw	x8, w0
00000000004f5884	adrp	x9, 1265 ; 0x9e6000
00000000004f5888	add	x9, x9, #0x9e0
00000000004f588c	add	x0, x9, x8, lsl #5
00000000004f5890	ret
```


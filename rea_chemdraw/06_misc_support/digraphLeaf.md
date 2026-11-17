# 类反汇编规范：`digraphLeaf`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `digraphLeaf::SetRule(ccCIPRuleLevel)` | 32 | Medium |
| `digraphLeaf::~digraphLeaf()` | 1 | Trivial/Inline |
| `digraphLeaf::~digraphLeaf()` | 5 | Medium |
| `digraphLeaf::TetStereoMatters()` | 2 | Trivial/Inline |
| `digraphLeaf::digraphLeaf(ccStereoCIP const*, ccMolecule const*, int, bool, double, hierarchicalDigraph*, ccCIPRuleLevel, int, bool)` | 165 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `digraphLeaf::digraphLeaf(ccStereoCIP const*, ccMolecule const*, int, bool, double, hierarchicalDigraph*, ccCIPRuleLevel, int, bool)`

- **符号原名**：`__ZN11digraphLeafC2EPK11ccStereoCIPPK10ccMoleculeibdP19hierarchicalDigraph14ccCIPRuleLevelib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：165 行

```asm
0000000000302970	sub	sp, sp, #0x80
0000000000302974	stp	d9, d8, [sp, #0x10]
0000000000302978	stp	x28, x27, [sp, #0x20]
000000000030297c	stp	x26, x25, [sp, #0x30]
0000000000302980	stp	x24, x23, [sp, #0x40]
0000000000302984	stp	x22, x21, [sp, #0x50]
0000000000302988	stp	x20, x19, [sp, #0x60]
000000000030298c	stp	x29, x30, [sp, #0x70]
0000000000302990	add	x29, sp, #0x70
0000000000302994	mov	x24, x7
0000000000302998	mov	x20, x6
000000000030299c	mov	x25, x5
00000000003029a0	fmov	d8, d0
00000000003029a4	mov	x26, x4
00000000003029a8	mov	x23, x3
00000000003029ac	mov	x21, x2
00000000003029b0	mov	x22, x1
00000000003029b4	mov	x19, x0
00000000003029b8	ldrb	w5, [x29, #0x10]
00000000003029bc	mov	x4, x6
00000000003029c0	bl	__ZN19hierarchicalDigraphC2EPK11ccStereoCIPPK10ccMoleculei14ccCIPRuleLevelb
00000000003029c4	adrp	x27, 1731 ; 0x9c5000
00000000003029c8	add	x27, x27, #0xa78
00000000003029cc	str	x27, [x0]
00000000003029d0	str	d8, [x0, #0x10]
00000000003029d4	str	x25, [x0, #0x68]
00000000003029d8	str	w24, [x0, #0x1c]
00000000003029dc	fcmp	d8, #0.0
00000000003029e0	ccmp	w26, #0x0, #0x4, ne
00000000003029e4	b.eq	0x302b98
00000000003029e8	cmn	w23, #0x1
00000000003029ec	b.eq	0x302a28
00000000003029f0	ldr	x8, [x21]
00000000003029f4	ldr	x8, [x8, #0x198]
00000000003029f8	mov	x0, x21
00000000003029fc	mov	x1, x23
0000000000302a00	blr	x8
0000000000302a04	ldr	w24, [x0, #0x14]
0000000000302a08	ldr	x8, [x21]
0000000000302a0c	ldr	x8, [x8, #0x198]
0000000000302a10	mov	x0, x21
0000000000302a14	mov	x1, x23
0000000000302a18	blr	x8
0000000000302a1c	ldr	w8, [x0, #0x30]
0000000000302a20	sub	w23, w24, w8
0000000000302a24	b	0x302a34
0000000000302a28	fmov	d0, #0.50000000
0000000000302a2c	fadd	d0, d8, d0
0000000000302a30	fcvtzs	w23, d0
0000000000302a34	cmp	w23, #0x1
0000000000302a38	b.eq	0x302b98
0000000000302a3c	bl	__Z11csGetPTablev
0000000000302a40	mov	x0, x23
0000000000302a44	bl	__ZN2cs15csPeriodicTable13IsAlkaliMetalEi
0000000000302a48	tbnz	w0, #0x0, 0x302b98
0000000000302a4c	bl	__Z11csGetPTablev
0000000000302a50	tbnz	w23, #0x0, 0x302b6c
0000000000302a54	bl	__Z11csGetPTablev
0000000000302a58	mov	x0, x23
0000000000302a5c	bl	__ZN2cs15csPeriodicTable10IsNobleGasEi
0000000000302a60	tbnz	w0, #0x0, 0x302b98
0000000000302a64	mov	w26, #0x0
0000000000302a68	add	x23, x19, #0x28
0000000000302a6c	add	x8, x19, #0x38
0000000000302a70	str	x8, [sp, #0x8]
0000000000302a74	mov	w28, #0x63
0000000000302a78	mov	w0, #0x78
0000000000302a7c	bl	0x889298 ; symbol stub for: __Znwm
0000000000302a80	mov	x25, x0
0000000000302a84	mov	x1, x22
0000000000302a88	mov	x2, x21
0000000000302a8c	mov	w3, #-0x1
0000000000302a90	mov	x4, x20
0000000000302a94	mov	w5, #0x0
0000000000302a98	bl	__ZN19hierarchicalDigraphC2EPK11ccStereoCIPPK10ccMoleculei14ccCIPRuleLevelb
0000000000302a9c	str	x27, [x25]
0000000000302aa0	str	xzr, [x25, #0x10]
0000000000302aa4	str	x19, [x25, #0x68]
0000000000302aa8	str	w28, [x25, #0x1c]
0000000000302aac	ldp	x9, x8, [x19, #0x30]
0000000000302ab0	cmp	x9, x8
0000000000302ab4	b.hs	0x302ac4
0000000000302ab8	str	x25, [x9], #0x8
0000000000302abc	str	x9, [x19, #0x30]
0000000000302ac0	b	0x302b54
0000000000302ac4	ldr	x10, [x23]
0000000000302ac8	sub	x9, x9, x10
0000000000302acc	asr	x24, x9, #3
0000000000302ad0	add	x9, x24, #0x1
0000000000302ad4	lsr	x11, x9, #61
0000000000302ad8	cbnz	x11, 0x302bcc
0000000000302adc	sub	x8, x8, x10
0000000000302ae0	asr	x10, x8, #2
0000000000302ae4	cmp	x10, x9
0000000000302ae8	csel	x9, x10, x9, hi
0000000000302aec	mov	x10, #0x7ffffffffffffff8
0000000000302af0	cmp	x8, x10
0000000000302af4	mov	x8, #0x1fffffffffffffff
0000000000302af8	csel	x1, x9, x8, lo
0000000000302afc	cbz	x1, 0x302b0c
0000000000302b00	ldr	x0, [sp, #0x8]
0000000000302b04	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19hierarchicalDigraphEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000302b08	b	0x302b10
0000000000302b0c	mov	x0, #0x0
0000000000302b10	add	x9, x0, x24, lsl #3
0000000000302b14	mov	x10, x9
0000000000302b18	str	x25, [x10], #0x8
0000000000302b1c	ldp	x11, x8, [x19, #0x28]
0000000000302b20	cmp	x8, x11
0000000000302b24	b.eq	0x302b3c
0000000000302b28	ldr	x12, [x8, #-0x8]!
0000000000302b2c	str	x12, [x9, #-0x8]!
0000000000302b30	cmp	x8, x11
0000000000302b34	b.ne	0x302b28
0000000000302b38	ldr	x8, [x23]
0000000000302b3c	add	x11, x0, x1, lsl #3
0000000000302b40	stp	x9, x10, [x19, #0x28]
0000000000302b44	str	x11, [x19, #0x38]
0000000000302b48	cbz	x8, 0x302b54
0000000000302b4c	mov	x0, x8
0000000000302b50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000302b54	add	w26, w26, #0x1
0000000000302b58	cmp	w26, #0x3
0000000000302b5c	b.ne	0x302a78
0000000000302b60	mov	x0, x19
0000000000302b64	bl	__ZN19hierarchicalDigraph22UpdateChildrenOrderingEv
0000000000302b68	b	0x302b98
0000000000302b6c	mov	w8, w23
0000000000302b70	cmp	w23, #0x35
0000000000302b74	mov	w9, #0x1
0000000000302b78	lsl	x8, x9, x8
0000000000302b7c	mov	x9, #0x200
0000000000302b80	movk	x9, #0x2, lsl #16
0000000000302b84	movk	x9, #0x8, lsl #32
0000000000302b88	movk	x9, #0x20, lsl #48
0000000000302b8c	and	x8, x8, x9
0000000000302b90	ccmp	x8, #0x0, #0x4, ls
0000000000302b94	b.eq	0x302bc0
0000000000302b98	mov	x0, x19
0000000000302b9c	ldp	x29, x30, [sp, #0x70]
0000000000302ba0	ldp	x20, x19, [sp, #0x60]
0000000000302ba4	ldp	x22, x21, [sp, #0x50]
0000000000302ba8	ldp	x24, x23, [sp, #0x40]
0000000000302bac	ldp	x26, x25, [sp, #0x30]
0000000000302bb0	ldp	x28, x27, [sp, #0x20]
0000000000302bb4	ldp	d9, d8, [sp, #0x10]
0000000000302bb8	add	sp, sp, #0x80
0000000000302bbc	ret
0000000000302bc0	cmp	w23, #0x55
0000000000302bc4	b.ne	0x302a54
0000000000302bc8	b	0x302b98
0000000000302bcc	mov	x0, x23
0000000000302bd0	bl	__ZNKSt3__16vectorIP19hierarchicalDigraphNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000302bd4	brk	#0x1
0000000000302bd8	b	0x302bf0
0000000000302bdc	b	0x302bf0
0000000000302be0	mov	x20, x0
0000000000302be4	mov	x0, x25
0000000000302be8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000302bec	b	0x302bf4
0000000000302bf0	mov	x20, x0
0000000000302bf4	mov	x0, x19
0000000000302bf8	bl	__ZN19hierarchicalDigraphD2Ev
0000000000302bfc	mov	x0, x20
0000000000302c00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `digraphLeaf::SetRule(ccCIPRuleLevel)`

- **符号原名**：`__ZN11digraphLeaf7SetRuleE14ccCIPRuleLevel`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000002fdd64	stp	x20, x19, [sp, #-0x20]!
00000000002fdd68	stp	x29, x30, [sp, #0x10]
00000000002fdd6c	add	x29, sp, #0x10
00000000002fdd70	cbz	x0, 0x2fddd8
00000000002fdd74	mov	x19, x0
00000000002fdd78	ldr	w8, [x0, #0x18]
00000000002fdd7c	cmp	w8, w1
00000000002fdd80	b.eq	0x2fddd8
00000000002fdd84	str	w1, [x19, #0x18]
00000000002fdd88	cmp	w1, #0x2
00000000002fdd8c	b.ne	0x2fddd8
00000000002fdd90	ldr	w1, [x19, #0x8]
00000000002fdd94	cmn	w1, #0x1
00000000002fdd98	b.eq	0x2fddd8
00000000002fdd9c	ldr	x0, [x19, #0x20]
00000000002fdda0	ldr	x8, [x0]
00000000002fdda4	ldr	x8, [x8, #0x198]
00000000002fdda8	blr	x8
00000000002fddac	ldrh	w8, [x0, #0x38]
00000000002fddb0	ldr	w9, [x0, #0x14]
00000000002fddb4	scvtf	d0, w9
00000000002fddb8	cbz	w8, 0x2fddd4
00000000002fddbc	sub	w8, w8, w9
00000000002fddc0	scvtf	d1, w8
00000000002fddc4	mov	x8, #0x4059000000000000
00000000002fddc8	fmov	d2, x8
00000000002fddcc	fdiv	d1, d1, d2
00000000002fddd0	fadd	d0, d1, d0
00000000002fddd4	str	d0, [x19, #0x10]
00000000002fddd8	ldp	x29, x30, [sp, #0x10]
00000000002fdddc	ldp	x20, x19, [sp], #0x20
00000000002fdde0	ret
```

### `digraphLeaf::~digraphLeaf()`

- **符号原名**：`__ZN11digraphLeafD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000302954	stp	x29, x30, [sp, #-0x10]!
0000000000302958	mov	x29, sp
000000000030295c	bl	__ZN19hierarchicalDigraphD2Ev
0000000000302960	ldp	x29, x30, [sp], #0x10
0000000000302964	b	0x889280 ; symbol stub for: __ZdlPv
```


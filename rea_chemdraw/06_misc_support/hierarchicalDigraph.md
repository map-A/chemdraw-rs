# 类反汇编规范：`hierarchicalDigraph`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：30

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `hierarchicalDigraph::operator=(hierarchicalDigraph const&)` | 33 | Complex |
| `hierarchicalDigraph::Compare(hierarchicalDigraph const&, ccCIPRuleLevel) const` | 910 | Complex |
| `hierarchicalDigraph::DBDescriptor(int, hierarchicalDigraph const*, bool) const` | 359 | Complex |
| `hierarchicalDigraph::GetFirstDescriptors(hierarchicalDigraph const**, std::__1::vector<ccCIPAtomType, std::__1::allocator<ccCIPAtomType>>*, bool, bool*, int) const` | 355 | Complex |
| `hierarchicalDigraph::MaxDescriptorDepth(int) const` | 31 | Medium |
| `hierarchicalDigraph::GetAllDescriptors(std::__1::vector<std::__1::vector<ccCIPAtomType, std::__1::allocator<ccCIPAtomType>>, std::__1::allocator<std::__1::vector<ccCIPAtomType, std::__1::allocator<ccCIPAtomType>>>>*, hierarchicalDigraph const*, int, int) const` | 152 | Complex |
| `hierarchicalDigraph::GetOrderedChildren() const` | 76 | Complex |
| `hierarchicalDigraph::IsOrdered() const` | 144 | Complex |
| `hierarchicalDigraph::NeedsMoreDepth() const` | 36 | Complex |
| `hierarchicalDigraph::DigraphOf(int) const` | 36 | Complex |
| `hierarchicalDigraph::ValueOf(int) const` | 34 | Complex |
| `hierarchicalDigraph::hierarchicalDigraph(hierarchicalDigraph const&)` | 133 | Complex |
| `hierarchicalDigraph::hierarchicalDigraph(hierarchicalDigraph const&)` | 1 | Trivial/Inline |
| `hierarchicalDigraph::hierarchicalDigraph(ccStereoCIP const*, ccMolecule const*, int, std::__1::vector<hierarchicalDigraph*, std::__1::allocator<hierarchicalDigraph*>>*, ccCIPRuleLevel, bool, int)` | 1629 | Complex |
| `hierarchicalDigraph::UpdateChildrenOrdering()` | 147 | Complex |
| `hierarchicalDigraph::hierarchicalDigraph(ccStereoCIP const*, ccMolecule const*, int, std::__1::vector<hierarchicalDigraph*, std::__1::allocator<hierarchicalDigraph*>>*, ccCIPRuleLevel, bool, int)` | 1 | Trivial/Inline |
| `hierarchicalDigraph::~hierarchicalDigraph()` | 48 | Complex |
| `hierarchicalDigraph::~hierarchicalDigraph()` | 1 | Trivial/Inline |
| `hierarchicalDigraph::~hierarchicalDigraph()` | 5 | Medium |
| `hierarchicalDigraph::Dump(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>) const` | 281 | Complex |
| `hierarchicalDigraph::SetRule(ccCIPRuleLevel)` | 42 | Complex |
| `hierarchicalDigraph::TetStereoMatters()` | 50 | Complex |
| `hierarchicalDigraph::HasPotentialTetStereo() const` | 32 | Medium |
| `hierarchicalDigraph::HasUndeterminedChildren() const` | 82 | Complex |
| `hierarchicalDigraph::DBStereoMatters(bool)` | 71 | Complex |
| `hierarchicalDigraph::ReverseDigraph(hierarchicalDigraph const*, std::__1::vector<hierarchicalDigraph*, std::__1::allocator<hierarchicalDigraph*>>*) const` | 146 | Complex |
| `hierarchicalDigraph::AssignAuxDescriptors(ccCIPRuleLevel)` | 416 | Complex |
| `hierarchicalDigraph::IsProchiral() const` | 28 | Medium |
| `hierarchicalDigraph::GetDuplicatedDistance() const` | 2 | Trivial/Inline |
| `hierarchicalDigraph::hierarchicalDigraph(ccStereoCIP const*, ccMolecule const*, int, ccCIPRuleLevel, bool)` | 152 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `hierarchicalDigraph::hierarchicalDigraph(ccStereoCIP const*, ccMolecule const*, int, std::__1::vector<hierarchicalDigraph*, std::__1::allocator<hierarchicalDigraph*>>*, ccCIPRuleLevel, bool, int)`

- **符号原名**：`__ZN19hierarchicalDigraphC2EPK11ccStereoCIPPK10ccMoleculeiPNSt3__16vectorIPS_NS6_9allocatorIS8_EEEE14ccCIPRuleLevelbi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1629 行

```asm
00000000002fb9bc	sub	sp, sp, #0x120
00000000002fb9c0	stp	d9, d8, [sp, #0xb0]
00000000002fb9c4	stp	x28, x27, [sp, #0xc0]
00000000002fb9c8	stp	x26, x25, [sp, #0xd0]
00000000002fb9cc	stp	x24, x23, [sp, #0xe0]
00000000002fb9d0	stp	x22, x21, [sp, #0xf0]
00000000002fb9d4	stp	x20, x19, [sp, #0x100]
00000000002fb9d8	stp	x29, x30, [sp, #0x110]
00000000002fb9dc	add	x29, sp, #0x110
00000000002fb9e0	str	w7, [sp, #0x34]
00000000002fb9e4	str	x4, [sp, #0x78]
00000000002fb9e8	mov	x19, x0
00000000002fb9ec	adrp	x8, 1738 ; 0x9c5000
00000000002fb9f0	add	x8, x8, #0xa30
00000000002fb9f4	str	x8, [x0]
00000000002fb9f8	str	x3, [sp, #0x58]
00000000002fb9fc	str	w3, [x0, #0x8]
00000000002fba00	str	xzr, [x0, #0x10]
00000000002fba04	stur	w5, [x29, #-0x84]
00000000002fba08	stp	w5, wzr, [x0, #0x18]
00000000002fba0c	str	x2, [x0, #0x20]
00000000002fba10	mov	x10, x0
00000000002fba14	str	xzr, [x10, #0x28]!
00000000002fba18	stp	xzr, xzr, [x0, #0x30]
00000000002fba1c	str	x1, [x0, #0x48]
00000000002fba20	movi.2d	v0, #0000000000000000
00000000002fba24	mov	x20, x0
00000000002fba28	str	q0, [x20, #0x50]!
00000000002fba2c	str	q0, [x0, #0x60]
00000000002fba30	strb	w6, [x0, #0x70]
00000000002fba34	strb	wzr, [x0, #0x71]
00000000002fba38	str	wzr, [x0, #0x74]
00000000002fba3c	ldr	w8, [x1, #0x168]
00000000002fba40	add	w9, w8, #0x1
00000000002fba44	stur	x1, [x29, #-0x80]
00000000002fba48	str	w9, [x1, #0x168]
00000000002fba4c	str	w8, [x0, #0x40]
00000000002fba50	mov	w0, #0x18
00000000002fba54	stp	x10, x2, [x29, #-0x78]
00000000002fba58	str	x20, [sp, #0x18]
00000000002fba5c	bl	0x889298 ; symbol stub for: __Znwm
00000000002fba60	mov	x21, x0
00000000002fba64	stp	xzr, xzr, [x0]
00000000002fba68	str	xzr, [x0, #0x10]
00000000002fba6c	mov	w0, #0x8
00000000002fba70	bl	0x889298 ; symbol stub for: __Znwm
00000000002fba74	mov	x8, x0
00000000002fba78	str	x21, [x8], #0x8
00000000002fba7c	stp	x0, x8, [x19, #0x50]
00000000002fba80	str	x8, [x19, #0x60]
00000000002fba84	mov	w0, #0x8
00000000002fba88	bl	0x889298 ; symbol stub for: __Znwm
00000000002fba8c	mov	x8, x0
00000000002fba90	str	x19, [x8], #0x8
00000000002fba94	stp	x0, x8, [x21]
00000000002fba98	str	x8, [x21, #0x10]
00000000002fba9c	ldur	x8, [x29, #-0x80]
00000000002fbaa0	ldr	x0, [x8, #0x170]
00000000002fbaa4	ldr	w1, [x0, #0x10]
00000000002fbaa8	cbz	w1, 0x2fbad0
00000000002fbaac	ldr	x8, [x0]
00000000002fbab0	ldr	x8, [x8, #0x20]
00000000002fbab4	blr	x8
00000000002fbab8	ldr	x8, [sp, #0x58]
00000000002fbabc	cmp	w8, #0x0
00000000002fbac0	cset	w8, lt
00000000002fbac4	orr	w8, w8, w0
00000000002fbac8	tbz	w8, #0x0, 0x2fbad8
00000000002fbacc	b	0x2fd13c
00000000002fbad0	ldr	x8, [sp, #0x58]
00000000002fbad4	tbnz	w8, #0x1f, 0x2fd13c
00000000002fbad8	ldur	x0, [x29, #-0x70]
00000000002fbadc	ldr	x8, [x0]
00000000002fbae0	ldr	x8, [x8, #0x130]
00000000002fbae4	blr	x8
00000000002fbae8	ldr	x1, [sp, #0x58]
00000000002fbaec	cmp	w0, w1
00000000002fbaf0	b.le	0x2fd13c
00000000002fbaf4	mov	x0, x19
00000000002fbaf8	bl	__ZNK19hierarchicalDigraph7ValueOfEi
00000000002fbafc	str	d0, [x19, #0x10]
00000000002fbb00	ldr	x9, [sp, #0x78]
00000000002fbb04	ldp	x8, x9, [x9]
00000000002fbb08	cmp	x8, x9
00000000002fbb0c	b.eq	0x2fbb7c
00000000002fbb10	mov	x10, x8
00000000002fbb14	ldr	x12, [sp, #0x58]
00000000002fbb18	ldr	x11, [x10]
00000000002fbb1c	ldr	w11, [x11, #0x8]
00000000002fbb20	cmp	w11, w12
00000000002fbb24	b.eq	0x2fbb88
00000000002fbb28	add	x10, x10, #0x8
00000000002fbb2c	cmp	x10, x9
00000000002fbb30	b.ne	0x2fbb18
00000000002fbb34	sub	x10, x9, x8
00000000002fbb38	asr	x20, x10, #3
00000000002fbb3c	adrp	x10, 1775 ; 0x9ea000
00000000002fbb40	ldrb	w10, [x10, #0x1ac]
00000000002fbb44	cmp	w10, #0x0
00000000002fbb48	mov	w10, #0x3
00000000002fbb4c	mov	w11, #0xf
00000000002fbb50	csel	x10, x11, x10, ne
00000000002fbb54	cmp	x20, x10
00000000002fbb58	b.ls	0x2fbd2c
00000000002fbb5c	mov	w10, #0x1
00000000002fbb60	ldr	x11, [x9, #-0x8]!
00000000002fbb64	ldrb	w12, [x11, #0x71]
00000000002fbb68	cbnz	w12, 0x2fd13c
00000000002fbb6c	strb	w10, [x11, #0x71]
00000000002fbb70	cmp	x9, x8
00000000002fbb74	b.ne	0x2fbb60
00000000002fbb78	b	0x2fd13c
00000000002fbb7c	mov	x20, #0x0
00000000002fbb80	mov	x10, #0x0
00000000002fbb84	b	0x2fbd30
00000000002fbb88	sub	x8, x9, x8
00000000002fbb8c	adrp	x9, 1775 ; 0x9ea000
00000000002fbb90	ldrb	w9, [x9, #0x1ac]
00000000002fbb94	cmp	w9, #0x0
00000000002fbb98	mov	w9, #0x3
00000000002fbb9c	mov	w10, #0xf
00000000002fbba0	csel	x9, x10, x9, ne
00000000002fbba4	cmp	x9, x8, asr #3
00000000002fbba8	ldr	x21, [sp, #0x58]
00000000002fbbac	b.lo	0x2fd13c
00000000002fbbb0	ldur	x0, [x29, #-0x70]
00000000002fbbb4	ldr	x8, [x0]
00000000002fbbb8	ldr	x8, [x8, #0x198]
00000000002fbbbc	mov	x1, x21
00000000002fbbc0	blr	x8
00000000002fbbc4	ldr	w20, [x0, #0x14]
00000000002fbbc8	ldur	x0, [x29, #-0x70]
00000000002fbbcc	ldr	x8, [x0]
00000000002fbbd0	ldr	x8, [x8, #0x198]
00000000002fbbd4	mov	x1, x21
00000000002fbbd8	blr	x8
00000000002fbbdc	ldr	w8, [x0, #0x30]
00000000002fbbe0	sub	w21, w20, w8
00000000002fbbe4	cmp	w21, #0x1
00000000002fbbe8	b.eq	0x2fd13c
00000000002fbbec	bl	__Z11csGetPTablev
00000000002fbbf0	mov	x0, x21
00000000002fbbf4	bl	__ZN2cs15csPeriodicTable13IsAlkaliMetalEi
00000000002fbbf8	tbnz	w0, #0x0, 0x2fd13c
00000000002fbbfc	bl	__Z11csGetPTablev
00000000002fbc00	mov	x0, x21
00000000002fbc04	bl	__ZN2cs15csPeriodicTable9IsHalogenEi
00000000002fbc08	tbnz	w0, #0x0, 0x2fd13c
00000000002fbc0c	bl	__Z11csGetPTablev
00000000002fbc10	mov	x0, x21
00000000002fbc14	bl	__ZN2cs15csPeriodicTable10IsNobleGasEi
00000000002fbc18	tbnz	w0, #0x0, 0x2fd13c
00000000002fbc1c	mov	w20, #0x0
00000000002fbc20	add	x24, x19, #0x38
00000000002fbc24	mov	w21, #0x63
00000000002fbc28	mov	x23, #0x7ffffffffffffff8
00000000002fbc2c	mov	x26, #0x1fffffffffffffff
00000000002fbc30	adrp	x27, 1738 ; 0x9c5000
00000000002fbc34	add	x27, x27, #0xa78
00000000002fbc38	mov	w0, #0x78
00000000002fbc3c	bl	0x889298 ; symbol stub for: __Znwm
00000000002fbc40	mov	x25, x0
00000000002fbc44	ldur	x1, [x29, #-0x80]
00000000002fbc48	ldur	x2, [x29, #-0x70]
00000000002fbc4c	mov	w3, #-0x1
00000000002fbc50	ldur	w4, [x29, #-0x84]
00000000002fbc54	mov	w5, #0x0
00000000002fbc58	bl	__ZN19hierarchicalDigraphC2EPK11ccStereoCIPPK10ccMoleculei14ccCIPRuleLevelb
00000000002fbc5c	str	x27, [x25]
00000000002fbc60	str	xzr, [x25, #0x10]
00000000002fbc64	str	x19, [x25, #0x68]
00000000002fbc68	str	w21, [x25, #0x1c]
00000000002fbc6c	ldp	x9, x8, [x19, #0x30]
00000000002fbc70	cmp	x9, x8
00000000002fbc74	b.hs	0x2fbc84
00000000002fbc78	str	x25, [x9], #0x8
00000000002fbc7c	str	x9, [x19, #0x30]
00000000002fbc80	b	0x2fbd14
00000000002fbc84	ldur	x10, [x29, #-0x78]
00000000002fbc88	ldr	x10, [x10]
00000000002fbc8c	sub	x9, x9, x10
00000000002fbc90	asr	x28, x9, #3
00000000002fbc94	add	x9, x28, #0x1
00000000002fbc98	lsr	x11, x9, #61
00000000002fbc9c	cbnz	x11, 0x2fd1e4
00000000002fbca0	sub	x8, x8, x10
00000000002fbca4	asr	x10, x8, #2
00000000002fbca8	cmp	x10, x9
00000000002fbcac	csel	x9, x10, x9, hi
00000000002fbcb0	cmp	x8, x23
00000000002fbcb4	csel	x1, x9, x26, lo
00000000002fbcb8	cbz	x1, 0x2fbcc8
00000000002fbcbc	mov	x0, x24
00000000002fbcc0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19hierarchicalDigraphEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002fbcc4	b	0x2fbccc
00000000002fbcc8	mov	x0, #0x0
00000000002fbccc	add	x9, x0, x28, lsl #3
00000000002fbcd0	mov	x10, x9
00000000002fbcd4	str	x25, [x10], #0x8
00000000002fbcd8	ldp	x11, x8, [x19, #0x28]
00000000002fbcdc	cmp	x8, x11
00000000002fbce0	b.eq	0x2fbcfc
00000000002fbce4	ldr	x12, [x8, #-0x8]!
00000000002fbce8	str	x12, [x9, #-0x8]!
00000000002fbcec	cmp	x8, x11
00000000002fbcf0	b.ne	0x2fbce4
00000000002fbcf4	ldur	x8, [x29, #-0x78]
00000000002fbcf8	ldr	x8, [x8]
00000000002fbcfc	add	x11, x0, x1, lsl #3
00000000002fbd00	stp	x9, x10, [x19, #0x28]
00000000002fbd04	str	x11, [x19, #0x38]
00000000002fbd08	cbz	x8, 0x2fbd14
00000000002fbd0c	mov	x0, x8
00000000002fbd10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fbd14	add	w20, w20, #0x1
00000000002fbd18	cmp	w20, #0x3
00000000002fbd1c	b.ne	0x2fbc38
00000000002fbd20	mov	x0, x19
00000000002fbd24	bl	__ZN19hierarchicalDigraph22UpdateChildrenOrderingEv
00000000002fbd28	b	0x2fd13c
00000000002fbd2c	ldur	x10, [x9, #-0x8]
00000000002fbd30	str	x10, [x19, #0x68]
00000000002fbd34	ldr	x11, [sp, #0x78]
00000000002fbd38	mov	x0, x11
00000000002fbd3c	ldr	x10, [x0, #0x10]!
00000000002fbd40	cmp	x9, x10
00000000002fbd44	b.hs	0x2fbd54
00000000002fbd48	str	x19, [x9], #0x8
00000000002fbd4c	str	x9, [x11, #0x8]
00000000002fbd50	b	0x2fbde0
00000000002fbd54	add	x9, x20, #0x1
00000000002fbd58	lsr	x11, x9, #61
00000000002fbd5c	cbnz	x11, 0x2fd1cc
00000000002fbd60	mov	x11, #0x7ffffffffffffff8
00000000002fbd64	sub	x8, x10, x8
00000000002fbd68	asr	x10, x8, #2
00000000002fbd6c	cmp	x10, x9
00000000002fbd70	csel	x9, x10, x9, hi
00000000002fbd74	cmp	x8, x11
00000000002fbd78	mov	x8, #0x1fffffffffffffff
00000000002fbd7c	csel	x1, x9, x8, lo
00000000002fbd80	cbz	x1, 0x2fbd8c
00000000002fbd84	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19hierarchicalDigraphEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002fbd88	b	0x2fbd90
00000000002fbd8c	mov	x0, #0x0
00000000002fbd90	add	x9, x0, x20, lsl #3
00000000002fbd94	add	x8, x0, x1, lsl #3
00000000002fbd98	mov	x10, x9
00000000002fbd9c	str	x19, [x10], #0x8
00000000002fbda0	ldr	x11, [sp, #0x78]
; ... (truncated 1379 instructions)
```

### `hierarchicalDigraph::Compare(hierarchicalDigraph const&, ccCIPRuleLevel) const`

- **符号原名**：`__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：910 行

```asm
00000000002f93a4	sub	sp, sp, #0x130
00000000002f93a8	stp	x28, x27, [sp, #0xd0]
00000000002f93ac	stp	x26, x25, [sp, #0xe0]
00000000002f93b0	stp	x24, x23, [sp, #0xf0]
00000000002f93b4	stp	x22, x21, [sp, #0x100]
00000000002f93b8	stp	x20, x19, [sp, #0x110]
00000000002f93bc	stp	x29, x30, [sp, #0x120]
00000000002f93c0	add	x29, sp, #0x120
00000000002f93c4	mov	x25, x1
00000000002f93c8	mov	x20, x0
00000000002f93cc	ldr	w8, [x0, #0x18]
00000000002f93d0	cmp	w8, w2
00000000002f93d4	csel	w28, w8, w2, lt
00000000002f93d8	ldr	x19, [x0, #0x48]
00000000002f93dc	ldr	w8, [x0, #0x40]
00000000002f93e0	ldr	w9, [x1, #0x40]
00000000002f93e4	add	x0, x19, #0x150
00000000002f93e8	stp	w8, w9, [x29, #-0x88]
00000000002f93ec	sub	x1, x29, #0x88
00000000002f93f0	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEE8ccHDCompEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE4findIS3_EENS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEERKT_
00000000002f93f4	add	x8, x19, #0x158
00000000002f93f8	add	x9, x0, #0x24
00000000002f93fc	cmp	x8, x0
00000000002f9400	csel	x8, xzr, x9, eq
00000000002f9404	b.eq	0x2f942c
00000000002f9408	ldr	w9, [x8, #0x4]
00000000002f940c	cmp	w9, w28
00000000002f9410	b.gt	0x2f941c
00000000002f9414	ldr	w22, [x8]
00000000002f9418	cbnz	w22, 0x2f9580
00000000002f941c	cmp	w9, w28
00000000002f9420	b.ne	0x2f942c
00000000002f9424	ldr	w22, [x8]
00000000002f9428	b	0x2f9580
00000000002f942c	ldp	x8, x9, [x20, #0x50]
00000000002f9430	subs	x10, x9, x8
00000000002f9434	asr	x10, x10, #3
00000000002f9438	b.eq	0x2f9510
00000000002f943c	mov	x12, #0x0
00000000002f9440	ldp	x13, x11, [x25, #0x50]
00000000002f9444	sub	x11, x11, x13
00000000002f9448	asr	x11, x11, #3
00000000002f944c	cmp	x10, #0x1
00000000002f9450	csinc	x14, x10, xzr, hi
00000000002f9454	cmp	x11, x12
00000000002f9458	b.ls	0x2f951c
00000000002f945c	ldr	x15, [x8, x12, lsl #3]
00000000002f9460	ldp	x15, x17, [x15]
00000000002f9464	ldr	x16, [x13, x12, lsl #3]
00000000002f9468	ldp	x0, x1, [x16]
00000000002f946c	sub	x16, x1, x0
00000000002f9470	asr	x16, x16, #3
00000000002f9474	subs	x17, x17, x15
00000000002f9478	asr	x17, x17, #3
00000000002f947c	b.eq	0x2f94f0
00000000002f9480	cmp	x17, #0x1
00000000002f9484	csinc	x1, x17, xzr, hi
00000000002f9488	mov	x2, x16
00000000002f948c	cbz	x2, 0x2f94f0
00000000002f9490	ldr	x4, [x15]
00000000002f9494	ldr	x3, [x0]
00000000002f9498	ldr	x5, [x4, #0x68]
00000000002f949c	cbz	x5, 0x2f94c4
00000000002f94a0	ldr	x6, [x3, #0x68]
00000000002f94a4	cmp	x6, x5
00000000002f94a8	b.ne	0x2f94c4
00000000002f94ac	ldrb	w6, [x4, #0x70]
00000000002f94b0	ldrb	w5, [x3, #0x70]
00000000002f94b4	cbz	w6, 0x2f94c0
00000000002f94b8	cbnz	w5, 0x2f94c4
00000000002f94bc	b	0x2f9534
00000000002f94c0	cbnz	w5, 0x2f954c
00000000002f94c4	ldr	d0, [x4, #0x10]
00000000002f94c8	ldr	d1, [x3, #0x10]
00000000002f94cc	fcmp	d0, d1
00000000002f94d0	b.mi	0x2f9534
00000000002f94d4	fcmp	d1, d0
00000000002f94d8	b.mi	0x2f954c
00000000002f94dc	sub	x2, x2, #0x1
00000000002f94e0	add	x0, x0, #0x8
00000000002f94e4	add	x15, x15, #0x8
00000000002f94e8	subs	x1, x1, #0x1
00000000002f94ec	b.ne	0x2f948c
00000000002f94f0	cmp	x17, x16
00000000002f94f4	b.lo	0x2f9524
00000000002f94f8	cmp	x16, x17
00000000002f94fc	b.lo	0x2f9564
00000000002f9500	add	x12, x12, #0x1
00000000002f9504	cmp	x12, x14
00000000002f9508	b.ne	0x2f9454
00000000002f950c	b	0x2f951c
00000000002f9510	ldp	x12, x11, [x25, #0x50]
00000000002f9514	sub	x11, x11, x12
00000000002f9518	asr	x11, x11, #3
00000000002f951c	cmp	x10, x11
00000000002f9520	b.hs	0x2f955c
00000000002f9524	ldr	x0, [x20, #0x48]
00000000002f9528	ldr	w1, [x20, #0x40]
00000000002f952c	ldr	w2, [x25, #0x40]
00000000002f9530	b	0x2f9540
00000000002f9534	ldr	x0, [x20, #0x48]
00000000002f9538	ldr	w1, [x4, #0x40]
00000000002f953c	ldr	w2, [x3, #0x40]
00000000002f9540	mov	w22, #-0x1
00000000002f9544	mov	w3, #-0x1
00000000002f9548	b	0x2f9578
00000000002f954c	ldr	x0, [x20, #0x48]
00000000002f9550	ldr	w1, [x4, #0x40]
00000000002f9554	ldr	w2, [x3, #0x40]
00000000002f9558	b	0x2f9570
00000000002f955c	cmp	x11, x10
00000000002f9560	b.hs	0x2f95a4
00000000002f9564	ldr	x0, [x20, #0x48]
00000000002f9568	ldr	w1, [x20, #0x40]
00000000002f956c	ldr	w2, [x25, #0x40]
00000000002f9570	mov	w22, #0x1
00000000002f9574	mov	w3, #0x1
00000000002f9578	mov	x4, x28
00000000002f957c	bl	__ZNK11ccStereoCIP7AddCompEiii14ccCIPRuleLevel
00000000002f9580	mov	x0, x22
00000000002f9584	ldp	x29, x30, [sp, #0x120]
00000000002f9588	ldp	x20, x19, [sp, #0x110]
00000000002f958c	ldp	x22, x21, [sp, #0x100]
00000000002f9590	ldp	x24, x23, [sp, #0xf0]
00000000002f9594	ldp	x26, x25, [sp, #0xe0]
00000000002f9598	ldp	x28, x27, [sp, #0xd0]
00000000002f959c	add	sp, sp, #0x130
00000000002f95a0	ret
00000000002f95a4	cmp	x9, x8
00000000002f95a8	b.eq	0x2f9694
00000000002f95ac	mov	x19, #0x0
00000000002f95b0	ldp	x11, x10, [x25, #0x50]
00000000002f95b4	sub	x10, x10, x11
00000000002f95b8	cmp	x19, x10, asr #3
00000000002f95bc	b.hs	0x2f9698
00000000002f95c0	ldr	x10, [x8, x19, lsl #3]
00000000002f95c4	ldp	x10, x11, [x10]
00000000002f95c8	cmp	x11, x10
00000000002f95cc	b.eq	0x2f9680
00000000002f95d0	ldr	x9, [x25, #0x50]
00000000002f95d4	ldr	x9, [x9, x19, lsl #3]
00000000002f95d8	ldp	x9, x11, [x9]
00000000002f95dc	cmp	x11, x9
00000000002f95e0	b.eq	0x2f967c
00000000002f95e4	mov	x21, #0x0
00000000002f95e8	ldr	x22, [x10, x21, lsl #3]
00000000002f95ec	ldr	x23, [x9, x21, lsl #3]
00000000002f95f0	ldr	x8, [x22]
00000000002f95f4	ldr	x8, [x8, #0x10]
00000000002f95f8	mov	x0, x22
00000000002f95fc	blr	x8
00000000002f9600	mov	x24, x0
00000000002f9604	ldr	x8, [x23]
00000000002f9608	ldr	x8, [x8, #0x10]
00000000002f960c	mov	x0, x23
00000000002f9610	blr	x8
00000000002f9614	cmp	w24, w0
00000000002f9618	b.lt	0x2f9bc4
00000000002f961c	ldr	x8, [x23]
00000000002f9620	ldr	x8, [x8, #0x10]
00000000002f9624	mov	x0, x23
00000000002f9628	blr	x8
00000000002f962c	mov	x24, x0
00000000002f9630	ldr	x8, [x22]
00000000002f9634	ldr	x8, [x8, #0x10]
00000000002f9638	mov	x0, x22
00000000002f963c	blr	x8
00000000002f9640	cmp	w24, w0
00000000002f9644	b.lt	0x2f9bd4
00000000002f9648	add	x21, x21, #0x1
00000000002f964c	ldr	x8, [x20, #0x50]
00000000002f9650	ldr	x9, [x8, x19, lsl #3]
00000000002f9654	ldp	x10, x11, [x9]
00000000002f9658	sub	x9, x11, x10
00000000002f965c	cmp	x21, x9, asr #3
00000000002f9660	b.hs	0x2f967c
00000000002f9664	ldr	x9, [x25, #0x50]
00000000002f9668	ldr	x9, [x9, x19, lsl #3]
00000000002f966c	ldp	x9, x11, [x9]
00000000002f9670	sub	x11, x11, x9
00000000002f9674	cmp	x21, x11, asr #3
00000000002f9678	b.lo	0x2f95e8
00000000002f967c	ldr	x9, [x20, #0x58]
00000000002f9680	add	x19, x19, #0x1
00000000002f9684	sub	x10, x9, x8
00000000002f9688	cmp	x19, x10, asr #3
00000000002f968c	b.lo	0x2f95b0
00000000002f9690	b	0x2f9698
00000000002f9694	mov	x8, x9
00000000002f9698	cmp	w28, #0x4
00000000002f969c	b.lt	0x2f9780
00000000002f96a0	subs	x11, x9, x8
00000000002f96a4	b.eq	0x2f9780
00000000002f96a8	mov	x10, #0x0
00000000002f96ac	asr	x13, x11, #3
00000000002f96b0	ldp	x11, x12, [x25, #0x50]
00000000002f96b4	sub	x12, x12, x11
00000000002f96b8	asr	x12, x12, #3
00000000002f96bc	cmp	x13, #0x1
00000000002f96c0	csinc	x13, x13, xzr, hi
00000000002f96c4	mov	w14, #0x1
00000000002f96c8	mov	w15, #0xc03
00000000002f96cc	cmp	x12, x10
00000000002f96d0	b.ls	0x2f9780
00000000002f96d4	ldr	x16, [x8, x10, lsl #3]
00000000002f96d8	ldp	x16, x17, [x16]
00000000002f96dc	subs	x17, x17, x16
00000000002f96e0	b.eq	0x2f9774
00000000002f96e4	asr	x1, x17, #3
00000000002f96e8	ldr	x17, [x11, x10, lsl #3]
00000000002f96ec	ldp	x17, x0, [x17]
00000000002f96f0	sub	x0, x0, x17
00000000002f96f4	asr	x0, x0, #3
00000000002f96f8	cmp	x1, #0x1
00000000002f96fc	csinc	x1, x1, xzr, hi
00000000002f9700	cbz	x0, 0x2f9774
00000000002f9704	ldr	x3, [x16]
00000000002f9708	ldr	x2, [x17]
00000000002f970c	ldr	w4, [x3, #0x74]
00000000002f9710	cmp	w4, #0xb
00000000002f9714	lsl	w5, w14, w4
00000000002f9718	and	w5, w5, w15
00000000002f971c	ccmp	w5, #0x0, #0x4, ls
00000000002f9720	b.eq	0x2f9758
00000000002f9724	and	w4, w4, #0xfffffffe
00000000002f9728	cmp	w4, #0x2
00000000002f972c	b.eq	0x2f9be4
00000000002f9730	ldr	w4, [x2, #0x74]
00000000002f9734	and	w4, w4, #0xfffffffe
00000000002f9738	cmp	w4, #0x2
00000000002f973c	b.eq	0x2f9bf4
00000000002f9740	sub	x0, x0, #0x1
00000000002f9744	add	x17, x17, #0x8
00000000002f9748	add	x16, x16, #0x8
00000000002f974c	subs	x1, x1, #0x1
00000000002f9750	b.ne	0x2f9700
00000000002f9754	b	0x2f9774
00000000002f9758	ldr	w5, [x2, #0x74]
00000000002f975c	cmp	w5, #0xb
00000000002f9760	lsl	w5, w14, w5
00000000002f9764	and	w5, w5, w15
00000000002f9768	ccmp	w5, #0x0, #0x4, ls
00000000002f976c	b.ne	0x2f9724
00000000002f9770	b	0x2f9740
00000000002f9774	add	x10, x10, #0x1
00000000002f9778	cmp	x10, x13
00000000002f977c	b.ne	0x2f96cc
00000000002f9780	sub	w10, w28, #0x3
00000000002f9784	cmp	w10, #0x1
00000000002f9788	str	w28, [sp, #0x4]
; ... (truncated 660 instructions)
```

### `hierarchicalDigraph::AssignAuxDescriptors(ccCIPRuleLevel)`

- **符号原名**：`__ZN19hierarchicalDigraph20AssignAuxDescriptorsE14ccCIPRuleLevel`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：416 行

```asm
00000000002fe4b8	sub	sp, sp, #0x110
00000000002fe4bc	stp	x28, x27, [sp, #0xb0]
00000000002fe4c0	stp	x26, x25, [sp, #0xc0]
00000000002fe4c4	stp	x24, x23, [sp, #0xd0]
00000000002fe4c8	stp	x22, x21, [sp, #0xe0]
00000000002fe4cc	stp	x20, x19, [sp, #0xf0]
00000000002fe4d0	stp	x29, x30, [sp, #0x100]
00000000002fe4d4	add	x29, sp, #0x100
00000000002fe4d8	ldp	x21, x8, [x0, #0x28]
00000000002fe4dc	cmp	x21, x8
00000000002fe4e0	b.eq	0x2fea60
00000000002fe4e4	mov	x19, x0
00000000002fe4e8	ldr	w9, [x0, #0x8]
00000000002fe4ec	cmn	w9, #0x1
00000000002fe4f0	b.eq	0x2fea60
00000000002fe4f4	mov	x20, x1
00000000002fe4f8	adrp	x9, 1772 ; 0x9ea000
00000000002fe4fc	ldr	w10, [x9, #0x1b0]
00000000002fe500	add	w10, w10, #0x1
00000000002fe504	str	w10, [x9, #0x1b0]
00000000002fe508	mov	w9, #0xcccd
00000000002fe50c	movk	w9, #0xcccc, lsl #16
00000000002fe510	mov	w11, #0x9998
00000000002fe514	movk	w11, #0x1999, lsl #16
00000000002fe518	madd	w9, w10, w9, w11
00000000002fe51c	ror	w9, w9, #0x2
00000000002fe520	mov	w10, #0xcccc
00000000002fe524	movk	w10, #0xccc, lsl #16
00000000002fe528	cmp	w9, w10
00000000002fe52c	b.hi	0x2fe544
00000000002fe530	ldr	x8, [x19, #0x48]
00000000002fe534	ldr	x0, [x8, #0x170]
00000000002fe538	mov	w1, #0x0
00000000002fe53c	bl	__ZN14csTimeout_Base9KeepGoingEb
00000000002fe540	ldp	x21, x8, [x19, #0x28]
00000000002fe544	str	w20, [x19, #0x18]
00000000002fe548	cmp	x8, x21
00000000002fe54c	b.eq	0x2fe58c
00000000002fe550	mov	w22, #0x0
00000000002fe554	mov	x9, x21
00000000002fe558	mov	x21, x8
00000000002fe55c	ldr	x0, [x21, #-0x8]!
00000000002fe560	ldr	d0, [x0, #0x10]
00000000002fe564	fcmp	d0, #0.0
00000000002fe568	b.ne	0x2fe574
00000000002fe56c	add	w22, w22, #0x1
00000000002fe570	b	0x2fe580
00000000002fe574	mov	x1, x20
00000000002fe578	bl	__ZN19hierarchicalDigraph20AssignAuxDescriptorsE14ccCIPRuleLevel
00000000002fe57c	ldr	x9, [x19, #0x28]
00000000002fe580	cmp	x21, x9
00000000002fe584	b.ne	0x2fe55c
00000000002fe588	b	0x2fe590
00000000002fe58c	mov	w22, #0x0
00000000002fe590	ldr	x8, [x19, #0x68]
00000000002fe594	cbz	x8, 0x2fea60
00000000002fe598	cmp	w22, #0x1
00000000002fe59c	b.gt	0x2fea60
00000000002fe5a0	ldr	x26, [x19, #0x30]
00000000002fe5a4	cmp	x26, x21
00000000002fe5a8	b.eq	0x2fe7d8
00000000002fe5ac	str	wzr, [sp, #0xc]
00000000002fe5b0	mov	x22, #0x0
00000000002fe5b4	add	x8, sp, #0x30
00000000002fe5b8	add	x23, x8, #0x10
00000000002fe5bc	mov	x27, #0x7ffffffffffffff8
00000000002fe5c0	mov	x28, #0x1fffffffffffffff
00000000002fe5c4	ldr	x0, [x19, #0x20]
00000000002fe5c8	mov	w1, #0x20
00000000002fe5cc	mov	w2, #0x10
00000000002fe5d0	mov	w3, #0x0
00000000002fe5d4	mov	x4, #0x0
00000000002fe5d8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002fe5dc	ldr	x8, [x26, #-0x8]!
00000000002fe5e0	ldr	w25, [x8, #0x8]
00000000002fe5e4	cmn	w25, #0x1
00000000002fe5e8	b.eq	0x2fe77c
00000000002fe5ec	ldr	w1, [x19, #0x8]
00000000002fe5f0	mov	x2, x25
00000000002fe5f4	bl	__ZNK5ccAdj8FindBondEii
00000000002fe5f8	ldr	w8, [x19, #0x8]
00000000002fe5fc	cmn	w8, #0x1
00000000002fe600	ccmn	w0, #0x1, #0x4, ne
00000000002fe604	b.eq	0x2fe77c
00000000002fe608	mov	x24, x0
00000000002fe60c	ldr	x8, [x19, #0x68]
00000000002fe610	cbz	x8, 0x2fe620
00000000002fe614	ldr	w8, [x8, #0x8]
00000000002fe618	cmp	w8, w25
00000000002fe61c	b.eq	0x2fe77c
00000000002fe620	ldr	x0, [x19, #0x20]
00000000002fe624	ldr	x8, [x0]
00000000002fe628	ldr	x8, [x8, #0x1a8]
00000000002fe62c	mov	x1, x24
00000000002fe630	blr	x8
00000000002fe634	ldr	w8, [x0, #0x1c]
00000000002fe638	cmp	w8, #0x2
00000000002fe63c	b.ne	0x2fe654
00000000002fe640	mov	x22, x0
00000000002fe644	ldr	x0, [x19, #0x20]
00000000002fe648	mov	x1, x24
00000000002fe64c	bl	__ZNK10ccMolecule27IsBondCyclicallyAlternatingEi
00000000002fe650	tbz	w0, #0x0, 0x2fe65c
00000000002fe654	mov	x22, #0x0
00000000002fe658	b	0x2fe77c
00000000002fe65c	stp	xzr, xzr, [sp, #0x38]
00000000002fe660	str	xzr, [sp, #0x30]
00000000002fe664	ldr	x8, [x26]
00000000002fe668	ldp	x8, x25, [x8, #0x28]
00000000002fe66c	cmp	x25, x8
00000000002fe670	b.eq	0x2fe740
00000000002fe674	ldr	x8, [x25, #-0x8]!
00000000002fe678	ldr	w9, [x8, #0x8]
00000000002fe67c	ldr	w10, [x19, #0x8]
00000000002fe680	cmp	w9, w10
00000000002fe684	b.eq	0x2fe728
00000000002fe688	ldp	x9, x10, [sp, #0x38]
00000000002fe68c	cmp	x9, x10
00000000002fe690	b.eq	0x2fe6a0
00000000002fe694	str	x8, [x9], #0x8
00000000002fe698	str	x9, [sp, #0x38]
00000000002fe69c	b	0x2fe728
00000000002fe6a0	ldr	x10, [sp, #0x30]
00000000002fe6a4	sub	x9, x9, x10
00000000002fe6a8	asr	x21, x9, #3
00000000002fe6ac	add	x10, x21, #0x1
00000000002fe6b0	lsr	x11, x10, #61
00000000002fe6b4	cbnz	x11, 0x2fea80
00000000002fe6b8	asr	x11, x9, #2
00000000002fe6bc	cmp	x11, x10
00000000002fe6c0	csel	x10, x11, x10, hi
00000000002fe6c4	cmp	x9, x27
00000000002fe6c8	csel	x1, x10, x28, lo
00000000002fe6cc	cbz	x1, 0x2fe6e0
00000000002fe6d0	mov	x0, x23
00000000002fe6d4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19hierarchicalDigraphEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002fe6d8	ldr	x8, [x25]
00000000002fe6dc	b	0x2fe6e4
00000000002fe6e0	mov	x0, #0x0
00000000002fe6e4	add	x9, x0, x21, lsl #3
00000000002fe6e8	mov	x10, x9
00000000002fe6ec	str	x8, [x10], #0x8
00000000002fe6f0	ldp	x11, x8, [sp, #0x30]
00000000002fe6f4	cmp	x8, x11
00000000002fe6f8	b.eq	0x2fe710
00000000002fe6fc	ldr	x12, [x8, #-0x8]!
00000000002fe700	str	x12, [x9, #-0x8]!
00000000002fe704	cmp	x8, x11
00000000002fe708	b.ne	0x2fe6fc
00000000002fe70c	ldr	x8, [sp, #0x30]
00000000002fe710	add	x11, x0, x1, lsl #3
00000000002fe714	stp	x9, x10, [sp, #0x30]
00000000002fe718	str	x11, [sp, #0x40]
00000000002fe71c	cbz	x8, 0x2fe728
00000000002fe720	mov	x0, x8
00000000002fe724	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fe728	ldr	x8, [x26]
00000000002fe72c	ldr	x8, [x8, #0x28]
00000000002fe730	cmp	x25, x8
00000000002fe734	b.ne	0x2fe674
00000000002fe738	ldp	x8, x9, [sp, #0x30]
00000000002fe73c	b	0x2fe748
00000000002fe740	mov	x8, #0x0
00000000002fe744	mov	x9, #0x0
00000000002fe748	sub	x9, x9, x8
00000000002fe74c	cmp	x9, #0x10
00000000002fe750	b.ne	0x2fe764
00000000002fe754	ldp	x0, x1, [x8]
00000000002fe758	mov	w2, #0x3
00000000002fe75c	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fe760	cbz	w0, 0x2fe78c
00000000002fe764	mov	w21, #0x1
00000000002fe768	ldr	x0, [sp, #0x30]
00000000002fe76c	cbz	x0, 0x2fe778
00000000002fe770	str	x0, [sp, #0x38]
00000000002fe774	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fe778	tbz	w21, #0x0, 0x2fe7e0
00000000002fe77c	ldr	x8, [x19, #0x28]
00000000002fe780	cmp	x26, x8
00000000002fe784	b.ne	0x2fe5c4
00000000002fe788	b	0x2fe7e0
00000000002fe78c	ldr	x8, [sp, #0x30]
00000000002fe790	ldr	x9, [x8]
00000000002fe794	ldr	d0, [x9, #0x10]
00000000002fe798	fcmp	d0, #0.0
00000000002fe79c	b.ne	0x2fe7b8
00000000002fe7a0	ldr	x8, [x8, #0x8]
00000000002fe7a4	ldr	d0, [x8, #0x10]
00000000002fe7a8	fcmp	d0, #0.0
00000000002fe7ac	b.ne	0x2fe7b8
00000000002fe7b0	mov	x22, #0x0
00000000002fe7b4	b	0x2fe764
00000000002fe7b8	mov	x0, x19
00000000002fe7bc	mov	x1, x24
00000000002fe7c0	mov	x2, x19
00000000002fe7c4	mov	w3, #0x1
00000000002fe7c8	bl	__ZNK19hierarchicalDigraph12DBDescriptorEiPKS_b
00000000002fe7cc	str	w0, [sp, #0xc]
00000000002fe7d0	mov	w21, #0x0
00000000002fe7d4	b	0x2fe768
00000000002fe7d8	mov	x22, #0x0
00000000002fe7dc	str	wzr, [sp, #0xc]
00000000002fe7e0	ldr	w8, [x19, #0x74]
00000000002fe7e4	cbnz	w8, 0x2fea60
00000000002fe7e8	ldr	w8, [sp, #0xc]
00000000002fe7ec	cmp	w8, #0x2
00000000002fe7f0	b.eq	0x2fe804
00000000002fe7f4	cmp	w8, #0x3
00000000002fe7f8	b.ne	0x2fe810
00000000002fe7fc	mov	w8, #0x2
00000000002fe800	b	0x2fe808
00000000002fe804	mov	w8, #0x3
00000000002fe808	str	w8, [x19, #0x74]
00000000002fe80c	b	0x2fea60
00000000002fe810	cbnz	x22, 0x2fea60
00000000002fe814	ldr	w1, [x19, #0x8]
00000000002fe818	cmn	w1, #0x1
00000000002fe81c	b.eq	0x2fe930
00000000002fe820	ldr	x0, [x19, #0x48]
00000000002fe824	tbnz	w1, #0x1f, 0x2fe840
00000000002fe828	ldp	x8, x9, [x0, #0x18]
00000000002fe82c	sub	x9, x9, x8
00000000002fe830	cmp	x1, x9, asr #2
00000000002fe834	b.hs	0x2fe840
00000000002fe838	ldr	w8, [x8, x1, lsl #2]
00000000002fe83c	cbz	w8, 0x2fe930
00000000002fe840	mov	w2, #0x1
00000000002fe844	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000002fe848	mov	x8, x0
00000000002fe84c	str	w0, [x19, #0x74]
00000000002fe850	ldr	x0, [x19, #0x48]
00000000002fe854	cmp	w8, #0x1
00000000002fe858	b.ne	0x2fe89c
00000000002fe85c	ldr	w8, [x0, #0x8]
00000000002fe860	cbz	w8, 0x2fe8b8
00000000002fe864	ldr	x0, [x19, #0x20]
00000000002fe868	mov	w1, #0x20
00000000002fe86c	mov	w2, #0x10
00000000002fe870	mov	w3, #0x0
00000000002fe874	mov	x4, #0x0
00000000002fe878	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002fe87c	ldrsw	x1, [x19, #0x8]
00000000002fe880	ldr	x8, [x0, #0x38]
00000000002fe884	mov	w9, #0x38
00000000002fe888	smull	x9, w1, w9
00000000002fe88c	ldr	w8, [x8, x9]
00000000002fe890	cmp	w8, #0x2
00000000002fe894	b.le	0x2fe8bc
00000000002fe898	b	0x2fe928
00000000002fe89c	ldr	w1, [x19, #0x8]
; ... (truncated 166 instructions)
```

### `hierarchicalDigraph::DBDescriptor(int, hierarchicalDigraph const*, bool) const`

- **符号原名**：`__ZNK19hierarchicalDigraph12DBDescriptorEiPKS_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：359 行

```asm
00000000002fa390	sub	sp, sp, #0x100
00000000002fa394	stp	x28, x27, [sp, #0xa0]
00000000002fa398	stp	x26, x25, [sp, #0xb0]
00000000002fa39c	stp	x24, x23, [sp, #0xc0]
00000000002fa3a0	stp	x22, x21, [sp, #0xd0]
00000000002fa3a4	stp	x20, x19, [sp, #0xe0]
00000000002fa3a8	stp	x29, x30, [sp, #0xf0]
00000000002fa3ac	add	x29, sp, #0xf0
00000000002fa3b0	mov	x20, x2
00000000002fa3b4	cbz	x2, 0x2fa798
00000000002fa3b8	mov	x19, x3
00000000002fa3bc	mov	x22, x1
00000000002fa3c0	mov	x21, x0
00000000002fa3c4	ldr	x0, [x0, #0x48]
00000000002fa3c8	mov	w2, #0x1
00000000002fa3cc	bl	__ZNK11ccStereoCIP13GetBondStereoEib
00000000002fa3d0	cmp	w0, #0x6
00000000002fa3d4	b.ne	0x2fa3e0
00000000002fa3d8	mov	w20, #0x3
00000000002fa3dc	b	0x2fa798
00000000002fa3e0	ldr	x0, [x21, #0x20]
00000000002fa3e4	ldr	x8, [x0]
00000000002fa3e8	ldr	x8, [x8, #0x1a8]
00000000002fa3ec	mov	x1, x22
00000000002fa3f0	blr	x8
00000000002fa3f4	ldr	x0, [x21, #0x20]
00000000002fa3f8	mov	w1, #0x20
00000000002fa3fc	mov	w2, #0x10
00000000002fa400	mov	w3, #0x0
00000000002fa404	mov	x4, #0x0
00000000002fa408	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002fa40c	mov	w26, w22
00000000002fa410	tbnz	w22, #0x1f, 0x2fa430
00000000002fa414	ldr	x9, [x21, #0x48]
00000000002fa418	ldp	x8, x10, [x9, #0x120]
00000000002fa41c	sub	x10, x10, x8
00000000002fa420	cmp	x26, x10, asr #2
00000000002fa424	b.hs	0x2fa43c
00000000002fa428	ldr	w10, [x8, x26, lsl #2]
00000000002fa42c	b	0x2fa440
00000000002fa430	ldr	x8, [x0, #0x38]
00000000002fa434	ldur	w24, [x8, #-0x38]
00000000002fa438	b	0x2fa468
00000000002fa43c	mov	w10, #-0x1
00000000002fa440	ldr	x8, [x0, #0x38]
00000000002fa444	mov	w11, #0x38
00000000002fa448	smull	x10, w10, w11
00000000002fa44c	ldr	w24, [x8, x10]
00000000002fa450	ldp	x9, x10, [x9, #0x138]
00000000002fa454	sub	x10, x10, x9
00000000002fa458	cmp	x26, x10, asr #2
00000000002fa45c	b.hs	0x2fa468
00000000002fa460	ldr	w9, [x9, x26, lsl #2]
00000000002fa464	b	0x2fa46c
00000000002fa468	mov	w9, #-0x1
00000000002fa46c	mov	w10, #0x38
00000000002fa470	smull	x9, w9, w10
00000000002fa474	ldr	w25, [x8, x9]
00000000002fa478	add	x0, sp, #0x20
00000000002fa47c	mov	x1, x20
00000000002fa480	bl	__ZN19hierarchicalDigraphC2ERKS_
00000000002fa484	stp	xzr, xzr, [sp, #0x8]
00000000002fa488	str	xzr, [sp, #0x18]
00000000002fa48c	ldr	x0, [x20, #0x68]
00000000002fa490	cbz	x0, 0x2fa568
00000000002fa494	adrp	x27, 1776 ; 0x9ea000
00000000002fa498	ldrb	w8, [x27, #0x1b4]
00000000002fa49c	tbnz	w8, #0x0, 0x2fa568
00000000002fa4a0	mov	w8, #0x1
00000000002fa4a4	strb	w8, [x27, #0x1b4]
00000000002fa4a8	add	x2, sp, #0x8
00000000002fa4ac	mov	x1, x20
00000000002fa4b0	bl	__ZNK19hierarchicalDigraph14ReverseDigraphEPKS_PNSt3__16vectorIPS_NS2_9allocatorIS4_EEEE
00000000002fa4b4	mov	x23, x0
00000000002fa4b8	ldp	x9, x8, [sp, #0x50]
00000000002fa4bc	cmp	x9, x8
00000000002fa4c0	b.eq	0x2fa4d0
00000000002fa4c4	str	x23, [x9], #0x8
00000000002fa4c8	str	x9, [sp, #0x50]
00000000002fa4cc	b	0x2fa55c
00000000002fa4d0	add	x8, sp, #0x20
00000000002fa4d4	ldr	x10, [sp, #0x48]
00000000002fa4d8	sub	x9, x9, x10
00000000002fa4dc	asr	x28, x9, #3
00000000002fa4e0	add	x10, x28, #0x1
00000000002fa4e4	lsr	x11, x10, #61
00000000002fa4e8	cbnz	x11, 0x2fa8f4
00000000002fa4ec	asr	x11, x9, #2
00000000002fa4f0	cmp	x11, x10
00000000002fa4f4	csel	x10, x11, x10, hi
00000000002fa4f8	mov	x11, #0x7ffffffffffffff8
00000000002fa4fc	mov	x12, #0x1fffffffffffffff
00000000002fa500	cmp	x9, x11
00000000002fa504	csel	x1, x10, x12, lo
00000000002fa508	cbz	x1, 0x2fa518
00000000002fa50c	add	x0, x8, #0x38
00000000002fa510	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19hierarchicalDigraphEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002fa514	b	0x2fa51c
00000000002fa518	mov	x0, #0x0
00000000002fa51c	add	x9, x0, x28, lsl #3
00000000002fa520	add	x8, x0, x1, lsl #3
00000000002fa524	mov	x10, x9
00000000002fa528	str	x23, [x10], #0x8
00000000002fa52c	ldp	x11, x0, [sp, #0x48]
00000000002fa530	cmp	x0, x11
00000000002fa534	b.eq	0x2fa54c
00000000002fa538	ldr	x12, [x0, #-0x8]!
00000000002fa53c	str	x12, [x9, #-0x8]!
00000000002fa540	cmp	x0, x11
00000000002fa544	b.ne	0x2fa538
00000000002fa548	ldr	x0, [sp, #0x48]
00000000002fa54c	stp	x9, x10, [sp, #0x48]
00000000002fa550	str	x8, [sp, #0x58]
00000000002fa554	cbz	x0, 0x2fa55c
00000000002fa558	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fa55c	add	x0, sp, #0x20
00000000002fa560	bl	__ZN19hierarchicalDigraph22UpdateChildrenOrderingEv
00000000002fa564	strb	wzr, [x27, #0x1b4]
00000000002fa568	tbnz	w22, #0x1f, 0x2fa728
00000000002fa56c	ldr	x8, [x21, #0x48]
00000000002fa570	ldp	x9, x10, [x8, #0xc0]
00000000002fa574	sub	x10, x10, x9
00000000002fa578	cmp	x26, x10, asr #2
00000000002fa57c	b.hs	0x2fa588
00000000002fa580	ldr	w11, [x9, x26, lsl #2]
00000000002fa584	b	0x2fa58c
00000000002fa588	mov	w11, #0x0
00000000002fa58c	ldp	x9, x10, [x8, #0x108]
00000000002fa590	sub	x10, x10, x9
00000000002fa594	cmp	x26, x10, asr #3
00000000002fa598	b.hs	0x2fa728
00000000002fa59c	str	w11, [sp, #0x4]
00000000002fa5a0	ldr	x27, [x9, x26, lsl #3]
00000000002fa5a4	cmp	x27, #0x0
00000000002fa5a8	cset	w28, eq
00000000002fa5ac	ccmp	w24, #0x3, #0x0, ne
00000000002fa5b0	b.eq	0x2fa604
00000000002fa5b4	mov	w24, #0x0
00000000002fa5b8	mov	w23, #0x0
00000000002fa5bc	cmp	w28, #0x0
00000000002fa5c0	ccmp	w25, #0x3, #0x0, eq
00000000002fa5c4	b.eq	0x2fa628
00000000002fa5c8	mov	w20, #0x0
00000000002fa5cc	eor	w8, w19, #0x1
00000000002fa5d0	orr	w8, w24, w8
00000000002fa5d4	cmp	w8, #0x1
00000000002fa5d8	b.ne	0x2fa72c
00000000002fa5dc	cbnz	w28, 0x2fa72c
00000000002fa5e0	ldr	w8, [sp, #0x4]
00000000002fa5e4	cmp	w8, #0x2
00000000002fa5e8	b.eq	0x2fa7ec
00000000002fa5ec	cmp	w8, #0x1
00000000002fa5f0	b.ne	0x2fa728
00000000002fa5f4	cmp	w23, #0x0
00000000002fa5f8	mov	w8, #0x2
00000000002fa5fc	cinc	w20, w8, eq
00000000002fa600	b	0x2fa72c
00000000002fa604	ldr	w9, [x20, #0x8]
00000000002fa608	ldp	x8, x10, [x8, #0x120]
00000000002fa60c	sub	x10, x10, x8
00000000002fa610	cmp	x26, x10, asr #2
00000000002fa614	b.hs	0x2fa650
00000000002fa618	ldr	w1, [x8, x26, lsl #2]
00000000002fa61c	cmp	w9, w1
00000000002fa620	b.ne	0x2fa65c
00000000002fa624	b	0x2fa670
00000000002fa628	ldr	w8, [x20, #0x8]
00000000002fa62c	ldr	x9, [x21, #0x48]
00000000002fa630	ldp	x9, x10, [x9, #0x138]
00000000002fa634	sub	x10, x10, x9
00000000002fa638	cmp	x26, x10, asr #2
00000000002fa63c	b.hs	0x2fa6dc
00000000002fa640	ldr	w1, [x9, x26, lsl #2]
00000000002fa644	cmp	w8, w1
00000000002fa648	b.ne	0x2fa6e8
00000000002fa64c	b	0x2fa6fc
00000000002fa650	cmn	w9, #0x1
00000000002fa654	b.eq	0x2fa670
00000000002fa658	mov	w1, #-0x1
00000000002fa65c	add	x0, sp, #0x20
00000000002fa660	bl	__ZNK19hierarchicalDigraph9DigraphOfEi
00000000002fa664	mov	x22, x0
00000000002fa668	cbnz	x0, 0x2fa674
00000000002fa66c	b	0x2fa5b4
00000000002fa670	add	x22, sp, #0x20
00000000002fa674	ldr	w1, [x27, #0x8]
00000000002fa678	mov	x0, x22
00000000002fa67c	bl	__ZNK19hierarchicalDigraph9DigraphOfEi
00000000002fa680	mov	x24, x0
00000000002fa684	ldr	w1, [x27, #0xc]
00000000002fa688	mov	x0, x22
00000000002fa68c	bl	__ZNK19hierarchicalDigraph9DigraphOfEi
00000000002fa690	cmp	x24, #0x0
00000000002fa694	ccmp	x0, #0x0, #0x4, ne
00000000002fa698	b.eq	0x2fa728
00000000002fa69c	mov	x23, x0
00000000002fa6a0	mov	x0, x24
00000000002fa6a4	mov	x1, x23
00000000002fa6a8	mov	w2, #0x4
00000000002fa6ac	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fa6b0	tbnz	w0, #0x1f, 0x2fa7f8
00000000002fa6b4	cmp	w0, #0x0
00000000002fa6b8	ccmp	x27, #0x0, #0x4, ne
00000000002fa6bc	cset	w8, eq
00000000002fa6c0	cmp	w0, #0x0
00000000002fa6c4	ccmp	w19, #0x0, #0x4, eq
00000000002fa6c8	b.ne	0x2fa804
00000000002fa6cc	mov	w24, #0x0
00000000002fa6d0	mov	w23, #0x0
00000000002fa6d4	mov	x28, x8
00000000002fa6d8	b	0x2fa5bc
00000000002fa6dc	cmn	w8, #0x1
00000000002fa6e0	b.eq	0x2fa6fc
00000000002fa6e4	mov	w1, #-0x1
00000000002fa6e8	add	x0, sp, #0x20
00000000002fa6ec	bl	__ZNK19hierarchicalDigraph9DigraphOfEi
00000000002fa6f0	mov	x20, x0
00000000002fa6f4	cbnz	x0, 0x2fa700
00000000002fa6f8	b	0x2fa5c8
00000000002fa6fc	add	x20, sp, #0x20
00000000002fa700	ldr	w1, [x27, #0x10]
00000000002fa704	mov	x0, x20
00000000002fa708	bl	__ZNK19hierarchicalDigraph9DigraphOfEi
00000000002fa70c	mov	x22, x0
00000000002fa710	ldr	w1, [x27, #0x14]
00000000002fa714	mov	x0, x20
00000000002fa718	bl	__ZNK19hierarchicalDigraph9DigraphOfEi
00000000002fa71c	cmp	x22, #0x0
00000000002fa720	ccmp	x0, #0x0, #0x4, ne
00000000002fa724	b.ne	0x2fa7bc
00000000002fa728	mov	w20, #0x0
00000000002fa72c	ldp	x8, x19, [sp, #0x8]
00000000002fa730	cmp	x19, x8
00000000002fa734	b.eq	0x2fa778
00000000002fa738	mov	x9, x19
00000000002fa73c	ldr	x10, [x19, #-0x8]!
00000000002fa740	cbz	x10, 0x2fa764
00000000002fa744	ldr	x11, [x10, #0x28]
00000000002fa748	str	x11, [x10, #0x30]
00000000002fa74c	ldur	x0, [x9, #-0x8]
00000000002fa750	cbz	x0, 0x2fa764
00000000002fa754	ldr	x8, [x0]
00000000002fa758	ldr	x8, [x8, #0x8]
00000000002fa75c	blr	x8
00000000002fa760	ldr	x8, [sp, #0x8]
00000000002fa764	cmp	x19, x8
00000000002fa768	b.ne	0x2fa738
00000000002fa76c	ldr	x8, [sp, #0x48]
00000000002fa770	str	x8, [sp, #0x50]
00000000002fa774	b	0x2fa784
; ... (truncated 109 instructions)
```

### `hierarchicalDigraph::GetFirstDescriptors(hierarchicalDigraph const**, std::__1::vector<ccCIPAtomType, std::__1::allocator<ccCIPAtomType>>*, bool, bool*, int) const`

- **符号原名**：`__ZNK19hierarchicalDigraph19GetFirstDescriptorsEPPKS_PNSt3__16vectorI13ccCIPAtomTypeNS3_9allocatorIS5_EEEEbPbi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：355 行

```asm
00000000002fa92c	sub	sp, sp, #0x70
00000000002fa930	stp	x28, x27, [sp, #0x10]
00000000002fa934	stp	x26, x25, [sp, #0x20]
00000000002fa938	stp	x24, x23, [sp, #0x30]
00000000002fa93c	stp	x22, x21, [sp, #0x40]
00000000002fa940	stp	x20, x19, [sp, #0x50]
00000000002fa944	stp	x29, x30, [sp, #0x60]
00000000002fa948	add	x29, sp, #0x60
00000000002fa94c	mov	x25, x5
00000000002fa950	mov	x22, x4
00000000002fa954	mov	x19, x2
00000000002fa958	mov	x21, x0
00000000002fa95c	str	x0, [x1]
00000000002fa960	ldr	w10, [x0, #0x74]
00000000002fa964	and	w8, w10, #0xfffffffe
00000000002fa968	cmp	w8, #0x4
00000000002fa96c	cset	w9, eq
00000000002fa970	and	w9, w3, w9
00000000002fa974	cmp	w8, #0x2
00000000002fa978	ccmp	w9, #0x0, #0x0, ne
00000000002fa97c	b.eq	0x2fa9a0
00000000002fa980	mov	x8, x19
00000000002fa984	ldr	x11, [x8, #0x10]!
00000000002fa988	ldur	x9, [x8, #-0x8]
00000000002fa98c	cmp	x9, x11
00000000002fa990	b.eq	0x2fabf4
00000000002fa994	str	w10, [x9], #0x4
00000000002fa998	str	x9, [x19, #0x8]
00000000002fa99c	b	0x2fad2c
00000000002fa9a0	mov	x24, x3
00000000002fa9a4	mov	x23, x1
00000000002fa9a8	ldp	x8, x27, [x21, #0x28]
00000000002fa9ac	cmp	x27, x8
00000000002fa9b0	str	w25, [sp, #0x4]
00000000002fa9b4	b.eq	0x2fab60
00000000002fa9b8	add	x8, x19, #0x10
00000000002fa9bc	str	x8, [sp, #0x8]
00000000002fa9c0	add	w28, w25, #0x1
00000000002fa9c4	mov	w20, #0x1
00000000002fa9c8	ldr	x26, [x27, #-0x8]!
00000000002fa9cc	ldr	w10, [x26, #0x74]
00000000002fa9d0	and	w8, w10, #0xfffffffe
00000000002fa9d4	cmp	w8, #0x4
00000000002fa9d8	cset	w9, eq
00000000002fa9dc	and	w9, w24, w9
00000000002fa9e0	cmp	w8, #0x2
00000000002fa9e4	ccmp	w9, #0x0, #0x0, ne
00000000002fa9e8	b.eq	0x2fab54
00000000002fa9ec	ldp	x9, x8, [x19, #0x8]
00000000002fa9f0	cmp	x9, x8
00000000002fa9f4	b.eq	0x2faa04
00000000002fa9f8	str	w10, [x9], #0x4
00000000002fa9fc	str	x9, [x19, #0x8]
00000000002faa00	b	0x2faa8c
00000000002faa04	ldr	x0, [x19]
00000000002faa08	sub	x8, x9, x0
00000000002faa0c	asr	x25, x8, #2
00000000002faa10	add	x11, x25, #0x1
00000000002faa14	lsr	x12, x11, #62
00000000002faa18	cbnz	x12, 0x2faeb0
00000000002faa1c	asr	x12, x8, #1
00000000002faa20	cmp	x12, x11
00000000002faa24	csel	x11, x12, x11, hi
00000000002faa28	mov	x12, #0x7ffffffffffffffc
00000000002faa2c	cmp	x8, x12
00000000002faa30	mov	x8, #0x3fffffffffffffff
00000000002faa34	csel	x1, x11, x8, lo
00000000002faa38	cbz	x1, 0x2faa54
00000000002faa3c	ldr	x0, [sp, #0x8]
00000000002faa40	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI13ccCIPAtomTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000002faa44	mov	x8, x0
00000000002faa48	ldp	x0, x9, [x19]
00000000002faa4c	ldr	w10, [x26, #0x74]
00000000002faa50	b	0x2faa58
00000000002faa54	mov	x8, #0x0
00000000002faa58	add	x11, x8, x25, lsl #2
00000000002faa5c	mov	x12, x11
00000000002faa60	str	w10, [x12], #0x4
00000000002faa64	cmp	x9, x0
00000000002faa68	b.eq	0x2faa78
00000000002faa6c	ldr	w10, [x9, #-0x4]!
00000000002faa70	str	w10, [x11, #-0x4]!
00000000002faa74	b	0x2faa64
00000000002faa78	add	x8, x8, x1, lsl #2
00000000002faa7c	stp	x11, x12, [x19]
00000000002faa80	str	x8, [x19, #0x10]
00000000002faa84	cbz	x0, 0x2faa8c
00000000002faa88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002faa8c	ldr	x8, [x27]
00000000002faa90	ldr	w9, [x8, #0x8]
00000000002faa94	mov	x25, x28
00000000002faa98	cmn	w9, #0x1
00000000002faa9c	b.eq	0x2fab54
00000000002faaa0	ldr	x26, [x8, #0x28]
00000000002faaa4	ldr	x8, [x8, #0x30]
00000000002faaa8	cmp	x26, x8
00000000002faaac	b.eq	0x2fab50
00000000002faab0	ldrb	w8, [x22]
00000000002faab4	cbnz	w8, 0x2fab50
00000000002faab8	ldr	x8, [x26]
00000000002faabc	ldr	w8, [x8, #0x8]
00000000002faac0	cmn	w8, #0x1
00000000002faac4	b.eq	0x2fab3c
00000000002faac8	ldr	x0, [x21, #0x20]
00000000002faacc	mov	w1, #0x20
00000000002faad0	mov	w2, #0x10
00000000002faad4	mov	w3, #0x0
00000000002faad8	mov	x4, #0x0
00000000002faadc	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002faae0	ldr	x8, [x27]
00000000002faae4	ldr	w1, [x8, #0x8]
00000000002faae8	ldr	x8, [x26]
00000000002faaec	ldr	w2, [x8, #0x8]
00000000002faaf0	bl	__ZNK5ccAdj8FindBondEii
00000000002faaf4	cmn	w0, #0x1
00000000002faaf8	b.eq	0x2fab3c
00000000002faafc	mov	x25, x0
00000000002fab00	ldr	x0, [x21, #0x20]
00000000002fab04	ldr	x8, [x0]
00000000002fab08	ldr	x8, [x8, #0x1a8]
00000000002fab0c	mov	x1, x25
00000000002fab10	blr	x8
00000000002fab14	ldr	w8, [x0, #0x1c]
00000000002fab18	cmp	w8, #0x2
00000000002fab1c	b.ne	0x2fab3c
00000000002fab20	ldr	x0, [x21, #0x48]
00000000002fab24	mov	x1, x25
00000000002fab28	mov	w2, #0x1
00000000002fab2c	bl	__ZNK11ccStereoCIP13GetBondStereoEib
00000000002fab30	cmp	w0, #0x1
00000000002fab34	b.eq	0x2fab3c
00000000002fab38	strb	w20, [x22]
00000000002fab3c	add	x26, x26, #0x8
00000000002fab40	ldr	x8, [x27]
00000000002fab44	ldr	w9, [x8, #0x8]
00000000002fab48	cmn	w9, #0x1
00000000002fab4c	b.ne	0x2faaa4
00000000002fab50	mov	x25, x28
00000000002fab54	ldr	x8, [x21, #0x28]
00000000002fab58	cmp	x27, x8
00000000002fab5c	b.ne	0x2fa9c8
00000000002fab60	ldp	x8, x9, [x19]
00000000002fab64	cmp	x8, x9
00000000002fab68	b.eq	0x2fac44
00000000002fab6c	ldp	x8, x9, [x19]
00000000002fab70	sub	x10, x9, x8
00000000002fab74	cmp	x10, #0xd
00000000002fab78	b.lo	0x2fab88
00000000002fab7c	str	x8, [x19, #0x8]
00000000002fab80	ldr	w25, [sp, #0x4]
00000000002fab84	b	0x2fae8c
00000000002fab88	cmp	x10, #0xc
00000000002fab8c	b.ne	0x2fae8c
00000000002fab90	cmp	x8, x9
00000000002fab94	b.eq	0x2fadec
00000000002fab98	mov	w12, #0x0
00000000002fab9c	mov	w13, #0x0
00000000002faba0	mov	w10, #0x0
00000000002faba4	mov	w11, #0x0
00000000002faba8	mov	x14, x8
00000000002fabac	ldr	w15, [x14], #0x4
00000000002fabb0	cmp	w15, #0x5
00000000002fabb4	cinc	w16, w12, eq
00000000002fabb8	cmp	w15, #0x2
00000000002fabbc	csel	w16, w16, w12, ne
00000000002fabc0	cinc	w17, w11, eq
00000000002fabc4	cmp	w15, #0x3
00000000002fabc8	csel	w17, w11, w17, eq
00000000002fabcc	cinc	w0, w10, eq
00000000002fabd0	csel	w16, w12, w16, eq
00000000002fabd4	cmp	w15, #0x4
00000000002fabd8	csel	w11, w11, w17, eq
00000000002fabdc	csel	w10, w10, w0, eq
00000000002fabe0	cinc	w13, w13, eq
00000000002fabe4	csel	w12, w12, w16, eq
00000000002fabe8	cmp	x14, x9
00000000002fabec	b.ne	0x2fabac
00000000002fabf0	b	0x2fadfc
00000000002fabf4	ldr	x0, [x19]
00000000002fabf8	sub	x11, x9, x0
00000000002fabfc	asr	x20, x11, #2
00000000002fac00	add	x12, x20, #0x1
00000000002fac04	lsr	x13, x12, #62
00000000002fac08	cbnz	x13, 0x2faeb0
00000000002fac0c	asr	x13, x11, #1
00000000002fac10	cmp	x13, x12
00000000002fac14	csel	x12, x13, x12, hi
00000000002fac18	mov	x13, #0x7ffffffffffffffc
00000000002fac1c	mov	x14, #0x3fffffffffffffff
00000000002fac20	cmp	x11, x13
00000000002fac24	csel	x1, x12, x14, lo
00000000002fac28	cbz	x1, 0x2facf4
00000000002fac2c	mov	x0, x8
00000000002fac30	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI13ccCIPAtomTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000002fac34	mov	x8, x0
00000000002fac38	ldp	x0, x9, [x19]
00000000002fac3c	ldr	w10, [x21, #0x74]
00000000002fac40	b	0x2facf8
00000000002fac44	ldr	x28, [x21, #0x30]
00000000002fac48	cmp	x28, x27
00000000002fac4c	b.eq	0x2fab6c
00000000002fac50	mov	w27, #0x0
00000000002fac54	mov	x20, #0x0
00000000002fac58	ldr	w8, [sp, #0x4]
00000000002fac5c	add	w26, w8, #0x1
00000000002fac60	tbz	w27, #0x0, 0x2fac80
00000000002fac64	ldp	x0, x1, [x28, #-0x8]
00000000002fac68	mov	w2, #0x3
00000000002fac6c	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fac70	cmn	w0, #0x1
00000000002fac74	b.eq	0x2facbc
00000000002fac78	cbnz	x20, 0x2fac80
00000000002fac7c	ldr	x20, [x23]
00000000002fac80	ldr	x0, [x28, #-0x8]!
00000000002fac84	mov	x1, x23
00000000002fac88	mov	x2, x19
00000000002fac8c	mov	x3, x24
00000000002fac90	mov	x4, x22
00000000002fac94	mov	x5, x26
00000000002fac98	bl	__ZNK19hierarchicalDigraph19GetFirstDescriptorsEPPKS_PNSt3__16vectorI13ccCIPAtomTypeNS3_9allocatorIS5_EEEEbPbi
00000000002fac9c	mov	x25, x0
00000000002faca0	ldp	x8, x9, [x19]
00000000002faca4	cmp	x8, x9
00000000002faca8	cset	w8, ne
00000000002facac	orr	w27, w8, w27
00000000002facb0	ldr	x8, [x21, #0x28]
00000000002facb4	cmp	x28, x8
00000000002facb8	b.ne	0x2fac60
00000000002facbc	cbz	x20, 0x2fab6c
00000000002facc0	ldr	x8, [x23]
00000000002facc4	cbz	x8, 0x2fab6c
00000000002facc8	cmp	x8, x20
00000000002faccc	b.eq	0x2fab6c
00000000002facd0	cmp	x8, x21
00000000002facd4	b.eq	0x2fab6c
00000000002facd8	cmp	x20, x21
00000000002facdc	b.eq	0x2fab6c
00000000002face0	ldr	x20, [x20, #0x68]
00000000002face4	ldr	x8, [x8, #0x68]
00000000002face8	str	x8, [x23]
00000000002facec	cbnz	x20, 0x2facc4
00000000002facf0	b	0x2fab6c
00000000002facf4	mov	x8, #0x0
00000000002facf8	add	x11, x8, x20, lsl #2
00000000002facfc	add	x8, x8, x1, lsl #2
00000000002fad00	mov	x12, x11
00000000002fad04	str	w10, [x12], #0x4
00000000002fad08	cmp	x9, x0
00000000002fad0c	b.eq	0x2fad1c
00000000002fad10	ldr	w10, [x9, #-0x4]!
; ... (truncated 105 instructions)
```

### `hierarchicalDigraph::Dump(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>) const`

- **符号原名**：`__ZNK19hierarchicalDigraph4DumpEiNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：281 行

```asm
00000000002fd6a8	sub	sp, sp, #0xe0
00000000002fd6ac	stp	x28, x27, [sp, #0x80]
00000000002fd6b0	stp	x26, x25, [sp, #0x90]
00000000002fd6b4	stp	x24, x23, [sp, #0xa0]
00000000002fd6b8	stp	x22, x21, [sp, #0xb0]
00000000002fd6bc	stp	x20, x19, [sp, #0xc0]
00000000002fd6c0	stp	x29, x30, [sp, #0xd0]
00000000002fd6c4	add	x29, sp, #0xd0
00000000002fd6c8	mov	x19, x2
00000000002fd6cc	mov	x21, x1
00000000002fd6d0	mov	x26, x0
00000000002fd6d4	adrp	x8, 1703 ; 0x9a4000
00000000002fd6d8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002fd6dc	ldr	x8, [x8]
00000000002fd6e0	stur	x8, [x29, #-0x58]
00000000002fd6e4	ldrsb	w8, [x2, #0x17]
00000000002fd6e8	tbnz	w8, #0x1f, 0x2fd700
00000000002fd6ec	ldr	q0, [x19]
00000000002fd6f0	str	q0, [sp, #0x40]
00000000002fd6f4	ldr	x8, [x19, #0x10]
00000000002fd6f8	str	x8, [sp, #0x50]
00000000002fd6fc	b	0x2fd70c
00000000002fd700	ldp	x1, x2, [x19]
00000000002fd704	add	x0, sp, #0x40
00000000002fd708	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002fd70c	ldrsb	w8, [sp, #0x57]
00000000002fd710	tbnz	w8, #0x1f, 0x2fd724
00000000002fd714	and	x8, x8, #0xff
00000000002fd718	cmp	w8, #0x4
00000000002fd71c	b.hi	0x2fd730
00000000002fd720	b	0x2fd7ac
00000000002fd724	ldr	x8, [sp, #0x48]
00000000002fd728	cmp	x8, #0x4
00000000002fd72c	b.ls	0x2fd7ac
00000000002fd730	sub	w8, w8, #0x5
00000000002fd734	sxtw	x3, w8
00000000002fd738	add	x0, sp, #0x20
00000000002fd73c	add	x1, sp, #0x40
00000000002fd740	add	x4, sp, #0x58
00000000002fd744	mov	x2, #0x0
00000000002fd748	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002fd74c	adrp	x1, 1574 ; 0x923000
00000000002fd750	add	x1, x1, #0x821 ; literal pool for: "+----"
00000000002fd754	add	x0, sp, #0x20
00000000002fd758	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002fd75c	ldp	x20, x8, [x0]
00000000002fd760	str	x8, [sp, #0x60]
00000000002fd764	ldur	x8, [x0, #0xf]
00000000002fd768	stur	x8, [sp, #0x67]
00000000002fd76c	ldrb	w22, [x0, #0x17]
00000000002fd770	stp	xzr, xzr, [x0, #0x8]
00000000002fd774	str	xzr, [x0]
00000000002fd778	ldrsb	w8, [sp, #0x57]
00000000002fd77c	tbz	w8, #0x1f, 0x2fd788
00000000002fd780	ldr	x0, [sp, #0x40]
00000000002fd784	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd788	ldr	x8, [sp, #0x60]
00000000002fd78c	stp	x20, x8, [sp, #0x40]
00000000002fd790	ldur	x8, [sp, #0x67]
00000000002fd794	stur	x8, [sp, #0x4f]
00000000002fd798	strb	w22, [sp, #0x57]
00000000002fd79c	ldrsb	w8, [sp, #0x37]
00000000002fd7a0	tbz	w8, #0x1f, 0x2fd7ac
00000000002fd7a4	ldr	x0, [sp, #0x20]
00000000002fd7a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd7ac	ldr	w1, [x26, #0x8]
00000000002fd7b0	cmn	w1, #0x1
00000000002fd7b4	b.eq	0x2fd9b8
00000000002fd7b8	ldr	x0, [x26, #0x20]
00000000002fd7bc	ldr	x8, [x0]
00000000002fd7c0	ldr	x8, [x8, #0x198]
00000000002fd7c4	blr	x8
00000000002fd7c8	ldr	w1, [x0, #0x14]
00000000002fd7cc	adrp	x0, 1784 ; 0x9f5000
00000000002fd7d0	add	x0, x0, #0x780
00000000002fd7d4	bl	__ZNK15ccPeriodicTable9GetSymbolEi
00000000002fd7d8	ldrb	w8, [x0, #0x17]
00000000002fd7dc	sxtb	w9, w8
00000000002fd7e0	ldp	x10, x11, [x0]
00000000002fd7e4	cmp	w9, #0x0
00000000002fd7e8	csel	x1, x10, x0, lt
00000000002fd7ec	csel	x2, x11, x8, lt
00000000002fd7f0	add	x0, sp, #0x40
00000000002fd7f4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002fd7f8	adrp	x1, 1565 ; 0x91a000
00000000002fd7fc	add	x1, x1, #0x5df ; literal pool for: "("
00000000002fd800	add	x0, sp, #0x40
00000000002fd804	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002fd808	ldr	w0, [x26, #0x8]
00000000002fd80c	add	x20, sp, #0x20
00000000002fd810	add	x8, sp, #0x20
00000000002fd814	mov	x1, #0x0
00000000002fd818	bl	__ZN2cs8NumToStrEiPKc
00000000002fd81c	ldrb	w8, [sp, #0x37]
00000000002fd820	sxtb	w9, w8
00000000002fd824	ldp	x10, x11, [sp, #0x20]
00000000002fd828	cmp	w9, #0x0
00000000002fd82c	csel	x1, x10, x20, lt
00000000002fd830	csel	x2, x11, x8, lt
00000000002fd834	add	x0, sp, #0x40
00000000002fd838	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002fd83c	ldrsb	w8, [sp, #0x37]
00000000002fd840	tbz	w8, #0x1f, 0x2fd84c
00000000002fd844	ldr	x0, [sp, #0x20]
00000000002fd848	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd84c	adrp	x1, 1561 ; 0x916000
00000000002fd850	add	x1, x1, #0x395 ; literal pool for: ")"
00000000002fd854	add	x0, sp, #0x40
00000000002fd858	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002fd85c	ldr	w8, [x26, #0x74]
00000000002fd860	sub	w8, w8, #0x2
00000000002fd864	cmp	w8, #0xa
00000000002fd868	b.hs	0x2fd88c
00000000002fd86c	mov	w9, #0x30f
00000000002fd870	lsr	w9, w9, w8
00000000002fd874	tbz	w9, #0x0, 0x2fd88c
00000000002fd878	adrp	x9, 1736 ; 0x9c5000
00000000002fd87c	add	x9, x9, #0xac0
00000000002fd880	ldr	x1, [x9, w8, sxtw #3]
00000000002fd884	add	x0, sp, #0x40
00000000002fd888	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002fd88c	adrp	x1, 1563 ; 0x918000
00000000002fd890	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002fd894	add	x0, sp, #0x40
00000000002fd898	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002fd89c	ldp	x8, x9, [x26, #0x28]
00000000002fd8a0	cmp	x9, x8
00000000002fd8a4	b.eq	0x2fd970
00000000002fd8a8	add	w21, w21, #0x1
00000000002fd8ac	sub	x25, x9, #0x8
00000000002fd8b0	add	x27, sp, #0x8
00000000002fd8b4	adrp	x28, 1574 ; 0x923000
00000000002fd8b8	add	x28, x28, #0x841 ; literal pool for: "     "
00000000002fd8bc	ldr	x22, [x25]
00000000002fd8c0	cmp	x25, x8
00000000002fd8c4	adrp	x8, 1574 ; 0x923000
00000000002fd8c8	add	x8, x8, #0x847 ; literal pool for: "|    "
00000000002fd8cc	csel	x20, x28, x8, eq
00000000002fd8d0	ldrb	w8, [x19, #0x17]
00000000002fd8d4	sxtb	w9, w8
00000000002fd8d8	ldr	x10, [x19, #0x8]
00000000002fd8dc	cmp	w9, #0x0
00000000002fd8e0	csel	x23, x10, x8, lt
00000000002fd8e4	add	x1, x23, #0x5
00000000002fd8e8	add	x0, sp, #0x8
00000000002fd8ec	add	x2, sp, #0x20
00000000002fd8f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000002fd8f4	ldrsb	w8, [sp, #0x1f]
00000000002fd8f8	ldr	x9, [sp, #0x8]
00000000002fd8fc	cmp	w8, #0x0
00000000002fd900	csel	x24, x9, x27, lt
00000000002fd904	cbz	x23, 0x2fd924
00000000002fd908	ldrsb	w8, [x19, #0x17]
00000000002fd90c	ldr	x9, [x19]
00000000002fd910	cmp	w8, #0x0
00000000002fd914	csel	x1, x9, x19, lt
00000000002fd918	mov	x0, x24
00000000002fd91c	mov	x2, x23
00000000002fd920	bl	0x889694 ; symbol stub for: _memmove
00000000002fd924	add	x8, x24, x23
00000000002fd928	ldr	w9, [x20]
00000000002fd92c	str	w9, [x8]
00000000002fd930	ldrb	w9, [x20, #0x4]
00000000002fd934	strb	w9, [x8, #0x4]
00000000002fd938	strb	wzr, [x8, #0x5]
00000000002fd93c	add	x2, sp, #0x8
00000000002fd940	mov	x0, x22
00000000002fd944	mov	x1, x21
00000000002fd948	bl	__ZNK19hierarchicalDigraph4DumpEiNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002fd94c	ldrsb	w8, [sp, #0x1f]
00000000002fd950	tbz	w8, #0x1f, 0x2fd95c
00000000002fd954	ldr	x0, [sp, #0x8]
00000000002fd958	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd95c	ldr	x8, [x26, #0x28]
00000000002fd960	sub	x9, x25, #0x8
00000000002fd964	cmp	x25, x8
00000000002fd968	mov	x25, x9
00000000002fd96c	b.ne	0x2fd8bc
00000000002fd970	ldrsb	w8, [sp, #0x57]
00000000002fd974	tbz	w8, #0x1f, 0x2fd980
00000000002fd978	ldr	x0, [sp, #0x40]
00000000002fd97c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd980	ldur	x8, [x29, #-0x58]
00000000002fd984	adrp	x9, 1703 ; 0x9a4000
00000000002fd988	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002fd98c	ldr	x9, [x9]
00000000002fd990	cmp	x9, x8
00000000002fd994	b.ne	0x2fda80
00000000002fd998	ldp	x29, x30, [sp, #0xd0]
00000000002fd99c	ldp	x20, x19, [sp, #0xc0]
00000000002fd9a0	ldp	x22, x21, [sp, #0xb0]
00000000002fd9a4	ldp	x24, x23, [sp, #0xa0]
00000000002fd9a8	ldp	x26, x25, [sp, #0x90]
00000000002fd9ac	ldp	x28, x27, [sp, #0x80]
00000000002fd9b0	add	sp, sp, #0xe0
00000000002fd9b4	ret
00000000002fd9b8	ldr	d0, [x26, #0x10]
00000000002fd9bc	fcmp	d0, #0.0
00000000002fd9c0	b.eq	0x2fda6c
00000000002fd9c4	bl	__Z11csGetPTablev
00000000002fd9c8	ldr	d0, [x26, #0x10]
00000000002fd9cc	fcmp	d0, #0.0
00000000002fd9d0	fmov	d1, #-0.50000000
00000000002fd9d4	fmov	d2, #0.50000000
00000000002fd9d8	fcsel	d1, d2, d1, gt
00000000002fd9dc	fadd	d0, d0, d1
00000000002fd9e0	fcvtzs	w1, d0
00000000002fd9e4	bl	__ZNK2cs15csPeriodicTable9GetSymbolEi
00000000002fd9e8	mov	x1, x0
00000000002fd9ec	adrp	x0, 1562 ; 0x917000
00000000002fd9f0	add	x0, x0, #0x84f ; literal pool for: "["
00000000002fd9f4	add	x8, sp, #0x60
00000000002fd9f8	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002fd9fc	adrp	x1, 1562 ; 0x917000
00000000002fda00	add	x1, x1, #0x857 ; literal pool for: "]"
00000000002fda04	add	x0, sp, #0x60
00000000002fda08	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002fda0c	ldr	q0, [x0]
00000000002fda10	ldr	x8, [x0, #0x10]
00000000002fda14	str	x8, [sp, #0x30]
00000000002fda18	str	q0, [sp, #0x20]
00000000002fda1c	stp	xzr, xzr, [x0, #0x8]
00000000002fda20	str	xzr, [x0]
00000000002fda24	ldrb	w8, [sp, #0x37]
00000000002fda28	sxtb	w9, w8
00000000002fda2c	ldp	x10, x11, [sp, #0x20]
00000000002fda30	cmp	w9, #0x0
00000000002fda34	add	x9, sp, #0x20
00000000002fda38	csel	x1, x10, x9, lt
00000000002fda3c	csel	x2, x11, x8, lt
00000000002fda40	add	x0, sp, #0x40
00000000002fda44	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002fda48	ldrsb	w8, [sp, #0x37]
00000000002fda4c	tbz	w8, #0x1f, 0x2fda58
00000000002fda50	ldr	x0, [sp, #0x20]
00000000002fda54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fda58	ldrsb	w8, [sp, #0x77]
00000000002fda5c	tbz	w8, #0x1f, 0x2fd7f8
00000000002fda60	ldr	x0, [sp, #0x60]
00000000002fda64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fda68	b	0x2fd7f8
00000000002fda6c	adrp	x1, 1562 ; 0x917000
00000000002fda70	add	x1, x1, #0x20f ; literal pool for: "(empty)"
00000000002fda74	add	x0, sp, #0x40
00000000002fda78	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002fda7c	b	0x2fd7f8
00000000002fda80	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000002fda84	mov	x19, x0
00000000002fda88	ldrsb	w8, [sp, #0x37]
00000000002fda8c	tbz	w8, #0x1f, 0x2fdaa0
; ... (truncated 31 instructions)
```

### `hierarchicalDigraph::GetAllDescriptors(std::__1::vector<std::__1::vector<ccCIPAtomType, std::__1::allocator<ccCIPAtomType>>, std::__1::allocator<std::__1::vector<ccCIPAtomType, std::__1::allocator<ccCIPAtomType>>>>*, hierarchicalDigraph const*, int, int) const`

- **符号原名**：`__ZNK19hierarchicalDigraph17GetAllDescriptorsEPNSt3__16vectorINS1_I13ccCIPAtomTypeNS0_9allocatorIS2_EEEENS3_IS5_EEEEPKS_ii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：152 行

```asm
00000000002faf34	stp	x28, x27, [sp, #-0x60]!
00000000002faf38	stp	x26, x25, [sp, #0x10]
00000000002faf3c	stp	x24, x23, [sp, #0x20]
00000000002faf40	stp	x22, x21, [sp, #0x30]
00000000002faf44	stp	x20, x19, [sp, #0x40]
00000000002faf48	stp	x29, x30, [sp, #0x50]
00000000002faf4c	add	x29, sp, #0x50
00000000002faf50	mov	x19, x4
00000000002faf54	mov	x22, x3
00000000002faf58	mov	x23, x2
00000000002faf5c	mov	x20, x1
00000000002faf60	mov	x21, x0
00000000002faf64	ldr	w10, [x0, #0x74]
00000000002faf68	cmp	w10, #0xb
00000000002faf6c	mov	w8, #0x1
00000000002faf70	lsl	w8, w8, w10
00000000002faf74	mov	w9, #0xc03
00000000002faf78	and	w8, w8, w9
00000000002faf7c	ccmp	w8, #0x0, #0x4, ls
00000000002faf80	b.eq	0x2fb084
00000000002faf84	ldp	x9, x8, [x20]
00000000002faf88	sub	x8, x8, x9
00000000002faf8c	asr	x8, x8, #3
00000000002faf90	mov	x9, #-0x5555555555555556
00000000002faf94	movk	x9, #0xaaab
00000000002faf98	mul	x8, x8, x9
00000000002faf9c	cmp	x8, w22, sxtw
00000000002fafa0	b.eq	0x2fb0dc
00000000002fafa4	ldp	x8, x24, [x21, #0x28]
00000000002fafa8	cmp	x8, x24
00000000002fafac	b.eq	0x2fb0dc
00000000002fafb0	cmp	x21, x23
00000000002fafb4	b.ne	0x2fb0b4
00000000002fafb8	cmp	w19, #0x1
00000000002fafbc	b.eq	0x2fb0b4
00000000002fafc0	mov	w9, #0x0
00000000002fafc4	mov	w10, #0x1
00000000002fafc8	mov	w11, #0xc03
00000000002fafcc	mov	x12, x24
00000000002fafd0	ldr	x0, [x12, #-0x8]!
00000000002fafd4	ldr	w13, [x0, #0x74]
00000000002fafd8	cmp	w13, #0xb
00000000002fafdc	lsl	w13, w10, w13
00000000002fafe0	and	w13, w13, w11
00000000002fafe4	ccmp	w13, #0x0, #0x4, ls
00000000002fafe8	b.eq	0x2faff8
00000000002fafec	cmp	x12, x8
00000000002faff0	b.ne	0x2fafd0
00000000002faff4	b	0x2fb01c
00000000002faff8	add	w9, w9, #0x1
00000000002faffc	cmp	w9, w19
00000000002fb000	b.ne	0x2fafec
00000000002fb004	add	w3, w22, #0x1
00000000002fb008	mov	x1, x20
00000000002fb00c	mov	x2, x21
00000000002fb010	mov	x4, x19
00000000002fb014	bl	__ZNK19hierarchicalDigraph17GetAllDescriptorsEPNSt3__16vectorINS1_I13ccCIPAtomTypeNS0_9allocatorIS2_EEEENS3_IS5_EEEEPKS_ii
00000000002fb018	ldp	x8, x24, [x21, #0x28]
00000000002fb01c	cmp	x24, x8
00000000002fb020	b.eq	0x2fb0dc
00000000002fb024	mov	w23, #0x0
00000000002fb028	add	w22, w22, #0x1
00000000002fb02c	mov	w25, #0x1
00000000002fb030	mov	w26, #0xc02
00000000002fb034	ldr	x0, [x24, #-0x8]!
00000000002fb038	ldr	w9, [x0, #0x74]
00000000002fb03c	cmp	w9, #0xb
00000000002fb040	lsl	w10, w25, w9
00000000002fb044	and	w10, w10, w26
00000000002fb048	ccmp	w10, #0x0, #0x4, ls
00000000002fb04c	b.ne	0x2fb058
00000000002fb050	cmp	w9, #0x0
00000000002fb054	cinc	w23, w23, ne
00000000002fb058	cmp	w23, w19
00000000002fb05c	b.eq	0x2fb078
00000000002fb060	mov	x1, x20
00000000002fb064	mov	x2, x21
00000000002fb068	mov	x3, x22
00000000002fb06c	mov	x4, x19
00000000002fb070	bl	__ZNK19hierarchicalDigraph17GetAllDescriptorsEPNSt3__16vectorINS1_I13ccCIPAtomTypeNS0_9allocatorIS2_EEEENS3_IS5_EEEEPKS_ii
00000000002fb074	ldr	x8, [x21, #0x28]
00000000002fb078	cmp	x24, x8
00000000002fb07c	b.ne	0x2fb034
00000000002fb080	b	0x2fb0dc
00000000002fb084	ldr	x8, [x20]
00000000002fb088	mov	w9, #0x18
00000000002fb08c	smaddl	x24, w22, w9, x8
00000000002fb090	mov	x26, x24
00000000002fb094	ldr	x9, [x26, #0x8]!
00000000002fb098	mov	x25, x24
00000000002fb09c	ldr	x8, [x25, #0x10]!
00000000002fb0a0	cmp	x9, x8
00000000002fb0a4	b.eq	0x2fb0f8
00000000002fb0a8	str	w10, [x9], #0x4
00000000002fb0ac	str	x9, [x26]
00000000002fb0b0	b	0x2faf84
00000000002fb0b4	add	w22, w22, #0x1
00000000002fb0b8	ldr	x0, [x24, #-0x8]!
00000000002fb0bc	mov	x1, x20
00000000002fb0c0	mov	x2, x23
00000000002fb0c4	mov	x3, x22
00000000002fb0c8	mov	x4, x19
00000000002fb0cc	bl	__ZNK19hierarchicalDigraph17GetAllDescriptorsEPNSt3__16vectorINS1_I13ccCIPAtomTypeNS0_9allocatorIS2_EEEENS3_IS5_EEEEPKS_ii
00000000002fb0d0	ldr	x8, [x21, #0x28]
00000000002fb0d4	cmp	x24, x8
00000000002fb0d8	b.ne	0x2fb0b8
00000000002fb0dc	ldp	x29, x30, [sp, #0x50]
00000000002fb0e0	ldp	x20, x19, [sp, #0x40]
00000000002fb0e4	ldp	x22, x21, [sp, #0x30]
00000000002fb0e8	ldp	x24, x23, [sp, #0x20]
00000000002fb0ec	ldp	x26, x25, [sp, #0x10]
00000000002fb0f0	ldp	x28, x27, [sp], #0x60
00000000002fb0f4	ret
00000000002fb0f8	ldr	x0, [x24]
00000000002fb0fc	sub	x8, x9, x0
00000000002fb100	asr	x27, x8, #2
00000000002fb104	add	x11, x27, #0x1
00000000002fb108	lsr	x12, x11, #62
00000000002fb10c	cbnz	x12, 0x2fb18c
00000000002fb110	asr	x12, x8, #1
00000000002fb114	cmp	x12, x11
00000000002fb118	csel	x11, x12, x11, hi
00000000002fb11c	mov	x12, #0x7ffffffffffffffc
00000000002fb120	mov	x13, #0x3fffffffffffffff
00000000002fb124	cmp	x8, x12
00000000002fb128	csel	x1, x11, x13, lo
00000000002fb12c	cbz	x1, 0x2fb14c
00000000002fb130	mov	x0, x25
00000000002fb134	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI13ccCIPAtomTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000002fb138	mov	x8, x0
00000000002fb13c	ldr	x9, [x26]
00000000002fb140	ldr	x0, [x24]
00000000002fb144	ldr	w10, [x21, #0x74]
00000000002fb148	b	0x2fb150
00000000002fb14c	mov	x8, #0x0
00000000002fb150	add	x11, x8, x27, lsl #2
00000000002fb154	add	x8, x8, x1, lsl #2
00000000002fb158	mov	x12, x11
00000000002fb15c	str	w10, [x12], #0x4
00000000002fb160	cmp	x9, x0
00000000002fb164	b.eq	0x2fb174
00000000002fb168	ldr	w10, [x9, #-0x4]!
00000000002fb16c	str	w10, [x11, #-0x4]!
00000000002fb170	b	0x2fb160
00000000002fb174	str	x11, [x24]
00000000002fb178	str	x12, [x26]
00000000002fb17c	str	x8, [x25]
00000000002fb180	cbz	x0, 0x2faf84
00000000002fb184	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fb188	b	0x2faf84
00000000002fb18c	mov	x0, x24
00000000002fb190	bl	__ZNKSt3__16vectorI13ccCIPAtomTypeNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
```

### `hierarchicalDigraph::hierarchicalDigraph(ccStereoCIP const*, ccMolecule const*, int, ccCIPRuleLevel, bool)`

- **符号原名**：`__ZN19hierarchicalDigraphC2EPK11ccStereoCIPPK10ccMoleculei14ccCIPRuleLevelb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：152 行

```asm
0000000000302c04	stp	x24, x23, [sp, #-0x40]!
0000000000302c08	stp	x22, x21, [sp, #0x10]
0000000000302c0c	stp	x20, x19, [sp, #0x20]
0000000000302c10	stp	x29, x30, [sp, #0x30]
0000000000302c14	add	x29, sp, #0x30
0000000000302c18	mov	x19, x0
0000000000302c1c	adrp	x8, 1731 ; 0x9c5000
0000000000302c20	add	x8, x8, #0xa30
0000000000302c24	str	x8, [x0]
0000000000302c28	str	w3, [x0, #0x8]
0000000000302c2c	stp	w4, wzr, [x0, #0x18]
0000000000302c30	str	x2, [x0, #0x20]
0000000000302c34	mov	x22, x0
0000000000302c38	str	xzr, [x22, #0x28]!
0000000000302c3c	stp	xzr, xzr, [x0, #0x30]
0000000000302c40	movi.2d	v0, #0000000000000000
0000000000302c44	mov	x20, x0
0000000000302c48	str	q0, [x20, #0x50]!
0000000000302c4c	str	x1, [x0, #0x48]
0000000000302c50	str	q0, [x0, #0x60]
0000000000302c54	strb	w5, [x0, #0x70]
0000000000302c58	strb	wzr, [x0, #0x71]
0000000000302c5c	str	wzr, [x0, #0x74]
0000000000302c60	cmn	w3, #0x1
0000000000302c64	b.eq	0x302c7c
0000000000302c68	mov	x0, x19
0000000000302c6c	mov	x1, x3
0000000000302c70	bl	__ZNK19hierarchicalDigraph7ValueOfEi
0000000000302c74	ldr	x1, [x19, #0x48]
0000000000302c78	b	0x302c80
0000000000302c7c	fmov	d0, #-1.00000000
0000000000302c80	str	d0, [x19, #0x10]
0000000000302c84	ldr	w8, [x1, #0x168]
0000000000302c88	add	w9, w8, #0x1
0000000000302c8c	str	w9, [x1, #0x168]
0000000000302c90	str	w8, [x19, #0x40]
0000000000302c94	mov	w0, #0x18
0000000000302c98	bl	0x889298 ; symbol stub for: __Znwm
0000000000302c9c	mov	x21, x0
0000000000302ca0	stp	xzr, xzr, [x0]
0000000000302ca4	str	xzr, [x0, #0x10]
0000000000302ca8	mov	x0, x19
0000000000302cac	ldr	x8, [x0, #0x60]!
0000000000302cb0	ldur	x10, [x0, #-0x8]
0000000000302cb4	cmp	x10, x8
0000000000302cb8	b.hs	0x302cc8
0000000000302cbc	str	x21, [x10], #0x8
0000000000302cc0	str	x10, [x19, #0x58]
0000000000302cc4	b	0x302d50
0000000000302cc8	ldr	x9, [x20]
0000000000302ccc	sub	x10, x10, x9
0000000000302cd0	asr	x23, x10, #3
0000000000302cd4	add	x10, x23, #0x1
0000000000302cd8	lsr	x11, x10, #61
0000000000302cdc	cbnz	x11, 0x302e18
0000000000302ce0	mov	x11, #0x7ffffffffffffff8
0000000000302ce4	sub	x8, x8, x9
0000000000302ce8	asr	x9, x8, #2
0000000000302cec	cmp	x9, x10
0000000000302cf0	csel	x9, x9, x10, hi
0000000000302cf4	cmp	x8, x11
0000000000302cf8	mov	x8, #0x1fffffffffffffff
0000000000302cfc	csel	x1, x9, x8, lo
0000000000302d00	cbz	x1, 0x302d0c
0000000000302d04	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPNS_6vectorIP19hierarchicalDigraphNS1_IS4_EEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSB_m
0000000000302d08	b	0x302d10
0000000000302d0c	mov	x0, #0x0
0000000000302d10	add	x9, x0, x23, lsl #3
0000000000302d14	add	x8, x0, x1, lsl #3
0000000000302d18	mov	x10, x9
0000000000302d1c	str	x21, [x10], #0x8
0000000000302d20	ldp	x11, x0, [x19, #0x50]
0000000000302d24	cmp	x0, x11
0000000000302d28	b.eq	0x302d40
0000000000302d2c	ldr	x12, [x0, #-0x8]!
0000000000302d30	str	x12, [x9, #-0x8]!
0000000000302d34	cmp	x0, x11
0000000000302d38	b.ne	0x302d2c
0000000000302d3c	ldr	x0, [x20]
0000000000302d40	stp	x9, x10, [x19, #0x50]
0000000000302d44	str	x8, [x19, #0x60]
0000000000302d48	cbz	x0, 0x302d50
0000000000302d4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000302d50	ldr	x8, [x20]
0000000000302d54	ldr	x21, [x8]
0000000000302d58	ldr	x10, [x21, #0x8]
0000000000302d5c	mov	x0, x21
0000000000302d60	ldr	x8, [x0, #0x10]!
0000000000302d64	cmp	x10, x8
0000000000302d68	b.hs	0x302d78
0000000000302d6c	str	x19, [x10], #0x8
0000000000302d70	str	x10, [x21, #0x8]
0000000000302d74	b	0x302e00
0000000000302d78	ldr	x9, [x21]
0000000000302d7c	sub	x10, x10, x9
0000000000302d80	asr	x23, x10, #3
0000000000302d84	add	x10, x23, #0x1
0000000000302d88	lsr	x11, x10, #61
0000000000302d8c	cbnz	x11, 0x302e24
0000000000302d90	mov	x11, #0x7ffffffffffffff8
0000000000302d94	sub	x8, x8, x9
0000000000302d98	asr	x9, x8, #2
0000000000302d9c	cmp	x9, x10
0000000000302da0	csel	x9, x9, x10, hi
0000000000302da4	cmp	x8, x11
0000000000302da8	mov	x8, #0x1fffffffffffffff
0000000000302dac	csel	x1, x9, x8, lo
0000000000302db0	cbz	x1, 0x302dbc
0000000000302db4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19hierarchicalDigraphEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000302db8	b	0x302dc0
0000000000302dbc	mov	x0, #0x0
0000000000302dc0	add	x9, x0, x23, lsl #3
0000000000302dc4	add	x8, x0, x1, lsl #3
0000000000302dc8	mov	x10, x9
0000000000302dcc	str	x19, [x10], #0x8
0000000000302dd0	ldp	x11, x0, [x21]
0000000000302dd4	cmp	x0, x11
0000000000302dd8	b.eq	0x302df0
0000000000302ddc	ldr	x12, [x0, #-0x8]!
0000000000302de0	str	x12, [x9, #-0x8]!
0000000000302de4	cmp	x0, x11
0000000000302de8	b.ne	0x302ddc
0000000000302dec	ldr	x0, [x21]
0000000000302df0	stp	x9, x10, [x21]
0000000000302df4	str	x8, [x21, #0x10]
0000000000302df8	cbz	x0, 0x302e00
0000000000302dfc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000302e00	mov	x0, x19
0000000000302e04	ldp	x29, x30, [sp, #0x30]
0000000000302e08	ldp	x20, x19, [sp, #0x20]
0000000000302e0c	ldp	x22, x21, [sp, #0x10]
0000000000302e10	ldp	x24, x23, [sp], #0x40
0000000000302e14	ret
0000000000302e18	mov	x0, x20
0000000000302e1c	bl	__ZNKSt3__16vectorIPNS0_IP19hierarchicalDigraphNS_9allocatorIS2_EEEENS3_IS6_EEE20__throw_length_errorB8ue170006Ev
0000000000302e20	b	0x302e2c
0000000000302e24	mov	x0, x21
0000000000302e28	bl	__ZNKSt3__16vectorIP19hierarchicalDigraphNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000302e2c	brk	#0x1
0000000000302e30	b	0x302e38
0000000000302e34	b	0x302e38
0000000000302e38	mov	x21, x0
0000000000302e3c	ldr	x0, [x20]
0000000000302e40	cbz	x0, 0x302e4c
0000000000302e44	str	x0, [x19, #0x58]
0000000000302e48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000302e4c	ldr	x0, [x22]
0000000000302e50	cbz	x0, 0x302e5c
0000000000302e54	str	x0, [x19, #0x30]
0000000000302e58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000302e5c	mov	x0, x21
0000000000302e60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `hierarchicalDigraph::UpdateChildrenOrdering()`

- **符号原名**：`__ZN19hierarchicalDigraph22UpdateChildrenOrderingEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：147 行

```asm
00000000002fd380	sub	sp, sp, #0x70
00000000002fd384	stp	x28, x27, [sp, #0x10]
00000000002fd388	stp	x26, x25, [sp, #0x20]
00000000002fd38c	stp	x24, x23, [sp, #0x30]
00000000002fd390	stp	x22, x21, [sp, #0x40]
00000000002fd394	stp	x20, x19, [sp, #0x50]
00000000002fd398	stp	x29, x30, [sp, #0x60]
00000000002fd39c	add	x29, sp, #0x60
00000000002fd3a0	mov	x19, x0
00000000002fd3a4	ldr	x0, [x0, #0x28]
00000000002fd3a8	ldr	x1, [x19, #0x30]
00000000002fd3ac	subs	x8, x1, x0
00000000002fd3b0	asr	x8, x8, #3
00000000002fd3b4	clz	x8, x8
00000000002fd3b8	mov	w9, #0x7e
00000000002fd3bc	sub	x8, x9, x8, lsl #1
00000000002fd3c0	cmp	x1, x0
00000000002fd3c4	csel	x3, xzr, x8, eq
00000000002fd3c8	add	x2, sp, #0x8
00000000002fd3cc	mov	w4, #0x1
00000000002fd3d0	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER6HDLessPP19hierarchicalDigraphLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000002fd3d4	mov	x20, x19
00000000002fd3d8	ldp	x8, x9, [x20, #0x50]!
00000000002fd3dc	sub	x9, x9, x8
00000000002fd3e0	cmp	x9, #0x9
00000000002fd3e4	b.lo	0x2fd414
00000000002fd3e8	asr	x9, x9, #3
00000000002fd3ec	mov	w10, #0x2
00000000002fd3f0	cmp	x9, #0x2
00000000002fd3f4	csel	x9, x9, x10, hi
00000000002fd3f8	add	x8, x8, #0x8
00000000002fd3fc	sub	x9, x9, #0x1
00000000002fd400	ldr	x10, [x8], #0x8
00000000002fd404	ldr	x11, [x10]
00000000002fd408	str	x11, [x10, #0x8]
00000000002fd40c	subs	x9, x9, #0x1
00000000002fd410	b.ne	0x2fd400
00000000002fd414	ldp	x8, x28, [x19, #0x28]
00000000002fd418	cmp	x28, x8
00000000002fd41c	b.eq	0x2fd5a4
00000000002fd420	add	x21, x19, #0x60
00000000002fd424	mov	x24, #0x7ffffffffffffff8
00000000002fd428	mov	x25, #0x1fffffffffffffff
00000000002fd42c	ldr	x26, [x28, #-0x8]!
00000000002fd430	ldp	x8, x9, [x26, #0x50]
00000000002fd434	sub	x10, x9, x8
00000000002fd438	asr	x10, x10, #3
00000000002fd43c	add	x11, x10, #0x1
00000000002fd440	ldp	x23, x27, [x19, #0x50]
00000000002fd444	sub	x10, x27, x23
00000000002fd448	cmp	x11, x10, asr #3
00000000002fd44c	b.ls	0x2fd52c
00000000002fd450	str	x28, [sp]
00000000002fd454	asr	x28, x10, #3
00000000002fd458	mov	w0, #0x18
00000000002fd45c	bl	0x889298 ; symbol stub for: __Znwm
00000000002fd460	mov	x22, x0
00000000002fd464	stp	xzr, xzr, [x0, #0x8]
00000000002fd468	str	xzr, [x0]
00000000002fd46c	ldr	x8, [x21]
00000000002fd470	cmp	x27, x8
00000000002fd474	b.hs	0x2fd484
00000000002fd478	str	x22, [x27], #0x8
00000000002fd47c	str	x27, [x19, #0x58]
00000000002fd480	b	0x2fd504
00000000002fd484	add	x9, x28, #0x1
00000000002fd488	lsr	x10, x9, #61
00000000002fd48c	cbnz	x10, 0x2fd5c4
00000000002fd490	sub	x8, x8, x23
00000000002fd494	asr	x10, x8, #2
00000000002fd498	cmp	x10, x9
00000000002fd49c	csel	x9, x10, x9, hi
00000000002fd4a0	cmp	x8, x24
00000000002fd4a4	csel	x1, x9, x25, lo
00000000002fd4a8	cbz	x1, 0x2fd4b8
00000000002fd4ac	mov	x0, x21
00000000002fd4b0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPNS_6vectorIP19hierarchicalDigraphNS1_IS4_EEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSB_m
00000000002fd4b4	b	0x2fd4bc
00000000002fd4b8	mov	x0, #0x0
00000000002fd4bc	add	x9, x0, x28, lsl #3
00000000002fd4c0	mov	x27, x9
00000000002fd4c4	str	x22, [x27], #0x8
00000000002fd4c8	ldp	x10, x8, [x19, #0x50]
00000000002fd4cc	cmp	x8, x10
00000000002fd4d0	b.eq	0x2fd4e8
00000000002fd4d4	ldr	x11, [x8, #-0x8]!
00000000002fd4d8	str	x11, [x9, #-0x8]!
00000000002fd4dc	cmp	x8, x10
00000000002fd4e0	b.ne	0x2fd4d4
00000000002fd4e4	ldr	x8, [x20]
00000000002fd4e8	add	x10, x0, x1, lsl #3
00000000002fd4ec	stp	x9, x27, [x19, #0x50]
00000000002fd4f0	str	x10, [x19, #0x60]
00000000002fd4f4	cbz	x8, 0x2fd504
00000000002fd4f8	mov	x0, x8
00000000002fd4fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd500	ldr	x27, [x19, #0x58]
00000000002fd504	ldp	x8, x9, [x26, #0x50]
00000000002fd508	sub	x10, x9, x8
00000000002fd50c	asr	x10, x10, #3
00000000002fd510	add	x10, x10, #0x1
00000000002fd514	ldr	x23, [x20]
00000000002fd518	sub	x11, x27, x23
00000000002fd51c	asr	x28, x11, #3
00000000002fd520	cmp	x10, x11, asr #3
00000000002fd524	b.hi	0x2fd458
00000000002fd528	ldr	x28, [sp]
00000000002fd52c	cmp	x9, x8
00000000002fd530	b.eq	0x2fd598
00000000002fd534	mov	x22, #0x0
00000000002fd538	add	x23, x22, #0x1
00000000002fd53c	ldr	x9, [x20]
00000000002fd540	add	x9, x9, x22, lsl #3
00000000002fd544	ldr	x0, [x9, #0x8]
00000000002fd548	ldp	x10, x9, [x0]
00000000002fd54c	ldr	x8, [x8, x22, lsl #3]
00000000002fd550	sub	x9, x9, x10
00000000002fd554	ldp	x8, x10, [x8]
00000000002fd558	sub	x8, x10, x8
00000000002fd55c	asr	x8, x8, #3
00000000002fd560	add	x1, x8, x9, asr #3
00000000002fd564	bl	__ZNSt3__16vectorIP19hierarchicalDigraphNS_9allocatorIS2_EEE7reserveEm
00000000002fd568	ldr	x8, [x26, #0x50]
00000000002fd56c	ldr	x8, [x8, x22, lsl #3]
00000000002fd570	ldp	x0, x1, [x8]
00000000002fd574	ldr	x8, [x20]
00000000002fd578	add	x8, x8, x22, lsl #3
00000000002fd57c	ldr	x2, [x8, #0x8]
00000000002fd580	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEENS_11__wrap_iterIPP19hierarchicalDigraphEESB_NS_20back_insert_iteratorINS_6vectorIS9_NS_9allocatorIS9_EEEEEELi0EEENS_4pairIT0_T2_EESJ_T1_SK_
00000000002fd584	ldp	x8, x9, [x26, #0x50]
00000000002fd588	sub	x9, x9, x8
00000000002fd58c	cmp	x23, x9, asr #3
00000000002fd590	mov	x22, x23
00000000002fd594	b.lo	0x2fd538
00000000002fd598	ldr	x8, [x19, #0x28]
00000000002fd59c	cmp	x28, x8
00000000002fd5a0	b.ne	0x2fd42c
00000000002fd5a4	ldp	x29, x30, [sp, #0x60]
00000000002fd5a8	ldp	x20, x19, [sp, #0x50]
00000000002fd5ac	ldp	x22, x21, [sp, #0x40]
00000000002fd5b0	ldp	x24, x23, [sp, #0x30]
00000000002fd5b4	ldp	x26, x25, [sp, #0x20]
00000000002fd5b8	ldp	x28, x27, [sp, #0x10]
00000000002fd5bc	add	sp, sp, #0x70
00000000002fd5c0	ret
00000000002fd5c4	mov	x0, x20
00000000002fd5c8	bl	__ZNKSt3__16vectorIPNS0_IP19hierarchicalDigraphNS_9allocatorIS2_EEEENS3_IS6_EEE20__throw_length_errorB8ue170006Ev
```

### `hierarchicalDigraph::ReverseDigraph(hierarchicalDigraph const*, std::__1::vector<hierarchicalDigraph*, std::__1::allocator<hierarchicalDigraph*>>*) const`

- **符号原名**：`__ZNK19hierarchicalDigraph14ReverseDigraphEPKS_PNSt3__16vectorIPS_NS2_9allocatorIS4_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：146 行

```asm
00000000002fe190	stp	x26, x25, [sp, #-0x50]!
00000000002fe194	stp	x24, x23, [sp, #0x10]
00000000002fe198	stp	x22, x21, [sp, #0x20]
00000000002fe19c	stp	x20, x19, [sp, #0x30]
00000000002fe1a0	stp	x29, x30, [sp, #0x40]
00000000002fe1a4	add	x29, sp, #0x40
00000000002fe1a8	mov	x21, x2
00000000002fe1ac	mov	x19, x1
00000000002fe1b0	mov	x22, x0
00000000002fe1b4	mov	w0, #0x78
00000000002fe1b8	bl	0x889298 ; symbol stub for: __Znwm
00000000002fe1bc	mov	x20, x0
00000000002fe1c0	mov	x1, x22
00000000002fe1c4	bl	__ZN19hierarchicalDigraphC2ERKS_
00000000002fe1c8	mov	x0, x21
00000000002fe1cc	ldr	x9, [x0, #0x10]!
00000000002fe1d0	ldur	x8, [x0, #-0x8]
00000000002fe1d4	cmp	x8, x9
00000000002fe1d8	b.eq	0x2fe1e8
00000000002fe1dc	str	x20, [x8], #0x8
00000000002fe1e0	str	x8, [x21, #0x8]
00000000002fe1e4	b	0x2fe26c
00000000002fe1e8	ldr	x9, [x21]
00000000002fe1ec	sub	x8, x8, x9
00000000002fe1f0	asr	x23, x8, #3
00000000002fe1f4	add	x9, x23, #0x1
00000000002fe1f8	lsr	x10, x9, #61
00000000002fe1fc	cbnz	x10, 0x2fe3b4
00000000002fe200	asr	x10, x8, #2
00000000002fe204	cmp	x10, x9
00000000002fe208	csel	x9, x10, x9, hi
00000000002fe20c	mov	x10, #0x7ffffffffffffff8
00000000002fe210	mov	x11, #0x1fffffffffffffff
00000000002fe214	cmp	x8, x10
00000000002fe218	csel	x1, x9, x11, lo
00000000002fe21c	cbz	x1, 0x2fe228
00000000002fe220	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19hierarchicalDigraphEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002fe224	b	0x2fe22c
00000000002fe228	mov	x0, #0x0
00000000002fe22c	add	x9, x0, x23, lsl #3
00000000002fe230	add	x8, x0, x1, lsl #3
00000000002fe234	mov	x10, x9
00000000002fe238	str	x20, [x10], #0x8
00000000002fe23c	ldp	x11, x0, [x21]
00000000002fe240	cmp	x0, x11
00000000002fe244	b.eq	0x2fe25c
00000000002fe248	ldr	x12, [x0, #-0x8]!
00000000002fe24c	str	x12, [x9, #-0x8]!
00000000002fe250	cmp	x0, x11
00000000002fe254	b.ne	0x2fe248
00000000002fe258	ldr	x0, [x21]
00000000002fe25c	stp	x9, x10, [x21]
00000000002fe260	str	x8, [x21, #0x10]
00000000002fe264	cbz	x0, 0x2fe26c
00000000002fe268	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fe26c	mov	x23, x20
00000000002fe270	ldp	x9, x8, [x23, #0x28]!
00000000002fe274	cmp	x9, x8
00000000002fe278	b.eq	0x2fe2cc
00000000002fe27c	mov	x10, #0x0
00000000002fe280	ldr	w11, [x19, #0x8]
00000000002fe284	ldr	x12, [x9, x10]
00000000002fe288	ldr	w12, [x12, #0x8]
00000000002fe28c	cmp	w12, w11
00000000002fe290	b.eq	0x2fe2a8
00000000002fe294	add	x10, x10, #0x8
00000000002fe298	add	x12, x9, x10
00000000002fe29c	cmp	x12, x8
00000000002fe2a0	b.ne	0x2fe284
00000000002fe2a4	b	0x2fe2cc
00000000002fe2a8	add	x24, x9, x10
00000000002fe2ac	add	x1, x24, #0x8
00000000002fe2b0	subs	x25, x8, x1
00000000002fe2b4	b.eq	0x2fe2c4
00000000002fe2b8	mov	x0, x24
00000000002fe2bc	mov	x2, x25
00000000002fe2c0	bl	0x889694 ; symbol stub for: _memmove
00000000002fe2c4	add	x8, x24, x25
00000000002fe2c8	str	x8, [x20, #0x30]
00000000002fe2cc	ldr	x0, [x22, #0x68]
00000000002fe2d0	cbz	x0, 0x2fe394
00000000002fe2d4	mov	x1, x22
00000000002fe2d8	mov	x2, x21
00000000002fe2dc	bl	__ZNK19hierarchicalDigraph14ReverseDigraphEPKS_PNSt3__16vectorIPS_NS2_9allocatorIS4_EEEE
00000000002fe2e0	mov	x21, x0
00000000002fe2e4	mov	x0, x20
00000000002fe2e8	ldr	x8, [x0, #0x38]!
00000000002fe2ec	ldur	x10, [x0, #-0x8]
00000000002fe2f0	cmp	x10, x8
00000000002fe2f4	b.hs	0x2fe304
00000000002fe2f8	str	x21, [x10], #0x8
00000000002fe2fc	str	x10, [x20, #0x30]
00000000002fe300	b	0x2fe38c
00000000002fe304	ldr	x9, [x23]
00000000002fe308	sub	x10, x10, x9
00000000002fe30c	asr	x22, x10, #3
00000000002fe310	add	x10, x22, #0x1
00000000002fe314	lsr	x11, x10, #61
00000000002fe318	cbnz	x11, 0x2fe3bc
00000000002fe31c	mov	x11, #0x7ffffffffffffff8
00000000002fe320	sub	x8, x8, x9
00000000002fe324	asr	x9, x8, #2
00000000002fe328	cmp	x9, x10
00000000002fe32c	csel	x9, x9, x10, hi
00000000002fe330	cmp	x8, x11
00000000002fe334	mov	x8, #0x1fffffffffffffff
00000000002fe338	csel	x1, x9, x8, lo
00000000002fe33c	cbz	x1, 0x2fe348
00000000002fe340	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19hierarchicalDigraphEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002fe344	b	0x2fe34c
00000000002fe348	mov	x0, #0x0
00000000002fe34c	add	x9, x0, x22, lsl #3
00000000002fe350	add	x8, x0, x1, lsl #3
00000000002fe354	mov	x10, x9
00000000002fe358	str	x21, [x10], #0x8
00000000002fe35c	ldp	x11, x0, [x20, #0x28]
00000000002fe360	cmp	x0, x11
00000000002fe364	b.eq	0x2fe37c
00000000002fe368	ldr	x12, [x0, #-0x8]!
00000000002fe36c	str	x12, [x9, #-0x8]!
00000000002fe370	cmp	x0, x11
00000000002fe374	b.ne	0x2fe368
00000000002fe378	ldr	x0, [x23]
00000000002fe37c	stp	x9, x10, [x20, #0x28]
00000000002fe380	str	x8, [x20, #0x38]
00000000002fe384	cbz	x0, 0x2fe38c
00000000002fe388	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fe38c	mov	x0, x20
00000000002fe390	bl	__ZN19hierarchicalDigraph22UpdateChildrenOrderingEv
00000000002fe394	str	x19, [x20, #0x68]
00000000002fe398	mov	x0, x20
00000000002fe39c	ldp	x29, x30, [sp, #0x40]
00000000002fe3a0	ldp	x20, x19, [sp, #0x30]
00000000002fe3a4	ldp	x22, x21, [sp, #0x20]
00000000002fe3a8	ldp	x24, x23, [sp, #0x10]
00000000002fe3ac	ldp	x26, x25, [sp], #0x50
00000000002fe3b0	ret
00000000002fe3b4	mov	x0, x21
00000000002fe3b8	bl	__ZNKSt3__16vectorIP19hierarchicalDigraphNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000002fe3bc	mov	x0, x23
00000000002fe3c0	bl	__ZNKSt3__16vectorIP19hierarchicalDigraphNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000002fe3c4	mov	x19, x0
00000000002fe3c8	mov	x0, x20
00000000002fe3cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fe3d0	mov	x0, x19
00000000002fe3d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `hierarchicalDigraph::IsOrdered() const`

- **符号原名**：`__ZNK19hierarchicalDigraph9IsOrderedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：144 行

```asm
00000000002fb2c4	sub	sp, sp, #0x1a0
00000000002fb2c8	stp	x28, x27, [sp, #0x160]
00000000002fb2cc	stp	x22, x21, [sp, #0x170]
00000000002fb2d0	stp	x20, x19, [sp, #0x180]
00000000002fb2d4	stp	x29, x30, [sp, #0x190]
00000000002fb2d8	add	x29, sp, #0x190
00000000002fb2dc	ldp	x8, x20, [x0, #0x28]
00000000002fb2e0	sub	x9, x20, x8
00000000002fb2e4	cmp	x9, #0x20
00000000002fb2e8	b.ne	0x2fb39c
00000000002fb2ec	cmp	x8, x20
00000000002fb2f0	b.eq	0x2fb3a4
00000000002fb2f4	mov	x19, x0
00000000002fb2f8	add	x21, x8, #0x8
00000000002fb2fc	cmp	x21, x20
00000000002fb300	b.eq	0x2fb31c
00000000002fb304	ldp	x0, x1, [x21, #-0x8]
00000000002fb308	mov	w2, #0x5
00000000002fb30c	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fb310	add	x21, x21, #0x8
00000000002fb314	tbnz	w0, #0x1f, 0x2fb2fc
00000000002fb318	sub	x20, x21, #0x10
00000000002fb31c	ldr	x8, [x19, #0x30]
00000000002fb320	cmp	x20, x8
00000000002fb324	b.eq	0x2fb3a4
00000000002fb328	ldr	x0, [x19, #0x20]
00000000002fb32c	mov	w1, #0x0
00000000002fb330	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000002fb334	mov	x20, x0
00000000002fb338	ldr	w1, [x19, #0x8]
00000000002fb33c	bl	__ZNK5ccSet5IsMemEi
00000000002fb340	tbnz	w0, #0x0, 0x2fb354
00000000002fb344	add	x0, x20, #0x58
00000000002fb348	ldr	w1, [x19, #0x8]
00000000002fb34c	bl	__ZNK5ccSet5IsMemEi
00000000002fb350	cbz	w0, 0x2fb39c
00000000002fb354	ldr	x8, [x19, #0x28]
00000000002fb358	ldp	x0, x1, [x8]
00000000002fb35c	mov	w2, #0x5
00000000002fb360	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fb364	mov	x21, x0
00000000002fb368	ldr	x8, [x19, #0x28]
00000000002fb36c	ldp	x0, x1, [x8, #0x10]
00000000002fb370	mov	w2, #0x5
00000000002fb374	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fb378	mov	x22, x0
00000000002fb37c	ldr	x8, [x19, #0x28]
00000000002fb380	ldp	x0, x1, [x8, #0x8]
00000000002fb384	mov	w2, #0x5
00000000002fb388	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fb38c	cmp	w21, #0x0
00000000002fb390	ccmp	w22, #0x0, #0x0, eq
00000000002fb394	ccmp	w0, #0x0, #0x4, eq
00000000002fb398	b.ne	0x2fb3c4
00000000002fb39c	mov	w21, #0x0
00000000002fb3a0	b	0x2fb3a8
00000000002fb3a4	mov	w21, #0x1
00000000002fb3a8	mov	x0, x21
00000000002fb3ac	ldp	x29, x30, [sp, #0x190]
00000000002fb3b0	ldp	x20, x19, [sp, #0x180]
00000000002fb3b4	ldp	x22, x21, [sp, #0x170]
00000000002fb3b8	ldp	x28, x27, [sp, #0x160]
00000000002fb3bc	add	sp, sp, #0x1a0
00000000002fb3c0	ret
00000000002fb3c4	ldr	x8, [x19, #0x28]
00000000002fb3c8	ldr	x8, [x8]
00000000002fb3cc	ldr	w1, [x8, #0x8]
00000000002fb3d0	sub	x8, x29, #0x88
00000000002fb3d4	mov	x0, x20
00000000002fb3d8	mov	w2, #0x0
00000000002fb3dc	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
00000000002fb3e0	ldr	x8, [x19, #0x28]
00000000002fb3e4	ldr	x8, [x8, #0x8]
00000000002fb3e8	ldr	w1, [x8, #0x8]
00000000002fb3ec	add	x8, sp, #0xb0
00000000002fb3f0	mov	x0, x20
00000000002fb3f4	mov	w2, #0x0
00000000002fb3f8	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
00000000002fb3fc	add	x8, sp, #0x58
00000000002fb400	sub	x0, x29, #0x88
00000000002fb404	add	x1, sp, #0xb0
00000000002fb408	bl	__ZNK5ccSeteoERKS_
00000000002fb40c	ldr	w22, [sp, #0xac]
00000000002fb410	tbz	w22, #0x1f, 0x2fb424
00000000002fb414	add	x0, sp, #0x58
00000000002fb418	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002fb41c	mov	x22, x0
00000000002fb420	str	w0, [sp, #0xac]
00000000002fb424	cmp	w22, #0x1
00000000002fb428	cset	w21, gt
00000000002fb42c	add	x0, sp, #0x58
00000000002fb430	bl	__ZN5ccSetD1Ev
00000000002fb434	cmp	w22, #0x2
00000000002fb438	b.lt	0x2fb4a4
00000000002fb43c	ldr	x8, [x19, #0x28]
00000000002fb440	ldr	x8, [x8, #0x18]
00000000002fb444	ldr	w1, [x8, #0x8]
00000000002fb448	add	x8, sp, #0x58
00000000002fb44c	mov	x0, x20
00000000002fb450	mov	w2, #0x0
00000000002fb454	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
00000000002fb458	mov	x8, sp
00000000002fb45c	sub	x0, x29, #0x88
00000000002fb460	add	x1, sp, #0x58
00000000002fb464	bl	__ZNK5ccSeteoERKS_
00000000002fb468	ldr	w20, [sp, #0x54]
00000000002fb46c	tbz	w20, #0x1f, 0x2fb480
00000000002fb470	mov	x0, sp
00000000002fb474	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002fb478	mov	x20, x0
00000000002fb47c	str	w0, [sp, #0x54]
00000000002fb480	mov	x0, sp
00000000002fb484	bl	__ZN5ccSetD1Ev
00000000002fb488	cmp	w20, #0x1
00000000002fb48c	b.gt	0x2fb49c
00000000002fb490	ldr	x8, [x19, #0x28]
00000000002fb494	ldp	x9, x10, [x8, #0x10]
00000000002fb498	stp	x10, x9, [x8, #0x10]
00000000002fb49c	add	x0, sp, #0x58
00000000002fb4a0	bl	__ZN5ccSetD1Ev
00000000002fb4a4	add	x0, sp, #0xb0
00000000002fb4a8	bl	__ZN5ccSetD1Ev
00000000002fb4ac	sub	x0, x29, #0x88
00000000002fb4b0	bl	__ZN5ccSetD1Ev
00000000002fb4b4	b	0x2fb3a8
00000000002fb4b8	mov	x19, x0
00000000002fb4bc	mov	x0, sp
00000000002fb4c0	bl	__ZN5ccSetD1Ev
00000000002fb4c4	b	0x2fb4d0
00000000002fb4c8	b	0x2fb4cc
00000000002fb4cc	mov	x19, x0
00000000002fb4d0	add	x0, sp, #0x58
00000000002fb4d4	bl	__ZN5ccSetD1Ev
00000000002fb4d8	b	0x2fb4e4
00000000002fb4dc	b	0x2fb4e0
00000000002fb4e0	mov	x19, x0
00000000002fb4e4	add	x0, sp, #0xb0
00000000002fb4e8	bl	__ZN5ccSetD1Ev
00000000002fb4ec	b	0x2fb4f4
00000000002fb4f0	mov	x19, x0
00000000002fb4f4	sub	x0, x29, #0x88
00000000002fb4f8	bl	__ZN5ccSetD1Ev
00000000002fb4fc	mov	x0, x19
00000000002fb500	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `hierarchicalDigraph::hierarchicalDigraph(hierarchicalDigraph const&)`

- **符号原名**：`__ZN19hierarchicalDigraphC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：133 行

```asm
00000000002fb7a4	stp	x28, x27, [sp, #-0x60]!
00000000002fb7a8	stp	x26, x25, [sp, #0x10]
00000000002fb7ac	stp	x24, x23, [sp, #0x20]
00000000002fb7b0	stp	x22, x21, [sp, #0x30]
00000000002fb7b4	stp	x20, x19, [sp, #0x40]
00000000002fb7b8	stp	x29, x30, [sp, #0x50]
00000000002fb7bc	add	x29, sp, #0x50
00000000002fb7c0	mov	x22, x1
00000000002fb7c4	mov	x19, x0
00000000002fb7c8	adrp	x8, 1738 ; 0x9c5000
00000000002fb7cc	add	x8, x8, #0xa30
00000000002fb7d0	str	x8, [x0]
00000000002fb7d4	ldr	w8, [x1, #0x8]
00000000002fb7d8	str	w8, [x0, #0x8]
00000000002fb7dc	ldr	d0, [x1, #0x10]
00000000002fb7e0	str	d0, [x0, #0x10]
00000000002fb7e4	ldr	d0, [x1, #0x18]
00000000002fb7e8	str	d0, [x0, #0x18]
00000000002fb7ec	ldr	x8, [x1, #0x20]
00000000002fb7f0	str	x8, [x0, #0x20]
00000000002fb7f4	mov	x20, x0
00000000002fb7f8	str	xzr, [x20, #0x28]!
00000000002fb7fc	stp	xzr, xzr, [x0, #0x30]
00000000002fb800	ldr	x1, [x1, #0x28]
00000000002fb804	ldr	x2, [x22, #0x30]
00000000002fb808	sub	x8, x2, x1
00000000002fb80c	asr	x3, x8, #3
00000000002fb810	mov	x0, x20
00000000002fb814	bl	__ZNSt3__16vectorIP19hierarchicalDigraphNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000002fb818	ldr	x8, [x22, #0x48]
00000000002fb81c	mov	x21, x19
00000000002fb820	str	xzr, [x21, #0x50]!
00000000002fb824	stur	x8, [x21, #-0x8]
00000000002fb828	stp	xzr, xzr, [x21, #0x8]
00000000002fb82c	ldr	x9, [x22, #0x68]
00000000002fb830	str	x9, [x21, #0x18]
00000000002fb834	ldrb	w9, [x22, #0x70]
00000000002fb838	strb	w9, [x21, #0x20]
00000000002fb83c	strb	wzr, [x21, #0x21]
00000000002fb840	ldr	w9, [x22, #0x74]
00000000002fb844	str	w9, [x21, #0x24]
00000000002fb848	ldp	x25, x9, [x22, #0x50]
00000000002fb84c	cmp	x25, x9
00000000002fb850	b.eq	0x2fb93c
00000000002fb854	add	x23, x19, #0x60
00000000002fb858	mov	x26, #0x7ffffffffffffff8
00000000002fb85c	mov	x27, #0x1fffffffffffffff
00000000002fb860	mov	w0, #0x18
00000000002fb864	bl	0x889298 ; symbol stub for: __Znwm
00000000002fb868	mov	x24, x0
00000000002fb86c	ldr	x8, [x25]
00000000002fb870	stp	xzr, xzr, [x0, #0x8]
00000000002fb874	str	xzr, [x0]
00000000002fb878	ldp	x1, x2, [x8]
00000000002fb87c	sub	x8, x2, x1
00000000002fb880	asr	x3, x8, #3
00000000002fb884	bl	__ZNSt3__16vectorIP19hierarchicalDigraphNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000002fb888	ldp	x9, x8, [x19, #0x58]
00000000002fb88c	cmp	x9, x8
00000000002fb890	b.hs	0x2fb8a0
00000000002fb894	str	x24, [x9], #0x8
00000000002fb898	str	x9, [x19, #0x58]
00000000002fb89c	b	0x2fb928
00000000002fb8a0	ldr	x10, [x21]
00000000002fb8a4	sub	x9, x9, x10
00000000002fb8a8	asr	x28, x9, #3
00000000002fb8ac	add	x9, x28, #0x1
00000000002fb8b0	lsr	x11, x9, #61
00000000002fb8b4	cbnz	x11, 0x2fb96c
00000000002fb8b8	sub	x8, x8, x10
00000000002fb8bc	asr	x10, x8, #2
00000000002fb8c0	cmp	x10, x9
00000000002fb8c4	csel	x9, x10, x9, hi
00000000002fb8c8	cmp	x8, x26
00000000002fb8cc	csel	x1, x9, x27, lo
00000000002fb8d0	cbz	x1, 0x2fb8e0
00000000002fb8d4	mov	x0, x23
00000000002fb8d8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPNS_6vectorIP19hierarchicalDigraphNS1_IS4_EEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSB_m
00000000002fb8dc	b	0x2fb8e4
00000000002fb8e0	mov	x0, #0x0
00000000002fb8e4	add	x9, x0, x28, lsl #3
00000000002fb8e8	mov	x10, x9
00000000002fb8ec	str	x24, [x10], #0x8
00000000002fb8f0	ldp	x11, x8, [x19, #0x50]
00000000002fb8f4	cmp	x8, x11
00000000002fb8f8	b.eq	0x2fb910
00000000002fb8fc	ldr	x12, [x8, #-0x8]!
00000000002fb900	str	x12, [x9, #-0x8]!
00000000002fb904	cmp	x8, x11
00000000002fb908	b.ne	0x2fb8fc
00000000002fb90c	ldr	x8, [x21]
00000000002fb910	add	x11, x0, x1, lsl #3
00000000002fb914	stp	x9, x10, [x19, #0x50]
00000000002fb918	str	x11, [x19, #0x60]
00000000002fb91c	cbz	x8, 0x2fb928
00000000002fb920	mov	x0, x8
00000000002fb924	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fb928	add	x25, x25, #0x8
00000000002fb92c	ldr	x8, [x22, #0x58]
00000000002fb930	cmp	x25, x8
00000000002fb934	b.ne	0x2fb860
00000000002fb938	ldr	x8, [x19, #0x48]
00000000002fb93c	ldr	w9, [x8, #0x168]
00000000002fb940	add	w10, w9, #0x1
00000000002fb944	str	w10, [x8, #0x168]
00000000002fb948	str	w9, [x19, #0x40]
00000000002fb94c	mov	x0, x19
00000000002fb950	ldp	x29, x30, [sp, #0x50]
00000000002fb954	ldp	x20, x19, [sp, #0x40]
00000000002fb958	ldp	x22, x21, [sp, #0x30]
00000000002fb95c	ldp	x24, x23, [sp, #0x20]
00000000002fb960	ldp	x26, x25, [sp, #0x10]
00000000002fb964	ldp	x28, x27, [sp], #0x60
00000000002fb968	ret
00000000002fb96c	mov	x0, x21
00000000002fb970	bl	__ZNKSt3__16vectorIPNS0_IP19hierarchicalDigraphNS_9allocatorIS2_EEEENS3_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000002fb974	brk	#0x1
00000000002fb978	b	0x2fb98c
00000000002fb97c	mov	x22, x0
00000000002fb980	mov	x0, x24
00000000002fb984	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fb988	b	0x2fb990
00000000002fb98c	mov	x22, x0
00000000002fb990	ldr	x0, [x21]
00000000002fb994	cbz	x0, 0x2fb9a0
00000000002fb998	str	x0, [x19, #0x58]
00000000002fb99c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fb9a0	ldr	x0, [x20]
00000000002fb9a4	cbz	x0, 0x2fb9b0
00000000002fb9a8	str	x0, [x19, #0x30]
00000000002fb9ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fb9b0	mov	x0, x22
00000000002fb9b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `hierarchicalDigraph::HasUndeterminedChildren() const`

- **符号原名**：`__ZNK19hierarchicalDigraph23HasUndeterminedChildrenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000002fdf2c	stp	x22, x21, [sp, #-0x30]!
00000000002fdf30	stp	x20, x19, [sp, #0x10]
00000000002fdf34	stp	x29, x30, [sp, #0x20]
00000000002fdf38	add	x29, sp, #0x20
00000000002fdf3c	ldr	w8, [x0, #0x8]
00000000002fdf40	cmn	w8, #0x1
00000000002fdf44	b.eq	0x2fe054
00000000002fdf48	mov	x19, x0
00000000002fdf4c	ldp	x21, x8, [x0, #0x28]
00000000002fdf50	cmp	x21, x8
00000000002fdf54	b.eq	0x2fe030
00000000002fdf58	add	x22, x21, #0x8
00000000002fdf5c	cmp	x22, x8
00000000002fdf60	b.eq	0x2fe030
00000000002fdf64	ldp	x0, x1, [x21]
00000000002fdf68	mov	w2, #0x5
00000000002fdf6c	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fdf70	tbnz	w0, #0x1f, 0x2fe020
00000000002fdf74	ldr	x0, [x21]
00000000002fdf78	ldr	w8, [x0, #0x8]
00000000002fdf7c	cmn	w8, #0x1
00000000002fdf80	b.eq	0x2fe014
00000000002fdf84	ldr	x8, [x0]
00000000002fdf88	ldr	x8, [x8, #0x10]
00000000002fdf8c	blr	x8
00000000002fdf90	cbnz	w0, 0x2fe014
00000000002fdf94	ldr	x0, [x19, #0x20]
00000000002fdf98	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000002fdf9c	ldr	x8, [x21]
00000000002fdfa0	ldr	w1, [x8, #0x8]
00000000002fdfa4	bl	__ZNK17ccGraphicalStereo24GetAtomsStereo_HighLevelEi
00000000002fdfa8	cmp	w0, #0x0
00000000002fdfac	b.gt	0x2fe014
00000000002fdfb0	ldr	x0, [x19, #0x48]
00000000002fdfb4	ldrb	w8, [x0, #0xc]
00000000002fdfb8	cbz	w8, 0x2fdfd8
00000000002fdfbc	ldr	x8, [x21]
00000000002fdfc0	ldr	w1, [x8, #0x8]
00000000002fdfc4	mov	w20, #0x1
00000000002fdfc8	mov	w2, #0x1
00000000002fdfcc	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000002fdfd0	cbz	w0, 0x2fe058
00000000002fdfd4	ldr	x0, [x19, #0x48]
00000000002fdfd8	ldr	x8, [x21]
00000000002fdfdc	ldr	w1, [x8, #0x8]
00000000002fdfe0	mov	w20, #0x1
00000000002fdfe4	mov	w2, #0x1
00000000002fdfe8	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000002fdfec	cmp	w0, #0xa
00000000002fdff0	b.eq	0x2fe058
00000000002fdff4	ldr	x0, [x19, #0x48]
00000000002fdff8	ldr	x8, [x21]
00000000002fdffc	ldr	w1, [x8, #0x8]
00000000002fe000	mov	w20, #0x1
00000000002fe004	mov	w2, #0x1
00000000002fe008	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000002fe00c	cmp	w0, #0xb
00000000002fe010	b.eq	0x2fe058
00000000002fe014	ldr	x0, [x21]
00000000002fe018	bl	__ZNK19hierarchicalDigraph23HasUndeterminedChildrenEv
00000000002fe01c	tbnz	w0, #0x0, 0x2fe06c
00000000002fe020	ldr	x8, [x19, #0x30]
00000000002fe024	mov	x21, x22
00000000002fe028	cmp	x22, x8
00000000002fe02c	b.ne	0x2fdf58
00000000002fe030	ldr	x0, [x19, #0x48]
00000000002fe034	ldrb	w8, [x0, #0xc]
00000000002fe038	cbz	w8, 0x2fe054
00000000002fe03c	ldr	w1, [x19, #0x8]
00000000002fe040	mov	w2, #0x1
00000000002fe044	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000002fe048	cmp	w0, #0x0
00000000002fe04c	cset	w20, eq
00000000002fe050	b	0x2fe058
00000000002fe054	mov	w20, #0x0
00000000002fe058	mov	x0, x20
00000000002fe05c	ldp	x29, x30, [sp, #0x20]
00000000002fe060	ldp	x20, x19, [sp, #0x10]
00000000002fe064	ldp	x22, x21, [sp], #0x30
00000000002fe068	ret
00000000002fe06c	mov	w20, #0x1
00000000002fe070	b	0x2fe058
```

### `hierarchicalDigraph::GetOrderedChildren() const`

- **符号原名**：`__ZNK19hierarchicalDigraph18GetOrderedChildrenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000002fb194	stp	x26, x25, [sp, #-0x50]!
00000000002fb198	stp	x24, x23, [sp, #0x10]
00000000002fb19c	stp	x22, x21, [sp, #0x20]
00000000002fb1a0	stp	x20, x19, [sp, #0x30]
00000000002fb1a4	stp	x29, x30, [sp, #0x40]
00000000002fb1a8	add	x29, sp, #0x40
00000000002fb1ac	mov	x19, x8
00000000002fb1b0	stp	xzr, xzr, [x8]
00000000002fb1b4	str	xzr, [x8, #0x10]
00000000002fb1b8	ldp	x8, x22, [x0, #0x28]
00000000002fb1bc	cmp	x22, x8
00000000002fb1c0	b.eq	0x2fb280
00000000002fb1c4	mov	x20, x0
00000000002fb1c8	add	x21, x19, #0x10
00000000002fb1cc	mov	x23, #0x7ffffffffffffffc
00000000002fb1d0	mov	x24, #0x3fffffffffffffff
00000000002fb1d4	ldr	x8, [x22, #-0x8]!
00000000002fb1d8	ldr	w25, [x8, #0x8]
00000000002fb1dc	ldp	x9, x8, [x19, #0x8]
00000000002fb1e0	cmp	x9, x8
00000000002fb1e4	b.hs	0x2fb1f4
00000000002fb1e8	str	w25, [x9], #0x4
00000000002fb1ec	str	x9, [x19, #0x8]
00000000002fb1f0	b	0x2fb274
00000000002fb1f4	ldr	x0, [x19]
00000000002fb1f8	sub	x10, x9, x0
00000000002fb1fc	asr	x26, x10, #2
00000000002fb200	add	x10, x26, #0x1
00000000002fb204	lsr	x11, x10, #62
00000000002fb208	cbnz	x11, 0x2fb298
00000000002fb20c	sub	x8, x8, x0
00000000002fb210	asr	x11, x8, #1
00000000002fb214	cmp	x11, x10
00000000002fb218	csel	x10, x11, x10, hi
00000000002fb21c	cmp	x8, x23
00000000002fb220	csel	x1, x10, x24, lo
00000000002fb224	cbz	x1, 0x2fb23c
00000000002fb228	mov	x0, x21
00000000002fb22c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002fb230	mov	x8, x0
00000000002fb234	ldp	x0, x9, [x19]
00000000002fb238	b	0x2fb240
00000000002fb23c	mov	x8, #0x0
00000000002fb240	add	x10, x8, x26, lsl #2
00000000002fb244	mov	x11, x10
00000000002fb248	str	w25, [x11], #0x4
00000000002fb24c	cmp	x9, x0
00000000002fb250	b.eq	0x2fb260
00000000002fb254	ldr	w12, [x9, #-0x4]!
00000000002fb258	str	w12, [x10, #-0x4]!
00000000002fb25c	b	0x2fb24c
00000000002fb260	add	x8, x8, x1, lsl #2
00000000002fb264	stp	x10, x11, [x19]
00000000002fb268	str	x8, [x19, #0x10]
00000000002fb26c	cbz	x0, 0x2fb274
00000000002fb270	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fb274	ldr	x8, [x20, #0x28]
00000000002fb278	cmp	x22, x8
00000000002fb27c	b.ne	0x2fb1d4
00000000002fb280	ldp	x29, x30, [sp, #0x40]
00000000002fb284	ldp	x20, x19, [sp, #0x30]
00000000002fb288	ldp	x22, x21, [sp, #0x20]
00000000002fb28c	ldp	x24, x23, [sp, #0x10]
00000000002fb290	ldp	x26, x25, [sp], #0x50
00000000002fb294	ret
00000000002fb298	mov	x0, x19
00000000002fb29c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000002fb2a0	brk	#0x1
00000000002fb2a4	b	0x2fb2a8
00000000002fb2a8	mov	x20, x0
00000000002fb2ac	ldr	x0, [x19]
00000000002fb2b0	cbz	x0, 0x2fb2bc
00000000002fb2b4	str	x0, [x19, #0x8]
00000000002fb2b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fb2bc	mov	x0, x20
00000000002fb2c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `hierarchicalDigraph::DBStereoMatters(bool)`

- **符号原名**：`__ZN19hierarchicalDigraph15DBStereoMattersEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000002fe074	stp	x22, x21, [sp, #-0x30]!
00000000002fe078	stp	x20, x19, [sp, #0x10]
00000000002fe07c	stp	x29, x30, [sp, #0x20]
00000000002fe080	add	x29, sp, #0x20
00000000002fe084	mov	x19, x1
00000000002fe088	mov	x20, x0
00000000002fe08c	ldr	w8, [x0, #0x8]
00000000002fe090	cmn	w8, #0x1
00000000002fe094	b.eq	0x2fe118
00000000002fe098	ldr	x8, [x20, #0x68]
00000000002fe09c	cbz	x8, 0x2fe118
00000000002fe0a0	ldr	w8, [x8, #0x8]
00000000002fe0a4	cmn	w8, #0x1
00000000002fe0a8	b.eq	0x2fe118
00000000002fe0ac	ldr	x0, [x20, #0x20]
00000000002fe0b0	mov	w1, #0x20
00000000002fe0b4	mov	w2, #0x10
00000000002fe0b8	mov	w3, #0x0
00000000002fe0bc	mov	x4, #0x0
00000000002fe0c0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002fe0c4	ldr	w1, [x20, #0x8]
00000000002fe0c8	ldr	x8, [x20, #0x68]
00000000002fe0cc	ldr	w2, [x8, #0x8]
00000000002fe0d0	bl	__ZNK5ccAdj8FindBondEii
00000000002fe0d4	mov	x21, x0
00000000002fe0d8	cmn	w0, #0x1
00000000002fe0dc	b.eq	0x2fe184
00000000002fe0e0	ldr	x0, [x20, #0x20]
00000000002fe0e4	ldr	x8, [x0]
00000000002fe0e8	ldr	x8, [x8, #0x1a8]
00000000002fe0ec	mov	x1, x21
00000000002fe0f0	blr	x8
00000000002fe0f4	ldr	w8, [x0, #0x1c]
00000000002fe0f8	cmp	w8, #0x2
00000000002fe0fc	b.ne	0x2fe118
00000000002fe100	ldr	x0, [x20, #0x48]
00000000002fe104	mov	x1, x21
00000000002fe108	mov	w2, #0x1
00000000002fe10c	bl	__ZNK11ccStereoCIP13GetBondStereoEib
00000000002fe110	cmp	w0, #0x1
00000000002fe114	b.ne	0x2fe184
00000000002fe118	ldr	x22, [x20, #0x28]
00000000002fe11c	ldr	x8, [x20, #0x30]
00000000002fe120	cmp	x22, x8
00000000002fe124	b.eq	0x2fe16c
00000000002fe128	cbnz	w19, 0x2fe148
00000000002fe12c	add	x9, x22, #0x8
00000000002fe130	cmp	x9, x8
00000000002fe134	b.eq	0x2fe164
00000000002fe138	ldp	x0, x1, [x22]
00000000002fe13c	mov	w2, #0x5
00000000002fe140	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fe144	tbnz	w0, #0x1f, 0x2fe164
00000000002fe148	ldr	x0, [x22]
00000000002fe14c	ldr	x8, [x0]
00000000002fe150	ldr	x8, [x8, #0x20]
00000000002fe154	mov	w21, #0x1
00000000002fe158	mov	w1, #0x1
00000000002fe15c	blr	x8
00000000002fe160	tbnz	w0, #0x0, 0x2fe170
00000000002fe164	add	x22, x22, #0x8
00000000002fe168	b	0x2fe11c
00000000002fe16c	mov	w21, #0x0
00000000002fe170	mov	x0, x21
00000000002fe174	ldp	x29, x30, [sp, #0x20]
00000000002fe178	ldp	x20, x19, [sp, #0x10]
00000000002fe17c	ldp	x22, x21, [sp], #0x30
00000000002fe180	ret
00000000002fe184	cmn	w21, #0x1
00000000002fe188	cset	w21, ne
00000000002fe18c	b	0x2fe170
```

### `hierarchicalDigraph::TetStereoMatters()`

- **符号原名**：`__ZN19hierarchicalDigraph16TetStereoMattersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000002fdde4	stp	x22, x21, [sp, #-0x30]!
00000000002fdde8	stp	x20, x19, [sp, #0x10]
00000000002fddec	stp	x29, x30, [sp, #0x20]
00000000002fddf0	add	x29, sp, #0x20
00000000002fddf4	mov	x19, x0
00000000002fddf8	ldr	x8, [x0, #0x28]
00000000002fddfc	add	x21, x8, #0x18
00000000002fde00	add	x20, x8, #0x8
00000000002fde04	sub	x9, x20, #0x8
00000000002fde08	ldr	x8, [x19, #0x30]
00000000002fde0c	cmp	x9, x8
00000000002fde10	b.eq	0x2fde78
00000000002fde14	cmp	x20, x8
00000000002fde18	b.eq	0x2fde78
00000000002fde1c	ldp	x0, x1, [x20, #-0x8]
00000000002fde20	mov	w2, #0x5
00000000002fde24	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fde28	add	x21, x21, #0x8
00000000002fde2c	add	x20, x20, #0x8
00000000002fde30	tbnz	w0, #0x1f, 0x2fde04
00000000002fde34	mov	x22, x20
00000000002fde38	ldr	x0, [x22, #-0x10]!
00000000002fde3c	bl	__ZNK19hierarchicalDigraph21HasPotentialTetStereoEv
00000000002fde40	cbz	w0, 0x2fde8c
00000000002fde44	ldr	x8, [x19, #0x28]
00000000002fde48	cmp	x22, x8
00000000002fde4c	b.ne	0x2fdea4
00000000002fde50	ldr	x8, [x19, #0x30]
00000000002fde54	cmp	x8, x21
00000000002fde58	b.ne	0x2fdea4
00000000002fde5c	ldp	x0, x1, [x20]
00000000002fde60	mov	w2, #0x5
00000000002fde64	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fde68	tbnz	w0, #0x1f, 0x2fdea4
00000000002fde6c	ldr	x8, [x19, #0x28]
00000000002fde70	add	x8, x8, #0x18
00000000002fde74	b	0x2fde90
00000000002fde78	mov	w0, #0x0
00000000002fde7c	ldp	x29, x30, [sp, #0x20]
00000000002fde80	ldp	x20, x19, [sp, #0x10]
00000000002fde84	ldp	x22, x21, [sp], #0x30
00000000002fde88	ret
00000000002fde8c	add	x8, x22, #0x8
00000000002fde90	ldr	x0, [x8]
00000000002fde94	ldp	x29, x30, [sp, #0x20]
00000000002fde98	ldp	x20, x19, [sp, #0x10]
00000000002fde9c	ldp	x22, x21, [sp], #0x30
00000000002fdea0	b	__ZNK19hierarchicalDigraph21HasPotentialTetStereoEv
00000000002fdea4	mov	w0, #0x1
00000000002fdea8	b	0x2fde7c
```

### `hierarchicalDigraph::~hierarchicalDigraph()`

- **符号原名**：`__ZN19hierarchicalDigraphD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000002fd5d0	stp	x22, x21, [sp, #-0x30]!
00000000002fd5d4	stp	x20, x19, [sp, #0x10]
00000000002fd5d8	stp	x29, x30, [sp, #0x20]
00000000002fd5dc	add	x29, sp, #0x20
00000000002fd5e0	mov	x19, x0
00000000002fd5e4	adrp	x8, 1736 ; 0x9c5000
00000000002fd5e8	add	x8, x8, #0xa30
00000000002fd5ec	str	x8, [x0]
00000000002fd5f0	ldp	x21, x8, [x0, #0x50]
00000000002fd5f4	cmp	x21, x8
00000000002fd5f8	b.eq	0x2fd62c
00000000002fd5fc	ldr	x20, [x21]
00000000002fd600	cbz	x20, 0x2fd624
00000000002fd604	ldr	x0, [x20]
00000000002fd608	cbz	x0, 0x2fd614
00000000002fd60c	str	x0, [x20, #0x8]
00000000002fd610	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd614	mov	x0, x20
00000000002fd618	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd61c	str	xzr, [x21]
00000000002fd620	ldr	x8, [x19, #0x58]
00000000002fd624	add	x21, x21, #0x8
00000000002fd628	b	0x2fd5f4
00000000002fd62c	ldp	x20, x8, [x19, #0x28]
00000000002fd630	cmp	x20, x8
00000000002fd634	b.eq	0x2fd65c
00000000002fd638	ldr	x0, [x20]
00000000002fd63c	cbz	x0, 0x2fd654
00000000002fd640	ldr	x8, [x0]
00000000002fd644	ldr	x8, [x8, #0x8]
00000000002fd648	blr	x8
00000000002fd64c	str	xzr, [x20]
00000000002fd650	ldr	x8, [x19, #0x30]
00000000002fd654	add	x20, x20, #0x8
00000000002fd658	b	0x2fd630
00000000002fd65c	ldr	x0, [x19, #0x50]
00000000002fd660	cbz	x0, 0x2fd66c
00000000002fd664	str	x0, [x19, #0x58]
00000000002fd668	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd66c	ldr	x0, [x19, #0x28]
00000000002fd670	cbz	x0, 0x2fd67c
00000000002fd674	str	x0, [x19, #0x30]
00000000002fd678	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002fd67c	mov	x0, x19
00000000002fd680	ldp	x29, x30, [sp, #0x20]
00000000002fd684	ldp	x20, x19, [sp, #0x10]
00000000002fd688	ldp	x22, x21, [sp], #0x30
00000000002fd68c	ret
```

### `hierarchicalDigraph::SetRule(ccCIPRuleLevel)`

- **符号原名**：`__ZN19hierarchicalDigraph7SetRuleE14ccCIPRuleLevel`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000002fdb0c	stp	x22, x21, [sp, #-0x30]!
00000000002fdb10	stp	x20, x19, [sp, #0x10]
00000000002fdb14	stp	x29, x30, [sp, #0x20]
00000000002fdb18	add	x29, sp, #0x20
00000000002fdb1c	cbz	x0, 0x2fdb90
00000000002fdb20	mov	x20, x1
00000000002fdb24	mov	x19, x0
00000000002fdb28	ldr	w8, [x0, #0x18]
00000000002fdb2c	cmp	w8, w1
00000000002fdb30	b.eq	0x2fdb90
00000000002fdb34	str	w20, [x19, #0x18]
00000000002fdb38	ldr	w1, [x19, #0x8]
00000000002fdb3c	cmn	w1, #0x1
00000000002fdb40	b.eq	0x2fdb50
00000000002fdb44	mov	x0, x19
00000000002fdb48	bl	__ZNK19hierarchicalDigraph7ValueOfEi
00000000002fdb4c	str	d0, [x19, #0x10]
00000000002fdb50	ldp	x21, x8, [x19, #0x28]
00000000002fdb54	cmp	x21, x8
00000000002fdb58	b.eq	0x2fdb90
00000000002fdb5c	ldr	x0, [x21], #0x8
00000000002fdb60	mov	x1, x20
00000000002fdb64	bl	__ZN19hierarchicalDigraph7SetRuleE14ccCIPRuleLevel
00000000002fdb68	ldr	x8, [x19, #0x30]
00000000002fdb6c	cmp	x21, x8
00000000002fdb70	b.ne	0x2fdb5c
00000000002fdb74	ldr	w1, [x19, #0x8]
00000000002fdb78	cmn	w1, #0x1
00000000002fdb7c	b.eq	0x2fdb90
00000000002fdb80	ldr	x0, [x19, #0x48]
00000000002fdb84	mov	w2, #0x1
00000000002fdb88	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000002fdb8c	cbz	w0, 0x2fdba0
00000000002fdb90	ldp	x29, x30, [sp, #0x20]
00000000002fdb94	ldp	x20, x19, [sp, #0x10]
00000000002fdb98	ldp	x22, x21, [sp], #0x30
00000000002fdb9c	ret
00000000002fdba0	mov	x0, x19
00000000002fdba4	ldp	x29, x30, [sp, #0x20]
00000000002fdba8	ldp	x20, x19, [sp, #0x10]
00000000002fdbac	ldp	x22, x21, [sp], #0x30
00000000002fdbb0	b	__ZN19hierarchicalDigraph22UpdateChildrenOrderingEv
```

### `hierarchicalDigraph::NeedsMoreDepth() const`

- **符号原名**：`__ZNK19hierarchicalDigraph14NeedsMoreDepthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000002fb56c	stp	x20, x19, [sp, #-0x20]!
00000000002fb570	stp	x29, x30, [sp, #0x10]
00000000002fb574	add	x29, sp, #0x10
00000000002fb578	ldp	x9, x8, [x0, #0x28]
00000000002fb57c	sub	x8, x8, x9
00000000002fb580	cmp	x8, #0x20
00000000002fb584	b.ne	0x2fb5e4
00000000002fb588	mov	x19, x0
00000000002fb58c	bl	__ZNK19hierarchicalDigraph9IsOrderedEv
00000000002fb590	tbnz	w0, #0x0, 0x2fb5e4
00000000002fb594	ldp	x8, x9, [x19, #0x28]
00000000002fb598	add	x20, x8, #0x8
00000000002fb59c	cmp	x8, x9
00000000002fb5a0	ccmp	x20, x9, #0x4, ne
00000000002fb5a4	b.eq	0x2fb5e4
00000000002fb5a8	ldp	x0, x1, [x20, #-0x8]
00000000002fb5ac	mov	w2, #0x5
00000000002fb5b0	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
00000000002fb5b4	tbnz	w0, #0x1f, 0x2fb5d0
00000000002fb5b8	ldur	x8, [x20, #-0x8]
00000000002fb5bc	ldrb	w8, [x8, #0x71]
00000000002fb5c0	cbnz	w8, 0x2fb5f4
00000000002fb5c4	ldr	x8, [x20]
00000000002fb5c8	ldrb	w8, [x8, #0x71]
00000000002fb5cc	cbnz	w8, 0x2fb5f4
00000000002fb5d0	ldr	x8, [x19, #0x30]
00000000002fb5d4	cmp	x20, x8
00000000002fb5d8	add	x20, x20, #0x8
00000000002fb5dc	ccmp	x20, x8, #0x4, ne
00000000002fb5e0	b.ne	0x2fb5a8
00000000002fb5e4	mov	w0, #0x0
00000000002fb5e8	ldp	x29, x30, [sp, #0x10]
00000000002fb5ec	ldp	x20, x19, [sp], #0x20
00000000002fb5f0	ret
00000000002fb5f4	mov	w0, #0x1
00000000002fb5f8	b	0x2fb5e8
```

### `hierarchicalDigraph::DigraphOf(int) const`

- **符号原名**：`__ZNK19hierarchicalDigraph9DigraphOfEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000002fb5fc	stp	x24, x23, [sp, #-0x40]!
00000000002fb600	stp	x22, x21, [sp, #0x10]
00000000002fb604	stp	x20, x19, [sp, #0x20]
00000000002fb608	stp	x29, x30, [sp, #0x30]
00000000002fb60c	add	x29, sp, #0x30
00000000002fb610	ldp	x23, x24, [x0, #0x28]
00000000002fb614	cmp	x23, x24
00000000002fb618	b.eq	0x2fb674
00000000002fb61c	mov	x19, x1
00000000002fb620	mov	x0, #0x0
00000000002fb624	adrp	x20, 1738 ; 0x9c5000
00000000002fb628	add	x20, x20, #0xa58
00000000002fb62c	adrp	x21, 1738 ; 0x9c5000
00000000002fb630	add	x21, x21, #0xaa8
00000000002fb634	ldr	x22, [x23]
00000000002fb638	ldr	w8, [x22, #0x8]
00000000002fb63c	cmp	w8, w19
00000000002fb640	b.ne	0x2fb664
00000000002fb644	mov	x0, x22
00000000002fb648	mov	x1, x20
00000000002fb64c	mov	x2, x21
00000000002fb650	mov	x3, #0x0
00000000002fb654	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002fb658	mov	x8, x0
00000000002fb65c	mov	x0, x22
00000000002fb660	cbz	x8, 0x2fb678
00000000002fb664	add	x23, x23, #0x8
00000000002fb668	cmp	x23, x24
00000000002fb66c	b.ne	0x2fb634
00000000002fb670	b	0x2fb678
00000000002fb674	mov	x0, #0x0
00000000002fb678	ldp	x29, x30, [sp, #0x30]
00000000002fb67c	ldp	x20, x19, [sp, #0x20]
00000000002fb680	ldp	x22, x21, [sp, #0x10]
00000000002fb684	ldp	x24, x23, [sp], #0x40
00000000002fb688	ret
```

### `hierarchicalDigraph::ValueOf(int) const`

- **符号原名**：`__ZNK19hierarchicalDigraph7ValueOfEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000002fb68c	stp	d9, d8, [sp, #-0x30]!
00000000002fb690	stp	x20, x19, [sp, #0x10]
00000000002fb694	stp	x29, x30, [sp, #0x20]
00000000002fb698	add	x29, sp, #0x20
00000000002fb69c	mov	x20, x0
00000000002fb6a0	ldr	x0, [x0, #0x20]
00000000002fb6a4	ldr	x8, [x0]
00000000002fb6a8	ldr	x8, [x8, #0x198]
00000000002fb6ac	blr	x8
00000000002fb6b0	mov	x19, x0
00000000002fb6b4	ldr	w8, [x20, #0x18]
00000000002fb6b8	cmp	w8, #0x2
00000000002fb6bc	b.ne	0x2fb6f8
00000000002fb6c0	ldrh	w8, [x19, #0x38]
00000000002fb6c4	ldr	w9, [x19, #0x14]
00000000002fb6c8	scvtf	d8, w9
00000000002fb6cc	cbz	w8, 0x2fb700
00000000002fb6d0	scvtf	d9, w8
00000000002fb6d4	bl	__Z11csGetPTablev
00000000002fb6d8	ldr	w1, [x19, #0x14]
00000000002fb6dc	bl	__ZNK2cs15csPeriodicTable7GetMassEi
00000000002fb6e0	fsub	d0, d9, d0
00000000002fb6e4	mov	x8, #0x4059000000000000
00000000002fb6e8	fmov	d1, x8
00000000002fb6ec	fdiv	d0, d0, d1
00000000002fb6f0	fadd	d8, d0, d8
00000000002fb6f4	b	0x2fb700
00000000002fb6f8	ldr	w8, [x19, #0x14]
00000000002fb6fc	scvtf	d8, w8
00000000002fb700	fmov	d0, d8
00000000002fb704	ldp	x29, x30, [sp, #0x20]
00000000002fb708	ldp	x20, x19, [sp, #0x10]
00000000002fb70c	ldp	d9, d8, [sp], #0x30
00000000002fb710	ret
```

### `hierarchicalDigraph::operator=(hierarchicalDigraph const&)`

- **符号原名**：`__ZN19hierarchicalDigraphaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000002f9320	stp	x20, x19, [sp, #-0x20]!
00000000002f9324	stp	x29, x30, [sp, #0x10]
00000000002f9328	add	x29, sp, #0x10
00000000002f932c	mov	x20, x1
00000000002f9330	mov	x19, x0
00000000002f9334	ldr	w8, [x1, #0x8]
00000000002f9338	str	w8, [x0, #0x8]
00000000002f933c	ldr	d0, [x1, #0x10]
00000000002f9340	str	d0, [x0, #0x10]
00000000002f9344	ldr	d0, [x1, #0x18]
00000000002f9348	str	d0, [x0, #0x18]
00000000002f934c	ldr	x8, [x1, #0x20]
00000000002f9350	str	x8, [x0, #0x20]
00000000002f9354	cmp	x0, x1
00000000002f9358	b.eq	0x2f9370
00000000002f935c	add	x0, x19, #0x28
00000000002f9360	ldp	x1, x2, [x20, #0x28]
00000000002f9364	sub	x8, x2, x1
00000000002f9368	asr	x3, x8, #3
00000000002f936c	bl	__ZNSt3__16vectorIP19hierarchicalDigraphNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000002f9370	ldr	x8, [x20, #0x48]
00000000002f9374	str	x8, [x19, #0x48]
00000000002f9378	ldr	x8, [x20, #0x68]
00000000002f937c	str	x8, [x19, #0x68]
00000000002f9380	ldrb	w8, [x20, #0x70]
00000000002f9384	strb	w8, [x19, #0x70]
00000000002f9388	strb	wzr, [x19, #0x71]
00000000002f938c	ldr	w8, [x20, #0x74]
00000000002f9390	str	w8, [x19, #0x74]
00000000002f9394	mov	x0, x19
00000000002f9398	ldp	x29, x30, [sp, #0x10]
00000000002f939c	ldp	x20, x19, [sp], #0x20
00000000002f93a0	ret
```

### `hierarchicalDigraph::HasPotentialTetStereo() const`

- **符号原名**：`__ZNK19hierarchicalDigraph21HasPotentialTetStereoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000002fdeac	stp	x22, x21, [sp, #-0x30]!
00000000002fdeb0	stp	x20, x19, [sp, #0x10]
00000000002fdeb4	stp	x29, x30, [sp, #0x20]
00000000002fdeb8	add	x29, sp, #0x20
00000000002fdebc	ldr	w1, [x0, #0x8]
00000000002fdec0	cmn	w1, #0x1
00000000002fdec4	b.eq	0x2fdf14
00000000002fdec8	mov	x19, x0
00000000002fdecc	ldr	x0, [x0, #0x48]
00000000002fded0	mov	w20, #0x1
00000000002fded4	mov	w2, #0x1
00000000002fded8	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000002fdedc	cmp	w0, #0x1
00000000002fdee0	b.ne	0x2fdf18
00000000002fdee4	ldr	x22, [x19, #0x30]
00000000002fdee8	mov	x20, x22
00000000002fdeec	ldr	x21, [x19, #0x28]
00000000002fdef0	cmp	x22, x21
00000000002fdef4	b.eq	0x2fdf08
00000000002fdef8	mov	x22, x20
00000000002fdefc	ldr	x0, [x22, #-0x8]!
00000000002fdf00	bl	__ZNK19hierarchicalDigraph21HasPotentialTetStereoEv
00000000002fdf04	cbz	w0, 0x2fdee8
00000000002fdf08	cmp	x20, x21
00000000002fdf0c	cset	w20, ne
00000000002fdf10	b	0x2fdf18
00000000002fdf14	mov	w20, #0x0
00000000002fdf18	mov	x0, x20
00000000002fdf1c	ldp	x29, x30, [sp, #0x20]
00000000002fdf20	ldp	x20, x19, [sp, #0x10]
00000000002fdf24	ldp	x22, x21, [sp], #0x30
00000000002fdf28	ret
```

### `hierarchicalDigraph::MaxDescriptorDepth(int) const`

- **符号原名**：`__ZNK19hierarchicalDigraph18MaxDescriptorDepthEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000002faeb8	stp	x24, x23, [sp, #-0x40]!
00000000002faebc	stp	x22, x21, [sp, #0x10]
00000000002faec0	stp	x20, x19, [sp, #0x20]
00000000002faec4	stp	x29, x30, [sp, #0x30]
00000000002faec8	add	x29, sp, #0x30
00000000002faecc	mov	x19, x1
00000000002faed0	mov	x20, x0
00000000002faed4	ldp	x24, x23, [x0, #0x28]
00000000002faed8	cmp	x23, x24
00000000002faedc	b.eq	0x2faf08
00000000002faee0	mov	w22, #0x0
00000000002faee4	add	w21, w19, #0x1
00000000002faee8	ldr	x0, [x23, #-0x8]!
00000000002faeec	mov	x1, x21
00000000002faef0	bl	__ZNK19hierarchicalDigraph18MaxDescriptorDepthEi
00000000002faef4	cmp	w22, w0
00000000002faef8	csel	w22, w22, w0, gt
00000000002faefc	cmp	x23, x24
00000000002faf00	b.ne	0x2faee8
00000000002faf04	cbnz	w22, 0x2faf18
00000000002faf08	ldr	w8, [x20, #0x74]
00000000002faf0c	cmp	w8, #0x1
00000000002faf10	b.ne	0x2faf1c
00000000002faf14	mov	w22, #0x0
00000000002faf18	mov	x19, x22
00000000002faf1c	mov	x0, x19
00000000002faf20	ldp	x29, x30, [sp, #0x30]
00000000002faf24	ldp	x20, x19, [sp, #0x20]
00000000002faf28	ldp	x22, x21, [sp, #0x10]
00000000002faf2c	ldp	x24, x23, [sp], #0x40
00000000002faf30	ret
```

### `hierarchicalDigraph::IsProchiral() const`

- **符号原名**：`__ZNK19hierarchicalDigraph11IsProchiralEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000301c48	stp	x29, x30, [sp, #-0x10]!
0000000000301c4c	mov	x29, sp
0000000000301c50	ldp	x8, x9, [x0, #0x28]
0000000000301c54	sub	x9, x9, x8
0000000000301c58	cmp	x9, #0x20
0000000000301c5c	b.ne	0x301c98
0000000000301c60	ldr	x9, [x8, #0x8]
0000000000301c64	ldr	d1, [x9, #0x10]
0000000000301c68	fmov	d0, #1.00000000
0000000000301c6c	fcmp	d1, d0
0000000000301c70	b.ne	0x301c98
0000000000301c74	ldr	x9, [x8]
0000000000301c78	ldr	d1, [x9, #0x10]
0000000000301c7c	fcmp	d1, d0
0000000000301c80	b.ne	0x301c98
0000000000301c84	ldr	x0, [x8, #0x10]
0000000000301c88	ldr	d0, [x0, #0x10]
0000000000301c8c	fmov	d1, #1.00000000
0000000000301c90	fcmp	d0, d1
0000000000301c94	b.ne	0x301ca4
0000000000301c98	mov	w0, #0x0
0000000000301c9c	ldp	x29, x30, [sp], #0x10
0000000000301ca0	ret
0000000000301ca4	ldr	x1, [x8, #0x18]
0000000000301ca8	mov	w2, #0x5
0000000000301cac	bl	__ZNK19hierarchicalDigraph7CompareERKS_14ccCIPRuleLevel
0000000000301cb0	lsr	w0, w0, #31
0000000000301cb4	b	0x301c9c
```

### `hierarchicalDigraph::~hierarchicalDigraph()`

- **符号原名**：`__ZN19hierarchicalDigraphD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002fd694	stp	x29, x30, [sp, #-0x10]!
00000000002fd698	mov	x29, sp
00000000002fd69c	bl	__ZN19hierarchicalDigraphD2Ev
00000000002fd6a0	ldp	x29, x30, [sp], #0x10
00000000002fd6a4	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`SNFGAmineOrAmmonium`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGAmineOrAmmonium::UsesBaseChains(SNNamedObject const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const` | 46 | Complex |
| `SNFGAmineOrAmmonium::GetSymmetryName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 705 | Complex |
| `SNFGAmineOrAmmonium::PrioritizeBaseChains() const` | 2 | Trivial/Inline |
| `SNFGAmineOrAmmonium::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const` | 4 | Trivial/Inline |
| `SNFGAmineOrAmmonium::~SNFGAmineOrAmmonium()` | 1 | Trivial/Inline |
| `SNFGAmineOrAmmonium::~SNFGAmineOrAmmonium()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGAmineOrAmmonium::GetSymmetryName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK19SNFGAmineOrAmmonium15GetSymmetryNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：705 行

```asm
000000000064ae54	stp	x28, x27, [sp, #-0x60]!
000000000064ae58	stp	x26, x25, [sp, #0x10]
000000000064ae5c	stp	x24, x23, [sp, #0x20]
000000000064ae60	stp	x22, x21, [sp, #0x30]
000000000064ae64	stp	x20, x19, [sp, #0x40]
000000000064ae68	stp	x29, x30, [sp, #0x50]
000000000064ae6c	add	x29, sp, #0x50
000000000064ae70	sub	sp, sp, #0x250
000000000064ae74	mov	x22, x2
000000000064ae78	mov	x20, x1
000000000064ae7c	mov	x23, x0
000000000064ae80	mov	x19, x8
000000000064ae84	adrp	x8, 858 ; 0x9a4000
000000000064ae88	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000064ae8c	ldr	x8, [x8]
000000000064ae90	stur	x8, [x29, #-0x68]
000000000064ae94	adrp	x1, 715 ; 0x915000
000000000064ae98	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000064ae9c	mov	x0, x19
000000000064aea0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064aea4	ldr	x8, [x20]
000000000064aea8	ldr	x8, [x8, #0x20]
000000000064aeac	mov	x0, x20
000000000064aeb0	blr	x8
000000000064aeb4	mov	x21, x0
000000000064aeb8	ldr	x8, [x20]
000000000064aebc	ldr	x8, [x8, #0x10]
000000000064aec0	mov	x0, x20
000000000064aec4	blr	x8
000000000064aec8	tbnz	w0, #0x0, 0x64b6f8
000000000064aecc	ldr	x8, [x20]
000000000064aed0	ldr	x8, [x8, #0x30]
000000000064aed4	mov	x0, x20
000000000064aed8	blr	x8
000000000064aedc	ldr	w8, [x23, #0x8]
000000000064aee0	cmp	w0, w8
000000000064aee4	b.ne	0x64b6f8
000000000064aee8	ldp	x8, x9, [x22]
000000000064aeec	sub	x9, x9, x8
000000000064aef0	asr	x9, x9, #3
000000000064aef4	mov	x10, #0x4ec5
000000000064aef8	movk	x10, #0xc4ec, lsl #16
000000000064aefc	movk	x10, #0xec4e, lsl #32
000000000064af00	movk	x10, #0x4ec4, lsl #48
000000000064af04	mul	x9, x9, x10
000000000064af08	cmp	x9, #0x1
000000000064af0c	b.hi	0x64b6f8
000000000064af10	add	x1, x8, #0x10
000000000064af14	add	x0, sp, #0x178
000000000064af18	bl	__ZN5ccSetC1ERKS_
000000000064af1c	add	x8, sp, #0x120
000000000064af20	add	x1, sp, #0x178
000000000064af24	mov	x0, x21
000000000064af28	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
000000000064af2c	add	x8, sp, #0xc8
000000000064af30	add	x1, sp, #0x178
000000000064af34	mov	x0, x21
000000000064af38	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
000000000064af3c	add	x0, sp, #0x120
000000000064af40	add	x1, sp, #0xc8
000000000064af44	bl	__ZN5ccSetmIERKS_
000000000064af48	add	x0, sp, #0xc8
000000000064af4c	bl	__ZN5ccSetD1Ev
000000000064af50	sub	x8, x29, #0xc0
000000000064af54	mov	x0, x21
000000000064af58	mov	w1, #0x1
000000000064af5c	mov	w2, #0x0
000000000064af60	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000064af64	add	x8, sp, #0xc8
000000000064af68	sub	x1, x29, #0xc0
000000000064af6c	mov	x0, x21
000000000064af70	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
000000000064af74	add	x0, sp, #0x120
000000000064af78	add	x1, sp, #0xc8
000000000064af7c	bl	__ZN5ccSetmIERKS_
000000000064af80	add	x0, sp, #0xc8
000000000064af84	bl	__ZN5ccSetD1Ev
000000000064af88	sub	x0, x29, #0xc0
000000000064af8c	bl	__ZN5ccSetD1Ev
000000000064af90	ldr	w0, [sp, #0x174]
000000000064af94	tbz	w0, #0x1f, 0x64afa4
000000000064af98	add	x0, sp, #0x120
000000000064af9c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064afa0	str	w0, [sp, #0x174]
000000000064afa4	cmp	w0, #0x2
000000000064afa8	b.lt	0x64b6e8
000000000064afac	stp	xzr, xzr, [sp, #0xb0]
000000000064afb0	str	xzr, [sp, #0xc0]
000000000064afb4	add	x0, sp, #0x120
000000000064afb8	mov	w1, #-0x1
000000000064afbc	bl	__ZNK5ccSet7NextMemEi
000000000064afc0	add	x8, sp, #0xb0
000000000064afc4	add	x24, x8, #0x10
000000000064afc8	mov	x27, #0x7ffffffffffffff8
000000000064afcc	mov	x28, #0x1fffffffffffffff
000000000064afd0	str	w0, [sp, #0xac]
000000000064afd4	cmn	w0, #0x1
000000000064afd8	b.eq	0x64b198
000000000064afdc	add	x8, sp, #0xc8
000000000064afe0	add	x1, sp, #0xac
000000000064afe4	mov	x0, x21
000000000064afe8	bl	__Z10ccAlpha_BARK10ccMoleculeRKi
000000000064afec	sub	x8, x29, #0xc0
000000000064aff0	add	x0, sp, #0xc8
000000000064aff4	add	x1, sp, #0x178
000000000064aff8	bl	__ZNK5ccSetanERKS_
000000000064affc	add	x0, sp, #0xc8
000000000064b000	add	x1, sp, #0x178
000000000064b004	bl	__ZN5ccSetmIERKS_
000000000064b008	add	x0, sp, #0xc8
000000000064b00c	mov	w1, #-0x1
000000000064b010	bl	__ZNK5ccSet7NextMemEi
000000000064b014	mov	x1, x0
000000000064b018	ldr	x8, [x21]
000000000064b01c	ldr	x8, [x8, #0x198]
000000000064b020	mov	x0, x21
000000000064b024	blr	x8
000000000064b028	ldr	w8, [x0, #0x14]
000000000064b02c	cmp	w8, #0x1
000000000064b030	b.ne	0x64b05c
000000000064b034	add	x0, sp, #0xc8
000000000064b038	mov	w1, #-0x1
000000000064b03c	bl	__ZNK5ccSet7NextMemEi
000000000064b040	mov	x1, x0
000000000064b044	ldr	x8, [x21]
000000000064b048	ldr	x8, [x8, #0x198]
000000000064b04c	mov	x0, x21
000000000064b050	blr	x8
000000000064b054	ldrh	w8, [x0, #0x38]
000000000064b058	cbnz	w8, 0x64b178
000000000064b05c	add	x0, sp, #0xc8
000000000064b060	mov	w1, #-0x1
000000000064b064	bl	__ZNK5ccSet7NextMemEi
000000000064b068	str	w0, [sp]
000000000064b06c	mov	x1, sp
000000000064b070	add	x2, sp, #0x178
000000000064b074	add	x3, sp, #0xac
000000000064b078	mov	x0, x20
000000000064b07c	bl	__ZN15SNParentHydride24BuildSubstituentFromAtomEPK13SNNamedObjectRKiRK5ccSetS4_
000000000064b080	mov	x25, x0
000000000064b084	ldp	x8, x9, [sp, #0xb0]
000000000064b088	cmp	x8, x9
000000000064b08c	b.eq	0x64b0d8
000000000064b090	ldr	x0, [x8]
000000000064b094	ldr	x8, [x0]
000000000064b098	ldr	x8, [x8, #0x20]
000000000064b09c	blr	x8
000000000064b0a0	ldr	x8, [x0]
000000000064b0a4	ldr	x8, [x8, #0x130]
000000000064b0a8	blr	x8
000000000064b0ac	mov	x26, x0
000000000064b0b0	ldr	x8, [x25]
000000000064b0b4	ldr	x8, [x8, #0x20]
000000000064b0b8	mov	x0, x25
000000000064b0bc	blr	x8
000000000064b0c0	ldr	x8, [x0]
000000000064b0c4	ldr	x8, [x8, #0x130]
000000000064b0c8	blr	x8
000000000064b0cc	cmp	w26, w0
000000000064b0d0	b.ne	0x64b4b8
000000000064b0d4	ldr	x8, [sp, #0xb8]
000000000064b0d8	ldr	x9, [sp, #0xc0]
000000000064b0dc	cmp	x8, x9
000000000064b0e0	b.hs	0x64b0f0
000000000064b0e4	str	x25, [x8], #0x8
000000000064b0e8	str	x8, [sp, #0xb8]
000000000064b0ec	b	0x64b178
000000000064b0f0	ldr	x10, [sp, #0xb0]
000000000064b0f4	sub	x8, x8, x10
000000000064b0f8	asr	x26, x8, #3
000000000064b0fc	add	x8, x26, #0x1
000000000064b100	lsr	x11, x8, #61
000000000064b104	cbnz	x11, 0x64b734
000000000064b108	sub	x9, x9, x10
000000000064b10c	asr	x10, x9, #2
000000000064b110	cmp	x10, x8
000000000064b114	csel	x8, x10, x8, hi
000000000064b118	cmp	x9, x27
000000000064b11c	csel	x1, x8, x28, lo
000000000064b120	cbz	x1, 0x64b130
000000000064b124	mov	x0, x24
000000000064b128	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP24SNNamedObjectSubstituentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000064b12c	b	0x64b134
000000000064b130	mov	x0, #0x0
000000000064b134	add	x9, x0, x26, lsl #3
000000000064b138	mov	x10, x9
000000000064b13c	str	x25, [x10], #0x8
000000000064b140	ldp	x11, x8, [sp, #0xb0]
000000000064b144	cmp	x8, x11
000000000064b148	b.eq	0x64b160
000000000064b14c	ldr	x12, [x8, #-0x8]!
000000000064b150	str	x12, [x9, #-0x8]!
000000000064b154	cmp	x8, x11
000000000064b158	b.ne	0x64b14c
000000000064b15c	ldr	x8, [sp, #0xb0]
000000000064b160	add	x11, x0, x1, lsl #3
000000000064b164	stp	x9, x10, [sp, #0xb0]
000000000064b168	str	x11, [sp, #0xc0]
000000000064b16c	cbz	x8, 0x64b178
000000000064b170	mov	x0, x8
000000000064b174	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064b178	sub	x0, x29, #0xc0
000000000064b17c	bl	__ZN5ccSetD1Ev
000000000064b180	add	x0, sp, #0xc8
000000000064b184	bl	__ZN5ccSetD1Ev
000000000064b188	ldr	w1, [sp, #0xac]
000000000064b18c	add	x0, sp, #0x120
000000000064b190	bl	__ZNK5ccSet7NextMemEi
000000000064b194	b	0x64afd0
000000000064b198	stp	xzr, xzr, [sp, #0x90]
000000000064b19c	str	xzr, [sp, #0xa0]
000000000064b1a0	ldp	x25, x8, [sp, #0xb0]
000000000064b1a4	cmp	x25, x8
000000000064b1a8	b.eq	0x64b2ec
000000000064b1ac	add	x24, sp, #0xc8
000000000064b1b0	ldr	x8, [sp, #0xb0]
000000000064b1b4	cmp	x25, x8
000000000064b1b8	b.eq	0x64b254
000000000064b1bc	ldr	x0, [x25]
000000000064b1c0	ldr	x8, [x0]
000000000064b1c4	ldr	x9, [x8, #0x28]
000000000064b1c8	add	x8, sp, #0xc8
000000000064b1cc	mov	w1, #0x0
000000000064b1d0	mov	x2, #0x0
000000000064b1d4	mov	x3, #0x0
000000000064b1d8	mov	x4, #0x0
000000000064b1dc	blr	x9
000000000064b1e0	ldrb	w8, [sp, #0xa7]
000000000064b1e4	sxtb	w9, w8
000000000064b1e8	ldr	x10, [sp, #0x98]
000000000064b1ec	cmp	w9, #0x0
000000000064b1f0	csel	x2, x10, x8, lt
000000000064b1f4	ldrb	w9, [sp, #0xdf]
000000000064b1f8	sxtb	w26, w9
000000000064b1fc	ldr	x10, [sp, #0xd0]
000000000064b200	cmp	w26, #0x0
000000000064b204	csel	x9, x10, x9, lt
000000000064b208	cmp	x2, x9
000000000064b20c	b.ne	0x64b2a0
000000000064b210	ldr	x9, [sp, #0xc8]
000000000064b214	cmp	w26, #0x0
000000000064b218	csel	x1, x9, x24, lt
000000000064b21c	tbnz	w8, #0x7, 0x64b2c8
000000000064b220	cbz	x2, 0x64b2e0
000000000064b224	sub	x8, x8, #0x1
000000000064b228	add	x9, sp, #0x90
000000000064b22c	ldrb	w10, [x9], #0x1
000000000064b230	ldrb	w11, [x1], #0x1
000000000064b234	cmp	w10, w11
000000000064b238	cset	w27, ne
; ... (truncated 455 instructions)
```

### `SNFGAmineOrAmmonium::UsesBaseChains(SNNamedObject const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const`

- **符号原名**：`__ZNK19SNFGAmineOrAmmonium14UsesBaseChainsERK13SNNamedObjectRKNSt3__16vectorI12SNQueryMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
000000000064ad9c	stp	x22, x21, [sp, #-0x30]!
000000000064ada0	stp	x20, x19, [sp, #0x10]
000000000064ada4	stp	x29, x30, [sp, #0x20]
000000000064ada8	add	x29, sp, #0x20
000000000064adac	mov	x19, x2
000000000064adb0	mov	x20, x1
000000000064adb4	ldr	x8, [x1]
000000000064adb8	ldr	x8, [x8, #0x10]
000000000064adbc	mov	x0, x1
000000000064adc0	blr	x8
000000000064adc4	cbz	w0, 0x64ae40
000000000064adc8	ldp	x8, x9, [x19]
000000000064adcc	cmp	x8, x9
000000000064add0	b.eq	0x64ae40
000000000064add4	ldr	x8, [x20]
000000000064add8	ldr	x8, [x8, #0x220]
000000000064addc	mov	x0, x20
000000000064ade0	blr	x8
000000000064ade4	mov	x21, x0
000000000064ade8	ldr	w0, [x0, #0x54]
000000000064adec	tbz	w0, #0x1f, 0x64adfc
000000000064adf0	mov	x0, x21
000000000064adf4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064adf8	str	w0, [x21, #0x54]
000000000064adfc	cmp	w0, #0x1
000000000064ae00	b.ne	0x64ae40
000000000064ae04	ldr	x8, [x20]
000000000064ae08	ldr	x8, [x8, #0x220]
000000000064ae0c	mov	x0, x20
000000000064ae10	blr	x8
000000000064ae14	mov	w1, #-0x1
000000000064ae18	bl	__ZNK5ccSet7NextMemEi
000000000064ae1c	mov	x20, x0
000000000064ae20	ldr	x8, [x19]
000000000064ae24	add	x0, x8, #0x10
000000000064ae28	mov	w1, #-0x1
000000000064ae2c	bl	__ZNK5ccSet7NextMemEi
000000000064ae30	cmp	w20, w0
000000000064ae34	b.ne	0x64ae40
000000000064ae38	mov	w0, #0x0
000000000064ae3c	b	0x64ae44
000000000064ae40	mov	w0, #0x1
000000000064ae44	ldp	x29, x30, [sp, #0x20]
000000000064ae48	ldp	x20, x19, [sp, #0x10]
000000000064ae4c	ldp	x22, x21, [sp], #0x30
000000000064ae50	ret
```


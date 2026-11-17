# 类反汇编规范：`ccFragEnumerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccFragEnumerator::~ccFragEnumerator()` | 17 | Medium |
| `ccFragEnumerator::ccFragEnumerator(ccMoleculeOrReaction const&)` | 39 | Complex |
| `ccFragEnumerator::~ccFragEnumerator()` | 18 | Medium |
| `ccFragEnumerator::~ccFragEnumerator()` | 17 | Medium |
| `ccFragEnumerator::ccFragEnumerator(ccMoleculeOrReaction const&)` | 39 | Complex |
| `ccFragEnumerator::~ccFragEnumerator()` | 18 | Medium |
| `ccFragEnumerator::GatherFragmentAtoms(ccAdj const&, int, ccSet&, ccSet&)` | 80 | Complex |
| `ccFragEnumerator::PerceiveFragmentInMoleculeComponent(unsigned int, ccMolecule const&)` | 114 | Complex |
| `ccFragEnumerator::PerceiveFragments()` | 52 | Complex |
| `ccFragEnumerator::NumFragments()` | 4 | Trivial/Inline |
| `ccFragEnumerator::GetComponent(unsigned int)` | 41 | Complex |
| `ccFragEnumerator::GetAtomsByFragment() const` | 2 | Trivial/Inline |
| `ccFragEnumerator::GetFragment(unsigned int)` | 46 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccFragEnumerator::PerceiveFragmentInMoleculeComponent(unsigned int, ccMolecule const&)`

- **符号原名**：`__ZN16ccFragEnumerator35PerceiveFragmentInMoleculeComponentEjRK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000003a6edc	sub	sp, sp, #0x120
00000000003a6ee0	stp	x28, x27, [sp, #0xc0]
00000000003a6ee4	stp	x26, x25, [sp, #0xd0]
00000000003a6ee8	stp	x24, x23, [sp, #0xe0]
00000000003a6eec	stp	x22, x21, [sp, #0xf0]
00000000003a6ef0	stp	x20, x19, [sp, #0x100]
00000000003a6ef4	stp	x29, x30, [sp, #0x110]
00000000003a6ef8	add	x29, sp, #0x110
00000000003a6efc	mov	x22, x2
00000000003a6f00	mov	x19, x1
00000000003a6f04	mov	x20, x0
00000000003a6f08	mov	x0, x2
00000000003a6f0c	mov	w1, #0x20
00000000003a6f10	mov	w2, #0x10
00000000003a6f14	mov	w3, #0x0
00000000003a6f18	mov	x4, #0x0
00000000003a6f1c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000003a6f20	mov	x21, x0
00000000003a6f24	ldr	x8, [x22]
00000000003a6f28	ldr	x8, [x8, #0x130]
00000000003a6f2c	mov	x0, x22
00000000003a6f30	blr	x8
00000000003a6f34	mov	x22, x0
00000000003a6f38	add	x0, sp, #0x60
00000000003a6f3c	mov	x1, x22
00000000003a6f40	bl	__ZN5ccSetC1Ei
00000000003a6f44	add	x0, sp, #0x8
00000000003a6f48	mov	x1, x22
00000000003a6f4c	bl	__ZN5ccSetC1Ei
00000000003a6f50	cbz	w22, 0x3a7040
00000000003a6f54	mov	w24, #0x0
00000000003a6f58	add	x23, x20, #0x20
00000000003a6f5c	add	x25, x20, #0x30
00000000003a6f60	add	x26, x20, #0x38
00000000003a6f64	mov	x28, #0x3fffffffffffffff
00000000003a6f68	add	x0, sp, #0x60
00000000003a6f6c	mov	x1, x24
00000000003a6f70	bl	__ZNK5ccSet5IsMemEi
00000000003a6f74	tbnz	w0, #0x0, 0x3a7034
00000000003a6f78	add	x3, sp, #0x60
00000000003a6f7c	add	x4, sp, #0x8
00000000003a6f80	mov	x1, x21
00000000003a6f84	mov	x2, x24
00000000003a6f88	bl	__ZN16ccFragEnumerator19GatherFragmentAtomsERK5ccAdjiR5ccSetS4_
00000000003a6f8c	ldp	x9, x8, [x20, #0x28]
00000000003a6f90	cmp	x9, x8
00000000003a6f94	b.eq	0x3a6fa4
00000000003a6f98	str	w19, [x9], #0x4
00000000003a6f9c	str	x9, [x20, #0x28]
00000000003a6fa0	b	0x3a7024
00000000003a6fa4	ldr	x0, [x23]
00000000003a6fa8	sub	x8, x9, x0
00000000003a6fac	asr	x27, x8, #2
00000000003a6fb0	add	x10, x27, #0x1
00000000003a6fb4	lsr	x11, x10, #62
00000000003a6fb8	cbnz	x11, 0x3a7070
00000000003a6fbc	asr	x11, x8, #1
00000000003a6fc0	cmp	x11, x10
00000000003a6fc4	csel	x10, x11, x10, hi
00000000003a6fc8	mov	x11, #0x7ffffffffffffffc
00000000003a6fcc	cmp	x8, x11
00000000003a6fd0	csel	x1, x10, x28, lo
00000000003a6fd4	cbz	x1, 0x3a6fec
00000000003a6fd8	mov	x0, x25
00000000003a6fdc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000003a6fe0	mov	x8, x0
00000000003a6fe4	ldp	x0, x9, [x20, #0x20]
00000000003a6fe8	b	0x3a6ff0
00000000003a6fec	mov	x8, #0x0
00000000003a6ff0	add	x10, x8, x27, lsl #2
00000000003a6ff4	mov	x11, x10
00000000003a6ff8	str	w19, [x11], #0x4
00000000003a6ffc	cmp	x9, x0
00000000003a7000	b.eq	0x3a7010
00000000003a7004	ldr	w12, [x9, #-0x4]!
00000000003a7008	str	w12, [x10, #-0x4]!
00000000003a700c	b	0x3a6ffc
00000000003a7010	add	x8, x8, x1, lsl #2
00000000003a7014	stp	x10, x11, [x20, #0x20]
00000000003a7018	str	x8, [x20, #0x30]
00000000003a701c	cbz	x0, 0x3a7024
00000000003a7020	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a7024	ldr	w1, [x20, #0x68]
00000000003a7028	add	x2, sp, #0x8
00000000003a702c	mov	x0, x26
00000000003a7030	bl	__ZN10ccSetArray6InsertEiRK5ccSet
00000000003a7034	add	w24, w24, #0x1
00000000003a7038	cmp	w24, w22
00000000003a703c	b.ne	0x3a6f68
00000000003a7040	add	x0, sp, #0x8
00000000003a7044	bl	__ZN5ccSetD1Ev
00000000003a7048	add	x0, sp, #0x60
00000000003a704c	bl	__ZN5ccSetD1Ev
00000000003a7050	ldp	x29, x30, [sp, #0x110]
00000000003a7054	ldp	x20, x19, [sp, #0x100]
00000000003a7058	ldp	x22, x21, [sp, #0xf0]
00000000003a705c	ldp	x24, x23, [sp, #0xe0]
00000000003a7060	ldp	x26, x25, [sp, #0xd0]
00000000003a7064	ldp	x28, x27, [sp, #0xc0]
00000000003a7068	add	sp, sp, #0x120
00000000003a706c	ret
00000000003a7070	mov	x0, x23
00000000003a7074	bl	__ZNKSt3__16vectorIjNS_9allocatorIjEEE20__throw_length_errorB8ue170006Ev
00000000003a7078	brk	#0x1
00000000003a707c	mov	x19, x0
00000000003a7080	b	0x3a7094
00000000003a7084	b	0x3a7088
00000000003a7088	mov	x19, x0
00000000003a708c	add	x0, sp, #0x8
00000000003a7090	bl	__ZN5ccSetD1Ev
00000000003a7094	add	x0, sp, #0x60
00000000003a7098	bl	__ZN5ccSetD1Ev
00000000003a709c	mov	x0, x19
00000000003a70a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFragEnumerator::GatherFragmentAtoms(ccAdj const&, int, ccSet&, ccSet&)`

- **符号原名**：`__ZN16ccFragEnumerator19GatherFragmentAtomsERK5ccAdjiR5ccSetS4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000003a6d9c	sub	sp, sp, #0xa0
00000000003a6da0	stp	x26, x25, [sp, #0x50]
00000000003a6da4	stp	x24, x23, [sp, #0x60]
00000000003a6da8	stp	x22, x21, [sp, #0x70]
00000000003a6dac	stp	x20, x19, [sp, #0x80]
00000000003a6db0	stp	x29, x30, [sp, #0x90]
00000000003a6db4	add	x29, sp, #0x90
00000000003a6db8	mov	x19, x4
00000000003a6dbc	mov	x20, x3
00000000003a6dc0	mov	x21, x1
00000000003a6dc4	stur	w2, [x29, #-0x44]
00000000003a6dc8	movi.2d	v0, #0000000000000000
00000000003a6dcc	stp	q0, q0, [sp, #0x20]
00000000003a6dd0	str	q0, [sp, #0x10]
00000000003a6dd4	add	x0, sp, #0x10
00000000003a6dd8	sub	x1, x29, #0x44
00000000003a6ddc	bl	__ZNSt3__15dequeIiNS_9allocatorIiEEE9push_backERKi
00000000003a6de0	mov	x0, x19
00000000003a6de4	bl	__ZN5ccSet5clearEv
00000000003a6de8	ldr	x8, [sp, #0x38]
00000000003a6dec	cbz	x8, 0x3a6e9c
00000000003a6df0	mov	w23, #0x38
00000000003a6df4	sub	x8, x8, #0x1
00000000003a6df8	ldr	x9, [sp, #0x30]
00000000003a6dfc	ldr	x10, [sp, #0x18]
00000000003a6e00	add	x9, x9, x8
00000000003a6e04	lsr	x11, x9, #7
00000000003a6e08	and	x11, x11, #0x1fffffffffffff8
00000000003a6e0c	ldr	x10, [x10, x11]
00000000003a6e10	and	x9, x9, #0x3ff
00000000003a6e14	ldrsw	x22, [x10, x9, lsl #2]
00000000003a6e18	str	x8, [sp, #0x38]
00000000003a6e1c	add	x0, sp, #0x10
00000000003a6e20	mov	w1, #0x1
00000000003a6e24	bl	__ZNSt3__15dequeIiNS_9allocatorIiEEE25__maybe_remove_back_spareB8ue170006Eb
00000000003a6e28	mov	x0, x20
00000000003a6e2c	mov	x1, x22
00000000003a6e30	mov	w2, #0x1
00000000003a6e34	bl	__ZN5ccSet6SetMemEib
00000000003a6e38	mov	x0, x19
00000000003a6e3c	mov	x1, x22
00000000003a6e40	mov	w2, #0x1
00000000003a6e44	bl	__ZN5ccSet6SetMemEib
00000000003a6e48	ldr	x8, [x21, #0x38]
00000000003a6e4c	smull	x9, w22, w23
00000000003a6e50	ldr	w24, [x8, x9]
00000000003a6e54	cbz	w24, 0x3a6e94
00000000003a6e58	mov	w25, #0x0
00000000003a6e5c	ldr	x8, [x21, #0x38]
00000000003a6e60	smaddl	x8, w22, w23, x8
00000000003a6e64	ldr	x8, [x8, #0x28]
00000000003a6e68	ldr	w1, [x8, w25, sxtw #2]
00000000003a6e6c	str	w1, [sp, #0xc]
00000000003a6e70	mov	x0, x20
00000000003a6e74	bl	__ZNK5ccSet5IsMemEi
00000000003a6e78	tbnz	w0, #0x0, 0x3a6e88
00000000003a6e7c	add	x0, sp, #0x10
00000000003a6e80	add	x1, sp, #0xc
00000000003a6e84	bl	__ZNSt3__15dequeIiNS_9allocatorIiEEE9push_backERKi
00000000003a6e88	add	w25, w25, #0x1
00000000003a6e8c	cmp	w24, w25
00000000003a6e90	b.ne	0x3a6e5c
00000000003a6e94	ldr	x8, [sp, #0x38]
00000000003a6e98	cbnz	x8, 0x3a6df4
00000000003a6e9c	add	x0, sp, #0x10
00000000003a6ea0	bl	__ZNSt3__15dequeIiNS_9allocatorIiEEED2B8ue170006Ev
00000000003a6ea4	ldp	x29, x30, [sp, #0x90]
00000000003a6ea8	ldp	x20, x19, [sp, #0x80]
00000000003a6eac	ldp	x22, x21, [sp, #0x70]
00000000003a6eb0	ldp	x24, x23, [sp, #0x60]
00000000003a6eb4	ldp	x26, x25, [sp, #0x50]
00000000003a6eb8	add	sp, sp, #0xa0
00000000003a6ebc	ret
00000000003a6ec0	b	0x3a6ec8
00000000003a6ec4	b	0x3a6ec8
00000000003a6ec8	mov	x19, x0
00000000003a6ecc	add	x0, sp, #0x10
00000000003a6ed0	bl	__ZNSt3__15dequeIiNS_9allocatorIiEEED2B8ue170006Ev
00000000003a6ed4	mov	x0, x19
00000000003a6ed8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFragEnumerator::PerceiveFragments()`

- **符号原名**：`__ZN16ccFragEnumerator17PerceiveFragmentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000003a70a4	stp	x22, x21, [sp, #-0x30]!
00000000003a70a8	stp	x20, x19, [sp, #0x10]
00000000003a70ac	stp	x29, x30, [sp, #0x20]
00000000003a70b0	add	x29, sp, #0x20
00000000003a70b4	mov	x19, x0
00000000003a70b8	ldr	x0, [x0, #0x18]
00000000003a70bc	ldr	x8, [x0]
00000000003a70c0	ldr	x8, [x8, #0x20]
00000000003a70c4	blr	x8
00000000003a70c8	mov	x8, x0
00000000003a70cc	ldr	x0, [x19, #0x18]
00000000003a70d0	adrp	x1, 1563 ; 0x9c2000
00000000003a70d4	add	x1, x1, #0x98
00000000003a70d8	cbz	w8, 0x3a7140
00000000003a70dc	adrp	x2, 1565 ; 0x9c4000
00000000003a70e0	add	x2, x2, #0x78
00000000003a70e4	mov	x3, #0x0
00000000003a70e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003a70ec	cbz	x0, 0x3a7170
00000000003a70f0	mov	x20, x0
00000000003a70f4	ldp	x8, x9, [x0, #0xb8]
00000000003a70f8	sub	x9, x9, x8
00000000003a70fc	tst	x9, #0x7fffffff8
00000000003a7100	b.eq	0x3a7130
00000000003a7104	mov	x21, #0x0
00000000003a7108	ldr	x2, [x8, x21, lsl #3]
00000000003a710c	mov	x0, x19
00000000003a7110	mov	x1, x21
00000000003a7114	bl	__ZN16ccFragEnumerator35PerceiveFragmentInMoleculeComponentEjRK10ccMolecule
00000000003a7118	add	x21, x21, #0x1
00000000003a711c	ldp	x8, x9, [x20, #0xb8]
00000000003a7120	sub	x9, x9, x8
00000000003a7124	lsr	x9, x9, #3
00000000003a7128	cmp	x21, w9, uxtw
00000000003a712c	b.lo	0x3a7108
00000000003a7130	ldp	x29, x30, [sp, #0x20]
00000000003a7134	ldp	x20, x19, [sp, #0x10]
00000000003a7138	ldp	x22, x21, [sp], #0x30
00000000003a713c	ret
00000000003a7140	adrp	x2, 1582 ; 0x9d5000
00000000003a7144	add	x2, x2, #0xc68
00000000003a7148	mov	x3, #0x0
00000000003a714c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003a7150	cbz	x0, 0x3a7170
00000000003a7154	mov	x2, x0
00000000003a7158	mov	x0, x19
00000000003a715c	mov	w1, #0x0
00000000003a7160	ldp	x29, x30, [sp, #0x20]
00000000003a7164	ldp	x20, x19, [sp, #0x10]
00000000003a7168	ldp	x22, x21, [sp], #0x30
00000000003a716c	b	__ZN16ccFragEnumerator35PerceiveFragmentInMoleculeComponentEjRK10ccMolecule
00000000003a7170	bl	0x8892c8 ; symbol stub for: ___cxa_bad_cast
```

### `ccFragEnumerator::GetFragment(unsigned int)`

- **符号原名**：`__ZN16ccFragEnumerator11GetFragmentEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000003a7230	sub	sp, sp, #0x40
00000000003a7234	stp	x22, x21, [sp, #0x10]
00000000003a7238	stp	x20, x19, [sp, #0x20]
00000000003a723c	stp	x29, x30, [sp, #0x30]
00000000003a7240	add	x29, sp, #0x30
00000000003a7244	ldp	x9, x8, [x0, #0x20]
00000000003a7248	sub	x8, x8, x9
00000000003a724c	lsr	x8, x8, #2
00000000003a7250	sub	w8, w8, #0x1
00000000003a7254	cmp	w8, w1
00000000003a7258	b.hs	0x3a7264
00000000003a725c	mov	x19, #0x0
00000000003a7260	b	0x3a72bc
00000000003a7264	mov	x20, x1
00000000003a7268	mov	x21, x0
00000000003a726c	mov	w0, #0x118
00000000003a7270	bl	0x889298 ; symbol stub for: __Znwm
00000000003a7274	mov	x19, x0
00000000003a7278	mov	x0, x21
00000000003a727c	mov	x1, x20
00000000003a7280	bl	__ZN16ccFragEnumerator12GetComponentEj
00000000003a7284	mov	x22, x0
00000000003a7288	add	x0, x21, #0x38
00000000003a728c	mov	x1, x20
00000000003a7290	bl	__ZN10ccSetArrayixEi
00000000003a7294	mov	x2, x0
00000000003a7298	strb	wzr, [sp]
00000000003a729c	mov	x0, x19
00000000003a72a0	mov	x1, x22
00000000003a72a4	mov	x3, #0x0
00000000003a72a8	mov	x4, #0x0
00000000003a72ac	mov	x5, #0x0
00000000003a72b0	mov	x6, #0x0
00000000003a72b4	mov	x7, #0x0
00000000003a72b8	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
00000000003a72bc	mov	x0, x19
00000000003a72c0	ldp	x29, x30, [sp, #0x30]
00000000003a72c4	ldp	x20, x19, [sp, #0x20]
00000000003a72c8	ldp	x22, x21, [sp, #0x10]
00000000003a72cc	add	sp, sp, #0x40
00000000003a72d0	ret
00000000003a72d4	mov	x20, x0
00000000003a72d8	mov	x0, x19
00000000003a72dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a72e0	mov	x0, x20
00000000003a72e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFragEnumerator::GetComponent(unsigned int)`

- **符号原名**：`__ZN16ccFragEnumerator12GetComponentEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000003a7184	stp	x20, x19, [sp, #-0x20]!
00000000003a7188	stp	x29, x30, [sp, #0x10]
00000000003a718c	add	x29, sp, #0x10
00000000003a7190	mov	x19, x0
00000000003a7194	ldp	x0, x8, [x0, #0x18]
00000000003a7198	ldr	w20, [x8, w1, uxtw #2]
00000000003a719c	ldr	x8, [x0]
00000000003a71a0	ldr	x8, [x8, #0x20]
00000000003a71a4	blr	x8
00000000003a71a8	cbz	w0, 0x3a71ec
00000000003a71ac	ldr	x0, [x19, #0x18]
00000000003a71b0	adrp	x1, 1563 ; 0x9c2000
00000000003a71b4	add	x1, x1, #0x98
00000000003a71b8	adrp	x2, 1565 ; 0x9c4000
00000000003a71bc	add	x2, x2, #0x78
00000000003a71c0	mov	x3, #0x0
00000000003a71c4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003a71c8	cbz	x0, 0x3a7224
00000000003a71cc	ldp	x8, x9, [x0, #0xb8]
00000000003a71d0	sub	x9, x9, x8
00000000003a71d4	asr	x9, x9, #3
00000000003a71d8	sub	x9, x9, #0x1
00000000003a71dc	cmp	x9, x20
00000000003a71e0	b.lo	0x3a71f0
00000000003a71e4	ldr	x0, [x8, x20, lsl #3]
00000000003a71e8	b	0x3a7218
00000000003a71ec	cbz	w20, 0x3a71f8
00000000003a71f0	mov	x0, #0x0
00000000003a71f4	b	0x3a7218
00000000003a71f8	ldr	x0, [x19, #0x18]
00000000003a71fc	adrp	x1, 1563 ; 0x9c2000
00000000003a7200	add	x1, x1, #0x98
00000000003a7204	adrp	x2, 1582 ; 0x9d5000
00000000003a7208	add	x2, x2, #0xc68
00000000003a720c	mov	x3, #0x0
00000000003a7210	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003a7214	cbz	x0, 0x3a7224
00000000003a7218	ldp	x29, x30, [sp, #0x10]
00000000003a721c	ldp	x20, x19, [sp], #0x20
00000000003a7220	ret
00000000003a7224	bl	0x8892c8 ; symbol stub for: ___cxa_bad_cast
```

### `ccFragEnumerator::ccFragEnumerator(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN16ccFragEnumeratorC2ERK20ccMoleculeOrReaction`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
000000000006a8d8	stp	x22, x21, [sp, #-0x30]!
000000000006a8dc	stp	x20, x19, [sp, #0x10]
000000000006a8e0	stp	x29, x30, [sp, #0x20]
000000000006a8e4	add	x29, sp, #0x20
000000000006a8e8	mov	x20, x1
000000000006a8ec	mov	x19, x0
000000000006a8f0	bl	0x5748b8 ; symbol stub for: __ZN8ccObjectC2Ev
000000000006a8f4	adrp	x8, 1556 ; 0x67e000
000000000006a8f8	add	x8, x8, #0xdd8
000000000006a8fc	add	x8, x8, #0x10
000000000006a900	str	x8, [x0]
000000000006a904	str	x20, [x0, #0x18]
000000000006a908	mov	x21, x0
000000000006a90c	str	xzr, [x21, #0x20]!
000000000006a910	stp	xzr, xzr, [x0, #0x28]
000000000006a914	add	x20, x0, #0x38
000000000006a918	mov	x0, x20
000000000006a91c	bl	0x573604 ; symbol stub for: __ZN10ccSetArrayC1Ev
000000000006a920	mov	x0, x19
000000000006a924	bl	0x573b80 ; symbol stub for: __ZN16ccFragEnumerator17PerceiveFragmentsEv
000000000006a928	mov	x0, x19
000000000006a92c	ldp	x29, x30, [sp, #0x20]
000000000006a930	ldp	x20, x19, [sp, #0x10]
000000000006a934	ldp	x22, x21, [sp], #0x30
000000000006a938	ret
000000000006a93c	mov	x8, x20
000000000006a940	mov	x20, x0
000000000006a944	mov	x0, x8
000000000006a948	bl	0x573610 ; symbol stub for: __ZN10ccSetArrayD1Ev
000000000006a94c	b	0x6a954
000000000006a950	mov	x20, x0
000000000006a954	ldr	x0, [x21]
000000000006a958	cbz	x0, 0x6a964
000000000006a95c	str	x0, [x19, #0x28]
000000000006a960	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a964	mov	x0, x19
000000000006a968	bl	0x5748c4 ; symbol stub for: __ZN8ccObjectD2Ev
000000000006a96c	mov	x0, x20
000000000006a970	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ccFragEnumerator::ccFragEnumerator(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN16ccFragEnumeratorC2ERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000000d15c8	stp	x22, x21, [sp, #-0x30]!
00000000000d15cc	stp	x20, x19, [sp, #0x10]
00000000000d15d0	stp	x29, x30, [sp, #0x20]
00000000000d15d4	add	x29, sp, #0x20
00000000000d15d8	mov	x20, x1
00000000000d15dc	mov	x19, x0
00000000000d15e0	bl	__ZN8ccObjectC2Ev
00000000000d15e4	adrp	x8, 2285 ; 0x9be000
00000000000d15e8	add	x8, x8, #0xed0
00000000000d15ec	add	x8, x8, #0x10
00000000000d15f0	str	x8, [x0]
00000000000d15f4	str	x20, [x0, #0x18]
00000000000d15f8	mov	x21, x0
00000000000d15fc	str	xzr, [x21, #0x20]!
00000000000d1600	stp	xzr, xzr, [x0, #0x28]
00000000000d1604	add	x20, x0, #0x38
00000000000d1608	mov	x0, x20
00000000000d160c	bl	__ZN10ccSetArrayC1Ev
00000000000d1610	mov	x0, x19
00000000000d1614	bl	__ZN16ccFragEnumerator17PerceiveFragmentsEv
00000000000d1618	mov	x0, x19
00000000000d161c	ldp	x29, x30, [sp, #0x20]
00000000000d1620	ldp	x20, x19, [sp, #0x10]
00000000000d1624	ldp	x22, x21, [sp], #0x30
00000000000d1628	ret
00000000000d162c	mov	x8, x20
00000000000d1630	mov	x20, x0
00000000000d1634	mov	x0, x8
00000000000d1638	bl	__ZN10ccSetArrayD1Ev
00000000000d163c	b	0xd1644
00000000000d1640	mov	x20, x0
00000000000d1644	ldr	x0, [x21]
00000000000d1648	cbz	x0, 0xd1654
00000000000d164c	str	x0, [x19, #0x28]
00000000000d1650	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d1654	mov	x0, x19
00000000000d1658	bl	__ZN8ccObjectD2Ev
00000000000d165c	mov	x0, x20
00000000000d1660	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFragEnumerator::~ccFragEnumerator()`

- **符号原名**：`__ZN16ccFragEnumeratorD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000006a974	stp	x20, x19, [sp, #-0x20]!
000000000006a978	stp	x29, x30, [sp, #0x10]
000000000006a97c	add	x29, sp, #0x10
000000000006a980	mov	x19, x0
000000000006a984	adrp	x8, 1556 ; 0x67e000
000000000006a988	add	x8, x8, #0xdd8
000000000006a98c	add	x8, x8, #0x10
000000000006a990	str	x8, [x0], #0x38
000000000006a994	bl	0x573610 ; symbol stub for: __ZN10ccSetArrayD1Ev
000000000006a998	ldr	x0, [x19, #0x20]
000000000006a99c	cbz	x0, 0x6a9a8
000000000006a9a0	str	x0, [x19, #0x28]
000000000006a9a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a9a8	mov	x0, x19
000000000006a9ac	bl	0x5748c4 ; symbol stub for: __ZN8ccObjectD2Ev
000000000006a9b0	ldp	x29, x30, [sp, #0x10]
000000000006a9b4	ldp	x20, x19, [sp], #0x20
000000000006a9b8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `ccFragEnumerator::~ccFragEnumerator()`

- **符号原名**：`__ZN16ccFragEnumeratorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000d1664	stp	x20, x19, [sp, #-0x20]!
00000000000d1668	stp	x29, x30, [sp, #0x10]
00000000000d166c	add	x29, sp, #0x10
00000000000d1670	mov	x19, x0
00000000000d1674	adrp	x8, 2285 ; 0x9be000
00000000000d1678	add	x8, x8, #0xed0
00000000000d167c	add	x8, x8, #0x10
00000000000d1680	str	x8, [x0], #0x38
00000000000d1684	bl	__ZN10ccSetArrayD1Ev
00000000000d1688	ldr	x0, [x19, #0x20]
00000000000d168c	cbz	x0, 0xd1698
00000000000d1690	str	x0, [x19, #0x28]
00000000000d1694	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d1698	mov	x0, x19
00000000000d169c	bl	__ZN8ccObjectD2Ev
00000000000d16a0	ldp	x29, x30, [sp, #0x10]
00000000000d16a4	ldp	x20, x19, [sp], #0x20
00000000000d16a8	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccFragEnumerator::~ccFragEnumerator()`

- **符号原名**：`__ZN16ccFragEnumeratorD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000006a374	stp	x20, x19, [sp, #-0x20]!
000000000006a378	stp	x29, x30, [sp, #0x10]
000000000006a37c	add	x29, sp, #0x10
000000000006a380	mov	x19, x0
000000000006a384	adrp	x8, 1556 ; 0x67e000
000000000006a388	add	x8, x8, #0xdd8
000000000006a38c	add	x8, x8, #0x10
000000000006a390	str	x8, [x0], #0x38
000000000006a394	bl	0x573610 ; symbol stub for: __ZN10ccSetArrayD1Ev
000000000006a398	ldr	x0, [x19, #0x20]
000000000006a39c	cbz	x0, 0x6a3a8
000000000006a3a0	str	x0, [x19, #0x28]
000000000006a3a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a3a8	mov	x0, x19
000000000006a3ac	ldp	x29, x30, [sp, #0x10]
000000000006a3b0	ldp	x20, x19, [sp], #0x20
000000000006a3b4	b	0x5748c4 ; symbol stub for: __ZN8ccObjectD2Ev
```

### `ccFragEnumerator::~ccFragEnumerator()`

- **符号原名**：`__ZN16ccFragEnumeratorD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000000d1584	stp	x20, x19, [sp, #-0x20]!
00000000000d1588	stp	x29, x30, [sp, #0x10]
00000000000d158c	add	x29, sp, #0x10
00000000000d1590	mov	x19, x0
00000000000d1594	adrp	x8, 2285 ; 0x9be000
00000000000d1598	add	x8, x8, #0xed0
00000000000d159c	add	x8, x8, #0x10
00000000000d15a0	str	x8, [x0], #0x38
00000000000d15a4	bl	__ZN10ccSetArrayD1Ev
00000000000d15a8	ldr	x0, [x19, #0x20]
00000000000d15ac	cbz	x0, 0xd15b8
00000000000d15b0	str	x0, [x19, #0x28]
00000000000d15b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d15b8	mov	x0, x19
00000000000d15bc	ldp	x29, x30, [sp, #0x10]
00000000000d15c0	ldp	x20, x19, [sp], #0x20
00000000000d15c4	b	__ZN8ccObjectD2Ev
```


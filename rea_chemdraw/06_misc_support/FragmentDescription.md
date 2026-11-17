# 类反汇编规范：`FragmentDescription`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FragmentDescription::FragmentDescription(int, ccSet const&, ccSet const&, AbasQuery const&, ccSymmetry const&, ccSearchOptions const&)` | 184 | Complex |
| `FragmentDescription::FragmentDescription(int, ccSet const&, ccSet const&, AbasQuery const&, ccSymmetry const&, ccSearchOptions const&)` | 1 | Trivial/Inline |
| `FragmentDescription::~FragmentDescription()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FragmentDescription::FragmentDescription(int, ccSet const&, ccSet const&, AbasQuery const&, ccSymmetry const&, ccSearchOptions const&)`

- **符号原名**：`__ZN19FragmentDescriptionC2EiRK5ccSetS2_RK9AbasQueryRK10ccSymmetryRK15ccSearchOptions`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：184 行

```asm
00000000005f2fb0	sub	sp, sp, #0x90
00000000005f2fb4	stp	x28, x27, [sp, #0x30]
00000000005f2fb8	stp	x26, x25, [sp, #0x40]
00000000005f2fbc	stp	x24, x23, [sp, #0x50]
00000000005f2fc0	stp	x22, x21, [sp, #0x60]
00000000005f2fc4	stp	x20, x19, [sp, #0x70]
00000000005f2fc8	stp	x29, x30, [sp, #0x80]
00000000005f2fcc	add	x29, sp, #0x80
00000000005f2fd0	mov	x22, x6
00000000005f2fd4	mov	x23, x5
00000000005f2fd8	mov	x24, x4
00000000005f2fdc	mov	x25, x3
00000000005f2fe0	mov	x26, x2
00000000005f2fe4	mov	x27, x1
00000000005f2fe8	mov	x19, x0
00000000005f2fec	mov	x20, x0
00000000005f2ff0	stp	xzr, xzr, [x20, #0x8]!
00000000005f2ff4	str	xzr, [x20, #0x10]
00000000005f2ff8	add	x21, x20, #0x18
00000000005f2ffc	mov	x0, x21
00000000005f3000	mov	w1, #-0x1
00000000005f3004	bl	__ZN5ccSetC1Ei
00000000005f3008	str	w27, [x19]
00000000005f300c	mov	x0, x26
00000000005f3010	mov	w1, #-0x1
00000000005f3014	bl	__ZNK5ccSet7NextMemEi
00000000005f3018	mov	x27, x0
00000000005f301c	add	x8, x19, #0x18
00000000005f3020	str	x8, [sp, #0x8]
00000000005f3024	cmn	w27, #0x1
00000000005f3028	b.eq	0x5f3180
00000000005f302c	mov	x0, x25
00000000005f3030	mov	x1, x27
00000000005f3034	bl	__ZNK5ccSet5IsMemEi
00000000005f3038	mov	x3, x0
00000000005f303c	add	x0, sp, #0x10
00000000005f3040	mov	x1, x24
00000000005f3044	mov	x2, x27
00000000005f3048	mov	x4, x23
00000000005f304c	mov	x5, x22
00000000005f3050	bl	__ZN23AtomPriorityDescriptionC2ERK9AbasQueryibRK10ccSymmetryRK15ccSearchOptions
00000000005f3054	ldp	x8, x9, [x19, #0x10]
00000000005f3058	cmp	x8, x9
00000000005f305c	b.eq	0x5f3078
00000000005f3060	ldr	q0, [sp, #0x10]
00000000005f3064	ldur	q1, [sp, #0x1c]
00000000005f3068	stur	q1, [x8, #0xc]
00000000005f306c	str	q0, [x8], #0x1c
00000000005f3070	str	x8, [x19, #0x10]
00000000005f3074	b	0x5f315c
00000000005f3078	ldr	x9, [x20]
00000000005f307c	sub	x8, x8, x9
00000000005f3080	asr	x8, x8, #2
00000000005f3084	mov	x9, #0x6db7
00000000005f3088	movk	x9, #0xb6db, lsl #16
00000000005f308c	movk	x9, #0xdb6d, lsl #32
00000000005f3090	movk	x9, #0x6db6, lsl #48
00000000005f3094	mul	x28, x8, x9
00000000005f3098	add	x8, x28, #0x1
00000000005f309c	mov	x10, #0x4924
00000000005f30a0	movk	x10, #0x2492, lsl #16
00000000005f30a4	movk	x10, #0x9249, lsl #32
00000000005f30a8	movk	x10, #0x924, lsl #48
00000000005f30ac	cmp	x8, x10
00000000005f30b0	b.hi	0x5f3244
00000000005f30b4	lsl	x9, x28, #1
00000000005f30b8	cmp	x9, x8
00000000005f30bc	csel	x8, x9, x8, hi
00000000005f30c0	mov	x9, #0x2492
00000000005f30c4	movk	x9, #0x9249, lsl #16
00000000005f30c8	movk	x9, #0x4924, lsl #32
00000000005f30cc	movk	x9, #0x492, lsl #48
00000000005f30d0	cmp	x28, x9
00000000005f30d4	csel	x1, x8, x10, lo
00000000005f30d8	cbz	x1, 0x5f30e8
00000000005f30dc	ldr	x0, [sp, #0x8]
00000000005f30e0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI23AtomPriorityDescriptionEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000005f30e4	b	0x5f30ec
00000000005f30e8	mov	x0, #0x0
00000000005f30ec	mov	w8, #0x1c
00000000005f30f0	madd	x9, x28, x8, x0
00000000005f30f4	ldr	q0, [sp, #0x10]
00000000005f30f8	ldur	q1, [sp, #0x1c]
00000000005f30fc	stur	q1, [x9, #0xc]
00000000005f3100	str	q0, [x9]
00000000005f3104	ldp	x10, x8, [x19, #0x8]
00000000005f3108	mov	x11, x9
00000000005f310c	cmp	x8, x10
00000000005f3110	b.eq	0x5f313c
00000000005f3114	ldur	q0, [x8, #-0x1c]
00000000005f3118	ldur	q1, [x8, #-0x10]
00000000005f311c	sub	x12, x8, #0x1c
00000000005f3120	stur	q1, [x11, #-0x10]
00000000005f3124	stur	q0, [x11, #-0x1c]
00000000005f3128	sub	x11, x11, #0x1c
00000000005f312c	mov	x8, x12
00000000005f3130	cmp	x12, x10
00000000005f3134	b.ne	0x5f3114
00000000005f3138	ldr	x8, [x20]
00000000005f313c	mov	w10, #0x1c
00000000005f3140	madd	x10, x1, x10, x0
00000000005f3144	add	x9, x9, #0x1c
00000000005f3148	stp	x11, x9, [x19, #0x8]
00000000005f314c	str	x10, [x19, #0x18]
00000000005f3150	cbz	x8, 0x5f315c
00000000005f3154	mov	x0, x8
00000000005f3158	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f315c	ldr	w1, [sp, #0x10]
00000000005f3160	mov	x0, x21
00000000005f3164	mov	w2, #0x1
00000000005f3168	bl	__ZN5ccSet6SetMemEib
00000000005f316c	mov	x0, x26
00000000005f3170	mov	x1, x27
00000000005f3174	bl	__ZNK5ccSet7NextMemEi
00000000005f3178	mov	x27, x0
00000000005f317c	b	0x5f3024
00000000005f3180	ldp	x0, x2, [x19, #0x8]
00000000005f3184	sub	x8, x2, x0
00000000005f3188	asr	x8, x8, #2
00000000005f318c	mov	x9, #0x6db7
00000000005f3190	movk	x9, #0xb6db, lsl #16
00000000005f3194	movk	x9, #0xdb6d, lsl #32
00000000005f3198	movk	x9, #0x6db6, lsl #48
00000000005f319c	mul	x8, x8, x9
00000000005f31a0	cmp	x8, #0x2
00000000005f31a4	b.lo	0x5f3208
00000000005f31a8	add	x1, x0, #0x1c
00000000005f31ac	strb	wzr, [sp, #0x10]
00000000005f31b0	add	x3, sp, #0x10
00000000005f31b4	bl	__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyER34CompareAtomPriorityCharacteristicsNS_11__wrap_iterIP23AtomPriorityDescriptionEES7_EET1_S8_S8_T2_OT0_
00000000005f31b8	ldp	x8, x1, [x19, #0x8]
00000000005f31bc	add	x0, x8, #0x1c
00000000005f31c0	subs	x8, x1, x0
00000000005f31c4	asr	x8, x8, #2
00000000005f31c8	mov	x9, #0x6db7
00000000005f31cc	movk	x9, #0xb6db, lsl #16
00000000005f31d0	movk	x9, #0xdb6d, lsl #32
00000000005f31d4	movk	x9, #0x6db6, lsl #48
00000000005f31d8	mul	x8, x8, x9
00000000005f31dc	clz	x8, x8
00000000005f31e0	mov	w9, #0x7e
00000000005f31e4	sub	x8, x9, x8, lsl #1
00000000005f31e8	mov	w9, #0x1
00000000005f31ec	strb	w9, [sp, #0x10]
00000000005f31f0	cmp	x1, x0
00000000005f31f4	csel	x3, xzr, x8, eq
00000000005f31f8	add	x2, sp, #0x10
00000000005f31fc	mov	w4, #0x1
00000000005f3200	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER34CompareAtomPriorityCharacteristicsP23AtomPriorityDescriptionLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
00000000005f3204	ldp	x0, x2, [x19, #0x8]
00000000005f3208	cmp	x0, x2
00000000005f320c	b.eq	0x5f3218
00000000005f3210	ldr	w8, [x0, #0x14]
00000000005f3214	b	0x5f321c
00000000005f3218	mov	w8, #-0x1
00000000005f321c	str	w8, [x19, #0x78]
00000000005f3220	mov	x0, x19
00000000005f3224	ldp	x29, x30, [sp, #0x80]
00000000005f3228	ldp	x20, x19, [sp, #0x70]
00000000005f322c	ldp	x22, x21, [sp, #0x60]
00000000005f3230	ldp	x24, x23, [sp, #0x50]
00000000005f3234	ldp	x26, x25, [sp, #0x40]
00000000005f3238	ldp	x28, x27, [sp, #0x30]
00000000005f323c	add	sp, sp, #0x90
00000000005f3240	ret
00000000005f3244	mov	x0, x20
00000000005f3248	bl	__ZNKSt3__16vectorI23AtomPriorityDescriptionNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
00000000005f324c	brk	#0x1
00000000005f3250	b	0x5f326c
00000000005f3254	b	0x5f326c
00000000005f3258	b	0x5f326c
00000000005f325c	mov	x22, x0
00000000005f3260	b	0x5f3278
00000000005f3264	b	0x5f326c
00000000005f3268	b	0x5f326c
00000000005f326c	mov	x22, x0
00000000005f3270	mov	x0, x21
00000000005f3274	bl	__ZN5ccSetD1Ev
00000000005f3278	ldr	x0, [x20]
00000000005f327c	cbz	x0, 0x5f3288
00000000005f3280	str	x0, [x19, #0x10]
00000000005f3284	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f3288	mov	x0, x22
00000000005f328c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `FragmentDescription::~FragmentDescription()`

- **符号原名**：`__ZN19FragmentDescriptionD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000005f65e0	stp	x20, x19, [sp, #-0x20]!
00000000005f65e4	stp	x29, x30, [sp, #0x10]
00000000005f65e8	add	x29, sp, #0x10
00000000005f65ec	mov	x19, x0
00000000005f65f0	add	x0, x0, #0x20
00000000005f65f4	bl	__ZN5ccSetD1Ev
00000000005f65f8	ldr	x0, [x19, #0x8]
00000000005f65fc	cbz	x0, 0x5f6608
00000000005f6600	str	x0, [x19, #0x10]
00000000005f6604	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f6608	mov	x0, x19
00000000005f660c	ldp	x29, x30, [sp, #0x10]
00000000005f6610	ldp	x20, x19, [sp], #0x20
00000000005f6614	ret
```


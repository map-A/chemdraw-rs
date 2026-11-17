# 类反汇编规范：`ccNautyCanonicalizer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：33

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccNautyCanonicalizer::~ccNautyCanonicalizer()` | 99 | Complex |
| `ccNautyCanonicalizer::ccNautyCanonicalizer()` | 208 | Complex |
| `ccNautyCanonicalizer::ccNautyCanonicalizer()` | 1 | Trivial/Inline |
| `ccNautyCanonicalizer::ccNautyCanonicalizer(ccMoleculeOrReaction const&)` | 109 | Complex |
| `ccNautyCanonicalizer::ExpandStoich(ccMoleculeOrReaction const&)` | 134 | Complex |
| `ccNautyCanonicalizer::ConvertReactionToMolecule(ccReaction const&)` | 169 | Complex |
| `ccNautyCanonicalizer::MeasureFragments()` | 253 | Complex |
| `ccNautyCanonicalizer::CreateRingInfo()` | 46 | Complex |
| `ccNautyCanonicalizer::CreateStereoInfo()` | 255 | Complex |
| `ccNautyCanonicalizer::ComputeCanonicalOrderAndCode()` | 254 | Complex |
| `ccNautyCanonicalizer::ccNautyCanonicalizer(ccMoleculeOrReaction const&)` | 109 | Complex |
| `ccNautyCanonicalizer::AdjustFragmentSize(int, int) const` | 36 | Complex |
| `ccNautyCanonicalizer::GetSizeOfFragment(int) const` | 36 | Complex |
| `ccNautyCanonicalizer::MapAugmentedToOriginalAtomRanks(int*)` | 171 | Complex |
| `ccNautyCanonicalizer::AddGhostAtom(int, unsigned int)` | 42 | Complex |
| `ccNautyCanonicalizer::AddNodesForNautyMultipleBonds()` | 114 | Complex |
| `ccNautyCanonicalizer::ContractStoich(ccMoleculeOrReaction const&)` | 61 | Complex |
| `ccNautyCanonicalizer::BuildAugmentedMoleculeForNauty()` | 18 | Medium |
| `ccNautyCanonicalizer::InitializeSparseGraphs()` | 68 | Complex |
| `ccNautyCanonicalizer::VisitByCanonicalOrder()` | 210 | Complex |
| `ccNautyCanonicalizer::AddEnhancedStereoInformationToSignature()` | 380 | Complex |
| `ccNautyCanonicalizer::AddChemicallySignificantLabelsToSignature()` | 243 | Complex |
| `ccNautyCanonicalizer::GenerateCanonicalCode()` | 112 | Complex |
| `ccNautyCanonicalizer::GetCanonicalCode() const` | 11 | Medium |
| `ccNautyCanonicalizer::FindLowestRankedAvailableAtom()` | 35 | Complex |
| `ccNautyCanonicalizer::VisitByCanonicalOrderRecursively(int)` | 395 | Complex |
| `ccNautyCanonicalizer::CollectStereoGroupInfo(std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>> const&)` | 208 | Complex |
| `ccNautyCanonicalizer::ProcessFragment(int)` | 19 | Medium |
| `ccNautyCanonicalizer::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 298 | Complex |
| `ccNautyCanonicalizer::GetCanonicalAtomOrders() const` | 2 | Trivial/Inline |
| `ccNautyCanonicalizer::GetCanonicalBondOrders() const` | 2 | Trivial/Inline |
| `ccNautyCanonicalizer::GetCanonicalAtomRanks() const` | 2 | Trivial/Inline |
| `ccNautyCanonicalizer::GetCanonicalBondRanks() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccNautyCanonicalizer::VisitByCanonicalOrderRecursively(int)`

- **符号原名**：`__ZN20ccNautyCanonicalizer32VisitByCanonicalOrderRecursivelyEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：395 行

```asm
00000000006c3188	sub	sp, sp, #0xb0
00000000006c318c	stp	x28, x27, [sp, #0x50]
00000000006c3190	stp	x26, x25, [sp, #0x60]
00000000006c3194	stp	x24, x23, [sp, #0x70]
00000000006c3198	stp	x22, x21, [sp, #0x80]
00000000006c319c	stp	x20, x19, [sp, #0x90]
00000000006c31a0	stp	x29, x30, [sp, #0xa0]
00000000006c31a4	add	x29, sp, #0xa0
00000000006c31a8	mov	x20, x1
00000000006c31ac	mov	x26, x0
00000000006c31b0	add	x23, x0, #0x2e0
00000000006c31b4	mov	x0, x23
00000000006c31b8	bl	__ZNK5ccSet5IsMemEi
00000000006c31bc	tbnz	w0, #0x0, 0x6c327c
00000000006c31c0	ldr	x9, [x26, #0x240]
00000000006c31c4	ldr	x8, [x26, #0x248]
00000000006c31c8	cmp	x9, x8
00000000006c31cc	b.eq	0x6c31dc
00000000006c31d0	str	w20, [x9], #0x4
00000000006c31d4	str	x9, [x26, #0x240]
00000000006c31d8	b	0x6c326c
00000000006c31dc	add	x8, x26, #0x238
00000000006c31e0	ldr	x0, [x8]
00000000006c31e4	sub	x10, x9, x0
00000000006c31e8	asr	x21, x10, #2
00000000006c31ec	add	x11, x21, #0x1
00000000006c31f0	lsr	x12, x11, #62
00000000006c31f4	cbnz	x12, 0x6c3770
00000000006c31f8	asr	x8, x10, #1
00000000006c31fc	cmp	x8, x11
00000000006c3200	csel	x8, x8, x11, hi
00000000006c3204	mov	x11, #0x7ffffffffffffffc
00000000006c3208	mov	x12, #0x3fffffffffffffff
00000000006c320c	cmp	x10, x11
00000000006c3210	csel	x1, x8, x12, lo
00000000006c3214	cbz	x1, 0x6c3230
00000000006c3218	add	x0, x26, #0x248
00000000006c321c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006c3220	mov	x8, x0
00000000006c3224	ldr	x9, [x26, #0x240]
00000000006c3228	ldr	x0, [x26, #0x238]
00000000006c322c	b	0x6c3234
00000000006c3230	mov	x8, #0x0
00000000006c3234	add	x10, x8, x21, lsl #2
00000000006c3238	add	x8, x8, x1, lsl #2
00000000006c323c	mov	x11, x10
00000000006c3240	str	w20, [x11], #0x4
00000000006c3244	cmp	x9, x0
00000000006c3248	b.eq	0x6c3258
00000000006c324c	ldr	w12, [x9, #-0x4]!
00000000006c3250	str	w12, [x10, #-0x4]!
00000000006c3254	b	0x6c3244
00000000006c3258	str	x10, [x26, #0x238]
00000000006c325c	str	x11, [x26, #0x240]
00000000006c3260	str	x8, [x26, #0x248]
00000000006c3264	cbz	x0, 0x6c326c
00000000006c3268	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c326c	mov	x0, x23
00000000006c3270	mov	x1, x20
00000000006c3274	mov	w2, #0x1
00000000006c3278	bl	__ZN5ccSet6SetMemEib
00000000006c327c	add	x0, x26, #0x50
00000000006c3280	str	x0, [sp, #0x40]
00000000006c3284	mov	x1, x20
00000000006c3288	bl	__ZNK5ccSet5IsMemEi
00000000006c328c	tbnz	w0, #0x0, 0x6c3730
00000000006c3290	mov	x19, #0x1b3
00000000006c3294	movk	x19, #0x100, lsl #32
00000000006c3298	add	x22, x26, #0x108
00000000006c329c	sxtw	x21, w20
00000000006c32a0	ldr	x8, [x26, #0xd8]
00000000006c32a4	ldr	x1, [x8, w20, sxtw #3]
00000000006c32a8	mov	x0, x22
00000000006c32ac	bl	__ZN6csHashlsEy
00000000006c32b0	ldr	x8, [x26, #0xa8]
00000000006c32b4	ldr	w8, [x8, w20, sxtw #2]
00000000006c32b8	ldr	x9, [x26, #0x110]
00000000006c32bc	eor	x9, x9, x8, lsr #24
00000000006c32c0	mul	x9, x9, x19
00000000006c32c4	ubfx	x10, x8, #16, #8
00000000006c32c8	eor	x9, x9, x10
00000000006c32cc	mul	x9, x9, x19
00000000006c32d0	ubfx	x10, x8, #8, #8
00000000006c32d4	eor	x9, x9, x10
00000000006c32d8	mul	x9, x9, x19
00000000006c32dc	and	x8, x8, #0xff
00000000006c32e0	eor	x8, x9, x8
00000000006c32e4	mul	x8, x8, x19
00000000006c32e8	str	x8, [x26, #0x110]
00000000006c32ec	ldr	x8, [x26, #0x4e8]
00000000006c32f0	add	x8, x8, #0x1
00000000006c32f4	str	x8, [x26, #0x4e8]
00000000006c32f8	cmp	x8, #0x3ff
00000000006c32fc	b.hi	0x6c34f0
00000000006c3300	ldr	x0, [x26]
00000000006c3304	mov	w1, #0x20
00000000006c3308	mov	w2, #0x10
00000000006c330c	mov	w3, #0x0
00000000006c3310	mov	x4, #0x0
00000000006c3314	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006c3318	ldr	x8, [x0, #0x38]
00000000006c331c	mov	w9, #0x38
00000000006c3320	smull	x9, w21, w9
00000000006c3324	ldr	w27, [x8, x9]
00000000006c3328	cmp	w27, #0x1
00000000006c332c	str	x21, [sp, #0x38]
00000000006c3330	str	x22, [sp, #0x8]
00000000006c3334	b.lt	0x6c34fc
00000000006c3338	mov	x25, x0
00000000006c333c	stp	x23, x27, [sp, #0x18]
00000000006c3340	mov	x24, #0x0
00000000006c3344	mov	x20, #0x0
00000000006c3348	mov	x23, #0x0
00000000006c334c	mov	x19, #0x0
00000000006c3350	add	x22, x26, #0x338
00000000006c3354	add	x8, x26, #0x390
00000000006c3358	stp	x0, x8, [sp, #0x28]
00000000006c335c	str	x26, [sp, #0x10]
00000000006c3360	ldr	x8, [x25, #0x38]
00000000006c3364	mov	w9, #0x38
00000000006c3368	smaddl	x8, w21, w9, x8
00000000006c336c	ldr	x8, [x8, #0x30]
00000000006c3370	ldr	w28, [x8, x24, lsl #2]
00000000006c3374	mov	x0, x22
00000000006c3378	mov	x1, x28
00000000006c337c	bl	__ZNK5ccSet5IsMemEi
00000000006c3380	tbnz	w0, #0x0, 0x6c34e0
00000000006c3384	str	x19, [sp, #0x48]
00000000006c3388	mov	x19, x22
00000000006c338c	ldr	x8, [x25, #0x38]
00000000006c3390	mov	w9, #0x38
00000000006c3394	smaddl	x8, w21, w9, x8
00000000006c3398	ldr	x8, [x8, #0x28]
00000000006c339c	ldr	w21, [x8, x24, lsl #2]
00000000006c33a0	ldr	x0, [sp, #0x30]
00000000006c33a4	mov	x1, x28
00000000006c33a8	bl	__ZNK5ccSet5IsMemEi
00000000006c33ac	mov	x22, x0
00000000006c33b0	cbz	w0, 0x6c33c4
00000000006c33b4	ldr	x0, [sp, #0x18]
00000000006c33b8	mov	x1, x21
00000000006c33bc	bl	__ZNK5ccSet5IsMemEi
00000000006c33c0	b	0x6c33c8
00000000006c33c4	mov	w0, #0x0
00000000006c33c8	sxtw	x8, w21
00000000006c33cc	ldr	x9, [x26, #0xa8]
00000000006c33d0	ldr	w25, [x9, x8, lsl #2]
00000000006c33d4	and	w27, w22, w0
00000000006c33d8	cmp	x23, x20
00000000006c33dc	b.hs	0x6c3404
00000000006c33e0	stp	w21, w28, [x23]
00000000006c33e4	str	w25, [x23, #0x8]
00000000006c33e8	strb	w22, [x23, #0xc]
00000000006c33ec	strb	w27, [x23, #0xd]
00000000006c33f0	ldr	x21, [sp, #0x38]
00000000006c33f4	ldp	x27, x25, [sp, #0x20]
00000000006c33f8	mov	x22, x19
00000000006c33fc	ldr	x19, [sp, #0x48]
00000000006c3400	b	0x6c34dc
00000000006c3404	ldr	x10, [sp, #0x48]
00000000006c3408	sub	x8, x23, x10
00000000006c340c	asr	x26, x8, #4
00000000006c3410	add	x8, x26, #0x1
00000000006c3414	lsr	x9, x8, #60
00000000006c3418	cbnz	x9, 0x6c3750
00000000006c341c	sub	x9, x20, x10
00000000006c3420	asr	x10, x9, #3
00000000006c3424	cmp	x10, x8
00000000006c3428	csel	x8, x10, x8, hi
00000000006c342c	mov	x10, #0x7ffffffffffffff0
00000000006c3430	cmp	x9, x10
00000000006c3434	mov	x9, #0xfffffffffffffff
00000000006c3438	csel	x20, x8, x9, lo
00000000006c343c	cbz	x20, 0x6c3454
00000000006c3440	lsr	x8, x20, #60
00000000006c3444	cbnz	x8, 0x6c3768
00000000006c3448	lsl	x0, x20, #4
00000000006c344c	bl	0x889298 ; symbol stub for: __Znwm
00000000006c3450	b	0x6c3458
00000000006c3454	mov	x0, #0x0
00000000006c3458	add	x26, x0, x26, lsl #4
00000000006c345c	stp	w21, w28, [x26]
00000000006c3460	str	w25, [x26, #0x8]
00000000006c3464	strb	w22, [x26, #0xc]
00000000006c3468	strb	w27, [x26, #0xd]
00000000006c346c	ldr	x8, [sp, #0x48]
00000000006c3470	cmp	x23, x8
00000000006c3474	b.eq	0x6c34b0
00000000006c3478	mov	x8, x26
00000000006c347c	ldr	x21, [sp, #0x38]
00000000006c3480	ldp	x27, x25, [sp, #0x20]
00000000006c3484	mov	x22, x19
00000000006c3488	ldr	x11, [sp, #0x48]
00000000006c348c	ldr	x9, [x23, #-0x10]!
00000000006c3490	ldur	x10, [x23, #0x6]
00000000006c3494	str	x9, [x8, #-0x10]!
00000000006c3498	stur	x10, [x8, #0x6]
00000000006c349c	cmp	x23, x11
00000000006c34a0	b.ne	0x6c348c
00000000006c34a4	mov	x23, x11
00000000006c34a8	mov	x19, x8
00000000006c34ac	b	0x6c34c4
00000000006c34b0	mov	x8, x26
00000000006c34b4	ldr	x21, [sp, #0x38]
00000000006c34b8	ldp	x27, x25, [sp, #0x20]
00000000006c34bc	mov	x22, x19
00000000006c34c0	mov	x19, x26
00000000006c34c4	add	x20, x0, x20, lsl #4
00000000006c34c8	cbz	x23, 0x6c34d4
00000000006c34cc	mov	x0, x23
00000000006c34d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c34d4	mov	x23, x26
00000000006c34d8	ldr	x26, [sp, #0x10]
00000000006c34dc	add	x23, x23, #0x10
00000000006c34e0	add	x24, x24, #0x1
00000000006c34e4	cmp	x24, x27
00000000006c34e8	b.ne	0x6c3360
00000000006c34ec	b	0x6c3504
00000000006c34f0	mov	w8, #0x1
00000000006c34f4	strb	w8, [x26, #0x4f0]
00000000006c34f8	b	0x6c36d0
00000000006c34fc	mov	x23, #0x0
00000000006c3500	mov	x19, #0x0
00000000006c3504	subs	x8, x23, x19
00000000006c3508	asr	x8, x8, #4
00000000006c350c	clz	x8, x8
00000000006c3510	mov	w9, #0x7e
00000000006c3514	sub	x8, x9, x8, lsl #1
00000000006c3518	cmp	x23, x19
00000000006c351c	csel	x2, xzr, x8, eq
00000000006c3520	mov	x0, x19
00000000006c3524	mov	x1, x23
00000000006c3528	mov	w3, #0x1
00000000006c352c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
00000000006c3530	cmp	x23, x19
00000000006c3534	b.eq	0x6c36bc
00000000006c3538	add	x25, x26, #0x338
00000000006c353c	add	x22, x26, #0x268
00000000006c3540	add	x24, x26, #0x278
00000000006c3544	mov	x28, #0x3fffffffffffffff
00000000006c3548	mov	x20, x19
00000000006c354c	ldr	w27, [x20, #0x4]
00000000006c3550	mov	x0, x25
00000000006c3554	mov	x1, x27
00000000006c3558	bl	__ZNK5ccSet5IsMemEi
00000000006c355c	tbnz	w0, #0x0, 0x6c36b0
00000000006c3560	ldr	x9, [x26, #0x270]
00000000006c3564	ldr	x8, [x26, #0x278]
00000000006c3568	cmp	x9, x8
00000000006c356c	b.eq	0x6c357c
; ... (truncated 145 instructions)
```

### `ccNautyCanonicalizer::AddEnhancedStereoInformationToSignature()`

- **符号原名**：`__ZN20ccNautyCanonicalizer39AddEnhancedStereoInformationToSignatureEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：380 行

```asm
00000000006c2554	sub	sp, sp, #0xd0
00000000006c2558	stp	x28, x27, [sp, #0x70]
00000000006c255c	stp	x26, x25, [sp, #0x80]
00000000006c2560	stp	x24, x23, [sp, #0x90]
00000000006c2564	stp	x22, x21, [sp, #0xa0]
00000000006c2568	stp	x20, x19, [sp, #0xb0]
00000000006c256c	stp	x29, x30, [sp, #0xc0]
00000000006c2570	add	x29, sp, #0xc0
00000000006c2574	mov	x19, x0
00000000006c2578	add	x8, sp, #0x48
00000000006c257c	add	x8, x8, #0x8
00000000006c2580	stp	xzr, xzr, [sp, #0x50]
00000000006c2584	stp	xzr, x8, [sp, #0x40]
00000000006c2588	add	x8, sp, #0x30
00000000006c258c	add	x8, x8, #0x8
00000000006c2590	stp	x8, xzr, [sp, #0x30]
00000000006c2594	ldr	x0, [x0, #0x8]
00000000006c2598	bl	__ZNK10ccMolecule9GetStereoEv
00000000006c259c	mov	x21, x0
00000000006c25a0	ldr	x0, [x19]
00000000006c25a4	ldr	x8, [x0]
00000000006c25a8	ldr	x8, [x8, #0x130]
00000000006c25ac	blr	x8
00000000006c25b0	mov	x20, x0
00000000006c25b4	str	wzr, [sp]
00000000006c25b8	cmp	w0, #0x1
00000000006c25bc	b.lt	0x6c278c
00000000006c25c0	mov	w25, #0x0
00000000006c25c4	mov	w24, #0x0
00000000006c25c8	mov	w1, #0x0
00000000006c25cc	add	x21, x21, #0x38
00000000006c25d0	add	x26, x19, #0x2d0
00000000006c25d4	sub	x27, x29, #0x58
00000000006c25d8	adrp	x22, 738 ; 0x9a4000
00000000006c25dc	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c25e0	ldr	x0, [x19]
00000000006c25e4	ldr	x8, [x0]
00000000006c25e8	ldr	x8, [x8, #0x190]
00000000006c25ec	blr	x8
00000000006c25f0	mov	x23, x0
00000000006c25f4	ldr	w1, [sp]
00000000006c25f8	mov	x0, x21
00000000006c25fc	bl	__ZNK5ccSet5IsMemEi
00000000006c2600	cbz	w0, 0x6c2774
00000000006c2604	ldr	w8, [x23, #0x40]
00000000006c2608	cmp	w8, #0x4
00000000006c260c	b.eq	0x6c26c8
00000000006c2610	cmp	w8, #0x3
00000000006c2614	b.ne	0x6c2774
00000000006c2618	ldr	w8, [x23, #0x44]
00000000006c261c	stur	w8, [x29, #-0x58]
00000000006c2620	str	x27, [sp, #0x18]
00000000006c2624	add	x0, sp, #0x48
00000000006c2628	sub	x1, x29, #0x58
00000000006c262c	add	x3, sp, #0x18
00000000006c2630	add	x4, sp, #0x60
00000000006c2634	mov	x2, x22
00000000006c2638	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000006c263c	add	x0, x0, #0x28
00000000006c2640	mov	x1, sp
00000000006c2644	mov	x2, sp
00000000006c2648	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006c264c	ldr	x9, [x26]
00000000006c2650	cbz	x9, 0x6c26c0
00000000006c2654	ldr	w8, [sp]
00000000006c2658	mov	x28, x26
00000000006c265c	ldr	w10, [x9, #0x1c]
00000000006c2660	add	x11, x9, #0x8
00000000006c2664	cmp	w10, w8
00000000006c2668	csel	x10, x11, x9, lt
00000000006c266c	csel	x28, x28, x9, lt
00000000006c2670	ldr	x9, [x10]
00000000006c2674	cbnz	x9, 0x6c265c
00000000006c2678	cmp	x28, x26
00000000006c267c	b.eq	0x6c26c0
00000000006c2680	ldr	w9, [x28, #0x1c]
00000000006c2684	cmp	w8, w9
00000000006c2688	b.lt	0x6c26c0
00000000006c268c	ldr	w8, [x23, #0x44]
00000000006c2690	stur	w8, [x29, #-0x58]
00000000006c2694	str	x27, [sp, #0x18]
00000000006c2698	add	x0, sp, #0x48
00000000006c269c	sub	x1, x29, #0x58
00000000006c26a0	add	x3, sp, #0x18
00000000006c26a4	add	x4, sp, #0x60
00000000006c26a8	mov	x2, x22
00000000006c26ac	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000006c26b0	add	x0, x0, #0x28
00000000006c26b4	add	x1, x28, #0x20
00000000006c26b8	mov	x2, x1
00000000006c26bc	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006c26c0	add	w25, w25, #0x1
00000000006c26c4	b	0x6c2774
00000000006c26c8	ldr	w8, [x23, #0x44]
00000000006c26cc	stur	w8, [x29, #-0x58]
00000000006c26d0	str	x27, [sp, #0x18]
00000000006c26d4	add	x0, sp, #0x30
00000000006c26d8	sub	x1, x29, #0x58
00000000006c26dc	add	x3, sp, #0x18
00000000006c26e0	add	x4, sp, #0x60
00000000006c26e4	mov	x2, x22
00000000006c26e8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000006c26ec	add	x0, x0, #0x28
00000000006c26f0	mov	x1, sp
00000000006c26f4	mov	x2, sp
00000000006c26f8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006c26fc	ldr	x9, [x26]
00000000006c2700	cbz	x9, 0x6c2770
00000000006c2704	ldr	w8, [sp]
00000000006c2708	mov	x28, x26
00000000006c270c	ldr	w10, [x9, #0x1c]
00000000006c2710	add	x11, x9, #0x8
00000000006c2714	cmp	w10, w8
00000000006c2718	csel	x10, x11, x9, lt
00000000006c271c	csel	x28, x28, x9, lt
00000000006c2720	ldr	x9, [x10]
00000000006c2724	cbnz	x9, 0x6c270c
00000000006c2728	cmp	x28, x26
00000000006c272c	b.eq	0x6c2770
00000000006c2730	ldr	w9, [x28, #0x1c]
00000000006c2734	cmp	w8, w9
00000000006c2738	b.lt	0x6c2770
00000000006c273c	ldr	w8, [x23, #0x44]
00000000006c2740	stur	w8, [x29, #-0x58]
00000000006c2744	str	x27, [sp, #0x18]
00000000006c2748	add	x0, sp, #0x30
00000000006c274c	sub	x1, x29, #0x58
00000000006c2750	add	x3, sp, #0x18
00000000006c2754	add	x4, sp, #0x60
00000000006c2758	mov	x2, x22
00000000006c275c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000006c2760	add	x0, x0, #0x28
00000000006c2764	add	x1, x28, #0x20
00000000006c2768	mov	x2, x1
00000000006c276c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006c2770	add	w24, w24, #0x1
00000000006c2774	ldr	w8, [sp]
00000000006c2778	add	w1, w8, #0x1
00000000006c277c	str	w1, [sp]
00000000006c2780	cmp	w1, w20
00000000006c2784	b.lt	0x6c25e0
00000000006c2788	b	0x6c2794
00000000006c278c	mov	w24, #0x0
00000000006c2790	mov	w25, #0x0
00000000006c2794	orr	w8, w25, w24
00000000006c2798	cbz	w8, 0x6c2a9c
00000000006c279c	add	x8, sp, #0x18
00000000006c27a0	add	x1, sp, #0x48
00000000006c27a4	mov	x0, x19
00000000006c27a8	bl	__ZN20ccNautyCanonicalizer22CollectStereoGroupInfoERKNSt3__13mapIiNS0_3setIiNS0_4lessIiEENS0_9allocatorIiEEEES4_NS5_INS0_4pairIKiS7_EEEEEE
00000000006c27ac	mov	x8, sp
00000000006c27b0	add	x1, sp, #0x30
00000000006c27b4	mov	x0, x19
00000000006c27b8	bl	__ZN20ccNautyCanonicalizer22CollectStereoGroupInfoERKNSt3__13mapIiNS0_3setIiNS0_4lessIiEENS0_9allocatorIiEEEES4_NS5_INS0_4pairIKiS7_EEEEEE
00000000006c27bc	ldp	x0, x1, [sp, #0x18]
00000000006c27c0	subs	x8, x1, x0
00000000006c27c4	asr	x8, x8, #5
00000000006c27c8	clz	x8, x8
00000000006c27cc	mov	w9, #0x7e
00000000006c27d0	sub	x8, x9, x8, lsl #1
00000000006c27d4	cmp	x1, x0
00000000006c27d8	csel	x3, xzr, x8, eq
00000000006c27dc	add	x2, sp, #0x60
00000000006c27e0	mov	w4, #0x1
00000000006c27e4	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPNS_4pairINS_3setIiNS_4lessIiEENS_9allocatorIiEEEEiEELb0EEEvT1_SE_T0_NS_15iterator_traitsISE_E15difference_typeEb
00000000006c27e8	ldp	x0, x1, [sp]
00000000006c27ec	subs	x8, x1, x0
00000000006c27f0	asr	x8, x8, #5
00000000006c27f4	clz	x8, x8
00000000006c27f8	mov	w9, #0x7e
00000000006c27fc	sub	x8, x9, x8, lsl #1
00000000006c2800	cmp	x1, x0
00000000006c2804	csel	x3, xzr, x8, eq
00000000006c2808	add	x2, sp, #0x60
00000000006c280c	mov	w4, #0x1
00000000006c2810	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPNS_4pairINS_3setIiNS_4lessIiEENS_9allocatorIiEEEEiEELb0EEEvT1_SE_T0_NS_15iterator_traitsISE_E15difference_typeEb
00000000006c2814	mov	x8, #0x1b3
00000000006c2818	movk	x8, #0x100, lsl #32
00000000006c281c	lsr	w9, w25, #24
00000000006c2820	ldr	x10, [x19, #0x110]
00000000006c2824	eor	x9, x10, x9
00000000006c2828	mul	x9, x9, x8
00000000006c282c	ubfx	w10, w25, #16, #8
00000000006c2830	eor	x9, x9, x10
00000000006c2834	mul	x9, x9, x8
00000000006c2838	ubfx	w10, w25, #8, #8
00000000006c283c	eor	x9, x9, x10
00000000006c2840	mul	x9, x9, x8
00000000006c2844	and	w10, w25, #0xff
00000000006c2848	eor	x9, x9, x10
00000000006c284c	mul	x9, x9, x8
00000000006c2850	lsr	w10, w24, #24
00000000006c2854	eor	x9, x9, x10
00000000006c2858	mul	x9, x9, x8
00000000006c285c	ubfx	w10, w24, #16, #8
00000000006c2860	eor	x9, x9, x10
00000000006c2864	mul	x9, x9, x8
00000000006c2868	ubfx	w10, w24, #8, #8
00000000006c286c	eor	x9, x9, x10
00000000006c2870	mul	x9, x9, x8
00000000006c2874	and	w10, w24, #0xff
00000000006c2878	eor	x9, x9, x10
00000000006c287c	mul	x9, x9, x8
00000000006c2880	str	x9, [x19, #0x110]
00000000006c2884	ldp	x10, x11, [sp, #0x18]
00000000006c2888	cmp	x10, x11
00000000006c288c	b.eq	0x6c2980
00000000006c2890	mov	x12, x10
00000000006c2894	ldr	x13, [x12], #0x8
00000000006c2898	cmp	x13, x12
00000000006c289c	b.eq	0x6c290c
00000000006c28a0	ldr	x15, [x13, #0x8]
00000000006c28a4	mov	x16, x13
00000000006c28a8	cbz	x15, 0x6c28bc
00000000006c28ac	mov	x14, x15
00000000006c28b0	ldr	x15, [x15]
00000000006c28b4	cbnz	x15, 0x6c28ac
00000000006c28b8	b	0x6c28d0
00000000006c28bc	ldr	x14, [x16, #0x10]
00000000006c28c0	ldr	x15, [x14]
00000000006c28c4	cmp	x15, x16
00000000006c28c8	mov	x16, x14
00000000006c28cc	b.ne	0x6c28bc
00000000006c28d0	ldr	w13, [x13, #0x1c]
00000000006c28d4	eor	x9, x9, x13, lsr #24
00000000006c28d8	mul	x9, x9, x8
00000000006c28dc	ubfx	x15, x13, #16, #8
00000000006c28e0	eor	x9, x9, x15
00000000006c28e4	mul	x9, x9, x8
00000000006c28e8	ubfx	x15, x13, #8, #8
00000000006c28ec	eor	x9, x9, x15
00000000006c28f0	mul	x9, x9, x8
00000000006c28f4	and	x13, x13, #0xff
00000000006c28f8	eor	x9, x9, x13
00000000006c28fc	mul	x9, x9, x8
00000000006c2900	mov	x13, x14
00000000006c2904	cmp	x14, x12
00000000006c2908	b.ne	0x6c28a0
00000000006c290c	lsr	w12, w20, #24
00000000006c2910	eor	x9, x9, x12
00000000006c2914	mul	x9, x9, x8
00000000006c2918	ubfx	w12, w20, #16, #8
00000000006c291c	eor	x9, x9, x12
00000000006c2920	mul	x9, x9, x8
00000000006c2924	ubfx	w12, w20, #8, #8
00000000006c2928	eor	x9, x9, x12
00000000006c292c	mul	x9, x9, x8
00000000006c2930	and	w12, w20, #0xff
00000000006c2934	eor	x9, x9, x12
00000000006c2938	mul	x9, x9, x8
; ... (truncated 130 instructions)
```

### `ccNautyCanonicalizer::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK20ccNautyCanonicalizer4DumpERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：298 行

```asm
00000000006c3bb0	sub	sp, sp, #0xb0
00000000006c3bb4	stp	x24, x23, [sp, #0x70]
00000000006c3bb8	stp	x22, x21, [sp, #0x80]
00000000006c3bbc	stp	x20, x19, [sp, #0x90]
00000000006c3bc0	stp	x29, x30, [sp, #0xa0]
00000000006c3bc4	add	x29, sp, #0xa0
00000000006c3bc8	mov	x19, x1
00000000006c3bcc	mov	x20, x0
00000000006c3bd0	adrp	x1, 633 ; 0x93c000
00000000006c3bd4	add	x1, x1, #0xd0e ; literal pool for: "origAtomRank:\t"
00000000006c3bd8	mov	x0, x19
00000000006c3bdc	mov	w2, #0xe
00000000006c3be0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c3be4	stp	xzr, xzr, [sp, #0x58]
00000000006c3be8	str	xzr, [sp, #0x50]
00000000006c3bec	ldp	x1, x2, [x20, #0xa8]
00000000006c3bf0	sub	x8, x2, x1
00000000006c3bf4	asr	x3, x8, #2
00000000006c3bf8	add	x0, sp, #0x50
00000000006c3bfc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006c3c00	ldp	x8, x9, [sp, #0x50]
00000000006c3c04	cmp	x9, x8
00000000006c3c08	b.eq	0x6c3c44
00000000006c3c0c	mov	x22, #0x0
00000000006c3c10	adrp	x21, 594 ; 0x915000
00000000006c3c14	add	x21, x21, #0x8d3 ; literal pool for: ", "
00000000006c3c18	ldr	w1, [x8, x22, lsl #2]
00000000006c3c1c	mov	x0, x19
00000000006c3c20	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000006c3c24	mov	x1, x21
00000000006c3c28	mov	w2, #0x2
00000000006c3c2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c3c30	add	x22, x22, #0x1
00000000006c3c34	ldp	x8, x9, [sp, #0x50]
00000000006c3c38	sub	x9, x9, x8
00000000006c3c3c	cmp	x22, x9, asr #2
00000000006c3c40	b.lo	0x6c3c18
00000000006c3c44	ldr	x8, [x19]
00000000006c3c48	ldur	x8, [x8, #-0x18]
00000000006c3c4c	add	x0, x19, x8
00000000006c3c50	add	x8, sp, #0x20
00000000006c3c54	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006c3c58	adrp	x1, 737 ; 0x9a4000
00000000006c3c5c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006c3c60	add	x0, sp, #0x20
00000000006c3c64	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006c3c68	ldr	x8, [x0]
00000000006c3c6c	ldr	x8, [x8, #0x38]
00000000006c3c70	mov	w1, #0xa
00000000006c3c74	blr	x8
00000000006c3c78	mov	x21, x0
00000000006c3c7c	add	x0, sp, #0x20
00000000006c3c80	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006c3c84	mov	x0, x19
00000000006c3c88	mov	x1, x21
00000000006c3c8c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006c3c90	mov	x0, x19
00000000006c3c94	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006c3c98	ldr	x0, [sp, #0x50]
00000000006c3c9c	cbz	x0, 0x6c3ca8
00000000006c3ca0	str	x0, [sp, #0x58]
00000000006c3ca4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c3ca8	adrp	x1, 633 ; 0x93c000
00000000006c3cac	add	x1, x1, #0xd1d ; literal pool for: "origAtomColor:\t"
00000000006c3cb0	mov	x0, x19
00000000006c3cb4	mov	w2, #0xf
00000000006c3cb8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c3cbc	stp	xzr, xzr, [sp, #0x40]
00000000006c3cc0	str	xzr, [sp, #0x38]
00000000006c3cc4	ldp	x1, x2, [x20, #0xd8]
00000000006c3cc8	sub	x8, x2, x1
00000000006c3ccc	asr	x3, x8, #3
00000000006c3cd0	add	x0, sp, #0x38
00000000006c3cd4	bl	__ZNSt3__16vectorIyNS_9allocatorIyEEE16__init_with_sizeB8ue170006IPyS5_EEvT_T0_m
00000000006c3cd8	ldp	x8, x9, [sp, #0x38]
00000000006c3cdc	cmp	x9, x8
00000000006c3ce0	b.eq	0x6c3d1c
00000000006c3ce4	mov	x22, #0x0
00000000006c3ce8	adrp	x21, 594 ; 0x915000
00000000006c3cec	add	x21, x21, #0x8d3 ; literal pool for: ", "
00000000006c3cf0	ldr	x1, [x8, x22, lsl #3]
00000000006c3cf4	mov	x0, x19
00000000006c3cf8	bl	0x888fd4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEy
00000000006c3cfc	mov	x1, x21
00000000006c3d00	mov	w2, #0x2
00000000006c3d04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c3d08	add	x22, x22, #0x1
00000000006c3d0c	ldp	x8, x9, [sp, #0x38]
00000000006c3d10	sub	x9, x9, x8
00000000006c3d14	cmp	x22, x9, asr #3
00000000006c3d18	b.lo	0x6c3cf0
00000000006c3d1c	ldr	x8, [x19]
00000000006c3d20	ldur	x8, [x8, #-0x18]
00000000006c3d24	add	x0, x19, x8
00000000006c3d28	add	x8, sp, #0x20
00000000006c3d2c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006c3d30	adrp	x1, 737 ; 0x9a4000
00000000006c3d34	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006c3d38	add	x0, sp, #0x20
00000000006c3d3c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006c3d40	ldr	x8, [x0]
00000000006c3d44	ldr	x8, [x8, #0x38]
00000000006c3d48	mov	w1, #0xa
00000000006c3d4c	blr	x8
00000000006c3d50	mov	x21, x0
00000000006c3d54	add	x0, sp, #0x20
00000000006c3d58	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006c3d5c	mov	x0, x19
00000000006c3d60	mov	x1, x21
00000000006c3d64	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006c3d68	mov	x0, x19
00000000006c3d6c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006c3d70	ldr	x0, [sp, #0x38]
00000000006c3d74	cbz	x0, 0x6c3d80
00000000006c3d78	str	x0, [sp, #0x40]
00000000006c3d7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c3d80	ldr	x0, [x20]
00000000006c3d84	ldr	x8, [x0]
00000000006c3d88	ldr	x8, [x8, #0x130]
00000000006c3d8c	blr	x8
00000000006c3d90	mov	x22, x0
00000000006c3d94	sxtw	x21, w22
00000000006c3d98	str	wzr, [sp, #0x8]
00000000006c3d9c	add	x0, sp, #0x20
00000000006c3da0	add	x2, sp, #0x8
00000000006c3da4	mov	x1, x21
00000000006c3da8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000006c3dac	cmp	w22, #0x1
00000000006c3db0	b.lt	0x6c3dd8
00000000006c3db4	mov	x8, #0x0
00000000006c3db8	ldr	x9, [x20, #0xa8]
00000000006c3dbc	ldr	x10, [sp, #0x20]
00000000006c3dc0	and	x11, x21, #0xffffffff
00000000006c3dc4	ldrsw	x12, [x9, x8, lsl #2]
00000000006c3dc8	str	w8, [x10, x12, lsl #2]
00000000006c3dcc	add	x8, x8, #0x1
00000000006c3dd0	cmp	x11, x8
00000000006c3dd4	b.ne	0x6c3dc4
00000000006c3dd8	adrp	x1, 633 ; 0x93c000
00000000006c3ddc	add	x1, x1, #0xd2d ; literal pool for: "Atoms in Order: "
00000000006c3de0	mov	x0, x19
00000000006c3de4	mov	w2, #0x10
00000000006c3de8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c3dec	cmp	w21, #0x1
00000000006c3df0	b.lt	0x6c3e30
00000000006c3df4	mov	x23, #0x0
00000000006c3df8	and	x8, x21, #0xffffffff
00000000006c3dfc	lsl	x24, x8, #2
00000000006c3e00	adrp	x22, 594 ; 0x915000
00000000006c3e04	add	x22, x22, #0x8d3 ; literal pool for: ", "
00000000006c3e08	ldr	x8, [sp, #0x20]
00000000006c3e0c	ldr	w1, [x8, x23]
00000000006c3e10	mov	x0, x19
00000000006c3e14	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000006c3e18	mov	x1, x22
00000000006c3e1c	mov	w2, #0x2
00000000006c3e20	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c3e24	add	x23, x23, #0x4
00000000006c3e28	cmp	x24, x23
00000000006c3e2c	b.ne	0x6c3e08
00000000006c3e30	ldr	x8, [x19]
00000000006c3e34	ldur	x8, [x8, #-0x18]
00000000006c3e38	add	x0, x19, x8
00000000006c3e3c	add	x8, sp, #0x8
00000000006c3e40	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006c3e44	adrp	x1, 737 ; 0x9a4000
00000000006c3e48	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006c3e4c	add	x0, sp, #0x8
00000000006c3e50	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006c3e54	ldr	x8, [x0]
00000000006c3e58	ldr	x8, [x8, #0x38]
00000000006c3e5c	mov	w1, #0xa
00000000006c3e60	blr	x8
00000000006c3e64	mov	x22, x0
00000000006c3e68	add	x0, sp, #0x8
00000000006c3e6c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006c3e70	mov	x0, x19
00000000006c3e74	mov	x1, x22
00000000006c3e78	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006c3e7c	mov	x0, x19
00000000006c3e80	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006c3e84	stur	xzr, [x29, #-0x38]
00000000006c3e88	add	x0, sp, #0x8
00000000006c3e8c	sub	x2, x29, #0x38
00000000006c3e90	mov	x1, x21
00000000006c3e94	bl	__ZNSt3__16vectorIyNS_9allocatorIyEEEC2EmRKy
00000000006c3e98	cmp	w21, #0x1
00000000006c3e9c	b.lt	0x6c3ec4
00000000006c3ea0	ldr	x8, [sp, #0x20]
00000000006c3ea4	ldr	x9, [x20, #0xd8]
00000000006c3ea8	and	x10, x21, #0xffffffff
00000000006c3eac	ldr	x11, [sp, #0x8]
00000000006c3eb0	ldrsw	x12, [x8], #0x4
00000000006c3eb4	ldr	x12, [x9, x12, lsl #3]
00000000006c3eb8	str	x12, [x11], #0x8
00000000006c3ebc	subs	x10, x10, #0x1
00000000006c3ec0	b.ne	0x6c3eb0
00000000006c3ec4	adrp	x1, 633 ; 0x93c000
00000000006c3ec8	add	x1, x1, #0xd3e ; literal pool for: "Colors in Order: "
00000000006c3ecc	mov	x0, x19
00000000006c3ed0	mov	w2, #0x11
00000000006c3ed4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c3ed8	cmp	w21, #0x1
00000000006c3edc	b.lt	0x6c3f1c
00000000006c3ee0	mov	x22, #0x0
00000000006c3ee4	and	x8, x21, #0xffffffff
00000000006c3ee8	lsl	x21, x8, #3
00000000006c3eec	adrp	x20, 594 ; 0x915000
00000000006c3ef0	add	x20, x20, #0x8d3 ; literal pool for: ", "
00000000006c3ef4	ldr	x8, [sp, #0x8]
00000000006c3ef8	ldr	x1, [x8, x22]
00000000006c3efc	mov	x0, x19
00000000006c3f00	bl	0x888fd4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEy
00000000006c3f04	mov	x1, x20
00000000006c3f08	mov	w2, #0x2
00000000006c3f0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c3f10	add	x22, x22, #0x8
00000000006c3f14	cmp	x21, x22
00000000006c3f18	b.ne	0x6c3ef4
00000000006c3f1c	ldr	x8, [x19]
00000000006c3f20	ldur	x8, [x8, #-0x18]
00000000006c3f24	add	x0, x19, x8
00000000006c3f28	sub	x8, x29, #0x38
00000000006c3f2c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006c3f30	adrp	x1, 737 ; 0x9a4000
00000000006c3f34	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006c3f38	sub	x0, x29, #0x38
00000000006c3f3c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006c3f40	ldr	x8, [x0]
00000000006c3f44	ldr	x8, [x8, #0x38]
00000000006c3f48	mov	w1, #0xa
00000000006c3f4c	blr	x8
00000000006c3f50	mov	x20, x0
00000000006c3f54	sub	x0, x29, #0x38
00000000006c3f58	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006c3f5c	mov	x0, x19
00000000006c3f60	mov	x1, x20
00000000006c3f64	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006c3f68	mov	x0, x19
00000000006c3f6c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006c3f70	ldr	x0, [sp, #0x8]
00000000006c3f74	cbz	x0, 0x6c3f80
00000000006c3f78	str	x0, [sp, #0x10]
00000000006c3f7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c3f80	ldr	x0, [sp, #0x20]
00000000006c3f84	cbz	x0, 0x6c3f90
00000000006c3f88	str	x0, [sp, #0x28]
00000000006c3f8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c3f90	ldp	x29, x30, [sp, #0xa0]
00000000006c3f94	ldp	x20, x19, [sp, #0x90]
; ... (truncated 48 instructions)
```

### `ccNautyCanonicalizer::CreateStereoInfo()`

- **符号原名**：`__ZN20ccNautyCanonicalizer16CreateStereoInfoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：255 行

```asm
00000000006c0fc8	stp	x28, x27, [sp, #-0x60]!
00000000006c0fcc	stp	x26, x25, [sp, #0x10]
00000000006c0fd0	stp	x24, x23, [sp, #0x20]
00000000006c0fd4	stp	x22, x21, [sp, #0x30]
00000000006c0fd8	stp	x20, x19, [sp, #0x40]
00000000006c0fdc	stp	x29, x30, [sp, #0x50]
00000000006c0fe0	add	x29, sp, #0x50
00000000006c0fe4	sub	sp, sp, #0x1b0
00000000006c0fe8	mov	x19, x0
00000000006c0fec	ldr	x0, [x0]
00000000006c0ff0	mov	w1, #0x0
00000000006c0ff4	bl	__ZNK10ccMolecule5CloneEj
00000000006c0ff8	ldr	x8, [x19, #0x8]
00000000006c0ffc	str	x0, [x19, #0x8]
00000000006c1000	cbz	x8, 0x6c1018
00000000006c1004	ldr	x9, [x8]
00000000006c1008	ldr	x9, [x9, #0x8]
00000000006c100c	mov	x0, x8
00000000006c1010	blr	x9
00000000006c1014	ldr	x0, [x19, #0x8]
00000000006c1018	bl	__ZN10ccMolecule20RemoveEnhancedStereoEv
00000000006c101c	ldr	x0, [x19, #0x8]
00000000006c1020	bl	__ZNK10ccMolecule9GetStereoEv
00000000006c1024	mov	x22, x0
00000000006c1028	add	x21, x0, #0x38
00000000006c102c	add	x20, x0, #0x1c8
00000000006c1030	ldr	w0, [x0, #0x8c]
00000000006c1034	tbnz	w0, #0x1f, 0x6c1040
00000000006c1038	cbnz	w0, 0x6c1070
00000000006c103c	b	0x6c1050
00000000006c1040	mov	x0, x21
00000000006c1044	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006c1048	str	w0, [x22, #0x8c]
00000000006c104c	cbnz	w0, 0x6c1070
00000000006c1050	ldr	w0, [x22, #0x21c]
00000000006c1054	tbnz	w0, #0x1f, 0x6c1060
00000000006c1058	cbnz	w0, 0x6c1070
00000000006c105c	b	0x6c137c
00000000006c1060	mov	x0, x20
00000000006c1064	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006c1068	str	w0, [x22, #0x21c]
00000000006c106c	cbz	w0, 0x6c137c
00000000006c1070	ldr	x0, [x19, #0x8]
00000000006c1074	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000006c1078	str	x0, [sp, #0x8]
00000000006c107c	add	x22, x0, #0x860
00000000006c1080	mov	x0, x22
00000000006c1084	mov	w1, #-0x1
00000000006c1088	bl	__ZNK5ccSet7NextMemEi
00000000006c108c	stur	w0, [x29, #-0x70]
00000000006c1090	cmn	w0, #0x1
00000000006c1094	b.eq	0x6c1130
00000000006c1098	mov	x24, x0
00000000006c109c	add	x25, x19, #0x2c8
00000000006c10a0	sub	x27, x29, #0x60
00000000006c10a4	adrp	x26, 739 ; 0x9a4000
00000000006c10a8	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c10ac	sub	x28, x29, #0x78
00000000006c10b0	ldr	x0, [x19, #0x8]
00000000006c10b4	ldr	x8, [x0]
00000000006c10b8	ldr	x8, [x8, #0x1a0]
00000000006c10bc	mov	x1, x24
00000000006c10c0	blr	x8
00000000006c10c4	ldp	w8, w23, [x0, #0x14]
00000000006c10c8	stur	w8, [x29, #-0x60]
00000000006c10cc	stur	w23, [x29, #-0x78]
00000000006c10d0	str	x27, [sp, #0x10]
00000000006c10d4	sub	x1, x29, #0x60
00000000006c10d8	add	x3, sp, #0x10
00000000006c10dc	sub	x4, x29, #0x68
00000000006c10e0	mov	x0, x25
00000000006c10e4	mov	x2, x26
00000000006c10e8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c10ec	str	w23, [x0, #0x20]
00000000006c10f0	ldur	w23, [x29, #-0x60]
00000000006c10f4	str	x28, [sp, #0x10]
00000000006c10f8	sub	x1, x29, #0x78
00000000006c10fc	add	x3, sp, #0x10
00000000006c1100	sub	x4, x29, #0x68
00000000006c1104	mov	x0, x25
00000000006c1108	mov	x2, x26
00000000006c110c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c1110	str	w23, [x0, #0x20]
00000000006c1114	mov	x0, x22
00000000006c1118	mov	x1, x24
00000000006c111c	bl	__ZNK5ccSet7NextMemEi
00000000006c1120	mov	x24, x0
00000000006c1124	stur	w0, [x29, #-0x70]
00000000006c1128	cmn	w0, #0x1
00000000006c112c	b.ne	0x6c10b0
00000000006c1130	ldr	x0, [x19, #0x8]
00000000006c1134	bl	__ZN2cs10HasGStereoEPK10ccMolecule
00000000006c1138	mov	x22, x0
00000000006c113c	ldr	x0, [x19, #0x8]
00000000006c1140	bl	__ZN2cs11HasNGStereoEPK10ccMolecule
00000000006c1144	str	w0, [sp, #0x4]
00000000006c1148	ldr	x0, [x19, #0x8]
00000000006c114c	bl	__ZNK20ccMoleculeOrReaction14HasCoordinatesEv
00000000006c1150	str	w0, [sp]
00000000006c1154	ldr	x1, [x19, #0x8]
00000000006c1158	add	x0, sp, #0x10
00000000006c115c	mov	w2, #0x2
00000000006c1160	mov	w3, #0x1
00000000006c1164	mov	w4, #0x1
00000000006c1168	mov	w5, #0x1
00000000006c116c	bl	__ZN11ccStereoCIPC1ERK10ccMoleculeNS_29ccCIPCalculateUnspecifiedTypeEbbb
00000000006c1170	mov	x0, x21
00000000006c1174	mov	w1, #-0x1
00000000006c1178	bl	__ZNK5ccSet7NextMemEi
00000000006c117c	mov	x1, x0
00000000006c1180	ldr	x8, [sp, #0x8]
00000000006c1184	add	x23, x8, #0x3f8
00000000006c1188	add	x26, x19, #0x298
00000000006c118c	add	x24, x19, #0x2d0
00000000006c1190	sub	x25, x29, #0x6c
00000000006c1194	adrp	x27, 739 ; 0x9a4000
00000000006c1198	ldr	x27, [x27, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c119c	stur	w1, [x29, #-0x6c]
00000000006c11a0	cmn	w1, #0x1
00000000006c11a4	b.eq	0x6c12ac
00000000006c11a8	add	x0, sp, #0x10
00000000006c11ac	mov	w2, #0x1
00000000006c11b0	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000006c11b4	mov	x28, x0
00000000006c11b8	cmp	w0, #0x2
00000000006c11bc	b.lt	0x6c1298
00000000006c11c0	ldr	x0, [x19]
00000000006c11c4	ldur	w1, [x29, #-0x6c]
00000000006c11c8	ldr	x8, [x0]
00000000006c11cc	ldr	x8, [x8, #0x190]
00000000006c11d0	blr	x8
00000000006c11d4	mov	x1, x28
00000000006c11d8	bl	__ZN11ccStereoCIP23AdjustStereoCodeForAtomERK6ccAtom13ccCIPAtomType
00000000006c11dc	mov	x28, x0
00000000006c11e0	stur	x25, [x29, #-0x60]
00000000006c11e4	sub	x1, x29, #0x6c
00000000006c11e8	sub	x3, x29, #0x60
00000000006c11ec	sub	x4, x29, #0x78
00000000006c11f0	mov	x0, x26
00000000006c11f4	mov	x2, x27
00000000006c11f8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c11fc	str	w28, [x0, #0x20]
00000000006c1200	ldr	x9, [x24]
00000000006c1204	cbz	x9, 0x6c1298
00000000006c1208	ldur	w8, [x29, #-0x6c]
00000000006c120c	mov	x28, x24
00000000006c1210	ldr	w10, [x9, #0x1c]
00000000006c1214	add	x11, x9, #0x8
00000000006c1218	cmp	w10, w8
00000000006c121c	csel	x10, x11, x9, lt
00000000006c1220	csel	x28, x28, x9, lt
00000000006c1224	ldr	x9, [x10]
00000000006c1228	cbnz	x9, 0x6c1210
00000000006c122c	cmp	x28, x24
00000000006c1230	b.eq	0x6c1298
00000000006c1234	ldr	w9, [x28, #0x1c]
00000000006c1238	cmp	w8, w9
00000000006c123c	b.lt	0x6c1298
00000000006c1240	sub	x8, x29, #0x6c
00000000006c1244	mov	x25, x22
00000000006c1248	mov	x22, x23
00000000006c124c	stur	x8, [x29, #-0x60]
00000000006c1250	sub	x1, x29, #0x6c
00000000006c1254	sub	x3, x29, #0x60
00000000006c1258	sub	x4, x29, #0x78
00000000006c125c	mov	x0, x26
00000000006c1260	mov	x2, x27
00000000006c1264	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c1268	ldr	w23, [x0, #0x20]
00000000006c126c	add	x1, x28, #0x20
00000000006c1270	stur	x1, [x29, #-0x60]
00000000006c1274	sub	x3, x29, #0x60
00000000006c1278	sub	x4, x29, #0x78
00000000006c127c	mov	x0, x26
00000000006c1280	mov	x2, x27
00000000006c1284	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c1288	str	w23, [x0, #0x20]
00000000006c128c	mov	x23, x22
00000000006c1290	mov	x22, x25
00000000006c1294	sub	x25, x29, #0x6c
00000000006c1298	ldur	w1, [x29, #-0x6c]
00000000006c129c	mov	x0, x21
00000000006c12a0	bl	__ZNK5ccSet7NextMemEi
00000000006c12a4	mov	x1, x0
00000000006c12a8	b	0x6c119c
00000000006c12ac	mov	x0, x20
00000000006c12b0	bl	__ZNK5ccSet7NextMemEi
00000000006c12b4	mov	x1, x0
00000000006c12b8	ldp	w8, w9, [sp]
00000000006c12bc	eor	w8, w8, #0x1
00000000006c12c0	orr	w26, w9, w8
00000000006c12c4	add	x21, x19, #0x2b0
00000000006c12c8	sub	x27, x29, #0x70
00000000006c12cc	adrp	x24, 739 ; 0x9a4000
00000000006c12d0	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c12d4	stur	w1, [x29, #-0x70]
00000000006c12d8	cmn	w1, #0x1
00000000006c12dc	b.eq	0x6c1374
00000000006c12e0	add	x0, sp, #0x10
00000000006c12e4	mov	w2, #0x1
00000000006c12e8	bl	__ZNK11ccStereoCIP13GetBondStereoEib
00000000006c12ec	mov	x25, x0
00000000006c12f0	cmp	w0, #0x2
00000000006c12f4	b.lt	0x6c1360
00000000006c12f8	cmp	w25, #0x6
00000000006c12fc	b.eq	0x6c1360
00000000006c1300	cbz	w22, 0x6c1314
00000000006c1304	ldur	w1, [x29, #-0x70]
00000000006c1308	mov	x0, x23
00000000006c130c	bl	__ZNK5ccSet5IsMemEi
00000000006c1310	tbnz	w0, #0x0, 0x6c1360
00000000006c1314	cbz	w26, 0x6c1340
00000000006c1318	ldr	x0, [x19, #0x8]
00000000006c131c	ldur	w1, [x29, #-0x70]
00000000006c1320	ldr	x8, [x0]
00000000006c1324	ldr	x8, [x8, #0x1a0]
00000000006c1328	blr	x8
00000000006c132c	ldr	w8, [x0, #0x28]
00000000006c1330	ubfx	w8, w8, #12, #3
00000000006c1334	sub	w8, w8, #0x1
00000000006c1338	cmp	w8, #0x1
00000000006c133c	b.hi	0x6c1360
00000000006c1340	stur	x27, [x29, #-0x60]
00000000006c1344	sub	x1, x29, #0x70
00000000006c1348	sub	x3, x29, #0x60
00000000006c134c	sub	x4, x29, #0x78
00000000006c1350	mov	x0, x21
00000000006c1354	mov	x2, x24
00000000006c1358	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c135c	str	w25, [x0, #0x20]
00000000006c1360	ldur	w1, [x29, #-0x70]
00000000006c1364	mov	x0, x20
00000000006c1368	bl	__ZNK5ccSet7NextMemEi
00000000006c136c	mov	x1, x0
00000000006c1370	b	0x6c12d4
00000000006c1374	add	x0, sp, #0x10
00000000006c1378	bl	__ZN11ccStereoCIPD1Ev
00000000006c137c	add	sp, sp, #0x1b0
00000000006c1380	ldp	x29, x30, [sp, #0x50]
00000000006c1384	ldp	x20, x19, [sp, #0x40]
00000000006c1388	ldp	x22, x21, [sp, #0x30]
00000000006c138c	ldp	x24, x23, [sp, #0x20]
00000000006c1390	ldp	x26, x25, [sp, #0x10]
00000000006c1394	ldp	x28, x27, [sp], #0x60
00000000006c1398	ret
00000000006c139c	b	0x6c13b0
00000000006c13a0	b	0x6c13b0
00000000006c13a4	b	0x6c13b0
00000000006c13a8	b	0x6c13b0
00000000006c13ac	b	0x6c13b0
; ... (truncated 5 instructions)
```

### `ccNautyCanonicalizer::ComputeCanonicalOrderAndCode()`

- **符号原名**：`__ZN20ccNautyCanonicalizer28ComputeCanonicalOrderAndCodeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：254 行

```asm
00000000006c13c4	sub	sp, sp, #0x170
00000000006c13c8	stp	x28, x27, [sp, #0x120]
00000000006c13cc	stp	x24, x23, [sp, #0x130]
00000000006c13d0	stp	x22, x21, [sp, #0x140]
00000000006c13d4	stp	x20, x19, [sp, #0x150]
00000000006c13d8	stp	x29, x30, [sp, #0x160]
00000000006c13dc	add	x29, sp, #0x160
00000000006c13e0	mov	x20, x0
00000000006c13e4	bl	__ZN20ccNautyCanonicalizer30BuildAugmentedMoleculeForNautyEv
00000000006c13e8	add	x19, x20, #0x2e0
00000000006c13ec	ldr	x0, [x20]
00000000006c13f0	ldr	x8, [x0]
00000000006c13f4	ldr	x8, [x8, #0x130]
00000000006c13f8	blr	x8
00000000006c13fc	mov	x1, x0
00000000006c1400	mov	x0, x19
00000000006c1404	mov	w2, #0x0
00000000006c1408	mov	w3, #0x1
00000000006c140c	bl	__ZN5ccSet6ResizeEibb
00000000006c1410	add	x19, x20, #0x338
00000000006c1414	ldr	x0, [x20]
00000000006c1418	ldr	x8, [x0]
00000000006c141c	ldr	x8, [x8, #0x138]
00000000006c1420	blr	x8
00000000006c1424	mov	x1, x0
00000000006c1428	mov	x0, x19
00000000006c142c	mov	w2, #0x0
00000000006c1430	mov	w3, #0x1
00000000006c1434	bl	__ZN5ccSet6ResizeEibb
00000000006c1438	mov	x0, x20
00000000006c143c	bl	__ZN20ccNautyCanonicalizer22InitializeSparseGraphsEv
00000000006c1440	mov	x19, x0
00000000006c1444	add	x0, x0, #0x80
00000000006c1448	ldp	x1, x2, [x19, #0x48]
00000000006c144c	ldr	x3, [x19, #0x58]
00000000006c1450	add	x4, x20, #0x400
00000000006c1454	add	x5, x20, #0x488
00000000006c1458	add	x6, x19, #0xd0
00000000006c145c	bl	_sparsenauty
00000000006c1460	ldr	w8, [x20, #0x49c]
00000000006c1464	cbnz	w8, 0x6c1648
00000000006c1468	mov	x0, x19
00000000006c146c	bl	__ZN11ccNautyData8ResetPtnEv
00000000006c1470	ldr	x1, [x19, #0x48]
00000000006c1474	mov	x0, x20
00000000006c1478	bl	__ZN20ccNautyCanonicalizer31MapAugmentedToOriginalAtomRanksEPi
00000000006c147c	ldr	x23, [x19, #0x60]
00000000006c1480	add	x8, x19, #0x68
00000000006c1484	add	x0, x20, #0xf0
00000000006c1488	cmp	x0, x8
00000000006c148c	b.eq	0x6c14a0
00000000006c1490	ldp	x1, x2, [x19, #0x68]
00000000006c1494	sub	x8, x2, x1
00000000006c1498	asr	x3, x8, #2
00000000006c149c	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE18__assign_with_sizeB8ue170006IPjS5_EEvT_T0_l
00000000006c14a0	ldr	x0, [x20]
00000000006c14a4	ldr	x8, [x0]
00000000006c14a8	ldr	x8, [x8, #0x130]
00000000006c14ac	blr	x8
00000000006c14b0	mov	x21, x0
00000000006c14b4	ldr	x0, [x20, #0x18]
00000000006c14b8	ldr	x8, [x0]
00000000006c14bc	ldr	x8, [x8, #0x130]
00000000006c14c0	blr	x8
00000000006c14c4	mov	x22, x0
00000000006c14c8	ldr	x24, [x19, #0x48]
00000000006c14cc	sxtw	x1, w21
00000000006c14d0	add	x0, sp, #0x18
00000000006c14d4	bl	__ZNSt3__16vectorIyNS_9allocatorIyEEEC2Em
00000000006c14d8	cmp	w22, #0x1
00000000006c14dc	b.lt	0x6c150c
00000000006c14e0	ldr	x8, [sp, #0x18]
00000000006c14e4	mov	w9, w22
00000000006c14e8	ldrsw	x10, [x24]
00000000006c14ec	cmp	w10, w21
00000000006c14f0	b.ge	0x6c14fc
00000000006c14f4	ldr	x11, [x23]
00000000006c14f8	str	x11, [x8, x10, lsl #3]
00000000006c14fc	add	x23, x23, #0x8
00000000006c1500	add	x24, x24, #0x4
00000000006c1504	subs	x9, x9, #0x1
00000000006c1508	b.ne	0x6c14e8
00000000006c150c	mov	x21, x20
00000000006c1510	ldr	x0, [x21, #0xd8]!
00000000006c1514	cbz	x0, 0x6c1528
00000000006c1518	str	x0, [x20, #0xe0]
00000000006c151c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c1520	stp	xzr, xzr, [x21]
00000000006c1524	str	xzr, [x21, #0x10]
00000000006c1528	ldur	q0, [sp, #0x18]
00000000006c152c	stur	q0, [x20, #0xd8]
00000000006c1530	ldr	x8, [sp, #0x28]
00000000006c1534	str	x8, [x20, #0xe8]
00000000006c1538	mov	x0, x20
00000000006c153c	bl	__ZN20ccNautyCanonicalizer21VisitByCanonicalOrderEv
00000000006c1540	ldr	x0, [x20]
00000000006c1544	ldr	x8, [x0]
00000000006c1548	ldr	x8, [x8, #0x130]
00000000006c154c	blr	x8
00000000006c1550	add	x21, x20, #0x250
00000000006c1554	sxtw	x1, w0
00000000006c1558	adrp	x2, 681 ; 0x96a000
00000000006c155c	add	x2, x2, #0x1ec
00000000006c1560	mov	x0, x21
00000000006c1564	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000006c1568	ldr	x9, [x20, #0x240]
00000000006c156c	ldr	x8, [x20, #0x238]
00000000006c1570	sub	x11, x9, x8
00000000006c1574	lsr	x9, x11, #2
00000000006c1578	cmp	w9, #0x1
00000000006c157c	b.lt	0x6c15a0
00000000006c1580	mov	x9, #0x0
00000000006c1584	ldr	x10, [x21]
00000000006c1588	ubfx	x11, x11, #2, #32
00000000006c158c	ldrsw	x12, [x8, x9, lsl #2]
00000000006c1590	str	w9, [x10, x12, lsl #2]
00000000006c1594	add	x9, x9, #0x1
00000000006c1598	cmp	x11, x9
00000000006c159c	b.ne	0x6c158c
00000000006c15a0	ldr	x0, [x20]
00000000006c15a4	ldr	x8, [x0]
00000000006c15a8	ldr	x8, [x8, #0x138]
00000000006c15ac	blr	x8
00000000006c15b0	add	x21, x20, #0x280
00000000006c15b4	sxtw	x1, w0
00000000006c15b8	adrp	x2, 681 ; 0x96a000
00000000006c15bc	add	x2, x2, #0x1ec
00000000006c15c0	mov	x0, x21
00000000006c15c4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000006c15c8	ldr	x9, [x20, #0x270]
00000000006c15cc	ldr	x8, [x20, #0x268]
00000000006c15d0	sub	x11, x9, x8
00000000006c15d4	lsr	x9, x11, #2
00000000006c15d8	cmp	w9, #0x1
00000000006c15dc	b.lt	0x6c1600
00000000006c15e0	mov	x9, #0x0
00000000006c15e4	ldr	x10, [x21]
00000000006c15e8	ubfx	x11, x11, #2, #32
00000000006c15ec	ldrsw	x12, [x8, x9, lsl #2]
00000000006c15f0	str	w9, [x10, x12, lsl #2]
00000000006c15f4	add	x9, x9, #0x1
00000000006c15f8	cmp	x11, x9
00000000006c15fc	b.ne	0x6c15ec
00000000006c1600	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000006c1604	mov	x0, x20
00000000006c1608	bl	__ZN20ccNautyCanonicalizer39AddEnhancedStereoInformationToSignatureEv
00000000006c160c	mov	x0, x20
00000000006c1610	bl	__ZN20ccNautyCanonicalizer41AddChemicallySignificantLabelsToSignatureEv
00000000006c1614	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000006c1618	mov	x0, x20
00000000006c161c	bl	__ZN20ccNautyCanonicalizer21GenerateCanonicalCodeEv
00000000006c1620	mov	x0, x19
00000000006c1624	bl	__ZN11ccNautyDataD2Ev
00000000006c1628	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c162c	ldp	x29, x30, [sp, #0x160]
00000000006c1630	ldp	x20, x19, [sp, #0x150]
00000000006c1634	ldp	x22, x21, [sp, #0x140]
00000000006c1638	ldp	x24, x23, [sp, #0x130]
00000000006c163c	ldp	x28, x27, [sp, #0x120]
00000000006c1640	add	sp, sp, #0x170
00000000006c1644	ret
00000000006c1648	cmp	w8, #0x5
00000000006c164c	b.ne	0x6c16ac
00000000006c1650	mov	w0, #0x10
00000000006c1654	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006c1658	mov	x21, x0
00000000006c165c	adrp	x1, 617 ; 0x92a000
00000000006c1660	add	x1, x1, #0x66b ; literal pool for: "Thread local timer has timed out"
00000000006c1664	add	x0, sp, #0x18
00000000006c1668	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006c166c	mov	w22, #0x1
00000000006c1670	add	x1, sp, #0x18
00000000006c1674	mov	x0, x21
00000000006c1678	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006c167c	adrp	x8, 776 ; 0x9c9000
00000000006c1680	add	x8, x8, #0x8f8
00000000006c1684	add	x8, x8, #0x10
00000000006c1688	str	x8, [x21]
00000000006c168c	mov	w22, #0x0
00000000006c1690	adrp	x1, 774 ; 0x9c7000
00000000006c1694	add	x1, x1, #0x910
00000000006c1698	adrp	x2, -563 ; 0x48e000
00000000006c169c	add	x2, x2, #0x7fc
00000000006c16a0	mov	x0, x21
00000000006c16a4	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006c16a8	b	0x6c171c
00000000006c16ac	add	x0, sp, #0x18
00000000006c16b0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000006c16b4	adrp	x1, 635 ; 0x93c000
00000000006c16b8	add	x1, x1, #0xcf1 ; literal pool for: "received nauty error code:  "
00000000006c16bc	add	x0, sp, #0x18
00000000006c16c0	mov	w2, #0x1c
00000000006c16c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c16c8	ldr	w1, [x20, #0x49c]
00000000006c16cc	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000006c16d0	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
00000000006c16d4	mov	w0, #0x10
00000000006c16d8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006c16dc	mov	x21, x0
00000000006c16e0	add	x8, sp, #0x18
00000000006c16e4	add	x0, x8, #0x8
00000000006c16e8	mov	x8, sp
00000000006c16ec	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006c16f0	mov	w22, #0x1
00000000006c16f4	mov	x1, sp
00000000006c16f8	mov	x0, x21
00000000006c16fc	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006c1700	mov	w22, #0x0
00000000006c1704	adrp	x1, 739 ; 0x9a4000
00000000006c1708	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000006c170c	adrp	x2, 739 ; 0x9a4000
00000000006c1710	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000006c1714	mov	x0, x21
00000000006c1718	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006c171c	brk	#0x1
00000000006c1720	mov	x20, x0
00000000006c1724	ldrsb	w8, [sp, #0x17]
00000000006c1728	tbz	w8, #0x1f, 0x6c173c
00000000006c172c	ldr	x0, [sp]
00000000006c1730	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c1734	tbnz	w22, #0x0, 0x6c1748
00000000006c1738	b	0x6c1758
00000000006c173c	cbnz	w22, 0x6c1748
00000000006c1740	b	0x6c1758
00000000006c1744	mov	x20, x0
00000000006c1748	mov	x0, x21
00000000006c174c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006c1750	b	0x6c1758
00000000006c1754	mov	x20, x0
00000000006c1758	add	x0, sp, #0x18
00000000006c175c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006c1760	b	0x6c17a8
00000000006c1764	mov	x20, x0
00000000006c1768	ldrsb	w8, [sp, #0x2f]
00000000006c176c	tbz	w8, #0x1f, 0x6c1780
00000000006c1770	ldr	x0, [sp, #0x18]
00000000006c1774	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c1778	tbnz	w22, #0x0, 0x6c1790
00000000006c177c	b	0x6c17a8
00000000006c1780	cbnz	w22, 0x6c1790
00000000006c1784	b	0x6c17a8
00000000006c1788	b	0x6c17a4
00000000006c178c	mov	x20, x0
00000000006c1790	mov	x0, x21
00000000006c1794	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006c1798	b	0x6c17a8
00000000006c179c	b	0x6c17a4
00000000006c17a0	b	0x6c17a4
00000000006c17a4	mov	x20, x0
00000000006c17a8	mov	x0, x19
; ... (truncated 4 instructions)
```

### `ccNautyCanonicalizer::MeasureFragments()`

- **符号原名**：`__ZN20ccNautyCanonicalizer16MeasureFragmentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：253 行

```asm
00000000006c0b1c	sub	sp, sp, #0x120
00000000006c0b20	stp	x28, x27, [sp, #0xc0]
00000000006c0b24	stp	x26, x25, [sp, #0xd0]
00000000006c0b28	stp	x24, x23, [sp, #0xe0]
00000000006c0b2c	stp	x22, x21, [sp, #0xf0]
00000000006c0b30	stp	x20, x19, [sp, #0x100]
00000000006c0b34	stp	x29, x30, [sp, #0x110]
00000000006c0b38	add	x29, sp, #0x110
00000000006c0b3c	ldr	x1, [x0]
00000000006c0b40	cbz	x1, 0x6c0e80
00000000006c0b44	mov	x20, x0
00000000006c0b48	add	x0, sp, #0x38
00000000006c0b4c	bl	__ZN16ccFragEnumeratorC2ERK20ccMoleculeOrReaction
00000000006c0b50	stp	xzr, xzr, [sp, #0x20]
00000000006c0b54	str	xzr, [sp, #0x30]
00000000006c0b58	add	x0, sp, #0x38
00000000006c0b5c	bl	__ZNK16ccFragEnumerator18GetAtomsByFragmentEv
00000000006c0b60	mov	x19, x0
00000000006c0b64	ldr	w8, [x0, #0x30]
00000000006c0b68	cmp	w8, #0x1
00000000006c0b6c	b.lt	0x6c0ca0
00000000006c0b70	mov	x21, #0x0
00000000006c0b74	add	x22, x20, #0x50
00000000006c0b78	add	x8, sp, #0x20
00000000006c0b7c	add	x23, x8, #0x10
00000000006c0b80	mov	x26, #0x7ffffffffffffff8
00000000006c0b84	mov	x27, #0x1fffffffffffffff
00000000006c0b88	mov	x0, x19
00000000006c0b8c	mov	x1, x21
00000000006c0b90	bl	__ZNK10ccSetArrayixEi
00000000006c0b94	mov	x24, x0
00000000006c0b98	mov	w1, #-0x1
00000000006c0b9c	bl	__ZNK5ccSet7NextMemEi
00000000006c0ba0	mov	x25, x0
00000000006c0ba4	mov	w28, #0x0
00000000006c0ba8	cmn	w25, #0x1
00000000006c0bac	b.eq	0x6c0bd4
00000000006c0bb0	mov	x0, x22
00000000006c0bb4	mov	x1, x25
00000000006c0bb8	bl	__ZNK5ccSet5IsMemEi
00000000006c0bbc	add	w28, w28, w0
00000000006c0bc0	mov	x0, x24
00000000006c0bc4	mov	x1, x25
00000000006c0bc8	bl	__ZNK5ccSet7NextMemEi
00000000006c0bcc	mov	x25, x0
00000000006c0bd0	b	0x6c0ba8
00000000006c0bd4	ldr	w0, [x24, #0x54]
00000000006c0bd8	tbz	w0, #0x1f, 0x6c0be8
00000000006c0bdc	mov	x0, x24
00000000006c0be0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006c0be4	str	w0, [x24, #0x54]
00000000006c0be8	sub	w8, w0, w28
00000000006c0bec	sub	x24, x8, x21, lsl #32
00000000006c0bf0	ldp	x9, x8, [sp, #0x28]
00000000006c0bf4	cmp	x9, x8
00000000006c0bf8	b.hs	0x6c0c08
00000000006c0bfc	str	x24, [x9], #0x8
00000000006c0c00	str	x9, [sp, #0x28]
00000000006c0c04	b	0x6c0c90
00000000006c0c08	ldr	x10, [sp, #0x20]
00000000006c0c0c	sub	x9, x9, x10
00000000006c0c10	asr	x25, x9, #3
00000000006c0c14	add	x9, x25, #0x1
00000000006c0c18	lsr	x11, x9, #61
00000000006c0c1c	cbnz	x11, 0x6c0ea0
00000000006c0c20	sub	x8, x8, x10
00000000006c0c24	asr	x10, x8, #2
00000000006c0c28	cmp	x10, x9
00000000006c0c2c	csel	x9, x10, x9, hi
00000000006c0c30	cmp	x8, x26
00000000006c0c34	csel	x1, x9, x27, lo
00000000006c0c38	cbz	x1, 0x6c0c48
00000000006c0c3c	mov	x0, x23
00000000006c0c40	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIiiEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000006c0c44	b	0x6c0c4c
00000000006c0c48	mov	x0, #0x0
00000000006c0c4c	add	x9, x0, x25, lsl #3
00000000006c0c50	mov	x10, x9
00000000006c0c54	str	x24, [x10], #0x8
00000000006c0c58	ldp	x11, x8, [sp, #0x20]
00000000006c0c5c	cmp	x8, x11
00000000006c0c60	b.eq	0x6c0c78
00000000006c0c64	ldr	x12, [x8, #-0x8]!
00000000006c0c68	str	x12, [x9, #-0x8]!
00000000006c0c6c	cmp	x8, x11
00000000006c0c70	b.ne	0x6c0c64
00000000006c0c74	ldr	x8, [sp, #0x20]
00000000006c0c78	add	x11, x0, x1, lsl #3
00000000006c0c7c	stp	x9, x10, [sp, #0x20]
00000000006c0c80	str	x11, [sp, #0x30]
00000000006c0c84	cbz	x8, 0x6c0c90
00000000006c0c88	mov	x0, x8
00000000006c0c8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0c90	add	x21, x21, #0x1
00000000006c0c94	ldrsw	x8, [x19, #0x30]
00000000006c0c98	cmp	x21, x8
00000000006c0c9c	b.lt	0x6c0b88
00000000006c0ca0	ldp	x0, x1, [sp, #0x20]
00000000006c0ca4	subs	x8, x1, x0
00000000006c0ca8	asr	x8, x8, #3
00000000006c0cac	clz	x8, x8
00000000006c0cb0	mov	w9, #0x7e
00000000006c0cb4	sub	x8, x9, x8, lsl #1
00000000006c0cb8	add	x9, sp, #0x8
00000000006c0cbc	stp	xzr, xzr, [sp, #0x10]
00000000006c0cc0	add	x9, x9, #0x8
00000000006c0cc4	str	x9, [sp, #0x8]
00000000006c0cc8	cmp	x1, x0
00000000006c0ccc	csel	x3, xzr, x8, eq
00000000006c0cd0	sub	x2, x29, #0x60
00000000006c0cd4	mov	w4, #0x1
00000000006c0cd8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_7greaterINS_4pairIiiEEEEPS4_Lb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
00000000006c0cdc	ldp	x23, x24, [sp, #0x20]
00000000006c0ce0	cmp	x23, x24
00000000006c0ce4	b.eq	0x6c0d64
00000000006c0ce8	mov	w25, #0x0
00000000006c0cec	add	x21, x20, #0x38
00000000006c0cf0	add	x26, sp, #0x4
00000000006c0cf4	adrp	x22, 740 ; 0x9a4000
00000000006c0cf8	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c0cfc	mov	x27, sp
00000000006c0d00	ldr	w8, [x23, #0x4]
00000000006c0d04	neg	w8, w8
00000000006c0d08	str	w8, [sp, #0x4]
00000000006c0d0c	stur	x26, [x29, #-0x60]
00000000006c0d10	add	x0, sp, #0x8
00000000006c0d14	add	x1, sp, #0x4
00000000006c0d18	sub	x3, x29, #0x60
00000000006c0d1c	mov	x4, sp
00000000006c0d20	mov	x2, x22
00000000006c0d24	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c0d28	str	w25, [x0, #0x20]
00000000006c0d2c	ldr	w28, [x23]
00000000006c0d30	str	w25, [sp]
00000000006c0d34	stur	x27, [x29, #-0x60]
00000000006c0d38	mov	x1, sp
00000000006c0d3c	sub	x3, x29, #0x60
00000000006c0d40	sub	x4, x29, #0x68
00000000006c0d44	mov	x0, x21
00000000006c0d48	mov	x2, x22
00000000006c0d4c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c0d50	add	w25, w25, #0x1
00000000006c0d54	str	w28, [x0, #0x20]
00000000006c0d58	add	x23, x23, #0x8
00000000006c0d5c	cmp	x23, x24
00000000006c0d60	b.ne	0x6c0d00
00000000006c0d64	str	wzr, [sp, #0x4]
00000000006c0d68	ldr	w8, [x19, #0x30]
00000000006c0d6c	cmp	w8, #0x1
00000000006c0d70	b.lt	0x6c0e30
00000000006c0d74	mov	w1, #0x0
00000000006c0d78	add	x21, x20, #0x50
00000000006c0d7c	add	x20, x20, #0x20
00000000006c0d80	add	x24, sp, #0x4
00000000006c0d84	adrp	x22, 740 ; 0x9a4000
00000000006c0d88	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c0d8c	mov	x25, sp
00000000006c0d90	mov	x0, x19
00000000006c0d94	bl	__ZNK10ccSetArrayixEi
00000000006c0d98	mov	x23, x0
00000000006c0d9c	str	wzr, [sp]
00000000006c0da0	mov	w1, #-0x1
00000000006c0da4	bl	__ZNK5ccSet7NextMemEi
00000000006c0da8	mov	x1, x0
00000000006c0dac	str	w1, [sp]
00000000006c0db0	cmn	w1, #0x1
00000000006c0db4	b.eq	0x6c0e18
00000000006c0db8	mov	x0, x21
00000000006c0dbc	bl	__ZNK5ccSet5IsMemEi
00000000006c0dc0	tbnz	w0, #0x0, 0x6c0e04
00000000006c0dc4	stur	x24, [x29, #-0x60]
00000000006c0dc8	add	x0, sp, #0x8
00000000006c0dcc	add	x1, sp, #0x4
00000000006c0dd0	sub	x3, x29, #0x60
00000000006c0dd4	sub	x4, x29, #0x68
00000000006c0dd8	mov	x2, x22
00000000006c0ddc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c0de0	ldr	w26, [x0, #0x20]
00000000006c0de4	stur	x25, [x29, #-0x60]
00000000006c0de8	mov	x1, sp
00000000006c0dec	sub	x3, x29, #0x60
00000000006c0df0	sub	x4, x29, #0x68
00000000006c0df4	mov	x0, x20
00000000006c0df8	mov	x2, x22
00000000006c0dfc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c0e00	str	w26, [x0, #0x20]
00000000006c0e04	ldr	w1, [sp]
00000000006c0e08	mov	x0, x23
00000000006c0e0c	bl	__ZNK5ccSet7NextMemEi
00000000006c0e10	mov	x1, x0
00000000006c0e14	b	0x6c0dac
00000000006c0e18	ldr	w8, [sp, #0x4]
00000000006c0e1c	add	w1, w8, #0x1
00000000006c0e20	str	w1, [sp, #0x4]
00000000006c0e24	ldr	w8, [x19, #0x30]
00000000006c0e28	cmp	w1, w8
00000000006c0e2c	b.lt	0x6c0d90
00000000006c0e30	ldr	x1, [sp, #0x10]
00000000006c0e34	add	x0, sp, #0x8
00000000006c0e38	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c0e3c	ldr	x0, [sp, #0x20]
00000000006c0e40	cbz	x0, 0x6c0e4c
00000000006c0e44	str	x0, [sp, #0x28]
00000000006c0e48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0e4c	adrp	x8, 766 ; 0x9be000
00000000006c0e50	add	x8, x8, #0xed0
00000000006c0e54	add	x8, x8, #0x10
00000000006c0e58	str	x8, [sp, #0x38]
00000000006c0e5c	add	x8, sp, #0x38
00000000006c0e60	add	x0, x8, #0x38
00000000006c0e64	bl	__ZN10ccSetArrayD1Ev
00000000006c0e68	ldr	x0, [sp, #0x58]
00000000006c0e6c	cbz	x0, 0x6c0e78
00000000006c0e70	str	x0, [sp, #0x60]
00000000006c0e74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0e78	add	x0, sp, #0x38
00000000006c0e7c	bl	__ZN8ccObjectD2Ev
00000000006c0e80	ldp	x29, x30, [sp, #0x110]
00000000006c0e84	ldp	x20, x19, [sp, #0x100]
00000000006c0e88	ldp	x22, x21, [sp, #0xf0]
00000000006c0e8c	ldp	x24, x23, [sp, #0xe0]
00000000006c0e90	ldp	x26, x25, [sp, #0xd0]
00000000006c0e94	ldp	x28, x27, [sp, #0xc0]
00000000006c0e98	add	sp, sp, #0x120
00000000006c0e9c	ret
00000000006c0ea0	add	x0, sp, #0x20
00000000006c0ea4	bl	__ZNKSt3__16vectorINS_4pairIiiEENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000006c0ea8	brk	#0x1
00000000006c0eac	b	0x6c0ee0
00000000006c0eb0	b	0x6c0ed8
00000000006c0eb4	b	0x6c0ed8
00000000006c0eb8	b	0x6c0ed8
00000000006c0ebc	b	0x6c0ed8
00000000006c0ec0	b	0x6c0ee0
00000000006c0ec4	b	0x6c0ee0
00000000006c0ec8	b	0x6c0ed8
00000000006c0ecc	b	0x6c0ed8
00000000006c0ed0	b	0x6c0ee0
00000000006c0ed4	b	0x6c0ee0
00000000006c0ed8	mov	x19, x0
00000000006c0edc	b	0x6c0ef0
00000000006c0ee0	mov	x19, x0
00000000006c0ee4	ldr	x1, [sp, #0x10]
00000000006c0ee8	add	x0, sp, #0x8
00000000006c0eec	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c0ef0	ldr	x0, [sp, #0x20]
00000000006c0ef4	cbz	x0, 0x6c0f00
00000000006c0ef8	str	x0, [sp, #0x28]
00000000006c0efc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0f00	add	x0, sp, #0x38
; ... (truncated 3 instructions)
```

### `ccNautyCanonicalizer::AddChemicallySignificantLabelsToSignature()`

- **符号原名**：`__ZN20ccNautyCanonicalizer41AddChemicallySignificantLabelsToSignatureEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：243 行

```asm
00000000006c2b44	sub	sp, sp, #0xb0
00000000006c2b48	stp	x26, x25, [sp, #0x60]
00000000006c2b4c	stp	x24, x23, [sp, #0x70]
00000000006c2b50	stp	x22, x21, [sp, #0x80]
00000000006c2b54	stp	x20, x19, [sp, #0x90]
00000000006c2b58	stp	x29, x30, [sp, #0xa0]
00000000006c2b5c	add	x29, sp, #0xa0
00000000006c2b60	mov	x19, x0
00000000006c2b64	add	x8, sp, #0x38
00000000006c2b68	add	x23, x8, #0x8
00000000006c2b6c	stp	xzr, xzr, [sp, #0x40]
00000000006c2b70	stp	xzr, x23, [sp, #0x30]
00000000006c2b74	add	x8, sp, #0x20
00000000006c2b78	add	x22, x8, #0x8
00000000006c2b7c	stp	x22, xzr, [sp, #0x20]
00000000006c2b80	ldr	x8, [x0]
00000000006c2b84	ldp	x24, x25, [x8, #0x90]
00000000006c2b88	cmp	x24, x25
00000000006c2b8c	b.eq	0x6c2cb0
00000000006c2b90	adrp	x20, 738 ; 0x9a4000
00000000006c2b94	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c2b98	ldr	x0, [x24]
00000000006c2b9c	ldr	w8, [x0, #0x8]
00000000006c2ba0	cmp	w8, #0x1
00000000006c2ba4	b.ne	0x6c2c98
00000000006c2ba8	add	x8, sp, #0x8
00000000006c2bac	bl	__ZNK18ccMoleculeProperty14GetDisplayTextEv
00000000006c2bb0	ldrb	w9, [sp, #0x1f]
00000000006c2bb4	sxtb	w8, w9
00000000006c2bb8	ldr	x10, [sp, #0x10]
00000000006c2bbc	cmp	w8, #0x0
00000000006c2bc0	csel	x9, x10, x9, lt
00000000006c2bc4	cbz	x9, 0x6c2c8c
00000000006c2bc8	ldr	x8, [x24]
00000000006c2bcc	add	x0, x8, #0x10
00000000006c2bd0	mov	w1, #-0x1
00000000006c2bd4	bl	__ZNK5ccSet7NextMemEi
00000000006c2bd8	mov	x21, x0
00000000006c2bdc	cmn	w21, #0x1
00000000006c2be0	b.eq	0x6c2c28
00000000006c2be4	ldr	x8, [x19, #0x250]
00000000006c2be8	add	x1, x8, w21, sxtw #2
00000000006c2bec	stur	x1, [x29, #-0x48]
00000000006c2bf0	add	x0, sp, #0x38
00000000006c2bf4	sub	x3, x29, #0x48
00000000006c2bf8	add	x4, sp, #0x50
00000000006c2bfc	mov	x2, x20
00000000006c2c00	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000006c2c04	add	x0, x0, #0x28
00000000006c2c08	add	x1, sp, #0x8
00000000006c2c0c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006c2c10	ldr	x8, [x24]
00000000006c2c14	add	x0, x8, #0x10
00000000006c2c18	mov	x1, x21
00000000006c2c1c	bl	__ZNK5ccSet7NextMemEi
00000000006c2c20	mov	x21, x0
00000000006c2c24	b	0x6c2bdc
00000000006c2c28	ldr	x8, [x24]
00000000006c2c2c	add	x0, x8, #0x68
00000000006c2c30	mov	w1, #-0x1
00000000006c2c34	bl	__ZNK5ccSet7NextMemEi
00000000006c2c38	mov	x21, x0
00000000006c2c3c	cmn	w21, #0x1
00000000006c2c40	b.eq	0x6c2c88
00000000006c2c44	ldr	x8, [x19, #0x280]
00000000006c2c48	add	x1, x8, w21, sxtw #2
00000000006c2c4c	stur	x1, [x29, #-0x48]
00000000006c2c50	add	x0, sp, #0x20
00000000006c2c54	sub	x3, x29, #0x48
00000000006c2c58	add	x4, sp, #0x50
00000000006c2c5c	mov	x2, x20
00000000006c2c60	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000006c2c64	add	x0, x0, #0x28
00000000006c2c68	add	x1, sp, #0x8
00000000006c2c6c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006c2c70	ldr	x8, [x24]
00000000006c2c74	add	x0, x8, #0x68
00000000006c2c78	mov	x1, x21
00000000006c2c7c	bl	__ZNK5ccSet7NextMemEi
00000000006c2c80	mov	x21, x0
00000000006c2c84	b	0x6c2c3c
00000000006c2c88	ldrb	w8, [sp, #0x1f]
00000000006c2c8c	tbz	w8, #0x7, 0x6c2c98
00000000006c2c90	ldr	x0, [sp, #0x8]
00000000006c2c94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c2c98	add	x24, x24, #0x8
00000000006c2c9c	cmp	x24, x25
00000000006c2ca0	b.ne	0x6c2b98
00000000006c2ca4	ldr	x10, [sp, #0x48]
00000000006c2ca8	ldr	x9, [sp, #0x30]
00000000006c2cac	b	0x6c2cb8
00000000006c2cb0	mov	x9, #0x0
00000000006c2cb4	mov	x10, #0x0
00000000006c2cb8	orr	x8, x10, x9
00000000006c2cbc	cbz	x8, 0x6c2e98
00000000006c2cc0	mov	x8, #0x1b3
00000000006c2cc4	movk	x8, #0x100, lsl #32
00000000006c2cc8	ubfx	x11, x10, #24, #8
00000000006c2ccc	ldr	x12, [x19, #0x108]
00000000006c2cd0	eor	x11, x12, x11
00000000006c2cd4	mul	x11, x11, x8
00000000006c2cd8	ubfx	x12, x10, #16, #8
00000000006c2cdc	eor	x11, x11, x12
00000000006c2ce0	mul	x11, x11, x8
00000000006c2ce4	ubfx	x12, x10, #8, #8
00000000006c2ce8	eor	x11, x11, x12
00000000006c2cec	mul	x11, x11, x8
00000000006c2cf0	and	x10, x10, #0xff
00000000006c2cf4	eor	x10, x11, x10
00000000006c2cf8	mul	x10, x10, x8
00000000006c2cfc	ubfx	x11, x9, #24, #8
00000000006c2d00	eor	x10, x10, x11
00000000006c2d04	mul	x10, x10, x8
00000000006c2d08	ubfx	x11, x9, #16, #8
00000000006c2d0c	eor	x10, x10, x11
00000000006c2d10	mul	x10, x10, x8
00000000006c2d14	ubfx	x11, x9, #8, #8
00000000006c2d18	eor	x10, x10, x11
00000000006c2d1c	mul	x10, x10, x8
00000000006c2d20	and	x9, x9, #0xff
00000000006c2d24	eor	x9, x10, x9
00000000006c2d28	mul	x9, x9, x8
00000000006c2d2c	str	x9, [x19, #0x108]
00000000006c2d30	ldr	x10, [sp, #0x38]
00000000006c2d34	cmp	x10, x23
00000000006c2d38	b.eq	0x6c2de4
00000000006c2d3c	ldr	w11, [x10, #0x20]
00000000006c2d40	eor	x9, x9, x11, lsr #24
00000000006c2d44	mul	x9, x9, x8
00000000006c2d48	ubfx	x12, x11, #16, #8
00000000006c2d4c	eor	x9, x9, x12
00000000006c2d50	mul	x9, x9, x8
00000000006c2d54	ubfx	x12, x11, #8, #8
00000000006c2d58	eor	x9, x9, x12
00000000006c2d5c	mul	x9, x9, x8
00000000006c2d60	and	x11, x11, #0xff
00000000006c2d64	eor	x9, x9, x11
00000000006c2d68	mul	x9, x9, x8
00000000006c2d6c	str	x9, [x19, #0x108]
00000000006c2d70	mov	x11, x10
00000000006c2d74	ldr	x12, [x11, #0x28]!
00000000006c2d78	ldrb	w13, [x11, #0x17]
00000000006c2d7c	sxtb	w14, w13
00000000006c2d80	ldr	x15, [x11, #0x8]
00000000006c2d84	cmp	w14, #0x0
00000000006c2d88	csel	x11, x12, x11, lt
00000000006c2d8c	csel	x12, x15, x13, lt
00000000006c2d90	cbz	x12, 0x6c2dac
00000000006c2d94	ldrb	w13, [x11], #0x1
00000000006c2d98	eor	x9, x9, x13
00000000006c2d9c	mul	x9, x9, x8
00000000006c2da0	str	x9, [x19, #0x108]
00000000006c2da4	subs	x12, x12, #0x1
00000000006c2da8	b.ne	0x6c2d94
00000000006c2dac	ldr	x12, [x10, #0x8]
00000000006c2db0	cbz	x12, 0x6c2dc4
00000000006c2db4	mov	x11, x12
00000000006c2db8	ldr	x12, [x12]
00000000006c2dbc	cbnz	x12, 0x6c2db4
00000000006c2dc0	b	0x6c2dd8
00000000006c2dc4	ldr	x11, [x10, #0x10]
00000000006c2dc8	ldr	x12, [x11]
00000000006c2dcc	cmp	x12, x10
00000000006c2dd0	mov	x10, x11
00000000006c2dd4	b.ne	0x6c2dc4
00000000006c2dd8	mov	x10, x11
00000000006c2ddc	cmp	x11, x23
00000000006c2de0	b.ne	0x6c2d3c
00000000006c2de4	ldr	x10, [sp, #0x20]
00000000006c2de8	cmp	x10, x22
00000000006c2dec	b.eq	0x6c2e98
00000000006c2df0	ldr	w11, [x10, #0x20]
00000000006c2df4	eor	x9, x9, x11, lsr #24
00000000006c2df8	mul	x9, x9, x8
00000000006c2dfc	ubfx	x12, x11, #16, #8
00000000006c2e00	eor	x9, x9, x12
00000000006c2e04	mul	x9, x9, x8
00000000006c2e08	ubfx	x12, x11, #8, #8
00000000006c2e0c	eor	x9, x9, x12
00000000006c2e10	mul	x9, x9, x8
00000000006c2e14	and	x11, x11, #0xff
00000000006c2e18	eor	x9, x9, x11
00000000006c2e1c	mul	x9, x9, x8
00000000006c2e20	str	x9, [x19, #0x108]
00000000006c2e24	mov	x11, x10
00000000006c2e28	ldr	x12, [x11, #0x28]!
00000000006c2e2c	ldrb	w13, [x11, #0x17]
00000000006c2e30	sxtb	w14, w13
00000000006c2e34	ldr	x15, [x11, #0x8]
00000000006c2e38	cmp	w14, #0x0
00000000006c2e3c	csel	x11, x12, x11, lt
00000000006c2e40	csel	x12, x15, x13, lt
00000000006c2e44	cbz	x12, 0x6c2e60
00000000006c2e48	ldrb	w13, [x11], #0x1
00000000006c2e4c	eor	x9, x9, x13
00000000006c2e50	mul	x9, x9, x8
00000000006c2e54	str	x9, [x19, #0x108]
00000000006c2e58	subs	x12, x12, #0x1
00000000006c2e5c	b.ne	0x6c2e48
00000000006c2e60	ldr	x12, [x10, #0x8]
00000000006c2e64	cbz	x12, 0x6c2e78
00000000006c2e68	mov	x11, x12
00000000006c2e6c	ldr	x12, [x12]
00000000006c2e70	cbnz	x12, 0x6c2e68
00000000006c2e74	b	0x6c2e8c
00000000006c2e78	ldr	x11, [x10, #0x10]
00000000006c2e7c	ldr	x12, [x11]
00000000006c2e80	cmp	x12, x10
00000000006c2e84	mov	x10, x11
00000000006c2e88	b.ne	0x6c2e78
00000000006c2e8c	mov	x10, x11
00000000006c2e90	cmp	x11, x22
00000000006c2e94	b.ne	0x6c2df0
00000000006c2e98	ldr	x1, [sp, #0x28]
00000000006c2e9c	add	x0, sp, #0x20
00000000006c2ea0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000006c2ea4	ldr	x1, [sp, #0x40]
00000000006c2ea8	add	x0, sp, #0x38
00000000006c2eac	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000006c2eb0	ldp	x29, x30, [sp, #0xa0]
00000000006c2eb4	ldp	x20, x19, [sp, #0x90]
00000000006c2eb8	ldp	x22, x21, [sp, #0x80]
00000000006c2ebc	ldp	x24, x23, [sp, #0x70]
00000000006c2ec0	ldp	x26, x25, [sp, #0x60]
00000000006c2ec4	add	sp, sp, #0xb0
00000000006c2ec8	ret
00000000006c2ecc	mov	x19, x0
00000000006c2ed0	b	0x6c2ef0
00000000006c2ed4	b	0x6c2edc
00000000006c2ed8	b	0x6c2edc
00000000006c2edc	mov	x19, x0
00000000006c2ee0	ldrsb	w8, [sp, #0x1f]
00000000006c2ee4	tbz	w8, #0x1f, 0x6c2ef0
00000000006c2ee8	ldr	x0, [sp, #0x8]
00000000006c2eec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c2ef0	ldr	x1, [sp, #0x28]
00000000006c2ef4	add	x0, sp, #0x20
00000000006c2ef8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000006c2efc	ldr	x1, [sp, #0x40]
00000000006c2f00	add	x0, sp, #0x38
00000000006c2f04	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000006c2f08	mov	x0, x19
00000000006c2f0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::VisitByCanonicalOrder()`

- **符号原名**：`__ZN20ccNautyCanonicalizer21VisitByCanonicalOrderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
00000000006c220c	sub	sp, sp, #0x90
00000000006c2210	stp	x28, x27, [sp, #0x30]
00000000006c2214	stp	x26, x25, [sp, #0x40]
00000000006c2218	stp	x24, x23, [sp, #0x50]
00000000006c221c	stp	x22, x21, [sp, #0x60]
00000000006c2220	stp	x20, x19, [sp, #0x70]
00000000006c2224	stp	x29, x30, [sp, #0x80]
00000000006c2228	add	x29, sp, #0x80
00000000006c222c	mov	x19, x0
00000000006c2230	add	x8, x0, #0x108
00000000006c2234	mov	x9, #0x2325
00000000006c2238	movk	x9, #0x8422, lsl #16
00000000006c223c	movk	x9, #0x9ce4, lsl #32
00000000006c2240	movk	x9, #0xcbf2, lsl #48
00000000006c2244	dup.2d	v0, x9
00000000006c2248	str	q0, [x8]
00000000006c224c	add	x20, x0, #0x3e8
00000000006c2250	mov	x0, x20
00000000006c2254	bl	__ZNSt3__110__list_impIiNS_9allocatorIiEEE5clearEv
00000000006c2258	ldp	x21, x22, [x19, #0xc0]
00000000006c225c	cmp	x21, x22
00000000006c2260	b.eq	0x6c2294
00000000006c2264	mov	w0, #0x18
00000000006c2268	bl	0x889298 ; symbol stub for: __Znwm
00000000006c226c	ldr	w8, [x21], #0x4
00000000006c2270	str	w8, [x0, #0x10]
00000000006c2274	ldr	x8, [x19, #0x3e8]
00000000006c2278	stp	x8, x20, [x0]
00000000006c227c	str	x0, [x8, #0x8]
00000000006c2280	str	x0, [x19, #0x3e8]
00000000006c2284	ldr	x8, [x19, #0x3f8]
00000000006c2288	add	x8, x8, #0x1
00000000006c228c	str	x8, [x19, #0x3f8]
00000000006c2290	b	0x6c225c
00000000006c2294	mov	x0, x19
00000000006c2298	bl	__ZN20ccNautyCanonicalizer29FindLowestRankedAvailableAtomEv
00000000006c229c	str	wzr, [sp, #0x1c]
00000000006c22a0	cmn	w0, #0x1
00000000006c22a4	b.eq	0x6c2534
00000000006c22a8	mov	x28, x0
00000000006c22ac	mov	x26, #0x1b3
00000000006c22b0	movk	x26, #0x100, lsl #32
00000000006c22b4	ldr	x8, [x19, #0x10]
00000000006c22b8	cmp	x8, #0x0
00000000006c22bc	cset	w25, eq
00000000006c22c0	add	x20, x19, #0x50
00000000006c22c4	add	x21, x19, #0x2e0
00000000006c22c8	add	x9, x19, #0x130
00000000006c22cc	add	x23, x19, #0x38
00000000006c22d0	add	x8, x19, #0x188
00000000006c22d4	stp	x8, x9, [sp, #0x8]
00000000006c22d8	add	x8, x19, #0x1e0
00000000006c22dc	str	x8, [sp]
00000000006c22e0	mov	x24, x25
00000000006c22e4	mov	x22, x25
00000000006c22e8	mov	x0, x20
00000000006c22ec	mov	x1, x28
00000000006c22f0	bl	__ZNK5ccSet5IsMemEi
00000000006c22f4	mov	x27, x0
00000000006c22f8	tbnz	w0, #0x0, 0x6c2354
00000000006c22fc	ldr	w8, [sp, #0x1c]
00000000006c2300	ldp	x9, x10, [x19, #0x108]
00000000006c2304	eor	x9, x9, x8, lsr #24
00000000006c2308	mul	x9, x9, x26
00000000006c230c	ubfx	x11, x8, #16, #8
00000000006c2310	eor	x9, x9, x11
00000000006c2314	mul	x9, x9, x26
00000000006c2318	ubfx	x12, x8, #8, #8
00000000006c231c	eor	x9, x9, x12
00000000006c2320	mul	x9, x9, x26
00000000006c2324	eor	x10, x10, x8, lsr #24
00000000006c2328	and	x8, x8, #0xff
00000000006c232c	eor	x9, x9, x8
00000000006c2330	mul	x9, x9, x26
00000000006c2334	mul	x10, x10, x26
00000000006c2338	eor	x10, x10, x11
00000000006c233c	mul	x10, x10, x26
00000000006c2340	eor	x10, x10, x12
00000000006c2344	mul	x10, x10, x26
00000000006c2348	eor	x8, x10, x8
00000000006c234c	mul	x8, x8, x26
00000000006c2350	stp	x9, x8, [x19, #0x108]
00000000006c2354	mov	x0, x19
00000000006c2358	mov	x1, x28
00000000006c235c	bl	__ZN20ccNautyCanonicalizer15ProcessFragmentEi
00000000006c2360	tbnz	w22, #0x0, 0x6c23dc
00000000006c2364	mov	x0, x21
00000000006c2368	ldr	x1, [sp, #0x10]
00000000006c236c	bl	__ZNK5ccSet8ContainsERKS_
00000000006c2370	cbz	w0, 0x6c23e8
00000000006c2374	ldr	x8, [x19, #0x108]
00000000006c2378	mul	x8, x8, x26
00000000006c237c	str	x8, [x19, #0x108]
00000000006c2380	add	x8, sp, #0x1c
00000000006c2384	str	x8, [sp, #0x28]
00000000006c2388	add	x1, sp, #0x1c
00000000006c238c	add	x3, sp, #0x28
00000000006c2390	add	x4, sp, #0x20
00000000006c2394	mov	x0, x23
00000000006c2398	adrp	x2, 738 ; 0x9a4000
00000000006c239c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c23a0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c23a4	ldr	w8, [x0, #0x20]
00000000006c23a8	ldr	x9, [x19, #0x110]
00000000006c23ac	eor	x9, x9, x8, lsr #24
00000000006c23b0	mul	x9, x9, x26
00000000006c23b4	ubfx	x10, x8, #16, #8
00000000006c23b8	eor	x9, x9, x10
00000000006c23bc	mul	x9, x9, x26
00000000006c23c0	ubfx	x10, x8, #8, #8
00000000006c23c4	eor	x9, x9, x10
00000000006c23c8	mul	x9, x9, x26
00000000006c23cc	and	x8, x8, #0xff
00000000006c23d0	eor	x8, x9, x8
00000000006c23d4	mul	x8, x8, x26
00000000006c23d8	str	x8, [x19, #0x110]
00000000006c23dc	mov	w22, #0x1
00000000006c23e0	tbz	w24, #0x0, 0x6c23f0
00000000006c23e4	b	0x6c246c
00000000006c23e8	mov	w22, #0x0
00000000006c23ec	tbnz	w24, #0x0, 0x6c246c
00000000006c23f0	mov	x0, x21
00000000006c23f4	ldr	x1, [sp, #0x8]
00000000006c23f8	bl	__ZNK5ccSet8ContainsERKS_
00000000006c23fc	cbz	w0, 0x6c2478
00000000006c2400	ldr	x8, [x19, #0x108]
00000000006c2404	eor	x8, x8, #0x1
00000000006c2408	mul	x8, x8, x26
00000000006c240c	str	x8, [x19, #0x108]
00000000006c2410	add	x8, sp, #0x1c
00000000006c2414	str	x8, [sp, #0x28]
00000000006c2418	add	x1, sp, #0x1c
00000000006c241c	add	x3, sp, #0x28
00000000006c2420	add	x4, sp, #0x20
00000000006c2424	mov	x0, x23
00000000006c2428	adrp	x2, 738 ; 0x9a4000
00000000006c242c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c2430	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c2434	ldr	w8, [x0, #0x20]
00000000006c2438	ldr	x9, [x19, #0x110]
00000000006c243c	eor	x9, x9, x8, lsr #24
00000000006c2440	mul	x9, x9, x26
00000000006c2444	ubfx	x10, x8, #16, #8
00000000006c2448	eor	x9, x9, x10
00000000006c244c	mul	x9, x9, x26
00000000006c2450	ubfx	x10, x8, #8, #8
00000000006c2454	eor	x9, x9, x10
00000000006c2458	mul	x9, x9, x26
00000000006c245c	and	x8, x8, #0xff
00000000006c2460	eor	x8, x9, x8
00000000006c2464	mul	x8, x8, x26
00000000006c2468	str	x8, [x19, #0x110]
00000000006c246c	mov	w24, #0x1
00000000006c2470	tbz	w25, #0x0, 0x6c2480
00000000006c2474	b	0x6c24fc
00000000006c2478	mov	w24, #0x0
00000000006c247c	tbnz	w25, #0x0, 0x6c24fc
00000000006c2480	mov	x0, x21
00000000006c2484	ldr	x1, [sp]
00000000006c2488	bl	__ZNK5ccSet8ContainsERKS_
00000000006c248c	cbz	w0, 0x6c2528
00000000006c2490	ldr	x8, [x19, #0x108]
00000000006c2494	eor	x8, x8, #0x2
00000000006c2498	mul	x8, x8, x26
00000000006c249c	str	x8, [x19, #0x108]
00000000006c24a0	add	x8, sp, #0x1c
00000000006c24a4	str	x8, [sp, #0x28]
00000000006c24a8	add	x1, sp, #0x1c
00000000006c24ac	add	x3, sp, #0x28
00000000006c24b0	add	x4, sp, #0x20
00000000006c24b4	mov	x0, x23
00000000006c24b8	adrp	x2, 738 ; 0x9a4000
00000000006c24bc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c24c0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c24c4	ldr	w8, [x0, #0x20]
00000000006c24c8	ldr	x9, [x19, #0x110]
00000000006c24cc	eor	x9, x9, x8, lsr #24
00000000006c24d0	mul	x9, x9, x26
00000000006c24d4	ubfx	x10, x8, #16, #8
00000000006c24d8	eor	x9, x9, x10
00000000006c24dc	mul	x9, x9, x26
00000000006c24e0	ubfx	x10, x8, #8, #8
00000000006c24e4	eor	x9, x9, x10
00000000006c24e8	mul	x9, x9, x26
00000000006c24ec	and	x8, x8, #0xff
00000000006c24f0	eor	x8, x9, x8
00000000006c24f4	mul	x8, x8, x26
00000000006c24f8	str	x8, [x19, #0x110]
00000000006c24fc	mov	w25, #0x1
00000000006c2500	tbnz	w27, #0x0, 0x6c2510
00000000006c2504	ldr	w8, [sp, #0x1c]
00000000006c2508	add	w8, w8, #0x1
00000000006c250c	str	w8, [sp, #0x1c]
00000000006c2510	mov	x0, x19
00000000006c2514	bl	__ZN20ccNautyCanonicalizer29FindLowestRankedAvailableAtomEv
00000000006c2518	mov	x28, x0
00000000006c251c	cmn	w0, #0x1
00000000006c2520	b.ne	0x6c22e8
00000000006c2524	b	0x6c2534
00000000006c2528	mov	w25, #0x0
00000000006c252c	tbz	w27, #0x0, 0x6c2504
00000000006c2530	b	0x6c2510
00000000006c2534	ldp	x29, x30, [sp, #0x80]
00000000006c2538	ldp	x20, x19, [sp, #0x70]
00000000006c253c	ldp	x22, x21, [sp, #0x60]
00000000006c2540	ldp	x24, x23, [sp, #0x50]
00000000006c2544	ldp	x26, x25, [sp, #0x40]
00000000006c2548	ldp	x28, x27, [sp, #0x30]
00000000006c254c	add	sp, sp, #0x90
00000000006c2550	ret
```

### `ccNautyCanonicalizer::ccNautyCanonicalizer()`

- **符号原名**：`__ZN20ccNautyCanonicalizerC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：208 行

```asm
00000000006c0168	sub	sp, sp, #0x80
00000000006c016c	stp	x28, x27, [sp, #0x20]
00000000006c0170	stp	x26, x25, [sp, #0x30]
00000000006c0174	stp	x24, x23, [sp, #0x40]
00000000006c0178	stp	x22, x21, [sp, #0x50]
00000000006c017c	stp	x20, x19, [sp, #0x60]
00000000006c0180	stp	x29, x30, [sp, #0x70]
00000000006c0184	add	x29, sp, #0x70
00000000006c0188	mov	x19, x0
00000000006c018c	mov	x8, x0
00000000006c0190	str	xzr, [x8, #0x28]!
00000000006c0194	mov	x9, x0
00000000006c0198	str	x8, [x9, #0x20]!
00000000006c019c	str	x9, [sp, #0x18]
00000000006c01a0	str	xzr, [x0, #0x30]
00000000006c01a4	movi.2d	v0, #0000000000000000
00000000006c01a8	mov	x8, x0
00000000006c01ac	str	xzr, [x8, #0x40]!
00000000006c01b0	stp	q0, q0, [x0]
00000000006c01b4	mov	x21, x0
00000000006c01b8	str	x8, [x21, #0x38]!
00000000006c01bc	str	xzr, [x0, #0x48]
00000000006c01c0	add	x20, x0, #0x50
00000000006c01c4	mov	x0, x20
00000000006c01c8	mov	w1, #-0x1
00000000006c01cc	bl	__ZN5ccSetC1Ei
00000000006c01d0	mov	x28, x19
00000000006c01d4	movi.2d	v1, #0000000000000000
00000000006c01d8	str	q1, [x28, #0xa8]!
00000000006c01dc	stp	q1, q1, [x28, #0x30]
00000000006c01e0	stp	q1, q1, [x28, #0x10]
00000000006c01e4	mov	x8, #0x2325
00000000006c01e8	movk	x8, #0x8422, lsl #16
00000000006c01ec	movk	x8, #0x9ce4, lsl #32
00000000006c01f0	movk	x8, #0xcbf2, lsl #48
00000000006c01f4	dup.2d	v0, x8
00000000006c01f8	stp	q1, q0, [x28, #0x50]
00000000006c01fc	mov	x22, x28
00000000006c0200	str	xzr, [x22, #0x70]!
00000000006c0204	stp	xzr, xzr, [x28, #0x78]
00000000006c0208	add	x24, x28, #0x88
00000000006c020c	mov	x0, x24
00000000006c0210	mov	w1, #-0x1
00000000006c0214	str	x20, [sp, #0x10]
00000000006c0218	bl	__ZN5ccSetC1Ei
00000000006c021c	add	x25, x19, #0x188
00000000006c0220	mov	x0, x25
00000000006c0224	mov	w1, #-0x1
00000000006c0228	bl	__ZN5ccSetC1Ei
00000000006c022c	add	x26, x19, #0x1e0
00000000006c0230	mov	x0, x26
00000000006c0234	mov	w1, #-0x1
00000000006c0238	bl	__ZN5ccSetC1Ei
00000000006c023c	add	x20, x19, #0x238
00000000006c0240	str	xzr, [x19, #0x2a8]
00000000006c0244	add	x8, x19, #0x2a0
00000000006c0248	str	xzr, [x19, #0x2a0]
00000000006c024c	movi.2d	v0, #0000000000000000
00000000006c0250	stp	q0, q0, [x20]
00000000006c0254	stp	q0, q0, [x20, #0x20]
00000000006c0258	stp	q0, q0, [x20, #0x40]
00000000006c025c	str	x8, [x19, #0x298]
00000000006c0260	add	x8, x19, #0x2b8
00000000006c0264	str	xzr, [x19, #0x2c0]
00000000006c0268	str	xzr, [x19, #0x2b8]
00000000006c026c	str	x8, [x19, #0x2b0]
00000000006c0270	add	x8, x19, #0x2d0
00000000006c0274	str	xzr, [x19, #0x2d8]
00000000006c0278	str	x8, [x19, #0x2c8]
00000000006c027c	add	x27, x19, #0x2e0
00000000006c0280	str	xzr, [x19, #0x2d0]
00000000006c0284	mov	x0, x27
00000000006c0288	mov	w1, #-0x1
00000000006c028c	bl	__ZN5ccSetC1Ei
00000000006c0290	add	x23, x19, #0x338
00000000006c0294	mov	x0, x23
00000000006c0298	mov	w1, #-0x1
00000000006c029c	bl	__ZN5ccSetC1Ei
00000000006c02a0	add	x0, x19, #0x390
00000000006c02a4	mov	w1, #-0x1
00000000006c02a8	bl	__ZN5ccSetC1Ei
00000000006c02ac	add	x8, x19, #0x3e8
00000000006c02b0	str	x8, [x19, #0x3e8]
00000000006c02b4	str	x8, [x19, #0x3f0]
00000000006c02b8	str	xzr, [x19, #0x4e8]
00000000006c02bc	strb	wzr, [x19, #0x4f0]
00000000006c02c0	movi.2d	v0, #0000000000000000
00000000006c02c4	stp	q0, q0, [x8, #0x10]
00000000006c02c8	stp	q0, q0, [x8, #0x30]
00000000006c02cc	stp	q0, q0, [x8, #0x50]
00000000006c02d0	stp	q0, q0, [x8, #0x70]
00000000006c02d4	stp	q0, q0, [x8, #0x90]
00000000006c02d8	stp	q0, q0, [x8, #0xb0]
00000000006c02dc	stp	q0, q0, [x8, #0xd0]
00000000006c02e0	stur	q0, [x8, #0xe9]
00000000006c02e4	mov	x0, x19
00000000006c02e8	ldp	x29, x30, [sp, #0x70]
00000000006c02ec	ldp	x20, x19, [sp, #0x60]
00000000006c02f0	ldp	x22, x21, [sp, #0x50]
00000000006c02f4	ldp	x24, x23, [sp, #0x40]
00000000006c02f8	ldp	x26, x25, [sp, #0x30]
00000000006c02fc	ldp	x28, x27, [sp, #0x20]
00000000006c0300	add	sp, sp, #0x80
00000000006c0304	ret
00000000006c0308	str	x0, [sp, #0x8]
00000000006c030c	mov	x0, x23
00000000006c0310	bl	__ZN5ccSetD1Ev
00000000006c0314	b	0x6c031c
00000000006c0318	str	x0, [sp, #0x8]
00000000006c031c	mov	x0, x27
00000000006c0320	bl	__ZN5ccSetD1Ev
00000000006c0324	b	0x6c032c
00000000006c0328	str	x0, [sp, #0x8]
00000000006c032c	add	x27, x19, #0x298
00000000006c0330	add	x23, x19, #0x2b0
00000000006c0334	add	x0, x19, #0x2c8
00000000006c0338	ldr	x1, [x19, #0x2d0]
00000000006c033c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c0340	ldr	x1, [x19, #0x2b8]
00000000006c0344	mov	x0, x23
00000000006c0348	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c034c	ldr	x1, [x19, #0x2a0]
00000000006c0350	mov	x0, x27
00000000006c0354	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c0358	ldr	x0, [x19, #0x280]
00000000006c035c	cbz	x0, 0x6c0368
00000000006c0360	str	x0, [x19, #0x288]
00000000006c0364	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0368	ldr	x0, [x19, #0x268]
00000000006c036c	cbz	x0, 0x6c0378
00000000006c0370	str	x0, [x19, #0x270]
00000000006c0374	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0378	ldr	x0, [x19, #0x250]
00000000006c037c	cbz	x0, 0x6c0388
00000000006c0380	str	x0, [x19, #0x258]
00000000006c0384	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0388	ldr	x0, [x20]
00000000006c038c	cbz	x0, 0x6c0398
00000000006c0390	str	x0, [x19, #0x240]
00000000006c0394	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0398	mov	x0, x26
00000000006c039c	bl	__ZN5ccSetD1Ev
00000000006c03a0	b	0x6c03a8
00000000006c03a4	str	x0, [sp, #0x8]
00000000006c03a8	mov	x0, x25
00000000006c03ac	bl	__ZN5ccSetD1Ev
00000000006c03b0	b	0x6c03b8
00000000006c03b4	str	x0, [sp, #0x8]
00000000006c03b8	mov	x0, x24
00000000006c03bc	bl	__ZN5ccSetD1Ev
00000000006c03c0	ldrsb	w8, [x19, #0x12f]
00000000006c03c4	tbz	w8, #0x1f, 0x6c03d0
00000000006c03c8	ldr	x0, [x22]
00000000006c03cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c03d0	ldr	x0, [x19, #0xf0]
00000000006c03d4	cbz	x0, 0x6c03e0
00000000006c03d8	str	x0, [x19, #0xf8]
00000000006c03dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c03e0	ldr	x0, [x19, #0xd8]
00000000006c03e4	cbz	x0, 0x6c03f0
00000000006c03e8	str	x0, [x19, #0xe0]
00000000006c03ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c03f0	ldr	x0, [x19, #0xc0]
00000000006c03f4	cbz	x0, 0x6c0400
00000000006c03f8	str	x0, [x19, #0xc8]
00000000006c03fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0400	ldr	x0, [x28]
00000000006c0404	cbz	x0, 0x6c0410
00000000006c0408	str	x0, [x19, #0xb0]
00000000006c040c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0410	ldr	x0, [sp, #0x10]
00000000006c0414	bl	__ZN5ccSetD1Ev
00000000006c0418	ldr	x1, [x19, #0x40]
00000000006c041c	mov	x0, x21
00000000006c0420	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c0424	ldr	x1, [x19, #0x28]
00000000006c0428	ldr	x0, [sp, #0x18]
00000000006c042c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c0430	ldr	x0, [x19, #0x18]
00000000006c0434	str	xzr, [x19, #0x18]
00000000006c0438	cbz	x0, 0x6c0448
00000000006c043c	ldr	x8, [x0]
00000000006c0440	ldr	x8, [x8, #0x8]
00000000006c0444	blr	x8
00000000006c0448	ldr	x0, [x19, #0x10]
00000000006c044c	str	xzr, [x19, #0x10]
00000000006c0450	cbz	x0, 0x6c0460
00000000006c0454	ldr	x8, [x0]
00000000006c0458	ldr	x8, [x8, #0x8]
00000000006c045c	blr	x8
00000000006c0460	ldr	x0, [x19, #0x8]
00000000006c0464	str	xzr, [x19, #0x8]
00000000006c0468	cbz	x0, 0x6c0478
00000000006c046c	ldr	x8, [x0]
00000000006c0470	ldr	x8, [x8, #0x8]
00000000006c0474	blr	x8
00000000006c0478	ldr	x0, [x19]
00000000006c047c	str	xzr, [x19]
00000000006c0480	cbz	x0, 0x6c0490
00000000006c0484	ldr	x8, [x0]
00000000006c0488	ldr	x8, [x8, #0x8]
00000000006c048c	blr	x8
00000000006c0490	ldr	x0, [sp, #0x8]
00000000006c0494	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000006c0498	str	x0, [sp, #0x8]
00000000006c049c	b	0x6c03c0
00000000006c04a0	str	x0, [sp, #0x8]
00000000006c04a4	b	0x6c0418
```

### `ccNautyCanonicalizer::CollectStereoGroupInfo(std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>> const&)`

- **符号原名**：`__ZN20ccNautyCanonicalizer22CollectStereoGroupInfoERKNSt3__13mapIiNS0_3setIiNS0_4lessIiEENS0_9allocatorIiEEEES4_NS5_INS0_4pairIKiS7_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：208 行

```asm
00000000006c3824	sub	sp, sp, #0xf0
00000000006c3828	stp	x28, x27, [sp, #0x90]
00000000006c382c	stp	x26, x25, [sp, #0xa0]
00000000006c3830	stp	x24, x23, [sp, #0xb0]
00000000006c3834	stp	x22, x21, [sp, #0xc0]
00000000006c3838	stp	x20, x19, [sp, #0xd0]
00000000006c383c	stp	x29, x30, [sp, #0xe0]
00000000006c3840	add	x29, sp, #0xe0
00000000006c3844	stp	xzr, xzr, [x8]
00000000006c3848	str	xzr, [x8, #0x10]
00000000006c384c	ldr	x27, [x1], #0x8
00000000006c3850	str	x1, [sp, #0x20]
00000000006c3854	cmp	x27, x1
00000000006c3858	b.eq	0x6c3ae8
00000000006c385c	mov	x21, x0
00000000006c3860	mov	x19, x8
00000000006c3864	add	x8, sp, #0x48
00000000006c3868	add	x9, x8, #0x8
00000000006c386c	add	x22, x0, #0x298
00000000006c3870	add	x8, x19, #0x10
00000000006c3874	str	x8, [sp, #0x8]
00000000006c3878	add	x8, sp, #0x28
00000000006c387c	add	x8, x8, #0x8
00000000006c3880	stp	x8, x9, [sp, #0x10]
00000000006c3884	adrp	x24, 737 ; 0x9a4000
00000000006c3888	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006c388c	ldr	x8, [sp, #0x18]
00000000006c3890	stp	xzr, xzr, [x8]
00000000006c3894	str	x8, [sp, #0x48]
00000000006c3898	ldr	x28, [x27, #0x28]
00000000006c389c	add	x20, x27, #0x30
00000000006c38a0	cmp	x28, x20
00000000006c38a4	b.eq	0x6c3964
00000000006c38a8	mov	w26, #0x0
00000000006c38ac	mov	w9, #0x1
00000000006c38b0	mov	w23, #0x1
00000000006c38b4	add	x25, x28, #0x1c
00000000006c38b8	tbz	w9, #0x0, 0x6c38e0
00000000006c38bc	str	x25, [sp, #0x68]
00000000006c38c0	add	x3, sp, #0x68
00000000006c38c4	add	x4, sp, #0x60
00000000006c38c8	mov	x0, x22
00000000006c38cc	mov	x1, x25
00000000006c38d0	mov	x2, x24
00000000006c38d4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c38d8	ldr	w26, [x0, #0x20]
00000000006c38dc	b	0x6c390c
00000000006c38e0	str	x25, [sp, #0x68]
00000000006c38e4	add	x3, sp, #0x68
00000000006c38e8	add	x4, sp, #0x60
00000000006c38ec	mov	x0, x22
00000000006c38f0	mov	x1, x25
00000000006c38f4	mov	x2, x24
00000000006c38f8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006c38fc	ldr	w8, [x0, #0x20]
00000000006c3900	cmp	w8, w26
00000000006c3904	cset	w8, eq
00000000006c3908	eor	w23, w23, w8
00000000006c390c	ldrsw	x8, [x25]
00000000006c3910	ldr	x9, [x21, #0x250]
00000000006c3914	add	x1, x9, x8, lsl #2
00000000006c3918	add	x0, sp, #0x48
00000000006c391c	mov	x2, x1
00000000006c3920	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006c3924	ldr	x9, [x28, #0x8]
00000000006c3928	cbz	x9, 0x6c393c
00000000006c392c	mov	x8, x9
00000000006c3930	ldr	x9, [x9]
00000000006c3934	cbnz	x9, 0x6c392c
00000000006c3938	b	0x6c3950
00000000006c393c	ldr	x8, [x28, #0x10]
00000000006c3940	ldr	x9, [x8]
00000000006c3944	cmp	x9, x28
00000000006c3948	mov	x28, x8
00000000006c394c	b.ne	0x6c393c
00000000006c3950	mov	w9, #0x0
00000000006c3954	mov	x28, x8
00000000006c3958	cmp	x8, x20
00000000006c395c	b.ne	0x6c38b4
00000000006c3960	b	0x6c3968
00000000006c3964	mov	w23, #0x1
00000000006c3968	add	x0, sp, #0x28
00000000006c396c	add	x1, sp, #0x48
00000000006c3970	bl	__ZNSt3__13setIiNS_4lessIiEENS_9allocatorIiEEEC2B8ue170006ERKS5_
00000000006c3974	str	w23, [sp, #0x40]
00000000006c3978	ldp	x8, x9, [x19, #0x8]
00000000006c397c	cmp	x8, x9
00000000006c3980	b.hs	0x6c39b8
00000000006c3984	ldr	x9, [sp, #0x28]
00000000006c3988	str	x9, [x8]
00000000006c398c	ldr	x10, [sp, #0x30]
00000000006c3990	mov	x9, x8
00000000006c3994	str	x10, [x9, #0x8]!
00000000006c3998	ldr	x11, [sp, #0x38]
00000000006c399c	str	x11, [x9, #0x8]
00000000006c39a0	cbz	x11, 0x6c3a04
00000000006c39a4	str	x9, [x10, #0x10]
00000000006c39a8	ldr	x9, [sp, #0x10]
00000000006c39ac	str	x9, [sp, #0x28]
00000000006c39b0	stp	xzr, xzr, [x9]
00000000006c39b4	b	0x6c3a08
00000000006c39b8	ldr	x10, [x19]
00000000006c39bc	sub	x8, x8, x10
00000000006c39c0	asr	x20, x8, #5
00000000006c39c4	add	x8, x20, #0x1
00000000006c39c8	lsr	x11, x8, #59
00000000006c39cc	cbnz	x11, 0x6c3b08
00000000006c39d0	sub	x9, x9, x10
00000000006c39d4	asr	x10, x9, #4
00000000006c39d8	cmp	x10, x8
00000000006c39dc	csel	x8, x10, x8, hi
00000000006c39e0	mov	x10, #0x7fffffffffffffe0
00000000006c39e4	cmp	x9, x10
00000000006c39e8	mov	x9, #0x7ffffffffffffff
00000000006c39ec	csel	x1, x8, x9, lo
00000000006c39f0	ldr	x0, [sp, #0x8]
00000000006c39f4	str	x0, [sp, #0x88]
00000000006c39f8	cbz	x1, 0x6c3a1c
00000000006c39fc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairINS_3setIiNS_4lessIiEENS1_IiEEEEiEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSC_m
00000000006c3a00	b	0x6c3a20
00000000006c3a04	str	x9, [x8]
00000000006c3a08	ldr	w9, [sp, #0x40]
00000000006c3a0c	str	w9, [x8, #0x18]
00000000006c3a10	add	x8, x8, #0x20
00000000006c3a14	str	x8, [x19, #0x8]
00000000006c3a18	b	0x6c3a94
00000000006c3a1c	mov	x0, #0x0
00000000006c3a20	add	x8, x0, x20, lsl #5
00000000006c3a24	stp	x0, x8, [sp, #0x68]
00000000006c3a28	add	x9, x0, x1, lsl #5
00000000006c3a2c	stp	x8, x9, [sp, #0x78]
00000000006c3a30	ldr	x9, [sp, #0x28]
00000000006c3a34	str	x9, [x8]
00000000006c3a38	ldr	x10, [sp, #0x30]
00000000006c3a3c	mov	x9, x8
00000000006c3a40	str	x10, [x9, #0x8]!
00000000006c3a44	ldr	x11, [sp, #0x38]
00000000006c3a48	str	x11, [x8, #0x10]
00000000006c3a4c	cbz	x11, 0x6c3a64
00000000006c3a50	str	x9, [x10, #0x10]
00000000006c3a54	ldr	x8, [sp, #0x10]
00000000006c3a58	str	x8, [sp, #0x28]
00000000006c3a5c	stp	xzr, xzr, [x8]
00000000006c3a60	b	0x6c3a68
00000000006c3a64	str	x9, [x8]
00000000006c3a68	add	x8, x0, x20, lsl #5
00000000006c3a6c	ldr	w9, [sp, #0x40]
00000000006c3a70	str	w9, [x8, #0x18]
00000000006c3a74	ldr	x8, [sp, #0x78]
00000000006c3a78	add	x8, x8, #0x20
00000000006c3a7c	str	x8, [sp, #0x78]
00000000006c3a80	add	x1, sp, #0x68
00000000006c3a84	mov	x0, x19
00000000006c3a88	bl	__ZNSt3__16vectorINS_4pairINS_3setIiNS_4lessIiEENS_9allocatorIiEEEEiEENS5_IS8_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS8_RS9_EE
00000000006c3a8c	add	x0, sp, #0x68
00000000006c3a90	bl	__ZNSt3__114__split_bufferINS_4pairINS_3setIiNS_4lessIiEENS_9allocatorIiEEEEiEERNS5_IS8_EEED2Ev
00000000006c3a94	ldr	x1, [sp, #0x30]
00000000006c3a98	add	x0, sp, #0x28
00000000006c3a9c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000006c3aa0	ldr	x1, [sp, #0x50]
00000000006c3aa4	add	x0, sp, #0x48
00000000006c3aa8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000006c3aac	ldr	x9, [x27, #0x8]
00000000006c3ab0	cbz	x9, 0x6c3ac4
00000000006c3ab4	mov	x8, x9
00000000006c3ab8	ldr	x9, [x9]
00000000006c3abc	cbnz	x9, 0x6c3ab4
00000000006c3ac0	b	0x6c3ad8
00000000006c3ac4	ldr	x8, [x27, #0x10]
00000000006c3ac8	ldr	x9, [x8]
00000000006c3acc	cmp	x9, x27
00000000006c3ad0	mov	x27, x8
00000000006c3ad4	b.ne	0x6c3ac4
00000000006c3ad8	mov	x27, x8
00000000006c3adc	ldr	x9, [sp, #0x20]
00000000006c3ae0	cmp	x8, x9
00000000006c3ae4	b.ne	0x6c388c
00000000006c3ae8	ldp	x29, x30, [sp, #0xe0]
00000000006c3aec	ldp	x20, x19, [sp, #0xd0]
00000000006c3af0	ldp	x22, x21, [sp, #0xc0]
00000000006c3af4	ldp	x24, x23, [sp, #0xb0]
00000000006c3af8	ldp	x26, x25, [sp, #0xa0]
00000000006c3afc	ldp	x28, x27, [sp, #0x90]
00000000006c3b00	add	sp, sp, #0xf0
00000000006c3b04	ret
00000000006c3b08	mov	x0, x19
00000000006c3b0c	bl	__ZNKSt3__16vectorINS_4pairINS_3setIiNS_4lessIiEENS_9allocatorIiEEEEiEENS5_IS8_EEE20__throw_length_errorB8ue170006Ev
00000000006c3b10	brk	#0x1
00000000006c3b14	b	0x6c3b28
00000000006c3b18	mov	x20, x0
00000000006c3b1c	add	x0, sp, #0x68
00000000006c3b20	bl	__ZNSt3__114__split_bufferINS_4pairINS_3setIiNS_4lessIiEENS_9allocatorIiEEEEiEERNS5_IS8_EEED2Ev
00000000006c3b24	b	0x6c3b2c
00000000006c3b28	mov	x20, x0
00000000006c3b2c	ldr	x1, [sp, #0x30]
00000000006c3b30	add	x0, sp, #0x28
00000000006c3b34	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000006c3b38	b	0x6c3b44
00000000006c3b3c	b	0x6c3b40
00000000006c3b40	mov	x20, x0
00000000006c3b44	ldr	x1, [sp, #0x50]
00000000006c3b48	add	x0, sp, #0x48
00000000006c3b4c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000006c3b50	str	x19, [sp, #0x28]
00000000006c3b54	add	x0, sp, #0x28
00000000006c3b58	bl	__ZNSt3__16vectorINS_4pairINS_3setIiNS_4lessIiEENS_9allocatorIiEEEEiEENS5_IS8_EEE16__destroy_vectorclB8ue170006Ev
00000000006c3b5c	mov	x0, x20
00000000006c3b60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::MapAugmentedToOriginalAtomRanks(int*)`

- **符号原名**：`__ZN20ccNautyCanonicalizer31MapAugmentedToOriginalAtomRanksEPi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：171 行

```asm
00000000006c1a90	sub	sp, sp, #0x90
00000000006c1a94	stp	x28, x27, [sp, #0x30]
00000000006c1a98	stp	x26, x25, [sp, #0x40]
00000000006c1a9c	stp	x24, x23, [sp, #0x50]
00000000006c1aa0	stp	x22, x21, [sp, #0x60]
00000000006c1aa4	stp	x20, x19, [sp, #0x70]
00000000006c1aa8	stp	x29, x30, [sp, #0x80]
00000000006c1aac	add	x29, sp, #0x80
00000000006c1ab0	mov	x23, x1
00000000006c1ab4	mov	x19, x0
00000000006c1ab8	ldr	x0, [x0]
00000000006c1abc	ldr	x8, [x0]
00000000006c1ac0	ldr	x8, [x8, #0x130]
00000000006c1ac4	blr	x8
00000000006c1ac8	mov	x20, x0
00000000006c1acc	ldr	x0, [x19, #0x18]
00000000006c1ad0	ldr	x8, [x0]
00000000006c1ad4	ldr	x8, [x8, #0x130]
00000000006c1ad8	blr	x8
00000000006c1adc	mov	x22, x0
00000000006c1ae0	add	x0, x19, #0xa8
00000000006c1ae4	sxtw	x1, w20
00000000006c1ae8	str	x0, [sp, #0x10]
00000000006c1aec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006c1af0	sxtw	x27, w22
00000000006c1af4	stp	xzr, xzr, [sp, #0x18]
00000000006c1af8	str	xzr, [sp, #0x28]
00000000006c1afc	cbz	w22, 0x6c1b8c
00000000006c1b00	tbnz	w27, #0x1f, 0x6c1d18
00000000006c1b04	add	x8, x27, x27, lsl #1
00000000006c1b08	lsl	x24, x8, #2
00000000006c1b0c	mov	x0, x24
00000000006c1b10	bl	0x889298 ; symbol stub for: __Znwm
00000000006c1b14	mov	x22, x0
00000000006c1b18	str	x0, [sp, #0x18]
00000000006c1b1c	sub	x8, x24, #0xc
00000000006c1b20	mov	x9, #-0x5555555555555556
00000000006c1b24	movk	x9, #0xaaab
00000000006c1b28	umulh	x8, x8, x9
00000000006c1b2c	lsr	x8, x8, #3
00000000006c1b30	mov	w9, #0xc
00000000006c1b34	mov	x10, #0xc
00000000006c1b38	madd	x24, x8, x9, x10
00000000006c1b3c	mov	x1, x24
00000000006c1b40	bl	0x889454 ; symbol stub for: _bzero
00000000006c1b44	mov	x21, #0x0
00000000006c1b48	add	x24, x22, x24
00000000006c1b4c	and	x26, x27, #0xffffffff
00000000006c1b50	add	x28, x22, #0x8
00000000006c1b54	ldr	w25, [x23, x21, lsl #2]
00000000006c1b58	mov	x0, x19
00000000006c1b5c	mov	x1, x25
00000000006c1b60	bl	__ZNK20ccNautyCanonicalizer17GetSizeOfFragmentEi
00000000006c1b64	mov	x1, x0
00000000006c1b68	mov	x0, x19
00000000006c1b6c	mov	x2, x25
00000000006c1b70	bl	__ZNK20ccNautyCanonicalizer18AdjustFragmentSizeEii
00000000006c1b74	stp	w21, w25, [x28, #-0x8]
00000000006c1b78	str	w0, [x28], #0xc
00000000006c1b7c	add	x21, x21, #0x1
00000000006c1b80	cmp	x26, x21
00000000006c1b84	b.ne	0x6c1b54
00000000006c1b88	b	0x6c1b94
00000000006c1b8c	mov	x22, #0x0
00000000006c1b90	mov	x24, #0x0
00000000006c1b94	subs	x8, x24, x22
00000000006c1b98	asr	x8, x8, #2
00000000006c1b9c	mov	x9, #-0x5555555555555556
00000000006c1ba0	movk	x9, #0xaaab
00000000006c1ba4	mul	x8, x8, x9
00000000006c1ba8	clz	x8, x8
00000000006c1bac	mov	w9, #0x7e
00000000006c1bb0	sub	x8, x9, x8, lsl #1
00000000006c1bb4	cmp	x24, x22
00000000006c1bb8	csel	x2, xzr, x8, eq
00000000006c1bbc	mov	x0, x22
00000000006c1bc0	mov	x1, x24
00000000006c1bc4	mov	w3, #0x1
00000000006c1bc8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_117AtomBySizeAndRankELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
00000000006c1bcc	cbz	w27, 0x6c1cc4
00000000006c1bd0	mov	x25, #0x0
00000000006c1bd4	mov	w26, #0x0
00000000006c1bd8	add	x9, x19, #0xc0
00000000006c1bdc	add	x8, x19, #0xd0
00000000006c1be0	stp	x8, x9, [sp]
00000000006c1be4	and	x27, x27, #0xffffffff
00000000006c1be8	mov	w28, #0xc
00000000006c1bec	madd	x24, x25, x28, x22
00000000006c1bf0	ldr	w23, [x24, #0x4]!
00000000006c1bf4	cmp	w23, w20
00000000006c1bf8	b.ge	0x6c1cb4
00000000006c1bfc	ldp	x9, x8, [x19, #0xc8]
00000000006c1c00	cmp	x9, x8
00000000006c1c04	b.hs	0x6c1c14
00000000006c1c08	str	w23, [x9], #0x4
00000000006c1c0c	str	x9, [x19, #0xc8]
00000000006c1c10	b	0x6c1ca0
00000000006c1c14	ldr	x10, [sp, #0x8]
00000000006c1c18	ldr	x0, [x10]
00000000006c1c1c	sub	x10, x9, x0
00000000006c1c20	asr	x21, x10, #2
00000000006c1c24	add	x10, x21, #0x1
00000000006c1c28	lsr	x11, x10, #62
00000000006c1c2c	cbnz	x11, 0x6c1d0c
00000000006c1c30	sub	x8, x8, x0
00000000006c1c34	asr	x11, x8, #1
00000000006c1c38	cmp	x11, x10
00000000006c1c3c	csel	x10, x11, x10, hi
00000000006c1c40	mov	x11, #0x7ffffffffffffffc
00000000006c1c44	cmp	x8, x11
00000000006c1c48	mov	x8, #0x3fffffffffffffff
00000000006c1c4c	csel	x1, x10, x8, lo
00000000006c1c50	cbz	x1, 0x6c1c68
00000000006c1c54	ldr	x0, [sp]
00000000006c1c58	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006c1c5c	mov	x8, x0
00000000006c1c60	ldp	x0, x9, [x19, #0xc0]
00000000006c1c64	b	0x6c1c6c
00000000006c1c68	mov	x8, #0x0
00000000006c1c6c	add	x10, x8, x21, lsl #2
00000000006c1c70	mov	x11, x10
00000000006c1c74	str	w23, [x11], #0x4
00000000006c1c78	cmp	x9, x0
00000000006c1c7c	b.eq	0x6c1c8c
00000000006c1c80	ldr	w12, [x9, #-0x4]!
00000000006c1c84	str	w12, [x10, #-0x4]!
00000000006c1c88	b	0x6c1c78
00000000006c1c8c	add	x8, x8, x1, lsl #2
00000000006c1c90	stp	x10, x11, [x19, #0xc0]
00000000006c1c94	str	x8, [x19, #0xd0]
00000000006c1c98	cbz	x0, 0x6c1ca0
00000000006c1c9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c1ca0	ldrsw	x8, [x24]
00000000006c1ca4	ldr	x9, [sp, #0x10]
00000000006c1ca8	ldr	x9, [x9]
00000000006c1cac	str	w26, [x9, x8, lsl #2]
00000000006c1cb0	add	w26, w26, #0x1
00000000006c1cb4	add	x25, x25, #0x1
00000000006c1cb8	cmp	x25, x27
00000000006c1cbc	b.ne	0x6c1bec
00000000006c1cc0	b	0x6c1cc8
00000000006c1cc4	cbz	x22, 0x6c1cec
00000000006c1cc8	mov	x0, x22
00000000006c1ccc	ldp	x29, x30, [sp, #0x80]
00000000006c1cd0	ldp	x20, x19, [sp, #0x70]
00000000006c1cd4	ldp	x22, x21, [sp, #0x60]
00000000006c1cd8	ldp	x24, x23, [sp, #0x50]
00000000006c1cdc	ldp	x26, x25, [sp, #0x40]
00000000006c1ce0	ldp	x28, x27, [sp, #0x30]
00000000006c1ce4	add	sp, sp, #0x90
00000000006c1ce8	b	0x889280 ; symbol stub for: __ZdlPv
00000000006c1cec	ldp	x29, x30, [sp, #0x80]
00000000006c1cf0	ldp	x20, x19, [sp, #0x70]
00000000006c1cf4	ldp	x22, x21, [sp, #0x60]
00000000006c1cf8	ldp	x24, x23, [sp, #0x50]
00000000006c1cfc	ldp	x26, x25, [sp, #0x40]
00000000006c1d00	ldp	x28, x27, [sp, #0x30]
00000000006c1d04	add	sp, sp, #0x90
00000000006c1d08	ret
00000000006c1d0c	ldr	x0, [sp, #0x8]
00000000006c1d10	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000006c1d14	brk	#0x1
00000000006c1d18	bl	__ZNKSt3__16vectorIN12_GLOBAL__N_117AtomBySizeAndRankENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000006c1d1c	b	0x6c1d24
00000000006c1d20	b	0x6c1d24
00000000006c1d24	mov	x19, x0
00000000006c1d28	ldr	x0, [sp, #0x18]
00000000006c1d2c	cbz	x0, 0x6c1d34
00000000006c1d30	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c1d34	mov	x0, x19
00000000006c1d38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::ConvertReactionToMolecule(ccReaction const&)`

- **符号原名**：`__ZN20ccNautyCanonicalizer25ConvertReactionToMoleculeERK10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：169 行

```asm
00000000006c0878	stp	x28, x27, [sp, #-0x60]!
00000000006c087c	stp	x26, x25, [sp, #0x10]
00000000006c0880	stp	x24, x23, [sp, #0x20]
00000000006c0884	stp	x22, x21, [sp, #0x30]
00000000006c0888	stp	x20, x19, [sp, #0x40]
00000000006c088c	stp	x29, x30, [sp, #0x50]
00000000006c0890	add	x29, sp, #0x50
00000000006c0894	mov	x19, x1
00000000006c0898	mov	x20, x0
00000000006c089c	mov	w0, #0x118
00000000006c08a0	bl	0x889298 ; symbol stub for: __Znwm
00000000006c08a4	mov	x21, x0
00000000006c08a8	bl	__ZN10ccMoleculeC1Ev
00000000006c08ac	ldr	x0, [x20, #0x10]
00000000006c08b0	str	x21, [x20, #0x10]
00000000006c08b4	cbz	x0, 0x6c08c4
00000000006c08b8	ldr	x8, [x0]
00000000006c08bc	ldr	x8, [x8, #0x8]
00000000006c08c0	blr	x8
00000000006c08c4	ldr	x8, [x19]
00000000006c08c8	ldr	x8, [x8, #0x130]
00000000006c08cc	mov	x0, x19
00000000006c08d0	blr	x8
00000000006c08d4	mov	x24, x0
00000000006c08d8	add	x21, x20, #0x130
00000000006c08dc	mov	x0, x21
00000000006c08e0	mov	x1, x24
00000000006c08e4	mov	w2, #0x0
00000000006c08e8	mov	w3, #0x1
00000000006c08ec	bl	__ZN5ccSet6ResizeEibb
00000000006c08f0	add	x22, x20, #0x188
00000000006c08f4	mov	x0, x22
00000000006c08f8	mov	x1, x24
00000000006c08fc	mov	w2, #0x0
00000000006c0900	mov	w3, #0x1
00000000006c0904	bl	__ZN5ccSet6ResizeEibb
00000000006c0908	add	x23, x20, #0x1e0
00000000006c090c	mov	x0, x23
00000000006c0910	mov	x1, x24
00000000006c0914	mov	w2, #0x0
00000000006c0918	mov	w3, #0x1
00000000006c091c	bl	__ZN5ccSet6ResizeEibb
00000000006c0920	ldp	x27, x28, [x19, #0xb8]
00000000006c0924	cmp	x27, x28
00000000006c0928	b.eq	0x6c0aec
00000000006c092c	ldr	x25, [x27]
00000000006c0930	mov	x0, x19
00000000006c0934	mov	x1, x25
00000000006c0938	bl	__ZNK10ccReaction10IsReactantEPK10ccMolecule
00000000006c093c	mov	x24, x0
00000000006c0940	mov	x0, x19
00000000006c0944	mov	x1, x25
00000000006c0948	bl	__ZNK10ccReaction9IsProductEPK10ccMolecule
00000000006c094c	mov	x26, x0
00000000006c0950	cbz	w24, 0x6c0960
00000000006c0954	tbz	w26, #0x0, 0x6c0960
00000000006c0958	mov	w26, #0x3
00000000006c095c	b	0x6c09a0
00000000006c0960	mov	x0, x19
00000000006c0964	mov	x1, x25
00000000006c0968	bl	__ZNK10ccReaction12IsAboveArrowEPK10ccMolecule
00000000006c096c	tbz	w0, #0x0, 0x6c0978
00000000006c0970	mov	w26, #0x1
00000000006c0974	b	0x6c09a0
00000000006c0978	mov	x0, x19
00000000006c097c	mov	x1, x25
00000000006c0980	bl	__ZNK10ccReaction12IsBelowArrowEPK10ccMolecule
00000000006c0984	orr	w8, w0, w24
00000000006c0988	cmp	w26, #0x0
00000000006c098c	mov	w9, #0x4
00000000006c0990	mov	w10, #0x2
00000000006c0994	csel	w9, w10, w9, ne
00000000006c0998	cmp	w8, #0x0
00000000006c099c	csel	w26, w0, w9, ne
00000000006c09a0	ldr	x0, [x20, #0x10]
00000000006c09a4	ldr	x8, [x0]
00000000006c09a8	ldr	x8, [x8, #0x130]
00000000006c09ac	blr	x8
00000000006c09b0	mov	x24, x0
00000000006c09b4	ldr	x0, [x20, #0x10]
00000000006c09b8	ldr	x8, [x0]
00000000006c09bc	ldr	x8, [x8, #0x150]
00000000006c09c0	mov	x1, x25
00000000006c09c4	mov	w2, #0x0
00000000006c09c8	mov	x3, #0x0
00000000006c09cc	mov	x4, #0x0
00000000006c09d0	mov	x5, #0x0
00000000006c09d4	mov	w6, #0x0
00000000006c09d8	mov	w7, #-0x1
00000000006c09dc	blr	x8
00000000006c09e0	ldr	x0, [x20, #0x10]
00000000006c09e4	ldr	x8, [x0]
00000000006c09e8	ldr	x8, [x8, #0x130]
00000000006c09ec	blr	x8
00000000006c09f0	cmp	w26, #0x3
00000000006c09f4	b.hi	0x6c0ae4
00000000006c09f8	mov	w8, w26
00000000006c09fc	adrp	x11, 682 ; 0x96a000
00000000006c0a00	add	x11, x11, #0x1ac
00000000006c0a04	adr	x9, #16
00000000006c0a08	ldrb	w10, [x11, x8]
00000000006c0a0c	add	x9, x9, x10, lsl #2
00000000006c0a10	br	x9
00000000006c0a14	ldr	x0, [x20, #0x10]
00000000006c0a18	ldr	x8, [x0]
00000000006c0a1c	ldr	x8, [x8, #0x130]
00000000006c0a20	blr	x8
00000000006c0a24	cmp	w24, w0
00000000006c0a28	b.ge	0x6c0ae4
00000000006c0a2c	mov	x0, x21
00000000006c0a30	mov	x1, x24
00000000006c0a34	mov	w2, #0x1
00000000006c0a38	bl	__ZN5ccSet6SetMemEib
00000000006c0a3c	add	w24, w24, #0x1
00000000006c0a40	b	0x6c0a14
00000000006c0a44	ldr	x0, [x20, #0x10]
00000000006c0a48	ldr	x8, [x0]
00000000006c0a4c	ldr	x8, [x8, #0x130]
00000000006c0a50	blr	x8
00000000006c0a54	cmp	w24, w0
00000000006c0a58	b.ge	0x6c0ae4
00000000006c0a5c	mov	x0, x22
00000000006c0a60	mov	x1, x24
00000000006c0a64	mov	w2, #0x1
00000000006c0a68	bl	__ZN5ccSet6SetMemEib
00000000006c0a6c	add	w24, w24, #0x1
00000000006c0a70	b	0x6c0a44
00000000006c0a74	ldr	x0, [x20, #0x10]
00000000006c0a78	ldr	x8, [x0]
00000000006c0a7c	ldr	x8, [x8, #0x130]
00000000006c0a80	blr	x8
00000000006c0a84	cmp	w24, w0
00000000006c0a88	b.ge	0x6c0ae4
00000000006c0a8c	mov	x0, x23
00000000006c0a90	mov	x1, x24
00000000006c0a94	mov	w2, #0x1
00000000006c0a98	bl	__ZN5ccSet6SetMemEib
00000000006c0a9c	add	w24, w24, #0x1
00000000006c0aa0	b	0x6c0a74
00000000006c0aa4	ldr	x0, [x20, #0x10]
00000000006c0aa8	ldr	x8, [x0]
00000000006c0aac	ldr	x8, [x8, #0x130]
00000000006c0ab0	blr	x8
00000000006c0ab4	cmp	w24, w0
00000000006c0ab8	b.ge	0x6c0ae4
00000000006c0abc	mov	x0, x21
00000000006c0ac0	mov	x1, x24
00000000006c0ac4	mov	w2, #0x1
00000000006c0ac8	bl	__ZN5ccSet6SetMemEib
00000000006c0acc	mov	x0, x23
00000000006c0ad0	mov	x1, x24
00000000006c0ad4	mov	w2, #0x1
00000000006c0ad8	bl	__ZN5ccSet6SetMemEib
00000000006c0adc	add	w24, w24, #0x1
00000000006c0ae0	b	0x6c0aa4
00000000006c0ae4	add	x27, x27, #0x8
00000000006c0ae8	b	0x6c0924
00000000006c0aec	ldp	x29, x30, [sp, #0x50]
00000000006c0af0	ldp	x20, x19, [sp, #0x40]
00000000006c0af4	ldp	x22, x21, [sp, #0x30]
00000000006c0af8	ldp	x24, x23, [sp, #0x20]
00000000006c0afc	ldp	x26, x25, [sp, #0x10]
00000000006c0b00	ldp	x28, x27, [sp], #0x60
00000000006c0b04	ret
00000000006c0b08	mov	x19, x0
00000000006c0b0c	mov	x0, x21
00000000006c0b10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c0b14	mov	x0, x19
00000000006c0b18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::ExpandStoich(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN20ccNautyCanonicalizer12ExpandStoichERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
00000000006c0660	stp	x24, x23, [sp, #-0x40]!
00000000006c0664	stp	x22, x21, [sp, #0x10]
00000000006c0668	stp	x20, x19, [sp, #0x20]
00000000006c066c	stp	x29, x30, [sp, #0x30]
00000000006c0670	add	x29, sp, #0x30
00000000006c0674	sub	sp, sp, #0x240
00000000006c0678	mov	x22, x1
00000000006c067c	mov	x19, x0
00000000006c0680	mov	x0, x1
00000000006c0684	mov	w1, #0x0
00000000006c0688	bl	__ZNK20ccMoleculeOrReaction5CloneEj
00000000006c068c	mov	x20, x0
00000000006c0690	ldr	x8, [x22]
00000000006c0694	ldr	x8, [x8, #0x128]
00000000006c0698	mov	x0, x22
00000000006c069c	blr	x8
00000000006c06a0	tbnz	w0, #0x0, 0x6c0820
00000000006c06a4	ldr	x8, [x20]
00000000006c06a8	ldr	x8, [x8, #0x130]
00000000006c06ac	mov	x0, x20
00000000006c06b0	blr	x8
00000000006c06b4	mov	x21, x0
00000000006c06b8	ldrb	w8, [x22, #0x31]
00000000006c06bc	tbnz	w8, #0x5, 0x6c0740
00000000006c06c0	ldr	x8, [x20]
00000000006c06c4	ldr	x8, [x8, #0xc8]
00000000006c06c8	mov	x0, x20
00000000006c06cc	mov	x1, #0x0
00000000006c06d0	blr	x8
00000000006c06d4	cbz	x0, 0x6c070c
00000000006c06d8	mov	x23, x0
00000000006c06dc	ldrb	w8, [x23, #0x31]
00000000006c06e0	tbnz	w8, #0x5, 0x6c0740
00000000006c06e4	mov	x0, x23
00000000006c06e8	bl	__ZNK10ccMolecule16HasStoichiometryEv
00000000006c06ec	tbnz	w0, #0x0, 0x6c0740
00000000006c06f0	ldr	x8, [x20]
00000000006c06f4	ldr	x8, [x8, #0xc8]
00000000006c06f8	mov	x0, x20
00000000006c06fc	mov	x1, x23
00000000006c0700	blr	x8
00000000006c0704	mov	x23, x0
00000000006c0708	cbnz	x0, 0x6c06dc
00000000006c070c	cmp	w21, #0x3c
00000000006c0710	b.lt	0x6c0740
00000000006c0714	mov	x1, x22
00000000006c0718	bl	__ZN20ccNautyCanonicalizer14ContractStoichERK20ccMoleculeOrReaction
00000000006c071c	mov	x22, x0
00000000006c0720	ldr	x8, [x0]
00000000006c0724	ldr	x8, [x8, #0x130]
00000000006c0728	blr	x8
00000000006c072c	mov	x21, x0
00000000006c0730	ldr	x8, [x22]
00000000006c0734	ldr	x8, [x8, #0x8]
00000000006c0738	mov	x0, x22
00000000006c073c	blr	x8
00000000006c0740	ldr	x8, [x20]
00000000006c0744	ldr	x8, [x8, #0xc8]
00000000006c0748	mov	x0, x20
00000000006c074c	mov	x1, #0x0
00000000006c0750	blr	x8
00000000006c0754	cbz	x0, 0x6c07e8
00000000006c0758	mov	x22, x0
00000000006c075c	adrp	x23, 821 ; 0x9f5000
00000000006c0760	add	x23, x23, #0xca0
00000000006c0764	mov	x0, x22
00000000006c0768	bl	__ZNK10ccMolecule16HasStoichiometryEv
00000000006c076c	cbz	w0, 0x6c07cc
00000000006c0770	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000006c0774	add	x0, sp, #0x60
00000000006c0778	mov	x1, x22
00000000006c077c	mov	x2, x23
00000000006c0780	mov	w3, #0x0
00000000006c0784	bl	__ZN19ccNormalizationInfoC1ER10ccMoleculeRK5ccSett
00000000006c0788	add	x0, sp, #0x8
00000000006c078c	mov	w1, #0x40
00000000006c0790	bl	__ZN5ccSetC1Ei
00000000006c0794	add	x0, sp, #0x8
00000000006c0798	mov	w1, #0x3e
00000000006c079c	mov	w2, #0x1
00000000006c07a0	bl	__ZN5ccSet6SetMemEib
00000000006c07a4	add	x0, sp, #0x60
00000000006c07a8	add	x1, sp, #0x8
00000000006c07ac	bl	__ZN19ccNormalizationInfo14SetActiveRulesERK5ccSet
00000000006c07b0	add	x0, sp, #0x60
00000000006c07b4	mov	w1, #0x10
00000000006c07b8	bl	__Z11ccNormalizeR19ccNormalizationInfoPP5ccErr
00000000006c07bc	add	x0, sp, #0x8
00000000006c07c0	bl	__ZN5ccSetD1Ev
00000000006c07c4	add	x0, sp, #0x60
00000000006c07c8	bl	__ZN19ccNormalizationInfoD1Ev
00000000006c07cc	ldr	x8, [x20]
00000000006c07d0	ldr	x8, [x8, #0xc8]
00000000006c07d4	mov	x0, x20
00000000006c07d8	mov	x1, x22
00000000006c07dc	blr	x8
00000000006c07e0	mov	x22, x0
00000000006c07e4	cbnz	x0, 0x6c0764
00000000006c07e8	ldr	x8, [x20]
00000000006c07ec	ldr	x8, [x8, #0x130]
00000000006c07f0	mov	x0, x20
00000000006c07f4	blr	x8
00000000006c07f8	cmp	w0, #0x3b
00000000006c07fc	b.le	0x6c0820
00000000006c0800	scvtf	d0, w21
00000000006c0804	scvtf	d1, w0
00000000006c0808	fdiv	d0, d1, d0
00000000006c080c	fmov	d1, #3.00000000
00000000006c0810	fcmp	d0, d1
00000000006c0814	b.lt	0x6c0820
00000000006c0818	mov	w8, #0x1
00000000006c081c	strb	w8, [x19, #0x4e0]
00000000006c0820	mov	x0, x20
00000000006c0824	add	sp, sp, #0x240
00000000006c0828	ldp	x29, x30, [sp, #0x30]
00000000006c082c	ldp	x20, x19, [sp, #0x20]
00000000006c0830	ldp	x22, x21, [sp, #0x10]
00000000006c0834	ldp	x24, x23, [sp], #0x40
00000000006c0838	ret
00000000006c083c	mov	x19, x0
00000000006c0840	ldr	x8, [x22]
00000000006c0844	ldr	x8, [x8, #0x8]
00000000006c0848	mov	x0, x22
00000000006c084c	blr	x8
00000000006c0850	b	0x6c0870
00000000006c0854	mov	x19, x0
00000000006c0858	b	0x6c0868
00000000006c085c	mov	x19, x0
00000000006c0860	add	x0, sp, #0x8
00000000006c0864	bl	__ZN5ccSetD1Ev
00000000006c0868	add	x0, sp, #0x60
00000000006c086c	bl	__ZN19ccNormalizationInfoD1Ev
00000000006c0870	mov	x0, x19
00000000006c0874	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::AddNodesForNautyMultipleBonds()`

- **符号原名**：`__ZN20ccNautyCanonicalizer29AddNodesForNautyMultipleBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000006c1de4	stp	x24, x23, [sp, #-0x40]!
00000000006c1de8	stp	x22, x21, [sp, #0x10]
00000000006c1dec	stp	x20, x19, [sp, #0x20]
00000000006c1df0	stp	x29, x30, [sp, #0x30]
00000000006c1df4	add	x29, sp, #0x30
00000000006c1df8	ldr	x8, [x0, #0x18]
00000000006c1dfc	cbz	x8, 0x6c1f68
00000000006c1e00	mov	x19, x0
00000000006c1e04	ldr	x0, [x0]
00000000006c1e08	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
00000000006c1e0c	mov	x21, x0
00000000006c1e10	ldr	x0, [x19]
00000000006c1e14	ldr	x8, [x0]
00000000006c1e18	ldr	x8, [x8, #0x138]
00000000006c1e1c	blr	x8
00000000006c1e20	mov	x20, x0
00000000006c1e24	cmp	w0, #0x1
00000000006c1e28	b.lt	0x6c1f1c
00000000006c1e2c	mov	w22, #0x0
00000000006c1e30	mov	w24, #0x1
00000000006c1e34	ldr	x0, [x19, #0x18]
00000000006c1e38	ldr	x8, [x0]
00000000006c1e3c	ldr	x8, [x8, #0x1a0]
00000000006c1e40	mov	x1, x22
00000000006c1e44	blr	x8
00000000006c1e48	mov	x23, x0
00000000006c1e4c	mov	x0, x21
00000000006c1e50	mov	x1, x22
00000000006c1e54	bl	__ZNK17ccAromaticityInfo14IsBondAromaticEi
00000000006c1e58	tbz	w0, #0x0, 0x6c1e64
00000000006c1e5c	mov	w2, #0xf6
00000000006c1e60	b	0x6c1f00
00000000006c1e64	ldr	x0, [x19]
00000000006c1e68	ldr	x8, [x0]
00000000006c1e6c	ldr	x8, [x8, #0x1a0]
00000000006c1e70	mov	x1, x22
00000000006c1e74	blr	x8
00000000006c1e78	ldr	w8, [x0, #0x1c]
00000000006c1e7c	cmp	w8, #0x2
00000000006c1e80	b.ne	0x6c1e8c
00000000006c1e84	mov	w2, #0xf7
00000000006c1e88	b	0x6c1f00
00000000006c1e8c	ldr	x0, [x19]
00000000006c1e90	ldr	x8, [x0]
00000000006c1e94	ldr	x8, [x8, #0x1a0]
00000000006c1e98	mov	x1, x22
00000000006c1e9c	blr	x8
00000000006c1ea0	ldr	w8, [x0, #0x1c]
00000000006c1ea4	cmp	w8, #0x3
00000000006c1ea8	b.ne	0x6c1eb4
00000000006c1eac	mov	w2, #0xf8
00000000006c1eb0	b	0x6c1f00
00000000006c1eb4	ldr	x0, [x19]
00000000006c1eb8	ldr	x8, [x0]
00000000006c1ebc	ldr	x8, [x8, #0x1a0]
00000000006c1ec0	mov	x1, x22
00000000006c1ec4	blr	x8
00000000006c1ec8	ldr	w8, [x0, #0x1c]
00000000006c1ecc	cmp	w8, #0x5
00000000006c1ed0	b.ne	0x6c1edc
00000000006c1ed4	mov	w2, #0x77
00000000006c1ed8	b	0x6c1f00
00000000006c1edc	ldr	x0, [x19]
00000000006c1ee0	ldr	x8, [x0]
00000000006c1ee4	ldr	x8, [x8, #0x1a0]
00000000006c1ee8	mov	x1, x22
00000000006c1eec	blr	x8
00000000006c1ef0	ldr	w8, [x0, #0x1c]
00000000006c1ef4	cmp	w8, #0x8
00000000006c1ef8	b.ne	0x6c1f10
00000000006c1efc	mov	w2, #0x78
00000000006c1f00	str	w24, [x23, #0x1c]
00000000006c1f04	mov	x0, x19
00000000006c1f08	mov	x1, x22
00000000006c1f0c	bl	__ZN20ccNautyCanonicalizer12AddGhostAtomEij
00000000006c1f10	add	w22, w22, #0x1
00000000006c1f14	cmp	w20, w22
00000000006c1f18	b.ne	0x6c1e34
00000000006c1f1c	ldr	x0, [x19, #0x18]
00000000006c1f20	ldr	x8, [x0]
00000000006c1f24	ldr	x8, [x8, #0x138]
00000000006c1f28	blr	x8
00000000006c1f2c	cmp	w0, w20
00000000006c1f30	b.le	0x6c1f54
00000000006c1f34	ldr	x0, [x19, #0x18]
00000000006c1f38	ldr	x8, [x0]
00000000006c1f3c	ldr	x1, [x8, #0x28]
00000000006c1f40	ldp	x29, x30, [sp, #0x30]
00000000006c1f44	ldp	x20, x19, [sp, #0x20]
00000000006c1f48	ldp	x22, x21, [sp, #0x10]
00000000006c1f4c	ldp	x24, x23, [sp], #0x40
00000000006c1f50	br	x1
00000000006c1f54	ldp	x29, x30, [sp, #0x30]
00000000006c1f58	ldp	x20, x19, [sp, #0x20]
00000000006c1f5c	ldp	x22, x21, [sp, #0x10]
00000000006c1f60	ldp	x24, x23, [sp], #0x40
00000000006c1f64	ret
00000000006c1f68	mov	w0, #0x10
00000000006c1f6c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006c1f70	mov	x19, x0
00000000006c1f74	adrp	x1, 635 ; 0x93c000
00000000006c1f78	add	x1, x1, #0xcc2 ; literal pool for: "ProcessBondsColors Error! No valid ccMolecule!"
00000000006c1f7c	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000006c1f80	adrp	x1, 739 ; 0x9a4000
00000000006c1f84	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000006c1f88	adrp	x2, 739 ; 0x9a4000
00000000006c1f8c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000006c1f90	mov	x0, x19
00000000006c1f94	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006c1f98	mov	x20, x0
00000000006c1f9c	mov	x0, x19
00000000006c1fa0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006c1fa4	mov	x0, x20
00000000006c1fa8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::GenerateCanonicalCode()`

- **符号原名**：`__ZN20ccNautyCanonicalizer21GenerateCanonicalCodeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：112 行

```asm
00000000006c2f10	sub	sp, sp, #0x190
00000000006c2f14	stp	x28, x27, [sp, #0x150]
00000000006c2f18	stp	x22, x21, [sp, #0x160]
00000000006c2f1c	stp	x20, x19, [sp, #0x170]
00000000006c2f20	stp	x29, x30, [sp, #0x180]
00000000006c2f24	add	x29, sp, #0x180
00000000006c2f28	mov	x20, x0
00000000006c2f2c	ldp	x19, x21, [x0, #0x108]
00000000006c2f30	add	x0, sp, #0x48
00000000006c2f34	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000006c2f38	mov	x22, #0x0
00000000006c2f3c	lsr	x8, x19, x22
00000000006c2f40	strb	w8, [sp, #0x30]
00000000006c2f44	add	x0, sp, #0x48
00000000006c2f48	add	x1, sp, #0x30
00000000006c2f4c	mov	w2, #0x1
00000000006c2f50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c2f54	lsr	x8, x21, x22
00000000006c2f58	strb	w8, [sp, #0x30]
00000000006c2f5c	add	x0, sp, #0x48
00000000006c2f60	add	x1, sp, #0x30
00000000006c2f64	mov	w2, #0x1
00000000006c2f68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006c2f6c	add	x22, x22, #0x8
00000000006c2f70	cmp	x22, #0x40
00000000006c2f74	b.ne	0x6c2f3c
00000000006c2f78	add	x8, sp, #0x48
00000000006c2f7c	add	x19, x8, #0x8
00000000006c2f80	add	x21, sp, #0x8
00000000006c2f84	add	x8, sp, #0x8
00000000006c2f88	mov	x0, x19
00000000006c2f8c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006c2f90	str	xzr, [sp, #0x20]
00000000006c2f94	ldrb	w8, [sp, #0x1f]
00000000006c2f98	sxtb	w9, w8
00000000006c2f9c	ldp	x10, x11, [sp, #0x8]
00000000006c2fa0	cmp	w9, #0x0
00000000006c2fa4	csel	x0, x10, x21, lt
00000000006c2fa8	csel	x1, x11, x8, lt
00000000006c2fac	add	x2, sp, #0x20
00000000006c2fb0	mov	w3, #0x0
00000000006c2fb4	mov	w4, #0x0
00000000006c2fb8	bl	__Z18csBase64Encode_ExtPKclRPcbj
00000000006c2fbc	mov	x2, x0
00000000006c2fc0	str	x0, [sp, #0x28]
00000000006c2fc4	ldr	x1, [sp, #0x20]
00000000006c2fc8	add	x0, sp, #0x30
00000000006c2fcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000006c2fd0	add	x21, x20, #0x118
00000000006c2fd4	ldrsb	w8, [x20, #0x12f]
00000000006c2fd8	tbz	w8, #0x1f, 0x6c2fe4
00000000006c2fdc	ldr	x0, [x21]
00000000006c2fe0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c2fe4	ldr	q0, [sp, #0x30]
00000000006c2fe8	str	q0, [x21]
00000000006c2fec	ldr	x8, [sp, #0x40]
00000000006c2ff0	str	x8, [x21, #0x10]
00000000006c2ff4	strb	wzr, [sp, #0x47]
00000000006c2ff8	strb	wzr, [sp, #0x30]
00000000006c2ffc	ldr	x0, [sp, #0x20]
00000000006c3000	cbz	x0, 0x6c3008
00000000006c3004	bl	0x889274 ; symbol stub for: __ZdaPv
00000000006c3008	ldrsb	w8, [sp, #0x1f]
00000000006c300c	tbz	w8, #0x1f, 0x6c3018
00000000006c3010	ldr	x0, [sp, #0x8]
00000000006c3014	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c3018	adrp	x20, 789 ; 0x9d8000
00000000006c301c	add	x20, x20, #0x6c8
00000000006c3020	ldr	x8, [x20]
00000000006c3024	str	x8, [sp, #0x48]
00000000006c3028	ldr	x9, [x20, #0x18]
00000000006c302c	ldur	x8, [x8, #-0x18]
00000000006c3030	add	x21, sp, #0x48
00000000006c3034	str	x9, [x21, x8]
00000000006c3038	adrp	x8, 789 ; 0x9d8000
00000000006c303c	add	x8, x8, #0x750
00000000006c3040	add	x8, x8, #0x10
00000000006c3044	str	x8, [sp, #0x50]
00000000006c3048	ldrsb	w8, [sp, #0xa7]
00000000006c304c	tbz	w8, #0x1f, 0x6c3058
00000000006c3050	ldr	x0, [sp, #0x90]
00000000006c3054	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c3058	mov	x0, x19
00000000006c305c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006c3060	add	x1, x20, #0x8
00000000006c3064	add	x0, sp, #0x48
00000000006c3068	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006c306c	add	x0, x21, #0x70
00000000006c3070	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006c3074	ldp	x29, x30, [sp, #0x180]
00000000006c3078	ldp	x20, x19, [sp, #0x170]
00000000006c307c	ldp	x22, x21, [sp, #0x160]
00000000006c3080	ldp	x28, x27, [sp, #0x150]
00000000006c3084	add	sp, sp, #0x190
00000000006c3088	ret
00000000006c308c	mov	x19, x0
00000000006c3090	ldr	x0, [sp, #0x20]
00000000006c3094	cbz	x0, 0x6c30a4
00000000006c3098	bl	0x889274 ; symbol stub for: __ZdaPv
00000000006c309c	b	0x6c30a4
00000000006c30a0	mov	x19, x0
00000000006c30a4	ldrsb	w8, [sp, #0x1f]
00000000006c30a8	tbz	w8, #0x1f, 0x6c30c0
00000000006c30ac	ldr	x0, [sp, #0x8]
00000000006c30b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c30b4	b	0x6c30c0
00000000006c30b8	b	0x6c30bc
00000000006c30bc	mov	x19, x0
00000000006c30c0	add	x0, sp, #0x48
00000000006c30c4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006c30c8	mov	x0, x19
00000000006c30cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::ccNautyCanonicalizer(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN20ccNautyCanonicalizerC2ERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000006c04ac	sub	sp, sp, #0x90
00000000006c04b0	stp	x22, x21, [sp, #0x60]
00000000006c04b4	stp	x20, x19, [sp, #0x70]
00000000006c04b8	stp	x29, x30, [sp, #0x80]
00000000006c04bc	add	x29, sp, #0x80
00000000006c04c0	mov	x20, x1
00000000006c04c4	mov	x19, x0
00000000006c04c8	bl	__ZN20ccNautyCanonicalizerC2Ev
00000000006c04cc	mov	x1, x20
00000000006c04d0	bl	__ZN20ccNautyCanonicalizer12ExpandStoichERK20ccMoleculeOrReaction
00000000006c04d4	mov	x20, x0
00000000006c04d8	ldr	x8, [x0]
00000000006c04dc	ldr	x8, [x8, #0x20]
00000000006c04e0	blr	x8
00000000006c04e4	cbz	w0, 0x6c0520
00000000006c04e8	mov	x0, x19
00000000006c04ec	mov	x1, x20
00000000006c04f0	bl	__ZN20ccNautyCanonicalizer25ConvertReactionToMoleculeERK10ccReaction
00000000006c04f4	ldr	x0, [x19, #0x10]
00000000006c04f8	mov	w1, #0x0
00000000006c04fc	bl	__ZNK10ccMolecule5CloneEj
00000000006c0500	mov	x8, x0
00000000006c0504	ldr	x0, [x19]
00000000006c0508	str	x8, [x19]
00000000006c050c	cbz	x0, 0x6c0598
00000000006c0510	ldr	x8, [x0]
00000000006c0514	ldr	x8, [x8, #0x8]
00000000006c0518	blr	x8
00000000006c051c	b	0x6c0598
00000000006c0520	mov	x0, x20
00000000006c0524	mov	w1, #0x0
00000000006c0528	bl	__ZNK10ccMolecule5CloneEj
00000000006c052c	ldr	x8, [x19]
00000000006c0530	str	x0, [x19]
00000000006c0534	cbz	x8, 0x6c054c
00000000006c0538	ldr	x9, [x8]
00000000006c053c	ldr	x9, [x9, #0x8]
00000000006c0540	mov	x0, x8
00000000006c0544	blr	x9
00000000006c0548	ldr	x0, [x19]
00000000006c054c	ldr	x8, [x0]
00000000006c0550	ldr	x8, [x8, #0x130]
00000000006c0554	blr	x8
00000000006c0558	mov	x21, x0
00000000006c055c	add	x0, x19, #0x130
00000000006c0560	mov	x1, x21
00000000006c0564	mov	w2, #0x0
00000000006c0568	mov	w3, #0x1
00000000006c056c	bl	__ZN5ccSet6ResizeEibb
00000000006c0570	add	x0, x19, #0x188
00000000006c0574	mov	x1, x21
00000000006c0578	mov	w2, #0x0
00000000006c057c	mov	w3, #0x1
00000000006c0580	bl	__ZN5ccSet6ResizeEibb
00000000006c0584	add	x0, x19, #0x1e0
00000000006c0588	mov	x1, x21
00000000006c058c	mov	w2, #0x0
00000000006c0590	mov	w3, #0x1
00000000006c0594	bl	__ZN5ccSet6ResizeEibb
00000000006c0598	ldr	x0, [x19]
00000000006c059c	add	x8, sp, #0x8
00000000006c05a0	mov	w1, #0x3038
00000000006c05a4	movk	w1, #0x8, lsl #16
00000000006c05a8	mov	x2, #0x0
00000000006c05ac	bl	__Z26ccFindFeaturelessHydrogensRK10ccMoleculejPK5ccSet
00000000006c05b0	add	x0, x19, #0x50
00000000006c05b4	add	x1, sp, #0x8
00000000006c05b8	bl	__ZN5ccSetaSERKS_
00000000006c05bc	add	x0, sp, #0x8
00000000006c05c0	bl	__ZN5ccSetD1Ev
00000000006c05c4	mov	x0, x19
00000000006c05c8	bl	__ZN20ccNautyCanonicalizer16MeasureFragmentsEv
00000000006c05cc	mov	x0, x19
00000000006c05d0	bl	__ZN20ccNautyCanonicalizer14CreateRingInfoEv
00000000006c05d4	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000006c05d8	mov	x0, x19
00000000006c05dc	bl	__ZN20ccNautyCanonicalizer16CreateStereoInfoEv
00000000006c05e0	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000006c05e4	mov	x0, x19
00000000006c05e8	bl	__ZN20ccNautyCanonicalizer28ComputeCanonicalOrderAndCodeEv
00000000006c05ec	ldr	x8, [x20]
00000000006c05f0	ldr	x8, [x8, #0x8]
00000000006c05f4	mov	x0, x20
00000000006c05f8	blr	x8
00000000006c05fc	mov	x0, x19
00000000006c0600	ldp	x29, x30, [sp, #0x80]
00000000006c0604	ldp	x20, x19, [sp, #0x70]
00000000006c0608	ldp	x22, x21, [sp, #0x60]
00000000006c060c	add	sp, sp, #0x90
00000000006c0610	ret
00000000006c0614	b	0x6c063c
00000000006c0618	mov	x21, x0
00000000006c061c	add	x0, sp, #0x8
00000000006c0620	bl	__ZN5ccSetD1Ev
00000000006c0624	b	0x6c0640
00000000006c0628	b	0x6c063c
00000000006c062c	b	0x6c063c
00000000006c0630	mov	x21, x0
00000000006c0634	b	0x6c0650
00000000006c0638	b	0x6c063c
00000000006c063c	mov	x21, x0
00000000006c0640	ldr	x8, [x20]
00000000006c0644	ldr	x8, [x8, #0x8]
00000000006c0648	mov	x0, x20
00000000006c064c	blr	x8
00000000006c0650	mov	x0, x19
00000000006c0654	bl	__ZN20ccNautyCanonicalizerD2Ev
00000000006c0658	mov	x0, x21
00000000006c065c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::ccNautyCanonicalizer(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN20ccNautyCanonicalizerC1ERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000006c17bc	sub	sp, sp, #0x90
00000000006c17c0	stp	x22, x21, [sp, #0x60]
00000000006c17c4	stp	x20, x19, [sp, #0x70]
00000000006c17c8	stp	x29, x30, [sp, #0x80]
00000000006c17cc	add	x29, sp, #0x80
00000000006c17d0	mov	x20, x1
00000000006c17d4	mov	x19, x0
00000000006c17d8	bl	__ZN20ccNautyCanonicalizerC2Ev
00000000006c17dc	mov	x1, x20
00000000006c17e0	bl	__ZN20ccNautyCanonicalizer12ExpandStoichERK20ccMoleculeOrReaction
00000000006c17e4	mov	x20, x0
00000000006c17e8	ldr	x8, [x0]
00000000006c17ec	ldr	x8, [x8, #0x20]
00000000006c17f0	blr	x8
00000000006c17f4	cbz	w0, 0x6c1830
00000000006c17f8	mov	x0, x19
00000000006c17fc	mov	x1, x20
00000000006c1800	bl	__ZN20ccNautyCanonicalizer25ConvertReactionToMoleculeERK10ccReaction
00000000006c1804	ldr	x0, [x19, #0x10]
00000000006c1808	mov	w1, #0x0
00000000006c180c	bl	__ZNK10ccMolecule5CloneEj
00000000006c1810	mov	x8, x0
00000000006c1814	ldr	x0, [x19]
00000000006c1818	str	x8, [x19]
00000000006c181c	cbz	x0, 0x6c18a8
00000000006c1820	ldr	x8, [x0]
00000000006c1824	ldr	x8, [x8, #0x8]
00000000006c1828	blr	x8
00000000006c182c	b	0x6c18a8
00000000006c1830	mov	x0, x20
00000000006c1834	mov	w1, #0x0
00000000006c1838	bl	__ZNK10ccMolecule5CloneEj
00000000006c183c	ldr	x8, [x19]
00000000006c1840	str	x0, [x19]
00000000006c1844	cbz	x8, 0x6c185c
00000000006c1848	ldr	x9, [x8]
00000000006c184c	ldr	x9, [x9, #0x8]
00000000006c1850	mov	x0, x8
00000000006c1854	blr	x9
00000000006c1858	ldr	x0, [x19]
00000000006c185c	ldr	x8, [x0]
00000000006c1860	ldr	x8, [x8, #0x130]
00000000006c1864	blr	x8
00000000006c1868	mov	x21, x0
00000000006c186c	add	x0, x19, #0x130
00000000006c1870	mov	x1, x21
00000000006c1874	mov	w2, #0x0
00000000006c1878	mov	w3, #0x1
00000000006c187c	bl	__ZN5ccSet6ResizeEibb
00000000006c1880	add	x0, x19, #0x188
00000000006c1884	mov	x1, x21
00000000006c1888	mov	w2, #0x0
00000000006c188c	mov	w3, #0x1
00000000006c1890	bl	__ZN5ccSet6ResizeEibb
00000000006c1894	add	x0, x19, #0x1e0
00000000006c1898	mov	x1, x21
00000000006c189c	mov	w2, #0x0
00000000006c18a0	mov	w3, #0x1
00000000006c18a4	bl	__ZN5ccSet6ResizeEibb
00000000006c18a8	ldr	x0, [x19]
00000000006c18ac	add	x8, sp, #0x8
00000000006c18b0	mov	w1, #0x3038
00000000006c18b4	movk	w1, #0x8, lsl #16
00000000006c18b8	mov	x2, #0x0
00000000006c18bc	bl	__Z26ccFindFeaturelessHydrogensRK10ccMoleculejPK5ccSet
00000000006c18c0	add	x0, x19, #0x50
00000000006c18c4	add	x1, sp, #0x8
00000000006c18c8	bl	__ZN5ccSetaSERKS_
00000000006c18cc	add	x0, sp, #0x8
00000000006c18d0	bl	__ZN5ccSetD1Ev
00000000006c18d4	mov	x0, x19
00000000006c18d8	bl	__ZN20ccNautyCanonicalizer16MeasureFragmentsEv
00000000006c18dc	mov	x0, x19
00000000006c18e0	bl	__ZN20ccNautyCanonicalizer14CreateRingInfoEv
00000000006c18e4	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000006c18e8	mov	x0, x19
00000000006c18ec	bl	__ZN20ccNautyCanonicalizer16CreateStereoInfoEv
00000000006c18f0	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000006c18f4	mov	x0, x19
00000000006c18f8	bl	__ZN20ccNautyCanonicalizer28ComputeCanonicalOrderAndCodeEv
00000000006c18fc	ldr	x8, [x20]
00000000006c1900	ldr	x8, [x8, #0x8]
00000000006c1904	mov	x0, x20
00000000006c1908	blr	x8
00000000006c190c	mov	x0, x19
00000000006c1910	ldp	x29, x30, [sp, #0x80]
00000000006c1914	ldp	x20, x19, [sp, #0x70]
00000000006c1918	ldp	x22, x21, [sp, #0x60]
00000000006c191c	add	sp, sp, #0x90
00000000006c1920	ret
00000000006c1924	b	0x6c194c
00000000006c1928	mov	x21, x0
00000000006c192c	add	x0, sp, #0x8
00000000006c1930	bl	__ZN5ccSetD1Ev
00000000006c1934	b	0x6c1950
00000000006c1938	b	0x6c194c
00000000006c193c	b	0x6c194c
00000000006c1940	mov	x21, x0
00000000006c1944	b	0x6c1960
00000000006c1948	b	0x6c194c
00000000006c194c	mov	x21, x0
00000000006c1950	ldr	x8, [x20]
00000000006c1954	ldr	x8, [x8, #0x8]
00000000006c1958	mov	x0, x20
00000000006c195c	blr	x8
00000000006c1960	mov	x0, x19
00000000006c1964	bl	__ZN20ccNautyCanonicalizerD2Ev
00000000006c1968	mov	x0, x21
00000000006c196c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::~ccNautyCanonicalizer()`

- **符号原名**：`__ZN20ccNautyCanonicalizerD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：99 行

```asm
00000000002d3c1c	stp	x20, x19, [sp, #-0x20]!
00000000002d3c20	stp	x29, x30, [sp, #0x10]
00000000002d3c24	add	x29, sp, #0x10
00000000002d3c28	mov	x19, x0
00000000002d3c2c	add	x0, x0, #0x3e8
00000000002d3c30	bl	__ZNSt3__110__list_impIiNS_9allocatorIiEEE5clearEv
00000000002d3c34	add	x0, x19, #0x390
00000000002d3c38	bl	__ZN5ccSetD1Ev
00000000002d3c3c	add	x0, x19, #0x338
00000000002d3c40	bl	__ZN5ccSetD1Ev
00000000002d3c44	add	x0, x19, #0x2e0
00000000002d3c48	bl	__ZN5ccSetD1Ev
00000000002d3c4c	add	x0, x19, #0x2c8
00000000002d3c50	ldr	x1, [x19, #0x2d0]
00000000002d3c54	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002d3c58	add	x0, x19, #0x2b0
00000000002d3c5c	ldr	x1, [x19, #0x2b8]
00000000002d3c60	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002d3c64	add	x0, x19, #0x298
00000000002d3c68	ldr	x1, [x19, #0x2a0]
00000000002d3c6c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002d3c70	ldr	x0, [x19, #0x280]
00000000002d3c74	cbz	x0, 0x2d3c80
00000000002d3c78	str	x0, [x19, #0x288]
00000000002d3c7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002d3c80	ldr	x0, [x19, #0x268]
00000000002d3c84	cbz	x0, 0x2d3c90
00000000002d3c88	str	x0, [x19, #0x270]
00000000002d3c8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002d3c90	ldr	x0, [x19, #0x250]
00000000002d3c94	cbz	x0, 0x2d3ca0
00000000002d3c98	str	x0, [x19, #0x258]
00000000002d3c9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002d3ca0	ldr	x0, [x19, #0x238]
00000000002d3ca4	cbz	x0, 0x2d3cb0
00000000002d3ca8	str	x0, [x19, #0x240]
00000000002d3cac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002d3cb0	add	x0, x19, #0x1e0
00000000002d3cb4	bl	__ZN5ccSetD1Ev
00000000002d3cb8	add	x0, x19, #0x188
00000000002d3cbc	bl	__ZN5ccSetD1Ev
00000000002d3cc0	add	x0, x19, #0x130
00000000002d3cc4	bl	__ZN5ccSetD1Ev
00000000002d3cc8	ldrsb	w8, [x19, #0x12f]
00000000002d3ccc	tbz	w8, #0x1f, 0x2d3cd8
00000000002d3cd0	ldr	x0, [x19, #0x118]
00000000002d3cd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002d3cd8	ldr	x0, [x19, #0xf0]
00000000002d3cdc	cbz	x0, 0x2d3ce8
00000000002d3ce0	str	x0, [x19, #0xf8]
00000000002d3ce4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002d3ce8	ldr	x0, [x19, #0xd8]
00000000002d3cec	cbz	x0, 0x2d3cf8
00000000002d3cf0	str	x0, [x19, #0xe0]
00000000002d3cf4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002d3cf8	ldr	x0, [x19, #0xc0]
00000000002d3cfc	cbz	x0, 0x2d3d08
00000000002d3d00	str	x0, [x19, #0xc8]
00000000002d3d04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002d3d08	ldr	x0, [x19, #0xa8]
00000000002d3d0c	cbz	x0, 0x2d3d18
00000000002d3d10	str	x0, [x19, #0xb0]
00000000002d3d14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002d3d18	add	x0, x19, #0x50
00000000002d3d1c	bl	__ZN5ccSetD1Ev
00000000002d3d20	add	x0, x19, #0x38
00000000002d3d24	ldr	x1, [x19, #0x40]
00000000002d3d28	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002d3d2c	add	x0, x19, #0x20
00000000002d3d30	ldr	x1, [x19, #0x28]
00000000002d3d34	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002d3d38	ldr	x0, [x19, #0x18]
00000000002d3d3c	str	xzr, [x19, #0x18]
00000000002d3d40	cbz	x0, 0x2d3d50
00000000002d3d44	ldr	x8, [x0]
00000000002d3d48	ldr	x8, [x8, #0x8]
00000000002d3d4c	blr	x8
00000000002d3d50	ldr	x0, [x19, #0x10]
00000000002d3d54	str	xzr, [x19, #0x10]
00000000002d3d58	cbz	x0, 0x2d3d68
00000000002d3d5c	ldr	x8, [x0]
00000000002d3d60	ldr	x8, [x8, #0x8]
00000000002d3d64	blr	x8
00000000002d3d68	ldr	x0, [x19, #0x8]
00000000002d3d6c	str	xzr, [x19, #0x8]
00000000002d3d70	cbz	x0, 0x2d3d80
00000000002d3d74	ldr	x8, [x0]
00000000002d3d78	ldr	x8, [x8, #0x8]
00000000002d3d7c	blr	x8
00000000002d3d80	ldr	x0, [x19]
00000000002d3d84	str	xzr, [x19]
00000000002d3d88	cbz	x0, 0x2d3d98
00000000002d3d8c	ldr	x8, [x0]
00000000002d3d90	ldr	x8, [x8, #0x8]
00000000002d3d94	blr	x8
00000000002d3d98	mov	x0, x19
00000000002d3d9c	ldp	x29, x30, [sp, #0x10]
00000000002d3da0	ldp	x20, x19, [sp], #0x20
00000000002d3da4	ret
```

### `ccNautyCanonicalizer::InitializeSparseGraphs()`

- **符号原名**：`__ZN20ccNautyCanonicalizer22InitializeSparseGraphsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000006c20fc	stp	x20, x19, [sp, #-0x20]!
00000000006c2100	stp	x29, x30, [sp, #0x10]
00000000006c2104	add	x29, sp, #0x10
00000000006c2108	mov	x20, x0
00000000006c210c	mov	w0, #0x120
00000000006c2110	bl	0x889298 ; symbol stub for: __Znwm
00000000006c2114	mov	x19, x0
00000000006c2118	ldr	x1, [x20, #0x18]
00000000006c211c	ldr	x2, [x20]
00000000006c2120	add	x3, x20, #0x298
00000000006c2124	add	x4, x20, #0x2b0
00000000006c2128	bl	__ZN11ccNautyDataC2ERK10ccMoleculeS2_RKNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEESE_
00000000006c212c	mov	x0, x19
00000000006c2130	bl	__ZN11ccNautyData17CreateNautyInputsEv
00000000006c2134	adrp	x8, 787 ; 0x9d5000
00000000006c2138	add	x8, x8, #0xdf8
00000000006c213c	ldp	q1, q0, [x8, #0x40]
00000000006c2140	str	q0, [x20, #0x450]
00000000006c2144	ldp	q0, q2, [x8, #0x60]
00000000006c2148	str	q0, [x20, #0x460]
00000000006c214c	str	q2, [x20, #0x470]
00000000006c2150	ldp	q2, q0, [x8]
00000000006c2154	str	q0, [x20, #0x410]
00000000006c2158	ldp	q0, q3, [x8, #0x20]
00000000006c215c	str	q0, [x20, #0x420]
00000000006c2160	str	q3, [x20, #0x430]
00000000006c2164	str	q1, [x20, #0x440]
00000000006c2168	ldr	x8, [x8, #0x80]
00000000006c216c	str	x8, [x20, #0x480]
00000000006c2170	str	q2, [x20, #0x400]
00000000006c2174	ldrb	w8, [x20, #0x4e0]
00000000006c2178	cbz	w8, 0x6c21b0
00000000006c217c	add	x8, x20, #0x400
00000000006c2180	adrp	x9, 787 ; 0x9d5000
00000000006c2184	add	x9, x9, #0xe80
00000000006c2188	ldp	q0, q1, [x9, #0x60]
00000000006c218c	stp	q0, q1, [x8, #0x60]
00000000006c2190	ldr	x10, [x9, #0x80]
00000000006c2194	str	x10, [x8, #0x80]
00000000006c2198	ldp	q0, q1, [x9, #0x20]
00000000006c219c	stp	q0, q1, [x8, #0x20]
00000000006c21a0	ldp	q1, q0, [x9, #0x40]
00000000006c21a4	stp	q1, q0, [x8, #0x40]
00000000006c21a8	ldp	q1, q0, [x9]
00000000006c21ac	stp	q1, q0, [x8]
00000000006c21b0	str	wzr, [x20, #0x408]
00000000006c21b4	str	wzr, [x20, #0x410]
00000000006c21b8	mov	w8, #0x1
00000000006c21bc	adrp	x9, 0 ; 0x6c2000
00000000006c21c0	add	x9, x9, #0xe8
00000000006c21c4	str	w8, [x20, #0x400]
00000000006c21c8	str	x9, [x20, #0x448]
00000000006c21cc	ldr	w2, [x19, #0x40]
00000000006c21d0	sub	w8, w2, #0x1
00000000006c21d4	asr	w8, w8, #5
00000000006c21d8	add	w1, w8, #0x1
00000000006c21dc	mov	w0, #0x20
00000000006c21e0	mov	w3, #0x6978
00000000006c21e4	bl	_nauty_check
00000000006c21e8	mov	x0, x19
00000000006c21ec	ldp	x29, x30, [sp, #0x10]
00000000006c21f0	ldp	x20, x19, [sp], #0x20
00000000006c21f4	ret
00000000006c21f8	mov	x20, x0
00000000006c21fc	mov	x0, x19
00000000006c2200	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c2204	mov	x0, x20
00000000006c2208	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::ContractStoich(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN20ccNautyCanonicalizer14ContractStoichERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000006c1fac	stp	x22, x21, [sp, #-0x30]!
00000000006c1fb0	stp	x20, x19, [sp, #0x10]
00000000006c1fb4	stp	x29, x30, [sp, #0x20]
00000000006c1fb8	add	x29, sp, #0x20
00000000006c1fbc	sub	sp, sp, #0x240
00000000006c1fc0	mov	x0, x1
00000000006c1fc4	mov	w1, #0x0
00000000006c1fc8	bl	__ZNK20ccMoleculeOrReaction5CloneEj
00000000006c1fcc	mov	x19, x0
00000000006c1fd0	ldr	x8, [x0]
00000000006c1fd4	ldr	x8, [x8, #0xc8]
00000000006c1fd8	mov	x1, #0x0
00000000006c1fdc	blr	x8
00000000006c1fe0	cbz	x0, 0x6c2064
00000000006c1fe4	mov	x20, x0
00000000006c1fe8	adrp	x21, 820 ; 0x9f5000
00000000006c1fec	add	x21, x21, #0xca0
00000000006c1ff0	add	x0, sp, #0x60
00000000006c1ff4	mov	x1, x20
00000000006c1ff8	mov	x2, x21
00000000006c1ffc	mov	w3, #0x0
00000000006c2000	bl	__ZN19ccNormalizationInfoC1ER10ccMoleculeRK5ccSett
00000000006c2004	add	x0, sp, #0x8
00000000006c2008	mov	w1, #0x40
00000000006c200c	bl	__ZN5ccSetC1Ei
00000000006c2010	add	x0, sp, #0x8
00000000006c2014	mov	w1, #0x3f
00000000006c2018	mov	w2, #0x1
00000000006c201c	bl	__ZN5ccSet6SetMemEib
00000000006c2020	add	x0, sp, #0x60
00000000006c2024	add	x1, sp, #0x8
00000000006c2028	bl	__ZN19ccNormalizationInfo14SetActiveRulesERK5ccSet
00000000006c202c	add	x0, sp, #0x60
00000000006c2030	mov	w1, #0x10
00000000006c2034	bl	__Z11ccNormalizeR19ccNormalizationInfoPP5ccErr
00000000006c2038	add	x0, sp, #0x8
00000000006c203c	bl	__ZN5ccSetD1Ev
00000000006c2040	add	x0, sp, #0x60
00000000006c2044	bl	__ZN19ccNormalizationInfoD1Ev
00000000006c2048	ldr	x8, [x19]
00000000006c204c	ldr	x8, [x8, #0xc8]
00000000006c2050	mov	x0, x19
00000000006c2054	mov	x1, x20
00000000006c2058	blr	x8
00000000006c205c	mov	x20, x0
00000000006c2060	cbnz	x0, 0x6c1ff0
00000000006c2064	mov	x0, x19
00000000006c2068	add	sp, sp, #0x240
00000000006c206c	ldp	x29, x30, [sp, #0x20]
00000000006c2070	ldp	x20, x19, [sp, #0x10]
00000000006c2074	ldp	x22, x21, [sp], #0x30
00000000006c2078	ret
00000000006c207c	mov	x19, x0
00000000006c2080	b	0x6c2090
00000000006c2084	mov	x19, x0
00000000006c2088	add	x0, sp, #0x8
00000000006c208c	bl	__ZN5ccSetD1Ev
00000000006c2090	add	x0, sp, #0x60
00000000006c2094	bl	__ZN19ccNormalizationInfoD1Ev
00000000006c2098	mov	x0, x19
00000000006c209c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyCanonicalizer::CreateRingInfo()`

- **符号原名**：`__ZN20ccNautyCanonicalizer14CreateRingInfoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000006c0f10	stp	x22, x21, [sp, #-0x30]!
00000000006c0f14	stp	x20, x19, [sp, #0x10]
00000000006c0f18	stp	x29, x30, [sp, #0x20]
00000000006c0f1c	add	x29, sp, #0x20
00000000006c0f20	mov	x19, x0
00000000006c0f24	add	x20, x0, #0x390
00000000006c0f28	ldr	x0, [x0]
00000000006c0f2c	ldr	x8, [x0]
00000000006c0f30	ldr	x8, [x8, #0x138]
00000000006c0f34	blr	x8
00000000006c0f38	mov	x1, x0
00000000006c0f3c	mov	x0, x20
00000000006c0f40	mov	w2, #0x0
00000000006c0f44	mov	w3, #0x1
00000000006c0f48	bl	__ZN5ccSet6ResizeEibb
00000000006c0f4c	ldr	x0, [x19]
00000000006c0f50	mov	w1, #0x0
00000000006c0f54	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000006c0f58	mov	x22, x0
00000000006c0f5c	ldr	x0, [x19]
00000000006c0f60	ldr	x8, [x0]
00000000006c0f64	ldr	x8, [x8, #0x138]
00000000006c0f68	blr	x8
00000000006c0f6c	cmp	w0, #0x1
00000000006c0f70	b.lt	0x6c0fb8
00000000006c0f74	mov	w21, #0x0
00000000006c0f78	add	x22, x22, #0x4c0
00000000006c0f7c	mov	x0, x22
00000000006c0f80	mov	x1, x21
00000000006c0f84	bl	__ZNK5ccSet5IsMemEi
00000000006c0f88	cbz	w0, 0x6c0f9c
00000000006c0f8c	mov	x0, x20
00000000006c0f90	mov	x1, x21
00000000006c0f94	mov	w2, #0x1
00000000006c0f98	bl	__ZN5ccSet6SetMemEib
00000000006c0f9c	add	w21, w21, #0x1
00000000006c0fa0	ldr	x0, [x19]
00000000006c0fa4	ldr	x8, [x0]
00000000006c0fa8	ldr	x8, [x8, #0x138]
00000000006c0fac	blr	x8
00000000006c0fb0	cmp	w21, w0
00000000006c0fb4	b.lt	0x6c0f7c
00000000006c0fb8	ldp	x29, x30, [sp, #0x20]
00000000006c0fbc	ldp	x20, x19, [sp, #0x10]
00000000006c0fc0	ldp	x22, x21, [sp], #0x30
00000000006c0fc4	ret
```

### `ccNautyCanonicalizer::AddGhostAtom(int, unsigned int)`

- **符号原名**：`__ZN20ccNautyCanonicalizer12AddGhostAtomEij`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000006c1d3c	stp	x24, x23, [sp, #-0x40]!
00000000006c1d40	stp	x22, x21, [sp, #0x10]
00000000006c1d44	stp	x20, x19, [sp, #0x20]
00000000006c1d48	stp	x29, x30, [sp, #0x30]
00000000006c1d4c	add	x29, sp, #0x30
00000000006c1d50	mov	x19, x2
00000000006c1d54	mov	x20, x0
00000000006c1d58	ldr	x0, [x0, #0x18]
00000000006c1d5c	ldr	x8, [x0]
00000000006c1d60	ldr	x8, [x8, #0x1a0]
00000000006c1d64	blr	x8
00000000006c1d68	ldp	w21, w22, [x0, #0x14]
00000000006c1d6c	ldr	x23, [x20, #0x18]
00000000006c1d70	movi	d0, #0000000000000000
00000000006c1d74	movi	d1, #0000000000000000
00000000006c1d78	movi	d2, #0000000000000000
00000000006c1d7c	mov	x0, x19
00000000006c1d80	bl	__ZN10ccMolecule8MakeAtomEiddd
00000000006c1d84	mov	x1, x0
00000000006c1d88	mov	x0, x23
00000000006c1d8c	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
00000000006c1d90	mov	x19, x0
00000000006c1d94	ldr	x23, [x20, #0x18]
00000000006c1d98	mov	x0, x21
00000000006c1d9c	mov	x1, x19
00000000006c1da0	mov	w2, #0x1
00000000006c1da4	bl	__ZN10ccMolecule8MakeBondEiii
00000000006c1da8	mov	x1, x0
00000000006c1dac	mov	x0, x23
00000000006c1db0	bl	__ZN10ccMolecule8AddABondEP6ccBond
00000000006c1db4	ldr	x20, [x20, #0x18]
00000000006c1db8	mov	x0, x22
00000000006c1dbc	mov	x1, x19
00000000006c1dc0	mov	w2, #0x1
00000000006c1dc4	bl	__ZN10ccMolecule8MakeBondEiii
00000000006c1dc8	mov	x1, x0
00000000006c1dcc	mov	x0, x20
00000000006c1dd0	ldp	x29, x30, [sp, #0x30]
00000000006c1dd4	ldp	x20, x19, [sp, #0x20]
00000000006c1dd8	ldp	x22, x21, [sp, #0x10]
00000000006c1ddc	ldp	x24, x23, [sp], #0x40
00000000006c1de0	b	__ZN10ccMolecule8AddABondEP6ccBond
```

### `ccNautyCanonicalizer::AdjustFragmentSize(int, int) const`

- **符号原名**：`__ZNK20ccNautyCanonicalizer18AdjustFragmentSizeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000006c1970	stp	x22, x21, [sp, #-0x30]!
00000000006c1974	stp	x20, x19, [sp, #0x10]
00000000006c1978	stp	x29, x30, [sp, #0x20]
00000000006c197c	add	x29, sp, #0x20
00000000006c1980	mov	x19, x1
00000000006c1984	mov	x22, x0
00000000006c1988	ldr	x0, [x0, #0x10]
00000000006c198c	cbz	x0, 0x6c19ec
00000000006c1990	cbz	w19, 0x6c19ec
00000000006c1994	mov	x21, x2
00000000006c1998	ldr	x8, [x0]
00000000006c199c	ldr	x8, [x8, #0x130]
00000000006c19a0	blr	x8
00000000006c19a4	mov	x20, x0
00000000006c19a8	add	x0, x22, #0x130
00000000006c19ac	mov	x1, x21
00000000006c19b0	bl	__ZNK5ccSet5IsMemEi
00000000006c19b4	tbz	w0, #0x0, 0x6c19c0
00000000006c19b8	mov	w8, #0x3
00000000006c19bc	b	0x6c19e8
00000000006c19c0	add	x0, x22, #0x188
00000000006c19c4	mov	x1, x21
00000000006c19c8	bl	__ZNK5ccSet5IsMemEi
00000000006c19cc	tbz	w0, #0x0, 0x6c19d8
00000000006c19d0	mov	w8, #0x2
00000000006c19d4	b	0x6c19e8
00000000006c19d8	add	x0, x22, #0x1e0
00000000006c19dc	mov	x1, x21
00000000006c19e0	bl	__ZNK5ccSet5IsMemEi
00000000006c19e4	and	w8, w0, #0x1
00000000006c19e8	madd	w19, w8, w20, w19
00000000006c19ec	mov	x0, x19
00000000006c19f0	ldp	x29, x30, [sp, #0x20]
00000000006c19f4	ldp	x20, x19, [sp, #0x10]
00000000006c19f8	ldp	x22, x21, [sp], #0x30
00000000006c19fc	ret
```

### `ccNautyCanonicalizer::GetSizeOfFragment(int) const`

- **符号原名**：`__ZNK20ccNautyCanonicalizer17GetSizeOfFragmentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000006c1a00	mov	x9, x0
00000000006c1a04	ldr	x10, [x9, #0x28]!
00000000006c1a08	cbz	x10, 0x6c1a80
00000000006c1a0c	mov	x8, x9
00000000006c1a10	ldr	w11, [x10, #0x1c]
00000000006c1a14	add	x12, x10, #0x8
00000000006c1a18	cmp	w11, w1
00000000006c1a1c	csel	x11, x12, x10, lt
00000000006c1a20	csel	x8, x8, x10, lt
00000000006c1a24	ldr	x10, [x11]
00000000006c1a28	cbnz	x10, 0x6c1a10
00000000006c1a2c	cmp	x8, x9
00000000006c1a30	b.eq	0x6c1a80
00000000006c1a34	ldr	w9, [x8, #0x1c]
00000000006c1a38	cmp	w9, w1
00000000006c1a3c	b.gt	0x6c1a80
00000000006c1a40	ldr	x10, [x0, #0x40]!
00000000006c1a44	cbz	x10, 0x6c1a80
00000000006c1a48	ldr	w9, [x8, #0x20]
00000000006c1a4c	mov	x8, x0
00000000006c1a50	ldr	w11, [x10, #0x1c]
00000000006c1a54	add	x12, x10, #0x8
00000000006c1a58	cmp	w11, w9
00000000006c1a5c	csel	x11, x12, x10, lt
00000000006c1a60	csel	x8, x8, x10, lt
00000000006c1a64	ldr	x10, [x11]
00000000006c1a68	cbnz	x10, 0x6c1a50
00000000006c1a6c	cmp	x8, x0
00000000006c1a70	b.eq	0x6c1a80
00000000006c1a74	ldr	w10, [x8, #0x1c]
00000000006c1a78	cmp	w9, w10
00000000006c1a7c	b.ge	0x6c1a88
00000000006c1a80	mov	w0, #0x0
00000000006c1a84	ret
00000000006c1a88	ldr	w0, [x8, #0x20]
00000000006c1a8c	ret
```

### `ccNautyCanonicalizer::FindLowestRankedAvailableAtom()`

- **符号原名**：`__ZN20ccNautyCanonicalizer29FindLowestRankedAvailableAtomEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000006c30fc	stp	x24, x23, [sp, #-0x40]!
00000000006c3100	stp	x22, x21, [sp, #0x10]
00000000006c3104	stp	x20, x19, [sp, #0x20]
00000000006c3108	stp	x29, x30, [sp, #0x30]
00000000006c310c	add	x29, sp, #0x30
00000000006c3110	add	x23, x0, #0x3e8
00000000006c3114	ldr	x20, [x0, #0x3f0]
00000000006c3118	cmp	x20, x23
00000000006c311c	b.eq	0x6c316c
00000000006c3120	mov	x19, x0
00000000006c3124	add	x21, x0, #0x2e0
00000000006c3128	ldr	w22, [x20, #0x10]
00000000006c312c	mov	x0, x21
00000000006c3130	mov	x1, x22
00000000006c3134	bl	__ZNK5ccSet5IsMemEi
00000000006c3138	cbz	w0, 0x6c3170
00000000006c313c	ldp	x8, x22, [x20]
00000000006c3140	str	x22, [x8, #0x8]
00000000006c3144	ldr	x9, [x20, #0x8]
00000000006c3148	str	x8, [x9]
00000000006c314c	ldr	x8, [x19, #0x3f8]
00000000006c3150	sub	x8, x8, #0x1
00000000006c3154	str	x8, [x19, #0x3f8]
00000000006c3158	mov	x0, x20
00000000006c315c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c3160	mov	x20, x22
00000000006c3164	cmp	x22, x23
00000000006c3168	b.ne	0x6c3128
00000000006c316c	mov	w22, #-0x1
00000000006c3170	mov	x0, x22
00000000006c3174	ldp	x29, x30, [sp, #0x30]
00000000006c3178	ldp	x20, x19, [sp, #0x20]
00000000006c317c	ldp	x22, x21, [sp, #0x10]
00000000006c3180	ldp	x24, x23, [sp], #0x40
00000000006c3184	ret
```

### `ccNautyCanonicalizer::ProcessFragment(int)`

- **符号原名**：`__ZN20ccNautyCanonicalizer15ProcessFragmentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006c3b64	stp	x20, x19, [sp, #-0x20]!
00000000006c3b68	stp	x29, x30, [sp, #0x10]
00000000006c3b6c	add	x29, sp, #0x10
00000000006c3b70	cmn	w1, #0x1
00000000006c3b74	b.eq	0x6c3ba4
00000000006c3b78	mov	x19, x0
00000000006c3b7c	strb	wzr, [x19, #0x4f0]
00000000006c3b80	mov	x0, x19
00000000006c3b84	bl	__ZN20ccNautyCanonicalizer32VisitByCanonicalOrderRecursivelyEi
00000000006c3b88	ldrb	w8, [x19, #0x4f0]
00000000006c3b8c	cbz	w8, 0x6c3ba4
00000000006c3b90	mov	x0, x19
00000000006c3b94	bl	__ZN20ccNautyCanonicalizer29FindLowestRankedAvailableAtomEv
00000000006c3b98	mov	x1, x0
00000000006c3b9c	cmn	w0, #0x1
00000000006c3ba0	b.ne	0x6c3b7c
00000000006c3ba4	ldp	x29, x30, [sp, #0x10]
00000000006c3ba8	ldp	x20, x19, [sp], #0x20
00000000006c3bac	ret
```

### `ccNautyCanonicalizer::BuildAugmentedMoleculeForNauty()`

- **符号原名**：`__ZN20ccNautyCanonicalizer30BuildAugmentedMoleculeForNautyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006c20a0	stp	x20, x19, [sp, #-0x20]!
00000000006c20a4	stp	x29, x30, [sp, #0x10]
00000000006c20a8	add	x29, sp, #0x10
00000000006c20ac	mov	x19, x0
00000000006c20b0	ldr	x0, [x0]
00000000006c20b4	mov	w1, #0x0
00000000006c20b8	bl	__ZNK10ccMolecule5CloneEj
00000000006c20bc	mov	x8, x0
00000000006c20c0	ldr	x0, [x19, #0x18]
00000000006c20c4	str	x8, [x19, #0x18]
00000000006c20c8	cbz	x0, 0x6c20d8
00000000006c20cc	ldr	x8, [x0]
00000000006c20d0	ldr	x8, [x8, #0x8]
00000000006c20d4	blr	x8
00000000006c20d8	mov	x0, x19
00000000006c20dc	ldp	x29, x30, [sp, #0x10]
00000000006c20e0	ldp	x20, x19, [sp], #0x20
00000000006c20e4	b	__ZN20ccNautyCanonicalizer29AddNodesForNautyMultipleBondsEv
```

### `ccNautyCanonicalizer::GetCanonicalCode() const`

- **符号原名**：`__ZNK20ccNautyCanonicalizer16GetCanonicalCodeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000006c30d0	ldrsb	w9, [x0, #0x12f]
00000000006c30d4	tbnz	w9, #0x1f, 0x6c30f0
00000000006c30d8	add	x9, x0, #0x118
00000000006c30dc	ldr	q0, [x9]
00000000006c30e0	str	q0, [x8]
00000000006c30e4	ldr	x9, [x9, #0x10]
00000000006c30e8	str	x9, [x8, #0x10]
00000000006c30ec	ret
00000000006c30f0	ldp	x1, x2, [x0, #0x118]
00000000006c30f4	mov	x0, x8
00000000006c30f8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```


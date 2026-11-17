# 类反汇编规范：`CDPropertyFragmentLabel`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPropertyFragmentLabel::CDPropertyFragmentLabel()` | 40 | Complex |
| `CDPropertyFragmentLabel::CDPropertyFragmentLabel()` | 1 | Trivial/Inline |
| `CDPropertyFragmentLabel::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDPropertyFragmentLabel::UpdateSelf()` | 106 | Complex |
| `CDPropertyFragmentLabel::~CDPropertyFragmentLabel()` | 1 | Trivial/Inline |
| `CDPropertyFragmentLabel::~CDPropertyFragmentLabel()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPropertyFragmentLabel::UpdateSelf()`

- **符号原名**：`__ZN23CDPropertyFragmentLabel10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
00000000000a25cc	sub	sp, sp, #0xc0
00000000000a25d0	stp	x22, x21, [sp, #0x90]
00000000000a25d4	stp	x20, x19, [sp, #0xa0]
00000000000a25d8	stp	x29, x30, [sp, #0xb0]
00000000000a25dc	add	x29, sp, #0xb0
00000000000a25e0	mov	x19, x0
00000000000a25e4	sub	x0, x29, #0x50
00000000000a25e8	bl	__ZN17StyledCaptionTextC1Ev
00000000000a25ec	ldr	x20, [x19, #0x60]
00000000000a25f0	mov	x0, x20
00000000000a25f4	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
00000000000a25f8	ldr	x21, [x20, #0x98]
00000000000a25fc	ldr	x22, [x21], #0x8
00000000000a2600	cmp	x22, x21
00000000000a2604	b.eq	0xa26ec
00000000000a2608	adrp	x20, 1642 ; 0x70c000
00000000000a260c	add	x20, x20, #0x838
00000000000a2610	ldr	x0, [x22, #0x20]
00000000000a2614	mov	x1, x20
00000000000a2618	bl	__ZNK8CDObject13GetAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000a261c	ldrsb	w8, [x0, #0x17]
00000000000a2620	tbnz	w8, #0x1f, 0xa2638
00000000000a2624	ldr	q0, [x0]
00000000000a2628	ldr	x8, [x0, #0x10]
00000000000a262c	str	x8, [sp, #0x50]
00000000000a2630	str	q0, [sp, #0x40]
00000000000a2634	b	0xa2644
00000000000a2638	ldp	x1, x2, [x0]
00000000000a263c	add	x0, sp, #0x40
00000000000a2640	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a2644	ldrsb	w8, [sp, #0x57]
00000000000a2648	tbnz	w8, #0x1f, 0xa2654
00000000000a264c	cbz	w8, 0xa2664
00000000000a2650	b	0xa26a0
00000000000a2654	ldr	x8, [sp, #0x48]
00000000000a2658	cbnz	x8, 0xa26a0
00000000000a265c	ldr	x0, [sp, #0x40]
00000000000a2660	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2664	ldr	x9, [x22, #0x8]
00000000000a2668	cbz	x9, 0xa267c
00000000000a266c	mov	x8, x9
00000000000a2670	ldr	x9, [x9]
00000000000a2674	cbnz	x9, 0xa266c
00000000000a2678	b	0xa2690
00000000000a267c	ldr	x8, [x22, #0x10]
00000000000a2680	ldr	x9, [x8]
00000000000a2684	cmp	x9, x22
00000000000a2688	mov	x22, x8
00000000000a268c	b.ne	0xa267c
00000000000a2690	mov	x22, x8
00000000000a2694	cmp	x8, x21
00000000000a2698	b.ne	0xa2610
00000000000a269c	b	0xa26ec
00000000000a26a0	mov	x8, sp
00000000000a26a4	mov	x0, x19
00000000000a26a8	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000000a26ac	add	x0, sp, #0x28
00000000000a26b0	mov	x2, sp
00000000000a26b4	mov	w1, #0x1
00000000000a26b8	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEEC2EmRKS1_
00000000000a26bc	sub	x0, x29, #0x50
00000000000a26c0	add	x1, sp, #0x40
00000000000a26c4	add	x2, sp, #0x28
00000000000a26c8	bl	__ZN17StyledCaptionText14SetCaptionTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI19CaptionStyleElementNS4_ISA_EEEE
00000000000a26cc	ldr	x0, [sp, #0x28]
00000000000a26d0	cbz	x0, 0xa26dc
00000000000a26d4	str	x0, [sp, #0x30]
00000000000a26d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a26dc	ldrsb	w8, [sp, #0x57]
00000000000a26e0	tbz	w8, #0x1f, 0xa26ec
00000000000a26e4	ldr	x0, [sp, #0x40]
00000000000a26e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a26ec	sub	x1, x29, #0x50
00000000000a26f0	mov	x0, x19
00000000000a26f4	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000000a26f8	ldur	x0, [x29, #-0x38]
00000000000a26fc	cbz	x0, 0xa2708
00000000000a2700	stur	x0, [x29, #-0x30]
00000000000a2704	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2708	ldursb	w8, [x29, #-0x39]
00000000000a270c	tbz	w8, #0x1f, 0xa2718
00000000000a2710	ldur	x0, [x29, #-0x50]
00000000000a2714	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2718	ldp	x29, x30, [sp, #0xb0]
00000000000a271c	ldp	x20, x19, [sp, #0xa0]
00000000000a2720	ldp	x22, x21, [sp, #0x90]
00000000000a2724	add	sp, sp, #0xc0
00000000000a2728	ret
00000000000a272c	mov	x19, x0
00000000000a2730	ldr	x0, [sp, #0x28]
00000000000a2734	cbz	x0, 0xa2748
00000000000a2738	str	x0, [sp, #0x30]
00000000000a273c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2740	b	0xa2748
00000000000a2744	mov	x19, x0
00000000000a2748	ldrsb	w8, [sp, #0x57]
00000000000a274c	tbz	w8, #0x1f, 0xa2764
00000000000a2750	ldr	x0, [sp, #0x40]
00000000000a2754	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2758	b	0xa2764
00000000000a275c	b	0xa2760
00000000000a2760	mov	x19, x0
00000000000a2764	sub	x0, x29, #0x50
00000000000a2768	bl	__ZN17StyledCaptionTextD1Ev
00000000000a276c	mov	x0, x19
00000000000a2770	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyFragmentLabel::CDPropertyFragmentLabel()`

- **符号原名**：`__ZN23CDPropertyFragmentLabelC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000000a2520	sub	sp, sp, #0x40
00000000000a2524	stp	x20, x19, [sp, #0x20]
00000000000a2528	stp	x29, x30, [sp, #0x30]
00000000000a252c	add	x29, sp, #0x30
00000000000a2530	mov	x19, x0
00000000000a2534	bl	__ZN21ChemicalPropertyValueC2Ev
00000000000a2538	adrp	x8, 1502 ; 0x680000
00000000000a253c	add	x8, x8, #0xf10
00000000000a2540	str	x8, [x0]
00000000000a2544	adrp	x1, 1394 ; 0x614000
00000000000a2548	add	x1, x1, #0xcff ; literal pool for: ""
00000000000a254c	add	x0, sp, #0x8
00000000000a2550	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000a2554	add	x1, sp, #0x8
00000000000a2558	mov	x0, x19
00000000000a255c	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000a2560	ldrsb	w8, [sp, #0x1f]
00000000000a2564	tbz	w8, #0x1f, 0xa2570
00000000000a2568	ldr	x0, [sp, #0x8]
00000000000a256c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2570	mov	x0, x19
00000000000a2574	mov	w1, #0xbca
00000000000a2578	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000000a257c	mov	x0, x19
00000000000a2580	ldp	x29, x30, [sp, #0x30]
00000000000a2584	ldp	x20, x19, [sp, #0x20]
00000000000a2588	add	sp, sp, #0x40
00000000000a258c	ret
00000000000a2590	b	0xa25ac
00000000000a2594	mov	x20, x0
00000000000a2598	ldrsb	w8, [sp, #0x1f]
00000000000a259c	tbz	w8, #0x1f, 0xa25b0
00000000000a25a0	ldr	x0, [sp, #0x8]
00000000000a25a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a25a8	b	0xa25b0
00000000000a25ac	mov	x20, x0
00000000000a25b0	mov	x0, x19
00000000000a25b4	bl	__ZN21ChemicalPropertyValueD2Ev
00000000000a25b8	mov	x0, x20
00000000000a25bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyFragmentLabel::~CDPropertyFragmentLabel()`

- **符号原名**：`__ZN23CDPropertyFragmentLabelD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000a2778	stp	x29, x30, [sp, #-0x10]!
00000000000a277c	mov	x29, sp
00000000000a2780	bl	__ZN21ChemicalPropertyValueD2Ev
00000000000a2784	ldp	x29, x30, [sp], #0x10
00000000000a2788	b	0x5759a4 ; symbol stub for: __ZdlPv
```


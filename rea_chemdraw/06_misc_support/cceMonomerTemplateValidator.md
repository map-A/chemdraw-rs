# 类反汇编规范：`cceMonomerTemplateValidator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerTemplateValidator::FormatValidationMessages(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 120 | Complex |
| `cceMonomerTemplateValidator::cceMonomerTemplateValidator()` | 3 | Trivial/Inline |
| `cceMonomerTemplateValidator::cceMonomerTemplateValidator()` | 3 | Trivial/Inline |
| `cceMonomerTemplateValidator::IsValid(cceMonomerTemplate const&)` | 46 | Complex |
| `cceMonomerTemplateValidator::ValidateProperties()` | 133 | Complex |
| `cceMonomerTemplateValidator::ValidateStructure()` | 82 | Complex |
| `cceMonomerTemplateValidator::ValidateAttachmentPoints()` | 657 | Complex |
| `cceMonomerTemplateValidator::CanAddToLibrary(cceMonomerTemplate const&, cceMonomerLibrary const&)` | 109 | Complex |
| `cceMonomerTemplateValidator::AddError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |
| `cceMonomerTemplateValidator::GetValidationErrors() const` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerTemplateValidator::ValidateAttachmentPoints()`

- **符号原名**：`__ZN27cceMonomerTemplateValidator24ValidateAttachmentPointsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：657 行

```asm
00000000006e2498	sub	sp, sp, #0x1f0
00000000006e249c	stp	x28, x27, [sp, #0x190]
00000000006e24a0	stp	x26, x25, [sp, #0x1a0]
00000000006e24a4	stp	x24, x23, [sp, #0x1b0]
00000000006e24a8	stp	x22, x21, [sp, #0x1c0]
00000000006e24ac	stp	x20, x19, [sp, #0x1d0]
00000000006e24b0	stp	x29, x30, [sp, #0x1e0]
00000000006e24b4	add	x29, sp, #0x1e0
00000000006e24b8	mov	x19, x0
00000000006e24bc	adrp	x8, 706 ; 0x9a4000
00000000006e24c0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006e24c4	ldr	x8, [x8]
00000000006e24c8	stur	x8, [x29, #-0x60]
00000000006e24cc	ldr	x0, [x0]
00000000006e24d0	bl	__ZNK18cceMonomerTemplate19GetAttachmentPointsEv
00000000006e24d4	mov	x20, x0
00000000006e24d8	ldr	x24, [x20], #0x8
00000000006e24dc	cmp	x24, x20
00000000006e24e0	b.eq	0x6e2600
00000000006e24e4	mov	w28, #0x0
00000000006e24e8	add	x23, sp, #0xa0
00000000006e24ec	add	x21, x23, #0x18
00000000006e24f0	adrp	x22, 783 ; 0x9f1000
00000000006e24f4	add	x22, x22, #0x5f0
00000000006e24f8	adrp	x25, 783 ; 0x9f1000
00000000006e24fc	add	x25, x25, #0x5d8
00000000006e2500	adrp	x26, -469 ; 0x50d000
00000000006e2504	add	x26, x26, #0xd2c
00000000006e2508	adrp	x27, -1762 ; 0x0
00000000006e250c	add	x27, x27, #0x0
00000000006e2510	ldaprb	w8, [x22]
00000000006e2514	tbz	w8, #0x0, 0x6e2574
00000000006e2518	add	x1, x24, #0x40
00000000006e251c	mov	x0, x25
00000000006e2520	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE4findIS6_EENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
00000000006e2524	add	x8, x25, #0x8
00000000006e2528	cmp	x0, x8
00000000006e252c	cset	w8, ne
00000000006e2530	b.ne	0x6e262c
00000000006e2534	ldr	x10, [x24, #0x8]
00000000006e2538	cbz	x10, 0x6e254c
00000000006e253c	mov	x9, x10
00000000006e2540	ldr	x10, [x10]
00000000006e2544	cbnz	x10, 0x6e253c
00000000006e2548	b	0x6e2560
00000000006e254c	ldr	x9, [x24, #0x10]
00000000006e2550	ldr	x10, [x9]
00000000006e2554	cmp	x10, x24
00000000006e2558	mov	x24, x9
00000000006e255c	b.ne	0x6e254c
00000000006e2560	orr	w28, w8, w28
00000000006e2564	mov	x24, x9
00000000006e2568	cmp	x9, x20
00000000006e256c	b.ne	0x6e2510
00000000006e2570	b	0x6e25fc
00000000006e2574	mov	x0, x22
00000000006e2578	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006e257c	cbz	w0, 0x6e2518
00000000006e2580	add	x0, sp, #0xa0
00000000006e2584	adrp	x1, 582 ; 0x928000
00000000006e2588	add	x1, x1, #0x1d1 ; literal pool for: "R1"
00000000006e258c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2590	mov	x0, x21
00000000006e2594	adrp	x1, 582 ; 0x928000
00000000006e2598	add	x1, x1, #0x1d4 ; literal pool for: "R2"
00000000006e259c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e25a0	add	x1, sp, #0xa0
00000000006e25a4	add	x3, sp, #0x88
00000000006e25a8	mov	x0, x25
00000000006e25ac	mov	w2, #0x2
00000000006e25b0	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEEC2B8ue170006ESt16initializer_listIS6_ERKS8_
00000000006e25b4	mov	x10, #0x0
00000000006e25b8	add	x8, x23, x10
00000000006e25bc	ldrsb	w9, [x8, #0x2f]
00000000006e25c0	tbz	w9, #0x1f, 0x6e25d4
00000000006e25c4	ldr	x0, [x8, #0x18]
00000000006e25c8	str	x10, [sp, #0x40]
00000000006e25cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e25d0	ldr	x10, [sp, #0x40]
00000000006e25d4	sub	x10, x10, #0x18
00000000006e25d8	cmn	x10, #0x30
00000000006e25dc	b.ne	0x6e25b8
00000000006e25e0	mov	x0, x26
00000000006e25e4	mov	x1, x25
00000000006e25e8	mov	x2, x27
00000000006e25ec	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006e25f0	mov	x0, x22
00000000006e25f4	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006e25f8	b	0x6e2518
00000000006e25fc	tbnz	w28, #0x0, 0x6e262c
00000000006e2600	adrp	x1, 621 ; 0x94f000
00000000006e2604	add	x1, x1, #0x274 ; literal pool for: "The monomer must have at least one R1 or R2 group"
00000000006e2608	add	x0, sp, #0xa0
00000000006e260c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2610	add	x1, sp, #0xa0
00000000006e2614	mov	x0, x19
00000000006e2618	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e261c	ldrsb	w8, [sp, #0xb7]
00000000006e2620	tbz	w8, #0x1f, 0x6e262c
00000000006e2624	ldr	x0, [sp, #0xa0]
00000000006e2628	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e262c	ldr	x0, [x19]
00000000006e2630	add	x20, sp, #0xa0
00000000006e2634	add	x8, sp, #0xa0
00000000006e2638	bl	__ZNK18cceMonomerTemplate12GetStructureEv
00000000006e263c	ldr	x0, [sp, #0xa0]
00000000006e2640	add	x8, sp, #0x88
00000000006e2644	bl	__ZN12_GLOBAL__N_119GetStructureRGroupsEPK11CDXDocument
00000000006e2648	add	x0, x20, #0x8
00000000006e264c	bl	__ZN5boost6detail12shared_countD2Ev
00000000006e2650	ldp	x20, x22, [sp, #0x88]
00000000006e2654	cmp	x20, x22
00000000006e2658	b.eq	0x6e26c0
00000000006e265c	add	x21, x20, #0x18
00000000006e2660	cmp	x21, x22
00000000006e2664	b.eq	0x6e2684
00000000006e2668	add	x0, sp, #0xa0
00000000006e266c	mov	x1, x20
00000000006e2670	mov	x2, x21
00000000006e2674	bl	__ZNKSt3__110__equal_toclB8ue170006INS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EEbRKT_RKT0_
00000000006e2678	mov	x20, x21
00000000006e267c	cbz	w0, 0x6e265c
00000000006e2680	sub	x22, x21, #0x18
00000000006e2684	ldr	x20, [sp, #0x90]
00000000006e2688	cmp	x22, x20
00000000006e268c	b.eq	0x6e26c0
00000000006e2690	adrp	x1, 621 ; 0x94f000
00000000006e2694	add	x1, x1, #0x2a6 ; literal pool for: "The monomer has duplicate R groups"
00000000006e2698	add	x0, sp, #0xa0
00000000006e269c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e26a0	add	x1, sp, #0xa0
00000000006e26a4	mov	x0, x19
00000000006e26a8	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e26ac	ldrsb	w8, [sp, #0xb7]
00000000006e26b0	tbz	w8, #0x1f, 0x6e26bc
00000000006e26b4	ldr	x0, [sp, #0xa0]
00000000006e26b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e26bc	ldr	x20, [sp, #0x90]
00000000006e26c0	ldr	x21, [sp, #0x88]
00000000006e26c4	cmp	x21, x20
00000000006e26c8	b.eq	0x6e28d4
00000000006e26cc	add	x27, sp, #0xa0
00000000006e26d0	add	x9, x27, #0x18
00000000006e26d4	add	x8, x27, #0x30
00000000006e26d8	stp	x8, x9, [sp, #0x38]
00000000006e26dc	add	x9, x27, #0x48
00000000006e26e0	add	x8, x27, #0x60
00000000006e26e4	stp	x8, x9, [sp, #0x28]
00000000006e26e8	add	x9, x27, #0x78
00000000006e26ec	add	x8, x27, #0x90
00000000006e26f0	stp	x8, x9, [sp, #0x18]
00000000006e26f4	add	x8, x27, #0xa8
00000000006e26f8	str	x8, [sp, #0x10]
00000000006e26fc	add	x22, x27, #0xc0
00000000006e2700	adrp	x23, 783 ; 0x9f1000
00000000006e2704	add	x23, x23, #0x610
00000000006e2708	adrp	x24, 783 ; 0x9f1000
00000000006e270c	add	x24, x24, #0x5f8
00000000006e2710	adrp	x28, 783 ; 0x9f1000
00000000006e2714	add	x28, x28, #0x600
00000000006e2718	adrp	x25, 621 ; 0x94f000
00000000006e271c	add	x25, x25, #0x2db ; literal pool for: "Attachment point R groups must be in the range R1-R9"
00000000006e2720	adrp	x26, 621 ; 0x94f000
00000000006e2724	add	x26, x26, #0x310 ; literal pool for: "Each R group must have a corresponding attachment point"
00000000006e2728	ldaprb	w8, [x23]
00000000006e272c	tbz	w8, #0x0, 0x6e27b4
00000000006e2730	mov	x0, x24
00000000006e2734	mov	x1, x21
00000000006e2738	bl	__ZNKSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE4findIS6_EENS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
00000000006e273c	cmp	x0, x28
00000000006e2740	b.ne	0x6e276c
00000000006e2744	add	x0, sp, #0xa0
00000000006e2748	mov	x1, x25
00000000006e274c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2750	add	x1, sp, #0xa0
00000000006e2754	mov	x0, x19
00000000006e2758	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e275c	ldrsb	w8, [sp, #0xb7]
00000000006e2760	tbz	w8, #0x1f, 0x6e276c
00000000006e2764	ldr	x0, [sp, #0xa0]
00000000006e2768	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e276c	ldr	x0, [x19]
00000000006e2770	mov	x1, x21
00000000006e2774	bl	__ZNK18cceMonomerTemplate18HasAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e2778	tbnz	w0, #0x0, 0x6e27a4
00000000006e277c	add	x0, sp, #0xa0
00000000006e2780	mov	x1, x26
00000000006e2784	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2788	add	x1, sp, #0xa0
00000000006e278c	mov	x0, x19
00000000006e2790	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e2794	ldrsb	w8, [sp, #0xb7]
00000000006e2798	tbz	w8, #0x1f, 0x6e27a4
00000000006e279c	ldr	x0, [sp, #0xa0]
00000000006e27a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e27a4	add	x21, x21, #0x18
00000000006e27a8	cmp	x21, x20
00000000006e27ac	b.ne	0x6e2728
00000000006e27b0	b	0x6e28d4
00000000006e27b4	mov	x0, x23
00000000006e27b8	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006e27bc	cbz	w0, 0x6e2730
00000000006e27c0	add	x0, sp, #0xa0
00000000006e27c4	adrp	x1, 582 ; 0x928000
00000000006e27c8	add	x1, x1, #0x1d1 ; literal pool for: "R1"
00000000006e27cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e27d0	ldr	x0, [sp, #0x40]
00000000006e27d4	str	x0, [sp, #0x8]
00000000006e27d8	adrp	x1, 582 ; 0x928000
00000000006e27dc	add	x1, x1, #0x1d4 ; literal pool for: "R2"
00000000006e27e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e27e4	ldr	x0, [sp, #0x38]
00000000006e27e8	str	x0, [sp, #0x8]
00000000006e27ec	adrp	x1, 621 ; 0x94f000
00000000006e27f0	add	x1, x1, #0x2c9 ; literal pool for: "R3"
00000000006e27f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e27f8	ldr	x0, [sp, #0x30]
00000000006e27fc	str	x0, [sp, #0x8]
00000000006e2800	adrp	x1, 621 ; 0x94f000
00000000006e2804	add	x1, x1, #0x2cc ; literal pool for: "R4"
00000000006e2808	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e280c	ldr	x0, [sp, #0x28]
00000000006e2810	str	x0, [sp, #0x8]
00000000006e2814	adrp	x1, 621 ; 0x94f000
00000000006e2818	add	x1, x1, #0x2cf ; literal pool for: "R5"
00000000006e281c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2820	ldr	x0, [sp, #0x20]
00000000006e2824	str	x0, [sp, #0x8]
00000000006e2828	adrp	x1, 621 ; 0x94f000
00000000006e282c	add	x1, x1, #0x2d2 ; literal pool for: "R6"
00000000006e2830	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2834	ldr	x0, [sp, #0x18]
00000000006e2838	str	x0, [sp, #0x8]
00000000006e283c	adrp	x1, 621 ; 0x94f000
00000000006e2840	add	x1, x1, #0x2d5 ; literal pool for: "R7"
00000000006e2844	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2848	ldr	x0, [sp, #0x10]
00000000006e284c	str	x0, [sp, #0x8]
00000000006e2850	adrp	x1, 621 ; 0x94f000
00000000006e2854	add	x1, x1, #0x2d8 ; literal pool for: "R8"
00000000006e2858	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e285c	str	x22, [sp, #0x8]
00000000006e2860	mov	x0, x22
00000000006e2864	adrp	x1, 620 ; 0x94e000
00000000006e2868	add	x1, x1, #0xc78 ; literal pool for: "R9"
00000000006e286c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2870	add	x1, sp, #0xa0
00000000006e2874	add	x3, sp, #0x70
00000000006e2878	mov	x0, x24
00000000006e287c	mov	w2, #0x9
; ... (truncated 407 instructions)
```

### `cceMonomerTemplateValidator::ValidateProperties()`

- **符号原名**：`__ZN27cceMonomerTemplateValidator18ValidatePropertiesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：133 行

```asm
00000000006e213c	sub	sp, sp, #0x70
00000000006e2140	stp	x26, x25, [sp, #0x20]
00000000006e2144	stp	x24, x23, [sp, #0x30]
00000000006e2148	stp	x22, x21, [sp, #0x40]
00000000006e214c	stp	x20, x19, [sp, #0x50]
00000000006e2150	stp	x29, x30, [sp, #0x60]
00000000006e2154	add	x29, sp, #0x60
00000000006e2158	mov	x19, x0
00000000006e215c	ldr	x0, [x0]
00000000006e2160	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000006e2164	mov	x21, x0
00000000006e2168	ldr	x0, [x19]
00000000006e216c	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000006e2170	mov	x20, x0
00000000006e2174	ldr	x0, [x19]
00000000006e2178	bl	__ZNK18cceMonomerTemplate11GetFullNameEv
00000000006e217c	ldrb	w8, [x0, #0x17]
00000000006e2180	sxtb	w9, w8
00000000006e2184	ldr	x10, [x0, #0x8]
00000000006e2188	cmp	w9, #0x0
00000000006e218c	csel	x8, x10, x8, lt
00000000006e2190	cbnz	x8, 0x6e21c0
00000000006e2194	adrp	x1, 621 ; 0x94f000
00000000006e2198	add	x1, x1, #0x137 ; literal pool for: "Full name must not be blank"
00000000006e219c	add	x0, sp, #0x8
00000000006e21a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e21a4	add	x1, sp, #0x8
00000000006e21a8	mov	x0, x19
00000000006e21ac	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e21b0	ldrsb	w8, [sp, #0x1f]
00000000006e21b4	tbz	w8, #0x1f, 0x6e21c0
00000000006e21b8	ldr	x0, [sp, #0x8]
00000000006e21bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e21c0	ldr	x0, [x19]
00000000006e21c4	bl	__ZNK18cceMonomerTemplate9GetSymbolEv
00000000006e21c8	ldrb	w8, [x0, #0x17]
00000000006e21cc	sxtb	w9, w8
00000000006e21d0	ldr	x10, [x0, #0x8]
00000000006e21d4	cmp	w9, #0x0
00000000006e21d8	csel	x8, x10, x8, lt
00000000006e21dc	cbnz	x8, 0x6e220c
00000000006e21e0	adrp	x1, 621 ; 0x94f000
00000000006e21e4	add	x1, x1, #0x153 ; literal pool for: "Symbol must not be blank"
00000000006e21e8	add	x0, sp, #0x8
00000000006e21ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e21f0	add	x1, sp, #0x8
00000000006e21f4	mov	x0, x19
00000000006e21f8	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e21fc	ldrsb	w8, [sp, #0x1f]
00000000006e2200	tbz	w8, #0x1f, 0x6e220c
00000000006e2204	ldr	x0, [sp, #0x8]
00000000006e2208	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e220c	ldr	x0, [x19]
00000000006e2210	bl	__ZNK18cceMonomerTemplate9GetSymbolEv
00000000006e2214	ldrb	w8, [x0, #0x17]
00000000006e2218	sxtb	w9, w8
00000000006e221c	ldp	x10, x11, [x0]
00000000006e2220	cmp	w9, #0x0
00000000006e2224	csel	x23, x10, x0, lt
00000000006e2228	csel	x24, x11, x8, lt
00000000006e222c	cbz	x24, 0x6e2294
00000000006e2230	mov	x25, #0x0
00000000006e2234	adrp	x22, 621 ; 0x94f000
00000000006e2238	add	x22, x22, #0x16c ; literal pool for: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#-_(),"
00000000006e223c	ldrsb	w1, [x23, x25]
00000000006e2240	mov	x0, x22
00000000006e2244	mov	w2, #0x44
00000000006e2248	bl	0x889670 ; symbol stub for: _memchr
00000000006e224c	cbz	x0, 0x6e2260
00000000006e2250	add	x25, x25, #0x1
00000000006e2254	cmp	x24, x25
00000000006e2258	b.ne	0x6e223c
00000000006e225c	b	0x6e2294
00000000006e2260	cmn	x25, #0x1
00000000006e2264	b.eq	0x6e2294
00000000006e2268	adrp	x1, 621 ; 0x94f000
00000000006e226c	add	x1, x1, #0x1b1 ; literal pool for: "Symbol may contain only alphanumeric characters and the symbols '-', '_', '(', ')', ',' and '#'"
00000000006e2270	add	x0, sp, #0x8
00000000006e2274	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2278	add	x1, sp, #0x8
00000000006e227c	mov	x0, x19
00000000006e2280	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e2284	ldrsb	w8, [sp, #0x1f]
00000000006e2288	tbz	w8, #0x1f, 0x6e2294
00000000006e228c	ldr	x0, [sp, #0x8]
00000000006e2290	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e2294	cmp	w21, #0x8
00000000006e2298	b.ne	0x6e230c
00000000006e229c	ldr	x0, [x19]
00000000006e22a0	bl	__ZNK18cceMonomerTemplate16GetNaturalAnalogEv
00000000006e22a4	ldrb	w8, [x0, #0x17]
00000000006e22a8	sxtb	w9, w8
00000000006e22ac	ldr	x10, [x0, #0x8]
00000000006e22b0	cmp	w9, #0x0
00000000006e22b4	csel	x8, x10, x8, lt
00000000006e22b8	cbz	x8, 0x6e230c
00000000006e22bc	ldr	x0, [x19]
00000000006e22c0	bl	__ZNK18cceMonomerTemplate32IsNaturalAnalogRiboseOrPhosphateEv
00000000006e22c4	cmp	w20, #0x2
00000000006e22c8	b.ne	0x6e22d0
00000000006e22cc	cbz	w0, 0x6e22e0
00000000006e22d0	cmp	w20, #0x4
00000000006e22d4	b.ne	0x6e230c
00000000006e22d8	eor	w8, w0, #0x1
00000000006e22dc	tbnz	w8, #0x0, 0x6e230c
00000000006e22e0	adrp	x1, 621 ; 0x94f000
00000000006e22e4	add	x1, x1, #0x211 ; literal pool for: "Monomer type and natural analog are inconsistent"
00000000006e22e8	add	x0, sp, #0x8
00000000006e22ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e22f0	add	x1, sp, #0x8
00000000006e22f4	mov	x0, x19
00000000006e22f8	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e22fc	ldrsb	w8, [sp, #0x1f]
00000000006e2300	tbz	w8, #0x1f, 0x6e230c
00000000006e2304	ldr	x0, [sp, #0x8]
00000000006e2308	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e230c	ldp	x29, x30, [sp, #0x60]
00000000006e2310	ldp	x20, x19, [sp, #0x50]
00000000006e2314	ldp	x22, x21, [sp, #0x40]
00000000006e2318	ldp	x24, x23, [sp, #0x30]
00000000006e231c	ldp	x26, x25, [sp, #0x20]
00000000006e2320	add	sp, sp, #0x70
00000000006e2324	ret
00000000006e2328	b	0x6e2334
00000000006e232c	b	0x6e2334
00000000006e2330	b	0x6e2334
00000000006e2334	mov	x19, x0
00000000006e2338	ldrsb	w8, [sp, #0x1f]
00000000006e233c	tbz	w8, #0x1f, 0x6e2348
00000000006e2340	ldr	x0, [sp, #0x8]
00000000006e2344	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e2348	mov	x0, x19
00000000006e234c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateValidator::FormatValidationMessages(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN27cceMonomerTemplateValidator24FormatValidationMessagesERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：120 行

```asm
00000000006e1e8c	sub	sp, sp, #0x180
00000000006e1e90	stp	x28, x27, [sp, #0x120]
00000000006e1e94	stp	x26, x25, [sp, #0x130]
00000000006e1e98	stp	x24, x23, [sp, #0x140]
00000000006e1e9c	stp	x22, x21, [sp, #0x150]
00000000006e1ea0	stp	x20, x19, [sp, #0x160]
00000000006e1ea4	stp	x29, x30, [sp, #0x170]
00000000006e1ea8	add	x29, sp, #0x170
00000000006e1eac	mov	x20, x0
00000000006e1eb0	mov	x19, x8
00000000006e1eb4	ldp	x22, x21, [x0]
00000000006e1eb8	add	x0, sp, #0x8
00000000006e1ebc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000006e1ec0	ldp	x8, x9, [x20]
00000000006e1ec4	cmp	x9, x8
00000000006e1ec8	b.eq	0x6e1fb4
00000000006e1ecc	mov	x26, #0x0
00000000006e1ed0	mov	x27, #0x0
00000000006e1ed4	sub	x9, x21, x22
00000000006e1ed8	asr	x9, x9, #3
00000000006e1edc	mov	x28, #-0x5555555555555556
00000000006e1ee0	movk	x28, #0xaaab
00000000006e1ee4	mul	x25, x9, x28
00000000006e1ee8	adrp	x21, 622 ; 0x94f000
00000000006e1eec	add	x21, x21, #0xec ; literal pool for: ". "
00000000006e1ef0	adrp	x22, 707 ; 0x9a4000
00000000006e1ef4	ldr	x22, [x22, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006e1ef8	cmp	x25, #0x2
00000000006e1efc	b.lo	0x6e1f1c
00000000006e1f00	add	w1, w27, #0x1
00000000006e1f04	add	x0, sp, #0x8
00000000006e1f08	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000006e1f0c	mov	x1, x21
00000000006e1f10	mov	w2, #0x2
00000000006e1f14	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006e1f18	ldr	x8, [x20]
00000000006e1f1c	add	x8, x8, x26
00000000006e1f20	ldrb	w9, [x8, #0x17]
00000000006e1f24	sxtb	w10, w9
00000000006e1f28	ldp	x11, x12, [x8]
00000000006e1f2c	cmp	w10, #0x0
00000000006e1f30	csel	x1, x11, x8, lt
00000000006e1f34	csel	x2, x12, x9, lt
00000000006e1f38	add	x0, sp, #0x8
00000000006e1f3c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006e1f40	mov	x23, x0
00000000006e1f44	ldr	x8, [x0]
00000000006e1f48	ldur	x8, [x8, #-0x18]
00000000006e1f4c	add	x0, x0, x8
00000000006e1f50	sub	x8, x29, #0x60
00000000006e1f54	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006e1f58	sub	x0, x29, #0x60
00000000006e1f5c	mov	x1, x22
00000000006e1f60	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006e1f64	ldr	x8, [x0]
00000000006e1f68	ldr	x8, [x8, #0x38]
00000000006e1f6c	mov	w1, #0xa
00000000006e1f70	blr	x8
00000000006e1f74	mov	x24, x0
00000000006e1f78	sub	x0, x29, #0x60
00000000006e1f7c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006e1f80	mov	x0, x23
00000000006e1f84	mov	x1, x24
00000000006e1f88	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006e1f8c	mov	x0, x23
00000000006e1f90	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006e1f94	add	x27, x27, #0x1
00000000006e1f98	ldp	x8, x9, [x20]
00000000006e1f9c	sub	x9, x9, x8
00000000006e1fa0	asr	x9, x9, #3
00000000006e1fa4	mul	x9, x9, x28
00000000006e1fa8	add	x26, x26, #0x18
00000000006e1fac	cmp	x9, x27
00000000006e1fb0	b.hi	0x6e1ef8
00000000006e1fb4	add	x8, sp, #0x8
00000000006e1fb8	add	x20, x8, #0x8
00000000006e1fbc	mov	x8, x19
00000000006e1fc0	mov	x0, x20
00000000006e1fc4	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006e1fc8	adrp	x19, 759 ; 0x9d8000
00000000006e1fcc	add	x19, x19, #0x6c8
00000000006e1fd0	ldr	x8, [x19]
00000000006e1fd4	str	x8, [sp, #0x8]
00000000006e1fd8	ldr	x9, [x19, #0x18]
00000000006e1fdc	ldur	x8, [x8, #-0x18]
00000000006e1fe0	add	x21, sp, #0x8
00000000006e1fe4	str	x9, [x21, x8]
00000000006e1fe8	adrp	x8, 759 ; 0x9d8000
00000000006e1fec	add	x8, x8, #0x750
00000000006e1ff0	add	x8, x8, #0x10
00000000006e1ff4	str	x8, [sp, #0x10]
00000000006e1ff8	ldrsb	w8, [sp, #0x67]
00000000006e1ffc	tbz	w8, #0x1f, 0x6e2008
00000000006e2000	ldr	x0, [sp, #0x50]
00000000006e2004	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e2008	mov	x0, x20
00000000006e200c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006e2010	add	x1, x19, #0x8
00000000006e2014	add	x0, sp, #0x8
00000000006e2018	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006e201c	add	x0, x21, #0x70
00000000006e2020	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006e2024	ldp	x29, x30, [sp, #0x170]
00000000006e2028	ldp	x20, x19, [sp, #0x160]
00000000006e202c	ldp	x22, x21, [sp, #0x150]
00000000006e2030	ldp	x24, x23, [sp, #0x140]
00000000006e2034	ldp	x26, x25, [sp, #0x130]
00000000006e2038	ldp	x28, x27, [sp, #0x120]
00000000006e203c	add	sp, sp, #0x180
00000000006e2040	ret
00000000006e2044	b	0x6e2058
00000000006e2048	mov	x19, x0
00000000006e204c	sub	x0, x29, #0x60
00000000006e2050	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006e2054	b	0x6e205c
00000000006e2058	mov	x19, x0
00000000006e205c	add	x0, sp, #0x8
00000000006e2060	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006e2064	mov	x0, x19
00000000006e2068	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateValidator::CanAddToLibrary(cceMonomerTemplate const&, cceMonomerLibrary const&)`

- **符号原名**：`__ZN27cceMonomerTemplateValidator15CanAddToLibraryERK18cceMonomerTemplateRK17cceMonomerLibrary`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000006e2f64	sub	sp, sp, #0xc0
00000000006e2f68	stp	x22, x21, [sp, #0x90]
00000000006e2f6c	stp	x20, x19, [sp, #0xa0]
00000000006e2f70	stp	x29, x30, [sp, #0xb0]
00000000006e2f74	add	x29, sp, #0xb0
00000000006e2f78	mov	x21, x2
00000000006e2f7c	mov	x20, x1
00000000006e2f80	mov	x19, x0
00000000006e2f84	bl	__ZN27cceMonomerTemplateValidator7IsValidERK18cceMonomerTemplate
00000000006e2f88	cbz	w0, 0x6e30ac
00000000006e2f8c	mov	x0, x20
00000000006e2f90	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000006e2f94	cmp	w0, #0x20
00000000006e2f98	b.ne	0x6e2fd8
00000000006e2f9c	mov	x0, x21
00000000006e2fa0	mov	x1, x20
00000000006e2fa4	bl	__ZNK17cceMonomerLibrary15ContainsMonomerERK18cceMonomerTemplate
00000000006e2fa8	cbz	w0, 0x6e2fd8
00000000006e2fac	adrp	x1, 621 ; 0x94f000
00000000006e2fb0	add	x1, x1, #0xef ; literal pool for: "A blob with the same name already exists"
00000000006e2fb4	sub	x0, x29, #0x40
00000000006e2fb8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e2fbc	sub	x1, x29, #0x40
00000000006e2fc0	mov	x0, x19
00000000006e2fc4	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e2fc8	ldursb	w8, [x29, #-0x29]
00000000006e2fcc	tbz	w8, #0x1f, 0x6e2fd8
00000000006e2fd0	ldur	x0, [x29, #-0x40]
00000000006e2fd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e2fd8	add	x8, sp, #0x18
00000000006e2fdc	mov	x0, x20
00000000006e2fe0	bl	__ZNK18cceMonomerTemplate19GetUniqueIdentifierEv
00000000006e2fe4	add	x1, sp, #0x18
00000000006e2fe8	mov	x0, x21
00000000006e2fec	bl	__ZNK17cceMonomerLibrary32GetNextVersionForMonomerTemplateE20cceMonomerIdentifier
00000000006e2ff0	mov	x21, x0
00000000006e2ff4	ldrsb	w8, [sp, #0x6f]
00000000006e2ff8	tbz	w8, #0x1f, 0x6e3004
00000000006e2ffc	ldr	x0, [sp, #0x58]
00000000006e3000	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e3004	ldrsb	w8, [sp, #0x47]
00000000006e3008	tbz	w8, #0x1f, 0x6e3014
00000000006e300c	ldr	x0, [sp, #0x30]
00000000006e3010	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e3014	ldrsb	w8, [sp, #0x2f]
00000000006e3018	tbz	w8, #0x1f, 0x6e3024
00000000006e301c	ldr	x0, [sp, #0x18]
00000000006e3020	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e3024	mov	x0, x20
00000000006e3028	bl	__ZNK18cceMonomerTemplate10GetVersionEv
00000000006e302c	ldr	w8, [x0]
00000000006e3030	cmp	w8, w21
00000000006e3034	b.eq	0x6e30a0
00000000006e3038	mov	x8, sp
00000000006e303c	mov	x0, x21
00000000006e3040	mov	x1, #0x0
00000000006e3044	bl	__ZN2cs8NumToStrEjPKc
00000000006e3048	adrp	x2, 620 ; 0x94f000
00000000006e304c	add	x2, x2, #0x118 ; literal pool for: "The monomer must have version "
00000000006e3050	mov	x0, sp
00000000006e3054	mov	x1, #0x0
00000000006e3058	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000006e305c	ldr	q0, [x0]
00000000006e3060	ldr	x8, [x0, #0x10]
00000000006e3064	stur	x8, [x29, #-0x30]
00000000006e3068	stur	q0, [x29, #-0x40]
00000000006e306c	stp	xzr, xzr, [x0, #0x8]
00000000006e3070	str	xzr, [x0]
00000000006e3074	sub	x1, x29, #0x40
00000000006e3078	mov	x0, x19
00000000006e307c	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e3080	ldursb	w8, [x29, #-0x29]
00000000006e3084	tbz	w8, #0x1f, 0x6e3090
00000000006e3088	ldur	x0, [x29, #-0x40]
00000000006e308c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e3090	ldrsb	w8, [sp, #0x17]
00000000006e3094	tbz	w8, #0x1f, 0x6e30a0
00000000006e3098	ldr	x0, [sp]
00000000006e309c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e30a0	ldp	x8, x9, [x19, #0x8]
00000000006e30a4	cmp	x8, x9
00000000006e30a8	cset	w0, eq
00000000006e30ac	ldp	x29, x30, [sp, #0xb0]
00000000006e30b0	ldp	x20, x19, [sp, #0xa0]
00000000006e30b4	ldp	x22, x21, [sp, #0x90]
00000000006e30b8	add	sp, sp, #0xc0
00000000006e30bc	ret
00000000006e30c0	mov	x19, x0
00000000006e30c4	ldursb	w8, [x29, #-0x29]
00000000006e30c8	tbz	w8, #0x1f, 0x6e3110
00000000006e30cc	ldur	x0, [x29, #-0x40]
00000000006e30d0	b	0x6e30fc
00000000006e30d4	mov	x19, x0
00000000006e30d8	ldursb	w8, [x29, #-0x29]
00000000006e30dc	tbz	w8, #0x1f, 0x6e30f0
00000000006e30e0	ldur	x0, [x29, #-0x40]
00000000006e30e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e30e8	b	0x6e30f0
00000000006e30ec	mov	x19, x0
00000000006e30f0	ldrsb	w8, [sp, #0x17]
00000000006e30f4	tbz	w8, #0x1f, 0x6e3110
00000000006e30f8	ldr	x0, [sp]
00000000006e30fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e3100	b	0x6e3110
00000000006e3104	mov	x19, x0
00000000006e3108	add	x0, sp, #0x18
00000000006e310c	bl	__ZN20cceMonomerIdentifierD1Ev
00000000006e3110	mov	x0, x19
00000000006e3114	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateValidator::ValidateStructure()`

- **符号原名**：`__ZN27cceMonomerTemplateValidator17ValidateStructureEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000006e2350	sub	sp, sp, #0x70
00000000006e2354	stp	x20, x19, [sp, #0x50]
00000000006e2358	stp	x29, x30, [sp, #0x60]
00000000006e235c	add	x29, sp, #0x60
00000000006e2360	mov	x19, x0
00000000006e2364	ldr	x0, [x0]
00000000006e2368	add	x8, sp, #0x20
00000000006e236c	bl	__ZNK18cceMonomerTemplate12GetStructureEv
00000000006e2370	ldr	x0, [x19]
00000000006e2374	bl	__ZNK18cceMonomerTemplate8GetCDXMLEv
00000000006e2378	ldrb	w8, [x0, #0x17]
00000000006e237c	sxtb	w9, w8
00000000006e2380	ldr	x10, [x0, #0x8]
00000000006e2384	cmp	w9, #0x0
00000000006e2388	csel	x8, x10, x8, lt
00000000006e238c	cbz	x8, 0x6e241c
00000000006e2390	ldr	x0, [sp, #0x20]
00000000006e2394	cbz	x0, 0x6e241c
00000000006e2398	mov	w1, #0x8001
00000000006e239c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000006e23a0	stp	x0, x1, [sp, #0x8]
00000000006e23a4	add	x0, sp, #0x8
00000000006e23a8	bl	__ZNK15CDXObjectsRange4sizeEv
00000000006e23ac	cmp	w0, #0x1
00000000006e23b0	b.ne	0x6e241c
00000000006e23b4	ldr	x8, [sp, #0x8]
00000000006e23b8	ldr	x0, [x8, #0x28]
00000000006e23bc	mov	w1, #0x8003
00000000006e23c0	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000006e23c4	stp	x0, x1, [x29, #-0x20]
00000000006e23c8	ldr	x8, [sp, #0x8]
00000000006e23cc	ldr	x0, [x8, #0x28]
00000000006e23d0	mov	w1, #0x8002
00000000006e23d4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000006e23d8	stp	x0, x1, [sp, #0x30]
00000000006e23dc	sub	x0, x29, #0x20
00000000006e23e0	bl	__ZNK15CDXObjectsRange4sizeEv
00000000006e23e4	cmp	w0, #0x1
00000000006e23e8	b.lt	0x6e23fc
00000000006e23ec	add	x0, sp, #0x30
00000000006e23f0	bl	__ZNK15CDXObjectsRange4sizeEv
00000000006e23f4	cmp	w0, #0x1
00000000006e23f8	b.ge	0x6e241c
00000000006e23fc	sub	x0, x29, #0x20
00000000006e2400	bl	__ZNK15CDXObjectsRange4sizeEv
00000000006e2404	cmp	w0, #0x1
00000000006e2408	b.eq	0x6e2448
00000000006e240c	add	x0, sp, #0x30
00000000006e2410	bl	__ZNK15CDXObjectsRange4sizeEv
00000000006e2414	cmp	w0, #0x1
00000000006e2418	b.eq	0x6e2448
00000000006e241c	adrp	x1, 621 ; 0x94f000
00000000006e2420	add	x1, x1, #0x242 ; literal pool for: "The monomer must have a single structure or group"
00000000006e2424	add	x0, sp, #0x8
00000000006e2428	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e242c	add	x1, sp, #0x8
00000000006e2430	mov	x0, x19
00000000006e2434	bl	__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e2438	ldrsb	w8, [sp, #0x1f]
00000000006e243c	tbz	w8, #0x1f, 0x6e2448
00000000006e2440	ldr	x0, [sp, #0x8]
00000000006e2444	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e2448	add	x8, sp, #0x20
00000000006e244c	add	x0, x8, #0x8
00000000006e2450	bl	__ZN5boost6detail12shared_countD2Ev
00000000006e2454	ldp	x29, x30, [sp, #0x60]
00000000006e2458	ldp	x20, x19, [sp, #0x50]
00000000006e245c	add	sp, sp, #0x70
00000000006e2460	ret
00000000006e2464	mov	x19, x0
00000000006e2468	ldrsb	w8, [sp, #0x1f]
00000000006e246c	tbz	w8, #0x1f, 0x6e2484
00000000006e2470	ldr	x0, [sp, #0x8]
00000000006e2474	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e2478	b	0x6e2484
00000000006e247c	b	0x6e2480
00000000006e2480	mov	x19, x0
00000000006e2484	add	x8, sp, #0x20
00000000006e2488	add	x0, x8, #0x8
00000000006e248c	bl	__ZN5boost6detail12shared_countD2Ev
00000000006e2490	mov	x0, x19
00000000006e2494	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateValidator::IsValid(cceMonomerTemplate const&)`

- **符号原名**：`__ZN27cceMonomerTemplateValidator7IsValidERK18cceMonomerTemplate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000006e2084	sub	sp, sp, #0x40
00000000006e2088	stp	x22, x21, [sp, #0x10]
00000000006e208c	stp	x20, x19, [sp, #0x20]
00000000006e2090	stp	x29, x30, [sp, #0x30]
00000000006e2094	add	x29, sp, #0x30
00000000006e2098	mov	x20, x1
00000000006e209c	mov	x19, x0
00000000006e20a0	add	x21, x0, #0x8
00000000006e20a4	mov	x0, x21
00000000006e20a8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
00000000006e20ac	str	x20, [x19]
00000000006e20b0	mov	x0, x19
00000000006e20b4	bl	__ZN27cceMonomerTemplateValidator18ValidatePropertiesEv
00000000006e20b8	mov	x0, x19
00000000006e20bc	bl	__ZN27cceMonomerTemplateValidator17ValidateStructureEv
00000000006e20c0	mov	x0, x19
00000000006e20c4	bl	__ZN27cceMonomerTemplateValidator24ValidateAttachmentPointsEv
00000000006e20c8	ldp	x0, x1, [x19, #0x8]
00000000006e20cc	subs	x8, x1, x0
00000000006e20d0	asr	x8, x8, #3
00000000006e20d4	mov	x9, #-0x5555555555555556
00000000006e20d8	movk	x9, #0xaaab
00000000006e20dc	mul	x8, x8, x9
00000000006e20e0	clz	x8, x8
00000000006e20e4	mov	w9, #0x7e
00000000006e20e8	sub	x8, x9, x8, lsl #1
00000000006e20ec	cmp	x1, x0
00000000006e20f0	csel	x3, xzr, x8, eq
00000000006e20f4	mov	x2, sp
00000000006e20f8	mov	w4, #0x1
00000000006e20fc	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEELb0EEEvT1_SC_T0_NS_15iterator_traitsISC_E15difference_typeEb
00000000006e2100	ldp	x0, x1, [x19, #0x8]
00000000006e2104	add	x2, sp, #0x8
00000000006e2108	bl	__ZNSt3__18__uniqueB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEESA_RNS_10__equal_toEEENS_4pairIT0_SE_EESE_T1_OT2_
00000000006e210c	mov	x1, x0
00000000006e2110	ldr	x2, [x19, #0x10]
00000000006e2114	mov	x0, x21
00000000006e2118	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE5eraseENS_11__wrap_iterIPKS6_EESC_
00000000006e211c	ldp	x8, x9, [x19, #0x8]
00000000006e2120	cmp	x8, x9
00000000006e2124	cset	w0, eq
00000000006e2128	ldp	x29, x30, [sp, #0x30]
00000000006e212c	ldp	x20, x19, [sp, #0x20]
00000000006e2130	ldp	x22, x21, [sp, #0x10]
00000000006e2134	add	sp, sp, #0x40
00000000006e2138	ret
```

### `cceMonomerTemplateValidator::GetValidationErrors() const`

- **符号原名**：`__ZNK27cceMonomerTemplateValidator19GetValidationErrorsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006e3134	stp	xzr, xzr, [x8]
00000000006e3138	str	xzr, [x8, #0x10]
00000000006e313c	ldp	x1, x2, [x0, #0x8]
00000000006e3140	sub	x9, x2, x1
00000000006e3144	asr	x9, x9, #3
00000000006e3148	mov	x10, #-0x5555555555555556
00000000006e314c	movk	x10, #0xaaab
00000000006e3150	mul	x3, x9, x10
00000000006e3154	mov	x0, x8
00000000006e3158	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
```

### `cceMonomerTemplateValidator::AddError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN27cceMonomerTemplateValidator8AddErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000006e3118	mov	x8, x0
00000000006e311c	add	x0, x0, #0x8
00000000006e3120	ldp	x9, x8, [x8, #0x10]
00000000006e3124	cmp	x9, x8
00000000006e3128	b.eq	0x6e3130
00000000006e312c	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
00000000006e3130	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
```


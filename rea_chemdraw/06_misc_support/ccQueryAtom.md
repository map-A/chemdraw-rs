# 类反汇编规范：`ccQueryAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccQueryAtom::SetFlexCharge(ccSet const&)` | 21 | Medium |
| `ccQueryAtom::ccQueryAtom()` | 39 | Complex |
| `ccQueryAtom::ccQueryAtom()` | 1 | Trivial/Inline |
| `ccQueryAtom::ccQueryAtom(ccAtom const&)` | 39 | Complex |
| `ccQueryAtom::ccQueryAtom(ccAtom const&)` | 1 | Trivial/Inline |
| `ccQueryAtom::ccQueryAtom(int)` | 42 | Complex |
| `ccQueryAtom::ccQueryAtom(int)` | 1 | Trivial/Inline |
| `ccQueryAtom::operator=(ccQueryAtom const&)` | 39 | Complex |
| `ccQueryAtom::SetFlexType(ccSet const&)` | 13 | Medium |
| `ccQueryAtom::ShouldBeQueryAtomType() const` | 26 | Medium |
| `ccQueryAtom::Validate(ccValidationPacket&, int)` | 202 | Complex |
| `ccQueryAtom::~ccQueryAtom()` | 1 | Trivial/Inline |
| `ccQueryAtom::~ccQueryAtom()` | 5 | Medium |
| `ccQueryAtom::ObjType() const` | 2 | Trivial/Inline |
| `ccQueryAtom::Clone() const` | 18 | Medium |
| `ccQueryAtom::IsQuery() const` | 2 | Trivial/Inline |
| `ccQueryAtom::QueryCouldMatchH() const` | 12 | Medium |
| `ccQueryAtom::~ccQueryAtom()` | 16 | Medium |
| `ccQueryAtom::ccQueryAtom(ccQueryAtom const&)` | 46 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccQueryAtom::Validate(ccValidationPacket&, int)`

- **符号原名**：`__ZN11ccQueryAtom8ValidateER18ccValidationPacketi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：202 行

```asm
00000000006b2430	sub	sp, sp, #0x120
00000000006b2434	stp	x28, x27, [sp, #0xc0]
00000000006b2438	stp	x26, x25, [sp, #0xd0]
00000000006b243c	stp	x24, x23, [sp, #0xe0]
00000000006b2440	stp	x22, x21, [sp, #0xf0]
00000000006b2444	stp	x20, x19, [sp, #0x100]
00000000006b2448	stp	x29, x30, [sp, #0x110]
00000000006b244c	add	x29, sp, #0x110
00000000006b2450	mov	x21, x2
00000000006b2454	mov	x19, x1
00000000006b2458	mov	x20, x0
00000000006b245c	ldr	x8, [x0]
00000000006b2460	ldr	x8, [x8, #0xa0]
00000000006b2464	blr	x8
00000000006b2468	mov	x22, x19
00000000006b246c	ldr	x8, [x22, #0x18]!
00000000006b2470	cbnz	x8, 0x6b2700
00000000006b2474	ldr	w24, [x20, #0x14]
00000000006b2478	cmp	w24, #0xdd
00000000006b247c	cset	w25, eq
00000000006b2480	b.ne	0x6b2538
00000000006b2484	ldr	w8, [x20, #0xc8]
00000000006b2488	cmn	w8, #0x1
00000000006b248c	b.eq	0x6b2580
00000000006b2490	add	x0, sp, #0x68
00000000006b2494	mov	w1, #-0x1
00000000006b2498	bl	__ZN5ccSetC1Ei
00000000006b249c	add	x0, sp, #0x68
00000000006b24a0	mov	w1, #0x0
00000000006b24a4	mov	w2, #0x1
00000000006b24a8	bl	__ZN5ccSet6SetMemEib
00000000006b24ac	add	x0, sp, #0x68
00000000006b24b0	mov	w1, #0xde
00000000006b24b4	mov	w2, #0x1
00000000006b24b8	bl	__ZN5ccSet6SetMemEib
00000000006b24bc	add	x0, sp, #0x68
00000000006b24c0	mov	w1, #0xdd
00000000006b24c4	mov	w2, #0x1
00000000006b24c8	bl	__ZN5ccSet6SetMemEib
00000000006b24cc	add	x23, x20, #0x78
00000000006b24d0	add	x1, sp, #0x68
00000000006b24d4	mov	x0, x23
00000000006b24d8	bl	__ZNK5ccSet10IntersectsERKS_
00000000006b24dc	cbz	w0, 0x6b252c
00000000006b24e0	ldrb	w8, [x19, #0x10]
00000000006b24e4	cbz	w8, 0x6b252c
00000000006b24e8	add	x8, sp, #0x10
00000000006b24ec	add	x1, sp, #0x68
00000000006b24f0	mov	x0, x23
00000000006b24f4	bl	__ZNK5ccSetmiERKS_
00000000006b24f8	add	x1, sp, #0x10
00000000006b24fc	mov	x0, x23
00000000006b2500	bl	__ZN5ccSetaSERKS_
00000000006b2504	mov	w26, #0x1
00000000006b2508	mov	x0, x23
00000000006b250c	mov	w1, #0xdb
00000000006b2510	mov	w2, #0x0
00000000006b2514	mov	w3, #0x1
00000000006b2518	bl	__ZN5ccSet6ResizeEibb
00000000006b251c	ldr	x8, [x19, #0x20]
00000000006b2520	strb	w26, [x8]
00000000006b2524	add	x0, sp, #0x10
00000000006b2528	bl	__ZN5ccSetD1Ev
00000000006b252c	add	x0, sp, #0x68
00000000006b2530	bl	__ZN5ccSetD1Ev
00000000006b2534	b	0x6b2580
00000000006b2538	ldr	w8, [x20, #0xc8]
00000000006b253c	ldrb	w9, [x19, #0x10]
00000000006b2540	cmn	w8, #0x1
00000000006b2544	ccmp	w9, #0x0, #0x4, ne
00000000006b2548	b.eq	0x6b2580
00000000006b254c	add	x23, x20, #0x78
00000000006b2550	adrp	x1, 835 ; 0x9f5000
00000000006b2554	add	x1, x1, #0xca0
00000000006b2558	mov	x0, x23
00000000006b255c	bl	__ZN5ccSetaSERKS_
00000000006b2560	mov	w26, #0x1
00000000006b2564	mov	x0, x23
00000000006b2568	mov	w1, #0xdb
00000000006b256c	mov	w2, #0x0
00000000006b2570	mov	w3, #0x1
00000000006b2574	bl	__ZN5ccSet6ResizeEibb
00000000006b2578	ldr	x8, [x19, #0x20]
00000000006b257c	strb	w26, [x8]
00000000006b2580	ldr	w8, [x20, #0x128]
00000000006b2584	cmn	w8, #0x1e7
00000000006b2588	b.ne	0x6b2598
00000000006b258c	ldr	w9, [x20, #0x130]
00000000006b2590	cmn	w9, #0x1e7
00000000006b2594	b.eq	0x6b259c
00000000006b2598	mov	w25, #0x1
00000000006b259c	ldr	w9, [x20, #0x120]
00000000006b25a0	ldr	w10, [x20, #0x138]
00000000006b25a4	cmp	w10, #0x5
00000000006b25a8	b.lo	0x6b25c8
00000000006b25ac	ldrb	w11, [x19, #0x10]
00000000006b25b0	cbz	w11, 0x6b25c8
00000000006b25b4	mov	w10, #0x0
00000000006b25b8	str	wzr, [x20, #0x138]
00000000006b25bc	ldr	x11, [x19, #0x20]
00000000006b25c0	mov	w12, #0x1
00000000006b25c4	strb	w12, [x11]
00000000006b25c8	ldr	w11, [x20, #0x64]
00000000006b25cc	cmn	w11, #0x1e7
00000000006b25d0	b.eq	0x6b2608
00000000006b25d4	ldr	w12, [x20, #0x68]
00000000006b25d8	cmp	w11, w12
00000000006b25dc	ccmp	w11, #0x0, #0x8, le
00000000006b25e0	ccmp	w12, #0x14, #0x0, ge
00000000006b25e4	b.le	0x6b2608
00000000006b25e8	ldrb	w12, [x19, #0x10]
00000000006b25ec	cbz	w12, 0x6b2608
00000000006b25f0	mov	w11, #-0x1e7
00000000006b25f4	dup.2s	v0, w11
00000000006b25f8	stur	d0, [x20, #0x64]
00000000006b25fc	ldr	x12, [x19, #0x20]
00000000006b2600	mov	w13, #0x1
00000000006b2604	strb	w13, [x12]
00000000006b2608	mov	x12, x20
00000000006b260c	ldr	w13, [x12, #0x6c]!
00000000006b2610	cmn	w13, #0x1e7
00000000006b2614	b.ne	0x6b268c
00000000006b2618	cmn	w11, #0x1e7
00000000006b261c	ccmp	w10, #0x0, #0x0, eq
00000000006b2620	mov	w8, #-0x1
00000000006b2624	ccmp	w9, w8, #0x0, eq
00000000006b2628	cset	w8, ne
00000000006b262c	orr	w8, w8, w25
00000000006b2630	tbnz	w8, #0x0, 0x6b26fc
00000000006b2634	ldrb	w8, [x19, #0x10]
00000000006b2638	cbz	w8, 0x6b2654
00000000006b263c	ldr	x0, [x19, #0x8]
00000000006b2640	mov	x1, x21
00000000006b2644	bl	__ZN10ccMolecule21ConvertToNonQueryAtomEi
00000000006b2648	ldr	x8, [x19, #0x20]
00000000006b264c	mov	w9, #0x1
00000000006b2650	strb	w9, [x8]
00000000006b2654	mov	w0, #0x60
00000000006b2658	bl	0x889298 ; symbol stub for: __Znwm
00000000006b265c	mov	x20, x0
00000000006b2660	str	x21, [sp]
00000000006b2664	mov	w1, #0x82a
00000000006b2668	bl	__ZN5ccErrC1Eiz
00000000006b266c	mov	x0, x22
00000000006b2670	mov	x1, x20
00000000006b2674	bl	__Z6SetFREPP5ccErrS0_
00000000006b2678	ldr	x8, [x19, #0x20]
00000000006b267c	ldrb	w8, [x8]
00000000006b2680	cmp	w8, #0x0
00000000006b2684	cset	w0, ne
00000000006b2688	b	0x6b2700
00000000006b268c	mov	x9, x20
00000000006b2690	ldr	w10, [x9, #0x70]!
00000000006b2694	cmp	w13, w10
00000000006b2698	mov	w11, #0xff
00000000006b269c	ccmp	w13, w11, #0x2, le
00000000006b26a0	b.lo	0x6b26e0
00000000006b26a4	ldrb	w11, [x19, #0x10]
00000000006b26a8	cbz	w11, 0x6b26e0
00000000006b26ac	cmp	w13, #0x0
00000000006b26b0	csel	w11, w13, wzr, gt
00000000006b26b4	str	w11, [x12]
00000000006b26b8	cmp	w10, w11
00000000006b26bc	csel	x10, x12, x9, lt
00000000006b26c0	ldr	w10, [x10]
00000000006b26c4	mov	w11, #0xfe
00000000006b26c8	cmp	w10, #0xfe
00000000006b26cc	csel	w10, w10, w11, lt
00000000006b26d0	str	w10, [x9]
00000000006b26d4	ldr	x9, [x19, #0x20]
00000000006b26d8	mov	w10, #0x1
00000000006b26dc	strb	w10, [x9]
00000000006b26e0	mov	w0, #0x1
00000000006b26e4	cmp	w24, #0xe5
00000000006b26e8	b.ne	0x6b2700
00000000006b26ec	cmn	w8, #0x1e7
00000000006b26f0	b.eq	0x6b2700
00000000006b26f4	mov	w8, #0x6
00000000006b26f8	str	w8, [x20, #0x14]
00000000006b26fc	mov	w0, #0x1
00000000006b2700	ldp	x29, x30, [sp, #0x110]
00000000006b2704	ldp	x20, x19, [sp, #0x100]
00000000006b2708	ldp	x22, x21, [sp, #0xf0]
00000000006b270c	ldp	x24, x23, [sp, #0xe0]
00000000006b2710	ldp	x26, x25, [sp, #0xd0]
00000000006b2714	ldp	x28, x27, [sp, #0xc0]
00000000006b2718	add	sp, sp, #0x120
00000000006b271c	ret
00000000006b2720	b	0x6b2744
00000000006b2724	mov	x19, x0
00000000006b2728	mov	x0, x20
00000000006b272c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b2730	b	0x6b2750
00000000006b2734	mov	x19, x0
00000000006b2738	add	x0, sp, #0x10
00000000006b273c	bl	__ZN5ccSetD1Ev
00000000006b2740	b	0x6b2748
00000000006b2744	mov	x19, x0
00000000006b2748	add	x0, sp, #0x68
00000000006b274c	bl	__ZN5ccSetD1Ev
00000000006b2750	mov	x0, x19
00000000006b2754	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryAtom::ccQueryAtom(ccQueryAtom const&)`

- **符号原名**：`__ZN11ccQueryAtomC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000006bed74	stp	x22, x21, [sp, #-0x30]!
00000000006bed78	stp	x20, x19, [sp, #0x10]
00000000006bed7c	stp	x29, x30, [sp, #0x20]
00000000006bed80	add	x29, sp, #0x20
00000000006bed84	mov	x21, x1
00000000006bed88	mov	x19, x0
00000000006bed8c	bl	__ZN6ccAtomC2Ev
00000000006bed90	adrp	x8, 791 ; 0x9d5000
00000000006bed94	add	x8, x8, #0x600
00000000006bed98	str	x8, [x0]
00000000006bed9c	mov	w8, #-0x1e7
00000000006beda0	dup.4s	v0, w8
00000000006beda4	stur	q0, [x0, #0x64]
00000000006beda8	add	x20, x0, #0x78
00000000006bedac	mov	x0, x20
00000000006bedb0	mov	w1, #-0x1
00000000006bedb4	bl	__ZN5ccSetC1Ei
00000000006bedb8	add	x22, x19, #0xd0
00000000006bedbc	mov	x0, x22
00000000006bedc0	mov	w1, #-0x1
00000000006bedc4	bl	__ZN5ccSetC1Ei
00000000006bedc8	add	x8, x19, #0x128
00000000006bedcc	mov	w9, #-0x1e7
00000000006bedd0	dup.4s	v0, w9
00000000006bedd4	str	q0, [x8]
00000000006bedd8	mov	x0, x19
00000000006beddc	mov	x1, x21
00000000006bede0	bl	__ZN11ccQueryAtomaSERKS_
00000000006bede4	mov	x0, x19
00000000006bede8	ldp	x29, x30, [sp, #0x20]
00000000006bedec	ldp	x20, x19, [sp, #0x10]
00000000006bedf0	ldp	x22, x21, [sp], #0x30
00000000006bedf4	ret
00000000006bedf8	mov	x21, x0
00000000006bedfc	mov	x0, x22
00000000006bee00	bl	__ZN5ccSetD1Ev
00000000006bee04	b	0x6bee0c
00000000006bee08	mov	x21, x0
00000000006bee0c	mov	x0, x20
00000000006bee10	bl	__ZN5ccSetD1Ev
00000000006bee14	b	0x6bee1c
00000000006bee18	mov	x21, x0
00000000006bee1c	mov	x0, x19
00000000006bee20	bl	__ZN6ccAtomD2Ev
00000000006bee24	mov	x0, x21
00000000006bee28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryAtom::ccQueryAtom(int)`

- **符号原名**：`__ZN11ccQueryAtomC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000006af574	stp	x22, x21, [sp, #-0x30]!
00000000006af578	stp	x20, x19, [sp, #0x10]
00000000006af57c	stp	x29, x30, [sp, #0x20]
00000000006af580	add	x29, sp, #0x20
00000000006af584	mov	x19, x0
00000000006af588	movi	d0, #0000000000000000
00000000006af58c	movi	d1, #0000000000000000
00000000006af590	movi	d2, #0000000000000000
00000000006af594	bl	__ZN6ccAtomC2Eiddd
00000000006af598	adrp	x8, 806 ; 0x9d5000
00000000006af59c	add	x8, x8, #0x600
00000000006af5a0	str	x8, [x0]
00000000006af5a4	mov	w8, #-0x1e7
00000000006af5a8	dup.4s	v0, w8
00000000006af5ac	stur	q0, [x0, #0x64]
00000000006af5b0	add	x20, x0, #0x78
00000000006af5b4	mov	x0, x20
00000000006af5b8	mov	w1, #0xdb
00000000006af5bc	bl	__ZN5ccSetC1Ei
00000000006af5c0	add	x0, x19, #0xd0
00000000006af5c4	mov	w1, #0x0
00000000006af5c8	bl	__ZN5ccSetC1Ei
00000000006af5cc	mov	w8, #-0x1e7
00000000006af5d0	dup.4s	v0, w8
00000000006af5d4	add	x8, x19, #0x128
00000000006af5d8	str	q0, [x8]
00000000006af5dc	str	wzr, [x19, #0x138]
00000000006af5e0	str	wzr, [x19, #0x60]
00000000006af5e4	mov	x0, x19
00000000006af5e8	ldp	x29, x30, [sp, #0x20]
00000000006af5ec	ldp	x20, x19, [sp, #0x10]
00000000006af5f0	ldp	x22, x21, [sp], #0x30
00000000006af5f4	ret
00000000006af5f8	mov	x21, x0
00000000006af5fc	mov	x0, x20
00000000006af600	bl	__ZN5ccSetD1Ev
00000000006af604	b	0x6af60c
00000000006af608	mov	x21, x0
00000000006af60c	mov	x0, x19
00000000006af610	bl	__ZN6ccAtomD2Ev
00000000006af614	mov	x0, x21
00000000006af618	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryAtom::ccQueryAtom()`

- **符号原名**：`__ZN11ccQueryAtomC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000006af434	stp	x22, x21, [sp, #-0x30]!
00000000006af438	stp	x20, x19, [sp, #0x10]
00000000006af43c	stp	x29, x30, [sp, #0x20]
00000000006af440	add	x29, sp, #0x20
00000000006af444	mov	x19, x0
00000000006af448	bl	__ZN6ccAtomC2Ev
00000000006af44c	adrp	x8, 806 ; 0x9d5000
00000000006af450	add	x8, x8, #0x600
00000000006af454	str	x8, [x0]
00000000006af458	mov	w8, #-0x1e7
00000000006af45c	dup.4s	v0, w8
00000000006af460	stur	q0, [x0, #0x64]
00000000006af464	add	x20, x0, #0x78
00000000006af468	mov	x0, x20
00000000006af46c	mov	w1, #0xdb
00000000006af470	bl	__ZN5ccSetC1Ei
00000000006af474	add	x0, x19, #0xd0
00000000006af478	mov	w1, #0x0
00000000006af47c	bl	__ZN5ccSetC1Ei
00000000006af480	mov	w8, #-0x1e7
00000000006af484	dup.4s	v0, w8
00000000006af488	add	x8, x19, #0x128
00000000006af48c	str	q0, [x8]
00000000006af490	str	wzr, [x19, #0x138]
00000000006af494	str	wzr, [x19, #0x60]
00000000006af498	mov	x0, x19
00000000006af49c	ldp	x29, x30, [sp, #0x20]
00000000006af4a0	ldp	x20, x19, [sp, #0x10]
00000000006af4a4	ldp	x22, x21, [sp], #0x30
00000000006af4a8	ret
00000000006af4ac	mov	x21, x0
00000000006af4b0	mov	x0, x20
00000000006af4b4	bl	__ZN5ccSetD1Ev
00000000006af4b8	b	0x6af4c0
00000000006af4bc	mov	x21, x0
00000000006af4c0	mov	x0, x19
00000000006af4c4	bl	__ZN6ccAtomD2Ev
00000000006af4c8	mov	x0, x21
00000000006af4cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryAtom::ccQueryAtom(ccAtom const&)`

- **符号原名**：`__ZN11ccQueryAtomC2ERK6ccAtom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000006af4d4	stp	x22, x21, [sp, #-0x30]!
00000000006af4d8	stp	x20, x19, [sp, #0x10]
00000000006af4dc	stp	x29, x30, [sp, #0x20]
00000000006af4e0	add	x29, sp, #0x20
00000000006af4e4	mov	x19, x0
00000000006af4e8	bl	__ZN6ccAtomC2ERKS_
00000000006af4ec	adrp	x8, 806 ; 0x9d5000
00000000006af4f0	add	x8, x8, #0x600
00000000006af4f4	str	x8, [x0]
00000000006af4f8	mov	w8, #-0x1e7
00000000006af4fc	dup.4s	v0, w8
00000000006af500	stur	q0, [x0, #0x64]
00000000006af504	add	x20, x0, #0x78
00000000006af508	mov	x0, x20
00000000006af50c	mov	w1, #0xdb
00000000006af510	bl	__ZN5ccSetC1Ei
00000000006af514	add	x0, x19, #0xd0
00000000006af518	mov	w1, #0x0
00000000006af51c	bl	__ZN5ccSetC1Ei
00000000006af520	mov	w8, #-0x1e7
00000000006af524	dup.4s	v0, w8
00000000006af528	add	x8, x19, #0x128
00000000006af52c	str	q0, [x8]
00000000006af530	str	wzr, [x19, #0x138]
00000000006af534	str	wzr, [x19, #0x60]
00000000006af538	mov	x0, x19
00000000006af53c	ldp	x29, x30, [sp, #0x20]
00000000006af540	ldp	x20, x19, [sp, #0x10]
00000000006af544	ldp	x22, x21, [sp], #0x30
00000000006af548	ret
00000000006af54c	mov	x21, x0
00000000006af550	mov	x0, x20
00000000006af554	bl	__ZN5ccSetD1Ev
00000000006af558	b	0x6af560
00000000006af55c	mov	x21, x0
00000000006af560	mov	x0, x19
00000000006af564	bl	__ZN6ccAtomD2Ev
00000000006af568	mov	x0, x21
00000000006af56c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryAtom::operator=(ccQueryAtom const&)`

- **符号原名**：`__ZN11ccQueryAtomaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000006af620	stp	x22, x21, [sp, #-0x30]!
00000000006af624	stp	x20, x19, [sp, #0x10]
00000000006af628	stp	x29, x30, [sp, #0x20]
00000000006af62c	add	x29, sp, #0x20
00000000006af630	mov	x19, x0
00000000006af634	cmp	x1, x0
00000000006af638	b.eq	0x6af6a8
00000000006af63c	mov	x20, x1
00000000006af640	mov	x0, x19
00000000006af644	bl	__ZN6ccAtomaSERKS_
00000000006af648	add	x1, x20, #0x78
00000000006af64c	add	x21, x19, #0x78
00000000006af650	mov	x0, x21
00000000006af654	bl	__ZN5ccSetaSERKS_
00000000006af658	mov	x0, x21
00000000006af65c	mov	w1, #0xdb
00000000006af660	mov	w2, #0x0
00000000006af664	mov	w3, #0x1
00000000006af668	bl	__ZN5ccSet6ResizeEibb
00000000006af66c	add	x1, x20, #0xd0
00000000006af670	mov	x0, x19
00000000006af674	bl	__ZN11ccQueryAtom13SetFlexChargeERK5ccSet
00000000006af678	ldr	d0, [x20, #0x128]
00000000006af67c	str	d0, [x19, #0x128]
00000000006af680	ldr	d0, [x20, #0x130]
00000000006af684	str	d0, [x19, #0x130]
00000000006af688	ldr	w8, [x20, #0x138]
00000000006af68c	str	w8, [x19, #0x138]
00000000006af690	ldr	d0, [x20, #0x60]
00000000006af694	str	d0, [x19, #0x60]
00000000006af698	ldr	d0, [x20, #0x68]
00000000006af69c	str	d0, [x19, #0x68]
00000000006af6a0	ldr	w8, [x20, #0x70]
00000000006af6a4	str	w8, [x19, #0x70]
00000000006af6a8	mov	x0, x19
00000000006af6ac	ldp	x29, x30, [sp, #0x20]
00000000006af6b0	ldp	x20, x19, [sp, #0x10]
00000000006af6b4	ldp	x22, x21, [sp], #0x30
00000000006af6b8	ret
```

### `ccQueryAtom::ShouldBeQueryAtomType() const`

- **符号原名**：`__ZNK11ccQueryAtom21ShouldBeQueryAtomTypeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000006af6f0	ldr	w8, [x0, #0x14]
00000000006af6f4	cmp	w8, #0xdd
00000000006af6f8	b.eq	0x6af750
00000000006af6fc	ldr	w8, [x0, #0xc8]
00000000006af700	cmn	w8, #0x1
00000000006af704	b.ne	0x6af750
00000000006af708	ldr	w8, [x0, #0x128]
00000000006af70c	cmn	w8, #0x1e7
00000000006af710	b.ne	0x6af750
00000000006af714	ldr	w8, [x0, #0x130]
00000000006af718	cmn	w8, #0x1e7
00000000006af71c	b.ne	0x6af750
00000000006af720	ldr	w8, [x0, #0x120]
00000000006af724	cmn	w8, #0x1
00000000006af728	b.ne	0x6af750
00000000006af72c	ldr	w8, [x0, #0x138]
00000000006af730	cbnz	w8, 0x6af750
00000000006af734	ldr	w8, [x0, #0x64]
00000000006af738	cmn	w8, #0x1e7
00000000006af73c	b.ne	0x6af750
00000000006af740	ldr	w8, [x0, #0x6c]
00000000006af744	cmn	w8, #0x1e7
00000000006af748	cset	w0, ne
00000000006af74c	ret
00000000006af750	mov	w0, #0x1
00000000006af754	ret
```

### `ccQueryAtom::SetFlexCharge(ccSet const&)`

- **符号原名**：`__ZN11ccQueryAtom13SetFlexChargeERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000006a814	stp	x20, x19, [sp, #-0x20]!
000000000006a818	stp	x29, x30, [sp, #0x10]
000000000006a81c	add	x29, sp, #0x10
000000000006a820	mov	x20, x0
000000000006a824	add	x19, x0, #0xd0
000000000006a828	mov	x0, x19
000000000006a82c	bl	__ZN5ccSetaSERKS_
000000000006a830	ldr	w8, [x20, #0x120]
000000000006a834	cmn	w8, #0x1
000000000006a838	b.eq	0x6a84c
000000000006a83c	mov	x0, x19
000000000006a840	bl	__ZNK5ccSet7LastMemEv
000000000006a844	add	w1, w0, #0x1
000000000006a848	b	0x6a850
000000000006a84c	mov	w1, #0x0
000000000006a850	mov	x0, x19
000000000006a854	mov	w2, #0x0
000000000006a858	mov	w3, #0x1
000000000006a85c	ldp	x29, x30, [sp, #0x10]
000000000006a860	ldp	x20, x19, [sp], #0x20
000000000006a864	b	__ZN5ccSet6ResizeEibb
```

### `ccQueryAtom::Clone() const`

- **符号原名**：`__ZNK11ccQueryAtom5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006be6e0	stp	x20, x19, [sp, #-0x20]!
00000000006be6e4	stp	x29, x30, [sp, #0x10]
00000000006be6e8	add	x29, sp, #0x10
00000000006be6ec	mov	x20, x0
00000000006be6f0	mov	w0, #0x140
00000000006be6f4	bl	0x889298 ; symbol stub for: __Znwm
00000000006be6f8	mov	x19, x0
00000000006be6fc	mov	x1, x20
00000000006be700	bl	__ZN11ccQueryAtomC2ERKS_
00000000006be704	mov	x0, x19
00000000006be708	ldp	x29, x30, [sp, #0x10]
00000000006be70c	ldp	x20, x19, [sp], #0x20
00000000006be710	ret
00000000006be714	mov	x20, x0
00000000006be718	mov	x0, x19
00000000006be71c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006be720	mov	x0, x20
00000000006be724	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryAtom::~ccQueryAtom()`

- **符号原名**：`__ZN11ccQueryAtomD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006bed34	stp	x20, x19, [sp, #-0x20]!
00000000006bed38	stp	x29, x30, [sp, #0x10]
00000000006bed3c	add	x29, sp, #0x10
00000000006bed40	mov	x19, x0
00000000006bed44	adrp	x8, 791 ; 0x9d5000
00000000006bed48	add	x8, x8, #0x600
00000000006bed4c	mov	x20, x0
00000000006bed50	str	x8, [x20], #0x78
00000000006bed54	add	x0, x0, #0xd0
00000000006bed58	bl	__ZN5ccSetD1Ev
00000000006bed5c	mov	x0, x20
00000000006bed60	bl	__ZN5ccSetD1Ev
00000000006bed64	mov	x0, x19
00000000006bed68	ldp	x29, x30, [sp, #0x10]
00000000006bed6c	ldp	x20, x19, [sp], #0x20
00000000006bed70	b	__ZN6ccAtomD2Ev
```

### `ccQueryAtom::SetFlexType(ccSet const&)`

- **符号原名**：`__ZN11ccQueryAtom11SetFlexTypeERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006af6bc	stp	x20, x19, [sp, #-0x20]!
00000000006af6c0	stp	x29, x30, [sp, #0x10]
00000000006af6c4	add	x29, sp, #0x10
00000000006af6c8	add	x19, x0, #0x78
00000000006af6cc	mov	x0, x19
00000000006af6d0	bl	__ZN5ccSetaSERKS_
00000000006af6d4	mov	x0, x19
00000000006af6d8	mov	w1, #0xdb
00000000006af6dc	mov	w2, #0x0
00000000006af6e0	mov	w3, #0x1
00000000006af6e4	ldp	x29, x30, [sp, #0x10]
00000000006af6e8	ldp	x20, x19, [sp], #0x20
00000000006af6ec	b	__ZN5ccSet6ResizeEibb
```

### `ccQueryAtom::QueryCouldMatchH() const`

- **符号原名**：`__ZNK11ccQueryAtom16QueryCouldMatchHEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006be730	ldr	w8, [x0, #0x14]
00000000006be734	cmp	w8, #0xe5
00000000006be738	b.eq	0x6be750
00000000006be73c	cmp	w8, #0xdd
00000000006be740	b.ne	0x6be758
00000000006be744	add	x0, x0, #0x78
00000000006be748	mov	w1, #0x1
00000000006be74c	b	__ZNK5ccSet5IsMemEi
00000000006be750	mov	w0, #0x1
00000000006be754	ret
00000000006be758	mov	w0, #0x0
00000000006be75c	ret
```

### `ccQueryAtom::~ccQueryAtom()`

- **符号原名**：`__ZN11ccQueryAtomD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006be6c4	stp	x29, x30, [sp, #-0x10]!
00000000006be6c8	mov	x29, sp
00000000006be6cc	bl	__ZN11ccQueryAtomD2Ev
00000000006be6d0	ldp	x29, x30, [sp], #0x10
00000000006be6d4	b	0x889280 ; symbol stub for: __ZdlPv
```


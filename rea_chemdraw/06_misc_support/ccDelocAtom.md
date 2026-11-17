# 类反汇编规范：`ccDelocAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccDelocAtom::ccDelocAtom()` | 25 | Medium |
| `ccDelocAtom::ccDelocAtom()` | 1 | Trivial/Inline |
| `ccDelocAtom::ccDelocAtom(ccSet const&, int, double, double)` | 28 | Medium |
| `ccDelocAtom::ccDelocAtom(ccSet const&, int, double, double)` | 1 | Trivial/Inline |
| `ccDelocAtom::ccDelocAtom(ccDelocAtom const&)` | 31 | Medium |
| `ccDelocAtom::operator=(ccDelocAtom const&)` | 20 | Medium |
| `ccDelocAtom::ccDelocAtom(ccDelocAtom const&)` | 1 | Trivial/Inline |
| `ccDelocAtom::~ccDelocAtom()` | 12 | Medium |
| `ccDelocAtom::~ccDelocAtom()` | 12 | Medium |
| `ccDelocAtom::~ccDelocAtom()` | 13 | Medium |
| `ccDelocAtom::OnChangeExternalBondNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)` | 70 | Complex |
| `ccDelocAtom::Dump() const` | 94 | Complex |
| `ccDelocAtom::Validate(ccValidationPacket&, int)` | 104 | Complex |
| `ccDelocAtom::ObjType() const` | 2 | Trivial/Inline |
| `ccDelocAtom::Clone() const` | 18 | Medium |
| `ccDelocAtom::IsDelocNode() const` | 2 | Trivial/Inline |
| `ccDelocAtom::IsDummy() const` | 2 | Trivial/Inline |
| `ccDelocAtom::MightChangeExternalBondNumbering() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccDelocAtom::Validate(ccValidationPacket&, int)`

- **符号原名**：`__ZN11ccDelocAtom8ValidateER18ccValidationPacketi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：104 行

```asm
00000000006b280c	sub	sp, sp, #0x60
00000000006b2810	stp	x24, x23, [sp, #0x20]
00000000006b2814	stp	x22, x21, [sp, #0x30]
00000000006b2818	stp	x20, x19, [sp, #0x40]
00000000006b281c	stp	x29, x30, [sp, #0x50]
00000000006b2820	add	x29, sp, #0x50
00000000006b2824	mov	x21, x2
00000000006b2828	mov	x19, x1
00000000006b282c	mov	x23, x0
00000000006b2830	ldr	x8, [x0]
00000000006b2834	ldr	x8, [x8, #0xa0]
00000000006b2838	blr	x8
00000000006b283c	mov	x20, x19
00000000006b2840	ldr	x8, [x20, #0x18]!
00000000006b2844	cbnz	x8, 0x6b2930
00000000006b2848	ldr	w24, [x23, #0x14]
00000000006b284c	cmp	w24, #0xe6
00000000006b2850	b.ne	0x6b28d8
00000000006b2854	add	x22, x23, #0x60
00000000006b2858	ldr	w8, [x23, #0xb0]
00000000006b285c	cmn	w8, #0x1
00000000006b2860	b.eq	0x6b288c
00000000006b2864	mov	x0, x22
00000000006b2868	bl	__ZNK5ccSet7LastMemEv
00000000006b286c	mov	x24, x0
00000000006b2870	ldr	x0, [x19, #0x8]
00000000006b2874	ldr	x8, [x0]
00000000006b2878	ldr	x8, [x8, #0x138]
00000000006b287c	blr	x8
00000000006b2880	tbnz	w24, #0x1f, 0x6b2948
00000000006b2884	cmp	w24, w0
00000000006b2888	b.ge	0x6b2948
00000000006b288c	ldrb	w8, [x19, #0x10]
00000000006b2890	cbz	w8, 0x6b2924
00000000006b2894	ldr	w20, [x23, #0xa8]
00000000006b2898	ldr	x0, [x19, #0x8]
00000000006b289c	ldr	x8, [x0]
00000000006b28a0	ldr	x8, [x8, #0x138]
00000000006b28a4	blr	x8
00000000006b28a8	cmp	w20, w0
00000000006b28ac	b.eq	0x6b2924
00000000006b28b0	ldr	x0, [x19, #0x8]
00000000006b28b4	ldr	x8, [x0]
00000000006b28b8	ldr	x8, [x8, #0x138]
00000000006b28bc	blr	x8
00000000006b28c0	mov	x1, x0
00000000006b28c4	mov	x0, x22
00000000006b28c8	mov	w2, #0x0
00000000006b28cc	mov	w3, #0x1
00000000006b28d0	bl	__ZN5ccSet6ResizeEibb
00000000006b28d4	b	0x6b2924
00000000006b28d8	ldrb	w8, [x19, #0x10]
00000000006b28dc	cbz	w8, 0x6b28f4
00000000006b28e0	mov	w8, #0xe6
00000000006b28e4	str	w8, [x23, #0x14]
00000000006b28e8	ldr	x8, [x19, #0x20]
00000000006b28ec	mov	w9, #0x1
00000000006b28f0	strb	w9, [x8]
00000000006b28f4	mov	w0, #0x60
00000000006b28f8	bl	0x889298 ; symbol stub for: __Znwm
00000000006b28fc	mov	x22, x0
00000000006b2900	mov	w8, #0xe6
00000000006b2904	stp	x24, x8, [sp, #0x8]
00000000006b2908	str	x21, [sp]
00000000006b290c	adrp	x1, 650 ; 0x93c000
00000000006b2910	add	x1, x1, #0x697 ; literal pool for: "(Prog Err) Deloc Rep %d had type %d (not %d)"
00000000006b2914	bl	__ZN5ccErrC1EPKcz
00000000006b2918	mov	x0, x20
00000000006b291c	mov	x1, x22
00000000006b2920	bl	__Z6SetFREPP5ccErrS0_
00000000006b2924	ldrb	w8, [x19, #0x10]
00000000006b2928	cmp	w8, #0x0
00000000006b292c	cset	w0, ne
00000000006b2930	ldp	x29, x30, [sp, #0x50]
00000000006b2934	ldp	x20, x19, [sp, #0x40]
00000000006b2938	ldp	x22, x21, [sp, #0x30]
00000000006b293c	ldp	x24, x23, [sp, #0x20]
00000000006b2940	add	sp, sp, #0x60
00000000006b2944	ret
00000000006b2948	ldrb	w8, [x19, #0x10]
00000000006b294c	cbz	w8, 0x6b2964
00000000006b2950	mov	x0, x22
00000000006b2954	bl	__ZN5ccSet5clearEv
00000000006b2958	ldr	x8, [x19, #0x20]
00000000006b295c	mov	w9, #0x1
00000000006b2960	strb	w9, [x8]
00000000006b2964	mov	w0, #0x60
00000000006b2968	bl	0x889298 ; symbol stub for: __Znwm
00000000006b296c	mov	x22, x0
00000000006b2970	str	x21, [sp]
00000000006b2974	adrp	x1, 650 ; 0x93c000
00000000006b2978	add	x1, x1, #0x6c4 ; literal pool for: "(Prog Err) Deloc Rep node %d had nonsensical a/b list"
00000000006b297c	bl	__ZN5ccErrC1EPKcz
00000000006b2980	mov	x0, x20
00000000006b2984	mov	x1, x22
00000000006b2988	bl	__Z6SetFREPP5ccErrS0_
00000000006b298c	mov	w0, #0x1
00000000006b2990	b	0x6b2930
00000000006b2994	b	0x6b2998
00000000006b2998	mov	x19, x0
00000000006b299c	mov	x0, x22
00000000006b29a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b29a4	mov	x0, x19
00000000006b29a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDelocAtom::Dump() const`

- **符号原名**：`__ZNK11ccDelocAtom4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：94 行

```asm
00000000006b05dc	sub	sp, sp, #0x50
00000000006b05e0	stp	x22, x21, [sp, #0x20]
00000000006b05e4	stp	x20, x19, [sp, #0x30]
00000000006b05e8	stp	x29, x30, [sp, #0x40]
00000000006b05ec	add	x29, sp, #0x40
00000000006b05f0	mov	x20, x0
00000000006b05f4	adrp	x0, 837 ; 0x9f5000
00000000006b05f8	add	x0, x0, #0x968
00000000006b05fc	adrp	x1, 652 ; 0x93c000
00000000006b0600	add	x1, x1, #0x52e ; literal pool for: "Deloc bds = "
00000000006b0604	bl	__ZN8ccOutputlsEPKc
00000000006b0608	mov	x19, x0
00000000006b060c	add	x0, x20, #0x60
00000000006b0610	add	x21, sp, #0x8
00000000006b0614	add	x8, sp, #0x8
00000000006b0618	bl	__ZNK5ccSet9SetToTextEv
00000000006b061c	ldrsb	w8, [sp, #0x1f]
00000000006b0620	ldr	x9, [sp, #0x8]
00000000006b0624	cmp	w8, #0x0
00000000006b0628	csel	x1, x9, x21, lt
00000000006b062c	mov	x0, x19
00000000006b0630	bl	__ZN8ccOutputlsEPKc
00000000006b0634	ldrsb	w8, [sp, #0x1f]
00000000006b0638	tbz	w8, #0x1f, 0x6b0644
00000000006b063c	ldr	x0, [sp, #0x8]
00000000006b0640	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b0644	adrp	x19, 837 ; 0x9f5000
00000000006b0648	add	x19, x19, #0x968
00000000006b064c	adrp	x1, 652 ; 0x93c000
00000000006b0650	add	x1, x1, #0x53b ; literal pool for: "; Chg = "
00000000006b0654	mov	x0, x19
00000000006b0658	bl	__ZN8ccOutputlsEPKc
00000000006b065c	ldr	w1, [x20, #0x30]
00000000006b0660	bl	__ZN8ccOutputlsEi
00000000006b0664	adrp	x1, 652 ; 0x93c000
00000000006b0668	add	x1, x1, #0x544 ; literal pool for: "; Intern #sb= "
00000000006b066c	bl	__ZN8ccOutputlsEPKc
00000000006b0670	ldr	w1, [x20, #0xbc]
00000000006b0674	bl	__ZN8ccOutputlsEi
00000000006b0678	adrp	x1, 652 ; 0x93c000
00000000006b067c	add	x1, x1, #0x553 ; literal pool for: ", #db= "
00000000006b0680	bl	__ZN8ccOutputlsEPKc
00000000006b0684	ldr	w1, [x20, #0xc0]
00000000006b0688	bl	__ZN8ccOutputlsEi
00000000006b068c	ldr	w8, [x20, #0xb8]
00000000006b0690	cbz	w8, 0x6b06b0
00000000006b0694	adrp	x0, 837 ; 0x9f5000
00000000006b0698	add	x0, x0, #0x968
00000000006b069c	adrp	x1, 652 ; 0x93c000
00000000006b06a0	add	x1, x1, #0x55b ; literal pool for: "; Extern sbo= "
00000000006b06a4	bl	__ZN8ccOutputlsEPKc
00000000006b06a8	ldr	w1, [x20, #0xb8]
00000000006b06ac	bl	__ZN8ccOutputlsEi
00000000006b06b0	ldr	w8, [x19, #0x74]
00000000006b06b4	cbnz	w8, 0x6b0714
00000000006b06b8	mov	x8, x19
00000000006b06bc	ldr	x9, [x8, #0x78]!
00000000006b06c0	ldur	x9, [x9, #-0x18]
00000000006b06c4	add	x0, x8, x9
00000000006b06c8	add	x8, sp, #0x8
00000000006b06cc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006b06d0	adrp	x1, 756 ; 0x9a4000
00000000006b06d4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006b06d8	add	x0, sp, #0x8
00000000006b06dc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006b06e0	ldr	x8, [x0]
00000000006b06e4	ldr	x8, [x8, #0x38]
00000000006b06e8	mov	w1, #0xa
00000000006b06ec	blr	x8
00000000006b06f0	mov	x20, x0
00000000006b06f4	add	x0, sp, #0x8
00000000006b06f8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006b06fc	add	x19, x19, #0x78
00000000006b0700	mov	x0, x19
00000000006b0704	mov	x1, x20
00000000006b0708	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006b070c	mov	x0, x19
00000000006b0710	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006b0714	ldp	x29, x30, [sp, #0x40]
00000000006b0718	ldp	x20, x19, [sp, #0x30]
00000000006b071c	ldp	x22, x21, [sp, #0x20]
00000000006b0720	add	sp, sp, #0x50
00000000006b0724	ret
00000000006b0728	mov	x19, x0
00000000006b072c	add	x0, sp, #0x8
00000000006b0730	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006b0734	b	0x6b074c
00000000006b0738	mov	x19, x0
00000000006b073c	ldrsb	w8, [sp, #0x1f]
00000000006b0740	tbz	w8, #0x1f, 0x6b074c
00000000006b0744	ldr	x0, [sp, #0x8]
00000000006b0748	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b074c	mov	x0, x19
00000000006b0750	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDelocAtom::OnChangeExternalBondNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN11ccDelocAtom29OnChangeExternalBondNumberingERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
00000000006b04c4	sub	sp, sp, #0xd0
00000000006b04c8	stp	x20, x19, [sp, #0xb0]
00000000006b04cc	stp	x29, x30, [sp, #0xc0]
00000000006b04d0	add	x29, sp, #0xc0
00000000006b04d4	ldp	x8, x9, [x1]
00000000006b04d8	cmp	x8, x9
00000000006b04dc	b.eq	0x6b059c
00000000006b04e0	mov	x20, x1
00000000006b04e4	add	x19, x0, #0x60
00000000006b04e8	add	x0, sp, #0x58
00000000006b04ec	mov	x1, x19
00000000006b04f0	bl	__ZN5ccSetC1ERKS_
00000000006b04f4	mov	x8, sp
00000000006b04f8	mov	x0, x19
00000000006b04fc	mov	x1, x20
00000000006b0500	mov	w2, #-0x1
00000000006b0504	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
00000000006b0508	mov	x1, sp
00000000006b050c	mov	x0, x19
00000000006b0510	bl	__ZN5ccSetaSERKS_
00000000006b0514	mov	x0, sp
00000000006b0518	bl	__ZN5ccSetD1Ev
00000000006b051c	ldp	x8, x9, [x20]
00000000006b0520	cmp	x8, x9
00000000006b0524	b.eq	0x6b0558
00000000006b0528	add	x11, x8, #0x4
00000000006b052c	cmp	x11, x9
00000000006b0530	b.eq	0x6b0558
00000000006b0534	ldr	w10, [x8]
00000000006b0538	mov	x12, x11
00000000006b053c	ldr	w13, [x12], #0x4
00000000006b0540	cmp	w10, w13
00000000006b0544	csel	w10, w10, w13, gt
00000000006b0548	csel	x8, x11, x8, lt
00000000006b054c	mov	x11, x12
00000000006b0550	cmp	x12, x9
00000000006b0554	b.ne	0x6b053c
00000000006b0558	ldr	w20, [x8]
00000000006b055c	mov	x0, x19
00000000006b0560	bl	__ZNK5ccSet7LastMemEv
00000000006b0564	cmp	w20, w0
00000000006b0568	b.lt	0x6b0580
00000000006b056c	add	w1, w20, #0x1
00000000006b0570	mov	x0, x19
00000000006b0574	mov	w2, #0x0
00000000006b0578	mov	w3, #0x1
00000000006b057c	bl	__ZN5ccSet6ResizeEibb
00000000006b0580	add	x1, sp, #0x58
00000000006b0584	mov	x0, x19
00000000006b0588	bl	__ZNK5ccSeteqERKS_
00000000006b058c	eor	w19, w0, #0x1
00000000006b0590	add	x0, sp, #0x58
00000000006b0594	bl	__ZN5ccSetD1Ev
00000000006b0598	b	0x6b05a0
00000000006b059c	mov	w19, #0x0
00000000006b05a0	mov	x0, x19
00000000006b05a4	ldp	x29, x30, [sp, #0xc0]
00000000006b05a8	ldp	x20, x19, [sp, #0xb0]
00000000006b05ac	add	sp, sp, #0xd0
00000000006b05b0	ret
00000000006b05b4	mov	x19, x0
00000000006b05b8	mov	x0, sp
00000000006b05bc	bl	__ZN5ccSetD1Ev
00000000006b05c0	b	0x6b05cc
00000000006b05c4	b	0x6b05c8
00000000006b05c8	mov	x19, x0
00000000006b05cc	add	x0, sp, #0x58
00000000006b05d0	bl	__ZN5ccSetD1Ev
00000000006b05d4	mov	x0, x19
00000000006b05d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDelocAtom::ccDelocAtom(ccDelocAtom const&)`

- **符号原名**：`__ZN11ccDelocAtomC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000006b0360	stp	x22, x21, [sp, #-0x30]!
00000000006b0364	stp	x20, x19, [sp, #0x10]
00000000006b0368	stp	x29, x30, [sp, #0x20]
00000000006b036c	add	x29, sp, #0x20
00000000006b0370	mov	x21, x1
00000000006b0374	mov	x19, x0
00000000006b0378	bl	__ZN6ccAtomC2Ev
00000000006b037c	adrp	x8, 805 ; 0x9d5000
00000000006b0380	add	x8, x8, #0x6b8
00000000006b0384	mov	x20, x0
00000000006b0388	str	x8, [x20], #0x60
00000000006b038c	mov	x0, x20
00000000006b0390	mov	w1, #-0x1
00000000006b0394	bl	__ZN5ccSetC1Ei
00000000006b0398	mov	x0, x19
00000000006b039c	mov	x1, x21
00000000006b03a0	bl	__ZN11ccDelocAtomaSERKS_
00000000006b03a4	mov	x0, x19
00000000006b03a8	ldp	x29, x30, [sp, #0x20]
00000000006b03ac	ldp	x20, x19, [sp, #0x10]
00000000006b03b0	ldp	x22, x21, [sp], #0x30
00000000006b03b4	ret
00000000006b03b8	mov	x21, x0
00000000006b03bc	mov	x0, x20
00000000006b03c0	bl	__ZN5ccSetD1Ev
00000000006b03c4	b	0x6b03cc
00000000006b03c8	mov	x21, x0
00000000006b03cc	mov	x0, x19
00000000006b03d0	bl	__ZN6ccAtomD2Ev
00000000006b03d4	mov	x0, x21
00000000006b03d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDelocAtom::ccDelocAtom(ccSet const&, int, double, double)`

- **符号原名**：`__ZN11ccDelocAtomC2ERK5ccSetidd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006b02ec	stp	x22, x21, [sp, #-0x30]!
00000000006b02f0	stp	x20, x19, [sp, #0x10]
00000000006b02f4	stp	x29, x30, [sp, #0x20]
00000000006b02f8	add	x29, sp, #0x20
00000000006b02fc	mov	x20, x2
00000000006b0300	mov	x21, x1
00000000006b0304	mov	x19, x0
00000000006b0308	movi	d2, #0000000000000000
00000000006b030c	mov	w1, #0xe6
00000000006b0310	bl	__ZN6ccAtomC2Eiddd
00000000006b0314	adrp	x8, 805 ; 0x9d5000
00000000006b0318	add	x8, x8, #0x6b8
00000000006b031c	str	x8, [x0], #0x60
00000000006b0320	mov	x1, x21
00000000006b0324	bl	__ZN5ccSetC1ERKS_
00000000006b0328	str	xzr, [x19, #0xb8]
00000000006b032c	str	wzr, [x19, #0xc0]
00000000006b0330	str	w20, [x19, #0x30]
00000000006b0334	mov	x0, x19
00000000006b0338	ldp	x29, x30, [sp, #0x20]
00000000006b033c	ldp	x20, x19, [sp, #0x10]
00000000006b0340	ldp	x22, x21, [sp], #0x30
00000000006b0344	ret
00000000006b0348	mov	x20, x0
00000000006b034c	mov	x0, x19
00000000006b0350	bl	__ZN6ccAtomD2Ev
00000000006b0354	mov	x0, x20
00000000006b0358	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDelocAtom::ccDelocAtom()`

- **符号原名**：`__ZN11ccDelocAtomC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000006b0284	stp	x20, x19, [sp, #-0x20]!
00000000006b0288	stp	x29, x30, [sp, #0x10]
00000000006b028c	add	x29, sp, #0x10
00000000006b0290	mov	x19, x0
00000000006b0294	movi	d0, #0000000000000000
00000000006b0298	movi	d1, #0000000000000000
00000000006b029c	movi	d2, #0000000000000000
00000000006b02a0	mov	w1, #0xe6
00000000006b02a4	bl	__ZN6ccAtomC2Eiddd
00000000006b02a8	adrp	x8, 805 ; 0x9d5000
00000000006b02ac	add	x8, x8, #0x6b8
00000000006b02b0	str	x8, [x0], #0x60
00000000006b02b4	mov	w1, #-0x1
00000000006b02b8	bl	__ZN5ccSetC1Ei
00000000006b02bc	str	xzr, [x19, #0xb8]
00000000006b02c0	str	wzr, [x19, #0xc0]
00000000006b02c4	mov	x0, x19
00000000006b02c8	ldp	x29, x30, [sp, #0x10]
00000000006b02cc	ldp	x20, x19, [sp], #0x20
00000000006b02d0	ret
00000000006b02d4	mov	x20, x0
00000000006b02d8	mov	x0, x19
00000000006b02dc	bl	__ZN6ccAtomD2Ev
00000000006b02e0	mov	x0, x20
00000000006b02e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDelocAtom::operator=(ccDelocAtom const&)`

- **符号原名**：`__ZN11ccDelocAtomaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000006b03dc	stp	x20, x19, [sp, #-0x20]!
00000000006b03e0	stp	x29, x30, [sp, #0x10]
00000000006b03e4	add	x29, sp, #0x10
00000000006b03e8	mov	x19, x0
00000000006b03ec	cmp	x1, x0
00000000006b03f0	b.eq	0x6b041c
00000000006b03f4	mov	x20, x1
00000000006b03f8	mov	x0, x19
00000000006b03fc	bl	__ZN6ccAtomaSERKS_
00000000006b0400	add	x1, x20, #0x60
00000000006b0404	add	x0, x19, #0x60
00000000006b0408	bl	__ZN5ccSetaSERKS_
00000000006b040c	ldr	w8, [x20, #0xc0]
00000000006b0410	str	w8, [x19, #0xc0]
00000000006b0414	ldr	d0, [x20, #0xb8]
00000000006b0418	str	d0, [x19, #0xb8]
00000000006b041c	mov	x0, x19
00000000006b0420	ldp	x29, x30, [sp, #0x10]
00000000006b0424	ldp	x20, x19, [sp], #0x20
00000000006b0428	ret
```

### `ccDelocAtom::Clone() const`

- **符号原名**：`__ZNK11ccDelocAtom5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006be8e0	stp	x20, x19, [sp, #-0x20]!
00000000006be8e4	stp	x29, x30, [sp, #0x10]
00000000006be8e8	add	x29, sp, #0x10
00000000006be8ec	mov	x20, x0
00000000006be8f0	mov	w0, #0xc8
00000000006be8f4	bl	0x889298 ; symbol stub for: __Znwm
00000000006be8f8	mov	x19, x0
00000000006be8fc	mov	x1, x20
00000000006be900	bl	__ZN11ccDelocAtomC2ERKS_
00000000006be904	mov	x0, x19
00000000006be908	ldp	x29, x30, [sp, #0x10]
00000000006be90c	ldp	x20, x19, [sp], #0x20
00000000006be910	ret
00000000006be914	mov	x20, x0
00000000006be918	mov	x0, x19
00000000006be91c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006be920	mov	x0, x20
00000000006be924	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDelocAtom::~ccDelocAtom()`

- **符号原名**：`__ZN11ccDelocAtomD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006b0490	stp	x20, x19, [sp, #-0x20]!
00000000006b0494	stp	x29, x30, [sp, #0x10]
00000000006b0498	add	x29, sp, #0x10
00000000006b049c	mov	x19, x0
00000000006b04a0	adrp	x8, 805 ; 0x9d5000
00000000006b04a4	add	x8, x8, #0x6b8
00000000006b04a8	str	x8, [x0], #0x60
00000000006b04ac	bl	__ZN5ccSetD1Ev
00000000006b04b0	mov	x0, x19
00000000006b04b4	bl	__ZN6ccAtomD2Ev
00000000006b04b8	ldp	x29, x30, [sp, #0x10]
00000000006b04bc	ldp	x20, x19, [sp], #0x20
00000000006b04c0	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccDelocAtom::~ccDelocAtom()`

- **符号原名**：`__ZN11ccDelocAtomD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006b0430	stp	x20, x19, [sp, #-0x20]!
00000000006b0434	stp	x29, x30, [sp, #0x10]
00000000006b0438	add	x29, sp, #0x10
00000000006b043c	mov	x19, x0
00000000006b0440	adrp	x8, 805 ; 0x9d5000
00000000006b0444	add	x8, x8, #0x6b8
00000000006b0448	str	x8, [x0], #0x60
00000000006b044c	bl	__ZN5ccSetD1Ev
00000000006b0450	mov	x0, x19
00000000006b0454	ldp	x29, x30, [sp, #0x10]
00000000006b0458	ldp	x20, x19, [sp], #0x20
00000000006b045c	b	__ZN6ccAtomD2Ev
```

### `ccDelocAtom::~ccDelocAtom()`

- **符号原名**：`__ZN11ccDelocAtomD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006b0460	stp	x20, x19, [sp, #-0x20]!
00000000006b0464	stp	x29, x30, [sp, #0x10]
00000000006b0468	add	x29, sp, #0x10
00000000006b046c	mov	x19, x0
00000000006b0470	adrp	x8, 805 ; 0x9d5000
00000000006b0474	add	x8, x8, #0x6b8
00000000006b0478	str	x8, [x0], #0x60
00000000006b047c	bl	__ZN5ccSetD1Ev
00000000006b0480	mov	x0, x19
00000000006b0484	ldp	x29, x30, [sp, #0x10]
00000000006b0488	ldp	x20, x19, [sp], #0x20
00000000006b048c	b	__ZN6ccAtomD2Ev
```


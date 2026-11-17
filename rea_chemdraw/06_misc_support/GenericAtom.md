# 类反汇编规范：`GenericAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GenericAtom::GenericAtom(GenericType, istreamTracker&, int)` | 603 | Complex |
| `GenericAtom::GenericAtom(GenericType, istreamTracker&, int)` | 1 | Trivial/Inline |
| `GenericAtom::~GenericAtom()` | 16 | Medium |
| `GenericAtom::Init()` | 26 | Medium |
| `GenericAtom::GenericAtom()` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GenericAtom::GenericAtom(GenericType, istreamTracker&, int)`

- **符号原名**：`__ZN11GenericAtomC2E11GenericTypeR14istreamTrackeri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：603 行

```asm
0000000000119378	sub	sp, sp, #0x1a0
000000000011937c	stp	x26, x25, [sp, #0x150]
0000000000119380	stp	x24, x23, [sp, #0x160]
0000000000119384	stp	x22, x21, [sp, #0x170]
0000000000119388	stp	x20, x19, [sp, #0x180]
000000000011938c	stp	x29, x30, [sp, #0x190]
0000000000119390	add	x29, sp, #0x190
0000000000119394	mov	x22, x3
0000000000119398	mov	x23, x2
000000000011939c	mov	x24, x1
00000000001193a0	mov	x19, x0
00000000001193a4	mov	x20, x0
00000000001193a8	str	xzr, [x20, #0x20]!
00000000001193ac	stp	xzr, xzr, [x0, #0x28]
00000000001193b0	mov	x21, x0
00000000001193b4	str	xzr, [x21, #0x50]!
00000000001193b8	stp	xzr, xzr, [x0, #0x58]
00000000001193bc	bl	__ZN11GenericAtom4InitEv
00000000001193c0	str	w22, [x19]
00000000001193c4	ldr	w8, [x23, #0x20]
00000000001193c8	add	w8, w8, #0x1
00000000001193cc	str	w8, [x23, #0x20]
00000000001193d0	ldr	x0, [x23]
00000000001193d4	add	x22, x23, #0x8
00000000001193d8	ldrsb	w2, [x23, #0x28]
00000000001193dc	ldrb	w3, [x23, #0x29]
00000000001193e0	mov	x1, x22
00000000001193e4	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
00000000001193e8	cbz	w24, 0x1194c0
00000000001193ec	cmp	w24, #0x1
00000000001193f0	b.eq	0x119420
00000000001193f4	cmp	w24, #0x2
00000000001193f8	b.ne	0x119be4
00000000001193fc	ldrsb	w8, [x23, #0x1f]
0000000000119400	tbnz	w8, #0x1f, 0x119698
0000000000119404	ldrsb	w9, [x22]
0000000000119408	cmp	w9, #0x41
000000000011940c	b.lt	0x1198b0
0000000000119410	and	w9, w9, #0xff
0000000000119414	cmp	w9, #0x5a
0000000000119418	b.ls	0x1196ac
000000000011941c	b	0x1196bc
0000000000119420	add	x0, sp, #0x40
0000000000119424	mov	x1, x22
0000000000119428	mov	w2, #0x8
000000000011942c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000119430	mov	x0, x22
0000000000119434	mov	x1, #0x0
0000000000119438	mov	w2, #0xa
000000000011943c	bl	__Z8getfloatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000119440	mov	x24, x19
0000000000119444	str	d0, [x24, #0x8]!
0000000000119448	mov	x0, x22
000000000011944c	mov	w1, #0xa
0000000000119450	mov	w2, #0xa
0000000000119454	bl	__Z8getfloatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000119458	mov	x25, x19
000000000011945c	str	d0, [x25, #0x10]!
0000000000119460	mov	x0, x22
0000000000119464	mov	w1, #0x14
0000000000119468	mov	w2, #0xa
000000000011946c	bl	__Z8getfloatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000119470	mov	x22, x19
0000000000119474	str	d0, [x22, #0x18]!
0000000000119478	add	x8, sp, #0x18
000000000011947c	mov	x0, x23
0000000000119480	mov	w1, #0x1f
0000000000119484	mov	x2, #-0x1
0000000000119488	bl	__ZNK14istreamTracker6substrEmm
000000000011948c	ldrsb	w8, [x19, #0x37]
0000000000119490	tbz	w8, #0x1f, 0x11949c
0000000000119494	ldr	x0, [x20]
0000000000119498	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011949c	ldur	q0, [sp, #0x18]
00000000001194a0	str	q0, [x20]
00000000001194a4	ldr	x8, [sp, #0x28]
00000000001194a8	str	x8, [x20, #0x10]
00000000001194ac	ldrsb	w9, [x19, #0x37]
00000000001194b0	tbnz	w9, #0x1f, 0x1196ec
00000000001194b4	mov	x8, x20
00000000001194b8	cbnz	w9, 0x1196f8
00000000001194bc	b	0x119730
00000000001194c0	add	x0, sp, #0x40
00000000001194c4	mov	x1, x22
00000000001194c8	mov	w2, #0x8
00000000001194cc	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000001194d0	str	xzr, [sp, #0x18]
00000000001194d4	str	xzr, [sp]
00000000001194d8	str	xzr, [sp, #0x38]
00000000001194dc	add	x0, sp, #0x40
00000000001194e0	add	x1, sp, #0x18
00000000001194e4	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000001194e8	add	x0, sp, #0x40
00000000001194ec	mov	x1, x20
00000000001194f0	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
00000000001194f4	add	x1, x19, #0x38
00000000001194f8	add	x0, sp, #0x40
00000000001194fc	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119500	add	x23, x19, #0x8
0000000000119504	add	x0, sp, #0x40
0000000000119508	mov	x1, x23
000000000011950c	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
0000000000119510	add	x22, x19, #0x10
0000000000119514	add	x0, sp, #0x40
0000000000119518	mov	x1, x22
000000000011951c	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
0000000000119520	add	x0, sp, #0x40
0000000000119524	add	x1, sp, #0x18
0000000000119528	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
000000000011952c	add	x0, sp, #0x40
0000000000119530	mov	x1, sp
0000000000119534	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
0000000000119538	add	x0, sp, #0x40
000000000011953c	add	x1, sp, #0x38
0000000000119540	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
0000000000119544	ldr	d1, [x23]
0000000000119548	fcmp	d1, #0.0
000000000011954c	b.ne	0x119580
0000000000119550	ldr	d0, [x22]
0000000000119554	fcmp	d0, #0.0
0000000000119558	b.ne	0x119580
000000000011955c	ldr	d0, [sp, #0x18]
0000000000119560	ldr	d2, [sp]
0000000000119564	ldr	d3, [sp, #0x38]
0000000000119568	fcmp	d0, #0.0
000000000011956c	b.ne	0x1195cc
0000000000119570	fcmp	d2, #0.0
0000000000119574	b.ne	0x1195cc
0000000000119578	fcmp	d3, #0.0
000000000011957c	b.ne	0x1195cc
0000000000119580	ldr	d0, [sp, #0x18]
0000000000119584	mov	x8, #0x4059000000000000
0000000000119588	fmov	d2, x8
000000000011958c	fmov	d4, #0.50000000
0000000000119590	fmadd	d2, d0, d2, d4
0000000000119594	fcvtzs	w8, d2
0000000000119598	scvtf	d2, w8
000000000011959c	ldr	d3, [x22]
00000000001195a0	fcmp	d1, d2
00000000001195a4	b.ne	0x1195d8
00000000001195a8	ldr	d2, [sp]
00000000001195ac	mov	x8, #0x4059000000000000
00000000001195b0	fmov	d5, x8
00000000001195b4	fmadd	d4, d2, d5, d4
00000000001195b8	fcvtzs	w8, d4
00000000001195bc	scvtf	d4, w8
00000000001195c0	fcmp	d3, d4
00000000001195c4	b.ne	0x1195d8
00000000001195c8	ldr	d3, [sp, #0x38]
00000000001195cc	stp	d0, d2, [x19, #0x8]
00000000001195d0	str	d3, [x19, #0x18]
00000000001195d4	b	0x1195f8
00000000001195d8	mov	x8, #0x4059000000000000
00000000001195dc	fmov	d0, x8
00000000001195e0	fdiv	d1, d1, d0
00000000001195e4	fdiv	d2, d3, d0
00000000001195e8	stp	d1, d2, [x19, #0x8]
00000000001195ec	ldr	d1, [x19, #0x18]
00000000001195f0	fdiv	d0, d1, d0
00000000001195f4	str	d0, [x19, #0x18]
00000000001195f8	add	x0, sp, #0x40
00000000001195fc	add	x1, sp, #0x18
0000000000119600	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
0000000000119604	add	x0, sp, #0x40
0000000000119608	add	x1, sp, #0x34
000000000011960c	bl	0x888ea8 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERf
0000000000119610	add	x1, x19, #0x40
0000000000119614	add	x0, sp, #0x40
0000000000119618	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
000000000011961c	add	x0, sp, #0x40
0000000000119620	add	x1, sp, #0x18
0000000000119624	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
0000000000119628	add	x1, x19, #0x3c
000000000011962c	add	x22, sp, #0x40
0000000000119630	add	x0, sp, #0x40
0000000000119634	bl	0x888ed8 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERs
0000000000119638	adrp	x21, 2187 ; 0x9a4000
000000000011963c	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000119640	ldr	x8, [x21]
0000000000119644	str	x8, [sp, #0x40]
0000000000119648	ldr	x9, [x21, #0x18]
000000000011964c	ldur	x8, [x8, #-0x18]
0000000000119650	str	x9, [x22, x8]
0000000000119654	add	x20, x22, #0x10
0000000000119658	adrp	x8, 2239 ; 0x9d8000
000000000011965c	add	x8, x8, #0x750
0000000000119660	add	x8, x8, #0x10
0000000000119664	str	x8, [sp, #0x50]
0000000000119668	ldrsb	w8, [sp, #0xa7]
000000000011966c	tbz	w8, #0x1f, 0x119678
0000000000119670	ldr	x0, [sp, #0x90]
0000000000119674	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000119678	mov	x0, x20
000000000011967c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000119680	add	x1, x21, #0x8
0000000000119684	add	x20, sp, #0x40
0000000000119688	add	x0, sp, #0x40
000000000011968c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
0000000000119690	add	x0, x20, #0x78
0000000000119694	b	0x119be0
0000000000119698	ldr	x9, [x22]
000000000011969c	ldrb	w9, [x9]
00000000001196a0	sub	w10, w9, #0x41
00000000001196a4	cmp	w10, #0x1a
00000000001196a8	b.hs	0x1196bc
00000000001196ac	sxtb	w1, w9
00000000001196b0	mov	x0, x20
00000000001196b4	bl	0x888db8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEc
00000000001196b8	ldrb	w8, [x23, #0x1f]
00000000001196bc	sxtb	w10, w8
00000000001196c0	ldr	x9, [x22]
00000000001196c4	cmp	w10, #0x0
00000000001196c8	csel	x10, x9, x22, lt
00000000001196cc	ldrsb	w10, [x10, #0x1]
00000000001196d0	cmp	w10, #0x60
00000000001196d4	b.le	0x119974
00000000001196d8	tbnz	w8, #0x7, 0x11995c
00000000001196dc	ldrsb	w8, [x23, #0x9]
00000000001196e0	cmp	w8, #0x7a
00000000001196e4	b.le	0x119968
00000000001196e8	b	0x119974
00000000001196ec	ldr	x8, [x19, #0x28]
00000000001196f0	cbz	x8, 0x119730
00000000001196f4	ldr	x8, [x20]
00000000001196f8	ldrsb	w8, [x8]
00000000001196fc	tbnz	w8, #0x1f, 0x119770
0000000000119700	and	x8, x8, #0xff
0000000000119704	adrp	x9, 2187 ; 0x9a4000
0000000000119708	ldr	x9, [x9, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
000000000011970c	add	x8, x9, x8, lsl #2
0000000000119710	ldr	w8, [x8, #0x3c]
0000000000119714	tbz	w8, #0xa, 0x119770
0000000000119718	mov	x0, x20
000000000011971c	mov	w1, #0x20
0000000000119720	mov	x2, #0x0
0000000000119724	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
0000000000119728	cmn	x0, #0x1
000000000011972c	b.eq	0x119770
0000000000119730	add	x0, sp, #0x40
0000000000119734	mov	x1, x24
0000000000119738	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
000000000011973c	add	x0, sp, #0x40
0000000000119740	mov	x1, x25
0000000000119744	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
0000000000119748	add	x0, sp, #0x40
000000000011974c	mov	x1, x22
0000000000119750	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
0000000000119754	add	x0, sp, #0x40
0000000000119758	mov	x1, x20
000000000011975c	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
; ... (truncated 353 instructions)
```

### `GenericAtom::GenericAtom()`

- **符号原名**：`__ZN11GenericAtomC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000022cc04	stp	x22, x21, [sp, #-0x30]!
000000000022cc08	stp	x20, x19, [sp, #0x10]
000000000022cc0c	stp	x29, x30, [sp, #0x20]
000000000022cc10	add	x29, sp, #0x20
000000000022cc14	mov	x19, x0
000000000022cc18	mov	x21, x0
000000000022cc1c	str	xzr, [x21, #0x20]!
000000000022cc20	stp	xzr, xzr, [x0, #0x28]
000000000022cc24	mov	x22, x0
000000000022cc28	str	xzr, [x22, #0x50]!
000000000022cc2c	stp	xzr, xzr, [x0, #0x58]
000000000022cc30	bl	__ZN11GenericAtom4InitEv
000000000022cc34	mov	x0, x19
000000000022cc38	ldp	x29, x30, [sp, #0x20]
000000000022cc3c	ldp	x20, x19, [sp, #0x10]
000000000022cc40	ldp	x22, x21, [sp], #0x30
000000000022cc44	ret
000000000022cc48	mov	x20, x0
000000000022cc4c	ldrsb	w8, [x19, #0x67]
000000000022cc50	tbz	w8, #0x1f, 0x22cc5c
000000000022cc54	ldr	x0, [x22]
000000000022cc58	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022cc5c	ldrsb	w8, [x19, #0x37]
000000000022cc60	tbz	w8, #0x1f, 0x22cc6c
000000000022cc64	ldr	x0, [x21]
000000000022cc68	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022cc6c	mov	x0, x20
000000000022cc70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `GenericAtom::Init()`

- **符号原名**：`__ZN11GenericAtom4InitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
0000000000227c98	stp	x20, x19, [sp, #-0x20]!
0000000000227c9c	stp	x29, x30, [sp, #0x10]
0000000000227ca0	add	x29, sp, #0x10
0000000000227ca4	mov	x19, x0
0000000000227ca8	str	wzr, [x0], #0x20
0000000000227cac	stp	xzr, xzr, [x19, #0x10]
0000000000227cb0	str	xzr, [x19, #0x8]
0000000000227cb4	adrp	x20, 1774 ; 0x915000
0000000000227cb8	add	x20, x20, #0x2f9 ; literal pool for: ""
0000000000227cbc	mov	x1, x20
0000000000227cc0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000227cc4	mov	w8, #0xff
0000000000227cc8	str	w8, [x19, #0x38]
0000000000227ccc	strh	wzr, [x19, #0x3c]
0000000000227cd0	adrp	x8, 1849 ; 0x960000
0000000000227cd4	ldr	q0, [x8, #0x70]
0000000000227cd8	str	q0, [x19, #0x40]
0000000000227cdc	add	x0, x19, #0x50
0000000000227ce0	mov	x1, x20
0000000000227ce4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000227ce8	strb	wzr, [x19, #0x68]
0000000000227cec	mov	w8, #-0x1
0000000000227cf0	str	w8, [x19, #0x6c]
0000000000227cf4	ldp	x29, x30, [sp, #0x10]
0000000000227cf8	ldp	x20, x19, [sp], #0x20
0000000000227cfc	ret
```

### `GenericAtom::~GenericAtom()`

- **符号原名**：`__ZN11GenericAtomD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000011c318	stp	x20, x19, [sp, #-0x20]!
000000000011c31c	stp	x29, x30, [sp, #0x10]
000000000011c320	add	x29, sp, #0x10
000000000011c324	mov	x19, x0
000000000011c328	ldrsb	w8, [x0, #0x67]
000000000011c32c	tbz	w8, #0x1f, 0x11c338
000000000011c330	ldr	x0, [x19, #0x50]
000000000011c334	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011c338	ldrsb	w8, [x19, #0x37]
000000000011c33c	tbz	w8, #0x1f, 0x11c348
000000000011c340	ldr	x0, [x19, #0x20]
000000000011c344	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011c348	mov	x0, x19
000000000011c34c	ldp	x29, x30, [sp, #0x10]
000000000011c350	ldp	x20, x19, [sp], #0x20
000000000011c354	ret
```


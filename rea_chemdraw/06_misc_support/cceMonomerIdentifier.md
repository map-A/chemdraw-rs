# 类反汇编规范：`cceMonomerIdentifier`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerIdentifier::~cceMonomerIdentifier()` | 20 | Medium |
| `cceMonomerIdentifier::~cceMonomerIdentifier()` | 20 | Medium |
| `cceMonomerIdentifier::cceMonomerIdentifier()` | 10 | Medium |
| `cceMonomerIdentifier::cceMonomerIdentifier()` | 10 | Medium |
| `cceMonomerIdentifier::SetSymbol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `cceMonomerIdentifier::IsConsistentWith(cceMonomerTemplate const&) const` | 90 | Complex |
| `cceMonomerIdentifier::GetNamespace() const` | 1 | Trivial/Inline |
| `cceMonomerIdentifier::GetSymbol() const` | 2 | Trivial/Inline |
| `cceMonomerIdentifier::GetPolymerType() const` | 2 | Trivial/Inline |
| `cceMonomerIdentifier::GetMonomerType() const` | 2 | Trivial/Inline |
| `cceMonomerIdentifier::SetNamespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `cceMonomerIdentifier::SetPolymerType(ccePolymerType)` | 2 | Trivial/Inline |
| `cceMonomerIdentifier::SetMonomerType(cceMonomerType)` | 2 | Trivial/Inline |
| `cceMonomerIdentifier::GetVersion() const` | 2 | Trivial/Inline |
| `cceMonomerIdentifier::SetVersion(unsigned int)` | 2 | Trivial/Inline |
| `cceMonomerIdentifier::operator==(cceMonomerIdentifier const&) const` | 88 | Complex |
| `cceMonomerIdentifier::cceMonomerIdentifier_hash::operator()(cceMonomerIdentifier const&) const` | 62 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerIdentifier::IsConsistentWith(cceMonomerTemplate const&) const`

- **符号原名**：`__ZNK20cceMonomerIdentifier16IsConsistentWithERK18cceMonomerTemplate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
00000000001352f0	sub	sp, sp, #0x50
00000000001352f4	stp	x22, x21, [sp, #0x20]
00000000001352f8	stp	x20, x19, [sp, #0x30]
00000000001352fc	stp	x29, x30, [sp, #0x40]
0000000000135300	add	x29, sp, #0x40
0000000000135304	mov	x20, x1
0000000000135308	mov	x19, x0
000000000013530c	ldr	w21, [x0, #0x30]
0000000000135310	mov	x0, x1
0000000000135314	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000135318	tst	w0, w21
000000000013531c	b.eq	0x135420
0000000000135320	ldr	w21, [x19, #0x34]
0000000000135324	mov	x0, x20
0000000000135328	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000013532c	tst	w0, w21
0000000000135330	b.eq	0x135420
0000000000135334	mov	x0, x20
0000000000135338	bl	__ZNK18cceMonomerTemplate9GetSymbolEv
000000000013533c	mov	x20, x0
0000000000135340	mov	x0, sp
0000000000135344	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
0000000000135348	ldrsb	w8, [x20, #0x17]
000000000013534c	cmp	w8, #0x0
0000000000135350	ldp	x9, x10, [x20]
0000000000135354	csel	x1, x9, x20, lt
0000000000135358	and	x8, x8, #0xff
000000000013535c	csel	x8, x10, x8, lt
0000000000135360	add	x3, x1, x8
0000000000135364	add	x0, sp, #0x8
0000000000135368	mov	x2, sp
000000000013536c	mov	x4, sp
0000000000135370	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__init_with_sentinelB8ue170006IN5boost9iterators18transform_iteratorINS7_9algorithm6detail9to_lowerFIcEENS_11__wrap_iterIPKcEENS7_11use_defaultESI_EESJ_EEvT_T0_
0000000000135374	ldrb	w9, [x19, #0x57]
0000000000135378	sxtb	w8, w9
000000000013537c	ldr	x10, [x19, #0x48]
0000000000135380	cmp	w8, #0x0
0000000000135384	csel	x2, x10, x9, lt
0000000000135388	ldrb	w8, [sp, #0x1f]
000000000013538c	sxtb	w20, w8
0000000000135390	ldr	x10, [sp, #0x10]
0000000000135394	cmp	w20, #0x0
0000000000135398	csel	x8, x10, x8, lt
000000000013539c	cmp	x2, x8
00000000001353a0	b.ne	0x1353e4
00000000001353a4	add	x8, x19, #0x40
00000000001353a8	ldr	x10, [sp, #0x8]
00000000001353ac	cmp	w20, #0x0
00000000001353b0	add	x11, sp, #0x8
00000000001353b4	csel	x1, x10, x11, lt
00000000001353b8	tbnz	w9, #0x7, 0x1353f0
00000000001353bc	cbz	x2, 0x135438
00000000001353c0	sub	x9, x9, #0x1
00000000001353c4	ldrb	w10, [x8], #0x1
00000000001353c8	ldrb	w11, [x1], #0x1
00000000001353cc	cmp	w10, w11
00000000001353d0	cset	w19, eq
00000000001353d4	ccmp	x9, #0x0, #0x4, eq
00000000001353d8	sub	x9, x9, #0x1
00000000001353dc	b.ne	0x1353c4
00000000001353e0	b	0x135400
00000000001353e4	mov	w19, #0x0
00000000001353e8	tbz	w20, #0x1f, 0x13540c
00000000001353ec	b	0x135404
00000000001353f0	ldr	x0, [x8]
00000000001353f4	bl	0x88967c ; symbol stub for: _memcmp
00000000001353f8	cmp	w0, #0x0
00000000001353fc	cset	w19, eq
0000000000135400	tbz	w20, #0x1f, 0x13540c
0000000000135404	ldr	x0, [sp, #0x8]
0000000000135408	bl	0x889280 ; symbol stub for: __ZdlPv
000000000013540c	mov	x0, sp
0000000000135410	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000135414	tbz	w19, #0x0, 0x135420
0000000000135418	mov	w0, #0x1
000000000013541c	b	0x135424
0000000000135420	mov	w0, #0x0
0000000000135424	ldp	x29, x30, [sp, #0x40]
0000000000135428	ldp	x20, x19, [sp, #0x30]
000000000013542c	ldp	x22, x21, [sp, #0x20]
0000000000135430	add	sp, sp, #0x50
0000000000135434	ret
0000000000135438	mov	w19, #0x1
000000000013543c	tbz	w20, #0x1f, 0x13540c
0000000000135440	b	0x135404
0000000000135444	mov	x19, x0
0000000000135448	mov	x0, sp
000000000013544c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000135450	mov	x0, x19
0000000000135454	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerIdentifier::operator==(cceMonomerIdentifier const&) const`

- **符号原名**：`__ZNK20cceMonomerIdentifiereqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
0000000000135498	stp	x22, x21, [sp, #-0x30]!
000000000013549c	stp	x20, x19, [sp, #0x10]
00000000001354a0	stp	x29, x30, [sp, #0x20]
00000000001354a4	add	x29, sp, #0x20
00000000001354a8	mov	x19, x1
00000000001354ac	mov	x20, x0
00000000001354b0	ldrb	w8, [x0, #0x17]
00000000001354b4	sxtb	w9, w8
00000000001354b8	ldr	x10, [x0, #0x8]
00000000001354bc	cmp	w9, #0x0
00000000001354c0	csel	x2, x10, x8, lt
00000000001354c4	ldrb	w10, [x1, #0x17]
00000000001354c8	sxtb	w9, w10
00000000001354cc	ldr	x11, [x1, #0x8]
00000000001354d0	cmp	w9, #0x0
00000000001354d4	csel	x10, x11, x10, lt
00000000001354d8	cmp	x2, x10
00000000001354dc	b.ne	0x13551c
00000000001354e0	ldr	x10, [x19]
00000000001354e4	cmp	w9, #0x0
00000000001354e8	csel	x1, x10, x19, lt
00000000001354ec	tbnz	w8, #0x7, 0x135524
00000000001354f0	cbz	x2, 0x135538
00000000001354f4	sub	x8, x8, #0x1
00000000001354f8	mov	x9, x20
00000000001354fc	ldrb	w10, [x9], #0x1
0000000000135500	ldrb	w11, [x1], #0x1
0000000000135504	cmp	w10, w11
0000000000135508	cset	w21, ne
000000000013550c	ccmp	x8, #0x0, #0x4, eq
0000000000135510	sub	x8, x8, #0x1
0000000000135514	b.ne	0x1354fc
0000000000135518	b	0x13553c
000000000013551c	mov	w21, #0x1
0000000000135520	b	0x13553c
0000000000135524	ldr	x0, [x20]
0000000000135528	bl	0x88967c ; symbol stub for: _memcmp
000000000013552c	cmp	w0, #0x0
0000000000135530	cset	w21, ne
0000000000135534	b	0x13553c
0000000000135538	mov	w21, #0x0
000000000013553c	ldrb	w9, [x20, #0x2f]
0000000000135540	sxtb	w8, w9
0000000000135544	ldr	x10, [x20, #0x20]
0000000000135548	cmp	w8, #0x0
000000000013554c	csel	x2, x10, x9, lt
0000000000135550	ldrb	w8, [x19, #0x2f]
0000000000135554	sxtb	w10, w8
0000000000135558	ldr	x11, [x19, #0x20]
000000000013555c	cmp	w10, #0x0
0000000000135560	csel	x8, x11, x8, lt
0000000000135564	cmp	x2, x8
0000000000135568	b.ne	0x1355cc
000000000013556c	add	x8, x20, #0x18
0000000000135570	mov	x11, x19
0000000000135574	ldr	x12, [x11, #0x18]!
0000000000135578	cmp	w10, #0x0
000000000013557c	csel	x1, x12, x11, lt
0000000000135580	tbnz	w9, #0x7, 0x1355ac
0000000000135584	cbz	x2, 0x1355c0
0000000000135588	sub	x9, x9, #0x1
000000000013558c	ldrb	w10, [x8], #0x1
0000000000135590	ldrb	w11, [x1], #0x1
0000000000135594	cmp	w10, w11
0000000000135598	cset	w10, ne
000000000013559c	ccmp	x9, #0x0, #0x4, eq
00000000001355a0	sub	x9, x9, #0x1
00000000001355a4	b.ne	0x13558c
00000000001355a8	b	0x1355c4
00000000001355ac	ldr	x0, [x8]
00000000001355b0	bl	0x88967c ; symbol stub for: _memcmp
00000000001355b4	cmp	w0, #0x0
00000000001355b8	cset	w10, ne
00000000001355bc	b	0x1355c4
00000000001355c0	mov	w10, #0x0
00000000001355c4	orr	w8, w21, w10
00000000001355c8	tbz	w8, #0x0, 0x1355d4
00000000001355cc	mov	w0, #0x0
00000000001355d0	b	0x1355e8
00000000001355d4	ldp	w9, w8, [x20, #0x30]
00000000001355d8	ldp	w11, w10, [x19, #0x30]
00000000001355dc	cmp	w9, w11
00000000001355e0	ccmp	w8, w10, #0x0, eq
00000000001355e4	cset	w0, eq
00000000001355e8	ldp	x29, x30, [sp, #0x20]
00000000001355ec	ldp	x20, x19, [sp, #0x10]
00000000001355f0	ldp	x22, x21, [sp], #0x30
00000000001355f4	ret
```

### `cceMonomerIdentifier::cceMonomerIdentifier_hash::operator()(cceMonomerIdentifier const&) const`

- **符号原名**：`__ZNK20cceMonomerIdentifier25cceMonomerIdentifier_hashclERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000001355f8	stp	x22, x21, [sp, #-0x30]!
00000000001355fc	stp	x20, x19, [sp, #0x10]
0000000000135600	stp	x29, x30, [sp, #0x20]
0000000000135604	add	x29, sp, #0x20
0000000000135608	mov	x19, x1
000000000013560c	ldrb	w8, [x1, #0x17]
0000000000135610	sxtb	w9, w8
0000000000135614	ldp	x10, x11, [x1]
0000000000135618	cmp	w9, #0x0
000000000013561c	csel	x1, x10, x1, lt
0000000000135620	csel	x8, x11, x8, lt
0000000000135624	add	x2, x1, x8
0000000000135628	mov	x0, #0x0
000000000013562c	bl	__ZN5boost11hash_detail10hash_rangeIPKcEENSt3__19enable_ifIXaaaasr12is_char_typeINS4_15iterator_traitsIT_E10value_typeEEE5valuesr3std7is_sameINS8_17iterator_categoryENS4_26random_access_iterator_tagEEE5valuegtL_ZNS4_14numeric_limitsImE6digitsEELi32EEmE4typeEmS7_S7_
0000000000135630	mov	w20, #0x79b9
0000000000135634	movk	w20, #0x9e37, lsl #16
0000000000135638	add	x8, x0, x20
000000000013563c	eor	x8, x8, x8, lsr #32
0000000000135640	mov	x21, #0x615d
0000000000135644	movk	x21, #0x9b1a, lsl #16
0000000000135648	movk	x21, #0x46af, lsl #32
000000000013564c	movk	x21, #0xe98, lsl #48
0000000000135650	mul	x8, x8, x21
0000000000135654	eor	x8, x8, x8, lsr #32
0000000000135658	mul	x8, x8, x21
000000000013565c	eor	x22, x8, x8, lsr #28
0000000000135660	ldr	x8, [x19, #0x18]!
0000000000135664	ldrb	w9, [x19, #0x17]
0000000000135668	sxtb	w10, w9
000000000013566c	ldr	x11, [x19, #0x8]
0000000000135670	cmp	w10, #0x0
0000000000135674	csel	x1, x8, x19, lt
0000000000135678	csel	x8, x11, x9, lt
000000000013567c	add	x2, x1, x8
0000000000135680	mov	x0, #0x0
0000000000135684	bl	__ZN5boost11hash_detail10hash_rangeIPKcEENSt3__19enable_ifIXaaaasr12is_char_typeINS4_15iterator_traitsIT_E10value_typeEEE5valuesr3std7is_sameINS8_17iterator_categoryENS4_26random_access_iterator_tagEEE5valuegtL_ZNS4_14numeric_limitsImE6digitsEELi32EEmE4typeEmS7_S7_
0000000000135688	add	x8, x0, x22
000000000013568c	add	x8, x8, x20
0000000000135690	eor	x8, x8, x8, lsr #32
0000000000135694	mul	x8, x8, x21
0000000000135698	eor	x8, x8, x8, lsr #32
000000000013569c	mul	x8, x8, x21
00000000001356a0	eor	x8, x8, x8, lsr #28
00000000001356a4	ldp	w9, w10, [x19, #0x18]
00000000001356a8	add	x8, x9, x8
00000000001356ac	add	x8, x8, x20
00000000001356b0	eor	x8, x8, x8, lsr #32
00000000001356b4	mul	x8, x8, x21
00000000001356b8	eor	x8, x8, x8, lsr #32
00000000001356bc	mul	x8, x8, x21
00000000001356c0	eor	x8, x8, x8, lsr #28
00000000001356c4	add	x8, x10, x8
00000000001356c8	add	x8, x8, x20
00000000001356cc	eor	x8, x8, x8, lsr #32
00000000001356d0	mul	x8, x8, x21
00000000001356d4	eor	x8, x8, x8, lsr #32
00000000001356d8	mul	x8, x8, x21
00000000001356dc	eor	x0, x8, x8, lsr #28
00000000001356e0	ldp	x29, x30, [sp, #0x20]
00000000001356e4	ldp	x20, x19, [sp, #0x10]
00000000001356e8	ldp	x22, x21, [sp], #0x30
00000000001356ec	ret
```

### `cceMonomerIdentifier::SetSymbol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000135244	sub	sp, sp, #0x40
0000000000135248	stp	x20, x19, [sp, #0x20]
000000000013524c	stp	x29, x30, [sp, #0x30]
0000000000135250	add	x29, sp, #0x30
0000000000135254	mov	x19, x0
0000000000135258	add	x20, x0, #0x18
000000000013525c	mov	x0, x20
0000000000135260	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000135264	mov	x0, sp
0000000000135268	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
000000000013526c	ldrsb	w8, [x19, #0x2f]
0000000000135270	cmp	w8, #0x0
0000000000135274	ldp	x9, x10, [x19, #0x18]
0000000000135278	csel	x1, x9, x20, lt
000000000013527c	and	x8, x8, #0xff
0000000000135280	csel	x8, x10, x8, lt
0000000000135284	add	x3, x1, x8
0000000000135288	add	x0, sp, #0x8
000000000013528c	mov	x2, sp
0000000000135290	mov	x4, sp
0000000000135294	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__init_with_sentinelB8ue170006IN5boost9iterators18transform_iteratorINS7_9algorithm6detail9to_lowerFIcEENS_11__wrap_iterIPKcEENS7_11use_defaultESI_EESJ_EEvT_T0_
0000000000135298	add	x20, x19, #0x40
000000000013529c	ldrsb	w8, [x19, #0x57]
00000000001352a0	tbz	w8, #0x1f, 0x1352ac
00000000001352a4	ldr	x0, [x20]
00000000001352a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001352ac	ldur	q0, [sp, #0x8]
00000000001352b0	str	q0, [x20]
00000000001352b4	ldr	x8, [sp, #0x18]
00000000001352b8	str	x8, [x20, #0x10]
00000000001352bc	strb	wzr, [sp, #0x1f]
00000000001352c0	strb	wzr, [sp, #0x8]
00000000001352c4	mov	x0, sp
00000000001352c8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001352cc	ldp	x29, x30, [sp, #0x30]
00000000001352d0	ldp	x20, x19, [sp, #0x20]
00000000001352d4	add	sp, sp, #0x40
00000000001352d8	ret
00000000001352dc	mov	x19, x0
00000000001352e0	mov	x0, sp
00000000001352e4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001352e8	mov	x0, x19
00000000001352ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerIdentifier::~cceMonomerIdentifier()`

- **符号原名**：`__ZN20cceMonomerIdentifierD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000000537a0	stp	x20, x19, [sp, #-0x20]!
00000000000537a4	stp	x29, x30, [sp, #0x10]
00000000000537a8	add	x29, sp, #0x10
00000000000537ac	mov	x19, x0
00000000000537b0	ldrsb	w8, [x0, #0x57]
00000000000537b4	tbz	w8, #0x1f, 0x537c0
00000000000537b8	ldr	x0, [x19, #0x40]
00000000000537bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000537c0	ldrsb	w8, [x19, #0x2f]
00000000000537c4	tbz	w8, #0x1f, 0x537d0
00000000000537c8	ldr	x0, [x19, #0x18]
00000000000537cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000537d0	ldrsb	w8, [x19, #0x17]
00000000000537d4	tbz	w8, #0x1f, 0x537e0
00000000000537d8	ldr	x0, [x19]
00000000000537dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000537e0	mov	x0, x19
00000000000537e4	ldp	x29, x30, [sp, #0x10]
00000000000537e8	ldp	x20, x19, [sp], #0x20
00000000000537ec	ret
```

### `cceMonomerIdentifier::~cceMonomerIdentifier()`

- **符号原名**：`__ZN20cceMonomerIdentifierD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000000f3768	stp	x20, x19, [sp, #-0x20]!
00000000000f376c	stp	x29, x30, [sp, #0x10]
00000000000f3770	add	x29, sp, #0x10
00000000000f3774	mov	x19, x0
00000000000f3778	ldrsb	w8, [x0, #0x57]
00000000000f377c	tbz	w8, #0x1f, 0xf3788
00000000000f3780	ldr	x0, [x19, #0x40]
00000000000f3784	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3788	ldrsb	w8, [x19, #0x2f]
00000000000f378c	tbz	w8, #0x1f, 0xf3798
00000000000f3790	ldr	x0, [x19, #0x18]
00000000000f3794	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3798	ldrsb	w8, [x19, #0x17]
00000000000f379c	tbz	w8, #0x1f, 0xf37a8
00000000000f37a0	ldr	x0, [x19]
00000000000f37a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f37a8	mov	x0, x19
00000000000f37ac	ldp	x29, x30, [sp, #0x10]
00000000000f37b0	ldp	x20, x19, [sp], #0x20
00000000000f37b4	ret
```

### `cceMonomerIdentifier::cceMonomerIdentifier()`

- **符号原名**：`__ZN20cceMonomerIdentifierC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000001351f4	movi.2d	v0, #0000000000000000
00000000001351f8	stp	q0, q0, [x0, #0x10]
00000000001351fc	str	q0, [x0]
0000000000135200	adrp	x8, 2087 ; 0x95c000
0000000000135204	ldr	d0, [x8, #0x610]
0000000000135208	str	d0, [x0, #0x30]
000000000013520c	str	wzr, [x0, #0x38]
0000000000135210	stp	xzr, xzr, [x0, #0x48]
0000000000135214	str	xzr, [x0, #0x40]
0000000000135218	ret
```

### `cceMonomerIdentifier::cceMonomerIdentifier()`

- **符号原名**：`__ZN20cceMonomerIdentifierC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000013521c	movi.2d	v0, #0000000000000000
0000000000135220	stp	q0, q0, [x0, #0x10]
0000000000135224	str	q0, [x0]
0000000000135228	adrp	x8, 2087 ; 0x95c000
000000000013522c	ldr	d0, [x8, #0x610]
0000000000135230	str	d0, [x0, #0x30]
0000000000135234	str	wzr, [x0, #0x38]
0000000000135238	stp	xzr, xzr, [x0, #0x48]
000000000013523c	str	xzr, [x0, #0x40]
0000000000135240	ret
```


# 类反汇编规范：`ccTetDbLogic`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccTetDbLogic::ccTetDbLogic()` | 13 | Medium |
| `ccTetDbLogic::ccTetDbLogic()` | 13 | Medium |
| `ccTetDbLogic::ccTetDbLogic(ccTetDbLogic const&)` | 3 | Trivial/Inline |
| `ccTetDbLogic::ccTetDbLogic(ccTetDbLogic const&)` | 3 | Trivial/Inline |
| `ccTetDbLogic::ccTetDbLogic(unsigned int)` | 2 | Trivial/Inline |
| `ccTetDbLogic::ccTetDbLogic(unsigned int)` | 2 | Trivial/Inline |
| `ccTetDbLogic::operator=(ccTetDbLogic const&)` | 3 | Trivial/Inline |
| `ccTetDbLogic::IsIgnored() const` | 3 | Trivial/Inline |
| `ccTetDbLogic::Ignore(bool)` | 8 | Medium |
| `ccTetDbLogic::IsLiteral() const` | 3 | Trivial/Inline |
| `ccTetDbLogic::Literal(bool)` | 8 | Medium |
| `ccTetDbLogic::BasicLogic(ccStereoCode, ccStereoCode) const` | 5 | Medium |
| `ccTetDbLogic::Bitmask(ccStereoCode, ccStereoCode)` | 4 | Trivial/Inline |
| `ccTetDbLogic::QueryMatchesTarget(ccStereoCode, ccStereoCode) const` | 12 | Medium |
| `ccTetDbLogic::operator==(ccTetDbLogic const&) const` | 31 | Medium |
| `ccTetDbLogic::GetMode(bool) const` | 51 | Complex |
| `ccTetDbLogic::SetMatch(ccStereoCode, ccStereoCode, bool)` | 11 | Medium |
| `ccTetDbLogic::SetMode(ccTetDbLogic::NormalMode)` | 27 | Medium |
| `ccTetDbLogic::ModeToString(ccTetDbLogic::NormalMode)` | 11 | Medium |
| `ccTetDbLogic::ModeToString(bool) const` | 79 | Complex |
| `ccTetDbLogic::StringToMode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccTetDbLogic::NormalMode)` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccTetDbLogic::ModeToString(bool) const`

- **符号原名**：`__ZNK12ccTetDbLogic12ModeToStringEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000001df978	sub	sp, sp, #0x70
00000000001df97c	stp	x20, x19, [sp, #0x50]
00000000001df980	stp	x29, x30, [sp, #0x60]
00000000001df984	add	x29, sp, #0x60
00000000001df988	mov	x20, x0
00000000001df98c	mov	x19, x8
00000000001df990	bl	__ZNK12ccTetDbLogic7GetModeEb
00000000001df994	stur	w0, [x29, #-0x14]
00000000001df998	cmp	w0, #0x4
00000000001df99c	b.ne	0x1dfa44
00000000001df9a0	adrp	x1, 1853 ; 0x91c000
00000000001df9a4	add	x1, x1, #0x810 ; literal pool for: "Hybrid["
00000000001df9a8	add	x0, sp, #0x18
00000000001df9ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001df9b0	ldr	w0, [x20]
00000000001df9b4	mov	x20, sp
00000000001df9b8	mov	x8, sp
00000000001df9bc	mov	x1, #0x0
00000000001df9c0	bl	__ZN2cs8NumToStrEjPKc
00000000001df9c4	ldrb	w8, [sp, #0x17]
00000000001df9c8	sxtb	w9, w8
00000000001df9cc	ldp	x10, x11, [sp]
00000000001df9d0	cmp	w9, #0x0
00000000001df9d4	csel	x1, x10, x20, lt
00000000001df9d8	csel	x2, x11, x8, lt
00000000001df9dc	add	x0, sp, #0x18
00000000001df9e0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001df9e4	ldr	q0, [x0]
00000000001df9e8	ldr	x8, [x0, #0x10]
00000000001df9ec	str	x8, [sp, #0x40]
00000000001df9f0	str	q0, [sp, #0x30]
00000000001df9f4	stp	xzr, xzr, [x0, #0x8]
00000000001df9f8	str	xzr, [x0]
00000000001df9fc	add	x0, sp, #0x30
00000000001dfa00	mov	w1, #0x5d
00000000001dfa04	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000001dfa08	ldr	q0, [sp, #0x30]
00000000001dfa0c	str	q0, [x19]
00000000001dfa10	ldr	x8, [sp, #0x40]
00000000001dfa14	str	x8, [x19, #0x10]
00000000001dfa18	stp	xzr, xzr, [sp, #0x38]
00000000001dfa1c	str	xzr, [sp, #0x30]
00000000001dfa20	ldrsb	w8, [sp, #0x17]
00000000001dfa24	tbz	w8, #0x1f, 0x1dfa30
00000000001dfa28	ldr	x0, [sp]
00000000001dfa2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001dfa30	ldrsb	w8, [sp, #0x2f]
00000000001dfa34	tbz	w8, #0x1f, 0x1dfa58
00000000001dfa38	ldr	x0, [sp, #0x18]
00000000001dfa3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001dfa40	b	0x1dfa58
00000000001dfa44	adrp	x0, 2058 ; 0x9e9000
00000000001dfa48	add	x0, x0, #0xb88
00000000001dfa4c	sub	x1, x29, #0x14
00000000001dfa50	mov	x8, x19
00000000001dfa54	bl	__ZNK2cs14csCodeNamesMapIN12ccTetDbLogic10NormalModeEE7GetTextERKS2_
00000000001dfa58	ldp	x29, x30, [sp, #0x60]
00000000001dfa5c	ldp	x20, x19, [sp, #0x50]
00000000001dfa60	add	sp, sp, #0x70
00000000001dfa64	ret
00000000001dfa68	mov	x19, x0
00000000001dfa6c	ldrsb	w8, [sp, #0x47]
00000000001dfa70	tbz	w8, #0x1f, 0x1dfa84
00000000001dfa74	ldr	x0, [sp, #0x30]
00000000001dfa78	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001dfa7c	b	0x1dfa84
00000000001dfa80	mov	x19, x0
00000000001dfa84	ldrsb	w8, [sp, #0x17]
00000000001dfa88	tbz	w8, #0x1f, 0x1dfa9c
00000000001dfa8c	ldr	x0, [sp]
00000000001dfa90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001dfa94	b	0x1dfa9c
00000000001dfa98	mov	x19, x0
00000000001dfa9c	ldrsb	w8, [sp, #0x2f]
00000000001dfaa0	tbz	w8, #0x1f, 0x1dfaac
00000000001dfaa4	ldr	x0, [sp, #0x18]
00000000001dfaa8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001dfaac	mov	x0, x19
00000000001dfab0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccTetDbLogic::GetMode(bool) const`

- **符号原名**：`__ZNK12ccTetDbLogic7GetModeEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000001df478	ldr	w8, [x0]
00000000001df47c	cbz	w1, 0x1df488
00000000001df480	tbnz	w8, #0x11, 0x1df4f8
00000000001df484	tbnz	w8, #0x10, 0x1df4c4
00000000001df488	adrp	x10, 2070 ; 0x9f5000
00000000001df48c	ldr	w9, [x10, #0x518]
00000000001df490	cbnz	w9, 0x1df49c
00000000001df494	mov	w9, #0xf531
00000000001df498	str	w9, [x10, #0x518]
00000000001df49c	and	w8, w8, #0xffff
00000000001df4a0	adrp	x11, 2070 ; 0x9f5000
00000000001df4a4	ldr	w10, [x11, #0x510]
00000000001df4a8	cbnz	w10, 0x1df4b4
00000000001df4ac	mov	w10, #0xffff
00000000001df4b0	str	w10, [x11, #0x510]
00000000001df4b4	and	w11, w9, #0x30000
00000000001df4b8	orr	w10, w10, w11
00000000001df4bc	cmp	w8, w10
00000000001df4c0	b.ne	0x1df4cc
00000000001df4c4	mov	w0, #0x0
00000000001df4c8	ret
00000000001df4cc	adrp	x12, 2070 ; 0x9f5000
00000000001df4d0	ldr	w11, [x12, #0x514]
00000000001df4d4	cbnz	w11, 0x1df4e0
00000000001df4d8	mov	w11, #0xf771
00000000001df4dc	str	w11, [x12, #0x514]
00000000001df4e0	and	w10, w10, #0x30000
00000000001df4e4	orr	w10, w11, w10
00000000001df4e8	cmp	w8, w10
00000000001df4ec	b.ne	0x1df500
00000000001df4f0	mov	w0, #0x1
00000000001df4f4	ret
00000000001df4f8	mov	w0, #0x3
00000000001df4fc	ret
00000000001df500	and	w10, w10, #0x30000
00000000001df504	orr	w9, w9, w10
00000000001df508	cmp	w8, w9
00000000001df50c	b.ne	0x1df518
00000000001df510	mov	w0, #0x2
00000000001df514	ret
00000000001df518	adrp	x11, 2070 ; 0x9f5000
00000000001df51c	ldr	w10, [x11, #0x51c]
00000000001df520	cbnz	w10, 0x1df52c
00000000001df524	mov	w10, #0x8421
00000000001df528	str	w10, [x11, #0x51c]
00000000001df52c	and	w9, w9, #0x30000
00000000001df530	orr	w9, w10, w9
00000000001df534	cmp	w8, w9
00000000001df538	mov	w8, #0x3
00000000001df53c	cinc	w0, w8, ne
00000000001df540	ret
```

### `ccTetDbLogic::operator==(ccTetDbLogic const&) const`

- **符号原名**：`__ZNK12ccTetDbLogiceqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000001df3fc	stp	x22, x21, [sp, #-0x30]!
00000000001df400	stp	x20, x19, [sp, #0x10]
00000000001df404	stp	x29, x30, [sp, #0x20]
00000000001df408	add	x29, sp, #0x20
00000000001df40c	mov	x19, x1
00000000001df410	mov	x20, x0
00000000001df414	mov	w1, #0x1
00000000001df418	bl	__ZNK12ccTetDbLogic7GetModeEb
00000000001df41c	mov	x21, x0
00000000001df420	mov	x0, x19
00000000001df424	mov	w1, #0x1
00000000001df428	bl	__ZNK12ccTetDbLogic7GetModeEb
00000000001df42c	cmp	w21, w0
00000000001df430	b.ne	0x1df460
00000000001df434	mov	w21, #0x1
00000000001df438	mov	x0, x20
00000000001df43c	mov	w1, #0x1
00000000001df440	bl	__ZNK12ccTetDbLogic7GetModeEb
00000000001df444	cmp	w0, #0x4
00000000001df448	b.ne	0x1df464
00000000001df44c	ldr	w8, [x20]
00000000001df450	ldr	w9, [x19]
00000000001df454	cmp	w8, w9
00000000001df458	cset	w21, eq
00000000001df45c	b	0x1df464
00000000001df460	mov	w21, #0x0
00000000001df464	mov	x0, x21
00000000001df468	ldp	x29, x30, [sp, #0x20]
00000000001df46c	ldp	x20, x19, [sp, #0x10]
00000000001df470	ldp	x22, x21, [sp], #0x30
00000000001df474	ret
```

### `ccTetDbLogic::SetMode(ccTetDbLogic::NormalMode)`

- **符号原名**：`__ZN12ccTetDbLogic7SetModeENS_10NormalModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000001df570	adrp	x8, 2070 ; 0x9f5000
00000000001df574	add	x8, x8, #0x510
00000000001df578	ldr	w10, [x8, w1, uxtw #2]
00000000001df57c	cbnz	w10, 0x1df5c8
00000000001df580	mov	w9, w1
00000000001df584	cmp	w1, #0x3
00000000001df588	b.hi	0x1df5b0
00000000001df58c	mov	w10, #0xf531
00000000001df590	adrp	x11, 1918 ; 0x95d000
00000000001df594	add	x11, x11, #0x768
00000000001df598	adr	x12, #16
00000000001df59c	ldrb	w13, [x11, x9]
00000000001df5a0	add	x12, x12, x13, lsl #2
00000000001df5a4	br	x12
00000000001df5a8	mov	w10, #0xffff
00000000001df5ac	b	0x1df5c4
00000000001df5b0	mov	w10, #0x0
00000000001df5b4	b	0x1df5c4
00000000001df5b8	mov	w10, #0xf771
00000000001df5bc	b	0x1df5c4
00000000001df5c0	mov	w10, #0x8421
00000000001df5c4	str	w10, [x8, x9, lsl #2]
00000000001df5c8	ldr	w8, [x0]
00000000001df5cc	and	w8, w8, #0x30000
00000000001df5d0	orr	w8, w8, w10
00000000001df5d4	str	w8, [x0]
00000000001df5d8	ret
```

### `ccTetDbLogic::StringToMode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccTetDbLogic::NormalMode)`

- **符号原名**：`__ZN12ccTetDbLogic12StringToModeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_10NormalModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000001dfab4	stp	x20, x19, [sp, #-0x20]!
00000000001dfab8	stp	x29, x30, [sp, #0x10]
00000000001dfabc	add	x29, sp, #0x10
00000000001dfac0	mov	x19, x1
00000000001dfac4	mov	x1, x0
00000000001dfac8	adrp	x0, 2058 ; 0x9e9000
00000000001dfacc	add	x0, x0, #0xb88
00000000001dfad0	mov	w2, #0x0
00000000001dfad4	mov	w3, #0x2
00000000001dfad8	mov	x4, #0x0
00000000001dfadc	bl	__ZNK2cs14csCodeNamesMapIN12ccTetDbLogic10NormalModeEE10LookUpTextERKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS_11csMatchCaseEmPKc
00000000001dfae0	cbz	x0, 0x1dfae8
00000000001dfae4	ldr	w19, [x0]
00000000001dfae8	mov	x0, x19
00000000001dfaec	ldp	x29, x30, [sp, #0x10]
00000000001dfaf0	ldp	x20, x19, [sp], #0x20
00000000001dfaf4	ret
```

### `ccTetDbLogic::ccTetDbLogic()`

- **符号原名**：`__ZN12ccTetDbLogicC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000001df2b4	str	wzr, [x0]
00000000001df2b8	adrp	x9, 2070 ; 0x9f5000
00000000001df2bc	ldr	w8, [x9, #0x518]
00000000001df2c0	cbz	w8, 0x1df2cc
00000000001df2c4	mov	w9, #0x0
00000000001df2c8	b	0x1df2dc
00000000001df2cc	mov	w8, #0xf531
00000000001df2d0	str	w8, [x9, #0x518]
00000000001df2d4	ldr	w9, [x0]
00000000001df2d8	and	w9, w9, #0x30000
00000000001df2dc	orr	w8, w8, w9
00000000001df2e0	str	w8, [x0]
00000000001df2e4	ret
```

### `ccTetDbLogic::ccTetDbLogic()`

- **符号原名**：`__ZN12ccTetDbLogicC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000001df2e8	str	wzr, [x0]
00000000001df2ec	adrp	x9, 2070 ; 0x9f5000
00000000001df2f0	ldr	w8, [x9, #0x518]
00000000001df2f4	cbz	w8, 0x1df300
00000000001df2f8	mov	w9, #0x0
00000000001df2fc	b	0x1df310
00000000001df300	mov	w8, #0xf531
00000000001df304	str	w8, [x9, #0x518]
00000000001df308	ldr	w9, [x0]
00000000001df30c	and	w9, w9, #0x30000
00000000001df310	orr	w8, w8, w9
00000000001df314	str	w8, [x0]
00000000001df318	ret
```

### `ccTetDbLogic::QueryMatchesTarget(ccStereoCode, ccStereoCode) const`

- **符号原名**：`__ZNK12ccTetDbLogic18QueryMatchesTargetE12ccStereoCodeS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000001df3cc	ldr	w8, [x0]
00000000001df3d0	mov	w9, #0x1
00000000001df3d4	add	w10, w2, w1, lsl #2
00000000001df3d8	lsr	w10, w8, w10
00000000001df3dc	and	w10, w10, #0x1
00000000001df3e0	cmp	w1, w2
00000000001df3e4	cset	w11, eq
00000000001df3e8	tst	w8, #0x20000
00000000001df3ec	csel	w10, w10, w11, eq
00000000001df3f0	tst	w8, #0x10000
00000000001df3f4	csel	w0, w9, w10, ne
00000000001df3f8	ret
```

### `ccTetDbLogic::SetMatch(ccStereoCode, ccStereoCode, bool)`

- **符号原名**：`__ZN12ccTetDbLogic8SetMatchE12ccStereoCodeS0_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000001df544	add	w8, w2, w1, lsl #2
00000000001df548	mov	w9, #0x1
00000000001df54c	lsl	w8, w9, w8
00000000001df550	cbz	w3, 0x1df560
00000000001df554	ldr	w9, [x0]
00000000001df558	orr	w8, w9, w8
00000000001df55c	b	0x1df568
00000000001df560	ldr	w9, [x0]
00000000001df564	bic	w8, w9, w8
00000000001df568	str	w8, [x0]
00000000001df56c	ret
```

### `ccTetDbLogic::ModeToString(ccTetDbLogic::NormalMode)`

- **符号原名**：`__ZN12ccTetDbLogic12ModeToStringENS_10NormalModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000001df5e0	sub	sp, sp, #0x20
00000000001df5e4	stp	x29, x30, [sp, #0x10]
00000000001df5e8	add	x29, sp, #0x10
00000000001df5ec	stur	w0, [x29, #-0x4]
00000000001df5f0	adrp	x0, 2058 ; 0x9e9000
00000000001df5f4	add	x0, x0, #0xb88
00000000001df5f8	sub	x1, x29, #0x4
00000000001df5fc	bl	__ZNK2cs14csCodeNamesMapIN12ccTetDbLogic10NormalModeEE7GetTextERKS2_
00000000001df600	ldp	x29, x30, [sp, #0x10]
00000000001df604	add	sp, sp, #0x20
00000000001df608	ret
```

### `ccTetDbLogic::Ignore(bool)`

- **符号原名**：`__ZN12ccTetDbLogic6IgnoreEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000001df35c	ldr	w8, [x0]
00000000001df360	and	w8, w8, #0xfffeffff
00000000001df364	mov	w9, #0x10000
00000000001df368	cmp	w1, #0x0
00000000001df36c	csel	w9, w9, wzr, ne
00000000001df370	orr	w8, w8, w9
00000000001df374	str	w8, [x0]
00000000001df378	ret
```

### `ccTetDbLogic::Literal(bool)`

- **符号原名**：`__ZN12ccTetDbLogic7LiteralEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000001df388	ldr	w8, [x0]
00000000001df38c	and	w8, w8, #0xfffdffff
00000000001df390	mov	w9, #0x20000
00000000001df394	cmp	w1, #0x0
00000000001df398	csel	w9, w9, wzr, ne
00000000001df39c	orr	w8, w8, w9
00000000001df3a0	str	w8, [x0]
00000000001df3a4	ret
```

### `ccTetDbLogic::BasicLogic(ccStereoCode, ccStereoCode) const`

- **符号原名**：`__ZNK12ccTetDbLogic10BasicLogicE12ccStereoCodeS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000001df3a8	add	w8, w2, w1, lsl #2
00000000001df3ac	ldr	w9, [x0]
00000000001df3b0	lsr	w8, w9, w8
00000000001df3b4	and	w0, w8, #0x1
00000000001df3b8	ret
```


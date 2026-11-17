# 类反汇编规范：`CaseInsensitiveComparator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CaseInsensitiveComparator::operator()(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 57 | Complex |
| `CaseInsensitiveComparator::operator()(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 57 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CaseInsensitiveComparator::operator()(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK25CaseInsensitiveComparatorclERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
0000000000016604	sub	sp, sp, #0x50
0000000000016608	stp	x22, x21, [sp, #0x20]
000000000001660c	stp	x20, x19, [sp, #0x30]
0000000000016610	stp	x29, x30, [sp, #0x40]
0000000000016614	add	x29, sp, #0x40
0000000000016618	mov	x19, x2
000000000001661c	mov	x20, x1
0000000000016620	add	x0, sp, #0x8
0000000000016624	bl	0x575878 ; symbol stub for: __ZNSt3__16localeC1Ev
0000000000016628	add	x0, sp, #0x10
000000000001662c	add	x1, sp, #0x8
0000000000016630	bl	0x57586c ; symbol stub for: __ZNSt3__16localeC1ERKS0_
0000000000016634	ldrsb	w8, [x20, #0x17]
0000000000016638	cmp	w8, #0x0
000000000001663c	ldp	x9, x10, [x20]
0000000000016640	csel	x20, x9, x20, lt
0000000000016644	and	x8, x8, #0xff
0000000000016648	csel	x8, x10, x8, lt
000000000001664c	ldrsb	w9, [x19, #0x17]
0000000000016650	cmp	w9, #0x0
0000000000016654	ldp	x10, x11, [x19]
0000000000016658	csel	x19, x10, x19, lt
000000000001665c	add	x21, x20, x8
0000000000016660	and	x8, x9, #0xff
0000000000016664	csel	x8, x11, x8, lt
0000000000016668	add	x22, x19, x8
000000000001666c	add	x0, sp, #0x18
0000000000016670	add	x1, sp, #0x10
0000000000016674	bl	0x57586c ; symbol stub for: __ZNSt3__16localeC1ERKS0_
0000000000016678	add	x4, sp, #0x18
000000000001667c	mov	x0, x20
0000000000016680	mov	x1, x21
0000000000016684	mov	x2, x19
0000000000016688	mov	x3, x22
000000000001668c	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRN5boost9algorithm8is_ilessENS_11__wrap_iterIPKcEES8_EEbT0_S9_T1_SA_T_
0000000000016690	mov	x19, x0
0000000000016694	add	x0, sp, #0x18
0000000000016698	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000001669c	add	x0, sp, #0x10
00000000000166a0	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000166a4	add	x0, sp, #0x8
00000000000166a8	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000166ac	mov	x0, x19
00000000000166b0	ldp	x29, x30, [sp, #0x40]
00000000000166b4	ldp	x20, x19, [sp, #0x30]
00000000000166b8	ldp	x22, x21, [sp, #0x20]
00000000000166bc	add	sp, sp, #0x50
00000000000166c0	ret
00000000000166c4	mov	x19, x0
00000000000166c8	add	x0, sp, #0x18
00000000000166cc	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000166d0	add	x0, sp, #0x10
00000000000166d4	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000166d8	add	x0, sp, #0x8
00000000000166dc	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000166e0	mov	x0, x19
00000000000166e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CaseInsensitiveComparator::operator()(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK25CaseInsensitiveComparatorclERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
00000000000842b0	sub	sp, sp, #0x50
00000000000842b4	stp	x22, x21, [sp, #0x20]
00000000000842b8	stp	x20, x19, [sp, #0x30]
00000000000842bc	stp	x29, x30, [sp, #0x40]
00000000000842c0	add	x29, sp, #0x40
00000000000842c4	mov	x19, x2
00000000000842c8	mov	x20, x1
00000000000842cc	add	x0, sp, #0x8
00000000000842d0	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000842d4	add	x0, sp, #0x10
00000000000842d8	add	x1, sp, #0x8
00000000000842dc	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000842e0	ldrsb	w8, [x20, #0x17]
00000000000842e4	cmp	w8, #0x0
00000000000842e8	ldp	x9, x10, [x20]
00000000000842ec	csel	x20, x9, x20, lt
00000000000842f0	and	x8, x8, #0xff
00000000000842f4	csel	x8, x10, x8, lt
00000000000842f8	ldrsb	w9, [x19, #0x17]
00000000000842fc	cmp	w9, #0x0
0000000000084300	ldp	x10, x11, [x19]
0000000000084304	csel	x19, x10, x19, lt
0000000000084308	add	x21, x20, x8
000000000008430c	and	x8, x9, #0xff
0000000000084310	csel	x8, x11, x8, lt
0000000000084314	add	x22, x19, x8
0000000000084318	add	x0, sp, #0x18
000000000008431c	add	x1, sp, #0x10
0000000000084320	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
0000000000084324	add	x4, sp, #0x18
0000000000084328	mov	x0, x20
000000000008432c	mov	x1, x21
0000000000084330	mov	x2, x19
0000000000084334	mov	x3, x22
0000000000084338	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRN5boost9algorithm8is_ilessENS_11__wrap_iterIPKcEES8_EEbT0_S9_T1_SA_T_
000000000008433c	mov	x19, x0
0000000000084340	add	x0, sp, #0x18
0000000000084344	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000084348	add	x0, sp, #0x10
000000000008434c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000084350	add	x0, sp, #0x8
0000000000084354	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000084358	mov	x0, x19
000000000008435c	ldp	x29, x30, [sp, #0x40]
0000000000084360	ldp	x20, x19, [sp, #0x30]
0000000000084364	ldp	x22, x21, [sp, #0x20]
0000000000084368	add	sp, sp, #0x50
000000000008436c	ret
0000000000084370	mov	x19, x0
0000000000084374	add	x0, sp, #0x18
0000000000084378	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000008437c	add	x0, sp, #0x10
0000000000084380	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000084384	add	x0, sp, #0x8
0000000000084388	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000008438c	mov	x0, x19
0000000000084390	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


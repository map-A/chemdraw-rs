# 类反汇编规范：`UTF8String`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UTF8String::UTF8String(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 8 | Medium |
| `UTF8String::UTF8String(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 8 | Medium |
| `UTF8String::UTF8String(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 8 | Medium |
| `UTF8String::UTF8String(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 8 | Medium |
| `UTF8String::UTF8String(std::__1::basic_string<char32_t, std::__1::char_traits<char32_t>, std::__1::allocator<char32_t>> const&)` | 8 | Medium |
| `UTF8String::UTF8String(std::__1::basic_string<char32_t, std::__1::char_traits<char32_t>, std::__1::allocator<char32_t>> const&)` | 8 | Medium |
| `UTF8String::UTF8String(__CFString const*)` | 46 | Complex |
| `UTF8String::UTF8String(__CFString const*)` | 1 | Trivial/Inline |
| `UTF8String::GetUnicodeString() const` | 1 | Trivial/Inline |
| `UTF8String::Equals(UTF8StringBase const&) const` | 105 | Complex |
| `UTF8String::EqualsIgnoreCase(UTF8StringBase const&) const` | 105 | Complex |
| `UTF8String::~UTF8String()` | 1 | Trivial/Inline |
| `UTF8String::~UTF8String()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UTF8String::Equals(UTF8StringBase const&) const`

- **符号原名**：`__ZNK10UTF8String6EqualsERK14UTF8StringBase`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：105 行

```asm
000000000022778c	sub	sp, sp, #0x60
0000000000227790	stp	x22, x21, [sp, #0x30]
0000000000227794	stp	x20, x19, [sp, #0x40]
0000000000227798	stp	x29, x30, [sp, #0x50]
000000000022779c	add	x29, sp, #0x50
00000000002277a0	mov	x20, x1
00000000002277a4	adrp	x21, 1977 ; 0x9e0000
00000000002277a8	ldr	x19, [x21, #0x220] ; Objc class ref: bad class ref
00000000002277ac	mov	x22, sp
00000000002277b0	mov	x8, sp
00000000002277b4	bl	__ZNK14UTF8StringBase13GetUTF8StringEv
00000000002277b8	ldrsb	w8, [sp, #0x17]
00000000002277bc	ldr	x9, [sp]
00000000002277c0	cmp	w8, #0x0
00000000002277c4	csel	x1, x9, x22, lt
00000000002277c8	add	x0, sp, #0x18
00000000002277cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002277d0	add	x2, sp, #0x18
00000000002277d4	mov	x0, x19
00000000002277d8	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000002277dc	mov	x29, x29
00000000002277e0	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002277e4	mov	x19, x0
00000000002277e8	ldrsb	w8, [sp, #0x2f]
00000000002277ec	tbz	w8, #0x1f, 0x2277f8
00000000002277f0	ldr	x0, [sp, #0x18]
00000000002277f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002277f8	ldrsb	w8, [sp, #0x17]
00000000002277fc	tbz	w8, #0x1f, 0x227808
0000000000227800	ldr	x0, [sp]
0000000000227804	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227808	ldr	x21, [x21, #0x220]
000000000022780c	mov	x22, sp
0000000000227810	mov	x8, sp
0000000000227814	mov	x0, x20
0000000000227818	bl	__ZNK14UTF8StringBase13GetUTF8StringEv
000000000022781c	ldrsb	w8, [sp, #0x17]
0000000000227820	ldr	x9, [sp]
0000000000227824	cmp	w8, #0x0
0000000000227828	csel	x1, x9, x22, lt
000000000022782c	add	x0, sp, #0x18
0000000000227830	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000227834	add	x2, sp, #0x18
0000000000227838	mov	x0, x21
000000000022783c	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000227840	mov	x29, x29
0000000000227844	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000227848	mov	x20, x0
000000000022784c	ldrsb	w8, [sp, #0x2f]
0000000000227850	tbz	w8, #0x1f, 0x22785c
0000000000227854	ldr	x0, [sp, #0x18]
0000000000227858	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022785c	ldrsb	w8, [sp, #0x17]
0000000000227860	tbz	w8, #0x1f, 0x22786c
0000000000227864	ldr	x0, [sp]
0000000000227868	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022786c	mov	x0, x19
0000000000227870	mov	x2, x20
0000000000227874	bl	"_objc_msgSend$compare:"
0000000000227878	cmp	x0, #0x0
000000000022787c	cset	w21, eq
0000000000227880	mov	x0, x20
0000000000227884	bl	0x88970c ; symbol stub for: _objc_release
0000000000227888	mov	x0, x19
000000000022788c	bl	0x88970c ; symbol stub for: _objc_release
0000000000227890	mov	x0, x21
0000000000227894	ldp	x29, x30, [sp, #0x50]
0000000000227898	ldp	x20, x19, [sp, #0x40]
000000000022789c	ldp	x22, x21, [sp, #0x30]
00000000002278a0	add	sp, sp, #0x60
00000000002278a4	ret
00000000002278a8	mov	x1, x20
00000000002278ac	mov	x20, x0
00000000002278b0	mov	x0, x1
00000000002278b4	bl	0x88970c ; symbol stub for: _objc_release
00000000002278b8	b	0x2278f0
00000000002278bc	mov	x20, x0
00000000002278c0	ldrsb	w8, [sp, #0x2f]
00000000002278c4	tbz	w8, #0x1f, 0x2278d8
00000000002278c8	ldr	x0, [sp, #0x18]
00000000002278cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002278d0	b	0x2278d8
00000000002278d4	mov	x20, x0
00000000002278d8	ldrsb	w8, [sp, #0x17]
00000000002278dc	tbz	w8, #0x1f, 0x2278f0
00000000002278e0	ldr	x0, [sp]
00000000002278e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002278e8	b	0x2278f0
00000000002278ec	mov	x20, x0
00000000002278f0	mov	x0, x19
00000000002278f4	bl	0x88970c ; symbol stub for: _objc_release
00000000002278f8	b	0x227928
00000000002278fc	mov	x20, x0
0000000000227900	ldrsb	w8, [sp, #0x2f]
0000000000227904	tbz	w8, #0x1f, 0x227918
0000000000227908	ldr	x0, [sp, #0x18]
000000000022790c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227910	b	0x227918
0000000000227914	mov	x20, x0
0000000000227918	ldrsb	w8, [sp, #0x17]
000000000022791c	tbz	w8, #0x1f, 0x227928
0000000000227920	ldr	x0, [sp]
0000000000227924	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227928	mov	x0, x20
000000000022792c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8String::EqualsIgnoreCase(UTF8StringBase const&) const`

- **符号原名**：`__ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：105 行

```asm
0000000000227930	sub	sp, sp, #0x60
0000000000227934	stp	x22, x21, [sp, #0x30]
0000000000227938	stp	x20, x19, [sp, #0x40]
000000000022793c	stp	x29, x30, [sp, #0x50]
0000000000227940	add	x29, sp, #0x50
0000000000227944	mov	x20, x1
0000000000227948	adrp	x21, 1977 ; 0x9e0000
000000000022794c	ldr	x19, [x21, #0x220] ; Objc class ref: bad class ref
0000000000227950	mov	x22, sp
0000000000227954	mov	x8, sp
0000000000227958	bl	__ZNK14UTF8StringBase13GetUTF8StringEv
000000000022795c	ldrsb	w8, [sp, #0x17]
0000000000227960	ldr	x9, [sp]
0000000000227964	cmp	w8, #0x0
0000000000227968	csel	x1, x9, x22, lt
000000000022796c	add	x0, sp, #0x18
0000000000227970	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000227974	add	x2, sp, #0x18
0000000000227978	mov	x0, x19
000000000022797c	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000227980	mov	x29, x29
0000000000227984	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000227988	mov	x19, x0
000000000022798c	ldrsb	w8, [sp, #0x2f]
0000000000227990	tbz	w8, #0x1f, 0x22799c
0000000000227994	ldr	x0, [sp, #0x18]
0000000000227998	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022799c	ldrsb	w8, [sp, #0x17]
00000000002279a0	tbz	w8, #0x1f, 0x2279ac
00000000002279a4	ldr	x0, [sp]
00000000002279a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002279ac	ldr	x21, [x21, #0x220]
00000000002279b0	mov	x22, sp
00000000002279b4	mov	x8, sp
00000000002279b8	mov	x0, x20
00000000002279bc	bl	__ZNK14UTF8StringBase13GetUTF8StringEv
00000000002279c0	ldrsb	w8, [sp, #0x17]
00000000002279c4	ldr	x9, [sp]
00000000002279c8	cmp	w8, #0x0
00000000002279cc	csel	x1, x9, x22, lt
00000000002279d0	add	x0, sp, #0x18
00000000002279d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002279d8	add	x2, sp, #0x18
00000000002279dc	mov	x0, x21
00000000002279e0	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000002279e4	mov	x29, x29
00000000002279e8	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002279ec	mov	x20, x0
00000000002279f0	ldrsb	w8, [sp, #0x2f]
00000000002279f4	tbz	w8, #0x1f, 0x227a00
00000000002279f8	ldr	x0, [sp, #0x18]
00000000002279fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227a00	ldrsb	w8, [sp, #0x17]
0000000000227a04	tbz	w8, #0x1f, 0x227a10
0000000000227a08	ldr	x0, [sp]
0000000000227a0c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227a10	mov	x0, x19
0000000000227a14	mov	x2, x20
0000000000227a18	bl	"_objc_msgSend$caseInsensitiveCompare:"
0000000000227a1c	cmp	x0, #0x0
0000000000227a20	cset	w21, eq
0000000000227a24	mov	x0, x20
0000000000227a28	bl	0x88970c ; symbol stub for: _objc_release
0000000000227a2c	mov	x0, x19
0000000000227a30	bl	0x88970c ; symbol stub for: _objc_release
0000000000227a34	mov	x0, x21
0000000000227a38	ldp	x29, x30, [sp, #0x50]
0000000000227a3c	ldp	x20, x19, [sp, #0x40]
0000000000227a40	ldp	x22, x21, [sp, #0x30]
0000000000227a44	add	sp, sp, #0x60
0000000000227a48	ret
0000000000227a4c	mov	x1, x20
0000000000227a50	mov	x20, x0
0000000000227a54	mov	x0, x1
0000000000227a58	bl	0x88970c ; symbol stub for: _objc_release
0000000000227a5c	b	0x227a94
0000000000227a60	mov	x20, x0
0000000000227a64	ldrsb	w8, [sp, #0x2f]
0000000000227a68	tbz	w8, #0x1f, 0x227a7c
0000000000227a6c	ldr	x0, [sp, #0x18]
0000000000227a70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227a74	b	0x227a7c
0000000000227a78	mov	x20, x0
0000000000227a7c	ldrsb	w8, [sp, #0x17]
0000000000227a80	tbz	w8, #0x1f, 0x227a94
0000000000227a84	ldr	x0, [sp]
0000000000227a88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227a8c	b	0x227a94
0000000000227a90	mov	x20, x0
0000000000227a94	mov	x0, x19
0000000000227a98	bl	0x88970c ; symbol stub for: _objc_release
0000000000227a9c	b	0x227acc
0000000000227aa0	mov	x20, x0
0000000000227aa4	ldrsb	w8, [sp, #0x2f]
0000000000227aa8	tbz	w8, #0x1f, 0x227abc
0000000000227aac	ldr	x0, [sp, #0x18]
0000000000227ab0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227ab4	b	0x227abc
0000000000227ab8	mov	x20, x0
0000000000227abc	ldrsb	w8, [sp, #0x17]
0000000000227ac0	tbz	w8, #0x1f, 0x227acc
0000000000227ac4	ldr	x0, [sp]
0000000000227ac8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227acc	mov	x0, x20
0000000000227ad0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8String::UTF8String(__CFString const*)`

- **符号原名**：`__ZN10UTF8StringC2EPK10__CFString`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000002276cc	sub	sp, sp, #0x50
00000000002276d0	stp	x20, x19, [sp, #0x30]
00000000002276d4	stp	x29, x30, [sp, #0x40]
00000000002276d8	add	x29, sp, #0x40
00000000002276dc	mov	x20, x1
00000000002276e0	mov	x19, x0
00000000002276e4	bl	__ZN14UTF8StringBaseC2Ev
00000000002276e8	adrp	x8, 1947 ; 0x9c2000
00000000002276ec	add	x8, x8, #0xc80
00000000002276f0	str	x8, [x0]
00000000002276f4	add	x8, sp, #0x18
00000000002276f8	mov	x0, x20
00000000002276fc	bl	__Z24CFStringGetUnicodeStringPK10__CFString
0000000000227700	mov	x8, sp
0000000000227704	add	x1, sp, #0x18
0000000000227708	mov	x0, x19
000000000022770c	bl	__ZN14UTF8StringBase13UnicodeToUTF8ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
0000000000227710	add	x20, x19, #0x8
0000000000227714	ldrsb	w8, [x19, #0x1f]
0000000000227718	tbz	w8, #0x1f, 0x227724
000000000022771c	ldr	x0, [x20]
0000000000227720	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227724	ldr	q0, [sp]
0000000000227728	str	q0, [x20]
000000000022772c	ldr	x8, [sp, #0x10]
0000000000227730	str	x8, [x20, #0x10]
0000000000227734	ldrsb	w8, [sp, #0x2f]
0000000000227738	tbz	w8, #0x1f, 0x227744
000000000022773c	ldr	x0, [sp, #0x18]
0000000000227740	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000227744	mov	x0, x19
0000000000227748	ldp	x29, x30, [sp, #0x40]
000000000022774c	ldp	x20, x19, [sp, #0x30]
0000000000227750	add	sp, sp, #0x50
0000000000227754	ret
0000000000227758	mov	x20, x0
000000000022775c	ldrsb	w8, [sp, #0x2f]
0000000000227760	tbz	w8, #0x1f, 0x227774
0000000000227764	ldr	x0, [sp, #0x18]
0000000000227768	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022776c	b	0x227774
0000000000227770	mov	x20, x0
0000000000227774	mov	x0, x19
0000000000227778	bl	__ZN14UTF8StringBaseD2Ev
000000000022777c	mov	x0, x20
0000000000227780	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `UTF8String::UTF8String(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10UTF8StringC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000022760c	stp	x29, x30, [sp, #-0x10]!
0000000000227610	mov	x29, sp
0000000000227614	bl	__ZN14UTF8StringBaseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000227618	adrp	x8, 1947 ; 0x9c2000
000000000022761c	add	x8, x8, #0xc80
0000000000227620	str	x8, [x0]
0000000000227624	ldp	x29, x30, [sp], #0x10
0000000000227628	ret
```

### `UTF8String::UTF8String(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000022762c	stp	x29, x30, [sp, #-0x10]!
0000000000227630	mov	x29, sp
0000000000227634	bl	__ZN14UTF8StringBaseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000227638	adrp	x8, 1947 ; 0x9c2000
000000000022763c	add	x8, x8, #0xc80
0000000000227640	str	x8, [x0]
0000000000227644	ldp	x29, x30, [sp], #0x10
0000000000227648	ret
```

### `UTF8String::UTF8String(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)`

- **符号原名**：`__ZN10UTF8StringC2ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000022764c	stp	x29, x30, [sp, #-0x10]!
0000000000227650	mov	x29, sp
0000000000227654	bl	__ZN14UTF8StringBaseC2ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
0000000000227658	adrp	x8, 1947 ; 0x9c2000
000000000022765c	add	x8, x8, #0xc80
0000000000227660	str	x8, [x0]
0000000000227664	ldp	x29, x30, [sp], #0x10
0000000000227668	ret
```

### `UTF8String::UTF8String(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)`

- **符号原名**：`__ZN10UTF8StringC1ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000022766c	stp	x29, x30, [sp, #-0x10]!
0000000000227670	mov	x29, sp
0000000000227674	bl	__ZN14UTF8StringBaseC2ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
0000000000227678	adrp	x8, 1947 ; 0x9c2000
000000000022767c	add	x8, x8, #0xc80
0000000000227680	str	x8, [x0]
0000000000227684	ldp	x29, x30, [sp], #0x10
0000000000227688	ret
```

### `UTF8String::UTF8String(std::__1::basic_string<char32_t, std::__1::char_traits<char32_t>, std::__1::allocator<char32_t>> const&)`

- **符号原名**：`__ZN10UTF8StringC2ERKNSt3__112basic_stringIDiNS0_11char_traitsIDiEENS0_9allocatorIDiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000022768c	stp	x29, x30, [sp, #-0x10]!
0000000000227690	mov	x29, sp
0000000000227694	bl	__ZN14UTF8StringBaseC2ERKNSt3__112basic_stringIDiNS0_11char_traitsIDiEENS0_9allocatorIDiEEEE
0000000000227698	adrp	x8, 1947 ; 0x9c2000
000000000022769c	add	x8, x8, #0xc80
00000000002276a0	str	x8, [x0]
00000000002276a4	ldp	x29, x30, [sp], #0x10
00000000002276a8	ret
```

### `UTF8String::UTF8String(std::__1::basic_string<char32_t, std::__1::char_traits<char32_t>, std::__1::allocator<char32_t>> const&)`

- **符号原名**：`__ZN10UTF8StringC1ERKNSt3__112basic_stringIDiNS0_11char_traitsIDiEENS0_9allocatorIDiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000002276ac	stp	x29, x30, [sp, #-0x10]!
00000000002276b0	mov	x29, sp
00000000002276b4	bl	__ZN14UTF8StringBaseC2ERKNSt3__112basic_stringIDiNS0_11char_traitsIDiEENS0_9allocatorIDiEEEE
00000000002276b8	adrp	x8, 1947 ; 0x9c2000
00000000002276bc	add	x8, x8, #0xc80
00000000002276c0	str	x8, [x0]
00000000002276c4	ldp	x29, x30, [sp], #0x10
00000000002276c8	ret
```

### `UTF8String::~UTF8String()`

- **符号原名**：`__ZN10UTF8StringD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000227ad8	stp	x29, x30, [sp, #-0x10]!
0000000000227adc	mov	x29, sp
0000000000227ae0	bl	__ZN14UTF8StringBaseD2Ev
0000000000227ae4	ldp	x29, x30, [sp], #0x10
0000000000227ae8	b	0x889280 ; symbol stub for: __ZdlPv
```


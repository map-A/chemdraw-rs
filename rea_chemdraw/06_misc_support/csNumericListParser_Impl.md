# 类反汇编规范：`csNumericListParser_Impl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csNumericListParser_Impl::csNumericListParser_Impl(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)` | 1 | Trivial/Inline |
| `csNumericListParser_Impl::Next(int&, int&)` | 91 | Complex |
| `csNumericListParser_Impl::csNumericListParser_Impl(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)` | 45 | Complex |
| `csNumericListParser_Impl::ChangeToHex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csNumericListParser_Impl::Next(int&, int&)`

- **符号原名**：`__ZN24csNumericListParser_Impl4NextERiS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000005bad48	sub	sp, sp, #0x60
00000000005bad4c	stp	x24, x23, [sp, #0x20]
00000000005bad50	stp	x22, x21, [sp, #0x30]
00000000005bad54	stp	x20, x19, [sp, #0x40]
00000000005bad58	stp	x29, x30, [sp, #0x50]
00000000005bad5c	add	x29, sp, #0x50
00000000005bad60	mov	x20, x2
00000000005bad64	mov	x21, x1
00000000005bad68	mov	x19, x0
00000000005bad6c	stp	xzr, xzr, [sp, #0x8]
00000000005bad70	str	xzr, [sp, #0x18]
00000000005bad74	add	x22, x0, #0x8
00000000005bad78	add	x1, sp, #0x8
00000000005bad7c	add	x2, sp, #0x7
00000000005bad80	mov	x0, x22
00000000005bad84	mov	x3, #0x0
00000000005bad88	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000005bad8c	tbz	w0, #0x0, 0x5bae48
00000000005bad90	add	x23, sp, #0x8
00000000005bad94	add	x1, sp, #0x8
00000000005bad98	mov	x0, x19
00000000005bad9c	bl	__ZN24csNumericListParser_Impl11ChangeToHexERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005bada0	ldrsb	w8, [sp, #0x1f]
00000000005bada4	ldr	x9, [sp, #0x8]
00000000005bada8	cmp	w8, #0x0
00000000005badac	csel	x0, x9, x23, lt
00000000005badb0	ldrb	w2, [x19, #0xe0]
00000000005badb4	mov	x1, x21
00000000005badb8	mov	x3, #0x0
00000000005badbc	bl	__ZN2cs20ReadIntegerInAnyBaseEPKcRibPS1_
00000000005badc0	tbz	w0, #0x0, 0x5bae50
00000000005badc4	ldr	w8, [x21]
00000000005badc8	str	w8, [x20]
00000000005badcc	ldrb	w8, [sp, #0x7]
00000000005badd0	cmp	w8, #0x2d
00000000005badd4	b.ne	0x5bae68
00000000005badd8	add	x1, sp, #0x8
00000000005baddc	add	x2, sp, #0x7
00000000005bade0	mov	x0, x22
00000000005bade4	mov	x3, #0x0
00000000005bade8	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000005badec	tbz	w0, #0x0, 0x5bae60
00000000005badf0	ldrb	w8, [sp, #0x7]
00000000005badf4	cmp	w8, #0x2d
00000000005badf8	b.eq	0x5bae50
00000000005badfc	add	x22, sp, #0x8
00000000005bae00	add	x1, sp, #0x8
00000000005bae04	mov	x0, x19
00000000005bae08	bl	__ZN24csNumericListParser_Impl11ChangeToHexERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005bae0c	ldrsb	w8, [sp, #0x1f]
00000000005bae10	ldr	x9, [sp, #0x8]
00000000005bae14	cmp	w8, #0x0
00000000005bae18	csel	x0, x9, x22, lt
00000000005bae1c	ldrb	w2, [x19, #0xe0]
00000000005bae20	mov	x1, x20
00000000005bae24	mov	x3, #0x0
00000000005bae28	bl	__ZN2cs20ReadIntegerInAnyBaseEPKcRibPS1_
00000000005bae2c	tbz	w0, #0x0, 0x5bae50
00000000005bae30	ldr	w8, [x20]
00000000005bae34	ldr	w9, [x21]
00000000005bae38	mov	w20, #0x1
00000000005bae3c	cmp	w8, w9
00000000005bae40	b.ge	0x5bae6c
00000000005bae44	strb	w20, [x19]
00000000005bae48	mov	w20, #0x0
00000000005bae4c	b	0x5bae6c
00000000005bae50	mov	w20, #0x0
00000000005bae54	mov	w8, #0x1
00000000005bae58	strb	w8, [x19]
00000000005bae5c	b	0x5bae6c
00000000005bae60	mov	w8, #-0x1
00000000005bae64	str	w8, [x20]
00000000005bae68	mov	w20, #0x1
00000000005bae6c	ldrsb	w8, [sp, #0x1f]
00000000005bae70	tbz	w8, #0x1f, 0x5bae7c
00000000005bae74	ldr	x0, [sp, #0x8]
00000000005bae78	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bae7c	mov	x0, x20
00000000005bae80	ldp	x29, x30, [sp, #0x50]
00000000005bae84	ldp	x20, x19, [sp, #0x40]
00000000005bae88	ldp	x22, x21, [sp, #0x30]
00000000005bae8c	ldp	x24, x23, [sp, #0x20]
00000000005bae90	add	sp, sp, #0x60
00000000005bae94	ret
00000000005bae98	mov	x19, x0
00000000005bae9c	ldrsb	w8, [sp, #0x1f]
00000000005baea0	tbz	w8, #0x1f, 0x5baeac
00000000005baea4	ldr	x0, [sp, #0x8]
00000000005baea8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005baeac	mov	x0, x19
00000000005baeb0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csNumericListParser_Impl::csNumericListParser_Impl(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)`

- **符号原名**：`__ZN24csNumericListParser_ImplC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000005baec0	sub	sp, sp, #0x50
00000000005baec4	stp	x22, x21, [sp, #0x20]
00000000005baec8	stp	x20, x19, [sp, #0x30]
00000000005baecc	stp	x29, x30, [sp, #0x40]
00000000005baed0	add	x29, sp, #0x40
00000000005baed4	mov	x21, x3
00000000005baed8	mov	x22, x2
00000000005baedc	mov	x20, x0
00000000005baee0	strb	wzr, [x0]
00000000005baee4	add	x19, x0, #0x8
00000000005baee8	adrp	x2, 868 ; 0x91e000
00000000005baeec	add	x2, x2, #0x17c ; literal pool for: ", \t\015\n"
00000000005baef0	mov	x0, x19
00000000005baef4	mov	w3, #0x0
00000000005baef8	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000005baefc	strb	w22, [x20, #0xe0]
00000000005baf00	strb	w21, [x20, #0xe1]
00000000005baf04	adrp	x1, 889 ; 0x933000
00000000005baf08	add	x1, x1, #0xfa8 ; literal pool for: " -,"
00000000005baf0c	add	x0, sp, #0x8
00000000005baf10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005baf14	add	x1, sp, #0x8
00000000005baf18	mov	x0, x19
00000000005baf1c	bl	__ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000005baf20	ldrsb	w8, [sp, #0x1f]
00000000005baf24	tbz	w8, #0x1f, 0x5baf30
00000000005baf28	ldr	x0, [sp, #0x8]
00000000005baf2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005baf30	mov	x0, x20
00000000005baf34	ldp	x29, x30, [sp, #0x40]
00000000005baf38	ldp	x20, x19, [sp, #0x30]
00000000005baf3c	ldp	x22, x21, [sp, #0x20]
00000000005baf40	add	sp, sp, #0x50
00000000005baf44	ret
00000000005baf48	mov	x20, x0
00000000005baf4c	ldrsb	w8, [sp, #0x1f]
00000000005baf50	tbz	w8, #0x1f, 0x5baf64
00000000005baf54	ldr	x0, [sp, #0x8]
00000000005baf58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005baf5c	b	0x5baf64
00000000005baf60	mov	x20, x0
00000000005baf64	mov	x0, x19
00000000005baf68	bl	__ZN2cs11csTokenizerD2Ev
00000000005baf6c	mov	x0, x20
00000000005baf70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csNumericListParser_Impl::ChangeToHex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN24csNumericListParser_Impl11ChangeToHexERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000005baf74	ldrb	w8, [x0, #0xe1]
00000000005baf78	cbz	w8, 0x5bafc8
00000000005baf7c	ldrsb	w8, [x1, #0x17]
00000000005baf80	tbnz	w8, #0x1f, 0x5baf9c
00000000005baf84	cbz	w8, 0x5bafc8
00000000005baf88	ldrb	w8, [x1]
00000000005baf8c	cmp	w8, #0x30
00000000005baf90	b.ne	0x5bafcc
00000000005baf94	ldrb	w8, [x1, #0x1]
00000000005baf98	b	0x5bafb8
00000000005baf9c	ldr	x8, [x1, #0x8]
00000000005bafa0	cbz	x8, 0x5bafc8
00000000005bafa4	ldr	x8, [x1]
00000000005bafa8	ldrb	w9, [x8]
00000000005bafac	cmp	w9, #0x30
00000000005bafb0	b.ne	0x5bafcc
00000000005bafb4	ldrb	w8, [x8, #0x1]
00000000005bafb8	cmp	w8, #0x78
00000000005bafbc	b.eq	0x5bafc8
00000000005bafc0	cmp	w8, #0x58
00000000005bafc4	b.ne	0x5bafcc
00000000005bafc8	ret
00000000005bafcc	adrp	x2, 877 ; 0x927000
00000000005bafd0	add	x2, x2, #0xa6b ; literal pool for: "0x"
00000000005bafd4	mov	x0, x1
00000000005bafd8	mov	x1, #0x0
00000000005bafdc	b	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
```


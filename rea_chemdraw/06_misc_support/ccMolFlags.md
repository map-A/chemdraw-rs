# 类反汇编规范：`ccMolFlags`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccMolFlags::ccMolFlags()` | 2 | Trivial/Inline |
| `ccMolFlags::ccMolFlags()` | 2 | Trivial/Inline |
| `ccMolFlags::ccMolFlags(unsigned int)` | 2 | Trivial/Inline |
| `ccMolFlags::ccMolFlags(unsigned int)` | 2 | Trivial/Inline |
| `ccMolFlags::ccMolFlags(ccMolFlags const&)` | 3 | Trivial/Inline |
| `ccMolFlags::ccMolFlags(ccMolFlags const&)` | 3 | Trivial/Inline |
| `ccMolFlags::ccMolFlags(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 64 | Complex |
| `ccMolFlags::ccMolFlags(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 1 | Trivial/Inline |
| `ccMolFlags::Text() const` | 44 | Complex |
| `ccMolFlags::ClearDerivedFlags()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccMolFlags::ccMolFlags(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN10ccMolFlagsC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000005abc94	sub	sp, sp, #0x60
00000000005abc98	stp	x22, x21, [sp, #0x30]
00000000005abc9c	stp	x20, x19, [sp, #0x40]
00000000005abca0	stp	x29, x30, [sp, #0x50]
00000000005abca4	add	x29, sp, #0x50
00000000005abca8	mov	x20, x2
00000000005abcac	mov	x21, x1
00000000005abcb0	mov	x19, x0
00000000005abcb4	str	wzr, [x0]
00000000005abcb8	ldrsb	w8, [x1, #0x17]
00000000005abcbc	ldr	x9, [x1]
00000000005abcc0	cmp	w8, #0x0
00000000005abcc4	csel	x1, x9, x1, lt
00000000005abcc8	adrp	x0, 1093 ; 0x9f0000
00000000005abccc	add	x0, x0, #0xb18
00000000005abcd0	mov	x2, x19
00000000005abcd4	mov	w3, #0x0
00000000005abcd8	mov	w4, #0x2
00000000005abcdc	mov	x5, #0x0
00000000005abce0	mov	x6, #0x0
00000000005abce4	bl	__ZNK2cs19csCodeNamesMapFlags14LookUpTextListEPKcRjNS_11csMatchCaseEmS2_PNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
00000000005abce8	tbnz	w0, #0x0, 0x5abd48
00000000005abcec	adrp	x0, 904 ; 0x933000
00000000005abcf0	add	x0, x0, #0xb9e ; literal pool for: "Unrecognized: "
00000000005abcf4	mov	x22, sp
00000000005abcf8	mov	x8, sp
00000000005abcfc	mov	x1, x21
00000000005abd00	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000005abd04	ldrsb	w8, [sp, #0x17]
00000000005abd08	ldr	x9, [sp]
00000000005abd0c	cmp	w8, #0x0
00000000005abd10	csel	x1, x9, x22, lt
00000000005abd14	add	x0, sp, #0x18
00000000005abd18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005abd1c	add	x1, sp, #0x18
00000000005abd20	mov	x0, x20
00000000005abd24	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000005abd28	ldrsb	w8, [sp, #0x2f]
00000000005abd2c	tbz	w8, #0x1f, 0x5abd38
00000000005abd30	ldr	x0, [sp, #0x18]
00000000005abd34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abd38	ldrsb	w8, [sp, #0x17]
00000000005abd3c	tbz	w8, #0x1f, 0x5abd48
00000000005abd40	ldr	x0, [sp]
00000000005abd44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abd48	mov	x0, x19
00000000005abd4c	ldp	x29, x30, [sp, #0x50]
00000000005abd50	ldp	x20, x19, [sp, #0x40]
00000000005abd54	ldp	x22, x21, [sp, #0x30]
00000000005abd58	add	sp, sp, #0x60
00000000005abd5c	ret
00000000005abd60	mov	x19, x0
00000000005abd64	ldrsb	w8, [sp, #0x2f]
00000000005abd68	tbz	w8, #0x1f, 0x5abd7c
00000000005abd6c	ldr	x0, [sp, #0x18]
00000000005abd70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abd74	b	0x5abd7c
00000000005abd78	mov	x19, x0
00000000005abd7c	ldrsb	w8, [sp, #0x17]
00000000005abd80	tbz	w8, #0x1f, 0x5abd8c
00000000005abd84	ldr	x0, [sp]
00000000005abd88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abd8c	mov	x0, x19
00000000005abd90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolFlags::Text() const`

- **符号原名**：`__ZNK10ccMolFlags4TextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000005abd98	sub	sp, sp, #0x30
00000000005abd9c	stp	x20, x19, [sp, #0x10]
00000000005abda0	stp	x29, x30, [sp, #0x20]
00000000005abda4	add	x29, sp, #0x20
00000000005abda8	mov	x20, x0
00000000005abdac	mov	x19, x8
00000000005abdb0	ldr	w8, [x0]
00000000005abdb4	and	w8, w8, #0xfffff3ff
00000000005abdb8	str	w8, [sp, #0x8]
00000000005abdbc	adrp	x0, 1093 ; 0x9f0000
00000000005abdc0	add	x0, x0, #0xb18
00000000005abdc4	add	x1, sp, #0x8
00000000005abdc8	mov	x8, x19
00000000005abdcc	mov	x2, #0x0
00000000005abdd0	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
00000000005abdd4	ldrb	w8, [x19, #0x17]
00000000005abdd8	sxtb	w9, w8
00000000005abddc	ldr	x10, [x19, #0x8]
00000000005abde0	cmp	w9, #0x0
00000000005abde4	csel	x8, x10, x8, lt
00000000005abde8	cbz	x8, 0x5abdf8
00000000005abdec	mov	x0, x19
00000000005abdf0	mov	w1, #0x2c
00000000005abdf4	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000005abdf8	ldr	w8, [x20]
00000000005abdfc	ubfx	x8, x8, #10, #2
00000000005abe00	cmp	w8, #0x3
00000000005abe04	b.eq	0x5abe1c
00000000005abe08	adrp	x9, 1057 ; 0x9cc000
00000000005abe0c	add	x9, x9, #0xcd0
00000000005abe10	ldr	x1, [x9, x8, lsl #3]
00000000005abe14	mov	x0, x19
00000000005abe18	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005abe1c	ldp	x29, x30, [sp, #0x20]
00000000005abe20	ldp	x20, x19, [sp, #0x10]
00000000005abe24	add	sp, sp, #0x30
00000000005abe28	ret
00000000005abe2c	mov	x20, x0
00000000005abe30	ldrsb	w8, [x19, #0x17]
00000000005abe34	tbz	w8, #0x1f, 0x5abe40
00000000005abe38	ldr	x0, [x19]
00000000005abe3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005abe40	mov	x0, x20
00000000005abe44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolFlags::ClearDerivedFlags()`

- **符号原名**：`__ZN10ccMolFlags17ClearDerivedFlagsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005abe48	ldr	w8, [x0]
00000000005abe4c	mov	w9, #0x3dbc
00000000005abe50	and	w8, w8, w9
00000000005abe54	str	w8, [x0]
00000000005abe58	ret
```


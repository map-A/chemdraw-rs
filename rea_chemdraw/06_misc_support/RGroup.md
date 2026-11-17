# 类反汇编规范：`RGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RGroup::~RGroup()` | 23 | Medium |
| `RGroup::RGroup(int, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 46 | Complex |
| `RGroup::RGroup(RGroup const&)` | 62 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RGroup::RGroup(RGroup const&)`

- **符号原名**：`__ZN6RGroupC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
0000000000552b38	sub	sp, sp, #0x40
0000000000552b3c	stp	x22, x21, [sp, #0x10]
0000000000552b40	stp	x20, x19, [sp, #0x20]
0000000000552b44	stp	x29, x30, [sp, #0x30]
0000000000552b48	add	x29, sp, #0x30
0000000000552b4c	mov	x20, x1
0000000000552b50	mov	x19, x0
0000000000552b54	bl	__ZN5ccSetC1ERKS_
0000000000552b58	ldr	w8, [x20, #0x58]
0000000000552b5c	str	w8, [x0, #0x58]
0000000000552b60	add	x0, x0, #0x60
0000000000552b64	ldrsb	w8, [x20, #0x77]
0000000000552b68	tbnz	w8, #0x1f, 0x552b84
0000000000552b6c	add	x8, x20, #0x60
0000000000552b70	ldr	q0, [x8]
0000000000552b74	ldr	x8, [x8, #0x10]
0000000000552b78	str	x8, [x0, #0x10]
0000000000552b7c	str	q0, [x0]
0000000000552b80	b	0x552b8c
0000000000552b84	ldp	x1, x2, [x20, #0x60]
0000000000552b88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000552b8c	ldr	w8, [x20, #0x78]
0000000000552b90	str	w8, [x19, #0x78]
0000000000552b94	ldur	x8, [x20, #0x7c]
0000000000552b98	mov	x21, x19
0000000000552b9c	str	xzr, [x21, #0x88]!
0000000000552ba0	stur	x8, [x21, #-0xc]
0000000000552ba4	stp	xzr, xzr, [x21, #0x8]
0000000000552ba8	ldp	x1, x2, [x20, #0x88]
0000000000552bac	sub	x8, x2, x1
0000000000552bb0	asr	x3, x8, #5
0000000000552bb4	mov	x0, x21
0000000000552bb8	bl	__ZNSt3__16vectorI17FingerprintFamilyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000552bbc	mov	x0, x19
0000000000552bc0	str	xzr, [x0, #0xa0]!
0000000000552bc4	stp	xzr, xzr, [x0, #0x8]
0000000000552bc8	ldp	x1, x2, [x20, #0xa0]
0000000000552bcc	sub	x8, x2, x1
0000000000552bd0	asr	x3, x8, #2
0000000000552bd4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000552bd8	ldr	w8, [x20, #0xb8]
0000000000552bdc	str	w8, [x19, #0xb8]
0000000000552be0	mov	x0, x19
0000000000552be4	ldp	x29, x30, [sp, #0x30]
0000000000552be8	ldp	x20, x19, [sp, #0x20]
0000000000552bec	ldp	x22, x21, [sp, #0x10]
0000000000552bf0	add	sp, sp, #0x40
0000000000552bf4	ret
0000000000552bf8	mov	x20, x0
0000000000552bfc	mov	x0, x19
0000000000552c00	bl	__ZN5ccSetD1Ev
0000000000552c04	b	0x552c28
0000000000552c08	mov	x20, x0
0000000000552c0c	str	x21, [sp, #0x8]
0000000000552c10	add	x0, sp, #0x8
0000000000552c14	bl	__ZNSt3__16vectorI17FingerprintFamilyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000552c18	b	0x552c20
0000000000552c1c	mov	x20, x0
0000000000552c20	mov	x0, x19
0000000000552c24	bl	__ZN11RGroup_CoreD2Ev
0000000000552c28	mov	x0, x20
0000000000552c2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `RGroup::RGroup(int, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN6RGroupC2EiiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
0000000000551818	sub	sp, sp, #0xa0
000000000055181c	stp	x24, x23, [sp, #0x60]
0000000000551820	stp	x22, x21, [sp, #0x70]
0000000000551824	stp	x20, x19, [sp, #0x80]
0000000000551828	stp	x29, x30, [sp, #0x90]
000000000055182c	add	x29, sp, #0x90
0000000000551830	mov	x21, x4
0000000000551834	mov	x22, x3
0000000000551838	mov	x23, x2
000000000055183c	mov	x20, x1
0000000000551840	mov	x19, x0
0000000000551844	add	x8, sp, #0x8
0000000000551848	mov	x0, x1
000000000055184c	bl	__Z9ccMakeSeti
0000000000551850	add	x1, sp, #0x8
0000000000551854	mov	x0, x19
0000000000551858	mov	x2, x23
000000000055185c	mov	x3, x22
0000000000551860	mov	x4, x21
0000000000551864	bl	__ZN11RGroup_CoreC2ERK5ccSetiRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEi
0000000000551868	add	x0, sp, #0x8
000000000055186c	bl	__ZN5ccSetD1Ev
0000000000551870	strb	wzr, [x19, #0x7c]
0000000000551874	str	w20, [x19, #0x80]
0000000000551878	add	x0, x19, #0x88
000000000055187c	mov	w1, #0x4
0000000000551880	bl	__ZNSt3__16vectorI17FingerprintFamilyNS_9allocatorIS1_EEEC2Em
0000000000551884	stp	xzr, xzr, [x19, #0xa0]
0000000000551888	str	wzr, [x19, #0xb8]
000000000055188c	str	xzr, [x19, #0xb0]
0000000000551890	mov	x0, x19
0000000000551894	ldp	x29, x30, [sp, #0x90]
0000000000551898	ldp	x20, x19, [sp, #0x80]
000000000055189c	ldp	x22, x21, [sp, #0x70]
00000000005518a0	ldp	x24, x23, [sp, #0x60]
00000000005518a4	add	sp, sp, #0xa0
00000000005518a8	ret
00000000005518ac	mov	x20, x0
00000000005518b0	mov	x0, x19
00000000005518b4	bl	__ZN11RGroup_CoreD2Ev
00000000005518b8	b	0x5518c8
00000000005518bc	mov	x20, x0
00000000005518c0	add	x0, sp, #0x8
00000000005518c4	bl	__ZN5ccSetD1Ev
00000000005518c8	mov	x0, x20
00000000005518cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `RGroup::~RGroup()`

- **符号原名**：`__ZN6RGroupD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000054fa9c	sub	sp, sp, #0x30
000000000054faa0	stp	x20, x19, [sp, #0x10]
000000000054faa4	stp	x29, x30, [sp, #0x20]
000000000054faa8	add	x29, sp, #0x20
000000000054faac	mov	x19, x0
000000000054fab0	ldr	x0, [x0, #0xa0]
000000000054fab4	cbz	x0, 0x54fac0
000000000054fab8	str	x0, [x19, #0xa8]
000000000054fabc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054fac0	add	x8, x19, #0x88
000000000054fac4	str	x8, [sp, #0x8]
000000000054fac8	add	x0, sp, #0x8
000000000054facc	bl	__ZNSt3__16vectorI17FingerprintFamilyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000054fad0	ldrsb	w8, [x19, #0x77]
000000000054fad4	tbz	w8, #0x1f, 0x54fae0
000000000054fad8	ldr	x0, [x19, #0x60]
000000000054fadc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054fae0	mov	x0, x19
000000000054fae4	bl	__ZN5ccSetD1Ev
000000000054fae8	ldp	x29, x30, [sp, #0x20]
000000000054faec	ldp	x20, x19, [sp, #0x10]
000000000054faf0	add	sp, sp, #0x30
000000000054faf4	ret
```


# 类反汇编规范：`GenericLabel`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GenericLabel::GetName() const` | 1 | Trivial/Inline |
| `GenericLabel::SetName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `GenericLabel::GetDescription() const` | 2 | Trivial/Inline |
| `GenericLabel::SetDescription(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `GenericLabel::GetGroup() const` | 2 | Trivial/Inline |
| `GenericLabel::SetGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `GenericLabel::ApplyToAtom(CDAtom&) const` | 65 | Complex |
| `GenericLabel::IsAppliedToAtom(CDAtom const&) const` | 106 | Complex |
| `GenericLabel::~GenericLabel()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GenericLabel::IsAppliedToAtom(CDAtom const&) const`

- **符号原名**：`__ZNK12GenericLabel15IsAppliedToAtomERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
00000000000a22c4	sub	sp, sp, #0xa0
00000000000a22c8	stp	x22, x21, [sp, #0x70]
00000000000a22cc	stp	x20, x19, [sp, #0x80]
00000000000a22d0	stp	x29, x30, [sp, #0x90]
00000000000a22d4	add	x29, sp, #0x90
00000000000a22d8	mov	x20, x1
00000000000a22dc	mov	x19, x0
00000000000a22e0	mov	x0, x1
00000000000a22e4	bl	__ZNK6CDAtom9IsLabeledEv
00000000000a22e8	cbz	w0, 0xa2324
00000000000a22ec	ldr	x20, [x20, #0xf8]
00000000000a22f0	ldrsb	w8, [x20, #0x107]
00000000000a22f4	tbnz	w8, #0x1f, 0xa231c
00000000000a22f8	and	x8, x8, #0xff
00000000000a22fc	cbz	x8, 0xa2324
00000000000a2300	ldrsb	w8, [x19, #0x17]
00000000000a2304	tbnz	w8, #0x1f, 0xa232c
00000000000a2308	ldr	q0, [x19]
00000000000a230c	str	q0, [sp, #0x20]
00000000000a2310	ldr	x8, [x19, #0x10]
00000000000a2314	str	x8, [sp, #0x30]
00000000000a2318	b	0xa2338
00000000000a231c	ldr	x8, [x20, #0xf8]
00000000000a2320	cbnz	x8, 0xa2300
00000000000a2324	mov	w19, #0x0
00000000000a2328	b	0xa241c
00000000000a232c	ldp	x1, x2, [x19]
00000000000a2330	add	x0, sp, #0x20
00000000000a2334	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a2338	ldr	x1, [x20, #0x108]
00000000000a233c	add	x8, sp, #0x40
00000000000a2340	add	x0, sp, #0x20
00000000000a2344	bl	__ZN12_GLOBAL__N_125GetStyledGenericLabelTextENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000000a2348	ldrsb	w8, [sp, #0x37]
00000000000a234c	tbz	w8, #0x1f, 0xa2358
00000000000a2350	ldr	x0, [sp, #0x20]
00000000000a2354	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2358	add	x8, sp, #0x8
00000000000a235c	add	x0, sp, #0x40
00000000000a2360	bl	__ZNK17StyledCaptionText7GetTextEv
00000000000a2364	ldrb	w9, [x20, #0x107]
00000000000a2368	sxtb	w8, w9
00000000000a236c	ldr	x10, [x20, #0xf8]
00000000000a2370	cmp	w8, #0x0
00000000000a2374	csel	x2, x10, x9, lt
00000000000a2378	ldrb	w8, [sp, #0x1f]
00000000000a237c	sxtb	w21, w8
00000000000a2380	ldr	x10, [sp, #0x10]
00000000000a2384	cmp	w21, #0x0
00000000000a2388	csel	x8, x10, x8, lt
00000000000a238c	cmp	x2, x8
00000000000a2390	b.ne	0xa23d4
00000000000a2394	add	x8, x20, #0xf0
00000000000a2398	ldr	x10, [sp, #0x8]
00000000000a239c	cmp	w21, #0x0
00000000000a23a0	add	x11, sp, #0x8
00000000000a23a4	csel	x1, x10, x11, lt
00000000000a23a8	tbnz	w9, #0x7, 0xa23e0
00000000000a23ac	cbz	x2, 0xa2434
00000000000a23b0	sub	x9, x9, #0x1
00000000000a23b4	ldrb	w10, [x8], #0x1
00000000000a23b8	ldrb	w11, [x1], #0x1
00000000000a23bc	cmp	w10, w11
00000000000a23c0	cset	w19, eq
00000000000a23c4	ccmp	x9, #0x0, #0x4, eq
00000000000a23c8	sub	x9, x9, #0x1
00000000000a23cc	b.ne	0xa23b4
00000000000a23d0	b	0xa23f0
00000000000a23d4	mov	w19, #0x0
00000000000a23d8	tbz	w21, #0x1f, 0xa23fc
00000000000a23dc	b	0xa23f4
00000000000a23e0	ldr	x0, [x8]
00000000000a23e4	bl	0x575e84 ; symbol stub for: _memcmp
00000000000a23e8	cmp	w0, #0x0
00000000000a23ec	cset	w19, eq
00000000000a23f0	tbz	w21, #0x1f, 0xa23fc
00000000000a23f4	ldr	x0, [sp, #0x8]
00000000000a23f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a23fc	ldr	x0, [sp, #0x58]
00000000000a2400	cbz	x0, 0xa240c
00000000000a2404	str	x0, [sp, #0x60]
00000000000a2408	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a240c	ldrsb	w8, [sp, #0x57]
00000000000a2410	tbz	w8, #0x1f, 0xa241c
00000000000a2414	ldr	x0, [sp, #0x40]
00000000000a2418	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a241c	mov	x0, x19
00000000000a2420	ldp	x29, x30, [sp, #0x90]
00000000000a2424	ldp	x20, x19, [sp, #0x80]
00000000000a2428	ldp	x22, x21, [sp, #0x70]
00000000000a242c	add	sp, sp, #0xa0
00000000000a2430	ret
00000000000a2434	mov	w19, #0x1
00000000000a2438	tbz	w21, #0x1f, 0xa23fc
00000000000a243c	b	0xa23f4
00000000000a2440	mov	x19, x0
00000000000a2444	add	x0, sp, #0x40
00000000000a2448	bl	__ZN17StyledCaptionTextD1Ev
00000000000a244c	b	0xa2464
00000000000a2450	mov	x19, x0
00000000000a2454	ldrsb	w8, [sp, #0x37]
00000000000a2458	tbz	w8, #0x1f, 0xa2464
00000000000a245c	ldr	x0, [sp, #0x20]
00000000000a2460	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2464	mov	x0, x19
00000000000a2468	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GenericLabel::ApplyToAtom(CDAtom&) const`

- **符号原名**：`__ZNK12GenericLabel11ApplyToAtomER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000000a2008	sub	sp, sp, #0x80
00000000000a200c	stp	x22, x21, [sp, #0x50]
00000000000a2010	stp	x20, x19, [sp, #0x60]
00000000000a2014	stp	x29, x30, [sp, #0x70]
00000000000a2018	add	x29, sp, #0x70
00000000000a201c	mov	x19, x1
00000000000a2020	mov	x21, x0
00000000000a2024	ldr	x0, [x1, #0xf8]
00000000000a2028	cbz	x0, 0xa2038
00000000000a202c	ldr	x8, [x0]
00000000000a2030	ldr	x8, [x8, #0x270]
00000000000a2034	blr	x8
00000000000a2038	mov	x0, x19
00000000000a203c	mov	x1, #0x0
00000000000a2040	bl	__ZN6CDAtom9MakeLabelEPK6CDText
00000000000a2044	mov	x20, x0
00000000000a2048	ldrsb	w8, [x21, #0x17]
00000000000a204c	tbnz	w8, #0x1f, 0xa2064
00000000000a2050	ldr	q0, [x21]
00000000000a2054	str	q0, [sp]
00000000000a2058	ldr	x8, [x21, #0x10]
00000000000a205c	str	x8, [sp, #0x10]
00000000000a2060	b	0xa2070
00000000000a2064	ldp	x1, x2, [x21]
00000000000a2068	mov	x0, sp
00000000000a206c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a2070	ldr	x1, [x20, #0x108]
00000000000a2074	add	x8, sp, #0x20
00000000000a2078	mov	x0, sp
00000000000a207c	bl	__ZN12_GLOBAL__N_125GetStyledGenericLabelTextENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000000a2080	ldr	x8, [x20]
00000000000a2084	ldr	x8, [x8, #0x488]
00000000000a2088	add	x1, sp, #0x20
00000000000a208c	mov	x0, x20
00000000000a2090	blr	x8
00000000000a2094	ldr	x0, [sp, #0x38]
00000000000a2098	cbz	x0, 0xa20a4
00000000000a209c	str	x0, [sp, #0x40]
00000000000a20a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a20a4	ldrsb	w8, [sp, #0x37]
00000000000a20a8	tbz	w8, #0x1f, 0xa20b4
00000000000a20ac	ldr	x0, [sp, #0x20]
00000000000a20b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a20b4	ldrsb	w8, [sp, #0x17]
00000000000a20b8	tbz	w8, #0x1f, 0xa20c4
00000000000a20bc	ldr	x0, [sp]
00000000000a20c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a20c4	mov	x0, x19
00000000000a20c8	bl	__ZN6CDAtom8ModifiedEv
00000000000a20cc	ldp	x29, x30, [sp, #0x70]
00000000000a20d0	ldp	x20, x19, [sp, #0x60]
00000000000a20d4	ldp	x22, x21, [sp, #0x50]
00000000000a20d8	add	sp, sp, #0x80
00000000000a20dc	ret
00000000000a20e0	mov	x19, x0
00000000000a20e4	add	x0, sp, #0x20
00000000000a20e8	bl	__ZN17StyledCaptionTextD1Ev
00000000000a20ec	b	0xa20f4
00000000000a20f0	mov	x19, x0
00000000000a20f4	ldrsb	w8, [sp, #0x17]
00000000000a20f8	tbz	w8, #0x1f, 0xa2104
00000000000a20fc	ldr	x0, [sp]
00000000000a2100	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2104	mov	x0, x19
00000000000a2108	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GenericLabel::~GenericLabel()`

- **符号原名**：`__ZN12GenericLabelD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000020eee8	stp	x20, x19, [sp, #-0x20]!
000000000020eeec	stp	x29, x30, [sp, #0x10]
000000000020eef0	add	x29, sp, #0x10
000000000020eef4	mov	x19, x0
000000000020eef8	ldrsb	w8, [x0, #0x47]
000000000020eefc	tbz	w8, #0x1f, 0x20ef08
000000000020ef00	ldr	x0, [x19, #0x30]
000000000020ef04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020ef08	ldrsb	w8, [x19, #0x2f]
000000000020ef0c	tbz	w8, #0x1f, 0x20ef18
000000000020ef10	ldr	x0, [x19, #0x18]
000000000020ef14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020ef18	ldrsb	w8, [x19, #0x17]
000000000020ef1c	tbz	w8, #0x1f, 0x20ef28
000000000020ef20	ldr	x0, [x19]
000000000020ef24	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020ef28	mov	x0, x19
000000000020ef2c	ldp	x29, x30, [sp, #0x10]
000000000020ef30	ldp	x20, x19, [sp], #0x20
000000000020ef34	ret
```


# 类反汇编规范：`NumericScale`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NumericScale::GetName() const` | 11 | Medium |
| `NumericScale::ShowAtBothSides()` | 2 | Trivial/Inline |
| `NumericScale::HasUnit()` | 2 | Trivial/Inline |
| `NumericScale::NumericScale(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 27 | Medium |
| `NumericScale::SetRange(double, double)` | 2 | Trivial/Inline |
| `NumericScale::GetLogRange(double&, double&) const` | 24 | Medium |
| `NumericScale::GetFormatString(int) const` | 58 | Complex |
| `NumericScale::~NumericScale()` | 1 | Trivial/Inline |
| `NumericScale::~NumericScale()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NumericScale::GetFormatString(int) const`

- **符号原名**：`__ZNK12NumericScale15GetFormatStringEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000003b9f78	sub	sp, sp, #0x140
00000000003b9f7c	stp	x22, x21, [sp, #0x110]
00000000003b9f80	stp	x20, x19, [sp, #0x120]
00000000003b9f84	stp	x29, x30, [sp, #0x130]
00000000003b9f88	add	x29, sp, #0x130
00000000003b9f8c	mov	x20, x1
00000000003b9f90	mov	x19, x8
00000000003b9f94	add	x0, sp, #0x8
00000000003b9f98	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003b9f9c	adrp	x1, 632 ; 0x631000
00000000003b9fa0	add	x1, x1, #0xf14 ; literal pool for: "%."
00000000003b9fa4	add	x0, sp, #0x8
00000000003b9fa8	mov	w2, #0x2
00000000003b9fac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b9fb0	mov	x1, x20
00000000003b9fb4	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000003b9fb8	adrp	x1, 612 ; 0x61d000
00000000003b9fbc	add	x1, x1, #0x2c4 ; literal pool for: "f"
00000000003b9fc0	mov	w2, #0x1
00000000003b9fc4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003b9fc8	add	x21, sp, #0x8
00000000003b9fcc	add	x20, x21, #0x8
00000000003b9fd0	mov	x8, x19
00000000003b9fd4	mov	x0, x20
00000000003b9fd8	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003b9fdc	adrp	x19, 705 ; 0x67a000
00000000003b9fe0	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003b9fe4	ldr	x8, [x19]
00000000003b9fe8	str	x8, [sp, #0x8]
00000000003b9fec	ldr	x9, [x19, #0x18]
00000000003b9ff0	ldur	x8, [x8, #-0x18]
00000000003b9ff4	str	x9, [x21, x8]
00000000003b9ff8	adrp	x8, 705 ; 0x67a000
00000000003b9ffc	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003ba000	add	x8, x8, #0x10
00000000003ba004	str	x8, [sp, #0x10]
00000000003ba008	ldrsb	w8, [sp, #0x67]
00000000003ba00c	tbz	w8, #0x1f, 0x3ba018
00000000003ba010	ldr	x0, [sp, #0x50]
00000000003ba014	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ba018	mov	x0, x20
00000000003ba01c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003ba020	add	x1, x19, #0x8
00000000003ba024	add	x19, sp, #0x8
00000000003ba028	add	x0, sp, #0x8
00000000003ba02c	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003ba030	add	x0, x19, #0x70
00000000003ba034	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003ba038	ldp	x29, x30, [sp, #0x130]
00000000003ba03c	ldp	x20, x19, [sp, #0x120]
00000000003ba040	ldp	x22, x21, [sp, #0x110]
00000000003ba044	add	sp, sp, #0x140
00000000003ba048	ret
00000000003ba04c	mov	x19, x0
00000000003ba050	add	x0, sp, #0x8
00000000003ba054	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003ba058	mov	x0, x19
00000000003ba05c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NumericScale::NumericScale(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN12NumericScaleC2ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003b9ea4	stp	x20, x19, [sp, #-0x20]!
00000000003b9ea8	stp	x29, x30, [sp, #0x10]
00000000003b9eac	add	x29, sp, #0x10
00000000003b9eb0	mov	x19, x0
00000000003b9eb4	adrp	x8, 746 ; 0x6a3000
00000000003b9eb8	add	x8, x8, #0xe18
00000000003b9ebc	str	x8, [x0], #0x8
00000000003b9ec0	ldrsb	w8, [x1, #0x17]
00000000003b9ec4	tbnz	w8, #0x1f, 0x3b9edc
00000000003b9ec8	ldr	q0, [x1]
00000000003b9ecc	ldr	x8, [x1, #0x10]
00000000003b9ed0	str	x8, [x0, #0x10]
00000000003b9ed4	str	q0, [x0]
00000000003b9ed8	b	0x3b9ee8
00000000003b9edc	ldp	x8, x2, [x1]
00000000003b9ee0	mov	x1, x8
00000000003b9ee4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003b9ee8	adrp	x8, 479 ; 0x598000
00000000003b9eec	ldr	q0, [x8, #0x9c0]
00000000003b9ef0	str	q0, [x19, #0x20]
00000000003b9ef4	stp	xzr, xzr, [x19, #0x30]
00000000003b9ef8	mov	w8, #0x1
00000000003b9efc	strb	w8, [x19, #0x40]
00000000003b9f00	mov	x0, x19
00000000003b9f04	ldp	x29, x30, [sp, #0x10]
00000000003b9f08	ldp	x20, x19, [sp], #0x20
00000000003b9f0c	ret
```

### `NumericScale::GetLogRange(double&, double&) const`

- **符号原名**：`__ZNK12NumericScale11GetLogRangeERdS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003b9f18	stp	x22, x21, [sp, #-0x30]!
00000000003b9f1c	stp	x20, x19, [sp, #0x10]
00000000003b9f20	stp	x29, x30, [sp, #0x20]
00000000003b9f24	add	x29, sp, #0x20
00000000003b9f28	mov	x19, x2
00000000003b9f2c	mov	x20, x0
00000000003b9f30	str	xzr, [x1]
00000000003b9f34	mov	x8, #0x4014000000000000
00000000003b9f38	str	x8, [x2]
00000000003b9f3c	ldr	d0, [x0, #0x20]
00000000003b9f40	fcmp	d0, #0.0
00000000003b9f44	b.le	0x3b9f54
00000000003b9f48	mov	x21, x1
00000000003b9f4c	bl	0x575e48 ; symbol stub for: _log10
00000000003b9f50	str	d0, [x21]
00000000003b9f54	ldr	d0, [x20, #0x28]
00000000003b9f58	fcmp	d0, #0.0
00000000003b9f5c	b.le	0x3b9f68
00000000003b9f60	bl	0x575e48 ; symbol stub for: _log10
00000000003b9f64	str	d0, [x19]
00000000003b9f68	ldp	x29, x30, [sp, #0x20]
00000000003b9f6c	ldp	x20, x19, [sp, #0x10]
00000000003b9f70	ldp	x22, x21, [sp], #0x30
00000000003b9f74	ret
```

### `NumericScale::GetName() const`

- **符号原名**：`__ZNK12NumericScale7GetNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000001fb83c	ldrsb	w9, [x0, #0x1f]
00000000001fb840	tbnz	w9, #0x1f, 0x1fb85c
00000000001fb844	add	x9, x0, #0x8
00000000001fb848	ldr	q0, [x9]
00000000001fb84c	str	q0, [x8]
00000000001fb850	ldr	x9, [x9, #0x10]
00000000001fb854	str	x9, [x8, #0x10]
00000000001fb858	ret
00000000001fb85c	ldp	x1, x2, [x0, #0x8]
00000000001fb860	mov	x0, x8
00000000001fb864	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```


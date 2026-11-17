# 类反汇编规范：`CDObjectDescription`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDObjectDescription::~CDObjectDescription()` | 25 | Medium |
| `CDObjectDescription::GetTextOnlyLines() const` | 10 | Medium |
| `CDObjectDescription::AddTextOnlyLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 5 | Medium |
| `CDObjectDescription::HasFormattedDescription() const` | 88 | Complex |
| `CDObjectDescription::GetTitle() const` | 11 | Medium |
| `CDObjectDescription::GetPreviewCDXML() const` | 11 | Medium |
| `CDObjectDescription::GetDataLines() const` | 10 | Medium |
| `CDObjectDescription::SetTitle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `CDObjectDescription::SetPreviewCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `CDObjectDescription::AddDataLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDObjectDescription::HasFormattedDescription() const`

- **符号原名**：`__ZNK19CDObjectDescription23HasFormattedDescriptionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
0000000000193e98	sub	sp, sp, #0x80
0000000000193e9c	stp	x20, x19, [sp, #0x60]
0000000000193ea0	stp	x29, x30, [sp, #0x70]
0000000000193ea4	add	x29, sp, #0x70
0000000000193ea8	mov	x19, x0
0000000000193eac	ldrsb	w8, [x0, #0x2f]
0000000000193eb0	tbnz	w8, #0x1f, 0x193ecc
0000000000193eb4	add	x8, x19, #0x18
0000000000193eb8	ldr	q0, [x8]
0000000000193ebc	stur	q0, [x29, #-0x30]
0000000000193ec0	ldr	x8, [x8, #0x10]
0000000000193ec4	stur	x8, [x29, #-0x20]
0000000000193ec8	b	0x193ed8
0000000000193ecc	ldp	x1, x2, [x19, #0x18]
0000000000193ed0	sub	x0, x29, #0x30
0000000000193ed4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000193ed8	ldurb	w9, [x29, #-0x19]
0000000000193edc	sxtb	w8, w9
0000000000193ee0	ldur	x10, [x29, #-0x28]
0000000000193ee4	cmp	w8, #0x0
0000000000193ee8	csel	x9, x10, x9, lt
0000000000193eec	cbz	x9, 0x193f14
0000000000193ef0	mov	w19, #0x1
0000000000193ef4	tbz	w8, #0x7, 0x193f00
0000000000193ef8	ldur	x0, [x29, #-0x30]
0000000000193efc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000193f00	mov	x0, x19
0000000000193f04	ldp	x29, x30, [sp, #0x70]
0000000000193f08	ldp	x20, x19, [sp, #0x60]
0000000000193f0c	add	sp, sp, #0x80
0000000000193f10	ret
0000000000193f14	ldrsb	w8, [x19, #0x47]
0000000000193f18	tbnz	w8, #0x1f, 0x193f34
0000000000193f1c	add	x8, x19, #0x30
0000000000193f20	ldr	q0, [x8]
0000000000193f24	str	q0, [sp, #0x20]
0000000000193f28	ldr	x8, [x8, #0x10]
0000000000193f2c	str	x8, [sp, #0x30]
0000000000193f30	b	0x193f40
0000000000193f34	ldp	x1, x2, [x19, #0x30]
0000000000193f38	add	x0, sp, #0x20
0000000000193f3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000193f40	ldrb	w9, [sp, #0x37]
0000000000193f44	sxtb	w8, w9
0000000000193f48	ldr	x10, [sp, #0x28]
0000000000193f4c	cmp	w8, #0x0
0000000000193f50	csel	x9, x10, x9, lt
0000000000193f54	cbz	x9, 0x193f74
0000000000193f58	mov	w19, #0x1
0000000000193f5c	tbz	w8, #0x7, 0x193f68
0000000000193f60	ldr	x0, [sp, #0x20]
0000000000193f64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000193f68	ldurb	w8, [x29, #-0x19]
0000000000193f6c	tbz	w8, #0x7, 0x193f00
0000000000193f70	b	0x193ef8
0000000000193f74	stp	xzr, xzr, [sp, #0x8]
0000000000193f78	str	xzr, [sp, #0x18]
0000000000193f7c	ldp	x1, x2, [x19, #0x48]
0000000000193f80	sub	x8, x2, x1
0000000000193f84	asr	x8, x8, #3
0000000000193f88	mov	x9, #-0x5555555555555556
0000000000193f8c	movk	x9, #0xaaab
0000000000193f90	mul	x3, x8, x9
0000000000193f94	add	x20, sp, #0x8
0000000000193f98	add	x0, sp, #0x8
0000000000193f9c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
0000000000193fa0	ldp	x9, x8, [sp, #0x8]
0000000000193fa4	cmp	x8, x9
0000000000193fa8	cset	w19, ne
0000000000193fac	stur	x20, [x29, #-0x18]
0000000000193fb0	sub	x0, x29, #0x18
0000000000193fb4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000193fb8	ldrb	w8, [sp, #0x37]
0000000000193fbc	tbz	w8, #0x7, 0x193f68
0000000000193fc0	b	0x193f60
0000000000193fc4	mov	x19, x0
0000000000193fc8	ldrsb	w8, [sp, #0x37]
0000000000193fcc	tbz	w8, #0x1f, 0x193fe0
0000000000193fd0	ldr	x0, [sp, #0x20]
0000000000193fd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000193fd8	b	0x193fe0
0000000000193fdc	mov	x19, x0
0000000000193fe0	ldursb	w8, [x29, #-0x19]
0000000000193fe4	tbz	w8, #0x1f, 0x193ff0
0000000000193fe8	ldur	x0, [x29, #-0x30]
0000000000193fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000193ff0	mov	x0, x19
0000000000193ff4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectDescription::~CDObjectDescription()`

- **符号原名**：`__ZN19CDObjectDescriptionD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000000b9eac	sub	sp, sp, #0x30
00000000000b9eb0	stp	x20, x19, [sp, #0x10]
00000000000b9eb4	stp	x29, x30, [sp, #0x20]
00000000000b9eb8	add	x29, sp, #0x20
00000000000b9ebc	mov	x19, x0
00000000000b9ec0	add	x8, x0, #0x48
00000000000b9ec4	str	x8, [sp, #0x8]
00000000000b9ec8	add	x0, sp, #0x8
00000000000b9ecc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000b9ed0	ldrsb	w8, [x19, #0x47]
00000000000b9ed4	tbz	w8, #0x1f, 0xb9ee0
00000000000b9ed8	ldr	x0, [x19, #0x30]
00000000000b9edc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b9ee0	ldrsb	w8, [x19, #0x2f]
00000000000b9ee4	tbz	w8, #0x1f, 0xb9ef0
00000000000b9ee8	ldr	x0, [x19, #0x18]
00000000000b9eec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b9ef0	str	x19, [sp, #0x8]
00000000000b9ef4	add	x0, sp, #0x8
00000000000b9ef8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000b9efc	mov	x0, x19
00000000000b9f00	ldp	x29, x30, [sp, #0x20]
00000000000b9f04	ldp	x20, x19, [sp, #0x10]
00000000000b9f08	add	sp, sp, #0x30
00000000000b9f0c	ret
```

### `CDObjectDescription::GetTitle() const`

- **符号原名**：`__ZNK19CDObjectDescription8GetTitleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000193ff8	ldrsb	w9, [x0, #0x2f]
0000000000193ffc	tbnz	w9, #0x1f, 0x194018
0000000000194000	add	x9, x0, #0x18
0000000000194004	ldr	q0, [x9]
0000000000194008	str	q0, [x8]
000000000019400c	ldr	x9, [x9, #0x10]
0000000000194010	str	x9, [x8, #0x10]
0000000000194014	ret
0000000000194018	ldp	x1, x2, [x0, #0x18]
000000000019401c	mov	x0, x8
0000000000194020	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `CDObjectDescription::GetPreviewCDXML() const`

- **符号原名**：`__ZNK19CDObjectDescription15GetPreviewCDXMLEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000194024	ldrsb	w9, [x0, #0x47]
0000000000194028	tbnz	w9, #0x1f, 0x194044
000000000019402c	add	x9, x0, #0x30
0000000000194030	ldr	q0, [x9]
0000000000194034	str	q0, [x8]
0000000000194038	ldr	x9, [x9, #0x10]
000000000019403c	str	x9, [x8, #0x10]
0000000000194040	ret
0000000000194044	ldp	x1, x2, [x0, #0x30]
0000000000194048	mov	x0, x8
000000000019404c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `CDObjectDescription::GetTextOnlyLines() const`

- **符号原名**：`__ZNK19CDObjectDescription16GetTextOnlyLinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000193e5c	stp	xzr, xzr, [x8]
0000000000193e60	str	xzr, [x8, #0x10]
0000000000193e64	ldp	x1, x2, [x0]
0000000000193e68	sub	x9, x2, x1
0000000000193e6c	asr	x9, x9, #3
0000000000193e70	mov	x10, #-0x5555555555555556
0000000000193e74	movk	x10, #0xaaab
0000000000193e78	mul	x3, x9, x10
0000000000193e7c	mov	x0, x8
0000000000193e80	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
```

### `CDObjectDescription::GetDataLines() const`

- **符号原名**：`__ZNK19CDObjectDescription12GetDataLinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000194050	stp	xzr, xzr, [x8]
0000000000194054	str	xzr, [x8, #0x10]
0000000000194058	ldp	x1, x2, [x0, #0x48]
000000000019405c	sub	x9, x2, x1
0000000000194060	asr	x9, x9, #3
0000000000194064	mov	x10, #-0x5555555555555556
0000000000194068	movk	x10, #0xaaab
000000000019406c	mul	x3, x9, x10
0000000000194070	mov	x0, x8
0000000000194074	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
```

### `CDObjectDescription::AddDataLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19CDObjectDescription11AddDataLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000194088	mov	x8, x0
000000000019408c	add	x0, x0, #0x48
0000000000194090	ldp	x9, x8, [x8, #0x50]
0000000000194094	cmp	x9, x8
0000000000194098	b.eq	0x1940a0
000000000019409c	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
00000000001940a0	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
```

### `CDObjectDescription::AddTextOnlyLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000193e84	ldp	x8, x9, [x0, #0x8]
0000000000193e88	cmp	x8, x9
0000000000193e8c	b.eq	0x193e94
0000000000193e90	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
0000000000193e94	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
```


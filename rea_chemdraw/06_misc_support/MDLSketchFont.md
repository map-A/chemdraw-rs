# 类反汇编规范：`MDLSketchFont`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchFont::MDLSketchFont(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 87 | Complex |
| `MDLSketchFont::MDLSketchFont(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchFont::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 157 | Complex |
| `MDLSketchFont::~MDLSketchFont()` | 15 | Medium |
| `MDLSketchFont::~MDLSketchFont()` | 16 | Medium |
| `MDLSketchFont::MDLSketchFont(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, int)` | 35 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchFont::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK13MDLSketchFont5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：157 行

```asm
0000000000757f54	sub	sp, sp, #0x110
0000000000757f58	stp	x24, x23, [sp, #0xd0]
0000000000757f5c	stp	x22, x21, [sp, #0xe0]
0000000000757f60	stp	x20, x19, [sp, #0xf0]
0000000000757f64	stp	x29, x30, [sp, #0x100]
0000000000757f68	add	x29, sp, #0x100
0000000000757f6c	mov	x19, x1
0000000000757f70	mov	x20, x0
0000000000757f74	mov	x21, x8
0000000000757f78	add	x2, x0, #0x30
0000000000757f7c	add	x8, sp, #0x38
0000000000757f80	bl	__ZNK12MDLSketchObj11WriteStringE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000757f84	adrp	x8, 446 ; 0x915000
0000000000757f88	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000757f8c	adrp	x9, 446 ; 0x915000
0000000000757f90	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000757f94	cmp	w19, #0x2
0000000000757f98	csel	x22, x9, x8, eq
0000000000757f9c	add	x0, sp, #0x38
0000000000757fa0	mov	x1, x22
0000000000757fa4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000757fa8	ldr	q0, [x0]
0000000000757fac	ldr	x8, [x0, #0x10]
0000000000757fb0	str	x8, [sp, #0x60]
0000000000757fb4	str	q0, [sp, #0x50]
0000000000757fb8	stp	xzr, xzr, [x0, #0x8]
0000000000757fbc	str	xzr, [x0]
0000000000757fc0	ldr	d0, [x20, #0x48]
0000000000757fc4	fcvtzs	w2, d0
0000000000757fc8	add	x23, sp, #0x20
0000000000757fcc	add	x8, sp, #0x20
0000000000757fd0	mov	x1, x19
0000000000757fd4	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000757fd8	ldrb	w8, [sp, #0x37]
0000000000757fdc	sxtb	w9, w8
0000000000757fe0	ldp	x10, x11, [sp, #0x20]
0000000000757fe4	cmp	w9, #0x0
0000000000757fe8	csel	x1, x10, x23, lt
0000000000757fec	csel	x2, x11, x8, lt
0000000000757ff0	add	x0, sp, #0x50
0000000000757ff4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757ff8	ldr	q0, [x0]
0000000000757ffc	ldr	x8, [x0, #0x10]
0000000000758000	str	x8, [sp, #0x80]
0000000000758004	str	q0, [sp, #0x70]
0000000000758008	stp	xzr, xzr, [x0, #0x8]
000000000075800c	str	xzr, [x0]
0000000000758010	add	x0, sp, #0x70
0000000000758014	mov	x1, x22
0000000000758018	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000075801c	sub	x22, x29, #0x70
0000000000758020	ldr	q0, [x0]
0000000000758024	ldr	x8, [x0, #0x10]
0000000000758028	stur	x8, [x29, #-0x60]
000000000075802c	str	q0, [x22]
0000000000758030	stp	xzr, xzr, [x0, #0x8]
0000000000758034	str	xzr, [x0]
0000000000758038	ldr	w2, [x20, #0x50]
000000000075803c	add	x23, sp, #0x8
0000000000758040	add	x8, sp, #0x8
0000000000758044	mov	x1, x19
0000000000758048	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
000000000075804c	ldrb	w8, [sp, #0x1f]
0000000000758050	sxtb	w9, w8
0000000000758054	ldp	x10, x11, [sp, #0x8]
0000000000758058	cmp	w9, #0x0
000000000075805c	csel	x1, x10, x23, lt
0000000000758060	csel	x2, x11, x8, lt
0000000000758064	sub	x0, x29, #0x70
0000000000758068	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000075806c	ldr	q0, [x0]
0000000000758070	ldr	x8, [x0, #0x10]
0000000000758074	stur	x8, [x29, #-0x40]
0000000000758078	str	q0, [x22, #0x20]
000000000075807c	stp	xzr, xzr, [x0, #0x8]
0000000000758080	str	xzr, [x0]
0000000000758084	ldrsb	w8, [sp, #0x1f]
0000000000758088	tbz	w8, #0x1f, 0x758094
000000000075808c	ldr	x0, [sp, #0x8]
0000000000758090	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758094	ldursb	w8, [x29, #-0x59]
0000000000758098	tbz	w8, #0x1f, 0x7580a4
000000000075809c	ldur	x0, [x29, #-0x70]
00000000007580a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007580a4	ldrsb	w8, [sp, #0x87]
00000000007580a8	tbz	w8, #0x1f, 0x7580b4
00000000007580ac	ldr	x0, [sp, #0x70]
00000000007580b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007580b4	ldrsb	w8, [sp, #0x37]
00000000007580b8	tbz	w8, #0x1f, 0x7580c4
00000000007580bc	ldr	x0, [sp, #0x20]
00000000007580c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007580c4	ldrsb	w8, [sp, #0x67]
00000000007580c8	tbz	w8, #0x1f, 0x7580d4
00000000007580cc	ldr	x0, [sp, #0x50]
00000000007580d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007580d4	ldrsb	w8, [sp, #0x4f]
00000000007580d8	tbz	w8, #0x1f, 0x7580e4
00000000007580dc	ldr	x0, [sp, #0x38]
00000000007580e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007580e4	sub	x2, x29, #0x50
00000000007580e8	mov	x8, x21
00000000007580ec	mov	x0, x20
00000000007580f0	mov	x1, x19
00000000007580f4	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000007580f8	ldursb	w8, [x29, #-0x39]
00000000007580fc	tbz	w8, #0x1f, 0x758108
0000000000758100	ldur	x0, [x29, #-0x50]
0000000000758104	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758108	ldp	x29, x30, [sp, #0x100]
000000000075810c	ldp	x20, x19, [sp, #0xf0]
0000000000758110	ldp	x22, x21, [sp, #0xe0]
0000000000758114	ldp	x24, x23, [sp, #0xd0]
0000000000758118	add	sp, sp, #0x110
000000000075811c	ret
0000000000758120	mov	x19, x0
0000000000758124	ldursb	w8, [x29, #-0x39]
0000000000758128	tbz	w8, #0x1f, 0x7581c0
000000000075812c	ldur	x0, [x29, #-0x50]
0000000000758130	b	0x7581bc
0000000000758134	mov	x19, x0
0000000000758138	ldrsb	w8, [sp, #0x1f]
000000000075813c	tbz	w8, #0x1f, 0x758150
0000000000758140	ldr	x0, [sp, #0x8]
0000000000758144	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758148	b	0x758150
000000000075814c	mov	x19, x0
0000000000758150	ldursb	w8, [x29, #-0x59]
0000000000758154	tbz	w8, #0x1f, 0x758168
0000000000758158	ldur	x0, [x29, #-0x70]
000000000075815c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758160	b	0x758168
0000000000758164	mov	x19, x0
0000000000758168	ldrsb	w8, [sp, #0x87]
000000000075816c	tbz	w8, #0x1f, 0x758180
0000000000758170	ldr	x0, [sp, #0x70]
0000000000758174	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758178	b	0x758180
000000000075817c	mov	x19, x0
0000000000758180	ldrsb	w8, [sp, #0x37]
0000000000758184	tbz	w8, #0x1f, 0x758198
0000000000758188	ldr	x0, [sp, #0x20]
000000000075818c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758190	b	0x758198
0000000000758194	mov	x19, x0
0000000000758198	ldrsb	w8, [sp, #0x67]
000000000075819c	tbz	w8, #0x1f, 0x7581b0
00000000007581a0	ldr	x0, [sp, #0x50]
00000000007581a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007581a8	b	0x7581b0
00000000007581ac	mov	x19, x0
00000000007581b0	ldrsb	w8, [sp, #0x4f]
00000000007581b4	tbz	w8, #0x1f, 0x7581c0
00000000007581b8	ldr	x0, [sp, #0x38]
00000000007581bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007581c0	mov	x0, x19
00000000007581c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFont::MDLSketchFont(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13MDLSketchFontC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
00000000000a1f24	sub	sp, sp, #0x160
00000000000a1f28	stp	x22, x21, [sp, #0x130]
00000000000a1f2c	stp	x20, x19, [sp, #0x140]
00000000000a1f30	stp	x29, x30, [sp, #0x150]
00000000000a1f34	add	x29, sp, #0x150
00000000000a1f38	mov	x19, x0
00000000000a1f3c	str	w1, [x0, #0x8]
00000000000a1f40	stp	xzr, xzr, [x0, #0x18]
00000000000a1f44	str	xzr, [x0, #0x10]
00000000000a1f48	str	wzr, [x0, #0x28]
00000000000a1f4c	adrp	x8, 2358 ; 0x9d7000
00000000000a1f50	add	x8, x8, #0xac8
00000000000a1f54	add	x8, x8, #0x10
00000000000a1f58	str	x8, [x0]
00000000000a1f5c	mov	x21, x0
00000000000a1f60	str	xzr, [x21, #0x30]!
00000000000a1f64	stp	xzr, xzr, [x0, #0x38]
00000000000a1f68	add	x0, sp, #0x20
00000000000a1f6c	mov	x1, x2
00000000000a1f70	mov	w2, #0x8
00000000000a1f74	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a1f78	add	x8, sp, #0x8
00000000000a1f7c	add	x1, sp, #0x20
00000000000a1f80	mov	x0, x19
00000000000a1f84	bl	__ZN12MDLSketchObj9GetStringERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1f88	ldrsb	w8, [x19, #0x47]
00000000000a1f8c	tbz	w8, #0x1f, 0xa1f98
00000000000a1f90	ldr	x0, [x21]
00000000000a1f94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1f98	ldur	q0, [sp, #0x8]
00000000000a1f9c	str	q0, [x21]
00000000000a1fa0	ldr	x8, [sp, #0x18]
00000000000a1fa4	str	x8, [x21, #0x10]
00000000000a1fa8	add	x1, sp, #0x20
00000000000a1fac	mov	x0, x19
00000000000a1fb0	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1fb4	scvtf	d0, w0
00000000000a1fb8	str	d0, [x19, #0x48]
00000000000a1fbc	add	x20, sp, #0x20
00000000000a1fc0	add	x1, sp, #0x20
00000000000a1fc4	mov	x0, x19
00000000000a1fc8	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1fcc	str	w0, [x19, #0x50]
00000000000a1fd0	adrp	x21, 2307 ; 0x9a4000
00000000000a1fd4	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a1fd8	ldr	x8, [x21]
00000000000a1fdc	str	x8, [sp, #0x20]
00000000000a1fe0	ldr	x9, [x21, #0x18]
00000000000a1fe4	ldur	x8, [x8, #-0x18]
00000000000a1fe8	str	x9, [x20, x8]
00000000000a1fec	add	x20, x20, #0x10
00000000000a1ff0	adrp	x8, 2359 ; 0x9d8000
00000000000a1ff4	add	x8, x8, #0x750
00000000000a1ff8	add	x8, x8, #0x10
00000000000a1ffc	str	x8, [sp, #0x30]
00000000000a2000	ldrsb	w8, [sp, #0x87]
00000000000a2004	tbz	w8, #0x1f, 0xa2010
00000000000a2008	ldr	x0, [sp, #0x70]
00000000000a200c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2010	mov	x0, x20
00000000000a2014	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a2018	add	x1, x21, #0x8
00000000000a201c	add	x20, sp, #0x20
00000000000a2020	add	x0, sp, #0x20
00000000000a2024	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a2028	add	x0, x20, #0x78
00000000000a202c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a2030	mov	x0, x19
00000000000a2034	ldp	x29, x30, [sp, #0x150]
00000000000a2038	ldp	x20, x19, [sp, #0x140]
00000000000a203c	ldp	x22, x21, [sp, #0x130]
00000000000a2040	add	sp, sp, #0x160
00000000000a2044	ret
00000000000a2048	b	0xa2054
00000000000a204c	mov	x20, x0
00000000000a2050	b	0xa2060
00000000000a2054	mov	x20, x0
00000000000a2058	add	x0, sp, #0x20
00000000000a205c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a2060	ldrsb	w8, [x19, #0x47]
00000000000a2064	tbz	w8, #0x1f, 0xa2070
00000000000a2068	ldr	x0, [x21]
00000000000a206c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2070	mov	x0, x19
00000000000a2074	bl	__ZN12MDLSketchObjD2Ev
00000000000a2078	mov	x0, x20
00000000000a207c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFont::MDLSketchFont(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, int)`

- **符号原名**：`__ZN13MDLSketchFontC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEdi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000075971c	stp	d9, d8, [sp, #-0x30]!
0000000000759720	stp	x20, x19, [sp, #0x10]
0000000000759724	stp	x29, x30, [sp, #0x20]
0000000000759728	add	x29, sp, #0x20
000000000075972c	mov	x20, x3
0000000000759730	fmov	d8, d0
0000000000759734	mov	x19, x0
0000000000759738	str	w1, [x0, #0x8]
000000000075973c	stp	xzr, xzr, [x0, #0x18]
0000000000759740	str	xzr, [x0, #0x10]
0000000000759744	str	wzr, [x0, #0x28]
0000000000759748	adrp	x8, 638 ; 0x9d7000
000000000075974c	add	x8, x8, #0xad8
0000000000759750	str	x8, [x0], #0x30
0000000000759754	ldrsb	w8, [x2, #0x17]
0000000000759758	tbnz	w8, #0x1f, 0x759770
000000000075975c	ldr	q0, [x2]
0000000000759760	ldr	x8, [x2, #0x10]
0000000000759764	str	x8, [x0, #0x10]
0000000000759768	str	q0, [x0]
000000000075976c	b	0x759778
0000000000759770	ldp	x1, x2, [x2]
0000000000759774	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000759778	str	d8, [x19, #0x48]
000000000075977c	str	w20, [x19, #0x50]
0000000000759780	mov	x0, x19
0000000000759784	ldp	x29, x30, [sp, #0x20]
0000000000759788	ldp	x20, x19, [sp, #0x10]
000000000075978c	ldp	d9, d8, [sp], #0x30
0000000000759790	ret
0000000000759794	mov	x20, x0
0000000000759798	mov	x0, x19
000000000075979c	bl	__ZN12MDLSketchObjD2Ev
00000000007597a0	mov	x0, x20
00000000007597a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFont::~MDLSketchFont()`

- **符号原名**：`__ZN13MDLSketchFontD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000759464	stp	x20, x19, [sp, #-0x20]!
0000000000759468	stp	x29, x30, [sp, #0x10]
000000000075946c	add	x29, sp, #0x10
0000000000759470	mov	x19, x0
0000000000759474	adrp	x8, 638 ; 0x9d7000
0000000000759478	add	x8, x8, #0xad8
000000000075947c	str	x8, [x0]
0000000000759480	ldrsb	w8, [x0, #0x47]
0000000000759484	tbz	w8, #0x1f, 0x759490
0000000000759488	ldr	x0, [x19, #0x30]
000000000075948c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000759490	mov	x0, x19
0000000000759494	bl	__ZN12MDLSketchObjD2Ev
0000000000759498	ldp	x29, x30, [sp, #0x10]
000000000075949c	ldp	x20, x19, [sp], #0x20
00000000007594a0	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MDLSketchFont::~MDLSketchFont()`

- **符号原名**：`__ZN13MDLSketchFontD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000759428	stp	x20, x19, [sp, #-0x20]!
000000000075942c	stp	x29, x30, [sp, #0x10]
0000000000759430	add	x29, sp, #0x10
0000000000759434	mov	x19, x0
0000000000759438	adrp	x8, 638 ; 0x9d7000
000000000075943c	add	x8, x8, #0xad8
0000000000759440	str	x8, [x0]
0000000000759444	ldrsb	w8, [x0, #0x47]
0000000000759448	tbz	w8, #0x1f, 0x759454
000000000075944c	ldr	x0, [x19, #0x30]
0000000000759450	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000759454	mov	x0, x19
0000000000759458	ldp	x29, x30, [sp, #0x10]
000000000075945c	ldp	x20, x19, [sp], #0x20
0000000000759460	b	__ZN12MDLSketchObjD2Ev
```


# 类反汇编规范：`JcampSimple`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `JcampSimple::~JcampSimple()` | 13 | Medium |
| `JcampSimple::IsSpectrum() const` | 244 | Complex |
| `JcampSimple::MakeNtupleNMRSpectrum(int)` | 438 | Complex |
| `JcampSimple::MakeUVVisIRSpectrum()` | 320 | Complex |
| `JcampSimple::MakeNMRSpectrum()` | 198 | Complex |
| `JcampSimple::AreEqual(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 76 | Complex |
| `JcampSimple::Begins(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 83 | Complex |
| `JcampSimple::Contains(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 76 | Complex |
| `JcampSimple::ReadData(double*, int, double, double, bool, int)` | 479 | Complex |
| `JcampSimple::JcampSimple(AssociativeStringArray&)` | 30 | Medium |
| `JcampSimple::~JcampSimple()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `JcampSimple::ReadData(double*, int, double, double, bool, int)`

- **符号原名**：`__ZN11JcampSimple8ReadDataEPdiddbi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：479 行

```asm
00000000003beb4c	stp	d11, d10, [sp, #-0x80]!
00000000003beb50	stp	d9, d8, [sp, #0x10]
00000000003beb54	stp	x28, x27, [sp, #0x20]
00000000003beb58	stp	x26, x25, [sp, #0x30]
00000000003beb5c	stp	x24, x23, [sp, #0x40]
00000000003beb60	stp	x22, x21, [sp, #0x50]
00000000003beb64	stp	x20, x19, [sp, #0x60]
00000000003beb68	stp	x29, x30, [sp, #0x70]
00000000003beb6c	add	x29, sp, #0x70
00000000003beb70	sub	sp, sp, #0x330
00000000003beb74	mov	x24, x3
00000000003beb78	mov	x20, x2
00000000003beb7c	mov	x19, x1
00000000003beb80	mov	x21, x0
00000000003beb84	adrp	x8, 700 ; 0x67a000
00000000003beb88	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003beb8c	ldr	x8, [x8]
00000000003beb90	stur	x8, [x29, #-0x80]
00000000003beb94	add	x8, sp, #0xd8
00000000003beb98	stp	x8, x8, [sp, #0xd8]
00000000003beb9c	str	xzr, [sp, #0xe8]
00000000003beba0	adrp	x28, 742 ; 0x6a4000
00000000003beba4	add	x28, x28, #0x18
00000000003beba8	add	x8, x28, #0x10
00000000003bebac	str	x8, [sp, #0xf8]
00000000003bebb0	strb	wzr, [sp, #0x100]
00000000003bebb4	str	wzr, [sp, #0x120]
00000000003bebb8	stp	xzr, xzr, [sp, #0xc0]
00000000003bebbc	str	xzr, [sp, #0xd0]
00000000003bebc0	add	w8, w4, #0x1
00000000003bebc4	str	x8, [sp]
00000000003bebc8	adrp	x2, 628 ; 0x632000
00000000003bebcc	add	x2, x2, #0x4b ; literal pool for: "page=n=%i"
00000000003bebd0	add	x22, sp, #0x12c
00000000003bebd4	add	x0, sp, #0x12c
00000000003bebd8	mov	w1, #0x1f4
00000000003bebdc	bl	0x576244 ; symbol stub for: _snprintf
00000000003bebe0	adrp	x8, 628 ; 0x632000
00000000003bebe4	add	x8, x8, #0x55 ; literal pool for: "XYDATA"
00000000003bebe8	cmp	w24, #0x0
00000000003bebec	csel	x1, x22, x8, ne
00000000003bebf0	add	x0, sp, #0xc0
00000000003bebf4	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003bebf8	ldrsb	w8, [sp, #0xd7]
00000000003bebfc	tbnz	w8, #0x1f, 0x3bec14
00000000003bec00	ldr	q0, [sp, #0xc0]
00000000003bec04	str	q0, [sp, #0xa0]
00000000003bec08	ldr	x8, [sp, #0xd0]
00000000003bec0c	str	x8, [sp, #0xb0]
00000000003bec10	b	0x3bec20
00000000003bec14	ldp	x1, x2, [sp, #0xc0]
00000000003bec18	add	x0, sp, #0xa0
00000000003bec1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bec20	add	x23, x21, #0x8
00000000003bec24	ldrsb	w8, [sp, #0xb7]
00000000003bec28	ldr	x9, [sp, #0xa0]
00000000003bec2c	cmp	w8, #0x0
00000000003bec30	add	x8, sp, #0xa0
00000000003bec34	csel	x1, x9, x8, lt
00000000003bec38	mov	x0, x23
00000000003bec3c	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bec40	mov	x22, x0
00000000003bec44	ldrsb	w8, [sp, #0xb7]
00000000003bec48	tbz	w8, #0x1f, 0x3bec54
00000000003bec4c	ldr	x0, [sp, #0xa0]
00000000003bec50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bec54	ldrsb	w8, [x22, #0x17]
00000000003bec58	tbnz	w8, #0x1f, 0x3becbc
00000000003bec5c	and	x8, x8, #0xff
00000000003bec60	cbz	w8, 0x3becc4
00000000003bec64	add	x0, x8, #0x1
00000000003bec68	bl	0x5759b0 ; symbol stub for: __Znam
00000000003bec6c	mov	x21, x0
00000000003bec70	str	wzr, [sp, #0xf4]
00000000003bec74	add	x1, sp, #0xf4
00000000003bec78	mov	x0, x22
00000000003bec7c	mov	x2, x21
00000000003bec80	bl	__ZL8ReadLineRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERiPc
00000000003bec84	mov	w25, #0x0
00000000003bec88	cbz	w0, 0x3bf1ac
00000000003bec8c	tbz	w24, #0x0, 0x3beccc
00000000003bec90	adrp	x1, 628 ; 0x632000
00000000003bec94	add	x1, x1, #0x68 ; literal pool for: "FACTOR"
00000000003bec98	mov	x0, x23
00000000003bec9c	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003beca0	ldrsb	w8, [x0, #0x17]
00000000003beca4	tbnz	w8, #0x1f, 0x3bed50
00000000003beca8	ldr	q0, [x0]
00000000003becac	ldr	x8, [x0, #0x10]
00000000003becb0	str	x8, [sp, #0x60]
00000000003becb4	str	q0, [sp, #0x50]
00000000003becb8	b	0x3bed5c
00000000003becbc	ldr	x8, [x22, #0x8]
00000000003becc0	cbnz	x8, 0x3bec64
00000000003becc4	mov	w25, #0x0
00000000003becc8	b	0x3bf1b4
00000000003beccc	add	x0, sp, #0x88
00000000003becd0	mov	x1, x21
00000000003becd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003becd8	adrp	x1, 628 ; 0x632000
00000000003becdc	add	x1, x1, #0x5c ; literal pool for: "(X++(Y..Y))"
00000000003bece0	add	x0, sp, #0x70
00000000003bece4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bece8	add	x0, sp, #0x88
00000000003becec	add	x1, sp, #0x70
00000000003becf0	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003becf4	mov	x24, x0
00000000003becf8	ldrsb	w8, [sp, #0x87]
00000000003becfc	tbz	w8, #0x1f, 0x3bed08
00000000003bed00	ldr	x0, [sp, #0x70]
00000000003bed04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bed08	ldrsb	w8, [sp, #0x9f]
00000000003bed0c	tbnz	w8, #0x1f, 0x3bedb8
00000000003bed10	tbz	w24, #0x0, 0x3bedc4
00000000003bed14	adrp	x1, 628 ; 0x632000
00000000003bed18	add	x1, x1, #0x6f ; literal pool for: "XFACTOR"
00000000003bed1c	mov	x0, x23
00000000003bed20	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bed24	adrp	x1, 628 ; 0x632000
00000000003bed28	add	x1, x1, #0x77 ; literal pool for: "YFACTOR"
00000000003bed2c	mov	x0, x23
00000000003bed30	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bed34	ldrsb	w8, [x0, #0x17]
00000000003bed38	ldr	x9, [x0]
00000000003bed3c	cmp	w8, #0x0
00000000003bed40	csel	x0, x9, x0, lt
00000000003bed44	bl	0x575b60 ; symbol stub for: _atof
00000000003bed48	fmov	d8, d0
00000000003bed4c	b	0x3bee28
00000000003bed50	ldp	x1, x2, [x0]
00000000003bed54	add	x0, sp, #0x50
00000000003bed58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bed5c	add	x8, sp, #0x88
00000000003bed60	add	x0, sp, #0x50
00000000003bed64	mov	w1, #0x0
00000000003bed68	bl	__ZL6GetCSVNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000003bed6c	ldrsb	w8, [sp, #0x9f]
00000000003bed70	tbz	w8, #0x1f, 0x3bed7c
00000000003bed74	ldr	x0, [sp, #0x88]
00000000003bed78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bed7c	ldrsb	w8, [sp, #0x67]
00000000003bed80	tbz	w8, #0x1f, 0x3bed8c
00000000003bed84	ldr	x0, [sp, #0x50]
00000000003bed88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bed8c	adrp	x1, 628 ; 0x632000
00000000003bed90	add	x1, x1, #0x68 ; literal pool for: "FACTOR"
00000000003bed94	mov	x0, x23
00000000003bed98	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bed9c	ldrsb	w8, [x0, #0x17]
00000000003beda0	tbnz	w8, #0x1f, 0x3bedcc
00000000003beda4	ldr	q0, [x0]
00000000003beda8	ldr	x8, [x0, #0x10]
00000000003bedac	str	x8, [sp, #0x40]
00000000003bedb0	str	q0, [sp, #0x30]
00000000003bedb4	b	0x3bedd8
00000000003bedb8	ldr	x0, [sp, #0x88]
00000000003bedbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bedc0	tbnz	w24, #0x0, 0x3bed14
00000000003bedc4	mov	w25, #0x0
00000000003bedc8	b	0x3bf1ac
00000000003bedcc	ldp	x1, x2, [x0]
00000000003bedd0	add	x0, sp, #0x30
00000000003bedd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bedd8	add	x8, sp, #0x88
00000000003beddc	add	x0, sp, #0x30
00000000003bede0	mov	w1, #0x0
00000000003bede4	bl	__ZL6GetCSVNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000003bede8	ldrsb	w8, [sp, #0x9f]
00000000003bedec	tbnz	w8, #0x1f, 0x3bee00
00000000003bedf0	add	x0, sp, #0x88
00000000003bedf4	bl	0x575b60 ; symbol stub for: _atof
00000000003bedf8	fmov	d8, d0
00000000003bedfc	b	0x3bee18
00000000003bee00	ldr	x23, [sp, #0x88]
00000000003bee04	mov	x0, x23
00000000003bee08	bl	0x575b60 ; symbol stub for: _atof
00000000003bee0c	fmov	d8, d0
00000000003bee10	mov	x0, x23
00000000003bee14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bee18	ldrsb	w8, [sp, #0x47]
00000000003bee1c	tbz	w8, #0x1f, 0x3bee28
00000000003bee20	ldr	x0, [sp, #0x30]
00000000003bee24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bee28	add	x1, sp, #0xf4
00000000003bee2c	stp	x22, x21, [sp, #0x20]
00000000003bee30	mov	x0, x22
00000000003bee34	mov	x2, x21
00000000003bee38	bl	__ZL8ReadLineRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERiPc
00000000003bee3c	cbz	w0, 0x3bf16c
00000000003bee40	mov	w26, #0x0
00000000003bee44	mov	w27, #0x0
00000000003bee48	add	x8, sp, #0xf8
00000000003bee4c	add	x23, x8, #0x8
00000000003bee50	add	x8, sp, #0xf8
00000000003bee54	add	x9, x8, #0x9
00000000003bee58	ldr	x8, [sp, #0x28]
00000000003bee5c	sub	x8, x8, #0x1
00000000003bee60	stp	x9, x8, [sp, #0x10]
00000000003bee64	add	x21, sp, #0xd8
00000000003bee68	fmov	d10, #-1.00000000
00000000003bee6c	add	x8, x28, #0x10
00000000003bee70	str	x8, [sp, #0x8]
00000000003bee74	adrp	x28, 698 ; 0x678000
00000000003bee78	ldr	x28, [x28, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
00000000003bee7c	ldr	x24, [sp, #0x18]
00000000003bee80	ldrb	w9, [x24, #0x1]!
00000000003bee84	cmp	w9, #0x20
00000000003bee88	b.eq	0x3bee80
00000000003bee8c	add	x8, sp, #0x12c
00000000003bee90	tbnz	w9, #0x7, 0x3beeb8
00000000003bee94	add	x10, x28, w9, uxtw #2
00000000003bee98	ldr	w10, [x10, #0x3c]
00000000003bee9c	tbnz	w10, #0xa, 0x3beea8
00000000003beea0	cmp	w9, #0x2e
00000000003beea4	b.ne	0x3beeb8
00000000003beea8	strb	w9, [x8], #0x1
00000000003beeac	ldrsb	w10, [x24, #0x1]!
00000000003beeb0	and	w9, w10, #0xff
00000000003beeb4	tbz	w10, #0x1f, 0x3bee94
00000000003beeb8	strb	wzr, [x8]
00000000003beebc	ldr	x1, [sp, #0xe0]
00000000003beec0	add	x0, sp, #0xd8
00000000003beec4	add	x2, sp, #0xd8
00000000003beec8	bl	__ZNSt3__14listI10JcampTokenNS_9allocatorIS1_EEE5eraseENS_21__list_const_iteratorIS1_PvEES7_
00000000003beecc	ldrb	w8, [x24]
00000000003beed0	cbz	w8, 0x3bf05c
00000000003beed4	strb	wzr, [sp, #0x100]
00000000003beed8	str	wzr, [sp, #0x120]
00000000003beedc	add	x9, x24, #0x2
00000000003beee0	add	x24, x24, #0x1
00000000003beee4	ldurb	w8, [x24, #-0x1]
00000000003beee8	cmp	w8, #0x20
00000000003beeec	b.ne	0x3beefc
00000000003beef0	add	x24, x24, #0x1
00000000003beef4	add	x9, x9, #0x1
00000000003beef8	b	0x3beee4
00000000003beefc	cbz	w8, 0x3bf05c
00000000003bef00	strb	w8, [sp, #0x100]
00000000003bef04	ldrb	w10, [x24]
00000000003bef08	ldr	x8, [sp, #0x10]
00000000003bef0c	cbz	w10, 0x3bef78
00000000003bef10	ldr	x8, [sp, #0x10]
00000000003bef14	tbnz	w10, #0x7, 0x3bef74
00000000003bef18	add	x11, x28, w10, uxtw #2
00000000003bef1c	ldr	w11, [x11, #0x3c]
00000000003bef20	tbz	w11, #0xa, 0x3bef34
00000000003bef24	strb	w10, [x8], #0x1
00000000003bef28	ldrb	w10, [x9], #0x1
00000000003bef2c	cbnz	w10, 0x3bef14
00000000003bef30	b	0x3bef74
; ... (truncated 229 instructions)
```

### `JcampSimple::MakeNtupleNMRSpectrum(int)`

- **符号原名**：`__ZN11JcampSimple21MakeNtupleNMRSpectrumEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：438 行

```asm
00000000003bd8b0	sub	sp, sp, #0x150
00000000003bd8b4	stp	d9, d8, [sp, #0xf0]
00000000003bd8b8	stp	x26, x25, [sp, #0x100]
00000000003bd8bc	stp	x24, x23, [sp, #0x110]
00000000003bd8c0	stp	x22, x21, [sp, #0x120]
00000000003bd8c4	stp	x20, x19, [sp, #0x130]
00000000003bd8c8	stp	x29, x30, [sp, #0x140]
00000000003bd8cc	add	x29, sp, #0x140
00000000003bd8d0	mov	x20, x1
00000000003bd8d4	mov	x21, x0
00000000003bd8d8	add	x19, x0, #0x8
00000000003bd8dc	adrp	x1, 629 ; 0x632000
00000000003bd8e0	add	x1, x1, #0xc8 ; literal pool for: "VAR_NAME"
00000000003bd8e4	mov	x0, x19
00000000003bd8e8	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd8ec	ldrb	w8, [x0, #0x17]
00000000003bd8f0	sxtb	w9, w8
00000000003bd8f4	ldr	x10, [x0, #0x8]
00000000003bd8f8	cmp	w9, #0x0
00000000003bd8fc	csel	x8, x10, x8, lt
00000000003bd900	cbz	x8, 0x3bda48
00000000003bd904	adrp	x1, 629 ; 0x632000
00000000003bd908	add	x1, x1, #0xd1 ; literal pool for: "VAR_FORM"
00000000003bd90c	mov	x0, x19
00000000003bd910	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd914	ldrb	w8, [x0, #0x17]
00000000003bd918	sxtb	w9, w8
00000000003bd91c	ldr	x10, [x0, #0x8]
00000000003bd920	cmp	w9, #0x0
00000000003bd924	csel	x8, x10, x8, lt
00000000003bd928	cbz	x8, 0x3bda48
00000000003bd92c	adrp	x1, 629 ; 0x632000
00000000003bd930	add	x1, x1, #0xda ; literal pool for: "SYMBOL"
00000000003bd934	mov	x0, x19
00000000003bd938	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd93c	ldrb	w8, [x0, #0x17]
00000000003bd940	sxtb	w9, w8
00000000003bd944	ldr	x10, [x0, #0x8]
00000000003bd948	cmp	w9, #0x0
00000000003bd94c	csel	x8, x10, x8, lt
00000000003bd950	cbz	x8, 0x3bda48
00000000003bd954	adrp	x1, 629 ; 0x632000
00000000003bd958	add	x1, x1, #0xe1 ; literal pool for: "FIRST"
00000000003bd95c	mov	x0, x19
00000000003bd960	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd964	ldrb	w8, [x0, #0x17]
00000000003bd968	sxtb	w9, w8
00000000003bd96c	ldr	x10, [x0, #0x8]
00000000003bd970	cmp	w9, #0x0
00000000003bd974	csel	x8, x10, x8, lt
00000000003bd978	cbz	x8, 0x3bda48
00000000003bd97c	adrp	x1, 629 ; 0x632000
00000000003bd980	add	x1, x1, #0xe7 ; literal pool for: "LAST"
00000000003bd984	mov	x0, x19
00000000003bd988	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd98c	ldrb	w8, [x0, #0x17]
00000000003bd990	sxtb	w9, w8
00000000003bd994	ldr	x10, [x0, #0x8]
00000000003bd998	cmp	w9, #0x0
00000000003bd99c	csel	x8, x10, x8, lt
00000000003bd9a0	cbz	x8, 0x3bda48
00000000003bd9a4	adrp	x1, 629 ; 0x632000
00000000003bd9a8	add	x1, x1, #0xec ; literal pool for: "MIN"
00000000003bd9ac	mov	x0, x19
00000000003bd9b0	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd9b4	ldrb	w8, [x0, #0x17]
00000000003bd9b8	sxtb	w9, w8
00000000003bd9bc	ldr	x10, [x0, #0x8]
00000000003bd9c0	cmp	w9, #0x0
00000000003bd9c4	csel	x8, x10, x8, lt
00000000003bd9c8	cbz	x8, 0x3bda48
00000000003bd9cc	adrp	x1, 629 ; 0x632000
00000000003bd9d0	add	x1, x1, #0xf0 ; literal pool for: "MAX"
00000000003bd9d4	mov	x0, x19
00000000003bd9d8	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd9dc	ldrb	w8, [x0, #0x17]
00000000003bd9e0	sxtb	w9, w8
00000000003bd9e4	ldr	x10, [x0, #0x8]
00000000003bd9e8	cmp	w9, #0x0
00000000003bd9ec	csel	x8, x10, x8, lt
00000000003bd9f0	cbz	x8, 0x3bda48
00000000003bd9f4	adrp	x1, 629 ; 0x632000
00000000003bd9f8	add	x1, x1, #0xec ; literal pool for: "MIN"
00000000003bd9fc	mov	x0, x19
00000000003bda00	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bda04	ldrb	w8, [x0, #0x17]
00000000003bda08	sxtb	w9, w8
00000000003bda0c	ldr	x10, [x0, #0x8]
00000000003bda10	cmp	w9, #0x0
00000000003bda14	csel	x8, x10, x8, lt
00000000003bda18	cbz	x8, 0x3bda48
00000000003bda1c	adrp	x1, 629 ; 0x632000
00000000003bda20	add	x1, x1, #0xda ; literal pool for: "SYMBOL"
00000000003bda24	mov	x0, x19
00000000003bda28	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bda2c	ldrsb	w8, [x0, #0x17]
00000000003bda30	tbnz	w8, #0x1f, 0x3bda70
00000000003bda34	ldr	q0, [x0]
00000000003bda38	ldr	x8, [x0, #0x10]
00000000003bda3c	stur	x8, [x29, #-0x60]
00000000003bda40	stur	q0, [x29, #-0x70]
00000000003bda44	b	0x3bda7c
00000000003bda48	mov	x22, #0x0
00000000003bda4c	mov	x0, x22
00000000003bda50	ldp	x29, x30, [sp, #0x140]
00000000003bda54	ldp	x20, x19, [sp, #0x130]
00000000003bda58	ldp	x22, x21, [sp, #0x120]
00000000003bda5c	ldp	x24, x23, [sp, #0x110]
00000000003bda60	ldp	x26, x25, [sp, #0x100]
00000000003bda64	ldp	d9, d8, [sp, #0xf0]
00000000003bda68	add	sp, sp, #0x150
00000000003bda6c	ret
00000000003bda70	ldp	x1, x2, [x0]
00000000003bda74	sub	x0, x29, #0x70
00000000003bda78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bda7c	mov	w22, #0x0
00000000003bda80	add	x23, sp, #0x60
00000000003bda84	ldursb	w8, [x29, #-0x59]
00000000003bda88	tbnz	w8, #0x1f, 0x3bdaa0
00000000003bda8c	ldur	q0, [x29, #-0x70]
00000000003bda90	str	q0, [sp, #0xa0]
00000000003bda94	ldur	x8, [x29, #-0x60]
00000000003bda98	str	x8, [sp, #0xb0]
00000000003bda9c	b	0x3bdaac
00000000003bdaa0	ldp	x1, x2, [x29, #-0x70]
00000000003bdaa4	add	x0, sp, #0xa0
00000000003bdaa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bdaac	sub	x8, x29, #0x88
00000000003bdab0	add	x0, sp, #0xa0
00000000003bdab4	mov	x1, x22
00000000003bdab8	bl	__ZL6GetCSVNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000003bdabc	ldrsb	w8, [sp, #0xb7]
00000000003bdac0	tbz	w8, #0x1f, 0x3bdacc
00000000003bdac4	ldr	x0, [sp, #0xa0]
00000000003bdac8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bdacc	ldursb	w8, [x29, #-0x71]
00000000003bdad0	tbnz	w8, #0x1f, 0x3bdae8
00000000003bdad4	ldur	q0, [x29, #-0x88]
00000000003bdad8	str	q0, [sp, #0x60]
00000000003bdadc	ldur	x8, [x29, #-0x78]
00000000003bdae0	str	x8, [sp, #0x70]
00000000003bdae4	b	0x3bdaf4
00000000003bdae8	ldp	x1, x2, [x29, #-0x88]
00000000003bdaec	add	x0, sp, #0x60
00000000003bdaf0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bdaf4	ldrb	w9, [sp, #0x77]
00000000003bdaf8	sxtb	w10, w9
00000000003bdafc	ldp	x1, x8, [sp, #0x60]
00000000003bdb00	cmp	w10, #0x0
00000000003bdb04	csel	x11, x1, x23, lt
00000000003bdb08	csel	x9, x8, x9, lt
00000000003bdb0c	cbz	x9, 0x3bdb54
00000000003bdb10	mov	x2, #0x0
00000000003bdb14	ldrb	w12, [x11, x2]
00000000003bdb18	cmp	w12, #0x20
00000000003bdb1c	b.ne	0x3bdb30
00000000003bdb20	add	x2, x2, #0x1
00000000003bdb24	cmp	x9, x2
00000000003bdb28	b.ne	0x3bdb14
00000000003bdb2c	b	0x3bdb54
00000000003bdb30	cmn	x2, #0x1
00000000003bdb34	b.eq	0x3bdb54
00000000003bdb38	sub	x8, x11, #0x1
00000000003bdb3c	cbz	x9, 0x3bdb7c
00000000003bdb40	ldrb	w10, [x8, x9]
00000000003bdb44	sub	x9, x9, #0x1
00000000003bdb48	cmp	w10, #0x20
00000000003bdb4c	b.eq	0x3bdb3c
00000000003bdb50	b	0x3bdb80
00000000003bdb54	tbnz	w10, #0x1f, 0x3bdb6c
00000000003bdb58	ldr	q0, [sp, #0x60]
00000000003bdb5c	str	q0, [sp, #0x80]
00000000003bdb60	ldr	x8, [sp, #0x70]
00000000003bdb64	str	x8, [sp, #0x90]
00000000003bdb68	b	0x3bdb98
00000000003bdb6c	add	x0, sp, #0x80
00000000003bdb70	mov	x2, x8
00000000003bdb74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bdb78	b	0x3bdb98
00000000003bdb7c	mov	x9, #-0x1
00000000003bdb80	sub	x8, x9, x2
00000000003bdb84	add	x3, x8, #0x1
00000000003bdb88	add	x0, sp, #0x80
00000000003bdb8c	add	x1, sp, #0x60
00000000003bdb90	sub	x4, x29, #0x58
00000000003bdb94	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003bdb98	ldrsb	w8, [sp, #0x97]
00000000003bdb9c	tbnz	w8, #0x1f, 0x3bdbb8
00000000003bdba0	cmp	w8, #0x1
00000000003bdba4	b.ne	0x3bdbd4
00000000003bdba8	ldrb	w8, [sp, #0x80]
00000000003bdbac	cmp	w8, #0x58
00000000003bdbb0	cset	w24, eq
00000000003bdbb4	b	0x3bdbe4
00000000003bdbb8	ldp	x0, x8, [sp, #0x80]
00000000003bdbbc	cmp	x8, #0x1
00000000003bdbc0	b.ne	0x3bdbdc
00000000003bdbc4	ldrb	w8, [x0]
00000000003bdbc8	cmp	w8, #0x58
00000000003bdbcc	cset	w24, eq
00000000003bdbd0	b	0x3bdbe0
00000000003bdbd4	mov	w24, #0x0
00000000003bdbd8	b	0x3bdbe4
00000000003bdbdc	mov	w24, #0x0
00000000003bdbe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bdbe4	ldrsb	w8, [sp, #0x77]
00000000003bdbe8	tbz	w8, #0x1f, 0x3bdbf4
00000000003bdbec	ldr	x0, [sp, #0x60]
00000000003bdbf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bdbf4	ldursb	w8, [x29, #-0x71]
00000000003bdbf8	tbz	w8, #0x1f, 0x3bdc04
00000000003bdbfc	ldur	x0, [x29, #-0x88]
00000000003bdc00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bdc04	tbnz	w24, #0x0, 0x3bdc18
00000000003bdc08	add	w22, w22, #0x1
00000000003bdc0c	cmp	w22, #0x4
00000000003bdc10	b.ne	0x3bda84
00000000003bdc14	b	0x3bdeb8
00000000003bdc18	cmp	w22, #0x4
00000000003bdc1c	b.eq	0x3bdeb8
00000000003bdc20	adrp	x1, 629 ; 0x632000
00000000003bdc24	add	x1, x1, #0xf4 ; literal pool for: "VAR_DIM"
00000000003bdc28	mov	x0, x19
00000000003bdc2c	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bdc30	ldrsb	w8, [x0, #0x17]
00000000003bdc34	tbnz	w8, #0x1f, 0x3bdc4c
00000000003bdc38	ldr	q0, [x0]
00000000003bdc3c	ldr	x8, [x0, #0x10]
00000000003bdc40	str	x8, [sp, #0x50]
00000000003bdc44	str	q0, [sp, #0x40]
00000000003bdc48	b	0x3bdc58
00000000003bdc4c	ldp	x1, x2, [x0]
00000000003bdc50	add	x0, sp, #0x40
00000000003bdc54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bdc58	sub	x8, x29, #0x88
00000000003bdc5c	add	x0, sp, #0x40
00000000003bdc60	mov	x1, x22
00000000003bdc64	bl	__ZL6GetCSVNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000003bdc68	ldursb	w8, [x29, #-0x71]
00000000003bdc6c	tbnz	w8, #0x1f, 0x3bdc80
00000000003bdc70	sub	x0, x29, #0x88
00000000003bdc74	bl	0x575b78 ; symbol stub for: _atol
00000000003bdc78	mov	x23, x0
00000000003bdc7c	b	0x3bdc98
00000000003bdc80	ldur	x24, [x29, #-0x88]
00000000003bdc84	mov	x0, x24
00000000003bdc88	bl	0x575b78 ; symbol stub for: _atol
00000000003bdc8c	mov	x23, x0
00000000003bdc90	mov	x0, x24
00000000003bdc94	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 188 instructions)
```

### `JcampSimple::MakeUVVisIRSpectrum()`

- **符号原名**：`__ZN11JcampSimple19MakeUVVisIRSpectrumEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：320 行

```asm
00000000003bdf88	sub	sp, sp, #0x80
00000000003bdf8c	stp	d9, d8, [sp, #0x30]
00000000003bdf90	stp	x24, x23, [sp, #0x40]
00000000003bdf94	stp	x22, x21, [sp, #0x50]
00000000003bdf98	stp	x20, x19, [sp, #0x60]
00000000003bdf9c	stp	x29, x30, [sp, #0x70]
00000000003bdfa0	add	x29, sp, #0x70
00000000003bdfa4	mov	x20, x0
00000000003bdfa8	add	x19, x0, #0x8
00000000003bdfac	adrp	x1, 629 ; 0x632000
00000000003bdfb0	add	x1, x1, #0x7f ; literal pool for: "FIRSTX"
00000000003bdfb4	mov	x0, x19
00000000003bdfb8	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bdfbc	ldrb	w8, [x0, #0x17]
00000000003bdfc0	sxtb	w9, w8
00000000003bdfc4	ldr	x10, [x0, #0x8]
00000000003bdfc8	cmp	w9, #0x0
00000000003bdfcc	csel	x8, x10, x8, lt
00000000003bdfd0	cbz	x8, 0x3be328
00000000003bdfd4	adrp	x1, 629 ; 0x632000
00000000003bdfd8	add	x1, x1, #0x86 ; literal pool for: "LASTX"
00000000003bdfdc	mov	x0, x19
00000000003bdfe0	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bdfe4	ldrb	w8, [x0, #0x17]
00000000003bdfe8	sxtb	w9, w8
00000000003bdfec	ldr	x10, [x0, #0x8]
00000000003bdff0	cmp	w9, #0x0
00000000003bdff4	csel	x8, x10, x8, lt
00000000003bdff8	cbz	x8, 0x3be328
00000000003bdffc	adrp	x1, 629 ; 0x632000
00000000003be000	add	x1, x1, #0x8c ; literal pool for: "NPOINTS"
00000000003be004	mov	x0, x19
00000000003be008	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be00c	ldrb	w8, [x0, #0x17]
00000000003be010	sxtb	w9, w8
00000000003be014	ldr	x10, [x0, #0x8]
00000000003be018	cmp	w9, #0x0
00000000003be01c	csel	x8, x10, x8, lt
00000000003be020	cbz	x8, 0x3be328
00000000003be024	adrp	x1, 628 ; 0x632000
00000000003be028	add	x1, x1, #0x55 ; literal pool for: "XYDATA"
00000000003be02c	mov	x0, x19
00000000003be030	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be034	ldrb	w8, [x0, #0x17]
00000000003be038	sxtb	w9, w8
00000000003be03c	ldr	x10, [x0, #0x8]
00000000003be040	cmp	w9, #0x0
00000000003be044	csel	x8, x10, x8, lt
00000000003be048	cbz	x8, 0x3be328
00000000003be04c	adrp	x1, 628 ; 0x632000
00000000003be050	add	x1, x1, #0x6f ; literal pool for: "XFACTOR"
00000000003be054	mov	x0, x19
00000000003be058	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be05c	ldrb	w8, [x0, #0x17]
00000000003be060	sxtb	w9, w8
00000000003be064	ldr	x10, [x0, #0x8]
00000000003be068	cmp	w9, #0x0
00000000003be06c	csel	x8, x10, x8, lt
00000000003be070	cbz	x8, 0x3be328
00000000003be074	adrp	x1, 628 ; 0x632000
00000000003be078	add	x1, x1, #0x77 ; literal pool for: "YFACTOR"
00000000003be07c	mov	x0, x19
00000000003be080	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be084	ldrb	w8, [x0, #0x17]
00000000003be088	sxtb	w9, w8
00000000003be08c	ldr	x10, [x0, #0x8]
00000000003be090	cmp	w9, #0x0
00000000003be094	csel	x8, x10, x8, lt
00000000003be098	cbz	x8, 0x3be328
00000000003be09c	adrp	x1, 627 ; 0x631000
00000000003be0a0	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003be0a4	mov	x0, x19
00000000003be0a8	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be0ac	mov	x21, x0
00000000003be0b0	adrp	x1, 628 ; 0x632000
00000000003be0b4	add	x1, x1, #0x21 ; literal pool for: "UV/VIS SPECTRUM"
00000000003be0b8	add	x0, sp, #0x18
00000000003be0bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003be0c0	add	x1, sp, #0x18
00000000003be0c4	mov	x0, x21
00000000003be0c8	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003be0cc	tbz	w0, #0x0, 0x3be0d8
00000000003be0d0	mov	w21, #0x1
00000000003be0d4	b	0x3be11c
00000000003be0d8	adrp	x1, 627 ; 0x631000
00000000003be0dc	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003be0e0	mov	x0, x19
00000000003be0e4	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be0e8	mov	x21, x0
00000000003be0ec	adrp	x1, 628 ; 0x632000
00000000003be0f0	add	x1, x1, #0x31 ; literal pool for: "UV-VIS SPECTRUM"
00000000003be0f4	mov	x0, sp
00000000003be0f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003be0fc	mov	x1, sp
00000000003be100	mov	x0, x21
00000000003be104	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003be108	mov	x21, x0
00000000003be10c	ldrsb	w8, [sp, #0x17]
00000000003be110	tbz	w8, #0x1f, 0x3be11c
00000000003be114	ldr	x0, [sp]
00000000003be118	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003be11c	ldrsb	w8, [sp, #0x2f]
00000000003be120	tbz	w8, #0x1f, 0x3be12c
00000000003be124	ldr	x0, [sp, #0x18]
00000000003be128	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003be12c	cbz	w21, 0x3be288
00000000003be130	mov	w0, #0x78
00000000003be134	bl	0x5759bc ; symbol stub for: __Znwm
00000000003be138	mov	x21, x0
00000000003be13c	str	wzr, [x0, #0x8]
00000000003be140	movi.2d	v0, #0000000000000000
00000000003be144	stp	q0, q0, [x0, #0x10]
00000000003be148	stp	q0, q0, [x0, #0x30]
00000000003be14c	stp	q0, q0, [x0, #0x50]
00000000003be150	str	xzr, [x0, #0x70]
00000000003be154	adrp	x8, 742 ; 0x6a4000
00000000003be158	add	x8, x8, #0x48
00000000003be15c	add	x8, x8, #0x10
00000000003be160	str	x8, [x0]
00000000003be164	adrp	x1, 628 ; 0x632000
00000000003be168	add	x1, x1, #0x8c ; literal pool for: "NPOINTS"
00000000003be16c	mov	x0, x19
00000000003be170	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be174	ldrsb	w8, [x0, #0x17]
00000000003be178	ldr	x9, [x0]
00000000003be17c	cmp	w8, #0x0
00000000003be180	csel	x0, x9, x0, lt
00000000003be184	bl	0x575b78 ; symbol stub for: _atol
00000000003be188	mov	x22, x0
00000000003be18c	adrp	x1, 628 ; 0x632000
00000000003be190	add	x1, x1, #0x7f ; literal pool for: "FIRSTX"
00000000003be194	mov	x0, x19
00000000003be198	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be19c	ldrsb	w8, [x0, #0x17]
00000000003be1a0	ldr	x9, [x0]
00000000003be1a4	cmp	w8, #0x0
00000000003be1a8	csel	x0, x9, x0, lt
00000000003be1ac	bl	0x575b60 ; symbol stub for: _atof
00000000003be1b0	fmov	d8, d0
00000000003be1b4	adrp	x1, 628 ; 0x632000
00000000003be1b8	add	x1, x1, #0x86 ; literal pool for: "LASTX"
00000000003be1bc	mov	x0, x19
00000000003be1c0	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be1c4	ldrsb	w8, [x0, #0x17]
00000000003be1c8	ldr	x9, [x0]
00000000003be1cc	cmp	w8, #0x0
00000000003be1d0	csel	x0, x9, x0, lt
00000000003be1d4	bl	0x575b60 ; symbol stub for: _atof
00000000003be1d8	fsub	d0, d0, d8
00000000003be1dc	sub	w8, w22, #0x1
00000000003be1e0	scvtf	d1, w8
00000000003be1e4	fdiv	d0, d0, d1
00000000003be1e8	stp	d0, d8, [x21, #0x10]
00000000003be1ec	lsl	x8, x22, #32
00000000003be1f0	sbfiz	x9, x22, #3, #32
00000000003be1f4	cmp	x8, #0x0
00000000003be1f8	csinv	x0, x9, xzr, ge
00000000003be1fc	bl	0x5759b0 ; symbol stub for: __Znam
00000000003be200	mov	x23, x0
00000000003be204	mov	x0, x20
00000000003be208	mov	x1, x23
00000000003be20c	mov	x2, x22
00000000003be210	mov	w3, #0x0
00000000003be214	mov	w4, #0x0
00000000003be218	bl	__ZN11JcampSimple8ReadDataEPdiddbi
00000000003be21c	tbz	w0, #0x0, 0x3be310
00000000003be220	mov	x0, x21
00000000003be224	mov	x1, x22
00000000003be228	mov	x2, x23
00000000003be22c	bl	__ZN8Spectrum7SetDataEiPd
00000000003be230	mov	x0, x21
00000000003be234	bl	__ZN8Spectrum10RegularizeEv
00000000003be238	adrp	x1, 628 ; 0x632000
00000000003be23c	add	x1, x1, #0x9c ; literal pool for: "XUNITS"
00000000003be240	mov	x0, x19
00000000003be244	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be248	mov	x20, x0
00000000003be24c	adrp	x1, 628 ; 0x632000
00000000003be250	add	x1, x1, #0xa3 ; literal pool for: "1/CM"
00000000003be254	add	x0, sp, #0x18
00000000003be258	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003be25c	add	x1, sp, #0x18
00000000003be260	mov	x0, x20
00000000003be264	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003be268	mov	x20, x0
00000000003be26c	ldrsb	w8, [sp, #0x2f]
00000000003be270	tbz	w8, #0x1f, 0x3be27c
00000000003be274	ldr	x0, [sp, #0x18]
00000000003be278	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003be27c	tbz	w20, #0x0, 0x3be34c
00000000003be280	mov	w8, #0x1
00000000003be284	b	0x3be398
00000000003be288	adrp	x1, 627 ; 0x631000
00000000003be28c	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003be290	mov	x0, x19
00000000003be294	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be298	adrp	x1, 628 ; 0x632000
00000000003be29c	add	x1, x1, #0x94 ; literal pool for: "NMR"
00000000003be2a0	mov	x2, #0x0
00000000003be2a4	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findB8ue170006EPKcm
00000000003be2a8	mov	x21, #0x0
00000000003be2ac	cmn	x0, #0x1
00000000003be2b0	b.ne	0x3be32c
00000000003be2b4	adrp	x1, 627 ; 0x631000
00000000003be2b8	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003be2bc	mov	x0, x19
00000000003be2c0	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be2c4	adrp	x1, 628 ; 0x632000
00000000003be2c8	add	x1, x1, #0x98 ; literal pool for: "nmr"
00000000003be2cc	mov	x2, #0x0
00000000003be2d0	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findB8ue170006EPKcm
00000000003be2d4	mov	x21, #0x0
00000000003be2d8	cmn	x0, #0x1
00000000003be2dc	b.ne	0x3be32c
00000000003be2e0	mov	w0, #0x78
00000000003be2e4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003be2e8	mov	x21, x0
00000000003be2ec	str	wzr, [x0, #0x8]
00000000003be2f0	movi.2d	v0, #0000000000000000
00000000003be2f4	stp	q0, q0, [x0, #0x10]
00000000003be2f8	stp	q0, q0, [x0, #0x30]
00000000003be2fc	stp	q0, q0, [x0, #0x50]
00000000003be300	str	xzr, [x0, #0x70]
00000000003be304	adrp	x8, 710 ; 0x684000
00000000003be308	add	x8, x8, #0xd98
00000000003be30c	b	0x3be15c
00000000003be310	ldr	x8, [x21]
00000000003be314	ldr	x8, [x8, #0x8]
00000000003be318	mov	x0, x21
00000000003be31c	blr	x8
00000000003be320	mov	x0, x23
00000000003be324	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003be328	mov	x21, #0x0
00000000003be32c	mov	x0, x21
00000000003be330	ldp	x29, x30, [sp, #0x70]
00000000003be334	ldp	x20, x19, [sp, #0x60]
00000000003be338	ldp	x22, x21, [sp, #0x50]
00000000003be33c	ldp	x24, x23, [sp, #0x40]
00000000003be340	ldp	d9, d8, [sp, #0x30]
00000000003be344	add	sp, sp, #0x80
00000000003be348	ret
00000000003be34c	adrp	x1, 628 ; 0x632000
00000000003be350	add	x1, x1, #0x9c ; literal pool for: "XUNITS"
00000000003be354	mov	x0, x19
00000000003be358	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be35c	mov	x20, x0
00000000003be360	adrp	x1, 601 ; 0x617000
00000000003be364	add	x1, x1, #0x937 ; literal pool for: "PPM"
00000000003be368	add	x0, sp, #0x18
00000000003be36c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
; ... (truncated 70 instructions)
```

### `JcampSimple::IsSpectrum() const`

- **符号原名**：`__ZNK11JcampSimple10IsSpectrumEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：244 行

```asm
00000000003bd3d4	sub	sp, sp, #0x110
00000000003bd3d8	stp	x28, x27, [sp, #0xe0]
00000000003bd3dc	stp	x20, x19, [sp, #0xf0]
00000000003bd3e0	stp	x29, x30, [sp, #0x100]
00000000003bd3e4	add	x29, sp, #0x100
00000000003bd3e8	add	x19, x0, #0x8
00000000003bd3ec	adrp	x1, 628 ; 0x631000
00000000003bd3f0	add	x1, x1, #0xf96 ; literal pool for: "TITLE"
00000000003bd3f4	mov	x0, x19
00000000003bd3f8	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd3fc	mov	x20, x0
00000000003bd400	adrp	x1, 628 ; 0x631000
00000000003bd404	add	x1, x1, #0xfec ; literal pool for: "INFRARED SPECTRUM"
00000000003bd408	sub	x0, x29, #0x38
00000000003bd40c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd410	sub	x1, x29, #0x38
00000000003bd414	mov	x0, x20
00000000003bd418	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd41c	tbz	w0, #0x0, 0x3bd428
00000000003bd420	mov	w19, #0x1
00000000003bd424	b	0x3bd680
00000000003bd428	adrp	x1, 628 ; 0x631000
00000000003bd42c	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003bd430	mov	x0, x19
00000000003bd434	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd438	mov	x20, x0
00000000003bd43c	adrp	x1, 628 ; 0x631000
00000000003bd440	add	x1, x1, #0xfec ; literal pool for: "INFRARED SPECTRUM"
00000000003bd444	sub	x0, x29, #0x50
00000000003bd448	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd44c	sub	x1, x29, #0x50
00000000003bd450	mov	x0, x20
00000000003bd454	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd458	tbz	w0, #0x0, 0x3bd464
00000000003bd45c	mov	w19, #0x1
00000000003bd460	b	0x3bd670
00000000003bd464	adrp	x1, 628 ; 0x631000
00000000003bd468	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003bd46c	mov	x0, x19
00000000003bd470	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd474	mov	x20, x0
00000000003bd478	adrp	x1, 628 ; 0x631000
00000000003bd47c	add	x1, x1, #0xffe ; literal pool for: "NMR SPECTRUM"
00000000003bd480	sub	x0, x29, #0x68
00000000003bd484	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd488	sub	x1, x29, #0x68
00000000003bd48c	mov	x0, x20
00000000003bd490	bl	__ZN11JcampSimple8ContainsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd494	tbz	w0, #0x0, 0x3bd4a0
00000000003bd498	mov	w19, #0x1
00000000003bd49c	b	0x3bd660
00000000003bd4a0	adrp	x1, 628 ; 0x631000
00000000003bd4a4	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003bd4a8	mov	x0, x19
00000000003bd4ac	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd4b0	mov	x20, x0
00000000003bd4b4	adrp	x1, 629 ; 0x632000
00000000003bd4b8	add	x1, x1, #0xb ; literal pool for: "NMR FID"
00000000003bd4bc	add	x0, sp, #0x80
00000000003bd4c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd4c4	add	x1, sp, #0x80
00000000003bd4c8	mov	x0, x20
00000000003bd4cc	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd4d0	tbz	w0, #0x0, 0x3bd4dc
00000000003bd4d4	mov	w19, #0x1
00000000003bd4d8	b	0x3bd650
00000000003bd4dc	adrp	x1, 628 ; 0x631000
00000000003bd4e0	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003bd4e4	mov	x0, x19
00000000003bd4e8	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd4ec	mov	x20, x0
00000000003bd4f0	adrp	x1, 629 ; 0x632000
00000000003bd4f4	add	x1, x1, #0x13 ; literal pool for: "MASS SPECTRUM"
00000000003bd4f8	add	x0, sp, #0x68
00000000003bd4fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd500	add	x1, sp, #0x68
00000000003bd504	mov	x0, x20
00000000003bd508	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd50c	tbz	w0, #0x0, 0x3bd518
00000000003bd510	mov	w19, #0x1
00000000003bd514	b	0x3bd640
00000000003bd518	adrp	x1, 628 ; 0x631000
00000000003bd51c	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003bd520	mov	x0, x19
00000000003bd524	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd528	mov	x20, x0
00000000003bd52c	adrp	x1, 629 ; 0x632000
00000000003bd530	add	x1, x1, #0x21 ; literal pool for: "UV/VIS SPECTRUM"
00000000003bd534	add	x0, sp, #0x50
00000000003bd538	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd53c	add	x1, sp, #0x50
00000000003bd540	mov	x0, x20
00000000003bd544	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd548	tbz	w0, #0x0, 0x3bd554
00000000003bd54c	mov	w19, #0x1
00000000003bd550	b	0x3bd630
00000000003bd554	adrp	x1, 628 ; 0x631000
00000000003bd558	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003bd55c	mov	x0, x19
00000000003bd560	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd564	mov	x20, x0
00000000003bd568	adrp	x1, 629 ; 0x632000
00000000003bd56c	add	x1, x1, #0x31 ; literal pool for: "UV-VIS SPECTRUM"
00000000003bd570	add	x0, sp, #0x38
00000000003bd574	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd578	add	x1, sp, #0x38
00000000003bd57c	mov	x0, x20
00000000003bd580	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd584	tbz	w0, #0x0, 0x3bd590
00000000003bd588	mov	w19, #0x1
00000000003bd58c	b	0x3bd620
00000000003bd590	adrp	x1, 628 ; 0x631000
00000000003bd594	add	x1, x1, #0xf96 ; literal pool for: "TITLE"
00000000003bd598	mov	x0, x19
00000000003bd59c	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd5a0	mov	x20, x0
00000000003bd5a4	adrp	x1, 629 ; 0x632000
00000000003bd5a8	add	x1, x1, #0x41 ; literal pool for: "1D WINNMR"
00000000003bd5ac	add	x0, sp, #0x20
00000000003bd5b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd5b4	add	x1, sp, #0x20
00000000003bd5b8	mov	x0, x20
00000000003bd5bc	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd5c0	tbz	w0, #0x0, 0x3bd5cc
00000000003bd5c4	mov	w19, #0x1
00000000003bd5c8	b	0x3bd610
00000000003bd5cc	adrp	x1, 628 ; 0x631000
00000000003bd5d0	add	x1, x1, #0xf8d ; literal pool for: "DATATYPE"
00000000003bd5d4	mov	x0, x19
00000000003bd5d8	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003bd5dc	mov	x19, x0
00000000003bd5e0	adrp	x1, 629 ; 0x632000
00000000003bd5e4	add	x1, x1, #0x41 ; literal pool for: "1D WINNMR"
00000000003bd5e8	add	x0, sp, #0x8
00000000003bd5ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bd5f0	add	x1, sp, #0x8
00000000003bd5f4	mov	x0, x19
00000000003bd5f8	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003bd5fc	mov	x19, x0
00000000003bd600	ldrsb	w8, [sp, #0x1f]
00000000003bd604	tbz	w8, #0x1f, 0x3bd610
00000000003bd608	ldr	x0, [sp, #0x8]
00000000003bd60c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd610	ldrsb	w8, [sp, #0x37]
00000000003bd614	tbz	w8, #0x1f, 0x3bd620
00000000003bd618	ldr	x0, [sp, #0x20]
00000000003bd61c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd620	ldrsb	w8, [sp, #0x4f]
00000000003bd624	tbz	w8, #0x1f, 0x3bd630
00000000003bd628	ldr	x0, [sp, #0x38]
00000000003bd62c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd630	ldrsb	w8, [sp, #0x67]
00000000003bd634	tbz	w8, #0x1f, 0x3bd640
00000000003bd638	ldr	x0, [sp, #0x50]
00000000003bd63c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd640	ldrsb	w8, [sp, #0x7f]
00000000003bd644	tbz	w8, #0x1f, 0x3bd650
00000000003bd648	ldr	x0, [sp, #0x68]
00000000003bd64c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd650	ldrsb	w8, [sp, #0x97]
00000000003bd654	tbz	w8, #0x1f, 0x3bd660
00000000003bd658	ldr	x0, [sp, #0x80]
00000000003bd65c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd660	ldursb	w8, [x29, #-0x51]
00000000003bd664	tbz	w8, #0x1f, 0x3bd670
00000000003bd668	ldur	x0, [x29, #-0x68]
00000000003bd66c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd670	ldursb	w8, [x29, #-0x39]
00000000003bd674	tbz	w8, #0x1f, 0x3bd680
00000000003bd678	ldur	x0, [x29, #-0x50]
00000000003bd67c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd680	ldursb	w8, [x29, #-0x21]
00000000003bd684	tbz	w8, #0x1f, 0x3bd690
00000000003bd688	ldur	x0, [x29, #-0x38]
00000000003bd68c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd690	mov	x0, x19
00000000003bd694	ldp	x29, x30, [sp, #0x100]
00000000003bd698	ldp	x20, x19, [sp, #0xf0]
00000000003bd69c	ldp	x28, x27, [sp, #0xe0]
00000000003bd6a0	add	sp, sp, #0x110
00000000003bd6a4	ret
00000000003bd6a8	mov	x19, x0
00000000003bd6ac	ldrsb	w8, [sp, #0x1f]
00000000003bd6b0	tbz	w8, #0x1f, 0x3bd6cc
00000000003bd6b4	ldr	x0, [sp, #0x8]
00000000003bd6b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd6bc	b	0x3bd6cc
00000000003bd6c0	b	0x3bd6c8
00000000003bd6c4	b	0x3bd6e4
00000000003bd6c8	mov	x19, x0
00000000003bd6cc	ldrsb	w8, [sp, #0x37]
00000000003bd6d0	tbz	w8, #0x1f, 0x3bd6e8
00000000003bd6d4	ldr	x0, [sp, #0x20]
00000000003bd6d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd6dc	b	0x3bd6e8
00000000003bd6e0	b	0x3bd700
00000000003bd6e4	mov	x19, x0
00000000003bd6e8	ldrsb	w8, [sp, #0x4f]
00000000003bd6ec	tbz	w8, #0x1f, 0x3bd704
00000000003bd6f0	ldr	x0, [sp, #0x38]
00000000003bd6f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd6f8	b	0x3bd704
00000000003bd6fc	b	0x3bd71c
00000000003bd700	mov	x19, x0
00000000003bd704	ldrsb	w8, [sp, #0x67]
00000000003bd708	tbz	w8, #0x1f, 0x3bd720
00000000003bd70c	ldr	x0, [sp, #0x50]
00000000003bd710	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd714	b	0x3bd720
00000000003bd718	b	0x3bd738
00000000003bd71c	mov	x19, x0
00000000003bd720	ldrsb	w8, [sp, #0x7f]
00000000003bd724	tbz	w8, #0x1f, 0x3bd73c
00000000003bd728	ldr	x0, [sp, #0x68]
00000000003bd72c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd730	b	0x3bd73c
00000000003bd734	b	0x3bd754
00000000003bd738	mov	x19, x0
00000000003bd73c	ldrsb	w8, [sp, #0x97]
00000000003bd740	tbz	w8, #0x1f, 0x3bd758
00000000003bd744	ldr	x0, [sp, #0x80]
00000000003bd748	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd74c	b	0x3bd758
00000000003bd750	b	0x3bd770
00000000003bd754	mov	x19, x0
00000000003bd758	ldursb	w8, [x29, #-0x51]
00000000003bd75c	tbz	w8, #0x1f, 0x3bd774
00000000003bd760	ldur	x0, [x29, #-0x68]
00000000003bd764	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd768	b	0x3bd774
00000000003bd76c	b	0x3bd788
00000000003bd770	mov	x19, x0
00000000003bd774	ldursb	w8, [x29, #-0x39]
00000000003bd778	tbz	w8, #0x1f, 0x3bd78c
00000000003bd77c	ldur	x0, [x29, #-0x50]
00000000003bd780	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd784	b	0x3bd78c
00000000003bd788	mov	x19, x0
00000000003bd78c	ldursb	w8, [x29, #-0x21]
00000000003bd790	tbz	w8, #0x1f, 0x3bd79c
00000000003bd794	ldur	x0, [x29, #-0x38]
00000000003bd798	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bd79c	mov	x0, x19
00000000003bd7a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `JcampSimple::MakeNMRSpectrum()`

- **符号原名**：`__ZN11JcampSimple15MakeNMRSpectrumEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：198 行

```asm
00000000003be488	sub	sp, sp, #0x70
00000000003be48c	stp	d9, d8, [sp, #0x20]
00000000003be490	stp	x24, x23, [sp, #0x30]
00000000003be494	stp	x22, x21, [sp, #0x40]
00000000003be498	stp	x20, x19, [sp, #0x50]
00000000003be49c	stp	x29, x30, [sp, #0x60]
00000000003be4a0	add	x29, sp, #0x60
00000000003be4a4	mov	x21, x0
00000000003be4a8	add	x19, x0, #0x8
00000000003be4ac	adrp	x1, 628 ; 0x632000
00000000003be4b0	add	x1, x1, #0x7f ; literal pool for: "FIRSTX"
00000000003be4b4	mov	x0, x19
00000000003be4b8	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be4bc	ldrb	w8, [x0, #0x17]
00000000003be4c0	sxtb	w9, w8
00000000003be4c4	ldr	x10, [x0, #0x8]
00000000003be4c8	cmp	w9, #0x0
00000000003be4cc	csel	x8, x10, x8, lt
00000000003be4d0	cbz	x8, 0x3be708
00000000003be4d4	adrp	x1, 628 ; 0x632000
00000000003be4d8	add	x1, x1, #0x86 ; literal pool for: "LASTX"
00000000003be4dc	mov	x0, x19
00000000003be4e0	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be4e4	ldrb	w8, [x0, #0x17]
00000000003be4e8	sxtb	w9, w8
00000000003be4ec	ldr	x10, [x0, #0x8]
00000000003be4f0	cmp	w9, #0x0
00000000003be4f4	csel	x8, x10, x8, lt
00000000003be4f8	cbz	x8, 0x3be708
00000000003be4fc	adrp	x1, 628 ; 0x632000
00000000003be500	add	x1, x1, #0x8c ; literal pool for: "NPOINTS"
00000000003be504	mov	x0, x19
00000000003be508	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be50c	ldrb	w8, [x0, #0x17]
00000000003be510	sxtb	w9, w8
00000000003be514	ldr	x10, [x0, #0x8]
00000000003be518	cmp	w9, #0x0
00000000003be51c	csel	x8, x10, x8, lt
00000000003be520	cbz	x8, 0x3be708
00000000003be524	adrp	x1, 628 ; 0x632000
00000000003be528	add	x1, x1, #0x55 ; literal pool for: "XYDATA"
00000000003be52c	mov	x0, x19
00000000003be530	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be534	ldrb	w8, [x0, #0x17]
00000000003be538	sxtb	w9, w8
00000000003be53c	ldr	x10, [x0, #0x8]
00000000003be540	cmp	w9, #0x0
00000000003be544	csel	x8, x10, x8, lt
00000000003be548	cbz	x8, 0x3be708
00000000003be54c	adrp	x1, 628 ; 0x632000
00000000003be550	add	x1, x1, #0x6f ; literal pool for: "XFACTOR"
00000000003be554	mov	x0, x19
00000000003be558	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be55c	ldrb	w8, [x0, #0x17]
00000000003be560	sxtb	w9, w8
00000000003be564	ldr	x10, [x0, #0x8]
00000000003be568	cmp	w9, #0x0
00000000003be56c	csel	x8, x10, x8, lt
00000000003be570	cbz	x8, 0x3be708
00000000003be574	adrp	x1, 628 ; 0x632000
00000000003be578	add	x1, x1, #0x77 ; literal pool for: "YFACTOR"
00000000003be57c	mov	x0, x19
00000000003be580	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be584	ldrb	w8, [x0, #0x17]
00000000003be588	sxtb	w9, w8
00000000003be58c	ldr	x10, [x0, #0x8]
00000000003be590	cmp	w9, #0x0
00000000003be594	csel	x8, x10, x8, lt
00000000003be598	cbz	x8, 0x3be708
00000000003be59c	mov	w0, #0x78
00000000003be5a0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003be5a4	mov	x20, x0
00000000003be5a8	str	wzr, [x0, #0x8]
00000000003be5ac	movi.2d	v0, #0000000000000000
00000000003be5b0	stp	q0, q0, [x0, #0x10]
00000000003be5b4	stp	q0, q0, [x0, #0x30]
00000000003be5b8	stp	q0, q0, [x0, #0x50]
00000000003be5bc	str	xzr, [x0, #0x70]
00000000003be5c0	adrp	x24, 708 ; 0x682000
00000000003be5c4	add	x24, x24, #0x918
00000000003be5c8	add	x8, x24, #0x10
00000000003be5cc	str	x8, [x0]
00000000003be5d0	adrp	x1, 628 ; 0x632000
00000000003be5d4	add	x1, x1, #0x8c ; literal pool for: "NPOINTS"
00000000003be5d8	mov	x0, x19
00000000003be5dc	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be5e0	ldrsb	w8, [x0, #0x17]
00000000003be5e4	ldr	x9, [x0]
00000000003be5e8	cmp	w8, #0x0
00000000003be5ec	csel	x0, x9, x0, lt
00000000003be5f0	bl	0x575b78 ; symbol stub for: _atol
00000000003be5f4	mov	x22, x0
00000000003be5f8	adrp	x1, 628 ; 0x632000
00000000003be5fc	add	x1, x1, #0x7f ; literal pool for: "FIRSTX"
00000000003be600	mov	x0, x19
00000000003be604	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be608	ldrsb	w8, [x0, #0x17]
00000000003be60c	ldr	x9, [x0]
00000000003be610	cmp	w8, #0x0
00000000003be614	csel	x0, x9, x0, lt
00000000003be618	bl	0x575b60 ; symbol stub for: _atof
00000000003be61c	fmov	d8, d0
00000000003be620	adrp	x1, 628 ; 0x632000
00000000003be624	add	x1, x1, #0x86 ; literal pool for: "LASTX"
00000000003be628	mov	x0, x19
00000000003be62c	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be630	ldrsb	w8, [x0, #0x17]
00000000003be634	ldr	x9, [x0]
00000000003be638	cmp	w8, #0x0
00000000003be63c	csel	x0, x9, x0, lt
00000000003be640	bl	0x575b60 ; symbol stub for: _atof
00000000003be644	fsub	d0, d0, d8
00000000003be648	sub	w8, w22, #0x1
00000000003be64c	scvtf	d1, w8
00000000003be650	fdiv	d0, d0, d1
00000000003be654	stp	d0, d8, [x20, #0x10]
00000000003be658	lsl	x8, x22, #32
00000000003be65c	sbfiz	x9, x22, #3, #32
00000000003be660	cmp	x8, #0x0
00000000003be664	csinv	x0, x9, xzr, ge
00000000003be668	bl	0x5759b0 ; symbol stub for: __Znam
00000000003be66c	mov	x23, x0
00000000003be670	mov	x0, x21
00000000003be674	mov	x1, x23
00000000003be678	mov	x2, x22
00000000003be67c	mov	w3, #0x0
00000000003be680	mov	w4, #0x0
00000000003be684	bl	__ZN11JcampSimple8ReadDataEPdiddbi
00000000003be688	tbz	w0, #0x0, 0x3be6f4
00000000003be68c	mov	x0, x20
00000000003be690	mov	x1, x22
00000000003be694	mov	x2, x23
00000000003be698	bl	__ZN8Spectrum7SetDataEiPd
00000000003be69c	mov	x0, x20
00000000003be6a0	bl	__ZN8Spectrum10RegularizeEv
00000000003be6a4	adrp	x1, 628 ; 0x632000
00000000003be6a8	add	x1, x1, #0x9c ; literal pool for: "XUNITS"
00000000003be6ac	mov	x0, x19
00000000003be6b0	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be6b4	mov	x21, x0
00000000003be6b8	adrp	x1, 619 ; 0x629000
00000000003be6bc	add	x1, x1, #0xb08 ; literal pool for: "HZ"
00000000003be6c0	add	x0, sp, #0x8
00000000003be6c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003be6c8	add	x1, sp, #0x8
00000000003be6cc	mov	x0, x21
00000000003be6d0	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003be6d4	mov	x21, x0
00000000003be6d8	ldrsb	w8, [sp, #0x1f]
00000000003be6dc	tbz	w8, #0x1f, 0x3be6e8
00000000003be6e0	ldr	x0, [sp, #0x8]
00000000003be6e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003be6e8	cbz	w21, 0x3be72c
00000000003be6ec	mov	w8, #0x3
00000000003be6f0	b	0x3be778
00000000003be6f4	ldr	x8, [x24, #0x18]
00000000003be6f8	mov	x0, x20
00000000003be6fc	blr	x8
00000000003be700	mov	x0, x23
00000000003be704	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003be708	mov	x20, #0x0
00000000003be70c	mov	x0, x20
00000000003be710	ldp	x29, x30, [sp, #0x60]
00000000003be714	ldp	x20, x19, [sp, #0x50]
00000000003be718	ldp	x22, x21, [sp, #0x40]
00000000003be71c	ldp	x24, x23, [sp, #0x30]
00000000003be720	ldp	d9, d8, [sp, #0x20]
00000000003be724	add	sp, sp, #0x70
00000000003be728	ret
00000000003be72c	adrp	x1, 628 ; 0x632000
00000000003be730	add	x1, x1, #0x9c ; literal pool for: "XUNITS"
00000000003be734	mov	x0, x19
00000000003be738	bl	__ZNK22AssociativeStringArrayixEPKc
00000000003be73c	mov	x19, x0
00000000003be740	adrp	x1, 601 ; 0x617000
00000000003be744	add	x1, x1, #0x937 ; literal pool for: "PPM"
00000000003be748	add	x0, sp, #0x8
00000000003be74c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003be750	add	x1, sp, #0x8
00000000003be754	mov	x0, x19
00000000003be758	bl	__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003be75c	mov	x19, x0
00000000003be760	ldrsb	w8, [sp, #0x1f]
00000000003be764	tbz	w8, #0x1f, 0x3be770
00000000003be768	ldr	x0, [sp, #0x8]
00000000003be76c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003be770	cbz	w19, 0x3be70c
00000000003be774	mov	w8, #0x5
00000000003be778	str	w8, [x20, #0x5c]
00000000003be77c	b	0x3be70c
00000000003be780	b	0x3be784
00000000003be784	mov	x19, x0
00000000003be788	ldrsb	w8, [sp, #0x1f]
00000000003be78c	tbz	w8, #0x1f, 0x3be798
00000000003be790	ldr	x0, [sp, #0x8]
00000000003be794	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003be798	mov	x0, x19
00000000003be79c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `JcampSimple::Begins(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11JcampSimple6BeginsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000003be8d0	stp	x24, x23, [sp, #-0x40]!
00000000003be8d4	stp	x22, x21, [sp, #0x10]
00000000003be8d8	stp	x20, x19, [sp, #0x20]
00000000003be8dc	stp	x29, x30, [sp, #0x30]
00000000003be8e0	add	x29, sp, #0x30
00000000003be8e4	mov	x21, x1
00000000003be8e8	mov	x22, x0
00000000003be8ec	ldrb	w8, [x0, #0x17]
00000000003be8f0	sxtb	w23, w8
00000000003be8f4	ldr	x9, [x0, #0x8]
00000000003be8f8	cmp	w23, #0x0
00000000003be8fc	csel	x8, x9, x8, lt
00000000003be900	add	x0, x8, #0x1
00000000003be904	bl	0x5759b0 ; symbol stub for: __Znam
00000000003be908	mov	x19, x0
00000000003be90c	ldrb	w8, [x21, #0x17]
00000000003be910	sxtb	w24, w8
00000000003be914	ldr	x9, [x21, #0x8]
00000000003be918	cmp	w24, #0x0
00000000003be91c	csel	x8, x9, x8, lt
00000000003be920	add	x0, x8, #0x1
00000000003be924	bl	0x5759b0 ; symbol stub for: __Znam
00000000003be928	mov	x20, x0
00000000003be92c	cmp	w23, #0x0
00000000003be930	ldr	x8, [x22]
00000000003be934	csel	x1, x8, x22, lt
00000000003be938	mov	x0, x19
00000000003be93c	bl	0x5762b0 ; symbol stub for: _strcpy
00000000003be940	cmp	w24, #0x0
00000000003be944	ldr	x8, [x21]
00000000003be948	csel	x1, x8, x21, lt
00000000003be94c	mov	x0, x20
00000000003be950	bl	0x5762b0 ; symbol stub for: _strcpy
00000000003be954	mov	x21, x19
00000000003be958	mov	x22, x19
00000000003be95c	ldrb	w8, [x22]
00000000003be960	cmp	w8, #0x9
00000000003be964	b.eq	0x3be980
00000000003be968	cmp	w8, #0x20
00000000003be96c	b.eq	0x3be980
00000000003be970	cbz	w8, 0x3be988
00000000003be974	sxtb	w0, w8
00000000003be978	bl	0x575ae8 ; symbol stub for: ___tolower
00000000003be97c	strb	w0, [x21], #0x1
00000000003be980	add	x22, x22, #0x1
00000000003be984	b	0x3be95c
00000000003be988	strb	wzr, [x21]
00000000003be98c	mov	x21, x20
00000000003be990	mov	x22, x20
00000000003be994	ldrb	w8, [x22]
00000000003be998	cmp	w8, #0x9
00000000003be99c	b.eq	0x3be9b8
00000000003be9a0	cmp	w8, #0x20
00000000003be9a4	b.eq	0x3be9b8
00000000003be9a8	cbz	w8, 0x3be9c0
00000000003be9ac	sxtb	w0, w8
00000000003be9b0	bl	0x575ae8 ; symbol stub for: ___tolower
00000000003be9b4	strb	w0, [x21], #0x1
00000000003be9b8	add	x22, x22, #0x1
00000000003be9bc	b	0x3be994
00000000003be9c0	strb	wzr, [x21]
00000000003be9c4	mov	x0, x19
00000000003be9c8	bl	0x5762c8 ; symbol stub for: _strlen
00000000003be9cc	mov	x21, x0
00000000003be9d0	mov	x0, x20
00000000003be9d4	bl	0x5762c8 ; symbol stub for: _strlen
00000000003be9d8	cmp	x0, x21
00000000003be9dc	csel	x2, x0, x21, lo
00000000003be9e0	mov	x0, x19
00000000003be9e4	mov	x1, x20
00000000003be9e8	bl	0x5762d4 ; symbol stub for: _strncmp
00000000003be9ec	mov	x21, x0
00000000003be9f0	mov	x0, x19
00000000003be9f4	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003be9f8	mov	x0, x20
00000000003be9fc	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003bea00	cmp	w21, #0x0
00000000003bea04	cset	w0, eq
00000000003bea08	ldp	x29, x30, [sp, #0x30]
00000000003bea0c	ldp	x20, x19, [sp, #0x20]
00000000003bea10	ldp	x22, x21, [sp, #0x10]
00000000003bea14	ldp	x24, x23, [sp], #0x40
00000000003bea18	ret
```

### `JcampSimple::AreEqual(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11JcampSimple8AreEqualERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000003be7a0	stp	x24, x23, [sp, #-0x40]!
00000000003be7a4	stp	x22, x21, [sp, #0x10]
00000000003be7a8	stp	x20, x19, [sp, #0x20]
00000000003be7ac	stp	x29, x30, [sp, #0x30]
00000000003be7b0	add	x29, sp, #0x30
00000000003be7b4	mov	x21, x1
00000000003be7b8	mov	x22, x0
00000000003be7bc	ldrb	w8, [x0, #0x17]
00000000003be7c0	sxtb	w23, w8
00000000003be7c4	ldr	x9, [x0, #0x8]
00000000003be7c8	cmp	w23, #0x0
00000000003be7cc	csel	x8, x9, x8, lt
00000000003be7d0	add	x0, x8, #0x1
00000000003be7d4	bl	0x5759b0 ; symbol stub for: __Znam
00000000003be7d8	mov	x19, x0
00000000003be7dc	ldrb	w8, [x21, #0x17]
00000000003be7e0	sxtb	w24, w8
00000000003be7e4	ldr	x9, [x21, #0x8]
00000000003be7e8	cmp	w24, #0x0
00000000003be7ec	csel	x8, x9, x8, lt
00000000003be7f0	add	x0, x8, #0x1
00000000003be7f4	bl	0x5759b0 ; symbol stub for: __Znam
00000000003be7f8	mov	x20, x0
00000000003be7fc	cmp	w23, #0x0
00000000003be800	ldr	x8, [x22]
00000000003be804	csel	x1, x8, x22, lt
00000000003be808	mov	x0, x19
00000000003be80c	bl	0x5762b0 ; symbol stub for: _strcpy
00000000003be810	cmp	w24, #0x0
00000000003be814	ldr	x8, [x21]
00000000003be818	csel	x1, x8, x21, lt
00000000003be81c	mov	x0, x20
00000000003be820	bl	0x5762b0 ; symbol stub for: _strcpy
00000000003be824	mov	x21, x19
00000000003be828	mov	x22, x19
00000000003be82c	ldrb	w8, [x22]
00000000003be830	cmp	w8, #0x9
00000000003be834	b.eq	0x3be850
00000000003be838	cmp	w8, #0x20
00000000003be83c	b.eq	0x3be850
00000000003be840	cbz	w8, 0x3be858
00000000003be844	sxtb	w0, w8
00000000003be848	bl	0x575ae8 ; symbol stub for: ___tolower
00000000003be84c	strb	w0, [x21], #0x1
00000000003be850	add	x22, x22, #0x1
00000000003be854	b	0x3be82c
00000000003be858	strb	wzr, [x21]
00000000003be85c	mov	x21, x20
00000000003be860	mov	x22, x20
00000000003be864	ldrb	w8, [x22]
00000000003be868	cmp	w8, #0x9
00000000003be86c	b.eq	0x3be888
00000000003be870	cmp	w8, #0x20
00000000003be874	b.eq	0x3be888
00000000003be878	cbz	w8, 0x3be890
00000000003be87c	sxtb	w0, w8
00000000003be880	bl	0x575ae8 ; symbol stub for: ___tolower
00000000003be884	strb	w0, [x21], #0x1
00000000003be888	add	x22, x22, #0x1
00000000003be88c	b	0x3be864
00000000003be890	strb	wzr, [x21]
00000000003be894	mov	x0, x19
00000000003be898	mov	x1, x20
00000000003be89c	bl	0x5762a4 ; symbol stub for: _strcmp
00000000003be8a0	mov	x21, x0
00000000003be8a4	mov	x0, x19
00000000003be8a8	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003be8ac	mov	x0, x20
00000000003be8b0	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003be8b4	cmp	w21, #0x0
00000000003be8b8	cset	w0, eq
00000000003be8bc	ldp	x29, x30, [sp, #0x30]
00000000003be8c0	ldp	x20, x19, [sp, #0x20]
00000000003be8c4	ldp	x22, x21, [sp, #0x10]
00000000003be8c8	ldp	x24, x23, [sp], #0x40
00000000003be8cc	ret
```

### `JcampSimple::Contains(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11JcampSimple8ContainsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000003bea1c	stp	x24, x23, [sp, #-0x40]!
00000000003bea20	stp	x22, x21, [sp, #0x10]
00000000003bea24	stp	x20, x19, [sp, #0x20]
00000000003bea28	stp	x29, x30, [sp, #0x30]
00000000003bea2c	add	x29, sp, #0x30
00000000003bea30	mov	x21, x1
00000000003bea34	mov	x22, x0
00000000003bea38	ldrb	w8, [x0, #0x17]
00000000003bea3c	sxtb	w23, w8
00000000003bea40	ldr	x9, [x0, #0x8]
00000000003bea44	cmp	w23, #0x0
00000000003bea48	csel	x8, x9, x8, lt
00000000003bea4c	add	x0, x8, #0x1
00000000003bea50	bl	0x5759b0 ; symbol stub for: __Znam
00000000003bea54	mov	x19, x0
00000000003bea58	ldrb	w8, [x21, #0x17]
00000000003bea5c	sxtb	w24, w8
00000000003bea60	ldr	x9, [x21, #0x8]
00000000003bea64	cmp	w24, #0x0
00000000003bea68	csel	x8, x9, x8, lt
00000000003bea6c	add	x0, x8, #0x1
00000000003bea70	bl	0x5759b0 ; symbol stub for: __Znam
00000000003bea74	mov	x20, x0
00000000003bea78	cmp	w23, #0x0
00000000003bea7c	ldr	x8, [x22]
00000000003bea80	csel	x1, x8, x22, lt
00000000003bea84	mov	x0, x19
00000000003bea88	bl	0x5762b0 ; symbol stub for: _strcpy
00000000003bea8c	cmp	w24, #0x0
00000000003bea90	ldr	x8, [x21]
00000000003bea94	csel	x1, x8, x21, lt
00000000003bea98	mov	x0, x20
00000000003bea9c	bl	0x5762b0 ; symbol stub for: _strcpy
00000000003beaa0	mov	x21, x19
00000000003beaa4	mov	x22, x19
00000000003beaa8	ldrb	w8, [x22]
00000000003beaac	cmp	w8, #0x9
00000000003beab0	b.eq	0x3beacc
00000000003beab4	cmp	w8, #0x20
00000000003beab8	b.eq	0x3beacc
00000000003beabc	cbz	w8, 0x3bead4
00000000003beac0	sxtb	w0, w8
00000000003beac4	bl	0x575ae8 ; symbol stub for: ___tolower
00000000003beac8	strb	w0, [x21], #0x1
00000000003beacc	add	x22, x22, #0x1
00000000003bead0	b	0x3beaa8
00000000003bead4	strb	wzr, [x21]
00000000003bead8	mov	x21, x20
00000000003beadc	mov	x22, x20
00000000003beae0	ldrb	w8, [x22]
00000000003beae4	cmp	w8, #0x9
00000000003beae8	b.eq	0x3beb04
00000000003beaec	cmp	w8, #0x20
00000000003beaf0	b.eq	0x3beb04
00000000003beaf4	cbz	w8, 0x3beb0c
00000000003beaf8	sxtb	w0, w8
00000000003beafc	bl	0x575ae8 ; symbol stub for: ___tolower
00000000003beb00	strb	w0, [x21], #0x1
00000000003beb04	add	x22, x22, #0x1
00000000003beb08	b	0x3beae0
00000000003beb0c	strb	wzr, [x21]
00000000003beb10	mov	x0, x19
00000000003beb14	mov	x1, x20
00000000003beb18	bl	0x5762ec ; symbol stub for: _strstr
00000000003beb1c	mov	x21, x0
00000000003beb20	mov	x0, x19
00000000003beb24	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003beb28	mov	x0, x20
00000000003beb2c	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003beb30	cmp	x21, #0x0
00000000003beb34	cset	w0, ne
00000000003beb38	ldp	x29, x30, [sp, #0x30]
00000000003beb3c	ldp	x20, x19, [sp, #0x20]
00000000003beb40	ldp	x22, x21, [sp, #0x10]
00000000003beb44	ldp	x24, x23, [sp], #0x40
00000000003beb48	ret
```

### `JcampSimple::JcampSimple(AssociativeStringArray&)`

- **符号原名**：`__ZN11JcampSimpleC2ER22AssociativeStringArray`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003bf918	stp	x20, x19, [sp, #-0x20]!
00000000003bf91c	stp	x29, x30, [sp, #0x10]
00000000003bf920	add	x29, sp, #0x10
00000000003bf924	mov	x19, x0
00000000003bf928	adrp	x8, 740 ; 0x6a3000
00000000003bf92c	add	x8, x8, #0xfe8
00000000003bf930	add	x8, x8, #0x10
00000000003bf934	str	x8, [x0]
00000000003bf938	adrp	x8, 740 ; 0x6a3000
00000000003bf93c	add	x8, x8, #0xfb8
00000000003bf940	add	x8, x8, #0x10
00000000003bf944	mov	x20, x0
00000000003bf948	str	x8, [x20, #0x8]!
00000000003bf94c	str	xzr, [x0, #0x10]
00000000003bf950	str	wzr, [x0, #0x18]
00000000003bf954	movi.2d	v0, #0000000000000000
00000000003bf958	stp	q0, q0, [x0, #0x20]
00000000003bf95c	str	q0, [x0, #0x40]
00000000003bf960	mov	x0, x20
00000000003bf964	bl	__ZN22AssociativeStringArrayaSERKS_
00000000003bf968	str	wzr, [x19, #0x50]
00000000003bf96c	mov	x0, x19
00000000003bf970	ldp	x29, x30, [sp, #0x10]
00000000003bf974	ldp	x20, x19, [sp], #0x20
00000000003bf978	ret
00000000003bf97c	mov	x19, x0
00000000003bf980	mov	x0, x20
00000000003bf984	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bf988	mov	x0, x19
00000000003bf98c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `JcampSimple::~JcampSimple()`

- **符号原名**：`__ZN11JcampSimpleD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000003bd298	stp	x20, x19, [sp, #-0x20]!
00000000003bd29c	stp	x29, x30, [sp, #0x10]
00000000003bd2a0	add	x29, sp, #0x10
00000000003bd2a4	mov	x19, x0
00000000003bd2a8	adrp	x8, 742 ; 0x6a3000
00000000003bd2ac	add	x8, x8, #0xfe8
00000000003bd2b0	add	x8, x8, #0x10
00000000003bd2b4	str	x8, [x0], #0x8
00000000003bd2b8	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bd2bc	mov	x0, x19
00000000003bd2c0	ldp	x29, x30, [sp, #0x10]
00000000003bd2c4	ldp	x20, x19, [sp], #0x20
00000000003bd2c8	ret
```

### `JcampSimple::~JcampSimple()`

- **符号原名**：`__ZN11JcampSimpleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000003bf990	stp	x20, x19, [sp, #-0x20]!
00000000003bf994	stp	x29, x30, [sp, #0x10]
00000000003bf998	add	x29, sp, #0x10
00000000003bf99c	mov	x19, x0
00000000003bf9a0	adrp	x8, 740 ; 0x6a3000
00000000003bf9a4	add	x8, x8, #0xfe8
00000000003bf9a8	add	x8, x8, #0x10
00000000003bf9ac	str	x8, [x0], #0x8
00000000003bf9b0	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bf9b4	mov	x0, x19
00000000003bf9b8	ldp	x29, x30, [sp, #0x10]
00000000003bf9bc	ldp	x20, x19, [sp], #0x20
00000000003bf9c0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


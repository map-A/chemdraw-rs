# 类反汇编规范：`WebFontAttributes`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `WebFontAttributes::~WebFontAttributes()` | 20 | Medium |
| `WebFontAttributes::WebFontAttributes(Font const&, double)` | 159 | Complex |
| `WebFontAttributes::WebFontAttributes(Font const&, double)` | 1 | Trivial/Inline |
| `WebFontAttributes::GetCssStyle() const` | 92 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `WebFontAttributes::WebFontAttributes(Font const&, double)`

- **符号原名**：`__ZN17WebFontAttributesC2ERK4Fontd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：159 行

```asm
00000000002beb7c	sub	sp, sp, #0x70
00000000002beb80	stp	d9, d8, [sp, #0x20]
00000000002beb84	stp	x24, x23, [sp, #0x30]
00000000002beb88	stp	x22, x21, [sp, #0x40]
00000000002beb8c	stp	x20, x19, [sp, #0x50]
00000000002beb90	stp	x29, x30, [sp, #0x60]
00000000002beb94	add	x29, sp, #0x60
00000000002beb98	fmov	d8, d0
00000000002beb9c	mov	x22, x1
00000000002beba0	mov	x19, x0
00000000002beba4	stp	xzr, xzr, [x0, #0x8]
00000000002beba8	str	xzr, [x0]
00000000002bebac	movi.2d	v0, #0000000000000000
00000000002bebb0	mov	x20, x0
00000000002bebb4	str	q0, [x20, #0x20]!
00000000002bebb8	add	x21, x0, #0x38
00000000002bebbc	stp	q0, q0, [x0, #0x30]
00000000002bebc0	ldrb	w24, [x1, #0x10]
00000000002bebc4	add	x8, sp, #0x8
00000000002bebc8	mov	x0, x1
00000000002bebcc	bl	__ZNK4Font13GetFamilyNameEv
00000000002bebd0	ldrsb	w8, [x19, #0x17]
00000000002bebd4	tbz	w8, #0x1f, 0x2bebe0
00000000002bebd8	ldr	x0, [x19]
00000000002bebdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bebe0	ldur	q0, [sp, #0x8]
00000000002bebe4	str	q0, [x19]
00000000002bebe8	ldr	x8, [sp, #0x18]
00000000002bebec	str	x8, [x19, #0x10]
00000000002bebf0	adrp	x1, 874 ; 0x628000
00000000002bebf4	add	x1, x1, #0xd54 ; literal pool for: " italic"
00000000002bebf8	add	x0, sp, #0x8
00000000002bebfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002bec00	add	x1, sp, #0x8
00000000002bec04	mov	x0, x19
00000000002bec08	mov	w2, #0x0
00000000002bec0c	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000002bec10	mov	x23, x0
00000000002bec14	ldrsb	w8, [sp, #0x1f]
00000000002bec18	tbnz	w8, #0x1f, 0x2bec24
00000000002bec1c	cbnz	w23, 0x2bec30
00000000002bec20	b	0x2bec78
00000000002bec24	ldr	x0, [sp, #0x8]
00000000002bec28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bec2c	cbz	w23, 0x2bec78
00000000002bec30	adrp	x1, 874 ; 0x628000
00000000002bec34	add	x1, x1, #0xd54 ; literal pool for: " italic"
00000000002bec38	adrp	x2, 854 ; 0x614000
00000000002bec3c	add	x2, x2, #0xcff ; literal pool for: ""
00000000002bec40	add	x8, sp, #0x8
00000000002bec44	mov	x0, x19
00000000002bec48	mov	w3, #0x0
00000000002bec4c	mov	w4, #0x0
00000000002bec50	bl	0x5741f8 ; symbol stub for: __ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000002bec54	orr	w24, w24, #0x2
00000000002bec58	ldrsb	w8, [x19, #0x17]
00000000002bec5c	tbz	w8, #0x1f, 0x2bec68
00000000002bec60	ldr	x0, [x19]
00000000002bec64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bec68	ldur	q0, [sp, #0x8]
00000000002bec6c	str	q0, [x19]
00000000002bec70	ldr	x8, [sp, #0x18]
00000000002bec74	str	x8, [x19, #0x10]
00000000002bec78	adrp	x1, 874 ; 0x628000
00000000002bec7c	add	x1, x1, #0xd5c ; literal pool for: " bold"
00000000002bec80	add	x0, sp, #0x8
00000000002bec84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002bec88	add	x1, sp, #0x8
00000000002bec8c	mov	x0, x19
00000000002bec90	mov	w2, #0x0
00000000002bec94	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000002bec98	mov	x23, x0
00000000002bec9c	ldrsb	w8, [sp, #0x1f]
00000000002beca0	tbnz	w8, #0x1f, 0x2becac
00000000002beca4	cbnz	w23, 0x2becb8
00000000002beca8	b	0x2bed00
00000000002becac	ldr	x0, [sp, #0x8]
00000000002becb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002becb4	cbz	w23, 0x2bed00
00000000002becb8	adrp	x1, 874 ; 0x628000
00000000002becbc	add	x1, x1, #0xd5c ; literal pool for: " bold"
00000000002becc0	adrp	x2, 854 ; 0x614000
00000000002becc4	add	x2, x2, #0xcff ; literal pool for: ""
00000000002becc8	add	x8, sp, #0x8
00000000002beccc	mov	x0, x19
00000000002becd0	mov	w3, #0x0
00000000002becd4	mov	w4, #0x0
00000000002becd8	bl	0x5741f8 ; symbol stub for: __ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000002becdc	orr	w24, w24, #0x1
00000000002bece0	ldrsb	w8, [x19, #0x17]
00000000002bece4	tbz	w8, #0x1f, 0x2becf0
00000000002bece8	ldr	x0, [x19]
00000000002becec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002becf0	ldur	q0, [sp, #0x8]
00000000002becf4	str	q0, [x19]
00000000002becf8	ldr	x8, [sp, #0x18]
00000000002becfc	str	x8, [x19, #0x10]
00000000002bed00	adrp	x8, 874 ; 0x628000
00000000002bed04	add	x8, x8, #0xd62 ; literal pool for: "italic"
00000000002bed08	adrp	x23, 874 ; 0x628000
00000000002bed0c	add	x23, x23, #0xd69 ; literal pool for: "normal"
00000000002bed10	tst	w24, #0x2
00000000002bed14	csel	x1, x23, x8, eq
00000000002bed18	mov	x0, x20
00000000002bed1c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002bed20	adrp	x8, 874 ; 0x628000
00000000002bed24	add	x8, x8, #0xd70 ; literal pool for: "bold"
00000000002bed28	tst	w24, #0x1
00000000002bed2c	csel	x1, x23, x8, eq
00000000002bed30	mov	x0, x21
00000000002bed34	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002bed38	ldr	d0, [x22, #0x8]
00000000002bed3c	mov	x8, #0x4052000000000000
00000000002bed40	fmov	d1, x8
00000000002bed44	fdiv	d0, d0, d1
00000000002bed48	adrp	x8, 1036 ; 0x6ca000
00000000002bed4c	add	x8, x8, #0xb18
00000000002bed50	ldr	d1, [x8]
00000000002bed54	adrp	x8, 714 ; 0x588000
00000000002bed58	ldr	d2, [x8, #0x3b8]
00000000002bed5c	fdiv	d1, d2, d1
00000000002bed60	fmul	d0, d0, d1
00000000002bed64	fmul	d0, d0, d8
00000000002bed68	str	d0, [x19, #0x18]
00000000002bed6c	mov	x0, x19
00000000002bed70	ldp	x29, x30, [sp, #0x60]
00000000002bed74	ldp	x20, x19, [sp, #0x50]
00000000002bed78	ldp	x22, x21, [sp, #0x40]
00000000002bed7c	ldp	x24, x23, [sp, #0x30]
00000000002bed80	ldp	d9, d8, [sp, #0x20]
00000000002bed84	add	sp, sp, #0x70
00000000002bed88	ret
00000000002bed8c	b	0x2bedbc
00000000002bed90	b	0x2bedbc
00000000002bed94	b	0x2bed9c
00000000002bed98	b	0x2bedbc
00000000002bed9c	mov	x22, x0
00000000002beda0	ldrsb	w8, [sp, #0x1f]
00000000002beda4	tbz	w8, #0x1f, 0x2bedc0
00000000002beda8	ldr	x0, [sp, #0x8]
00000000002bedac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bedb0	b	0x2bedc0
00000000002bedb4	b	0x2bedbc
00000000002bedb8	b	0x2bedbc
00000000002bedbc	mov	x22, x0
00000000002bedc0	ldrsb	w8, [x19, #0x4f]
00000000002bedc4	tbz	w8, #0x1f, 0x2bedd0
00000000002bedc8	ldr	x0, [x21]
00000000002bedcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bedd0	ldrsb	w8, [x19, #0x37]
00000000002bedd4	tbz	w8, #0x1f, 0x2bede0
00000000002bedd8	ldr	x0, [x20]
00000000002beddc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bede0	ldrsb	w8, [x19, #0x17]
00000000002bede4	tbz	w8, #0x1f, 0x2bedf0
00000000002bede8	ldr	x0, [x19]
00000000002bedec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bedf0	mov	x0, x22
00000000002bedf4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `WebFontAttributes::GetCssStyle() const`

- **符号原名**：`__ZNK17WebFontAttributes11GetCssStyleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
00000000002bedfc	sub	sp, sp, #0x150
00000000002bee00	stp	x22, x21, [sp, #0x120]
00000000002bee04	stp	x20, x19, [sp, #0x130]
00000000002bee08	stp	x29, x30, [sp, #0x140]
00000000002bee0c	add	x29, sp, #0x140
00000000002bee10	mov	x20, x0
00000000002bee14	mov	x19, x8
00000000002bee18	add	x21, sp, #0x8
00000000002bee1c	add	x0, sp, #0x8
00000000002bee20	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002bee24	add	x0, x21, #0x10
00000000002bee28	mov	x8, x20
00000000002bee2c	ldr	x9, [x8, #0x20]!
00000000002bee30	ldrb	w10, [x8, #0x17]
00000000002bee34	sxtb	w11, w10
00000000002bee38	ldr	x12, [x8, #0x8]
00000000002bee3c	cmp	w11, #0x0
00000000002bee40	csel	x1, x9, x8, lt
00000000002bee44	csel	x2, x12, x10, lt
00000000002bee48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002bee4c	adrp	x1, 874 ; 0x628000
00000000002bee50	add	x1, x1, #0xd75 ; literal pool for: " normal "
00000000002bee54	mov	w2, #0x8
00000000002bee58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002bee5c	mov	x8, x20
00000000002bee60	ldr	x9, [x8, #0x38]!
00000000002bee64	ldrb	w10, [x8, #0x17]
00000000002bee68	sxtb	w11, w10
00000000002bee6c	ldr	x12, [x8, #0x8]
00000000002bee70	cmp	w11, #0x0
00000000002bee74	csel	x1, x9, x8, lt
00000000002bee78	csel	x2, x12, x10, lt
00000000002bee7c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002bee80	adrp	x1, 855 ; 0x615000
00000000002bee84	add	x1, x1, #0x774 ; literal pool for: " "
00000000002bee88	mov	w2, #0x1
00000000002bee8c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002bee90	ldr	d0, [x20, #0x18]
00000000002bee94	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000002bee98	adrp	x1, 874 ; 0x628000
00000000002bee9c	add	x1, x1, #0xd7e ; literal pool for: "px '"
00000000002beea0	mov	w2, #0x4
00000000002beea4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002beea8	ldrb	w8, [x20, #0x17]
00000000002beeac	sxtb	w9, w8
00000000002beeb0	ldp	x10, x11, [x20]
00000000002beeb4	cmp	w9, #0x0
00000000002beeb8	csel	x1, x10, x20, lt
00000000002beebc	csel	x2, x11, x8, lt
00000000002beec0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002beec4	adrp	x1, 856 ; 0x616000
00000000002beec8	add	x1, x1, #0x3e0 ; literal pool for: "'"
00000000002beecc	mov	w2, #0x1
00000000002beed0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002beed4	add	x21, sp, #0x8
00000000002beed8	add	x20, x21, #0x18
00000000002beedc	mov	x8, x19
00000000002beee0	mov	x0, x20
00000000002beee4	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002beee8	adrp	x19, 956 ; 0x67a000
00000000002beeec	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002beef0	ldr	x8, [x19]
00000000002beef4	str	x8, [sp, #0x8]
00000000002beef8	ldur	x8, [x8, #-0x18]
00000000002beefc	ldp	x9, x10, [x19, #0x40]
00000000002bef00	str	x9, [x21, x8]
00000000002bef04	adrp	x8, 956 ; 0x67a000
00000000002bef08	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002bef0c	add	x8, x8, #0x10
00000000002bef10	stp	x10, x8, [sp, #0x18]
00000000002bef14	ldrsb	w8, [sp, #0x77]
00000000002bef18	tbz	w8, #0x1f, 0x2bef24
00000000002bef1c	ldr	x0, [sp, #0x60]
00000000002bef20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bef24	mov	x0, x20
00000000002bef28	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002bef2c	add	x1, x19, #0x8
00000000002bef30	add	x19, sp, #0x8
00000000002bef34	add	x0, sp, #0x8
00000000002bef38	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000002bef3c	add	x0, x19, #0x80
00000000002bef40	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002bef44	ldp	x29, x30, [sp, #0x140]
00000000002bef48	ldp	x20, x19, [sp, #0x130]
00000000002bef4c	ldp	x22, x21, [sp, #0x120]
00000000002bef50	add	sp, sp, #0x150
00000000002bef54	ret
00000000002bef58	mov	x19, x0
00000000002bef5c	add	x0, sp, #0x8
00000000002bef60	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002bef64	mov	x0, x19
00000000002bef68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `WebFontAttributes::~WebFontAttributes()`

- **符号原名**：`__ZN17WebFontAttributesD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001a15c8	stp	x20, x19, [sp, #-0x20]!
00000000001a15cc	stp	x29, x30, [sp, #0x10]
00000000001a15d0	add	x29, sp, #0x10
00000000001a15d4	mov	x19, x0
00000000001a15d8	ldrsb	w8, [x0, #0x4f]
00000000001a15dc	tbz	w8, #0x1f, 0x1a15e8
00000000001a15e0	ldr	x0, [x19, #0x38]
00000000001a15e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a15e8	ldrsb	w8, [x19, #0x37]
00000000001a15ec	tbz	w8, #0x1f, 0x1a15f8
00000000001a15f0	ldr	x0, [x19, #0x20]
00000000001a15f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a15f8	ldrsb	w8, [x19, #0x17]
00000000001a15fc	tbz	w8, #0x1f, 0x1a1608
00000000001a1600	ldr	x0, [x19]
00000000001a1604	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a1608	mov	x0, x19
00000000001a160c	ldp	x29, x30, [sp, #0x10]
00000000001a1610	ldp	x20, x19, [sp], #0x20
00000000001a1614	ret
```


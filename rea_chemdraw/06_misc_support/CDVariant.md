# 类反汇编规范：`CDVariant`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：33

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDVariant::CDVariant(bool)` | 34 | Complex |
| `CDVariant::Init(CDVariantDataType)` | 9 | Medium |
| `CDVariant::CDVariant(bool)` | 1 | Trivial/Inline |
| `CDVariant::CDVariant(Tristate)` | 34 | Complex |
| `CDVariant::CDVariant(Tristate)` | 1 | Trivial/Inline |
| `CDVariant::CDVariant(int)` | 34 | Complex |
| `CDVariant::CDVariant(int)` | 1 | Trivial/Inline |
| `CDVariant::CDVariant(double)` | 41 | Complex |
| `CDVariant::CDVariant(double)` | 1 | Trivial/Inline |
| `CDVariant::CDVariant(CDColor const&)` | 36 | Complex |
| `CDVariant::CDVariant(CDColor const&)` | 1 | Trivial/Inline |
| `CDVariant::CDVariant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 37 | Complex |
| `CDVariant::CDVariant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDVariant::CDVariant(char const*)` | 38 | Complex |
| `CDVariant::CDVariant(char const*)` | 1 | Trivial/Inline |
| `CDVariant::CDVariant(__CFString const* const&)` | 37 | Complex |
| `CDVariant::CDVariant(__CFString const* const&)` | 1 | Trivial/Inline |
| `CDVariant::CDVariant()` | 30 | Medium |
| `CDVariant::CDVariant()` | 1 | Trivial/Inline |
| `CDVariant::CDVariant(CDVariant const&)` | 43 | Complex |
| `CDVariant::CDVariant(CDVariant const&)` | 1 | Trivial/Inline |
| `CDVariant::~CDVariant()` | 16 | Medium |
| `CDVariant::~CDVariant()` | 1 | Trivial/Inline |
| `CDVariant::operator<(CDVariant const&) const` | 145 | Complex |
| `CDVariant::AsUserString() const` | 48 | Complex |
| `CDVariant::AsColor() const` | 36 | Complex |
| `CDVariant::AsInt() const` | 64 | Complex |
| `CDVariant::AsDouble() const` | 64 | Complex |
| `CDVariant::AsBool() const` | 12 | Medium |
| `CDVariant::AsTristate() const` | 2 | Trivial/Inline |
| `CDVariant::AsString() const` | 128 | Complex |
| `CDVariant::operator==(CDVariant const&) const` | 158 | Complex |
| `CDVariant::operator=(CDVariant const&)` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDVariant::operator==(CDVariant const&) const`

- **符号原名**：`__ZNK9CDVarianteqERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：158 行

```asm
00000000001f3684	sub	sp, sp, #0x70
00000000001f3688	stp	d9, d8, [sp, #0x30]
00000000001f368c	stp	x22, x21, [sp, #0x40]
00000000001f3690	stp	x20, x19, [sp, #0x50]
00000000001f3694	stp	x29, x30, [sp, #0x60]
00000000001f3698	add	x29, sp, #0x60
00000000001f369c	mov	x19, x1
00000000001f36a0	mov	x20, x0
00000000001f36a4	bl	__ZN12_GLOBAL__N_118MostExpressiveTypeERK9CDVariantS2_
00000000001f36a8	cmp	w0, #0x7
00000000001f36ac	b.hi	0x1f3844
00000000001f36b0	mov	w8, w0
00000000001f36b4	adrp	x9, 925 ; 0x590000
00000000001f36b8	add	x9, x9, #0xabd
00000000001f36bc	adr	x10, #16
00000000001f36c0	ldrb	w11, [x9, x8]
00000000001f36c4	add	x10, x10, x11, lsl #2
00000000001f36c8	br	x10
00000000001f36cc	add	x8, sp, #0x18
00000000001f36d0	mov	x0, x20
00000000001f36d4	bl	__ZNK9CDVariant8AsStringEv
00000000001f36d8	mov	x8, sp
00000000001f36dc	mov	x0, x19
00000000001f36e0	bl	__ZNK9CDVariant8AsStringEv
00000000001f36e4	ldrb	w8, [sp, #0x2f]
00000000001f36e8	sxtb	w20, w8
00000000001f36ec	ldr	x9, [sp, #0x20]
00000000001f36f0	cmp	w20, #0x0
00000000001f36f4	csel	x2, x9, x8, lt
00000000001f36f8	ldrb	w9, [sp, #0x17]
00000000001f36fc	sxtb	w21, w9
00000000001f3700	ldr	x10, [sp, #0x8]
00000000001f3704	cmp	w21, #0x0
00000000001f3708	csel	x9, x10, x9, lt
00000000001f370c	cmp	x2, x9
00000000001f3710	b.ne	0x1f3878
00000000001f3714	ldr	x9, [sp]
00000000001f3718	cmp	w21, #0x0
00000000001f371c	mov	x10, sp
00000000001f3720	csel	x1, x9, x10, lt
00000000001f3724	tbnz	w20, #0x1f, 0x1f38b4
00000000001f3728	cbz	x2, 0x1f38cc
00000000001f372c	sub	x8, x8, #0x1
00000000001f3730	add	x9, sp, #0x18
00000000001f3734	ldrb	w10, [x9], #0x1
00000000001f3738	ldrb	w11, [x1], #0x1
00000000001f373c	cmp	w10, w11
00000000001f3740	cset	w19, eq
00000000001f3744	ccmp	x8, #0x0, #0x4, eq
00000000001f3748	sub	x8, x8, #0x1
00000000001f374c	b.ne	0x1f3734
00000000001f3750	tbnz	w21, #0x1f, 0x1f3880
00000000001f3754	tbz	w20, #0x7, 0x1f3898
00000000001f3758	b	0x1f3890
00000000001f375c	ldr	w21, [x20, #0x44]
00000000001f3760	mov	x0, x20
00000000001f3764	bl	__ZNK9CDVariant5AsIntEv
00000000001f3768	cmp	w21, #0x7
00000000001f376c	csetm	w8, eq
00000000001f3770	cmp	w0, w8
00000000001f3774	cset	w20, eq
00000000001f3778	ldr	w21, [x19, #0x44]
00000000001f377c	mov	x0, x19
00000000001f3780	bl	__ZNK9CDVariant5AsIntEv
00000000001f3784	cmp	w21, #0x7
00000000001f3788	csetm	w8, eq
00000000001f378c	cmp	w0, w8
00000000001f3790	cset	w8, ne
00000000001f3794	eor	w19, w20, w8
00000000001f3798	b	0x1f3898
00000000001f379c	mov	x0, x20
00000000001f37a0	bl	__ZNK9CDVariant5AsIntEv
00000000001f37a4	mov	x20, x0
00000000001f37a8	mov	x0, x19
00000000001f37ac	bl	__ZNK9CDVariant5AsIntEv
00000000001f37b0	cmp	w20, w0
00000000001f37b4	b	0x1f383c
00000000001f37b8	mov	x0, x20
00000000001f37bc	bl	__ZNK9CDVariant8AsDoubleEv
00000000001f37c0	fmov	d8, d0
00000000001f37c4	mov	x0, x19
00000000001f37c8	bl	__ZNK9CDVariant8AsDoubleEv
00000000001f37cc	fcmp	d8, d0
00000000001f37d0	b	0x1f383c
00000000001f37d4	ldr	w8, [x20]
00000000001f37d8	ldr	w9, [x19]
00000000001f37dc	cmp	w8, w9
00000000001f37e0	b	0x1f383c
00000000001f37e4	mov	x0, x19
00000000001f37e8	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f37ec	cbnz	x0, 0x1f37fc
00000000001f37f0	mov	x0, x20
00000000001f37f4	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f37f8	cbz	x0, 0x1f38d8
00000000001f37fc	mov	x0, x19
00000000001f3800	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f3804	cbz	x0, 0x1f3844
00000000001f3808	mov	x0, x20
00000000001f380c	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f3810	cbz	x0, 0x1f3844
00000000001f3814	mov	x0, x19
00000000001f3818	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f381c	mov	x19, x0
00000000001f3820	mov	x0, x20
00000000001f3824	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f3828	mov	x1, x0
00000000001f382c	mov	x0, x19
00000000001f3830	mov	x2, #0x0
00000000001f3834	bl	0x572908 ; symbol stub for: _CFStringCompare
00000000001f3838	cmp	x0, #0x0
00000000001f383c	cset	w19, eq
00000000001f3840	b	0x1f3898
00000000001f3844	mov	w19, #0x0
00000000001f3848	b	0x1f3898
00000000001f384c	add	x8, sp, #0x18
00000000001f3850	mov	x0, x20
00000000001f3854	bl	__ZNK9CDVariant7AsColorEv
00000000001f3858	mov	x8, sp
00000000001f385c	mov	x0, x19
00000000001f3860	bl	__ZNK9CDVariant7AsColorEv
00000000001f3864	add	x0, sp, #0x18
00000000001f3868	mov	x1, sp
00000000001f386c	bl	__ZNK7CDColoreqERKS_
00000000001f3870	mov	x19, x0
00000000001f3874	b	0x1f3898
00000000001f3878	mov	w19, #0x0
00000000001f387c	tbz	w21, #0x1f, 0x1f3754
00000000001f3880	ldr	x0, [sp]
00000000001f3884	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3888	ldrb	w20, [sp, #0x2f]
00000000001f388c	tbz	w20, #0x7, 0x1f3898
00000000001f3890	ldr	x0, [sp, #0x18]
00000000001f3894	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3898	mov	x0, x19
00000000001f389c	ldp	x29, x30, [sp, #0x60]
00000000001f38a0	ldp	x20, x19, [sp, #0x50]
00000000001f38a4	ldp	x22, x21, [sp, #0x40]
00000000001f38a8	ldp	d9, d8, [sp, #0x30]
00000000001f38ac	add	sp, sp, #0x70
00000000001f38b0	ret
00000000001f38b4	ldr	x0, [sp, #0x18]
00000000001f38b8	bl	0x575e84 ; symbol stub for: _memcmp
00000000001f38bc	cmp	w0, #0x0
00000000001f38c0	cset	w19, eq
00000000001f38c4	tbz	w21, #0x1f, 0x1f3754
00000000001f38c8	b	0x1f3880
00000000001f38cc	mov	w19, #0x1
00000000001f38d0	tbz	w21, #0x1f, 0x1f3754
00000000001f38d4	b	0x1f3880
00000000001f38d8	mov	w19, #0x1
00000000001f38dc	b	0x1f3898
00000000001f38e0	mov	x19, x0
00000000001f38e4	ldrsb	w8, [sp, #0x2f]
00000000001f38e8	tbz	w8, #0x1f, 0x1f38f4
00000000001f38ec	ldr	x0, [sp, #0x18]
00000000001f38f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f38f4	mov	x0, x19
00000000001f38f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::operator<(CDVariant const&) const`

- **符号原名**：`__ZNK9CDVariantltERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：145 行

```asm
00000000001f2e64	sub	sp, sp, #0x80
00000000001f2e68	stp	d9, d8, [sp, #0x30]
00000000001f2e6c	stp	x24, x23, [sp, #0x40]
00000000001f2e70	stp	x22, x21, [sp, #0x50]
00000000001f2e74	stp	x20, x19, [sp, #0x60]
00000000001f2e78	stp	x29, x30, [sp, #0x70]
00000000001f2e7c	add	x29, sp, #0x70
00000000001f2e80	mov	x19, x1
00000000001f2e84	mov	x20, x0
00000000001f2e88	bl	__ZN12_GLOBAL__N_118MostExpressiveTypeERK9CDVariantS2_
00000000001f2e8c	cmp	w0, #0x7
00000000001f2e90	b.hi	0x1f300c
00000000001f2e94	mov	w8, w0
00000000001f2e98	adrp	x9, 926 ; 0x590000
00000000001f2e9c	add	x9, x9, #0xab5
00000000001f2ea0	adr	x10, #16
00000000001f2ea4	ldrb	w11, [x9, x8]
00000000001f2ea8	add	x10, x10, x11, lsl #2
00000000001f2eac	br	x10
00000000001f2eb0	add	x22, sp, #0x18
00000000001f2eb4	add	x8, sp, #0x18
00000000001f2eb8	mov	x0, x20
00000000001f2ebc	bl	__ZNK9CDVariant8AsStringEv
00000000001f2ec0	mov	x23, sp
00000000001f2ec4	mov	x8, sp
00000000001f2ec8	mov	x0, x19
00000000001f2ecc	bl	__ZNK9CDVariant8AsStringEv
00000000001f2ed0	ldrsb	w24, [sp, #0x17]
00000000001f2ed4	ldp	x20, x8, [sp]
00000000001f2ed8	ldrb	w9, [sp, #0x2f]
00000000001f2edc	sxtb	w21, w9
00000000001f2ee0	ldp	x11, x10, [sp, #0x18]
00000000001f2ee4	cmp	w21, #0x0
00000000001f2ee8	csel	x19, x10, x9, lt
00000000001f2eec	csel	x0, x11, x22, lt
00000000001f2ef0	and	x9, x24, #0xff
00000000001f2ef4	cmp	w24, #0x0
00000000001f2ef8	csel	x22, x8, x9, lt
00000000001f2efc	csel	x1, x20, x23, lt
00000000001f2f00	cmp	x22, x19
00000000001f2f04	csel	x2, x22, x19, lo
00000000001f2f08	bl	0x575e84 ; symbol stub for: _memcmp
00000000001f2f0c	cmp	x19, x22
00000000001f2f10	cset	w8, lo
00000000001f2f14	cmp	w0, #0x0
00000000001f2f18	cset	w9, lt
00000000001f2f1c	csel	w19, w8, w9, eq
00000000001f2f20	tbnz	w24, #0x1f, 0x1f3040
00000000001f2f24	tbz	w21, #0x7, 0x1f306c
00000000001f2f28	b	0x1f3050
00000000001f2f2c	ldr	w21, [x20, #0x44]
00000000001f2f30	mov	x0, x20
00000000001f2f34	bl	__ZNK9CDVariant5AsIntEv
00000000001f2f38	mov	x20, x0
00000000001f2f3c	cmp	w21, #0x7
00000000001f2f40	csetm	w21, eq
00000000001f2f44	ldr	w22, [x19, #0x44]
00000000001f2f48	mov	x0, x19
00000000001f2f4c	bl	__ZNK9CDVariant5AsIntEv
00000000001f2f50	cmp	w22, #0x7
00000000001f2f54	csetm	w8, eq
00000000001f2f58	cmp	w20, w21
00000000001f2f5c	ccmp	w0, w8, #0x4, eq
00000000001f2f60	cset	w19, ne
00000000001f2f64	b	0x1f306c
00000000001f2f68	mov	x0, x20
00000000001f2f6c	bl	__ZNK9CDVariant5AsIntEv
00000000001f2f70	mov	x20, x0
00000000001f2f74	mov	x0, x19
00000000001f2f78	bl	__ZNK9CDVariant5AsIntEv
00000000001f2f7c	cmp	w20, w0
00000000001f2f80	b	0x1f2fb0
00000000001f2f84	mov	x0, x20
00000000001f2f88	bl	__ZNK9CDVariant8AsDoubleEv
00000000001f2f8c	fmov	d8, d0
00000000001f2f90	mov	x0, x19
00000000001f2f94	bl	__ZNK9CDVariant8AsDoubleEv
00000000001f2f98	fcmp	d8, d0
00000000001f2f9c	cset	w19, mi
00000000001f2fa0	b	0x1f306c
00000000001f2fa4	ldr	w8, [x20]
00000000001f2fa8	ldr	w9, [x19]
00000000001f2fac	cmp	w8, w9
00000000001f2fb0	cset	w19, lt
00000000001f2fb4	b	0x1f306c
00000000001f2fb8	mov	x0, x19
00000000001f2fbc	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f2fc0	cbnz	x0, 0x1f2fd0
00000000001f2fc4	mov	x0, x20
00000000001f2fc8	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f2fcc	cbz	x0, 0x1f300c
00000000001f2fd0	mov	x0, x19
00000000001f2fd4	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f2fd8	cbz	x0, 0x1f305c
00000000001f2fdc	mov	x0, x19
00000000001f2fe0	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f2fe4	mov	x19, x0
00000000001f2fe8	mov	x0, x20
00000000001f2fec	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f2ff0	mov	x1, x0
00000000001f2ff4	mov	x0, x19
00000000001f2ff8	mov	x2, #0x0
00000000001f2ffc	bl	0x572908 ; symbol stub for: _CFStringCompare
00000000001f3000	cmn	x0, #0x1
00000000001f3004	cset	w19, eq
00000000001f3008	b	0x1f306c
00000000001f300c	mov	w19, #0x0
00000000001f3010	b	0x1f306c
00000000001f3014	add	x8, sp, #0x18
00000000001f3018	mov	x0, x20
00000000001f301c	bl	__ZNK9CDVariant7AsColorEv
00000000001f3020	mov	x8, sp
00000000001f3024	mov	x0, x19
00000000001f3028	bl	__ZNK9CDVariant7AsColorEv
00000000001f302c	add	x0, sp, #0x18
00000000001f3030	mov	x1, sp
00000000001f3034	bl	__ZNK7CDColorltERKS_
00000000001f3038	mov	x19, x0
00000000001f303c	b	0x1f306c
00000000001f3040	mov	x0, x20
00000000001f3044	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3048	ldrb	w21, [sp, #0x2f]
00000000001f304c	tbz	w21, #0x7, 0x1f306c
00000000001f3050	ldr	x0, [sp, #0x18]
00000000001f3054	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3058	b	0x1f306c
00000000001f305c	mov	x0, x20
00000000001f3060	bl	__ZNK9CDVariant12AsUserStringEv
00000000001f3064	cbz	x0, 0x1f2fdc
00000000001f3068	mov	w19, #0x1
00000000001f306c	mov	x0, x19
00000000001f3070	ldp	x29, x30, [sp, #0x70]
00000000001f3074	ldp	x20, x19, [sp, #0x60]
00000000001f3078	ldp	x22, x21, [sp, #0x50]
00000000001f307c	ldp	x24, x23, [sp, #0x40]
00000000001f3080	ldp	d9, d8, [sp, #0x30]
00000000001f3084	add	sp, sp, #0x80
00000000001f3088	ret
00000000001f308c	mov	x19, x0
00000000001f3090	ldrsb	w8, [sp, #0x2f]
00000000001f3094	tbz	w8, #0x1f, 0x1f30a0
00000000001f3098	ldr	x0, [sp, #0x18]
00000000001f309c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f30a0	mov	x0, x19
00000000001f30a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::AsString() const`

- **符号原名**：`__ZNK9CDVariant8AsStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：128 行

```asm
00000000001f3484	sub	sp, sp, #0x160
00000000001f3488	stp	x24, x23, [sp, #0x120]
00000000001f348c	stp	x22, x21, [sp, #0x130]
00000000001f3490	stp	x20, x19, [sp, #0x140]
00000000001f3494	stp	x29, x30, [sp, #0x150]
00000000001f3498	add	x29, sp, #0x150
00000000001f349c	mov	x20, x0
00000000001f34a0	mov	x19, x8
00000000001f34a4	ldrb	w8, [x0, #0x32]
00000000001f34a8	cbnz	w8, 0x1f3618
00000000001f34ac	ldr	w8, [x20, #0x44]
00000000001f34b0	cbz	w8, 0x1f3518
00000000001f34b4	cmp	w8, #0x6
00000000001f34b8	b.eq	0x1f352c
00000000001f34bc	sub	x22, x29, #0x48
00000000001f34c0	cmp	w8, #0x5
00000000001f34c4	b.ne	0x1f3568
00000000001f34c8	ldr	x1, [x20, #0x28]
00000000001f34cc	mov	x0, sp
00000000001f34d0	bl	0x5734d8 ; symbol stub for: __ZN10UTF8StringC1EPK10__CFString
00000000001f34d4	sub	x8, x29, #0x48
00000000001f34d8	mov	x0, sp
00000000001f34dc	bl	0x574c00 ; symbol stub for: __ZNK14UTF8StringBase13GetUTF8StringEv
00000000001f34e0	add	x21, x20, #0x10
00000000001f34e4	ldrsb	w8, [x20, #0x27]
00000000001f34e8	tbz	w8, #0x1f, 0x1f34f4
00000000001f34ec	ldr	x0, [x21]
00000000001f34f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f34f4	ldr	q0, [x22]
00000000001f34f8	str	q0, [x21]
00000000001f34fc	ldur	x8, [x29, #-0x38]
00000000001f3500	str	x8, [x21, #0x10]
00000000001f3504	sturb	wzr, [x29, #-0x31]
00000000001f3508	sturb	wzr, [x29, #-0x48]
00000000001f350c	mov	x0, sp
00000000001f3510	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000001f3514	b	0x1f355c
00000000001f3518	add	x0, x20, #0x10
00000000001f351c	adrp	x1, 1057 ; 0x614000
00000000001f3520	add	x1, x1, #0xcff ; literal pool for: ""
00000000001f3524	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001f3528	b	0x1f3618
00000000001f352c	add	x0, x20, #0x34
00000000001f3530	mov	x8, sp
00000000001f3534	bl	__ZNK7CDColor9SerializeEv
00000000001f3538	add	x21, x20, #0x10
00000000001f353c	ldrsb	w8, [x20, #0x27]
00000000001f3540	tbz	w8, #0x1f, 0x1f354c
00000000001f3544	ldr	x0, [x21]
00000000001f3548	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f354c	ldr	q0, [sp]
00000000001f3550	str	q0, [x21]
00000000001f3554	ldr	x8, [sp, #0x10]
00000000001f3558	str	x8, [x21, #0x10]
00000000001f355c	mov	w8, #0x1
00000000001f3560	strb	w8, [x20, #0x32]
00000000001f3564	b	0x1f3618
00000000001f3568	mov	x21, sp
00000000001f356c	mov	x0, sp
00000000001f3570	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001f3574	ldr	d0, [x20, #0x8]
00000000001f3578	mov	x0, sp
00000000001f357c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001f3580	add	x21, x21, #0x8
00000000001f3584	sub	x8, x29, #0x48
00000000001f3588	mov	x0, x21
00000000001f358c	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001f3590	add	x23, x20, #0x10
00000000001f3594	ldrsb	w8, [x20, #0x27]
00000000001f3598	tbz	w8, #0x1f, 0x1f35a4
00000000001f359c	ldr	x0, [x23]
00000000001f35a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f35a4	ldr	q0, [x22]
00000000001f35a8	str	q0, [x23]
00000000001f35ac	ldur	x8, [x29, #-0x38]
00000000001f35b0	str	x8, [x23, #0x10]
00000000001f35b4	mov	w8, #0x1
00000000001f35b8	strb	w8, [x20, #0x32]
00000000001f35bc	adrp	x22, 1159 ; 0x67a000
00000000001f35c0	ldr	x22, [x22, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001f35c4	ldr	x8, [x22]
00000000001f35c8	str	x8, [sp]
00000000001f35cc	ldr	x9, [x22, #0x18]
00000000001f35d0	ldur	x8, [x8, #-0x18]
00000000001f35d4	mov	x23, sp
00000000001f35d8	str	x9, [x23, x8]
00000000001f35dc	adrp	x8, 1159 ; 0x67a000
00000000001f35e0	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001f35e4	add	x8, x8, #0x10
00000000001f35e8	str	x8, [sp, #0x8]
00000000001f35ec	ldrsb	w8, [sp, #0x5f]
00000000001f35f0	tbz	w8, #0x1f, 0x1f35fc
00000000001f35f4	ldr	x0, [sp, #0x48]
00000000001f35f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f35fc	mov	x0, x21
00000000001f3600	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001f3604	add	x1, x22, #0x8
00000000001f3608	mov	x0, sp
00000000001f360c	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000001f3610	add	x0, x23, #0x70
00000000001f3614	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001f3618	ldrsb	w8, [x20, #0x27]
00000000001f361c	tbnz	w8, #0x1f, 0x1f3638
00000000001f3620	add	x8, x20, #0x10
00000000001f3624	ldr	q0, [x8]
00000000001f3628	str	q0, [x19]
00000000001f362c	ldr	x8, [x8, #0x10]
00000000001f3630	str	x8, [x19, #0x10]
00000000001f3634	b	0x1f3644
00000000001f3638	ldp	x1, x2, [x20, #0x10]
00000000001f363c	mov	x0, x19
00000000001f3640	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001f3644	ldp	x29, x30, [sp, #0x150]
00000000001f3648	ldp	x20, x19, [sp, #0x140]
00000000001f364c	ldp	x22, x21, [sp, #0x130]
00000000001f3650	ldp	x24, x23, [sp, #0x120]
00000000001f3654	add	sp, sp, #0x160
00000000001f3658	ret
00000000001f365c	b	0x1f3660
00000000001f3660	mov	x19, x0
00000000001f3664	mov	x0, sp
00000000001f3668	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001f366c	b	0x1f367c
00000000001f3670	mov	x19, x0
00000000001f3674	mov	x0, sp
00000000001f3678	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000001f367c	mov	x0, x19
00000000001f3680	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::AsInt() const`

- **符号原名**：`__ZNK9CDVariant5AsIntEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000001f324c	sub	sp, sp, #0x160
00000000001f3250	stp	x22, x21, [sp, #0x130]
00000000001f3254	stp	x20, x19, [sp, #0x140]
00000000001f3258	stp	x29, x30, [sp, #0x150]
00000000001f325c	add	x29, sp, #0x150
00000000001f3260	mov	x19, x0
00000000001f3264	ldrb	w8, [x0, #0x30]
00000000001f3268	cbnz	w8, 0x1f3320
00000000001f326c	ldr	w8, [x19, #0x44]
00000000001f3270	and	w8, w8, #0xfffffffe
00000000001f3274	cmp	w8, #0x4
00000000001f3278	b.ne	0x1f3320
00000000001f327c	sub	x8, x29, #0x38
00000000001f3280	mov	x0, x19
00000000001f3284	bl	__ZNK9CDVariant8AsStringEv
00000000001f3288	ldursb	w8, [x29, #-0x21]
00000000001f328c	tbz	w8, #0x1f, 0x1f3298
00000000001f3290	ldur	x0, [x29, #-0x38]
00000000001f3294	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3298	add	x1, x19, #0x10
00000000001f329c	add	x20, sp, #0x8
00000000001f32a0	add	x0, sp, #0x8
00000000001f32a4	mov	w2, #0x8
00000000001f32a8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000001f32ac	add	x0, sp, #0x8
00000000001f32b0	mov	x1, x19
00000000001f32b4	bl	0x575620 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000001f32b8	mov	w8, #0x1
00000000001f32bc	strb	w8, [x19, #0x30]
00000000001f32c0	adrp	x21, 1159 ; 0x67a000
00000000001f32c4	ldr	x21, [x21, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001f32c8	ldr	x8, [x21]
00000000001f32cc	str	x8, [sp, #0x8]
00000000001f32d0	ldr	x9, [x21, #0x18]
00000000001f32d4	ldur	x8, [x8, #-0x18]
00000000001f32d8	str	x9, [x20, x8]
00000000001f32dc	add	x20, x20, #0x10
00000000001f32e0	adrp	x8, 1159 ; 0x67a000
00000000001f32e4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001f32e8	add	x8, x8, #0x10
00000000001f32ec	str	x8, [sp, #0x18]
00000000001f32f0	ldrsb	w8, [sp, #0x6f]
00000000001f32f4	tbz	w8, #0x1f, 0x1f3300
00000000001f32f8	ldr	x0, [sp, #0x58]
00000000001f32fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3300	mov	x0, x20
00000000001f3304	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001f3308	add	x1, x21, #0x8
00000000001f330c	add	x20, sp, #0x8
00000000001f3310	add	x0, sp, #0x8
00000000001f3314	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000001f3318	add	x0, x20, #0x78
00000000001f331c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001f3320	ldr	w0, [x19]
00000000001f3324	ldp	x29, x30, [sp, #0x150]
00000000001f3328	ldp	x20, x19, [sp, #0x140]
00000000001f332c	ldp	x22, x21, [sp, #0x130]
00000000001f3330	add	sp, sp, #0x160
00000000001f3334	ret
00000000001f3338	mov	x19, x0
00000000001f333c	add	x0, sp, #0x8
00000000001f3340	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001f3344	mov	x0, x19
00000000001f3348	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::AsDouble() const`

- **符号原名**：`__ZNK9CDVariant8AsDoubleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000001f334c	sub	sp, sp, #0x160
00000000001f3350	stp	x22, x21, [sp, #0x130]
00000000001f3354	stp	x20, x19, [sp, #0x140]
00000000001f3358	stp	x29, x30, [sp, #0x150]
00000000001f335c	add	x29, sp, #0x150
00000000001f3360	mov	x19, x0
00000000001f3364	ldrb	w8, [x0, #0x31]
00000000001f3368	cbnz	w8, 0x1f3420
00000000001f336c	ldr	w8, [x19, #0x44]
00000000001f3370	and	w8, w8, #0xfffffffe
00000000001f3374	cmp	w8, #0x4
00000000001f3378	b.ne	0x1f3420
00000000001f337c	sub	x8, x29, #0x38
00000000001f3380	mov	x0, x19
00000000001f3384	bl	__ZNK9CDVariant8AsStringEv
00000000001f3388	ldursb	w8, [x29, #-0x21]
00000000001f338c	tbz	w8, #0x1f, 0x1f3398
00000000001f3390	ldur	x0, [x29, #-0x38]
00000000001f3394	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3398	add	x1, x19, #0x10
00000000001f339c	add	x20, sp, #0x8
00000000001f33a0	add	x0, sp, #0x8
00000000001f33a4	mov	w2, #0x8
00000000001f33a8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000001f33ac	add	x1, x19, #0x8
00000000001f33b0	add	x0, sp, #0x8
00000000001f33b4	bl	0x575614 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000001f33b8	mov	w8, #0x1
00000000001f33bc	strb	w8, [x19, #0x31]
00000000001f33c0	adrp	x21, 1159 ; 0x67a000
00000000001f33c4	ldr	x21, [x21, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001f33c8	ldr	x8, [x21]
00000000001f33cc	str	x8, [sp, #0x8]
00000000001f33d0	ldr	x9, [x21, #0x18]
00000000001f33d4	ldur	x8, [x8, #-0x18]
00000000001f33d8	str	x9, [x20, x8]
00000000001f33dc	add	x20, x20, #0x10
00000000001f33e0	adrp	x8, 1159 ; 0x67a000
00000000001f33e4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001f33e8	add	x8, x8, #0x10
00000000001f33ec	str	x8, [sp, #0x18]
00000000001f33f0	ldrsb	w8, [sp, #0x6f]
00000000001f33f4	tbz	w8, #0x1f, 0x1f3400
00000000001f33f8	ldr	x0, [sp, #0x58]
00000000001f33fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3400	mov	x0, x20
00000000001f3404	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001f3408	add	x1, x21, #0x8
00000000001f340c	add	x20, sp, #0x8
00000000001f3410	add	x0, sp, #0x8
00000000001f3414	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000001f3418	add	x0, x20, #0x78
00000000001f341c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001f3420	ldr	d0, [x19, #0x8]
00000000001f3424	ldp	x29, x30, [sp, #0x150]
00000000001f3428	ldp	x20, x19, [sp, #0x140]
00000000001f342c	ldp	x22, x21, [sp, #0x130]
00000000001f3430	add	sp, sp, #0x160
00000000001f3434	ret
00000000001f3438	mov	x19, x0
00000000001f343c	add	x0, sp, #0x8
00000000001f3440	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001f3444	mov	x0, x19
00000000001f3448	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::AsUserString() const`

- **符号原名**：`__ZNK9CDVariant12AsUserStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000001f30fc	sub	sp, sp, #0x60
00000000001f3100	stp	x20, x19, [sp, #0x40]
00000000001f3104	stp	x29, x30, [sp, #0x50]
00000000001f3108	add	x29, sp, #0x50
00000000001f310c	ldr	x20, [x0, #0x28]
00000000001f3110	adrp	x8, 1213 ; 0x6b0000
00000000001f3114	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f3118	cmp	x20, x8
00000000001f311c	b.ne	0x1f317c
00000000001f3120	mov	x19, x0
00000000001f3124	ldr	w8, [x0, #0x44]
00000000001f3128	cmp	w8, #0x5
00000000001f312c	b.ne	0x1f313c
00000000001f3130	adrp	x20, 1213 ; 0x6b0000
00000000001f3134	add	x20, x20, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f3138	b	0x1f317c
00000000001f313c	add	x8, sp, #0x28
00000000001f3140	mov	x0, x19
00000000001f3144	bl	__ZNK9CDVariant8AsStringEv
00000000001f3148	add	x0, sp, #0x8
00000000001f314c	add	x1, sp, #0x28
00000000001f3150	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001f3154	add	x0, sp, #0x8
00000000001f3158	bl	0x574bf4 ; symbol stub for: __ZNK14UTF8StringBase11GetUIStringEv
00000000001f315c	mov	x20, x0
00000000001f3160	str	x0, [x19, #0x28]
00000000001f3164	add	x0, sp, #0x8
00000000001f3168	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000001f316c	ldrsb	w8, [sp, #0x3f]
00000000001f3170	tbz	w8, #0x1f, 0x1f317c
00000000001f3174	ldr	x0, [sp, #0x28]
00000000001f3178	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f317c	mov	x0, x20
00000000001f3180	ldp	x29, x30, [sp, #0x50]
00000000001f3184	ldp	x20, x19, [sp, #0x40]
00000000001f3188	add	sp, sp, #0x60
00000000001f318c	ret
00000000001f3190	mov	x19, x0
00000000001f3194	add	x0, sp, #0x8
00000000001f3198	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000001f319c	b	0x1f31a4
00000000001f31a0	mov	x19, x0
00000000001f31a4	ldrsb	w8, [sp, #0x3f]
00000000001f31a8	tbz	w8, #0x1f, 0x1f31b4
00000000001f31ac	ldr	x0, [sp, #0x28]
00000000001f31b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f31b4	mov	x0, x19
00000000001f31b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant(CDVariant const&)`

- **符号原名**：`__ZN9CDVariantC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000001f2d70	stp	x22, x21, [sp, #-0x30]!
00000000001f2d74	stp	x20, x19, [sp, #0x10]
00000000001f2d78	stp	x29, x30, [sp, #0x20]
00000000001f2d7c	add	x29, sp, #0x20
00000000001f2d80	mov	x20, x1
00000000001f2d84	mov	x19, x0
00000000001f2d88	mov	x21, x0
00000000001f2d8c	stp	xzr, xzr, [x21, #0x10]!
00000000001f2d90	str	xzr, [x21, #0x10]
00000000001f2d94	add	x22, x21, #0x24
00000000001f2d98	mov	x0, x22
00000000001f2d9c	bl	__ZN7CDColorC1Ev
00000000001f2da0	ldr	w8, [x20]
00000000001f2da4	str	w8, [x19]
00000000001f2da8	ldr	d0, [x20, #0x8]
00000000001f2dac	str	d0, [x19, #0x8]
00000000001f2db0	add	x1, x20, #0x10
00000000001f2db4	mov	x0, x21
00000000001f2db8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001f2dbc	ldr	x0, [x20, #0x28]
00000000001f2dc0	str	x0, [x19, #0x28]
00000000001f2dc4	cbz	x0, 0x1f2dcc
00000000001f2dc8	bl	0x5728cc ; symbol stub for: _CFRetain
00000000001f2dcc	ldrh	w8, [x20, #0x30]
00000000001f2dd0	strh	w8, [x19, #0x30]
00000000001f2dd4	ldrb	w8, [x20, #0x32]
00000000001f2dd8	strb	w8, [x19, #0x32]
00000000001f2ddc	ldur	q0, [x20, #0x34]
00000000001f2de0	str	q0, [x22]
00000000001f2de4	ldr	w8, [x20, #0x44]
00000000001f2de8	str	w8, [x19, #0x44]
00000000001f2dec	mov	x0, x19
00000000001f2df0	ldp	x29, x30, [sp, #0x20]
00000000001f2df4	ldp	x20, x19, [sp, #0x10]
00000000001f2df8	ldp	x22, x21, [sp], #0x30
00000000001f2dfc	ret
00000000001f2e00	mov	x20, x0
00000000001f2e04	ldrsb	w8, [x19, #0x27]
00000000001f2e08	tbz	w8, #0x1f, 0x1f2e14
00000000001f2e0c	ldr	x0, [x21]
00000000001f2e10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f2e14	mov	x0, x20
00000000001f2e18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant(double)`

- **符号原名**：`__ZN9CDVariantC2Ed`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000001f29ec	stp	d9, d8, [sp, #-0x40]!
00000000001f29f0	stp	x22, x21, [sp, #0x10]
00000000001f29f4	stp	x20, x19, [sp, #0x20]
00000000001f29f8	stp	x29, x30, [sp, #0x30]
00000000001f29fc	add	x29, sp, #0x30
00000000001f2a00	fmov	d8, d0
00000000001f2a04	mov	x19, x0
00000000001f2a08	mov	x21, x0
00000000001f2a0c	stp	xzr, xzr, [x21, #0x10]!
00000000001f2a10	str	xzr, [x21, #0x10]
00000000001f2a14	add	x0, x21, #0x24
00000000001f2a18	bl	__ZN7CDColorC1Ev
00000000001f2a1c	adrp	x8, 1214 ; 0x6b0000
00000000001f2a20	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f2a24	str	x8, [x19, #0x28]
00000000001f2a28	mov	w8, #0x3
00000000001f2a2c	str	w8, [x19, #0x44]
00000000001f2a30	fcmp	d8, #0.0
00000000001f2a34	fmov	d0, #-0.50000000
00000000001f2a38	fmov	d1, #0.50000000
00000000001f2a3c	fcsel	d0, d1, d0, ge
00000000001f2a40	fadd	d0, d0, d8
00000000001f2a44	fcvtzs	w8, d0
00000000001f2a48	strb	wzr, [x19, #0x32]
00000000001f2a4c	str	w8, [x19]
00000000001f2a50	str	d8, [x19, #0x8]
00000000001f2a54	mov	w8, #0x101
00000000001f2a58	strh	w8, [x19, #0x30]
00000000001f2a5c	mov	x0, x19
00000000001f2a60	ldp	x29, x30, [sp, #0x30]
00000000001f2a64	ldp	x20, x19, [sp, #0x20]
00000000001f2a68	ldp	x22, x21, [sp, #0x10]
00000000001f2a6c	ldp	d9, d8, [sp], #0x40
00000000001f2a70	ret
00000000001f2a74	mov	x20, x0
00000000001f2a78	ldrsb	w8, [x19, #0x27]
00000000001f2a7c	tbz	w8, #0x1f, 0x1f2a88
00000000001f2a80	ldr	x0, [x21]
00000000001f2a84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f2a88	mov	x0, x20
00000000001f2a8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant(char const*)`

- **符号原名**：`__ZN9CDVariantC2EPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000001f2bc0	stp	x22, x21, [sp, #-0x30]!
00000000001f2bc4	stp	x20, x19, [sp, #0x10]
00000000001f2bc8	stp	x29, x30, [sp, #0x20]
00000000001f2bcc	add	x29, sp, #0x20
00000000001f2bd0	mov	x21, x1
00000000001f2bd4	mov	x19, x0
00000000001f2bd8	mov	x20, x0
00000000001f2bdc	stp	xzr, xzr, [x20, #0x10]!
00000000001f2be0	str	xzr, [x20, #0x10]
00000000001f2be4	add	x0, x20, #0x24
00000000001f2be8	bl	__ZN7CDColorC1Ev
00000000001f2bec	str	wzr, [x19]
00000000001f2bf0	adrp	x8, 1214 ; 0x6b0000
00000000001f2bf4	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f2bf8	str	xzr, [x19, #0x8]
00000000001f2bfc	str	x8, [x19, #0x28]
00000000001f2c00	strh	wzr, [x19, #0x30]
00000000001f2c04	strb	wzr, [x19, #0x32]
00000000001f2c08	mov	w8, #0x4
00000000001f2c0c	str	w8, [x19, #0x44]
00000000001f2c10	cbz	x21, 0x1f2c20
00000000001f2c14	mov	x0, x20
00000000001f2c18	mov	x1, x21
00000000001f2c1c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001f2c20	mov	w8, #0x1
00000000001f2c24	strb	w8, [x19, #0x32]
00000000001f2c28	mov	x0, x19
00000000001f2c2c	ldp	x29, x30, [sp, #0x20]
00000000001f2c30	ldp	x20, x19, [sp, #0x10]
00000000001f2c34	ldp	x22, x21, [sp], #0x30
00000000001f2c38	ret
00000000001f2c3c	mov	x21, x0
00000000001f2c40	ldrsb	w8, [x19, #0x27]
00000000001f2c44	tbz	w8, #0x1f, 0x1f2c50
00000000001f2c48	ldr	x0, [x20]
00000000001f2c4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f2c50	mov	x0, x21
00000000001f2c54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDVariantC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000001f2b28	stp	x22, x21, [sp, #-0x30]!
00000000001f2b2c	stp	x20, x19, [sp, #0x10]
00000000001f2b30	stp	x29, x30, [sp, #0x20]
00000000001f2b34	add	x29, sp, #0x20
00000000001f2b38	mov	x21, x1
00000000001f2b3c	mov	x19, x0
00000000001f2b40	mov	x20, x0
00000000001f2b44	stp	xzr, xzr, [x20, #0x10]!
00000000001f2b48	str	xzr, [x20, #0x10]
00000000001f2b4c	add	x0, x20, #0x24
00000000001f2b50	bl	__ZN7CDColorC1Ev
00000000001f2b54	str	wzr, [x19]
00000000001f2b58	adrp	x8, 1214 ; 0x6b0000
00000000001f2b5c	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f2b60	str	xzr, [x19, #0x8]
00000000001f2b64	str	x8, [x19, #0x28]
00000000001f2b68	strh	wzr, [x19, #0x30]
00000000001f2b6c	strb	wzr, [x19, #0x32]
00000000001f2b70	mov	w8, #0x4
00000000001f2b74	str	w8, [x19, #0x44]
00000000001f2b78	mov	x0, x20
00000000001f2b7c	mov	x1, x21
00000000001f2b80	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001f2b84	mov	w8, #0x1
00000000001f2b88	strb	w8, [x19, #0x32]
00000000001f2b8c	mov	x0, x19
00000000001f2b90	ldp	x29, x30, [sp, #0x20]
00000000001f2b94	ldp	x20, x19, [sp, #0x10]
00000000001f2b98	ldp	x22, x21, [sp], #0x30
00000000001f2b9c	ret
00000000001f2ba0	mov	x21, x0
00000000001f2ba4	ldrsb	w8, [x19, #0x27]
00000000001f2ba8	tbz	w8, #0x1f, 0x1f2bb4
00000000001f2bac	ldr	x0, [x20]
00000000001f2bb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f2bb4	mov	x0, x21
00000000001f2bb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant(__CFString const* const&)`

- **符号原名**：`__ZN9CDVariantC2ERKPK10__CFString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000001f2c5c	stp	x22, x21, [sp, #-0x30]!
00000000001f2c60	stp	x20, x19, [sp, #0x10]
00000000001f2c64	stp	x29, x30, [sp, #0x20]
00000000001f2c68	add	x29, sp, #0x20
00000000001f2c6c	mov	x20, x1
00000000001f2c70	mov	x19, x0
00000000001f2c74	mov	x21, x0
00000000001f2c78	stp	xzr, xzr, [x21, #0x10]!
00000000001f2c7c	str	xzr, [x21, #0x10]
00000000001f2c80	add	x0, x21, #0x24
00000000001f2c84	bl	__ZN7CDColorC1Ev
00000000001f2c88	str	wzr, [x19]
00000000001f2c8c	str	xzr, [x19, #0x8]
00000000001f2c90	adrp	x8, 1214 ; 0x6b0000
00000000001f2c94	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f2c98	str	x8, [x19, #0x28]
00000000001f2c9c	strh	wzr, [x19, #0x30]
00000000001f2ca0	strb	wzr, [x19, #0x32]
00000000001f2ca4	mov	w8, #0x5
00000000001f2ca8	str	w8, [x19, #0x44]
00000000001f2cac	ldr	x8, [x20]
00000000001f2cb0	str	x8, [x19, #0x28]
00000000001f2cb4	ldr	x0, [x20]
00000000001f2cb8	cbz	x0, 0x1f2cc0
00000000001f2cbc	bl	0x5728cc ; symbol stub for: _CFRetain
00000000001f2cc0	mov	x0, x19
00000000001f2cc4	ldp	x29, x30, [sp, #0x20]
00000000001f2cc8	ldp	x20, x19, [sp, #0x10]
00000000001f2ccc	ldp	x22, x21, [sp], #0x30
00000000001f2cd0	ret
00000000001f2cd4	mov	x20, x0
00000000001f2cd8	ldrsb	w8, [x19, #0x27]
00000000001f2cdc	tbz	w8, #0x1f, 0x1f2ce8
00000000001f2ce0	ldr	x0, [x21]
00000000001f2ce4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f2ce8	mov	x0, x20
00000000001f2cec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant(CDColor const&)`

- **符号原名**：`__ZN9CDVariantC2ERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001f2a94	stp	x22, x21, [sp, #-0x30]!
00000000001f2a98	stp	x20, x19, [sp, #0x10]
00000000001f2a9c	stp	x29, x30, [sp, #0x20]
00000000001f2aa0	add	x29, sp, #0x20
00000000001f2aa4	mov	x20, x1
00000000001f2aa8	mov	x19, x0
00000000001f2aac	mov	x21, x0
00000000001f2ab0	stp	xzr, xzr, [x21, #0x10]!
00000000001f2ab4	str	xzr, [x21, #0x10]
00000000001f2ab8	add	x0, x21, #0x24
00000000001f2abc	bl	__ZN7CDColorC1Ev
00000000001f2ac0	str	wzr, [x19]
00000000001f2ac4	str	xzr, [x19, #0x8]
00000000001f2ac8	adrp	x8, 1214 ; 0x6b0000
00000000001f2acc	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f2ad0	str	x8, [x19, #0x28]
00000000001f2ad4	strh	wzr, [x19, #0x30]
00000000001f2ad8	strb	wzr, [x19, #0x32]
00000000001f2adc	mov	w8, #0x6
00000000001f2ae0	str	w8, [x19, #0x44]
00000000001f2ae4	ldr	q0, [x20]
00000000001f2ae8	str	q0, [x0]
00000000001f2aec	mov	w8, #0x101
00000000001f2af0	strh	w8, [x19, #0x30]
00000000001f2af4	mov	x0, x19
00000000001f2af8	ldp	x29, x30, [sp, #0x20]
00000000001f2afc	ldp	x20, x19, [sp, #0x10]
00000000001f2b00	ldp	x22, x21, [sp], #0x30
00000000001f2b04	ret
00000000001f2b08	mov	x20, x0
00000000001f2b0c	ldrsb	w8, [x19, #0x27]
00000000001f2b10	tbz	w8, #0x1f, 0x1f2b1c
00000000001f2b14	ldr	x0, [x21]
00000000001f2b18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f2b1c	mov	x0, x20
00000000001f2b20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::AsColor() const`

- **符号原名**：`__ZNK9CDVariant7AsColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001f31bc	sub	sp, sp, #0x50
00000000001f31c0	stp	x20, x19, [sp, #0x30]
00000000001f31c4	stp	x29, x30, [sp, #0x40]
00000000001f31c8	add	x29, sp, #0x40
00000000001f31cc	mov	x19, x8
00000000001f31d0	add	x20, x0, #0x34
00000000001f31d4	ldr	w8, [x0, #0x3c]
00000000001f31d8	cbnz	w8, 0x1f3214
00000000001f31dc	ldr	w8, [x0, #0x44]
00000000001f31e0	cmp	w8, #0x4
00000000001f31e4	b.ne	0x1f3214
00000000001f31e8	add	x8, sp, #0x8
00000000001f31ec	bl	__ZNK9CDVariant8AsStringEv
00000000001f31f0	add	x0, sp, #0x20
00000000001f31f4	add	x1, sp, #0x8
00000000001f31f8	bl	__ZN7CDColorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001f31fc	ldr	q0, [sp, #0x20]
00000000001f3200	str	q0, [x20]
00000000001f3204	ldrsb	w8, [sp, #0x1f]
00000000001f3208	tbz	w8, #0x1f, 0x1f3214
00000000001f320c	ldr	x0, [sp, #0x8]
00000000001f3210	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3214	mov	x0, x19
00000000001f3218	mov	x1, x20
00000000001f321c	bl	__ZN7CDColorC1ERKS_
00000000001f3220	ldp	x29, x30, [sp, #0x40]
00000000001f3224	ldp	x20, x19, [sp, #0x30]
00000000001f3228	add	sp, sp, #0x50
00000000001f322c	ret
00000000001f3230	mov	x19, x0
00000000001f3234	ldrsb	w8, [sp, #0x1f]
00000000001f3238	tbz	w8, #0x1f, 0x1f3244
00000000001f323c	ldr	x0, [sp, #0x8]
00000000001f3240	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f3244	mov	x0, x19
00000000001f3248	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant(bool)`

- **符号原名**：`__ZN9CDVariantC2Eb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000001f2824	stp	x22, x21, [sp, #-0x30]!
00000000001f2828	stp	x20, x19, [sp, #0x10]
00000000001f282c	stp	x29, x30, [sp, #0x20]
00000000001f2830	add	x29, sp, #0x20
00000000001f2834	mov	x20, x1
00000000001f2838	mov	x19, x0
00000000001f283c	mov	x21, x0
00000000001f2840	stp	xzr, xzr, [x21, #0x10]!
00000000001f2844	str	xzr, [x21, #0x10]
00000000001f2848	add	x0, x21, #0x24
00000000001f284c	bl	__ZN7CDColorC1Ev
00000000001f2850	adrp	x8, 1214 ; 0x6b0000
00000000001f2854	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f2858	str	x8, [x19, #0x28]
00000000001f285c	strb	wzr, [x19, #0x32]
00000000001f2860	mov	w8, #0x1
00000000001f2864	str	w8, [x19, #0x44]
00000000001f2868	str	w20, [x19]
00000000001f286c	ucvtf	d0, w20
00000000001f2870	str	d0, [x19, #0x8]
00000000001f2874	mov	w8, #0x101
00000000001f2878	strh	w8, [x19, #0x30]
00000000001f287c	mov	x0, x19
00000000001f2880	ldp	x29, x30, [sp, #0x20]
00000000001f2884	ldp	x20, x19, [sp, #0x10]
00000000001f2888	ldp	x22, x21, [sp], #0x30
00000000001f288c	ret
00000000001f2890	mov	x20, x0
00000000001f2894	ldrsb	w8, [x19, #0x27]
00000000001f2898	tbz	w8, #0x1f, 0x1f28a4
00000000001f289c	ldr	x0, [x21]
00000000001f28a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f28a4	mov	x0, x20
00000000001f28a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant(Tristate)`

- **符号原名**：`__ZN9CDVariantC2E8Tristate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000001f28d4	stp	x22, x21, [sp, #-0x30]!
00000000001f28d8	stp	x20, x19, [sp, #0x10]
00000000001f28dc	stp	x29, x30, [sp, #0x20]
00000000001f28e0	add	x29, sp, #0x20
00000000001f28e4	mov	x20, x1
00000000001f28e8	mov	x19, x0
00000000001f28ec	mov	x21, x0
00000000001f28f0	stp	xzr, xzr, [x21, #0x10]!
00000000001f28f4	str	xzr, [x21, #0x10]
00000000001f28f8	add	x0, x21, #0x24
00000000001f28fc	bl	__ZN7CDColorC1Ev
00000000001f2900	adrp	x8, 1214 ; 0x6b0000
00000000001f2904	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f2908	str	x8, [x19, #0x28]
00000000001f290c	strb	wzr, [x19, #0x32]
00000000001f2910	mov	w8, #0x7
00000000001f2914	str	w8, [x19, #0x44]
00000000001f2918	str	w20, [x19]
00000000001f291c	scvtf	d0, w20
00000000001f2920	str	d0, [x19, #0x8]
00000000001f2924	mov	w8, #0x101
00000000001f2928	strh	w8, [x19, #0x30]
00000000001f292c	mov	x0, x19
00000000001f2930	ldp	x29, x30, [sp, #0x20]
00000000001f2934	ldp	x20, x19, [sp, #0x10]
00000000001f2938	ldp	x22, x21, [sp], #0x30
00000000001f293c	ret
00000000001f2940	mov	x20, x0
00000000001f2944	ldrsb	w8, [x19, #0x27]
00000000001f2948	tbz	w8, #0x1f, 0x1f2954
00000000001f294c	ldr	x0, [x21]
00000000001f2950	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f2954	mov	x0, x20
00000000001f2958	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant(int)`

- **符号原名**：`__ZN9CDVariantC2Ei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000001f2960	stp	x22, x21, [sp, #-0x30]!
00000000001f2964	stp	x20, x19, [sp, #0x10]
00000000001f2968	stp	x29, x30, [sp, #0x20]
00000000001f296c	add	x29, sp, #0x20
00000000001f2970	mov	x20, x1
00000000001f2974	mov	x19, x0
00000000001f2978	mov	x21, x0
00000000001f297c	stp	xzr, xzr, [x21, #0x10]!
00000000001f2980	str	xzr, [x21, #0x10]
00000000001f2984	add	x0, x21, #0x24
00000000001f2988	bl	__ZN7CDColorC1Ev
00000000001f298c	adrp	x8, 1214 ; 0x6b0000
00000000001f2990	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f2994	str	x8, [x19, #0x28]
00000000001f2998	strb	wzr, [x19, #0x32]
00000000001f299c	mov	w8, #0x2
00000000001f29a0	str	w8, [x19, #0x44]
00000000001f29a4	str	w20, [x19]
00000000001f29a8	scvtf	d0, w20
00000000001f29ac	str	d0, [x19, #0x8]
00000000001f29b0	mov	w8, #0x101
00000000001f29b4	strh	w8, [x19, #0x30]
00000000001f29b8	mov	x0, x19
00000000001f29bc	ldp	x29, x30, [sp, #0x20]
00000000001f29c0	ldp	x20, x19, [sp, #0x10]
00000000001f29c4	ldp	x22, x21, [sp], #0x30
00000000001f29c8	ret
00000000001f29cc	mov	x20, x0
00000000001f29d0	ldrsb	w8, [x19, #0x27]
00000000001f29d4	tbz	w8, #0x1f, 0x1f29e0
00000000001f29d8	ldr	x0, [x21]
00000000001f29dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f29e0	mov	x0, x20
00000000001f29e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::CDVariant()`

- **符号原名**：`__ZN9CDVariantC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000001f2cf4	stp	x22, x21, [sp, #-0x30]!
00000000001f2cf8	stp	x20, x19, [sp, #0x10]
00000000001f2cfc	stp	x29, x30, [sp, #0x20]
00000000001f2d00	add	x29, sp, #0x20
00000000001f2d04	mov	x19, x0
00000000001f2d08	mov	x21, x0
00000000001f2d0c	stp	xzr, xzr, [x21, #0x10]!
00000000001f2d10	str	xzr, [x21, #0x10]
00000000001f2d14	add	x0, x21, #0x24
00000000001f2d18	bl	__ZN7CDColorC1Ev
00000000001f2d1c	str	wzr, [x19]
00000000001f2d20	adrp	x8, 1214 ; 0x6b0000
00000000001f2d24	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f2d28	str	xzr, [x19, #0x8]
00000000001f2d2c	str	x8, [x19, #0x28]
00000000001f2d30	strh	wzr, [x19, #0x30]
00000000001f2d34	strb	wzr, [x19, #0x32]
00000000001f2d38	str	wzr, [x19, #0x44]
00000000001f2d3c	mov	x0, x19
00000000001f2d40	ldp	x29, x30, [sp, #0x20]
00000000001f2d44	ldp	x20, x19, [sp, #0x10]
00000000001f2d48	ldp	x22, x21, [sp], #0x30
00000000001f2d4c	ret
00000000001f2d50	mov	x20, x0
00000000001f2d54	ldrsb	w8, [x19, #0x27]
00000000001f2d58	tbz	w8, #0x1f, 0x1f2d64
00000000001f2d5c	ldr	x0, [x21]
00000000001f2d60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f2d64	mov	x0, x20
00000000001f2d68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDVariant::operator=(CDVariant const&)`

- **符号原名**：`__ZN9CDVariantaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000001f38fc	stp	x20, x19, [sp, #-0x20]!
00000000001f3900	stp	x29, x30, [sp, #0x10]
00000000001f3904	add	x29, sp, #0x10
00000000001f3908	mov	x20, x1
00000000001f390c	mov	x19, x0
00000000001f3910	ldr	w8, [x1]
00000000001f3914	str	w8, [x0]
00000000001f3918	ldr	d0, [x1, #0x8]
00000000001f391c	str	d0, [x0, #0x8]
00000000001f3920	add	x1, x1, #0x10
00000000001f3924	add	x0, x0, #0x10
00000000001f3928	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001f392c	ldr	x0, [x20, #0x28]
00000000001f3930	str	x0, [x19, #0x28]
00000000001f3934	cbz	x0, 0x1f393c
00000000001f3938	bl	0x5728cc ; symbol stub for: _CFRetain
00000000001f393c	ldrh	w8, [x20, #0x30]
00000000001f3940	strh	w8, [x19, #0x30]
00000000001f3944	ldrb	w8, [x20, #0x32]
00000000001f3948	strb	w8, [x19, #0x32]
00000000001f394c	ldur	q0, [x20, #0x34]
00000000001f3950	stur	q0, [x19, #0x34]
00000000001f3954	ldr	w8, [x20, #0x44]
00000000001f3958	str	w8, [x19, #0x44]
00000000001f395c	mov	x0, x19
00000000001f3960	ldp	x29, x30, [sp, #0x10]
00000000001f3964	ldp	x20, x19, [sp], #0x20
00000000001f3968	ret
```

### `CDVariant::~CDVariant()`

- **符号原名**：`__ZN9CDVariantD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001f2e20	stp	x20, x19, [sp, #-0x20]!
00000000001f2e24	stp	x29, x30, [sp, #0x10]
00000000001f2e28	add	x29, sp, #0x10
00000000001f2e2c	mov	x19, x0
00000000001f2e30	ldr	x0, [x0, #0x28]
00000000001f2e34	cbz	x0, 0x1f2e3c
00000000001f2e38	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000001f2e3c	ldrsb	w8, [x19, #0x27]
00000000001f2e40	tbz	w8, #0x1f, 0x1f2e4c
00000000001f2e44	ldr	x0, [x19, #0x10]
00000000001f2e48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f2e4c	mov	x0, x19
00000000001f2e50	ldp	x29, x30, [sp, #0x10]
00000000001f2e54	ldp	x20, x19, [sp], #0x20
00000000001f2e58	ret
00000000001f2e5c	bl	___clang_call_terminate
```

### `CDVariant::AsBool() const`

- **符号原名**：`__ZNK9CDVariant6AsBoolEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000001f344c	stp	x20, x19, [sp, #-0x20]!
00000000001f3450	stp	x29, x30, [sp, #0x10]
00000000001f3454	add	x29, sp, #0x10
00000000001f3458	ldr	w19, [x0, #0x44]
00000000001f345c	bl	__ZNK9CDVariant5AsIntEv
00000000001f3460	cmp	w19, #0x7
00000000001f3464	csetm	w8, eq
00000000001f3468	cmp	w0, w8
00000000001f346c	cset	w0, ne
00000000001f3470	ldp	x29, x30, [sp, #0x10]
00000000001f3474	ldp	x20, x19, [sp], #0x20
00000000001f3478	ret
```

### `CDVariant::Init(CDVariantDataType)`

- **符号原名**：`__ZN9CDVariant4InitE17CDVariantDataType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000001f28ac	str	wzr, [x0]
00000000001f28b0	str	xzr, [x0, #0x8]
00000000001f28b4	adrp	x8, 1214 ; 0x6b0000
00000000001f28b8	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f28bc	str	x8, [x0, #0x28]
00000000001f28c0	strh	wzr, [x0, #0x30]
00000000001f28c4	strb	wzr, [x0, #0x32]
00000000001f28c8	str	w1, [x0, #0x44]
00000000001f28cc	ret
```


# 类反汇编规范：`AlertPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AlertPresenter::AlertPresenter()` | 12 | Medium |
| `AlertPresenter::AlertPresenter()` | 12 | Medium |
| `AlertPresenter::AlertPresenter(short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `AlertPresenter::InitializeWithMarkup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 438 | Complex |
| `AlertPresenter::AlertPresenter(short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `AlertPresenter::~AlertPresenter()` | 25 | Medium |
| `AlertPresenter::~AlertPresenter()` | 1 | Trivial/Inline |
| `AlertPresenter::~AlertPresenter()` | 5 | Medium |
| `AlertPresenter::SetIconID(short)` | 2 | Trivial/Inline |
| `AlertPresenter::GetIconID() const` | 2 | Trivial/Inline |
| `AlertPresenter::SetMessage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `AlertPresenter::GetMessage() const` | 2 | Trivial/Inline |
| `AlertPresenter::AddButton(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |
| `AlertPresenter::GetButtons() const` | 2 | Trivial/Inline |
| `AlertPresenter::SetDefaultButtonIndex(int)` | 2 | Trivial/Inline |
| `AlertPresenter::GetDefaultButtonIndex() const` | 2 | Trivial/Inline |
| `AlertPresenter::GetDefaultButtonReturnCode() const` | 3 | Trivial/Inline |
| `AlertPresenter::SetTitle(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `AlertPresenter::GetTitle() const` | 2 | Trivial/Inline |
| `AlertPresenter::Present() const` | 11 | Medium |
| `AlertPresenter::SplitMessage() const` | 111 | Complex |
| `AlertPresenter::FindCancelButtonIndex() const` | 86 | Complex |
| `AlertPresenter::AlertPresenterForException(std::exception const&)` | 58 | Complex |
| `AlertPresenter::AlertPresenterForErrorCode(short)` | 22 | Medium |
| `AlertPresenter::AlertPresenterForUnknownError()` | 56 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AlertPresenter::InitializeWithMarkup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14AlertPresenter20InitializeWithMarkupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：438 行

```asm
00000000002face4	sub	sp, sp, #0xf0
00000000002face8	stp	x28, x27, [sp, #0x90]
00000000002facec	stp	x26, x25, [sp, #0xa0]
00000000002facf0	stp	x24, x23, [sp, #0xb0]
00000000002facf4	stp	x22, x21, [sp, #0xc0]
00000000002facf8	stp	x20, x19, [sp, #0xd0]
00000000002facfc	stp	x29, x30, [sp, #0xe0]
00000000002fad00	add	x29, sp, #0xe0
00000000002fad04	mov	x20, x1
00000000002fad08	mov	x19, x0
00000000002fad0c	add	x21, x0, #0x10
00000000002fad10	mov	x0, x21
00000000002fad14	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002fad18	adrp	x1, 818 ; 0x62c000
00000000002fad1c	add	x1, x1, #0x439 ; literal pool for: "\001"
00000000002fad20	add	x22, sp, #0x70
00000000002fad24	add	x0, sp, #0x70
00000000002fad28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002fad2c	adrp	x1, 818 ; 0x62c000
00000000002fad30	add	x1, x1, #0x43b ; literal pool for: "-1"
00000000002fad34	add	x0, sp, #0x58
00000000002fad38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002fad3c	ldrb	w8, [x20, #0x17]
00000000002fad40	sxtb	w9, w8
00000000002fad44	ldr	x10, [x20]
00000000002fad48	cmp	w9, #0x0
00000000002fad4c	csel	x26, x10, x20, lt
00000000002fad50	ldrb	w9, [sp, #0x87]
00000000002fad54	sxtb	w10, w9
00000000002fad58	ldp	x11, x12, [sp, #0x70]
00000000002fad5c	cmp	w10, #0x0
00000000002fad60	csel	x22, x11, x22, lt
00000000002fad64	csel	x23, x12, x9, lt
00000000002fad68	cbz	x23, 0x2fad9c
00000000002fad6c	sxtb	w9, w8
00000000002fad70	ldr	x10, [x20, #0x8]
00000000002fad74	cmp	w9, #0x0
00000000002fad78	csel	x8, x10, x8, lt
00000000002fad7c	add	x27, x26, x8
00000000002fad80	cmp	x8, x23
00000000002fad84	b.ge	0x2fae60
00000000002fad88	mov	x25, x27
00000000002fad8c	sub	x8, x25, x26
00000000002fad90	cmp	x25, x27
00000000002fad94	csinv	x22, x8, xzr, ne
00000000002fad98	b	0x2fada0
00000000002fad9c	mov	x22, #0x0
00000000002fada0	add	x0, sp, #0x40
00000000002fada4	add	x4, sp, #0x20
00000000002fada8	mov	x1, x20
00000000002fadac	mov	x2, #0x0
00000000002fadb0	mov	x3, x22
00000000002fadb4	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002fadb8	ldrsb	w8, [x19, #0x27]
00000000002fadbc	tbz	w8, #0x1f, 0x2fadc8
00000000002fadc0	ldr	x0, [x21]
00000000002fadc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fadc8	ldr	q0, [sp, #0x40]
00000000002fadcc	str	q0, [x21]
00000000002fadd0	ldr	x8, [sp, #0x50]
00000000002fadd4	str	x8, [x21, #0x10]
00000000002fadd8	cmn	x22, #0x1
00000000002faddc	b.eq	0x2fb2b4
00000000002fade0	add	x2, x22, #0x1
00000000002fade4	add	x21, sp, #0x40
00000000002fade8	add	x0, sp, #0x40
00000000002fadec	add	x4, sp, #0x20
00000000002fadf0	mov	x1, x20
00000000002fadf4	mov	x3, #-0x1
00000000002fadf8	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002fadfc	ldrb	w8, [sp, #0x57]
00000000002fae00	sxtb	w9, w8
00000000002fae04	ldr	x10, [sp, #0x40]
00000000002fae08	cmp	w9, #0x0
00000000002fae0c	csel	x24, x10, x21, lt
00000000002fae10	ldrb	w9, [sp, #0x87]
00000000002fae14	sxtb	w10, w9
00000000002fae18	ldp	x11, x12, [sp, #0x70]
00000000002fae1c	cmp	w10, #0x0
00000000002fae20	add	x10, sp, #0x70
00000000002fae24	csel	x20, x11, x10, lt
00000000002fae28	csel	x21, x12, x9, lt
00000000002fae2c	cbz	x21, 0x2faea8
00000000002fae30	sxtb	w9, w8
00000000002fae34	ldr	x10, [sp, #0x48]
00000000002fae38	cmp	w9, #0x0
00000000002fae3c	csel	x8, x10, x8, lt
00000000002fae40	add	x25, x24, x8
00000000002fae44	cmp	x8, x21
00000000002fae48	b.ge	0x2faf88
00000000002fae4c	mov	x23, x25
00000000002fae50	sub	x8, x23, x24
00000000002fae54	cmp	x23, x25
00000000002fae58	csinv	x20, x8, xzr, ne
00000000002fae5c	b	0x2faeac
00000000002fae60	ldrsb	w24, [x22]
00000000002fae64	mov	x0, x26
00000000002fae68	sub	x8, x8, x23
00000000002fae6c	adds	x2, x8, #0x1
00000000002fae70	b.hs	0x2fad88
00000000002fae74	mov	x1, x24
00000000002fae78	bl	0x575e78 ; symbol stub for: _memchr
00000000002fae7c	cbz	x0, 0x2fad88
00000000002fae80	mov	x25, x0
00000000002fae84	mov	x1, x22
00000000002fae88	mov	x2, x23
00000000002fae8c	bl	0x575e84 ; symbol stub for: _memcmp
00000000002fae90	cbz	w0, 0x2fad8c
00000000002fae94	add	x0, x25, #0x1
00000000002fae98	sub	x8, x27, x0
00000000002fae9c	cmp	x8, x23
00000000002faea0	b.ge	0x2fae68
00000000002faea4	b	0x2fad88
00000000002faea8	mov	x20, #0x0
00000000002faeac	add	x0, sp, #0x20
00000000002faeb0	add	x1, sp, #0x40
00000000002faeb4	add	x4, sp, #0x8
00000000002faeb8	mov	x2, #0x0
00000000002faebc	mov	x3, x20
00000000002faec0	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002faec4	add	x1, sp, #0x20
00000000002faec8	mov	x0, x19
00000000002faecc	bl	__ZN14AlertPresenter9AddButtonERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002faed0	ldrsb	w8, [sp, #0x37]
00000000002faed4	tbz	w8, #0x1f, 0x2faee0
00000000002faed8	ldr	x0, [sp, #0x20]
00000000002faedc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002faee0	cmn	x20, #0x1
00000000002faee4	b.eq	0x2fb2a4
00000000002faee8	add	x2, x20, #0x1
00000000002faeec	add	x0, sp, #0x20
00000000002faef0	add	x1, sp, #0x40
00000000002faef4	add	x4, sp, #0x8
00000000002faef8	mov	x3, #-0x1
00000000002faefc	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002faf00	ldrsb	w8, [sp, #0x57]
00000000002faf04	tbz	w8, #0x1f, 0x2faf10
00000000002faf08	ldr	x0, [sp, #0x40]
00000000002faf0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002faf10	ldr	q0, [sp, #0x20]
00000000002faf14	str	q0, [sp, #0x40]
00000000002faf18	ldr	x8, [sp, #0x30]
00000000002faf1c	str	x8, [sp, #0x50]
00000000002faf20	lsr	x8, x8, #56
00000000002faf24	sxtb	w9, w8
00000000002faf28	ldr	x10, [sp, #0x40]
00000000002faf2c	cmp	w9, #0x0
00000000002faf30	add	x9, sp, #0x40
00000000002faf34	csel	x24, x10, x9, lt
00000000002faf38	ldrb	w9, [sp, #0x87]
00000000002faf3c	sxtb	w10, w9
00000000002faf40	ldp	x11, x12, [sp, #0x70]
00000000002faf44	cmp	w10, #0x0
00000000002faf48	add	x10, sp, #0x70
00000000002faf4c	csel	x20, x11, x10, lt
00000000002faf50	csel	x21, x12, x9, lt
00000000002faf54	cbz	x21, 0x2fafd0
00000000002faf58	sxtb	w9, w8
00000000002faf5c	ldr	x10, [sp, #0x48]
00000000002faf60	cmp	w9, #0x0
00000000002faf64	csel	x8, x10, x8, lt
00000000002faf68	add	x25, x24, x8
00000000002faf6c	cmp	x8, x21
00000000002faf70	b.ge	0x2fb05c
00000000002faf74	mov	x23, x25
00000000002faf78	sub	x8, x23, x24
00000000002faf7c	cmp	x23, x25
00000000002faf80	csinv	x20, x8, xzr, ne
00000000002faf84	b	0x2fafd4
00000000002faf88	ldrsb	w22, [x20]
00000000002faf8c	mov	x0, x24
00000000002faf90	sub	x8, x8, x21
00000000002faf94	adds	x2, x8, #0x1
00000000002faf98	b.hs	0x2fae4c
00000000002faf9c	mov	x1, x22
00000000002fafa0	bl	0x575e78 ; symbol stub for: _memchr
00000000002fafa4	cbz	x0, 0x2fae4c
00000000002fafa8	mov	x23, x0
00000000002fafac	mov	x1, x20
00000000002fafb0	mov	x2, x21
00000000002fafb4	bl	0x575e84 ; symbol stub for: _memcmp
00000000002fafb8	cbz	w0, 0x2fae50
00000000002fafbc	add	x0, x23, #0x1
00000000002fafc0	sub	x8, x25, x0
00000000002fafc4	cmp	x8, x21
00000000002fafc8	b.ge	0x2faf90
00000000002fafcc	b	0x2fae4c
00000000002fafd0	mov	x20, #0x0
00000000002fafd4	add	x0, sp, #0x20
00000000002fafd8	add	x1, sp, #0x40
00000000002fafdc	add	x4, sp, #0x8
00000000002fafe0	mov	x2, #0x0
00000000002fafe4	mov	x3, x20
00000000002fafe8	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002fafec	ldrb	w8, [sp, #0x37]
00000000002faff0	sxtb	w9, w8
00000000002faff4	ldr	x10, [sp, #0x28]
00000000002faff8	cmp	w9, #0x0
00000000002faffc	csel	x8, x10, x8, lt
00000000002fb000	cmp	x8, #0x8
00000000002fb004	b.lo	0x2fb124
00000000002fb008	add	x0, sp, #0x8
00000000002fb00c	add	x1, sp, #0x20
00000000002fb010	sub	x4, x29, #0x58
00000000002fb014	mov	x2, #0x0
00000000002fb018	mov	w3, #0x7
00000000002fb01c	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002fb020	ldrsb	w8, [sp, #0x1f]
00000000002fb024	tbnz	w8, #0x1f, 0x2fb0a4
00000000002fb028	cmp	w8, #0x7
00000000002fb02c	b.ne	0x2fb124
00000000002fb030	ldr	w8, [sp, #0x8]
00000000002fb034	mov	w9, #0x4544
00000000002fb038	movk	w9, #0x4146, lsl #16
00000000002fb03c	eor	w8, w8, w9
00000000002fb040	ldur	w9, [sp, #0xb]
00000000002fb044	mov	w10, #0x5541
00000000002fb048	movk	w10, #0x544c, lsl #16
00000000002fb04c	eor	w9, w9, w10
00000000002fb050	orr	w8, w8, w9
00000000002fb054	cbnz	w8, 0x2fb124
00000000002fb058	b	0x2fb0dc
00000000002fb05c	ldrsb	w22, [x20]
00000000002fb060	mov	x0, x24
00000000002fb064	sub	x8, x8, x21
00000000002fb068	adds	x2, x8, #0x1
00000000002fb06c	b.hs	0x2faf74
00000000002fb070	mov	x1, x22
00000000002fb074	bl	0x575e78 ; symbol stub for: _memchr
00000000002fb078	cbz	x0, 0x2faf74
00000000002fb07c	mov	x23, x0
00000000002fb080	mov	x1, x20
00000000002fb084	mov	x2, x21
00000000002fb088	bl	0x575e84 ; symbol stub for: _memcmp
00000000002fb08c	cbz	w0, 0x2faf78
00000000002fb090	add	x0, x23, #0x1
00000000002fb094	sub	x8, x25, x0
00000000002fb098	cmp	x8, x21
00000000002fb09c	b.ge	0x2fb064
00000000002fb0a0	b	0x2faf74
00000000002fb0a4	ldp	x0, x8, [sp, #0x8]
00000000002fb0a8	cmp	x8, #0x7
00000000002fb0ac	b.ne	0x2fb120
00000000002fb0b0	ldr	w8, [x0]
00000000002fb0b4	mov	w9, #0x4544
00000000002fb0b8	movk	w9, #0x4146, lsl #16
00000000002fb0bc	eor	w8, w8, w9
00000000002fb0c0	ldur	w9, [x0, #0x3]
00000000002fb0c4	mov	w10, #0x5541
00000000002fb0c8	movk	w10, #0x544c, lsl #16
; ... (truncated 188 instructions)
```

### `AlertPresenter::SplitMessage() const`

- **符号原名**：`__ZNK14AlertPresenter12SplitMessageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
00000000002fb4d8	sub	sp, sp, #0x90
00000000002fb4dc	stp	x22, x21, [sp, #0x60]
00000000002fb4e0	stp	x20, x19, [sp, #0x70]
00000000002fb4e4	stp	x29, x30, [sp, #0x80]
00000000002fb4e8	add	x29, sp, #0x80
00000000002fb4ec	mov	x19, x8
00000000002fb4f0	stp	xzr, xzr, [x8]
00000000002fb4f4	str	xzr, [x8, #0x10]
00000000002fb4f8	add	x20, x0, #0x10
00000000002fb4fc	ldrsb	w8, [x0, #0x27]
00000000002fb500	tbnz	w8, #0x1f, 0x2fb544
00000000002fb504	and	x9, x8, #0xff
00000000002fb508	mov	x8, x20
00000000002fb50c	cbz	x9, 0x2fb54c
00000000002fb510	add	x10, x8, x9
00000000002fb514	mov	x11, x8
00000000002fb518	ldrb	w12, [x11]
00000000002fb51c	cmp	w12, #0xa
00000000002fb520	b.eq	0x2fb534
00000000002fb524	add	x11, x11, #0x1
00000000002fb528	subs	x9, x9, #0x1
00000000002fb52c	b.ne	0x2fb518
00000000002fb530	mov	x11, x10
00000000002fb534	sub	x8, x11, x8
00000000002fb538	cmp	x11, x10
00000000002fb53c	csinv	x21, x8, xzr, ne
00000000002fb540	b	0x2fb550
00000000002fb544	ldp	x8, x9, [x0, #0x10]
00000000002fb548	cbnz	x9, 0x2fb510
00000000002fb54c	mov	x21, #-0x1
00000000002fb550	add	x0, sp, #0x40
00000000002fb554	add	x4, sp, #0x20
00000000002fb558	mov	x1, x20
00000000002fb55c	mov	x2, #0x0
00000000002fb560	mov	x3, x21
00000000002fb564	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002fb568	add	x1, sp, #0x40
00000000002fb56c	mov	x0, x19
00000000002fb570	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000002fb574	stp	xzr, xzr, [sp, #0x20]
00000000002fb578	str	xzr, [sp, #0x30]
00000000002fb57c	cmn	x21, #0x1
00000000002fb580	b.eq	0x2fb5bc
00000000002fb584	add	x0, sp, #0x8
00000000002fb588	sub	x4, x29, #0x28
00000000002fb58c	mov	x1, x20
00000000002fb590	mov	x2, x21
00000000002fb594	mov	x3, #-0x1
00000000002fb598	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002fb59c	ldur	q0, [sp, #0x8]
00000000002fb5a0	str	q0, [sp, #0x20]
00000000002fb5a4	ldr	x8, [sp, #0x18]
00000000002fb5a8	str	x8, [sp, #0x30]
00000000002fb5ac	adrp	x1, 794 ; 0x615000
00000000002fb5b0	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002fb5b4	add	x0, sp, #0x20
00000000002fb5b8	bl	0x57424c ; symbol stub for: __ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000002fb5bc	ldp	x21, x8, [x19, #0x8]
00000000002fb5c0	cmp	x21, x8
00000000002fb5c4	b.eq	0x2fb5e4
00000000002fb5c8	ldrsb	w8, [sp, #0x37]
00000000002fb5cc	tbnz	w8, #0x1f, 0x2fb5f4
00000000002fb5d0	ldr	q0, [sp, #0x20]
00000000002fb5d4	ldr	x8, [sp, #0x30]
00000000002fb5d8	str	x8, [x21, #0x10]
00000000002fb5dc	str	q0, [x21]
00000000002fb5e0	b	0x2fb600
00000000002fb5e4	add	x1, sp, #0x20
00000000002fb5e8	mov	x0, x19
00000000002fb5ec	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000002fb5f0	b	0x2fb608
00000000002fb5f4	ldp	x1, x2, [sp, #0x20]
00000000002fb5f8	mov	x0, x21
00000000002fb5fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002fb600	add	x8, x21, #0x18
00000000002fb604	str	x8, [x19, #0x8]
00000000002fb608	ldrsb	w8, [sp, #0x37]
00000000002fb60c	tbz	w8, #0x1f, 0x2fb618
00000000002fb610	ldr	x0, [sp, #0x20]
00000000002fb614	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb618	ldrsb	w8, [sp, #0x57]
00000000002fb61c	tbz	w8, #0x1f, 0x2fb628
00000000002fb620	ldr	x0, [sp, #0x40]
00000000002fb624	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb628	ldp	x29, x30, [sp, #0x80]
00000000002fb62c	ldp	x20, x19, [sp, #0x70]
00000000002fb630	ldp	x22, x21, [sp, #0x60]
00000000002fb634	add	sp, sp, #0x90
00000000002fb638	ret
00000000002fb63c	mov	x20, x0
00000000002fb640	str	x21, [x19, #0x8]
00000000002fb644	b	0x2fb650
00000000002fb648	b	0x2fb64c
00000000002fb64c	mov	x20, x0
00000000002fb650	ldrsb	w8, [sp, #0x37]
00000000002fb654	tbz	w8, #0x1f, 0x2fb668
00000000002fb658	ldr	x0, [sp, #0x20]
00000000002fb65c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb660	b	0x2fb668
00000000002fb664	mov	x20, x0
00000000002fb668	ldrsb	w8, [sp, #0x57]
00000000002fb66c	tbz	w8, #0x1f, 0x2fb680
00000000002fb670	ldr	x0, [sp, #0x40]
00000000002fb674	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb678	b	0x2fb680
00000000002fb67c	mov	x20, x0
00000000002fb680	str	x19, [sp, #0x40]
00000000002fb684	add	x0, sp, #0x40
00000000002fb688	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002fb68c	mov	x0, x20
00000000002fb690	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AlertPresenter::FindCancelButtonIndex() const`

- **符号原名**：`__ZNK14AlertPresenter21FindCancelButtonIndexEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000002fb694	sub	sp, sp, #0xb0
00000000002fb698	stp	x24, x23, [sp, #0x70]
00000000002fb69c	stp	x22, x21, [sp, #0x80]
00000000002fb6a0	stp	x20, x19, [sp, #0x90]
00000000002fb6a4	stp	x29, x30, [sp, #0xa0]
00000000002fb6a8	add	x29, sp, #0xa0
00000000002fb6ac	stp	xzr, xzr, [x29, #-0x48]
00000000002fb6b0	stur	xzr, [x29, #-0x38]
00000000002fb6b4	ldp	x1, x2, [x0, #0x28]
00000000002fb6b8	sub	x8, x2, x1
00000000002fb6bc	asr	x8, x8, #3
00000000002fb6c0	mov	x23, #-0x5555555555555556
00000000002fb6c4	movk	x23, #0xaaab
00000000002fb6c8	mul	x3, x8, x23
00000000002fb6cc	sub	x22, x29, #0x48
00000000002fb6d0	sub	x0, x29, #0x48
00000000002fb6d4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
00000000002fb6d8	ldp	x8, x9, [x29, #-0x48]
00000000002fb6dc	cmp	x9, x8
00000000002fb6e0	b.eq	0x2fb76c
00000000002fb6e4	mov	x24, #0x0
00000000002fb6e8	mov	x19, #0x0
00000000002fb6ec	adrp	x20, 797 ; 0x618000
00000000002fb6f0	add	x20, x20, #0xa5d ; literal pool for: "Cancel"
00000000002fb6f4	add	x1, x8, x24
00000000002fb6f8	add	x0, sp, #0x38
00000000002fb6fc	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002fb700	mov	x0, sp
00000000002fb704	mov	x1, x20
00000000002fb708	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002fb70c	add	x0, sp, #0x18
00000000002fb710	mov	x1, sp
00000000002fb714	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002fb718	add	x0, sp, #0x38
00000000002fb71c	add	x1, sp, #0x18
00000000002fb720	bl	0x5749f0 ; symbol stub for: __ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
00000000002fb724	mov	x21, x0
00000000002fb728	add	x0, sp, #0x18
00000000002fb72c	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000002fb730	ldrsb	w8, [sp, #0x17]
00000000002fb734	tbz	w8, #0x1f, 0x2fb740
00000000002fb738	ldr	x0, [sp]
00000000002fb73c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb740	add	x0, sp, #0x38
00000000002fb744	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000002fb748	tbnz	w21, #0x0, 0x2fb770
00000000002fb74c	add	x19, x19, #0x1
00000000002fb750	ldp	x8, x9, [x29, #-0x48]
00000000002fb754	sub	x9, x9, x8
00000000002fb758	asr	x9, x9, #3
00000000002fb75c	mul	x9, x9, x23
00000000002fb760	add	x24, x24, #0x18
00000000002fb764	cmp	x9, x19
00000000002fb768	b.hi	0x2fb6f4
00000000002fb76c	mov	w19, #-0x1
00000000002fb770	str	x22, [sp, #0x38]
00000000002fb774	add	x0, sp, #0x38
00000000002fb778	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002fb77c	mov	x0, x19
00000000002fb780	ldp	x29, x30, [sp, #0xa0]
00000000002fb784	ldp	x20, x19, [sp, #0x90]
00000000002fb788	ldp	x22, x21, [sp, #0x80]
00000000002fb78c	ldp	x24, x23, [sp, #0x70]
00000000002fb790	add	sp, sp, #0xb0
00000000002fb794	ret
00000000002fb798	mov	x19, x0
00000000002fb79c	b	0x2fb7ac
00000000002fb7a0	mov	x19, x0
00000000002fb7a4	add	x0, sp, #0x18
00000000002fb7a8	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000002fb7ac	ldrsb	w8, [sp, #0x17]
00000000002fb7b0	tbz	w8, #0x1f, 0x2fb7c4
00000000002fb7b4	ldr	x0, [sp]
00000000002fb7b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb7bc	b	0x2fb7c4
00000000002fb7c0	mov	x19, x0
00000000002fb7c4	add	x0, sp, #0x38
00000000002fb7c8	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000002fb7cc	b	0x2fb7d4
00000000002fb7d0	mov	x19, x0
00000000002fb7d4	sub	x8, x29, #0x48
00000000002fb7d8	str	x8, [sp, #0x38]
00000000002fb7dc	add	x0, sp, #0x38
00000000002fb7e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002fb7e4	mov	x0, x19
00000000002fb7e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AlertPresenter::AlertPresenterForException(std::exception const&)`

- **符号原名**：`__ZN14AlertPresenter26AlertPresenterForExceptionERKSt9exception`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000002fb7ec	sub	sp, sp, #0x40
00000000002fb7f0	stp	x20, x19, [sp, #0x20]
00000000002fb7f4	stp	x29, x30, [sp, #0x30]
00000000002fb7f8	add	x29, sp, #0x30
00000000002fb7fc	mov	x19, x8
00000000002fb800	adrp	x8, 929 ; 0x69c000
00000000002fb804	add	x8, x8, #0x1b0
00000000002fb808	str	x8, [x19]
00000000002fb80c	mov	w8, #0x2
00000000002fb810	strh	w8, [x19, #0x8]
00000000002fb814	movi.2d	v0, #0000000000000000
00000000002fb818	mov	x20, x19
00000000002fb81c	str	q0, [x20, #0x10]!
00000000002fb820	stp	xzr, xzr, [x19, #0x50]
00000000002fb824	str	xzr, [x19, #0x48]
00000000002fb828	stp	q0, q0, [x19, #0x20]
00000000002fb82c	str	wzr, [x19, #0x40]
00000000002fb830	ldr	x8, [x0]
00000000002fb834	ldr	x8, [x8, #0x10]
00000000002fb838	blr	x8
00000000002fb83c	mov	x1, x0
00000000002fb840	add	x0, sp, #0x8
00000000002fb844	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002fb848	add	x1, sp, #0x8
00000000002fb84c	mov	x0, x20
00000000002fb850	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002fb854	ldrsb	w8, [sp, #0x1f]
00000000002fb858	tbz	w8, #0x1f, 0x2fb864
00000000002fb85c	ldr	x0, [sp, #0x8]
00000000002fb860	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb864	adrp	x1, 800 ; 0x61b000
00000000002fb868	add	x1, x1, #0xcd9 ; literal pool for: "Close"
00000000002fb86c	add	x0, sp, #0x8
00000000002fb870	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002fb874	add	x1, sp, #0x8
00000000002fb878	mov	x0, x19
00000000002fb87c	bl	__ZN14AlertPresenter9AddButtonERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002fb880	ldrsb	w8, [sp, #0x1f]
00000000002fb884	tbz	w8, #0x1f, 0x2fb890
00000000002fb888	ldr	x0, [sp, #0x8]
00000000002fb88c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb890	ldp	x29, x30, [sp, #0x30]
00000000002fb894	ldp	x20, x19, [sp, #0x20]
00000000002fb898	add	sp, sp, #0x40
00000000002fb89c	ret
00000000002fb8a0	b	0x2fb8a8
00000000002fb8a4	b	0x2fb8c0
00000000002fb8a8	mov	x20, x0
00000000002fb8ac	ldrsb	w8, [sp, #0x1f]
00000000002fb8b0	tbz	w8, #0x1f, 0x2fb8c4
00000000002fb8b4	ldr	x0, [sp, #0x8]
00000000002fb8b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb8bc	b	0x2fb8c4
00000000002fb8c0	mov	x20, x0
00000000002fb8c4	mov	x0, x19
00000000002fb8c8	bl	__ZN14AlertPresenterD2Ev
00000000002fb8cc	mov	x0, x20
00000000002fb8d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AlertPresenter::AlertPresenterForUnknownError()`

- **符号原名**：`__ZN14AlertPresenter29AlertPresenterForUnknownErrorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000002fb92c	sub	sp, sp, #0x40
00000000002fb930	stp	x20, x19, [sp, #0x20]
00000000002fb934	stp	x29, x30, [sp, #0x30]
00000000002fb938	add	x29, sp, #0x30
00000000002fb93c	mov	x19, x8
00000000002fb940	adrp	x8, 929 ; 0x69c000
00000000002fb944	add	x8, x8, #0x1b0
00000000002fb948	str	x8, [x19]
00000000002fb94c	mov	w8, #0x2
00000000002fb950	strh	w8, [x19, #0x8]
00000000002fb954	movi.2d	v0, #0000000000000000
00000000002fb958	mov	x20, x19
00000000002fb95c	str	q0, [x20, #0x10]!
00000000002fb960	stp	xzr, xzr, [x19, #0x50]
00000000002fb964	str	xzr, [x19, #0x48]
00000000002fb968	stp	q0, q0, [x19, #0x20]
00000000002fb96c	str	wzr, [x19, #0x40]
00000000002fb970	adrp	x1, 812 ; 0x627000
00000000002fb974	add	x1, x1, #0xf9 ; literal pool for: "An unknown error occurred"
00000000002fb978	add	x0, sp, #0x8
00000000002fb97c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002fb980	add	x1, sp, #0x8
00000000002fb984	mov	x0, x20
00000000002fb988	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002fb98c	ldrsb	w8, [sp, #0x1f]
00000000002fb990	tbz	w8, #0x1f, 0x2fb99c
00000000002fb994	ldr	x0, [sp, #0x8]
00000000002fb998	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb99c	adrp	x1, 800 ; 0x61b000
00000000002fb9a0	add	x1, x1, #0xcd9 ; literal pool for: "Close"
00000000002fb9a4	add	x0, sp, #0x8
00000000002fb9a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002fb9ac	add	x1, sp, #0x8
00000000002fb9b0	mov	x0, x19
00000000002fb9b4	bl	__ZN14AlertPresenter9AddButtonERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002fb9b8	ldrsb	w8, [sp, #0x1f]
00000000002fb9bc	tbz	w8, #0x1f, 0x2fb9c8
00000000002fb9c0	ldr	x0, [sp, #0x8]
00000000002fb9c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb9c8	ldp	x29, x30, [sp, #0x30]
00000000002fb9cc	ldp	x20, x19, [sp, #0x20]
00000000002fb9d0	add	sp, sp, #0x40
00000000002fb9d4	ret
00000000002fb9d8	b	0x2fb9e0
00000000002fb9dc	b	0x2fb9f8
00000000002fb9e0	mov	x20, x0
00000000002fb9e4	ldrsb	w8, [sp, #0x1f]
00000000002fb9e8	tbz	w8, #0x1f, 0x2fb9fc
00000000002fb9ec	ldr	x0, [sp, #0x8]
00000000002fb9f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb9f4	b	0x2fb9fc
00000000002fb9f8	mov	x20, x0
00000000002fb9fc	mov	x0, x19
00000000002fba00	bl	__ZN14AlertPresenterD2Ev
00000000002fba04	mov	x0, x20
00000000002fba08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AlertPresenter::AlertPresenter(short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14AlertPresenterC2EsRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000002fac38	sub	sp, sp, #0x50
00000000002fac3c	stp	x24, x23, [sp, #0x10]
00000000002fac40	stp	x22, x21, [sp, #0x20]
00000000002fac44	stp	x20, x19, [sp, #0x30]
00000000002fac48	stp	x29, x30, [sp, #0x40]
00000000002fac4c	add	x29, sp, #0x40
00000000002fac50	mov	x19, x0
00000000002fac54	adrp	x8, 930 ; 0x69c000
00000000002fac58	add	x8, x8, #0x1b0
00000000002fac5c	str	x8, [x0]
00000000002fac60	strh	w1, [x0, #0x8]
00000000002fac64	movi.2d	v0, #0000000000000000
00000000002fac68	mov	x21, x0
00000000002fac6c	str	q0, [x21, #0x10]!
00000000002fac70	mov	x23, x0
00000000002fac74	str	xzr, [x23, #0x48]!
00000000002fac78	add	x22, x0, #0x28
00000000002fac7c	stp	xzr, xzr, [x0, #0x50]
00000000002fac80	stp	q0, q0, [x0, #0x20]
00000000002fac84	str	wzr, [x0, #0x40]
00000000002fac88	mov	x1, x2
00000000002fac8c	bl	__ZN14AlertPresenter20InitializeWithMarkupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002fac90	mov	x0, x19
00000000002fac94	ldp	x29, x30, [sp, #0x40]
00000000002fac98	ldp	x20, x19, [sp, #0x30]
00000000002fac9c	ldp	x22, x21, [sp, #0x20]
00000000002faca0	ldp	x24, x23, [sp, #0x10]
00000000002faca4	add	sp, sp, #0x50
00000000002faca8	ret
00000000002facac	mov	x20, x0
00000000002facb0	ldrsb	w8, [x19, #0x5f]
00000000002facb4	tbz	w8, #0x1f, 0x2facc0
00000000002facb8	ldr	x0, [x23]
00000000002facbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002facc0	str	x22, [sp, #0x8]
00000000002facc4	add	x0, sp, #0x8
00000000002facc8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002faccc	ldrsb	w8, [x19, #0x27]
00000000002facd0	tbz	w8, #0x1f, 0x2facdc
00000000002facd4	ldr	x0, [x21]
00000000002facd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002facdc	mov	x0, x20
00000000002face0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AlertPresenter::~AlertPresenter()`

- **符号原名**：`__ZN14AlertPresenterD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000002fb3c0	sub	sp, sp, #0x30
00000000002fb3c4	stp	x20, x19, [sp, #0x10]
00000000002fb3c8	stp	x29, x30, [sp, #0x20]
00000000002fb3cc	add	x29, sp, #0x20
00000000002fb3d0	mov	x19, x0
00000000002fb3d4	adrp	x8, 929 ; 0x69c000
00000000002fb3d8	add	x8, x8, #0x1b0
00000000002fb3dc	str	x8, [x0]
00000000002fb3e0	ldrsb	w8, [x0, #0x5f]
00000000002fb3e4	tbz	w8, #0x1f, 0x2fb3f0
00000000002fb3e8	ldr	x0, [x19, #0x48]
00000000002fb3ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb3f0	add	x8, x19, #0x28
00000000002fb3f4	str	x8, [sp, #0x8]
00000000002fb3f8	add	x0, sp, #0x8
00000000002fb3fc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002fb400	ldrsb	w8, [x19, #0x27]
00000000002fb404	tbz	w8, #0x1f, 0x2fb410
00000000002fb408	ldr	x0, [x19, #0x10]
00000000002fb40c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fb410	mov	x0, x19
00000000002fb414	ldp	x29, x30, [sp, #0x20]
00000000002fb418	ldp	x20, x19, [sp, #0x10]
00000000002fb41c	add	sp, sp, #0x30
00000000002fb420	ret
```

### `AlertPresenter::AlertPresenterForErrorCode(short)`

- **符号原名**：`__ZN14AlertPresenter26AlertPresenterForErrorCodeEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000002fb8d4	sub	sp, sp, #0x50
00000000002fb8d8	stp	x20, x19, [sp, #0x30]
00000000002fb8dc	stp	x29, x30, [sp, #0x40]
00000000002fb8e0	add	x29, sp, #0x40
00000000002fb8e4	mov	x1, x0
00000000002fb8e8	mov	x19, x8
00000000002fb8ec	add	x0, sp, #0x8
00000000002fb8f0	bl	__ZN14OSErrExceptionC1Es
00000000002fb8f4	add	x0, sp, #0x8
00000000002fb8f8	mov	x8, x19
00000000002fb8fc	bl	__ZN14AlertPresenter26AlertPresenterForExceptionERKSt9exception
00000000002fb900	add	x0, sp, #0x8
00000000002fb904	bl	__ZN14OSErrExceptionD2Ev
00000000002fb908	ldp	x29, x30, [sp, #0x40]
00000000002fb90c	ldp	x20, x19, [sp, #0x30]
00000000002fb910	add	sp, sp, #0x50
00000000002fb914	ret
00000000002fb918	mov	x19, x0
00000000002fb91c	add	x0, sp, #0x8
00000000002fb920	bl	__ZN14OSErrExceptionD2Ev
00000000002fb924	mov	x0, x19
00000000002fb928	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AlertPresenter::AlertPresenter()`

- **符号原名**：`__ZN14AlertPresenterC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000002fabd8	adrp	x8, 930 ; 0x69c000
00000000002fabdc	add	x8, x8, #0x1b0
00000000002fabe0	str	x8, [x0]
00000000002fabe4	mov	w8, #0x2
00000000002fabe8	strh	w8, [x0, #0x8]
00000000002fabec	stp	xzr, xzr, [x0, #0x50]
00000000002fabf0	str	xzr, [x0, #0x48]
00000000002fabf4	movi.2d	v0, #0000000000000000
00000000002fabf8	stp	q0, q0, [x0, #0x10]
00000000002fabfc	str	q0, [x0, #0x30]
00000000002fac00	str	wzr, [x0, #0x40]
00000000002fac04	ret
```

### `AlertPresenter::AlertPresenter()`

- **符号原名**：`__ZN14AlertPresenterC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000002fac08	adrp	x8, 930 ; 0x69c000
00000000002fac0c	add	x8, x8, #0x1b0
00000000002fac10	str	x8, [x0]
00000000002fac14	mov	w8, #0x2
00000000002fac18	strh	w8, [x0, #0x8]
00000000002fac1c	stp	xzr, xzr, [x0, #0x50]
00000000002fac20	str	xzr, [x0, #0x48]
00000000002fac24	movi.2d	v0, #0000000000000000
00000000002fac28	stp	q0, q0, [x0, #0x10]
00000000002fac2c	str	q0, [x0, #0x30]
00000000002fac30	str	wzr, [x0, #0x40]
00000000002fac34	ret
```

### `AlertPresenter::Present() const`

- **符号原名**：`__ZNK14AlertPresenter7PresentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000002fb4ac	stp	x20, x19, [sp, #-0x20]!
00000000002fb4b0	stp	x29, x30, [sp, #0x10]
00000000002fb4b4	add	x29, sp, #0x10
00000000002fb4b8	mov	x19, x0
00000000002fb4bc	bl	__ZN17LocatableServiceTI19AlertDisplayServiceE10GetServiceEv
00000000002fb4c0	ldr	x8, [x0]
00000000002fb4c4	ldr	x2, [x8, #0x18]
00000000002fb4c8	mov	x1, x19
00000000002fb4cc	ldp	x29, x30, [sp, #0x10]
00000000002fb4d0	ldp	x20, x19, [sp], #0x20
00000000002fb4d4	br	x2
```

### `AlertPresenter::AddButton(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14AlertPresenter9AddButtonERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000002fb45c	mov	x8, x0
00000000002fb460	add	x0, x0, #0x28
00000000002fb464	ldp	x9, x8, [x8, #0x30]
00000000002fb468	cmp	x9, x8
00000000002fb46c	b.eq	0x2fb474
00000000002fb470	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
00000000002fb474	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
```

### `AlertPresenter::~AlertPresenter()`

- **符号原名**：`__ZN14AlertPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002fb428	stp	x29, x30, [sp, #-0x10]!
00000000002fb42c	mov	x29, sp
00000000002fb430	bl	__ZN14AlertPresenterD2Ev
00000000002fb434	ldp	x29, x30, [sp], #0x10
00000000002fb438	b	0x5759a4 ; symbol stub for: __ZdlPv
```


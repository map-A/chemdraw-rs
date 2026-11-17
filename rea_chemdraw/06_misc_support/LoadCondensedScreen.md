# 类反汇编规范：`LoadCondensedScreen`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LoadCondensedScreen::LoadCondensedScreen()` | 1 | Trivial/Inline |
| `LoadCondensedScreen::LoadCondensedScreen()` | 257 | Complex |
| `LoadCondensedScreen::SublimePacket::~SublimePacket()` | 14 | Medium |
| `LoadCondensedScreen::PreLoadEverythingToMakeThreadSafe()` | 42 | Complex |
| `LoadCondensedScreen::SublimePacket::Load()` | 127 | Complex |
| `LoadCondensedScreen::LoadByNickname(ScreenParameters&, char const*)` | 80 | Complex |
| `LoadCondensedScreen::LoadByWidth(ScreenParameters&, int, int, int)` | 76 | Complex |
| `LoadCondensedScreen::SublimePacket* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, LoadCondensedScreen::SublimePacket*, std::__1::__less<void, void>&>(LoadCondensedScreen::SublimePacket*, LoadCondensedScreen::SublimePacket*, std::__1::__less<void, void>&)` | 134 | Complex |
| `LoadCondensedScreen::SublimePacket::operator<(LoadCondensedScreen::SublimePacket const&) const` | 23 | Medium |
| `LoadCondensedScreen::SublimePacket* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, LoadCondensedScreen::SublimePacket*, LoadCondensedScreen::SublimePacket*>(LoadCondensedScreen::SublimePacket*, LoadCondensedScreen::SublimePacket*, LoadCondensedScreen::SublimePacket*, std::__1::__less<void, void>&)` | 77 | Complex |
| `LoadCondensedScreen::SublimePacket* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, LoadCondensedScreen::SublimePacket*>(LoadCondensedScreen::SublimePacket*, std::__1::__less<void, void>&, std::__1::iterator_traits<LoadCondensedScreen::SublimePacket*>::difference_type)` | 58 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LoadCondensedScreen::LoadCondensedScreen()`

- **符号原名**：`__ZN19LoadCondensedScreenC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：257 行

```asm
00000000006dae00	sub	sp, sp, #0xc0
00000000006dae04	stp	x22, x21, [sp, #0x90]
00000000006dae08	stp	x20, x19, [sp, #0xa0]
00000000006dae0c	stp	x29, x30, [sp, #0xb0]
00000000006dae10	add	x29, sp, #0xb0
00000000006dae14	mov	x19, x0
00000000006dae18	adrp	x8, 796 ; 0x9f6000
00000000006dae1c	add	x8, x8, #0x160
00000000006dae20	ldp	x9, x8, [x8]
00000000006dae24	cmp	x9, x8
00000000006dae28	b.ne	0x6db18c
00000000006dae2c	adrp	x0, 791 ; 0x9f1000
00000000006dae30	add	x0, x0, #0xe0
00000000006dae34	stur	x0, [x29, #-0x28]
00000000006dae38	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006dae3c	adrp	x20, 796 ; 0x9f6000
00000000006dae40	add	x20, x20, #0x160
00000000006dae44	mov	x0, x20
00000000006dae48	mov	w1, #0x4
00000000006dae4c	bl	__ZNSt3__16vectorIN19LoadCondensedScreen13SublimePacketENS_9allocatorIS2_EEE7reserveEm
00000000006dae50	adrp	x8, 782 ; 0x9e8000
00000000006dae54	ldr	x21, [x8, #0x790]
00000000006dae58	adrp	x1, 628 ; 0x94e000
00000000006dae5c	add	x1, x1, #0xb0c ; literal pool for: "msf_79_p5_c400"
00000000006dae60	mov	x0, sp
00000000006dae64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dae68	movi.2d	v0, #0000000000000000
00000000006dae6c	stur	q0, [sp, #0x2e]
00000000006dae70	stur	q0, [sp, #0x58]
00000000006dae74	stur	q0, [sp, #0x4e]
00000000006dae78	stur	q0, [sp, #0x3e]
00000000006dae7c	stur	q0, [sp, #0x1e]
00000000006dae80	mov	w8, #-0x1
00000000006dae84	str	w8, [sp, #0x34]
00000000006dae88	mov	w8, #0x2
00000000006dae8c	str	w8, [sp, #0x18]
00000000006dae90	strh	wzr, [sp, #0x1c]
00000000006dae94	str	x21, [sp, #0x68]
00000000006dae98	strb	wzr, [sp, #0x70]
00000000006dae9c	adrp	x8, 656 ; 0x96a000
00000000006daea0	ldr	q0, [x8, #0x330]
00000000006daea4	stur	q0, [sp, #0x74]
00000000006daea8	mov	w8, #0xa
00000000006daeac	str	w8, [sp, #0x84]
00000000006daeb0	adrp	x22, 796 ; 0x9f6000
00000000006daeb4	add	x22, x22, #0x168
00000000006daeb8	ldp	x21, x8, [x22]
00000000006daebc	cmp	x21, x8
00000000006daec0	b.hs	0x6daee8
00000000006daec4	adrp	x0, 796 ; 0x9f6000
00000000006daec8	add	x0, x0, #0x170
00000000006daecc	mov	x2, sp
00000000006daed0	mov	x1, x21
00000000006daed4	bl	__ZNSt3__19allocatorIN19LoadCondensedScreen13SublimePacketEE9constructB8ue170006IS2_JS2_EEEvPT_DpOT0_
00000000006daed8	add	x8, x21, #0x88
00000000006daedc	adrp	x9, 796 ; 0x9f6000
00000000006daee0	str	x8, [x9, #0x168]
00000000006daee4	b	0x6daef8
00000000006daee8	adrp	x0, 796 ; 0x9f6000
00000000006daeec	add	x0, x0, #0x160
00000000006daef0	mov	x1, sp
00000000006daef4	bl	__ZNSt3__16vectorIN19LoadCondensedScreen13SublimePacketENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
00000000006daef8	mov	x8, sp
00000000006daefc	add	x0, x8, #0x38
00000000006daf00	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006daf04	ldrsb	w8, [sp, #0x17]
00000000006daf08	tbz	w8, #0x1f, 0x6daf14
00000000006daf0c	ldr	x0, [sp]
00000000006daf10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006daf14	adrp	x8, 782 ; 0x9e8000
00000000006daf18	ldr	x21, [x8, #0x798]
00000000006daf1c	adrp	x1, 628 ; 0x94e000
00000000006daf20	add	x1, x1, #0xb1b ; literal pool for: "mss_79_p5_c400"
00000000006daf24	mov	x0, sp
00000000006daf28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006daf2c	movi.2d	v0, #0000000000000000
00000000006daf30	stur	q0, [sp, #0x2e]
00000000006daf34	stur	q0, [sp, #0x58]
00000000006daf38	stur	q0, [sp, #0x4e]
00000000006daf3c	stur	q0, [sp, #0x3e]
00000000006daf40	stur	q0, [sp, #0x1e]
00000000006daf44	mov	w8, #-0x1
00000000006daf48	str	w8, [sp, #0x34]
00000000006daf4c	mov	w8, #0x2
00000000006daf50	str	w8, [sp, #0x18]
00000000006daf54	strh	wzr, [sp, #0x1c]
00000000006daf58	str	x21, [sp, #0x68]
00000000006daf5c	strb	wzr, [sp, #0x70]
00000000006daf60	adrp	x8, 656 ; 0x96a000
00000000006daf64	ldr	q0, [x8, #0x340]
00000000006daf68	stur	q0, [sp, #0x74]
00000000006daf6c	mov	w8, #0xa
00000000006daf70	str	w8, [sp, #0x84]
00000000006daf74	ldp	x21, x8, [x22]
00000000006daf78	cmp	x21, x8
00000000006daf7c	b.hs	0x6dafa4
00000000006daf80	adrp	x0, 796 ; 0x9f6000
00000000006daf84	add	x0, x0, #0x170
00000000006daf88	mov	x2, sp
00000000006daf8c	mov	x1, x21
00000000006daf90	bl	__ZNSt3__19allocatorIN19LoadCondensedScreen13SublimePacketEE9constructB8ue170006IS2_JS2_EEEvPT_DpOT0_
00000000006daf94	add	x8, x21, #0x88
00000000006daf98	adrp	x9, 796 ; 0x9f6000
00000000006daf9c	str	x8, [x9, #0x168]
00000000006dafa0	b	0x6dafb4
00000000006dafa4	adrp	x0, 796 ; 0x9f6000
00000000006dafa8	add	x0, x0, #0x160
00000000006dafac	mov	x1, sp
00000000006dafb0	bl	__ZNSt3__16vectorIN19LoadCondensedScreen13SublimePacketENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
00000000006dafb4	mov	x8, sp
00000000006dafb8	add	x0, x8, #0x38
00000000006dafbc	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006dafc0	ldrsb	w8, [sp, #0x17]
00000000006dafc4	tbz	w8, #0x1f, 0x6dafd0
00000000006dafc8	ldr	x0, [sp]
00000000006dafcc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dafd0	adrp	x8, 782 ; 0x9e8000
00000000006dafd4	ldr	x21, [x8, #0x7a0]
00000000006dafd8	adrp	x1, 628 ; 0x94e000
00000000006dafdc	add	x1, x1, #0xb2a ; literal pool for: "msx_79_p5_c400"
00000000006dafe0	mov	x0, sp
00000000006dafe4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dafe8	movi.2d	v0, #0000000000000000
00000000006dafec	stur	q0, [sp, #0x2e]
00000000006daff0	stur	q0, [sp, #0x58]
00000000006daff4	stur	q0, [sp, #0x4e]
00000000006daff8	stur	q0, [sp, #0x3e]
00000000006daffc	stur	q0, [sp, #0x1e]
00000000006db000	mov	w8, #-0x1
00000000006db004	str	w8, [sp, #0x34]
00000000006db008	mov	w8, #0x2
00000000006db00c	str	w8, [sp, #0x18]
00000000006db010	strh	wzr, [sp, #0x1c]
00000000006db014	str	x21, [sp, #0x68]
00000000006db018	strb	wzr, [sp, #0x70]
00000000006db01c	adrp	x8, 655 ; 0x96a000
00000000006db020	ldr	q0, [x8, #0x350]
00000000006db024	stur	q0, [sp, #0x74]
00000000006db028	mov	w8, #0x1e
00000000006db02c	str	w8, [sp, #0x84]
00000000006db030	ldp	x21, x8, [x22]
00000000006db034	cmp	x21, x8
00000000006db038	b.hs	0x6db060
00000000006db03c	adrp	x0, 795 ; 0x9f6000
00000000006db040	add	x0, x0, #0x170
00000000006db044	mov	x2, sp
00000000006db048	mov	x1, x21
00000000006db04c	bl	__ZNSt3__19allocatorIN19LoadCondensedScreen13SublimePacketEE9constructB8ue170006IS2_JS2_EEEvPT_DpOT0_
00000000006db050	add	x8, x21, #0x88
00000000006db054	adrp	x9, 795 ; 0x9f6000
00000000006db058	str	x8, [x9, #0x168]
00000000006db05c	b	0x6db070
00000000006db060	adrp	x0, 795 ; 0x9f6000
00000000006db064	add	x0, x0, #0x160
00000000006db068	mov	x1, sp
00000000006db06c	bl	__ZNSt3__16vectorIN19LoadCondensedScreen13SublimePacketENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
00000000006db070	mov	x8, sp
00000000006db074	add	x0, x8, #0x38
00000000006db078	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006db07c	ldrsb	w8, [sp, #0x17]
00000000006db080	tbz	w8, #0x1f, 0x6db08c
00000000006db084	ldr	x0, [sp]
00000000006db088	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006db08c	adrp	x8, 781 ; 0x9e8000
00000000006db090	ldr	x21, [x8, #0x7a8]
00000000006db094	adrp	x1, 627 ; 0x94e000
00000000006db098	add	x1, x1, #0xb39 ; literal pool for: "msk_79_p6_c400"
00000000006db09c	mov	x0, sp
00000000006db0a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006db0a4	movi.2d	v0, #0000000000000000
00000000006db0a8	stur	q0, [sp, #0x2e]
00000000006db0ac	stur	q0, [sp, #0x58]
00000000006db0b0	stur	q0, [sp, #0x4e]
00000000006db0b4	stur	q0, [sp, #0x3e]
00000000006db0b8	stur	q0, [sp, #0x1e]
00000000006db0bc	mov	w8, #-0x1
00000000006db0c0	str	w8, [sp, #0x34]
00000000006db0c4	mov	w8, #0x2
00000000006db0c8	str	w8, [sp, #0x18]
00000000006db0cc	strh	wzr, [sp, #0x1c]
00000000006db0d0	str	x21, [sp, #0x68]
00000000006db0d4	strb	wzr, [sp, #0x70]
00000000006db0d8	adrp	x8, 655 ; 0x96a000
00000000006db0dc	ldr	q0, [x8, #0x360]
00000000006db0e0	stur	q0, [sp, #0x74]
00000000006db0e4	mov	w8, #0xa
00000000006db0e8	str	w8, [sp, #0x84]
00000000006db0ec	ldp	x21, x8, [x22]
00000000006db0f0	cmp	x21, x8
00000000006db0f4	b.hs	0x6db11c
00000000006db0f8	adrp	x0, 795 ; 0x9f6000
00000000006db0fc	add	x0, x0, #0x170
00000000006db100	mov	x2, sp
00000000006db104	mov	x1, x21
00000000006db108	bl	__ZNSt3__19allocatorIN19LoadCondensedScreen13SublimePacketEE9constructB8ue170006IS2_JS2_EEEvPT_DpOT0_
00000000006db10c	add	x8, x21, #0x88
00000000006db110	adrp	x9, 795 ; 0x9f6000
00000000006db114	str	x8, [x9, #0x168]
00000000006db118	b	0x6db12c
00000000006db11c	adrp	x0, 795 ; 0x9f6000
00000000006db120	add	x0, x0, #0x160
00000000006db124	mov	x1, sp
00000000006db128	bl	__ZNSt3__16vectorIN19LoadCondensedScreen13SublimePacketENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
00000000006db12c	mov	x8, sp
00000000006db130	add	x0, x8, #0x38
00000000006db134	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006db138	ldrsb	w8, [sp, #0x17]
00000000006db13c	tbz	w8, #0x1f, 0x6db148
00000000006db140	ldr	x0, [sp]
00000000006db144	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006db148	ldp	x0, x1, [x20]
00000000006db14c	subs	x8, x1, x0
00000000006db150	asr	x8, x8, #3
00000000006db154	mov	x9, #-0xf0f0f0f0f0f0f10
00000000006db158	movk	x9, #0xf0f1
00000000006db15c	mul	x8, x8, x9
00000000006db160	clz	x8, x8
00000000006db164	mov	w9, #0x7e
00000000006db168	sub	x8, x9, x8, lsl #1
00000000006db16c	cmp	x1, x0
00000000006db170	csel	x3, xzr, x8, eq
00000000006db174	mov	x2, sp
00000000006db178	mov	w4, #0x1
00000000006db17c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN19LoadCondensedScreen13SublimePacketELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
00000000006db180	adrp	x0, 790 ; 0x9f1000
00000000006db184	add	x0, x0, #0xe0
00000000006db188	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006db18c	mov	x0, x19
00000000006db190	ldp	x29, x30, [sp, #0xb0]
00000000006db194	ldp	x20, x19, [sp, #0xa0]
00000000006db198	ldp	x22, x21, [sp, #0x90]
00000000006db19c	add	sp, sp, #0xc0
00000000006db1a0	ret
00000000006db1a4	b	0x6db1bc
00000000006db1a8	b	0x6db1c4
00000000006db1ac	b	0x6db1bc
00000000006db1b0	b	0x6db1c4
00000000006db1b4	b	0x6db1bc
00000000006db1b8	b	0x6db1c4
00000000006db1bc	mov	x19, x0
00000000006db1c0	b	0x6db1d0
00000000006db1c4	mov	x19, x0
00000000006db1c8	adrp	x8, 795 ; 0x9f6000
00000000006db1cc	str	x21, [x8, #0x168]
00000000006db1d0	mov	x0, sp
00000000006db1d4	bl	__ZN19LoadCondensedScreen13SublimePacketD1Ev
00000000006db1d8	b	0x6db1f4
00000000006db1dc	bl	___clang_call_terminate
00000000006db1e0	b	0x6db1f0
00000000006db1e4	b	0x6db1f0
; ... (truncated 7 instructions)
```

### `LoadCondensedScreen::SublimePacket* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, LoadCondensedScreen::SublimePacket*, std::__1::__less<void, void>&>(LoadCondensedScreen::SublimePacket*, LoadCondensedScreen::SublimePacket*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN19LoadCondensedScreen13SublimePacketERNS_6__lessIvvEEEET0_S8_S8_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
00000000006df788	sub	sp, sp, #0xd0
00000000006df78c	stp	x24, x23, [sp, #0x90]
00000000006df790	stp	x22, x21, [sp, #0xa0]
00000000006df794	stp	x20, x19, [sp, #0xb0]
00000000006df798	stp	x29, x30, [sp, #0xc0]
00000000006df79c	add	x29, sp, #0xc0
00000000006df7a0	mov	x23, x1
00000000006df7a4	mov	x21, x0
00000000006df7a8	ldr	q0, [x0]
00000000006df7ac	str	q0, [sp]
00000000006df7b0	ldr	x8, [x0, #0x10]
00000000006df7b4	str	x8, [sp, #0x10]
00000000006df7b8	stp	xzr, xzr, [x0, #0x8]
00000000006df7bc	str	xzr, [x0]
00000000006df7c0	mov	x24, sp
00000000006df7c4	add	x19, x24, #0x18
00000000006df7c8	add	x22, x0, #0x18
00000000006df7cc	movi.2d	v0, #0000000000000000
00000000006df7d0	stur	q0, [sp, #0x18]
00000000006df7d4	stur	q0, [sp, #0x28]
00000000006df7d8	stur	q0, [sp, #0x38]
00000000006df7dc	stur	q0, [sp, #0x48]
00000000006df7e0	stur	q0, [sp, #0x58]
00000000006df7e4	mov	x0, x19
00000000006df7e8	mov	x1, x22
00000000006df7ec	bl	__ZN16ScreenParametersaSERKS_
00000000006df7f0	ldur	q0, [x21, #0x68]
00000000006df7f4	stur	q0, [sp, #0x68]
00000000006df7f8	ldur	q0, [x21, #0x78]
00000000006df7fc	stur	q0, [sp, #0x78]
00000000006df800	sub	x1, x23, #0x88
00000000006df804	mov	x0, sp
00000000006df808	bl	__ZNK19LoadCondensedScreen13SublimePacketltERKS0_
00000000006df80c	tbz	w0, #0x0, 0x6df82c
00000000006df810	mov	x20, x21
00000000006df814	add	x20, x20, #0x88
00000000006df818	mov	x0, sp
00000000006df81c	mov	x1, x20
00000000006df820	bl	__ZNK19LoadCondensedScreen13SublimePacketltERKS0_
00000000006df824	tbz	w0, #0x0, 0x6df814
00000000006df828	b	0x6df850
00000000006df82c	add	x8, x21, #0x88
00000000006df830	mov	x20, x8
00000000006df834	cmp	x8, x23
00000000006df838	b.hs	0x6df850
00000000006df83c	mov	x0, sp
00000000006df840	mov	x1, x20
00000000006df844	bl	__ZNK19LoadCondensedScreen13SublimePacketltERKS0_
00000000006df848	add	x8, x20, #0x88
00000000006df84c	cbz	w0, 0x6df830
00000000006df850	cmp	x20, x23
00000000006df854	b.hs	0x6df8a4
00000000006df858	sub	x23, x23, #0x88
00000000006df85c	mov	x0, sp
00000000006df860	mov	x1, x23
00000000006df864	bl	__ZNK19LoadCondensedScreen13SublimePacketltERKS0_
00000000006df868	tbnz	w0, #0x0, 0x6df858
00000000006df86c	b	0x6df8a4
00000000006df870	mov	x0, x20
00000000006df874	mov	x1, x23
00000000006df878	bl	__ZNSt3__14swapB8ue170006IN19LoadCondensedScreen13SublimePacketEEENS_9enable_ifIXaasr21is_move_constructibleIT_EE5valuesr18is_move_assignableIS4_EE5valueEvE4typeERS4_S7_
00000000006df87c	add	x20, x20, #0x88
00000000006df880	mov	x0, sp
00000000006df884	mov	x1, x20
00000000006df888	bl	__ZNK19LoadCondensedScreen13SublimePacketltERKS0_
00000000006df88c	cbz	w0, 0x6df87c
00000000006df890	sub	x23, x23, #0x88
00000000006df894	mov	x0, sp
00000000006df898	mov	x1, x23
00000000006df89c	bl	__ZNK19LoadCondensedScreen13SublimePacketltERKS0_
00000000006df8a0	tbnz	w0, #0x0, 0x6df890
00000000006df8a4	cmp	x20, x23
00000000006df8a8	b.lo	0x6df870
00000000006df8ac	sub	x23, x20, #0x88
00000000006df8b0	cmp	x23, x21
00000000006df8b4	b.eq	0x6df8f8
00000000006df8b8	ldrsb	w8, [x21, #0x17]
00000000006df8bc	tbz	w8, #0x1f, 0x6df8c8
00000000006df8c0	ldr	x0, [x21]
00000000006df8c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006df8c8	ldr	q0, [x23]
00000000006df8cc	ldr	x8, [x23, #0x10]
00000000006df8d0	str	x8, [x21, #0x10]
00000000006df8d4	str	q0, [x21]
00000000006df8d8	sturb	wzr, [x20, #-0x71]
00000000006df8dc	sturb	wzr, [x20, #-0x88]
00000000006df8e0	sub	x1, x20, #0x70
00000000006df8e4	mov	x0, x22
00000000006df8e8	bl	__ZN16ScreenParametersaSERKS_
00000000006df8ec	add	x8, x21, #0x68
00000000006df8f0	ldp	q0, q1, [x20, #-0x20]
00000000006df8f4	stp	q0, q1, [x8]
00000000006df8f8	ldursb	w8, [x20, #-0x71]
00000000006df8fc	tbz	w8, #0x1f, 0x6df908
00000000006df900	ldr	x0, [x23]
00000000006df904	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006df908	ldr	q0, [sp]
00000000006df90c	ldr	x8, [sp, #0x10]
00000000006df910	str	x8, [x23, #0x10]
00000000006df914	str	q0, [x23]
00000000006df918	strb	wzr, [sp, #0x17]
00000000006df91c	strb	wzr, [sp]
00000000006df920	sub	x0, x20, #0x70
00000000006df924	mov	x1, x19
00000000006df928	bl	__ZN16ScreenParametersaSERKS_
00000000006df92c	add	x8, x24, #0x68
00000000006df930	ldp	q0, q1, [x8]
00000000006df934	stp	q0, q1, [x20, #-0x20]
00000000006df938	mov	x8, sp
00000000006df93c	add	x0, x8, #0x38
00000000006df940	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006df944	ldrsb	w8, [sp, #0x17]
00000000006df948	tbz	w8, #0x1f, 0x6df954
00000000006df94c	ldr	x0, [sp]
00000000006df950	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006df954	mov	x0, x20
00000000006df958	ldp	x29, x30, [sp, #0xc0]
00000000006df95c	ldp	x20, x19, [sp, #0xb0]
00000000006df960	ldp	x22, x21, [sp, #0xa0]
00000000006df964	ldp	x24, x23, [sp, #0x90]
00000000006df968	add	sp, sp, #0xd0
00000000006df96c	ret
00000000006df970	mov	x19, x0
00000000006df974	ldrsb	w8, [sp, #0x17]
00000000006df978	tbz	w8, #0x1f, 0x6df998
00000000006df97c	ldr	x0, [sp]
00000000006df980	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006df984	b	0x6df998
00000000006df988	b	0x6df98c
00000000006df98c	mov	x19, x0
00000000006df990	mov	x0, sp
00000000006df994	bl	__ZN19LoadCondensedScreen13SublimePacketD1Ev
00000000006df998	mov	x0, x19
00000000006df99c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LoadCondensedScreen::SublimePacket::Load()`

- **符号原名**：`__ZN19LoadCondensedScreen13SublimePacket4LoadEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：127 行

```asm
00000000006db394	sub	sp, sp, #0xa0
00000000006db398	stp	x22, x21, [sp, #0x70]
00000000006db39c	stp	x20, x19, [sp, #0x80]
00000000006db3a0	stp	x29, x30, [sp, #0x90]
00000000006db3a4	add	x29, sp, #0x90
00000000006db3a8	ldrb	w8, [x0, #0x70]
00000000006db3ac	cbz	w8, 0x6db3b8
00000000006db3b0	mov	w20, #0x1
00000000006db3b4	b	0x6db53c
00000000006db3b8	mov	x19, x0
00000000006db3bc	ldr	x20, [x0, #0x68]
00000000006db3c0	mov	x0, x20
00000000006db3c4	bl	0x889ba4 ; symbol stub for: _strlen
00000000006db3c8	stur	xzr, [x29, #-0x30]
00000000006db3cc	sxtw	x1, w0
00000000006db3d0	sub	x2, x29, #0x30
00000000006db3d4	mov	x0, x20
00000000006db3d8	mov	w3, #0x0
00000000006db3dc	bl	__Z14csBase64DecodePKclRPcb
00000000006db3e0	stur	x0, [x29, #-0x28]
00000000006db3e4	ldur	x1, [x29, #-0x30]
00000000006db3e8	cbz	x1, 0x6db404
00000000006db3ec	mov	x2, x0
00000000006db3f0	add	x0, sp, #0x48
00000000006db3f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000006db3f8	ldrb	w8, [sp, #0x5f]
00000000006db3fc	ldp	x10, x9, [sp, #0x48]
00000000006db400	b	0x6db418
00000000006db404	mov	x9, #0x0
00000000006db408	mov	x10, #0x0
00000000006db40c	mov	w8, #0x0
00000000006db410	stp	xzr, xzr, [sp, #0x48]
00000000006db414	str	xzr, [sp, #0x58]
00000000006db418	sxtb	w11, w8
00000000006db41c	cmp	w11, #0x0
00000000006db420	mov	w11, #0x1
00000000006db424	str	w11, [sp, #0x18]
00000000006db428	adrp	x21, 754 ; 0x9cd000
00000000006db42c	add	x21, x21, #0x568
00000000006db430	add	x12, sp, #0x48
00000000006db434	csel	x10, x10, x12, lt
00000000006db438	add	x12, x21, #0x10
00000000006db43c	stp	x12, xzr, [sp, #0x8]
00000000006db440	csel	x8, x9, x8, lt
00000000006db444	add	x22, sp, #0x8
00000000006db448	strb	w11, [sp, #0x1c]
00000000006db44c	stp	x10, xzr, [sp, #0x20]
00000000006db450	stp	x10, x10, [sp, #0x30]
00000000006db454	add	x8, x10, w8, uxtw
00000000006db458	str	x8, [sp, #0x40]
00000000006db45c	add	x0, x19, #0x18
00000000006db460	add	x1, sp, #0x8
00000000006db464	mov	w2, #0x0
00000000006db468	mov	x3, #0x0
00000000006db46c	bl	__ZN16ScreenParameters9SerializeER14csBinaryStreamiPP5ccErr
00000000006db470	mov	x20, x0
00000000006db474	tbz	w0, #0x0, 0x6db4f4
00000000006db478	mov	w8, #0x1
00000000006db47c	strb	w8, [x19, #0x70]
00000000006db480	ldr	w8, [x19, #0x74]
00000000006db484	ldr	w9, [x19, #0x18]
00000000006db488	ldr	x10, [x19, #0x38]
00000000006db48c	cbz	x10, 0x6db4a4
00000000006db490	ldp	x11, x10, [x10]
00000000006db494	cmp	x11, x10
00000000006db498	b.eq	0x6db4a4
00000000006db49c	ldr	w10, [x19, #0x40]
00000000006db4a0	b	0x6db4b4
00000000006db4a4	ldp	w12, w10, [x19, #0x28]
00000000006db4a8	ldr	w11, [x19, #0x24]
00000000006db4ac	add	w10, w10, w11
00000000006db4b0	add	w10, w10, w12
00000000006db4b4	cmp	w8, w9
00000000006db4b8	b.ne	0x6db4e8
00000000006db4bc	ldr	w8, [x19, #0x78]
00000000006db4c0	ldrh	w9, [x19, #0x1c]
00000000006db4c4	cmp	w8, w9
00000000006db4c8	b.ne	0x6db4e8
00000000006db4cc	ldr	w8, [x19, #0x7c]
00000000006db4d0	ldr	w9, [x19, #0x30]
00000000006db4d4	cmp	w8, w9
00000000006db4d8	b.ne	0x6db4e8
00000000006db4dc	ldr	w8, [x19, #0x80]
00000000006db4e0	cmp	w8, w10
00000000006db4e4	b.eq	0x6db4f4
00000000006db4e8	adrp	x0, 628 ; 0x94f000
00000000006db4ec	add	x0, x0, #0xcf ; literal pool for: "Bad cond screen"
00000000006db4f0	bl	__ZN5ccErr5ThrowEPKcz
00000000006db4f4	add	x19, x22, #0x8
00000000006db4f8	add	x0, x22, #0x20
00000000006db4fc	add	x8, x21, #0x10
00000000006db500	str	x8, [sp, #0x8]
00000000006db504	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
00000000006db508	adrp	x8, 738 ; 0x9bd000
00000000006db50c	add	x8, x8, #0x9b8
00000000006db510	add	x8, x8, #0x10
00000000006db514	str	x8, [sp, #0x8]
00000000006db518	mov	x0, x19
00000000006db51c	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000006db520	ldrsb	w8, [sp, #0x5f]
00000000006db524	tbz	w8, #0x1f, 0x6db530
00000000006db528	ldr	x0, [sp, #0x48]
00000000006db52c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006db530	ldur	x0, [x29, #-0x30]
00000000006db534	cbz	x0, 0x6db53c
00000000006db538	bl	0x889274 ; symbol stub for: __ZdaPv
00000000006db53c	mov	x0, x20
00000000006db540	ldp	x29, x30, [sp, #0x90]
00000000006db544	ldp	x20, x19, [sp, #0x80]
00000000006db548	ldp	x22, x21, [sp, #0x70]
00000000006db54c	add	sp, sp, #0xa0
00000000006db550	ret
00000000006db554	b	0x6db560
00000000006db558	mov	x19, x0
00000000006db55c	b	0x6db57c
00000000006db560	mov	x19, x0
00000000006db564	add	x0, sp, #0x8
00000000006db568	bl	__ZN34csBinaryStream_OnBuffer_WithEndianILb1EED1Ev
00000000006db56c	ldrsb	w8, [sp, #0x5f]
00000000006db570	tbz	w8, #0x1f, 0x6db57c
00000000006db574	ldr	x0, [sp, #0x48]
00000000006db578	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006db57c	ldur	x0, [x29, #-0x30]
00000000006db580	cbz	x0, 0x6db588
00000000006db584	bl	0x889274 ; symbol stub for: __ZdaPv
00000000006db588	mov	x0, x19
00000000006db58c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LoadCondensedScreen::LoadByNickname(ScreenParameters&, char const*)`

- **符号原名**：`__ZN19LoadCondensedScreen14LoadByNicknameER16ScreenParametersPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000006db590	sub	sp, sp, #0x50
00000000006db594	stp	x24, x23, [sp, #0x10]
00000000006db598	stp	x22, x21, [sp, #0x20]
00000000006db59c	stp	x20, x19, [sp, #0x30]
00000000006db5a0	stp	x29, x30, [sp, #0x40]
00000000006db5a4	add	x29, sp, #0x40
00000000006db5a8	mov	x20, x2
00000000006db5ac	mov	x19, x1
00000000006db5b0	adrp	x0, 790 ; 0x9f1000
00000000006db5b4	add	x0, x0, #0xe0
00000000006db5b8	str	x0, [sp, #0x8]
00000000006db5bc	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006db5c0	cbz	x20, 0x6db650
00000000006db5c4	ldrb	w8, [x20]
00000000006db5c8	cbz	w8, 0x6db644
00000000006db5cc	adrp	x8, 795 ; 0x9f6000
00000000006db5d0	add	x8, x8, #0x160
00000000006db5d4	ldp	x8, x9, [x8]
00000000006db5d8	sub	x8, x9, x8
00000000006db5dc	asr	x8, x8, #3
00000000006db5e0	mov	x9, #-0xf0f0f0f0f0f0f10
00000000006db5e4	movk	x9, #0xf0f1
00000000006db5e8	mul	x8, x8, x9
00000000006db5ec	tbnz	w8, #0x1f, 0x6db688
00000000006db5f0	and	x21, x8, #0xffffffff
00000000006db5f4	lsl	x9, x21, #4
00000000006db5f8	add	x8, x9, w8, uxtw
00000000006db5fc	lsl	x22, x8, #3
00000000006db600	adrp	x23, 795 ; 0x9f6000
00000000006db604	ldr	x8, [x23, #0x160]
00000000006db608	add	x8, x8, x22
00000000006db60c	ldrsb	w9, [x8, #0x17]
00000000006db610	ldr	x10, [x8]
00000000006db614	cmp	w9, #0x0
00000000006db618	csel	x0, x10, x8, lt
00000000006db61c	mov	x1, x20
00000000006db620	mov	w2, #0x0
00000000006db624	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
00000000006db628	tbnz	w0, #0x0, 0x6db64c
00000000006db62c	sub	x8, x21, #0x1
00000000006db630	sub	x22, x22, #0x88
00000000006db634	cmp	x21, #0x0
00000000006db638	mov	x21, x8
00000000006db63c	b.gt	0x6db604
00000000006db640	b	0x6db688
00000000006db644	mov	x20, #0x0
00000000006db648	b	0x6db650
00000000006db64c	and	x20, x21, #0xffffffff
00000000006db650	adrp	x21, 795 ; 0x9f6000
00000000006db654	ldr	x8, [x21, #0x160]
00000000006db658	mov	w9, #0x88
00000000006db65c	madd	x0, x20, x9, x8
00000000006db660	bl	__ZN19LoadCondensedScreen13SublimePacket4LoadEv
00000000006db664	cbz	w0, 0x6db688
00000000006db668	ldr	x8, [x21, #0x160]
00000000006db66c	mov	w9, #0x88
00000000006db670	madd	x8, x20, x9, x8
00000000006db674	add	x1, x8, #0x18
00000000006db678	mov	x0, x19
00000000006db67c	bl	__ZN16ScreenParametersaSERKS_
00000000006db680	mov	w19, #0x1
00000000006db684	b	0x6db68c
00000000006db688	mov	w19, #0x0
00000000006db68c	adrp	x0, 790 ; 0x9f1000
00000000006db690	add	x0, x0, #0xe0
00000000006db694	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006db698	mov	x0, x19
00000000006db69c	ldp	x29, x30, [sp, #0x40]
00000000006db6a0	ldp	x20, x19, [sp, #0x30]
00000000006db6a4	ldp	x22, x21, [sp, #0x20]
00000000006db6a8	ldp	x24, x23, [sp, #0x10]
00000000006db6ac	add	sp, sp, #0x50
00000000006db6b0	ret
00000000006db6b4	bl	___clang_call_terminate
00000000006db6b8	b	0x6db6bc
00000000006db6bc	mov	x19, x0
00000000006db6c0	add	x0, sp, #0x8
00000000006db6c4	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000006db6c8	mov	x0, x19
00000000006db6cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LoadCondensedScreen::SublimePacket* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, LoadCondensedScreen::SublimePacket*, LoadCondensedScreen::SublimePacket*>(LoadCondensedScreen::SublimePacket*, LoadCondensedScreen::SublimePacket*, LoadCondensedScreen::SublimePacket*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN19LoadCondensedScreen13SublimePacketES7_EET1_S8_S8_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000006e01a8	stp	x26, x25, [sp, #-0x50]!
00000000006e01ac	stp	x24, x23, [sp, #0x10]
00000000006e01b0	stp	x22, x21, [sp, #0x20]
00000000006e01b4	stp	x20, x19, [sp, #0x30]
00000000006e01b8	stp	x29, x30, [sp, #0x40]
00000000006e01bc	add	x29, sp, #0x40
00000000006e01c0	mov	x22, x2
00000000006e01c4	cmp	x0, x1
00000000006e01c8	b.eq	0x6e02c0
00000000006e01cc	mov	x19, x3
00000000006e01d0	mov	x20, x1
00000000006e01d4	mov	x21, x0
00000000006e01d8	sub	x25, x1, x0
00000000006e01dc	mov	x8, #0x7878787878787878
00000000006e01e0	movk	x8, #0x7879
00000000006e01e4	smulh	x8, x25, x8
00000000006e01e8	asr	x9, x8, #6
00000000006e01ec	add	x23, x9, x8, lsr #63
00000000006e01f0	cmp	x25, #0x89
00000000006e01f4	b.lt	0x6e022c
00000000006e01f8	sub	x8, x23, #0x2
00000000006e01fc	lsr	x8, x8, #1
00000000006e0200	add	x26, x8, #0x1
00000000006e0204	mov	w9, #0x88
00000000006e0208	madd	x24, x8, x9, x21
00000000006e020c	mov	x0, x21
00000000006e0210	mov	x1, x19
00000000006e0214	mov	x2, x23
00000000006e0218	mov	x3, x24
00000000006e021c	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN19LoadCondensedScreen13SublimePacketEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
00000000006e0220	sub	x24, x24, #0x88
00000000006e0224	sub	x26, x26, #0x1
00000000006e0228	cbnz	x26, 0x6e020c
00000000006e022c	mov	x24, x20
00000000006e0230	cmp	x20, x22
00000000006e0234	b.eq	0x6e027c
00000000006e0238	mov	x24, x20
00000000006e023c	mov	x0, x24
00000000006e0240	mov	x1, x21
00000000006e0244	bl	__ZNK19LoadCondensedScreen13SublimePacketltERKS0_
00000000006e0248	cbz	w0, 0x6e026c
00000000006e024c	mov	x0, x24
00000000006e0250	mov	x1, x21
00000000006e0254	bl	__ZNSt3__14swapB8ue170006IN19LoadCondensedScreen13SublimePacketEEENS_9enable_ifIXaasr21is_move_constructibleIT_EE5valuesr18is_move_assignableIS4_EE5valueEvE4typeERS4_S7_
00000000006e0258	mov	x0, x21
00000000006e025c	mov	x1, x19
00000000006e0260	mov	x2, x23
00000000006e0264	mov	x3, x21
00000000006e0268	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN19LoadCondensedScreen13SublimePacketEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
00000000006e026c	add	x24, x24, #0x88
00000000006e0270	cmp	x24, x22
00000000006e0274	b.ne	0x6e023c
00000000006e0278	mov	x24, x22
00000000006e027c	cmp	x25, #0x89
00000000006e0280	b.lt	0x6e02bc
00000000006e0284	mov	x8, #-0xf0f0f0f0f0f0f10
00000000006e0288	movk	x8, #0xf0f1
00000000006e028c	umulh	x8, x25, x8
00000000006e0290	lsr	x22, x8, #7
00000000006e0294	mov	x0, x21
00000000006e0298	mov	x1, x20
00000000006e029c	mov	x2, x19
00000000006e02a0	mov	x3, x22
00000000006e02a4	bl	__ZNSt3__110__pop_heapB8ue170006INS_17_ClassicAlgPolicyENS_6__lessIvvEEPN19LoadCondensedScreen13SublimePacketEEEvT1_S7_RT0_NS_15iterator_traitsIS7_E15difference_typeE
00000000006e02a8	sub	x20, x20, #0x88
00000000006e02ac	sub	x8, x22, #0x1
00000000006e02b0	cmp	x22, #0x2
00000000006e02b4	mov	x22, x8
00000000006e02b8	b.hi	0x6e0294
00000000006e02bc	mov	x22, x24
00000000006e02c0	mov	x0, x22
00000000006e02c4	ldp	x29, x30, [sp, #0x40]
00000000006e02c8	ldp	x20, x19, [sp, #0x30]
00000000006e02cc	ldp	x22, x21, [sp, #0x20]
00000000006e02d0	ldp	x24, x23, [sp, #0x10]
00000000006e02d4	ldp	x26, x25, [sp], #0x50
00000000006e02d8	ret
```

### `LoadCondensedScreen::LoadByWidth(ScreenParameters&, int, int, int)`

- **符号原名**：`__ZN19LoadCondensedScreen11LoadByWidthER16ScreenParametersiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000006db6d0	sub	sp, sp, #0x50
00000000006db6d4	stp	x24, x23, [sp, #0x10]
00000000006db6d8	stp	x22, x21, [sp, #0x20]
00000000006db6dc	stp	x20, x19, [sp, #0x30]
00000000006db6e0	stp	x29, x30, [sp, #0x40]
00000000006db6e4	add	x29, sp, #0x40
00000000006db6e8	mov	x21, x4
00000000006db6ec	mov	x22, x3
00000000006db6f0	mov	x23, x2
00000000006db6f4	mov	x19, x1
00000000006db6f8	adrp	x0, 790 ; 0x9f1000
00000000006db6fc	add	x0, x0, #0xe0
00000000006db700	str	x0, [sp, #0x8]
00000000006db704	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006db708	adrp	x8, 795 ; 0x9f6000
00000000006db70c	add	x8, x8, #0x160
00000000006db710	ldp	x20, x9, [x8]
00000000006db714	sub	x8, x9, x20
00000000006db718	asr	x8, x8, #3
00000000006db71c	mov	x9, #-0xf0f0f0f0f0f0f10
00000000006db720	movk	x9, #0xf0f1
00000000006db724	mul	x10, x8, x9
00000000006db728	cmp	w10, #0x1
00000000006db72c	b.lt	0x6db79c
00000000006db730	ldr	w8, [x19]
00000000006db734	ldrh	w9, [x19, #0x4]
00000000006db738	and	x10, x10, #0xffffffff
00000000006db73c	ldr	w11, [x20, #0x74]
00000000006db740	cmp	w8, w11
00000000006db744	b.ne	0x6db790
00000000006db748	ldr	w11, [x20, #0x78]
00000000006db74c	cmp	w11, w9
00000000006db750	b.gt	0x6db790
00000000006db754	cmp	w23, #0x1
00000000006db758	b.lt	0x6db768
00000000006db75c	ldr	w11, [x20, #0x7c]
00000000006db760	cmp	w11, w23
00000000006db764	b.ne	0x6db790
00000000006db768	cmp	w22, #0x1
00000000006db76c	b.lt	0x6db77c
00000000006db770	ldr	w11, [x20, #0x80]
00000000006db774	cmp	w11, w22
00000000006db778	b.ne	0x6db790
00000000006db77c	cmp	w21, #0x1
00000000006db780	b.lt	0x6db7c8
00000000006db784	ldr	w11, [x20, #0x84]
00000000006db788	cmp	w11, w21
00000000006db78c	b.eq	0x6db7c8
00000000006db790	add	x20, x20, #0x88
00000000006db794	subs	x10, x10, #0x1
00000000006db798	b.ne	0x6db73c
00000000006db79c	mov	w19, #0x0
00000000006db7a0	adrp	x0, 790 ; 0x9f1000
00000000006db7a4	add	x0, x0, #0xe0
00000000006db7a8	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006db7ac	mov	x0, x19
00000000006db7b0	ldp	x29, x30, [sp, #0x40]
00000000006db7b4	ldp	x20, x19, [sp, #0x30]
00000000006db7b8	ldp	x22, x21, [sp, #0x20]
00000000006db7bc	ldp	x24, x23, [sp, #0x10]
00000000006db7c0	add	sp, sp, #0x50
00000000006db7c4	ret
00000000006db7c8	mov	x0, x20
00000000006db7cc	bl	__ZN19LoadCondensedScreen13SublimePacket4LoadEv
00000000006db7d0	cbz	w0, 0x6db79c
00000000006db7d4	add	x1, x20, #0x18
00000000006db7d8	mov	x0, x19
00000000006db7dc	bl	__ZN16ScreenParametersaSERKS_
00000000006db7e0	mov	w19, #0x1
00000000006db7e4	b	0x6db7a0
00000000006db7e8	mov	x19, x0
00000000006db7ec	add	x0, sp, #0x8
00000000006db7f0	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000006db7f4	mov	x0, x19
00000000006db7f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000006db7fc	bl	___clang_call_terminate
```

### `LoadCondensedScreen::SublimePacket* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, LoadCondensedScreen::SublimePacket*>(LoadCondensedScreen::SublimePacket*, std::__1::__less<void, void>&, std::__1::iterator_traits<LoadCondensedScreen::SublimePacket*>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN19LoadCondensedScreen13SublimePacketEEET1_S8_OT0_NS_15iterator_traitsIS8_E15difference_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000006e0728	stp	x26, x25, [sp, #-0x50]!
00000000006e072c	stp	x24, x23, [sp, #0x10]
00000000006e0730	stp	x22, x21, [sp, #0x20]
00000000006e0734	stp	x20, x19, [sp, #0x30]
00000000006e0738	stp	x29, x30, [sp, #0x40]
00000000006e073c	add	x29, sp, #0x40
00000000006e0740	mov	x19, x2
00000000006e0744	mov	x20, x0
00000000006e0748	mov	x24, #0x0
00000000006e074c	sub	x8, x2, #0x2
00000000006e0750	sub	x9, x2, #0x1
00000000006e0754	cmp	x8, #0x0
00000000006e0758	csel	x8, x9, x8, lt
00000000006e075c	asr	x23, x8, #1
00000000006e0760	mov	w25, #0x88
00000000006e0764	mov	x8, x24
00000000006e0768	madd	x9, x24, x25, x20
00000000006e076c	add	x21, x9, #0x88
00000000006e0770	lsl	x9, x24, #1
00000000006e0774	mov	w24, #0x1
00000000006e0778	bfi	x24, x8, #1, #63
00000000006e077c	add	x26, x9, #0x2
00000000006e0780	cmp	x26, x19
00000000006e0784	b.ge	0x6e07a4
00000000006e0788	add	x22, x21, #0x88
00000000006e078c	mov	x0, x21
00000000006e0790	mov	x1, x22
00000000006e0794	bl	__ZNK19LoadCondensedScreen13SublimePacketltERKS0_
00000000006e0798	cmp	w0, #0x0
00000000006e079c	csel	x21, x22, x21, ne
00000000006e07a0	csel	x24, x26, x24, ne
00000000006e07a4	ldrsb	w8, [x20, #0x17]
00000000006e07a8	tbz	w8, #0x1f, 0x6e07b4
00000000006e07ac	ldr	x0, [x20]
00000000006e07b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e07b4	ldr	q0, [x21]
00000000006e07b8	ldr	x8, [x21, #0x10]
00000000006e07bc	str	x8, [x20, #0x10]
00000000006e07c0	str	q0, [x20]
00000000006e07c4	strb	wzr, [x21, #0x17]
00000000006e07c8	strb	wzr, [x21]
00000000006e07cc	add	x0, x20, #0x18
00000000006e07d0	add	x1, x21, #0x18
00000000006e07d4	bl	__ZN16ScreenParametersaSERKS_
00000000006e07d8	ldur	q0, [x21, #0x68]
00000000006e07dc	ldur	q1, [x21, #0x78]
00000000006e07e0	stur	q1, [x20, #0x78]
00000000006e07e4	stur	q0, [x20, #0x68]
00000000006e07e8	mov	x20, x21
00000000006e07ec	cmp	x24, x23
00000000006e07f0	b.le	0x6e0764
00000000006e07f4	mov	x0, x21
00000000006e07f8	ldp	x29, x30, [sp, #0x40]
00000000006e07fc	ldp	x20, x19, [sp, #0x30]
00000000006e0800	ldp	x22, x21, [sp, #0x20]
00000000006e0804	ldp	x24, x23, [sp, #0x10]
00000000006e0808	ldp	x26, x25, [sp], #0x50
00000000006e080c	ret
```

### `LoadCondensedScreen::PreLoadEverythingToMakeThreadSafe()`

- **符号原名**：`__ZN19LoadCondensedScreen33PreLoadEverythingToMakeThreadSafeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000006db2ec	sub	sp, sp, #0x40
00000000006db2f0	stp	x22, x21, [sp, #0x10]
00000000006db2f4	stp	x20, x19, [sp, #0x20]
00000000006db2f8	stp	x29, x30, [sp, #0x30]
00000000006db2fc	add	x29, sp, #0x30
00000000006db300	adrp	x0, 790 ; 0x9f1000
00000000006db304	add	x0, x0, #0xe0
00000000006db308	str	x0, [sp, #0x8]
00000000006db30c	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006db310	adrp	x19, 795 ; 0x9f6000
00000000006db314	add	x19, x19, #0x160
00000000006db318	ldp	x8, x9, [x19]
00000000006db31c	cmp	x9, x8
00000000006db320	b.eq	0x6db35c
00000000006db324	mov	x20, #0x0
00000000006db328	mov	x21, #0x0
00000000006db32c	mov	x22, #-0xf0f0f0f0f0f0f10
00000000006db330	movk	x22, #0xf0f1
00000000006db334	add	x0, x8, x20
00000000006db338	bl	__ZN19LoadCondensedScreen13SublimePacket4LoadEv
00000000006db33c	add	x21, x21, #0x1
00000000006db340	ldp	x8, x9, [x19]
00000000006db344	sub	x9, x9, x8
00000000006db348	asr	x9, x9, #3
00000000006db34c	mul	x9, x9, x22
00000000006db350	add	x20, x20, #0x88
00000000006db354	cmp	x9, x21
00000000006db358	b.hi	0x6db334
00000000006db35c	adrp	x0, 790 ; 0x9f1000
00000000006db360	add	x0, x0, #0xe0
00000000006db364	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006db368	ldp	x29, x30, [sp, #0x30]
00000000006db36c	ldp	x20, x19, [sp, #0x20]
00000000006db370	ldp	x22, x21, [sp, #0x10]
00000000006db374	add	sp, sp, #0x40
00000000006db378	ret
00000000006db37c	bl	___clang_call_terminate
00000000006db380	mov	x19, x0
00000000006db384	add	x0, sp, #0x8
00000000006db388	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000006db38c	mov	x0, x19
00000000006db390	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LoadCondensedScreen::SublimePacket::operator<(LoadCondensedScreen::SublimePacket const&) const`

- **符号原名**：`__ZNK19LoadCondensedScreen13SublimePacketltERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006dfe8c	ldr	w8, [x0, #0x74]
00000000006dfe90	ldr	w9, [x1, #0x74]
00000000006dfe94	cmp	w8, w9
00000000006dfe98	b.ne	0x6dfed8
00000000006dfe9c	ldr	w8, [x0, #0x78]
00000000006dfea0	ldr	w9, [x1, #0x78]
00000000006dfea4	cmp	w8, w9
00000000006dfea8	b.ne	0x6dfee0
00000000006dfeac	ldr	w8, [x0, #0x7c]
00000000006dfeb0	ldr	w9, [x1, #0x7c]
00000000006dfeb4	cmp	w8, w9
00000000006dfeb8	b.ne	0x6dfed8
00000000006dfebc	ldr	w8, [x0, #0x80]
00000000006dfec0	ldr	w9, [x1, #0x80]
00000000006dfec4	cmp	w8, w9
00000000006dfec8	b.ne	0x6dfed8
00000000006dfecc	ldr	w8, [x0, #0x84]
00000000006dfed0	ldr	w9, [x1, #0x84]
00000000006dfed4	cmp	w8, w9
00000000006dfed8	cset	w0, lt
00000000006dfedc	ret
00000000006dfee0	cset	w0, gt
00000000006dfee4	ret
```

### `LoadCondensedScreen::SublimePacket::~SublimePacket()`

- **符号原名**：`__ZN19LoadCondensedScreen13SublimePacketD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000006db2b4	stp	x20, x19, [sp, #-0x20]!
00000000006db2b8	stp	x29, x30, [sp, #0x10]
00000000006db2bc	add	x29, sp, #0x10
00000000006db2c0	mov	x19, x0
00000000006db2c4	add	x0, x0, #0x38
00000000006db2c8	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006db2cc	ldrsb	w8, [x19, #0x17]
00000000006db2d0	tbz	w8, #0x1f, 0x6db2dc
00000000006db2d4	ldr	x0, [x19]
00000000006db2d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006db2dc	mov	x0, x19
00000000006db2e0	ldp	x29, x30, [sp, #0x10]
00000000006db2e4	ldp	x20, x19, [sp], #0x20
00000000006db2e8	ret
```


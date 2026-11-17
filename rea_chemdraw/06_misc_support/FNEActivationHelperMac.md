# 类反汇编规范：`FNEActivationHelperMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：23

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FNEActivationHelperMac::InitializeFNE(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 102 | Complex |
| `FNEActivationHelperMac::GetHostID() const` | 49 | Complex |
| `FNEActivationHelperMac::CreateTrustedStorageFolder() const` | 144 | Complex |
| `FNEActivationHelperMac::ShowPopupMessage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, FNEActivationHelperBase::FNEMessageBoxButtons, FNEActivationHelperBase::FNEMessageBoxIcon) const` | 65 | Complex |
| `FNEActivationHelperMac::ShowPopupMessageWithLog(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 115 | Complex |
| `FNEActivationHelperMac::ShowExpiryWarningIfNecessary() const` | 112 | Complex |
| `FNEActivationHelperMac::ShowWillExpireWarning(long) const` | 195 | Complex |
| `FNEActivationHelperMac::CheckLicense()` | 89 | Complex |
| `FNEActivationHelperMac::GetActivatedSKUAndProductLevel(ProgInfo&) const` | 58 | Complex |
| `FNEActivationHelperMac::ProcessResponseFiles()` | 338 | Complex |
| `FNEActivationHelperMac::~FNEActivationHelperMac()` | 1 | Trivial/Inline |
| `FNEActivationHelperMac::ProcessActivateIniFile()` | 612 | Complex |
| `FNEActivationHelperMac::GetActivationType() const` | 2 | Trivial/Inline |
| `FNEActivationHelperMac::UpdateLicenseFromServerPeriodically()` | 247 | Complex |
| `FNEActivationHelperMac::GetProgInfo() const` | 27 | Medium |
| `FNEActivationHelperMac::GetUserInfo() const` | 99 | Complex |
| `FNEActivationHelperMac::SaveUserInfo(UserInfo const&) const` | 88 | Complex |
| `FNEActivationHelperMac::HasUserInfo(UserInfo const&) const` | 22 | Medium |
| `FNEActivationHelperMac::GetSKUProductName() const` | 4 | Trivial/Inline |
| `FNEActivationHelperMac::GetLicenseExpiryTime() const` | 168 | Complex |
| `FNEActivationHelperMac::FindHelpFilePath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 71 | Complex |
| `FNEActivationHelperMac::LoadHelpFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 66 | Complex |
| `FNEActivationHelperMac::~FNEActivationHelperMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FNEActivationHelperMac::ProcessActivateIniFile()`

- **符号原名**：`__ZN22FNEActivationHelperMac22ProcessActivateIniFileEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：612 行

```asm
0000000000437444	stp	x28, x27, [sp, #-0x60]!
0000000000437448	stp	x26, x25, [sp, #0x10]
000000000043744c	stp	x24, x23, [sp, #0x20]
0000000000437450	stp	x22, x21, [sp, #0x30]
0000000000437454	stp	x20, x19, [sp, #0x40]
0000000000437458	stp	x29, x30, [sp, #0x50]
000000000043745c	add	x29, sp, #0x50
0000000000437460	sub	sp, sp, #0x280
0000000000437464	mov	x20, x0
0000000000437468	adrp	x8, 579 ; 0x67a000
000000000043746c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000437470	ldr	x8, [x8]
0000000000437474	stur	x8, [x29, #-0x60]
0000000000437478	adrp	x8, 657 ; 0x6c8000
000000000043747c	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
0000000000437480	bl	_objc_msgSend$defaultManager
0000000000437484	mov	x29, x29
0000000000437488	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000043748c	mov	x23, x0
0000000000437490	adrp	x8, 657 ; 0x6c8000
0000000000437494	ldr	x0, [x8, #0x808] ; Objc class ref: bad class ref
0000000000437498	bl	_objc_msgSend$mainBundle
000000000043749c	mov	x29, x29
00000000004374a0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004374a4	mov	x21, x0
00000000004374a8	bl	_objc_msgSend$bundleURL
00000000004374ac	mov	x29, x29
00000000004374b0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004374b4	mov	x22, x0
00000000004374b8	bl	_objc_msgSend$URLByDeletingLastPathComponent
00000000004374bc	mov	x29, x29
00000000004374c0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004374c4	mov	x24, x0
00000000004374c8	mov	x0, x22
00000000004374cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004374d0	mov	x0, x21
00000000004374d4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004374d8	mov	x0, x24
00000000004374dc	bl	_objc_msgSend$path
00000000004374e0	mov	x29, x29
00000000004374e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004374e8	mov	x22, x0
00000000004374ec	adrp	x2, 637 ; 0x6b4000
00000000004374f0	add	x2, x2, #0x558 ; Objc cfstring ref: @"bad cfstring ref"
00000000004374f4	bl	"_objc_msgSend$stringByAppendingPathComponent:"
00000000004374f8	mov	x29, x29
00000000004374fc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437500	mov	x21, x0
0000000000437504	mov	x0, x22
0000000000437508	bl	0x575fd4 ; symbol stub for: _objc_release
000000000043750c	mov	x0, x23
0000000000437510	mov	x2, x21
0000000000437514	bl	"_objc_msgSend$fileExistsAtPath:"
0000000000437518	cbz	w0, 0x437ba8
000000000043751c	mov	x0, x23
0000000000437520	mov	x2, x21
0000000000437524	bl	"_objc_msgSend$isReadableFileAtPath:"
0000000000437528	cbz	w0, 0x437ba8
000000000043752c	mov	x0, x23
0000000000437530	mov	x2, x21
0000000000437534	bl	"_objc_msgSend$contentsAtPath:"
0000000000437538	mov	x29, x29
000000000043753c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437540	mov	x19, x0
0000000000437544	cbz	x0, 0x437b90
0000000000437548	mov	x0, x19
000000000043754c	bl	_objc_msgSend$length
0000000000437550	cbz	x0, 0x437b90
0000000000437554	stp	x24, x23, [sp, #0x18]
0000000000437558	str	x19, [sp, #0x8]
000000000043755c	mov	x0, x19
0000000000437560	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
0000000000437564	mov	x24, x0
0000000000437568	str	x21, [sp, #0x10]
000000000043756c	bl	_objc_msgSend$bytes
0000000000437570	mov	x22, x0
0000000000437574	mov	x0, x24
0000000000437578	bl	_objc_msgSend$length
000000000043757c	mov	x2, x0
0000000000437580	add	x0, sp, #0x1a0
0000000000437584	mov	x1, x22
0000000000437588	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
000000000043758c	movi.2d	v0, #0000000000000000
0000000000437590	stp	q0, q0, [sp, #0x180]
0000000000437594	stp	q0, q0, [sp, #0x160]
0000000000437598	stp	q0, q0, [sp, #0x140]
000000000043759c	stp	xzr, xzr, [sp, #0x128]
00000000004375a0	str	xzr, [sp, #0x138]
00000000004375a4	adrp	x1, 508 ; 0x633000
00000000004375a8	add	x1, x1, #0x7e5 ; literal pool for: "Activation Code"
00000000004375ac	add	x19, sp, #0x1b8
00000000004375b0	add	x0, sp, #0x1b8
00000000004375b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004375b8	add	x24, x19, #0x18
00000000004375bc	adrp	x1, 508 ; 0x633000
00000000004375c0	add	x1, x1, #0x7f5 ; literal pool for: "User name"
00000000004375c4	mov	x0, x24
00000000004375c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004375cc	add	x19, sp, #0x1b8
00000000004375d0	add	x24, x19, #0x30
00000000004375d4	adrp	x1, 508 ; 0x633000
00000000004375d8	add	x1, x1, #0x77b ; literal pool for: "Organization"
00000000004375dc	mov	x0, x24
00000000004375e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004375e4	add	x24, x19, #0x48
00000000004375e8	adrp	x1, 508 ; 0x633000
00000000004375ec	add	x1, x1, #0x788 ; literal pool for: "Email"
00000000004375f0	mov	x0, x24
00000000004375f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004375f8	mov	x24, #0x0
00000000004375fc	add	x8, sp, #0x140
0000000000437600	add	x9, x8, #0x30
0000000000437604	str	x9, [sp, #0x38]
0000000000437608	add	x8, x8, #0x18
000000000043760c	stp	x20, x8, [sp, #0x28]
0000000000437610	mov	w28, #0x18
0000000000437614	add	x20, sp, #0x40
0000000000437618	add	x8, sp, #0x1b8
000000000043761c	madd	x21, x24, x28, x8
0000000000437620	ldrb	w8, [x21, #0x17]
0000000000437624	sxtb	w9, w8
0000000000437628	ldr	x10, [x21, #0x8]
000000000043762c	cmp	w9, #0x0
0000000000437630	csel	x22, x10, x8, lt
0000000000437634	add	x1, x22, #0x1
0000000000437638	add	x0, sp, #0x40
000000000043763c	add	x2, sp, #0xd0
0000000000437640	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000437644	ldrsb	w8, [sp, #0x57]
0000000000437648	ldr	x9, [sp, #0x40]
000000000043764c	cmp	w8, #0x0
0000000000437650	csel	x25, x9, x20, lt
0000000000437654	cbz	x22, 0x437674
0000000000437658	ldrsb	w8, [x21, #0x17]
000000000043765c	ldr	x9, [x21]
0000000000437660	cmp	w8, #0x0
0000000000437664	csel	x1, x9, x21, lt
0000000000437668	mov	x0, x25
000000000043766c	mov	x2, x22
0000000000437670	bl	0x575e9c ; symbol stub for: _memmove
0000000000437674	mov	w8, #0x3d
0000000000437678	strh	w8, [x25, x22]
000000000043767c	ldrb	w8, [sp, #0x1b7]
0000000000437680	sxtb	w9, w8
0000000000437684	ldr	x10, [sp, #0x1a0]
0000000000437688	cmp	w9, #0x0
000000000043768c	add	x9, sp, #0x1a0
0000000000437690	csel	x19, x10, x9, lt
0000000000437694	ldrb	w9, [sp, #0x57]
0000000000437698	sxtb	w23, w9
000000000043769c	ldp	x25, x10, [sp, #0x40]
00000000004376a0	cmp	w23, #0x0
00000000004376a4	csel	x26, x25, x20, lt
00000000004376a8	csel	x27, x10, x9, lt
00000000004376ac	cbz	x27, 0x4376d4
00000000004376b0	sxtb	w9, w8
00000000004376b4	ldr	x10, [sp, #0x1a8]
00000000004376b8	cmp	w9, #0x0
00000000004376bc	csel	x8, x10, x8, lt
00000000004376c0	add	x20, x19, x8
00000000004376c4	cmp	x8, x27
00000000004376c8	b.ge	0x4376e0
00000000004376cc	mov	x22, x20
00000000004376d0	b	0x43772c
00000000004376d4	mov	x19, #0x0
00000000004376d8	tbz	w23, #0x1f, 0x437748
00000000004376dc	b	0x437740
00000000004376e0	ldrsb	w28, [x26]
00000000004376e4	mov	x0, x19
00000000004376e8	sub	x8, x8, x27
00000000004376ec	adds	x2, x8, #0x1
00000000004376f0	b.hs	0x437724
00000000004376f4	mov	x1, x28
00000000004376f8	bl	0x575e78 ; symbol stub for: _memchr
00000000004376fc	cbz	x0, 0x437724
0000000000437700	mov	x22, x0
0000000000437704	mov	x1, x26
0000000000437708	mov	x2, x27
000000000043770c	bl	0x575e84 ; symbol stub for: _memcmp
0000000000437710	cbz	w0, 0x437728
0000000000437714	add	x0, x22, #0x1
0000000000437718	sub	x8, x20, x0
000000000043771c	cmp	x8, x27
0000000000437720	b.ge	0x4376e8
0000000000437724	mov	x22, x20
0000000000437728	mov	w28, #0x18
000000000043772c	sub	x8, x22, x19
0000000000437730	cmp	x22, x20
0000000000437734	csinv	x19, x8, xzr, ne
0000000000437738	add	x20, sp, #0x40
000000000043773c	tbz	w23, #0x1f, 0x437748
0000000000437740	mov	x0, x25
0000000000437744	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437748	cmn	x19, #0x1
000000000043774c	b.eq	0x437898
0000000000437750	ldrsb	w8, [x21, #0x17]
0000000000437754	tbnz	w8, #0x1f, 0x437760
0000000000437758	and	x8, x8, #0xff
000000000043775c	b	0x437764
0000000000437760	ldr	x8, [x21, #0x8]
0000000000437764	add	x8, x19, x8
0000000000437768	add	x2, x8, #0x1
000000000043776c	ldrb	w9, [sp, #0x1b7]
0000000000437770	sxtb	w8, w9
0000000000437774	ldp	x10, x11, [sp, #0x1a0]
0000000000437778	cmp	w8, #0x0
000000000043777c	add	x8, sp, #0x1a0
0000000000437780	csel	x8, x10, x8, lt
0000000000437784	csel	x10, x11, x9, lt
0000000000437788	cmp	x10, x2
000000000043778c	adrp	x14, 481 ; 0x618000
0000000000437790	add	x14, x14, #0x14f ; literal pool for: "\015\n"
0000000000437794	b.ls	0x437804
0000000000437798	add	x9, x8, x2
000000000043779c	add	x10, x8, x10
00000000004377a0	mov	x11, #0x0
00000000004377a4	ldrb	w12, [x9]
00000000004377a8	ldrb	w13, [x14, x11]
00000000004377ac	cmp	w12, w13
00000000004377b0	b.eq	0x4377d0
00000000004377b4	add	x11, x11, #0x1
00000000004377b8	cmp	x11, #0x2
00000000004377bc	b.ne	0x4377a8
00000000004377c0	add	x9, x9, #0x1
00000000004377c4	cmp	x9, x10
00000000004377c8	b.ne	0x4377a0
00000000004377cc	b	0x437804
00000000004377d0	cmp	x9, x10
00000000004377d4	b.eq	0x437804
00000000004377d8	sub	x8, x9, x8
00000000004377dc	stp	xzr, xzr, [sp, #0x40]
00000000004377e0	str	xzr, [sp, #0x50]
00000000004377e4	cmn	x8, #0x1
00000000004377e8	b.eq	0x43780c
00000000004377ec	sub	x3, x8, x2
00000000004377f0	add	x0, sp, #0xd0
00000000004377f4	add	x1, sp, #0x1a0
00000000004377f8	add	x4, sp, #0xa0
00000000004377fc	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000437800	b	0x437820
0000000000437804	stp	xzr, xzr, [sp, #0x40]
0000000000437808	str	xzr, [sp, #0x50]
000000000043780c	add	x0, sp, #0xd0
0000000000437810	add	x1, sp, #0x1a0
0000000000437814	add	x4, sp, #0xa0
0000000000437818	mov	x3, #-0x1
000000000043781c	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000437820	ldrsb	w8, [sp, #0x57]
0000000000437824	tbz	w8, #0x1f, 0x437830
0000000000437828	ldr	x0, [sp, #0x40]
; ... (truncated 362 instructions)
```

### `FNEActivationHelperMac::ProcessResponseFiles()`

- **符号原名**：`__ZN22FNEActivationHelperMac20ProcessResponseFilesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：338 行

```asm
0000000000436ef8	stp	x28, x27, [sp, #-0x60]!
0000000000436efc	stp	x26, x25, [sp, #0x10]
0000000000436f00	stp	x24, x23, [sp, #0x20]
0000000000436f04	stp	x22, x21, [sp, #0x30]
0000000000436f08	stp	x20, x19, [sp, #0x40]
0000000000436f0c	stp	x29, x30, [sp, #0x50]
0000000000436f10	add	x29, sp, #0x50
0000000000436f14	sub	sp, sp, #0x2c0
0000000000436f18	mov	x22, x0
0000000000436f1c	adrp	x8, 580 ; 0x67a000
0000000000436f20	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000436f24	ldr	x8, [x8]
0000000000436f28	stur	x8, [x29, #-0x68]
0000000000436f2c	adrp	x8, 658 ; 0x6c8000
0000000000436f30	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
0000000000436f34	adrp	x2, 726 ; 0x70c000
0000000000436f38	add	x2, x2, #0xa10
0000000000436f3c	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000436f40	mov	x29, x29
0000000000436f44	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436f48	mov	x2, x0
0000000000436f4c	adrp	x8, 658 ; 0x6c8000
0000000000436f50	ldr	x0, [x8, #0x798] ; Objc class ref: bad class ref
0000000000436f54	str	x2, [sp, #0x8]
0000000000436f58	mov	w3, #0x1
0000000000436f5c	bl	"_objc_msgSend$fileURLWithPath:isDirectory:"
0000000000436f60	mov	x29, x29
0000000000436f64	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436f68	str	x0, [sp, #0x10]
0000000000436f6c	adrp	x8, 658 ; 0x6c8000
0000000000436f70	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
0000000000436f74	bl	_objc_msgSend$defaultManager
0000000000436f78	mov	x29, x29
0000000000436f7c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436f80	mov	x21, x0
0000000000436f84	ldr	x2, [sp, #0x10]
0000000000436f88	mov	x3, #0x0
0000000000436f8c	mov	w4, #0x1
0000000000436f90	mov	x5, #0x0
0000000000436f94	bl	"_objc_msgSend$enumeratorAtURL:includingPropertiesForKeys:options:errorHandler:"
0000000000436f98	mov	x29, x29
0000000000436f9c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436fa0	mov	x23, x0
0000000000436fa4	add	x20, sp, #0x90
0000000000436fa8	mov	x0, x21
0000000000436fac	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436fb0	movi.2d	v0, #0000000000000000
0000000000436fb4	stp	q0, q0, [x20, #0x170]
0000000000436fb8	stp	q0, q0, [x20, #0x150]
0000000000436fbc	mov	x0, x23
0000000000436fc0	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000436fc4	mov	x21, x0
0000000000436fc8	add	x2, sp, #0x1e0
0000000000436fcc	sub	x3, x29, #0xe8
0000000000436fd0	mov	w4, #0x10
0000000000436fd4	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
0000000000436fd8	mov	x23, x0
0000000000436fdc	cbz	x0, 0x4372a0
0000000000436fe0	ldr	x8, [sp, #0x1f0]
0000000000436fe4	adrp	x24, 638 ; 0x6b4000
0000000000436fe8	add	x24, x24, #0x538 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436fec	ldr	x19, [x8]
0000000000436ff0	mov	x25, #0x0
0000000000436ff4	ldr	x8, [sp, #0x1f0]
0000000000436ff8	ldr	x8, [x8]
0000000000436ffc	cmp	x8, x19
0000000000437000	b.eq	0x43700c
0000000000437004	mov	x0, x21
0000000000437008	bl	0x575f5c ; symbol stub for: _objc_enumerationMutation
000000000043700c	ldr	x8, [sp, #0x1e8]
0000000000437010	ldr	x26, [x8, x25, lsl #3]
0000000000437014	mov	x0, x26
0000000000437018	bl	_objc_msgSend$lastPathComponent
000000000043701c	mov	x29, x29
0000000000437020	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437024	mov	x27, x0
0000000000437028	mov	x2, x24
000000000043702c	mov	w3, #0x401
0000000000437030	bl	"_objc_msgSend$rangeOfString:options:"
0000000000437034	mov	x28, x1
0000000000437038	mov	x0, x27
000000000043703c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000437040	cbz	x28, 0x437278
0000000000437044	add	x0, sp, #0x90
0000000000437048	adrp	x1, 508 ; 0x633000
000000000043704c	add	x1, x1, #0x736 ; literal pool for: "Load response file: "
0000000000437050	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000437054	mov	x0, x26
0000000000437058	bl	_objc_msgSend$lastPathComponent
000000000043705c	mov	x29, x29
0000000000437060	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437064	mov	x27, x0
0000000000437068	cbz	x0, 0x437084
000000000043706c	add	x8, sp, #0x18
0000000000437070	mov	x0, x27
0000000000437074	bl	_objc_msgSend$stdUTF8String
0000000000437078	ldrb	w8, [sp, #0x2f]
000000000043707c	ldp	x9, x10, [sp, #0x18]
0000000000437080	b	0x437098
0000000000437084	mov	x10, #0x0
0000000000437088	mov	x9, #0x0
000000000043708c	mov	x8, #0x0
0000000000437090	stp	xzr, xzr, [sp, #0x18]
0000000000437094	str	xzr, [sp, #0x28]
0000000000437098	sxtb	w11, w8
000000000043709c	cmp	w11, #0x0
00000000004370a0	add	x11, sp, #0x18
00000000004370a4	csel	x1, x9, x11, lt
00000000004370a8	csel	x2, x10, x8, lt
00000000004370ac	add	x0, sp, #0x90
00000000004370b0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004370b4	ldr	q0, [x0]
00000000004370b8	ldr	x8, [x0, #0x10]
00000000004370bc	str	x8, [sp, #0x1d0]
00000000004370c0	str	q0, [x20, #0x130]
00000000004370c4	stp	xzr, xzr, [x0, #0x8]
00000000004370c8	str	xzr, [x0]
00000000004370cc	ldrsb	w8, [sp, #0x2f]
00000000004370d0	tbz	w8, #0x1f, 0x4370dc
00000000004370d4	ldr	x0, [sp, #0x18]
00000000004370d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004370dc	mov	x0, x27
00000000004370e0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004370e4	ldrsb	w8, [sp, #0xa7]
00000000004370e8	tbz	w8, #0x1f, 0x4370f4
00000000004370ec	ldr	x0, [sp, #0x90]
00000000004370f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004370f4	ldr	x8, [x22]
00000000004370f8	ldr	x9, [x8, #0x70]
00000000004370fc	add	x8, sp, #0x188
0000000000437100	mov	x0, x22
0000000000437104	blr	x9
0000000000437108	mov	x0, x26
000000000043710c	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
0000000000437110	mov	x26, x0
0000000000437114	bl	_objc_msgSend$fileSystemRepresentation
0000000000437118	mov	x1, x0
000000000043711c	add	x0, sp, #0x170
0000000000437120	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000437124	stp	xzr, xzr, [sp, #0x158]
0000000000437128	str	xzr, [sp, #0x168]
000000000043712c	str	xzr, [sp, #0x140]
0000000000437130	movi.2d	v0, #0000000000000000
0000000000437134	stp	q0, q0, [x20, #0x90]
0000000000437138	stp	q0, q0, [x20, #0x70]
000000000043713c	stp	q0, q0, [x20, #0x50]
0000000000437140	stp	q0, q0, [x20, #0x30]
0000000000437144	stp	q0, q0, [x20, #0x10]
0000000000437148	str	q0, [sp, #0x90]
000000000043714c	add	x0, sp, #0x90
0000000000437150	bl	__ZN23FNEActivationHelperBaseC2Ev
0000000000437154	adrp	x8, 624 ; 0x6a7000
0000000000437158	add	x8, x8, #0xae8
000000000043715c	str	x8, [sp, #0x90]
0000000000437160	ldr	x8, [x22]
0000000000437164	ldr	x9, [x8, #0x90]
0000000000437168	add	x8, sp, #0x78
000000000043716c	mov	x0, x22
0000000000437170	blr	x9
0000000000437174	ldr	x8, [x22]
0000000000437178	ldr	x9, [x8, #0x78]
000000000043717c	add	x8, sp, #0x18
0000000000437180	mov	x0, x22
0000000000437184	blr	x9
0000000000437188	add	x8, sp, #0x150
000000000043718c	str	x8, [sp]
0000000000437190	add	x0, sp, #0x90
0000000000437194	add	x1, sp, #0x1c0
0000000000437198	add	x2, sp, #0x78
000000000043719c	add	x3, sp, #0x18
00000000004371a0	add	x4, sp, #0x188
00000000004371a4	add	x5, sp, #0x170
00000000004371a8	add	x6, sp, #0x158
00000000004371ac	add	x7, sp, #0x154
00000000004371b0	bl	__ZN23FNEActivationHelperBase19ProcessResponseFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RK8UserInfoR8ProgInfoS8_RS6_RiSF_
00000000004371b4	ldrsb	w8, [sp, #0x77]
00000000004371b8	tbz	w8, #0x1f, 0x4371c4
00000000004371bc	ldr	x0, [sp, #0x60]
00000000004371c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004371c4	ldrsb	w8, [sp, #0x5f]
00000000004371c8	tbz	w8, #0x1f, 0x4371d4
00000000004371cc	ldr	x0, [sp, #0x48]
00000000004371d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004371d4	ldrsb	w8, [sp, #0x47]
00000000004371d8	tbz	w8, #0x1f, 0x4371e4
00000000004371dc	ldr	x0, [sp, #0x30]
00000000004371e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004371e4	ldrsb	w8, [sp, #0x2f]
00000000004371e8	tbz	w8, #0x1f, 0x4371f4
00000000004371ec	ldr	x0, [sp, #0x18]
00000000004371f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004371f4	ldrsb	w8, [sp, #0x8f]
00000000004371f8	tbz	w8, #0x1f, 0x437204
00000000004371fc	ldr	x0, [sp, #0x78]
0000000000437200	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437204	add	x0, sp, #0x90
0000000000437208	bl	__ZN23FNEActivationHelperBaseD2Ev
000000000043720c	adrp	x8, 657 ; 0x6c8000
0000000000437210	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
0000000000437214	bl	_objc_msgSend$defaultManager
0000000000437218	mov	x29, x29
000000000043721c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437220	mov	x27, x0
0000000000437224	mov	x2, x26
0000000000437228	mov	x3, #0x0
000000000043722c	bl	"_objc_msgSend$removeItemAtURL:error:"
0000000000437230	mov	x0, x27
0000000000437234	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000437238	ldrsb	w8, [sp, #0x16f]
000000000043723c	tbz	w8, #0x1f, 0x437248
0000000000437240	ldr	x0, [sp, #0x158]
0000000000437244	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437248	ldrsb	w8, [sp, #0x187]
000000000043724c	tbz	w8, #0x1f, 0x437258
0000000000437250	ldr	x0, [sp, #0x170]
0000000000437254	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437258	ldr	x0, [sp, #0x188]
000000000043725c	cbz	x0, 0x437268
0000000000437260	str	x0, [sp, #0x190]
0000000000437264	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437268	ldrsb	w8, [sp, #0x1d7]
000000000043726c	tbz	w8, #0x1f, 0x437278
0000000000437270	ldr	x0, [sp, #0x1c0]
0000000000437274	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437278	add	x25, x25, #0x1
000000000043727c	cmp	x23, x25
0000000000437280	b.ne	0x436ff4
0000000000437284	add	x2, sp, #0x1e0
0000000000437288	sub	x3, x29, #0xe8
000000000043728c	mov	x0, x21
0000000000437290	mov	w4, #0x10
0000000000437294	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
0000000000437298	mov	x23, x0
000000000043729c	cbnz	x0, 0x436ff0
00000000004372a0	mov	x0, x21
00000000004372a4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004372a8	mov	x0, x21
00000000004372ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004372b0	ldr	x0, [sp, #0x10]
00000000004372b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004372b8	ldr	x0, [sp, #0x8]
00000000004372bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004372c0	ldur	x8, [x29, #-0x68]
00000000004372c4	adrp	x9, 579 ; 0x67a000
00000000004372c8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004372cc	ldr	x9, [x9]
00000000004372d0	cmp	x9, x8
00000000004372d4	b.ne	0x4372f8
00000000004372d8	add	sp, sp, #0x2c0
00000000004372dc	ldp	x29, x30, [sp, #0x50]
; ... (truncated 88 instructions)
```

### `FNEActivationHelperMac::UpdateLicenseFromServerPeriodically()`

- **符号原名**：`__ZN22FNEActivationHelperMac35UpdateLicenseFromServerPeriodicallyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：247 行

```asm
0000000000437ddc	sub	sp, sp, #0x120
0000000000437de0	stp	d9, d8, [sp, #0xd0]
0000000000437de4	stp	x24, x23, [sp, #0xe0]
0000000000437de8	stp	x22, x21, [sp, #0xf0]
0000000000437dec	stp	x20, x19, [sp, #0x100]
0000000000437df0	stp	x29, x30, [sp, #0x110]
0000000000437df4	add	x29, sp, #0x110
0000000000437df8	mov	x20, x0
0000000000437dfc	adrp	x8, 657 ; 0x6c8000
0000000000437e00	ldr	x0, [x8, #0xbe0] ; Objc class ref: bad class ref
0000000000437e04	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
0000000000437e08	mov	x19, x0
0000000000437e0c	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
0000000000437e10	mov	x21, x0
0000000000437e14	adrp	x1, 508 ; 0x633000
0000000000437e18	add	x1, x1, #0x758 ; literal pool for: "FNELastLicenseUpdateTime"
0000000000437e1c	add	x0, sp, #0x8
0000000000437e20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000437e24	adrp	x1, 477 ; 0x614000
0000000000437e28	add	x1, x1, #0xcff ; literal pool for: ""
0000000000437e2c	add	x0, sp, #0x80
0000000000437e30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000437e34	ldr	x8, [x21]
0000000000437e38	ldr	x9, [x8, #0x40]
0000000000437e3c	sub	x8, x29, #0x58
0000000000437e40	add	x1, sp, #0x8
0000000000437e44	add	x2, sp, #0x80
0000000000437e48	mov	x0, x21
0000000000437e4c	blr	x9
0000000000437e50	ldrsb	w8, [sp, #0x97]
0000000000437e54	tbz	w8, #0x1f, 0x437e60
0000000000437e58	ldr	x0, [sp, #0x80]
0000000000437e5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437e60	ldrsb	w8, [sp, #0x1f]
0000000000437e64	tbz	w8, #0x1f, 0x437e70
0000000000437e68	ldr	x0, [sp, #0x8]
0000000000437e6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437e70	ldurb	w8, [x29, #-0x41]
0000000000437e74	sxtb	w9, w8
0000000000437e78	ldur	x10, [x29, #-0x50]
0000000000437e7c	cmp	w9, #0x0
0000000000437e80	csel	x8, x10, x8, lt
0000000000437e84	adrp	x23, 657 ; 0x6c8000
0000000000437e88	cbz	x8, 0x437f08
0000000000437e8c	adrp	x8, 657 ; 0x6c8000
0000000000437e90	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
0000000000437e94	sub	x2, x29, #0x58
0000000000437e98	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000437e9c	mov	x29, x29
0000000000437ea0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437ea4	mov	x22, x0
0000000000437ea8	mov	x0, x19
0000000000437eac	mov	x2, x22
0000000000437eb0	bl	"_objc_msgSend$dateFromString:"
0000000000437eb4	mov	x29, x29
0000000000437eb8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437ebc	mov	x21, x0
0000000000437ec0	mov	x0, x22
0000000000437ec4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000437ec8	ldr	x0, [x23, #0x760]
0000000000437ecc	bl	_objc_msgSend$date
0000000000437ed0	mov	x29, x29
0000000000437ed4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437ed8	mov	x22, x0
0000000000437edc	mov	x2, x21
0000000000437ee0	bl	"_objc_msgSend$timeIntervalSinceDate:"
0000000000437ee4	fmov	d8, d0
0000000000437ee8	mov	x0, x22
0000000000437eec	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000437ef0	mov	x0, x21
0000000000437ef4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000437ef8	adrp	x8, 355 ; 0x59a000
0000000000437efc	ldr	d0, [x8, #0xcf8]
0000000000437f00	fcmp	d8, d0
0000000000437f04	b.lt	0x438060
0000000000437f08	ldr	x8, [x20]
0000000000437f0c	ldr	x9, [x8, #0x70]
0000000000437f10	add	x8, sp, #0x80
0000000000437f14	mov	x0, x20
0000000000437f18	blr	x9
0000000000437f1c	ldr	x8, [x20]
0000000000437f20	ldr	x9, [x8, #0x90]
0000000000437f24	add	x8, sp, #0x68
0000000000437f28	mov	x0, x20
0000000000437f2c	blr	x9
0000000000437f30	ldr	x8, [x20]
0000000000437f34	ldr	x9, [x8, #0x78]
0000000000437f38	add	x8, sp, #0x8
0000000000437f3c	mov	x0, x20
0000000000437f40	blr	x9
0000000000437f44	add	x1, sp, #0x68
0000000000437f48	add	x2, sp, #0x8
0000000000437f4c	add	x3, sp, #0x80
0000000000437f50	mov	x0, x20
0000000000437f54	bl	__ZN23FNEActivationHelperBase23UpdateLicenseFromServerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK8UserInfoR8ProgInfo
0000000000437f58	ldrsb	w8, [sp, #0x67]
0000000000437f5c	tbz	w8, #0x1f, 0x437f68
0000000000437f60	ldr	x0, [sp, #0x50]
0000000000437f64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437f68	ldrsb	w8, [sp, #0x4f]
0000000000437f6c	tbz	w8, #0x1f, 0x437f78
0000000000437f70	ldr	x0, [sp, #0x38]
0000000000437f74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437f78	ldrsb	w8, [sp, #0x37]
0000000000437f7c	tbz	w8, #0x1f, 0x437f88
0000000000437f80	ldr	x0, [sp, #0x20]
0000000000437f84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437f88	ldrsb	w8, [sp, #0x1f]
0000000000437f8c	tbz	w8, #0x1f, 0x437f98
0000000000437f90	ldr	x0, [sp, #0x8]
0000000000437f94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437f98	ldrsb	w8, [sp, #0x7f]
0000000000437f9c	tbz	w8, #0x1f, 0x437fa8
0000000000437fa0	ldr	x0, [sp, #0x68]
0000000000437fa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000437fa8	ldr	x0, [x23, #0x760]
0000000000437fac	bl	_objc_msgSend$now
0000000000437fb0	mov	x29, x29
0000000000437fb4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437fb8	mov	x21, x0
0000000000437fbc	mov	x0, x19
0000000000437fc0	mov	x2, x21
0000000000437fc4	bl	"_objc_msgSend$stringFromDate:"
0000000000437fc8	mov	x29, x29
0000000000437fcc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000437fd0	mov	x20, x0
0000000000437fd4	cbz	x0, 0x437fe8
0000000000437fd8	add	x8, sp, #0x8
0000000000437fdc	mov	x0, x20
0000000000437fe0	bl	_objc_msgSend$stdUTF8String
0000000000437fe4	b	0x437ff0
0000000000437fe8	stp	xzr, xzr, [sp, #0x8]
0000000000437fec	str	xzr, [sp, #0x18]
0000000000437ff0	mov	x0, x20
0000000000437ff4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000437ff8	mov	x0, x21
0000000000437ffc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438000	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
0000000000438004	mov	x20, x0
0000000000438008	adrp	x1, 507 ; 0x633000
000000000043800c	add	x1, x1, #0x758 ; literal pool for: "FNELastLicenseUpdateTime"
0000000000438010	add	x0, sp, #0x68
0000000000438014	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000438018	ldr	x8, [x20]
000000000043801c	ldr	x8, [x8, #0x38]
0000000000438020	add	x1, sp, #0x68
0000000000438024	add	x2, sp, #0x8
0000000000438028	mov	x0, x20
000000000043802c	blr	x8
0000000000438030	ldrsb	w8, [sp, #0x7f]
0000000000438034	tbz	w8, #0x1f, 0x438040
0000000000438038	ldr	x0, [sp, #0x68]
000000000043803c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438040	ldrsb	w8, [sp, #0x1f]
0000000000438044	tbz	w8, #0x1f, 0x438050
0000000000438048	ldr	x0, [sp, #0x8]
000000000043804c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438050	ldr	x0, [sp, #0x80]
0000000000438054	cbz	x0, 0x438060
0000000000438058	str	x0, [sp, #0x88]
000000000043805c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438060	ldursb	w8, [x29, #-0x41]
0000000000438064	tbz	w8, #0x1f, 0x438070
0000000000438068	ldur	x0, [x29, #-0x58]
000000000043806c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438070	mov	x0, x19
0000000000438074	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438078	ldp	x29, x30, [sp, #0x110]
000000000043807c	ldp	x20, x19, [sp, #0x100]
0000000000438080	ldp	x22, x21, [sp, #0xf0]
0000000000438084	ldp	x24, x23, [sp, #0xe0]
0000000000438088	ldp	d9, d8, [sp, #0xd0]
000000000043808c	add	sp, sp, #0x120
0000000000438090	ret
0000000000438094	mov	x8, x20
0000000000438098	mov	x20, x0
000000000043809c	mov	x0, x8
00000000004380a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004380a4	b	0x43810c
00000000004380a8	mov	x20, x0
00000000004380ac	mov	x0, x22
00000000004380b0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004380b4	b	0x4380bc
00000000004380b8	mov	x20, x0
00000000004380bc	mov	x0, x21
00000000004380c0	b	0x4380cc
00000000004380c4	mov	x20, x0
00000000004380c8	mov	x0, x22
00000000004380cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004380d0	b	0x438160
00000000004380d4	b	0x43815c
00000000004380d8	mov	x20, x0
00000000004380dc	ldrsb	w8, [sp, #0x7f]
00000000004380e0	tbz	w8, #0x1f, 0x4380f8
00000000004380e4	ldr	x0, [sp, #0x68]
00000000004380e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004380ec	b	0x4380f8
00000000004380f0	b	0x4380f4
00000000004380f4	mov	x20, x0
00000000004380f8	ldrsb	w8, [sp, #0x1f]
00000000004380fc	tbz	w8, #0x1f, 0x438148
0000000000438100	ldr	x0, [sp, #0x8]
0000000000438104	b	0x43813c
0000000000438108	mov	x20, x0
000000000043810c	mov	x0, x21
0000000000438110	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438114	b	0x438148
0000000000438118	b	0x438144
000000000043811c	mov	x20, x0
0000000000438120	add	x0, sp, #0x8
0000000000438124	bl	__ZN8UserInfoD1Ev
0000000000438128	b	0x438130
000000000043812c	mov	x20, x0
0000000000438130	ldrsb	w8, [sp, #0x7f]
0000000000438134	tbz	w8, #0x1f, 0x438148
0000000000438138	ldr	x0, [sp, #0x68]
000000000043813c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438140	b	0x438148
0000000000438144	mov	x20, x0
0000000000438148	ldr	x0, [sp, #0x80]
000000000043814c	cbz	x0, 0x438160
0000000000438150	str	x0, [sp, #0x88]
0000000000438154	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438158	b	0x438160
000000000043815c	mov	x20, x0
0000000000438160	ldursb	w8, [x29, #-0x41]
0000000000438164	tbz	w8, #0x1f, 0x4381a8
0000000000438168	ldur	x0, [x29, #-0x58]
000000000043816c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438170	b	0x4381a8
0000000000438174	mov	x20, x0
0000000000438178	ldrsb	w8, [sp, #0x97]
000000000043817c	tbz	w8, #0x1f, 0x438190
0000000000438180	ldr	x0, [sp, #0x80]
0000000000438184	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438188	b	0x438190
000000000043818c	mov	x20, x0
0000000000438190	ldrsb	w8, [sp, #0x1f]
0000000000438194	tbz	w8, #0x1f, 0x4381a8
0000000000438198	ldr	x0, [sp, #0x8]
000000000043819c	b	0x43816c
00000000004381a0	b	0x4381a4
00000000004381a4	mov	x20, x0
00000000004381a8	mov	x0, x19
00000000004381ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004381b0	mov	x0, x20
00000000004381b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::ShowWillExpireWarning(long) const`

- **符号原名**：`__ZNK22FNEActivationHelperMac21ShowWillExpireWarningEl`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：195 行

```asm
000000000043688c	sub	sp, sp, #0x80
0000000000436890	stp	x26, x25, [sp, #0x30]
0000000000436894	stp	x24, x23, [sp, #0x40]
0000000000436898	stp	x22, x21, [sp, #0x50]
000000000043689c	stp	x20, x19, [sp, #0x60]
00000000004368a0	stp	x29, x30, [sp, #0x70]
00000000004368a4	add	x29, sp, #0x70
00000000004368a8	mov	x22, x1
00000000004368ac	mov	x21, x0
00000000004368b0	adrp	x8, 658 ; 0x6c8000
00000000004368b4	ldr	x0, [x8, #0xa78] ; Objc class ref: bad class ref
00000000004368b8	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000004368bc	adrp	x2, 638 ; 0x6b4000
00000000004368c0	add	x2, x2, #0x338 ; Objc cfstring ref: @"bad cfstring ref"
00000000004368c4	bl	"_objc_msgSend$initWithID:"
00000000004368c8	mov	x19, x0
00000000004368cc	adrp	x2, 638 ; 0x6b4000
00000000004368d0	add	x2, x2, #0x478 ; Objc cfstring ref: @"bad cfstring ref"
00000000004368d4	bl	"_objc_msgSend$objectForKey:"
00000000004368d8	mov	x29, x29
00000000004368dc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004368e0	mov	x20, x0
00000000004368e4	bl	_objc_msgSend$boolValue
00000000004368e8	tbnz	w0, #0x0, 0x436ab0
00000000004368ec	adrp	x24, 658 ; 0x6c8000
00000000004368f0	ldr	x23, [x24, #0x778] ; Objc class ref: bad class ref
00000000004368f4	ldr	x8, [x21]
00000000004368f8	ldr	x9, [x8, #0x90]
00000000004368fc	add	x8, sp, #0x18
0000000000436900	mov	x0, x21
0000000000436904	blr	x9
0000000000436908	add	x2, sp, #0x18
000000000043690c	mov	x0, x23
0000000000436910	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000436914	mov	x29, x29
0000000000436918	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000043691c	mov	x21, x0
0000000000436920	ldrsb	w8, [sp, #0x2f]
0000000000436924	tbz	w8, #0x1f, 0x436930
0000000000436928	ldr	x0, [sp, #0x18]
000000000043692c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436930	ldr	x23, [x24, #0x778]
0000000000436934	add	x8, sp, #0x18
0000000000436938	mov	x0, x22
000000000043693c	bl	__Z21TimebombToShortStringx
0000000000436940	add	x2, sp, #0x18
0000000000436944	mov	x0, x23
0000000000436948	bl	"_objc_msgSend$stringWithStdUTF8String:"
000000000043694c	mov	x29, x29
0000000000436950	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436954	mov	x22, x0
0000000000436958	ldrsb	w8, [sp, #0x2f]
000000000043695c	tbz	w8, #0x1f, 0x436968
0000000000436960	ldr	x0, [sp, #0x18]
0000000000436964	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436968	adrp	x8, 658 ; 0x6c8000
000000000043696c	ldr	x0, [x8, #0x7f8] ; Objc class ref: bad class ref
0000000000436970	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
0000000000436974	mov	x23, x0
0000000000436978	adrp	x2, 638 ; 0x6b4000
000000000043697c	add	x2, x2, #0x498 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436980	bl	"_objc_msgSend$setMessageText:"
0000000000436984	ldr	x0, [x24, #0x778]
0000000000436988	stp	x21, x22, [sp]
000000000043698c	adrp	x2, 638 ; 0x6b4000
0000000000436990	add	x2, x2, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436994	bl	"_objc_msgSend$stringWithFormat:"
0000000000436998	mov	x29, x29
000000000043699c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004369a0	mov	x25, x0
00000000004369a4	mov	x0, x23
00000000004369a8	mov	x2, x25
00000000004369ac	bl	"_objc_msgSend$setInformativeText:"
00000000004369b0	mov	x0, x25
00000000004369b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004369b8	mov	x0, x23
00000000004369bc	mov	w2, #0x1
00000000004369c0	bl	"_objc_msgSend$setShowsSuppressionButton:"
00000000004369c4	adrp	x2, 638 ; 0x6b4000
00000000004369c8	add	x2, x2, #0x4d8 ; Objc cfstring ref: @"bad cfstring ref"
00000000004369cc	mov	x0, x23
00000000004369d0	bl	"_objc_msgSend$addButtonWithTitle:"
00000000004369d4	mov	x29, x29
00000000004369d8	bl	0x57604c ; symbol stub for: _objc_unsafeClaimAutoreleasedReturnValue
00000000004369dc	adrp	x2, 638 ; 0x6b4000
00000000004369e0	add	x2, x2, #0x4f8 ; Objc cfstring ref: @"bad cfstring ref"
00000000004369e4	mov	x0, x23
00000000004369e8	bl	"_objc_msgSend$addButtonWithTitle:"
00000000004369ec	mov	x29, x29
00000000004369f0	bl	0x57604c ; symbol stub for: _objc_unsafeClaimAutoreleasedReturnValue
00000000004369f4	mov	x0, x23
00000000004369f8	bl	_objc_msgSend$runModal
00000000004369fc	cmp	x0, #0x3e9
0000000000436a00	b.ne	0x436a54
0000000000436a04	adrp	x8, 658 ; 0x6c8000
0000000000436a08	ldr	x0, [x8, #0x798] ; Objc class ref: bad class ref
0000000000436a0c	adrp	x2, 638 ; 0x6b4000
0000000000436a10	add	x2, x2, #0x518 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436a14	bl	"_objc_msgSend$URLWithString:"
0000000000436a18	mov	x29, x29
0000000000436a1c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436a20	mov	x25, x0
0000000000436a24	adrp	x8, 658 ; 0x6c8000
0000000000436a28	ldr	x0, [x8, #0xa28] ; Objc class ref: bad class ref
0000000000436a2c	bl	_objc_msgSend$sharedWorkspace
0000000000436a30	mov	x29, x29
0000000000436a34	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436a38	mov	x24, x0
0000000000436a3c	mov	x2, x25
0000000000436a40	bl	"_objc_msgSend$openURL:"
0000000000436a44	mov	x0, x24
0000000000436a48	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436a4c	mov	x0, x25
0000000000436a50	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436a54	mov	x0, x23
0000000000436a58	bl	_objc_msgSend$suppressionButton
0000000000436a5c	mov	x29, x29
0000000000436a60	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436a64	mov	x25, x0
0000000000436a68	bl	_objc_msgSend$state
0000000000436a6c	mov	x24, x0
0000000000436a70	mov	x0, x25
0000000000436a74	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436a78	cmp	x24, #0x1
0000000000436a7c	b.ne	0x436a98
0000000000436a80	adrp	x2, 580 ; 0x67a000
0000000000436a84	ldr	x2, [x2, #0xd30] ; literal pool symbol address: ___kCFBooleanTrue
0000000000436a88	adrp	x3, 638 ; 0x6b4000
0000000000436a8c	add	x3, x3, #0x478 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436a90	mov	x0, x19
0000000000436a94	bl	"_objc_msgSend$setObject:forKey:"
0000000000436a98	mov	x0, x23
0000000000436a9c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436aa0	mov	x0, x22
0000000000436aa4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436aa8	mov	x0, x21
0000000000436aac	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436ab0	mov	x0, x20
0000000000436ab4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436ab8	mov	x0, x19
0000000000436abc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436ac0	ldp	x29, x30, [sp, #0x70]
0000000000436ac4	ldp	x20, x19, [sp, #0x60]
0000000000436ac8	ldp	x22, x21, [sp, #0x50]
0000000000436acc	ldp	x24, x23, [sp, #0x40]
0000000000436ad0	ldp	x26, x25, [sp, #0x30]
0000000000436ad4	add	sp, sp, #0x80
0000000000436ad8	ret
0000000000436adc	mov	x1, x24
0000000000436ae0	mov	x24, x0
0000000000436ae4	mov	x0, x1
0000000000436ae8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436aec	b	0x436b00
0000000000436af0	b	0x436afc
0000000000436af4	b	0x436b64
0000000000436af8	b	0x436afc
0000000000436afc	mov	x24, x0
0000000000436b00	mov	x0, x25
0000000000436b04	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436b08	b	0x436b68
0000000000436b0c	mov	x24, x0
0000000000436b10	b	0x436b70
0000000000436b14	mov	x24, x0
0000000000436b18	ldrsb	w8, [sp, #0x2f]
0000000000436b1c	tbz	w8, #0x1f, 0x436b78
0000000000436b20	ldr	x0, [sp, #0x18]
0000000000436b24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436b28	b	0x436b78
0000000000436b2c	mov	x24, x0
0000000000436b30	b	0x436b78
0000000000436b34	mov	x24, x0
0000000000436b38	ldrsb	w8, [sp, #0x2f]
0000000000436b3c	tbz	w8, #0x1f, 0x436b80
0000000000436b40	ldr	x0, [sp, #0x18]
0000000000436b44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436b48	b	0x436b80
0000000000436b4c	b	0x436b50
0000000000436b50	mov	x24, x0
0000000000436b54	b	0x436b80
0000000000436b58	mov	x24, x0
0000000000436b5c	b	0x436b88
0000000000436b60	b	0x436b64
0000000000436b64	mov	x24, x0
0000000000436b68	mov	x0, x23
0000000000436b6c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436b70	mov	x0, x22
0000000000436b74	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436b78	mov	x0, x21
0000000000436b7c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436b80	mov	x0, x20
0000000000436b84	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436b88	mov	x0, x19
0000000000436b8c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436b90	mov	x0, x24
0000000000436b94	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::GetLicenseExpiryTime() const`

- **符号原名**：`__ZNK22FNEActivationHelperMac20GetLicenseExpiryTimeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：168 行

```asm
0000000000438670	sub	sp, sp, #0xb0
0000000000438674	stp	x20, x19, [sp, #0x90]
0000000000438678	stp	x29, x30, [sp, #0xa0]
000000000043867c	add	x29, sp, #0xa0
0000000000438680	mov	x20, x0
0000000000438684	adrp	x8, 578 ; 0x67a000
0000000000438688	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043868c	ldr	x8, [x8]
0000000000438690	stur	x8, [x29, #-0x18]
0000000000438694	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
0000000000438698	mov	x19, x0
000000000043869c	adrp	x1, 507 ; 0x633000
00000000004386a0	add	x1, x1, #0x78e ; literal pool for: "FNETimebomb"
00000000004386a4	add	x0, sp, #0x50
00000000004386a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004386ac	adrp	x1, 476 ; 0x614000
00000000004386b0	add	x1, x1, #0xcff ; literal pool for: ""
00000000004386b4	add	x0, sp, #0x38
00000000004386b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004386bc	ldr	x8, [x19]
00000000004386c0	ldr	x9, [x8, #0x40]
00000000004386c4	add	x8, sp, #0x20
00000000004386c8	add	x1, sp, #0x50
00000000004386cc	add	x2, sp, #0x38
00000000004386d0	mov	x0, x19
00000000004386d4	blr	x9
00000000004386d8	ldrsb	w8, [sp, #0x4f]
00000000004386dc	tbz	w8, #0x1f, 0x4386e8
00000000004386e0	ldr	x0, [sp, #0x38]
00000000004386e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004386e8	ldrsb	w8, [sp, #0x67]
00000000004386ec	tbz	w8, #0x1f, 0x4386f8
00000000004386f0	ldr	x0, [sp, #0x50]
00000000004386f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004386f8	ldrb	w9, [sp, #0x37]
00000000004386fc	sxtb	w8, w9
0000000000438700	ldr	x10, [sp, #0x28]
0000000000438704	cmp	w8, #0x0
0000000000438708	csel	x9, x10, x9, lt
000000000043870c	cbz	x9, 0x438744
0000000000438710	str	xzr, [sp, #0x38]
0000000000438714	ldr	x10, [sp, #0x20]
0000000000438718	cmp	w8, #0x0
000000000043871c	add	x8, sp, #0x20
0000000000438720	csel	x8, x10, x8, lt
0000000000438724	add	x9, x8, x9
0000000000438728	stp	x8, x9, [sp, #0x50]
000000000043872c	add	x0, sp, #0x50
0000000000438730	add	x1, sp, #0x38
0000000000438734	bl	__ZN5boost6detail5lcast16to_target_streamIcNSt3__111char_traitsIcEEE10shr_signedIlEEbRT_
0000000000438738	tbz	w0, #0x0, 0x438848
000000000043873c	ldr	x19, [sp, #0x38]
0000000000438740	b	0x438748
0000000000438744	mov	x19, #0x0
0000000000438748	mov	x0, x20
000000000043874c	bl	__ZNK23FNEActivationHelperBase19GetNumberOfLicensesEv
0000000000438750	cbz	w0, 0x438808
0000000000438754	mov	x0, x20
0000000000438758	bl	__ZNK23FNEActivationHelperBase18GetCurrentTimebombEv
000000000043875c	mov	x19, x0
0000000000438760	stp	xzr, xzr, [sp, #0x8]
0000000000438764	str	xzr, [sp, #0x18]
0000000000438768	add	x8, sp, #0x50
000000000043876c	add	x20, x8, #0x27
0000000000438770	stp	x8, x20, [sp, #0x78]
0000000000438774	cmp	x0, #0x0
0000000000438778	cneg	x8, x0, mi
000000000043877c	stp	x8, x20, [sp, #0x38]
0000000000438780	mov	w8, #0x30
0000000000438784	strb	w8, [sp, #0x48]
0000000000438788	str	w8, [sp, #0x4c]
000000000043878c	add	x0, sp, #0x38
0000000000438790	bl	__ZN5boost6detail18lcast_put_unsignedINSt3__111char_traitsIcEEmcE7convertEv
0000000000438794	mov	x1, x0
0000000000438798	tbz	x19, #0x3f, 0x4387a4
000000000043879c	mov	w8, #0x2d
00000000004387a0	strb	w8, [x1, #-0x1]!
00000000004387a4	stp	x1, x20, [sp, #0x78]
00000000004387a8	sub	x3, x20, x1
00000000004387ac	add	x0, sp, #0x8
00000000004387b0	mov	x2, x20
00000000004387b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__assign_trivialB8ue170006IPKcS8_EEvT_T0_m
00000000004387b8	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
00000000004387bc	mov	x20, x0
00000000004387c0	adrp	x1, 507 ; 0x633000
00000000004387c4	add	x1, x1, #0x78e ; literal pool for: "FNETimebomb"
00000000004387c8	add	x0, sp, #0x50
00000000004387cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004387d0	ldr	x8, [x20]
00000000004387d4	ldr	x8, [x8, #0x38]
00000000004387d8	add	x1, sp, #0x50
00000000004387dc	add	x2, sp, #0x8
00000000004387e0	mov	x0, x20
00000000004387e4	blr	x8
00000000004387e8	ldrsb	w8, [sp, #0x67]
00000000004387ec	tbz	w8, #0x1f, 0x4387f8
00000000004387f0	ldr	x0, [sp, #0x50]
00000000004387f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004387f8	ldrsb	w8, [sp, #0x1f]
00000000004387fc	tbz	w8, #0x1f, 0x438808
0000000000438800	ldr	x0, [sp, #0x8]
0000000000438804	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438808	ldrsb	w8, [sp, #0x37]
000000000043880c	tbz	w8, #0x1f, 0x438818
0000000000438810	ldr	x0, [sp, #0x20]
0000000000438814	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438818	ldur	x8, [x29, #-0x18]
000000000043881c	adrp	x9, 578 ; 0x67a000
0000000000438820	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000438824	ldr	x9, [x9]
0000000000438828	cmp	x9, x8
000000000043882c	b.ne	0x438844
0000000000438830	mov	x0, x19
0000000000438834	ldp	x29, x30, [sp, #0xa0]
0000000000438838	ldp	x20, x19, [sp, #0x90]
000000000043883c	add	sp, sp, #0xb0
0000000000438840	ret
0000000000438844	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000438848	add	x0, sp, #0x50
000000000043884c	bl	0x575920 ; symbol stub for: __ZNSt8bad_castC2Ev
0000000000438850	adrp	x8, 579 ; 0x67b000
0000000000438854	add	x8, x8, #0xaf8
0000000000438858	adrp	x9, 579 ; 0x67b000
000000000043885c	add	x9, x9, #0xa10
0000000000438860	add	x8, x8, #0x10
0000000000438864	stp	x8, x9, [sp, #0x50]
0000000000438868	adrp	x8, 578 ; 0x67a000
000000000043886c	ldr	x8, [x8, #0x9a8] ; literal pool symbol address: __ZTIl
0000000000438870	str	x8, [sp, #0x60]
0000000000438874	add	x0, sp, #0x50
0000000000438878	bl	__ZN5boost15throw_exceptionINS_16bad_lexical_castEEEvRKT_
000000000043887c	brk	#0x1
0000000000438880	mov	x19, x0
0000000000438884	ldrsb	w8, [sp, #0x67]
0000000000438888	tbz	w8, #0x1f, 0x4388e0
000000000043888c	ldr	x0, [sp, #0x50]
0000000000438890	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438894	b	0x4388e0
0000000000438898	b	0x4388dc
000000000043889c	b	0x4388dc
00000000004388a0	mov	x19, x0
00000000004388a4	add	x0, sp, #0x50
00000000004388a8	bl	0x57592c ; symbol stub for: __ZNSt8bad_castD2Ev
00000000004388ac	b	0x4388f8
00000000004388b0	mov	x19, x0
00000000004388b4	ldrsb	w8, [sp, #0x4f]
00000000004388b8	tbz	w8, #0x1f, 0x4388cc
00000000004388bc	ldr	x0, [sp, #0x38]
00000000004388c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004388c4	b	0x4388cc
00000000004388c8	mov	x19, x0
00000000004388cc	ldrsb	w8, [sp, #0x67]
00000000004388d0	tbz	w8, #0x1f, 0x438908
00000000004388d4	ldr	x0, [sp, #0x50]
00000000004388d8	b	0x438904
00000000004388dc	mov	x19, x0
00000000004388e0	ldrsb	w8, [sp, #0x1f]
00000000004388e4	tbz	w8, #0x1f, 0x4388f8
00000000004388e8	ldr	x0, [sp, #0x8]
00000000004388ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004388f0	b	0x4388f8
00000000004388f4	mov	x19, x0
00000000004388f8	ldrsb	w8, [sp, #0x37]
00000000004388fc	tbz	w8, #0x1f, 0x438908
0000000000438900	ldr	x0, [sp, #0x20]
0000000000438904	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438908	mov	x0, x19
000000000043890c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::CreateTrustedStorageFolder() const`

- **符号原名**：`__ZNK22FNEActivationHelperMac26CreateTrustedStorageFolderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：144 行

```asm
00000000004361bc	sub	sp, sp, #0x60
00000000004361c0	stp	x24, x23, [sp, #0x20]
00000000004361c4	stp	x22, x21, [sp, #0x30]
00000000004361c8	stp	x20, x19, [sp, #0x40]
00000000004361cc	stp	x29, x30, [sp, #0x50]
00000000004361d0	add	x29, sp, #0x50
00000000004361d4	mov	x20, x8
00000000004361d8	adrp	x24, 658 ; 0x6c8000
00000000004361dc	ldr	x0, [x24, #0x7c8] ; Objc class ref: bad class ref
00000000004361e0	bl	_objc_msgSend$defaultManager
00000000004361e4	mov	x29, x29
00000000004361e8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004361ec	mov	x19, x0
00000000004361f0	mov	w2, #0x7
00000000004361f4	mov	w3, #0x2
00000000004361f8	mov	x4, #0x0
00000000004361fc	mov	w5, #0x1
0000000000436200	mov	x6, #0x0
0000000000436204	bl	"_objc_msgSend$URLForDirectory:inDomain:appropriateForURL:create:error:"
0000000000436208	mov	x29, x29
000000000043620c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436210	mov	x21, x0
0000000000436214	adrp	x2, 638 ; 0x6b4000
0000000000436218	add	x2, x2, #0x398 ; Objc cfstring ref: @"bad cfstring ref"
000000000043621c	mov	w3, #0x1
0000000000436220	bl	"_objc_msgSend$URLByAppendingPathComponent:isDirectory:"
0000000000436224	mov	x29, x29
0000000000436228	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000043622c	mov	x22, x0
0000000000436230	mov	x0, x21
0000000000436234	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436238	adrp	x2, 638 ; 0x6b4000
000000000043623c	add	x2, x2, #0x378 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436240	mov	x21, x22
0000000000436244	mov	x0, x22
0000000000436248	mov	w3, #0x1
000000000043624c	bl	"_objc_msgSend$URLByAppendingPathComponent:isDirectory:"
0000000000436250	mov	x29, x29
0000000000436254	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436258	mov	x23, x0
000000000043625c	mov	x0, x22
0000000000436260	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436264	adrp	x2, 638 ; 0x6b4000
0000000000436268	add	x2, x2, #0x3b8 ; Objc cfstring ref: @"bad cfstring ref"
000000000043626c	mov	x21, x23
0000000000436270	mov	x0, x23
0000000000436274	mov	w3, #0x1
0000000000436278	bl	"_objc_msgSend$URLByAppendingPathComponent:isDirectory:"
000000000043627c	mov	x29, x29
0000000000436280	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436284	mov	x22, x0
0000000000436288	mov	x0, x23
000000000043628c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436290	ldr	x0, [x24, #0x7c8]
0000000000436294	mov	x21, x22
0000000000436298	bl	_objc_msgSend$defaultManager
000000000043629c	mov	x29, x29
00000000004362a0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004362a4	mov	x23, x0
00000000004362a8	mov	x2, x22
00000000004362ac	mov	w3, #0x1
00000000004362b0	mov	x4, #0x0
00000000004362b4	mov	x5, #0x0
00000000004362b8	bl	"_objc_msgSend$createDirectoryAtURL:withIntermediateDirectories:attributes:error:"
00000000004362bc	mov	x0, x23
00000000004362c0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004362c4	adrp	x0, 509 ; 0x633000
00000000004362c8	add	x0, x0, #0x5c5 ; literal pool for: "!#acl 1\ngroup::everyone::allow,file_inherit,directory_inherit:read,write,delete\n"
00000000004362cc	bl	0x575b24 ; symbol stub for: _acl_from_text
00000000004362d0	mov	x23, x0
00000000004362d4	mov	x0, x22
00000000004362d8	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
00000000004362dc	mov	x21, x0
00000000004362e0	bl	_objc_msgSend$fileSystemRepresentation
00000000004362e4	mov	w1, #0x100
00000000004362e8	mov	x2, x23
00000000004362ec	bl	0x575b30 ; symbol stub for: _acl_set_file
00000000004362f0	mov	x0, x23
00000000004362f4	bl	0x575b18 ; symbol stub for: _acl_free
00000000004362f8	mov	x0, x21
00000000004362fc	bl	_objc_msgSend$path
0000000000436300	mov	x29, x29
0000000000436304	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436308	mov	x22, x0
000000000043630c	cbz	x0, 0x436320
0000000000436310	add	x8, sp, #0x8
0000000000436314	mov	x0, x22
0000000000436318	bl	_objc_msgSend$stdUTF8String
000000000043631c	b	0x436328
0000000000436320	stp	xzr, xzr, [sp, #0x8]
0000000000436324	str	xzr, [sp, #0x18]
0000000000436328	adrp	x1, 483 ; 0x619000
000000000043632c	add	x1, x1, #0xfc3 ; literal pool for: "/"
0000000000436330	add	x0, sp, #0x8
0000000000436334	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000436338	ldr	q0, [x0]
000000000043633c	str	q0, [x20]
0000000000436340	ldr	x8, [x0, #0x10]
0000000000436344	str	x8, [x20, #0x10]
0000000000436348	stp	xzr, xzr, [x0, #0x8]
000000000043634c	str	xzr, [x0]
0000000000436350	ldrsb	w8, [sp, #0x1f]
0000000000436354	tbz	w8, #0x1f, 0x436360
0000000000436358	ldr	x0, [sp, #0x8]
000000000043635c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436360	mov	x0, x22
0000000000436364	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436368	mov	x0, x21
000000000043636c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436370	mov	x0, x19
0000000000436374	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436378	ldp	x29, x30, [sp, #0x50]
000000000043637c	ldp	x20, x19, [sp, #0x40]
0000000000436380	ldp	x22, x21, [sp, #0x30]
0000000000436384	ldp	x24, x23, [sp, #0x20]
0000000000436388	add	sp, sp, #0x60
000000000043638c	ret
0000000000436390	mov	x20, x0
0000000000436394	b	0x4363ac
0000000000436398	mov	x20, x0
000000000043639c	ldrsb	w8, [sp, #0x1f]
00000000004363a0	tbz	w8, #0x1f, 0x4363ac
00000000004363a4	ldr	x0, [sp, #0x8]
00000000004363a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004363ac	mov	x0, x22
00000000004363b0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004363b4	b	0x4363e0
00000000004363b8	b	0x4363dc
00000000004363bc	mov	x20, x0
00000000004363c0	mov	x0, x23
00000000004363c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004363c8	b	0x4363e4
00000000004363cc	mov	x20, x0
00000000004363d0	b	0x4363ec
00000000004363d4	mov	x20, x0
00000000004363d8	b	0x4363e4
00000000004363dc	mov	x20, x0
00000000004363e0	mov	x22, x21
00000000004363e4	mov	x0, x22
00000000004363e8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004363ec	mov	x0, x19
00000000004363f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004363f4	mov	x0, x20
00000000004363f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::ShowPopupMessageWithLog(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22FNEActivationHelperMac23ShowPopupMessageWithLogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
0000000000436500	sub	sp, sp, #0x50
0000000000436504	stp	x22, x21, [sp, #0x20]
0000000000436508	stp	x20, x19, [sp, #0x30]
000000000043650c	stp	x29, x30, [sp, #0x40]
0000000000436510	add	x29, sp, #0x40
0000000000436514	mov	x20, x1
0000000000436518	adrp	x8, 658 ; 0x6c8000
000000000043651c	ldr	x0, [x8, #0x7f8] ; Objc class ref: bad class ref
0000000000436520	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
0000000000436524	mov	x19, x0
0000000000436528	ldrb	w8, [x20, #0x17]
000000000043652c	sxtb	w9, w8
0000000000436530	ldr	x10, [x20, #0x8]
0000000000436534	cmp	w9, #0x0
0000000000436538	csel	x8, x10, x8, lt
000000000043653c	adrp	x22, 658 ; 0x6c8000
0000000000436540	cbz	x8, 0x436570
0000000000436544	ldr	x0, [x22, #0x778]
0000000000436548	mov	x2, x20
000000000043654c	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000436550	mov	x29, x29
0000000000436554	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436558	mov	x21, x0
000000000043655c	mov	x0, x19
0000000000436560	mov	x2, x21
0000000000436564	bl	"_objc_msgSend$setMessageText:"
0000000000436568	mov	x0, x21
000000000043656c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436570	add	x8, sp, #0x8
0000000000436574	mov	w0, #0x2
0000000000436578	mov	w1, #0x1
000000000043657c	bl	__Z16FNEGetMessageLogib
0000000000436580	ldr	x0, [x22, #0x778]
0000000000436584	add	x2, sp, #0x8
0000000000436588	bl	"_objc_msgSend$stringWithStdUTF8String:"
000000000043658c	mov	x29, x29
0000000000436590	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436594	mov	x21, x0
0000000000436598	mov	x0, x19
000000000043659c	mov	x2, x21
00000000004365a0	bl	"_objc_msgSend$setInformativeText:"
00000000004365a4	mov	x0, x21
00000000004365a8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004365ac	adrp	x2, 636 ; 0x6b2000
00000000004365b0	add	x2, x2, #0xaf8 ; Objc cfstring ref: @"bad cfstring ref"
00000000004365b4	mov	x0, x19
00000000004365b8	bl	"_objc_msgSend$addButtonWithTitle:"
00000000004365bc	mov	x29, x29
00000000004365c0	bl	0x57604c ; symbol stub for: _objc_unsafeClaimAutoreleasedReturnValue
00000000004365c4	adrp	x2, 638 ; 0x6b4000
00000000004365c8	add	x2, x2, #0x438 ; Objc cfstring ref: @"bad cfstring ref"
00000000004365cc	mov	x0, x19
00000000004365d0	bl	"_objc_msgSend$addButtonWithTitle:"
00000000004365d4	mov	x29, x29
00000000004365d8	bl	0x57604c ; symbol stub for: _objc_unsafeClaimAutoreleasedReturnValue
00000000004365dc	mov	x0, x19
00000000004365e0	bl	_objc_msgSend$runModal
00000000004365e4	cmp	x0, #0x3e9
00000000004365e8	b.ne	0x436634
00000000004365ec	adrp	x8, 658 ; 0x6c8000
00000000004365f0	ldr	x0, [x8, #0xbd8] ; Objc class ref: bad class ref
00000000004365f4	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000004365f8	mov	x21, x0
00000000004365fc	adrp	x8, 578 ; 0x678000
0000000000436600	ldr	x8, [x8, #0x5b8] ; literal pool symbol address: _NSApp
0000000000436604	ldr	x22, [x8]
0000000000436608	bl	_objc_msgSend$window
000000000043660c	mov	x29, x29
0000000000436610	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436614	mov	x20, x0
0000000000436618	mov	x0, x22
000000000043661c	mov	x2, x20
0000000000436620	bl	"_objc_msgSend$runModalForWindow:"
0000000000436624	mov	x0, x20
0000000000436628	bl	0x575fd4 ; symbol stub for: _objc_release
000000000043662c	mov	x0, x21
0000000000436630	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436634	ldrsb	w8, [sp, #0x1f]
0000000000436638	tbz	w8, #0x1f, 0x436644
000000000043663c	ldr	x0, [sp, #0x8]
0000000000436640	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436644	mov	x0, x19
0000000000436648	bl	0x575fd4 ; symbol stub for: _objc_release
000000000043664c	ldp	x29, x30, [sp, #0x40]
0000000000436650	ldp	x20, x19, [sp, #0x30]
0000000000436654	ldp	x22, x21, [sp, #0x20]
0000000000436658	add	sp, sp, #0x50
000000000043665c	ret
0000000000436660	mov	x1, x20
0000000000436664	mov	x20, x0
0000000000436668	mov	x0, x1
000000000043666c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436670	b	0x436694
0000000000436674	b	0x436690
0000000000436678	b	0x4366a8
000000000043667c	mov	x20, x0
0000000000436680	mov	x0, x21
0000000000436684	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436688	b	0x4366bc
000000000043668c	b	0x4366a0
0000000000436690	mov	x20, x0
0000000000436694	mov	x0, x21
0000000000436698	bl	0x575fd4 ; symbol stub for: _objc_release
000000000043669c	b	0x4366ac
00000000004366a0	mov	x20, x0
00000000004366a4	b	0x4366bc
00000000004366a8	mov	x20, x0
00000000004366ac	ldrsb	w8, [sp, #0x1f]
00000000004366b0	tbz	w8, #0x1f, 0x4366bc
00000000004366b4	ldr	x0, [sp, #0x8]
00000000004366b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004366bc	mov	x0, x19
00000000004366c0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004366c4	mov	x0, x20
00000000004366c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::ShowExpiryWarningIfNecessary() const`

- **符号原名**：`__ZNK22FNEActivationHelperMac28ShowExpiryWarningIfNecessaryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
00000000004366cc	stp	x26, x25, [sp, #-0x50]!
00000000004366d0	stp	x24, x23, [sp, #0x10]
00000000004366d4	stp	x22, x21, [sp, #0x20]
00000000004366d8	stp	x20, x19, [sp, #0x30]
00000000004366dc	stp	x29, x30, [sp, #0x40]
00000000004366e0	add	x29, sp, #0x40
00000000004366e4	adrp	x24, 668 ; 0x6d2000
00000000004366e8	ldrb	w8, [x24, #0x19e]
00000000004366ec	tbnz	w8, #0x0, 0x4367c4
00000000004366f0	mov	x20, x0
00000000004366f4	ldr	x8, [x0]
00000000004366f8	ldr	x8, [x8, #0x68]
00000000004366fc	blr	x8
0000000000436700	cbz	x0, 0x4367c4
0000000000436704	mov	x21, x0
0000000000436708	adrp	x8, 658 ; 0x6c8000
000000000043670c	ldr	x0, [x8, #0x760] ; Objc class ref: bad class ref
0000000000436710	bl	_objc_msgSend$date
0000000000436714	mov	x29, x29
0000000000436718	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000043671c	mov	x19, x0
0000000000436720	bl	_objc_msgSend$timeIntervalSince1970
0000000000436724	fcvtzs	x22, d0
0000000000436728	mov	x0, x19
000000000043672c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436730	sub	x23, x21, x22
0000000000436734	cmp	x23, #0x1
0000000000436738	b.lt	0x4367c4
000000000043673c	adrp	x8, 658 ; 0x6c8000
0000000000436740	ldr	x0, [x8, #0xa78] ; Objc class ref: bad class ref
0000000000436744	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000436748	adrp	x2, 638 ; 0x6b4000
000000000043674c	add	x2, x2, #0x338 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436750	bl	"_objc_msgSend$initWithID:"
0000000000436754	mov	x19, x0
0000000000436758	lsr	x25, x23, #7
000000000043675c	cmp	x25, #0xd2f
0000000000436760	cset	w8, lo
0000000000436764	mov	w9, #0xde80
0000000000436768	movk	w9, #0x28, lsl #16
000000000043676c	cmp	x23, x9
0000000000436770	cset	w9, lo
0000000000436774	eor	w8, w8, w9
0000000000436778	tbz	w8, #0x0, 0x4367dc
000000000043677c	adrp	x2, 638 ; 0x6b4000
0000000000436780	add	x2, x2, #0x458 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436784	mov	x0, x19
0000000000436788	bl	"_objc_msgSend$objectForKey:"
000000000043678c	mov	x29, x29
0000000000436790	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436794	mov	x23, x0
0000000000436798	bl	_objc_msgSend$longLongValue
000000000043679c	sub	x26, x22, x0
00000000004367a0	mov	x0, x23
00000000004367a4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004367a8	mov	w8, #0x45ff
00000000004367ac	movk	w8, #0x5, lsl #16
00000000004367b0	cmp	x26, x8
00000000004367b4	b.gt	0x4367e4
00000000004367b8	cmp	x25, #0xd2f
00000000004367bc	b.hs	0x436838
00000000004367c0	b	0x4367e4
00000000004367c4	ldp	x29, x30, [sp, #0x40]
00000000004367c8	ldp	x20, x19, [sp, #0x30]
00000000004367cc	ldp	x22, x21, [sp, #0x20]
00000000004367d0	ldp	x24, x23, [sp, #0x10]
00000000004367d4	ldp	x26, x25, [sp], #0x50
00000000004367d8	ret
00000000004367dc	cmp	x25, #0xd2e
00000000004367e0	b.hi	0x436838
00000000004367e4	mov	w8, #0x1
00000000004367e8	strb	w8, [x24, #0x19e]
00000000004367ec	ldr	x8, [x20]
00000000004367f0	ldr	x8, [x8, #0xc8]
00000000004367f4	mov	x0, x20
00000000004367f8	mov	x1, x21
00000000004367fc	blr	x8
0000000000436800	adrp	x8, 658 ; 0x6c8000
0000000000436804	ldr	x0, [x8, #0x830] ; Objc class ref: bad class ref
0000000000436808	mov	x2, x22
000000000043680c	bl	"_objc_msgSend$numberWithLongLong:"
0000000000436810	mov	x29, x29
0000000000436814	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436818	mov	x21, x0
000000000043681c	adrp	x3, 638 ; 0x6b4000
0000000000436820	add	x3, x3, #0x458 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436824	mov	x0, x19
0000000000436828	mov	x2, x21
000000000043682c	bl	"_objc_msgSend$setObject:forKey:"
0000000000436830	mov	x0, x21
0000000000436834	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436838	mov	x0, x19
000000000043683c	ldp	x29, x30, [sp, #0x40]
0000000000436840	ldp	x20, x19, [sp, #0x30]
0000000000436844	ldp	x22, x21, [sp, #0x20]
0000000000436848	ldp	x24, x23, [sp, #0x10]
000000000043684c	ldp	x26, x25, [sp], #0x50
0000000000436850	b	0x575fd4 ; symbol stub for: _objc_release
0000000000436854	mov	x20, x0
0000000000436858	mov	x0, x21
000000000043685c	b	0x436868
0000000000436860	mov	x20, x0
0000000000436864	mov	x0, x23
0000000000436868	bl	0x575fd4 ; symbol stub for: _objc_release
000000000043686c	b	0x43687c
0000000000436870	b	0x436878
0000000000436874	b	0x436878
0000000000436878	mov	x20, x0
000000000043687c	mov	x0, x19
0000000000436880	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436884	mov	x0, x20
0000000000436888	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::InitializeFNE(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN22FNEActivationHelperMac13InitializeFNEERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
0000000000435f60	sub	sp, sp, #0x50
0000000000435f64	stp	x20, x19, [sp, #0x30]
0000000000435f68	stp	x29, x30, [sp, #0x40]
0000000000435f6c	add	x29, sp, #0x40
0000000000435f70	mov	x19, x0
0000000000435f74	adrp	x0, 727 ; 0x70c000
0000000000435f78	add	x0, x0, #0x9d8
0000000000435f7c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000435f80	adrp	x8, 727 ; 0x70c000
0000000000435f84	add	x8, x8, #0x9f0
0000000000435f88	mov	w9, #0x1
0000000000435f8c	strb	w9, [x8]
0000000000435f90	ldr	x8, [x19]
0000000000435f94	ldr	x9, [x8, #0xa0]
0000000000435f98	add	x8, sp, #0x18
0000000000435f9c	mov	x0, x19
0000000000435fa0	blr	x9
0000000000435fa4	adrp	x0, 727 ; 0x70c000
0000000000435fa8	add	x0, x0, #0xa10
0000000000435fac	add	x1, sp, #0x18
0000000000435fb0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000435fb4	ldrsb	w8, [sp, #0x2f]
0000000000435fb8	tbz	w8, #0x1f, 0x435fc4
0000000000435fbc	ldr	x0, [sp, #0x18]
0000000000435fc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435fc4	mov	w8, #0x1
0000000000435fc8	strb	w8, [sp]
0000000000435fcc	add	x8, sp, #0x18
0000000000435fd0	mov	x0, sp
0000000000435fd4	bl	__ZN13FNEActivation9GetHostIDERb
0000000000435fd8	ldrb	w8, [sp, #0x2f]
0000000000435fdc	sxtb	w9, w8
0000000000435fe0	ldr	x10, [sp, #0x20]
0000000000435fe4	cmp	w9, #0x0
0000000000435fe8	csel	x8, x10, x8, lt
0000000000435fec	cbz	x8, 0x436004
0000000000435ff0	adrp	x0, 727 ; 0x70c000
0000000000435ff4	add	x0, x0, #0x9f8
0000000000435ff8	add	x1, sp, #0x18
0000000000435ffc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000436000	b	0x436038
0000000000436004	ldr	x8, [x19]
0000000000436008	ldr	x9, [x8, #0x50]
000000000043600c	mov	x8, sp
0000000000436010	mov	x0, x19
0000000000436014	blr	x9
0000000000436018	adrp	x0, 726 ; 0x70c000
000000000043601c	add	x0, x0, #0x9f8
0000000000436020	mov	x1, sp
0000000000436024	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000436028	ldrsb	w8, [sp, #0x17]
000000000043602c	tbz	w8, #0x1f, 0x436038
0000000000436030	ldr	x0, [sp]
0000000000436034	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436038	mov	x8, sp
000000000043603c	mov	w0, #0x14
0000000000436040	bl	__Z26VersionCodeToVersionString9OfficeVer
0000000000436044	adrp	x0, 726 ; 0x70c000
0000000000436048	add	x0, x0, #0xa28
000000000043604c	mov	x1, sp
0000000000436050	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000436054	ldrsb	w8, [sp, #0x17]
0000000000436058	tbz	w8, #0x1f, 0x436064
000000000043605c	ldr	x0, [sp]
0000000000436060	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436064	ldr	x8, [x19]
0000000000436068	ldr	x8, [x8, #0xa8]
000000000043606c	mov	x0, x19
0000000000436070	blr	x8
0000000000436074	ldr	x8, [x19]
0000000000436078	ldr	x8, [x8, #0xb0]
000000000043607c	mov	x0, x19
0000000000436080	blr	x8
0000000000436084	ldr	x8, [x19]
0000000000436088	ldr	x8, [x8, #0xc0]
000000000043608c	mov	x0, x19
0000000000436090	blr	x8
0000000000436094	ldrsb	w8, [sp, #0x2f]
0000000000436098	tbz	w8, #0x1f, 0x4360a4
000000000043609c	ldr	x0, [sp, #0x18]
00000000004360a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004360a4	ldp	x29, x30, [sp, #0x40]
00000000004360a8	ldp	x20, x19, [sp, #0x30]
00000000004360ac	add	sp, sp, #0x50
00000000004360b0	ret
00000000004360b4	b	0x4360bc
00000000004360b8	b	0x4360dc
00000000004360bc	mov	x19, x0
00000000004360c0	ldrsb	w8, [sp, #0x17]
00000000004360c4	tbz	w8, #0x1f, 0x4360e0
00000000004360c8	ldr	x0, [sp]
00000000004360cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004360d0	b	0x4360e0
00000000004360d4	b	0x4360dc
00000000004360d8	b	0x4360dc
00000000004360dc	mov	x19, x0
00000000004360e0	ldrsb	w8, [sp, #0x2f]
00000000004360e4	tbz	w8, #0x1f, 0x4360f0
00000000004360e8	ldr	x0, [sp, #0x18]
00000000004360ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004360f0	mov	x0, x19
00000000004360f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::GetUserInfo() const`

- **符号原名**：`__ZNK22FNEActivationHelperMac11GetUserInfoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
000000000043831c	sub	sp, sp, #0x60
0000000000438320	stp	x24, x23, [sp, #0x20]
0000000000438324	stp	x22, x21, [sp, #0x30]
0000000000438328	stp	x20, x19, [sp, #0x40]
000000000043832c	stp	x29, x30, [sp, #0x50]
0000000000438330	add	x29, sp, #0x50
0000000000438334	mov	x19, x8
0000000000438338	movi.2d	v0, #0000000000000000
000000000043833c	stp	q0, q0, [x8, #0x40]
0000000000438340	stp	q0, q0, [x8, #0x20]
0000000000438344	stp	q0, q0, [x8]
0000000000438348	adrp	x8, 656 ; 0x6c8000
000000000043834c	ldr	x0, [x8, #0xa78] ; Objc class ref: bad class ref
0000000000438350	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000438354	adrp	x2, 636 ; 0x6b4000
0000000000438358	add	x2, x2, #0x338 ; Objc cfstring ref: @"bad cfstring ref"
000000000043835c	bl	"_objc_msgSend$initWithID:"
0000000000438360	mov	x20, x0
0000000000438364	adrp	x2, 636 ; 0x6b4000
0000000000438368	add	x2, x2, #0x578 ; Objc cfstring ref: @"bad cfstring ref"
000000000043836c	bl	"_objc_msgSend$objectForKey:"
0000000000438370	mov	x29, x29
0000000000438374	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438378	mov	x21, x0
000000000043837c	adrp	x2, 636 ; 0x6b4000
0000000000438380	add	x2, x2, #0x598 ; Objc cfstring ref: @"bad cfstring ref"
0000000000438384	mov	x0, x20
0000000000438388	bl	"_objc_msgSend$objectForKey:"
000000000043838c	mov	x29, x29
0000000000438390	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438394	mov	x22, x0
0000000000438398	adrp	x2, 636 ; 0x6b4000
000000000043839c	add	x2, x2, #0x5b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000004383a0	mov	x0, x20
00000000004383a4	bl	"_objc_msgSend$objectForKey:"
00000000004383a8	mov	x29, x29
00000000004383ac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004383b0	mov	x23, x0
00000000004383b4	cbz	x21, 0x4383d4
00000000004383b8	add	x8, sp, #0x8
00000000004383bc	mov	x0, x21
00000000004383c0	bl	_objc_msgSend$stdUTF8String
00000000004383c4	ldur	q0, [sp, #0x8]
00000000004383c8	str	q0, [x19]
00000000004383cc	ldr	x8, [sp, #0x18]
00000000004383d0	str	x8, [x19, #0x10]
00000000004383d4	cbz	x22, 0x4383f4
00000000004383d8	add	x8, sp, #0x8
00000000004383dc	mov	x0, x22
00000000004383e0	bl	_objc_msgSend$stdUTF8String
00000000004383e4	ldur	q0, [sp, #0x8]
00000000004383e8	stur	q0, [x19, #0x18]
00000000004383ec	ldr	x8, [sp, #0x18]
00000000004383f0	str	x8, [x19, #0x28]
00000000004383f4	cbz	x23, 0x438414
00000000004383f8	add	x8, sp, #0x8
00000000004383fc	mov	x0, x23
0000000000438400	bl	_objc_msgSend$stdUTF8String
0000000000438404	ldur	q0, [sp, #0x8]
0000000000438408	str	q0, [x19, #0x30]
000000000043840c	ldr	x8, [sp, #0x18]
0000000000438410	str	x8, [x19, #0x40]
0000000000438414	mov	x0, x23
0000000000438418	bl	0x575fd4 ; symbol stub for: _objc_release
000000000043841c	mov	x0, x22
0000000000438420	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438424	mov	x0, x21
0000000000438428	bl	0x575fd4 ; symbol stub for: _objc_release
000000000043842c	mov	x0, x20
0000000000438430	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438434	ldp	x29, x30, [sp, #0x50]
0000000000438438	ldp	x20, x19, [sp, #0x40]
000000000043843c	ldp	x22, x21, [sp, #0x30]
0000000000438440	ldp	x24, x23, [sp, #0x20]
0000000000438444	add	sp, sp, #0x60
0000000000438448	ret
000000000043844c	b	0x438454
0000000000438450	b	0x438454
0000000000438454	mov	x24, x0
0000000000438458	mov	x0, x23
000000000043845c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438460	b	0x438468
0000000000438464	mov	x24, x0
0000000000438468	mov	x0, x22
000000000043846c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438470	b	0x438478
0000000000438474	mov	x24, x0
0000000000438478	mov	x0, x21
000000000043847c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438480	b	0x438488
0000000000438484	mov	x24, x0
0000000000438488	mov	x0, x20
000000000043848c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438490	b	0x438498
0000000000438494	mov	x24, x0
0000000000438498	mov	x0, x19
000000000043849c	bl	__ZN8UserInfoD1Ev
00000000004384a0	mov	x0, x24
00000000004384a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::CheckLicense()`

- **符号原名**：`__ZN22FNEActivationHelperMac12CheckLicenseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
0000000000436c4c	sub	sp, sp, #0xd0
0000000000436c50	stp	x20, x19, [sp, #0xb0]
0000000000436c54	stp	x29, x30, [sp, #0xc0]
0000000000436c58	add	x29, sp, #0xc0
0000000000436c5c	mov	x19, x0
0000000000436c60	ldr	x8, [x0]
0000000000436c64	ldr	x9, [x8, #0x70]
0000000000436c68	sub	x8, x29, #0x48
0000000000436c6c	blr	x9
0000000000436c70	ldr	x8, [x19]
0000000000436c74	ldr	x8, [x8, #0xb8]
0000000000436c78	sub	x1, x29, #0x48
0000000000436c7c	mov	x0, x19
0000000000436c80	blr	x8
0000000000436c84	cmp	w0, #0x3
0000000000436c88	b.ne	0x436d3c
0000000000436c8c	ldr	x8, [x19]
0000000000436c90	ldr	x9, [x8, #0x90]
0000000000436c94	add	x8, sp, #0x60
0000000000436c98	mov	x0, x19
0000000000436c9c	blr	x9
0000000000436ca0	ldr	x8, [x19]
0000000000436ca4	ldr	x9, [x8, #0x78]
0000000000436ca8	mov	x8, sp
0000000000436cac	mov	x0, x19
0000000000436cb0	blr	x9
0000000000436cb4	add	x1, sp, #0x60
0000000000436cb8	mov	x2, sp
0000000000436cbc	sub	x3, x29, #0x48
0000000000436cc0	mov	x0, x19
0000000000436cc4	bl	__ZN23FNEActivationHelperBase23UpdateLicenseFromServerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK8UserInfoR8ProgInfo
0000000000436cc8	ldrsb	w8, [sp, #0x5f]
0000000000436ccc	tbz	w8, #0x1f, 0x436cd8
0000000000436cd0	ldr	x0, [sp, #0x48]
0000000000436cd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436cd8	ldrsb	w8, [sp, #0x47]
0000000000436cdc	tbz	w8, #0x1f, 0x436ce8
0000000000436ce0	ldr	x0, [sp, #0x30]
0000000000436ce4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436ce8	ldrsb	w8, [sp, #0x2f]
0000000000436cec	tbz	w8, #0x1f, 0x436cf8
0000000000436cf0	ldr	x0, [sp, #0x18]
0000000000436cf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436cf8	ldrsb	w8, [sp, #0x17]
0000000000436cfc	tbz	w8, #0x1f, 0x436d08
0000000000436d00	ldr	x0, [sp]
0000000000436d04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436d08	ldrsb	w8, [sp, #0x77]
0000000000436d0c	tbz	w8, #0x1f, 0x436d18
0000000000436d10	ldr	x0, [sp, #0x60]
0000000000436d14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436d18	ldr	x8, [x19]
0000000000436d1c	ldr	x8, [x8, #0xb8]
0000000000436d20	sub	x1, x29, #0x48
0000000000436d24	mov	x0, x19
0000000000436d28	blr	x8
0000000000436d2c	cmp	w0, #0x3
0000000000436d30	b.ne	0x436d3c
0000000000436d34	mov	w19, #0x0
0000000000436d38	b	0x436d44
0000000000436d3c	bl	__ZN20FlexeraLicenseSystem12SKUtoProductE12SKUActivated
0000000000436d40	mov	x19, x0
0000000000436d44	ldur	x0, [x29, #-0x48]
0000000000436d48	cbz	x0, 0x436d54
0000000000436d4c	stur	x0, [x29, #-0x40]
0000000000436d50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436d54	mov	x0, x19
0000000000436d58	ldp	x29, x30, [sp, #0xc0]
0000000000436d5c	ldp	x20, x19, [sp, #0xb0]
0000000000436d60	add	sp, sp, #0xd0
0000000000436d64	ret
0000000000436d68	mov	x19, x0
0000000000436d6c	mov	x0, sp
0000000000436d70	bl	__ZN8UserInfoD1Ev
0000000000436d74	b	0x436d7c
0000000000436d78	mov	x19, x0
0000000000436d7c	ldrsb	w8, [sp, #0x77]
0000000000436d80	tbz	w8, #0x1f, 0x436d98
0000000000436d84	ldr	x0, [sp, #0x60]
0000000000436d88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436d8c	b	0x436d98
0000000000436d90	b	0x436d94
0000000000436d94	mov	x19, x0
0000000000436d98	ldur	x0, [x29, #-0x48]
0000000000436d9c	cbz	x0, 0x436da8
0000000000436da0	stur	x0, [x29, #-0x40]
0000000000436da4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000436da8	mov	x0, x19
0000000000436dac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::SaveUserInfo(UserInfo const&) const`

- **符号原名**：`__ZNK22FNEActivationHelperMac12SaveUserInfoERK8UserInfo`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000004384a8	stp	x24, x23, [sp, #-0x40]!
00000000004384ac	stp	x22, x21, [sp, #0x10]
00000000004384b0	stp	x20, x19, [sp, #0x20]
00000000004384b4	stp	x29, x30, [sp, #0x30]
00000000004384b8	add	x29, sp, #0x30
00000000004384bc	mov	x20, x1
00000000004384c0	adrp	x22, 656 ; 0x6c8000
00000000004384c4	ldr	x0, [x22, #0xa78] ; Objc class ref: bad class ref
00000000004384c8	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000004384cc	adrp	x2, 636 ; 0x6b4000
00000000004384d0	add	x2, x2, #0x338 ; Objc cfstring ref: @"bad cfstring ref"
00000000004384d4	bl	"_objc_msgSend$initWithID:"
00000000004384d8	mov	x19, x0
00000000004384dc	adrp	x23, 656 ; 0x6c8000
00000000004384e0	ldr	x0, [x23, #0x778] ; Objc class ref: bad class ref
00000000004384e4	mov	x2, x20
00000000004384e8	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000004384ec	mov	x29, x29
00000000004384f0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004384f4	mov	x21, x0
00000000004384f8	adrp	x3, 636 ; 0x6b4000
00000000004384fc	add	x3, x3, #0x578 ; Objc cfstring ref: @"bad cfstring ref"
0000000000438500	mov	x0, x19
0000000000438504	mov	x2, x21
0000000000438508	bl	"_objc_msgSend$setObject:forKey:"
000000000043850c	mov	x0, x21
0000000000438510	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438514	ldr	x0, [x23, #0x778]
0000000000438518	add	x2, x20, #0x18
000000000043851c	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000438520	mov	x29, x29
0000000000438524	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438528	mov	x21, x0
000000000043852c	adrp	x3, 636 ; 0x6b4000
0000000000438530	add	x3, x3, #0x598 ; Objc cfstring ref: @"bad cfstring ref"
0000000000438534	mov	x0, x19
0000000000438538	mov	x2, x21
000000000043853c	bl	"_objc_msgSend$setObject:forKey:"
0000000000438540	mov	x0, x21
0000000000438544	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438548	ldr	x0, [x23, #0x778]
000000000043854c	add	x2, x20, #0x30
0000000000438550	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000438554	mov	x29, x29
0000000000438558	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000043855c	mov	x21, x0
0000000000438560	adrp	x3, 636 ; 0x6b4000
0000000000438564	add	x3, x3, #0x5b8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000438568	mov	x0, x19
000000000043856c	mov	x2, x21
0000000000438570	bl	"_objc_msgSend$setObject:forKey:"
0000000000438574	mov	x0, x21
0000000000438578	bl	0x575fd4 ; symbol stub for: _objc_release
000000000043857c	ldr	x0, [x22, #0xa78]
0000000000438580	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000438584	adrp	x2, 636 ; 0x6b4000
0000000000438588	add	x2, x2, #0x338 ; Objc cfstring ref: @"bad cfstring ref"
000000000043858c	bl	"_objc_msgSend$initWithID:"
0000000000438590	mov	x20, x0
0000000000438594	adrp	x2, 578 ; 0x67a000
0000000000438598	ldr	x2, [x2, #0xd28] ; literal pool symbol address: ___kCFBooleanFalse
000000000043859c	adrp	x3, 636 ; 0x6b4000
00000000004385a0	add	x3, x3, #0x478 ; Objc cfstring ref: @"bad cfstring ref"
00000000004385a4	bl	"_objc_msgSend$setObject:forKey:"
00000000004385a8	mov	x0, x20
00000000004385ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004385b0	mov	x0, x19
00000000004385b4	ldp	x29, x30, [sp, #0x30]
00000000004385b8	ldp	x20, x19, [sp, #0x20]
00000000004385bc	ldp	x22, x21, [sp, #0x10]
00000000004385c0	ldp	x24, x23, [sp], #0x40
00000000004385c4	b	0x575fd4 ; symbol stub for: _objc_release
00000000004385c8	mov	x1, x20
00000000004385cc	mov	x20, x0
00000000004385d0	mov	x0, x1
00000000004385d4	b	0x4385e8
00000000004385d8	b	0x4385e0
00000000004385dc	b	0x4385e0
00000000004385e0	mov	x20, x0
00000000004385e4	mov	x0, x21
00000000004385e8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004385ec	b	0x4385f8
00000000004385f0	b	0x4385f4
00000000004385f4	mov	x20, x0
00000000004385f8	mov	x0, x19
00000000004385fc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438600	mov	x0, x20
0000000000438604	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::FindHelpFilePath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22FNEActivationHelperMac16FindHelpFilePathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
0000000000438910	sub	sp, sp, #0x50
0000000000438914	stp	x24, x23, [sp, #0x10]
0000000000438918	stp	x22, x21, [sp, #0x20]
000000000043891c	stp	x20, x19, [sp, #0x30]
0000000000438920	stp	x29, x30, [sp, #0x40]
0000000000438924	add	x29, sp, #0x40
0000000000438928	mov	x22, x1
000000000043892c	mov	x20, x8
0000000000438930	adrp	x8, 656 ; 0x6c8000
0000000000438934	ldr	x0, [x8, #0x808] ; Objc class ref: bad class ref
0000000000438938	bl	_objc_msgSend$mainBundle
000000000043893c	mov	x29, x29
0000000000438940	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438944	mov	x21, x0
0000000000438948	bl	_objc_msgSend$resourceURL
000000000043894c	mov	x29, x29
0000000000438950	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438954	mov	x23, x0
0000000000438958	bl	_objc_msgSend$path
000000000043895c	mov	x29, x29
0000000000438960	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438964	mov	x19, x0
0000000000438968	mov	x0, x23
000000000043896c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438970	mov	x0, x21
0000000000438974	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438978	adrp	x8, 656 ; 0x6c8000
000000000043897c	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
0000000000438980	ldrsb	w8, [x22, #0x17]
0000000000438984	ldr	x9, [x22]
0000000000438988	cmp	w8, #0x0
000000000043898c	csel	x8, x9, x22, lt
0000000000438990	stp	x19, x8, [sp]
0000000000438994	adrp	x2, 636 ; 0x6b4000
0000000000438998	add	x2, x2, #0x5d8 ; Objc cfstring ref: @"bad cfstring ref"
000000000043899c	bl	"_objc_msgSend$stringWithFormat:"
00000000004389a0	mov	x29, x29
00000000004389a4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004389a8	mov	x21, x0
00000000004389ac	cbz	x0, 0x4389c0
00000000004389b0	mov	x8, x20
00000000004389b4	mov	x0, x21
00000000004389b8	bl	_objc_msgSend$stdUTF8String
00000000004389bc	b	0x4389c8
00000000004389c0	stp	xzr, xzr, [x20]
00000000004389c4	str	xzr, [x20, #0x10]
00000000004389c8	mov	x0, x21
00000000004389cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004389d0	mov	x0, x19
00000000004389d4	ldp	x29, x30, [sp, #0x40]
00000000004389d8	ldp	x20, x19, [sp, #0x30]
00000000004389dc	ldp	x22, x21, [sp, #0x20]
00000000004389e0	ldp	x24, x23, [sp, #0x10]
00000000004389e4	add	sp, sp, #0x50
00000000004389e8	b	0x575fd4 ; symbol stub for: _objc_release
00000000004389ec	mov	x20, x0
00000000004389f0	mov	x0, x21
00000000004389f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004389f8	b	0x438a00
00000000004389fc	mov	x20, x0
0000000000438a00	mov	x21, x19
0000000000438a04	b	0x438a1c
0000000000438a08	mov	x20, x0
0000000000438a0c	mov	x0, x23
0000000000438a10	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438a14	b	0x438a1c
0000000000438a18	mov	x20, x0
0000000000438a1c	mov	x0, x21
0000000000438a20	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438a24	mov	x0, x20
0000000000438a28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::LoadHelpFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22FNEActivationHelperMac12LoadHelpFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
0000000000438a2c	sub	sp, sp, #0x40
0000000000438a30	stp	x22, x21, [sp, #0x10]
0000000000438a34	stp	x20, x19, [sp, #0x20]
0000000000438a38	stp	x29, x30, [sp, #0x30]
0000000000438a3c	add	x29, sp, #0x30
0000000000438a40	adrp	x8, 656 ; 0x6c8000
0000000000438a44	ldr	x19, [x8, #0x778] ; Objc class ref: bad class ref
0000000000438a48	mov	x0, x19
0000000000438a4c	mov	x2, x1
0000000000438a50	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000438a54	mov	x29, x29
0000000000438a58	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438a5c	mov	x20, x0
0000000000438a60	str	x0, [sp]
0000000000438a64	adrp	x2, 636 ; 0x6b4000
0000000000438a68	add	x2, x2, #0x5f8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000438a6c	mov	x0, x19
0000000000438a70	bl	"_objc_msgSend$stringWithFormat:"
0000000000438a74	mov	x29, x29
0000000000438a78	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438a7c	mov	x19, x0
0000000000438a80	mov	x0, x20
0000000000438a84	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438a88	adrp	x8, 656 ; 0x6c8000
0000000000438a8c	ldr	x0, [x8, #0xa28] ; Objc class ref: bad class ref
0000000000438a90	bl	_objc_msgSend$sharedWorkspace
0000000000438a94	mov	x29, x29
0000000000438a98	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438a9c	mov	x20, x0
0000000000438aa0	adrp	x8, 656 ; 0x6c8000
0000000000438aa4	ldr	x0, [x8, #0x798] ; Objc class ref: bad class ref
0000000000438aa8	mov	x2, x19
0000000000438aac	bl	"_objc_msgSend$URLWithString:"
0000000000438ab0	mov	x29, x29
0000000000438ab4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000438ab8	mov	x21, x0
0000000000438abc	mov	x0, x20
0000000000438ac0	mov	x2, x21
0000000000438ac4	bl	"_objc_msgSend$openURL:"
0000000000438ac8	mov	x0, x21
0000000000438acc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438ad0	mov	x0, x20
0000000000438ad4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438ad8	mov	x0, x19
0000000000438adc	ldp	x29, x30, [sp, #0x30]
0000000000438ae0	ldp	x20, x19, [sp, #0x20]
0000000000438ae4	ldp	x22, x21, [sp, #0x10]
0000000000438ae8	add	sp, sp, #0x40
0000000000438aec	b	0x575fd4 ; symbol stub for: _objc_release
0000000000438af0	mov	x1, x21
0000000000438af4	mov	x21, x0
0000000000438af8	mov	x0, x1
0000000000438afc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438b00	b	0x438b08
0000000000438b04	mov	x21, x0
0000000000438b08	mov	x0, x20
0000000000438b0c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438b10	b	0x438b24
0000000000438b14	mov	x21, x0
0000000000438b18	b	0x438b24
0000000000438b1c	mov	x21, x0
0000000000438b20	mov	x19, x20
0000000000438b24	mov	x0, x19
0000000000438b28	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000438b2c	mov	x0, x21
0000000000438b30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::ShowPopupMessage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, FNEActivationHelperBase::FNEMessageBoxButtons, FNEActivationHelperBase::FNEMessageBoxIcon) const`

- **符号原名**：`__ZNK22FNEActivationHelperMac16ShowPopupMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEN23FNEActivationHelperBase20FNEMessageBoxButtonsENS9_17FNEMessageBoxIconE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000004363fc	stp	x22, x21, [sp, #-0x30]!
0000000000436400	stp	x20, x19, [sp, #0x10]
0000000000436404	stp	x29, x30, [sp, #0x20]
0000000000436408	add	x29, sp, #0x20
000000000043640c	mov	x20, x3
0000000000436410	mov	x21, x2
0000000000436414	mov	x22, x1
0000000000436418	adrp	x8, 658 ; 0x6c8000
000000000043641c	ldr	x0, [x8, #0x7f8] ; Objc class ref: bad class ref
0000000000436420	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
0000000000436424	mov	x19, x0
0000000000436428	adrp	x8, 658 ; 0x6c8000
000000000043642c	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
0000000000436430	mov	x2, x22
0000000000436434	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000436438	mov	x29, x29
000000000043643c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000436440	mov	x22, x0
0000000000436444	mov	x0, x19
0000000000436448	mov	x2, x22
000000000043644c	bl	"_objc_msgSend$setMessageText:"
0000000000436450	mov	x0, x22
0000000000436454	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000436458	cmp	w21, #0x1
000000000043645c	b.eq	0x43648c
0000000000436460	cmp	w21, #0x2
0000000000436464	b.ne	0x4364a4
0000000000436468	adrp	x2, 638 ; 0x6b4000
000000000043646c	add	x2, x2, #0x3f8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436470	mov	x0, x19
0000000000436474	bl	"_objc_msgSend$addButtonWithTitle:"
0000000000436478	mov	x29, x29
000000000043647c	bl	0x57604c ; symbol stub for: _objc_unsafeClaimAutoreleasedReturnValue
0000000000436480	adrp	x2, 638 ; 0x6b4000
0000000000436484	add	x2, x2, #0x418 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436488	b	0x436494
000000000043648c	adrp	x2, 638 ; 0x6b4000
0000000000436490	add	x2, x2, #0x3d8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000436494	mov	x0, x19
0000000000436498	bl	"_objc_msgSend$addButtonWithTitle:"
000000000043649c	mov	x29, x29
00000000004364a0	bl	0x57604c ; symbol stub for: _objc_unsafeClaimAutoreleasedReturnValue
00000000004364a4	cmp	w20, #0x3
00000000004364a8	b.hi	0x4364c0
00000000004364ac	adrp	x8, 356 ; 0x59a000
00000000004364b0	add	x8, x8, #0xcd8
00000000004364b4	ldr	x2, [x8, w20, sxtw #3]
00000000004364b8	mov	x0, x19
00000000004364bc	bl	"_objc_msgSend$setAlertStyle:"
00000000004364c0	mov	x0, x19
00000000004364c4	bl	_objc_msgSend$runModal
00000000004364c8	mov	x0, x19
00000000004364cc	ldp	x29, x30, [sp, #0x20]
00000000004364d0	ldp	x20, x19, [sp, #0x10]
00000000004364d4	ldp	x22, x21, [sp], #0x30
00000000004364d8	b	0x575fd4 ; symbol stub for: _objc_release
00000000004364dc	mov	x20, x0
00000000004364e0	mov	x0, x22
00000000004364e4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004364e8	b	0x4364f0
00000000004364ec	mov	x20, x0
00000000004364f0	mov	x0, x19
00000000004364f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004364f8	mov	x0, x20
00000000004364fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::GetActivatedSKUAndProductLevel(ProgInfo&) const`

- **符号原名**：`__ZNK22FNEActivationHelperMac30GetActivatedSKUAndProductLevelER8ProgInfo`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000436e10	sub	sp, sp, #0x70
0000000000436e14	stp	x24, x23, [sp, #0x30]
0000000000436e18	stp	x22, x21, [sp, #0x40]
0000000000436e1c	stp	x20, x19, [sp, #0x50]
0000000000436e20	stp	x29, x30, [sp, #0x60]
0000000000436e24	add	x29, sp, #0x60
0000000000436e28	mov	x19, x1
0000000000436e2c	add	x21, sp, #0x10
0000000000436e30	add	x8, sp, #0x10
0000000000436e34	mov	w0, #0x1
0000000000436e38	mov	x1, #0x0
0000000000436e3c	mov	x2, #0x0
0000000000436e40	mov	w3, #0x0
0000000000436e44	bl	__ZN13FNEActivation30GetActivatedLicensesOrFeaturesEbPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEEPKcb
0000000000436e48	ldp	x20, x8, [sp, #0x10]
0000000000436e4c	cmp	x20, x8
0000000000436e50	b.eq	0x436e98
0000000000436e54	mov	w22, #0x5b
0000000000436e58	mov	w23, #0x6
0000000000436e5c	str	w22, [sp, #0x28]
0000000000436e60	str	w23, [sp, #0xc]
0000000000436e64	add	x1, sp, #0x28
0000000000436e68	add	x2, sp, #0xc
0000000000436e6c	mov	x0, x20
0000000000436e70	bl	__ZN23FNEActivationHelperBase34FNEFeatureToBitMaskProductAndLevelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER8ProdCodeR7LevCode
0000000000436e74	ldr	w1, [sp, #0x28]
0000000000436e78	ldr	w2, [sp, #0xc]
0000000000436e7c	mov	x0, x19
0000000000436e80	bl	__Z13IsValidatedByR8ProgInfo8ProdCode7LevCode
0000000000436e84	cbnz	w0, 0x436ea0
0000000000436e88	add	x20, x20, #0x70
0000000000436e8c	ldr	x8, [sp, #0x18]
0000000000436e90	cmp	x20, x8
0000000000436e94	b.ne	0x436e5c
0000000000436e98	mov	w19, #0x3
0000000000436e9c	b	0x436eb0
0000000000436ea0	ldr	w0, [sp, #0x28]
0000000000436ea4	ldr	w1, [sp, #0xc]
0000000000436ea8	bl	__Z20ProductAndLevelToSKU8ProdCode7LevCode
0000000000436eac	mov	x19, x0
0000000000436eb0	str	x21, [sp, #0x28]
0000000000436eb4	add	x0, sp, #0x28
0000000000436eb8	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000436ebc	mov	x0, #0x0
0000000000436ec0	ldp	x29, x30, [sp, #0x60]
0000000000436ec4	ldp	x20, x19, [sp, #0x50]
0000000000436ec8	ldp	x22, x21, [sp, #0x40]
0000000000436ecc	ldp	x24, x23, [sp, #0x30]
0000000000436ed0	add	sp, sp, #0x70
0000000000436ed4	ret
0000000000436ed8	b	0x436edc
0000000000436edc	mov	x19, x0
0000000000436ee0	add	x8, sp, #0x10
0000000000436ee4	str	x8, [sp, #0x28]
0000000000436ee8	add	x0, sp, #0x28
0000000000436eec	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000436ef0	mov	x0, x19
0000000000436ef4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::GetHostID() const`

- **符号原名**：`__ZNK22FNEActivationHelperMac9GetHostIDEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000004360f8	stp	x22, x21, [sp, #-0x30]!
00000000004360fc	stp	x20, x19, [sp, #0x10]
0000000000436100	stp	x29, x30, [sp, #0x20]
0000000000436104	add	x29, sp, #0x20
0000000000436108	mov	x19, x8
000000000043610c	adrp	x8, 581 ; 0x67b000
0000000000436110	ldr	x8, [x8, #0x38] ; literal pool symbol address: _kIOMainPortDefault
0000000000436114	ldr	w20, [x8]
0000000000436118	adrp	x0, 509 ; 0x633000
000000000043611c	add	x0, x0, #0x577 ; literal pool for: "IOPlatformExpertDevice"
0000000000436120	bl	0x572fd4 ; symbol stub for: _IOServiceMatching
0000000000436124	mov	x1, x0
0000000000436128	mov	x0, x20
000000000043612c	bl	0x572fc8 ; symbol stub for: _IOServiceGetMatchingService
0000000000436130	cbz	w0, 0x43618c
0000000000436134	mov	x21, x0
0000000000436138	adrp	x8, 580 ; 0x67a000
000000000043613c	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
0000000000436140	ldr	x2, [x8]
0000000000436144	adrp	x1, 638 ; 0x6b4000
0000000000436148	add	x1, x1, #0x358 ; Objc cfstring ref: @"bad cfstring ref"
000000000043614c	mov	w3, #0x0
0000000000436150	bl	0x572fbc ; symbol stub for: _IORegistryEntryCreateCFProperty
0000000000436154	mov	x29, x29
0000000000436158	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000043615c	mov	x20, x0
0000000000436160	mov	x0, x21
0000000000436164	bl	0x572fb0 ; symbol stub for: _IOObjectRelease
0000000000436168	cbz	x20, 0x43618c
000000000043616c	mov	x8, x19
0000000000436170	mov	x0, x20
0000000000436174	bl	_objc_msgSend$stdUTF8String
0000000000436178	mov	x0, x20
000000000043617c	ldp	x29, x30, [sp, #0x20]
0000000000436180	ldp	x20, x19, [sp, #0x10]
0000000000436184	ldp	x22, x21, [sp], #0x30
0000000000436188	b	0x575fd4 ; symbol stub for: _objc_release
000000000043618c	adrp	x1, 494 ; 0x624000
0000000000436190	add	x1, x1, #0x6ad ; literal pool for: "unknown"
0000000000436194	mov	x0, x19
0000000000436198	ldp	x29, x30, [sp, #0x20]
000000000043619c	ldp	x20, x19, [sp, #0x10]
00000000004361a0	ldp	x22, x21, [sp], #0x30
00000000004361a4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004361a8	mov	x19, x0
00000000004361ac	mov	x0, x20
00000000004361b0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004361b4	mov	x0, x19
00000000004361b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::GetProgInfo() const`

- **符号原名**：`__ZNK22FNEActivationHelperMac11GetProgInfoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000004381b8	stp	x20, x19, [sp, #-0x20]!
00000000004381bc	stp	x29, x30, [sp, #0x10]
00000000004381c0	add	x29, sp, #0x10
00000000004381c4	mov	x19, x8
00000000004381c8	mov	x0, x8
00000000004381cc	mov	w1, #0x1e
00000000004381d0	mov	w2, #0x1
00000000004381d4	mov	w3, #0x14
00000000004381d8	mov	w4, #0x14
00000000004381dc	mov	w5, #0x0
00000000004381e0	mov	w6, #0x0
00000000004381e4	mov	w7, #0x0
00000000004381e8	bl	__ZN8ProgInfoC2E8ProdCode7LevCode9OfficeVerS2_iii
00000000004381ec	mov	x0, x19
00000000004381f0	mov	w1, #0x0
00000000004381f4	mov	w2, #0x2
00000000004381f8	bl	__ZN8ProgInfo23AddValidProductAndLevelE8ProdCode7LevCode
00000000004381fc	ldp	x29, x30, [sp, #0x10]
0000000000438200	ldp	x20, x19, [sp], #0x20
0000000000438204	ret
0000000000438208	mov	x20, x0
000000000043820c	ldr	x0, [x19]
0000000000438210	cbz	x0, 0x43821c
0000000000438214	str	x0, [x19, #0x8]
0000000000438218	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043821c	mov	x0, x20
0000000000438220	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperMac::HasUserInfo(UserInfo const&) const`

- **符号原名**：`__ZNK22FNEActivationHelperMac11HasUserInfoERK8UserInfo`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000438608	ldrb	w8, [x1, #0x17]
000000000043860c	sxtb	w9, w8
0000000000438610	ldr	x10, [x1, #0x8]
0000000000438614	cmp	w9, #0x0
0000000000438618	csel	x8, x10, x8, lt
000000000043861c	cbnz	x8, 0x438638
0000000000438620	ldrb	w8, [x1, #0x2f]
0000000000438624	sxtb	w9, w8
0000000000438628	ldr	x10, [x1, #0x20]
000000000043862c	cmp	w9, #0x0
0000000000438630	csel	x8, x10, x8, lt
0000000000438634	cbz	x8, 0x438640
0000000000438638	mov	w0, #0x1
000000000043863c	ret
0000000000438640	ldrb	w8, [x1, #0x47]
0000000000438644	sxtb	w9, w8
0000000000438648	ldr	x10, [x1, #0x38]
000000000043864c	cmp	w9, #0x0
0000000000438650	csel	x8, x10, x8, lt
0000000000438654	cmp	x8, #0x0
0000000000438658	cset	w0, ne
000000000043865c	ret
```

### `FNEActivationHelperMac::~FNEActivationHelperMac()`

- **符号原名**：`__ZN22FNEActivationHelperMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000438f70	stp	x29, x30, [sp, #-0x10]!
0000000000438f74	mov	x29, sp
0000000000438f78	bl	__ZN23FNEActivationHelperBaseD2Ev
0000000000438f7c	ldp	x29, x30, [sp], #0x10
0000000000438f80	b	0x5759a4 ; symbol stub for: __ZdlPv
```


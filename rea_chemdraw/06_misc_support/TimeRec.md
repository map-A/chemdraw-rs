# 类反汇编规范：`TimeRec`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TimeRec::TimeRec(csDateTimeRec const&)` | 41 | Complex |
| `TimeRec::TimeRec(csDateTimeRec const&)` | 1 | Trivial/Inline |
| `TimeRec::ToDateTimeRec(csDateTimeRec*) const` | 54 | Complex |
| `TimeRec::GetDateString(TimeRec::DateStringType) const` | 102 | Complex |
| `TimeRec::GetTimeString(bool) const` | 85 | Complex |
| `TimeRec::CurrentTime()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TimeRec::GetDateString(TimeRec::DateStringType) const`

- **符号原名**：`__ZNK7TimeRec13GetDateStringENS_14DateStringTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
00000000006745d8	stp	x28, x27, [sp, #-0x40]!
00000000006745dc	stp	x22, x21, [sp, #0x10]
00000000006745e0	stp	x20, x19, [sp, #0x20]
00000000006745e4	stp	x29, x30, [sp, #0x30]
00000000006745e8	add	x29, sp, #0x30
00000000006745ec	sub	sp, sp, #0x420
00000000006745f0	mov	x21, x1
00000000006745f4	mov	x20, x0
00000000006745f8	mov	x19, x8
00000000006745fc	adrp	x8, 816 ; 0x9a4000
0000000000674600	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000674604	ldr	x8, [x8]
0000000000674608	stur	x8, [x29, #-0x38]
000000000067460c	adrp	x22, 892 ; 0x9f0000
0000000000674610	ldr	x8, [x22, #0xb98]
0000000000674614	cbnz	x8, 0x674624
0000000000674618	bl	0x888a04 ; symbol stub for: _CFLocaleCopyCurrent
000000000067461c	mov	x8, x0
0000000000674620	str	x0, [x22, #0xb98]
0000000000674624	adrp	x22, 816 ; 0x9a4000
0000000000674628	ldr	x22, [x22, #0xdd0] ; literal pool symbol address: _kCFAllocatorDefault
000000000067462c	cmp	w21, #0x2
0000000000674630	b.eq	0x67466c
0000000000674634	cmp	w21, #0x1
0000000000674638	b.eq	0x674698
000000000067463c	cbnz	w21, 0x6746c4
0000000000674640	adrp	x21, 892 ; 0x9f0000
0000000000674644	ldr	x1, [x21, #0xba0]
0000000000674648	cbnz	x1, 0x6746c8
000000000067464c	ldr	x0, [x22]
0000000000674650	mov	x1, x8
0000000000674654	mov	w2, #0x1
0000000000674658	mov	x3, #0x0
000000000067465c	bl	0x8889ec ; symbol stub for: _CFDateFormatterCreate
0000000000674660	mov	x1, x0
0000000000674664	str	x0, [x21, #0xba0]
0000000000674668	b	0x6746c8
000000000067466c	adrp	x21, 892 ; 0x9f0000
0000000000674670	ldr	x1, [x21, #0xbb0]
0000000000674674	cbnz	x1, 0x6746c8
0000000000674678	ldr	x0, [x22]
000000000067467c	mov	x1, x8
0000000000674680	mov	w2, #0x2
0000000000674684	mov	x3, #0x0
0000000000674688	bl	0x8889ec ; symbol stub for: _CFDateFormatterCreate
000000000067468c	mov	x1, x0
0000000000674690	str	x0, [x21, #0xbb0]
0000000000674694	b	0x6746c8
0000000000674698	adrp	x21, 892 ; 0x9f0000
000000000067469c	ldr	x1, [x21, #0xba8]
00000000006746a0	cbnz	x1, 0x6746c8
00000000006746a4	ldr	x0, [x22]
00000000006746a8	mov	x1, x8
00000000006746ac	mov	w2, #0x4
00000000006746b0	mov	x3, #0x0
00000000006746b4	bl	0x8889ec ; symbol stub for: _CFDateFormatterCreate
00000000006746b8	mov	x1, x0
00000000006746bc	str	x0, [x21, #0xba8]
00000000006746c0	b	0x6746c8
00000000006746c4	mov	x1, #0x0
00000000006746c8	ldr	x0, [x22]
00000000006746cc	ldr	d0, [x20]
00000000006746d0	bl	0x8889f8 ; symbol stub for: _CFDateFormatterCreateStringWithAbsoluteTime
00000000006746d4	stp	xzr, xzr, [x19, #0x8]
00000000006746d8	str	xzr, [x19]
00000000006746dc	cbz	x0, 0x674720
00000000006746e0	mov	x20, x0
00000000006746e4	bl	0x888a7c ; symbol stub for: _CFStringGetSystemEncoding
00000000006746e8	mov	x3, x0
00000000006746ec	add	x1, sp, #0x18
00000000006746f0	mov	x0, x20
00000000006746f4	mov	w2, #0x400
00000000006746f8	bl	0x888a4c ; symbol stub for: _CFStringGetCString
00000000006746fc	mov	x0, sp
0000000000674700	add	x1, sp, #0x18
0000000000674704	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000674708	ldr	q0, [sp]
000000000067470c	str	q0, [x19]
0000000000674710	ldr	x8, [sp, #0x10]
0000000000674714	str	x8, [x19, #0x10]
0000000000674718	mov	x0, x20
000000000067471c	bl	0x888a1c ; symbol stub for: _CFRelease
0000000000674720	ldur	x8, [x29, #-0x38]
0000000000674724	adrp	x9, 816 ; 0x9a4000
0000000000674728	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000067472c	ldr	x9, [x9]
0000000000674730	cmp	x9, x8
0000000000674734	b.ne	0x674750
0000000000674738	add	sp, sp, #0x420
000000000067473c	ldp	x29, x30, [sp, #0x30]
0000000000674740	ldp	x20, x19, [sp, #0x20]
0000000000674744	ldp	x22, x21, [sp, #0x10]
0000000000674748	ldp	x28, x27, [sp], #0x40
000000000067474c	ret
0000000000674750	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000674754	mov	x20, x0
0000000000674758	ldrsb	w8, [x19, #0x17]
000000000067475c	tbz	w8, #0x1f, 0x674768
0000000000674760	ldr	x0, [x19]
0000000000674764	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000674768	mov	x0, x20
000000000067476c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `TimeRec::GetTimeString(bool) const`

- **符号原名**：`__ZNK7TimeRec13GetTimeStringEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
0000000000674770	stp	x28, x27, [sp, #-0x40]!
0000000000674774	stp	x22, x21, [sp, #0x10]
0000000000674778	stp	x20, x19, [sp, #0x20]
000000000067477c	stp	x29, x30, [sp, #0x30]
0000000000674780	add	x29, sp, #0x30
0000000000674784	sub	sp, sp, #0x420
0000000000674788	mov	x21, x1
000000000067478c	mov	x20, x0
0000000000674790	mov	x19, x8
0000000000674794	adrp	x8, 816 ; 0x9a4000
0000000000674798	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000067479c	ldr	x8, [x8]
00000000006747a0	stur	x8, [x29, #-0x38]
00000000006747a4	adrp	x22, 892 ; 0x9f0000
00000000006747a8	ldr	x8, [x22, #0xbb8]
00000000006747ac	cbnz	x8, 0x6747bc
00000000006747b0	bl	0x888a04 ; symbol stub for: _CFLocaleCopyCurrent
00000000006747b4	mov	x8, x0
00000000006747b8	str	x0, [x22, #0xbb8]
00000000006747bc	adrp	x22, 816 ; 0x9a4000
00000000006747c0	ldr	x22, [x22, #0xdd0] ; literal pool symbol address: _kCFAllocatorDefault
00000000006747c4	cbz	w21, 0x6747f4
00000000006747c8	adrp	x21, 892 ; 0x9f0000
00000000006747cc	ldr	x1, [x21, #0xbc0]
00000000006747d0	cbnz	x1, 0x67481c
00000000006747d4	ldr	x0, [x22]
00000000006747d8	mov	x1, x8
00000000006747dc	mov	x2, #0x0
00000000006747e0	mov	w3, #0x3
00000000006747e4	bl	0x8889ec ; symbol stub for: _CFDateFormatterCreate
00000000006747e8	mov	x1, x0
00000000006747ec	str	x0, [x21, #0xbc0]
00000000006747f0	b	0x67481c
00000000006747f4	adrp	x21, 892 ; 0x9f0000
00000000006747f8	ldr	x1, [x21, #0xbc8]
00000000006747fc	cbnz	x1, 0x67481c
0000000000674800	ldr	x0, [x22]
0000000000674804	mov	x1, x8
0000000000674808	mov	x2, #0x0
000000000067480c	mov	w3, #0x1
0000000000674810	bl	0x8889ec ; symbol stub for: _CFDateFormatterCreate
0000000000674814	mov	x1, x0
0000000000674818	str	x0, [x21, #0xbc8]
000000000067481c	ldr	x0, [x22]
0000000000674820	ldr	d0, [x20]
0000000000674824	bl	0x8889f8 ; symbol stub for: _CFDateFormatterCreateStringWithAbsoluteTime
0000000000674828	stp	xzr, xzr, [x19, #0x8]
000000000067482c	str	xzr, [x19]
0000000000674830	cbz	x0, 0x674874
0000000000674834	mov	x20, x0
0000000000674838	bl	0x888a7c ; symbol stub for: _CFStringGetSystemEncoding
000000000067483c	mov	x3, x0
0000000000674840	add	x1, sp, #0x18
0000000000674844	mov	x0, x20
0000000000674848	mov	w2, #0x400
000000000067484c	bl	0x888a4c ; symbol stub for: _CFStringGetCString
0000000000674850	mov	x0, sp
0000000000674854	add	x1, sp, #0x18
0000000000674858	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000067485c	ldr	q0, [sp]
0000000000674860	str	q0, [x19]
0000000000674864	ldr	x8, [sp, #0x10]
0000000000674868	str	x8, [x19, #0x10]
000000000067486c	mov	x0, x20
0000000000674870	bl	0x888a1c ; symbol stub for: _CFRelease
0000000000674874	ldur	x8, [x29, #-0x38]
0000000000674878	adrp	x9, 816 ; 0x9a4000
000000000067487c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000674880	ldr	x9, [x9]
0000000000674884	cmp	x9, x8
0000000000674888	b.ne	0x6748a4
000000000067488c	add	sp, sp, #0x420
0000000000674890	ldp	x29, x30, [sp, #0x30]
0000000000674894	ldp	x20, x19, [sp, #0x20]
0000000000674898	ldp	x22, x21, [sp, #0x10]
000000000067489c	ldp	x28, x27, [sp], #0x40
00000000006748a0	ret
00000000006748a4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000006748a8	mov	x20, x0
00000000006748ac	ldrsb	w8, [x19, #0x17]
00000000006748b0	tbz	w8, #0x1f, 0x6748bc
00000000006748b4	ldr	x0, [x19]
00000000006748b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006748bc	mov	x0, x20
00000000006748c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `TimeRec::ToDateTimeRec(csDateTimeRec*) const`

- **符号原名**：`__ZNK7TimeRec13ToDateTimeRecEP13csDateTimeRec`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
0000000000674500	sub	sp, sp, #0x80
0000000000674504	stp	x22, x21, [sp, #0x50]
0000000000674508	stp	x20, x19, [sp, #0x60]
000000000067450c	stp	x29, x30, [sp, #0x70]
0000000000674510	add	x29, sp, #0x70
0000000000674514	mov	x19, x1
0000000000674518	mov	x20, x0
000000000067451c	bl	0x888a88 ; symbol stub for: _CFTimeZoneCopyDefault
0000000000674520	mov	x21, x0
0000000000674524	adrp	x8, 816 ; 0x9a4000
0000000000674528	ldr	x8, [x8, #0xdd0] ; literal pool symbol address: _kCFAllocatorDefault
000000000067452c	ldr	x0, [x8]
0000000000674530	adrp	x8, 816 ; 0x9a4000
0000000000674534	ldr	x8, [x8, #0xde0] ; literal pool symbol address: _kCFGregorianCalendar
0000000000674538	ldr	x1, [x8]
000000000067453c	bl	0x8889d4 ; symbol stub for: _CFCalendarCreateWithIdentifier
0000000000674540	mov	x22, x0
0000000000674544	stp	xzr, xzr, [x29, #-0x30]
0000000000674548	stur	wzr, [x29, #-0x34]
000000000067454c	str	wzr, [sp, #0x38]
0000000000674550	ldr	d0, [x20]
0000000000674554	add	x8, sp, #0x38
0000000000674558	sub	x9, x29, #0x34
000000000067455c	stp	x9, x8, [sp, #0x20]
0000000000674560	sub	x8, x29, #0x30
0000000000674564	sub	x9, x29, #0x2c
0000000000674568	stp	x9, x8, [sp, #0x10]
000000000067456c	sub	x8, x29, #0x28
0000000000674570	sub	x9, x29, #0x24
0000000000674574	stp	x9, x8, [sp]
0000000000674578	adrp	x1, 710 ; 0x93a000
000000000067457c	add	x1, x1, #0x1d2 ; literal pool for: "yMdHms"
0000000000674580	bl	0x8889e0 ; symbol stub for: _CFCalendarDecomposeAbsoluteTime
0000000000674584	mov	x0, x22
0000000000674588	bl	0x888a1c ; symbol stub for: _CFRelease
000000000067458c	mov	x0, x21
0000000000674590	bl	0x888a1c ; symbol stub for: _CFRelease
0000000000674594	ldur	w8, [x29, #-0x24]
0000000000674598	strh	w8, [x19]
000000000067459c	ldur	w8, [x29, #-0x28]
00000000006745a0	strh	w8, [x19, #0x2]
00000000006745a4	ldur	w8, [x29, #-0x2c]
00000000006745a8	strh	w8, [x19, #0x4]
00000000006745ac	ldur	w8, [x29, #-0x30]
00000000006745b0	strh	w8, [x19, #0x6]
00000000006745b4	ldur	w8, [x29, #-0x34]
00000000006745b8	strh	w8, [x19, #0x8]
00000000006745bc	ldr	w8, [sp, #0x38]
00000000006745c0	strh	w8, [x19, #0xa]
00000000006745c4	ldp	x29, x30, [sp, #0x70]
00000000006745c8	ldp	x20, x19, [sp, #0x60]
00000000006745cc	ldp	x22, x21, [sp, #0x50]
00000000006745d0	add	sp, sp, #0x80
00000000006745d4	ret
```

### `TimeRec::TimeRec(csDateTimeRec const&)`

- **符号原名**：`__ZN7TimeRecC2ERK13csDateTimeRec`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000674458	sub	sp, sp, #0x60
000000000067445c	stp	x22, x21, [sp, #0x30]
0000000000674460	stp	x20, x19, [sp, #0x40]
0000000000674464	stp	x29, x30, [sp, #0x50]
0000000000674468	add	x29, sp, #0x50
000000000067446c	mov	x19, x1
0000000000674470	mov	x20, x0
0000000000674474	str	xzr, [x0]
0000000000674478	bl	0x888a88 ; symbol stub for: _CFTimeZoneCopyDefault
000000000067447c	mov	x21, x0
0000000000674480	adrp	x8, 816 ; 0x9a4000
0000000000674484	ldr	x8, [x8, #0xdd0] ; literal pool symbol address: _kCFAllocatorDefault
0000000000674488	ldr	x0, [x8]
000000000067448c	adrp	x8, 816 ; 0x9a4000
0000000000674490	ldr	x8, [x8, #0xde0] ; literal pool symbol address: _kCFGregorianCalendar
0000000000674494	ldr	x1, [x8]
0000000000674498	bl	0x8889d4 ; symbol stub for: _CFCalendarCreateWithIdentifier
000000000067449c	mov	x22, x0
00000000006744a0	ldrsh	x8, [x19]
00000000006744a4	ldrsh	x9, [x19, #0x2]
00000000006744a8	ldrsh	x10, [x19, #0x4]
00000000006744ac	ldrsh	x11, [x19, #0x6]
00000000006744b0	ldrsh	x12, [x19, #0x8]
00000000006744b4	ldrsh	x13, [x19, #0xa]
00000000006744b8	stp	x12, x13, [sp, #0x20]
00000000006744bc	stp	x10, x11, [sp, #0x10]
00000000006744c0	stp	x8, x9, [sp]
00000000006744c4	adrp	x2, 710 ; 0x93a000
00000000006744c8	add	x2, x2, #0x1d2 ; literal pool for: "yMdHms"
00000000006744cc	mov	x1, x20
00000000006744d0	bl	0x8889c8 ; symbol stub for: _CFCalendarComposeAbsoluteTime
00000000006744d4	mov	x0, x22
00000000006744d8	bl	0x888a1c ; symbol stub for: _CFRelease
00000000006744dc	mov	x0, x21
00000000006744e0	bl	0x888a1c ; symbol stub for: _CFRelease
00000000006744e4	mov	x0, x20
00000000006744e8	ldp	x29, x30, [sp, #0x50]
00000000006744ec	ldp	x20, x19, [sp, #0x40]
00000000006744f0	ldp	x22, x21, [sp, #0x30]
00000000006744f4	add	sp, sp, #0x60
00000000006744f8	ret
```


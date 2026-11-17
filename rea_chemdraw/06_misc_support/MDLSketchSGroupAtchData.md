# 类反汇编规范：`MDLSketchSGroupAtchData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchSGroupAtchData::MDLSketchSGroupAtchData(MDLSketchID, std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 42 | Complex |
| `MDLSketchSGroupAtchData::MDLSketchSGroupAtchData(MDLSketchID, std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 1 | Trivial/Inline |
| `MDLSketchSGroupAtchData::~MDLSketchSGroupAtchData()` | 1 | Trivial/Inline |
| `MDLSketchSGroupAtchData::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 260 | Complex |
| `MDLSketchSGroupAtchData::~MDLSketchSGroupAtchData()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchSGroupAtchData::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK23MDLSketchSGroupAtchData5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：260 行

```asm
000000000075740c	sub	sp, sp, #0x1b0
0000000000757410	stp	x28, x27, [sp, #0x160]
0000000000757414	stp	x24, x23, [sp, #0x170]
0000000000757418	stp	x22, x21, [sp, #0x180]
000000000075741c	stp	x20, x19, [sp, #0x190]
0000000000757420	stp	x29, x30, [sp, #0x1a0]
0000000000757424	add	x29, sp, #0x1a0
0000000000757428	mov	x20, x1
000000000075742c	mov	x21, x0
0000000000757430	mov	x19, x8
0000000000757434	ldr	w2, [x0, #0x2c]
0000000000757438	add	x8, sp, #0x68
000000000075743c	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000757440	adrp	x8, 446 ; 0x915000
0000000000757444	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000757448	adrp	x9, 446 ; 0x915000
000000000075744c	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000757450	cmp	w20, #0x2
0000000000757454	csel	x22, x9, x8, eq
0000000000757458	add	x0, sp, #0x68
000000000075745c	mov	x1, x22
0000000000757460	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000757464	ldr	q0, [x0]
0000000000757468	ldr	x8, [x0, #0x10]
000000000075746c	str	x8, [sp, #0x90]
0000000000757470	str	q0, [sp, #0x80]
0000000000757474	stp	xzr, xzr, [x0, #0x8]
0000000000757478	str	xzr, [x0]
000000000075747c	ldr	w2, [x21, #0x30]
0000000000757480	add	x23, sp, #0x50
0000000000757484	add	x8, sp, #0x50
0000000000757488	mov	x1, x20
000000000075748c	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000757490	ldrb	w8, [sp, #0x67]
0000000000757494	sxtb	w9, w8
0000000000757498	ldp	x10, x11, [sp, #0x50]
000000000075749c	cmp	w9, #0x0
00000000007574a0	csel	x1, x10, x23, lt
00000000007574a4	csel	x2, x11, x8, lt
00000000007574a8	add	x0, sp, #0x80
00000000007574ac	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007574b0	add	x23, sp, #0xa0
00000000007574b4	ldr	q0, [x0]
00000000007574b8	ldr	x8, [x0, #0x10]
00000000007574bc	str	x8, [sp, #0xb0]
00000000007574c0	str	q0, [x23]
00000000007574c4	stp	xzr, xzr, [x0, #0x8]
00000000007574c8	str	xzr, [x0]
00000000007574cc	add	x0, sp, #0xa0
00000000007574d0	mov	x1, x22
00000000007574d4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007574d8	ldr	q0, [x0]
00000000007574dc	ldr	x8, [x0, #0x10]
00000000007574e0	str	x8, [sp, #0xd0]
00000000007574e4	str	q0, [x23, #0x20]
00000000007574e8	stp	xzr, xzr, [x0, #0x8]
00000000007574ec	str	xzr, [x0]
00000000007574f0	ldrsb	w2, [x21, #0x34]
00000000007574f4	add	x24, sp, #0x38
00000000007574f8	add	x8, sp, #0x38
00000000007574fc	mov	x1, x20
0000000000757500	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000757504	ldrb	w8, [sp, #0x4f]
0000000000757508	sxtb	w9, w8
000000000075750c	ldp	x10, x11, [sp, #0x38]
0000000000757510	cmp	w9, #0x0
0000000000757514	csel	x1, x10, x24, lt
0000000000757518	csel	x2, x11, x8, lt
000000000075751c	add	x0, sp, #0xc0
0000000000757520	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757524	ldr	q0, [x0]
0000000000757528	ldr	x8, [x0, #0x10]
000000000075752c	stur	x8, [x29, #-0xb0]
0000000000757530	str	q0, [x23, #0x40]
0000000000757534	stp	xzr, xzr, [x0, #0x8]
0000000000757538	str	xzr, [x0]
000000000075753c	sub	x0, x29, #0xc0
0000000000757540	mov	x1, x22
0000000000757544	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000757548	ldr	q0, [x0]
000000000075754c	ldr	x8, [x0, #0x10]
0000000000757550	stur	x8, [x29, #-0x90]
0000000000757554	str	q0, [x23, #0x60]
0000000000757558	stp	xzr, xzr, [x0, #0x8]
000000000075755c	str	xzr, [x0]
0000000000757560	ldr	w2, [x21, #0x38]
0000000000757564	add	x24, sp, #0x20
0000000000757568	add	x8, sp, #0x20
000000000075756c	mov	x1, x20
0000000000757570	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000757574	ldrb	w8, [sp, #0x37]
0000000000757578	sxtb	w9, w8
000000000075757c	ldp	x10, x11, [sp, #0x20]
0000000000757580	cmp	w9, #0x0
0000000000757584	csel	x1, x10, x24, lt
0000000000757588	csel	x2, x11, x8, lt
000000000075758c	sub	x0, x29, #0xa0
0000000000757590	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757594	ldr	q0, [x0]
0000000000757598	ldr	x8, [x0, #0x10]
000000000075759c	stur	x8, [x29, #-0x70]
00000000007575a0	str	q0, [x23, #0x80]
00000000007575a4	stp	xzr, xzr, [x0, #0x8]
00000000007575a8	str	xzr, [x0]
00000000007575ac	sub	x0, x29, #0x80
00000000007575b0	mov	x1, x22
00000000007575b4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007575b8	ldr	q0, [x0]
00000000007575bc	ldr	x8, [x0, #0x10]
00000000007575c0	stur	x8, [x29, #-0x50]
00000000007575c4	str	q0, [x23, #0xa0]
00000000007575c8	stp	xzr, xzr, [x0, #0x8]
00000000007575cc	str	xzr, [x0]
00000000007575d0	ldr	w2, [x21, #0x3c]
00000000007575d4	add	x21, sp, #0x8
00000000007575d8	add	x8, sp, #0x8
00000000007575dc	mov	x1, x20
00000000007575e0	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
00000000007575e4	ldrb	w8, [sp, #0x1f]
00000000007575e8	sxtb	w9, w8
00000000007575ec	ldp	x10, x11, [sp, #0x8]
00000000007575f0	cmp	w9, #0x0
00000000007575f4	csel	x1, x10, x21, lt
00000000007575f8	csel	x2, x11, x8, lt
00000000007575fc	sub	x0, x29, #0x60
0000000000757600	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757604	ldr	q0, [x0]
0000000000757608	str	q0, [x19]
000000000075760c	ldr	x8, [x0, #0x10]
0000000000757610	str	x8, [x19, #0x10]
0000000000757614	stp	xzr, xzr, [x0, #0x8]
0000000000757618	str	xzr, [x0]
000000000075761c	ldrsb	w8, [sp, #0x1f]
0000000000757620	tbz	w8, #0x1f, 0x75762c
0000000000757624	ldr	x0, [sp, #0x8]
0000000000757628	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075762c	ldursb	w8, [x29, #-0x49]
0000000000757630	tbz	w8, #0x1f, 0x75763c
0000000000757634	ldur	x0, [x29, #-0x60]
0000000000757638	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075763c	ldursb	w8, [x29, #-0x69]
0000000000757640	tbz	w8, #0x1f, 0x75764c
0000000000757644	ldur	x0, [x29, #-0x80]
0000000000757648	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075764c	ldrsb	w8, [sp, #0x37]
0000000000757650	tbz	w8, #0x1f, 0x75765c
0000000000757654	ldr	x0, [sp, #0x20]
0000000000757658	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075765c	ldursb	w8, [x29, #-0x89]
0000000000757660	tbz	w8, #0x1f, 0x75766c
0000000000757664	ldur	x0, [x29, #-0xa0]
0000000000757668	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075766c	ldursb	w8, [x29, #-0xa9]
0000000000757670	tbz	w8, #0x1f, 0x75767c
0000000000757674	ldur	x0, [x29, #-0xc0]
0000000000757678	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075767c	ldrsb	w8, [sp, #0x4f]
0000000000757680	tbz	w8, #0x1f, 0x75768c
0000000000757684	ldr	x0, [sp, #0x38]
0000000000757688	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075768c	ldrsb	w8, [sp, #0xd7]
0000000000757690	tbz	w8, #0x1f, 0x75769c
0000000000757694	ldr	x0, [sp, #0xc0]
0000000000757698	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075769c	ldrsb	w8, [sp, #0xb7]
00000000007576a0	tbz	w8, #0x1f, 0x7576ac
00000000007576a4	ldr	x0, [sp, #0xa0]
00000000007576a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007576ac	ldrsb	w8, [sp, #0x67]
00000000007576b0	tbz	w8, #0x1f, 0x7576bc
00000000007576b4	ldr	x0, [sp, #0x50]
00000000007576b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007576bc	ldrsb	w8, [sp, #0x97]
00000000007576c0	tbz	w8, #0x1f, 0x7576cc
00000000007576c4	ldr	x0, [sp, #0x80]
00000000007576c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007576cc	ldrsb	w8, [sp, #0x7f]
00000000007576d0	tbz	w8, #0x1f, 0x7576dc
00000000007576d4	ldr	x0, [sp, #0x68]
00000000007576d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007576dc	ldp	x29, x30, [sp, #0x1a0]
00000000007576e0	ldp	x20, x19, [sp, #0x190]
00000000007576e4	ldp	x22, x21, [sp, #0x180]
00000000007576e8	ldp	x24, x23, [sp, #0x170]
00000000007576ec	ldp	x28, x27, [sp, #0x160]
00000000007576f0	add	sp, sp, #0x1b0
00000000007576f4	ret
00000000007576f8	mov	x19, x0
00000000007576fc	ldrsb	w8, [sp, #0x1f]
0000000000757700	tbz	w8, #0x1f, 0x757714
0000000000757704	ldr	x0, [sp, #0x8]
0000000000757708	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075770c	b	0x757714
0000000000757710	mov	x19, x0
0000000000757714	ldursb	w8, [x29, #-0x49]
0000000000757718	tbz	w8, #0x1f, 0x75772c
000000000075771c	ldur	x0, [x29, #-0x60]
0000000000757720	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757724	b	0x75772c
0000000000757728	mov	x19, x0
000000000075772c	ldursb	w8, [x29, #-0x69]
0000000000757730	tbz	w8, #0x1f, 0x757744
0000000000757734	ldur	x0, [x29, #-0x80]
0000000000757738	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075773c	b	0x757744
0000000000757740	mov	x19, x0
0000000000757744	ldrsb	w8, [sp, #0x37]
0000000000757748	tbz	w8, #0x1f, 0x75775c
000000000075774c	ldr	x0, [sp, #0x20]
0000000000757750	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757754	b	0x75775c
0000000000757758	mov	x19, x0
000000000075775c	ldursb	w8, [x29, #-0x89]
0000000000757760	tbz	w8, #0x1f, 0x757774
0000000000757764	ldur	x0, [x29, #-0xa0]
0000000000757768	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075776c	b	0x757774
0000000000757770	mov	x19, x0
0000000000757774	ldursb	w8, [x29, #-0xa9]
0000000000757778	tbz	w8, #0x1f, 0x75778c
000000000075777c	ldur	x0, [x29, #-0xc0]
0000000000757780	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757784	b	0x75778c
0000000000757788	mov	x19, x0
000000000075778c	ldrsb	w8, [sp, #0x4f]
0000000000757790	tbz	w8, #0x1f, 0x7577a4
0000000000757794	ldr	x0, [sp, #0x38]
0000000000757798	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075779c	b	0x7577a4
00000000007577a0	mov	x19, x0
00000000007577a4	ldrsb	w8, [sp, #0xd7]
00000000007577a8	tbz	w8, #0x1f, 0x7577bc
00000000007577ac	ldr	x0, [sp, #0xc0]
00000000007577b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007577b4	b	0x7577bc
00000000007577b8	mov	x19, x0
00000000007577bc	ldrsb	w8, [sp, #0xb7]
00000000007577c0	tbz	w8, #0x1f, 0x7577cc
00000000007577c4	ldr	x0, [sp, #0xa0]
00000000007577c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007577cc	ldrsb	w8, [sp, #0x67]
00000000007577d0	tbz	w8, #0x1f, 0x7577dc
00000000007577d4	ldr	x0, [sp, #0x50]
00000000007577d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007577dc	ldrsb	w8, [sp, #0x97]
00000000007577e0	tbz	w8, #0x1f, 0x7577ec
00000000007577e4	ldr	x0, [sp, #0x80]
00000000007577e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007577ec	ldrsb	w8, [sp, #0x7f]
00000000007577f0	tbz	w8, #0x1f, 0x7577fc
; ... (truncated 10 instructions)
```

### `MDLSketchSGroupAtchData::MDLSketchSGroupAtchData(MDLSketchID, std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN23MDLSketchSGroupAtchDataC2E11MDLSketchIDRNSt3__113basic_istreamIcNS1_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000000a32b4	stp	x20, x19, [sp, #-0x20]!
00000000000a32b8	stp	x29, x30, [sp, #0x10]
00000000000a32bc	add	x29, sp, #0x10
00000000000a32c0	mov	x20, x2
00000000000a32c4	mov	x19, x0
00000000000a32c8	str	w1, [x0, #0x8]
00000000000a32cc	stp	xzr, xzr, [x0, #0x18]
00000000000a32d0	str	xzr, [x0, #0x10]
00000000000a32d4	str	wzr, [x0, #0x28]
00000000000a32d8	adrp	x8, 2356 ; 0x9d7000
00000000000a32dc	add	x8, x8, #0x9f0
00000000000a32e0	add	x8, x8, #0x10
00000000000a32e4	str	x8, [x0]
00000000000a32e8	mov	x1, x2
00000000000a32ec	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a32f0	str	w0, [x19, #0x2c]
00000000000a32f4	mov	x0, x19
00000000000a32f8	mov	x1, x20
00000000000a32fc	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a3300	str	w0, [x19, #0x30]
00000000000a3304	mov	x0, x19
00000000000a3308	mov	x1, x20
00000000000a330c	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a3310	strb	w0, [x19, #0x34]
00000000000a3314	mov	x0, x19
00000000000a3318	mov	x1, x20
00000000000a331c	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a3320	str	w0, [x19, #0x38]
00000000000a3324	mov	x0, x19
00000000000a3328	mov	x1, x20
00000000000a332c	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a3330	str	w0, [x19, #0x3c]
00000000000a3334	strb	wzr, [x19, #0x40]
00000000000a3338	mov	x0, x19
00000000000a333c	ldp	x29, x30, [sp, #0x10]
00000000000a3340	ldp	x20, x19, [sp], #0x20
00000000000a3344	ret
00000000000a3348	mov	x20, x0
00000000000a334c	mov	x0, x19
00000000000a3350	bl	__ZN12MDLSketchObjD2Ev
00000000000a3354	mov	x0, x20
00000000000a3358	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchSGroupAtchData::~MDLSketchSGroupAtchData()`

- **符号原名**：`__ZN23MDLSketchSGroupAtchDataD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000759340	stp	x29, x30, [sp, #-0x10]!
0000000000759344	mov	x29, sp
0000000000759348	bl	__ZN12MDLSketchObjD2Ev
000000000075934c	ldp	x29, x30, [sp], #0x10
0000000000759350	b	0x889280 ; symbol stub for: __ZdlPv
```


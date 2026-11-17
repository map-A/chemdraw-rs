# 类反汇编规范：`csBinaryStream`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csBinaryStream::SetDirection(unsigned int)` | 2 | Trivial/Inline |
| `csBinaryStream::GetRawBytes() const` | 2 | Trivial/Inline |
| `csBinaryStream::ReadOrWriteFormatVersion(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 39 | Complex |
| `csBinaryStream::ReadLength(int*)` | 47 | Complex |
| `csBinaryStream::WriteLength(unsigned int)` | 27 | Medium |
| `csBinaryStream::WriteString(char const*, int)` | 42 | Complex |
| `csBinaryStream::operator<<(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 16 | Medium |
| `csBinaryStream::operator<<(char const*)` | 15 | Medium |
| `csBinaryStream::operator>>(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 28 | Medium |
| `csBinaryStream::operator>>(char*)` | 18 | Medium |
| `csBinaryStream::Mark(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 165 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csBinaryStream::Mark(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14csBinaryStream4MarkERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：165 行

```asm
0000000000634588	sub	sp, sp, #0xb0
000000000063458c	stp	x22, x21, [sp, #0x80]
0000000000634590	stp	x20, x19, [sp, #0x90]
0000000000634594	stp	x29, x30, [sp, #0xa0]
0000000000634598	add	x29, sp, #0xa0
000000000063459c	mov	x19, x1
00000000006345a0	mov	x20, x0
00000000006345a4	ldrb	w8, [x0, #0x10]
00000000006345a8	tbnz	w8, #0x1, 0x634654
00000000006345ac	stp	xzr, xzr, [x29, #-0x40]
00000000006345b0	stur	xzr, [x29, #-0x30]
00000000006345b4	ldr	x8, [x20]
00000000006345b8	ldr	x8, [x8, #0x30]
00000000006345bc	sub	x1, x29, #0x21
00000000006345c0	mov	x0, x20
00000000006345c4	mov	w2, #0x1
00000000006345c8	blr	x8
00000000006345cc	sub	x1, x29, #0x40
00000000006345d0	mov	x0, x20
00000000006345d4	bl	__ZN14csBinaryStreamrsERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006345d8	ldurb	w8, [x29, #-0x21]
00000000006345dc	cmp	w8, #0x24
00000000006345e0	b.ne	0x6346c8
00000000006345e4	ldurb	w8, [x29, #-0x29]
00000000006345e8	sxtb	w9, w8
00000000006345ec	ldur	x10, [x29, #-0x38]
00000000006345f0	cmp	w9, #0x0
00000000006345f4	csel	x2, x10, x8, lt
00000000006345f8	ldrb	w10, [x19, #0x17]
00000000006345fc	sxtb	w9, w10
0000000000634600	ldr	x11, [x19, #0x8]
0000000000634604	cmp	w9, #0x0
0000000000634608	csel	x10, x11, x10, lt
000000000063460c	cmp	x2, x10
0000000000634610	b.ne	0x6346c8
0000000000634614	ldr	x10, [x19]
0000000000634618	cmp	w9, #0x0
000000000063461c	csel	x1, x10, x19, lt
0000000000634620	tbnz	w8, #0x7, 0x63469c
0000000000634624	cbz	x2, 0x6346b4
0000000000634628	sub	x8, x8, #0x1
000000000063462c	sub	x9, x29, #0x40
0000000000634630	ldrb	w10, [x9], #0x1
0000000000634634	ldrb	w11, [x1], #0x1
0000000000634638	cmp	w10, w11
000000000063463c	ccmp	x8, #0x0, #0x4, eq
0000000000634640	sub	x8, x8, #0x1
0000000000634644	b.ne	0x634630
0000000000634648	cmp	w10, w11
000000000063464c	b.eq	0x6346b4
0000000000634650	b	0x6346c8
0000000000634654	mov	w8, #0x24
0000000000634658	sturb	w8, [x29, #-0x40]
000000000063465c	ldr	x8, [x20]
0000000000634660	ldr	x8, [x8, #0x20]
0000000000634664	sub	x1, x29, #0x40
0000000000634668	mov	x0, x20
000000000063466c	mov	w2, #0x1
0000000000634670	blr	x8
0000000000634674	ldrsb	w8, [x19, #0x17]
0000000000634678	ldr	x9, [x19]
000000000063467c	ldr	w10, [x19, #0x8]
0000000000634680	and	w11, w8, #0xff
0000000000634684	cmp	w8, #0x0
0000000000634688	csel	w2, w10, w11, lt
000000000063468c	csel	x1, x9, x19, lt
0000000000634690	mov	x0, x20
0000000000634694	bl	__ZN14csBinaryStream11WriteStringEPKci
0000000000634698	b	0x6346b4
000000000063469c	ldur	x20, [x29, #-0x40]
00000000006346a0	mov	x0, x20
00000000006346a4	bl	0x88967c ; symbol stub for: _memcmp
00000000006346a8	cbnz	w0, 0x6346c8
00000000006346ac	mov	x0, x20
00000000006346b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006346b4	ldp	x29, x30, [sp, #0xa0]
00000000006346b8	ldp	x20, x19, [sp, #0x90]
00000000006346bc	ldp	x22, x21, [sp, #0x80]
00000000006346c0	add	sp, sp, #0xb0
00000000006346c4	ret
00000000006346c8	mov	x20, x19
00000000006346cc	mov	w0, #0x10
00000000006346d0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006346d4	mov	x19, x0
00000000006346d8	adrp	x1, 773 ; 0x939000
00000000006346dc	add	x1, x1, #0x8a8 ; literal pool for: "Stream read error (at mark \""
00000000006346e0	add	x0, sp, #0x8
00000000006346e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006346e8	ldrb	w8, [x20, #0x17]
00000000006346ec	sxtb	w9, w8
00000000006346f0	ldp	x10, x11, [x20]
00000000006346f4	cmp	w9, #0x0
00000000006346f8	csel	x1, x10, x20, lt
00000000006346fc	csel	x2, x11, x8, lt
0000000000634700	add	x0, sp, #0x8
0000000000634704	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000634708	ldr	q0, [x0]
000000000063470c	ldr	x8, [x0, #0x10]
0000000000634710	str	x8, [sp, #0x30]
0000000000634714	str	q0, [sp, #0x20]
0000000000634718	stp	xzr, xzr, [x0, #0x8]
000000000063471c	str	xzr, [x0]
0000000000634720	adrp	x1, 773 ; 0x939000
0000000000634724	add	x1, x1, #0x8c5 ; literal pool for: "\")"
0000000000634728	add	x0, sp, #0x20
000000000063472c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000634730	ldr	q0, [x0]
0000000000634734	ldr	x8, [x0, #0x10]
0000000000634738	str	x8, [sp, #0x50]
000000000063473c	str	q0, [sp, #0x40]
0000000000634740	stp	xzr, xzr, [x0, #0x8]
0000000000634744	str	xzr, [x0]
0000000000634748	ldrsb	w8, [sp, #0x57]
000000000063474c	ldr	x9, [sp, #0x40]
0000000000634750	cmp	w8, #0x0
0000000000634754	add	x8, sp, #0x40
0000000000634758	csel	x1, x9, x8, lt
000000000063475c	mov	w21, #0x1
0000000000634760	mov	x0, x19
0000000000634764	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000634768	mov	w21, #0x0
000000000063476c	adrp	x1, 880 ; 0x9a4000
0000000000634770	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000634774	adrp	x2, 880 ; 0x9a4000
0000000000634778	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000063477c	mov	x0, x19
0000000000634780	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000634784	brk	#0x1
0000000000634788	mov	x20, x0
000000000063478c	ldrsb	w8, [sp, #0x57]
0000000000634790	tbz	w8, #0x1f, 0x6347a8
0000000000634794	ldr	x0, [sp, #0x40]
0000000000634798	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063479c	b	0x6347a8
00000000006347a0	mov	x20, x0
00000000006347a4	mov	w21, #0x1
00000000006347a8	ldrsb	w8, [sp, #0x37]
00000000006347ac	tbz	w8, #0x1f, 0x6347b8
00000000006347b0	ldr	x0, [sp, #0x20]
00000000006347b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006347b8	ldrsb	w8, [sp, #0x1f]
00000000006347bc	tbz	w8, #0x1f, 0x6347d0
00000000006347c0	ldr	x0, [sp, #0x8]
00000000006347c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006347c8	tbnz	w21, #0x0, 0x6347f4
00000000006347cc	b	0x634804
00000000006347d0	cbnz	w21, 0x6347f4
00000000006347d4	b	0x634804
00000000006347d8	mov	x20, x0
00000000006347dc	ldrsb	w8, [sp, #0x1f]
00000000006347e0	tbz	w8, #0x1f, 0x6347f4
00000000006347e4	ldr	x0, [sp, #0x8]
00000000006347e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006347ec	b	0x6347f4
00000000006347f0	mov	x20, x0
00000000006347f4	mov	x0, x19
00000000006347f8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006347fc	b	0x634804
0000000000634800	mov	x20, x0
0000000000634804	ldursb	w8, [x29, #-0x29]
0000000000634808	tbz	w8, #0x1f, 0x634814
000000000063480c	ldur	x0, [x29, #-0x40]
0000000000634810	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000634814	mov	x0, x20
0000000000634818	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csBinaryStream::ReadLength(int*)`

- **符号原名**：`__ZN14csBinaryStream10ReadLengthEPi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000634284	sub	sp, sp, #0x40
0000000000634288	stp	x22, x21, [sp, #0x10]
000000000063428c	stp	x20, x19, [sp, #0x20]
0000000000634290	stp	x29, x30, [sp, #0x30]
0000000000634294	add	x29, sp, #0x30
0000000000634298	mov	x19, x0
000000000063429c	add	x8, sp, #0xc
00000000006342a0	cmp	x1, #0x0
00000000006342a4	csel	x20, x8, x1, eq
00000000006342a8	ldr	x8, [x0]
00000000006342ac	ldr	x8, [x8, #0x28]
00000000006342b0	mov	w21, #0x1
00000000006342b4	add	x1, sp, #0xb
00000000006342b8	mov	w2, #0x1
00000000006342bc	blr	x8
00000000006342c0	ldrb	w0, [sp, #0xb]
00000000006342c4	cmp	w0, #0xff
00000000006342c8	b.eq	0x6342d4
00000000006342cc	str	w21, [x20]
00000000006342d0	b	0x63432c
00000000006342d4	ldr	x8, [x19]
00000000006342d8	ldr	x8, [x8, #0x28]
00000000006342dc	add	x1, sp, #0x8
00000000006342e0	mov	x0, x19
00000000006342e4	mov	w2, #0x2
00000000006342e8	blr	x8
00000000006342ec	ldrh	w0, [sp, #0x8]
00000000006342f0	mov	w8, #0xffff
00000000006342f4	cmp	w0, w8
00000000006342f8	b.eq	0x634308
00000000006342fc	mov	w8, #0x3
0000000000634300	str	w8, [x20]
0000000000634304	b	0x63432c
0000000000634308	mov	w8, #0xb
000000000063430c	str	w8, [x20]
0000000000634310	ldr	x8, [x19]
0000000000634314	ldr	x8, [x8, #0x28]
0000000000634318	add	x1, sp, #0x4
000000000063431c	mov	x0, x19
0000000000634320	mov	w2, #0x4
0000000000634324	blr	x8
0000000000634328	ldr	w0, [sp, #0x4]
000000000063432c	ldp	x29, x30, [sp, #0x30]
0000000000634330	ldp	x20, x19, [sp, #0x20]
0000000000634334	ldp	x22, x21, [sp, #0x10]
0000000000634338	add	sp, sp, #0x40
000000000063433c	ret
```

### `csBinaryStream::WriteString(char const*, int)`

- **符号原名**：`__ZN14csBinaryStream11WriteStringEPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000006343ac	sub	sp, sp, #0x40
00000000006343b0	stp	x22, x21, [sp, #0x10]
00000000006343b4	stp	x20, x19, [sp, #0x20]
00000000006343b8	stp	x29, x30, [sp, #0x30]
00000000006343bc	add	x29, sp, #0x30
00000000006343c0	mov	x19, x2
00000000006343c4	mov	x20, x1
00000000006343c8	mov	x21, x0
00000000006343cc	cmp	w2, #0xfe
00000000006343d0	b.hi	0x6343e0
00000000006343d4	strb	w19, [sp, #0x9]
00000000006343d8	mov	w2, #0x1
00000000006343dc	b	0x634410
00000000006343e0	mov	w8, #0xff
00000000006343e4	strb	w8, [sp, #0x9]
00000000006343e8	mov	w8, #0xfffd
00000000006343ec	cmp	w19, w8
00000000006343f0	b.hi	0x634400
00000000006343f4	sturh	w19, [sp, #0xa]
00000000006343f8	mov	w2, #0x3
00000000006343fc	b	0x634410
0000000000634400	mov	w8, #0xffff
0000000000634404	sturh	w8, [sp, #0xa]
0000000000634408	stur	w19, [sp, #0xc]
000000000063440c	mov	w2, #0x7
0000000000634410	ldr	x8, [x21]
0000000000634414	ldr	x8, [x8, #0x18]
0000000000634418	add	x1, sp, #0x9
000000000063441c	mov	x0, x21
0000000000634420	blr	x8
0000000000634424	cbz	w19, 0x634440
0000000000634428	ldr	x8, [x21]
000000000063442c	ldr	x8, [x8, #0x18]
0000000000634430	mov	x0, x21
0000000000634434	mov	x1, x20
0000000000634438	mov	x2, x19
000000000063443c	blr	x8
0000000000634440	ldp	x29, x30, [sp, #0x30]
0000000000634444	ldp	x20, x19, [sp, #0x20]
0000000000634448	ldp	x22, x21, [sp, #0x10]
000000000063444c	add	sp, sp, #0x40
0000000000634450	ret
```

### `csBinaryStream::ReadOrWriteFormatVersion(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN14csBinaryStream24ReadOrWriteFormatVersionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000003ebf58	sub	sp, sp, #0x40
00000000003ebf5c	stp	x22, x21, [sp, #0x10]
00000000003ebf60	stp	x20, x19, [sp, #0x20]
00000000003ebf64	stp	x29, x30, [sp, #0x30]
00000000003ebf68	add	x29, sp, #0x30
00000000003ebf6c	mov	x19, x1
00000000003ebf70	mov	x21, x0
00000000003ebf74	ldrb	w8, [x0, #0x10]
00000000003ebf78	tbnz	w8, #0x0, 0x3ebfb0
00000000003ebf7c	mov	x20, x2
00000000003ebf80	strb	w2, [sp, #0xf]
00000000003ebf84	ldr	x8, [x21]
00000000003ebf88	ldr	x8, [x8, #0x18]
00000000003ebf8c	add	x1, sp, #0xf
00000000003ebf90	mov	x0, x21
00000000003ebf94	mov	w2, #0x1
00000000003ebf98	blr	x8
00000000003ebf9c	ldrb	w2, [sp, #0xf]
00000000003ebfa0	mov	x0, x21
00000000003ebfa4	mov	x1, x19
00000000003ebfa8	bl	__ZN29csSerializationVersionService14DeclareVersionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003ebfac	b	0x3ebfdc
00000000003ebfb0	ldr	x8, [x21]
00000000003ebfb4	ldr	x8, [x8, #0x28]
00000000003ebfb8	add	x1, sp, #0xe
00000000003ebfbc	mov	x0, x21
00000000003ebfc0	mov	w2, #0x1
00000000003ebfc4	blr	x8
00000000003ebfc8	ldrb	w2, [sp, #0xe]
00000000003ebfcc	mov	x0, x21
00000000003ebfd0	mov	x1, x19
00000000003ebfd4	bl	__ZN29csSerializationVersionService14DeclareVersionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003ebfd8	ldrb	w20, [sp, #0xe]
00000000003ebfdc	mov	x0, x20
00000000003ebfe0	ldp	x29, x30, [sp, #0x30]
00000000003ebfe4	ldp	x20, x19, [sp, #0x20]
00000000003ebfe8	ldp	x22, x21, [sp, #0x10]
00000000003ebfec	add	sp, sp, #0x40
00000000003ebff0	ret
```

### `csBinaryStream::operator>>(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN14csBinaryStreamrsERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006344d0	stp	x22, x21, [sp, #-0x30]!
00000000006344d4	stp	x20, x19, [sp, #0x10]
00000000006344d8	stp	x29, x30, [sp, #0x20]
00000000006344dc	add	x29, sp, #0x20
00000000006344e0	mov	x20, x1
00000000006344e4	mov	x19, x0
00000000006344e8	mov	x1, #0x0
00000000006344ec	bl	__ZN14csBinaryStream10ReadLengthEPi
00000000006344f0	mov	x21, x0
00000000006344f4	mov	w1, w0
00000000006344f8	mov	x0, x20
00000000006344fc	mov	w2, #0x0
0000000000634500	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
0000000000634504	cbz	w21, 0x63452c
0000000000634508	ldrsb	w8, [x20, #0x17]
000000000063450c	ldr	x9, [x20]
0000000000634510	cmp	w8, #0x0
0000000000634514	csel	x1, x9, x20, lt
0000000000634518	ldr	x8, [x19]
000000000063451c	ldr	x8, [x8, #0x28]
0000000000634520	mov	x0, x19
0000000000634524	mov	x2, x21
0000000000634528	blr	x8
000000000063452c	mov	x0, x19
0000000000634530	ldp	x29, x30, [sp, #0x20]
0000000000634534	ldp	x20, x19, [sp, #0x10]
0000000000634538	ldp	x22, x21, [sp], #0x30
000000000063453c	ret
```

### `csBinaryStream::WriteLength(unsigned int)`

- **符号原名**：`__ZN14csBinaryStream11WriteLengthEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
0000000000634340	sub	sp, sp, #0x20
0000000000634344	stp	x29, x30, [sp, #0x10]
0000000000634348	add	x29, sp, #0x10
000000000063434c	cmp	w1, #0xfe
0000000000634350	b.hi	0x634360
0000000000634354	sturb	w1, [x29, #-0x7]
0000000000634358	mov	w2, #0x1
000000000063435c	b	0x634390
0000000000634360	mov	w8, #0xff
0000000000634364	sturb	w8, [x29, #-0x7]
0000000000634368	mov	w8, #0xfffd
000000000063436c	cmp	w1, w8
0000000000634370	b.hi	0x634380
0000000000634374	sturh	w1, [x29, #-0x6]
0000000000634378	mov	w2, #0x3
000000000063437c	b	0x634390
0000000000634380	mov	w8, #0xffff
0000000000634384	sturh	w8, [x29, #-0x6]
0000000000634388	stur	w1, [x29, #-0x4]
000000000063438c	mov	w2, #0x7
0000000000634390	ldr	x8, [x0]
0000000000634394	ldr	x8, [x8, #0x18]
0000000000634398	sub	x1, x29, #0x7
000000000063439c	blr	x8
00000000006343a0	ldp	x29, x30, [sp, #0x10]
00000000006343a4	add	sp, sp, #0x20
00000000006343a8	ret
```

### `csBinaryStream::operator>>(char*)`

- **符号原名**：`__ZN14csBinaryStreamrsEPc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000634540	stp	x20, x19, [sp, #-0x20]!
0000000000634544	stp	x29, x30, [sp, #0x10]
0000000000634548	add	x29, sp, #0x10
000000000063454c	mov	x20, x1
0000000000634550	mov	x19, x0
0000000000634554	mov	x1, #0x0
0000000000634558	bl	__ZN14csBinaryStream10ReadLengthEPi
000000000063455c	cbz	w0, 0x634578
0000000000634560	mov	x2, x0
0000000000634564	ldr	x8, [x19]
0000000000634568	ldr	x8, [x8, #0x28]
000000000063456c	mov	x0, x19
0000000000634570	mov	x1, x20
0000000000634574	blr	x8
0000000000634578	mov	x0, x19
000000000063457c	ldp	x29, x30, [sp, #0x10]
0000000000634580	ldp	x20, x19, [sp], #0x20
0000000000634584	ret
```

### `csBinaryStream::operator<<(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14csBinaryStreamlsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000634454	stp	x20, x19, [sp, #-0x20]!
0000000000634458	stp	x29, x30, [sp, #0x10]
000000000063445c	add	x29, sp, #0x10
0000000000634460	mov	x19, x0
0000000000634464	ldrsb	w8, [x1, #0x17]
0000000000634468	ldr	x9, [x1]
000000000063446c	ldr	w10, [x1, #0x8]
0000000000634470	and	w11, w8, #0xff
0000000000634474	cmp	w8, #0x0
0000000000634478	csel	w2, w10, w11, lt
000000000063447c	csel	x1, x9, x1, lt
0000000000634480	bl	__ZN14csBinaryStream11WriteStringEPKci
0000000000634484	mov	x0, x19
0000000000634488	ldp	x29, x30, [sp, #0x10]
000000000063448c	ldp	x20, x19, [sp], #0x20
0000000000634490	ret
```

### `csBinaryStream::operator<<(char const*)`

- **符号原名**：`__ZN14csBinaryStreamlsEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000634494	stp	x20, x19, [sp, #-0x20]!
0000000000634498	stp	x29, x30, [sp, #0x10]
000000000063449c	add	x29, sp, #0x10
00000000006344a0	mov	x19, x1
00000000006344a4	mov	x20, x0
00000000006344a8	mov	x0, x1
00000000006344ac	bl	0x889ba4 ; symbol stub for: _strlen
00000000006344b0	mov	x2, x0
00000000006344b4	mov	x0, x20
00000000006344b8	mov	x1, x19
00000000006344bc	bl	__ZN14csBinaryStream11WriteStringEPKci
00000000006344c0	mov	x0, x20
00000000006344c4	ldp	x29, x30, [sp, #0x10]
00000000006344c8	ldp	x20, x19, [sp], #0x20
00000000006344cc	ret
```


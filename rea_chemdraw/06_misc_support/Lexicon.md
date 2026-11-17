# 类反汇编规范：`Lexicon`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Lexicon::LoadFromAsciiFile(char const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&)` | 773 | Complex |
| `Lexicon::~Lexicon()` | 25 | Medium |
| `Lexicon::LookUpToken(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<nomToken const*, std::__1::allocator<nomToken const*>>*, csTimeout*, int)` | 892 | Complex |
| `Lexicon::LookForFirstLigand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 57 | Complex |
| `Lexicon::LookForNextLigand(nomToken const*)` | 117 | Complex |
| `Lexicon::Insert(std::__1::unique_ptr<nomToken, std::__1::default_delete<nomToken>>)` | 49 | Complex |
| `Lexicon::Contains(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 12 | Medium |
| `Lexicon::DumpToBinaryFile(char const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&) const` | 730 | Complex |
| `Lexicon::LoadFromBinaryFile(char const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&)` | 350 | Complex |
| `Lexicon::LoadSingleMolecule(nomToken&)` | 42 | Complex |
| `Lexicon::Insert(std::__1::unique_ptr<nomToken, std::__1::default_delete<nomToken>>) (.cold.1)` | 8 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Lexicon::LookUpToken(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<nomToken const*, std::__1::allocator<nomToken const*>>*, csTimeout*, int)`

- **符号原名**：`__ZN7Lexicon11LookUpTokenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPNS0_6vectorIPK8nomTokenNS4_ISC_EEEEP9csTimeouti`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：892 行

```asm
00000000004bb47c	sub	sp, sp, #0x130
00000000004bb480	stp	x28, x27, [sp, #0xd0]
00000000004bb484	stp	x26, x25, [sp, #0xe0]
00000000004bb488	stp	x24, x23, [sp, #0xf0]
00000000004bb48c	stp	x22, x21, [sp, #0x100]
00000000004bb490	stp	x20, x19, [sp, #0x110]
00000000004bb494	stp	x29, x30, [sp, #0x120]
00000000004bb498	add	x29, sp, #0x120
00000000004bb49c	str	w4, [sp, #0x64]
00000000004bb4a0	ldr	x8, [x0, #0x250]
00000000004bb4a4	cbz	x8, 0x4bb564
00000000004bb4a8	mov	x25, x3
00000000004bb4ac	mov	x26, x2
00000000004bb4b0	mov	x19, x1
00000000004bb4b4	mov	x27, x0
00000000004bb4b8	ldrsb	w8, [x1, #0x17]
00000000004bb4bc	mov	x23, x1
00000000004bb4c0	tbz	w8, #0x1f, 0x4bb4cc
00000000004bb4c4	ldr	x23, [x19]
00000000004bb4c8	cbz	x23, 0x4bb564
00000000004bb4cc	add	x24, x27, #0x240
00000000004bb4d0	adrp	x1, 1134 ; 0x929000
00000000004bb4d4	add	x1, x1, #0xee6 ; literal pool for: "-_/|:;,.^#~&\n\015\t "
00000000004bb4d8	mov	x0, x23
00000000004bb4dc	bl	0x889b74 ; symbol stub for: _strcspn
00000000004bb4e0	add	x21, x27, #0x248
00000000004bb4e4	ldr	x22, [x27, #0x248]
00000000004bb4e8	stp	x21, x0, [sp, #0x50]
00000000004bb4ec	cbz	x22, 0x4bb51c
00000000004bb4f0	add	x20, x27, #0x250
00000000004bb4f4	add	x2, x22, #0x20
00000000004bb4f8	mov	x0, x20
00000000004bb4fc	mov	x1, x19
00000000004bb500	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
00000000004bb504	add	x8, x22, #0x8
00000000004bb508	cmp	w0, #0x0
00000000004bb50c	csel	x8, x22, x8, ne
00000000004bb510	csel	x21, x22, x21, ne
00000000004bb514	ldr	x22, [x8]
00000000004bb518	cbnz	x22, 0x4bb4f4
00000000004bb51c	ldr	x8, [x24]
00000000004bb520	cmp	x21, x8
00000000004bb524	b.eq	0x4bb564
00000000004bb528	stp	x26, x27, [sp, #0x40]
00000000004bb52c	ldr	x8, [x21]
00000000004bb530	cbz	x8, 0x4bb544
00000000004bb534	mov	x27, x8
00000000004bb538	ldr	x8, [x8, #0x8]
00000000004bb53c	cbnz	x8, 0x4bb534
00000000004bb540	b	0x4bb558
00000000004bb544	ldr	x27, [x21, #0x10]
00000000004bb548	ldr	x8, [x27]
00000000004bb54c	cmp	x8, x21
00000000004bb550	mov	x21, x27
00000000004bb554	b.eq	0x4bb544
00000000004bb558	cbz	x25, 0x4bb56c
00000000004bb55c	str	xzr, [sp, #0x38]
00000000004bb560	b	0x4bb588
00000000004bb564	mov	x26, #0x0
00000000004bb568	b	0x4bc188
00000000004bb56c	mov	w0, #0x40
00000000004bb570	bl	0x889298 ; symbol stub for: __Znwm
00000000004bb574	mov	x25, x0
00000000004bb578	mov	w1, #0x3e8
00000000004bb57c	mov	w2, #0x0
00000000004bb580	bl	__ZN9csTimeoutC2Eib
00000000004bb584	str	x25, [sp, #0x38]
00000000004bb588	ldr	w8, [sp, #0x64]
00000000004bb58c	add	w8, w8, #0x1
00000000004bb590	str	w8, [sp, #0x24]
00000000004bb594	ldr	x8, [sp, #0x58]
00000000004bb598	sub	x9, x8, #0x1
00000000004bb59c	add	x8, x23, #0x1
00000000004bb5a0	stp	x9, x8, [sp, #0x28]
00000000004bb5a4	sub	x8, x23, #0x1
00000000004bb5a8	str	x8, [sp, #0x18]
00000000004bb5ac	adrp	x9, 1333 ; 0x9f0000
00000000004bb5b0	ldr	w8, [x9, #0x340]
00000000004bb5b4	add	w8, w8, #0x1
00000000004bb5b8	str	w8, [x9, #0x340]
00000000004bb5bc	mov	w9, #0xcccd
00000000004bb5c0	movk	w9, #0xcccc, lsl #16
00000000004bb5c4	mov	w10, #0x9998
00000000004bb5c8	movk	w10, #0x1999, lsl #16
00000000004bb5cc	madd	w8, w8, w9, w10
00000000004bb5d0	ror	w8, w8, #0x2
00000000004bb5d4	mov	w9, #0xcccc
00000000004bb5d8	movk	w9, #0xccc, lsl #16
00000000004bb5dc	cmp	w8, w9
00000000004bb5e0	b.hi	0x4bb600
00000000004bb5e4	ldr	w1, [x25, #0x10]
00000000004bb5e8	cbz	w1, 0x4bb600
00000000004bb5ec	ldr	x8, [x25]
00000000004bb5f0	ldr	x8, [x8, #0x20]
00000000004bb5f4	mov	x0, x25
00000000004bb5f8	blr	x8
00000000004bb5fc	tbnz	w0, #0x0, 0x4bc170
00000000004bb600	ldr	x19, [x27, #0x38]
00000000004bb604	cbz	x19, 0x4bc170
00000000004bb608	add	x28, x19, #0x18
00000000004bb60c	ldrsb	w8, [x19, #0x2f]
00000000004bb610	and	x22, x8, #0xff
00000000004bb614	tbnz	w8, #0x1f, 0x4bb624
00000000004bb618	mov	x0, x28
00000000004bb61c	mov	x2, x22
00000000004bb620	b	0x4bb628
00000000004bb624	ldp	x0, x2, [x19, #0x18]
00000000004bb628	mov	x1, x23
00000000004bb62c	bl	0x889bbc ; symbol stub for: _strncmp
00000000004bb630	mov	x21, x0
00000000004bb634	cbz	w0, 0x4bb660
00000000004bb638	tbz	w21, #0x1f, 0x4bb688
00000000004bb63c	mov	x8, x28
00000000004bb640	tbz	w22, #0x7, 0x4bb648
00000000004bb644	ldr	x8, [x28]
00000000004bb648	ldrsb	w8, [x8]
00000000004bb64c	ldrsb	w9, [x23]
00000000004bb650	mov	x26, x20
00000000004bb654	cmp	w8, w9
00000000004bb658	b.ge	0x4bc0b4
00000000004bb65c	b	0x4bc170
00000000004bb660	ldr	w8, [sp, #0x64]
00000000004bb664	cmp	w8, #0x1
00000000004bb668	b.lt	0x4bb690
00000000004bb66c	ldr	w8, [x19, #0x30]
00000000004bb670	cmp	w8, #0x5a
00000000004bb674	b.ne	0x4bb690
00000000004bb678	ldr	x8, [x24]
00000000004bb67c	cmp	x27, x8
00000000004bb680	b.ne	0x4bc130
00000000004bb684	b	0x4bc170
00000000004bb688	mov	x26, x20
00000000004bb68c	b	0x4bc0b4
00000000004bb690	tbnz	w22, #0x7, 0x4bb6a8
00000000004bb694	ldr	q0, [x28]
00000000004bb698	stur	q0, [x29, #-0x80]
00000000004bb69c	ldr	x8, [x28, #0x10]
00000000004bb6a0	stur	x8, [x29, #-0x70]
00000000004bb6a4	b	0x4bb6b4
00000000004bb6a8	ldp	x1, x2, [x19, #0x18]
00000000004bb6ac	sub	x0, x29, #0x80
00000000004bb6b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004bb6b4	ldrb	w8, [x19, #0x369]
00000000004bb6b8	cbnz	w8, 0x4bb6cc
00000000004bb6bc	ldrb	w9, [x19, #0x36a]
00000000004bb6c0	cbnz	w9, 0x4bb6cc
00000000004bb6c4	ldrb	w9, [x19, #0x368]
00000000004bb6c8	cbz	w9, 0x4bb700
00000000004bb6cc	ldurb	w10, [x29, #-0x69]
00000000004bb6d0	sxtb	w11, w10
00000000004bb6d4	ldur	x9, [x29, #-0x78]
00000000004bb6d8	cmp	w11, #0x0
00000000004bb6dc	csel	x11, x9, x10, lt
00000000004bb6e0	ldrb	w11, [x23, x11]
00000000004bb6e4	cmp	w11, #0x61
00000000004bb6e8	b.ne	0x4bb700
00000000004bb6ec	tbnz	w10, #0x7, 0x4bb77c
00000000004bb6f0	cbz	w10, 0x4bb7c4
00000000004bb6f4	mov	w8, w10
00000000004bb6f8	sub	x11, x29, #0x80
00000000004bb6fc	b	0x4bb788
00000000004bb700	ldr	w10, [x19, #0x30]
00000000004bb704	cmp	w10, #0x26
00000000004bb708	b.gt	0x4bb728
00000000004bb70c	cmp	w10, #0x3
00000000004bb710	b.eq	0x4bb75c
00000000004bb714	cmp	w10, #0x18
00000000004bb718	b.eq	0x4bb850
00000000004bb71c	cmp	w10, #0x25
00000000004bb720	b.eq	0x4bb874
00000000004bb724	b	0x4bb734
00000000004bb728	sub	w9, w10, #0x27
00000000004bb72c	cmp	w9, #0x2
00000000004bb730	b.lo	0x4bb874
00000000004bb734	ldr	w9, [x19, #0x34]
00000000004bb738	cmp	w9, #0x47
00000000004bb73c	b.ne	0x4bb7d8
00000000004bb740	sub	w9, w10, #0x27
00000000004bb744	cmp	w9, #0x2
00000000004bb748	b.lo	0x4bb874
00000000004bb74c	cmp	w10, #0x18
00000000004bb750	b.eq	0x4bb850
00000000004bb754	cmp	w10, #0x25
00000000004bb758	b.eq	0x4bb874
00000000004bb75c	ldr	w9, [x19, #0x34]
00000000004bb760	cmp	w9, #0x47
00000000004bb764	b.eq	0x4bb830
00000000004bb768	cmp	w10, #0x3
00000000004bb76c	b.ne	0x4bb804
00000000004bb770	cmp	w9, #0x43
00000000004bb774	b.eq	0x4bb874
00000000004bb778	b	0x4bb804
00000000004bb77c	cbz	x9, 0x4bb7c8
00000000004bb780	ldur	x11, [x29, #-0x80]
00000000004bb784	mov	x8, x9
00000000004bb788	add	x8, x8, x11
00000000004bb78c	ldurb	w8, [x8, #-0x1]
00000000004bb790	sub	w8, w8, #0x41
00000000004bb794	ubfx	w11, w8, #1, #7
00000000004bb798	bfi	w11, w8, #7, #25
00000000004bb79c	and	w8, w11, #0xff
00000000004bb7a0	cmp	w8, #0x1c
00000000004bb7a4	mov	w11, #0x1
00000000004bb7a8	lsl	w8, w11, w8
00000000004bb7ac	mov	w11, #0x1495
00000000004bb7b0	movk	w11, #0x1495, lsl #16
00000000004bb7b4	and	w8, w8, w11
00000000004bb7b8	ccmp	w8, #0x0, #0x4, ls
00000000004bb7bc	b.ne	0x4bb874
00000000004bb7c0	tbnz	w10, #0x7, 0x4bb7c8
00000000004bb7c4	mov	w9, w10
00000000004bb7c8	ldrsb	w1, [x23, x9]
00000000004bb7cc	sub	x0, x29, #0x80
00000000004bb7d0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004bb7d4	b	0x4bb874
00000000004bb7d8	cmp	w10, #0x2b
00000000004bb7dc	b.gt	0x4bb7f4
00000000004bb7e0	cmp	w10, #0x16
00000000004bb7e4	b.eq	0x4bb850
00000000004bb7e8	cmp	w10, #0x18
00000000004bb7ec	b.eq	0x4bb850
00000000004bb7f0	b	0x4bb874
00000000004bb7f4	cmp	w10, #0x2c
00000000004bb7f8	b.eq	0x4bb804
00000000004bb7fc	cmp	w10, #0x62
00000000004bb800	b.ne	0x4bb874
00000000004bb804	ldurb	w11, [x29, #-0x69]
00000000004bb808	sxtb	w12, w11
00000000004bb80c	ldur	x9, [x29, #-0x78]
00000000004bb810	cmp	w12, #0x0
00000000004bb814	csel	x12, x9, x11, lt
00000000004bb818	ldrb	w12, [x23, x12]
00000000004bb81c	cmp	w12, #0x65
00000000004bb820	b.ne	0x4bb830
00000000004bb824	cbnz	w8, 0x4bb830
00000000004bb828	ldrb	w8, [x19, #0x368]
00000000004bb82c	cbz	w8, 0x4bbbc8
00000000004bb830	cmp	w10, #0x2c
00000000004bb834	b.hi	0x4bb874
00000000004bb838	mov	w8, #0x1
00000000004bb83c	lsl	x8, x8, x10
00000000004bb840	mov	x9, #0x1400000
00000000004bb844	movk	x9, #0x1000, lsl #32
00000000004bb848	tst	x8, x9
00000000004bb84c	b.eq	0x4bb874
00000000004bb850	ldurb	w10, [x29, #-0x69]
00000000004bb854	sxtb	w8, w10
00000000004bb858	ldur	x9, [x29, #-0x78]
00000000004bb85c	cmp	w8, #0x0
00000000004bb860	csel	x8, x9, x10, lt
; ... (truncated 642 instructions)
```

### `Lexicon::LoadFromAsciiFile(char const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&)`

- **符号原名**：`__ZN7Lexicon17LoadFromAsciiFileEPKcRNSt3__13mapINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES9_NS2_4lessIS9_EENS7_INS2_4pairIKS9_S9_EEEEEESH_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：773 行

```asm
00000000003392e8	stp	x28, x27, [sp, #-0x60]!
00000000003392ec	stp	x26, x25, [sp, #0x10]
00000000003392f0	stp	x24, x23, [sp, #0x20]
00000000003392f4	stp	x22, x21, [sp, #0x30]
00000000003392f8	stp	x20, x19, [sp, #0x40]
00000000003392fc	stp	x29, x30, [sp, #0x50]
0000000000339300	add	x29, sp, #0x50
0000000000339304	sub	sp, sp, #0x490
0000000000339308	str	x2, [sp, #0x10]
000000000033930c	str	x1, [sp, #0x28]
0000000000339310	mov	x21, x8
0000000000339314	adrp	x8, 1643 ; 0x9a4000
0000000000339318	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000033931c	ldr	x8, [x8]
0000000000339320	stur	x8, [x29, #-0x60]
0000000000339324	str	x0, [sp, #0x238]
0000000000339328	add	x8, x21, #0x1a8
000000000033932c	str	x8, [sp]
0000000000339330	adrp	x20, 1643 ; 0x9a4000
0000000000339334	ldr	x20, [x20, #0xa18] ; literal pool symbol address: __ZTVNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
0000000000339338	add	x19, x20, #0x40
000000000033933c	str	x19, [x21, #0x1a8]
0000000000339340	add	x23, x21, #0x10
0000000000339344	adrp	x9, 1643 ; 0x9a4000
0000000000339348	ldr	x9, [x9, #0x9f8] ; literal pool symbol address: __ZTTNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
000000000033934c	ldp	x8, x9, [x9, #0x8]
0000000000339350	str	x8, [x21]
0000000000339354	ldur	x8, [x8, #-0x18]
0000000000339358	str	x9, [x21, x8]
000000000033935c	str	xzr, [x21, #0x8]
0000000000339360	ldr	x8, [x21]
0000000000339364	ldur	x8, [x8, #-0x18]
0000000000339368	add	x24, x21, x8
000000000033936c	mov	x0, x24
0000000000339370	mov	x1, x23
0000000000339374	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
0000000000339378	str	xzr, [x24, #0x88]
000000000033937c	mov	w8, #-0x1
0000000000339380	str	w8, [x24, #0x90]
0000000000339384	add	x8, x20, #0x18
0000000000339388	str	x8, [x21]
000000000033938c	str	x19, [x21, #0x1a8]
0000000000339390	mov	x0, x23
0000000000339394	bl	0x888de8 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEEC1Ev
0000000000339398	add	x8, x21, #0x248
000000000033939c	str	xzr, [x21, #0x250]
00000000003393a0	str	xzr, [x21, #0x248]
00000000003393a4	str	x21, [sp, #0x8]
00000000003393a8	str	x8, [x21, #0x240]
00000000003393ac	add	x19, sp, #0x220
00000000003393b0	add	x0, sp, #0x220
00000000003393b4	add	x1, sp, #0x238
00000000003393b8	mov	w2, #0x0
00000000003393bc	bl	__ZNSt3__14__fs10filesystem4pathC2B8ue170006IPKcvEERKT_NS2_6formatE
00000000003393c0	ldrsb	w8, [sp, #0x237]
00000000003393c4	ldr	x9, [sp, #0x220]
00000000003393c8	cmp	w8, #0x0
00000000003393cc	csel	x1, x9, x19, lt
00000000003393d0	add	x0, sp, #0x240
00000000003393d4	mov	w2, #0x8
00000000003393d8	bl	__ZNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEC1EPKcj
00000000003393dc	ldr	x8, [sp, #0x2c8]
00000000003393e0	str	x23, [sp, #0x20]
00000000003393e4	cbz	x8, 0x339bbc
00000000003393e8	mov	w28, #0x7974
00000000003393ec	movk	w28, #0x6f70, lsl #16
00000000003393f0	str	xzr, [sp, #0x210]
00000000003393f4	str	xzr, [sp, #0x208]
00000000003393f8	str	xzr, [sp, #0x218]
00000000003393fc	stp	xzr, xzr, [sp, #0x1f0]
0000000000339400	str	xzr, [sp, #0x200]
0000000000339404	stp	xzr, xzr, [sp, #0x1d8]
0000000000339408	str	xzr, [sp, #0x1e8]
000000000033940c	add	x21, sp, #0xd0
0000000000339410	stp	xzr, xzr, [sp, #0x1c0]
0000000000339414	mov	w24, #0x305c
0000000000339418	str	xzr, [sp, #0x1d0]
000000000033941c	add	x0, sp, #0x240
0000000000339420	add	x1, sp, #0x208
0000000000339424	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
0000000000339428	add	x1, sp, #0x1f0
000000000033942c	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
0000000000339430	add	x1, sp, #0x1d8
0000000000339434	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
0000000000339438	add	x1, sp, #0x1c0
000000000033943c	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
0000000000339440	ldr	x8, [x0]
0000000000339444	ldur	x8, [x8, #-0x18]
0000000000339448	add	x8, x0, x8
000000000033944c	ldrb	w8, [x8, #0x20]
0000000000339450	mov	w9, #0x5
0000000000339454	tst	w8, w9
0000000000339458	b.ne	0x339af8
000000000033945c	ldrsb	w8, [sp, #0x21f]
0000000000339460	ldr	x9, [sp, #0x208]
0000000000339464	cmp	w8, #0x0
0000000000339468	add	x8, sp, #0x208
000000000033946c	csel	x1, x9, x8, lt
0000000000339470	add	x0, sp, #0x30
0000000000339474	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000339478	add	x0, sp, #0xe8
000000000033947c	add	x1, sp, #0x30
0000000000339480	mov	x2, #0x0
0000000000339484	mov	w3, #0x2
0000000000339488	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
000000000033948c	ldrsb	w8, [sp, #0x47]
0000000000339490	tbz	w8, #0x1f, 0x33949c
0000000000339494	ldr	x0, [sp, #0x30]
0000000000339498	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033949c	stp	xzr, xzr, [sp, #0xd0]
00000000003394a0	str	xzr, [sp, #0xe0]
00000000003394a4	add	x0, sp, #0x30
00000000003394a8	adrp	x1, 1511 ; 0x920000
00000000003394ac	add	x1, x1, #0x649 ; literal pool for: "|"
00000000003394b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003394b4	add	x0, sp, #0xe8
00000000003394b8	add	x1, sp, #0x30
00000000003394bc	bl	__ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003394c0	ldrsb	w8, [sp, #0x47]
00000000003394c4	tbz	w8, #0x1f, 0x3394d0
00000000003394c8	ldr	x0, [sp, #0x30]
00000000003394cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003394d0	mov	x20, #0x0
00000000003394d4	str	x20, [sp, #0x18]
00000000003394d8	add	x0, sp, #0xe8
00000000003394dc	add	x1, sp, #0xd0
00000000003394e0	mov	x2, #0x0
00000000003394e4	mov	x3, #0x0
00000000003394e8	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000003394ec	cbz	w0, 0x339adc
00000000003394f0	ldrsb	w19, [sp, #0x207]
00000000003394f4	tbnz	w19, #0x1f, 0x339508
00000000003394f8	cmp	w19, #0x4
00000000003394fc	b.ne	0x339524
0000000000339500	add	x8, sp, #0x1f0
0000000000339504	b	0x339518
0000000000339508	ldr	x8, [sp, #0x1f8]
000000000033950c	cmp	x8, #0x4
0000000000339510	b.ne	0x339524
0000000000339514	ldr	x8, [sp, #0x1f0]
0000000000339518	ldr	w8, [x8]
000000000033951c	cmp	w8, w28
0000000000339520	b.eq	0x339544
0000000000339524	ldrsb	w8, [sp, #0xe7]
0000000000339528	ldr	x9, [sp, #0xd0]
000000000033952c	cmp	w8, #0x0
0000000000339530	csel	x8, x9, x21, lt
0000000000339534	ldrb	w8, [x8]
0000000000339538	cmp	w8, #0x23
000000000033953c	b.eq	0x3394d8
0000000000339540	b	0x33998c
0000000000339544	ldrsb	w8, [sp, #0x1ef]
0000000000339548	tbnz	w8, #0x1f, 0x33955c
000000000033954c	cmp	w8, #0x4
0000000000339550	b.ne	0x339578
0000000000339554	add	x8, sp, #0x1d8
0000000000339558	b	0x33956c
000000000033955c	ldr	x8, [sp, #0x1e0]
0000000000339560	cmp	x8, #0x4
0000000000339564	b.ne	0x339578
0000000000339568	ldr	x8, [sp, #0x1d8]
000000000033956c	ldr	w8, [x8]
0000000000339570	cmp	w8, w28
0000000000339574	b.eq	0x3396b8
0000000000339578	ldrsb	w8, [sp, #0x21f]
000000000033957c	tbnz	w8, #0x1f, 0x339598
0000000000339580	add	x8, sp, #0x109
0000000000339584	ldur	q0, [x8, #0xff]
0000000000339588	str	q0, [sp, #0x90]
000000000033958c	ldr	x8, [sp, #0x218]
0000000000339590	str	x8, [sp, #0xa0]
0000000000339594	b	0x3395a8
0000000000339598	ldr	x1, [sp, #0x208]
000000000033959c	ldr	x2, [sp, #0x210]
00000000003395a0	add	x0, sp, #0x90
00000000003395a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003395a8	add	x8, sp, #0xb0
00000000003395ac	add	x0, sp, #0x90
00000000003395b0	bl	__ZN12_GLOBAL__N_122ReplacePlaceholderTagsENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003395b4	ldrsb	w8, [sp, #0xa7]
00000000003395b8	tbz	w8, #0x1f, 0x3395c4
00000000003395bc	ldr	x0, [sp, #0x90]
00000000003395c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003395c4	ldrsb	w8, [sp, #0x1d7]
00000000003395c8	tbnz	w8, #0x1f, 0x3395e0
00000000003395cc	ldr	q0, [sp, #0x1c0]
00000000003395d0	str	q0, [sp, #0x60]
00000000003395d4	ldr	x8, [sp, #0x1d0]
00000000003395d8	str	x8, [sp, #0x70]
00000000003395dc	b	0x3395ec
00000000003395e0	ldp	x1, x2, [sp, #0x1c0]
00000000003395e4	add	x0, sp, #0x60
00000000003395e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003395ec	add	x8, sp, #0x78
00000000003395f0	add	x0, sp, #0x60
00000000003395f4	bl	__ZN12_GLOBAL__N_122ReplacePlaceholderTagsENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003395f8	ldrsb	w8, [sp, #0x77]
00000000003395fc	tbz	w8, #0x1f, 0x339608
0000000000339600	ldr	x0, [sp, #0x60]
0000000000339604	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000339608	add	x0, sp, #0x30
000000000033960c	add	x1, sp, #0xb0
0000000000339610	add	x2, sp, #0x78
0000000000339614	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006IRS6_SA_LPv0EEEOT_OT0_
0000000000339618	add	x1, sp, #0x30
000000000033961c	add	x2, sp, #0x30
0000000000339620	ldr	x0, [sp, #0x28]
0000000000339624	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000339628	ldrsb	w8, [sp, #0x5f]
000000000033962c	tbz	w8, #0x1f, 0x339638
0000000000339630	ldr	x0, [sp, #0x48]
0000000000339634	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000339638	ldrsb	w8, [sp, #0x47]
000000000033963c	tbz	w8, #0x1f, 0x339648
0000000000339640	ldr	x0, [sp, #0x30]
0000000000339644	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000339648	ldrsb	w8, [sp, #0xc7]
000000000033964c	and	x26, x8, #0xff
0000000000339650	cmp	w8, #0x0
0000000000339654	cset	w27, lt
0000000000339658	ldp	x22, x20, [sp, #0xb0]
000000000033965c	csel	x25, x20, x26, lt
0000000000339660	add	x8, sp, #0xb0
0000000000339664	csel	x19, x22, x8, lt
0000000000339668	cmp	x25, #0x3
000000000033966c	b.lt	0x339964
0000000000339670	add	x23, x19, x25
0000000000339674	mov	x8, x25
0000000000339678	mov	x0, x19
000000000033967c	sub	x2, x8, #0x2
0000000000339680	mov	w1, #0x5c
0000000000339684	bl	0x889670 ; symbol stub for: _memchr
0000000000339688	cbz	x0, 0x339964
000000000033968c	ldrh	w8, [x0]
0000000000339690	eor	w8, w8, w24
0000000000339694	ldrb	w9, [x0, #0x2]
0000000000339698	eor	w9, w9, #0x78
000000000033969c	orr	w8, w8, w9
00000000003396a0	cbz	w8, 0x3396fc
00000000003396a4	add	x0, x0, #0x1
00000000003396a8	sub	x8, x23, x0
00000000003396ac	cmp	x8, #0x3
00000000003396b0	b.ge	0x33967c
00000000003396b4	b	0x339964
00000000003396b8	add	x0, sp, #0x30
00000000003396bc	add	x1, sp, #0x208
00000000003396c0	add	x2, sp, #0x1c0
00000000003396c4	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006IRS6_SA_LPv0EEEOT_OT0_
00000000003396c8	add	x1, sp, #0x30
00000000003396cc	add	x2, sp, #0x30
; ... (truncated 523 instructions)
```

### `Lexicon::DumpToBinaryFile(char const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&) const`

- **符号原名**：`__ZNK7Lexicon16DumpToBinaryFileEPKcRKNSt3__13mapINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES9_NS2_4lessIS9_EENS7_INS2_4pairIKS9_S9_EEEEEESI_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：730 行

```asm
00000000007018f0	stp	x28, x27, [sp, #-0x60]!
00000000007018f4	stp	x26, x25, [sp, #0x10]
00000000007018f8	stp	x24, x23, [sp, #0x20]
00000000007018fc	stp	x22, x21, [sp, #0x30]
0000000000701900	stp	x20, x19, [sp, #0x40]
0000000000701904	stp	x29, x30, [sp, #0x50]
0000000000701908	add	x29, sp, #0x50
000000000070190c	sub	sp, sp, #0x280
0000000000701910	adrp	x8, 675 ; 0x9a4000
0000000000701914	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000701918	ldr	x8, [x8]
000000000070191c	stur	x8, [x29, #-0x60]
0000000000701920	cbz	x1, 0x7022e0
0000000000701924	mov	x20, x3
0000000000701928	mov	x19, x2
000000000070192c	mov	x21, x0
0000000000701930	add	x0, sp, #0x38
0000000000701934	mov	w2, #0x4
0000000000701938	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEC1EPKcj
000000000070193c	ldr	x8, [sp, #0xb8]
0000000000701940	cbz	x8, 0x702344
0000000000701944	ldr	x1, [x21, #0x250]
0000000000701948	add	x0, sp, #0x38
000000000070194c	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000701950	adrp	x1, 532 ; 0x915000
0000000000701954	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000701958	mov	w2, #0x1
000000000070195c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000701960	stp	x20, x19, [sp]
0000000000701964	ldr	x19, [x21, #0x240]
0000000000701968	add	x8, x21, #0x248
000000000070196c	str	x8, [sp, #0x10]
0000000000701970	cmp	x19, x8
0000000000701974	b.eq	0x702120
0000000000701978	ldr	x25, [x19, #0x38]
000000000070197c	add	x1, x25, #0x18
0000000000701980	add	x0, sp, #0x38
0000000000701984	bl	__ZL8ns_WriteRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEE
0000000000701988	ldrsb	w1, [x25, #0x30]
000000000070198c	add	x0, sp, #0x38
0000000000701990	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701994	ldrsb	w1, [x25, #0x34]
0000000000701998	add	x0, sp, #0x38
000000000070199c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000007019a0	ldr	w8, [x25, #0x40]
00000000007019a4	neg	w9, w8
00000000007019a8	orr	w9, w9, #0x800
00000000007019ac	cmp	w8, #0x0
00000000007019b0	csel	w20, w9, w8, lt
00000000007019b4	sxtb	w1, w20
00000000007019b8	add	x0, sp, #0x38
00000000007019bc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000007019c0	sbfx	w1, w20, #8, #8
00000000007019c4	add	x0, sp, #0x38
00000000007019c8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000007019cc	ldrb	w23, [x25, #0x368]
00000000007019d0	ldrb	w22, [x25, #0x369]
00000000007019d4	ldrb	w21, [x25, #0x36a]
00000000007019d8	ldrb	w20, [x25, #0x36b]
00000000007019dc	ldrb	w8, [x25, #0x178]
00000000007019e0	add	w9, w22, w23
00000000007019e4	add	w9, w9, w21
00000000007019e8	add	w9, w9, w20
00000000007019ec	add	w8, w9, w8
00000000007019f0	sxtb	w1, w8
00000000007019f4	add	x0, sp, #0x38
00000000007019f8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000007019fc	ldr	x26, [x25, #0x168]
0000000000701a00	add	x24, x25, #0x170
0000000000701a04	cmp	x26, x24
0000000000701a08	b.eq	0x701a5c
0000000000701a0c	add	x1, x26, #0x20
0000000000701a10	add	x0, sp, #0x38
0000000000701a14	bl	__ZL8ns_WriteRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEE
0000000000701a18	ldrsb	w1, [x26, #0x38]
0000000000701a1c	add	x0, sp, #0x38
0000000000701a20	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701a24	ldr	x9, [x26, #0x8]
0000000000701a28	cbz	x9, 0x701a3c
0000000000701a2c	mov	x8, x9
0000000000701a30	ldr	x9, [x9]
0000000000701a34	cbnz	x9, 0x701a2c
0000000000701a38	b	0x701a50
0000000000701a3c	ldr	x8, [x26, #0x10]
0000000000701a40	ldr	x9, [x8]
0000000000701a44	cmp	x9, x26
0000000000701a48	mov	x26, x8
0000000000701a4c	b.ne	0x701a3c
0000000000701a50	mov	x26, x8
0000000000701a54	cmp	x8, x24
0000000000701a58	b.ne	0x701a0c
0000000000701a5c	cbz	w23, 0x701a98
0000000000701a60	add	x0, sp, #0x20
0000000000701a64	adrp	x1, 537 ; 0x91a000
0000000000701a68	add	x1, x1, #0x650 ; literal pool for: "~"
0000000000701a6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000701a70	add	x0, sp, #0x38
0000000000701a74	add	x1, sp, #0x20
0000000000701a78	bl	__ZL8ns_WriteRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEE
0000000000701a7c	ldrsb	w8, [sp, #0x37]
0000000000701a80	tbz	w8, #0x1f, 0x701a8c
0000000000701a84	ldr	x0, [sp, #0x20]
0000000000701a88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000701a8c	add	x0, sp, #0x38
0000000000701a90	mov	w1, #0x0
0000000000701a94	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701a98	cbz	w22, 0x701ad4
0000000000701a9c	add	x0, sp, #0x20
0000000000701aa0	adrp	x1, 537 ; 0x91a000
0000000000701aa4	add	x1, x1, #0x5f3 ; literal pool for: "="
0000000000701aa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000701aac	add	x0, sp, #0x38
0000000000701ab0	add	x1, sp, #0x20
0000000000701ab4	bl	__ZL8ns_WriteRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEE
0000000000701ab8	ldrsb	w8, [sp, #0x37]
0000000000701abc	tbz	w8, #0x1f, 0x701ac8
0000000000701ac0	ldr	x0, [sp, #0x20]
0000000000701ac4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000701ac8	add	x0, sp, #0x38
0000000000701acc	mov	w1, #0x0
0000000000701ad0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701ad4	cbz	w21, 0x701b10
0000000000701ad8	add	x0, sp, #0x20
0000000000701adc	adrp	x1, 548 ; 0x925000
0000000000701ae0	add	x1, x1, #0x5cf ; literal pool for: "Ane"
0000000000701ae4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000701ae8	add	x0, sp, #0x38
0000000000701aec	add	x1, sp, #0x20
0000000000701af0	bl	__ZL8ns_WriteRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEE
0000000000701af4	ldrsb	w8, [sp, #0x37]
0000000000701af8	tbz	w8, #0x1f, 0x701b04
0000000000701afc	ldr	x0, [sp, #0x20]
0000000000701b00	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000701b04	add	x0, sp, #0x38
0000000000701b08	mov	w1, #0x0
0000000000701b0c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701b10	cbz	w20, 0x701b4c
0000000000701b14	add	x0, sp, #0x20
0000000000701b18	adrp	x1, 548 ; 0x925000
0000000000701b1c	add	x1, x1, #0x5d3 ; literal pool for: "Ine"
0000000000701b20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000701b24	add	x0, sp, #0x38
0000000000701b28	add	x1, sp, #0x20
0000000000701b2c	bl	__ZL8ns_WriteRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEE
0000000000701b30	ldrsb	w8, [sp, #0x37]
0000000000701b34	tbz	w8, #0x1f, 0x701b40
0000000000701b38	ldr	x0, [sp, #0x20]
0000000000701b3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000701b40	add	x0, sp, #0x38
0000000000701b44	mov	w1, #0x0
0000000000701b48	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701b4c	add	x1, x25, #0x180
0000000000701b50	add	x0, sp, #0x38
0000000000701b54	bl	__ZL8ns_WriteRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEERK12BondOrderMap
0000000000701b58	add	x1, x25, #0x198
0000000000701b5c	add	x0, sp, #0x38
0000000000701b60	bl	__ZL8ns_WriteRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEERK12BondOrderMap
0000000000701b64	ldr	x8, [x25, #0x48]!
0000000000701b68	ldr	x8, [x8, #0x130]
0000000000701b6c	mov	x0, x25
0000000000701b70	blr	x8
0000000000701b74	mov	x27, x0
0000000000701b78	sxtb	w1, w0
0000000000701b7c	add	x0, sp, #0x38
0000000000701b80	str	w1, [sp, #0x1c]
0000000000701b84	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701b88	lsl	w8, w27, #24
0000000000701b8c	str	w8, [sp, #0x18]
0000000000701b90	cmp	w8, #0x1
0000000000701b94	b.lt	0x701c48
0000000000701b98	mov	w21, #0x0
0000000000701b9c	mov	w22, #0x0
0000000000701ba0	mov	w24, #0x0
0000000000701ba4	mov	w23, #0x0
0000000000701ba8	mov	w20, #0x0
0000000000701bac	mov	w27, #0x0
0000000000701bb0	ldr	w8, [sp, #0x1c]
0000000000701bb4	cmp	w8, #0x1
0000000000701bb8	csinc	w26, w8, wzr, gt
0000000000701bbc	ldr	x8, [x25]
0000000000701bc0	ldr	x8, [x8, #0x198]
0000000000701bc4	mov	x0, x25
0000000000701bc8	mov	x1, x27
0000000000701bcc	blr	x8
0000000000701bd0	mov	x28, x0
0000000000701bd4	cbz	x0, 0x701c24
0000000000701bd8	ldrsb	w1, [x28, #0x14]
0000000000701bdc	add	x0, sp, #0x38
0000000000701be0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701be4	ldp	w8, w9, [x28, #0x30]
0000000000701be8	cmp	w8, #0x0
0000000000701bec	cinc	w21, w21, ne
0000000000701bf0	ldrh	w8, [x28, #0x38]
0000000000701bf4	cmp	w8, #0x0
0000000000701bf8	cinc	w22, w22, ne
0000000000701bfc	ldr	w8, [x28, #0x48]
0000000000701c00	ubfx	w8, w8, #11, #3
0000000000701c04	sub	w8, w8, #0x1
0000000000701c08	cmp	w8, #0x2
0000000000701c0c	cinc	w24, w24, lo
0000000000701c10	cmp	w9, #0x0
0000000000701c14	cinc	w23, w23, ne
0000000000701c18	ldr	w8, [x28, #0x3c]
0000000000701c1c	cmp	w8, #0x0
0000000000701c20	cinc	w20, w20, ne
0000000000701c24	add	w27, w27, #0x1
0000000000701c28	cmp	w26, w27
0000000000701c2c	b.ne	0x701bbc
0000000000701c30	neg	w8, w21
0000000000701c34	orr	w8, w8, #0x800
0000000000701c38	cmp	w21, #0x0
0000000000701c3c	csel	w21, w8, w21, lt
0000000000701c40	cset	w27, ne
0000000000701c44	b	0x701c60
0000000000701c48	mov	w27, #0x0
0000000000701c4c	mov	w22, #0x0
0000000000701c50	mov	w24, #0x0
0000000000701c54	mov	w23, #0x0
0000000000701c58	mov	w20, #0x0
0000000000701c5c	mov	w21, #0x0
0000000000701c60	sxtb	w1, w21
0000000000701c64	add	x0, sp, #0x38
0000000000701c68	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701c6c	sbfx	w1, w21, #8, #8
0000000000701c70	add	x0, sp, #0x38
0000000000701c74	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701c78	neg	w8, w22
0000000000701c7c	orr	w8, w8, #0x800
0000000000701c80	cmp	w22, #0x0
0000000000701c84	csel	w21, w8, w22, lt
0000000000701c88	sxtb	w1, w21
0000000000701c8c	add	x0, sp, #0x38
0000000000701c90	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701c94	sbfx	w1, w21, #8, #8
0000000000701c98	add	x0, sp, #0x38
0000000000701c9c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701ca0	neg	w8, w24
0000000000701ca4	orr	w8, w8, #0x800
0000000000701ca8	cmp	w24, #0x0
0000000000701cac	csel	w21, w8, w24, lt
0000000000701cb0	sxtb	w1, w21
0000000000701cb4	add	x0, sp, #0x38
0000000000701cb8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701cbc	sbfx	w1, w21, #8, #8
0000000000701cc0	add	x0, sp, #0x38
0000000000701cc4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000701cc8	neg	w8, w23
0000000000701ccc	orr	w8, w8, #0x800
0000000000701cd0	cmp	w23, #0x0
0000000000701cd4	csel	w21, w8, w23, lt
; ... (truncated 480 instructions)
```

### `Lexicon::LoadFromBinaryFile(char const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&)`

- **符号原名**：`__ZN7Lexicon18LoadFromBinaryFileEPKcRNSt3__13mapINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES9_NS2_4lessIS9_EENS7_INS2_4pairIKS9_S9_EEEEEESH_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：350 行

```asm
0000000000702608	sub	sp, sp, #0xd0
000000000070260c	stp	x28, x27, [sp, #0x70]
0000000000702610	stp	x26, x25, [sp, #0x80]
0000000000702614	stp	x24, x23, [sp, #0x90]
0000000000702618	stp	x22, x21, [sp, #0xa0]
000000000070261c	stp	x20, x19, [sp, #0xb0]
0000000000702620	stp	x29, x30, [sp, #0xc0]
0000000000702624	add	x29, sp, #0xc0
0000000000702628	cbz	x0, 0x702950
000000000070262c	mov	x20, x2
0000000000702630	mov	x21, x1
0000000000702634	mov	x22, x0
0000000000702638	mov	x19, x8
000000000070263c	adrp	x27, 674 ; 0x9a4000
0000000000702640	ldr	x27, [x27, #0xa18] ; literal pool symbol address: __ZTVNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
0000000000702644	add	x26, x27, #0x40
0000000000702648	str	x26, [x8, #0x1a8]
000000000070264c	add	x23, x8, #0x10
0000000000702650	adrp	x25, 674 ; 0x9a4000
0000000000702654	ldr	x25, [x25, #0x9f8] ; literal pool symbol address: __ZTTNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
0000000000702658	ldp	x8, x9, [x25, #0x8]
000000000070265c	str	x8, [x19]
0000000000702660	ldur	x8, [x8, #-0x18]
0000000000702664	str	x9, [x19, x8]
0000000000702668	str	xzr, [x19, #0x8]
000000000070266c	ldr	x8, [x19]
0000000000702670	ldur	x8, [x8, #-0x18]
0000000000702674	add	x24, x19, x8
0000000000702678	mov	x0, x24
000000000070267c	mov	x1, x23
0000000000702680	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
0000000000702684	str	xzr, [x24, #0x88]
0000000000702688	mov	w8, #-0x1
000000000070268c	str	w8, [x24, #0x90]
0000000000702690	add	x8, x27, #0x18
0000000000702694	str	x8, [x19]
0000000000702698	str	x26, [x19, #0x1a8]
000000000070269c	mov	x0, x23
00000000007026a0	bl	0x888de8 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEEC1Ev
00000000007026a4	add	x8, x19, #0x248
00000000007026a8	str	xzr, [x19, #0x250]
00000000007026ac	str	xzr, [x19, #0x248]
00000000007026b0	str	x8, [x19, #0x240]
00000000007026b4	mov	x0, x19
00000000007026b8	mov	x1, x22
00000000007026bc	mov	w2, #0x4
00000000007026c0	bl	0x889004 ; symbol stub for: __ZNSt3__114basic_ifstreamIcNS_11char_traitsIcEEE4openEPKcj
00000000007026c4	ldr	x8, [x19]
00000000007026c8	ldur	x8, [x8, #-0x18]
00000000007026cc	add	x8, x19, x8
00000000007026d0	ldrb	w8, [x8, #0x20]
00000000007026d4	mov	w9, #0x5
00000000007026d8	tst	w8, w9
00000000007026dc	b.ne	0x7029b4
00000000007026e0	stur	wzr, [x29, #-0x54]
00000000007026e4	sub	x1, x29, #0x54
00000000007026e8	mov	x0, x19
00000000007026ec	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000007026f0	mov	x0, x19
00000000007026f4	mov	w1, #0x1
00000000007026f8	mov	w2, #-0x1
00000000007026fc	bl	0x888e54 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE6ignoreEli
0000000000702700	mov	w0, #0x370
0000000000702704	bl	0x889298 ; symbol stub for: __Znwm
0000000000702708	mov	x22, x0
000000000070270c	adrp	x1, 535 ; 0x919000
0000000000702710	add	x1, x1, #0x10e ; literal pool for: "name"
0000000000702714	add	x0, sp, #0x8
0000000000702718	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070271c	adrp	x1, 590 ; 0x950000
0000000000702720	add	x1, x1, #0x4ef ; literal pool for: "kTypeNotHandled"
0000000000702724	add	x0, sp, #0x50
0000000000702728	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070272c	adrp	x1, 590 ; 0x950000
0000000000702730	add	x1, x1, #0x4ff ; literal pool for: "kSubtypeUnknown"
0000000000702734	add	x0, sp, #0x38
0000000000702738	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070273c	add	x1, sp, #0x8
0000000000702740	add	x2, sp, #0x50
0000000000702744	add	x3, sp, #0x38
0000000000702748	mov	x0, x22
000000000070274c	bl	__ZN8nomTokenC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
0000000000702750	ldrsb	w8, [sp, #0x4f]
0000000000702754	tbz	w8, #0x1f, 0x702760
0000000000702758	ldr	x0, [sp, #0x38]
000000000070275c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000702760	ldrsb	w8, [sp, #0x67]
0000000000702764	tbz	w8, #0x1f, 0x702770
0000000000702768	ldr	x0, [sp, #0x50]
000000000070276c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000702770	ldrsb	w8, [sp, #0x1f]
0000000000702774	tbz	w8, #0x1f, 0x7027d0
0000000000702778	ldr	x0, [sp, #0x8]
000000000070277c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000702780	b	0x7027d0
0000000000702784	mov	w0, #0x370
0000000000702788	bl	0x889298 ; symbol stub for: __Znwm
000000000070278c	mov	x23, x0
0000000000702790	mov	x1, x22
0000000000702794	bl	__ZN8nomTokenC1ERKS_
0000000000702798	mov	x0, x19
000000000070279c	mov	x1, x23
00000000007027a0	mov	w2, #0x0
00000000007027a4	bl	__ZL7ns_ReadRNSt3__113basic_istreamIcNS_11char_traitsIcEEEER8nomTokenb
00000000007027a8	str	x23, [sp, #0x8]
00000000007027ac	add	x1, sp, #0x8
00000000007027b0	mov	x0, x19
00000000007027b4	bl	__ZN7Lexicon6InsertENSt3__110unique_ptrI8nomTokenNS0_14default_deleteIS2_EEEE
00000000007027b8	ldr	x0, [sp, #0x8]
00000000007027bc	str	xzr, [sp, #0x8]
00000000007027c0	cbz	x0, 0x7027d0
00000000007027c4	ldr	x8, [x0]
00000000007027c8	ldr	x8, [x8, #0x8]
00000000007027cc	blr	x8
00000000007027d0	ldur	w8, [x29, #-0x54]
00000000007027d4	sub	w9, w8, #0x1
00000000007027d8	stur	w9, [x29, #-0x54]
00000000007027dc	cbnz	w8, 0x702784
00000000007027e0	ldr	x8, [x22]
00000000007027e4	ldr	x8, [x8, #0x8]
00000000007027e8	mov	x0, x22
00000000007027ec	blr	x8
00000000007027f0	stur	wzr, [x29, #-0x54]
00000000007027f4	sub	x1, x29, #0x54
00000000007027f8	mov	x0, x19
00000000007027fc	bl	__ZL7ns_ReadRNSt3__113basic_istreamIcNS_11char_traitsIcEEEERi
0000000000702800	stp	xzr, xzr, [sp, #0x50]
0000000000702804	str	xzr, [sp, #0x60]
0000000000702808	stp	xzr, xzr, [sp, #0x38]
000000000070280c	str	xzr, [sp, #0x48]
0000000000702810	ldur	w8, [x29, #-0x54]
0000000000702814	cbz	w8, 0x702910
0000000000702818	mov	w22, #0x0
000000000070281c	mov	w23, #0x1
0000000000702820	mov	w24, #0x4944
0000000000702824	movk	w24, #0x4956, lsl #16
0000000000702828	mov	w25, #0x4449
000000000070282c	movk	w25, #0x5245, lsl #16
0000000000702830	sub	w26, w23, w8
0000000000702834	add	x1, sp, #0x50
0000000000702838	mov	x0, x19
000000000070283c	bl	__ZL7ns_ReadRNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEE
0000000000702840	add	x1, sp, #0x38
0000000000702844	mov	x0, x19
0000000000702848	bl	__ZL7ns_ReadRNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEE
000000000070284c	ldrsb	w8, [sp, #0x67]
0000000000702850	tbnz	w8, #0x1f, 0x702864
0000000000702854	cmp	w8, #0x7
0000000000702858	b.ne	0x70288c
000000000070285c	add	x8, sp, #0x50
0000000000702860	b	0x702874
0000000000702864	ldr	x8, [sp, #0x58]
0000000000702868	cmp	x8, #0x7
000000000070286c	b.ne	0x70288c
0000000000702870	ldr	x8, [sp, #0x50]
0000000000702874	ldr	w9, [x8]
0000000000702878	eor	w9, w9, w24
000000000070287c	ldur	w8, [x8, #0x3]
0000000000702880	eor	w8, w8, w25
0000000000702884	orr	w8, w9, w8
0000000000702888	cbz	w8, 0x702904
000000000070288c	cbz	w22, 0x7028b4
0000000000702890	add	x0, sp, #0x8
0000000000702894	add	x1, sp, #0x50
0000000000702898	add	x2, sp, #0x38
000000000070289c	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006IRS6_SA_LPv0EEEOT_OT0_
00000000007028a0	add	x1, sp, #0x8
00000000007028a4	add	x2, sp, #0x8
00000000007028a8	mov	x0, x21
00000000007028ac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000007028b0	b	0x7028d4
00000000007028b4	add	x0, sp, #0x8
00000000007028b8	add	x1, sp, #0x50
00000000007028bc	add	x2, sp, #0x38
00000000007028c0	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006IRS6_SA_LPv0EEEOT_OT0_
00000000007028c4	add	x1, sp, #0x8
00000000007028c8	add	x2, sp, #0x8
00000000007028cc	mov	x0, x20
00000000007028d0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000007028d4	ldrsb	w8, [sp, #0x37]
00000000007028d8	tbz	w8, #0x1f, 0x7028e4
00000000007028dc	ldr	x0, [sp, #0x20]
00000000007028e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007028e4	ldrsb	w8, [sp, #0x1f]
00000000007028e8	tbz	w8, #0x1f, 0x7028f4
00000000007028ec	ldr	x0, [sp, #0x8]
00000000007028f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007028f4	add	w26, w26, #0x1
00000000007028f8	cmp	w26, #0x1
00000000007028fc	b.ne	0x702834
0000000000702900	b	0x702910
0000000000702904	add	w22, w22, #0x1
0000000000702908	neg	w8, w26
000000000070290c	cbnz	w26, 0x702830
0000000000702910	ldrsb	w8, [sp, #0x4f]
0000000000702914	tbz	w8, #0x1f, 0x702920
0000000000702918	ldr	x0, [sp, #0x38]
000000000070291c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000702920	ldrsb	w8, [sp, #0x67]
0000000000702924	tbz	w8, #0x1f, 0x702930
0000000000702928	ldr	x0, [sp, #0x50]
000000000070292c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000702930	ldp	x29, x30, [sp, #0xc0]
0000000000702934	ldp	x20, x19, [sp, #0xb0]
0000000000702938	ldp	x22, x21, [sp, #0xa0]
000000000070293c	ldp	x24, x23, [sp, #0x90]
0000000000702940	ldp	x26, x25, [sp, #0x80]
0000000000702944	ldp	x28, x27, [sp, #0x70]
0000000000702948	add	sp, sp, #0xd0
000000000070294c	ret
0000000000702950	mov	w0, #0x20
0000000000702954	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000702958	mov	x19, x0
000000000070295c	adrp	x1, 590 ; 0x950000
0000000000702960	add	x1, x1, #0x4de ; literal pool for: "filename"
0000000000702964	add	x0, sp, #0x8
0000000000702968	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070296c	adrp	x1, 590 ; 0x950000
0000000000702970	add	x1, x1, #0x447 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibNameToStructure/src/NameToStruct/ns_io.cpp"
0000000000702974	add	x0, sp, #0x50
0000000000702978	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070297c	mov	w21, #0x1
0000000000702980	add	x1, sp, #0x8
0000000000702984	add	x2, sp, #0x50
0000000000702988	mov	x0, x19
000000000070298c	mov	w3, #0x275
0000000000702990	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000702994	mov	w21, #0x0
0000000000702998	adrp	x1, 703 ; 0x9c1000
000000000070299c	add	x1, x1, #0x48
00000000007029a0	adrp	x2, -1485 ; 0x135000
00000000007029a4	add	x2, x2, #0x1c0
00000000007029a8	mov	x0, x19
00000000007029ac	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000007029b0	b	0x7029e4
00000000007029b4	mov	w0, #0x10
00000000007029b8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000007029bc	mov	x21, x0
00000000007029c0	adrp	x1, 547 ; 0x925000
00000000007029c4	add	x1, x1, #0x5dc ; literal pool for: "Failed to load the lexicon from the provided file"
00000000007029c8	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000007029cc	adrp	x1, 674 ; 0x9a4000
00000000007029d0	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000007029d4	adrp	x2, 674 ; 0x9a4000
00000000007029d8	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000007029dc	mov	x0, x21
00000000007029e0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000007029e4	brk	#0x1
00000000007029e8	mov	x20, x0
00000000007029ec	ldrsb	w8, [sp, #0x67]
; ... (truncated 100 instructions)
```

### `Lexicon::LookForNextLigand(nomToken const*)`

- **符号原名**：`__ZN7Lexicon17LookForNextLigandEPK8nomToken`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
00000000004bc350	sub	sp, sp, #0x70
00000000004bc354	stp	x22, x21, [sp, #0x40]
00000000004bc358	stp	x20, x19, [sp, #0x50]
00000000004bc35c	stp	x29, x30, [sp, #0x60]
00000000004bc360	add	x29, sp, #0x60
00000000004bc364	mov	x21, #0x0
00000000004bc368	cbz	x1, 0x4bc4e4
00000000004bc36c	mov	x19, x0
00000000004bc370	ldr	x8, [x0, #0x250]
00000000004bc374	cbz	x8, 0x4bc4e4
00000000004bc378	mov	x20, x1
00000000004bc37c	add	x21, x19, #0x240
00000000004bc380	ldrsb	w8, [x1, #0x2f]
00000000004bc384	tbnz	w8, #0x1f, 0x4bc3a0
00000000004bc388	add	x8, x20, #0x18
00000000004bc38c	ldr	q0, [x8]
00000000004bc390	str	q0, [sp, #0x20]
00000000004bc394	ldr	x8, [x8, #0x10]
00000000004bc398	str	x8, [sp, #0x30]
00000000004bc39c	b	0x4bc3ac
00000000004bc3a0	ldp	x1, x2, [x20, #0x18]
00000000004bc3a4	add	x0, sp, #0x20
00000000004bc3a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004bc3ac	add	x1, sp, #0x20
00000000004bc3b0	mov	x0, x21
00000000004bc3b4	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrI8nomTokenNS_14default_deleteIS9_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE13__count_multiIS7_EEmRKT_
00000000004bc3b8	cmp	x0, #0x1
00000000004bc3bc	b.hi	0x4bc43c
00000000004bc3c0	ldrsb	w8, [sp, #0x37]
00000000004bc3c4	tbnz	w8, #0x1f, 0x4bc3dc
00000000004bc3c8	and	x8, x8, #0xff
00000000004bc3cc	cbz	w8, 0x4bc4d0
00000000004bc3d0	sub	x3, x8, #0x1
00000000004bc3d4	add	x8, sp, #0x20
00000000004bc3d8	b	0x4bc3ec
00000000004bc3dc	ldr	x8, [sp, #0x28]
00000000004bc3e0	cbz	x8, 0x4bc4d0
00000000004bc3e4	sub	x3, x8, #0x1
00000000004bc3e8	ldr	x8, [sp, #0x20]
00000000004bc3ec	ldrb	w8, [x8, x3]
00000000004bc3f0	cmp	w8, #0x65
00000000004bc3f4	b.ne	0x4bc4d0
00000000004bc3f8	add	x0, sp, #0x8
00000000004bc3fc	add	x1, sp, #0x20
00000000004bc400	sub	x4, x29, #0x28
00000000004bc404	mov	x2, #0x0
00000000004bc408	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000004bc40c	ldrsb	w8, [sp, #0x37]
00000000004bc410	tbz	w8, #0x1f, 0x4bc41c
00000000004bc414	ldr	x0, [sp, #0x20]
00000000004bc418	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004bc41c	ldur	q0, [sp, #0x8]
00000000004bc420	str	q0, [sp, #0x20]
00000000004bc424	ldr	x8, [sp, #0x18]
00000000004bc428	str	x8, [sp, #0x30]
00000000004bc42c	add	x1, sp, #0x20
00000000004bc430	mov	x0, x21
00000000004bc434	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrI8nomTokenNS_14default_deleteIS9_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE13__count_multiIS7_EEmRKT_
00000000004bc438	cbz	x0, 0x4bc4d0
00000000004bc43c	add	x1, sp, #0x20
00000000004bc440	mov	x0, x21
00000000004bc444	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrI8nomTokenNS_14default_deleteIS9_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE19__equal_range_multiIS7_EENS_4pairINS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEESR_EERKT_
00000000004bc448	cmp	x0, x1
00000000004bc44c	b.eq	0x4bc4d0
00000000004bc450	mov	x21, #0x0
00000000004bc454	ldr	w8, [x20, #0x30]
00000000004bc458	ldr	x9, [x0, #0x38]
00000000004bc45c	ldr	w10, [x9, #0x30]
00000000004bc460	cmp	w10, w8
00000000004bc464	b.ge	0x4bc47c
00000000004bc468	cbz	x21, 0x4bc478
00000000004bc46c	ldr	w11, [x21, #0x30]
00000000004bc470	cmp	w11, w10
00000000004bc474	b.ge	0x4bc47c
00000000004bc478	mov	x21, x9
00000000004bc47c	ldr	x10, [x0, #0x8]
00000000004bc480	cbz	x10, 0x4bc494
00000000004bc484	mov	x9, x10
00000000004bc488	ldr	x10, [x10]
00000000004bc48c	cbnz	x10, 0x4bc484
00000000004bc490	b	0x4bc4a8
00000000004bc494	ldr	x9, [x0, #0x10]
00000000004bc498	ldr	x10, [x9]
00000000004bc49c	cmp	x10, x0
00000000004bc4a0	mov	x0, x9
00000000004bc4a4	b.ne	0x4bc494
00000000004bc4a8	mov	x0, x9
00000000004bc4ac	cmp	x9, x1
00000000004bc4b0	b.ne	0x4bc458
00000000004bc4b4	cbz	x21, 0x4bc4d4
00000000004bc4b8	ldrb	w8, [x21, #0x1d0]
00000000004bc4bc	cbnz	w8, 0x4bc4d4
00000000004bc4c0	mov	x0, x19
00000000004bc4c4	mov	x1, x21
00000000004bc4c8	bl	__ZN7Lexicon18LoadSingleMoleculeER8nomToken
00000000004bc4cc	b	0x4bc4d4
00000000004bc4d0	mov	x21, #0x0
00000000004bc4d4	ldrsb	w8, [sp, #0x37]
00000000004bc4d8	tbz	w8, #0x1f, 0x4bc4e4
00000000004bc4dc	ldr	x0, [sp, #0x20]
00000000004bc4e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004bc4e4	mov	x0, x21
00000000004bc4e8	ldp	x29, x30, [sp, #0x60]
00000000004bc4ec	ldp	x20, x19, [sp, #0x50]
00000000004bc4f0	ldp	x22, x21, [sp, #0x40]
00000000004bc4f4	add	sp, sp, #0x70
00000000004bc4f8	ret
00000000004bc4fc	b	0x4bc508
00000000004bc500	b	0x4bc508
00000000004bc504	b	0x4bc508
00000000004bc508	mov	x19, x0
00000000004bc50c	ldrsb	w8, [sp, #0x37]
00000000004bc510	tbz	w8, #0x1f, 0x4bc51c
00000000004bc514	ldr	x0, [sp, #0x20]
00000000004bc518	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004bc51c	mov	x0, x19
00000000004bc520	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Lexicon::LookForFirstLigand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7Lexicon18LookForFirstLigandERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
00000000004bc26c	stp	x20, x19, [sp, #-0x20]!
00000000004bc270	stp	x29, x30, [sp, #0x10]
00000000004bc274	add	x29, sp, #0x10
00000000004bc278	ldr	x8, [x0, #0x250]
00000000004bc27c	cbz	x8, 0x4bc33c
00000000004bc280	mov	x19, x0
00000000004bc284	add	x0, x0, #0x240
00000000004bc288	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrI8nomTokenNS_14default_deleteIS9_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE19__equal_range_multiIS7_EENS_4pairINS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEESR_EERKT_
00000000004bc28c	ldr	x20, [x0, #0x38]
00000000004bc290	ldr	x9, [x0, #0x8]
00000000004bc294	cbz	x9, 0x4bc2a8
00000000004bc298	mov	x8, x9
00000000004bc29c	ldr	x9, [x9]
00000000004bc2a0	cbnz	x9, 0x4bc298
00000000004bc2a4	b	0x4bc2bc
00000000004bc2a8	ldr	x8, [x0, #0x10]
00000000004bc2ac	ldr	x9, [x8]
00000000004bc2b0	cmp	x9, x0
00000000004bc2b4	mov	x0, x8
00000000004bc2b8	b.ne	0x4bc2a8
00000000004bc2bc	cmp	x8, x1
00000000004bc2c0	b.eq	0x4bc320
00000000004bc2c4	cbz	x20, 0x4bc2e0
00000000004bc2c8	ldr	w10, [x20, #0x30]
00000000004bc2cc	ldr	x9, [x8, #0x38]
00000000004bc2d0	ldr	w11, [x9, #0x30]
00000000004bc2d4	cmp	w10, w11
00000000004bc2d8	b.lt	0x4bc2e4
00000000004bc2dc	b	0x4bc2e8
00000000004bc2e0	ldr	x9, [x8, #0x38]
00000000004bc2e4	mov	x20, x9
00000000004bc2e8	ldr	x10, [x8, #0x8]
00000000004bc2ec	cbz	x10, 0x4bc300
00000000004bc2f0	mov	x9, x10
00000000004bc2f4	ldr	x10, [x10]
00000000004bc2f8	cbnz	x10, 0x4bc2f0
00000000004bc2fc	b	0x4bc314
00000000004bc300	ldr	x9, [x8, #0x10]
00000000004bc304	ldr	x10, [x9]
00000000004bc308	cmp	x10, x8
00000000004bc30c	mov	x8, x9
00000000004bc310	b.ne	0x4bc300
00000000004bc314	mov	x8, x9
00000000004bc318	cmp	x9, x1
00000000004bc31c	b.ne	0x4bc2c4
00000000004bc320	cbz	x20, 0x4bc340
00000000004bc324	ldrb	w8, [x20, #0x1d0]
00000000004bc328	cbnz	w8, 0x4bc340
00000000004bc32c	mov	x0, x19
00000000004bc330	mov	x1, x20
00000000004bc334	bl	__ZN7Lexicon18LoadSingleMoleculeER8nomToken
00000000004bc338	b	0x4bc340
00000000004bc33c	mov	x20, #0x0
00000000004bc340	mov	x0, x20
00000000004bc344	ldp	x29, x30, [sp, #0x10]
00000000004bc348	ldp	x20, x19, [sp], #0x20
00000000004bc34c	ret
```

### `Lexicon::Insert(std::__1::unique_ptr<nomToken, std::__1::default_delete<nomToken>>)`

- **符号原名**：`__ZN7Lexicon6InsertENSt3__110unique_ptrI8nomTokenNS0_14default_deleteIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
00000000004bcc58	sub	sp, sp, #0x40
00000000004bcc5c	stp	x20, x19, [sp, #0x20]
00000000004bcc60	stp	x29, x30, [sp, #0x30]
00000000004bcc64	add	x29, sp, #0x30
00000000004bcc68	mov	x20, x1
00000000004bcc6c	add	x19, x0, #0x240
00000000004bcc70	ldr	x8, [x1]
00000000004bcc74	ldrsb	w9, [x8, #0x2f]
00000000004bcc78	tbnz	w9, #0x1f, 0x4bcc94
00000000004bcc7c	add	x9, x8, #0x18
00000000004bcc80	ldr	q0, [x9]
00000000004bcc84	str	q0, [sp]
00000000004bcc88	ldr	x9, [x9, #0x10]
00000000004bcc8c	str	x9, [sp, #0x10]
00000000004bcc90	b	0x4bcca4
00000000004bcc94	ldp	x1, x2, [x8, #0x18]
00000000004bcc98	mov	x0, sp
00000000004bcc9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004bcca0	ldr	x8, [x20]
00000000004bcca4	str	xzr, [x20]
00000000004bcca8	str	x8, [sp, #0x18]
00000000004bccac	mov	x1, sp
00000000004bccb0	mov	x0, x19
00000000004bccb4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrI8nomTokenNS_14default_deleteIS9_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE15__emplace_multiIJNS_4pairIKS7_SC_EEEEENS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEDpOT_
00000000004bccb8	ldr	x0, [sp, #0x18]
00000000004bccbc	str	xzr, [sp, #0x18]
00000000004bccc0	cbz	x0, 0x4bccd0
00000000004bccc4	ldr	x8, [x0]
00000000004bccc8	ldr	x8, [x8, #0x8]
00000000004bcccc	blr	x8
00000000004bccd0	ldrsb	w8, [sp, #0x17]
00000000004bccd4	tbz	w8, #0x1f, 0x4bcce0
00000000004bccd8	ldr	x0, [sp]
00000000004bccdc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004bcce0	ldp	x29, x30, [sp, #0x30]
00000000004bcce4	ldp	x20, x19, [sp, #0x20]
00000000004bcce8	add	sp, sp, #0x40
00000000004bccec	ret
00000000004bccf0	mov	x19, x0
00000000004bccf4	ldr	x0, [sp, #0x18]
00000000004bccf8	str	xzr, [sp, #0x18]
00000000004bccfc	cbz	x0, 0x4bcd0c
00000000004bcd00	ldr	x8, [x0]
00000000004bcd04	ldr	x8, [x8, #0x8]
00000000004bcd08	blr	x8
00000000004bcd0c	mov	x0, sp
00000000004bcd10	bl	__ZN7Lexicon6InsertENSt3__110unique_ptrI8nomTokenNS0_14default_deleteIS2_EEEE.cold.1
00000000004bcd14	mov	x0, x19
00000000004bcd18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Lexicon::LoadSingleMolecule(nomToken&)`

- **符号原名**：`__ZN7Lexicon18LoadSingleMoleculeER8nomToken`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000702b80	sub	sp, sp, #0xb0
0000000000702b84	stp	x20, x19, [sp, #0x90]
0000000000702b88	stp	x29, x30, [sp, #0xa0]
0000000000702b8c	add	x29, sp, #0xa0
0000000000702b90	mov	x19, x1
0000000000702b94	mov	x20, x0
0000000000702b98	adrp	x8, 674 ; 0x9a4000
0000000000702b9c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000702ba0	ldr	x8, [x8]
0000000000702ba4	stur	x8, [x29, #-0x18]
0000000000702ba8	add	x8, x1, #0x1d8
0000000000702bac	ldp	q0, q1, [x8, #0x60]
0000000000702bb0	stp	q0, q1, [sp, #0x60]
0000000000702bb4	ldr	x9, [x1, #0x258]
0000000000702bb8	str	x9, [sp, #0x80]
0000000000702bbc	ldp	q0, q1, [x8, #0x20]
0000000000702bc0	stp	q0, q1, [sp, #0x20]
0000000000702bc4	ldp	q1, q0, [x8, #0x40]
0000000000702bc8	stp	q1, q0, [sp, #0x40]
0000000000702bcc	ldp	q1, q0, [x8]
0000000000702bd0	stp	q1, q0, [sp]
0000000000702bd4	mov	x1, sp
0000000000702bd8	bl	0x888e24 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgENS_4fposI11__mbstate_tEE
0000000000702bdc	mov	x0, x20
0000000000702be0	mov	x1, x19
0000000000702be4	mov	w2, #0x1
0000000000702be8	bl	__ZL7ns_ReadRNSt3__113basic_istreamIcNS_11char_traitsIcEEEER8nomTokenb
0000000000702bec	ldrb	w8, [x19, #0x1d0]
0000000000702bf0	cbz	w8, 0x702bfc
0000000000702bf4	mov	x0, x19
0000000000702bf8	bl	__ZL15AdjustRootAtomsP8nomToken
0000000000702bfc	ldur	x8, [x29, #-0x18]
0000000000702c00	adrp	x9, 674 ; 0x9a4000
0000000000702c04	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000702c08	ldr	x9, [x9]
0000000000702c0c	cmp	x9, x8
0000000000702c10	b.ne	0x702c24
0000000000702c14	ldp	x29, x30, [sp, #0xa0]
0000000000702c18	ldp	x20, x19, [sp, #0x90]
0000000000702c1c	add	sp, sp, #0xb0
0000000000702c20	ret
0000000000702c24	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `Lexicon::~Lexicon()`

- **符号原名**：`__ZN7LexiconD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000339efc	stp	x20, x19, [sp, #-0x20]!
0000000000339f00	stp	x29, x30, [sp, #0x10]
0000000000339f04	add	x29, sp, #0x10
0000000000339f08	mov	x19, x0
0000000000339f0c	add	x0, x0, #0x240
0000000000339f10	ldr	x1, [x19, #0x248]
0000000000339f14	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrI8nomTokenNS_14default_deleteIS9_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
0000000000339f18	adrp	x20, 1643 ; 0x9a4000
0000000000339f1c	ldr	x20, [x20, #0x9f8] ; literal pool symbol address: __ZTTNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
0000000000339f20	ldr	x8, [x20]
0000000000339f24	str	x8, [x19]
0000000000339f28	ldr	x9, [x20, #0x18]
0000000000339f2c	ldur	x8, [x8, #-0x18]
0000000000339f30	str	x9, [x19, x8]
0000000000339f34	add	x0, x19, #0x10
0000000000339f38	bl	0x888df4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
0000000000339f3c	add	x1, x20, #0x8
0000000000339f40	mov	x0, x19
0000000000339f44	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
0000000000339f48	add	x0, x19, #0x1a8
0000000000339f4c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000339f50	mov	x0, x19
0000000000339f54	ldp	x29, x30, [sp, #0x10]
0000000000339f58	ldp	x20, x19, [sp], #0x20
0000000000339f5c	ret
```

### `Lexicon::Contains(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK7Lexicon8ContainsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000004bcd1c	stp	x20, x19, [sp, #-0x20]!
00000000004bcd20	stp	x29, x30, [sp, #0x10]
00000000004bcd24	add	x29, sp, #0x10
00000000004bcd28	mov	x19, x0
00000000004bcd2c	add	x0, x0, #0x240
00000000004bcd30	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrI8nomTokenNS_14default_deleteIS9_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE4findIS7_EENS_21__tree_const_iteratorISD_PNS_11__tree_nodeISD_PvEElEERKT_
00000000004bcd34	add	x8, x19, #0x248
00000000004bcd38	cmp	x8, x0
00000000004bcd3c	cset	w0, ne
00000000004bcd40	ldp	x29, x30, [sp, #0x10]
00000000004bcd44	ldp	x20, x19, [sp], #0x20
00000000004bcd48	ret
```

### `Lexicon::Insert(std::__1::unique_ptr<nomToken, std::__1::default_delete<nomToken>>) (.cold.1)`

- **符号原名**：`__ZN7Lexicon6InsertENSt3__110unique_ptrI8nomTokenNS0_14default_deleteIS2_EEEE.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000008881cc	stp	x29, x30, [sp, #-0x10]!
00000000008881d0	mov	x29, sp
00000000008881d4	ldrsb	w8, [x0, #0x17]
00000000008881d8	tbz	w8, #0x1f, 0x8881e4
00000000008881dc	ldr	x0, [x0]
00000000008881e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000008881e4	ldp	x29, x30, [sp], #0x10
00000000008881e8	ret
```


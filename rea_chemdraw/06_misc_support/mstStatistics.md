# 类反汇编规范：`mstStatistics`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstStatistics::BitscreenSize(ScreenParameters const&)` | 41 | Complex |
| `mstStatistics::DumpStdDev(char const*, mstStatistics::Counters, mstStatistics::Counters, mstStatistics::Counters, double) const` | 97 | Complex |
| `mstStatistics::DumpLine_0(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*) const` | 145 | Complex |
| `mstStatistics::DumpLine(char const*, mstStatistics::Counters, mstStatistics::Counters, char const*) const` | 3 | Trivial/Inline |
| `mstStatistics::DumpLine_1(char const*, unsigned int, mstStatistics::Counters, char const*) const` | 45 | Complex |
| `mstStatistics::Dump() const` | 745 | Complex |
| `mstStatistics::mstStatistics(unsigned short)` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstStatistics::Dump() const`

- **符号原名**：`__ZNK13mstStatistics4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：745 行

```asm
00000000005edd0c	sub	sp, sp, #0x120
00000000005edd10	stp	d11, d10, [sp, #0xa0]
00000000005edd14	stp	d9, d8, [sp, #0xb0]
00000000005edd18	stp	x28, x27, [sp, #0xc0]
00000000005edd1c	stp	x26, x25, [sp, #0xd0]
00000000005edd20	stp	x24, x23, [sp, #0xe0]
00000000005edd24	stp	x22, x21, [sp, #0xf0]
00000000005edd28	stp	x20, x19, [sp, #0x100]
00000000005edd2c	stp	x29, x30, [sp, #0x110]
00000000005edd30	add	x29, sp, #0x110
00000000005edd34	mov	x19, x0
00000000005edd38	mov	w8, #0x1
00000000005edd3c	adrp	x20, 1027 ; 0x9f0000
00000000005edd40	str	w8, [x20, #0xb58]
00000000005edd44	ldr	x8, [x0]
00000000005edd48	ldr	w23, [x8]
00000000005edd4c	ldr	w24, [x8, #0x8]
00000000005edd50	adrp	x1, 826 ; 0x927000
00000000005edd54	add	x1, x1, #0x976 ; literal pool for: "%2d:"
00000000005edd58	add	x0, sp, #0x48
00000000005edd5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005edd60	adrp	x0, 1032 ; 0x9f5000
00000000005edd64	add	x0, x0, #0x968
00000000005edd68	add	x1, sp, #0x48
00000000005edd6c	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005edd70	ldr	w1, [x20, #0xb58]
00000000005edd74	add	w8, w1, #0x1
00000000005edd78	str	w8, [x20, #0xb58]
00000000005edd7c	adrp	x20, 1032 ; 0x9f5000
00000000005edd80	add	x20, x20, #0x968
00000000005edd84	mov	x0, x20
00000000005edd88	bl	__ZN8ccOutputlsEi
00000000005edd8c	adrp	x1, 839 ; 0x934000
00000000005edd90	add	x1, x1, #0x70 ; literal pool for: "       # Structures = "
00000000005edd94	bl	__ZN8ccOutputlsEPKc
00000000005edd98	ldr	x8, [x19]
00000000005edd9c	ldr	w1, [x8]
00000000005edda0	bl	__ZN8ccOutputlsEj
00000000005edda4	mov	x21, x0
00000000005edda8	ldr	w8, [x0, #0x74]
00000000005eddac	cbnz	w8, 0x5ede04
00000000005eddb0	ldr	x8, [x21, #0x78]!
00000000005eddb4	ldur	x8, [x8, #-0x18]
00000000005eddb8	add	x0, x21, x8
00000000005eddbc	sub	x8, x29, #0x80
00000000005eddc0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000005eddc4	adrp	x1, 951 ; 0x9a4000
00000000005eddc8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000005eddcc	sub	x0, x29, #0x80
00000000005eddd0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000005eddd4	ldr	x8, [x0]
00000000005eddd8	ldr	x8, [x8, #0x38]
00000000005edddc	mov	w1, #0xa
00000000005edde0	blr	x8
00000000005edde4	mov	x22, x0
00000000005edde8	sub	x0, x29, #0x80
00000000005eddec	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000005eddf0	mov	x0, x21
00000000005eddf4	mov	x1, x22
00000000005eddf8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000005eddfc	mov	x0, x21
00000000005ede00	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000005ede04	ldrsb	w8, [sp, #0x5f]
00000000005ede08	tbz	w8, #0x1f, 0x5ede14
00000000005ede0c	ldr	x0, [sp, #0x48]
00000000005ede10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ede14	cmp	w23, w24
00000000005ede18	b.eq	0x5ee7f8
00000000005ede1c	sub	w24, w23, w24
00000000005ede20	ldr	x8, [x19]
00000000005ede24	ldr	w2, [x8]
00000000005ede28	adrp	x1, 839 ; 0x934000
00000000005ede2c	add	x1, x1, #0x87 ; literal pool for: "Structures"
00000000005ede30	mov	x0, x19
00000000005ede34	mov	w3, #0x0
00000000005ede38	mov	x4, #0x0
00000000005ede3c	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ede40	ldr	x8, [x19]
00000000005ede44	ldr	w8, [x8, #0x4]
00000000005ede48	sub	w2, w24, w8
00000000005ede4c	adrp	x1, 839 ; 0x934000
00000000005ede50	add	x1, x1, #0x92 ; literal pool for: "... Non-Reactions (not MT)"
00000000005ede54	mov	x0, x19
00000000005ede58	mov	w3, #0x0
00000000005ede5c	mov	x4, #0x0
00000000005ede60	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ede64	ldr	x8, [x19]
00000000005ede68	ldr	w2, [x8, #0x4]
00000000005ede6c	adrp	x1, 839 ; 0x934000
00000000005ede70	add	x1, x1, #0xad ; literal pool for: "... Reactions"
00000000005ede74	mov	x0, x19
00000000005ede78	mov	w3, #0x0
00000000005ede7c	mov	x4, #0x0
00000000005ede80	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ede84	ldr	x8, [x19]
00000000005ede88	ldr	w2, [x8, #0x8]
00000000005ede8c	adrp	x1, 839 ; 0x934000
00000000005ede90	add	x1, x1, #0xbb ; literal pool for: "... Empty"
00000000005ede94	mov	x0, x19
00000000005ede98	mov	w3, #0x0
00000000005ede9c	mov	x4, #0x0
00000000005edea0	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005edea4	ldr	x8, [x19]
00000000005edea8	ldr	w2, [x8, #0x50]
00000000005edeac	adrp	x1, 839 ; 0x934000
00000000005edeb0	add	x1, x1, #0xc5 ; literal pool for: "... 3D"
00000000005edeb4	mov	x0, x19
00000000005edeb8	mov	w3, #0x0
00000000005edebc	mov	x4, #0x0
00000000005edec0	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005edec4	ldr	x8, [x19]
00000000005edec8	ldr	w2, [x8, #0xc]
00000000005edecc	adrp	x1, 839 ; 0x934000
00000000005eded0	add	x1, x1, #0xcc ; literal pool for: "... Reagents"
00000000005eded4	mov	x0, x19
00000000005eded8	mov	w3, #0x0
00000000005ededc	mov	x4, #0x0
00000000005edee0	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005edee4	adrp	x1, 839 ; 0x934000
00000000005edee8	add	x1, x1, #0xd9 ; literal pool for: "... Avg # fragments"
00000000005edeec	fmov	d0, #1.00000000
00000000005edef0	mov	x0, x19
00000000005edef4	mov	w2, #0x0
00000000005edef8	mov	w3, #0x10
00000000005edefc	mov	w4, #0x11
00000000005edf00	bl	__ZNK13mstStatistics10DumpStdDevEPKcNS_8CountersES2_S2_d
00000000005edf04	adrp	x1, 839 ; 0x934000
00000000005edf08	add	x1, x1, #0xed ; literal pool for: "... Avg fragment size"
00000000005edf0c	fmov	d0, #1.00000000
00000000005edf10	mov	x0, x19
00000000005edf14	mov	w2, #0x10
00000000005edf18	mov	w3, #0x12
00000000005edf1c	mov	w4, #0x13
00000000005edf20	bl	__ZNK13mstStatistics10DumpStdDevEPKcNS_8CountersES2_S2_d
00000000005edf24	ldr	w8, [x19, #0x1c]
00000000005edf28	cmp	w8, #0x3d
00000000005edf2c	b.lt	0x5edf54
00000000005edf30	adrp	x1, 839 ; 0x934000
00000000005edf34	add	x1, x1, #0x103 ; literal pool for: "... Avg wt of heaviest frag"
00000000005edf38	fmov	d0, #10.00000000
00000000005edf3c	mov	x0, x19
00000000005edf40	mov	w2, #0x0
00000000005edf44	mov	w3, #0x21
00000000005edf48	mov	w4, #0x22
00000000005edf4c	bl	__ZNK13mstStatistics10DumpStdDevEPKcNS_8CountersES2_S2_d
00000000005edf50	ldr	w8, [x19, #0x1c]
00000000005edf54	cmp	w8, #0x2d
00000000005edf58	b.lt	0x5ee0f4
00000000005edf5c	ldr	x8, [x19]
00000000005edf60	ldr	w2, [x8, #0x54]
00000000005edf64	adrp	x1, 839 ; 0x934000
00000000005edf68	add	x1, x1, #0x11f ; literal pool for: "... Tetrahedral Stereo"
00000000005edf6c	mov	x0, x19
00000000005edf70	mov	w3, #0x0
00000000005edf74	mov	x4, #0x0
00000000005edf78	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005edf7c	ldr	x8, [x19]
00000000005edf80	ldr	w2, [x8, #0x58]
00000000005edf84	adrp	x1, 839 ; 0x934000
00000000005edf88	add	x1, x1, #0x136 ; literal pool for: "... Double bond Stereo"
00000000005edf8c	mov	x0, x19
00000000005edf90	mov	w3, #0x0
00000000005edf94	mov	x4, #0x0
00000000005edf98	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005edf9c	ldr	w8, [x19, #0x1c]
00000000005edfa0	cmp	w8, #0x30
00000000005edfa4	b.lt	0x5ee0f4
00000000005edfa8	ldr	x8, [x19]
00000000005edfac	ldr	w2, [x8, #0x5c]
00000000005edfb0	adrp	x1, 839 ; 0x934000
00000000005edfb4	add	x1, x1, #0x14d ; literal pool for: "... Angstroms"
00000000005edfb8	mov	x0, x19
00000000005edfbc	mov	w3, #0x0
00000000005edfc0	mov	x4, #0x0
00000000005edfc4	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005edfc8	ldr	x8, [x19]
00000000005edfcc	ldr	w2, [x8, #0x60]
00000000005edfd0	adrp	x1, 839 ; 0x934000
00000000005edfd4	add	x1, x1, #0x15b ; literal pool for: "... 3D/Angstroms"
00000000005edfd8	mov	x0, x19
00000000005edfdc	mov	w3, #0x0
00000000005edfe0	mov	x4, #0x0
00000000005edfe4	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005edfe8	ldr	x8, [x19]
00000000005edfec	ldr	w2, [x8, #0x64]
00000000005edff0	adrp	x1, 839 ; 0x934000
00000000005edff4	add	x1, x1, #0x16c ; literal pool for: "... Isotopes"
00000000005edff8	mov	x0, x19
00000000005edffc	mov	w3, #0x0
00000000005ee000	mov	x4, #0x0
00000000005ee004	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ee008	ldr	x8, [x19]
00000000005ee00c	ldr	w2, [x8, #0x68]
00000000005ee010	adrp	x1, 838 ; 0x934000
00000000005ee014	add	x1, x1, #0x179 ; literal pool for: "... Metals"
00000000005ee018	mov	x0, x19
00000000005ee01c	mov	w3, #0x0
00000000005ee020	mov	x4, #0x0
00000000005ee024	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ee028	ldr	x8, [x19]
00000000005ee02c	ldr	w2, [x8, #0x6c]
00000000005ee030	adrp	x1, 838 ; 0x934000
00000000005ee034	add	x1, x1, #0x184 ; literal pool for: "... Organometallics"
00000000005ee038	mov	x0, x19
00000000005ee03c	mov	w3, #0x0
00000000005ee040	mov	x4, #0x0
00000000005ee044	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ee048	ldr	x8, [x19]
00000000005ee04c	ldr	w2, [x8, #0x70]
00000000005ee050	adrp	x1, 838 ; 0x934000
00000000005ee054	add	x1, x1, #0x198 ; literal pool for: "... Non-natural atoms"
00000000005ee058	mov	x0, x19
00000000005ee05c	mov	w3, #0x0
00000000005ee060	mov	x4, #0x0
00000000005ee064	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ee068	ldr	w8, [x19, #0x1c]
00000000005ee06c	cmp	w8, #0x39
00000000005ee070	b.lt	0x5ee094
00000000005ee074	ldr	x8, [x19]
00000000005ee078	ldr	w2, [x8, #0x80]
00000000005ee07c	adrp	x1, 838 ; 0x934000
00000000005ee080	add	x1, x1, #0x1ae ; literal pool for: "... User element atoms"
00000000005ee084	mov	x0, x19
00000000005ee088	mov	w3, #0x0
00000000005ee08c	mov	x4, #0x0
00000000005ee090	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ee094	ldr	x8, [x19]
00000000005ee098	ldr	w2, [x8, #0x74]
00000000005ee09c	adrp	x1, 838 ; 0x934000
00000000005ee0a0	add	x1, x1, #0x1c5 ; literal pool for: "... Rad/Carbene"
00000000005ee0a4	mov	x0, x19
00000000005ee0a8	mov	w3, #0x0
00000000005ee0ac	mov	x4, #0x0
00000000005ee0b0	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ee0b4	ldr	x8, [x19]
00000000005ee0b8	ldr	w2, [x8, #0x78]
00000000005ee0bc	adrp	x1, 838 ; 0x934000
00000000005ee0c0	add	x1, x1, #0x1d5 ; literal pool for: "... Tautomeric strs"
00000000005ee0c4	mov	x0, x19
00000000005ee0c8	mov	w3, #0x0
00000000005ee0cc	mov	x4, #0x0
00000000005ee0d0	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
00000000005ee0d4	ldr	x8, [x19]
00000000005ee0d8	ldr	w2, [x8, #0x7c]
00000000005ee0dc	adrp	x1, 838 ; 0x934000
00000000005ee0e0	add	x1, x1, #0x1e9 ; literal pool for: "... Overflow Mf"
00000000005ee0e4	mov	x0, x19
00000000005ee0e8	mov	w3, #0x0
00000000005ee0ec	mov	x4, #0x0
00000000005ee0f0	bl	__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_
; ... (truncated 495 instructions)
```

### `mstStatistics::DumpLine_0(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*) const`

- **符号原名**：`__ZNK13mstStatistics10DumpLine_0EPKcRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：145 行

```asm
00000000005eda08	sub	sp, sp, #0x60
00000000005eda0c	stp	x24, x23, [sp, #0x20]
00000000005eda10	stp	x22, x21, [sp, #0x30]
00000000005eda14	stp	x20, x19, [sp, #0x40]
00000000005eda18	stp	x29, x30, [sp, #0x50]
00000000005eda1c	add	x29, sp, #0x50
00000000005eda20	mov	x20, x3
00000000005eda24	mov	x22, x2
00000000005eda28	mov	x21, x1
00000000005eda2c	adrp	x1, 826 ; 0x927000
00000000005eda30	add	x1, x1, #0x976 ; literal pool for: "%2d:"
00000000005eda34	add	x0, sp, #0x8
00000000005eda38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005eda3c	adrp	x0, 1032 ; 0x9f5000
00000000005eda40	add	x0, x0, #0x968
00000000005eda44	add	x1, sp, #0x8
00000000005eda48	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005eda4c	adrp	x8, 1027 ; 0x9f0000
00000000005eda50	ldr	w1, [x8, #0xb58]
00000000005eda54	add	w9, w1, #0x1
00000000005eda58	str	w9, [x8, #0xb58]
00000000005eda5c	adrp	x19, 1032 ; 0x9f5000
00000000005eda60	add	x19, x19, #0x968
00000000005eda64	mov	x0, x19
00000000005eda68	bl	__ZN8ccOutputlsEi
00000000005eda6c	ldrsb	w8, [sp, #0x1f]
00000000005eda70	tbz	w8, #0x1f, 0x5eda7c
00000000005eda74	ldr	x0, [sp, #0x8]
00000000005eda78	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eda7c	ldrb	w8, [x21]
00000000005eda80	cmp	w8, #0x2e
00000000005eda84	b.ne	0x5edb14
00000000005eda88	mov	w0, #0x20
00000000005eda8c	bl	0x889298 ; symbol stub for: __Znwm
00000000005eda90	mov	x23, x0
00000000005eda94	mov	x8, #0x2020202020202020
00000000005eda98	stp	x8, x8, [x0]
00000000005eda9c	str	x8, [x0, #0x10]
00000000005edaa0	stur	x8, [x0, #0x17]
00000000005edaa4	strb	wzr, [x0, #0x1f]
00000000005edaa8	adrp	x0, 1032 ; 0x9f5000
00000000005edaac	add	x0, x0, #0x968
00000000005edab0	mov	x1, x23
00000000005edab4	bl	__ZN8ccOutputlsEPKc
00000000005edab8	adrp	x1, 808 ; 0x915000
00000000005edabc	add	x1, x1, #0x9cc ; literal pool for: "..."
00000000005edac0	bl	__ZN8ccOutputlsEPKc
00000000005edac4	mov	x0, x23
00000000005edac8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005edacc	adrp	x1, 839 ; 0x934000
00000000005edad0	add	x1, x1, #0x5b ; literal pool for: "%s %6s"
00000000005edad4	add	x0, sp, #0x8
00000000005edad8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005edadc	adrp	x0, 1032 ; 0x9f5000
00000000005edae0	add	x0, x0, #0x968
00000000005edae4	add	x1, sp, #0x8
00000000005edae8	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005edaec	ldrsb	w8, [x22, #0x17]
00000000005edaf0	ldr	x9, [x22]
00000000005edaf4	cmp	w8, #0x0
00000000005edaf8	csel	x1, x9, x22, lt
00000000005edafc	adrp	x0, 1032 ; 0x9f5000
00000000005edb00	add	x0, x0, #0x968
00000000005edb04	bl	__ZN8ccOutputlsEPKc
00000000005edb08	add	x1, x21, #0x4
00000000005edb0c	bl	__ZN8ccOutputlsEPKc
00000000005edb10	b	0x5edb58
00000000005edb14	adrp	x1, 839 ; 0x934000
00000000005edb18	add	x1, x1, #0x62 ; literal pool for: "%24s:%6s"
00000000005edb1c	add	x0, sp, #0x8
00000000005edb20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005edb24	adrp	x0, 1032 ; 0x9f5000
00000000005edb28	add	x0, x0, #0x968
00000000005edb2c	add	x1, sp, #0x8
00000000005edb30	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005edb34	adrp	x0, 1032 ; 0x9f5000
00000000005edb38	add	x0, x0, #0x968
00000000005edb3c	mov	x1, x21
00000000005edb40	bl	__ZN8ccOutputlsEPKc
00000000005edb44	ldrsb	w8, [x22, #0x17]
00000000005edb48	ldr	x9, [x22]
00000000005edb4c	cmp	w8, #0x0
00000000005edb50	csel	x1, x9, x22, lt
00000000005edb54	bl	__ZN8ccOutputlsEPKc
00000000005edb58	ldrsb	w8, [sp, #0x1f]
00000000005edb5c	tbz	w8, #0x1f, 0x5edb68
00000000005edb60	ldr	x0, [sp, #0x8]
00000000005edb64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005edb68	cbz	x20, 0x5edb90
00000000005edb6c	adrp	x0, 1032 ; 0x9f5000
00000000005edb70	add	x0, x0, #0x968
00000000005edb74	adrp	x1, 839 ; 0x934000
00000000005edb78	add	x1, x1, #0x6b ; literal pool for: "   ("
00000000005edb7c	bl	__ZN8ccOutputlsEPKc
00000000005edb80	mov	x1, x20
00000000005edb84	bl	__ZN8ccOutputlsEPKc
00000000005edb88	mov	w1, #0x29
00000000005edb8c	bl	__ZN8ccOutputlsEc
00000000005edb90	ldr	w8, [x19, #0x74]
00000000005edb94	cbnz	w8, 0x5edbf4
00000000005edb98	mov	x8, x19
00000000005edb9c	ldr	x9, [x8, #0x78]!
00000000005edba0	ldur	x9, [x9, #-0x18]
00000000005edba4	add	x0, x8, x9
00000000005edba8	add	x8, sp, #0x8
00000000005edbac	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000005edbb0	adrp	x1, 951 ; 0x9a4000
00000000005edbb4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000005edbb8	add	x0, sp, #0x8
00000000005edbbc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000005edbc0	ldr	x8, [x0]
00000000005edbc4	ldr	x8, [x8, #0x38]
00000000005edbc8	mov	w1, #0xa
00000000005edbcc	blr	x8
00000000005edbd0	mov	x20, x0
00000000005edbd4	add	x0, sp, #0x8
00000000005edbd8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000005edbdc	add	x19, x19, #0x78
00000000005edbe0	mov	x0, x19
00000000005edbe4	mov	x1, x20
00000000005edbe8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000005edbec	mov	x0, x19
00000000005edbf0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000005edbf4	ldp	x29, x30, [sp, #0x50]
00000000005edbf8	ldp	x20, x19, [sp, #0x40]
00000000005edbfc	ldp	x22, x21, [sp, #0x30]
00000000005edc00	ldp	x24, x23, [sp, #0x20]
00000000005edc04	add	sp, sp, #0x60
00000000005edc08	ret
00000000005edc0c	mov	x19, x0
00000000005edc10	add	x0, sp, #0x8
00000000005edc14	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000005edc18	b	0x5edc44
00000000005edc1c	mov	x19, x0
00000000005edc20	mov	x0, x23
00000000005edc24	b	0x5edc40
00000000005edc28	b	0x5edc30
00000000005edc2c	b	0x5edc30
00000000005edc30	mov	x19, x0
00000000005edc34	ldrsb	w8, [sp, #0x1f]
00000000005edc38	tbz	w8, #0x1f, 0x5edc44
00000000005edc3c	ldr	x0, [sp, #0x8]
00000000005edc40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005edc44	mov	x0, x19
00000000005edc48	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstStatistics::DumpStdDev(char const*, mstStatistics::Counters, mstStatistics::Counters, mstStatistics::Counters, double) const`

- **符号原名**：`__ZNK13mstStatistics10DumpStdDevEPKcNS_8CountersES2_S2_d`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
00000000005ed884	sub	sp, sp, #0x70
00000000005ed888	stp	x20, x19, [sp, #0x50]
00000000005ed88c	stp	x29, x30, [sp, #0x60]
00000000005ed890	add	x29, sp, #0x60
00000000005ed894	mov	x19, x1
00000000005ed898	ldr	x8, [x0]
00000000005ed89c	ldr	w0, [x8, w2, sxtw #2]
00000000005ed8a0	ldr	s1, [x8, w3, sxtw #2]
00000000005ed8a4	ucvtf	d1, d1
00000000005ed8a8	fmul	d1, d1, d0
00000000005ed8ac	stur	d1, [x29, #-0x18]
00000000005ed8b0	ldr	s2, [x8, w4, sxtw #2]
00000000005ed8b4	ucvtf	d2, d2
00000000005ed8b8	fmul	d2, d2, d0
00000000005ed8bc	fmul	d0, d2, d0
00000000005ed8c0	stur	d0, [x29, #-0x20]
00000000005ed8c4	cbz	w0, 0x5ed96c
00000000005ed8c8	scvtf	d0, w0
00000000005ed8cc	fdiv	d0, d1, d0
00000000005ed8d0	fcmp	d0, #0.0
00000000005ed8d4	fmov	d1, #-0.50000000
00000000005ed8d8	fmov	d2, #0.50000000
00000000005ed8dc	fcsel	d1, d2, d1, gt
00000000005ed8e0	fadd	d0, d0, d1
00000000005ed8e4	fcvtzs	w8, d0
00000000005ed8e8	scvtf	d0, w8
00000000005ed8ec	stur	d0, [x29, #-0x28]
00000000005ed8f0	cmp	w0, #0x1
00000000005ed8f4	b.le	0x5ed988
00000000005ed8f8	sub	x1, x29, #0x18
00000000005ed8fc	sub	x2, x29, #0x20
00000000005ed900	mov	w3, #0x1
00000000005ed904	bl	__ZN12ccStatistics17StandardDeviationEiRKdS1_b
00000000005ed908	str	d0, [sp, #0x30]
00000000005ed90c	adrp	x1, 813 ; 0x91a000
00000000005ed910	add	x1, x1, #0x369 ; literal pool for: "%3.1lf"
00000000005ed914	add	x8, sp, #0x18
00000000005ed918	sub	x0, x29, #0x28
00000000005ed91c	bl	__ZN2cs8NumToStrERKdPKc
00000000005ed920	adrp	x1, 839 ; 0x934000
00000000005ed924	add	x1, x1, #0x3a ; literal pool for: " / StdDev %3.2lf"
00000000005ed928	mov	x20, sp
00000000005ed92c	mov	x8, sp
00000000005ed930	add	x0, sp, #0x30
00000000005ed934	bl	__ZN2cs8NumToStrERKdPKc
00000000005ed938	ldrb	w8, [sp, #0x17]
00000000005ed93c	sxtb	w9, w8
00000000005ed940	ldp	x10, x11, [sp]
00000000005ed944	cmp	w9, #0x0
00000000005ed948	csel	x1, x10, x20, lt
00000000005ed94c	csel	x2, x11, x8, lt
00000000005ed950	add	x0, sp, #0x18
00000000005ed954	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ed958	ldrsb	w8, [sp, #0x17]
00000000005ed95c	tbz	w8, #0x1f, 0x5ed9a0
00000000005ed960	ldr	x0, [sp]
00000000005ed964	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ed968	b	0x5ed9a0
00000000005ed96c	stur	xzr, [x29, #-0x28]
00000000005ed970	str	xzr, [sp, #0x30]
00000000005ed974	adrp	x1, 808 ; 0x915000
00000000005ed978	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000005ed97c	add	x0, sp, #0x18
00000000005ed980	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ed984	b	0x5ed9a0
00000000005ed988	str	xzr, [sp, #0x30]
00000000005ed98c	adrp	x1, 813 ; 0x91a000
00000000005ed990	add	x1, x1, #0x369 ; literal pool for: "%3.1lf"
00000000005ed994	add	x8, sp, #0x18
00000000005ed998	sub	x0, x29, #0x28
00000000005ed99c	bl	__ZN2cs8NumToStrERKdPKc
00000000005ed9a0	add	x2, sp, #0x18
00000000005ed9a4	mov	x1, x19
00000000005ed9a8	mov	x3, #0x0
00000000005ed9ac	bl	__ZNK13mstStatistics10DumpLine_0EPKcRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES1_
00000000005ed9b0	ldrsb	w8, [sp, #0x2f]
00000000005ed9b4	tbz	w8, #0x1f, 0x5ed9c0
00000000005ed9b8	ldr	x0, [sp, #0x18]
00000000005ed9bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ed9c0	ldp	x29, x30, [sp, #0x60]
00000000005ed9c4	ldp	x20, x19, [sp, #0x50]
00000000005ed9c8	add	sp, sp, #0x70
00000000005ed9cc	ret
00000000005ed9d0	mov	x19, x0
00000000005ed9d4	ldrsb	w8, [sp, #0x17]
00000000005ed9d8	tbz	w8, #0x1f, 0x5ed9f0
00000000005ed9dc	ldr	x0, [sp]
00000000005ed9e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ed9e4	b	0x5ed9f0
00000000005ed9e8	b	0x5ed9ec
00000000005ed9ec	mov	x19, x0
00000000005ed9f0	ldrsb	w8, [sp, #0x2f]
00000000005ed9f4	tbz	w8, #0x1f, 0x5eda00
00000000005ed9f8	ldr	x0, [sp, #0x18]
00000000005ed9fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eda00	mov	x0, x19
00000000005eda04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstStatistics::DumpLine_1(char const*, unsigned int, mstStatistics::Counters, char const*) const`

- **符号原名**：`__ZNK13mstStatistics10DumpLine_1EPKcjNS_8CountersES1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000005edc58	sub	sp, sp, #0x40
00000000005edc5c	stp	x20, x19, [sp, #0x20]
00000000005edc60	stp	x29, x30, [sp, #0x30]
00000000005edc64	add	x29, sp, #0x30
00000000005edc68	mov	x19, x4
00000000005edc6c	mov	x20, x1
00000000005edc70	ldr	x8, [x0]
00000000005edc74	ldr	w8, [x8, w3, sxtw #2]
00000000005edc78	cbz	w8, 0x5edcb0
00000000005edc7c	ucvtf	d0, w2
00000000005edc80	mov	x9, #0x4059000000000000
00000000005edc84	fmov	d1, x9
00000000005edc88	fmul	d0, d0, d1
00000000005edc8c	ucvtf	d1, w8
00000000005edc90	fdiv	d0, d0, d1
00000000005edc94	str	d0, [sp]
00000000005edc98	adrp	x1, 839 ; 0x934000
00000000005edc9c	add	x1, x1, #0x4b ; literal pool for: "%6.2lf%%"
00000000005edca0	add	x8, sp, #0x8
00000000005edca4	mov	x0, sp
00000000005edca8	bl	__ZN2cs8NumToStrERKdPKc
00000000005edcac	b	0x5edcc0
00000000005edcb0	adrp	x1, 839 ; 0x934000
00000000005edcb4	add	x1, x1, #0x54 ; literal pool for: "  ----"
00000000005edcb8	add	x0, sp, #0x8
00000000005edcbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005edcc0	add	x2, sp, #0x8
00000000005edcc4	mov	x1, x20
00000000005edcc8	mov	x3, x19
00000000005edccc	bl	__ZNK13mstStatistics10DumpLine_0EPKcRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES1_
00000000005edcd0	ldrsb	w8, [sp, #0x1f]
00000000005edcd4	tbz	w8, #0x1f, 0x5edce0
00000000005edcd8	ldr	x0, [sp, #0x8]
00000000005edcdc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005edce0	ldp	x29, x30, [sp, #0x30]
00000000005edce4	ldp	x20, x19, [sp, #0x20]
00000000005edce8	add	sp, sp, #0x40
00000000005edcec	ret
00000000005edcf0	mov	x19, x0
00000000005edcf4	ldrsb	w8, [sp, #0x1f]
00000000005edcf8	tbz	w8, #0x1f, 0x5edd04
00000000005edcfc	ldr	x0, [sp, #0x8]
00000000005edd00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005edd04	mov	x0, x19
00000000005edd08	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstStatistics::BitscreenSize(ScreenParameters const&)`

- **符号原名**：`__ZN13mstStatistics13BitscreenSizeERK16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000005ed244	sub	sp, sp, #0x40
00000000005ed248	stp	x22, x21, [sp, #0x10]
00000000005ed24c	stp	x20, x19, [sp, #0x20]
00000000005ed250	stp	x29, x30, [sp, #0x30]
00000000005ed254	add	x29, sp, #0x30
00000000005ed258	mov	x19, x0
00000000005ed25c	ldrh	w8, [x1, #0x4]
00000000005ed260	cmp	w8, #0x2b
00000000005ed264	b.lo	0x5ed278
00000000005ed268	mov	x0, x1
00000000005ed26c	bl	__ZNK16ScreenParameters20GetTotalWidthInBytesEv
00000000005ed270	lsl	w8, w0, #3
00000000005ed274	b	0x5ed288
00000000005ed278	ldp	w10, w8, [x1, #0x10]
00000000005ed27c	ldr	w9, [x1, #0xc]
00000000005ed280	add	w8, w8, w9
00000000005ed284	add	w8, w8, w10
00000000005ed288	str	w8, [x19, #0x18]
00000000005ed28c	ldr	w8, [x19, #0x1c]
00000000005ed290	cmp	w8, #0x2d
00000000005ed294	mov	w20, #0x64
00000000005ed298	mov	w21, #0x16
00000000005ed29c	csel	x1, x21, x20, lt
00000000005ed2a0	str	wzr, [sp, #0xc]
00000000005ed2a4	add	x2, sp, #0xc
00000000005ed2a8	mov	x0, x19
00000000005ed2ac	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE6resizeEmRKj
00000000005ed2b0	ldp	w9, w8, [x19, #0x18]
00000000005ed2b4	sxtw	x9, w9
00000000005ed2b8	cmp	w8, #0x2d
00000000005ed2bc	csel	w8, w21, w20, lt
00000000005ed2c0	add	x1, x8, x9
00000000005ed2c4	str	wzr, [sp, #0x8]
00000000005ed2c8	add	x2, sp, #0x8
00000000005ed2cc	mov	x0, x19
00000000005ed2d0	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE6resizeEmRKj
00000000005ed2d4	ldp	x29, x30, [sp, #0x30]
00000000005ed2d8	ldp	x20, x19, [sp, #0x20]
00000000005ed2dc	ldp	x22, x21, [sp, #0x10]
00000000005ed2e0	add	sp, sp, #0x40
00000000005ed2e4	ret
```

### `mstStatistics::mstStatistics(unsigned short)`

- **符号原名**：`__ZN13mstStatisticsC2Et`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000005eed14	sub	sp, sp, #0x30
00000000005eed18	stp	x20, x19, [sp, #0x10]
00000000005eed1c	stp	x29, x30, [sp, #0x20]
00000000005eed20	add	x29, sp, #0x20
00000000005eed24	mov	x19, x0
00000000005eed28	stp	xzr, xzr, [x0]
00000000005eed2c	str	xzr, [x0, #0x10]
00000000005eed30	stp	wzr, w1, [x0, #0x18]
00000000005eed34	cmp	w1, #0x2d
00000000005eed38	mov	w8, #0x64
00000000005eed3c	mov	w9, #0x16
00000000005eed40	csel	x1, x9, x8, lo
00000000005eed44	str	wzr, [sp, #0xc]
00000000005eed48	add	x2, sp, #0xc
00000000005eed4c	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE6resizeEmRKj
00000000005eed50	mov	x0, x19
00000000005eed54	ldp	x29, x30, [sp, #0x20]
00000000005eed58	ldp	x20, x19, [sp, #0x10]
00000000005eed5c	add	sp, sp, #0x30
00000000005eed60	ret
00000000005eed64	mov	x20, x0
00000000005eed68	ldr	x0, [x19]
00000000005eed6c	cbz	x0, 0x5eed78
00000000005eed70	str	x0, [x19, #0x8]
00000000005eed74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eed78	mov	x0, x20
00000000005eed7c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


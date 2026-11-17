# 类反汇编规范：`ccOutput`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：55

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccOutput::operator<<(int)` | 30 | Medium |
| `ccOutput::operator<<(double)` | 34 | Complex |
| `ccOutput::operator<<(char const*)` | 31 | Medium |
| `ccOutput::DoFormat(int)` | 20 | Medium |
| `ccOutput::DoFormat(double)` | 19 | Medium |
| `ccOutput::DoFormat(char const*)` | 20 | Medium |
| `ccOutput::operator<<(unsigned long)` | 30 | Medium |
| `ccOutput::DoFormat(unsigned long)` | 20 | Medium |
| `ccOutput::operator<<(unsigned short)` | 30 | Medium |
| `ccOutput::operator<<(char)` | 41 | Complex |
| `ccOutput::DoFormat(unsigned short)` | 21 | Medium |
| `ccOutput::DoFormat(char)` | 21 | Medium |
| `ccOutput::operator<<(unsigned int)` | 30 | Medium |
| `ccOutput::DoFormat(unsigned int)` | 20 | Medium |
| `ccOutput::operator<<(void const*)` | 30 | Medium |
| `ccOutput::DoFormat(void const*)` | 20 | Medium |
| `ccOutput::ccOutput(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)` | 1 | Trivial/Inline |
| `ccOutput::~ccOutput()` | 1 | Trivial/Inline |
| `ccOutput::ccOutput()` | 1 | Trivial/Inline |
| `ccOutput::GetDummyOutput()` | 3 | Trivial/Inline |
| `ccOutput::ccOutput()` | 54 | Complex |
| `ccOutput::Init(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)` | 49 | Complex |
| `ccOutput::ccOutput(ccOutput const&)` | 60 | Complex |
| `ccOutput::operator=(ccOutput const&)` | 48 | Complex |
| `ccOutput::ccOutput(ccOutput const&)` | 1 | Trivial/Inline |
| `ccOutput::ccOutput(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)` | 56 | Complex |
| `ccOutput::ccOutput(char const*, ccOutput::AppendMode, bool)` | 134 | Complex |
| `ccOutput::GetFileStreambuf(char const*, ccOutput::AppendMode)` | 36 | Complex |
| `ccOutput::Suspend(int)` | 4 | Trivial/Inline |
| `ccOutput::ccOutput(char const*, ccOutput::AppendMode, bool)` | 1 | Trivial/Inline |
| `ccOutput::Flush()` | 5 | Medium |
| `ccOutput::SetStream(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*, bool, std::__1::basic_streambuf<char, std::__1::char_traits<char>>**, bool*)` | 48 | Complex |
| `ccOutput::~ccOutput()` | 31 | Medium |
| `ccOutput::Disconnect(bool)` | 47 | Complex |
| `ccOutput::~ccOutput()` | 5 | Medium |
| `ccOutput::ChangeIndent(int)` | 34 | Complex |
| `ccOutput::SetVerticalRule(int)` | 71 | Complex |
| `ccOutput::UnsetVerticalRule(int)` | 31 | Medium |
| `ccOutput::Resume()` | 30 | Medium |
| `ccOutput::SetStream(char const*, ccOutput::AppendMode, std::__1::basic_streambuf<char, std::__1::char_traits<char>>**, bool*)` | 36 | Complex |
| `ccOutput::DumpState()` | 318 | Complex |
| `ccOutput::SendCR()` | 30 | Medium |
| `ccOutput::SendSimpleStringSegmentWithoutCRs(char const*, int)` | 35 | Complex |
| `ccOutput::PutIndent()` | 110 | Complex |
| `ccOutput::SendSimpleStringSegmentContainingCRs(char const*, int)` | 47 | Complex |
| `ccOutput::SetFormatString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 142 | Complex |
| `ccOutput::AdvanceFormatString()` | 66 | Complex |
| `ccOutput::PreProcess()` | 30 | Medium |
| `ccOutput::PostProcess()` | 13 | Medium |
| `ccOutput::Reset()` | 32 | Medium |
| `ccOutput::Format(char const*, ...)` | 62 | Complex |
| `ccOutput::operator<<(unsigned char)` | 30 | Medium |
| `ccOutput::DoFormat(unsigned char)` | 21 | Medium |
| `ccOutput::operator<<(long)` | 30 | Medium |
| `ccOutput::DoFormat(long)` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccOutput::DumpState()`

- **符号原名**：`__ZN8ccOutput9DumpStateEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：318 行

```asm
000000000045e308	stp	x24, x23, [sp, #-0x40]!
000000000045e30c	stp	x22, x21, [sp, #0x10]
000000000045e310	stp	x20, x19, [sp, #0x20]
000000000045e314	stp	x29, x30, [sp, #0x30]
000000000045e318	add	x29, sp, #0x30
000000000045e31c	sub	sp, sp, #0x250
000000000045e320	mov	x19, x0
000000000045e324	adrp	x8, 1350 ; 0x9a4000
000000000045e328	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000045e32c	ldr	x8, [x8]
000000000045e330	stur	x8, [x29, #-0x38]
000000000045e334	adrp	x1, 1228 ; 0x92a000
000000000045e338	add	x1, x1, #0x134 ; literal pool for: "c:/ccOut.txt"
000000000045e33c	add	x0, sp, #0x10
000000000045e340	mov	w2, #0x10
000000000045e344	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEC1EPKcj
000000000045e348	adrp	x8, 1431 ; 0x9f5000
000000000045e34c	add	x8, x8, #0xa88
000000000045e350	cmp	x19, x8
000000000045e354	b.ne	0x45e3c4
000000000045e358	adrp	x1, 1228 ; 0x92a000
000000000045e35c	add	x1, x1, #0x141 ; literal pool for: "Is dummy output"
000000000045e360	add	x0, sp, #0x10
000000000045e364	mov	w2, #0xf
000000000045e368	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e36c	mov	x20, x0
000000000045e370	ldr	x8, [x0]
000000000045e374	ldur	x8, [x8, #-0x18]
000000000045e378	add	x0, x0, x8
000000000045e37c	add	x8, sp, #0x8
000000000045e380	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000045e384	adrp	x1, 1350 ; 0x9a4000
000000000045e388	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000045e38c	add	x0, sp, #0x8
000000000045e390	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000045e394	ldr	x8, [x0]
000000000045e398	ldr	x8, [x8, #0x38]
000000000045e39c	mov	w1, #0xa
000000000045e3a0	blr	x8
000000000045e3a4	mov	x21, x0
000000000045e3a8	add	x0, sp, #0x8
000000000045e3ac	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000045e3b0	mov	x0, x20
000000000045e3b4	mov	x1, x21
000000000045e3b8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000045e3bc	mov	x0, x20
000000000045e3c0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045e3c4	mov	x22, x19
000000000045e3c8	ldr	x8, [x22, #0x78]!
000000000045e3cc	ldur	x8, [x8, #-0x18]
000000000045e3d0	add	x8, x22, x8
000000000045e3d4	adrp	x9, 1350 ; 0x9a4000
000000000045e3d8	ldr	x9, [x9, #0x748] ; literal pool symbol address: __ZNSt3__14clogE
000000000045e3dc	ldr	x23, [x8, #0x28]
000000000045e3e0	ldr	x8, [x9]
000000000045e3e4	ldur	x8, [x8, #-0x18]
000000000045e3e8	add	x8, x9, x8
000000000045e3ec	ldr	x8, [x8, #0x28]
000000000045e3f0	cmp	x23, x8
000000000045e3f4	b.ne	0x45e464
000000000045e3f8	adrp	x1, 1228 ; 0x92a000
000000000045e3fc	add	x1, x1, #0x151 ; literal pool for: "Output to clog"
000000000045e400	add	x0, sp, #0x10
000000000045e404	mov	w2, #0xe
000000000045e408	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e40c	mov	x20, x0
000000000045e410	ldr	x8, [x0]
000000000045e414	ldur	x8, [x8, #-0x18]
000000000045e418	add	x0, x0, x8
000000000045e41c	add	x8, sp, #0x8
000000000045e420	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000045e424	adrp	x1, 1350 ; 0x9a4000
000000000045e428	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000045e42c	add	x0, sp, #0x8
000000000045e430	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000045e434	ldr	x8, [x0]
000000000045e438	ldr	x8, [x8, #0x38]
000000000045e43c	mov	w1, #0xa
000000000045e440	blr	x8
000000000045e444	mov	x21, x0
000000000045e448	add	x0, sp, #0x8
000000000045e44c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000045e450	mov	x0, x20
000000000045e454	mov	x1, x21
000000000045e458	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000045e45c	mov	x0, x20
000000000045e460	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045e464	adrp	x8, 1350 ; 0x9a4000
000000000045e468	ldr	x8, [x8, #0x750] ; literal pool symbol address: __ZNSt3__14coutE
000000000045e46c	ldr	x9, [x8]
000000000045e470	ldur	x9, [x9, #-0x18]
000000000045e474	add	x8, x8, x9
000000000045e478	ldr	x8, [x8, #0x28]
000000000045e47c	cmp	x23, x8
000000000045e480	b.ne	0x45e4f0
000000000045e484	adrp	x1, 1228 ; 0x92a000
000000000045e488	add	x1, x1, #0x160 ; literal pool for: "Output to cout"
000000000045e48c	add	x0, sp, #0x10
000000000045e490	mov	w2, #0xe
000000000045e494	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e498	mov	x20, x0
000000000045e49c	ldr	x8, [x0]
000000000045e4a0	ldur	x8, [x8, #-0x18]
000000000045e4a4	add	x0, x0, x8
000000000045e4a8	add	x8, sp, #0x8
000000000045e4ac	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000045e4b0	adrp	x1, 1350 ; 0x9a4000
000000000045e4b4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000045e4b8	add	x0, sp, #0x8
000000000045e4bc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000045e4c0	ldr	x8, [x0]
000000000045e4c4	ldr	x8, [x8, #0x38]
000000000045e4c8	mov	w1, #0xa
000000000045e4cc	blr	x8
000000000045e4d0	mov	x21, x0
000000000045e4d4	add	x0, sp, #0x8
000000000045e4d8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000045e4dc	mov	x0, x20
000000000045e4e0	mov	x1, x21
000000000045e4e4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000045e4e8	mov	x0, x20
000000000045e4ec	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045e4f0	adrp	x8, 1350 ; 0x9a4000
000000000045e4f4	ldr	x8, [x8, #0x740] ; literal pool symbol address: __ZNSt3__14cerrE
000000000045e4f8	ldr	x9, [x8]
000000000045e4fc	ldur	x9, [x9, #-0x18]
000000000045e500	add	x8, x8, x9
000000000045e504	ldr	x8, [x8, #0x28]
000000000045e508	cmp	x23, x8
000000000045e50c	b.ne	0x45e57c
000000000045e510	adrp	x1, 1228 ; 0x92a000
000000000045e514	add	x1, x1, #0x16f ; literal pool for: "Output to cerr"
000000000045e518	add	x0, sp, #0x10
000000000045e51c	mov	w2, #0xe
000000000045e520	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e524	mov	x20, x0
000000000045e528	ldr	x8, [x0]
000000000045e52c	ldur	x8, [x8, #-0x18]
000000000045e530	add	x0, x0, x8
000000000045e534	add	x8, sp, #0x8
000000000045e538	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000045e53c	adrp	x1, 1350 ; 0x9a4000
000000000045e540	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000045e544	add	x0, sp, #0x8
000000000045e548	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000045e54c	ldr	x8, [x0]
000000000045e550	ldr	x8, [x8, #0x38]
000000000045e554	mov	w1, #0xa
000000000045e558	blr	x8
000000000045e55c	mov	x21, x0
000000000045e560	add	x0, sp, #0x8
000000000045e564	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000045e568	mov	x0, x20
000000000045e56c	mov	x1, x21
000000000045e570	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000045e574	mov	x0, x20
000000000045e578	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045e57c	adrp	x1, 1228 ; 0x92a000
000000000045e580	add	x1, x1, #0x17e ; literal pool for: "Active = "
000000000045e584	add	x0, sp, #0x10
000000000045e588	mov	w2, #0x9
000000000045e58c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e590	ldr	w8, [x19, #0x74]
000000000045e594	mov	w9, #0x46
000000000045e598	mov	w10, #0x54
000000000045e59c	cmp	w8, #0x0
000000000045e5a0	csel	w8, w10, w9, eq
000000000045e5a4	strb	w8, [sp, #0x8]
000000000045e5a8	add	x1, sp, #0x8
000000000045e5ac	mov	w2, #0x1
000000000045e5b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e5b4	adrp	x1, 1228 ; 0x92a000
000000000045e5b8	add	x1, x1, #0x188 ; literal pool for: "  (Suspend count: "
000000000045e5bc	mov	w2, #0x12
000000000045e5c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e5c4	ldr	w1, [x19, #0x74]
000000000045e5c8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000045e5cc	mov	w8, #0x29
000000000045e5d0	strb	w8, [sp, #0x8]
000000000045e5d4	add	x1, sp, #0x8
000000000045e5d8	mov	w2, #0x1
000000000045e5dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e5e0	mov	x20, x0
000000000045e5e4	ldr	x8, [x0]
000000000045e5e8	ldur	x8, [x8, #-0x18]
000000000045e5ec	add	x0, x0, x8
000000000045e5f0	add	x8, sp, #0x8
000000000045e5f4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000045e5f8	adrp	x1, 1350 ; 0x9a4000
000000000045e5fc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000045e600	add	x0, sp, #0x8
000000000045e604	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000045e608	ldr	x8, [x0]
000000000045e60c	ldr	x8, [x8, #0x38]
000000000045e610	mov	w1, #0xa
000000000045e614	blr	x8
000000000045e618	mov	x21, x0
000000000045e61c	add	x0, sp, #0x8
000000000045e620	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000045e624	mov	x0, x20
000000000045e628	mov	x1, x21
000000000045e62c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000045e630	mov	x0, x20
000000000045e634	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045e638	adrp	x1, 1228 ; 0x92a000
000000000045e63c	add	x1, x1, #0x19b ; literal pool for: "Good = "
000000000045e640	add	x0, sp, #0x10
000000000045e644	mov	w2, #0x7
000000000045e648	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e64c	ldr	x8, [x22]
000000000045e650	ldur	x8, [x8, #-0x18]
000000000045e654	add	x9, x22, x8
000000000045e658	ldr	x10, [x9, #0x28]
000000000045e65c	mov	w8, #0x46
000000000045e660	cbz	x10, 0x45e674
000000000045e664	ldr	w9, [x9, #0x20]
000000000045e668	mov	w10, #0x54
000000000045e66c	cmp	w9, #0x0
000000000045e670	csel	w8, w10, w8, eq
000000000045e674	strb	w8, [sp, #0x8]
000000000045e678	add	x1, sp, #0x8
000000000045e67c	mov	w2, #0x1
000000000045e680	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045e684	mov	x20, x0
000000000045e688	ldr	x8, [x0]
000000000045e68c	ldur	x8, [x8, #-0x18]
000000000045e690	add	x0, x0, x8
000000000045e694	add	x8, sp, #0x8
000000000045e698	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000045e69c	adrp	x1, 1350 ; 0x9a4000
000000000045e6a0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000045e6a4	add	x0, sp, #0x8
000000000045e6a8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000045e6ac	ldr	x8, [x0]
000000000045e6b0	ldr	x8, [x8, #0x38]
000000000045e6b4	mov	w1, #0xa
000000000045e6b8	blr	x8
000000000045e6bc	mov	x21, x0
000000000045e6c0	add	x0, sp, #0x8
000000000045e6c4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000045e6c8	mov	x0, x20
000000000045e6cc	mov	x1, x21
000000000045e6d0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000045e6d4	mov	x0, x20
000000000045e6d8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045e6dc	adrp	x1, 1228 ; 0x92a000
000000000045e6e0	add	x1, x1, #0x1a3 ; literal pool for: "Indent = "
000000000045e6e4	add	x0, sp, #0x10
000000000045e6e8	mov	w2, #0x9
000000000045e6ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
; ... (truncated 68 instructions)
```

### `ccOutput::SetFormatString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
000000000045eb78	sub	sp, sp, #0x70
000000000045eb7c	stp	x22, x21, [sp, #0x40]
000000000045eb80	stp	x20, x19, [sp, #0x50]
000000000045eb84	stp	x29, x30, [sp, #0x60]
000000000045eb88	add	x29, sp, #0x60
000000000045eb8c	ldr	w8, [x0, #0x74]
000000000045eb90	cbz	w8, 0x45eba8
000000000045eb94	ldp	x29, x30, [sp, #0x60]
000000000045eb98	ldp	x20, x19, [sp, #0x50]
000000000045eb9c	ldp	x22, x21, [sp, #0x40]
000000000045eba0	add	sp, sp, #0x70
000000000045eba4	ret
000000000045eba8	mov	x19, x0
000000000045ebac	ldrsb	w8, [x1, #0x17]
000000000045ebb0	tbnz	w8, #0x1f, 0x45ebcc
000000000045ebb4	cbz	w8, 0x45ecb4
000000000045ebb8	ldr	q0, [x1]
000000000045ebbc	str	q0, [sp, #0x20]
000000000045ebc0	ldr	x8, [x1, #0x10]
000000000045ebc4	str	x8, [sp, #0x30]
000000000045ebc8	b	0x45ebe0
000000000045ebcc	ldr	x2, [x1, #0x8]
000000000045ebd0	cbz	x2, 0x45ecb4
000000000045ebd4	ldr	x1, [x1]
000000000045ebd8	add	x0, sp, #0x20
000000000045ebdc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045ebe0	add	x0, sp, #0x20
000000000045ebe4	mov	x1, #0x0
000000000045ebe8	mov	w2, #0x1
000000000045ebec	bl	__ZL11FindPercentRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEElb
000000000045ebf0	mov	x20, x0
000000000045ebf4	ldrb	w9, [sp, #0x37]
000000000045ebf8	ldr	x8, [sp, #0x20]
000000000045ebfc	tbnz	w0, #0x1f, 0x45ece4
000000000045ec00	sxtb	w9, w9
000000000045ec04	cmp	w9, #0x0
000000000045ec08	add	x9, sp, #0x20
000000000045ec0c	csel	x1, x8, x9, lt
000000000045ec10	mov	x0, x19
000000000045ec14	mov	x2, x20
000000000045ec18	bl	__ZN8ccOutput36SendSimpleStringSegmentContainingCRsEPKci
000000000045ec1c	add	w1, w20, #0x1
000000000045ec20	add	x0, sp, #0x20
000000000045ec24	mov	w2, #0x0
000000000045ec28	bl	__ZL11FindPercentRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEElb
000000000045ec2c	mov	x21, x0
000000000045ec30	mov	w2, w20
000000000045ec34	tbnz	w0, #0x1f, 0x45ed28
000000000045ec38	sub	w8, w21, w20
000000000045ec3c	sxtw	x3, w8
000000000045ec40	add	x0, sp, #0x8
000000000045ec44	add	x1, sp, #0x20
000000000045ec48	sub	x4, x29, #0x28
000000000045ec4c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000045ec50	add	x20, x19, #0x38
000000000045ec54	ldrsb	w8, [x19, #0x4f]
000000000045ec58	tbz	w8, #0x1f, 0x45ec64
000000000045ec5c	ldr	x0, [x20]
000000000045ec60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045ec64	ldur	q0, [sp, #0x8]
000000000045ec68	str	q0, [x20]
000000000045ec6c	ldr	x8, [sp, #0x18]
000000000045ec70	str	x8, [x20, #0x10]
000000000045ec74	mov	w2, w21
000000000045ec78	add	x0, sp, #0x8
000000000045ec7c	add	x1, sp, #0x20
000000000045ec80	sub	x4, x29, #0x28
000000000045ec84	mov	x3, #-0x1
000000000045ec88	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000045ec8c	add	x20, x19, #0x20
000000000045ec90	ldrsb	w8, [x19, #0x37]
000000000045ec94	tbz	w8, #0x1f, 0x45eca0
000000000045ec98	ldr	x0, [x20]
000000000045ec9c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045eca0	ldur	q0, [sp, #0x8]
000000000045eca4	str	q0, [x20]
000000000045eca8	ldr	x8, [sp, #0x18]
000000000045ecac	str	x8, [x20, #0x10]
000000000045ecb0	b	0x45ed70
000000000045ecb4	add	x0, x19, #0x20
000000000045ecb8	mov	x1, #0x0
000000000045ecbc	mov	x2, #-0x1
000000000045ecc0	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045ecc4	add	x0, x19, #0x38
000000000045ecc8	mov	x1, #0x0
000000000045eccc	mov	x2, #-0x1
000000000045ecd0	ldp	x29, x30, [sp, #0x60]
000000000045ecd4	ldp	x20, x19, [sp, #0x50]
000000000045ecd8	ldp	x22, x21, [sp, #0x40]
000000000045ecdc	add	sp, sp, #0x70
000000000045ece0	b	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045ece4	sxtb	w10, w9
000000000045ece8	ldr	w11, [sp, #0x28]
000000000045ecec	add	x12, sp, #0x20
000000000045ecf0	cmp	w10, #0x0
000000000045ecf4	csel	w2, w11, w9, lt
000000000045ecf8	csel	x1, x8, x12, lt
000000000045ecfc	mov	x0, x19
000000000045ed00	bl	__ZN8ccOutput36SendSimpleStringSegmentContainingCRsEPKci
000000000045ed04	add	x0, x19, #0x20
000000000045ed08	mov	x1, #0x0
000000000045ed0c	mov	x2, #-0x1
000000000045ed10	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045ed14	add	x0, x19, #0x38
000000000045ed18	mov	x1, #0x0
000000000045ed1c	mov	x2, #-0x1
000000000045ed20	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045ed24	b	0x45ed70
000000000045ed28	add	x0, sp, #0x8
000000000045ed2c	add	x1, sp, #0x20
000000000045ed30	sub	x4, x29, #0x28
000000000045ed34	mov	x3, #-0x1
000000000045ed38	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000045ed3c	add	x20, x19, #0x38
000000000045ed40	ldrsb	w8, [x19, #0x4f]
000000000045ed44	tbz	w8, #0x1f, 0x45ed50
000000000045ed48	ldr	x0, [x20]
000000000045ed4c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045ed50	ldur	q0, [sp, #0x8]
000000000045ed54	str	q0, [x20]
000000000045ed58	ldr	x8, [sp, #0x18]
000000000045ed5c	str	x8, [x20, #0x10]
000000000045ed60	add	x0, x19, #0x20
000000000045ed64	mov	x1, #0x0
000000000045ed68	mov	x2, #-0x1
000000000045ed6c	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045ed70	ldrsb	w8, [sp, #0x37]
000000000045ed74	tbz	w8, #0x1f, 0x45eb94
000000000045ed78	ldr	x0, [sp, #0x20]
000000000045ed7c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045ed80	b	0x45eb94
000000000045ed84	b	0x45ed94
000000000045ed88	b	0x45ed94
000000000045ed8c	b	0x45ed94
000000000045ed90	b	0x45ed94
000000000045ed94	mov	x19, x0
000000000045ed98	ldrsb	w8, [sp, #0x37]
000000000045ed9c	tbz	w8, #0x1f, 0x45eda8
000000000045eda0	ldr	x0, [sp, #0x20]
000000000045eda4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045eda8	mov	x0, x19
000000000045edac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::ccOutput(char const*, ccOutput::AppendMode, bool)`

- **符号原名**：`__ZN8ccOutputC2EPKcNS_10AppendModeEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
000000000045db04	sub	sp, sp, #0x90
000000000045db08	stp	x26, x25, [sp, #0x40]
000000000045db0c	stp	x24, x23, [sp, #0x50]
000000000045db10	stp	x22, x21, [sp, #0x60]
000000000045db14	stp	x20, x19, [sp, #0x70]
000000000045db18	stp	x29, x30, [sp, #0x80]
000000000045db1c	add	x29, sp, #0x80
000000000045db20	mov	x22, x3
000000000045db24	mov	x23, x2
000000000045db28	mov	x25, x1
000000000045db2c	mov	x19, x0
000000000045db30	bl	__ZN8ccObjectC2Ev
000000000045db34	mov	x20, x0
000000000045db38	strb	wzr, [x20, #0x18]!
000000000045db3c	movi.2d	v0, #0000000000000000
000000000045db40	stur	q0, [x0, #0x1c]
000000000045db44	stur	q0, [x0, #0x2c]
000000000045db48	stur	q0, [x0, #0x3c]
000000000045db4c	stur	xzr, [x0, #0x4c]
000000000045db50	stur	q0, [x0, #0x58]
000000000045db54	adrp	x8, 1387 ; 0x9c8000
000000000045db58	add	x8, x8, #0xea0
000000000045db5c	stur	q0, [x0, #0x68]
000000000045db60	str	x8, [x0]
000000000045db64	adrp	x8, 1351 ; 0x9a4000
000000000045db68	ldr	x8, [x8, #0xa10] ; literal pool symbol address: __ZTVNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
000000000045db6c	add	x9, x8, #0x18
000000000045db70	mov	x21, x0
000000000045db74	str	x9, [x21, #0x78]!
000000000045db78	add	x8, x8, #0x40
000000000045db7c	mov	x24, x0
000000000045db80	str	x8, [x24, #0x80]!
000000000045db84	mov	x0, x24
000000000045db88	mov	x1, #0x0
000000000045db8c	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
000000000045db90	str	xzr, [x19, #0x108]
000000000045db94	mov	w8, #-0x1
000000000045db98	str	w8, [x19, #0x110]
000000000045db9c	str	wzr, [x19, #0x70]
000000000045dba0	mov	x0, x25
000000000045dba4	mov	x1, x23
000000000045dba8	bl	__ZN8ccOutput16GetFileStreambufEPKcNS_10AppendModeE
000000000045dbac	mov	x24, x0
000000000045dbb0	cbnz	x0, 0x45dc40
000000000045dbb4	mov	w0, #0x60
000000000045dbb8	bl	0x889298 ; symbol stub for: __Znwm
000000000045dbbc	mov	x23, x0
000000000045dbc0	adrp	x1, 1229 ; 0x92a000
000000000045dbc4	add	x1, x1, #0x11f ; literal pool for: "Failed to open file "
000000000045dbc8	add	x0, sp, #0x8
000000000045dbcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045dbd0	add	x0, sp, #0x8
000000000045dbd4	mov	x1, x25
000000000045dbd8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000045dbdc	ldr	q0, [x0]
000000000045dbe0	ldr	x8, [x0, #0x10]
000000000045dbe4	str	x8, [sp, #0x30]
000000000045dbe8	str	q0, [sp, #0x20]
000000000045dbec	stp	xzr, xzr, [x0, #0x8]
000000000045dbf0	str	xzr, [x0]
000000000045dbf4	ldrsb	w8, [sp, #0x37]
000000000045dbf8	ldr	x9, [sp, #0x20]
000000000045dbfc	cmp	w8, #0x0
000000000045dc00	add	x8, sp, #0x20
000000000045dc04	csel	x1, x9, x8, lt
000000000045dc08	mov	w25, #0x1
000000000045dc0c	mov	x0, x23
000000000045dc10	bl	__ZN5ccErrC1EPKcz
000000000045dc14	mov	w25, #0x0
000000000045dc18	mov	x0, x23
000000000045dc1c	bl	__ZN5ccErr5ThrowEPS_
000000000045dc20	ldrsb	w8, [sp, #0x37]
000000000045dc24	tbz	w8, #0x1f, 0x45dc30
000000000045dc28	ldr	x0, [sp, #0x20]
000000000045dc2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045dc30	ldrsb	w8, [sp, #0x1f]
000000000045dc34	tbz	w8, #0x1f, 0x45dc40
000000000045dc38	ldr	x0, [sp, #0x8]
000000000045dc3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045dc40	mov	x0, x19
000000000045dc44	mov	x1, x24
000000000045dc48	bl	__ZN8ccOutput4InitEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
000000000045dc4c	cbz	x24, 0x45dc58
000000000045dc50	mov	w8, #0x1
000000000045dc54	strb	w8, [x19, #0x118]
000000000045dc58	cbz	w22, 0x45dc6c
000000000045dc5c	ldr	w8, [x19, #0x74]
000000000045dc60	cbnz	w8, 0x45dc6c
000000000045dc64	mov	w8, #0x1
000000000045dc68	str	w8, [x19, #0x74]
000000000045dc6c	mov	x0, x19
000000000045dc70	ldp	x29, x30, [sp, #0x80]
000000000045dc74	ldp	x20, x19, [sp, #0x70]
000000000045dc78	ldp	x22, x21, [sp, #0x60]
000000000045dc7c	ldp	x24, x23, [sp, #0x50]
000000000045dc80	ldp	x26, x25, [sp, #0x40]
000000000045dc84	add	sp, sp, #0x90
000000000045dc88	ret
000000000045dc8c	mov	x22, x0
000000000045dc90	ldrsb	w8, [sp, #0x1f]
000000000045dc94	tbz	w8, #0x1f, 0x45dcdc
000000000045dc98	ldr	x0, [sp, #0x8]
000000000045dc9c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045dca0	b	0x45dcdc
000000000045dca4	mov	x22, x0
000000000045dca8	b	0x45dcdc
000000000045dcac	mov	x22, x0
000000000045dcb0	ldrsb	w8, [sp, #0x37]
000000000045dcb4	tbz	w8, #0x1f, 0x45dcc0
000000000045dcb8	ldr	x0, [sp, #0x20]
000000000045dcbc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045dcc0	ldrsb	w8, [sp, #0x1f]
000000000045dcc4	tbz	w8, #0x1f, 0x45dcd8
000000000045dcc8	ldr	x0, [sp, #0x8]
000000000045dccc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045dcd0	tbnz	w25, #0x0, 0x45dcdc
000000000045dcd4	b	0x45dcfc
000000000045dcd8	cbz	w25, 0x45dcfc
000000000045dcdc	mov	x0, x23
000000000045dce0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045dce4	b	0x45dcfc
000000000045dce8	mov	x22, x0
000000000045dcec	mov	x0, x24
000000000045dcf0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000045dcf4	b	0x45dd04
000000000045dcf8	mov	x22, x0
000000000045dcfc	mov	x0, x21
000000000045dd00	bl	0x888f38 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED1Ev
000000000045dd04	mov	x0, x20
000000000045dd08	bl	__ZN14ccOutput_stateD2Ev
000000000045dd0c	mov	x0, x19
000000000045dd10	bl	__ZN8ccObjectD2Ev
000000000045dd14	mov	x0, x22
000000000045dd18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::PutIndent()`

- **符号原名**：`__ZN8ccOutput9PutIndentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
000000000045e904	sub	sp, sp, #0x60
000000000045e908	stp	x24, x23, [sp, #0x20]
000000000045e90c	stp	x22, x21, [sp, #0x30]
000000000045e910	stp	x20, x19, [sp, #0x40]
000000000045e914	stp	x29, x30, [sp, #0x50]
000000000045e918	add	x29, sp, #0x50
000000000045e91c	ldrb	w8, [x0, #0x18]
000000000045e920	cbz	w8, 0x45ea84
000000000045e924	mov	x19, x0
000000000045e928	ldr	w10, [x0, #0x1c]
000000000045e92c	cmp	w10, #0x1
000000000045e930	b.lt	0x45ea80
000000000045e934	ldp	x21, x9, [x19, #0x58]
000000000045e938	cmp	x21, x9
000000000045e93c	b.eq	0x45ea0c
000000000045e940	mov	w8, #0x0
000000000045e944	add	x20, x19, #0x78
000000000045e948	add	x22, sp, #0x8
000000000045e94c	mov	w23, #0x7c
000000000045e950	ldr	w10, [x21]
000000000045e954	ldr	w11, [x19, #0x1c]
000000000045e958	cmp	w10, w11
000000000045e95c	b.ge	0x45e9f8
000000000045e960	add	w24, w10, #0x1
000000000045e964	sub	w8, w24, w8
000000000045e968	sxtw	x1, w8
000000000045e96c	add	x0, sp, #0x8
000000000045e970	mov	w2, #0x20
000000000045e974	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000045e978	ldrb	w8, [sp, #0x1f]
000000000045e97c	sxtb	w9, w8
000000000045e980	ldp	x11, x10, [sp, #0x8]
000000000045e984	cmp	w9, #0x0
000000000045e988	csel	x8, x10, x8, lt
000000000045e98c	csel	x9, x11, x22, lt
000000000045e990	add	x8, x8, x9
000000000045e994	sturb	w23, [x8, #-0x1]
000000000045e998	ldrb	w8, [sp, #0x1f]
000000000045e99c	sxtb	w9, w8
000000000045e9a0	ldp	x10, x11, [sp, #0x8]
000000000045e9a4	cmp	w9, #0x0
000000000045e9a8	csel	x1, x10, x22, lt
000000000045e9ac	csel	x8, x11, x8, lt
000000000045e9b0	sxtw	x2, w8
000000000045e9b4	mov	x0, x20
000000000045e9b8	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000045e9bc	ldrsb	w8, [sp, #0x1f]
000000000045e9c0	tbnz	w8, #0x1f, 0x45e9d8
000000000045e9c4	and	w8, w8, #0xff
000000000045e9c8	ldr	w9, [x19, #0x70]
000000000045e9cc	add	w8, w9, w8
000000000045e9d0	str	w8, [x19, #0x70]
000000000045e9d4	b	0x45e9f0
000000000045e9d8	ldr	w8, [sp, #0x10]
000000000045e9dc	ldr	w9, [x19, #0x70]
000000000045e9e0	add	w8, w9, w8
000000000045e9e4	str	w8, [x19, #0x70]
000000000045e9e8	ldr	x0, [sp, #0x8]
000000000045e9ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045e9f0	ldr	x9, [x19, #0x60]
000000000045e9f4	mov	x8, x24
000000000045e9f8	add	x21, x21, #0x4
000000000045e9fc	cmp	x21, x9
000000000045ea00	b.ne	0x45e950
000000000045ea04	ldr	w10, [x19, #0x1c]
000000000045ea08	b	0x45ea10
000000000045ea0c	mov	w8, #0x0
000000000045ea10	sub	w8, w10, w8
000000000045ea14	sxtw	x1, w8
000000000045ea18	add	x20, sp, #0x8
000000000045ea1c	add	x0, sp, #0x8
000000000045ea20	mov	w2, #0x20
000000000045ea24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000045ea28	add	x0, x19, #0x78
000000000045ea2c	ldrb	w8, [sp, #0x1f]
000000000045ea30	sxtb	w9, w8
000000000045ea34	ldp	x10, x11, [sp, #0x8]
000000000045ea38	cmp	w9, #0x0
000000000045ea3c	csel	x1, x10, x20, lt
000000000045ea40	csel	x8, x11, x8, lt
000000000045ea44	sxtw	x2, w8
000000000045ea48	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000045ea4c	ldrsb	w8, [sp, #0x1f]
000000000045ea50	tbnz	w8, #0x1f, 0x45ea68
000000000045ea54	and	w8, w8, #0xff
000000000045ea58	ldr	w9, [x19, #0x70]
000000000045ea5c	add	w8, w9, w8
000000000045ea60	str	w8, [x19, #0x70]
000000000045ea64	b	0x45ea80
000000000045ea68	ldr	w8, [sp, #0x10]
000000000045ea6c	ldr	w9, [x19, #0x70]
000000000045ea70	add	w8, w9, w8
000000000045ea74	str	w8, [x19, #0x70]
000000000045ea78	ldr	x0, [sp, #0x8]
000000000045ea7c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045ea80	strb	wzr, [x19, #0x18]
000000000045ea84	ldp	x29, x30, [sp, #0x50]
000000000045ea88	ldp	x20, x19, [sp, #0x40]
000000000045ea8c	ldp	x22, x21, [sp, #0x30]
000000000045ea90	ldp	x24, x23, [sp, #0x20]
000000000045ea94	add	sp, sp, #0x60
000000000045ea98	ret
000000000045ea9c	b	0x45eaa0
000000000045eaa0	mov	x19, x0
000000000045eaa4	ldrsb	w8, [sp, #0x1f]
000000000045eaa8	tbz	w8, #0x1f, 0x45eab4
000000000045eaac	ldr	x0, [sp, #0x8]
000000000045eab0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045eab4	mov	x0, x19
000000000045eab8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::SetVerticalRule(int)`

- **符号原名**：`__ZN8ccOutput15SetVerticalRuleEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
000000000045e068	stp	x22, x21, [sp, #-0x30]!
000000000045e06c	stp	x20, x19, [sp, #0x10]
000000000045e070	stp	x29, x30, [sp, #0x20]
000000000045e074	add	x29, sp, #0x20
000000000045e078	mov	x19, x0
000000000045e07c	cbnz	w1, 0x45e084
000000000045e080	ldr	w1, [x19, #0x1c]
000000000045e084	mov	x8, x19
000000000045e088	ldp	x0, x10, [x8, #0x58]!
000000000045e08c	mov	x9, x0
000000000045e090	cmp	x0, x10
000000000045e094	b.eq	0x45e0b4
000000000045e098	ldr	w11, [x9]
000000000045e09c	cmp	w11, w1
000000000045e0a0	b.eq	0x45e0b4
000000000045e0a4	add	x9, x9, #0x4
000000000045e0a8	cmp	x9, x10
000000000045e0ac	b.ne	0x45e098
000000000045e0b0	mov	x9, x10
000000000045e0b4	cmp	x9, x10
000000000045e0b8	b.ne	0x45e16c
000000000045e0bc	mov	x9, x19
000000000045e0c0	ldr	x11, [x9, #0x68]!
000000000045e0c4	ldur	w20, [x9, #-0x4c]
000000000045e0c8	cmp	x10, x11
000000000045e0cc	b.hs	0x45e0dc
000000000045e0d0	str	w20, [x10], #0x4
000000000045e0d4	str	x10, [x19, #0x60]
000000000045e0d8	b	0x45e16c
000000000045e0dc	sub	x12, x10, x0
000000000045e0e0	asr	x21, x12, #2
000000000045e0e4	add	x12, x21, #0x1
000000000045e0e8	lsr	x13, x12, #62
000000000045e0ec	cbnz	x13, 0x45e17c
000000000045e0f0	mov	x8, #0x7ffffffffffffffc
000000000045e0f4	sub	x11, x11, x0
000000000045e0f8	asr	x13, x11, #1
000000000045e0fc	cmp	x13, x12
000000000045e100	csel	x12, x13, x12, hi
000000000045e104	cmp	x11, x8
000000000045e108	mov	x8, #0x3fffffffffffffff
000000000045e10c	csel	x1, x12, x8, lo
000000000045e110	cbz	x1, 0x45e128
000000000045e114	mov	x0, x9
000000000045e118	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000045e11c	mov	x8, x0
000000000045e120	ldp	x0, x10, [x19, #0x58]
000000000045e124	b	0x45e12c
000000000045e128	mov	x8, #0x0
000000000045e12c	add	x9, x8, x21, lsl #2
000000000045e130	add	x8, x8, x1, lsl #2
000000000045e134	mov	x11, x9
000000000045e138	str	w20, [x11], #0x4
000000000045e13c	cmp	x10, x0
000000000045e140	b.eq	0x45e150
000000000045e144	ldr	w12, [x10, #-0x4]!
000000000045e148	str	w12, [x9, #-0x4]!
000000000045e14c	b	0x45e13c
000000000045e150	stp	x9, x11, [x19, #0x58]
000000000045e154	str	x8, [x19, #0x68]
000000000045e158	cbz	x0, 0x45e16c
000000000045e15c	ldp	x29, x30, [sp, #0x20]
000000000045e160	ldp	x20, x19, [sp, #0x10]
000000000045e164	ldp	x22, x21, [sp], #0x30
000000000045e168	b	0x889280 ; symbol stub for: __ZdlPv
000000000045e16c	ldp	x29, x30, [sp, #0x20]
000000000045e170	ldp	x20, x19, [sp, #0x10]
000000000045e174	ldp	x22, x21, [sp], #0x30
000000000045e178	ret
000000000045e17c	mov	x0, x8
000000000045e180	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `ccOutput::AdvanceFormatString()`

- **符号原名**：`__ZN8ccOutput19AdvanceFormatStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
000000000045ee48	sub	sp, sp, #0x50
000000000045ee4c	stp	x22, x21, [sp, #0x20]
000000000045ee50	stp	x20, x19, [sp, #0x30]
000000000045ee54	stp	x29, x30, [sp, #0x40]
000000000045ee58	add	x29, sp, #0x40
000000000045ee5c	mov	x20, x0
000000000045ee60	ldrsb	w8, [x0, #0x37]
000000000045ee64	tbnz	w8, #0x1f, 0x45ef14
000000000045ee68	and	x8, x8, #0xff
000000000045ee6c	cbz	x8, 0x45ef1c
000000000045ee70	add	x19, x20, #0x20
000000000045ee74	mov	x0, x19
000000000045ee78	mov	w1, #0x1
000000000045ee7c	mov	w2, #0x0
000000000045ee80	bl	__ZL11FindPercentRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEElb
000000000045ee84	tbnz	w0, #0x1f, 0x45ef24
000000000045ee88	mov	w21, w0
000000000045ee8c	mov	x0, sp
000000000045ee90	add	x4, sp, #0x18
000000000045ee94	mov	x1, x19
000000000045ee98	mov	x2, #0x0
000000000045ee9c	mov	x3, x21
000000000045eea0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000045eea4	add	x22, x20, #0x38
000000000045eea8	ldrsb	w8, [x20, #0x4f]
000000000045eeac	tbz	w8, #0x1f, 0x45eeb8
000000000045eeb0	ldr	x0, [x22]
000000000045eeb4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045eeb8	ldr	q0, [sp]
000000000045eebc	str	q0, [x22]
000000000045eec0	ldr	x8, [sp, #0x10]
000000000045eec4	str	x8, [x22, #0x10]
000000000045eec8	mov	x0, sp
000000000045eecc	add	x4, sp, #0x18
000000000045eed0	mov	x1, x19
000000000045eed4	mov	x2, x21
000000000045eed8	mov	x3, #-0x1
000000000045eedc	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000045eee0	ldrsb	w8, [x20, #0x37]
000000000045eee4	tbz	w8, #0x1f, 0x45eef0
000000000045eee8	ldr	x0, [x19]
000000000045eeec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045eef0	ldr	q0, [sp]
000000000045eef4	str	q0, [x19]
000000000045eef8	ldr	x8, [sp, #0x10]
000000000045eefc	str	x8, [x19, #0x10]
000000000045ef00	ldp	x29, x30, [sp, #0x40]
000000000045ef04	ldp	x20, x19, [sp, #0x30]
000000000045ef08	ldp	x22, x21, [sp, #0x20]
000000000045ef0c	add	sp, sp, #0x50
000000000045ef10	ret
000000000045ef14	ldr	x8, [x20, #0x28]
000000000045ef18	cbnz	x8, 0x45ee70
000000000045ef1c	add	x0, x20, #0x38
000000000045ef20	b	0x45ef34
000000000045ef24	add	x0, x20, #0x38
000000000045ef28	mov	x1, x19
000000000045ef2c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045ef30	mov	x0, x19
000000000045ef34	mov	x1, #0x0
000000000045ef38	mov	x2, #-0x1
000000000045ef3c	ldp	x29, x30, [sp, #0x40]
000000000045ef40	ldp	x20, x19, [sp, #0x30]
000000000045ef44	ldp	x22, x21, [sp, #0x20]
000000000045ef48	add	sp, sp, #0x50
000000000045ef4c	b	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
```

### `ccOutput::Format(char const*, ...)`

- **符号原名**：`__ZN8ccOutput6FormatEPKcz`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
000000000045f07c	sub	sp, sp, #0x50
000000000045f080	stp	x20, x19, [sp, #0x30]
000000000045f084	stp	x29, x30, [sp, #0x40]
000000000045f088	add	x29, sp, #0x40
000000000045f08c	mov	x20, x1
000000000045f090	mov	x19, x0
000000000045f094	add	x8, x29, #0x10
000000000045f098	stur	x8, [x29, #-0x18]
000000000045f09c	strb	wzr, [sp, #0xf]
000000000045f0a0	add	x0, sp, #0x10
000000000045f0a4	add	x2, sp, #0xf
000000000045f0a8	mov	w1, #0x100
000000000045f0ac	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEEC2EmRKc
000000000045f0b0	ldp	x0, x8, [sp, #0x10]
000000000045f0b4	mvn	x9, x0
000000000045f0b8	add	x1, x8, x9
000000000045f0bc	ldur	x3, [x29, #-0x18]
000000000045f0c0	mov	x2, x20
000000000045f0c4	bl	0x889c70 ; symbol stub for: _vsnprintf
000000000045f0c8	mov	x2, x0
000000000045f0cc	tbz	w0, #0x1f, 0x45f124
000000000045f0d0	ldp	x0, x8, [sp, #0x10]
000000000045f0d4	sub	x1, x8, x0
000000000045f0d8	strb	wzr, [sp, #0xf]
000000000045f0dc	cmp	x1, #0x1
000000000045f0e0	b.lt	0x45f0f8
000000000045f0e4	add	x0, sp, #0x10
000000000045f0e8	add	x2, sp, #0xf
000000000045f0ec	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE8__appendEmRKc
000000000045f0f0	ldp	x0, x8, [sp, #0x10]
000000000045f0f4	b	0x45f108
000000000045f0f8	tbz	x1, #0x3f, 0x45f108
000000000045f0fc	lsl	x8, x1, #1
000000000045f100	add	x8, x0, x8
000000000045f104	str	x8, [sp, #0x18]
000000000045f108	mvn	x9, x0
000000000045f10c	add	x1, x8, x9
000000000045f110	ldur	x3, [x29, #-0x18]
000000000045f114	mov	x2, x20
000000000045f118	bl	0x889c70 ; symbol stub for: _vsnprintf
000000000045f11c	tbnz	w0, #0x1f, 0x45f0d0
000000000045f120	mov	x2, x0
000000000045f124	ldr	x1, [sp, #0x10]
000000000045f128	mov	x0, x19
000000000045f12c	bl	__ZN8ccOutput36SendSimpleStringSegmentContainingCRsEPKci
000000000045f130	ldr	x0, [sp, #0x10]
000000000045f134	cbz	x0, 0x45f140
000000000045f138	str	x0, [sp, #0x18]
000000000045f13c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045f140	mov	x0, x19
000000000045f144	ldp	x29, x30, [sp, #0x40]
000000000045f148	ldp	x20, x19, [sp, #0x30]
000000000045f14c	add	sp, sp, #0x50
000000000045f150	ret
000000000045f154	b	0x45f158
000000000045f158	mov	x19, x0
000000000045f15c	ldr	x0, [sp, #0x10]
000000000045f160	cbz	x0, 0x45f16c
000000000045f164	str	x0, [sp, #0x18]
000000000045f168	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045f16c	mov	x0, x19
000000000045f170	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::ccOutput(ccOutput const&)`

- **符号原名**：`__ZN8ccOutputC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
000000000045d870	stp	x24, x23, [sp, #-0x40]!
000000000045d874	stp	x22, x21, [sp, #0x10]
000000000045d878	stp	x20, x19, [sp, #0x20]
000000000045d87c	stp	x29, x30, [sp, #0x30]
000000000045d880	add	x29, sp, #0x30
000000000045d884	mov	x21, x1
000000000045d888	mov	x19, x0
000000000045d88c	bl	__ZN8ccObjectC2Ev
000000000045d890	mov	x20, x0
000000000045d894	strb	wzr, [x20, #0x18]!
000000000045d898	movi.2d	v0, #0000000000000000
000000000045d89c	stur	q0, [x0, #0x1c]
000000000045d8a0	stur	q0, [x0, #0x2c]
000000000045d8a4	stur	q0, [x0, #0x3c]
000000000045d8a8	stur	xzr, [x0, #0x4c]
000000000045d8ac	stur	q0, [x0, #0x58]
000000000045d8b0	adrp	x8, 1387 ; 0x9c8000
000000000045d8b4	add	x8, x8, #0xea0
000000000045d8b8	stur	q0, [x0, #0x68]
000000000045d8bc	str	x8, [x0]
000000000045d8c0	adrp	x8, 1351 ; 0x9a4000
000000000045d8c4	ldr	x8, [x8, #0xa10] ; literal pool symbol address: __ZTVNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
000000000045d8c8	add	x9, x8, #0x18
000000000045d8cc	mov	x22, x0
000000000045d8d0	str	x9, [x22, #0x78]!
000000000045d8d4	add	x8, x8, #0x40
000000000045d8d8	mov	x23, x0
000000000045d8dc	str	x8, [x23, #0x80]!
000000000045d8e0	mov	x0, x23
000000000045d8e4	mov	x1, #0x0
000000000045d8e8	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
000000000045d8ec	str	xzr, [x19, #0x108]
000000000045d8f0	mov	w8, #-0x1
000000000045d8f4	str	w8, [x19, #0x110]
000000000045d8f8	mov	x0, x19
000000000045d8fc	mov	x1, #0x0
000000000045d900	bl	__ZN8ccOutput4InitEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
000000000045d904	mov	x0, x19
000000000045d908	mov	x1, x21
000000000045d90c	bl	__ZN8ccOutputaSERKS_
000000000045d910	strb	wzr, [x19, #0x118]
000000000045d914	mov	x0, x19
000000000045d918	ldp	x29, x30, [sp, #0x30]
000000000045d91c	ldp	x20, x19, [sp, #0x20]
000000000045d920	ldp	x22, x21, [sp, #0x10]
000000000045d924	ldp	x24, x23, [sp], #0x40
000000000045d928	ret
000000000045d92c	mov	x21, x0
000000000045d930	mov	x0, x23
000000000045d934	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000045d938	b	0x45d948
000000000045d93c	mov	x21, x0
000000000045d940	mov	x0, x22
000000000045d944	bl	0x888f38 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED1Ev
000000000045d948	mov	x0, x20
000000000045d94c	bl	__ZN14ccOutput_stateD2Ev
000000000045d950	mov	x0, x19
000000000045d954	bl	__ZN8ccObjectD2Ev
000000000045d958	mov	x0, x21
000000000045d95c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::ccOutput(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)`

- **符号原名**：`__ZN8ccOutputC2EPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
000000000045da24	stp	x24, x23, [sp, #-0x40]!
000000000045da28	stp	x22, x21, [sp, #0x10]
000000000045da2c	stp	x20, x19, [sp, #0x20]
000000000045da30	stp	x29, x30, [sp, #0x30]
000000000045da34	add	x29, sp, #0x30
000000000045da38	mov	x21, x1
000000000045da3c	mov	x19, x0
000000000045da40	bl	__ZN8ccObjectC2Ev
000000000045da44	mov	x20, x0
000000000045da48	strb	wzr, [x20, #0x18]!
000000000045da4c	movi.2d	v0, #0000000000000000
000000000045da50	stur	q0, [x0, #0x1c]
000000000045da54	stur	q0, [x0, #0x2c]
000000000045da58	stur	q0, [x0, #0x3c]
000000000045da5c	stur	xzr, [x0, #0x4c]
000000000045da60	stur	q0, [x0, #0x58]
000000000045da64	adrp	x8, 1387 ; 0x9c8000
000000000045da68	add	x8, x8, #0xea0
000000000045da6c	stur	q0, [x0, #0x68]
000000000045da70	str	x8, [x0]
000000000045da74	adrp	x8, 1351 ; 0x9a4000
000000000045da78	ldr	x8, [x8, #0xa10] ; literal pool symbol address: __ZTVNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
000000000045da7c	add	x9, x8, #0x18
000000000045da80	mov	x22, x0
000000000045da84	str	x9, [x22, #0x78]!
000000000045da88	add	x8, x8, #0x40
000000000045da8c	mov	x23, x0
000000000045da90	str	x8, [x23, #0x80]!
000000000045da94	mov	x0, x23
000000000045da98	mov	x1, #0x0
000000000045da9c	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
000000000045daa0	str	xzr, [x19, #0x108]
000000000045daa4	mov	w8, #-0x1
000000000045daa8	str	w8, [x19, #0x110]
000000000045daac	mov	x0, x19
000000000045dab0	mov	x1, x21
000000000045dab4	bl	__ZN8ccOutput4InitEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
000000000045dab8	mov	x0, x19
000000000045dabc	ldp	x29, x30, [sp, #0x30]
000000000045dac0	ldp	x20, x19, [sp, #0x20]
000000000045dac4	ldp	x22, x21, [sp, #0x10]
000000000045dac8	ldp	x24, x23, [sp], #0x40
000000000045dacc	ret
000000000045dad0	mov	x21, x0
000000000045dad4	mov	x0, x22
000000000045dad8	bl	0x888f38 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED1Ev
000000000045dadc	b	0x45daec
000000000045dae0	mov	x21, x0
000000000045dae4	mov	x0, x23
000000000045dae8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000045daec	mov	x0, x20
000000000045daf0	bl	__ZN14ccOutput_stateD2Ev
000000000045daf4	mov	x0, x19
000000000045daf8	bl	__ZN8ccObjectD2Ev
000000000045dafc	mov	x0, x21
000000000045db00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::ccOutput()`

- **符号原名**：`__ZN8ccOutputC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000045d684	stp	x22, x21, [sp, #-0x30]!
000000000045d688	stp	x20, x19, [sp, #0x10]
000000000045d68c	stp	x29, x30, [sp, #0x20]
000000000045d690	add	x29, sp, #0x20
000000000045d694	mov	x19, x0
000000000045d698	bl	__ZN8ccObjectC2Ev
000000000045d69c	mov	x20, x0
000000000045d6a0	strb	wzr, [x20, #0x18]!
000000000045d6a4	movi.2d	v0, #0000000000000000
000000000045d6a8	stur	q0, [x0, #0x1c]
000000000045d6ac	stur	q0, [x0, #0x2c]
000000000045d6b0	stur	q0, [x0, #0x3c]
000000000045d6b4	stur	xzr, [x0, #0x4c]
000000000045d6b8	stur	q0, [x0, #0x58]
000000000045d6bc	adrp	x8, 1387 ; 0x9c8000
000000000045d6c0	add	x8, x8, #0xea0
000000000045d6c4	stur	q0, [x0, #0x68]
000000000045d6c8	str	x8, [x0]
000000000045d6cc	adrp	x8, 1351 ; 0x9a4000
000000000045d6d0	ldr	x8, [x8, #0xa10] ; literal pool symbol address: __ZTVNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
000000000045d6d4	add	x9, x8, #0x18
000000000045d6d8	mov	x21, x0
000000000045d6dc	str	x9, [x21, #0x78]!
000000000045d6e0	add	x8, x8, #0x40
000000000045d6e4	mov	x22, x0
000000000045d6e8	str	x8, [x22, #0x80]!
000000000045d6ec	mov	x0, x22
000000000045d6f0	mov	x1, #0x0
000000000045d6f4	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
000000000045d6f8	str	xzr, [x19, #0x108]
000000000045d6fc	mov	w8, #-0x1
000000000045d700	str	w8, [x19, #0x110]
000000000045d704	mov	x0, x19
000000000045d708	mov	x1, #0x0
000000000045d70c	bl	__ZN8ccOutput4InitEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
000000000045d710	mov	x0, x19
000000000045d714	ldp	x29, x30, [sp, #0x20]
000000000045d718	ldp	x20, x19, [sp, #0x10]
000000000045d71c	ldp	x22, x21, [sp], #0x30
000000000045d720	ret
000000000045d724	mov	x22, x0
000000000045d728	mov	x0, x21
000000000045d72c	bl	0x888f38 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED1Ev
000000000045d730	b	0x45d744
000000000045d734	mov	x8, x22
000000000045d738	mov	x22, x0
000000000045d73c	mov	x0, x8
000000000045d740	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000045d744	mov	x0, x20
000000000045d748	bl	__ZN14ccOutput_stateD2Ev
000000000045d74c	mov	x0, x19
000000000045d750	bl	__ZN8ccObjectD2Ev
000000000045d754	mov	x0, x22
000000000045d758	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::Init(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)`

- **符号原名**：`__ZN8ccOutput4InitEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
000000000045d75c	stp	x22, x21, [sp, #-0x30]!
000000000045d760	stp	x20, x19, [sp, #0x10]
000000000045d764	stp	x29, x30, [sp, #0x20]
000000000045d768	add	x29, sp, #0x20
000000000045d76c	mov	x20, x1
000000000045d770	mov	x19, x0
000000000045d774	str	wzr, [x0, #0x50]
000000000045d778	str	wzr, [x0, #0x1c]
000000000045d77c	mov	w8, #0x1
000000000045d780	strb	w8, [x0, #0x18]
000000000045d784	add	x0, x0, #0x20
000000000045d788	str	xzr, [x19, #0x70]
000000000045d78c	mov	x1, #0x0
000000000045d790	mov	x2, #-0x1
000000000045d794	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045d798	add	x0, x19, #0x38
000000000045d79c	mov	x1, #0x0
000000000045d7a0	mov	x2, #-0x1
000000000045d7a4	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045d7a8	strb	wzr, [x19, #0x118]
000000000045d7ac	cbz	x20, 0x45d7f0
000000000045d7b0	add	x0, x19, #0x78
000000000045d7b4	bl	0x888f38 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED1Ev
000000000045d7b8	adrp	x8, 1351 ; 0x9a4000
000000000045d7bc	ldr	x8, [x8, #0xa10] ; literal pool symbol address: __ZTVNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
000000000045d7c0	add	x9, x8, #0x40
000000000045d7c4	mov	x21, x19
000000000045d7c8	str	x9, [x21, #0x80]!
000000000045d7cc	add	x8, x8, #0x18
000000000045d7d0	str	x8, [x19, #0x78]
000000000045d7d4	mov	x0, x21
000000000045d7d8	mov	x1, x20
000000000045d7dc	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
000000000045d7e0	str	xzr, [x19, #0x108]
000000000045d7e4	mov	w8, #-0x1
000000000045d7e8	str	w8, [x19, #0x110]
000000000045d7ec	b	0x45d7fc
000000000045d7f0	ldr	w8, [x19, #0x74]
000000000045d7f4	add	w8, w8, #0x1
000000000045d7f8	str	w8, [x19, #0x74]
000000000045d7fc	ldp	x29, x30, [sp, #0x20]
000000000045d800	ldp	x20, x19, [sp, #0x10]
000000000045d804	ldp	x22, x21, [sp], #0x30
000000000045d808	ret
000000000045d80c	mov	x19, x0
000000000045d810	mov	x0, x21
000000000045d814	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000045d818	mov	x0, x19
000000000045d81c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::operator=(ccOutput const&)`

- **符号原名**：`__ZN8ccOutputaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000045d960	stp	x20, x19, [sp, #-0x20]!
000000000045d964	stp	x29, x30, [sp, #0x10]
000000000045d968	add	x29, sp, #0x10
000000000045d96c	mov	x20, x1
000000000045d970	mov	x19, x0
000000000045d974	ldr	w8, [x1, #0x74]
000000000045d978	cbnz	w8, 0x45d984
000000000045d97c	add	x0, x20, #0x78
000000000045d980	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045d984	ldr	w8, [x19, #0x74]
000000000045d988	cbnz	w8, 0x45d998
000000000045d98c	add	x0, x19, #0x78
000000000045d990	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045d994	ldr	w8, [x19, #0x74]
000000000045d998	add	w8, w8, #0x1
000000000045d99c	str	w8, [x19, #0x74]
000000000045d9a0	mov	x8, x20
000000000045d9a4	ldr	x9, [x8, #0x78]!
000000000045d9a8	ldur	x9, [x9, #-0x18]
000000000045d9ac	add	x8, x8, x9
000000000045d9b0	ldr	x1, [x8, #0x28]
000000000045d9b4	mov	x0, x19
000000000045d9b8	mov	w2, #0x0
000000000045d9bc	mov	x3, #0x0
000000000045d9c0	mov	x4, #0x0
000000000045d9c4	bl	__ZN8ccOutput9SetStreamEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEEbPS5_Pb
000000000045d9c8	ldr	x8, [x20, #0x18]
000000000045d9cc	str	x8, [x19, #0x18]
000000000045d9d0	add	x0, x19, #0x20
000000000045d9d4	add	x1, x20, #0x20
000000000045d9d8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045d9dc	add	x0, x19, #0x38
000000000045d9e0	add	x1, x20, #0x38
000000000045d9e4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045d9e8	ldr	w8, [x20, #0x50]
000000000045d9ec	str	w8, [x19, #0x50]
000000000045d9f0	cmp	x19, x20
000000000045d9f4	b.eq	0x45da0c
000000000045d9f8	add	x0, x19, #0x58
000000000045d9fc	ldp	x1, x2, [x20, #0x58]
000000000045da00	sub	x8, x2, x1
000000000045da04	asr	x3, x8, #2
000000000045da08	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000045da0c	ldr	x8, [x20, #0x70]
000000000045da10	str	x8, [x19, #0x70]
000000000045da14	ldp	x29, x30, [sp, #0x10]
000000000045da18	ldp	x20, x19, [sp], #0x20
000000000045da1c	ret
```

### `ccOutput::SetStream(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*, bool, std::__1::basic_streambuf<char, std::__1::char_traits<char>>**, bool*)`

- **符号原名**：`__ZN8ccOutput9SetStreamEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEEbPS5_Pb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000045ddd4	stp	x24, x23, [sp, #-0x40]!
000000000045ddd8	stp	x22, x21, [sp, #0x10]
000000000045dddc	stp	x20, x19, [sp, #0x20]
000000000045dde0	stp	x29, x30, [sp, #0x30]
000000000045dde4	add	x29, sp, #0x30
000000000045dde8	mov	x22, x4
000000000045ddec	mov	x23, x3
000000000045ddf0	mov	x19, x2
000000000045ddf4	mov	x21, x1
000000000045ddf8	mov	x20, x0
000000000045ddfc	ldr	w8, [x0, #0x74]
000000000045de00	cbz	w8, 0x45de68
000000000045de04	cbz	x21, 0x45de74
000000000045de08	cbz	x23, 0x45de30
000000000045de0c	mov	x8, x20
000000000045de10	ldr	x9, [x8, #0x78]!
000000000045de14	ldur	x9, [x9, #-0x18]
000000000045de18	add	x9, x8, x9
000000000045de1c	ldr	x9, [x9, #0x28]
000000000045de20	str	x9, [x23]
000000000045de24	ldrb	w9, [x8, #0xa0]
000000000045de28	strb	w9, [x22]
000000000045de2c	strb	wzr, [x8, #0xa0]
000000000045de30	mov	x0, x20
000000000045de34	mov	w1, #0x1
000000000045de38	bl	__ZN8ccOutput10DisconnectEb
000000000045de3c	mov	x0, x20
000000000045de40	mov	x1, x21
000000000045de44	bl	__ZN8ccOutput4InitEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
000000000045de48	ldrb	w8, [x20, #0x118]
000000000045de4c	orr	w8, w8, w19
000000000045de50	strb	w8, [x20, #0x118]
000000000045de54	ldp	x29, x30, [sp, #0x30]
000000000045de58	ldp	x20, x19, [sp, #0x20]
000000000045de5c	ldp	x22, x21, [sp, #0x10]
000000000045de60	ldp	x24, x23, [sp], #0x40
000000000045de64	ret
000000000045de68	add	x0, x20, #0x78
000000000045de6c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045de70	cbnz	x21, 0x45de08
000000000045de74	adrp	x8, 1351 ; 0x9a4000
000000000045de78	ldr	x8, [x8, #0x748] ; literal pool symbol address: __ZNSt3__14clogE
000000000045de7c	ldr	x9, [x8]
000000000045de80	ldur	x9, [x9, #-0x18]
000000000045de84	add	x8, x8, x9
000000000045de88	ldr	x21, [x8, #0x28]
000000000045de8c	cbnz	x23, 0x45de0c
000000000045de90	b	0x45de30
```

### `ccOutput::Disconnect(bool)`

- **符号原名**：`__ZN8ccOutput10DisconnectEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
000000000045df10	stp	x20, x19, [sp, #-0x20]!
000000000045df14	stp	x29, x30, [sp, #0x10]
000000000045df18	add	x29, sp, #0x10
000000000045df1c	mov	x20, x1
000000000045df20	mov	x19, x0
000000000045df24	ldr	w8, [x0, #0x74]
000000000045df28	cbnz	w8, 0x45df3c
000000000045df2c	add	x0, x19, #0x78
000000000045df30	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045df34	mov	w8, #0x1
000000000045df38	str	w8, [x19, #0x74]
000000000045df3c	ldrb	w8, [x19, #0x118]
000000000045df40	cbz	w8, 0x45df6c
000000000045df44	mov	x8, x19
000000000045df48	ldr	x9, [x8, #0x78]!
000000000045df4c	ldur	x9, [x9, #-0x18]
000000000045df50	add	x8, x8, x9
000000000045df54	ldr	x0, [x8, #0x28]
000000000045df58	cbz	x0, 0x45df68
000000000045df5c	ldr	x8, [x0]
000000000045df60	ldr	x8, [x8, #0x8]
000000000045df64	blr	x8
000000000045df68	strb	wzr, [x19, #0x118]
000000000045df6c	cbz	w20, 0x45dfac
000000000045df70	add	x0, x19, #0x78
000000000045df74	bl	0x888f38 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED1Ev
000000000045df78	adrp	x8, 1351 ; 0x9a4000
000000000045df7c	ldr	x8, [x8, #0xa10] ; literal pool symbol address: __ZTVNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
000000000045df80	add	x9, x8, #0x40
000000000045df84	mov	x20, x19
000000000045df88	str	x9, [x20, #0x80]!
000000000045df8c	add	x8, x8, #0x18
000000000045df90	str	x8, [x19, #0x78]
000000000045df94	mov	x0, x20
000000000045df98	mov	x1, #0x0
000000000045df9c	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
000000000045dfa0	str	xzr, [x19, #0x108]
000000000045dfa4	mov	w8, #-0x1
000000000045dfa8	str	w8, [x19, #0x110]
000000000045dfac	ldp	x29, x30, [sp, #0x10]
000000000045dfb0	ldp	x20, x19, [sp], #0x20
000000000045dfb4	ret
000000000045dfb8	mov	x19, x0
000000000045dfbc	mov	x0, x20
000000000045dfc0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000045dfc4	mov	x0, x19
000000000045dfc8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::SendSimpleStringSegmentContainingCRs(char const*, int)`

- **符号原名**：`__ZN8ccOutput36SendSimpleStringSegmentContainingCRsEPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
000000000045eabc	stp	x22, x21, [sp, #-0x30]!
000000000045eac0	stp	x20, x19, [sp, #0x10]
000000000045eac4	stp	x29, x30, [sp, #0x20]
000000000045eac8	add	x29, sp, #0x20
000000000045eacc	cbz	w2, 0x45eb4c
000000000045ead0	mov	x19, x0
000000000045ead4	ldr	w8, [x0, #0x74]
000000000045ead8	cbnz	w8, 0x45eb4c
000000000045eadc	mov	x20, x1
000000000045eae0	tbnz	w2, #0x1f, 0x45eaec
000000000045eae4	mov	w8, w2
000000000045eae8	b	0x45eb00
000000000045eaec	mov	x0, x20
000000000045eaf0	bl	0x889ba4 ; symbol stub for: _strlen
000000000045eaf4	cmp	w0, #0x1
000000000045eaf8	b.lt	0x45eb4c
000000000045eafc	sxtw	x8, w0
000000000045eb00	add	x22, x20, x8
000000000045eb04	mov	x0, x20
000000000045eb08	mov	w1, #0xa
000000000045eb0c	bl	0x889b50 ; symbol stub for: _strchr
000000000045eb10	cbz	x0, 0x45eb5c
000000000045eb14	mov	x21, x0
000000000045eb18	cmp	x0, x22
000000000045eb1c	b.hs	0x45eb5c
000000000045eb20	cmp	x21, x20
000000000045eb24	b.ls	0x45eb38
000000000045eb28	sub	w2, w21, w20
000000000045eb2c	mov	x0, x19
000000000045eb30	mov	x1, x20
000000000045eb34	bl	__ZN8ccOutput33SendSimpleStringSegmentWithoutCRsEPKci
000000000045eb38	mov	x0, x19
000000000045eb3c	bl	__ZN8ccOutput6SendCREv
000000000045eb40	add	x20, x21, #0x1
000000000045eb44	cmp	x20, x22
000000000045eb48	b.lo	0x45eb04
000000000045eb4c	ldp	x29, x30, [sp, #0x20]
000000000045eb50	ldp	x20, x19, [sp, #0x10]
000000000045eb54	ldp	x22, x21, [sp], #0x30
000000000045eb58	ret
000000000045eb5c	sub	w2, w22, w20
000000000045eb60	mov	x0, x19
000000000045eb64	mov	x1, x20
000000000045eb68	ldp	x29, x30, [sp, #0x20]
000000000045eb6c	ldp	x20, x19, [sp, #0x10]
000000000045eb70	ldp	x22, x21, [sp], #0x30
000000000045eb74	b	__ZN8ccOutput33SendSimpleStringSegmentWithoutCRsEPKci
```

### `ccOutput::operator<<(char)`

- **符号原名**：`__ZN8ccOutputlsEc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000067a54	sub	sp, sp, #0x30
0000000000067a58	stp	x20, x19, [sp, #0x10]
0000000000067a5c	stp	x29, x30, [sp, #0x20]
0000000000067a60	add	x29, sp, #0x20
0000000000067a64	mov	x20, x1
0000000000067a68	mov	x19, x0
0000000000067a6c	bl	__ZN8ccOutput10PreProcessEv
0000000000067a70	tbz	w0, #0x0, 0x67a9c
0000000000067a74	ldrsb	w8, [x19, #0x4f]
0000000000067a78	tbnz	w8, #0x1f, 0x67aac
0000000000067a7c	and	x8, x8, #0xff
0000000000067a80	cbz	x8, 0x67ab4
0000000000067a84	mov	x0, x19
0000000000067a88	mov	x1, x20
0000000000067a8c	ldp	x29, x30, [sp, #0x20]
0000000000067a90	ldp	x20, x19, [sp, #0x10]
0000000000067a94	add	sp, sp, #0x30
0000000000067a98	b	__ZN8ccOutput8DoFormatEc
0000000000067a9c	ldp	x29, x30, [sp, #0x20]
0000000000067aa0	ldp	x20, x19, [sp, #0x10]
0000000000067aa4	add	sp, sp, #0x30
0000000000067aa8	b	__ZN8ccOutput14GetDummyOutputEv
0000000000067aac	ldr	x8, [x19, #0x40]
0000000000067ab0	cbnz	x8, 0x67a84
0000000000067ab4	cmp	w20, #0xa
0000000000067ab8	b.ne	0x67ac8
0000000000067abc	mov	x0, x19
0000000000067ac0	bl	__ZN8ccOutput6SendCREv
0000000000067ac4	b	0x67adc
0000000000067ac8	add	x0, x19, #0x78
0000000000067acc	strb	w20, [sp, #0xf]
0000000000067ad0	add	x1, sp, #0xf
0000000000067ad4	mov	w2, #0x1
0000000000067ad8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000067adc	mov	x0, x19
0000000000067ae0	bl	__ZN8ccOutput11PostProcessEv
0000000000067ae4	mov	x0, x19
0000000000067ae8	ldp	x29, x30, [sp, #0x20]
0000000000067aec	ldp	x20, x19, [sp, #0x10]
0000000000067af0	add	sp, sp, #0x30
0000000000067af4	ret
```

### `ccOutput::GetFileStreambuf(char const*, ccOutput::AppendMode)`

- **符号原名**：`__ZN8ccOutput16GetFileStreambufEPKcNS_10AppendModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000045dd1c	stp	x22, x21, [sp, #-0x30]!
000000000045dd20	stp	x20, x19, [sp, #0x10]
000000000045dd24	stp	x29, x30, [sp, #0x20]
000000000045dd28	add	x29, sp, #0x20
000000000045dd2c	cbz	x0, 0x45dd80
000000000045dd30	mov	x20, x0
000000000045dd34	ldrb	w8, [x0]
000000000045dd38	cbz	w8, 0x45dd80
000000000045dd3c	mov	x21, x1
000000000045dd40	mov	w0, #0x198
000000000045dd44	bl	0x889298 ; symbol stub for: __Znwm
000000000045dd48	mov	x19, x0
000000000045dd4c	bl	0x888de8 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEEC1Ev
000000000045dd50	mov	w8, #0x11
000000000045dd54	mov	w9, #0x30
000000000045dd58	cmp	w21, #0x0
000000000045dd5c	csel	w2, w9, w8, eq
000000000045dd60	mov	x0, x19
000000000045dd64	mov	x1, x20
000000000045dd68	bl	0x888dc4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEE4openEPKcj
000000000045dd6c	cbnz	x0, 0x45dd84
000000000045dd70	ldr	x8, [x19]
000000000045dd74	ldr	x8, [x8, #0x8]
000000000045dd78	mov	x0, x19
000000000045dd7c	blr	x8
000000000045dd80	mov	x19, #0x0
000000000045dd84	mov	x0, x19
000000000045dd88	ldp	x29, x30, [sp, #0x20]
000000000045dd8c	ldp	x20, x19, [sp, #0x10]
000000000045dd90	ldp	x22, x21, [sp], #0x30
000000000045dd94	ret
000000000045dd98	mov	x20, x0
000000000045dd9c	mov	x0, x19
000000000045dda0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045dda4	mov	x0, x20
000000000045dda8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput::SetStream(char const*, ccOutput::AppendMode, std::__1::basic_streambuf<char, std::__1::char_traits<char>>**, bool*)`

- **符号原名**：`__ZN8ccOutput9SetStreamEPKcNS_10AppendModeEPPNSt3__115basic_streambufIcNS3_11char_traitsIcEEEEPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000045e278	stp	x22, x21, [sp, #-0x30]!
000000000045e27c	stp	x20, x19, [sp, #0x10]
000000000045e280	stp	x29, x30, [sp, #0x20]
000000000045e284	add	x29, sp, #0x20
000000000045e288	mov	x21, x4
000000000045e28c	mov	x22, x3
000000000045e290	mov	x19, x0
000000000045e294	mov	x0, x1
000000000045e298	mov	x1, x2
000000000045e29c	bl	__ZN8ccOutput16GetFileStreambufEPKcNS_10AppendModeE
000000000045e2a0	mov	x20, x0
000000000045e2a4	cbz	x0, 0x45e2f0
000000000045e2a8	cbz	x22, 0x45e2d0
000000000045e2ac	mov	x8, x19
000000000045e2b0	ldr	x9, [x8, #0x78]!
000000000045e2b4	ldur	x9, [x9, #-0x18]
000000000045e2b8	add	x9, x8, x9
000000000045e2bc	ldr	x9, [x9, #0x28]
000000000045e2c0	str	x9, [x22]
000000000045e2c4	ldrb	w9, [x8, #0xa0]
000000000045e2c8	strb	w9, [x21]
000000000045e2cc	strb	wzr, [x8, #0xa0]
000000000045e2d0	mov	w21, #0x1
000000000045e2d4	mov	x0, x19
000000000045e2d8	mov	w1, #0x1
000000000045e2dc	bl	__ZN8ccOutput10DisconnectEb
000000000045e2e0	mov	x0, x19
000000000045e2e4	mov	x1, x20
000000000045e2e8	bl	__ZN8ccOutput4InitEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
000000000045e2ec	strb	w21, [x19, #0x118]
000000000045e2f0	cmp	x20, #0x0
000000000045e2f4	cset	w0, ne
000000000045e2f8	ldp	x29, x30, [sp, #0x20]
000000000045e2fc	ldp	x20, x19, [sp, #0x10]
000000000045e300	ldp	x22, x21, [sp], #0x30
000000000045e304	ret
```

### `ccOutput::SendSimpleStringSegmentWithoutCRs(char const*, int)`

- **符号原名**：`__ZN8ccOutput33SendSimpleStringSegmentWithoutCRsEPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000045e878	stp	x22, x21, [sp, #-0x30]!
000000000045e87c	stp	x20, x19, [sp, #0x10]
000000000045e880	stp	x29, x30, [sp, #0x20]
000000000045e884	add	x29, sp, #0x20
000000000045e888	ldr	w8, [x0, #0x74]
000000000045e88c	cbnz	w8, 0x45e8e0
000000000045e890	mov	x20, x2
000000000045e894	mov	x22, x1
000000000045e898	mov	x19, x0
000000000045e89c	ldrb	w8, [x0, #0x18]
000000000045e8a0	cbz	w8, 0x45e8ac
000000000045e8a4	mov	x0, x19
000000000045e8a8	bl	__ZN8ccOutput9PutIndentEv
000000000045e8ac	add	x21, x19, #0x78
000000000045e8b0	sxtw	x2, w20
000000000045e8b4	mov	x0, x21
000000000045e8b8	mov	x1, x22
000000000045e8bc	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000045e8c0	ldr	w8, [x19, #0x70]
000000000045e8c4	add	w8, w8, w20
000000000045e8c8	str	w8, [x19, #0x70]
000000000045e8cc	ldr	w8, [x19, #0x50]
000000000045e8d0	cmp	w8, #0x1
000000000045e8d4	b.ne	0x45e8e0
000000000045e8d8	ldr	w8, [x19, #0x74]
000000000045e8dc	cbz	w8, 0x45e8f0
000000000045e8e0	ldp	x29, x30, [sp, #0x20]
000000000045e8e4	ldp	x20, x19, [sp, #0x10]
000000000045e8e8	ldp	x22, x21, [sp], #0x30
000000000045e8ec	ret
000000000045e8f0	mov	x0, x21
000000000045e8f4	ldp	x29, x30, [sp, #0x20]
000000000045e8f8	ldp	x20, x19, [sp, #0x10]
000000000045e8fc	ldp	x22, x21, [sp], #0x30
000000000045e900	b	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
```

### `ccOutput::operator<<(double)`

- **符号原名**：`__ZN8ccOutputlsEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000002399c	stp	d9, d8, [sp, #-0x30]!
00000000000239a0	stp	x20, x19, [sp, #0x10]
00000000000239a4	stp	x29, x30, [sp, #0x20]
00000000000239a8	add	x29, sp, #0x20
00000000000239ac	fmov	d8, d0
00000000000239b0	mov	x19, x0
00000000000239b4	bl	__ZN8ccOutput10PreProcessEv
00000000000239b8	tbz	w0, #0x0, 0x239e4
00000000000239bc	ldrsb	w8, [x19, #0x4f]
00000000000239c0	tbnz	w8, #0x1f, 0x239f4
00000000000239c4	and	x8, x8, #0xff
00000000000239c8	cbz	x8, 0x239fc
00000000000239cc	mov	x0, x19
00000000000239d0	fmov	d0, d8
00000000000239d4	ldp	x29, x30, [sp, #0x20]
00000000000239d8	ldp	x20, x19, [sp, #0x10]
00000000000239dc	ldp	d9, d8, [sp], #0x30
00000000000239e0	b	__ZN8ccOutput8DoFormatEd
00000000000239e4	ldp	x29, x30, [sp, #0x20]
00000000000239e8	ldp	x20, x19, [sp, #0x10]
00000000000239ec	ldp	d9, d8, [sp], #0x30
00000000000239f0	b	__ZN8ccOutput14GetDummyOutputEv
00000000000239f4	ldr	x8, [x19, #0x40]
00000000000239f8	cbnz	x8, 0x239cc
00000000000239fc	add	x0, x19, #0x78
0000000000023a00	fmov	d0, d8
0000000000023a04	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000023a08	mov	x0, x19
0000000000023a0c	bl	__ZN8ccOutput11PostProcessEv
0000000000023a10	mov	x0, x19
0000000000023a14	ldp	x29, x30, [sp, #0x20]
0000000000023a18	ldp	x20, x19, [sp, #0x10]
0000000000023a1c	ldp	d9, d8, [sp], #0x30
0000000000023a20	ret
```

### `ccOutput::ChangeIndent(int)`

- **符号原名**：`__ZN8ccOutput12ChangeIndentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000045dfe0	stp	x22, x21, [sp, #-0x30]!
000000000045dfe4	stp	x20, x19, [sp, #0x10]
000000000045dfe8	stp	x29, x30, [sp, #0x20]
000000000045dfec	add	x29, sp, #0x20
000000000045dff0	ldr	w19, [x0, #0x1c]
000000000045dff4	add	w8, w19, w1
000000000045dff8	cmp	w8, #0x0
000000000045dffc	csel	w8, w8, wzr, gt
000000000045e000	str	w8, [x0, #0x1c]
000000000045e004	tbnz	w1, #0x1f, 0x45e01c
000000000045e008	mov	x0, x19
000000000045e00c	ldp	x29, x30, [sp, #0x20]
000000000045e010	ldp	x20, x19, [sp, #0x10]
000000000045e014	ldp	x22, x21, [sp], #0x30
000000000045e018	ret
000000000045e01c	mov	x20, x0
000000000045e020	ldp	x21, x8, [x0, #0x58]
000000000045e024	cmp	x21, x8
000000000045e028	b.eq	0x45e008
000000000045e02c	ldr	w9, [x21]
000000000045e030	ldr	w10, [x20, #0x1c]
000000000045e034	cmp	w9, w10
000000000045e038	b.le	0x45e060
000000000045e03c	add	x1, x21, #0x4
000000000045e040	subs	x22, x8, x1
000000000045e044	b.eq	0x45e054
000000000045e048	mov	x0, x21
000000000045e04c	mov	x2, x22
000000000045e050	bl	0x889694 ; symbol stub for: _memmove
000000000045e054	add	x8, x21, x22
000000000045e058	str	x8, [x20, #0x60]
000000000045e05c	b	0x45e024
000000000045e060	add	x21, x21, #0x4
000000000045e064	b	0x45e024
```

### `ccOutput::Reset()`

- **符号原名**：`__ZN8ccOutput5ResetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000045effc	stp	x20, x19, [sp, #-0x20]!
000000000045f000	stp	x29, x30, [sp, #0x10]
000000000045f004	add	x29, sp, #0x10
000000000045f008	mov	x19, x0
000000000045f00c	str	wzr, [x0, #0x74]
000000000045f010	adrp	x8, 1430 ; 0x9f5000
000000000045f014	add	x8, x8, #0xa88
000000000045f018	cmp	x0, x8
000000000045f01c	b.eq	0x45f068
000000000045f020	mov	x8, x19
000000000045f024	ldr	x9, [x8, #0x78]!
000000000045f028	ldur	x9, [x9, #-0x18]
000000000045f02c	add	x0, x8, x9
000000000045f030	ldr	x8, [x0, #0x28]
000000000045f034	cbz	x8, 0x45f068
000000000045f038	mov	w1, #0x0
000000000045f03c	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
000000000045f040	add	x0, x19, #0x20
000000000045f044	mov	x1, #0x0
000000000045f048	mov	x2, #-0x1
000000000045f04c	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045f050	add	x0, x19, #0x38
000000000045f054	mov	x1, #0x0
000000000045f058	mov	x2, #-0x1
000000000045f05c	ldp	x29, x30, [sp, #0x10]
000000000045f060	ldp	x20, x19, [sp], #0x20
000000000045f064	b	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045f068	mov	w8, #0x1
000000000045f06c	str	w8, [x19, #0x74]
000000000045f070	ldp	x29, x30, [sp, #0x10]
000000000045f074	ldp	x20, x19, [sp], #0x20
000000000045f078	ret
```

### `ccOutput::operator<<(char const*)`

- **符号原名**：`__ZN8ccOutputlsEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
0000000000023ae4	stp	x20, x19, [sp, #-0x20]!
0000000000023ae8	stp	x29, x30, [sp, #0x10]
0000000000023aec	add	x29, sp, #0x10
0000000000023af0	mov	x20, x1
0000000000023af4	mov	x19, x0
0000000000023af8	bl	__ZN8ccOutput10PreProcessEv
0000000000023afc	tbz	w0, #0x0, 0x23b24
0000000000023b00	ldrsb	w8, [x19, #0x4f]
0000000000023b04	tbnz	w8, #0x1f, 0x23b30
0000000000023b08	and	x8, x8, #0xff
0000000000023b0c	cbz	x8, 0x23b38
0000000000023b10	mov	x0, x19
0000000000023b14	mov	x1, x20
0000000000023b18	ldp	x29, x30, [sp, #0x10]
0000000000023b1c	ldp	x20, x19, [sp], #0x20
0000000000023b20	b	__ZN8ccOutput8DoFormatEPKc
0000000000023b24	ldp	x29, x30, [sp, #0x10]
0000000000023b28	ldp	x20, x19, [sp], #0x20
0000000000023b2c	b	__ZN8ccOutput14GetDummyOutputEv
0000000000023b30	ldr	x8, [x19, #0x40]
0000000000023b34	cbnz	x8, 0x23b10
0000000000023b38	mov	x0, x19
0000000000023b3c	mov	x1, x20
0000000000023b40	mov	w2, #-0x1
0000000000023b44	bl	__ZN8ccOutput36SendSimpleStringSegmentContainingCRsEPKci
0000000000023b48	mov	x0, x19
0000000000023b4c	bl	__ZN8ccOutput11PostProcessEv
0000000000023b50	mov	x0, x19
0000000000023b54	ldp	x29, x30, [sp, #0x10]
0000000000023b58	ldp	x20, x19, [sp], #0x20
0000000000023b5c	ret
```

### `ccOutput::~ccOutput()`

- **符号原名**：`__ZN8ccOutputD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000045de94	stp	x20, x19, [sp, #-0x20]!
000000000045de98	stp	x29, x30, [sp, #0x10]
000000000045de9c	add	x29, sp, #0x10
000000000045dea0	mov	x19, x0
000000000045dea4	adrp	x8, 1387 ; 0x9c8000
000000000045dea8	add	x8, x8, #0xea0
000000000045deac	str	x8, [x0]
000000000045deb0	mov	w1, #0x0
000000000045deb4	bl	__ZN8ccOutput10DisconnectEb
000000000045deb8	add	x0, x19, #0x78
000000000045debc	bl	0x888f38 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED1Ev
000000000045dec0	ldr	x0, [x19, #0x58]
000000000045dec4	cbz	x0, 0x45ded0
000000000045dec8	str	x0, [x19, #0x60]
000000000045decc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045ded0	ldrsb	w8, [x19, #0x4f]
000000000045ded4	tbz	w8, #0x1f, 0x45dee0
000000000045ded8	ldr	x0, [x19, #0x38]
000000000045dedc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045dee0	ldrsb	w8, [x19, #0x37]
000000000045dee4	tbz	w8, #0x1f, 0x45def0
000000000045dee8	ldr	x0, [x19, #0x20]
000000000045deec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045def0	mov	x0, x19
000000000045def4	ldp	x29, x30, [sp, #0x10]
000000000045def8	ldp	x20, x19, [sp], #0x20
000000000045defc	b	__ZN8ccObjectD2Ev
000000000045df00	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000045df04	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000045df08	b	0x45deb8
000000000045df0c	bl	___clang_call_terminate
```

### `ccOutput::UnsetVerticalRule(int)`

- **符号原名**：`__ZN8ccOutput17UnsetVerticalRuleEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000045e184	stp	x22, x21, [sp, #-0x30]!
000000000045e188	stp	x20, x19, [sp, #0x10]
000000000045e18c	stp	x29, x30, [sp, #0x20]
000000000045e190	add	x29, sp, #0x20
000000000045e194	mov	x19, x0
000000000045e198	cbnz	w1, 0x45e1a0
000000000045e19c	ldr	w1, [x19, #0x1c]
000000000045e1a0	ldp	x20, x8, [x19, #0x58]
000000000045e1a4	cmp	x20, x8
000000000045e1a8	b.eq	0x45e1c8
000000000045e1ac	ldr	w9, [x20]
000000000045e1b0	cmp	w9, w1
000000000045e1b4	b.eq	0x45e1c8
000000000045e1b8	add	x20, x20, #0x4
000000000045e1bc	cmp	x20, x8
000000000045e1c0	b.ne	0x45e1ac
000000000045e1c4	mov	x20, x8
000000000045e1c8	cmp	x20, x8
000000000045e1cc	b.eq	0x45e1f0
000000000045e1d0	add	x1, x20, #0x4
000000000045e1d4	subs	x21, x8, x1
000000000045e1d8	b.eq	0x45e1e8
000000000045e1dc	mov	x0, x20
000000000045e1e0	mov	x2, x21
000000000045e1e4	bl	0x889694 ; symbol stub for: _memmove
000000000045e1e8	add	x8, x20, x21
000000000045e1ec	str	x8, [x19, #0x60]
000000000045e1f0	ldp	x29, x30, [sp, #0x20]
000000000045e1f4	ldp	x20, x19, [sp, #0x10]
000000000045e1f8	ldp	x22, x21, [sp], #0x30
000000000045e1fc	ret
```

### `ccOutput::operator<<(int)`

- **符号原名**：`__ZN8ccOutputlsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000023924	stp	x20, x19, [sp, #-0x20]!
0000000000023928	stp	x29, x30, [sp, #0x10]
000000000002392c	add	x29, sp, #0x10
0000000000023930	mov	x20, x1
0000000000023934	mov	x19, x0
0000000000023938	bl	__ZN8ccOutput10PreProcessEv
000000000002393c	tbz	w0, #0x0, 0x23964
0000000000023940	ldrsb	w8, [x19, #0x4f]
0000000000023944	tbnz	w8, #0x1f, 0x23970
0000000000023948	and	x8, x8, #0xff
000000000002394c	cbz	x8, 0x23978
0000000000023950	mov	x0, x19
0000000000023954	mov	x1, x20
0000000000023958	ldp	x29, x30, [sp, #0x10]
000000000002395c	ldp	x20, x19, [sp], #0x20
0000000000023960	b	__ZN8ccOutput8DoFormatEi
0000000000023964	ldp	x29, x30, [sp, #0x10]
0000000000023968	ldp	x20, x19, [sp], #0x20
000000000002396c	b	__ZN8ccOutput14GetDummyOutputEv
0000000000023970	ldr	x8, [x19, #0x40]
0000000000023974	cbnz	x8, 0x23950
0000000000023978	add	x0, x19, #0x78
000000000002397c	mov	x1, x20
0000000000023980	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000023984	mov	x0, x19
0000000000023988	bl	__ZN8ccOutput11PostProcessEv
000000000002398c	mov	x0, x19
0000000000023990	ldp	x29, x30, [sp, #0x10]
0000000000023994	ldp	x20, x19, [sp], #0x20
0000000000023998	ret
```

### `ccOutput::operator<<(unsigned long)`

- **符号原名**：`__ZN8ccOutputlsEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000054f40	stp	x20, x19, [sp, #-0x20]!
0000000000054f44	stp	x29, x30, [sp, #0x10]
0000000000054f48	add	x29, sp, #0x10
0000000000054f4c	mov	x20, x1
0000000000054f50	mov	x19, x0
0000000000054f54	bl	__ZN8ccOutput10PreProcessEv
0000000000054f58	tbz	w0, #0x0, 0x54f80
0000000000054f5c	ldrsb	w8, [x19, #0x4f]
0000000000054f60	tbnz	w8, #0x1f, 0x54f8c
0000000000054f64	and	x8, x8, #0xff
0000000000054f68	cbz	x8, 0x54f94
0000000000054f6c	mov	x0, x19
0000000000054f70	mov	x1, x20
0000000000054f74	ldp	x29, x30, [sp, #0x10]
0000000000054f78	ldp	x20, x19, [sp], #0x20
0000000000054f7c	b	__ZN8ccOutput8DoFormatEm
0000000000054f80	ldp	x29, x30, [sp, #0x10]
0000000000054f84	ldp	x20, x19, [sp], #0x20
0000000000054f88	b	__ZN8ccOutput14GetDummyOutputEv
0000000000054f8c	ldr	x8, [x19, #0x40]
0000000000054f90	cbnz	x8, 0x54f6c
0000000000054f94	add	x0, x19, #0x78
0000000000054f98	mov	x1, x20
0000000000054f9c	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000054fa0	mov	x0, x19
0000000000054fa4	bl	__ZN8ccOutput11PostProcessEv
0000000000054fa8	mov	x0, x19
0000000000054fac	ldp	x29, x30, [sp, #0x10]
0000000000054fb0	ldp	x20, x19, [sp], #0x20
0000000000054fb4	ret
```

### `ccOutput::operator<<(unsigned short)`

- **符号原名**：`__ZN8ccOutputlsEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000000670a0	stp	x20, x19, [sp, #-0x20]!
00000000000670a4	stp	x29, x30, [sp, #0x10]
00000000000670a8	add	x29, sp, #0x10
00000000000670ac	mov	x20, x1
00000000000670b0	mov	x19, x0
00000000000670b4	bl	__ZN8ccOutput10PreProcessEv
00000000000670b8	tbz	w0, #0x0, 0x670e0
00000000000670bc	ldrsb	w8, [x19, #0x4f]
00000000000670c0	tbnz	w8, #0x1f, 0x670ec
00000000000670c4	and	x8, x8, #0xff
00000000000670c8	cbz	x8, 0x670f4
00000000000670cc	mov	x0, x19
00000000000670d0	mov	x1, x20
00000000000670d4	ldp	x29, x30, [sp, #0x10]
00000000000670d8	ldp	x20, x19, [sp], #0x20
00000000000670dc	b	__ZN8ccOutput8DoFormatEt
00000000000670e0	ldp	x29, x30, [sp, #0x10]
00000000000670e4	ldp	x20, x19, [sp], #0x20
00000000000670e8	b	__ZN8ccOutput14GetDummyOutputEv
00000000000670ec	ldr	x8, [x19, #0x40]
00000000000670f0	cbnz	x8, 0x670cc
00000000000670f4	add	x0, x19, #0x78
00000000000670f8	mov	x1, x20
00000000000670fc	bl	0x888fbc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEt
0000000000067100	mov	x0, x19
0000000000067104	bl	__ZN8ccOutput11PostProcessEv
0000000000067108	mov	x0, x19
000000000006710c	ldp	x29, x30, [sp, #0x10]
0000000000067110	ldp	x20, x19, [sp], #0x20
0000000000067114	ret
```

### `ccOutput::operator<<(unsigned int)`

- **符号原名**：`__ZN8ccOutputlsEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000095080	stp	x20, x19, [sp, #-0x20]!
0000000000095084	stp	x29, x30, [sp, #0x10]
0000000000095088	add	x29, sp, #0x10
000000000009508c	mov	x20, x1
0000000000095090	mov	x19, x0
0000000000095094	bl	__ZN8ccOutput10PreProcessEv
0000000000095098	tbz	w0, #0x0, 0x950c0
000000000009509c	ldrsb	w8, [x19, #0x4f]
00000000000950a0	tbnz	w8, #0x1f, 0x950cc
00000000000950a4	and	x8, x8, #0xff
00000000000950a8	cbz	x8, 0x950d4
00000000000950ac	mov	x0, x19
00000000000950b0	mov	x1, x20
00000000000950b4	ldp	x29, x30, [sp, #0x10]
00000000000950b8	ldp	x20, x19, [sp], #0x20
00000000000950bc	b	__ZN8ccOutput8DoFormatEj
00000000000950c0	ldp	x29, x30, [sp, #0x10]
00000000000950c4	ldp	x20, x19, [sp], #0x20
00000000000950c8	b	__ZN8ccOutput14GetDummyOutputEv
00000000000950cc	ldr	x8, [x19, #0x40]
00000000000950d0	cbnz	x8, 0x950ac
00000000000950d4	add	x0, x19, #0x78
00000000000950d8	mov	x1, x20
00000000000950dc	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
00000000000950e0	mov	x0, x19
00000000000950e4	bl	__ZN8ccOutput11PostProcessEv
00000000000950e8	mov	x0, x19
00000000000950ec	ldp	x29, x30, [sp, #0x10]
00000000000950f0	ldp	x20, x19, [sp], #0x20
00000000000950f4	ret
```

### `ccOutput::operator<<(void const*)`

- **符号原名**：`__ZN8ccOutputlsEPKv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000009ced4	stp	x20, x19, [sp, #-0x20]!
000000000009ced8	stp	x29, x30, [sp, #0x10]
000000000009cedc	add	x29, sp, #0x10
000000000009cee0	mov	x20, x1
000000000009cee4	mov	x19, x0
000000000009cee8	bl	__ZN8ccOutput10PreProcessEv
000000000009ceec	tbz	w0, #0x0, 0x9cf14
000000000009cef0	ldrsb	w8, [x19, #0x4f]
000000000009cef4	tbnz	w8, #0x1f, 0x9cf20
000000000009cef8	and	x8, x8, #0xff
000000000009cefc	cbz	x8, 0x9cf28
000000000009cf00	mov	x0, x19
000000000009cf04	mov	x1, x20
000000000009cf08	ldp	x29, x30, [sp, #0x10]
000000000009cf0c	ldp	x20, x19, [sp], #0x20
000000000009cf10	b	__ZN8ccOutput8DoFormatEPKv
000000000009cf14	ldp	x29, x30, [sp, #0x10]
000000000009cf18	ldp	x20, x19, [sp], #0x20
000000000009cf1c	b	__ZN8ccOutput14GetDummyOutputEv
000000000009cf20	ldr	x8, [x19, #0x40]
000000000009cf24	cbnz	x8, 0x9cf00
000000000009cf28	add	x0, x19, #0x78
000000000009cf2c	mov	x1, x20
000000000009cf30	bl	0x888f50 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEPKv
000000000009cf34	mov	x0, x19
000000000009cf38	bl	__ZN8ccOutput11PostProcessEv
000000000009cf3c	mov	x0, x19
000000000009cf40	ldp	x29, x30, [sp, #0x10]
000000000009cf44	ldp	x20, x19, [sp], #0x20
000000000009cf48	ret
```

### `ccOutput::Resume()`

- **符号原名**：`__ZN8ccOutput6ResumeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000045e200	stp	x20, x19, [sp, #-0x20]!
000000000045e204	stp	x29, x30, [sp, #0x10]
000000000045e208	add	x29, sp, #0x10
000000000045e20c	ldr	w8, [x0, #0x74]
000000000045e210	cbz	w8, 0x45e268
000000000045e214	mov	x19, x0
000000000045e218	subs	w8, w8, #0x1
000000000045e21c	str	w8, [x0, #0x74]
000000000045e220	b.ne	0x45e25c
000000000045e224	ldr	x8, [x19, #0x78]!
000000000045e228	ldur	x8, [x8, #-0x18]
000000000045e22c	add	x0, x19, x8
000000000045e230	mov	w1, #0x0
000000000045e234	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
000000000045e238	sub	x0, x19, #0x58
000000000045e23c	mov	x1, #0x0
000000000045e240	mov	x2, #-0x1
000000000045e244	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045e248	sub	x0, x19, #0x40
000000000045e24c	mov	x1, #0x0
000000000045e250	mov	x2, #-0x1
000000000045e254	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000045e258	ldur	w8, [x19, #-0x4]
000000000045e25c	cmp	w8, #0x0
000000000045e260	cset	w0, eq
000000000045e264	b	0x45e26c
000000000045e268	mov	w0, #0x1
000000000045e26c	ldp	x29, x30, [sp, #0x10]
000000000045e270	ldp	x20, x19, [sp], #0x20
000000000045e274	ret
```

### `ccOutput::SendCR()`

- **符号原名**：`__ZN8ccOutput6SendCREv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000045e800	stp	x22, x21, [sp, #-0x30]!
000000000045e804	stp	x20, x19, [sp, #0x10]
000000000045e808	stp	x29, x30, [sp, #0x20]
000000000045e80c	add	x29, sp, #0x20
000000000045e810	ldr	w8, [x0, #0x74]
000000000045e814	cbnz	w8, 0x45e854
000000000045e818	mov	x20, x0
000000000045e81c	add	x19, x0, #0x78
000000000045e820	adrp	x1, 1210 ; 0x918000
000000000045e824	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000045e828	mov	w21, #0x1
000000000045e82c	mov	x0, x19
000000000045e830	mov	w2, #0x1
000000000045e834	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000045e838	strb	w21, [x20, #0x18]
000000000045e83c	str	wzr, [x20, #0x70]
000000000045e840	ldr	w8, [x20, #0x50]
000000000045e844	cmp	w8, #0x1
000000000045e848	b.hi	0x45e854
000000000045e84c	ldr	w8, [x20, #0x74]
000000000045e850	cbz	w8, 0x45e864
000000000045e854	ldp	x29, x30, [sp, #0x20]
000000000045e858	ldp	x20, x19, [sp, #0x10]
000000000045e85c	ldp	x22, x21, [sp], #0x30
000000000045e860	ret
000000000045e864	mov	x0, x19
000000000045e868	ldp	x29, x30, [sp, #0x20]
000000000045e86c	ldp	x20, x19, [sp, #0x10]
000000000045e870	ldp	x22, x21, [sp], #0x30
000000000045e874	b	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
```

### `ccOutput::PreProcess()`

- **符号原名**：`__ZN8ccOutput10PreProcessEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000045ef50	stp	x20, x19, [sp, #-0x20]!
000000000045ef54	stp	x29, x30, [sp, #0x10]
000000000045ef58	add	x29, sp, #0x10
000000000045ef5c	ldr	w8, [x0, #0x74]
000000000045ef60	cbz	w8, 0x45ef6c
000000000045ef64	mov	w0, #0x0
000000000045ef68	b	0x45efbc
000000000045ef6c	mov	x19, x0
000000000045ef70	mov	x20, x0
000000000045ef74	ldr	x8, [x20, #0x78]!
000000000045ef78	ldur	x8, [x8, #-0x18]
000000000045ef7c	add	x0, x20, x8
000000000045ef80	ldr	w8, [x0, #0x20]
000000000045ef84	cbz	w8, 0x45efa8
000000000045ef88	mov	w1, #0x0
000000000045ef8c	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
000000000045ef90	mov	w0, #0x0
000000000045ef94	ldr	x8, [x20]
000000000045ef98	ldur	x8, [x8, #-0x18]
000000000045ef9c	add	x8, x20, x8
000000000045efa0	ldr	w8, [x8, #0x20]
000000000045efa4	cbnz	w8, 0x45efbc
000000000045efa8	ldrb	w8, [x19, #0x18]
000000000045efac	cbz	w8, 0x45efb8
000000000045efb0	mov	x0, x19
000000000045efb4	bl	__ZN8ccOutput9PutIndentEv
000000000045efb8	mov	w0, #0x1
000000000045efbc	ldp	x29, x30, [sp, #0x10]
000000000045efc0	ldp	x20, x19, [sp], #0x20
000000000045efc4	ret
```

### `ccOutput::operator<<(unsigned char)`

- **符号原名**：`__ZN8ccOutputlsEh`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000067c398	stp	x20, x19, [sp, #-0x20]!
000000000067c39c	stp	x29, x30, [sp, #0x10]
000000000067c3a0	add	x29, sp, #0x10
000000000067c3a4	mov	x20, x1
000000000067c3a8	mov	x19, x0
000000000067c3ac	bl	__ZN8ccOutput10PreProcessEv
000000000067c3b0	tbz	w0, #0x0, 0x67c3d8
000000000067c3b4	ldrsb	w8, [x19, #0x4f]
000000000067c3b8	tbnz	w8, #0x1f, 0x67c3e4
000000000067c3bc	and	x8, x8, #0xff
000000000067c3c0	cbz	x8, 0x67c3ec
000000000067c3c4	mov	x0, x19
000000000067c3c8	mov	x1, x20
000000000067c3cc	ldp	x29, x30, [sp, #0x10]
000000000067c3d0	ldp	x20, x19, [sp], #0x20
000000000067c3d4	b	__ZN8ccOutput8DoFormatEh
000000000067c3d8	ldp	x29, x30, [sp, #0x10]
000000000067c3dc	ldp	x20, x19, [sp], #0x20
000000000067c3e0	b	__ZN8ccOutput14GetDummyOutputEv
000000000067c3e4	ldr	x8, [x19, #0x40]
000000000067c3e8	cbnz	x8, 0x67c3c4
000000000067c3ec	add	x0, x19, #0x78
000000000067c3f0	mov	x1, x20
000000000067c3f4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000067c3f8	mov	x0, x19
000000000067c3fc	bl	__ZN8ccOutput11PostProcessEv
000000000067c400	mov	x0, x19
000000000067c404	ldp	x29, x30, [sp, #0x10]
000000000067c408	ldp	x20, x19, [sp], #0x20
000000000067c40c	ret
```

### `ccOutput::operator<<(long)`

- **符号原名**：`__ZN8ccOutputlsEl`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000006d9de8	stp	x20, x19, [sp, #-0x20]!
00000000006d9dec	stp	x29, x30, [sp, #0x10]
00000000006d9df0	add	x29, sp, #0x10
00000000006d9df4	mov	x20, x1
00000000006d9df8	mov	x19, x0
00000000006d9dfc	bl	__ZN8ccOutput10PreProcessEv
00000000006d9e00	tbz	w0, #0x0, 0x6d9e28
00000000006d9e04	ldrsb	w8, [x19, #0x4f]
00000000006d9e08	tbnz	w8, #0x1f, 0x6d9e34
00000000006d9e0c	and	x8, x8, #0xff
00000000006d9e10	cbz	x8, 0x6d9e3c
00000000006d9e14	mov	x0, x19
00000000006d9e18	mov	x1, x20
00000000006d9e1c	ldp	x29, x30, [sp, #0x10]
00000000006d9e20	ldp	x20, x19, [sp], #0x20
00000000006d9e24	b	__ZN8ccOutput8DoFormatEl
00000000006d9e28	ldp	x29, x30, [sp, #0x10]
00000000006d9e2c	ldp	x20, x19, [sp], #0x20
00000000006d9e30	b	__ZN8ccOutput14GetDummyOutputEv
00000000006d9e34	ldr	x8, [x19, #0x40]
00000000006d9e38	cbnz	x8, 0x6d9e14
00000000006d9e3c	add	x0, x19, #0x78
00000000006d9e40	mov	x1, x20
00000000006d9e44	bl	0x888f98 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEl
00000000006d9e48	mov	x0, x19
00000000006d9e4c	bl	__ZN8ccOutput11PostProcessEv
00000000006d9e50	mov	x0, x19
00000000006d9e54	ldp	x29, x30, [sp, #0x10]
00000000006d9e58	ldp	x20, x19, [sp], #0x20
00000000006d9e5c	ret
```

### `ccOutput::DoFormat(unsigned short)`

- **符号原名**：`__ZN8ccOutput8DoFormatEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000006f9f4	sub	sp, sp, #0x30
000000000006f9f8	stp	x20, x19, [sp, #0x10]
000000000006f9fc	stp	x29, x30, [sp, #0x20]
000000000006fa00	add	x29, sp, #0x20
000000000006fa04	mov	x8, x1
000000000006fa08	mov	x19, x0
000000000006fa0c	add	x1, x0, #0x38
000000000006fa10	ldrsb	w9, [x0, #0x4f]
000000000006fa14	tbz	w9, #0x1f, 0x6fa1c
000000000006fa18	ldr	x1, [x1]
000000000006fa1c	mov	w8, w8
000000000006fa20	str	x8, [sp]
000000000006fa24	mov	x0, x19
000000000006fa28	bl	__ZN8ccOutput6FormatEPKcz
000000000006fa2c	mov	x0, x19
000000000006fa30	bl	__ZN8ccOutput19AdvanceFormatStringEv
000000000006fa34	mov	x0, x19
000000000006fa38	ldp	x29, x30, [sp, #0x20]
000000000006fa3c	ldp	x20, x19, [sp, #0x10]
000000000006fa40	add	sp, sp, #0x30
000000000006fa44	ret
```

### `ccOutput::DoFormat(char)`

- **符号原名**：`__ZN8ccOutput8DoFormatEc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000006fa48	sub	sp, sp, #0x30
000000000006fa4c	stp	x20, x19, [sp, #0x10]
000000000006fa50	stp	x29, x30, [sp, #0x20]
000000000006fa54	add	x29, sp, #0x20
000000000006fa58	mov	x8, x1
000000000006fa5c	mov	x19, x0
000000000006fa60	add	x1, x0, #0x38
000000000006fa64	ldrsb	w9, [x0, #0x4f]
000000000006fa68	tbz	w9, #0x1f, 0x6fa70
000000000006fa6c	ldr	x1, [x1]
000000000006fa70	sxtw	x8, w8
000000000006fa74	str	x8, [sp]
000000000006fa78	mov	x0, x19
000000000006fa7c	bl	__ZN8ccOutput6FormatEPKcz
000000000006fa80	mov	x0, x19
000000000006fa84	bl	__ZN8ccOutput19AdvanceFormatStringEv
000000000006fa88	mov	x0, x19
000000000006fa8c	ldp	x29, x30, [sp, #0x20]
000000000006fa90	ldp	x20, x19, [sp, #0x10]
000000000006fa94	add	sp, sp, #0x30
000000000006fa98	ret
```

### `ccOutput::DoFormat(unsigned char)`

- **符号原名**：`__ZN8ccOutput8DoFormatEh`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000680be4	sub	sp, sp, #0x30
0000000000680be8	stp	x20, x19, [sp, #0x10]
0000000000680bec	stp	x29, x30, [sp, #0x20]
0000000000680bf0	add	x29, sp, #0x20
0000000000680bf4	mov	x8, x1
0000000000680bf8	mov	x19, x0
0000000000680bfc	add	x1, x0, #0x38
0000000000680c00	ldrsb	w9, [x0, #0x4f]
0000000000680c04	tbz	w9, #0x1f, 0x680c0c
0000000000680c08	ldr	x1, [x1]
0000000000680c0c	mov	w8, w8
0000000000680c10	str	x8, [sp]
0000000000680c14	mov	x0, x19
0000000000680c18	bl	__ZN8ccOutput6FormatEPKcz
0000000000680c1c	mov	x0, x19
0000000000680c20	bl	__ZN8ccOutput19AdvanceFormatStringEv
0000000000680c24	mov	x0, x19
0000000000680c28	ldp	x29, x30, [sp, #0x20]
0000000000680c2c	ldp	x20, x19, [sp, #0x10]
0000000000680c30	add	sp, sp, #0x30
0000000000680c34	ret
```

### `ccOutput::DoFormat(int)`

- **符号原名**：`__ZN8ccOutput8DoFormatEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000023db0	sub	sp, sp, #0x30
0000000000023db4	stp	x20, x19, [sp, #0x10]
0000000000023db8	stp	x29, x30, [sp, #0x20]
0000000000023dbc	add	x29, sp, #0x20
0000000000023dc0	mov	x19, x0
0000000000023dc4	add	x8, x0, #0x38
0000000000023dc8	ldrsb	w9, [x0, #0x4f]
0000000000023dcc	tbz	w9, #0x1f, 0x23dd4
0000000000023dd0	ldr	x8, [x8]
0000000000023dd4	str	x1, [sp]
0000000000023dd8	mov	x0, x19
0000000000023ddc	mov	x1, x8
0000000000023de0	bl	__ZN8ccOutput6FormatEPKcz
0000000000023de4	mov	x0, x19
0000000000023de8	bl	__ZN8ccOutput19AdvanceFormatStringEv
0000000000023dec	mov	x0, x19
0000000000023df0	ldp	x29, x30, [sp, #0x20]
0000000000023df4	ldp	x20, x19, [sp, #0x10]
0000000000023df8	add	sp, sp, #0x30
0000000000023dfc	ret
```

### `ccOutput::DoFormat(char const*)`

- **符号原名**：`__ZN8ccOutput8DoFormatEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000023e4c	sub	sp, sp, #0x30
0000000000023e50	stp	x20, x19, [sp, #0x10]
0000000000023e54	stp	x29, x30, [sp, #0x20]
0000000000023e58	add	x29, sp, #0x20
0000000000023e5c	mov	x19, x0
0000000000023e60	add	x8, x0, #0x38
0000000000023e64	ldrsb	w9, [x0, #0x4f]
0000000000023e68	tbz	w9, #0x1f, 0x23e70
0000000000023e6c	ldr	x8, [x8]
0000000000023e70	str	x1, [sp]
0000000000023e74	mov	x0, x19
0000000000023e78	mov	x1, x8
0000000000023e7c	bl	__ZN8ccOutput6FormatEPKcz
0000000000023e80	mov	x0, x19
0000000000023e84	bl	__ZN8ccOutput19AdvanceFormatStringEv
0000000000023e88	mov	x0, x19
0000000000023e8c	ldp	x29, x30, [sp, #0x20]
0000000000023e90	ldp	x20, x19, [sp, #0x10]
0000000000023e94	add	sp, sp, #0x30
0000000000023e98	ret
```


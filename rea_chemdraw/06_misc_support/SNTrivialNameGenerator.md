# 类反汇编规范：`SNTrivialNameGenerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNTrivialNameGenerator::Add(SNQueryGroupConfig const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool const&, bool const&, bool const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 21 | Medium |
| `SNTrivialNameGenerator::GetTrivialName(bool, ccMolecule const&, ccMolecule const&, ccSet const&, ccSet const&) const` | 163 | Complex |
| `SNTrivialNameGenerator::~SNTrivialNameGenerator()` | 18 | Medium |
| `SNTrivialNameGenerator::~SNTrivialNameGenerator()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNTrivialNameGenerator::GetTrivialName(bool, ccMolecule const&, ccMolecule const&, ccSet const&, ccSet const&) const`

- **符号原名**：`__ZNK22SNTrivialNameGenerator14GetTrivialNameEbRK10ccMoleculeS2_RK5ccSetS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：163 行

```asm
0000000000326788	stp	x28, x27, [sp, #-0x60]!
000000000032678c	stp	x26, x25, [sp, #0x10]
0000000000326790	stp	x24, x23, [sp, #0x20]
0000000000326794	stp	x22, x21, [sp, #0x30]
0000000000326798	stp	x20, x19, [sp, #0x40]
000000000032679c	stp	x29, x30, [sp, #0x50]
00000000003267a0	add	x29, sp, #0x50
00000000003267a4	sub	sp, sp, #0x7f0
00000000003267a8	stp	x2, x4, [sp, #0x18]
00000000003267ac	ldp	x19, x8, [x0, #0x8]
00000000003267b0	cmp	x19, x8
00000000003267b4	b.eq	0x326990
00000000003267b8	mov	x21, x5
00000000003267bc	mov	x25, x3
00000000003267c0	mov	x23, x1
00000000003267c4	mov	x24, x0
00000000003267c8	add	x8, sp, #0x30
00000000003267cc	add	x26, x8, #0x320
00000000003267d0	add	x27, x8, #0x3d0
00000000003267d4	add	x8, x8, #0x698
00000000003267d8	str	x8, [sp, #0x28]
00000000003267dc	str	w1, [sp, #0x14]
00000000003267e0	str	x0, [sp, #0x8]
00000000003267e4	ldrb	w8, [x19, #0x689]
00000000003267e8	cbz	w23, 0x3267fc
00000000003267ec	cbz	w8, 0x3267fc
00000000003267f0	mov	w8, #0x1
00000000003267f4	ldp	x20, x28, [sp, #0x18]
00000000003267f8	b	0x326804
00000000003267fc	mov	x20, x25
0000000000326800	mov	x28, x21
0000000000326804	cmp	w8, #0x0
0000000000326808	cset	w2, ne
000000000032680c	mov	x0, x19
0000000000326810	mov	x1, x20
0000000000326814	bl	__ZNK18SNQueryGroupConfig18QualifiesForSearchERK10ccMoleculeb
0000000000326818	cbz	w0, 0x326980
000000000032681c	mov	x24, x21
0000000000326820	add	x0, sp, #0x30
0000000000326824	mov	x1, x19
0000000000326828	bl	__ZN12SNQueryGroupC1ERK18SNQueryGroupConfig
000000000032682c	add	x0, sp, #0x30
0000000000326830	mov	x1, x20
0000000000326834	mov	x2, #0x0
0000000000326838	mov	x3, #0x0
000000000032683c	mov	x4, #0x0
0000000000326840	mov	x5, #0x0
0000000000326844	bl	__ZN12SNQueryGroup12MatchesQueryERK10ccMoleculePK5ccSetS5_PKiS5_
0000000000326848	cbz	w0, 0x32696c
000000000032684c	ldr	x22, [sp, #0x6c0]
0000000000326850	ldr	x8, [sp, #0x28]
0000000000326854	cmp	x22, x8
0000000000326858	b.eq	0x32696c
000000000032685c	ldr	x21, [x22, #0x28]
0000000000326860	ldr	x8, [x22, #0x30]
0000000000326864	cmp	x21, x8
0000000000326868	b.eq	0x326930
000000000032686c	ldr	w0, [sp, #0x3a4]
0000000000326870	tbz	w0, #0x1f, 0x326880
0000000000326874	mov	x0, x26
0000000000326878	bl	__ZNK5ccSet14CountTotalBitsEv
000000000032687c	str	w0, [sp, #0x3a4]
0000000000326880	cmp	w0, #0x1
0000000000326884	b.lt	0x3268bc
0000000000326888	ldr	w23, [x28, #0x54]
000000000032688c	tbz	w23, #0x1f, 0x3268b4
0000000000326890	mov	x0, x28
0000000000326894	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000326898	mov	x23, x0
000000000032689c	str	w0, [x28, #0x54]
00000000003268a0	ldr	w0, [sp, #0x3a4]
00000000003268a4	tbz	w0, #0x1f, 0x3268b4
00000000003268a8	mov	x0, x26
00000000003268ac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003268b0	str	w0, [sp, #0x3a4]
00000000003268b4	cmp	w23, w0
00000000003268b8	b.ne	0x326928
00000000003268bc	mov	x0, x28
00000000003268c0	mov	w1, #-0x1
00000000003268c4	bl	__ZNK5ccSet7NextMemEi
00000000003268c8	mov	x23, x0
00000000003268cc	mov	w20, #0x0
00000000003268d0	cmn	w23, #0x1
00000000003268d4	b.eq	0x326924
00000000003268d8	tbnz	w20, #0x0, 0x326924
00000000003268dc	ldr	x8, [x21, #0xc0]
00000000003268e0	ldr	w20, [x8, w23, sxtw #2]
00000000003268e4	tbnz	w20, #0x1f, 0x3268f8
00000000003268e8	mov	x0, x26
00000000003268ec	mov	x1, x20
00000000003268f0	bl	__ZNK5ccSet5IsMemEi
00000000003268f4	tbz	w0, #0x0, 0x326900
00000000003268f8	mov	w20, #0x0
00000000003268fc	b	0x326910
0000000000326900	mov	x0, x27
0000000000326904	mov	x1, x20
0000000000326908	bl	__ZNK5ccSet5IsMemEi
000000000032690c	mov	x20, x0
0000000000326910	mov	x0, x28
0000000000326914	mov	x1, x23
0000000000326918	bl	__ZNK5ccSet7NextMemEi
000000000032691c	mov	x23, x0
0000000000326920	b	0x3268d0
0000000000326924	tbz	w20, #0x0, 0x326998
0000000000326928	add	x21, x21, #0x180
000000000032692c	b	0x326860
0000000000326930	ldr	x9, [x22, #0x8]
0000000000326934	cbz	x9, 0x326948
0000000000326938	mov	x8, x9
000000000032693c	ldr	x9, [x9]
0000000000326940	cbnz	x9, 0x326938
0000000000326944	b	0x32695c
0000000000326948	ldr	x8, [x22, #0x10]
000000000032694c	ldr	x9, [x8]
0000000000326950	cmp	x9, x22
0000000000326954	mov	x22, x8
0000000000326958	b.ne	0x326948
000000000032695c	mov	x22, x8
0000000000326960	ldr	x9, [sp, #0x28]
0000000000326964	cmp	x8, x9
0000000000326968	b.ne	0x32685c
000000000032696c	add	x0, sp, #0x30
0000000000326970	bl	__ZN12SNQueryGroupD1Ev
0000000000326974	mov	x21, x24
0000000000326978	ldr	w23, [sp, #0x14]
000000000032697c	ldr	x24, [sp, #0x8]
0000000000326980	add	x19, x19, #0x6d8
0000000000326984	ldr	x8, [x24, #0x10]
0000000000326988	cmp	x19, x8
000000000032698c	b.ne	0x3267e4
0000000000326990	mov	x20, #0x0
0000000000326994	b	0x3269b8
0000000000326998	mov	w0, #0x858
000000000032699c	bl	0x889298 ; symbol stub for: __Znwm
00000000003269a0	mov	x20, x0
00000000003269a4	mov	x1, x19
00000000003269a8	mov	x2, x21
00000000003269ac	bl	__ZN13SNTrivialNameC2ERK17SNTrivialNameSpecRK12SNQueryMatch
00000000003269b0	add	x0, sp, #0x30
00000000003269b4	bl	__ZN12SNQueryGroupD1Ev
00000000003269b8	mov	x0, x20
00000000003269bc	add	sp, sp, #0x7f0
00000000003269c0	ldp	x29, x30, [sp, #0x50]
00000000003269c4	ldp	x20, x19, [sp, #0x40]
00000000003269c8	ldp	x22, x21, [sp, #0x30]
00000000003269cc	ldp	x24, x23, [sp, #0x20]
00000000003269d0	ldp	x26, x25, [sp, #0x10]
00000000003269d4	ldp	x28, x27, [sp], #0x60
00000000003269d8	ret
00000000003269dc	mov	x19, x0
00000000003269e0	mov	x0, x20
00000000003269e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003269e8	b	0x326a04
00000000003269ec	b	0x326a00
00000000003269f0	b	0x326a00
00000000003269f4	b	0x326a00
00000000003269f8	b	0x326a00
00000000003269fc	b	0x326a00
0000000000326a00	mov	x19, x0
0000000000326a04	add	x0, sp, #0x30
0000000000326a08	bl	__ZN12SNQueryGroupD1Ev
0000000000326a0c	mov	x0, x19
0000000000326a10	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameGenerator::Add(SNQueryGroupConfig const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool const&, bool const&, bool const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN22SNTrivialNameGenerator3AddERK18SNQueryGroupConfigRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKbSD_SD_SB_SB_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003265f8	stp	x20, x19, [sp, #-0x20]!
00000000003265fc	stp	x29, x30, [sp, #0x10]
0000000000326600	add	x29, sp, #0x10
0000000000326604	sub	sp, sp, #0x6e0
0000000000326608	add	x19, x0, #0x8
000000000032660c	add	x0, sp, #0x8
0000000000326610	bl	__ZN17SNTrivialNameSpecC2ERK18SNQueryGroupConfigRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKbSD_SD_SB_SB_
0000000000326614	add	x1, sp, #0x8
0000000000326618	mov	x0, x19
000000000032661c	bl	__ZNSt3__16vectorI17SNTrivialNameSpecNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
0000000000326620	add	x0, sp, #0x8
0000000000326624	bl	__ZN17SNTrivialNameSpecD2Ev
0000000000326628	add	sp, sp, #0x6e0
000000000032662c	ldp	x29, x30, [sp, #0x10]
0000000000326630	ldp	x20, x19, [sp], #0x20
0000000000326634	ret
0000000000326638	mov	x19, x0
000000000032663c	add	x0, sp, #0x8
0000000000326640	bl	__ZN17SNTrivialNameSpecD2Ev
0000000000326644	mov	x0, x19
0000000000326648	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameGenerator::~SNTrivialNameGenerator()`

- **符号原名**：`__ZN22SNTrivialNameGeneratorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000055beb8	sub	sp, sp, #0x30
000000000055bebc	stp	x20, x19, [sp, #0x10]
000000000055bec0	stp	x29, x30, [sp, #0x20]
000000000055bec4	add	x29, sp, #0x20
000000000055bec8	mov	x19, x0
000000000055becc	adrp	x8, 1136 ; 0x9cb000
000000000055bed0	add	x8, x8, #0x3d0
000000000055bed4	add	x8, x8, #0x10
000000000055bed8	mov	x9, x0
000000000055bedc	str	x8, [x9], #0x8
000000000055bee0	str	x9, [sp, #0x8]
000000000055bee4	add	x0, sp, #0x8
000000000055bee8	bl	__ZNSt3__16vectorI17SNTrivialNameSpecNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000055beec	mov	x0, x19
000000000055bef0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055bef4	ldp	x29, x30, [sp, #0x20]
000000000055bef8	ldp	x20, x19, [sp, #0x10]
000000000055befc	add	sp, sp, #0x30
000000000055bf00	ret
```

### `SNTrivialNameGenerator::~SNTrivialNameGenerator()`

- **符号原名**：`__ZN22SNTrivialNameGeneratorD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000554b10	sub	sp, sp, #0x30
0000000000554b14	stp	x20, x19, [sp, #0x10]
0000000000554b18	stp	x29, x30, [sp, #0x20]
0000000000554b1c	add	x29, sp, #0x20
0000000000554b20	mov	x19, x0
0000000000554b24	adrp	x8, 1143 ; 0x9cb000
0000000000554b28	add	x8, x8, #0x3d0
0000000000554b2c	add	x8, x8, #0x10
0000000000554b30	mov	x9, x0
0000000000554b34	str	x8, [x9], #0x8
0000000000554b38	str	x9, [sp, #0x8]
0000000000554b3c	add	x0, sp, #0x8
0000000000554b40	bl	__ZNSt3__16vectorI17SNTrivialNameSpecNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000554b44	mov	x0, x19
0000000000554b48	ldp	x29, x30, [sp, #0x20]
0000000000554b4c	ldp	x20, x19, [sp, #0x10]
0000000000554b50	add	sp, sp, #0x30
0000000000554b54	ret
```


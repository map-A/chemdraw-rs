# 类反汇编规范：`MDLSDFileWriter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSDFileWriter::MDLSDFileWriter(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, MDLConnTabVersion)` | 11 | Medium |
| `MDLSDFileWriter::MDLSDFileWriter(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, MDLConnTabVersion)` | 11 | Medium |
| `MDLSDFileWriter::~MDLSDFileWriter()` | 17 | Medium |
| `MDLSDFileWriter::~MDLSDFileWriter()` | 1 | Trivial/Inline |
| `MDLSDFileWriter::~MDLSDFileWriter()` | 5 | Medium |
| `MDLSDFileWriter::WriteMol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 22 | Medium |
| `MDLSDFileWriter::WriteData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int const*)` | 473 | Complex |
| `MDLSDFileWriter::Terminate()` | 38 | Complex |
| `MDLSDFileWriter::SetVersion(MDLConnTabVersion)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSDFileWriter::WriteData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int const*)`

- **符号原名**：`__ZN15MDLSDFileWriter9WriteDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_PKi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：473 行

```asm
00000000005164b0	sub	sp, sp, #0xb0
00000000005164b4	stp	x28, x27, [sp, #0x50]
00000000005164b8	stp	x26, x25, [sp, #0x60]
00000000005164bc	stp	x24, x23, [sp, #0x70]
00000000005164c0	stp	x22, x21, [sp, #0x80]
00000000005164c4	stp	x20, x19, [sp, #0x90]
00000000005164c8	stp	x29, x30, [sp, #0xa0]
00000000005164cc	add	x29, sp, #0xa0
00000000005164d0	mov	x23, x3
00000000005164d4	mov	x22, x2
00000000005164d8	mov	x20, x1
00000000005164dc	mov	x27, x0
00000000005164e0	ldrsb	w8, [x2, #0x17]
00000000005164e4	tbnz	w8, #0x1f, 0x5164f4
00000000005164e8	and	x8, x8, #0xff
00000000005164ec	cbnz	x8, 0x5164fc
00000000005164f0	b	0x516b30
00000000005164f4	ldr	x8, [x22, #0x8]
00000000005164f8	cbz	x8, 0x516b30
00000000005164fc	ldrb	w8, [x20, #0x17]
0000000000516500	sxtb	w9, w8
0000000000516504	ldr	x10, [x20, #0x8]
0000000000516508	cmp	w9, #0x0
000000000051650c	csel	x8, x10, x8, lt
0000000000516510	cbz	x8, 0x516b30
0000000000516514	add	x26, x27, #0x20
0000000000516518	mov	x0, x26
000000000051651c	mov	x1, x20
0000000000516520	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE4findIS6_EENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
0000000000516524	add	x8, x27, #0x28
0000000000516528	cmp	x8, x0
000000000051652c	b.ne	0x516b30
0000000000516530	ldr	x0, [x27, #0x10]
0000000000516534	adrp	x1, 1047 ; 0x92d000
0000000000516538	add	x1, x1, #0xc66 ; literal pool for: ">  <"
000000000051653c	mov	w2, #0x4
0000000000516540	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516544	ldrb	w8, [x20, #0x17]
0000000000516548	sxtb	w9, w8
000000000051654c	ldp	x10, x11, [x20]
0000000000516550	cmp	w9, #0x0
0000000000516554	csel	x1, x10, x20, lt
0000000000516558	csel	x2, x11, x8, lt
000000000051655c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516560	adrp	x1, 1023 ; 0x915000
0000000000516564	add	x1, x1, #0xe09 ; literal pool for: ">"
0000000000516568	mov	w2, #0x1
000000000051656c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516570	cbz	x23, 0x5165e0
0000000000516574	ldr	x0, [x27, #0x10]
0000000000516578	adrp	x1, 1025 ; 0x917000
000000000051657c	add	x1, x1, #0x12b ; literal pool for: " ("
0000000000516580	mov	w2, #0x2
0000000000516584	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516588	mov	x24, x0
000000000051658c	ldr	w0, [x23]
0000000000516590	add	x19, sp, #0x30
0000000000516594	add	x8, sp, #0x30
0000000000516598	mov	x1, #0x0
000000000051659c	bl	__ZN2cs8NumToStrEiPKc
00000000005165a0	ldrb	w8, [sp, #0x47]
00000000005165a4	sxtb	w9, w8
00000000005165a8	ldp	x10, x11, [sp, #0x30]
00000000005165ac	cmp	w9, #0x0
00000000005165b0	csel	x1, x10, x19, lt
00000000005165b4	csel	x2, x11, x8, lt
00000000005165b8	mov	x0, x24
00000000005165bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005165c0	adrp	x1, 1024 ; 0x916000
00000000005165c4	add	x1, x1, #0x395 ; literal pool for: ")"
00000000005165c8	mov	w2, #0x1
00000000005165cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005165d0	ldrsb	w8, [sp, #0x47]
00000000005165d4	tbz	w8, #0x1f, 0x5165e0
00000000005165d8	ldr	x0, [sp, #0x30]
00000000005165dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005165e0	ldr	x23, [x27, #0x10]
00000000005165e4	add	x19, sp, #0x30
00000000005165e8	add	x8, sp, #0x30
00000000005165ec	bl	__Z10GetTextEOLv
00000000005165f0	ldrb	w8, [sp, #0x47]
00000000005165f4	sxtb	w9, w8
00000000005165f8	ldp	x10, x11, [sp, #0x30]
00000000005165fc	cmp	w9, #0x0
0000000000516600	csel	x1, x10, x19, lt
0000000000516604	csel	x2, x11, x8, lt
0000000000516608	mov	x0, x23
000000000051660c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516610	ldrsb	w8, [sp, #0x47]
0000000000516614	tbz	w8, #0x1f, 0x516620
0000000000516618	ldr	x0, [sp, #0x30]
000000000051661c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000516620	ldrsb	w8, [x22, #0x17]
0000000000516624	tbnz	w8, #0x1f, 0x51664c
0000000000516628	and	x8, x8, #0xff
000000000051662c	cbz	x8, 0x516654
0000000000516630	add	x8, sp, #0x30
0000000000516634	bl	__Z10GetTextEOLv
0000000000516638	ldrsb	w8, [x22, #0x17]
000000000051663c	tbnz	w8, #0x1f, 0x51669c
0000000000516640	and	x8, x8, #0xff
0000000000516644	mov	x21, x22
0000000000516648	b	0x5166a0
000000000051664c	ldr	x8, [x22, #0x8]
0000000000516650	cbnz	x8, 0x516630
0000000000516654	ldr	x0, [x27, #0x10]
0000000000516658	adrp	x1, 1027 ; 0x919000
000000000051665c	add	x1, x1, #0xc5f ; literal pool for: "."
0000000000516660	mov	w2, #0x1
0000000000516664	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516668	mov	x22, x0
000000000051666c	add	x19, sp, #0x30
0000000000516670	add	x8, sp, #0x30
0000000000516674	bl	__Z10GetTextEOLv
0000000000516678	ldrb	w8, [sp, #0x47]
000000000051667c	sxtb	w9, w8
0000000000516680	ldp	x10, x11, [sp, #0x30]
0000000000516684	cmp	w9, #0x0
0000000000516688	csel	x1, x10, x19, lt
000000000051668c	csel	x2, x11, x8, lt
0000000000516690	mov	x0, x22
0000000000516694	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516698	b	0x516ac8
000000000051669c	ldp	x21, x8, [x22]
00000000005166a0	ldrb	w9, [sp, #0x47]
00000000005166a4	sxtb	w19, w9
00000000005166a8	ldp	x23, x10, [sp, #0x30]
00000000005166ac	cmp	w19, #0x0
00000000005166b0	add	x11, sp, #0x30
00000000005166b4	csel	x24, x23, x11, lt
00000000005166b8	csel	x25, x10, x9, lt
00000000005166bc	stp	x20, x27, [sp, #0x8]
00000000005166c0	str	x26, [sp]
00000000005166c4	cbz	x25, 0x516b50
00000000005166c8	add	x28, x21, x8
00000000005166cc	cmp	x8, x25
00000000005166d0	b.ge	0x516b5c
00000000005166d4	mov	x27, x28
00000000005166d8	sub	x8, x27, x21
00000000005166dc	cmp	x27, x28
00000000005166e0	csinv	x24, x8, xzr, ne
00000000005166e4	ldr	x27, [sp, #0x10]
00000000005166e8	tbz	w19, #0x1f, 0x5166f4
00000000005166ec	mov	x0, x23
00000000005166f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005166f4	add	x20, sp, #0x30
00000000005166f8	add	x28, sp, #0x18
00000000005166fc	adrp	x21, 1166 ; 0x9a4000
0000000000516700	ldr	x21, [x21, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000516704	ldrsb	w9, [x22, #0x17]
0000000000516708	and	x8, x9, #0xff
000000000051670c	tbnz	w9, #0x1f, 0x51672c
0000000000516710	cmn	x24, #0x1
0000000000516714	b.eq	0x516a70
0000000000516718	mov	w26, #0x1
000000000051671c	mov	x19, x22
0000000000516720	cmp	x24, #0xc8
0000000000516724	b.lo	0x516750
0000000000516728	b	0x516814
000000000051672c	ldr	x9, [x22, #0x8]
0000000000516730	cmn	x24, #0x1
0000000000516734	cset	w26, ne
0000000000516738	cmp	x9, #0xc8
000000000051673c	ccmn	x24, #0x1, #0x0, ls
0000000000516740	b.eq	0x516a74
0000000000516744	cmp	x24, #0xc8
0000000000516748	b.hs	0x516814
000000000051674c	ldr	x19, [x22]
0000000000516750	ldrsb	w9, [x22, #0x17]
0000000000516754	mov	x8, x22
0000000000516758	tbz	w9, #0x1f, 0x516760
000000000051675c	ldr	x8, [x22]
0000000000516760	add	x8, x8, x24
0000000000516764	cmp	x19, x8
0000000000516768	b.eq	0x5168e0
000000000051676c	ldrsb	w8, [x19]
0000000000516770	and	x0, x8, #0xff
0000000000516774	tbnz	w8, #0x1f, 0x516788
0000000000516778	add	x8, x21, x0, lsl #2
000000000051677c	ldr	w8, [x8, #0x3c]
0000000000516780	and	w0, w8, #0x4000
0000000000516784	b	0x516790
0000000000516788	mov	w1, #0x4000
000000000051678c	bl	0x889364 ; symbol stub for: ___maskrune
0000000000516790	add	x19, x19, #0x1
0000000000516794	cbnz	w0, 0x516750
0000000000516798	ldr	x25, [x27, #0x10]
000000000051679c	add	x0, sp, #0x30
00000000005167a0	add	x4, sp, #0x18
00000000005167a4	mov	x1, x22
00000000005167a8	mov	x2, #0x0
00000000005167ac	mov	x3, x24
00000000005167b0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000005167b4	ldrb	w8, [sp, #0x47]
00000000005167b8	sxtb	w9, w8
00000000005167bc	ldp	x10, x11, [sp, #0x30]
00000000005167c0	cmp	w9, #0x0
00000000005167c4	csel	x1, x10, x20, lt
00000000005167c8	csel	x2, x11, x8, lt
00000000005167cc	mov	x0, x25
00000000005167d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005167d4	mov	x25, x0
00000000005167d8	add	x8, sp, #0x18
00000000005167dc	bl	__Z10GetTextEOLv
00000000005167e0	ldrb	w8, [sp, #0x2f]
00000000005167e4	sxtb	w9, w8
00000000005167e8	ldp	x10, x11, [sp, #0x18]
00000000005167ec	cmp	w9, #0x0
00000000005167f0	csel	x1, x10, x28, lt
00000000005167f4	csel	x2, x11, x8, lt
00000000005167f8	mov	x0, x25
00000000005167fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516800	ldrsb	w8, [sp, #0x2f]
0000000000516804	tbz	w8, #0x1f, 0x516920
0000000000516808	ldr	x0, [sp, #0x18]
000000000051680c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000516810	b	0x516920
0000000000516814	ldr	x24, [x27, #0x10]
0000000000516818	add	x0, sp, #0x30
000000000051681c	add	x4, sp, #0x18
0000000000516820	mov	x1, x22
0000000000516824	mov	x2, #0x0
0000000000516828	mov	w3, #0xc8
000000000051682c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000516830	ldrb	w8, [sp, #0x47]
0000000000516834	sxtb	w9, w8
0000000000516838	ldp	x10, x11, [sp, #0x30]
000000000051683c	cmp	w9, #0x0
0000000000516840	csel	x1, x10, x20, lt
0000000000516844	csel	x2, x11, x8, lt
0000000000516848	mov	x0, x24
000000000051684c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516850	mov	x24, x0
0000000000516854	add	x8, sp, #0x18
0000000000516858	bl	__Z10GetTextEOLv
000000000051685c	ldrb	w8, [sp, #0x2f]
0000000000516860	sxtb	w9, w8
0000000000516864	ldp	x10, x11, [sp, #0x18]
0000000000516868	cmp	w9, #0x0
000000000051686c	csel	x1, x10, x28, lt
0000000000516870	csel	x2, x11, x8, lt
0000000000516874	mov	x0, x24
0000000000516878	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000051687c	ldrsb	w8, [sp, #0x2f]
0000000000516880	tbz	w8, #0x1f, 0x51688c
0000000000516884	ldr	x0, [sp, #0x18]
0000000000516888	bl	0x889280 ; symbol stub for: __ZdlPv
000000000051688c	ldrsb	w8, [sp, #0x47]
0000000000516890	tbz	w8, #0x1f, 0x51689c
0000000000516894	ldr	x0, [sp, #0x30]
; ... (truncated 223 instructions)
```

### `MDLSDFileWriter::Terminate()`

- **符号原名**：`__ZN15MDLSDFileWriter9TerminateEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
0000000000516c14	sub	sp, sp, #0x40
0000000000516c18	stp	x20, x19, [sp, #0x20]
0000000000516c1c	stp	x29, x30, [sp, #0x30]
0000000000516c20	add	x29, sp, #0x30
0000000000516c24	ldr	w8, [x0, #0x18]
0000000000516c28	cbz	w8, 0x516c80
0000000000516c2c	ldr	x0, [x0, #0x10]
0000000000516c30	adrp	x1, 1041 ; 0x927000
0000000000516c34	add	x1, x1, #0xa3b ; literal pool for: "$$$$"
0000000000516c38	mov	w2, #0x4
0000000000516c3c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516c40	mov	x19, x0
0000000000516c44	add	x20, sp, #0x8
0000000000516c48	add	x8, sp, #0x8
0000000000516c4c	bl	__Z10GetTextEOLv
0000000000516c50	ldrb	w8, [sp, #0x1f]
0000000000516c54	sxtb	w9, w8
0000000000516c58	ldp	x10, x11, [sp, #0x8]
0000000000516c5c	cmp	w9, #0x0
0000000000516c60	csel	x1, x10, x20, lt
0000000000516c64	csel	x2, x11, x8, lt
0000000000516c68	mov	x0, x19
0000000000516c6c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000516c70	ldrsb	w8, [sp, #0x1f]
0000000000516c74	tbz	w8, #0x1f, 0x516c80
0000000000516c78	ldr	x0, [sp, #0x8]
0000000000516c7c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000516c80	ldp	x29, x30, [sp, #0x30]
0000000000516c84	ldp	x20, x19, [sp, #0x20]
0000000000516c88	add	sp, sp, #0x40
0000000000516c8c	ret
0000000000516c90	mov	x19, x0
0000000000516c94	ldrsb	w8, [sp, #0x1f]
0000000000516c98	tbz	w8, #0x1f, 0x516ca4
0000000000516c9c	ldr	x0, [sp, #0x8]
0000000000516ca0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000516ca4	mov	x0, x19
0000000000516ca8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSDFileWriter::WriteMol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15MDLSDFileWriter8WriteMolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000516458	stp	x20, x19, [sp, #-0x20]!
000000000051645c	stp	x29, x30, [sp, #0x10]
0000000000516460	add	x29, sp, #0x10
0000000000516464	mov	x19, x0
0000000000516468	ldr	x0, [x0, #0x10]
000000000051646c	ldrb	w8, [x1, #0x17]
0000000000516470	sxtb	w9, w8
0000000000516474	ldp	x10, x11, [x1]
0000000000516478	cmp	w9, #0x0
000000000051647c	csel	x1, x10, x1, lt
0000000000516480	csel	x2, x11, x8, lt
0000000000516484	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
0000000000516488	ldr	x1, [x19, #0x28]!
000000000051648c	mov	w8, #0x1
0000000000516490	stur	w8, [x19, #-0x10]
0000000000516494	sub	x0, x19, #0x8
0000000000516498	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000051649c	stp	x19, xzr, [x19, #-0x8]
00000000005164a0	str	xzr, [x19, #0x8]
00000000005164a4	ldp	x29, x30, [sp, #0x10]
00000000005164a8	ldp	x20, x19, [sp], #0x20
00000000005164ac	ret
```

### `MDLSDFileWriter::~MDLSDFileWriter()`

- **符号原名**：`__ZN15MDLSDFileWriterD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000005163fc	stp	x20, x19, [sp, #-0x20]!
0000000000516400	stp	x29, x30, [sp, #0x10]
0000000000516404	add	x29, sp, #0x10
0000000000516408	mov	x19, x0
000000000051640c	adrp	x8, 1204 ; 0x9ca000
0000000000516410	add	x8, x8, #0xfe0
0000000000516414	str	x8, [x0]
0000000000516418	ldr	x0, [x0, #0x10]
000000000051641c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000516420	add	x0, x19, #0x20
0000000000516424	ldr	x1, [x19, #0x28]
0000000000516428	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000051642c	mov	x0, x19
0000000000516430	ldp	x29, x30, [sp, #0x10]
0000000000516434	ldp	x20, x19, [sp], #0x20
0000000000516438	ret
000000000051643c	bl	___clang_call_terminate
```

### `MDLSDFileWriter::MDLSDFileWriter(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, MDLConnTabVersion)`

- **符号原名**：`__ZN15MDLSDFileWriterC2ERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE17MDLConnTabVersion`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000005163a4	adrp	x8, 1204 ; 0x9ca000
00000000005163a8	add	x8, x8, #0xfe0
00000000005163ac	str	x8, [x0]
00000000005163b0	str	w2, [x0, #0x8]
00000000005163b4	str	x1, [x0, #0x10]
00000000005163b8	str	wzr, [x0, #0x18]
00000000005163bc	str	xzr, [x0, #0x30]
00000000005163c0	mov	x8, x0
00000000005163c4	str	xzr, [x8, #0x28]!
00000000005163c8	str	x8, [x0, #0x20]
00000000005163cc	ret
```

### `MDLSDFileWriter::MDLSDFileWriter(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, MDLConnTabVersion)`

- **符号原名**：`__ZN15MDLSDFileWriterC1ERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE17MDLConnTabVersion`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000005163d0	adrp	x8, 1204 ; 0x9ca000
00000000005163d4	add	x8, x8, #0xfe0
00000000005163d8	str	x8, [x0]
00000000005163dc	str	w2, [x0, #0x8]
00000000005163e0	str	x1, [x0, #0x10]
00000000005163e4	str	wzr, [x0, #0x18]
00000000005163e8	str	xzr, [x0, #0x30]
00000000005163ec	mov	x8, x0
00000000005163f0	str	xzr, [x8, #0x28]!
00000000005163f4	str	x8, [x0, #0x20]
00000000005163f8	ret
```

### `MDLSDFileWriter::~MDLSDFileWriter()`

- **符号原名**：`__ZN15MDLSDFileWriterD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000516444	stp	x29, x30, [sp, #-0x10]!
0000000000516448	mov	x29, sp
000000000051644c	bl	__ZN15MDLSDFileWriterD2Ev
0000000000516450	ldp	x29, x30, [sp], #0x10
0000000000516454	b	0x889280 ; symbol stub for: __ZdlPv
```


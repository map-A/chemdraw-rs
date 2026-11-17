# 类反汇编规范：`GenericMol`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GenericMol::~GenericMol()` | 26 | Medium |
| `GenericMol::operator CDXObject*() const` | 93 | Complex |
| `GenericMol::ParseChemNote(istreamTracker&)` | 308 | Complex |
| `GenericMol::ParseConnTab(istreamTracker&)` | 202 | Complex |
| `GenericMol::ParseSMD(istreamTracker&)` | 698 | Complex |
| `GenericMol::GenericMol(std::__1::basic_istream<char, std::__1::char_traits<char>>&, GenericType, char)` | 90 | Complex |
| `GenericMol::GenericMol(std::__1::basic_istream<char, std::__1::char_traits<char>>&, GenericType, char)` | 1 | Trivial/Inline |
| `GenericMol::Atom(int) const` | 47 | Complex |
| `GenericMol::Bond(int) const` | 39 | Complex |
| `GenericMol::ReadFragment(CDXPage const*, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<CDXNode const*, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>, std::__1::less<CDXNode const*>, std::__1::allocator<std::__1::pair<CDXNode const* const, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>>>>&, CDXObject const*)` | 1124 | Complex |
| `GenericMol::Rescale(CDXObject const*)` | 61 | Complex |
| `GenericMol::GenericMol(CDXObject const*)` | 235 | Complex |
| `GenericMol::GenericMol(CDXObject const*)` | 1 | Trivial/Inline |
| `GenericMol::AsConnTab() const` | 466 | Complex |
| `GenericMol::AsSMD() const` | 1091 | Complex |
| `GenericMol::AsChemNote() const` | 1530 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GenericMol::AsChemNote() const`

- **符号原名**：`__ZNK10GenericMol10AsChemNoteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1530 行

```asm
000000000022b408	stp	d9, d8, [sp, #-0x70]!
000000000022b40c	stp	x28, x27, [sp, #0x10]
000000000022b410	stp	x26, x25, [sp, #0x20]
000000000022b414	stp	x24, x23, [sp, #0x30]
000000000022b418	stp	x22, x21, [sp, #0x40]
000000000022b41c	stp	x20, x19, [sp, #0x50]
000000000022b420	stp	x29, x30, [sp, #0x60]
000000000022b424	add	x29, sp, #0x60
000000000022b428	sub	sp, sp, #0x3d0
000000000022b42c	mov	x20, x0
000000000022b430	str	x8, [sp]
000000000022b434	add	x0, sp, #0x2c0
000000000022b438	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000022b43c	adrp	x1, 1778 ; 0x91d000
000000000022b440	add	x1, x1, #0x5a8 ; literal pool for: "! Polygen 133"
000000000022b444	add	x0, sp, #0x2c0
000000000022b448	mov	w2, #0xd
000000000022b44c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b450	mov	x21, x0
000000000022b454	add	x19, sp, #0x2a8
000000000022b458	add	x8, sp, #0x2a8
000000000022b45c	bl	__Z10GetTextEOLv
000000000022b460	ldrb	w8, [sp, #0x2bf]
000000000022b464	sxtb	w9, w8
000000000022b468	ldr	x10, [sp, #0x2a8]
000000000022b46c	ldr	x11, [sp, #0x2b0]
000000000022b470	cmp	w9, #0x0
000000000022b474	csel	x1, x10, x19, lt
000000000022b478	csel	x2, x11, x8, lt
000000000022b47c	mov	x0, x21
000000000022b480	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b484	adrp	x1, 1778 ; 0x91d000
000000000022b488	add	x1, x1, #0x5b6 ; literal pool for: "ChemNote molecule file created by "
000000000022b48c	mov	w2, #0x22
000000000022b490	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b494	mov	x8, x20
000000000022b498	ldr	x9, [x8, #0x20]!
000000000022b49c	ldrb	w10, [x8, #0x17]
000000000022b4a0	sxtb	w11, w10
000000000022b4a4	ldr	x12, [x8, #0x8]
000000000022b4a8	cmp	w11, #0x0
000000000022b4ac	csel	x1, x9, x8, lt
000000000022b4b0	csel	x2, x12, x10, lt
000000000022b4b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b4b8	mov	w8, #0xa8
000000000022b4bc	strb	w8, [sp, #0x290]
000000000022b4c0	add	x1, sp, #0x290
000000000022b4c4	mov	w2, #0x1
000000000022b4c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b4cc	mov	x21, x0
000000000022b4d0	add	x19, sp, #0x290
000000000022b4d4	add	x8, sp, #0x290
000000000022b4d8	bl	__Z10GetTextEOLv
000000000022b4dc	ldrb	w8, [sp, #0x2a7]
000000000022b4e0	sxtb	w9, w8
000000000022b4e4	ldr	x10, [sp, #0x290]
000000000022b4e8	ldr	x11, [sp, #0x298]
000000000022b4ec	cmp	w9, #0x0
000000000022b4f0	csel	x1, x10, x19, lt
000000000022b4f4	csel	x2, x11, x8, lt
000000000022b4f8	mov	x0, x21
000000000022b4fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b500	adrp	x1, 1778 ; 0x91d000
000000000022b504	add	x1, x1, #0x5d9 ; literal pool for: "* File format version number"
000000000022b508	mov	w2, #0x1c
000000000022b50c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b510	mov	x21, x0
000000000022b514	add	x19, sp, #0x278
000000000022b518	add	x8, sp, #0x278
000000000022b51c	bl	__Z10GetTextEOLv
000000000022b520	ldrb	w8, [sp, #0x28f]
000000000022b524	sxtb	w9, w8
000000000022b528	ldr	x10, [sp, #0x278]
000000000022b52c	ldr	x11, [sp, #0x280]
000000000022b530	cmp	w9, #0x0
000000000022b534	csel	x1, x10, x19, lt
000000000022b538	csel	x2, x11, x8, lt
000000000022b53c	mov	x0, x21
000000000022b540	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b544	adrp	x1, 1778 ; 0x91d000
000000000022b548	add	x1, x1, #0x5f6 ; literal pool for: "90.0928"
000000000022b54c	mov	w2, #0x7
000000000022b550	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b554	mov	x21, x0
000000000022b558	add	x19, sp, #0x260
000000000022b55c	add	x8, sp, #0x260
000000000022b560	bl	__Z10GetTextEOLv
000000000022b564	ldrb	w8, [sp, #0x277]
000000000022b568	sxtb	w9, w8
000000000022b56c	ldr	x10, [sp, #0x260]
000000000022b570	ldr	x11, [sp, #0x268]
000000000022b574	cmp	w9, #0x0
000000000022b578	csel	x1, x10, x19, lt
000000000022b57c	csel	x2, x11, x8, lt
000000000022b580	mov	x0, x21
000000000022b584	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b588	adrp	x1, 1778 ; 0x91d000
000000000022b58c	add	x1, x1, #0x5fe ; literal pool for: "* File update version number"
000000000022b590	mov	w2, #0x1c
000000000022b594	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b598	mov	x21, x0
000000000022b59c	add	x19, sp, #0x248
000000000022b5a0	add	x8, sp, #0x248
000000000022b5a4	bl	__Z10GetTextEOLv
000000000022b5a8	ldrb	w8, [sp, #0x25f]
000000000022b5ac	sxtb	w9, w8
000000000022b5b0	ldr	x10, [sp, #0x248]
000000000022b5b4	ldr	x11, [sp, #0x250]
000000000022b5b8	cmp	w9, #0x0
000000000022b5bc	csel	x1, x10, x19, lt
000000000022b5c0	csel	x2, x11, x8, lt
000000000022b5c4	mov	x0, x21
000000000022b5c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b5cc	adrp	x1, 1778 ; 0x91d000
000000000022b5d0	add	x1, x1, #0x61b ; literal pool for: "92.0319"
000000000022b5d4	mov	w2, #0x7
000000000022b5d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b5dc	mov	x21, x0
000000000022b5e0	add	x19, sp, #0x230
000000000022b5e4	add	x8, sp, #0x230
000000000022b5e8	bl	__Z10GetTextEOLv
000000000022b5ec	ldrb	w8, [sp, #0x247]
000000000022b5f0	sxtb	w9, w8
000000000022b5f4	ldr	x10, [sp, #0x230]
000000000022b5f8	ldr	x11, [sp, #0x238]
000000000022b5fc	cmp	w9, #0x0
000000000022b600	csel	x1, x10, x19, lt
000000000022b604	csel	x2, x11, x8, lt
000000000022b608	mov	x0, x21
000000000022b60c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b610	adrp	x1, 1774 ; 0x919000
000000000022b614	add	x1, x1, #0x582 ; literal pool for: "*"
000000000022b618	mov	w2, #0x1
000000000022b61c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b620	mov	x21, x0
000000000022b624	add	x19, sp, #0x218
000000000022b628	add	x8, sp, #0x218
000000000022b62c	bl	__Z10GetTextEOLv
000000000022b630	ldrb	w8, [sp, #0x22f]
000000000022b634	sxtb	w9, w8
000000000022b638	ldr	x10, [sp, #0x218]
000000000022b63c	ldr	x11, [sp, #0x220]
000000000022b640	cmp	w9, #0x0
000000000022b644	csel	x1, x10, x19, lt
000000000022b648	csel	x2, x11, x8, lt
000000000022b64c	mov	x0, x21
000000000022b650	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b654	adrp	x1, 1778 ; 0x91d000
000000000022b658	add	x1, x1, #0x623 ; literal pool for: "* molecule name"
000000000022b65c	mov	w2, #0xf
000000000022b660	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b664	mov	x21, x0
000000000022b668	add	x19, sp, #0x200
000000000022b66c	add	x8, sp, #0x200
000000000022b670	bl	__Z10GetTextEOLv
000000000022b674	ldrb	w8, [sp, #0x217]
000000000022b678	sxtb	w9, w8
000000000022b67c	ldr	x10, [sp, #0x200]
000000000022b680	ldr	x11, [sp, #0x208]
000000000022b684	cmp	w9, #0x0
000000000022b688	csel	x1, x10, x19, lt
000000000022b68c	csel	x2, x11, x8, lt
000000000022b690	mov	x0, x21
000000000022b694	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b698	ldrb	w8, [x20, #0x17]
000000000022b69c	sxtb	w9, w8
000000000022b6a0	ldp	x10, x11, [x20]
000000000022b6a4	cmp	w9, #0x0
000000000022b6a8	csel	x1, x10, x20, lt
000000000022b6ac	csel	x2, x11, x8, lt
000000000022b6b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b6b4	mov	x21, x0
000000000022b6b8	add	x19, sp, #0x1e8
000000000022b6bc	add	x8, sp, #0x1e8
000000000022b6c0	bl	__Z10GetTextEOLv
000000000022b6c4	ldrb	w8, [sp, #0x1ff]
000000000022b6c8	sxtb	w9, w8
000000000022b6cc	ldp	x10, x11, [sp, #0x1e8]
000000000022b6d0	cmp	w9, #0x0
000000000022b6d4	csel	x1, x10, x19, lt
000000000022b6d8	csel	x2, x11, x8, lt
000000000022b6dc	mov	x0, x21
000000000022b6e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b6e4	adrp	x1, 1778 ; 0x91d000
000000000022b6e8	add	x1, x1, #0x633 ; literal pool for: "* empirical formula"
000000000022b6ec	mov	w2, #0x13
000000000022b6f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b6f4	mov	x21, x0
000000000022b6f8	add	x19, sp, #0x1d0
000000000022b6fc	add	x8, sp, #0x1d0
000000000022b700	bl	__Z10GetTextEOLv
000000000022b704	ldrb	w8, [sp, #0x1e7]
000000000022b708	sxtb	w9, w8
000000000022b70c	ldp	x10, x11, [sp, #0x1d0]
000000000022b710	cmp	w9, #0x0
000000000022b714	csel	x1, x10, x19, lt
000000000022b718	csel	x2, x11, x8, lt
000000000022b71c	mov	x0, x21
000000000022b720	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b724	adrp	x1, 1778 ; 0x91d000
000000000022b728	add	x1, x1, #0x647 ; literal pool for: "Undefined Empirical Formula"
000000000022b72c	mov	w2, #0x1b
000000000022b730	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b734	mov	x21, x0
000000000022b738	add	x19, sp, #0x1b8
000000000022b73c	add	x8, sp, #0x1b8
000000000022b740	bl	__Z10GetTextEOLv
000000000022b744	ldrb	w8, [sp, #0x1cf]
000000000022b748	sxtb	w9, w8
000000000022b74c	ldp	x10, x11, [sp, #0x1b8]
000000000022b750	cmp	w9, #0x0
000000000022b754	csel	x1, x10, x19, lt
000000000022b758	csel	x2, x11, x8, lt
000000000022b75c	mov	x0, x21
000000000022b760	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b764	adrp	x1, 1778 ; 0x91d000
000000000022b768	add	x1, x1, #0x663 ; literal pool for: "* need 3D conversion?"
000000000022b76c	mov	w2, #0x15
000000000022b770	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b774	mov	x21, x0
000000000022b778	add	x19, sp, #0x1a0
000000000022b77c	add	x8, sp, #0x1a0
000000000022b780	bl	__Z10GetTextEOLv
000000000022b784	ldrb	w8, [sp, #0x1b7]
000000000022b788	sxtb	w9, w8
000000000022b78c	ldp	x10, x11, [sp, #0x1a0]
000000000022b790	cmp	w9, #0x0
000000000022b794	csel	x1, x10, x19, lt
000000000022b798	csel	x2, x11, x8, lt
000000000022b79c	mov	x0, x21
000000000022b7a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b7a4	ldrb	w8, [x20, #0x18]
000000000022b7a8	adrp	x9, 1772 ; 0x917000
000000000022b7ac	add	x9, x9, #0x987 ; literal pool for: "1"
000000000022b7b0	adrp	x10, 1773 ; 0x918000
000000000022b7b4	add	x10, x10, #0x62e ; literal pool for: "0"
000000000022b7b8	cmp	w8, #0x0
000000000022b7bc	csel	x1, x10, x9, eq
000000000022b7c0	mov	w2, #0x1
000000000022b7c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022b7c8	mov	x21, x0
000000000022b7cc	add	x19, sp, #0x188
000000000022b7d0	add	x8, sp, #0x188
000000000022b7d4	bl	__Z10GetTextEOLv
000000000022b7d8	ldrb	w8, [sp, #0x19f]
000000000022b7dc	sxtb	w9, w8
000000000022b7e0	ldp	x10, x11, [sp, #0x188]
000000000022b7e4	cmp	w9, #0x0
000000000022b7e8	csel	x1, x10, x19, lt
000000000022b7ec	csel	x2, x11, x8, lt
; ... (truncated 1280 instructions)
```

### `GenericMol::ReadFragment(CDXPage const*, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<CDXNode const*, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>, std::__1::less<CDXNode const*>, std::__1::allocator<std::__1::pair<CDXNode const* const, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>>>>&, CDXObject const*)`

- **符号原名**：`__ZN10GenericMol12ReadFragmentEPK7CDXPagePK9CDXObjectRNSt3__13mapIiiNS6_4lessIiEENS6_9allocatorINS6_4pairIKiiEEEEEESG_SG_RNS7_IPK7CDXNodeNS6_6vectorIPSH_NSA_ISL_EEEENS8_ISJ_EENSA_INSB_IKSJ_SN_EEEEEES5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1124 行

```asm
000000000022857c	stp	d9, d8, [sp, #-0x70]!
0000000000228580	stp	x28, x27, [sp, #0x10]
0000000000228584	stp	x26, x25, [sp, #0x20]
0000000000228588	stp	x24, x23, [sp, #0x30]
000000000022858c	stp	x22, x21, [sp, #0x40]
0000000000228590	stp	x20, x19, [sp, #0x50]
0000000000228594	stp	x29, x30, [sp, #0x60]
0000000000228598	add	x29, sp, #0x60
000000000022859c	sub	sp, sp, #0x210
00000000002285a0	str	x7, [sp, #0x60]
00000000002285a4	mov	x24, x6
00000000002285a8	mov	x26, x5
00000000002285ac	mov	x21, x4
00000000002285b0	mov	x22, x3
00000000002285b4	mov	x20, x2
00000000002285b8	str	x1, [sp, #0x88]
00000000002285bc	mov	x19, x0
00000000002285c0	sub	x0, x29, #0x88
00000000002285c4	mov	x1, x3
00000000002285c8	bl	__ZNSt3__13mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEC2B8ue170006ERKS8_
00000000002285cc	sub	x0, x29, #0xa0
00000000002285d0	mov	x1, x21
00000000002285d4	bl	__ZNSt3__13mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEC2B8ue170006ERKS8_
00000000002285d8	str	x20, [sp, #0x28]
00000000002285dc	mov	x0, x20
00000000002285e0	mov	w1, #0x8004
00000000002285e4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000002285e8	mov	x28, x0
00000000002285ec	mov	x27, x1
00000000002285f0	sub	x8, x29, #0xb8
00000000002285f4	stp	xzr, xzr, [x29, #-0xb0]
00000000002285f8	add	x8, x8, #0x8
00000000002285fc	str	x8, [sp, #0x80]
0000000000228600	stur	x8, [x29, #-0xb8]
0000000000228604	mov	w8, #0x1
0000000000228608	str	w8, [sp, #0x74]
000000000022860c	cmp	x0, x1
0000000000228610	b.eq	0x228ee8
0000000000228614	add	x10, x19, #0x50
0000000000228618	add	x8, sp, #0x90
000000000022861c	add	x9, x8, #0x20
0000000000228620	str	x9, [sp, #0x78]
0000000000228624	add	x9, x8, #0x50
0000000000228628	str	x9, [sp, #0x68]
000000000022862c	add	x9, x8, #0x10
0000000000228630	stp	x9, x10, [sp, #0x30]
0000000000228634	add	x9, x8, #0x18
0000000000228638	add	x8, x19, #0x60
000000000022863c	stp	x9, x8, [sp, #0x50]
0000000000228640	add	x8, sp, #0x138
0000000000228644	add	x9, x8, #0x20
0000000000228648	add	x8, x19, #0x68
000000000022864c	stp	x8, x9, [sp, #0x18]
0000000000228650	add	x8, x19, #0x78
0000000000228654	str	x8, [sp, #0x10]
0000000000228658	mov	x8, #0x3ef0000000000000
000000000022865c	movi	d8, #0xffffffff00000000
0000000000228660	dup.2d	v0, x8
0000000000228664	str	q0, [sp, #0x40]
0000000000228668	mov	w20, #0x118
000000000022866c	ldr	x0, [x28, #0x28]
0000000000228670	cbz	x0, 0x228d20
0000000000228674	adrp	x1, 1965 ; 0x9d5000
0000000000228678	add	x1, x1, #0x3e0
000000000022867c	adrp	x2, 1942 ; 0x9be000
0000000000228680	add	x2, x2, #0xc00
0000000000228684	mov	x3, #0x0
0000000000228688	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000022868c	str	x0, [sp, #0x120]
0000000000228690	cbz	x0, 0x228d20
0000000000228694	ldr	w8, [x0, #0x8]
0000000000228698	stur	w8, [x29, #-0xbc]
000000000022869c	add	x0, sp, #0x90
00000000002286a0	bl	__ZN11GenericAtomC2Ev
00000000002286a4	ldp	x9, x8, [x19, #0x50]
00000000002286a8	sub	x8, x8, x9
00000000002286ac	lsr	x8, x8, #4
00000000002286b0	ldr	w9, [sp, #0x74]
00000000002286b4	mov	w10, #0x6db7
00000000002286b8	movk	w10, #0xb6db, lsl #16
00000000002286bc	madd	w8, w8, w10, w9
00000000002286c0	str	w8, [sp, #0x90]
00000000002286c4	ldr	x0, [sp, #0x120]
00000000002286c8	mov	x1, #0x0
00000000002286cc	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
00000000002286d0	mov	x1, x0
00000000002286d4	ldr	x0, [sp, #0x78]
00000000002286d8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002286dc	bl	__Z11csGetPTablev
00000000002286e0	ldr	x25, [sp, #0x120]
00000000002286e4	ldrh	w8, [x25, #0x140]
00000000002286e8	cbz	w8, 0x22877c
00000000002286ec	ldp	x9, x10, [x0, #0x8]
00000000002286f0	sub	x10, x10, x9
00000000002286f4	lsr	x10, x10, #3
00000000002286f8	mov	w11, #0xaf8b
00000000002286fc	movk	w11, #0x8af8, lsl #16
0000000000228700	mul	w10, w10, w11
0000000000228704	cmp	w10, w8
0000000000228708	b.le	0x22877c
000000000022870c	umaddl	x10, w8, w20, x9
0000000000228710	ldrsb	w10, [x10, #0x4f]
0000000000228714	tbnz	w10, #0x1f, 0x228724
0000000000228718	and	x8, x10, #0xff
000000000022871c	cbnz	x8, 0x228730
0000000000228720	b	0x22877c
0000000000228724	smaddl	x8, w8, w20, x9
0000000000228728	ldr	x8, [x8, #0x40]
000000000022872c	cbz	x8, 0x22877c
0000000000228730	bl	__Z11csGetPTablev
0000000000228734	ldr	x8, [sp, #0x120]
0000000000228738	ldrh	w8, [x8, #0x140]
000000000022873c	cbz	w8, 0x228768
0000000000228740	ldp	x9, x10, [x0, #0x8]
0000000000228744	sub	x10, x10, x9
0000000000228748	lsr	x10, x10, #3
000000000022874c	mov	w11, #0xaf8b
0000000000228750	movk	w11, #0x8af8, lsl #16
0000000000228754	mul	w10, w10, w11
0000000000228758	cmp	w10, w8
000000000022875c	b.le	0x228768
0000000000228760	umaddl	x8, w8, w20, x9
0000000000228764	b	0x22876c
0000000000228768	mov	x8, #0x0
000000000022876c	add	x1, x8, #0x38
0000000000228770	ldr	x0, [sp, #0x78]
0000000000228774	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000228778	ldr	x25, [sp, #0x120]
000000000022877c	ldr	w8, [x25, #0x13c]
0000000000228780	cmp	w8, #0xe
0000000000228784	b.hi	0x228cfc
0000000000228788	adrp	x11, 1848 ; 0x960000
000000000022878c	add	x11, x11, #0x80
0000000000228790	adr	x9, #16
0000000000228794	ldrh	w10, [x11, x8, lsl #1]
0000000000228798	add	x9, x9, x10, lsl #2
000000000022879c	br	x9
00000000002287a0	mov	x0, x25
00000000002287a4	mov	x1, #0x0
00000000002287a8	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
00000000002287ac	mov	x1, x0
00000000002287b0	ldr	x0, [sp, #0x68]
00000000002287b4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002287b8	ldr	x25, [sp, #0x120]
00000000002287bc	ldr	w8, [x25, #0xf0]
00000000002287c0	tbnz	w8, #0x1, 0x228810
00000000002287c4	mov	x20, #0x3ef0000000000000
00000000002287c8	tbnz	w8, #0x0, 0x228860
00000000002287cc	ldr	x8, [sp, #0x60]
00000000002287d0	cbz	x8, 0x228890
00000000002287d4	ldr	x0, [sp, #0x60]
00000000002287d8	adrp	x1, 1965 ; 0x9d5000
00000000002287dc	add	x1, x1, #0x3e0
00000000002287e0	adrp	x2, 1942 ; 0x9be000
00000000002287e4	add	x2, x2, #0xc00
00000000002287e8	mov	x3, #0x0
00000000002287ec	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002287f0	cbz	x0, 0x228890
00000000002287f4	ldr	w8, [x0, #0x34]
00000000002287f8	scvtf	d0, w8
00000000002287fc	fmov	d1, x20
0000000000228800	fmul	d0, d0, d1
0000000000228804	str	d0, [sp, #0x98]
0000000000228808	add	x8, x0, #0x38
000000000022880c	b	0x228878
0000000000228810	ldur	d0, [x25, #0x3c]
0000000000228814	sshll.2d	v0, v0, #0x0
0000000000228818	scvtf.2d	v0, v0
000000000022881c	ldr	q1, [sp, #0x40]
0000000000228820	fmul.2d	v0, v0, v1
0000000000228824	stur	q0, [sp, #0x98]
0000000000228828	add	x8, x25, #0x44
000000000022882c	ldr	x9, [sp, #0x50]
0000000000228830	mov	x20, #0x3ef0000000000000
0000000000228834	b	0x22887c
0000000000228838	mov	x0, x25
000000000022883c	mov	w1, #0x8003
0000000000228840	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000228844	cmp	x0, x1
0000000000228848	b.eq	0x228a40
000000000022884c	sub	x0, x29, #0xb8
0000000000228850	add	x1, sp, #0x120
0000000000228854	add	x2, sp, #0x120
0000000000228858	bl	__ZNSt3__16__treeIPK7CDXNode7CDXlessIS3_ENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000022885c	b	0x228cfc
0000000000228860	ldr	w8, [x25, #0x34]
0000000000228864	scvtf	d0, w8
0000000000228868	fmov	d1, x20
000000000022886c	fmul	d0, d0, d1
0000000000228870	str	d0, [sp, #0x98]
0000000000228874	add	x8, x25, #0x38
0000000000228878	ldr	x9, [sp, #0x30]
000000000022887c	ldr	w8, [x8]
0000000000228880	scvtf	d0, w8
0000000000228884	fmov	d1, x20
0000000000228888	fmul	d0, d0, d1
000000000022888c	str	d0, [x9]
0000000000228890	mov	x0, x25
0000000000228894	mov	x1, #0x0
0000000000228898	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
000000000022889c	ldrb	w8, [x0, #0x17]
00000000002288a0	sxtb	w9, w8
00000000002288a4	ldr	x10, [x0, #0x8]
00000000002288a8	cmp	w9, #0x0
00000000002288ac	csel	x8, x10, x8, lt
00000000002288b0	cbnz	x8, 0x2288d8
00000000002288b4	ldr	w8, [sp, #0xdc]
00000000002288b8	subs	w8, w8, #0x1
00000000002288bc	b.lt	0x2288d8
00000000002288c0	ldr	x9, [sp, #0x120]
00000000002288c4	ldrh	w9, [x9, #0x180]
00000000002288c8	and	w9, w9, #0xfffe
00000000002288cc	cmp	w9, #0x42e
00000000002288d0	b.ne	0x2288d8
00000000002288d4	str	w8, [sp, #0xdc]
00000000002288d8	ldrb	w8, [sp, #0xc7]
00000000002288dc	sxtb	w9, w8
00000000002288e0	ldr	x10, [sp, #0xb8]
00000000002288e4	cmp	w9, #0x0
00000000002288e8	csel	x8, x10, x8, lt
00000000002288ec	cbnz	x8, 0x228900
00000000002288f0	ldr	x0, [sp, #0x78]
00000000002288f4	adrp	x1, 1774 ; 0x916000
00000000002288f8	add	x1, x1, #0x4a8 ; literal pool for: "C"
00000000002288fc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000228900	ldp	x25, x8, [x19, #0x58]
0000000000228904	cmp	x25, x8
0000000000228908	b.eq	0x228928
000000000022890c	add	x2, sp, #0x90
0000000000228910	ldr	x0, [sp, #0x58]
0000000000228914	mov	x1, x25
0000000000228918	bl	__ZNSt3__19allocatorI11GenericAtomE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000022891c	add	x8, x25, #0x70
0000000000228920	str	x8, [x19, #0x58]
0000000000228924	b	0x228934
0000000000228928	add	x1, sp, #0x90
000000000022892c	ldr	x0, [sp, #0x38]
0000000000228930	bl	__ZNSt3__16vectorI11GenericAtomNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000228934	ldr	x8, [x19, #0x40]
0000000000228938	add	x8, x8, #0x1
000000000022893c	str	x8, [x19, #0x40]
0000000000228940	ldr	w20, [sp, #0x90]
0000000000228944	sub	x8, x29, #0xbc
0000000000228948	str	x8, [sp, #0x138]
000000000022894c	sub	x1, x29, #0xbc
0000000000228950	add	x3, sp, #0x138
0000000000228954	sub	x4, x29, #0xc8
0000000000228958	mov	x0, x22
000000000022895c	adrp	x2, 1916 ; 0x9a4000
0000000000228960	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
; ... (truncated 874 instructions)
```

### `GenericMol::AsSMD() const`

- **符号原名**：`__ZNK10GenericMol5AsSMDEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1091 行

```asm
000000000022a2fc	stp	d11, d10, [sp, #-0x80]!
000000000022a300	stp	d9, d8, [sp, #0x10]
000000000022a304	stp	x28, x27, [sp, #0x20]
000000000022a308	stp	x26, x25, [sp, #0x30]
000000000022a30c	stp	x24, x23, [sp, #0x40]
000000000022a310	stp	x22, x21, [sp, #0x50]
000000000022a314	stp	x20, x19, [sp, #0x60]
000000000022a318	stp	x29, x30, [sp, #0x70]
000000000022a31c	add	x29, sp, #0x70
000000000022a320	sub	sp, sp, #0x180
000000000022a324	mov	x20, x0
000000000022a328	mov	x23, x8
000000000022a32c	add	x0, sp, #0x70
000000000022a330	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000022a334	adrp	x1, 1779 ; 0x91d000
000000000022a338	add	x1, x1, #0x52f ; literal pool for: ">STRT "
000000000022a33c	add	x0, sp, #0x70
000000000022a340	mov	w2, #0x6
000000000022a344	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a348	ldrb	w8, [x20, #0x17]
000000000022a34c	sxtb	w9, w8
000000000022a350	ldp	x10, x11, [x20]
000000000022a354	cmp	w9, #0x0
000000000022a358	csel	x1, x10, x20, lt
000000000022a35c	csel	x2, x11, x8, lt
000000000022a360	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a364	mov	x21, x0
000000000022a368	add	x19, sp, #0x50
000000000022a36c	add	x8, sp, #0x50
000000000022a370	bl	__Z10GetTextEOLv
000000000022a374	ldrb	w8, [sp, #0x67]
000000000022a378	sxtb	w9, w8
000000000022a37c	ldp	x10, x11, [sp, #0x50]
000000000022a380	cmp	w9, #0x0
000000000022a384	csel	x1, x10, x19, lt
000000000022a388	csel	x2, x11, x8, lt
000000000022a38c	mov	x0, x21
000000000022a390	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a394	ldrsb	w8, [sp, #0x67]
000000000022a398	tbz	w8, #0x1f, 0x22a3a4
000000000022a39c	ldr	x0, [sp, #0x50]
000000000022a3a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022a3a4	stp	xzr, xzr, [sp, #0x50]
000000000022a3a8	str	xzr, [sp, #0x60]
000000000022a3ac	ldrsb	w8, [x20, #0x37]
000000000022a3b0	tbnz	w8, #0x1f, 0x22a3bc
000000000022a3b4	and	x8, x8, #0xff
000000000022a3b8	b	0x22a3c0
000000000022a3bc	ldr	x8, [x20, #0x28]
000000000022a3c0	cmp	x8, #0x4
000000000022a3c4	b.lo	0x22a4ec
000000000022a3c8	add	x21, x20, #0x20
000000000022a3cc	add	x0, sp, #0x38
000000000022a3d0	add	x4, sp, #0x10
000000000022a3d4	mov	x1, x21
000000000022a3d8	mov	x2, #0x0
000000000022a3dc	mov	w3, #0x3
000000000022a3e0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000022a3e4	ldrsb	w8, [sp, #0x4f]
000000000022a3e8	tbnz	w8, #0x1f, 0x22a414
000000000022a3ec	cmp	w8, #0x3
000000000022a3f0	b.ne	0x22a4ec
000000000022a3f4	ldrh	w8, [sp, #0x38]
000000000022a3f8	mov	w9, #0x5343
000000000022a3fc	eor	w8, w8, w9
000000000022a400	ldrb	w9, [sp, #0x3a]
000000000022a404	eor	w9, w9, #0x20
000000000022a408	orr	w8, w8, w9
000000000022a40c	cbnz	w8, 0x22a4ec
000000000022a410	b	0x22a440
000000000022a414	ldp	x0, x8, [sp, #0x38]
000000000022a418	cmp	x8, #0x3
000000000022a41c	b.ne	0x22a454
000000000022a420	ldrh	w8, [x0]
000000000022a424	mov	w9, #0x5343
000000000022a428	eor	w8, w8, w9
000000000022a42c	ldrb	w9, [x0, #0x2]
000000000022a430	eor	w9, w9, #0x20
000000000022a434	orr	w19, w8, w9
000000000022a438	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022a43c	cbnz	w19, 0x22a4ec
000000000022a440	ldrsb	w8, [x20, #0x37]
000000000022a444	tbnz	w8, #0x1f, 0x22a45c
000000000022a448	and	x8, x8, #0xff
000000000022a44c	mov	x19, x21
000000000022a450	b	0x22a460
000000000022a454	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022a458	b	0x22a4ec
000000000022a45c	ldp	x19, x8, [x20, #0x20]
000000000022a460	subs	x2, x8, #0x3
000000000022a464	b.hs	0x22a470
000000000022a468	mov	x3, #-0x1
000000000022a46c	b	0x22a4b8
000000000022a470	add	x22, x19, x8
000000000022a474	cmp	x8, #0x4
000000000022a478	b.lt	0x22a4a8
000000000022a47c	add	x0, x19, #0x3
000000000022a480	mov	w1, #0x20
000000000022a484	bl	0x889670 ; symbol stub for: _memchr
000000000022a488	cbz	x0, 0x22a4a8
000000000022a48c	ldrb	w8, [x0]
000000000022a490	cmp	w8, #0x20
000000000022a494	b.eq	0x22a4ac
000000000022a498	add	x0, x0, #0x1
000000000022a49c	sub	x2, x22, x0
000000000022a4a0	cmp	x2, #0x0
000000000022a4a4	b.gt	0x22a480
000000000022a4a8	mov	x0, x22
000000000022a4ac	sub	x8, x0, x19
000000000022a4b0	cmp	x0, x22
000000000022a4b4	csinv	x3, x8, xzr, ne
000000000022a4b8	add	x0, sp, #0x38
000000000022a4bc	add	x4, sp, #0x10
000000000022a4c0	mov	x1, x21
000000000022a4c4	mov	w2, #0x3
000000000022a4c8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000022a4cc	ldrsb	w8, [sp, #0x67]
000000000022a4d0	tbz	w8, #0x1f, 0x22a4dc
000000000022a4d4	ldr	x0, [sp, #0x50]
000000000022a4d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022a4dc	ldur	q0, [sp, #0x38]
000000000022a4e0	str	q0, [sp, #0x50]
000000000022a4e4	ldr	x8, [sp, #0x48]
000000000022a4e8	str	x8, [sp, #0x60]
000000000022a4ec	adrp	x21, 1771 ; 0x915000
000000000022a4f0	add	x21, x21, #0x6c1 ; literal pool for: " "
000000000022a4f4	ldrb	w8, [sp, #0x67]
000000000022a4f8	sxtb	w9, w8
000000000022a4fc	ldr	x10, [sp, #0x58]
000000000022a500	cmp	w9, #0x0
000000000022a504	csel	x8, x10, x8, lt
000000000022a508	cmp	x8, #0x9
000000000022a50c	b.hi	0x22a520
000000000022a510	add	x0, sp, #0x50
000000000022a514	mov	x1, x21
000000000022a518	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000022a51c	b	0x22a4f4
000000000022a520	adrp	x1, 1779 ; 0x91d000
000000000022a524	add	x1, x1, #0x53a ; literal pool for: ">DTCR "
000000000022a528	add	x0, sp, #0x70
000000000022a52c	mov	w2, #0x6
000000000022a530	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a534	ldrb	w8, [sp, #0x67]
000000000022a538	sxtb	w9, w8
000000000022a53c	ldp	x10, x11, [sp, #0x50]
000000000022a540	cmp	w9, #0x0
000000000022a544	add	x9, sp, #0x50
000000000022a548	csel	x1, x10, x9, lt
000000000022a54c	csel	x2, x11, x8, lt
000000000022a550	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a554	adrp	x1, 1779 ; 0x91d000
000000000022a558	add	x1, x1, #0x541 ; literal pool for: "     0 "
000000000022a55c	mov	w2, #0x7
000000000022a560	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a564	add	x0, sp, #0x28
000000000022a568	bl	__Z9ffGetTimeP13csDateTimeRec
000000000022a56c	ldrsh	w8, [sp, #0x2c]
000000000022a570	mov	w19, #0x6667
000000000022a574	mul	w8, w8, w19
000000000022a578	asr	w9, w8, #18
000000000022a57c	add	w1, w9, w8, lsr #31
000000000022a580	add	x0, sp, #0x70
000000000022a584	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000022a588	ldrsh	w8, [sp, #0x2c]
000000000022a58c	mul	w9, w8, w19
000000000022a590	asr	w10, w9, #18
000000000022a594	add	w9, w10, w9, lsr #31
000000000022a598	mov	w10, #0xa
000000000022a59c	msub	w8, w9, w10, w8
000000000022a5a0	sxth	w1, w8
000000000022a5a4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000022a5a8	adrp	x1, 1774 ; 0x918000
000000000022a5ac	add	x1, x1, #0xe77 ; literal pool for: "-"
000000000022a5b0	mov	w2, #0x1
000000000022a5b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a5b8	mov	x21, x0
000000000022a5bc	add	x19, sp, #0x38
000000000022a5c0	add	x8, sp, #0x38
000000000022a5c4	add	x0, sp, #0x28
000000000022a5c8	bl	__Z15ffGetShortMonthP13csDateTimeRec
000000000022a5cc	ldrb	w8, [sp, #0x4f]
000000000022a5d0	sxtb	w9, w8
000000000022a5d4	ldp	x10, x11, [sp, #0x38]
000000000022a5d8	cmp	w9, #0x0
000000000022a5dc	csel	x1, x10, x19, lt
000000000022a5e0	csel	x2, x11, x8, lt
000000000022a5e4	mov	x0, x21
000000000022a5e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a5ec	adrp	x1, 1774 ; 0x918000
000000000022a5f0	add	x1, x1, #0xe77 ; literal pool for: "-"
000000000022a5f4	mov	w2, #0x1
000000000022a5f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a5fc	ldrsh	w8, [sp, #0x28]
000000000022a600	mov	w9, #0x147b
000000000022a604	mul	w9, w8, w9
000000000022a608	lsr	w10, w9, #19
000000000022a60c	add	w9, w10, w9, lsr #31
000000000022a610	mov	w10, #0x64
000000000022a614	msub	w8, w9, w10, w8
000000000022a618	sxtb	w8, w8
000000000022a61c	mov	w9, #0x67
000000000022a620	mul	w8, w8, w9
000000000022a624	ubfx	w9, w8, #15, #1
000000000022a628	add	w1, w9, w8, asr #10
000000000022a62c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000022a630	ldrsh	w8, [sp, #0x28]
000000000022a634	mov	w9, #0x6667
000000000022a638	mul	w9, w8, w9
000000000022a63c	asr	w10, w9, #18
000000000022a640	add	w9, w10, w9, lsr #31
000000000022a644	mov	w10, #0xa
000000000022a648	msub	w8, w9, w10, w8
000000000022a64c	sxth	w1, w8
000000000022a650	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000022a654	adrp	x1, 1771 ; 0x915000
000000000022a658	add	x1, x1, #0x6c1 ; literal pool for: " "
000000000022a65c	mov	w2, #0x1
000000000022a660	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a664	ldrsh	w8, [sp, #0x2e]
000000000022a668	mov	w19, #0x6667
000000000022a66c	mul	w8, w8, w19
000000000022a670	asr	w9, w8, #18
000000000022a674	add	w1, w9, w8, lsr #31
000000000022a678	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000022a67c	ldrsh	w8, [sp, #0x2e]
000000000022a680	mul	w9, w8, w19
000000000022a684	asr	w10, w9, #18
000000000022a688	add	w9, w10, w9, lsr #31
000000000022a68c	mov	w10, #0xa
000000000022a690	msub	w8, w9, w10, w8
000000000022a694	sxth	w1, w8
000000000022a698	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000022a69c	adrp	x1, 1774 ; 0x918000
000000000022a6a0	add	x1, x1, #0x660 ; literal pool for: ":"
000000000022a6a4	mov	w2, #0x1
000000000022a6a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022a6ac	ldrsh	w8, [sp, #0x30]
000000000022a6b0	mov	w19, #0x6667
000000000022a6b4	mul	w8, w8, w19
000000000022a6b8	asr	w9, w8, #18
000000000022a6bc	add	w1, w9, w8, lsr #31
000000000022a6c0	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000022a6c4	ldrsh	w8, [sp, #0x30]
000000000022a6c8	mul	w9, w8, w19
000000000022a6cc	asr	w10, w9, #18
000000000022a6d0	add	w9, w10, w9, lsr #31
000000000022a6d4	mov	w10, #0xa
000000000022a6d8	msub	w8, w9, w10, w8
000000000022a6dc	sxth	w1, w8
000000000022a6e0	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
; ... (truncated 841 instructions)
```

### `GenericMol::ParseSMD(istreamTracker&)`

- **符号原名**：`__ZN10GenericMol8ParseSMDER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：698 行

```asm
000000000011b4b0	stp	d9, d8, [sp, #-0x70]!
000000000011b4b4	stp	x28, x27, [sp, #0x10]
000000000011b4b8	stp	x26, x25, [sp, #0x20]
000000000011b4bc	stp	x24, x23, [sp, #0x30]
000000000011b4c0	stp	x22, x21, [sp, #0x40]
000000000011b4c4	stp	x20, x19, [sp, #0x50]
000000000011b4c8	stp	x29, x30, [sp, #0x60]
000000000011b4cc	add	x29, sp, #0x60
000000000011b4d0	sub	sp, sp, #0x2c0
000000000011b4d4	mov	x19, x1
000000000011b4d8	str	x0, [sp, #0x50]
000000000011b4dc	mov	x0, x1
000000000011b4e0	bl	__ZN14istreamTracker7getlineEv
000000000011b4e4	mov	x0, x19
000000000011b4e8	bl	__ZNK14istreamTracker3eofEv
000000000011b4ec	tbnz	w0, #0x0, 0x11be34
000000000011b4f0	add	x9, sp, #0x170
000000000011b4f4	add	x20, x19, #0x8
000000000011b4f8	ldr	x8, [sp, #0x50]
000000000011b4fc	add	x22, x8, #0x50
000000000011b500	adrp	x10, 2185 ; 0x9a4000
000000000011b504	ldr	x10, [x10, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000011b508	ldr	x24, [x10]
000000000011b50c	ldr	x23, [x10, #0x18]
000000000011b510	add	x10, x9, #0x10
000000000011b514	add	x9, x9, #0x78
000000000011b518	stp	x9, x10, [sp, #0x28]
000000000011b51c	add	x9, sp, #0x58
000000000011b520	add	x10, x9, #0x10
000000000011b524	add	x9, x9, #0x78
000000000011b528	stp	x9, x10, [sp, #0x38]
000000000011b52c	add	x8, x8, #0x68
000000000011b530	str	x8, [sp, #0x18]
000000000011b534	adrp	x8, 2237 ; 0x9d8000
000000000011b538	add	x8, x8, #0x750
000000000011b53c	add	x8, x8, #0x10
000000000011b540	str	x8, [sp, #0x10]
000000000011b544	mov	x0, x19
000000000011b548	bl	__ZNK14istreamTracker3eofEv
000000000011b54c	tbnz	w0, #0x0, 0x11b608
000000000011b550	ldrb	w8, [x19, #0x1f]
000000000011b554	sxtb	w9, w8
000000000011b558	ldr	x10, [x19, #0x10]
000000000011b55c	cmp	w9, #0x0
000000000011b560	csel	x8, x10, x8, lt
000000000011b564	cmp	x8, #0x5
000000000011b568	b.lo	0x11b5f4
000000000011b56c	add	x8, sp, #0x170
000000000011b570	mov	x0, x19
000000000011b574	mov	x1, #0x0
000000000011b578	mov	w2, #0x5
000000000011b57c	bl	__ZNK14istreamTracker6substrEmm
000000000011b580	ldrsb	w8, [sp, #0x187]
000000000011b584	tbnz	w8, #0x1f, 0x11b5b8
000000000011b588	cmp	w8, #0x5
000000000011b58c	b.ne	0x11b5f4
000000000011b590	ldr	w8, [sp, #0x170]
000000000011b594	mov	w9, #0x533e
000000000011b598	movk	w9, #0x5254, lsl #16
000000000011b59c	eor	w8, w8, w9
000000000011b5a0	ldrb	w9, [sp, #0x174]
000000000011b5a4	mov	w10, #0x54
000000000011b5a8	eor	w9, w9, w10
000000000011b5ac	orr	w8, w8, w9
000000000011b5b0	cbnz	w8, 0x11b5f4
000000000011b5b4	b	0x11b608
000000000011b5b8	ldp	x0, x8, [sp, #0x170]
000000000011b5bc	cmp	x8, #0x5
000000000011b5c0	b.ne	0x11b5f0
000000000011b5c4	ldr	w8, [x0]
000000000011b5c8	mov	w9, #0x533e
000000000011b5cc	movk	w9, #0x5254, lsl #16
000000000011b5d0	eor	w8, w8, w9
000000000011b5d4	ldrb	w9, [x0, #0x4]
000000000011b5d8	mov	w10, #0x54
000000000011b5dc	eor	w9, w9, w10
000000000011b5e0	orr	w25, w8, w9
000000000011b5e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b5e8	cbnz	w25, 0x11b5f4
000000000011b5ec	b	0x11b608
000000000011b5f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b5f4	mov	x0, x19
000000000011b5f8	bl	__ZN14istreamTracker7getlineEv
000000000011b5fc	mov	x0, x19
000000000011b600	bl	__ZNK14istreamTracker3eofEv
000000000011b604	cbz	w0, 0x11b550
000000000011b608	mov	x0, x19
000000000011b60c	bl	__ZNK14istreamTracker3eofEv
000000000011b610	tbnz	w0, #0x0, 0x11be34
000000000011b614	add	x8, sp, #0x170
000000000011b618	mov	x0, x19
000000000011b61c	mov	x1, #0x0
000000000011b620	mov	w2, #0x5
000000000011b624	bl	__ZNK14istreamTracker6substrEmm
000000000011b628	ldrsb	w8, [sp, #0x187]
000000000011b62c	tbnz	w8, #0x1f, 0x11b660
000000000011b630	cmp	w8, #0x5
000000000011b634	b.ne	0x11b6a4
000000000011b638	ldr	w8, [sp, #0x170]
000000000011b63c	mov	w9, #0x533e
000000000011b640	movk	w9, #0x5254, lsl #16
000000000011b644	eor	w8, w8, w9
000000000011b648	ldrb	w9, [sp, #0x174]
000000000011b64c	mov	w10, #0x54
000000000011b650	eor	w9, w9, w10
000000000011b654	orr	w8, w8, w9
000000000011b658	cbnz	w8, 0x11b6a4
000000000011b65c	b	0x11b694
000000000011b660	ldp	x0, x8, [sp, #0x170]
000000000011b664	cmp	x8, #0x5
000000000011b668	b.ne	0x11b6a0
000000000011b66c	ldr	w8, [x0]
000000000011b670	mov	w9, #0x533e
000000000011b674	movk	w9, #0x5254, lsl #16
000000000011b678	eor	w8, w8, w9
000000000011b67c	ldrb	w9, [x0, #0x4]
000000000011b680	mov	w10, #0x54
000000000011b684	eor	w9, w9, w10
000000000011b688	orr	w25, w8, w9
000000000011b68c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b690	cbnz	w25, 0x11b6a4
000000000011b694	mov	x0, x19
000000000011b698	bl	__ZN14istreamTracker7getlineEv
000000000011b69c	b	0x11b6a4
000000000011b6a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b6a4	mov	w27, #0x0
000000000011b6a8	ldr	x8, [sp, #0x50]
000000000011b6ac	ldr	x8, [x8, #0x40]
000000000011b6b0	stp	xzr, xzr, [x29, #-0xa0]
000000000011b6b4	stur	xzr, [x29, #-0x90]
000000000011b6b8	sub	w9, w8, #0x1
000000000011b6bc	str	w9, [sp, #0x24]
000000000011b6c0	sxtw	x9, w8
000000000011b6c4	str	x9, [sp, #0x48]
000000000011b6c8	lsl	x9, x9, #7
000000000011b6cc	sub	x8, x9, w8, sxtw #4
000000000011b6d0	str	x8, [sp, #0x8]
000000000011b6d4	ldrsb	w9, [x19, #0x1f]
000000000011b6d8	tbnz	w9, #0x1f, 0x11b6e8
000000000011b6dc	mov	x8, x20
000000000011b6e0	cbnz	w9, 0x11b6f4
000000000011b6e4	b	0x11b700
000000000011b6e8	ldr	x8, [x19, #0x10]
000000000011b6ec	cbz	x8, 0x11b700
000000000011b6f0	ldr	x8, [x20]
000000000011b6f4	ldrb	w8, [x8]
000000000011b6f8	cmp	w8, #0x3e
000000000011b6fc	b.eq	0x11b718
000000000011b700	mov	x0, x19
000000000011b704	bl	__ZNK14istreamTracker3eofEv
000000000011b708	tbnz	w0, #0x0, 0x11b718
000000000011b70c	mov	x0, x19
000000000011b710	bl	__ZN14istreamTracker7getlineEv
000000000011b714	b	0x11b6d4
000000000011b718	mov	x0, x19
000000000011b71c	bl	__ZNK14istreamTracker3eofEv
000000000011b720	tbnz	w0, #0x0, 0x11be1c
000000000011b724	add	x8, sp, #0x170
000000000011b728	mov	x0, x19
000000000011b72c	mov	x1, #0x0
000000000011b730	mov	w2, #0x5
000000000011b734	bl	__ZNK14istreamTracker6substrEmm
000000000011b738	ldrsb	w8, [sp, #0x187]
000000000011b73c	tbnz	w8, #0x1f, 0x11b770
000000000011b740	cmp	w8, #0x5
000000000011b744	b.ne	0x11b7ac
000000000011b748	ldr	w8, [sp, #0x170]
000000000011b74c	mov	w9, #0x533e
000000000011b750	movk	w9, #0x5254, lsl #16
000000000011b754	eor	w8, w8, w9
000000000011b758	ldrb	w9, [sp, #0x174]
000000000011b75c	mov	w10, #0x54
000000000011b760	eor	w9, w9, w10
000000000011b764	orr	w8, w8, w9
000000000011b768	cbnz	w8, 0x11b7ac
000000000011b76c	b	0x11be1c
000000000011b770	ldp	x0, x8, [sp, #0x170]
000000000011b774	cmp	x8, #0x5
000000000011b778	b.ne	0x11b7a8
000000000011b77c	ldr	w8, [x0]
000000000011b780	mov	w9, #0x533e
000000000011b784	movk	w9, #0x5254, lsl #16
000000000011b788	eor	w8, w8, w9
000000000011b78c	ldrb	w9, [x0, #0x4]
000000000011b790	mov	w10, #0x54
000000000011b794	eor	w9, w9, w10
000000000011b798	orr	w25, w8, w9
000000000011b79c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b7a0	cbnz	w25, 0x11b7ac
000000000011b7a4	b	0x11be1c
000000000011b7a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b7ac	ldrb	w8, [x19, #0x1f]
000000000011b7b0	sxtb	w9, w8
000000000011b7b4	ldr	x10, [x19, #0x10]
000000000011b7b8	cmp	w9, #0x0
000000000011b7bc	csel	x8, x10, x8, lt
000000000011b7c0	cmp	x8, #0x4
000000000011b7c4	b.lo	0x11b800
000000000011b7c8	add	x8, sp, #0x170
000000000011b7cc	mov	x0, x19
000000000011b7d0	mov	x1, #0x0
000000000011b7d4	mov	w2, #0x3
000000000011b7d8	bl	__ZNK14istreamTracker6substrEmm
000000000011b7dc	tbz	w27, #0x7, 0x11b7e8
000000000011b7e0	ldur	x0, [x29, #-0xa0]
000000000011b7e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b7e8	ldr	x8, [sp, #0x180]
000000000011b7ec	stur	x8, [x29, #-0x90]
000000000011b7f0	add	x8, sp, #0x170
000000000011b7f4	ldr	q0, [x8]
000000000011b7f8	str	q0, [x8, #0x110]
000000000011b7fc	ldurb	w27, [x29, #-0x89]
000000000011b800	tbnz	w27, #0x7, 0x11b850
000000000011b804	cmp	w27, #0x3
000000000011b808	b.ne	0x11b8bc
000000000011b80c	ldurh	w8, [x29, #-0xa0]
000000000011b810	mov	w11, #0x433e
000000000011b814	eor	w8, w8, w11
000000000011b818	ldurb	w9, [x29, #-0x9e]
000000000011b81c	mov	w10, #0x54
000000000011b820	eor	w9, w9, w10
000000000011b824	orr	w8, w8, w9
000000000011b828	cbz	w8, 0x11b8c8
000000000011b82c	ldurh	w8, [x29, #-0xa0]
000000000011b830	eor	w8, w8, w11
000000000011b834	ldurb	w9, [x29, #-0x9e]
000000000011b838	mov	w10, #0x4f
000000000011b83c	eor	w9, w9, w10
000000000011b840	orr	w8, w8, w9
000000000011b844	cbz	w8, 0x11b9f0
000000000011b848	sub	x8, x29, #0xa0
000000000011b84c	b	0x11b89c
000000000011b850	ldur	x8, [x29, #-0x98]
000000000011b854	cmp	x8, #0x3
000000000011b858	b.ne	0x11b8bc
000000000011b85c	ldur	x8, [x29, #-0xa0]
000000000011b860	ldrh	w9, [x8]
000000000011b864	mov	w12, #0x433e
000000000011b868	eor	w9, w9, w12
000000000011b86c	ldrb	w10, [x8, #0x2]
000000000011b870	mov	w11, #0x54
000000000011b874	eor	w10, w10, w11
000000000011b878	orr	w9, w9, w10
000000000011b87c	cbz	w9, 0x11b8c8
000000000011b880	ldrh	w9, [x8]
000000000011b884	eor	w9, w9, w12
000000000011b888	ldrb	w10, [x8, #0x2]
000000000011b88c	mov	w11, #0x4f
000000000011b890	eor	w10, w10, w11
000000000011b894	orr	w9, w9, w10
; ... (truncated 448 instructions)
```

### `GenericMol::AsConnTab() const`

- **符号原名**：`__ZNK10GenericMol9AsConnTabEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：466 行

```asm
0000000000229bb4	sub	sp, sp, #0x1b0
0000000000229bb8	stp	x28, x27, [sp, #0x150]
0000000000229bbc	stp	x26, x25, [sp, #0x160]
0000000000229bc0	stp	x24, x23, [sp, #0x170]
0000000000229bc4	stp	x22, x21, [sp, #0x180]
0000000000229bc8	stp	x20, x19, [sp, #0x190]
0000000000229bcc	stp	x29, x30, [sp, #0x1a0]
0000000000229bd0	add	x29, sp, #0x1a0
0000000000229bd4	mov	x20, x0
0000000000229bd8	mov	x22, x8
0000000000229bdc	add	x0, sp, #0x40
0000000000229be0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000229be4	ldrb	w8, [x20, #0x17]
0000000000229be8	sxtb	w9, w8
0000000000229bec	ldp	x10, x11, [x20]
0000000000229bf0	cmp	w9, #0x0
0000000000229bf4	csel	x1, x10, x20, lt
0000000000229bf8	csel	x2, x11, x8, lt
0000000000229bfc	add	x0, sp, #0x40
0000000000229c00	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229c04	mov	x21, x0
0000000000229c08	add	x19, sp, #0x28
0000000000229c0c	add	x8, sp, #0x28
0000000000229c10	bl	__Z10GetTextEOLv
0000000000229c14	ldrb	w8, [sp, #0x3f]
0000000000229c18	sxtb	w9, w8
0000000000229c1c	ldp	x10, x11, [sp, #0x28]
0000000000229c20	cmp	w9, #0x0
0000000000229c24	csel	x1, x10, x19, lt
0000000000229c28	csel	x2, x11, x8, lt
0000000000229c2c	mov	x0, x21
0000000000229c30	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229c34	ldp	x9, x8, [x20, #0x50]
0000000000229c38	sub	x8, x8, x9
0000000000229c3c	asr	x8, x8, #4
0000000000229c40	mov	x9, #0x6db7
0000000000229c44	movk	x9, #0xb6db, lsl #16
0000000000229c48	movk	x9, #0xdb6d, lsl #32
0000000000229c4c	movk	x9, #0x6db6, lsl #48
0000000000229c50	mul	x1, x8, x9
0000000000229c54	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000229c58	adrp	x1, 1772 ; 0x915000
0000000000229c5c	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000229c60	mov	w2, #0x1
0000000000229c64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229c68	ldp	x9, x8, [x20, #0x68]
0000000000229c6c	sub	x8, x8, x9
0000000000229c70	asr	x8, x8, #2
0000000000229c74	mov	x9, #0x6db7
0000000000229c78	movk	x9, #0xb6db, lsl #16
0000000000229c7c	movk	x9, #0xdb6d, lsl #32
0000000000229c80	movk	x9, #0x6db6, lsl #48
0000000000229c84	mul	x1, x8, x9
0000000000229c88	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000229c8c	mov	x21, x0
0000000000229c90	add	x19, sp, #0x10
0000000000229c94	add	x8, sp, #0x10
0000000000229c98	bl	__Z10GetTextEOLv
0000000000229c9c	ldrb	w8, [sp, #0x27]
0000000000229ca0	sxtb	w9, w8
0000000000229ca4	ldp	x10, x11, [sp, #0x10]
0000000000229ca8	cmp	w9, #0x0
0000000000229cac	csel	x1, x10, x19, lt
0000000000229cb0	csel	x2, x11, x8, lt
0000000000229cb4	mov	x0, x21
0000000000229cb8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229cbc	ldrsb	w8, [sp, #0x27]
0000000000229cc0	tbz	w8, #0x1f, 0x229ccc
0000000000229cc4	ldr	x0, [sp, #0x10]
0000000000229cc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229ccc	str	x22, [sp, #0x8]
0000000000229cd0	ldrsb	w8, [sp, #0x3f]
0000000000229cd4	tbz	w8, #0x1f, 0x229ce0
0000000000229cd8	ldr	x0, [sp, #0x28]
0000000000229cdc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229ce0	ldp	x19, x8, [x20, #0x50]
0000000000229ce4	cmp	x19, x8
0000000000229ce8	b.eq	0x229f00
0000000000229cec	add	x22, sp, #0x40
0000000000229cf0	mov	w23, #0xa
0000000000229cf4	mov	w24, #0x4
0000000000229cf8	mov	w25, #0x404
0000000000229cfc	add	x26, sp, #0x28
0000000000229d00	adrp	x21, 1772 ; 0x915000
0000000000229d04	add	x21, x21, #0x6c1 ; literal pool for: " "
0000000000229d08	ldr	x8, [sp, #0x40]
0000000000229d0c	ldur	x9, [x8, #-0x18]
0000000000229d10	add	x9, x22, x9
0000000000229d14	str	x23, [x9, #0x18]
0000000000229d18	ldur	x9, [x8, #-0x18]
0000000000229d1c	add	x9, x22, x9
0000000000229d20	str	x24, [x9, #0x10]
0000000000229d24	ldur	x8, [x8, #-0x18]
0000000000229d28	add	x8, x22, x8
0000000000229d2c	ldr	w9, [x8, #0x8]
0000000000229d30	orr	w9, w9, w25
0000000000229d34	str	w9, [x8, #0x8]
0000000000229d38	ldr	d0, [x19, #0x8]
0000000000229d3c	add	x0, sp, #0x40
0000000000229d40	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000229d44	ldr	x8, [x0]
0000000000229d48	ldur	x9, [x8, #-0x18]
0000000000229d4c	add	x9, x0, x9
0000000000229d50	str	x23, [x9, #0x18]
0000000000229d54	ldur	x9, [x8, #-0x18]
0000000000229d58	add	x9, x0, x9
0000000000229d5c	str	x24, [x9, #0x10]
0000000000229d60	ldur	x8, [x8, #-0x18]
0000000000229d64	add	x8, x0, x8
0000000000229d68	ldr	w9, [x8, #0x8]
0000000000229d6c	orr	w9, w9, w25
0000000000229d70	str	w9, [x8, #0x8]
0000000000229d74	ldr	d0, [x19, #0x10]
0000000000229d78	fneg	d0, d0
0000000000229d7c	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000229d80	ldr	x8, [x0]
0000000000229d84	ldur	x9, [x8, #-0x18]
0000000000229d88	add	x9, x0, x9
0000000000229d8c	str	x23, [x9, #0x18]
0000000000229d90	ldur	x9, [x8, #-0x18]
0000000000229d94	add	x9, x0, x9
0000000000229d98	str	x24, [x9, #0x10]
0000000000229d9c	ldur	x8, [x8, #-0x18]
0000000000229da0	add	x8, x0, x8
0000000000229da4	ldr	w9, [x8, #0x8]
0000000000229da8	orr	w9, w9, w25
0000000000229dac	str	w9, [x8, #0x8]
0000000000229db0	ldr	d0, [x19, #0x18]
0000000000229db4	fneg	d0, d0
0000000000229db8	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000229dbc	ldrsb	w8, [x19, #0x67]
0000000000229dc0	tbnz	w8, #0x1f, 0x229dfc
0000000000229dc4	and	x8, x8, #0xff
0000000000229dc8	cbz	x8, 0x229e04
0000000000229dcc	add	x0, sp, #0x40
0000000000229dd0	mov	x1, x21
0000000000229dd4	mov	w2, #0x1
0000000000229dd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229ddc	add	x8, x19, #0x50
0000000000229de0	ldrb	w9, [x19, #0x67]
0000000000229de4	sxtb	w10, w9
0000000000229de8	ldp	x11, x12, [x19, #0x50]
0000000000229dec	cmp	w10, #0x0
0000000000229df0	csel	x1, x11, x8, lt
0000000000229df4	csel	x2, x12, x9, lt
0000000000229df8	b	0x229e34
0000000000229dfc	ldr	x8, [x19, #0x58]
0000000000229e00	cbnz	x8, 0x229dcc
0000000000229e04	add	x0, sp, #0x40
0000000000229e08	mov	x1, x21
0000000000229e0c	mov	w2, #0x1
0000000000229e10	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229e14	mov	x8, x19
0000000000229e18	ldr	x9, [x8, #0x20]!
0000000000229e1c	ldrb	w10, [x8, #0x17]
0000000000229e20	sxtb	w11, w10
0000000000229e24	ldr	x12, [x8, #0x8]
0000000000229e28	cmp	w11, #0x0
0000000000229e2c	csel	x1, x9, x8, lt
0000000000229e30	csel	x2, x12, x10, lt
0000000000229e34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229e38	ldr	w1, [x19, #0x40]
0000000000229e3c	cbz	w1, 0x229eb8
0000000000229e40	cmp	w1, #0x1
0000000000229e44	b.lt	0x229e78
0000000000229e48	add	x0, sp, #0x28
0000000000229e4c	mov	w2, #0x2b
0000000000229e50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
0000000000229e54	ldrb	w8, [sp, #0x3f]
0000000000229e58	sxtb	w9, w8
0000000000229e5c	ldp	x10, x11, [sp, #0x28]
0000000000229e60	cmp	w9, #0x0
0000000000229e64	csel	x1, x10, x26, lt
0000000000229e68	csel	x2, x11, x8, lt
0000000000229e6c	add	x0, sp, #0x40
0000000000229e70	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229e74	b	0x229ea8
0000000000229e78	neg	w1, w1
0000000000229e7c	add	x0, sp, #0x28
0000000000229e80	mov	w2, #0x2d
0000000000229e84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
0000000000229e88	ldrb	w8, [sp, #0x3f]
0000000000229e8c	sxtb	w9, w8
0000000000229e90	ldp	x10, x11, [sp, #0x28]
0000000000229e94	cmp	w9, #0x0
0000000000229e98	csel	x1, x10, x26, lt
0000000000229e9c	csel	x2, x11, x8, lt
0000000000229ea0	add	x0, sp, #0x40
0000000000229ea4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229ea8	ldrsb	w8, [sp, #0x3f]
0000000000229eac	tbz	w8, #0x1f, 0x229eb8
0000000000229eb0	ldr	x0, [sp, #0x28]
0000000000229eb4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229eb8	add	x8, sp, #0x28
0000000000229ebc	bl	__Z10GetTextEOLv
0000000000229ec0	ldrb	w8, [sp, #0x3f]
0000000000229ec4	sxtb	w9, w8
0000000000229ec8	ldp	x10, x11, [sp, #0x28]
0000000000229ecc	cmp	w9, #0x0
0000000000229ed0	csel	x1, x10, x26, lt
0000000000229ed4	csel	x2, x11, x8, lt
0000000000229ed8	add	x0, sp, #0x40
0000000000229edc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229ee0	ldrsb	w8, [sp, #0x3f]
0000000000229ee4	tbz	w8, #0x1f, 0x229ef0
0000000000229ee8	ldr	x0, [sp, #0x28]
0000000000229eec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229ef0	add	x19, x19, #0x70
0000000000229ef4	ldr	x8, [x20, #0x58]
0000000000229ef8	cmp	x19, x8
0000000000229efc	b.ne	0x229d08
0000000000229f00	ldp	x24, x8, [x20, #0x68]
0000000000229f04	cmp	x24, x8
0000000000229f08	b.eq	0x22a1dc
0000000000229f0c	adrp	x21, 1772 ; 0x915000
0000000000229f10	add	x21, x21, #0x6c1 ; literal pool for: " "
0000000000229f14	adrp	x25, 1780 ; 0x91d000
0000000000229f18	add	x25, x25, #0x49f ; literal pool for: "  1 14"
0000000000229f1c	adrp	x26, 1847 ; 0x960000
0000000000229f20	add	x26, x26, #0x9e
0000000000229f24	mov	w22, #0x3
0000000000229f28	adrp	x27, 1780 ; 0x91d000
0000000000229f2c	add	x27, x27, #0x508 ; literal pool for: "  1  1"
0000000000229f30	add	x19, sp, #0x28
0000000000229f34	adrp	x28, 1945 ; 0x9c2000
0000000000229f38	add	x28, x28, #0xd40
0000000000229f3c	ldr	w1, [x24, #0x4]
0000000000229f40	add	x0, sp, #0x40
0000000000229f44	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000229f48	mov	x1, x21
0000000000229f4c	mov	w2, #0x1
0000000000229f50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000229f54	ldr	w1, [x24, #0x8]
0000000000229f58	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000229f5c	ldr	w8, [x24, #0xc]
0000000000229f60	cmp	w8, #0x80
0000000000229f64	b.gt	0x229fcc
0000000000229f68	cmp	w8, #0xf
0000000000229f6c	b.gt	0x22a018
0000000000229f70	add	w8, w8, #0x1
0000000000229f74	cmp	w8, #0x9
0000000000229f78	b.hi	0x22a0f0
0000000000229f7c	adr	x9, #20
0000000000229f80	ldrb	w10, [x26, x8]
0000000000229f84	add	x9, x9, x10, lsl #2
0000000000229f88	mov	x1, x25
0000000000229f8c	br	x9
0000000000229f90	ldr	w8, [x24, #0x18]
0000000000229f94	cmp	w8, #0x0
0000000000229f98	csel	w23, w8, wzr, gt
; ... (truncated 216 instructions)
```

### `GenericMol::ParseChemNote(istreamTracker&)`

- **符号原名**：`__ZN10GenericMol13ParseChemNoteER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：308 行

```asm
000000000011a468	stp	x26, x25, [sp, #-0x50]!
000000000011a46c	stp	x24, x23, [sp, #0x10]
000000000011a470	stp	x22, x21, [sp, #0x20]
000000000011a474	stp	x20, x19, [sp, #0x30]
000000000011a478	stp	x29, x30, [sp, #0x40]
000000000011a47c	add	x29, sp, #0x40
000000000011a480	sub	sp, sp, #0x250
000000000011a484	mov	x20, x1
000000000011a488	mov	x19, x0
000000000011a48c	sub	x22, x29, #0xd0
000000000011a490	adrp	x8, 2186 ; 0x9a4000
000000000011a494	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000011a498	ldr	x8, [x8]
000000000011a49c	stur	x8, [x29, #-0x48]
000000000011a4a0	add	x21, x1, #0x8
000000000011a4a4	ldr	w8, [x1, #0x20]
000000000011a4a8	add	w8, w8, #0x1
000000000011a4ac	str	w8, [x1, #0x20]
000000000011a4b0	ldr	x0, [x1]
000000000011a4b4	ldrsb	w2, [x1, #0x28]
000000000011a4b8	ldrb	w3, [x1, #0x29]
000000000011a4bc	mov	x1, x21
000000000011a4c0	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000011a4c4	mov	x0, x20
000000000011a4c8	bl	__ZNK14istreamTracker3eofEv
000000000011a4cc	tbnz	w0, #0x0, 0x11a598
000000000011a4d0	mov	w23, #0x202a
000000000011a4d4	movk	w23, #0x7441, lsl #16
000000000011a4d8	mov	w24, #0x6f74
000000000011a4dc	movk	w24, #0x236d, lsl #16
000000000011a4e0	ldrb	w8, [x20, #0x1f]
000000000011a4e4	sxtb	w9, w8
000000000011a4e8	ldr	x10, [x20, #0x10]
000000000011a4ec	cmp	w9, #0x0
000000000011a4f0	csel	x8, x10, x8, lt
000000000011a4f4	cmp	x8, #0x7
000000000011a4f8	b.lo	0x11a56c
000000000011a4fc	sub	x8, x29, #0xd0
000000000011a500	mov	x0, x20
000000000011a504	mov	x1, #0x0
000000000011a508	mov	w2, #0x7
000000000011a50c	bl	__ZNK14istreamTracker6substrEmm
000000000011a510	ldursb	w8, [x29, #-0xb9]
000000000011a514	tbnz	w8, #0x1f, 0x11a53c
000000000011a518	cmp	w8, #0x7
000000000011a51c	b.ne	0x11a56c
000000000011a520	ldur	w8, [x29, #-0xd0]
000000000011a524	eor	w8, w8, w23
000000000011a528	ldur	w9, [x22, #0x3]
000000000011a52c	eor	w9, w9, w24
000000000011a530	orr	w8, w8, w9
000000000011a534	cbnz	w8, 0x11a56c
000000000011a538	b	0x11a598
000000000011a53c	ldp	x0, x8, [x29, #-0xd0]
000000000011a540	cmp	x8, #0x7
000000000011a544	b.ne	0x11a568
000000000011a548	ldr	w8, [x0]
000000000011a54c	eor	w8, w8, w23
000000000011a550	ldur	w9, [x0, #0x3]
000000000011a554	eor	w9, w9, w24
000000000011a558	orr	w25, w8, w9
000000000011a55c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011a560	cbnz	w25, 0x11a56c
000000000011a564	b	0x11a598
000000000011a568	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011a56c	ldr	w8, [x20, #0x20]
000000000011a570	add	w8, w8, #0x1
000000000011a574	str	w8, [x20, #0x20]
000000000011a578	ldr	x0, [x20]
000000000011a57c	ldrsb	w2, [x20, #0x28]
000000000011a580	ldrb	w3, [x20, #0x29]
000000000011a584	mov	x1, x21
000000000011a588	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000011a58c	mov	x0, x20
000000000011a590	bl	__ZNK14istreamTracker3eofEv
000000000011a594	cbz	w0, 0x11a4e0
000000000011a598	mov	x0, x20
000000000011a59c	bl	__ZNK14istreamTracker3eofEv
000000000011a5a0	cbnz	w0, 0x11a898
000000000011a5a4	add	x23, sp, #0x20
000000000011a5a8	ldr	x0, [x20]
000000000011a5ac	sub	x8, x29, #0xd0
000000000011a5b0	bl	0x888e3c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5tellgEv
000000000011a5b4	ldr	w21, [x20, #0x20]
000000000011a5b8	mov	x0, x20
000000000011a5bc	bl	__ZNK14istreamTracker3eofEv
000000000011a5c0	tbnz	w0, #0x0, 0x11a63c
000000000011a5c4	mov	x0, x20
000000000011a5c8	bl	__ZN14istreamTracker7getlineEv
000000000011a5cc	add	x8, sp, #0xa8
000000000011a5d0	mov	x0, x20
000000000011a5d4	mov	x1, #0x0
000000000011a5d8	mov	w2, #0x1
000000000011a5dc	bl	__ZNK14istreamTracker6substrEmm
000000000011a5e0	ldrsb	w8, [sp, #0xbf]
000000000011a5e4	tbnz	w8, #0x1f, 0x11a600
000000000011a5e8	cmp	w8, #0x1
000000000011a5ec	b.ne	0x11a624
000000000011a5f0	ldrb	w8, [sp, #0xa8]
000000000011a5f4	cmp	w8, #0x2a
000000000011a5f8	b.ne	0x11a624
000000000011a5fc	b	0x11a63c
000000000011a600	ldp	x0, x8, [sp, #0xa8]
000000000011a604	cmp	x8, #0x1
000000000011a608	b.ne	0x11a620
000000000011a60c	ldrb	w24, [x0]
000000000011a610	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011a614	cmp	w24, #0x2a
000000000011a618	b.ne	0x11a624
000000000011a61c	b	0x11a63c
000000000011a620	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011a624	ldr	x8, [x19, #0x40]
000000000011a628	add	x8, x8, #0x1
000000000011a62c	str	x8, [x19, #0x40]
000000000011a630	mov	x0, x20
000000000011a634	bl	__ZNK14istreamTracker3eofEv
000000000011a638	cbz	w0, 0x11a5c4
000000000011a63c	ldr	x0, [x20]
000000000011a640	ldp	q0, q1, [x22, #0x60]
000000000011a644	stp	q0, q1, [x23, #0x170]
000000000011a648	ldur	x8, [x29, #-0x50]
000000000011a64c	str	x8, [sp, #0x1b0]
000000000011a650	ldp	q0, q1, [x22, #0x20]
000000000011a654	stp	q0, q1, [x23, #0x130]
000000000011a658	ldp	q1, q0, [x22, #0x40]
000000000011a65c	stp	q1, q0, [x23, #0x150]
000000000011a660	ldp	q1, q0, [x22]
000000000011a664	stp	q1, q0, [x23, #0x110]
000000000011a668	add	x1, sp, #0x130
000000000011a66c	bl	0x888e24 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgENS_4fposI11__mbstate_tEE
000000000011a670	str	w21, [x20, #0x20]
000000000011a674	ldr	x1, [x19, #0x40]
000000000011a678	str	w1, [x20, #0x24]
000000000011a67c	add	x21, x19, #0x50
000000000011a680	mov	x0, x21
000000000011a684	bl	__ZNSt3__16vectorI11GenericAtomNS_9allocatorIS1_EEE7reserveEm
000000000011a688	ldr	x24, [x19, #0x40]
000000000011a68c	stp	xzr, x21, [sp, #0x10]
000000000011a690	str	x20, [sp, #0x8]
000000000011a694	cbz	x24, 0x11a6d8
000000000011a698	add	x8, sp, #0xa8
000000000011a69c	add	x0, sp, #0x8
000000000011a6a0	bl	__ZN13GenericReaderI11GenericAtomEclEv
000000000011a6a4	add	x0, sp, #0x18
000000000011a6a8	add	x1, sp, #0xa8
000000000011a6ac	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI11GenericAtomNS_9allocatorIS2_EEEEEaSB8ue170006EOS2_
000000000011a6b0	ldrsb	w8, [sp, #0x10f]
000000000011a6b4	tbz	w8, #0x1f, 0x11a6c0
000000000011a6b8	ldr	x0, [sp, #0xf8]
000000000011a6bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011a6c0	ldrsb	w8, [sp, #0xdf]
000000000011a6c4	tbz	w8, #0x1f, 0x11a6d0
000000000011a6c8	ldr	x0, [sp, #0xc8]
000000000011a6cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011a6d0	subs	x24, x24, #0x1
000000000011a6d4	b.ne	0x11a698
000000000011a6d8	mov	x0, x20
000000000011a6dc	bl	__ZN14istreamTracker7getlineEv
000000000011a6e0	mov	x0, x20
000000000011a6e4	bl	__ZN14istreamTracker7getlineEv
000000000011a6e8	ldr	x0, [x20]
000000000011a6ec	add	x8, sp, #0xa8
000000000011a6f0	bl	0x888e3c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5tellgEv
000000000011a6f4	add	x8, sp, #0x9
000000000011a6f8	ldur	q0, [x8, #0xff]
000000000011a6fc	add	x8, sp, #0x19
000000000011a700	ldur	q1, [x8, #0xff]
000000000011a704	stp	q0, q1, [x22, #0x60]
000000000011a708	ldr	x8, [sp, #0x128]
000000000011a70c	stur	x8, [x29, #-0x50]
000000000011a710	ldur	q0, [sp, #0xc8]
000000000011a714	ldur	q1, [sp, #0xd8]
000000000011a718	stp	q0, q1, [x22, #0x20]
000000000011a71c	ldur	q0, [sp, #0xf8]
000000000011a720	ldur	q1, [sp, #0xe8]
000000000011a724	stp	q1, q0, [x22, #0x40]
000000000011a728	ldur	q0, [sp, #0xb8]
000000000011a72c	ldur	q1, [sp, #0xa8]
000000000011a730	stp	q1, q0, [x22]
000000000011a734	mov	x0, x20
000000000011a738	bl	__ZNK14istreamTracker3eofEv
000000000011a73c	tbnz	w0, #0x0, 0x11a7b8
000000000011a740	mov	x0, x20
000000000011a744	bl	__ZN14istreamTracker7getlineEv
000000000011a748	add	x8, sp, #0xa8
000000000011a74c	mov	x0, x20
000000000011a750	mov	x1, #0x0
000000000011a754	mov	w2, #0x1
000000000011a758	bl	__ZNK14istreamTracker6substrEmm
000000000011a75c	ldrsb	w8, [sp, #0xbf]
000000000011a760	tbnz	w8, #0x1f, 0x11a77c
000000000011a764	cmp	w8, #0x1
000000000011a768	b.ne	0x11a7a0
000000000011a76c	ldrb	w8, [sp, #0xa8]
000000000011a770	cmp	w8, #0x2a
000000000011a774	b.ne	0x11a7a0
000000000011a778	b	0x11a7b8
000000000011a77c	ldp	x0, x8, [sp, #0xa8]
000000000011a780	cmp	x8, #0x1
000000000011a784	b.ne	0x11a79c
000000000011a788	ldrb	w24, [x0]
000000000011a78c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011a790	cmp	w24, #0x2a
000000000011a794	b.ne	0x11a7a0
000000000011a798	b	0x11a7b8
000000000011a79c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011a7a0	ldr	x8, [x19, #0x48]
000000000011a7a4	add	x8, x8, #0x1
000000000011a7a8	str	x8, [x19, #0x48]
000000000011a7ac	mov	x0, x20
000000000011a7b0	bl	__ZNK14istreamTracker3eofEv
000000000011a7b4	cbz	w0, 0x11a740
000000000011a7b8	ldr	x0, [x20]
000000000011a7bc	ldp	q2, q1, [x22, #0x60]
000000000011a7c0	str	q1, [x23, #0x70]
000000000011a7c4	ldur	x8, [x29, #-0x50]
000000000011a7c8	str	x8, [sp, #0xa0]
000000000011a7cc	ldp	q0, q1, [x22, #0x20]
000000000011a7d0	stp	q0, q1, [sp, #0x40]
000000000011a7d4	ldp	q1, q0, [x22, #0x40]
000000000011a7d8	stp	q0, q2, [sp, #0x70]
000000000011a7dc	str	q1, [sp, #0x60]
000000000011a7e0	ldp	q1, q0, [x22]
000000000011a7e4	stp	q1, q0, [sp, #0x20]
000000000011a7e8	add	x1, sp, #0x20
000000000011a7ec	bl	0x888e24 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgENS_4fposI11__mbstate_tEE
000000000011a7f0	add	x22, x19, #0x68
000000000011a7f4	ldr	x1, [x19, #0x48]
000000000011a7f8	mov	x0, x22
000000000011a7fc	bl	__ZNSt3__16vectorI11GenericBondNS_9allocatorIS1_EEE7reserveEm
000000000011a800	ldr	x23, [x19, #0x48]
000000000011a804	stp	xzr, x22, [sp, #0x10]
000000000011a808	str	x20, [sp, #0x8]
000000000011a80c	cbz	x23, 0x11a830
000000000011a810	add	x8, sp, #0xa8
000000000011a814	add	x0, sp, #0x8
000000000011a818	bl	__ZN13GenericReaderI11GenericBondEclEv
000000000011a81c	add	x0, sp, #0x18
000000000011a820	add	x1, sp, #0xa8
000000000011a824	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI11GenericBondNS_9allocatorIS2_EEEEEaSB8ue170006EOS2_
000000000011a828	subs	x23, x23, #0x1
000000000011a82c	b.ne	0x11a810
000000000011a830	ldp	x9, x8, [x19, #0x68]
000000000011a834	sub	x8, x8, x9
000000000011a838	asr	x8, x8, #2
000000000011a83c	mov	x9, #0x6db7
000000000011a840	movk	x9, #0xb6db, lsl #16
000000000011a844	movk	x9, #0xdb6d, lsl #32
000000000011a848	movk	x9, #0x6db6, lsl #48
000000000011a84c	mul	x8, x8, x9
; ... (truncated 58 instructions)
```

### `GenericMol::GenericMol(CDXObject const*)`

- **符号原名**：`__ZN10GenericMolC2EPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：235 行

```asm
0000000000229804	sub	sp, sp, #0x140
0000000000229808	stp	x26, x25, [sp, #0xf0]
000000000022980c	stp	x24, x23, [sp, #0x100]
0000000000229810	stp	x22, x21, [sp, #0x110]
0000000000229814	stp	x20, x19, [sp, #0x120]
0000000000229818	stp	x29, x30, [sp, #0x130]
000000000022981c	add	x29, sp, #0x130
0000000000229820	mov	x21, x1
0000000000229824	mov	x19, x0
0000000000229828	stp	xzr, xzr, [x0, #0x8]
000000000022982c	str	xzr, [x0]
0000000000229830	mov	x20, x0
0000000000229834	str	xzr, [x20, #0x20]!
0000000000229838	stp	xzr, xzr, [x0, #0x28]
000000000022983c	adrp	x8, 1982 ; 0x9e7000
0000000000229840	add	x8, x8, #0x338
0000000000229844	ldr	d0, [x8]
0000000000229848	str	d0, [x0, #0x38]
000000000022984c	movi.2d	v0, #0000000000000000
0000000000229850	mov	x25, x0
0000000000229854	str	q0, [x25, #0x50]!
0000000000229858	str	q0, [x0, #0x40]
000000000022985c	stp	q0, q0, [x0, #0x60]
0000000000229860	cbz	x1, 0x2298b8
0000000000229864	adrp	x1, 1964 ; 0x9d5000
0000000000229868	add	x1, x1, #0x3e0
000000000022986c	adrp	x2, 1957 ; 0x9ce000
0000000000229870	add	x2, x2, #0x9f0
0000000000229874	mov	x0, x21
0000000000229878	mov	x3, #0x0
000000000022987c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000229880	cbz	x0, 0x2298b8
0000000000229884	sub	x8, x29, #0x70
0000000000229888	bl	__ZNK11CDXDocument4NameEv
000000000022988c	sub	x1, x29, #0x70
0000000000229890	mov	x0, x19
0000000000229894	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000229898	ldur	x0, [x29, #-0x58]
000000000022989c	cbz	x0, 0x2298a8
00000000002298a0	stur	x0, [x29, #-0x50]
00000000002298a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002298a8	ldursb	w8, [x29, #-0x59]
00000000002298ac	tbz	w8, #0x1f, 0x2298b8
00000000002298b0	ldur	x0, [x29, #-0x70]
00000000002298b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002298b8	adrp	x1, 1777 ; 0x91a000
00000000002298bc	add	x1, x1, #0x34e ; literal pool for: "CS ChemDraw"
00000000002298c0	mov	x0, x20
00000000002298c4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002298c8	strb	wzr, [x19, #0x18]
00000000002298cc	mov	x0, x21
00000000002298d0	mov	w1, #0x8001
00000000002298d4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000002298d8	cmp	x0, x1
00000000002298dc	b.eq	0x229aa0
00000000002298e0	ldr	x0, [x0, #0x28]
00000000002298e4	cbz	x0, 0x229aa0
00000000002298e8	adrp	x1, 1964 ; 0x9d5000
00000000002298ec	add	x1, x1, #0x3e0
00000000002298f0	adrp	x2, 1945 ; 0x9c2000
00000000002298f4	add	x2, x2, #0x218
00000000002298f8	mov	x3, #0x0
00000000002298fc	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000229900	cbz	x0, 0x229aa0
0000000000229904	mov	x22, x0
0000000000229908	sub	x0, x29, #0x70
000000000022990c	mov	x1, x22
0000000000229910	mov	w2, #0x8003
0000000000229914	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
0000000000229918	sub	x8, x29, #0x88
000000000022991c	stp	xzr, xzr, [x29, #-0x80]
0000000000229920	add	x8, x8, #0x8
0000000000229924	stur	x8, [x29, #-0x88]
0000000000229928	add	x8, sp, #0x90
000000000022992c	add	x8, x8, #0x8
0000000000229930	stp	xzr, xzr, [sp, #0x98]
0000000000229934	stp	xzr, x8, [sp, #0x88]
0000000000229938	add	x8, sp, #0x78
000000000022993c	add	x8, x8, #0x8
0000000000229940	stp	x8, xzr, [sp, #0x78]
0000000000229944	add	x8, sp, #0x60
0000000000229948	add	x8, x8, #0x8
000000000022994c	stp	xzr, xzr, [sp, #0x68]
0000000000229950	str	x8, [sp, #0x60]
0000000000229954	adrp	x23, 1964 ; 0x9d5000
0000000000229958	add	x23, x23, #0x3e0
000000000022995c	adrp	x24, 1964 ; 0x9d5000
0000000000229960	add	x24, x24, #0x1e0
0000000000229964	sub	x0, x29, #0x70
0000000000229968	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
000000000022996c	cbz	x0, 0x2299ac
0000000000229970	mov	x1, x23
0000000000229974	mov	x2, x24
0000000000229978	mov	x3, #0x0
000000000022997c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000229980	cbz	x0, 0x229964
0000000000229984	mov	x2, x0
0000000000229988	sub	x3, x29, #0x88
000000000022998c	add	x4, sp, #0x90
0000000000229990	add	x5, sp, #0x78
0000000000229994	add	x6, sp, #0x60
0000000000229998	mov	x0, x19
000000000022999c	mov	x1, x22
00000000002299a0	mov	x7, #0x0
00000000002299a4	bl	__ZN10GenericMol12ReadFragmentEPK7CDXPagePK9CDXObjectRNSt3__13mapIiiNS6_4lessIiEENS6_9allocatorINS6_4pairIKiiEEEEEESG_SG_RNS7_IPK7CDXNodeNS6_6vectorIPSH_NSA_ISL_EEEENS8_ISJ_EENSA_INSB_IKSJ_SN_EEEEEES5_
00000000002299a8	b	0x229964
00000000002299ac	add	x0, sp, #0x30
00000000002299b0	mov	x1, x22
00000000002299b4	mov	w2, #0x800a
00000000002299b8	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000002299bc	adrp	x23, 1964 ; 0x9d5000
00000000002299c0	add	x23, x23, #0x3e0
00000000002299c4	adrp	x24, 1964 ; 0x9d5000
00000000002299c8	add	x24, x24, #0x1e0
00000000002299cc	add	x0, sp, #0x30
00000000002299d0	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000002299d4	mov	x1, x0
00000000002299d8	cbz	x1, 0x229a44
00000000002299dc	mov	x0, sp
00000000002299e0	mov	w2, #0x8003
00000000002299e4	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000002299e8	mov	x0, sp
00000000002299ec	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000002299f0	cbz	x0, 0x229a30
00000000002299f4	mov	x1, x23
00000000002299f8	mov	x2, x24
00000000002299fc	mov	x3, #0x0
0000000000229a00	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000229a04	cbz	x0, 0x2299e8
0000000000229a08	mov	x2, x0
0000000000229a0c	sub	x3, x29, #0x88
0000000000229a10	add	x4, sp, #0x90
0000000000229a14	add	x5, sp, #0x78
0000000000229a18	add	x6, sp, #0x60
0000000000229a1c	mov	x0, x19
0000000000229a20	mov	x1, x22
0000000000229a24	mov	x7, #0x0
0000000000229a28	bl	__ZN10GenericMol12ReadFragmentEPK7CDXPagePK9CDXObjectRNSt3__13mapIiiNS6_4lessIiEENS6_9allocatorINS6_4pairIKiiEEEEEESG_SG_RNS7_IPK7CDXNodeNS6_6vectorIPSH_NSA_ISL_EEEENS8_ISJ_EENSA_INSB_IKSJ_SN_EEEEEES5_
0000000000229a2c	b	0x2299e8
0000000000229a30	ldr	x0, [sp, #0x10]
0000000000229a34	cbz	x0, 0x2299cc
0000000000229a38	str	x0, [sp, #0x18]
0000000000229a3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229a40	b	0x2299cc
0000000000229a44	mov	x0, x19
0000000000229a48	mov	x1, x21
0000000000229a4c	bl	__ZN10GenericMol7RescaleEPK9CDXObject
0000000000229a50	ldr	x0, [sp, #0x40]
0000000000229a54	cbz	x0, 0x229a60
0000000000229a58	str	x0, [sp, #0x48]
0000000000229a5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229a60	ldr	x1, [sp, #0x68]
0000000000229a64	add	x0, sp, #0x60
0000000000229a68	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000229a6c	ldr	x1, [sp, #0x80]
0000000000229a70	add	x0, sp, #0x78
0000000000229a74	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000229a78	ldr	x1, [sp, #0x98]
0000000000229a7c	add	x0, sp, #0x90
0000000000229a80	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000229a84	ldur	x1, [x29, #-0x80]
0000000000229a88	sub	x0, x29, #0x88
0000000000229a8c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000229a90	ldur	x0, [x29, #-0x60]
0000000000229a94	cbz	x0, 0x229aa0
0000000000229a98	stur	x0, [x29, #-0x58]
0000000000229a9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229aa0	mov	x0, x19
0000000000229aa4	ldp	x29, x30, [sp, #0x130]
0000000000229aa8	ldp	x20, x19, [sp, #0x120]
0000000000229aac	ldp	x22, x21, [sp, #0x110]
0000000000229ab0	ldp	x24, x23, [sp, #0x100]
0000000000229ab4	ldp	x26, x25, [sp, #0xf0]
0000000000229ab8	add	sp, sp, #0x140
0000000000229abc	ret
0000000000229ac0	b	0x229af4
0000000000229ac4	b	0x229afc
0000000000229ac8	b	0x229ae4
0000000000229acc	mov	x21, x0
0000000000229ad0	sub	x0, x29, #0x70
0000000000229ad4	bl	__ZN9CDXStringD1Ev
0000000000229ad8	b	0x229b6c
0000000000229adc	b	0x229ae4
0000000000229ae0	b	0x229ae4
0000000000229ae4	mov	x21, x0
0000000000229ae8	b	0x229b6c
0000000000229aec	b	0x229afc
0000000000229af0	b	0x229af4
0000000000229af4	mov	x21, x0
0000000000229af8	b	0x229b1c
0000000000229afc	mov	x21, x0
0000000000229b00	b	0x229b2c
0000000000229b04	b	0x229b08
0000000000229b08	mov	x21, x0
0000000000229b0c	ldr	x0, [sp, #0x10]
0000000000229b10	cbz	x0, 0x229b1c
0000000000229b14	str	x0, [sp, #0x18]
0000000000229b18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229b1c	ldr	x0, [sp, #0x40]
0000000000229b20	cbz	x0, 0x229b2c
0000000000229b24	str	x0, [sp, #0x48]
0000000000229b28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229b2c	ldr	x1, [sp, #0x68]
0000000000229b30	add	x0, sp, #0x60
0000000000229b34	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000229b38	ldr	x1, [sp, #0x80]
0000000000229b3c	add	x0, sp, #0x78
0000000000229b40	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000229b44	ldr	x1, [sp, #0x98]
0000000000229b48	add	x0, sp, #0x90
0000000000229b4c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000229b50	ldur	x1, [x29, #-0x80]
0000000000229b54	sub	x0, x29, #0x88
0000000000229b58	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000229b5c	ldur	x0, [x29, #-0x60]
0000000000229b60	cbz	x0, 0x229b6c
0000000000229b64	stur	x0, [x29, #-0x58]
0000000000229b68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229b6c	ldr	x0, [x19, #0x68]
0000000000229b70	cbz	x0, 0x229b7c
0000000000229b74	str	x0, [x19, #0x70]
0000000000229b78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229b7c	stur	x25, [x29, #-0x70]
0000000000229b80	sub	x0, x29, #0x70
0000000000229b84	bl	__ZNSt3__16vectorI11GenericAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000229b88	ldrsb	w8, [x19, #0x37]
0000000000229b8c	tbz	w8, #0x1f, 0x229b98
0000000000229b90	ldr	x0, [x20]
0000000000229b94	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229b98	ldrsb	w8, [x19, #0x17]
0000000000229b9c	tbz	w8, #0x1f, 0x229ba8
0000000000229ba0	ldr	x0, [x19]
0000000000229ba4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000229ba8	mov	x0, x21
0000000000229bac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `GenericMol::ParseConnTab(istreamTracker&)`

- **符号原名**：`__ZN10GenericMol12ParseConnTabER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：202 行

```asm
000000000011b188	sub	sp, sp, #0x1e0
000000000011b18c	stp	x28, x27, [sp, #0x1a0]
000000000011b190	stp	x22, x21, [sp, #0x1b0]
000000000011b194	stp	x20, x19, [sp, #0x1c0]
000000000011b198	stp	x29, x30, [sp, #0x1d0]
000000000011b19c	add	x29, sp, #0x1d0
000000000011b1a0	mov	x19, x1
000000000011b1a4	mov	x20, x0
000000000011b1a8	ldr	w8, [x1, #0x20]
000000000011b1ac	add	w8, w8, #0x1
000000000011b1b0	str	w8, [x1, #0x20]
000000000011b1b4	ldr	x0, [x1]
000000000011b1b8	add	x21, x1, #0x8
000000000011b1bc	ldrsb	w2, [x1, #0x28]
000000000011b1c0	ldrb	w3, [x1, #0x29]
000000000011b1c4	mov	x1, x21
000000000011b1c8	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
000000000011b1cc	mov	x0, x20
000000000011b1d0	mov	x1, x21
000000000011b1d4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000011b1d8	mov	x0, x19
000000000011b1dc	bl	__ZNK14istreamTracker3eofEv
000000000011b1e0	cbnz	w0, 0x11b370
000000000011b1e4	mov	x0, x19
000000000011b1e8	bl	__ZN14istreamTracker7getlineEv
000000000011b1ec	add	x0, sp, #0x8
000000000011b1f0	mov	x1, x21
000000000011b1f4	mov	w2, #0x8
000000000011b1f8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000011b1fc	str	xzr, [sp]
000000000011b200	add	x0, sp, #0x8
000000000011b204	add	x1, sp, #0x4
000000000011b208	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
000000000011b20c	add	x0, sp, #0x8
000000000011b210	mov	x1, sp
000000000011b214	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
000000000011b218	ldr	w1, [sp, #0x4]
000000000011b21c	lsr	w8, w1, #4
000000000011b220	cmp	w8, #0x270
000000000011b224	b.hi	0x11b3c4
000000000011b228	ldr	w8, [sp]
000000000011b22c	tbnz	w8, #0x1f, 0x11b3c4
000000000011b230	mov	w9, #0x2710
000000000011b234	cmp	w8, w9
000000000011b238	b.ge	0x11b3c4
000000000011b23c	stp	x1, x8, [x20, #0x40]
000000000011b240	add	x21, x20, #0x50
000000000011b244	str	w1, [x19, #0x24]
000000000011b248	mov	x0, x21
000000000011b24c	bl	__ZNSt3__16vectorI11GenericAtomNS_9allocatorIS1_EEE7reserveEm
000000000011b250	ldr	x22, [x20, #0x40]
000000000011b254	mov	x8, #0x100000000
000000000011b258	stur	x19, [x29, #-0x48]
000000000011b25c	stp	x8, x21, [x29, #-0x40]
000000000011b260	cbz	x22, 0x11b2a4
000000000011b264	sub	x8, x29, #0xb8
000000000011b268	sub	x0, x29, #0x48
000000000011b26c	bl	__ZN13GenericReaderI11GenericAtomEclEv
000000000011b270	sub	x0, x29, #0x38
000000000011b274	sub	x1, x29, #0xb8
000000000011b278	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI11GenericAtomNS_9allocatorIS2_EEEEEaSB8ue170006EOS2_
000000000011b27c	ldursb	w8, [x29, #-0x51]
000000000011b280	tbz	w8, #0x1f, 0x11b28c
000000000011b284	ldur	x0, [x29, #-0x68]
000000000011b288	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b28c	ldursb	w8, [x29, #-0x81]
000000000011b290	tbz	w8, #0x1f, 0x11b29c
000000000011b294	ldur	x0, [x29, #-0x98]
000000000011b298	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b29c	subs	x22, x22, #0x1
000000000011b2a0	b.ne	0x11b264
000000000011b2a4	add	x22, x20, #0x68
000000000011b2a8	ldr	x1, [x20, #0x48]
000000000011b2ac	mov	x0, x22
000000000011b2b0	bl	__ZNSt3__16vectorI11GenericBondNS_9allocatorIS1_EEE7reserveEm
000000000011b2b4	ldr	x20, [x20, #0x48]
000000000011b2b8	mov	x8, #0x100000000
000000000011b2bc	stur	x19, [x29, #-0x48]
000000000011b2c0	stp	x8, x22, [x29, #-0x40]
000000000011b2c4	cbz	x20, 0x11b2e8
000000000011b2c8	sub	x8, x29, #0xb8
000000000011b2cc	sub	x0, x29, #0x48
000000000011b2d0	bl	__ZN13GenericReaderI11GenericBondEclEv
000000000011b2d4	sub	x0, x29, #0x38
000000000011b2d8	sub	x1, x29, #0xb8
000000000011b2dc	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI11GenericBondNS_9allocatorIS2_EEEEEaSB8ue170006EOS2_
000000000011b2e0	subs	x20, x20, #0x1
000000000011b2e4	b.ne	0x11b2c8
000000000011b2e8	sub	x0, x29, #0xb8
000000000011b2ec	mov	x1, x21
000000000011b2f0	mov	x2, x22
000000000011b2f4	bl	__ZN15CumuleneLabelerI11GenericAtom11GenericBondEclERNSt3__16vectorIS0_NS3_9allocatorIS0_EEEERNS4_IS1_NS5_IS1_EEEE
000000000011b2f8	adrp	x20, 2185 ; 0x9a4000
000000000011b2fc	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000011b300	ldr	x8, [x20]
000000000011b304	str	x8, [sp, #0x8]
000000000011b308	ldr	x9, [x20, #0x18]
000000000011b30c	ldur	x8, [x8, #-0x18]
000000000011b310	add	x21, sp, #0x8
000000000011b314	str	x9, [x21, x8]
000000000011b318	add	x19, x21, #0x10
000000000011b31c	adrp	x8, 2237 ; 0x9d8000
000000000011b320	add	x8, x8, #0x750
000000000011b324	add	x8, x8, #0x10
000000000011b328	str	x8, [sp, #0x18]
000000000011b32c	ldrsb	w8, [sp, #0x6f]
000000000011b330	tbz	w8, #0x1f, 0x11b33c
000000000011b334	ldr	x0, [sp, #0x58]
000000000011b338	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b33c	mov	x0, x19
000000000011b340	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000011b344	add	x1, x20, #0x8
000000000011b348	add	x0, sp, #0x8
000000000011b34c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000011b350	add	x0, x21, #0x78
000000000011b354	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000011b358	ldp	x29, x30, [sp, #0x1d0]
000000000011b35c	ldp	x20, x19, [sp, #0x1c0]
000000000011b360	ldp	x22, x21, [sp, #0x1b0]
000000000011b364	ldp	x28, x27, [sp, #0x1a0]
000000000011b368	add	sp, sp, #0x1e0
000000000011b36c	ret
000000000011b370	mov	w0, #0x30
000000000011b374	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000011b378	mov	x20, x0
000000000011b37c	adrp	x1, 2047 ; 0x91a000
000000000011b380	add	x1, x1, #0x2b5 ; literal pool for: "Unexpected end of file."
000000000011b384	add	x0, sp, #0x8
000000000011b388	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000011b38c	ldr	w2, [x19, #0x20]
000000000011b390	mov	w22, #0x1
000000000011b394	add	x1, sp, #0x8
000000000011b398	mov	x0, x20
000000000011b39c	mov	x3, x21
000000000011b3a0	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
000000000011b3a4	mov	w22, #0x0
000000000011b3a8	adrp	x1, 2213 ; 0x9c0000
000000000011b3ac	add	x1, x1, #0x148
000000000011b3b0	adrp	x2, -2 ; 0x119000
000000000011b3b4	add	x2, x2, #0xd48
000000000011b3b8	mov	x0, x20
000000000011b3bc	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000011b3c0	b	0x11b414
000000000011b3c4	mov	w0, #0x30
000000000011b3c8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000011b3cc	mov	x20, x0
000000000011b3d0	adrp	x1, 2047 ; 0x91a000
000000000011b3d4	add	x1, x1, #0x301 ; literal pool for: "Number of atoms or bonds must be at least 1 but less than 10000."
000000000011b3d8	sub	x0, x29, #0xb8
000000000011b3dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000011b3e0	ldr	w2, [x19, #0x20]
000000000011b3e4	mov	w22, #0x1
000000000011b3e8	sub	x1, x29, #0xb8
000000000011b3ec	mov	x0, x20
000000000011b3f0	mov	x3, x21
000000000011b3f4	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
000000000011b3f8	mov	w22, #0x0
000000000011b3fc	adrp	x1, 2213 ; 0x9c0000
000000000011b400	add	x1, x1, #0x148
000000000011b404	adrp	x2, -2 ; 0x119000
000000000011b408	add	x2, x2, #0xd48
000000000011b40c	mov	x0, x20
000000000011b410	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000011b414	brk	#0x1
000000000011b418	mov	x19, x0
000000000011b41c	ldursb	w8, [x29, #-0xa1]
000000000011b420	tbz	w8, #0x1f, 0x11b434
000000000011b424	ldur	x0, [x29, #-0xb8]
000000000011b428	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b42c	tbnz	w22, #0x0, 0x11b440
000000000011b430	b	0x11b4a0
000000000011b434	cbnz	w22, 0x11b440
000000000011b438	b	0x11b4a0
000000000011b43c	mov	x19, x0
000000000011b440	mov	x0, x20
000000000011b444	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000011b448	b	0x11b4a0
000000000011b44c	mov	x19, x0
000000000011b450	ldrsb	w8, [sp, #0x1f]
000000000011b454	tbz	w8, #0x1f, 0x11b468
000000000011b458	ldr	x0, [sp, #0x8]
000000000011b45c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011b460	tbnz	w22, #0x0, 0x11b474
000000000011b464	b	0x11b4a8
000000000011b468	cbnz	w22, 0x11b474
000000000011b46c	b	0x11b4a8
000000000011b470	mov	x19, x0
000000000011b474	mov	x0, x20
000000000011b478	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000011b47c	b	0x11b4a8
000000000011b480	b	0x11b49c
000000000011b484	b	0x11b49c
000000000011b488	b	0x11b49c
000000000011b48c	mov	x19, x0
000000000011b490	sub	x0, x29, #0xb8
000000000011b494	bl	__ZN11GenericAtomD1Ev
000000000011b498	b	0x11b4a0
000000000011b49c	mov	x19, x0
000000000011b4a0	add	x0, sp, #0x8
000000000011b4a4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000011b4a8	mov	x0, x19
000000000011b4ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `GenericMol::operator CDXObject*() const`

- **符号原名**：`__ZNK10GenericMolcvP9CDXObjectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
00000000001191c4	sub	sp, sp, #0xd0
00000000001191c8	stp	x22, x21, [sp, #0xa0]
00000000001191cc	stp	x20, x19, [sp, #0xb0]
00000000001191d0	stp	x29, x30, [sp, #0xc0]
00000000001191d4	add	x29, sp, #0xc0
00000000001191d8	mov	x20, x0
00000000001191dc	mov	w0, #0x2b8
00000000001191e0	bl	0x889298 ; symbol stub for: __Znwm
00000000001191e4	mov	x19, x0
00000000001191e8	mov	w1, #0x0
00000000001191ec	bl	__ZN11CDXDocumentC1Ei
00000000001191f0	ldr	w8, [x19, #0x228]
00000000001191f4	orr	w8, w8, #0x2000
00000000001191f8	str	w8, [x19, #0x228]
00000000001191fc	ldr	d0, [x20, #0x38]
0000000000119200	fcvtzs	w8, d0, #0x10
0000000000119204	str	w8, [x19, #0x128]
0000000000119208	mov	w0, #0xf8
000000000011920c	bl	0x889298 ; symbol stub for: __Znwm
0000000000119210	mov	x21, x0
0000000000119214	mov	w1, #0x0
0000000000119218	bl	__ZN7CDXPageC1Ei
000000000011921c	mov	x0, x19
0000000000119220	mov	x1, x21
0000000000119224	bl	__ZN9CDXObject8AddChildEPS_
0000000000119228	add	x1, x20, #0x50
000000000011922c	ldr	d0, [x20, #0x38]
0000000000119230	adrp	x8, 2114 ; 0x95b000
0000000000119234	ldr	d1, [x8, #0xbe8]
0000000000119238	fdiv	d0, d0, d1
000000000011923c	add	x0, sp, #0x58
0000000000119240	mov	w2, #0x1
0000000000119244	mov	w3, #0x1
0000000000119248	mov	w4, #0x1
000000000011924c	mov	w5, #0x1
0000000000119250	bl	__ZN11RangeFinderI11GenericAtomEC2ERKNSt3__16vectorIS0_NS2_9allocatorIS0_EEEEdiiib
0000000000119254	add	x0, sp, #0x8
0000000000119258	add	x3, sp, #0x58
000000000011925c	mov	x1, x20
0000000000119260	mov	x2, x21
0000000000119264	bl	__ZN24GenericMoleculeGeneratorC2ERK10GenericMolP7CDXPageRK11RangeFinderI11GenericAtomE
0000000000119268	ldp	x21, x22, [x20, #0x50]
000000000011926c	cmp	x21, x22
0000000000119270	b.eq	0x119288
0000000000119274	add	x0, sp, #0x8
0000000000119278	mov	x1, x21
000000000011927c	bl	__ZN24GenericMoleculeGeneratorclERK11GenericAtom
0000000000119280	add	x21, x21, #0x70
0000000000119284	b	0x11926c
0000000000119288	ldp	x21, x20, [x20, #0x68]
000000000011928c	cmp	x21, x20
0000000000119290	b.eq	0x1192a8
0000000000119294	add	x0, sp, #0x8
0000000000119298	mov	x1, x21
000000000011929c	bl	__ZN24GenericMoleculeGeneratorclERK11GenericBond
00000000001192a0	add	x21, x21, #0x1c
00000000001192a4	b	0x11928c
00000000001192a8	ldr	x0, [sp, #0x30]
00000000001192ac	cbz	x0, 0x1192b8
00000000001192b0	str	x0, [sp, #0x38]
00000000001192b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001192b8	ldr	x0, [sp, #0x18]
00000000001192bc	cbz	x0, 0x1192c8
00000000001192c0	str	x0, [sp, #0x20]
00000000001192c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001192c8	mov	x0, x19
00000000001192cc	ldp	x29, x30, [sp, #0xc0]
00000000001192d0	ldp	x20, x19, [sp, #0xb0]
00000000001192d4	ldp	x22, x21, [sp, #0xa0]
00000000001192d8	add	sp, sp, #0xd0
00000000001192dc	ret
00000000001192e0	b	0x119308
00000000001192e4	b	0x119308
00000000001192e8	mov	x20, x0
00000000001192ec	mov	x0, x21
00000000001192f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001192f4	b	0x119320
00000000001192f8	mov	x20, x0
00000000001192fc	mov	x0, x19
0000000000119300	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000119304	b	0x119330
0000000000119308	mov	x20, x0
000000000011930c	b	0x119320
0000000000119310	b	0x119314
0000000000119314	mov	x20, x0
0000000000119318	add	x0, sp, #0x8
000000000011931c	bl	__ZN24GenericMoleculeGeneratorD1Ev
0000000000119320	ldr	x8, [x19]
0000000000119324	ldr	x8, [x8, #0x48]
0000000000119328	mov	x0, x19
000000000011932c	blr	x8
0000000000119330	mov	x0, x20
0000000000119334	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `GenericMol::GenericMol(std::__1::basic_istream<char, std::__1::char_traits<char>>&, GenericType, char)`

- **符号原名**：`__ZN10GenericMolC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE11GenericTypec`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
000000000011bf98	sub	sp, sp, #0x70
000000000011bf9c	stp	x24, x23, [sp, #0x30]
000000000011bfa0	stp	x22, x21, [sp, #0x40]
000000000011bfa4	stp	x20, x19, [sp, #0x50]
000000000011bfa8	stp	x29, x30, [sp, #0x60]
000000000011bfac	add	x29, sp, #0x60
000000000011bfb0	mov	x22, x3
000000000011bfb4	mov	x21, x2
000000000011bfb8	mov	x23, x1
000000000011bfbc	mov	x19, x0
000000000011bfc0	stp	xzr, xzr, [x0, #0x8]
000000000011bfc4	str	xzr, [x0]
000000000011bfc8	mov	x20, x0
000000000011bfcc	str	xzr, [x20, #0x20]!
000000000011bfd0	stp	xzr, xzr, [x0, #0x28]
000000000011bfd4	adrp	x8, 2252 ; 0x9e7000
000000000011bfd8	add	x8, x8, #0x338
000000000011bfdc	ldr	d0, [x8]
000000000011bfe0	str	d0, [x0, #0x38]
000000000011bfe4	movi.2d	v0, #0000000000000000
000000000011bfe8	mov	x24, x0
000000000011bfec	str	q0, [x24, #0x50]!
000000000011bff0	strb	wzr, [x0, #0x18]
000000000011bff4	stp	q0, q0, [x0, #0x60]
000000000011bff8	adrp	x1, 2047 ; 0x91a000
000000000011bffc	add	x1, x1, #0x34e ; literal pool for: "CS ChemDraw"
000000000011c000	mov	x0, x20
000000000011c004	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000011c008	stp	xzr, xzr, [x19, #0x40]
000000000011c00c	str	x23, [sp]
000000000011c010	mov	x8, sp
000000000011c014	add	x0, x8, #0x8
000000000011c018	adrp	x1, 2041 ; 0x915000
000000000011c01c	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000011c020	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000011c024	str	xzr, [sp, #0x20]
000000000011c028	strb	w22, [sp, #0x28]
000000000011c02c	strb	wzr, [sp, #0x29]
000000000011c030	cbz	w21, 0x11c054
000000000011c034	cmp	w21, #0x1
000000000011c038	b.eq	0x11c064
000000000011c03c	cmp	w21, #0x2
000000000011c040	b.ne	0x11c070
000000000011c044	mov	x1, sp
000000000011c048	mov	x0, x19
000000000011c04c	bl	__ZN10GenericMol8ParseSMDER14istreamTracker
000000000011c050	b	0x11c070
000000000011c054	mov	x1, sp
000000000011c058	mov	x0, x19
000000000011c05c	bl	__ZN10GenericMol13ParseChemNoteER14istreamTracker
000000000011c060	b	0x11c070
000000000011c064	mov	x1, sp
000000000011c068	mov	x0, x19
000000000011c06c	bl	__ZN10GenericMol12ParseConnTabER14istreamTracker
000000000011c070	ldrsb	w8, [sp, #0x1f]
000000000011c074	tbz	w8, #0x1f, 0x11c080
000000000011c078	ldr	x0, [sp, #0x8]
000000000011c07c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011c080	mov	x0, x19
000000000011c084	ldp	x29, x30, [sp, #0x60]
000000000011c088	ldp	x20, x19, [sp, #0x50]
000000000011c08c	ldp	x22, x21, [sp, #0x40]
000000000011c090	ldp	x24, x23, [sp, #0x30]
000000000011c094	add	sp, sp, #0x70
000000000011c098	ret
000000000011c09c	mov	x21, x0
000000000011c0a0	ldrsb	w8, [sp, #0x1f]
000000000011c0a4	tbz	w8, #0x1f, 0x11c0bc
000000000011c0a8	ldr	x0, [sp, #0x8]
000000000011c0ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011c0b0	b	0x11c0bc
000000000011c0b4	b	0x11c0b8
000000000011c0b8	mov	x21, x0
000000000011c0bc	ldr	x0, [x19, #0x68]
000000000011c0c0	cbz	x0, 0x11c0cc
000000000011c0c4	str	x0, [x19, #0x70]
000000000011c0c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011c0cc	str	x24, [sp]
000000000011c0d0	mov	x0, sp
000000000011c0d4	bl	__ZNSt3__16vectorI11GenericAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000011c0d8	ldrsb	w8, [x19, #0x37]
000000000011c0dc	tbz	w8, #0x1f, 0x11c0e8
000000000011c0e0	ldr	x0, [x20]
000000000011c0e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011c0e8	ldrsb	w8, [x19, #0x17]
000000000011c0ec	tbz	w8, #0x1f, 0x11c0f8
000000000011c0f0	ldr	x0, [x19]
000000000011c0f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011c0f8	mov	x0, x21
000000000011c0fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `GenericMol::Rescale(CDXObject const*)`

- **符号原名**：`__ZN10GenericMol7RescaleEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
0000000000229710	sub	sp, sp, #0x70
0000000000229714	stp	x20, x19, [sp, #0x50]
0000000000229718	stp	x29, x30, [sp, #0x60]
000000000022971c	add	x29, sp, #0x60
0000000000229720	cbz	x1, 0x2297f4
0000000000229724	mov	x19, x0
0000000000229728	adrp	x8, 1964 ; 0x9d5000
000000000022972c	add	x8, x8, #0x3e0
0000000000229730	adrp	x2, 1957 ; 0x9ce000
0000000000229734	add	x2, x2, #0x9f0
0000000000229738	mov	x0, x1
000000000022973c	mov	x1, x8
0000000000229740	mov	x3, #0x0
0000000000229744	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000229748	cbz	x0, 0x2297f4
000000000022974c	ldrb	w8, [x0, #0x229]
0000000000229750	tbz	w8, #0x5, 0x2297f4
0000000000229754	ldr	w20, [x0, #0x128]
0000000000229758	add	x1, x19, #0x50
000000000022975c	mov	x0, sp
0000000000229760	fmov	d0, #1.00000000
0000000000229764	mov	w2, #0x1
0000000000229768	mov	w3, #-0x1
000000000022976c	mov	w4, #-0x1
0000000000229770	mov	w5, #0x1
0000000000229774	bl	__ZN11RangeFinderI11GenericAtomEC2ERKNSt3__16vectorIS0_NS2_9allocatorIS0_EEEEdiiib
0000000000229778	ldp	x8, x9, [x19, #0x50]
000000000022977c	cmp	x8, x9
0000000000229780	b.eq	0x2297f4
0000000000229784	scvtf	d0, w20
0000000000229788	mov	x10, #0x3ef0000000000000
000000000022978c	fmov	d1, x10
0000000000229790	fmul	d0, d0, d1
0000000000229794	adrp	x10, 1842 ; 0x95b000
0000000000229798	ldr	d1, [x10, #0xbe8]
000000000022979c	fdiv	d0, d1, d0
00000000002297a0	ldur	q1, [sp, #0x18]
00000000002297a4	ldr	q2, [sp]
00000000002297a8	fadd.2d	v1, v1, v2
00000000002297ac	fmov.2d	v2, #0.50000000
00000000002297b0	fmul.2d	v1, v1, v2
00000000002297b4	ldr	d2, [sp, #0x28]
00000000002297b8	ldr	d3, [sp, #0x10]
00000000002297bc	fadd	d2, d2, d3
00000000002297c0	fmov	d3, #0.50000000
00000000002297c4	fmul	d2, d2, d3
00000000002297c8	ldur	q3, [x8, #0x8]
00000000002297cc	fsub.2d	v3, v3, v1
00000000002297d0	fmul.2d	v3, v3, v0[0]
00000000002297d4	stur	q3, [x8, #0x8]
00000000002297d8	ldr	d3, [x8, #0x18]
00000000002297dc	fsub	d3, d3, d2
00000000002297e0	fmul	d3, d0, d3
00000000002297e4	str	d3, [x8, #0x18]
00000000002297e8	add	x8, x8, #0x70
00000000002297ec	cmp	x8, x9
00000000002297f0	b.ne	0x2297c8
00000000002297f4	ldp	x29, x30, [sp, #0x60]
00000000002297f8	ldp	x20, x19, [sp, #0x50]
00000000002297fc	add	sp, sp, #0x70
0000000000229800	ret
```

### `GenericMol::Atom(int) const`

- **符号原名**：`__ZNK10GenericMol4AtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000227e9c	stp	x20, x19, [sp, #-0x20]!
0000000000227ea0	stp	x29, x30, [sp, #0x10]
0000000000227ea4	add	x29, sp, #0x10
0000000000227ea8	subs	w8, w1, #0x1
0000000000227eac	b.lt	0x227ebc
0000000000227eb0	ldr	x9, [x0, #0x40]
0000000000227eb4	cmp	x9, w1, uxtw
0000000000227eb8	b.hs	0x227ed8
0000000000227ebc	adrp	x8, 1917 ; 0x9a4000
0000000000227ec0	ldr	x8, [x8, #0x198] ; literal pool symbol address: __ZGVZNK10GenericMol4AtomEiE5dummy
0000000000227ec4	ldaprb	w8, [x8]
0000000000227ec8	tbz	w8, #0x0, 0x227ef0
0000000000227ecc	adrp	x0, 1917 ; 0x9a4000
0000000000227ed0	ldr	x0, [x0, #0xb08] ; literal pool symbol address: __ZZNK10GenericMol4AtomEiE5dummy
0000000000227ed4	b	0x227ee4
0000000000227ed8	ldr	x9, [x0, #0x50]
0000000000227edc	mov	w10, #0x70
0000000000227ee0	umaddl	x0, w8, w10, x9
0000000000227ee4	ldp	x29, x30, [sp, #0x10]
0000000000227ee8	ldp	x20, x19, [sp], #0x20
0000000000227eec	ret
0000000000227ef0	adrp	x0, 1917 ; 0x9a4000
0000000000227ef4	ldr	x0, [x0, #0x198] ; literal pool symbol address: __ZGVZNK10GenericMol4AtomEiE5dummy
0000000000227ef8	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
0000000000227efc	cbz	w0, 0x227ecc
0000000000227f00	adrp	x0, 1917 ; 0x9a4000
0000000000227f04	ldr	x0, [x0, #0xb08] ; literal pool symbol address: __ZZNK10GenericMol4AtomEiE5dummy
0000000000227f08	bl	__ZN11GenericAtomC2Ev
0000000000227f0c	adrp	x0, -267 ; 0x11c000
0000000000227f10	add	x0, x0, #0x318
0000000000227f14	adrp	x19, 1917 ; 0x9a4000
0000000000227f18	ldr	x19, [x19, #0xb08] ; literal pool symbol address: __ZZNK10GenericMol4AtomEiE5dummy
0000000000227f1c	adrp	x2, -551 ; 0x0
0000000000227f20	add	x2, x2, #0x0
0000000000227f24	mov	x1, x19
0000000000227f28	bl	0x8892bc ; symbol stub for: ___cxa_atexit
0000000000227f2c	adrp	x0, 1917 ; 0x9a4000
0000000000227f30	ldr	x0, [x0, #0x198] ; literal pool symbol address: __ZGVZNK10GenericMol4AtomEiE5dummy
0000000000227f34	bl	0x88931c ; symbol stub for: ___cxa_guard_release
0000000000227f38	mov	x0, x19
0000000000227f3c	b	0x227ee4
0000000000227f40	mov	x19, x0
0000000000227f44	adrp	x0, 1917 ; 0x9a4000
0000000000227f48	ldr	x0, [x0, #0x198] ; literal pool symbol address: __ZGVZNK10GenericMol4AtomEiE5dummy
0000000000227f4c	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
0000000000227f50	mov	x0, x19
0000000000227f54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `GenericMol::Bond(int) const`

- **符号原名**：`__ZNK10GenericMol4BondEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
0000000000228134	stp	x20, x19, [sp, #-0x20]!
0000000000228138	stp	x29, x30, [sp, #0x10]
000000000022813c	add	x29, sp, #0x10
0000000000228140	subs	w8, w1, #0x1
0000000000228144	b.lt	0x228154
0000000000228148	ldr	x9, [x0, #0x48]
000000000022814c	cmp	x9, w1, uxtw
0000000000228150	b.hs	0x228170
0000000000228154	adrp	x8, 1916 ; 0x9a4000
0000000000228158	ldr	x8, [x8, #0x1a0] ; literal pool symbol address: __ZGVZNK10GenericMol4BondEiE5dummy
000000000022815c	ldaprb	w8, [x8]
0000000000228160	tbz	w8, #0x0, 0x228188
0000000000228164	adrp	x0, 1916 ; 0x9a4000
0000000000228168	ldr	x0, [x0, #0xb10] ; literal pool symbol address: __ZZNK10GenericMol4BondEiE5dummy
000000000022816c	b	0x22817c
0000000000228170	ldr	x9, [x0, #0x68]
0000000000228174	mov	w10, #0x1c
0000000000228178	umaddl	x0, w8, w10, x9
000000000022817c	ldp	x29, x30, [sp, #0x10]
0000000000228180	ldp	x20, x19, [sp], #0x20
0000000000228184	ret
0000000000228188	adrp	x0, 1916 ; 0x9a4000
000000000022818c	ldr	x0, [x0, #0x1a0] ; literal pool symbol address: __ZGVZNK10GenericMol4BondEiE5dummy
0000000000228190	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
0000000000228194	adrp	x8, 1916 ; 0x9a4000
0000000000228198	ldr	x8, [x8, #0xb10] ; literal pool symbol address: __ZZNK10GenericMol4BondEiE5dummy
000000000022819c	cbz	w0, 0x2281c8
00000000002281a0	mov	x19, x8
00000000002281a4	stp	xzr, xzr, [x8]
00000000002281a8	str	xzr, [x8, #0x10]
00000000002281ac	mov	w8, #-0x1
00000000002281b0	str	w8, [x19, #0x18]
00000000002281b4	adrp	x0, 1916 ; 0x9a4000
00000000002281b8	ldr	x0, [x0, #0x1a0] ; literal pool symbol address: __ZGVZNK10GenericMol4BondEiE5dummy
00000000002281bc	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000002281c0	mov	x0, x19
00000000002281c4	b	0x22817c
00000000002281c8	mov	x0, x8
00000000002281cc	b	0x22817c
```

### `GenericMol::~GenericMol()`

- **符号原名**：`__ZN10GenericMolD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000001080b0	sub	sp, sp, #0x30
00000000001080b4	stp	x20, x19, [sp, #0x10]
00000000001080b8	stp	x29, x30, [sp, #0x20]
00000000001080bc	add	x29, sp, #0x20
00000000001080c0	mov	x19, x0
00000000001080c4	ldr	x0, [x0, #0x68]
00000000001080c8	cbz	x0, 0x1080d4
00000000001080cc	str	x0, [x19, #0x70]
00000000001080d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001080d4	add	x8, x19, #0x50
00000000001080d8	str	x8, [sp, #0x8]
00000000001080dc	add	x0, sp, #0x8
00000000001080e0	bl	__ZNSt3__16vectorI11GenericAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001080e4	ldrsb	w8, [x19, #0x37]
00000000001080e8	tbz	w8, #0x1f, 0x1080f4
00000000001080ec	ldr	x0, [x19, #0x20]
00000000001080f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001080f4	ldrsb	w8, [x19, #0x17]
00000000001080f8	tbz	w8, #0x1f, 0x108104
00000000001080fc	ldr	x0, [x19]
0000000000108100	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000108104	mov	x0, x19
0000000000108108	ldp	x29, x30, [sp, #0x20]
000000000010810c	ldp	x20, x19, [sp, #0x10]
0000000000108110	add	sp, sp, #0x30
0000000000108114	ret
```


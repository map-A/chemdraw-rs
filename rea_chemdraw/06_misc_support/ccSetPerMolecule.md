# 类反汇编规范：`ccSetPerMolecule`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSetPerMolecule::~ccSetPerMolecule()` | 10 | Medium |
| `ccSetPerMolecule::ccSetPerMolecule(ccSetPerMolecule const&, std::__1::map<ccMolecule*, ccMolecule*, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, ccMolecule*>>> const&)` | 76 | Complex |
| `ccSetPerMolecule::ccSetPerMolecule(ccSetPerMolecule const&, std::__1::map<ccMolecule*, ccMolecule*, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, ccMolecule*>>> const&)` | 1 | Trivial/Inline |
| `ccSetPerMolecule::operator|=(ccSetPerMolecule const&)` | 48 | Complex |
| `ccSetPerMolecule::operator&=(ccSetPerMolecule const&)` | 159 | Complex |
| `ccSetPerMolecule::operator-=(ccSetPerMolecule const&)` | 89 | Complex |
| `ccSetPerMolecule::Dump(ccReaction const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccSetPerMolecule::DumpConversionType, int, bool) const` | 329 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSetPerMolecule::Dump(ccReaction const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccSetPerMolecule::DumpConversionType, int, bool) const`

- **符号原名**：`__ZNK16ccSetPerMolecule4DumpEPK10ccReactionRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS_18DumpConversionTypeEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：329 行

```asm
000000000014dc24	sub	sp, sp, #0x110
000000000014dc28	stp	x28, x27, [sp, #0xb0]
000000000014dc2c	stp	x26, x25, [sp, #0xc0]
000000000014dc30	stp	x24, x23, [sp, #0xd0]
000000000014dc34	stp	x22, x21, [sp, #0xe0]
000000000014dc38	stp	x20, x19, [sp, #0xf0]
000000000014dc3c	stp	x29, x30, [sp, #0x100]
000000000014dc40	add	x29, sp, #0x100
000000000014dc44	mov	x19, x5
000000000014dc48	mov	x23, x4
000000000014dc4c	mov	x24, x3
000000000014dc50	mov	x22, x2
000000000014dc54	mov	x21, x1
000000000014dc58	mov	x20, x0
000000000014dc5c	cbz	w5, 0x14dc68
000000000014dc60	ldr	x8, [x20, #0x10]
000000000014dc64	cbz	x8, 0x14e06c
000000000014dc68	sub	w8, w24, #0x1
000000000014dc6c	cmp	w8, #0x1
000000000014dc70	b.hi	0x14dd48
000000000014dc74	add	x0, sp, #0x50
000000000014dc78	mov	w1, #-0x1
000000000014dc7c	bl	__ZN5ccSetC1Ei
000000000014dc80	ldp	x25, x8, [x21, #0xb8]
000000000014dc84	cmp	x25, x8
000000000014dc88	b.eq	0x14e03c
000000000014dc8c	mov	w26, #0x0
000000000014dc90	add	x27, x20, #0x8
000000000014dc94	cmp	w24, #0x1
000000000014dc98	mov	w8, #0x26
000000000014dc9c	cinc	x28, x8, ne
000000000014dca0	ldr	x10, [x27]
000000000014dca4	cbz	x10, 0x14dce0
000000000014dca8	ldr	x9, [x25]
000000000014dcac	mov	x8, x27
000000000014dcb0	ldr	x11, [x10, #0x20]
000000000014dcb4	add	x12, x10, #0x8
000000000014dcb8	cmp	x11, x9
000000000014dcbc	csel	x11, x12, x10, lo
000000000014dcc0	csel	x8, x8, x10, lo
000000000014dcc4	ldr	x10, [x11]
000000000014dcc8	cbnz	x10, 0x14dcb0
000000000014dccc	cmp	x8, x27
000000000014dcd0	b.eq	0x14dce0
000000000014dcd4	ldr	x10, [x8, #0x20]
000000000014dcd8	cmp	x9, x10
000000000014dcdc	b.hs	0x14dd08
000000000014dce0	ldr	x0, [x25]
000000000014dce4	ldr	x8, [x0]
000000000014dce8	ldr	x8, [x8, x28, lsl #3]
000000000014dcec	blr	x8
000000000014dcf0	add	w26, w0, w26
000000000014dcf4	add	x25, x25, #0x8
000000000014dcf8	ldr	x8, [x21, #0xc0]
000000000014dcfc	cmp	x25, x8
000000000014dd00	b.ne	0x14dca0
000000000014dd04	b	0x14e03c
000000000014dd08	add	x20, x8, #0x28
000000000014dd0c	mov	x0, x20
000000000014dd10	mov	w1, #-0x1
000000000014dd14	bl	__ZNK5ccSet7NextMemEi
000000000014dd18	mov	x24, x0
000000000014dd1c	cmn	w24, #0x1
000000000014dd20	b.eq	0x14dce0
000000000014dd24	add	w1, w24, w26
000000000014dd28	add	x0, sp, #0x50
000000000014dd2c	mov	w2, #0x1
000000000014dd30	bl	__ZN5ccSet6SetMemEib
000000000014dd34	mov	x0, x20
000000000014dd38	mov	x1, x24
000000000014dd3c	bl	__ZNK5ccSet7NextMemEi
000000000014dd40	mov	x24, x0
000000000014dd44	b	0x14dd1c
000000000014dd48	adrp	x2, 2216 ; 0x9f5000
000000000014dd4c	add	x2, x2, #0x968
000000000014dd50	add	x0, sp, #0x50
000000000014dd54	mov	w1, #0x0
000000000014dd58	bl	__ZN10ccIndenterC1EiR8ccOutput
000000000014dd5c	ldrb	w8, [x22, #0x17]
000000000014dd60	sxtb	w9, w8
000000000014dd64	ldr	x10, [x22, #0x8]
000000000014dd68	cmp	w9, #0x0
000000000014dd6c	csel	x8, x10, x8, lt
000000000014dd70	cbz	x8, 0x14de08
000000000014dd74	ldr	x8, [x22]
000000000014dd78	csel	x1, x8, x22, lt
000000000014dd7c	adrp	x0, 2216 ; 0x9f5000
000000000014dd80	add	x0, x0, #0x968
000000000014dd84	bl	__ZN8ccOutputlsEPKc
000000000014dd88	adrp	x1, 1995 ; 0x918000
000000000014dd8c	add	x1, x1, #0x660 ; literal pool for: ":"
000000000014dd90	bl	__ZN8ccOutputlsEPKc
000000000014dd94	mov	x22, x0
000000000014dd98	ldr	w8, [x0, #0x74]
000000000014dd9c	cbnz	w8, 0x14ddf4
000000000014dda0	ldr	x8, [x22, #0x78]!
000000000014dda4	ldur	x8, [x8, #-0x18]
000000000014dda8	add	x0, x22, x8
000000000014ddac	add	x8, sp, #0x38
000000000014ddb0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000014ddb4	adrp	x1, 2135 ; 0x9a4000
000000000014ddb8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000014ddbc	add	x0, sp, #0x38
000000000014ddc0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000014ddc4	ldr	x8, [x0]
000000000014ddc8	ldr	x8, [x8, #0x38]
000000000014ddcc	mov	w1, #0xa
000000000014ddd0	blr	x8
000000000014ddd4	mov	x23, x0
000000000014ddd8	add	x0, sp, #0x38
000000000014dddc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000014dde0	mov	x0, x22
000000000014dde4	mov	x1, x23
000000000014dde8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000014ddec	mov	x0, x22
000000000014ddf0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000014ddf4	adrp	x2, 2216 ; 0x9f5000
000000000014ddf8	add	x2, x2, #0x968
000000000014ddfc	add	x0, sp, #0x50
000000000014de00	mov	w1, #0x3
000000000014de04	bl	__ZN10ccIndenter9SetIndentEiR8ccOutput
000000000014de08	add	x8, sp, #0x38
000000000014de0c	add	x25, x8, #0x8
000000000014de10	stp	xzr, xzr, [sp, #0x40]
000000000014de14	str	x25, [sp, #0x38]
000000000014de18	ldp	x22, x8, [x21, #0xb8]
000000000014de1c	cmp	x22, x8
000000000014de20	b.eq	0x14df24
000000000014de24	mov	w23, #0x0
000000000014de28	add	x26, x20, #0x8
000000000014de2c	add	x27, sp, #0x20
000000000014de30	adrp	x24, 1997 ; 0x91a000
000000000014de34	add	x24, x24, #0xf04 ; literal pool for: "comp# %d: "
000000000014de38	ldr	x10, [x26]
000000000014de3c	cbz	x10, 0x14df14
000000000014de40	ldr	x9, [x22]
000000000014de44	mov	x28, x26
000000000014de48	ldr	x11, [x10, #0x20]
000000000014de4c	add	x12, x10, #0x8
000000000014de50	cmp	x11, x9
000000000014de54	csel	x11, x12, x10, lo
000000000014de58	csel	x28, x28, x10, lo
000000000014de5c	ldr	x10, [x11]
000000000014de60	cbnz	x10, 0x14de48
000000000014de64	cmp	x28, x26
000000000014de68	b.eq	0x14df14
000000000014de6c	ldr	x10, [x28, #0x20]
000000000014de70	cmp	x9, x10
000000000014de74	b.lo	0x14df14
000000000014de78	add	x8, sp, #0x20
000000000014de7c	mov	x0, x23
000000000014de80	mov	x1, x24
000000000014de84	bl	__ZN2cs8NumToStrEiPKc
000000000014de88	cbz	w19, 0x14deb8
000000000014de8c	ldrsb	w8, [sp, #0x37]
000000000014de90	ldr	x9, [sp, #0x20]
000000000014de94	cmp	w8, #0x0
000000000014de98	csel	x1, x9, x27, lt
000000000014de9c	add	x0, sp, #0x8
000000000014dea0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014dea4	add	x0, x28, #0x28
000000000014dea8	add	x1, sp, #0x8
000000000014deac	mov	w2, #0xc
000000000014deb0	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000014deb4	b	0x14dee0
000000000014deb8	ldrsb	w8, [sp, #0x37]
000000000014debc	ldr	x9, [sp, #0x20]
000000000014dec0	cmp	w8, #0x0
000000000014dec4	csel	x1, x9, x27, lt
000000000014dec8	add	x0, sp, #0x8
000000000014decc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014ded0	add	x0, x28, #0x28
000000000014ded4	add	x1, sp, #0x8
000000000014ded8	mov	w2, #-0x1
000000000014dedc	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000014dee0	ldrsb	w8, [sp, #0x1f]
000000000014dee4	tbz	w8, #0x1f, 0x14def0
000000000014dee8	ldr	x0, [sp, #0x8]
000000000014deec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014def0	add	x0, sp, #0x38
000000000014def4	mov	x1, x22
000000000014def8	mov	x2, x22
000000000014defc	bl	__ZNSt3__16__treeIPK10ccMoleculeNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000014df00	ldrsb	w8, [sp, #0x37]
000000000014df04	tbz	w8, #0x1f, 0x14df10
000000000014df08	ldr	x0, [sp, #0x20]
000000000014df0c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014df10	ldr	x8, [x21, #0xc0]
000000000014df14	add	x22, x22, #0x8
000000000014df18	add	w23, w23, #0x1
000000000014df1c	cmp	x22, x8
000000000014df20	b.ne	0x14de38
000000000014df24	ldr	x22, [x20], #0x8
000000000014df28	cmp	x22, x20
000000000014df2c	b.eq	0x14e010
000000000014df30	adrp	x21, 1997 ; 0x91a000
000000000014df34	add	x21, x21, #0xf0f ; literal pool for: "(unknown component)"
000000000014df38	ldr	x12, [sp, #0x40]
000000000014df3c	cbz	x12, 0x14df88
000000000014df40	ldr	x8, [x22, #0x20]
000000000014df44	mov	x13, x25
000000000014df48	mov	x9, x12
000000000014df4c	mov	x10, x13
000000000014df50	ldr	x11, [x12, #0x20]
000000000014df54	add	x12, x12, #0x8
000000000014df58	cmp	x11, x8
000000000014df5c	csel	x12, x12, x9, lo
000000000014df60	csel	x13, x13, x9, lo
000000000014df64	ldr	x12, [x12]
000000000014df68	cbnz	x12, 0x14df48
000000000014df6c	cmp	x13, x25
000000000014df70	b.eq	0x14df88
000000000014df74	cmp	x11, x8
000000000014df78	csel	x9, x10, x9, lo
000000000014df7c	ldr	x9, [x9, #0x20]
000000000014df80	cmp	x8, x9
000000000014df84	b.hs	0x14dfd8
000000000014df88	cbz	w19, 0x14dfac
000000000014df8c	add	x0, sp, #0x20
000000000014df90	mov	x1, x21
000000000014df94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014df98	add	x0, x22, #0x28
000000000014df9c	add	x1, sp, #0x20
000000000014dfa0	mov	w2, #0xc
000000000014dfa4	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000014dfa8	b	0x14dfc8
000000000014dfac	add	x0, sp, #0x20
000000000014dfb0	mov	x1, x21
000000000014dfb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014dfb8	add	x0, x22, #0x28
000000000014dfbc	add	x1, sp, #0x20
000000000014dfc0	mov	w2, #-0x1
000000000014dfc4	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000014dfc8	ldrsb	w8, [sp, #0x37]
000000000014dfcc	tbz	w8, #0x1f, 0x14dfd8
000000000014dfd0	ldr	x0, [sp, #0x20]
000000000014dfd4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014dfd8	ldr	x9, [x22, #0x8]
000000000014dfdc	cbz	x9, 0x14dff0
000000000014dfe0	mov	x8, x9
000000000014dfe4	ldr	x9, [x9]
000000000014dfe8	cbnz	x9, 0x14dfe0
000000000014dfec	b	0x14e004
000000000014dff0	ldr	x8, [x22, #0x10]
000000000014dff4	ldr	x9, [x8]
000000000014dff8	cmp	x9, x22
000000000014dffc	mov	x22, x8
000000000014e000	b.ne	0x14dff0
000000000014e004	mov	x22, x8
000000000014e008	cmp	x8, x20
; ... (truncated 79 instructions)
```

### `ccSetPerMolecule::operator&=(ccSetPerMolecule const&)`

- **符号原名**：`__ZN16ccSetPerMoleculeaNERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：159 行

```asm
000000000014d844	sub	sp, sp, #0x70
000000000014d848	stp	x26, x25, [sp, #0x20]
000000000014d84c	stp	x24, x23, [sp, #0x30]
000000000014d850	stp	x22, x21, [sp, #0x40]
000000000014d854	stp	x20, x19, [sp, #0x50]
000000000014d858	stp	x29, x30, [sp, #0x60]
000000000014d85c	add	x29, sp, #0x60
000000000014d860	mov	x20, x1
000000000014d864	mov	x19, x0
000000000014d868	ldr	x25, [x20], #0x8
000000000014d86c	cmp	x25, x20
000000000014d870	b.eq	0x14d9c4
000000000014d874	add	x23, x19, #0x8
000000000014d878	add	x24, sp, #0x8
000000000014d87c	adrp	x21, 2135 ; 0x9a4000
000000000014d880	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000014d884	ldr	x10, [x23]
000000000014d888	cbz	x10, 0x14d98c
000000000014d88c	ldr	x8, [x25, #0x20]
000000000014d890	mov	x9, x23
000000000014d894	ldr	x11, [x10, #0x20]
000000000014d898	add	x12, x10, #0x8
000000000014d89c	cmp	x11, x8
000000000014d8a0	csel	x11, x12, x10, lo
000000000014d8a4	csel	x9, x9, x10, lo
000000000014d8a8	ldr	x10, [x11]
000000000014d8ac	cbnz	x10, 0x14d894
000000000014d8b0	cmp	x9, x23
000000000014d8b4	b.eq	0x14d98c
000000000014d8b8	ldr	x9, [x9, #0x20]
000000000014d8bc	cmp	x8, x9
000000000014d8c0	b.lo	0x14d98c
000000000014d8c4	str	x8, [sp, #0x8]
000000000014d8c8	str	x24, [sp, #0x18]
000000000014d8cc	add	x1, sp, #0x8
000000000014d8d0	add	x3, sp, #0x18
000000000014d8d4	add	x4, sp, #0x10
000000000014d8d8	mov	x0, x19
000000000014d8dc	mov	x2, x21
000000000014d8e0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000014d8e4	add	x0, x0, #0x28
000000000014d8e8	add	x22, x25, #0x28
000000000014d8ec	mov	x1, x22
000000000014d8f0	bl	__ZNK5ccSet10IntersectsERKS_
000000000014d8f4	tbz	w0, #0x0, 0x14d92c
000000000014d8f8	ldr	x8, [x25, #0x20]
000000000014d8fc	str	x8, [sp, #0x8]
000000000014d900	str	x24, [sp, #0x18]
000000000014d904	add	x1, sp, #0x8
000000000014d908	add	x3, sp, #0x18
000000000014d90c	add	x4, sp, #0x10
000000000014d910	mov	x0, x19
000000000014d914	mov	x2, x21
000000000014d918	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000014d91c	add	x0, x0, #0x28
000000000014d920	mov	x1, x22
000000000014d924	bl	__ZN5ccSetaNERKS_
000000000014d928	b	0x14d98c
000000000014d92c	ldr	x9, [x23]
000000000014d930	cbz	x9, 0x14d96c
000000000014d934	ldr	x8, [x25, #0x20]
000000000014d938	mov	x22, x23
000000000014d93c	ldr	x10, [x9, #0x20]
000000000014d940	add	x11, x9, #0x8
000000000014d944	cmp	x10, x8
000000000014d948	csel	x10, x11, x9, lo
000000000014d94c	csel	x22, x22, x9, lo
000000000014d950	ldr	x9, [x10]
000000000014d954	cbnz	x9, 0x14d93c
000000000014d958	cmp	x22, x23
000000000014d95c	b.eq	0x14d96c
000000000014d960	ldr	x9, [x22, #0x20]
000000000014d964	cmp	x8, x9
000000000014d968	b.hs	0x14d970
000000000014d96c	mov	x22, x23
000000000014d970	mov	x0, x19
000000000014d974	mov	x1, x22
000000000014d978	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE21__remove_node_pointerEPNS_11__tree_nodeIS5_PvEE
000000000014d97c	add	x0, x22, #0x28
000000000014d980	bl	__ZN5ccSetD1Ev
000000000014d984	mov	x0, x22
000000000014d988	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014d98c	ldr	x9, [x25, #0x8]
000000000014d990	cbz	x9, 0x14d9a4
000000000014d994	mov	x8, x9
000000000014d998	ldr	x9, [x9]
000000000014d99c	cbnz	x9, 0x14d994
000000000014d9a0	b	0x14d9b8
000000000014d9a4	ldr	x8, [x25, #0x10]
000000000014d9a8	ldr	x9, [x8]
000000000014d9ac	cmp	x9, x25
000000000014d9b0	mov	x25, x8
000000000014d9b4	b.ne	0x14d9a4
000000000014d9b8	mov	x25, x8
000000000014d9bc	cmp	x8, x20
000000000014d9c0	b.ne	0x14d884
000000000014d9c4	mov	x22, x19
000000000014d9c8	ldr	x21, [x22], #0x8
000000000014d9cc	cmp	x21, x22
000000000014d9d0	b.eq	0x14daa0
000000000014d9d4	ldr	x10, [x20]
000000000014d9d8	cbz	x10, 0x14da14
000000000014d9dc	ldr	x8, [x21, #0x20]
000000000014d9e0	mov	x9, x20
000000000014d9e4	ldr	x11, [x10, #0x20]
000000000014d9e8	add	x12, x10, #0x8
000000000014d9ec	cmp	x11, x8
000000000014d9f0	csel	x11, x12, x10, lo
000000000014d9f4	csel	x9, x9, x10, lo
000000000014d9f8	ldr	x10, [x11]
000000000014d9fc	cbnz	x10, 0x14d9e4
000000000014da00	cmp	x9, x20
000000000014da04	b.eq	0x14da14
000000000014da08	ldr	x9, [x9, #0x20]
000000000014da0c	cmp	x8, x9
000000000014da10	b.hs	0x14da70
000000000014da14	ldr	x8, [x21, #0x8]
000000000014da18	mov	x9, x21
000000000014da1c	cbz	x8, 0x14da30
000000000014da20	mov	x23, x8
000000000014da24	ldr	x8, [x8]
000000000014da28	cbnz	x8, 0x14da20
000000000014da2c	b	0x14da44
000000000014da30	ldr	x23, [x9, #0x10]
000000000014da34	ldr	x8, [x23]
000000000014da38	cmp	x8, x9
000000000014da3c	mov	x9, x23
000000000014da40	b.ne	0x14da30
000000000014da44	mov	x0, x19
000000000014da48	mov	x1, x21
000000000014da4c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE21__remove_node_pointerEPNS_11__tree_nodeIS5_PvEE
000000000014da50	add	x0, x21, #0x28
000000000014da54	bl	__ZN5ccSetD1Ev
000000000014da58	mov	x0, x21
000000000014da5c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014da60	mov	x21, x23
000000000014da64	cmp	x23, x22
000000000014da68	b.ne	0x14d9d4
000000000014da6c	b	0x14daa0
000000000014da70	ldr	x8, [x21, #0x8]
000000000014da74	cbz	x8, 0x14da88
000000000014da78	mov	x23, x8
000000000014da7c	ldr	x8, [x8]
000000000014da80	cbnz	x8, 0x14da78
000000000014da84	b	0x14da60
000000000014da88	ldr	x23, [x21, #0x10]
000000000014da8c	ldr	x8, [x23]
000000000014da90	cmp	x8, x21
000000000014da94	mov	x21, x23
000000000014da98	b.ne	0x14da88
000000000014da9c	b	0x14da60
000000000014daa0	mov	x0, x19
000000000014daa4	ldp	x29, x30, [sp, #0x60]
000000000014daa8	ldp	x20, x19, [sp, #0x50]
000000000014daac	ldp	x22, x21, [sp, #0x40]
000000000014dab0	ldp	x24, x23, [sp, #0x30]
000000000014dab4	ldp	x26, x25, [sp, #0x20]
000000000014dab8	add	sp, sp, #0x70
000000000014dabc	ret
```

### `ccSetPerMolecule::operator-=(ccSetPerMolecule const&)`

- **符号原名**：`__ZN16ccSetPerMoleculemIERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
000000000014dac0	sub	sp, sp, #0x70
000000000014dac4	stp	x26, x25, [sp, #0x20]
000000000014dac8	stp	x24, x23, [sp, #0x30]
000000000014dacc	stp	x22, x21, [sp, #0x40]
000000000014dad0	stp	x20, x19, [sp, #0x50]
000000000014dad4	stp	x29, x30, [sp, #0x60]
000000000014dad8	add	x29, sp, #0x60
000000000014dadc	mov	x20, x1
000000000014dae0	mov	x19, x0
000000000014dae4	ldr	x25, [x20], #0x8
000000000014dae8	cmp	x25, x20
000000000014daec	b.eq	0x14dc04
000000000014daf0	add	x23, x19, #0x8
000000000014daf4	add	x24, sp, #0x8
000000000014daf8	adrp	x21, 2135 ; 0x9a4000
000000000014dafc	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000014db00	add	x22, x25, #0x28
000000000014db04	ldr	x8, [x25, #0x20]
000000000014db08	str	x8, [sp, #0x8]
000000000014db0c	str	x24, [sp, #0x18]
000000000014db10	add	x1, sp, #0x8
000000000014db14	add	x3, sp, #0x18
000000000014db18	add	x4, sp, #0x10
000000000014db1c	mov	x0, x19
000000000014db20	mov	x2, x21
000000000014db24	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000014db28	add	x1, x0, #0x28
000000000014db2c	mov	x0, x22
000000000014db30	bl	__ZNK5ccSet8ContainsERKS_
000000000014db34	cbz	w0, 0x14db9c
000000000014db38	ldr	x9, [x23]
000000000014db3c	cbz	x9, 0x14db78
000000000014db40	ldr	x8, [x25, #0x20]
000000000014db44	mov	x22, x23
000000000014db48	ldr	x10, [x9, #0x20]
000000000014db4c	add	x11, x9, #0x8
000000000014db50	cmp	x10, x8
000000000014db54	csel	x10, x11, x9, lo
000000000014db58	csel	x22, x22, x9, lo
000000000014db5c	ldr	x9, [x10]
000000000014db60	cbnz	x9, 0x14db48
000000000014db64	cmp	x22, x23
000000000014db68	b.eq	0x14db78
000000000014db6c	ldr	x9, [x22, #0x20]
000000000014db70	cmp	x8, x9
000000000014db74	b.hs	0x14db7c
000000000014db78	mov	x22, x23
000000000014db7c	mov	x0, x19
000000000014db80	mov	x1, x22
000000000014db84	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE21__remove_node_pointerEPNS_11__tree_nodeIS5_PvEE
000000000014db88	add	x0, x22, #0x28
000000000014db8c	bl	__ZN5ccSetD1Ev
000000000014db90	mov	x0, x22
000000000014db94	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014db98	b	0x14dbcc
000000000014db9c	ldr	x8, [x25, #0x20]
000000000014dba0	str	x8, [sp, #0x8]
000000000014dba4	str	x24, [sp, #0x18]
000000000014dba8	add	x1, sp, #0x8
000000000014dbac	add	x3, sp, #0x18
000000000014dbb0	add	x4, sp, #0x10
000000000014dbb4	mov	x0, x19
000000000014dbb8	mov	x2, x21
000000000014dbbc	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000014dbc0	add	x0, x0, #0x28
000000000014dbc4	mov	x1, x22
000000000014dbc8	bl	__ZN5ccSetmIERKS_
000000000014dbcc	ldr	x9, [x25, #0x8]
000000000014dbd0	cbz	x9, 0x14dbe4
000000000014dbd4	mov	x8, x9
000000000014dbd8	ldr	x9, [x9]
000000000014dbdc	cbnz	x9, 0x14dbd4
000000000014dbe0	b	0x14dbf8
000000000014dbe4	ldr	x8, [x25, #0x10]
000000000014dbe8	ldr	x9, [x8]
000000000014dbec	cmp	x9, x25
000000000014dbf0	mov	x25, x8
000000000014dbf4	b.ne	0x14dbe4
000000000014dbf8	mov	x25, x8
000000000014dbfc	cmp	x8, x20
000000000014dc00	b.ne	0x14db00
000000000014dc04	mov	x0, x19
000000000014dc08	ldp	x29, x30, [sp, #0x60]
000000000014dc0c	ldp	x20, x19, [sp, #0x50]
000000000014dc10	ldp	x22, x21, [sp, #0x40]
000000000014dc14	ldp	x24, x23, [sp, #0x30]
000000000014dc18	ldp	x26, x25, [sp, #0x20]
000000000014dc1c	add	sp, sp, #0x70
000000000014dc20	ret
```

### `ccSetPerMolecule::ccSetPerMolecule(ccSetPerMolecule const&, std::__1::map<ccMolecule*, ccMolecule*, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, ccMolecule*>>> const&)`

- **符号原名**：`__ZN16ccSetPerMoleculeC2ERKS_RKNSt3__13mapIP10ccMoleculeS5_NS2_4lessIS5_EENS2_9allocatorINS2_4pairIKS5_S5_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
000000000014d650	sub	sp, sp, #0x70
000000000014d654	stp	x26, x25, [sp, #0x20]
000000000014d658	stp	x24, x23, [sp, #0x30]
000000000014d65c	stp	x22, x21, [sp, #0x40]
000000000014d660	stp	x20, x19, [sp, #0x50]
000000000014d664	stp	x29, x30, [sp, #0x60]
000000000014d668	add	x29, sp, #0x60
000000000014d66c	mov	x20, x2
000000000014d670	mov	x19, x0
000000000014d674	str	xzr, [x0, #0x10]
000000000014d678	mov	x8, x0
000000000014d67c	str	xzr, [x8, #0x8]!
000000000014d680	str	x8, [x0]
000000000014d684	ldr	x24, [x20], #0x8
000000000014d688	cmp	x24, x20
000000000014d68c	b.eq	0x14d748
000000000014d690	add	x22, x1, #0x8
000000000014d694	add	x23, sp, #0x8
000000000014d698	adrp	x21, 2135 ; 0x9a4000
000000000014d69c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000014d6a0	ldr	x9, [x22]
000000000014d6a4	cbz	x9, 0x14d710
000000000014d6a8	ldr	x8, [x24, #0x20]
000000000014d6ac	mov	x25, x22
000000000014d6b0	ldr	x10, [x9, #0x20]
000000000014d6b4	add	x11, x9, #0x8
000000000014d6b8	cmp	x10, x8
000000000014d6bc	csel	x10, x11, x9, lo
000000000014d6c0	csel	x25, x25, x9, lo
000000000014d6c4	ldr	x9, [x10]
000000000014d6c8	cbnz	x9, 0x14d6b0
000000000014d6cc	cmp	x25, x22
000000000014d6d0	b.eq	0x14d710
000000000014d6d4	ldr	x9, [x25, #0x20]
000000000014d6d8	cmp	x8, x9
000000000014d6dc	b.lo	0x14d710
000000000014d6e0	ldr	x8, [x24, #0x28]
000000000014d6e4	str	x8, [sp, #0x8]
000000000014d6e8	str	x23, [sp, #0x18]
000000000014d6ec	add	x1, sp, #0x8
000000000014d6f0	add	x3, sp, #0x18
000000000014d6f4	add	x4, sp, #0x10
000000000014d6f8	mov	x0, x19
000000000014d6fc	mov	x2, x21
000000000014d700	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000014d704	add	x1, x25, #0x28
000000000014d708	add	x0, x0, #0x28
000000000014d70c	bl	__ZN5ccSetaSERKS_
000000000014d710	ldr	x9, [x24, #0x8]
000000000014d714	cbz	x9, 0x14d728
000000000014d718	mov	x8, x9
000000000014d71c	ldr	x9, [x9]
000000000014d720	cbnz	x9, 0x14d718
000000000014d724	b	0x14d73c
000000000014d728	ldr	x8, [x24, #0x10]
000000000014d72c	ldr	x9, [x8]
000000000014d730	cmp	x9, x24
000000000014d734	mov	x24, x8
000000000014d738	b.ne	0x14d728
000000000014d73c	mov	x24, x8
000000000014d740	cmp	x8, x20
000000000014d744	b.ne	0x14d6a0
000000000014d748	mov	x0, x19
000000000014d74c	ldp	x29, x30, [sp, #0x60]
000000000014d750	ldp	x20, x19, [sp, #0x50]
000000000014d754	ldp	x22, x21, [sp, #0x40]
000000000014d758	ldp	x24, x23, [sp, #0x30]
000000000014d75c	ldp	x26, x25, [sp, #0x20]
000000000014d760	add	sp, sp, #0x70
000000000014d764	ret
000000000014d768	mov	x20, x0
000000000014d76c	ldr	x1, [x19, #0x8]
000000000014d770	mov	x0, x19
000000000014d774	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000014d778	mov	x0, x20
000000000014d77c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSetPerMolecule::operator|=(ccSetPerMolecule const&)`

- **符号原名**：`__ZN16ccSetPerMoleculeoRERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000014d784	sub	sp, sp, #0x60
000000000014d788	stp	x24, x23, [sp, #0x20]
000000000014d78c	stp	x22, x21, [sp, #0x30]
000000000014d790	stp	x20, x19, [sp, #0x40]
000000000014d794	stp	x29, x30, [sp, #0x50]
000000000014d798	add	x29, sp, #0x50
000000000014d79c	mov	x20, x1
000000000014d7a0	mov	x19, x0
000000000014d7a4	ldr	x24, [x20], #0x8
000000000014d7a8	cmp	x24, x20
000000000014d7ac	b.eq	0x14d828
000000000014d7b0	add	x23, sp, #0x8
000000000014d7b4	adrp	x21, 2135 ; 0x9a4000
000000000014d7b8	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000014d7bc	add	x22, x24, #0x28
000000000014d7c0	ldr	x8, [x24, #0x20]
000000000014d7c4	str	x8, [sp, #0x8]
000000000014d7c8	str	x23, [sp, #0x18]
000000000014d7cc	add	x1, sp, #0x8
000000000014d7d0	add	x3, sp, #0x18
000000000014d7d4	add	x4, sp, #0x10
000000000014d7d8	mov	x0, x19
000000000014d7dc	mov	x2, x21
000000000014d7e0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000014d7e4	add	x0, x0, #0x28
000000000014d7e8	mov	x1, x22
000000000014d7ec	bl	__ZN5ccSetpLERKS_
000000000014d7f0	ldr	x9, [x24, #0x8]
000000000014d7f4	cbz	x9, 0x14d808
000000000014d7f8	mov	x8, x9
000000000014d7fc	ldr	x9, [x9]
000000000014d800	cbnz	x9, 0x14d7f8
000000000014d804	b	0x14d81c
000000000014d808	ldr	x8, [x24, #0x10]
000000000014d80c	ldr	x9, [x8]
000000000014d810	cmp	x9, x24
000000000014d814	mov	x24, x8
000000000014d818	b.ne	0x14d808
000000000014d81c	mov	x24, x8
000000000014d820	cmp	x8, x20
000000000014d824	b.ne	0x14d7bc
000000000014d828	mov	x0, x19
000000000014d82c	ldp	x29, x30, [sp, #0x50]
000000000014d830	ldp	x20, x19, [sp, #0x40]
000000000014d834	ldp	x22, x21, [sp, #0x30]
000000000014d838	ldp	x24, x23, [sp, #0x20]
000000000014d83c	add	sp, sp, #0x60
000000000014d840	ret
```

### `ccSetPerMolecule::~ccSetPerMolecule()`

- **符号原名**：`__ZN16ccSetPerMoleculeD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000014d628	stp	x20, x19, [sp, #-0x20]!
000000000014d62c	stp	x29, x30, [sp, #0x10]
000000000014d630	add	x29, sp, #0x10
000000000014d634	mov	x19, x0
000000000014d638	ldr	x1, [x0, #0x8]
000000000014d63c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000014d640	mov	x0, x19
000000000014d644	ldp	x29, x30, [sp, #0x10]
000000000014d648	ldp	x20, x19, [sp], #0x20
000000000014d64c	ret
```


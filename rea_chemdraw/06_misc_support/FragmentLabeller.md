# 类反汇编规范：`FragmentLabeller`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FragmentLabeller::AutoNumberReaction(CdSelection const&) const` | 408 | Complex |
| `FragmentLabeller::CollectObjectIds(std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&, std::__1::vector<int, std::__1::allocator<int>>&) const` | 83 | Complex |
| `FragmentLabeller::LabelFragments(DocumentMac&) const` | 152 | Complex |
| `FragmentLabeller::LabelFragment(CDGroupLikeThing&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 62 | Complex |
| `FragmentLabeller::RemoveFragmentLabelsFromDocument(DocumentMac&) const` | 11 | Medium |
| `FragmentLabeller::RemoveCDDLabels(DocumentMac&) const` | 186 | Complex |
| `FragmentLabeller::RemoveAutoNumberReactionLabels(DocumentMac&) const` | 32 | Medium |
| `FragmentLabeller::RemoveFragmentLabellerLabels(DocumentMac&) const` | 41 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FragmentLabeller::AutoNumberReaction(CdSelection const&) const`

- **符号原名**：`__ZNK16FragmentLabeller18AutoNumberReactionERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：408 行

```asm
000000000045f59c	stp	x28, x27, [sp, #-0x60]!
000000000045f5a0	stp	x26, x25, [sp, #0x10]
000000000045f5a4	stp	x24, x23, [sp, #0x20]
000000000045f5a8	stp	x22, x21, [sp, #0x30]
000000000045f5ac	stp	x20, x19, [sp, #0x40]
000000000045f5b0	stp	x29, x30, [sp, #0x50]
000000000045f5b4	add	x29, sp, #0x50
000000000045f5b8	sub	sp, sp, #0x310
000000000045f5bc	mov	x20, x1
000000000045f5c0	ldr	x8, [x1]
000000000045f5c4	ldr	x8, [x8, #0x98]
000000000045f5c8	mov	x0, x1
000000000045f5cc	blr	x8
000000000045f5d0	mov	x19, x0
000000000045f5d4	bl	__ZN4Page14IndexReactionsEv
000000000045f5d8	stp	xzr, xzr, [x29, #-0x70]
000000000045f5dc	stur	xzr, [x29, #-0x60]
000000000045f5e0	ldr	x1, [x19, #0x1690]
000000000045f5e4	ldr	x2, [x19, #0x1698]
000000000045f5e8	sub	x8, x2, x1
000000000045f5ec	asr	x3, x8, #3
000000000045f5f0	sub	x0, x29, #0x70
000000000045f5f4	bl	__ZNSt3__16vectorIP18CDChemicalPropertyNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000045f5f8	ldp	x27, x28, [x29, #-0x70]
000000000045f5fc	cmp	x27, x28
000000000045f600	b.eq	0x45f700
000000000045f604	adrp	x21, 451 ; 0x622000
000000000045f608	add	x21, x21, #0xc07 ; literal pool for: "ComponentID"
000000000045f60c	adrp	x22, 564 ; 0x693000
000000000045f610	add	x22, x22, #0x818
000000000045f614	adrp	x23, 546 ; 0x681000
000000000045f618	add	x23, x23, #0x400
000000000045f61c	ldr	x24, [x27]
000000000045f620	mov	x8, x24
000000000045f624	ldr	x10, [x8, #0xb0]!
000000000045f628	cbz	x10, 0x45f6f4
000000000045f62c	mov	x9, x8
000000000045f630	ldr	w11, [x10, #0x1c]
000000000045f634	add	x12, x10, #0x8
000000000045f638	cmp	w11, #0x16
000000000045f63c	csel	x11, x12, x10, lt
000000000045f640	csel	x9, x9, x10, lt
000000000045f644	ldr	x10, [x11]
000000000045f648	cbnz	x10, 0x45f630
000000000045f64c	cmp	x9, x8
000000000045f650	b.eq	0x45f6f4
000000000045f654	ldr	w8, [x9, #0x1c]
000000000045f658	cmp	w8, #0x16
000000000045f65c	b.gt	0x45f6f4
000000000045f660	ldr	x8, [x24, #0x20]
000000000045f664	cbz	x8, 0x45f6e8
000000000045f668	ldr	x8, [x24, #0x10]
000000000045f66c	ldr	x26, [x8, #0x20]
000000000045f670	cbz	x26, 0x45f690
000000000045f674	mov	x0, x26
000000000045f678	mov	x1, x22
000000000045f67c	mov	x2, x23
000000000045f680	mov	x3, #0x0
000000000045f684	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000045f688	mov	x25, x0
000000000045f68c	cbnz	x0, 0x45f6a0
000000000045f690	mov	x0, x26
000000000045f694	bl	__ZNK8CDObject11GetFragmentEv
000000000045f698	mov	x25, x0
000000000045f69c	cbz	x0, 0x45f6f4
000000000045f6a0	add	x0, sp, #0x8
000000000045f6a4	mov	x1, x21
000000000045f6a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045f6ac	add	x0, x25, #0xc8
000000000045f6b0	add	x1, sp, #0x8
000000000045f6b4	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000045f6b8	mov	x26, x0
000000000045f6bc	ldrsb	w8, [sp, #0x1f]
000000000045f6c0	tbz	w8, #0x1f, 0x45f6cc
000000000045f6c4	ldr	x0, [sp, #0x8]
000000000045f6c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045f6cc	add	x8, x25, #0xd0
000000000045f6d0	cmp	x8, x26
000000000045f6d4	b.ne	0x45f6f4
000000000045f6d8	mov	x0, x24
000000000045f6dc	mov	w1, #0x16
000000000045f6e0	bl	__ZN18CDChemicalProperty18RemovePropertyTypeE23CDXChemicalPropertyType
000000000045f6e4	b	0x45f6f4
000000000045f6e8	mov	x0, x24
000000000045f6ec	mov	w1, #0x16
000000000045f6f0	bl	__ZN18CDChemicalProperty18RemovePropertyTypeE23CDXChemicalPropertyType
000000000045f6f4	add	x27, x27, #0x8
000000000045f6f8	cmp	x27, x28
000000000045f6fc	b.ne	0x45f61c
000000000045f700	sub	x8, x29, #0x88
000000000045f704	add	x23, x8, #0x8
000000000045f708	stp	xzr, xzr, [x29, #-0x80]
000000000045f70c	stur	x23, [x29, #-0x88]
000000000045f710	ldr	x8, [x20]
000000000045f714	ldr	x8, [x8, #0x10]
000000000045f718	mov	x0, x20
000000000045f71c	blr	x8
000000000045f720	mov	x1, x0
000000000045f724	sub	x21, x29, #0xa0
000000000045f728	sub	x0, x29, #0xa0
000000000045f72c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000045f730	ldur	x24, [x29, #-0xa0]
000000000045f734	add	x22, x21, #0x8
000000000045f738	cmp	x24, x22
000000000045f73c	b.eq	0x45f7b0
000000000045f740	ldr	x21, [x24, #0x20]
000000000045f744	str	x21, [sp, #0x8]
000000000045f748	cbz	x21, 0x45f760
000000000045f74c	sub	x0, x29, #0x88
000000000045f750	add	x1, sp, #0x8
000000000045f754	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000045f758	cmp	x23, x0
000000000045f75c	b.ne	0x45f778
000000000045f760	ldr	x8, [x21]
000000000045f764	ldr	x8, [x8, #0x350]
000000000045f768	sub	x1, x29, #0x88
000000000045f76c	mov	x0, x21
000000000045f770	mov	w2, #0x0
000000000045f774	blr	x8
000000000045f778	ldr	x9, [x24, #0x8]
000000000045f77c	cbz	x9, 0x45f790
000000000045f780	mov	x8, x9
000000000045f784	ldr	x9, [x9]
000000000045f788	cbnz	x9, 0x45f780
000000000045f78c	b	0x45f7a4
000000000045f790	ldr	x8, [x24, #0x10]
000000000045f794	ldr	x9, [x8]
000000000045f798	cmp	x9, x24
000000000045f79c	mov	x24, x8
000000000045f7a0	b.ne	0x45f790
000000000045f7a4	mov	x24, x8
000000000045f7a8	cmp	x8, x22
000000000045f7ac	b.ne	0x45f740
000000000045f7b0	mov	x0, x20
000000000045f7b4	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
000000000045f7b8	ldr	x1, [x20, #0xe8]
000000000045f7bc	sub	x20, x29, #0xb8
000000000045f7c0	sub	x0, x29, #0xb8
000000000045f7c4	bl	__ZNSt3__13setIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000045f7c8	ldur	x22, [x29, #-0xb8]
000000000045f7cc	add	x21, x20, #0x8
000000000045f7d0	cmp	x22, x21
000000000045f7d4	b.eq	0x45f884
000000000045f7d8	ldr	x20, [x22, #0x20]
000000000045f7dc	mov	x0, x20
000000000045f7e0	bl	__ZNK18CDChemicalProperty11IsSupportedEv
000000000045f7e4	cbz	w0, 0x45f84c
000000000045f7e8	mov	x8, x20
000000000045f7ec	ldr	x10, [x8, #0xb0]!
000000000045f7f0	cbz	x10, 0x45f834
000000000045f7f4	mov	x9, x8
000000000045f7f8	ldr	w11, [x10, #0x1c]
000000000045f7fc	add	x12, x10, #0x8
000000000045f800	cmp	w11, #0x16
000000000045f804	csel	x11, x12, x10, lt
000000000045f808	csel	x9, x9, x10, lt
000000000045f80c	ldr	x10, [x11]
000000000045f810	cbnz	x10, 0x45f7f8
000000000045f814	cmp	x9, x8
000000000045f818	b.eq	0x45f834
000000000045f81c	ldr	w8, [x9, #0x1c]
000000000045f820	cmp	w8, #0x17
000000000045f824	b.ge	0x45f834
000000000045f828	mov	x0, x20
000000000045f82c	bl	__ZN18CDChemicalProperty14UpdatePropertyEv
000000000045f830	b	0x45f840
000000000045f834	mov	x0, x20
000000000045f838	mov	w1, #0x16
000000000045f83c	bl	__ZN18CDChemicalProperty15AddPropertyTypeE23CDXChemicalPropertyType
000000000045f840	add	x1, x20, #0x10
000000000045f844	sub	x0, x29, #0x88
000000000045f848	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
000000000045f84c	ldr	x9, [x22, #0x8]
000000000045f850	cbz	x9, 0x45f864
000000000045f854	mov	x8, x9
000000000045f858	ldr	x9, [x9]
000000000045f85c	cbnz	x9, 0x45f854
000000000045f860	b	0x45f878
000000000045f864	ldr	x8, [x22, #0x10]
000000000045f868	ldr	x9, [x8]
000000000045f86c	cmp	x9, x22
000000000045f870	mov	x22, x8
000000000045f874	b.ne	0x45f864
000000000045f878	mov	x22, x8
000000000045f87c	cmp	x8, x21
000000000045f880	b.ne	0x45f7d8
000000000045f884	ldur	x8, [x29, #-0x78]
000000000045f888	cbz	x8, 0x45fa54
000000000045f88c	sub	x8, x29, #0xd0
000000000045f890	add	x8, x8, #0x8
000000000045f894	stp	xzr, xzr, [x29, #-0xc8]
000000000045f898	stur	x8, [x29, #-0xd0]
000000000045f89c	mov	w8, #0x16
000000000045f8a0	str	w8, [sp, #0x8]
000000000045f8a4	sub	x0, x29, #0xd0
000000000045f8a8	add	x1, sp, #0x8
000000000045f8ac	add	x2, sp, #0x8
000000000045f8b0	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000045f8b4	sub	x8, x29, #0xe8
000000000045f8b8	add	x24, x8, #0x8
000000000045f8bc	stp	xzr, xzr, [x29, #-0xe0]
000000000045f8c0	stur	x24, [x29, #-0xe8]
000000000045f8c4	ldur	x25, [x29, #-0x88]
000000000045f8c8	cmp	x25, x23
000000000045f8cc	b.eq	0x45fa3c
000000000045f8d0	adrp	x20, 451 ; 0x622000
000000000045f8d4	add	x20, x20, #0xc07 ; literal pool for: "ComponentID"
000000000045f8d8	ldr	x0, [x25, #0x20]
000000000045f8dc	bl	__ZNK8CDObject11GetFragmentEv
000000000045f8e0	mov	x21, x0
000000000045f8e4	cbz	x0, 0x45f934
000000000045f8e8	add	x0, sp, #0x8
000000000045f8ec	mov	x1, x20
000000000045f8f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045f8f4	add	x0, x21, #0xc8
000000000045f8f8	add	x1, sp, #0x8
000000000045f8fc	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000045f900	mov	x22, x0
000000000045f904	ldrsb	w8, [sp, #0x1f]
000000000045f908	tbz	w8, #0x1f, 0x45f914
000000000045f90c	ldr	x0, [sp, #0x8]
000000000045f910	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045f914	add	x8, x21, #0xd0
000000000045f918	cmp	x8, x22
000000000045f91c	b.eq	0x45f934
000000000045f920	str	x21, [sp, #0x8]
000000000045f924	sub	x0, x29, #0xe8
000000000045f928	add	x1, sp, #0x8
000000000045f92c	add	x2, sp, #0x8
000000000045f930	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000045f934	ldr	x9, [x25, #0x8]
000000000045f938	cbz	x9, 0x45f94c
000000000045f93c	mov	x8, x9
000000000045f940	ldr	x9, [x9]
000000000045f944	cbnz	x9, 0x45f93c
000000000045f948	b	0x45f960
000000000045f94c	ldr	x8, [x25, #0x10]
000000000045f950	ldr	x9, [x8]
000000000045f954	cmp	x9, x25
000000000045f958	mov	x25, x8
000000000045f95c	b.ne	0x45f94c
000000000045f960	mov	x25, x8
000000000045f964	cmp	x8, x23
000000000045f968	b.ne	0x45f8d8
000000000045f96c	ldur	x22, [x29, #-0xe8]
000000000045f970	cmp	x22, x24
000000000045f974	b.eq	0x45fa3c
000000000045f978	sub	x8, x29, #0x100
000000000045f97c	add	x21, x8, #0x8
000000000045f980	add	x8, sp, #0x8
; ... (truncated 158 instructions)
```

### `FragmentLabeller::RemoveCDDLabels(DocumentMac&) const`

- **符号原名**：`__ZNK16FragmentLabeller15RemoveCDDLabelsER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：186 行

```asm
00000000004600cc	sub	sp, sp, #0xb0
00000000004600d0	stp	x26, x25, [sp, #0x60]
00000000004600d4	stp	x24, x23, [sp, #0x70]
00000000004600d8	stp	x22, x21, [sp, #0x80]
00000000004600dc	stp	x20, x19, [sp, #0x90]
00000000004600e0	stp	x29, x30, [sp, #0xa0]
00000000004600e4	add	x29, sp, #0xa0
00000000004600e8	mov	x0, x1
00000000004600ec	stp	xzr, xzr, [sp, #0x40]
00000000004600f0	str	xzr, [sp, #0x50]
00000000004600f4	bl	__ZNK12DocumentBase10AllObjectsEv
00000000004600f8	mov	x19, x0
00000000004600fc	bl	__ZNK11CdSelection22RefreshCachedTextItemsEv
0000000000460100	ldr	x21, [x19, #0x78]
0000000000460104	ldr	x23, [x21], #0x8
0000000000460108	cmp	x23, x21
000000000046010c	b.eq	0x460304
0000000000460110	add	x8, sp, #0x40
0000000000460114	add	x19, x8, #0x10
0000000000460118	add	x8, sp, #0x20
000000000046011c	sub	x22, x8, #0x1
0000000000460120	mov	x24, #0x7ffffffffffffff8
0000000000460124	mov	x25, #0x1fffffffffffffff
0000000000460128	ldr	x20, [x23, #0x20]
000000000046012c	mov	x0, x20
0000000000460130	bl	__ZNK8CDObject11GetFragmentEv
0000000000460134	cbnz	x0, 0x46014c
0000000000460138	ldr	x8, [x20, #0x190]
000000000046013c	cbnz	x8, 0x46014c
0000000000460140	mov	x0, x20
0000000000460144	bl	__ZNK6CDText19GetChemicalPropertyEv
0000000000460148	cbz	x0, 0x460188
000000000046014c	ldr	x9, [x23, #0x8]
0000000000460150	cbz	x9, 0x460164
0000000000460154	mov	x8, x9
0000000000460158	ldr	x9, [x9]
000000000046015c	cbnz	x9, 0x460154
0000000000460160	b	0x460178
0000000000460164	ldr	x8, [x23, #0x10]
0000000000460168	ldr	x9, [x8]
000000000046016c	cmp	x9, x23
0000000000460170	mov	x23, x8
0000000000460174	b.ne	0x460164
0000000000460178	mov	x23, x8
000000000046017c	cmp	x8, x21
0000000000460180	b.ne	0x460128
0000000000460184	b	0x460304
0000000000460188	ldrsb	w8, [x20, #0x107]
000000000046018c	tbnz	w8, #0x1f, 0x4601a8
0000000000460190	add	x8, x20, #0xf0
0000000000460194	ldr	q0, [x8]
0000000000460198	str	q0, [sp, #0x20]
000000000046019c	ldr	x8, [x8, #0x10]
00000000004601a0	str	x8, [sp, #0x30]
00000000004601a4	b	0x4601b4
00000000004601a8	ldp	x1, x2, [x20, #0xf0]
00000000004601ac	add	x0, sp, #0x20
00000000004601b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004601b4	ldrsb	w8, [sp, #0x37]
00000000004601b8	tbnz	w8, #0x1f, 0x4601dc
00000000004601bc	and	x8, x8, #0xff
00000000004601c0	cmp	w8, #0x3
00000000004601c4	b.lo	0x46014c
00000000004601c8	ldrb	w9, [sp, #0x20]
00000000004601cc	cmp	w9, #0x5b
00000000004601d0	b.ne	0x4602f0
00000000004601d4	ldrb	w9, [x22, x8]
00000000004601d8	b	0x460200
00000000004601dc	ldr	x8, [sp, #0x28]
00000000004601e0	cmp	x8, #0x3
00000000004601e4	b.lo	0x4602f8
00000000004601e8	ldr	x9, [sp, #0x20]
00000000004601ec	ldrb	w10, [x9]
00000000004601f0	cmp	w10, #0x5b
00000000004601f4	b.ne	0x4602f0
00000000004601f8	add	x9, x9, x8
00000000004601fc	ldurb	w9, [x9, #-0x1]
0000000000460200	cmp	w9, #0x5d
0000000000460204	b.ne	0x4602f0
0000000000460208	sub	x3, x8, #0x2
000000000046020c	add	x0, sp, #0x8
0000000000460210	add	x1, sp, #0x20
0000000000460214	sub	x4, x29, #0x48
0000000000460218	mov	w2, #0x1
000000000046021c	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000460220	ldrsb	w8, [sp, #0x37]
0000000000460224	tbz	w8, #0x1f, 0x460230
0000000000460228	ldr	x0, [sp, #0x20]
000000000046022c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000460230	ldur	q0, [sp, #0x8]
0000000000460234	str	q0, [sp, #0x20]
0000000000460238	ldr	x8, [sp, #0x18]
000000000046023c	str	x8, [sp, #0x30]
0000000000460240	add	x0, sp, #0x20
0000000000460244	bl	0x574234 ; symbol stub for: __ZN2cs12Roman2ArabicERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000460248	cmp	w0, #0x1
000000000046024c	b.lt	0x4602f0
0000000000460250	ldp	x9, x8, [sp, #0x48]
0000000000460254	cmp	x9, x8
0000000000460258	b.hs	0x460268
000000000046025c	str	x20, [x9], #0x8
0000000000460260	str	x9, [sp, #0x48]
0000000000460264	b	0x4602f0
0000000000460268	ldr	x10, [sp, #0x40]
000000000046026c	sub	x9, x9, x10
0000000000460270	asr	x26, x9, #3
0000000000460274	add	x9, x26, #0x1
0000000000460278	lsr	x11, x9, #61
000000000046027c	cbnz	x11, 0x46035c
0000000000460280	sub	x8, x8, x10
0000000000460284	asr	x10, x8, #2
0000000000460288	cmp	x10, x9
000000000046028c	csel	x9, x10, x9, hi
0000000000460290	cmp	x8, x24
0000000000460294	csel	x1, x9, x25, lo
0000000000460298	cbz	x1, 0x4602a8
000000000046029c	mov	x0, x19
00000000004602a0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004602a4	b	0x4602ac
00000000004602a8	mov	x0, #0x0
00000000004602ac	add	x9, x0, x26, lsl #3
00000000004602b0	mov	x10, x9
00000000004602b4	str	x20, [x10], #0x8
00000000004602b8	ldp	x11, x8, [sp, #0x40]
00000000004602bc	cmp	x8, x11
00000000004602c0	b.eq	0x4602d8
00000000004602c4	ldr	x12, [x8, #-0x8]!
00000000004602c8	str	x12, [x9, #-0x8]!
00000000004602cc	cmp	x8, x11
00000000004602d0	b.ne	0x4602c4
00000000004602d4	ldr	x8, [sp, #0x40]
00000000004602d8	add	x11, x0, x1, lsl #3
00000000004602dc	stp	x9, x10, [sp, #0x40]
00000000004602e0	str	x11, [sp, #0x50]
00000000004602e4	cbz	x8, 0x4602f0
00000000004602e8	mov	x0, x8
00000000004602ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004602f0	ldrsb	w8, [sp, #0x37]
00000000004602f4	tbz	w8, #0x1f, 0x46014c
00000000004602f8	ldr	x0, [sp, #0x20]
00000000004602fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000460300	b	0x46014c
0000000000460304	ldp	x19, x20, [sp, #0x40]
0000000000460308	cmp	x19, x20
000000000046030c	b.eq	0x460330
0000000000460310	ldr	x0, [x19]
0000000000460314	ldr	x8, [x0]
0000000000460318	ldr	x8, [x8, #0x270]
000000000046031c	blr	x8
0000000000460320	add	x19, x19, #0x8
0000000000460324	cmp	x19, x20
0000000000460328	b.ne	0x460310
000000000046032c	ldr	x19, [sp, #0x40]
0000000000460330	cbz	x19, 0x460340
0000000000460334	str	x19, [sp, #0x48]
0000000000460338	mov	x0, x19
000000000046033c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000460340	ldp	x29, x30, [sp, #0xa0]
0000000000460344	ldp	x20, x19, [sp, #0x90]
0000000000460348	ldp	x22, x21, [sp, #0x80]
000000000046034c	ldp	x24, x23, [sp, #0x70]
0000000000460350	ldp	x26, x25, [sp, #0x60]
0000000000460354	add	sp, sp, #0xb0
0000000000460358	ret
000000000046035c	add	x0, sp, #0x40
0000000000460360	bl	__ZNKSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000460364	brk	#0x1
0000000000460368	b	0x460374
000000000046036c	b	0x460374
0000000000460370	b	0x460374
0000000000460374	mov	x19, x0
0000000000460378	ldrsb	w8, [sp, #0x37]
000000000046037c	tbz	w8, #0x1f, 0x46039c
0000000000460380	ldr	x0, [sp, #0x20]
0000000000460384	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000460388	b	0x46039c
000000000046038c	b	0x460398
0000000000460390	b	0x460398
0000000000460394	b	0x460398
0000000000460398	mov	x19, x0
000000000046039c	ldr	x0, [sp, #0x40]
00000000004603a0	cbz	x0, 0x4603ac
00000000004603a4	str	x0, [sp, #0x48]
00000000004603a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004603ac	mov	x0, x19
00000000004603b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentLabeller::LabelFragments(DocumentMac&) const`

- **符号原名**：`__ZNK16FragmentLabeller14LabelFragmentsER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：152 行

```asm
000000000045fd48	sub	sp, sp, #0xd0
000000000045fd4c	stp	x28, x27, [sp, #0x70]
000000000045fd50	stp	x26, x25, [sp, #0x80]
000000000045fd54	stp	x24, x23, [sp, #0x90]
000000000045fd58	stp	x22, x21, [sp, #0xa0]
000000000045fd5c	stp	x20, x19, [sp, #0xb0]
000000000045fd60	stp	x29, x30, [sp, #0xc0]
000000000045fd64	add	x29, sp, #0xc0
000000000045fd68	mov	x19, x1
000000000045fd6c	stp	xzr, xzr, [sp, #0x58]
000000000045fd70	str	xzr, [sp, #0x68]
000000000045fd74	mov	x0, x1
000000000045fd78	bl	__ZN12DocumentBase11GetMainPageEv
000000000045fd7c	add	x0, x0, #0x518
000000000045fd80	bl	__ZNK11CdSelection17GetRxnInterpreterEv
000000000045fd84	bl	__ZNK14RxnInterpreter10GetSchemesEv
000000000045fd88	mov	x20, x0
000000000045fd8c	ldp	x22, x8, [x0]
000000000045fd90	cmp	x22, x8
000000000045fd94	b.eq	0x45fdfc
000000000045fd98	ldp	x21, x9, [x22, #0x8]
000000000045fd9c	cmp	x21, x9
000000000045fda0	b.eq	0x45fdf4
000000000045fda4	add	x2, sp, #0x58
000000000045fda8	mov	x1, x21
000000000045fdac	bl	__ZNK16FragmentLabeller16CollectObjectIdsERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERNS1_IiNS4_IiEEEE
000000000045fdb0	add	x21, x21, #0x60
000000000045fdb4	add	x2, sp, #0x58
000000000045fdb8	mov	x1, x21
000000000045fdbc	bl	__ZNK16FragmentLabeller16CollectObjectIdsERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERNS1_IiNS4_IiEEEE
000000000045fdc0	add	x21, x21, #0x18
000000000045fdc4	add	x2, sp, #0x58
000000000045fdc8	mov	x1, x21
000000000045fdcc	bl	__ZNK16FragmentLabeller16CollectObjectIdsERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERNS1_IiNS4_IiEEEE
000000000045fdd0	sub	x21, x21, #0x60
000000000045fdd4	add	x2, sp, #0x58
000000000045fdd8	mov	x1, x21
000000000045fddc	bl	__ZNK16FragmentLabeller16CollectObjectIdsERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERNS1_IiNS4_IiEEEE
000000000045fde0	ldr	x8, [x22, #0x10]
000000000045fde4	add	x21, x21, #0xc8
000000000045fde8	cmp	x21, x8
000000000045fdec	b.ne	0x45fda4
000000000045fdf0	ldr	x8, [x20, #0x8]
000000000045fdf4	add	x22, x22, #0x20
000000000045fdf8	b	0x45fd90
000000000045fdfc	ldp	x20, x27, [sp, #0x58]
000000000045fe00	cmp	x20, x27
000000000045fe04	b.eq	0x45ff0c
000000000045fe08	mov	w21, #0x1
000000000045fe0c	adrp	x22, 564 ; 0x693000
000000000045fe10	add	x22, x22, #0x818
000000000045fe14	adrp	x23, 580 ; 0x6a3000
000000000045fe18	add	x23, x23, #0xc78
000000000045fe1c	adrp	x24, 438 ; 0x615000
000000000045fe20	add	x24, x24, #0x8ff ; literal pool for: "["
000000000045fe24	adrp	x25, 438 ; 0x615000
000000000045fe28	add	x25, x25, #0x901 ; literal pool for: "]"
000000000045fe2c	ldr	w1, [x20]
000000000045fe30	mov	x0, x19
000000000045fe34	bl	__ZNK12DocumentBase13GetObjectByIDEi
000000000045fe38	cbz	x0, 0x45fefc
000000000045fe3c	mov	x1, x22
000000000045fe40	mov	x2, x23
000000000045fe44	mov	x3, #0x0
000000000045fe48	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000045fe4c	cbz	x0, 0x45fefc
000000000045fe50	mov	x26, x0
000000000045fe54	ldrb	w8, [x0, #0x38]
000000000045fe58	cbnz	w8, 0x45fefc
000000000045fe5c	add	x8, sp, #0x8
000000000045fe60	mov	x0, x21
000000000045fe64	bl	0x574204 ; symbol stub for: __ZN2cs12Arabic2RomanEi
000000000045fe68	add	x0, sp, #0x8
000000000045fe6c	mov	x1, #0x0
000000000045fe70	mov	x2, x24
000000000045fe74	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000045fe78	ldr	q0, [x0]
000000000045fe7c	ldr	x8, [x0, #0x10]
000000000045fe80	str	x8, [sp, #0x30]
000000000045fe84	str	q0, [sp, #0x20]
000000000045fe88	stp	xzr, xzr, [x0, #0x8]
000000000045fe8c	str	xzr, [x0]
000000000045fe90	add	x0, sp, #0x20
000000000045fe94	mov	x1, x25
000000000045fe98	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000045fe9c	ldr	q0, [x0]
000000000045fea0	ldr	x8, [x0, #0x10]
000000000045fea4	str	x8, [sp, #0x50]
000000000045fea8	str	q0, [sp, #0x40]
000000000045feac	stp	xzr, xzr, [x0, #0x8]
000000000045feb0	str	xzr, [x0]
000000000045feb4	ldrsb	w8, [sp, #0x37]
000000000045feb8	tbz	w8, #0x1f, 0x45fec4
000000000045febc	ldr	x0, [sp, #0x20]
000000000045fec0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045fec4	ldrsb	w8, [sp, #0x1f]
000000000045fec8	tbz	w8, #0x1f, 0x45fed4
000000000045fecc	ldr	x0, [sp, #0x8]
000000000045fed0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045fed4	add	x2, sp, #0x40
000000000045fed8	mov	x1, x26
000000000045fedc	bl	__ZNK16FragmentLabeller13LabelFragmentER16CDGroupLikeThingRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000045fee0	cbz	x0, 0x45fee8
000000000045fee4	bl	__ZN18CDChemicalProperty14UpdatePropertyEv
000000000045fee8	ldrsb	w8, [sp, #0x57]
000000000045feec	tbz	w8, #0x1f, 0x45fef8
000000000045fef0	ldr	x0, [sp, #0x40]
000000000045fef4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045fef8	add	w21, w21, #0x1
000000000045fefc	add	x20, x20, #0x4
000000000045ff00	cmp	x20, x27
000000000045ff04	b.ne	0x45fe2c
000000000045ff08	ldr	x20, [sp, #0x58]
000000000045ff0c	cbz	x20, 0x45ff1c
000000000045ff10	str	x20, [sp, #0x60]
000000000045ff14	mov	x0, x20
000000000045ff18	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ff1c	ldp	x29, x30, [sp, #0xc0]
000000000045ff20	ldp	x20, x19, [sp, #0xb0]
000000000045ff24	ldp	x22, x21, [sp, #0xa0]
000000000045ff28	ldp	x24, x23, [sp, #0x90]
000000000045ff2c	ldp	x26, x25, [sp, #0x80]
000000000045ff30	ldp	x28, x27, [sp, #0x70]
000000000045ff34	add	sp, sp, #0xd0
000000000045ff38	ret
000000000045ff3c	mov	x19, x0
000000000045ff40	ldrsb	w8, [sp, #0x37]
000000000045ff44	tbz	w8, #0x1f, 0x45ff58
000000000045ff48	ldr	x0, [sp, #0x20]
000000000045ff4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ff50	b	0x45ff58
000000000045ff54	mov	x19, x0
000000000045ff58	ldrsb	w8, [sp, #0x1f]
000000000045ff5c	tbz	w8, #0x1f, 0x45ff90
000000000045ff60	ldr	x0, [sp, #0x8]
000000000045ff64	b	0x45ff80
000000000045ff68	b	0x45ff8c
000000000045ff6c	b	0x45ff8c
000000000045ff70	mov	x19, x0
000000000045ff74	ldrsb	w8, [sp, #0x57]
000000000045ff78	tbz	w8, #0x1f, 0x45ff90
000000000045ff7c	ldr	x0, [sp, #0x40]
000000000045ff80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ff84	b	0x45ff90
000000000045ff88	b	0x45ff8c
000000000045ff8c	mov	x19, x0
000000000045ff90	ldr	x0, [sp, #0x58]
000000000045ff94	cbz	x0, 0x45ffa0
000000000045ff98	str	x0, [sp, #0x60]
000000000045ff9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ffa0	mov	x0, x19
000000000045ffa4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentLabeller::CollectObjectIds(std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&, std::__1::vector<int, std::__1::allocator<int>>&) const`

- **符号原名**：`__ZNK16FragmentLabeller16CollectObjectIdsERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERNS1_IiNS4_IiEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
000000000045fbfc	stp	x28, x27, [sp, #-0x60]!
000000000045fc00	stp	x26, x25, [sp, #0x10]
000000000045fc04	stp	x24, x23, [sp, #0x20]
000000000045fc08	stp	x22, x21, [sp, #0x30]
000000000045fc0c	stp	x20, x19, [sp, #0x40]
000000000045fc10	stp	x29, x30, [sp, #0x50]
000000000045fc14	add	x29, sp, #0x50
000000000045fc18	ldp	x8, x9, [x1]
000000000045fc1c	cmp	x9, x8
000000000045fc20	b.eq	0x45fd24
000000000045fc24	mov	x19, x2
000000000045fc28	mov	x20, x1
000000000045fc2c	mov	x25, #0x0
000000000045fc30	add	x21, x2, #0x10
000000000045fc34	mov	x26, #0x7ffffffffffffffc
000000000045fc38	mov	x27, #0x3fffffffffffffff
000000000045fc3c	adrp	x22, 564 ; 0x693000
000000000045fc40	add	x22, x22, #0x818
000000000045fc44	adrp	x23, 580 ; 0x6a3000
000000000045fc48	add	x23, x23, #0xc78
000000000045fc4c	ldr	x24, [x8, x25, lsl #3]
000000000045fc50	cbz	x24, 0x45fc6c
000000000045fc54	mov	x0, x24
000000000045fc58	mov	x1, x22
000000000045fc5c	mov	x2, x23
000000000045fc60	mov	x3, #0x0
000000000045fc64	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000045fc68	cbnz	x0, 0x45fc74
000000000045fc6c	ldr	x0, [x24, #0x30]
000000000045fc70	cbz	x0, 0x45fd10
000000000045fc74	ldr	w24, [x0, #0x2c]
000000000045fc78	ldp	x9, x8, [x19, #0x8]
000000000045fc7c	cmp	x9, x8
000000000045fc80	b.hs	0x45fc90
000000000045fc84	str	w24, [x9], #0x4
000000000045fc88	str	x9, [x19, #0x8]
000000000045fc8c	b	0x45fd10
000000000045fc90	ldr	x0, [x19]
000000000045fc94	sub	x10, x9, x0
000000000045fc98	asr	x28, x10, #2
000000000045fc9c	add	x10, x28, #0x1
000000000045fca0	lsr	x11, x10, #62
000000000045fca4	cbnz	x11, 0x45fd40
000000000045fca8	sub	x8, x8, x0
000000000045fcac	asr	x11, x8, #1
000000000045fcb0	cmp	x11, x10
000000000045fcb4	csel	x10, x11, x10, hi
000000000045fcb8	cmp	x8, x26
000000000045fcbc	csel	x1, x10, x27, lo
000000000045fcc0	cbz	x1, 0x45fcd8
000000000045fcc4	mov	x0, x21
000000000045fcc8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000045fccc	mov	x8, x0
000000000045fcd0	ldp	x0, x9, [x19]
000000000045fcd4	b	0x45fcdc
000000000045fcd8	mov	x8, #0x0
000000000045fcdc	add	x10, x8, x28, lsl #2
000000000045fce0	mov	x11, x10
000000000045fce4	str	w24, [x11], #0x4
000000000045fce8	cmp	x9, x0
000000000045fcec	b.eq	0x45fcfc
000000000045fcf0	ldr	w12, [x9, #-0x4]!
000000000045fcf4	str	w12, [x10, #-0x4]!
000000000045fcf8	b	0x45fce8
000000000045fcfc	add	x8, x8, x1, lsl #2
000000000045fd00	stp	x10, x11, [x19]
000000000045fd04	str	x8, [x19, #0x10]
000000000045fd08	cbz	x0, 0x45fd10
000000000045fd0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045fd10	add	x25, x25, #0x1
000000000045fd14	ldp	x8, x9, [x20]
000000000045fd18	sub	x9, x9, x8
000000000045fd1c	cmp	x25, x9, asr #3
000000000045fd20	b.lo	0x45fc4c
000000000045fd24	ldp	x29, x30, [sp, #0x50]
000000000045fd28	ldp	x20, x19, [sp, #0x40]
000000000045fd2c	ldp	x22, x21, [sp, #0x30]
000000000045fd30	ldp	x24, x23, [sp, #0x20]
000000000045fd34	ldp	x26, x25, [sp, #0x10]
000000000045fd38	ldp	x28, x27, [sp], #0x60
000000000045fd3c	ret
000000000045fd40	mov	x0, x19
000000000045fd44	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `FragmentLabeller::LabelFragment(CDGroupLikeThing&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16FragmentLabeller13LabelFragmentER16CDGroupLikeThingRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
000000000045ffa8	stp	x28, x27, [sp, #-0x30]!
000000000045ffac	stp	x20, x19, [sp, #0x10]
000000000045ffb0	stp	x29, x30, [sp, #0x20]
000000000045ffb4	add	x29, sp, #0x20
000000000045ffb8	sub	sp, sp, #0x270
000000000045ffbc	mov	x19, x2
000000000045ffc0	mov	x20, x1
000000000045ffc4	sub	x8, x29, #0x38
000000000045ffc8	add	x8, x8, #0x8
000000000045ffcc	stp	xzr, xzr, [x29, #-0x30]
000000000045ffd0	stur	x8, [x29, #-0x38]
000000000045ffd4	ldr	x8, [x1]
000000000045ffd8	ldr	x8, [x8, #0x350]
000000000045ffdc	sub	x1, x29, #0x38
000000000045ffe0	mov	x0, x20
000000000045ffe4	mov	w2, #0x1
000000000045ffe8	blr	x8
000000000045ffec	ldr	x1, [x20, #0x70]
000000000045fff0	mov	x0, sp
000000000045fff4	sub	x2, x29, #0x38
000000000045fff8	mov	w3, #0x0
000000000045fffc	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000460000	adrp	x1, 684 ; 0x70c000
0000000000460004	add	x1, x1, #0x838
0000000000460008	mov	x0, x20
000000000046000c	mov	x2, x19
0000000000460010	bl	__ZN8CDObject13SetAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000460014	mov	x20, sp
0000000000460018	mov	x1, sp
000000000046001c	mov	w0, #0x18
0000000000460020	mov	x2, #0x0
0000000000460024	bl	__ZN18CDChemicalProperty27AddTextDisplayPropertyBelowE23CDXChemicalPropertyTypeRK11CdSelectionP12StyledStringIcE
0000000000460028	mov	x19, x0
000000000046002c	adrp	x8, 543 ; 0x67f000
0000000000460030	add	x8, x8, #0x120
0000000000460034	add	x8, x8, #0x10
0000000000460038	str	x8, [sp]
000000000046003c	add	x0, x20, #0x238
0000000000460040	ldr	x1, [sp, #0x240]
0000000000460044	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000460048	mov	x0, sp
000000000046004c	bl	__ZN11CdSelectionD2Ev
0000000000460050	ldur	x1, [x29, #-0x30]
0000000000460054	sub	x0, x29, #0x38
0000000000460058	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000046005c	mov	x0, x19
0000000000460060	add	sp, sp, #0x270
0000000000460064	ldp	x29, x30, [sp, #0x20]
0000000000460068	ldp	x20, x19, [sp, #0x10]
000000000046006c	ldp	x28, x27, [sp], #0x30
0000000000460070	ret
0000000000460074	b	0x460078
0000000000460078	mov	x19, x0
000000000046007c	b	0x46008c
0000000000460080	mov	x19, x0
0000000000460084	mov	x0, sp
0000000000460088	bl	__ZN14CdSetSelectionD1Ev
000000000046008c	ldur	x1, [x29, #-0x30]
0000000000460090	sub	x0, x29, #0x38
0000000000460094	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000460098	mov	x0, x19
000000000046009c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentLabeller::RemoveFragmentLabellerLabels(DocumentMac&) const`

- **符号原名**：`__ZNK16FragmentLabeller28RemoveFragmentLabellerLabelsER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000460434	stp	x22, x21, [sp, #-0x30]!
0000000000460438	stp	x20, x19, [sp, #0x10]
000000000046043c	stp	x29, x30, [sp, #0x20]
0000000000460440	add	x29, sp, #0x20
0000000000460444	mov	x19, x1
0000000000460448	mov	x0, x1
000000000046044c	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000460450	mov	x1, x0
0000000000460454	mov	w0, #0x18
0000000000460458	bl	__ZN18CDChemicalProperty30RemoveTextDisplayPropertyBelowE23CDXChemicalPropertyTypeRK11CdSelection
000000000046045c	mov	x0, x19
0000000000460460	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000460464	mov	x19, x0
0000000000460468	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
000000000046046c	ldr	x20, [x19, #0x98]
0000000000460470	ldr	x21, [x20], #0x8
0000000000460474	cmp	x21, x20
0000000000460478	b.eq	0x4604c8
000000000046047c	adrp	x19, 684 ; 0x70c000
0000000000460480	add	x19, x19, #0x838
0000000000460484	ldr	x0, [x21, #0x20]
0000000000460488	mov	x1, x19
000000000046048c	bl	__ZN8CDObject16RemoveAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000460490	ldr	x9, [x21, #0x8]
0000000000460494	cbz	x9, 0x4604a8
0000000000460498	mov	x8, x9
000000000046049c	ldr	x9, [x9]
00000000004604a0	cbnz	x9, 0x460498
00000000004604a4	b	0x4604bc
00000000004604a8	ldr	x8, [x21, #0x10]
00000000004604ac	ldr	x9, [x8]
00000000004604b0	cmp	x9, x21
00000000004604b4	mov	x21, x8
00000000004604b8	b.ne	0x4604a8
00000000004604bc	mov	x21, x8
00000000004604c0	cmp	x8, x20
00000000004604c4	b.ne	0x460484
00000000004604c8	ldp	x29, x30, [sp, #0x20]
00000000004604cc	ldp	x20, x19, [sp, #0x10]
00000000004604d0	ldp	x22, x21, [sp], #0x30
00000000004604d4	ret
```

### `FragmentLabeller::RemoveAutoNumberReactionLabels(DocumentMac&) const`

- **符号原名**：`__ZNK16FragmentLabeller30RemoveAutoNumberReactionLabelsER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000004603b4	sub	sp, sp, #0x40
00000000004603b8	stp	x20, x19, [sp, #0x20]
00000000004603bc	stp	x29, x30, [sp, #0x30]
00000000004603c0	add	x29, sp, #0x30
00000000004603c4	mov	x0, x1
00000000004603c8	add	x8, sp, #0x8
00000000004603cc	bl	__ZN12DocumentBase8GetPagesEv
00000000004603d0	ldp	x19, x20, [sp, #0x8]
00000000004603d4	cmp	x19, x20
00000000004603d8	b.eq	0x4603f8
00000000004603dc	ldr	x0, [x19]
00000000004603e0	add	x1, x0, #0x518
00000000004603e4	bl	__ZNK4Page18ClearReactionIndexERK11CdSelection
00000000004603e8	add	x19, x19, #0x8
00000000004603ec	cmp	x19, x20
00000000004603f0	b.ne	0x4603dc
00000000004603f4	ldr	x19, [sp, #0x8]
00000000004603f8	cbz	x19, 0x460408
00000000004603fc	str	x19, [sp, #0x10]
0000000000460400	mov	x0, x19
0000000000460404	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000460408	ldp	x29, x30, [sp, #0x30]
000000000046040c	ldp	x20, x19, [sp, #0x20]
0000000000460410	add	sp, sp, #0x40
0000000000460414	ret
0000000000460418	mov	x19, x0
000000000046041c	ldr	x0, [sp, #0x8]
0000000000460420	cbz	x0, 0x46042c
0000000000460424	str	x0, [sp, #0x10]
0000000000460428	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046042c	mov	x0, x19
0000000000460430	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentLabeller::RemoveFragmentLabelsFromDocument(DocumentMac&) const`

- **符号原名**：`__ZNK16FragmentLabeller32RemoveFragmentLabelsFromDocumentER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000004600a0	stp	x20, x19, [sp, #-0x20]!
00000000004600a4	stp	x29, x30, [sp, #0x10]
00000000004600a8	add	x29, sp, #0x10
00000000004600ac	mov	x19, x1
00000000004600b0	bl	__ZNK16FragmentLabeller15RemoveCDDLabelsER11DocumentMac
00000000004600b4	mov	x1, x19
00000000004600b8	bl	__ZNK16FragmentLabeller30RemoveAutoNumberReactionLabelsER11DocumentMac
00000000004600bc	mov	x1, x19
00000000004600c0	ldp	x29, x30, [sp, #0x10]
00000000004600c4	ldp	x20, x19, [sp], #0x20
00000000004600c8	b	__ZNK16FragmentLabeller28RemoveFragmentLabellerLabelsER11DocumentMac
```


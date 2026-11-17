# 类反汇编规范：`ChemCombi_Reactions`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemCombi_Reactions::ChemCombi_Reactions()` | 149 | Complex |
| `ChemCombi_Reactions::ChemCombi_Reactions()` | 1 | Trivial/Inline |
| `ChemCombi_Reactions::~ChemCombi_Reactions()` | 19 | Medium |
| `ChemCombi_Reactions::~ChemCombi_Reactions()` | 1 | Trivial/Inline |
| `ChemCombi_Reactions::~ChemCombi_Reactions()` | 5 | Medium |
| `ChemCombi_Reactions::SetReaction(ccReaction const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool)` | 26 | Medium |
| `ChemCombi_Reactions::SetTraceOutput(bool)` | 46 | Complex |
| `ChemCombi_Reactions::GetSubstituentsFromDatabase(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 102 | Complex |
| `ChemCombi_Reactions::OpenOrCreateMolDatabase(MolDB&, char const*, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 78 | Complex |
| `ChemCombi_Reactions::RunSearch()` | 501 | Complex |
| `ChemCombi_Reactions::EnumerateToDatabase(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 123 | Complex |
| `ChemCombi_Reactions::SetUpDomainLists(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 273 | Complex |
| `ChemCombi_Reactions::RunSearchOnOneComponent()` | 137 | Complex |
| `ChemCombi_Reactions::GetCurrentSearchID() const` | 3 | Trivial/Inline |
| `ChemCombi_Reactions::GetCurrentDatabaseTarget(unsigned int)` | 16 | Medium |
| `ChemCombi_Reactions::IsSearchingDatabase() const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemCombi_Reactions::RunSearch()`

- **符号原名**：`__ZN19ChemCombi_Reactions9RunSearchEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：501 行

```asm
000000000009beac	sub	sp, sp, #0xf0
000000000009beb0	stp	x28, x27, [sp, #0x90]
000000000009beb4	stp	x26, x25, [sp, #0xa0]
000000000009beb8	stp	x24, x23, [sp, #0xb0]
000000000009bebc	stp	x22, x21, [sp, #0xc0]
000000000009bec0	stp	x20, x19, [sp, #0xd0]
000000000009bec4	stp	x29, x30, [sp, #0xe0]
000000000009bec8	add	x29, sp, #0xe0
000000000009becc	mov	x19, x0
000000000009bed0	bl	__ZN21ccChemCombi_Reactions18GetGenericReactionEv
000000000009bed4	mov	x21, x0
000000000009bed8	mov	x0, x19
000000000009bedc	bl	__ZN21ccChemCombi_Reactions18GetGenericReactionEv
000000000009bee0	ldr	x26, [x0, #0xb8]
000000000009bee4	mov	x0, x19
000000000009bee8	bl	__ZN21ccChemCombi_Reactions18GetGenericReactionEv
000000000009beec	ldr	x8, [x0, #0xc0]
000000000009bef0	adrp	x20, 2394 ; 0x9f5000
000000000009bef4	add	x20, x20, #0x968
000000000009bef8	cmp	x26, x8
000000000009befc	b.eq	0x9c114
000000000009bf00	add	x22, x21, #0x198
000000000009bf04	mov	w21, #0x1
000000000009bf08	adrp	x25, 2172 ; 0x917000
000000000009bf0c	add	x25, x25, #0xa6d ; literal pool for: "Component "
000000000009bf10	adrp	x23, 2172 ; 0x917000
000000000009bf14	add	x23, x23, #0xa78 ; literal pool for: " got "
000000000009bf18	adrp	x24, 2172 ; 0x917000
000000000009bf1c	add	x24, x24, #0xa7e ; literal pool for: " hits"
000000000009bf20	ldr	x1, [x26]
000000000009bf24	mov	x0, x19
000000000009bf28	bl	__ZN21ccChemCombi_Reactions19SetCurrentComponentEP10ccMolecule
000000000009bf2c	mov	x0, x19
000000000009bf30	bl	__ZN21ccChemCombi_Reactions19GetCurrentComponentEv
000000000009bf34	ldr	x9, [x22]
000000000009bf38	cbz	x9, 0x9c0b8
000000000009bf3c	mov	x8, x22
000000000009bf40	ldr	x10, [x9, #0x20]
000000000009bf44	add	x11, x9, #0x8
000000000009bf48	cmp	x10, x0
000000000009bf4c	csel	x10, x11, x9, lo
000000000009bf50	csel	x8, x8, x9, lo
000000000009bf54	ldr	x9, [x10]
000000000009bf58	cbnz	x9, 0x9bf40
000000000009bf5c	cmp	x8, x22
000000000009bf60	b.eq	0x9c0b8
000000000009bf64	ldr	x8, [x8, #0x20]
000000000009bf68	cmp	x0, x8
000000000009bf6c	b.lo	0x9c0b8
000000000009bf70	mov	x0, x19
000000000009bf74	bl	__ZN21ccChemCombi_Reactions19GetCurrentComponentEv
000000000009bf78	mov	x1, x0
000000000009bf7c	mov	x0, x19
000000000009bf80	bl	__ZN21ccChemCombi_Reactions24ClearTargetsForComponentEP10ccMolecule
000000000009bf84	mov	x0, x19
000000000009bf88	bl	__ZN19ChemCombi_Reactions23RunSearchOnOneComponentEv
000000000009bf8c	mov	x27, x0
000000000009bf90	mov	x0, x19
000000000009bf94	bl	__ZNK21ccChemCombi_Reactions15IsTraceOutputOnEv
000000000009bf98	cbz	w0, 0x9c0b4
000000000009bf9c	mov	x0, x20
000000000009bfa0	mov	x1, x25
000000000009bfa4	bl	__ZN8ccOutputlsEPKc
000000000009bfa8	mov	x28, x0
000000000009bfac	mov	x0, x19
000000000009bfb0	bl	__ZN21ccChemCombi_Reactions19GetCurrentComponentEv
000000000009bfb4	mov	x1, x0
000000000009bfb8	mov	x0, x28
000000000009bfbc	bl	__ZN8ccOutputlsEPKv
000000000009bfc0	mov	x1, x23
000000000009bfc4	bl	__ZN8ccOutputlsEPKc
000000000009bfc8	mov	x1, x27
000000000009bfcc	bl	__ZN8ccOutputlsEi
000000000009bfd0	mov	x1, x24
000000000009bfd4	bl	__ZN8ccOutputlsEPKc
000000000009bfd8	mov	x0, x19
000000000009bfdc	bl	__ZN21ccChemCombi_Reactions19GetCurrentComponentEv
000000000009bfe0	mov	x1, x0
000000000009bfe4	mov	x0, x19
000000000009bfe8	bl	__ZNK21ccChemCombi_Reactions10GetHitlistEP10ccMolecule
000000000009bfec	ldp	x9, x8, [x0, #0x8]
000000000009bff0	sub	x8, x8, x9
000000000009bff4	lsr	x8, x8, #2
000000000009bff8	cmp	w8, #0x1d
000000000009bffc	b.gt	0x9c034
000000000009c000	mov	x0, x20
000000000009c004	adrp	x1, 2171 ; 0x917000
000000000009c008	add	x1, x1, #0xa84 ; literal pool for: ".  Tags = "
000000000009c00c	bl	__ZN8ccOutputlsEPKc
000000000009c010	mov	x28, x0
000000000009c014	mov	x0, x19
000000000009c018	bl	__ZN21ccChemCombi_Reactions19GetCurrentComponentEv
000000000009c01c	mov	x1, x0
000000000009c020	mov	x0, x19
000000000009c024	bl	__ZNK21ccChemCombi_Reactions10GetHitlistEP10ccMolecule
000000000009c028	mov	x1, x0
000000000009c02c	mov	x0, x28
000000000009c030	bl	__ZlsR8ccOutputRK7HitList
000000000009c034	ldr	w8, [x20, #0x74]
000000000009c038	cbnz	w8, 0x9c0b4
000000000009c03c	mov	x24, x23
000000000009c040	mov	x23, x25
000000000009c044	mov	x25, x20
000000000009c048	ldr	x9, [x20, #0x78]!
000000000009c04c	ldur	x9, [x9, #-0x18]
000000000009c050	add	x0, x20, x9
000000000009c054	add	x8, sp, #0x70
000000000009c058	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000009c05c	add	x0, sp, #0x70
000000000009c060	adrp	x1, 2312 ; 0x9a4000
000000000009c064	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000009c068	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000009c06c	ldr	x8, [x0]
000000000009c070	ldr	x8, [x8, #0x38]
000000000009c074	mov	w1, #0xa
000000000009c078	blr	x8
000000000009c07c	mov	x28, x0
000000000009c080	add	x0, sp, #0x70
000000000009c084	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009c088	mov	x20, x25
000000000009c08c	add	x25, x25, #0x78
000000000009c090	mov	x0, x25
000000000009c094	mov	x1, x28
000000000009c098	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000009c09c	mov	x0, x25
000000000009c0a0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000009c0a4	mov	x25, x23
000000000009c0a8	mov	x23, x24
000000000009c0ac	adrp	x24, 2171 ; 0x917000
000000000009c0b0	add	x24, x24, #0xa7e ; literal pool for: " hits"
000000000009c0b4	cbz	w27, 0x9c444
000000000009c0b8	add	x26, x26, #0x8
000000000009c0bc	add	w21, w21, #0x1
000000000009c0c0	mov	x0, x19
000000000009c0c4	bl	__ZN21ccChemCombi_Reactions18GetGenericReactionEv
000000000009c0c8	ldr	x8, [x0, #0xc0]
000000000009c0cc	cmp	x26, x8
000000000009c0d0	b.ne	0x9bf20
000000000009c0d4	b	0x9c114
000000000009c0d8	mov	x27, x0
000000000009c0dc	cmp	w1, #0x1
000000000009c0e0	b.ne	0x9c678
000000000009c0e4	mov	x0, x27
000000000009c0e8	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000009c0ec	ldr	w8, [x0, #0x10]
000000000009c0f0	cbz	w8, 0x9c558
000000000009c0f4	mov	x0, x19
000000000009c0f8	bl	__ZN21ccChemCombi_Reactions19GetCurrentComponentEv
000000000009c0fc	mov	x1, x0
000000000009c100	mov	x0, x19
000000000009c104	bl	__ZNK21ccChemCombi_Reactions27NumSubstituentsForComponentEP10ccMolecule
000000000009c108	mov	x27, x0
000000000009c10c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000009c110	b	0x9bf90
000000000009c114	mov	x0, x19
000000000009c118	bl	__ZNK21ccChemCombi_Reactions15IsTraceOutputOnEv
000000000009c11c	tbz	w0, #0x0, 0x9c424
000000000009c120	ldr	w8, [x20, #0x74]
000000000009c124	cbnz	w8, 0x9c184
000000000009c128	mov	x8, x20
000000000009c12c	ldr	x9, [x8, #0x78]!
000000000009c130	ldur	x9, [x9, #-0x18]
000000000009c134	add	x0, x8, x9
000000000009c138	add	x8, sp, #0x70
000000000009c13c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000009c140	adrp	x1, 2312 ; 0x9a4000
000000000009c144	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000009c148	add	x0, sp, #0x70
000000000009c14c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000009c150	ldr	x8, [x0]
000000000009c154	ldr	x8, [x8, #0x38]
000000000009c158	mov	w1, #0xa
000000000009c15c	blr	x8
000000000009c160	mov	x21, x0
000000000009c164	add	x0, sp, #0x70
000000000009c168	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009c16c	add	x20, x20, #0x78
000000000009c170	mov	x0, x20
000000000009c174	mov	x1, x21
000000000009c178	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000009c17c	mov	x0, x20
000000000009c180	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000009c184	mov	w0, #0x20
000000000009c188	bl	0x889298 ; symbol stub for: __Znwm
000000000009c18c	mov	x20, x0
000000000009c190	mov	x8, #0x2d2d
000000000009c194	movk	x8, #0x2d2d, lsl #16
000000000009c198	movk	x8, #0x2d2d, lsl #32
000000000009c19c	movk	x8, #0x2d2d, lsl #48
000000000009c1a0	stp	x8, x8, [x0]
000000000009c1a4	str	x8, [x0, #0x10]
000000000009c1a8	mov	w8, #0x2d
000000000009c1ac	strh	w8, [x0, #0x18]
000000000009c1b0	adrp	x0, 2393 ; 0x9f5000
000000000009c1b4	add	x0, x0, #0x968
000000000009c1b8	mov	x1, x20
000000000009c1bc	bl	__ZN8ccOutputlsEPKc
000000000009c1c0	mov	x21, x0
000000000009c1c4	ldr	w8, [x0, #0x74]
000000000009c1c8	cbnz	w8, 0x9c224
000000000009c1cc	mov	x22, x21
000000000009c1d0	ldr	x8, [x22, #0x78]!
000000000009c1d4	ldur	x8, [x8, #-0x18]
000000000009c1d8	add	x0, x22, x8
000000000009c1dc	add	x8, sp, #0x70
000000000009c1e0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000009c1e4	adrp	x1, 2312 ; 0x9a4000
000000000009c1e8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000009c1ec	add	x0, sp, #0x70
000000000009c1f0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000009c1f4	ldr	x8, [x0]
000000000009c1f8	ldr	x8, [x8, #0x38]
000000000009c1fc	mov	w1, #0xa
000000000009c200	blr	x8
000000000009c204	mov	x23, x0
000000000009c208	add	x0, sp, #0x70
000000000009c20c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009c210	mov	x0, x22
000000000009c214	mov	x1, x23
000000000009c218	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000009c21c	mov	x0, x22
000000000009c220	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000009c224	adrp	x1, 2171 ; 0x917000
000000000009c228	add	x1, x1, #0xaaa ; literal pool for: "Searching/clipping complete.  # permutations = "
000000000009c22c	mov	x0, x21
000000000009c230	bl	__ZN8ccOutputlsEPKc
000000000009c234	mov	x21, x0
000000000009c238	mov	x0, x19
000000000009c23c	mov	x1, #0x0
000000000009c240	bl	__ZNK21ccChemCombi_Reactions25CumulativeNumPermutationsEP10ccMolecule
000000000009c244	mov	x1, x0
000000000009c248	mov	x0, x21
000000000009c24c	bl	__ZN8ccOutputlsEm
000000000009c250	mov	x21, x0
000000000009c254	ldr	w8, [x0, #0x74]
000000000009c258	cbnz	w8, 0x9c2b0
000000000009c25c	ldr	x8, [x21, #0x78]!
000000000009c260	ldur	x8, [x8, #-0x18]
000000000009c264	add	x0, x21, x8
000000000009c268	add	x8, sp, #0x70
000000000009c26c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000009c270	adrp	x1, 2312 ; 0x9a4000
000000000009c274	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000009c278	add	x0, sp, #0x70
000000000009c27c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000009c280	ldr	x8, [x0]
000000000009c284	ldr	x8, [x8, #0x38]
000000000009c288	mov	w1, #0xa
000000000009c28c	blr	x8
000000000009c290	mov	x22, x0
; ... (truncated 251 instructions)
```

### `ChemCombi_Reactions::SetUpDomainLists(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN19ChemCombi_Reactions16SetUpDomainListsEPKcRNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：273 行

```asm
000000000009c86c	stp	x28, x27, [sp, #-0x60]!
000000000009c870	stp	x26, x25, [sp, #0x10]
000000000009c874	stp	x24, x23, [sp, #0x20]
000000000009c878	stp	x22, x21, [sp, #0x30]
000000000009c87c	stp	x20, x19, [sp, #0x40]
000000000009c880	stp	x29, x30, [sp, #0x50]
000000000009c884	add	x29, sp, #0x50
000000000009c888	mov	w9, #0x14c0
000000000009c88c	adrp	x16, 2312 ; 0x9a4000
000000000009c890	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000009c894	blr	x16
000000000009c898	sub	sp, sp, #0x1, lsl #12
000000000009c89c	sub	sp, sp, #0x4c0
000000000009c8a0	mov	x23, x2
000000000009c8a4	mov	x19, x1
000000000009c8a8	mov	x20, x0
000000000009c8ac	adrp	x8, 2312 ; 0x9a4000
000000000009c8b0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000009c8b4	ldr	x8, [x8]
000000000009c8b8	stur	x8, [x29, #-0x60]
000000000009c8bc	bl	__ZNK21ccChemCombi_Reactions15IsTraceOutputOnEv
000000000009c8c0	cbz	w0, 0x9c940
000000000009c8c4	adrp	x0, 2393 ; 0x9f5000
000000000009c8c8	add	x0, x0, #0x968
000000000009c8cc	adrp	x1, 2171 ; 0x917000
000000000009c8d0	add	x1, x1, #0xa1f ; literal pool for: "SetUpDomainLists: "
000000000009c8d4	bl	__ZN8ccOutputlsEPKc
000000000009c8d8	mov	x1, x19
000000000009c8dc	bl	__ZN8ccOutputlsEPKc
000000000009c8e0	ldr	w8, [x0, #0x74]
000000000009c8e4	cbnz	w8, 0x9c940
000000000009c8e8	mov	x21, x0
000000000009c8ec	ldr	x8, [x21, #0x78]!
000000000009c8f0	ldur	x8, [x8, #-0x18]
000000000009c8f4	add	x0, x21, x8
000000000009c8f8	add	x8, sp, #0xa0
000000000009c8fc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000009c900	adrp	x1, 2312 ; 0x9a4000
000000000009c904	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000009c908	add	x0, sp, #0xa0
000000000009c90c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000009c910	ldr	x8, [x0]
000000000009c914	ldr	x8, [x8, #0x38]
000000000009c918	mov	w1, #0xa
000000000009c91c	blr	x8
000000000009c920	mov	x22, x0
000000000009c924	add	x0, sp, #0xa0
000000000009c928	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009c92c	mov	x0, x21
000000000009c930	mov	x1, x22
000000000009c934	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000009c938	mov	x0, x21
000000000009c93c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000009c940	mov	x21, x20
000000000009c944	ldr	x1, [x21, #0x38]!
000000000009c948	sub	x22, x21, #0x8
000000000009c94c	mov	x0, x22
000000000009c950	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule7HitListEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000009c954	stp	x21, xzr, [x21, #-0x8]
000000000009c958	str	xzr, [x21, #0x8]
000000000009c95c	mov	x0, x19
000000000009c960	bl	__Z10FileExistsPKc
000000000009c964	mov	x21, x0
000000000009c968	tbz	w0, #0x0, 0x9cbc8
000000000009c96c	mov	x0, x20
000000000009c970	bl	__ZN21ccChemCombi_Reactions18GetGenericReactionEv
000000000009c974	ldr	x23, [x0, #0xb8]
000000000009c978	mov	x0, x20
000000000009c97c	bl	__ZN21ccChemCombi_Reactions18GetGenericReactionEv
000000000009c980	ldr	x8, [x0, #0xc0]
000000000009c984	cmp	x23, x8
000000000009c988	b.eq	0x9cbd8
000000000009c98c	add	x8, sp, #0xa0
000000000009c990	add	x24, x8, #0x8
000000000009c994	mov	w9, #0x1009
000000000009c998	add	x9, x8, x9
000000000009c99c	str	x9, [sp, #0x18]
000000000009c9a0	add	x9, x8, #0xc09
000000000009c9a4	add	x8, x8, #0x9
000000000009c9a8	stp	x9, x8, [sp]
000000000009c9ac	mov	w26, #-0x1
000000000009c9b0	add	x25, sp, #0x70
000000000009c9b4	adrp	x27, 2312 ; 0x9a4000
000000000009c9b8	ldr	x27, [x27, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000009c9bc	adrp	x8, 2313 ; 0x9a5000
000000000009c9c0	add	x8, x8, #0xc00
000000000009c9c4	add	x8, x8, #0x10
000000000009c9c8	str	x8, [sp, #0x10]
000000000009c9cc	add	x0, sp, #0x70
000000000009c9d0	mov	w1, #0x1
000000000009c9d4	bl	__ZN11csSetVectorC1Ei
000000000009c9d8	mov	x0, x20
000000000009c9dc	bl	__ZN21ccChemCombi_Reactions18GetGenericReactionEv
000000000009c9e0	ldr	x9, [x0, #0x198]
000000000009c9e4	cbz	x9, 0x9cb4c
000000000009c9e8	ldr	x8, [x23]
000000000009c9ec	add	x10, x0, #0x198
000000000009c9f0	mov	x11, x10
000000000009c9f4	ldr	x12, [x9, #0x20]
000000000009c9f8	add	x13, x9, #0x8
000000000009c9fc	cmp	x12, x8
000000000009ca00	csel	x12, x13, x9, lo
000000000009ca04	csel	x11, x11, x9, lo
000000000009ca08	ldr	x9, [x12]
000000000009ca0c	cbnz	x9, 0x9c9f4
000000000009ca10	cmp	x11, x10
000000000009ca14	b.eq	0x9cb4c
000000000009ca18	ldr	x9, [x11, #0x20]
000000000009ca1c	cmp	x9, x8
000000000009ca20	b.hi	0x9cb4c
000000000009ca24	ldr	x8, [sp, #0x10]
000000000009ca28	str	x8, [sp, #0xa0]
000000000009ca2c	mov	w8, #0x1
000000000009ca30	strh	w8, [sp, #0xa8]
000000000009ca34	ldr	x8, [sp, #0x18]
000000000009ca38	strb	wzr, [x8]
000000000009ca3c	strb	wzr, [sp, #0xca9]
000000000009ca40	strb	wzr, [sp, #0x8a9]
000000000009ca44	strb	wzr, [sp, #0x4a9]
000000000009ca48	mov	x0, x24
000000000009ca4c	mov	x1, x19
000000000009ca50	bl	__ZN7DosPath4PathEPKc
000000000009ca54	add	w28, w26, #0x1
000000000009ca58	tbnz	w26, #0x1f, 0x9cb04
000000000009ca5c	add	x0, sp, #0x38
000000000009ca60	ldr	x1, [sp]
000000000009ca64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009ca68	add	x8, sp, #0x20
000000000009ca6c	mov	x0, x28
000000000009ca70	mov	x1, #0x0
000000000009ca74	bl	__ZN2cs8NumToStrEiPKc
000000000009ca78	ldrb	w8, [sp, #0x37]
000000000009ca7c	sxtb	w9, w8
000000000009ca80	ldp	x10, x11, [sp, #0x20]
000000000009ca84	cmp	w9, #0x0
000000000009ca88	add	x9, sp, #0x20
000000000009ca8c	csel	x1, x10, x9, lt
000000000009ca90	csel	x2, x11, x8, lt
000000000009ca94	add	x0, sp, #0x38
000000000009ca98	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000009ca9c	ldr	q0, [x0]
000000000009caa0	ldr	x8, [x0, #0x10]
000000000009caa4	str	x8, [sp, #0x60]
000000000009caa8	str	q0, [sp, #0x50]
000000000009caac	stp	xzr, xzr, [x0, #0x8]
000000000009cab0	str	xzr, [x0]
000000000009cab4	ldrsb	w8, [sp, #0x67]
000000000009cab8	ldr	x9, [sp, #0x50]
000000000009cabc	cmp	w8, #0x0
000000000009cac0	add	x8, sp, #0x50
000000000009cac4	csel	x2, x9, x8, lt
000000000009cac8	mov	x0, x24
000000000009cacc	mov	w1, #0x3
000000000009cad0	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000009cad4	ldrsb	w8, [sp, #0x67]
000000000009cad8	tbz	w8, #0x1f, 0x9cae4
000000000009cadc	ldr	x0, [sp, #0x50]
000000000009cae0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009cae4	ldrsb	w8, [sp, #0x37]
000000000009cae8	tbz	w8, #0x1f, 0x9caf4
000000000009caec	ldr	x0, [sp, #0x20]
000000000009caf0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009caf4	ldrsb	w8, [sp, #0x4f]
000000000009caf8	tbz	w8, #0x1f, 0x9cb04
000000000009cafc	ldr	x0, [sp, #0x38]
000000000009cb00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009cb04	add	x0, sp, #0x50
000000000009cb08	ldr	x1, [sp, #0x8]
000000000009cb0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009cb10	ldrsb	w8, [sp, #0x67]
000000000009cb14	ldr	x9, [sp, #0x50]
000000000009cb18	cmp	w8, #0x0
000000000009cb1c	add	x8, sp, #0x50
000000000009cb20	csel	x1, x9, x8, lt
000000000009cb24	add	x0, sp, #0x70
000000000009cb28	mov	w2, #0x0
000000000009cb2c	mov	x3, #0x0
000000000009cb30	mov	w4, #0x0
000000000009cb34	bl	__Z11ReadHitListR7HitListPKc9ListLogicPci
000000000009cb38	ldrsb	w8, [sp, #0x67]
000000000009cb3c	tbz	w8, #0x1f, 0x9cb48
000000000009cb40	ldr	x0, [sp, #0x50]
000000000009cb44	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009cb48	mov	x26, x28
000000000009cb4c	str	x23, [sp, #0xa0]
000000000009cb50	add	x3, sp, #0xa0
000000000009cb54	add	x4, sp, #0x50
000000000009cb58	mov	x0, x22
000000000009cb5c	mov	x1, x23
000000000009cb60	mov	x2, x27
000000000009cb64	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule7HitListEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000009cb68	mov	x28, x0
000000000009cb6c	add	x8, x0, #0x28
000000000009cb70	cmp	x8, x25
000000000009cb74	b.eq	0x9cb8c
000000000009cb78	add	x0, x28, #0x30
000000000009cb7c	ldp	x1, x2, [sp, #0x78]
000000000009cb80	sub	x8, x2, x1
000000000009cb84	asr	x3, x8, #2
000000000009cb88	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000009cb8c	ldr	x8, [sp, #0x90]
000000000009cb90	ldr	x0, [sp, #0x78]
000000000009cb94	str	x8, [x28, #0x48]
000000000009cb98	ldr	w8, [sp, #0x98]
000000000009cb9c	str	w8, [x28, #0x50]
000000000009cba0	cbz	x0, 0x9cbac
000000000009cba4	str	x0, [sp, #0x80]
000000000009cba8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009cbac	add	x23, x23, #0x8
000000000009cbb0	mov	x0, x20
000000000009cbb4	bl	__ZN21ccChemCombi_Reactions18GetGenericReactionEv
000000000009cbb8	ldr	x8, [x0, #0xc0]
000000000009cbbc	cmp	x23, x8
000000000009cbc0	b.ne	0x9c9cc
000000000009cbc4	b	0x9cbd8
000000000009cbc8	adrp	x1, 2171 ; 0x917000
000000000009cbcc	add	x1, x1, #0xa32 ; literal pool for: "Hitlist file not found"
000000000009cbd0	mov	x0, x23
000000000009cbd4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000009cbd8	ldur	x8, [x29, #-0x60]
000000000009cbdc	adrp	x9, 2312 ; 0x9a4000
000000000009cbe0	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000009cbe4	ldr	x9, [x9]
000000000009cbe8	cmp	x9, x8
000000000009cbec	b.ne	0x9cc18
000000000009cbf0	mov	x0, x21
000000000009cbf4	add	sp, sp, #0x1, lsl #12
000000000009cbf8	add	sp, sp, #0x4c0
000000000009cbfc	ldp	x29, x30, [sp, #0x50]
000000000009cc00	ldp	x20, x19, [sp, #0x40]
000000000009cc04	ldp	x22, x21, [sp, #0x30]
000000000009cc08	ldp	x24, x23, [sp, #0x20]
000000000009cc0c	ldp	x26, x25, [sp, #0x10]
000000000009cc10	ldp	x28, x27, [sp], #0x60
000000000009cc14	ret
000000000009cc18	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000009cc1c	mov	x19, x0
000000000009cc20	add	x0, sp, #0xa0
000000000009cc24	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009cc28	b	0x9cca8
000000000009cc2c	mov	x19, x0
000000000009cc30	ldrsb	w8, [sp, #0x67]
000000000009cc34	tbz	w8, #0x1f, 0x9cc48
000000000009cc38	ldr	x0, [sp, #0x50]
000000000009cc3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009cc40	b	0x9cc48
000000000009cc44	mov	x19, x0
000000000009cc48	ldrsb	w8, [sp, #0x37]
000000000009cc4c	tbz	w8, #0x1f, 0x9cc60
000000000009cc50	ldr	x0, [sp, #0x20]
; ... (truncated 23 instructions)
```

### `ChemCombi_Reactions::ChemCombi_Reactions()`

- **符号原名**：`__ZN19ChemCombi_ReactionsC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：149 行

```asm
000000000009b764	sub	sp, sp, #0x60
000000000009b768	stp	x24, x23, [sp, #0x20]
000000000009b76c	stp	x22, x21, [sp, #0x30]
000000000009b770	stp	x20, x19, [sp, #0x40]
000000000009b774	stp	x29, x30, [sp, #0x50]
000000000009b778	add	x29, sp, #0x50
000000000009b77c	mov	x19, x0
000000000009b780	bl	__ZN21ccChemCombi_ReactionsC2Ev
000000000009b784	adrp	x8, 2339 ; 0x9be000
000000000009b788	add	x8, x8, #0x878
000000000009b78c	mov	x9, x0
000000000009b790	str	xzr, [x9, #0x38]!
000000000009b794	mov	x20, x0
000000000009b798	str	x9, [x20, #0x30]!
000000000009b79c	str	x8, [x0]
000000000009b7a0	str	xzr, [x0, #0x40]
000000000009b7a4	movi.2d	v0, #0000000000000000
000000000009b7a8	stp	q0, q0, [x0, #0x10]
000000000009b7ac	add	x21, x0, #0x48
000000000009b7b0	adrp	x22, 2394 ; 0x9f5000
000000000009b7b4	add	x22, x22, #0x968
000000000009b7b8	mov	x0, x21
000000000009b7bc	mov	x1, x22
000000000009b7c0	bl	__ZN14ccDivertOutputC1ER8ccOutput
000000000009b7c4	ldr	x8, [x19]
000000000009b7c8	ldr	x8, [x8, #0x18]
000000000009b7cc	mov	x0, x19
000000000009b7d0	mov	w1, #0x0
000000000009b7d4	blr	x8
000000000009b7d8	mov	x0, x19
000000000009b7dc	bl	__ZNK21ccChemCombi_Reactions15IsTraceOutputOnEv
000000000009b7e0	cbz	w0, 0x9b920
000000000009b7e4	ldr	w8, [x22, #0x74]
000000000009b7e8	cbnz	w8, 0x9b7f4
000000000009b7ec	add	x0, x22, #0x78
000000000009b7f0	bl	__Z6ccTIMERNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
000000000009b7f4	adrp	x0, 2394 ; 0x9f5000
000000000009b7f8	add	x0, x0, #0x968
000000000009b7fc	adrp	x1, 2172 ; 0x917000
000000000009b800	add	x1, x1, #0x989 ; literal pool for: " ChemCombi_Reactions starting"
000000000009b804	bl	__ZN8ccOutputlsEPKc
000000000009b808	mov	x22, x0
000000000009b80c	ldr	w8, [x0, #0x74]
000000000009b810	cbnz	w8, 0x9b86c
000000000009b814	mov	x23, x22
000000000009b818	ldr	x8, [x23, #0x78]!
000000000009b81c	ldur	x8, [x8, #-0x18]
000000000009b820	add	x0, x23, x8
000000000009b824	mov	x8, sp
000000000009b828	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000009b82c	adrp	x1, 2313 ; 0x9a4000
000000000009b830	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000009b834	mov	x0, sp
000000000009b838	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000009b83c	ldr	x8, [x0]
000000000009b840	ldr	x8, [x8, #0x38]
000000000009b844	mov	w1, #0xa
000000000009b848	blr	x8
000000000009b84c	mov	x24, x0
000000000009b850	mov	x0, sp
000000000009b854	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009b858	mov	x0, x23
000000000009b85c	mov	x1, x24
000000000009b860	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000009b864	mov	x0, x23
000000000009b868	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000009b86c	adrp	x1, 2172 ; 0x917000
000000000009b870	add	x1, x1, #0x9a7 ; literal pool for: "SearchOpts = "
000000000009b874	mov	x0, x22
000000000009b878	bl	__ZN8ccOutputlsEPKc
000000000009b87c	mov	x22, x0
000000000009b880	mov	x0, x19
000000000009b884	bl	__ZNK21ccChemCombi_Reactions19GetSearchParametersEv
000000000009b888	mov	x23, sp
000000000009b88c	mov	x8, sp
000000000009b890	mov	w1, #0x0
000000000009b894	bl	__ZNK15ccSearchOptions4TextEb
000000000009b898	ldrsb	w8, [sp, #0x17]
000000000009b89c	ldr	x9, [sp]
000000000009b8a0	cmp	w8, #0x0
000000000009b8a4	csel	x1, x9, x23, lt
000000000009b8a8	mov	x0, x22
000000000009b8ac	bl	__ZN8ccOutputlsEPKc
000000000009b8b0	mov	x22, x0
000000000009b8b4	ldr	w8, [x0, #0x74]
000000000009b8b8	cbnz	w8, 0x9b910
000000000009b8bc	ldr	x8, [x22, #0x78]!
000000000009b8c0	ldur	x8, [x8, #-0x18]
000000000009b8c4	add	x0, x22, x8
000000000009b8c8	add	x8, sp, #0x18
000000000009b8cc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000009b8d0	adrp	x1, 2313 ; 0x9a4000
000000000009b8d4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000009b8d8	add	x0, sp, #0x18
000000000009b8dc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000009b8e0	ldr	x8, [x0]
000000000009b8e4	ldr	x8, [x8, #0x38]
000000000009b8e8	mov	w1, #0xa
000000000009b8ec	blr	x8
000000000009b8f0	mov	x23, x0
000000000009b8f4	add	x0, sp, #0x18
000000000009b8f8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009b8fc	mov	x0, x22
000000000009b900	mov	x1, x23
000000000009b904	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000009b908	mov	x0, x22
000000000009b90c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000009b910	ldrsb	w8, [sp, #0x17]
000000000009b914	tbz	w8, #0x1f, 0x9b920
000000000009b918	ldr	x0, [sp]
000000000009b91c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009b920	mov	x0, x19
000000000009b924	ldp	x29, x30, [sp, #0x50]
000000000009b928	ldp	x20, x19, [sp, #0x40]
000000000009b92c	ldp	x22, x21, [sp, #0x30]
000000000009b930	ldp	x24, x23, [sp, #0x20]
000000000009b934	add	sp, sp, #0x60
000000000009b938	ret
000000000009b93c	mov	x22, x0
000000000009b940	add	x0, sp, #0x18
000000000009b944	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009b948	b	0x9b96c
000000000009b94c	mov	x22, x0
000000000009b950	mov	x0, sp
000000000009b954	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009b958	b	0x9b984
000000000009b95c	b	0x9b980
000000000009b960	mov	x22, x0
000000000009b964	b	0x9b98c
000000000009b968	mov	x22, x0
000000000009b96c	ldrsb	w8, [sp, #0x17]
000000000009b970	tbz	w8, #0x1f, 0x9b984
000000000009b974	ldr	x0, [sp]
000000000009b978	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009b97c	b	0x9b984
000000000009b980	mov	x22, x0
000000000009b984	mov	x0, x21
000000000009b988	bl	__ZN14ccDivertOutputD1Ev
000000000009b98c	ldr	x1, [x19, #0x38]
000000000009b990	mov	x0, x20
000000000009b994	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule7HitListEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000009b998	ldrsb	w8, [x19, #0x2f]
000000000009b99c	tbz	w8, #0x1f, 0x9b9a8
000000000009b9a0	ldr	x0, [x19, #0x18]
000000000009b9a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009b9a8	mov	x0, x19
000000000009b9ac	bl	__ZN21ccChemCombi_ReactionsD2Ev
000000000009b9b0	mov	x0, x22
000000000009b9b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Reactions::RunSearchOnOneComponent()`

- **符号原名**：`__ZN19ChemCombi_Reactions23RunSearchOnOneComponentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
000000000009ccb0	sub	sp, sp, #0x110
000000000009ccb4	stp	x28, x27, [sp, #0xd0]
000000000009ccb8	stp	x22, x21, [sp, #0xe0]
000000000009ccbc	stp	x20, x19, [sp, #0xf0]
000000000009ccc0	stp	x29, x30, [sp, #0x100]
000000000009ccc4	add	x29, sp, #0x100
000000000009ccc8	mov	x19, x0
000000000009cccc	bl	__ZN21ccChemCombi_Reactions19GetCurrentComponentEv
000000000009ccd0	mov	x1, x0
000000000009ccd4	mov	x0, x19
000000000009ccd8	bl	__ZNK21ccChemCombi_Reactions20GetQueryRxnComponentEP10ccMolecule
000000000009ccdc	cbz	x0, 0x9ce68
000000000009cce0	mov	x20, x0
000000000009cce4	sub	x0, x29, #0x68
000000000009cce8	mov	w1, #0x1
000000000009ccec	bl	__ZN11csSetVectorC1Ei
000000000009ccf0	mov	x0, x19
000000000009ccf4	bl	__ZN21ccChemCombi_Reactions21ClearClipsAndReagentsEv
000000000009ccf8	ldr	x8, [x19, #0x40]
000000000009ccfc	cbz	x8, 0x9cd98
000000000009cd00	mov	x0, x19
000000000009cd04	bl	__ZN21ccChemCombi_Reactions19GetCurrentComponentEv
000000000009cd08	add	x8, x19, #0x30
000000000009cd0c	str	x0, [sp, #0x68]
000000000009cd10	add	x9, sp, #0x68
000000000009cd14	str	x9, [sp, #0x8]
000000000009cd18	adrp	x2, 2312 ; 0x9a4000
000000000009cd1c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000009cd20	add	x1, sp, #0x68
000000000009cd24	add	x3, sp, #0x8
000000000009cd28	sub	x4, x29, #0x38
000000000009cd2c	mov	x0, x8
000000000009cd30	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule7HitListEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000009cd34	mov	x21, x0
000000000009cd38	add	x9, x0, #0x28
000000000009cd3c	sub	x8, x29, #0x68
000000000009cd40	cmp	x8, x9
000000000009cd44	b.eq	0x9cd5c
000000000009cd48	add	x0, x8, #0x8
000000000009cd4c	ldp	x1, x2, [x21, #0x30]
000000000009cd50	sub	x8, x2, x1
000000000009cd54	asr	x3, x8, #2
000000000009cd58	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000009cd5c	ldr	x8, [x21, #0x48]
000000000009cd60	stur	x8, [x29, #-0x48]
000000000009cd64	ldr	w8, [x21, #0x50]
000000000009cd68	stur	w8, [x29, #-0x40]
000000000009cd6c	ldp	x8, x9, [x29, #-0x60]
000000000009cd70	cmp	x8, x9
000000000009cd74	b.eq	0x9cd98
000000000009cd78	sub	x8, x9, x8
000000000009cd7c	lsr	x8, x8, #2
000000000009cd80	str	x8, [sp]
000000000009cd84	adrp	x0, 2393 ; 0x9f5000
000000000009cd88	add	x0, x0, #0x968
000000000009cd8c	adrp	x1, 2171 ; 0x917000
000000000009cd90	add	x1, x1, #0xa49 ; literal pool for: "Limiting search to domain, size=%d\n"
000000000009cd94	bl	__ZN8ccOutput6FormatEPKcz
000000000009cd98	add	x0, sp, #0x68
000000000009cd9c	mov	w1, #0x1
000000000009cda0	bl	__ZN11csSetVectorC1Ei
000000000009cda4	mov	x0, x19
000000000009cda8	bl	__ZNK21ccChemCombi_Reactions19GetSearchParametersEv
000000000009cdac	mov	x1, x0
000000000009cdb0	add	x0, sp, #0x8
000000000009cdb4	mov	x2, x20
000000000009cdb8	mov	w3, #0x0
000000000009cdbc	mov	x4, #0x0
000000000009cdc0	mov	x5, #0x0
000000000009cdc4	bl	__ZN8MolQueryC1ERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnershipPKcS8_
000000000009cdc8	add	x0, sp, #0x8
000000000009cdcc	sub	x1, x29, #0x68
000000000009cdd0	bl	__ZN8MolQuery9SetDomainERK7HitList
000000000009cdd4	ldr	x20, [x19, #0x10]
000000000009cdd8	mov	x0, x19
000000000009cddc	bl	__ZN21ccChemCombi_Reactions10GetTimeOutEv
000000000009cde0	mov	x21, x0
000000000009cde4	mov	x0, x19
000000000009cde8	bl	__ZN21ccChemCombi_Reactions20GetSearchHitCallbackEv
000000000009cdec	mov	x22, x0
000000000009cdf0	mov	x0, x19
000000000009cdf4	bl	__ZN21ccChemCombi_Reactions8GetPImplEv
000000000009cdf8	mov	x4, x0
000000000009cdfc	add	x1, sp, #0x8
000000000009ce00	mov	x0, x20
000000000009ce04	mov	x2, x21
000000000009ce08	mov	x3, x22
000000000009ce0c	bl	__ZN5MolDB10PrepSearchERK8MolQueryP14csTimeout_BasePFbRK22AbasHitMapPerComponentPvES8_
000000000009ce10	ldr	x0, [x19, #0x10]
000000000009ce14	add	x1, sp, #0x68
000000000009ce18	mov	x2, #0x0
000000000009ce1c	mov	x3, #0x0
000000000009ce20	bl	__ZNK5MolDB8DoSearchER7HitListP14csTimeout_BasePFvRS2_iE
000000000009ce24	mov	x0, x19
000000000009ce28	bl	__ZN21ccChemCombi_Reactions19GetCurrentComponentEv
000000000009ce2c	mov	x1, x0
000000000009ce30	mov	x0, x19
000000000009ce34	bl	__ZNK21ccChemCombi_Reactions27NumSubstituentsForComponentEP10ccMolecule
000000000009ce38	mov	x19, x0
000000000009ce3c	add	x0, sp, #0x8
000000000009ce40	bl	__ZN8MolQueryD1Ev
000000000009ce44	ldr	x0, [sp, #0x70]
000000000009ce48	cbz	x0, 0x9ce54
000000000009ce4c	str	x0, [sp, #0x78]
000000000009ce50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009ce54	ldur	x0, [x29, #-0x60]
000000000009ce58	cbz	x0, 0x9ce6c
000000000009ce5c	stur	x0, [x29, #-0x58]
000000000009ce60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009ce64	b	0x9ce6c
000000000009ce68	mov	w19, #0x0
000000000009ce6c	mov	x0, x19
000000000009ce70	ldp	x29, x30, [sp, #0x100]
000000000009ce74	ldp	x20, x19, [sp, #0xf0]
000000000009ce78	ldp	x22, x21, [sp, #0xe0]
000000000009ce7c	ldp	x28, x27, [sp, #0xd0]
000000000009ce80	add	sp, sp, #0x110
000000000009ce84	ret
000000000009ce88	b	0x9ce90
000000000009ce8c	b	0x9ce90
000000000009ce90	mov	x19, x0
000000000009ce94	b	0x9cebc
000000000009ce98	mov	x19, x0
000000000009ce9c	b	0x9ceac
000000000009cea0	mov	x19, x0
000000000009cea4	add	x0, sp, #0x8
000000000009cea8	bl	__ZN8MolQueryD1Ev
000000000009ceac	ldr	x0, [sp, #0x70]
000000000009ceb0	cbz	x0, 0x9cebc
000000000009ceb4	str	x0, [sp, #0x78]
000000000009ceb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009cebc	ldur	x0, [x29, #-0x60]
000000000009cec0	cbz	x0, 0x9cecc
000000000009cec4	stur	x0, [x29, #-0x58]
000000000009cec8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009cecc	mov	x0, x19
000000000009ced0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Reactions::EnumerateToDatabase(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN19ChemCombi_Reactions19EnumerateToDatabaseEPKcRNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
000000000009c680	stp	x24, x23, [sp, #-0x40]!
000000000009c684	stp	x22, x21, [sp, #0x10]
000000000009c688	stp	x20, x19, [sp, #0x20]
000000000009c68c	stp	x29, x30, [sp, #0x30]
000000000009c690	add	x29, sp, #0x30
000000000009c694	sub	sp, sp, #0x1f0
000000000009c698	mov	x20, x2
000000000009c69c	mov	x21, x1
000000000009c6a0	mov	x19, x0
000000000009c6a4	bl	__ZNK21ccChemCombi_Reactions15IsTraceOutputOnEv
000000000009c6a8	cbz	w0, 0x9c720
000000000009c6ac	adrp	x0, 2393 ; 0x9f5000
000000000009c6b0	add	x0, x0, #0x968
000000000009c6b4	adrp	x1, 2171 ; 0x917000
000000000009c6b8	add	x1, x1, #0x9e7 ; literal pool for: "EnumerateToDatabase"
000000000009c6bc	bl	__ZN8ccOutputlsEPKc
000000000009c6c0	ldr	w8, [x0, #0x74]
000000000009c6c4	cbnz	w8, 0x9c720
000000000009c6c8	mov	x22, x0
000000000009c6cc	ldr	x8, [x22, #0x78]!
000000000009c6d0	ldur	x8, [x8, #-0x18]
000000000009c6d4	add	x0, x22, x8
000000000009c6d8	add	x8, sp, #0x8
000000000009c6dc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000009c6e0	adrp	x1, 2312 ; 0x9a4000
000000000009c6e4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000009c6e8	add	x0, sp, #0x8
000000000009c6ec	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000009c6f0	ldr	x8, [x0]
000000000009c6f4	ldr	x8, [x8, #0x38]
000000000009c6f8	mov	w1, #0xa
000000000009c6fc	blr	x8
000000000009c700	mov	x23, x0
000000000009c704	add	x0, sp, #0x8
000000000009c708	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009c70c	mov	x0, x22
000000000009c710	mov	x1, x23
000000000009c714	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000009c718	mov	x0, x22
000000000009c71c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000009c720	sub	x0, x29, #0xe8
000000000009c724	bl	__ZN9MolDB_MstC1Ev
000000000009c728	sub	x0, x29, #0xe8
000000000009c72c	mov	x1, x21
000000000009c730	mov	w2, #0x0
000000000009c734	mov	x3, x20
000000000009c738	bl	__ZN19ChemCombi_Reactions23OpenOrCreateMolDatabaseER5MolDBPKcbRNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE
000000000009c73c	mov	x20, x0
000000000009c740	tbz	w0, #0x0, 0x9c7fc
000000000009c744	sub	x0, x29, #0x100
000000000009c748	sub	x1, x29, #0xe8
000000000009c74c	mov	w2, #0x20
000000000009c750	mov	w3, #0x1
000000000009c754	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
000000000009c758	mov	x0, x19
000000000009c75c	bl	__ZNK21ccChemCombi_Reactions15IsTraceOutputOnEv
000000000009c760	cbz	w0, 0x9c7a0
000000000009c764	adrp	x0, 2393 ; 0x9f5000
000000000009c768	add	x0, x0, #0x968
000000000009c76c	adrp	x1, 2171 ; 0x917000
000000000009c770	add	x1, x1, #0x9fb ; literal pool for: "There are "
000000000009c774	bl	__ZN8ccOutputlsEPKc
000000000009c778	mov	x21, x0
000000000009c77c	mov	x0, x19
000000000009c780	mov	w1, #-0x1
000000000009c784	bl	__ZNK21ccChemCombi_Reactions15NumPermutationsEi
000000000009c788	mov	x1, x0
000000000009c78c	mov	x0, x21
000000000009c790	bl	__ZN8ccOutputlsEi
000000000009c794	adrp	x1, 2171 ; 0x917000
000000000009c798	add	x1, x1, #0xa06 ; literal pool for: " reaction permutations.\n"
000000000009c79c	bl	__ZN8ccOutputlsEPKc
000000000009c7a0	add	x0, sp, #0x8
000000000009c7a4	bl	__ZN10ccReactionC1Ev
000000000009c7a8	add	x1, sp, #0x8
000000000009c7ac	mov	x0, x19
000000000009c7b0	mov	x2, #0x0
000000000009c7b4	mov	x3, #0x0
000000000009c7b8	bl	__ZN21ccChemCombi_Reactions15NextPermutationER10ccReactionPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPb
000000000009c7bc	cbz	w0, 0x9c7ec
000000000009c7c0	str	xzr, [sp]
000000000009c7c4	sub	x0, x29, #0xe8
000000000009c7c8	add	x1, sp, #0x8
000000000009c7cc	mov	w2, #-0x1
000000000009c7d0	mov	w3, #0x0
000000000009c7d4	mov	w4, #0x0
000000000009c7d8	mov	w5, #0x0
000000000009c7dc	mov	w6, #0x0
000000000009c7e0	mov	w7, #0x1
000000000009c7e4	bl	__ZN5MolDB6PutMolEP20ccMoleculeOrReactionibbbjbPP5ccErr
000000000009c7e8	b	0x9c7a8
000000000009c7ec	add	x0, sp, #0x8
000000000009c7f0	bl	__ZN10ccReactionD1Ev
000000000009c7f4	sub	x0, x29, #0x100
000000000009c7f8	bl	__ZN9MolDBLockD1Ev
000000000009c7fc	sub	x0, x29, #0xe8
000000000009c800	bl	__ZN9MolDB_MstD1Ev
000000000009c804	mov	x0, x20
000000000009c808	add	sp, sp, #0x1f0
000000000009c80c	ldp	x29, x30, [sp, #0x30]
000000000009c810	ldp	x20, x19, [sp, #0x20]
000000000009c814	ldp	x22, x21, [sp, #0x10]
000000000009c818	ldp	x24, x23, [sp], #0x40
000000000009c81c	ret
000000000009c820	mov	x19, x0
000000000009c824	add	x0, sp, #0x8
000000000009c828	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009c82c	b	0x9c864
000000000009c830	b	0x9c840
000000000009c834	b	0x9c838
000000000009c838	mov	x19, x0
000000000009c83c	b	0x9c85c
000000000009c840	mov	x19, x0
000000000009c844	b	0x9c854
000000000009c848	mov	x19, x0
000000000009c84c	add	x0, sp, #0x8
000000000009c850	bl	__ZN10ccReactionD1Ev
000000000009c854	sub	x0, x29, #0x100
000000000009c858	bl	__ZN9MolDBLockD1Ev
000000000009c85c	sub	x0, x29, #0xe8
000000000009c860	bl	__ZN9MolDB_MstD1Ev
000000000009c864	mov	x0, x19
000000000009c868	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Reactions::GetSubstituentsFromDatabase(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN19ChemCombi_Reactions27GetSubstituentsFromDatabaseEPKcRNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
000000000009bbdc	sub	sp, sp, #0x50
000000000009bbe0	stp	x24, x23, [sp, #0x10]
000000000009bbe4	stp	x22, x21, [sp, #0x20]
000000000009bbe8	stp	x20, x19, [sp, #0x30]
000000000009bbec	stp	x29, x30, [sp, #0x40]
000000000009bbf0	add	x29, sp, #0x40
000000000009bbf4	mov	x19, x2
000000000009bbf8	mov	x22, x1
000000000009bbfc	mov	x21, x0
000000000009bc00	bl	__ZNK21ccChemCombi_Reactions15IsTraceOutputOnEv
000000000009bc04	cbz	w0, 0x9bc7c
000000000009bc08	adrp	x0, 2394 ; 0x9f5000
000000000009bc0c	add	x0, x0, #0x968
000000000009bc10	adrp	x1, 2172 ; 0x917000
000000000009bc14	add	x1, x1, #0x9cb ; literal pool for: "GetSubstituentsFromDatabase"
000000000009bc18	bl	__ZN8ccOutputlsEPKc
000000000009bc1c	ldr	w8, [x0, #0x74]
000000000009bc20	cbnz	w8, 0x9bc7c
000000000009bc24	mov	x20, x0
000000000009bc28	ldr	x8, [x20, #0x78]!
000000000009bc2c	ldur	x8, [x8, #-0x18]
000000000009bc30	add	x0, x20, x8
000000000009bc34	add	x8, sp, #0x8
000000000009bc38	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000009bc3c	adrp	x1, 2313 ; 0x9a4000
000000000009bc40	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000009bc44	add	x0, sp, #0x8
000000000009bc48	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000009bc4c	ldr	x8, [x0]
000000000009bc50	ldr	x8, [x8, #0x38]
000000000009bc54	mov	w1, #0xa
000000000009bc58	blr	x8
000000000009bc5c	mov	x23, x0
000000000009bc60	add	x0, sp, #0x8
000000000009bc64	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009bc68	mov	x0, x20
000000000009bc6c	mov	x1, x23
000000000009bc70	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000009bc74	mov	x0, x20
000000000009bc78	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000009bc7c	mov	w0, #0xb8
000000000009bc80	bl	0x889298 ; symbol stub for: __Znwm
000000000009bc84	mov	x20, x0
000000000009bc88	bl	__ZN9MolDB_MstC1Ev
000000000009bc8c	str	x20, [x21, #0x10]
000000000009bc90	add	x0, x21, #0x18
000000000009bc94	mov	x1, x22
000000000009bc98	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000009bc9c	ldr	x0, [x21, #0x10]
000000000009bca0	mov	x1, x22
000000000009bca4	mov	w2, #0x1
000000000009bca8	mov	x3, x19
000000000009bcac	bl	__ZN19ChemCombi_Reactions23OpenOrCreateMolDatabaseER5MolDBPKcbRNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE
000000000009bcb0	tbz	w0, #0x0, 0x9bd04
000000000009bcb4	mov	x0, x21
000000000009bcb8	bl	__ZN19ChemCombi_Reactions9RunSearchEv
000000000009bcbc	mov	w19, #0x1
000000000009bcc0	b	0x9bd08
000000000009bcc4	mov	x21, x0
000000000009bcc8	add	x0, sp, #0x8
000000000009bccc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000009bcd0	b	0x9bd6c
000000000009bcd4	mov	x21, x0
000000000009bcd8	cmp	w1, #0x1
000000000009bcdc	b.ne	0x9bd5c
000000000009bce0	mov	x0, x21
000000000009bce4	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000009bce8	ldr	x8, [x0]
000000000009bcec	ldr	x8, [x8, #0x10]
000000000009bcf0	blr	x8
000000000009bcf4	mov	x1, x0
000000000009bcf8	mov	x0, x19
000000000009bcfc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000009bd00	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000009bd04	mov	w19, #0x0
000000000009bd08	ldr	x8, [x20]
000000000009bd0c	ldr	x8, [x8, #0x8]
000000000009bd10	mov	x0, x20
000000000009bd14	blr	x8
000000000009bd18	mov	x0, x19
000000000009bd1c	ldp	x29, x30, [sp, #0x40]
000000000009bd20	ldp	x20, x19, [sp, #0x30]
000000000009bd24	ldp	x22, x21, [sp, #0x20]
000000000009bd28	ldp	x24, x23, [sp, #0x10]
000000000009bd2c	add	sp, sp, #0x50
000000000009bd30	ret
000000000009bd34	b	0x9bd58
000000000009bd38	mov	x21, x0
000000000009bd3c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000009bd40	b	0x9bd5c
000000000009bd44	bl	___clang_call_terminate
000000000009bd48	mov	x21, x0
000000000009bd4c	mov	x0, x20
000000000009bd50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009bd54	b	0x9bd6c
000000000009bd58	mov	x21, x0
000000000009bd5c	ldr	x8, [x20]
000000000009bd60	ldr	x8, [x8, #0x8]
000000000009bd64	mov	x0, x20
000000000009bd68	blr	x8
000000000009bd6c	mov	x0, x21
000000000009bd70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Reactions::OpenOrCreateMolDatabase(MolDB&, char const*, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN19ChemCombi_Reactions23OpenOrCreateMolDatabaseER5MolDBPKcbRNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
000000000009bd74	sub	sp, sp, #0x60
000000000009bd78	stp	x22, x21, [sp, #0x30]
000000000009bd7c	stp	x20, x19, [sp, #0x40]
000000000009bd80	stp	x29, x30, [sp, #0x50]
000000000009bd84	add	x29, sp, #0x50
000000000009bd88	mov	x19, x3
000000000009bd8c	mov	x20, x0
000000000009bd90	cbz	w2, 0x9bddc
000000000009bd94	add	x0, sp, #0x18
000000000009bd98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009bd9c	add	x0, sp, #0x8
000000000009bda0	mov	x1, #0x0
000000000009bda4	mov	x2, #0x0
000000000009bda8	bl	__ZN11MstSecurityC1EPKcS1_
000000000009bdac	ldr	x8, [x20]
000000000009bdb0	ldr	x8, [x8, #0x18]
000000000009bdb4	add	x1, sp, #0x18
000000000009bdb8	add	x5, sp, #0x8
000000000009bdbc	mov	x0, x20
000000000009bdc0	mov	w2, #0x20
000000000009bdc4	mov	w3, #0x1
000000000009bdc8	mov	w4, #0x0
000000000009bdcc	blr	x8
000000000009bdd0	add	x0, sp, #0x8
000000000009bdd4	bl	__ZN11MstSecurityD1Ev
000000000009bdd8	b	0x9bdfc
000000000009bddc	add	x0, sp, #0x18
000000000009bde0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009bde4	ldr	x8, [x20]
000000000009bde8	ldr	x8, [x8, #0x20]
000000000009bdec	add	x1, sp, #0x18
000000000009bdf0	mov	x0, x20
000000000009bdf4	mov	w2, #0x0
000000000009bdf8	blr	x8
000000000009bdfc	ldrsb	w8, [sp, #0x2f]
000000000009be00	tbz	w8, #0x1f, 0x9be0c
000000000009be04	ldr	x0, [sp, #0x18]
000000000009be08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009be0c	mov	w0, #0x1
000000000009be10	ldp	x29, x30, [sp, #0x50]
000000000009be14	ldp	x20, x19, [sp, #0x40]
000000000009be18	ldp	x22, x21, [sp, #0x30]
000000000009be1c	add	sp, sp, #0x60
000000000009be20	ret
000000000009be24	mov	x21, x1
000000000009be28	mov	x20, x0
000000000009be2c	add	x0, sp, #0x8
000000000009be30	bl	__ZN11MstSecurityD1Ev
000000000009be34	b	0x9be44
000000000009be38	b	0x9be3c
000000000009be3c	mov	x21, x1
000000000009be40	mov	x20, x0
000000000009be44	ldrsb	w8, [sp, #0x2f]
000000000009be48	tbz	w8, #0x1f, 0x9be64
000000000009be4c	ldr	x0, [sp, #0x18]
000000000009be50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009be54	b	0x9be64
000000000009be58	b	0x9be5c
000000000009be5c	mov	x21, x1
000000000009be60	mov	x20, x0
000000000009be64	cmp	w21, #0x1
000000000009be68	b.ne	0x9bea0
000000000009be6c	mov	x0, x20
000000000009be70	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000009be74	ldr	x8, [x0]
000000000009be78	ldr	x8, [x8, #0x10]
000000000009be7c	blr	x8
000000000009be80	mov	x1, x0
000000000009be84	mov	x0, x19
000000000009be88	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000009be8c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000009be90	mov	w0, #0x0
000000000009be94	b	0x9be10
000000000009be98	mov	x20, x0
000000000009be9c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000009bea0	mov	x0, x20
000000000009bea4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000009bea8	bl	___clang_call_terminate
```

### `ChemCombi_Reactions::SetTraceOutput(bool)`

- **符号原名**：`__ZN19ChemCombi_Reactions14SetTraceOutputEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
000000000009bb24	sub	sp, sp, #0x40
000000000009bb28	stp	x20, x19, [sp, #0x20]
000000000009bb2c	stp	x29, x30, [sp, #0x30]
000000000009bb30	add	x29, sp, #0x30
000000000009bb34	mov	x19, x0
000000000009bb38	stp	xzr, xzr, [sp, #0x8]
000000000009bb3c	str	xzr, [sp, #0x18]
000000000009bb40	cmp	w1, #0x0
000000000009bb44	mov	w8, #0x1
000000000009bb48	cneg	w0, w8, eq
000000000009bb4c	add	x1, sp, #0x8
000000000009bb50	bl	__Z26mstGetCombiTraceOutputFile8TristateRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000009bb54	mov	x1, x0
000000000009bb58	mov	x0, x19
000000000009bb5c	bl	__ZN21ccChemCombi_Reactions14SetTraceOutputEb
000000000009bb60	mov	x0, x19
000000000009bb64	bl	__ZNK21ccChemCombi_Reactions15IsTraceOutputOnEv
000000000009bb68	tbz	w0, #0x0, 0x9bb98
000000000009bb6c	ldrb	w8, [x19, #0xb0]
000000000009bb70	cbnz	w8, 0x9bba0
000000000009bb74	add	x0, x19, #0x48
000000000009bb78	ldrsb	w8, [sp, #0x1f]
000000000009bb7c	ldr	x9, [sp, #0x8]
000000000009bb80	cmp	w8, #0x0
000000000009bb84	add	x8, sp, #0x8
000000000009bb88	csel	x1, x9, x8, lt
000000000009bb8c	mov	w2, #0x1
000000000009bb90	bl	__ZN14ccDivertOutput6AttachEPKcN8ccOutput10AppendModeE
000000000009bb94	b	0x9bba0
000000000009bb98	add	x0, x19, #0x48
000000000009bb9c	bl	__ZN14ccDivertOutput6DetachEv
000000000009bba0	ldrsb	w8, [sp, #0x1f]
000000000009bba4	tbz	w8, #0x1f, 0x9bbb0
000000000009bba8	ldr	x0, [sp, #0x8]
000000000009bbac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009bbb0	ldp	x29, x30, [sp, #0x30]
000000000009bbb4	ldp	x20, x19, [sp, #0x20]
000000000009bbb8	add	sp, sp, #0x40
000000000009bbbc	ret
000000000009bbc0	mov	x19, x0
000000000009bbc4	ldrsb	w8, [sp, #0x1f]
000000000009bbc8	tbz	w8, #0x1f, 0x9bbd4
000000000009bbcc	ldr	x0, [sp, #0x8]
000000000009bbd0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009bbd4	mov	x0, x19
000000000009bbd8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Reactions::SetReaction(ccReaction const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool)`

- **符号原名**：`__ZN19ChemCombi_Reactions11SetReactionERK10ccReactionRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000009babc	stp	x22, x21, [sp, #-0x30]!
000000000009bac0	stp	x20, x19, [sp, #0x10]
000000000009bac4	stp	x29, x30, [sp, #0x20]
000000000009bac8	add	x29, sp, #0x20
000000000009bacc	mov	x19, x0
000000000009bad0	bl	__ZN21ccChemCombi_Reactions11SetReactionERK10ccReactionRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb
000000000009bad4	mov	x20, x0
000000000009bad8	mov	x21, x19
000000000009badc	ldr	x1, [x21, #0x38]!
000000000009bae0	sub	x0, x21, #0x8
000000000009bae4	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule7HitListEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000009bae8	stp	x21, xzr, [x21, #-0x8]
000000000009baec	str	xzr, [x21, #0x8]
000000000009baf0	ldursb	w8, [x21, #-0x9]
000000000009baf4	tbnz	w8, #0x1f, 0x9bb04
000000000009baf8	strb	wzr, [x19, #0x18]
000000000009bafc	strb	wzr, [x19, #0x2f]
000000000009bb00	b	0x9bb10
000000000009bb04	ldr	x8, [x19, #0x18]
000000000009bb08	strb	wzr, [x8]
000000000009bb0c	str	xzr, [x19, #0x20]
000000000009bb10	mov	x0, x20
000000000009bb14	ldp	x29, x30, [sp, #0x20]
000000000009bb18	ldp	x20, x19, [sp, #0x10]
000000000009bb1c	ldp	x22, x21, [sp], #0x30
000000000009bb20	ret
```

### `ChemCombi_Reactions::~ChemCombi_Reactions()`

- **符号原名**：`__ZN19ChemCombi_ReactionsD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000009b9bc	stp	x20, x19, [sp, #-0x20]!
000000000009b9c0	stp	x29, x30, [sp, #0x10]
000000000009b9c4	add	x29, sp, #0x10
000000000009b9c8	mov	x19, x0
000000000009b9cc	adrp	x8, 2339 ; 0x9be000
000000000009b9d0	add	x8, x8, #0x878
000000000009b9d4	str	x8, [x0], #0x48
000000000009b9d8	bl	__ZN14ccDivertOutputD1Ev
000000000009b9dc	add	x0, x19, #0x30
000000000009b9e0	ldr	x1, [x19, #0x38]
000000000009b9e4	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule7HitListEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000009b9e8	ldrsb	w8, [x19, #0x2f]
000000000009b9ec	tbz	w8, #0x1f, 0x9b9f8
000000000009b9f0	ldr	x0, [x19, #0x18]
000000000009b9f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009b9f8	mov	x0, x19
000000000009b9fc	ldp	x29, x30, [sp, #0x10]
000000000009ba00	ldp	x20, x19, [sp], #0x20
000000000009ba04	b	__ZN21ccChemCombi_ReactionsD2Ev
```

### `ChemCombi_Reactions::GetCurrentDatabaseTarget(unsigned int)`

- **符号原名**：`__ZN19ChemCombi_Reactions24GetCurrentDatabaseTargetEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000009cf5c	stp	x29, x30, [sp, #-0x10]!
000000000009cf60	mov	x29, sp
000000000009cf64	ldr	x0, [x0, #0x10]
000000000009cf68	mov	w2, #0x20
000000000009cf6c	mov	w3, #0x0
000000000009cf70	bl	__ZNK5MolDB6GetMolEiPP5ccErrb
000000000009cf74	cbz	x0, 0x9cf94
000000000009cf78	adrp	x1, 2342 ; 0x9c2000
000000000009cf7c	add	x1, x1, #0x98
000000000009cf80	adrp	x2, 2361 ; 0x9d5000
000000000009cf84	add	x2, x2, #0xc68
000000000009cf88	mov	x3, #0x0
000000000009cf8c	ldp	x29, x30, [sp], #0x10
000000000009cf90	b	0x889340 ; symbol stub for: ___dynamic_cast
000000000009cf94	ldp	x29, x30, [sp], #0x10
000000000009cf98	ret
```

### `ChemCombi_Reactions::~ChemCombi_Reactions()`

- **符号原名**：`__ZN19ChemCombi_ReactionsD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000009ba0c	stp	x29, x30, [sp, #-0x10]!
000000000009ba10	mov	x29, sp
000000000009ba14	bl	__ZN19ChemCombi_ReactionsD2Ev
000000000009ba18	ldp	x29, x30, [sp], #0x10
000000000009ba1c	b	0x889280 ; symbol stub for: __ZdlPv
```


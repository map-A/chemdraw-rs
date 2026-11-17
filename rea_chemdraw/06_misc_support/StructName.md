# 类反汇编规范：`StructName`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：42

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StructName::IsDefinedAtomNumberLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `StructName::Initialize(unsigned long const&, unsigned long const&, bool)` | 18 | Medium |
| `StructName::Instance()` | 51 | Complex |
| `StructName::Dispose()` | 12 | Medium |
| `StructName::~StructName()` | 1 | Trivial/Inline |
| `StructName::StructName(SNConfig const&)` | 1 | Trivial/Inline |
| `StructName::LoadCallbackMap()` | 586 | Complex |
| `StructName::LoadHeteroAtoms()` | 671 | Complex |
| `StructName::LoadHantzschWidmanTypes()` | 114 | Complex |
| `StructName::StructName(SNConfig const&)` | 170 | Complex |
| `StructName::GetTrivialNameGenerator(trivialNameType)` | 36 | Complex |
| `StructName::LoadTrivialNameSpecifications()` | 729 | Complex |
| `StructName::GetMultiplicityPrefixes() const` | 2 | Trivial/Inline |
| `StructName::GetErrorString(int)` | 96 | Complex |
| `StructName::LoadErrorCodes()` | 1992 | Complex |
| `StructName::GetHeteroAtomList() const` | 2 | Trivial/Inline |
| `StructName::GetHeteroAtomSet() const` | 2 | Trivial/Inline |
| `StructName::GetHantzschWidmanHeteroatomTypes() const` | 2 | Trivial/Inline |
| `StructName::GetHantzschWidmanClassATypes() const` | 2 | Trivial/Inline |
| `StructName::GetHantzschWidmanClassBTypes() const` | 2 | Trivial/Inline |
| `StructName::GetHantzschWidmanClassCTypes() const` | 2 | Trivial/Inline |
| `StructName::GetRingFusionParentStructureQueries()` | 16 | Medium |
| `StructName::LoadRingFusionParentStructures()` | 28 | Medium |
| `StructName::~StructName()` | 138 | Complex |
| `StructName::LoadAllConfigFiles()` | 40 | Complex |
| `StructName::LoadTrivialNameStringComparisons()` | 210 | Complex |
| `StructName::WriteAbasList(std::__1::basic_ofstream<char, std::__1::char_traits<char>>&, std::__1::vector<SNQueryGroupConfig*, std::__1::allocator<SNQueryGroupConfig*>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 44 | Complex |
| `StructName::WriteTrivialNameSpecifications(std::__1::basic_ofstream<char, std::__1::char_traits<char>>&) const` | 112 | Complex |
| `StructName::WriteTrivialNameStringComparisons(std::__1::basic_ofstream<char, std::__1::char_traits<char>>&) const` | 113 | Complex |
| `StructName::LoadAbasList(std::__1::vector<SNQueryGroupConfig*, std::__1::allocator<SNQueryGroupConfig*>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 229 | Complex |
| `StructName::GetQueryGroupConfig(char const*, molecularBaseType const&, char const*)` | 232 | Complex |
| `StructName::CheckFullNameMatches(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 87 | Complex |
| `StructName::CheckPartialNameMatches(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 122 | Complex |
| `StructName::ProcessMolecularQueryMods(ccMolecule*, char const*, SNQueryGroupConfigOpts&)` | 779 | Complex |
| `StructName::ParseModificationString(ccMolecule const*, char const*)` | 427 | Complex |
| `StructName::BuildGenericQueryAtom(ccMolecule*, int)` | 12 | Medium |
| `StructName::BuildChalcogenQueryAtom(ccMolecule*, int)` | 18 | Medium |
| `StructName::BuildHeavierChalcogenQueryAtom(ccMolecule*, int)` | 58 | Complex |
| `StructName::GetFunctionalGroupImpl(molecularBaseType)` | 42 | Complex |
| `StructName::OpenTextFileForReading(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 248 | Complex |
| `StructName::GetName(ccMolecule const&, int) const` | 21 | Medium |
| `StructName::GetNameWithNumbering(ccMolecule&, int) const` | 1376 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StructName::LoadErrorCodes()`

- **符号原名**：`__ZN10StructName14LoadErrorCodesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1992 行

```asm
00000000005558d4	sub	sp, sp, #0x50
00000000005558d8	stp	x22, x21, [sp, #0x20]
00000000005558dc	stp	x20, x19, [sp, #0x30]
00000000005558e0	stp	x29, x30, [sp, #0x40]
00000000005558e4	add	x29, sp, #0x40
00000000005558e8	ldr	x8, [x0, #0x278]
00000000005558ec	cbnz	x8, 0x5577e0
00000000005558f0	add	x19, x0, #0x268
00000000005558f4	mov	w8, #0x3e8
00000000005558f8	str	w8, [sp, #0xc]
00000000005558fc	add	x21, sp, #0xc
0000000000555900	str	x21, [sp, #0x18]
0000000000555904	adrp	x20, 1103 ; 0x9a4000
0000000000555908	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000055590c	add	x1, sp, #0xc
0000000000555910	add	x3, sp, #0x18
0000000000555914	add	x4, sp, #0x10
0000000000555918	mov	x0, x19
000000000055591c	mov	x2, x20
0000000000555920	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555924	add	x0, x0, #0x28
0000000000555928	adrp	x1, 985 ; 0x92e000
000000000055592c	add	x1, x1, #0x881 ; literal pool for: "Failed to formulate molecular base name"
0000000000555930	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555934	mov	w8, #0x3e9
0000000000555938	str	w8, [sp, #0xc]
000000000055593c	str	x21, [sp, #0x18]
0000000000555940	add	x1, sp, #0xc
0000000000555944	add	x3, sp, #0x18
0000000000555948	add	x4, sp, #0x10
000000000055594c	mov	x0, x19
0000000000555950	mov	x2, x20
0000000000555954	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555958	add	x0, x0, #0x28
000000000055595c	adrp	x1, 985 ; 0x92e000
0000000000555960	add	x1, x1, #0x8a9 ; literal pool for: "Failed getting bond order suffix"
0000000000555964	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555968	mov	w8, #0x3ea
000000000055596c	str	w8, [sp, #0xc]
0000000000555970	str	x21, [sp, #0x18]
0000000000555974	add	x1, sp, #0xc
0000000000555978	add	x3, sp, #0x18
000000000055597c	add	x4, sp, #0x10
0000000000555980	mov	x0, x19
0000000000555984	mov	x2, x20
0000000000555988	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000055598c	add	x0, x0, #0x28
0000000000555990	adrp	x1, 985 ; 0x92e000
0000000000555994	add	x1, x1, #0x8ca ; literal pool for: "Unable to name fragments made up only of halogens; failed"
0000000000555998	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000055599c	mov	w8, #0x3eb
00000000005559a0	str	w8, [sp, #0xc]
00000000005559a4	str	x21, [sp, #0x18]
00000000005559a8	add	x1, sp, #0xc
00000000005559ac	add	x3, sp, #0x18
00000000005559b0	add	x4, sp, #0x10
00000000005559b4	mov	x0, x19
00000000005559b8	mov	x2, x20
00000000005559bc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000005559c0	add	x0, x0, #0x28
00000000005559c4	adrp	x1, 985 ; 0x92e000
00000000005559c8	add	x1, x1, #0x904 ; literal pool for: "Cannot get multiplicative prefixes for numbers less than zero"
00000000005559cc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000005559d0	mov	w8, #0x3ec
00000000005559d4	str	w8, [sp, #0xc]
00000000005559d8	str	x21, [sp, #0x18]
00000000005559dc	add	x1, sp, #0xc
00000000005559e0	add	x3, sp, #0x18
00000000005559e4	add	x4, sp, #0x10
00000000005559e8	mov	x0, x19
00000000005559ec	mov	x2, x20
00000000005559f0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000005559f4	add	x0, x0, #0x28
00000000005559f8	adrp	x1, 985 ; 0x92e000
00000000005559fc	add	x1, x1, #0x942 ; literal pool for: "Failed to map a multiplicative prefix for a number between zero and ten"
0000000000555a00	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555a04	mov	w8, #0x3ed
0000000000555a08	str	w8, [sp, #0xc]
0000000000555a0c	str	x21, [sp, #0x18]
0000000000555a10	add	x1, sp, #0xc
0000000000555a14	add	x3, sp, #0x18
0000000000555a18	add	x4, sp, #0x10
0000000000555a1c	mov	x0, x19
0000000000555a20	mov	x2, x20
0000000000555a24	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555a28	add	x0, x0, #0x28
0000000000555a2c	adrp	x1, 985 ; 0x92e000
0000000000555a30	add	x1, x1, #0x98a ; literal pool for: "Cannot form multiplicative prefixes for numbers greater than 9999"
0000000000555a34	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555a38	mov	w8, #0x3ee
0000000000555a3c	str	w8, [sp, #0xc]
0000000000555a40	str	x21, [sp, #0x18]
0000000000555a44	add	x1, sp, #0xc
0000000000555a48	add	x3, sp, #0x18
0000000000555a4c	add	x4, sp, #0x10
0000000000555a50	mov	x0, x19
0000000000555a54	mov	x2, x20
0000000000555a58	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555a5c	add	x0, x0, #0x28
0000000000555a60	adrp	x1, 985 ; 0x92e000
0000000000555a64	add	x1, x1, #0x9cc ; literal pool for: "Failed to get a multiplicative prefix for the remainder of a div operation"
0000000000555a68	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555a6c	mov	w8, #0x3ef
0000000000555a70	str	w8, [sp, #0xc]
0000000000555a74	str	x21, [sp, #0x18]
0000000000555a78	add	x1, sp, #0xc
0000000000555a7c	add	x3, sp, #0x18
0000000000555a80	add	x4, sp, #0x10
0000000000555a84	mov	x0, x19
0000000000555a88	mov	x2, x20
0000000000555a8c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555a90	add	x0, x0, #0x28
0000000000555a94	adrp	x1, 985 ; 0x92e000
0000000000555a98	add	x1, x1, #0xa17 ; literal pool for: "Failed to get a multiplicative prefix for the denominator used in a div operation"
0000000000555a9c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555aa0	mov	w8, #0x3f0
0000000000555aa4	str	w8, [sp, #0xc]
0000000000555aa8	str	x21, [sp, #0x18]
0000000000555aac	add	x1, sp, #0xc
0000000000555ab0	add	x3, sp, #0x18
0000000000555ab4	add	x4, sp, #0x10
0000000000555ab8	mov	x0, x19
0000000000555abc	mov	x2, x20
0000000000555ac0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555ac4	add	x0, x0, #0x28
0000000000555ac8	adrp	x1, 985 ; 0x92e000
0000000000555acc	add	x1, x1, #0xa69 ; literal pool for: "Stoichiometry is not yet supported; failed"
0000000000555ad0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555ad4	mov	w8, #0x3f1
0000000000555ad8	str	w8, [sp, #0xc]
0000000000555adc	str	x21, [sp, #0x18]
0000000000555ae0	add	x1, sp, #0xc
0000000000555ae4	add	x3, sp, #0x18
0000000000555ae8	add	x4, sp, #0x10
0000000000555aec	mov	x0, x19
0000000000555af0	mov	x2, x20
0000000000555af4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555af8	add	x0, x0, #0x28
0000000000555afc	adrp	x1, 985 ; 0x92e000
0000000000555b00	add	x1, x1, #0xa94 ; literal pool for: "Molecule properties are not yet supported; failed"
0000000000555b04	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555b08	mov	w8, #0x3f2
0000000000555b0c	str	w8, [sp, #0xc]
0000000000555b10	str	x21, [sp, #0x18]
0000000000555b14	add	x1, sp, #0xc
0000000000555b18	add	x3, sp, #0x18
0000000000555b1c	add	x4, sp, #0x10
0000000000555b20	mov	x0, x19
0000000000555b24	mov	x2, x20
0000000000555b28	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555b2c	add	x0, x0, #0x28
0000000000555b30	adrp	x1, 985 ; 0x92e000
0000000000555b34	add	x1, x1, #0xac6 ; literal pool for: "Unsupported stoichiometry; failed"
0000000000555b38	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555b3c	mov	w8, #0x3f3
0000000000555b40	str	w8, [sp, #0xc]
0000000000555b44	str	x21, [sp, #0x18]
0000000000555b48	add	x1, sp, #0xc
0000000000555b4c	add	x3, sp, #0x18
0000000000555b50	add	x4, sp, #0x10
0000000000555b54	mov	x0, x19
0000000000555b58	mov	x2, x20
0000000000555b5c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555b60	add	x0, x0, #0x28
0000000000555b64	adrp	x1, 985 ; 0x92e000
0000000000555b68	add	x1, x1, #0xae8 ; literal pool for: "Detected an unsupported atom type; molecule too large or complex"
0000000000555b6c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555b70	mov	w8, #0x3f4
0000000000555b74	str	w8, [sp, #0xc]
0000000000555b78	str	x21, [sp, #0x18]
0000000000555b7c	add	x1, sp, #0xc
0000000000555b80	add	x3, sp, #0x18
0000000000555b84	add	x4, sp, #0x10
0000000000555b88	mov	x0, x19
0000000000555b8c	mov	x2, x20
0000000000555b90	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555b94	add	x0, x0, #0x28
0000000000555b98	adrp	x1, 985 ; 0x92e000
0000000000555b9c	add	x1, x1, #0xb29 ; literal pool for: "Unable to name ring assemblies of components with special locants; failed"
0000000000555ba0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555ba4	mov	w8, #0x3f5
0000000000555ba8	str	w8, [sp, #0xc]
0000000000555bac	str	x21, [sp, #0x18]
0000000000555bb0	add	x1, sp, #0xc
0000000000555bb4	add	x3, sp, #0x18
0000000000555bb8	add	x4, sp, #0x10
0000000000555bbc	mov	x0, x19
0000000000555bc0	mov	x2, x20
0000000000555bc4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555bc8	add	x0, x0, #0x28
0000000000555bcc	adrp	x1, 985 ; 0x92e000
0000000000555bd0	add	x1, x1, #0xb73 ; literal pool for: "Unsupported charge; failed"
0000000000555bd4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555bd8	mov	w8, #0x3f6
0000000000555bdc	str	w8, [sp, #0xc]
0000000000555be0	str	x21, [sp, #0x18]
0000000000555be4	add	x1, sp, #0xc
0000000000555be8	add	x3, sp, #0x18
0000000000555bec	add	x4, sp, #0x10
0000000000555bf0	mov	x0, x19
0000000000555bf4	mov	x2, x20
0000000000555bf8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555bfc	add	x0, x0, #0x28
0000000000555c00	adrp	x1, 985 ; 0x92e000
0000000000555c04	add	x1, x1, #0xb8e ; literal pool for: "Unable to formulate suffix for substituent name"
0000000000555c08	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555c0c	mov	w8, #0x3f7
0000000000555c10	str	w8, [sp, #0xc]
0000000000555c14	str	x21, [sp, #0x18]
0000000000555c18	add	x1, sp, #0xc
0000000000555c1c	add	x3, sp, #0x18
0000000000555c20	add	x4, sp, #0x10
0000000000555c24	mov	x0, x19
0000000000555c28	mov	x2, x20
0000000000555c2c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555c30	add	x0, x0, #0x28
0000000000555c34	adrp	x1, 985 ; 0x92e000
0000000000555c38	add	x1, x1, #0xbbe ; literal pool for: "Cannot find base ring set for a ring assembly; failed"
0000000000555c3c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555c40	mov	w8, #0x3f8
0000000000555c44	str	w8, [sp, #0xc]
0000000000555c48	str	x21, [sp, #0x18]
0000000000555c4c	add	x1, sp, #0xc
0000000000555c50	add	x3, sp, #0x18
0000000000555c54	add	x4, sp, #0x10
0000000000555c58	mov	x0, x19
0000000000555c5c	mov	x2, x20
0000000000555c60	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555c64	add	x0, x0, #0x28
0000000000555c68	adrp	x1, 985 ; 0x92e000
0000000000555c6c	add	x1, x1, #0xbf4 ; literal pool for: "Failed to name halogen substituent"
0000000000555c70	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555c74	mov	w8, #0x3f9
0000000000555c78	str	w8, [sp, #0xc]
0000000000555c7c	str	x21, [sp, #0x18]
0000000000555c80	add	x1, sp, #0xc
0000000000555c84	add	x3, sp, #0x18
0000000000555c88	add	x4, sp, #0x10
0000000000555c8c	mov	x0, x19
0000000000555c90	mov	x2, x20
0000000000555c94	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000555c98	add	x0, x0, #0x28
0000000000555c9c	adrp	x1, 985 ; 0x92e000
0000000000555ca0	add	x1, x1, #0xc17 ; literal pool for: "Unable to name porphyrins fused to other rings; failed"
0000000000555ca4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000555ca8	mov	w8, #0x3fa
0000000000555cac	str	w8, [sp, #0xc]
0000000000555cb0	str	x21, [sp, #0x18]
0000000000555cb4	add	x1, sp, #0xc
0000000000555cb8	add	x3, sp, #0x18
; ... (truncated 1742 instructions)
```

### `StructName::GetNameWithNumbering(ccMolecule&, int) const`

- **符号原名**：`__ZNK10StructName20GetNameWithNumberingER10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1376 行

```asm
000000000055a7e4	stp	x28, x27, [sp, #-0x60]!
000000000055a7e8	stp	x26, x25, [sp, #0x10]
000000000055a7ec	stp	x24, x23, [sp, #0x20]
000000000055a7f0	stp	x22, x21, [sp, #0x30]
000000000055a7f4	stp	x20, x19, [sp, #0x40]
000000000055a7f8	stp	x29, x30, [sp, #0x50]
000000000055a7fc	add	x29, sp, #0x50
000000000055a800	mov	w9, #0x1de0
000000000055a804	adrp	x16, 1098 ; 0x9a4000
000000000055a808	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000055a80c	blr	x16
000000000055a810	sub	sp, sp, #0x1, lsl #12
000000000055a814	sub	sp, sp, #0xde0
000000000055a818	mov	x20, x1
000000000055a81c	mov	x22, x8
000000000055a820	bl	__ZN10StructName8InstanceEv
000000000055a824	cbz	x0, 0x55bb44
000000000055a828	mov	x21, x0
000000000055a82c	add	x0, sp, #0x1, lsl #12
000000000055a830	add	x0, x0, #0xcc0
000000000055a834	mov	x1, x20
000000000055a838	bl	__ZN10ccMoleculeC1ERKS_
000000000055a83c	ldr	x8, [x20]
000000000055a840	ldr	x8, [x8, #0x130]
000000000055a844	mov	x0, x20
000000000055a848	blr	x8
000000000055a84c	sxtw	x1, w0
000000000055a850	add	x0, sp, #0x1, lsl #12
000000000055a854	add	x0, x0, #0xca8
000000000055a858	bl	__ZNSt3__16vectorImNS_9allocatorImEEEC2Em
000000000055a85c	ldr	x9, [sp, #0x1cb0]
000000000055a860	ldr	x8, [sp, #0x1ca8]
000000000055a864	subs	x10, x9, x8
000000000055a868	b.eq	0x55a88c
000000000055a86c	mov	x9, #0x0
000000000055a870	asr	x10, x10, #3
000000000055a874	cmp	x10, #0x1
000000000055a878	csinc	x10, x10, xzr, hi
000000000055a87c	str	x9, [x8, x9, lsl #3]
000000000055a880	add	x9, x9, #0x1
000000000055a884	cmp	x10, x9
000000000055a888	b.ne	0x55a87c
000000000055a88c	add	x0, sp, #0x1, lsl #12
000000000055a890	add	x0, x0, #0xca0
000000000055a894	bl	__ZN20ccPushNonInteractiveC2Ev
000000000055a898	ldr	w8, [x21, #0x348]
000000000055a89c	cmp	w8, #0x0
000000000055a8a0	b.gt	0x55a8ac
000000000055a8a4	bl	__Z6ccGlobv
000000000055a8a8	ldr	w8, [x0, #0x2e0]
000000000055a8ac	add	x0, sp, #0x1, lsl #12
000000000055a8b0	add	x0, x0, #0xc60
000000000055a8b4	mov	x1, x8
000000000055a8b8	mov	w2, #0x0
000000000055a8bc	bl	__ZN9csTimeoutC2Eib
000000000055a8c0	str	xzr, [sp, #0x1c50]
000000000055a8c4	str	xzr, [sp, #0x1c48]
000000000055a8c8	add	x8, sp, #0xc59
000000000055a8cc	strb	wzr, [x8, #0xfff]
000000000055a8d0	add	x0, sp, #0x1, lsl #12
000000000055a8d4	add	x0, x0, #0xc48
000000000055a8d8	add	x1, sp, #0x1, lsl #12
000000000055a8dc	add	x1, x1, #0xcc0
000000000055a8e0	add	x2, sp, #0x1, lsl #12
000000000055a8e4	add	x2, x2, #0xc60
000000000055a8e8	mov	w3, #0x0
000000000055a8ec	bl	__ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_P14csTimeout_Baseb
000000000055a8f0	add	x0, sp, #0x1, lsl #12
000000000055a8f4	add	x0, x0, #0xcc0
000000000055a8f8	bl	__Z18CheckValidElementsR10ccMolecule
000000000055a8fc	add	x0, sp, #0x1, lsl #12
000000000055a900	add	x0, x0, #0xcc0
000000000055a904	mov	w1, #0x0
000000000055a908	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000055a90c	mov	x21, x0
000000000055a910	ldr	w0, [x0, #0x36c]
000000000055a914	tbz	w0, #0x1f, 0x55a924
000000000055a918	add	x0, x21, #0x318
000000000055a91c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000055a920	str	w0, [x21, #0x36c]
000000000055a924	cmp	w0, #0x15
000000000055a928	b.lt	0x55a934
000000000055a92c	mov	w0, #0x4ba
000000000055a930	bl	__Z16ThrowSNExceptioni
000000000055a934	bl	__Z6ccGlobv
000000000055a938	ldrb	w19, [x0, #0x2ec]
000000000055a93c	bl	__Z6ccGlobv
000000000055a940	mov	w8, #0x1
000000000055a944	strb	w8, [x0, #0x2ec]
000000000055a948	adrp	x2, 1179 ; 0x9f5000
000000000055a94c	add	x2, x2, #0xca0
000000000055a950	add	x0, sp, #0x1, lsl #12
000000000055a954	add	x0, x0, #0xa68
000000000055a958	add	x1, sp, #0x1, lsl #12
000000000055a95c	add	x1, x1, #0xcc0
000000000055a960	mov	w3, #0x0
000000000055a964	bl	__ZN19ccNormalizationInfoC1ER10ccMoleculeRK5ccSett
000000000055a968	str	x22, [sp, #0x8]
000000000055a96c	add	x0, sp, #0x1, lsl #12
000000000055a970	add	x0, x0, #0xa68
000000000055a974	mov	w1, #0x2d
000000000055a978	bl	__ZN19ccNormalizationInfo11DisableRuleE19ccNormalizationRule
000000000055a97c	add	x0, sp, #0x1, lsl #12
000000000055a980	add	x0, x0, #0xa68
000000000055a984	mov	w1, #0x2a
000000000055a988	bl	__ZN19ccNormalizationInfo11DisableRuleE19ccNormalizationRule
000000000055a98c	add	x0, sp, #0x1, lsl #12
000000000055a990	add	x0, x0, #0xa68
000000000055a994	mov	w1, #0x3e
000000000055a998	bl	__ZN19ccNormalizationInfo11DisableRuleE19ccNormalizationRule
000000000055a99c	add	x0, sp, #0x1, lsl #12
000000000055a9a0	add	x0, x0, #0xa68
000000000055a9a4	mov	w1, #0x3f
000000000055a9a8	bl	__ZN19ccNormalizationInfo10EnableRuleE19ccNormalizationRule
000000000055a9ac	add	x0, sp, #0x1, lsl #12
000000000055a9b0	add	x0, x0, #0xcc0
000000000055a9b4	bl	__ZNK10ccMolecule17GetTotalAtomCountEv
000000000055a9b8	cmp	w0, #0x3e9
000000000055a9bc	b.lt	0x55a9d0
000000000055a9c0	add	x0, sp, #0x1, lsl #12
000000000055a9c4	add	x0, x0, #0xa68
000000000055a9c8	mov	w1, #0x4
000000000055a9cc	bl	__ZN19ccNormalizationInfo11DisableRuleE19ccNormalizationRule
000000000055a9d0	add	x0, sp, #0x1, lsl #12
000000000055a9d4	add	x0, x0, #0xa68
000000000055a9d8	mov	x1, #0x0
000000000055a9dc	bl	__Z11ccNormalizeR19ccNormalizationInfoPP5ccErr
000000000055a9e0	ldr	x8, [sp, #0x1a78]
000000000055a9e4	ldr	x9, [sp, #0x1a70]
000000000055a9e8	sub	x8, x8, x9
000000000055a9ec	lsr	x9, x8, #2
000000000055a9f0	cmp	w9, #0x1
000000000055a9f4	b.lt	0x55aa2c
000000000055a9f8	ubfx	x8, x8, #2, #32
000000000055a9fc	add	x21, x8, #0x1
000000000055aa00	sub	w1, w21, #0x2
000000000055aa04	ldr	x8, [sp, #0x1a70]
000000000055aa08	ldr	w8, [x8, w1, uxtw #2]
000000000055aa0c	cmn	w8, #0x1
000000000055aa10	b.ne	0x55aa20
000000000055aa14	add	x0, sp, #0x1, lsl #12
000000000055aa18	add	x0, x0, #0xca8
000000000055aa1c	bl	__ZN12_GLOBAL__N_114MappingHandler10RemoveAtomEm
000000000055aa20	sub	x21, x21, #0x1
000000000055aa24	cmp	x21, #0x1
000000000055aa28	b.hi	0x55aa00
000000000055aa2c	ldr	x0, [sp, #0x1d08]
000000000055aa30	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
000000000055aa34	cbnz	w19, 0x55aa40
000000000055aa38	bl	__Z6ccGlobv
000000000055aa3c	strb	wzr, [x0, #0x2ec]
000000000055aa40	add	x0, sp, #0x1, lsl #12
000000000055aa44	add	x0, x0, #0xcc0
000000000055aa48	bl	__Z18CheckValidElementsR10ccMolecule
000000000055aa4c	str	wzr, [sp, #0x1a64]
000000000055aa50	ldr	x9, [sp, #0x1da8]
000000000055aa54	ldr	x8, [sp, #0x1da0]
000000000055aa58	sub	x9, x9, x8
000000000055aa5c	lsr	x9, x9, #3
000000000055aa60	cmp	w9, #0x1
000000000055aa64	b.lt	0x55b1dc
000000000055aa68	mov	w9, #0x0
000000000055aa6c	mov	w24, #0x1
000000000055aa70	mov	x28, #0x100
000000000055aa74	movk	x28, #0x1, lsl #16
000000000055aa78	movk	x28, #0x4, lsl #32
000000000055aa7c	movk	x28, #0x10, lsl #48
000000000055aa80	ldr	x8, [x8, w9, sxtw #3]
000000000055aa84	ldr	w21, [x8, #0x14]
000000000055aa88	bl	__Z11csGetPTablev
000000000055aa8c	cmp	w21, #0x33
000000000055aa90	lsl	x8, x24, x21
000000000055aa94	mov	x9, #0x8080
000000000055aa98	movk	x9, #0x2, lsl #32
000000000055aa9c	movk	x9, #0x8, lsl #48
000000000055aaa0	and	x8, x8, x9
000000000055aaa4	ccmp	x8, #0x0, #0x4, ls
000000000055aaa8	b.eq	0x55ab44
000000000055aaac	add	x0, sp, #0x1, lsl #12
000000000055aab0	add	x0, x0, #0xcc0
000000000055aab4	add	x1, sp, #0x1, lsl #12
000000000055aab8	add	x1, x1, #0xa64
000000000055aabc	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000055aac0	cmp	w0, #0x1
000000000055aac4	b.ne	0x55ab78
000000000055aac8	str	wzr, [sp, #0xd38]
000000000055aacc	add	x0, sp, #0x1, lsl #12
000000000055aad0	add	x0, x0, #0xcc0
000000000055aad4	add	x1, sp, #0x1, lsl #12
000000000055aad8	add	x1, x1, #0xa64
000000000055aadc	add	x2, sp, #0xd38
000000000055aae0	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
000000000055aae4	ldr	x8, [sp, #0x1db8]
000000000055aae8	ldr	x8, [x8, w0, sxtw #3]
000000000055aaec	ldr	w8, [x8, #0x1c]
000000000055aaf0	cmp	w8, #0x3
000000000055aaf4	b.ne	0x55ab78
000000000055aaf8	str	wzr, [sp, #0xd38]
000000000055aafc	add	x0, sp, #0x1, lsl #12
000000000055ab00	add	x0, x0, #0xcc0
000000000055ab04	add	x1, sp, #0x1, lsl #12
000000000055ab08	add	x1, x1, #0xa64
000000000055ab0c	add	x2, sp, #0xd38
000000000055ab10	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000055ab14	mov	x22, x0
000000000055ab18	ldr	x8, [sp, #0x1da0]
000000000055ab1c	ldr	x8, [x8, w0, sxtw #3]
000000000055ab20	ldr	w26, [x8, #0x14]
000000000055ab24	cmp	w21, #0x7
000000000055ab28	b.ne	0x55afec
000000000055ab2c	bl	__Z11csGetPTablev
000000000055ab30	cmp	w26, #0xa
000000000055ab34	b.gt	0x55afb4
000000000055ab38	sub	w8, w26, #0x3
000000000055ab3c	cmp	w8, #0x2
000000000055ab40	b	0x55afe4
000000000055ab44	cmp	w21, #0x53
000000000055ab48	b.eq	0x55aaac
000000000055ab4c	bl	__Z11csGetPTablev
000000000055ab50	cmp	w21, #0x31
000000000055ab54	lsl	x8, x24, x21
000000000055ab58	mov	x9, #0x2020
000000000055ab5c	movk	x9, #0x8000, lsl #16
000000000055ab60	movk	x9, #0x2, lsl #48
000000000055ab64	and	x8, x8, x9
000000000055ab68	ccmp	x8, #0x0, #0x4, ls
000000000055ab6c	b.ne	0x55aaac
000000000055ab70	cmp	w21, #0x51
000000000055ab74	b.eq	0x55aaac
000000000055ab78	bl	__Z11csGetPTablev
000000000055ab7c	cmp	w21, #0xa
000000000055ab80	b.gt	0x55ab94
000000000055ab84	sub	w8, w21, #0x3
000000000055ab88	cmp	w8, #0x2
000000000055ab8c	b.lo	0x55abc0
000000000055ab90	b	0x55abe4
000000000055ab94	sub	w8, w21, #0x13
000000000055ab98	sub	w9, w21, #0x25
000000000055ab9c	cmp	w9, #0xf
000000000055aba0	ccmp	w21, #0xe, #0x0, hs
000000000055aba4	ccmp	w8, #0xe, #0x0, hs
000000000055aba8	b.lo	0x55abc0
000000000055abac	sub	w8, w21, #0x37
000000000055abb0	cmp	w8, #0x1e
000000000055abb4	mov	w8, #0x56
000000000055abb8	ccmp	w21, w8, #0x2, hs
000000000055abbc	b.ls	0x55abe4
000000000055abc0	sub	w8, w21, #0x20
000000000055abc4	cmp	w8, #0x34
000000000055abc8	lsl	x8, x24, x8
; ... (truncated 1126 instructions)
```

### `StructName::ProcessMolecularQueryMods(ccMolecule*, char const*, SNQueryGroupConfigOpts&)`

- **符号原名**：`__ZN10StructName25ProcessMolecularQueryModsEP10ccMoleculePKcR22SNQueryGroupConfigOpts`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：779 行

```asm
0000000000558d90	sub	sp, sp, #0x150
0000000000558d94	stp	x28, x27, [sp, #0xf0]
0000000000558d98	stp	x26, x25, [sp, #0x100]
0000000000558d9c	stp	x24, x23, [sp, #0x110]
0000000000558da0	stp	x22, x21, [sp, #0x120]
0000000000558da4	stp	x20, x19, [sp, #0x130]
0000000000558da8	stp	x29, x30, [sp, #0x140]
0000000000558dac	add	x29, sp, #0x140
0000000000558db0	mov	x20, x3
0000000000558db4	mov	x19, x1
0000000000558db8	mov	x21, x0
0000000000558dbc	add	x8, sp, #0xa0
0000000000558dc0	bl	__ZN10StructName23ParseModificationStringEPK10ccMoleculePKc
0000000000558dc4	adrp	x1, 957 ; 0x915000
0000000000558dc8	add	x1, x1, #0x4ad ; literal pool for: "a"
0000000000558dcc	sub	x22, x29, #0x78
0000000000558dd0	sub	x0, x29, #0x78
0000000000558dd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000558dd8	str	x22, [sp, #0x70]
0000000000558ddc	adrp	x2, 1100 ; 0x9a4000
0000000000558de0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000558de4	add	x0, sp, #0xa0
0000000000558de8	sub	x1, x29, #0x78
0000000000558dec	add	x3, sp, #0x70
0000000000558df0	sub	x4, x29, #0x80
0000000000558df4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_8multimapIiS7_NS_4lessIiEENS5_INS_4pairIKiS7_EEEEEEEENS_19__map_value_compareIS7_SG_NS9_IS7_EELb1EEENS5_ISG_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSQ_IJEEEEEENSB_INS_15__tree_iteratorISG_PNS_11__tree_nodeISG_PvEElEEbEERKT_DpOT0_
0000000000558df8	add	x1, x0, #0x38
0000000000558dfc	add	x0, sp, #0x88
0000000000558e00	bl	__ZNSt3__18multimapIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIiEENS4_INS_4pairIKiS6_EEEEEC2B8ue170006ERKSD_
0000000000558e04	ldursb	w8, [x29, #-0x61]
0000000000558e08	tbz	w8, #0x1f, 0x558e14
0000000000558e0c	ldur	x0, [x29, #-0x78]
0000000000558e10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558e14	adrp	x1, 957 ; 0x915000
0000000000558e18	add	x1, x1, #0x4af ; literal pool for: "b"
0000000000558e1c	sub	x22, x29, #0x78
0000000000558e20	sub	x0, x29, #0x78
0000000000558e24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000558e28	stur	x22, [x29, #-0x80]
0000000000558e2c	adrp	x2, 1100 ; 0x9a4000
0000000000558e30	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000558e34	add	x0, sp, #0xa0
0000000000558e38	sub	x1, x29, #0x78
0000000000558e3c	sub	x3, x29, #0x80
0000000000558e40	sub	x4, x29, #0x88
0000000000558e44	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_8multimapIiS7_NS_4lessIiEENS5_INS_4pairIKiS7_EEEEEEEENS_19__map_value_compareIS7_SG_NS9_IS7_EELb1EEENS5_ISG_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSQ_IJEEEEEENSB_INS_15__tree_iteratorISG_PNS_11__tree_nodeISG_PvEElEEbEERKT_DpOT0_
0000000000558e48	add	x1, x0, #0x38
0000000000558e4c	add	x0, sp, #0x70
0000000000558e50	bl	__ZNSt3__18multimapIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIiEENS4_INS_4pairIKiS6_EEEEEC2B8ue170006ERKSD_
0000000000558e54	ldursb	w8, [x29, #-0x61]
0000000000558e58	tbz	w8, #0x1f, 0x558e64
0000000000558e5c	ldur	x0, [x29, #-0x78]
0000000000558e60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558e64	ldr	x22, [sp, #0x88]
0000000000558e68	add	x8, sp, #0x88
0000000000558e6c	add	x26, x8, #0x8
0000000000558e70	cmp	x22, x26
0000000000558e74	b.eq	0x559770
0000000000558e78	add	x9, x21, #0x2c8
0000000000558e7c	add	x8, x20, #0x8
0000000000558e80	stp	x9, x8, [sp, #0x8]
0000000000558e84	add	x9, x20, #0x270
0000000000558e88	add	x10, x20, #0x168
0000000000558e8c	add	x21, x20, #0x218
0000000000558e90	add	x25, x20, #0x480
0000000000558e94	add	x11, x20, #0x3d0
0000000000558e98	add	x8, x20, #0x320
0000000000558e9c	stp	x11, x8, [sp, #0x50]
0000000000558ea0	add	x8, x20, #0x378
0000000000558ea4	stp	x9, x8, [sp, #0x28]
0000000000558ea8	add	x9, x20, #0x60
0000000000558eac	add	x8, x20, #0x110
0000000000558eb0	stp	x10, x8, [sp, #0x40]
0000000000558eb4	add	x8, x20, #0x428
0000000000558eb8	stp	x9, x8, [sp, #0x18]
0000000000558ebc	add	x9, x20, #0x2c8
0000000000558ec0	add	x8, x20, #0x1c0
0000000000558ec4	stp	x8, x9, [sp, #0x60]
0000000000558ec8	add	x24, x20, #0xb8
0000000000558ecc	add	x8, x20, #0x530
0000000000558ed0	str	x8, [sp, #0x38]
0000000000558ed4	adrp	x23, 1040 ; 0x968000
0000000000558ed8	add	x23, x23, #0x4b0
0000000000558edc	add	x28, x22, #0x28
0000000000558ee0	ldrsb	w9, [x22, #0x3f]
0000000000558ee4	and	w8, w9, #0xff
0000000000558ee8	tbnz	w9, #0x1f, 0x558f30
0000000000558eec	sub	w9, w8, #0x8
0000000000558ef0	cmp	w9, #0xd
0000000000558ef4	b.hi	0x559464
0000000000558ef8	adr	x11, #20
0000000000558efc	ldrh	w10, [x23, x9, lsl #1]
0000000000558f00	add	x11, x11, x10, lsl #2
0000000000558f04	mov	x10, x28
0000000000558f08	br	x11
0000000000558f0c	ldr	x8, [x28]
0000000000558f10	mov	x0, x24
0000000000558f14	mov	x9, #0x6e65
0000000000558f18	movk	x9, #0x7064, lsl #16
0000000000558f1c	movk	x9, #0x696f, lsl #32
0000000000558f20	movk	x9, #0x746e, lsl #48
0000000000558f24	cmp	x8, x9
0000000000558f28	b.ne	0x559464
0000000000558f2c	b	0x559574
0000000000558f30	ldr	x9, [x22, #0x30]
0000000000558f34	cmp	x9, #0x9
0000000000558f38	b.ne	0x558f6c
0000000000558f3c	ldr	x10, [x28]
0000000000558f40	ldr	x11, [x10]
0000000000558f44	mov	x12, #0x7566
0000000000558f48	movk	x12, #0x6c6c, lsl #16
0000000000558f4c	movk	x12, #0x614d, lsl #32
0000000000558f50	movk	x12, #0x6374, lsl #48
0000000000558f54	eor	x11, x11, x12
0000000000558f58	ldrb	w10, [x10, #0x8]
0000000000558f5c	mov	w12, #0x68
0000000000558f60	eor	x10, x10, x12
0000000000558f64	orr	x10, x11, x10
0000000000558f68	cbz	x10, 0x559294
0000000000558f6c	cmp	x9, #0xe
0000000000558f70	b.ne	0x558fb4
0000000000558f74	ldr	x9, [x28]
0000000000558f78	ldr	x10, [x9]
0000000000558f7c	mov	x11, #0x7566
0000000000558f80	movk	x11, #0x636e, lsl #16
0000000000558f84	movk	x11, #0x6974, lsl #32
0000000000558f88	movk	x11, #0x6e6f, lsl #48
0000000000558f8c	eor	x10, x10, x11
0000000000558f90	ldur	x9, [x9, #0x6]
0000000000558f94	mov	x11, #0x6e6f
0000000000558f98	movk	x11, #0x6c61, lsl #16
0000000000558f9c	movk	x11, #0x6f52, lsl #32
0000000000558fa0	movk	x11, #0x746f, lsl #48
0000000000558fa4	eor	x9, x9, x11
0000000000558fa8	orr	x9, x10, x9
0000000000558fac	cbz	x9, 0x559288
0000000000558fb0	ldr	x9, [x22, #0x30]
0000000000558fb4	cmp	x9, #0x8
0000000000558fb8	b.ne	0x558fe4
0000000000558fbc	ldr	x9, [x28]
0000000000558fc0	ldr	x9, [x9]
0000000000558fc4	mov	x0, x24
0000000000558fc8	mov	x10, #0x6e65
0000000000558fcc	movk	x10, #0x7064, lsl #16
0000000000558fd0	movk	x10, #0x696f, lsl #32
0000000000558fd4	movk	x10, #0x746e, lsl #48
0000000000558fd8	cmp	x9, x10
0000000000558fdc	b.eq	0x559574
0000000000558fe0	ldr	x9, [x22, #0x30]
0000000000558fe4	cmp	x9, #0x9
0000000000558fe8	b.ne	0x559024
0000000000558fec	ldr	x9, [x28]
0000000000558ff0	ldr	x10, [x9]
0000000000558ff4	mov	x11, #0x6521
0000000000558ff8	movk	x11, #0x646e, lsl #16
0000000000558ffc	movk	x11, #0x6f70, lsl #32
0000000000559000	movk	x11, #0x6e69, lsl #48
0000000000559004	eor	x10, x10, x11
0000000000559008	ldrb	w9, [x9, #0x8]
000000000055900c	mov	w11, #0x74
0000000000559010	eor	x9, x9, x11
0000000000559014	ldr	x0, [sp, #0x60]
0000000000559018	orr	x9, x10, x9
000000000055901c	cbz	x9, 0x559574
0000000000559020	ldr	x9, [x22, #0x30]
0000000000559024	cmp	x9, #0xb
0000000000559028	b.ne	0x5590bc
000000000055902c	ldr	x9, [x28]
0000000000559030	ldr	x10, [x9]
0000000000559034	mov	x11, #0x7221
0000000000559038	movk	x11, #0x6e69, lsl #16
000000000055903c	movk	x11, #0x4d67, lsl #32
0000000000559040	movk	x11, #0x6d65, lsl #48
0000000000559044	eor	x10, x10, x11
0000000000559048	ldur	x9, [x9, #0x3]
000000000055904c	mov	x11, #0x676e
0000000000559050	movk	x11, #0x654d, lsl #16
0000000000559054	movk	x11, #0x626d, lsl #32
0000000000559058	movk	x11, #0x7265, lsl #48
000000000055905c	eor	x9, x9, x11
0000000000559060	ldr	x0, [sp, #0x68]
0000000000559064	orr	x9, x10, x9
0000000000559068	cbz	x9, 0x559574
000000000055906c	ldr	x9, [x22, #0x30]
0000000000559070	cmp	x9, #0xb
0000000000559074	b.ne	0x5590bc
0000000000559078	ldr	x10, [x28]
000000000055907c	ldr	x11, [x10]
0000000000559080	mov	x12, #0x6621
0000000000559084	movk	x12, #0x7375, lsl #16
0000000000559088	movk	x12, #0x6f69, lsl #32
000000000055908c	movk	x12, #0x416e, lsl #48
0000000000559090	eor	x11, x11, x12
0000000000559094	ldur	x10, [x10, #0x3]
0000000000559098	mov	x12, #0x6973
000000000055909c	movk	x12, #0x6e6f, lsl #16
00000000005590a0	movk	x12, #0x7441, lsl #32
00000000005590a4	movk	x12, #0x6d6f, lsl #48
00000000005590a8	eor	x10, x10, x12
00000000005590ac	ldr	x0, [sp, #0x20]
00000000005590b0	orr	x10, x11, x10
00000000005590b4	cbz	x10, 0x559574
00000000005590b8	tbz	w8, #0x7, 0x559158
00000000005590bc	cmp	x9, #0x9
00000000005590c0	b.ne	0x55935c
00000000005590c4	ldr	x9, [x28]
00000000005590c8	ldr	x10, [x9]
00000000005590cc	mov	x11, #0x696d
00000000005590d0	movk	x11, #0x776e, lsl #16
00000000005590d4	movk	x11, #0x6965, lsl #32
00000000005590d8	movk	x11, #0x6867, lsl #48
00000000005590dc	eor	x10, x10, x11
00000000005590e0	ldrb	w9, [x9, #0x8]
00000000005590e4	mov	w11, #0x74
00000000005590e8	eor	x9, x9, x11
00000000005590ec	ldr	x0, [sp, #0x48]
00000000005590f0	orr	x9, x10, x9
00000000005590f4	cbnz	x9, 0x559318
00000000005590f8	b	0x559574
00000000005590fc	ldr	x9, [x28]
0000000000559100	mov	x10, #0x7566
0000000000559104	movk	x10, #0x6c6c, lsl #16
0000000000559108	movk	x10, #0x614d, lsl #32
000000000055910c	movk	x10, #0x6374, lsl #48
0000000000559110	eor	x9, x9, x10
0000000000559114	ldrb	w10, [x28, #0x8]
0000000000559118	mov	w11, #0x68
000000000055911c	eor	x10, x10, x11
0000000000559120	orr	x9, x9, x10
0000000000559124	cbz	x9, 0x559294
0000000000559128	ldr	x9, [x28]
000000000055912c	mov	x10, #0x6521
0000000000559130	movk	x10, #0x646e, lsl #16
0000000000559134	movk	x10, #0x6f70, lsl #32
0000000000559138	movk	x10, #0x6e69, lsl #48
000000000055913c	eor	x9, x9, x10
0000000000559140	ldrb	w10, [x28, #0x8]
0000000000559144	mov	w11, #0x74
0000000000559148	eor	x10, x10, x11
000000000055914c	ldr	x0, [sp, #0x60]
0000000000559150	orr	x9, x9, x10
0000000000559154	cbz	x9, 0x559574
0000000000559158	cmp	w8, #0x9
000000000055915c	b.eq	0x5592b0
0000000000559160	b	0x559464
0000000000559164	ldp	x8, x9, [x28]
0000000000559168	mov	x10, #0x7566
000000000055916c	movk	x10, #0x636e, lsl #16
0000000000559170	movk	x10, #0x6974, lsl #32
0000000000559174	movk	x10, #0x6e6f, lsl #48
; ... (truncated 529 instructions)
```

### `StructName::LoadTrivialNameSpecifications()`

- **符号原名**：`__ZN10StructName29LoadTrivialNameSpecificationsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：729 行

```asm
0000000000554be8	stp	x28, x27, [sp, #-0x60]!
0000000000554bec	stp	x26, x25, [sp, #0x10]
0000000000554bf0	stp	x24, x23, [sp, #0x20]
0000000000554bf4	stp	x22, x21, [sp, #0x30]
0000000000554bf8	stp	x20, x19, [sp, #0x40]
0000000000554bfc	stp	x29, x30, [sp, #0x50]
0000000000554c00	add	x29, sp, #0x50
0000000000554c04	sub	sp, sp, #0x920
0000000000554c08	mov	x20, x0
0000000000554c0c	mov	x23, #0x0
0000000000554c10	adrp	x8, 1104 ; 0x9a4000
0000000000554c14	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000554c18	ldr	x8, [x8]
0000000000554c1c	add	x9, x0, #0x220
0000000000554c20	str	x9, [sp, #0x18]
0000000000554c24	add	x9, x0, #0x230
0000000000554c28	str	x9, [sp, #0x8]
0000000000554c2c	adrp	x28, 1171 ; 0x9e7000
0000000000554c30	add	x28, x28, #0x658
0000000000554c34	add	x9, x0, #0x18
0000000000554c38	str	x9, [sp, #0x10]
0000000000554c3c	stur	x8, [x29, #-0x60]
0000000000554c40	adrp	x25, 988 ; 0x930000
0000000000554c44	add	x25, x25, #0xce9 ; literal pool for: "Processing trivial name specification line: %s\n"
0000000000554c48	adrp	x24, 988 ; 0x930000
0000000000554c4c	add	x24, x24, #0xcaf ; literal pool for: "Invalid switch state reading trivial names.\n"
0000000000554c50	adrp	x21, 1044 ; 0x968000
0000000000554c54	add	x21, x21, #0x45e
0000000000554c58	mov	w19, #0x73
0000000000554c5c	ldr	x27, [x28, x23, lsl #3]
0000000000554c60	ldrb	w8, [x27]
0000000000554c64	cmp	w8, #0x23
0000000000554c68	b.eq	0x554c64
0000000000554c6c	cbz	w8, 0x555688
0000000000554c70	mov	x22, x28
0000000000554c74	add	x0, sp, #0x510
0000000000554c78	mov	w1, #0x400
0000000000554c7c	bl	0x889454 ; symbol stub for: _bzero
0000000000554c80	add	x0, sp, #0x510
0000000000554c84	mov	x1, x27
0000000000554c88	bl	0x889b68 ; symbol stub for: _strcpy
0000000000554c8c	bl	__Z25StructureToName_GetConfigv
0000000000554c90	str	x27, [sp]
0000000000554c94	mov	x1, x25
0000000000554c98	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000554c9c	mov	w8, #0x0
0000000000554ca0	mov	x25, x27
0000000000554ca4	mov	x26, x8
0000000000554ca8	mov	x0, x25
0000000000554cac	mov	w1, #0x3a
0000000000554cb0	bl	0x889b50 ; symbol stub for: _strchr
0000000000554cb4	cmp	w26, #0x7
0000000000554cb8	b.ls	0x554ccc
0000000000554cbc	bl	__Z25StructureToName_GetConfigv
0000000000554cc0	mov	x1, x24
0000000000554cc4	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000554cc8	b	0x554ca8
0000000000554ccc	mov	x28, x0
0000000000554cd0	mov	w8, w26
0000000000554cd4	adr	x9, #16
0000000000554cd8	ldrb	w10, [x21, x8]
0000000000554cdc	add	x9, x9, x10, lsl #2
0000000000554ce0	br	x9
0000000000554ce4	movi.2d	v0, #0000000000000000
0000000000554ce8	str	q0, [sp, #0x500]
0000000000554cec	str	q0, [sp, #0x4f0]
0000000000554cf0	subs	x2, x28, x25
0000000000554cf4	b.eq	0x554d04
0000000000554cf8	add	x0, sp, #0x4f0
0000000000554cfc	mov	x1, x25
0000000000554d00	bl	0x889688 ; symbol stub for: _memcpy
0000000000554d04	bl	__Z25StructureToName_GetConfigv
0000000000554d08	add	x8, sp, #0x4f0
0000000000554d0c	str	x8, [sp]
0000000000554d10	adrp	x1, 988 ; 0x930000
0000000000554d14	add	x1, x1, #0xd19 ; literal pool for: "Set baseType to: %s\n"
0000000000554d18	b	0x554e74
0000000000554d1c	strh	wzr, [sp, #0xa4]
0000000000554d20	str	wzr, [sp, #0xa0]
0000000000554d24	subs	x2, x28, x25
0000000000554d28	b.eq	0x554d38
0000000000554d2c	add	x0, sp, #0xa0
0000000000554d30	mov	x1, x25
0000000000554d34	bl	0x889688 ; symbol stub for: _memcpy
0000000000554d38	bl	__Z25StructureToName_GetConfigv
0000000000554d3c	add	x8, sp, #0xa0
0000000000554d40	str	x8, [sp]
0000000000554d44	adrp	x1, 988 ; 0x930000
0000000000554d48	add	x1, x1, #0xd73 ; literal pool for: "Set isFullName to: %s\n"
0000000000554d4c	b	0x554e74
0000000000554d50	strh	wzr, [sp, #0xac]
0000000000554d54	str	wzr, [sp, #0xa8]
0000000000554d58	subs	x2, x28, x25
0000000000554d5c	b.eq	0x554d6c
0000000000554d60	add	x0, sp, #0xa8
0000000000554d64	mov	x1, x25
0000000000554d68	bl	0x889688 ; symbol stub for: _memcpy
0000000000554d6c	bl	__Z25StructureToName_GetConfigv
0000000000554d70	add	x8, sp, #0xa8
0000000000554d74	str	x8, [sp]
0000000000554d78	adrp	x1, 988 ; 0x930000
0000000000554d7c	add	x1, x1, #0xd41 ; literal pool for: "Set allowSubs to: %s\n"
0000000000554d80	b	0x554e74
0000000000554d84	strh	wzr, [sp, #0x94]
0000000000554d88	str	wzr, [sp, #0x90]
0000000000554d8c	subs	x2, x28, x25
0000000000554d90	b.eq	0x554da0
0000000000554d94	add	x0, sp, #0x90
0000000000554d98	mov	x1, x25
0000000000554d9c	bl	0x889688 ; symbol stub for: _memcpy
0000000000554da0	bl	__Z25StructureToName_GetConfigv
0000000000554da4	add	x8, sp, #0x90
0000000000554da8	str	x8, [sp]
0000000000554dac	adrp	x1, 988 ; 0x930000
0000000000554db0	add	x1, x1, #0xd57 ; literal pool for: "Set interpretStereo to: %s\n"
0000000000554db4	b	0x554e74
0000000000554db8	ldrh	w8, [sp, #0x98]
0000000000554dbc	mov	w9, #0x6579
0000000000554dc0	eor	w8, w8, w9
0000000000554dc4	ldrb	w9, [sp, #0x9a]
0000000000554dc8	eor	w9, w9, w19
0000000000554dcc	orr	w8, w8, w9
0000000000554dd0	cbnz	w8, 0x554df4
0000000000554dd4	mov	x0, x27
0000000000554dd8	bl	0x889ba4 ; symbol stub for: _strlen
0000000000554ddc	add	x8, x27, x0
0000000000554de0	subs	x2, x8, x25
0000000000554de4	b.eq	0x554df4
0000000000554de8	add	x0, sp, #0xb0
0000000000554dec	mov	x1, x25
0000000000554df0	bl	0x889688 ; symbol stub for: _memcpy
0000000000554df4	bl	__Z25StructureToName_GetConfigv
0000000000554df8	add	x8, sp, #0xb0
0000000000554dfc	str	x8, [sp]
0000000000554e00	adrp	x1, 988 ; 0x930000
0000000000554e04	add	x1, x1, #0xdc1 ; literal pool for: "Set explicitSubName to: %s\n"
0000000000554e08	b	0x554e74
0000000000554e0c	add	x0, sp, #0xf0
0000000000554e10	mov	w1, #0x400
0000000000554e14	bl	0x889454 ; symbol stub for: _bzero
0000000000554e18	subs	x2, x28, x25
0000000000554e1c	b.eq	0x554e2c
0000000000554e20	add	x0, sp, #0xf0
0000000000554e24	mov	x1, x25
0000000000554e28	bl	0x889688 ; symbol stub for: _memcpy
0000000000554e2c	bl	__Z25StructureToName_GetConfigv
0000000000554e30	add	x8, sp, #0xf0
0000000000554e34	str	x8, [sp]
0000000000554e38	adrp	x1, 988 ; 0x930000
0000000000554e3c	add	x1, x1, #0xd2e ; literal pool for: "Set SMILES to: %s\n"
0000000000554e40	b	0x554e74
0000000000554e44	strh	wzr, [sp, #0x9c]
0000000000554e48	str	wzr, [sp, #0x98]
0000000000554e4c	subs	x2, x28, x25
0000000000554e50	b.eq	0x554e60
0000000000554e54	add	x0, sp, #0x98
0000000000554e58	mov	x1, x25
0000000000554e5c	bl	0x889688 ; symbol stub for: _memcpy
0000000000554e60	bl	__Z25StructureToName_GetConfigv
0000000000554e64	add	x8, sp, #0x98
0000000000554e68	str	x8, [sp]
0000000000554e6c	adrp	x1, 988 ; 0x930000
0000000000554e70	add	x1, x1, #0xd8a ; literal pool for: "Set hasExplicitSubName to: %s\n"
0000000000554e74	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000554e78	add	w8, w26, #0x1
0000000000554e7c	add	x25, x28, #0x1
0000000000554e80	cbnz	x28, 0x554ca4
0000000000554e84	b	0x554ef8
0000000000554e88	ldrh	w8, [sp, #0x98]
0000000000554e8c	movi.2d	v0, #0000000000000000
0000000000554e90	stp	q0, q0, [sp, #0xd0]
0000000000554e94	mov	w9, #0x6f6e
0000000000554e98	cmp	w8, w9
0000000000554e9c	b.eq	0x554ee0
0000000000554ea0	mov	x8, x28
0000000000554ea4	cmp	x28, x25
0000000000554ea8	b.eq	0x554ebc
0000000000554eac	sub	x2, x8, x25
0000000000554eb0	add	x0, sp, #0xd0
0000000000554eb4	mov	x1, x25
0000000000554eb8	bl	0x889688 ; symbol stub for: _memcpy
0000000000554ebc	bl	__Z25StructureToName_GetConfigv
0000000000554ec0	add	x8, sp, #0xd0
0000000000554ec4	str	x8, [sp]
0000000000554ec8	adrp	x1, 988 ; 0x930000
0000000000554ecc	add	x1, x1, #0xda9 ; literal pool for: "Set trivialName to: %s\n"
0000000000554ed0	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000554ed4	movi.2d	v0, #0000000000000000
0000000000554ed8	stp	q0, q0, [sp, #0xb0]
0000000000554edc	b	0x554e78
0000000000554ee0	mov	x0, x27
0000000000554ee4	bl	0x889ba4 ; symbol stub for: _strlen
0000000000554ee8	add	x8, x27, x0
0000000000554eec	cmp	x8, x25
0000000000554ef0	b.ne	0x554eac
0000000000554ef4	b	0x554ebc
0000000000554ef8	cmp	w26, #0x6
0000000000554efc	mov	x28, x22
0000000000554f00	b.lo	0x555678
0000000000554f04	add	x0, sp, #0xa8
0000000000554f08	bl	0x889ba4 ; symbol stub for: _strlen
0000000000554f0c	mov	x2, x0
0000000000554f10	add	x0, sp, #0xa8
0000000000554f14	adrp	x22, 962 ; 0x916000
0000000000554f18	add	x22, x22, #0x229 ; literal pool for: "yes"
0000000000554f1c	mov	x1, x22
0000000000554f20	bl	0x889bbc ; symbol stub for: _strncmp
0000000000554f24	cmp	w0, #0x0
0000000000554f28	cset	w8, eq
0000000000554f2c	strb	w8, [sp, #0x8f]
0000000000554f30	add	x0, sp, #0x90
0000000000554f34	bl	0x889ba4 ; symbol stub for: _strlen
0000000000554f38	mov	x2, x0
0000000000554f3c	add	x0, sp, #0x90
0000000000554f40	mov	x1, x22
0000000000554f44	bl	0x889bbc ; symbol stub for: _strncmp
0000000000554f48	cmp	w0, #0x0
0000000000554f4c	cset	w8, eq
0000000000554f50	strb	w8, [sp, #0x8e]
0000000000554f54	add	x0, sp, #0xa0
0000000000554f58	bl	0x889ba4 ; symbol stub for: _strlen
0000000000554f5c	mov	x2, x0
0000000000554f60	add	x0, sp, #0xa0
0000000000554f64	mov	x1, x22
0000000000554f68	bl	0x889bbc ; symbol stub for: _strncmp
0000000000554f6c	cmp	w0, #0x0
0000000000554f70	cset	w8, eq
0000000000554f74	strb	w8, [sp, #0x8d]
0000000000554f78	mov	w8, #0x8
0000000000554f7c	str	w8, [sp, #0x88]
0000000000554f80	add	x0, sp, #0x70
0000000000554f84	add	x1, sp, #0x4f0
0000000000554f88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000554f8c	ldrsb	w8, [sp, #0x87]
0000000000554f90	tbnz	w8, #0x1f, 0x554fd8
0000000000554f94	and	w8, w8, #0xff
0000000000554f98	sub	w9, w8, #0x4
0000000000554f9c	cmp	w9, #0xd
0000000000554fa0	b.hi	0x5551c0
0000000000554fa4	add	x10, sp, #0x70
0000000000554fa8	adrp	x13, 1044 ; 0x968000
0000000000554fac	add	x13, x13, #0x466
0000000000554fb0	adr	x11, #16
0000000000554fb4	ldrh	w12, [x13, x9, lsl #1]
0000000000554fb8	add	x11, x11, x12, lsl #2
0000000000554fbc	br	x11
0000000000554fc0	ldr	w8, [sp, #0x70]
0000000000554fc4	mov	w9, #0x6361
0000000000554fc8	movk	w9, #0x6469, lsl #16
0000000000554fcc	cmp	w8, w9
; ... (truncated 479 instructions)
```

### `StructName::LoadHeteroAtoms()`

- **符号原名**：`__ZN10StructName15LoadHeteroAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：671 行

```asm
0000000000553c24	stp	x24, x23, [sp, #-0x40]!
0000000000553c28	stp	x22, x21, [sp, #0x10]
0000000000553c2c	stp	x20, x19, [sp, #0x20]
0000000000553c30	stp	x29, x30, [sp, #0x30]
0000000000553c34	add	x29, sp, #0x30
0000000000553c38	mov	x20, x0
0000000000553c3c	add	x19, x0, #0x1f0
0000000000553c40	add	x22, x0, #0x1f8
0000000000553c44	add	x21, x0, #0x200
0000000000553c48	ldp	x10, x8, [x0, #0x1f8]
0000000000553c4c	cmp	x10, x8
0000000000553c50	b.hs	0x553c68
0000000000553c54	mov	w9, #0x7
0000000000553c58	str	w9, [x10], #0x4
0000000000553c5c	str	x10, [x22]
0000000000553c60	mov	x9, x10
0000000000553c64	b	0x553d04
0000000000553c68	ldr	x0, [x19]
0000000000553c6c	sub	x9, x10, x0
0000000000553c70	asr	x23, x9, #2
0000000000553c74	add	x9, x23, #0x1
0000000000553c78	lsr	x11, x9, #62
0000000000553c7c	cbnz	x11, 0x554698
0000000000553c80	mov	x11, #0x7ffffffffffffffc
0000000000553c84	sub	x8, x8, x0
0000000000553c88	asr	x12, x8, #1
0000000000553c8c	cmp	x12, x9
0000000000553c90	csel	x9, x12, x9, hi
0000000000553c94	cmp	x8, x11
0000000000553c98	mov	x8, #0x3fffffffffffffff
0000000000553c9c	csel	x1, x9, x8, lo
0000000000553ca0	cbz	x1, 0x553cbc
0000000000553ca4	mov	x0, x21
0000000000553ca8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000553cac	mov	x8, x0
0000000000553cb0	ldr	x10, [x22]
0000000000553cb4	ldr	x0, [x19]
0000000000553cb8	b	0x553cc0
0000000000553cbc	mov	x8, #0x0
0000000000553cc0	add	x11, x8, x23, lsl #2
0000000000553cc4	add	x8, x8, x1, lsl #2
0000000000553cc8	mov	w12, #0x7
0000000000553ccc	mov	x9, x11
0000000000553cd0	str	w12, [x9], #0x4
0000000000553cd4	cmp	x10, x0
0000000000553cd8	b.eq	0x553ce8
0000000000553cdc	ldr	w12, [x10, #-0x4]!
0000000000553ce0	str	w12, [x11, #-0x4]!
0000000000553ce4	b	0x553cd4
0000000000553ce8	str	x11, [x19]
0000000000553cec	str	x9, [x22]
0000000000553cf0	str	x8, [x21]
0000000000553cf4	cbz	x0, 0x553d04
0000000000553cf8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553cfc	ldr	x9, [x22]
0000000000553d00	ldr	x8, [x21]
0000000000553d04	cmp	x9, x8
0000000000553d08	b.hs	0x553d20
0000000000553d0c	mov	w10, #0xf
0000000000553d10	str	w10, [x9], #0x4
0000000000553d14	str	x9, [x22]
0000000000553d18	mov	x10, x9
0000000000553d1c	b	0x553dbc
0000000000553d20	ldr	x0, [x19]
0000000000553d24	sub	x10, x9, x0
0000000000553d28	asr	x23, x10, #2
0000000000553d2c	add	x10, x23, #0x1
0000000000553d30	lsr	x11, x10, #62
0000000000553d34	cbnz	x11, 0x554698
0000000000553d38	mov	x11, #0x7ffffffffffffffc
0000000000553d3c	sub	x8, x8, x0
0000000000553d40	asr	x12, x8, #1
0000000000553d44	cmp	x12, x10
0000000000553d48	csel	x10, x12, x10, hi
0000000000553d4c	cmp	x8, x11
0000000000553d50	mov	x8, #0x3fffffffffffffff
0000000000553d54	csel	x1, x10, x8, lo
0000000000553d58	cbz	x1, 0x553d74
0000000000553d5c	mov	x0, x21
0000000000553d60	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000553d64	mov	x8, x0
0000000000553d68	ldr	x9, [x22]
0000000000553d6c	ldr	x0, [x19]
0000000000553d70	b	0x553d78
0000000000553d74	mov	x8, #0x0
0000000000553d78	add	x11, x8, x23, lsl #2
0000000000553d7c	add	x8, x8, x1, lsl #2
0000000000553d80	mov	w12, #0xf
0000000000553d84	mov	x10, x11
0000000000553d88	str	w12, [x10], #0x4
0000000000553d8c	cmp	x9, x0
0000000000553d90	b.eq	0x553da0
0000000000553d94	ldr	w12, [x9, #-0x4]!
0000000000553d98	str	w12, [x11, #-0x4]!
0000000000553d9c	b	0x553d8c
0000000000553da0	str	x11, [x19]
0000000000553da4	str	x10, [x22]
0000000000553da8	str	x8, [x21]
0000000000553dac	cbz	x0, 0x553dbc
0000000000553db0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553db4	ldr	x10, [x22]
0000000000553db8	ldr	x8, [x21]
0000000000553dbc	cmp	x10, x8
0000000000553dc0	b.hs	0x553dd8
0000000000553dc4	mov	w9, #0x21
0000000000553dc8	str	w9, [x10], #0x4
0000000000553dcc	str	x10, [x22]
0000000000553dd0	mov	x9, x10
0000000000553dd4	b	0x553e74
0000000000553dd8	ldr	x0, [x19]
0000000000553ddc	sub	x9, x10, x0
0000000000553de0	asr	x23, x9, #2
0000000000553de4	add	x9, x23, #0x1
0000000000553de8	lsr	x11, x9, #62
0000000000553dec	cbnz	x11, 0x554698
0000000000553df0	mov	x11, #0x7ffffffffffffffc
0000000000553df4	sub	x8, x8, x0
0000000000553df8	asr	x12, x8, #1
0000000000553dfc	cmp	x12, x9
0000000000553e00	csel	x9, x12, x9, hi
0000000000553e04	cmp	x8, x11
0000000000553e08	mov	x8, #0x3fffffffffffffff
0000000000553e0c	csel	x1, x9, x8, lo
0000000000553e10	cbz	x1, 0x553e2c
0000000000553e14	mov	x0, x21
0000000000553e18	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000553e1c	mov	x8, x0
0000000000553e20	ldr	x10, [x22]
0000000000553e24	ldr	x0, [x19]
0000000000553e28	b	0x553e30
0000000000553e2c	mov	x8, #0x0
0000000000553e30	add	x11, x8, x23, lsl #2
0000000000553e34	add	x8, x8, x1, lsl #2
0000000000553e38	mov	w12, #0x21
0000000000553e3c	mov	x9, x11
0000000000553e40	str	w12, [x9], #0x4
0000000000553e44	cmp	x10, x0
0000000000553e48	b.eq	0x553e58
0000000000553e4c	ldr	w12, [x10, #-0x4]!
0000000000553e50	str	w12, [x11, #-0x4]!
0000000000553e54	b	0x553e44
0000000000553e58	str	x11, [x19]
0000000000553e5c	str	x9, [x22]
0000000000553e60	str	x8, [x21]
0000000000553e64	cbz	x0, 0x553e74
0000000000553e68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553e6c	ldr	x9, [x22]
0000000000553e70	ldr	x8, [x21]
0000000000553e74	cmp	x9, x8
0000000000553e78	b.hs	0x553e90
0000000000553e7c	mov	w10, #0x33
0000000000553e80	str	w10, [x9], #0x4
0000000000553e84	str	x9, [x22]
0000000000553e88	mov	x10, x9
0000000000553e8c	b	0x553f2c
0000000000553e90	ldr	x0, [x19]
0000000000553e94	sub	x10, x9, x0
0000000000553e98	asr	x23, x10, #2
0000000000553e9c	add	x10, x23, #0x1
0000000000553ea0	lsr	x11, x10, #62
0000000000553ea4	cbnz	x11, 0x554698
0000000000553ea8	mov	x11, #0x7ffffffffffffffc
0000000000553eac	sub	x8, x8, x0
0000000000553eb0	asr	x12, x8, #1
0000000000553eb4	cmp	x12, x10
0000000000553eb8	csel	x10, x12, x10, hi
0000000000553ebc	cmp	x8, x11
0000000000553ec0	mov	x8, #0x3fffffffffffffff
0000000000553ec4	csel	x1, x10, x8, lo
0000000000553ec8	cbz	x1, 0x553ee4
0000000000553ecc	mov	x0, x21
0000000000553ed0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000553ed4	mov	x8, x0
0000000000553ed8	ldr	x9, [x22]
0000000000553edc	ldr	x0, [x19]
0000000000553ee0	b	0x553ee8
0000000000553ee4	mov	x8, #0x0
0000000000553ee8	add	x11, x8, x23, lsl #2
0000000000553eec	add	x8, x8, x1, lsl #2
0000000000553ef0	mov	w12, #0x33
0000000000553ef4	mov	x10, x11
0000000000553ef8	str	w12, [x10], #0x4
0000000000553efc	cmp	x9, x0
0000000000553f00	b.eq	0x553f10
0000000000553f04	ldr	w12, [x9, #-0x4]!
0000000000553f08	str	w12, [x11, #-0x4]!
0000000000553f0c	b	0x553efc
0000000000553f10	str	x11, [x19]
0000000000553f14	str	x10, [x22]
0000000000553f18	str	x8, [x21]
0000000000553f1c	cbz	x0, 0x553f2c
0000000000553f20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553f24	ldr	x10, [x22]
0000000000553f28	ldr	x8, [x21]
0000000000553f2c	cmp	x10, x8
0000000000553f30	b.hs	0x553f48
0000000000553f34	mov	w9, #0x53
0000000000553f38	str	w9, [x10], #0x4
0000000000553f3c	str	x10, [x22]
0000000000553f40	mov	x9, x10
0000000000553f44	b	0x553fe4
0000000000553f48	ldr	x0, [x19]
0000000000553f4c	sub	x9, x10, x0
0000000000553f50	asr	x23, x9, #2
0000000000553f54	add	x9, x23, #0x1
0000000000553f58	lsr	x11, x9, #62
0000000000553f5c	cbnz	x11, 0x554698
0000000000553f60	mov	x11, #0x7ffffffffffffffc
0000000000553f64	sub	x8, x8, x0
0000000000553f68	asr	x12, x8, #1
0000000000553f6c	cmp	x12, x9
0000000000553f70	csel	x9, x12, x9, hi
0000000000553f74	cmp	x8, x11
0000000000553f78	mov	x8, #0x3fffffffffffffff
0000000000553f7c	csel	x1, x9, x8, lo
0000000000553f80	cbz	x1, 0x553f9c
0000000000553f84	mov	x0, x21
0000000000553f88	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000553f8c	mov	x8, x0
0000000000553f90	ldr	x10, [x22]
0000000000553f94	ldr	x0, [x19]
0000000000553f98	b	0x553fa0
0000000000553f9c	mov	x8, #0x0
0000000000553fa0	add	x11, x8, x23, lsl #2
0000000000553fa4	add	x8, x8, x1, lsl #2
0000000000553fa8	mov	w12, #0x53
0000000000553fac	mov	x9, x11
0000000000553fb0	str	w12, [x9], #0x4
0000000000553fb4	cmp	x10, x0
0000000000553fb8	b.eq	0x553fc8
0000000000553fbc	ldr	w12, [x10, #-0x4]!
0000000000553fc0	str	w12, [x11, #-0x4]!
0000000000553fc4	b	0x553fb4
0000000000553fc8	str	x11, [x19]
0000000000553fcc	str	x9, [x22]
0000000000553fd0	str	x8, [x21]
0000000000553fd4	cbz	x0, 0x553fe4
0000000000553fd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553fdc	ldr	x9, [x22]
0000000000553fe0	ldr	x8, [x21]
0000000000553fe4	cmp	x9, x8
0000000000553fe8	b.hs	0x554000
0000000000553fec	mov	w10, #0x5
0000000000553ff0	str	w10, [x9], #0x4
0000000000553ff4	str	x9, [x22]
0000000000553ff8	mov	x10, x9
0000000000553ffc	b	0x55409c
0000000000554000	ldr	x0, [x19]
0000000000554004	sub	x10, x9, x0
0000000000554008	asr	x23, x10, #2
; ... (truncated 421 instructions)
```

### `StructName::LoadCallbackMap()`

- **符号原名**：`__ZN10StructName15LoadCallbackMapEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：586 行

```asm
00000000005532fc	sub	sp, sp, #0x60
0000000000553300	stp	x22, x21, [sp, #0x30]
0000000000553304	stp	x20, x19, [sp, #0x40]
0000000000553308	stp	x29, x30, [sp, #0x50]
000000000055330c	add	x29, sp, #0x50
0000000000553310	mov	x19, x0
0000000000553314	add	x20, x0, #0x298
0000000000553318	adrp	x1, 990 ; 0x931000
000000000055331c	add	x1, x1, #0xa7 ; literal pool for: "GetPhenoxazines"
0000000000553320	add	x21, sp, #0x8
0000000000553324	add	x0, sp, #0x8
0000000000553328	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055332c	str	x21, [sp, #0x28]
0000000000553330	adrp	x2, 1105 ; 0x9a4000
0000000000553334	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000553338	add	x1, sp, #0x8
000000000055333c	add	x3, sp, #0x28
0000000000553340	add	x4, sp, #0x20
0000000000553344	mov	x0, x20
0000000000553348	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000055334c	adrp	x8, 203 ; 0x61e000
0000000000553350	add	x8, x8, #0xa9c
0000000000553354	str	x8, [x0, #0x38]
0000000000553358	ldrsb	w8, [sp, #0x1f]
000000000055335c	tbz	w8, #0x1f, 0x553368
0000000000553360	ldr	x0, [sp, #0x8]
0000000000553364	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553368	adrp	x1, 990 ; 0x931000
000000000055336c	add	x1, x1, #0xb7 ; literal pool for: "FindPolyaleneGT6"
0000000000553370	add	x21, sp, #0x8
0000000000553374	add	x0, sp, #0x8
0000000000553378	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055337c	str	x21, [sp, #0x28]
0000000000553380	adrp	x2, 1105 ; 0x9a4000
0000000000553384	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000553388	add	x1, sp, #0x8
000000000055338c	add	x3, sp, #0x28
0000000000553390	add	x4, sp, #0x20
0000000000553394	mov	x0, x20
0000000000553398	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000055339c	adrp	x8, 203 ; 0x61e000
00000000005533a0	add	x8, x8, #0xe04
00000000005533a4	str	x8, [x0, #0x38]
00000000005533a8	ldrsb	w8, [sp, #0x1f]
00000000005533ac	tbz	w8, #0x1f, 0x5533b8
00000000005533b0	ldr	x0, [sp, #0x8]
00000000005533b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005533b8	adrp	x1, 990 ; 0x931000
00000000005533bc	add	x1, x1, #0xc8 ; literal pool for: "FindPolyalene3or4"
00000000005533c0	add	x21, sp, #0x8
00000000005533c4	add	x0, sp, #0x8
00000000005533c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005533cc	str	x21, [sp, #0x28]
00000000005533d0	adrp	x2, 1105 ; 0x9a4000
00000000005533d4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005533d8	add	x1, sp, #0x8
00000000005533dc	add	x3, sp, #0x28
00000000005533e0	add	x4, sp, #0x20
00000000005533e4	mov	x0, x20
00000000005533e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
00000000005533ec	adrp	x8, 1105 ; 0x9a4000
00000000005533f0	ldr	x8, [x8, #0x1c8] ; literal pool symbol address: __ZN12SNQueryGroup17FindPolyalene3or4EPS_
00000000005533f4	str	x8, [x0, #0x38]
00000000005533f8	ldrsb	w8, [sp, #0x1f]
00000000005533fc	tbz	w8, #0x1f, 0x553408
0000000000553400	ldr	x0, [sp, #0x8]
0000000000553404	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553408	adrp	x1, 990 ; 0x931000
000000000055340c	add	x1, x1, #0xda ; literal pool for: "FindPolyaceneGT10"
0000000000553410	add	x21, sp, #0x8
0000000000553414	add	x0, sp, #0x8
0000000000553418	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055341c	str	x21, [sp, #0x28]
0000000000553420	adrp	x2, 1105 ; 0x9a4000
0000000000553424	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000553428	add	x1, sp, #0x8
000000000055342c	add	x3, sp, #0x28
0000000000553430	add	x4, sp, #0x20
0000000000553434	mov	x0, x20
0000000000553438	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000055343c	adrp	x8, 1105 ; 0x9a4000
0000000000553440	ldr	x8, [x8, #0x1c0] ; literal pool symbol address: __ZN12SNQueryGroup17FindPolyaceneGT10EPS_
0000000000553444	str	x8, [x0, #0x38]
0000000000553448	ldrsb	w8, [sp, #0x1f]
000000000055344c	tbz	w8, #0x1f, 0x553458
0000000000553450	ldr	x0, [sp, #0x8]
0000000000553454	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553458	adrp	x1, 990 ; 0x931000
000000000055345c	add	x1, x1, #0xec ; literal pool for: "FindPolyapheneGT10"
0000000000553460	add	x21, sp, #0x8
0000000000553464	add	x0, sp, #0x8
0000000000553468	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055346c	str	x21, [sp, #0x28]
0000000000553470	adrp	x2, 1105 ; 0x9a4000
0000000000553474	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000553478	add	x1, sp, #0x8
000000000055347c	add	x3, sp, #0x28
0000000000553480	add	x4, sp, #0x20
0000000000553484	mov	x0, x20
0000000000553488	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000055348c	adrp	x8, 1105 ; 0x9a4000
0000000000553490	ldr	x8, [x8, #0x1d0] ; literal pool symbol address: __ZN12SNQueryGroup18FindPolyapheneGT10EPS_
0000000000553494	str	x8, [x0, #0x38]
0000000000553498	ldrsb	w8, [sp, #0x1f]
000000000055349c	tbz	w8, #0x1f, 0x5534a8
00000000005534a0	ldr	x0, [sp, #0x8]
00000000005534a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005534a8	adrp	x1, 990 ; 0x931000
00000000005534ac	add	x1, x1, #0xff ; literal pool for: "FindPolyheliceneGT9"
00000000005534b0	add	x21, sp, #0x8
00000000005534b4	add	x0, sp, #0x8
00000000005534b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005534bc	str	x21, [sp, #0x28]
00000000005534c0	adrp	x2, 1105 ; 0x9a4000
00000000005534c4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005534c8	add	x1, sp, #0x8
00000000005534cc	add	x3, sp, #0x28
00000000005534d0	add	x4, sp, #0x20
00000000005534d4	mov	x0, x20
00000000005534d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
00000000005534dc	adrp	x8, 1105 ; 0x9a4000
00000000005534e0	ldr	x8, [x8, #0x1d8] ; literal pool symbol address: __ZN12SNQueryGroup19FindPolyheliceneGT9EPS_
00000000005534e4	str	x8, [x0, #0x38]
00000000005534e8	ldrsb	w8, [sp, #0x1f]
00000000005534ec	tbz	w8, #0x1f, 0x5534f8
00000000005534f0	ldr	x0, [sp, #0x8]
00000000005534f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005534f8	adrp	x1, 990 ; 0x931000
00000000005534fc	add	x1, x1, #0x113 ; literal pool for: "FindPolyphenyleneGT8"
0000000000553500	add	x21, sp, #0x8
0000000000553504	add	x0, sp, #0x8
0000000000553508	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055350c	str	x21, [sp, #0x28]
0000000000553510	adrp	x2, 1105 ; 0x9a4000
0000000000553514	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000553518	add	x1, sp, #0x8
000000000055351c	add	x3, sp, #0x28
0000000000553520	add	x4, sp, #0x20
0000000000553524	mov	x0, x20
0000000000553528	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000055352c	adrp	x8, 1105 ; 0x9a4000
0000000000553530	ldr	x8, [x8, #0x1e0] ; literal pool symbol address: __ZN12SNQueryGroup20FindPolyphenyleneGT8EPS_
0000000000553534	str	x8, [x0, #0x38]
0000000000553538	ldrsb	w8, [sp, #0x1f]
000000000055353c	tbz	w8, #0x1f, 0x553548
0000000000553540	ldr	x0, [sp, #0x8]
0000000000553544	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553548	adrp	x1, 990 ; 0x931000
000000000055354c	add	x1, x1, #0x128 ; literal pool for: "FindPolynaphthyleneGT4"
0000000000553550	add	x21, sp, #0x8
0000000000553554	add	x0, sp, #0x8
0000000000553558	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055355c	str	x21, [sp, #0x28]
0000000000553560	adrp	x2, 1105 ; 0x9a4000
0000000000553564	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000553568	add	x1, sp, #0x8
000000000055356c	add	x3, sp, #0x28
0000000000553570	add	x4, sp, #0x20
0000000000553574	mov	x0, x20
0000000000553578	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000055357c	adrp	x8, 1105 ; 0x9a4000
0000000000553580	ldr	x8, [x8, #0x1e8] ; literal pool symbol address: __ZN12SNQueryGroup22FindPolynaphthyleneGT4EPS_
0000000000553584	str	x8, [x0, #0x38]
0000000000553588	ldrsb	w8, [sp, #0x1f]
000000000055358c	tbz	w8, #0x1f, 0x553598
0000000000553590	ldr	x0, [sp, #0x8]
0000000000553594	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553598	adrp	x1, 990 ; 0x931000
000000000055359c	add	x1, x1, #0x13f ; literal pool for: "GetHeterocycleWithAtLeastOneS"
00000000005535a0	add	x21, sp, #0x8
00000000005535a4	add	x0, sp, #0x8
00000000005535a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005535ac	str	x21, [sp, #0x28]
00000000005535b0	adrp	x2, 1105 ; 0x9a4000
00000000005535b4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005535b8	add	x1, sp, #0x8
00000000005535bc	add	x3, sp, #0x28
00000000005535c0	add	x4, sp, #0x20
00000000005535c4	mov	x0, x20
00000000005535c8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
00000000005535cc	adrp	x8, 202 ; 0x61d000
00000000005535d0	add	x8, x8, #0x6dc
00000000005535d4	str	x8, [x0, #0x38]
00000000005535d8	ldrsb	w8, [sp, #0x1f]
00000000005535dc	tbz	w8, #0x1f, 0x5535e8
00000000005535e0	ldr	x0, [sp, #0x8]
00000000005535e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005535e8	adrp	x1, 990 ; 0x931000
00000000005535ec	add	x1, x1, #0x15d ; literal pool for: "GetHeterocycleWithAtLeastOneP"
00000000005535f0	add	x21, sp, #0x8
00000000005535f4	add	x0, sp, #0x8
00000000005535f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005535fc	str	x21, [sp, #0x28]
0000000000553600	adrp	x2, 1105 ; 0x9a4000
0000000000553604	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000553608	add	x1, sp, #0x8
000000000055360c	add	x3, sp, #0x28
0000000000553610	add	x4, sp, #0x20
0000000000553614	mov	x0, x20
0000000000553618	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000055361c	adrp	x8, 203 ; 0x61e000
0000000000553620	add	x8, x8, #0x84
0000000000553624	str	x8, [x0, #0x38]
0000000000553628	ldrsb	w8, [sp, #0x1f]
000000000055362c	tbz	w8, #0x1f, 0x553638
0000000000553630	ldr	x0, [sp, #0x8]
0000000000553634	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553638	adrp	x1, 990 ; 0x931000
000000000055363c	add	x1, x1, #0x17b ; literal pool for: "GetHeterocycleWithAtLeastOneSe"
0000000000553640	add	x21, sp, #0x8
0000000000553644	add	x0, sp, #0x8
0000000000553648	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055364c	str	x21, [sp, #0x28]
0000000000553650	adrp	x2, 1105 ; 0x9a4000
0000000000553654	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000553658	add	x1, sp, #0x8
000000000055365c	add	x3, sp, #0x28
0000000000553660	add	x4, sp, #0x20
0000000000553664	mov	x0, x20
0000000000553668	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000055366c	adrp	x8, 203 ; 0x61e000
0000000000553670	add	x8, x8, #0x128
0000000000553674	str	x8, [x0, #0x38]
0000000000553678	ldrsb	w8, [sp, #0x1f]
000000000055367c	tbz	w8, #0x1f, 0x553688
0000000000553680	ldr	x0, [sp, #0x8]
0000000000553684	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553688	adrp	x1, 990 ; 0x931000
000000000055368c	add	x1, x1, #0x19a ; literal pool for: "GetHeterocycleWithAtLeastOneTe"
0000000000553690	add	x21, sp, #0x8
0000000000553694	add	x0, sp, #0x8
0000000000553698	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055369c	str	x21, [sp, #0x28]
00000000005536a0	adrp	x2, 1105 ; 0x9a4000
00000000005536a4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005536a8	add	x1, sp, #0x8
00000000005536ac	add	x3, sp, #0x28
00000000005536b0	add	x4, sp, #0x20
00000000005536b4	mov	x0, x20
00000000005536b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
00000000005536bc	adrp	x8, 203 ; 0x61e000
00000000005536c0	add	x8, x8, #0x1cc
00000000005536c4	str	x8, [x0, #0x38]
00000000005536c8	ldrsb	w8, [sp, #0x1f]
00000000005536cc	tbz	w8, #0x1f, 0x5536d8
00000000005536d0	ldr	x0, [sp, #0x8]
00000000005536d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005536d8	adrp	x1, 990 ; 0x931000
00000000005536dc	add	x1, x1, #0x1b9 ; literal pool for: "GetHeterocycleWithHalogenAndNoN"
00000000005536e0	add	x21, sp, #0x8
; ... (truncated 336 instructions)
```

### `StructName::ParseModificationString(ccMolecule const*, char const*)`

- **符号原名**：`__ZN10StructName23ParseModificationStringEPK10ccMoleculePKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：427 行

```asm
00000000005599bc	stp	x28, x27, [sp, #-0x60]!
00000000005599c0	stp	x26, x25, [sp, #0x10]
00000000005599c4	stp	x24, x23, [sp, #0x20]
00000000005599c8	stp	x22, x21, [sp, #0x30]
00000000005599cc	stp	x20, x19, [sp, #0x40]
00000000005599d0	stp	x29, x30, [sp, #0x50]
00000000005599d4	add	x29, sp, #0x50
00000000005599d8	sub	sp, sp, #0x8e0
00000000005599dc	mov	x23, x2
00000000005599e0	stp	x8, x1, [sp, #0x20]
00000000005599e4	adrp	x8, 1099 ; 0x9a4000
00000000005599e8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005599ec	ldr	x8, [x8]
00000000005599f0	add	x9, sp, #0xa8
00000000005599f4	stur	x8, [x29, #-0x60]
00000000005599f8	add	x10, x9, #0x8
00000000005599fc	add	x8, sp, #0x90
0000000000559a00	stp	xzr, xzr, [sp, #0xb0]
0000000000559a04	add	x9, x8, #0x8
0000000000559a08	add	x8, sp, #0x4d0
0000000000559a0c	add	x20, x8, #0x1
0000000000559a10	add	x8, sp, #0x78
0000000000559a14	stp	x9, x10, [sp, #0x10]
0000000000559a18	stp	xzr, x10, [sp, #0xa0]
0000000000559a1c	add	x8, x8, #0x10
0000000000559a20	str	x8, [sp, #0x38]
0000000000559a24	stp	x9, xzr, [sp, #0x90]
0000000000559a28	add	x8, sp, #0x58
0000000000559a2c	add	x26, x8, #0x8
0000000000559a30	add	x25, sp, #0xc0
0000000000559a34	adrp	x21, 984 ; 0x931000
0000000000559a38	add	x21, x21, #0x55 ; literal pool for: "Setting the modificaton of bond number %d to %s\n"
0000000000559a3c	adrp	x24, 1099 ; 0x9a4000
0000000000559a40	ldr	x24, [x24, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000559a44	adrp	x19, 983 ; 0x930000
0000000000559a48	add	x19, x19, #0xff6 ; literal pool for: "Found character %c in atom number, skipping.\n"
0000000000559a4c	str	x20, [sp, #0x30]
0000000000559a50	mov	x0, x23
0000000000559a54	mov	w1, #0x7c
0000000000559a58	bl	0x889b50 ; symbol stub for: _strchr
0000000000559a5c	cbz	x0, 0x559a90
0000000000559a60	mov	x22, x0
0000000000559a64	add	x0, sp, #0x4d0
0000000000559a68	mov	w1, #0x400
0000000000559a6c	bl	0x889454 ; symbol stub for: _bzero
0000000000559a70	subs	x2, x22, x23
0000000000559a74	b.eq	0x559a84
0000000000559a78	add	x0, sp, #0x4d0
0000000000559a7c	mov	x1, x23
0000000000559a80	bl	0x889688 ; symbol stub for: _memcpy
0000000000559a84	add	x23, x22, #0x1
0000000000559a88	mov	x28, x23
0000000000559a8c	b	0x559aac
0000000000559a90	str	x23, [sp]
0000000000559a94	add	x0, sp, #0x4d0
0000000000559a98	mov	w1, #0x400
0000000000559a9c	adrp	x2, 956 ; 0x915000
0000000000559aa0	add	x2, x2, #0xdd5 ; literal pool for: "%s"
0000000000559aa4	bl	0x889940 ; symbol stub for: _snprintf
0000000000559aa8	mov	x28, #0x0
0000000000559aac	add	x0, sp, #0x4d0
0000000000559ab0	mov	w1, #0x2c
0000000000559ab4	bl	0x889b50 ; symbol stub for: _strchr
0000000000559ab8	cbz	x0, 0x559b84
0000000000559abc	mov	x27, x0
0000000000559ac0	strh	wzr, [sp, #0x4c8]
0000000000559ac4	str	xzr, [sp, #0x4c0]
0000000000559ac8	subs	x2, x0, x20
0000000000559acc	b.eq	0x559adc
0000000000559ad0	add	x0, sp, #0x4c0
0000000000559ad4	mov	x1, x20
0000000000559ad8	bl	0x889688 ; symbol stub for: _memcpy
0000000000559adc	stp	xzr, xzr, [sp, #0x78]
0000000000559ae0	str	xzr, [sp, #0x88]
0000000000559ae4	ldrh	w8, [sp, #0x4c0]
0000000000559ae8	mov	w9, #0x6c41
0000000000559aec	eor	w8, w8, w9
0000000000559af0	ldrb	w9, [sp, #0x4c2]
0000000000559af4	mov	w10, #0x6c
0000000000559af8	eor	w9, w9, w10
0000000000559afc	orr	w8, w8, w9
0000000000559b00	cbz	w8, 0x559ba0
0000000000559b04	add	x0, sp, #0x4c0
0000000000559b08	bl	0x889ba4 ; symbol stub for: _strlen
0000000000559b0c	cbz	x0, 0x559b60
0000000000559b10	mov	x22, x0
0000000000559b14	mov	w8, #0x0
0000000000559b18	add	x20, sp, #0x4c0
0000000000559b1c	ldrsb	w21, [x20]
0000000000559b20	tbnz	w21, #0x1f, 0x559b30
0000000000559b24	add	x9, x24, w21, uxtw #2
0000000000559b28	ldr	w9, [x9, #0x3c]
0000000000559b2c	tbnz	w9, #0xa, 0x559b44
0000000000559b30	bl	__Z25StructureToName_GetConfigv
0000000000559b34	str	x21, [sp]
0000000000559b38	mov	x1, x19
0000000000559b3c	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000559b40	mov	w8, #0x1
0000000000559b44	add	x20, x20, #0x1
0000000000559b48	subs	x22, x22, #0x1
0000000000559b4c	b.ne	0x559b1c
0000000000559b50	ldr	x20, [sp, #0x30]
0000000000559b54	adrp	x21, 984 ; 0x931000
0000000000559b58	add	x21, x21, #0x55 ; literal pool for: "Setting the modificaton of bond number %d to %s\n"
0000000000559b5c	tbnz	w8, #0x0, 0x559e58
0000000000559b60	add	x0, sp, #0x4c0
0000000000559b64	bl	0x88943c ; symbol stub for: _atoi
0000000000559b68	mov	x22, x0
0000000000559b6c	ldp	x9, x8, [sp, #0x80]
0000000000559b70	cmp	x9, x8
0000000000559b74	b.hs	0x559bbc
0000000000559b78	str	w22, [x9], #0x4
0000000000559b7c	str	x9, [sp, #0x80]
0000000000559b80	b	0x559d1c
0000000000559b84	bl	__Z25StructureToName_GetConfigv
0000000000559b88	add	x8, sp, #0x4d0
0000000000559b8c	str	x8, [sp]
0000000000559b90	adrp	x1, 983 ; 0x930000
0000000000559b94	add	x1, x1, #0xfb5 ; literal pool for: "The modification directive %s has no comma separator, skipping.\n"
0000000000559b98	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000559b9c	b	0x559e68
0000000000559ba0	ldrb	w8, [sp, #0x4d0]
0000000000559ba4	cmp	w8, #0x61
0000000000559ba8	b.eq	0x559c0c
0000000000559bac	cmp	w8, #0x62
0000000000559bb0	b.ne	0x559d1c
0000000000559bb4	mov	w8, #0x27
0000000000559bb8	b	0x559c10
0000000000559bbc	ldr	x0, [sp, #0x78]
0000000000559bc0	sub	x10, x9, x0
0000000000559bc4	asr	x20, x10, #2
0000000000559bc8	add	x10, x20, #0x1
0000000000559bcc	lsr	x11, x10, #62
0000000000559bd0	cbnz	x11, 0x559f9c
0000000000559bd4	sub	x8, x8, x0
0000000000559bd8	asr	x11, x8, #1
0000000000559bdc	cmp	x11, x10
0000000000559be0	csel	x10, x11, x10, hi
0000000000559be4	mov	x11, #0x7ffffffffffffffc
0000000000559be8	cmp	x8, x11
0000000000559bec	mov	x8, #0x3fffffffffffffff
0000000000559bf0	csel	x1, x10, x8, lo
0000000000559bf4	cbz	x1, 0x559ce4
0000000000559bf8	ldr	x0, [sp, #0x38]
0000000000559bfc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000559c00	mov	x8, x0
0000000000559c04	ldp	x0, x9, [sp, #0x78]
0000000000559c08	b	0x559ce8
0000000000559c0c	mov	w8, #0x26
0000000000559c10	ldr	x0, [sp, #0x28]
0000000000559c14	ldr	x9, [x0]
0000000000559c18	ldr	x8, [x9, x8, lsl #3]
0000000000559c1c	blr	x8
0000000000559c20	mov	x20, x0
0000000000559c24	cmp	w0, #0x1
0000000000559c28	b.lt	0x559d1c
0000000000559c2c	mov	x22, x20
0000000000559c30	sub	w20, w20, #0x1
0000000000559c34	ldp	x9, x8, [sp, #0x80]
0000000000559c38	cmp	x9, x8
0000000000559c3c	b.eq	0x559c4c
0000000000559c40	str	w20, [x9], #0x4
0000000000559c44	str	x9, [sp, #0x80]
0000000000559c48	b	0x559cd8
0000000000559c4c	ldr	x0, [sp, #0x78]
0000000000559c50	sub	x8, x9, x0
0000000000559c54	asr	x21, x8, #2
0000000000559c58	add	x10, x21, #0x1
0000000000559c5c	lsr	x11, x10, #62
0000000000559c60	cbnz	x11, 0x559f90
0000000000559c64	asr	x11, x8, #1
0000000000559c68	cmp	x11, x10
0000000000559c6c	csel	x10, x11, x10, hi
0000000000559c70	mov	x11, #0x7ffffffffffffffc
0000000000559c74	cmp	x8, x11
0000000000559c78	mov	x8, #0x3fffffffffffffff
0000000000559c7c	csel	x1, x10, x8, lo
0000000000559c80	cbz	x1, 0x559c98
0000000000559c84	ldr	x0, [sp, #0x38]
0000000000559c88	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000559c8c	mov	x8, x0
0000000000559c90	ldp	x0, x9, [sp, #0x78]
0000000000559c94	b	0x559c9c
0000000000559c98	mov	x8, #0x0
0000000000559c9c	add	x10, x8, x21, lsl #2
0000000000559ca0	mov	x11, x10
0000000000559ca4	str	w20, [x11], #0x4
0000000000559ca8	adrp	x21, 984 ; 0x931000
0000000000559cac	add	x21, x21, #0x55 ; literal pool for: "Setting the modificaton of bond number %d to %s\n"
0000000000559cb0	cmp	x9, x0
0000000000559cb4	b.eq	0x559cc4
0000000000559cb8	ldr	w12, [x9, #-0x4]!
0000000000559cbc	str	w12, [x10, #-0x4]!
0000000000559cc0	b	0x559cb0
0000000000559cc4	add	x8, x8, x1, lsl #2
0000000000559cc8	stp	x10, x11, [sp, #0x78]
0000000000559ccc	str	x8, [sp, #0x88]
0000000000559cd0	cbz	x0, 0x559cd8
0000000000559cd4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000559cd8	cmp	w22, #0x1
0000000000559cdc	b.gt	0x559c2c
0000000000559ce0	b	0x559d1c
0000000000559ce4	mov	x8, #0x0
0000000000559ce8	add	x10, x8, x20, lsl #2
0000000000559cec	mov	x11, x10
0000000000559cf0	str	w22, [x11], #0x4
0000000000559cf4	cmp	x9, x0
0000000000559cf8	b.eq	0x559d08
0000000000559cfc	ldr	w12, [x9, #-0x4]!
0000000000559d00	str	w12, [x10, #-0x4]!
0000000000559d04	b	0x559cf4
0000000000559d08	add	x8, x8, x1, lsl #2
0000000000559d0c	stp	x10, x11, [sp, #0x78]
0000000000559d10	str	x8, [sp, #0x88]
0000000000559d14	cbz	x0, 0x559d1c
0000000000559d18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000559d1c	add	x0, sp, #0xc0
0000000000559d20	mov	w1, #0x400
0000000000559d24	bl	0x889454 ; symbol stub for: _bzero
0000000000559d28	add	x8, x27, #0x1
0000000000559d2c	str	x8, [sp]
0000000000559d30	add	x0, sp, #0xc0
0000000000559d34	mov	w1, #0x400
0000000000559d38	adrp	x2, 956 ; 0x915000
0000000000559d3c	add	x2, x2, #0xdd5 ; literal pool for: "%s"
0000000000559d40	bl	0x889940 ; symbol stub for: _snprintf
0000000000559d44	ldp	x22, x8, [sp, #0x78]
0000000000559d48	cmp	x22, x8
0000000000559d4c	ldr	x20, [sp, #0x30]
0000000000559d50	adrp	x27, 984 ; 0x931000
0000000000559d54	add	x27, x27, #0x24 ; literal pool for: "Setting the modificaton of atom number %d to %s\n"
0000000000559d58	b.eq	0x559e58
0000000000559d5c	ldrb	w8, [sp, #0x4d0]
0000000000559d60	cmp	w8, #0x62
0000000000559d64	b.eq	0x559dc0
0000000000559d68	cmp	w8, #0x61
0000000000559d6c	b.ne	0x559e30
0000000000559d70	bl	__Z25StructureToName_GetConfigv
0000000000559d74	ldr	w8, [x22]
0000000000559d78	stp	x8, x25, [sp]
0000000000559d7c	mov	x1, x27
0000000000559d80	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000559d84	add	x0, sp, #0x40
0000000000559d88	add	x1, sp, #0xc0
0000000000559d8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000559d90	ldr	w8, [x22]
0000000000559d94	str	w8, [sp, #0x58]
0000000000559d98	ldr	q0, [sp, #0x40]
0000000000559d9c	str	q0, [x26]
0000000000559da0	ldr	x8, [sp, #0x50]
; ... (truncated 177 instructions)
```

### `StructName::OpenTextFileForReading(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10StructName22OpenTextFileForReadingERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：248 行

```asm
000000000055a2e4	sub	sp, sp, #0xb0
000000000055a2e8	stp	x22, x21, [sp, #0x80]
000000000055a2ec	stp	x20, x19, [sp, #0x90]
000000000055a2f0	stp	x29, x30, [sp, #0xa0]
000000000055a2f4	add	x29, sp, #0xa0
000000000055a2f8	mov	x19, x1
000000000055a2fc	mov	x21, x0
000000000055a300	adrp	x8, 1098 ; 0x9a4000
000000000055a304	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000055a308	ldr	x8, [x8]
000000000055a30c	stur	x8, [x29, #-0x28]
000000000055a310	ldrb	w8, [x0, #0x30f]
000000000055a314	sxtb	w9, w8
000000000055a318	ldr	x10, [x0, #0x300]
000000000055a31c	cmp	w9, #0x0
000000000055a320	csel	x20, x10, x8, lt
000000000055a324	add	x1, x20, #0x1
000000000055a328	sub	x22, x29, #0x40
000000000055a32c	sub	x0, x29, #0x40
000000000055a330	add	x2, sp, #0x50
000000000055a334	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000055a338	ldursb	w8, [x29, #-0x29]
000000000055a33c	ldur	x9, [x29, #-0x40]
000000000055a340	cmp	w8, #0x0
000000000055a344	csel	x22, x9, x22, lt
000000000055a348	cbz	x20, 0x55a36c
000000000055a34c	add	x8, x21, #0x2f8
000000000055a350	ldrsb	w9, [x21, #0x30f]
000000000055a354	ldr	x10, [x21, #0x2f8]
000000000055a358	cmp	w9, #0x0
000000000055a35c	csel	x1, x10, x8, lt
000000000055a360	mov	x0, x22
000000000055a364	mov	x2, x20
000000000055a368	bl	0x889694 ; symbol stub for: _memmove
000000000055a36c	mov	w8, #0x2f
000000000055a370	strh	w8, [x22, x20]
000000000055a374	ldrb	w8, [x19, #0x17]
000000000055a378	sxtb	w9, w8
000000000055a37c	ldp	x10, x11, [x19]
000000000055a380	cmp	w9, #0x0
000000000055a384	csel	x1, x10, x19, lt
000000000055a388	csel	x2, x11, x8, lt
000000000055a38c	sub	x0, x29, #0x40
000000000055a390	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000055a394	ldr	q0, [x0]
000000000055a398	ldr	x8, [x0, #0x10]
000000000055a39c	str	x8, [sp, #0x10]
000000000055a3a0	str	q0, [sp]
000000000055a3a4	stp	xzr, xzr, [x0, #0x8]
000000000055a3a8	str	xzr, [x0]
000000000055a3ac	adrp	x1, 983 ; 0x931000
000000000055a3b0	add	x1, x1, #0x48f ; literal pool for: ".txt"
000000000055a3b4	mov	x0, sp
000000000055a3b8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000055a3bc	ldr	q0, [x0]
000000000055a3c0	ldr	x8, [x0, #0x10]
000000000055a3c4	str	x8, [sp, #0x40]
000000000055a3c8	str	q0, [sp, #0x30]
000000000055a3cc	stp	xzr, xzr, [x0, #0x8]
000000000055a3d0	str	xzr, [x0]
000000000055a3d4	ldrsb	w8, [sp, #0x17]
000000000055a3d8	tbz	w8, #0x1f, 0x55a3e4
000000000055a3dc	ldr	x0, [sp]
000000000055a3e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a3e4	ldursb	w8, [x29, #-0x29]
000000000055a3e8	tbz	w8, #0x1f, 0x55a3f4
000000000055a3ec	ldur	x0, [x29, #-0x40]
000000000055a3f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a3f4	ldrsb	w8, [sp, #0x47]
000000000055a3f8	ldr	x9, [sp, #0x30]
000000000055a3fc	cmp	w8, #0x0
000000000055a400	add	x8, sp, #0x30
000000000055a404	csel	x0, x9, x8, lt
000000000055a408	adrp	x1, 955 ; 0x915000
000000000055a40c	add	x1, x1, #0x4a5 ; literal pool for: "r"
000000000055a410	bl	0x889538 ; symbol stub for: _fopen
000000000055a414	mov	x20, x0
000000000055a418	cbnz	x0, 0x55a518
000000000055a41c	adrp	x0, 983 ; 0x931000
000000000055a420	add	x0, x0, #0x494 ; literal pool for: "../"
000000000055a424	mov	x8, sp
000000000055a428	add	x1, sp, #0x30
000000000055a42c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000055a430	ldrsb	w8, [sp, #0x47]
000000000055a434	tbz	w8, #0x1f, 0x55a440
000000000055a438	ldr	x0, [sp, #0x30]
000000000055a43c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a440	ldr	q0, [sp]
000000000055a444	str	q0, [sp, #0x30]
000000000055a448	ldr	x8, [sp, #0x10]
000000000055a44c	str	x8, [sp, #0x40]
000000000055a450	ldrsb	w8, [sp, #0x47]
000000000055a454	ldr	x9, [sp, #0x30]
000000000055a458	cmp	w8, #0x0
000000000055a45c	add	x8, sp, #0x30
000000000055a460	csel	x0, x9, x8, lt
000000000055a464	adrp	x1, 955 ; 0x915000
000000000055a468	add	x1, x1, #0x4a5 ; literal pool for: "r"
000000000055a46c	bl	0x889538 ; symbol stub for: _fopen
000000000055a470	mov	x20, x0
000000000055a474	cbnz	x0, 0x55a518
000000000055a478	adrp	x0, 973 ; 0x927000
000000000055a47c	add	x0, x0, #0xac8 ; literal pool for: "./"
000000000055a480	mov	x8, sp
000000000055a484	mov	x1, x19
000000000055a488	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000055a48c	adrp	x1, 983 ; 0x931000
000000000055a490	add	x1, x1, #0x48f ; literal pool for: ".txt"
000000000055a494	mov	x0, sp
000000000055a498	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000055a49c	ldp	x20, x8, [x0]
000000000055a4a0	stur	x8, [x29, #-0x40]
000000000055a4a4	ldur	x8, [x0, #0xf]
000000000055a4a8	stur	x8, [x29, #-0x39]
000000000055a4ac	ldrb	w21, [x0, #0x17]
000000000055a4b0	stp	xzr, xzr, [x0, #0x8]
000000000055a4b4	str	xzr, [x0]
000000000055a4b8	ldrsb	w8, [sp, #0x47]
000000000055a4bc	tbz	w8, #0x1f, 0x55a4c8
000000000055a4c0	ldr	x0, [sp, #0x30]
000000000055a4c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a4c8	ldur	x8, [x29, #-0x40]
000000000055a4cc	stp	x20, x8, [sp, #0x30]
000000000055a4d0	ldur	x8, [x29, #-0x39]
000000000055a4d4	stur	x8, [sp, #0x3f]
000000000055a4d8	strb	w21, [sp, #0x47]
000000000055a4dc	ldrsb	w8, [sp, #0x17]
000000000055a4e0	tbz	w8, #0x1f, 0x55a4f4
000000000055a4e4	ldr	x0, [sp]
000000000055a4e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a4ec	ldrb	w21, [sp, #0x47]
000000000055a4f0	ldr	x20, [sp, #0x30]
000000000055a4f4	sxtb	w8, w21
000000000055a4f8	cmp	w8, #0x0
000000000055a4fc	add	x8, sp, #0x30
000000000055a500	csel	x0, x20, x8, lt
000000000055a504	adrp	x1, 955 ; 0x915000
000000000055a508	add	x1, x1, #0x4a5 ; literal pool for: "r"
000000000055a50c	bl	0x889538 ; symbol stub for: _fopen
000000000055a510	mov	x20, x0
000000000055a514	cbz	x0, 0x55a55c
000000000055a518	ldrsb	w8, [sp, #0x47]
000000000055a51c	tbz	w8, #0x1f, 0x55a528
000000000055a520	ldr	x0, [sp, #0x30]
000000000055a524	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a528	ldur	x8, [x29, #-0x28]
000000000055a52c	adrp	x9, 1098 ; 0x9a4000
000000000055a530	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000055a534	ldr	x9, [x9]
000000000055a538	cmp	x9, x8
000000000055a53c	b.ne	0x55a558
000000000055a540	mov	x0, x20
000000000055a544	ldp	x29, x30, [sp, #0xa0]
000000000055a548	ldp	x20, x19, [sp, #0x90]
000000000055a54c	ldp	x22, x21, [sp, #0x80]
000000000055a550	add	sp, sp, #0xb0
000000000055a554	ret
000000000055a558	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000055a55c	adrp	x8, 1126 ; 0x9c0000
000000000055a560	add	x8, x8, #0xf8
000000000055a564	add	x8, x8, #0x10
000000000055a568	str	x8, [sp]
000000000055a56c	stp	xzr, xzr, [sp, #0x18]
000000000055a570	str	xzr, [sp, #0x10]
000000000055a574	mov	w8, #0x270f
000000000055a578	str	w8, [sp, #0x8]
000000000055a57c	adrp	x0, 983 ; 0x931000
000000000055a580	add	x0, x0, #0x498 ; literal pool for: "Unable to open initialization file "
000000000055a584	sub	x8, x29, #0x40
000000000055a588	mov	x1, x19
000000000055a58c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000055a590	adrp	x1, 983 ; 0x931000
000000000055a594	add	x1, x1, #0x4bc ; literal pool for: " for reading."
000000000055a598	sub	x0, x29, #0x40
000000000055a59c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000055a5a0	ldp	x19, x8, [x0]
000000000055a5a4	str	x8, [sp, #0x50]
000000000055a5a8	ldur	x8, [x0, #0xf]
000000000055a5ac	stur	x8, [sp, #0x57]
000000000055a5b0	ldrb	w20, [x0, #0x17]
000000000055a5b4	stp	xzr, xzr, [x0, #0x8]
000000000055a5b8	str	xzr, [x0]
000000000055a5bc	ldrsb	w8, [sp, #0x27]
000000000055a5c0	tbz	w8, #0x1f, 0x55a5cc
000000000055a5c4	ldr	x0, [sp, #0x10]
000000000055a5c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a5cc	ldr	x8, [sp, #0x50]
000000000055a5d0	stp	x19, x8, [sp, #0x10]
000000000055a5d4	ldur	x8, [sp, #0x57]
000000000055a5d8	stur	x8, [sp, #0x1f]
000000000055a5dc	strb	w20, [sp, #0x27]
000000000055a5e0	ldursb	w8, [x29, #-0x29]
000000000055a5e4	tbz	w8, #0x1f, 0x55a5f0
000000000055a5e8	ldur	x0, [x29, #-0x40]
000000000055a5ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a5f0	mov	w0, #0x28
000000000055a5f4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000055a5f8	mov	x20, x0
000000000055a5fc	mov	x1, sp
000000000055a600	bl	__ZN11SNExceptionC1ERKS_
000000000055a604	adrp	x1, 1126 ; 0x9c0000
000000000055a608	add	x1, x1, #0xe0
000000000055a60c	adrp	x2, -1111 ; 0x103000
000000000055a610	add	x2, x2, #0xf3c
000000000055a614	mov	x0, x20
000000000055a618	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000055a61c	brk	#0x1
000000000055a620	b	0x55a64c
000000000055a624	mov	x19, x0
000000000055a628	mov	x0, x20
000000000055a62c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000055a630	b	0x55a650
000000000055a634	mov	x19, x0
000000000055a638	ldursb	w8, [x29, #-0x29]
000000000055a63c	tbz	w8, #0x1f, 0x55a650
000000000055a640	ldur	x0, [x29, #-0x40]
000000000055a644	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a648	b	0x55a650
000000000055a64c	mov	x19, x0
000000000055a650	mov	x0, sp
000000000055a654	bl	__ZN11SNExceptionD2Ev
000000000055a658	b	0x55a6ac
000000000055a65c	mov	x19, x0
000000000055a660	ldrsb	w8, [sp, #0x17]
000000000055a664	tbz	w8, #0x1f, 0x55a6ac
000000000055a668	ldr	x0, [sp]
000000000055a66c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a670	b	0x55a6ac
000000000055a674	b	0x55a6a8
000000000055a678	b	0x55a6a8
000000000055a67c	mov	x19, x0
000000000055a680	ldrsb	w8, [sp, #0x17]
000000000055a684	tbz	w8, #0x1f, 0x55a698
000000000055a688	ldr	x0, [sp]
000000000055a68c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a690	b	0x55a698
000000000055a694	mov	x19, x0
000000000055a698	ldursb	w8, [x29, #-0x29]
000000000055a69c	tbz	w8, #0x1f, 0x55a6bc
000000000055a6a0	ldur	x0, [x29, #-0x40]
000000000055a6a4	b	0x55a6b8
000000000055a6a8	mov	x19, x0
000000000055a6ac	ldrsb	w8, [sp, #0x47]
000000000055a6b0	tbz	w8, #0x1f, 0x55a6bc
000000000055a6b4	ldr	x0, [sp, #0x30]
000000000055a6b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055a6bc	mov	x0, x19
000000000055a6c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::GetQueryGroupConfig(char const*, molecularBaseType const&, char const*)`

- **符号原名**：`__ZN10StructName19GetQueryGroupConfigEPKcRK17molecularBaseTypeS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：232 行

```asm
00000000005586ac	stp	x28, x27, [sp, #-0x50]!
00000000005586b0	stp	x24, x23, [sp, #0x10]
00000000005586b4	stp	x22, x21, [sp, #0x20]
00000000005586b8	stp	x20, x19, [sp, #0x30]
00000000005586bc	stp	x29, x30, [sp, #0x40]
00000000005586c0	add	x29, sp, #0x40
00000000005586c4	sub	sp, sp, #0x9e0
00000000005586c8	mov	x22, x3
00000000005586cc	mov	x20, x2
00000000005586d0	mov	x21, x1
00000000005586d4	mov	x23, x0
00000000005586d8	adrp	x8, 1100 ; 0x9a4000
00000000005586dc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005586e0	ldr	x8, [x8]
00000000005586e4	stur	x8, [x29, #-0x48]
00000000005586e8	bl	__Z25StructureToName_GetConfigv
00000000005586ec	str	x21, [sp]
00000000005586f0	adrp	x1, 984 ; 0x930000
00000000005586f4	add	x1, x1, #0xe29 ; literal pool for: "Getting an ABAS pointer from string: %s\n"
00000000005586f8	bl	__Z10DebugPrintPK8SNConfigPKcz
00000000005586fc	mov	x0, x21
0000000000558700	mov	w1, #0x7c
0000000000558704	bl	0x889b50 ; symbol stub for: _strchr
0000000000558708	cbz	x0, 0x558790
000000000055870c	mov	x24, x0
0000000000558710	add	x19, sp, #0x5d8
0000000000558714	add	x0, sp, #0x5d8
0000000000558718	mov	w1, #0x400
000000000055871c	bl	0x889454 ; symbol stub for: _bzero
0000000000558720	subs	x2, x24, x21
0000000000558724	b.eq	0x558734
0000000000558728	add	x0, sp, #0x5d8
000000000055872c	mov	x1, x21
0000000000558730	bl	0x889688 ; symbol stub for: _memcpy
0000000000558734	bl	__Z25StructureToName_GetConfigv
0000000000558738	str	x19, [sp]
000000000055873c	adrp	x1, 984 ; 0x930000
0000000000558740	add	x1, x1, #0xe52 ; literal pool for: "Getting a molecule from smiles string: %s\n"
0000000000558744	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000558748	add	x0, sp, #0x40
000000000055874c	add	x1, sp, #0x5d8
0000000000558750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000558754	add	x0, sp, #0x40
0000000000558758	mov	w1, #0x20
000000000055875c	mov	x2, #0x0
0000000000558760	mov	x3, #0x0
0000000000558764	mov	w4, #0x10
0000000000558768	bl	__Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
000000000055876c	cbz	x0, 0x558814
0000000000558770	adrp	x1, 1130 ; 0x9c2000
0000000000558774	add	x1, x1, #0x98
0000000000558778	adrp	x2, 1149 ; 0x9d5000
000000000055877c	add	x2, x2, #0xc68
0000000000558780	mov	x3, #0x0
0000000000558784	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000558788	mov	x19, x0
000000000055878c	b	0x558818
0000000000558790	cbz	x22, 0x558950
0000000000558794	mov	w0, #0x688
0000000000558798	bl	0x889298 ; symbol stub for: __Znwm
000000000055879c	mov	x24, x0
00000000005587a0	add	x19, sp, #0x40
00000000005587a4	add	x0, sp, #0x40
00000000005587a8	mov	x1, x22
00000000005587ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005587b0	add	x0, x23, #0x298
00000000005587b4	str	x19, [sp, #0x5d8]
00000000005587b8	adrp	x2, 1100 ; 0x9a4000
00000000005587bc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005587c0	add	x1, sp, #0x40
00000000005587c4	add	x3, sp, #0x5d8
00000000005587c8	add	x4, sp, #0x20
00000000005587cc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
00000000005587d0	ldr	x19, [x0, #0x38]
00000000005587d4	add	x0, sp, #0x5d8
00000000005587d8	mov	x1, x22
00000000005587dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005587e0	add	x2, sp, #0x5d8
00000000005587e4	mov	x0, x24
00000000005587e8	mov	x1, x19
00000000005587ec	bl	__ZN18SNQueryGroupConfigC1EPFvP12SNQueryGroupERKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE
00000000005587f0	ldrsb	w8, [sp, #0x5ef]
00000000005587f4	tbz	w8, #0x1f, 0x558800
00000000005587f8	ldr	x0, [sp, #0x5d8]
00000000005587fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558800	ldrsb	w8, [sp, #0x57]
0000000000558804	tbz	w8, #0x1f, 0x558918
0000000000558808	ldr	x0, [sp, #0x40]
000000000055880c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558810	b	0x558918
0000000000558814	mov	x19, #0x0
0000000000558818	ldrsb	w8, [sp, #0x57]
000000000055881c	tbnz	w8, #0x1f, 0x558828
0000000000558820	cbnz	x19, 0x55883c
0000000000558824	b	0x558834
0000000000558828	ldr	x0, [sp, #0x40]
000000000055882c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558830	cbnz	x19, 0x55883c
0000000000558834	mov	w0, #0x402
0000000000558838	bl	__Z16ThrowSNExceptioni
000000000055883c	bl	__Z25StructureToName_GetConfigv
0000000000558840	str	x21, [sp]
0000000000558844	adrp	x1, 984 ; 0x930000
0000000000558848	add	x1, x1, #0xe7d ; literal pool for: "Adding the molecule built from smiles %s to this map.\n"
000000000055884c	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000558850	add	x0, sp, #0x40
0000000000558854	bl	__ZN22SNQueryGroupConfigOptsC1Ev
0000000000558858	add	x2, x24, #0x1
000000000055885c	add	x3, sp, #0x40
0000000000558860	mov	x0, x23
0000000000558864	mov	x1, x19
0000000000558868	bl	__ZN10StructName25ProcessMolecularQueryModsEP10ccMoleculePKcR22SNQueryGroupConfigOpts
000000000055886c	stp	xzr, xzr, [sp, #0x20]
0000000000558870	str	xzr, [sp, #0x30]
0000000000558874	cbz	x22, 0x5588d8
0000000000558878	add	x0, sp, #0x8
000000000055887c	mov	x1, x22
0000000000558880	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000558884	ldur	q0, [sp, #0x8]
0000000000558888	str	q0, [sp, #0x20]
000000000055888c	ldr	x8, [sp, #0x18]
0000000000558890	str	x8, [sp, #0x30]
0000000000558894	add	x24, sp, #0x8
0000000000558898	add	x0, sp, #0x8
000000000055889c	mov	x1, x22
00000000005588a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005588a4	add	x0, x23, #0x298
00000000005588a8	str	x24, [sp, #0x5d0]
00000000005588ac	adrp	x2, 1100 ; 0x9a4000
00000000005588b0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005588b4	add	x1, sp, #0x8
00000000005588b8	add	x3, sp, #0x5d0
00000000005588bc	add	x4, sp, #0x5c8
00000000005588c0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
00000000005588c4	ldr	x22, [x0, #0x38]
00000000005588c8	ldrsb	w8, [sp, #0x1f]
00000000005588cc	tbz	w8, #0x1f, 0x5588d8
00000000005588d0	ldr	x0, [sp, #0x8]
00000000005588d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005588d8	mov	w0, #0x688
00000000005588dc	bl	0x889298 ; symbol stub for: __Znwm
00000000005588e0	mov	x24, x0
00000000005588e4	add	x1, sp, #0x40
00000000005588e8	add	x6, sp, #0x20
00000000005588ec	mov	x2, x19
00000000005588f0	mov	x3, x22
00000000005588f4	mov	x4, x20
00000000005588f8	mov	x5, x21
00000000005588fc	bl	__ZN18SNQueryGroupConfigC1ERK22SNQueryGroupConfigOptsP10ccMoleculePFvP12SNQueryGroupERK17molecularBaseTypePKcRKNSt3__112basic_stringIcNSE_11char_traitsIcEENSE_9allocatorIcEEEE
0000000000558900	ldrsb	w8, [sp, #0x37]
0000000000558904	tbz	w8, #0x1f, 0x558910
0000000000558908	ldr	x0, [sp, #0x20]
000000000055890c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558910	add	x0, sp, #0x40
0000000000558914	bl	__ZN22SNQueryGroupConfigOptsD2Ev
0000000000558918	ldur	x8, [x29, #-0x48]
000000000055891c	adrp	x9, 1100 ; 0x9a4000
0000000000558920	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000558924	ldr	x9, [x9]
0000000000558928	cmp	x9, x8
000000000055892c	b.ne	0x55896c
0000000000558930	mov	x0, x24
0000000000558934	add	sp, sp, #0x9e0
0000000000558938	ldp	x29, x30, [sp, #0x40]
000000000055893c	ldp	x20, x19, [sp, #0x30]
0000000000558940	ldp	x22, x21, [sp, #0x20]
0000000000558944	ldp	x24, x23, [sp, #0x10]
0000000000558948	ldp	x28, x27, [sp], #0x50
000000000055894c	ret
0000000000558950	mov	w0, #0x476
0000000000558954	bl	__Z16ThrowSNExceptioni
0000000000558958	mov	w0, #0x688
000000000055895c	bl	0x889298 ; symbol stub for: __Znwm
0000000000558960	mov	x24, x0
0000000000558964	bl	__ZN18SNQueryGroupConfigC2Ev
0000000000558968	b	0x558918
000000000055896c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000558970	b	0x5589a8
0000000000558974	mov	x20, x0
0000000000558978	ldrsb	w8, [sp, #0x5ef]
000000000055897c	tbz	w8, #0x1f, 0x558994
0000000000558980	ldr	x0, [sp, #0x5d8]
0000000000558984	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558988	b	0x558994
000000000055898c	b	0x558990
0000000000558990	mov	x20, x0
0000000000558994	ldrsb	w8, [sp, #0x57]
0000000000558998	tbz	w8, #0x1f, 0x5589ac
000000000055899c	ldr	x0, [sp, #0x40]
00000000005589a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005589a4	b	0x5589ac
00000000005589a8	mov	x20, x0
00000000005589ac	mov	x0, x24
00000000005589b0	b	0x558a24
00000000005589b4	mov	x20, x0
00000000005589b8	ldrsb	w8, [sp, #0x1f]
00000000005589bc	tbz	w8, #0x1f, 0x5589ec
00000000005589c0	ldr	x0, [sp, #0x8]
00000000005589c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005589c8	b	0x5589ec
00000000005589cc	b	0x5589e8
00000000005589d0	b	0x5589e8
00000000005589d4	mov	x20, x0
00000000005589d8	mov	x0, x24
00000000005589dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005589e0	mov	x19, #0x0
00000000005589e4	b	0x5589ec
00000000005589e8	mov	x20, x0
00000000005589ec	ldrsb	w8, [sp, #0x37]
00000000005589f0	tbz	w8, #0x1f, 0x558a04
00000000005589f4	ldr	x0, [sp, #0x20]
00000000005589f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005589fc	b	0x558a04
0000000000558a00	mov	x20, x0
0000000000558a04	add	x0, sp, #0x40
0000000000558a08	bl	__ZN22SNQueryGroupConfigOptsD2Ev
0000000000558a0c	b	0x558a30
0000000000558a10	b	0x558a2c
0000000000558a14	mov	x20, x0
0000000000558a18	ldrsb	w8, [sp, #0x57]
0000000000558a1c	tbz	w8, #0x1f, 0x558a44
0000000000558a20	ldr	x0, [sp, #0x40]
0000000000558a24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558a28	b	0x558a44
0000000000558a2c	mov	x20, x0
0000000000558a30	cbz	x19, 0x558a44
0000000000558a34	ldr	x8, [x19]
0000000000558a38	ldr	x8, [x8, #0x8]
0000000000558a3c	mov	x0, x19
0000000000558a40	blr	x8
0000000000558a44	mov	x0, x20
0000000000558a48	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::LoadAbasList(std::__1::vector<SNQueryGroupConfig*, std::__1::allocator<SNQueryGroupConfig*>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10StructName12LoadAbasListERNSt3__16vectorIP18SNQueryGroupConfigNS0_9allocatorIS3_EEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS4_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：229 行

```asm
0000000000558318	stp	x28, x27, [sp, #-0x60]!
000000000055831c	stp	x26, x25, [sp, #0x10]
0000000000558320	stp	x24, x23, [sp, #0x20]
0000000000558324	stp	x22, x21, [sp, #0x30]
0000000000558328	stp	x20, x19, [sp, #0x40]
000000000055832c	stp	x29, x30, [sp, #0x50]
0000000000558330	add	x29, sp, #0x50
0000000000558334	sub	sp, sp, #0x470
0000000000558338	mov	x19, x1
000000000055833c	mov	x20, x0
0000000000558340	mov	x25, #0x0
0000000000558344	adrp	x8, 1100 ; 0x9a4000
0000000000558348	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000055834c	ldr	x8, [x8]
0000000000558350	add	x21, x1, #0x10
0000000000558354	adrp	x26, 1167 ; 0x9e7000
0000000000558358	add	x26, x26, #0x930
000000000055835c	stur	x8, [x29, #-0x60]
0000000000558360	adrp	x22, 984 ; 0x930000
0000000000558364	add	x22, x22, #0xbfa ; literal pool for: "Adding a new query group configuration to this list.\n"
0000000000558368	mov	w23, #0x6d
000000000055836c	add	x27, sp, #0x20
0000000000558370	ldr	x24, [x26, x25, lsl #3]
0000000000558374	ldrb	w8, [x24]
0000000000558378	cmp	w8, #0x23
000000000055837c	b.eq	0x558378
0000000000558380	cbz	w8, 0x558624
0000000000558384	cmp	w8, #0x21
0000000000558388	b.eq	0x558624
000000000055838c	add	x0, sp, #0x60
0000000000558390	mov	w1, #0x400
0000000000558394	bl	0x889454 ; symbol stub for: _bzero
0000000000558398	add	x0, sp, #0x60
000000000055839c	mov	x1, x24
00000000005583a0	bl	0x889b68 ; symbol stub for: _strcpy
00000000005583a4	stp	xzr, xzr, [sp, #0x40]
00000000005583a8	str	xzr, [sp, #0x50]
00000000005583ac	stp	xzr, xzr, [sp, #0x20]
00000000005583b0	str	xzr, [sp, #0x30]
00000000005583b4	add	x0, sp, #0x60
00000000005583b8	mov	w1, #0x9
00000000005583bc	bl	0x889be0 ; symbol stub for: _strrchr
00000000005583c0	cbz	x0, 0x55846c
00000000005583c4	mov	x24, x0
00000000005583c8	add	x1, x0, #0x1
00000000005583cc	add	x0, sp, #0x8
00000000005583d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005583d4	ldrsb	w8, [sp, #0x37]
00000000005583d8	tbz	w8, #0x1f, 0x5583e4
00000000005583dc	ldr	x0, [sp, #0x20]
00000000005583e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005583e4	ldur	q0, [sp, #0x8]
00000000005583e8	str	q0, [sp, #0x20]
00000000005583ec	ldr	x8, [sp, #0x18]
00000000005583f0	str	x8, [sp, #0x30]
00000000005583f4	add	x0, sp, #0x60
00000000005583f8	bl	0x889ba4 ; symbol stub for: _strlen
00000000005583fc	add	x8, sp, #0x60
0000000000558400	sub	x8, x8, x24
0000000000558404	add	x1, x8, x0
0000000000558408	mov	x0, x24
000000000055840c	bl	0x889454 ; symbol stub for: _bzero
0000000000558410	add	x0, sp, #0x8
0000000000558414	add	x1, sp, #0x60
0000000000558418	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055841c	ldrsb	w8, [sp, #0x57]
0000000000558420	tbz	w8, #0x1f, 0x55842c
0000000000558424	ldr	x0, [sp, #0x40]
0000000000558428	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055842c	ldur	q0, [sp, #0x8]
0000000000558430	str	q0, [sp, #0x40]
0000000000558434	ldr	x8, [sp, #0x18]
0000000000558438	str	x8, [sp, #0x50]
000000000055843c	ldrsb	w8, [sp, #0x37]
0000000000558440	tbnz	w8, #0x1f, 0x55849c
0000000000558444	cmp	w8, #0x4
0000000000558448	b.ne	0x5584c8
000000000055844c	ldr	w8, [sp, #0x20]
0000000000558450	mov	w9, #0x554e
0000000000558454	movk	w9, #0x4c4c, lsl #16
0000000000558458	cmp	w8, w9
000000000055845c	b.ne	0x5584c8
0000000000558460	strb	wzr, [sp, #0x20]
0000000000558464	strb	wzr, [sp, #0x37]
0000000000558468	b	0x5584c8
000000000055846c	add	x0, sp, #0x8
0000000000558470	add	x1, sp, #0x60
0000000000558474	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000558478	ldrsb	w8, [sp, #0x57]
000000000055847c	tbz	w8, #0x1f, 0x558488
0000000000558480	ldr	x0, [sp, #0x40]
0000000000558484	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558488	ldur	q0, [sp, #0x8]
000000000055848c	str	q0, [sp, #0x40]
0000000000558490	ldr	x8, [sp, #0x18]
0000000000558494	str	x8, [sp, #0x50]
0000000000558498	b	0x558510
000000000055849c	ldr	x8, [sp, #0x28]
00000000005584a0	cmp	x8, #0x4
00000000005584a4	b.ne	0x5584c8
00000000005584a8	ldr	x8, [sp, #0x20]
00000000005584ac	ldr	w9, [x8]
00000000005584b0	mov	w10, #0x554e
00000000005584b4	movk	w10, #0x4c4c, lsl #16
00000000005584b8	cmp	w9, w10
00000000005584bc	b.ne	0x5584c8
00000000005584c0	strb	wzr, [x8]
00000000005584c4	str	xzr, [sp, #0x28]
00000000005584c8	ldrsb	w8, [sp, #0x57]
00000000005584cc	tbnz	w8, #0x1f, 0x5584e0
00000000005584d0	cmp	w8, #0x2
00000000005584d4	b.ne	0x558510
00000000005584d8	add	x8, sp, #0x40
00000000005584dc	b	0x5584f0
00000000005584e0	ldr	x8, [sp, #0x48]
00000000005584e4	cmp	x8, #0x2
00000000005584e8	b.ne	0x558510
00000000005584ec	ldr	x8, [sp, #0x40]
00000000005584f0	ldrh	w8, [x8]
00000000005584f4	mov	w9, #0x2928
00000000005584f8	cmp	w8, w9
00000000005584fc	b.ne	0x558510
0000000000558500	add	x0, sp, #0x20
0000000000558504	adrp	x1, 964 ; 0x91c000
0000000000558508	add	x1, x1, #0x47 ; literal pool for: "\"\""
000000000055850c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000558510	bl	__Z25StructureToName_GetConfigv
0000000000558514	mov	x1, x22
0000000000558518	bl	__Z10DebugPrintPK8SNConfigPKcz
000000000055851c	ldrsb	w8, [sp, #0x57]
0000000000558520	ldr	x9, [sp, #0x40]
0000000000558524	cmp	w8, #0x0
0000000000558528	add	x8, sp, #0x40
000000000055852c	csel	x1, x9, x8, lt
0000000000558530	str	w23, [sp, #0x8]
0000000000558534	ldrsb	w8, [sp, #0x37]
0000000000558538	ldr	x9, [sp, #0x20]
000000000055853c	cmp	w8, #0x0
0000000000558540	csel	x3, x9, x27, lt
0000000000558544	add	x2, sp, #0x8
0000000000558548	mov	x0, x20
000000000055854c	bl	__ZN10StructName19GetQueryGroupConfigEPKcRK17molecularBaseTypeS1_
0000000000558550	mov	x24, x0
0000000000558554	ldp	x9, x8, [x19, #0x8]
0000000000558558	cmp	x9, x8
000000000055855c	b.hs	0x55856c
0000000000558560	str	x24, [x9], #0x8
0000000000558564	str	x9, [x19, #0x8]
0000000000558568	b	0x5585fc
000000000055856c	ldr	x10, [x19]
0000000000558570	sub	x9, x9, x10
0000000000558574	asr	x28, x9, #3
0000000000558578	add	x9, x28, #0x1
000000000055857c	lsr	x11, x9, #61
0000000000558580	cbnz	x11, 0x558660
0000000000558584	sub	x8, x8, x10
0000000000558588	asr	x10, x8, #2
000000000055858c	cmp	x10, x9
0000000000558590	csel	x9, x10, x9, hi
0000000000558594	mov	x10, #0x7ffffffffffffff8
0000000000558598	cmp	x8, x10
000000000055859c	mov	x8, #0x1fffffffffffffff
00000000005585a0	csel	x1, x9, x8, lo
00000000005585a4	cbz	x1, 0x5585b4
00000000005585a8	mov	x0, x21
00000000005585ac	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP18SNQueryGroupConfigEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005585b0	b	0x5585b8
00000000005585b4	mov	x0, #0x0
00000000005585b8	add	x9, x0, x28, lsl #3
00000000005585bc	mov	x10, x9
00000000005585c0	str	x24, [x10], #0x8
00000000005585c4	ldp	x11, x8, [x19]
00000000005585c8	cmp	x8, x11
00000000005585cc	b.eq	0x5585e4
00000000005585d0	ldr	x12, [x8, #-0x8]!
00000000005585d4	str	x12, [x9, #-0x8]!
00000000005585d8	cmp	x8, x11
00000000005585dc	b.ne	0x5585d0
00000000005585e0	ldr	x8, [x19]
00000000005585e4	add	x11, x0, x1, lsl #3
00000000005585e8	stp	x9, x10, [x19]
00000000005585ec	str	x11, [x19, #0x10]
00000000005585f0	cbz	x8, 0x5585fc
00000000005585f4	mov	x0, x8
00000000005585f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005585fc	ldrsb	w8, [sp, #0x37]
0000000000558600	tbz	w8, #0x1f, 0x55860c
0000000000558604	ldr	x0, [sp, #0x20]
0000000000558608	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055860c	ldrsb	w8, [sp, #0x57]
0000000000558610	tbz	w8, #0x1f, 0x55861c
0000000000558614	ldr	x0, [sp, #0x40]
0000000000558618	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055861c	add	x25, x25, #0x1
0000000000558620	b	0x558370
0000000000558624	ldur	x8, [x29, #-0x60]
0000000000558628	adrp	x9, 1100 ; 0x9a4000
000000000055862c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000558630	ldr	x9, [x9]
0000000000558634	cmp	x9, x8
0000000000558638	b.ne	0x55865c
000000000055863c	add	sp, sp, #0x470
0000000000558640	ldp	x29, x30, [sp, #0x50]
0000000000558644	ldp	x20, x19, [sp, #0x40]
0000000000558648	ldp	x22, x21, [sp, #0x30]
000000000055864c	ldp	x24, x23, [sp, #0x20]
0000000000558650	ldp	x26, x25, [sp, #0x10]
0000000000558654	ldp	x28, x27, [sp], #0x60
0000000000558658	ret
000000000055865c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000558660	mov	x0, x19
0000000000558664	bl	__ZNKSt3__16vectorIP18SNQueryGroupConfigNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000558668	brk	#0x1
000000000055866c	b	0x558680
0000000000558670	b	0x558680
0000000000558674	b	0x558680
0000000000558678	b	0x558680
000000000055867c	b	0x558680
0000000000558680	mov	x19, x0
0000000000558684	ldrsb	w8, [sp, #0x37]
0000000000558688	tbz	w8, #0x1f, 0x558694
000000000055868c	ldr	x0, [sp, #0x20]
0000000000558690	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558694	ldrsb	w8, [sp, #0x57]
0000000000558698	tbz	w8, #0x1f, 0x5586a4
000000000055869c	ldr	x0, [sp, #0x40]
00000000005586a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005586a4	mov	x0, x19
00000000005586a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::LoadTrivialNameStringComparisons()`

- **符号原名**：`__ZN10StructName32LoadTrivialNameStringComparisonsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
0000000000557b9c	stp	x28, x27, [sp, #-0x60]!
0000000000557ba0	stp	x26, x25, [sp, #0x10]
0000000000557ba4	stp	x24, x23, [sp, #0x20]
0000000000557ba8	stp	x22, x21, [sp, #0x30]
0000000000557bac	stp	x20, x19, [sp, #0x40]
0000000000557bb0	stp	x29, x30, [sp, #0x50]
0000000000557bb4	add	x29, sp, #0x50
0000000000557bb8	sub	sp, sp, #0x480
0000000000557bbc	mov	x20, #0x0
0000000000557bc0	add	x8, x0, #0x250
0000000000557bc4	str	x8, [sp, #0x8]
0000000000557bc8	adrp	x26, 1168 ; 0x9e7000
0000000000557bcc	add	x26, x26, #0x630
0000000000557bd0	adrp	x8, 1101 ; 0x9a4000
0000000000557bd4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000557bd8	ldr	x8, [x8]
0000000000557bdc	add	x9, x0, #0x238
0000000000557be0	str	x9, [sp, #0x10]
0000000000557be4	stur	x8, [x29, #-0x60]
0000000000557be8	adrp	x27, 985 ; 0x930000
0000000000557bec	add	x27, x27, #0xc42 ; literal pool for: "Processing trivial name comparison line: %s\n"
0000000000557bf0	adrp	x22, 985 ; 0x930000
0000000000557bf4	add	x22, x22, #0xc9a ; literal pool for: "Set replName to: %s\n"
0000000000557bf8	add	x19, sp, #0x250
0000000000557bfc	adrp	x23, 985 ; 0x930000
0000000000557c00	add	x23, x23, #0xc85 ; literal pool for: "Set compName to: %s\n"
0000000000557c04	sub	x21, x29, #0x80
0000000000557c08	adrp	x24, 985 ; 0x930000
0000000000557c0c	add	x24, x24, #0xc6f ; literal pool for: "Set matchType to: %s\n"
0000000000557c10	adrp	x25, 985 ; 0x930000
0000000000557c14	add	x25, x25, #0xcaf ; literal pool for: "Invalid switch state reading trivial names.\n"
0000000000557c18	ldr	x26, [x26, x20, lsl #3]
0000000000557c1c	ldrb	w8, [x26]
0000000000557c20	cmp	w8, #0x23
0000000000557c24	b.eq	0x557c20
0000000000557c28	cbz	w8, 0x557e90
0000000000557c2c	str	x20, [sp, #0x18]
0000000000557c30	bl	__Z25StructureToName_GetConfigv
0000000000557c34	str	x26, [sp]
0000000000557c38	mov	x1, x27
0000000000557c3c	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000557c40	mov	w20, #0x0
0000000000557c44	mov	x28, x26
0000000000557c48	mov	x0, x28
0000000000557c4c	mov	w1, #0x3a
0000000000557c50	bl	0x889b50 ; symbol stub for: _strchr
0000000000557c54	mov	x27, x0
0000000000557c58	cmp	w20, #0x2
0000000000557c5c	b.eq	0x557c7c
0000000000557c60	cmp	w20, #0x1
0000000000557c64	b.eq	0x557cf4
0000000000557c68	cbz	w20, 0x557d64
0000000000557c6c	bl	__Z25StructureToName_GetConfigv
0000000000557c70	mov	x1, x25
0000000000557c74	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000557c78	b	0x557c48
0000000000557c7c	movi.2d	v0, #0000000000000000
0000000000557c80	stp	q0, q0, [sp, #0x230]
0000000000557c84	stp	q0, q0, [sp, #0x210]
0000000000557c88	stp	q0, q0, [sp, #0x1f0]
0000000000557c8c	stp	q0, q0, [sp, #0x1d0]
0000000000557c90	stp	q0, q0, [sp, #0x1b0]
0000000000557c94	stp	q0, q0, [sp, #0x190]
0000000000557c98	stp	q0, q0, [sp, #0x170]
0000000000557c9c	stp	q0, q0, [sp, #0x150]
0000000000557ca0	stp	q0, q0, [sp, #0x130]
0000000000557ca4	stp	q0, q0, [sp, #0x110]
0000000000557ca8	stp	q0, q0, [sp, #0xf0]
0000000000557cac	stp	q0, q0, [sp, #0xd0]
0000000000557cb0	stp	q0, q0, [sp, #0xb0]
0000000000557cb4	stp	q0, q0, [sp, #0x90]
0000000000557cb8	stp	q0, q0, [sp, #0x70]
0000000000557cbc	stp	q0, q0, [sp, #0x50]
0000000000557cc0	mov	x0, x26
0000000000557cc4	bl	0x889ba4 ; symbol stub for: _strlen
0000000000557cc8	add	x8, x26, x0
0000000000557ccc	subs	x2, x8, x28
0000000000557cd0	b.eq	0x557ce0
0000000000557cd4	add	x0, sp, #0x50
0000000000557cd8	mov	x1, x28
0000000000557cdc	bl	0x889688 ; symbol stub for: _memcpy
0000000000557ce0	bl	__Z25StructureToName_GetConfigv
0000000000557ce4	add	x8, sp, #0x50
0000000000557ce8	str	x8, [sp]
0000000000557cec	mov	x1, x22
0000000000557cf0	b	0x557d8c
0000000000557cf4	movi.2d	v0, #0000000000000000
0000000000557cf8	str	q0, [sp, #0x440]
0000000000557cfc	str	q0, [sp, #0x430]
0000000000557d00	str	q0, [sp, #0x420]
0000000000557d04	str	q0, [sp, #0x410]
0000000000557d08	stp	q0, q0, [sp, #0x3f0]
0000000000557d0c	stp	q0, q0, [sp, #0x3d0]
0000000000557d10	stp	q0, q0, [sp, #0x3b0]
0000000000557d14	stp	q0, q0, [sp, #0x390]
0000000000557d18	stp	q0, q0, [sp, #0x370]
0000000000557d1c	stp	q0, q0, [sp, #0x350]
0000000000557d20	stp	q0, q0, [sp, #0x330]
0000000000557d24	stp	q0, q0, [sp, #0x310]
0000000000557d28	stp	q0, q0, [sp, #0x2f0]
0000000000557d2c	stp	q0, q0, [sp, #0x2d0]
0000000000557d30	stp	q0, q0, [sp, #0x2b0]
0000000000557d34	stp	q0, q0, [sp, #0x290]
0000000000557d38	stp	q0, q0, [sp, #0x270]
0000000000557d3c	stp	q0, q0, [sp, #0x250]
0000000000557d40	subs	x2, x27, x28
0000000000557d44	b.eq	0x557d54
0000000000557d48	add	x0, sp, #0x250
0000000000557d4c	mov	x1, x28
0000000000557d50	bl	0x889688 ; symbol stub for: _memcpy
0000000000557d54	bl	__Z25StructureToName_GetConfigv
0000000000557d58	str	x19, [sp]
0000000000557d5c	mov	x1, x23
0000000000557d60	b	0x557d8c
0000000000557d64	movi.2d	v0, #0000000000000000
0000000000557d68	stp	q0, q0, [x29, #-0x80]
0000000000557d6c	subs	x2, x27, x28
0000000000557d70	b.eq	0x557d80
0000000000557d74	sub	x0, x29, #0x80
0000000000557d78	mov	x1, x28
0000000000557d7c	bl	0x889688 ; symbol stub for: _memcpy
0000000000557d80	bl	__Z25StructureToName_GetConfigv
0000000000557d84	str	x21, [sp]
0000000000557d88	mov	x1, x24
0000000000557d8c	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000557d90	add	w20, w20, #0x1
0000000000557d94	add	x28, x27, #0x1
0000000000557d98	cbnz	x27, 0x557c48
0000000000557d9c	ldur	w8, [x29, #-0x80]
0000000000557da0	mov	w9, #0x7566
0000000000557da4	movk	w9, #0x6c6c, lsl #16
0000000000557da8	eor	w8, w8, w9
0000000000557dac	ldurb	w9, [x29, #-0x7c]
0000000000557db0	orr	w8, w8, w9
0000000000557db4	cbz	w8, 0x557df4
0000000000557db8	ldur	x8, [x29, #-0x80]
0000000000557dbc	mov	x9, #0x6170
0000000000557dc0	movk	x9, #0x7472, lsl #16
0000000000557dc4	movk	x9, #0x6169, lsl #32
0000000000557dc8	movk	x9, #0x6c, lsl #48
0000000000557dcc	cmp	x8, x9
0000000000557dd0	adrp	x26, 1168 ; 0x9e7000
0000000000557dd4	add	x26, x26, #0x630
0000000000557dd8	b.eq	0x557e4c
0000000000557ddc	mov	w0, #-0x1
0000000000557de0	bl	__Z16ThrowSNExceptioni
0000000000557de4	ldr	x20, [sp, #0x18]
0000000000557de8	adrp	x27, 985 ; 0x930000
0000000000557dec	add	x27, x27, #0xc42 ; literal pool for: "Processing trivial name comparison line: %s\n"
0000000000557df0	b	0x557e44
0000000000557df4	add	x0, sp, #0x20
0000000000557df8	add	x1, sp, #0x250
0000000000557dfc	add	x2, sp, #0x50
0000000000557e00	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006IRA512_cSA_LPv0EEEOT_OT0_
0000000000557e04	add	x1, sp, #0x20
0000000000557e08	ldr	x0, [sp, #0x10]
0000000000557e0c	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS5_IS8_EEE9push_backB8ue170006EOS8_
0000000000557e10	ldrsb	w8, [sp, #0x4f]
0000000000557e14	ldr	x20, [sp, #0x18]
0000000000557e18	adrp	x26, 1168 ; 0x9e7000
0000000000557e1c	add	x26, x26, #0x630
0000000000557e20	tbz	w8, #0x1f, 0x557e2c
0000000000557e24	ldr	x0, [sp, #0x38]
0000000000557e28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000557e2c	ldrsb	w8, [sp, #0x37]
0000000000557e30	adrp	x27, 985 ; 0x930000
0000000000557e34	add	x27, x27, #0xc42 ; literal pool for: "Processing trivial name comparison line: %s\n"
0000000000557e38	tbz	w8, #0x1f, 0x557e44
0000000000557e3c	ldr	x0, [sp, #0x20]
0000000000557e40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000557e44	add	x20, x20, #0x1
0000000000557e48	b	0x557c18
0000000000557e4c	add	x0, sp, #0x20
0000000000557e50	add	x1, sp, #0x250
0000000000557e54	add	x2, sp, #0x50
0000000000557e58	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006IRA512_cSA_LPv0EEEOT_OT0_
0000000000557e5c	add	x1, sp, #0x20
0000000000557e60	ldr	x0, [sp, #0x8]
0000000000557e64	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS5_IS8_EEE9push_backB8ue170006EOS8_
0000000000557e68	ldr	x20, [sp, #0x18]
0000000000557e6c	ldrsb	w8, [sp, #0x4f]
0000000000557e70	adrp	x27, 985 ; 0x930000
0000000000557e74	add	x27, x27, #0xc42 ; literal pool for: "Processing trivial name comparison line: %s\n"
0000000000557e78	tbz	w8, #0x1f, 0x557e84
0000000000557e7c	ldr	x0, [sp, #0x38]
0000000000557e80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000557e84	ldrsb	w8, [sp, #0x37]
0000000000557e88	tbz	w8, #0x1f, 0x557e44
0000000000557e8c	b	0x557e3c
0000000000557e90	ldur	x8, [x29, #-0x60]
0000000000557e94	adrp	x9, 1101 ; 0x9a4000
0000000000557e98	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000557e9c	ldr	x9, [x9]
0000000000557ea0	cmp	x9, x8
0000000000557ea4	b.ne	0x557ec8
0000000000557ea8	add	sp, sp, #0x480
0000000000557eac	ldp	x29, x30, [sp, #0x50]
0000000000557eb0	ldp	x20, x19, [sp, #0x40]
0000000000557eb4	ldp	x22, x21, [sp, #0x30]
0000000000557eb8	ldp	x24, x23, [sp, #0x20]
0000000000557ebc	ldp	x26, x25, [sp, #0x10]
0000000000557ec0	ldp	x28, x27, [sp], #0x60
0000000000557ec4	ret
0000000000557ec8	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000557ecc	b	0x557ed0
0000000000557ed0	mov	x19, x0
0000000000557ed4	add	x0, sp, #0x20
0000000000557ed8	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_ED1Ev
0000000000557edc	mov	x0, x19
0000000000557ee0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::StructName(SNConfig const&)`

- **符号原名**：`__ZN10StructNameC2ERK8SNConfig`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：170 行

```asm
0000000000554868	sub	sp, sp, #0xc0
000000000055486c	stp	x28, x27, [sp, #0x60]
0000000000554870	stp	x26, x25, [sp, #0x70]
0000000000554874	stp	x24, x23, [sp, #0x80]
0000000000554878	stp	x22, x21, [sp, #0x90]
000000000055487c	stp	x20, x19, [sp, #0xa0]
0000000000554880	stp	x29, x30, [sp, #0xb0]
0000000000554884	add	x29, sp, #0xb0
0000000000554888	mov	x24, x1
000000000055488c	mov	x19, x0
0000000000554890	mov	x8, x0
0000000000554894	str	xzr, [x8, #0x8]!
0000000000554898	str	x8, [x0]
000000000055489c	adrp	x8, 1143 ; 0x9cb000
00000000005548a0	add	x8, x8, #0x3d0
00000000005548a4	add	x8, x8, #0x10
00000000005548a8	stp	xzr, x8, [x0, #0x10]
00000000005548ac	mov	x8, x0
00000000005548b0	str	xzr, [x8, #0x20]!
00000000005548b4	str	x8, [sp, #0x50]
00000000005548b8	stp	xzr, xzr, [x0, #0x28]
00000000005548bc	add	x20, x0, #0x38
00000000005548c0	mov	x0, x20
00000000005548c4	mov	w1, #-0x1
00000000005548c8	bl	__ZN5ccSetC1Ei
00000000005548cc	add	x21, x19, #0x90
00000000005548d0	mov	x0, x21
00000000005548d4	mov	w1, #-0x1
00000000005548d8	str	x20, [sp, #0x48]
00000000005548dc	bl	__ZN5ccSetC1Ei
00000000005548e0	add	x22, x19, #0xe8
00000000005548e4	mov	x0, x22
00000000005548e8	mov	w1, #-0x1
00000000005548ec	str	x21, [sp, #0x40]
00000000005548f0	bl	__ZN5ccSetC1Ei
00000000005548f4	add	x0, x19, #0x140
00000000005548f8	mov	w1, #-0x1
00000000005548fc	str	x22, [sp, #0x38]
0000000000554900	bl	__ZN5ccSetC1Ei
0000000000554904	str	x0, [sp, #0x30]
0000000000554908	add	x0, x19, #0x198
000000000055490c	str	x0, [sp, #0x28]
0000000000554910	mov	w1, #-0x1
0000000000554914	bl	__ZN5ccSetC1Ei
0000000000554918	movi.2d	v0, #0000000000000000
000000000055491c	str	q0, [x19, #0x270]
0000000000554920	add	x9, x19, #0x1f0
0000000000554924	add	x8, x19, #0x238
0000000000554928	stp	x8, x9, [sp, #0x18]
000000000055492c	add	x28, x19, #0x250
0000000000554930	add	x26, x19, #0x268
0000000000554934	stp	q0, q0, [x19, #0x1f0]
0000000000554938	add	x8, x19, #0x270
000000000055493c	stp	q0, q0, [x19, #0x210]
0000000000554940	stp	q0, q0, [x19, #0x230]
0000000000554944	str	q0, [x19, #0x250]
0000000000554948	str	xzr, [x19, #0x260]
000000000055494c	add	x27, x19, #0x280
0000000000554950	mov	x9, x27
0000000000554954	str	q0, [x9, #0x8]!
0000000000554958	str	x8, [x19, #0x268]
000000000055495c	str	x9, [x19, #0x280]
0000000000554960	add	x25, x19, #0x298
0000000000554964	add	x8, x19, #0x2a0
0000000000554968	str	q0, [x19, #0x2a0]
000000000055496c	str	x8, [x19, #0x298]
0000000000554970	add	x20, x19, #0x2b0
0000000000554974	mov	x8, x20
0000000000554978	str	q0, [x8, #0x8]!
000000000055497c	str	x8, [x19, #0x2b0]
0000000000554980	add	x21, x19, #0x2c8
0000000000554984	add	x8, x19, #0x2d0
0000000000554988	str	q0, [x19, #0x2d0]
000000000055498c	add	x22, x19, #0x2e0
0000000000554990	mov	x9, x22
0000000000554994	str	q0, [x9, #0x8]!
0000000000554998	str	x8, [x19, #0x2c8]
000000000055499c	str	x9, [x19, #0x2e0]
00000000005549a0	add	x23, x19, #0x2f8
00000000005549a4	str	q0, [x23]
00000000005549a8	add	x0, x19, #0x310
00000000005549ac	str	xzr, [x19, #0x308]
00000000005549b0	mov	x1, x24
00000000005549b4	bl	__ZN8SNConfigC1ERKS_
00000000005549b8	mov	x0, x19
00000000005549bc	ldp	x29, x30, [sp, #0xb0]
00000000005549c0	ldp	x20, x19, [sp, #0xa0]
00000000005549c4	ldp	x22, x21, [sp, #0x90]
00000000005549c8	ldp	x24, x23, [sp, #0x80]
00000000005549cc	ldp	x26, x25, [sp, #0x70]
00000000005549d0	ldp	x28, x27, [sp, #0x60]
00000000005549d4	add	sp, sp, #0xc0
00000000005549d8	ret
00000000005549dc	stp	x25, x26, [sp, #0x8]
00000000005549e0	mov	x24, x0
00000000005549e4	ldrsb	w8, [x19, #0x30f]
00000000005549e8	tbz	w8, #0x1f, 0x5549f4
00000000005549ec	ldr	x0, [x23]
00000000005549f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005549f4	ldr	x1, [x19, #0x2e8]
00000000005549f8	mov	x0, x22
00000000005549fc	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeP22SNFunctionalNameSyntaxEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000554a00	ldr	x1, [x19, #0x2d0]
0000000000554a04	mov	x0, x21
0000000000554a08	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFP6ccAtomP10ccMoleculeiEEENS_19__map_value_compareIS7_SE_NS_4lessIS7_EELb1EEENS5_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
0000000000554a0c	ldr	x1, [x19, #0x2b8]
0000000000554a10	mov	x0, x20
0000000000554a14	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFbP24SNNamedObjectSubstituentRS7_SA_SA_EEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
0000000000554a18	ldr	x1, [x19, #0x2a0]
0000000000554a1c	ldr	x0, [sp, #0x8]
0000000000554a20	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
0000000000554a24	ldr	x1, [x19, #0x288]
0000000000554a28	mov	x0, x27
0000000000554a2c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000554a30	ldr	x1, [x19, #0x270]
0000000000554a34	ldr	x0, [sp, #0x10]
0000000000554a38	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000554a3c	str	x28, [sp, #0x58]
0000000000554a40	add	x0, sp, #0x58
0000000000554a44	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS5_IS8_EEE16__destroy_vectorclB8ue170006Ev
0000000000554a48	ldr	x8, [sp, #0x18]
0000000000554a4c	str	x8, [sp, #0x58]
0000000000554a50	add	x0, sp, #0x58
0000000000554a54	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS5_IS8_EEE16__destroy_vectorclB8ue170006Ev
0000000000554a58	ldr	x0, [x19, #0x220]
0000000000554a5c	cbz	x0, 0x554a68
0000000000554a60	str	x0, [x19, #0x228]
0000000000554a64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000554a68	ldr	x0, [x19, #0x208]
0000000000554a6c	cbz	x0, 0x554a78
0000000000554a70	str	x0, [x19, #0x210]
0000000000554a74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000554a78	ldr	x8, [sp, #0x20]
0000000000554a7c	ldr	x0, [x8]
0000000000554a80	cbz	x0, 0x554a8c
0000000000554a84	str	x0, [x19, #0x1f8]
0000000000554a88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000554a8c	ldr	x0, [sp, #0x28]
0000000000554a90	bl	__ZN5ccSetD1Ev
0000000000554a94	b	0x554a9c
0000000000554a98	mov	x24, x0
0000000000554a9c	ldr	x0, [sp, #0x30]
0000000000554aa0	bl	__ZN5ccSetD1Ev
0000000000554aa4	b	0x554aac
0000000000554aa8	mov	x24, x0
0000000000554aac	ldr	x0, [sp, #0x38]
0000000000554ab0	bl	__ZN5ccSetD1Ev
0000000000554ab4	b	0x554abc
0000000000554ab8	mov	x24, x0
0000000000554abc	ldr	x0, [sp, #0x40]
0000000000554ac0	bl	__ZN5ccSetD1Ev
0000000000554ac4	b	0x554acc
0000000000554ac8	mov	x24, x0
0000000000554acc	ldr	x0, [sp, #0x48]
0000000000554ad0	bl	__ZN5ccSetD1Ev
0000000000554ad4	adrp	x8, 1143 ; 0x9cb000
0000000000554ad8	add	x8, x8, #0x3d0
0000000000554adc	add	x8, x8, #0x10
0000000000554ae0	str	x8, [x19, #0x18]
0000000000554ae4	ldr	x8, [sp, #0x50]
0000000000554ae8	str	x8, [sp, #0x58]
0000000000554aec	add	x0, sp, #0x58
0000000000554af0	bl	__ZNSt3__16vectorI17SNTrivialNameSpecNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000554af4	ldr	x1, [x19, #0x8]
0000000000554af8	mov	x0, x19
0000000000554afc	bl	__ZNSt3__16__treeINS_12__value_typeI15trivialNameType22SNTrivialNameGeneratorEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000554b00	mov	x0, x24
0000000000554b04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000554b08	mov	x24, x0
0000000000554b0c	b	0x554ad4
```

### `StructName::~StructName()`

- **符号原名**：`__ZN10StructNameD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
00000000005578d4	sub	sp, sp, #0x40
00000000005578d8	stp	x22, x21, [sp, #0x10]
00000000005578dc	stp	x20, x19, [sp, #0x20]
00000000005578e0	stp	x29, x30, [sp, #0x30]
00000000005578e4	add	x29, sp, #0x30
00000000005578e8	mov	x19, x0
00000000005578ec	ldr	x21, [x0, #0x2e0]
00000000005578f0	add	x20, x0, #0x2e8
00000000005578f4	cmp	x21, x20
00000000005578f8	b.eq	0x55794c
00000000005578fc	ldr	x0, [x21, #0x28]
0000000000557900	cbz	x0, 0x557910
0000000000557904	ldr	x8, [x0]
0000000000557908	ldr	x8, [x8, #0x8]
000000000055790c	blr	x8
0000000000557910	str	xzr, [x21, #0x28]
0000000000557914	ldr	x9, [x21, #0x8]
0000000000557918	cbz	x9, 0x55792c
000000000055791c	mov	x8, x9
0000000000557920	ldr	x9, [x9]
0000000000557924	cbnz	x9, 0x55791c
0000000000557928	b	0x557940
000000000055792c	ldr	x8, [x21, #0x10]
0000000000557930	ldr	x9, [x8]
0000000000557934	cmp	x9, x21
0000000000557938	mov	x21, x8
000000000055793c	b.ne	0x55792c
0000000000557940	mov	x21, x8
0000000000557944	cmp	x8, x20
0000000000557948	b.ne	0x5578fc
000000000055794c	ldr	x20, [x19, #0x208]
0000000000557950	ldr	x8, [x19, #0x210]
0000000000557954	cmp	x20, x8
0000000000557958	b.eq	0x557984
000000000055795c	ldr	x0, [x20]
0000000000557960	cbz	x0, 0x557974
0000000000557964	ldr	x8, [x0]
0000000000557968	ldr	x8, [x8, #0x8]
000000000055796c	blr	x8
0000000000557970	ldr	x8, [x19, #0x210]
0000000000557974	add	x20, x20, #0x8
0000000000557978	cmp	x20, x8
000000000055797c	b.ne	0x55795c
0000000000557980	ldr	x20, [x19, #0x208]
0000000000557984	str	x20, [x19, #0x210]
0000000000557988	ldr	x21, [x19, #0x220]
000000000055798c	ldr	x8, [x19, #0x228]
0000000000557990	cmp	x21, x8
0000000000557994	b.eq	0x5579c0
0000000000557998	ldr	x0, [x21]
000000000055799c	cbz	x0, 0x5579b0
00000000005579a0	ldr	x8, [x0]
00000000005579a4	ldr	x8, [x8, #0x8]
00000000005579a8	blr	x8
00000000005579ac	ldr	x8, [x19, #0x228]
00000000005579b0	add	x21, x21, #0x8
00000000005579b4	cmp	x21, x8
00000000005579b8	b.ne	0x557998
00000000005579bc	ldr	x21, [x19, #0x220]
00000000005579c0	add	x20, x19, #0x2e0
00000000005579c4	str	x21, [x19, #0x228]
00000000005579c8	adrp	x8, 1132 ; 0x9c3000
00000000005579cc	add	x8, x8, #0xbc0
00000000005579d0	add	x8, x8, #0x10
00000000005579d4	str	x8, [x19, #0x310]
00000000005579d8	ldrsb	w8, [x19, #0x32f]
00000000005579dc	tbz	w8, #0x1f, 0x5579e8
00000000005579e0	ldr	x0, [x19, #0x318]
00000000005579e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005579e8	ldrsb	w8, [x19, #0x30f]
00000000005579ec	tbz	w8, #0x1f, 0x5579f8
00000000005579f0	ldr	x0, [x19, #0x2f8]
00000000005579f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005579f8	ldr	x1, [x19, #0x2e8]
00000000005579fc	mov	x0, x20
0000000000557a00	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeP22SNFunctionalNameSyntaxEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000557a04	add	x0, x19, #0x2c8
0000000000557a08	ldr	x1, [x19, #0x2d0]
0000000000557a0c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFP6ccAtomP10ccMoleculeiEEENS_19__map_value_compareIS7_SE_NS_4lessIS7_EELb1EEENS5_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
0000000000557a10	add	x0, x19, #0x2b0
0000000000557a14	ldr	x1, [x19, #0x2b8]
0000000000557a18	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFbP24SNNamedObjectSubstituentRS7_SA_SA_EEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
0000000000557a1c	add	x0, x19, #0x298
0000000000557a20	ldr	x1, [x19, #0x2a0]
0000000000557a24	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPFvP12SNQueryGroupEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
0000000000557a28	add	x0, x19, #0x280
0000000000557a2c	ldr	x1, [x19, #0x288]
0000000000557a30	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000557a34	add	x0, x19, #0x268
0000000000557a38	ldr	x1, [x19, #0x270]
0000000000557a3c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000557a40	add	x8, x19, #0x250
0000000000557a44	str	x8, [sp, #0x8]
0000000000557a48	add	x0, sp, #0x8
0000000000557a4c	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS5_IS8_EEE16__destroy_vectorclB8ue170006Ev
0000000000557a50	add	x8, x19, #0x238
0000000000557a54	str	x8, [sp, #0x8]
0000000000557a58	add	x0, sp, #0x8
0000000000557a5c	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS5_IS8_EEE16__destroy_vectorclB8ue170006Ev
0000000000557a60	ldr	x0, [x19, #0x220]
0000000000557a64	cbz	x0, 0x557a70
0000000000557a68	str	x0, [x19, #0x228]
0000000000557a6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000557a70	ldr	x0, [x19, #0x208]
0000000000557a74	cbz	x0, 0x557a80
0000000000557a78	str	x0, [x19, #0x210]
0000000000557a7c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000557a80	ldr	x0, [x19, #0x1f0]
0000000000557a84	cbz	x0, 0x557a90
0000000000557a88	str	x0, [x19, #0x1f8]
0000000000557a8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000557a90	add	x0, x19, #0x198
0000000000557a94	bl	__ZN5ccSetD1Ev
0000000000557a98	add	x0, x19, #0x140
0000000000557a9c	bl	__ZN5ccSetD1Ev
0000000000557aa0	add	x0, x19, #0xe8
0000000000557aa4	bl	__ZN5ccSetD1Ev
0000000000557aa8	add	x0, x19, #0x90
0000000000557aac	bl	__ZN5ccSetD1Ev
0000000000557ab0	add	x0, x19, #0x38
0000000000557ab4	bl	__ZN5ccSetD1Ev
0000000000557ab8	adrp	x8, 1140 ; 0x9cb000
0000000000557abc	add	x8, x8, #0x3d0
0000000000557ac0	add	x8, x8, #0x10
0000000000557ac4	str	x8, [x19, #0x18]
0000000000557ac8	add	x8, x19, #0x20
0000000000557acc	str	x8, [sp, #0x8]
0000000000557ad0	add	x0, sp, #0x8
0000000000557ad4	bl	__ZNSt3__16vectorI17SNTrivialNameSpecNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000557ad8	ldr	x1, [x19, #0x8]
0000000000557adc	mov	x0, x19
0000000000557ae0	bl	__ZNSt3__16__treeINS_12__value_typeI15trivialNameType22SNTrivialNameGeneratorEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000557ae4	mov	x0, x19
0000000000557ae8	ldp	x29, x30, [sp, #0x30]
0000000000557aec	ldp	x20, x19, [sp, #0x20]
0000000000557af0	ldp	x22, x21, [sp, #0x10]
0000000000557af4	add	sp, sp, #0x40
0000000000557af8	ret
```

### `StructName::CheckPartialNameMatches(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10StructName23CheckPartialNameMatchesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
0000000000558ba8	stp	x26, x25, [sp, #-0x50]!
0000000000558bac	stp	x24, x23, [sp, #0x10]
0000000000558bb0	stp	x22, x21, [sp, #0x20]
0000000000558bb4	stp	x20, x19, [sp, #0x30]
0000000000558bb8	stp	x29, x30, [sp, #0x40]
0000000000558bbc	add	x29, sp, #0x40
0000000000558bc0	mov	x20, x1
0000000000558bc4	mov	x21, x0
0000000000558bc8	mov	x19, x8
0000000000558bcc	ldr	x8, [x0, #0x250]
0000000000558bd0	ldr	x9, [x0, #0x258]
0000000000558bd4	cmp	x8, x9
0000000000558bd8	b.ne	0x558be4
0000000000558bdc	mov	x0, x21
0000000000558be0	bl	__ZN10StructName32LoadTrivialNameStringComparisonsEv
0000000000558be4	ldr	x23, [x21, #0x250]
0000000000558be8	ldr	x24, [x21, #0x258]
0000000000558bec	cmp	x23, x24
0000000000558bf0	b.eq	0x558c2c
0000000000558bf4	ldrsb	w25, [x20, #0x17]
0000000000558bf8	ldr	x21, [x20]
0000000000558bfc	cmp	w25, #0x0
0000000000558c00	csel	x22, x21, x20, lt
0000000000558c04	ldrsb	w8, [x23, #0x17]
0000000000558c08	mov	x1, x23
0000000000558c0c	tbz	w8, #0x1f, 0x558c14
0000000000558c10	ldr	x1, [x23]
0000000000558c14	mov	x0, x22
0000000000558c18	bl	0x889bf8 ; symbol stub for: _strstr
0000000000558c1c	cbnz	x0, 0x558c50
0000000000558c20	add	x23, x23, #0x30
0000000000558c24	cmp	x23, x24
0000000000558c28	b.ne	0x558c04
0000000000558c2c	adrp	x1, 957 ; 0x915000
0000000000558c30	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000558c34	mov	x0, x19
0000000000558c38	ldp	x29, x30, [sp, #0x40]
0000000000558c3c	ldp	x20, x19, [sp, #0x30]
0000000000558c40	ldp	x22, x21, [sp, #0x20]
0000000000558c44	ldp	x24, x23, [sp, #0x10]
0000000000558c48	ldp	x26, x25, [sp], #0x50
0000000000558c4c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000558c50	tbnz	w25, #0x1f, 0x558c68
0000000000558c54	ldr	q0, [x20]
0000000000558c58	str	q0, [x19]
0000000000558c5c	ldr	x8, [x20, #0x10]
0000000000558c60	str	x8, [x19, #0x10]
0000000000558c64	b	0x558c78
0000000000558c68	ldr	x2, [x20, #0x8]
0000000000558c6c	mov	x0, x19
0000000000558c70	mov	x1, x21
0000000000558c74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000558c78	ldrsb	w8, [x23, #0x17]
0000000000558c7c	mov	x20, x23
0000000000558c80	tbz	w8, #0x1f, 0x558c88
0000000000558c84	ldr	x20, [x23]
0000000000558c88	ldrb	w8, [x19, #0x17]
0000000000558c8c	sxtb	w9, w8
0000000000558c90	ldp	x10, x11, [x19]
0000000000558c94	cmp	w9, #0x0
0000000000558c98	csel	x21, x10, x19, lt
0000000000558c9c	csel	x22, x11, x8, lt
0000000000558ca0	mov	x0, x20
0000000000558ca4	bl	0x889ba4 ; symbol stub for: _strlen
0000000000558ca8	add	x8, x21, x22
0000000000558cac	cbz	x0, 0x558d14
0000000000558cb0	cbz	x22, 0x558d14
0000000000558cb4	ldrb	w10, [x20]
0000000000558cb8	mov	x11, x21
0000000000558cbc	mov	x9, x8
0000000000558cc0	ldrb	w12, [x11]
0000000000558cc4	cmp	w12, w10
0000000000558cc8	b.eq	0x558cdc
0000000000558ccc	add	x11, x11, #0x1
0000000000558cd0	cmp	x11, x8
0000000000558cd4	b.ne	0x558cc0
0000000000558cd8	b	0x558d18
0000000000558cdc	mov	w12, #0x1
0000000000558ce0	cmp	x0, x12
0000000000558ce4	b.eq	0x558d0c
0000000000558ce8	add	x13, x11, x12
0000000000558cec	cmp	x13, x8
0000000000558cf0	b.eq	0x558d18
0000000000558cf4	ldrb	w13, [x13]
0000000000558cf8	ldrb	w14, [x20, x12]
0000000000558cfc	add	x12, x12, #0x1
0000000000558d00	cmp	w13, w14
0000000000558d04	b.eq	0x558ce0
0000000000558d08	b	0x558ccc
0000000000558d0c	mov	x9, x11
0000000000558d10	b	0x558ccc
0000000000558d14	mov	x9, x8
0000000000558d18	sub	x10, x9, x21
0000000000558d1c	cmp	x9, x8
0000000000558d20	ccmp	x0, #0x0, #0x4, eq
0000000000558d24	csinv	x1, x10, xzr, eq
0000000000558d28	add	x2, x1, #0xb
0000000000558d2c	ldr	x8, [x23, #0x18]!
0000000000558d30	ldrb	w9, [x23, #0x17]
0000000000558d34	sxtb	w10, w9
0000000000558d38	ldr	x11, [x23, #0x8]
0000000000558d3c	cmp	w10, #0x0
0000000000558d40	csel	x3, x8, x23, lt
0000000000558d44	csel	x4, x11, x9, lt
0000000000558d48	mov	x0, x19
0000000000558d4c	bl	0x888d64 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmPKcm
0000000000558d50	ldp	x29, x30, [sp, #0x40]
0000000000558d54	ldp	x20, x19, [sp, #0x30]
0000000000558d58	ldp	x22, x21, [sp, #0x20]
0000000000558d5c	ldp	x24, x23, [sp, #0x10]
0000000000558d60	ldp	x26, x25, [sp], #0x50
0000000000558d64	ret
0000000000558d68	mov	x20, x0
0000000000558d6c	ldrsb	w8, [x19, #0x17]
0000000000558d70	tbz	w8, #0x1f, 0x558d7c
0000000000558d74	ldr	x0, [x19]
0000000000558d78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000558d7c	mov	x0, x20
0000000000558d80	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000558d84	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000558d88	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000558d8c	b	0x558be4
```

### `StructName::LoadHantzschWidmanTypes()`

- **符号原名**：`__ZN10StructName23LoadHantzschWidmanTypesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000005546a0	sub	sp, sp, #0xe0
00000000005546a4	stp	x22, x21, [sp, #0xb0]
00000000005546a8	stp	x20, x19, [sp, #0xc0]
00000000005546ac	stp	x29, x30, [sp, #0xd0]
00000000005546b0	add	x29, sp, #0xd0
00000000005546b4	mov	x19, x0
00000000005546b8	add	x20, x0, #0x90
00000000005546bc	mov	x0, x20
00000000005546c0	mov	w1, #0x8
00000000005546c4	mov	w2, #0x1
00000000005546c8	bl	__ZN5ccSet6SetMemEib
00000000005546cc	mov	x0, x20
00000000005546d0	mov	w1, #0x10
00000000005546d4	mov	w2, #0x1
00000000005546d8	bl	__ZN5ccSet6SetMemEib
00000000005546dc	mov	x0, x20
00000000005546e0	mov	w1, #0x22
00000000005546e4	mov	w2, #0x1
00000000005546e8	bl	__ZN5ccSet6SetMemEib
00000000005546ec	mov	x0, x20
00000000005546f0	mov	w1, #0x34
00000000005546f4	mov	w2, #0x1
00000000005546f8	bl	__ZN5ccSet6SetMemEib
00000000005546fc	mov	x0, x20
0000000000554700	mov	w1, #0x53
0000000000554704	mov	w2, #0x1
0000000000554708	bl	__ZN5ccSet6SetMemEib
000000000055470c	mov	x0, x20
0000000000554710	mov	w1, #0x50
0000000000554714	mov	w2, #0x1
0000000000554718	bl	__ZN5ccSet6SetMemEib
000000000055471c	add	x21, x19, #0xe8
0000000000554720	mov	x0, x21
0000000000554724	mov	w1, #0x7
0000000000554728	mov	w2, #0x1
000000000055472c	bl	__ZN5ccSet6SetMemEib
0000000000554730	mov	x0, x21
0000000000554734	mov	w1, #0xe
0000000000554738	mov	w2, #0x1
000000000055473c	bl	__ZN5ccSet6SetMemEib
0000000000554740	mov	x0, x21
0000000000554744	mov	w1, #0x20
0000000000554748	mov	w2, #0x1
000000000055474c	bl	__ZN5ccSet6SetMemEib
0000000000554750	mov	x0, x21
0000000000554754	mov	w1, #0x32
0000000000554758	mov	w2, #0x1
000000000055475c	bl	__ZN5ccSet6SetMemEib
0000000000554760	mov	x0, x21
0000000000554764	mov	w1, #0x52
0000000000554768	mov	w2, #0x1
000000000055476c	bl	__ZN5ccSet6SetMemEib
0000000000554770	add	x22, x19, #0x140
0000000000554774	mov	x0, x22
0000000000554778	mov	w1, #0x5
000000000055477c	mov	w2, #0x1
0000000000554780	bl	__ZN5ccSet6SetMemEib
0000000000554784	mov	x0, x22
0000000000554788	mov	w1, #0x9
000000000055478c	mov	w2, #0x1
0000000000554790	bl	__ZN5ccSet6SetMemEib
0000000000554794	mov	x0, x22
0000000000554798	mov	w1, #0x11
000000000055479c	mov	w2, #0x1
00000000005547a0	bl	__ZN5ccSet6SetMemEib
00000000005547a4	mov	x0, x22
00000000005547a8	mov	w1, #0x23
00000000005547ac	mov	w2, #0x1
00000000005547b0	bl	__ZN5ccSet6SetMemEib
00000000005547b4	mov	x0, x22
00000000005547b8	mov	w1, #0x35
00000000005547bc	mov	w2, #0x1
00000000005547c0	bl	__ZN5ccSet6SetMemEib
00000000005547c4	mov	x0, x22
00000000005547c8	mov	w1, #0xf
00000000005547cc	mov	w2, #0x1
00000000005547d0	bl	__ZN5ccSet6SetMemEib
00000000005547d4	mov	x0, x22
00000000005547d8	mov	w1, #0x21
00000000005547dc	mov	w2, #0x1
00000000005547e0	bl	__ZN5ccSet6SetMemEib
00000000005547e4	mov	x0, x22
00000000005547e8	mov	w1, #0x33
00000000005547ec	mov	w2, #0x1
00000000005547f0	bl	__ZN5ccSet6SetMemEib
00000000005547f4	mov	x8, sp
00000000005547f8	mov	x0, x20
00000000005547fc	mov	x1, x21
0000000000554800	bl	__ZNK5ccSetplERKS_
0000000000554804	add	x8, sp, #0x58
0000000000554808	mov	x0, sp
000000000055480c	mov	x1, x22
0000000000554810	bl	__ZNK5ccSetplERKS_
0000000000554814	add	x0, x19, #0x198
0000000000554818	add	x1, sp, #0x58
000000000055481c	bl	__ZN5ccSetaSERKS_
0000000000554820	add	x0, sp, #0x58
0000000000554824	bl	__ZN5ccSetD1Ev
0000000000554828	mov	x0, sp
000000000055482c	bl	__ZN5ccSetD1Ev
0000000000554830	ldp	x29, x30, [sp, #0xd0]
0000000000554834	ldp	x20, x19, [sp, #0xc0]
0000000000554838	ldp	x22, x21, [sp, #0xb0]
000000000055483c	add	sp, sp, #0xe0
0000000000554840	ret
0000000000554844	mov	x19, x0
0000000000554848	add	x0, sp, #0x58
000000000055484c	bl	__ZN5ccSetD1Ev
0000000000554850	b	0x554858
0000000000554854	mov	x19, x0
0000000000554858	mov	x0, sp
000000000055485c	bl	__ZN5ccSetD1Ev
0000000000554860	mov	x0, x19
0000000000554864	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::WriteTrivialNameStringComparisons(std::__1::basic_ofstream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK10StructName33WriteTrivialNameStringComparisonsERNSt3__114basic_ofstreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：113 行

```asm
0000000000558154	stp	x24, x23, [sp, #-0x40]!
0000000000558158	stp	x22, x21, [sp, #0x10]
000000000055815c	stp	x20, x19, [sp, #0x20]
0000000000558160	stp	x29, x30, [sp, #0x30]
0000000000558164	add	x29, sp, #0x30
0000000000558168	mov	x19, x1
000000000055816c	mov	x20, x0
0000000000558170	ldr	x8, [x0, #0x240]
0000000000558174	ldr	x9, [x0, #0x238]
0000000000558178	sub	x8, x8, x9
000000000055817c	lsr	x8, x8, #4
0000000000558180	mov	w9, #0xaaab
0000000000558184	movk	w9, #0xaaaa, lsl #16
0000000000558188	mul	w8, w8, w9
000000000055818c	ldr	x10, [x0, #0x258]
0000000000558190	ldr	x11, [x0, #0x250]
0000000000558194	sub	x10, x10, x11
0000000000558198	lsr	x10, x10, #4
000000000055819c	madd	w21, w10, w9, w8
00000000005581a0	adrp	x1, 984 ; 0x930000
00000000005581a4	add	x1, x1, #0xbc7 ; literal pool for: "sn_trivial_name_substitutions\n"
00000000005581a8	mov	x0, x19
00000000005581ac	mov	w2, #0x1e
00000000005581b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005581b4	mov	x1, x21
00000000005581b8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000005581bc	adrp	x1, 960 ; 0x918000
00000000005581c0	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000005581c4	mov	w2, #0x1
00000000005581c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005581cc	ldr	x24, [x20, #0x238]
00000000005581d0	ldr	x8, [x20, #0x240]
00000000005581d4	cmp	x24, x8
00000000005581d8	b.eq	0x558268
00000000005581dc	adrp	x21, 984 ; 0x930000
00000000005581e0	add	x21, x21, #0xbe6 ; literal pool for: "full:"
00000000005581e4	adrp	x22, 960 ; 0x918000
00000000005581e8	add	x22, x22, #0x660 ; literal pool for: ":"
00000000005581ec	adrp	x23, 960 ; 0x918000
00000000005581f0	add	x23, x23, #0xff8 ; literal pool for: "\n"
00000000005581f4	mov	x0, x19
00000000005581f8	mov	x1, x21
00000000005581fc	mov	w2, #0x5
0000000000558200	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000558204	ldrb	w8, [x24, #0x17]
0000000000558208	sxtb	w9, w8
000000000055820c	ldp	x10, x11, [x24]
0000000000558210	cmp	w9, #0x0
0000000000558214	csel	x1, x10, x24, lt
0000000000558218	csel	x2, x11, x8, lt
000000000055821c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000558220	mov	x1, x22
0000000000558224	mov	w2, #0x1
0000000000558228	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000055822c	ldr	x8, [x24, #0x18]!
0000000000558230	ldrb	w9, [x24, #0x17]
0000000000558234	sxtb	w10, w9
0000000000558238	ldr	x11, [x24, #0x8]
000000000055823c	cmp	w10, #0x0
0000000000558240	csel	x1, x8, x24, lt
0000000000558244	csel	x2, x11, x9, lt
0000000000558248	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000055824c	mov	x1, x23
0000000000558250	mov	w2, #0x1
0000000000558254	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000558258	add	x24, x24, #0x18
000000000055825c	ldr	x8, [x20, #0x240]
0000000000558260	cmp	x24, x8
0000000000558264	b.ne	0x5581f4
0000000000558268	ldr	x24, [x20, #0x250]
000000000055826c	ldr	x8, [x20, #0x258]
0000000000558270	cmp	x24, x8
0000000000558274	b.eq	0x558304
0000000000558278	adrp	x21, 984 ; 0x930000
000000000055827c	add	x21, x21, #0xbec ; literal pool for: "partial:"
0000000000558280	adrp	x22, 960 ; 0x918000
0000000000558284	add	x22, x22, #0x660 ; literal pool for: ":"
0000000000558288	adrp	x23, 960 ; 0x918000
000000000055828c	add	x23, x23, #0xff8 ; literal pool for: "\n"
0000000000558290	mov	x0, x19
0000000000558294	mov	x1, x21
0000000000558298	mov	w2, #0x8
000000000055829c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005582a0	ldrb	w8, [x24, #0x17]
00000000005582a4	sxtb	w9, w8
00000000005582a8	ldp	x10, x11, [x24]
00000000005582ac	cmp	w9, #0x0
00000000005582b0	csel	x1, x10, x24, lt
00000000005582b4	csel	x2, x11, x8, lt
00000000005582b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005582bc	mov	x1, x22
00000000005582c0	mov	w2, #0x1
00000000005582c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005582c8	ldr	x8, [x24, #0x18]!
00000000005582cc	ldrb	w9, [x24, #0x17]
00000000005582d0	sxtb	w10, w9
00000000005582d4	ldr	x11, [x24, #0x8]
00000000005582d8	cmp	w10, #0x0
00000000005582dc	csel	x1, x8, x24, lt
00000000005582e0	csel	x2, x11, x9, lt
00000000005582e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005582e8	mov	x1, x23
00000000005582ec	mov	w2, #0x1
00000000005582f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005582f4	add	x24, x24, #0x18
00000000005582f8	ldr	x8, [x20, #0x258]
00000000005582fc	cmp	x24, x8
0000000000558300	b.ne	0x558290
0000000000558304	ldp	x29, x30, [sp, #0x30]
0000000000558308	ldp	x20, x19, [sp, #0x20]
000000000055830c	ldp	x22, x21, [sp, #0x10]
0000000000558310	ldp	x24, x23, [sp], #0x40
0000000000558314	ret
```

### `StructName::WriteTrivialNameSpecifications(std::__1::basic_ofstream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK10StructName30WriteTrivialNameSpecificationsERNSt3__114basic_ofstreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：112 行

```asm
0000000000557f94	sub	sp, sp, #0x60
0000000000557f98	stp	x24, x23, [sp, #0x20]
0000000000557f9c	stp	x22, x21, [sp, #0x30]
0000000000557fa0	stp	x20, x19, [sp, #0x40]
0000000000557fa4	stp	x29, x30, [sp, #0x50]
0000000000557fa8	add	x29, sp, #0x50
0000000000557fac	mov	x19, x1
0000000000557fb0	mov	x20, x0
0000000000557fb4	mov	x22, x0
0000000000557fb8	ldr	x9, [x22], #0x8
0000000000557fbc	cmp	x9, x22
0000000000557fc0	b.eq	0x55801c
0000000000557fc4	mov	w21, #0x0
0000000000557fc8	mov	w8, #0xfb53
0000000000557fcc	movk	w8, #0xed4b, lsl #16
0000000000557fd0	ldp	x11, x10, [x9, #0x30]
0000000000557fd4	sub	x10, x10, x11
0000000000557fd8	ldr	x12, [x9, #0x8]
0000000000557fdc	cbz	x12, 0x557ff0
0000000000557fe0	mov	x11, x12
0000000000557fe4	ldr	x12, [x12]
0000000000557fe8	cbnz	x12, 0x557fe0
0000000000557fec	b	0x558004
0000000000557ff0	ldr	x11, [x9, #0x10]
0000000000557ff4	ldr	x12, [x11]
0000000000557ff8	cmp	x12, x9
0000000000557ffc	mov	x9, x11
0000000000558000	b.ne	0x557ff0
0000000000558004	lsr	x9, x10, #3
0000000000558008	madd	w21, w9, w8, w21
000000000055800c	mov	x9, x11
0000000000558010	cmp	x11, x22
0000000000558014	b.ne	0x557fd0
0000000000558018	b	0x558020
000000000055801c	mov	w21, #0x0
0000000000558020	adrp	x1, 984 ; 0x930000
0000000000558024	add	x1, x1, #0xbb5 ; literal pool for: "sn_trivial_names\n"
0000000000558028	mov	x0, x19
000000000055802c	mov	w2, #0x11
0000000000558030	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000558034	mov	x1, x21
0000000000558038	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000055803c	adrp	x1, 960 ; 0x918000
0000000000558040	add	x1, x1, #0xff8 ; literal pool for: "\n"
0000000000558044	mov	w2, #0x1
0000000000558048	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000055804c	ldr	x23, [x20]
0000000000558050	cmp	x23, x22
0000000000558054	b.eq	0x558120
0000000000558058	mov	x21, sp
000000000055805c	adrp	x20, 960 ; 0x918000
0000000000558060	add	x20, x20, #0xff8 ; literal pool for: "\n"
0000000000558064	ldr	x24, [x23, #0x30]
0000000000558068	ldr	x8, [x23, #0x38]
000000000055806c	cmp	x24, x8
0000000000558070	b.eq	0x5580e8
0000000000558074	ldrsb	w8, [x24, #0x6a7]
0000000000558078	tbnz	w8, #0x1f, 0x558094
000000000055807c	add	x8, x24, #0x690
0000000000558080	ldr	q0, [x8]
0000000000558084	ldr	x8, [x8, #0x10]
0000000000558088	str	x8, [sp, #0x10]
000000000055808c	str	q0, [sp]
0000000000558090	b	0x5580a4
0000000000558094	ldr	x1, [x24, #0x690]
0000000000558098	ldr	x2, [x24, #0x698]
000000000055809c	mov	x0, sp
00000000005580a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005580a4	ldrb	w8, [sp, #0x17]
00000000005580a8	sxtb	w9, w8
00000000005580ac	ldp	x10, x11, [sp]
00000000005580b0	cmp	w9, #0x0
00000000005580b4	csel	x1, x10, x21, lt
00000000005580b8	csel	x2, x11, x8, lt
00000000005580bc	mov	x0, x19
00000000005580c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005580c4	mov	x1, x20
00000000005580c8	mov	w2, #0x1
00000000005580cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005580d0	ldrsb	w8, [sp, #0x17]
00000000005580d4	tbz	w8, #0x1f, 0x5580e0
00000000005580d8	ldr	x0, [sp]
00000000005580dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005580e0	add	x24, x24, #0x6d8
00000000005580e4	b	0x558068
00000000005580e8	ldr	x9, [x23, #0x8]
00000000005580ec	cbz	x9, 0x558100
00000000005580f0	mov	x8, x9
00000000005580f4	ldr	x9, [x9]
00000000005580f8	cbnz	x9, 0x5580f0
00000000005580fc	b	0x558114
0000000000558100	ldr	x8, [x23, #0x10]
0000000000558104	ldr	x9, [x8]
0000000000558108	cmp	x9, x23
000000000055810c	mov	x23, x8
0000000000558110	b.ne	0x558100
0000000000558114	mov	x23, x8
0000000000558118	cmp	x8, x22
000000000055811c	b.ne	0x558064
0000000000558120	ldp	x29, x30, [sp, #0x50]
0000000000558124	ldp	x20, x19, [sp, #0x40]
0000000000558128	ldp	x22, x21, [sp, #0x30]
000000000055812c	ldp	x24, x23, [sp, #0x20]
0000000000558130	add	sp, sp, #0x60
0000000000558134	ret
0000000000558138	mov	x19, x0
000000000055813c	ldrsb	w8, [sp, #0x17]
0000000000558140	tbz	w8, #0x1f, 0x55814c
0000000000558144	ldr	x0, [sp]
0000000000558148	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055814c	mov	x0, x19
0000000000558150	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::GetErrorString(int)`

- **符号原名**：`__ZN10StructName14GetErrorStringEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
0000000000555754	sub	sp, sp, #0x140
0000000000555758	stp	x22, x21, [sp, #0x110]
000000000055575c	stp	x20, x19, [sp, #0x120]
0000000000555760	stp	x29, x30, [sp, #0x130]
0000000000555764	add	x29, sp, #0x130
0000000000555768	mov	x20, x1
000000000055576c	mov	x21, x0
0000000000555770	mov	x19, x8
0000000000555774	ldr	x8, [x0, #0x278]
0000000000555778	cbnz	x8, 0x555784
000000000055577c	mov	x0, x21
0000000000555780	bl	__ZN10StructName14LoadErrorCodesEv
0000000000555784	ldr	x9, [x21, #0x270]
0000000000555788	cbz	x9, 0x5557c4
000000000055578c	add	x10, x21, #0x270
0000000000555790	mov	x8, x10
0000000000555794	ldr	w11, [x9, #0x20]
0000000000555798	add	x12, x9, #0x8
000000000055579c	cmp	w11, w20
00000000005557a0	csel	x11, x12, x9, lt
00000000005557a4	csel	x8, x8, x9, lt
00000000005557a8	ldr	x9, [x11]
00000000005557ac	cbnz	x9, 0x555794
00000000005557b0	cmp	x8, x10
00000000005557b4	b.eq	0x5557c4
00000000005557b8	ldr	w9, [x8, #0x20]
00000000005557bc	cmp	w9, w20
00000000005557c0	b.le	0x55587c
00000000005557c4	add	x0, sp, #0x8
00000000005557c8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000005557cc	adrp	x1, 985 ; 0x92e000
00000000005557d0	add	x1, x1, #0x86c ; literal pool for: "Unknown error code ("
00000000005557d4	add	x0, sp, #0x8
00000000005557d8	mov	w2, #0x14
00000000005557dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005557e0	mov	x1, x20
00000000005557e4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000005557e8	adrp	x1, 961 ; 0x916000
00000000005557ec	add	x1, x1, #0x395 ; literal pool for: ")"
00000000005557f0	mov	w2, #0x1
00000000005557f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005557f8	add	x21, sp, #0x8
00000000005557fc	add	x20, x21, #0x8
0000000000555800	mov	x8, x19
0000000000555804	mov	x0, x20
0000000000555808	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000055580c	adrp	x19, 1155 ; 0x9d8000
0000000000555810	add	x19, x19, #0x6c8
0000000000555814	ldr	x8, [x19]
0000000000555818	str	x8, [sp, #0x8]
000000000055581c	ldr	x9, [x19, #0x18]
0000000000555820	ldur	x8, [x8, #-0x18]
0000000000555824	str	x9, [x21, x8]
0000000000555828	adrp	x8, 1155 ; 0x9d8000
000000000055582c	add	x8, x8, #0x750
0000000000555830	add	x8, x8, #0x10
0000000000555834	str	x8, [sp, #0x10]
0000000000555838	ldrsb	w8, [sp, #0x67]
000000000055583c	tbz	w8, #0x1f, 0x555848
0000000000555840	ldr	x0, [sp, #0x50]
0000000000555844	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000555848	mov	x0, x20
000000000055584c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000555850	add	x1, x19, #0x8
0000000000555854	add	x19, sp, #0x8
0000000000555858	add	x0, sp, #0x8
000000000055585c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000555860	add	x0, x19, #0x70
0000000000555864	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000555868	ldp	x29, x30, [sp, #0x130]
000000000055586c	ldp	x20, x19, [sp, #0x120]
0000000000555870	ldp	x22, x21, [sp, #0x110]
0000000000555874	add	sp, sp, #0x140
0000000000555878	ret
000000000055587c	ldrsb	w9, [x8, #0x3f]
0000000000555880	tbnz	w9, #0x1f, 0x555898
0000000000555884	ldr	q0, [x8, #0x28]!
0000000000555888	ldr	x8, [x8, #0x10]
000000000055588c	str	x8, [x19, #0x10]
0000000000555890	str	q0, [x19]
0000000000555894	b	0x555868
0000000000555898	ldp	x1, x2, [x8, #0x28]
000000000055589c	mov	x0, x19
00000000005558a0	ldp	x29, x30, [sp, #0x130]
00000000005558a4	ldp	x20, x19, [sp, #0x120]
00000000005558a8	ldp	x22, x21, [sp, #0x110]
00000000005558ac	add	sp, sp, #0x140
00000000005558b0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005558b4	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000005558b8	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000005558bc	b	0x555784
00000000005558c0	mov	x19, x0
00000000005558c4	add	x0, sp, #0x8
00000000005558c8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000005558cc	mov	x0, x19
00000000005558d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::CheckFullNameMatches(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10StructName20CheckFullNameMatchesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
0000000000558a4c	stp	x26, x25, [sp, #-0x50]!
0000000000558a50	stp	x24, x23, [sp, #0x10]
0000000000558a54	stp	x22, x21, [sp, #0x20]
0000000000558a58	stp	x20, x19, [sp, #0x30]
0000000000558a5c	stp	x29, x30, [sp, #0x40]
0000000000558a60	add	x29, sp, #0x40
0000000000558a64	mov	x20, x1
0000000000558a68	mov	x21, x0
0000000000558a6c	mov	x19, x8
0000000000558a70	ldr	x8, [x0, #0x238]
0000000000558a74	ldr	x9, [x0, #0x240]
0000000000558a78	cmp	x8, x9
0000000000558a7c	b.ne	0x558a88
0000000000558a80	mov	x0, x21
0000000000558a84	bl	__ZN10StructName32LoadTrivialNameStringComparisonsEv
0000000000558a88	ldr	x23, [x21, #0x238]
0000000000558a8c	ldr	x24, [x21, #0x240]
0000000000558a90	cmp	x23, x24
0000000000558a94	b.eq	0x558b24
0000000000558a98	ldrb	w25, [x20, #0x17]
0000000000558a9c	sxtb	w8, w25
0000000000558aa0	cmp	w8, #0x0
0000000000558aa4	ldp	x21, x8, [x20]
0000000000558aa8	csel	x22, x8, x25, lt
0000000000558aac	ldrb	w9, [x23, #0x17]
0000000000558ab0	sxtb	w8, w9
0000000000558ab4	ldr	x10, [x23, #0x8]
0000000000558ab8	cmp	w8, #0x0
0000000000558abc	csel	x9, x10, x9, lt
0000000000558ac0	cmp	x22, x9
0000000000558ac4	b.ne	0x558b18
0000000000558ac8	ldr	x9, [x23]
0000000000558acc	cmp	w8, #0x0
0000000000558ad0	csel	x1, x9, x23, lt
0000000000558ad4	tbnz	w25, #0x7, 0x558b08
0000000000558ad8	cbz	x22, 0x558b48
0000000000558adc	mov	x8, x20
0000000000558ae0	mov	x9, x25
0000000000558ae4	ldrb	w10, [x8]
0000000000558ae8	ldrb	w11, [x1]
0000000000558aec	cmp	w10, w11
0000000000558af0	b.ne	0x558b18
0000000000558af4	add	x8, x8, #0x1
0000000000558af8	add	x1, x1, #0x1
0000000000558afc	subs	x9, x9, #0x1
0000000000558b00	b.ne	0x558ae4
0000000000558b04	b	0x558b48
0000000000558b08	mov	x0, x21
0000000000558b0c	mov	x2, x22
0000000000558b10	bl	0x88967c ; symbol stub for: _memcmp
0000000000558b14	cbz	w0, 0x558b48
0000000000558b18	add	x23, x23, #0x30
0000000000558b1c	cmp	x23, x24
0000000000558b20	b.ne	0x558aac
0000000000558b24	adrp	x1, 957 ; 0x915000
0000000000558b28	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000558b2c	mov	x0, x19
0000000000558b30	ldp	x29, x30, [sp, #0x40]
0000000000558b34	ldp	x20, x19, [sp, #0x30]
0000000000558b38	ldp	x22, x21, [sp, #0x20]
0000000000558b3c	ldp	x24, x23, [sp, #0x10]
0000000000558b40	ldp	x26, x25, [sp], #0x50
0000000000558b44	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000558b48	ldrsb	w8, [x23, #0x2f]
0000000000558b4c	tbnz	w8, #0x1f, 0x558b7c
0000000000558b50	add	x8, x23, #0x18
0000000000558b54	ldr	q0, [x8]
0000000000558b58	ldr	x8, [x8, #0x10]
0000000000558b5c	str	x8, [x19, #0x10]
0000000000558b60	str	q0, [x19]
0000000000558b64	ldp	x29, x30, [sp, #0x40]
0000000000558b68	ldp	x20, x19, [sp, #0x30]
0000000000558b6c	ldp	x22, x21, [sp, #0x20]
0000000000558b70	ldp	x24, x23, [sp, #0x10]
0000000000558b74	ldp	x26, x25, [sp], #0x50
0000000000558b78	ret
0000000000558b7c	ldp	x1, x2, [x23, #0x18]
0000000000558b80	mov	x0, x19
0000000000558b84	ldp	x29, x30, [sp, #0x40]
0000000000558b88	ldp	x20, x19, [sp, #0x30]
0000000000558b8c	ldp	x22, x21, [sp, #0x20]
0000000000558b90	ldp	x24, x23, [sp, #0x10]
0000000000558b94	ldp	x26, x25, [sp], #0x50
0000000000558b98	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000558b9c	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000558ba0	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000558ba4	b	0x558a88
```

### `StructName::BuildHeavierChalcogenQueryAtom(ccMolecule*, int)`

- **符号原名**：`__ZN10StructName30BuildHeavierChalcogenQueryAtomEP10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
000000000055a154	sub	sp, sp, #0x80
000000000055a158	stp	x20, x19, [sp, #0x60]
000000000055a15c	stp	x29, x30, [sp, #0x70]
000000000055a160	add	x29, sp, #0x70
000000000055a164	mov	x19, x1
000000000055a168	mov	x20, x0
000000000055a16c	add	x0, sp, #0x8
000000000055a170	mov	w1, #-0x1
000000000055a174	bl	__ZN5ccSetC1Ei
000000000055a178	ldr	x8, [x20]
000000000055a17c	ldr	x8, [x8, #0x190]
000000000055a180	mov	x0, x20
000000000055a184	mov	x1, x19
000000000055a188	blr	x8
000000000055a18c	ldr	w20, [x0, #0x14]
000000000055a190	bl	__Z25StructureToName_GetConfigv
000000000055a194	adrp	x1, 983 ; 0x931000
000000000055a198	add	x1, x1, #0x465 ; literal pool for: "Building a \"heavy\" chalcogen query atom.\n"
000000000055a19c	bl	__Z10DebugPrintPK8SNConfigPKcz
000000000055a1a0	bl	__Z15GetChalcogenSetv
000000000055a1a4	mov	x19, x0
000000000055a1a8	bl	__Z15GetChalcogenSetv
000000000055a1ac	mov	x0, x19
000000000055a1b0	mov	w1, #-0x1
000000000055a1b4	bl	__ZNK5ccSet7NextMemEi
000000000055a1b8	mov	x19, x0
000000000055a1bc	cmn	w19, #0x1
000000000055a1c0	b.eq	0x55a1f0
000000000055a1c4	cmp	w19, w20
000000000055a1c8	b.lt	0x55a1dc
000000000055a1cc	add	x0, sp, #0x8
000000000055a1d0	mov	x1, x19
000000000055a1d4	mov	w2, #0x1
000000000055a1d8	bl	__ZN5ccSet6SetMemEib
000000000055a1dc	bl	__Z15GetChalcogenSetv
000000000055a1e0	mov	x1, x19
000000000055a1e4	bl	__ZNK5ccSet7NextMemEi
000000000055a1e8	mov	x19, x0
000000000055a1ec	b	0x55a1bc
000000000055a1f0	mov	w0, #0xdd
000000000055a1f4	bl	__ZN10ccMolecule13MakeQueryAtomEi
000000000055a1f8	mov	x19, x0
000000000055a1fc	add	x1, sp, #0x8
000000000055a200	bl	__ZN11ccQueryAtom11SetFlexTypeERK5ccSet
000000000055a204	add	x0, sp, #0x8
000000000055a208	bl	__ZN5ccSetD1Ev
000000000055a20c	mov	x0, x19
000000000055a210	ldp	x29, x30, [sp, #0x70]
000000000055a214	ldp	x20, x19, [sp, #0x60]
000000000055a218	add	sp, sp, #0x80
000000000055a21c	ret
000000000055a220	b	0x55a228
000000000055a224	b	0x55a228
000000000055a228	mov	x19, x0
000000000055a22c	add	x0, sp, #0x8
000000000055a230	bl	__ZN5ccSetD1Ev
000000000055a234	mov	x0, x19
000000000055a238	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::Instance()`

- **符号原名**：`__ZN10StructName8InstanceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000005531f8	sub	sp, sp, #0x70
00000000005531fc	stp	x20, x19, [sp, #0x50]
0000000000553200	stp	x29, x30, [sp, #0x60]
0000000000553204	add	x29, sp, #0x60
0000000000553208	adrp	x20, 1186 ; 0x9f5000
000000000055320c	ldr	x0, [x20, #0xd00]
0000000000553210	cbnz	x0, 0x553278
0000000000553214	mov	w0, #0x358
0000000000553218	bl	0x889298 ; symbol stub for: __Znwm
000000000055321c	mov	x19, x0
0000000000553220	add	x0, sp, #0x8
0000000000553224	bl	__ZN8SNConfigC1Ev
0000000000553228	add	x1, sp, #0x8
000000000055322c	mov	x0, x19
0000000000553230	bl	__ZN10StructNameC2ERK8SNConfig
0000000000553234	str	x19, [x20, #0xd00]
0000000000553238	adrp	x8, 1136 ; 0x9c3000
000000000055323c	add	x8, x8, #0xbc0
0000000000553240	add	x8, x8, #0x10
0000000000553244	str	x8, [sp, #0x8]
0000000000553248	ldrsb	w8, [sp, #0x27]
000000000055324c	tbz	w8, #0x1f, 0x55325c
0000000000553250	ldr	x0, [sp, #0x10]
0000000000553254	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000553258	ldr	x19, [x20, #0xd00]
000000000055325c	mov	x0, x19
0000000000553260	bl	__ZN10StructName15LoadCallbackMapEv
0000000000553264	ldr	x0, [x20, #0xd00]
0000000000553268	bl	__ZN10StructName15LoadHeteroAtomsEv
000000000055326c	ldr	x0, [x20, #0xd00]
0000000000553270	bl	__ZN10StructName23LoadHantzschWidmanTypesEv
0000000000553274	ldr	x0, [x20, #0xd00]
0000000000553278	ldp	x29, x30, [sp, #0x60]
000000000055327c	ldp	x20, x19, [sp, #0x50]
0000000000553280	add	sp, sp, #0x70
0000000000553284	ret
0000000000553288	mov	x20, x0
000000000055328c	adrp	x8, 1136 ; 0x9c3000
0000000000553290	add	x8, x8, #0xbc0
0000000000553294	add	x8, x8, #0x10
0000000000553298	str	x8, [sp, #0x8]
000000000055329c	ldrsb	w8, [sp, #0x27]
00000000005532a0	tbz	w8, #0x1f, 0x5532b4
00000000005532a4	ldr	x0, [sp, #0x10]
00000000005532a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005532ac	b	0x5532b4
00000000005532b0	mov	x20, x0
00000000005532b4	mov	x0, x19
00000000005532b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005532bc	mov	x0, x20
00000000005532c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::WriteAbasList(std::__1::basic_ofstream<char, std::__1::char_traits<char>>&, std::__1::vector<SNQueryGroupConfig*, std::__1::allocator<SNQueryGroupConfig*>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK10StructName13WriteAbasListERNSt3__114basic_ofstreamIcNS0_11char_traitsIcEEEERKNS0_6vectorIP18SNQueryGroupConfigNS0_9allocatorIS8_EEEERKNS0_12basic_stringIcS3_NS9_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000557ee4	stp	x22, x21, [sp, #-0x30]!
0000000000557ee8	stp	x20, x19, [sp, #0x10]
0000000000557eec	stp	x29, x30, [sp, #0x20]
0000000000557ef0	add	x29, sp, #0x20
0000000000557ef4	mov	x19, x2
0000000000557ef8	mov	x20, x1
0000000000557efc	ldrb	w8, [x3, #0x17]
0000000000557f00	sxtb	w9, w8
0000000000557f04	ldp	x10, x11, [x3]
0000000000557f08	cmp	w9, #0x0
0000000000557f0c	csel	x1, x10, x3, lt
0000000000557f10	csel	x2, x11, x8, lt
0000000000557f14	mov	x0, x20
0000000000557f18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000557f1c	adrp	x21, 961 ; 0x918000
0000000000557f20	add	x21, x21, #0xff8 ; literal pool for: "\n"
0000000000557f24	mov	x1, x21
0000000000557f28	mov	w2, #0x1
0000000000557f2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000557f30	ldp	x9, x8, [x19]
0000000000557f34	sub	x8, x8, x9
0000000000557f38	asr	x1, x8, #3
0000000000557f3c	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000557f40	mov	x1, x21
0000000000557f44	mov	w2, #0x1
0000000000557f48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000557f4c	ldp	x22, x8, [x19]
0000000000557f50	cmp	x22, x8
0000000000557f54	b.eq	0x557f84
0000000000557f58	adrp	x21, 961 ; 0x918000
0000000000557f5c	add	x21, x21, #0xff8 ; literal pool for: "\n"
0000000000557f60	ldr	x1, [x22], #0x8
0000000000557f64	mov	x0, x20
0000000000557f68	bl	__ZlsRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEERK18SNQueryGroupConfig
0000000000557f6c	mov	x1, x21
0000000000557f70	mov	w2, #0x1
0000000000557f74	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000557f78	ldr	x8, [x19, #0x8]
0000000000557f7c	cmp	x22, x8
0000000000557f80	b.ne	0x557f60
0000000000557f84	ldp	x29, x30, [sp, #0x20]
0000000000557f88	ldp	x20, x19, [sp, #0x10]
0000000000557f8c	ldp	x22, x21, [sp], #0x30
0000000000557f90	ret
```

### `StructName::IsDefinedAtomNumberLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10StructName24IsDefinedAtomNumberLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000553104	stp	x29, x30, [sp, #-0x10]!
0000000000553108	mov	x29, sp
000000000055310c	ldrb	w8, [x0, #0x17]
0000000000553110	sxtb	w9, w8
0000000000553114	ldr	x10, [x0, #0x8]
0000000000553118	cmp	w9, #0x0
000000000055311c	csel	x2, x10, x8, lt
0000000000553120	cbz	x2, 0x553184
0000000000553124	adrp	x10, 1186 ; 0x9f5000
0000000000553128	add	x10, x10, #0xd10
000000000055312c	ldrb	w11, [x10, #0xf]
0000000000553130	sxtb	w9, w11
0000000000553134	ldr	x10, [x10]
0000000000553138	cmp	w9, #0x0
000000000055313c	csel	x10, x10, x11, lt
0000000000553140	cmp	x2, x10
0000000000553144	b.ne	0x55318c
0000000000553148	adrp	x10, 1186 ; 0x9f5000
000000000055314c	add	x10, x10, #0xd08
0000000000553150	ldr	x11, [x10]
0000000000553154	cmp	w9, #0x0
0000000000553158	csel	x1, x11, x10, lt
000000000055315c	tbnz	w8, #0x7, 0x553194
0000000000553160	sub	x9, x8, #0x1
0000000000553164	ldrb	w8, [x0], #0x1
0000000000553168	ldrb	w10, [x1], #0x1
000000000055316c	cmp	w8, w10
0000000000553170	cset	w8, ne
0000000000553174	ccmp	x9, #0x0, #0x4, eq
0000000000553178	sub	x9, x9, #0x1
000000000055317c	b.ne	0x553164
0000000000553180	b	0x5531a4
0000000000553184	mov	w8, #0x0
0000000000553188	b	0x5531a4
000000000055318c	mov	w8, #0x1
0000000000553190	b	0x5531a4
0000000000553194	ldr	x0, [x0]
0000000000553198	bl	0x88967c ; symbol stub for: _memcmp
000000000055319c	cmp	w0, #0x0
00000000005531a0	cset	w8, ne
00000000005531a4	mov	x0, x8
00000000005531a8	ldp	x29, x30, [sp], #0x10
00000000005531ac	ret
```

### `StructName::GetFunctionalGroupImpl(molecularBaseType)`

- **符号原名**：`__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000055a23c	sub	sp, sp, #0x40
000000000055a240	stp	x20, x19, [sp, #0x20]
000000000055a244	stp	x29, x30, [sp, #0x30]
000000000055a248	add	x29, sp, #0x30
000000000055a24c	str	w1, [sp, #0xc]
000000000055a250	ldr	x9, [x0, #0x2e8]
000000000055a254	cbz	x9, 0x55a290
000000000055a258	add	x10, x0, #0x2e8
000000000055a25c	mov	x8, x10
000000000055a260	ldr	w11, [x9, #0x20]
000000000055a264	add	x12, x9, #0x8
000000000055a268	cmp	w11, w1
000000000055a26c	csel	x11, x12, x9, lt
000000000055a270	csel	x8, x8, x9, lt
000000000055a274	ldr	x9, [x11]
000000000055a278	cbnz	x9, 0x55a260
000000000055a27c	cmp	x8, x10
000000000055a280	b.eq	0x55a290
000000000055a284	ldr	w9, [x8, #0x20]
000000000055a288	cmp	w9, w1
000000000055a28c	b.le	0x55a2d0
000000000055a290	add	x19, x0, #0x2e0
000000000055a294	mov	x0, x1
000000000055a298	bl	__Z32GetFunctionalGroupImplementation17molecularBaseType
000000000055a29c	mov	x20, x0
000000000055a2a0	add	x8, sp, #0xc
000000000055a2a4	str	x8, [sp, #0x18]
000000000055a2a8	adrp	x2, 1098 ; 0x9a4000
000000000055a2ac	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000055a2b0	add	x1, sp, #0xc
000000000055a2b4	add	x3, sp, #0x18
000000000055a2b8	add	x4, sp, #0x10
000000000055a2bc	mov	x0, x19
000000000055a2c0	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeP22SNFunctionalNameSyntaxEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000055a2c4	str	x20, [x0, #0x28]
000000000055a2c8	mov	x0, x20
000000000055a2cc	b	0x55a2d4
000000000055a2d0	ldr	x0, [x8, #0x28]
000000000055a2d4	ldp	x29, x30, [sp, #0x30]
000000000055a2d8	ldp	x20, x19, [sp, #0x20]
000000000055a2dc	add	sp, sp, #0x40
000000000055a2e0	ret
```

### `StructName::LoadAllConfigFiles()`

- **符号原名**：`__ZN10StructName18LoadAllConfigFilesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000557afc	stp	x20, x19, [sp, #-0x20]!
0000000000557b00	stp	x29, x30, [sp, #0x10]
0000000000557b04	add	x29, sp, #0x10
0000000000557b08	mov	x19, x0
0000000000557b0c	ldr	x8, [x0, #0x278]
0000000000557b10	cbnz	x8, 0x557b1c
0000000000557b14	mov	x0, x19
0000000000557b18	bl	__ZN10StructName14LoadErrorCodesEv
0000000000557b1c	ldr	x8, [x19, #0x10]
0000000000557b20	cbnz	x8, 0x557b2c
0000000000557b24	mov	x0, x19
0000000000557b28	bl	__ZN10StructName29LoadTrivialNameSpecificationsEv
0000000000557b2c	ldr	x8, [x19, #0x238]
0000000000557b30	ldr	x9, [x19, #0x240]
0000000000557b34	cmp	x8, x9
0000000000557b38	b.ne	0x557b44
0000000000557b3c	mov	x0, x19
0000000000557b40	bl	__ZN10StructName32LoadTrivialNameStringComparisonsEv
0000000000557b44	ldr	x8, [x19, #0x208]
0000000000557b48	ldr	x9, [x19, #0x210]
0000000000557b4c	cmp	x8, x9
0000000000557b50	b.ne	0x557b5c
0000000000557b54	mov	x0, x19
0000000000557b58	bl	__ZN10StructName30LoadRingFusionParentStructuresEv
0000000000557b5c	ldp	x29, x30, [sp, #0x10]
0000000000557b60	ldp	x20, x19, [sp], #0x20
0000000000557b64	ret
0000000000557b68	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000557b6c	ldp	x29, x30, [sp, #0x10]
0000000000557b70	ldp	x20, x19, [sp], #0x20
0000000000557b74	b	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000557b78	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000557b7c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000557b80	b	0x557b44
0000000000557b84	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000557b88	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000557b8c	b	0x557b2c
0000000000557b90	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000557b94	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000557b98	b	0x557b1c
```

### `StructName::GetTrivialNameGenerator(trivialNameType)`

- **符号原名**：`__ZN10StructName23GetTrivialNameGeneratorE15trivialNameType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
0000000000554b58	sub	sp, sp, #0x40
0000000000554b5c	stp	x20, x19, [sp, #0x20]
0000000000554b60	stp	x29, x30, [sp, #0x30]
0000000000554b64	add	x29, sp, #0x30
0000000000554b68	mov	x20, x1
0000000000554b6c	mov	x19, x0
0000000000554b70	str	w1, [sp, #0xc]
0000000000554b74	ldr	x8, [x0, #0x10]
0000000000554b78	cbnz	x8, 0x554b84
0000000000554b7c	mov	x0, x19
0000000000554b80	bl	__ZN10StructName29LoadTrivialNameSpecificationsEv
0000000000554b84	bl	__ZN10StructName8InstanceEv
0000000000554b88	cbz	x0, 0x554b9c
0000000000554b8c	ldrb	w8, [x0, #0x33c]
0000000000554b90	cmp	w8, #0x0
0000000000554b94	ccmp	w20, #0x0, #0x0, eq
0000000000554b98	b.eq	0x554bc8
0000000000554b9c	add	x8, sp, #0xc
0000000000554ba0	str	x8, [sp, #0x18]
0000000000554ba4	adrp	x2, 1104 ; 0x9a4000
0000000000554ba8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000554bac	add	x1, sp, #0xc
0000000000554bb0	add	x3, sp, #0x18
0000000000554bb4	add	x4, sp, #0x10
0000000000554bb8	mov	x0, x19
0000000000554bbc	bl	__ZNSt3__16__treeINS_12__value_typeI15trivialNameType22SNTrivialNameGeneratorEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000554bc0	add	x0, x0, #0x28
0000000000554bc4	b	0x554bcc
0000000000554bc8	add	x0, x19, #0x18
0000000000554bcc	ldp	x29, x30, [sp, #0x30]
0000000000554bd0	ldp	x20, x19, [sp, #0x20]
0000000000554bd4	add	sp, sp, #0x40
0000000000554bd8	ret
0000000000554bdc	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000554be0	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000554be4	b	0x554b84
```

### `StructName::LoadRingFusionParentStructures()`

- **符号原名**：`__ZN10StructName30LoadRingFusionParentStructuresEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000557864	sub	sp, sp, #0x40
0000000000557868	stp	x20, x19, [sp, #0x20]
000000000055786c	stp	x29, x30, [sp, #0x30]
0000000000557870	add	x29, sp, #0x30
0000000000557874	mov	x19, x0
0000000000557878	add	x20, x0, #0x208
000000000055787c	adrp	x1, 985 ; 0x930000
0000000000557880	add	x1, x1, #0xc30 ; literal pool for: "sn_fusion_parents"
0000000000557884	add	x0, sp, #0x8
0000000000557888	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000055788c	mov	x0, x19
0000000000557890	mov	x1, x20
0000000000557894	bl	__ZN10StructName12LoadAbasListERNSt3__16vectorIP18SNQueryGroupConfigNS0_9allocatorIS3_EEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS4_IcEEEE
0000000000557898	ldrsb	w8, [sp, #0x1f]
000000000055789c	tbz	w8, #0x1f, 0x5578a8
00000000005578a0	ldr	x0, [sp, #0x8]
00000000005578a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005578a8	ldp	x29, x30, [sp, #0x30]
00000000005578ac	ldp	x20, x19, [sp, #0x20]
00000000005578b0	add	sp, sp, #0x40
00000000005578b4	ret
00000000005578b8	mov	x19, x0
00000000005578bc	ldrsb	w8, [sp, #0x1f]
00000000005578c0	tbz	w8, #0x1f, 0x5578cc
00000000005578c4	ldr	x0, [sp, #0x8]
00000000005578c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005578cc	mov	x0, x19
00000000005578d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::GetName(ccMolecule const&, int) const`

- **符号原名**：`__ZNK10StructName7GetNameERK10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000055a790	sub	sp, sp, #0x140
000000000055a794	stp	x20, x19, [sp, #0x120]
000000000055a798	stp	x29, x30, [sp, #0x130]
000000000055a79c	add	x29, sp, #0x130
000000000055a7a0	mov	x19, x8
000000000055a7a4	add	x0, sp, #0x8
000000000055a7a8	bl	__ZN10ccMoleculeC1ERKS_
000000000055a7ac	add	x1, sp, #0x8
000000000055a7b0	mov	x8, x19
000000000055a7b4	bl	__ZNK10StructName20GetNameWithNumberingER10ccMoleculei
000000000055a7b8	add	x0, sp, #0x8
000000000055a7bc	bl	__ZN10ccMoleculeD1Ev
000000000055a7c0	ldp	x29, x30, [sp, #0x130]
000000000055a7c4	ldp	x20, x19, [sp, #0x120]
000000000055a7c8	add	sp, sp, #0x140
000000000055a7cc	ret
000000000055a7d0	mov	x19, x0
000000000055a7d4	add	x0, sp, #0x8
000000000055a7d8	bl	__ZN10ccMoleculeD1Ev
000000000055a7dc	mov	x0, x19
000000000055a7e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructName::Initialize(unsigned long const&, unsigned long const&, bool)`

- **符号原名**：`__ZN10StructName10InitializeERKmS1_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000005531b0	stp	x20, x19, [sp, #-0x20]!
00000000005531b4	stp	x29, x30, [sp, #0x10]
00000000005531b8	add	x29, sp, #0x10
00000000005531bc	adrp	x8, 1186 ; 0x9f5000
00000000005531c0	ldr	x8, [x8, #0xd00]
00000000005531c4	cbnz	x8, 0x5531e8
00000000005531c8	mov	x19, x1
00000000005531cc	mov	x20, x0
00000000005531d0	bl	__ZN10StructName8InstanceEv
00000000005531d4	cbz	x0, 0x5531ec
00000000005531d8	ldr	x8, [x20]
00000000005531dc	str	x8, [x0, #0x340]
00000000005531e0	ldr	x8, [x19]
00000000005531e4	str	x8, [x0, #0x348]
00000000005531e8	mov	w0, #0x1
00000000005531ec	ldp	x29, x30, [sp, #0x10]
00000000005531f0	ldp	x20, x19, [sp], #0x20
00000000005531f4	ret
```

### `StructName::BuildChalcogenQueryAtom(ccMolecule*, int)`

- **符号原名**：`__ZN10StructName23BuildChalcogenQueryAtomEP10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000055a10c	stp	x20, x19, [sp, #-0x20]!
000000000055a110	stp	x29, x30, [sp, #0x10]
000000000055a114	add	x29, sp, #0x10
000000000055a118	bl	__Z25StructureToName_GetConfigv
000000000055a11c	adrp	x1, 983 ; 0x931000
000000000055a120	add	x1, x1, #0x443 ; literal pool for: "Building a chalcogen query atom.\n"
000000000055a124	bl	__Z10DebugPrintPK8SNConfigPKcz
000000000055a128	mov	w0, #0xdd
000000000055a12c	bl	__ZN10ccMolecule13MakeQueryAtomEi
000000000055a130	mov	x19, x0
000000000055a134	bl	__Z15GetChalcogenSetv
000000000055a138	mov	x1, x0
000000000055a13c	mov	x0, x19
000000000055a140	bl	__ZN11ccQueryAtom11SetFlexTypeERK5ccSet
000000000055a144	mov	x0, x19
000000000055a148	ldp	x29, x30, [sp, #0x10]
000000000055a14c	ldp	x20, x19, [sp], #0x20
000000000055a150	ret
```

### `StructName::GetRingFusionParentStructureQueries()`

- **符号原名**：`__ZN10StructName35GetRingFusionParentStructureQueriesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000557824	stp	x20, x19, [sp, #-0x20]!
0000000000557828	stp	x29, x30, [sp, #0x10]
000000000055782c	add	x29, sp, #0x10
0000000000557830	add	x19, x0, #0x208
0000000000557834	ldr	x8, [x0, #0x208]
0000000000557838	ldr	x9, [x0, #0x210]
000000000055783c	cmp	x8, x9
0000000000557840	b.ne	0x557848
0000000000557844	bl	__ZN10StructName30LoadRingFusionParentStructuresEv
0000000000557848	mov	x0, x19
000000000055784c	ldp	x29, x30, [sp, #0x10]
0000000000557850	ldp	x20, x19, [sp], #0x20
0000000000557854	ret
0000000000557858	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000055785c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000557860	b	0x557848
```

### `StructName::Dispose()`

- **符号原名**：`__ZN10StructName7DisposeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000005532c4	stp	x20, x19, [sp, #-0x20]!
00000000005532c8	stp	x29, x30, [sp, #0x10]
00000000005532cc	add	x29, sp, #0x10
00000000005532d0	adrp	x19, 1186 ; 0x9f5000
00000000005532d4	ldr	x0, [x19, #0xd00]
00000000005532d8	cbz	x0, 0x5532e8
00000000005532dc	bl	__ZN10StructNameD2Ev
00000000005532e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005532e4	str	xzr, [x19, #0xd00]
00000000005532e8	ldp	x29, x30, [sp, #0x10]
00000000005532ec	ldp	x20, x19, [sp], #0x20
00000000005532f0	ret
```

### `StructName::BuildGenericQueryAtom(ccMolecule*, int)`

- **符号原名**：`__ZN10StructName21BuildGenericQueryAtomEP10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000055a0dc	stp	x29, x30, [sp, #-0x10]!
000000000055a0e0	mov	x29, sp
000000000055a0e4	bl	__Z25StructureToName_GetConfigv
000000000055a0e8	adrp	x1, 983 ; 0x931000
000000000055a0ec	add	x1, x1, #0x423 ; literal pool for: "Building a generic query atom.\n"
000000000055a0f0	bl	__Z10DebugPrintPK8SNConfigPKcz
000000000055a0f4	movi	d0, #0000000000000000
000000000055a0f8	movi	d1, #0000000000000000
000000000055a0fc	movi	d2, #0000000000000000
000000000055a100	mov	w0, #0xdc
000000000055a104	ldp	x29, x30, [sp], #0x10
000000000055a108	b	__ZN10ccMolecule8MakeAtomEiddd
```


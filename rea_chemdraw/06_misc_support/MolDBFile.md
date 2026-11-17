# 类反汇编规范：`MolDBFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：37

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MolDBFile::Delete(ccErr**)` | 48 | Complex |
| `MolDBFile::MolDBFile()` | 16 | Medium |
| `MolDBFile::Open_mdbf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, bool, bool)` | 25 | Medium |
| `MolDBFile::SetUpFilename(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 89 | Complex |
| `MolDBFile::OpenFile(MolDBFile::OpenMode)` | 62 | Complex |
| `MolDBFile::OpenIfExists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, bool, bool)` | 73 | Complex |
| `MolDBFile::Exists(mstFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 39 | Complex |
| `MolDBFile::IsOpen() const` | 8 | Medium |
| `MolDBFile::Create_mdbf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short)` | 23 | Medium |
| `MolDBFile::Close_mdbf()` | 9 | Medium |
| `MolDBFile::Lock()` | 33 | Complex |
| `MolDBFile::TooEarlyException(unsigned short)` | 145 | Complex |
| `MolDBFile::MolDbFileException(int, bool) const` | 102 | Complex |
| `MolDBFile::ChangeAccess(MolDBFile::OpenMode)` | 18 | Medium |
| `MolDBFile::Unlock()` | 24 | Medium |
| `MolDBFile::LocateFile(mstFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Filename&)` | 94 | Complex |
| `MolDBFile::Delete(mstFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 79 | Complex |
| `MolDBFile::Rename(mstFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 154 | Complex |
| `MolDBFile::mstRead(void*, long long, ccErr**, long long*) const` | 64 | Complex |
| `MolDBFile::GetCurrentBufferedMemorySegment(long long*) const` | 1 | Trivial/Inline |
| `MolDBFile::GetCurrentBufferedMemorySegmentImpl(long long*) const` | 25 | Medium |
| `MolDBFile::GetCurrentBufferedMemorySegment(long long*)` | 1 | Trivial/Inline |
| `MolDBFile::mstWrite(void const*, long long, bool)` | 121 | Complex |
| `MolDBFile::mstSize() const` | 52 | Complex |
| `MolDBFile::Position() const` | 21 | Medium |
| `MolDBFile::Seek(long long) const` | 22 | Medium |
| `MolDBFile::SeekRel(long long) const` | 24 | Medium |
| `MolDBFile::SeekToEnd() const` | 24 | Medium |
| `MolDBFile::GetCfwVersionString(unsigned short, Tristate)` | 366 | Complex |
| `MolDBFile::GetBufferSinceLastCheckPoint(unsigned long&)` | 95 | Complex |
| `MolDBFile::ReleaseBuffer()` | 21 | Medium |
| `MolDBFile::SetBuffer(std::__1::vector<std::__1::pair<void*, unsigned long>, std::__1::allocator<std::__1::pair<void*, unsigned long>>> const&)` | 22 | Medium |
| `MolDBFile::SetVersion_mdbf(unsigned short)` | 2 | Trivial/Inline |
| `MolDBFile::GetExt_mdbf_old() const` | 3 | Trivial/Inline |
| `MolDBFile::~MolDBFile()` | 24 | Medium |
| `MolDBFile::~MolDBFile()` | 1 | Trivial/Inline |
| `MolDBFile::~MolDBFile()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MolDBFile::GetCfwVersionString(unsigned short, Tristate)`

- **符号原名**：`__ZN9MolDBFile19GetCfwVersionStringEt8Tristate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：366 行

```asm
0000000000540674	sub	sp, sp, #0x60
0000000000540678	stp	x22, x21, [sp, #0x30]
000000000054067c	stp	x20, x19, [sp, #0x40]
0000000000540680	stp	x29, x30, [sp, #0x50]
0000000000540684	add	x29, sp, #0x50
0000000000540688	mov	x19, x1
000000000054068c	mov	x20, x0
0000000000540690	mov	x21, x8
0000000000540694	stp	xzr, xzr, [sp, #0x10]
0000000000540698	add	x8, sp, #0x8
000000000054069c	add	x8, x8, #0x8
00000000005406a0	str	x8, [sp, #0x8]
00000000005406a4	strh	wzr, [sp, #0x6]
00000000005406a8	add	x8, sp, #0x6
00000000005406ac	str	x8, [sp, #0x28]
00000000005406b0	adrp	x2, 1124 ; 0x9a4000
00000000005406b4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005406b8	add	x0, sp, #0x8
00000000005406bc	add	x1, sp, #0x6
00000000005406c0	add	x3, sp, #0x28
00000000005406c4	add	x4, sp, #0x20
00000000005406c8	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000005406cc	add	x0, x0, #0x28
00000000005406d0	adrp	x1, 1006 ; 0x92e000
00000000005406d4	add	x1, x1, #0x487 ; literal pool for: "Pre-Rel"
00000000005406d8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000005406dc	mov	w8, #0x4
00000000005406e0	strh	w8, [sp, #0x6]
00000000005406e4	add	x8, sp, #0x6
00000000005406e8	str	x8, [sp, #0x28]
00000000005406ec	adrp	x2, 1124 ; 0x9a4000
00000000005406f0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005406f4	add	x0, sp, #0x8
00000000005406f8	add	x1, sp, #0x6
00000000005406fc	add	x3, sp, #0x28
0000000000540700	add	x4, sp, #0x20
0000000000540704	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000540708	add	x0, x0, #0x28
000000000054070c	adrp	x1, 1006 ; 0x92e000
0000000000540710	add	x1, x1, #0x48f ; literal pool for: "3.0"
0000000000540714	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000540718	mov	w8, #0x5
000000000054071c	strh	w8, [sp, #0x6]
0000000000540720	add	x8, sp, #0x6
0000000000540724	str	x8, [sp, #0x28]
0000000000540728	adrp	x2, 1124 ; 0x9a4000
000000000054072c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000540730	add	x0, sp, #0x8
0000000000540734	add	x1, sp, #0x6
0000000000540738	add	x3, sp, #0x28
000000000054073c	add	x4, sp, #0x20
0000000000540740	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000540744	add	x0, x0, #0x28
0000000000540748	adrp	x1, 1006 ; 0x92e000
000000000054074c	add	x1, x1, #0x493 ; literal pool for: "3.0.1"
0000000000540750	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000540754	mov	w8, #0xc
0000000000540758	strh	w8, [sp, #0x6]
000000000054075c	add	x8, sp, #0x6
0000000000540760	str	x8, [sp, #0x28]
0000000000540764	adrp	x2, 1124 ; 0x9a4000
0000000000540768	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000054076c	add	x0, sp, #0x8
0000000000540770	add	x1, sp, #0x6
0000000000540774	add	x3, sp, #0x28
0000000000540778	add	x4, sp, #0x20
000000000054077c	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000540780	add	x0, x0, #0x28
0000000000540784	adrp	x1, 1006 ; 0x92e000
0000000000540788	add	x1, x1, #0x499 ; literal pool for: "4.0"
000000000054078c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000540790	mov	w8, #0xf
0000000000540794	strh	w8, [sp, #0x6]
0000000000540798	add	x8, sp, #0x6
000000000054079c	str	x8, [sp, #0x28]
00000000005407a0	adrp	x2, 1124 ; 0x9a4000
00000000005407a4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005407a8	add	x0, sp, #0x8
00000000005407ac	add	x1, sp, #0x6
00000000005407b0	add	x3, sp, #0x28
00000000005407b4	add	x4, sp, #0x20
00000000005407b8	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000005407bc	add	x0, x0, #0x28
00000000005407c0	adrp	x1, 1006 ; 0x92e000
00000000005407c4	add	x1, x1, #0x49d ; literal pool for: "5.0a"
00000000005407c8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000005407cc	mov	w8, #0x10
00000000005407d0	strh	w8, [sp, #0x6]
00000000005407d4	add	x8, sp, #0x6
00000000005407d8	str	x8, [sp, #0x28]
00000000005407dc	adrp	x2, 1124 ; 0x9a4000
00000000005407e0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005407e4	add	x0, sp, #0x8
00000000005407e8	add	x1, sp, #0x6
00000000005407ec	add	x3, sp, #0x28
00000000005407f0	add	x4, sp, #0x20
00000000005407f4	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000005407f8	add	x0, x0, #0x28
00000000005407fc	adrp	x1, 1006 ; 0x92e000
0000000000540800	add	x1, x1, #0x4a2 ; literal pool for: "5.0b"
0000000000540804	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000540808	mov	w8, #0x11
000000000054080c	strh	w8, [sp, #0x6]
0000000000540810	add	x8, sp, #0x6
0000000000540814	str	x8, [sp, #0x28]
0000000000540818	adrp	x2, 1124 ; 0x9a4000
000000000054081c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000540820	add	x0, sp, #0x8
0000000000540824	add	x1, sp, #0x6
0000000000540828	add	x3, sp, #0x28
000000000054082c	add	x4, sp, #0x20
0000000000540830	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000540834	add	x0, x0, #0x28
0000000000540838	adrp	x1, 984 ; 0x918000
000000000054083c	add	x1, x1, #0xe62 ; literal pool for: "5"
0000000000540840	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000540844	mov	w8, #0x25
0000000000540848	strh	w8, [sp, #0x6]
000000000054084c	add	x8, sp, #0x6
0000000000540850	str	x8, [sp, #0x28]
0000000000540854	adrp	x2, 1124 ; 0x9a4000
0000000000540858	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000054085c	add	x0, sp, #0x8
0000000000540860	add	x1, sp, #0x6
0000000000540864	add	x3, sp, #0x28
0000000000540868	add	x4, sp, #0x20
000000000054086c	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000540870	add	x0, x0, #0x28
0000000000540874	adrp	x1, 984 ; 0x918000
0000000000540878	add	x1, x1, #0xe71 ; literal pool for: "7"
000000000054087c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000540880	mov	w8, #0x2d
0000000000540884	strh	w8, [sp, #0x6]
0000000000540888	add	x8, sp, #0x6
000000000054088c	str	x8, [sp, #0x28]
0000000000540890	adrp	x2, 1124 ; 0x9a4000
0000000000540894	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000540898	add	x0, sp, #0x8
000000000054089c	add	x1, sp, #0x6
00000000005408a0	add	x3, sp, #0x28
00000000005408a4	add	x4, sp, #0x20
00000000005408a8	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000005408ac	add	x0, x0, #0x28
00000000005408b0	adrp	x1, 1006 ; 0x92e000
00000000005408b4	add	x1, x1, #0x4a7 ; literal pool for: "8.0"
00000000005408b8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000005408bc	mov	w8, #0x31
00000000005408c0	strh	w8, [sp, #0x6]
00000000005408c4	add	x8, sp, #0x6
00000000005408c8	str	x8, [sp, #0x28]
00000000005408cc	adrp	x2, 1124 ; 0x9a4000
00000000005408d0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005408d4	add	x0, sp, #0x8
00000000005408d8	add	x1, sp, #0x6
00000000005408dc	add	x3, sp, #0x28
00000000005408e0	add	x4, sp, #0x20
00000000005408e4	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000005408e8	add	x0, x0, #0x28
00000000005408ec	adrp	x1, 1006 ; 0x92e000
00000000005408f0	add	x1, x1, #0x4ab ; literal pool for: "8.5"
00000000005408f4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000005408f8	mov	w8, #0x35
00000000005408fc	strh	w8, [sp, #0x6]
0000000000540900	add	x8, sp, #0x6
0000000000540904	str	x8, [sp, #0x28]
0000000000540908	adrp	x2, 1124 ; 0x9a4000
000000000054090c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000540910	add	x0, sp, #0x8
0000000000540914	add	x1, sp, #0x6
0000000000540918	add	x3, sp, #0x28
000000000054091c	add	x4, sp, #0x20
0000000000540920	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000540924	add	x0, x0, #0x28
0000000000540928	adrp	x1, 981 ; 0x915000
000000000054092c	add	x1, x1, #0x510 ; literal pool for: "9"
0000000000540930	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000540934	mov	w8, #0x36
0000000000540938	strh	w8, [sp, #0x6]
000000000054093c	add	x8, sp, #0x6
0000000000540940	str	x8, [sp, #0x28]
0000000000540944	adrp	x2, 1124 ; 0x9a4000
0000000000540948	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000054094c	add	x0, sp, #0x8
0000000000540950	add	x1, sp, #0x6
0000000000540954	add	x3, sp, #0x28
0000000000540958	add	x4, sp, #0x20
000000000054095c	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000540960	add	x0, x0, #0x28
0000000000540964	adrp	x1, 1006 ; 0x92e000
0000000000540968	add	x1, x1, #0x4af ; literal pool for: "9.0"
000000000054096c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000540970	mov	w8, #0x37
0000000000540974	strh	w8, [sp, #0x6]
0000000000540978	add	x8, sp, #0x6
000000000054097c	str	x8, [sp, #0x28]
0000000000540980	adrp	x2, 1124 ; 0x9a4000
0000000000540984	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000540988	add	x0, sp, #0x8
000000000054098c	add	x1, sp, #0x6
0000000000540990	add	x3, sp, #0x28
0000000000540994	add	x4, sp, #0x20
0000000000540998	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000054099c	add	x0, x0, #0x28
00000000005409a0	adrp	x1, 985 ; 0x919000
00000000005409a4	add	x1, x1, #0x170 ; literal pool for: "9.0.1"
00000000005409a8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000005409ac	mov	w8, #0x38
00000000005409b0	strh	w8, [sp, #0x6]
00000000005409b4	add	x8, sp, #0x6
00000000005409b8	str	x8, [sp, #0x28]
00000000005409bc	adrp	x2, 1124 ; 0x9a4000
00000000005409c0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005409c4	add	x0, sp, #0x8
00000000005409c8	add	x1, sp, #0x6
00000000005409cc	add	x3, sp, #0x28
00000000005409d0	add	x4, sp, #0x20
00000000005409d4	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000005409d8	add	x0, x0, #0x28
00000000005409dc	adrp	x1, 1006 ; 0x92e000
00000000005409e0	add	x1, x1, #0x4b3 ; literal pool for: "9.0.2"
00000000005409e4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000005409e8	mov	w8, #0x3a
00000000005409ec	strh	w8, [sp, #0x6]
00000000005409f0	add	x8, sp, #0x6
00000000005409f4	str	x8, [sp, #0x28]
00000000005409f8	adrp	x2, 1124 ; 0x9a4000
00000000005409fc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000540a00	add	x0, sp, #0x8
0000000000540a04	add	x1, sp, #0x6
0000000000540a08	add	x3, sp, #0x28
0000000000540a0c	add	x4, sp, #0x20
0000000000540a10	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000540a14	add	x0, x0, #0x28
0000000000540a18	adrp	x1, 1006 ; 0x92e000
0000000000540a1c	add	x1, x1, #0x4b9 ; literal pool for: "9.0.5"
0000000000540a20	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000540a24	mov	w8, #0x3b
0000000000540a28	strh	w8, [sp, #0x6]
0000000000540a2c	add	x8, sp, #0x6
0000000000540a30	str	x8, [sp, #0x28]
0000000000540a34	adrp	x2, 1124 ; 0x9a4000
0000000000540a38	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000540a3c	add	x0, sp, #0x8
0000000000540a40	add	x1, sp, #0x6
0000000000540a44	add	x3, sp, #0x28
0000000000540a48	add	x4, sp, #0x20
0000000000540a4c	bl	__ZNSt3__16__treeINS_12__value_typeItNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareItS8_NS_4lessItEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000540a50	add	x0, x0, #0x28
0000000000540a54	adrp	x1, 1006 ; 0x92e000
0000000000540a58	add	x1, x1, #0x4bf ; literal pool for: "10.0"
; ... (truncated 116 instructions)
```

### `MolDBFile::Rename(mstFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN9MolDBFile6RenameE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_PP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：154 行

```asm
000000000053fc0c	stp	x26, x25, [sp, #-0x50]!
000000000053fc10	stp	x24, x23, [sp, #0x10]
000000000053fc14	stp	x22, x21, [sp, #0x20]
000000000053fc18	stp	x20, x19, [sp, #0x30]
000000000053fc1c	stp	x29, x30, [sp, #0x40]
000000000053fc20	add	x29, sp, #0x40
000000000053fc24	mov	w9, #0x2890
000000000053fc28	adrp	x16, 1125 ; 0x9a4000
000000000053fc2c	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000053fc30	blr	x16
000000000053fc34	sub	sp, sp, #0x2, lsl #12
000000000053fc38	sub	sp, sp, #0x890
000000000053fc3c	mov	x19, x3
000000000053fc40	mov	x22, x2
000000000053fc44	adrp	x8, 1126 ; 0x9a5000
000000000053fc48	add	x8, x8, #0xc00
000000000053fc4c	adrp	x9, 1125 ; 0x9a4000
000000000053fc50	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053fc54	ldr	x9, [x9]
000000000053fc58	stur	x9, [x29, #-0x48]
000000000053fc5c	add	x24, sp, #0x1, lsl #12
000000000053fc60	add	x24, x24, #0x478
000000000053fc64	add	x23, x8, #0x10
000000000053fc68	str	x23, [sp, #0x1478]
000000000053fc6c	mov	w20, #0x1
000000000053fc70	strh	w20, [sp, #0x1480]
000000000053fc74	mov	w8, #0x1009
000000000053fc78	add	x21, x24, x8
000000000053fc7c	strb	wzr, [x21]
000000000053fc80	strb	wzr, [x24, #0xc09]
000000000053fc84	strb	wzr, [x24, #0x809]
000000000053fc88	strb	wzr, [x24, #0x409]
000000000053fc8c	add	x2, sp, #0x1, lsl #12
000000000053fc90	add	x2, x2, #0x478
000000000053fc94	bl	__ZN9MolDBFile10LocateFileE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEER8Filename
000000000053fc98	cbz	w0, 0x53fdc0
000000000053fc9c	str	x23, [sp, #0x68]
000000000053fca0	add	x25, sp, #0x68
000000000053fca4	add	x23, x25, #0x8
000000000053fca8	ldrsb	w8, [x22, #0x17]
000000000053fcac	ldr	x9, [x22]
000000000053fcb0	cmp	w8, #0x0
000000000053fcb4	csel	x1, x9, x22, lt
000000000053fcb8	strh	w20, [sp, #0x70]
000000000053fcbc	mov	w8, #0x1009
000000000053fcc0	strb	wzr, [x25, x8]
000000000053fcc4	strb	wzr, [sp, #0xc71]
000000000053fcc8	strb	wzr, [sp, #0x871]
000000000053fccc	strb	wzr, [sp, #0x471]
000000000053fcd0	mov	x0, x23
000000000053fcd4	bl	__ZN7DosPath4PathEPKc
000000000053fcd8	add	x20, sp, #0x50
000000000053fcdc	add	x0, sp, #0x50
000000000053fce0	mov	x1, x21
000000000053fce4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053fce8	ldrsb	w8, [sp, #0x67]
000000000053fcec	ldr	x9, [sp, #0x50]
000000000053fcf0	cmp	w8, #0x0
000000000053fcf4	csel	x2, x9, x20, lt
000000000053fcf8	mov	x0, x23
000000000053fcfc	mov	w1, #0x4
000000000053fd00	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000053fd04	add	x20, x24, #0x9
000000000053fd08	ldrsb	w8, [sp, #0x67]
000000000053fd0c	tbz	w8, #0x1f, 0x53fd18
000000000053fd10	ldr	x0, [sp, #0x50]
000000000053fd14	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fd18	add	x0, sp, #0x50
000000000053fd1c	mov	x1, x20
000000000053fd20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053fd24	add	x1, x25, #0x9
000000000053fd28	add	x0, sp, #0x38
000000000053fd2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053fd30	ldrsb	w8, [sp, #0x67]
000000000053fd34	ldr	x9, [sp, #0x50]
000000000053fd38	cmp	w8, #0x0
000000000053fd3c	add	x8, sp, #0x50
000000000053fd40	csel	x1, x9, x8, lt
000000000053fd44	add	x0, sp, #0x20
000000000053fd48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053fd4c	ldrsb	w8, [sp, #0x4f]
000000000053fd50	ldr	x9, [sp, #0x38]
000000000053fd54	cmp	w8, #0x0
000000000053fd58	add	x8, sp, #0x38
000000000053fd5c	csel	x1, x9, x8, lt
000000000053fd60	add	x0, sp, #0x8
000000000053fd64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053fd68	add	x0, sp, #0x20
000000000053fd6c	add	x1, sp, #0x8
000000000053fd70	mov	w2, #-0x1
000000000053fd74	mov	x3, x19
000000000053fd78	bl	__Z12ccRenameFileRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_8TristatePP5ccErr
000000000053fd7c	mov	x20, x0
000000000053fd80	ldrsb	w8, [sp, #0x1f]
000000000053fd84	tbz	w8, #0x1f, 0x53fd90
000000000053fd88	ldr	x0, [sp, #0x8]
000000000053fd8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fd90	ldrsb	w8, [sp, #0x37]
000000000053fd94	tbz	w8, #0x1f, 0x53fda0
000000000053fd98	ldr	x0, [sp, #0x20]
000000000053fd9c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fda0	ldrsb	w8, [sp, #0x4f]
000000000053fda4	tbz	w8, #0x1f, 0x53fdb0
000000000053fda8	ldr	x0, [sp, #0x38]
000000000053fdac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fdb0	ldrsb	w8, [sp, #0x67]
000000000053fdb4	tbz	w8, #0x1f, 0x53fdc0
000000000053fdb8	ldr	x0, [sp, #0x50]
000000000053fdbc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fdc0	ldur	x8, [x29, #-0x48]
000000000053fdc4	adrp	x9, 1125 ; 0x9a4000
000000000053fdc8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053fdcc	ldr	x9, [x9]
000000000053fdd0	cmp	x9, x8
000000000053fdd4	b.ne	0x53fdfc
000000000053fdd8	mov	x0, x20
000000000053fddc	add	sp, sp, #0x2, lsl #12
000000000053fde0	add	sp, sp, #0x890
000000000053fde4	ldp	x29, x30, [sp, #0x40]
000000000053fde8	ldp	x20, x19, [sp, #0x30]
000000000053fdec	ldp	x22, x21, [sp, #0x20]
000000000053fdf0	ldp	x24, x23, [sp, #0x10]
000000000053fdf4	ldp	x26, x25, [sp], #0x50
000000000053fdf8	ret
000000000053fdfc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000053fe00	mov	x19, x0
000000000053fe04	ldrsb	w8, [sp, #0x1f]
000000000053fe08	tbz	w8, #0x1f, 0x53fe1c
000000000053fe0c	ldr	x0, [sp, #0x8]
000000000053fe10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fe14	b	0x53fe1c
000000000053fe18	mov	x19, x0
000000000053fe1c	ldrsb	w8, [sp, #0x37]
000000000053fe20	tbz	w8, #0x1f, 0x53fe34
000000000053fe24	ldr	x0, [sp, #0x20]
000000000053fe28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fe2c	b	0x53fe34
000000000053fe30	mov	x19, x0
000000000053fe34	ldrsb	w8, [sp, #0x4f]
000000000053fe38	tbz	w8, #0x1f, 0x53fe54
000000000053fe3c	ldr	x0, [sp, #0x38]
000000000053fe40	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fe44	b	0x53fe54
000000000053fe48	b	0x53fe50
000000000053fe4c	b	0x53fe68
000000000053fe50	mov	x19, x0
000000000053fe54	ldrsb	w8, [sp, #0x67]
000000000053fe58	tbz	w8, #0x1f, 0x53fe6c
000000000053fe5c	ldr	x0, [sp, #0x50]
000000000053fe60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fe64	b	0x53fe6c
000000000053fe68	mov	x19, x0
000000000053fe6c	mov	x0, x19
000000000053fe70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBFile::TooEarlyException(unsigned short)`

- **符号原名**：`__ZN9MolDBFile17TooEarlyExceptionEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：145 行

```asm
000000000053f4d4	sub	sp, sp, #0xe0
000000000053f4d8	stp	x20, x19, [sp, #0xc0]
000000000053f4dc	stp	x29, x30, [sp, #0xd0]
000000000053f4e0	add	x29, sp, #0xd0
000000000053f4e4	mov	x19, x0
000000000053f4e8	adrp	x1, 1007 ; 0x92e000
000000000053f4ec	add	x1, x1, #0x505 ; literal pool for: "Requested version = "
000000000053f4f0	add	x0, sp, #0x38
000000000053f4f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053f4f8	add	x20, sp, #0x20
000000000053f4fc	add	x8, sp, #0x20
000000000053f500	mov	x0, x19
000000000053f504	mov	x1, #0x0
000000000053f508	bl	__ZN2cs8NumToStrEiPKc
000000000053f50c	ldrb	w8, [sp, #0x37]
000000000053f510	sxtb	w9, w8
000000000053f514	ldp	x10, x11, [sp, #0x20]
000000000053f518	cmp	w9, #0x0
000000000053f51c	csel	x1, x10, x20, lt
000000000053f520	csel	x2, x11, x8, lt
000000000053f524	add	x0, sp, #0x38
000000000053f528	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000053f52c	ldr	q0, [x0]
000000000053f530	ldr	x8, [x0, #0x10]
000000000053f534	str	x8, [sp, #0x60]
000000000053f538	str	q0, [sp, #0x50]
000000000053f53c	stp	xzr, xzr, [x0, #0x8]
000000000053f540	str	xzr, [x0]
000000000053f544	adrp	x1, 1007 ; 0x92e000
000000000053f548	add	x1, x1, #0x51a ; literal pool for: "; lowest available = "
000000000053f54c	add	x0, sp, #0x50
000000000053f550	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000053f554	ldr	q0, [x0]
000000000053f558	ldr	x8, [x0, #0x10]
000000000053f55c	stur	x8, [x29, #-0x50]
000000000053f560	stur	q0, [x29, #-0x60]
000000000053f564	stp	xzr, xzr, [x0, #0x8]
000000000053f568	str	xzr, [x0]
000000000053f56c	adrp	x8, 1192 ; 0x9e7000
000000000053f570	add	x8, x8, #0xe84
000000000053f574	ldrh	w0, [x8]
000000000053f578	add	x19, sp, #0x8
000000000053f57c	add	x8, sp, #0x8
000000000053f580	mov	x1, #0x0
000000000053f584	bl	__ZN2cs8NumToStrEiPKc
000000000053f588	ldrb	w8, [sp, #0x1f]
000000000053f58c	sxtb	w9, w8
000000000053f590	ldp	x10, x11, [sp, #0x8]
000000000053f594	cmp	w9, #0x0
000000000053f598	csel	x1, x10, x19, lt
000000000053f59c	csel	x2, x11, x8, lt
000000000053f5a0	sub	x0, x29, #0x60
000000000053f5a4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000053f5a8	ldr	q0, [x0]
000000000053f5ac	ldr	x8, [x0, #0x10]
000000000053f5b0	stur	x8, [x29, #-0x30]
000000000053f5b4	stur	q0, [x29, #-0x40]
000000000053f5b8	stp	xzr, xzr, [x0, #0x8]
000000000053f5bc	str	xzr, [x0]
000000000053f5c0	ldursb	w8, [x29, #-0x29]
000000000053f5c4	ldur	x9, [x29, #-0x40]
000000000053f5c8	cmp	w8, #0x0
000000000053f5cc	sub	x8, x29, #0x40
000000000053f5d0	csel	x1, x9, x8, lt
000000000053f5d4	sub	x0, x29, #0x28
000000000053f5d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053f5dc	sub	x1, x29, #0x28
000000000053f5e0	mov	w0, #0xb70
000000000053f5e4	mov	w2, #0x0
000000000053f5e8	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
000000000053f5ec	ldursb	w8, [x29, #-0x11]
000000000053f5f0	tbz	w8, #0x1f, 0x53f5fc
000000000053f5f4	ldur	x0, [x29, #-0x28]
000000000053f5f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f5fc	ldursb	w8, [x29, #-0x29]
000000000053f600	tbz	w8, #0x1f, 0x53f60c
000000000053f604	ldur	x0, [x29, #-0x40]
000000000053f608	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f60c	ldrsb	w8, [sp, #0x1f]
000000000053f610	tbz	w8, #0x1f, 0x53f61c
000000000053f614	ldr	x0, [sp, #0x8]
000000000053f618	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f61c	ldursb	w8, [x29, #-0x49]
000000000053f620	tbz	w8, #0x1f, 0x53f62c
000000000053f624	ldur	x0, [x29, #-0x60]
000000000053f628	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f62c	ldrsb	w8, [sp, #0x67]
000000000053f630	tbz	w8, #0x1f, 0x53f63c
000000000053f634	ldr	x0, [sp, #0x50]
000000000053f638	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f63c	ldrsb	w8, [sp, #0x37]
000000000053f640	tbz	w8, #0x1f, 0x53f64c
000000000053f644	ldr	x0, [sp, #0x20]
000000000053f648	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f64c	ldrsb	w8, [sp, #0x4f]
000000000053f650	tbz	w8, #0x1f, 0x53f65c
000000000053f654	ldr	x0, [sp, #0x38]
000000000053f658	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f65c	ldp	x29, x30, [sp, #0xd0]
000000000053f660	ldp	x20, x19, [sp, #0xc0]
000000000053f664	add	sp, sp, #0xe0
000000000053f668	ret
000000000053f66c	mov	x19, x0
000000000053f670	ldursb	w8, [x29, #-0x11]
000000000053f674	tbz	w8, #0x1f, 0x53f688
000000000053f678	ldur	x0, [x29, #-0x28]
000000000053f67c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f680	b	0x53f688
000000000053f684	mov	x19, x0
000000000053f688	ldursb	w8, [x29, #-0x29]
000000000053f68c	tbz	w8, #0x1f, 0x53f6a0
000000000053f690	ldur	x0, [x29, #-0x40]
000000000053f694	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f698	b	0x53f6a0
000000000053f69c	mov	x19, x0
000000000053f6a0	ldrsb	w8, [sp, #0x1f]
000000000053f6a4	tbz	w8, #0x1f, 0x53f6b8
000000000053f6a8	ldr	x0, [sp, #0x8]
000000000053f6ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f6b0	b	0x53f6b8
000000000053f6b4	mov	x19, x0
000000000053f6b8	ldursb	w8, [x29, #-0x49]
000000000053f6bc	tbz	w8, #0x1f, 0x53f6d0
000000000053f6c0	ldur	x0, [x29, #-0x60]
000000000053f6c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f6c8	b	0x53f6d0
000000000053f6cc	mov	x19, x0
000000000053f6d0	ldrsb	w8, [sp, #0x67]
000000000053f6d4	tbz	w8, #0x1f, 0x53f6e8
000000000053f6d8	ldr	x0, [sp, #0x50]
000000000053f6dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f6e0	b	0x53f6e8
000000000053f6e4	mov	x19, x0
000000000053f6e8	ldrsb	w8, [sp, #0x37]
000000000053f6ec	tbz	w8, #0x1f, 0x53f700
000000000053f6f0	ldr	x0, [sp, #0x20]
000000000053f6f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f6f8	b	0x53f700
000000000053f6fc	mov	x19, x0
000000000053f700	ldrsb	w8, [sp, #0x4f]
000000000053f704	tbz	w8, #0x1f, 0x53f710
000000000053f708	ldr	x0, [sp, #0x38]
000000000053f70c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f710	mov	x0, x19
000000000053f714	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBFile::mstWrite(void const*, long long, bool)`

- **符号原名**：`__ZN9MolDBFile8mstWriteEPKvxb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
000000000053ffe0	sub	sp, sp, #0x70
000000000053ffe4	stp	x28, x27, [sp, #0x10]
000000000053ffe8	stp	x26, x25, [sp, #0x20]
000000000053ffec	stp	x24, x23, [sp, #0x30]
000000000053fff0	stp	x22, x21, [sp, #0x40]
000000000053fff4	stp	x20, x19, [sp, #0x50]
000000000053fff8	stp	x29, x30, [sp, #0x60]
000000000053fffc	add	x29, sp, #0x60
0000000000540000	mov	x20, x2
0000000000540004	mov	x21, x1
0000000000540008	mov	x19, x0
000000000054000c	ldrb	w8, [x0, #0x54]
0000000000540010	cbz	w8, 0x54016c
0000000000540014	cmp	x20, #0x1
0000000000540018	b.lt	0x540198
000000000054001c	mov	x26, #0x0
0000000000540020	add	x22, x19, #0x58
0000000000540024	add	x23, x19, #0x68
0000000000540028	mov	x28, #0xfffffffffffffff
000000000054002c	mov	x24, x20
0000000000540030	str	xzr, [sp, #0x8]
0000000000540034	add	x1, sp, #0x8
0000000000540038	mov	x0, x19
000000000054003c	bl	__ZNK9MolDBFile35GetCurrentBufferedMemorySegmentImplEPx
0000000000540040	cbz	x0, 0x540070
0000000000540044	ldr	x2, [sp, #0x8]
0000000000540048	cmp	x24, x2
000000000054004c	b.ge	0x540058
0000000000540050	str	x24, [sp, #0x8]
0000000000540054	mov	x2, x24
0000000000540058	add	x1, x21, x26
000000000054005c	bl	0x889688 ; symbol stub for: _memcpy
0000000000540060	ldr	x8, [sp, #0x8]
0000000000540064	ldr	x9, [x19, #0x80]
0000000000540068	add	x9, x9, x8
000000000054006c	b	0x540154
0000000000540070	str	x24, [sp, #0x8]
0000000000540074	mov	x0, x24
0000000000540078	bl	0x88928c ; symbol stub for: __Znam
000000000054007c	mov	x25, x0
0000000000540080	add	x1, x21, x26
0000000000540084	mov	x2, x24
0000000000540088	bl	0x889688 ; symbol stub for: _memcpy
000000000054008c	ldp	x9, x8, [x19, #0x60]
0000000000540090	cmp	x9, x8
0000000000540094	b.hs	0x5400a8
0000000000540098	stp	x25, x24, [x9]
000000000054009c	add	x8, x9, #0x10
00000000005400a0	str	x8, [x19, #0x60]
00000000005400a4	b	0x540144
00000000005400a8	ldr	x10, [x22]
00000000005400ac	sub	x9, x9, x10
00000000005400b0	asr	x27, x9, #4
00000000005400b4	add	x9, x27, #0x1
00000000005400b8	lsr	x11, x9, #60
00000000005400bc	cbnz	x11, 0x5401bc
00000000005400c0	sub	x8, x8, x10
00000000005400c4	asr	x10, x8, #3
00000000005400c8	cmp	x10, x9
00000000005400cc	csel	x9, x10, x9, hi
00000000005400d0	mov	x10, #0x7ffffffffffffff0
00000000005400d4	cmp	x8, x10
00000000005400d8	csel	x1, x9, x28, lo
00000000005400dc	cbz	x1, 0x5400ec
00000000005400e0	mov	x0, x23
00000000005400e4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIPvmEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000005400e8	b	0x5400f0
00000000005400ec	mov	x0, #0x0
00000000005400f0	add	x9, x0, x27, lsl #4
00000000005400f4	stp	x25, x24, [x9]
00000000005400f8	ldp	x11, x8, [x19, #0x58]
00000000005400fc	mov	x10, x9
0000000000540100	cmp	x8, x11
0000000000540104	b.eq	0x540128
0000000000540108	ldur	q0, [x8, #-0x10]
000000000054010c	stur	q0, [x10, #-0x10]
0000000000540110	sub	x10, x10, #0x10
0000000000540114	sub	x12, x8, #0x10
0000000000540118	mov	x8, x12
000000000054011c	cmp	x12, x11
0000000000540120	b.ne	0x540108
0000000000540124	ldr	x8, [x22]
0000000000540128	add	x11, x0, x1, lsl #4
000000000054012c	add	x9, x9, #0x10
0000000000540130	stp	x10, x9, [x19, #0x58]
0000000000540134	str	x11, [x19, #0x68]
0000000000540138	cbz	x8, 0x540144
000000000054013c	mov	x0, x8
0000000000540140	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000540144	ldr	x8, [sp, #0x8]
0000000000540148	ldr	x9, [x19, #0x70]
000000000054014c	add	x9, x9, x8
0000000000540150	str	x9, [x19, #0x70]
0000000000540154	str	x9, [x19, #0x80]
0000000000540158	add	x26, x8, x26
000000000054015c	sub	x24, x20, x26
0000000000540160	cmp	x24, #0x0
0000000000540164	b.gt	0x540030
0000000000540168	b	0x540198
000000000054016c	add	x0, x19, #0x8
0000000000540170	mov	x1, x21
0000000000540174	mov	x2, x20
0000000000540178	mov	w3, #0x10
000000000054017c	mov	x4, #0x0
0000000000540180	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
0000000000540184	tbnz	w0, #0x0, 0x540198
0000000000540188	mov	x0, x19
000000000054018c	mov	w1, #0xb60
0000000000540190	mov	w2, #0x1
0000000000540194	bl	__ZNK9MolDBFile18MolDbFileExceptionEib
0000000000540198	mov	w0, #0x1
000000000054019c	ldp	x29, x30, [sp, #0x60]
00000000005401a0	ldp	x20, x19, [sp, #0x50]
00000000005401a4	ldp	x22, x21, [sp, #0x40]
00000000005401a8	ldp	x24, x23, [sp, #0x30]
00000000005401ac	ldp	x26, x25, [sp, #0x20]
00000000005401b0	ldp	x28, x27, [sp, #0x10]
00000000005401b4	add	sp, sp, #0x70
00000000005401b8	ret
00000000005401bc	mov	x0, x22
00000000005401c0	bl	__ZNKSt3__16vectorINS_4pairIPvmEENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
```

### `MolDBFile::MolDbFileException(int, bool) const`

- **符号原名**：`__ZNK9MolDBFile18MolDbFileExceptionEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
000000000053f718	sub	sp, sp, #0x80
000000000053f71c	stp	x20, x19, [sp, #0x60]
000000000053f720	stp	x29, x30, [sp, #0x70]
000000000053f724	add	x29, sp, #0x70
000000000053f728	mov	x20, x2
000000000053f72c	mov	x19, x1
000000000053f730	ldrsb	w8, [x0, #0x47]
000000000053f734	tbnz	w8, #0x1f, 0x53f754
000000000053f738	add	x8, x0, #0x30
000000000053f73c	ldr	q0, [x8]
000000000053f740	stur	q0, [x29, #-0x30]
000000000053f744	ldr	x8, [x8, #0x10]
000000000053f748	stur	x8, [x29, #-0x20]
000000000053f74c	cbnz	w20, 0x53f764
000000000053f750	b	0x53f7e0
000000000053f754	ldp	x1, x2, [x0, #0x30]
000000000053f758	sub	x0, x29, #0x30
000000000053f75c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000053f760	cbz	w20, 0x53f7e0
000000000053f764	add	x8, sp, #0x8
000000000053f768	mov	w0, #0x0
000000000053f76c	bl	__ZN5ccErr19GetLastError_StringEj
000000000053f770	adrp	x2, 983 ; 0x916000
000000000053f774	add	x2, x2, #0x19d ; literal pool for: ": "
000000000053f778	add	x0, sp, #0x8
000000000053f77c	mov	x1, #0x0
000000000053f780	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000053f784	ldr	q0, [x0]
000000000053f788	ldr	x8, [x0, #0x10]
000000000053f78c	str	x8, [sp, #0x30]
000000000053f790	str	q0, [sp, #0x20]
000000000053f794	stp	xzr, xzr, [x0, #0x8]
000000000053f798	str	xzr, [x0]
000000000053f79c	ldrb	w8, [sp, #0x37]
000000000053f7a0	sxtb	w9, w8
000000000053f7a4	ldp	x10, x11, [sp, #0x20]
000000000053f7a8	cmp	w9, #0x0
000000000053f7ac	add	x9, sp, #0x20
000000000053f7b0	csel	x1, x10, x9, lt
000000000053f7b4	csel	x2, x11, x8, lt
000000000053f7b8	sub	x0, x29, #0x30
000000000053f7bc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000053f7c0	ldrsb	w8, [sp, #0x37]
000000000053f7c4	tbz	w8, #0x1f, 0x53f7d0
000000000053f7c8	ldr	x0, [sp, #0x20]
000000000053f7cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f7d0	ldrsb	w8, [sp, #0x1f]
000000000053f7d4	tbz	w8, #0x1f, 0x53f7e0
000000000053f7d8	ldr	x0, [sp, #0x8]
000000000053f7dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f7e0	ldursb	w8, [x29, #-0x19]
000000000053f7e4	ldur	x9, [x29, #-0x30]
000000000053f7e8	cmp	w8, #0x0
000000000053f7ec	sub	x8, x29, #0x30
000000000053f7f0	csel	x1, x9, x8, lt
000000000053f7f4	add	x0, sp, #0x20
000000000053f7f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053f7fc	tbz	w20, #0x0, 0x53f808
000000000053f800	mov	w2, #0x0
000000000053f804	b	0x53f810
000000000053f808	bl	0x88934c ; symbol stub for: ___error
000000000053f80c	ldr	w2, [x0]
000000000053f810	add	x1, sp, #0x20
000000000053f814	mov	x0, x19
000000000053f818	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
000000000053f81c	ldrsb	w8, [sp, #0x37]
000000000053f820	tbz	w8, #0x1f, 0x53f82c
000000000053f824	ldr	x0, [sp, #0x20]
000000000053f828	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f82c	ldursb	w8, [x29, #-0x19]
000000000053f830	tbz	w8, #0x1f, 0x53f83c
000000000053f834	ldur	x0, [x29, #-0x30]
000000000053f838	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f83c	ldp	x29, x30, [sp, #0x70]
000000000053f840	ldp	x20, x19, [sp, #0x60]
000000000053f844	add	sp, sp, #0x80
000000000053f848	ret
000000000053f84c	mov	x19, x0
000000000053f850	ldrsb	w8, [sp, #0x37]
000000000053f854	tbz	w8, #0x1f, 0x53f868
000000000053f858	ldr	x0, [sp, #0x20]
000000000053f85c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f860	b	0x53f868
000000000053f864	mov	x19, x0
000000000053f868	ldrsb	w8, [sp, #0x1f]
000000000053f86c	tbz	w8, #0x1f, 0x53f898
000000000053f870	ldr	x0, [sp, #0x8]
000000000053f874	b	0x53f894
000000000053f878	b	0x53f87c
000000000053f87c	mov	x19, x0
000000000053f880	b	0x53f898
000000000053f884	mov	x19, x0
000000000053f888	ldrsb	w8, [sp, #0x37]
000000000053f88c	tbz	w8, #0x1f, 0x53f898
000000000053f890	ldr	x0, [sp, #0x20]
000000000053f894	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f898	ldursb	w8, [x29, #-0x19]
000000000053f89c	tbz	w8, #0x1f, 0x53f8a8
000000000053f8a0	ldur	x0, [x29, #-0x30]
000000000053f8a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f8a8	mov	x0, x19
000000000053f8ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBFile::GetBufferSinceLastCheckPoint(unsigned long&)`

- **符号原名**：`__ZN9MolDBFile28GetBufferSinceLastCheckPointERm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
0000000000540c2c	stp	x28, x27, [sp, #-0x60]!
0000000000540c30	stp	x26, x25, [sp, #0x10]
0000000000540c34	stp	x24, x23, [sp, #0x20]
0000000000540c38	stp	x22, x21, [sp, #0x30]
0000000000540c3c	stp	x20, x19, [sp, #0x40]
0000000000540c40	stp	x29, x30, [sp, #0x50]
0000000000540c44	add	x29, sp, #0x50
0000000000540c48	mov	x19, x8
0000000000540c4c	stp	xzr, xzr, [x8]
0000000000540c50	str	xzr, [x8, #0x10]
0000000000540c54	ldp	x8, x9, [x0, #0x70]
0000000000540c58	sub	x10, x8, x9
0000000000540c5c	str	x10, [x1]
0000000000540c60	ldp	x10, x23, [x0, #0x58]
0000000000540c64	cmp	x23, x10
0000000000540c68	ccmp	x8, x9, #0x4, ne
0000000000540c6c	b.eq	0x540d60
0000000000540c70	mov	x20, x1
0000000000540c74	mov	x21, x0
0000000000540c78	mov	x24, #0x0
0000000000540c7c	add	x22, x19, #0x10
0000000000540c80	mov	x25, #0x7ffffffffffffff0
0000000000540c84	mov	x26, #0xfffffffffffffff
0000000000540c88	mov	x27, x23
0000000000540c8c	sub	x23, x23, #0x10
0000000000540c90	ldp	x8, x9, [x19, #0x8]
0000000000540c94	cmp	x8, x9
0000000000540c98	b.eq	0x540cac
0000000000540c9c	ldr	q0, [x23]
0000000000540ca0	str	q0, [x8], #0x10
0000000000540ca4	str	x8, [x19, #0x8]
0000000000540ca8	b	0x540d44
0000000000540cac	ldr	x9, [x19]
0000000000540cb0	sub	x8, x8, x9
0000000000540cb4	asr	x28, x8, #4
0000000000540cb8	add	x9, x28, #0x1
0000000000540cbc	lsr	x10, x9, #60
0000000000540cc0	cbnz	x10, 0x540d7c
0000000000540cc4	asr	x10, x8, #3
0000000000540cc8	cmp	x10, x9
0000000000540ccc	csel	x9, x10, x9, hi
0000000000540cd0	cmp	x8, x25
0000000000540cd4	csel	x1, x9, x26, lo
0000000000540cd8	cbz	x1, 0x540ce8
0000000000540cdc	mov	x0, x22
0000000000540ce0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIPvmEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000540ce4	b	0x540cec
0000000000540ce8	mov	x0, #0x0
0000000000540cec	add	x9, x0, x28, lsl #4
0000000000540cf0	ldr	q0, [x23]
0000000000540cf4	str	q0, [x9]
0000000000540cf8	ldp	x11, x8, [x19]
0000000000540cfc	mov	x10, x9
0000000000540d00	cmp	x8, x11
0000000000540d04	b.eq	0x540d28
0000000000540d08	ldur	q0, [x8, #-0x10]
0000000000540d0c	stur	q0, [x10, #-0x10]
0000000000540d10	sub	x10, x10, #0x10
0000000000540d14	sub	x12, x8, #0x10
0000000000540d18	mov	x8, x12
0000000000540d1c	cmp	x12, x11
0000000000540d20	b.ne	0x540d08
0000000000540d24	ldr	x8, [x19]
0000000000540d28	add	x11, x0, x1, lsl #4
0000000000540d2c	add	x9, x9, #0x10
0000000000540d30	stp	x10, x9, [x19]
0000000000540d34	str	x11, [x19, #0x10]
0000000000540d38	cbz	x8, 0x540d44
0000000000540d3c	mov	x0, x8
0000000000540d40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000540d44	ldur	x8, [x27, #-0x8]
0000000000540d48	add	x24, x8, x24
0000000000540d4c	ldr	x8, [x21, #0x58]
0000000000540d50	ldr	x9, [x20]
0000000000540d54	cmp	x23, x8
0000000000540d58	ccmp	x24, x9, #0x2, ne
0000000000540d5c	b.lo	0x540c88
0000000000540d60	ldp	x29, x30, [sp, #0x50]
0000000000540d64	ldp	x20, x19, [sp, #0x40]
0000000000540d68	ldp	x22, x21, [sp, #0x30]
0000000000540d6c	ldp	x24, x23, [sp, #0x20]
0000000000540d70	ldp	x26, x25, [sp, #0x10]
0000000000540d74	ldp	x28, x27, [sp], #0x60
0000000000540d78	ret
0000000000540d7c	mov	x0, x19
0000000000540d80	bl	__ZNKSt3__16vectorINS_4pairIPvmEENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
0000000000540d84	brk	#0x1
0000000000540d88	b	0x540d8c
0000000000540d8c	mov	x20, x0
0000000000540d90	ldr	x0, [x19]
0000000000540d94	cbz	x0, 0x540da0
0000000000540d98	str	x0, [x19, #0x8]
0000000000540d9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000540da0	mov	x0, x20
0000000000540da4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBFile::LocateFile(mstFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Filename&)`

- **符号原名**：`__ZN9MolDBFile10LocateFileE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEER8Filename`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：94 行

```asm
000000000053f958	stp	x22, x21, [sp, #-0x30]!
000000000053f95c	stp	x20, x19, [sp, #0x10]
000000000053f960	stp	x29, x30, [sp, #0x20]
000000000053f964	add	x29, sp, #0x20
000000000053f968	mov	w9, #0x1420
000000000053f96c	adrp	x16, 1125 ; 0x9a4000
000000000053f970	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000053f974	blr	x16
000000000053f978	sub	sp, sp, #0x1, lsl #12
000000000053f97c	sub	sp, sp, #0x420
000000000053f980	adrp	x8, 1125 ; 0x9a4000
000000000053f984	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053f988	ldr	x8, [x8]
000000000053f98c	stur	x8, [x29, #-0x28]
000000000053f990	ldrb	w9, [x1, #0x17]
000000000053f994	sxtb	w8, w9
000000000053f998	ldr	x10, [x1, #0x8]
000000000053f99c	cmp	w8, #0x0
000000000053f9a0	csel	x9, x10, x9, lt
000000000053f9a4	cbz	x9, 0x53fa7c
000000000053f9a8	mov	x19, x2
000000000053f9ac	mov	x20, x0
000000000053f9b0	adrp	x9, 1126 ; 0x9a5000
000000000053f9b4	add	x9, x9, #0xc00
000000000053f9b8	add	x9, x9, #0x10
000000000053f9bc	str	x9, [sp, #0x8]
000000000053f9c0	add	x21, sp, #0x8
000000000053f9c4	add	x0, x21, #0x8
000000000053f9c8	ldr	x9, [x1]
000000000053f9cc	cmp	w8, #0x0
000000000053f9d0	csel	x1, x9, x1, lt
000000000053f9d4	mov	w8, #0x1
000000000053f9d8	strh	w8, [sp, #0x10]
000000000053f9dc	mov	w8, #0x1009
000000000053f9e0	strb	wzr, [x21, x8]
000000000053f9e4	strb	wzr, [sp, #0xc11]
000000000053f9e8	strb	wzr, [sp, #0x811]
000000000053f9ec	strb	wzr, [sp, #0x411]
000000000053f9f0	bl	__ZN7DosPath4PathEPKc
000000000053f9f4	add	x1, sp, #0x8
000000000053f9f8	mov	x0, x19
000000000053f9fc	bl	__ZN8FilenameaSERKS_
000000000053fa00	add	x8, sp, #0x8
000000000053fa04	mov	x0, x20
000000000053fa08	mov	w1, #0x270f
000000000053fa0c	bl	__Z16MstFileExtension11mstFileTypet
000000000053fa10	ldrsb	w8, [sp, #0x1f]
000000000053fa14	ldr	x9, [sp, #0x8]
000000000053fa18	cmp	w8, #0x0
000000000053fa1c	csel	x2, x9, x21, lt
000000000053fa20	add	x21, x19, #0x8
000000000053fa24	mov	x0, x21
000000000053fa28	mov	w1, #0x4
000000000053fa2c	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000053fa30	ldrsb	w8, [sp, #0x1f]
000000000053fa34	tbz	w8, #0x1f, 0x53fa40
000000000053fa38	ldr	x0, [sp, #0x8]
000000000053fa3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fa40	mov	x0, x19
000000000053fa44	bl	__ZNK8Filename6ExistsEv
000000000053fa48	tbz	w0, #0x0, 0x53fa54
000000000053fa4c	mov	w0, #0x1
000000000053fa50	b	0x53fa80
000000000053fa54	cmp	w20, #0x2
000000000053fa58	b.ne	0x53fa7c
000000000053fa5c	adrp	x2, 982 ; 0x915000
000000000053fa60	add	x2, x2, #0xdd0 ; literal pool for: ".msi"
000000000053fa64	mov	x0, x21
000000000053fa68	mov	w1, #0x4
000000000053fa6c	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000053fa70	mov	x0, x19
000000000053fa74	bl	__ZNK8Filename6ExistsEv
000000000053fa78	b	0x53fa80
000000000053fa7c	mov	w0, #0x0
000000000053fa80	ldur	x8, [x29, #-0x28]
000000000053fa84	adrp	x9, 1125 ; 0x9a4000
000000000053fa88	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053fa8c	ldr	x9, [x9]
000000000053fa90	cmp	x9, x8
000000000053fa94	b.ne	0x53fab0
000000000053fa98	add	sp, sp, #0x1, lsl #12
000000000053fa9c	add	sp, sp, #0x420
000000000053faa0	ldp	x29, x30, [sp, #0x20]
000000000053faa4	ldp	x20, x19, [sp, #0x10]
000000000053faa8	ldp	x22, x21, [sp], #0x30
000000000053faac	ret
000000000053fab0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000053fab4	mov	x19, x0
000000000053fab8	ldrsb	w8, [sp, #0x1f]
000000000053fabc	tbz	w8, #0x1f, 0x53fac8
000000000053fac0	ldr	x0, [sp, #0x8]
000000000053fac4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fac8	mov	x0, x19
000000000053facc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBFile::SetUpFilename(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN9MolDBFile13SetUpFilenameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
000000000053ef94	stp	x28, x27, [sp, #-0x40]!
000000000053ef98	stp	x22, x21, [sp, #0x10]
000000000053ef9c	stp	x20, x19, [sp, #0x20]
000000000053efa0	stp	x29, x30, [sp, #0x30]
000000000053efa4	add	x29, sp, #0x30
000000000053efa8	mov	w9, #0x1430
000000000053efac	adrp	x16, 1126 ; 0x9a4000
000000000053efb0	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000053efb4	blr	x16
000000000053efb8	sub	sp, sp, #0x1, lsl #12
000000000053efbc	sub	sp, sp, #0x430
000000000053efc0	adrp	x8, 1126 ; 0x9a4000
000000000053efc4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053efc8	ldr	x8, [x8]
000000000053efcc	stur	x8, [x29, #-0x38]
000000000053efd0	ldrb	w8, [x0, #0x54]
000000000053efd4	cbnz	w8, 0x53f0c0
000000000053efd8	mov	x21, x2
000000000053efdc	mov	x19, x0
000000000053efe0	adrp	x8, 1127 ; 0x9a5000
000000000053efe4	add	x8, x8, #0xc00
000000000053efe8	add	x8, x8, #0x10
000000000053efec	str	x8, [sp, #0x18]
000000000053eff0	add	x8, sp, #0x18
000000000053eff4	add	x20, x8, #0x8
000000000053eff8	ldrsb	w9, [x1, #0x17]
000000000053effc	ldr	x10, [x1]
000000000053f000	cmp	w9, #0x0
000000000053f004	csel	x1, x10, x1, lt
000000000053f008	mov	w9, #0x1
000000000053f00c	strh	w9, [sp, #0x20]
000000000053f010	mov	w9, #0x1009
000000000053f014	strb	wzr, [x8, x9]
000000000053f018	strb	wzr, [sp, #0xc21]
000000000053f01c	strb	wzr, [sp, #0x821]
000000000053f020	strb	wzr, [sp, #0x421]
000000000053f024	add	x22, x8, #0x9
000000000053f028	mov	x0, x20
000000000053f02c	bl	__ZN7DosPath4PathEPKc
000000000053f030	ldr	x8, [x19]
000000000053f034	ldr	x8, [x8, #0x40]
000000000053f038	mov	x0, x19
000000000053f03c	blr	x8
000000000053f040	mov	x2, x0
000000000053f044	mov	x0, x20
000000000053f048	mov	w1, #0x4
000000000053f04c	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000053f050	add	x0, sp, #0x18
000000000053f054	bl	__ZNK8Filename6ExistsEv
000000000053f058	tbnz	w0, #0x0, 0x53f060
000000000053f05c	cbz	w21, 0x53f070
000000000053f060	cbz	w21, 0x53f090
000000000053f064	ldrh	w8, [x19, #0x48]
000000000053f068	cmp	w8, #0x32
000000000053f06c	b.hi	0x53f090
000000000053f070	ldr	x8, [x19]
000000000053f074	ldr	x8, [x8, #0x48]
000000000053f078	mov	x0, x19
000000000053f07c	blr	x8
000000000053f080	mov	x2, x0
000000000053f084	mov	x0, x20
000000000053f088	mov	w1, #0x4
000000000053f08c	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000053f090	mov	x0, sp
000000000053f094	mov	x1, x22
000000000053f098	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053f09c	add	x20, x19, #0x30
000000000053f0a0	ldrsb	w8, [x19, #0x47]
000000000053f0a4	tbz	w8, #0x1f, 0x53f0b0
000000000053f0a8	ldr	x0, [x20]
000000000053f0ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f0b0	ldr	q0, [sp]
000000000053f0b4	str	q0, [x20]
000000000053f0b8	ldr	x8, [sp, #0x10]
000000000053f0bc	str	x8, [x20, #0x10]
000000000053f0c0	ldur	x8, [x29, #-0x38]
000000000053f0c4	adrp	x9, 1125 ; 0x9a4000
000000000053f0c8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053f0cc	ldr	x9, [x9]
000000000053f0d0	cmp	x9, x8
000000000053f0d4	b.ne	0x53f0f4
000000000053f0d8	add	sp, sp, #0x1, lsl #12
000000000053f0dc	add	sp, sp, #0x430
000000000053f0e0	ldp	x29, x30, [sp, #0x30]
000000000053f0e4	ldp	x20, x19, [sp, #0x20]
000000000053f0e8	ldp	x22, x21, [sp, #0x10]
000000000053f0ec	ldp	x28, x27, [sp], #0x40
000000000053f0f0	ret
000000000053f0f4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `MolDBFile::Delete(mstFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN9MolDBFile6DeleteE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
000000000053fad0	stp	x24, x23, [sp, #-0x40]!
000000000053fad4	stp	x22, x21, [sp, #0x10]
000000000053fad8	stp	x20, x19, [sp, #0x20]
000000000053fadc	stp	x29, x30, [sp, #0x30]
000000000053fae0	add	x29, sp, #0x30
000000000053fae4	mov	w9, #0x1430
000000000053fae8	adrp	x16, 1125 ; 0x9a4000
000000000053faec	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000053faf0	blr	x16
000000000053faf4	sub	sp, sp, #0x1, lsl #12
000000000053faf8	sub	sp, sp, #0x430
000000000053fafc	mov	x19, x2
000000000053fb00	mov	x20, x1
000000000053fb04	mov	x21, x0
000000000053fb08	adrp	x8, 1126 ; 0x9a5000
000000000053fb0c	add	x8, x8, #0xc00
000000000053fb10	adrp	x9, 1125 ; 0x9a4000
000000000053fb14	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053fb18	ldr	x9, [x9]
000000000053fb1c	stur	x9, [x29, #-0x38]
000000000053fb20	add	x8, x8, #0x10
000000000053fb24	str	x8, [sp, #0x18]
000000000053fb28	mov	w22, #0x1
000000000053fb2c	strh	w22, [sp, #0x20]
000000000053fb30	mov	w8, #0x1009
000000000053fb34	add	x23, sp, #0x18
000000000053fb38	strb	wzr, [x23, x8]
000000000053fb3c	strb	wzr, [sp, #0xc21]
000000000053fb40	strb	wzr, [sp, #0x821]
000000000053fb44	strb	wzr, [sp, #0x421]
000000000053fb48	add	x2, sp, #0x18
000000000053fb4c	bl	__ZN9MolDBFile10LocateFileE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEER8Filename
000000000053fb50	cbz	w0, 0x53fbb4
000000000053fb54	add	x1, x23, #0x9
000000000053fb58	mov	x0, sp
000000000053fb5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000053fb60	mov	x0, sp
000000000053fb64	mov	x1, x19
000000000053fb68	bl	__Z12ccDeleteFileRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPP5ccErr
000000000053fb6c	mov	x22, x0
000000000053fb70	ldrsb	w8, [sp, #0x17]
000000000053fb74	tbnz	w8, #0x1f, 0x53fb9c
000000000053fb78	tbz	w22, #0x0, 0x53fba8
000000000053fb7c	cmp	w21, #0x2
000000000053fb80	b.ne	0x53fbb0
000000000053fb84	mov	w0, #0x2
000000000053fb88	mov	x1, x20
000000000053fb8c	mov	x2, x19
000000000053fb90	bl	__ZN9MolDBFile6DeleteE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPP5ccErr
000000000053fb94	mov	x22, x0
000000000053fb98	b	0x53fbb4
000000000053fb9c	ldr	x0, [sp]
000000000053fba0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fba4	tbnz	w22, #0x0, 0x53fb7c
000000000053fba8	mov	w22, #0x0
000000000053fbac	b	0x53fbb4
000000000053fbb0	mov	w22, #0x1
000000000053fbb4	ldur	x8, [x29, #-0x38]
000000000053fbb8	adrp	x9, 1125 ; 0x9a4000
000000000053fbbc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053fbc0	ldr	x9, [x9]
000000000053fbc4	cmp	x9, x8
000000000053fbc8	b.ne	0x53fbec
000000000053fbcc	mov	x0, x22
000000000053fbd0	add	sp, sp, #0x1, lsl #12
000000000053fbd4	add	sp, sp, #0x430
000000000053fbd8	ldp	x29, x30, [sp, #0x30]
000000000053fbdc	ldp	x20, x19, [sp, #0x20]
000000000053fbe0	ldp	x22, x21, [sp, #0x10]
000000000053fbe4	ldp	x24, x23, [sp], #0x40
000000000053fbe8	ret
000000000053fbec	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000053fbf0	mov	x19, x0
000000000053fbf4	ldrsb	w8, [sp, #0x17]
000000000053fbf8	tbz	w8, #0x1f, 0x53fc04
000000000053fbfc	ldr	x0, [sp]
000000000053fc00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053fc04	mov	x0, x19
000000000053fc08	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBFile::OpenIfExists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, bool, bool)`

- **符号原名**：`__ZN9MolDBFile12OpenIfExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
000000000053f1f0	stp	x28, x27, [sp, #-0x50]!
000000000053f1f4	stp	x24, x23, [sp, #0x10]
000000000053f1f8	stp	x22, x21, [sp, #0x20]
000000000053f1fc	stp	x20, x19, [sp, #0x30]
000000000053f200	stp	x29, x30, [sp, #0x40]
000000000053f204	add	x29, sp, #0x40
000000000053f208	mov	w9, #0x1420
000000000053f20c	adrp	x16, 1125 ; 0x9a4000
000000000053f210	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000053f214	blr	x16
000000000053f218	sub	sp, sp, #0x1, lsl #12
000000000053f21c	sub	sp, sp, #0x420
000000000053f220	adrp	x8, 1125 ; 0x9a4000
000000000053f224	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053f228	ldr	x8, [x8]
000000000053f22c	stur	x8, [x29, #-0x48]
000000000053f230	ldrb	w8, [x0, #0x54]
000000000053f234	mov	w24, #0x1
000000000053f238	cbnz	w8, 0x53f2d4
000000000053f23c	mov	x20, x4
000000000053f240	mov	x21, x3
000000000053f244	mov	x19, x2
000000000053f248	mov	x23, x1
000000000053f24c	mov	x22, x0
000000000053f250	ldr	x8, [x0]
000000000053f254	ldr	x8, [x8, #0x10]
000000000053f258	blr	x8
000000000053f25c	adrp	x8, 1126 ; 0x9a5000
000000000053f260	add	x8, x8, #0xc00
000000000053f264	add	x8, x8, #0x10
000000000053f268	str	x8, [sp, #0x8]
000000000053f26c	strh	w24, [sp, #0x10]
000000000053f270	mov	w8, #0x1009
000000000053f274	add	x9, sp, #0x8
000000000053f278	strb	wzr, [x9, x8]
000000000053f27c	strb	wzr, [sp, #0xc11]
000000000053f280	strb	wzr, [sp, #0x811]
000000000053f284	strb	wzr, [sp, #0x411]
000000000053f288	add	x2, sp, #0x8
000000000053f28c	mov	x1, x23
000000000053f290	bl	__ZN9MolDBFile10LocateFileE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEER8Filename
000000000053f294	ldr	x8, [x22]
000000000053f298	cbz	w0, 0x53f2c0
000000000053f29c	ldr	x8, [x8, #0x20]
000000000053f2a0	mov	x0, x22
000000000053f2a4	mov	x1, x23
000000000053f2a8	mov	x2, x19
000000000053f2ac	mov	x3, x21
000000000053f2b0	mov	x4, x20
000000000053f2b4	blr	x8
000000000053f2b8	mov	w24, #0x1
000000000053f2bc	b	0x53f2d4
000000000053f2c0	ldr	x8, [x8, #0x18]
000000000053f2c4	mov	x0, x22
000000000053f2c8	mov	x1, x19
000000000053f2cc	blr	x8
000000000053f2d0	mov	w24, #0x0
000000000053f2d4	ldur	x8, [x29, #-0x48]
000000000053f2d8	adrp	x9, 1125 ; 0x9a4000
000000000053f2dc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053f2e0	ldr	x9, [x9]
000000000053f2e4	cmp	x9, x8
000000000053f2e8	b.ne	0x53f310
000000000053f2ec	mov	x0, x24
000000000053f2f0	add	sp, sp, #0x1, lsl #12
000000000053f2f4	add	sp, sp, #0x420
000000000053f2f8	ldp	x29, x30, [sp, #0x40]
000000000053f2fc	ldp	x20, x19, [sp, #0x30]
000000000053f300	ldp	x22, x21, [sp, #0x20]
000000000053f304	ldp	x24, x23, [sp, #0x10]
000000000053f308	ldp	x28, x27, [sp], #0x50
000000000053f30c	ret
000000000053f310	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `MolDBFile::mstRead(void*, long long, ccErr**, long long*) const`

- **符号原名**：`__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
000000000053fe74	sub	sp, sp, #0x50
000000000053fe78	stp	x24, x23, [sp, #0x10]
000000000053fe7c	stp	x22, x21, [sp, #0x20]
000000000053fe80	stp	x20, x19, [sp, #0x30]
000000000053fe84	stp	x29, x30, [sp, #0x40]
000000000053fe88	add	x29, sp, #0x40
000000000053fe8c	mov	x22, x2
000000000053fe90	mov	x21, x1
000000000053fe94	mov	x20, x0
000000000053fe98	add	x8, sp, #0x8
000000000053fe9c	cmp	x4, #0x0
000000000053fea0	csel	x19, x8, x4, eq
000000000053fea4	ldrb	w8, [x0, #0x54]
000000000053fea8	cbz	w8, 0x53ff14
000000000053feac	str	xzr, [x19]
000000000053feb0	cmp	x22, #0x1
000000000053feb4	b.lt	0x53ff58
000000000053feb8	str	xzr, [sp]
000000000053febc	mov	x1, sp
000000000053fec0	mov	x0, x20
000000000053fec4	bl	__ZNK9MolDBFile35GetCurrentBufferedMemorySegmentImplEPx
000000000053fec8	cbz	x0, 0x53ff58
000000000053fecc	mov	x1, x0
000000000053fed0	ldr	x8, [x19]
000000000053fed4	ldr	x23, [sp]
000000000053fed8	sub	x24, x22, x8
000000000053fedc	cmp	x24, x23
000000000053fee0	b.lt	0x53ff30
000000000053fee4	add	x0, x21, x8
000000000053fee8	mov	x2, x23
000000000053feec	bl	0x889688 ; symbol stub for: _memcpy
000000000053fef0	ldr	x8, [x19]
000000000053fef4	add	x8, x8, x23
000000000053fef8	cmp	x8, x22
000000000053fefc	str	x8, [x19]
000000000053ff00	ldr	x8, [x20, #0x80]
000000000053ff04	add	x8, x8, x23
000000000053ff08	str	x8, [x20, #0x80]
000000000053ff0c	b.lt	0x53feb8
000000000053ff10	b	0x53ff58
000000000053ff14	add	x0, x20, #0x8
000000000053ff18	mov	x1, x21
000000000053ff1c	mov	x2, x22
000000000053ff20	mov	x4, x19
000000000053ff24	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
000000000053ff28	cbnz	w0, 0x53ff58
000000000053ff2c	b	0x53ff5c
000000000053ff30	str	x24, [sp]
000000000053ff34	add	x0, x21, x8
000000000053ff38	mov	x2, x24
000000000053ff3c	bl	0x889688 ; symbol stub for: _memcpy
000000000053ff40	ldr	x8, [x19]
000000000053ff44	add	x8, x8, x24
000000000053ff48	str	x8, [x19]
000000000053ff4c	ldr	x8, [x20, #0x80]
000000000053ff50	add	x8, x8, x24
000000000053ff54	str	x8, [x20, #0x80]
000000000053ff58	mov	w0, #0x1
000000000053ff5c	ldp	x29, x30, [sp, #0x40]
000000000053ff60	ldp	x20, x19, [sp, #0x30]
000000000053ff64	ldp	x22, x21, [sp, #0x20]
000000000053ff68	ldp	x24, x23, [sp, #0x10]
000000000053ff6c	add	sp, sp, #0x50
000000000053ff70	ret
```

### `MolDBFile::OpenFile(MolDBFile::OpenMode)`

- **符号原名**：`__ZN9MolDBFile8OpenFileENS_8OpenModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
000000000053f0f8	sub	sp, sp, #0x50
000000000053f0fc	stp	x22, x21, [sp, #0x20]
000000000053f100	stp	x20, x19, [sp, #0x30]
000000000053f104	stp	x29, x30, [sp, #0x40]
000000000053f108	add	x29, sp, #0x40
000000000053f10c	mov	x19, x1
000000000053f110	mov	x20, x0
000000000053f114	ldrb	w8, [x0, #0x54]
000000000053f118	cbnz	w8, 0x53f1ac
000000000053f11c	sub	w8, w19, #0x2
000000000053f120	cmp	w8, #0x2
000000000053f124	b.hi	0x53f138
000000000053f128	adrp	x9, 1065 ; 0x968000
000000000053f12c	add	x9, x9, #0x364
000000000053f130	ldr	w21, [x9, w8, sxtw #2]
000000000053f134	b	0x53f13c
000000000053f138	mov	w21, #0x1
000000000053f13c	add	x22, x20, #0x8
000000000053f140	ldrsb	w8, [x20, #0x47]
000000000053f144	tbnz	w8, #0x1f, 0x53f160
000000000053f148	add	x8, x20, #0x30
000000000053f14c	ldr	q0, [x8]
000000000053f150	str	q0, [sp]
000000000053f154	ldr	x8, [x8, #0x10]
000000000053f158	str	x8, [sp, #0x10]
000000000053f15c	b	0x53f16c
000000000053f160	ldp	x1, x2, [x20, #0x30]
000000000053f164	mov	x0, sp
000000000053f168	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000053f16c	cmp	w19, #0x2
000000000053f170	cset	w4, eq
000000000053f174	mov	x1, sp
000000000053f178	mov	x0, x22
000000000053f17c	mov	x2, x21
000000000053f180	mov	w3, #0x1
000000000053f184	mov	w5, #0x10
000000000053f188	bl	__ZN6ccFile4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE10ccOpenModeNS_10BinaryModeEbPP5ccErr
000000000053f18c	mov	x21, x0
000000000053f190	ldrsb	w8, [sp, #0x17]
000000000053f194	tbnz	w8, #0x1f, 0x53f1c4
000000000053f198	tbnz	w21, #0x0, 0x53f1ac
000000000053f19c	mov	x0, x20
000000000053f1a0	mov	w1, #0xb6e
000000000053f1a4	mov	w2, #0x0
000000000053f1a8	bl	__ZNK9MolDBFile18MolDbFileExceptionEib
000000000053f1ac	str	w19, [x20, #0x50]
000000000053f1b0	ldp	x29, x30, [sp, #0x40]
000000000053f1b4	ldp	x20, x19, [sp, #0x30]
000000000053f1b8	ldp	x22, x21, [sp, #0x20]
000000000053f1bc	add	sp, sp, #0x50
000000000053f1c0	ret
000000000053f1c4	ldr	x0, [sp]
000000000053f1c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f1cc	tbz	w21, #0x0, 0x53f19c
000000000053f1d0	b	0x53f1ac
000000000053f1d4	mov	x19, x0
000000000053f1d8	ldrsb	w8, [sp, #0x17]
000000000053f1dc	tbz	w8, #0x1f, 0x53f1e8
000000000053f1e0	ldr	x0, [sp]
000000000053f1e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053f1e8	mov	x0, x19
000000000053f1ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBFile::mstSize() const`

- **符号原名**：`__ZNK9MolDBFile7mstSizeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000005401c4	sub	sp, sp, #0x40
00000000005401c8	stp	x20, x19, [sp, #0x20]
00000000005401cc	stp	x29, x30, [sp, #0x30]
00000000005401d0	add	x29, sp, #0x30
00000000005401d4	mov	x19, x0
00000000005401d8	ldrb	w8, [x0, #0x54]
00000000005401dc	cbz	w8, 0x5401f8
00000000005401e0	ldr	x20, [x19, #0x70]
00000000005401e4	mov	x0, x20
00000000005401e8	ldp	x29, x30, [sp, #0x30]
00000000005401ec	ldp	x20, x19, [sp, #0x20]
00000000005401f0	add	sp, sp, #0x40
00000000005401f4	ret
00000000005401f8	ldr	w8, [x19, #0x14]
00000000005401fc	cmp	w8, #0x0
0000000000540200	b.le	0x540218
0000000000540204	add	x0, x19, #0x8
0000000000540208	ldp	x29, x30, [sp, #0x30]
000000000054020c	ldp	x20, x19, [sp, #0x20]
0000000000540210	add	sp, sp, #0x40
0000000000540214	b	__ZNK6ccFile6LengthEv
0000000000540218	ldrsb	w8, [x19, #0x47]
000000000054021c	tbnz	w8, #0x1f, 0x540238
0000000000540220	add	x8, x19, #0x30
0000000000540224	ldr	q0, [x8]
0000000000540228	str	q0, [sp]
000000000054022c	ldr	x8, [x8, #0x10]
0000000000540230	str	x8, [sp, #0x10]
0000000000540234	b	0x540244
0000000000540238	ldp	x1, x2, [x19, #0x30]
000000000054023c	mov	x0, sp
0000000000540240	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000540244	mov	x0, sp
0000000000540248	bl	__Z12ccFileSizeOfRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000054024c	mov	x20, x0
0000000000540250	ldrsb	w8, [sp, #0x17]
0000000000540254	tbz	w8, #0x1f, 0x540260
0000000000540258	ldr	x0, [sp]
000000000054025c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000540260	tbz	x20, #0x3f, 0x5401e4
0000000000540264	mov	x0, x19
0000000000540268	mov	w1, #0xb62
000000000054026c	mov	w2, #0x0
0000000000540270	bl	__ZNK9MolDBFile18MolDbFileExceptionEib
0000000000540274	b	0x5401e4
0000000000540278	mov	x19, x0
000000000054027c	ldrsb	w8, [sp, #0x17]
0000000000540280	tbz	w8, #0x1f, 0x54028c
0000000000540284	ldr	x0, [sp]
0000000000540288	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054028c	mov	x0, x19
0000000000540290	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBFile::Delete(ccErr**)`

- **符号原名**：`__ZN9MolDBFile6DeleteEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000000263dc	sub	sp, sp, #0x50
00000000000263e0	stp	x22, x21, [sp, #0x20]
00000000000263e4	stp	x20, x19, [sp, #0x30]
00000000000263e8	stp	x29, x30, [sp, #0x40]
00000000000263ec	add	x29, sp, #0x40
00000000000263f0	mov	x19, x1
00000000000263f4	mov	x21, x0
00000000000263f8	ldr	x8, [x0]
00000000000263fc	ldr	x8, [x8, #0x30]
0000000000026400	blr	x8
0000000000026404	ldr	x8, [x21]
0000000000026408	ldr	x8, [x8, #0x10]
000000000002640c	mov	x0, x21
0000000000026410	blr	x8
0000000000026414	mov	x20, x0
0000000000026418	ldrsb	w8, [x21, #0x47]
000000000002641c	tbnz	w8, #0x1f, 0x26438
0000000000026420	add	x8, x21, #0x30
0000000000026424	ldr	q0, [x8]
0000000000026428	str	q0, [sp]
000000000002642c	ldr	x8, [x8, #0x10]
0000000000026430	str	x8, [sp, #0x10]
0000000000026434	b	0x26444
0000000000026438	ldp	x1, x2, [x21, #0x30]
000000000002643c	mov	x0, sp
0000000000026440	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000026444	mov	x1, sp
0000000000026448	mov	x0, x20
000000000002644c	mov	x2, x19
0000000000026450	bl	__ZN9MolDBFile6DeleteE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPP5ccErr
0000000000026454	mov	x19, x0
0000000000026458	ldrsb	w8, [sp, #0x17]
000000000002645c	tbz	w8, #0x1f, 0x26468
0000000000026460	ldr	x0, [sp]
0000000000026464	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026468	mov	x0, x19
000000000002646c	ldp	x29, x30, [sp, #0x40]
0000000000026470	ldp	x20, x19, [sp, #0x30]
0000000000026474	ldp	x22, x21, [sp, #0x20]
0000000000026478	add	sp, sp, #0x50
000000000002647c	ret
0000000000026480	mov	x19, x0
0000000000026484	ldrsb	w8, [sp, #0x17]
0000000000026488	tbz	w8, #0x1f, 0x26494
000000000002648c	ldr	x0, [sp]
0000000000026490	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026494	mov	x0, x19
0000000000026498	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBFile::Exists(mstFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9MolDBFile6ExistsE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000053f314	stp	x28, x27, [sp, #-0x20]!
000000000053f318	stp	x29, x30, [sp, #0x10]
000000000053f31c	add	x29, sp, #0x10
000000000053f320	mov	w9, #0x1420
000000000053f324	adrp	x16, 1125 ; 0x9a4000
000000000053f328	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000053f32c	blr	x16
000000000053f330	sub	sp, sp, #0x1, lsl #12
000000000053f334	sub	sp, sp, #0x420
000000000053f338	adrp	x8, 1126 ; 0x9a5000
000000000053f33c	add	x8, x8, #0xc00
000000000053f340	adrp	x9, 1125 ; 0x9a4000
000000000053f344	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053f348	ldr	x9, [x9]
000000000053f34c	stur	x9, [x29, #-0x18]
000000000053f350	add	x8, x8, #0x10
000000000053f354	str	x8, [sp, #0x8]
000000000053f358	mov	w8, #0x1
000000000053f35c	strh	w8, [sp, #0x10]
000000000053f360	mov	w8, #0x1009
000000000053f364	add	x9, sp, #0x8
000000000053f368	strb	wzr, [x9, x8]
000000000053f36c	strb	wzr, [sp, #0xc11]
000000000053f370	strb	wzr, [sp, #0x811]
000000000053f374	strb	wzr, [sp, #0x411]
000000000053f378	add	x2, sp, #0x8
000000000053f37c	bl	__ZN9MolDBFile10LocateFileE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEER8Filename
000000000053f380	ldur	x8, [x29, #-0x18]
000000000053f384	adrp	x9, 1125 ; 0x9a4000
000000000053f388	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000053f38c	ldr	x9, [x9]
000000000053f390	cmp	x9, x8
000000000053f394	b.ne	0x53f3ac
000000000053f398	add	sp, sp, #0x1, lsl #12
000000000053f39c	add	sp, sp, #0x420
000000000053f3a0	ldp	x29, x30, [sp, #0x10]
000000000053f3a4	ldp	x28, x27, [sp], #0x20
000000000053f3a8	ret
000000000053f3ac	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `MolDBFile::Lock()`

- **符号原名**：`__ZN9MolDBFile4LockEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
000000000053f450	stp	x20, x19, [sp, #-0x20]!
000000000053f454	stp	x29, x30, [sp, #0x10]
000000000053f458	add	x29, sp, #0x10
000000000053f45c	mov	x19, x0
000000000053f460	ldr	w8, [x0, #0x50]
000000000053f464	cmp	w8, #0x1
000000000053f468	b.ne	0x53f498
000000000053f46c	ldrh	w0, [x19, #0x48]
000000000053f470	adrp	x8, 1192 ; 0x9e7000
000000000053f474	add	x8, x8, #0xe84
000000000053f478	ldrh	w8, [x8]
000000000053f47c	cmp	w0, w8
000000000053f480	b.hs	0x53f488
000000000053f484	bl	__ZN9MolDBFile17TooEarlyExceptionEt
000000000053f488	mov	x0, x19
000000000053f48c	mov	w1, #0xb7b
000000000053f490	mov	w2, #0x0
000000000053f494	bl	__ZNK9MolDBFile18MolDbFileExceptionEib
000000000053f498	ldr	w8, [x19, #0x4c]
000000000053f49c	add	w8, w8, #0x1
000000000053f4a0	str	w8, [x19, #0x4c]
000000000053f4a4	ldrb	w8, [x19, #0x54]
000000000053f4a8	cbnz	w8, 0x53f4c0
000000000053f4ac	add	x0, x19, #0x8
000000000053f4b0	mov	w1, #0x2
000000000053f4b4	mov	w2, #0x0
000000000053f4b8	mov	w3, #0x20
000000000053f4bc	bl	__ZN6ccFile12ChangeAccessE10ccOpenModebPP5ccErr
000000000053f4c0	mov	w8, #0x3
000000000053f4c4	str	w8, [x19, #0x50]
000000000053f4c8	ldp	x29, x30, [sp, #0x10]
000000000053f4cc	ldp	x20, x19, [sp], #0x20
000000000053f4d0	ret
```

### `MolDBFile::Open_mdbf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, bool, bool)`

- **符号原名**：`__ZN9MolDBFile9Open_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000053ef30	stp	x22, x21, [sp, #-0x30]!
000000000053ef34	stp	x20, x19, [sp, #0x10]
000000000053ef38	stp	x29, x30, [sp, #0x20]
000000000053ef3c	add	x29, sp, #0x20
000000000053ef40	mov	x20, x4
000000000053ef44	mov	x21, x3
000000000053ef48	mov	x19, x0
000000000053ef4c	mov	w2, #0x0
000000000053ef50	bl	__ZN9MolDBFile13SetUpFilenameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
000000000053ef54	mov	w8, #0x2
000000000053ef58	cmp	w20, #0x0
000000000053ef5c	csel	w8, w8, wzr, ne
000000000053ef60	cmp	w21, #0x0
000000000053ef64	csinc	w1, w8, wzr, eq
000000000053ef68	mov	x0, x19
000000000053ef6c	bl	__ZN9MolDBFile8OpenFileENS_8OpenModeE
000000000053ef70	ldr	w8, [x19, #0x50]
000000000053ef74	cmp	w8, #0x2
000000000053ef78	b.ne	0x53ef84
000000000053ef7c	mov	w8, #0x1
000000000053ef80	str	w8, [x19, #0x4c]
000000000053ef84	ldp	x29, x30, [sp, #0x20]
000000000053ef88	ldp	x20, x19, [sp, #0x10]
000000000053ef8c	ldp	x22, x21, [sp], #0x30
000000000053ef90	ret
```

### `MolDBFile::GetCurrentBufferedMemorySegmentImpl(long long*) const`

- **符号原名**：`__ZNK9MolDBFile35GetCurrentBufferedMemorySegmentImplEPx`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000053ff78	ldr	x9, [x0, #0x80]
000000000053ff7c	ldr	x8, [x0, #0x70]
000000000053ff80	cmp	x9, x8
000000000053ff84	b.hs	0x53ffc0
000000000053ff88	ldp	x8, x10, [x0, #0x58]
000000000053ff8c	cmp	x8, x10
000000000053ff90	b.eq	0x53ffc0
000000000053ff94	mov	x11, #0x0
000000000053ff98	ldr	x12, [x8, #0x8]
000000000053ff9c	add	x12, x12, x11
000000000053ffa0	subs	x11, x9, x11
000000000053ffa4	b.lo	0x53ffb0
000000000053ffa8	subs	x13, x12, x9
000000000053ffac	b.hi	0x53ffc8
000000000053ffb0	add	x8, x8, #0x10
000000000053ffb4	mov	x11, x12
000000000053ffb8	cmp	x8, x10
000000000053ffbc	b.ne	0x53ff98
000000000053ffc0	mov	x0, #0x0
000000000053ffc4	ret
000000000053ffc8	cbz	x1, 0x53ffd0
000000000053ffcc	str	x13, [x1]
000000000053ffd0	ldr	x8, [x8]
000000000053ffd4	add	x0, x8, x11
000000000053ffd8	ret
```

### `MolDBFile::Unlock()`

- **符号原名**：`__ZN9MolDBFile6UnlockEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000053f8f8	stp	x20, x19, [sp, #-0x20]!
000000000053f8fc	stp	x29, x30, [sp, #0x10]
000000000053f900	add	x29, sp, #0x10
000000000053f904	mov	x19, x0
000000000053f908	ldrb	w8, [x0, #0x54]
000000000053f90c	cbnz	w8, 0x53f91c
000000000053f910	ldr	w9, [x19, #0x14]
000000000053f914	cmp	w9, #0x1
000000000053f918	b.lt	0x53f94c
000000000053f91c	ldr	w9, [x19, #0x4c]
000000000053f920	cbz	w9, 0x53f94c
000000000053f924	subs	w9, w9, #0x1
000000000053f928	str	w9, [x19, #0x4c]
000000000053f92c	b.ne	0x53f94c
000000000053f930	cbnz	w8, 0x53f948
000000000053f934	add	x0, x19, #0x8
000000000053f938	mov	w1, #0x1
000000000053f93c	mov	w2, #0x0
000000000053f940	mov	w3, #0x20
000000000053f944	bl	__ZN6ccFile12ChangeAccessE10ccOpenModebPP5ccErr
000000000053f948	str	wzr, [x19, #0x50]
000000000053f94c	ldp	x29, x30, [sp, #0x10]
000000000053f950	ldp	x20, x19, [sp], #0x20
000000000053f954	ret
```

### `MolDBFile::SeekRel(long long) const`

- **符号原名**：`__ZNK9MolDBFile7SeekRelEx`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000540340	stp	x20, x19, [sp, #-0x20]!
0000000000540344	stp	x29, x30, [sp, #0x10]
0000000000540348	add	x29, sp, #0x10
000000000054034c	mov	x19, x0
0000000000540350	ldrb	w8, [x0, #0x54]
0000000000540354	cbz	w8, 0x540368
0000000000540358	ldr	x8, [x19, #0x80]
000000000054035c	add	x8, x8, x1
0000000000540360	str	x8, [x19, #0x80]
0000000000540364	b	0x54037c
0000000000540368	add	x0, x19, #0x8
000000000054036c	mov	w2, #0x1
0000000000540370	mov	w3, #0x10
0000000000540374	bl	__ZN6ccFile4SeekExiPP5ccErr
0000000000540378	tbz	w0, #0x0, 0x540388
000000000054037c	ldp	x29, x30, [sp, #0x10]
0000000000540380	ldp	x20, x19, [sp], #0x20
0000000000540384	ret
0000000000540388	mov	x0, x19
000000000054038c	mov	w1, #0xb63
0000000000540390	mov	w2, #0x0
0000000000540394	ldp	x29, x30, [sp, #0x10]
0000000000540398	ldp	x20, x19, [sp], #0x20
000000000054039c	b	__ZNK9MolDBFile18MolDbFileExceptionEib
```

### `MolDBFile::SeekToEnd() const`

- **符号原名**：`__ZNK9MolDBFile9SeekToEndEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000005403a0	stp	x20, x19, [sp, #-0x20]!
00000000005403a4	stp	x29, x30, [sp, #0x10]
00000000005403a8	add	x29, sp, #0x10
00000000005403ac	mov	x19, x0
00000000005403b0	ldrb	w8, [x0, #0x54]
00000000005403b4	cbz	w8, 0x5403cc
00000000005403b8	ldr	x0, [x19, #0x70]
00000000005403bc	str	x0, [x19, #0x80]
00000000005403c0	ldp	x29, x30, [sp, #0x10]
00000000005403c4	ldp	x20, x19, [sp], #0x20
00000000005403c8	ret
00000000005403cc	add	x20, x19, #0x8
00000000005403d0	mov	x0, x20
00000000005403d4	mov	w1, #0x10
00000000005403d8	bl	__ZN6ccFile9SeekToEndEPP5ccErr
00000000005403dc	tbnz	w0, #0x0, 0x5403f0
00000000005403e0	mov	x0, x19
00000000005403e4	mov	w1, #0xb63
00000000005403e8	mov	w2, #0x0
00000000005403ec	bl	__ZNK9MolDBFile18MolDbFileExceptionEib
00000000005403f0	mov	x0, x20
00000000005403f4	ldp	x29, x30, [sp, #0x10]
00000000005403f8	ldp	x20, x19, [sp], #0x20
00000000005403fc	b	__ZNK6ccFile11GetPositionEv
```

### `MolDBFile::~MolDBFile()`

- **符号原名**：`__ZN9MolDBFileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000005eaf8c	stp	x20, x19, [sp, #-0x20]!
00000000005eaf90	stp	x29, x30, [sp, #0x10]
00000000005eaf94	add	x29, sp, #0x10
00000000005eaf98	mov	x19, x0
00000000005eaf9c	adrp	x8, 993 ; 0x9cb000
00000000005eafa0	add	x8, x8, #0xe8
00000000005eafa4	add	x8, x8, #0x10
00000000005eafa8	str	x8, [x0]
00000000005eafac	bl	__ZN9MolDBFile13ReleaseBufferEv
00000000005eafb0	ldr	x0, [x19, #0x58]
00000000005eafb4	cbz	x0, 0x5eafc0
00000000005eafb8	str	x0, [x19, #0x60]
00000000005eafbc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eafc0	ldrsb	w8, [x19, #0x47]
00000000005eafc4	tbz	w8, #0x1f, 0x5eafd0
00000000005eafc8	ldr	x0, [x19, #0x30]
00000000005eafcc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eafd0	add	x0, x19, #0x8
00000000005eafd4	bl	__ZN6ccFileD2Ev
00000000005eafd8	mov	x0, x19
00000000005eafdc	ldp	x29, x30, [sp, #0x10]
00000000005eafe0	ldp	x20, x19, [sp], #0x20
00000000005eafe4	ret
00000000005eafe8	bl	___clang_call_terminate
```

### `MolDBFile::Create_mdbf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short)`

- **符号原名**：`__ZN9MolDBFile11Create_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000053f3d0	stp	x20, x19, [sp, #-0x20]!
000000000053f3d4	stp	x29, x30, [sp, #0x10]
000000000053f3d8	add	x29, sp, #0x10
000000000053f3dc	mov	x19, x1
000000000053f3e0	mov	x20, x0
000000000053f3e4	adrp	x8, 1192 ; 0x9e7000
000000000053f3e8	add	x8, x8, #0xe86
000000000053f3ec	ldrh	w8, [x8]
000000000053f3f0	cmp	w2, #0x0
000000000053f3f4	csel	w8, w8, w2, eq
000000000053f3f8	ldr	x9, [x0]
000000000053f3fc	ldr	x9, [x9, #0x18]
000000000053f400	and	w1, w8, #0xffff
000000000053f404	blr	x9
000000000053f408	mov	x0, x20
000000000053f40c	mov	x1, x19
000000000053f410	mov	w2, #0x1
000000000053f414	bl	__ZN9MolDBFile13SetUpFilenameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
000000000053f418	mov	x0, x20
000000000053f41c	mov	w1, #0x4
000000000053f420	ldp	x29, x30, [sp, #0x10]
000000000053f424	ldp	x20, x19, [sp], #0x20
000000000053f428	b	__ZN9MolDBFile8OpenFileENS_8OpenModeE
```

### `MolDBFile::Seek(long long) const`

- **符号原名**：`__ZNK9MolDBFile4SeekEx`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000005402e8	stp	x20, x19, [sp, #-0x20]!
00000000005402ec	stp	x29, x30, [sp, #0x10]
00000000005402f0	add	x29, sp, #0x10
00000000005402f4	mov	x19, x0
00000000005402f8	ldrb	w8, [x0, #0x54]
00000000005402fc	cbz	w8, 0x540308
0000000000540300	str	x1, [x19, #0x80]
0000000000540304	b	0x54031c
0000000000540308	add	x0, x19, #0x8
000000000054030c	mov	w2, #0x0
0000000000540310	mov	w3, #0x10
0000000000540314	bl	__ZN6ccFile4SeekExiPP5ccErr
0000000000540318	tbz	w0, #0x0, 0x540328
000000000054031c	ldp	x29, x30, [sp, #0x10]
0000000000540320	ldp	x20, x19, [sp], #0x20
0000000000540324	ret
0000000000540328	mov	x0, x19
000000000054032c	mov	w1, #0xb63
0000000000540330	mov	w2, #0x0
0000000000540334	ldp	x29, x30, [sp, #0x10]
0000000000540338	ldp	x20, x19, [sp], #0x20
000000000054033c	b	__ZNK9MolDBFile18MolDbFileExceptionEib
```

### `MolDBFile::SetBuffer(std::__1::vector<std::__1::pair<void*, unsigned long>, std::__1::allocator<std::__1::pair<void*, unsigned long>>> const&)`

- **符号原名**：`__ZN9MolDBFile9SetBufferERKNSt3__16vectorINS0_4pairIPvmEENS0_9allocatorIS4_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000540dfc	stp	x22, x21, [sp, #-0x30]!
0000000000540e00	stp	x20, x19, [sp, #0x10]
0000000000540e04	stp	x29, x30, [sp, #0x20]
0000000000540e08	add	x29, sp, #0x20
0000000000540e0c	mov	x20, x1
0000000000540e10	mov	x19, x0
0000000000540e14	bl	__ZN9MolDBFile13ReleaseBufferEv
0000000000540e18	ldp	x21, x8, [x20]
0000000000540e1c	cmp	x21, x8
0000000000540e20	b.eq	0x540e3c
0000000000540e24	ldp	x1, x2, [x21], #0x10
0000000000540e28	mov	x0, x19
0000000000540e2c	mov	w3, #0x0
0000000000540e30	bl	__ZN9MolDBFile8mstWriteEPKvxb
0000000000540e34	ldr	x8, [x20, #0x8]
0000000000540e38	b	0x540e1c
0000000000540e3c	ldr	x8, [x19, #0x70]
0000000000540e40	str	x8, [x19, #0x78]
0000000000540e44	ldp	x29, x30, [sp, #0x20]
0000000000540e48	ldp	x20, x19, [sp, #0x10]
0000000000540e4c	ldp	x22, x21, [sp], #0x30
0000000000540e50	ret
```

### `MolDBFile::Position() const`

- **符号原名**：`__ZNK9MolDBFile8PositionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000540294	stp	x20, x19, [sp, #-0x20]!
0000000000540298	stp	x29, x30, [sp, #0x10]
000000000054029c	add	x29, sp, #0x10
00000000005402a0	mov	x19, x0
00000000005402a4	ldrb	w8, [x0, #0x54]
00000000005402a8	cbz	w8, 0x5402d4
00000000005402ac	ldr	x20, [x19, #0x80]
00000000005402b0	tbz	x20, #0x3f, 0x5402c4
00000000005402b4	mov	x0, x19
00000000005402b8	mov	w1, #0xb63
00000000005402bc	mov	w2, #0x0
00000000005402c0	bl	__ZNK9MolDBFile18MolDbFileExceptionEib
00000000005402c4	mov	x0, x20
00000000005402c8	ldp	x29, x30, [sp, #0x10]
00000000005402cc	ldp	x20, x19, [sp], #0x20
00000000005402d0	ret
00000000005402d4	add	x0, x19, #0x8
00000000005402d8	bl	__ZNK6ccFile11GetPositionEv
00000000005402dc	mov	x20, x0
00000000005402e0	tbz	x20, #0x3f, 0x5402c4
00000000005402e4	b	0x5402b4
```

### `MolDBFile::ReleaseBuffer()`

- **符号原名**：`__ZN9MolDBFile13ReleaseBufferEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000540da8	stp	x20, x19, [sp, #-0x20]!
0000000000540dac	stp	x29, x30, [sp, #0x10]
0000000000540db0	add	x29, sp, #0x10
0000000000540db4	mov	x19, x0
0000000000540db8	ldp	x20, x8, [x0, #0x58]
0000000000540dbc	cmp	x20, x8
0000000000540dc0	b.eq	0x540de4
0000000000540dc4	ldr	x0, [x20]
0000000000540dc8	cbz	x0, 0x540dd4
0000000000540dcc	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000540dd0	ldr	x8, [x19, #0x60]
0000000000540dd4	add	x20, x20, #0x10
0000000000540dd8	cmp	x20, x8
0000000000540ddc	b.ne	0x540dc4
0000000000540de0	ldr	x20, [x19, #0x58]
0000000000540de4	str	x20, [x19, #0x60]
0000000000540de8	stp	xzr, xzr, [x19, #0x78]
0000000000540dec	str	xzr, [x19, #0x70]
0000000000540df0	ldp	x29, x30, [sp, #0x10]
0000000000540df4	ldp	x20, x19, [sp], #0x20
0000000000540df8	ret
```

### `MolDBFile::ChangeAccess(MolDBFile::OpenMode)`

- **符号原名**：`__ZN9MolDBFile12ChangeAccessENS_8OpenModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000053f8b0	stp	x20, x19, [sp, #-0x20]!
000000000053f8b4	stp	x29, x30, [sp, #0x10]
000000000053f8b8	add	x29, sp, #0x10
000000000053f8bc	mov	x19, x1
000000000053f8c0	mov	x20, x0
000000000053f8c4	ldrb	w8, [x0, #0x54]
000000000053f8c8	cbnz	w8, 0x53f8e8
000000000053f8cc	cmp	w19, #0x2
000000000053f8d0	cset	w2, eq
000000000053f8d4	add	x0, x20, #0x8
000000000053f8d8	mov	w8, #0x1
000000000053f8dc	cinc	w1, w8, hs
000000000053f8e0	mov	w3, #0x20
000000000053f8e4	bl	__ZN6ccFile12ChangeAccessE10ccOpenModebPP5ccErr
000000000053f8e8	str	w19, [x20, #0x50]
000000000053f8ec	ldp	x29, x30, [sp, #0x10]
000000000053f8f0	ldp	x20, x19, [sp], #0x20
000000000053f8f4	ret
```

### `MolDBFile::MolDBFile()`

- **符号原名**：`__ZN9MolDBFileC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000053eef0	adrp	x8, 1165 ; 0x9cb000
000000000053eef4	add	x8, x8, #0xf8
000000000053eef8	str	x8, [x0]
000000000053eefc	mov	w8, #0x1
000000000053ef00	str	w8, [x0, #0x8]
000000000053ef04	strb	wzr, [x0, #0xc]
000000000053ef08	movi.2d	v0, #0000000000000000
000000000053ef0c	stp	q0, q0, [x0, #0x10]
000000000053ef10	str	q0, [x0, #0x30]
000000000053ef14	stur	q0, [x0, #0x3a]
000000000053ef18	stur	xzr, [x0, #0x4c]
000000000053ef1c	strb	wzr, [x0, #0x54]
000000000053ef20	stur	q0, [x0, #0x58]
000000000053ef24	stur	q0, [x0, #0x68]
000000000053ef28	stur	q0, [x0, #0x78]
000000000053ef2c	ret
```

### `MolDBFile::Close_mdbf()`

- **符号原名**：`__ZN9MolDBFile10Close_mdbfEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000053f42c	ldrb	w8, [x0, #0x54]
000000000053f430	cbz	w8, 0x53f438
000000000053f434	ret
000000000053f438	ldr	w8, [x0, #0x14]
000000000053f43c	cmp	w8, #0x1
000000000053f440	b.lt	0x53f434
000000000053f444	str	wzr, [x0, #0x4c]
000000000053f448	add	x0, x0, #0x8
000000000053f44c	b	__ZN6ccFile5CloseEv
```

### `MolDBFile::IsOpen() const`

- **符号原名**：`__ZNK9MolDBFile6IsOpenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000053f3b0	ldrb	w8, [x0, #0x54]
000000000053f3b4	cbz	w8, 0x53f3c0
000000000053f3b8	mov	w0, #0x1
000000000053f3bc	ret
000000000053f3c0	ldr	w8, [x0, #0x14]
000000000053f3c4	cmp	w8, #0x0
000000000053f3c8	cset	w0, gt
000000000053f3cc	ret
```


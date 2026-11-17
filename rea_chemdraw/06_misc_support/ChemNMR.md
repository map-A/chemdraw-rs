# 类反汇编规范：`ChemNMR`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：46

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemNMR::ResourceManager::GetInstance()` | 20 | Medium |
| `ChemNMR::ResourceManager::ResourceManager()` | 1 | Trivial/Inline |
| `ChemNMR::ResourceManager::ResourceManager()` | 45 | Complex |
| `ChemNMR::ResourceManager::~ResourceManager()` | 17 | Medium |
| `ChemNMR::ResourceManager::ReleaseResources()` | 5 | Medium |
| `ChemNMR::ResourceManager::~ResourceManager()` | 1 | Trivial/Inline |
| `ChemNMR::ResourceManager::LoadResources(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 9 | Medium |
| `ChemNMR::ResourceManager::LoadData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 52 | Complex |
| `ChemNMR::ResourceManager::ReleaseData()` | 44 | Complex |
| `ChemNMR::ResourceManager::SGetSolventTypes()` | 109 | Complex |
| `ChemNMR::ResourceManager::DeleteSub(SubstructureType*)` | 74 | Complex |
| `ChemNMR::ResourceManager::LoadStuff(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 61 | Complex |
| `ChemNMR::ResourceManager::Load_SimData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, SimilarityData**, bool)` | 369 | Complex |
| `ChemNMR::ResourceManager::Load_Substructures(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 379 | Complex |
| `ChemNMR::ResourceManager::Load_IncFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 319 | Complex |
| `ChemNMR::ResourceManager::Load_CouplingData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 103 | Complex |
| `ChemNMR::ResourceManager::GetVersion(Refdata&)` | 27 | Medium |
| `ChemNMR::ResourceManager::NewSubEntry(SubstructureType*)` | 22 | Medium |
| `ChemNMR::ResourceManager::ReadSubName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, Refdata*, int*)` | 49 | Complex |
| `ChemNMR::ResourceManager::GetSub(SubstructureType*, Refdata*)` | 142 | Complex |
| `ChemNMR::ResourceManager::ClassifySubAtom(SubstructureType*, int)` | 47 | Complex |
| `ChemNMR::ResourceManager::ClassifySubRings(SubstructureType*)` | 59 | Complex |
| `ChemNMR::ResourceManager::Read_IncTables(Refdata*)` | 241 | Complex |
| `ChemNMR::ResourceManager::Load_SimFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char**, long*, bool)` | 61 | Complex |
| `ChemNMR::ResourceManager::ReadCorrs(SubstructureType*, Refdata*, int)` | 67 | Complex |
| `ChemNMR::ResourceManager::ReadAtoms(SubstructureType*, Refdata*)` | 277 | Complex |
| `ChemNMR::ResourceManager::ReadBonds(SubstructureType*, Refdata*)` | 145 | Complex |
| `ChemNMR::ResourceManager::FindSubRings(SubstructureType*, ChemNMR::RingType**)` | 263 | Complex |
| `ChemNMR::ResourceManager::RingFlagsForSubAtoms(SubstructureType*, ChemNMR::RingType*)` | 36 | Complex |
| `ChemNMR::ResourceManager::AromaticSubRings(SubstructureType*, ChemNMR::RingType*)` | 14 | Medium |
| `ChemNMR::ResourceManager::NewIncTableEntry(IncTableType*, int, int)` | 41 | Complex |
| `ChemNMR::ResourceManager::ReadXname(char*, Refdata*)` | 86 | Complex |
| `ChemNMR::ResourceManager::ReadIncrements(IncLineType*, int, Refdata*)` | 70 | Complex |
| `ChemNMR::ResourceManager::NewSubRing(int, int, std::__1::vector<int, std::__1::allocator<int>>&, ChemNMR::RingType*)` | 35 | Complex |
| `ChemNMR::ResourceManager::IsRingAnAromat(SubstructureType*, ChemNMR::RingType*)` | 114 | Complex |
| `ChemNMR::ResourceManager::SetSolvent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 213 | Complex |
| `ChemNMR::TempResourceManager::DeletePointers()` | 59 | Complex |
| `ChemNMR::Results::Results()` | 34 | Complex |
| `ChemNMR::Results::Results()` | 1 | Trivial/Inline |
| `ChemNMR::Results::~Results()` | 23 | Medium |
| `ChemNMR::Results::~Results()` | 1 | Trivial/Inline |
| `ChemNMR::Results::FillValues(ExchangeType*, int, int)` | 342 | Complex |
| `ChemNMR::Results::CreateShiftMap(ExchangeType*)` | 63 | Complex |
| `ChemNMR::Results::CreateSproutedAtoms(ExchangeType*, int)` | 93 | Complex |
| `ChemNMR::Results::CreateProtocol(ExchangeType*, int)` | 664 | Complex |
| `ChemNMR::Results::AddCouplingToProtocol(ExchangeType*)` | 353 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemNMR::Results::CreateProtocol(ExchangeType*, int)`

- **符号原名**：`__ZN7ChemNMR7Results14CreateProtocolEP12ExchangeTypei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：664 行

```asm
000000000043b868	sub	sp, sp, #0x130
000000000043b86c	stp	x28, x27, [sp, #0xd0]
000000000043b870	stp	x26, x25, [sp, #0xe0]
000000000043b874	stp	x24, x23, [sp, #0xf0]
000000000043b878	stp	x22, x21, [sp, #0x100]
000000000043b87c	stp	x20, x19, [sp, #0x110]
000000000043b880	stp	x29, x30, [sp, #0x120]
000000000043b884	add	x29, sp, #0x120
000000000043b888	mov	x19, x2
000000000043b88c	mov	x20, x1
000000000043b890	mov	x21, x0
000000000043b894	adrp	x8, 575 ; 0x67a000
000000000043b898	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043b89c	ldr	x8, [x8]
000000000043b8a0	stur	x8, [x29, #-0x68]
000000000043b8a4	stp	xzr, xzr, [sp, #0x90]
000000000043b8a8	str	xzr, [sp, #0xa0]
000000000043b8ac	ldrsb	w8, [x0, #0x4f]
000000000043b8b0	tbnz	w8, #0x1f, 0x43b8c0
000000000043b8b4	strb	wzr, [x21, #0x38]
000000000043b8b8	strb	wzr, [x21, #0x4f]
000000000043b8bc	b	0x43b8cc
000000000043b8c0	ldr	x8, [x21, #0x38]
000000000043b8c4	strb	wzr, [x8]
000000000043b8c8	str	xzr, [x21, #0x40]
000000000043b8cc	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
000000000043b8d0	mov	x22, x0
000000000043b8d4	add	x21, x21, #0x38
000000000043b8d8	cmp	w19, #0x1
000000000043b8dc	b.ne	0x43ba94
000000000043b8e0	adrp	x1, 504 ; 0x633000
000000000043b8e4	add	x1, x1, #0x949 ; literal pool for: "Protocol of the H-1 NMR Prediction"
000000000043b8e8	mov	x0, x21
000000000043b8ec	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043b8f0	adrp	x1, 504 ; 0x633000
000000000043b8f4	add	x1, x1, #0x96c ; literal pool for: " (Lib="
000000000043b8f8	mov	x0, x21
000000000043b8fc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043b900	ldrb	w8, [x22, #0x2c]
000000000043b904	adrp	x9, 490 ; 0x625000
000000000043b908	add	x9, x9, #0x6f6 ; literal pool for: "S"
000000000043b90c	adrp	x23, 474 ; 0x615000
000000000043b910	add	x23, x23, #0x8fb ; literal pool for: "-"
000000000043b914	cmp	w8, #0x0
000000000043b918	csel	x1, x23, x9, eq
000000000043b91c	mov	x0, x21
000000000043b920	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043b924	ldrb	w8, [x22, #0x2d]
000000000043b928	adrp	x9, 490 ; 0x625000
000000000043b92c	add	x9, x9, #0x6f8 ; literal pool for: "U"
000000000043b930	cmp	w8, #0x0
000000000043b934	csel	x1, x23, x9, eq
000000000043b938	mov	x0, x21
000000000043b93c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043b940	ldr	w8, [x22, #0xcc]
000000000043b944	adrp	x9, 487 ; 0x622000
000000000043b948	add	x9, x9, #0x728 ; literal pool for: "DMSO"
000000000043b94c	adrp	x10, 487 ; 0x622000
000000000043b950	add	x10, x10, #0x722 ; literal pool for: "CDCl3"
000000000043b954	cmp	w8, #0x0
000000000043b958	csel	x1, x10, x9, eq
000000000043b95c	add	x0, sp, #0x50
000000000043b960	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043b964	adrp	x2, 504 ; 0x633000
000000000043b968	add	x2, x2, #0x973 ; literal pool for: " Solvent="
000000000043b96c	add	x0, sp, #0x50
000000000043b970	mov	x1, #0x0
000000000043b974	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000043b978	ldr	q0, [x0]
000000000043b97c	ldr	x8, [x0, #0x10]
000000000043b980	str	x8, [sp, #0x80]
000000000043b984	str	q0, [sp, #0x70]
000000000043b988	stp	xzr, xzr, [x0, #0x8]
000000000043b98c	str	xzr, [x0]
000000000043b990	ldrb	w8, [sp, #0x87]
000000000043b994	sxtb	w9, w8
000000000043b998	ldp	x10, x11, [sp, #0x70]
000000000043b99c	cmp	w9, #0x0
000000000043b9a0	add	x9, sp, #0x70
000000000043b9a4	csel	x1, x10, x9, lt
000000000043b9a8	csel	x2, x11, x8, lt
000000000043b9ac	mov	x0, x21
000000000043b9b0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000043b9b4	ldrsb	w8, [sp, #0x87]
000000000043b9b8	tbz	w8, #0x1f, 0x43b9c4
000000000043b9bc	ldr	x0, [sp, #0x70]
000000000043b9c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043b9c4	ldrsb	w8, [sp, #0x67]
000000000043b9c8	tbz	w8, #0x1f, 0x43b9d4
000000000043b9cc	ldr	x0, [sp, #0x50]
000000000043b9d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043b9d4	add	x0, x22, #0x30
000000000043b9d8	add	x8, sp, #0x38
000000000043b9dc	mov	w1, #0x1
000000000043b9e0	mov	w2, #0x0
000000000043b9e4	bl	__Z8NumToStrIdENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
000000000043b9e8	adrp	x2, 474 ; 0x615000
000000000043b9ec	add	x2, x2, #0x774 ; literal pool for: " "
000000000043b9f0	add	x0, sp, #0x38
000000000043b9f4	mov	x1, #0x0
000000000043b9f8	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000043b9fc	ldr	q0, [x0]
000000000043ba00	ldr	x8, [x0, #0x10]
000000000043ba04	str	x8, [sp, #0x60]
000000000043ba08	str	q0, [sp, #0x50]
000000000043ba0c	stp	xzr, xzr, [x0, #0x8]
000000000043ba10	str	xzr, [x0]
000000000043ba14	adrp	x1, 504 ; 0x633000
000000000043ba18	add	x1, x1, #0x97d ; literal pool for: " MHz):\n"
000000000043ba1c	add	x0, sp, #0x50
000000000043ba20	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043ba24	ldr	q0, [x0]
000000000043ba28	ldr	x8, [x0, #0x10]
000000000043ba2c	str	x8, [sp, #0x80]
000000000043ba30	str	q0, [sp, #0x70]
000000000043ba34	stp	xzr, xzr, [x0, #0x8]
000000000043ba38	str	xzr, [x0]
000000000043ba3c	ldrb	w8, [sp, #0x87]
000000000043ba40	sxtb	w9, w8
000000000043ba44	ldp	x10, x11, [sp, #0x70]
000000000043ba48	cmp	w9, #0x0
000000000043ba4c	add	x9, sp, #0x70
000000000043ba50	csel	x1, x10, x9, lt
000000000043ba54	csel	x2, x11, x8, lt
000000000043ba58	mov	x0, x21
000000000043ba5c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000043ba60	ldrsb	w8, [sp, #0x87]
000000000043ba64	tbz	w8, #0x1f, 0x43ba70
000000000043ba68	ldr	x0, [sp, #0x70]
000000000043ba6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043ba70	ldrsb	w8, [sp, #0x67]
000000000043ba74	tbz	w8, #0x1f, 0x43ba80
000000000043ba78	ldr	x0, [sp, #0x50]
000000000043ba7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043ba80	ldrsb	w8, [sp, #0x4f]
000000000043ba84	tbz	w8, #0x1f, 0x43bae8
000000000043ba88	ldr	x0, [sp, #0x38]
000000000043ba8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043ba90	b	0x43bae8
000000000043ba94	adrp	x1, 504 ; 0x633000
000000000043ba98	add	x1, x1, #0x985 ; literal pool for: "Protocol of the C-13 NMR Prediction:"
000000000043ba9c	mov	x0, x21
000000000043baa0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043baa4	adrp	x1, 504 ; 0x633000
000000000043baa8	add	x1, x1, #0x96c ; literal pool for: " (Lib="
000000000043baac	mov	x0, x21
000000000043bab0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043bab4	ldrb	w8, [x22, #0x2c]
000000000043bab8	adrp	x9, 490 ; 0x625000
000000000043babc	add	x9, x9, #0x6f6 ; literal pool for: "S"
000000000043bac0	adrp	x10, 474 ; 0x615000
000000000043bac4	add	x10, x10, #0x8fb ; literal pool for: "-"
000000000043bac8	cmp	w8, #0x0
000000000043bacc	csel	x1, x10, x9, eq
000000000043bad0	mov	x0, x21
000000000043bad4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043bad8	adrp	x1, 504 ; 0x633000
000000000043badc	add	x1, x1, #0x9aa ; literal pool for: ")\n"
000000000043bae0	mov	x0, x21
000000000043bae4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043bae8	ldp	x8, x9, [x20, #0x28]
000000000043baec	sub	x10, x9, x8
000000000043baf0	lsr	x9, x10, #3
000000000043baf4	cmp	w9, #0x1
000000000043baf8	b.lt	0x43bb2c
000000000043bafc	mov	w9, #0x0
000000000043bb00	ubfx	x10, x10, #3, #32
000000000043bb04	ldr	x11, [x8], #0x8
000000000043bb08	ldr	w11, [x11, #0x78]
000000000043bb0c	cmp	w11, #0x0
000000000043bb10	cinc	w9, w9, gt
000000000043bb14	subs	x10, x10, #0x1
000000000043bb18	b.ne	0x43bb04
000000000043bb1c	cbz	w9, 0x43bb2c
000000000043bb20	adrp	x8, 504 ; 0x633000
000000000043bb24	add	x8, x8, #0x9d3 ; literal pool for: "\n\nNode     Shift    Base + Inc.   Comment (ppm rel. to TMS)\n"
000000000043bb28	b	0x43bb34
000000000043bb2c	adrp	x8, 504 ; 0x633000
000000000043bb30	add	x8, x8, #0x9ad ; literal pool for: "\n\nNo such nuclei found in structure.\n"
000000000043bb34	add	x22, sp, #0x90
000000000043bb38	add	x0, sp, #0x90
000000000043bb3c	mov	x1, x8
000000000043bb40	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000043bb44	ldrb	w8, [sp, #0xa7]
000000000043bb48	sxtb	w9, w8
000000000043bb4c	ldp	x10, x11, [sp, #0x90]
000000000043bb50	cmp	w9, #0x0
000000000043bb54	csel	x1, x10, x22, lt
000000000043bb58	csel	x2, x11, x8, lt
000000000043bb5c	mov	x0, x21
000000000043bb60	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000043bb64	ldp	x9, x8, [x20, #0x28]
000000000043bb68	sub	x10, x8, x9
000000000043bb6c	lsr	x10, x10, #3
000000000043bb70	cmp	w10, #0x1
000000000043bb74	b.lt	0x43c134
000000000043bb78	mov	x26, #0x0
000000000043bb7c	sub	x25, x29, #0x78
000000000043bb80	add	x10, sp, #0x70
000000000043bb84	add	x10, x10, #0x8
000000000043bb88	str	x10, [sp, #0x8]
000000000043bb8c	adrp	x27, 474 ; 0x615000
000000000043bb90	add	x27, x27, #0x987 ; literal pool for: "H"
000000000043bb94	add	x24, sp, #0x50
000000000043bb98	adrp	x23, 474 ; 0x615000
000000000043bb9c	add	x23, x23, #0x98b ; literal pool for: "\n"
000000000043bba0	add	x22, sp, #0x90
000000000043bba4	adrp	x28, 492 ; 0x627000
000000000043bba8	add	x28, x28, #0xbe4 ; literal pool for: "?  "
000000000043bbac	ldr	x10, [x9, x26, lsl #3]
000000000043bbb0	ldr	w11, [x10, #0x78]
000000000043bbb4	cmp	w11, #0x1
000000000043bbb8	b.lt	0x43c120
000000000043bbbc	ldrsb	w8, [x10, #0x1f]
000000000043bbc0	tbnz	w8, #0x1f, 0x43bbdc
000000000043bbc4	add	x8, x10, #0x8
000000000043bbc8	ldr	q0, [x8]
000000000043bbcc	ldr	x8, [x8, #0x10]
000000000043bbd0	str	x8, [sp, #0x80]
000000000043bbd4	str	q0, [sp, #0x70]
000000000043bbd8	b	0x43bbe8
000000000043bbdc	ldp	x1, x2, [x10, #0x8]
000000000043bbe0	add	x0, sp, #0x70
000000000043bbe4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000043bbe8	ldrsb	w8, [sp, #0x87]
000000000043bbec	tbnz	w8, #0x1f, 0x43bc00
000000000043bbf0	cmp	w8, #0x1
000000000043bbf4	b.ne	0x43bcc4
000000000043bbf8	add	x8, sp, #0x70
000000000043bbfc	b	0x43bc10
000000000043bc00	ldr	x8, [sp, #0x78]
000000000043bc04	cmp	x8, #0x1
000000000043bc08	b.ne	0x43bccc
000000000043bc0c	ldr	x8, [sp, #0x70]
000000000043bc10	ldrb	w8, [x8]
000000000043bc14	cmp	w8, #0x43
000000000043bc18	b.ne	0x43bcbc
000000000043bc1c	ldr	x8, [x20, #0x28]
000000000043bc20	ldr	x8, [x8, x26, lsl #3]
000000000043bc24	ldr	w0, [x8, #0x7c]
000000000043bc28	cmp	w0, #0x1
000000000043bc2c	b.ne	0x43bc40
000000000043bc30	add	x0, sp, #0x70
000000000043bc34	mov	x1, x27
000000000043bc38	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043bc3c	b	0x43bcbc
000000000043bc40	cmp	w0, #0x2
000000000043bc44	b.lt	0x43bcbc
000000000043bc48	add	x8, sp, #0x38
000000000043bc4c	mov	x1, #0x0
; ... (truncated 414 instructions)
```

### `ChemNMR::ResourceManager::Load_Substructures(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager18Load_SubstructuresERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：379 行

```asm
00000000001dd390	sub	sp, sp, #0xe0
00000000001dd394	stp	x24, x23, [sp, #0xa0]
00000000001dd398	stp	x22, x21, [sp, #0xb0]
00000000001dd39c	stp	x20, x19, [sp, #0xc0]
00000000001dd3a0	stp	x29, x30, [sp, #0xd0]
00000000001dd3a4	add	x29, sp, #0xd0
00000000001dd3a8	mov	x21, x2
00000000001dd3ac	mov	x20, x1
00000000001dd3b0	mov	x19, x0
00000000001dd3b4	adrp	x8, 1181 ; 0x67a000
00000000001dd3b8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001dd3bc	ldr	x8, [x8]
00000000001dd3c0	stur	x8, [x29, #-0x38]
00000000001dd3c4	ldrb	w8, [x1, #0x17]
00000000001dd3c8	sxtb	w9, w8
00000000001dd3cc	ldr	x10, [x1, #0x8]
00000000001dd3d0	cmp	w9, #0x0
00000000001dd3d4	csel	x22, x10, x8, lt
00000000001dd3d8	add	x1, x22, #0x9
00000000001dd3dc	sub	x23, x29, #0x60
00000000001dd3e0	sub	x0, x29, #0x60
00000000001dd3e4	add	x2, sp, #0x50
00000000001dd3e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000001dd3ec	ldursb	w8, [x29, #-0x49]
00000000001dd3f0	ldur	x9, [x29, #-0x60]
00000000001dd3f4	cmp	w8, #0x0
00000000001dd3f8	csel	x23, x9, x23, lt
00000000001dd3fc	cbz	x22, 0x1dd41c
00000000001dd400	ldrsb	w8, [x20, #0x17]
00000000001dd404	ldr	x9, [x20]
00000000001dd408	cmp	w8, #0x0
00000000001dd40c	csel	x1, x9, x20, lt
00000000001dd410	mov	x0, x23
00000000001dd414	mov	x2, x22
00000000001dd418	bl	0x575e9c ; symbol stub for: _memmove
00000000001dd41c	adrp	x8, 1093 ; 0x622000
00000000001dd420	add	x8, x8, #0x72d ; literal pool for: "substrkey"
00000000001dd424	add	x9, x23, x22
00000000001dd428	ldr	x8, [x8]
00000000001dd42c	str	x8, [x9]
00000000001dd430	mov	w8, #0x79
00000000001dd434	strh	w8, [x9, #0x8]
00000000001dd438	cmp	w21, #0x1
00000000001dd43c	b.ne	0x1dd4d4
00000000001dd440	ldr	w8, [x19, #0xcc]
00000000001dd444	adrp	x9, 1088 ; 0x61d000
00000000001dd448	add	x9, x9, #0x2e1 ; literal pool for: "1"
00000000001dd44c	adrp	x10, 1081 ; 0x616000
00000000001dd450	add	x10, x10, #0xeb7 ; literal pool for: "0"
00000000001dd454	cmp	w8, #0x0
00000000001dd458	csel	x1, x10, x9, eq
00000000001dd45c	add	x0, sp, #0x38
00000000001dd460	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001dd464	adrp	x1, 1093 ; 0x622000
00000000001dd468	add	x1, x1, #0x737 ; literal pool for: ".h1"
00000000001dd46c	add	x0, sp, #0x38
00000000001dd470	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dd474	ldr	q0, [x0]
00000000001dd478	ldr	x8, [x0, #0x10]
00000000001dd47c	str	x8, [sp, #0x60]
00000000001dd480	str	q0, [sp, #0x50]
00000000001dd484	stp	xzr, xzr, [x0, #0x8]
00000000001dd488	str	xzr, [x0]
00000000001dd48c	ldrb	w8, [sp, #0x67]
00000000001dd490	sxtb	w9, w8
00000000001dd494	ldp	x10, x11, [sp, #0x50]
00000000001dd498	cmp	w9, #0x0
00000000001dd49c	add	x9, sp, #0x50
00000000001dd4a0	csel	x1, x10, x9, lt
00000000001dd4a4	csel	x2, x11, x8, lt
00000000001dd4a8	sub	x0, x29, #0x60
00000000001dd4ac	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001dd4b0	ldrsb	w8, [sp, #0x67]
00000000001dd4b4	tbz	w8, #0x1f, 0x1dd4c0
00000000001dd4b8	ldr	x0, [sp, #0x50]
00000000001dd4bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dd4c0	ldrsb	w8, [sp, #0x4f]
00000000001dd4c4	tbz	w8, #0x1f, 0x1dd4ec
00000000001dd4c8	ldr	x0, [sp, #0x38]
00000000001dd4cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dd4d0	b	0x1dd4ec
00000000001dd4d4	cmp	w21, #0x7
00000000001dd4d8	b.ne	0x1dd898
00000000001dd4dc	adrp	x1, 1093 ; 0x622000
00000000001dd4e0	add	x1, x1, #0x73b ; literal pool for: ".c13"
00000000001dd4e4	sub	x0, x29, #0x60
00000000001dd4e8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dd4ec	ldursb	w8, [x29, #-0x49]
00000000001dd4f0	ldur	x9, [x29, #-0x60]
00000000001dd4f4	cmp	w8, #0x0
00000000001dd4f8	sub	x8, x29, #0x60
00000000001dd4fc	csel	x0, x9, x8, lt
00000000001dd500	adrp	x1, 1093 ; 0x622000
00000000001dd504	add	x1, x1, #0x740 ; literal pool for: "rb"
00000000001dd508	bl	0x575d10 ; symbol stub for: _fopen
00000000001dd50c	mov	x23, x0
00000000001dd510	cbz	x0, 0x1dd818
00000000001dd514	mov	x0, x23
00000000001dd518	mov	x1, #0x0
00000000001dd51c	mov	w2, #0x2
00000000001dd520	bl	0x575d70 ; symbol stub for: _fseek
00000000001dd524	cbnz	w0, 0x1dd828
00000000001dd528	mov	x0, x23
00000000001dd52c	bl	0x575d94 ; symbol stub for: _ftell
00000000001dd530	cmn	x0, #0x1
00000000001dd534	b.eq	0x1dd84c
00000000001dd538	mov	x22, x0
00000000001dd53c	add	x24, x0, #0x1
00000000001dd540	mov	x0, x24
00000000001dd544	bl	0x5759b0 ; symbol stub for: __Znam
00000000001dd548	mov	x20, x0
00000000001dd54c	mov	x1, x24
00000000001dd550	bl	0x575b84 ; symbol stub for: _bzero
00000000001dd554	mov	x0, x23
00000000001dd558	mov	x1, #0x0
00000000001dd55c	mov	w2, #0x0
00000000001dd560	bl	0x575d70 ; symbol stub for: _fseek
00000000001dd564	mov	x0, x20
00000000001dd568	mov	w1, #0x1
00000000001dd56c	mov	x2, x22
00000000001dd570	mov	x3, x23
00000000001dd574	bl	0x575d40 ; symbol stub for: _fread
00000000001dd578	cbz	x0, 0x1dd870
00000000001dd57c	mov	x22, x0
00000000001dd580	add	x8, x20, x0
00000000001dd584	stp	x20, x8, [sp, #0x58]
00000000001dd588	str	x20, [sp, #0x50]
00000000001dd58c	mov	x0, x23
00000000001dd590	bl	0x575cbc ; symbol stub for: _fclose
00000000001dd594	stp	xzr, xzr, [sp, #0x38]
00000000001dd598	str	xzr, [sp, #0x48]
00000000001dd59c	cmp	w21, #0x1
00000000001dd5a0	b.ne	0x1dd66c
00000000001dd5a4	ldr	w8, [x19, #0xcc]
00000000001dd5a8	adrp	x9, 1088 ; 0x61d000
00000000001dd5ac	add	x9, x9, #0x2e1 ; literal pool for: "1"
00000000001dd5b0	adrp	x10, 1081 ; 0x616000
00000000001dd5b4	add	x10, x10, #0xeb7 ; literal pool for: "0"
00000000001dd5b8	cmp	w8, #0x0
00000000001dd5bc	csel	x1, x10, x9, eq
00000000001dd5c0	add	x0, sp, #0x8
00000000001dd5c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001dd5c8	adrp	x2, 1093 ; 0x622000
00000000001dd5cc	add	x2, x2, #0x72d ; literal pool for: "substrkey"
00000000001dd5d0	add	x0, sp, #0x8
00000000001dd5d4	mov	x1, #0x0
00000000001dd5d8	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001dd5dc	ldr	q0, [x0]
00000000001dd5e0	ldr	x8, [x0, #0x10]
00000000001dd5e4	str	x8, [sp, #0x30]
00000000001dd5e8	str	q0, [sp, #0x20]
00000000001dd5ec	stp	xzr, xzr, [x0, #0x8]
00000000001dd5f0	str	xzr, [x0]
00000000001dd5f4	adrp	x1, 1093 ; 0x622000
00000000001dd5f8	add	x1, x1, #0x737 ; literal pool for: ".h1"
00000000001dd5fc	add	x0, sp, #0x20
00000000001dd600	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dd604	sub	x21, x29, #0x48
00000000001dd608	ldp	x23, x8, [x0]
00000000001dd60c	stur	x8, [x29, #-0x48]
00000000001dd610	ldur	x8, [x0, #0xf]
00000000001dd614	stur	x8, [x21, #0x7]
00000000001dd618	ldrb	w24, [x0, #0x17]
00000000001dd61c	stp	xzr, xzr, [x0, #0x8]
00000000001dd620	str	xzr, [x0]
00000000001dd624	ldrsb	w8, [sp, #0x4f]
00000000001dd628	tbz	w8, #0x1f, 0x1dd634
00000000001dd62c	ldr	x0, [sp, #0x38]
00000000001dd630	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dd634	ldur	x8, [x29, #-0x48]
00000000001dd638	stp	x23, x8, [sp, #0x38]
00000000001dd63c	ldur	x8, [x21, #0x7]
00000000001dd640	stur	x8, [sp, #0x47]
00000000001dd644	strb	w24, [sp, #0x4f]
00000000001dd648	ldrsb	w8, [sp, #0x37]
00000000001dd64c	tbz	w8, #0x1f, 0x1dd658
00000000001dd650	ldr	x0, [sp, #0x20]
00000000001dd654	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dd658	ldrsb	w8, [sp, #0x1f]
00000000001dd65c	tbz	w8, #0x1f, 0x1dd67c
00000000001dd660	ldr	x0, [sp, #0x8]
00000000001dd664	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dd668	b	0x1dd67c
00000000001dd66c	adrp	x1, 1093 ; 0x622000
00000000001dd670	add	x1, x1, #0x743 ; literal pool for: "substrkey.c13"
00000000001dd674	add	x0, sp, #0x38
00000000001dd678	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001dd67c	ldrsb	w8, [sp, #0x4f]
00000000001dd680	ldr	x9, [sp, #0x38]
00000000001dd684	cmp	w8, #0x0
00000000001dd688	add	x8, sp, #0x38
00000000001dd68c	csel	x2, x9, x8, lt
00000000001dd690	mov	x0, x20
00000000001dd694	mov	x1, x22
00000000001dd698	bl	__Z12translateRC4PcmPKc
00000000001dd69c	add	x1, sp, #0x50
00000000001dd6a0	bl	__ZN7ChemNMR15ResourceManager10GetVersionER7Refdata
00000000001dd6a4	ldrsw	x8, [x19, #0xcc]
00000000001dd6a8	add	x8, x19, x8, lsl #2
00000000001dd6ac	str	w0, [x8, #0xd0]
00000000001dd6b0	ldp	x8, x9, [sp, #0x58]
00000000001dd6b4	add	x8, x8, #0x2
00000000001dd6b8	cmp	x8, x9
00000000001dd6bc	b.hs	0x1dd79c
00000000001dd6c0	mov	x21, #0x0
00000000001dd6c4	add	x23, x19, #0x70
00000000001dd6c8	mov	x22, x21
00000000001dd6cc	mov	w0, #0x68
00000000001dd6d0	bl	0x5759bc ; symbol stub for: __Znwm
00000000001dd6d4	mov	x21, x0
00000000001dd6d8	str	wzr, [x0, #0x20]
00000000001dd6dc	movi.2d	v0, #0000000000000000
00000000001dd6e0	stp	q0, q0, [x0]
00000000001dd6e4	stur	q0, [x0, #0x28]
00000000001dd6e8	stur	q0, [x0, #0x38]
00000000001dd6ec	stur	q0, [x0, #0x48]
00000000001dd6f0	add	x8, x22, #0x60
00000000001dd6f4	stur	q0, [x0, #0x58]
00000000001dd6f8	cmp	x22, #0x0
00000000001dd6fc	csel	x8, x23, x8, eq
00000000001dd700	add	x3, x0, #0x30
00000000001dd704	str	x0, [x8]
00000000001dd708	add	x2, sp, #0x50
00000000001dd70c	mov	x1, x0
00000000001dd710	bl	__ZN7ChemNMR15ResourceManager11ReadSubNameERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEP7RefdataPi
00000000001dd714	cbnz	w0, 0x1dd7f4
00000000001dd718	add	x2, sp, #0x50
00000000001dd71c	mov	x0, x19
00000000001dd720	mov	x1, x21
00000000001dd724	bl	__ZN7ChemNMR15ResourceManager6GetSubEP16SubstructureTypeP7Refdata
00000000001dd728	cbnz	w0, 0x1dd7f4
00000000001dd72c	ldr	x24, [sp, #0x58]
00000000001dd730	add	x8, x24, #0x3
00000000001dd734	str	x8, [sp, #0x58]
00000000001dd738	ldr	w8, [x21, #0x18]
00000000001dd73c	cmp	w8, #0x1
00000000001dd740	b.lt	0x1dd764
00000000001dd744	mov	w22, #0x0
00000000001dd748	mov	x1, x21
00000000001dd74c	mov	x2, x22
00000000001dd750	bl	__ZN7ChemNMR15ResourceManager15ClassifySubAtomEP16SubstructureTypei
00000000001dd754	add	w22, w22, #0x1
00000000001dd758	ldr	w8, [x21, #0x18]
00000000001dd75c	cmp	w22, w8
00000000001dd760	b.lt	0x1dd748
00000000001dd764	ldr	x8, [x19, #0x68]
00000000001dd768	cbnz	x8, 0x1dd778
00000000001dd76c	mov	x0, x19
00000000001dd770	mov	x1, x21
00000000001dd774	bl	__ZN7ChemNMR15ResourceManager16ClassifySubRingsEP16SubstructureType
; ... (truncated 129 instructions)
```

### `ChemNMR::ResourceManager::Load_SimData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, SimilarityData**, bool)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager12Load_SimDataERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPP14SimilarityDatab`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：369 行

```asm
00000000001dcdcc	sub	sp, sp, #0x110
00000000001dcdd0	stp	x28, x27, [sp, #0xb0]
00000000001dcdd4	stp	x26, x25, [sp, #0xc0]
00000000001dcdd8	stp	x24, x23, [sp, #0xd0]
00000000001dcddc	stp	x22, x21, [sp, #0xe0]
00000000001dcde0	stp	x20, x19, [sp, #0xf0]
00000000001dcde4	stp	x29, x30, [sp, #0x100]
00000000001dcde8	add	x29, sp, #0x100
00000000001dcdec	mov	x19, x4
00000000001dcdf0	mov	x23, x3
00000000001dcdf4	mov	x21, x2
00000000001dcdf8	mov	x20, x1
00000000001dcdfc	str	x0, [sp, #0x8]
00000000001dce00	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001dce04	ldrb	w8, [x0, #0xc8]
00000000001dce08	cbz	w8, 0x1dce2c
00000000001dce0c	ldp	x29, x30, [sp, #0x100]
00000000001dce10	ldp	x20, x19, [sp, #0xf0]
00000000001dce14	ldp	x22, x21, [sp, #0xe0]
00000000001dce18	ldp	x24, x23, [sp, #0xd0]
00000000001dce1c	ldp	x26, x25, [sp, #0xc0]
00000000001dce20	ldp	x28, x27, [sp, #0xb0]
00000000001dce24	add	sp, sp, #0x110
00000000001dce28	ret
00000000001dce2c	mov	w0, #0x28
00000000001dce30	bl	0x5759bc ; symbol stub for: __Znwm
00000000001dce34	mov	x8, x0
00000000001dce38	str	xzr, [x8, #0x8]!
00000000001dce3c	str	x8, [sp, #0x10]
00000000001dce40	stp	xzr, xzr, [x0, #0x10]
00000000001dce44	str	w21, [x0]
00000000001dce48	strb	wzr, [x0, #0x20]
00000000001dce4c	str	x0, [x23]
00000000001dce50	adrp	x8, 951 ; 0x593000
00000000001dce54	add	x8, x8, #0xdf0
00000000001dce58	ldr	w25, [x8]
00000000001dce5c	cmp	w25, #0x1
00000000001dce60	b.lt	0x1dce0c
00000000001dce64	mov	x22, x0
00000000001dce68	mov	w28, #0x0
00000000001dce6c	adrp	x8, 1094 ; 0x622000
00000000001dce70	add	x8, x8, #0x76f ; literal pool for: "Usimil"
00000000001dce74	adrp	x9, 1094 ; 0x622000
00000000001dce78	add	x9, x9, #0x769 ; literal pool for: "simil"
00000000001dce7c	cmp	w19, #0x0
00000000001dce80	csel	x23, x9, x8, ne
00000000001dce84	adrp	x8, 1094 ; 0x622000
00000000001dce88	add	x8, x8, #0x737 ; literal pool for: ".h1"
00000000001dce8c	adrp	x9, 1094 ; 0x622000
00000000001dce90	add	x9, x9, #0x73b ; literal pool for: ".c13"
00000000001dce94	cmp	w21, #0x7
00000000001dce98	csel	x24, x9, x8, eq
00000000001dce9c	add	w27, w28, #0x1
00000000001dcea0	stp	xzr, xzr, [x29, #-0x78]
00000000001dcea4	add	x0, sp, #0x70
00000000001dcea8	mov	x1, x23
00000000001dceac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001dceb0	cbz	w19, 0x1dcff4
00000000001dceb4	add	x8, sp, #0x18
00000000001dceb8	mov	x0, x27
00000000001dcebc	mov	x1, #0x0
00000000001dcec0	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000001dcec4	add	x0, sp, #0x18
00000000001dcec8	mov	x1, #0x0
00000000001dcecc	adrp	x2, 1094 ; 0x622000
00000000001dced0	add	x2, x2, #0x776 ; literal pool for: "key"
00000000001dced4	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001dced8	ldr	q0, [x0]
00000000001dcedc	ldr	x8, [x0, #0x10]
00000000001dcee0	str	x8, [sp, #0x40]
00000000001dcee4	str	q0, [sp, #0x30]
00000000001dcee8	stp	xzr, xzr, [x0, #0x8]
00000000001dceec	str	xzr, [x0]
00000000001dcef0	add	x0, sp, #0x30
00000000001dcef4	mov	x1, x24
00000000001dcef8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dcefc	ldr	q0, [x0]
00000000001dcf00	ldr	x8, [x0, #0x10]
00000000001dcf04	str	x8, [sp, #0x60]
00000000001dcf08	str	q0, [sp, #0x50]
00000000001dcf0c	stp	xzr, xzr, [x0, #0x8]
00000000001dcf10	str	xzr, [x0]
00000000001dcf14	ldrb	w8, [sp, #0x67]
00000000001dcf18	sxtb	w9, w8
00000000001dcf1c	ldp	x10, x11, [sp, #0x50]
00000000001dcf20	cmp	w9, #0x0
00000000001dcf24	add	x9, sp, #0x50
00000000001dcf28	csel	x1, x10, x9, lt
00000000001dcf2c	csel	x2, x11, x8, lt
00000000001dcf30	add	x0, sp, #0x70
00000000001dcf34	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001dcf38	ldrsb	w8, [sp, #0x67]
00000000001dcf3c	tbz	w8, #0x1f, 0x1dcf48
00000000001dcf40	ldr	x0, [sp, #0x50]
00000000001dcf44	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcf48	ldrsb	w8, [sp, #0x47]
00000000001dcf4c	tbz	w8, #0x1f, 0x1dcf58
00000000001dcf50	ldr	x0, [sp, #0x30]
00000000001dcf54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcf58	ldrsb	w8, [sp, #0x2f]
00000000001dcf5c	tbz	w8, #0x1f, 0x1dcf68
00000000001dcf60	ldr	x0, [sp, #0x18]
00000000001dcf64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcf68	adrp	x0, 1182 ; 0x67a000
00000000001dcf6c	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
00000000001dcf70	adrp	x1, 1094 ; 0x622000
00000000001dcf74	add	x1, x1, #0x77a ; literal pool for: "RC4_ON, trying to load "
00000000001dcf78	mov	w2, #0x17
00000000001dcf7c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001dcf80	ldrb	w8, [sp, #0x87]
00000000001dcf84	sxtb	w9, w8
00000000001dcf88	ldp	x10, x11, [sp, #0x70]
00000000001dcf8c	cmp	w9, #0x0
00000000001dcf90	add	x9, sp, #0x70
00000000001dcf94	csel	x1, x10, x9, lt
00000000001dcf98	csel	x2, x11, x8, lt
00000000001dcf9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001dcfa0	mov	x21, x0
00000000001dcfa4	ldr	x8, [x0]
00000000001dcfa8	ldur	x8, [x8, #-0x18]
00000000001dcfac	add	x0, x0, x8
00000000001dcfb0	sub	x8, x29, #0x68
00000000001dcfb4	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000001dcfb8	sub	x0, x29, #0x68
00000000001dcfbc	adrp	x1, 1182 ; 0x67a000
00000000001dcfc0	ldr	x1, [x1, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000001dcfc4	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000001dcfc8	ldr	x8, [x0]
00000000001dcfcc	ldr	x8, [x8, #0x38]
00000000001dcfd0	mov	w1, #0xa
00000000001dcfd4	blr	x8
00000000001dcfd8	mov	x26, x0
00000000001dcfdc	sub	x0, x29, #0x68
00000000001dcfe0	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001dcfe4	mov	x0, x21
00000000001dcfe8	mov	x1, x26
00000000001dcfec	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000001dcff0	b	0x1dd130
00000000001dcff4	add	x8, sp, #0x18
00000000001dcff8	mov	x0, x27
00000000001dcffc	mov	x1, #0x0
00000000001dd000	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000001dd004	add	x0, sp, #0x18
00000000001dd008	mov	x1, #0x0
00000000001dd00c	adrp	x2, 1093 ; 0x622000
00000000001dd010	add	x2, x2, #0x792 ; literal pool for: "vec"
00000000001dd014	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001dd018	ldr	q0, [x0]
00000000001dd01c	ldr	x8, [x0, #0x10]
00000000001dd020	str	x8, [sp, #0x40]
00000000001dd024	str	q0, [sp, #0x30]
00000000001dd028	stp	xzr, xzr, [x0, #0x8]
00000000001dd02c	str	xzr, [x0]
00000000001dd030	add	x0, sp, #0x30
00000000001dd034	mov	x1, x24
00000000001dd038	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dd03c	ldr	q0, [x0]
00000000001dd040	ldr	x8, [x0, #0x10]
00000000001dd044	str	x8, [sp, #0x60]
00000000001dd048	str	q0, [sp, #0x50]
00000000001dd04c	stp	xzr, xzr, [x0, #0x8]
00000000001dd050	str	xzr, [x0]
00000000001dd054	ldrb	w8, [sp, #0x67]
00000000001dd058	sxtb	w9, w8
00000000001dd05c	ldp	x10, x11, [sp, #0x50]
00000000001dd060	cmp	w9, #0x0
00000000001dd064	add	x9, sp, #0x50
00000000001dd068	csel	x1, x10, x9, lt
00000000001dd06c	csel	x2, x11, x8, lt
00000000001dd070	add	x0, sp, #0x70
00000000001dd074	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001dd078	ldrsb	w8, [sp, #0x67]
00000000001dd07c	tbz	w8, #0x1f, 0x1dd088
00000000001dd080	ldr	x0, [sp, #0x50]
00000000001dd084	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dd088	ldrsb	w8, [sp, #0x47]
00000000001dd08c	tbz	w8, #0x1f, 0x1dd098
00000000001dd090	ldr	x0, [sp, #0x30]
00000000001dd094	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dd098	ldrsb	w8, [sp, #0x2f]
00000000001dd09c	tbz	w8, #0x1f, 0x1dd0a8
00000000001dd0a0	ldr	x0, [sp, #0x18]
00000000001dd0a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dd0a8	adrp	x0, 1181 ; 0x67a000
00000000001dd0ac	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
00000000001dd0b0	adrp	x1, 1093 ; 0x622000
00000000001dd0b4	add	x1, x1, #0x796 ; literal pool for: "RC4_OFF, trying to load "
00000000001dd0b8	mov	w2, #0x18
00000000001dd0bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001dd0c0	ldrb	w8, [sp, #0x87]
00000000001dd0c4	sxtb	w9, w8
00000000001dd0c8	ldp	x10, x11, [sp, #0x70]
00000000001dd0cc	cmp	w9, #0x0
00000000001dd0d0	add	x9, sp, #0x70
00000000001dd0d4	csel	x1, x10, x9, lt
00000000001dd0d8	csel	x2, x11, x8, lt
00000000001dd0dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001dd0e0	mov	x21, x0
00000000001dd0e4	ldr	x8, [x0]
00000000001dd0e8	ldur	x8, [x8, #-0x18]
00000000001dd0ec	add	x0, x0, x8
00000000001dd0f0	sub	x8, x29, #0x60
00000000001dd0f4	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000001dd0f8	sub	x0, x29, #0x60
00000000001dd0fc	adrp	x1, 1181 ; 0x67a000
00000000001dd100	ldr	x1, [x1, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000001dd104	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000001dd108	ldr	x8, [x0]
00000000001dd10c	ldr	x8, [x8, #0x38]
00000000001dd110	mov	w1, #0xa
00000000001dd114	blr	x8
00000000001dd118	mov	x26, x0
00000000001dd11c	sub	x0, x29, #0x60
00000000001dd120	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001dd124	mov	x0, x21
00000000001dd128	mov	x1, x26
00000000001dd12c	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000001dd130	mov	x0, x21
00000000001dd134	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000001dd138	add	x8, sp, #0x50
00000000001dd13c	add	x1, sp, #0x70
00000000001dd140	mov	x0, x20
00000000001dd144	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000001dd148	add	x1, sp, #0x50
00000000001dd14c	sub	x2, x29, #0x78
00000000001dd150	sub	x3, x29, #0x70
00000000001dd154	mov	x4, x19
00000000001dd158	bl	__ZN7ChemNMR15ResourceManager12Load_SimFileERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPPcPlb
00000000001dd15c	ldp	x21, x3, [x29, #-0x78]
00000000001dd160	mov	x0, x22
00000000001dd164	mov	x1, x27
00000000001dd168	mov	x2, x21
00000000001dd16c	bl	__ZN14SimilarityData7SetDataEiPcl
00000000001dd170	cbz	w19, 0x1dd1e0
00000000001dd174	mov	x0, x22
00000000001dd178	mov	x1, x27
00000000001dd17c	bl	__ZN14SimilarityData9FindLevelEi
00000000001dd180	tbnz	w0, #0x1f, 0x1dd198
00000000001dd184	ldr	x8, [sp, #0x10]
00000000001dd188	ldr	x8, [x8]
00000000001dd18c	ldr	x8, [x8, w0, uxtw #3]
00000000001dd190	ldr	x26, [x8, #0x8]
00000000001dd194	b	0x1dd19c
00000000001dd198	mov	x26, #0x0
00000000001dd19c	mov	x0, x22
00000000001dd1a0	mov	x1, x27
00000000001dd1a4	bl	__ZN14SimilarityData9FindLevelEi
00000000001dd1a8	tbnz	w0, #0x1f, 0x1dd1c0
00000000001dd1ac	ldr	x8, [sp, #0x10]
00000000001dd1b0	ldr	x8, [x8]
; ... (truncated 119 instructions)
```

### `ChemNMR::Results::AddCouplingToProtocol(ExchangeType*)`

- **符号原名**：`__ZN7ChemNMR7Results21AddCouplingToProtocolEP12ExchangeType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：353 行

```asm
000000000043c2c8	sub	sp, sp, #0x180
000000000043c2cc	stp	x28, x27, [sp, #0x120]
000000000043c2d0	stp	x26, x25, [sp, #0x130]
000000000043c2d4	stp	x24, x23, [sp, #0x140]
000000000043c2d8	stp	x22, x21, [sp, #0x150]
000000000043c2dc	stp	x20, x19, [sp, #0x160]
000000000043c2e0	stp	x29, x30, [sp, #0x170]
000000000043c2e4	add	x29, sp, #0x170
000000000043c2e8	ldr	w8, [x1, #0x20]
000000000043c2ec	cmp	w8, #0x7
000000000043c2f0	b.eq	0x43c714
000000000043c2f4	mov	x19, x1
000000000043c2f8	add	x20, x0, #0x38
000000000043c2fc	adrp	x1, 490 ; 0x626000
000000000043c300	add	x1, x1, #0x6ac ; literal pool for: "\n\n"
000000000043c304	mov	x0, x20
000000000043c308	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043c30c	adrp	x1, 503 ; 0x633000
000000000043c310	add	x1, x1, #0xa10 ; literal pool for: "1H NMR Coupling Constant Prediction\n\n"
000000000043c314	mov	x0, x20
000000000043c318	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043c31c	adrp	x1, 503 ; 0x633000
000000000043c320	add	x1, x1, #0xa36 ; literal pool for: "shift   atom index  coupling partner, constant and vector\n\n"
000000000043c324	str	x20, [sp, #0x8]
000000000043c328	mov	x0, x20
000000000043c32c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043c330	stp	xzr, xzr, [x29, #-0x70]
000000000043c334	stur	xzr, [x29, #-0x60]
000000000043c338	ldp	x9, x8, [x19, #0x28]
000000000043c33c	sub	x10, x8, x9
000000000043c340	lsr	x10, x10, #3
000000000043c344	cmp	w10, #0x1
000000000043c348	b.lt	0x43c714
000000000043c34c	mov	x27, #0x0
000000000043c350	adrp	x21, 473 ; 0x615000
000000000043c354	add	x21, x21, #0xea0 ; literal pool for: "\t"
000000000043c358	sub	x28, x29, #0x90
000000000043c35c	adrp	x23, 473 ; 0x615000
000000000043c360	add	x23, x23, #0x98b ; literal pool for: "\n"
000000000043c364	add	x22, sp, #0x10
000000000043c368	adrp	x24, 499 ; 0x62f000
000000000043c36c	add	x24, x24, #0x7a8 ; literal pool for: "\t\t"
000000000043c370	ldr	x10, [x9, x27, lsl #3]
000000000043c374	ldr	w11, [x10, #0x78]
000000000043c378	cmp	w11, #0x1
000000000043c37c	b.lt	0x43c6d8
000000000043c380	ldr	w8, [x10, #0x70]
000000000043c384	sub	w9, w8, #0x1
000000000043c388	cmp	w9, #0x3
000000000043c38c	b.hs	0x43c3b0
000000000043c390	add	x0, x10, #0x68
000000000043c394	ldr	w8, [x19, #0x20]
000000000043c398	cmp	w8, #0x1
000000000043c39c	cset	w2, eq
000000000043c3a0	sub	x8, x29, #0x90
000000000043c3a4	mov	w1, #-0x1
000000000043c3a8	bl	__Z8NumToStrIdENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
000000000043c3ac	b	0x43c3d4
000000000043c3b0	cbnz	w8, 0x43c6f0
000000000043c3b4	add	x0, x10, #0x68
000000000043c3b8	ldr	w8, [x19, #0x20]
000000000043c3bc	cmp	w8, #0x1
000000000043c3c0	mov	w8, #0x1
000000000043c3c4	cinc	w2, w8, eq
000000000043c3c8	sub	x8, x29, #0x90
000000000043c3cc	mov	w1, #-0x1
000000000043c3d0	bl	__Z8NumToStrIdENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
000000000043c3d4	ldursb	w8, [x29, #-0x59]
000000000043c3d8	tbz	w8, #0x1f, 0x43c3e4
000000000043c3dc	ldur	x0, [x29, #-0x70]
000000000043c3e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c3e4	ldur	q0, [x29, #-0x90]
000000000043c3e8	stur	q0, [x29, #-0x70]
000000000043c3ec	ldur	x8, [x29, #-0x80]
000000000043c3f0	stur	x8, [x29, #-0x60]
000000000043c3f4	ldr	x8, [x19, #0x28]
000000000043c3f8	ldr	x0, [x8, x27, lsl #3]
000000000043c3fc	sub	x8, x29, #0xb0
000000000043c400	mov	w1, #0x8
000000000043c404	mov	w2, #-0x1
000000000043c408	bl	__Z8NumToStrIiENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
000000000043c40c	sub	x0, x29, #0xb0
000000000043c410	mov	x1, #0x0
000000000043c414	mov	x2, x21
000000000043c418	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000043c41c	ldr	q0, [x0]
000000000043c420	ldr	x8, [x0, #0x10]
000000000043c424	stur	x8, [x29, #-0x80]
000000000043c428	stur	q0, [x29, #-0x90]
000000000043c42c	stp	xzr, xzr, [x0, #0x8]
000000000043c430	str	xzr, [x0]
000000000043c434	ldurb	w8, [x29, #-0x79]
000000000043c438	sxtb	w9, w8
000000000043c43c	ldp	x10, x11, [x29, #-0x90]
000000000043c440	cmp	w9, #0x0
000000000043c444	csel	x1, x10, x28, lt
000000000043c448	csel	x2, x11, x8, lt
000000000043c44c	sub	x0, x29, #0x70
000000000043c450	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000043c454	ldursb	w8, [x29, #-0x79]
000000000043c458	tbz	w8, #0x1f, 0x43c464
000000000043c45c	ldur	x0, [x29, #-0x90]
000000000043c460	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c464	ldursb	w8, [x29, #-0x99]
000000000043c468	tbz	w8, #0x1f, 0x43c474
000000000043c46c	ldur	x0, [x29, #-0xb0]
000000000043c470	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c474	ldr	x8, [x19, #0x28]
000000000043c478	ldr	x8, [x8, x27, lsl #3]
000000000043c47c	ldr	d0, [x8, #0xb8]
000000000043c480	fcmp	d0, #0.0
000000000043c484	b.le	0x43c498
000000000043c488	sub	x0, x29, #0x70
000000000043c48c	adrp	x1, 503 ; 0x633000
000000000043c490	add	x1, x1, #0xa72 ; literal pool for: " diastereotopic\t-12.4\t\tH-C-H"
000000000043c494	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043c498	sub	x0, x29, #0x70
000000000043c49c	mov	x1, x23
000000000043c4a0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043c4a4	mov	x25, #0x0
000000000043c4a8	ldr	x8, [x19, #0x28]
000000000043c4ac	ldr	x9, [x8, x27, lsl #3]
000000000043c4b0	ldr	x20, [x9, #0xc8]
000000000043c4b4	ldrsw	x9, [x20, x25]
000000000043c4b8	cmn	w9, #0x1
000000000043c4bc	b.eq	0x43c6a4
000000000043c4c0	add	x26, x20, x25
000000000043c4c4	ldr	d0, [x26, #0x20]!
000000000043c4c8	fcmp	d0, #0.0
000000000043c4cc	b.eq	0x43c6a4
000000000043c4d0	ldr	x0, [x8, x9, lsl #3]
000000000043c4d4	add	x8, sp, #0x28
000000000043c4d8	mov	w1, #0x14
000000000043c4dc	mov	w2, #-0x1
000000000043c4e0	bl	__Z8NumToStrIiENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
000000000043c4e4	add	x0, sp, #0x28
000000000043c4e8	mov	x1, #0x0
000000000043c4ec	mov	x2, x21
000000000043c4f0	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000043c4f4	ldr	q0, [x0]
000000000043c4f8	ldr	x8, [x0, #0x10]
000000000043c4fc	str	x8, [sp, #0x50]
000000000043c500	str	q0, [sp, #0x40]
000000000043c504	stp	xzr, xzr, [x0, #0x8]
000000000043c508	str	xzr, [x0]
000000000043c50c	add	x0, sp, #0x40
000000000043c510	mov	x1, x21
000000000043c514	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043c518	ldr	q0, [x0]
000000000043c51c	ldr	x8, [x0, #0x10]
000000000043c520	str	x8, [sp, #0x70]
000000000043c524	str	q0, [sp, #0x60]
000000000043c528	stp	xzr, xzr, [x0, #0x8]
000000000043c52c	str	xzr, [x0]
000000000043c530	add	x8, sp, #0x10
000000000043c534	mov	x0, x26
000000000043c538	mov	w1, #0x5
000000000043c53c	mov	w2, #0x1
000000000043c540	bl	__Z8NumToStrIdENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
000000000043c544	ldrb	w8, [sp, #0x27]
000000000043c548	sxtb	w9, w8
000000000043c54c	ldp	x10, x11, [sp, #0x10]
000000000043c550	cmp	w9, #0x0
000000000043c554	csel	x1, x10, x22, lt
000000000043c558	csel	x2, x11, x8, lt
000000000043c55c	add	x0, sp, #0x60
000000000043c560	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000043c564	ldr	q0, [x0]
000000000043c568	ldr	x8, [x0, #0x10]
000000000043c56c	str	x8, [sp, #0x90]
000000000043c570	str	q0, [sp, #0x80]
000000000043c574	stp	xzr, xzr, [x0, #0x8]
000000000043c578	str	xzr, [x0]
000000000043c57c	add	x0, sp, #0x80
000000000043c580	mov	x1, x24
000000000043c584	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043c588	ldr	q0, [x0]
000000000043c58c	ldr	x8, [x0, #0x10]
000000000043c590	str	x8, [sp, #0xb0]
000000000043c594	str	q0, [sp, #0xa0]
000000000043c598	stp	xzr, xzr, [x0, #0x8]
000000000043c59c	str	xzr, [x0]
000000000043c5a0	add	x8, x20, x25
000000000043c5a4	ldr	x9, [x8, #0x8]!
000000000043c5a8	ldrb	w10, [x8, #0x17]
000000000043c5ac	sxtb	w11, w10
000000000043c5b0	ldr	x12, [x8, #0x8]
000000000043c5b4	cmp	w11, #0x0
000000000043c5b8	csel	x1, x9, x8, lt
000000000043c5bc	csel	x2, x12, x10, lt
000000000043c5c0	add	x0, sp, #0xa0
000000000043c5c4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000043c5c8	ldr	q0, [x0]
000000000043c5cc	ldr	x8, [x0, #0x10]
000000000043c5d0	stur	x8, [x29, #-0xa0]
000000000043c5d4	stur	q0, [x29, #-0xb0]
000000000043c5d8	stp	xzr, xzr, [x0, #0x8]
000000000043c5dc	str	xzr, [x0]
000000000043c5e0	sub	x0, x29, #0xb0
000000000043c5e4	mov	x1, x23
000000000043c5e8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000043c5ec	ldr	q0, [x0]
000000000043c5f0	ldr	x8, [x0, #0x10]
000000000043c5f4	stur	x8, [x29, #-0x80]
000000000043c5f8	stur	q0, [x29, #-0x90]
000000000043c5fc	stp	xzr, xzr, [x0, #0x8]
000000000043c600	str	xzr, [x0]
000000000043c604	ldurb	w8, [x29, #-0x79]
000000000043c608	sxtb	w9, w8
000000000043c60c	ldp	x10, x11, [x29, #-0x90]
000000000043c610	cmp	w9, #0x0
000000000043c614	csel	x1, x10, x28, lt
000000000043c618	csel	x2, x11, x8, lt
000000000043c61c	sub	x0, x29, #0x70
000000000043c620	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000043c624	ldursb	w8, [x29, #-0x79]
000000000043c628	tbz	w8, #0x1f, 0x43c634
000000000043c62c	ldur	x0, [x29, #-0x90]
000000000043c630	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c634	ldursb	w8, [x29, #-0x99]
000000000043c638	tbz	w8, #0x1f, 0x43c644
000000000043c63c	ldur	x0, [x29, #-0xb0]
000000000043c640	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c644	ldrsb	w8, [sp, #0xb7]
000000000043c648	tbz	w8, #0x1f, 0x43c654
000000000043c64c	ldr	x0, [sp, #0xa0]
000000000043c650	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c654	ldrsb	w8, [sp, #0x97]
000000000043c658	tbz	w8, #0x1f, 0x43c664
000000000043c65c	ldr	x0, [sp, #0x80]
000000000043c660	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c664	ldrsb	w8, [sp, #0x27]
000000000043c668	tbz	w8, #0x1f, 0x43c674
000000000043c66c	ldr	x0, [sp, #0x10]
000000000043c670	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c674	ldrsb	w8, [sp, #0x77]
000000000043c678	tbz	w8, #0x1f, 0x43c684
000000000043c67c	ldr	x0, [sp, #0x60]
000000000043c680	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c684	ldrsb	w8, [sp, #0x57]
000000000043c688	tbz	w8, #0x1f, 0x43c694
000000000043c68c	ldr	x0, [sp, #0x40]
000000000043c690	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c694	ldrsb	w8, [sp, #0x3f]
000000000043c698	tbz	w8, #0x1f, 0x43c6a4
000000000043c69c	ldr	x0, [sp, #0x28]
000000000043c6a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043c6a4	add	x25, x25, #0x28
000000000043c6a8	cmp	x25, #0x3e8
000000000043c6ac	b.ne	0x43c4a8
; ... (truncated 103 instructions)
```

### `ChemNMR::Results::FillValues(ExchangeType*, int, int)`

- **符号原名**：`__ZN7ChemNMR7Results10FillValuesEP12ExchangeTypeii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：342 行

```asm
000000000043b0a0	sub	sp, sp, #0xc0
000000000043b0a4	stp	x28, x27, [sp, #0x60]
000000000043b0a8	stp	x26, x25, [sp, #0x70]
000000000043b0ac	stp	x24, x23, [sp, #0x80]
000000000043b0b0	stp	x22, x21, [sp, #0x90]
000000000043b0b4	stp	x20, x19, [sp, #0xa0]
000000000043b0b8	stp	x29, x30, [sp, #0xb0]
000000000043b0bc	add	x29, sp, #0xb0
000000000043b0c0	stp	w2, w3, [sp, #0x8]
000000000043b0c4	mov	x19, x0
000000000043b0c8	str	x1, [sp, #0x10]
000000000043b0cc	bl	__ZN7ChemNMR7Results14CreateShiftMapEP12ExchangeType
000000000043b0d0	adrp	x8, 724 ; 0x70f000
000000000043b0d4	ldrb	w8, [x8, #0x628]
000000000043b0d8	cbz	w8, 0x43b300
000000000043b0dc	ldr	x0, [sp, #0x10]
000000000043b0e0	bl	__ZN12ExchangeType16PrintOutExchangeEv
000000000043b0e4	adrp	x0, 575 ; 0x67a000
000000000043b0e8	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000043b0ec	adrp	x1, 504 ; 0x633000
000000000043b0f0	add	x1, x1, #0x8eb ; literal pool for: "\nShift Map"
000000000043b0f4	mov	w2, #0xa
000000000043b0f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b0fc	mov	x21, x0
000000000043b100	ldr	x8, [x0]
000000000043b104	ldur	x8, [x8, #-0x18]
000000000043b108	add	x0, x0, x8
000000000043b10c	add	x8, sp, #0x40
000000000043b110	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000043b114	adrp	x1, 575 ; 0x67a000
000000000043b118	ldr	x1, [x1, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000043b11c	add	x0, sp, #0x40
000000000043b120	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000043b124	ldr	x8, [x0]
000000000043b128	ldr	x8, [x8, #0x38]
000000000043b12c	mov	w1, #0xa
000000000043b130	blr	x8
000000000043b134	mov	x23, x0
000000000043b138	add	x0, sp, #0x40
000000000043b13c	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000043b140	mov	x0, x21
000000000043b144	mov	x1, x23
000000000043b148	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000043b14c	mov	x0, x21
000000000043b150	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000043b154	ldr	x24, [x19, #0x8]
000000000043b158	add	x23, x19, #0x10
000000000043b15c	cmp	x24, x23
000000000043b160	b.eq	0x43b300
000000000043b164	adrp	x26, 504 ; 0x633000
000000000043b168	add	x26, x26, #0x90c ; literal pool for: " value.shift2="
000000000043b16c	add	x25, sp, #0x20
000000000043b170	adrp	x27, 575 ; 0x67a000
000000000043b174	ldr	x27, [x27, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000043b178	adrp	x28, 504 ; 0x633000
000000000043b17c	add	x28, x28, #0x91b ; literal pool for: " quality="
000000000043b180	adrp	x0, 575 ; 0x67a000
000000000043b184	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000043b188	adrp	x1, 504 ; 0x633000
000000000043b18c	add	x1, x1, #0x8f6 ; literal pool for: "index="
000000000043b190	mov	w2, #0x6
000000000043b194	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b198	ldr	w1, [x24, #0x20]
000000000043b19c	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000043b1a0	adrp	x1, 504 ; 0x633000
000000000043b1a4	add	x1, x1, #0x8fd ; literal pool for: " value.shift1="
000000000043b1a8	mov	w2, #0xe
000000000043b1ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b1b0	mov	x20, x0
000000000043b1b4	ldr	d0, [x24, #0x28]
000000000043b1b8	str	d0, [sp, #0x38]
000000000043b1bc	add	x8, sp, #0x40
000000000043b1c0	add	x0, sp, #0x38
000000000043b1c4	mov	w1, #-0x1
000000000043b1c8	mov	w2, #0x2
000000000043b1cc	bl	__Z8NumToStrIdENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
000000000043b1d0	ldrb	w8, [sp, #0x57]
000000000043b1d4	sxtb	w9, w8
000000000043b1d8	ldp	x10, x11, [sp, #0x40]
000000000043b1dc	cmp	w9, #0x0
000000000043b1e0	add	x9, sp, #0x40
000000000043b1e4	csel	x1, x10, x9, lt
000000000043b1e8	csel	x2, x11, x8, lt
000000000043b1ec	mov	x0, x20
000000000043b1f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b1f4	mov	x1, x26
000000000043b1f8	mov	w2, #0xe
000000000043b1fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b200	mov	x21, x0
000000000043b204	ldr	d0, [x24, #0x30]
000000000043b208	str	d0, [sp, #0x18]
000000000043b20c	add	x8, sp, #0x20
000000000043b210	add	x0, sp, #0x18
000000000043b214	mov	w1, #-0x1
000000000043b218	mov	w2, #0x2
000000000043b21c	bl	__Z8NumToStrIdENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
000000000043b220	ldrb	w8, [sp, #0x37]
000000000043b224	sxtb	w9, w8
000000000043b228	ldp	x10, x11, [sp, #0x20]
000000000043b22c	cmp	w9, #0x0
000000000043b230	csel	x1, x10, x25, lt
000000000043b234	csel	x2, x11, x8, lt
000000000043b238	mov	x0, x21
000000000043b23c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b240	mov	x1, x28
000000000043b244	mov	w2, #0x9
000000000043b248	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b24c	ldr	w1, [x24, #0x38]
000000000043b250	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000043b254	mov	x21, x0
000000000043b258	ldr	x8, [x0]
000000000043b25c	ldur	x8, [x8, #-0x18]
000000000043b260	add	x0, x0, x8
000000000043b264	add	x8, sp, #0x58
000000000043b268	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000043b26c	add	x0, sp, #0x58
000000000043b270	mov	x1, x27
000000000043b274	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000043b278	ldr	x8, [x0]
000000000043b27c	ldr	x8, [x8, #0x38]
000000000043b280	mov	w1, #0xa
000000000043b284	blr	x8
000000000043b288	mov	x22, x0
000000000043b28c	add	x0, sp, #0x58
000000000043b290	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000043b294	mov	x0, x21
000000000043b298	mov	x1, x22
000000000043b29c	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000043b2a0	mov	x0, x21
000000000043b2a4	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000043b2a8	ldrsb	w8, [sp, #0x37]
000000000043b2ac	tbz	w8, #0x1f, 0x43b2b8
000000000043b2b0	ldr	x0, [sp, #0x20]
000000000043b2b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043b2b8	ldrsb	w8, [sp, #0x57]
000000000043b2bc	tbz	w8, #0x1f, 0x43b2c8
000000000043b2c0	ldr	x0, [sp, #0x40]
000000000043b2c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043b2c8	ldr	x9, [x24, #0x8]
000000000043b2cc	cbz	x9, 0x43b2e0
000000000043b2d0	mov	x8, x9
000000000043b2d4	ldr	x9, [x9]
000000000043b2d8	cbnz	x9, 0x43b2d0
000000000043b2dc	b	0x43b2f4
000000000043b2e0	ldr	x8, [x24, #0x10]
000000000043b2e4	ldr	x9, [x8]
000000000043b2e8	cmp	x9, x24
000000000043b2ec	mov	x24, x8
000000000043b2f0	b.ne	0x43b2e0
000000000043b2f4	mov	x24, x8
000000000043b2f8	cmp	x8, x23
000000000043b2fc	b.ne	0x43b180
000000000043b300	ldp	x8, x9, [x19, #0x20]
000000000043b304	cmp	x8, x9
000000000043b308	b.ne	0x43b31c
000000000043b30c	mov	x0, x19
000000000043b310	ldr	x1, [sp, #0x10]
000000000043b314	ldr	w2, [sp, #0x8]
000000000043b318	bl	__ZN7ChemNMR7Results19CreateSproutedAtomsEP12ExchangeTypei
000000000043b31c	adrp	x8, 724 ; 0x70f000
000000000043b320	ldrb	w8, [x8, #0x628]
000000000043b324	cbz	w8, 0x43b4c8
000000000043b328	adrp	x0, 575 ; 0x67a000
000000000043b32c	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000043b330	adrp	x1, 504 ; 0x633000
000000000043b334	add	x1, x1, #0x925 ; literal pool for: "\nSprouted Atoms:="
000000000043b338	mov	w2, #0x11
000000000043b33c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b340	mov	x21, x0
000000000043b344	ldr	x8, [x0]
000000000043b348	ldur	x8, [x8, #-0x18]
000000000043b34c	add	x0, x0, x8
000000000043b350	add	x8, sp, #0x40
000000000043b354	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000043b358	adrp	x1, 575 ; 0x67a000
000000000043b35c	ldr	x1, [x1, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000043b360	add	x0, sp, #0x40
000000000043b364	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000043b368	ldr	x8, [x0]
000000000043b36c	ldr	x8, [x8, #0x38]
000000000043b370	mov	w1, #0xa
000000000043b374	blr	x8
000000000043b378	mov	x22, x0
000000000043b37c	add	x0, sp, #0x40
000000000043b380	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000043b384	mov	x0, x21
000000000043b388	mov	x1, x22
000000000043b38c	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000043b390	mov	x0, x21
000000000043b394	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000043b398	ldp	x8, x9, [x19, #0x20]
000000000043b39c	cmp	x9, x8
000000000043b3a0	b.eq	0x43b4c8
000000000043b3a4	mov	x22, #0x0
000000000043b3a8	adrp	x24, 504 ; 0x633000
000000000043b3ac	add	x24, x24, #0x93b ; literal pool for: " base="
000000000043b3b0	adrp	x25, 504 ; 0x633000
000000000043b3b4	add	x25, x25, #0x942 ; literal pool for: " loc=("
000000000043b3b8	mov	w23, #0x2
000000000043b3bc	adrp	x26, 474 ; 0x615000
000000000043b3c0	add	x26, x26, #0x776 ; literal pool for: ","
000000000043b3c4	adrp	x27, 575 ; 0x67a000
000000000043b3c8	ldr	x27, [x27, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000043b3cc	adrp	x28, 474 ; 0x615000
000000000043b3d0	add	x28, x28, #0x84 ; literal pool for: ")"
000000000043b3d4	add	x20, x8, x22, lsl #5
000000000043b3d8	adrp	x0, 575 ; 0x67a000
000000000043b3dc	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000043b3e0	adrp	x1, 504 ; 0x633000
000000000043b3e4	add	x1, x1, #0x937 ; literal pool for: "id="
000000000043b3e8	mov	w2, #0x3
000000000043b3ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b3f0	ldr	w1, [x20, #0x4]
000000000043b3f4	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000043b3f8	mov	x1, x24
000000000043b3fc	mov	w2, #0x6
000000000043b400	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b404	ldr	w1, [x20]
000000000043b408	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000043b40c	mov	x1, x25
000000000043b410	mov	w2, #0x6
000000000043b414	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b418	ldr	x8, [x0]
000000000043b41c	ldur	x8, [x8, #-0x18]
000000000043b420	add	x8, x0, x8
000000000043b424	str	x23, [x8, #0x10]
000000000043b428	ldr	d0, [x20, #0x8]
000000000043b42c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000043b430	mov	x1, x26
000000000043b434	mov	w2, #0x1
000000000043b438	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b43c	ldr	x8, [x0]
000000000043b440	ldur	x8, [x8, #-0x18]
000000000043b444	add	x8, x0, x8
000000000043b448	str	x23, [x8, #0x10]
000000000043b44c	ldr	d0, [x20, #0x10]
000000000043b450	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000043b454	mov	x1, x28
000000000043b458	mov	w2, #0x1
000000000043b45c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000043b460	mov	x21, x0
000000000043b464	ldr	x8, [x0]
000000000043b468	ldur	x8, [x8, #-0x18]
000000000043b46c	add	x0, x0, x8
000000000043b470	add	x8, sp, #0x40
000000000043b474	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000043b478	add	x0, sp, #0x40
000000000043b47c	mov	x1, x27
000000000043b480	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000043b484	ldr	x8, [x0]
; ... (truncated 92 instructions)
```

### `ChemNMR::ResourceManager::Load_IncFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager12Load_IncFileERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：319 行

```asm
00000000001dd97c	sub	sp, sp, #0xe0
00000000001dd980	stp	x24, x23, [sp, #0xa0]
00000000001dd984	stp	x22, x21, [sp, #0xb0]
00000000001dd988	stp	x20, x19, [sp, #0xc0]
00000000001dd98c	stp	x29, x30, [sp, #0xd0]
00000000001dd990	add	x29, sp, #0xd0
00000000001dd994	mov	x21, x2
00000000001dd998	mov	x20, x1
00000000001dd99c	mov	x19, x0
00000000001dd9a0	adrp	x8, 1181 ; 0x67a000
00000000001dd9a4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001dd9a8	ldr	x8, [x8]
00000000001dd9ac	stur	x8, [x29, #-0x38]
00000000001dd9b0	ldrb	w8, [x1, #0x17]
00000000001dd9b4	sxtb	w9, w8
00000000001dd9b8	ldr	x10, [x1, #0x8]
00000000001dd9bc	cmp	w9, #0x0
00000000001dd9c0	csel	x22, x10, x8, lt
00000000001dd9c4	add	x1, x22, #0x9
00000000001dd9c8	sub	x23, x29, #0x60
00000000001dd9cc	sub	x0, x29, #0x60
00000000001dd9d0	add	x2, sp, #0x50
00000000001dd9d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000001dd9d8	ldursb	w8, [x29, #-0x49]
00000000001dd9dc	ldur	x9, [x29, #-0x60]
00000000001dd9e0	cmp	w8, #0x0
00000000001dd9e4	csel	x23, x9, x23, lt
00000000001dd9e8	cbz	x22, 0x1dda08
00000000001dd9ec	ldrsb	w8, [x20, #0x17]
00000000001dd9f0	ldr	x9, [x20]
00000000001dd9f4	cmp	w8, #0x0
00000000001dd9f8	csel	x1, x9, x20, lt
00000000001dd9fc	mov	x0, x23
00000000001dda00	mov	x2, x22
00000000001dda04	bl	0x575e9c ; symbol stub for: _memmove
00000000001dda08	adrp	x8, 1093 ; 0x622000
00000000001dda0c	add	x8, x8, #0x751 ; literal pool for: "incremkey"
00000000001dda10	add	x9, x23, x22
00000000001dda14	ldr	x8, [x8]
00000000001dda18	str	x8, [x9]
00000000001dda1c	mov	w8, #0x79
00000000001dda20	strh	w8, [x9, #0x8]
00000000001dda24	cmp	w21, #0x1
00000000001dda28	b.ne	0x1ddac0
00000000001dda2c	ldr	w8, [x19, #0xcc]
00000000001dda30	adrp	x9, 1088 ; 0x61d000
00000000001dda34	add	x9, x9, #0x2e1 ; literal pool for: "1"
00000000001dda38	adrp	x10, 1081 ; 0x616000
00000000001dda3c	add	x10, x10, #0xeb7 ; literal pool for: "0"
00000000001dda40	cmp	w8, #0x0
00000000001dda44	csel	x1, x10, x9, eq
00000000001dda48	add	x0, sp, #0x38
00000000001dda4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001dda50	adrp	x1, 1093 ; 0x622000
00000000001dda54	add	x1, x1, #0x737 ; literal pool for: ".h1"
00000000001dda58	add	x0, sp, #0x38
00000000001dda5c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dda60	ldr	q0, [x0]
00000000001dda64	ldr	x8, [x0, #0x10]
00000000001dda68	str	x8, [sp, #0x60]
00000000001dda6c	str	q0, [sp, #0x50]
00000000001dda70	stp	xzr, xzr, [x0, #0x8]
00000000001dda74	str	xzr, [x0]
00000000001dda78	ldrb	w8, [sp, #0x67]
00000000001dda7c	sxtb	w9, w8
00000000001dda80	ldp	x10, x11, [sp, #0x50]
00000000001dda84	cmp	w9, #0x0
00000000001dda88	add	x9, sp, #0x50
00000000001dda8c	csel	x1, x10, x9, lt
00000000001dda90	csel	x2, x11, x8, lt
00000000001dda94	sub	x0, x29, #0x60
00000000001dda98	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001dda9c	ldrsb	w8, [sp, #0x67]
00000000001ddaa0	tbz	w8, #0x1f, 0x1ddaac
00000000001ddaa4	ldr	x0, [sp, #0x50]
00000000001ddaa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ddaac	ldrsb	w8, [sp, #0x4f]
00000000001ddab0	tbz	w8, #0x1f, 0x1ddad8
00000000001ddab4	ldr	x0, [sp, #0x38]
00000000001ddab8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ddabc	b	0x1ddad8
00000000001ddac0	cmp	w21, #0x7
00000000001ddac4	b.ne	0x1ddd98
00000000001ddac8	adrp	x1, 1093 ; 0x622000
00000000001ddacc	add	x1, x1, #0x73b ; literal pool for: ".c13"
00000000001ddad0	sub	x0, x29, #0x60
00000000001ddad4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ddad8	ldursb	w8, [x29, #-0x49]
00000000001ddadc	ldur	x9, [x29, #-0x60]
00000000001ddae0	cmp	w8, #0x0
00000000001ddae4	sub	x8, x29, #0x60
00000000001ddae8	csel	x0, x9, x8, lt
00000000001ddaec	adrp	x1, 1093 ; 0x622000
00000000001ddaf0	add	x1, x1, #0x740 ; literal pool for: "rb"
00000000001ddaf4	bl	0x575d10 ; symbol stub for: _fopen
00000000001ddaf8	mov	x23, x0
00000000001ddafc	cbz	x0, 0x1ddd04
00000000001ddb00	mov	x0, x23
00000000001ddb04	mov	x1, #0x0
00000000001ddb08	mov	w2, #0x2
00000000001ddb0c	bl	0x575d70 ; symbol stub for: _fseek
00000000001ddb10	cbnz	w0, 0x1ddd28
00000000001ddb14	mov	x0, x23
00000000001ddb18	bl	0x575d94 ; symbol stub for: _ftell
00000000001ddb1c	cmn	x0, #0x1
00000000001ddb20	b.eq	0x1ddd4c
00000000001ddb24	mov	x22, x0
00000000001ddb28	add	x24, x0, #0x1
00000000001ddb2c	mov	x0, x24
00000000001ddb30	bl	0x5759b0 ; symbol stub for: __Znam
00000000001ddb34	mov	x20, x0
00000000001ddb38	mov	x1, x24
00000000001ddb3c	bl	0x575b84 ; symbol stub for: _bzero
00000000001ddb40	mov	x0, x23
00000000001ddb44	mov	x1, #0x0
00000000001ddb48	mov	w2, #0x0
00000000001ddb4c	bl	0x575d70 ; symbol stub for: _fseek
00000000001ddb50	mov	x0, x20
00000000001ddb54	mov	w1, #0x1
00000000001ddb58	mov	x2, x22
00000000001ddb5c	mov	x3, x23
00000000001ddb60	bl	0x575d40 ; symbol stub for: _fread
00000000001ddb64	cbz	x0, 0x1ddd70
00000000001ddb68	mov	x22, x0
00000000001ddb6c	add	x8, x20, x0
00000000001ddb70	stp	x20, x8, [sp, #0x58]
00000000001ddb74	str	x20, [sp, #0x50]
00000000001ddb78	mov	x0, x23
00000000001ddb7c	bl	0x575cbc ; symbol stub for: _fclose
00000000001ddb80	stp	xzr, xzr, [sp, #0x38]
00000000001ddb84	str	xzr, [sp, #0x48]
00000000001ddb88	cmp	w21, #0x1
00000000001ddb8c	b.ne	0x1ddc58
00000000001ddb90	ldr	w8, [x19, #0xcc]
00000000001ddb94	adrp	x9, 1088 ; 0x61d000
00000000001ddb98	add	x9, x9, #0x2e1 ; literal pool for: "1"
00000000001ddb9c	adrp	x10, 1081 ; 0x616000
00000000001ddba0	add	x10, x10, #0xeb7 ; literal pool for: "0"
00000000001ddba4	cmp	w8, #0x0
00000000001ddba8	csel	x1, x10, x9, eq
00000000001ddbac	add	x0, sp, #0x8
00000000001ddbb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ddbb4	adrp	x2, 1093 ; 0x622000
00000000001ddbb8	add	x2, x2, #0x751 ; literal pool for: "incremkey"
00000000001ddbbc	add	x0, sp, #0x8
00000000001ddbc0	mov	x1, #0x0
00000000001ddbc4	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001ddbc8	ldr	q0, [x0]
00000000001ddbcc	ldr	x8, [x0, #0x10]
00000000001ddbd0	str	x8, [sp, #0x30]
00000000001ddbd4	str	q0, [sp, #0x20]
00000000001ddbd8	stp	xzr, xzr, [x0, #0x8]
00000000001ddbdc	str	xzr, [x0]
00000000001ddbe0	adrp	x1, 1093 ; 0x622000
00000000001ddbe4	add	x1, x1, #0x737 ; literal pool for: ".h1"
00000000001ddbe8	add	x0, sp, #0x20
00000000001ddbec	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ddbf0	sub	x24, x29, #0x48
00000000001ddbf4	ldp	x21, x8, [x0]
00000000001ddbf8	stur	x8, [x29, #-0x48]
00000000001ddbfc	ldur	x8, [x0, #0xf]
00000000001ddc00	stur	x8, [x24, #0x7]
00000000001ddc04	ldrb	w23, [x0, #0x17]
00000000001ddc08	stp	xzr, xzr, [x0, #0x8]
00000000001ddc0c	str	xzr, [x0]
00000000001ddc10	ldrsb	w8, [sp, #0x4f]
00000000001ddc14	tbz	w8, #0x1f, 0x1ddc20
00000000001ddc18	ldr	x0, [sp, #0x38]
00000000001ddc1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ddc20	ldur	x8, [x29, #-0x48]
00000000001ddc24	stp	x21, x8, [sp, #0x38]
00000000001ddc28	ldur	x8, [x24, #0x7]
00000000001ddc2c	stur	x8, [sp, #0x47]
00000000001ddc30	strb	w23, [sp, #0x4f]
00000000001ddc34	ldrsb	w8, [sp, #0x37]
00000000001ddc38	tbz	w8, #0x1f, 0x1ddc44
00000000001ddc3c	ldr	x0, [sp, #0x20]
00000000001ddc40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ddc44	ldrsb	w8, [sp, #0x1f]
00000000001ddc48	tbz	w8, #0x1f, 0x1ddc70
00000000001ddc4c	ldr	x0, [sp, #0x8]
00000000001ddc50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ddc54	b	0x1ddc70
00000000001ddc58	adrp	x1, 1093 ; 0x622000
00000000001ddc5c	add	x1, x1, #0x75b ; literal pool for: "incremkey.c13"
00000000001ddc60	add	x0, sp, #0x38
00000000001ddc64	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001ddc68	ldrb	w23, [sp, #0x4f]
00000000001ddc6c	ldr	x21, [sp, #0x38]
00000000001ddc70	sxtb	w8, w23
00000000001ddc74	cmp	w8, #0x0
00000000001ddc78	add	x8, sp, #0x38
00000000001ddc7c	csel	x2, x21, x8, lt
00000000001ddc80	mov	x0, x20
00000000001ddc84	mov	x1, x22
00000000001ddc88	bl	__Z12translateRC4PcmPKc
00000000001ddc8c	add	x1, sp, #0x50
00000000001ddc90	bl	__ZN7ChemNMR15ResourceManager10GetVersionER7Refdata
00000000001ddc94	ldrsw	x8, [x19, #0xcc]
00000000001ddc98	add	x8, x19, x8, lsl #2
00000000001ddc9c	str	w0, [x8, #0xd8]
00000000001ddca0	add	x1, sp, #0x50
00000000001ddca4	mov	x0, x19
00000000001ddca8	bl	__ZN7ChemNMR15ResourceManager14Read_IncTablesEP7Refdata
00000000001ddcac	ldrsb	w8, [sp, #0x4f]
00000000001ddcb0	tbz	w8, #0x1f, 0x1ddcbc
00000000001ddcb4	ldr	x0, [sp, #0x38]
00000000001ddcb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ddcbc	mov	x0, x20
00000000001ddcc0	bl	0x575998 ; symbol stub for: __ZdaPv
00000000001ddcc4	ldursb	w8, [x29, #-0x49]
00000000001ddcc8	tbz	w8, #0x1f, 0x1ddcd4
00000000001ddccc	ldur	x0, [x29, #-0x60]
00000000001ddcd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ddcd4	ldur	x8, [x29, #-0x38]
00000000001ddcd8	adrp	x9, 1181 ; 0x67a000
00000000001ddcdc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001ddce0	ldr	x9, [x9]
00000000001ddce4	cmp	x9, x8
00000000001ddce8	b.ne	0x1ddd94
00000000001ddcec	ldp	x29, x30, [sp, #0xd0]
00000000001ddcf0	ldp	x20, x19, [sp, #0xc0]
00000000001ddcf4	ldp	x22, x21, [sp, #0xb0]
00000000001ddcf8	ldp	x24, x23, [sp, #0xa0]
00000000001ddcfc	add	sp, sp, #0xe0
00000000001ddd00	ret
00000000001ddd04	mov	w0, #0x4
00000000001ddd08	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001ddd0c	mov	w8, #-0xe
00000000001ddd10	str	w8, [x0]
00000000001ddd14	adrp	x1, 1181 ; 0x67a000
00000000001ddd18	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001ddd1c	mov	x2, #0x0
00000000001ddd20	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001ddd24	b	0x1dddb8
00000000001ddd28	mov	w0, #0x4
00000000001ddd2c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001ddd30	mov	w8, #-0xe
00000000001ddd34	str	w8, [x0]
00000000001ddd38	adrp	x1, 1181 ; 0x67a000
00000000001ddd3c	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001ddd40	mov	x2, #0x0
00000000001ddd44	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001ddd48	b	0x1dddb8
00000000001ddd4c	mov	w0, #0x4
00000000001ddd50	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001ddd54	mov	w8, #-0xe
00000000001ddd58	str	w8, [x0]
00000000001ddd5c	adrp	x1, 1181 ; 0x67a000
00000000001ddd60	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
; ... (truncated 69 instructions)
```

### `ChemNMR::ResourceManager::ReadAtoms(SubstructureType*, Refdata*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager9ReadAtomsEP16SubstructureTypeP7Refdata`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：277 行

```asm
00000000001dec50	sub	sp, sp, #0x110
00000000001dec54	stp	x28, x27, [sp, #0xb0]
00000000001dec58	stp	x26, x25, [sp, #0xc0]
00000000001dec5c	stp	x24, x23, [sp, #0xd0]
00000000001dec60	stp	x22, x21, [sp, #0xe0]
00000000001dec64	stp	x20, x19, [sp, #0xf0]
00000000001dec68	stp	x29, x30, [sp, #0x100]
00000000001dec6c	add	x29, sp, #0x100
00000000001dec70	adrp	x8, 1180 ; 0x67a000
00000000001dec74	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001dec78	ldr	x8, [x8]
00000000001dec7c	stur	x8, [x29, #-0x68]
00000000001dec80	ldr	w8, [x1, #0x18]
00000000001dec84	cmp	w8, #0x1
00000000001dec88	b.lt	0x1deec4
00000000001dec8c	mov	x20, x2
00000000001dec90	mov	x27, x1
00000000001dec94	mov	x22, #0x0
00000000001dec98	mov	w24, #0x1
00000000001dec9c	mov	x25, #0x600
00000000001deca0	movk	x25, #0x1, lsl #32
00000000001deca4	sub	x26, x29, #0x7d
00000000001deca8	adrp	x28, 1178 ; 0x678000
00000000001decac	ldr	x28, [x28, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
00000000001decb0	mov	w21, #0x500
00000000001decb4	mov	x8, #0x0
00000000001decb8	ldr	x23, [x27, #0x28]
00000000001decbc	mov	w9, #0x54
00000000001decc0	madd	x19, x22, x9, x23
00000000001decc4	ldr	x9, [x20, #0x8]
00000000001decc8	add	x9, x9, #0x1
00000000001deccc	str	x9, [x20, #0x8]
00000000001decd0	ldrb	w10, [x9, x8]
00000000001decd4	cmp	w10, #0x20
00000000001decd8	lsl	x11, x24, x10
00000000001decdc	and	x11, x11, x25
00000000001dece0	ccmp	x11, #0x0, #0x4, ls
00000000001dece4	b.ne	0x1decf4
00000000001dece8	strb	w10, [x26, x8]
00000000001decec	add	x8, x8, #0x1
00000000001decf0	b	0x1decd0
00000000001decf4	add	x9, x9, w8, uxtw
00000000001decf8	strb	wzr, [x26, w8, uxtw]
00000000001decfc	str	x9, [x20, #0x8]
00000000001ded00	sub	x0, x29, #0x7d
00000000001ded04	add	x1, sp, #0x7c
00000000001ded08	bl	__Z17Convert_to_SymbolPKcPi
00000000001ded0c	str	w0, [x19]
00000000001ded10	cmp	w0, #0x1
00000000001ded14	b.eq	0x1deecc
00000000001ded18	cmp	w0, #0x6f
00000000001ded1c	b.eq	0x1deecc
00000000001ded20	ldr	x8, [x20, #0x8]
00000000001ded24	ldrb	w9, [x8]
00000000001ded28	cmp	w9, #0xa
00000000001ded2c	b.eq	0x1ded6c
00000000001ded30	cmp	w9, #0x7b
00000000001ded34	b.eq	0x1ded6c
00000000001ded38	sxtb	w0, w9
00000000001ded3c	tbnz	w0, #0x1f, 0x1ded50
00000000001ded40	add	x8, x28, w0, uxtw #2
00000000001ded44	ldr	w8, [x8, #0x3c]
00000000001ded48	and	w0, w8, w21
00000000001ded4c	b	0x1ded58
00000000001ded50	mov	w1, #0x500
00000000001ded54	bl	0x575a88 ; symbol stub for: ___maskrune
00000000001ded58	ldr	x8, [x20, #0x8]
00000000001ded5c	cbnz	w0, 0x1ded6c
00000000001ded60	add	x8, x8, #0x1
00000000001ded64	str	x8, [x20, #0x8]
00000000001ded68	b	0x1ded24
00000000001ded6c	str	x19, [sp]
00000000001ded70	mov	w9, #0x54
00000000001ded74	madd	x19, x22, x9, x23
00000000001ded78	mov	w9, #0x1388
00000000001ded7c	str	w9, [x19, #0x4c]!
00000000001ded80	ldrsb	w0, [x8]
00000000001ded84	tbnz	w0, #0x1f, 0x1ded98
00000000001ded88	add	x8, x28, w0, uxtw #2
00000000001ded8c	ldr	w8, [x8, #0x3c]
00000000001ded90	and	w8, w8, #0x100
00000000001ded94	b	0x1deda4
00000000001ded98	mov	w1, #0x100
00000000001ded9c	bl	0x575a88 ; symbol stub for: ___maskrune
00000000001deda0	mov	x8, x0
00000000001deda4	ldr	x0, [x20, #0x8]
00000000001deda8	ldrb	w9, [x0]
00000000001dedac	cbz	w8, 0x1dee30
00000000001dedb0	mov	w8, #0x54
00000000001dedb4	madd	x8, x22, x8, x23
00000000001dedb8	strb	w9, [x8, #0x48]
00000000001dedbc	add	x0, x0, #0x1
00000000001dedc0	str	x0, [x20, #0x8]
00000000001dedc4	add	x1, sp, #0x60
00000000001dedc8	mov	w2, #0xa
00000000001dedcc	bl	0x576304 ; symbol stub for: _strtol
00000000001dedd0	str	w0, [x19]
00000000001dedd4	ldr	x0, [sp, #0x60]
00000000001dedd8	str	x0, [x20, #0x8]
00000000001deddc	ldr	w8, [x27, #0x34]
00000000001dede0	cmp	w8, #0x6
00000000001dede4	b.ne	0x1dee18
00000000001dede8	ldrb	w8, [x0]
00000000001dedec	cmp	w8, #0xa
00000000001dedf0	b.eq	0x1dee10
00000000001dedf4	add	x1, sp, #0x60
00000000001dedf8	mov	w2, #0xa
00000000001dedfc	bl	0x576304 ; symbol stub for: _strtol
00000000001dee00	cbz	x0, 0x1dee10
00000000001dee04	mov	w8, #0x54
00000000001dee08	madd	x8, x22, x8, x23
00000000001dee0c	str	w0, [x8, #0x50]
00000000001dee10	ldr	x0, [sp, #0x60]
00000000001dee14	str	x0, [x20, #0x8]
00000000001dee18	ldrb	w9, [x0]
00000000001dee1c	cmp	w9, #0x20
00000000001dee20	ccmp	x9, #0x9, #0x4, ne
00000000001dee24	b.ne	0x1dee30
00000000001dee28	add	x0, x0, #0x1
00000000001dee2c	b	0x1dee14
00000000001dee30	tbnz	w9, #0x7, 0x1dee70
00000000001dee34	add	x8, x28, x9, lsl #2
00000000001dee38	ldr	w8, [x8, #0x3c]
00000000001dee3c	tbz	w8, #0xa, 0x1dee68
00000000001dee40	add	x1, sp, #0x60
00000000001dee44	mov	w2, #0xa
00000000001dee48	bl	0x576304 ; symbol stub for: _strtol
00000000001dee4c	cbz	x0, 0x1dee5c
00000000001dee50	mov	w8, #0x54
00000000001dee54	madd	x8, x22, x8, x23
00000000001dee58	str	w0, [x8, #0x4]
00000000001dee5c	ldr	x0, [sp, #0x60]
00000000001dee60	str	x0, [x20, #0x8]
00000000001dee64	ldrb	w9, [x0]
00000000001dee68	cmp	x9, #0xa
00000000001dee6c	b.eq	0x1dee94
00000000001dee70	ldr	x8, [x20, #0x10]
00000000001dee74	add	x9, x0, #0x1
00000000001dee78	sub	x10, x9, #0x1
00000000001dee7c	cmp	x10, x8
00000000001dee80	b.hs	0x1dee94
00000000001dee84	str	x9, [x20, #0x8]
00000000001dee88	ldrb	w10, [x9], #0x1
00000000001dee8c	cmp	w10, #0xa
00000000001dee90	b.ne	0x1dee78
00000000001dee94	mov	w8, #0x54
00000000001dee98	madd	x19, x22, x8, x23
00000000001dee9c	ldr	w8, [x19, #0x4]!
00000000001deea0	cbnz	w8, 0x1deeb4
00000000001deea4	ldr	x8, [sp]
00000000001deea8	ldr	w0, [x8]
00000000001deeac	bl	__Z16DetermineValencyi
00000000001deeb0	str	w0, [x19]
00000000001deeb4	add	x22, x22, #0x1
00000000001deeb8	ldrsw	x8, [x27, #0x18]
00000000001deebc	cmp	x22, x8
00000000001deec0	b.lt	0x1decb4
00000000001deec4	mov	w0, #0x0
00000000001deec8	b	0x1df000
00000000001deecc	stp	xzr, xzr, [sp, #0x68]
00000000001deed0	str	xzr, [sp, #0x60]
00000000001deed4	ldr	w8, [x19]
00000000001deed8	cmp	w8, #0x1
00000000001deedc	b.ne	0x1deef4
00000000001deee0	adrp	x1, 1092 ; 0x622000
00000000001deee4	add	x1, x1, #0x81f ; literal pool for: "Do not write H atoms in substructures"
00000000001deee8	add	x0, sp, #0x60
00000000001deeec	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001deef0	b	0x1defe4
00000000001deef4	adrp	x1, 1092 ; 0x622000
00000000001deef8	add	x1, x1, #0x845 ; literal pool for: "Unknown element '"
00000000001deefc	add	x0, sp, #0x8
00000000001def00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001def04	add	x0, sp, #0x8
00000000001def08	sub	x1, x29, #0x7d
00000000001def0c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001def10	sub	x21, x29, #0x78
00000000001def14	ldr	q0, [x0]
00000000001def18	ldr	x8, [x0, #0x10]
00000000001def1c	str	x8, [sp, #0x30]
00000000001def20	str	q0, [sp, #0x20]
00000000001def24	stp	xzr, xzr, [x0, #0x8]
00000000001def28	str	xzr, [x0]
00000000001def2c	adrp	x1, 1092 ; 0x622000
00000000001def30	add	x1, x1, #0x857 ; literal pool for: "' encountered in substructure "
00000000001def34	add	x0, sp, #0x20
00000000001def38	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001def3c	ldr	q0, [x0]
00000000001def40	ldr	x8, [x0, #0x10]
00000000001def44	str	x8, [sp, #0x50]
00000000001def48	str	q0, [sp, #0x40]
00000000001def4c	stp	xzr, xzr, [x0, #0x8]
00000000001def50	str	xzr, [x0]
00000000001def54	ldrb	w8, [x27, #0x17]
00000000001def58	sxtb	w9, w8
00000000001def5c	ldp	x10, x11, [x27]
00000000001def60	cmp	w9, #0x0
00000000001def64	csel	x1, x10, x27, lt
00000000001def68	csel	x2, x11, x8, lt
00000000001def6c	add	x0, sp, #0x40
00000000001def70	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001def74	ldp	x19, x8, [x0]
00000000001def78	stur	x8, [x29, #-0x78]
00000000001def7c	ldur	x8, [x0, #0xf]
00000000001def80	stur	x8, [x21, #0x7]
00000000001def84	ldrb	w20, [x0, #0x17]
00000000001def88	stp	xzr, xzr, [x0, #0x8]
00000000001def8c	str	xzr, [x0]
00000000001def90	ldrsb	w8, [sp, #0x77]
00000000001def94	tbz	w8, #0x1f, 0x1defa0
00000000001def98	ldr	x0, [sp, #0x60]
00000000001def9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001defa0	ldur	x8, [x29, #-0x78]
00000000001defa4	stp	x19, x8, [sp, #0x60]
00000000001defa8	ldur	x8, [x21, #0x7]
00000000001defac	stur	x8, [sp, #0x6f]
00000000001defb0	strb	w20, [sp, #0x77]
00000000001defb4	ldrsb	w8, [sp, #0x57]
00000000001defb8	tbz	w8, #0x1f, 0x1defc4
00000000001defbc	ldr	x0, [sp, #0x40]
00000000001defc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001defc4	ldrsb	w8, [sp, #0x37]
00000000001defc8	tbz	w8, #0x1f, 0x1defd4
00000000001defcc	ldr	x0, [sp, #0x20]
00000000001defd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001defd4	ldrsb	w8, [sp, #0x1f]
00000000001defd8	tbz	w8, #0x1f, 0x1defe4
00000000001defdc	ldr	x0, [sp, #0x8]
00000000001defe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001defe4	add	x0, sp, #0x60
00000000001defe8	bl	__Z12Report_ErrorRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001defec	ldrsb	w8, [sp, #0x77]
00000000001deff0	tbz	w8, #0x1f, 0x1deffc
00000000001deff4	ldr	x0, [sp, #0x60]
00000000001deff8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001deffc	mov	w0, #0x1
00000000001df000	ldur	x8, [x29, #-0x68]
00000000001df004	adrp	x9, 1179 ; 0x67a000
00000000001df008	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001df00c	ldr	x9, [x9]
00000000001df010	cmp	x9, x8
00000000001df014	b.ne	0x1df038
00000000001df018	ldp	x29, x30, [sp, #0x100]
00000000001df01c	ldp	x20, x19, [sp, #0xf0]
00000000001df020	ldp	x22, x21, [sp, #0xe0]
00000000001df024	ldp	x24, x23, [sp, #0xd0]
00000000001df028	ldp	x26, x25, [sp, #0xc0]
00000000001df02c	ldp	x28, x27, [sp, #0xb0]
00000000001df030	add	sp, sp, #0x110
00000000001df034	ret
; ... (truncated 27 instructions)
```

### `ChemNMR::ResourceManager::FindSubRings(SubstructureType*, ChemNMR::RingType**)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager12FindSubRingsEP16SubstructureTypePPNS_8RingTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：263 行

```asm
00000000001df2e8	sub	sp, sp, #0xf0
00000000001df2ec	stp	x28, x27, [sp, #0x90]
00000000001df2f0	stp	x26, x25, [sp, #0xa0]
00000000001df2f4	stp	x24, x23, [sp, #0xb0]
00000000001df2f8	stp	x22, x21, [sp, #0xc0]
00000000001df2fc	stp	x20, x19, [sp, #0xd0]
00000000001df300	stp	x29, x30, [sp, #0xe0]
00000000001df304	add	x29, sp, #0xe0
00000000001df308	str	x2, [sp, #0x18]
00000000001df30c	mov	x20, x1
00000000001df310	ldrsw	x8, [x1, #0x18]
00000000001df314	lsl	x19, x8, #1
00000000001df318	str	wzr, [sp, #0x60]
00000000001df31c	sub	x0, x29, #0x68
00000000001df320	add	x2, sp, #0x60
00000000001df324	mov	x1, x19
00000000001df328	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000001df32c	str	wzr, [sp, #0x48]
00000000001df330	add	x0, sp, #0x60
00000000001df334	add	x2, sp, #0x48
00000000001df338	mov	x1, x19
00000000001df33c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000001df340	str	wzr, [sp, #0x30]
00000000001df344	add	x0, sp, #0x48
00000000001df348	add	x2, sp, #0x30
00000000001df34c	str	x19, [sp, #0x20]
00000000001df350	mov	x1, x19
00000000001df354	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000001df358	mov	w19, #0x0
00000000001df35c	mov	w28, #0x0
00000000001df360	str	wzr, [sp, #0x14]
00000000001df364	mov	x22, #0x0
00000000001df368	ldur	x8, [x29, #-0x68]
00000000001df36c	str	wzr, [x8]
00000000001df370	ldr	x8, [sp, #0x60]
00000000001df374	mov	w9, #0x1
00000000001df378	str	w9, [x8]
00000000001df37c	ldr	x8, [sp, #0x48]
00000000001df380	str	w9, [x8]
00000000001df384	mov	w10, #0x1
00000000001df388	mov	x8, x28
00000000001df38c	sxtw	x9, w8
00000000001df390	ldur	x8, [x29, #-0x68]
00000000001df394	ldr	w12, [x8, w28, sxtw #2]
00000000001df398	sxtw	x13, w12
00000000001df39c	cmp	w10, #0x1
00000000001df3a0	b.ne	0x1df424
00000000001df3a4	add	x28, x9, #0x1
00000000001df3a8	ldr	x9, [sp, #0x20]
00000000001df3ac	cmp	w28, w9
00000000001df3b0	mov	w16, #0x54
00000000001df3b4	b.ge	0x1df648
00000000001df3b8	ldr	x10, [x20, #0x28]
00000000001df3bc	mov	x9, x28
00000000001df3c0	smaddl	x11, w13, w16, x10
00000000001df3c4	ldr	w14, [x11, #0xc]
00000000001df3c8	ldr	x11, [sp, #0x60]
00000000001df3cc	mov	w15, #0x1
00000000001df3d0	str	w15, [x11, x28, lsl #2]
00000000001df3d4	cmp	w14, w19
00000000001df3d8	b.ne	0x1df400
00000000001df3dc	smaddl	x14, w13, w16, x10
00000000001df3e0	ldr	w15, [x14, #0x8]
00000000001df3e4	mov	x14, x19
00000000001df3e8	cmp	w15, #0x2
00000000001df3ec	b.lt	0x1df400
00000000001df3f0	smaddl	x10, w13, w16, x10
00000000001df3f4	ldr	w14, [x10, #0x10]
00000000001df3f8	mov	w10, #0x2
00000000001df3fc	str	w10, [x11, x9, lsl #2]
00000000001df400	mov	w26, #0x0
00000000001df404	str	w14, [x8, x9, lsl #2]
00000000001df408	ldr	x11, [sp, #0x48]
00000000001df40c	ldr	w10, [x11, w14, sxtw #2]
00000000001df410	add	w10, w10, #0x1
00000000001df414	str	w10, [x11, w14, sxtw #2]
00000000001df418	mov	w10, #0x1
00000000001df41c	mov	x19, x12
00000000001df420	b	0x1df4ac
00000000001df424	ldr	x11, [sp, #0x48]
00000000001df428	ldr	w10, [x11, x13, lsl #2]
00000000001df42c	sub	w10, w10, #0x1
00000000001df430	str	w10, [x11, x13, lsl #2]
00000000001df434	sub	x12, x9, #0x1
00000000001df438	ldr	w19, [x8, x12, lsl #2]
00000000001df43c	ldr	x13, [sp, #0x60]
00000000001df440	ldrsw	x10, [x13, x9, lsl #2]
00000000001df444	add	w14, w10, #0x1
00000000001df448	str	w14, [x13, x9, lsl #2]
00000000001df44c	ldr	x14, [x20, #0x28]
00000000001df450	mov	w16, #0x54
00000000001df454	smaddl	x15, w19, w16, x14
00000000001df458	ldr	w15, [x15, #0x8]
00000000001df45c	cmp	w10, w15
00000000001df460	b.ge	0x1df490
00000000001df464	mov	w26, #0x0
00000000001df468	sxtw	x12, w19
00000000001df46c	smaddl	x12, w12, w16, x14
00000000001df470	add	x10, x12, x10, lsl #2
00000000001df474	ldrsw	x10, [x10, #0xc]
00000000001df478	str	w10, [x8, x9, lsl #2]
00000000001df47c	ldr	w12, [x11, x10, lsl #2]
00000000001df480	add	w12, w12, #0x1
00000000001df484	str	w12, [x11, x10, lsl #2]
00000000001df488	mov	w10, #0x1
00000000001df48c	b	0x1df4ac
00000000001df490	mov	w10, #0x1
00000000001df494	str	w10, [x13, x9, lsl #2]
00000000001df498	cmp	w12, #0x0
00000000001df49c	cset	w26, eq
00000000001df4a0	mov	w10, #0x2
00000000001df4a4	mov	x9, x12
00000000001df4a8	mov	x28, x12
00000000001df4ac	ldrsw	x9, [x8, x9, lsl #2]
00000000001df4b0	ldr	w11, [x11, x9, lsl #2]
00000000001df4b4	cmp	w11, #0x2
00000000001df4b8	b.ne	0x1df5e8
00000000001df4bc	subs	w24, w28, #0x2
00000000001df4c0	b.lt	0x1df5e4
00000000001df4c4	mov	x21, #0x0
00000000001df4c8	sub	w10, w28, #0x1
00000000001df4cc	mov	x27, x24
00000000001df4d0	add	w11, w24, w21
00000000001df4d4	ldr	w11, [x8, w11, uxtw #2]
00000000001df4d8	cmp	w11, w9
00000000001df4dc	b.eq	0x1df4f8
00000000001df4e0	sub	x21, x21, #0x1
00000000001df4e4	add	w11, w10, w21
00000000001df4e8	sub	w27, w27, #0x1
00000000001df4ec	cmp	w11, #0x0
00000000001df4f0	b.gt	0x1df4d0
00000000001df4f4	b	0x1df5e4
00000000001df4f8	mov	w10, #0x2
00000000001df4fc	sub	x25, x10, x21
00000000001df500	cmp	w25, #0x3
00000000001df504	b.lt	0x1df5e8
00000000001df508	add	x2, x24, x21
00000000001df50c	ldr	x8, [sp, #0x18]
00000000001df510	ldr	x4, [x8]
00000000001df514	sub	x3, x29, #0x68
00000000001df518	mov	x1, x25
00000000001df51c	str	x2, [sp, #0x8]
00000000001df520	bl	__ZN7ChemNMR15ResourceManager10NewSubRingEiiRNSt3__16vectorIiNS1_9allocatorIiEEEEPNS_8RingTypeE
00000000001df524	cbz	w0, 0x1df5e4
00000000001df528	mov	w0, #0x28
00000000001df52c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001df530	mov	x23, x0
00000000001df534	str	xzr, [x0, #0x20]
00000000001df538	stp	xzr, xzr, [x0, #0x8]
00000000001df53c	str	xzr, [x0]
00000000001df540	str	wzr, [x0, #0x18]
00000000001df544	add	x8, x22, #0x20
00000000001df548	cmp	x22, #0x0
00000000001df54c	ldr	x9, [sp, #0x18]
00000000001df550	csel	x8, x9, x8, eq
00000000001df554	str	x0, [x8]
00000000001df558	str	xzr, [x0, #0x20]
00000000001df55c	str	w25, [x0, #0x18]
00000000001df560	ldrsw	x8, [x20, #0x18]
00000000001df564	add	x1, x8, #0x1
00000000001df568	str	wzr, [sp, #0x2c]
00000000001df56c	add	x0, sp, #0x30
00000000001df570	add	x2, sp, #0x2c
00000000001df574	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000001df578	ldr	x0, [x23]
00000000001df57c	cbz	x0, 0x1df590
00000000001df580	str	x0, [x23, #0x8]
00000000001df584	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df588	stp	xzr, xzr, [x23]
00000000001df58c	str	xzr, [x23, #0x10]
00000000001df590	ldp	x8, x9, [sp, #0x30]
00000000001df594	stp	x8, x9, [x23]
00000000001df598	ldr	x9, [sp, #0x40]
00000000001df59c	str	x9, [x23, #0x10]
00000000001df5a0	ldr	x9, [sp, #0x8]
00000000001df5a4	cmp	w28, w9
00000000001df5a8	b.le	0x1df5d0
00000000001df5ac	ldur	x9, [x29, #-0x68]
00000000001df5b0	add	x8, x8, x24, lsl #2
00000000001df5b4	sub	x8, x8, w27, uxtw #2
00000000001df5b8	add	x9, x9, x24, lsl #2
00000000001df5bc	ldr	w10, [x9, x21, lsl #2]
00000000001df5c0	str	w10, [x8, x21, lsl #2]
00000000001df5c4	add	x21, x21, #0x1
00000000001df5c8	cmp	w21, #0x2
00000000001df5cc	b.ne	0x1df5bc
00000000001df5d0	ldr	w8, [sp, #0x14]
00000000001df5d4	add	w8, w8, #0x1
00000000001df5d8	str	w8, [sp, #0x14]
00000000001df5dc	mov	w10, #0x2
00000000001df5e0	b	0x1df5ec
00000000001df5e4	mov	w10, #0x2
00000000001df5e8	mov	x23, x22
00000000001df5ec	mov	x22, x23
00000000001df5f0	cbz	w26, 0x1df388
00000000001df5f4	ldr	x0, [sp, #0x48]
00000000001df5f8	cbz	x0, 0x1df604
00000000001df5fc	str	x0, [sp, #0x50]
00000000001df600	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df604	ldr	x0, [sp, #0x60]
00000000001df608	cbz	x0, 0x1df614
00000000001df60c	str	x0, [sp, #0x68]
00000000001df610	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df614	ldur	x0, [x29, #-0x68]
00000000001df618	cbz	x0, 0x1df624
00000000001df61c	stur	x0, [x29, #-0x60]
00000000001df620	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df624	ldr	w0, [sp, #0x14]
00000000001df628	ldp	x29, x30, [sp, #0xe0]
00000000001df62c	ldp	x20, x19, [sp, #0xd0]
00000000001df630	ldp	x22, x21, [sp, #0xc0]
00000000001df634	ldp	x24, x23, [sp, #0xb0]
00000000001df638	ldp	x26, x25, [sp, #0xa0]
00000000001df63c	ldp	x28, x27, [sp, #0x90]
00000000001df640	add	sp, sp, #0xf0
00000000001df644	ret
00000000001df648	adrp	x1, 1091 ; 0x622000
00000000001df64c	add	x1, x1, #0x876 ; literal pool for: "For programmer: 'level' in FindSubRings exceeds arrays"
00000000001df650	add	x0, sp, #0x30
00000000001df654	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001df658	add	x0, sp, #0x30
00000000001df65c	bl	__Z12Report_ErrorRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001df660	ldrsb	w8, [sp, #0x47]
00000000001df664	tbz	w8, #0x1f, 0x1df670
00000000001df668	ldr	x0, [sp, #0x30]
00000000001df66c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df670	mov	w0, #0x4
00000000001df674	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001df678	mov	w8, #-0x64
00000000001df67c	str	w8, [x0]
00000000001df680	adrp	x1, 1179 ; 0x67a000
00000000001df684	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001df688	mov	x2, #0x0
00000000001df68c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001df690	brk	#0x1
00000000001df694	mov	x19, x0
00000000001df698	b	0x1df6dc
00000000001df69c	mov	x19, x0
00000000001df6a0	b	0x1df6ec
00000000001df6a4	b	0x1df6c8
00000000001df6a8	b	0x1df6c8
00000000001df6ac	b	0x1df6c8
00000000001df6b0	mov	x19, x0
00000000001df6b4	ldrsb	w8, [sp, #0x47]
00000000001df6b8	tbz	w8, #0x1f, 0x1df6cc
00000000001df6bc	ldr	x0, [sp, #0x30]
00000000001df6c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df6c4	b	0x1df6cc
00000000001df6c8	mov	x19, x0
00000000001df6cc	ldr	x0, [sp, #0x48]
; ... (truncated 13 instructions)
```

### `ChemNMR::ResourceManager::Read_IncTables(Refdata*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager14Read_IncTablesEP7Refdata`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：241 行

```asm
00000000001de57c	sub	sp, sp, #0xc0
00000000001de580	stp	x28, x27, [sp, #0x60]
00000000001de584	stp	x26, x25, [sp, #0x70]
00000000001de588	stp	x24, x23, [sp, #0x80]
00000000001de58c	stp	x22, x21, [sp, #0x90]
00000000001de590	stp	x20, x19, [sp, #0xa0]
00000000001de594	stp	x29, x30, [sp, #0xb0]
00000000001de598	add	x29, sp, #0xb0
00000000001de59c	ldp	x8, x9, [x1, #0x8]
00000000001de5a0	cmp	x8, x9
00000000001de5a4	b.hs	0x1de874
00000000001de5a8	mov	x19, x1
00000000001de5ac	mov	x20, x0
00000000001de5b0	adrp	x21, 1092 ; 0x622000
00000000001de5b4	add	x21, x21, #0x7e6 ; literal pool for: "Substructure definition of increment table '"
00000000001de5b8	adrp	x22, 1092 ; 0x622000
00000000001de5bc	add	x22, x22, #0x813 ; literal pool for: "' not found"
00000000001de5c0	stur	wzr, [x29, #-0x54]
00000000001de5c4	stp	xzr, xzr, [sp, #0x40]
00000000001de5c8	str	xzr, [sp, #0x50]
00000000001de5cc	add	x1, sp, #0x40
00000000001de5d0	sub	x3, x29, #0x54
00000000001de5d4	mov	x2, x19
00000000001de5d8	bl	__ZN7ChemNMR15ResourceManager11ReadSubNameERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEP7RefdataPi
00000000001de5dc	cbnz	w0, 0x1de894
00000000001de5e0	ldr	x0, [x19, #0x8]
00000000001de5e4	add	x1, sp, #0x38
00000000001de5e8	mov	w2, #0xa
00000000001de5ec	bl	0x576304 ; symbol stub for: _strtol
00000000001de5f0	cbz	x0, 0x1de8b8
00000000001de5f4	ldr	x9, [sp, #0x38]
00000000001de5f8	str	x9, [x19, #0x8]
00000000001de5fc	ldrb	w10, [x9]
00000000001de600	ldr	x8, [x19, #0x10]
00000000001de604	cmp	w10, #0xa
00000000001de608	b.eq	0x1de630
00000000001de60c	add	x10, x9, #0x1
00000000001de610	sub	x9, x10, #0x1
00000000001de614	cmp	x9, x8
00000000001de618	b.hs	0x1de630
00000000001de61c	str	x10, [x19, #0x8]
00000000001de620	ldrb	w9, [x10], #0x1
00000000001de624	cmp	w9, #0xa
00000000001de628	b.ne	0x1de610
00000000001de62c	sub	x9, x10, #0x1
00000000001de630	add	x25, x9, #0x1
00000000001de634	str	x25, [x19, #0x8]
00000000001de638	str	x25, [sp, #0x38]
00000000001de63c	cmp	x25, x8
00000000001de640	b.hs	0x1de6a8
00000000001de644	mov	w24, #0x0
00000000001de648	mov	x9, x25
00000000001de64c	ldrb	w10, [x9]
00000000001de650	cmp	w10, #0xa
00000000001de654	b.eq	0x1de690
00000000001de658	cmp	w10, #0x2a
00000000001de65c	b.ne	0x1de678
00000000001de660	add	x10, x9, #0x1
00000000001de664	str	x10, [x19, #0x8]
00000000001de668	ldrb	w11, [x9, #0x1]
00000000001de66c	mov	x9, x10
00000000001de670	cmp	w11, #0xa
00000000001de674	b.eq	0x1de6ac
00000000001de678	add	x9, x9, #0x1
00000000001de67c	str	x9, [x19, #0x8]
00000000001de680	ldrb	w10, [x9], #0x1
00000000001de684	cmp	w10, #0xa
00000000001de688	b.ne	0x1de67c
00000000001de68c	sub	x9, x9, #0x1
00000000001de690	add	x9, x9, #0x1
00000000001de694	str	x9, [x19, #0x8]
00000000001de698	add	w24, w24, #0x1
00000000001de69c	cmp	x9, x8
00000000001de6a0	b.lo	0x1de64c
00000000001de6a4	b	0x1de6ac
00000000001de6a8	mov	w24, #0x0
00000000001de6ac	mov	x2, x24
00000000001de6b0	mov	x3, x0
00000000001de6b4	bl	__ZN7ChemNMR15ResourceManager16NewIncTableEntryEP12IncTableTypeii
00000000001de6b8	mov	x23, x0
00000000001de6bc	str	x25, [x19, #0x8]
00000000001de6c0	cbz	w24, 0x1de750
00000000001de6c4	mov	x25, #0x0
00000000001de6c8	mov	w8, #0x68
00000000001de6cc	umull	x26, w24, w8
00000000001de6d0	ldr	x28, [x23, #0x8]
00000000001de6d4	add	x24, x28, x25
00000000001de6d8	add	x1, x24, #0x8
00000000001de6dc	mov	x2, x19
00000000001de6e0	bl	__ZN7ChemNMR15ResourceManager9ReadXnameEPcP7Refdata
00000000001de6e4	ldrsw	x1, [x23]
00000000001de6e8	str	wzr, [sp, #0x8]
00000000001de6ec	add	x0, sp, #0x20
00000000001de6f0	add	x2, sp, #0x8
00000000001de6f4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000001de6f8	add	x27, x28, x25
00000000001de6fc	mov	x28, x27
00000000001de700	ldr	x0, [x28, #0x50]!
00000000001de704	cbz	x0, 0x1de718
00000000001de708	str	x0, [x27, #0x58]
00000000001de70c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de710	stp	xzr, xzr, [x28]
00000000001de714	str	xzr, [x28, #0x10]
00000000001de718	ldr	x8, [sp, #0x20]
00000000001de71c	str	x8, [x28]
00000000001de720	ldr	x8, [sp, #0x28]
00000000001de724	str	x8, [x27, #0x58]
00000000001de728	ldr	x8, [sp, #0x30]
00000000001de72c	str	x8, [x27, #0x60]
00000000001de730	ldr	w2, [x23]
00000000001de734	mov	x1, x24
00000000001de738	mov	x3, x19
00000000001de73c	bl	__ZN7ChemNMR15ResourceManager14ReadIncrementsEP11IncLineTypeiP7Refdata
00000000001de740	add	x25, x25, #0x68
00000000001de744	cmp	x26, x25
00000000001de748	b.ne	0x1de6d0
00000000001de74c	ldr	x25, [x19, #0x8]
00000000001de750	add	x8, x25, #0x2
00000000001de754	str	x8, [x19, #0x8]
00000000001de758	ldr	x26, [x20, #0x70]
00000000001de75c	cbz	x26, 0x1de7ec
00000000001de760	ldrb	w8, [sp, #0x57]
00000000001de764	sxtb	w28, w8
00000000001de768	cmp	w28, #0x0
00000000001de76c	ldp	x10, x9, [sp, #0x40]
00000000001de770	csel	x24, x9, x8, lt
00000000001de774	add	x8, sp, #0x40
00000000001de778	csel	x25, x10, x8, lt
00000000001de77c	ldrb	w8, [x26, #0x17]
00000000001de780	sxtb	w9, w8
00000000001de784	ldr	x10, [x26, #0x8]
00000000001de788	cmp	w9, #0x0
00000000001de78c	csel	x9, x10, x8, lt
00000000001de790	cmp	x9, x24
00000000001de794	b.ne	0x1de7e4
00000000001de798	tbnz	w8, #0x7, 0x1de7d0
00000000001de79c	cbz	x24, 0x1de868
00000000001de7a0	sub	x8, x8, #0x1
00000000001de7a4	mov	x9, x25
00000000001de7a8	mov	x10, x26
00000000001de7ac	ldrb	w11, [x10], #0x1
00000000001de7b0	ldrb	w12, [x9], #0x1
00000000001de7b4	cmp	w11, w12
00000000001de7b8	ccmp	x8, #0x0, #0x4, eq
00000000001de7bc	sub	x8, x8, #0x1
00000000001de7c0	b.ne	0x1de7ac
00000000001de7c4	cmp	w11, w12
00000000001de7c8	b.ne	0x1de7e4
00000000001de7cc	b	0x1de868
00000000001de7d0	ldr	x0, [x26]
00000000001de7d4	mov	x1, x25
00000000001de7d8	mov	x2, x24
00000000001de7dc	bl	0x575e84 ; symbol stub for: _memcmp
00000000001de7e0	cbz	w0, 0x1de868
00000000001de7e4	ldr	x26, [x26, #0x60]
00000000001de7e8	cbnz	x26, 0x1de77c
00000000001de7ec	add	x8, sp, #0x8
00000000001de7f0	add	x1, sp, #0x40
00000000001de7f4	mov	x0, x21
00000000001de7f8	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000001de7fc	add	x0, sp, #0x8
00000000001de800	mov	x1, x22
00000000001de804	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001de808	ldr	q0, [x0]
00000000001de80c	ldr	x8, [x0, #0x10]
00000000001de810	str	x8, [sp, #0x30]
00000000001de814	str	q0, [sp, #0x20]
00000000001de818	stp	xzr, xzr, [x0, #0x8]
00000000001de81c	str	xzr, [x0]
00000000001de820	add	x0, sp, #0x20
00000000001de824	bl	__Z12Report_ErrorRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001de828	ldrsb	w8, [sp, #0x37]
00000000001de82c	tbz	w8, #0x1f, 0x1de838
00000000001de830	ldr	x0, [sp, #0x20]
00000000001de834	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de838	ldrsb	w8, [sp, #0x1f]
00000000001de83c	tbz	w8, #0x1f, 0x1de848
00000000001de840	ldr	x0, [sp, #0x8]
00000000001de844	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de848	ldrb	w28, [sp, #0x57]
00000000001de84c	tbz	w28, #0x7, 0x1de858
00000000001de850	ldr	x0, [sp, #0x40]
00000000001de854	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de858	ldp	x8, x9, [x19, #0x8]
00000000001de85c	cmp	x8, x9
00000000001de860	b.lo	0x1de5c0
00000000001de864	b	0x1de874
00000000001de868	str	x23, [x26, #0x58]
00000000001de86c	tbz	w28, #0x7, 0x1de858
00000000001de870	b	0x1de850
00000000001de874	ldp	x29, x30, [sp, #0xb0]
00000000001de878	ldp	x20, x19, [sp, #0xa0]
00000000001de87c	ldp	x22, x21, [sp, #0x90]
00000000001de880	ldp	x24, x23, [sp, #0x80]
00000000001de884	ldp	x26, x25, [sp, #0x70]
00000000001de888	ldp	x28, x27, [sp, #0x60]
00000000001de88c	add	sp, sp, #0xc0
00000000001de890	ret
00000000001de894	mov	w0, #0x4
00000000001de898	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001de89c	mov	w8, #-0xf
00000000001de8a0	str	w8, [x0]
00000000001de8a4	adrp	x1, 1180 ; 0x67a000
00000000001de8a8	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001de8ac	mov	x2, #0x0
00000000001de8b0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001de8b4	b	0x1de8d8
00000000001de8b8	mov	w0, #0x4
00000000001de8bc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001de8c0	mov	w8, #-0xf
00000000001de8c4	str	w8, [x0]
00000000001de8c8	adrp	x1, 1180 ; 0x67a000
00000000001de8cc	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001de8d0	mov	x2, #0x0
00000000001de8d4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001de8d8	brk	#0x1
00000000001de8dc	mov	x19, x0
00000000001de8e0	b	0x1de8fc
00000000001de8e4	b	0x1de924
00000000001de8e8	mov	x19, x0
00000000001de8ec	ldrsb	w8, [sp, #0x37]
00000000001de8f0	tbz	w8, #0x1f, 0x1de8fc
00000000001de8f4	ldr	x0, [sp, #0x20]
00000000001de8f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de8fc	ldrsb	w8, [sp, #0x1f]
00000000001de900	tbz	w8, #0x1f, 0x1de928
00000000001de904	ldr	x0, [sp, #0x8]
00000000001de908	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de90c	b	0x1de928
00000000001de910	b	0x1de924
00000000001de914	b	0x1de924
00000000001de918	b	0x1de924
00000000001de91c	b	0x1de924
00000000001de920	b	0x1de924
00000000001de924	mov	x19, x0
00000000001de928	ldrsb	w8, [sp, #0x57]
00000000001de92c	tbz	w8, #0x1f, 0x1de938
00000000001de930	ldr	x0, [sp, #0x40]
00000000001de934	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de938	mov	x0, x19
00000000001de93c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNMR::ResourceManager::SetSolvent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager10SetSolventERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：213 行

```asm
00000000001dfd34	sub	sp, sp, #0x60
00000000001dfd38	stp	x24, x23, [sp, #0x20]
00000000001dfd3c	stp	x22, x21, [sp, #0x30]
00000000001dfd40	stp	x20, x19, [sp, #0x40]
00000000001dfd44	stp	x29, x30, [sp, #0x50]
00000000001dfd48	add	x29, sp, #0x50
00000000001dfd4c	mov	x19, x0
00000000001dfd50	ldrsb	w8, [x1, #0x17]
00000000001dfd54	tbnz	w8, #0x1f, 0x1dfd6c
00000000001dfd58	ldr	q0, [x1]
00000000001dfd5c	str	q0, [sp]
00000000001dfd60	ldr	x8, [x1, #0x10]
00000000001dfd64	str	x8, [sp, #0x10]
00000000001dfd68	b	0x1dfd7c
00000000001dfd6c	ldp	x8, x2, [x1]
00000000001dfd70	mov	x0, sp
00000000001dfd74	mov	x1, x8
00000000001dfd78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001dfd7c	ldrb	w20, [sp, #0x17]
00000000001dfd80	sxtb	w8, w20
00000000001dfd84	ldp	x9, x10, [sp]
00000000001dfd88	add	x10, x9, x10
00000000001dfd8c	mov	x11, sp
00000000001dfd90	add	x12, x11, x20
00000000001dfd94	cmp	w8, #0x0
00000000001dfd98	csel	x21, x10, x12, lt
00000000001dfd9c	csel	x22, x9, x11, lt
00000000001dfda0	cmp	x22, x21
00000000001dfda4	b.eq	0x1dfdc0
00000000001dfda8	ldrsb	w0, [x22]
00000000001dfdac	bl	0x575ae8 ; symbol stub for: ___tolower
00000000001dfdb0	strb	w0, [x22], #0x1
00000000001dfdb4	cmp	x22, x21
00000000001dfdb8	b.ne	0x1dfda8
00000000001dfdbc	ldrb	w20, [sp, #0x17]
00000000001dfdc0	tbnz	w20, #0x7, 0x1dfe04
00000000001dfdc4	cmp	w20, #0x3
00000000001dfdc8	b.eq	0x1dfefc
00000000001dfdcc	cmp	w20, #0x4
00000000001dfdd0	b.eq	0x1dfec4
00000000001dfdd4	cmp	w20, #0x5
00000000001dfdd8	b.ne	0x1dff1c
00000000001dfddc	ldr	w8, [sp]
00000000001dfde0	mov	w9, #0x6463
00000000001dfde4	movk	w9, #0x6c63, lsl #16
00000000001dfde8	eor	w8, w8, w9
00000000001dfdec	ldrb	w9, [sp, #0x4]
00000000001dfdf0	mov	w10, #0x33
00000000001dfdf4	eor	w9, w9, w10
00000000001dfdf8	orr	w8, w8, w9
00000000001dfdfc	cbnz	w8, 0x1dff1c
00000000001dfe00	b	0x1e0014
00000000001dfe04	ldr	x8, [sp, #0x8]
00000000001dfe08	cmp	x8, #0x4
00000000001dfe0c	b.eq	0x1dfe48
00000000001dfe10	cmp	x8, #0x5
00000000001dfe14	b.ne	0x1dfe94
00000000001dfe18	ldr	x9, [sp]
00000000001dfe1c	ldr	w10, [x9]
00000000001dfe20	mov	w11, #0x6463
00000000001dfe24	movk	w11, #0x6c63, lsl #16
00000000001dfe28	eor	w10, w10, w11
00000000001dfe2c	ldrb	w9, [x9, #0x4]
00000000001dfe30	mov	w11, #0x33
00000000001dfe34	eor	w9, w9, w11
00000000001dfe38	orr	w9, w10, w9
00000000001dfe3c	cbz	w9, 0x1e0010
00000000001dfe40	cmp	x8, #0x4
00000000001dfe44	b.ne	0x1dfe94
00000000001dfe48	ldr	x8, [sp]
00000000001dfe4c	ldr	w8, [x8]
00000000001dfe50	mov	w9, #0x6d64
00000000001dfe54	movk	w9, #0x6f73, lsl #16
00000000001dfe58	cmp	w8, w9
00000000001dfe5c	b.eq	0x1dff80
00000000001dfe60	ldr	x8, [sp, #0x8]
00000000001dfe64	cmp	x8, #0x4
00000000001dfe68	b.ne	0x1dfe94
00000000001dfe6c	ldr	x9, [sp]
00000000001dfe70	ldr	w9, [x9]
00000000001dfe74	mov	w10, #0x6363
00000000001dfe78	movk	w10, #0x346c, lsl #16
00000000001dfe7c	cmp	w9, w10
00000000001dfe80	b.eq	0x1e0010
00000000001dfe84	tbnz	w20, #0x7, 0x1dfe94
00000000001dfe88	cmp	w20, #0x3
00000000001dfe8c	b.eq	0x1dfefc
00000000001dfe90	b	0x1dff1c
00000000001dfe94	ldr	x21, [sp]
00000000001dfe98	cmp	x8, #0x3
00000000001dfe9c	b.ne	0x1dff24
00000000001dfea0	ldrh	w8, [x21]
00000000001dfea4	mov	w9, #0x3264
00000000001dfea8	eor	w8, w8, w9
00000000001dfeac	ldrb	w9, [x21, #0x2]
00000000001dfeb0	mov	w10, #0x6f
00000000001dfeb4	eor	w9, w9, w10
00000000001dfeb8	orr	w8, w8, w9
00000000001dfebc	cbnz	w8, 0x1dff88
00000000001dfec0	b	0x1dff80
00000000001dfec4	ldr	w8, [sp]
00000000001dfec8	mov	w9, #0x6d64
00000000001dfecc	movk	w9, #0x6f73, lsl #16
00000000001dfed0	cmp	w8, w9
00000000001dfed4	b.eq	0x1dff80
00000000001dfed8	cmp	w20, #0x3
00000000001dfedc	b.eq	0x1dfefc
00000000001dfee0	cmp	w20, #0x4
00000000001dfee4	b.ne	0x1dff1c
00000000001dfee8	mov	w9, #0x6363
00000000001dfeec	movk	w9, #0x346c, lsl #16
00000000001dfef0	cmp	w8, w9
00000000001dfef4	b.ne	0x1dff1c
00000000001dfef8	b	0x1e0010
00000000001dfefc	ldrh	w8, [sp]
00000000001dff00	mov	w9, #0x3264
00000000001dff04	eor	w8, w8, w9
00000000001dff08	ldrb	w9, [sp, #0x2]
00000000001dff0c	mov	w10, #0x6f
00000000001dff10	eor	w9, w9, w10
00000000001dff14	orr	w8, w8, w9
00000000001dff18	cbz	w8, 0x1dff80
00000000001dff1c	mov	w8, w20
00000000001dff20	mov	x21, sp
00000000001dff24	cmp	x8, #0x4
00000000001dff28	b.lt	0x1dff88
00000000001dff2c	add	x22, x21, x8
00000000001dff30	mov	w23, #0x6d64
00000000001dff34	movk	w23, #0x6f73, lsl #16
00000000001dff38	mov	x0, x21
00000000001dff3c	sub	x2, x8, #0x3
00000000001dff40	mov	w1, #0x64
00000000001dff44	bl	0x575e78 ; symbol stub for: _memchr
00000000001dff48	cbz	x0, 0x1dff88
00000000001dff4c	ldr	w8, [x0]
00000000001dff50	cmp	w8, w23
00000000001dff54	b.eq	0x1dff6c
00000000001dff58	add	x0, x0, #0x1
00000000001dff5c	sub	x8, x22, x0
00000000001dff60	cmp	x8, #0x4
00000000001dff64	b.ge	0x1dff3c
00000000001dff68	b	0x1dff88
00000000001dff6c	cmp	x0, x22
00000000001dff70	b.eq	0x1dff88
00000000001dff74	sub	x8, x0, x21
00000000001dff78	cmn	x8, #0x1
00000000001dff7c	b.eq	0x1dff88
00000000001dff80	mov	w8, #0x1
00000000001dff84	b	0x1e0014
00000000001dff88	sxtb	w8, w20
00000000001dff8c	mov	w9, w20
00000000001dff90	cmp	w8, #0x0
00000000001dff94	ldp	x10, x8, [sp]
00000000001dff98	csel	x8, x8, x9, lt
00000000001dff9c	mov	x9, sp
00000000001dffa0	csel	x20, x10, x9, lt
00000000001dffa4	cmp	x8, #0x4
00000000001dffa8	b.le	0x1e001c
00000000001dffac	add	x21, x20, x8
00000000001dffb0	mov	w22, #0x6463
00000000001dffb4	movk	w22, #0x6c63, lsl #16
00000000001dffb8	mov	w23, #0x33
00000000001dffbc	mov	x0, x20
00000000001dffc0	sub	x2, x8, #0x4
00000000001dffc4	mov	w1, #0x63
00000000001dffc8	bl	0x575e78 ; symbol stub for: _memchr
00000000001dffcc	cbz	x0, 0x1e001c
00000000001dffd0	ldr	w8, [x0]
00000000001dffd4	eor	w8, w8, w22
00000000001dffd8	ldrb	w9, [x0, #0x4]
00000000001dffdc	eor	w9, w9, w23
00000000001dffe0	orr	w8, w8, w9
00000000001dffe4	cbz	w8, 0x1dfffc
00000000001dffe8	add	x0, x0, #0x1
00000000001dffec	sub	x8, x21, x0
00000000001dfff0	cmp	x8, #0x5
00000000001dfff4	b.ge	0x1dffc0
00000000001dfff8	b	0x1e001c
00000000001dfffc	cmp	x0, x21
00000000001e0000	b.eq	0x1e001c
00000000001e0004	sub	x8, x0, x20
00000000001e0008	cmn	x8, #0x1
00000000001e000c	b.eq	0x1e001c
00000000001e0010	mov	w8, #0x0
00000000001e0014	mov	w20, #0x1
00000000001e0018	b	0x1e003c
00000000001e001c	adrp	x1, 1090 ; 0x622000
00000000001e0020	add	x1, x1, #0x8e1 ; literal pool for: "ccl4"
00000000001e0024	mov	x0, sp
00000000001e0028	mov	x2, #0x0
00000000001e002c	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findB8ue170006EPKcm
00000000001e0030	cmn	x0, #0x1
00000000001e0034	cset	w8, eq
00000000001e0038	cset	w20, ne
00000000001e003c	str	w8, [x19, #0xcc]
00000000001e0040	ldrsb	w8, [sp, #0x17]
00000000001e0044	tbz	w8, #0x1f, 0x1e0050
00000000001e0048	ldr	x0, [sp]
00000000001e004c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0050	mov	x0, x20
00000000001e0054	ldp	x29, x30, [sp, #0x50]
00000000001e0058	ldp	x20, x19, [sp, #0x40]
00000000001e005c	ldp	x22, x21, [sp, #0x30]
00000000001e0060	ldp	x24, x23, [sp, #0x20]
00000000001e0064	add	sp, sp, #0x60
00000000001e0068	ret
00000000001e006c	mov	x19, x0
00000000001e0070	ldrsb	w8, [sp, #0x17]
00000000001e0074	tbz	w8, #0x1f, 0x1e0080
00000000001e0078	ldr	x0, [sp]
00000000001e007c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0080	mov	x0, x19
00000000001e0084	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNMR::ResourceManager::ReadBonds(SubstructureType*, Refdata*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager9ReadBondsEP16SubstructureTypeP7Refdata`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：145 行

```asm
00000000001df0a4	sub	sp, sp, #0x50
00000000001df0a8	stp	x24, x23, [sp, #0x10]
00000000001df0ac	stp	x22, x21, [sp, #0x20]
00000000001df0b0	stp	x20, x19, [sp, #0x30]
00000000001df0b4	stp	x29, x30, [sp, #0x40]
00000000001df0b8	add	x29, sp, #0x40
00000000001df0bc	ldr	w23, [x1, #0x1c]
00000000001df0c0	cbz	w23, 0x1df2cc
00000000001df0c4	mov	x21, x2
00000000001df0c8	mov	x19, x1
00000000001df0cc	sxtw	x8, w23
00000000001df0d0	lsl	x22, x8, #4
00000000001df0d4	cmp	w23, #0x0
00000000001df0d8	csinv	x0, x22, xzr, ge
00000000001df0dc	bl	0x5759b0 ; symbol stub for: __Znam
00000000001df0e0	mov	x20, x0
00000000001df0e4	mov	x1, x22
00000000001df0e8	bl	0x575b84 ; symbol stub for: _bzero
00000000001df0ec	cmp	w23, #0x1
00000000001df0f0	b.lt	0x1df1a0
00000000001df0f4	mov	x22, #0x0
00000000001df0f8	ldr	x8, [x21, #0x8]
00000000001df0fc	add	x23, x20, x22, lsl #4
00000000001df100	add	x0, x8, #0x1
00000000001df104	str	x0, [x21, #0x8]
00000000001df108	add	x1, sp, #0x8
00000000001df10c	mov	w2, #0xa
00000000001df110	bl	0x576304 ; symbol stub for: _strtol
00000000001df114	sub	w8, w0, #0x1
00000000001df118	str	w8, [x23, #0x8]
00000000001df11c	ldr	x0, [sp, #0x8]
00000000001df120	str	x0, [x21, #0x8]
00000000001df124	add	x1, sp, #0x8
00000000001df128	mov	w2, #0xa
00000000001df12c	bl	0x576304 ; symbol stub for: _strtol
00000000001df130	sub	w8, w0, #0x1
00000000001df134	str	w8, [x23, #0xc]
00000000001df138	ldr	x0, [sp, #0x8]
00000000001df13c	str	x0, [x21, #0x8]
00000000001df140	add	x1, sp, #0x8
00000000001df144	mov	w2, #0xa
00000000001df148	bl	0x576304 ; symbol stub for: _strtol
00000000001df14c	str	w0, [x23]
00000000001df150	ldr	x8, [sp, #0x8]
00000000001df154	str	x8, [x21, #0x8]
00000000001df158	ldrb	w9, [x8]
00000000001df15c	cmp	w9, #0xa
00000000001df160	b.eq	0x1df18c
00000000001df164	ldr	x10, [x21, #0x10]
00000000001df168	add	x9, x8, #0x1
00000000001df16c	sub	x8, x9, #0x1
00000000001df170	cmp	x8, x10
00000000001df174	b.hs	0x1df18c
00000000001df178	str	x9, [x21, #0x8]
00000000001df17c	ldrb	w8, [x9], #0x1
00000000001df180	cmp	w8, #0xa
00000000001df184	b.ne	0x1df16c
00000000001df188	sub	x8, x9, #0x1
00000000001df18c	add	x22, x22, #0x1
00000000001df190	ldrsw	x14, [x19, #0x1c]
00000000001df194	cmp	x22, x14
00000000001df198	b.lt	0x1df0fc
00000000001df19c	b	0x1df1a4
00000000001df1a0	mov	x14, x23
00000000001df1a4	ldr	w11, [x19, #0x18]
00000000001df1a8	cmp	w11, #0x1
00000000001df1ac	b.lt	0x1df2c4
00000000001df1b0	mov	x8, #0x0
00000000001df1b4	ldr	x9, [x19, #0x28]
00000000001df1b8	mov	w10, #0x54
00000000001df1bc	fmov	d0, #1.00000000
00000000001df1c0	fmov	d1, #1.50000000
00000000001df1c4	fmov	d2, #4.50000000
00000000001df1c8	cmp	w14, #0x1
00000000001df1cc	b.lt	0x1df298
00000000001df1d0	mov	x11, #0x0
00000000001df1d4	madd	x12, x8, x10, x9
00000000001df1d8	add	x12, x12, #0x8
00000000001df1dc	movi	d3, #0000000000000000
00000000001df1e0	mov	x13, x20
00000000001df1e4	ldr	w14, [x13, #0x8]
00000000001df1e8	cmp	x8, x14
00000000001df1ec	b.eq	0x1df1fc
00000000001df1f0	ldr	w15, [x13, #0xc]
00000000001df1f4	cmp	x8, x15
00000000001df1f8	b.ne	0x1df27c
00000000001df1fc	cmn	w14, #0x1
00000000001df200	b.eq	0x1df254
00000000001df204	ldr	w15, [x13, #0xc]
00000000001df208	cmn	w15, #0x1
00000000001df20c	b.eq	0x1df254
00000000001df210	ldrsw	x16, [x12]
00000000001df214	madd	x17, x8, x10, x9
00000000001df218	cmp	x8, x14
00000000001df21c	csel	w14, w15, w14, eq
00000000001df220	add	x15, x17, x16, lsl #2
00000000001df224	str	w14, [x15, #0xc]
00000000001df228	ldr	w14, [x13]
00000000001df22c	str	w14, [x15, #0x24]
00000000001df230	ldr	w14, [x12]
00000000001df234	add	w14, w14, #0x1
00000000001df238	str	w14, [x12]
00000000001df23c	ldr	w14, [x13]
00000000001df240	cmp	w14, #0x3
00000000001df244	b.gt	0x1df26c
00000000001df248	scvtf	d4, w14
00000000001df24c	fadd	d3, d3, d4
00000000001df250	b	0x1df27c
00000000001df254	ldr	w14, [x13]
00000000001df258	cmp	w14, #0x1
00000000001df25c	b.ne	0x1df27c
00000000001df260	fadd	d3, d3, d0
00000000001df264	str	w8, [x19, #0x38]
00000000001df268	b	0x1df27c
00000000001df26c	fadd	d3, d3, d1
00000000001df270	fcmp	d3, d2
00000000001df274	b.ne	0x1df27c
00000000001df278	fmov	d3, #4.00000000
00000000001df27c	add	x11, x11, #0x1
00000000001df280	ldrsw	x14, [x19, #0x1c]
00000000001df284	add	x13, x13, #0x10
00000000001df288	cmp	x11, x14
00000000001df28c	b.lt	0x1df1e4
00000000001df290	ldr	w11, [x19, #0x18]
00000000001df294	b	0x1df29c
00000000001df298	movi	d3, #0000000000000000
00000000001df29c	fcvtzs	w12, d3
00000000001df2a0	madd	x13, x8, x10, x9
00000000001df2a4	ldr	w15, [x13, #0x4]
00000000001df2a8	sub	w12, w15, w12
00000000001df2ac	cmp	w12, #0x0
00000000001df2b0	csel	w12, w12, wzr, gt
00000000001df2b4	str	w12, [x13, #0x4]
00000000001df2b8	add	x8, x8, #0x1
00000000001df2bc	cmp	x8, w11, sxtw
00000000001df2c0	b.lt	0x1df1c8
00000000001df2c4	mov	x0, x20
00000000001df2c8	bl	0x575998 ; symbol stub for: __ZdaPv
00000000001df2cc	mov	w0, #0x0
00000000001df2d0	ldp	x29, x30, [sp, #0x40]
00000000001df2d4	ldp	x20, x19, [sp, #0x30]
00000000001df2d8	ldp	x22, x21, [sp, #0x20]
00000000001df2dc	ldp	x24, x23, [sp, #0x10]
00000000001df2e0	add	sp, sp, #0x50
00000000001df2e4	ret
```

### `ChemNMR::ResourceManager::GetSub(SubstructureType*, Refdata*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager6GetSubEP16SubstructureTypeP7Refdata`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：142 行

```asm
00000000001de19c	sub	sp, sp, #0x50
00000000001de1a0	stp	x24, x23, [sp, #0x10]
00000000001de1a4	stp	x22, x21, [sp, #0x20]
00000000001de1a8	stp	x20, x19, [sp, #0x30]
00000000001de1ac	stp	x29, x30, [sp, #0x40]
00000000001de1b0	add	x29, sp, #0x40
00000000001de1b4	mov	x19, x2
00000000001de1b8	mov	x20, x1
00000000001de1bc	ldr	x0, [x2, #0x8]
00000000001de1c0	add	x1, sp, #0x8
00000000001de1c4	mov	w2, #0xa
00000000001de1c8	bl	0x576304 ; symbol stub for: _strtol
00000000001de1cc	cbz	x0, 0x1de3a4
00000000001de1d0	str	w0, [x20, #0x18]
00000000001de1d4	ldr	x0, [sp, #0x8]
00000000001de1d8	str	x0, [x19, #0x8]
00000000001de1dc	add	x1, sp, #0x8
00000000001de1e0	mov	w2, #0xa
00000000001de1e4	bl	0x576304 ; symbol stub for: _strtol
00000000001de1e8	str	w0, [x20, #0x1c]
00000000001de1ec	ldr	x0, [sp, #0x8]
00000000001de1f0	str	x0, [x19, #0x8]
00000000001de1f4	add	x1, sp, #0x8
00000000001de1f8	mov	w2, #0xa
00000000001de1fc	bl	0x576304 ; symbol stub for: _strtol
00000000001de200	mov	x21, x0
00000000001de204	ldr	x8, [sp, #0x8]
00000000001de208	mov	w22, #0x500
00000000001de20c	adrp	x23, 1178 ; 0x678000
00000000001de210	ldr	x23, [x23, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
00000000001de214	str	x8, [x19, #0x8]
00000000001de218	ldrsb	w0, [x8]
00000000001de21c	tbnz	w0, #0x1f, 0x1de230
00000000001de220	add	x8, x23, w0, uxtw #2
00000000001de224	ldr	w8, [x8, #0x3c]
00000000001de228	and	w0, w8, w22
00000000001de22c	b	0x1de238
00000000001de230	mov	w1, #0x500
00000000001de234	bl	0x575a88 ; symbol stub for: ___maskrune
00000000001de238	ldr	x8, [x19, #0x8]
00000000001de23c	ldrsb	w10, [x8]
00000000001de240	cmp	w0, #0x0
00000000001de244	ccmp	w10, #0xa, #0x4, eq
00000000001de248	b.eq	0x1de260
00000000001de24c	and	w9, w10, #0xff
00000000001de250	cmp	w9, #0x7b
00000000001de254	b.eq	0x1de260
00000000001de258	add	x8, x8, #0x1
00000000001de25c	b	0x1de214
00000000001de260	mov	w9, #0x0
00000000001de264	mov	w0, #0x1
00000000001de268	cmp	w10, #0x72
00000000001de26c	b.gt	0x1de2b0
00000000001de270	sub	w11, w10, #0x61
00000000001de274	cmp	w11, #0x4
00000000001de278	b.hi	0x1de2d4
00000000001de27c	adrp	x9, 946 ; 0x590000
00000000001de280	add	x9, x9, #0x410
00000000001de284	adr	x10, #16
00000000001de288	ldrb	w12, [x9, x11]
00000000001de28c	add	x10, x10, x12, lsl #2
00000000001de290	br	x10
00000000001de294	ldrb	w9, [x8, #0x1]
00000000001de298	cmp	w9, #0x6c
00000000001de29c	b.eq	0x1de2e0
00000000001de2a0	cmp	w9, #0x78
00000000001de2a4	b.ne	0x1de2f0
00000000001de2a8	mov	w9, #0x6
00000000001de2ac	b	0x1de2ec
00000000001de2b0	cmp	w10, #0x73
00000000001de2b4	b.eq	0x1de2ec
00000000001de2b8	cmp	w10, #0x74
00000000001de2bc	b.eq	0x1de2cc
00000000001de2c0	cmp	w10, #0x7b
00000000001de2c4	b.eq	0x1de2ec
00000000001de2c8	b	0x1de3bc
00000000001de2cc	mov	w9, #0x4
00000000001de2d0	b	0x1de2ec
00000000001de2d4	cmp	w10, #0xa
00000000001de2d8	b.eq	0x1de2ec
00000000001de2dc	b	0x1de3bc
00000000001de2e0	mov	w9, #0x1
00000000001de2e4	b	0x1de2ec
00000000001de2e8	mov	w9, #0x3
00000000001de2ec	str	w9, [x20, #0x34]
00000000001de2f0	str	wzr, [x20, #0x20]
00000000001de2f4	mov	w9, #-0x1
00000000001de2f8	str	w9, [x20, #0x38]
00000000001de2fc	ldrb	w9, [x8]
00000000001de300	cmp	w9, #0xa
00000000001de304	b.eq	0x1de32c
00000000001de308	ldr	x9, [x19, #0x10]
00000000001de30c	add	x8, x8, #0x1
00000000001de310	sub	x10, x8, #0x1
00000000001de314	cmp	x10, x9
00000000001de318	b.hs	0x1de32c
00000000001de31c	str	x8, [x19, #0x8]
00000000001de320	ldrb	w10, [x8], #0x1
00000000001de324	cmp	w10, #0xa
00000000001de328	b.ne	0x1de310
00000000001de32c	str	xzr, [x20, #0x50]
00000000001de330	cbz	x21, 0x1de344
00000000001de334	mov	x1, x20
00000000001de338	mov	x2, x19
00000000001de33c	mov	x3, x21
00000000001de340	bl	__ZN7ChemNMR15ResourceManager9ReadCorrsEP16SubstructureTypeP7Refdatai
00000000001de344	ldrsw	x21, [x20, #0x18]
00000000001de348	mov	w8, #0x54
00000000001de34c	smull	x9, w21, w8
00000000001de350	umulh	x8, x21, x8
00000000001de354	cmp	xzr, x8
00000000001de358	csinv	x0, x9, xzr, eq
00000000001de35c	bl	0x5759b0 ; symbol stub for: __Znam
00000000001de360	cbz	w21, 0x1de390
00000000001de364	mov	w8, #0x54
00000000001de368	smull	x8, w21, w8
00000000001de36c	movi.2d	v0, #0000000000000000
00000000001de370	mov	x9, x0
00000000001de374	stp	wzr, wzr, [x9, #0x4c]
00000000001de378	stp	q0, q0, [x9]
00000000001de37c	stp	q0, q0, [x9, #0x20]
00000000001de380	stur	q0, [x9, #0x39]
00000000001de384	add	x9, x9, #0x54
00000000001de388	subs	x8, x8, #0x54
00000000001de38c	b.ne	0x1de374
00000000001de390	str	x0, [x20, #0x28]
00000000001de394	mov	x1, x20
00000000001de398	mov	x2, x19
00000000001de39c	bl	__ZN7ChemNMR15ResourceManager9ReadAtomsEP16SubstructureTypeP7Refdata
00000000001de3a0	cbz	w0, 0x1de3ac
00000000001de3a4	mov	w0, #0x1
00000000001de3a8	b	0x1de3bc
00000000001de3ac	mov	x1, x20
00000000001de3b0	mov	x2, x19
00000000001de3b4	bl	__ZN7ChemNMR15ResourceManager9ReadBondsEP16SubstructureTypeP7Refdata
00000000001de3b8	mov	w0, #0x0
00000000001de3bc	ldp	x29, x30, [sp, #0x40]
00000000001de3c0	ldp	x20, x19, [sp, #0x30]
00000000001de3c4	ldp	x22, x21, [sp, #0x20]
00000000001de3c8	ldp	x24, x23, [sp, #0x10]
00000000001de3cc	add	sp, sp, #0x50
00000000001de3d0	ret
```

### `ChemNMR::ResourceManager::IsRingAnAromat(SubstructureType*, ChemNMR::RingType*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager14IsRingAnAromatEP16SubstructureTypePNS_8RingTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
00000000001dfb6c	ldr	x8, [x2]
00000000001dfb70	ldr	w9, [x8]
00000000001dfb74	ldrsw	x10, [x2, #0x18]
00000000001dfb78	str	w9, [x8, x10, lsl #2]
00000000001dfb7c	ldr	w9, [x2, #0x18]
00000000001dfb80	cmp	w9, #0x12
00000000001dfb84	mov	w11, #0x1
00000000001dfb88	lsl	w10, w11, w9
00000000001dfb8c	mov	w12, #0x6660
00000000001dfb90	movk	w12, #0x6, lsl #16
00000000001dfb94	and	w10, w10, w12
00000000001dfb98	ccmp	w10, #0x0, #0x4, ls
00000000001dfb9c	b.eq	0x1dfc80
00000000001dfba0	mov	x10, #0x0
00000000001dfba4	ldr	x12, [x1, #0x28]
00000000001dfba8	add	x13, x12, #0x24
00000000001dfbac	mov	w14, #0x54
00000000001dfbb0	mov	w15, #0xc81
00000000001dfbb4	mov	w16, #0x2401
00000000001dfbb8	movk	w16, #0x80, lsl #16
00000000001dfbbc	ldrsw	x17, [x8, x10, lsl #2]
00000000001dfbc0	smaddl	x0, w17, w14, x12
00000000001dfbc4	ldr	w3, [x0, #0x3c]
00000000001dfbc8	sub	w4, w3, #0xc8
00000000001dfbcc	cmp	w4, #0xb
00000000001dfbd0	lsl	w4, w11, w4
00000000001dfbd4	and	w4, w4, w15
00000000001dfbd8	ccmp	w4, #0x0, #0x4, ls
00000000001dfbdc	b.eq	0x1dfc10
00000000001dfbe0	smaddl	x0, w17, w14, x12
00000000001dfbe4	ldr	w0, [x0, #0x8]
00000000001dfbe8	cmp	w0, #0x1
00000000001dfbec	b.lt	0x1dfc84
00000000001dfbf0	smaddl	x17, w17, w14, x13
00000000001dfbf4	ldr	w3, [x17]
00000000001dfbf8	cmp	w3, #0x2
00000000001dfbfc	b.eq	0x1dfc58
00000000001dfc00	add	x17, x17, #0x4
00000000001dfc04	subs	x0, x0, #0x1
00000000001dfc08	b.ne	0x1dfbf4
00000000001dfc0c	b	0x1dfc84
00000000001dfc10	cmp	w3, #0x190
00000000001dfc14	b.eq	0x1dfc48
00000000001dfc18	cmp	w3, #0x64
00000000001dfc1c	b.ne	0x1dfc84
00000000001dfc20	smaddl	x17, w17, w14, x12
00000000001dfc24	ldr	w17, [x17, #0x44]
00000000001dfc28	cmp	w17, #0x5
00000000001dfc2c	b.ne	0x1dfc84
00000000001dfc30	ldr	w17, [x0]
00000000001dfc34	cmp	w17, #0x17
00000000001dfc38	lsl	w17, w11, w17
00000000001dfc3c	and	w17, w17, w16
00000000001dfc40	ccmp	w17, #0x0, #0x4, ls
00000000001dfc44	b.eq	0x1dfc84
00000000001dfc48	add	x10, x10, #0x1
00000000001dfc4c	cmp	x10, x9
00000000001dfc50	b.ne	0x1dfbbc
00000000001dfc54	b	0x1dfd28
00000000001dfc58	ldur	w17, [x17, #-0x18]
00000000001dfc5c	mov	x0, x9
00000000001dfc60	mov	x3, x8
00000000001dfc64	ldr	w4, [x3]
00000000001dfc68	cmp	w17, w4
00000000001dfc6c	b.eq	0x1dfc48
00000000001dfc70	add	x3, x3, #0x4
00000000001dfc74	subs	x0, x0, #0x1
00000000001dfc78	b.ne	0x1dfc64
00000000001dfc7c	b	0x1dfc84
00000000001dfc80	mov	w10, #0x0
00000000001dfc84	cmp	w10, w9
00000000001dfc88	ccmp	w9, #0x0, #0x4, eq
00000000001dfc8c	b.le	0x1dfd24
00000000001dfc90	mov	x15, #0x0
00000000001dfc94	ldr	x9, [x1, #0x28]
00000000001dfc98	mov	w10, #0x54
00000000001dfc9c	mov	w11, #0x190
00000000001dfca0	mov	w12, #0x4
00000000001dfca4	ldrsw	x14, [x8, x15, lsl #2]
00000000001dfca8	smaddl	x16, w14, w10, x9
00000000001dfcac	str	w11, [x16, #0x3c]
00000000001dfcb0	add	x13, x15, #0x1
00000000001dfcb4	ldr	w17, [x8, x13, lsl #2]
00000000001dfcb8	mov	w0, #0x3
00000000001dfcbc	ldr	w1, [x16, x0, lsl #2]
00000000001dfcc0	add	x0, x0, #0x1
00000000001dfcc4	cmp	w1, w17
00000000001dfcc8	b.ne	0x1dfcbc
00000000001dfccc	sub	w16, w0, #0x4
00000000001dfcd0	smaddl	x17, w14, w10, x9
00000000001dfcd4	add	x16, x17, w16, uxtw #2
00000000001dfcd8	str	w12, [x16, #0x24]
00000000001dfcdc	cbnz	x15, 0x1dfce4
00000000001dfce0	ldr	w15, [x2, #0x18]
00000000001dfce4	sub	w15, w15, #0x1
00000000001dfce8	ldr	w15, [x8, w15, sxtw #2]
00000000001dfcec	smaddl	x16, w14, w10, x9
00000000001dfcf0	mov	w17, #0x3
00000000001dfcf4	ldr	w0, [x16, x17, lsl #2]
00000000001dfcf8	add	x17, x17, #0x1
00000000001dfcfc	cmp	w0, w15
00000000001dfd00	b.ne	0x1dfcf4
00000000001dfd04	sub	w15, w17, #0x4
00000000001dfd08	smaddl	x14, w14, w10, x9
00000000001dfd0c	add	x14, x14, w15, uxtw #2
00000000001dfd10	str	w12, [x14, #0x24]
00000000001dfd14	ldrsw	x14, [x2, #0x18]
00000000001dfd18	mov	x15, x13
00000000001dfd1c	cmp	x13, x14
00000000001dfd20	b.lt	0x1dfca4
00000000001dfd24	ret
00000000001dfd28	cmp	w9, #0x1
00000000001dfd2c	b.ge	0x1dfc90
00000000001dfd30	b	0x1dfd24
```

### `ChemNMR::ResourceManager::SGetSolventTypes()`

- **符号原名**：`__ZN7ChemNMR15ResourceManager16SGetSolventTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
00000000001dc9fc	sub	sp, sp, #0xa0
00000000001dca00	stp	x28, x27, [sp, #0x40]
00000000001dca04	stp	x26, x25, [sp, #0x50]
00000000001dca08	stp	x24, x23, [sp, #0x60]
00000000001dca0c	stp	x22, x21, [sp, #0x70]
00000000001dca10	stp	x20, x19, [sp, #0x80]
00000000001dca14	stp	x29, x30, [sp, #0x90]
00000000001dca18	add	x29, sp, #0x90
00000000001dca1c	mov	x19, x8
00000000001dca20	mov	x8, #0x0
00000000001dca24	mov	x21, #-0x5555555555555556
00000000001dca28	movk	x21, #0xaaa, lsl #48
00000000001dca2c	stp	xzr, xzr, [x19]
00000000001dca30	mov	x20, x19
00000000001dca34	str	xzr, [x20, #0x10]!
00000000001dca38	mov	w9, #0x1
00000000001dca3c	adrp	x22, 1263 ; 0x6cb000
00000000001dca40	add	x22, x22, #0x310
00000000001dca44	mov	x23, #-0x5555555555555556
00000000001dca48	movk	x23, #0xaaab
00000000001dca4c	mov	x24, #0x5555555555555555
00000000001dca50	movk	x24, #0x555, lsl #48
00000000001dca54	mov	w25, #0x18
00000000001dca58	mov	x26, x9
00000000001dca5c	ldr	x1, [x22, x8, lsl #3]
00000000001dca60	mov	x0, sp
00000000001dca64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001dca68	ldp	x9, x8, [x19, #0x8]
00000000001dca6c	cmp	x9, x8
00000000001dca70	b.hs	0x1dca90
00000000001dca74	ldr	q0, [sp]
00000000001dca78	ldr	x8, [sp, #0x10]
00000000001dca7c	str	x8, [x9, #0x10]
00000000001dca80	str	q0, [x9]
00000000001dca84	add	x8, x9, #0x18
00000000001dca88	str	x8, [x19, #0x8]
00000000001dca8c	b	0x1dcb34
00000000001dca90	ldr	x10, [x19]
00000000001dca94	sub	x9, x9, x10
00000000001dca98	asr	x9, x9, #3
00000000001dca9c	mul	x27, x9, x23
00000000001dcaa0	add	x9, x27, #0x1
00000000001dcaa4	cmp	x9, x21
00000000001dcaa8	b.hi	0x1dcb60
00000000001dcaac	sub	x8, x8, x10
00000000001dcab0	asr	x8, x8, #3
00000000001dcab4	mul	x8, x8, x23
00000000001dcab8	lsl	x10, x8, #1
00000000001dcabc	cmp	x10, x9
00000000001dcac0	csel	x9, x10, x9, hi
00000000001dcac4	cmp	x8, x24
00000000001dcac8	csel	x1, x9, x21, lo
00000000001dcacc	str	x20, [sp, #0x38]
00000000001dcad0	cbz	x1, 0x1dcae0
00000000001dcad4	mov	x0, x20
00000000001dcad8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000001dcadc	b	0x1dcae4
00000000001dcae0	mov	x0, #0x0
00000000001dcae4	madd	x8, x27, x25, x0
00000000001dcae8	stp	x0, x8, [sp, #0x18]
00000000001dcaec	madd	x9, x1, x25, x0
00000000001dcaf0	str	x9, [sp, #0x30]
00000000001dcaf4	ldr	q0, [sp]
00000000001dcaf8	ldr	x9, [sp, #0x10]
00000000001dcafc	str	x9, [x8, #0x10]
00000000001dcb00	str	q0, [x8], #0x18
00000000001dcb04	stp	xzr, xzr, [sp, #0x8]
00000000001dcb08	str	xzr, [sp]
00000000001dcb0c	str	x8, [sp, #0x28]
00000000001dcb10	add	x1, sp, #0x18
00000000001dcb14	mov	x0, x19
00000000001dcb18	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000001dcb1c	add	x0, sp, #0x18
00000000001dcb20	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000001dcb24	ldrsb	w8, [sp, #0x17]
00000000001dcb28	tbz	w8, #0x1f, 0x1dcb34
00000000001dcb2c	ldr	x0, [sp]
00000000001dcb30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcb34	mov	w9, #0x0
00000000001dcb38	mov	w8, #0x1
00000000001dcb3c	tbnz	w26, #0x0, 0x1dca58
00000000001dcb40	ldp	x29, x30, [sp, #0x90]
00000000001dcb44	ldp	x20, x19, [sp, #0x80]
00000000001dcb48	ldp	x22, x21, [sp, #0x70]
00000000001dcb4c	ldp	x24, x23, [sp, #0x60]
00000000001dcb50	ldp	x26, x25, [sp, #0x50]
00000000001dcb54	ldp	x28, x27, [sp, #0x40]
00000000001dcb58	add	sp, sp, #0xa0
00000000001dcb5c	ret
00000000001dcb60	mov	x0, x19
00000000001dcb64	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000001dcb68	brk	#0x1
00000000001dcb6c	b	0x1dcb80
00000000001dcb70	mov	x20, x0
00000000001dcb74	add	x0, sp, #0x18
00000000001dcb78	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000001dcb7c	b	0x1dcb84
00000000001dcb80	mov	x20, x0
00000000001dcb84	ldrsb	w8, [sp, #0x17]
00000000001dcb88	tbz	w8, #0x1f, 0x1dcb9c
00000000001dcb8c	ldr	x0, [sp]
00000000001dcb90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcb94	b	0x1dcb9c
00000000001dcb98	mov	x20, x0
00000000001dcb9c	str	x19, [sp]
00000000001dcba0	mov	x0, sp
00000000001dcba4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000001dcba8	mov	x0, x20
00000000001dcbac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNMR::ResourceManager::Load_CouplingData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager17Load_CouplingDataERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
00000000001dde78	sub	sp, sp, #0x50
00000000001dde7c	stp	x22, x21, [sp, #0x20]
00000000001dde80	stp	x20, x19, [sp, #0x30]
00000000001dde84	stp	x29, x30, [sp, #0x40]
00000000001dde88	add	x29, sp, #0x40
00000000001dde8c	str	xzr, [x0, #0x60]
00000000001dde90	cmp	w2, #0x7
00000000001dde94	b.eq	0x1ddf98
00000000001dde98	mov	x19, x0
00000000001dde9c	ldrsb	w8, [x1, #0x17]
00000000001ddea0	tbnz	w8, #0x1f, 0x1ddeb8
00000000001ddea4	ldr	q0, [x1]
00000000001ddea8	str	q0, [sp]
00000000001ddeac	ldr	x8, [x1, #0x10]
00000000001ddeb0	str	x8, [sp, #0x10]
00000000001ddeb4	b	0x1ddec8
00000000001ddeb8	ldp	x8, x2, [x1]
00000000001ddebc	mov	x0, sp
00000000001ddec0	mov	x1, x8
00000000001ddec4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001ddec8	adrp	x1, 1093 ; 0x622000
00000000001ddecc	add	x1, x1, #0x7da ; literal pool for: "couplkey.h1"
00000000001dded0	mov	x20, sp
00000000001dded4	mov	x0, sp
00000000001dded8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ddedc	ldrsb	w8, [sp, #0x17]
00000000001ddee0	ldr	x9, [sp]
00000000001ddee4	cmp	w8, #0x0
00000000001ddee8	csel	x0, x9, x20, lt
00000000001ddeec	adrp	x1, 1093 ; 0x622000
00000000001ddef0	add	x1, x1, #0x740 ; literal pool for: "rb"
00000000001ddef4	bl	0x575d10 ; symbol stub for: _fopen
00000000001ddef8	mov	x20, x0
00000000001ddefc	cbz	x0, 0x1ddfd0
00000000001ddf00	mov	x0, x20
00000000001ddf04	mov	x1, #0x0
00000000001ddf08	mov	w2, #0x2
00000000001ddf0c	bl	0x575d70 ; symbol stub for: _fseek
00000000001ddf10	cbnz	w0, 0x1ddfac
00000000001ddf14	mov	x0, x20
00000000001ddf18	bl	0x575d94 ; symbol stub for: _ftell
00000000001ddf1c	cmn	x0, #0x1
00000000001ddf20	b.eq	0x1ddfac
00000000001ddf24	mov	x21, x0
00000000001ddf28	add	x0, x0, #0x1
00000000001ddf2c	bl	0x5759b0 ; symbol stub for: __Znam
00000000001ddf30	str	x0, [x19, #0x58]
00000000001ddf34	mov	x0, x20
00000000001ddf38	mov	x1, #0x0
00000000001ddf3c	mov	w2, #0x0
00000000001ddf40	bl	0x575d70 ; symbol stub for: _fseek
00000000001ddf44	ldr	x0, [x19, #0x58]
00000000001ddf48	mov	w1, #0x1
00000000001ddf4c	mov	x2, x21
00000000001ddf50	mov	x3, x20
00000000001ddf54	bl	0x575d40 ; symbol stub for: _fread
00000000001ddf58	cbz	x0, 0x1ddfac
00000000001ddf5c	mov	x21, x0
00000000001ddf60	ldr	x8, [x19, #0x58]
00000000001ddf64	strb	wzr, [x8, x0]
00000000001ddf68	str	x0, [x19, #0x60]
00000000001ddf6c	mov	x0, x20
00000000001ddf70	bl	0x575cbc ; symbol stub for: _fclose
00000000001ddf74	ldr	x0, [x19, #0x58]
00000000001ddf78	adrp	x2, 1093 ; 0x622000
00000000001ddf7c	add	x2, x2, #0x7da ; literal pool for: "couplkey.h1"
00000000001ddf80	mov	x1, x21
00000000001ddf84	bl	__Z12translateRC4PcmPKc
00000000001ddf88	ldrsb	w8, [sp, #0x17]
00000000001ddf8c	tbz	w8, #0x1f, 0x1ddf98
00000000001ddf90	ldr	x0, [sp]
00000000001ddf94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ddf98	ldp	x29, x30, [sp, #0x40]
00000000001ddf9c	ldp	x20, x19, [sp, #0x30]
00000000001ddfa0	ldp	x22, x21, [sp, #0x20]
00000000001ddfa4	add	sp, sp, #0x50
00000000001ddfa8	ret
00000000001ddfac	mov	w0, #0x4
00000000001ddfb0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001ddfb4	mov	w8, #-0x35
00000000001ddfb8	str	w8, [x0]
00000000001ddfbc	adrp	x1, 1181 ; 0x67a000
00000000001ddfc0	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001ddfc4	mov	x2, #0x0
00000000001ddfc8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001ddfcc	b	0x1ddff0
00000000001ddfd0	mov	w0, #0x4
00000000001ddfd4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001ddfd8	mov	w8, #-0x35
00000000001ddfdc	str	w8, [x0]
00000000001ddfe0	adrp	x1, 1181 ; 0x67a000
00000000001ddfe4	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001ddfe8	mov	x2, #0x0
00000000001ddfec	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001ddff0	brk	#0x1
00000000001ddff4	b	0x1ddff8
00000000001ddff8	mov	x19, x0
00000000001ddffc	ldrsb	w8, [sp, #0x17]
00000000001de000	tbz	w8, #0x1f, 0x1de00c
00000000001de004	ldr	x0, [sp]
00000000001de008	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de00c	mov	x0, x19
00000000001de010	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNMR::Results::CreateSproutedAtoms(ExchangeType*, int)`

- **符号原名**：`__ZN7ChemNMR7Results19CreateSproutedAtomsEP12ExchangeTypei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
000000000043b6f4	stp	d11, d10, [sp, #-0x80]!
000000000043b6f8	stp	d9, d8, [sp, #0x10]
000000000043b6fc	stp	x28, x27, [sp, #0x20]
000000000043b700	stp	x26, x25, [sp, #0x30]
000000000043b704	stp	x24, x23, [sp, #0x40]
000000000043b708	stp	x22, x21, [sp, #0x50]
000000000043b70c	stp	x20, x19, [sp, #0x60]
000000000043b710	stp	x29, x30, [sp, #0x70]
000000000043b714	add	x29, sp, #0x70
000000000043b718	ldp	x8, x9, [x1, #0x28]
000000000043b71c	sub	x9, x9, x8
000000000043b720	lsr	x9, x9, #3
000000000043b724	cmp	w9, w2
000000000043b728	b.le	0x43b83c
000000000043b72c	mov	x19, x1
000000000043b730	mov	x20, x0
000000000043b734	add	x21, x0, #0x20
000000000043b738	add	x22, x0, #0x30
000000000043b73c	sxtw	x23, w2
000000000043b740	mov	x24, #0x7fffffffffffffe0
000000000043b744	mov	x25, #0x7ffffffffffffff
000000000043b748	ldr	x9, [x8, x23, lsl #3]
000000000043b74c	ldr	w26, [x9]
000000000043b750	ldr	x10, [x9, #0x40]
000000000043b754	ldrsw	x10, [x10]
000000000043b758	ldr	x8, [x8, x10, lsl #3]
000000000043b75c	ldr	w27, [x8]
000000000043b760	ldp	d10, d9, [x9, #0x20]
000000000043b764	ldr	d8, [x9, #0x30]
000000000043b768	ldp	x8, x9, [x20, #0x28]
000000000043b76c	cmp	x8, x9
000000000043b770	b.eq	0x43b78c
000000000043b774	stp	w27, w26, [x8]
000000000043b778	stp	d10, d9, [x8, #0x8]
000000000043b77c	str	d8, [x8, #0x18]
000000000043b780	add	x8, x8, #0x20
000000000043b784	str	x8, [x20, #0x28]
000000000043b788	b	0x43b824
000000000043b78c	ldr	x9, [x21]
000000000043b790	sub	x8, x8, x9
000000000043b794	asr	x28, x8, #5
000000000043b798	add	x9, x28, #0x1
000000000043b79c	lsr	x10, x9, #59
000000000043b7a0	cbnz	x10, 0x43b860
000000000043b7a4	asr	x10, x8, #4
000000000043b7a8	cmp	x10, x9
000000000043b7ac	csel	x9, x10, x9, hi
000000000043b7b0	cmp	x8, x24
000000000043b7b4	csel	x1, x9, x25, lo
000000000043b7b8	cbz	x1, 0x43b7c8
000000000043b7bc	mov	x0, x22
000000000043b7c0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN7ChemNMR12SproutedAtomEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000043b7c4	b	0x43b7cc
000000000043b7c8	mov	x0, #0x0
000000000043b7cc	add	x9, x0, x28, lsl #5
000000000043b7d0	stp	w27, w26, [x9]
000000000043b7d4	stp	d10, d9, [x9, #0x8]
000000000043b7d8	str	d8, [x9, #0x18]
000000000043b7dc	ldp	x10, x8, [x20, #0x20]
000000000043b7e0	mov	x11, x9
000000000043b7e4	cmp	x8, x10
000000000043b7e8	b.eq	0x43b808
000000000043b7ec	ldp	q0, q1, [x8, #-0x20]
000000000043b7f0	sub	x12, x8, #0x20
000000000043b7f4	stp	q0, q1, [x11, #-0x20]!
000000000043b7f8	mov	x8, x12
000000000043b7fc	cmp	x12, x10
000000000043b800	b.ne	0x43b7ec
000000000043b804	ldr	x8, [x21]
000000000043b808	add	x10, x0, x1, lsl #5
000000000043b80c	add	x9, x9, #0x20
000000000043b810	stp	x11, x9, [x20, #0x20]
000000000043b814	str	x10, [x20, #0x30]
000000000043b818	cbz	x8, 0x43b824
000000000043b81c	mov	x0, x8
000000000043b820	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043b824	add	x23, x23, #0x1
000000000043b828	ldp	x8, x9, [x19, #0x28]
000000000043b82c	sub	x9, x9, x8
000000000043b830	lsr	x9, x9, #3
000000000043b834	cmp	x23, w9, sxtw
000000000043b838	b.lt	0x43b748
000000000043b83c	ldp	x29, x30, [sp, #0x70]
000000000043b840	ldp	x20, x19, [sp, #0x60]
000000000043b844	ldp	x22, x21, [sp, #0x50]
000000000043b848	ldp	x24, x23, [sp, #0x40]
000000000043b84c	ldp	x26, x25, [sp, #0x30]
000000000043b850	ldp	x28, x27, [sp, #0x20]
000000000043b854	ldp	d9, d8, [sp, #0x10]
000000000043b858	ldp	d11, d10, [sp], #0x80
000000000043b85c	ret
000000000043b860	mov	x0, x21
000000000043b864	bl	__ZNKSt3__16vectorIN7ChemNMR12SproutedAtomENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `ChemNMR::ResourceManager::ReadXname(char*, Refdata*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager9ReadXnameEPcP7Refdata`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000001df870	sub	sp, sp, #0x60
00000000001df874	stp	x20, x19, [sp, #0x40]
00000000001df878	stp	x29, x30, [sp, #0x50]
00000000001df87c	add	x29, sp, #0x50
00000000001df880	mov	x20, x1
00000000001df884	ldr	x8, [x2, #0x8]
00000000001df888	ldrb	w9, [x8]
00000000001df88c	cmp	w9, #0x9
00000000001df890	b.eq	0x1df960
00000000001df894	cmp	w9, #0x2a
00000000001df898	b.eq	0x1df974
00000000001df89c	mov	x19, x2
00000000001df8a0	mov	x8, #0x0
00000000001df8a4	cmp	w9, #0x20
00000000001df8a8	b.eq	0x1df8d4
00000000001df8ac	cmp	x8, #0x45
00000000001df8b0	b.hi	0x1df8d4
00000000001df8b4	strb	w9, [x20, x8]
00000000001df8b8	ldr	x9, [x19, #0x8]
00000000001df8bc	add	x10, x9, #0x1
00000000001df8c0	str	x10, [x19, #0x8]
00000000001df8c4	add	x8, x8, #0x1
00000000001df8c8	ldrb	w9, [x9, #0x1]
00000000001df8cc	cmp	w9, #0x9
00000000001df8d0	b.ne	0x1df8a4
00000000001df8d4	strb	wzr, [x20, w8, uxtw]
00000000001df8d8	cmp	w8, #0x46
00000000001df8dc	b.lo	0x1df964
00000000001df8e0	adrp	x1, 1091 ; 0x622000
00000000001df8e4	add	x1, x1, #0x8ad ; literal pool for: "Substituent name has been truncated to: "
00000000001df8e8	add	x0, sp, #0x8
00000000001df8ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001df8f0	add	x0, sp, #0x8
00000000001df8f4	mov	x1, x20
00000000001df8f8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001df8fc	ldr	q0, [x0]
00000000001df900	ldr	x8, [x0, #0x10]
00000000001df904	str	x8, [sp, #0x30]
00000000001df908	str	q0, [sp, #0x20]
00000000001df90c	stp	xzr, xzr, [x0, #0x8]
00000000001df910	str	xzr, [x0]
00000000001df914	add	x0, sp, #0x20
00000000001df918	bl	__Z12Report_ErrorRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001df91c	ldrsb	w8, [sp, #0x37]
00000000001df920	tbz	w8, #0x1f, 0x1df92c
00000000001df924	ldr	x0, [sp, #0x20]
00000000001df928	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df92c	ldrsb	w8, [sp, #0x1f]
00000000001df930	tbz	w8, #0x1f, 0x1df93c
00000000001df934	ldr	x0, [sp, #0x8]
00000000001df938	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df93c	ldr	x8, [x19, #0x8]
00000000001df940	add	x8, x8, #0x1
00000000001df944	ldurb	w9, [x8, #-0x1]
00000000001df948	cmp	w9, #0x9
00000000001df94c	b.eq	0x1df964
00000000001df950	cmp	w9, #0x20
00000000001df954	b.eq	0x1df964
00000000001df958	str	x8, [x19, #0x8]
00000000001df95c	b	0x1df940
00000000001df960	strb	wzr, [x20]
00000000001df964	ldp	x29, x30, [sp, #0x50]
00000000001df968	ldp	x20, x19, [sp, #0x40]
00000000001df96c	add	sp, sp, #0x60
00000000001df970	ret
00000000001df974	mov	w0, #0x4
00000000001df978	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001df97c	mov	w8, #-0xf
00000000001df980	str	w8, [x0]
00000000001df984	adrp	x1, 1179 ; 0x67a000
00000000001df988	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001df98c	mov	x2, #0x0
00000000001df990	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001df994	mov	x19, x0
00000000001df998	ldrsb	w8, [sp, #0x37]
00000000001df99c	tbz	w8, #0x1f, 0x1df9b0
00000000001df9a0	ldr	x0, [sp, #0x20]
00000000001df9a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df9a8	b	0x1df9b0
00000000001df9ac	mov	x19, x0
00000000001df9b0	ldrsb	w8, [sp, #0x1f]
00000000001df9b4	tbz	w8, #0x1f, 0x1df9c0
00000000001df9b8	ldr	x0, [sp, #0x8]
00000000001df9bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001df9c0	mov	x0, x19
00000000001df9c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNMR::ResourceManager::DeleteSub(SubstructureType*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager9DeleteSubEP16SubstructureType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000001dcbb0	stp	x24, x23, [sp, #-0x40]!
00000000001dcbb4	stp	x22, x21, [sp, #0x10]
00000000001dcbb8	stp	x20, x19, [sp, #0x20]
00000000001dcbbc	stp	x29, x30, [sp, #0x30]
00000000001dcbc0	add	x29, sp, #0x30
00000000001dcbc4	cbz	x1, 0x1dccc4
00000000001dcbc8	mov	x19, x1
00000000001dcbcc	mov	w21, #0x68
00000000001dcbd0	ldr	x22, [x19, #0x60]
00000000001dcbd4	ldr	x0, [x19, #0x28]
00000000001dcbd8	cbz	x0, 0x1dcbe0
00000000001dcbdc	bl	0x575998 ; symbol stub for: __ZdaPv
00000000001dcbe0	ldr	x20, [x19, #0x50]
00000000001dcbe4	cbz	x20, 0x1dcc0c
00000000001dcbe8	ldr	x23, [x20, #0x18]
00000000001dcbec	ldrsb	w8, [x20, #0x17]
00000000001dcbf0	tbz	w8, #0x1f, 0x1dcbfc
00000000001dcbf4	ldr	x0, [x20]
00000000001dcbf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcbfc	mov	x0, x20
00000000001dcc00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcc04	mov	x20, x23
00000000001dcc08	cbnz	x23, 0x1dcbe8
00000000001dcc0c	ldr	x0, [x19, #0x58]
00000000001dcc10	cbz	x0, 0x1dcca4
00000000001dcc14	ldr	x23, [x0, #0x8]
00000000001dcc18	cbz	x23, 0x1dcca0
00000000001dcc1c	ldr	w8, [x0, #0x4]
00000000001dcc20	cmp	w8, #0x1
00000000001dcc24	b.lt	0x1dcc64
00000000001dcc28	mov	x20, #0x0
00000000001dcc2c	mov	x23, #0x0
00000000001dcc30	ldr	x8, [x0, #0x8]
00000000001dcc34	ldr	x8, [x8, x20]
00000000001dcc38	cbz	x8, 0x1dcc48
00000000001dcc3c	mov	x0, x8
00000000001dcc40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcc44	ldr	x0, [x19, #0x58]
00000000001dcc48	add	x23, x23, #0x1
00000000001dcc4c	ldrsw	x8, [x0, #0x4]
00000000001dcc50	add	x20, x20, #0x68
00000000001dcc54	cmp	x23, x8
00000000001dcc58	b.lt	0x1dcc30
00000000001dcc5c	ldr	x23, [x0, #0x8]
00000000001dcc60	cbz	x23, 0x1dcca0
00000000001dcc64	sub	x20, x23, #0x10
00000000001dcc68	ldur	x8, [x23, #-0x8]
00000000001dcc6c	cbz	x8, 0x1dcc90
00000000001dcc70	mul	x24, x8, x21
00000000001dcc74	add	x8, x23, x24
00000000001dcc78	ldur	x0, [x8, #-0x18]
00000000001dcc7c	cbz	x0, 0x1dcc88
00000000001dcc80	stur	x0, [x8, #-0x10]
00000000001dcc84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcc88	subs	x24, x24, #0x68
00000000001dcc8c	b.ne	0x1dcc74
00000000001dcc90	mov	x0, x20
00000000001dcc94	bl	0x575998 ; symbol stub for: __ZdaPv
00000000001dcc98	ldr	x0, [x19, #0x58]
00000000001dcc9c	cbz	x0, 0x1dcca4
00000000001dcca0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dcca4	ldrsb	w8, [x19, #0x17]
00000000001dcca8	tbz	w8, #0x1f, 0x1dccb4
00000000001dccac	ldr	x0, [x19]
00000000001dccb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dccb4	mov	x0, x19
00000000001dccb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dccbc	mov	x19, x22
00000000001dccc0	cbnz	x22, 0x1dcbd0
00000000001dccc4	ldp	x29, x30, [sp, #0x30]
00000000001dccc8	ldp	x20, x19, [sp, #0x20]
00000000001dcccc	ldp	x22, x21, [sp, #0x10]
00000000001dccd0	ldp	x24, x23, [sp], #0x40
00000000001dccd4	ret
```

### `ChemNMR::ResourceManager::ReadIncrements(IncLineType*, int, Refdata*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager14ReadIncrementsEP11IncLineTypeiP7Refdata`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001df9c8	sub	sp, sp, #0x50
00000000001df9cc	stp	x24, x23, [sp, #0x10]
00000000001df9d0	stp	x22, x21, [sp, #0x20]
00000000001df9d4	stp	x20, x19, [sp, #0x30]
00000000001df9d8	stp	x29, x30, [sp, #0x40]
00000000001df9dc	add	x29, sp, #0x40
00000000001df9e0	mov	x19, x3
00000000001df9e4	cmp	w2, #0x0
00000000001df9e8	b.le	0x1dfa78
00000000001df9ec	mov	x20, x1
00000000001df9f0	mov	x21, #0x0
00000000001df9f4	mov	w22, w2
00000000001df9f8	ldr	x0, [x19, #0x8]
00000000001df9fc	mov	w23, #0x1388
00000000001dfa00	ldrb	w8, [x0]
00000000001dfa04	cmp	w8, #0x9
00000000001dfa08	b.eq	0x1dfa14
00000000001dfa0c	cmp	w8, #0x20
00000000001dfa10	b.ne	0x1dfa20
00000000001dfa14	add	x0, x0, #0x1
00000000001dfa18	str	x0, [x19, #0x8]
00000000001dfa1c	b	0x1dfa00
00000000001dfa20	cmp	w8, #0x5f
00000000001dfa24	b.ne	0x1dfa38
00000000001dfa28	ldr	x8, [x20, #0x50]
00000000001dfa2c	str	w23, [x8, x21, lsl #2]
00000000001dfa30	add	x0, x0, #0x1
00000000001dfa34	b	0x1dfa64
00000000001dfa38	add	x1, sp, #0x8
00000000001dfa3c	mov	w2, #0xa
00000000001dfa40	bl	0x576304 ; symbol stub for: _strtol
00000000001dfa44	mov	x8, x0
00000000001dfa48	ldr	x0, [sp, #0x8]
00000000001dfa4c	cbnz	x8, 0x1dfa5c
00000000001dfa50	ldurb	w9, [x0, #-0x1]
00000000001dfa54	cmp	w9, #0x30
00000000001dfa58	b.ne	0x1dfac0
00000000001dfa5c	ldr	x9, [x20, #0x50]
00000000001dfa60	str	w8, [x9, x21, lsl #2]
00000000001dfa64	str	x0, [x19, #0x8]
00000000001dfa68	add	x21, x21, #0x1
00000000001dfa6c	cmp	x21, x22
00000000001dfa70	b.ne	0x1dfa00
00000000001dfa74	b	0x1dfa7c
00000000001dfa78	ldr	x0, [x19, #0x8]
00000000001dfa7c	ldrb	w8, [x0]
00000000001dfa80	cmp	w8, #0xa
00000000001dfa84	b.eq	0x1dfaa0
00000000001dfa88	add	x8, x0, #0x1
00000000001dfa8c	str	x8, [x19, #0x8]
00000000001dfa90	ldrb	w9, [x8], #0x1
00000000001dfa94	cmp	w9, #0xa
00000000001dfa98	b.ne	0x1dfa8c
00000000001dfa9c	sub	x0, x8, #0x1
00000000001dfaa0	add	x8, x0, #0x1
00000000001dfaa4	str	x8, [x19, #0x8]
00000000001dfaa8	ldp	x29, x30, [sp, #0x40]
00000000001dfaac	ldp	x20, x19, [sp, #0x30]
00000000001dfab0	ldp	x22, x21, [sp, #0x20]
00000000001dfab4	ldp	x24, x23, [sp, #0x10]
00000000001dfab8	add	sp, sp, #0x50
00000000001dfabc	ret
00000000001dfac0	mov	w0, #0x4
00000000001dfac4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001dfac8	mov	w8, #-0xf
00000000001dfacc	str	w8, [x0]
00000000001dfad0	adrp	x1, 1179 ; 0x67a000
00000000001dfad4	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001dfad8	mov	x2, #0x0
00000000001dfadc	bl	0x575a58 ; symbol stub for: ___cxa_throw
```

### `ChemNMR::ResourceManager::ReadCorrs(SubstructureType*, Refdata*, int)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager9ReadCorrsEP16SubstructureTypeP7Refdatai`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
00000000001deb44	stp	x26, x25, [sp, #-0x50]!
00000000001deb48	stp	x24, x23, [sp, #0x10]
00000000001deb4c	stp	x22, x21, [sp, #0x20]
00000000001deb50	stp	x20, x19, [sp, #0x30]
00000000001deb54	stp	x29, x30, [sp, #0x40]
00000000001deb58	add	x29, sp, #0x40
00000000001deb5c	cmp	w3, #0x1
00000000001deb60	b.lt	0x1dec34
00000000001deb64	mov	x19, x3
00000000001deb68	mov	x20, x2
00000000001deb6c	mov	x21, #0x0
00000000001deb70	mov	w22, #0x0
00000000001deb74	add	x23, x1, #0x50
00000000001deb78	ldr	x24, [x2, #0x8]
00000000001deb7c	mov	x26, x21
00000000001deb80	add	x25, x24, #0x1
00000000001deb84	str	x25, [x20, #0x8]
00000000001deb88	mov	w0, #0x20
00000000001deb8c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001deb90	mov	x21, x0
00000000001deb94	movi.2d	v0, #0000000000000000
00000000001deb98	stp	q0, q0, [x0]
00000000001deb9c	add	x8, x26, #0x18
00000000001deba0	cmp	x26, #0x0
00000000001deba4	csel	x8, x23, x8, eq
00000000001deba8	str	x0, [x8]
00000000001debac	ldrb	w8, [x24, #0x1]
00000000001debb0	cmp	w8, #0x21
00000000001debb4	b.ne	0x1debc0
00000000001debb8	add	x24, x24, #0x2
00000000001debbc	b	0x1debc8
00000000001debc0	mov	x24, x25
00000000001debc4	b	0x1debcc
00000000001debc8	str	x24, [x20, #0x8]
00000000001debcc	ldrb	w8, [x24]
00000000001debd0	cmp	w8, #0xa
00000000001debd4	b.eq	0x1dec08
00000000001debd8	cmp	w8, #0x7b
00000000001debdc	b.ne	0x1dec18
00000000001debe0	ldr	x9, [x20, #0x10]
00000000001debe4	add	x8, x24, #0x1
00000000001debe8	sub	x24, x8, #0x1
00000000001debec	cmp	x24, x9
00000000001debf0	b.hs	0x1dec08
00000000001debf4	str	x8, [x20, #0x8]
00000000001debf8	ldrb	w10, [x8], #0x1
00000000001debfc	cmp	w10, #0xa
00000000001dec00	b.ne	0x1debe8
00000000001dec04	sub	x24, x8, #0x1
00000000001dec08	add	w22, w22, #0x1
00000000001dec0c	cmp	w22, w19
00000000001dec10	b.ne	0x1deb7c
00000000001dec14	b	0x1dec34
00000000001dec18	sxtb	w2, w8
00000000001dec1c	mov	x0, x21
00000000001dec20	mov	w1, #0x1
00000000001dec24	bl	0x5754a0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
00000000001dec28	ldr	x8, [x20, #0x8]
00000000001dec2c	add	x24, x8, #0x1
00000000001dec30	b	0x1debc8
00000000001dec34	mov	w0, #0x0
00000000001dec38	ldp	x29, x30, [sp, #0x40]
00000000001dec3c	ldp	x20, x19, [sp, #0x30]
00000000001dec40	ldp	x22, x21, [sp, #0x20]
00000000001dec44	ldp	x24, x23, [sp, #0x10]
00000000001dec48	ldp	x26, x25, [sp], #0x50
00000000001dec4c	ret
```

### `ChemNMR::Results::CreateShiftMap(ExchangeType*)`

- **符号原名**：`__ZN7ChemNMR7Results14CreateShiftMapEP12ExchangeType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
000000000043b5f8	sub	sp, sp, #0x70
000000000043b5fc	stp	d11, d10, [sp, #0x10]
000000000043b600	stp	d9, d8, [sp, #0x20]
000000000043b604	stp	x24, x23, [sp, #0x30]
000000000043b608	stp	x22, x21, [sp, #0x40]
000000000043b60c	stp	x20, x19, [sp, #0x50]
000000000043b610	stp	x29, x30, [sp, #0x60]
000000000043b614	add	x29, sp, #0x60
000000000043b618	ldp	x9, x8, [x1, #0x28]
000000000043b61c	sub	x10, x8, x9
000000000043b620	lsr	x10, x10, #3
000000000043b624	cmp	w10, #0x1
000000000043b628	b.lt	0x43b6d4
000000000043b62c	mov	x19, x1
000000000043b630	mov	x22, #0x0
000000000043b634	add	x20, x0, #0x8
000000000043b638	adrp	x10, 333 ; 0x588000
000000000043b63c	ldr	d8, [x10, #0x510]
000000000043b640	adrp	x21, 575 ; 0x67a000
000000000043b644	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043b648	adrp	x23, 351 ; 0x59a000
000000000043b64c	add	x23, x23, #0xe5c
000000000043b650	ldr	x1, [x9, x22, lsl #3]
000000000043b654	ldr	w10, [x1, #0x78]
000000000043b658	cmp	w10, #0x1
000000000043b65c	b.lt	0x43b6c0
000000000043b660	ldr	w8, [x1, #0x70]
000000000043b664	sub	w8, w8, #0x1
000000000043b668	cmp	w8, #0x2
000000000043b66c	b.hi	0x43b678
000000000043b670	ldr	w24, [x23, w8, sxtw #2]
000000000043b674	b	0x43b67c
000000000043b678	mov	w24, #0x0
000000000043b67c	ldr	d9, [x1, #0x68]
000000000043b680	cmp	w10, #0x2
000000000043b684	b.ne	0x43b698
000000000043b688	ldr	d0, [x1, #0xb8]
000000000043b68c	fsub	d10, d9, d0
000000000043b690	fadd	d9, d9, d0
000000000043b694	b	0x43b69c
000000000043b698	fmov	d10, d8
000000000043b69c	str	x1, [sp, #0x8]
000000000043b6a0	add	x3, sp, #0x8
000000000043b6a4	mov	x4, sp
000000000043b6a8	mov	x0, x20
000000000043b6ac	mov	x2, x21
000000000043b6b0	bl	__ZNSt3__16__treeINS_12__value_typeIiN7ChemNMR10ShiftValueEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043b6b4	stp	d9, d10, [x0, #0x28]
000000000043b6b8	str	w24, [x0, #0x38]
000000000043b6bc	ldp	x9, x8, [x19, #0x28]
000000000043b6c0	add	x22, x22, #0x1
000000000043b6c4	sub	x10, x8, x9
000000000043b6c8	lsr	x10, x10, #3
000000000043b6cc	cmp	x22, w10, sxtw
000000000043b6d0	b.lt	0x43b650
000000000043b6d4	ldp	x29, x30, [sp, #0x60]
000000000043b6d8	ldp	x20, x19, [sp, #0x50]
000000000043b6dc	ldp	x22, x21, [sp, #0x40]
000000000043b6e0	ldp	x24, x23, [sp, #0x30]
000000000043b6e4	ldp	d9, d8, [sp, #0x20]
000000000043b6e8	ldp	d11, d10, [sp, #0x10]
000000000043b6ec	add	sp, sp, #0x70
000000000043b6f0	ret
```

### `ChemNMR::ResourceManager::LoadStuff(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager9LoadStuffERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000001dccd8	stp	x22, x21, [sp, #-0x30]!
00000000001dccdc	stp	x20, x19, [sp, #0x10]
00000000001dcce0	stp	x29, x30, [sp, #0x20]
00000000001dcce4	add	x29, sp, #0x20
00000000001dcce8	mov	x21, x2
00000000001dccec	mov	x20, x1
00000000001dccf0	mov	x19, x0
00000000001dccf4	cmp	w2, #0x1
00000000001dccf8	b.ne	0x1dcd14
00000000001dccfc	ldrsw	x8, [x19, #0xcc]
00000000001dcd00	add	x9, x19, x8, lsl #3
00000000001dcd04	ldr	x8, [x9, #0x78]
00000000001dcd08	str	x8, [x19, #0x68]
00000000001dcd0c	add	x9, x9, #0x88
00000000001dcd10	b	0x1dcd20
00000000001dcd14	ldr	x8, [x19, #0x98]
00000000001dcd18	str	x8, [x19, #0x68]
00000000001dcd1c	add	x9, x19, #0xa0
00000000001dcd20	ldr	x9, [x9]
00000000001dcd24	str	x9, [x19, #0x70]
00000000001dcd28	cmp	x8, #0x0
00000000001dcd2c	ccmp	x9, #0x0, #0x4, ne
00000000001dcd30	b.ne	0x1dcd78
00000000001dcd34	mov	x0, x19
00000000001dcd38	mov	x1, x20
00000000001dcd3c	mov	x2, x21
00000000001dcd40	bl	__ZN7ChemNMR15ResourceManager18Load_SubstructuresERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi
00000000001dcd44	mov	x0, x19
00000000001dcd48	mov	x1, x20
00000000001dcd4c	mov	x2, x21
00000000001dcd50	bl	__ZN7ChemNMR15ResourceManager12Load_IncFileERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi
00000000001dcd54	ldr	x8, [x19, #0x68]
00000000001dcd58	cmp	w21, #0x1
00000000001dcd5c	b.ne	0x1dcdb4
00000000001dcd60	ldrsw	x9, [x19, #0xcc]
00000000001dcd64	add	x9, x19, x9, lsl #3
00000000001dcd68	str	x8, [x9, #0x78]
00000000001dcd6c	ldr	x8, [x19, #0x70]
00000000001dcd70	str	x8, [x9, #0x88]
00000000001dcd74	b	0x1dcd80
00000000001dcd78	cmp	w21, #0x1
00000000001dcd7c	b.ne	0x1dcdbc
00000000001dcd80	ldr	x8, [x19, #0x60]
00000000001dcd84	cmn	x8, #0x1
00000000001dcd88	b.ne	0x1dcdbc
00000000001dcd8c	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001dcd90	ldrb	w8, [x0, #0xc8]
00000000001dcd94	cbnz	w8, 0x1dcdbc
00000000001dcd98	mov	x0, x19
00000000001dcd9c	mov	x1, x20
00000000001dcda0	mov	w2, #0x1
00000000001dcda4	ldp	x29, x30, [sp, #0x20]
00000000001dcda8	ldp	x20, x19, [sp, #0x10]
00000000001dcdac	ldp	x22, x21, [sp], #0x30
00000000001dcdb0	b	__ZN7ChemNMR15ResourceManager17Load_CouplingDataERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi
00000000001dcdb4	ldr	x9, [x19, #0x70]
00000000001dcdb8	stp	x8, x9, [x19, #0x98]
00000000001dcdbc	ldp	x29, x30, [sp, #0x20]
00000000001dcdc0	ldp	x20, x19, [sp, #0x10]
00000000001dcdc4	ldp	x22, x21, [sp], #0x30
00000000001dcdc8	ret
```

### `ChemNMR::ResourceManager::Load_SimFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char**, long*, bool)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager12Load_SimFileERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPPcPlb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000001de940	stp	x24, x23, [sp, #-0x40]!
00000000001de944	stp	x22, x21, [sp, #0x10]
00000000001de948	stp	x20, x19, [sp, #0x20]
00000000001de94c	stp	x29, x30, [sp, #0x30]
00000000001de950	add	x29, sp, #0x30
00000000001de954	mov	x19, x3
00000000001de958	mov	x20, x2
00000000001de95c	ldrsb	w8, [x1, #0x17]
00000000001de960	ldr	x9, [x1]
00000000001de964	cmp	w8, #0x0
00000000001de968	csel	x0, x9, x1, lt
00000000001de96c	adrp	x8, 1083 ; 0x619000
00000000001de970	add	x8, x8, #0xf56 ; literal pool for: "r"
00000000001de974	adrp	x9, 1092 ; 0x622000
00000000001de978	add	x9, x9, #0x740 ; literal pool for: "rb"
00000000001de97c	cmp	w4, #0x0
00000000001de980	csel	x1, x9, x8, ne
00000000001de984	bl	0x575d10 ; symbol stub for: _fopen
00000000001de988	cbz	x0, 0x1dea14
00000000001de98c	mov	x21, x0
00000000001de990	mov	x1, #0x0
00000000001de994	mov	w2, #0x2
00000000001de998	bl	0x575d70 ; symbol stub for: _fseek
00000000001de99c	cbnz	w0, 0x1dea14
00000000001de9a0	mov	x0, x21
00000000001de9a4	bl	0x575d94 ; symbol stub for: _ftell
00000000001de9a8	cmn	x0, #0x1
00000000001de9ac	b.eq	0x1dea14
00000000001de9b0	mov	x23, x0
00000000001de9b4	add	x0, x0, #0x1
00000000001de9b8	bl	0x5759b0 ; symbol stub for: __Znam
00000000001de9bc	mov	x22, x0
00000000001de9c0	mov	x0, x21
00000000001de9c4	mov	x1, #0x0
00000000001de9c8	mov	w2, #0x0
00000000001de9cc	bl	0x575d70 ; symbol stub for: _fseek
00000000001de9d0	mov	x0, x22
00000000001de9d4	mov	w1, #0x1
00000000001de9d8	mov	x2, x23
00000000001de9dc	mov	x3, x21
00000000001de9e0	bl	0x575d40 ; symbol stub for: _fread
00000000001de9e4	cbz	x0, 0x1dea14
00000000001de9e8	mov	x23, x0
00000000001de9ec	strb	wzr, [x22, x0]
00000000001de9f0	mov	x0, x21
00000000001de9f4	bl	0x575cbc ; symbol stub for: _fclose
00000000001de9f8	str	x22, [x20]
00000000001de9fc	str	x23, [x19]
00000000001dea00	ldp	x29, x30, [sp, #0x30]
00000000001dea04	ldp	x20, x19, [sp, #0x20]
00000000001dea08	ldp	x22, x21, [sp, #0x10]
00000000001dea0c	ldp	x24, x23, [sp], #0x40
00000000001dea10	ret
00000000001dea14	mov	w0, #0x4
00000000001dea18	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001dea1c	mov	w8, #-0x34
00000000001dea20	str	w8, [x0]
00000000001dea24	adrp	x1, 1180 ; 0x67a000
00000000001dea28	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001dea2c	mov	x2, #0x0
00000000001dea30	bl	0x575a58 ; symbol stub for: ___cxa_throw
```

### `ChemNMR::ResourceManager::ClassifySubRings(SubstructureType*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager16ClassifySubRingsEP16SubstructureType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001de490	sub	sp, sp, #0x40
00000000001de494	stp	x22, x21, [sp, #0x10]
00000000001de498	stp	x20, x19, [sp, #0x20]
00000000001de49c	stp	x29, x30, [sp, #0x30]
00000000001de4a0	add	x29, sp, #0x30
00000000001de4a4	str	xzr, [sp, #0x8]
00000000001de4a8	ldr	w8, [x1, #0x18]
00000000001de4ac	cmp	w8, #0x3
00000000001de4b0	b.lt	0x1de538
00000000001de4b4	mov	x20, x1
00000000001de4b8	add	x2, sp, #0x8
00000000001de4bc	bl	__ZN7ChemNMR15ResourceManager12FindSubRingsEP16SubstructureTypePPNS_8RingTypeE
00000000001de4c0	str	w0, [x20, #0x20]
00000000001de4c4	cmp	w0, #0x1
00000000001de4c8	b.lt	0x1de54c
00000000001de4cc	ldr	x19, [sp, #0x8]
00000000001de4d0	mov	x1, x20
00000000001de4d4	mov	x2, x19
00000000001de4d8	bl	__ZN7ChemNMR15ResourceManager20RingFlagsForSubAtomsEP16SubstructureTypePNS_8RingTypeE
00000000001de4dc	cbz	x19, 0x1de538
00000000001de4e0	mov	x21, x19
00000000001de4e4	mov	x1, x20
00000000001de4e8	mov	x2, x21
00000000001de4ec	bl	__ZN7ChemNMR15ResourceManager14IsRingAnAromatEP16SubstructureTypePNS_8RingTypeE
00000000001de4f0	ldr	x21, [x21, #0x20]
00000000001de4f4	cbnz	x21, 0x1de4e4
00000000001de4f8	mov	x21, x19
00000000001de4fc	mov	x1, x20
00000000001de500	mov	x2, x21
00000000001de504	bl	__ZN7ChemNMR15ResourceManager14IsRingAnAromatEP16SubstructureTypePNS_8RingTypeE
00000000001de508	ldr	x21, [x21, #0x20]
00000000001de50c	cbnz	x21, 0x1de4fc
00000000001de510	cbz	x19, 0x1de538
00000000001de514	ldr	x20, [x19, #0x20]
00000000001de518	ldr	x0, [x19]
00000000001de51c	cbz	x0, 0x1de528
00000000001de520	str	x0, [x19, #0x8]
00000000001de524	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de528	mov	x0, x19
00000000001de52c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001de530	mov	x19, x20
00000000001de534	cbnz	x20, 0x1de514
00000000001de538	ldp	x29, x30, [sp, #0x30]
00000000001de53c	ldp	x20, x19, [sp, #0x20]
00000000001de540	ldp	x22, x21, [sp, #0x10]
00000000001de544	add	sp, sp, #0x40
00000000001de548	ret
00000000001de54c	tbnz	w0, #0x1f, 0x1de55c
00000000001de550	ldr	x19, [sp, #0x8]
00000000001de554	cbnz	x19, 0x1de514
00000000001de558	b	0x1de538
00000000001de55c	mov	w0, #0x4
00000000001de560	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001de564	mov	w8, #-0xa
00000000001de568	str	w8, [x0]
00000000001de56c	adrp	x1, 1180 ; 0x67a000
00000000001de570	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
00000000001de574	mov	x2, #0x0
00000000001de578	bl	0x575a58 ; symbol stub for: ___cxa_throw
```

### `ChemNMR::TempResourceManager::DeletePointers()`

- **符号原名**：`__ZN7ChemNMR19TempResourceManager14DeletePointersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001e015c	stp	x22, x21, [sp, #-0x30]!
00000000001e0160	stp	x20, x19, [sp, #0x10]
00000000001e0164	stp	x29, x30, [sp, #0x20]
00000000001e0168	add	x29, sp, #0x20
00000000001e016c	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001e0170	ldr	x19, [x0, #0xa8]
00000000001e0174	cbz	x19, 0x1e019c
00000000001e0178	ldr	x20, [x19, #0x58]
00000000001e017c	ldr	x0, [x19, #0x18]
00000000001e0180	cbz	x0, 0x1e018c
00000000001e0184	str	x0, [x19, #0x20]
00000000001e0188	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e018c	mov	x0, x19
00000000001e0190	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0194	mov	x19, x20
00000000001e0198	cbnz	x20, 0x1e0178
00000000001e019c	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001e01a0	str	xzr, [x0, #0xa8]
00000000001e01a4	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001e01a8	ldr	x0, [x0, #0xc0]
00000000001e01ac	cbz	x0, 0x1e01c0
00000000001e01b0	ldr	x19, [x0, #0x58]
00000000001e01b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e01b8	mov	x0, x19
00000000001e01bc	cbnz	x19, 0x1e01b0
00000000001e01c0	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001e01c4	str	xzr, [x0, #0xc0]
00000000001e01c8	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001e01cc	ldr	x8, [x0, #0xb0]
00000000001e01d0	cbz	x8, 0x1e0228
00000000001e01d4	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001e01d8	ldr	x20, [x0, #0xb0]
00000000001e01dc	cbz	x20, 0x1e0228
00000000001e01e0	sub	x19, x20, #0x10
00000000001e01e4	ldur	x8, [x20, #-0x8]
00000000001e01e8	cbz	x8, 0x1e0220
00000000001e01ec	lsl	x9, x8, #7
00000000001e01f0	sub	x21, x9, x8, lsl #3
00000000001e01f4	add	x22, x20, x21
00000000001e01f8	ldur	x0, [x22, #-0x58]
00000000001e01fc	cbz	x0, 0x1e0208
00000000001e0200	stur	x0, [x22, #-0x50]
00000000001e0204	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0208	ldursb	w8, [x22, #-0x61]
00000000001e020c	tbz	w8, #0x1f, 0x1e0218
00000000001e0210	ldur	x0, [x22, #-0x78]
00000000001e0214	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e0218	subs	x21, x21, #0x78
00000000001e021c	b.ne	0x1e01f4
00000000001e0220	mov	x0, x19
00000000001e0224	bl	0x575998 ; symbol stub for: __ZdaPv
00000000001e0228	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001e022c	str	xzr, [x0, #0xb0]
00000000001e0230	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000001e0234	str	wzr, [x0, #0xb8]
00000000001e0238	ldp	x29, x30, [sp, #0x20]
00000000001e023c	ldp	x20, x19, [sp, #0x10]
00000000001e0240	ldp	x22, x21, [sp], #0x30
00000000001e0244	ret
```

### `ChemNMR::ResourceManager::LoadData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager8LoadDataERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000001dc87c	stp	x22, x21, [sp, #-0x30]!
00000000001dc880	stp	x20, x19, [sp, #0x10]
00000000001dc884	stp	x29, x30, [sp, #0x20]
00000000001dc888	add	x29, sp, #0x20
00000000001dc88c	mov	x19, x2
00000000001dc890	mov	x21, x1
00000000001dc894	mov	x20, x0
00000000001dc898	add	x0, x0, #0x10
00000000001dc89c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001dc8a0	stp	xzr, xzr, [x20, #0x68]
00000000001dc8a4	mov	x0, x20
00000000001dc8a8	mov	x1, x21
00000000001dc8ac	mov	w2, #0x7
00000000001dc8b0	bl	__ZN7ChemNMR15ResourceManager9LoadStuffERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi
00000000001dc8b4	mov	x0, x20
00000000001dc8b8	mov	x1, x21
00000000001dc8bc	mov	w2, #0x1
00000000001dc8c0	bl	__ZN7ChemNMR15ResourceManager9LoadStuffERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi
00000000001dc8c4	add	x3, x20, #0x38
00000000001dc8c8	mov	x0, x20
00000000001dc8cc	mov	x1, x21
00000000001dc8d0	mov	w2, #0x7
00000000001dc8d4	mov	w4, #0x1
00000000001dc8d8	bl	__ZN7ChemNMR15ResourceManager12Load_SimDataERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPP14SimilarityDatab
00000000001dc8dc	add	x3, x20, #0x40
00000000001dc8e0	mov	x0, x20
00000000001dc8e4	mov	x1, x19
00000000001dc8e8	mov	w2, #0x7
00000000001dc8ec	mov	w4, #0x0
00000000001dc8f0	bl	__ZN7ChemNMR15ResourceManager12Load_SimDataERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPP14SimilarityDatab
00000000001dc8f4	add	x3, x20, #0x48
00000000001dc8f8	mov	x0, x20
00000000001dc8fc	mov	x1, x21
00000000001dc900	mov	w2, #0x1
00000000001dc904	mov	w4, #0x1
00000000001dc908	bl	__ZN7ChemNMR15ResourceManager12Load_SimDataERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPP14SimilarityDatab
00000000001dc90c	add	x3, x20, #0x50
00000000001dc910	mov	w21, #0x1
00000000001dc914	mov	x0, x20
00000000001dc918	mov	x1, x19
00000000001dc91c	mov	w2, #0x1
00000000001dc920	mov	w4, #0x0
00000000001dc924	bl	__ZN7ChemNMR15ResourceManager12Load_SimDataERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPP14SimilarityDatab
00000000001dc928	mov	x0, x21
00000000001dc92c	ldp	x29, x30, [sp, #0x20]
00000000001dc930	ldp	x20, x19, [sp, #0x10]
00000000001dc934	ldp	x22, x21, [sp], #0x30
00000000001dc938	ret
00000000001dc93c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000001dc940	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000001dc944	mov	w21, #0x0
00000000001dc948	b	0x1dc928
```

### `ChemNMR::ResourceManager::ReadSubName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, Refdata*, int*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager11ReadSubNameERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEP7RefdataPi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000001de0d8	stp	x20, x19, [sp, #-0x20]!
00000000001de0dc	stp	x29, x30, [sp, #0x10]
00000000001de0e0	add	x29, sp, #0x10
00000000001de0e4	mov	x19, x2
00000000001de0e8	mov	x20, x1
00000000001de0ec	str	wzr, [x3]
00000000001de0f0	ldr	x8, [x2, #0x8]
00000000001de0f4	ldrb	w9, [x8]
00000000001de0f8	cbnz	w9, 0x1de108
00000000001de0fc	add	x8, x8, #0x1
00000000001de100	str	x8, [x19, #0x8]
00000000001de104	b	0x1de0f4
00000000001de108	cmp	w9, #0x21
00000000001de10c	b.ne	0x1de120
00000000001de110	mov	w9, #0x1
00000000001de114	str	w9, [x3]
00000000001de118	add	x8, x8, #0x1
00000000001de11c	str	x8, [x19, #0x8]
00000000001de120	ldrb	w10, [x8]
00000000001de124	cmp	w10, #0xa
00000000001de128	b.eq	0x1de158
00000000001de12c	cmp	w10, #0x7b
00000000001de130	b.eq	0x1de158
00000000001de134	ldr	x9, [x19, #0x10]
00000000001de138	cmp	x8, x9
00000000001de13c	b.hs	0x1de158
00000000001de140	sxtb	w2, w10
00000000001de144	mov	x0, x20
00000000001de148	mov	w1, #0x1
00000000001de14c	bl	0x5754a0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
00000000001de150	ldr	x8, [x19, #0x8]
00000000001de154	b	0x1de118
00000000001de158	ldr	x9, [x19, #0x10]
00000000001de15c	cmp	w10, #0xa
00000000001de160	b.eq	0x1de188
00000000001de164	add	x10, x8, #0x1
00000000001de168	sub	x8, x10, #0x1
00000000001de16c	cmp	x8, x9
00000000001de170	b.hs	0x1de188
00000000001de174	str	x10, [x19, #0x8]
00000000001de178	ldrb	w8, [x10], #0x1
00000000001de17c	cmp	w8, #0xa
00000000001de180	b.ne	0x1de168
00000000001de184	sub	x8, x10, #0x1
00000000001de188	cmp	x8, x9
00000000001de18c	cset	w0, hs
00000000001de190	ldp	x29, x30, [sp, #0x10]
00000000001de194	ldp	x20, x19, [sp], #0x20
00000000001de198	ret
```

### `ChemNMR::ResourceManager::ClassifySubAtom(SubstructureType*, int)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager15ClassifySubAtomEP16SubstructureTypei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000001de3d4	ldr	x8, [x1, #0x28]
00000000001de3d8	sxtw	x9, w2
00000000001de3dc	mov	w11, #0x54
00000000001de3e0	smaddl	x10, w2, w11, x8
00000000001de3e4	ldr	w12, [x10, #0x8]
00000000001de3e8	cmp	w12, #0x0
00000000001de3ec	b.le	0x1de47c
00000000001de3f0	mov	w10, #0x0
00000000001de3f4	smaddl	x13, w9, w11, x8
00000000001de3f8	add	x14, x13, #0x24
00000000001de3fc	mov	w13, #0x1
00000000001de400	ldr	w15, [x14]
00000000001de404	cmp	w13, w15
00000000001de408	b.ge	0x1de418
00000000001de40c	ldur	w10, [x14, #-0x18]
00000000001de410	mov	x13, x15
00000000001de414	b	0x1de43c
00000000001de418	cmp	w15, #0x2
00000000001de41c	b.ne	0x1de43c
00000000001de420	smull	x15, w10, w11
00000000001de424	ldr	w15, [x8, x15]
00000000001de428	ldursw	x16, [x14, #-0x18]
00000000001de42c	smull	x17, w16, w11
00000000001de430	ldr	w17, [x8, x17]
00000000001de434	cmp	w15, w17
00000000001de438	csel	w10, w16, w10, lt
00000000001de43c	add	x14, x14, #0x4
00000000001de440	subs	x12, x12, #0x1
00000000001de444	b.ne	0x1de400
00000000001de448	mov	w11, #0x64
00000000001de44c	mul	w11, w13, w11
00000000001de450	mov	w12, #0x54
00000000001de454	smaddl	x9, w9, w12, x8
00000000001de458	str	w11, [x9, #0x3c]!
00000000001de45c	and	w13, w13, #0xfffffffe
00000000001de460	cmp	w13, #0x2
00000000001de464	b.ne	0x1de478
00000000001de468	smull	x10, w10, w12
00000000001de46c	ldr	w8, [x8, x10]
00000000001de470	add	w8, w8, w11
00000000001de474	str	w8, [x9]
00000000001de478	ret
00000000001de47c	mov	w10, #0x54
00000000001de480	smaddl	x8, w9, w10, x8
00000000001de484	mov	w9, #0x64
00000000001de488	str	w9, [x8, #0x3c]
00000000001de48c	ret
```

### `ChemNMR::ResourceManager::ResourceManager()`

- **符号原名**：`__ZN7ChemNMR15ResourceManagerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
00000000001dc748	stp	x22, x21, [sp, #-0x30]!
00000000001dc74c	stp	x20, x19, [sp, #0x10]
00000000001dc750	stp	x29, x30, [sp, #0x20]
00000000001dc754	add	x29, sp, #0x20
00000000001dc758	mov	x19, x0
00000000001dc75c	add	x20, x0, #0x10
00000000001dc760	strb	wzr, [x0]
00000000001dc764	movi.2d	v0, #0000000000000000
00000000001dc768	stur	q0, [x0, #0x8]
00000000001dc76c	stur	q0, [x0, #0x18]
00000000001dc770	adrp	x1, 1080 ; 0x614000
00000000001dc774	add	x1, x1, #0xcff ; literal pool for: ""
00000000001dc778	mov	x0, x20
00000000001dc77c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001dc780	str	wzr, [x19, #0x28]
00000000001dc784	mov	w8, #0x1
00000000001dc788	strh	w8, [x19, #0x2c]
00000000001dc78c	movi.2d	v0, #0000000000000000
00000000001dc790	stp	q0, q0, [x19, #0x30]
00000000001dc794	str	q0, [x19, #0x50]
00000000001dc798	mov	x8, #-0x1
00000000001dc79c	str	x8, [x19, #0x60]
00000000001dc7a0	str	xzr, [x19, #0xc0]
00000000001dc7a4	strb	wzr, [x19, #0xc8]
00000000001dc7a8	stur	q0, [x19, #0x68]
00000000001dc7ac	stur	q0, [x19, #0x78]
00000000001dc7b0	stur	q0, [x19, #0x88]
00000000001dc7b4	stur	q0, [x19, #0x98]
00000000001dc7b8	stur	q0, [x19, #0xa8]
00000000001dc7bc	str	wzr, [x19, #0xb8]
00000000001dc7c0	stur	xzr, [x19, #0xd4]
00000000001dc7c4	stur	xzr, [x19, #0xcc]
00000000001dc7c8	str	wzr, [x19, #0xdc]
00000000001dc7cc	mov	x0, x19
00000000001dc7d0	ldp	x29, x30, [sp, #0x20]
00000000001dc7d4	ldp	x20, x19, [sp, #0x10]
00000000001dc7d8	ldp	x22, x21, [sp], #0x30
00000000001dc7dc	ret
00000000001dc7e0	mov	x21, x0
00000000001dc7e4	ldrsb	w8, [x19, #0x27]
00000000001dc7e8	tbz	w8, #0x1f, 0x1dc7f4
00000000001dc7ec	ldr	x0, [x20]
00000000001dc7f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dc7f4	mov	x0, x21
00000000001dc7f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNMR::ResourceManager::ReleaseData()`

- **符号原名**：`__ZN7ChemNMR15ResourceManager11ReleaseDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000001dc94c	stp	x20, x19, [sp, #-0x20]!
00000000001dc950	stp	x29, x30, [sp, #0x10]
00000000001dc954	add	x29, sp, #0x10
00000000001dc958	mov	x19, x0
00000000001dc95c	ldr	x1, [x0, #0x88]
00000000001dc960	bl	__ZN7ChemNMR15ResourceManager9DeleteSubEP16SubstructureType
00000000001dc964	str	xzr, [x19, #0x88]
00000000001dc968	str	xzr, [x19, #0x78]
00000000001dc96c	ldr	x1, [x19, #0x90]
00000000001dc970	bl	__ZN7ChemNMR15ResourceManager9DeleteSubEP16SubstructureType
00000000001dc974	str	xzr, [x19, #0x90]
00000000001dc978	str	xzr, [x19, #0x80]
00000000001dc97c	ldr	x1, [x19, #0xa0]
00000000001dc980	bl	__ZN7ChemNMR15ResourceManager9DeleteSubEP16SubstructureType
00000000001dc984	stp	xzr, xzr, [x19, #0x68]
00000000001dc988	stp	xzr, xzr, [x19, #0x98]
00000000001dc98c	ldr	x0, [x19, #0x58]
00000000001dc990	cbz	x0, 0x1dc998
00000000001dc994	bl	0x575998 ; symbol stub for: __ZdaPv
00000000001dc998	mov	x8, #-0x1
00000000001dc99c	stp	xzr, x8, [x19, #0x58]
00000000001dc9a0	ldr	x0, [x19, #0x38]
00000000001dc9a4	cbz	x0, 0x1dc9b0
00000000001dc9a8	bl	__ZN14SimilarityDataD2Ev
00000000001dc9ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dc9b0	str	xzr, [x19, #0x38]
00000000001dc9b4	ldr	x0, [x19, #0x40]
00000000001dc9b8	cbz	x0, 0x1dc9c4
00000000001dc9bc	bl	__ZN14SimilarityDataD2Ev
00000000001dc9c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dc9c4	str	xzr, [x19, #0x40]
00000000001dc9c8	ldr	x0, [x19, #0x48]
00000000001dc9cc	cbz	x0, 0x1dc9d8
00000000001dc9d0	bl	__ZN14SimilarityDataD2Ev
00000000001dc9d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dc9d8	str	xzr, [x19, #0x48]
00000000001dc9dc	ldr	x0, [x19, #0x50]
00000000001dc9e0	cbz	x0, 0x1dc9ec
00000000001dc9e4	bl	__ZN14SimilarityDataD2Ev
00000000001dc9e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dc9ec	str	xzr, [x19, #0x50]
00000000001dc9f0	ldp	x29, x30, [sp, #0x10]
00000000001dc9f4	ldp	x20, x19, [sp], #0x20
00000000001dc9f8	ret
```

### `ChemNMR::ResourceManager::NewIncTableEntry(IncTableType*, int, int)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager16NewIncTableEntryEP12IncTableTypeii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000001df7cc	stp	x22, x21, [sp, #-0x30]!
00000000001df7d0	stp	x20, x19, [sp, #0x10]
00000000001df7d4	stp	x29, x30, [sp, #0x20]
00000000001df7d8	add	x29, sp, #0x20
00000000001df7dc	mov	x20, x3
00000000001df7e0	mov	x21, x2
00000000001df7e4	mov	w0, #0x10
00000000001df7e8	bl	0x5759bc ; symbol stub for: __Znwm
00000000001df7ec	mov	x19, x0
00000000001df7f0	stp	w20, w21, [x0]
00000000001df7f4	sxtw	x20, w21
00000000001df7f8	mov	w22, #0x68
00000000001df7fc	umulh	x8, x20, x22
00000000001df800	cmp	xzr, x8
00000000001df804	cset	w8, ne
00000000001df808	smull	x9, w21, w22
00000000001df80c	adds	x9, x9, #0x10
00000000001df810	cset	w10, hs
00000000001df814	orr	w8, w8, w10
00000000001df818	cmp	w8, #0x0
00000000001df81c	csinv	x0, x9, xzr, eq
00000000001df820	bl	0x5759b0 ; symbol stub for: __Znam
00000000001df824	stp	x22, x20, [x0]
00000000001df828	add	x8, x0, #0x10
00000000001df82c	cbz	w21, 0x1df858
00000000001df830	add	x9, x0, #0x60
00000000001df834	mov	w10, #0x68
00000000001df838	smull	x10, w20, w10
00000000001df83c	stp	xzr, xzr, [x9]
00000000001df840	str	xzr, [x9, #0x10]
00000000001df844	stur	xzr, [x9, #-0x50]
00000000001df848	sturb	wzr, [x9, #-0x48]
00000000001df84c	add	x9, x9, #0x68
00000000001df850	subs	x10, x10, #0x68
00000000001df854	b.ne	0x1df83c
00000000001df858	str	x8, [x19, #0x8]
00000000001df85c	mov	x0, x19
00000000001df860	ldp	x29, x30, [sp, #0x20]
00000000001df864	ldp	x20, x19, [sp, #0x10]
00000000001df868	ldp	x22, x21, [sp], #0x30
00000000001df86c	ret
```

### `ChemNMR::ResourceManager::RingFlagsForSubAtoms(SubstructureType*, ChemNMR::RingType*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager20RingFlagsForSubAtomsEP16SubstructureTypePNS_8RingTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001df704	ldr	w8, [x1, #0x18]
00000000001df708	cmp	w8, #0x1
00000000001df70c	b.lt	0x1df790
00000000001df710	mov	x9, #0x0
00000000001df714	ldr	x10, [x1, #0x28]
00000000001df718	mov	w11, #0x54
00000000001df71c	cbz	x2, 0x1df784
00000000001df720	madd	x13, x9, x11, x10
00000000001df724	add	x12, x13, #0x40
00000000001df728	add	x13, x13, #0x44
00000000001df72c	mov	x14, x2
00000000001df730	ldr	w15, [x14, #0x18]
00000000001df734	cmp	w15, #0x1
00000000001df738	b.lt	0x1df77c
00000000001df73c	ldr	x16, [x14]
00000000001df740	mov	x17, x15
00000000001df744	ldr	w0, [x16]
00000000001df748	cmp	x9, x0
00000000001df74c	b.ne	0x1df770
00000000001df750	ldr	w0, [x12]
00000000001df754	add	w0, w0, #0x1
00000000001df758	str	w0, [x12]
00000000001df75c	ldr	w0, [x13]
00000000001df760	cmp	w0, #0x0
00000000001df764	ccmp	w0, w15, #0x0, ne
00000000001df768	b.le	0x1df770
00000000001df76c	str	w15, [x13]
00000000001df770	add	x16, x16, #0x4
00000000001df774	subs	x17, x17, #0x1
00000000001df778	b.ne	0x1df744
00000000001df77c	ldr	x14, [x14, #0x20]
00000000001df780	cbnz	x14, 0x1df730
00000000001df784	add	x9, x9, #0x1
00000000001df788	cmp	x9, x8
00000000001df78c	b.ne	0x1df71c
00000000001df790	ret
```

### `ChemNMR::ResourceManager::NewSubRing(int, int, std::__1::vector<int, std::__1::allocator<int>>&, ChemNMR::RingType*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager10NewSubRingEiiRNSt3__16vectorIiNS1_9allocatorIiEEEEPNS_8RingTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000001dfae0	cbz	x4, 0x1dfb64
00000000001dfae4	add	w11, w2, w1
00000000001dfae8	sxtw	x8, w1
00000000001dfaec	ldr	x9, [x3]
00000000001dfaf0	sxtw	x10, w2
00000000001dfaf4	sxtw	x11, w11
00000000001dfaf8	ldr	w12, [x4, #0x18]
00000000001dfafc	cmp	w12, w1
00000000001dfb00	ccmp	w1, #0x1, #0x8, eq
00000000001dfb04	mov	x12, x10
00000000001dfb08	b.ge	0x1dfb18
00000000001dfb0c	ldr	x4, [x4, #0x20]
00000000001dfb10	cbnz	x4, 0x1dfaf8
00000000001dfb14	b	0x1dfb64
00000000001dfb18	cmp	w1, #0x1
00000000001dfb1c	b.lt	0x1dfb0c
00000000001dfb20	mov	x14, #0x0
00000000001dfb24	mov	w13, #0x0
00000000001dfb28	ldr	w15, [x9, x12, lsl #2]
00000000001dfb2c	ldr	x16, [x4]
00000000001dfb30	ldr	w17, [x16, x14, lsl #2]
00000000001dfb34	cmp	w15, w17
00000000001dfb38	csinc	w13, w13, wzr, ne
00000000001dfb3c	add	x14, x14, #0x1
00000000001dfb40	cmp	x14, x8
00000000001dfb44	b.ge	0x1dfb4c
00000000001dfb48	tbz	w13, #0x0, 0x1dfb30
00000000001dfb4c	tbz	w13, #0x0, 0x1dfb0c
00000000001dfb50	add	x12, x12, #0x1
00000000001dfb54	cmp	x12, x11
00000000001dfb58	b.lt	0x1dfb18
00000000001dfb5c	mov	w0, #0x0
00000000001dfb60	ret
00000000001dfb64	mov	w0, #0x1
00000000001dfb68	ret
```

### `ChemNMR::Results::Results()`

- **符号原名**：`__ZN7ChemNMR7ResultsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000043afb4	stp	x20, x19, [sp, #-0x20]!
000000000043afb8	stp	x29, x30, [sp, #0x10]
000000000043afbc	add	x29, sp, #0x10
000000000043afc0	mov	x19, x0
000000000043afc4	mov	x8, x0
000000000043afc8	str	xzr, [x8, #0x10]!
000000000043afcc	mov	x20, x0
000000000043afd0	str	x8, [x20, #0x8]!
000000000043afd4	str	xzr, [x20, #0x10]
000000000043afd8	movi.2d	v0, #0000000000000000
000000000043afdc	stur	q0, [x20, #0x18]
000000000043afe0	stur	q0, [x20, #0x28]
000000000043afe4	stur	q0, [x20, #0x38]
000000000043afe8	mov	w0, #0x60
000000000043afec	bl	0x5759bc ; symbol stub for: __Znwm
000000000043aff0	str	wzr, [x0]
000000000043aff4	movi.2d	v0, #0000000000000000
000000000043aff8	stur	q0, [x0, #0x8]
000000000043affc	stur	q0, [x0, #0x18]
000000000043b000	stur	q0, [x0, #0x28]
000000000043b004	stur	q0, [x0, #0x34]
000000000043b008	stp	xzr, xzr, [x0, #0x50]
000000000043b00c	str	xzr, [x0, #0x48]
000000000043b010	str	x0, [x19]
000000000043b014	mov	x0, x19
000000000043b018	ldp	x29, x30, [sp, #0x10]
000000000043b01c	ldp	x20, x19, [sp], #0x20
000000000043b020	ret
000000000043b024	mov	x19, x0
000000000043b028	mov	x0, x20
000000000043b02c	mov	x1, #0x0
000000000043b030	bl	__ZNSt3__16__treeINS_12__value_typeIiN7ChemNMR10ShiftValueEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000043b034	mov	x0, x19
000000000043b038	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNMR::ResourceManager::GetVersion(Refdata&)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager10GetVersionER7Refdata`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000001de014	sub	sp, sp, #0x30
00000000001de018	stp	x20, x19, [sp, #0x10]
00000000001de01c	stp	x29, x30, [sp, #0x20]
00000000001de020	add	x29, sp, #0x20
00000000001de024	mov	x19, x1
00000000001de028	ldr	x20, [x1, #0x8]
00000000001de02c	adrp	x1, 1092 ; 0x622000
00000000001de030	add	x1, x1, #0x7af ; literal pool for: "!version"
00000000001de034	mov	x0, x20
00000000001de038	mov	w2, #0x8
00000000001de03c	bl	0x5762d4 ; symbol stub for: _strncmp
00000000001de040	cbz	w0, 0x1de04c
00000000001de044	mov	w0, #0x0
00000000001de048	b	0x1de070
00000000001de04c	add	x0, x20, #0x9
00000000001de050	add	x1, sp, #0x8
00000000001de054	mov	w2, #0xa
00000000001de058	bl	0x576304 ; symbol stub for: _strtol
00000000001de05c	ldr	x8, [sp, #0x8]
00000000001de060	ldrb	w9, [x8], #0x1
00000000001de064	cmp	w9, #0xa
00000000001de068	b.ne	0x1de060
00000000001de06c	str	x8, [x19, #0x8]
00000000001de070	ldp	x29, x30, [sp, #0x20]
00000000001de074	ldp	x20, x19, [sp, #0x10]
00000000001de078	add	sp, sp, #0x30
00000000001de07c	ret
```

### `ChemNMR::Results::~Results()`

- **符号原名**：`__ZN7ChemNMR7ResultsD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000043b040	stp	x20, x19, [sp, #-0x20]!
000000000043b044	stp	x29, x30, [sp, #0x10]
000000000043b048	add	x29, sp, #0x10
000000000043b04c	mov	x19, x0
000000000043b050	ldr	x0, [x0]
000000000043b054	cbz	x0, 0x43b060
000000000043b058	bl	__ZN10Mimer_PlotD2Ev
000000000043b05c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043b060	ldrsb	w8, [x19, #0x4f]
000000000043b064	tbz	w8, #0x1f, 0x43b070
000000000043b068	ldr	x0, [x19, #0x38]
000000000043b06c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043b070	ldr	x0, [x19, #0x20]
000000000043b074	cbz	x0, 0x43b080
000000000043b078	str	x0, [x19, #0x28]
000000000043b07c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043b080	add	x0, x19, #0x8
000000000043b084	ldr	x1, [x19, #0x10]
000000000043b088	bl	__ZNSt3__16__treeINS_12__value_typeIiN7ChemNMR10ShiftValueEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000043b08c	mov	x0, x19
000000000043b090	ldp	x29, x30, [sp, #0x10]
000000000043b094	ldp	x20, x19, [sp], #0x20
000000000043b098	ret
```

### `ChemNMR::ResourceManager::NewSubEntry(SubstructureType*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager11NewSubEntryEP16SubstructureType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001de080	stp	x20, x19, [sp, #-0x20]!
00000000001de084	stp	x29, x30, [sp, #0x10]
00000000001de088	add	x29, sp, #0x10
00000000001de08c	mov	x19, x1
00000000001de090	mov	x20, x0
00000000001de094	mov	w0, #0x68
00000000001de098	bl	0x5759bc ; symbol stub for: __Znwm
00000000001de09c	movi.2d	v0, #0000000000000000
00000000001de0a0	stp	q0, q0, [x0]
00000000001de0a4	str	wzr, [x0, #0x20]
00000000001de0a8	stur	q0, [x0, #0x28]
00000000001de0ac	stur	q0, [x0, #0x38]
00000000001de0b0	stur	q0, [x0, #0x48]
00000000001de0b4	add	x8, x20, #0x70
00000000001de0b8	stur	q0, [x0, #0x58]
00000000001de0bc	add	x9, x19, #0x60
00000000001de0c0	cmp	x19, #0x0
00000000001de0c4	csel	x8, x8, x9, eq
00000000001de0c8	str	x0, [x8]
00000000001de0cc	ldp	x29, x30, [sp, #0x10]
00000000001de0d0	ldp	x20, x19, [sp], #0x20
00000000001de0d4	ret
```

### `ChemNMR::ResourceManager::GetInstance()`

- **符号原名**：`__ZN7ChemNMR15ResourceManager11GetInstanceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001dc6f4	stp	x20, x19, [sp, #-0x20]!
00000000001dc6f8	stp	x29, x30, [sp, #0x10]
00000000001dc6fc	add	x29, sp, #0x10
00000000001dc700	adrp	x20, 1328 ; 0x70c000
00000000001dc704	ldr	x19, [x20, #0xa68]
00000000001dc708	cbnz	x19, 0x1dc720
00000000001dc70c	mov	w0, #0xe0
00000000001dc710	bl	0x5759bc ; symbol stub for: __Znwm
00000000001dc714	mov	x19, x0
00000000001dc718	bl	__ZN7ChemNMR15ResourceManagerC2Ev
00000000001dc71c	str	x19, [x20, #0xa68]
00000000001dc720	mov	x0, x19
00000000001dc724	ldp	x29, x30, [sp, #0x10]
00000000001dc728	ldp	x20, x19, [sp], #0x20
00000000001dc72c	ret
00000000001dc730	mov	x20, x0
00000000001dc734	mov	x0, x19
00000000001dc738	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dc73c	mov	x0, x20
00000000001dc740	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNMR::ResourceManager::~ResourceManager()`

- **符号原名**：`__ZN7ChemNMR15ResourceManagerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001dc7fc	stp	x20, x19, [sp, #-0x20]!
00000000001dc800	stp	x29, x30, [sp, #0x10]
00000000001dc804	add	x29, sp, #0x10
00000000001dc808	mov	x19, x0
00000000001dc80c	ldrb	w8, [x0]
00000000001dc810	cbz	w8, 0x1dc820
00000000001dc814	strb	wzr, [x19]
00000000001dc818	mov	x0, x19
00000000001dc81c	bl	__ZN7ChemNMR15ResourceManager11ReleaseDataEv
00000000001dc820	ldrsb	w8, [x19, #0x27]
00000000001dc824	tbz	w8, #0x1f, 0x1dc830
00000000001dc828	ldr	x0, [x19, #0x10]
00000000001dc82c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dc830	mov	x0, x19
00000000001dc834	ldp	x29, x30, [sp, #0x10]
00000000001dc838	ldp	x20, x19, [sp], #0x20
00000000001dc83c	ret
```

### `ChemNMR::ResourceManager::AromaticSubRings(SubstructureType*, ChemNMR::RingType*)`

- **符号原名**：`__ZN7ChemNMR15ResourceManager16AromaticSubRingsEP16SubstructureTypePNS_8RingTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001df794	stp	x20, x19, [sp, #-0x20]!
00000000001df798	stp	x29, x30, [sp, #0x10]
00000000001df79c	add	x29, sp, #0x10
00000000001df7a0	cbz	x2, 0x1df7c0
00000000001df7a4	mov	x19, x2
00000000001df7a8	mov	x20, x1
00000000001df7ac	mov	x1, x20
00000000001df7b0	mov	x2, x19
00000000001df7b4	bl	__ZN7ChemNMR15ResourceManager14IsRingAnAromatEP16SubstructureTypePNS_8RingTypeE
00000000001df7b8	ldr	x19, [x19, #0x20]
00000000001df7bc	cbnz	x19, 0x1df7ac
00000000001df7c0	ldp	x29, x30, [sp, #0x10]
00000000001df7c4	ldp	x20, x19, [sp], #0x20
00000000001df7c8	ret
```


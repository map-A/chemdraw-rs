# 类反汇编规范：`ccRGroupTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：30

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccRGroupTable::ccRGroupTable()` | 9 | Medium |
| `ccRGroupTable::ccRGroupTable()` | 9 | Medium |
| `ccRGroupTable::ccRGroupTable(ccRGroupTable const&)` | 42 | Complex |
| `ccRGroupTable::operator=(ccRGroupTable const&)` | 14 | Medium |
| `ccRGroupTable::ccRGroupTable(ccRGroupTable const&)` | 1 | Trivial/Inline |
| `ccRGroupTable::Clear()` | 29 | Medium |
| `ccRGroupTable::Merge(ccRGroupTable const&, TransferOwnership)` | 253 | Complex |
| `ccRGroupTable::~ccRGroupTable()` | 19 | Medium |
| `ccRGroupTable::~ccRGroupTable()` | 1 | Trivial/Inline |
| `ccRGroupTable::Unload()` | 29 | Medium |
| `ccRGroupTable::IsInstantiatable() const` | 27 | Medium |
| `ccRGroupTable::TotalNumValues() const` | 23 | Medium |
| `ccRGroupTable::TotalNumPermutations() const` | 27 | Medium |
| `ccRGroupTable::LabelToInternal(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 44 | Complex |
| `ccRGroupTable::InternalToLabel(int) const` | 19 | Medium |
| `ccRGroupTable::InternalToLabel(ccSet const&) const` | 72 | Complex |
| `ccRGroupTable::AtomsRNumber(ccMolecule const&, int) const` | 29 | Medium |
| `ccRGroupTable::FindOrCreateRGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 137 | Complex |
| `ccRGroupTable::DeleteRGroups(ccSet const&)` | 35 | Complex |
| `ccRGroupTable::DeleteRGroup(int)` | 115 | Complex |
| `ccRGroupTable::CreateUnusedRLabel() const` | 84 | Complex |
| `ccRGroupTable::RenameRGroup_ByMap(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)` | 125 | Complex |
| `ccRGroupTable::RenameRGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 103 | Complex |
| `ccRGroupTable::DeleteRGroupsAndRenameHigherLabels(ccMolecule&, ccSet const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>*)` | 215 | Complex |
| `ccRGroupTable::DeleteSubstituent(int, int)` | 17 | Medium |
| `ccRGroupTable::BuildRLabelNormalizationMap(ccMolecule const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, ccSet, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, ccSet>>>*)` | 125 | Complex |
| `ccRGroupTable::NormalizeRGroupLabels(ccMolecule&)` | 223 | Complex |
| `ccRGroupTable::Dump(int) const` | 409 | Complex |
| `ccRGroupTable::IsValid(ccMoleculeOrReaction const*, ccErr**) const` | 70 | Complex |
| `ccRGroupTable::SwapRGroups(int, int)` | 149 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccRGroupTable::Dump(int) const`

- **符号原名**：`__ZNK13ccRGroupTable4DumpEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：409 行

```asm
000000000062c8ac	sub	sp, sp, #0x110
000000000062c8b0	stp	x28, x27, [sp, #0xb0]
000000000062c8b4	stp	x26, x25, [sp, #0xc0]
000000000062c8b8	stp	x24, x23, [sp, #0xd0]
000000000062c8bc	stp	x22, x21, [sp, #0xe0]
000000000062c8c0	stp	x20, x19, [sp, #0xf0]
000000000062c8c4	stp	x29, x30, [sp, #0x100]
000000000062c8c8	add	x29, sp, #0x100
000000000062c8cc	mov	x19, x1
000000000062c8d0	mov	x20, x0
000000000062c8d4	bl	__ZNK13ccRGroupTable14TotalNumValuesEv
000000000062c8d8	mov	x21, x0
000000000062c8dc	cmp	w19, #0x0
000000000062c8e0	ccmp	w0, #0x0, #0x4, ne
000000000062c8e4	cset	w8, ne
000000000062c8e8	stp	w19, w8, [sp, #0x30]
000000000062c8ec	adrp	x0, 969 ; 0x9f5000
000000000062c8f0	add	x0, x0, #0x968
000000000062c8f4	adrp	x1, 781 ; 0x939000
000000000062c8f8	add	x1, x1, #0x71f ; literal pool for: "RGroup table holds a total of "
000000000062c8fc	bl	__ZN8ccOutputlsEPKc
000000000062c900	mov	x1, x21
000000000062c904	bl	__ZN8ccOutputlsEi
000000000062c908	adrp	x1, 781 ; 0x939000
000000000062c90c	add	x1, x1, #0x73e ; literal pool for: " values among "
000000000062c910	bl	__ZN8ccOutputlsEPKc
000000000062c914	ldp	x9, x8, [x20]
000000000062c918	sub	x8, x8, x9
000000000062c91c	lsr	x8, x8, #4
000000000062c920	mov	w19, #0xcccd
000000000062c924	movk	w19, #0xcccc, lsl #16
000000000062c928	mul	w1, w8, w19
000000000062c92c	bl	__ZN8ccOutputlsEi
000000000062c930	adrp	x1, 781 ; 0x939000
000000000062c934	add	x1, x1, #0x74d ; literal pool for: " R-groups"
000000000062c938	bl	__ZN8ccOutputlsEPKc
000000000062c93c	ldr	w8, [x0, #0x74]
000000000062c940	cbnz	w8, 0x62c99c
000000000062c944	mov	x21, x0
000000000062c948	ldr	x8, [x21, #0x78]!
000000000062c94c	ldur	x8, [x8, #-0x18]
000000000062c950	add	x0, x21, x8
000000000062c954	sub	x8, x29, #0x78
000000000062c958	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000062c95c	adrp	x1, 888 ; 0x9a4000
000000000062c960	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000062c964	sub	x0, x29, #0x78
000000000062c968	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000062c96c	ldr	x8, [x0]
000000000062c970	ldr	x8, [x8, #0x38]
000000000062c974	mov	w1, #0xa
000000000062c978	blr	x8
000000000062c97c	mov	x22, x0
000000000062c980	sub	x0, x29, #0x78
000000000062c984	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000062c988	mov	x0, x21
000000000062c98c	mov	x1, x22
000000000062c990	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000062c994	mov	x0, x21
000000000062c998	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000062c99c	adrp	x2, 969 ; 0x9f5000
000000000062c9a0	add	x2, x2, #0x968
000000000062c9a4	sub	x0, x29, #0x78
000000000062c9a8	mov	w1, #0x3
000000000062c9ac	bl	__ZN10ccIndenterC1EiR8ccOutput
000000000062c9b0	ldp	x9, x8, [x20]
000000000062c9b4	sub	x8, x8, x9
000000000062c9b8	lsr	x8, x8, #4
000000000062c9bc	mul	w8, w8, w19
000000000062c9c0	cbz	w8, 0x62cde8
000000000062c9c4	cmp	w8, #0x1
000000000062c9c8	b.lt	0x62ca48
000000000062c9cc	mov	w10, #0x0
000000000062c9d0	mov	x11, x20
000000000062c9d4	ldr	x12, [x11, #0x20]!
000000000062c9d8	mov	w9, #0x3
000000000062c9dc	cbz	x12, 0x62ca18
000000000062c9e0	mov	x13, x11
000000000062c9e4	mov	x14, x12
000000000062c9e8	ldr	w15, [x14, #0x20]
000000000062c9ec	add	x16, x14, #0x8
000000000062c9f0	cmp	w15, w10
000000000062c9f4	csel	x15, x16, x14, lt
000000000062c9f8	csel	x13, x13, x14, lt
000000000062c9fc	ldr	x14, [x15]
000000000062ca00	cbnz	x14, 0x62c9e8
000000000062ca04	cmp	x13, x11
000000000062ca08	b.eq	0x62ca18
000000000062ca0c	ldr	w14, [x13, #0x20]
000000000062ca10	cmp	w14, w10
000000000062ca14	b.le	0x62ca1c
000000000062ca18	ldr	x13, [x20, #0x18]
000000000062ca1c	ldrsb	w14, [x13, #0x3f]
000000000062ca20	tbnz	w14, #0x1f, 0x62ca2c
000000000062ca24	and	x13, x14, #0xff
000000000062ca28	b	0x62ca30
000000000062ca2c	ldr	x13, [x13, #0x30]
000000000062ca30	cmp	w9, w13
000000000062ca34	csel	w9, w9, w13, gt
000000000062ca38	add	w10, w10, #0x1
000000000062ca3c	cmp	w10, w8
000000000062ca40	b.ne	0x62c9dc
000000000062ca44	b	0x62ca4c
000000000062ca48	mov	w9, #0x3
000000000062ca4c	mov	w8, #0xc
000000000062ca50	cmp	w9, #0xc
000000000062ca54	csel	w21, w9, w8, lt
000000000062ca58	sub	w1, w21, #0x2
000000000062ca5c	add	x0, sp, #0x70
000000000062ca60	mov	w2, #0x20
000000000062ca64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000062ca68	add	w8, w21, #0x8
000000000062ca6c	str	x8, [sp, #0x28]
000000000062ca70	ldr	w8, [sp, #0x34]
000000000062ca74	cbz	w8, 0x62cb24
000000000062ca78	add	x19, sp, #0x38
000000000062ca7c	add	x0, sp, #0x38
000000000062ca80	ldr	x1, [sp, #0x28]
000000000062ca84	mov	w2, #0x20
000000000062ca88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000062ca8c	ldrsb	w8, [sp, #0x4f]
000000000062ca90	ldr	x9, [sp, #0x38]
000000000062ca94	cmp	w8, #0x0
000000000062ca98	csel	x1, x9, x19, lt
000000000062ca9c	adrp	x0, 969 ; 0x9f5000
000000000062caa0	add	x0, x0, #0x968
000000000062caa4	bl	__ZN8ccOutputlsEPKc
000000000062caa8	adrp	x1, 781 ; 0x939000
000000000062caac	add	x1, x1, #0x76e ; literal pool for: "          External Internal"
000000000062cab0	bl	__ZN8ccOutputlsEPKc
000000000062cab4	mov	x23, x0
000000000062cab8	ldr	w8, [x0, #0x74]
000000000062cabc	cbnz	w8, 0x62cb14
000000000062cac0	ldr	x8, [x23, #0x78]!
000000000062cac4	ldur	x8, [x8, #-0x18]
000000000062cac8	add	x0, x23, x8
000000000062cacc	add	x8, sp, #0x58
000000000062cad0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000062cad4	adrp	x1, 888 ; 0x9a4000
000000000062cad8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000062cadc	add	x0, sp, #0x58
000000000062cae0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000062cae4	ldr	x8, [x0]
000000000062cae8	ldr	x8, [x8, #0x38]
000000000062caec	mov	w1, #0xa
000000000062caf0	blr	x8
000000000062caf4	mov	x24, x0
000000000062caf8	add	x0, sp, #0x58
000000000062cafc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000062cb00	mov	x0, x23
000000000062cb04	mov	x1, x24
000000000062cb08	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000062cb0c	mov	x0, x23
000000000062cb10	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000062cb14	ldrsb	w8, [sp, #0x4f]
000000000062cb18	tbz	w8, #0x1f, 0x62cb24
000000000062cb1c	ldr	x0, [sp, #0x38]
000000000062cb20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062cb24	adrp	x23, 969 ; 0x9f5000
000000000062cb28	add	x23, x23, #0x968
000000000062cb2c	adrp	x1, 781 ; 0x939000
000000000062cb30	add	x1, x1, #0x757 ; literal pool for: "#Val R# Lab"
000000000062cb34	mov	x0, x23
000000000062cb38	bl	__ZN8ccOutputlsEPKc
000000000062cb3c	ldr	w8, [sp, #0x34]
000000000062cb40	cbz	w8, 0x62cb70
000000000062cb44	ldrsb	w8, [sp, #0x87]
000000000062cb48	ldr	x9, [sp, #0x70]
000000000062cb4c	cmp	w8, #0x0
000000000062cb50	add	x8, sp, #0x70
000000000062cb54	csel	x1, x9, x8, lt
000000000062cb58	adrp	x0, 969 ; 0x9f5000
000000000062cb5c	add	x0, x0, #0x968
000000000062cb60	bl	__ZN8ccOutputlsEPKc
000000000062cb64	adrp	x1, 781 ; 0x939000
000000000062cb68	add	x1, x1, #0x78a ; literal pool for: " Tag Can  Anc Con Anc Con  MF"
000000000062cb6c	bl	__ZN8ccOutputlsEPKc
000000000062cb70	ldr	w8, [x23, #0x74]
000000000062cb74	cbnz	w8, 0x62cbd4
000000000062cb78	mov	x8, x23
000000000062cb7c	ldr	x9, [x8, #0x78]!
000000000062cb80	ldur	x9, [x9, #-0x18]
000000000062cb84	add	x0, x8, x9
000000000062cb88	add	x8, sp, #0x38
000000000062cb8c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000062cb90	adrp	x1, 888 ; 0x9a4000
000000000062cb94	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000062cb98	add	x0, sp, #0x38
000000000062cb9c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000062cba0	ldr	x8, [x0]
000000000062cba4	ldr	x8, [x8, #0x38]
000000000062cba8	mov	w1, #0xa
000000000062cbac	blr	x8
000000000062cbb0	mov	x24, x0
000000000062cbb4	add	x0, sp, #0x38
000000000062cbb8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000062cbbc	add	x25, x23, #0x78
000000000062cbc0	mov	x0, x25
000000000062cbc4	mov	x1, x24
000000000062cbc8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000062cbcc	mov	x0, x25
000000000062cbd0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000062cbd4	ldp	x26, x8, [x20]
000000000062cbd8	sub	x8, x8, x26
000000000062cbdc	lsr	x8, x8, #4
000000000062cbe0	mov	w9, #0xcccd
000000000062cbe4	movk	w9, #0xcccc, lsl #16
000000000062cbe8	mul	w8, w8, w9
000000000062cbec	cmp	w8, #0x1
000000000062cbf0	b.lt	0x62cdd8
000000000062cbf4	mov	x22, #0x0
000000000062cbf8	add	x19, x20, #0x20
000000000062cbfc	adrp	x8, 924 ; 0x9c8000
000000000062cc00	add	x8, x8, #0xec0
000000000062cc04	ldr	x8, [x8, #0x20]
000000000062cc08	str	x8, [sp, #0x20]
000000000062cc0c	mov	w28, #0x50
000000000062cc10	adrp	x24, 781 ; 0x939000
000000000062cc14	add	x24, x24, #0x763 ; literal pool for: "%4d%3d %3s"
000000000062cc18	ldr	x9, [x19]
000000000062cc1c	cbz	x9, 0x62cc54
000000000062cc20	mov	x8, x19
000000000062cc24	ldrsw	x10, [x9, #0x20]
000000000062cc28	add	x11, x9, #0x8
000000000062cc2c	cmp	x22, x10
000000000062cc30	csel	x10, x11, x9, gt
000000000062cc34	csel	x8, x8, x9, gt
000000000062cc38	ldr	x9, [x10]
000000000062cc3c	cbnz	x9, 0x62cc24
000000000062cc40	cmp	x8, x19
000000000062cc44	b.eq	0x62cc54
000000000062cc48	ldrsw	x9, [x8, #0x20]
000000000062cc4c	cmp	x22, x9
000000000062cc50	b.ge	0x62cc58
000000000062cc54	ldr	x8, [x20, #0x18]
000000000062cc58	add	x0, x8, #0x28
000000000062cc5c	add	x8, sp, #0x58
000000000062cc60	mov	x1, x21
000000000062cc64	mov	w2, #0x20
000000000062cc68	mov	w3, #0x2
000000000062cc6c	mov	w4, #0x0
000000000062cc70	bl	__ZN2cs12str_padSidesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEicNS_14csTruncateModeEb
000000000062cc74	add	x0, sp, #0x58
000000000062cc78	mov	x1, x21
000000000062cc7c	mov	w2, #0x0
000000000062cc80	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
000000000062cc84	madd	x27, x22, x28, x26
000000000062cc88	ldr	x8, [x27, #0x8]!
000000000062cc8c	mov	x25, x27
000000000062cc90	ldr	x9, [x25, #0x8]!
; ... (truncated 159 instructions)
```

### `ccRGroupTable::Merge(ccRGroupTable const&, TransferOwnership)`

- **符号原名**：`__ZN13ccRGroupTable5MergeERKS_17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：253 行

```asm
000000000062aa24	sub	sp, sp, #0x100
000000000062aa28	stp	x28, x27, [sp, #0xa0]
000000000062aa2c	stp	x26, x25, [sp, #0xb0]
000000000062aa30	stp	x24, x23, [sp, #0xc0]
000000000062aa34	stp	x22, x21, [sp, #0xd0]
000000000062aa38	stp	x20, x19, [sp, #0xe0]
000000000062aa3c	stp	x29, x30, [sp, #0xf0]
000000000062aa40	add	x29, sp, #0xf0
000000000062aa44	ldp	x8, x9, [x1]
000000000062aa48	sub	x9, x9, x8
000000000062aa4c	asr	x9, x9, #4
000000000062aa50	mov	x10, #-0x3333333333333334
000000000062aa54	movk	x10, #0xcccd
000000000062aa58	mul	x9, x9, x10
000000000062aa5c	cbz	w9, 0x62accc
000000000062aa60	mov	x22, x2
000000000062aa64	mov	x20, x1
000000000062aa68	mov	x19, x0
000000000062aa6c	ldp	x11, x10, [x0]
000000000062aa70	sub	x10, x10, x11
000000000062aa74	lsr	x10, x10, #4
000000000062aa78	mov	w11, #0xcccd
000000000062aa7c	movk	w11, #0xcccc, lsl #16
000000000062aa80	mul	w10, w10, w11
000000000062aa84	cbz	w10, 0x62acec
000000000062aa88	cmp	w9, #0x1
000000000062aa8c	b.lt	0x62acbc
000000000062aa90	mov	x27, #0x0
000000000062aa94	add	x23, x20, #0x20
000000000062aa98	add	x24, x19, #0x10
000000000062aa9c	add	x9, sp, #0x30
000000000062aaa0	add	x11, x9, #0x8
000000000062aaa4	add	x10, x9, #0x20
000000000062aaa8	stp	x10, x11, [sp, #0x20]
000000000062aaac	add	x10, x9, #0x38
000000000062aab0	add	x9, x19, #0x18
000000000062aab4	stp	x9, x10, [sp, #0x10]
000000000062aab8	add	x9, x19, #0x30
000000000062aabc	stp	x24, x9, [sp]
000000000062aac0	mov	w21, #0x50
000000000062aac4	ldr	x10, [x23]
000000000062aac8	cbz	x10, 0x62ab00
000000000062aacc	mov	x9, x23
000000000062aad0	ldrsw	x11, [x10, #0x20]
000000000062aad4	add	x12, x10, #0x8
000000000062aad8	cmp	x27, x11
000000000062aadc	csel	x11, x12, x10, gt
000000000062aae0	csel	x9, x9, x10, gt
000000000062aae4	ldr	x10, [x11]
000000000062aae8	cbnz	x10, 0x62aad0
000000000062aaec	cmp	x9, x23
000000000062aaf0	b.eq	0x62ab00
000000000062aaf4	ldrsw	x10, [x9, #0x20]
000000000062aaf8	cmp	x27, x10
000000000062aafc	b.ge	0x62ab04
000000000062ab00	ldr	x9, [x20, #0x18]
000000000062ab04	madd	x25, x27, x21, x8
000000000062ab08	add	x28, x9, #0x28
000000000062ab0c	mov	x0, x19
000000000062ab10	mov	x1, x28
000000000062ab14	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062ab18	stur	w0, [x29, #-0x6c]
000000000062ab1c	cmn	w0, #0x1
000000000062ab20	b.eq	0x62ab38
000000000062ab24	ldr	x8, [x19]
000000000062ab28	smaddl	x0, w0, w21, x8
000000000062ab2c	mov	x1, x25
000000000062ab30	bl	__ZN8ccRGroup13AppendRValuesERKS_17TransferOwnership
000000000062ab34	b	0x62ac98
000000000062ab38	ldr	x26, [x19, #0x8]
000000000062ab3c	cmp	w22, #0x1
000000000062ab40	b.ne	0x62ac64
000000000062ab44	mov	w21, #0x50
000000000062ab48	mov	x24, x22
000000000062ab4c	ldr	x8, [x19]
000000000062ab50	sub	x8, x26, x8
000000000062ab54	lsr	x8, x8, #4
000000000062ab58	mov	w9, #0xcccd
000000000062ab5c	movk	w9, #0xcccc, lsl #16
000000000062ab60	mul	w8, w8, w9
000000000062ab64	stur	w8, [x29, #-0x6c]
000000000062ab68	add	w8, w8, #0x1
000000000062ab6c	sxtw	x1, w8
000000000062ab70	mov	x0, x19
000000000062ab74	bl	__ZNSt3__16vectorI8ccRGroupNS_9allocatorIS1_EEE6resizeEm
000000000062ab78	ldr	x25, [x19, #0x8]
000000000062ab7c	ldr	x26, [x20]
000000000062ab80	madd	x22, x27, x21, x26
000000000062ab84	ldr	w8, [x22]
000000000062ab88	str	w8, [sp, #0x30]
000000000062ab8c	ldr	x0, [sp, #0x28]
000000000062ab90	stp	xzr, xzr, [x0, #0x8]
000000000062ab94	str	xzr, [x0]
000000000062ab98	ldp	x1, x2, [x22, #0x8]
000000000062ab9c	sub	x8, x2, x1
000000000062aba0	asr	x8, x8, #3
000000000062aba4	mov	x9, #0xfafb
000000000062aba8	movk	x9, #0xfafa, lsl #16
000000000062abac	movk	x9, #0xfafa, lsl #32
000000000062abb0	movk	x9, #0xfafa, lsl #48
000000000062abb4	mul	x3, x8, x9
000000000062abb8	bl	__ZNSt3__16vectorI11ccSuperatomNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000062abbc	ldr	x0, [sp, #0x20]
000000000062abc0	stp	xzr, xzr, [x0, #0x8]
000000000062abc4	str	xzr, [x0]
000000000062abc8	ldp	x1, x2, [x22, #0x20]
000000000062abcc	sub	x8, x2, x1
000000000062abd0	asr	x3, x8, #2
000000000062abd4	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE16__init_with_sizeB8ue170006IPjS5_EEvT_T0_m
000000000062abd8	madd	x8, x27, x21, x26
000000000062abdc	add	x1, x8, #0x38
000000000062abe0	ldr	x0, [sp, #0x18]
000000000062abe4	bl	__ZNSt3__13mapIjNS_6vectorIiNS_9allocatorIiEEEENS_4lessIjEENS2_INS_4pairIKjS4_EEEEEC2B8ue170006ERKSB_
000000000062abe8	sub	x0, x25, #0x50
000000000062abec	add	x1, sp, #0x30
000000000062abf0	bl	__ZN8ccRGroup4swapES_
000000000062abf4	add	x0, sp, #0x30
000000000062abf8	bl	__ZN8ccRGroupD2Ev
000000000062abfc	sub	x8, x29, #0x6c
000000000062ac00	stur	x8, [x29, #-0x60]
000000000062ac04	sub	x1, x29, #0x6c
000000000062ac08	sub	x3, x29, #0x60
000000000062ac0c	sub	x4, x29, #0x68
000000000062ac10	ldr	x0, [sp, #0x10]
000000000062ac14	adrp	x21, 890 ; 0x9a4000
000000000062ac18	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062ac1c	mov	x2, x21
000000000062ac20	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062ac24	add	x0, x0, #0x28
000000000062ac28	mov	x1, x28
000000000062ac2c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000062ac30	ldur	w22, [x29, #-0x6c]
000000000062ac34	stur	x28, [x29, #-0x60]
000000000062ac38	sub	x3, x29, #0x60
000000000062ac3c	sub	x4, x29, #0x68
000000000062ac40	ldr	x0, [sp, #0x8]
000000000062ac44	mov	x1, x28
000000000062ac48	mov	x2, x21
000000000062ac4c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062ac50	str	w22, [x0, #0x38]
000000000062ac54	mov	x22, x24
000000000062ac58	ldr	x24, [sp]
000000000062ac5c	mov	w21, #0x50
000000000062ac60	b	0x62ac98
000000000062ac64	ldr	x8, [x24]
000000000062ac68	cmp	x26, x8
000000000062ac6c	b.eq	0x62ac8c
000000000062ac70	mov	x0, x24
000000000062ac74	mov	x1, x26
000000000062ac78	mov	x2, x25
000000000062ac7c	bl	__ZNSt3__19allocatorI8ccRGroupE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000062ac80	add	x8, x26, #0x50
000000000062ac84	str	x8, [x19, #0x8]
000000000062ac88	b	0x62ac98
000000000062ac8c	mov	x0, x19
000000000062ac90	mov	x1, x25
000000000062ac94	bl	__ZNSt3__16vectorI8ccRGroupNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000062ac98	add	x27, x27, #0x1
000000000062ac9c	ldp	x8, x9, [x20]
000000000062aca0	sub	x9, x9, x8
000000000062aca4	lsr	x9, x9, #4
000000000062aca8	mov	w10, #0xcccd
000000000062acac	movk	w10, #0xcccc, lsl #16
000000000062acb0	mul	w9, w9, w10
000000000062acb4	cmp	x27, w9, sxtw
000000000062acb8	b.lt	0x62aac4
000000000062acbc	cmp	w22, #0x1
000000000062acc0	b.ne	0x62accc
000000000062acc4	mov	x0, x20
000000000062acc8	bl	__ZN13ccRGroupTable5ClearEv
000000000062accc	ldp	x29, x30, [sp, #0xf0]
000000000062acd0	ldp	x20, x19, [sp, #0xe0]
000000000062acd4	ldp	x22, x21, [sp, #0xd0]
000000000062acd8	ldp	x24, x23, [sp, #0xc0]
000000000062acdc	ldp	x26, x25, [sp, #0xb0]
000000000062ace0	ldp	x28, x27, [sp, #0xa0]
000000000062ace4	add	sp, sp, #0x100
000000000062ace8	ret
000000000062acec	mov	x0, x19
000000000062acf0	bl	__ZN13ccRGroupTable5ClearEv
000000000062acf4	cmp	x19, x20
000000000062acf8	b.eq	0x62ad7c
000000000062acfc	mov	x21, x22
000000000062ad00	add	x22, x19, #0x18
000000000062ad04	ldr	x1, [x20, #0x18]
000000000062ad08	add	x23, x20, #0x20
000000000062ad0c	mov	x0, x22
000000000062ad10	mov	x2, x23
000000000062ad14	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SM_
000000000062ad18	add	x0, x19, #0x30
000000000062ad1c	ldr	x1, [x20, #0x30]
000000000062ad20	add	x2, x20, #0x38
000000000062ad24	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SM_
000000000062ad28	ldr	x1, [x20, #0x18]
000000000062ad2c	mov	x0, x22
000000000062ad30	mov	x2, x23
000000000062ad34	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SM_
000000000062ad38	cmp	w21, #0x1
000000000062ad3c	b.eq	0x62ad84
000000000062ad40	ldp	x1, x2, [x20]
000000000062ad44	sub	x8, x2, x1
000000000062ad48	asr	x8, x8, #4
000000000062ad4c	mov	x9, #-0x3333333333333334
000000000062ad50	movk	x9, #0xcccd
000000000062ad54	mul	x3, x8, x9
000000000062ad58	mov	x0, x19
000000000062ad5c	ldp	x29, x30, [sp, #0xf0]
000000000062ad60	ldp	x20, x19, [sp, #0xe0]
000000000062ad64	ldp	x22, x21, [sp, #0xd0]
000000000062ad68	ldp	x24, x23, [sp, #0xc0]
000000000062ad6c	ldp	x26, x25, [sp, #0xb0]
000000000062ad70	ldp	x28, x27, [sp, #0xa0]
000000000062ad74	add	sp, sp, #0x100
000000000062ad78	b	__ZNSt3__16vectorI8ccRGroupNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000062ad7c	cmp	w22, #0x1
000000000062ad80	b.ne	0x62accc
000000000062ad84	ldr	x8, [x19]
000000000062ad88	ldr	x9, [x20]
000000000062ad8c	str	x9, [x19]
000000000062ad90	str	x8, [x20]
000000000062ad94	ldr	x8, [x19, #0x8]
000000000062ad98	ldr	x9, [x20, #0x8]
000000000062ad9c	str	x9, [x19, #0x8]
000000000062ada0	str	x8, [x20, #0x8]
000000000062ada4	ldr	x8, [x19, #0x10]
000000000062ada8	ldr	x9, [x20, #0x10]
000000000062adac	str	x9, [x19, #0x10]
000000000062adb0	str	x8, [x20, #0x10]
000000000062adb4	mov	x0, x20
000000000062adb8	ldp	x29, x30, [sp, #0xf0]
000000000062adbc	ldp	x20, x19, [sp, #0xe0]
000000000062adc0	ldp	x22, x21, [sp, #0xd0]
000000000062adc4	ldp	x24, x23, [sp, #0xc0]
000000000062adc8	ldp	x26, x25, [sp, #0xb0]
000000000062adcc	ldp	x28, x27, [sp, #0xa0]
000000000062add0	add	sp, sp, #0x100
000000000062add4	b	__ZN13ccRGroupTable5ClearEv
000000000062add8	mov	x20, x0
000000000062addc	str	x26, [x19, #0x8]
000000000062ade0	b	0x62ae10
000000000062ade4	mov	x20, x0
000000000062ade8	ldr	x0, [sp, #0x50]
000000000062adec	cbz	x0, 0x62ae00
000000000062adf0	str	x0, [sp, #0x58]
000000000062adf4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062adf8	b	0x62ae00
000000000062adfc	mov	x20, x0
000000000062ae00	ldr	x8, [sp, #0x28]
000000000062ae04	stur	x8, [x29, #-0x60]
000000000062ae08	sub	x0, x29, #0x60
; ... (truncated 3 instructions)
```

### `ccRGroupTable::NormalizeRGroupLabels(ccMolecule&)`

- **符号原名**：`__ZN13ccRGroupTable21NormalizeRGroupLabelsER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：223 行

```asm
000000000062c530	sub	sp, sp, #0xd0
000000000062c534	stp	x28, x27, [sp, #0x70]
000000000062c538	stp	x26, x25, [sp, #0x80]
000000000062c53c	stp	x24, x23, [sp, #0x90]
000000000062c540	stp	x22, x21, [sp, #0xa0]
000000000062c544	stp	x20, x19, [sp, #0xb0]
000000000062c548	stp	x29, x30, [sp, #0xc0]
000000000062c54c	add	x29, sp, #0xc0
000000000062c550	mov	x20, x1
000000000062c554	mov	x19, x0
000000000062c558	add	x8, sp, #0x50
000000000062c55c	add	x8, x8, #0x8
000000000062c560	stp	xzr, xzr, [sp, #0x58]
000000000062c564	stp	xzr, x8, [sp, #0x48]
000000000062c568	add	x8, sp, #0x38
000000000062c56c	add	x8, x8, #0x8
000000000062c570	stp	x8, xzr, [sp, #0x38]
000000000062c574	add	x1, sp, #0x50
000000000062c578	add	x2, sp, #0x38
000000000062c57c	mov	x0, x20
000000000062c580	bl	__ZN13ccRGroupTable27BuildRLabelNormalizationMapERK10ccMoleculeRNSt3__13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESA_NS3_4lessISA_EENS8_INS3_4pairIKSA_SA_EEEEEEPNS4_ISA_5ccSetSC_NS8_INSD_ISE_SJ_EEEEEE
000000000062c584	mov	x22, x19
000000000062c588	ldr	x1, [x22, #0x38]!
000000000062c58c	sub	x0, x22, #0x8
000000000062c590	stp	x19, x0, [sp]
000000000062c594	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062c598	stp	x22, xzr, [x22, #-0x8]
000000000062c59c	str	xzr, [x22, #0x8]
000000000062c5a0	ldur	x19, [x22, #-0x20]
000000000062c5a4	sub	x28, x22, #0x18
000000000062c5a8	cmp	x19, x28
000000000062c5ac	b.eq	0x62c6e8
000000000062c5b0	adrp	x25, 888 ; 0x9a4000
000000000062c5b4	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062c5b8	ldr	w22, [x19, #0x20]
000000000062c5bc	add	x24, x19, #0x28
000000000062c5c0	str	x24, [sp, #0x10]
000000000062c5c4	add	x0, sp, #0x50
000000000062c5c8	add	x3, sp, #0x10
000000000062c5cc	sub	x4, x29, #0x58
000000000062c5d0	mov	x1, x24
000000000062c5d4	mov	x2, x25
000000000062c5d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062c5dc	mov	x23, x0
000000000062c5e0	str	x24, [sp, #0x10]
000000000062c5e4	add	x0, sp, #0x38
000000000062c5e8	add	x3, sp, #0x10
000000000062c5ec	sub	x4, x29, #0x58
000000000062c5f0	mov	x1, x24
000000000062c5f4	mov	x21, x25
000000000062c5f8	mov	x2, x25
000000000062c5fc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000062c600	add	x26, x0, #0x38
000000000062c604	mov	x0, x26
000000000062c608	mov	w1, #-0x1
000000000062c60c	bl	__ZNK5ccSet7NextMemEi
000000000062c610	mov	x27, x0
000000000062c614	add	x25, x23, #0x38
000000000062c618	cmn	w27, #0x1
000000000062c61c	b.eq	0x62c650
000000000062c620	ldr	x8, [x20]
000000000062c624	ldr	x8, [x8, #0x190]
000000000062c628	mov	x0, x20
000000000062c62c	mov	x1, x27
000000000062c630	blr	x8
000000000062c634	mov	x1, x25
000000000062c638	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062c63c	mov	x0, x26
000000000062c640	mov	x1, x27
000000000062c644	bl	__ZNK5ccSet7NextMemEi
000000000062c648	mov	x27, x0
000000000062c64c	b	0x62c618
000000000062c650	mov	x0, x24
000000000062c654	mov	x1, x25
000000000062c658	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000062c65c	ldrsb	w8, [x23, #0x4f]
000000000062c660	tbnz	w8, #0x1f, 0x62c67c
000000000062c664	ldr	q0, [x25]
000000000062c668	str	q0, [sp, #0x10]
000000000062c66c	ldr	x8, [x25, #0x10]
000000000062c670	str	x8, [sp, #0x20]
000000000062c674	mov	x25, x21
000000000062c678	b	0x62c68c
000000000062c67c	ldp	x1, x2, [x23, #0x38]
000000000062c680	add	x0, sp, #0x10
000000000062c684	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000062c688	mov	x25, x21
000000000062c68c	str	w22, [sp, #0x28]
000000000062c690	add	x1, sp, #0x10
000000000062c694	add	x2, sp, #0x10
000000000062c698	ldr	x0, [sp, #0x8]
000000000062c69c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_iEEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062c6a0	ldrsb	w8, [sp, #0x27]
000000000062c6a4	tbz	w8, #0x1f, 0x62c6b0
000000000062c6a8	ldr	x0, [sp, #0x10]
000000000062c6ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c6b0	ldr	x9, [x19, #0x8]
000000000062c6b4	cbz	x9, 0x62c6c8
000000000062c6b8	mov	x8, x9
000000000062c6bc	ldr	x9, [x9]
000000000062c6c0	cbnz	x9, 0x62c6b8
000000000062c6c4	b	0x62c6dc
000000000062c6c8	ldr	x8, [x19, #0x10]
000000000062c6cc	ldr	x9, [x8]
000000000062c6d0	cmp	x9, x19
000000000062c6d4	mov	x19, x8
000000000062c6d8	b.ne	0x62c6c8
000000000062c6dc	mov	x19, x8
000000000062c6e0	cmp	x8, x28
000000000062c6e4	b.ne	0x62c5b8
000000000062c6e8	ldr	x9, [sp]
000000000062c6ec	ldp	x9, x8, [x9]
000000000062c6f0	sub	x10, x8, x9
000000000062c6f4	lsr	x10, x10, #4
000000000062c6f8	mov	w11, #0xcccd
000000000062c6fc	movk	w11, #0xcccc, lsl #16
000000000062c700	mul	w10, w10, w11
000000000062c704	cmp	w10, #0x1
000000000062c708	b.lt	0x62c818
000000000062c70c	mov	x24, #0x0
000000000062c710	mov	w26, #0xfafb
000000000062c714	movk	w26, #0xfafa, lsl #16
000000000062c718	mov	w27, #0x198
000000000062c71c	adrp	x20, 888 ; 0x9a4000
000000000062c720	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062c724	mov	w10, #0x50
000000000062c728	madd	x28, x24, x10, x9
000000000062c72c	ldr	x10, [x28, #0x8]!
000000000062c730	mov	x25, x28
000000000062c734	ldr	x11, [x25, #0x8]!
000000000062c738	sub	x11, x11, x10
000000000062c73c	lsr	x11, x11, #3
000000000062c740	mul	w11, w11, w26
000000000062c744	cmp	w11, #0x1
000000000062c748	b.lt	0x62c7f8
000000000062c74c	mov	x19, #0x0
000000000062c750	mov	w21, #0x0
000000000062c754	madd	x8, x19, x27, x10
000000000062c758	add	x22, x8, #0x60
000000000062c75c	ldr	x8, [x22]
000000000062c760	ldr	x8, [x8, #0x130]
000000000062c764	mov	x0, x22
000000000062c768	blr	x8
000000000062c76c	cmp	w21, w0
000000000062c770	b.ge	0x62c7d0
000000000062c774	ldr	x8, [x22]
000000000062c778	ldr	x8, [x8, #0x190]
000000000062c77c	mov	x0, x22
000000000062c780	mov	x1, x21
000000000062c784	blr	x8
000000000062c788	mov	x23, x0
000000000062c78c	ldr	w8, [x0, #0x14]
000000000062c790	cmp	w8, #0xe5
000000000062c794	b.ne	0x62c7c8
000000000062c798	mov	x0, x23
000000000062c79c	bl	__ZNK6ccAtom8GetLabelEv
000000000062c7a0	mov	x1, x0
000000000062c7a4	str	x0, [sp, #0x10]
000000000062c7a8	add	x0, sp, #0x50
000000000062c7ac	add	x3, sp, #0x10
000000000062c7b0	sub	x4, x29, #0x58
000000000062c7b4	mov	x2, x20
000000000062c7b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062c7bc	add	x1, x0, #0x38
000000000062c7c0	mov	x0, x23
000000000062c7c4	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062c7c8	add	w21, w21, #0x1
000000000062c7cc	b	0x62c75c
000000000062c7d0	add	x19, x19, #0x1
000000000062c7d4	ldr	x8, [x25]
000000000062c7d8	ldr	x10, [x28]
000000000062c7dc	sub	x8, x8, x10
000000000062c7e0	lsr	x8, x8, #3
000000000062c7e4	mul	w8, w8, w26
000000000062c7e8	cmp	x19, w8, sxtw
000000000062c7ec	b.lt	0x62c750
000000000062c7f0	ldr	x9, [sp]
000000000062c7f4	ldp	x9, x8, [x9]
000000000062c7f8	add	x24, x24, #0x1
000000000062c7fc	sub	x10, x8, x9
000000000062c800	lsr	x10, x10, #4
000000000062c804	mov	w11, #0xcccd
000000000062c808	movk	w11, #0xcccc, lsl #16
000000000062c80c	mul	w10, w10, w11
000000000062c810	cmp	x24, w10, sxtw
000000000062c814	b.lt	0x62c724
000000000062c818	ldr	x1, [sp, #0x40]
000000000062c81c	add	x0, sp, #0x38
000000000062c820	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000062c824	ldr	x1, [sp, #0x58]
000000000062c828	add	x0, sp, #0x50
000000000062c82c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062c830	ldp	x29, x30, [sp, #0xc0]
000000000062c834	ldp	x20, x19, [sp, #0xb0]
000000000062c838	ldp	x22, x21, [sp, #0xa0]
000000000062c83c	ldp	x24, x23, [sp, #0x90]
000000000062c840	ldp	x26, x25, [sp, #0x80]
000000000062c844	ldp	x28, x27, [sp, #0x70]
000000000062c848	add	sp, sp, #0xd0
000000000062c84c	ret
000000000062c850	b	0x62c888
000000000062c854	b	0x62c888
000000000062c858	mov	x19, x0
000000000062c85c	ldrsb	w8, [sp, #0x27]
000000000062c860	tbz	w8, #0x1f, 0x62c88c
000000000062c864	ldr	x0, [sp, #0x10]
000000000062c868	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c86c	b	0x62c88c
000000000062c870	b	0x62c888
000000000062c874	b	0x62c888
000000000062c878	b	0x62c888
000000000062c87c	b	0x62c888
000000000062c880	b	0x62c888
000000000062c884	b	0x62c888
000000000062c888	mov	x19, x0
000000000062c88c	ldr	x1, [sp, #0x40]
000000000062c890	add	x0, sp, #0x38
000000000062c894	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000062c898	ldr	x1, [sp, #0x58]
000000000062c89c	add	x0, sp, #0x50
000000000062c8a0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062c8a4	mov	x0, x19
000000000062c8a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::DeleteRGroupsAndRenameHigherLabels(ccMolecule&, ccSet const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>*)`

- **符号原名**：`__ZN13ccRGroupTable34DeleteRGroupsAndRenameHigherLabelsER10ccMoleculeRK5ccSetPNSt3__13mapINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEESC_NS5_4lessISC_EENSA_INS5_4pairIKSC_SC_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：215 行

```asm
000000000062be80	sub	sp, sp, #0x150
000000000062be84	stp	x28, x27, [sp, #0xf0]
000000000062be88	stp	x26, x25, [sp, #0x100]
000000000062be8c	stp	x24, x23, [sp, #0x110]
000000000062be90	stp	x22, x21, [sp, #0x120]
000000000062be94	stp	x20, x19, [sp, #0x130]
000000000062be98	stp	x29, x30, [sp, #0x140]
000000000062be9c	add	x29, sp, #0x140
000000000062bea0	mov	x22, x2
000000000062bea4	stp	x1, x3, [sp, #0x8]
000000000062bea8	mov	x23, x0
000000000062beac	sub	x8, x29, #0x80
000000000062beb0	add	x9, x8, #0x8
000000000062beb4	stp	xzr, xzr, [x29, #-0x78]
000000000062beb8	stp	xzr, x9, [x29, #-0x88]
000000000062bebc	cmp	x3, #0x0
000000000062bec0	csel	x21, x8, x3, eq
000000000062bec4	sub	x8, x29, #0x98
000000000062bec8	add	x28, x8, #0x8
000000000062becc	stp	x28, xzr, [x29, #-0x98]
000000000062bed0	mov	x0, x2
000000000062bed4	mov	w1, #-0x1
000000000062bed8	bl	__ZNK5ccSet7NextMemEi
000000000062bedc	mov	x24, x0
000000000062bee0	add	x19, x23, #0x20
000000000062bee4	add	x20, sp, #0x50
000000000062bee8	adrp	x25, 889 ; 0x9a4000
000000000062beec	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062bef0	cmn	w24, #0x1
000000000062bef4	b.eq	0x62bfac
000000000062bef8	ldr	x9, [x19]
000000000062befc	cbz	x9, 0x62bf34
000000000062bf00	mov	x8, x19
000000000062bf04	ldr	w10, [x9, #0x20]
000000000062bf08	add	x11, x9, #0x8
000000000062bf0c	cmp	w10, w24
000000000062bf10	csel	x10, x11, x9, lt
000000000062bf14	csel	x8, x8, x9, lt
000000000062bf18	ldr	x9, [x10]
000000000062bf1c	cbnz	x9, 0x62bf04
000000000062bf20	cmp	x8, x19
000000000062bf24	b.eq	0x62bf34
000000000062bf28	ldr	w9, [x8, #0x20]
000000000062bf2c	cmp	w9, w24
000000000062bf30	b.le	0x62bf38
000000000062bf34	ldr	x8, [x23, #0x18]
000000000062bf38	add	x0, x8, #0x28
000000000062bf3c	stp	xzr, xzr, [sp, #0x50]
000000000062bf40	str	xzr, [sp, #0x60]
000000000062bf44	add	x1, sp, #0x50
000000000062bf48	add	x2, sp, #0x18
000000000062bf4c	bl	__ZN8ccRGroup11ParseRLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_Ri
000000000062bf50	ldr	w26, [sp, #0x18]
000000000062bf54	cmn	w26, #0x1
000000000062bf58	b.eq	0x62bf88
000000000062bf5c	str	x20, [sp, #0x30]
000000000062bf60	sub	x0, x29, #0x98
000000000062bf64	add	x1, sp, #0x50
000000000062bf68	add	x3, sp, #0x30
000000000062bf6c	sub	x4, x29, #0x60
000000000062bf70	mov	x2, x25
000000000062bf74	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000062bf78	add	x0, x0, #0x38
000000000062bf7c	mov	x1, x26
000000000062bf80	mov	w2, #0x1
000000000062bf84	bl	__ZN5ccSet6SetMemEib
000000000062bf88	ldrsb	w8, [sp, #0x67]
000000000062bf8c	tbz	w8, #0x1f, 0x62bf98
000000000062bf90	ldr	x0, [sp, #0x50]
000000000062bf94	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062bf98	mov	x0, x22
000000000062bf9c	mov	x1, x24
000000000062bfa0	bl	__ZNK5ccSet7NextMemEi
000000000062bfa4	mov	x24, x0
000000000062bfa8	b	0x62bef0
000000000062bfac	ldur	x19, [x29, #-0x98]
000000000062bfb0	cmp	x19, x28
000000000062bfb4	b.eq	0x62c0e4
000000000062bfb8	add	x20, sp, #0x30
000000000062bfbc	adrp	x24, 889 ; 0x9a4000
000000000062bfc0	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062bfc4	add	x1, x19, #0x38
000000000062bfc8	add	x0, sp, #0x50
000000000062bfcc	bl	__ZN5ccSetC1ERKS_
000000000062bfd0	add	x25, x19, #0x20
000000000062bfd4	mov	w8, #-0x1
000000000062bfd8	str	w8, [sp, #0x4c]
000000000062bfdc	add	x0, sp, #0x50
000000000062bfe0	add	x1, sp, #0x4c
000000000062bfe4	add	x2, sp, #0x48
000000000062bfe8	bl	__Z20ccGetNextRegionInSetRK5ccSetRiS2_
000000000062bfec	cbz	w0, 0x62c0a4
000000000062bff0	ldp	w8, w26, [sp, #0x48]
000000000062bff4	add	w27, w8, #0x1
000000000062bff8	mov	x0, x22
000000000062bffc	mov	x1, x27
000000000062c000	bl	__ZNK5ccSet5IsMemEi
000000000062c004	tbnz	w0, #0x0, 0x62bfdc
000000000062c008	add	x8, sp, #0x30
000000000062c00c	mov	x0, x25
000000000062c010	mov	x1, x27
000000000062c014	bl	__ZN8ccRGroup15SynthesizeLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000062c018	add	x1, sp, #0x30
000000000062c01c	mov	x0, x23
000000000062c020	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062c024	cmn	w0, #0x1
000000000062c028	b.eq	0x62c090
000000000062c02c	add	x8, sp, #0x18
000000000062c030	mov	x0, x25
000000000062c034	mov	x1, x26
000000000062c038	bl	__ZN8ccRGroup15SynthesizeLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000062c03c	stur	x20, [x29, #-0x60]
000000000062c040	add	x1, sp, #0x30
000000000062c044	sub	x3, x29, #0x60
000000000062c048	sub	x4, x29, #0x68
000000000062c04c	mov	x0, x21
000000000062c050	mov	x2, x24
000000000062c054	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062c058	add	x0, x0, #0x38
000000000062c05c	add	x1, sp, #0x18
000000000062c060	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000062c064	ldrsb	w8, [sp, #0x2f]
000000000062c068	tbz	w8, #0x1f, 0x62c074
000000000062c06c	ldr	x0, [sp, #0x18]
000000000062c070	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c074	ldrsb	w8, [sp, #0x47]
000000000062c078	tbz	w8, #0x1f, 0x62c084
000000000062c07c	ldr	x0, [sp, #0x30]
000000000062c080	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c084	add	w26, w26, #0x1
000000000062c088	add	w27, w27, #0x1
000000000062c08c	b	0x62bff8
000000000062c090	ldrsb	w8, [sp, #0x47]
000000000062c094	tbz	w8, #0x1f, 0x62bfdc
000000000062c098	ldr	x0, [sp, #0x30]
000000000062c09c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c0a0	b	0x62bfdc
000000000062c0a4	add	x0, sp, #0x50
000000000062c0a8	bl	__ZN5ccSetD1Ev
000000000062c0ac	ldr	x9, [x19, #0x8]
000000000062c0b0	cbz	x9, 0x62c0c4
000000000062c0b4	mov	x8, x9
000000000062c0b8	ldr	x9, [x9]
000000000062c0bc	cbnz	x9, 0x62c0b4
000000000062c0c0	b	0x62c0d8
000000000062c0c4	ldr	x8, [x19, #0x10]
000000000062c0c8	ldr	x9, [x8]
000000000062c0cc	cmp	x9, x19
000000000062c0d0	mov	x19, x8
000000000062c0d4	b.ne	0x62c0c4
000000000062c0d8	mov	x19, x8
000000000062c0dc	cmp	x8, x28
000000000062c0e0	b.ne	0x62bfc4
000000000062c0e4	mov	x0, x23
000000000062c0e8	mov	x1, x22
000000000062c0ec	bl	__ZN13ccRGroupTable13DeleteRGroupsERK5ccSet
000000000062c0f0	sub	x8, x29, #0x80
000000000062c0f4	ldr	x9, [sp, #0x10]
000000000062c0f8	cmp	x9, #0x0
000000000062c0fc	csel	x8, x8, x9, eq
000000000062c100	ldr	x8, [x8, #0x10]
000000000062c104	cbz	x8, 0x62c114
000000000062c108	ldr	x0, [sp, #0x8]
000000000062c10c	mov	x1, x21
000000000062c110	bl	__Z20ccRenameRGroup_ByMapR10ccMoleculeRKNSt3__13mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_NS1_4lessIS8_EENS6_INS1_4pairIKS8_S8_EEEEEE
000000000062c114	ldur	x1, [x29, #-0x90]
000000000062c118	sub	x0, x29, #0x98
000000000062c11c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000062c120	ldur	x1, [x29, #-0x78]
000000000062c124	sub	x0, x29, #0x80
000000000062c128	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062c12c	ldp	x29, x30, [sp, #0x140]
000000000062c130	ldp	x20, x19, [sp, #0x130]
000000000062c134	ldp	x22, x21, [sp, #0x120]
000000000062c138	ldp	x24, x23, [sp, #0x110]
000000000062c13c	ldp	x26, x25, [sp, #0x100]
000000000062c140	ldp	x28, x27, [sp, #0xf0]
000000000062c144	add	sp, sp, #0x150
000000000062c148	ret
000000000062c14c	b	0x62c154
000000000062c150	b	0x62c154
000000000062c154	mov	x19, x0
000000000062c158	b	0x62c1bc
000000000062c15c	mov	x19, x0
000000000062c160	ldrsb	w8, [sp, #0x67]
000000000062c164	tbz	w8, #0x1f, 0x62c1bc
000000000062c168	ldr	x0, [sp, #0x50]
000000000062c16c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c170	b	0x62c1bc
000000000062c174	b	0x62c188
000000000062c178	b	0x62c17c
000000000062c17c	mov	x19, x0
000000000062c180	b	0x62c1a4
000000000062c184	b	0x62c188
000000000062c188	mov	x19, x0
000000000062c18c	b	0x62c1b4
000000000062c190	mov	x19, x0
000000000062c194	ldrsb	w8, [sp, #0x2f]
000000000062c198	tbz	w8, #0x1f, 0x62c1a4
000000000062c19c	ldr	x0, [sp, #0x18]
000000000062c1a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c1a4	ldrsb	w8, [sp, #0x47]
000000000062c1a8	tbz	w8, #0x1f, 0x62c1b4
000000000062c1ac	ldr	x0, [sp, #0x30]
000000000062c1b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c1b4	add	x0, sp, #0x50
000000000062c1b8	bl	__ZN5ccSetD1Ev
000000000062c1bc	ldur	x1, [x29, #-0x90]
000000000062c1c0	sub	x0, x29, #0x98
000000000062c1c4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000062c1c8	ldur	x1, [x29, #-0x78]
000000000062c1cc	sub	x0, x29, #0x80
000000000062c1d0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062c1d4	mov	x0, x19
000000000062c1d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::SwapRGroups(int, int)`

- **符号原名**：`__ZN13ccRGroupTable11SwapRGroupsEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：149 行

```asm
000000000062d028	sub	sp, sp, #0xb0
000000000062d02c	stp	x26, x25, [sp, #0x60]
000000000062d030	stp	x24, x23, [sp, #0x70]
000000000062d034	stp	x22, x21, [sp, #0x80]
000000000062d038	stp	x20, x19, [sp, #0x90]
000000000062d03c	stp	x29, x30, [sp, #0xa0]
000000000062d040	add	x29, sp, #0xa0
000000000062d044	tbnz	w1, #0x1f, 0x62d220
000000000062d048	mov	x20, x2
000000000062d04c	tbnz	w2, #0x1f, 0x62d220
000000000062d050	mov	x21, x1
000000000062d054	mov	x19, x0
000000000062d058	mov	w23, w1
000000000062d05c	ldp	x24, x8, [x0]
000000000062d060	sub	x8, x8, x24
000000000062d064	asr	x8, x8, #4
000000000062d068	mov	x9, #-0x3333333333333334
000000000062d06c	movk	x9, #0xcccd
000000000062d070	mul	x8, x8, x9
000000000062d074	cmp	x8, x23
000000000062d078	b.ls	0x62d220
000000000062d07c	cmp	x8, w20, uxtw
000000000062d080	b.ls	0x62d220
000000000062d084	mov	w8, #0x50
000000000062d088	madd	x26, x23, x8, x24
000000000062d08c	ldr	w8, [x26]
000000000062d090	str	w8, [sp, #0x8]
000000000062d094	add	x25, sp, #0x8
000000000062d098	add	x22, x25, #0x8
000000000062d09c	stp	xzr, xzr, [sp, #0x18]
000000000062d0a0	str	xzr, [sp, #0x10]
000000000062d0a4	ldp	x1, x2, [x26, #0x8]
000000000062d0a8	sub	x8, x2, x1
000000000062d0ac	asr	x8, x8, #3
000000000062d0b0	mov	x9, #0xfafb
000000000062d0b4	movk	x9, #0xfafa, lsl #16
000000000062d0b8	movk	x9, #0xfafa, lsl #32
000000000062d0bc	movk	x9, #0xfafa, lsl #48
000000000062d0c0	mul	x3, x8, x9
000000000062d0c4	mov	x0, x22
000000000062d0c8	bl	__ZNSt3__16vectorI11ccSuperatomNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000062d0cc	add	x0, x25, #0x20
000000000062d0d0	stp	xzr, xzr, [sp, #0x30]
000000000062d0d4	str	xzr, [sp, #0x28]
000000000062d0d8	ldp	x1, x2, [x26, #0x20]
000000000062d0dc	sub	x8, x2, x1
000000000062d0e0	asr	x3, x8, #2
000000000062d0e4	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE16__init_with_sizeB8ue170006IPjS5_EEvT_T0_m
000000000062d0e8	add	x0, x25, #0x38
000000000062d0ec	mov	w8, #0x50
000000000062d0f0	madd	x8, x23, x8, x24
000000000062d0f4	add	x1, x8, #0x38
000000000062d0f8	bl	__ZNSt3__13mapIjNS_6vectorIiNS_9allocatorIiEEEENS_4lessIjEENS2_INS_4pairIKjS4_EEEEEC2B8ue170006ERKSB_
000000000062d0fc	mov	w22, w20
000000000062d100	ldr	x24, [x19]
000000000062d104	mov	w8, #0x50
000000000062d108	mul	x9, x22, x8
000000000062d10c	mul	x8, x23, x8
000000000062d110	ldr	w9, [x24, x9]
000000000062d114	str	w9, [x24, x8]
000000000062d118	cmp	w21, w20
000000000062d11c	b.eq	0x62d194
000000000062d120	mov	w8, #0x50
000000000062d124	madd	x9, x22, x8, x24
000000000062d128	madd	x8, x23, x8, x24
000000000062d12c	add	x0, x8, #0x8
000000000062d130	ldp	x1, x2, [x9, #0x8]
000000000062d134	sub	x8, x2, x1
000000000062d138	asr	x8, x8, #3
000000000062d13c	mov	x9, #0xfafb
000000000062d140	movk	x9, #0xfafa, lsl #16
000000000062d144	movk	x9, #0xfafa, lsl #32
000000000062d148	movk	x9, #0xfafa, lsl #48
000000000062d14c	mul	x3, x8, x9
000000000062d150	bl	__ZNSt3__16vectorI11ccSuperatomNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000062d154	mov	w8, #0x50
000000000062d158	madd	x9, x22, x8, x24
000000000062d15c	madd	x8, x23, x8, x24
000000000062d160	add	x0, x8, #0x20
000000000062d164	ldp	x1, x2, [x9, #0x20]
000000000062d168	sub	x8, x2, x1
000000000062d16c	asr	x3, x8, #2
000000000062d170	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE18__assign_with_sizeB8ue170006IPjS5_EEvT_T0_l
000000000062d174	mov	w8, #0x50
000000000062d178	madd	x9, x22, x8, x24
000000000062d17c	madd	x8, x23, x8, x24
000000000062d180	add	x0, x8, #0x38
000000000062d184	ldr	x1, [x9, #0x38]
000000000062d188	add	x2, x9, #0x40
000000000062d18c	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIjS6_NS_4lessIjEELb1EEENS3_IS6_EEE14__assign_multiINS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEEEvT_SK_
000000000062d190	ldr	x24, [x19]
000000000062d194	mov	w8, #0x50
000000000062d198	madd	x8, x22, x8, x24
000000000062d19c	ldr	w9, [sp, #0x8]
000000000062d1a0	str	w9, [x8]
000000000062d1a4	add	x9, sp, #0x8
000000000062d1a8	cmp	x8, x9
000000000062d1ac	b.eq	0x62d218
000000000062d1b0	mov	w8, #0x50
000000000062d1b4	madd	x8, x22, x8, x24
000000000062d1b8	add	x0, x8, #0x8
000000000062d1bc	ldp	x1, x2, [sp, #0x10]
000000000062d1c0	sub	x8, x2, x1
000000000062d1c4	asr	x8, x8, #3
000000000062d1c8	mov	x9, #0xfafb
000000000062d1cc	movk	x9, #0xfafa, lsl #16
000000000062d1d0	movk	x9, #0xfafa, lsl #32
000000000062d1d4	movk	x9, #0xfafa, lsl #48
000000000062d1d8	mul	x3, x8, x9
000000000062d1dc	bl	__ZNSt3__16vectorI11ccSuperatomNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000062d1e0	mov	w8, #0x50
000000000062d1e4	madd	x8, x22, x8, x24
000000000062d1e8	add	x0, x8, #0x20
000000000062d1ec	ldp	x1, x2, [sp, #0x28]
000000000062d1f0	sub	x8, x2, x1
000000000062d1f4	asr	x3, x8, #2
000000000062d1f8	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE18__assign_with_sizeB8ue170006IPjS5_EEvT_T0_l
000000000062d1fc	mov	w8, #0x50
000000000062d200	madd	x8, x22, x8, x24
000000000062d204	add	x0, x8, #0x38
000000000062d208	ldr	x1, [sp, #0x40]
000000000062d20c	add	x8, sp, #0x8
000000000062d210	add	x2, x8, #0x40
000000000062d214	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIjS6_NS_4lessIjEELb1EEENS3_IS6_EEE14__assign_multiINS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEEEvT_SK_
000000000062d218	add	x0, sp, #0x8
000000000062d21c	bl	__ZN8ccRGroupD2Ev
000000000062d220	ldp	x29, x30, [sp, #0xa0]
000000000062d224	ldp	x20, x19, [sp, #0x90]
000000000062d228	ldp	x22, x21, [sp, #0x80]
000000000062d22c	ldp	x24, x23, [sp, #0x70]
000000000062d230	ldp	x26, x25, [sp, #0x60]
000000000062d234	add	sp, sp, #0xb0
000000000062d238	ret
000000000062d23c	mov	x19, x0
000000000062d240	ldr	x0, [sp, #0x28]
000000000062d244	cbz	x0, 0x62d258
000000000062d248	str	x0, [sp, #0x30]
000000000062d24c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062d250	b	0x62d258
000000000062d254	mov	x19, x0
000000000062d258	stur	x22, [x29, #-0x48]
000000000062d25c	sub	x0, x29, #0x48
000000000062d260	bl	__ZNSt3__16vectorI11ccSuperatomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000062d264	b	0x62d274
000000000062d268	mov	x19, x0
000000000062d26c	add	x0, sp, #0x8
000000000062d270	bl	__ZN8ccRGroupD2Ev
000000000062d274	mov	x0, x19
000000000062d278	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::FindOrCreateRGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13ccRGroupTable18FindOrCreateRGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
000000000062b2a0	sub	sp, sp, #0x80
000000000062b2a4	stp	x22, x21, [sp, #0x50]
000000000062b2a8	stp	x20, x19, [sp, #0x60]
000000000062b2ac	stp	x29, x30, [sp, #0x70]
000000000062b2b0	add	x29, sp, #0x70
000000000062b2b4	mov	x19, x0
000000000062b2b8	ldrb	w8, [x1, #0x17]
000000000062b2bc	sxtb	w9, w8
000000000062b2c0	ldr	x10, [x1, #0x8]
000000000062b2c4	cmp	w9, #0x0
000000000062b2c8	csel	x8, x10, x8, lt
000000000062b2cc	cbz	x8, 0x62b324
000000000062b2d0	mov	x20, x1
000000000062b2d4	mov	x0, x19
000000000062b2d8	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062b2dc	tbz	w0, #0x1f, 0x62b44c
000000000062b2e0	add	x21, x19, #0x18
000000000062b2e4	ldp	x9, x8, [x19]
000000000062b2e8	sub	x8, x8, x9
000000000062b2ec	lsr	x8, x8, #4
000000000062b2f0	mov	w9, #0xcccd
000000000062b2f4	movk	w9, #0xcccc, lsl #16
000000000062b2f8	mul	w8, w8, w9
000000000062b2fc	str	w8, [sp]
000000000062b300	mov	x8, sp
000000000062b304	add	x0, x8, #0x8
000000000062b308	ldrsb	w8, [x20, #0x17]
000000000062b30c	tbnz	w8, #0x1f, 0x62b358
000000000062b310	ldr	q0, [x20]
000000000062b314	str	q0, [x0]
000000000062b318	ldr	x8, [x20, #0x10]
000000000062b31c	str	x8, [x0, #0x10]
000000000062b320	b	0x62b360
000000000062b324	adrp	x1, 746 ; 0x915000
000000000062b328	add	x1, x1, #0x3cf ; literal pool for: "R"
000000000062b32c	mov	x0, sp
000000000062b330	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062b334	mov	x1, sp
000000000062b338	mov	x0, x19
000000000062b33c	bl	__ZN13ccRGroupTable18FindOrCreateRGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062b340	mov	x19, x0
000000000062b344	ldrsb	w8, [sp, #0x17]
000000000062b348	tbz	w8, #0x1f, 0x62b45c
000000000062b34c	ldr	x0, [sp]
000000000062b350	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b354	b	0x62b45c
000000000062b358	ldp	x1, x2, [x20]
000000000062b35c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000062b360	mov	x1, sp
000000000062b364	mov	x2, sp
000000000062b368	mov	x0, x21
000000000062b36c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJNS_4pairIiS7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062b370	ldrsb	w8, [sp, #0x1f]
000000000062b374	tbz	w8, #0x1f, 0x62b380
000000000062b378	ldr	x0, [sp, #0x8]
000000000062b37c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b380	add	x21, x19, #0x30
000000000062b384	ldp	x9, x8, [x19]
000000000062b388	sub	x8, x8, x9
000000000062b38c	lsr	x8, x8, #4
000000000062b390	mov	w9, #0xcccd
000000000062b394	movk	w9, #0xcccc, lsl #16
000000000062b398	mul	w22, w8, w9
000000000062b39c	ldrsb	w8, [x20, #0x17]
000000000062b3a0	tbnz	w8, #0x1f, 0x62b3b8
000000000062b3a4	ldr	q0, [x20]
000000000062b3a8	str	q0, [sp]
000000000062b3ac	ldr	x8, [x20, #0x10]
000000000062b3b0	str	x8, [sp, #0x10]
000000000062b3b4	b	0x62b3c4
000000000062b3b8	ldp	x1, x2, [x20]
000000000062b3bc	mov	x0, sp
000000000062b3c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000062b3c4	str	w22, [sp, #0x18]
000000000062b3c8	mov	x1, sp
000000000062b3cc	mov	x2, sp
000000000062b3d0	mov	x0, x21
000000000062b3d4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_iEEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062b3d8	ldrsb	w8, [sp, #0x17]
000000000062b3dc	tbz	w8, #0x1f, 0x62b3e8
000000000062b3e0	ldr	x0, [sp]
000000000062b3e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b3e8	str	wzr, [sp]
000000000062b3ec	mov	x8, sp
000000000062b3f0	add	x8, x8, #0x40
000000000062b3f4	stp	xzr, xzr, [sp, #0x40]
000000000062b3f8	movi.2d	v0, #0000000000000000
000000000062b3fc	stur	q0, [sp, #0x8]
000000000062b400	stur	q0, [sp, #0x18]
000000000062b404	stur	q0, [sp, #0x28]
000000000062b408	str	x8, [sp, #0x38]
000000000062b40c	mov	x0, x19
000000000062b410	ldr	x8, [x0, #0x10]!
000000000062b414	ldur	x21, [x0, #-0x8]
000000000062b418	cmp	x21, x8
000000000062b41c	b.hs	0x62b438
000000000062b420	mov	x2, sp
000000000062b424	mov	x1, x21
000000000062b428	bl	__ZNSt3__19allocatorI8ccRGroupE9constructB8ue170006IS1_JS1_EEEvPT_DpOT0_
000000000062b42c	add	x8, x21, #0x50
000000000062b430	str	x8, [x19, #0x8]
000000000062b434	b	0x62b444
000000000062b438	mov	x1, sp
000000000062b43c	mov	x0, x19
000000000062b440	bl	__ZNSt3__16vectorI8ccRGroupNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
000000000062b444	mov	x0, sp
000000000062b448	bl	__ZN8ccRGroupD2Ev
000000000062b44c	mov	x0, x19
000000000062b450	mov	x1, x20
000000000062b454	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062b458	mov	x19, x0
000000000062b45c	mov	x0, x19
000000000062b460	ldp	x29, x30, [sp, #0x70]
000000000062b464	ldp	x20, x19, [sp, #0x60]
000000000062b468	ldp	x22, x21, [sp, #0x50]
000000000062b46c	add	sp, sp, #0x80
000000000062b470	ret
000000000062b474	mov	x20, x0
000000000062b478	b	0x62b484
000000000062b47c	mov	x20, x0
000000000062b480	str	x21, [x19, #0x8]
000000000062b484	mov	x0, sp
000000000062b488	bl	__ZN8ccRGroupD2Ev
000000000062b48c	b	0x62b4bc
000000000062b490	b	0x62b4a8
000000000062b494	mov	x20, x0
000000000062b498	ldrsb	w8, [sp, #0x1f]
000000000062b49c	tbz	w8, #0x1f, 0x62b4bc
000000000062b4a0	ldr	x0, [sp, #0x8]
000000000062b4a4	b	0x62b4b8
000000000062b4a8	mov	x20, x0
000000000062b4ac	ldrsb	w8, [sp, #0x17]
000000000062b4b0	tbz	w8, #0x1f, 0x62b4bc
000000000062b4b4	ldr	x0, [sp]
000000000062b4b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b4bc	mov	x0, x20
000000000062b4c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::RenameRGroup_ByMap(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)`

- **符号原名**：`__ZN13ccRGroupTable18RenameRGroup_ByMapERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_NS0_4lessIS7_EENS5_INS0_4pairIKS7_S7_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
000000000062b86c	sub	sp, sp, #0x80
000000000062b870	stp	x28, x27, [sp, #0x20]
000000000062b874	stp	x26, x25, [sp, #0x30]
000000000062b878	stp	x24, x23, [sp, #0x40]
000000000062b87c	stp	x22, x21, [sp, #0x50]
000000000062b880	stp	x20, x19, [sp, #0x60]
000000000062b884	stp	x29, x30, [sp, #0x70]
000000000062b888	add	x29, sp, #0x70
000000000062b88c	mov	x19, x1
000000000062b890	mov	x20, x0
000000000062b894	ldr	x28, [x0, #0x18]
000000000062b898	add	x26, x0, #0x20
000000000062b89c	cmp	x28, x26
000000000062b8a0	b.eq	0x62b97c
000000000062b8a4	add	x27, x19, #0x8
000000000062b8a8	add	x21, x20, #0x30
000000000062b8ac	add	x24, x28, #0x28
000000000062b8b0	mov	x0, x19
000000000062b8b4	mov	x1, x24
000000000062b8b8	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000062b8bc	cmp	x27, x0
000000000062b8c0	b.eq	0x62b944
000000000062b8c4	mov	x22, x0
000000000062b8c8	add	x25, x0, #0x20
000000000062b8cc	add	x23, x0, #0x38
000000000062b8d0	mov	x0, x24
000000000062b8d4	mov	x1, x23
000000000062b8d8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000062b8dc	mov	x0, x21
000000000062b8e0	mov	x1, x25
000000000062b8e4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000062b8e8	mov	x1, x0
000000000062b8ec	mov	x0, x21
000000000062b8f0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
000000000062b8f4	ldrsb	w8, [x22, #0x4f]
000000000062b8f8	tbnz	w8, #0x1f, 0x62b910
000000000062b8fc	ldr	q0, [x23]
000000000062b900	str	q0, [sp]
000000000062b904	ldr	x8, [x23, #0x10]
000000000062b908	str	x8, [sp, #0x10]
000000000062b90c	b	0x62b91c
000000000062b910	ldp	x1, x2, [x22, #0x38]
000000000062b914	mov	x0, sp
000000000062b918	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000062b91c	ldr	w8, [x28, #0x20]
000000000062b920	str	w8, [sp, #0x18]
000000000062b924	mov	x1, sp
000000000062b928	mov	x2, sp
000000000062b92c	mov	x0, x21
000000000062b930	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_iEEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062b934	ldrsb	w8, [sp, #0x17]
000000000062b938	tbz	w8, #0x1f, 0x62b944
000000000062b93c	ldr	x0, [sp]
000000000062b940	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b944	ldr	x9, [x28, #0x8]
000000000062b948	cbz	x9, 0x62b95c
000000000062b94c	mov	x8, x9
000000000062b950	ldr	x9, [x9]
000000000062b954	cbnz	x9, 0x62b94c
000000000062b958	b	0x62b970
000000000062b95c	ldr	x8, [x28, #0x10]
000000000062b960	ldr	x9, [x8]
000000000062b964	cmp	x9, x28
000000000062b968	mov	x28, x8
000000000062b96c	b.ne	0x62b95c
000000000062b970	mov	x28, x8
000000000062b974	cmp	x8, x26
000000000062b978	b.ne	0x62b8ac
000000000062b97c	ldp	x9, x8, [x20]
000000000062b980	sub	x10, x8, x9
000000000062b984	lsr	x10, x10, #4
000000000062b988	mov	w21, #0xcccd
000000000062b98c	movk	w21, #0xcccc, lsl #16
000000000062b990	mul	w10, w10, w21
000000000062b994	cmp	w10, #0x1
000000000062b998	b.lt	0x62ba24
000000000062b99c	mov	x22, #0x0
000000000062b9a0	mov	w23, #0x50
000000000062b9a4	mov	w24, #0xfafb
000000000062b9a8	movk	w24, #0xfafa, lsl #16
000000000062b9ac	madd	x25, x22, x23, x9
000000000062b9b0	ldr	x10, [x25, #0x8]!
000000000062b9b4	mov	x26, x25
000000000062b9b8	ldr	x11, [x26, #0x8]!
000000000062b9bc	sub	x11, x11, x10
000000000062b9c0	lsr	x11, x11, #3
000000000062b9c4	mul	w11, w11, w24
000000000062b9c8	cmp	w11, #0x1
000000000062b9cc	b.lt	0x62ba0c
000000000062b9d0	mov	x27, #0x0
000000000062b9d4	mov	w28, #0x60
000000000062b9d8	add	x0, x10, x28
000000000062b9dc	mov	x1, x19
000000000062b9e0	bl	__Z20ccRenameRGroup_ByMapR10ccMoleculeRKNSt3__13mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_NS1_4lessIS8_EENS6_INS1_4pairIKS8_S8_EEEEEE
000000000062b9e4	add	x27, x27, #0x1
000000000062b9e8	ldr	x8, [x26]
000000000062b9ec	ldr	x10, [x25]
000000000062b9f0	sub	x8, x8, x10
000000000062b9f4	lsr	x8, x8, #3
000000000062b9f8	mul	w8, w8, w24
000000000062b9fc	add	x28, x28, #0x198
000000000062ba00	cmp	x27, w8, sxtw
000000000062ba04	b.lt	0x62b9d8
000000000062ba08	ldp	x9, x8, [x20]
000000000062ba0c	add	x22, x22, #0x1
000000000062ba10	sub	x10, x8, x9
000000000062ba14	lsr	x10, x10, #4
000000000062ba18	mul	w10, w10, w21
000000000062ba1c	cmp	x22, w10, sxtw
000000000062ba20	b.lt	0x62b9ac
000000000062ba24	ldp	x29, x30, [sp, #0x70]
000000000062ba28	ldp	x20, x19, [sp, #0x60]
000000000062ba2c	ldp	x22, x21, [sp, #0x50]
000000000062ba30	ldp	x24, x23, [sp, #0x40]
000000000062ba34	ldp	x26, x25, [sp, #0x30]
000000000062ba38	ldp	x28, x27, [sp, #0x20]
000000000062ba3c	add	sp, sp, #0x80
000000000062ba40	ret
000000000062ba44	mov	x19, x0
000000000062ba48	ldrsb	w8, [sp, #0x17]
000000000062ba4c	tbz	w8, #0x1f, 0x62ba58
000000000062ba50	ldr	x0, [sp]
000000000062ba54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062ba58	mov	x0, x19
000000000062ba5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::BuildRLabelNormalizationMap(ccMolecule const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, ccSet, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, ccSet>>>*)`

- **符号原名**：`__ZN13ccRGroupTable27BuildRLabelNormalizationMapERK10ccMoleculeRNSt3__13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESA_NS3_4lessISA_EENS8_INS3_4pairIKSA_SA_EEEEEEPNS4_ISA_5ccSetSC_NS8_INSD_ISE_SJ_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
000000000062c33c	sub	sp, sp, #0xb0
000000000062c340	stp	x26, x25, [sp, #0x60]
000000000062c344	stp	x24, x23, [sp, #0x70]
000000000062c348	stp	x22, x21, [sp, #0x80]
000000000062c34c	stp	x20, x19, [sp, #0x90]
000000000062c350	stp	x29, x30, [sp, #0xa0]
000000000062c354	add	x29, sp, #0xa0
000000000062c358	mov	x20, x2
000000000062c35c	mov	x19, x1
000000000062c360	mov	x21, x0
000000000062c364	mov	w22, #0x0
000000000062c368	add	x8, sp, #0x40
000000000062c36c	add	x25, x8, #0x8
000000000062c370	stp	xzr, xzr, [sp, #0x48]
000000000062c374	str	x25, [sp, #0x40]
000000000062c378	cmp	x2, #0x0
000000000062c37c	csel	x23, x8, x2, eq
000000000062c380	adrp	x24, 888 ; 0x9a4000
000000000062c384	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062c388	ldr	x8, [x21]
000000000062c38c	ldr	x8, [x8, #0x130]
000000000062c390	mov	x0, x21
000000000062c394	blr	x8
000000000062c398	cmp	w22, w0
000000000062c39c	b.ge	0x62c3f8
000000000062c3a0	ldr	x8, [x21]
000000000062c3a4	ldr	x8, [x8, #0x198]
000000000062c3a8	mov	x0, x21
000000000062c3ac	mov	x1, x22
000000000062c3b0	blr	x8
000000000062c3b4	ldr	w8, [x0, #0x14]
000000000062c3b8	cmp	w8, #0xe5
000000000062c3bc	b.ne	0x62c3f0
000000000062c3c0	bl	__ZNK6ccAtom8GetLabelEv
000000000062c3c4	mov	x1, x0
000000000062c3c8	str	x0, [sp, #0x20]
000000000062c3cc	add	x3, sp, #0x20
000000000062c3d0	add	x4, sp, #0x8
000000000062c3d4	mov	x0, x23
000000000062c3d8	mov	x2, x24
000000000062c3dc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000062c3e0	add	x0, x0, #0x38
000000000062c3e4	mov	x1, x22
000000000062c3e8	mov	w2, #0x1
000000000062c3ec	bl	__ZN5ccSet6SetMemEib
000000000062c3f0	add	w22, w22, #0x1
000000000062c3f4	b	0x62c388
000000000062c3f8	stp	xzr, xzr, [sp, #0x20]
000000000062c3fc	str	xzr, [sp, #0x30]
000000000062c400	ldr	x24, [x23]
000000000062c404	add	x8, x20, #0x8
000000000062c408	cmp	x20, #0x0
000000000062c40c	csel	x23, x25, x8, eq
000000000062c410	cmp	x24, x23
000000000062c414	b.eq	0x62c4d0
000000000062c418	mov	w20, #0x1
000000000062c41c	adrp	x21, 747 ; 0x917000
000000000062c420	add	x21, x21, #0x32f ; literal pool for: "R%d"
000000000062c424	adrp	x22, 888 ; 0x9a4000
000000000062c428	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062c42c	add	x8, sp, #0x8
000000000062c430	mov	x0, x20
000000000062c434	mov	x1, x21
000000000062c438	bl	__ZN2cs8NumToStrEiPKc
000000000062c43c	ldrsb	w8, [sp, #0x37]
000000000062c440	tbz	w8, #0x1f, 0x62c44c
000000000062c444	ldr	x0, [sp, #0x20]
000000000062c448	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c44c	ldur	q0, [sp, #0x8]
000000000062c450	str	q0, [sp, #0x20]
000000000062c454	ldr	x8, [sp, #0x18]
000000000062c458	str	x8, [sp, #0x30]
000000000062c45c	add	x1, x24, #0x20
000000000062c460	str	x1, [sp, #0x8]
000000000062c464	add	x3, sp, #0x8
000000000062c468	sub	x4, x29, #0x48
000000000062c46c	mov	x0, x19
000000000062c470	mov	x2, x22
000000000062c474	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062c478	add	x0, x0, #0x38
000000000062c47c	add	x1, sp, #0x20
000000000062c480	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000062c484	ldr	x9, [x24, #0x8]
000000000062c488	cbz	x9, 0x62c49c
000000000062c48c	mov	x8, x9
000000000062c490	ldr	x9, [x9]
000000000062c494	cbnz	x9, 0x62c48c
000000000062c498	b	0x62c4b0
000000000062c49c	ldr	x8, [x24, #0x10]
000000000062c4a0	ldr	x9, [x8]
000000000062c4a4	cmp	x9, x24
000000000062c4a8	mov	x24, x8
000000000062c4ac	b.ne	0x62c49c
000000000062c4b0	add	w20, w20, #0x1
000000000062c4b4	mov	x24, x8
000000000062c4b8	cmp	x8, x23
000000000062c4bc	b.ne	0x62c42c
000000000062c4c0	ldrsb	w8, [sp, #0x37]
000000000062c4c4	tbz	w8, #0x1f, 0x62c4d0
000000000062c4c8	ldr	x0, [sp, #0x20]
000000000062c4cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c4d0	ldr	x1, [sp, #0x48]
000000000062c4d4	add	x0, sp, #0x40
000000000062c4d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000062c4dc	ldp	x29, x30, [sp, #0xa0]
000000000062c4e0	ldp	x20, x19, [sp, #0x90]
000000000062c4e4	ldp	x22, x21, [sp, #0x80]
000000000062c4e8	ldp	x24, x23, [sp, #0x70]
000000000062c4ec	ldp	x26, x25, [sp, #0x60]
000000000062c4f0	add	sp, sp, #0xb0
000000000062c4f4	ret
000000000062c4f8	b	0x62c500
000000000062c4fc	b	0x62c518
000000000062c500	mov	x19, x0
000000000062c504	ldrsb	w8, [sp, #0x37]
000000000062c508	tbz	w8, #0x1f, 0x62c51c
000000000062c50c	ldr	x0, [sp, #0x20]
000000000062c510	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062c514	b	0x62c51c
000000000062c518	mov	x19, x0
000000000062c51c	ldr	x1, [sp, #0x48]
000000000062c520	add	x0, sp, #0x40
000000000062c524	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000062c528	mov	x0, x19
000000000062c52c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::DeleteRGroup(int)`

- **符号原名**：`__ZN13ccRGroupTable12DeleteRGroupEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：115 行

```asm
000000000062b550	sub	sp, sp, #0x80
000000000062b554	stp	x28, x27, [sp, #0x20]
000000000062b558	stp	x26, x25, [sp, #0x30]
000000000062b55c	stp	x24, x23, [sp, #0x40]
000000000062b560	stp	x22, x21, [sp, #0x50]
000000000062b564	stp	x20, x19, [sp, #0x60]
000000000062b568	stp	x29, x30, [sp, #0x70]
000000000062b56c	add	x29, sp, #0x70
000000000062b570	mov	x20, x1
000000000062b574	mov	x19, x0
000000000062b578	mov	w8, #0x50
000000000062b57c	ldp	x9, x2, [x0]
000000000062b580	smaddl	x3, w1, w8, x9
000000000062b584	add	x1, x3, #0x50
000000000062b588	add	x0, sp, #0x8
000000000062b58c	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IP8ccRGroupS5_S5_EENS_4pairIT_T1_EES7_T0_S8_
000000000062b590	mov	x21, x1
000000000062b594	ldr	x0, [x19, #0x8]
000000000062b598	cmp	x0, x1
000000000062b59c	b.eq	0x62b5b0
000000000062b5a0	sub	x0, x0, #0x50
000000000062b5a4	bl	__ZN8ccRGroupD2Ev
000000000062b5a8	cmp	x0, x21
000000000062b5ac	b.ne	0x62b5a0
000000000062b5b0	mov	x26, x19
000000000062b5b4	ldr	x8, [x26, #0x20]!
000000000062b5b8	stur	x21, [x26, #-0x18]
000000000062b5bc	sub	x21, x26, #0x8
000000000062b5c0	cbz	x8, 0x62b5f8
000000000062b5c4	mov	x23, x26
000000000062b5c8	ldr	w9, [x8, #0x20]
000000000062b5cc	add	x10, x8, #0x8
000000000062b5d0	cmp	w9, w20
000000000062b5d4	csel	x9, x10, x8, lt
000000000062b5d8	csel	x23, x23, x8, lt
000000000062b5dc	ldr	x8, [x9]
000000000062b5e0	cbnz	x8, 0x62b5c8
000000000062b5e4	cmp	x23, x26
000000000062b5e8	b.eq	0x62b5f8
000000000062b5ec	ldr	w8, [x23, #0x20]
000000000062b5f0	cmp	w8, w20
000000000062b5f4	b.le	0x62b5fc
000000000062b5f8	mov	x23, x26
000000000062b5fc	add	x22, x19, #0x30
000000000062b600	add	x1, x23, #0x28
000000000062b604	mov	x0, x22
000000000062b608	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000062b60c	mov	x1, x0
000000000062b610	mov	x0, x22
000000000062b614	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
000000000062b618	mov	x0, x21
000000000062b61c	mov	x1, x23
000000000062b620	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
000000000062b624	ldp	x9, x8, [x19]
000000000062b628	sub	x8, x8, x9
000000000062b62c	lsr	x8, x8, #4
000000000062b630	mov	w27, #0xcccd
000000000062b634	movk	w27, #0xcccc, lsl #16
000000000062b638	mul	w8, w8, w27
000000000062b63c	cmp	w8, w20
000000000062b640	b.le	0x62b6fc
000000000062b644	adrp	x23, 889 ; 0x9a4000
000000000062b648	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062b64c	add	w28, w20, #0x1
000000000062b650	ldr	x8, [x26]
000000000062b654	cbz	x8, 0x62b68c
000000000062b658	mov	x24, x26
000000000062b65c	ldr	w9, [x8, #0x20]
000000000062b660	add	x10, x8, #0x8
000000000062b664	cmp	w9, w20
000000000062b668	csel	x9, x8, x10, gt
000000000062b66c	csel	x24, x8, x24, gt
000000000062b670	ldr	x8, [x9]
000000000062b674	cbnz	x8, 0x62b65c
000000000062b678	cmp	x24, x26
000000000062b67c	b.eq	0x62b68c
000000000062b680	ldr	w8, [x24, #0x20]
000000000062b684	cmp	w28, w8
000000000062b688	b.ge	0x62b690
000000000062b68c	mov	x24, x26
000000000062b690	add	x1, x24, #0x28
000000000062b694	mov	x0, x22
000000000062b698	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000062b69c	add	x25, x0, #0x20
000000000062b6a0	str	w20, [x0, #0x38]
000000000062b6a4	mov	x0, x21
000000000062b6a8	mov	x1, x24
000000000062b6ac	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
000000000062b6b0	str	w20, [sp, #0x4]
000000000062b6b4	add	x8, sp, #0x4
000000000062b6b8	str	x8, [sp, #0x18]
000000000062b6bc	add	x1, sp, #0x4
000000000062b6c0	add	x3, sp, #0x18
000000000062b6c4	add	x4, sp, #0x10
000000000062b6c8	mov	x0, x21
000000000062b6cc	mov	x2, x23
000000000062b6d0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062b6d4	add	x0, x0, #0x28
000000000062b6d8	mov	x1, x25
000000000062b6dc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000062b6e0	ldp	x9, x8, [x19]
000000000062b6e4	sub	x8, x8, x9
000000000062b6e8	lsr	x8, x8, #4
000000000062b6ec	mul	w8, w8, w27
000000000062b6f0	mov	x20, x28
000000000062b6f4	cmp	w28, w8
000000000062b6f8	b.lt	0x62b64c
000000000062b6fc	ldp	x29, x30, [sp, #0x70]
000000000062b700	ldp	x20, x19, [sp, #0x60]
000000000062b704	ldp	x22, x21, [sp, #0x50]
000000000062b708	ldp	x24, x23, [sp, #0x40]
000000000062b70c	ldp	x26, x25, [sp, #0x30]
000000000062b710	ldp	x28, x27, [sp, #0x20]
000000000062b714	add	sp, sp, #0x80
000000000062b718	ret
```

### `ccRGroupTable::RenameRGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN13ccRGroupTable12RenameRGroupENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
000000000062bb48	sub	sp, sp, #0x80
000000000062bb4c	stp	x22, x21, [sp, #0x50]
000000000062bb50	stp	x20, x19, [sp, #0x60]
000000000062bb54	stp	x29, x30, [sp, #0x70]
000000000062bb58	add	x29, sp, #0x70
000000000062bb5c	mov	x20, x2
000000000062bb60	mov	x21, x1
000000000062bb64	mov	x19, x0
000000000062bb68	ldrsb	w8, [x1, #0x17]
000000000062bb6c	tbnz	w8, #0x1f, 0x62bc18
000000000062bb70	and	x8, x8, #0xff
000000000062bb74	cbnz	x8, 0x62bb88
000000000062bb78	adrp	x1, 746 ; 0x915000
000000000062bb7c	add	x1, x1, #0x3cf ; literal pool for: "R"
000000000062bb80	mov	x0, x21
000000000062bb84	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000062bb88	ldrsb	w9, [x20, #0x17]
000000000062bb8c	tbnz	w9, #0x1f, 0x62bc24
000000000062bb90	and	x8, x9, #0xff
000000000062bb94	cbnz	x8, 0x62bbac
000000000062bb98	adrp	x1, 746 ; 0x915000
000000000062bb9c	add	x1, x1, #0x3cf ; literal pool for: "R"
000000000062bba0	mov	x0, x20
000000000062bba4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000062bba8	ldrb	w9, [x20, #0x17]
000000000062bbac	ldrb	w8, [x21, #0x17]
000000000062bbb0	sxtb	w10, w8
000000000062bbb4	ldr	x11, [x21, #0x8]
000000000062bbb8	cmp	w10, #0x0
000000000062bbbc	csel	x2, x11, x8, lt
000000000062bbc0	sxtb	w10, w9
000000000062bbc4	ldr	x11, [x20, #0x8]
000000000062bbc8	and	x9, x9, #0xff
000000000062bbcc	cmp	w10, #0x0
000000000062bbd0	csel	x9, x11, x9, lt
000000000062bbd4	cmp	x2, x9
000000000062bbd8	b.ne	0x62bc3c
000000000062bbdc	ldr	x9, [x20]
000000000062bbe0	cmp	w10, #0x0
000000000062bbe4	csel	x1, x9, x20, lt
000000000062bbe8	tbnz	w8, #0x7, 0x62bc30
000000000062bbec	cbz	x2, 0x62bca4
000000000062bbf0	mov	x9, x21
000000000062bbf4	ldrb	w10, [x9]
000000000062bbf8	ldrb	w11, [x1]
000000000062bbfc	cmp	w10, w11
000000000062bc00	b.ne	0x62bc3c
000000000062bc04	add	x9, x9, #0x1
000000000062bc08	add	x1, x1, #0x1
000000000062bc0c	subs	x8, x8, #0x1
000000000062bc10	b.ne	0x62bbf4
000000000062bc14	b	0x62bca4
000000000062bc18	ldr	x8, [x21, #0x8]
000000000062bc1c	cbnz	x8, 0x62bb88
000000000062bc20	b	0x62bb78
000000000062bc24	ldr	x8, [x20, #0x8]
000000000062bc28	cbnz	x8, 0x62bbac
000000000062bc2c	b	0x62bb98
000000000062bc30	ldr	x0, [x21]
000000000062bc34	bl	0x88967c ; symbol stub for: _memcmp
000000000062bc38	cbz	w0, 0x62bca4
000000000062bc3c	add	x8, sp, #0x38
000000000062bc40	stp	xzr, xzr, [sp, #0x40]
000000000062bc44	add	x8, x8, #0x8
000000000062bc48	str	x8, [sp, #0x38]
000000000062bc4c	add	x0, sp, #0x8
000000000062bc50	mov	x1, x21
000000000062bc54	mov	x2, x20
000000000062bc58	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006IRS6_S9_LPv0EEEOT_OT0_
000000000062bc5c	add	x0, sp, #0x38
000000000062bc60	add	x1, sp, #0x8
000000000062bc64	add	x2, sp, #0x8
000000000062bc68	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062bc6c	ldrsb	w8, [sp, #0x37]
000000000062bc70	tbz	w8, #0x1f, 0x62bc7c
000000000062bc74	ldr	x0, [sp, #0x20]
000000000062bc78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062bc7c	ldrsb	w8, [sp, #0x1f]
000000000062bc80	tbz	w8, #0x1f, 0x62bc8c
000000000062bc84	ldr	x0, [sp, #0x8]
000000000062bc88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062bc8c	add	x1, sp, #0x38
000000000062bc90	mov	x0, x19
000000000062bc94	bl	__ZN13ccRGroupTable18RenameRGroup_ByMapERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_NS0_4lessIS7_EENS5_INS0_4pairIKS7_S7_EEEEEE
000000000062bc98	ldr	x1, [sp, #0x40]
000000000062bc9c	add	x0, sp, #0x38
000000000062bca0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062bca4	ldp	x29, x30, [sp, #0x70]
000000000062bca8	ldp	x20, x19, [sp, #0x60]
000000000062bcac	ldp	x22, x21, [sp, #0x50]
000000000062bcb0	add	sp, sp, #0x80
000000000062bcb4	ret
000000000062bcb8	b	0x62bccc
000000000062bcbc	mov	x19, x0
000000000062bcc0	add	x0, sp, #0x8
000000000062bcc4	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_ED1Ev
000000000062bcc8	b	0x62bcd0
000000000062bccc	mov	x19, x0
000000000062bcd0	ldr	x1, [sp, #0x40]
000000000062bcd4	add	x0, sp, #0x38
000000000062bcd8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062bcdc	mov	x0, x19
000000000062bce0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::CreateUnusedRLabel() const`

- **符号原名**：`__ZNK13ccRGroupTable18CreateUnusedRLabelEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
000000000062b71c	sub	sp, sp, #0x50
000000000062b720	stp	x22, x21, [sp, #0x20]
000000000062b724	stp	x20, x19, [sp, #0x30]
000000000062b728	stp	x29, x30, [sp, #0x40]
000000000062b72c	add	x29, sp, #0x40
000000000062b730	mov	x19, x8
000000000062b734	ldp	x9, x8, [x0]
000000000062b738	sub	x8, x8, x9
000000000062b73c	lsr	x8, x8, #4
000000000062b740	mov	w9, #0xcccd
000000000062b744	movk	w9, #0xcccc, lsl #16
000000000062b748	mul	w8, w8, w9
000000000062b74c	cbz	w8, 0x62b814
000000000062b750	mov	x20, x0
000000000062b754	mov	x9, x0
000000000062b758	ldr	x10, [x9, #0x20]!
000000000062b75c	cbz	x10, 0x62b794
000000000062b760	mov	x8, x9
000000000062b764	ldr	w11, [x10, #0x20]
000000000062b768	add	x12, x10, #0x8
000000000062b76c	cmp	w11, #0x0
000000000062b770	csel	x11, x12, x10, lt
000000000062b774	csel	x8, x8, x10, lt
000000000062b778	ldr	x10, [x11]
000000000062b77c	cbnz	x10, 0x62b764
000000000062b780	cmp	x8, x9
000000000062b784	b.eq	0x62b794
000000000062b788	ldr	w9, [x8, #0x20]
000000000062b78c	cmp	w9, #0x1
000000000062b790	b.lt	0x62b798
000000000062b794	ldr	x8, [x20, #0x18]
000000000062b798	add	x0, x8, #0x28
000000000062b79c	stp	xzr, xzr, [sp, #0x8]
000000000062b7a0	str	xzr, [sp, #0x18]
000000000062b7a4	add	x1, sp, #0x8
000000000062b7a8	add	x2, sp, #0x4
000000000062b7ac	bl	__ZN8ccRGroup11ParseRLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_Ri
000000000062b7b0	ldr	w8, [sp, #0x4]
000000000062b7b4	add	w21, w8, #0x1
000000000062b7b8	add	x0, sp, #0x8
000000000062b7bc	mov	x8, x19
000000000062b7c0	mov	x1, x21
000000000062b7c4	bl	__ZN8ccRGroup15SynthesizeLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000062b7c8	mov	x0, x20
000000000062b7cc	mov	x1, x19
000000000062b7d0	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062b7d4	cmn	w0, #0x1
000000000062b7d8	b.eq	0x62b7f0
000000000062b7dc	ldrsb	w8, [x19, #0x17]
000000000062b7e0	tbz	w8, #0x1f, 0x62b7b8
000000000062b7e4	ldr	x0, [x19]
000000000062b7e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b7ec	b	0x62b7b8
000000000062b7f0	ldrsb	w8, [sp, #0x1f]
000000000062b7f4	tbz	w8, #0x1f, 0x62b800
000000000062b7f8	ldr	x0, [sp, #0x8]
000000000062b7fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b800	ldp	x29, x30, [sp, #0x40]
000000000062b804	ldp	x20, x19, [sp, #0x30]
000000000062b808	ldp	x22, x21, [sp, #0x20]
000000000062b80c	add	sp, sp, #0x50
000000000062b810	ret
000000000062b814	adrp	x1, 765 ; 0x928000
000000000062b818	add	x1, x1, #0x1d1 ; literal pool for: "R1"
000000000062b81c	mov	x0, x19
000000000062b820	ldp	x29, x30, [sp, #0x40]
000000000062b824	ldp	x20, x19, [sp, #0x30]
000000000062b828	ldp	x22, x21, [sp, #0x20]
000000000062b82c	add	sp, sp, #0x50
000000000062b830	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062b834	b	0x62b850
000000000062b838	mov	x20, x0
000000000062b83c	ldrsb	w8, [x19, #0x17]
000000000062b840	tbz	w8, #0x1f, 0x62b854
000000000062b844	ldr	x0, [x19]
000000000062b848	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b84c	b	0x62b854
000000000062b850	mov	x20, x0
000000000062b854	ldrsb	w8, [sp, #0x1f]
000000000062b858	tbz	w8, #0x1f, 0x62b864
000000000062b85c	ldr	x0, [sp, #0x8]
000000000062b860	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b864	mov	x0, x20
000000000062b868	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::InternalToLabel(ccSet const&) const`

- **符号原名**：`__ZNK13ccRGroupTable15InternalToLabelERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
000000000062b10c	stp	x26, x25, [sp, #-0x50]!
000000000062b110	stp	x24, x23, [sp, #0x10]
000000000062b114	stp	x22, x21, [sp, #0x20]
000000000062b118	stp	x20, x19, [sp, #0x30]
000000000062b11c	stp	x29, x30, [sp, #0x40]
000000000062b120	add	x29, sp, #0x40
000000000062b124	mov	x20, x1
000000000062b128	mov	x21, x0
000000000062b12c	mov	x19, x8
000000000062b130	stp	xzr, xzr, [x8]
000000000062b134	str	xzr, [x8, #0x10]
000000000062b138	mov	x0, x1
000000000062b13c	mov	w1, #-0x1
000000000062b140	bl	__ZNK5ccSet7NextMemEi
000000000062b144	mov	x22, x0
000000000062b148	add	x24, x21, #0x20
000000000062b14c	adrp	x23, 748 ; 0x917000
000000000062b150	add	x23, x23, #0x859 ; literal pool for: ","
000000000062b154	cmn	w22, #0x1
000000000062b158	b.eq	0x62b1f8
000000000062b15c	ldr	x8, [x24]
000000000062b160	cbz	x8, 0x62b198
000000000062b164	mov	x25, x24
000000000062b168	ldr	w9, [x8, #0x20]
000000000062b16c	add	x10, x8, #0x8
000000000062b170	cmp	w9, w22
000000000062b174	csel	x9, x10, x8, lt
000000000062b178	csel	x25, x25, x8, lt
000000000062b17c	ldr	x8, [x9]
000000000062b180	cbnz	x8, 0x62b168
000000000062b184	cmp	x25, x24
000000000062b188	b.eq	0x62b198
000000000062b18c	ldr	w8, [x25, #0x20]
000000000062b190	cmp	w8, w22
000000000062b194	b.le	0x62b19c
000000000062b198	ldr	x25, [x21, #0x18]
000000000062b19c	ldrb	w8, [x19, #0x17]
000000000062b1a0	sxtb	w9, w8
000000000062b1a4	ldr	x10, [x19, #0x8]
000000000062b1a8	cmp	w9, #0x0
000000000062b1ac	csel	x8, x10, x8, lt
000000000062b1b0	cbz	x8, 0x62b1c0
000000000062b1b4	mov	x0, x19
000000000062b1b8	mov	x1, x23
000000000062b1bc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000062b1c0	add	x8, x25, #0x28
000000000062b1c4	ldrb	w9, [x25, #0x3f]
000000000062b1c8	sxtb	w10, w9
000000000062b1cc	ldp	x11, x12, [x25, #0x28]
000000000062b1d0	cmp	w10, #0x0
000000000062b1d4	csel	x1, x11, x8, lt
000000000062b1d8	csel	x2, x12, x9, lt
000000000062b1dc	mov	x0, x19
000000000062b1e0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000062b1e4	mov	x0, x20
000000000062b1e8	mov	x1, x22
000000000062b1ec	bl	__ZNK5ccSet7NextMemEi
000000000062b1f0	mov	x22, x0
000000000062b1f4	b	0x62b154
000000000062b1f8	ldp	x29, x30, [sp, #0x40]
000000000062b1fc	ldp	x20, x19, [sp, #0x30]
000000000062b200	ldp	x22, x21, [sp, #0x20]
000000000062b204	ldp	x24, x23, [sp, #0x10]
000000000062b208	ldp	x26, x25, [sp], #0x50
000000000062b20c	ret
000000000062b210	mov	x20, x0
000000000062b214	ldrsb	w8, [x19, #0x17]
000000000062b218	tbz	w8, #0x1f, 0x62b224
000000000062b21c	ldr	x0, [x19]
000000000062b220	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b224	mov	x0, x20
000000000062b228	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::IsValid(ccMoleculeOrReaction const*, ccErr**) const`

- **符号原名**：`__ZNK13ccRGroupTable7IsValidEPK20ccMoleculeOrReactionPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
000000000062cf10	stp	x26, x25, [sp, #-0x50]!
000000000062cf14	stp	x24, x23, [sp, #0x10]
000000000062cf18	stp	x22, x21, [sp, #0x20]
000000000062cf1c	stp	x20, x19, [sp, #0x30]
000000000062cf20	stp	x29, x30, [sp, #0x40]
000000000062cf24	add	x29, sp, #0x40
000000000062cf28	ldp	x22, x8, [x0]
000000000062cf2c	sub	x8, x8, x22
000000000062cf30	lsr	x8, x8, #4
000000000062cf34	mov	w9, #0xcccd
000000000062cf38	movk	w9, #0xcccc, lsl #16
000000000062cf3c	mul	w8, w8, w9
000000000062cf40	ldr	x9, [x0, #0x40]
000000000062cf44	cmp	w8, w9
000000000062cf48	b.ne	0x62d00c
000000000062cf4c	mov	x21, x0
000000000062cf50	ldr	x10, [x0, #0x28]
000000000062cf54	cmp	x9, x10
000000000062cf58	b.ne	0x62d00c
000000000062cf5c	cmp	w8, #0x1
000000000062cf60	b.lt	0x62d004
000000000062cf64	mov	x19, x2
000000000062cf68	mov	x20, x1
000000000062cf6c	mov	x23, #0x0
000000000062cf70	add	x24, x21, #0x20
000000000062cf74	mov	w25, #0x50
000000000062cf78	mov	w26, #0xcccd
000000000062cf7c	movk	w26, #0xcccc, lsl #16
000000000062cf80	ldr	x9, [x24]
000000000062cf84	cbz	x9, 0x62cfbc
000000000062cf88	mov	x8, x24
000000000062cf8c	ldrsw	x10, [x9, #0x20]
000000000062cf90	add	x11, x9, #0x8
000000000062cf94	cmp	x23, x10
000000000062cf98	csel	x10, x11, x9, gt
000000000062cf9c	csel	x8, x8, x9, gt
000000000062cfa0	ldr	x9, [x10]
000000000062cfa4	cbnz	x9, 0x62cf8c
000000000062cfa8	cmp	x8, x24
000000000062cfac	b.eq	0x62cfbc
000000000062cfb0	ldrsw	x9, [x8, #0x20]
000000000062cfb4	cmp	x23, x9
000000000062cfb8	b.ge	0x62cfc0
000000000062cfbc	ldr	x8, [x21, #0x18]
000000000062cfc0	add	x1, x8, #0x28
000000000062cfc4	mov	x0, x21
000000000062cfc8	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062cfcc	cmp	x23, w0, uxtw
000000000062cfd0	b.ne	0x62d00c
000000000062cfd4	madd	x0, x23, x25, x22
000000000062cfd8	mov	x1, x20
000000000062cfdc	mov	x2, x19
000000000062cfe0	bl	__ZNK8ccRGroup7IsValidEPK20ccMoleculeOrReactionPP5ccErr
000000000062cfe4	tbz	w0, #0x0, 0x62d00c
000000000062cfe8	add	x23, x23, #0x1
000000000062cfec	ldp	x22, x8, [x21]
000000000062cff0	sub	x8, x8, x22
000000000062cff4	lsr	x8, x8, #4
000000000062cff8	mul	w8, w8, w26
000000000062cffc	cmp	x23, w8, sxtw
000000000062d000	b.lt	0x62cf80
000000000062d004	mov	w0, #0x1
000000000062d008	b	0x62d010
000000000062d00c	mov	w0, #0x0
000000000062d010	ldp	x29, x30, [sp, #0x40]
000000000062d014	ldp	x20, x19, [sp, #0x30]
000000000062d018	ldp	x22, x21, [sp, #0x20]
000000000062d01c	ldp	x24, x23, [sp, #0x10]
000000000062d020	ldp	x26, x25, [sp], #0x50
000000000062d024	ret
```

### `ccRGroupTable::LabelToInternal(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000062b010	sub	sp, sp, #0x40
000000000062b014	stp	x20, x19, [sp, #0x20]
000000000062b018	stp	x29, x30, [sp, #0x30]
000000000062b01c	add	x29, sp, #0x30
000000000062b020	mov	x19, x0
000000000062b024	ldrb	w8, [x1, #0x17]
000000000062b028	sxtb	w9, w8
000000000062b02c	ldr	x10, [x1, #0x8]
000000000062b030	cmp	w9, #0x0
000000000062b034	csel	x8, x10, x8, lt
000000000062b038	cbz	x8, 0x62b058
000000000062b03c	add	x0, x19, #0x30
000000000062b040	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000062b044	add	x8, x19, #0x38
000000000062b048	cmp	x8, x0
000000000062b04c	b.eq	0x62b08c
000000000062b050	ldr	w19, [x0, #0x38]
000000000062b054	b	0x62b090
000000000062b058	adrp	x1, 746 ; 0x915000
000000000062b05c	add	x1, x1, #0x3cf ; literal pool for: "R"
000000000062b060	add	x0, sp, #0x8
000000000062b064	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062b068	add	x1, sp, #0x8
000000000062b06c	mov	x0, x19
000000000062b070	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062b074	mov	x19, x0
000000000062b078	ldrsb	w8, [sp, #0x1f]
000000000062b07c	tbz	w8, #0x1f, 0x62b090
000000000062b080	ldr	x0, [sp, #0x8]
000000000062b084	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b088	b	0x62b090
000000000062b08c	mov	w19, #-0x1
000000000062b090	mov	x0, x19
000000000062b094	ldp	x29, x30, [sp, #0x30]
000000000062b098	ldp	x20, x19, [sp, #0x20]
000000000062b09c	add	sp, sp, #0x40
000000000062b0a0	ret
000000000062b0a4	mov	x19, x0
000000000062b0a8	ldrsb	w8, [sp, #0x1f]
000000000062b0ac	tbz	w8, #0x1f, 0x62b0b8
000000000062b0b0	ldr	x0, [sp, #0x8]
000000000062b0b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b0b8	mov	x0, x19
000000000062b0bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::ccRGroupTable(ccRGroupTable const&)`

- **符号原名**：`__ZN13ccRGroupTableC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000062a8cc	sub	sp, sp, #0x40
000000000062a8d0	stp	x22, x21, [sp, #0x10]
000000000062a8d4	stp	x20, x19, [sp, #0x20]
000000000062a8d8	stp	x29, x30, [sp, #0x30]
000000000062a8dc	add	x29, sp, #0x30
000000000062a8e0	mov	x21, x1
000000000062a8e4	mov	x19, x0
000000000062a8e8	stp	xzr, xzr, [x0]
000000000062a8ec	mov	x8, x0
000000000062a8f0	str	xzr, [x8, #0x20]!
000000000062a8f4	str	xzr, [x0, #0x10]
000000000062a8f8	mov	x20, x0
000000000062a8fc	str	x8, [x20, #0x18]!
000000000062a900	str	xzr, [x0, #0x28]
000000000062a904	mov	x8, x0
000000000062a908	str	xzr, [x8, #0x38]!
000000000062a90c	mov	x22, x0
000000000062a910	str	x8, [x22, #0x30]!
000000000062a914	str	xzr, [x0, #0x40]
000000000062a918	bl	__ZN13ccRGroupTable5ClearEv
000000000062a91c	mov	x0, x19
000000000062a920	mov	x1, x21
000000000062a924	mov	w2, #0x0
000000000062a928	bl	__ZN13ccRGroupTable5MergeERKS_17TransferOwnership
000000000062a92c	mov	x0, x19
000000000062a930	ldp	x29, x30, [sp, #0x30]
000000000062a934	ldp	x20, x19, [sp, #0x20]
000000000062a938	ldp	x22, x21, [sp, #0x10]
000000000062a93c	add	sp, sp, #0x40
000000000062a940	ret
000000000062a944	mov	x21, x0
000000000062a948	ldr	x1, [x19, #0x38]
000000000062a94c	mov	x0, x22
000000000062a950	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062a954	ldr	x1, [x19, #0x20]
000000000062a958	mov	x0, x20
000000000062a95c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062a960	str	x19, [sp, #0x8]
000000000062a964	add	x0, sp, #0x8
000000000062a968	bl	__ZNSt3__16vectorI8ccRGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000062a96c	mov	x0, x21
000000000062a970	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::DeleteRGroups(ccSet const&)`

- **符号原名**：`__ZN13ccRGroupTable13DeleteRGroupsERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000062b4c4	sub	sp, sp, #0x40
000000000062b4c8	stp	x20, x19, [sp, #0x20]
000000000062b4cc	stp	x29, x30, [sp, #0x30]
000000000062b4d0	add	x29, sp, #0x30
000000000062b4d4	mov	x8, x1
000000000062b4d8	mov	x19, x0
000000000062b4dc	stp	xzr, xzr, [sp, #0x8]
000000000062b4e0	str	xzr, [sp, #0x18]
000000000062b4e4	add	x1, sp, #0x8
000000000062b4e8	mov	x0, x8
000000000062b4ec	bl	__Z13ccSetToVectorIiEvRK5ccSetRNSt3__16vectorIT_NS3_9allocatorIS5_EEEE
000000000062b4f0	ldr	x20, [sp, #0x10]
000000000062b4f4	ldr	x8, [sp, #0x8]
000000000062b4f8	cmp	x20, x8
000000000062b4fc	b.eq	0x62b510
000000000062b500	ldr	w1, [x20, #-0x4]!
000000000062b504	mov	x0, x19
000000000062b508	bl	__ZN13ccRGroupTable12DeleteRGroupEi
000000000062b50c	b	0x62b4f4
000000000062b510	cbz	x20, 0x62b520
000000000062b514	str	x20, [sp, #0x10]
000000000062b518	mov	x0, x20
000000000062b51c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b520	ldp	x29, x30, [sp, #0x30]
000000000062b524	ldp	x20, x19, [sp, #0x20]
000000000062b528	add	sp, sp, #0x40
000000000062b52c	ret
000000000062b530	b	0x62b534
000000000062b534	mov	x19, x0
000000000062b538	ldr	x0, [sp, #0x8]
000000000062b53c	cbz	x0, 0x62b548
000000000062b540	str	x0, [sp, #0x10]
000000000062b544	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062b548	mov	x0, x19
000000000062b54c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRGroupTable::Clear()`

- **符号原名**：`__ZN13ccRGroupTable5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000062a9b0	stp	x20, x19, [sp, #-0x20]!
000000000062a9b4	stp	x29, x30, [sp, #0x10]
000000000062a9b8	add	x29, sp, #0x10
000000000062a9bc	mov	x19, x0
000000000062a9c0	add	x0, x0, #0x18
000000000062a9c4	mov	x20, x19
000000000062a9c8	ldr	x1, [x20, #0x20]!
000000000062a9cc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062a9d0	str	x20, [x19, #0x18]
000000000062a9d4	str	xzr, [x19, #0x28]
000000000062a9d8	str	xzr, [x20]
000000000062a9dc	add	x0, x19, #0x30
000000000062a9e0	mov	x20, x19
000000000062a9e4	ldr	x1, [x20, #0x38]!
000000000062a9e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062a9ec	str	x20, [x19, #0x30]
000000000062a9f0	str	xzr, [x19, #0x40]
000000000062a9f4	str	xzr, [x20]
000000000062a9f8	ldp	x20, x0, [x19]
000000000062a9fc	cmp	x0, x20
000000000062aa00	b.eq	0x62aa10
000000000062aa04	sub	x0, x0, #0x50
000000000062aa08	bl	__ZN8ccRGroupD2Ev
000000000062aa0c	b	0x62a9fc
000000000062aa10	str	x20, [x19, #0x8]
000000000062aa14	mov	x0, x19
000000000062aa18	ldp	x29, x30, [sp, #0x10]
000000000062aa1c	ldp	x20, x19, [sp], #0x20
000000000062aa20	b	__ZN13ccRGroupTable6UnloadEv
```

### `ccRGroupTable::Unload()`

- **符号原名**：`__ZN13ccRGroupTable6UnloadEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000062ae68	stp	x22, x21, [sp, #-0x30]!
000000000062ae6c	stp	x20, x19, [sp, #0x10]
000000000062ae70	stp	x29, x30, [sp, #0x20]
000000000062ae74	add	x29, sp, #0x20
000000000062ae78	ldp	x8, x9, [x0]
000000000062ae7c	sub	x9, x9, x8
000000000062ae80	lsr	x9, x9, #4
000000000062ae84	mov	w20, #0xcccd
000000000062ae88	movk	w20, #0xcccc, lsl #16
000000000062ae8c	mul	w9, w9, w20
000000000062ae90	cmp	w9, #0x1
000000000062ae94	b.lt	0x62aecc
000000000062ae98	mov	x19, x0
000000000062ae9c	mov	x21, #0x0
000000000062aea0	mov	x22, #0x0
000000000062aea4	add	x0, x8, x21
000000000062aea8	bl	__ZN8ccRGroup6UnloadEv
000000000062aeac	add	x22, x22, #0x1
000000000062aeb0	ldp	x8, x9, [x19]
000000000062aeb4	sub	x9, x9, x8
000000000062aeb8	lsr	x9, x9, #4
000000000062aebc	mul	w9, w9, w20
000000000062aec0	add	x21, x21, #0x50
000000000062aec4	cmp	x22, w9, sxtw
000000000062aec8	b.lt	0x62aea4
000000000062aecc	ldp	x29, x30, [sp, #0x20]
000000000062aed0	ldp	x20, x19, [sp, #0x10]
000000000062aed4	ldp	x22, x21, [sp], #0x30
000000000062aed8	ret
```

### `ccRGroupTable::AtomsRNumber(ccMolecule const&, int) const`

- **符号原名**：`__ZNK13ccRGroupTable12AtomsRNumberERK10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000062b22c	stp	x20, x19, [sp, #-0x20]!
000000000062b230	stp	x29, x30, [sp, #0x10]
000000000062b234	add	x29, sp, #0x10
000000000062b238	mov	x19, x0
000000000062b23c	ldr	x8, [x1]
000000000062b240	ldr	x8, [x8, #0x198]
000000000062b244	mov	x0, x1
000000000062b248	mov	x1, x2
000000000062b24c	blr	x8
000000000062b250	ldr	w8, [x0, #0x14]
000000000062b254	sub	w8, w8, #0xdc
000000000062b258	cmp	w8, #0x17
000000000062b25c	mov	w9, #0x1
000000000062b260	lsl	w8, w9, w8
000000000062b264	mov	w9, #0x201
000000000062b268	movk	w9, #0x80, lsl #16
000000000062b26c	and	w8, w8, w9
000000000062b270	ccmp	w8, #0x0, #0x4, ls
000000000062b274	b.eq	0x62b290
000000000062b278	bl	__ZNK6ccAtom8GetLabelEv
000000000062b27c	mov	x1, x0
000000000062b280	mov	x0, x19
000000000062b284	ldp	x29, x30, [sp, #0x10]
000000000062b288	ldp	x20, x19, [sp], #0x20
000000000062b28c	b	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062b290	mov	w0, #-0x1
000000000062b294	ldp	x29, x30, [sp, #0x10]
000000000062b298	ldp	x20, x19, [sp], #0x20
000000000062b29c	ret
```

### `ccRGroupTable::IsInstantiatable() const`

- **符号原名**：`__ZNK13ccRGroupTable16IsInstantiatableEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000062aedc	ldp	x9, x8, [x0]
000000000062aee0	sub	x8, x8, x9
000000000062aee4	asr	x8, x8, #4
000000000062aee8	mov	x10, #-0x3333333333333334
000000000062aeec	movk	x10, #0xcccd
000000000062aef0	mul	x8, x8, x10
000000000062aef4	cmp	w8, #0x1
000000000062aef8	b.lt	0x62af40
000000000062aefc	and	x8, x8, #0xffffffff
000000000062af00	sub	x8, x8, #0x1
000000000062af04	add	x9, x9, #0x10
000000000062af08	mov	w10, #0xfafb
000000000062af0c	movk	w10, #0xfafa, lsl #16
000000000062af10	ldp	x12, x11, [x9, #-0x8]
000000000062af14	sub	x11, x11, x12
000000000062af18	lsr	x11, x11, #3
000000000062af1c	mul	w11, w11, w10
000000000062af20	cmp	w11, #0x0
000000000062af24	ccmp	x8, #0x0, #0x4, ne
000000000062af28	sub	x8, x8, #0x1
000000000062af2c	add	x9, x9, #0x50
000000000062af30	b.ne	0x62af10
000000000062af34	cmp	x11, #0x0
000000000062af38	cset	w0, ne
000000000062af3c	ret
000000000062af40	mov	w0, #0x0
000000000062af44	ret
```

### `ccRGroupTable::TotalNumPermutations() const`

- **符号原名**：`__ZNK13ccRGroupTable20TotalNumPermutationsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000062afa4	ldp	x9, x8, [x0]
000000000062afa8	sub	x8, x8, x9
000000000062afac	asr	x8, x8, #4
000000000062afb0	mov	x10, #-0x3333333333333334
000000000062afb4	movk	x10, #0xcccd
000000000062afb8	mul	x10, x8, x10
000000000062afbc	ands	x8, x10, #0xffffffff
000000000062afc0	b.eq	0x62b000
000000000062afc4	cmp	w10, #0x1
000000000062afc8	b.lt	0x62b008
000000000062afcc	add	x9, x9, #0x10
000000000062afd0	mov	w0, #0x1
000000000062afd4	mov	w10, #0xfafb
000000000062afd8	movk	w10, #0xfafa, lsl #16
000000000062afdc	ldp	x12, x11, [x9, #-0x8]
000000000062afe0	sub	x11, x11, x12
000000000062afe4	lsr	x11, x11, #3
000000000062afe8	mul	w11, w11, w0
000000000062afec	mul	w0, w11, w10
000000000062aff0	add	x9, x9, #0x50
000000000062aff4	subs	x8, x8, #0x1
000000000062aff8	b.ne	0x62afdc
000000000062affc	ret
000000000062b000	mov	w0, #0x0
000000000062b004	ret
000000000062b008	mov	w0, #0x1
000000000062b00c	ret
```

### `ccRGroupTable::TotalNumValues() const`

- **符号原名**：`__ZNK13ccRGroupTable14TotalNumValuesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000062af48	ldp	x9, x8, [x0]
000000000062af4c	sub	x8, x8, x9
000000000062af50	asr	x8, x8, #4
000000000062af54	mov	x10, #-0x3333333333333334
000000000062af58	movk	x10, #0xcccd
000000000062af5c	mul	x8, x8, x10
000000000062af60	cmp	w8, #0x1
000000000062af64	b.lt	0x62af9c
000000000062af68	mov	w0, #0x0
000000000062af6c	and	x8, x8, #0xffffffff
000000000062af70	add	x9, x9, #0x10
000000000062af74	mov	w10, #0xfafb
000000000062af78	movk	w10, #0xfafa, lsl #16
000000000062af7c	ldp	x12, x11, [x9, #-0x8]
000000000062af80	sub	x11, x11, x12
000000000062af84	lsr	x11, x11, #3
000000000062af88	madd	w0, w11, w10, w0
000000000062af8c	add	x9, x9, #0x50
000000000062af90	subs	x8, x8, #0x1
000000000062af94	b.ne	0x62af7c
000000000062af98	ret
000000000062af9c	mov	w0, #0x0
000000000062afa0	ret
```

### `ccRGroupTable::~ccRGroupTable()`

- **符号原名**：`__ZN13ccRGroupTableD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000062ae18	sub	sp, sp, #0x30
000000000062ae1c	stp	x20, x19, [sp, #0x10]
000000000062ae20	stp	x29, x30, [sp, #0x20]
000000000062ae24	add	x29, sp, #0x20
000000000062ae28	mov	x19, x0
000000000062ae2c	add	x0, x0, #0x30
000000000062ae30	ldr	x1, [x19, #0x38]
000000000062ae34	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062ae38	add	x0, x19, #0x18
000000000062ae3c	ldr	x1, [x19, #0x20]
000000000062ae40	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000062ae44	str	x19, [sp, #0x8]
000000000062ae48	add	x0, sp, #0x8
000000000062ae4c	bl	__ZNSt3__16vectorI8ccRGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000062ae50	mov	x0, x19
000000000062ae54	ldp	x29, x30, [sp, #0x20]
000000000062ae58	ldp	x20, x19, [sp, #0x10]
000000000062ae5c	add	sp, sp, #0x30
000000000062ae60	ret
```

### `ccRGroupTable::InternalToLabel(int) const`

- **符号原名**：`__ZNK13ccRGroupTable15InternalToLabelEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000062b0c0	mov	x9, x0
000000000062b0c4	ldr	x10, [x9, #0x20]!
000000000062b0c8	cbz	x10, 0x62b100
000000000062b0cc	mov	x8, x9
000000000062b0d0	ldr	w11, [x10, #0x20]
000000000062b0d4	add	x12, x10, #0x8
000000000062b0d8	cmp	w11, w1
000000000062b0dc	csel	x11, x12, x10, lt
000000000062b0e0	csel	x8, x8, x10, lt
000000000062b0e4	ldr	x10, [x11]
000000000062b0e8	cbnz	x10, 0x62b0d0
000000000062b0ec	cmp	x8, x9
000000000062b0f0	b.eq	0x62b100
000000000062b0f4	ldr	w9, [x8, #0x20]
000000000062b0f8	cmp	w9, w1
000000000062b0fc	b.le	0x62b104
000000000062b100	ldr	x8, [x0, #0x18]
000000000062b104	add	x0, x8, #0x28
000000000062b108	ret
```

### `ccRGroupTable::DeleteSubstituent(int, int)`

- **符号原名**：`__ZN13ccRGroupTable17DeleteSubstituentEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000062c2f8	ldr	x8, [x0]
000000000062c2fc	mov	w9, #0x50
000000000062c300	smaddl	x9, w1, w9, x8
000000000062c304	ldp	x9, x10, [x9, #0x8]
000000000062c308	sub	x9, x10, x9
000000000062c30c	lsr	x9, x9, #3
000000000062c310	mov	w10, #0xfafb
000000000062c314	movk	w10, #0xfafa, lsl #16
000000000062c318	mul	w9, w9, w10
000000000062c31c	cmp	w9, w1
000000000062c320	b.le	0x62c338
000000000062c324	sxtw	x9, w1
000000000062c328	mov	w10, #0x50
000000000062c32c	smaddl	x0, w9, w10, x8
000000000062c330	mov	x1, x2
000000000062c334	b	__ZN8ccRGroup11DeleteValueEi
000000000062c338	ret
```

### `ccRGroupTable::operator=(ccRGroupTable const&)`

- **符号原名**：`__ZN13ccRGroupTableaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000062a974	stp	x20, x19, [sp, #-0x20]!
000000000062a978	stp	x29, x30, [sp, #0x10]
000000000062a97c	add	x29, sp, #0x10
000000000062a980	mov	x19, x1
000000000062a984	mov	x20, x0
000000000062a988	bl	__ZN13ccRGroupTable5ClearEv
000000000062a98c	mov	x0, x20
000000000062a990	mov	x1, x19
000000000062a994	mov	w2, #0x0
000000000062a998	bl	__ZN13ccRGroupTable5MergeERKS_17TransferOwnership
000000000062a99c	mov	x0, x20
000000000062a9a0	ldp	x29, x30, [sp, #0x10]
000000000062a9a4	ldp	x20, x19, [sp], #0x20
000000000062a9a8	ret
```

### `ccRGroupTable::ccRGroupTable()`

- **符号原名**：`__ZN13ccRGroupTableC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000062a884	stp	xzr, xzr, [x0]
000000000062a888	mov	x8, x0
000000000062a88c	str	xzr, [x8, #0x20]!
000000000062a890	stp	xzr, x8, [x0, #0x10]
000000000062a894	str	xzr, [x0, #0x40]
000000000062a898	mov	x8, x0
000000000062a89c	str	xzr, [x8, #0x38]!
000000000062a8a0	stp	xzr, x8, [x0, #0x28]
000000000062a8a4	ret
```

### `ccRGroupTable::ccRGroupTable()`

- **符号原名**：`__ZN13ccRGroupTableC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000062a8a8	stp	xzr, xzr, [x0]
000000000062a8ac	mov	x8, x0
000000000062a8b0	str	xzr, [x8, #0x20]!
000000000062a8b4	stp	xzr, x8, [x0, #0x10]
000000000062a8b8	str	xzr, [x0, #0x40]
000000000062a8bc	mov	x8, x0
000000000062a8c0	str	xzr, [x8, #0x38]!
000000000062a8c4	stp	xzr, x8, [x0, #0x28]
000000000062a8c8	ret
```


# 类反汇编规范：`ScreenParameters`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：52

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ScreenParameters::ScreenParameters(mstFileType, unsigned short, int, int, unsigned int)` | 29 | Medium |
| `ScreenParameters::SuggestLayout(mstFileType, unsigned short, int, int, int)` | 146 | Complex |
| `ScreenParameters::CondenseScreenIfPossible(int, int)` | 13 | Medium |
| `ScreenParameters::ScreenParameters(mstFileType, unsigned short, int, int, unsigned int)` | 1 | Trivial/Inline |
| `ScreenParameters::ScreenParameters(ScreenParameters const&)` | 13 | Medium |
| `ScreenParameters::operator=(ScreenParameters const&)` | 36 | Complex |
| `ScreenParameters::ScreenParameters(ScreenParameters const&)` | 13 | Medium |
| `ScreenParameters::~ScreenParameters()` | 10 | Medium |
| `ScreenParameters::~ScreenParameters()` | 10 | Medium |
| `ScreenParameters::SetVersion(unsigned short)` | 5 | Medium |
| `ScreenParameters::SetWidthOfRegion_3d(int)` | 28 | Medium |
| `ScreenParameters::SetWidthOfRegion_3d(int, int)` | 4 | Trivial/Inline |
| `ScreenParameters::operator==(ScreenParameters const&) const` | 7 | Medium |
| `ScreenParameters::Compare(ScreenParameters const&) const` | 88 | Complex |
| `ScreenParameters::operator<(ScreenParameters const&) const` | 7 | Medium |
| `ScreenParameters::GetWidthOfRegion_Non3d_InBytes_CO(bool) const` | 35 | Complex |
| `ScreenParameters::GetWidthOfRegion_3d_InBytes() const` | 8 | Medium |
| `ScreenParameters::GetTotalWidthInBytes() const` | 16 | Medium |
| `ScreenParameters::CondenseScreenIfPossible(char const*)` | 3 | Trivial/Inline |
| `ScreenParameters::GetNumUncondensableKeys() const` | 5 | Medium |
| `ScreenParameters::Serialize(csBinaryStream&, int, ccErr**)` | 6 | Medium |
| `ScreenParameters::Serialize_In(csBinaryStream&, unsigned short, ccErr**)` | 452 | Complex |
| `ScreenParameters::Serialize_Out(csBinaryStream&, ccErr**) const` | 290 | Complex |
| `ScreenParameters::MakeSaneByVersion()` | 79 | Complex |
| `ScreenParameters::GetWidthOfSegment_Dedicated(unsigned short)` | 18 | Medium |
| `ScreenParameters::IsValid() const` | 88 | Complex |
| `ScreenParameters::GenerateDefaultSearchOpts(bool) const` | 28 | Medium |
| `ScreenParameters::NumHashFunctions()` | 2 | Trivial/Inline |
| `ScreenParameters::GetSegmentName(ScreenParameters::SegmentType)` | 11 | Medium |
| `ScreenParameters::GetSegmentOffset(ScreenParameters::SegmentType) const` | 47 | Complex |
| `ScreenParameters::GetSegmentWidth(ScreenParameters::SegmentType) const` | 27 | Medium |
| `ScreenParameters::GetSegmentLocation(ScreenParameters::SegmentType, int&, int&) const` | 22 | Medium |
| `ScreenParameters::GetDefaultWidth_FE(unsigned short)` | 15 | Medium |
| `ScreenParameters::ConvertSegmentIndexToBitnum(ScreenParameters::SegmentType, int, int*) const` | 25 | Medium |
| `ScreenParameters::SuggestHashFunction(unsigned short, int)` | 22 | Medium |
| `ScreenParameters::SuggestMaxFragmentSize(int, unsigned short, bool)` | 48 | Complex |
| `ScreenParameters::GetMap_BitNum_to_Dedicated() const` | 22 | Medium |
| `ScreenParameters::GetMap_Dedicated_to_BitNum() const` | 2 | Trivial/Inline |
| `ScreenParameters::InitializeStaticMembersToMakeThreadSafe()` | 43 | Complex |
| `ScreenParameters::BtoK(int) const` | 23 | Medium |
| `ScreenParameters::KtoB(DedicatedKey) const` | 10 | Medium |
| `ScreenParameters::GetHashFunctionString(int)` | 12 | Medium |
| `ScreenParameters::DeconvoluteKey(int) const` | 46 | Complex |
| `ScreenParameters::GetPreCondenseWideWidth() const` | 25 | Medium |
| `ScreenParameters::WhatIsBitsSegment(int) const` | 66 | Complex |
| `ScreenParameters::DescribeBit(int) const` | 50 | Complex |
| `ScreenParameters::DescribeBit_Dedicated(DedicatedKey) const` | 62 | Complex |
| `ScreenParameters::DescribeBits(char const*, ccSet const&) const` | 78 | Complex |
| `ScreenParameters::DumpBitscreenDiffs(char const*, ccSet const&, ccSet const&) const` | 107 | Complex |
| `ScreenParameters::DumpScreenbitLegend() const` | 766 | Complex |
| `ScreenParameters::OneLineSummary(bool) const` | 395 | Complex |
| `ScreenParameters::Dump() const` | 58 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ScreenParameters::DumpScreenbitLegend() const`

- **符号原名**：`__ZNK16ScreenParameters19DumpScreenbitLegendEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：766 行

```asm
00000000006dd760	sub	sp, sp, #0xc0
00000000006dd764	stp	x28, x27, [sp, #0x60]
00000000006dd768	stp	x26, x25, [sp, #0x70]
00000000006dd76c	stp	x24, x23, [sp, #0x80]
00000000006dd770	stp	x22, x21, [sp, #0x90]
00000000006dd774	stp	x20, x19, [sp, #0xa0]
00000000006dd778	stp	x29, x30, [sp, #0xb0]
00000000006dd77c	add	x29, sp, #0xb0
00000000006dd780	mov	x19, x0
00000000006dd784	ldr	x8, [x0, #0x20]
00000000006dd788	cbz	x8, 0x6dd798
00000000006dd78c	ldp	x9, x8, [x8]
00000000006dd790	cmp	x9, x8
00000000006dd794	b.ne	0x6de2f8
00000000006dd798	adrp	x21, 792 ; 0x9f5000
00000000006dd79c	add	x21, x21, #0x968
00000000006dd7a0	ldr	w8, [x21, #0x74]
00000000006dd7a4	cbnz	w8, 0x6dd804
00000000006dd7a8	mov	x8, x21
00000000006dd7ac	ldr	x9, [x8, #0x78]!
00000000006dd7b0	ldur	x9, [x9, #-0x18]
00000000006dd7b4	add	x0, x8, x9
00000000006dd7b8	add	x8, sp, #0x48
00000000006dd7bc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006dd7c0	adrp	x1, 711 ; 0x9a4000
00000000006dd7c4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006dd7c8	add	x0, sp, #0x48
00000000006dd7cc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006dd7d0	ldr	x8, [x0]
00000000006dd7d4	ldr	x8, [x8, #0x38]
00000000006dd7d8	mov	w1, #0xa
00000000006dd7dc	blr	x8
00000000006dd7e0	mov	x20, x0
00000000006dd7e4	add	x0, sp, #0x48
00000000006dd7e8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006dd7ec	add	x21, x21, #0x78
00000000006dd7f0	mov	x0, x21
00000000006dd7f4	mov	x1, x20
00000000006dd7f8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006dd7fc	mov	x0, x21
00000000006dd800	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006dd804	adrp	x1, 625 ; 0x94e000
00000000006dd808	add	x1, x1, #0xd4d ; literal pool for: "Explanation of screening bit numbers:\n"
00000000006dd80c	add	x0, sp, #0x48
00000000006dd810	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd814	adrp	x0, 792 ; 0x9f5000
00000000006dd818	add	x0, x0, #0x968
00000000006dd81c	add	x1, sp, #0x48
00000000006dd820	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006dd824	ldrsb	w8, [sp, #0x5f]
00000000006dd828	tbz	w8, #0x1f, 0x6dd834
00000000006dd82c	ldr	x0, [sp, #0x48]
00000000006dd830	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd834	mov	x22, x19
00000000006dd838	ldrh	w8, [x22, #0x4]!
00000000006dd83c	cmp	w8, #0x17
00000000006dd840	b.hi	0x6dd9b0
00000000006dd844	adrp	x1, 625 ; 0x94e000
00000000006dd848	add	x1, x1, #0xd74 ; literal pool for: "%3d..%3d:\tFE bits\n"
00000000006dd84c	add	x0, sp, #0x48
00000000006dd850	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd854	adrp	x0, 792 ; 0x9f5000
00000000006dd858	add	x0, x0, #0x968
00000000006dd85c	add	x1, sp, #0x48
00000000006dd860	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006dd864	adrp	x0, 792 ; 0x9f5000
00000000006dd868	add	x0, x0, #0x968
00000000006dd86c	mov	w1, #0x0
00000000006dd870	bl	__ZN8ccOutputlsEi
00000000006dd874	mov	w1, #0xde
00000000006dd878	bl	__ZN8ccOutputlsEi
00000000006dd87c	ldrsb	w8, [sp, #0x5f]
00000000006dd880	tbz	w8, #0x1f, 0x6dd88c
00000000006dd884	ldr	x0, [sp, #0x48]
00000000006dd888	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd88c	adrp	x1, 625 ; 0x94e000
00000000006dd890	add	x1, x1, #0xd87 ; literal pool for: "%3d..%3d:\tRings  3,4,5,6,7,>=7\n"
00000000006dd894	add	x0, sp, #0x48
00000000006dd898	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd89c	adrp	x0, 792 ; 0x9f5000
00000000006dd8a0	add	x0, x0, #0x968
00000000006dd8a4	add	x1, sp, #0x48
00000000006dd8a8	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006dd8ac	adrp	x0, 792 ; 0x9f5000
00000000006dd8b0	add	x0, x0, #0x968
00000000006dd8b4	mov	w1, #0xdf
00000000006dd8b8	bl	__ZN8ccOutputlsEi
00000000006dd8bc	mov	w1, #0xe4
00000000006dd8c0	bl	__ZN8ccOutputlsEi
00000000006dd8c4	ldrsb	w8, [sp, #0x5f]
00000000006dd8c8	tbz	w8, #0x1f, 0x6dd8d4
00000000006dd8cc	ldr	x0, [sp, #0x48]
00000000006dd8d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd8d4	adrp	x1, 625 ; 0x94e000
00000000006dd8d8	add	x1, x1, #0xda7 ; literal pool for: "%3d..%3d:\t#Rings 2,3,4,5,6; Bridged\n"
00000000006dd8dc	add	x0, sp, #0x48
00000000006dd8e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd8e4	adrp	x0, 792 ; 0x9f5000
00000000006dd8e8	add	x0, x0, #0x968
00000000006dd8ec	add	x1, sp, #0x48
00000000006dd8f0	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006dd8f4	adrp	x0, 792 ; 0x9f5000
00000000006dd8f8	add	x0, x0, #0x968
00000000006dd8fc	mov	w1, #0xe5
00000000006dd900	bl	__ZN8ccOutputlsEi
00000000006dd904	mov	w1, #0xea
00000000006dd908	bl	__ZN8ccOutputlsEi
00000000006dd90c	ldrsb	w8, [sp, #0x5f]
00000000006dd910	tbz	w8, #0x1f, 0x6dd91c
00000000006dd914	ldr	x0, [sp, #0x48]
00000000006dd918	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd91c	adrp	x1, 625 ; 0x94e000
00000000006dd920	add	x1, x1, #0xdcc ; literal pool for: "%3d..%3d:\tCat,An,C+-,Isot,Alk,Hal,Rare,Other\n"
00000000006dd924	add	x0, sp, #0x48
00000000006dd928	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd92c	adrp	x0, 792 ; 0x9f5000
00000000006dd930	add	x0, x0, #0x968
00000000006dd934	add	x1, sp, #0x48
00000000006dd938	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006dd93c	adrp	x0, 792 ; 0x9f5000
00000000006dd940	add	x0, x0, #0x968
00000000006dd944	mov	w1, #0xeb
00000000006dd948	bl	__ZN8ccOutputlsEi
00000000006dd94c	mov	w1, #0xf2
00000000006dd950	bl	__ZN8ccOutputlsEi
00000000006dd954	ldrsb	w8, [sp, #0x5f]
00000000006dd958	tbz	w8, #0x1f, 0x6dd964
00000000006dd95c	ldr	x0, [sp, #0x48]
00000000006dd960	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd964	adrp	x1, 625 ; 0x94e000
00000000006dd968	add	x1, x1, #0xdfa ; literal pool for: "%3d..%3d:\tStereo: At, Bd\n"
00000000006dd96c	add	x0, sp, #0x48
00000000006dd970	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd974	adrp	x0, 792 ; 0x9f5000
00000000006dd978	add	x0, x0, #0x968
00000000006dd97c	add	x1, sp, #0x48
00000000006dd980	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006dd984	adrp	x0, 792 ; 0x9f5000
00000000006dd988	add	x0, x0, #0x968
00000000006dd98c	mov	w1, #0xf3
00000000006dd990	bl	__ZN8ccOutputlsEi
00000000006dd994	mov	w1, #0xf4
00000000006dd998	bl	__ZN8ccOutputlsEi
00000000006dd99c	ldrsb	w8, [sp, #0x5f]
00000000006dd9a0	tbz	w8, #0x1f, 0x6de2f8
00000000006dd9a4	ldr	x0, [sp, #0x48]
00000000006dd9a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd9ac	b	0x6de2f8
00000000006dd9b0	mov	x0, x19
00000000006dd9b4	mov	w1, #0x1
00000000006dd9b8	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006dd9bc	ldr	w8, [x19, #0x34]
00000000006dd9c0	add	w9, w8, #0x1f
00000000006dd9c4	add	w8, w8, #0x3e
00000000006dd9c8	cmp	w9, #0x0
00000000006dd9cc	csel	w8, w8, w9, lt
00000000006dd9d0	asr	w8, w8, #5
00000000006dd9d4	adrp	x9, 625 ; 0x94e000
00000000006dd9d8	add	x9, x9, #0xe22 ; literal pool for: "%3d..%3d:\t%s\n"
00000000006dd9dc	add	w8, w0, w8, lsl #2
00000000006dd9e0	adrp	x10, 625 ; 0x94e000
00000000006dd9e4	add	x10, x10, #0xe14 ; literal pool for: "%4d..%4d:\t%s\n"
00000000006dd9e8	cmp	w8, #0x7c
00000000006dd9ec	csel	x20, x10, x9, gt
00000000006dd9f0	ldrh	w0, [x19, #0x4]
00000000006dd9f4	mov	w8, #0x3
00000000006dd9f8	adrp	x9, 788 ; 0x9f1000
00000000006dd9fc	add	x9, x9, #0x470
00000000006dda00	mov	w11, #0x118
00000000006dda04	adrp	x12, 788 ; 0x9f1000
00000000006dda08	add	x12, x12, #0x120
00000000006dda0c	umull	x10, w8, w11
00000000006dda10	ldr	w10, [x12, x10]
00000000006dda14	cmp	w10, w0
00000000006dda18	b.le	0x6dda30
00000000006dda1c	sub	w8, w8, #0x1
00000000006dda20	sub	x9, x9, #0x118
00000000006dda24	cmn	w8, #0x1
00000000006dda28	b.ne	0x6dda0c
00000000006dda2c	b	0x6dda34
00000000006dda30	ldr	x13, [x9]
00000000006dda34	adrp	x8, 788 ; 0x9f1000
00000000006dda38	ldr	x8, [x8, #0x128]
00000000006dda3c	cmp	w10, w0
00000000006dda40	csel	x8, x8, x13, gt
00000000006dda44	adrp	x9, 779 ; 0x9e8000
00000000006dda48	add	x9, x9, #0x6b4
00000000006dda4c	cmp	x8, x9
00000000006dda50	b.eq	0x6ddac4
00000000006dda54	adrp	x9, 779 ; 0x9e8000
00000000006dda58	add	x9, x9, #0x5e0
00000000006dda5c	cmp	x8, x9
00000000006dda60	b.eq	0x6dde68
00000000006dda64	adrp	x9, 779 ; 0x9e8000
00000000006dda68	add	x9, x9, #0x588
00000000006dda6c	cmp	x8, x9
00000000006dda70	b.ne	0x6de1f8
00000000006dda74	bl	__ZL26GetMap_Dedicated_to_BitNumt
00000000006dda78	adrp	x8, 625 ; 0x94e000
00000000006dda7c	add	x9, x8, #0xfd9 ; literal pool for: "Unused(stereo)"
00000000006dda80	adrp	x8, 625 ; 0x94e000
00000000006dda84	add	x10, x8, #0xfb3 ; literal pool for: "Cat,An,C+-,Isot,Alkali,Hal,Rare,Other"
00000000006dda88	adrp	x8, 625 ; 0x94e000
00000000006dda8c	add	x8, x8, #0xf99 ; literal pool for: "#Rings 2,3,4,5,6; Bridged"
00000000006dda90	str	x8, [sp, #0x20]
00000000006dda94	mov	w8, #0x31
00000000006dda98	stp	x8, x9, [sp, #0x38]
00000000006dda9c	mov	w8, #0x30
00000000006ddaa0	stp	x8, x10, [sp, #0x28]
00000000006ddaa4	mov	w28, #0x2f
00000000006ddaa8	mov	w23, #0x26
00000000006ddaac	mov	w24, #0x23
00000000006ddab0	mov	w25, #0x19
00000000006ddab4	mov	w21, #0x17
00000000006ddab8	adrp	x26, 625 ; 0x94e000
00000000006ddabc	add	x26, x26, #0xf84 ; literal pool for: "Rings  3,4,5,6,7,>=7"
00000000006ddac0	b	0x6de128
00000000006ddac4	bl	__ZL26GetMap_Dedicated_to_BitNumt
00000000006ddac8	ldrh	w8, [x22]
00000000006ddacc	ldr	w21, [x0, #0xc8]
00000000006ddad0	mov	x0, x8
00000000006ddad4	bl	__ZL26GetMap_Dedicated_to_BitNumt
00000000006ddad8	ldr	w8, [x0, #0xcc]
00000000006ddadc	adrp	x9, 625 ; 0x94e000
00000000006ddae0	add	x9, x9, #0xe30 ; literal pool for: "Benzene, cHexane"
00000000006ddae4	stp	x8, x9, [sp, #0x8]
00000000006ddae8	str	x21, [sp]
00000000006ddaec	adrp	x21, 792 ; 0x9f5000
00000000006ddaf0	add	x21, x21, #0x968
00000000006ddaf4	mov	x0, x21
00000000006ddaf8	mov	x1, x20
00000000006ddafc	bl	__ZN8ccOutput6FormatEPKcz
00000000006ddb00	ldrh	w0, [x22]
00000000006ddb04	bl	__ZL26GetMap_Dedicated_to_BitNumt
00000000006ddb08	ldrh	w8, [x22]
00000000006ddb0c	ldr	w23, [x0]
00000000006ddb10	mov	x0, x8
00000000006ddb14	bl	__ZL26GetMap_Dedicated_to_BitNumt
00000000006ddb18	ldr	w8, [x0, #0x8]
00000000006ddb1c	adrp	x9, 625 ; 0x94e000
00000000006ddb20	add	x9, x9, #0xe41 ; literal pool for: "R3 x1-x3"
00000000006ddb24	stp	x8, x9, [sp, #0x8]
00000000006ddb28	str	x23, [sp]
00000000006ddb2c	mov	x0, x21
00000000006ddb30	mov	x1, x20
00000000006ddb34	bl	__ZN8ccOutput6FormatEPKcz
00000000006ddb38	ldrh	w0, [x22]
00000000006ddb3c	bl	__ZL26GetMap_Dedicated_to_BitNumt
00000000006ddb40	ldrh	w8, [x22]
00000000006ddb44	ldr	w23, [x0, #0xc]
; ... (truncated 516 instructions)
```

### `ScreenParameters::Serialize_In(csBinaryStream&, unsigned short, ccErr**)`

- **符号原名**：`__ZN16ScreenParameters12Serialize_InER14csBinaryStreamtPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：452 行

```asm
00000000006db838	sub	sp, sp, #0xc0
00000000006db83c	stp	x26, x25, [sp, #0x70]
00000000006db840	stp	x24, x23, [sp, #0x80]
00000000006db844	stp	x22, x21, [sp, #0x90]
00000000006db848	stp	x20, x19, [sp, #0xa0]
00000000006db84c	stp	x29, x30, [sp, #0xb0]
00000000006db850	add	x29, sp, #0xb0
00000000006db854	mov	x20, x3
00000000006db858	mov	x23, x2
00000000006db85c	mov	x21, x1
00000000006db860	mov	x19, x0
00000000006db864	add	x22, x0, #0x20
00000000006db868	mov	x0, x22
00000000006db86c	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006db870	sub	w8, w23, #0x1
00000000006db874	cmp	w8, #0x16
00000000006db878	b.hi	0x6db8e4
00000000006db87c	movi.2d	v0, #0000000000000000
00000000006db880	stp	q0, q0, [sp, #0x20]
00000000006db884	stp	q0, q0, [sp, #0x50]
00000000006db888	str	q0, [sp, #0x40]
00000000006db88c	mov	w8, #-0x1
00000000006db890	str	w8, [sp, #0x3c]
00000000006db894	mov	w8, #0x2
00000000006db898	str	w8, [sp, #0x20]
00000000006db89c	strh	w23, [sp, #0x24]
00000000006db8a0	add	x20, sp, #0x20
00000000006db8a4	add	x0, sp, #0x20
00000000006db8a8	mov	w1, #0x2
00000000006db8ac	mov	x2, x23
00000000006db8b0	mov	w3, #0x0
00000000006db8b4	mov	w4, #-0x1
00000000006db8b8	mov	w5, #-0x1
00000000006db8bc	bl	__ZN16ScreenParameters13SuggestLayoutE11mstFileTypetiii
00000000006db8c0	add	x1, sp, #0x20
00000000006db8c4	mov	x0, x19
00000000006db8c8	bl	__ZN16ScreenParametersaSERKS_
00000000006db8cc	add	x0, x20, #0x20
00000000006db8d0	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006db8d4	mov	x0, x19
00000000006db8d8	bl	__ZN16ScreenParameters17MakeSaneByVersionEv
00000000006db8dc	mov	w19, #0x1
00000000006db8e0	b	0x6dbc98
00000000006db8e4	sub	w8, w23, #0x2a
00000000006db8e8	mov	w9, #0xffd6
00000000006db8ec	cmp	w9, w8, uxth
00000000006db8f0	b.lo	0x6db920
00000000006db8f4	ldr	x8, [x21]
00000000006db8f8	ldr	x8, [x8, #0x30]
00000000006db8fc	add	x1, sp, #0x1e
00000000006db900	mov	x0, x21
00000000006db904	mov	w2, #0x2
00000000006db908	blr	x8
00000000006db90c	ldrh	w25, [sp, #0x1e]
00000000006db910	cbz	w23, 0x6db924
00000000006db914	cmp	w25, w23
00000000006db918	b.ne	0x6dbc68
00000000006db91c	b	0x6db924
00000000006db920	mov	x25, x23
00000000006db924	adrp	x8, 780 ; 0x9e7000
00000000006db928	add	x8, x8, #0xe80
00000000006db92c	ldrh	w8, [x8]
00000000006db930	adrp	x9, 780 ; 0x9e7000
00000000006db934	add	x9, x9, #0xe82
00000000006db938	ldrh	w9, [x9]
00000000006db93c	cmp	w25, w8
00000000006db940	ccmp	w25, w9, #0x2, hs
00000000006db944	b.ls	0x6db97c
00000000006db948	mov	w0, #0x60
00000000006db94c	bl	0x889298 ; symbol stub for: __Znwm
00000000006db950	mov	x21, x0
00000000006db954	mov	w8, w25
00000000006db958	str	x8, [sp]
00000000006db95c	adrp	x1, 627 ; 0x94e000
00000000006db960	add	x1, x1, #0xb48 ; literal pool for: "Unreadable version: %d"
00000000006db964	bl	__ZN5ccErrC1EPKcz
00000000006db968	mov	x0, x20
00000000006db96c	mov	x1, x21
00000000006db970	bl	__Z6SetFREPP5ccErrS0_
00000000006db974	mov	x19, x0
00000000006db978	b	0x6dbc98
00000000006db97c	mov	x24, x19
00000000006db980	str	xzr, [x24, #0x28]!
00000000006db984	sturh	w25, [x24, #-0x24]
00000000006db988	stur	wzr, [x24, #-0x14]
00000000006db98c	strb	wzr, [x24, #0x8]
00000000006db990	cmp	w25, #0x4f
00000000006db994	b.ne	0x6dba00
00000000006db998	ldr	x8, [x21]
00000000006db99c	ldr	x8, [x8, #0x30]
00000000006db9a0	add	x1, sp, #0x20
00000000006db9a4	mov	x0, x21
00000000006db9a8	mov	w2, #0x2
00000000006db9ac	blr	x8
00000000006db9b0	ldrh	w8, [sp, #0x20]
00000000006db9b4	str	w8, [x19, #0xc]
00000000006db9b8	ldr	x8, [x21]
00000000006db9bc	ldr	x8, [x8, #0x30]
00000000006db9c0	add	x1, sp, #0x20
00000000006db9c4	mov	x0, x21
00000000006db9c8	mov	w2, #0x2
00000000006db9cc	blr	x8
00000000006db9d0	ldrh	w8, [sp, #0x20]
00000000006db9d4	str	w8, [x19, #0x10]
00000000006db9d8	ldr	x8, [x21]
00000000006db9dc	ldr	x8, [x8, #0x30]
00000000006db9e0	add	x1, sp, #0x20
00000000006db9e4	mov	x0, x21
00000000006db9e8	mov	w2, #0x4
00000000006db9ec	blr	x8
00000000006db9f0	ldr	w8, [sp, #0x20]
00000000006db9f4	str	w8, [x19, #0x8]
00000000006db9f8	ldrh	w8, [x19, #0x4]
00000000006db9fc	b	0x6dbb18
00000000006dba00	ldr	x8, [x21]
00000000006dba04	ldr	x8, [x8, #0x30]
00000000006dba08	mov	w23, #0x2
00000000006dba0c	add	x1, sp, #0x18
00000000006dba10	mov	x0, x21
00000000006dba14	mov	w2, #0x2
00000000006dba18	blr	x8
00000000006dba1c	ldrh	w9, [sp, #0x18]
00000000006dba20	mov	w8, #0x3432
00000000006dba24	cmp	w9, w8
00000000006dba28	b.ne	0x6dba98
00000000006dba2c	ldr	x8, [x21]
00000000006dba30	ldr	x8, [x8, #0x30]
00000000006dba34	add	x1, sp, #0x18
00000000006dba38	mov	x0, x21
00000000006dba3c	mov	w2, #0x2
00000000006dba40	blr	x8
00000000006dba44	ldrh	w2, [x19, #0x4]
00000000006dba48	movi.2d	v0, #0000000000000000
00000000006dba4c	stp	q0, q0, [sp, #0x20]
00000000006dba50	stp	q0, q0, [sp, #0x40]
00000000006dba54	str	q0, [sp, #0x60]
00000000006dba58	str	w23, [sp, #0x20]
00000000006dba5c	strh	w2, [sp, #0x24]
00000000006dba60	cbz	w2, 0x6dba7c
00000000006dba64	add	x0, sp, #0x20
00000000006dba68	mov	w1, #0x2
00000000006dba6c	mov	w3, #0xf5
00000000006dba70	mov	w4, #0x0
00000000006dba74	mov	w5, #-0x1
00000000006dba78	bl	__ZN16ScreenParameters13SuggestLayoutE11mstFileTypetiii
00000000006dba7c	add	x20, sp, #0x20
00000000006dba80	add	x1, sp, #0x20
00000000006dba84	mov	x0, x19
00000000006dba88	bl	__ZN16ScreenParametersaSERKS_
00000000006dba8c	add	x0, x20, #0x20
00000000006dba90	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006dba94	b	0x6db8dc
00000000006dba98	ldrh	w8, [x19, #0x4]
00000000006dba9c	cmp	w9, w8
00000000006dbaa0	b.ne	0x6dbac8
00000000006dbaa4	cmp	w8, #0x29
00000000006dbaa8	b.hi	0x6dbac8
00000000006dbaac	ldr	x8, [x21]
00000000006dbab0	ldr	x8, [x8, #0x30]
00000000006dbab4	add	x1, sp, #0x18
00000000006dbab8	mov	x0, x21
00000000006dbabc	mov	w2, #0x2
00000000006dbac0	blr	x8
00000000006dbac4	ldrh	w8, [x19, #0x4]
00000000006dbac8	mov	w9, #0x3
00000000006dbacc	adrp	x10, 790 ; 0x9f1000
00000000006dbad0	add	x10, x10, #0x478
00000000006dbad4	mov	w11, #0x118
00000000006dbad8	adrp	x12, 790 ; 0x9f1000
00000000006dbadc	add	x12, x12, #0x120
00000000006dbae0	umull	x13, w9, w11
00000000006dbae4	ldr	w13, [x12, x13]
00000000006dbae8	cmp	w13, w8
00000000006dbaec	b.le	0x6dbb08
00000000006dbaf0	sub	w9, w9, #0x1
00000000006dbaf4	sub	x10, x10, #0x118
00000000006dbaf8	cmn	w9, #0x1
00000000006dbafc	b.ne	0x6dbae0
00000000006dbb00	mov	w9, #0x16
00000000006dbb04	b	0x6dbb0c
00000000006dbb08	ldr	w9, [x10]
00000000006dbb0c	ldrh	w10, [sp, #0x18]
00000000006dbb10	sub	w10, w10, w9
00000000006dbb14	stp	w9, w10, [x19, #0xc]
00000000006dbb18	cmp	w8, #0x3e7
00000000006dbb1c	b.lo	0x6dbb40
00000000006dbb20	ldr	x8, [x21]
00000000006dbb24	ldr	x8, [x8, #0x30]
00000000006dbb28	add	x1, sp, #0x1e
00000000006dbb2c	mov	x0, x21
00000000006dbb30	mov	w2, #0x2
00000000006dbb34	blr	x8
00000000006dbb38	ldrh	w8, [sp, #0x1e]
00000000006dbb3c	str	w8, [x19, #0x14]
00000000006dbb40	ldr	x8, [x21]
00000000006dbb44	ldr	x8, [x8, #0x30]
00000000006dbb48	add	x1, sp, #0x1d
00000000006dbb4c	mov	x0, x21
00000000006dbb50	mov	w2, #0x1
00000000006dbb54	blr	x8
00000000006dbb58	ldrb	w8, [sp, #0x1d]
00000000006dbb5c	str	w8, [x19, #0x1c]
00000000006dbb60	stur	xzr, [x19, #0x34]
00000000006dbb64	stur	xzr, [x19, #0x44]
00000000006dbb68	stur	xzr, [x19, #0x3c]
00000000006dbb6c	str	wzr, [x19, #0x4c]
00000000006dbb70	ldrh	w1, [x19, #0x4]
00000000006dbb74	cmp	w1, #0x2a
00000000006dbb78	b.lo	0x6dbc44
00000000006dbb7c	ldr	x8, [x21]
00000000006dbb80	ldr	x8, [x8, #0x30]
00000000006dbb84	add	x1, sp, #0x1d
00000000006dbb88	mov	x0, x21
00000000006dbb8c	mov	w2, #0x1
00000000006dbb90	blr	x8
00000000006dbb94	ldrb	w8, [sp, #0x1d]
00000000006dbb98	str	w8, [x19]
00000000006dbb9c	cmp	w8, #0x10
00000000006dbba0	b.ne	0x6dbc38
00000000006dbba4	ldr	x8, [x21]
00000000006dbba8	ldr	x8, [x8, #0x30]
00000000006dbbac	add	x1, sp, #0x20
00000000006dbbb0	mov	x0, x21
00000000006dbbb4	mov	w2, #0x4
00000000006dbbb8	blr	x8
00000000006dbbbc	ldr	x8, [x21]
00000000006dbbc0	ldr	x8, [x8, #0x30]
00000000006dbbc4	add	x1, sp, #0x18
00000000006dbbc8	mov	x0, x21
00000000006dbbcc	mov	w2, #0x4
00000000006dbbd0	blr	x8
00000000006dbbd4	ldr	x8, [x21]
00000000006dbbd8	ldr	x8, [x8, #0x30]
00000000006dbbdc	add	x1, sp, #0x14
00000000006dbbe0	mov	x0, x21
00000000006dbbe4	mov	w2, #0x4
00000000006dbbe8	blr	x8
00000000006dbbec	ldr	x8, [x21]
00000000006dbbf0	ldr	x8, [x8, #0x30]
00000000006dbbf4	add	x1, sp, #0x10
00000000006dbbf8	mov	x0, x21
00000000006dbbfc	mov	w2, #0x4
00000000006dbc00	blr	x8
00000000006dbc04	ldp	s2, s0, [sp, #0x10]
00000000006dbc08	ucvtf	d0, d0
00000000006dbc0c	adrp	x8, 639 ; 0x95a000
00000000006dbc10	ldr	d1, [x8, #0x690]
00000000006dbc14	fdiv	d0, d0, d1
00000000006dbc18	ucvtf	d2, d2
00000000006dbc1c	fdiv	d1, d2, d1
; ... (truncated 202 instructions)
```

### `ScreenParameters::OneLineSummary(bool) const`

- **符号原名**：`__ZNK16ScreenParameters14OneLineSummaryEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：395 行

```asm
00000000006de358	stp	x28, x27, [sp, #-0x50]!
00000000006de35c	stp	x24, x23, [sp, #0x10]
00000000006de360	stp	x22, x21, [sp, #0x20]
00000000006de364	stp	x20, x19, [sp, #0x30]
00000000006de368	stp	x29, x30, [sp, #0x40]
00000000006de36c	add	x29, sp, #0x40
00000000006de370	sub	sp, sp, #0x480
00000000006de374	mov	x21, x1
00000000006de378	mov	x20, x0
00000000006de37c	mov	x19, x8
00000000006de380	adrp	x8, 710 ; 0x9a4000
00000000006de384	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006de388	ldr	x8, [x8]
00000000006de38c	stur	x8, [x29, #-0x48]
00000000006de390	mov	w8, #0x64
00000000006de394	mov	w9, #0x6
00000000006de398	cmp	w1, #0x0
00000000006de39c	csel	w1, w9, w8, ne
00000000006de3a0	ldr	w0, [x0]
00000000006de3a4	mov	x8, x19
00000000006de3a8	bl	__Z17MstFileTypeString11mstFileTypei
00000000006de3ac	cbz	w21, 0x6de404
00000000006de3b0	ldrb	w8, [x19, #0x17]
00000000006de3b4	sxtb	w9, w8
00000000006de3b8	ldr	x10, [x19, #0x8]
00000000006de3bc	cmp	w9, #0x0
00000000006de3c0	csel	x8, x10, x8, lt
00000000006de3c4	cmp	x8, #0x5
00000000006de3c8	b.hi	0x6de404
00000000006de3cc	add	x8, sp, #0x78
00000000006de3d0	mov	x0, x19
00000000006de3d4	mov	w1, #0x6
00000000006de3d8	mov	w2, #0x20
00000000006de3dc	mov	w3, #0x2
00000000006de3e0	bl	__ZN2cs12str_padRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEicNS_14csTruncateModeE
00000000006de3e4	ldrsb	w8, [x19, #0x17]
00000000006de3e8	tbz	w8, #0x1f, 0x6de3f4
00000000006de3ec	ldr	x0, [x19]
00000000006de3f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006de3f4	ldur	q0, [sp, #0x78]
00000000006de3f8	str	q0, [x19]
00000000006de3fc	ldr	x8, [sp, #0x88]
00000000006de400	str	x8, [x19, #0x10]
00000000006de404	ldrh	w22, [x20, #0x4]
00000000006de408	ldr	w23, [x20, #0x1c]
00000000006de40c	mov	x0, x20
00000000006de410	mov	w1, #0x1
00000000006de414	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006de418	mov	x21, x0
00000000006de41c	ldr	w24, [x20, #0x34]
00000000006de420	mov	x0, x20
00000000006de424	mov	w1, #0x1
00000000006de428	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006de42c	add	w8, w24, #0x1f
00000000006de430	add	w9, w24, #0x3e
00000000006de434	cmp	w8, #0x0
00000000006de438	csel	w8, w9, w8, lt
00000000006de43c	lsr	w8, w8, #3
00000000006de440	and	w8, w8, #0x1ffffffc
00000000006de444	add	w8, w8, w21
00000000006de448	lsl	w8, w8, #3
00000000006de44c	ldr	w9, [x20, #0x34]
00000000006de450	add	w10, w9, #0x1f
00000000006de454	add	w9, w9, #0x3e
00000000006de458	cmp	w10, #0x0
00000000006de45c	csel	w9, w9, w10, lt
00000000006de460	asr	w9, w9, #5
00000000006de464	add	w9, w0, w9, lsl #2
00000000006de468	stp	x22, x23, [sp]
00000000006de46c	stp	x8, x9, [sp, #0x10]
00000000006de470	adrp	x2, 625 ; 0x94f000
00000000006de474	add	x2, x2, #0x17 ; literal pool for: "/Vers%3d: Hash#%d, Width=%4d (%4d bytes)"
00000000006de478	add	x0, sp, #0x78
00000000006de47c	mov	w1, #0x400
00000000006de480	bl	0x889940 ; symbol stub for: _snprintf
00000000006de484	add	x1, sp, #0x78
00000000006de488	mov	x0, x19
00000000006de48c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006de490	ldp	w10, w8, [x20, #0x10]
00000000006de494	ldr	w9, [x20, #0xc]
00000000006de498	add	w8, w8, w9
00000000006de49c	add	w8, w8, w10
00000000006de4a0	stp	x9, x10, [sp, #0x8]
00000000006de4a4	str	x8, [sp]
00000000006de4a8	adrp	x2, 625 ; 0x94f000
00000000006de4ac	add	x2, x2, #0x40 ; literal pool for: ". Non-3D:%4d (=ded:%2d + FE:%4d"
00000000006de4b0	add	x0, sp, #0x78
00000000006de4b4	mov	w1, #0x400
00000000006de4b8	bl	0x889940 ; symbol stub for: _snprintf
00000000006de4bc	add	x1, sp, #0x78
00000000006de4c0	mov	x0, x19
00000000006de4c4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006de4c8	ldrh	w8, [x20, #0x4]
00000000006de4cc	cmp	w8, #0x3e7
00000000006de4d0	b.lo	0x6de4fc
00000000006de4d4	ldr	w8, [x20, #0x14]
00000000006de4d8	str	x8, [sp]
00000000006de4dc	adrp	x2, 625 ; 0x94f000
00000000006de4e0	add	x2, x2, #0x60 ; literal pool for: " + Top:%2d"
00000000006de4e4	add	x0, sp, #0x78
00000000006de4e8	mov	w1, #0x400
00000000006de4ec	bl	0x889940 ; symbol stub for: _snprintf
00000000006de4f0	add	x1, sp, #0x78
00000000006de4f4	mov	x0, x19
00000000006de4f8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006de4fc	mov	x0, x20
00000000006de500	mov	w1, #0x0
00000000006de504	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006de508	ldp	w10, w8, [x20, #0x10]
00000000006de50c	ldr	w9, [x20, #0xc]
00000000006de510	add	w8, w8, w9
00000000006de514	add	w8, w8, w10
00000000006de518	cmp	w8, w0, lsl #3
00000000006de51c	b.eq	0x6de588
00000000006de520	mov	x0, x20
00000000006de524	mov	w1, #0x0
00000000006de528	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006de52c	lsl	w8, w0, #3
00000000006de530	ldp	w11, w9, [x20, #0x10]
00000000006de534	ldr	w10, [x20, #0xc]
00000000006de538	add	w9, w10, w9
00000000006de53c	sub	w8, w8, w11
00000000006de540	sub	w0, w8, w9
00000000006de544	adrp	x1, 625 ; 0x94f000
00000000006de548	add	x1, x1, #0x6b ; literal pool for: " + Unused:%2d"
00000000006de54c	add	x21, sp, #0x60
00000000006de550	add	x8, sp, #0x60
00000000006de554	bl	__ZN2cs8NumToStrEiPKc
00000000006de558	ldrb	w8, [sp, #0x77]
00000000006de55c	sxtb	w9, w8
00000000006de560	ldp	x10, x11, [sp, #0x60]
00000000006de564	cmp	w9, #0x0
00000000006de568	csel	x1, x10, x21, lt
00000000006de56c	csel	x2, x11, x8, lt
00000000006de570	mov	x0, x19
00000000006de574	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006de578	ldrsb	w8, [sp, #0x77]
00000000006de57c	tbz	w8, #0x1f, 0x6de588
00000000006de580	ldr	x0, [sp, #0x60]
00000000006de584	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006de588	ldrh	w8, [x20, #0x4]
00000000006de58c	cmp	w8, #0x4f
00000000006de590	b.ne	0x6de650
00000000006de594	adrp	x1, 625 ; 0x94f000
00000000006de598	add	x1, x1, #0x79 ; literal pool for: " <+Alk="
00000000006de59c	add	x0, sp, #0x28
00000000006de5a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006de5a4	ldr	w8, [x20, #0x8]
00000000006de5a8	tst	w8, #0x2
00000000006de5ac	mov	w8, #0x46
00000000006de5b0	mov	w9, #0x54
00000000006de5b4	csel	w1, w9, w8, eq
00000000006de5b8	add	x0, sp, #0x28
00000000006de5bc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006de5c0	ldur	q0, [sp, #0x28]
00000000006de5c4	str	q0, [sp, #0x40]
00000000006de5c8	ldr	x8, [sp, #0x38]
00000000006de5cc	str	x8, [sp, #0x50]
00000000006de5d0	stp	xzr, xzr, [sp, #0x30]
00000000006de5d4	str	xzr, [sp, #0x28]
00000000006de5d8	add	x0, sp, #0x40
00000000006de5dc	mov	w1, #0x3e
00000000006de5e0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006de5e4	ldr	x8, [sp, #0x50]
00000000006de5e8	str	x8, [sp, #0x70]
00000000006de5ec	ldr	q0, [sp, #0x40]
00000000006de5f0	str	q0, [sp, #0x60]
00000000006de5f4	stp	xzr, xzr, [sp, #0x48]
00000000006de5f8	str	xzr, [sp, #0x40]
00000000006de5fc	lsr	x8, x8, #56
00000000006de600	sxtb	w9, w8
00000000006de604	ldp	x10, x11, [sp, #0x60]
00000000006de608	cmp	w9, #0x0
00000000006de60c	add	x9, sp, #0x60
00000000006de610	csel	x1, x10, x9, lt
00000000006de614	csel	x2, x11, x8, lt
00000000006de618	mov	x0, x19
00000000006de61c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006de620	ldrsb	w8, [sp, #0x77]
00000000006de624	tbz	w8, #0x1f, 0x6de630
00000000006de628	ldr	x0, [sp, #0x60]
00000000006de62c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006de630	ldrsb	w8, [sp, #0x57]
00000000006de634	tbz	w8, #0x1f, 0x6de640
00000000006de638	ldr	x0, [sp, #0x40]
00000000006de63c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006de640	ldrsb	w8, [sp, #0x3f]
00000000006de644	tbz	w8, #0x1f, 0x6de650
00000000006de648	ldr	x0, [sp, #0x28]
00000000006de64c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006de650	ldr	x8, [x20, #0x20]
00000000006de654	cbz	x8, 0x6de7ec
00000000006de658	ldp	x9, x8, [x8]
00000000006de65c	cmp	x9, x8
00000000006de660	b.eq	0x6de7ec
00000000006de664	ldr	w0, [x20, #0x28]
00000000006de668	adrp	x1, 625 ; 0x94f000
00000000006de66c	add	x1, x1, #0x81 ; literal pool for: " [Cond=%4d;hash="
00000000006de670	add	x21, sp, #0x60
00000000006de674	add	x8, sp, #0x60
00000000006de678	bl	__ZN2cs8NumToStrEiPKc
00000000006de67c	ldrb	w8, [sp, #0x77]
00000000006de680	sxtb	w9, w8
00000000006de684	ldp	x10, x11, [sp, #0x60]
00000000006de688	cmp	w9, #0x0
00000000006de68c	csel	x1, x10, x21, lt
00000000006de690	csel	x2, x11, x8, lt
00000000006de694	mov	x0, x19
00000000006de698	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006de69c	ldrsb	w8, [sp, #0x77]
00000000006de6a0	tbz	w8, #0x1f, 0x6de6ac
00000000006de6a4	ldr	x0, [sp, #0x60]
00000000006de6a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006de6ac	ldr	x8, [x20, #0x20]
00000000006de6b0	ldr	x21, [x8]
00000000006de6b4	mov	x0, x20
00000000006de6b8	bl	__ZNK16ScreenParameters23GetPreCondenseWideWidthEv
00000000006de6bc	lsl	w1, w0, #1
00000000006de6c0	mov	x0, x21
00000000006de6c4	mov	w2, #0x0
00000000006de6c8	bl	__Z20ccHash32_RotatingXORPKvii
00000000006de6cc	mov	w8, w0
00000000006de6d0	str	x8, [sp, #0x28]
00000000006de6d4	adrp	x1, 625 ; 0x94f000
00000000006de6d8	add	x1, x1, #0x92 ; literal pool for: "%X"
00000000006de6dc	add	x8, sp, #0x40
00000000006de6e0	add	x0, sp, #0x28
00000000006de6e4	bl	__ZN2cs8NumToStrERKyPKc
00000000006de6e8	add	x21, sp, #0x60
00000000006de6ec	add	x8, sp, #0x60
00000000006de6f0	add	x0, sp, #0x40
00000000006de6f4	mov	w1, #0x8
00000000006de6f8	mov	w2, #0x30
00000000006de6fc	mov	w3, #0x2
00000000006de700	bl	__ZN2cs11str_padLeftERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEicNS_14csTruncateModeE
00000000006de704	ldrb	w8, [sp, #0x77]
00000000006de708	sxtb	w9, w8
00000000006de70c	ldp	x10, x11, [sp, #0x60]
00000000006de710	cmp	w9, #0x0
00000000006de714	csel	x1, x10, x21, lt
00000000006de718	csel	x2, x11, x8, lt
00000000006de71c	mov	x0, x19
00000000006de720	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006de724	ldrsb	w8, [sp, #0x77]
00000000006de728	tbz	w8, #0x1f, 0x6de734
00000000006de72c	ldr	x0, [sp, #0x60]
00000000006de730	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006de734	ldrsb	w8, [sp, #0x57]
00000000006de738	tbz	w8, #0x1f, 0x6de744
00000000006de73c	ldr	x0, [sp, #0x40]
; ... (truncated 145 instructions)
```

### `ScreenParameters::Serialize_Out(csBinaryStream&, ccErr**) const`

- **符号原名**：`__ZNK16ScreenParameters13Serialize_OutER14csBinaryStreamPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：290 行

```asm
00000000006dbf48	sub	sp, sp, #0x90
00000000006dbf4c	stp	x24, x23, [sp, #0x50]
00000000006dbf50	stp	x22, x21, [sp, #0x60]
00000000006dbf54	stp	x20, x19, [sp, #0x70]
00000000006dbf58	stp	x29, x30, [sp, #0x80]
00000000006dbf5c	add	x29, sp, #0x80
00000000006dbf60	ldrh	w8, [x0, #0x4]
00000000006dbf64	cmp	w8, #0x17
00000000006dbf68	b.hi	0x6dbfa4
00000000006dbf6c	mov	x21, x2
00000000006dbf70	adrp	x1, 627 ; 0x94e000
00000000006dbf74	add	x1, x1, #0xb75 ; literal pool for: "Bad version"
00000000006dbf78	mov	x0, sp
00000000006dbf7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dbf80	mov	x1, sp
00000000006dbf84	mov	x0, x21
00000000006dbf88	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000006dbf8c	mov	x21, x0
00000000006dbf90	ldrsb	w8, [sp, #0x17]
00000000006dbf94	tbz	w8, #0x1f, 0x6dc370
00000000006dbf98	ldr	x0, [sp]
00000000006dbf9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dbfa0	b	0x6dc370
00000000006dbfa4	mov	x19, x1
00000000006dbfa8	mov	x20, x0
00000000006dbfac	strh	w8, [sp]
00000000006dbfb0	ldr	x8, [x1]
00000000006dbfb4	ldr	x8, [x8, #0x20]
00000000006dbfb8	mov	x1, sp
00000000006dbfbc	mov	x0, x19
00000000006dbfc0	mov	w2, #0x2
00000000006dbfc4	blr	x8
00000000006dbfc8	ldrh	w9, [x20, #0x4]
00000000006dbfcc	ldr	w8, [x20, #0xc]
00000000006dbfd0	cmp	w9, #0x4f
00000000006dbfd4	b.ne	0x6dc034
00000000006dbfd8	strh	w8, [sp]
00000000006dbfdc	ldr	x8, [x19]
00000000006dbfe0	ldr	x8, [x8, #0x20]
00000000006dbfe4	mov	x1, sp
00000000006dbfe8	mov	x0, x19
00000000006dbfec	mov	w2, #0x2
00000000006dbff0	blr	x8
00000000006dbff4	ldr	w8, [x20, #0x10]
00000000006dbff8	strh	w8, [sp]
00000000006dbffc	ldr	x8, [x19]
00000000006dc000	ldr	x8, [x8, #0x20]
00000000006dc004	mov	x1, sp
00000000006dc008	mov	x0, x19
00000000006dc00c	mov	w2, #0x2
00000000006dc010	blr	x8
00000000006dc014	ldr	w8, [x20, #0x8]
00000000006dc018	str	w8, [sp]
00000000006dc01c	ldr	x8, [x19]
00000000006dc020	ldr	x8, [x8, #0x20]
00000000006dc024	mov	x1, sp
00000000006dc028	mov	x0, x19
00000000006dc02c	mov	w2, #0x4
00000000006dc030	b	0x6dc058
00000000006dc034	ldp	w10, w9, [x20, #0x10]
00000000006dc038	add	w8, w9, w8
00000000006dc03c	add	w8, w8, w10
00000000006dc040	strh	w8, [sp]
00000000006dc044	ldr	x8, [x19]
00000000006dc048	ldr	x8, [x8, #0x20]
00000000006dc04c	mov	x1, sp
00000000006dc050	mov	x0, x19
00000000006dc054	mov	w2, #0x2
00000000006dc058	blr	x8
00000000006dc05c	ldrh	w8, [x20, #0x4]
00000000006dc060	cmp	w8, #0x3e7
00000000006dc064	b.lo	0x6dc088
00000000006dc068	ldr	w8, [x20, #0x14]
00000000006dc06c	strh	w8, [sp]
00000000006dc070	ldr	x8, [x19]
00000000006dc074	ldr	x8, [x8, #0x20]
00000000006dc078	mov	x1, sp
00000000006dc07c	mov	x0, x19
00000000006dc080	mov	w2, #0x2
00000000006dc084	blr	x8
00000000006dc088	ldr	w8, [x20, #0x1c]
00000000006dc08c	strb	w8, [sp]
00000000006dc090	ldr	x8, [x19]
00000000006dc094	ldr	x8, [x8, #0x20]
00000000006dc098	mov	w21, #0x1
00000000006dc09c	mov	x1, sp
00000000006dc0a0	mov	x0, x19
00000000006dc0a4	mov	w2, #0x1
00000000006dc0a8	blr	x8
00000000006dc0ac	ldrh	w8, [x20, #0x4]
00000000006dc0b0	cmp	w8, #0x2a
00000000006dc0b4	b.lo	0x6dc370
00000000006dc0b8	ldr	w8, [x20]
00000000006dc0bc	strb	w8, [sp]
00000000006dc0c0	ldr	x8, [x19]
00000000006dc0c4	ldr	x8, [x8, #0x20]
00000000006dc0c8	mov	x1, sp
00000000006dc0cc	mov	x0, x19
00000000006dc0d0	mov	w2, #0x1
00000000006dc0d4	blr	x8
00000000006dc0d8	ldr	w8, [x20]
00000000006dc0dc	cmp	w8, #0x10
00000000006dc0e0	b.ne	0x6dc194
00000000006dc0e4	adrp	x8, 638 ; 0x95a000
00000000006dc0e8	ldr	d0, [x8, #0x690]
00000000006dc0ec	ldp	d1, d2, [x20, #0x40]
00000000006dc0f0	fmul	d1, d1, d0
00000000006dc0f4	fcmp	d1, #0.0
00000000006dc0f8	fmov	d3, #-0.50000000
00000000006dc0fc	fmov	d4, #0.50000000
00000000006dc100	fcsel	d5, d4, d3, gt
00000000006dc104	fadd	d1, d1, d5
00000000006dc108	ldp	w8, w21, [x20, #0x38]
00000000006dc10c	fcvtzs	w22, d1
00000000006dc110	fmul	d0, d2, d0
00000000006dc114	fcmp	d0, #0.0
00000000006dc118	fcsel	d1, d4, d3, gt
00000000006dc11c	fadd	d0, d0, d1
00000000006dc120	fcvtzs	w23, d0
00000000006dc124	str	w8, [sp]
00000000006dc128	ldr	x8, [x19]
00000000006dc12c	ldr	x8, [x8, #0x20]
00000000006dc130	mov	x1, sp
00000000006dc134	mov	x0, x19
00000000006dc138	mov	w2, #0x4
00000000006dc13c	blr	x8
00000000006dc140	str	w21, [sp]
00000000006dc144	ldr	x8, [x19]
00000000006dc148	ldr	x8, [x8, #0x20]
00000000006dc14c	mov	x1, sp
00000000006dc150	mov	x0, x19
00000000006dc154	mov	w2, #0x4
00000000006dc158	blr	x8
00000000006dc15c	str	w22, [sp]
00000000006dc160	ldr	x8, [x19]
00000000006dc164	ldr	x8, [x8, #0x20]
00000000006dc168	mov	x1, sp
00000000006dc16c	mov	x0, x19
00000000006dc170	mov	w2, #0x4
00000000006dc174	blr	x8
00000000006dc178	str	w23, [sp]
00000000006dc17c	ldr	x8, [x19]
00000000006dc180	ldr	x8, [x8, #0x20]
00000000006dc184	mov	x1, sp
00000000006dc188	mov	x0, x19
00000000006dc18c	mov	w2, #0x4
00000000006dc190	blr	x8
00000000006dc194	ldrh	w8, [x20, #0x4]
00000000006dc198	cmp	w8, #0x40
00000000006dc19c	b.lo	0x6dc36c
00000000006dc1a0	ldr	w8, [x20, #0x18]
00000000006dc1a4	strb	w8, [sp]
00000000006dc1a8	ldr	x8, [x19]
00000000006dc1ac	ldr	x8, [x8, #0x20]
00000000006dc1b0	mov	x1, sp
00000000006dc1b4	mov	x0, x19
00000000006dc1b8	mov	w2, #0x1
00000000006dc1bc	blr	x8
00000000006dc1c0	ldr	x8, [x20, #0x20]
00000000006dc1c4	cbz	x8, 0x6dc1dc
00000000006dc1c8	ldr	w9, [x8, #0x8]
00000000006dc1cc	ldr	w8, [x8]
00000000006dc1d0	sub	w8, w9, w8
00000000006dc1d4	ubfx	w21, w8, #1, #16
00000000006dc1d8	b	0x6dc1e0
00000000006dc1dc	mov	w21, #0x0
00000000006dc1e0	ldrh	w22, [x20, #0x4]
00000000006dc1e4	cmp	w22, #0x4f
00000000006dc1e8	b.ne	0x6dc24c
00000000006dc1ec	mov	w8, #0x3
00000000006dc1f0	strh	w8, [sp]
00000000006dc1f4	ldr	x8, [x19]
00000000006dc1f8	ldr	x8, [x8, #0x20]
00000000006dc1fc	mov	x1, sp
00000000006dc200	mov	x0, x19
00000000006dc204	mov	w2, #0x2
00000000006dc208	blr	x8
00000000006dc20c	ldr	w8, [x20, #0x2c]
00000000006dc210	strb	w8, [sp]
00000000006dc214	ldr	x8, [x19]
00000000006dc218	ldr	x8, [x8, #0x20]
00000000006dc21c	mov	x1, sp
00000000006dc220	mov	x0, x19
00000000006dc224	mov	w2, #0x1
00000000006dc228	blr	x8
00000000006dc22c	ldrb	w8, [x20, #0x30]
00000000006dc230	strb	w8, [sp]
00000000006dc234	ldr	x8, [x19]
00000000006dc238	ldr	x8, [x8, #0x20]
00000000006dc23c	mov	x1, sp
00000000006dc240	mov	x0, x19
00000000006dc244	mov	w2, #0x1
00000000006dc248	blr	x8
00000000006dc24c	strh	w21, [sp]
00000000006dc250	ldr	x8, [x19]
00000000006dc254	ldr	x8, [x8, #0x20]
00000000006dc258	mov	x1, sp
00000000006dc25c	mov	x0, x19
00000000006dc260	mov	w2, #0x2
00000000006dc264	blr	x8
00000000006dc268	cbz	w21, 0x6dc344
00000000006dc26c	cmp	w22, #0x4f
00000000006dc270	b.ne	0x6dc308
00000000006dc274	ldr	w8, [x20, #0x28]
00000000006dc278	strh	w8, [sp]
00000000006dc27c	ldr	x8, [x19]
00000000006dc280	ldr	x8, [x8, #0x20]
00000000006dc284	mov	x1, sp
00000000006dc288	mov	x0, x19
00000000006dc28c	mov	w2, #0x2
00000000006dc290	blr	x8
00000000006dc294	mov	x0, sp
00000000006dc298	mov	x1, x19
00000000006dc29c	bl	__ZN14ccStreamPackerC1ER14csBinaryStream
00000000006dc2a0	ldr	x8, [x20, #0x20]
00000000006dc2a4	ldr	x22, [x8]
00000000006dc2a8	mov	w23, #0xffff
00000000006dc2ac	ldrh	w1, [x22]
00000000006dc2b0	cmp	w1, w23
00000000006dc2b4	b.eq	0x6dc2c0
00000000006dc2b8	ldr	w2, [x20, #0x28]
00000000006dc2bc	b	0x6dc2c8
00000000006dc2c0	ldr	w2, [x20, #0x28]
00000000006dc2c4	mov	x1, x2
00000000006dc2c8	mov	x0, sp
00000000006dc2cc	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
00000000006dc2d0	add	x22, x22, #0x2
00000000006dc2d4	subs	w21, w21, #0x1
00000000006dc2d8	b.ne	0x6dc2ac
00000000006dc2dc	mov	x0, sp
00000000006dc2e0	bl	__ZN14ccStreamPacker11DoneWritingEv
00000000006dc2e4	adrp	x8, 737 ; 0x9bd000
00000000006dc2e8	add	x8, x8, #0x818
00000000006dc2ec	add	x8, x8, #0x10
00000000006dc2f0	str	x8, [sp]
00000000006dc2f4	ldr	x0, [sp, #0x20]
00000000006dc2f8	cbz	x0, 0x6dc344
00000000006dc2fc	str	x0, [sp, #0x28]
00000000006dc300	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dc304	b	0x6dc344
00000000006dc308	ldr	x8, [x20, #0x20]
00000000006dc30c	ldr	x1, [x8]
00000000006dc310	lsl	w2, w21, #1
00000000006dc314	ldr	x8, [x19]
00000000006dc318	ldr	x8, [x8, #0x18]
00000000006dc31c	mov	x0, x19
00000000006dc320	blr	x8
00000000006dc324	ldr	w8, [x20, #0x28]
00000000006dc328	str	w8, [sp]
00000000006dc32c	ldr	x8, [x19]
; ... (truncated 40 instructions)
```

### `ScreenParameters::SuggestLayout(mstFileType, unsigned short, int, int, int)`

- **符号原名**：`__ZN16ScreenParameters13SuggestLayoutE11mstFileTypetiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：146 行

```asm
00000000006da6e8	stp	x26, x25, [sp, #-0x50]!
00000000006da6ec	stp	x24, x23, [sp, #0x10]
00000000006da6f0	stp	x22, x21, [sp, #0x20]
00000000006da6f4	stp	x20, x19, [sp, #0x30]
00000000006da6f8	stp	x29, x30, [sp, #0x40]
00000000006da6fc	add	x29, sp, #0x40
00000000006da700	mov	x20, x5
00000000006da704	mov	x23, x4
00000000006da708	mov	x22, x2
00000000006da70c	mov	x21, x1
00000000006da710	mov	x19, x0
00000000006da714	mov	w8, #0x3
00000000006da718	adrp	x9, 791 ; 0x9f1000
00000000006da71c	add	x9, x9, #0x478
00000000006da720	mov	w10, #0x118
00000000006da724	adrp	x11, 791 ; 0x9f1000
00000000006da728	add	x11, x11, #0x120
00000000006da72c	umull	x12, w8, w10
00000000006da730	ldr	w12, [x11, x12]
00000000006da734	cmp	w12, w22
00000000006da738	b.le	0x6da754
00000000006da73c	sub	w8, w8, #0x1
00000000006da740	sub	x9, x9, #0x118
00000000006da744	cmn	w8, #0x1
00000000006da748	b.ne	0x6da72c
00000000006da74c	mov	w24, #0x16
00000000006da750	b	0x6da758
00000000006da754	ldr	w24, [x9]
00000000006da758	cmp	w3, #0x0
00000000006da75c	b.le	0x6da770
00000000006da760	add	w8, w24, #0xd
00000000006da764	cmp	w8, w3
00000000006da768	csel	w25, w8, w3, gt
00000000006da76c	b	0x6da77c
00000000006da770	mov	x0, x22
00000000006da774	bl	__ZN16ScreenParameters18GetDefaultWidth_FEEt
00000000006da778	add	w25, w0, w24
00000000006da77c	str	w21, [x19]
00000000006da780	ldrh	w8, [x19, #0x4]
00000000006da784	cmp	w8, w22
00000000006da788	b.eq	0x6da790
00000000006da78c	strh	w22, [x19, #0x4]
00000000006da790	str	w24, [x19, #0xc]
00000000006da794	add	x0, x19, #0x20
00000000006da798	stur	xzr, [x19, #0x34]
00000000006da79c	stur	xzr, [x19, #0x44]
00000000006da7a0	stur	xzr, [x19, #0x3c]
00000000006da7a4	str	wzr, [x19, #0x4c]
00000000006da7a8	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006da7ac	str	wzr, [x19, #0x28]
00000000006da7b0	mov	x0, x22
00000000006da7b4	mov	x1, x23
00000000006da7b8	bl	__ZN16ScreenParameters19SuggestHashFunctionEti
00000000006da7bc	str	w0, [x19, #0x1c]
00000000006da7c0	cmp	w22, #0x17
00000000006da7c4	b.hi	0x6da7d8
00000000006da7c8	adrp	x8, 656 ; 0x96a000
00000000006da7cc	ldr	d0, [x8, #0x370]
00000000006da7d0	str	d0, [x19, #0x10]
00000000006da7d4	b	0x6da8f0
00000000006da7d8	sub	w8, w25, w24
00000000006da7dc	mov	w9, #0xd
00000000006da7e0	cmp	w8, #0xd
00000000006da7e4	csel	w26, w8, w9, gt
00000000006da7e8	cmp	w22, #0x3e7
00000000006da7ec	b.lo	0x6da80c
00000000006da7f0	mov	w8, #0xcccd
00000000006da7f4	movk	w8, #0xcccc, lsl #16
00000000006da7f8	umull	x8, w26, w8
00000000006da7fc	lsr	x0, x8, #34
00000000006da800	bl	__ZN2cs11csFindPrimeEi
00000000006da804	mov	x23, x0
00000000006da808	b	0x6da810
00000000006da80c	mov	w23, #0x0
00000000006da810	sub	w8, w26, w23
00000000006da814	and	w9, w8, #0x1
00000000006da818	add	w8, w8, w9
00000000006da81c	sub	w26, w8, #0x1
00000000006da820	cmp	w22, #0x3d
00000000006da824	b.lo	0x6da8b4
00000000006da828	tbnz	w26, #0x1f, 0x6da8b4
00000000006da82c	cmp	w22, #0x41
00000000006da830	b.hi	0x6da878
00000000006da834	sub	w0, w26, #0x10
00000000006da838	bl	__ZN2cs11csFindPrimeEi
00000000006da83c	sub	w8, w26, #0x1
00000000006da840	add	w9, w26, #0x1e
00000000006da844	cmp	w8, #0x0
00000000006da848	csel	w8, w9, w8, lt
00000000006da84c	asr	w22, w8, #5
00000000006da850	mov	x26, x0
00000000006da854	add	w0, w0, #0x2
00000000006da858	bl	__ZN2cs11csFindPrimeEi
00000000006da85c	sub	w8, w0, #0x1
00000000006da860	add	w9, w0, #0x1e
00000000006da864	cmp	w8, #0x0
00000000006da868	csel	w8, w9, w8, lt
00000000006da86c	cmp	w22, w8, asr #5
00000000006da870	b.ge	0x6da850
00000000006da874	b	0x6da8b4
00000000006da878	add	w8, w25, #0x1f
00000000006da87c	negs	w9, w8
00000000006da880	and	w9, w9, #0x1f
00000000006da884	and	w10, w8, #0x1f
00000000006da888	csneg	w9, w10, w9, mi
00000000006da88c	add	w9, w24, w9
00000000006da890	sub	w8, w8, w23
00000000006da894	sub	w8, w8, w9
00000000006da898	and	w9, w8, #0x1
00000000006da89c	add	w8, w8, w9
00000000006da8a0	sub	w22, w8, #0x1
00000000006da8a4	mov	x0, x22
00000000006da8a8	bl	__ZN2cs9csIsPrimeEi
00000000006da8ac	sub	w22, w22, #0x2
00000000006da8b0	cbz	w0, 0x6da8a4
00000000006da8b4	stp	w26, w23, [x19, #0x10]
00000000006da8b8	cmp	w21, #0x10
00000000006da8bc	b.ne	0x6da8f0
00000000006da8c0	mov	w0, #0x258
00000000006da8c4	bl	__ZN2cs11csFindPrimeEi
00000000006da8c8	str	w0, [x19, #0x38]
00000000006da8cc	mov	w0, #0x960
00000000006da8d0	bl	__ZN2cs11csFindPrimeEi
00000000006da8d4	str	w0, [x19, #0x3c]
00000000006da8d8	ldr	w8, [x19, #0x38]
00000000006da8dc	add	w8, w8, w0
00000000006da8e0	str	w8, [x19, #0x34]
00000000006da8e4	adrp	x8, 656 ; 0x96a000
00000000006da8e8	ldr	q0, [x8, #0x320]
00000000006da8ec	str	q0, [x19, #0x40]
00000000006da8f0	cmp	w20, #0x0
00000000006da8f4	b.gt	0x6da914
00000000006da8f8	ldr	w0, [x19, #0x10]
00000000006da8fc	ldrh	w1, [x19, #0x4]
00000000006da900	ldr	w8, [x19]
00000000006da904	cmp	w8, #0x20
00000000006da908	cset	w2, eq
00000000006da90c	bl	__ZN16ScreenParameters22SuggestMaxFragmentSizeEitb
00000000006da910	mov	x20, x0
00000000006da914	str	w20, [x19, #0x18]
00000000006da918	ldp	x29, x30, [sp, #0x40]
00000000006da91c	ldp	x20, x19, [sp, #0x30]
00000000006da920	ldp	x22, x21, [sp, #0x20]
00000000006da924	ldp	x24, x23, [sp, #0x10]
00000000006da928	ldp	x26, x25, [sp], #0x50
00000000006da92c	ret
```

### `ScreenParameters::DumpBitscreenDiffs(char const*, ccSet const&, ccSet const&) const`

- **符号原名**：`__ZNK16ScreenParameters18DumpBitscreenDiffsEPKcRK5ccSetS4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：107 行

```asm
00000000006dd5b4	sub	sp, sp, #0xe0
00000000006dd5b8	stp	x26, x25, [sp, #0x90]
00000000006dd5bc	stp	x24, x23, [sp, #0xa0]
00000000006dd5c0	stp	x22, x21, [sp, #0xb0]
00000000006dd5c4	stp	x20, x19, [sp, #0xc0]
00000000006dd5c8	stp	x29, x30, [sp, #0xd0]
00000000006dd5cc	add	x29, sp, #0xd0
00000000006dd5d0	mov	x19, x1
00000000006dd5d4	mov	x20, x0
00000000006dd5d8	add	x8, sp, #0x38
00000000006dd5dc	mov	x0, x2
00000000006dd5e0	mov	x1, x3
00000000006dd5e4	bl	__ZNK5ccSetmiERKS_
00000000006dd5e8	ldr	w0, [sp, #0x8c]
00000000006dd5ec	tbz	w0, #0x1f, 0x6dd5fc
00000000006dd5f0	add	x0, sp, #0x38
00000000006dd5f4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006dd5f8	str	w0, [sp, #0x8c]
00000000006dd5fc	cmp	w0, #0xb
00000000006dd600	b.lt	0x6dd624
00000000006dd604	str	x19, [sp]
00000000006dd608	adrp	x0, 792 ; 0x9f5000
00000000006dd60c	add	x0, x0, #0x968
00000000006dd610	adrp	x1, 585 ; 0x926000
00000000006dd614	add	x1, x1, #0x2b6 ; literal pool for: "%s (more than 10). Bits are:"
00000000006dd618	bl	__ZN8ccOutput6FormatEPKcz
00000000006dd61c	add	x0, sp, #0x38
00000000006dd620	bl	__ZNK5ccSet4DumpEv
00000000006dd624	add	x0, sp, #0x38
00000000006dd628	mov	w1, #-0x1
00000000006dd62c	bl	__ZNK5ccSet7NextMemEi
00000000006dd630	mov	x21, x0
00000000006dd634	mov	w25, #0xc
00000000006dd638	adrp	x22, 792 ; 0x9f5000
00000000006dd63c	add	x22, x22, #0x968
00000000006dd640	add	x26, sp, #0x8
00000000006dd644	adrp	x23, 585 ; 0x926000
00000000006dd648	add	x23, x23, #0x2d3 ; literal pool for: "%s %3d: %s\n"
00000000006dd64c	cmn	w21, #0x1
00000000006dd650	b.eq	0x6dd6e8
00000000006dd654	add	x0, sp, #0x20
00000000006dd658	mov	x1, x23
00000000006dd65c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd660	add	x1, sp, #0x20
00000000006dd664	mov	x0, x22
00000000006dd668	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006dd66c	mov	x0, x22
00000000006dd670	mov	x1, x19
00000000006dd674	bl	__ZN8ccOutputlsEPKc
00000000006dd678	mov	x1, x21
00000000006dd67c	bl	__ZN8ccOutputlsEi
00000000006dd680	mov	x24, x0
00000000006dd684	add	x8, sp, #0x8
00000000006dd688	mov	x0, x20
00000000006dd68c	mov	x1, x21
00000000006dd690	bl	__ZNK16ScreenParameters11DescribeBitEi
00000000006dd694	ldrsb	w8, [sp, #0x1f]
00000000006dd698	ldr	x9, [sp, #0x8]
00000000006dd69c	cmp	w8, #0x0
00000000006dd6a0	csel	x1, x9, x26, lt
00000000006dd6a4	mov	x0, x24
00000000006dd6a8	bl	__ZN8ccOutputlsEPKc
00000000006dd6ac	ldrsb	w8, [sp, #0x1f]
00000000006dd6b0	tbz	w8, #0x1f, 0x6dd6bc
00000000006dd6b4	ldr	x0, [sp, #0x8]
00000000006dd6b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd6bc	ldrsb	w8, [sp, #0x37]
00000000006dd6c0	tbz	w8, #0x1f, 0x6dd6cc
00000000006dd6c4	ldr	x0, [sp, #0x20]
00000000006dd6c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd6cc	subs	w25, w25, #0x1
00000000006dd6d0	b.eq	0x6dd6e8
00000000006dd6d4	add	x0, sp, #0x38
00000000006dd6d8	mov	x1, x21
00000000006dd6dc	bl	__ZNK5ccSet7NextMemEi
00000000006dd6e0	mov	x21, x0
00000000006dd6e4	b	0x6dd64c
00000000006dd6e8	add	x0, sp, #0x38
00000000006dd6ec	bl	__ZN5ccSetD1Ev
00000000006dd6f0	ldp	x29, x30, [sp, #0xd0]
00000000006dd6f4	ldp	x20, x19, [sp, #0xc0]
00000000006dd6f8	ldp	x22, x21, [sp, #0xb0]
00000000006dd6fc	ldp	x24, x23, [sp, #0xa0]
00000000006dd700	ldp	x26, x25, [sp, #0x90]
00000000006dd704	add	sp, sp, #0xe0
00000000006dd708	ret
00000000006dd70c	b	0x6dd734
00000000006dd710	b	0x6dd734
00000000006dd714	b	0x6dd734
00000000006dd718	mov	x19, x0
00000000006dd71c	ldrsb	w8, [sp, #0x1f]
00000000006dd720	tbz	w8, #0x1f, 0x6dd740
00000000006dd724	ldr	x0, [sp, #0x8]
00000000006dd728	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd72c	b	0x6dd740
00000000006dd730	b	0x6dd73c
00000000006dd734	mov	x19, x0
00000000006dd738	b	0x6dd750
00000000006dd73c	mov	x19, x0
00000000006dd740	ldrsb	w8, [sp, #0x37]
00000000006dd744	tbz	w8, #0x1f, 0x6dd750
00000000006dd748	ldr	x0, [sp, #0x20]
00000000006dd74c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd750	add	x0, sp, #0x38
00000000006dd754	bl	__ZN5ccSetD1Ev
00000000006dd758	mov	x0, x19
00000000006dd75c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ScreenParameters::Compare(ScreenParameters const&) const`

- **符号原名**：`__ZNK16ScreenParameters7CompareERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000006dab60	stp	x29, x30, [sp, #-0x10]!
00000000006dab64	mov	x29, sp
00000000006dab68	mov	x8, x0
00000000006dab6c	ldr	w9, [x0]
00000000006dab70	ldr	w10, [x1]
00000000006dab74	subs	w0, w10, w9
00000000006dab78	b.ne	0x6dac78
00000000006dab7c	ldrh	w9, [x8, #0x4]
00000000006dab80	ldrh	w10, [x1, #0x4]
00000000006dab84	subs	w0, w10, w9
00000000006dab88	b.ne	0x6dac78
00000000006dab8c	ldr	w9, [x8, #0xc]
00000000006dab90	ldr	w10, [x1, #0xc]
00000000006dab94	subs	w0, w10, w9
00000000006dab98	b.ne	0x6dac78
00000000006dab9c	ldr	w9, [x8, #0x10]
00000000006daba0	ldr	w10, [x1, #0x10]
00000000006daba4	subs	w0, w10, w9
00000000006daba8	b.ne	0x6dac78
00000000006dabac	ldr	w9, [x8, #0x14]
00000000006dabb0	ldr	w10, [x1, #0x14]
00000000006dabb4	subs	w0, w10, w9
00000000006dabb8	b.ne	0x6dac78
00000000006dabbc	ldr	w9, [x8, #0x18]
00000000006dabc0	ldr	w10, [x1, #0x18]
00000000006dabc4	subs	w0, w10, w9
00000000006dabc8	b.ne	0x6dac78
00000000006dabcc	ldr	w9, [x8, #0x1c]
00000000006dabd0	ldr	w10, [x1, #0x1c]
00000000006dabd4	subs	w0, w10, w9
00000000006dabd8	b.ne	0x6dac78
00000000006dabdc	ldr	w9, [x8, #0x28]
00000000006dabe0	ldr	w10, [x1, #0x28]
00000000006dabe4	subs	w0, w10, w9
00000000006dabe8	b.ne	0x6dac78
00000000006dabec	ldr	x9, [x8, #0x20]
00000000006dabf0	cmp	x9, #0x0
00000000006dabf4	cset	w11, ne
00000000006dabf8	ldr	x10, [x1, #0x20]
00000000006dabfc	cmp	x10, #0x0
00000000006dac00	cset	w12, eq
00000000006dac04	eor	w11, w11, w12
00000000006dac08	tbz	w11, #0x0, 0x6dac6c
00000000006dac0c	ldr	w11, [x8, #0x34]
00000000006dac10	ldr	w12, [x1, #0x34]
00000000006dac14	subs	w0, w12, w11
00000000006dac18	b.ne	0x6dac78
00000000006dac1c	ldr	w11, [x8, #0x38]
00000000006dac20	ldr	w12, [x1, #0x38]
00000000006dac24	subs	w0, w12, w11
00000000006dac28	b.ne	0x6dac78
00000000006dac2c	ldr	w11, [x8, #0x3c]
00000000006dac30	ldr	w12, [x1, #0x3c]
00000000006dac34	subs	w0, w12, w11
00000000006dac38	b.ne	0x6dac78
00000000006dac3c	ldr	d0, [x8, #0x40]
00000000006dac40	ldr	d1, [x1, #0x40]
00000000006dac44	fcmp	d0, d1
00000000006dac48	b.ne	0x6dac5c
00000000006dac4c	ldr	d0, [x8, #0x48]
00000000006dac50	ldr	d1, [x1, #0x48]
00000000006dac54	fcmp	d0, d1
00000000006dac58	b.eq	0x6dac80
00000000006dac5c	fcvtzs	w8, d1
00000000006dac60	fcvtzs	w9, d0
00000000006dac64	sub	w0, w8, w9
00000000006dac68	b	0x6dac78
00000000006dac6c	cmp	x9, #0x0
00000000006dac70	mov	w8, #-0x1
00000000006dac74	cneg	w0, w8, ne
00000000006dac78	ldp	x29, x30, [sp], #0x10
00000000006dac7c	ret
00000000006dac80	cbz	x9, 0x6dacb8
00000000006dac84	ldp	x8, x11, [x9]
00000000006dac88	sub	x2, x11, x8
00000000006dac8c	lsr	x9, x2, #1
00000000006dac90	ldp	x1, x12, [x10]
00000000006dac94	sub	x10, x12, x1
00000000006dac98	lsr	x10, x10, #1
00000000006dac9c	subs	w0, w9, w10
00000000006daca0	b.ne	0x6dac78
00000000006daca4	cmp	x8, x11
00000000006daca8	b.eq	0x6dacb8
00000000006dacac	mov	x0, x8
00000000006dacb0	bl	0x88967c ; symbol stub for: _memcmp
00000000006dacb4	b	0x6dac78
00000000006dacb8	mov	w0, #0x0
00000000006dacbc	b	0x6dac78
```

### `ScreenParameters::IsValid() const`

- **符号原名**：`__ZNK16ScreenParameters7IsValidEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000006dc554	stp	x20, x19, [sp, #-0x20]!
00000000006dc558	stp	x29, x30, [sp, #0x10]
00000000006dc55c	add	x29, sp, #0x10
00000000006dc560	ldr	w8, [x0, #0x10]
00000000006dc564	mov	w9, #0xc350
00000000006dc568	cmp	w8, w9
00000000006dc56c	b.hi	0x6dc690
00000000006dc570	mov	x19, x0
00000000006dc574	ldr	x10, [x0, #0x20]
00000000006dc578	cbz	x10, 0x6dc5b0
00000000006dc57c	ldp	x9, x10, [x10]
00000000006dc580	cmp	x9, x10
00000000006dc584	b.eq	0x6dc5b0
00000000006dc588	mov	w11, #0xffff
00000000006dc58c	ldrh	w12, [x9]
00000000006dc590	cmp	w12, w11
00000000006dc594	b.eq	0x6dc5a4
00000000006dc598	ldr	w13, [x19, #0x28]
00000000006dc59c	cmp	w13, w12
00000000006dc5a0	b.le	0x6dc690
00000000006dc5a4	add	x9, x9, #0x2
00000000006dc5a8	cmp	x9, x10
00000000006dc5ac	b.ne	0x6dc58c
00000000006dc5b0	ldrh	w10, [x19, #0x4]
00000000006dc5b4	ldr	w9, [x19, #0xc]
00000000006dc5b8	cmp	w10, #0x17
00000000006dc5bc	b.hi	0x6dc5d8
00000000006dc5c0	mov	w0, #0x0
00000000006dc5c4	cmp	w9, #0x16
00000000006dc5c8	b.ne	0x6dc694
00000000006dc5cc	cmp	w8, #0xdf
00000000006dc5d0	b.ne	0x6dc694
00000000006dc5d4	mov	w9, #0x16
00000000006dc5d8	mov	w8, #0x3
00000000006dc5dc	adrp	x11, 789 ; 0x9f1000
00000000006dc5e0	add	x11, x11, #0x478
00000000006dc5e4	mov	w12, #0x118
00000000006dc5e8	adrp	x13, 789 ; 0x9f1000
00000000006dc5ec	add	x13, x13, #0x120
00000000006dc5f0	umull	x14, w8, w12
00000000006dc5f4	ldr	w14, [x13, x14]
00000000006dc5f8	cmp	w14, w10
00000000006dc5fc	b.le	0x6dc618
00000000006dc600	sub	w8, w8, #0x1
00000000006dc604	sub	x11, x11, #0x118
00000000006dc608	cmn	w8, #0x1
00000000006dc60c	b.ne	0x6dc5f0
00000000006dc610	mov	w8, #0x16
00000000006dc614	b	0x6dc61c
00000000006dc618	ldr	w8, [x11]
00000000006dc61c	cmp	w9, w8
00000000006dc620	b.ne	0x6dc690
00000000006dc624	ldr	w8, [x19, #0x1c]
00000000006dc628	cmp	w8, #0x7
00000000006dc62c	b.hi	0x6dc690
00000000006dc630	ldr	w8, [x19, #0x18]
00000000006dc634	sub	w8, w8, #0x1
00000000006dc638	cmp	w8, #0xf
00000000006dc63c	b.hi	0x6dc690
00000000006dc640	ldr	w0, [x19]
00000000006dc644	tst	w0, #0xffffffc1
00000000006dc648	b.ne	0x6dc690
00000000006dc64c	bl	__Z15ccNumBitsInWordj
00000000006dc650	cmp	w0, #0x1
00000000006dc654	b.ne	0x6dc690
00000000006dc658	ldp	w9, w8, [x19, #0x38]
00000000006dc65c	ldr	w10, [x19, #0x34]
00000000006dc660	add	w8, w8, w9
00000000006dc664	cmp	w8, w10
00000000006dc668	b.ne	0x6dc690
00000000006dc66c	ldr	w9, [x19]
00000000006dc670	cmp	w9, #0x10
00000000006dc674	b.ne	0x6dc6a0
00000000006dc678	ldr	d0, [x19, #0x40]
00000000006dc67c	fcmp	d0, #0.0
00000000006dc680	b.eq	0x6dc690
00000000006dc684	ldr	d0, [x19, #0x48]
00000000006dc688	fcmp	d0, #0.0
00000000006dc68c	b.ne	0x6dc6ac
00000000006dc690	mov	w0, #0x0
00000000006dc694	ldp	x29, x30, [sp, #0x10]
00000000006dc698	ldp	x20, x19, [sp], #0x20
00000000006dc69c	ret
00000000006dc6a0	cmp	w8, #0x0
00000000006dc6a4	cset	w0, eq
00000000006dc6a8	b	0x6dc694
00000000006dc6ac	mov	w0, #0x1
00000000006dc6b0	b	0x6dc694
```

### `ScreenParameters::MakeSaneByVersion()`

- **符号原名**：`__ZN16ScreenParameters17MakeSaneByVersionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000006dc3d0	stp	x20, x19, [sp, #-0x20]!
00000000006dc3d4	stp	x29, x30, [sp, #0x10]
00000000006dc3d8	add	x29, sp, #0x10
00000000006dc3dc	ldrh	w2, [x0, #0x4]
00000000006dc3e0	cbz	w2, 0x6dc500
00000000006dc3e4	mov	x19, x0
00000000006dc3e8	cmp	w2, #0x19
00000000006dc3ec	b.hs	0x6dc3f8
00000000006dc3f0	mov	w4, #0x1
00000000006dc3f4	b	0x6dc404
00000000006dc3f8	ldr	w4, [x19, #0x1c]
00000000006dc3fc	tbz	w4, #0x1f, 0x6dc408
00000000006dc400	mov	w4, #0x0
00000000006dc404	str	w4, [x19, #0x1c]
00000000006dc408	ldr	w8, [x19, #0x10]
00000000006dc40c	tbnz	w8, #0x1f, 0x6dc454
00000000006dc410	ldr	w8, [x19, #0xc]
00000000006dc414	mov	w9, #0x3
00000000006dc418	adrp	x10, 789 ; 0x9f1000
00000000006dc41c	add	x10, x10, #0x478
00000000006dc420	mov	w11, #0x118
00000000006dc424	adrp	x12, 789 ; 0x9f1000
00000000006dc428	add	x12, x12, #0x120
00000000006dc42c	umull	x13, w9, w11
00000000006dc430	ldr	w13, [x12, x13]
00000000006dc434	cmp	w13, w2
00000000006dc438	b.le	0x6dc494
00000000006dc43c	sub	w9, w9, #0x1
00000000006dc440	sub	x10, x10, #0x118
00000000006dc444	cmn	w9, #0x1
00000000006dc448	b.ne	0x6dc42c
00000000006dc44c	mov	w9, #0x16
00000000006dc450	b	0x6dc498
00000000006dc454	mov	w8, #0x3
00000000006dc458	adrp	x9, 789 ; 0x9f1000
00000000006dc45c	add	x9, x9, #0x478
00000000006dc460	mov	w10, #0x118
00000000006dc464	adrp	x11, 789 ; 0x9f1000
00000000006dc468	add	x11, x11, #0x120
00000000006dc46c	umull	x12, w8, w10
00000000006dc470	ldr	w12, [x11, x12]
00000000006dc474	cmp	w12, w2
00000000006dc478	b.le	0x6dc4bc
00000000006dc47c	sub	w8, w8, #0x1
00000000006dc480	sub	x9, x9, #0x118
00000000006dc484	cmn	w8, #0x1
00000000006dc488	b.ne	0x6dc46c
00000000006dc48c	mov	w8, #0x16
00000000006dc490	b	0x6dc4c0
00000000006dc494	ldr	w9, [x10]
00000000006dc498	str	w9, [x19, #0xc]
00000000006dc49c	cmp	w8, #0x1
00000000006dc4a0	b.lt	0x6dc4c4
00000000006dc4a4	ldr	w8, [x19]
00000000006dc4a8	cmp	w8, #0x10
00000000006dc4ac	b.ne	0x6dc4d8
00000000006dc4b0	ldr	w8, [x19, #0x34]
00000000006dc4b4	cbnz	w8, 0x6dc4d8
00000000006dc4b8	b	0x6dc4c4
00000000006dc4bc	ldr	w8, [x9]
00000000006dc4c0	str	w8, [x19, #0xc]
00000000006dc4c4	ldr	w1, [x19]
00000000006dc4c8	mov	x0, x19
00000000006dc4cc	mov	w3, #-0x1
00000000006dc4d0	mov	w5, #-0x1
00000000006dc4d4	bl	__ZN16ScreenParameters13SuggestLayoutE11mstFileTypetiii
00000000006dc4d8	ldr	w8, [x19, #0x18]
00000000006dc4dc	cmp	w8, #0x0
00000000006dc4e0	b.gt	0x6dc500
00000000006dc4e4	ldr	w0, [x19, #0x10]
00000000006dc4e8	ldrh	w1, [x19, #0x4]
00000000006dc4ec	ldr	w8, [x19]
00000000006dc4f0	cmp	w8, #0x20
00000000006dc4f4	cset	w2, eq
00000000006dc4f8	bl	__ZN16ScreenParameters22SuggestMaxFragmentSizeEitb
00000000006dc4fc	str	w0, [x19, #0x18]
00000000006dc500	ldp	x29, x30, [sp, #0x10]
00000000006dc504	ldp	x20, x19, [sp], #0x20
00000000006dc508	ret
```

### `ScreenParameters::DescribeBits(char const*, ccSet const&) const`

- **符号原名**：`__ZNK16ScreenParameters12DescribeBitsEPKcRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000006dd47c	sub	sp, sp, #0x80
00000000006dd480	stp	x26, x25, [sp, #0x30]
00000000006dd484	stp	x24, x23, [sp, #0x40]
00000000006dd488	stp	x22, x21, [sp, #0x50]
00000000006dd48c	stp	x20, x19, [sp, #0x60]
00000000006dd490	stp	x29, x30, [sp, #0x70]
00000000006dd494	add	x29, sp, #0x70
00000000006dd498	mov	x19, x2
00000000006dd49c	mov	x20, x1
00000000006dd4a0	mov	x21, x0
00000000006dd4a4	mov	x0, x2
00000000006dd4a8	mov	w1, #-0x1
00000000006dd4ac	bl	__ZNK5ccSet7NextMemEi
00000000006dd4b0	cmn	w0, #0x1
00000000006dd4b4	b.eq	0x6dd560
00000000006dd4b8	mov	x22, x0
00000000006dd4bc	adrp	x23, 625 ; 0x94e000
00000000006dd4c0	add	x23, x23, #0xd3e ; literal pool for: "%sBit %3d: %s\n"
00000000006dd4c4	adrp	x24, 792 ; 0x9f5000
00000000006dd4c8	add	x24, x24, #0x968
00000000006dd4cc	mov	x26, sp
00000000006dd4d0	add	x0, sp, #0x18
00000000006dd4d4	mov	x1, x23
00000000006dd4d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd4dc	add	x1, sp, #0x18
00000000006dd4e0	mov	x0, x24
00000000006dd4e4	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006dd4e8	mov	x0, x24
00000000006dd4ec	mov	x1, x20
00000000006dd4f0	bl	__ZN8ccOutputlsEPKc
00000000006dd4f4	mov	x1, x22
00000000006dd4f8	bl	__ZN8ccOutputlsEi
00000000006dd4fc	mov	x25, x0
00000000006dd500	mov	x8, sp
00000000006dd504	mov	x0, x21
00000000006dd508	mov	x1, x22
00000000006dd50c	bl	__ZNK16ScreenParameters11DescribeBitEi
00000000006dd510	ldrsb	w8, [sp, #0x17]
00000000006dd514	ldr	x9, [sp]
00000000006dd518	cmp	w8, #0x0
00000000006dd51c	csel	x1, x9, x26, lt
00000000006dd520	mov	x0, x25
00000000006dd524	bl	__ZN8ccOutputlsEPKc
00000000006dd528	ldrsb	w8, [sp, #0x17]
00000000006dd52c	tbz	w8, #0x1f, 0x6dd538
00000000006dd530	ldr	x0, [sp]
00000000006dd534	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd538	ldrsb	w8, [sp, #0x2f]
00000000006dd53c	tbz	w8, #0x1f, 0x6dd548
00000000006dd540	ldr	x0, [sp, #0x18]
00000000006dd544	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd548	mov	x0, x19
00000000006dd54c	mov	x1, x22
00000000006dd550	bl	__ZNK5ccSet7NextMemEi
00000000006dd554	mov	x22, x0
00000000006dd558	cmn	w0, #0x1
00000000006dd55c	b.ne	0x6dd4d0
00000000006dd560	ldp	x29, x30, [sp, #0x70]
00000000006dd564	ldp	x20, x19, [sp, #0x60]
00000000006dd568	ldp	x22, x21, [sp, #0x50]
00000000006dd56c	ldp	x24, x23, [sp, #0x40]
00000000006dd570	ldp	x26, x25, [sp, #0x30]
00000000006dd574	add	sp, sp, #0x80
00000000006dd578	ret
00000000006dd57c	mov	x19, x0
00000000006dd580	ldrsb	w8, [sp, #0x17]
00000000006dd584	tbz	w8, #0x1f, 0x6dd59c
00000000006dd588	ldr	x0, [sp]
00000000006dd58c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd590	b	0x6dd59c
00000000006dd594	b	0x6dd598
00000000006dd598	mov	x19, x0
00000000006dd59c	ldrsb	w8, [sp, #0x2f]
00000000006dd5a0	tbz	w8, #0x1f, 0x6dd5ac
00000000006dd5a4	ldr	x0, [sp, #0x18]
00000000006dd5a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd5ac	mov	x0, x19
00000000006dd5b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ScreenParameters::WhatIsBitsSegment(int) const`

- **符号原名**：`__ZNK16ScreenParameters17WhatIsBitsSegmentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000006dce44	stp	x22, x21, [sp, #-0x30]!
00000000006dce48	stp	x20, x19, [sp, #0x10]
00000000006dce4c	stp	x29, x30, [sp, #0x20]
00000000006dce50	add	x29, sp, #0x20
00000000006dce54	mov	x19, x1
00000000006dce58	mov	x20, x0
00000000006dce5c	ldr	x8, [x0, #0x20]
00000000006dce60	cbz	x8, 0x6dce78
00000000006dce64	ldp	x9, x8, [x8]
00000000006dce68	cmp	x9, x8
00000000006dce6c	b.eq	0x6dce78
00000000006dce70	mov	w0, #-0x1
00000000006dce74	b	0x6dcf3c
00000000006dce78	ldrh	w8, [x20, #0x4]
00000000006dce7c	sub	w8, w8, #0x1
00000000006dce80	cmp	w8, #0x16
00000000006dce84	b.hi	0x6dce94
00000000006dce88	cmp	w19, #0xdf
00000000006dce8c	cset	w0, lt
00000000006dce90	b	0x6dcf3c
00000000006dce94	ldr	w9, [x20, #0xc]
00000000006dce98	cmp	w9, w19
00000000006dce9c	b.le	0x6dcea8
00000000006dcea0	mov	w0, #0x0
00000000006dcea4	b	0x6dcf3c
00000000006dcea8	ldp	w10, w8, [x20, #0x10]
00000000006dceac	add	w9, w8, w9
00000000006dceb0	add	w9, w9, w10
00000000006dceb4	cmp	w9, w19
00000000006dceb8	b.le	0x6dced4
00000000006dcebc	cmp	w8, #0x0
00000000006dcec0	mov	w8, #-0x1
00000000006dcec4	ccmp	w19, w8, #0x8, ne
00000000006dcec8	mov	w8, #0x1
00000000006dcecc	cinc	w0, w8, ge
00000000006dced0	b	0x6dcf3c
00000000006dced4	mov	x0, x20
00000000006dced8	mov	w1, #0x1
00000000006dcedc	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006dcee0	mov	x21, x0
00000000006dcee4	mov	x0, x20
00000000006dcee8	mov	w1, #0x1
00000000006dceec	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006dcef0	ldr	w8, [x20, #0x38]
00000000006dcef4	add	w22, w8, w0, lsl #3
00000000006dcef8	mov	x0, x20
00000000006dcefc	mov	w1, #0x1
00000000006dcf00	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006dcf04	cmp	w19, w21, lsl #3
00000000006dcf08	b.lt	0x6dcf1c
00000000006dcf0c	cmp	w22, w19
00000000006dcf10	b.le	0x6dcf1c
00000000006dcf14	mov	w0, #0x3
00000000006dcf18	b	0x6dcf3c
00000000006dcf1c	ldp	w8, w9, [x20, #0x38]
00000000006dcf20	add	w8, w8, w0, lsl #3
00000000006dcf24	add	w8, w8, w9
00000000006dcf28	sub	w8, w8, #0x1
00000000006dcf2c	cmp	w8, w19
00000000006dcf30	ccmp	w22, w19, #0x0, ge
00000000006dcf34	mov	w8, #0x4
00000000006dcf38	csinv	w0, w8, wzr, le
00000000006dcf3c	ldp	x29, x30, [sp, #0x20]
00000000006dcf40	ldp	x20, x19, [sp, #0x10]
00000000006dcf44	ldp	x22, x21, [sp], #0x30
00000000006dcf48	ret
```

### `ScreenParameters::DescribeBit_Dedicated(DedicatedKey) const`

- **符号原名**：`__ZNK16ScreenParameters21DescribeBit_DedicatedE12DedicatedKey`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000006dd014	sub	sp, sp, #0x40
00000000006dd018	stp	x20, x19, [sp, #0x20]
00000000006dd01c	stp	x29, x30, [sp, #0x30]
00000000006dd020	add	x29, sp, #0x30
00000000006dd024	mov	x20, x1
00000000006dd028	mov	x19, x8
00000000006dd02c	adrp	x8, 788 ; 0x9f1000
00000000006dd030	add	x8, x8, #0x5c8
00000000006dd034	ldaprb	w8, [x8]
00000000006dd038	tbz	w8, #0x0, 0x6dd064
00000000006dd03c	str	w20, [sp, #0x8]
00000000006dd040	adrp	x0, 788 ; 0x9f1000
00000000006dd044	add	x0, x0, #0x588
00000000006dd048	add	x1, sp, #0x8
00000000006dd04c	mov	x8, x19
00000000006dd050	bl	__ZNK2cs14csCodeNamesMapIiE7GetTextERKi
00000000006dd054	ldp	x29, x30, [sp, #0x30]
00000000006dd058	ldp	x20, x19, [sp, #0x20]
00000000006dd05c	add	sp, sp, #0x40
00000000006dd060	ret
00000000006dd064	adrp	x0, 788 ; 0x9f1000
00000000006dd068	add	x0, x0, #0x5c8
00000000006dd06c	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006dd070	cbz	w0, 0x6dd03c
00000000006dd074	adrp	x1, 625 ; 0x94e000
00000000006dd078	add	x1, x1, #0xd31 ; literal pool for: "Bit meanings"
00000000006dd07c	add	x0, sp, #0x8
00000000006dd080	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd084	adrp	x0, 788 ; 0x9f1000
00000000006dd088	add	x0, x0, #0x588
00000000006dd08c	adrp	x2, 779 ; 0x9e8000
00000000006dd090	add	x2, x2, #0x7b0
00000000006dd094	add	x1, sp, #0x8
00000000006dd098	mov	w3, #0x0
00000000006dd09c	bl	__ZN2cs14csCodeNamesMapIiEC2ERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPKNS_15csCodeNamesDataIiEEb
00000000006dd0a0	ldrsb	w8, [sp, #0x1f]
00000000006dd0a4	tbz	w8, #0x1f, 0x6dd0b0
00000000006dd0a8	ldr	x0, [sp, #0x8]
00000000006dd0ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd0b0	adrp	x0, 0 ; 0x6dd000
00000000006dd0b4	add	x0, x0, #0x10c
00000000006dd0b8	adrp	x1, 788 ; 0x9f1000
00000000006dd0bc	add	x1, x1, #0x588
00000000006dd0c0	adrp	x2, -1757 ; 0x0
00000000006dd0c4	add	x2, x2, #0x0
00000000006dd0c8	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006dd0cc	adrp	x0, 788 ; 0x9f1000
00000000006dd0d0	add	x0, x0, #0x5c8
00000000006dd0d4	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006dd0d8	b	0x6dd03c
00000000006dd0dc	mov	x19, x0
00000000006dd0e0	ldrsb	w8, [sp, #0x1f]
00000000006dd0e4	tbz	w8, #0x1f, 0x6dd0f8
00000000006dd0e8	ldr	x0, [sp, #0x8]
00000000006dd0ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd0f0	b	0x6dd0f8
00000000006dd0f4	mov	x19, x0
00000000006dd0f8	adrp	x0, 788 ; 0x9f1000
00000000006dd0fc	add	x0, x0, #0x5c8
00000000006dd100	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000006dd104	mov	x0, x19
00000000006dd108	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ScreenParameters::Dump() const`

- **符号原名**：`__ZNK16ScreenParameters4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000006de984	sub	sp, sp, #0x40
00000000006de988	stp	x20, x19, [sp, #0x20]
00000000006de98c	stp	x29, x30, [sp, #0x30]
00000000006de990	add	x29, sp, #0x30
00000000006de994	mov	x19, sp
00000000006de998	mov	x8, sp
00000000006de99c	mov	w1, #0x0
00000000006de9a0	bl	__ZNK16ScreenParameters14OneLineSummaryEb
00000000006de9a4	ldrsb	w8, [sp, #0x17]
00000000006de9a8	ldr	x9, [sp]
00000000006de9ac	cmp	w8, #0x0
00000000006de9b0	csel	x1, x9, x19, lt
00000000006de9b4	adrp	x0, 791 ; 0x9f5000
00000000006de9b8	add	x0, x0, #0x968
00000000006de9bc	bl	__ZN8ccOutputlsEPKc
00000000006de9c0	mov	x19, x0
00000000006de9c4	ldr	w8, [x0, #0x74]
00000000006de9c8	cbnz	w8, 0x6dea20
00000000006de9cc	ldr	x8, [x19, #0x78]!
00000000006de9d0	ldur	x8, [x8, #-0x18]
00000000006de9d4	add	x0, x19, x8
00000000006de9d8	add	x8, sp, #0x18
00000000006de9dc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006de9e0	adrp	x1, 710 ; 0x9a4000
00000000006de9e4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006de9e8	add	x0, sp, #0x18
00000000006de9ec	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006de9f0	ldr	x8, [x0]
00000000006de9f4	ldr	x8, [x8, #0x38]
00000000006de9f8	mov	w1, #0xa
00000000006de9fc	blr	x8
00000000006dea00	mov	x20, x0
00000000006dea04	add	x0, sp, #0x18
00000000006dea08	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006dea0c	mov	x0, x19
00000000006dea10	mov	x1, x20
00000000006dea14	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006dea18	mov	x0, x19
00000000006dea1c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006dea20	ldrsb	w8, [sp, #0x17]
00000000006dea24	tbz	w8, #0x1f, 0x6dea30
00000000006dea28	ldr	x0, [sp]
00000000006dea2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dea30	ldp	x29, x30, [sp, #0x30]
00000000006dea34	ldp	x20, x19, [sp, #0x20]
00000000006dea38	add	sp, sp, #0x40
00000000006dea3c	ret
00000000006dea40	mov	x19, x0
00000000006dea44	add	x0, sp, #0x18
00000000006dea48	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006dea4c	b	0x6dea54
00000000006dea50	mov	x19, x0
00000000006dea54	ldrsb	w8, [sp, #0x17]
00000000006dea58	tbz	w8, #0x1f, 0x6dea64
00000000006dea5c	ldr	x0, [sp]
00000000006dea60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dea64	mov	x0, x19
00000000006dea68	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ScreenParameters::DescribeBit(int) const`

- **符号原名**：`__ZNK16ScreenParameters11DescribeBitEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000006dcf4c	stp	x22, x21, [sp, #-0x30]!
00000000006dcf50	stp	x20, x19, [sp, #0x10]
00000000006dcf54	stp	x29, x30, [sp, #0x20]
00000000006dcf58	add	x29, sp, #0x20
00000000006dcf5c	mov	x20, x1
00000000006dcf60	mov	x21, x0
00000000006dcf64	mov	x19, x8
00000000006dcf68	bl	__ZNK16ScreenParameters17WhatIsBitsSegmentEi
00000000006dcf6c	cbz	w0, 0x6dcf94
00000000006dcf70	cmn	w0, #0x1
00000000006dcf74	b.ne	0x6dcfd4
00000000006dcf78	adrp	x1, 572 ; 0x918000
00000000006dcf7c	add	x1, x1, #0xe79 ; literal pool for: "?"
00000000006dcf80	mov	x0, x19
00000000006dcf84	ldp	x29, x30, [sp, #0x20]
00000000006dcf88	ldp	x20, x19, [sp, #0x10]
00000000006dcf8c	ldp	x22, x21, [sp], #0x30
00000000006dcf90	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dcf94	ldrh	w8, [x21, #0x4]
00000000006dcf98	mov	w9, #0x3
00000000006dcf9c	adrp	x10, 789 ; 0x9f1000
00000000006dcfa0	add	x10, x10, #0x470
00000000006dcfa4	mov	w12, #0x118
00000000006dcfa8	adrp	x13, 789 ; 0x9f1000
00000000006dcfac	add	x13, x13, #0x120
00000000006dcfb0	umull	x11, w9, w12
00000000006dcfb4	ldr	w11, [x13, x11]
00000000006dcfb8	cmp	w11, w8
00000000006dcfbc	b.le	0x6dcfe8
00000000006dcfc0	sub	w9, w9, #0x1
00000000006dcfc4	sub	x10, x10, #0x118
00000000006dcfc8	cmn	w9, #0x1
00000000006dcfcc	b.ne	0x6dcfb0
00000000006dcfd0	b	0x6dcfec
00000000006dcfd4	mov	x8, x19
00000000006dcfd8	ldp	x29, x30, [sp, #0x20]
00000000006dcfdc	ldp	x20, x19, [sp, #0x10]
00000000006dcfe0	ldp	x22, x21, [sp], #0x30
00000000006dcfe4	b	__ZN16ScreenParameters14GetSegmentNameENS_11SegmentTypeE
00000000006dcfe8	ldr	x14, [x10]
00000000006dcfec	adrp	x9, 789 ; 0x9f1000
00000000006dcff0	ldr	x9, [x9, #0x128]
00000000006dcff4	cmp	w11, w8
00000000006dcff8	csel	x8, x9, x14, gt
00000000006dcffc	ldr	w1, [x8, w20, sxtw #2]
00000000006dd000	mov	x8, x19
00000000006dd004	ldp	x29, x30, [sp, #0x20]
00000000006dd008	ldp	x20, x19, [sp, #0x10]
00000000006dd00c	ldp	x22, x21, [sp], #0x30
00000000006dd010	b	__ZNK16ScreenParameters21DescribeBit_DedicatedE12DedicatedKey
```

### `ScreenParameters::SuggestMaxFragmentSize(int, unsigned short, bool)`

- **符号原名**：`__ZN16ScreenParameters22SuggestMaxFragmentSizeEitb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000006dc9d0	cmp	w1, #0x3d
00000000006dc9d4	b.lo	0x6dca08
00000000006dc9d8	mov	w8, #0x81b5
00000000006dc9dc	movk	w8, #0x1b4e, lsl #16
00000000006dc9e0	smull	x8, w0, w8
00000000006dc9e4	lsr	x9, x8, #63
00000000006dc9e8	asr	x8, x8, #35
00000000006dc9ec	mov	w10, #0x2
00000000006dc9f0	mov	w11, #0x4
00000000006dc9f4	cmp	w2, #0x0
00000000006dc9f8	csel	w10, w11, w10, ne
00000000006dc9fc	add	w8, w8, w9
00000000006dca00	add	w8, w10, w8
00000000006dca04	b	0x6dca74
00000000006dca08	cmp	w1, #0x30
00000000006dca0c	b.lo	0x6dca3c
00000000006dca10	add	w8, w0, #0x16
00000000006dca14	mov	w9, #0x851f
00000000006dca18	movk	w9, #0x51eb, lsl #16
00000000006dca1c	smull	x8, w8, w9
00000000006dca20	lsr	x9, x8, #63
00000000006dca24	asr	x8, x8, #36
00000000006dca28	add	w8, w8, w9
00000000006dca2c	cmp	w2, #0x0
00000000006dca30	add	w9, w8, #0x3
00000000006dca34	csinc	w8, w9, w8, ne
00000000006dca38	b	0x6dca74
00000000006dca3c	cmp	w0, #0x86
00000000006dca40	b.gt	0x6dca54
00000000006dca44	cmp	w1, #0x20
00000000006dca48	b.ls	0x6dca54
00000000006dca4c	mov	w8, #0x4
00000000006dca50	b	0x6dca74
00000000006dca54	mov	w8, #0x5
00000000006dca58	cmp	w0, #0x116
00000000006dca5c	mov	w9, #0x6
00000000006dca60	cinc	w9, w9, hi
00000000006dca64	cmp	w1, #0x21
00000000006dca68	csel	w9, w8, w9, lo
00000000006dca6c	cmp	w0, #0xea
00000000006dca70	csel	w8, w8, w9, lt
00000000006dca74	mov	w9, #0x10
00000000006dca78	mov	w10, #0xd
00000000006dca7c	cmp	w1, #0x3f
00000000006dca80	csel	w9, w10, w9, hi
00000000006dca84	cmp	w9, w8
00000000006dca88	csel	w0, w9, w8, lt
00000000006dca8c	ret
```

### `ScreenParameters::GetSegmentOffset(ScreenParameters::SegmentType) const`

- **符号原名**：`__ZNK16ScreenParameters16GetSegmentOffsetENS_11SegmentTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000006dc758	stp	x20, x19, [sp, #-0x20]!
00000000006dc75c	stp	x29, x30, [sp, #0x10]
00000000006dc760	add	x29, sp, #0x10
00000000006dc764	mov	x19, x0
00000000006dc768	mov	w0, #-0x1
00000000006dc76c	cmp	w1, #0x4
00000000006dc770	b.hi	0x6dc808
00000000006dc774	mov	w8, w1
00000000006dc778	adrp	x9, 654 ; 0x96a000
00000000006dc77c	add	x9, x9, #0x378
00000000006dc780	adr	x10, #16
00000000006dc784	ldrb	w11, [x9, x8]
00000000006dc788	add	x10, x10, x11, lsl #2
00000000006dc78c	br	x10
00000000006dc790	ldrh	w8, [x19, #0x4]
00000000006dc794	mov	w9, #0xdf
00000000006dc798	cmp	w8, #0x18
00000000006dc79c	csel	w0, w9, wzr, lo
00000000006dc7a0	b	0x6dc808
00000000006dc7a4	ldrh	w8, [x19, #0x4]
00000000006dc7a8	cmp	w8, #0x18
00000000006dc7ac	b.hs	0x6dc804
00000000006dc7b0	mov	w0, #0x0
00000000006dc7b4	b	0x6dc808
00000000006dc7b8	ldr	w8, [x19]
00000000006dc7bc	cmp	w8, #0x10
00000000006dc7c0	b.ne	0x6dc7fc
00000000006dc7c4	mov	x0, x19
00000000006dc7c8	mov	w1, #0x1
00000000006dc7cc	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006dc7d0	lsl	w0, w0, #3
00000000006dc7d4	b	0x6dc808
00000000006dc7d8	ldr	w8, [x19]
00000000006dc7dc	cmp	w8, #0x10
00000000006dc7e0	b.ne	0x6dc7fc
00000000006dc7e4	mov	x0, x19
00000000006dc7e8	mov	w1, #0x1
00000000006dc7ec	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006dc7f0	ldr	w8, [x19, #0x38]
00000000006dc7f4	add	w0, w8, w0, lsl #3
00000000006dc7f8	b	0x6dc808
00000000006dc7fc	mov	w0, #-0x1
00000000006dc800	b	0x6dc808
00000000006dc804	ldr	w0, [x19, #0xc]
00000000006dc808	ldp	x29, x30, [sp, #0x10]
00000000006dc80c	ldp	x20, x19, [sp], #0x20
00000000006dc810	ret
```

### `ScreenParameters::DeconvoluteKey(int) const`

- **符号原名**：`__ZNK16ScreenParameters14DeconvoluteKeyEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000006dcd28	stp	x22, x21, [sp, #-0x30]!
00000000006dcd2c	stp	x20, x19, [sp, #0x10]
00000000006dcd30	stp	x29, x30, [sp, #0x20]
00000000006dcd34	add	x29, sp, #0x20
00000000006dcd38	mov	x20, x1
00000000006dcd3c	mov	x21, x0
00000000006dcd40	mov	x19, x8
00000000006dcd44	bl	__ZNK16ScreenParameters23GetPreCondenseWideWidthEv
00000000006dcd48	mov	x1, x0
00000000006dcd4c	mov	x0, x19
00000000006dcd50	bl	__ZN5ccSetC1Ei
00000000006dcd54	ldr	x8, [x21, #0x20]
00000000006dcd58	cbz	x8, 0x6dcda8
00000000006dcd5c	ldp	x9, x10, [x8]
00000000006dcd60	cmp	x9, x10
00000000006dcd64	b.eq	0x6dcda8
00000000006dcd68	mov	x22, #0x0
00000000006dcd6c	ldrh	w10, [x9, x22, lsl #1]
00000000006dcd70	cmp	w10, w20
00000000006dcd74	b.ne	0x6dcd90
00000000006dcd78	mov	x0, x19
00000000006dcd7c	mov	x1, x22
00000000006dcd80	mov	w2, #0x1
00000000006dcd84	bl	__ZN5ccSet6SetMemEib
00000000006dcd88	ldr	x8, [x21, #0x20]
00000000006dcd8c	ldr	x9, [x8]
00000000006dcd90	add	x22, x22, #0x1
00000000006dcd94	ldr	x10, [x8, #0x8]
00000000006dcd98	sub	x10, x10, x9
00000000006dcd9c	cmp	x22, x10, asr #1
00000000006dcda0	b.lo	0x6dcd6c
00000000006dcda4	b	0x6dcdb8
00000000006dcda8	mov	x0, x19
00000000006dcdac	mov	x1, x20
00000000006dcdb0	mov	w2, #0x1
00000000006dcdb4	bl	__ZN5ccSet6SetMemEib
00000000006dcdb8	ldp	x29, x30, [sp, #0x20]
00000000006dcdbc	ldp	x20, x19, [sp, #0x10]
00000000006dcdc0	ldp	x22, x21, [sp], #0x30
00000000006dcdc4	ret
00000000006dcdc8	b	0x6dcdcc
00000000006dcdcc	mov	x20, x0
00000000006dcdd0	mov	x0, x19
00000000006dcdd4	bl	__ZN5ccSetD1Ev
00000000006dcdd8	mov	x0, x20
00000000006dcddc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ScreenParameters::InitializeStaticMembersToMakeThreadSafe()`

- **符号原名**：`__ZN16ScreenParameters39InitializeStaticMembersToMakeThreadSafeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
00000000006dcbc8	sub	sp, sp, #0x80
00000000006dcbcc	stp	x20, x19, [sp, #0x60]
00000000006dcbd0	stp	x29, x30, [sp, #0x70]
00000000006dcbd4	add	x29, sp, #0x70
00000000006dcbd8	adrp	x0, 789 ; 0x9f1000
00000000006dcbdc	add	x0, x0, #0xe0
00000000006dcbe0	stur	x0, [x29, #-0x18]
00000000006dcbe4	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006dcbe8	adrp	x8, 779 ; 0x9e7000
00000000006dcbec	add	x8, x8, #0xe86
00000000006dcbf0	ldrh	w0, [x8]
00000000006dcbf4	bl	__ZL26GetMap_Dedicated_to_BitNumt
00000000006dcbf8	movi.2d	v0, #0000000000000000
00000000006dcbfc	stur	q0, [sp, #0x1e]
00000000006dcc00	stur	q0, [sp, #0x48]
00000000006dcc04	stur	q0, [sp, #0x3e]
00000000006dcc08	stur	q0, [sp, #0x2e]
00000000006dcc0c	stur	q0, [sp, #0xe]
00000000006dcc10	mov	w8, #-0x1
00000000006dcc14	str	w8, [sp, #0x24]
00000000006dcc18	mov	w8, #0x2
00000000006dcc1c	str	w8, [sp, #0x8]
00000000006dcc20	strh	wzr, [sp, #0xc]
00000000006dcc24	bl	__ZN19LoadCondensedScreen33PreLoadEverythingToMakeThreadSafeEv
00000000006dcc28	add	x8, sp, #0x8
00000000006dcc2c	add	x0, x8, #0x20
00000000006dcc30	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006dcc34	adrp	x0, 789 ; 0x9f1000
00000000006dcc38	add	x0, x0, #0xe0
00000000006dcc3c	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006dcc40	ldp	x29, x30, [sp, #0x70]
00000000006dcc44	ldp	x20, x19, [sp, #0x60]
00000000006dcc48	add	sp, sp, #0x80
00000000006dcc4c	ret
00000000006dcc50	bl	___clang_call_terminate
00000000006dcc54	mov	x19, x0
00000000006dcc58	add	x8, sp, #0x8
00000000006dcc5c	add	x0, x8, #0x20
00000000006dcc60	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006dcc64	sub	x0, x29, #0x18
00000000006dcc68	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000006dcc6c	mov	x0, x19
00000000006dcc70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ScreenParameters::operator=(ScreenParameters const&)`

- **符号原名**：`__ZN16ScreenParametersaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000006da99c	stp	x22, x21, [sp, #-0x30]!
00000000006da9a0	stp	x20, x19, [sp, #0x10]
00000000006da9a4	stp	x29, x30, [sp, #0x20]
00000000006da9a8	add	x29, sp, #0x20
00000000006da9ac	mov	x20, x1
00000000006da9b0	mov	x21, x0
00000000006da9b4	add	x19, x0, #0x20
00000000006da9b8	mov	x0, x19
00000000006da9bc	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006da9c0	ldr	q0, [x20]
00000000006da9c4	str	q0, [x21]
00000000006da9c8	ldp	q0, q1, [x20, #0x10]
00000000006da9cc	ldp	q2, q3, [x20, #0x30]
00000000006da9d0	stp	q2, q3, [x21, #0x30]
00000000006da9d4	stp	q0, q1, [x21, #0x10]
00000000006da9d8	ldr	x21, [x20, #0x20]
00000000006da9dc	cbz	x21, 0x6daa08
00000000006da9e0	mov	w0, #0x18
00000000006da9e4	bl	0x889298 ; symbol stub for: __Znwm
00000000006da9e8	mov	x20, x0
00000000006da9ec	stp	xzr, xzr, [x0, #0x8]
00000000006da9f0	str	xzr, [x0]
00000000006da9f4	ldp	x1, x2, [x21]
00000000006da9f8	sub	x8, x2, x1
00000000006da9fc	asr	x3, x8, #1
00000000006daa00	bl	__ZNSt3__16vectorItNS_9allocatorItEEE16__init_with_sizeB8ue170006IPtS5_EEvT_T0_m
00000000006daa04	str	x20, [x19]
00000000006daa08	ldp	x29, x30, [sp, #0x20]
00000000006daa0c	ldp	x20, x19, [sp, #0x10]
00000000006daa10	ldp	x22, x21, [sp], #0x30
00000000006daa14	ret
00000000006daa18	mov	x19, x0
00000000006daa1c	mov	x0, x20
00000000006daa20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006daa24	mov	x0, x19
00000000006daa28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ScreenParameters::GetWidthOfRegion_Non3d_InBytes_CO(bool) const`

- **符号原名**：`__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000006dacdc	stp	x20, x19, [sp, #-0x20]!
00000000006dace0	stp	x29, x30, [sp, #0x10]
00000000006dace4	add	x29, sp, #0x10
00000000006dace8	cbz	w1, 0x6dad08
00000000006dacec	ldr	x8, [x0, #0x20]
00000000006dacf0	cbz	x8, 0x6dad08
00000000006dacf4	ldp	x9, x8, [x8]
00000000006dacf8	cmp	x9, x8
00000000006dacfc	b.eq	0x6dad08
00000000006dad00	ldr	w19, [x0, #0x28]
00000000006dad04	b	0x6dad18
00000000006dad08	ldp	w10, w8, [x0, #0x10]
00000000006dad0c	ldr	w9, [x0, #0xc]
00000000006dad10	add	w8, w8, w9
00000000006dad14	add	w19, w8, w10
00000000006dad18	ldrh	w8, [x0, #0x4]
00000000006dad1c	cmp	w8, #0x2a
00000000006dad20	b.hi	0x6dad44
00000000006dad24	bl	__ZN5ccSet18GetWordSizeInBytesEv
00000000006dad28	lsl	w8, w0, #3
00000000006dad2c	add	w9, w19, w0, lsl #3
00000000006dad30	sub	w9, w9, #0x1
00000000006dad34	sdiv	w19, w9, w8
00000000006dad38	bl	__ZN5ccSet18GetWordSizeInBytesEv
00000000006dad3c	mul	w0, w0, w19
00000000006dad40	b	0x6dad5c
00000000006dad44	add	w8, w19, #0x1f
00000000006dad48	add	w9, w19, #0x3e
00000000006dad4c	cmp	w8, #0x0
00000000006dad50	csel	w8, w9, w8, lt
00000000006dad54	asr	w8, w8, #5
00000000006dad58	lsl	w0, w8, #2
00000000006dad5c	ldp	x29, x30, [sp, #0x10]
00000000006dad60	ldp	x20, x19, [sp], #0x20
00000000006dad64	ret
```

### `ScreenParameters::ScreenParameters(mstFileType, unsigned short, int, int, unsigned int)`

- **符号原名**：`__ZN16ScreenParametersC2E11mstFileTypetiij`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000006da674	stp	x20, x19, [sp, #-0x20]!
00000000006da678	stp	x29, x30, [sp, #0x10]
00000000006da67c	add	x29, sp, #0x10
00000000006da680	mov	x20, x5
00000000006da684	mov	x19, x0
00000000006da688	movi.2d	v0, #0000000000000000
00000000006da68c	stur	q0, [x0, #0x16]
00000000006da690	stur	q0, [x0, #0x6]
00000000006da694	str	q0, [x0, #0x40]
00000000006da698	stur	q0, [x0, #0x36]
00000000006da69c	stur	q0, [x0, #0x26]
00000000006da6a0	str	w4, [x0, #0x1c]
00000000006da6a4	str	w1, [x0]
00000000006da6a8	strh	w2, [x0, #0x4]
00000000006da6ac	str	w5, [x0, #0x8]
00000000006da6b0	cbz	w2, 0x6da6c0
00000000006da6b4	mov	x0, x19
00000000006da6b8	mov	w5, #-0x1
00000000006da6bc	bl	__ZN16ScreenParameters13SuggestLayoutE11mstFileTypetiii
00000000006da6c0	tbz	w20, #0x2, 0x6da6d8
00000000006da6c4	mov	x1, x19
00000000006da6c8	mov	w2, #0x0
00000000006da6cc	mov	w3, #0x0
00000000006da6d0	mov	w4, #0x0
00000000006da6d4	bl	__ZN19LoadCondensedScreen11LoadByWidthER16ScreenParametersiii
00000000006da6d8	mov	x0, x19
00000000006da6dc	ldp	x29, x30, [sp, #0x10]
00000000006da6e0	ldp	x20, x19, [sp], #0x20
00000000006da6e4	ret
```

### `ScreenParameters::SetWidthOfRegion_3d(int)`

- **符号原名**：`__ZN16ScreenParameters19SetWidthOfRegion_3dEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006daac4	stp	x22, x21, [sp, #-0x30]!
00000000006daac8	stp	x20, x19, [sp, #0x10]
00000000006daacc	stp	x29, x30, [sp, #0x20]
00000000006daad0	add	x29, sp, #0x20
00000000006daad4	mov	x19, x1
00000000006daad8	mov	x20, x0
00000000006daadc	mov	w21, #0x6667
00000000006daae0	movk	w21, #0x6666, lsl #16
00000000006daae4	smull	x8, w1, w21
00000000006daae8	lsr	x9, x8, #63
00000000006daaec	asr	x8, x8, #33
00000000006daaf0	add	w0, w8, w9
00000000006daaf4	bl	__ZN2cs11csFindPrimeEi
00000000006daaf8	str	w0, [x20, #0x38]
00000000006daafc	lsl	w8, w19, #2
00000000006dab00	smull	x8, w8, w21
00000000006dab04	lsr	x9, x8, #63
00000000006dab08	asr	x8, x8, #33
00000000006dab0c	add	w0, w8, w9
00000000006dab10	bl	__ZN2cs11csFindPrimeEi
00000000006dab14	str	w0, [x20, #0x3c]
00000000006dab18	ldr	w8, [x20, #0x38]
00000000006dab1c	add	w8, w8, w0
00000000006dab20	str	w8, [x20, #0x34]
00000000006dab24	ldp	x29, x30, [sp, #0x20]
00000000006dab28	ldp	x20, x19, [sp, #0x10]
00000000006dab2c	ldp	x22, x21, [sp], #0x30
00000000006dab30	ret
```

### `ScreenParameters::GenerateDefaultSearchOpts(bool) const`

- **符号原名**：`__ZNK16ScreenParameters25GenerateDefaultSearchOptsEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006dc6b4	stp	x20, x19, [sp, #-0x20]!
00000000006dc6b8	stp	x29, x30, [sp, #0x10]
00000000006dc6bc	add	x29, sp, #0x10
00000000006dc6c0	mov	x19, x1
00000000006dc6c4	mov	x20, x0
00000000006dc6c8	mov	x0, x8
00000000006dc6cc	bl	__ZN15ccSearchOptionsC2Eb
00000000006dc6d0	ldr	w8, [x20]
00000000006dc6d4	sub	w9, w8, #0x4
00000000006dc6d8	extr	w8, w8, w9, #0x2
00000000006dc6dc	cmp	w8, #0x7
00000000006dc6e0	b.hi	0x6dc708
00000000006dc6e4	mov	w9, #0x8b
00000000006dc6e8	lsr	w9, w9, w8
00000000006dc6ec	tbz	w9, #0x0, 0x6dc708
00000000006dc6f0	adrp	x9, 654 ; 0x96a000
00000000006dc6f4	add	x9, x9, #0x3b0
00000000006dc6f8	ldr	w8, [x9, w8, sxtw #2]
00000000006dc6fc	ldr	w9, [x0]
00000000006dc700	orr	w8, w9, w8
00000000006dc704	str	w8, [x0]
00000000006dc708	cbz	w19, 0x6dc718
00000000006dc70c	ldr	w8, [x0]
00000000006dc710	and	w8, w8, #0xfffffcff
00000000006dc714	str	w8, [x0]
00000000006dc718	ldp	x29, x30, [sp, #0x10]
00000000006dc71c	ldp	x20, x19, [sp], #0x20
00000000006dc720	ret
```

### `ScreenParameters::GetSegmentWidth(ScreenParameters::SegmentType) const`

- **符号原名**：`__ZNK16ScreenParameters15GetSegmentWidthENS_11SegmentTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000006dc814	mov	x8, x0
00000000006dc818	mov	w0, #0x0
00000000006dc81c	cmp	w1, #0x4
00000000006dc820	b.hi	0x6dc874
00000000006dc824	mov	w9, w1
00000000006dc828	adrp	x10, 654 ; 0x96a000
00000000006dc82c	add	x10, x10, #0x37d
00000000006dc830	adr	x11, #16
00000000006dc834	ldrb	w12, [x10, x9]
00000000006dc838	add	x11, x11, x12, lsl #2
00000000006dc83c	br	x11
00000000006dc840	ldr	w0, [x8, #0xc]
00000000006dc844	ret
00000000006dc848	ldr	w0, [x8, #0x10]
00000000006dc84c	ret
00000000006dc850	ldr	w9, [x8]
00000000006dc854	cmp	w9, #0x10
00000000006dc858	b.ne	0x6dc878
00000000006dc85c	ldr	w0, [x8, #0x38]
00000000006dc860	ret
00000000006dc864	ldr	w9, [x8]
00000000006dc868	cmp	w9, #0x10
00000000006dc86c	b.ne	0x6dc878
00000000006dc870	ldr	w0, [x8, #0x3c]
00000000006dc874	ret
00000000006dc878	mov	w0, #0x0
00000000006dc87c	ret
```

### `ScreenParameters::ConvertSegmentIndexToBitnum(ScreenParameters::SegmentType, int, int*) const`

- **符号原名**：`__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000006dc914	ldrh	w8, [x0, #0x4]
00000000006dc918	cmp	w8, #0x18
00000000006dc91c	b.lo	0x6dc964
00000000006dc920	cbz	w1, 0x6dc92c
00000000006dc924	ldr	w8, [x0, #0xc]
00000000006dc928	add	w2, w8, w2
00000000006dc92c	cbz	x3, 0x6dc934
00000000006dc930	str	w2, [x3]
00000000006dc934	ldr	x9, [x0, #0x20]
00000000006dc938	cbz	x9, 0x6dc95c
00000000006dc93c	ldp	x8, x9, [x9]
00000000006dc940	cmp	x8, x9
00000000006dc944	b.eq	0x6dc95c
00000000006dc948	tbnz	w2, #0x1f, 0x6dc95c
00000000006dc94c	ldrh	w8, [x8, w2, uxtw #1]
00000000006dc950	mov	w9, #0xffff
00000000006dc954	cmp	w8, w9
00000000006dc958	csinv	w2, w8, wzr, ne
00000000006dc95c	mov	x0, x2
00000000006dc960	ret
00000000006dc964	add	w8, w2, #0xdf
00000000006dc968	cmp	w1, #0x0
00000000006dc96c	csel	w2, w8, w2, eq
00000000006dc970	cbnz	x3, 0x6dc930
00000000006dc974	b	0x6dc934
```

### `ScreenParameters::GetPreCondenseWideWidth() const`

- **符号原名**：`__ZNK16ScreenParameters23GetPreCondenseWideWidthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000006dcde0	stp	x20, x19, [sp, #-0x20]!
00000000006dcde4	stp	x29, x30, [sp, #0x10]
00000000006dcde8	add	x29, sp, #0x10
00000000006dcdec	ldr	x8, [x0, #0x20]
00000000006dcdf0	cbz	x8, 0x6dce04
00000000006dcdf4	ldp	x8, x9, [x8]
00000000006dcdf8	sub	x8, x9, x8
00000000006dcdfc	lsr	x0, x8, #1
00000000006dce00	b	0x6dce38
00000000006dce04	mov	x19, x0
00000000006dce08	mov	w1, #0x1
00000000006dce0c	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006dce10	ldr	w8, [x19, #0x34]
00000000006dce14	add	w9, w8, #0x1f
00000000006dce18	add	w10, w8, #0x3e
00000000006dce1c	cmp	w9, #0x0
00000000006dce20	csel	w9, w10, w9, lt
00000000006dce24	lsr	w9, w9, #3
00000000006dce28	and	w9, w9, #0x1ffffffc
00000000006dce2c	add	w9, w9, w0
00000000006dce30	lsl	w9, w9, #3
00000000006dce34	sub	w0, w9, w8
00000000006dce38	ldp	x29, x30, [sp, #0x10]
00000000006dce3c	ldp	x20, x19, [sp], #0x20
00000000006dce40	ret
```

### `ScreenParameters::BtoK(int) const`

- **符号原名**：`__ZNK16ScreenParameters4BtoKEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006dcc74	ldrh	w8, [x0, #0x4]
00000000006dcc78	mov	w9, #0x3
00000000006dcc7c	adrp	x10, 789 ; 0x9f1000
00000000006dcc80	add	x10, x10, #0x470
00000000006dcc84	mov	w12, #0x118
00000000006dcc88	adrp	x13, 789 ; 0x9f1000
00000000006dcc8c	add	x13, x13, #0x120
00000000006dcc90	umull	x11, w9, w12
00000000006dcc94	ldr	w11, [x13, x11]
00000000006dcc98	cmp	w11, w8
00000000006dcc9c	b.le	0x6dccb4
00000000006dcca0	sub	w9, w9, #0x1
00000000006dcca4	sub	x10, x10, #0x118
00000000006dcca8	cmn	w9, #0x1
00000000006dccac	b.ne	0x6dcc90
00000000006dccb0	b	0x6dccb8
00000000006dccb4	ldr	x14, [x10]
00000000006dccb8	adrp	x9, 789 ; 0x9f1000
00000000006dccbc	ldr	x9, [x9, #0x128]
00000000006dccc0	cmp	w11, w8
00000000006dccc4	csel	x8, x9, x14, gt
00000000006dccc8	ldr	w0, [x8, w1, sxtw #2]
00000000006dcccc	ret
```

### `ScreenParameters::GetSegmentLocation(ScreenParameters::SegmentType, int&, int&) const`

- **符号原名**：`__ZNK16ScreenParameters18GetSegmentLocationENS_11SegmentTypeERiS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006dc880	stp	x24, x23, [sp, #-0x40]!
00000000006dc884	stp	x22, x21, [sp, #0x10]
00000000006dc888	stp	x20, x19, [sp, #0x20]
00000000006dc88c	stp	x29, x30, [sp, #0x30]
00000000006dc890	add	x29, sp, #0x30
00000000006dc894	mov	x19, x3
00000000006dc898	mov	x20, x2
00000000006dc89c	mov	x21, x1
00000000006dc8a0	mov	x22, x0
00000000006dc8a4	bl	__ZNK16ScreenParameters16GetSegmentOffsetENS_11SegmentTypeE
00000000006dc8a8	mov	x23, x0
00000000006dc8ac	str	w0, [x20]
00000000006dc8b0	mov	x0, x22
00000000006dc8b4	mov	x1, x21
00000000006dc8b8	bl	__ZNK16ScreenParameters15GetSegmentWidthENS_11SegmentTypeE
00000000006dc8bc	add	w8, w0, w23
00000000006dc8c0	str	w8, [x19]
00000000006dc8c4	ldp	x29, x30, [sp, #0x30]
00000000006dc8c8	ldp	x20, x19, [sp, #0x20]
00000000006dc8cc	ldp	x22, x21, [sp, #0x10]
00000000006dc8d0	ldp	x24, x23, [sp], #0x40
00000000006dc8d4	ret
```

### `ScreenParameters::SuggestHashFunction(unsigned short, int)`

- **符号原名**：`__ZN16ScreenParameters19SuggestHashFunctionEti`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006dc978	stp	x20, x19, [sp, #-0x20]!
00000000006dc97c	stp	x29, x30, [sp, #0x10]
00000000006dc980	add	x29, sp, #0x10
00000000006dc984	cmp	w0, #0x19
00000000006dc988	b.hs	0x6dc994
00000000006dc98c	mov	w1, #0x1
00000000006dc990	b	0x6dc9c0
00000000006dc994	tbz	w1, #0x1f, 0x6dc9c0
00000000006dc998	mov	x19, x0
00000000006dc99c	bl	__Z6ccGlobv
00000000006dc9a0	ldr	w8, [x0, #0x350]
00000000006dc9a4	tbnz	w8, #0x1f, 0x6dc9b4
00000000006dc9a8	bl	__Z6ccGlobv
00000000006dc9ac	ldr	w1, [x0, #0x350]
00000000006dc9b0	b	0x6dc9c0
00000000006dc9b4	mov	w8, #0x7
00000000006dc9b8	cmp	w19, #0x4f
00000000006dc9bc	csel	w1, w8, wzr, eq
00000000006dc9c0	mov	x0, x1
00000000006dc9c4	ldp	x29, x30, [sp, #0x10]
00000000006dc9c8	ldp	x20, x19, [sp], #0x20
00000000006dc9cc	ret
```

### `ScreenParameters::GetMap_BitNum_to_Dedicated() const`

- **符号原名**：`__ZNK16ScreenParameters26GetMap_BitNum_to_DedicatedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006dca90	ldrh	w8, [x0, #0x4]
00000000006dca94	mov	w9, #0x3
00000000006dca98	adrp	x10, 789 ; 0x9f1000
00000000006dca9c	add	x10, x10, #0x470
00000000006dcaa0	mov	w12, #0x118
00000000006dcaa4	adrp	x13, 789 ; 0x9f1000
00000000006dcaa8	add	x13, x13, #0x120
00000000006dcaac	umull	x11, w9, w12
00000000006dcab0	ldr	w11, [x13, x11]
00000000006dcab4	cmp	w11, w8
00000000006dcab8	b.le	0x6dcad0
00000000006dcabc	sub	w9, w9, #0x1
00000000006dcac0	sub	x10, x10, #0x118
00000000006dcac4	cmn	w9, #0x1
00000000006dcac8	b.ne	0x6dcaac
00000000006dcacc	b	0x6dcad4
00000000006dcad0	ldr	x14, [x10]
00000000006dcad4	adrp	x9, 789 ; 0x9f1000
00000000006dcad8	ldr	x9, [x9, #0x128]
00000000006dcadc	cmp	w11, w8
00000000006dcae0	csel	x0, x9, x14, gt
00000000006dcae4	ret
```

### `ScreenParameters::GetWidthOfSegment_Dedicated(unsigned short)`

- **符号原名**：`__ZN16ScreenParameters27GetWidthOfSegment_DedicatedEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006dc50c	mov	w8, #0x3
00000000006dc510	adrp	x9, 789 ; 0x9f1000
00000000006dc514	add	x9, x9, #0x478
00000000006dc518	mov	w10, #0x118
00000000006dc51c	adrp	x11, 789 ; 0x9f1000
00000000006dc520	add	x11, x11, #0x120
00000000006dc524	umull	x12, w8, w10
00000000006dc528	ldr	w12, [x11, x12]
00000000006dc52c	cmp	w12, w0
00000000006dc530	b.le	0x6dc54c
00000000006dc534	sub	w8, w8, #0x1
00000000006dc538	sub	x9, x9, #0x118
00000000006dc53c	cmn	w8, #0x1
00000000006dc540	b.ne	0x6dc524
00000000006dc544	mov	w0, #0x16
00000000006dc548	ret
00000000006dc54c	ldr	w0, [x9]
00000000006dc550	ret
```

### `ScreenParameters::GetTotalWidthInBytes() const`

- **符号原名**：`__ZNK16ScreenParameters20GetTotalWidthInBytesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006dad88	stp	x20, x19, [sp, #-0x20]!
00000000006dad8c	stp	x29, x30, [sp, #0x10]
00000000006dad90	add	x29, sp, #0x10
00000000006dad94	mov	x19, x0
00000000006dad98	mov	w1, #0x1
00000000006dad9c	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
00000000006dada0	ldr	w8, [x19, #0x34]
00000000006dada4	add	w9, w8, #0x1f
00000000006dada8	add	w8, w8, #0x3e
00000000006dadac	cmp	w9, #0x0
00000000006dadb0	csel	w8, w8, w9, lt
00000000006dadb4	asr	w8, w8, #5
00000000006dadb8	add	w0, w0, w8, lsl #2
00000000006dadbc	ldp	x29, x30, [sp, #0x10]
00000000006dadc0	ldp	x20, x19, [sp], #0x20
00000000006dadc4	ret
```

### `ScreenParameters::GetDefaultWidth_FE(unsigned short)`

- **符号原名**：`__ZN16ScreenParameters18GetDefaultWidth_FEEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006dc8d8	stp	x29, x30, [sp, #-0x10]!
00000000006dc8dc	mov	x29, sp
00000000006dc8e0	cmp	w0, #0x3d
00000000006dc8e4	b.hs	0x6dc8f0
00000000006dc8e8	mov	w0, #0xdf
00000000006dc8ec	b	0x6dc90c
00000000006dc8f0	bl	__Z6ccGlobv
00000000006dc8f4	ldr	w8, [x0, #0x34c]
00000000006dc8f8	cbz	w8, 0x6dc908
00000000006dc8fc	bl	__Z6ccGlobv
00000000006dc900	ldr	w0, [x0, #0x34c]
00000000006dc904	b	0x6dc90c
00000000006dc908	mov	w0, #0x13d
00000000006dc90c	ldp	x29, x30, [sp], #0x10
00000000006dc910	ret
```

### `ScreenParameters::CondenseScreenIfPossible(int, int)`

- **符号原名**：`__ZN16ScreenParameters24CondenseScreenIfPossibleEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006da930	cmn	w1, #0x1
00000000006da934	b.eq	0x6da94c
00000000006da938	mov	x3, x2
00000000006da93c	mov	x2, x1
00000000006da940	mov	x1, x0
00000000006da944	mov	w4, #0x0
00000000006da948	b	__ZN19LoadCondensedScreen11LoadByWidthER16ScreenParametersiii
00000000006da94c	stp	x29, x30, [sp, #-0x10]!
00000000006da950	mov	x29, sp
00000000006da954	bl	__ZN19LoadCondensedScreen33PreLoadEverythingToMakeThreadSafeEv
00000000006da958	mov	w0, #0x1
00000000006da95c	ldp	x29, x30, [sp], #0x10
00000000006da960	ret
```

### `ScreenParameters::ScreenParameters(ScreenParameters const&)`

- **符号原名**：`__ZN16ScreenParametersC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006da968	stp	x20, x19, [sp, #-0x20]!
00000000006da96c	stp	x29, x30, [sp, #0x10]
00000000006da970	add	x29, sp, #0x10
00000000006da974	mov	x19, x0
00000000006da978	movi.2d	v0, #0000000000000000
00000000006da97c	stp	q0, q0, [x0, #0x30]
00000000006da980	stp	q0, q0, [x0, #0x10]
00000000006da984	str	q0, [x0]
00000000006da988	bl	__ZN16ScreenParametersaSERKS_
00000000006da98c	mov	x0, x19
00000000006da990	ldp	x29, x30, [sp, #0x10]
00000000006da994	ldp	x20, x19, [sp], #0x20
00000000006da998	ret
```

### `ScreenParameters::ScreenParameters(ScreenParameters const&)`

- **符号原名**：`__ZN16ScreenParametersC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006daa2c	stp	x20, x19, [sp, #-0x20]!
00000000006daa30	stp	x29, x30, [sp, #0x10]
00000000006daa34	add	x29, sp, #0x10
00000000006daa38	mov	x19, x0
00000000006daa3c	movi.2d	v0, #0000000000000000
00000000006daa40	stp	q0, q0, [x0, #0x30]
00000000006daa44	stp	q0, q0, [x0, #0x10]
00000000006daa48	str	q0, [x0]
00000000006daa4c	bl	__ZN16ScreenParametersaSERKS_
00000000006daa50	mov	x0, x19
00000000006daa54	ldp	x29, x30, [sp, #0x10]
00000000006daa58	ldp	x20, x19, [sp], #0x20
00000000006daa5c	ret
```

### `ScreenParameters::GetHashFunctionString(int)`

- **符号原名**：`__ZN16ScreenParameters21GetHashFunctionStringEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006dccf8	mov	x9, x0
00000000006dccfc	mov	x0, x8
00000000006dcd00	add	w8, w9, #0x1
00000000006dcd04	cmp	w8, #0x8
00000000006dcd08	b.hi	0x6dcd1c
00000000006dcd0c	adrp	x9, 762 ; 0x9d6000
00000000006dcd10	add	x9, x9, #0x7c0
00000000006dcd14	ldr	x1, [x9, w8, sxtw #3]
00000000006dcd18	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dcd1c	adrp	x1, 572 ; 0x918000
00000000006dcd20	add	x1, x1, #0xe79 ; literal pool for: "?"
00000000006dcd24	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `ScreenParameters::GetSegmentName(ScreenParameters::SegmentType)`

- **符号原名**：`__ZN16ScreenParameters14GetSegmentNameENS_11SegmentTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000006dc72c	mov	x9, x0
00000000006dc730	mov	x0, x8
00000000006dc734	cmp	w9, #0x4
00000000006dc738	b.hi	0x6dc74c
00000000006dc73c	adrp	x8, 762 ; 0x9d6000
00000000006dc740	add	x8, x8, #0x798
00000000006dc744	ldr	x1, [x8, w9, sxtw #3]
00000000006dc748	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dc74c	adrp	x1, 572 ; 0x918000
00000000006dc750	add	x1, x1, #0xe79 ; literal pool for: "?"
00000000006dc754	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `ScreenParameters::~ScreenParameters()`

- **符号原名**：`__ZN16ScreenParametersD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006daa60	stp	x20, x19, [sp, #-0x20]!
00000000006daa64	stp	x29, x30, [sp, #0x10]
00000000006daa68	add	x29, sp, #0x10
00000000006daa6c	mov	x19, x0
00000000006daa70	add	x0, x0, #0x20
00000000006daa74	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006daa78	mov	x0, x19
00000000006daa7c	ldp	x29, x30, [sp, #0x10]
00000000006daa80	ldp	x20, x19, [sp], #0x20
00000000006daa84	ret
```

### `ScreenParameters::~ScreenParameters()`

- **符号原名**：`__ZN16ScreenParametersD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006daa88	stp	x20, x19, [sp, #-0x20]!
00000000006daa8c	stp	x29, x30, [sp, #0x10]
00000000006daa90	add	x29, sp, #0x10
00000000006daa94	mov	x19, x0
00000000006daa98	add	x0, x0, #0x20
00000000006daa9c	bl	__Z13DeleteAndNullINSt3__16vectorItNS0_9allocatorItEEEEEvRPT_
00000000006daaa0	mov	x0, x19
00000000006daaa4	ldp	x29, x30, [sp, #0x10]
00000000006daaa8	ldp	x20, x19, [sp], #0x20
00000000006daaac	ret
```


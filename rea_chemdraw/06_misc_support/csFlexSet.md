# 类反汇编规范：`csFlexSet`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：83

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csFlexSet::Serialize(csBinaryStream&)` | 141 | Complex |
| `csFlexSet::FlexUnit::Bitmap_IsOn(int) const` | 6 | Medium |
| `csFlexSet::FlexUnit::Bitmap_On(int)` | 7 | Medium |
| `csFlexSet::FlexUnit::Bitmap_Off(int)` | 9 | Medium |
| `csFlexSet::FlexUnit::Bitmap_FirstOnBit() const` | 14 | Medium |
| `csFlexSet::FlexUnit::Bitmap_LastOnBit() const` | 18 | Medium |
| `csFlexSet::FlexUnit::Bitmap_ClearRange(int, int)` | 29 | Medium |
| `csFlexSet::FlexUnit::BitmapDensity() const` | 43 | Complex |
| `csFlexSet::FlexUnit::NumBitsOnInUnit() const` | 36 | Complex |
| `csFlexSet::FlexUnit::GetRange(int&, int&, bool) const` | 59 | Complex |
| `csFlexSet::FlexUnit::Bitmap_DrawBitsFromLaterBitmap(csFlexSet::FlexUnit&)` | 17 | Medium |
| `csFlexSet::FlexUnit::Bitmap_DrawBitsFromBitmap(csFlexSet::FlexUnit&, int, int)` | 31 | Medium |
| `csFlexSet::FlexUnit::TryToInclude(int, bool&)` | 67 | Complex |
| `csFlexSet::FlexUnit::ConvertSingletToDoublet(csFlexSet::FlexUnit::WhichVal_SD, int)` | 18 | Medium |
| `csFlexSet::FlexUnit::Doublet_ConvertToBitmapIfSupportsElement(int)` | 34 | Complex |
| `csFlexSet::FlexUnit::Bitmap_TryToIncludeElement(int, bool&)` | 52 | Complex |
| `csFlexSet::TallyNumElementsWhenArray() const` | 29 | Medium |
| `csFlexSet::find(int) const` | 14 | Medium |
| `csFlexSet::lower_bound(int) const` | 25 | Medium |
| `csFlexSet::begin() const` | 17 | Medium |
| `csFlexSet::operator==(csFlexSet const&) const` | 147 | Complex |
| `csFlexSet::NumUnits() const` | 18 | Medium |
| `csFlexSet::size() const` | 27 | Medium |
| `csFlexSet::SetToText(csDumpFormat const&) const` | 1 | Trivial/Inline |
| `csFlexSet::TextToSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csFlexSet&, bool, bool)` | 2 | Trivial/Inline |
| `csFlexSet::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 57 | Complex |
| `csFlexSet::SetToText() const` | 37 | Complex |
| `csFlexSet::Dump() const` | 190 | Complex |
| `csFlexSet::IsValid(bool) const` | 80 | Complex |
| `csFlexSet::FlexUnit::IsValid() const` | 33 | Complex |
| `csFlexSet::DiagnosticTesting_CheckSize() const` | 28 | Medium |
| `csFlexSet::DissectAnatomy(csFlexSet::Anatomy&) const` | 189 | Complex |
| `csFlexSet::Anatomy::OneLineDescription() const` | 181 | Complex |
| `csFlexSet::SummarizeAnatomy() const` | 18 | Medium |
| `csFlexSet::operator|=(csFlexSet const&)` | 739 | Complex |
| `csFlexSet::FindUnitSpanningBit(int, int&, csFlexSet::SpanType, int) const` | 115 | Complex |
| `csFlexSet::FlexUnit::Bitmap_ChangeStartTo(int)` | 12 | Medium |
| `csFlexSet::operator&=(csFlexSet const&)` | 650 | Complex |
| `csFlexSet::operator-=(csFlexSet const&)` | 444 | Complex |
| `csFlexSet::FlexUnit::SimplifyUnitBySplitting(csFlexSet::FlexUnit&, csFlexSet::FlexUnit&, int, int&)` | 57 | Complex |
| `csFlexSet::Complement(int)` | 303 | Complex |
| `csFlexSet::LastMem() const` | 61 | Complex |
| `csFlexSet::Off(int)` | 168 | Complex |
| `csFlexSet::operator^=(csFlexSet const&)` | 36 | Complex |
| `csFlexSet::operator-(csFlexSet const&) const` | 21 | Medium |
| `csFlexSet::IsMem(int) const` | 58 | Complex |
| `csFlexSet::Contains(csFlexSet const&) const` | 40 | Complex |
| `csFlexSet::Intersects(csFlexSet const&) const` | 28 | Medium |
| `csFlexSet::operator&(csFlexSet const&) const` | 21 | Medium |
| `csFlexSet::FirstMem_Priv(int) const` | 41 | Complex |
| `csFlexSet::NextMem(int) const` | 37 | Complex |
| `csFlexSet::NextMem_Priv(int, int, int&) const` | 92 | Complex |
| `csFlexSet::AppendSet(csFlexSet const&)` | 138 | Complex |
| `csFlexSet::Allocate(int, bool)` | 56 | Complex |
| `csFlexSet::IncreaseCapacity(int, bool)` | 47 | Complex |
| `csFlexSet::On_Priv(int, int)` | 233 | Complex |
| `csFlexSet::InsertUnit(int)` | 115 | Complex |
| `csFlexSet::DeleteUnit(int, int)` | 39 | Complex |
| `csFlexSet::ClearOutsideOfRange(int, int)` | 97 | Complex |
| `csFlexSet::ModifiedSize() const` | 13 | Medium |
| `csFlexSet::FlexUnit::ClearOutsideOfRange(int, int, csFlexSet::FlexUnit&)` | 50 | Complex |
| `csFlexSet::InsertUnit(int, csFlexSet::FlexUnit const&)` | 25 | Medium |
| `csFlexSet::ClearRange(int, int)` | 103 | Complex |
| `csFlexSet::FlexUnit::ClearRange(int, int, csFlexSet::FlexUnit&)` | 100 | Complex |
| `csFlexSet::FillRange(int, int)` | 43 | Complex |
| `csFlexSet::NMemsInRange(int, int) const` | 24 | Medium |
| `csFlexSet::Deallocate()` | 21 | Medium |
| `csFlexSet::ReallocateMinimumSpace()` | 74 | Complex |
| `csFlexSet::FlexUnit::Normalize_Unit(csFlexSet::FlexUnit::NormType)` | 75 | Complex |
| `csFlexSet::Compact(bool) const` | 65 | Complex |
| `csFlexSet::CompactAndNormalize_Priv(csFlexSet::FlexUnit*, int)` | 639 | Complex |
| `csFlexSet::FlexUnit::Bitmap_DrawBitsFromRange(csFlexSet::FlexUnit&)` | 52 | Complex |
| `csFlexSet::FlexUnit::FirstSetBit() const` | 18 | Medium |
| `csFlexSet::CreateRandomSet(int, int, double, csRandom*)` | 511 | Complex |
| `csFlexSet::CalculateSetOperationComplexity(csFlexSet::SetOperation, csFlexSet const&)` | 29 | Medium |
| `csFlexSet::CalculateSetOperationComplexity(csFlexSet::SetOperation, csFlexSet const&, csFlexSet const&)` | 39 | Complex |
| `csFlexSet::Test(csSetTesterProblemPacket&, int, csRandom*)` | 276 | Complex |
| `csFlexSet::FirstMem() const` | 17 | Medium |
| `csFlexSet::operator|(csFlexSet const&) const` | 21 | Medium |
| `csFlexSet::const_iterator::StartAfterThis(int)` | 22 | Medium |
| `csFlexSet::CopyToEmpty(csFlexSet const&)` | 32 | Medium |
| `csFlexSet::On_WithStartUnit(int, int)` | 26 | Medium |
| `csFlexSet::operator~() const` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csFlexSet::operator|=(csFlexSet const&)`

- **符号原名**：`__ZN9csFlexSetoRERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：739 行

```asm
000000000008a6f8	sub	sp, sp, #0x120
000000000008a6fc	stp	x28, x27, [sp, #0xc0]
000000000008a700	stp	x26, x25, [sp, #0xd0]
000000000008a704	stp	x24, x23, [sp, #0xe0]
000000000008a708	stp	x22, x21, [sp, #0xf0]
000000000008a70c	stp	x20, x19, [sp, #0x100]
000000000008a710	stp	x29, x30, [sp, #0x110]
000000000008a714	add	x29, sp, #0x110
000000000008a718	adrp	x8, 2330 ; 0x9a4000
000000000008a71c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000008a720	ldr	x8, [x8]
000000000008a724	stur	x8, [x29, #-0x60]
000000000008a728	ldr	x8, [x1]
000000000008a72c	cbz	x8, 0x8b200
000000000008a730	mov	x21, x1
000000000008a734	mov	x19, x0
000000000008a738	mov	x0, x1
000000000008a73c	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008a740	cbz	w0, 0x8b200
000000000008a744	ldr	x8, [x19]
000000000008a748	cbz	x8, 0x8b120
000000000008a74c	mov	x0, x19
000000000008a750	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008a754	cbz	w0, 0x8b120
000000000008a758	mov	x0, x19
000000000008a75c	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008a760	mov	x22, x0
000000000008a764	mov	x0, x21
000000000008a768	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008a76c	mov	x20, x0
000000000008a770	ldp	w8, w9, [x19]
000000000008a774	lsr	x10, x8, #1
000000000008a778	cmp	x9, #0x0
000000000008a77c	and	w11, w9, #0x1
000000000008a780	bfi	w11, w8, #1, #1
000000000008a784	ccmp	w11, #0x2, #0x0, ne
000000000008a788	lsr	x8, x9, #1
000000000008a78c	bfi	x8, x10, #31, #31
000000000008a790	add	x8, x8, #0x8
000000000008a794	str	x19, [sp, #0x18]
000000000008a798	csel	x8, x8, x19, eq
000000000008a79c	ldp	w9, w10, [x21]
000000000008a7a0	lsr	x11, x9, #1
000000000008a7a4	cmp	x10, #0x0
000000000008a7a8	and	w12, w10, #0x1
000000000008a7ac	bfi	w12, w9, #1, #1
000000000008a7b0	lsr	x9, x10, #1
000000000008a7b4	bfi	x9, x11, #31, #31
000000000008a7b8	ccmp	w12, #0x2, #0x0, ne
000000000008a7bc	add	x9, x9, #0x8
000000000008a7c0	str	x21, [sp, #0x28]
000000000008a7c4	csel	x9, x9, x21, eq
000000000008a7c8	sub	x24, x8, #0x8
000000000008a7cc	sub	x23, x9, #0x8
000000000008a7d0	mov	w8, #0x1
000000000008a7d4	sturb	w8, [x29, #-0x81]
000000000008a7d8	sturb	w8, [x29, #-0x82]
000000000008a7dc	add	w8, w0, w0, lsl #2
000000000008a7e0	lsl	w8, w8, #1
000000000008a7e4	str	w8, [sp, #0x24]
000000000008a7e8	add	w8, w22, w22, lsl #2
000000000008a7ec	lsl	w8, w8, #1
000000000008a7f0	stp	w8, w22, [sp, #0x48]
000000000008a7f4	add	w1, w0, w22
000000000008a7f8	add	x0, sp, #0x50
000000000008a7fc	bl	__ZN15UnitAccumulatorC2Ei
000000000008a800	mov	w25, #-0x1
000000000008a804	sub	x28, x29, #0x70
000000000008a808	adrp	x8, 2255 ; 0x959000
000000000008a80c	ldr	q0, [x8, #0x530]
000000000008a810	str	q0, [sp]
000000000008a814	mov	w21, #0x1
000000000008a818	mov	w8, #0x1
000000000008a81c	mov	w26, #-0x1
000000000008a820	cbz	w8, 0x8a83c
000000000008a824	add	w26, w26, #0x1
000000000008a828	ldr	w8, [sp, #0x4c]
000000000008a82c	cmp	w26, w8
000000000008a830	b.eq	0x8b1b0
000000000008a834	ldr	x8, [x24, #0x8]!
000000000008a838	stur	x8, [x29, #-0x78]
000000000008a83c	sub	x0, x29, #0x78
000000000008a840	add	x1, sp, #0x88
000000000008a844	add	x2, sp, #0x84
000000000008a848	mov	w3, #0x1
000000000008a84c	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008a850	cbz	w21, 0x8a86c
000000000008a854	add	x23, x23, #0x8
000000000008a858	add	w25, w25, #0x1
000000000008a85c	cmp	w25, w20
000000000008a860	b.eq	0x8b168
000000000008a864	ldr	x8, [x23]
000000000008a868	stur	x8, [x29, #-0x80]
000000000008a86c	sub	x0, x29, #0x80
000000000008a870	add	x1, sp, #0x80
000000000008a874	add	x2, sp, #0x7c
000000000008a878	mov	w3, #0x1
000000000008a87c	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008a880	ldr	w21, [sp, #0x88]
000000000008a884	ldr	w19, [sp, #0x7c]
000000000008a888	cmp	w21, w19
000000000008a88c	b.le	0x8a904
000000000008a890	sturb	wzr, [x29, #-0x81]
000000000008a894	add	x0, sp, #0x50
000000000008a898	sub	x1, x29, #0x80
000000000008a89c	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008a8a0	ldr	w8, [sp, #0x48]
000000000008a8a4	cmp	w20, w8
000000000008a8a8	b.le	0x8aae4
000000000008a8ac	add	w8, w19, #0xc8
000000000008a8b0	cmp	w21, w8
000000000008a8b4	b.le	0x8aae4
000000000008a8b8	sub	x2, x29, #0x70
000000000008a8bc	ldr	x0, [sp, #0x28]
000000000008a8c0	mov	x1, x21
000000000008a8c4	mov	w3, #0x0
000000000008a8c8	mov	x4, x25
000000000008a8cc	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008a8d0	ldur	w8, [x29, #-0x70]
000000000008a8d4	add	w9, w25, #0x1
000000000008a8d8	cmp	w8, w9
000000000008a8dc	csinc	w8, w8, w25, gt
000000000008a8e0	sub	w19, w8, #0x1
000000000008a8e4	sub	w21, w8, w25
000000000008a8e8	subs	w21, w21, #0x1
000000000008a8ec	b.eq	0x8aae8
000000000008a8f0	add	x23, x23, #0x8
000000000008a8f4	add	x0, sp, #0x50
000000000008a8f8	mov	x1, x23
000000000008a8fc	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008a900	b	0x8a8e8
000000000008a904	ldp	w19, w22, [sp, #0x80]
000000000008a908	cmp	w19, w22
000000000008a90c	b.le	0x8a98c
000000000008a910	add	x0, sp, #0x50
000000000008a914	sub	x1, x29, #0x78
000000000008a918	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008a91c	mov	w21, #0x0
000000000008a920	mov	w8, #0x1
000000000008a924	ldr	w9, [sp, #0x4c]
000000000008a928	ldr	w10, [sp, #0x24]
000000000008a92c	cmp	w9, w10
000000000008a930	b.le	0x8a820
000000000008a934	add	w9, w22, #0xc8
000000000008a938	cmp	w19, w9
000000000008a93c	b.le	0x8a820
000000000008a940	sub	x2, x29, #0x70
000000000008a944	ldr	x0, [sp, #0x18]
000000000008a948	mov	x1, x19
000000000008a94c	mov	w3, #0x0
000000000008a950	mov	x4, x26
000000000008a954	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008a958	ldur	w8, [x29, #-0x70]
000000000008a95c	add	w9, w26, #0x1
000000000008a960	cmp	w8, w9
000000000008a964	csinc	w8, w8, w26, gt
000000000008a968	sub	w19, w8, #0x1
000000000008a96c	sub	w21, w8, w26
000000000008a970	subs	w21, w21, #0x1
000000000008a974	b.eq	0x8ab00
000000000008a978	add	x24, x24, #0x8
000000000008a97c	add	x0, sp, #0x50
000000000008a980	mov	x1, x24
000000000008a984	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008a988	b	0x8a970
000000000008a98c	sturh	wzr, [x29, #-0x82]
000000000008a990	ldp	w8, w11, [x29, #-0x78]
000000000008a994	and	w9, w11, #0x1
000000000008a998	mov	x12, x9
000000000008a99c	bfi	w12, w8, #1, #1
000000000008a9a0	cmp	w11, #0x0
000000000008a9a4	mov	w1, #0x4
000000000008a9a8	mov	w4, #0x2
000000000008a9ac	csel	w13, w4, w1, eq
000000000008a9b0	cmp	w12, #0x2
000000000008a9b4	csel	w17, w13, w12, eq
000000000008a9b8	adrp	x3, 2255 ; 0x959000
000000000008a9bc	add	x3, x3, #0x504
000000000008a9c0	ldr	w10, [x3, w17, uxtw #2]
000000000008a9c4	ldp	w16, w14, [x29, #-0x80]
000000000008a9c8	and	w15, w14, #0x1
000000000008a9cc	mov	x0, x15
000000000008a9d0	bfi	w0, w16, #1, #1
000000000008a9d4	cmp	w14, #0x0
000000000008a9d8	mov	w2, #0x4
000000000008a9dc	csel	w16, w4, w1, eq
000000000008a9e0	cmp	w0, #0x2
000000000008a9e4	csel	w0, w16, w0, eq
000000000008a9e8	ldr	w1, [x3, w0, uxtw #2]
000000000008a9ec	cmp	w10, w1
000000000008a9f0	b.gt	0x8aa30
000000000008a9f4	add	x10, sp, #0x7c
000000000008a9f8	str	x10, [sp, #0x40]
000000000008a9fc	add	x10, sp, #0x84
000000000008aa00	str	x10, [sp, #0x38]
000000000008aa04	add	x10, sp, #0x80
000000000008aa08	add	x22, sp, #0x88
000000000008aa0c	sub	x1, x29, #0x82
000000000008aa10	str	x1, [sp, #0x30]
000000000008aa14	sub	x27, x29, #0x80
000000000008aa18	cmp	w17, w0
000000000008aa1c	b.ne	0x8ad20
000000000008aa20	cmp	w21, w19
000000000008aa24	sub	x21, x29, #0x81
000000000008aa28	sub	x19, x29, #0x78
000000000008aa2c	b.le	0x8aa74
000000000008aa30	mov	x12, x15
000000000008aa34	ldur	w8, [x29, #-0x80]
000000000008aa38	bfi	w12, w8, #1, #1
000000000008aa3c	add	x9, sp, #0x84
000000000008aa40	str	x9, [sp, #0x40]
000000000008aa44	add	x9, sp, #0x7c
000000000008aa48	str	x9, [sp, #0x38]
000000000008aa4c	add	x10, sp, #0x88
000000000008aa50	add	x22, sp, #0x80
000000000008aa54	sub	x9, x29, #0x81
000000000008aa58	str	x9, [sp, #0x30]
000000000008aa5c	sub	x21, x29, #0x82
000000000008aa60	sub	x27, x29, #0x78
000000000008aa64	sub	x19, x29, #0x80
000000000008aa68	mov	x13, x16
000000000008aa6c	mov	x9, x15
000000000008aa70	mov	x11, x14
000000000008aa74	cmp	w12, #0x2
000000000008aa78	csel	w12, w13, w12, eq
000000000008aa7c	cmp	w12, #0x3
000000000008aa80	b.hi	0x8aaf4
000000000008aa84	adrp	x15, 2255 ; 0x959000
000000000008aa88	add	x15, x15, #0x4c8
000000000008aa8c	adr	x13, #16
000000000008aa90	ldrb	w14, [x15, x12]
000000000008aa94	add	x13, x13, x14, lsl #2
000000000008aa98	br	x13
000000000008aa9c	ldr	x8, [sp, #0x38]
000000000008aaa0	ldr	w3, [x8]
000000000008aaa4	ldr	x8, [sp, #0x40]
000000000008aaa8	ldr	w8, [x8]
000000000008aaac	cmp	w3, w8
000000000008aab0	b.ge	0x8b03c
000000000008aab4	ldr	w2, [x10]
000000000008aab8	mov	x0, x19
000000000008aabc	mov	x1, x27
000000000008aac0	bl	__ZN9csFlexSet8FlexUnit25Bitmap_DrawBitsFromBitmapERS0_ii
000000000008aac4	cbz	w0, 0x8aad4
000000000008aac8	mov	w8, #0x1
000000000008aacc	ldr	x9, [sp, #0x30]
000000000008aad0	strb	w8, [x9]
000000000008aad4	add	x0, sp, #0x50
000000000008aad8	mov	x1, x19
000000000008aadc	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
; ... (truncated 489 instructions)
```

### `csFlexSet::operator&=(csFlexSet const&)`

- **符号原名**：`__ZN9csFlexSetaNERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：650 行

```asm
000000000008b600	sub	sp, sp, #0xf0
000000000008b604	stp	x28, x27, [sp, #0x90]
000000000008b608	stp	x26, x25, [sp, #0xa0]
000000000008b60c	stp	x24, x23, [sp, #0xb0]
000000000008b610	stp	x22, x21, [sp, #0xc0]
000000000008b614	stp	x20, x19, [sp, #0xd0]
000000000008b618	stp	x29, x30, [sp, #0xe0]
000000000008b61c	add	x29, sp, #0xe0
000000000008b620	ldr	x8, [x0]
000000000008b624	cbz	x8, 0x8bfc4
000000000008b628	mov	x20, x1
000000000008b62c	mov	x19, x0
000000000008b630	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008b634	cbz	w0, 0x8bfc4
000000000008b638	ldr	x8, [x20]
000000000008b63c	cbz	x8, 0x8bf8c
000000000008b640	mov	x0, x20
000000000008b644	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008b648	cbz	w0, 0x8bf8c
000000000008b64c	mov	x0, x19
000000000008b650	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008b654	mov	x21, x0
000000000008b658	mov	x0, x20
000000000008b65c	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008b660	mov	x22, x0
000000000008b664	ldp	w8, w9, [x19]
000000000008b668	lsr	x10, x8, #1
000000000008b66c	cmp	x9, #0x0
000000000008b670	and	w11, w9, #0x1
000000000008b674	bfi	w11, w8, #1, #1
000000000008b678	ccmp	w11, #0x2, #0x0, ne
000000000008b67c	lsr	x8, x9, #1
000000000008b680	bfi	x8, x10, #31, #31
000000000008b684	add	x8, x8, #0x8
000000000008b688	csel	x8, x8, x19, eq
000000000008b68c	ldp	w9, w10, [x20]
000000000008b690	lsr	x11, x9, #1
000000000008b694	cmp	x10, #0x0
000000000008b698	and	w12, w10, #0x1
000000000008b69c	bfi	w12, w9, #1, #1
000000000008b6a0	lsr	x9, x10, #1
000000000008b6a4	bfi	x9, x11, #31, #31
000000000008b6a8	ccmp	w12, #0x2, #0x0, ne
000000000008b6ac	add	x9, x9, #0x8
000000000008b6b0	csel	x9, x9, x20, eq
000000000008b6b4	sub	x27, x8, #0x8
000000000008b6b8	sub	x28, x9, #0x8
000000000008b6bc	mov	w8, #0x1
000000000008b6c0	sturb	w8, [x29, #-0x61]
000000000008b6c4	sturb	w8, [x29, #-0x62]
000000000008b6c8	add	w8, w0, w0, lsl #2
000000000008b6cc	lsl	w9, w8, #1
000000000008b6d0	add	w8, w21, w21, lsl #2
000000000008b6d4	lsl	w8, w8, #1
000000000008b6d8	stp	w9, w8, [sp, #0x28]
000000000008b6dc	add	w1, w0, w21
000000000008b6e0	add	x0, sp, #0x40
000000000008b6e4	bl	__ZN15UnitAccumulatorC2Ei
000000000008b6e8	stp	w21, w22, [sp, #0x30]
000000000008b6ec	neg	w8, w22
000000000008b6f0	str	x8, [sp, #0x18]
000000000008b6f4	neg	w8, w21
000000000008b6f8	str	x8, [sp, #0x10]
000000000008b6fc	mov	w25, #0x1
000000000008b700	mov	w8, #0x1
000000000008b704	mov	w23, #-0x1
000000000008b708	mov	w24, #-0x1
000000000008b70c	cbz	w8, 0x8b728
000000000008b710	add	w24, w24, #0x1
000000000008b714	ldr	w8, [sp, #0x30]
000000000008b718	cmp	w24, w8
000000000008b71c	b.eq	0x8bfb0
000000000008b720	ldr	x8, [x27, #0x8]!
000000000008b724	stur	x8, [x29, #-0x58]
000000000008b728	sub	x0, x29, #0x58
000000000008b72c	sub	x1, x29, #0x68
000000000008b730	sub	x2, x29, #0x6c
000000000008b734	mov	w3, #0x1
000000000008b738	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008b73c	cbz	w25, 0x8b758
000000000008b740	add	w23, w23, #0x1
000000000008b744	ldr	w8, [sp, #0x34]
000000000008b748	cmp	w23, w8
000000000008b74c	b.eq	0x8bfb0
000000000008b750	ldr	x8, [x28, #0x8]!
000000000008b754	stur	x8, [x29, #-0x60]
000000000008b758	sub	x0, x29, #0x60
000000000008b75c	add	x1, sp, #0x70
000000000008b760	add	x2, sp, #0x6c
000000000008b764	mov	w3, #0x1
000000000008b768	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008b76c	ldur	w8, [x29, #-0x68]
000000000008b770	ldr	w9, [sp, #0x6c]
000000000008b774	cmp	w8, w9
000000000008b778	mov	w22, #0x1
000000000008b77c	b.le	0x8b7fc
000000000008b780	sturb	wzr, [x29, #-0x61]
000000000008b784	ldr	w10, [sp, #0x34]
000000000008b788	ldr	w11, [sp, #0x2c]
000000000008b78c	cmp	w10, w11
000000000008b790	b.le	0x8b7ec
000000000008b794	add	w9, w9, #0xc8
000000000008b798	cmp	w8, w9
000000000008b79c	b.le	0x8b7ec
000000000008b7a0	add	x2, sp, #0x38
000000000008b7a4	mov	x0, x20
000000000008b7a8	mov	x1, x8
000000000008b7ac	mov	w3, #0x0
000000000008b7b0	mov	x4, x23
000000000008b7b4	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008b7b8	ldrsw	x8, [sp, #0x38]
000000000008b7bc	sub	x23, x8, #0x1
000000000008b7c0	ldp	w8, w9, [x20]
000000000008b7c4	lsr	x10, x8, #1
000000000008b7c8	cmp	x9, #0x0
000000000008b7cc	and	w11, w9, #0x1
000000000008b7d0	bfi	w11, w8, #1, #1
000000000008b7d4	ccmp	w11, #0x2, #0x0, ne
000000000008b7d8	lsr	x8, x9, #1
000000000008b7dc	bfi	x8, x10, #31, #31
000000000008b7e0	add	x8, x8, x23, lsl #3
000000000008b7e4	add	x8, x8, #0x8
000000000008b7e8	csel	x28, x8, x20, eq
000000000008b7ec	sturb	w22, [x29, #-0x62]
000000000008b7f0	ldurb	w8, [x29, #-0x61]
000000000008b7f4	ldurb	w25, [x29, #-0x62]
000000000008b7f8	b	0x8b70c
000000000008b7fc	ldr	w1, [sp, #0x70]
000000000008b800	ldur	w9, [x29, #-0x6c]
000000000008b804	cmp	w1, w9
000000000008b808	b.le	0x8b884
000000000008b80c	mov	w25, #0x0
000000000008b810	mov	w8, #0x1
000000000008b814	ldr	w10, [sp, #0x30]
000000000008b818	ldr	w11, [sp, #0x28]
000000000008b81c	cmp	w10, w11
000000000008b820	b.le	0x8b70c
000000000008b824	add	w9, w9, #0xc8
000000000008b828	cmp	w1, w9
000000000008b82c	b.le	0x8b70c
000000000008b830	add	x2, sp, #0x38
000000000008b834	mov	x0, x19
000000000008b838	mov	w3, #0x0
000000000008b83c	mov	x4, x24
000000000008b840	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008b844	mov	w25, #0x0
000000000008b848	ldrsw	x8, [sp, #0x38]
000000000008b84c	sub	x24, x8, #0x1
000000000008b850	ldp	w8, w9, [x19]
000000000008b854	and	w10, w9, #0x1
000000000008b858	bfi	w10, w8, #1, #1
000000000008b85c	lsr	x8, x8, #1
000000000008b860	cmp	x9, #0x0
000000000008b864	ccmp	w10, #0x2, #0x0, ne
000000000008b868	lsr	x9, x9, #1
000000000008b86c	bfi	x9, x8, #31, #31
000000000008b870	add	x8, x9, x24, lsl #3
000000000008b874	add	x8, x8, #0x8
000000000008b878	csel	x27, x8, x19, eq
000000000008b87c	mov	w8, #0x1
000000000008b880	b	0x8b70c
000000000008b884	sturh	wzr, [x29, #-0x62]
000000000008b888	ldp	x14, x9, [x29, #-0x60]
000000000008b88c	cmp	x9, x14
000000000008b890	b.ne	0x8b8f0
000000000008b894	add	x0, sp, #0x40
000000000008b898	sub	x1, x29, #0x58
000000000008b89c	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008b8a0	ldr	x8, [sp, #0x18]
000000000008b8a4	add	x21, x8, w23, uxtw
000000000008b8a8	mov	w25, #0x1
000000000008b8ac	mov	w26, #0x8
000000000008b8b0	ldr	x8, [sp, #0x10]
000000000008b8b4	add	x22, x8, w24, uxtw
000000000008b8b8	cmn	w22, w25
000000000008b8bc	b.eq	0x8bfb0
000000000008b8c0	add	w8, w21, w25
000000000008b8c4	cbz	w8, 0x8bfb0
000000000008b8c8	ldr	x8, [x27, x25, lsl #3]
000000000008b8cc	ldr	x9, [x28, x25, lsl #3]
000000000008b8d0	cmp	x8, x9
000000000008b8d4	b.ne	0x8ba90
000000000008b8d8	add	x1, x27, x26
000000000008b8dc	add	x26, x26, #0x8
000000000008b8e0	add	x25, x25, #0x1
000000000008b8e4	add	x0, sp, #0x40
000000000008b8e8	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008b8ec	b	0x8b8b8
000000000008b8f0	lsr	x10, x9, #32
000000000008b8f4	lsr	x15, x14, #32
000000000008b8f8	and	w12, w10, #0x1
000000000008b8fc	bfi	w12, w9, #1, #1
000000000008b900	cmp	w10, #0x0
000000000008b904	mov	w17, #0x4
000000000008b908	mov	w2, #0x2
000000000008b90c	csel	w13, w2, w17, eq
000000000008b910	cmp	w12, #0x2
000000000008b914	csel	w0, w13, w12, eq
000000000008b918	adrp	x3, 2254 ; 0x959000
000000000008b91c	add	x3, x3, #0x504
000000000008b920	ldr	w11, [x3, w0, uxtw #2]
000000000008b924	and	w16, w15, #0x1
000000000008b928	bfi	w16, w14, #1, #1
000000000008b92c	cmp	w15, #0x0
000000000008b930	mov	w4, #0x4
000000000008b934	mov	w5, #0x2
000000000008b938	csel	w17, w2, w17, eq
000000000008b93c	cmp	w16, #0x2
000000000008b940	csel	w6, w17, w16, eq
000000000008b944	ldr	w3, [x3, w6, uxtw #2]
000000000008b948	cmp	w11, w3
000000000008b94c	b.gt	0x8b988
000000000008b950	add	x11, sp, #0x6c
000000000008b954	str	x11, [sp, #0x20]
000000000008b958	sub	x21, x29, #0x6c
000000000008b95c	add	x11, sp, #0x70
000000000008b960	sub	x25, x29, #0x68
000000000008b964	sub	x2, x29, #0x62
000000000008b968	sub	x3, x29, #0x61
000000000008b96c	stp	x2, x3, [sp]
000000000008b970	sub	x26, x29, #0x60
000000000008b974	sub	x2, x29, #0x58
000000000008b978	cmp	w0, w6
000000000008b97c	b.ne	0x8b9c4
000000000008b980	cmp	w8, w1
000000000008b984	b.le	0x8b9c4
000000000008b988	sub	x8, x29, #0x6c
000000000008b98c	str	x8, [sp, #0x20]
000000000008b990	add	x21, sp, #0x6c
000000000008b994	sub	x11, x29, #0x68
000000000008b998	add	x25, sp, #0x70
000000000008b99c	sub	x8, x29, #0x61
000000000008b9a0	str	x8, [sp]
000000000008b9a4	sub	x8, x29, #0x62
000000000008b9a8	str	x8, [sp, #0x8]
000000000008b9ac	sub	x26, x29, #0x58
000000000008b9b0	sub	x2, x29, #0x60
000000000008b9b4	mov	x13, x17
000000000008b9b8	mov	x12, x16
000000000008b9bc	mov	x10, x15
000000000008b9c0	mov	x9, x14
000000000008b9c4	cmp	w12, #0x2
000000000008b9c8	csel	w8, w13, w12, eq
000000000008b9cc	cmp	w8, #0x3
000000000008b9d0	b.hi	0x8b7f0
000000000008b9d4	adrp	x14, 2254 ; 0x959000
000000000008b9d8	add	x14, x14, #0x4d4
000000000008b9dc	adr	x12, #16
000000000008b9e0	ldrb	w13, [x14, x8]
000000000008b9e4	add	x12, x12, x13, lsl #2
; ... (truncated 400 instructions)
```

### `csFlexSet::CompactAndNormalize_Priv(csFlexSet::FlexUnit*, int)`

- **符号原名**：`__ZN9csFlexSet24CompactAndNormalize_PrivEPNS_8FlexUnitEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：639 行

```asm
000000000008eabc	sub	sp, sp, #0x80
000000000008eac0	stp	x28, x27, [sp, #0x20]
000000000008eac4	stp	x26, x25, [sp, #0x30]
000000000008eac8	stp	x24, x23, [sp, #0x40]
000000000008eacc	stp	x22, x21, [sp, #0x50]
000000000008ead0	stp	x20, x19, [sp, #0x60]
000000000008ead4	stp	x29, x30, [sp, #0x70]
000000000008ead8	add	x29, sp, #0x70
000000000008eadc	mov	x28, x1
000000000008eae0	cbz	w1, 0x8f494
000000000008eae4	mov	x19, x0
000000000008eae8	cmp	w28, #0x2
000000000008eaec	b.lt	0x8f484
000000000008eaf0	mov	w27, #0x0
000000000008eaf4	mov	w23, #0x0
000000000008eaf8	sub	w20, w28, #0x1
000000000008eafc	mov	w24, #0x1
000000000008eb00	adrp	x8, 2251 ; 0x959000
000000000008eb04	ldr	q0, [x8, #0x530]
000000000008eb08	str	q0, [sp]
000000000008eb0c	add	x21, x19, w23, sxtw #3
000000000008eb10	mov	x0, x21
000000000008eb14	mov	w1, #0x0
000000000008eb18	bl	__ZN9csFlexSet8FlexUnit14Normalize_UnitENS0_8NormTypeE
000000000008eb1c	add	x1, sp, #0x1c
000000000008eb20	add	x2, sp, #0x18
000000000008eb24	mov	x0, x21
000000000008eb28	mov	w3, #0x1
000000000008eb2c	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008eb30	add	x22, x21, #0x8
000000000008eb34	mov	x0, x22
000000000008eb38	mov	w1, #0x0
000000000008eb3c	bl	__ZN9csFlexSet8FlexUnit14Normalize_UnitENS0_8NormTypeE
000000000008eb40	add	x1, sp, #0x14
000000000008eb44	add	x2, sp, #0x10
000000000008eb48	mov	x0, x22
000000000008eb4c	mov	w3, #0x1
000000000008eb50	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008eb54	ldp	w9, w11, [x21]
000000000008eb58	and	w14, w11, #0x1
000000000008eb5c	mov	x8, x14
000000000008eb60	bfi	w8, w9, #1, #1
000000000008eb64	cmp	w11, #0x0
000000000008eb68	mov	w15, #0x4
000000000008eb6c	mov	w17, #0x2
000000000008eb70	csel	w10, w17, w15, eq
000000000008eb74	cmp	w8, #0x2
000000000008eb78	csel	w16, w10, w8, eq
000000000008eb7c	ldp	w10, w8, [x21, #0x8]
000000000008eb80	and	w12, w8, #0x1
000000000008eb84	mov	x13, x12
000000000008eb88	bfi	w13, w10, #1, #1
000000000008eb8c	cmp	w8, #0x0
000000000008eb90	mov	w26, #0x2
000000000008eb94	csel	w15, w17, w15, eq
000000000008eb98	cmp	w13, #0x2
000000000008eb9c	csel	w15, w15, w13, eq
000000000008eba0	cmp	w16, #0x3
000000000008eba4	b.hi	0x8f2c0
000000000008eba8	sxtw	x25, w23
000000000008ebac	adrp	x1, 2251 ; 0x959000
000000000008ebb0	add	x1, x1, #0x4f0
000000000008ebb4	adr	x17, #16
000000000008ebb8	ldrb	w0, [x1, x16]
000000000008ebbc	add	x17, x17, x0, lsl #2
000000000008ebc0	br	x17
000000000008ebc4	sub	w14, w15, #0x2
000000000008ebc8	cmp	w14, #0x2
000000000008ebcc	b.lo	0x8edbc
000000000008ebd0	cbz	w15, 0x8ef00
000000000008ebd4	cmp	w15, #0x1
000000000008ebd8	b.ne	0x8f2c0
000000000008ebdc	lsr	w9, w9, #1
000000000008ebe0	add	w9, w9, #0x1e
000000000008ebe4	ldr	w11, [sp, #0x14]
000000000008ebe8	cmp	w9, w11
000000000008ebec	b.lt	0x8f2c0
000000000008ebf0	lsr	w8, w8, #1
000000000008ebf4	sub	w8, w8, w10, lsr #1
000000000008ebf8	add	w8, w8, #0x1
000000000008ebfc	cmp	w8, #0x1e
000000000008ec00	b.le	0x8f254
000000000008ec04	b	0x8f2c0
000000000008ec08	sub	w12, w15, #0x2
000000000008ec0c	cmp	w12, #0x2
000000000008ec10	b.lo	0x8ee08
000000000008ec14	cmp	w15, #0x1
000000000008ec18	b.eq	0x8ef4c
000000000008ec1c	cbnz	w15, 0x8f2c0
000000000008ec20	ldp	w13, w12, [sp, #0x14]
000000000008ec24	add	w14, w12, #0x1
000000000008ec28	cmp	w13, w14
000000000008ec2c	b.ne	0x8ec98
000000000008ec30	lsr	w14, w10, #1
000000000008ec34	mov	x12, x13
000000000008ec38	sub	w13, w13, w14
000000000008ec3c	lsl	w13, w24, w13
000000000008ec40	mvn	w13, w13
000000000008ec44	mov	w15, #0x1
000000000008ec48	bfi	w15, w13, #1, #31
000000000008ec4c	and	w8, w15, w8
000000000008ec50	cmp	w8, #0x2
000000000008ec54	b.hs	0x8ec60
000000000008ec58	mov	w13, #-0x1
000000000008ec5c	b	0x8ec80
000000000008ec60	mov	w13, #0x0
000000000008ec64	tbnz	w8, #0x1, 0x8ec7c
000000000008ec68	mov	x15, x8
000000000008ec6c	mov	x16, x15
000000000008ec70	lsr	w15, w15, #1
000000000008ec74	add	w13, w13, #0x1
000000000008ec78	tbz	w16, #0x2, 0x8ec6c
000000000008ec7c	add	w13, w13, w14
000000000008ec80	bfi	w11, w12, #1, #31
000000000008ec84	add	w15, w12, #0x1
000000000008ec88	cmp	w13, w15
000000000008ec8c	b.eq	0x8ec34
000000000008ec90	str	w11, [x21, #0x4]
000000000008ec94	str	w8, [x21, #0xc]
000000000008ec98	stp	w13, w12, [sp, #0x14]
000000000008ec9c	cmp	w8, #0x1
000000000008eca0	b.ls	0x8f264
000000000008eca4	lsr	w12, w11, #1
000000000008eca8	sub	w11, w12, w9, lsr #1
000000000008ecac	add	w14, w11, #0x1
000000000008ecb0	cmp	w14, #0x1e
000000000008ecb4	b.gt	0x8f2c0
000000000008ecb8	ldr	w11, [sp, #0x1c]
000000000008ecbc	sub	w11, w13, w11
000000000008ecc0	cmp	w11, #0x1e
000000000008ecc4	b.gt	0x8f2c0
000000000008ecc8	lsr	w11, w9, #1
000000000008eccc	and	w9, w9, #0xfffffffe
000000000008ecd0	str	w9, [x21]
000000000008ecd4	cmp	w11, w12
000000000008ecd8	b.ls	0x8f3d4
000000000008ecdc	mov	w9, #0x0
000000000008ece0	b	0x8f44c
000000000008ece4	cmp	w15, #0x3
000000000008ece8	b.hi	0x8f2c0
000000000008ecec	adrp	x14, 2251 ; 0x959000
000000000008ecf0	add	x14, x14, #0x4f8
000000000008ecf4	adr	x11, #16
000000000008ecf8	ldrb	w13, [x14, x15]
000000000008ecfc	add	x11, x11, x13, lsl #2
000000000008ed00	br	x11
000000000008ed04	ldr	w13, [sp, #0x10]
000000000008ed08	ldr	w11, [sp, #0x1c]
000000000008ed0c	sub	w13, w13, w11
000000000008ed10	cmp	w13, #0x1e
000000000008ed14	b.gt	0x8f0c4
000000000008ed18	sub	w9, w11, w10, lsr #1
000000000008ed1c	lsr	w8, w8, #1
000000000008ed20	lsr	w13, w8, w9
000000000008ed24	neg	w14, w9
000000000008ed28	lsl	w8, w8, w14
000000000008ed2c	cmp	w9, #0x0
000000000008ed30	csel	w8, w8, w13, lt
000000000008ed34	add	w9, w10, w9, lsl #1
000000000008ed38	sub	w10, w11, w9, lsr #1
000000000008ed3c	lsl	w10, w26, w10
000000000008ed40	orr	w8, w10, w8, lsl #1
000000000008ed44	orr	w8, w8, w12
000000000008ed48	stp	w9, w8, [x21, #0x8]
000000000008ed4c	b	0x8ee3c
000000000008ed50	cmp	w15, #0x3
000000000008ed54	b.hi	0x8f2c0
000000000008ed58	adrp	x16, 2251 ; 0x959000
000000000008ed5c	add	x16, x16, #0x4f4
000000000008ed60	adr	x13, #16
000000000008ed64	ldrb	w14, [x16, x15]
000000000008ed68	add	x13, x13, x14, lsl #2
000000000008ed6c	br	x13
000000000008ed70	ldr	w13, [sp, #0x14]
000000000008ed74	ldr	w14, [sp, #0x1c]
000000000008ed78	sub	w13, w13, w14
000000000008ed7c	cmp	w13, #0x1e
000000000008ed80	b.gt	0x8f2c0
000000000008ed84	and	w13, w9, #0xfffffffe
000000000008ed88	lsr	w11, w11, #1
000000000008ed8c	sub	w11, w11, w9, lsr #1
000000000008ed90	lsl	w11, w26, w11
000000000008ed94	lsr	w8, w8, #1
000000000008ed98	lsr	w10, w10, #1
000000000008ed9c	sub	w9, w10, w9, lsr #1
000000000008eda0	lsl	w10, w8, w9
000000000008eda4	orr	w11, w11, w10, lsl #1
000000000008eda8	and	w10, w10, #0x7fffffff
000000000008edac	orr	w11, w11, #0x2
000000000008edb0	stp	w13, w11, [x21]
000000000008edb4	lsr	w9, w10, w9
000000000008edb8	b	0x8ef34
000000000008edbc	lsr	w9, w9, #1
000000000008edc0	add	w10, w9, #0x1e
000000000008edc4	ldr	w12, [sp, #0x14]
000000000008edc8	cmp	w10, w12
000000000008edcc	b.lt	0x8f2c0
000000000008edd0	sub	w12, w12, w9
000000000008edd4	lsl	w12, w26, w12
000000000008edd8	orr	w11, w12, w11
000000000008eddc	str	w11, [x21, #0x4]
000000000008ede0	cmp	w13, #0x2
000000000008ede4	b.ne	0x8edec
000000000008ede8	cbz	w8, 0x8f264
000000000008edec	ldr	w12, [sp, #0x10]
000000000008edf0	cmp	w10, w12
000000000008edf4	b.lt	0x8f14c
000000000008edf8	sub	w8, w12, w9
000000000008edfc	lsl	w8, w26, w8
000000000008ee00	orr	w8, w8, w11
000000000008ee04	b	0x8eef8
000000000008ee08	ldp	w10, w12, [sp, #0x14]
000000000008ee0c	add	w12, w12, #0x1
000000000008ee10	cmp	w10, w12
000000000008ee14	b.ne	0x8effc
000000000008ee18	bfi	w14, w10, #1, #31
000000000008ee1c	b	0x8f0a8
000000000008ee20	ldr	w11, [sp, #0x1c]
000000000008ee24	ldr	w12, [sp, #0x14]
000000000008ee28	sub	w13, w12, #0x1
000000000008ee2c	cmp	w11, w13
000000000008ee30	b.ne	0x8f100
000000000008ee34	bfi	w10, w11, #1, #31
000000000008ee38	str	w10, [x21, #0x8]
000000000008ee3c	mvn	w8, w23
000000000008ee40	add	w8, w28, w8
000000000008ee44	sbfiz	x2, x8, #3, #32
000000000008ee48	mov	x0, x21
000000000008ee4c	mov	x1, x22
000000000008ee50	b	0x8f27c
000000000008ee54	ldr	w8, [sp, #0x1c]
000000000008ee58	ldr	w10, [sp, #0x14]
000000000008ee5c	sub	w11, w10, #0x1
000000000008ee60	cmp	w8, w11
000000000008ee64	cset	w8, ne
000000000008ee68	and	w9, w9, #0xfffffffe
000000000008ee6c	orr	w8, w9, w8
000000000008ee70	mov	w9, #0x1
000000000008ee74	bfi	w9, w10, #1, #31
000000000008ee78	stp	w8, w9, [x21]
000000000008ee7c	b	0x8f264
000000000008ee80	ldr	w10, [sp, #0x10]
000000000008ee84	ldr	w11, [sp, #0x1c]
000000000008ee88	sub	w11, w10, w11
000000000008ee8c	cmp	w11, #0x1e
000000000008ee90	b.gt	0x8f12c
000000000008ee94	ldr	w8, [sp, #0x14]
000000000008ee98	sub	w8, w8, w9, lsr #1
000000000008ee9c	sub	w10, w10, w9, lsr #1
000000000008eea0	and	w9, w9, #0xfffffffe
; ... (truncated 389 instructions)
```

### `csFlexSet::CreateRandomSet(int, int, double, csRandom*)`

- **符号原名**：`__ZN9csFlexSet15CreateRandomSetEiidP8csRandom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：511 行

```asm
000000000008f75c	sub	sp, sp, #0x110
000000000008f760	stp	d15, d14, [sp, #0x70]
000000000008f764	stp	d13, d12, [sp, #0x80]
000000000008f768	stp	d11, d10, [sp, #0x90]
000000000008f76c	stp	d9, d8, [sp, #0xa0]
000000000008f770	stp	x28, x27, [sp, #0xb0]
000000000008f774	stp	x26, x25, [sp, #0xc0]
000000000008f778	stp	x24, x23, [sp, #0xd0]
000000000008f77c	stp	x22, x21, [sp, #0xe0]
000000000008f780	stp	x20, x19, [sp, #0xf0]
000000000008f784	stp	x29, x30, [sp, #0x100]
000000000008f788	add	x29, sp, #0x100
000000000008f78c	mov	x19, x3
000000000008f790	fmov	d8, d0
000000000008f794	mov	x22, x2
000000000008f798	mov	x21, x1
000000000008f79c	mov	x20, x0
000000000008f7a0	bl	__ZN9csFlexSet10DeallocateEv
000000000008f7a4	mov	w8, #0x2710
000000000008f7a8	add	w8, w21, w8
000000000008f7ac	cmp	w22, w21
000000000008f7b0	csel	w22, w8, w22, lt
000000000008f7b4	fcmp	d8, #0.0
000000000008f7b8	adrp	x8, 2249 ; 0x958000
000000000008f7bc	ldr	d0, [x8, #0x8b8]
000000000008f7c0	sub	w23, w22, w21
000000000008f7c4	add	w8, w23, #0x1
000000000008f7c8	str	w8, [sp, #0x20]
000000000008f7cc	scvtf	d1, w8
000000000008f7d0	fcsel	d9, d0, d8, mi
000000000008f7d4	fmul	d10, d9, d1
000000000008f7d8	fcmp	d10, #0.0
000000000008f7dc	fmov	d0, #-0.50000000
000000000008f7e0	fmov	d1, #0.50000000
000000000008f7e4	fcsel	d11, d1, d0, gt
000000000008f7e8	mov	x0, #0x0
000000000008f7ec	bl	0x889c4c ; symbol stub for: _time
000000000008f7f0	adrp	x8, 2249 ; 0x958000
000000000008f7f4	ldr	d8, [x8, #0x8c0]
000000000008f7f8	stur	d8, [sp, #0x4c]
000000000008f7fc	str	w0, [sp, #0x48]
000000000008f800	mov	x0, #0x0
000000000008f804	bl	0x889c4c ; symbol stub for: _time
000000000008f808	stp	w21, w22, [sp, #0x3c]
000000000008f80c	str	w0, [sp, #0x38]
000000000008f810	cbz	x19, 0x8f820
000000000008f814	ldr	w8, [x19]
000000000008f818	str	w8, [sp, #0x48]
000000000008f81c	str	w8, [sp, #0x38]
000000000008f820	str	x19, [sp, #0x18]
000000000008f824	cmp	w23, #0x0
000000000008f828	b.gt	0x8f844
000000000008f82c	add	x0, sp, #0x48
000000000008f830	mov	w1, #0x0
000000000008f834	mov	w2, #0x63
000000000008f838	bl	__ZN8csRandomclEii
000000000008f83c	cmp	w0, #0x32
000000000008f840	b.gt	0x8feb0
000000000008f844	fadd	d0, d10, d11
000000000008f848	fcvtzs	w9, d0
000000000008f84c	adrp	x8, 2249 ; 0x958000
000000000008f850	ldr	d0, [x8, #0x8b0]
000000000008f854	fcmp	d9, d0
000000000008f858	b.le	0x8f8e4
000000000008f85c	cmp	w9, #0x97
000000000008f860	b.lt	0x8f8e4
000000000008f864	mov	x0, x20
000000000008f868	bl	__ZN9csFlexSet10DeallocateEv
000000000008f86c	mov	x0, #0x0
000000000008f870	bl	0x889c4c ; symbol stub for: _time
000000000008f874	add	w8, w23, #0x1
000000000008f878	stur	d8, [sp, #0x5c]
000000000008f87c	str	w0, [sp, #0x58]
000000000008f880	ldr	x9, [sp, #0x18]
000000000008f884	cbz	x9, 0x8f890
000000000008f888	ldr	w9, [x9]
000000000008f88c	str	w9, [sp, #0x58]
000000000008f890	scvtf	d0, w8
000000000008f894	fmul	d0, d9, d0
000000000008f898	fcmp	d0, #0.0
000000000008f89c	fmov	d1, #-0.50000000
000000000008f8a0	fmov	d2, #0.50000000
000000000008f8a4	fcsel	d1, d2, d1, gt
000000000008f8a8	fadd	d0, d0, d1
000000000008f8ac	fcvtzs	w19, d0
000000000008f8b0	cmp	w19, #0x1
000000000008f8b4	b.lt	0x8feb0
000000000008f8b8	add	x0, sp, #0x58
000000000008f8bc	mov	x1, x21
000000000008f8c0	mov	x2, x22
000000000008f8c4	bl	__ZN8csRandomclEii
000000000008f8c8	mov	x1, x0
000000000008f8cc	mov	x0, x20
000000000008f8d0	mov	w2, #0x0
000000000008f8d4	bl	__ZN9csFlexSet16On_WithStartUnitEii
000000000008f8d8	subs	w19, w19, #0x1
000000000008f8dc	b.ne	0x8f8b8
000000000008f8e0	b	0x8feb0
000000000008f8e4	cmp	w9, #0x1
000000000008f8e8	b.lt	0x8feb0
000000000008f8ec	str	w23, [sp, #0x14]
000000000008f8f0	mov	w19, #0x0
000000000008f8f4	mov	w23, #0x0
000000000008f8f8	str	xzr, [sp, #0x30]
000000000008f8fc	str	w9, [sp, #0x24]
000000000008f900	scvtf	d9, w9
000000000008f904	add	w9, w22, #0x1
000000000008f908	sub	w8, w22, #0x1
000000000008f90c	stp	w8, w9, [sp, #0xc]
000000000008f910	adrp	x8, 2250 ; 0x959000
000000000008f914	ldr	d10, [x8, #0x550]
000000000008f918	fmov	d12, #1.00000000
000000000008f91c	fmov	d13, #31.00000000
000000000008f920	fmov	d14, #-0.50000000
000000000008f924	fmov	d15, #0.50000000
000000000008f928	scvtf	d0, w19
000000000008f92c	fabd	d0, d0, d9
000000000008f930	fdiv	d0, d0, d9
000000000008f934	fcmp	d0, d10
000000000008f938	b.le	0x8fe34
000000000008f93c	cmp	w23, #0x5dc
000000000008f940	b.eq	0x8fe34
000000000008f944	add	x0, sp, #0x48
000000000008f948	mov	w1, #0x0
000000000008f94c	mov	w2, #0x3
000000000008f950	bl	__ZN8csRandomclEii
000000000008f954	ldr	w8, [sp, #0x24]
000000000008f958	sub	w8, w8, w19
000000000008f95c	scvtf	d0, w8
000000000008f960	ldr	w8, [sp, #0x20]
000000000008f964	sub	w8, w8, w19
000000000008f968	scvtf	d1, w8
000000000008f96c	fdiv	d11, d0, d1
000000000008f970	ubfx	w25, w0, #1, #1
000000000008f974	ldr	w8, [sp, #0x2c]
000000000008f978	bfxil	w8, w0, #0, #1
000000000008f97c	stp	w25, w8, [sp, #0x28]
000000000008f980	cmp	w0, #0x3
000000000008f984	b.hi	0x8fb20
000000000008f988	and	w27, w0, #0x1
000000000008f98c	mov	w8, w0
000000000008f990	adrp	x11, 2250 ; 0x959000
000000000008f994	add	x11, x11, #0x4fc
000000000008f998	adr	x9, #16
000000000008f99c	ldrb	w10, [x11, x8]
000000000008f9a0	add	x9, x9, x10, lsl #2
000000000008f9a4	br	x9
000000000008f9a8	add	x0, sp, #0x38
000000000008f9ac	bl	__ZN8csRandomclEv
000000000008f9b0	mov	x24, x0
000000000008f9b4	bfi	w25, w0, #1, #31
000000000008f9b8	str	w25, [sp, #0x28]
000000000008f9bc	add	x0, sp, #0x30
000000000008f9c0	bl	__ZN9csFlexSet10DeallocateEv
000000000008f9c4	fsub	d0, d12, d11
000000000008f9c8	fmul	d0, d0, d13
000000000008f9cc	fcmp	d0, #0.0
000000000008f9d0	fcsel	d1, d15, d14, gt
000000000008f9d4	fadd	d0, d0, d1
000000000008f9d8	fcvtzs	w8, d0
000000000008f9dc	cmp	w8, #0x2
000000000008f9e0	mov	w9, #0x2
000000000008f9e4	csel	w8, w8, w9, gt
000000000008f9e8	ldr	w9, [sp, #0x10]
000000000008f9ec	sub	w9, w9, w24
000000000008f9f0	cmp	w9, w8
000000000008f9f4	csel	w8, w9, w8, lt
000000000008f9f8	scvtf	d0, w8
000000000008f9fc	fdiv	d1, d12, d0
000000000008fa00	fcmp	d11, d1
000000000008fa04	fcsel	d1, d1, d11, mi
000000000008fa08	sub	w25, w8, #0x1
000000000008fa0c	fmul	d0, d1, d0
000000000008fa10	fcmp	d0, #0.0
000000000008fa14	fcsel	d1, d15, d14, gt
000000000008fa18	fadd	d0, d0, d1
000000000008fa1c	fcvtzs	w28, d0
000000000008fa20	ldr	x8, [sp, #0x30]
000000000008fa24	cbz	x8, 0x8fa34
000000000008fa28	add	x0, sp, #0x30
000000000008fa2c	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008fa30	cbnz	w0, 0x8fb2c
000000000008fa34	add	x0, sp, #0x30
000000000008fa38	bl	__ZN9csFlexSet10DeallocateEv
000000000008fa3c	mov	x0, #0x0
000000000008fa40	bl	0x889c4c ; symbol stub for: _time
000000000008fa44	stur	d8, [sp, #0x5c]
000000000008fa48	ldr	w8, [sp, #0x48]
000000000008fa4c	str	w8, [sp, #0x58]
000000000008fa50	cmp	w28, #0x1
000000000008fa54	b.lt	0x8fa20
000000000008fa58	mov	x26, x28
000000000008fa5c	add	x0, sp, #0x58
000000000008fa60	mov	w1, #0x0
000000000008fa64	mov	x2, x25
000000000008fa68	bl	__ZN8csRandomclEii
000000000008fa6c	mov	x1, x0
000000000008fa70	add	x0, sp, #0x30
000000000008fa74	mov	w2, #0x0
000000000008fa78	bl	__ZN9csFlexSet16On_WithStartUnitEii
000000000008fa7c	subs	w26, w26, #0x1
000000000008fa80	b.ne	0x8fa5c
000000000008fa84	b	0x8fa20
000000000008fa88	add	x0, sp, #0x48
000000000008fa8c	mov	x1, x21
000000000008fa90	mov	x2, x22
000000000008fa94	bl	__ZN8csRandomclEii
000000000008fa98	mov	x24, x0
000000000008fa9c	scvtf	d0, w0
000000000008faa0	sub	w8, w22, w0
000000000008faa4	scvtf	d1, w8
000000000008faa8	fmadd	d0, d11, d1, d0
000000000008faac	fcvtzs	w2, d0
000000000008fab0	add	x0, sp, #0x48
000000000008fab4	mov	x1, x24
000000000008fab8	bl	__ZN8csRandomclEii
000000000008fabc	b	0x8fb0c
000000000008fac0	add	x0, sp, #0x38
000000000008fac4	bl	__ZN8csRandomclEv
000000000008fac8	mov	x24, x0
000000000008facc	bfi	w25, w0, #1, #31
000000000008fad0	stp	w25, w27, [sp, #0x28]
000000000008fad4	mov	x26, x0
000000000008fad8	b	0x8fbc8
000000000008fadc	ldr	w8, [sp, #0x14]
000000000008fae0	cmp	w8, #0x1
000000000008fae4	b.lt	0x8fe24
000000000008fae8	add	x0, sp, #0x48
000000000008faec	mov	x1, x21
000000000008faf0	ldr	w2, [sp, #0xc]
000000000008faf4	bl	__ZN8csRandomclEii
000000000008faf8	mov	x24, x0
000000000008fafc	add	w1, w0, #0x1
000000000008fb00	add	x0, sp, #0x48
000000000008fb04	mov	x2, x22
000000000008fb08	bl	__ZN8csRandomclEii
000000000008fb0c	mov	x26, x0
000000000008fb10	bfi	w25, w24, #1, #31
000000000008fb14	bfi	w27, w0, #1, #31
000000000008fb18	stp	w25, w27, [sp, #0x28]
000000000008fb1c	b	0x8fbc8
000000000008fb20	mov	w24, #0x0
000000000008fb24	mov	w26, #0x0
000000000008fb28	b	0x8fbc8
000000000008fb2c	add	x0, sp, #0x30
000000000008fb30	add	x3, sp, #0x58
000000000008fb34	mov	w1, #-0x1
000000000008fb38	mov	w2, #0x0
000000000008fb3c	bl	__ZNK9csFlexSet12NextMem_PrivEiiRi
000000000008fb40	cmn	w0, #0x1
; ... (truncated 261 instructions)
```

### `csFlexSet::operator-=(csFlexSet const&)`

- **符号原名**：`__ZN9csFlexSetmIERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：444 行

```asm
000000000008c028	sub	sp, sp, #0xe0
000000000008c02c	stp	x28, x27, [sp, #0x80]
000000000008c030	stp	x26, x25, [sp, #0x90]
000000000008c034	stp	x24, x23, [sp, #0xa0]
000000000008c038	stp	x22, x21, [sp, #0xb0]
000000000008c03c	stp	x20, x19, [sp, #0xc0]
000000000008c040	stp	x29, x30, [sp, #0xd0]
000000000008c044	add	x29, sp, #0xd0
000000000008c048	ldr	x8, [x0]
000000000008c04c	cbz	x8, 0x8c6c0
000000000008c050	mov	x21, x1
000000000008c054	mov	x19, x0
000000000008c058	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008c05c	cbz	w0, 0x8c6c0
000000000008c060	ldr	x8, [x21]
000000000008c064	cbz	x8, 0x8c6c0
000000000008c068	mov	x0, x21
000000000008c06c	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008c070	cbz	w0, 0x8c6c0
000000000008c074	mov	x0, x19
000000000008c078	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008c07c	mov	x20, x0
000000000008c080	mov	x0, x21
000000000008c084	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008c088	ldp	w8, w9, [x19]
000000000008c08c	lsr	x10, x8, #1
000000000008c090	cmp	x9, #0x0
000000000008c094	and	w11, w9, #0x1
000000000008c098	bfi	w11, w8, #1, #1
000000000008c09c	ccmp	w11, #0x2, #0x0, ne
000000000008c0a0	lsr	x8, x9, #1
000000000008c0a4	bfi	x8, x10, #31, #31
000000000008c0a8	add	x8, x8, #0x8
000000000008c0ac	str	x19, [sp, #0x8]
000000000008c0b0	csel	x8, x8, x19, eq
000000000008c0b4	ldp	w9, w10, [x21]
000000000008c0b8	lsr	x11, x9, #1
000000000008c0bc	and	w12, w10, #0x1
000000000008c0c0	bfi	w12, w9, #1, #1
000000000008c0c4	lsr	x9, x10, #1
000000000008c0c8	bfi	x9, x11, #31, #31
000000000008c0cc	cmp	x10, #0x0
000000000008c0d0	ccmp	w12, #0x2, #0x0, ne
000000000008c0d4	add	x9, x9, #0x8
000000000008c0d8	csel	x9, x9, x21, eq
000000000008c0dc	sub	x23, x8, #0x8
000000000008c0e0	sub	x8, x9, #0x8
000000000008c0e4	str	x8, [sp, #0x18]
000000000008c0e8	add	w8, w0, w0, lsl #2
000000000008c0ec	lsl	w9, w8, #1
000000000008c0f0	add	w8, w20, w20, lsl #2
000000000008c0f4	lsl	w8, w8, #1
000000000008c0f8	stp	w9, w8, [sp, #0x10]
000000000008c0fc	str	w0, [sp, #0x24]
000000000008c100	add	w1, w0, w20
000000000008c104	add	x0, sp, #0x30
000000000008c108	bl	__ZN15UnitAccumulatorC2Ei
000000000008c10c	mov	x8, #0x3fffffffffffffff
000000000008c110	str	x8, [sp, #0x28]
000000000008c114	mov	w25, #-0x1
000000000008c118	mov	w19, #0x1
000000000008c11c	mov	w28, #0x1
000000000008c120	mov	w24, #-0x1
000000000008c124	tbz	w28, #0x0, 0x8c13c
000000000008c128	add	w24, w24, #0x1
000000000008c12c	cmp	w24, w20
000000000008c130	b.eq	0x8c6ac
000000000008c134	ldr	x8, [x23, #0x8]!
000000000008c138	stur	x8, [x29, #-0x60]
000000000008c13c	sub	x0, x29, #0x60
000000000008c140	add	x1, sp, #0x64
000000000008c144	add	x2, sp, #0x60
000000000008c148	mov	w3, #0x1
000000000008c14c	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008c150	tbz	w19, #0x0, 0x8c190
000000000008c154	ldr	x8, [sp, #0x28]
000000000008c158	mov	x9, #0x3fffffffffffffff
000000000008c15c	cmp	x8, x9
000000000008c160	b.ne	0x8c188
000000000008c164	add	w25, w25, #0x1
000000000008c168	ldr	w8, [sp, #0x24]
000000000008c16c	cmp	w25, w8
000000000008c170	b.eq	0x8c674
000000000008c174	ldr	x9, [sp, #0x18]
000000000008c178	ldr	x8, [x9, #0x8]!
000000000008c17c	str	x9, [sp, #0x18]
000000000008c180	str	x8, [sp, #0x68]
000000000008c184	b	0x8c190
000000000008c188	str	x8, [sp, #0x68]
000000000008c18c	str	x9, [sp, #0x28]
000000000008c190	add	x0, sp, #0x68
000000000008c194	add	x1, sp, #0x5c
000000000008c198	add	x2, sp, #0x58
000000000008c19c	mov	w3, #0x1
000000000008c1a0	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008c1a4	ldr	w26, [sp, #0x64]
000000000008c1a8	ldr	w8, [sp, #0x58]
000000000008c1ac	cmp	w26, w8
000000000008c1b0	b.le	0x8c244
000000000008c1b4	mov	x11, #0x3fffffffffffffff
000000000008c1b8	mov	w28, #0x0
000000000008c1bc	mov	w19, #0x1
000000000008c1c0	ldr	w9, [sp, #0x24]
000000000008c1c4	ldr	w10, [sp, #0x14]
000000000008c1c8	cmp	w9, w10
000000000008c1cc	b.le	0x8c124
000000000008c1d0	add	w8, w8, #0xc8
000000000008c1d4	cmp	w26, w8
000000000008c1d8	b.le	0x8c124
000000000008c1dc	ldr	x8, [sp, #0x28]
000000000008c1e0	cmp	x8, x11
000000000008c1e4	b.ne	0x8c124
000000000008c1e8	sub	x2, x29, #0x58
000000000008c1ec	mov	x0, x21
000000000008c1f0	mov	x1, x26
000000000008c1f4	mov	w3, #0x0
000000000008c1f8	mov	x4, x25
000000000008c1fc	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008c200	mov	w28, #0x0
000000000008c204	ldursw	x8, [x29, #-0x58]
000000000008c208	sub	x25, x8, #0x1
000000000008c20c	ldp	w8, w9, [x21]
000000000008c210	and	w10, w9, #0x1
000000000008c214	bfi	w10, w8, #1, #1
000000000008c218	lsr	x8, x8, #1
000000000008c21c	cmp	x9, #0x0
000000000008c220	ccmp	w10, #0x2, #0x0, ne
000000000008c224	lsr	x9, x9, #1
000000000008c228	bfi	x9, x8, #31, #31
000000000008c22c	add	x8, x9, x25, lsl #3
000000000008c230	add	x8, x8, #0x8
000000000008c234	csel	x8, x8, x21, eq
000000000008c238	str	x8, [sp, #0x18]
000000000008c23c	mov	w19, #0x1
000000000008c240	b	0x8c124
000000000008c244	ldp	w27, w22, [sp, #0x5c]
000000000008c248	cmp	w27, w22
000000000008c24c	b.le	0x8c2c8
000000000008c250	add	x0, sp, #0x30
000000000008c254	sub	x1, x29, #0x60
000000000008c258	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008c25c	mov	w19, #0x0
000000000008c260	mov	w28, #0x1
000000000008c264	ldr	w8, [sp, #0x10]
000000000008c268	cmp	w20, w8
000000000008c26c	b.le	0x8c124
000000000008c270	add	w8, w22, #0xc8
000000000008c274	cmp	w27, w8
000000000008c278	b.le	0x8c124
000000000008c27c	sub	x2, x29, #0x58
000000000008c280	ldr	x0, [sp, #0x8]
000000000008c284	mov	x1, x27
000000000008c288	mov	w3, #0x0
000000000008c28c	mov	x4, x24
000000000008c290	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008c294	ldur	w19, [x29, #-0x58]
000000000008c298	add	w8, w24, #0x1
000000000008c29c	cmp	w19, w8
000000000008c2a0	csinc	w8, w19, w24, gt
000000000008c2a4	sub	w22, w8, #0x1
000000000008c2a8	add	w24, w24, #0x1
000000000008c2ac	cmp	w24, w19
000000000008c2b0	b.ge	0x8c3bc
000000000008c2b4	add	x23, x23, #0x8
000000000008c2b8	add	x0, sp, #0x30
000000000008c2bc	mov	x1, x23
000000000008c2c0	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008c2c4	b	0x8c2a8
000000000008c2c8	add	x0, sp, #0x68
000000000008c2cc	add	x1, sp, #0x68
000000000008c2d0	add	x2, sp, #0x28
000000000008c2d4	add	x4, sp, #0x58
000000000008c2d8	mov	x3, x27
000000000008c2dc	bl	__ZN9csFlexSet8FlexUnit23SimplifyUnitBySplittingERS0_S1_iRi
000000000008c2e0	cbz	w0, 0x8c304
000000000008c2e4	mov	w19, #0x0
000000000008c2e8	mov	w28, #0x0
000000000008c2ec	cmp	w27, w26
000000000008c2f0	b.lt	0x8c124
000000000008c2f4	ldr	w8, [sp, #0x58]
000000000008c2f8	mov	x28, x19
000000000008c2fc	cmp	w26, w8
000000000008c300	b.gt	0x8c124
000000000008c304	mov	w19, #0x0
000000000008c308	mov	w28, #0x0
000000000008c30c	ldp	w8, w9, [x29, #-0x60]
000000000008c310	and	w10, w9, #0x1
000000000008c314	mov	x11, x10
000000000008c318	bfi	w11, w8, #1, #1
000000000008c31c	cmp	w9, #0x0
000000000008c320	mov	w12, #0x4
000000000008c324	mov	w13, #0x2
000000000008c328	csel	w12, w13, w12, eq
000000000008c32c	cmp	w11, #0x2
000000000008c330	csel	w11, w12, w11, eq
000000000008c334	cmp	w11, #0x3
000000000008c338	b.hi	0x8c124
000000000008c33c	adrp	x14, 2253 ; 0x959000
000000000008c340	add	x14, x14, #0x4dc
000000000008c344	adr	x12, #16
000000000008c348	ldrb	w13, [x14, x11]
000000000008c34c	add	x12, x12, x13, lsl #2
000000000008c350	br	x12
000000000008c354	ldp	w10, w11, [sp, #0x68]
000000000008c358	and	w12, w11, #0x1
000000000008c35c	bfi	w12, w10, #1, #1
000000000008c360	cmp	w11, #0x0
000000000008c364	mov	w10, #0x4
000000000008c368	mov	w11, #0x2
000000000008c36c	csel	w10, w11, w10, eq
000000000008c370	cmp	w12, #0x2
000000000008c374	csel	w10, w10, w12, eq
000000000008c378	cmp	w10, #0x1
000000000008c37c	b.eq	0x8c4f0
000000000008c380	mov	w19, #0x0
000000000008c384	mov	w28, #0x0
000000000008c388	cmp	w10, #0x2
000000000008c38c	b.ne	0x8c124
000000000008c390	sub	w8, w27, w8, lsr #1
000000000008c394	mov	w19, #0x1
000000000008c398	lsl	w8, w19, w8
000000000008c39c	mvn	w8, w8
000000000008c3a0	mov	w10, #0x1
000000000008c3a4	bfi	w10, w8, #1, #31
000000000008c3a8	and	w8, w10, w9
000000000008c3ac	stur	w8, [x29, #-0x5c]
000000000008c3b0	cmp	w8, #0x2
000000000008c3b4	cset	w28, lo
000000000008c3b8	b	0x8c124
000000000008c3bc	mov	w19, #0x0
000000000008c3c0	mov	w28, #0x1
000000000008c3c4	mov	x24, x22
000000000008c3c8	b	0x8c124
000000000008c3cc	ldp	w9, w11, [sp, #0x68]
000000000008c3d0	and	w12, w11, #0x1
000000000008c3d4	bfi	w12, w9, #1, #1
000000000008c3d8	cmp	w11, #0x0
000000000008c3dc	mov	w9, #0x4
000000000008c3e0	mov	w11, #0x2
000000000008c3e4	csel	w9, w11, w9, eq
000000000008c3e8	cmp	w12, #0x2
000000000008c3ec	csel	w9, w9, w12, eq
000000000008c3f0	cmp	w9, #0x1
000000000008c3f4	b.eq	0x8c538
000000000008c3f8	mov	w19, #0x0
000000000008c3fc	mov	w28, #0x0
000000000008c400	cmp	w9, #0x2
000000000008c404	b.ne	0x8c124
000000000008c408	cmp	w26, w27
000000000008c40c	b.ge	0x8c63c
; ... (truncated 194 instructions)
```

### `csFlexSet::Complement(int)`

- **符号原名**：`__ZN9csFlexSet10ComplementEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：303 行

```asm
000000000008c7fc	sub	sp, sp, #0xa0
000000000008c800	stp	x28, x27, [sp, #0x40]
000000000008c804	stp	x26, x25, [sp, #0x50]
000000000008c808	stp	x24, x23, [sp, #0x60]
000000000008c80c	stp	x22, x21, [sp, #0x70]
000000000008c810	stp	x20, x19, [sp, #0x80]
000000000008c814	stp	x29, x30, [sp, #0x90]
000000000008c818	add	x29, sp, #0x90
000000000008c81c	mov	x21, x1
000000000008c820	mov	x19, x0
000000000008c824	ldr	x8, [x0]
000000000008c828	cbz	x8, 0x8c848
000000000008c82c	mov	x0, x19
000000000008c830	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008c834	cbz	w0, 0x8c848
000000000008c838	cmn	w21, #0x1
000000000008c83c	b.eq	0x8c868
000000000008c840	sub	w20, w21, #0x1
000000000008c844	b	0x8c874
000000000008c848	mov	x0, x19
000000000008c84c	bl	__ZN9csFlexSet10DeallocateEv
000000000008c850	cmp	w21, #0x1
000000000008c854	b.lt	0x8cc68
000000000008c858	lsl	w8, w21, #1
000000000008c85c	sub	w8, w8, #0x1
000000000008c860	stp	wzr, w8, [x19]
000000000008c864	b	0x8cc68
000000000008c868	mov	x0, x19
000000000008c86c	bl	__ZNK9csFlexSet7LastMemEv
000000000008c870	mov	x20, x0
000000000008c874	mov	x0, x19
000000000008c878	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008c87c	cmp	w0, #0x2
000000000008c880	b.lt	0x8c8d8
000000000008c884	ldp	w8, w9, [x19]
000000000008c888	lsr	x10, x8, #1
000000000008c88c	lsr	x8, x9, #1
000000000008c890	bfi	x8, x10, #31, #31
000000000008c894	ldr	x9, [x8]
000000000008c898	cmn	w9, #0x1
000000000008c89c	b.eq	0x8c8d8
000000000008c8a0	str	x9, [sp]
000000000008c8a4	orr	x9, x9, #0xffffffff
000000000008c8a8	str	x9, [x8]
000000000008c8ac	tbnz	w21, #0x1f, 0x8c8ec
000000000008c8b0	mov	x0, x19
000000000008c8b4	bl	__ZNK9csFlexSet4sizeEv
000000000008c8b8	sub	w8, w21, w0
000000000008c8bc	mov	w9, #0x6667
000000000008c8c0	movk	w9, #0x6666, lsl #16
000000000008c8c4	smull	x8, w8, w9
000000000008c8c8	lsr	x9, x8, #63
000000000008c8cc	asr	x8, x8, #33
000000000008c8d0	add	w1, w8, w9
000000000008c8d4	b	0x8c8f0
000000000008c8d8	str	wzr, [sp, #0xc]
000000000008c8dc	mov	w1, #0xa
000000000008c8e0	mov	w8, #-0x1
000000000008c8e4	str	x8, [sp]
000000000008c8e8	b	0x8c8f8
000000000008c8ec	mov	w1, #0xa
000000000008c8f0	mov	w8, #0x1
000000000008c8f4	str	w8, [sp, #0xc]
000000000008c8f8	add	x0, sp, #0x10
000000000008c8fc	bl	__ZN15UnitAccumulatorC2Ei
000000000008c900	mov	x24, #0x0
000000000008c904	mov	w25, #0x4
000000000008c908	mov	w26, #0x2
000000000008c90c	mov	w22, #-0x1
000000000008c910	adrp	x28, 2253 ; 0x959000
000000000008c914	add	x28, x28, #0x4e0
000000000008c918	mov	x0, x19
000000000008c91c	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008c920	cmp	x24, w0, sxtw
000000000008c924	b.ge	0x8cbf0
000000000008c928	ldp	w8, w9, [x19]
000000000008c92c	lsr	x10, x8, #1
000000000008c930	cmp	x9, #0x0
000000000008c934	and	w11, w9, #0x1
000000000008c938	bfi	w11, w8, #1, #1
000000000008c93c	ccmp	w11, #0x2, #0x0, ne
000000000008c940	lsr	x8, x9, #1
000000000008c944	bfi	x8, x10, #31, #31
000000000008c948	add	x8, x8, x24, lsl #3
000000000008c94c	add	x8, x8, #0x8
000000000008c950	csel	x21, x8, x19, eq
000000000008c954	ldp	w8, w9, [x21]
000000000008c958	and	w10, w9, #0x1
000000000008c95c	bfi	w10, w8, #1, #1
000000000008c960	cmp	w9, #0x0
000000000008c964	csel	w11, w26, w25, eq
000000000008c968	cmp	w10, #0x2
000000000008c96c	csel	w10, w11, w10, eq
000000000008c970	cmp	w10, #0x3
000000000008c974	b.hi	0x8c998
000000000008c978	adr	x11, #16
000000000008c97c	ldrb	w12, [x28, x10]
000000000008c980	add	x11, x11, x12, lsl #2
000000000008c984	br	x11
000000000008c988	cmp	w9, #0x2
000000000008c98c	b.hs	0x8ca24
000000000008c990	mov	w23, #-0x1
000000000008c994	b	0x8ca44
000000000008c998	mov	x27, x22
000000000008c99c	b	0x8cbc4
000000000008c9a0	add	w1, w22, #0x1
000000000008c9a4	cmp	w1, w8, lsr #1
000000000008c9a8	b.ge	0x8cacc
000000000008c9ac	lsr	w9, w8, #1
000000000008c9b0	sub	w9, w9, #0x2
000000000008c9b4	cmp	w22, w9
000000000008c9b8	b.ne	0x8cab0
000000000008c9bc	add	x0, sp, #0x10
000000000008c9c0	mov	x2, #0x0
000000000008c9c4	bl	__ZN15UnitAccumulator10AddSingletEiPKN9csFlexSet8FlexUnitE
000000000008c9c8	b	0x8cacc
000000000008c9cc	lsr	w27, w8, #1
000000000008c9d0	add	w1, w22, #0x1
000000000008c9d4	cmp	w1, w8, lsr #1
000000000008c9d8	b.ge	0x8cbc4
000000000008c9dc	sub	w9, w27, #0x2
000000000008c9e0	cmp	w22, w9
000000000008c9e4	b.ne	0x8cad8
000000000008c9e8	add	x0, sp, #0x10
000000000008c9ec	mov	x2, #0x0
000000000008c9f0	bl	__ZN15UnitAccumulator10AddSingletEiPKN9csFlexSet8FlexUnitE
000000000008c9f4	b	0x8cbc4
000000000008c9f8	lsr	w23, w8, #1
000000000008c9fc	add	w1, w22, #0x1
000000000008ca00	cmp	w1, w8, lsr #1
000000000008ca04	b.ge	0x8cb14
000000000008ca08	sub	w9, w23, #0x2
000000000008ca0c	cmp	w22, w9
000000000008ca10	b.ne	0x8caf8
000000000008ca14	add	x0, sp, #0x10
000000000008ca18	mov	x2, #0x0
000000000008ca1c	bl	__ZN15UnitAccumulator10AddSingletEiPKN9csFlexSet8FlexUnitE
000000000008ca20	b	0x8cb14
000000000008ca24	mov	w10, #0x0
000000000008ca28	tbnz	w9, #0x1, 0x8ca40
000000000008ca2c	mov	x11, x9
000000000008ca30	mov	x12, x11
000000000008ca34	lsr	w11, w11, #1
000000000008ca38	add	w10, w10, #0x1
000000000008ca3c	tbz	w12, #0x2, 0x8ca30
000000000008ca40	add	w23, w10, w8, lsr #1
000000000008ca44	lsr	w9, w9, #1
000000000008ca48	cbz	w9, 0x8ca5c
000000000008ca4c	cmp	w9, #0x1
000000000008ca50	b.ne	0x8ca68
000000000008ca54	mov	w10, #0x0
000000000008ca58	b	0x8ca80
000000000008ca5c	lsr	w28, w8, #1
000000000008ca60	mov	w27, #-0x1
000000000008ca64	b	0x8ca88
000000000008ca68	mov	w10, #0x0
000000000008ca6c	lsr	w11, w9, #1
000000000008ca70	add	w10, w10, #0x1
000000000008ca74	cmp	w9, #0x3
000000000008ca78	mov	x9, x11
000000000008ca7c	b.hi	0x8ca6c
000000000008ca80	lsr	w28, w8, #1
000000000008ca84	add	w27, w10, w8, lsr #1
000000000008ca88	add	w1, w22, #0x1
000000000008ca8c	cmp	w1, w23
000000000008ca90	b.ge	0x8cb60
000000000008ca94	sub	w8, w23, #0x2
000000000008ca98	cmp	w22, w8
000000000008ca9c	b.ne	0x8cb44
000000000008caa0	add	x0, sp, #0x10
000000000008caa4	mov	x2, #0x0
000000000008caa8	bl	__ZN15UnitAccumulator10AddSingletEiPKN9csFlexSet8FlexUnitE
000000000008caac	b	0x8cb60
000000000008cab0	lsl	w9, w1, #1
000000000008cab4	and	w8, w8, #0xfffffffe
000000000008cab8	sub	w8, w8, #0x1
000000000008cabc	stp	w9, w8, [sp, #0x38]
000000000008cac0	add	x0, sp, #0x10
000000000008cac4	add	x1, sp, #0x38
000000000008cac8	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008cacc	ldr	w8, [x21, #0x4]
000000000008cad0	lsr	w27, w8, #1
000000000008cad4	b	0x8cbc4
000000000008cad8	lsl	w9, w1, #1
000000000008cadc	and	w8, w8, #0xfffffffe
000000000008cae0	sub	w8, w8, #0x1
000000000008cae4	stp	w9, w8, [sp, #0x38]
000000000008cae8	add	x0, sp, #0x10
000000000008caec	add	x1, sp, #0x38
000000000008caf0	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008caf4	b	0x8cbc4
000000000008caf8	lsl	w9, w1, #1
000000000008cafc	and	w8, w8, #0xfffffffe
000000000008cb00	sub	w8, w8, #0x1
000000000008cb04	stp	w9, w8, [sp, #0x38]
000000000008cb08	add	x0, sp, #0x10
000000000008cb0c	add	x1, sp, #0x38
000000000008cb10	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008cb14	ldr	w8, [x21, #0x4]
000000000008cb18	lsr	w27, w8, #1
000000000008cb1c	add	w1, w23, #0x1
000000000008cb20	cmp	w1, w8, lsr #1
000000000008cb24	b.hs	0x8cbc4
000000000008cb28	sub	w9, w27, #0x2
000000000008cb2c	cmp	w23, w9
000000000008cb30	b.ne	0x8cbd0
000000000008cb34	add	x0, sp, #0x10
000000000008cb38	mov	x2, #0x0
000000000008cb3c	bl	__ZN15UnitAccumulator10AddSingletEiPKN9csFlexSet8FlexUnitE
000000000008cb40	b	0x8cbc4
000000000008cb44	lsl	w8, w1, #1
000000000008cb48	lsl	w9, w23, #1
000000000008cb4c	sub	w9, w9, #0x1
000000000008cb50	stp	w8, w9, [sp, #0x38]
000000000008cb54	add	x0, sp, #0x10
000000000008cb58	add	x1, sp, #0x38
000000000008cb5c	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008cb60	sub	w8, w23, w28
000000000008cb64	sub	w9, w27, w28
000000000008cb68	ldr	w10, [x21, #0x4]
000000000008cb6c	mov	w12, #-0x1
000000000008cb70	lsl	w11, w12, w8
000000000008cb74	cmp	w8, #0x20
000000000008cb78	mov	w8, #0x7fffffff
000000000008cb7c	csinv	w8, w8, w11, eq
000000000008cb80	orr	w8, w8, w10, lsr #1
000000000008cb84	lsl	w10, w12, w9
000000000008cb88	cmp	w9, #0x20
000000000008cb8c	csinv	w9, w12, w10, eq
000000000008cb90	bic	w8, w9, w8
000000000008cb94	ldr	x9, [x21]
000000000008cb98	str	x9, [sp, #0x38]
000000000008cb9c	lsr	x9, x9, #32
000000000008cba0	bfi	w9, w8, #1, #31
000000000008cba4	str	w9, [sp, #0x3c]
000000000008cba8	cmp	w9, #0x2
000000000008cbac	b.lo	0x8cbbc
000000000008cbb0	add	x0, sp, #0x10
000000000008cbb4	add	x1, sp, #0x38
000000000008cbb8	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008cbbc	adrp	x28, 2253 ; 0x959000
000000000008cbc0	add	x28, x28, #0x4e0
000000000008cbc4	add	x24, x24, #0x1
000000000008cbc8	mov	x22, x27
000000000008cbcc	b	0x8c918
000000000008cbd0	lsl	w9, w1, #1
000000000008cbd4	and	w8, w8, #0xfffffffe
000000000008cbd8	sub	w8, w8, #0x1
000000000008cbdc	stp	w9, w8, [sp, #0x38]
000000000008cbe0	add	x0, sp, #0x10
; ... (truncated 53 instructions)
```

### `csFlexSet::Test(csSetTesterProblemPacket&, int, csRandom*)`

- **符号原名**：`__ZN9csFlexSet4TestER24csSetTesterProblemPacketiP8csRandom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：276 行

```asm
00000000000902a8	sub	sp, sp, #0xf0
00000000000902ac	stp	x28, x27, [sp, #0x90]
00000000000902b0	stp	x26, x25, [sp, #0xa0]
00000000000902b4	stp	x24, x23, [sp, #0xb0]
00000000000902b8	stp	x22, x21, [sp, #0xc0]
00000000000902bc	stp	x20, x19, [sp, #0xd0]
00000000000902c0	stp	x29, x30, [sp, #0xe0]
00000000000902c4	add	x29, sp, #0xe0
00000000000902c8	str	x2, [sp]
00000000000902cc	mov	x20, x0
00000000000902d0	str	w1, [sp, #0xc]
00000000000902d4	cmn	w1, #0x1dc
00000000000902d8	b.ne	0x902f0
00000000000902dc	str	xzr, [sp, #0x30]
00000000000902e0	add	x0, sp, #0x30
00000000000902e4	bl	__ZNK9csFlexSet4DumpEv
00000000000902e8	add	x0, sp, #0x30
00000000000902ec	bl	__ZN9csFlexSet10DeallocateEv
00000000000902f0	add	x0, x20, #0x8
00000000000902f4	adrp	x1, 2183 ; 0x917000
00000000000902f8	add	x1, x1, #0x811 ; literal pool for: "csFlexSet"
00000000000902fc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000090300	sub	x8, x29, #0x54
0000000000090304	tst	x8, #0xc000000000000000
0000000000090308	b.eq	0x90340
000000000009030c	adrp	x1, 2183 ; 0x917000
0000000000090310	add	x1, x1, #0x81b ; literal pool for: "ptr"
0000000000090314	add	x0, sp, #0x30
0000000000090318	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009031c	add	x0, x20, #0x20
0000000000090320	add	x1, sp, #0x30
0000000000090324	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000090328	ldrsb	w8, [sp, #0x47]
000000000009032c	tbz	w8, #0x1f, 0x90338
0000000000090330	ldr	x0, [sp, #0x30]
0000000000090334	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000090338	mov	w8, #0x0
000000000009033c	b	0x905b4
0000000000090340	ldr	w8, [sp, #0xc]
0000000000090344	cmp	w8, #0x1
0000000000090348	b.lt	0x905ac
000000000009034c	mov	w19, #0x0
0000000000090350	add	x8, sp, #0x30
0000000000090354	add	x26, x8, #0x48
0000000000090358	add	x23, x8, #0x50
000000000009035c	add	x24, x20, #0x20
0000000000090360	mov	w27, #0x1
0000000000090364	add	x0, sp, #0x30
0000000000090368	mov	w1, #0x0
000000000009036c	mov	w2, #0x1
0000000000090370	mov	w3, #0x0
0000000000090374	mov	w4, #0x7530
0000000000090378	mov	x28, x20
000000000009037c	mov	x5, x20
0000000000090380	ldr	x6, [sp]
0000000000090384	bl	__ZN11csSetTesterI9csFlexSetEC2EbbiiR24csSetTesterProblemPacketP8csRandom
0000000000090388	add	x0, sp, #0x30
000000000009038c	bl	__ZN11csSetTesterI9csFlexSetE14MakeNextWindowEv
0000000000090390	mov	x25, x0
0000000000090394	cbz	w0, 0x9057c
0000000000090398	str	xzr, [sp, #0x28]
000000000009039c	add	x0, sp, #0x28
00000000000903a0	mov	x1, x26
00000000000903a4	bl	__ZN9csFlexSet11CopyToEmptyERKS_
00000000000903a8	add	x0, sp, #0x28
00000000000903ac	mov	w1, #0x0
00000000000903b0	bl	__ZNK9csFlexSet7CompactEb
00000000000903b4	add	x0, sp, #0x28
00000000000903b8	mov	x1, x26
00000000000903bc	bl	__ZNK9csFlexSeteqERKS_
00000000000903c0	mov	x20, x0
00000000000903c4	tbnz	w0, #0x0, 0x903f4
00000000000903c8	add	x0, sp, #0x10
00000000000903cc	adrp	x1, 2183 ; 0x917000
00000000000903d0	add	x1, x1, #0x81f ; literal pool for: "Compact"
00000000000903d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000903d8	add	x1, sp, #0x10
00000000000903dc	mov	x0, x24
00000000000903e0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000903e4	ldrsb	w8, [sp, #0x27]
00000000000903e8	tbz	w8, #0x1f, 0x903f4
00000000000903ec	ldr	x0, [sp, #0x10]
00000000000903f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000903f4	add	x0, sp, #0x28
00000000000903f8	bl	__ZN9csFlexSet10DeallocateEv
00000000000903fc	cbz	w20, 0x9057c
0000000000090400	str	xzr, [sp, #0x28]
0000000000090404	add	x0, sp, #0x28
0000000000090408	mov	x1, x26
000000000009040c	bl	__ZN9csFlexSet11CopyToEmptyERKS_
0000000000090410	add	x0, sp, #0x28
0000000000090414	mov	w1, #0x1
0000000000090418	bl	__ZNK9csFlexSet7CompactEb
000000000009041c	add	x0, sp, #0x30
0000000000090420	add	x2, sp, #0x28
0000000000090424	mov	x1, x26
0000000000090428	mov	w3, #0x3e8
000000000009042c	bl	__ZN11csSetTesterI9csFlexSetE25CompareTwoSetsByIterationERKS0_S3_i
0000000000090430	tbz	w0, #0x0, 0x9044c
0000000000090434	add	x1, sp, #0x28
0000000000090438	mov	x0, x26
000000000009043c	bl	__ZNK9csFlexSeteqERKS_
0000000000090440	tbz	w0, #0x0, 0x9046c
0000000000090444	mov	w20, #0x1
0000000000090448	b	0x9049c
000000000009044c	add	x0, sp, #0x10
0000000000090450	adrp	x1, 2183 ; 0x917000
0000000000090454	add	x1, x1, #0x827 ; literal pool for: "Norm"
0000000000090458	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009045c	add	x1, sp, #0x10
0000000000090460	mov	x0, x24
0000000000090464	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000090468	b	0x90488
000000000009046c	add	x0, sp, #0x10
0000000000090470	adrp	x1, 2183 ; 0x917000
0000000000090474	add	x1, x1, #0x82c ; literal pool for: "Op=="
0000000000090478	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009047c	add	x1, sp, #0x10
0000000000090480	mov	x0, x24
0000000000090484	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000090488	ldrsb	w8, [sp, #0x27]
000000000009048c	tbz	w8, #0x1f, 0x90498
0000000000090490	ldr	x0, [sp, #0x10]
0000000000090494	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000090498	mov	w20, #0x0
000000000009049c	add	x0, sp, #0x28
00000000000904a0	bl	__ZN9csFlexSet10DeallocateEv
00000000000904a4	cbz	w20, 0x9057c
00000000000904a8	mov	x0, x26
00000000000904ac	bl	__ZNK9csFlexSet8FirstMemEv
00000000000904b0	mov	x21, x0
00000000000904b4	mov	x0, x23
00000000000904b8	bl	__ZNK9csFlexSet7LastMemEv
00000000000904bc	mov	x20, x23
00000000000904c0	mov	x22, x26
00000000000904c4	cmp	w21, w0
00000000000904c8	b.gt	0x904f0
00000000000904cc	mov	x0, x23
00000000000904d0	bl	__ZNK9csFlexSet8FirstMemEv
00000000000904d4	mov	x21, x0
00000000000904d8	mov	x0, x26
00000000000904dc	bl	__ZNK9csFlexSet7LastMemEv
00000000000904e0	mov	x20, x26
00000000000904e4	mov	x22, x23
00000000000904e8	cmp	w21, w0
00000000000904ec	b.le	0x90570
00000000000904f0	str	xzr, [sp, #0x28]
00000000000904f4	add	x0, sp, #0x28
00000000000904f8	mov	x1, x20
00000000000904fc	bl	__ZN9csFlexSet11CopyToEmptyERKS_
0000000000090500	add	x0, sp, #0x28
0000000000090504	mov	x1, x22
0000000000090508	bl	__ZN9csFlexSet9AppendSetERKS_
000000000009050c	add	x8, sp, #0x10
0000000000090510	mov	x0, x20
0000000000090514	mov	x1, x22
0000000000090518	bl	__ZNK9csFlexSetorERKS_
000000000009051c	add	x0, sp, #0x28
0000000000090520	add	x1, sp, #0x10
0000000000090524	bl	__ZNK9csFlexSeteqERKS_
0000000000090528	mov	x20, x0
000000000009052c	add	x0, sp, #0x10
0000000000090530	bl	__ZN9csFlexSet10DeallocateEv
0000000000090534	tbnz	w20, #0x0, 0x90564
0000000000090538	add	x0, sp, #0x10
000000000009053c	adrp	x1, 2183 ; 0x917000
0000000000090540	add	x1, x1, #0x831 ; literal pool for: "AppendSet"
0000000000090544	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090548	add	x1, sp, #0x10
000000000009054c	mov	x0, x24
0000000000090550	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000090554	ldrsb	w8, [sp, #0x27]
0000000000090558	tbz	w8, #0x1f, 0x90564
000000000009055c	ldr	x0, [sp, #0x10]
0000000000090560	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000090564	add	x0, sp, #0x28
0000000000090568	bl	__ZN9csFlexSet10DeallocateEv
000000000009056c	tbz	w20, #0x0, 0x9057c
0000000000090570	add	x0, sp, #0x30
0000000000090574	bl	__ZN11csSetTesterI9csFlexSetE16RunTestsOnWindowEv
0000000000090578	tbnz	w0, #0x0, 0x90388
000000000009057c	mov	x0, x23
0000000000090580	bl	__ZN9csFlexSet10DeallocateEv
0000000000090584	mov	x0, x26
0000000000090588	bl	__ZN9csFlexSet10DeallocateEv
000000000009058c	tbnz	w25, #0x0, 0x905b0
0000000000090590	mov	x20, x28
0000000000090594	add	w19, w19, #0x1
0000000000090598	ldr	w8, [sp, #0xc]
000000000009059c	cmp	w19, w8
00000000000905a0	cset	w27, lt
00000000000905a4	b.ne	0x90364
00000000000905a8	b	0x905b0
00000000000905ac	mov	w27, #0x0
00000000000905b0	eor	w8, w27, #0x1
00000000000905b4	and	w0, w8, #0x1
00000000000905b8	ldp	x29, x30, [sp, #0xe0]
00000000000905bc	ldp	x20, x19, [sp, #0xd0]
00000000000905c0	ldp	x22, x21, [sp, #0xc0]
00000000000905c4	ldp	x24, x23, [sp, #0xb0]
00000000000905c8	ldp	x26, x25, [sp, #0xa0]
00000000000905cc	ldp	x28, x27, [sp, #0x90]
00000000000905d0	add	sp, sp, #0xf0
00000000000905d4	ret
00000000000905d8	bl	___clang_call_terminate
00000000000905dc	mov	x19, x0
00000000000905e0	add	x0, sp, #0x30
00000000000905e4	bl	__ZN9csFlexSet10DeallocateEv
00000000000905e8	b	0x906f0
00000000000905ec	bl	___clang_call_terminate
00000000000905f0	mov	x19, x0
00000000000905f4	ldrsb	w8, [sp, #0x47]
00000000000905f8	tbz	w8, #0x1f, 0x906f0
00000000000905fc	ldr	x0, [sp, #0x30]
0000000000090600	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000090604	b	0x906f0
0000000000090608	bl	___clang_call_terminate
000000000009060c	bl	___clang_call_terminate
0000000000090610	b	0x90634
0000000000090614	b	0x906d0
0000000000090618	mov	x19, x0
000000000009061c	ldrsb	w8, [sp, #0x27]
0000000000090620	tbz	w8, #0x1f, 0x90690
0000000000090624	ldr	x0, [sp, #0x10]
0000000000090628	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009062c	b	0x90690
0000000000090630	b	0x9068c
0000000000090634	mov	x19, x0
0000000000090638	ldrsb	w8, [sp, #0x27]
000000000009063c	tbz	w8, #0x1f, 0x906d4
0000000000090640	ldr	x0, [sp, #0x10]
0000000000090644	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000090648	b	0x906d4
000000000009064c	b	0x906d0
0000000000090650	mov	x19, x0
0000000000090654	ldrsb	w8, [sp, #0x27]
0000000000090658	tbz	w8, #0x1f, 0x906c0
000000000009065c	ldr	x0, [sp, #0x10]
0000000000090660	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000090664	b	0x906c0
0000000000090668	b	0x906bc
000000000009066c	bl	___clang_call_terminate
0000000000090670	bl	___clang_call_terminate
0000000000090674	mov	x19, x0
0000000000090678	add	x0, sp, #0x10
000000000009067c	bl	__ZN9csFlexSet10DeallocateEv
0000000000090680	b	0x90690
0000000000090684	bl	___clang_call_terminate
0000000000090688	b	0x9068c
000000000009068c	mov	x19, x0
; ... (truncated 26 instructions)
```

### `csFlexSet::On_Priv(int, int)`

- **符号原名**：`__ZN9csFlexSet7On_PrivEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：233 行

```asm
000000000008d9e8	sub	sp, sp, #0x50
000000000008d9ec	stp	x24, x23, [sp, #0x10]
000000000008d9f0	stp	x22, x21, [sp, #0x20]
000000000008d9f4	stp	x20, x19, [sp, #0x30]
000000000008d9f8	stp	x29, x30, [sp, #0x40]
000000000008d9fc	add	x29, sp, #0x40
000000000008da00	cmn	w1, #0x1
000000000008da04	b.eq	0x8dd70
000000000008da08	mov	x20, x1
000000000008da0c	mov	x19, x0
000000000008da10	ldr	x8, [x0]
000000000008da14	cbz	x8, 0x8dae8
000000000008da18	mov	x21, x2
000000000008da1c	mov	x0, x19
000000000008da20	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008da24	cbz	w0, 0x8dae8
000000000008da28	mov	w22, #0x2
000000000008da2c	add	x2, sp, #0x8
000000000008da30	mov	x0, x19
000000000008da34	mov	x1, x20
000000000008da38	mov	w3, #0x2
000000000008da3c	mov	x4, x21
000000000008da40	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008da44	ldr	w23, [sp, #0x8]
000000000008da48	cbz	w0, 0x8dc24
000000000008da4c	sxtw	x8, w23
000000000008da50	ldp	w9, w10, [x19]
000000000008da54	lsr	x11, x9, #1
000000000008da58	cmp	x10, #0x0
000000000008da5c	and	w12, w10, #0x1
000000000008da60	bfi	w12, w9, #1, #1
000000000008da64	ccmp	w12, #0x2, #0x0, ne
000000000008da68	lsr	x9, x10, #1
000000000008da6c	bfi	x9, x11, #31, #31
000000000008da70	add	x8, x9, x8, lsl #3
000000000008da74	add	x8, x8, #0x8
000000000008da78	csel	x21, x8, x19, eq
000000000008da7c	ldp	w9, w8, [x21]
000000000008da80	and	w10, w8, #0x1
000000000008da84	bfi	w10, w9, #1, #1
000000000008da88	mov	w11, #0x4
000000000008da8c	cmp	w8, #0x0
000000000008da90	csel	w11, w22, w11, eq
000000000008da94	cmp	w10, #0x2
000000000008da98	csel	w10, w11, w10, eq
000000000008da9c	cmp	w10, #0x3
000000000008daa0	b.hi	0x8dc24
000000000008daa4	mov	w0, #0x1
000000000008daa8	adrp	x11, 2252 ; 0x959000
000000000008daac	add	x11, x11, #0x4ec
000000000008dab0	adr	x12, #16
000000000008dab4	ldrb	w13, [x11, x10]
000000000008dab8	add	x12, x12, x13, lsl #2
000000000008dabc	br	x12
000000000008dac0	sub	w9, w20, w9, lsr #1
000000000008dac4	lsr	w10, w8, #1
000000000008dac8	lsr	w10, w10, w9
000000000008dacc	tbnz	w10, #0x0, 0x8db2c
000000000008dad0	mov	w0, #0x0
000000000008dad4	mov	w10, #0x2
000000000008dad8	lsl	w9, w10, w9
000000000008dadc	orr	w8, w9, w8
000000000008dae0	str	w8, [x21, #0x4]
000000000008dae4	b	0x8dd74
000000000008dae8	mov	w0, #0x0
000000000008daec	mov	w8, #0x1
000000000008daf0	bfi	w8, w20, #1, #31
000000000008daf4	stp	w8, wzr, [x19]
000000000008daf8	b	0x8dd74
000000000008dafc	lsr	w8, w9, #1
000000000008db00	cmp	w8, w20
000000000008db04	b.eq	0x8db2c
000000000008db08	cset	w1, gt
000000000008db0c	mov	x0, x21
000000000008db10	mov	x2, x20
000000000008db14	bl	__ZN9csFlexSet8FlexUnit23ConvertSingletToDoubletENS0_11WhichVal_SDEi
000000000008db18	b	0x8dd70
000000000008db1c	lsr	w8, w8, #1
000000000008db20	cmp	w20, w9, lsr #1
000000000008db24	ccmp	w8, w20, #0x4, ne
000000000008db28	b.ne	0x8db34
000000000008db2c	mov	w0, #0x1
000000000008db30	b	0x8dd74
000000000008db34	mov	x0, x21
000000000008db38	mov	x1, x20
000000000008db3c	bl	__ZN9csFlexSet8FlexUnit40Doublet_ConvertToBitmapIfSupportsElementEi
000000000008db40	tbnz	w0, #0x0, 0x8dd70
000000000008db44	subs	w8, w23, #0x1
000000000008db48	b.lt	0x8dba0
000000000008db4c	ldp	w9, w10, [x19]
000000000008db50	lsr	x11, x9, #1
000000000008db54	cmp	x10, #0x0
000000000008db58	and	w12, w10, #0x1
000000000008db5c	bfi	w12, w9, #1, #1
000000000008db60	ccmp	w12, #0x2, #0x0, ne
000000000008db64	lsr	x9, x10, #1
000000000008db68	bfi	x9, x11, #31, #31
000000000008db6c	add	x8, x9, w8, uxtw #3
000000000008db70	add	x8, x8, #0x8
000000000008db74	csel	x0, x8, x19, eq
000000000008db78	ldr	w8, [x21]
000000000008db7c	lsr	w1, w8, #1
000000000008db80	add	x2, sp, #0xf
000000000008db84	bl	__ZN9csFlexSet8FlexUnit12TryToIncludeEiRb
000000000008db88	cbz	w0, 0x8dba0
000000000008db8c	mov	w0, #0x0
000000000008db90	ldr	w8, [x21]
000000000008db94	bfi	w8, w20, #1, #31
000000000008db98	str	w8, [x21]
000000000008db9c	b	0x8dd74
000000000008dba0	mov	x0, x19
000000000008dba4	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008dba8	sub	w8, w0, #0x1
000000000008dbac	add	w22, w23, #0x1
000000000008dbb0	cmp	w23, w8
000000000008dbb4	b.ge	0x8dc08
000000000008dbb8	ldp	w8, w9, [x19]
000000000008dbbc	lsr	x10, x8, #1
000000000008dbc0	cmp	x9, #0x0
000000000008dbc4	and	w11, w9, #0x1
000000000008dbc8	bfi	w11, w8, #1, #1
000000000008dbcc	ccmp	w11, #0x2, #0x0, ne
000000000008dbd0	lsr	x8, x9, #1
000000000008dbd4	bfi	x8, x10, #31, #31
000000000008dbd8	add	x8, x8, w22, sxtw #3
000000000008dbdc	add	x8, x8, #0x8
000000000008dbe0	csel	x0, x8, x19, eq
000000000008dbe4	ldr	w8, [x21, #0x4]
000000000008dbe8	lsr	w1, w8, #1
000000000008dbec	add	x2, sp, #0xf
000000000008dbf0	bl	__ZN9csFlexSet8FlexUnit12TryToIncludeEiRb
000000000008dbf4	cbz	w0, 0x8dc08
000000000008dbf8	mov	w0, #0x0
000000000008dbfc	ldr	w8, [x21, #0x4]
000000000008dc00	bfi	w8, w20, #1, #31
000000000008dc04	b	0x8dae0
000000000008dc08	ldr	w8, [x21, #0x4]
000000000008dc0c	lsr	w24, w8, #1
000000000008dc10	bfi	w8, w20, #1, #31
000000000008dc14	str	w8, [x21, #0x4]
000000000008dc18	mov	x23, x22
000000000008dc1c	cmp	w24, w20
000000000008dc20	b.ne	0x8dce8
000000000008dc24	subs	w8, w23, #0x1
000000000008dc28	b.lt	0x8dc78
000000000008dc2c	ldp	w9, w10, [x19]
000000000008dc30	lsr	x11, x9, #1
000000000008dc34	cmp	x10, #0x0
000000000008dc38	and	w12, w10, #0x1
000000000008dc3c	bfi	w12, w9, #1, #1
000000000008dc40	ccmp	w12, #0x2, #0x0, ne
000000000008dc44	lsr	x9, x10, #1
000000000008dc48	bfi	x9, x11, #31, #31
000000000008dc4c	add	x8, x9, w8, uxtw #3
000000000008dc50	add	x8, x8, #0x8
000000000008dc54	csel	x0, x8, x19, eq
000000000008dc58	add	x2, sp, #0xf
000000000008dc5c	mov	x1, x20
000000000008dc60	bl	__ZN9csFlexSet8FlexUnit12TryToIncludeEiRb
000000000008dc64	mov	x8, x0
000000000008dc68	ldrb	w9, [sp, #0xf]
000000000008dc6c	cmp	w9, #0x0
000000000008dc70	cset	w0, ne
000000000008dc74	tbnz	w8, #0x0, 0x8dd74
000000000008dc78	mov	x0, x19
000000000008dc7c	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008dc80	cmp	w23, w0
000000000008dc84	b.ge	0x8dce0
000000000008dc88	ldp	w8, w9, [x19]
000000000008dc8c	lsr	x10, x8, #1
000000000008dc90	cmp	x9, #0x0
000000000008dc94	and	w11, w9, #0x1
000000000008dc98	bfi	w11, w8, #1, #1
000000000008dc9c	ccmp	w11, #0x2, #0x0, ne
000000000008dca0	lsr	x8, x9, #1
000000000008dca4	bfi	x8, x10, #31, #31
000000000008dca8	add	x8, x8, w23, sxtw #3
000000000008dcac	add	x8, x8, #0x8
000000000008dcb0	csel	x0, x8, x19, eq
000000000008dcb4	add	x2, sp, #0xf
000000000008dcb8	mov	x1, x20
000000000008dcbc	bl	__ZN9csFlexSet8FlexUnit12TryToIncludeEiRb
000000000008dcc0	mov	x8, x0
000000000008dcc4	ldrb	w9, [sp, #0xf]
000000000008dcc8	cmp	w9, #0x0
000000000008dccc	cset	w0, ne
000000000008dcd0	mov	x22, x23
000000000008dcd4	mov	x24, x20
000000000008dcd8	tbz	w8, #0x0, 0x8dce8
000000000008dcdc	b	0x8dd74
000000000008dce0	mov	x22, x23
000000000008dce4	mov	x24, x20
000000000008dce8	mov	x0, x19
000000000008dcec	mov	x1, x22
000000000008dcf0	bl	__ZN9csFlexSet10InsertUnitEi
000000000008dcf4	ldp	w8, w9, [x19]
000000000008dcf8	lsr	x10, x8, #1
000000000008dcfc	cmp	x9, #0x0
000000000008dd00	and	w11, w9, #0x1
000000000008dd04	bfi	w11, w8, #1, #1
000000000008dd08	ccmp	w11, #0x2, #0x0, ne
000000000008dd0c	lsr	x8, x9, #1
000000000008dd10	bfi	x8, x10, #31, #31
000000000008dd14	add	x8, x8, w22, sxtw #3
000000000008dd18	add	x8, x8, #0x8
000000000008dd1c	csel	x8, x8, x19, eq
000000000008dd20	ldr	w9, [x8, #0x4]
000000000008dd24	and	w9, w9, #0xfffffffe
000000000008dd28	mov	w10, #0x1
000000000008dd2c	bfi	w10, w24, #1, #31
000000000008dd30	stp	w10, w9, [x8]
000000000008dd34	mov	x0, x19
000000000008dd38	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008dd3c	cmp	w0, #0x2
000000000008dd40	b.ne	0x8dd70
000000000008dd44	mov	x0, x19
000000000008dd48	bl	__ZNK9csFlexSet4sizeEv
000000000008dd4c	mov	w0, #0x0
000000000008dd50	ldp	w8, w9, [x19]
000000000008dd54	lsr	x8, x8, #1
000000000008dd58	lsr	x9, x9, #1
000000000008dd5c	bfi	x9, x8, #31, #31
000000000008dd60	ldr	w8, [x9]
000000000008dd64	sub	w8, w8, #0x1
000000000008dd68	str	w8, [x9]
000000000008dd6c	b	0x8dd74
000000000008dd70	mov	w0, #0x0
000000000008dd74	ldp	x29, x30, [sp, #0x40]
000000000008dd78	ldp	x20, x19, [sp, #0x30]
000000000008dd7c	ldp	x22, x21, [sp, #0x20]
000000000008dd80	ldp	x24, x23, [sp, #0x10]
000000000008dd84	add	sp, sp, #0x50
000000000008dd88	ret
```

### `csFlexSet::Dump() const`

- **符号原名**：`__ZNK9csFlexSet4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：190 行

```asm
00000000000898fc	stp	x22, x21, [sp, #-0x30]!
0000000000089900	stp	x20, x19, [sp, #0x10]
0000000000089904	stp	x29, x30, [sp, #0x20]
0000000000089908	add	x29, sp, #0x20
000000000008990c	sub	sp, sp, #0x250
0000000000089910	mov	x19, x0
0000000000089914	adrp	x8, 2331 ; 0x9a4000
0000000000089918	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000008991c	ldr	x8, [x8]
0000000000089920	stur	x8, [x29, #-0x28]
0000000000089924	adrp	x1, 2190 ; 0x917000
0000000000089928	add	x1, x1, #0x6f3 ; literal pool for: "c:\\csFlexSet.txt"
000000000008992c	add	x0, sp, #0x10
0000000000089930	mov	w2, #0x10
0000000000089934	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEC1EPKcj
0000000000089938	adrp	x1, 2190 ; 0x917000
000000000008993c	add	x1, x1, #0x704 ; literal pool for: "IsPointer = "
0000000000089940	add	x0, sp, #0x10
0000000000089944	mov	w2, #0xc
0000000000089948	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000008994c	ldp	w8, w9, [x19]
0000000000089950	lsr	x10, x8, #1
0000000000089954	cmp	x9, #0x0
0000000000089958	cset	w11, ne
000000000008995c	and	w12, w9, #0x1
0000000000089960	bfi	w12, w8, #1, #1
0000000000089964	cmp	w12, #0x2
0000000000089968	cset	w8, eq
000000000008996c	lsr	x9, x9, #1
0000000000089970	bfi	x9, x10, #31, #31
0000000000089974	tst	w8, w11
0000000000089978	csel	x21, x9, xzr, ne
000000000008997c	adrp	x8, 2189 ; 0x916000
0000000000089980	add	x8, x8, #0x4f2 ; literal pool for: "F"
0000000000089984	adrp	x9, 2190 ; 0x917000
0000000000089988	add	x9, x9, #0x78 ; literal pool for: "T"
000000000008998c	csel	x1, x9, x8, ne
0000000000089990	mov	w2, #0x1
0000000000089994	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000089998	mov	x19, x0
000000000008999c	ldr	x8, [x0]
00000000000899a0	ldur	x8, [x8, #-0x18]
00000000000899a4	add	x0, x0, x8
00000000000899a8	add	x8, sp, #0x8
00000000000899ac	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000899b0	adrp	x1, 2331 ; 0x9a4000
00000000000899b4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000899b8	add	x0, sp, #0x8
00000000000899bc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000899c0	ldr	x8, [x0]
00000000000899c4	ldr	x8, [x8, #0x38]
00000000000899c8	mov	w1, #0xa
00000000000899cc	blr	x8
00000000000899d0	mov	x20, x0
00000000000899d4	add	x0, sp, #0x8
00000000000899d8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000899dc	mov	x0, x19
00000000000899e0	mov	x1, x20
00000000000899e4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000000899e8	mov	x0, x19
00000000000899ec	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000000899f0	cbz	x21, 0x89b58
00000000000899f4	adrp	x1, 2190 ; 0x917000
00000000000899f8	add	x1, x1, #0x711 ; literal pool for: "SZ.m_size     = "
00000000000899fc	add	x0, sp, #0x10
0000000000089a00	mov	w2, #0x10
0000000000089a04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000089a08	ldr	w1, [x21]
0000000000089a0c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000089a10	mov	x19, x0
0000000000089a14	ldr	x8, [x0]
0000000000089a18	ldur	x8, [x8, #-0x18]
0000000000089a1c	add	x0, x0, x8
0000000000089a20	add	x8, sp, #0x8
0000000000089a24	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000089a28	adrp	x1, 2331 ; 0x9a4000
0000000000089a2c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000089a30	add	x0, sp, #0x8
0000000000089a34	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000089a38	ldr	x8, [x0]
0000000000089a3c	ldr	x8, [x8, #0x38]
0000000000089a40	mov	w1, #0xa
0000000000089a44	blr	x8
0000000000089a48	mov	x20, x0
0000000000089a4c	add	x0, sp, #0x8
0000000000089a50	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000089a54	mov	x0, x19
0000000000089a58	mov	x1, x20
0000000000089a5c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000089a60	mov	x0, x19
0000000000089a64	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000089a68	adrp	x1, 2190 ; 0x917000
0000000000089a6c	add	x1, x1, #0x722 ; literal pool for: "SZ.m_numUnits = "
0000000000089a70	add	x0, sp, #0x10
0000000000089a74	mov	w2, #0x10
0000000000089a78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000089a7c	ldr	w8, [x21, #0x4]
0000000000089a80	and	w1, w8, #0x7ffffff
0000000000089a84	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
0000000000089a88	mov	x19, x0
0000000000089a8c	ldr	x8, [x0]
0000000000089a90	ldur	x8, [x8, #-0x18]
0000000000089a94	add	x0, x0, x8
0000000000089a98	add	x8, sp, #0x8
0000000000089a9c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000089aa0	adrp	x1, 2331 ; 0x9a4000
0000000000089aa4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000089aa8	add	x0, sp, #0x8
0000000000089aac	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000089ab0	ldr	x8, [x0]
0000000000089ab4	ldr	x8, [x8, #0x38]
0000000000089ab8	mov	w1, #0xa
0000000000089abc	blr	x8
0000000000089ac0	mov	x20, x0
0000000000089ac4	add	x0, sp, #0x8
0000000000089ac8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000089acc	mov	x0, x19
0000000000089ad0	mov	x1, x20
0000000000089ad4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000089ad8	mov	x0, x19
0000000000089adc	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000089ae0	adrp	x1, 2190 ; 0x917000
0000000000089ae4	add	x1, x1, #0x733 ; literal pool for: "SZ.m_capPower = "
0000000000089ae8	add	x0, sp, #0x10
0000000000089aec	mov	w2, #0x10
0000000000089af0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000089af4	ldr	x8, [x21]
0000000000089af8	lsr	x1, x8, #59
0000000000089afc	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
0000000000089b00	mov	x19, x0
0000000000089b04	ldr	x8, [x0]
0000000000089b08	ldur	x8, [x8, #-0x18]
0000000000089b0c	add	x0, x0, x8
0000000000089b10	add	x8, sp, #0x8
0000000000089b14	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000089b18	adrp	x1, 2331 ; 0x9a4000
0000000000089b1c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000089b20	add	x0, sp, #0x8
0000000000089b24	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000089b28	ldr	x8, [x0]
0000000000089b2c	ldr	x8, [x8, #0x38]
0000000000089b30	mov	w1, #0xa
0000000000089b34	blr	x8
0000000000089b38	mov	x20, x0
0000000000089b3c	add	x0, sp, #0x8
0000000000089b40	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000089b44	mov	x0, x19
0000000000089b48	mov	x1, x20
0000000000089b4c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000089b50	mov	x0, x19
0000000000089b54	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000089b58	adrp	x19, 2331 ; 0x9a4000
0000000000089b5c	ldr	x19, [x19, #0xa00] ; literal pool symbol address: __ZTTNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEE
0000000000089b60	ldr	x8, [x19]
0000000000089b64	str	x8, [sp, #0x10]
0000000000089b68	ldr	x9, [x19, #0x18]
0000000000089b6c	ldur	x8, [x8, #-0x18]
0000000000089b70	add	x20, sp, #0x10
0000000000089b74	str	x9, [x20, x8]
0000000000089b78	add	x0, x20, #0x8
0000000000089b7c	bl	0x888df4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
0000000000089b80	add	x1, x19, #0x8
0000000000089b84	add	x0, sp, #0x10
0000000000089b88	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000089b8c	add	x0, x20, #0x1a0
0000000000089b90	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000089b94	ldur	x8, [x29, #-0x28]
0000000000089b98	adrp	x9, 2331 ; 0x9a4000
0000000000089b9c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000089ba0	ldr	x9, [x9]
0000000000089ba4	cmp	x9, x8
0000000000089ba8	b.ne	0x89bc0
0000000000089bac	add	sp, sp, #0x250
0000000000089bb0	ldp	x29, x30, [sp, #0x20]
0000000000089bb4	ldp	x20, x19, [sp, #0x10]
0000000000089bb8	ldp	x22, x21, [sp], #0x30
0000000000089bbc	ret
0000000000089bc0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000089bc4	b	0x89bd0
0000000000089bc8	b	0x89bd0
0000000000089bcc	b	0x89bd0
0000000000089bd0	mov	x19, x0
0000000000089bd4	add	x0, sp, #0x8
0000000000089bd8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000089bdc	b	0x89be4
0000000000089be0	mov	x19, x0
0000000000089be4	add	x0, sp, #0x10
0000000000089be8	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEED1Ev
0000000000089bec	mov	x0, x19
0000000000089bf0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csFlexSet::DissectAnatomy(csFlexSet::Anatomy&) const`

- **符号原名**：`__ZNK9csFlexSet14DissectAnatomyERNS_7AnatomyE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：189 行

```asm
0000000000089f88	stp	d9, d8, [sp, #-0x30]!
0000000000089f8c	stp	x20, x19, [sp, #0x10]
0000000000089f90	stp	x29, x30, [sp, #0x20]
0000000000089f94	add	x29, sp, #0x20
0000000000089f98	mov	x19, x1
0000000000089f9c	mov	x20, x0
0000000000089fa0	ldr	w8, [x1, #0x30]
0000000000089fa4	add	w8, w8, #0x1
0000000000089fa8	str	w8, [x1, #0x30]
0000000000089fac	bl	__ZNK9csFlexSet4sizeEv
0000000000089fb0	ldr	w8, [x19, #0x20]
0000000000089fb4	add	w8, w8, w0
0000000000089fb8	str	w8, [x19, #0x20]
0000000000089fbc	mov	x0, x20
0000000000089fc0	bl	__ZNK9csFlexSet4sizeEv
0000000000089fc4	scvtf	d8, w0
0000000000089fc8	mov	x0, x20
0000000000089fcc	bl	__ZNK9csFlexSet4sizeEv
0000000000089fd0	scvtf	d0, w0
0000000000089fd4	ldr	d1, [x19, #0x28]
0000000000089fd8	fmadd	d0, d8, d0, d1
0000000000089fdc	str	d0, [x19, #0x28]
0000000000089fe0	mov	x0, x20
0000000000089fe4	bl	__ZNK9csFlexSet8NumUnitsEv
0000000000089fe8	ldr	w8, [x19, #0x24]
0000000000089fec	add	w8, w8, w0
0000000000089ff0	str	w8, [x19, #0x24]
0000000000089ff4	mov	x0, x20
0000000000089ff8	bl	__ZNK9csFlexSet8NumUnitsEv
0000000000089ffc	cmp	w0, #0x1
000000000008a000	b.lt	0x8a260
000000000008a004	mov	w8, w0
000000000008a008	mov	w9, #0x4
000000000008a00c	mov	w10, #0x2
000000000008a010	mov	w11, #0x1085
000000000008a014	movk	w11, #0x842, lsl #16
000000000008a018	mov	w12, #0x20
000000000008a01c	mov	w13, #0x843
000000000008a020	movk	w13, #0x8421, lsl #16
000000000008a024	adrp	x14, 2255 ; 0x959000
000000000008a028	add	x14, x14, #0x4c4
000000000008a02c	mov	x15, x8
000000000008a030	sub	x8, x8, #0x1
000000000008a034	ldp	w16, w17, [x20]
000000000008a038	lsr	x0, x16, #1
000000000008a03c	cmp	x17, #0x0
000000000008a040	and	w1, w17, #0x1
000000000008a044	bfi	w1, w16, #1, #1
000000000008a048	ccmp	w1, #0x2, #0x0, ne
000000000008a04c	lsr	x16, x17, #1
000000000008a050	bfi	x16, x0, #31, #31
000000000008a054	add	x16, x16, x8, lsl #3
000000000008a058	add	x16, x16, #0x8
000000000008a05c	csel	x16, x16, x20, eq
000000000008a060	ldp	w17, w0, [x16]
000000000008a064	and	w1, w0, #0x1
000000000008a068	bfi	w1, w17, #1, #1
000000000008a06c	cmp	w0, #0x0
000000000008a070	csel	w17, w10, w9, eq
000000000008a074	cmp	w1, #0x2
000000000008a078	csel	w17, w17, w1, eq
000000000008a07c	cmp	w17, #0x3
000000000008a080	b.hi	0x8a258
000000000008a084	adr	x0, #16
000000000008a088	ldrb	w1, [x14, x17]
000000000008a08c	add	x0, x0, x1, lsl #2
000000000008a090	br	x0
000000000008a094	ldr	w17, [x19, #0x4]
000000000008a098	add	w17, w17, #0x1
000000000008a09c	str	w17, [x19, #0x4]
000000000008a0a0	ldr	w17, [x16, #0x4]
000000000008a0a4	cmp	w17, #0x2
000000000008a0a8	b.hs	0x8a120
000000000008a0ac	mov	w0, #0x0
000000000008a0b0	b	0x8a13c
000000000008a0b4	ldr	w17, [x19]
000000000008a0b8	add	w17, w17, #0x1
000000000008a0bc	str	w17, [x19]
000000000008a0c0	ldp	w16, w17, [x16]
000000000008a0c4	lsr	w17, w17, #1
000000000008a0c8	sub	w16, w17, w16, lsr #1
000000000008a0cc	add	w16, w16, #0x1
000000000008a0d0	ldr	w17, [x19, #0x10]
000000000008a0d4	add	w17, w16, w17
000000000008a0d8	str	w17, [x19, #0x10]
000000000008a0dc	smull	x17, w16, w13
000000000008a0e0	lsr	x17, x17, #32
000000000008a0e4	add	w16, w17, w16
000000000008a0e8	asr	w17, w16, #4
000000000008a0ec	add	w16, w17, w16, lsr #31
000000000008a0f0	ldr	w17, [x19, #0x34]
000000000008a0f4	add	w16, w16, w17
000000000008a0f8	str	w16, [x19, #0x34]
000000000008a0fc	b	0x8a258
000000000008a100	ldr	w16, [x19, #0xc]
000000000008a104	add	w16, w16, #0x1
000000000008a108	str	w16, [x19, #0xc]
000000000008a10c	b	0x8a258
000000000008a110	ldr	w16, [x19, #0x8]
000000000008a114	add	w16, w16, #0x1
000000000008a118	str	w16, [x19, #0x8]
000000000008a11c	b	0x8a258
000000000008a120	mov	w0, #0x0
000000000008a124	ubfx	w1, w17, #1, #1
000000000008a128	lsr	w2, w17, #1
000000000008a12c	add	w0, w1, w0
000000000008a130	cmp	w17, #0x3
000000000008a134	mov	x17, x2
000000000008a138	b.hi	0x8a124
000000000008a13c	ldr	w17, [x19, #0x14]
000000000008a140	add	w17, w17, w0
000000000008a144	str	w17, [x19, #0x14]
000000000008a148	ldp	w17, w0, [x16]
000000000008a14c	lsr	w16, w17, #1
000000000008a150	umull	x1, w16, w11
000000000008a154	lsr	x1, x1, #32
000000000008a158	sub	w2, w16, w1
000000000008a15c	add	w1, w1, w2, lsr #1
000000000008a160	lsr	w1, w1, #4
000000000008a164	sub	w1, w1, w1, lsl #5
000000000008a168	add	w1, w1, w17, lsr #1
000000000008a16c	sub	w2, w12, w1
000000000008a170	cmp	w1, #0x0
000000000008a174	csel	w1, wzr, w2, eq
000000000008a178	cmp	w0, #0x2
000000000008a17c	b.hs	0x8a188
000000000008a180	mov	w2, #-0x1
000000000008a184	b	0x8a1a8
000000000008a188	mov	w2, #0x0
000000000008a18c	tbnz	w0, #0x1, 0x8a1a4
000000000008a190	mov	x3, x0
000000000008a194	mov	x4, x3
000000000008a198	lsr	w3, w3, #1
000000000008a19c	add	w2, w2, #0x1
000000000008a1a0	tbz	w4, #0x2, 0x8a194
000000000008a1a4	add	w2, w2, w16
000000000008a1a8	add	w17, w1, w17, lsr #1
000000000008a1ac	cmp	w2, w17
000000000008a1b0	b.ge	0x8a258
000000000008a1b4	cbz	x8, 0x8a208
000000000008a1b8	ldp	w1, w2, [x20]
000000000008a1bc	lsr	x3, x1, #1
000000000008a1c0	lsr	x4, x2, #1
000000000008a1c4	bfi	x4, x3, #31, #31
000000000008a1c8	add	x3, x4, x15, lsl #3
000000000008a1cc	sub	x3, x3, #0x8
000000000008a1d0	cmp	x2, #0x0
000000000008a1d4	and	w2, w2, #0x1
000000000008a1d8	bfi	w2, w1, #1, #1
000000000008a1dc	ccmp	w2, #0x2, #0x0, ne
000000000008a1e0	csel	x2, x3, x20, eq
000000000008a1e4	ldp	w1, w2, [x2]
000000000008a1e8	and	w2, w2, #0x1
000000000008a1ec	bfi	w2, w1, #1, #1
000000000008a1f0	cbnz	w2, 0x8a208
000000000008a1f4	lsr	w1, w1, #1
000000000008a1f8	add	w1, w1, #0x1e
000000000008a1fc	sub	w2, w17, #0x1
000000000008a200	cmp	w1, w2
000000000008a204	b.ge	0x8a258
000000000008a208	lsr	w0, w0, #1
000000000008a20c	cbz	w0, 0x8a220
000000000008a210	cmp	w0, #0x1
000000000008a214	b.ne	0x8a228
000000000008a218	mov	w1, #0x0
000000000008a21c	b	0x8a240
000000000008a220	mov	w16, #-0x1
000000000008a224	b	0x8a244
000000000008a228	mov	w1, #0x0
000000000008a22c	lsr	w2, w0, #1
000000000008a230	add	w1, w1, #0x1
000000000008a234	cmp	w0, #0x3
000000000008a238	mov	x0, x2
000000000008a23c	b.hi	0x8a22c
000000000008a240	add	w16, w1, w16
000000000008a244	cmp	w16, w17
000000000008a248	b.lt	0x8a258
000000000008a24c	ldr	w16, [x19, #0x38]
000000000008a250	add	w16, w16, #0x1
000000000008a254	str	w16, [x19, #0x38]
000000000008a258	cmp	x15, #0x1
000000000008a25c	b.gt	0x8a02c
000000000008a260	ldp	w9, w8, [x19, #0x8]
000000000008a264	lsl	w9, w9, #1
000000000008a268	stp	w9, w8, [x19, #0x18]
000000000008a26c	ldp	x29, x30, [sp, #0x20]
000000000008a270	ldp	x20, x19, [sp, #0x10]
000000000008a274	ldp	d9, d8, [sp], #0x30
000000000008a278	ret
```

### `csFlexSet::Anatomy::OneLineDescription() const`

- **符号原名**：`__ZNK9csFlexSet7Anatomy18OneLineDescriptionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：181 行

```asm
000000000008a27c	stp	x24, x23, [sp, #-0x40]!
000000000008a280	stp	x22, x21, [sp, #0x10]
000000000008a284	stp	x20, x19, [sp, #0x20]
000000000008a288	stp	x29, x30, [sp, #0x30]
000000000008a28c	add	x29, sp, #0x30
000000000008a290	sub	sp, sp, #0x490
000000000008a294	mov	x20, x0
000000000008a298	mov	x19, x8
000000000008a29c	adrp	x8, 2330 ; 0x9a4000
000000000008a2a0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000008a2a4	ldr	x8, [x8]
000000000008a2a8	stur	x8, [x29, #-0x38]
000000000008a2ac	ldp	w13, w12, [x0, #0x10]
000000000008a2b0	ldp	w9, w8, [x0, #0x18]
000000000008a2b4	add	w10, w12, w13
000000000008a2b8	add	w10, w10, w9
000000000008a2bc	add	w23, w10, w8
000000000008a2c0	stp	xzr, xzr, [sp, #0x60]
000000000008a2c4	str	xzr, [sp, #0x70]
000000000008a2c8	ldr	w0, [x0, #0x30]
000000000008a2cc	cmp	w0, #0x2
000000000008a2d0	b.lt	0x8a30c
000000000008a2d4	adrp	x1, 2189 ; 0x917000
000000000008a2d8	add	x1, x1, #0x744 ; literal pool for: "[Avgs of %d sets] "
000000000008a2dc	add	x8, sp, #0x88
000000000008a2e0	bl	__ZN2cs8NumToStrEiPKc
000000000008a2e4	ldp	w9, w8, [x20, #0x18]
000000000008a2e8	ldp	w13, w12, [x20, #0x10]
000000000008a2ec	ldr	w0, [x20, #0x30]
000000000008a2f0	ldr	x10, [sp, #0x98]
000000000008a2f4	str	x10, [sp, #0x70]
000000000008a2f8	ldur	q0, [sp, #0x88]
000000000008a2fc	str	q0, [sp, #0x60]
000000000008a300	lsr	x22, x10, #56
000000000008a304	ldr	x21, [sp, #0x68]
000000000008a308	b	0x8a314
000000000008a30c	mov	x21, #0x0
000000000008a310	mov	w22, #0x0
000000000008a314	scvtf	d0, w0
000000000008a318	scvtf	d1, w23
000000000008a31c	fdiv	d3, d1, d0
000000000008a320	fcmp	d3, #0.0
000000000008a324	fmov	d1, #-0.50000000
000000000008a328	fmov	d2, #0.50000000
000000000008a32c	fcsel	d4, d2, d1, gt
000000000008a330	fadd	d3, d3, d4
000000000008a334	fcvtzs	w10, d3
000000000008a338	ldr	w11, [x20, #0x24]
000000000008a33c	scvtf	d3, w11
000000000008a340	fdiv	d3, d3, d0
000000000008a344	fcmp	d3, #0.0
000000000008a348	fcsel	d4, d2, d1, gt
000000000008a34c	fadd	d3, d3, d4
000000000008a350	fcvtzs	w11, d3
000000000008a354	ldp	w14, w15, [x20]
000000000008a358	scvtf	d3, w14
000000000008a35c	fdiv	d3, d3, d0
000000000008a360	fcmp	d3, #0.0
000000000008a364	fcsel	d4, d2, d1, gt
000000000008a368	fadd	d3, d3, d4
000000000008a36c	fcvtzs	w14, d3
000000000008a370	scvtf	d3, w13
000000000008a374	fdiv	d3, d3, d0
000000000008a378	fcmp	d3, #0.0
000000000008a37c	fcsel	d4, d2, d1, gt
000000000008a380	fadd	d3, d3, d4
000000000008a384	fcvtzs	w13, d3
000000000008a388	scvtf	d3, w15
000000000008a38c	fdiv	d3, d3, d0
000000000008a390	fcmp	d3, #0.0
000000000008a394	fcsel	d4, d2, d1, gt
000000000008a398	fadd	d3, d3, d4
000000000008a39c	fcvtzs	w15, d3
000000000008a3a0	scvtf	d3, w12
000000000008a3a4	fdiv	d3, d3, d0
000000000008a3a8	fcmp	d3, #0.0
000000000008a3ac	fcsel	d4, d2, d1, gt
000000000008a3b0	fadd	d3, d3, d4
000000000008a3b4	fcvtzs	w12, d3
000000000008a3b8	ldp	w16, w17, [x20, #0x8]
000000000008a3bc	scvtf	d3, w16
000000000008a3c0	fdiv	d3, d3, d0
000000000008a3c4	fcmp	d3, #0.0
000000000008a3c8	fcsel	d4, d2, d1, gt
000000000008a3cc	fadd	d3, d3, d4
000000000008a3d0	fcvtzs	w16, d3
000000000008a3d4	scvtf	d3, w9
000000000008a3d8	fdiv	d3, d3, d0
000000000008a3dc	fcmp	d3, #0.0
000000000008a3e0	fcsel	d4, d2, d1, gt
000000000008a3e4	fadd	d3, d3, d4
000000000008a3e8	fcvtzs	w9, d3
000000000008a3ec	scvtf	d3, w17
000000000008a3f0	fdiv	d3, d3, d0
000000000008a3f4	fcmp	d3, #0.0
000000000008a3f8	fcsel	d4, d2, d1, gt
000000000008a3fc	fadd	d3, d3, d4
000000000008a400	fcvtzs	w17, d3
000000000008a404	scvtf	d3, w8
000000000008a408	fdiv	d3, d3, d0
000000000008a40c	fcmp	d3, #0.0
000000000008a410	fcsel	d4, d2, d1, gt
000000000008a414	fadd	d3, d3, d4
000000000008a418	fcvtzs	w8, d3
000000000008a41c	ldp	w0, w1, [x20, #0x34]
000000000008a420	scvtf	d3, w0
000000000008a424	fdiv	d3, d3, d0
000000000008a428	fcmp	d3, #0.0
000000000008a42c	fcsel	d4, d2, d1, gt
000000000008a430	fadd	d3, d3, d4
000000000008a434	fcvtzs	w0, d3
000000000008a438	scvtf	d3, w1
000000000008a43c	fdiv	d0, d3, d0
000000000008a440	fcmp	d0, #0.0
000000000008a444	fcsel	d1, d2, d1, gt
000000000008a448	fadd	d0, d0, d1
000000000008a44c	fcvtzs	w1, d0
000000000008a450	stp	x0, x1, [sp, #0x50]
000000000008a454	stp	x17, x8, [sp, #0x40]
000000000008a458	stp	x16, x9, [sp, #0x30]
000000000008a45c	stp	x15, x12, [sp, #0x20]
000000000008a460	adrp	x2, 2189 ; 0x917000
000000000008a464	add	x2, x2, #0x757 ; literal pool for: "%d elms in %d units: R: %d (%d) + BM: %d (%d) + D: %d (%d) + S: %d (%d); #SavedByRange = %d; #SavedByNonAlignedBm = %d"
000000000008a468	stp	x14, x13, [sp, #0x10]
000000000008a46c	add	x0, sp, #0x88
000000000008a470	stp	x10, x11, [sp]
000000000008a474	mov	w1, #0x400
000000000008a478	bl	0x889940 ; symbol stub for: _snprintf
000000000008a47c	sxtb	w23, w22
000000000008a480	mov	w8, w22
000000000008a484	cmp	w23, #0x0
000000000008a488	csel	x21, x21, x8, lt
000000000008a48c	add	x0, sp, #0x88
000000000008a490	bl	0x889ba4 ; symbol stub for: _strlen
000000000008a494	mov	x20, x0
000000000008a498	add	x1, x21, x0
000000000008a49c	add	x2, sp, #0x80
000000000008a4a0	mov	x0, x19
000000000008a4a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000008a4a8	ldrsb	w8, [x19, #0x17]
000000000008a4ac	ldr	x9, [x19]
000000000008a4b0	cmp	w8, #0x0
000000000008a4b4	csel	x19, x9, x19, lt
000000000008a4b8	cbz	x21, 0x8a4d8
000000000008a4bc	ldr	x8, [sp, #0x60]
000000000008a4c0	cmp	w23, #0x0
000000000008a4c4	add	x9, sp, #0x60
000000000008a4c8	csel	x1, x8, x9, lt
000000000008a4cc	mov	x0, x19
000000000008a4d0	mov	x2, x21
000000000008a4d4	bl	0x889694 ; symbol stub for: _memmove
000000000008a4d8	add	x19, x19, x21
000000000008a4dc	cbz	x20, 0x8a4f0
000000000008a4e0	add	x1, sp, #0x88
000000000008a4e4	mov	x0, x19
000000000008a4e8	mov	x2, x20
000000000008a4ec	bl	0x889694 ; symbol stub for: _memmove
000000000008a4f0	strb	wzr, [x19, x20]
000000000008a4f4	tbz	w22, #0x7, 0x8a500
000000000008a4f8	ldr	x0, [sp, #0x60]
000000000008a4fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008a500	ldur	x8, [x29, #-0x38]
000000000008a504	adrp	x9, 2330 ; 0x9a4000
000000000008a508	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000008a50c	ldr	x9, [x9]
000000000008a510	cmp	x9, x8
000000000008a514	b.ne	0x8a530
000000000008a518	add	sp, sp, #0x490
000000000008a51c	ldp	x29, x30, [sp, #0x30]
000000000008a520	ldp	x20, x19, [sp, #0x20]
000000000008a524	ldp	x22, x21, [sp, #0x10]
000000000008a528	ldp	x24, x23, [sp], #0x40
000000000008a52c	ret
000000000008a530	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000008a534	mov	x19, x0
000000000008a538	ldrsb	w8, [sp, #0x77]
000000000008a53c	tbz	w8, #0x1f, 0x8a548
000000000008a540	ldr	x0, [sp, #0x60]
000000000008a544	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008a548	mov	x0, x19
000000000008a54c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csFlexSet::Off(int)`

- **符号原名**：`__ZN9csFlexSet3OffEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：168 行

```asm
000000000008cdac	sub	sp, sp, #0x50
000000000008cdb0	stp	x24, x23, [sp, #0x10]
000000000008cdb4	stp	x22, x21, [sp, #0x20]
000000000008cdb8	stp	x20, x19, [sp, #0x30]
000000000008cdbc	stp	x29, x30, [sp, #0x40]
000000000008cdc0	add	x29, sp, #0x40
000000000008cdc4	ldr	x8, [x0]
000000000008cdc8	cbz	x8, 0x8cf9c
000000000008cdcc	mov	x20, x1
000000000008cdd0	mov	x19, x0
000000000008cdd4	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008cdd8	cbz	w0, 0x8cf9c
000000000008cddc	ldp	w8, w9, [x19]
000000000008cde0	and	w10, w9, #0x1
000000000008cde4	bfi	w10, w8, #1, #1
000000000008cde8	cmp	w10, #0x2
000000000008cdec	ccmp	w9, #0x0, #0x4, eq
000000000008cdf0	b.ne	0x8cdfc
000000000008cdf4	mov	w23, #0x0
000000000008cdf8	b	0x8ce14
000000000008cdfc	lsr	x8, x8, #1
000000000008ce00	lsr	x22, x9, #1
000000000008ce04	bfi	x22, x8, #31, #31
000000000008ce08	ldrb	w8, [x22, #0x3]
000000000008ce0c	tst	w8, #0x80
000000000008ce10	cset	w23, eq
000000000008ce14	add	x2, sp, #0xc
000000000008ce18	mov	x0, x19
000000000008ce1c	mov	x1, x20
000000000008ce20	mov	w3, #0x0
000000000008ce24	mov	w4, #0x0
000000000008ce28	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008ce2c	cbz	w0, 0x8cf9c
000000000008ce30	ldrsw	x21, [sp, #0xc]
000000000008ce34	ldp	w8, w9, [x19]
000000000008ce38	lsr	x10, x8, #1
000000000008ce3c	cmp	x9, #0x0
000000000008ce40	and	w11, w9, #0x1
000000000008ce44	bfi	w11, w8, #1, #1
000000000008ce48	ccmp	w11, #0x2, #0x0, ne
000000000008ce4c	lsr	x8, x9, #1
000000000008ce50	bfi	x8, x10, #31, #31
000000000008ce54	add	x8, x8, x21, lsl #3
000000000008ce58	add	x8, x8, #0x8
000000000008ce5c	csel	x8, x8, x19, eq
000000000008ce60	ldp	w10, w9, [x8]
000000000008ce64	and	w11, w9, #0x1
000000000008ce68	bfi	w11, w10, #1, #1
000000000008ce6c	mov	w12, #0x4
000000000008ce70	mov	w13, #0x2
000000000008ce74	cmp	w9, #0x0
000000000008ce78	csel	w12, w13, w12, eq
000000000008ce7c	cmp	w11, #0x2
000000000008ce80	csel	w11, w12, w11, eq
000000000008ce84	cmp	w11, #0x3
000000000008ce88	b.hi	0x8cf9c
000000000008ce8c	adrp	x12, 2253 ; 0x959000
000000000008ce90	add	x12, x12, #0x4e8
000000000008ce94	adr	x13, #16
000000000008ce98	ldrb	w14, [x12, x11]
000000000008ce9c	add	x13, x13, x14, lsl #2
000000000008cea0	br	x13
000000000008cea4	sub	w11, w20, w10, lsr #1
000000000008cea8	mov	w10, #0x1
000000000008ceac	lsl	w11, w10, w11
000000000008ceb0	tbz	w23, #0x0, 0x8cf74
000000000008ceb4	tst	w11, w9, lsr #1
000000000008ceb8	b.eq	0x8cf9c
000000000008cebc	mvn	w11, w11
000000000008cec0	bfi	w10, w11, #1, #31
000000000008cec4	and	w9, w10, w9
000000000008cec8	str	w9, [x8, #0x4]
000000000008cecc	ldr	w9, [x22]
000000000008ced0	sub	w9, w9, #0x1
000000000008ced4	str	w9, [x22]
000000000008ced8	ldr	w8, [x8, #0x4]
000000000008cedc	cmp	w8, #0x1
000000000008cee0	b.ls	0x8cf8c
000000000008cee4	b	0x8cf9c
000000000008cee8	cmp	w20, w10, lsr #1
000000000008ceec	b.ne	0x8cf9c
000000000008cef0	mov	x0, x19
000000000008cef4	mov	x1, x21
000000000008cef8	mov	w2, #0x1
000000000008cefc	bl	__ZN9csFlexSet10DeleteUnitEii
000000000008cf00	cbnz	w23, 0x8cf64
000000000008cf04	b	0x8cf9c
000000000008cf08	cmp	w20, w10, lsr #1
000000000008cf0c	b.ne	0x8cf50
000000000008cf10	and	w10, w9, #0xfffffffe
000000000008cf14	b	0x8cf58
000000000008cf18	cbz	w23, 0x8cf2c
000000000008cf1c	ldr	w9, [x22]
000000000008cf20	sub	w9, w9, #0x1
000000000008cf24	str	w9, [x22]
000000000008cf28	ldp	w10, w9, [x8]
000000000008cf2c	lsr	w11, w10, #1
000000000008cf30	cmp	w11, w9, lsr #1
000000000008cf34	b.eq	0x8cf8c
000000000008cf38	cmp	w11, w20
000000000008cf3c	b.ne	0x8cfb4
000000000008cf40	bfi	w10, w20, #1, #31
000000000008cf44	add	w9, w10, #0x2
000000000008cf48	str	w9, [x8]
000000000008cf4c	b	0x8cf9c
000000000008cf50	cmp	w20, w9, lsr #1
000000000008cf54	b.ne	0x8cf9c
000000000008cf58	orr	w9, w10, #0x1
000000000008cf5c	stp	w9, wzr, [x8]
000000000008cf60	cbz	w23, 0x8cf9c
000000000008cf64	ldr	w8, [x22]
000000000008cf68	sub	w8, w8, #0x1
000000000008cf6c	str	w8, [x22]
000000000008cf70	b	0x8cf9c
000000000008cf74	mvn	w11, w11
000000000008cf78	bfi	w10, w11, #1, #31
000000000008cf7c	and	w9, w10, w9
000000000008cf80	str	w9, [x8, #0x4]
000000000008cf84	cmp	w9, #0x1
000000000008cf88	b.hi	0x8cf9c
000000000008cf8c	mov	x0, x19
000000000008cf90	mov	x1, x21
000000000008cf94	mov	w2, #0x1
000000000008cf98	bl	__ZN9csFlexSet10DeleteUnitEii
000000000008cf9c	ldp	x29, x30, [sp, #0x40]
000000000008cfa0	ldp	x20, x19, [sp, #0x30]
000000000008cfa4	ldp	x22, x21, [sp, #0x20]
000000000008cfa8	ldp	x24, x23, [sp, #0x10]
000000000008cfac	add	sp, sp, #0x50
000000000008cfb0	ret
000000000008cfb4	lsr	w10, w9, #1
000000000008cfb8	cmp	w10, w20
000000000008cfbc	b.ne	0x8cfd0
000000000008cfc0	bfi	w9, w20, #1, #31
000000000008cfc4	sub	w9, w9, #0x2
000000000008cfc8	str	w9, [x8, #0x4]
000000000008cfcc	b	0x8cf9c
000000000008cfd0	add	w22, w21, #0x1
000000000008cfd4	mov	x0, x19
000000000008cfd8	mov	x1, x22
000000000008cfdc	bl	__ZN9csFlexSet10InsertUnitEi
000000000008cfe0	ldp	w8, w9, [x19]
000000000008cfe4	lsr	x10, x8, #1
000000000008cfe8	cmp	x9, #0x0
000000000008cfec	cset	w11, ne
000000000008cff0	and	w12, w9, #0x1
000000000008cff4	bfi	w12, w8, #1, #1
000000000008cff8	cmp	w12, #0x2
000000000008cffc	cset	w8, eq
000000000008d000	lsr	x9, x9, #1
000000000008d004	bfi	x9, x10, #31, #31
000000000008d008	add	x9, x9, #0x8
000000000008d00c	add	x10, x9, x21, lsl #3
000000000008d010	tst	w8, w11
000000000008d014	csel	x8, x10, x19, ne
000000000008d018	add	x9, x9, w22, sxtw #3
000000000008d01c	csel	x9, x9, x19, ne
000000000008d020	ldr	x10, [x8]
000000000008d024	str	x10, [x9]
000000000008d028	ldr	w10, [x8, #0x4]
000000000008d02c	bfi	w10, w20, #1, #31
000000000008d030	sub	w10, w10, #0x2
000000000008d034	str	w10, [x8, #0x4]
000000000008d038	ldr	w8, [x9]
000000000008d03c	bfi	w8, w20, #1, #31
000000000008d040	add	w8, w8, #0x2
000000000008d044	str	w8, [x9]
000000000008d048	b	0x8cf9c
```

### `csFlexSet::operator==(csFlexSet const&) const`

- **符号原名**：`__ZNK9csFlexSeteqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：147 行

```asm
0000000000088b78	sub	sp, sp, #0x50
0000000000088b7c	stp	x24, x23, [sp, #0x10]
0000000000088b80	stp	x22, x21, [sp, #0x20]
0000000000088b84	stp	x20, x19, [sp, #0x30]
0000000000088b88	stp	x29, x30, [sp, #0x40]
0000000000088b8c	add	x29, sp, #0x40
0000000000088b90	mov	x19, x1
0000000000088b94	mov	x20, x0
0000000000088b98	bl	__ZNK9csFlexSet8NumUnitsEv
0000000000088b9c	mov	x21, x0
0000000000088ba0	mov	x0, x19
0000000000088ba4	bl	__ZNK9csFlexSet8NumUnitsEv
0000000000088ba8	mov	x22, x0
0000000000088bac	cmp	w21, #0x1
0000000000088bb0	b.gt	0x88bd8
0000000000088bb4	cmp	w22, #0x1
0000000000088bb8	b.gt	0x88bd8
0000000000088bbc	mov	x0, x20
0000000000088bc0	bl	__ZNK9csFlexSet4sizeEv
0000000000088bc4	mov	x23, x0
0000000000088bc8	mov	x0, x19
0000000000088bcc	bl	__ZNK9csFlexSet4sizeEv
0000000000088bd0	cmp	w23, w0
0000000000088bd4	b.ne	0x88cf4
0000000000088bd8	cmp	w21, #0x0
0000000000088bdc	cset	w8, eq
0000000000088be0	cmp	w22, #0x0
0000000000088be4	cset	w9, eq
0000000000088be8	eor	w8, w8, w9
0000000000088bec	eor	w8, w8, #0x1
0000000000088bf0	cbz	w21, 0x88da8
0000000000088bf4	cbz	w22, 0x88da8
0000000000088bf8	ldp	w12, w8, [x20]
0000000000088bfc	and	w9, w8, #0x1
0000000000088c00	bfi	w9, w12, #1, #1
0000000000088c04	cmp	w9, #0x2
0000000000088c08	ccmp	x8, #0x0, #0x4, eq
0000000000088c0c	cset	w9, ne
0000000000088c10	b.eq	0x88c74
0000000000088c14	ubfx	x10, x12, #1, #31
0000000000088c18	mov	w10, w10
0000000000088c1c	ubfx	x8, x8, #1, #31
0000000000088c20	mov	w8, w8
0000000000088c24	bfi	x8, x10, #31, #31
0000000000088c28	ldp	w10, w11, [x19]
0000000000088c2c	and	w12, w11, #0x1
0000000000088c30	bfi	w12, w10, #1, #1
0000000000088c34	cmp	w12, #0x2
0000000000088c38	b.ne	0x88c8c
0000000000088c3c	cbz	w11, 0x88c8c
0000000000088c40	lsr	x10, x10, #1
0000000000088c44	lsr	x9, x11, #1
0000000000088c48	bfi	x9, x10, #31, #31
0000000000088c4c	ldr	w10, [x8]
0000000000088c50	cmn	w10, #0x1
0000000000088c54	b.eq	0x88c68
0000000000088c58	ldr	w11, [x9]
0000000000088c5c	cmn	w11, #0x1
0000000000088c60	ccmp	w10, w11, #0x4, ne
0000000000088c64	b.ne	0x88cf4
0000000000088c68	add	x8, x8, #0x8
0000000000088c6c	add	x9, x9, #0x8
0000000000088c70	b	0x88cb4
0000000000088c74	ldp	w10, w11, [x19]
0000000000088c78	lsr	x12, x12, #1
0000000000088c7c	lsr	x8, x8, #1
0000000000088c80	bfi	x8, x12, #31, #31
0000000000088c84	and	w12, w11, #0x1
0000000000088c88	bfi	w12, w10, #1, #1
0000000000088c8c	add	x8, x8, #0x8
0000000000088c90	cmp	w9, #0x0
0000000000088c94	csel	x8, x8, x20, ne
0000000000088c98	cmp	w11, #0x0
0000000000088c9c	ccmp	w12, #0x2, #0x0, ne
0000000000088ca0	lsr	w9, w10, #1
0000000000088ca4	lsr	w10, w11, #1
0000000000088ca8	bfi	x10, x9, #31, #31
0000000000088cac	add	x9, x10, #0x8
0000000000088cb0	csel	x9, x9, x19, eq
0000000000088cb4	cmp	w21, #0x1
0000000000088cb8	b.lt	0x88cfc
0000000000088cbc	mov	x23, #0x0
0000000000088cc0	cmp	w22, #0x0
0000000000088cc4	csel	w10, w22, wzr, gt
0000000000088cc8	mov	w11, w21
0000000000088ccc	cmp	w10, w23
0000000000088cd0	b.eq	0x88cf4
0000000000088cd4	ldr	x12, [x8, x23, lsl #3]
0000000000088cd8	ldr	x13, [x9, x23, lsl #3]
0000000000088cdc	cmp	x12, x13
0000000000088ce0	b.ne	0x88d00
0000000000088ce4	add	x23, x23, #0x1
0000000000088ce8	cmp	w11, w23
0000000000088cec	b.ne	0x88ccc
0000000000088cf0	b	0x88d08
0000000000088cf4	mov	w8, #0x0
0000000000088cf8	b	0x88da8
0000000000088cfc	mov	w23, #0x0
0000000000088d00	cmp	w23, w21
0000000000088d04	b.ne	0x88d10
0000000000088d08	cmp	w21, w22
0000000000088d0c	b	0x88da4
0000000000088d10	add	x3, sp, #0xc
0000000000088d14	mov	x0, x20
0000000000088d18	mov	w1, #-0x1
0000000000088d1c	mov	x2, x23
0000000000088d20	bl	__ZNK9csFlexSet12NextMem_PrivEiiRi
0000000000088d24	mov	x22, x0
0000000000088d28	ldr	w21, [sp, #0xc]
0000000000088d2c	add	x3, sp, #0xc
0000000000088d30	mov	x0, x19
0000000000088d34	mov	w1, #-0x1
0000000000088d38	mov	x2, x23
0000000000088d3c	bl	__ZNK9csFlexSet12NextMem_PrivEiiRi
0000000000088d40	cmn	w22, #0x1
0000000000088d44	b.eq	0x88da0
0000000000088d48	ldr	w23, [sp, #0xc]
0000000000088d4c	mov	w8, #0x0
0000000000088d50	cmn	w0, #0x1
0000000000088d54	b.eq	0x88da8
0000000000088d58	cmp	w22, w0
0000000000088d5c	b.ne	0x88da8
0000000000088d60	add	x3, sp, #0xc
0000000000088d64	mov	x0, x20
0000000000088d68	mov	x1, x22
0000000000088d6c	mov	x2, x21
0000000000088d70	bl	__ZNK9csFlexSet12NextMem_PrivEiiRi
0000000000088d74	mov	x24, x0
0000000000088d78	ldr	w21, [sp, #0xc]
0000000000088d7c	add	x3, sp, #0xc
0000000000088d80	mov	x0, x19
0000000000088d84	mov	x1, x22
0000000000088d88	mov	x2, x23
0000000000088d8c	bl	__ZNK9csFlexSet12NextMem_PrivEiiRi
0000000000088d90	ldr	w23, [sp, #0xc]
0000000000088d94	mov	x22, x24
0000000000088d98	cmn	w24, #0x1
0000000000088d9c	b.ne	0x88d4c
0000000000088da0	cmn	w0, #0x1
0000000000088da4	cset	w8, eq
0000000000088da8	mov	x0, x8
0000000000088dac	ldp	x29, x30, [sp, #0x40]
0000000000088db0	ldp	x20, x19, [sp, #0x30]
0000000000088db4	ldp	x22, x21, [sp, #0x20]
0000000000088db8	ldp	x24, x23, [sp, #0x10]
0000000000088dbc	add	sp, sp, #0x50
0000000000088dc0	ret
```

### `csFlexSet::Serialize(csBinaryStream&)`

- **符号原名**：`__ZN9csFlexSet9SerializeER14csBinaryStream`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：141 行

```asm
00000000000880b8	sub	sp, sp, #0x40
00000000000880bc	stp	x22, x21, [sp, #0x10]
00000000000880c0	stp	x20, x19, [sp, #0x20]
00000000000880c4	stp	x29, x30, [sp, #0x30]
00000000000880c8	add	x29, sp, #0x30
00000000000880cc	mov	x19, x1
00000000000880d0	mov	x20, x0
00000000000880d4	ldrb	w8, [x1, #0x10]
00000000000880d8	tbnz	w8, #0x0, 0x88114
00000000000880dc	mov	x0, x20
00000000000880e0	bl	__ZNK9csFlexSet8NumUnitsEv
00000000000880e4	mov	x21, x0
00000000000880e8	cmp	w0, #0xff
00000000000880ec	b.hs	0x881c0
00000000000880f0	strb	w21, [sp, #0xc]
00000000000880f4	ldr	x8, [x19]
00000000000880f8	ldr	x8, [x8, #0x20]
00000000000880fc	add	x1, sp, #0xc
0000000000088100	mov	x0, x19
0000000000088104	mov	w2, #0x1
0000000000088108	blr	x8
000000000008810c	cbnz	w21, 0x88268
0000000000088110	b	0x882b8
0000000000088114	mov	x0, x20
0000000000088118	bl	__ZN9csFlexSet10DeallocateEv
000000000008811c	ldr	x8, [x19]
0000000000088120	ldr	x8, [x8, #0x30]
0000000000088124	add	x1, sp, #0xb
0000000000088128	mov	x0, x19
000000000008812c	mov	w2, #0x1
0000000000088130	blr	x8
0000000000088134	ldrb	w1, [sp, #0xb]
0000000000088138	cmp	w1, #0xff
000000000008813c	b.ne	0x88168
0000000000088140	ldr	x8, [x19]
0000000000088144	ldr	x8, [x8, #0x30]
0000000000088148	add	x1, sp, #0x8
000000000008814c	mov	x0, x19
0000000000088150	mov	w2, #0x2
0000000000088154	blr	x8
0000000000088158	ldrh	w1, [sp, #0x8]
000000000008815c	mov	w8, #0xffff
0000000000088160	cmp	w1, w8
0000000000088164	b.eq	0x882cc
0000000000088168	str	w1, [sp, #0xc]
000000000008816c	cmp	w1, #0x2
0000000000088170	b.lo	0x88208
0000000000088174	mov	x0, x20
0000000000088178	mov	w2, #0x1
000000000008817c	bl	__ZN9csFlexSet8AllocateEib
0000000000088180	ldr	w8, [sp, #0xc]
0000000000088184	cbz	w8, 0x882b8
0000000000088188	mov	x1, x0
000000000008818c	mov	w20, #0x0
0000000000088190	add	x21, x1, #0x8
0000000000088194	ldr	x8, [x19]
0000000000088198	ldr	x8, [x8, #0x28]
000000000008819c	mov	x0, x19
00000000000881a0	mov	w2, #0x8
00000000000881a4	blr	x8
00000000000881a8	add	w20, w20, #0x1
00000000000881ac	ldr	w8, [sp, #0xc]
00000000000881b0	mov	x1, x21
00000000000881b4	cmp	w20, w8
00000000000881b8	b.lo	0x88190
00000000000881bc	b	0x882b8
00000000000881c0	mov	w8, #0xff
00000000000881c4	strb	w8, [sp, #0xc]
00000000000881c8	ldr	x8, [x19]
00000000000881cc	ldr	x8, [x8, #0x20]
00000000000881d0	add	x1, sp, #0xc
00000000000881d4	mov	x0, x19
00000000000881d8	mov	w2, #0x1
00000000000881dc	blr	x8
00000000000881e0	mov	w8, #0xfffe
00000000000881e4	cmp	w21, w8
00000000000881e8	b.hi	0x8822c
00000000000881ec	strh	w21, [sp, #0xc]
00000000000881f0	ldr	x8, [x19]
00000000000881f4	ldr	x8, [x8, #0x20]
00000000000881f8	add	x1, sp, #0xc
00000000000881fc	mov	x0, x19
0000000000088200	mov	w2, #0x2
0000000000088204	b	0x88264
0000000000088208	cmp	w1, #0x1
000000000008820c	b.ne	0x882b8
0000000000088210	ldr	x8, [x19]
0000000000088214	ldr	x8, [x8, #0x28]
0000000000088218	mov	x0, x19
000000000008821c	mov	x1, x20
0000000000088220	mov	w2, #0x8
0000000000088224	blr	x8
0000000000088228	b	0x882b8
000000000008822c	mov	w8, #0xffff
0000000000088230	strh	w8, [sp, #0xc]
0000000000088234	ldr	x8, [x19]
0000000000088238	ldr	x8, [x8, #0x20]
000000000008823c	add	x1, sp, #0xc
0000000000088240	mov	x0, x19
0000000000088244	mov	w2, #0x2
0000000000088248	blr	x8
000000000008824c	str	w21, [sp, #0xc]
0000000000088250	ldr	x8, [x19]
0000000000088254	ldr	x8, [x8, #0x20]
0000000000088258	add	x1, sp, #0xc
000000000008825c	mov	x0, x19
0000000000088260	mov	w2, #0x4
0000000000088264	blr	x8
0000000000088268	mov	x22, #0x0
000000000008826c	mov	w21, w21
0000000000088270	ldp	w8, w9, [x20]
0000000000088274	lsr	x10, x8, #1
0000000000088278	cmp	x9, #0x0
000000000008827c	and	w11, w9, #0x1
0000000000088280	bfi	w11, w8, #1, #1
0000000000088284	ccmp	w11, #0x2, #0x0, ne
0000000000088288	lsr	x8, x9, #1
000000000008828c	bfi	x8, x10, #31, #31
0000000000088290	add	x22, x22, #0x8
0000000000088294	add	x8, x22, x8
0000000000088298	csel	x1, x8, x20, eq
000000000008829c	ldr	x8, [x19]
00000000000882a0	ldr	x8, [x8, #0x18]
00000000000882a4	mov	x0, x19
00000000000882a8	mov	w2, #0x8
00000000000882ac	blr	x8
00000000000882b0	subs	x21, x21, #0x1
00000000000882b4	b.ne	0x88270
00000000000882b8	ldp	x29, x30, [sp, #0x30]
00000000000882bc	ldp	x20, x19, [sp, #0x20]
00000000000882c0	ldp	x22, x21, [sp, #0x10]
00000000000882c4	add	sp, sp, #0x40
00000000000882c8	ret
00000000000882cc	ldr	x8, [x19]
00000000000882d0	ldr	x8, [x8, #0x30]
00000000000882d4	add	x1, sp, #0xc
00000000000882d8	mov	x0, x19
00000000000882dc	mov	w2, #0x4
00000000000882e0	blr	x8
00000000000882e4	ldr	w1, [sp, #0xc]
00000000000882e8	b	0x8816c
```

### `csFlexSet::AppendSet(csFlexSet const&)`

- **符号原名**：`__ZN9csFlexSet9AppendSetERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
000000000008d624	sub	sp, sp, #0x60
000000000008d628	stp	x26, x25, [sp, #0x10]
000000000008d62c	stp	x24, x23, [sp, #0x20]
000000000008d630	stp	x22, x21, [sp, #0x30]
000000000008d634	stp	x20, x19, [sp, #0x40]
000000000008d638	stp	x29, x30, [sp, #0x50]
000000000008d63c	add	x29, sp, #0x50
000000000008d640	mov	x19, x1
000000000008d644	mov	x21, x0
000000000008d648	ldr	x8, [x0]
000000000008d64c	cbz	x8, 0x8d6cc
000000000008d650	mov	x0, x21
000000000008d654	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008d658	cbz	w0, 0x8d6cc
000000000008d65c	mov	x0, x19
000000000008d660	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008d664	mov	x20, x0
000000000008d668	ldp	w8, w9, [x21]
000000000008d66c	and	w10, w9, #0x1
000000000008d670	bfi	w10, w8, #1, #1
000000000008d674	cmp	w10, #0x2
000000000008d678	ccmp	w9, #0x0, #0x4, eq
000000000008d67c	b.ne	0x8d6f8
000000000008d680	mov	x0, x21
000000000008d684	bl	__ZNK9csFlexSet4sizeEv
000000000008d688	mov	x22, x0
000000000008d68c	ldr	x24, [x21]
000000000008d690	add	w1, w20, #0x1
000000000008d694	mov	x0, x21
000000000008d698	mov	w2, #0x0
000000000008d69c	bl	__ZN9csFlexSet8AllocateEib
000000000008d6a0	mov	x23, x0
000000000008d6a4	str	x24, [x0]
000000000008d6a8	mov	x24, x0
000000000008d6ac	ldr	x8, [x24, #-0x8]!
000000000008d6b0	mov	w9, w22
000000000008d6b4	and	x8, x8, #0xf800000000000000
000000000008d6b8	orr	x8, x8, x9
000000000008d6bc	orr	x8, x8, #0x100000000
000000000008d6c0	str	x8, [x24]
000000000008d6c4	mov	w25, #0x1
000000000008d6c8	b	0x8d7b4
000000000008d6cc	mov	x0, x21
000000000008d6d0	bl	__ZN9csFlexSet10DeallocateEv
000000000008d6d4	mov	x0, x21
000000000008d6d8	mov	x1, x19
000000000008d6dc	ldp	x29, x30, [sp, #0x50]
000000000008d6e0	ldp	x20, x19, [sp, #0x40]
000000000008d6e4	ldp	x22, x21, [sp, #0x30]
000000000008d6e8	ldp	x24, x23, [sp, #0x20]
000000000008d6ec	ldp	x26, x25, [sp, #0x10]
000000000008d6f0	add	sp, sp, #0x60
000000000008d6f4	b	__ZN9csFlexSet11CopyToEmptyERKS_
000000000008d6f8	lsr	x8, x8, #1
000000000008d6fc	lsr	x24, x9, #1
000000000008d700	bfi	x24, x8, #31, #31
000000000008d704	mov	x22, x24
000000000008d708	ldr	x8, [x22], #0x8
000000000008d70c	ubfx	x25, x8, #32, #27
000000000008d710	cmn	w8, #0x1
000000000008d714	b.ne	0x8d724
000000000008d718	mov	x0, x21
000000000008d71c	bl	__ZNK9csFlexSet25TallyNumElementsWhenArrayEv
000000000008d720	ldr	x8, [x24]
000000000008d724	lsr	x9, x8, #32
000000000008d728	lsr	x8, x8, #59
000000000008d72c	and	w9, w9, #0x7ffffff
000000000008d730	mov	w10, #-0x1
000000000008d734	lsl	w10, w10, w8
000000000008d738	cmp	w8, #0x1d
000000000008d73c	csinv	w8, w9, w10, hi
000000000008d740	sub	w8, w8, w25
000000000008d744	cmp	w8, w20
000000000008d748	b.ge	0x8d7b0
000000000008d74c	str	xzr, [sp, #0x8]
000000000008d750	add	w1, w20, w25
000000000008d754	add	x0, sp, #0x8
000000000008d758	mov	w2, #0x0
000000000008d75c	bl	__ZN9csFlexSet8AllocateEib
000000000008d760	mov	x23, x0
000000000008d764	lsl	x2, x25, #3
000000000008d768	mov	x1, x22
000000000008d76c	bl	0x889688 ; symbol stub for: _memcpy
000000000008d770	mov	x22, x23
000000000008d774	ldr	x8, [x22, #-0x8]!
000000000008d778	bfi	x8, x25, #32, #27
000000000008d77c	str	x8, [x22]
000000000008d780	ldr	w9, [x24]
000000000008d784	and	x8, x8, #0xffffffff00000000
000000000008d788	orr	x8, x8, x9
000000000008d78c	str	x8, [x22]
000000000008d790	ldr	x8, [sp, #0x8]
000000000008d794	ldr	x9, [x21]
000000000008d798	str	x9, [sp, #0x8]
000000000008d79c	str	x8, [x21]
000000000008d7a0	add	x0, sp, #0x8
000000000008d7a4	bl	__ZN9csFlexSet10DeallocateEv
000000000008d7a8	mov	x24, x22
000000000008d7ac	b	0x8d7b4
000000000008d7b0	mov	x23, x22
000000000008d7b4	add	x0, x23, x25, lsl #3
000000000008d7b8	ldp	w8, w9, [x19]
000000000008d7bc	lsr	x10, x8, #1
000000000008d7c0	cmp	x9, #0x0
000000000008d7c4	and	w11, w9, #0x1
000000000008d7c8	bfi	w11, w8, #1, #1
000000000008d7cc	ccmp	w11, #0x2, #0x0, ne
000000000008d7d0	lsr	x8, x9, #1
000000000008d7d4	bfi	x8, x10, #31, #31
000000000008d7d8	add	x8, x8, #0x8
000000000008d7dc	csel	x1, x8, x19, eq
000000000008d7e0	sbfiz	x2, x20, #3, #32
000000000008d7e4	bl	0x889688 ; symbol stub for: _memcpy
000000000008d7e8	mov	x0, x19
000000000008d7ec	bl	__ZNK9csFlexSet4sizeEv
000000000008d7f0	ldr	x8, [x24]
000000000008d7f4	and	x9, x8, #0xf800000000000000
000000000008d7f8	add	w10, w0, w8
000000000008d7fc	orr	x9, x9, x10
000000000008d800	lsr	x8, x8, #32
000000000008d804	add	w8, w20, w8
000000000008d808	and	w8, w8, #0x7ffffff
000000000008d80c	bfi	x9, x8, #32, #27
000000000008d810	str	x9, [x24]
000000000008d814	ldp	x29, x30, [sp, #0x50]
000000000008d818	ldp	x20, x19, [sp, #0x40]
000000000008d81c	ldp	x22, x21, [sp, #0x30]
000000000008d820	ldp	x24, x23, [sp, #0x20]
000000000008d824	ldp	x26, x25, [sp, #0x10]
000000000008d828	add	sp, sp, #0x60
000000000008d82c	ret
000000000008d830	bl	___clang_call_terminate
000000000008d834	mov	x19, x0
000000000008d838	add	x0, sp, #0x8
000000000008d83c	bl	__ZN9csFlexSet10DeallocateEv
000000000008d840	mov	x0, x19
000000000008d844	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000008d848	bl	___clang_call_terminate
```

### `csFlexSet::FindUnitSpanningBit(int, int&, csFlexSet::SpanType, int) const`

- **符号原名**：`__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：115 行

```asm
000000000008b324	sub	sp, sp, #0x60
000000000008b328	stp	x26, x25, [sp, #0x10]
000000000008b32c	stp	x24, x23, [sp, #0x20]
000000000008b330	stp	x22, x21, [sp, #0x30]
000000000008b334	stp	x20, x19, [sp, #0x40]
000000000008b338	stp	x29, x30, [sp, #0x50]
000000000008b33c	add	x29, sp, #0x50
000000000008b340	mov	x22, x4
000000000008b344	mov	x23, x3
000000000008b348	mov	x19, x2
000000000008b34c	mov	x20, x1
000000000008b350	mov	x21, x0
000000000008b354	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008b358	cbz	w0, 0x8b4d0
000000000008b35c	cmp	w0, w22
000000000008b360	b.le	0x8b3e8
000000000008b364	sub	w24, w0, #0x1
000000000008b368	cmp	w23, #0x1
000000000008b36c	cset	w3, ne
000000000008b370	add	w8, w22, w24
000000000008b374	cmp	w8, #0x0
000000000008b378	cinc	w8, w8, lt
000000000008b37c	asr	w25, w8, #1
000000000008b380	str	w25, [x19]
000000000008b384	ldp	w8, w9, [x21]
000000000008b388	lsr	x10, x8, #1
000000000008b38c	cmp	x9, #0x0
000000000008b390	and	w11, w9, #0x1
000000000008b394	bfi	w11, w8, #1, #1
000000000008b398	ccmp	w11, #0x2, #0x0, ne
000000000008b39c	lsr	x8, x9, #1
000000000008b3a0	bfi	x8, x10, #31, #31
000000000008b3a4	add	x8, x8, w25, sxtw #3
000000000008b3a8	add	x8, x8, #0x8
000000000008b3ac	csel	x0, x8, x21, eq
000000000008b3b0	add	x1, sp, #0xc
000000000008b3b4	add	x2, sp, #0x8
000000000008b3b8	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008b3bc	ldr	w8, [sp, #0xc]
000000000008b3c0	cmp	w8, w20
000000000008b3c4	b.le	0x8b3d0
000000000008b3c8	sub	w24, w25, #0x1
000000000008b3cc	b	0x8b3e0
000000000008b3d0	ldr	w8, [sp, #0x8]
000000000008b3d4	cmp	w8, w20
000000000008b3d8	b.ge	0x8b4c0
000000000008b3dc	add	w22, w25, #0x1
000000000008b3e0	cmp	w24, w22
000000000008b3e4	b.ge	0x8b368
000000000008b3e8	str	w22, [x19]
000000000008b3ec	cmp	w23, #0x2
000000000008b3f0	b.ne	0x8b4c8
000000000008b3f4	mov	x0, x21
000000000008b3f8	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008b3fc	ldr	w8, [x19]
000000000008b400	cmp	w22, w0
000000000008b404	b.ge	0x8b454
000000000008b408	sxtw	x9, w8
000000000008b40c	ldp	w10, w11, [x21]
000000000008b410	lsr	x12, x10, #1
000000000008b414	cmp	x11, #0x0
000000000008b418	and	w13, w11, #0x1
000000000008b41c	bfi	w13, w10, #1, #1
000000000008b420	ccmp	w13, #0x2, #0x0, ne
000000000008b424	lsr	x10, x11, #1
000000000008b428	bfi	x10, x12, #31, #31
000000000008b42c	add	x9, x10, x9, lsl #3
000000000008b430	add	x9, x9, #0x8
000000000008b434	csel	x9, x9, x21, eq
000000000008b438	ldp	w10, w9, [x9]
000000000008b43c	and	w9, w9, #0x1
000000000008b440	bfi	w9, w10, #1, #1
000000000008b444	lsr	w10, w10, #1
000000000008b448	cmp	w9, #0x0
000000000008b44c	ccmp	w10, w20, #0x0, eq
000000000008b450	b.le	0x8b4c0
000000000008b454	lsl	x9, x8, #3
000000000008b458	sub	x9, x9, #0x8
000000000008b45c	subs	w8, w8, #0x1
000000000008b460	b.lt	0x8b4c8
000000000008b464	ldp	w10, w11, [x21]
000000000008b468	lsr	x12, x10, #1
000000000008b46c	cmp	x11, #0x0
000000000008b470	and	w13, w11, #0x1
000000000008b474	bfi	w13, w10, #1, #1
000000000008b478	ccmp	w13, #0x2, #0x0, ne
000000000008b47c	lsr	x10, x11, #1
000000000008b480	bfi	x10, x12, #31, #31
000000000008b484	add	x10, x10, x9
000000000008b488	add	x10, x10, #0x8
000000000008b48c	csel	x11, x10, x21, eq
000000000008b490	ldp	w10, w11, [x11]
000000000008b494	and	w11, w11, #0x1
000000000008b498	bfi	w11, w10, #1, #1
000000000008b49c	cbnz	w11, 0x8b4c8
000000000008b4a0	lsr	w10, w10, #1
000000000008b4a4	add	w11, w10, #0x1e
000000000008b4a8	cmp	w11, w20
000000000008b4ac	b.lt	0x8b4c8
000000000008b4b0	sub	x9, x9, #0x8
000000000008b4b4	cmp	w10, w20
000000000008b4b8	b.gt	0x8b45c
000000000008b4bc	str	w8, [x19]
000000000008b4c0	mov	w0, #0x1
000000000008b4c4	b	0x8b4d4
000000000008b4c8	mov	w0, #0x0
000000000008b4cc	b	0x8b4d4
000000000008b4d0	str	wzr, [x19]
000000000008b4d4	ldp	x29, x30, [sp, #0x50]
000000000008b4d8	ldp	x20, x19, [sp, #0x40]
000000000008b4dc	ldp	x22, x21, [sp, #0x30]
000000000008b4e0	ldp	x24, x23, [sp, #0x20]
000000000008b4e4	ldp	x26, x25, [sp, #0x10]
000000000008b4e8	add	sp, sp, #0x60
000000000008b4ec	ret
```

### `csFlexSet::InsertUnit(int)`

- **符号原名**：`__ZN9csFlexSet10InsertUnitEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：115 行

```asm
000000000008dd8c	sub	sp, sp, #0x60
000000000008dd90	stp	x26, x25, [sp, #0x10]
000000000008dd94	stp	x24, x23, [sp, #0x20]
000000000008dd98	stp	x22, x21, [sp, #0x30]
000000000008dd9c	stp	x20, x19, [sp, #0x40]
000000000008dda0	stp	x29, x30, [sp, #0x50]
000000000008dda4	add	x29, sp, #0x50
000000000008dda8	mov	x20, x1
000000000008ddac	mov	x19, x0
000000000008ddb0	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008ddb4	mov	x21, x0
000000000008ddb8	ldp	w8, w9, [x19]
000000000008ddbc	and	w10, w9, #0x1
000000000008ddc0	bfi	w10, w8, #1, #1
000000000008ddc4	cmp	w10, #0x2
000000000008ddc8	ccmp	w9, #0x0, #0x4, eq
000000000008ddcc	b.ne	0x8ddd8
000000000008ddd0	mov	x24, #0x0
000000000008ddd4	b	0x8de68
000000000008ddd8	lsr	x8, x8, #1
000000000008dddc	lsr	x24, x9, #1
000000000008dde0	bfi	x24, x8, #31, #31
000000000008dde4	ldr	x8, [x24]
000000000008dde8	lsr	x9, x8, #59
000000000008ddec	ubfx	x8, x8, #32, #27
000000000008ddf0	mov	w10, #-0x1
000000000008ddf4	lsl	w10, w10, w9
000000000008ddf8	cmp	w9, #0x1d
000000000008ddfc	csinv	w8, w8, w10, hi
000000000008de00	cmp	w8, w21
000000000008de04	b.le	0x8de68
000000000008de08	add	x9, x24, #0x8
000000000008de0c	add	x8, x9, w21, sxtw #3
000000000008de10	cmp	w21, w20
000000000008de14	b.eq	0x8de48
000000000008de18	sxtw	x11, w21
000000000008de1c	sxtw	x10, w20
000000000008de20	add	x9, x9, w20, sxtw #3
000000000008de24	lsl	x12, x10, #3
000000000008de28	mov	x10, x8
000000000008de2c	sub	x11, x12, x11, lsl #3
000000000008de30	ldr	x12, [x10, #-0x8]!
000000000008de34	str	x12, [x8]
000000000008de38	mov	x8, x10
000000000008de3c	adds	x11, x11, #0x8
000000000008de40	b.ne	0x8de30
000000000008de44	mov	x8, x9
000000000008de48	str	xzr, [x8]
000000000008de4c	ldr	x8, [x24]
000000000008de50	mov	x9, #0x100000000
000000000008de54	add	x9, x8, x9
000000000008de58	lsr	x9, x9, #32
000000000008de5c	bfi	x8, x9, #32, #27
000000000008de60	str	x8, [x24]
000000000008de64	b	0x8df1c
000000000008de68	add	w1, w21, #0x1
000000000008de6c	str	xzr, [sp, #0x8]
000000000008de70	add	x0, sp, #0x8
000000000008de74	mov	w2, #0x0
000000000008de78	bl	__ZN9csFlexSet8AllocateEib
000000000008de7c	mov	x22, x0
000000000008de80	ldp	w8, w9, [x19]
000000000008de84	lsr	x10, x8, #1
000000000008de88	cmp	x9, #0x0
000000000008de8c	and	w11, w9, #0x1
000000000008de90	bfi	w11, w8, #1, #1
000000000008de94	ccmp	w11, #0x2, #0x0, ne
000000000008de98	lsr	x8, x9, #1
000000000008de9c	bfi	x8, x10, #31, #31
000000000008dea0	add	x8, x8, #0x8
000000000008dea4	csel	x23, x8, x19, eq
000000000008dea8	cbz	w20, 0x8dec8
000000000008deac	mov	x8, x20
000000000008deb0	sxtw	x25, w8
000000000008deb4	sbfiz	x2, x8, #3, #32
000000000008deb8	mov	x0, x22
000000000008debc	mov	x1, x23
000000000008dec0	bl	0x889688 ; symbol stub for: _memcpy
000000000008dec4	b	0x8decc
000000000008dec8	mov	x25, #0x0
000000000008decc	add	x8, x22, x25, lsl #3
000000000008ded0	str	xzr, [x8]
000000000008ded4	cmp	w21, w20
000000000008ded8	b.eq	0x8def0
000000000008dedc	sub	w9, w21, w20
000000000008dee0	add	x0, x8, #0x8
000000000008dee4	add	x1, x23, x25, lsl #3
000000000008dee8	sbfiz	x2, x9, #3, #32
000000000008deec	bl	0x889688 ; symbol stub for: _memcpy
000000000008def0	cbz	x24, 0x8defc
000000000008def4	ldr	x8, [x24]
000000000008def8	stur	w8, [x22, #-0x8]
000000000008defc	mov	x0, x19
000000000008df00	bl	__ZN9csFlexSet10DeallocateEv
000000000008df04	ldr	x8, [x19]
000000000008df08	ldr	x9, [sp, #0x8]
000000000008df0c	str	x9, [x19]
000000000008df10	str	x8, [sp, #0x8]
000000000008df14	add	x0, sp, #0x8
000000000008df18	bl	__ZN9csFlexSet10DeallocateEv
000000000008df1c	ldp	x29, x30, [sp, #0x50]
000000000008df20	ldp	x20, x19, [sp, #0x40]
000000000008df24	ldp	x22, x21, [sp, #0x30]
000000000008df28	ldp	x24, x23, [sp, #0x20]
000000000008df2c	ldp	x26, x25, [sp, #0x10]
000000000008df30	add	sp, sp, #0x60
000000000008df34	ret
000000000008df38	bl	___clang_call_terminate
000000000008df3c	b	0x8df40
000000000008df40	mov	x19, x0
000000000008df44	add	x0, sp, #0x8
000000000008df48	bl	__ZN9csFlexSet10DeallocateEv
000000000008df4c	mov	x0, x19
000000000008df50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000008df54	bl	___clang_call_terminate
```

### `csFlexSet::ClearRange(int, int)`

- **符号原名**：`__ZN9csFlexSet10ClearRangeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
000000000008e2d8	cmp	w1, w2
000000000008e2dc	b.gt	0x8e470
000000000008e2e0	sub	sp, sp, #0x40
000000000008e2e4	stp	x22, x21, [sp, #0x10]
000000000008e2e8	stp	x20, x19, [sp, #0x20]
000000000008e2ec	stp	x29, x30, [sp, #0x30]
000000000008e2f0	add	x29, sp, #0x30
000000000008e2f4	mov	x20, x2
000000000008e2f8	mov	x21, x1
000000000008e2fc	mov	x19, x0
000000000008e300	bl	__ZNK9csFlexSet12ModifiedSizeEv
000000000008e304	add	x2, sp, #0xc
000000000008e308	mov	x0, x19
000000000008e30c	mov	x1, x21
000000000008e310	mov	w3, #0x0
000000000008e314	mov	w4, #0x0
000000000008e318	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008e31c	mov	x22, x0
000000000008e320	add	x2, sp, #0x8
000000000008e324	mov	x0, x19
000000000008e328	mov	x1, x20
000000000008e32c	mov	w3, #0x0
000000000008e330	mov	w4, #0x0
000000000008e334	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008e338	cbz	w0, 0x8e398
000000000008e33c	ldrsw	x8, [sp, #0x8]
000000000008e340	ldp	w9, w10, [x19]
000000000008e344	lsr	x11, x9, #1
000000000008e348	cmp	x10, #0x0
000000000008e34c	and	w12, w10, #0x1
000000000008e350	bfi	w12, w9, #1, #1
000000000008e354	ccmp	w12, #0x2, #0x0, ne
000000000008e358	lsr	x9, x10, #1
000000000008e35c	bfi	x9, x11, #31, #31
000000000008e360	add	x8, x9, x8, lsl #3
000000000008e364	add	x8, x8, #0x8
000000000008e368	csel	x0, x8, x19, eq
000000000008e36c	mov	x3, sp
000000000008e370	mov	x1, x21
000000000008e374	mov	x2, x20
000000000008e378	bl	__ZN9csFlexSet8FlexUnit10ClearRangeEiiRS0_
000000000008e37c	cmp	w0, #0x2
000000000008e380	b.eq	0x8e408
000000000008e384	cmp	w0, #0x1
000000000008e388	b.ne	0x8e398
000000000008e38c	ldr	w8, [sp, #0x8]
000000000008e390	add	w8, w8, #0x1
000000000008e394	str	w8, [sp, #0x8]
000000000008e398	tbz	w22, #0x0, 0x8e420
000000000008e39c	ldrsw	x8, [sp, #0xc]
000000000008e3a0	ldp	w9, w10, [x19]
000000000008e3a4	lsr	x11, x9, #1
000000000008e3a8	cmp	x10, #0x0
000000000008e3ac	and	w12, w10, #0x1
000000000008e3b0	bfi	w12, w9, #1, #1
000000000008e3b4	ccmp	w12, #0x2, #0x0, ne
000000000008e3b8	lsr	x9, x10, #1
000000000008e3bc	bfi	x9, x11, #31, #31
000000000008e3c0	add	x8, x9, x8, lsl #3
000000000008e3c4	add	x8, x8, #0x8
000000000008e3c8	csel	x0, x8, x19, eq
000000000008e3cc	mov	x3, sp
000000000008e3d0	mov	x1, x21
000000000008e3d4	mov	x2, x20
000000000008e3d8	bl	__ZN9csFlexSet8FlexUnit10ClearRangeEiiRS0_
000000000008e3dc	cmp	w0, #0x1
000000000008e3e0	b.eq	0x8e428
000000000008e3e4	cmp	w0, #0x2
000000000008e3e8	b.ne	0x8e440
000000000008e3ec	ldr	w20, [sp, #0xc]
000000000008e3f0	add	w1, w20, #0x1
000000000008e3f4	mov	x2, sp
000000000008e3f8	mov	x0, x19
000000000008e3fc	bl	__ZN9csFlexSet10InsertUnitEiRKNS_8FlexUnitE
000000000008e400	add	w1, w20, #0x2
000000000008e404	b	0x8e448
000000000008e408	ldr	w8, [sp, #0x8]
000000000008e40c	add	w1, w8, #0x1
000000000008e410	mov	x2, sp
000000000008e414	mov	x0, x19
000000000008e418	bl	__ZN9csFlexSet10InsertUnitEiRKNS_8FlexUnitE
000000000008e41c	tbnz	w22, #0x0, 0x8e39c
000000000008e420	ldr	w1, [sp, #0xc]
000000000008e424	b	0x8e448
000000000008e428	ldp	w8, w1, [sp, #0x8]
000000000008e42c	cmp	w1, w8
000000000008e430	b.ne	0x8e448
000000000008e434	add	w8, w1, #0x1
000000000008e438	str	w8, [sp, #0x8]
000000000008e43c	b	0x8e448
000000000008e440	ldr	w8, [sp, #0xc]
000000000008e444	add	w1, w8, #0x1
000000000008e448	ldr	w8, [sp, #0x8]
000000000008e44c	sub	w2, w8, w1
000000000008e450	cmp	w2, #0x1
000000000008e454	b.lt	0x8e460
000000000008e458	mov	x0, x19
000000000008e45c	bl	__ZN9csFlexSet10DeleteUnitEii
000000000008e460	ldp	x29, x30, [sp, #0x30]
000000000008e464	ldp	x20, x19, [sp, #0x20]
000000000008e468	ldp	x22, x21, [sp, #0x10]
000000000008e46c	add	sp, sp, #0x40
000000000008e470	ret
```

### `csFlexSet::FlexUnit::ClearRange(int, int, csFlexSet::FlexUnit&)`

- **符号原名**：`__ZN9csFlexSet8FlexUnit10ClearRangeEiiRS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
000000000008e474	stp	x20, x19, [sp, #-0x20]!
000000000008e478	stp	x29, x30, [sp, #0x10]
000000000008e47c	add	x29, sp, #0x10
000000000008e480	cmp	w2, w1
000000000008e484	b.ge	0x8e498
000000000008e488	mov	w0, #0x0
000000000008e48c	ldp	x29, x30, [sp, #0x10]
000000000008e490	ldp	x20, x19, [sp], #0x20
000000000008e494	ret
000000000008e498	mov	x19, x0
000000000008e49c	ldp	w8, w9, [x0]
000000000008e4a0	and	w10, w9, #0x1
000000000008e4a4	mov	x11, x10
000000000008e4a8	bfi	w11, w8, #1, #1
000000000008e4ac	mov	w12, #0x4
000000000008e4b0	mov	w13, #0x2
000000000008e4b4	cmp	w9, #0x0
000000000008e4b8	csel	w12, w13, w12, eq
000000000008e4bc	cmp	w11, #0x2
000000000008e4c0	csel	w11, w12, w11, eq
000000000008e4c4	cbz	w11, 0x8e50c
000000000008e4c8	cmp	w11, #0x1
000000000008e4cc	b.eq	0x8e53c
000000000008e4d0	cmp	w11, #0x3
000000000008e4d4	b.ne	0x8e59c
000000000008e4d8	lsr	w10, w9, #1
000000000008e4dc	cmp	w10, w1
000000000008e4e0	b.lt	0x8e488
000000000008e4e4	lsr	w11, w8, #1
000000000008e4e8	cmp	w11, w2
000000000008e4ec	b.gt	0x8e488
000000000008e4f0	cmp	w11, w1
000000000008e4f4	b.ge	0x8e5d0
000000000008e4f8	cmp	w10, w2
000000000008e4fc	b.gt	0x8e488
000000000008e500	mov	w0, #0x0
000000000008e504	orr	w8, w8, #0x1
000000000008e508	b	0x8e5e0
000000000008e50c	lsr	w8, w8, #1
000000000008e510	cmp	w8, w1
000000000008e514	csel	w1, w8, w1, gt
000000000008e518	add	w8, w8, #0x1e
000000000008e51c	cmp	w8, w2
000000000008e520	csel	w2, w8, w2, lt
000000000008e524	mov	x0, x19
000000000008e528	bl	__ZN9csFlexSet8FlexUnit17Bitmap_ClearRangeEii
000000000008e52c	ldr	w8, [x19, #0x4]
000000000008e530	cmp	w8, #0x2
000000000008e534	cset	w0, lo
000000000008e538	b	0x8e48c
000000000008e53c	lsr	w9, w9, #1
000000000008e540	cmp	w9, w1
000000000008e544	b.lt	0x8e488
000000000008e548	lsr	w11, w8, #1
000000000008e54c	cmp	w11, w2
000000000008e550	b.gt	0x8e488
000000000008e554	cmp	w11, w1
000000000008e558	b.ge	0x8e5b4
000000000008e55c	cmp	w9, w2
000000000008e560	b.le	0x8e5f0
000000000008e564	ldr	w8, [x3, #0x4]
000000000008e568	orr	w8, w8, #0x1
000000000008e56c	lsl	w9, w2, #1
000000000008e570	add	w9, w9, #0x2
000000000008e574	stp	w9, w8, [x3]
000000000008e578	ldr	w8, [x19, #0x4]
000000000008e57c	orr	w8, w8, #0x1
000000000008e580	str	w8, [x3, #0x4]
000000000008e584	ldr	w8, [x19, #0x4]
000000000008e588	bfi	w8, w1, #1, #31
000000000008e58c	sub	w8, w8, #0x2
000000000008e590	str	w8, [x19, #0x4]
000000000008e594	mov	w0, #0x2
000000000008e598	b	0x8e48c
000000000008e59c	lsr	w8, w8, #1
000000000008e5a0	cmp	w8, w2
000000000008e5a4	cset	w9, le
000000000008e5a8	cmp	w8, w1
000000000008e5ac	csel	w0, wzr, w9, lt
000000000008e5b0	b	0x8e48c
000000000008e5b4	cmp	w9, w2
000000000008e5b8	b.le	0x8e5e8
000000000008e5bc	mov	w0, #0x0
000000000008e5c0	bfi	w8, w2, #1, #31
000000000008e5c4	add	w8, w8, #0x2
000000000008e5c8	str	w8, [x19]
000000000008e5cc	b	0x8e48c
000000000008e5d0	cmp	w10, w2
000000000008e5d4	b.le	0x8e5e8
000000000008e5d8	mov	w0, #0x0
000000000008e5dc	orr	w8, w9, #0x1
000000000008e5e0	stp	w8, wzr, [x19]
000000000008e5e4	b	0x8e48c
000000000008e5e8	mov	w0, #0x1
000000000008e5ec	b	0x8e48c
000000000008e5f0	mov	w0, #0x0
000000000008e5f4	bfi	w10, w1, #1, #31
000000000008e5f8	sub	w8, w10, #0x2
000000000008e5fc	str	w8, [x19, #0x4]
000000000008e600	b	0x8e48c
```

### `csFlexSet::ClearOutsideOfRange(int, int)`

- **符号原名**：`__ZN9csFlexSet19ClearOutsideOfRangeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
000000000008dff4	sub	sp, sp, #0x40
000000000008dff8	stp	x22, x21, [sp, #0x10]
000000000008dffc	stp	x20, x19, [sp, #0x20]
000000000008e000	stp	x29, x30, [sp, #0x30]
000000000008e004	add	x29, sp, #0x30
000000000008e008	mov	x20, x2
000000000008e00c	mov	x21, x1
000000000008e010	mov	x19, x0
000000000008e014	bl	__ZNK9csFlexSet12ModifiedSizeEv
000000000008e018	add	x2, sp, #0x8
000000000008e01c	mov	x0, x19
000000000008e020	mov	x1, x20
000000000008e024	mov	w3, #0x0
000000000008e028	mov	w4, #0x0
000000000008e02c	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008e030	cbz	w0, 0x8e0a8
000000000008e034	ldrsw	x8, [sp, #0x8]
000000000008e038	ldp	w9, w10, [x19]
000000000008e03c	lsr	x11, x9, #1
000000000008e040	cmp	x10, #0x0
000000000008e044	and	w12, w10, #0x1
000000000008e048	bfi	w12, w9, #1, #1
000000000008e04c	ccmp	w12, #0x2, #0x0, ne
000000000008e050	lsr	x9, x10, #1
000000000008e054	bfi	x9, x11, #31, #31
000000000008e058	add	x8, x9, x8, lsl #3
000000000008e05c	add	x8, x8, #0x8
000000000008e060	csel	x0, x8, x19, eq
000000000008e064	mov	x3, sp
000000000008e068	mov	x1, x21
000000000008e06c	mov	x2, x20
000000000008e070	bl	__ZN9csFlexSet8FlexUnit19ClearOutsideOfRangeEiiRS0_
000000000008e074	cmp	w0, #0x2
000000000008e078	b.eq	0x8e08c
000000000008e07c	cbnz	w0, 0x8e0a8
000000000008e080	ldr	w8, [sp, #0x8]
000000000008e084	add	w8, w8, #0x1
000000000008e088	b	0x8e0a4
000000000008e08c	ldr	w22, [sp, #0x8]
000000000008e090	add	w1, w22, #0x1
000000000008e094	mov	x2, sp
000000000008e098	mov	x0, x19
000000000008e09c	bl	__ZN9csFlexSet10InsertUnitEiRKNS_8FlexUnitE
000000000008e0a0	add	w8, w22, #0x2
000000000008e0a4	str	w8, [sp, #0x8]
000000000008e0a8	ldr	w22, [sp, #0x8]
000000000008e0ac	mov	x0, x19
000000000008e0b0	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008e0b4	sub	w2, w0, w22
000000000008e0b8	mov	x0, x19
000000000008e0bc	mov	x1, x22
000000000008e0c0	bl	__ZN9csFlexSet10DeleteUnitEii
000000000008e0c4	add	x2, sp, #0xc
000000000008e0c8	mov	x0, x19
000000000008e0cc	mov	x1, x21
000000000008e0d0	mov	w3, #0x0
000000000008e0d4	mov	w4, #0x0
000000000008e0d8	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008e0dc	cbz	w0, 0x8e154
000000000008e0e0	ldrsw	x8, [sp, #0xc]
000000000008e0e4	ldp	w9, w10, [x19]
000000000008e0e8	lsr	x11, x9, #1
000000000008e0ec	cmp	x10, #0x0
000000000008e0f0	and	w12, w10, #0x1
000000000008e0f4	bfi	w12, w9, #1, #1
000000000008e0f8	ccmp	w12, #0x2, #0x0, ne
000000000008e0fc	lsr	x9, x10, #1
000000000008e100	bfi	x9, x11, #31, #31
000000000008e104	add	x8, x9, x8, lsl #3
000000000008e108	add	x8, x8, #0x8
000000000008e10c	csel	x0, x8, x19, eq
000000000008e110	mov	x3, sp
000000000008e114	mov	x1, x21
000000000008e118	mov	x2, x20
000000000008e11c	bl	__ZN9csFlexSet8FlexUnit19ClearOutsideOfRangeEiiRS0_
000000000008e120	cmp	w0, #0x2
000000000008e124	b.eq	0x8e140
000000000008e128	cmp	w0, #0x1
000000000008e12c	b.ne	0x8e154
000000000008e130	ldr	w8, [sp, #0xc]
000000000008e134	add	w8, w8, #0x1
000000000008e138	str	w8, [sp, #0xc]
000000000008e13c	b	0x8e154
000000000008e140	ldr	w8, [sp, #0xc]
000000000008e144	add	w1, w8, #0x1
000000000008e148	mov	x2, sp
000000000008e14c	mov	x0, x19
000000000008e150	bl	__ZN9csFlexSet10InsertUnitEiRKNS_8FlexUnitE
000000000008e154	ldr	w2, [sp, #0xc]
000000000008e158	mov	x0, x19
000000000008e15c	mov	w1, #0x0
000000000008e160	bl	__ZN9csFlexSet10DeleteUnitEii
000000000008e164	ldp	x29, x30, [sp, #0x30]
000000000008e168	ldp	x20, x19, [sp, #0x20]
000000000008e16c	ldp	x22, x21, [sp, #0x10]
000000000008e170	add	sp, sp, #0x40
000000000008e174	ret
```

### `csFlexSet::NextMem_Priv(int, int, int&) const`

- **符号原名**：`__ZNK9csFlexSet12NextMem_PrivEiiRi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
000000000008d4b4	sxtw	x8, w2
000000000008d4b8	sbfiz	x9, x2, #3, #32
000000000008d4bc	add	x9, x9, #0x8
000000000008d4c0	mov	w10, #0x4
000000000008d4c4	mov	w11, #0x2
000000000008d4c8	ldp	w12, w13, [x0]
000000000008d4cc	and	w14, w13, #0x1
000000000008d4d0	bfi	w14, w12, #1, #1
000000000008d4d4	cmp	w14, #0x2
000000000008d4d8	ccmp	w13, #0x0, #0x4, eq
000000000008d4dc	b.ne	0x8d4f4
000000000008d4e0	ldr	x12, [x0]
000000000008d4e4	cmp	x12, #0x0
000000000008d4e8	cset	w13, ne
000000000008d4ec	mov	x12, x0
000000000008d4f0	b	0x8d50c
000000000008d4f4	lsr	x12, x12, #1
000000000008d4f8	lsr	x14, x13, #1
000000000008d4fc	bfi	x14, x12, #31, #31
000000000008d500	ldr	w12, [x14, #0x4]
000000000008d504	and	x13, x12, #0x7ffffff
000000000008d508	add	x12, x14, x9
000000000008d50c	cmp	x13, x8
000000000008d510	b.le	0x8d590
000000000008d514	str	w8, [x3]
000000000008d518	ldp	w14, w13, [x12]
000000000008d51c	and	w15, w13, #0x1
000000000008d520	bfi	w15, w14, #1, #1
000000000008d524	cmp	w13, #0x0
000000000008d528	csel	w16, w11, w10, eq
000000000008d52c	cmp	w15, #0x2
000000000008d530	csel	w15, w16, w15, eq
000000000008d534	cbnz	w15, 0x8d568
000000000008d538	lsr	w15, w14, #1
000000000008d53c	add	w12, w1, #0x1
000000000008d540	cmp	w12, w14, lsr #1
000000000008d544	csinc	w12, w15, w1, le
000000000008d548	sub	w14, w12, w14, lsr #1
000000000008d54c	lsr	w13, w13, #1
000000000008d550	lsr	w13, w13, w14
000000000008d554	cbnz	w13, 0x8d5e8
000000000008d558	add	w1, w15, #0x1e
000000000008d55c	add	x8, x8, #0x1
000000000008d560	add	x9, x9, #0x8
000000000008d564	b	0x8d4c8
000000000008d568	cmp	w15, #0x1
000000000008d56c	b.eq	0x8d59c
000000000008d570	cmp	w15, #0x3
000000000008d574	b.eq	0x8d5c8
000000000008d578	cmp	w15, #0x2
000000000008d57c	b.ne	0x8d594
000000000008d580	add	w8, w8, #0x1
000000000008d584	str	w8, [x3]
000000000008d588	ldr	w8, [x12]
000000000008d58c	b	0x8d5e0
000000000008d590	str	wzr, [x3]
000000000008d594	mov	w0, #-0x1
000000000008d598	ret
000000000008d59c	lsr	w9, w14, #1
000000000008d5a0	sub	w9, w9, #0x1
000000000008d5a4	cmp	w9, w1
000000000008d5a8	csel	w9, w9, w1, gt
000000000008d5ac	add	w0, w9, #0x1
000000000008d5b0	cmp	w0, w13, lsr #1
000000000008d5b4	b.ne	0x8d620
000000000008d5b8	lsr	w0, w13, #1
000000000008d5bc	add	w8, w8, #0x1
000000000008d5c0	str	w8, [x3]
000000000008d5c4	ret
000000000008d5c8	lsr	w0, w14, #1
000000000008d5cc	cmp	w0, w1
000000000008d5d0	b.gt	0x8d620
000000000008d5d4	add	w8, w8, #0x1
000000000008d5d8	str	w8, [x3]
000000000008d5dc	ldr	w8, [x12, #0x4]
000000000008d5e0	lsr	w0, w8, #1
000000000008d5e4	ret
000000000008d5e8	mov	w9, #0x0
000000000008d5ec	tbnz	w13, #0x0, 0x8d604
000000000008d5f0	mov	x10, x13
000000000008d5f4	mov	x11, x10
000000000008d5f8	add	w9, w9, #0x1
000000000008d5fc	lsr	w10, w10, #1
000000000008d600	tbz	w11, #0x1, 0x8d5f4
000000000008d604	mov	w10, #-0x1
000000000008d608	lsl	w10, w10, w9
000000000008d60c	cmn	w10, w13
000000000008d610	b.ne	0x8d61c
000000000008d614	add	w8, w8, #0x1
000000000008d618	str	w8, [x3]
000000000008d61c	add	w0, w9, w12
000000000008d620	ret
```

### `csFlexSet::IsValid(bool) const`

- **符号原名**：`__ZNK9csFlexSet7IsValidEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
0000000000089d54	sub	sp, sp, #0x50
0000000000089d58	stp	x24, x23, [sp, #0x10]
0000000000089d5c	stp	x22, x21, [sp, #0x20]
0000000000089d60	stp	x20, x19, [sp, #0x30]
0000000000089d64	stp	x29, x30, [sp, #0x40]
0000000000089d68	add	x29, sp, #0x40
0000000000089d6c	ldr	x8, [x0]
0000000000089d70	cbz	x8, 0x89e70
0000000000089d74	mov	x20, x1
0000000000089d78	mov	x19, x0
0000000000089d7c	bl	__ZNK9csFlexSet8NumUnitsEv
0000000000089d80	cbz	w0, 0x89e70
0000000000089d84	ldp	w8, w9, [x19]
0000000000089d88	and	w10, w9, #0x1
0000000000089d8c	bfi	w10, w8, #1, #1
0000000000089d90	cmp	w10, #0x2
0000000000089d94	ccmp	w9, #0x0, #0x4, eq
0000000000089d98	b.ne	0x89db8
0000000000089d9c	mov	x0, x19
0000000000089da0	ldp	x29, x30, [sp, #0x40]
0000000000089da4	ldp	x20, x19, [sp, #0x30]
0000000000089da8	ldp	x22, x21, [sp, #0x20]
0000000000089dac	ldp	x24, x23, [sp, #0x10]
0000000000089db0	add	sp, sp, #0x50
0000000000089db4	b	__ZNK9csFlexSet8FlexUnit7IsValidEv
0000000000089db8	lsr	x10, x8, #1
0000000000089dbc	lsr	x8, x9, #1
0000000000089dc0	bfi	x8, x10, #31, #31
0000000000089dc4	ldr	x10, [x8]
0000000000089dc8	cmn	w10, #0x1
0000000000089dcc	b.lt	0x89e78
0000000000089dd0	ubfx	x9, x10, #32, #27
0000000000089dd4	lsr	x10, x10, #59
0000000000089dd8	mov	w11, #-0x1
0000000000089ddc	lsl	w11, w11, w10
0000000000089de0	mvn	w11, w11
0000000000089de4	cmp	w10, #0x1d
0000000000089de8	ccmp	w9, w11, #0x4, ls
0000000000089dec	b.gt	0x89e78
0000000000089df0	cbz	w9, 0x89e60
0000000000089df4	add	x21, x8, #0x8
0000000000089df8	mov	w22, w9
0000000000089dfc	mov	w23, #-0x1
0000000000089e00	ldp	w8, w9, [x21]
0000000000089e04	and	w10, w9, #0x1
0000000000089e08	bfi	w10, w8, #1, #1
0000000000089e0c	cmp	w10, #0x2
0000000000089e10	ccmp	w9, #0x0, #0x4, eq
0000000000089e14	b.ne	0x89e78
0000000000089e18	ldr	x8, [x21]
0000000000089e1c	cbnz	x8, 0x89e24
0000000000089e20	tbnz	w20, #0x0, 0x89e54
0000000000089e24	mov	x0, x21
0000000000089e28	bl	__ZNK9csFlexSet8FlexUnit7IsValidEv
0000000000089e2c	cbz	w0, 0x89e7c
0000000000089e30	add	x1, sp, #0xc
0000000000089e34	add	x2, sp, #0x8
0000000000089e38	mov	x0, x21
0000000000089e3c	mov	w3, #0x1
0000000000089e40	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
0000000000089e44	ldr	w8, [sp, #0xc]
0000000000089e48	cmp	w8, w23
0000000000089e4c	b.le	0x89e78
0000000000089e50	ldr	w23, [sp, #0x8]
0000000000089e54	add	x21, x21, #0x8
0000000000089e58	subs	x22, x22, #0x1
0000000000089e5c	b.ne	0x89e00
0000000000089e60	tbnz	w20, #0x0, 0x89e70
0000000000089e64	mov	x0, x19
0000000000089e68	bl	__ZNK9csFlexSet27DiagnosticTesting_CheckSizeEv
0000000000089e6c	cbz	w0, 0x89e7c
0000000000089e70	mov	w0, #0x1
0000000000089e74	b	0x89e7c
0000000000089e78	mov	w0, #0x0
0000000000089e7c	ldp	x29, x30, [sp, #0x40]
0000000000089e80	ldp	x20, x19, [sp, #0x30]
0000000000089e84	ldp	x22, x21, [sp, #0x20]
0000000000089e88	ldp	x24, x23, [sp, #0x10]
0000000000089e8c	add	sp, sp, #0x50
0000000000089e90	ret
```

### `csFlexSet::FlexUnit::Normalize_Unit(csFlexSet::FlexUnit::NormType)`

- **符号原名**：`__ZN9csFlexSet8FlexUnit14Normalize_UnitENS0_8NormTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
000000000008e88c	ldp	w8, w12, [x0]
000000000008e890	lsr	w9, w8, #1
000000000008e894	lsr	w10, w12, #1
000000000008e898	and	w11, w12, #0x1
000000000008e89c	mov	x13, x11
000000000008e8a0	bfi	w13, w8, #1, #1
000000000008e8a4	mov	w14, #0x4
000000000008e8a8	mov	w15, #0x2
000000000008e8ac	cmp	w12, #0x0
000000000008e8b0	csel	w14, w15, w14, eq
000000000008e8b4	cmp	w13, #0x2
000000000008e8b8	csel	w13, w14, w13, eq
000000000008e8bc	cbz	w13, 0x8e8f0
000000000008e8c0	cmp	w13, #0x1
000000000008e8c4	b.eq	0x8e918
000000000008e8c8	cmp	w13, #0x3
000000000008e8cc	b.ne	0x8e984
000000000008e8d0	cmp	w9, w10
000000000008e8d4	b.eq	0x8e920
000000000008e8d8	cbnz	w1, 0x8e984
000000000008e8dc	sub	w10, w10, #0x1
000000000008e8e0	cmp	w9, w10
000000000008e8e4	b.ne	0x8e984
000000000008e8e8	and	w8, w8, #0xfffffffe
000000000008e8ec	b	0x8e940
000000000008e8f0	cmp	w12, #0x2
000000000008e8f4	b.lo	0x8e984
000000000008e8f8	tbnz	w12, #0x1, 0x8e94c
000000000008e8fc	mov	w12, #0x0
000000000008e900	mov	x13, x10
000000000008e904	mov	x14, x13
000000000008e908	add	w12, w12, #0x1
000000000008e90c	lsr	w13, w13, #1
000000000008e910	tbz	w14, #0x1, 0x8e904
000000000008e914	b	0x8e954
000000000008e918	cmp	w9, w10
000000000008e91c	b.ne	0x8e92c
000000000008e920	orr	w8, w8, #0x1
000000000008e924	stp	w8, wzr, [x0]
000000000008e928	ret
000000000008e92c	cbz	w1, 0x8e984
000000000008e930	sub	w10, w10, #0x1
000000000008e934	cmp	w9, w10
000000000008e938	b.ne	0x8e984
000000000008e93c	orr	w8, w8, #0x1
000000000008e940	orr	w9, w12, #0x1
000000000008e944	stp	w8, w9, [x0]
000000000008e948	ret
000000000008e94c	mov	w12, #0x0
000000000008e950	mov	x13, x10
000000000008e954	sub	w14, w12, #0x1
000000000008e958	tbz	w13, #0x0, 0x8e96c
000000000008e95c	mov	x15, x13
000000000008e960	add	w14, w14, #0x1
000000000008e964	lsr	w13, w13, #1
000000000008e968	tbnz	w15, #0x1, 0x8e95c
000000000008e96c	cbz	w13, 0x8e988
000000000008e970	cbz	w12, 0x8e984
000000000008e974	lsr	w9, w10, w12
000000000008e978	bfi	w11, w9, #1, #31
000000000008e97c	add	w8, w8, w12, lsl #1
000000000008e980	stp	w8, w11, [x0]
000000000008e984	ret
000000000008e988	add	w8, w12, w9
000000000008e98c	lsl	w8, w8, #1
000000000008e990	subs	w10, w14, w12
000000000008e994	b.eq	0x8e920
000000000008e998	add	w9, w14, w9
000000000008e99c	lsl	w9, w9, #1
000000000008e9a0	cbz	w1, 0x8e9b0
000000000008e9a4	cmp	w10, #0x1
000000000008e9a8	b.ne	0x8e9b0
000000000008e9ac	orr	w8, w8, #0x1
000000000008e9b0	orr	w9, w9, #0x1
000000000008e9b4	b	0x8e944
```

### `csFlexSet::ReallocateMinimumSpace()`

- **符号原名**：`__ZN9csFlexSet22ReallocateMinimumSpaceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
000000000008e764	sub	sp, sp, #0x30
000000000008e768	stp	x20, x19, [sp, #0x10]
000000000008e76c	stp	x29, x30, [sp, #0x20]
000000000008e770	add	x29, sp, #0x20
000000000008e774	mov	x19, x0
000000000008e778	ldp	w8, w9, [x0]
000000000008e77c	lsr	x8, x8, #1
000000000008e780	lsr	x20, x9, #1
000000000008e784	bfi	x20, x8, #31, #31
000000000008e788	ldr	x8, [x20]
000000000008e78c	lsr	x9, x8, #59
000000000008e790	cmp	w9, #0x1e
000000000008e794	b.lo	0x8e7a4
000000000008e798	cmp	w9, #0x1f
000000000008e79c	b.eq	0x8e7d4
000000000008e7a0	b	0x8e85c
000000000008e7a4	mov	w10, #-0x1
000000000008e7a8	lsl	w9, w10, w9
000000000008e7ac	mvn	w9, w9
000000000008e7b0	ubfx	x8, x8, #32, #27
000000000008e7b4	scvtf	d0, w8
000000000008e7b8	adrp	x10, 2251 ; 0x959000
000000000008e7bc	ldr	d1, [x10, #0x550]
000000000008e7c0	fmul	d0, d0, d1
000000000008e7c4	fcvtzs	w10, d0
000000000008e7c8	sub	w8, w9, w8
000000000008e7cc	cmp	w8, w10
000000000008e7d0	b.le	0x8e85c
000000000008e7d4	str	xzr, [sp, #0x8]
000000000008e7d8	ldr	w8, [x20, #0x4]
000000000008e7dc	and	w1, w8, #0x7ffffff
000000000008e7e0	add	x0, sp, #0x8
000000000008e7e4	mov	w2, #0x1
000000000008e7e8	bl	__ZN9csFlexSet8AllocateEib
000000000008e7ec	ldp	w8, w9, [x19]
000000000008e7f0	lsr	x10, x8, #1
000000000008e7f4	cmp	x9, #0x0
000000000008e7f8	and	w11, w9, #0x1
000000000008e7fc	bfi	w11, w8, #1, #1
000000000008e800	ccmp	w11, #0x2, #0x0, ne
000000000008e804	lsr	x8, x9, #1
000000000008e808	bfi	x8, x10, #31, #31
000000000008e80c	add	x8, x8, #0x8
000000000008e810	csel	x1, x8, x19, eq
000000000008e814	ldr	x8, [x20]
000000000008e818	lsr	x8, x8, #29
000000000008e81c	and	x2, x8, #0x3ffffff8
000000000008e820	bl	0x889688 ; symbol stub for: _memcpy
000000000008e824	ldr	x8, [x20]
000000000008e828	ldp	w9, w10, [sp, #0x8]
000000000008e82c	lsr	x9, x9, #1
000000000008e830	lsr	x10, x10, #1
000000000008e834	bfi	x10, x9, #31, #31
000000000008e838	str	w8, [x10]
000000000008e83c	mov	x0, x19
000000000008e840	bl	__ZN9csFlexSet10DeallocateEv
000000000008e844	ldr	x8, [x19]
000000000008e848	ldr	x9, [sp, #0x8]
000000000008e84c	str	x9, [x19]
000000000008e850	str	x8, [sp, #0x8]
000000000008e854	add	x0, sp, #0x8
000000000008e858	bl	__ZN9csFlexSet10DeallocateEv
000000000008e85c	ldp	x29, x30, [sp, #0x20]
000000000008e860	ldp	x20, x19, [sp, #0x10]
000000000008e864	add	sp, sp, #0x30
000000000008e868	ret
000000000008e86c	bl	___clang_call_terminate
000000000008e870	b	0x8e874
000000000008e874	mov	x19, x0
000000000008e878	add	x0, sp, #0x8
000000000008e87c	bl	__ZN9csFlexSet10DeallocateEv
000000000008e880	mov	x0, x19
000000000008e884	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000008e888	bl	___clang_call_terminate
```

### `csFlexSet::FlexUnit::TryToInclude(int, bool&)`

- **符号原名**：`__ZN9csFlexSet8FlexUnit12TryToIncludeEiRb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
0000000000088778	stp	x29, x30, [sp, #-0x10]!
000000000008877c	mov	x29, sp
0000000000088780	mov	w9, #0x1
0000000000088784	strb	w9, [x2]
0000000000088788	ldp	w10, w11, [x0]
000000000008878c	and	w9, w11, #0x1
0000000000088790	mov	x12, x9
0000000000088794	bfi	w12, w10, #1, #1
0000000000088798	mov	w13, #0x4
000000000008879c	mov	w14, #0x2
00000000000887a0	cmp	w11, #0x0
00000000000887a4	csel	w13, w14, w13, eq
00000000000887a8	cmp	w12, #0x2
00000000000887ac	csel	w12, w13, w12, eq
00000000000887b0	cmp	w12, #0x3
00000000000887b4	b.hi	0x88874
00000000000887b8	mov	x8, x1
00000000000887bc	adrp	x13, 2257 ; 0x959000
00000000000887c0	add	x13, x13, #0x4bc
00000000000887c4	adr	x14, #16
00000000000887c8	ldrb	w15, [x13, x12]
00000000000887cc	add	x14, x14, x15, lsl #2
00000000000887d0	br	x14
00000000000887d4	mov	x1, x8
00000000000887d8	ldp	x29, x30, [sp], #0x10
00000000000887dc	b	__ZN9csFlexSet8FlexUnit26Bitmap_TryToIncludeElementEiRb
00000000000887e0	cmp	w8, w10, lsr #1
00000000000887e4	b.eq	0x8886c
00000000000887e8	strb	wzr, [x2]
00000000000887ec	mov	w1, #0x2
00000000000887f0	mov	x2, x8
00000000000887f4	bl	__ZN9csFlexSet8FlexUnit23ConvertSingletToDoubletENS0_11WhichVal_SDEi
00000000000887f8	b	0x8886c
00000000000887fc	mov	w9, #0x1
0000000000088800	cmp	w8, w10, lsr #1
0000000000088804	b.eq	0x88878
0000000000088808	lsr	w10, w11, #1
000000000008880c	cmp	w10, w8
0000000000088810	b.eq	0x88878
0000000000088814	strb	wzr, [x2]
0000000000088818	mov	x1, x8
000000000008881c	ldp	x29, x30, [sp], #0x10
0000000000088820	b	__ZN9csFlexSet8FlexUnit40Doublet_ConvertToBitmapIfSupportsElementEi
0000000000088824	lsr	w12, w10, #1
0000000000088828	lsr	w11, w11, #1
000000000008882c	cmp	w12, w8
0000000000088830	b.gt	0x8883c
0000000000088834	cmp	w11, w8
0000000000088838	b.ge	0x8886c
000000000008883c	strb	wzr, [x2]
0000000000088840	sub	w12, w12, #0x1
0000000000088844	cmp	w12, w8
0000000000088848	b.ne	0x88858
000000000008884c	bfi	w10, w8, #1, #31
0000000000088850	str	w10, [x0]
0000000000088854	b	0x8886c
0000000000088858	add	w10, w11, #0x1
000000000008885c	cmp	w10, w8
0000000000088860	b.ne	0x88874
0000000000088864	bfi	w9, w8, #1, #31
0000000000088868	str	w9, [x0, #0x4]
000000000008886c	mov	w9, #0x1
0000000000088870	b	0x88878
0000000000088874	mov	w9, #0x0
0000000000088878	mov	x0, x9
000000000008887c	ldp	x29, x30, [sp], #0x10
0000000000088880	ret
```

### `csFlexSet::Compact(bool) const`

- **符号原名**：`__ZNK9csFlexSet7CompactEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
000000000008e9b8	stp	x22, x21, [sp, #-0x30]!
000000000008e9bc	stp	x20, x19, [sp, #0x10]
000000000008e9c0	stp	x29, x30, [sp, #0x20]
000000000008e9c4	add	x29, sp, #0x20
000000000008e9c8	mov	x21, x1
000000000008e9cc	mov	x19, x0
000000000008e9d0	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008e9d4	cbz	w0, 0x8ea4c
000000000008e9d8	mov	x20, x0
000000000008e9dc	cmp	w0, #0x1
000000000008e9e0	b.gt	0x8e9e8
000000000008e9e4	cbz	w21, 0x8ea64
000000000008e9e8	mov	x0, x19
000000000008e9ec	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008e9f0	mov	x22, x0
000000000008e9f4	ldp	w8, w9, [x19]
000000000008e9f8	lsr	x10, x8, #1
000000000008e9fc	cmp	x9, #0x0
000000000008ea00	and	w11, w9, #0x1
000000000008ea04	bfi	w11, w8, #1, #1
000000000008ea08	ccmp	w11, #0x2, #0x0, ne
000000000008ea0c	lsr	x8, x9, #1
000000000008ea10	bfi	x8, x10, #31, #31
000000000008ea14	add	x8, x8, #0x8
000000000008ea18	csel	x21, x8, x19, eq
000000000008ea1c	mov	x0, x21
000000000008ea20	mov	x1, x20
000000000008ea24	bl	__ZN9csFlexSet24CompactAndNormalize_PrivEPNS_8FlexUnitEi
000000000008ea28	cmp	w0, w22
000000000008ea2c	b.ge	0x8ea64
000000000008ea30	cmp	w0, #0x1
000000000008ea34	b.ne	0x8ea88
000000000008ea38	ldr	x20, [x21]
000000000008ea3c	mov	x0, x19
000000000008ea40	bl	__ZN9csFlexSet10DeallocateEv
000000000008ea44	str	x20, [x19]
000000000008ea48	b	0x8ea64
000000000008ea4c	ldp	w8, w9, [x19]
000000000008ea50	and	w10, w9, #0x1
000000000008ea54	bfi	w10, w8, #1, #1
000000000008ea58	cmp	w10, #0x2
000000000008ea5c	ccmp	w9, #0x0, #0x4, eq
000000000008ea60	b.ne	0x8ea74
000000000008ea64	ldp	x29, x30, [sp, #0x20]
000000000008ea68	ldp	x20, x19, [sp, #0x10]
000000000008ea6c	ldp	x22, x21, [sp], #0x30
000000000008ea70	ret
000000000008ea74	mov	x0, x19
000000000008ea78	ldp	x29, x30, [sp, #0x20]
000000000008ea7c	ldp	x20, x19, [sp, #0x10]
000000000008ea80	ldp	x22, x21, [sp], #0x30
000000000008ea84	b	__ZN9csFlexSet10DeallocateEv
000000000008ea88	ldp	w8, w9, [x19]
000000000008ea8c	lsr	x8, x8, #1
000000000008ea90	lsr	x9, x9, #1
000000000008ea94	bfi	x9, x8, #31, #31
000000000008ea98	ldr	x8, [x9]
000000000008ea9c	and	w10, w0, #0x7ffffff
000000000008eaa0	bfi	x8, x10, #32, #27
000000000008eaa4	str	x8, [x9]
000000000008eaa8	mov	x0, x19
000000000008eaac	ldp	x29, x30, [sp, #0x20]
000000000008eab0	ldp	x20, x19, [sp, #0x10]
000000000008eab4	ldp	x22, x21, [sp], #0x30
000000000008eab8	b	__ZN9csFlexSet22ReallocateMinimumSpaceEv
```

### `csFlexSet::LastMem() const`

- **符号原名**：`__ZNK9csFlexSet7LastMemEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000008ccb8	stp	x20, x19, [sp, #-0x20]!
000000000008ccbc	stp	x29, x30, [sp, #0x10]
000000000008ccc0	add	x29, sp, #0x10
000000000008ccc4	ldr	x8, [x0]
000000000008ccc8	cbz	x8, 0x8cd74
000000000008cccc	mov	x19, x0
000000000008ccd0	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008ccd4	cbz	w0, 0x8cd74
000000000008ccd8	mov	x0, x19
000000000008ccdc	bl	__ZNK9csFlexSet8NumUnitsEv
000000000008cce0	sub	w8, w0, #0x1
000000000008cce4	ldp	w9, w10, [x19]
000000000008cce8	lsr	x11, x9, #1
000000000008ccec	cmp	x10, #0x0
000000000008ccf0	and	w12, w10, #0x1
000000000008ccf4	bfi	w12, w9, #1, #1
000000000008ccf8	ccmp	w12, #0x2, #0x0, ne
000000000008ccfc	lsr	x9, x10, #1
000000000008cd00	bfi	x9, x11, #31, #31
000000000008cd04	add	x8, x9, w8, sxtw #3
000000000008cd08	add	x8, x8, #0x8
000000000008cd0c	csel	x9, x8, x19, eq
000000000008cd10	ldp	w8, w9, [x9]
000000000008cd14	and	w10, w9, #0x1
000000000008cd18	bfi	w10, w8, #1, #1
000000000008cd1c	mov	w11, #0x4
000000000008cd20	mov	w12, #0x2
000000000008cd24	cmp	w9, #0x0
000000000008cd28	csel	w11, w12, w11, eq
000000000008cd2c	cmp	w10, #0x2
000000000008cd30	csel	w10, w11, w10, eq
000000000008cd34	cmp	w10, #0x3
000000000008cd38	b.hi	0x8cd74
000000000008cd3c	adrp	x11, 2253 ; 0x959000
000000000008cd40	add	x11, x11, #0x4e4
000000000008cd44	adr	x12, #16
000000000008cd48	ldrb	w13, [x11, x10]
000000000008cd4c	add	x12, x12, x13, lsl #2
000000000008cd50	br	x12
000000000008cd54	lsr	w0, w9, #1
000000000008cd58	b	0x8cd78
000000000008cd5c	lsr	w9, w9, #1
000000000008cd60	cbz	w9, 0x8cd74
000000000008cd64	cmp	w9, #0x1
000000000008cd68	b.ne	0x8cd8c
000000000008cd6c	mov	w10, #0x0
000000000008cd70	b	0x8cda4
000000000008cd74	mov	w0, #-0x1
000000000008cd78	ldp	x29, x30, [sp, #0x10]
000000000008cd7c	ldp	x20, x19, [sp], #0x20
000000000008cd80	ret
000000000008cd84	lsr	w0, w8, #1
000000000008cd88	b	0x8cd78
000000000008cd8c	mov	w10, #0x0
000000000008cd90	lsr	w11, w9, #1
000000000008cd94	add	w10, w10, #0x1
000000000008cd98	cmp	w9, #0x3
000000000008cd9c	mov	x9, x11
000000000008cda0	b.hi	0x8cd90
000000000008cda4	add	w0, w10, w8, lsr #1
000000000008cda8	b	0x8cd78
```

### `csFlexSet::FlexUnit::GetRange(int&, int&, bool) const`

- **符号原名**：`__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
00000000000885cc	ldr	w8, [x0]
00000000000885d0	lsr	w8, w8, #1
00000000000885d4	str	w8, [x1]
00000000000885d8	ldp	w8, w9, [x0]
00000000000885dc	and	w10, w9, #0x1
00000000000885e0	bfi	w10, w8, #1, #1
00000000000885e4	mov	w11, #0x4
00000000000885e8	mov	w12, #0x2
00000000000885ec	cmp	w9, #0x0
00000000000885f0	csel	w11, w12, w11, eq
00000000000885f4	cmp	w10, #0x2
00000000000885f8	csel	w10, w11, w10, eq
00000000000885fc	cmp	w10, #0x3
0000000000088600	b.hi	0x886b4
0000000000088604	adrp	x11, 2257 ; 0x959000
0000000000088608	add	x11, x11, #0x4b8
000000000008860c	adr	x12, #16
0000000000088610	ldrb	w13, [x11, x10]
0000000000088614	add	x12, x12, x13, lsl #2
0000000000088618	br	x12
000000000008861c	lsr	w8, w9, #1
0000000000088620	b	0x886b0
0000000000088624	cbz	w3, 0x88640
0000000000088628	cmp	w9, #0x2
000000000008862c	b.hs	0x8864c
0000000000088630	mov	w8, #-0x1
0000000000088634	b	0x88668
0000000000088638	lsr	w8, w8, #1
000000000008863c	b	0x886b0
0000000000088640	lsr	w8, w8, #1
0000000000088644	add	w8, w8, #0x1e
0000000000088648	b	0x886b0
000000000008864c	mov	w10, #0x0
0000000000088650	tbnz	w9, #0x1, 0x88664
0000000000088654	mov	x11, x9
0000000000088658	lsr	w9, w9, #1
000000000008865c	add	w10, w10, #0x1
0000000000088660	tbz	w11, #0x2, 0x88654
0000000000088664	add	w8, w10, w8, lsr #1
0000000000088668	str	w8, [x1]
000000000008866c	ldr	w8, [x0, #0x4]
0000000000088670	lsr	w8, w8, #1
0000000000088674	cbz	w8, 0x88688
0000000000088678	cmp	w8, #0x1
000000000008867c	b.ne	0x88690
0000000000088680	mov	w9, #0x0
0000000000088684	b	0x886a8
0000000000088688	mov	w8, #-0x1
000000000008868c	b	0x886b0
0000000000088690	mov	w9, #0x0
0000000000088694	lsr	w10, w8, #1
0000000000088698	add	w9, w9, #0x1
000000000008869c	cmp	w8, #0x3
00000000000886a0	mov	x8, x10
00000000000886a4	b.hi	0x88694
00000000000886a8	ldr	w8, [x0]
00000000000886ac	add	w8, w9, w8, lsr #1
00000000000886b0	str	w8, [x2]
00000000000886b4	ret
```

### `csFlexSet::IsMem(int) const`

- **符号原名**：`__ZNK9csFlexSet5IsMemEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
000000000008d130	cmn	w1, #0x1
000000000008d134	b.eq	0x8d1e4
000000000008d138	sub	sp, sp, #0x30
000000000008d13c	stp	x20, x19, [sp, #0x10]
000000000008d140	stp	x29, x30, [sp, #0x20]
000000000008d144	add	x29, sp, #0x20
000000000008d148	mov	x19, x1
000000000008d14c	mov	x20, x0
000000000008d150	add	x2, sp, #0xc
000000000008d154	mov	w3, #0x0
000000000008d158	mov	w4, #0x0
000000000008d15c	bl	__ZNK9csFlexSet19FindUnitSpanningBitEiRiNS_8SpanTypeEi
000000000008d160	mov	x8, x0
000000000008d164	mov	w0, #0x0
000000000008d168	cbz	w8, 0x8d208
000000000008d16c	ldrsw	x8, [sp, #0xc]
000000000008d170	ldp	w9, w10, [x20]
000000000008d174	lsr	x11, x9, #1
000000000008d178	cmp	x10, #0x0
000000000008d17c	and	w12, w10, #0x1
000000000008d180	bfi	w12, w9, #1, #1
000000000008d184	ccmp	w12, #0x2, #0x0, ne
000000000008d188	lsr	x9, x10, #1
000000000008d18c	bfi	x9, x11, #31, #31
000000000008d190	add	x8, x9, x8, lsl #3
000000000008d194	add	x8, x8, #0x8
000000000008d198	csel	x9, x8, x20, eq
000000000008d19c	ldp	w8, w9, [x9]
000000000008d1a0	and	w10, w9, #0x1
000000000008d1a4	bfi	w10, w8, #1, #1
000000000008d1a8	mov	w11, #0x4
000000000008d1ac	mov	w12, #0x2
000000000008d1b0	cmp	w9, #0x0
000000000008d1b4	csel	w11, w12, w11, eq
000000000008d1b8	cmp	w10, #0x2
000000000008d1bc	csel	w10, w11, w10, eq
000000000008d1c0	cbz	w10, 0x8d1f8
000000000008d1c4	cmp	w10, #0x2
000000000008d1c8	b.eq	0x8d1ec
000000000008d1cc	cmp	w10, #0x3
000000000008d1d0	b.ne	0x8d1dc
000000000008d1d4	cmp	w19, w9, lsr #1
000000000008d1d8	b.ne	0x8d1ec
000000000008d1dc	mov	w0, #0x1
000000000008d1e0	b	0x8d208
000000000008d1e4	mov	w0, #0x0
000000000008d1e8	ret
000000000008d1ec	cmp	w19, w8, lsr #1
000000000008d1f0	cset	w0, eq
000000000008d1f4	b	0x8d208
000000000008d1f8	sub	w8, w19, w8, lsr #1
000000000008d1fc	lsr	w9, w9, #1
000000000008d200	lsr	w8, w9, w8
000000000008d204	and	w0, w8, #0x1
000000000008d208	ldp	x29, x30, [sp, #0x20]
000000000008d20c	ldp	x20, x19, [sp, #0x10]
000000000008d210	add	sp, sp, #0x30
000000000008d214	ret
```

### `csFlexSet::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK9csFlexSet4DumpERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
0000000000089784	sub	sp, sp, #0x40
0000000000089788	stp	x20, x19, [sp, #0x20]
000000000008978c	stp	x29, x30, [sp, #0x30]
0000000000089790	add	x29, sp, #0x30
0000000000089794	mov	x19, x1
0000000000089798	mov	x20, sp
000000000008979c	mov	x8, sp
00000000000897a0	bl	__ZNK9csFlexSet9SetToTextEv
00000000000897a4	ldrb	w8, [sp, #0x17]
00000000000897a8	sxtb	w9, w8
00000000000897ac	ldp	x10, x11, [sp]
00000000000897b0	cmp	w9, #0x0
00000000000897b4	csel	x1, x10, x20, lt
00000000000897b8	csel	x2, x11, x8, lt
00000000000897bc	mov	x0, x19
00000000000897c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000897c4	mov	x19, x0
00000000000897c8	ldr	x8, [x0]
00000000000897cc	ldur	x8, [x8, #-0x18]
00000000000897d0	add	x0, x0, x8
00000000000897d4	add	x8, sp, #0x18
00000000000897d8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000897dc	adrp	x1, 2331 ; 0x9a4000
00000000000897e0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000897e4	add	x0, sp, #0x18
00000000000897e8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000897ec	ldr	x8, [x0]
00000000000897f0	ldr	x8, [x8, #0x38]
00000000000897f4	mov	w1, #0xa
00000000000897f8	blr	x8
00000000000897fc	mov	x20, x0
0000000000089800	add	x0, sp, #0x18
0000000000089804	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000089808	mov	x0, x19
000000000008980c	mov	x1, x20
0000000000089810	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000089814	mov	x0, x19
0000000000089818	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000008981c	ldrsb	w8, [sp, #0x17]
0000000000089820	tbz	w8, #0x1f, 0x8982c
0000000000089824	ldr	x0, [sp]
0000000000089828	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008982c	ldp	x29, x30, [sp, #0x30]
0000000000089830	ldp	x20, x19, [sp, #0x20]
0000000000089834	add	sp, sp, #0x40
0000000000089838	ret
000000000008983c	mov	x19, x0
0000000000089840	add	x0, sp, #0x18
0000000000089844	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000089848	b	0x89850
000000000008984c	mov	x19, x0
0000000000089850	ldrsb	w8, [sp, #0x17]
0000000000089854	tbz	w8, #0x1f, 0x89860
0000000000089858	ldr	x0, [sp]
000000000008985c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000089860	mov	x0, x19
0000000000089864	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csFlexSet::FlexUnit::SimplifyUnitBySplitting(csFlexSet::FlexUnit&, csFlexSet::FlexUnit&, int, int&)`

- **符号原名**：`__ZN9csFlexSet8FlexUnit23SimplifyUnitBySplittingERS0_S1_iRi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000008c718	ldp	w8, w9, [x1]
000000000008c71c	and	w10, w9, #0x1
000000000008c720	bfi	w10, w8, #1, #1
000000000008c724	mov	w8, #0x4
000000000008c728	mov	w11, #0x2
000000000008c72c	cmp	w9, #0x0
000000000008c730	csel	w8, w11, w8, eq
000000000008c734	cmp	w10, #0x2
000000000008c738	csel	w8, w8, w10, eq
000000000008c73c	cbz	w8, 0x8c768
000000000008c740	cmp	w8, #0x3
000000000008c744	b.ne	0x8c788
000000000008c748	ldr	w8, [x1, #0x4]
000000000008c74c	orr	w8, w8, #0x1
000000000008c750	stp	w8, wzr, [x2]
000000000008c754	ldr	w8, [x1]
000000000008c758	orr	w8, w8, #0x1
000000000008c75c	stp	w8, wzr, [x1]
000000000008c760	str	w3, [x4]
000000000008c764	b	0x8c7f4
000000000008c768	ldr	x9, [x1]
000000000008c76c	str	x9, [x2]
000000000008c770	ldr	w10, [x1, #0x4]
000000000008c774	lsr	x8, x9, #32
000000000008c778	cmp	w10, #0x2
000000000008c77c	b.hs	0x8c790
000000000008c780	mov	w10, #-0x1
000000000008c784	b	0x8c7b0
000000000008c788	mov	w0, #0x0
000000000008c78c	ret
000000000008c790	mov	w11, #0x0
000000000008c794	tbnz	w10, #0x1, 0x8c7a8
000000000008c798	mov	x12, x10
000000000008c79c	lsr	w10, w10, #1
000000000008c7a0	add	w11, w11, #0x1
000000000008c7a4	tbz	w12, #0x2, 0x8c798
000000000008c7a8	ldr	w10, [x1]
000000000008c7ac	add	w10, w11, w10, lsr #1
000000000008c7b0	sub	w9, w10, w9, lsr #1
000000000008c7b4	mov	w0, #0x1
000000000008c7b8	lsl	w9, w0, w9
000000000008c7bc	mvn	w9, w9
000000000008c7c0	mov	w11, #0x1
000000000008c7c4	bfi	w11, w9, #1, #31
000000000008c7c8	and	w8, w11, w8
000000000008c7cc	str	w8, [x2, #0x4]
000000000008c7d0	mov	w8, #0x1
000000000008c7d4	bfi	w8, w10, #1, #31
000000000008c7d8	stp	w8, wzr, [x1]
000000000008c7dc	str	w3, [x4]
000000000008c7e0	ldr	w8, [x2, #0x4]
000000000008c7e4	cmp	w8, #0x1
000000000008c7e8	b.hi	0x8c7f8
000000000008c7ec	mov	x8, #0x3fffffffffffffff
000000000008c7f0	str	x8, [x2]
000000000008c7f4	mov	w0, #0x1
000000000008c7f8	ret
```

### `csFlexSet::Allocate(int, bool)`

- **符号原名**：`__ZN9csFlexSet8AllocateEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
000000000008d84c	stp	x22, x21, [sp, #-0x30]!
000000000008d850	stp	x20, x19, [sp, #0x10]
000000000008d854	stp	x29, x30, [sp, #0x20]
000000000008d858	add	x29, sp, #0x20
000000000008d85c	mov	w8, #0x20000000
000000000008d860	cmp	w1, w8
000000000008d864	b.ge	0x8d8e8
000000000008d868	mov	x20, x1
000000000008d86c	mov	x19, x0
000000000008d870	add	w8, w1, #0x1
000000000008d874	tbz	w2, #0x0, 0x8d880
000000000008d878	mov	x21, #-0x1000000000000000
000000000008d87c	b	0x8d8a8
000000000008d880	mov	w9, #0x0
000000000008d884	cbz	w8, 0x8d89c
000000000008d888	asr	w10, w8, #1
000000000008d88c	add	w9, w9, #0x1
000000000008d890	cmp	w8, #0x1
000000000008d894	mov	x8, x10
000000000008d898	b.hi	0x8d888
000000000008d89c	mov	w8, #0x1
000000000008d8a0	lsl	w8, w8, w9
000000000008d8a4	lsl	x21, x9, #59
000000000008d8a8	sbfiz	x9, x8, #3, #32
000000000008d8ac	cmp	w8, #0x0
000000000008d8b0	csinv	x0, x9, xzr, ge
000000000008d8b4	bl	0x88928c ; symbol stub for: __Znam
000000000008d8b8	and	w8, w20, #0x7ffffff
000000000008d8bc	orr	x8, x21, x8, lsl #32
000000000008d8c0	orr	x8, x8, #0xffffffff
000000000008d8c4	lsr	x9, x0, #30
000000000008d8c8	lsl	w10, w0, #1
000000000008d8cc	str	x8, [x0], #0x8
000000000008d8d0	orr	w8, w9, #0x1
000000000008d8d4	stp	w8, w10, [x19]
000000000008d8d8	ldp	x29, x30, [sp, #0x20]
000000000008d8dc	ldp	x20, x19, [sp, #0x10]
000000000008d8e0	ldp	x22, x21, [sp], #0x30
000000000008d8e4	ret
000000000008d8e8	mov	w0, #0x10
000000000008d8ec	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000008d8f0	mov	x19, x0
000000000008d8f4	adrp	x1, 2186 ; 0x917000
000000000008d8f8	add	x1, x1, #0x83e ; literal pool for: "Flex#Units"
000000000008d8fc	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000008d900	adrp	x1, 2327 ; 0x9a4000
000000000008d904	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000008d908	adrp	x2, 2327 ; 0x9a4000
000000000008d90c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000008d910	mov	x0, x19
000000000008d914	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000008d918	mov	x20, x0
000000000008d91c	mov	x0, x19
000000000008d920	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000008d924	mov	x0, x20
000000000008d928	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csFlexSet::FlexUnit::Bitmap_TryToIncludeElement(int, bool&)`

- **符号原名**：`__ZN9csFlexSet8FlexUnit26Bitmap_TryToIncludeElementEiRb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
0000000000088954	ldr	w8, [x0, #0x4]
0000000000088958	lsr	w9, w8, #1
000000000008895c	cbz	w9, 0x88970
0000000000088960	cmp	w9, #0x1
0000000000088964	b.ne	0x88980
0000000000088968	mov	w11, #0x0
000000000008896c	b	0x8899c
0000000000088970	ldr	w10, [x0]
0000000000088974	lsr	w12, w10, #1
0000000000088978	mov	w11, #-0x1
000000000008897c	b	0x889a8
0000000000088980	mov	w11, #0x0
0000000000088984	mov	x10, x9
0000000000088988	lsr	w12, w10, #1
000000000008898c	add	w11, w11, #0x1
0000000000088990	cmp	w10, #0x3
0000000000088994	mov	x10, x12
0000000000088998	b.hi	0x88988
000000000008899c	ldr	w10, [x0]
00000000000889a0	lsr	w12, w10, #1
00000000000889a4	add	w11, w11, w10, lsr #1
00000000000889a8	cmp	w11, w1
00000000000889ac	csel	w11, w11, w1, gt
00000000000889b0	cmp	w12, w1
00000000000889b4	csel	w13, w12, w1, lt
00000000000889b8	sub	w11, w11, w13
00000000000889bc	cmp	w11, #0x1e
00000000000889c0	b.gt	0x88a18
00000000000889c4	mov	w13, #0x1
00000000000889c8	strb	w13, [x2]
00000000000889cc	subs	w12, w1, w12
00000000000889d0	b.ge	0x889fc
00000000000889d4	lsr	w13, w9, w12
00000000000889d8	neg	w14, w12
00000000000889dc	lsl	w9, w9, w14
00000000000889e0	cmp	w12, #0x0
00000000000889e4	csel	w9, w9, w13, lt
00000000000889e8	bfi	w8, w9, #1, #31
00000000000889ec	add	w9, w10, w12, lsl #1
00000000000889f0	str	w9, [x0]
00000000000889f4	sub	w12, w1, w9, lsr #1
00000000000889f8	b	0x88a04
00000000000889fc	lsr	w9, w9, w12
0000000000088a00	tbnz	w9, #0x0, 0x88a18
0000000000088a04	strb	wzr, [x2]
0000000000088a08	mov	w9, #0x2
0000000000088a0c	lsl	w9, w9, w12
0000000000088a10	orr	w8, w9, w8
0000000000088a14	str	w8, [x0, #0x4]
0000000000088a18	cmp	w11, #0x1f
0000000000088a1c	cset	w0, lt
0000000000088a20	ret
```

### `csFlexSet::FlexUnit::Bitmap_DrawBitsFromRange(csFlexSet::FlexUnit&)`

- **符号原名**：`__ZN9csFlexSet8FlexUnit24Bitmap_DrawBitsFromRangeERS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
000000000008f4b8	ldr	w8, [x0]
000000000008f4bc	lsr	w11, w8, #1
000000000008f4c0	add	w8, w11, #0x1e
000000000008f4c4	ldp	w9, w10, [x1]
000000000008f4c8	lsr	w10, w10, #1
000000000008f4cc	cmp	w10, w8
000000000008f4d0	csel	w8, w10, w8, lo
000000000008f4d4	lsr	w12, w9, #1
000000000008f4d8	cmp	w12, w8
000000000008f4dc	b.hi	0x8f570
000000000008f4e0	mov	w9, #0x0
000000000008f4e4	add	x13, x0, #0x4
000000000008f4e8	sub	w10, w8, w12
000000000008f4ec	dup.4s	v0, w10
000000000008f4f0	add	w10, w10, #0x4
000000000008f4f4	and	w10, w10, #0xfffffffc
000000000008f4f8	movi.2d	v1, #0000000000000000
000000000008f4fc	ld1.s	{ v1 }[0], [x13]
000000000008f500	dup.4s	v3, w12
000000000008f504	adrp	x12, 2250 ; 0x959000
000000000008f508	ldr	q2, [x12, #0x530]
000000000008f50c	add.4s	v3, v3, v2
000000000008f510	dup.4s	v4, w11
000000000008f514	movi.4s	v5, #0x2
000000000008f518	movi.4s	v6, #0x4
000000000008f51c	mov.16b	v7, v1
000000000008f520	sub.4s	v1, v3, v4
000000000008f524	ushl.4s	v1, v5, v1
000000000008f528	orr.16b	v1, v1, v7
000000000008f52c	add	w9, w9, #0x4
000000000008f530	add.4s	v3, v3, v6
000000000008f534	cmp	w10, w9
000000000008f538	b.ne	0x8f51c
000000000008f53c	sub	w9, w9, #0x4
000000000008f540	dup.4s	v3, w9
000000000008f544	orr.16b	v2, v3, v2
000000000008f548	cmhi.4s	v0, v2, v0
000000000008f54c	bsl.16b	v0, v7, v1
000000000008f550	ext.16b	v1, v0, v0, #0x8
000000000008f554	orr.8b	v0, v0, v1
000000000008f558	mov.s	w9, v0[1]
000000000008f55c	fmov	w10, s0
000000000008f560	orr	w9, w10, w9
000000000008f564	str	w9, [x0, #0x4]
000000000008f568	ldp	w9, w10, [x1]
000000000008f56c	lsr	w10, w10, #1
000000000008f570	bfi	w9, w8, #1, #31
000000000008f574	add	w9, w9, #0x2
000000000008f578	str	w9, [x1]
000000000008f57c	cmp	w8, w10
000000000008f580	cset	w0, eq
000000000008f584	ret
```

### `csFlexSet::FlexUnit::ClearOutsideOfRange(int, int, csFlexSet::FlexUnit&)`

- **符号原名**：`__ZN9csFlexSet8FlexUnit19ClearOutsideOfRangeEiiRS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
000000000008e1ac	sub	sp, sp, #0x40
000000000008e1b0	stp	x22, x21, [sp, #0x10]
000000000008e1b4	stp	x20, x19, [sp, #0x20]
000000000008e1b8	stp	x29, x30, [sp, #0x30]
000000000008e1bc	add	x29, sp, #0x30
000000000008e1c0	mov	x19, x3
000000000008e1c4	mov	x20, x2
000000000008e1c8	mov	x21, x0
000000000008e1cc	ldr	w8, [x0]
000000000008e1d0	lsr	w8, w8, #1
000000000008e1d4	sub	w2, w1, #0x1
000000000008e1d8	mov	x1, x8
000000000008e1dc	bl	__ZN9csFlexSet8FlexUnit10ClearRangeEiiRS0_
000000000008e1e0	cmp	w0, #0x2
000000000008e1e4	b.eq	0x8e224
000000000008e1e8	cbnz	w0, 0x8e25c
000000000008e1ec	mov	x1, sp
000000000008e1f0	add	x2, sp, #0xc
000000000008e1f4	mov	x0, x21
000000000008e1f8	mov	w3, #0x1
000000000008e1fc	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008e200	add	w1, w20, #0x1
000000000008e204	ldr	w2, [sp, #0xc]
000000000008e208	mov	x0, x21
000000000008e20c	mov	x3, x19
000000000008e210	ldp	x29, x30, [sp, #0x30]
000000000008e214	ldp	x20, x19, [sp, #0x20]
000000000008e218	ldp	x22, x21, [sp, #0x10]
000000000008e21c	add	sp, sp, #0x40
000000000008e220	b	__ZN9csFlexSet8FlexUnit10ClearRangeEiiRS0_
000000000008e224	add	x1, sp, #0xc
000000000008e228	add	x2, sp, #0x8
000000000008e22c	mov	x0, x21
000000000008e230	mov	w3, #0x1
000000000008e234	bl	__ZNK9csFlexSet8FlexUnit8GetRangeERiS1_b
000000000008e238	add	w1, w20, #0x1
000000000008e23c	ldr	w2, [sp, #0x8]
000000000008e240	mov	x3, sp
000000000008e244	mov	x0, x19
000000000008e248	bl	__ZN9csFlexSet8FlexUnit10ClearRangeEiiRS0_
000000000008e24c	cmp	w0, #0x0
000000000008e250	cset	w8, eq
000000000008e254	lsl	w0, w8, #1
000000000008e258	b	0x8e260
000000000008e25c	mov	w0, #0x1
000000000008e260	ldp	x29, x30, [sp, #0x30]
000000000008e264	ldp	x20, x19, [sp, #0x20]
000000000008e268	ldp	x22, x21, [sp, #0x10]
000000000008e26c	add	sp, sp, #0x40
000000000008e270	ret
```

### `csFlexSet::IncreaseCapacity(int, bool)`

- **符号原名**：`__ZN9csFlexSet16IncreaseCapacityEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
000000000008d92c	sub	sp, sp, #0x40
000000000008d930	stp	x22, x21, [sp, #0x10]
000000000008d934	stp	x20, x19, [sp, #0x20]
000000000008d938	stp	x29, x30, [sp, #0x30]
000000000008d93c	add	x29, sp, #0x30
000000000008d940	mov	x19, x0
000000000008d944	ldp	w21, w22, [x0]
000000000008d948	str	xzr, [sp, #0x8]
000000000008d94c	add	x0, sp, #0x8
000000000008d950	bl	__ZN9csFlexSet8AllocateEib
000000000008d954	mov	x20, x0
000000000008d958	lsr	x8, x21, #1
000000000008d95c	lsr	x21, x22, #1
000000000008d960	bfi	x21, x8, #31, #31
000000000008d964	add	x1, x21, #0x8
000000000008d968	ldr	x8, [x21]
000000000008d96c	lsr	x8, x8, #29
000000000008d970	and	x2, x8, #0x3ffffff8
000000000008d974	bl	0x889688 ; symbol stub for: _memcpy
000000000008d978	ldr	x8, [x21]
000000000008d97c	ldur	x9, [x20, #-0x8]
000000000008d980	lsr	x8, x8, #32
000000000008d984	bfi	x9, x8, #32, #27
000000000008d988	stur	x9, [x20, #-0x8]
000000000008d98c	ldr	w8, [x21]
000000000008d990	and	x9, x9, #0xffffffff00000000
000000000008d994	orr	x8, x9, x8
000000000008d998	stur	x8, [x20, #-0x8]
000000000008d99c	ldr	x8, [sp, #0x8]
000000000008d9a0	ldr	x9, [x19]
000000000008d9a4	str	x9, [sp, #0x8]
000000000008d9a8	str	x8, [x19]
000000000008d9ac	add	x0, sp, #0x8
000000000008d9b0	bl	__ZN9csFlexSet10DeallocateEv
000000000008d9b4	mov	x0, x20
000000000008d9b8	ldp	x29, x30, [sp, #0x30]
000000000008d9bc	ldp	x20, x19, [sp, #0x20]
000000000008d9c0	ldp	x22, x21, [sp, #0x10]
000000000008d9c4	add	sp, sp, #0x40
000000000008d9c8	ret
000000000008d9cc	bl	___clang_call_terminate
000000000008d9d0	mov	x19, x0
000000000008d9d4	add	x0, sp, #0x8
000000000008d9d8	bl	__ZN9csFlexSet10DeallocateEv
000000000008d9dc	mov	x0, x19
000000000008d9e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000008d9e4	bl	___clang_call_terminate
```

### `csFlexSet::FlexUnit::BitmapDensity() const`

- **符号原名**：`__ZNK9csFlexSet8FlexUnit13BitmapDensityEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000088490	stp	x20, x19, [sp, #-0x20]!
0000000000088494	stp	x29, x30, [sp, #0x10]
0000000000088498	add	x29, sp, #0x10
000000000008849c	mov	x19, x0
00000000000884a0	bl	__ZNK9csFlexSet8FlexUnit15NumBitsOnInUnitEv
00000000000884a4	cbz	w0, 0x884c4
00000000000884a8	ldr	w9, [x19, #0x4]
00000000000884ac	lsr	w8, w9, #1
00000000000884b0	cbz	w8, 0x884f0
00000000000884b4	cmp	w8, #0x1
00000000000884b8	b.ne	0x884cc
00000000000884bc	mov	w10, #0x0
00000000000884c0	b	0x884e4
00000000000884c4	movi	d0, #0000000000000000
00000000000884c8	b	0x88530
00000000000884cc	mov	w10, #0x0
00000000000884d0	lsr	w11, w8, #1
00000000000884d4	add	w10, w10, #0x1
00000000000884d8	cmp	w8, #0x3
00000000000884dc	mov	x8, x11
00000000000884e0	b.hi	0x884d0
00000000000884e4	ldr	w8, [x19]
00000000000884e8	add	w8, w10, w8, lsr #1
00000000000884ec	add	w8, w8, #0x1
00000000000884f0	cmp	w9, #0x2
00000000000884f4	b.hs	0x88500
00000000000884f8	mov	w9, #0x1
00000000000884fc	b	0x88520
0000000000088500	mov	w10, #0x0
0000000000088504	tbnz	w9, #0x1, 0x88518
0000000000088508	mov	x11, x9
000000000008850c	lsr	w9, w9, #1
0000000000088510	sub	w10, w10, #0x1
0000000000088514	tbz	w11, #0x2, 0x88508
0000000000088518	ldr	w9, [x19]
000000000008851c	sub	w9, w10, w9, lsr #1
0000000000088520	add	w8, w8, w9
0000000000088524	scvtf	d0, w0
0000000000088528	scvtf	d1, w8
000000000008852c	fdiv	d0, d0, d1
0000000000088530	ldp	x29, x30, [sp, #0x10]
0000000000088534	ldp	x20, x19, [sp], #0x20
0000000000088538	ret
```

### `csFlexSet::FillRange(int, int)`

- **符号原名**：`__ZN9csFlexSet9FillRangeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000008e604	sub	sp, sp, #0x40
000000000008e608	stp	x22, x21, [sp, #0x10]
000000000008e60c	stp	x20, x19, [sp, #0x20]
000000000008e610	stp	x29, x30, [sp, #0x30]
000000000008e614	add	x29, sp, #0x30
000000000008e618	subs	w8, w2, w1
000000000008e61c	b.mi	0x8e680
000000000008e620	mov	x20, x1
000000000008e624	mov	x19, x0
000000000008e628	cmp	w8, #0x1c
000000000008e62c	b.hi	0x8e65c
000000000008e630	cmp	w2, w20
000000000008e634	b.lt	0x8e680
000000000008e638	add	w21, w2, #0x1
000000000008e63c	mov	x0, x19
000000000008e640	mov	x1, x20
000000000008e644	mov	w2, #0x0
000000000008e648	bl	__ZN9csFlexSet16On_WithStartUnitEii
000000000008e64c	add	w20, w20, #0x1
000000000008e650	cmp	w21, w20
000000000008e654	b.ne	0x8e63c
000000000008e658	b	0x8e680
000000000008e65c	lsl	w8, w20, #1
000000000008e660	mov	w9, #0x1
000000000008e664	bfi	w9, w2, #1, #31
000000000008e668	stp	w8, w9, [sp, #0x8]
000000000008e66c	add	x1, sp, #0x8
000000000008e670	mov	x0, x19
000000000008e674	bl	__ZN9csFlexSetoRERKS_
000000000008e678	add	x0, sp, #0x8
000000000008e67c	bl	__ZN9csFlexSet10DeallocateEv
000000000008e680	ldp	x29, x30, [sp, #0x30]
000000000008e684	ldp	x20, x19, [sp, #0x20]
000000000008e688	ldp	x22, x21, [sp, #0x10]
000000000008e68c	add	sp, sp, #0x40
000000000008e690	ret
000000000008e694	bl	___clang_call_terminate
000000000008e698	mov	x19, x0
000000000008e69c	add	x0, sp, #0x8
000000000008e6a0	bl	__ZN9csFlexSet10DeallocateEv
000000000008e6a4	mov	x0, x19
000000000008e6a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000008e6ac	bl	___clang_call_terminate
```

### `csFlexSet::FirstMem_Priv(int) const`

- **符号原名**：`__ZNK9csFlexSet13FirstMem_PrivEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000008d37c	ldp	w8, w9, [x0]
000000000008d380	lsr	x10, x8, #1
000000000008d384	cmp	x9, #0x0
000000000008d388	and	w11, w9, #0x1
000000000008d38c	bfi	w11, w8, #1, #1
000000000008d390	ccmp	w11, #0x2, #0x0, ne
000000000008d394	lsr	x8, x9, #1
000000000008d398	bfi	x8, x10, #31, #31
000000000008d39c	add	x8, x8, w1, sxtw #3
000000000008d3a0	add	x8, x8, #0x8
000000000008d3a4	csel	x8, x8, x0, eq
000000000008d3a8	ldp	w9, w8, [x8]
000000000008d3ac	and	w10, w8, #0x1
000000000008d3b0	bfi	w10, w9, #1, #1
000000000008d3b4	mov	w11, #0x4
000000000008d3b8	mov	w12, #0x2
000000000008d3bc	cmp	w8, #0x0
000000000008d3c0	csel	w11, w12, w11, eq
000000000008d3c4	cmp	w10, #0x2
000000000008d3c8	csel	w10, w11, w10, eq
000000000008d3cc	sub	w11, w10, #0x1
000000000008d3d0	cmp	w11, #0x3
000000000008d3d4	b.hs	0x8d3e0
000000000008d3d8	lsr	w0, w9, #1
000000000008d3dc	ret
000000000008d3e0	cbnz	w10, 0x8d3f8
000000000008d3e4	lsr	w9, w9, #1
000000000008d3e8	cmp	w8, #0x2
000000000008d3ec	b.hs	0x8d400
000000000008d3f0	mov	w10, #-0x1
000000000008d3f4	b	0x8d418
000000000008d3f8	mov	w0, #-0x1
000000000008d3fc	ret
000000000008d400	mov	w10, #0x0
000000000008d404	tbnz	w8, #0x1, 0x8d418
000000000008d408	mov	x11, x8
000000000008d40c	lsr	w8, w8, #1
000000000008d410	add	w10, w10, #0x1
000000000008d414	tbz	w11, #0x2, 0x8d408
000000000008d418	add	w0, w10, w9
000000000008d41c	ret
```

### `csFlexSet::Contains(csFlexSet const&) const`

- **符号原名**：`__ZNK9csFlexSet8ContainsERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
000000000008d218	sub	sp, sp, #0x50
000000000008d21c	stp	x24, x23, [sp, #0x10]
000000000008d220	stp	x22, x21, [sp, #0x20]
000000000008d224	stp	x20, x19, [sp, #0x30]
000000000008d228	stp	x29, x30, [sp, #0x40]
000000000008d22c	add	x29, sp, #0x40
000000000008d230	mov	x19, x1
000000000008d234	mov	x20, x0
000000000008d238	add	x3, sp, #0x8
000000000008d23c	mov	x0, x1
000000000008d240	mov	w1, #-0x1
000000000008d244	mov	w2, #0x0
000000000008d248	bl	__ZNK9csFlexSet12NextMem_PrivEiiRi
000000000008d24c	cmn	w0, #0x1
000000000008d250	b.eq	0x8d298
000000000008d254	mov	x21, x0
000000000008d258	ldr	w22, [sp, #0x8]
000000000008d25c	mov	x0, x20
000000000008d260	mov	x1, x21
000000000008d264	bl	__ZNK9csFlexSet5IsMemEi
000000000008d268	mov	x23, x0
000000000008d26c	cbz	w0, 0x8d29c
000000000008d270	add	x3, sp, #0xc
000000000008d274	mov	x0, x19
000000000008d278	mov	x1, x21
000000000008d27c	mov	x2, x22
000000000008d280	bl	__ZNK9csFlexSet12NextMem_PrivEiiRi
000000000008d284	mov	x21, x0
000000000008d288	ldr	w22, [sp, #0xc]
000000000008d28c	cmn	w0, #0x1
000000000008d290	b.ne	0x8d25c
000000000008d294	b	0x8d29c
000000000008d298	mov	w23, #0x1
000000000008d29c	mov	x0, x23
000000000008d2a0	ldp	x29, x30, [sp, #0x40]
000000000008d2a4	ldp	x20, x19, [sp, #0x30]
000000000008d2a8	ldp	x22, x21, [sp, #0x20]
000000000008d2ac	ldp	x24, x23, [sp, #0x10]
000000000008d2b0	add	sp, sp, #0x50
000000000008d2b4	ret
```


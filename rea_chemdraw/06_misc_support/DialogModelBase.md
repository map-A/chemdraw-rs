# 类反汇编规范：`DialogModelBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：39

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DialogModelBase::~DialogModelBase()` | 20 | Medium |
| `DialogModelBase::DialogModelBase()` | 15 | Medium |
| `DialogModelBase::GetMinimumValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |
| `DialogModelBase::GetMaximumValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |
| `DialogModelBase::GetIsSetValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 37 | Complex |
| `DialogModelBase::SetAutoCommit(bool)` | 5 | Medium |
| `DialogModelBase::SetSettingsTable(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, SettingItemRecord, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, SettingItemRecord>>> const&)` | 7 | Medium |
| `DialogModelBase::TypeForValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 26 | Medium |
| `DialogModelBase::GetTableCellValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int) const` | 2 | Trivial/Inline |
| `DialogModelBase::SetTableCellValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, CDVariant const&)` | 1 | Trivial/Inline |
| `DialogModelBase::GetTableRowsCount(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |
| `DialogModelBase::ValueIsEnabled(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 3 | Trivial/Inline |
| `DialogModelBase::GetValueForListIndex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&) const` | 2 | Trivial/Inline |
| `DialogModelBase::GetListIndexForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&) const` | 3 | Trivial/Inline |
| `DialogModelBase::CanPathBeHandled(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 46 | Complex |
| `DialogModelBase::ValueIsVisible(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 3 | Trivial/Inline |
| `DialogModelBase::HasOutstandingChanges() const` | 4 | Trivial/Inline |
| `DialogModelBase::DoesPathHaveAnOutstandingChange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 12 | Medium |
| `DialogModelBase::Commit()` | 20 | Medium |
| `DialogModelBase::CommitAllValues(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CDVariant, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, CDVariant>>> const&)` | 33 | Complex |
| `DialogModelBase::GetValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 413 | Complex |
| `DialogModelBase::GetPendingValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 39 | Complex |
| `DialogModelBase::ExtractValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 29 | Medium |
| `DialogModelBase::GetDefaultValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 117 | Complex |
| `DialogModelBase::SetValueForPath(CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 209 | Complex |
| `DialogModelBase::SGetPathRoot(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 51 | Complex |
| `DialogModelBase::SGetPathTerminus(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 76 | Complex |
| `DialogModelBase::AddPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 18 | Medium |
| `DialogModelBase::GetDisplayUnit() const` | 67 | Complex |
| `DialogModelBase::GetStringInDisplayUnits(CDVariant const&) const` | 35 | Complex |
| `DialogModelBase::GetNumericValueFromDisplayUnitsString(CDVariant const&) const` | 55 | Complex |
| `DialogModelBase::RevertKnownPathsToDefaults()` | 108 | Complex |
| `DialogModelBase::GetKnownPaths() const` | 2 | Trivial/Inline |
| `DialogModelBase::ValidateDialog() const` | 15 | Medium |
| `DialogModelBase::GetPendingCommits() const` | 2 | Trivial/Inline |
| `DialogModelBase::AddPendingCommit(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&)` | 19 | Medium |
| `DialogModelBase::RemovePendingCommit(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `DialogModelBase::~DialogModelBase()` | 1 | Trivial/Inline |
| `DialogModelBase::~DialogModelBase()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DialogModelBase::GetValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15DialogModelBase15GetValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：413 行

```asm
00000000002ea824	stp	d9, d8, [sp, #-0x50]!
00000000002ea828	stp	x28, x27, [sp, #0x10]
00000000002ea82c	stp	x22, x21, [sp, #0x20]
00000000002ea830	stp	x20, x19, [sp, #0x30]
00000000002ea834	stp	x29, x30, [sp, #0x40]
00000000002ea838	add	x29, sp, #0x40
00000000002ea83c	sub	sp, sp, #0x1e0
00000000002ea840	mov	x21, x1
00000000002ea844	mov	x20, x0
00000000002ea848	mov	x19, x8
00000000002ea84c	mov	x0, x8
00000000002ea850	bl	__ZN9CDVariantC1Ev
00000000002ea854	ldr	x8, [x20]
00000000002ea858	ldr	x8, [x8, #0x40]
00000000002ea85c	mov	x0, x20
00000000002ea860	mov	x1, x21
00000000002ea864	blr	x8
00000000002ea868	cbz	w0, 0x2eaa34
00000000002ea86c	mov	x0, x21
00000000002ea870	bl	__Z26SFindPathFormattingRequestRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ea874	mov	x22, x0
00000000002ea878	cbz	w0, 0x2ea8c4
00000000002ea87c	sub	x8, x29, #0x58
00000000002ea880	mov	x0, x21
00000000002ea884	bl	__ZL29SGetRealPathFromFormattedPathRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ea888	cmp	w22, #0x5
00000000002ea88c	b.ne	0x2ea93c
00000000002ea890	ldr	x8, [x20]
00000000002ea894	ldr	x8, [x8, #0x48]
00000000002ea898	sub	x1, x29, #0x58
00000000002ea89c	mov	x0, x20
00000000002ea8a0	blr	x8
00000000002ea8a4	mov	x1, x0
00000000002ea8a8	add	x0, sp, #0x78
00000000002ea8ac	bl	__ZN9CDVariantC1Eb
00000000002ea8b0	add	x1, sp, #0x78
00000000002ea8b4	mov	x0, x19
00000000002ea8b8	bl	__ZN9CDVariantaSERKS_
00000000002ea8bc	add	x0, sp, #0x78
00000000002ea8c0	b	0x2eaa20
00000000002ea8c4	add	x8, sp, #0x78
00000000002ea8c8	mov	x0, x20
00000000002ea8cc	mov	x1, x21
00000000002ea8d0	bl	__ZNK15DialogModelBase22GetPendingValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ea8d4	add	x1, sp, #0x78
00000000002ea8d8	mov	x0, x19
00000000002ea8dc	bl	__ZN9CDVariantaSERKS_
00000000002ea8e0	add	x0, sp, #0x78
00000000002ea8e4	bl	__ZN9CDVariantD1Ev
00000000002ea8e8	ldr	w8, [x19, #0x44]
00000000002ea8ec	cbnz	w8, 0x2eaa34
00000000002ea8f0	ldr	x8, [x20]
00000000002ea8f4	ldr	x9, [x8, #0xe0]
00000000002ea8f8	add	x8, sp, #0x78
00000000002ea8fc	mov	x0, x20
00000000002ea900	mov	x1, x21
00000000002ea904	blr	x9
00000000002ea908	add	x1, sp, #0x78
00000000002ea90c	mov	x0, x19
00000000002ea910	bl	__ZN9CDVariantaSERKS_
00000000002ea914	add	x0, sp, #0x78
00000000002ea918	bl	__ZN9CDVariantD1Ev
00000000002ea91c	ldr	w8, [x19, #0x44]
00000000002ea920	cbz	w8, 0x2eaa34
00000000002ea924	ldr	x8, [x20]
00000000002ea928	ldr	x8, [x8, #0xa8]
00000000002ea92c	mov	x0, x20
00000000002ea930	mov	x1, x21
00000000002ea934	blr	x8
00000000002ea938	b	0x2eaa34
00000000002ea93c	sub	x0, x29, #0xa0
00000000002ea940	bl	__ZN9CDVariantC1Ev
00000000002ea944	ldr	w8, [x19, #0x44]
00000000002ea948	cbz	w8, 0x2ea95c
00000000002ea94c	sub	x0, x29, #0xa0
00000000002ea950	mov	x1, x19
00000000002ea954	bl	__ZN9CDVariantaSERKS_
00000000002ea958	b	0x2ea988
00000000002ea95c	ldr	x8, [x20]
00000000002ea960	ldr	x9, [x8, #0x10]
00000000002ea964	add	x8, sp, #0x78
00000000002ea968	sub	x1, x29, #0x58
00000000002ea96c	mov	x0, x20
00000000002ea970	blr	x9
00000000002ea974	sub	x0, x29, #0xa0
00000000002ea978	add	x1, sp, #0x78
00000000002ea97c	bl	__ZN9CDVariantaSERKS_
00000000002ea980	add	x0, sp, #0x78
00000000002ea984	bl	__ZN9CDVariantD1Ev
00000000002ea988	ldur	w8, [x29, #-0x5c]
00000000002ea98c	cbz	w8, 0x2ea9dc
00000000002ea990	sub	w8, w22, #0x1
00000000002ea994	cmp	w8, #0x9
00000000002ea998	b.hi	0x2eaa1c
00000000002ea99c	adrp	x9, 683 ; 0x595000
00000000002ea9a0	add	x9, x9, #0xd87
00000000002ea9a4	adr	x10, #16
00000000002ea9a8	ldrb	w11, [x9, x8]
00000000002ea9ac	add	x10, x10, x11, lsl #2
00000000002ea9b0	br	x10
00000000002ea9b4	ldr	x8, [x20]
00000000002ea9b8	ldr	x9, [x8, #0xd0]
00000000002ea9bc	add	x8, sp, #0x78
00000000002ea9c0	sub	x1, x29, #0xa0
00000000002ea9c4	mov	x0, x20
00000000002ea9c8	blr	x9
00000000002ea9cc	add	x1, sp, #0x78
00000000002ea9d0	mov	x0, x19
00000000002ea9d4	bl	__ZN9CDVariantaSERKS_
00000000002ea9d8	b	0x2eaa14
00000000002ea9dc	adrp	x1, 810 ; 0x614000
00000000002ea9e0	add	x1, x1, #0xcff ; literal pool for: ""
00000000002ea9e4	add	x0, sp, #0x18
00000000002ea9e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ea9ec	add	x0, sp, #0x78
00000000002ea9f0	add	x1, sp, #0x18
00000000002ea9f4	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ea9f8	ldrsb	w8, [sp, #0x2f]
00000000002ea9fc	tbz	w8, #0x1f, 0x2eaa08
00000000002eaa00	ldr	x0, [sp, #0x18]
00000000002eaa04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eaa08	add	x1, sp, #0x78
00000000002eaa0c	mov	x0, x19
00000000002eaa10	bl	__ZN9CDVariantaSERKS_
00000000002eaa14	add	x0, sp, #0x78
00000000002eaa18	bl	__ZN9CDVariantD1Ev
00000000002eaa1c	sub	x0, x29, #0xa0
00000000002eaa20	bl	__ZN9CDVariantD1Ev
00000000002eaa24	ldursb	w8, [x29, #-0x41]
00000000002eaa28	tbz	w8, #0x1f, 0x2eaa34
00000000002eaa2c	ldur	x0, [x29, #-0x58]
00000000002eaa30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eaa34	add	sp, sp, #0x1e0
00000000002eaa38	ldp	x29, x30, [sp, #0x40]
00000000002eaa3c	ldp	x20, x19, [sp, #0x30]
00000000002eaa40	ldp	x22, x21, [sp, #0x20]
00000000002eaa44	ldp	x28, x27, [sp, #0x10]
00000000002eaa48	ldp	d9, d8, [sp], #0x50
00000000002eaa4c	ret
00000000002eaa50	sub	x0, x29, #0xa0
00000000002eaa54	bl	__ZNK9CDVariant8AsDoubleEv
00000000002eaa58	fmov	d8, d0
00000000002eaa5c	add	x20, sp, #0x78
00000000002eaa60	add	x0, sp, #0x78
00000000002eaa64	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002eaa68	mov	x8, #0x4059000000000000
00000000002eaa6c	fmov	d0, x8
00000000002eaa70	fmul	d0, d8, d0
00000000002eaa74	ldr	x8, [sp, #0x78]
00000000002eaa78	ldur	x9, [x8, #-0x18]
00000000002eaa7c	add	x9, x20, x9
00000000002eaa80	ldr	w10, [x9, #0x8]
00000000002eaa84	and	w10, w10, #0xfffffeff
00000000002eaa88	orr	w10, w10, #0x4
00000000002eaa8c	str	w10, [x9, #0x8]
00000000002eaa90	ldur	x8, [x8, #-0x18]
00000000002eaa94	add	x8, x20, x8
00000000002eaa98	mov	w9, #0x2
00000000002eaa9c	str	x9, [x8, #0x10]
00000000002eaaa0	add	x0, sp, #0x78
00000000002eaaa4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000002eaaa8	add	x8, sp, #0x78
00000000002eaaac	add	x0, x8, #0x8
00000000002eaab0	add	x8, sp, #0x18
00000000002eaab4	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002eaab8	adrp	x1, 824 ; 0x622000
00000000002eaabc	add	x1, x1, #0x6e7 ; literal pool for: "%"
00000000002eaac0	add	x0, sp, #0x18
00000000002eaac4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002eaac8	ldr	q0, [x0]
00000000002eaacc	ldr	x8, [x0, #0x10]
00000000002eaad0	str	x8, [sp, #0x70]
00000000002eaad4	str	q0, [sp, #0x60]
00000000002eaad8	stp	xzr, xzr, [x0, #0x8]
00000000002eaadc	str	xzr, [x0]
00000000002eaae0	ldrsb	w8, [sp, #0x2f]
00000000002eaae4	tbz	w8, #0x1f, 0x2eaaf0
00000000002eaae8	ldr	x0, [sp, #0x18]
00000000002eaaec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eaaf0	add	x0, sp, #0x18
00000000002eaaf4	add	x1, sp, #0x60
00000000002eaaf8	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002eaafc	add	x1, sp, #0x18
00000000002eab00	mov	x0, x19
00000000002eab04	bl	__ZN9CDVariantaSERKS_
00000000002eab08	b	0x2eac38
00000000002eab0c	sub	x0, x29, #0xa0
00000000002eab10	bl	__ZNK9CDVariant8AsDoubleEv
00000000002eab14	adrp	x8, 992 ; 0x6ca000
00000000002eab18	add	x8, x8, #0xb18
00000000002eab1c	ldr	d1, [x8]
00000000002eab20	fdiv	d0, d0, d1
00000000002eab24	add	x0, sp, #0x78
00000000002eab28	bl	__ZN9CDVariantC1Ed
00000000002eab2c	add	x1, sp, #0x78
00000000002eab30	mov	x0, x19
00000000002eab34	bl	__ZN9CDVariantaSERKS_
00000000002eab38	b	0x2eaa14
00000000002eab3c	sub	x0, x29, #0xa0
00000000002eab40	bl	__ZNK9CDVariant8AsDoubleEv
00000000002eab44	fmov	d8, d0
00000000002eab48	add	x20, sp, #0x78
00000000002eab4c	add	x0, sp, #0x78
00000000002eab50	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002eab54	adrp	x8, 670 ; 0x588000
00000000002eab58	ldr	d0, [x8, #0x580]
00000000002eab5c	fmul	d0, d8, d0
00000000002eab60	adrp	x8, 672 ; 0x58a000
00000000002eab64	ldr	d1, [x8, #0xa90]
00000000002eab68	fdiv	d0, d0, d1
00000000002eab6c	ldr	x8, [sp, #0x78]
00000000002eab70	ldur	x9, [x8, #-0x18]
00000000002eab74	add	x9, x20, x9
00000000002eab78	ldr	w10, [x9, #0x8]
00000000002eab7c	and	w10, w10, #0xfffffeff
00000000002eab80	orr	w10, w10, #0x4
00000000002eab84	str	w10, [x9, #0x8]
00000000002eab88	ldur	x8, [x8, #-0x18]
00000000002eab8c	add	x8, x20, x8
00000000002eab90	mov	w9, #0x1
00000000002eab94	str	x9, [x8, #0x10]
00000000002eab98	add	x0, sp, #0x78
00000000002eab9c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000002eaba0	add	x8, sp, #0x78
00000000002eaba4	add	x0, x8, #0x8
00000000002eaba8	add	x8, sp, #0x18
00000000002eabac	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002eabb0	adrp	x8, 911 ; 0x679000
00000000002eabb4	ldr	x8, [x8, #0x508] ; literal pool symbol address: __ZN2cs13kSymbolDegreeE
00000000002eabb8	ldr	x1, [x8]
00000000002eabbc	mov	x20, sp
00000000002eabc0	mov	x0, sp
00000000002eabc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002eabc8	ldrb	w8, [sp, #0x17]
00000000002eabcc	sxtb	w9, w8
00000000002eabd0	ldp	x10, x11, [sp]
00000000002eabd4	cmp	w9, #0x0
00000000002eabd8	csel	x1, x10, x20, lt
00000000002eabdc	csel	x2, x11, x8, lt
00000000002eabe0	add	x0, sp, #0x18
00000000002eabe4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002eabe8	ldr	q0, [x0]
00000000002eabec	ldr	x8, [x0, #0x10]
00000000002eabf0	str	x8, [sp, #0x70]
00000000002eabf4	str	q0, [sp, #0x60]
00000000002eabf8	stp	xzr, xzr, [x0, #0x8]
00000000002eabfc	str	xzr, [x0]
00000000002eac00	ldrsb	w8, [sp, #0x17]
00000000002eac04	tbz	w8, #0x1f, 0x2eac10
00000000002eac08	ldr	x0, [sp]
; ... (truncated 163 instructions)
```

### `DialogModelBase::SetValueForPath(CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15DialogModelBase15SetValueForPathERK9CDVariantRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：209 行

```asm
00000000002eb17c	sub	sp, sp, #0x150
00000000002eb180	stp	x28, x27, [sp, #0x110]
00000000002eb184	stp	x22, x21, [sp, #0x120]
00000000002eb188	stp	x20, x19, [sp, #0x130]
00000000002eb18c	stp	x29, x30, [sp, #0x140]
00000000002eb190	add	x29, sp, #0x140
00000000002eb194	mov	x21, x2
00000000002eb198	mov	x20, x1
00000000002eb19c	mov	x19, x0
00000000002eb1a0	ldr	x8, [x0]
00000000002eb1a4	ldr	x8, [x8, #0x40]
00000000002eb1a8	mov	x1, x2
00000000002eb1ac	blr	x8
00000000002eb1b0	cbz	w0, 0x2eb1d0
00000000002eb1b4	ldrsb	w8, [x21, #0x17]
00000000002eb1b8	tbnz	w8, #0x1f, 0x2eb1d8
00000000002eb1bc	ldr	q0, [x21]
00000000002eb1c0	stur	q0, [x29, #-0x50]
00000000002eb1c4	ldr	x8, [x21, #0x10]
00000000002eb1c8	stur	x8, [x29, #-0x40]
00000000002eb1cc	b	0x2eb1e4
00000000002eb1d0	mov	w19, #0x0
00000000002eb1d4	b	0x2eb410
00000000002eb1d8	ldp	x1, x2, [x21]
00000000002eb1dc	sub	x0, x29, #0x50
00000000002eb1e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002eb1e4	sub	x0, x29, #0x98
00000000002eb1e8	mov	x1, x20
00000000002eb1ec	bl	__ZN9CDVariantC1ERKS_
00000000002eb1f0	mov	x0, x21
00000000002eb1f4	bl	__Z26SFindPathFormattingRequestRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002eb1f8	mov	x22, x0
00000000002eb1fc	cbz	w0, 0x2eb328
00000000002eb200	mov	x8, sp
00000000002eb204	mov	x0, x21
00000000002eb208	bl	__ZL29SGetRealPathFromFormattedPathRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002eb20c	ldursb	w8, [x29, #-0x39]
00000000002eb210	tbz	w8, #0x1f, 0x2eb21c
00000000002eb214	ldur	x0, [x29, #-0x50]
00000000002eb218	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb21c	ldr	q0, [sp]
00000000002eb220	stur	q0, [x29, #-0x50]
00000000002eb224	ldr	x8, [sp, #0x10]
00000000002eb228	stur	x8, [x29, #-0x40]
00000000002eb22c	mov	x0, sp
00000000002eb230	bl	__ZN9CDVariantC1Ev
00000000002eb234	sub	w8, w22, #0x1
00000000002eb238	cmp	w8, #0x6
00000000002eb23c	b.hi	0x2eb30c
00000000002eb240	adrp	x9, 682 ; 0x595000
00000000002eb244	add	x9, x9, #0xd91
00000000002eb248	adr	x10, #16
00000000002eb24c	ldrb	w11, [x9, x8]
00000000002eb250	add	x10, x10, x11, lsl #2
00000000002eb254	br	x10
00000000002eb258	ldr	x8, [x19]
00000000002eb25c	ldr	x9, [x8, #0xd8]
00000000002eb260	add	x8, sp, #0x60
00000000002eb264	mov	x0, x19
00000000002eb268	mov	x1, x20
00000000002eb26c	blr	x9
00000000002eb270	mov	x0, sp
00000000002eb274	add	x1, sp, #0x60
00000000002eb278	bl	__ZN9CDVariantaSERKS_
00000000002eb27c	b	0x2eb304
00000000002eb280	mov	x0, x20
00000000002eb284	bl	__ZNK9CDVariant8AsDoubleEv
00000000002eb288	mov	x8, #0x4059000000000000
00000000002eb28c	fmov	d1, x8
00000000002eb290	fdiv	d0, d0, d1
00000000002eb294	add	x0, sp, #0x60
00000000002eb298	bl	__ZN9CDVariantC1Ed
00000000002eb29c	mov	x0, sp
00000000002eb2a0	add	x1, sp, #0x60
00000000002eb2a4	bl	__ZN9CDVariantaSERKS_
00000000002eb2a8	b	0x2eb304
00000000002eb2ac	mov	x0, x20
00000000002eb2b0	bl	__ZNK9CDVariant8AsDoubleEv
00000000002eb2b4	adrp	x8, 991 ; 0x6ca000
00000000002eb2b8	add	x8, x8, #0xb18
00000000002eb2bc	ldr	d1, [x8]
00000000002eb2c0	fmul	d0, d0, d1
00000000002eb2c4	add	x0, sp, #0x60
00000000002eb2c8	bl	__ZN9CDVariantC1Ed
00000000002eb2cc	mov	x0, sp
00000000002eb2d0	add	x1, sp, #0x60
00000000002eb2d4	bl	__ZN9CDVariantaSERKS_
00000000002eb2d8	b	0x2eb304
00000000002eb2dc	ldr	x8, [x19]
00000000002eb2e0	ldr	x9, [x8, #0x58]
00000000002eb2e4	add	x8, sp, #0x60
00000000002eb2e8	sub	x1, x29, #0x50
00000000002eb2ec	mov	x0, x19
00000000002eb2f0	mov	x2, x20
00000000002eb2f4	blr	x9
00000000002eb2f8	mov	x0, sp
00000000002eb2fc	add	x1, sp, #0x60
00000000002eb300	bl	__ZN9CDVariantaSERKS_
00000000002eb304	add	x0, sp, #0x60
00000000002eb308	bl	__ZN9CDVariantD1Ev
00000000002eb30c	ldr	w8, [sp, #0x44]
00000000002eb310	cbz	w8, 0x2eb320
00000000002eb314	sub	x0, x29, #0x98
00000000002eb318	mov	x1, sp
00000000002eb31c	bl	__ZN9CDVariantaSERKS_
00000000002eb320	mov	x0, sp
00000000002eb324	bl	__ZN9CDVariantD1Ev
00000000002eb328	ldur	w9, [x29, #-0x54]
00000000002eb32c	ldrb	w8, [x19, #0x8]
00000000002eb330	cbz	w9, 0x2eb358
00000000002eb334	cbz	w8, 0x2eb38c
00000000002eb338	ldr	x8, [x19]
00000000002eb33c	ldr	x8, [x8, #0xe8]
00000000002eb340	sub	x1, x29, #0x98
00000000002eb344	sub	x2, x29, #0x50
00000000002eb348	mov	x0, x19
00000000002eb34c	blr	x8
00000000002eb350	mov	x19, x0
00000000002eb354	b	0x2eb3f8
00000000002eb358	cbnz	w8, 0x2eb384
00000000002eb35c	add	x20, x19, #0x10
00000000002eb360	sub	x1, x29, #0x50
00000000002eb364	mov	x0, x20
00000000002eb368	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002eb36c	mov	x1, x0
00000000002eb370	add	x8, x19, #0x18
00000000002eb374	cmp	x8, x1
00000000002eb378	b.eq	0x2eb384
00000000002eb37c	mov	x0, x20
00000000002eb380	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE5eraseENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEE
00000000002eb384	mov	w19, #0x0
00000000002eb388	b	0x2eb3f8
00000000002eb38c	add	x20, x19, #0x10
00000000002eb390	sub	x1, x29, #0x50
00000000002eb394	mov	x0, x20
00000000002eb398	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002eb39c	add	x8, x19, #0x18
00000000002eb3a0	cmp	x8, x0
00000000002eb3a4	b.eq	0x2eb3b8
00000000002eb3a8	add	x0, x0, #0x38
00000000002eb3ac	sub	x1, x29, #0x98
00000000002eb3b0	bl	__ZN9CDVariantaSERKS_
00000000002eb3b4	b	0x2eb3f4
00000000002eb3b8	mov	x0, sp
00000000002eb3bc	sub	x1, x29, #0x50
00000000002eb3c0	sub	x2, x29, #0x98
00000000002eb3c4	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEC2B8ue170006IRS6_RS7_LPv0EEEOT_OT0_
00000000002eb3c8	mov	x19, sp
00000000002eb3cc	mov	x1, sp
00000000002eb3d0	mov	x2, sp
00000000002eb3d4	mov	x0, x20
00000000002eb3d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002eb3dc	add	x0, x19, #0x18
00000000002eb3e0	bl	__ZN9CDVariantD1Ev
00000000002eb3e4	ldrsb	w8, [sp, #0x17]
00000000002eb3e8	tbz	w8, #0x1f, 0x2eb3f4
00000000002eb3ec	ldr	x0, [sp]
00000000002eb3f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb3f4	mov	w19, #0x1
00000000002eb3f8	sub	x0, x29, #0x98
00000000002eb3fc	bl	__ZN9CDVariantD1Ev
00000000002eb400	ldursb	w8, [x29, #-0x39]
00000000002eb404	tbz	w8, #0x1f, 0x2eb410
00000000002eb408	ldur	x0, [x29, #-0x50]
00000000002eb40c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb410	mov	x0, x19
00000000002eb414	ldp	x29, x30, [sp, #0x140]
00000000002eb418	ldp	x20, x19, [sp, #0x130]
00000000002eb41c	ldp	x22, x21, [sp, #0x120]
00000000002eb420	ldp	x28, x27, [sp, #0x110]
00000000002eb424	add	sp, sp, #0x150
00000000002eb428	ret
00000000002eb42c	mov	x19, x0
00000000002eb430	mov	x0, sp
00000000002eb434	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantED1Ev
00000000002eb438	b	0x2eb4a0
00000000002eb43c	b	0x2eb49c
00000000002eb440	b	0x2eb460
00000000002eb444	b	0x2eb47c
00000000002eb448	b	0x2eb460
00000000002eb44c	b	0x2eb47c
00000000002eb450	b	0x2eb47c
00000000002eb454	b	0x2eb460
00000000002eb458	b	0x2eb47c
00000000002eb45c	b	0x2eb47c
00000000002eb460	mov	x19, x0
00000000002eb464	add	x0, sp, #0x60
00000000002eb468	bl	__ZN9CDVariantD1Ev
00000000002eb46c	b	0x2eb480
00000000002eb470	b	0x2eb47c
00000000002eb474	b	0x2eb49c
00000000002eb478	b	0x2eb49c
00000000002eb47c	mov	x19, x0
00000000002eb480	mov	x0, sp
00000000002eb484	bl	__ZN9CDVariantD1Ev
00000000002eb488	b	0x2eb4a0
00000000002eb48c	b	0x2eb49c
00000000002eb490	b	0x2eb49c
00000000002eb494	mov	x19, x0
00000000002eb498	b	0x2eb4a8
00000000002eb49c	mov	x19, x0
00000000002eb4a0	sub	x0, x29, #0x98
00000000002eb4a4	bl	__ZN9CDVariantD1Ev
00000000002eb4a8	ldursb	w8, [x29, #-0x39]
00000000002eb4ac	tbz	w8, #0x1f, 0x2eb4b8
00000000002eb4b0	ldur	x0, [x29, #-0x50]
00000000002eb4b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb4b8	mov	x0, x19
00000000002eb4bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::GetDefaultValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15DialogModelBase22GetDefaultValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000002eafa8	sub	sp, sp, #0xe0
00000000002eafac	stp	x22, x21, [sp, #0xb0]
00000000002eafb0	stp	x20, x19, [sp, #0xc0]
00000000002eafb4	stp	x29, x30, [sp, #0xd0]
00000000002eafb8	add	x29, sp, #0xd0
00000000002eafbc	mov	x21, x1
00000000002eafc0	mov	x20, x0
00000000002eafc4	mov	x19, x8
00000000002eafc8	mov	x0, x8
00000000002eafcc	bl	__ZN9CDVariantC1Ev
00000000002eafd0	ldr	x8, [x20, #0x38]
00000000002eafd4	cbz	x8, 0x2eaffc
00000000002eafd8	add	x0, x20, #0x28
00000000002eafdc	mov	x1, x21
00000000002eafe0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE17SettingItemRecordEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002eafe4	add	x8, x20, #0x30
00000000002eafe8	cmp	x8, x0
00000000002eafec	b.eq	0x2eaffc
00000000002eaff0	add	x1, x0, #0x98
00000000002eaff4	mov	x0, x19
00000000002eaff8	bl	__ZN9CDVariantaSERKS_
00000000002eaffc	ldr	w8, [x19, #0x44]
00000000002eb000	cbz	w8, 0x2eb018
00000000002eb004	ldp	x29, x30, [sp, #0xd0]
00000000002eb008	ldp	x20, x19, [sp, #0xc0]
00000000002eb00c	ldp	x22, x21, [sp, #0xb0]
00000000002eb010	add	sp, sp, #0xe0
00000000002eb014	ret
00000000002eb018	mov	x0, x21
00000000002eb01c	bl	__Z26SFindPathFormattingRequestRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002eb020	mov	x22, x0
00000000002eb024	cbz	w0, 0x2eb004
00000000002eb028	sub	x8, x29, #0x38
00000000002eb02c	mov	x0, x21
00000000002eb030	bl	__ZL29SGetRealPathFromFormattedPathRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002eb034	ldr	x8, [x20]
00000000002eb038	ldr	x9, [x8, #0x10]
00000000002eb03c	add	x8, sp, #0x50
00000000002eb040	sub	x1, x29, #0x38
00000000002eb044	mov	x0, x20
00000000002eb048	blr	x9
00000000002eb04c	ldr	w8, [sp, #0x94]
00000000002eb050	cbz	w8, 0x2eb0f4
00000000002eb054	cmp	w22, #0x1
00000000002eb058	b.eq	0x2eb09c
00000000002eb05c	cmp	w22, #0x2
00000000002eb060	b.eq	0x2eb0c4
00000000002eb064	cmp	w22, #0x3
00000000002eb068	b.ne	0x2eb0f4
00000000002eb06c	add	x0, sp, #0x50
00000000002eb070	bl	__ZNK9CDVariant8AsDoubleEv
00000000002eb074	adrp	x8, 991 ; 0x6ca000
00000000002eb078	add	x8, x8, #0xb18
00000000002eb07c	ldr	d1, [x8]
00000000002eb080	fdiv	d0, d0, d1
00000000002eb084	add	x0, sp, #0x8
00000000002eb088	bl	__ZN9CDVariantC1Ed
00000000002eb08c	add	x1, sp, #0x8
00000000002eb090	mov	x0, x19
00000000002eb094	bl	__ZN9CDVariantaSERKS_
00000000002eb098	b	0x2eb0ec
00000000002eb09c	ldr	x8, [x20]
00000000002eb0a0	ldr	x9, [x8, #0xd0]
00000000002eb0a4	add	x8, sp, #0x8
00000000002eb0a8	add	x1, sp, #0x50
00000000002eb0ac	mov	x0, x20
00000000002eb0b0	blr	x9
00000000002eb0b4	add	x1, sp, #0x8
00000000002eb0b8	mov	x0, x19
00000000002eb0bc	bl	__ZN9CDVariantaSERKS_
00000000002eb0c0	b	0x2eb0ec
00000000002eb0c4	add	x0, sp, #0x50
00000000002eb0c8	bl	__ZNK9CDVariant8AsDoubleEv
00000000002eb0cc	mov	x8, #0x4059000000000000
00000000002eb0d0	fmov	d1, x8
00000000002eb0d4	fmul	d0, d0, d1
00000000002eb0d8	add	x0, sp, #0x8
00000000002eb0dc	bl	__ZN9CDVariantC1Ed
00000000002eb0e0	add	x1, sp, #0x8
00000000002eb0e4	mov	x0, x19
00000000002eb0e8	bl	__ZN9CDVariantaSERKS_
00000000002eb0ec	add	x0, sp, #0x8
00000000002eb0f0	bl	__ZN9CDVariantD1Ev
00000000002eb0f4	add	x0, sp, #0x50
00000000002eb0f8	bl	__ZN9CDVariantD1Ev
00000000002eb0fc	ldursb	w8, [x29, #-0x21]
00000000002eb100	tbz	w8, #0x1f, 0x2eb004
00000000002eb104	ldur	x0, [x29, #-0x38]
00000000002eb108	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb10c	b	0x2eb004
00000000002eb110	b	0x2eb124
00000000002eb114	b	0x2eb138
00000000002eb118	b	0x2eb138
00000000002eb11c	b	0x2eb124
00000000002eb120	b	0x2eb138
00000000002eb124	mov	x20, x0
00000000002eb128	add	x0, sp, #0x8
00000000002eb12c	bl	__ZN9CDVariantD1Ev
00000000002eb130	b	0x2eb13c
00000000002eb134	b	0x2eb138
00000000002eb138	mov	x20, x0
00000000002eb13c	add	x0, sp, #0x50
00000000002eb140	bl	__ZN9CDVariantD1Ev
00000000002eb144	b	0x2eb14c
00000000002eb148	mov	x20, x0
00000000002eb14c	ldursb	w8, [x29, #-0x21]
00000000002eb150	tbz	w8, #0x1f, 0x2eb16c
00000000002eb154	ldur	x0, [x29, #-0x38]
00000000002eb158	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb15c	b	0x2eb16c
00000000002eb160	b	0x2eb168
00000000002eb164	b	0x2eb168
00000000002eb168	mov	x20, x0
00000000002eb16c	mov	x0, x19
00000000002eb170	bl	__ZN9CDVariantD1Ev
00000000002eb174	mov	x0, x20
00000000002eb178	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::RevertKnownPathsToDefaults()`

- **符号原名**：`__ZN15DialogModelBase26RevertKnownPathsToDefaultsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000002eb9b0	sub	sp, sp, #0xb0
00000000002eb9b4	stp	x24, x23, [sp, #0x70]
00000000002eb9b8	stp	x22, x21, [sp, #0x80]
00000000002eb9bc	stp	x20, x19, [sp, #0x90]
00000000002eb9c0	stp	x29, x30, [sp, #0xa0]
00000000002eb9c4	add	x29, sp, #0xa0
00000000002eb9c8	stp	xzr, xzr, [x8]
00000000002eb9cc	str	xzr, [x8, #0x10]
00000000002eb9d0	ldr	x23, [x0, #0x40]
00000000002eb9d4	add	x22, x0, #0x48
00000000002eb9d8	cmp	x23, x22
00000000002eb9dc	b.eq	0x2ebb00
00000000002eb9e0	mov	x20, x0
00000000002eb9e4	mov	x19, x8
00000000002eb9e8	add	x21, x23, #0x20
00000000002eb9ec	ldrsb	w8, [x23, #0x37]
00000000002eb9f0	tbnz	w8, #0x1f, 0x2eba08
00000000002eb9f4	ldr	q0, [x21]
00000000002eb9f8	str	q0, [sp, #0x50]
00000000002eb9fc	ldr	x8, [x21, #0x10]
00000000002eba00	str	x8, [sp, #0x60]
00000000002eba04	b	0x2eba14
00000000002eba08	ldp	x1, x2, [x23, #0x20]
00000000002eba0c	add	x0, sp, #0x50
00000000002eba10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002eba14	add	x0, sp, #0x50
00000000002eba18	bl	__Z26SFindPathFormattingRequestRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002eba1c	cbz	w0, 0x2eba4c
00000000002eba20	add	x8, sp, #0x8
00000000002eba24	add	x0, sp, #0x50
00000000002eba28	bl	__ZL29SGetRealPathFromFormattedPathRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002eba2c	ldrsb	w8, [sp, #0x67]
00000000002eba30	tbz	w8, #0x1f, 0x2eba3c
00000000002eba34	ldr	x0, [sp, #0x50]
00000000002eba38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eba3c	ldur	q0, [sp, #0x8]
00000000002eba40	str	q0, [sp, #0x50]
00000000002eba44	ldr	x8, [sp, #0x18]
00000000002eba48	str	x8, [sp, #0x60]
00000000002eba4c	ldr	x8, [x20]
00000000002eba50	ldr	x9, [x8, #0x18]
00000000002eba54	add	x8, sp, #0x8
00000000002eba58	add	x1, sp, #0x50
00000000002eba5c	mov	x0, x20
00000000002eba60	blr	x9
00000000002eba64	ldr	w8, [sp, #0x4c]
00000000002eba68	cbz	w8, 0x2ebab0
00000000002eba6c	ldr	x8, [x20]
00000000002eba70	ldr	x8, [x8, #0x38]
00000000002eba74	add	x1, sp, #0x8
00000000002eba78	add	x2, sp, #0x50
00000000002eba7c	mov	x0, x20
00000000002eba80	blr	x8
00000000002eba84	cbz	w0, 0x2ebab0
00000000002eba88	ldp	x8, x9, [x19, #0x8]
00000000002eba8c	cmp	x8, x9
00000000002eba90	b.eq	0x2ebaa4
00000000002eba94	mov	x0, x19
00000000002eba98	mov	x1, x21
00000000002eba9c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
00000000002ebaa0	b	0x2ebab0
00000000002ebaa4	mov	x0, x19
00000000002ebaa8	mov	x1, x21
00000000002ebaac	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000002ebab0	add	x0, sp, #0x8
00000000002ebab4	bl	__ZN9CDVariantD1Ev
00000000002ebab8	ldrsb	w8, [sp, #0x67]
00000000002ebabc	tbz	w8, #0x1f, 0x2ebac8
00000000002ebac0	ldr	x0, [sp, #0x50]
00000000002ebac4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ebac8	ldr	x9, [x23, #0x8]
00000000002ebacc	cbz	x9, 0x2ebae0
00000000002ebad0	mov	x8, x9
00000000002ebad4	ldr	x9, [x9]
00000000002ebad8	cbnz	x9, 0x2ebad0
00000000002ebadc	b	0x2ebaf4
00000000002ebae0	ldr	x8, [x23, #0x10]
00000000002ebae4	ldr	x9, [x8]
00000000002ebae8	cmp	x9, x23
00000000002ebaec	mov	x23, x8
00000000002ebaf0	b.ne	0x2ebae0
00000000002ebaf4	mov	x23, x8
00000000002ebaf8	cmp	x8, x22
00000000002ebafc	b.ne	0x2eb9e8
00000000002ebb00	ldp	x29, x30, [sp, #0xa0]
00000000002ebb04	ldp	x20, x19, [sp, #0x90]
00000000002ebb08	ldp	x22, x21, [sp, #0x80]
00000000002ebb0c	ldp	x24, x23, [sp, #0x70]
00000000002ebb10	add	sp, sp, #0xb0
00000000002ebb14	ret
00000000002ebb18	mov	x20, x0
00000000002ebb1c	b	0x2ebb4c
00000000002ebb20	b	0x2ebb38
00000000002ebb24	mov	x20, x0
00000000002ebb28	add	x0, sp, #0x8
00000000002ebb2c	bl	__ZN9CDVariantD1Ev
00000000002ebb30	b	0x2ebb3c
00000000002ebb34	b	0x2ebb38
00000000002ebb38	mov	x20, x0
00000000002ebb3c	ldrsb	w8, [sp, #0x67]
00000000002ebb40	tbz	w8, #0x1f, 0x2ebb4c
00000000002ebb44	ldr	x0, [sp, #0x50]
00000000002ebb48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ebb4c	str	x19, [sp, #0x8]
00000000002ebb50	add	x0, sp, #0x8
00000000002ebb54	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002ebb58	mov	x0, x20
00000000002ebb5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::SGetPathTerminus(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15DialogModelBase16SGetPathTerminusERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000002eb5c4	sub	sp, sp, #0x40
00000000002eb5c8	stp	x20, x19, [sp, #0x20]
00000000002eb5cc	stp	x29, x30, [sp, #0x30]
00000000002eb5d0	add	x29, sp, #0x30
00000000002eb5d4	mov	x20, x0
00000000002eb5d8	mov	x19, x8
00000000002eb5dc	ldrsb	w8, [x0, #0x17]
00000000002eb5e0	tbnz	w8, #0x1f, 0x2eb5f8
00000000002eb5e4	ldr	q0, [x20]
00000000002eb5e8	str	q0, [x19]
00000000002eb5ec	ldr	x8, [x20, #0x10]
00000000002eb5f0	str	x8, [x19, #0x10]
00000000002eb5f4	b	0x2eb604
00000000002eb5f8	ldp	x1, x2, [x20]
00000000002eb5fc	mov	x0, x19
00000000002eb600	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002eb604	ldrb	w9, [x19, #0x17]
00000000002eb608	sxtb	w8, w9
00000000002eb60c	ldp	x10, x11, [x19]
00000000002eb610	cmp	w8, #0x0
00000000002eb614	csel	x8, x10, x19, lt
00000000002eb618	csel	x9, x11, x9, lt
00000000002eb61c	cbz	x9, 0x2eb6c8
00000000002eb620	add	x9, x8, x9
00000000002eb624	mov	x12, x8
00000000002eb628	mov	x0, x9
00000000002eb62c	mov	x10, x12
00000000002eb630	mov	x11, x12
00000000002eb634	ldrb	w12, [x11], #0x1
00000000002eb638	cmp	w12, #0x2e
00000000002eb63c	b.eq	0x2eb650
00000000002eb640	mov	x10, x11
00000000002eb644	cmp	x11, x9
00000000002eb648	b.ne	0x2eb634
00000000002eb64c	b	0x2eb664
00000000002eb650	add	x12, x10, #0x1
00000000002eb654	mov	x0, x10
00000000002eb658	cmp	x11, x9
00000000002eb65c	b.ne	0x2eb62c
00000000002eb660	b	0x2eb668
00000000002eb664	mov	x10, x0
00000000002eb668	sub	x8, x10, x8
00000000002eb66c	cmp	x10, x9
00000000002eb670	csinv	x8, x8, xzr, ne
00000000002eb674	sub	x9, x8, #0x1
00000000002eb678	cmn	x9, #0x3
00000000002eb67c	b.hi	0x2eb6c8
00000000002eb680	add	x2, x8, #0x1
00000000002eb684	ldrb	w8, [x20, #0x17]
00000000002eb688	sxtb	w9, w8
00000000002eb68c	ldr	x10, [x20, #0x8]
00000000002eb690	cmp	w9, #0x0
00000000002eb694	csel	x3, x10, x8, lt
00000000002eb698	mov	x0, sp
00000000002eb69c	add	x4, sp, #0x18
00000000002eb6a0	mov	x1, x20
00000000002eb6a4	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002eb6a8	ldrsb	w8, [x19, #0x17]
00000000002eb6ac	tbz	w8, #0x1f, 0x2eb6b8
00000000002eb6b0	ldr	x0, [x19]
00000000002eb6b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb6b8	ldr	q0, [sp]
00000000002eb6bc	str	q0, [x19]
00000000002eb6c0	ldr	x8, [sp, #0x10]
00000000002eb6c4	str	x8, [x19, #0x10]
00000000002eb6c8	ldp	x29, x30, [sp, #0x30]
00000000002eb6cc	ldp	x20, x19, [sp, #0x20]
00000000002eb6d0	add	sp, sp, #0x40
00000000002eb6d4	ret
00000000002eb6d8	mov	x20, x0
00000000002eb6dc	ldrsb	w8, [x19, #0x17]
00000000002eb6e0	tbz	w8, #0x1f, 0x2eb6ec
00000000002eb6e4	ldr	x0, [x19]
00000000002eb6e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb6ec	mov	x0, x20
00000000002eb6f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::GetDisplayUnit() const`

- **符号原名**：`__ZNK15DialogModelBase14GetDisplayUnitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
00000000002eb73c	sub	sp, sp, #0xd0
00000000002eb740	stp	x20, x19, [sp, #0xb0]
00000000002eb744	stp	x29, x30, [sp, #0xc0]
00000000002eb748	add	x29, sp, #0xc0
00000000002eb74c	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000002eb750	mov	x19, x0
00000000002eb754	adrp	x1, 810 ; 0x615000
00000000002eb758	add	x1, x1, #0xd34 ; literal pool for: "prefUnit"
00000000002eb75c	add	x0, sp, #0x8
00000000002eb760	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002eb764	stp	xzr, xzr, [sp, #0x50]
00000000002eb768	str	xzr, [sp, #0x60]
00000000002eb76c	sub	x8, x29, #0x58
00000000002eb770	add	x1, sp, #0x8
00000000002eb774	add	x2, sp, #0x50
00000000002eb778	mov	x0, x19
00000000002eb77c	bl	__ZN17PreferenceManager11ReadVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000002eb780	ldrsb	w8, [sp, #0x67]
00000000002eb784	tbz	w8, #0x1f, 0x2eb790
00000000002eb788	ldr	x0, [sp, #0x50]
00000000002eb78c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb790	ldrsb	w8, [sp, #0x1f]
00000000002eb794	tbz	w8, #0x1f, 0x2eb7a0
00000000002eb798	ldr	x0, [sp, #0x8]
00000000002eb79c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb7a0	add	x0, sp, #0x8
00000000002eb7a4	mov	w1, #0x0
00000000002eb7a8	bl	__ZN9CDVariantC1Ei
00000000002eb7ac	sub	x0, x29, #0x58
00000000002eb7b0	add	x1, sp, #0x8
00000000002eb7b4	bl	__ZNK9CDVarianteqERKS_
00000000002eb7b8	mov	x19, x0
00000000002eb7bc	add	x0, sp, #0x8
00000000002eb7c0	bl	__ZN9CDVariantD1Ev
00000000002eb7c4	tbz	w19, #0x0, 0x2eb7d0
00000000002eb7c8	mov	w19, #0x1
00000000002eb7cc	b	0x2eb7dc
00000000002eb7d0	sub	x0, x29, #0x58
00000000002eb7d4	bl	__ZNK9CDVariant5AsIntEv
00000000002eb7d8	mov	x19, x0
00000000002eb7dc	sub	x0, x29, #0x58
00000000002eb7e0	bl	__ZN9CDVariantD1Ev
00000000002eb7e4	sxtb	w0, w19
00000000002eb7e8	ldp	x29, x30, [sp, #0xc0]
00000000002eb7ec	ldp	x20, x19, [sp, #0xb0]
00000000002eb7f0	add	sp, sp, #0xd0
00000000002eb7f4	ret
00000000002eb7f8	b	0x2eb80c
00000000002eb7fc	mov	x19, x0
00000000002eb800	add	x0, sp, #0x8
00000000002eb804	bl	__ZN9CDVariantD1Ev
00000000002eb808	b	0x2eb810
00000000002eb80c	mov	x19, x0
00000000002eb810	sub	x0, x29, #0x58
00000000002eb814	bl	__ZN9CDVariantD1Ev
00000000002eb818	mov	x0, x19
00000000002eb81c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000002eb820	mov	x19, x0
00000000002eb824	ldrsb	w8, [sp, #0x67]
00000000002eb828	tbz	w8, #0x1f, 0x2eb834
00000000002eb82c	ldr	x0, [sp, #0x50]
00000000002eb830	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb834	ldrsb	w8, [sp, #0x1f]
00000000002eb838	tbz	w8, #0x1f, 0x2eb818
00000000002eb83c	ldr	x0, [sp, #0x8]
00000000002eb840	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb844	b	0x2eb818
```

### `DialogModelBase::GetNumericValueFromDisplayUnitsString(CDVariant const&) const`

- **符号原名**：`__ZNK15DialogModelBase37GetNumericValueFromDisplayUnitsStringERK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000002eb8d4	sub	sp, sp, #0xa0
00000000002eb8d8	stp	x22, x21, [sp, #0x70]
00000000002eb8dc	stp	x20, x19, [sp, #0x80]
00000000002eb8e0	stp	x29, x30, [sp, #0x90]
00000000002eb8e4	add	x29, sp, #0x90
00000000002eb8e8	mov	x21, x1
00000000002eb8ec	mov	x19, x8
00000000002eb8f0	ldr	x8, [x0]
00000000002eb8f4	ldr	x8, [x8, #0xc8]
00000000002eb8f8	blr	x8
00000000002eb8fc	mov	x20, x0
00000000002eb900	mov	x0, x19
00000000002eb904	bl	__ZN9CDVariantC1Ev
00000000002eb908	stur	xzr, [x29, #-0x28]
00000000002eb90c	sub	x8, x29, #0x40
00000000002eb910	mov	x0, x21
00000000002eb914	bl	__ZNK9CDVariant8AsStringEv
00000000002eb918	sub	x0, x29, #0x40
00000000002eb91c	sub	x2, x29, #0x28
00000000002eb920	mov	x1, x20
00000000002eb924	bl	__Z12StringToUnitRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEaPd
00000000002eb928	cbz	w0, 0x2eb94c
00000000002eb92c	ldur	d0, [x29, #-0x28]
00000000002eb930	add	x0, sp, #0x8
00000000002eb934	bl	__ZN9CDVariantC1Ed
00000000002eb938	add	x1, sp, #0x8
00000000002eb93c	mov	x0, x19
00000000002eb940	bl	__ZN9CDVariantaSERKS_
00000000002eb944	add	x0, sp, #0x8
00000000002eb948	bl	__ZN9CDVariantD1Ev
00000000002eb94c	ldursb	w8, [x29, #-0x29]
00000000002eb950	tbz	w8, #0x1f, 0x2eb95c
00000000002eb954	ldur	x0, [x29, #-0x40]
00000000002eb958	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb95c	ldp	x29, x30, [sp, #0x90]
00000000002eb960	ldp	x20, x19, [sp, #0x80]
00000000002eb964	ldp	x22, x21, [sp, #0x70]
00000000002eb968	add	sp, sp, #0xa0
00000000002eb96c	ret
00000000002eb970	mov	x20, x0
00000000002eb974	add	x0, sp, #0x8
00000000002eb978	bl	__ZN9CDVariantD1Ev
00000000002eb97c	b	0x2eb988
00000000002eb980	b	0x2eb984
00000000002eb984	mov	x20, x0
00000000002eb988	ldursb	w8, [x29, #-0x29]
00000000002eb98c	tbz	w8, #0x1f, 0x2eb9a0
00000000002eb990	ldur	x0, [x29, #-0x40]
00000000002eb994	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb998	b	0x2eb9a0
00000000002eb99c	mov	x20, x0
00000000002eb9a0	mov	x0, x19
00000000002eb9a4	bl	__ZN9CDVariantD1Ev
00000000002eb9a8	mov	x0, x20
00000000002eb9ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::SGetPathRoot(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15DialogModelBase12SGetPathRootERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000002eb4f8	sub	sp, sp, #0x40
00000000002eb4fc	stp	x20, x19, [sp, #0x20]
00000000002eb500	stp	x29, x30, [sp, #0x30]
00000000002eb504	add	x29, sp, #0x30
00000000002eb508	mov	x19, x8
00000000002eb50c	stp	xzr, xzr, [x8]
00000000002eb510	str	xzr, [x8, #0x10]
00000000002eb514	ldrb	w9, [x0, #0x17]
00000000002eb518	sxtb	w8, w9
00000000002eb51c	ldp	x10, x11, [x0]
00000000002eb520	cmp	w8, #0x0
00000000002eb524	csel	x8, x10, x0, lt
00000000002eb528	csel	x9, x11, x9, lt
00000000002eb52c	cbz	x9, 0x2eb5b4
00000000002eb530	mov	x1, x0
00000000002eb534	add	x9, x8, x9
00000000002eb538	mov	x12, x8
00000000002eb53c	mov	x0, x9
00000000002eb540	mov	x10, x12
00000000002eb544	mov	x11, x12
00000000002eb548	ldrb	w12, [x11], #0x1
00000000002eb54c	cmp	w12, #0x2e
00000000002eb550	b.eq	0x2eb564
00000000002eb554	mov	x10, x11
00000000002eb558	cmp	x11, x9
00000000002eb55c	b.ne	0x2eb548
00000000002eb560	b	0x2eb578
00000000002eb564	add	x12, x10, #0x1
00000000002eb568	mov	x0, x10
00000000002eb56c	cmp	x11, x9
00000000002eb570	b.ne	0x2eb540
00000000002eb574	b	0x2eb57c
00000000002eb578	mov	x10, x0
00000000002eb57c	sub	x8, x10, x8
00000000002eb580	cmp	x10, x9
00000000002eb584	csinv	x3, x8, xzr, ne
00000000002eb588	sub	x8, x3, #0x1
00000000002eb58c	cmn	x8, #0x3
00000000002eb590	b.hi	0x2eb5b4
00000000002eb594	mov	x0, sp
00000000002eb598	add	x4, sp, #0x18
00000000002eb59c	mov	x2, #0x0
00000000002eb5a0	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002eb5a4	ldr	q0, [sp]
00000000002eb5a8	str	q0, [x19]
00000000002eb5ac	ldr	x8, [sp, #0x10]
00000000002eb5b0	str	x8, [x19, #0x10]
00000000002eb5b4	ldp	x29, x30, [sp, #0x30]
00000000002eb5b8	ldp	x20, x19, [sp, #0x20]
00000000002eb5bc	add	sp, sp, #0x40
00000000002eb5c0	ret
```

### `DialogModelBase::CanPathBeHandled(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15DialogModelBase16CanPathBeHandledERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000002ea5a8	sub	sp, sp, #0x40
00000000002ea5ac	stp	x20, x19, [sp, #0x20]
00000000002ea5b0	stp	x29, x30, [sp, #0x30]
00000000002ea5b4	add	x29, sp, #0x30
00000000002ea5b8	mov	x20, x1
00000000002ea5bc	mov	x19, x0
00000000002ea5c0	ldr	x8, [x0, #0x38]
00000000002ea5c4	cbz	x8, 0x2ea5e8
00000000002ea5c8	add	x0, x19, #0x28
00000000002ea5cc	mov	x1, x20
00000000002ea5d0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE17SettingItemRecordEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002ea5d4	add	x8, x19, #0x30
00000000002ea5d8	cmp	x8, x0
00000000002ea5dc	b.eq	0x2ea5e8
00000000002ea5e0	mov	w19, #0x1
00000000002ea5e4	b	0x2ea630
00000000002ea5e8	mov	x0, x20
00000000002ea5ec	bl	__Z26SFindPathFormattingRequestRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ea5f0	cbz	w0, 0x2ea62c
00000000002ea5f4	add	x8, sp, #0x8
00000000002ea5f8	mov	x0, x20
00000000002ea5fc	bl	__ZL29SGetRealPathFromFormattedPathRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ea600	ldr	x8, [x19]
00000000002ea604	ldr	x8, [x8, #0x40]
00000000002ea608	add	x1, sp, #0x8
00000000002ea60c	mov	x0, x19
00000000002ea610	blr	x8
00000000002ea614	mov	x19, x0
00000000002ea618	ldrsb	w8, [sp, #0x1f]
00000000002ea61c	tbz	w8, #0x1f, 0x2ea630
00000000002ea620	ldr	x0, [sp, #0x8]
00000000002ea624	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ea628	b	0x2ea630
00000000002ea62c	mov	w19, #0x0
00000000002ea630	mov	x0, x19
00000000002ea634	ldp	x29, x30, [sp, #0x30]
00000000002ea638	ldp	x20, x19, [sp, #0x20]
00000000002ea63c	add	sp, sp, #0x40
00000000002ea640	ret
00000000002ea644	mov	x19, x0
00000000002ea648	ldrsb	w8, [sp, #0x1f]
00000000002ea64c	tbz	w8, #0x1f, 0x2ea658
00000000002ea650	ldr	x0, [sp, #0x8]
00000000002ea654	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ea658	mov	x0, x19
00000000002ea65c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::GetPendingValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15DialogModelBase22GetPendingValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000002eae98	sub	sp, sp, #0x80
00000000002eae9c	stp	x22, x21, [sp, #0x50]
00000000002eaea0	stp	x20, x19, [sp, #0x60]
00000000002eaea4	stp	x29, x30, [sp, #0x70]
00000000002eaea8	add	x29, sp, #0x70
00000000002eaeac	mov	x21, x1
00000000002eaeb0	mov	x20, x0
00000000002eaeb4	mov	x19, x8
00000000002eaeb8	mov	x0, x8
00000000002eaebc	bl	__ZN9CDVariantC1Ev
00000000002eaec0	add	x0, x20, #0x10
00000000002eaec4	mov	x1, x21
00000000002eaec8	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002eaecc	add	x8, x20, #0x18
00000000002eaed0	cmp	x8, x0
00000000002eaed4	b.eq	0x2eaef8
00000000002eaed8	add	x1, x0, #0x38
00000000002eaedc	add	x0, sp, #0x8
00000000002eaee0	bl	__ZN9CDVariantC1ERKS_
00000000002eaee4	add	x1, sp, #0x8
00000000002eaee8	mov	x0, x19
00000000002eaeec	bl	__ZN9CDVariantaSERKS_
00000000002eaef0	add	x0, sp, #0x8
00000000002eaef4	bl	__ZN9CDVariantD1Ev
00000000002eaef8	ldp	x29, x30, [sp, #0x70]
00000000002eaefc	ldp	x20, x19, [sp, #0x60]
00000000002eaf00	ldp	x22, x21, [sp, #0x50]
00000000002eaf04	add	sp, sp, #0x80
00000000002eaf08	ret
00000000002eaf0c	mov	x20, x0
00000000002eaf10	add	x0, sp, #0x8
00000000002eaf14	bl	__ZN9CDVariantD1Ev
00000000002eaf18	b	0x2eaf24
00000000002eaf1c	b	0x2eaf20
00000000002eaf20	mov	x20, x0
00000000002eaf24	mov	x0, x19
00000000002eaf28	bl	__ZN9CDVariantD1Ev
00000000002eaf2c	mov	x0, x20
00000000002eaf30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::GetIsSetValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15DialogModelBase20GetIsSetValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000002ea448	sub	sp, sp, #0x80
00000000002ea44c	stp	x20, x19, [sp, #0x60]
00000000002ea450	stp	x29, x30, [sp, #0x70]
00000000002ea454	add	x29, sp, #0x70
00000000002ea458	mov	x19, x8
00000000002ea45c	ldr	x8, [x0]
00000000002ea460	ldr	x9, [x8, #0x10]
00000000002ea464	add	x8, sp, #0x18
00000000002ea468	blr	x9
00000000002ea46c	ldr	w8, [sp, #0x5c]
00000000002ea470	cbz	w8, 0x2ea498
00000000002ea474	cmp	w8, #0x6
00000000002ea478	b.ne	0x2ea4a0
00000000002ea47c	add	x8, sp, #0x8
00000000002ea480	add	x0, sp, #0x18
00000000002ea484	bl	__ZNK9CDVariant7AsColorEv
00000000002ea488	ldr	w8, [sp, #0x10]
00000000002ea48c	cmp	w8, #0x0
00000000002ea490	cset	w1, ne
00000000002ea494	b	0x2ea4a4
00000000002ea498	mov	w1, #0x0
00000000002ea49c	b	0x2ea4a4
00000000002ea4a0	mov	w1, #0x1
00000000002ea4a4	mov	x0, x19
00000000002ea4a8	bl	__ZN9CDVariantC1Eb
00000000002ea4ac	add	x0, sp, #0x18
00000000002ea4b0	bl	__ZN9CDVariantD1Ev
00000000002ea4b4	ldp	x29, x30, [sp, #0x70]
00000000002ea4b8	ldp	x20, x19, [sp, #0x60]
00000000002ea4bc	add	sp, sp, #0x80
00000000002ea4c0	ret
00000000002ea4c4	b	0x2ea4c8
00000000002ea4c8	mov	x19, x0
00000000002ea4cc	add	x0, sp, #0x18
00000000002ea4d0	bl	__ZN9CDVariantD1Ev
00000000002ea4d4	mov	x0, x19
00000000002ea4d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::GetStringInDisplayUnits(CDVariant const&) const`

- **符号原名**：`__ZNK15DialogModelBase23GetStringInDisplayUnitsERK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000002eb848	sub	sp, sp, #0x50
00000000002eb84c	stp	x22, x21, [sp, #0x20]
00000000002eb850	stp	x20, x19, [sp, #0x30]
00000000002eb854	stp	x29, x30, [sp, #0x40]
00000000002eb858	add	x29, sp, #0x40
00000000002eb85c	mov	x19, x1
00000000002eb860	mov	x20, x8
00000000002eb864	ldr	x8, [x0]
00000000002eb868	ldr	x8, [x8, #0xc8]
00000000002eb86c	blr	x8
00000000002eb870	mov	x21, x0
00000000002eb874	mov	x0, x19
00000000002eb878	bl	__ZNK9CDVariant8AsDoubleEv
00000000002eb87c	add	x8, sp, #0x8
00000000002eb880	mov	x0, x21
00000000002eb884	bl	__Z19InternCoordToStringad
00000000002eb888	add	x1, sp, #0x8
00000000002eb88c	mov	x0, x20
00000000002eb890	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002eb894	ldrsb	w8, [sp, #0x1f]
00000000002eb898	tbz	w8, #0x1f, 0x2eb8a4
00000000002eb89c	ldr	x0, [sp, #0x8]
00000000002eb8a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb8a4	ldp	x29, x30, [sp, #0x40]
00000000002eb8a8	ldp	x20, x19, [sp, #0x30]
00000000002eb8ac	ldp	x22, x21, [sp, #0x20]
00000000002eb8b0	add	sp, sp, #0x50
00000000002eb8b4	ret
00000000002eb8b8	mov	x19, x0
00000000002eb8bc	ldrsb	w8, [sp, #0x1f]
00000000002eb8c0	tbz	w8, #0x1f, 0x2eb8cc
00000000002eb8c4	ldr	x0, [sp, #0x8]
00000000002eb8c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eb8cc	mov	x0, x19
00000000002eb8d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::CommitAllValues(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CDVariant, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, CDVariant>>> const&)`

- **符号原名**：`__ZN15DialogModelBase15CommitAllValuesERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE9CDVariantNS0_4lessIS7_EENS5_INS0_4pairIKS7_S8_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000002ea7a0	stp	x22, x21, [sp, #-0x30]!
00000000002ea7a4	stp	x20, x19, [sp, #0x10]
00000000002ea7a8	stp	x29, x30, [sp, #0x20]
00000000002ea7ac	add	x29, sp, #0x20
00000000002ea7b0	mov	x19, x1
00000000002ea7b4	ldr	x21, [x19], #0x8
00000000002ea7b8	cmp	x21, x19
00000000002ea7bc	b.eq	0x2ea814
00000000002ea7c0	mov	x20, x0
00000000002ea7c4	add	x2, x21, #0x20
00000000002ea7c8	add	x1, x21, #0x38
00000000002ea7cc	ldr	x8, [x20]
00000000002ea7d0	ldr	x8, [x8, #0xe8]
00000000002ea7d4	mov	x0, x20
00000000002ea7d8	blr	x8
00000000002ea7dc	ldr	x9, [x21, #0x8]
00000000002ea7e0	cbz	x9, 0x2ea7f4
00000000002ea7e4	mov	x8, x9
00000000002ea7e8	ldr	x9, [x9]
00000000002ea7ec	cbnz	x9, 0x2ea7e4
00000000002ea7f0	b	0x2ea808
00000000002ea7f4	ldr	x8, [x21, #0x10]
00000000002ea7f8	ldr	x9, [x8]
00000000002ea7fc	cmp	x9, x21
00000000002ea800	mov	x21, x8
00000000002ea804	b.ne	0x2ea7f4
00000000002ea808	mov	x21, x8
00000000002ea80c	cmp	x8, x19
00000000002ea810	b.ne	0x2ea7c4
00000000002ea814	ldp	x29, x30, [sp, #0x20]
00000000002ea818	ldp	x20, x19, [sp, #0x10]
00000000002ea81c	ldp	x22, x21, [sp], #0x30
00000000002ea820	ret
```

### `DialogModelBase::ExtractValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15DialogModelBase19ExtractValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000002eaf34	stp	x22, x21, [sp, #-0x30]!
00000000002eaf38	stp	x20, x19, [sp, #0x10]
00000000002eaf3c	stp	x29, x30, [sp, #0x20]
00000000002eaf40	add	x29, sp, #0x20
00000000002eaf44	mov	x21, x1
00000000002eaf48	mov	x20, x0
00000000002eaf4c	mov	x19, x8
00000000002eaf50	mov	x0, x8
00000000002eaf54	bl	__ZN9CDVariantC1Ev
00000000002eaf58	ldr	x8, [x20, #0x38]
00000000002eaf5c	cbz	x8, 0x2eaf84
00000000002eaf60	add	x0, x20, #0x28
00000000002eaf64	mov	x1, x21
00000000002eaf68	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE17SettingItemRecordEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002eaf6c	add	x8, x20, #0x30
00000000002eaf70	cmp	x8, x0
00000000002eaf74	b.eq	0x2eaf84
00000000002eaf78	add	x1, x0, #0x50
00000000002eaf7c	mov	x0, x19
00000000002eaf80	bl	__ZN9CDVariantaSERKS_
00000000002eaf84	ldp	x29, x30, [sp, #0x20]
00000000002eaf88	ldp	x20, x19, [sp, #0x10]
00000000002eaf8c	ldp	x22, x21, [sp], #0x30
00000000002eaf90	ret
00000000002eaf94	mov	x20, x0
00000000002eaf98	mov	x0, x19
00000000002eaf9c	bl	__ZN9CDVariantD1Ev
00000000002eafa0	mov	x0, x20
00000000002eafa4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DialogModelBase::TypeForValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15DialogModelBase12TypeForValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000002ea50c	sub	sp, sp, #0x70
00000000002ea510	stp	x20, x19, [sp, #0x50]
00000000002ea514	stp	x29, x30, [sp, #0x60]
00000000002ea518	add	x29, sp, #0x60
00000000002ea51c	mov	x19, x1
00000000002ea520	mov	x20, x0
00000000002ea524	ldr	x8, [x0]
00000000002ea528	ldr	x8, [x8, #0x40]
00000000002ea52c	blr	x8
00000000002ea530	cbz	w0, 0x2ea55c
00000000002ea534	ldr	x8, [x20]
00000000002ea538	ldr	x9, [x8, #0x10]
00000000002ea53c	add	x8, sp, #0x8
00000000002ea540	mov	x0, x20
00000000002ea544	mov	x1, x19
00000000002ea548	blr	x9
00000000002ea54c	ldr	w19, [sp, #0x4c]
00000000002ea550	add	x0, sp, #0x8
00000000002ea554	bl	__ZN9CDVariantD1Ev
00000000002ea558	b	0x2ea560
00000000002ea55c	mov	w19, #0x0
00000000002ea560	mov	x0, x19
00000000002ea564	ldp	x29, x30, [sp, #0x60]
00000000002ea568	ldp	x20, x19, [sp, #0x50]
00000000002ea56c	add	sp, sp, #0x70
00000000002ea570	ret
```

### `DialogModelBase::~DialogModelBase()`

- **符号原名**：`__ZN15DialogModelBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000026fc70	stp	x20, x19, [sp, #-0x20]!
000000000026fc74	stp	x29, x30, [sp, #0x10]
000000000026fc78	add	x29, sp, #0x10
000000000026fc7c	mov	x19, x0
000000000026fc80	adrp	x8, 1068 ; 0x69b000
000000000026fc84	add	x8, x8, #0xe80
000000000026fc88	add	x8, x8, #0x10
000000000026fc8c	str	x8, [x0], #0x40
000000000026fc90	ldr	x1, [x19, #0x48]
000000000026fc94	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000026fc98	add	x0, x19, #0x28
000000000026fc9c	ldr	x1, [x19, #0x30]
000000000026fca0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE17SettingItemRecordEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000026fca4	add	x0, x19, #0x10
000000000026fca8	ldr	x1, [x19, #0x18]
000000000026fcac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000026fcb0	mov	x0, x19
000000000026fcb4	ldp	x29, x30, [sp, #0x10]
000000000026fcb8	ldp	x20, x19, [sp], #0x20
000000000026fcbc	ret
```

### `DialogModelBase::Commit()`

- **符号原名**：`__ZN15DialogModelBase6CommitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000002ea750	stp	x22, x21, [sp, #-0x30]!
00000000002ea754	stp	x20, x19, [sp, #0x10]
00000000002ea758	stp	x29, x30, [sp, #0x20]
00000000002ea75c	add	x29, sp, #0x20
00000000002ea760	mov	x19, x0
00000000002ea764	add	x20, x0, #0x10
00000000002ea768	ldr	x8, [x0]
00000000002ea76c	ldr	x8, [x8, #0xf0]
00000000002ea770	mov	x1, x20
00000000002ea774	blr	x8
00000000002ea778	mov	x21, x19
00000000002ea77c	ldr	x1, [x21, #0x18]!
00000000002ea780	mov	x0, x20
00000000002ea784	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000002ea788	str	x21, [x19, #0x10]
00000000002ea78c	stp	xzr, xzr, [x21]
00000000002ea790	ldp	x29, x30, [sp, #0x20]
00000000002ea794	ldp	x20, x19, [sp, #0x10]
00000000002ea798	ldp	x22, x21, [sp], #0x30
00000000002ea79c	ret
```

### `DialogModelBase::AddPendingCommit(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&)`

- **符号原名**：`__ZN15DialogModelBase16AddPendingCommitERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000002ebbb4	sub	sp, sp, #0x30
00000000002ebbb8	stp	x20, x19, [sp, #0x10]
00000000002ebbbc	stp	x29, x30, [sp, #0x20]
00000000002ebbc0	add	x29, sp, #0x20
00000000002ebbc4	mov	x19, x2
00000000002ebbc8	add	x0, x0, #0x10
00000000002ebbcc	str	x1, [sp, #0x8]
00000000002ebbd0	adrp	x2, 911 ; 0x67a000
00000000002ebbd4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002ebbd8	add	x3, sp, #0x8
00000000002ebbdc	mov	x4, sp
00000000002ebbe0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002ebbe4	add	x0, x0, #0x38
00000000002ebbe8	mov	x1, x19
00000000002ebbec	bl	__ZN9CDVariantaSERKS_
00000000002ebbf0	ldp	x29, x30, [sp, #0x20]
00000000002ebbf4	ldp	x20, x19, [sp, #0x10]
00000000002ebbf8	add	sp, sp, #0x30
00000000002ebbfc	ret
```

### `DialogModelBase::AddPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15DialogModelBase7AddPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000002eb6f4	stp	x20, x19, [sp, #-0x20]!
00000000002eb6f8	stp	x29, x30, [sp, #0x10]
00000000002eb6fc	add	x29, sp, #0x10
00000000002eb700	mov	x19, x1
00000000002eb704	mov	x20, x0
00000000002eb708	ldr	x8, [x0]
00000000002eb70c	ldr	x8, [x8, #0x40]
00000000002eb710	blr	x8
00000000002eb714	cbz	w0, 0x2eb730
00000000002eb718	add	x0, x20, #0x40
00000000002eb71c	mov	x1, x19
00000000002eb720	mov	x2, x19
00000000002eb724	ldp	x29, x30, [sp, #0x10]
00000000002eb728	ldp	x20, x19, [sp], #0x20
00000000002eb72c	b	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002eb730	ldp	x29, x30, [sp, #0x10]
00000000002eb734	ldp	x20, x19, [sp], #0x20
00000000002eb738	ret
```

### `DialogModelBase::DialogModelBase()`

- **符号原名**：`__ZN15DialogModelBaseC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002ea3fc	adrp	x8, 945 ; 0x69b000
00000000002ea400	add	x8, x8, #0xe90
00000000002ea404	str	x8, [x0]
00000000002ea408	strb	wzr, [x0, #0x8]
00000000002ea40c	mov	x8, x0
00000000002ea410	str	xzr, [x8, #0x18]!
00000000002ea414	str	x8, [x0, #0x10]
00000000002ea418	mov	x8, x0
00000000002ea41c	str	xzr, [x8, #0x30]!
00000000002ea420	stp	xzr, x8, [x0, #0x20]
00000000002ea424	str	xzr, [x0, #0x50]
00000000002ea428	mov	x8, x0
00000000002ea42c	str	xzr, [x8, #0x48]!
00000000002ea430	stp	xzr, x8, [x0, #0x38]
00000000002ea434	ret
```

### `DialogModelBase::ValidateDialog() const`

- **符号原名**：`__ZNK15DialogModelBase14ValidateDialogEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002ebb68	sub	sp, sp, #0x30
00000000002ebb6c	stp	x29, x30, [sp, #0x20]
00000000002ebb70	add	x29, sp, #0x20
00000000002ebb74	mov	x0, x8
00000000002ebb78	adrp	x8, 965 ; 0x6b0000
00000000002ebb7c	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002ebb80	stur	x8, [x29, #-0x8]
00000000002ebb84	stp	xzr, xzr, [sp]
00000000002ebb88	str	xzr, [sp, #0x10]
00000000002ebb8c	sub	x1, x29, #0x8
00000000002ebb90	mov	x2, sp
00000000002ebb94	bl	__ZN16ValidationRecordC2ERKPK10__CFStringRNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
00000000002ebb98	ldp	x29, x30, [sp, #0x20]
00000000002ebb9c	add	sp, sp, #0x30
00000000002ebba0	ret
```

### `DialogModelBase::DoesPathHaveAnOutstandingChange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15DialogModelBase31DoesPathHaveAnOutstandingChangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000002ea720	stp	x20, x19, [sp, #-0x20]!
00000000002ea724	stp	x29, x30, [sp, #0x10]
00000000002ea728	add	x29, sp, #0x10
00000000002ea72c	mov	x19, x0
00000000002ea730	add	x0, x0, #0x10
00000000002ea734	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE9CDVariantEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002ea738	add	x8, x19, #0x18
00000000002ea73c	cmp	x8, x0
00000000002ea740	cset	w0, ne
00000000002ea744	ldp	x29, x30, [sp, #0x10]
00000000002ea748	ldp	x20, x19, [sp], #0x20
00000000002ea74c	ret
```

### `DialogModelBase::SetSettingsTable(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, SettingItemRecord, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, SettingItemRecord>>> const&)`

- **符号原名**：`__ZN15DialogModelBase16SetSettingsTableERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE17SettingItemRecordNS0_4lessIS7_EENS5_INS0_4pairIKS7_S8_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000002ea4f0	add	x0, x0, #0x28
00000000002ea4f4	cmp	x0, x1
00000000002ea4f8	b.eq	0x2ea508
00000000002ea4fc	mov	x2, x1
00000000002ea500	ldr	x1, [x2], #0x8
00000000002ea504	b	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE17SettingItemRecordEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE14__assign_multiINS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEEEvT_SN_
00000000002ea508	ret
```

### `DialogModelBase::SetAutoCommit(bool)`

- **符号原名**：`__ZN15DialogModelBase13SetAutoCommitEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002ea4dc	ldrb	w8, [x0, #0x8]
00000000002ea4e0	cmp	w8, w1
00000000002ea4e4	b.eq	0x2ea4ec
00000000002ea4e8	strb	w1, [x0, #0x8]
00000000002ea4ec	ret
```


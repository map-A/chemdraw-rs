# 类反汇编规范：`MolDB_Mst`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`CoreChemistry`
- **方法总数**：79

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MolDB_Mst::MolDB_Mst()` | 66 | Complex |
| `MolDB_Mst::MolDB_Mst()` | 1 | Trivial/Inline |
| `MolDB_Mst::~MolDB_Mst()` | 50 | Complex |
| `MolDB_Mst::~MolDB_Mst()` | 1 | Trivial/Inline |
| `MolDB_Mst::~MolDB_Mst()` | 5 | Medium |
| `MolDB_Mst::UsesHitAB() const` | 11 | Medium |
| `MolDB_Mst::IsLocked() const` | 11 | Medium |
| `MolDB_Mst::IsReadOnly() const` | 5 | Medium |
| `MolDB_Mst::IsExclusive() const` | 5 | Medium |
| `MolDB_Mst::GetName() const` | 11 | Medium |
| `MolDB_Mst::GetMst(long long, unsigned int, MolStg const*&, ccErr**) const` | 2 | Trivial/Inline |
| `MolDB_Mst::HasHashFile() const` | 2 | Trivial/Inline |
| `MolDB_Mst::GetVersion() const` | 3 | Trivial/Inline |
| `MolDB_Mst::GetVersionString(Tristate) const` | 36 | Complex |
| `MolDB_Mst::SetMstSecurity(MstSecurity const&)` | 2 | Trivial/Inline |
| `MolDB_Mst::ClearSecurity()` | 2 | Trivial/Inline |
| `MolDB_Mst::NMols() const` | 2 | Trivial/Inline |
| `MolDB_Mst::Expand(int)` | 30 | Medium |
| `MolDB_Mst::GetSomeKeyfile(mstFileType)` | 1 | Trivial/Inline |
| `MolDB_Mst::InsertOrExciseRecords_Priv(bool, int, int, ccErr**)` | 77 | Complex |
| `MolDB_Mst::InsertBlankRecords(int, int, ccErr**)` | 65 | Complex |
| `MolDB_Mst::ExciseRecords(int, int, ccErr**)` | 58 | Complex |
| `MolDB_Mst::GetSomeMolDBfile(mstFileType)` | 29 | Medium |
| `MolDB_Mst::GetKey(int, mstFileType) const` | 19 | Medium |
| `MolDB_Mst::GetSimilarityScreen(int, MolDB_Mst::MissingAction) const` | 58 | Complex |
| `MolDB_Mst::GetScreenParameters(mstFileType) const` | 6 | Medium |
| `MolDB_Mst::GetStatistics(mstFileType) const` | 7 | Medium |
| `MolDB_Mst::SetStatistics(mstStatistics const&, mstFileType)` | 10 | Medium |
| `MolDB_Mst::FlushAccumulatedStatistics()` | 32 | Medium |
| `MolDB_Mst::GetStructHitMap() const` | 6 | Medium |
| `MolDB_Mst::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**, bool, bool, MstSecurity const&)` | 406 | Complex |
| `MolDB_Mst::Create(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short)` | 2 | Trivial/Inline |
| `MolDB_Mst::CreateMstDb(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, unsigned int)` | 131 | Complex |
| `MolDB_Mst::DeleteFiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 37 | Complex |
| `MolDB_Mst::CreateOneKeyfile(mstFileType, bool (*)(int, int))` | 201 | Complex |
| `MolDB_Mst::IsSomeKeyfileOpen(mstFileType) const` | 5 | Medium |
| `MolDB_Mst::CreateHashFile(bool (*)(int, int), int)` | 145 | Complex |
| `MolDB_Mst::ResizeHashFile(bool (*)(int, int), int, bool)` | 81 | Complex |
| `MolDB_Mst::IsOpen() const` | 14 | Medium |
| `MolDB_Mst::Lock()` | 44 | Complex |
| `MolDB_Mst::Unlock()` | 32 | Medium |
| `MolDB_Mst::Close()` | 30 | Medium |
| `MolDB_Mst::GetMst(int, MolStg const*&, ccErr**, bool) const` | 70 | Complex |
| `MolDB_Mst::GetMolFromMolstg(int, MolKey const*, CdxMol&, unsigned int*, ccErr**) const` | 229 | Complex |
| `MolDB_Mst::IsNewID_Impl(int, ccErr**) const` | 137 | Complex |
| `MolDB_Mst::GetMol_Impl(int, CdxMol&, ccErr**, bool) const` | 162 | Complex |
| `MolDB_Mst::PutMol_Impl(CdxMol&, int, bool, bool, bool, unsigned int)` | 401 | Complex |
| `MolDB_Mst::DeleteMol_Impl(int, bool, bool)` | 84 | Complex |
| `MolDB_Mst::AssignID(bool, bool)` | 55 | Complex |
| `MolDB_Mst::UnassignID(int)` | 48 | Complex |
| `MolDB_Mst::SetBytesPerCoordinate(int)` | 38 | Complex |
| `MolDB_Mst::Compress_mstdb(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool (*)(void*, int, bool), void*, HitList const*, ccErr**)` | 78 | Complex |
| `MolDB_Mst::Upgrade(unsigned short, std::__1::map<mstFileType, ScreenParameters, std::__1::less<mstFileType>, std::__1::allocator<std::__1::pair<mstFileType const, ScreenParameters>>> const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool (*)(void*, int, bool), void*, ccLogOrganizer*, HitList const*)` | 188 | Complex |
| `MolDB_Mst::Truncate(int, ccErr**)` | 251 | Complex |
| `MolDB_Mst::Copy(MolDB&, HitList const&, bool, ccSparseSet*, cs::csVirtualProgressDialog*) const` | 187 | Complex |
| `MolDB_Mst::TransferKeysAndMst(int, MolDB_Mst&) const` | 133 | Complex |
| `MolDB_Mst::CopyHeaders(MolDB&) const` | 68 | Complex |
| `MolDB_Mst::GetDateMolWritten(int, csCompactTime&, MolDB::ChangeType) const` | 54 | Complex |
| `MolDB_Mst::LastUpgradeDate(csCompactTime&, MolDB::UpgradeType) const` | 58 | Complex |
| `MolDB_Mst::GetTautomerFlagsAndVersion() const` | 2 | Trivial/Inline |
| `MolDB_Mst::AdoptTautomericMode() const` | 15 | Medium |
| `MolDB_Mst::PrepSearch_Impl(MolQuery const&, csTimeout_Base*, bool (*)(AbasHitMapPerComponent const&, void*), void*)` | 34 | Complex |
| `MolDB_Mst::DoSearch_Impl(HitList&, csTimeout_Base*, void (*)(csTimeout_Base&, int)) const` | 514 | Complex |
| `MolDB_Mst::GetFragIndexSubset(HitList&, HitList&) const` | 2 | Trivial/Inline |
| `MolDB_Mst::FetchMolecule(int, void*)` | 6 | Medium |
| `MolDB_Mst::GetVersion(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `MolDB_Mst::MakeFilename(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, mstFileType)` | 77 | Complex |
| `MolDB_Mst::IsTooOldToUpdate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 11 | Medium |
| `MolDB_Mst::SuppressNormalization() const` | 3 | Trivial/Inline |
| `MolDB_Mst::SuppressNormalization(bool)` | 47 | Complex |
| `MolDB_Mst::RenameFiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 36 | Complex |
| `MolDB_Mst::UndoUpgrade(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 402 | Complex |
| `MolDB_Mst::DumpOverview() const` | 398 | Complex |
| `MolDB_Mst::FilesExist(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 16 | Medium |
| `MolDB_Mst::IsReadOnly(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 90 | Complex |
| `MolDB_Mst::ChangeMstVersion(unsigned short, unsigned short, ccErr**)` | 144 | Complex |
| `MolDB_Mst::IsBuffered() const` | 3 | Trivial/Inline |
| `MolDB_Mst::IsMolServer() const` | 2 | Trivial/Inline |
| `MolDB_Mst::GetVersionString() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MolDB_Mst::DoSearch_Impl(HitList&, csTimeout_Base*, void (*)(csTimeout_Base&, int)) const`

- **符号原名**：`__ZNK9MolDB_Mst13DoSearch_ImplER7HitListP14csTimeout_BasePFvRS2_iE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：514 行

```asm
000000000002919c	sub	sp, sp, #0x1b0
00000000000291a0	stp	x28, x27, [sp, #0x150]
00000000000291a4	stp	x26, x25, [sp, #0x160]
00000000000291a8	stp	x24, x23, [sp, #0x170]
00000000000291ac	stp	x22, x21, [sp, #0x180]
00000000000291b0	stp	x20, x19, [sp, #0x190]
00000000000291b4	stp	x29, x30, [sp, #0x1a0]
00000000000291b8	add	x29, sp, #0x1a0
00000000000291bc	mov	x22, x3
00000000000291c0	mov	x21, x2
00000000000291c4	str	x1, [sp, #0x20]
00000000000291c8	mov	x19, x0
00000000000291cc	ldr	x0, [x0, #0xa0]
00000000000291d0	bl	__ZNK9mstSearch23GetRevisedSearchOptionsEv
00000000000291d4	mov	x25, x0
00000000000291d8	ldr	x8, [x19]
00000000000291dc	ldr	x8, [x8, #0x90]
00000000000291e0	mov	x0, x19
00000000000291e4	blr	x8
00000000000291e8	str	w0, [sp, #0x2c]
00000000000291ec	ldr	x8, [x19, #0x10]
00000000000291f0	ldr	x0, [x8, #0x58]
00000000000291f4	cbz	x0, 0x2920c
00000000000291f8	ldr	x8, [x0]
00000000000291fc	ldr	x8, [x8, #0x18]
0000000000029200	blr	x8
0000000000029204	eor	w20, w0, #0x1
0000000000029208	b	0x29210
000000000002920c	mov	w20, #0x0
0000000000029210	ldrsw	x27, [x25, #0xc]
0000000000029214	sub	x23, x29, #0x98
0000000000029218	sub	x0, x29, #0x98
000000000002921c	mov	w1, #0x0
0000000000029220	mov	w2, #0x0
0000000000029224	bl	__ZN9csTimeoutC2Eib
0000000000029228	cmp	x21, #0x0
000000000002922c	csel	x21, x23, x21, eq
0000000000029230	ldr	x23, [sp, #0x20]
0000000000029234	str	x23, [x19, #0xa8]
0000000000029238	bl	__Z16csGetRealTime_msv
000000000002923c	ldr	w8, [sp, #0x2c]
0000000000029240	add	w24, w8, #0x1
0000000000029244	sub	x0, x29, #0xc8
0000000000029248	mov	x1, x24
000000000002924c	bl	__ZN11csSetVectorC1Ei
0000000000029250	add	x0, sp, #0xa8
0000000000029254	mov	x1, x24
0000000000029258	bl	__ZN11csSetVectorC1Ei
000000000002925c	ldr	x0, [x19, #0x98]
0000000000029260	bl	__ZNK9MolDBFile6IsOpenEv
0000000000029264	cbz	w0, 0x29334
0000000000029268	ldr	x0, [x19, #0xa0]
000000000002926c	mov	w1, #0x0
0000000000029270	bl	__ZNK9mstSearch20GetManifoldStructureEi
0000000000029274	cbz	x0, 0x29334
0000000000029278	ldr	w8, [x25]
000000000002927c	mov	w9, #0x5
0000000000029280	bics	wzr, w9, w8
0000000000029284	b.ne	0x29334
0000000000029288	ldr	x8, [x19]
000000000002928c	ldr	x8, [x8, #0x70]
0000000000029290	mov	x0, x19
0000000000029294	blr	x8
0000000000029298	cmp	w0, #0x48
000000000002929c	b.lo	0x29334
00000000000292a0	mov	w8, #0x1
00000000000292a4	strb	w8, [x19, #0x8]
00000000000292a8	ldr	x0, [x19, #0xa0]
00000000000292ac	mov	w1, #0x0
00000000000292b0	bl	__ZNK9mstSearch20GetManifoldStructureEi
00000000000292b4	mov	x1, x0
00000000000292b8	ldr	x0, [x19, #0x98]
00000000000292bc	sub	x2, x29, #0xc8
00000000000292c0	bl	__ZNK7Hshfile12FindAllCandsERK20ccMoleculeOrReactionR7HitList
00000000000292c4	cbz	w20, 0x292f8
00000000000292c8	ldr	x8, [x19, #0x10]
00000000000292cc	ldr	x0, [x8, #0x58]
00000000000292d0	ldr	x8, [x0]
00000000000292d4	ldr	x8, [x8, #0x28]
00000000000292d8	sub	x1, x29, #0xc8
00000000000292dc	blr	x8
00000000000292e0	ldr	x8, [x19, #0x10]
00000000000292e4	ldr	x0, [x8, #0x58]
00000000000292e8	ldr	x8, [x0]
00000000000292ec	ldr	x8, [x8, #0x28]
00000000000292f0	add	x1, sp, #0xa8
00000000000292f4	blr	x8
00000000000292f8	ldp	x9, x8, [x29, #-0xc0]
00000000000292fc	sub	x8, x8, x9
0000000000029300	lsr	x0, x8, #2
0000000000029304	ldp	x9, x8, [sp, #0xb0]
0000000000029308	sub	x8, x8, x9
000000000002930c	lsr	x9, x8, #2
0000000000029310	add	w9, w9, w0
0000000000029314	sxtw	x9, w9
0000000000029318	sbfx	x8, x8, #2, #32
000000000002931c	stp	x8, x9, [x19, #0x50]
0000000000029320	str	x8, [x19, #0x48]
0000000000029324	sub	x28, x29, #0xc8
0000000000029328	mov	w26, #0x1
000000000002932c	mov	w20, #0x1
0000000000029330	b	0x2936c
0000000000029334	tbz	w20, #0x0, 0x2935c
0000000000029338	ldr	x8, [x19, #0x10]
000000000002933c	ldr	x0, [x8, #0x58]
0000000000029340	ldr	x8, [x0]
0000000000029344	ldr	x8, [x8, #0x20]
0000000000029348	blr	x8
000000000002934c	mov	x28, #0x0
0000000000029350	mov	w20, #0x0
0000000000029354	mov	w26, #0x1
0000000000029358	b	0x2936c
000000000002935c	mov	w26, #0x0
0000000000029360	mov	x28, #0x0
0000000000029364	mov	w20, #0x0
0000000000029368	ldr	w0, [sp, #0x2c]
000000000002936c	sxtw	x8, w0
0000000000029370	str	x8, [x19, #0x40]
0000000000029374	stp	xzr, xzr, [sp, #0x90]
0000000000029378	str	xzr, [sp, #0xa0]
000000000002937c	adrp	x0, 2284 ; 0x915000
0000000000029380	add	x0, x0, #0xb7e ; literal pool for: "MolQuery"
0000000000029384	add	x1, sp, #0x90
0000000000029388	mov	x2, #0x0
000000000002938c	bl	__Z19GetDumpOutputStreamPKcRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES0_
0000000000029390	cbz	w26, 0x293e8
0000000000029394	ldr	x8, [x19, #0x40]
0000000000029398	cmp	x8, #0x1
000000000002939c	b.ne	0x293e8
00000000000293a0	mov	x25, x0
00000000000293a4	bl	__ZN5MolDB19GetDiagnosticTargetEv
00000000000293a8	ldrb	w8, [x0, #0x17]
00000000000293ac	sxtb	w9, w8
00000000000293b0	ldr	x10, [x0, #0x8]
00000000000293b4	cmp	w9, #0x0
00000000000293b8	csel	x8, x10, x8, lt
00000000000293bc	cmp	x8, #0x0
00000000000293c0	cset	w8, ne
00000000000293c4	eor	w9, w25, #0x1
00000000000293c8	orr	w8, w9, w8
00000000000293cc	tbnz	w8, #0x0, 0x293e8
00000000000293d0	cbz	w20, 0x29844
00000000000293d4	ldp	x8, x9, [x28, #0x8]
00000000000293d8	cmp	x8, x9
00000000000293dc	b.eq	0x2985c
00000000000293e0	ldr	w0, [x8]
00000000000293e4	b	0x29860
00000000000293e8	str	wzr, [sp, #0x18]
00000000000293ec	bl	__ZN5MolDB19GetDiagnosticTargetEv
00000000000293f0	ldrb	w8, [x0, #0x17]
00000000000293f4	sxtb	w9, w8
00000000000293f8	ldr	x10, [x0, #0x8]
00000000000293fc	cmp	w9, #0x0
0000000000029400	csel	x8, x10, x8, lt
0000000000029404	cbz	x8, 0x29430
0000000000029408	ldr	x25, [x19, #0xa0]
000000000002940c	bl	__ZN5MolDB19GetDiagnosticTargetEv
0000000000029410	ldrsb	w8, [x0, #0x17]
0000000000029414	ldr	x9, [x0]
0000000000029418	cmp	w8, #0x0
000000000002941c	csel	x0, x9, x0, lt
0000000000029420	bl	__ZN2cs10csStrToIntEPKc
0000000000029424	mov	x1, x0
0000000000029428	mov	x0, x25
000000000002942c	bl	__ZN9mstSearch19SetDiagnosticTargetEi
0000000000029430	add	x0, sp, #0x60
0000000000029434	mov	x1, x24
0000000000029438	bl	__ZN11csSetVectorC1Ei
000000000002943c	cbz	w26, 0x2945c
0000000000029440	ldr	x8, [x19, #0x10]
0000000000029444	ldr	x0, [x8, #0x58]
0000000000029448	cbz	x0, 0x2945c
000000000002944c	ldr	x8, [x0]
0000000000029450	ldr	x8, [x8, #0x18]
0000000000029454	blr	x8
0000000000029458	tbz	w0, #0x0, 0x297f0
000000000002945c	mov	x24, x23
0000000000029460	ldr	x8, [x24, #0x8]!
0000000000029464	mov	x9, x23
0000000000029468	str	x8, [x9, #0x10]!
000000000002946c	stp	x9, x24, [sp, #0x8]
0000000000029470	mov	w8, #0x1
0000000000029474	str	w8, [sp, #0x1c]
0000000000029478	mov	x25, x23
000000000002947c	str	wzr, [x25, #0x28]
0000000000029480	ldp	x1, x2, [sp, #0xb0]
0000000000029484	cmp	x1, x2
0000000000029488	b.eq	0x29504
000000000002948c	cbz	x22, 0x2953c
0000000000029490	str	xzr, [x19, #0x48]
0000000000029494	ldrb	w23, [x19, #0xb0]
0000000000029498	mov	w8, #0x1
000000000002949c	strb	w8, [x19, #0xb0]
00000000000294a0	str	x1, [sp, #0xc8]
00000000000294a4	ldr	w1, [x1]
00000000000294a8	cmn	w1, #0x1
00000000000294ac	b.eq	0x294fc
00000000000294b0	str	w1, [x19, #0x34]
00000000000294b4	mov	x0, x25
00000000000294b8	bl	__ZN11csSetVector6AddHitEi
00000000000294bc	ldr	w1, [x19, #0x34]
00000000000294c0	mov	x0, x21
00000000000294c4	blr	x22
00000000000294c8	ldr	x8, [x19, #0x48]
00000000000294cc	add	x8, x8, #0x1
00000000000294d0	str	x8, [x19, #0x48]
00000000000294d4	ldr	x8, [sp, #0xc8]
00000000000294d8	add	x9, x8, #0x4
00000000000294dc	ldp	x11, x10, [sp, #0xb0]
00000000000294e0	cmp	x8, x10
00000000000294e4	csel	x8, x11, x9, eq
00000000000294e8	str	x8, [sp, #0xc8]
00000000000294ec	cmp	x8, x10
00000000000294f0	b.eq	0x294fc
00000000000294f4	ldr	w1, [x8]
00000000000294f8	b	0x294a8
00000000000294fc	strb	w23, [x19, #0xb0]
0000000000029500	ldr	x23, [sp, #0x20]
0000000000029504	cbz	w26, 0x2957c
0000000000029508	cbz	w20, 0x29524
000000000002950c	ldp	x8, x9, [x28, #0x8]
0000000000029510	str	x8, [x28, #0x20]
0000000000029514	cmp	x8, x9
0000000000029518	b.eq	0x29834
000000000002951c	ldr	w0, [x8]
0000000000029520	b	0x29580
0000000000029524	ldr	x8, [x19, #0x10]
0000000000029528	ldr	x0, [x8, #0x58]
000000000002952c	ldr	x8, [x0]
0000000000029530	ldr	x8, [x8, #0x40]
0000000000029534	blr	x8
0000000000029538	b	0x29580
000000000002953c	add	x8, sp, #0xa8
0000000000029540	cmp	x25, x8
0000000000029544	b.eq	0x29558
0000000000029548	sub	x8, x2, x1
000000000002954c	asr	x3, x8, #2
0000000000029550	ldr	x0, [sp, #0x10]
0000000000029554	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000029558	ldr	w8, [sp, #0x1c]
000000000002955c	cmp	w8, #0x0
0000000000029560	add	x8, sp, #0x60
0000000000029564	csel	x8, x23, x8, ne
0000000000029568	ldr	x9, [sp, #0xc8]
000000000002956c	str	x9, [x8, #0x20]
0000000000029570	ldr	w8, [sp, #0xd0]
0000000000029574	str	w8, [x25, #0x28]
0000000000029578	cbnz	w26, 0x29508
000000000002957c	mov	w0, #0x1
0000000000029580	str	w0, [x19, #0x34]
; ... (truncated 264 instructions)
```

### `MolDB_Mst::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**, bool, bool, MstSecurity const&)`

- **符号原名**：`__ZN9MolDB_Mst4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErrbbRK11MstSecurity`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：406 行

```asm
00000000000256c4	sub	sp, sp, #0x90
00000000000256c8	stp	x26, x25, [sp, #0x40]
00000000000256cc	stp	x24, x23, [sp, #0x50]
00000000000256d0	stp	x22, x21, [sp, #0x60]
00000000000256d4	stp	x20, x19, [sp, #0x70]
00000000000256d8	stp	x29, x30, [sp, #0x80]
00000000000256dc	add	x29, sp, #0x80
00000000000256e0	mov	x24, x5
00000000000256e4	mov	x21, x4
00000000000256e8	mov	x23, x3
00000000000256ec	mov	x20, x2
00000000000256f0	mov	x22, x1
00000000000256f4	mov	x19, x0
00000000000256f8	add	x0, sp, #0x20
00000000000256fc	mov	x1, #0x0
0000000000025700	bl	__ZN6ccErr2C1EP5ccErr
0000000000025704	ldr	x0, [x19, #0x68]
0000000000025708	mov	x1, x22
000000000002570c	mov	x2, x23
0000000000025710	mov	x3, x21
0000000000025714	mov	x4, x24
0000000000025718	bl	__ZN7Mstfile11OpenMstfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbRK11MstSecurity
000000000002571c	ldr	x8, [x19, #0x68]
0000000000025720	ldrh	w2, [x8, #0x48]
0000000000025724	adrp	x8, 2498 ; 0x9e7000
0000000000025728	add	x8, x8, #0xe84
000000000002572c	ldrh	w8, [x8]
0000000000025730	cmp	w2, w8
0000000000025734	b.hs	0x257bc
0000000000025738	adrp	x0, 2512 ; 0x9f5000
000000000002573c	add	x0, x0, #0x968
0000000000025740	adrp	x1, 2288 ; 0x915000
0000000000025744	add	x1, x1, #0xa23 ; literal pool for: "Making Mst file read-only"
0000000000025748	bl	__ZN8ccOutputlsEPKc
000000000002574c	mov	x24, x0
0000000000025750	ldr	w8, [x0, #0x74]
0000000000025754	cbnz	w8, 0x257ac
0000000000025758	ldr	x8, [x24, #0x78]!
000000000002575c	ldur	x8, [x8, #-0x18]
0000000000025760	add	x0, x24, x8
0000000000025764	add	x8, sp, #0x38
0000000000025768	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000002576c	adrp	x1, 2431 ; 0x9a4000
0000000000025770	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000025774	add	x0, sp, #0x38
0000000000025778	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000002577c	ldr	x8, [x0]
0000000000025780	ldr	x8, [x8, #0x38]
0000000000025784	mov	w1, #0xa
0000000000025788	blr	x8
000000000002578c	mov	x25, x0
0000000000025790	add	x0, sp, #0x38
0000000000025794	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000025798	mov	x0, x24
000000000002579c	mov	x1, x25
00000000000257a0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000000257a4	mov	x0, x24
00000000000257a8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000000257ac	ldr	x8, [x19, #0x68]
00000000000257b0	mov	w23, #0x1
00000000000257b4	str	w23, [x8, #0x50]
00000000000257b8	ldrh	w2, [x8, #0x48]
00000000000257bc	ldr	x0, [x19, #0x70]
00000000000257c0	cmp	w23, #0x0
00000000000257c4	cset	w24, ne
00000000000257c8	ldr	x8, [x0]
00000000000257cc	ldr	x8, [x8, #0x20]
00000000000257d0	mov	x1, x22
00000000000257d4	mov	x3, x23
00000000000257d8	mov	x4, x21
00000000000257dc	blr	x8
00000000000257e0	mov	x23, x24
00000000000257e4	ldr	x8, [sp, #0x30]
00000000000257e8	cbz	x8, 0x25820
00000000000257ec	ldr	x0, [x19, #0x68]
00000000000257f0	ldr	x8, [x0]
00000000000257f4	ldr	x8, [x8, #0x30]
00000000000257f8	blr	x8
00000000000257fc	ldr	x0, [x19, #0x70]
0000000000025800	ldr	x8, [x0]
0000000000025804	ldr	x8, [x8, #0x30]
0000000000025808	blr	x8
000000000002580c	add	x1, sp, #0x20
0000000000025810	mov	x0, x20
0000000000025814	bl	__Z6SetFREPP5ccErrR6ccErr2
0000000000025818	mov	x19, x0
000000000002581c	b	0x259b4
0000000000025820	ldr	x8, [x19, #0x70]
0000000000025824	ldr	x24, [x8, #0x120]
0000000000025828	ldrh	w25, [x24, #0x4]
000000000002582c	ldr	x8, [x19]
0000000000025830	ldr	x8, [x8, #0x70]
0000000000025834	mov	x0, x19
0000000000025838	blr	x8
000000000002583c	mov	x8, x0
0000000000025840	ldr	x0, [x19, #0x80]
0000000000025844	cmp	w8, #0x2b
0000000000025848	b.lo	0x2587c
000000000002584c	mov	x1, x22
0000000000025850	mov	x2, x25
0000000000025854	mov	x3, x23
0000000000025858	mov	x4, x21
000000000002585c	bl	__ZN9MolDBFile12OpenIfExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb
0000000000025860	ldr	x0, [x19, #0x78]
0000000000025864	mov	x1, x22
0000000000025868	mov	x2, x25
000000000002586c	mov	x3, x23
0000000000025870	mov	x4, x21
0000000000025874	bl	__ZN9MolDBFile12OpenIfExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb
0000000000025878	b	0x258a0
000000000002587c	ldr	x8, [x0]
0000000000025880	ldr	x8, [x8, #0x18]
0000000000025884	mov	x1, x25
0000000000025888	blr	x8
000000000002588c	ldr	x0, [x19, #0x78]
0000000000025890	ldr	x8, [x0]
0000000000025894	ldr	x8, [x8, #0x18]
0000000000025898	mov	x1, x25
000000000002589c	blr	x8
00000000000258a0	ldr	x8, [x19]
00000000000258a4	ldr	x8, [x8, #0x70]
00000000000258a8	mov	x0, x19
00000000000258ac	blr	x8
00000000000258b0	mov	x8, x0
00000000000258b4	ldr	x0, [x19, #0x88]
00000000000258b8	cmp	w8, #0x41
00000000000258bc	b.lo	0x258f0
00000000000258c0	mov	x1, x22
00000000000258c4	mov	x2, x25
00000000000258c8	mov	x3, x23
00000000000258cc	mov	x4, x21
00000000000258d0	bl	__ZN9MolDBFile12OpenIfExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb
00000000000258d4	ldr	x0, [x19, #0x90]
00000000000258d8	mov	x1, x22
00000000000258dc	mov	x2, x25
00000000000258e0	mov	x3, x23
00000000000258e4	mov	x4, x21
00000000000258e8	bl	__ZN9MolDBFile12OpenIfExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb
00000000000258ec	b	0x25914
00000000000258f0	ldr	x8, [x0]
00000000000258f4	ldr	x8, [x8, #0x18]
00000000000258f8	mov	x1, x25
00000000000258fc	blr	x8
0000000000025900	ldr	x0, [x19, #0x90]
0000000000025904	ldr	x8, [x0]
0000000000025908	ldr	x8, [x8, #0x18]
000000000002590c	mov	x1, x25
0000000000025910	blr	x8
0000000000025914	mov	w0, #0x40
0000000000025918	mov	x1, x22
000000000002591c	bl	__ZN9MolDBFile6ExistsE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000025920	cbz	w0, 0x2593c
0000000000025924	ldr	x0, [x19, #0x98]
0000000000025928	mov	x1, x22
000000000002592c	mov	x2, x24
0000000000025930	mov	x3, x23
0000000000025934	mov	x4, x21
0000000000025938	bl	__ZN7Hshfile8OpenHashERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK16ScreenParametersbb
000000000002593c	ldr	x0, [sp, #0x30]
0000000000025940	cbz	x0, 0x259b0
0000000000025944	cmp	x20, #0x10
0000000000025948	b.eq	0x25968
000000000002594c	str	xzr, [sp, #0x30]
0000000000025950	adrp	x1, 2288 ; 0x915000
0000000000025954	add	x1, x1, #0xa4b ; literal pool for: "Screening file is non-essential, so program will continue without it.\015\nIf problem persists, delete it."
0000000000025958	bl	__ZN5ccErr5ChainEPKcz
000000000002595c	mov	w1, #0x10
0000000000025960	mov	w2, #0x0
0000000000025964	bl	__Z15ccShowAndDeleteP5ccErrj10ccFlowType
0000000000025968	mov	w20, #0x0
000000000002596c	mov	w21, #0x7c
0000000000025970	mov	w22, #0x1
0000000000025974	cbz	w21, 0x259b0
0000000000025978	tbnz	w21, #0x0, 0x2598c
000000000002597c	mov	x8, x21
0000000000025980	lsr	w21, w21, #1
0000000000025984	add	w20, w20, #0x1
0000000000025988	tbz	w8, #0x1, 0x2597c
000000000002598c	lsl	w1, w22, w20
0000000000025990	lsr	w21, w21, #1
0000000000025994	add	w20, w20, #0x1
0000000000025998	mov	x0, x19
000000000002599c	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
00000000000259a0	ldr	x8, [x0]
00000000000259a4	ldr	x8, [x8, #0x30]
00000000000259a8	blr	x8
00000000000259ac	b	0x25974
00000000000259b0	mov	w19, #0x1
00000000000259b4	add	x0, sp, #0x20
00000000000259b8	bl	__ZN6ccErr2D1Ev
00000000000259bc	mov	x0, x19
00000000000259c0	ldp	x29, x30, [sp, #0x80]
00000000000259c4	ldp	x20, x19, [sp, #0x70]
00000000000259c8	ldp	x22, x21, [sp, #0x60]
00000000000259cc	ldp	x24, x23, [sp, #0x50]
00000000000259d0	ldp	x26, x25, [sp, #0x40]
00000000000259d4	add	sp, sp, #0x90
00000000000259d8	ret
00000000000259dc	b	0x25d08
00000000000259e0	mov	x24, x1
00000000000259e4	mov	x25, x0
00000000000259e8	add	x0, sp, #0x38
00000000000259ec	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000259f0	b	0x25a08
00000000000259f4	mov	x24, x1
00000000000259f8	mov	x25, x0
00000000000259fc	b	0x25a10
0000000000025a00	mov	x24, x1
0000000000025a04	mov	x25, x0
0000000000025a08	cmp	w23, #0x0
0000000000025a0c	cset	w23, ne
0000000000025a10	mov	x0, x25
0000000000025a14	cmp	w24, #0x4
0000000000025a18	b.ne	0x25a48
0000000000025a1c	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000025a20	ldr	x24, [x0, #0x10]
0000000000025a24	str	xzr, [x0, #0x10]
0000000000025a28	ldr	x0, [sp, #0x30]
0000000000025a2c	cbz	x0, 0x25a3c
0000000000025a30	ldr	x8, [x0]
0000000000025a34	ldr	x8, [x8, #0x8]
0000000000025a38	blr	x8
0000000000025a3c	str	x24, [sp, #0x30]
0000000000025a40	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000025a44	b	0x257e4
0000000000025a48	cmp	w24, #0x3
0000000000025a4c	b.ne	0x25a90
0000000000025a50	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000025a54	ldr	x8, [x0]
0000000000025a58	ldr	x8, [x8, #0x10]
0000000000025a5c	blr	x8
0000000000025a60	mov	x1, x0
0000000000025a64	add	x0, sp, #0x8
0000000000025a68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000025a6c	add	x0, sp, #0x20
0000000000025a70	add	x1, sp, #0x8
0000000000025a74	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000025a78	ldrsb	w8, [sp, #0x1f]
0000000000025a7c	tbz	w8, #0x1f, 0x25a88
0000000000025a80	ldr	x0, [sp, #0x8]
0000000000025a84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000025a88	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000025a8c	b	0x257e4
0000000000025a90	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000025a94	cmp	w24, #0x2
0000000000025a98	b.ne	0x25aec
0000000000025a9c	mov	x25, x0
0000000000025aa0	ldr	x8, [x0]
0000000000025aa4	ldr	x8, [x8, #0x10]
0000000000025aa8	blr	x8
; ... (truncated 156 instructions)
```

### `MolDB_Mst::UndoUpgrade(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN9MolDB_Mst11UndoUpgradeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：402 行

```asm
000000000002b1c8	stp	x28, x27, [sp, #-0x60]!
000000000002b1cc	stp	x26, x25, [sp, #0x10]
000000000002b1d0	stp	x24, x23, [sp, #0x20]
000000000002b1d4	stp	x22, x21, [sp, #0x30]
000000000002b1d8	stp	x20, x19, [sp, #0x40]
000000000002b1dc	stp	x29, x30, [sp, #0x50]
000000000002b1e0	add	x29, sp, #0x50
000000000002b1e4	mov	w9, #0x28c0
000000000002b1e8	adrp	x16, 2425 ; 0x9a4000
000000000002b1ec	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000002b1f0	blr	x16
000000000002b1f4	sub	sp, sp, #0x2, lsl #12
000000000002b1f8	sub	sp, sp, #0x8c0
000000000002b1fc	mov	x19, x1
000000000002b200	mov	x20, x0
000000000002b204	add	x22, sp, #0x1, lsl #12
000000000002b208	add	x22, x22, #0x4a8
000000000002b20c	adrp	x8, 2425 ; 0x9a4000
000000000002b210	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000002b214	ldr	x8, [x8]
000000000002b218	stur	x8, [x29, #-0x58]
000000000002b21c	adrp	x23, 2426 ; 0x9a5000
000000000002b220	add	x23, x23, #0xc00
000000000002b224	add	x8, x23, #0x10
000000000002b228	str	x8, [sp, #0x14a8]
000000000002b22c	add	x0, x22, #0x8
000000000002b230	ldrsb	w8, [x20, #0x17]
000000000002b234	ldr	x9, [x20]
000000000002b238	cmp	w8, #0x0
000000000002b23c	csel	x1, x9, x20, lt
000000000002b240	mov	w8, #0x1
000000000002b244	strh	w8, [sp, #0x14b0]
000000000002b248	mov	w8, #0x1009
000000000002b24c	strb	wzr, [x22, x8]
000000000002b250	add	x21, x22, #0xc09
000000000002b254	strb	wzr, [x22, #0xc09]
000000000002b258	strb	wzr, [x22, #0x809]
000000000002b25c	strb	wzr, [x22, #0x409]
000000000002b260	bl	__ZN7DosPath4PathEPKc
000000000002b264	add	x24, sp, #0x80
000000000002b268	add	x0, sp, #0x80
000000000002b26c	mov	x1, x21
000000000002b270	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002b274	ldrb	w8, [sp, #0x97]
000000000002b278	sxtb	w9, w8
000000000002b27c	cmp	w9, #0x0
000000000002b280	ldp	x10, x9, [sp, #0x80]
000000000002b284	csel	x8, x9, x8, lt
000000000002b288	csel	x21, x10, x24, lt
000000000002b28c	cmp	x8, #0xa
000000000002b290	b.lt	0x2b304
000000000002b294	add	x24, x21, x8
000000000002b298	mov	x25, #0x705f
000000000002b29c	movk	x25, #0x6572, lsl #16
000000000002b2a0	movk	x25, #0x6976, lsl #32
000000000002b2a4	movk	x25, #0x756f, lsl #48
000000000002b2a8	mov	w26, #0x5f73
000000000002b2ac	mov	x0, x21
000000000002b2b0	sub	x2, x8, #0x9
000000000002b2b4	mov	w1, #0x5f
000000000002b2b8	bl	0x889670 ; symbol stub for: _memchr
000000000002b2bc	cbz	x0, 0x2b304
000000000002b2c0	ldr	x8, [x0]
000000000002b2c4	eor	x8, x8, x25
000000000002b2c8	ldrh	w9, [x0, #0x8]
000000000002b2cc	eor	x9, x9, x26
000000000002b2d0	orr	x8, x8, x9
000000000002b2d4	cbz	x8, 0x2b2ec
000000000002b2d8	add	x0, x0, #0x1
000000000002b2dc	sub	x8, x24, x0
000000000002b2e0	cmp	x8, #0xa
000000000002b2e4	b.ge	0x2b2b0
000000000002b2e8	b	0x2b304
000000000002b2ec	sub	x8, x0, x21
000000000002b2f0	cmp	x0, x24
000000000002b2f4	csinv	x3, x8, xzr, ne
000000000002b2f8	add	x8, x3, #0x1
000000000002b2fc	cmp	x8, #0x1
000000000002b300	b.hi	0x2b38c
000000000002b304	adrp	x1, 2282 ; 0x915000
000000000002b308	add	x1, x1, #0xc4b ; literal pool for: "Filename lacks '_previous_'"
000000000002b30c	add	x0, sp, #0x1, lsl #12
000000000002b310	add	x0, x0, #0x4a8
000000000002b314	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002b318	add	x1, sp, #0x1, lsl #12
000000000002b31c	add	x1, x1, #0x4a8
000000000002b320	mov	x0, x19
000000000002b324	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000002b328	mov	x19, x0
000000000002b32c	ldrsb	w8, [x22, #0x17]
000000000002b330	tbz	w8, #0x1f, 0x2b33c
000000000002b334	ldr	x0, [sp, #0x14a8]
000000000002b338	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b33c	ldrsb	w8, [sp, #0x97]
000000000002b340	tbz	w8, #0x1f, 0x2b34c
000000000002b344	ldr	x0, [sp, #0x80]
000000000002b348	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b34c	ldur	x8, [x29, #-0x58]
000000000002b350	adrp	x9, 2425 ; 0x9a4000
000000000002b354	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000002b358	ldr	x9, [x9]
000000000002b35c	cmp	x9, x8
000000000002b360	b.ne	0x2b64c
000000000002b364	mov	x0, x19
000000000002b368	add	sp, sp, #0x2, lsl #12
000000000002b36c	add	sp, sp, #0x8c0
000000000002b370	ldp	x29, x30, [sp, #0x50]
000000000002b374	ldp	x20, x19, [sp, #0x40]
000000000002b378	ldp	x22, x21, [sp, #0x30]
000000000002b37c	ldp	x24, x23, [sp, #0x20]
000000000002b380	ldp	x26, x25, [sp, #0x10]
000000000002b384	ldp	x28, x27, [sp], #0x60
000000000002b388	ret
000000000002b38c	add	x24, sp, #0x1, lsl #12
000000000002b390	add	x24, x24, #0x4a8
000000000002b394	add	x0, sp, #0x68
000000000002b398	add	x1, sp, #0x80
000000000002b39c	add	x4, sp, #0x1, lsl #12
000000000002b3a0	add	x4, x4, #0x4a8
000000000002b3a4	mov	x2, #0x0
000000000002b3a8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000002b3ac	add	x23, x23, #0x10
000000000002b3b0	str	x23, [sp, #0x14a8]
000000000002b3b4	add	x21, x24, #0x8
000000000002b3b8	ldrsb	w8, [x20, #0x17]
000000000002b3bc	ldr	x9, [x20]
000000000002b3c0	cmp	w8, #0x0
000000000002b3c4	csel	x1, x9, x20, lt
000000000002b3c8	mov	w26, #0x1
000000000002b3cc	strh	w26, [sp, #0x14b0]
000000000002b3d0	mov	w8, #0x1009
000000000002b3d4	strb	wzr, [x24, x8]
000000000002b3d8	strb	wzr, [x22, #0xc09]
000000000002b3dc	strb	wzr, [x22, #0x809]
000000000002b3e0	strb	wzr, [x22, #0x409]
000000000002b3e4	mov	x0, x21
000000000002b3e8	bl	__ZN7DosPath4PathEPKc
000000000002b3ec	str	x23, [sp, #0x98]
000000000002b3f0	add	x25, sp, #0x98
000000000002b3f4	strh	w26, [sp, #0xa0]
000000000002b3f8	mov	w8, #0x1009
000000000002b3fc	strb	wzr, [x25, x8]
000000000002b400	strb	wzr, [sp, #0xca1]
000000000002b404	strb	wzr, [sp, #0x8a1]
000000000002b408	strb	wzr, [sp, #0x4a1]
000000000002b40c	add	x0, sp, #0x98
000000000002b410	add	x1, sp, #0x1, lsl #12
000000000002b414	add	x1, x1, #0x4a8
000000000002b418	bl	__ZN8FilenameaSERKS_
000000000002b41c	ldrb	w8, [sp, #0x7f]
000000000002b420	sxtb	w9, w8
000000000002b424	ldr	x10, [sp, #0x70]
000000000002b428	cmp	w9, #0x0
000000000002b42c	csel	x22, x10, x8, lt
000000000002b430	add	x1, x22, #0x9
000000000002b434	add	x23, sp, #0x50
000000000002b438	add	x0, sp, #0x50
000000000002b43c	add	x2, sp, #0x38
000000000002b440	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000002b444	ldrsb	w8, [sp, #0x67]
000000000002b448	ldr	x9, [sp, #0x50]
000000000002b44c	cmp	w8, #0x0
000000000002b450	csel	x23, x9, x23, lt
000000000002b454	cbz	x22, 0x2b478
000000000002b458	ldrsb	w8, [sp, #0x7f]
000000000002b45c	ldr	x9, [sp, #0x68]
000000000002b460	cmp	w8, #0x0
000000000002b464	add	x8, sp, #0x68
000000000002b468	csel	x1, x9, x8, lt
000000000002b46c	mov	x0, x23
000000000002b470	mov	x2, x22
000000000002b474	bl	0x889694 ; symbol stub for: _memmove
000000000002b478	add	x8, x23, x22
000000000002b47c	adrp	x9, 2282 ; 0x915000
000000000002b480	add	x9, x9, #0xc67 ; literal pool for: "_DeleteMe"
000000000002b484	ldr	x9, [x9]
000000000002b488	str	x9, [x8]
000000000002b48c	mov	w9, #0x65
000000000002b490	strh	w9, [x8, #0x8]
000000000002b494	ldrsb	w8, [sp, #0x67]
000000000002b498	ldr	x9, [sp, #0x50]
000000000002b49c	cmp	w8, #0x0
000000000002b4a0	add	x8, sp, #0x50
000000000002b4a4	csel	x2, x9, x8, lt
000000000002b4a8	mov	x0, x21
000000000002b4ac	mov	w1, #0x3
000000000002b4b0	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000002b4b4	add	x21, x25, #0x8
000000000002b4b8	ldrsb	w8, [sp, #0x67]
000000000002b4bc	tbz	w8, #0x1f, 0x2b4c8
000000000002b4c0	ldr	x0, [sp, #0x50]
000000000002b4c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b4c8	ldrsb	w8, [sp, #0x7f]
000000000002b4cc	ldr	x9, [sp, #0x68]
000000000002b4d0	cmp	w8, #0x0
000000000002b4d4	add	x8, sp, #0x68
000000000002b4d8	csel	x2, x9, x8, lt
000000000002b4dc	mov	x0, x21
000000000002b4e0	mov	w1, #0x3
000000000002b4e4	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000002b4e8	add	x22, x24, #0x9
000000000002b4ec	add	x0, sp, #0x50
000000000002b4f0	mov	x1, x22
000000000002b4f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002b4f8	add	x0, sp, #0x50
000000000002b4fc	mov	w1, #0x20
000000000002b500	bl	__ZN9MolDB_Mst11DeleteFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr
000000000002b504	add	x21, x25, #0x9
000000000002b508	ldrsb	w8, [sp, #0x67]
000000000002b50c	tbz	w8, #0x1f, 0x2b518
000000000002b510	ldr	x0, [sp, #0x50]
000000000002b514	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b518	add	x23, sp, #0x38
000000000002b51c	add	x0, sp, #0x38
000000000002b520	mov	x1, x21
000000000002b524	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002b528	ldrsb	w8, [sp, #0x4f]
000000000002b52c	ldr	x9, [sp, #0x38]
000000000002b530	cmp	w8, #0x0
000000000002b534	csel	x1, x9, x23, lt
000000000002b538	add	x0, sp, #0x50
000000000002b53c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002b540	add	x23, sp, #0x8
000000000002b544	add	x0, sp, #0x8
000000000002b548	mov	x1, x22
000000000002b54c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002b550	ldrsb	w8, [sp, #0x1f]
000000000002b554	ldr	x9, [sp, #0x8]
000000000002b558	cmp	w8, #0x0
000000000002b55c	csel	x1, x9, x23, lt
000000000002b560	add	x0, sp, #0x20
000000000002b564	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002b568	add	x0, sp, #0x50
000000000002b56c	add	x1, sp, #0x20
000000000002b570	mov	w2, #0x20
000000000002b574	bl	__ZN9MolDB_Mst11RenameFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PP5ccErr
000000000002b578	ldrsb	w8, [sp, #0x37]
000000000002b57c	tbz	w8, #0x1f, 0x2b588
000000000002b580	ldr	x0, [sp, #0x20]
000000000002b584	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b588	ldrsb	w8, [sp, #0x1f]
000000000002b58c	tbz	w8, #0x1f, 0x2b598
000000000002b590	ldr	x0, [sp, #0x8]
000000000002b594	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b598	ldrsb	w8, [sp, #0x67]
000000000002b59c	tbz	w8, #0x1f, 0x2b5a8
000000000002b5a0	ldr	x0, [sp, #0x50]
000000000002b5a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b5a8	ldrsb	w8, [sp, #0x4f]
000000000002b5ac	tbz	w8, #0x1f, 0x2b5b8
; ... (truncated 152 instructions)
```

### `MolDB_Mst::PutMol_Impl(CdxMol&, int, bool, bool, bool, unsigned int)`

- **符号原名**：`__ZN9MolDB_Mst11PutMol_ImplER6CdxMolibbbj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：401 行

```asm
0000000000027454	stp	d9, d8, [sp, #-0x70]!
0000000000027458	stp	x28, x27, [sp, #0x10]
000000000002745c	stp	x26, x25, [sp, #0x20]
0000000000027460	stp	x24, x23, [sp, #0x30]
0000000000027464	stp	x22, x21, [sp, #0x40]
0000000000027468	stp	x20, x19, [sp, #0x50]
000000000002746c	stp	x29, x30, [sp, #0x60]
0000000000027470	add	x29, sp, #0x60
0000000000027474	sub	sp, sp, #0xa70
0000000000027478	str	w6, [sp, #0x24]
000000000002747c	mov	x21, x5
0000000000027480	mov	x25, x4
0000000000027484	mov	x27, x3
0000000000027488	mov	x19, x2
000000000002748c	mov	x22, x1
0000000000027490	mov	x20, x0
0000000000027494	adrp	x8, 2429 ; 0x9a4000
0000000000027498	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000002749c	ldr	x8, [x8]
00000000000274a0	stur	x8, [x29, #-0x70]
00000000000274a4	ldr	x8, [x0]
00000000000274a8	ldr	x8, [x8, #0x70]
00000000000274ac	blr	x8
00000000000274b0	mov	x23, x0
00000000000274b4	bl	__Z27GetKCCMstVersionLatestMajorv
00000000000274b8	adrp	x8, 2510 ; 0x9f5000
00000000000274bc	add	x8, x8, #0xe30
00000000000274c0	ldrh	w8, [x8]
00000000000274c4	mov	w9, #0x63
00000000000274c8	cmp	w0, w23
00000000000274cc	csel	w8, w8, w9, eq
00000000000274d0	str	w8, [sp, #0x18]
00000000000274d4	ldr	w8, [x20, #0x64]
00000000000274d8	cmp	w8, #0x0
00000000000274dc	cset	w24, gt
00000000000274e0	add	x0, sp, #0x9a0
00000000000274e4	mov	x1, x20
00000000000274e8	mov	w2, #0x20
00000000000274ec	mov	w3, #0x1
00000000000274f0	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
00000000000274f4	mov	x0, x22
00000000000274f8	mov	w1, #0x1
00000000000274fc	mov	x2, #0x0
0000000000027500	mov	x3, #0x0
0000000000027504	bl	__ZN6CdxMol3MolEbPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
0000000000027508	mov	x26, x0
000000000002750c	str	w25, [sp, #0x14]
0000000000027510	cbz	x0, 0x2752c
0000000000027514	ldr	x8, [x26]
0000000000027518	ldr	x8, [x8, #0x20]
000000000002751c	mov	x0, x26
0000000000027520	blr	x8
0000000000027524	mov	x25, x0
0000000000027528	b	0x27530
000000000002752c	mov	w25, #0x0
0000000000027530	mov	x0, x22
0000000000027534	bl	__ZNK6CdxMol8HasAtomsEv
0000000000027538	mov	x28, x0
000000000002753c	cbz	x26, 0x27564
0000000000027540	adrp	x1, 2459 ; 0x9c2000
0000000000027544	add	x1, x1, #0x98
0000000000027548	adrp	x2, 2461 ; 0x9c4000
000000000002754c	add	x2, x2, #0x78
0000000000027550	mov	x0, x26
0000000000027554	mov	x3, #0x0
0000000000027558	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000002755c	str	x0, [sp, #0x8]
0000000000027560	b	0x27568
0000000000027564	str	xzr, [sp, #0x8]
0000000000027568	add	w8, w19, #0x1
000000000002756c	cmp	w8, #0x1
0000000000027570	b.hi	0x27588
0000000000027574	ldr	x0, [x20, #0x70]
0000000000027578	mov	x1, x27
000000000002757c	mov	x2, #0x0
0000000000027580	bl	__ZNK7Keyfile13FindAvailSlotEbPb
0000000000027584	mov	x19, x0
0000000000027588	orr	w21, w24, w21
000000000002758c	orr	w8, w28, w25
0000000000027590	tbz	w8, #0x0, 0x27844
0000000000027594	mov	x0, x22
0000000000027598	mov	w1, #0x1
000000000002759c	mov	x2, #0x0
00000000000275a0	mov	x3, #0x0
00000000000275a4	bl	__ZN6CdxMol3MolEbPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000000275a8	mov	x22, x0
00000000000275ac	cmp	w23, #0x27
00000000000275b0	b.lo	0x275c8
00000000000275b4	ldr	x8, [x20, #0x68]
00000000000275b8	ldr	w6, [x8, #0xb4]
00000000000275bc	sub	w8, w6, #0x1
00000000000275c0	cmp	w8, #0x4
00000000000275c4	b.lo	0x275cc
00000000000275c8	mov	w6, #0x4
00000000000275cc	add	x8, sp, #0x988
00000000000275d0	add	x8, x8, #0x8
00000000000275d4	str	xzr, [sp, #0x998]
00000000000275d8	str	xzr, [sp, #0x990]
00000000000275dc	str	x8, [sp, #0x988]
00000000000275e0	add	x8, sp, #0x970
00000000000275e4	add	x8, x8, #0x8
00000000000275e8	str	xzr, [sp, #0x980]
00000000000275ec	str	xzr, [sp, #0x978]
00000000000275f0	str	x8, [sp, #0x970]
00000000000275f4	ldr	w8, [sp, #0x18]
00000000000275f8	and	w5, w8, #0xffff
00000000000275fc	add	x0, sp, #0x148
0000000000027600	add	x2, sp, #0x988
0000000000027604	add	x3, sp, #0x970
0000000000027608	mov	x1, x22
000000000002760c	mov	x4, x23
0000000000027610	ldr	w7, [sp, #0x24]
0000000000027614	bl	__ZN6MolStgC1EPK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMoleculeNS3_6vectorIiNS3_9allocatorIiEEEENS3_4lessIS7_EENS9_INS3_4pairIKS7_SB_EEEEEESJ_ttij
0000000000027618	add	x0, sp, #0x40
000000000002761c	mov	w1, #0x10
0000000000027620	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ej
0000000000027624	add	x24, sp, #0x40
0000000000027628	add	x0, sp, #0x148
000000000002762c	add	x1, sp, #0x40
0000000000027630	add	x5, sp, #0x988
0000000000027634	add	x6, sp, #0x970
0000000000027638	mov	x2, x19
000000000002763c	mov	w3, #0x0
0000000000027640	mov	w4, #0x0
0000000000027644	bl	__ZNK6MolStg13PackStructureERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEibbPNS0_3mapIPK10ccMoleculeNS0_6vectorIiNS0_9allocatorIiEEEENS0_4lessIS9_EENSB_INS0_4pairIKS9_SD_EEEEEESL_
0000000000027648	add	x25, x24, #0x8
000000000002764c	add	x24, sp, #0x28
0000000000027650	add	x8, sp, #0x28
0000000000027654	mov	x0, x25
0000000000027658	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000002765c	ldrb	w8, [sp, #0x3f]
0000000000027660	sxtb	w9, w8
0000000000027664	ldp	x11, x10, [sp, #0x28]
0000000000027668	cmp	w9, #0x0
000000000002766c	csel	w9, w10, w8, lt
0000000000027670	str	w9, [sp, #0x24]
0000000000027674	csel	x27, x10, x8, lt
0000000000027678	csel	x28, x11, x24, lt
000000000002767c	ldr	x0, [x20, #0x68]
0000000000027680	bl	__ZNK9MolDBFile9SeekToEndEv
0000000000027684	mov	x24, x0
0000000000027688	cmp	w23, #0x3c
000000000002768c	b.lo	0x276ac
0000000000027690	ldr	x0, [x20, #0x68]
0000000000027694	adrp	x1, 2353 ; 0x958000
0000000000027698	add	x1, x1, #0x7ae
000000000002769c	mov	w2, #0x1
00000000000276a0	mov	w3, #0x1
00000000000276a4	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000000276a8	add	x24, x24, #0x1
00000000000276ac	str	x25, [sp]
00000000000276b0	mov	x0, x22
00000000000276b4	mov	w1, #0x1
00000000000276b8	mov	w2, #0x1
00000000000276bc	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
00000000000276c0	mov	x26, x0
00000000000276c4	cmp	w23, #0x25
00000000000276c8	cset	w1, hi
00000000000276cc	cmp	w23, #0x41
00000000000276d0	cset	w2, hi
00000000000276d4	bl	__ZN6MolKey9MakeMFKeyERK9ccFormulabb
00000000000276d8	mov	x25, x0
00000000000276dc	str	x27, [sp, #0x18]
00000000000276e0	mov	x0, x26
00000000000276e4	bl	__ZNK2cs19csFormulaProperties12GetMolWeightEv
00000000000276e8	ldr	d8, [x0]
00000000000276ec	ldr	x8, [x22]
00000000000276f0	ldr	x8, [x8, #0x20]
00000000000276f4	mov	x0, x22
00000000000276f8	blr	x8
00000000000276fc	mov	x27, x0
0000000000027700	mov	x0, x22
0000000000027704	bl	__ZNK20ccMoleculeOrReaction15HasZCoordinatesEv
0000000000027708	mov	x26, x0
000000000002770c	ldr	x8, [x22]
0000000000027710	ldr	x8, [x8, #0xb0]
0000000000027714	mov	x0, x22
0000000000027718	mov	x1, #0x0
000000000002771c	mov	x2, #0x0
0000000000027720	blr	x8
0000000000027724	adrp	x8, 2353 ; 0x958000
0000000000027728	ldr	d0, [x8, #0x798]
000000000002772c	fmin	d0, d8, d0
0000000000027730	fcvtzs	w6, d0
0000000000027734	mov	w8, #0x4000
0000000000027738	cmp	w27, #0x0
000000000002773c	csel	w8, w8, wzr, ne
0000000000027740	orr	w9, w8, #0x2000
0000000000027744	ldr	x10, [sp, #0x8]
0000000000027748	cmp	x10, #0x0
000000000002774c	csel	w8, w8, w9, eq
0000000000027750	orr	w9, w8, #0x1000
0000000000027754	ldr	w10, [sp, #0x14]
0000000000027758	cmp	w10, #0x0
000000000002775c	csel	w8, w9, w8, ne
0000000000027760	orr	w9, w8, #0x800
0000000000027764	cmp	w26, #0x0
0000000000027768	csel	w8, w9, w8, ne
000000000002776c	orr	w9, w8, #0x400
0000000000027770	cmn	w0, #0x1
0000000000027774	csel	w8, w8, w9, eq
0000000000027778	ldr	x9, [x20, #0x70]
000000000002777c	ldr	x3, [x9, #0x120]
0000000000027780	and	w7, w8, #0xffff
0000000000027784	add	x0, sp, #0x9b8
0000000000027788	mov	x1, x24
000000000002778c	ldr	w2, [sp, #0x24]
0000000000027790	mov	x4, #0x0
0000000000027794	mov	x5, x25
0000000000027798	bl	__ZN6MolKeyC1ExjRK16ScreenParametersPKvjtt
000000000002779c	cmp	w23, #0x32
00000000000277a0	ldr	x25, [sp, #0x18]
00000000000277a4	b.lo	0x277e0
00000000000277a8	ldr	x0, [x20, #0x88]
00000000000277ac	bl	__ZNK9MolDBFile6IsOpenEv
00000000000277b0	cbz	w0, 0x277e0
00000000000277b4	ldr	x8, [x20]
00000000000277b8	ldr	x8, [x8, #0xe8]
00000000000277bc	mov	x0, x20
00000000000277c0	blr	x8
00000000000277c4	mov	x23, x0
00000000000277c8	bl	__ZN18ccTautomerAnalysis26GetTautomerFlagsAndVersionEv
00000000000277cc	cmp	w0, w23
00000000000277d0	b.eq	0x277e0
00000000000277d4	bl	__Z6ccGlobv
00000000000277d8	mov	x1, x23
00000000000277dc	bl	__ZN9ccGlobals33SetCurrentTautomerFlagsAndVersionEj
00000000000277e0	ldr	x0, [x20, #0x68]
00000000000277e4	and	x2, x25, #0xffffffff
00000000000277e8	mov	w23, #0x1
00000000000277ec	mov	x1, x28
00000000000277f0	mov	w3, #0x1
00000000000277f4	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000000277f8	mov	w24, #0x0
00000000000277fc	mov	w25, #0x3e
0000000000027800	cbz	w25, 0x27890
0000000000027804	tbnz	w25, #0x0, 0x27818
0000000000027808	mov	x8, x25
000000000002780c	lsr	w25, w25, #1
0000000000027810	add	w24, w24, #0x1
0000000000027814	tbz	w8, #0x1, 0x27808
0000000000027818	lsl	w1, w23, w24
000000000002781c	lsr	w25, w25, #1
0000000000027820	add	w24, w24, #0x1
0000000000027824	mov	x0, x20
0000000000027828	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
000000000002782c	add	x3, sp, #0x9b8
0000000000027830	mov	x1, x19
0000000000027834	mov	x2, x22
0000000000027838	mov	x4, x21
; ... (truncated 151 instructions)
```

### `MolDB_Mst::DumpOverview() const`

- **符号原名**：`__ZNK9MolDB_Mst12DumpOverviewEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：398 行

```asm
000000000002b810	sub	sp, sp, #0xf0
000000000002b814	stp	x28, x27, [sp, #0x90]
000000000002b818	stp	x26, x25, [sp, #0xa0]
000000000002b81c	stp	x24, x23, [sp, #0xb0]
000000000002b820	stp	x22, x21, [sp, #0xc0]
000000000002b824	stp	x20, x19, [sp, #0xd0]
000000000002b828	stp	x29, x30, [sp, #0xe0]
000000000002b82c	add	x29, sp, #0xe0
000000000002b830	mov	x19, x0
000000000002b834	adrp	x20, 2506 ; 0x9f5000
000000000002b838	add	x20, x20, #0x968
000000000002b83c	mov	x0, x20
000000000002b840	bl	__ZN8ccOutput5FlushEv
000000000002b844	adrp	x8, 2425 ; 0x9a4000
000000000002b848	ldr	x8, [x8, #0x750] ; literal pool symbol address: __ZNSt3__14coutE
000000000002b84c	ldr	x9, [x8]
000000000002b850	ldur	x9, [x9, #-0x18]
000000000002b854	add	x8, x8, x9
000000000002b858	ldr	x2, [x8, #0x28]
000000000002b85c	stp	xzr, xzr, [sp, #0x40]
000000000002b860	add	x1, x20, #0x78
000000000002b864	add	x0, sp, #0x40
000000000002b868	bl	__ZN16csRedirectStream8RedirectERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPNS0_15basic_streambufIcS3_EE
000000000002b86c	add	x0, sp, #0x40
000000000002b870	bl	__ZN16csRedirectStreamD2Ev
000000000002b874	ldr	x8, [x19]
000000000002b878	ldr	x8, [x8, #0x30]
000000000002b87c	mov	x0, x19
000000000002b880	blr	x8
000000000002b884	tbz	w0, #0x0, 0x2bd4c
000000000002b888	ldr	w8, [x20, #0x74]
000000000002b88c	cbnz	w8, 0x2b8ec
000000000002b890	mov	x8, x20
000000000002b894	ldr	x9, [x8, #0x78]!
000000000002b898	ldur	x9, [x9, #-0x18]
000000000002b89c	add	x0, x8, x9
000000000002b8a0	add	x8, sp, #0x20
000000000002b8a4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000002b8a8	adrp	x1, 2425 ; 0x9a4000
000000000002b8ac	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000002b8b0	add	x0, sp, #0x20
000000000002b8b4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000002b8b8	ldr	x8, [x0]
000000000002b8bc	ldr	x8, [x8, #0x38]
000000000002b8c0	mov	w1, #0xa
000000000002b8c4	blr	x8
000000000002b8c8	mov	x21, x0
000000000002b8cc	add	x0, sp, #0x20
000000000002b8d0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000002b8d4	add	x20, x20, #0x78
000000000002b8d8	mov	x0, x20
000000000002b8dc	mov	x1, x21
000000000002b8e0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000002b8e4	mov	x0, x20
000000000002b8e8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000002b8ec	adrp	x0, 2506 ; 0x9f5000
000000000002b8f0	add	x0, x0, #0x968
000000000002b8f4	adrp	x1, 2282 ; 0x915000
000000000002b8f8	add	x1, x1, #0xc87 ; literal pool for: "- - - - - Mst Database "
000000000002b8fc	bl	__ZN8ccOutputlsEPKc
000000000002b900	mov	x20, x0
000000000002b904	ldr	x8, [x19]
000000000002b908	ldr	x9, [x8, #0x60]
000000000002b90c	add	x21, sp, #0x20
000000000002b910	add	x8, sp, #0x20
000000000002b914	mov	x0, x19
000000000002b918	blr	x9
000000000002b91c	ldrsb	w8, [sp, #0x37]
000000000002b920	ldr	x9, [sp, #0x20]
000000000002b924	cmp	w8, #0x0
000000000002b928	csel	x1, x9, x21, lt
000000000002b92c	mov	x0, x20
000000000002b930	bl	__ZN8ccOutputlsEPKc
000000000002b934	adrp	x1, 2282 ; 0x915000
000000000002b938	add	x1, x1, #0xc9f ; literal pool for: " - - - - -\n"
000000000002b93c	bl	__ZN8ccOutputlsEPKc
000000000002b940	ldrsb	w8, [sp, #0x37]
000000000002b944	tbz	w8, #0x1f, 0x2b950
000000000002b948	ldr	x0, [sp, #0x20]
000000000002b94c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002b950	adrp	x2, 2506 ; 0x9f5000
000000000002b954	add	x2, x2, #0x968
000000000002b958	add	x0, sp, #0x20
000000000002b95c	mov	w1, #0x3
000000000002b960	bl	__ZN10ccIndenterC1EiR8ccOutput
000000000002b964	ldr	x8, [x19]
000000000002b968	ldr	x8, [x8, #0x70]
000000000002b96c	mov	x0, x19
000000000002b970	blr	x8
000000000002b974	ldr	x8, [x19, #0x68]
000000000002b978	ldrh	w1, [x8, #0x88]
000000000002b97c	add	x20, sp, #0x70
000000000002b980	add	x8, sp, #0x70
000000000002b984	bl	__Z25mstFormatMstVersionStringti
000000000002b988	ldrsb	w8, [sp, #0x87]
000000000002b98c	ldr	x9, [sp, #0x70]
000000000002b990	cmp	w8, #0x0
000000000002b994	csel	x20, x9, x20, lt
000000000002b998	ldr	x8, [x19]
000000000002b99c	ldr	x8, [x8, #0x70]
000000000002b9a0	mov	x0, x19
000000000002b9a4	blr	x8
000000000002b9a8	add	x21, sp, #0x50
000000000002b9ac	add	x8, sp, #0x50
000000000002b9b0	mov	w1, #0x0
000000000002b9b4	bl	__ZN9MolDBFile19GetCfwVersionStringEt8Tristate
000000000002b9b8	ldrsb	w8, [sp, #0x67]
000000000002b9bc	ldr	x9, [sp, #0x50]
000000000002b9c0	cmp	w8, #0x0
000000000002b9c4	csel	x8, x9, x21, lt
000000000002b9c8	adrp	x9, 2492 ; 0x9e7000
000000000002b9cc	add	x9, x9, #0xe82
000000000002b9d0	ldrh	w9, [x9]
000000000002b9d4	adrp	x10, 2506 ; 0x9f5000
000000000002b9d8	add	x10, x10, #0xe30
000000000002b9dc	ldrh	w10, [x10]
000000000002b9e0	stp	x9, x10, [sp, #0x10]
000000000002b9e4	stp	x20, x8, [sp]
000000000002b9e8	adrp	x0, 2506 ; 0x9f5000
000000000002b9ec	add	x0, x0, #0x968
000000000002b9f0	adrp	x1, 2282 ; 0x915000
000000000002b9f4	add	x1, x1, #0xcab ; literal pool for: "Version = %s (\"%s\"; latest = %d.%d)\n"
000000000002b9f8	bl	__ZN8ccOutput6FormatEPKcz
000000000002b9fc	ldrsb	w8, [sp, #0x67]
000000000002ba00	tbz	w8, #0x1f, 0x2ba0c
000000000002ba04	ldr	x0, [sp, #0x50]
000000000002ba08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002ba0c	ldrsb	w8, [sp, #0x87]
000000000002ba10	tbz	w8, #0x1f, 0x2ba1c
000000000002ba14	ldr	x0, [sp, #0x70]
000000000002ba18	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002ba1c	adrp	x20, 2506 ; 0x9f5000
000000000002ba20	add	x20, x20, #0x968
000000000002ba24	adrp	x1, 2282 ; 0x915000
000000000002ba28	add	x1, x1, #0xcd0 ; literal pool for: "NMols = "
000000000002ba2c	mov	x0, x20
000000000002ba30	bl	__ZN8ccOutputlsEPKc
000000000002ba34	mov	x21, x0
000000000002ba38	ldr	x8, [x19]
000000000002ba3c	ldr	x8, [x8, #0x90]
000000000002ba40	mov	x0, x19
000000000002ba44	blr	x8
000000000002ba48	mov	x1, x0
000000000002ba4c	mov	x0, x21
000000000002ba50	bl	__ZN8ccOutputlsEi
000000000002ba54	mov	x21, x0
000000000002ba58	ldr	w8, [x0, #0x74]
000000000002ba5c	cbnz	w8, 0x2bab4
000000000002ba60	ldr	x8, [x21, #0x78]!
000000000002ba64	ldur	x8, [x8, #-0x18]
000000000002ba68	add	x0, x21, x8
000000000002ba6c	add	x8, sp, #0x70
000000000002ba70	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000002ba74	adrp	x1, 2425 ; 0x9a4000
000000000002ba78	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000002ba7c	add	x0, sp, #0x70
000000000002ba80	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000002ba84	ldr	x8, [x0]
000000000002ba88	ldr	x8, [x8, #0x38]
000000000002ba8c	mov	w1, #0xa
000000000002ba90	blr	x8
000000000002ba94	mov	x22, x0
000000000002ba98	add	x0, sp, #0x70
000000000002ba9c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000002baa0	mov	x0, x21
000000000002baa4	mov	x1, x22
000000000002baa8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000002baac	mov	x0, x21
000000000002bab0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000002bab4	add	x0, sp, #0x20
000000000002bab8	bl	__ZN10ccIndenter7ReleaseEv
000000000002babc	ldr	w8, [x20, #0x74]
000000000002bac0	cbnz	w8, 0x2bb20
000000000002bac4	mov	x8, x20
000000000002bac8	ldr	x9, [x8, #0x78]!
000000000002bacc	ldur	x9, [x9, #-0x18]
000000000002bad0	add	x0, x8, x9
000000000002bad4	add	x8, sp, #0x70
000000000002bad8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000002badc	adrp	x1, 2425 ; 0x9a4000
000000000002bae0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000002bae4	add	x0, sp, #0x70
000000000002bae8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000002baec	ldr	x8, [x0]
000000000002baf0	ldr	x8, [x8, #0x38]
000000000002baf4	mov	w1, #0xa
000000000002baf8	blr	x8
000000000002bafc	mov	x21, x0
000000000002bb00	add	x0, sp, #0x70
000000000002bb04	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000002bb08	add	x20, x20, #0x78
000000000002bb0c	mov	x0, x20
000000000002bb10	mov	x1, x21
000000000002bb14	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000002bb18	mov	x0, x20
000000000002bb1c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000002bb20	adrp	x0, 2506 ; 0x9f5000
000000000002bb24	add	x0, x0, #0x968
000000000002bb28	adrp	x1, 2282 ; 0x915000
000000000002bb2c	add	x1, x1, #0xcd9 ; literal pool for: "----------- Key files ----------"
000000000002bb30	bl	__ZN8ccOutputlsEPKc
000000000002bb34	mov	x20, x0
000000000002bb38	ldr	w8, [x0, #0x74]
000000000002bb3c	cbnz	w8, 0x2bb94
000000000002bb40	ldr	x8, [x20, #0x78]!
000000000002bb44	ldur	x8, [x8, #-0x18]
000000000002bb48	add	x0, x20, x8
000000000002bb4c	add	x8, sp, #0x70
000000000002bb50	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000002bb54	adrp	x1, 2425 ; 0x9a4000
000000000002bb58	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000002bb5c	add	x0, sp, #0x70
000000000002bb60	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000002bb64	ldr	x8, [x0]
000000000002bb68	ldr	x8, [x8, #0x38]
000000000002bb6c	mov	w1, #0xa
000000000002bb70	blr	x8
000000000002bb74	mov	x21, x0
000000000002bb78	add	x0, sp, #0x70
000000000002bb7c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000002bb80	mov	x0, x20
000000000002bb84	mov	x1, x21
000000000002bb88	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000002bb8c	mov	x0, x20
000000000002bb90	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000002bb94	adrp	x2, 2506 ; 0x9f5000
000000000002bb98	add	x2, x2, #0x968
000000000002bb9c	add	x0, sp, #0x20
000000000002bba0	mov	w1, #0x3
000000000002bba4	bl	__ZN10ccIndenter9SetIndentEiR8ccOutput
000000000002bba8	mov	w25, #0x0
000000000002bbac	mov	w27, #0x3e
000000000002bbb0	mov	w26, #0x1
000000000002bbb4	adrp	x20, 2506 ; 0x9f5000
000000000002bbb8	add	x20, x20, #0x968
000000000002bbbc	add	x28, sp, #0x70
000000000002bbc0	add	x21, sp, #0x50
000000000002bbc4	adrp	x22, 2282 ; 0x915000
000000000002bbc8	add	x22, x22, #0xe0b ; literal pool for: ";  File="
000000000002bbcc	tbnz	w27, #0x0, 0x2bbe0
000000000002bbd0	mov	x8, x27
000000000002bbd4	lsr	w27, w27, #1
000000000002bbd8	add	w25, w25, #0x1
000000000002bbdc	tbz	w8, #0x1, 0x2bbd0
000000000002bbe0	lsl	w1, w26, w25
000000000002bbe4	mov	x0, x19
000000000002bbe8	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
000000000002bbec	mov	x23, x0
000000000002bbf0	bl	__ZNK9MolDBFile6IsOpenEv
000000000002bbf4	cbz	w0, 0x2bcf0
; ... (truncated 148 instructions)
```

### `MolDB_Mst::Truncate(int, ccErr**)`

- **符号原名**：`__ZN9MolDB_Mst8TruncateEiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：251 行

```asm
0000000000028514	sub	sp, sp, #0xd0
0000000000028518	stp	x28, x27, [sp, #0x70]
000000000002851c	stp	x26, x25, [sp, #0x80]
0000000000028520	stp	x24, x23, [sp, #0x90]
0000000000028524	stp	x22, x21, [sp, #0xa0]
0000000000028528	stp	x20, x19, [sp, #0xb0]
000000000002852c	stp	x29, x30, [sp, #0xc0]
0000000000028530	add	x29, sp, #0xc0
0000000000028534	mov	x22, x2
0000000000028538	mov	x20, x1
000000000002853c	mov	x19, x0
0000000000028540	ldr	x21, [x0, #0x70]
0000000000028544	mov	x0, x21
0000000000028548	bl	__ZNK9MolDBFile6IsOpenEv
000000000002854c	tbz	w0, #0x0, 0x28590
0000000000028550	mov	x0, x21
0000000000028554	bl	__ZNK7Keyfile7NumKeysEv
0000000000028558	mov	x23, x0
000000000002855c	tbnz	w20, #0x1f, 0x28770
0000000000028560	cmp	w20, w23
0000000000028564	b.le	0x285d0
0000000000028568	mov	w0, #0x60
000000000002856c	bl	0x889298 ; symbol stub for: __Znwm
0000000000028570	mov	x21, x0
0000000000028574	stp	x20, x23, [sp]
0000000000028578	adrp	x1, 2285 ; 0x915000
000000000002857c	add	x1, x1, #0xade ; literal pool for: "Truncation requested after Mol_ID %d, however there are only %d records"
0000000000028580	bl	__ZN5ccErrC1EPKcz
0000000000028584	mov	x0, x22
0000000000028588	mov	x1, x21
000000000002858c	b	0x285b0
0000000000028590	mov	w0, #0x60
0000000000028594	bl	0x889298 ; symbol stub for: __Znwm
0000000000028598	mov	x20, x0
000000000002859c	adrp	x1, 2285 ; 0x915000
00000000000285a0	add	x1, x1, #0xac9 ; literal pool for: "Keyfile must be open"
00000000000285a4	bl	__ZN5ccErrC1EPKcz
00000000000285a8	mov	x0, x22
00000000000285ac	mov	x1, x20
00000000000285b0	ldp	x29, x30, [sp, #0xc0]
00000000000285b4	ldp	x20, x19, [sp, #0xb0]
00000000000285b8	ldp	x22, x21, [sp, #0xa0]
00000000000285bc	ldp	x24, x23, [sp, #0x90]
00000000000285c0	ldp	x26, x25, [sp, #0x80]
00000000000285c4	ldp	x28, x27, [sp, #0x70]
00000000000285c8	add	sp, sp, #0xd0
00000000000285cc	b	__Z6SetFREPP5ccErrS0_
00000000000285d0	mov	w23, #0x1
00000000000285d4	b.eq	0x28860
00000000000285d8	add	x0, sp, #0x38
00000000000285dc	mov	x1, x19
00000000000285e0	mov	w2, #0x20
00000000000285e4	mov	w3, #0x1
00000000000285e8	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
00000000000285ec	mov	w28, #0x0
00000000000285f0	mov	w8, w20
00000000000285f4	str	x8, [sp, #0x10]
00000000000285f8	mov	w25, #0x3e
00000000000285fc	tbnz	w25, #0x0, 0x28610
0000000000028600	mov	x8, x25
0000000000028604	lsr	w25, w25, #1
0000000000028608	add	w28, w28, #0x1
000000000002860c	tbz	w8, #0x1, 0x28600
0000000000028610	lsl	w1, w23, w28
0000000000028614	mov	x0, x19
0000000000028618	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
000000000002861c	mov	x26, x0
0000000000028620	bl	__ZNK7Keyfile14IsRelevantFileEv
0000000000028624	cbz	w0, 0x286f0
0000000000028628	mov	w8, #0x4140
000000000002862c	add	x27, x26, x8
0000000000028630	ldrsw	x24, [x27, #0x18]
0000000000028634	add	x0, x26, #0x88
0000000000028638	bl	__ZNK6MolKey13Width_InBytesEv
000000000002863c	sxtw	x8, w0
0000000000028640	ldr	x9, [sp, #0x10]
0000000000028644	madd	x1, x8, x9, x24
0000000000028648	str	xzr, [sp, #0x18]
000000000002864c	add	x0, x26, #0x8
0000000000028650	add	x2, sp, #0x18
0000000000028654	bl	__ZN6ccFile8TruncateExPP5ccErr
0000000000028658	tbz	w0, #0x0, 0x28664
000000000002865c	strb	w23, [x27]
0000000000028660	b	0x286f0
0000000000028664	ldr	x0, [sp, #0x18]
0000000000028668	adrp	x1, 2285 ; 0x915000
000000000002866c	add	x1, x1, #0xdd8 ; literal pool for: "Failed to truncate index file"
0000000000028670	bl	__ZN5ccErr5ChainEPKcz
0000000000028674	mov	x27, x0
0000000000028678	ldrsb	w8, [x26, #0x47]
000000000002867c	tbnz	w8, #0x1f, 0x28698
0000000000028680	add	x8, x26, #0x30
0000000000028684	ldr	q0, [x8]
0000000000028688	str	q0, [sp, #0x50]
000000000002868c	ldr	x8, [x8, #0x10]
0000000000028690	str	x8, [sp, #0x60]
0000000000028694	b	0x286a4
0000000000028698	ldp	x1, x2, [x26, #0x30]
000000000002869c	add	x0, sp, #0x50
00000000000286a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000286a4	ldrsb	w8, [sp, #0x67]
00000000000286a8	ldr	x9, [sp, #0x50]
00000000000286ac	cmp	w8, #0x0
00000000000286b0	add	x8, sp, #0x50
00000000000286b4	csel	x8, x9, x8, lt
00000000000286b8	str	x8, [sp]
00000000000286bc	mov	x0, x27
00000000000286c0	adrp	x1, 2285 ; 0x915000
00000000000286c4	add	x1, x1, #0xdd5 ; literal pool for: "%s"
00000000000286c8	bl	__ZN5ccErr5ChainEPKcz
00000000000286cc	mov	x1, x0
00000000000286d0	mov	x0, x22
00000000000286d4	bl	__Z6SetFREPP5ccErrS0_
00000000000286d8	mov	x26, x0
00000000000286dc	ldrsb	w8, [sp, #0x67]
00000000000286e0	tbz	w8, #0x1f, 0x286ec
00000000000286e4	ldr	x0, [sp, #0x50]
00000000000286e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000286ec	cbz	w26, 0x287b0
00000000000286f0	lsr	w8, w25, #1
00000000000286f4	add	w28, w28, #0x1
00000000000286f8	cmp	w25, #0x2
00000000000286fc	mov	x25, x8
0000000000028700	b.hs	0x285fc
0000000000028704	ldr	x0, [x19, #0x68]
0000000000028708	bl	__ZNK9MolDBFile6IsOpenEv
000000000002870c	cbz	w0, 0x28854
0000000000028710	cmp	w20, #0x1
0000000000028714	b.lt	0x287b8
0000000000028718	mov	w23, #0x0
000000000002871c	mov	w22, #0x0
0000000000028720	mov	x24, #0x0
0000000000028724	add	w23, w23, #0x1
0000000000028728	mov	x0, x21
000000000002872c	mov	x1, x23
0000000000028730	mov	w2, #0x1
0000000000028734	bl	__ZNK7Keyfile6GetKeyEib
0000000000028738	ldr	x8, [x0]
000000000002873c	cmp	x8, x24
0000000000028740	csel	x24, x8, x24, gt
0000000000028744	csel	w22, w23, w22, gt
0000000000028748	cmp	w20, w23
000000000002874c	b.ne	0x28724
0000000000028750	cbz	w20, 0x287c4
0000000000028754	mov	x0, x21
0000000000028758	mov	x1, x22
000000000002875c	mov	w2, #0x1
0000000000028760	bl	__ZNK7Keyfile6GetKeyEib
0000000000028764	ldr	w8, [x0, #0xc]
0000000000028768	add	x1, x24, x8
000000000002876c	b	0x287d0
0000000000028770	cmp	w23, #0x1
0000000000028774	b.lt	0x287a8
0000000000028778	mov	x20, x23
000000000002877c	mov	x0, x21
0000000000028780	mov	x1, x20
0000000000028784	mov	w2, #0x1
0000000000028788	bl	__ZNK7Keyfile6GetKeyEib
000000000002878c	cbz	x0, 0x28798
0000000000028790	ldrsh	w8, [x0, #0x12]
0000000000028794	tbz	w8, #0x1f, 0x28560
0000000000028798	subs	w20, w20, #0x1
000000000002879c	b.gt	0x2877c
00000000000287a0	mov	w20, #0x0
00000000000287a4	b	0x28560
00000000000287a8	mov	w23, #0x1
00000000000287ac	b	0x28860
00000000000287b0	mov	w23, #0x0
00000000000287b4	b	0x28858
00000000000287b8	mov	x24, #0x0
00000000000287bc	mov	w22, #0x0
00000000000287c0	cbnz	w20, 0x28754
00000000000287c4	ldr	x0, [x19, #0x68]
00000000000287c8	bl	__ZNK7Mstfile10HeaderSizeEv
00000000000287cc	mov	x1, x0
00000000000287d0	str	xzr, [sp, #0x30]
00000000000287d4	ldr	x8, [x19, #0x68]
00000000000287d8	add	x0, x8, #0x8
00000000000287dc	add	x2, sp, #0x30
00000000000287e0	bl	__ZN6ccFile8TruncateExPP5ccErr
00000000000287e4	tbz	w0, #0x0, 0x28838
00000000000287e8	adrp	x1, 2285 ; 0x915000
00000000000287ec	add	x1, x1, #0xb42 ; literal pool for: "An up/downgrade might be required to free all the MST space"
00000000000287f0	add	x0, sp, #0x50
00000000000287f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000287f8	adrp	x1, 2285 ; 0x915000
00000000000287fc	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000028800	add	x0, sp, #0x18
0000000000028804	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000028808	add	x0, sp, #0x50
000000000002880c	add	x1, sp, #0x18
0000000000028810	bl	__ZN2cs12csMessageBoxERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000028814	ldrsb	w8, [sp, #0x2f]
0000000000028818	tbz	w8, #0x1f, 0x28824
000000000002881c	ldr	x0, [sp, #0x18]
0000000000028820	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000028824	ldrsb	w8, [sp, #0x67]
0000000000028828	tbz	w8, #0x1f, 0x28854
000000000002882c	ldr	x0, [sp, #0x50]
0000000000028830	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000028834	b	0x28854
0000000000028838	ldr	x0, [sp, #0x30]
000000000002883c	adrp	x1, 2285 ; 0x915000
0000000000028840	add	x1, x1, #0xb26 ; literal pool for: "Failed to truncate MST file"
0000000000028844	bl	__ZN5ccErr5ChainEPKcz
0000000000028848	mov	w1, #0x10
000000000002884c	mov	w2, #0x0
0000000000028850	bl	__Z15ccShowAndDeleteP5ccErrj10ccFlowType
0000000000028854	mov	w23, #0x1
0000000000028858	add	x0, sp, #0x38
000000000002885c	bl	__ZN9MolDBLockD1Ev
0000000000028860	mov	x0, x23
0000000000028864	ldp	x29, x30, [sp, #0xc0]
0000000000028868	ldp	x20, x19, [sp, #0xb0]
000000000002886c	ldp	x22, x21, [sp, #0xa0]
0000000000028870	ldp	x24, x23, [sp, #0x90]
0000000000028874	ldp	x26, x25, [sp, #0x80]
0000000000028878	ldp	x28, x27, [sp, #0x70]
000000000002887c	add	sp, sp, #0xd0
0000000000028880	ret
0000000000028884	b	0x288ec
0000000000028888	mov	x19, x0
000000000002888c	ldrsb	w8, [sp, #0x2f]
0000000000028890	tbz	w8, #0x1f, 0x288d8
0000000000028894	ldr	x0, [sp, #0x18]
0000000000028898	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002889c	b	0x288d8
00000000000288a0	b	0x288d4
00000000000288a4	b	0x288ec
00000000000288a8	b	0x288ec
00000000000288ac	b	0x288ec
00000000000288b0	b	0x288ec
00000000000288b4	mov	x19, x0
00000000000288b8	mov	x0, x21
00000000000288bc	b	0x288c8
00000000000288c0	mov	x19, x0
00000000000288c4	mov	x0, x20
00000000000288c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000288cc	b	0x288f8
00000000000288d0	b	0x288ec
00000000000288d4	mov	x19, x0
00000000000288d8	ldrsb	w8, [sp, #0x67]
00000000000288dc	tbz	w8, #0x1f, 0x288f0
00000000000288e0	ldr	x0, [sp, #0x50]
00000000000288e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000288e8	b	0x288f0
00000000000288ec	mov	x19, x0
00000000000288f0	add	x0, sp, #0x38
00000000000288f4	bl	__ZN9MolDBLockD1Ev
00000000000288f8	mov	x0, x19
; ... (truncated 1 instructions)
```

### `MolDB_Mst::GetMolFromMolstg(int, MolKey const*, CdxMol&, unsigned int*, ccErr**) const`

- **符号原名**：`__ZNK9MolDB_Mst16GetMolFromMolstgEiPK6MolKeyR6CdxMolPjPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：229 行

```asm
0000000000026b60	sub	sp, sp, #0x80
0000000000026b64	stp	x24, x23, [sp, #0x40]
0000000000026b68	stp	x22, x21, [sp, #0x50]
0000000000026b6c	stp	x20, x19, [sp, #0x60]
0000000000026b70	stp	x29, x30, [sp, #0x70]
0000000000026b74	add	x29, sp, #0x70
0000000000026b78	mov	x19, x5
0000000000026b7c	mov	x22, x4
0000000000026b80	mov	x23, x3
0000000000026b84	mov	x24, x2
0000000000026b88	mov	x21, x1
0000000000026b8c	mov	x20, x0
0000000000026b90	adrp	x0, 2499 ; 0x9e9000
0000000000026b94	add	x0, x0, #0x770
0000000000026b98	str	x0, [sp, #0x10]
0000000000026b9c	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
0000000000026ba0	adrp	x8, 2511 ; 0x9f5000
0000000000026ba4	str	w21, [x8, #0x1a0]
0000000000026ba8	ldr	x8, [x20]
0000000000026bac	ldr	x9, [x8, #0x60]
0000000000026bb0	add	x8, sp, #0x28
0000000000026bb4	mov	x0, x20
0000000000026bb8	blr	x9
0000000000026bbc	adrp	x8, 2511 ; 0x9f5000
0000000000026bc0	ldrsb	w8, [x8, #0x1bf]
0000000000026bc4	tbz	w8, #0x1f, 0x26bd4
0000000000026bc8	adrp	x8, 2511 ; 0x9f5000
0000000000026bcc	ldr	x0, [x8, #0x1a8]
0000000000026bd0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026bd4	adrp	x8, 2511 ; 0x9f5000
0000000000026bd8	add	x8, x8, #0x1a8
0000000000026bdc	ldur	q0, [sp, #0x28]
0000000000026be0	str	q0, [x8]
0000000000026be4	ldr	x9, [sp, #0x38]
0000000000026be8	str	x9, [x8, #0x10]
0000000000026bec	adrp	x0, 2499 ; 0x9e9000
0000000000026bf0	add	x0, x0, #0x770
0000000000026bf4	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
0000000000026bf8	mov	x0, x23
0000000000026bfc	bl	__ZN6CdxMol5EmptyEv
0000000000026c00	cbz	x22, 0x26c08
0000000000026c04	str	wzr, [x22]
0000000000026c08	add	x0, sp, #0x28
0000000000026c0c	mov	x1, #0x0
0000000000026c10	bl	__ZN6ccErr2C1EP5ccErr
0000000000026c14	ldr	x1, [x24]
0000000000026c18	ldr	w2, [x24, #0xc]
0000000000026c1c	ldr	x0, [x20, #0x68]
0000000000026c20	add	x3, sp, #0x10
0000000000026c24	mov	w4, #0x20
0000000000026c28	bl	__ZNK7Mstfile6GetMstExjRPK6MolStgPP5ccErr
0000000000026c2c	ldr	x0, [sp, #0x10]
0000000000026c30	cbz	x0, 0x26c60
0000000000026c34	bl	__ZNK16ccAbasTargetInfo8BuildMolEv
0000000000026c38	mov	x1, x0
0000000000026c3c	mov	x0, x23
0000000000026c40	mov	w2, #0x1
0000000000026c44	mov	w3, #0x2
0000000000026c48	bl	__ZN6CdxMol10SetMolPartEPK20ccMoleculeOrReaction17TransferOwnershipNS_11CcMapActionE
0000000000026c4c	cbz	x22, 0x26c60
0000000000026c50	ldr	x0, [sp, #0x10]
0000000000026c54	mov	x1, #0x0
0000000000026c58	bl	__ZNK6MolStg11DateWrittenEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000026c5c	str	w0, [x22]
0000000000026c60	mov	w19, #0x1
0000000000026c64	add	x0, sp, #0x28
0000000000026c68	bl	__ZN6ccErr2D1Ev
0000000000026c6c	mov	x0, x19
0000000000026c70	ldp	x29, x30, [sp, #0x70]
0000000000026c74	ldp	x20, x19, [sp, #0x60]
0000000000026c78	ldp	x22, x21, [sp, #0x50]
0000000000026c7c	ldp	x24, x23, [sp, #0x40]
0000000000026c80	add	sp, sp, #0x80
0000000000026c84	ret
0000000000026c88	b	0x26ca4
0000000000026c8c	bl	___clang_call_terminate
0000000000026c90	mov	x19, x0
0000000000026c94	add	x0, sp, #0x10
0000000000026c98	bl	__ZN2cs21CriticalSectionLockerD1Ev
0000000000026c9c	mov	x0, x19
0000000000026ca0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000026ca4	mov	x22, x1
0000000000026ca8	cmp	w22, #0x4
0000000000026cac	b.ne	0x26cdc
0000000000026cb0	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000026cb4	ldr	x22, [x0, #0x10]
0000000000026cb8	str	xzr, [x0, #0x10]
0000000000026cbc	ldr	x0, [sp, #0x38]
0000000000026cc0	cbz	x0, 0x26cd0
0000000000026cc4	ldr	x8, [x0]
0000000000026cc8	ldr	x8, [x8, #0x8]
0000000000026ccc	blr	x8
0000000000026cd0	str	x22, [sp, #0x38]
0000000000026cd4	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000026cd8	b	0x26db0
0000000000026cdc	cmp	w22, #0x3
0000000000026ce0	b.ne	0x26d24
0000000000026ce4	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000026ce8	ldr	x8, [x0]
0000000000026cec	ldr	x8, [x8, #0x10]
0000000000026cf0	blr	x8
0000000000026cf4	mov	x1, x0
0000000000026cf8	add	x0, sp, #0x10
0000000000026cfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000026d00	add	x0, sp, #0x28
0000000000026d04	add	x1, sp, #0x10
0000000000026d08	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000026d0c	ldrsb	w8, [sp, #0x27]
0000000000026d10	tbz	w8, #0x1f, 0x26d1c
0000000000026d14	ldr	x0, [sp, #0x10]
0000000000026d18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026d1c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000026d20	b	0x26db0
0000000000026d24	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000026d28	cmp	w22, #0x2
0000000000026d2c	b.ne	0x26d80
0000000000026d30	mov	x23, x0
0000000000026d34	ldr	x8, [x0]
0000000000026d38	ldr	x8, [x8, #0x10]
0000000000026d3c	blr	x8
0000000000026d40	mov	x1, x0
0000000000026d44	add	x0, sp, #0x10
0000000000026d48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000026d4c	ldr	x8, [x23]
0000000000026d50	ldr	x8, [x8, #0x8]
0000000000026d54	mov	x0, x23
0000000000026d58	blr	x8
0000000000026d5c	add	x0, sp, #0x28
0000000000026d60	add	x1, sp, #0x10
0000000000026d64	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000026d68	ldrsb	w8, [sp, #0x27]
0000000000026d6c	tbz	w8, #0x1f, 0x26d78
0000000000026d70	ldr	x0, [sp, #0x10]
0000000000026d74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026d78	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000026d7c	b	0x26db0
0000000000026d80	adrp	x1, 2287 ; 0x915000
0000000000026d84	add	x1, x1, #0xa3d ; literal pool for: "Unknown error"
0000000000026d88	add	x0, sp, #0x10
0000000000026d8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000026d90	add	x0, sp, #0x28
0000000000026d94	add	x1, sp, #0x10
0000000000026d98	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000026d9c	ldrsb	w8, [sp, #0x27]
0000000000026da0	tbz	w8, #0x1f, 0x26dac
0000000000026da4	ldr	x0, [sp, #0x10]
0000000000026da8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026dac	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000026db0	ldr	x22, [sp, #0x38]
0000000000026db4	str	xzr, [sp, #0x38]
0000000000026db8	mov	x0, x22
0000000000026dbc	mov	w1, #0x1
0000000000026dc0	mov	w2, #0x1
0000000000026dc4	bl	__ZN5ccErr13SetKeyMessageEb8Tristate
0000000000026dc8	str	x21, [sp]
0000000000026dcc	adrp	x1, 2287 ; 0x915000
0000000000026dd0	add	x1, x1, #0xab2 ; literal pool for: "Mol_ID#%d"
0000000000026dd4	mov	x0, x22
0000000000026dd8	bl	__ZN5ccErr5ChainEPKcz
0000000000026ddc	mov	x21, x0
0000000000026de0	mov	w1, #0x7da
0000000000026de4	bl	__ZNK5ccErr13IsCodePresentEi
0000000000026de8	tbnz	w0, #0x0, 0x26e38
0000000000026dec	ldr	x8, [x20]
0000000000026df0	ldr	x9, [x8, #0x60]
0000000000026df4	add	x22, sp, #0x10
0000000000026df8	add	x8, sp, #0x10
0000000000026dfc	mov	x0, x20
0000000000026e00	blr	x9
0000000000026e04	ldrsb	w8, [sp, #0x27]
0000000000026e08	ldr	x9, [sp, #0x10]
0000000000026e0c	cmp	w8, #0x0
0000000000026e10	csel	x8, x9, x22, lt
0000000000026e14	str	x8, [sp]
0000000000026e18	mov	x0, x21
0000000000026e1c	mov	w1, #0x7da
0000000000026e20	bl	__ZN5ccErr5ChainEiz
0000000000026e24	mov	x21, x0
0000000000026e28	ldrsb	w8, [sp, #0x27]
0000000000026e2c	tbz	w8, #0x1f, 0x26e38
0000000000026e30	ldr	x0, [sp, #0x10]
0000000000026e34	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026e38	mov	x0, x19
0000000000026e3c	mov	x1, x21
0000000000026e40	bl	__Z6SetFREPP5ccErrS0_
0000000000026e44	mov	x19, x0
0000000000026e48	b	0x26c64
0000000000026e4c	b	0x26ee4
0000000000026e50	mov	x19, x0
0000000000026e54	ldrsb	w8, [sp, #0x27]
0000000000026e58	tbz	w8, #0x1f, 0x26e84
0000000000026e5c	ldr	x0, [sp, #0x10]
0000000000026e60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026e64	b	0x26e84
0000000000026e68	mov	x19, x0
0000000000026e6c	ldrsb	w8, [sp, #0x27]
0000000000026e70	tbz	w8, #0x1f, 0x26e90
0000000000026e74	ldr	x0, [sp, #0x10]
0000000000026e78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026e7c	b	0x26e90
0000000000026e80	mov	x19, x0
0000000000026e84	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000026e88	b	0x26ee8
0000000000026e8c	mov	x19, x0
0000000000026e90	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000026e94	b	0x26ee8
0000000000026e98	b	0x26ee4
0000000000026e9c	mov	x19, x0
0000000000026ea0	ldrsb	w8, [sp, #0x27]
0000000000026ea4	tbz	w8, #0x1f, 0x26eb8
0000000000026ea8	ldr	x0, [sp, #0x10]
0000000000026eac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026eb0	b	0x26eb8
0000000000026eb4	mov	x19, x0
0000000000026eb8	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000026ebc	b	0x26ee8
0000000000026ec0	bl	___clang_call_terminate
0000000000026ec4	mov	x19, x0
0000000000026ec8	ldrsb	w8, [sp, #0x27]
0000000000026ecc	tbz	w8, #0x1f, 0x26ee8
0000000000026ed0	ldr	x0, [sp, #0x10]
0000000000026ed4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026ed8	b	0x26ee8
0000000000026edc	b	0x26ee4
0000000000026ee0	b	0x26ee4
0000000000026ee4	mov	x19, x0
0000000000026ee8	add	x0, sp, #0x28
0000000000026eec	bl	__ZN6ccErr2D1Ev
0000000000026ef0	b	0x26c9c
```

### `MolDB_Mst::CreateOneKeyfile(mstFileType, bool (*)(int, int))`

- **符号原名**：`__ZN9MolDB_Mst16CreateOneKeyfileE11mstFileTypePFbiiE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：201 行

```asm
00000000000260b8	sub	sp, sp, #0x160
00000000000260bc	stp	x28, x27, [sp, #0x100]
00000000000260c0	stp	x26, x25, [sp, #0x110]
00000000000260c4	stp	x24, x23, [sp, #0x120]
00000000000260c8	stp	x22, x21, [sp, #0x130]
00000000000260cc	stp	x20, x19, [sp, #0x140]
00000000000260d0	stp	x29, x30, [sp, #0x150]
00000000000260d4	add	x29, sp, #0x150
00000000000260d8	mov	x21, x2
00000000000260dc	mov	x22, x1
00000000000260e0	mov	x20, x0
00000000000260e4	adrp	x8, 2430 ; 0x9a4000
00000000000260e8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000260ec	ldr	x8, [x8]
00000000000260f0	stur	x8, [x29, #-0x58]
00000000000260f4	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
00000000000260f8	mov	w26, #0x0
00000000000260fc	cmp	w22, #0x2
0000000000026100	b.eq	0x26300
0000000000026104	and	w8, w22, #0x3e
0000000000026108	cmp	w8, w22
000000000002610c	b.ne	0x26300
0000000000026110	mov	x19, x0
0000000000026114	bl	__ZNK9MolDBFile6IsOpenEv
0000000000026118	tbnz	w0, #0x0, 0x26174
000000000002611c	ldr	x0, [x20, #0x70]
0000000000026120	bl	__ZNK9MolDBFile6IsOpenEv
0000000000026124	cbz	w0, 0x26174
0000000000026128	ldr	x1, [x19, #0x120]
000000000002612c	mov	x0, sp
0000000000026130	bl	__ZN16ScreenParametersC1ERKS_
0000000000026134	ldr	x8, [x20]
0000000000026138	ldr	x8, [x8, #0x70]
000000000002613c	mov	x0, x20
0000000000026140	blr	x8
0000000000026144	mov	x1, x0
0000000000026148	mov	x0, sp
000000000002614c	bl	__ZN16ScreenParameters10SetVersionEt
0000000000026150	bl	__Z6ccGlobv
0000000000026154	ldrb	w8, [x0, #0x2ec]
0000000000026158	cbz	w8, 0x2617c
000000000002615c	ldr	x8, [x20]
0000000000026160	ldr	x8, [x8, #0x80]
0000000000026164	mov	x0, x20
0000000000026168	blr	x8
000000000002616c	eor	w25, w0, #0x1
0000000000026170	b	0x26180
0000000000026174	mov	w26, #0x0
0000000000026178	b	0x26300
000000000002617c	mov	w25, #0x0
0000000000026180	ldr	x8, [x20]
0000000000026184	ldr	x9, [x8, #0x60]
0000000000026188	add	x8, sp, #0x50
000000000002618c	mov	x0, x20
0000000000026190	blr	x9
0000000000026194	ldr	x8, [x20]
0000000000026198	ldr	x8, [x8, #0x70]
000000000002619c	mov	x0, x20
00000000000261a0	blr	x8
00000000000261a4	mov	x2, x0
00000000000261a8	ldr	x8, [x19]
00000000000261ac	ldr	x8, [x8, #0x60]
00000000000261b0	add	x1, sp, #0x50
00000000000261b4	mov	x0, x19
00000000000261b8	mov	x3, #0x0
00000000000261bc	blr	x8
00000000000261c0	ldrsb	w8, [sp, #0x67]
00000000000261c4	tbz	w8, #0x1f, 0x261d0
00000000000261c8	ldr	x0, [sp, #0x50]
00000000000261cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000261d0	ldr	x8, [x20, #0x68]
00000000000261d4	ldr	w22, [x8, #0x4c]
00000000000261d8	cbz	w22, 0x261e8
00000000000261dc	mov	x0, x19
00000000000261e0	bl	__ZN9MolDBFile4LockEv
00000000000261e4	str	w22, [x19, #0x4c]
00000000000261e8	ldr	x0, [x20, #0x70]
00000000000261ec	bl	__ZNK7Keyfile7NumKeysEv
00000000000261f0	mov	x23, x0
00000000000261f4	cmp	w0, #0x1
00000000000261f8	b.lt	0x262d0
00000000000261fc	mov	w27, #0x0
0000000000026200	mov	w26, #0x0
0000000000026204	add	w24, w27, #0x1
0000000000026208	mov	x0, x20
000000000002620c	mov	x1, x24
0000000000026210	mov	x2, #0x0
0000000000026214	mov	w3, #0x1
0000000000026218	bl	__ZNK5MolDB6GetMolEiPP5ccErrb
000000000002621c	mov	x22, x0
0000000000026220	cbz	x0, 0x262b8
0000000000026224	cbz	w25, 0x26258
0000000000026228	ldrb	w8, [x22, #0x30]
000000000002622c	tbnz	w8, #0x3, 0x26258
0000000000026230	ldr	x8, [x20]
0000000000026234	ldr	x8, [x8, #0x70]
0000000000026238	mov	x0, x20
000000000002623c	blr	x8
0000000000026240	mov	x1, x0
0000000000026244	mov	x0, x22
0000000000026248	mov	x2, #0x0
000000000002624c	mov	x3, #0x0
0000000000026250	mov	x4, #0x0
0000000000026254	bl	__Z11ccNormalizeR20ccMoleculeOrReactiontPP5ccErrPNSt3__16vectorI21ccNormalizationOutputNS4_9allocatorIS6_EEEEPNS5_I19ccNormalizationRuleNS7_ISB_EEEE
0000000000026258	ldr	x0, [x20, #0x70]
000000000002625c	mov	x1, x24
0000000000026260	mov	w2, #0x1
0000000000026264	bl	__ZNK7Keyfile6GetKeyEib
0000000000026268	mov	x1, x0
000000000002626c	add	x0, sp, #0x50
0000000000026270	bl	__ZN6MolKeyC1ERKS_
0000000000026274	add	x3, sp, #0x50
0000000000026278	mov	x0, x19
000000000002627c	mov	x1, x24
0000000000026280	mov	x2, x22
0000000000026284	mov	w4, #0x1
0000000000026288	bl	__ZN7Keyfile22ComputeScreenAndPutKeyEiRK20ccMoleculeOrReactionR6MolKeyb
000000000002628c	cbz	x21, 0x262a0
0000000000026290	mov	x0, x24
0000000000026294	mov	x1, x23
0000000000026298	blr	x21
000000000002629c	tbz	w0, #0x0, 0x2633c
00000000000262a0	add	x0, sp, #0x50
00000000000262a4	bl	__ZN6MolKeyD1Ev
00000000000262a8	ldr	x8, [x22]
00000000000262ac	ldr	x8, [x8, #0x8]
00000000000262b0	mov	x0, x22
00000000000262b4	blr	x8
00000000000262b8	cmp	w24, w23
00000000000262bc	cset	w26, ge
00000000000262c0	add	w27, w27, #0x1
00000000000262c4	cmp	w23, w27
00000000000262c8	b.ne	0x26204
00000000000262cc	b	0x262d4
00000000000262d0	mov	w26, #0x1
00000000000262d4	mov	x0, x19
00000000000262d8	bl	__ZNK7Keyfile14IsRelevantFileEv
00000000000262dc	cbz	w0, 0x262e8
00000000000262e0	mov	x0, x19
00000000000262e4	bl	__ZN7Keyfile15WriteStatisticsEv
00000000000262e8	ldr	x8, [x20, #0x68]
00000000000262ec	ldr	w1, [x8, #0x50]
00000000000262f0	mov	x0, x19
00000000000262f4	bl	__ZN9MolDBFile12ChangeAccessENS_8OpenModeE
00000000000262f8	mov	x0, sp
00000000000262fc	bl	__ZN16ScreenParametersD1Ev
0000000000026300	ldur	x8, [x29, #-0x58]
0000000000026304	adrp	x9, 2430 ; 0x9a4000
0000000000026308	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000002630c	ldr	x9, [x9]
0000000000026310	cmp	x9, x8
0000000000026314	b.ne	0x26364
0000000000026318	and	w0, w26, #0x1
000000000002631c	ldp	x29, x30, [sp, #0x150]
0000000000026320	ldp	x20, x19, [sp, #0x140]
0000000000026324	ldp	x22, x21, [sp, #0x130]
0000000000026328	ldp	x24, x23, [sp, #0x120]
000000000002632c	ldp	x26, x25, [sp, #0x110]
0000000000026330	ldp	x28, x27, [sp, #0x100]
0000000000026334	add	sp, sp, #0x160
0000000000026338	ret
000000000002633c	mov	x0, x19
0000000000026340	mov	w1, #0x20
0000000000026344	bl	__ZN9MolDBFile6DeleteEPP5ccErr
0000000000026348	add	x0, sp, #0x50
000000000002634c	bl	__ZN6MolKeyD1Ev
0000000000026350	ldr	x8, [x22]
0000000000026354	ldr	x8, [x8, #0x8]
0000000000026358	mov	x0, x22
000000000002635c	blr	x8
0000000000026360	b	0x262f8
0000000000026364	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000026368	b	0x263a8
000000000002636c	b	0x263a0
0000000000026370	b	0x263a0
0000000000026374	b	0x263a0
0000000000026378	b	0x263a0
000000000002637c	mov	x19, x0
0000000000026380	ldrsb	w8, [sp, #0x67]
0000000000026384	tbz	w8, #0x1f, 0x263cc
0000000000026388	ldr	x0, [sp, #0x50]
000000000002638c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026390	b	0x263cc
0000000000026394	b	0x263a0
0000000000026398	b	0x263a0
000000000002639c	b	0x263b8
00000000000263a0	mov	x19, x0
00000000000263a4	b	0x263cc
00000000000263a8	mov	x19, x0
00000000000263ac	add	x0, sp, #0x50
00000000000263b0	bl	__ZN6MolKeyD1Ev
00000000000263b4	b	0x263bc
00000000000263b8	mov	x19, x0
00000000000263bc	ldr	x8, [x22]
00000000000263c0	ldr	x8, [x8, #0x8]
00000000000263c4	mov	x0, x22
00000000000263c8	blr	x8
00000000000263cc	mov	x0, sp
00000000000263d0	bl	__ZN16ScreenParametersD1Ev
00000000000263d4	mov	x0, x19
00000000000263d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::Upgrade(unsigned short, std::__1::map<mstFileType, ScreenParameters, std::__1::less<mstFileType>, std::__1::allocator<std::__1::pair<mstFileType const, ScreenParameters>>> const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool (*)(void*, int, bool), void*, ccLogOrganizer*, HitList const*)`

- **符号原名**：`__ZN9MolDB_Mst7UpgradeEtPKNSt3__13mapI11mstFileType16ScreenParametersNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEESK_PFbPvibESL_P14ccLogOrganizerPK7HitList`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：188 行

```asm
0000000000028224	stp	x28, x27, [sp, #-0x60]!
0000000000028228	stp	x26, x25, [sp, #0x10]
000000000002822c	stp	x24, x23, [sp, #0x20]
0000000000028230	stp	x22, x21, [sp, #0x30]
0000000000028234	stp	x20, x19, [sp, #0x40]
0000000000028238	stp	x29, x30, [sp, #0x50]
000000000002823c	add	x29, sp, #0x50
0000000000028240	mov	w9, #0x2980
0000000000028244	adrp	x16, 2428 ; 0x9a4000
0000000000028248	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000002824c	blr	x16
0000000000028250	sub	sp, sp, #0x2, lsl #12
0000000000028254	sub	sp, sp, #0x980
0000000000028258	mov	x22, x7
000000000002825c	mov	x20, x6
0000000000028260	mov	x19, x5
0000000000028264	mov	x23, x4
0000000000028268	mov	x24, x3
000000000002826c	mov	x25, x2
0000000000028270	mov	x26, x1
0000000000028274	mov	x21, x0
0000000000028278	ldr	x27, [x29, #0x10]
000000000002827c	adrp	x8, 2428 ; 0x9a4000
0000000000028280	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000028284	ldr	x8, [x8]
0000000000028288	stur	x8, [x29, #-0x58]
000000000002828c	add	x0, sp, #0x48
0000000000028290	mov	x1, x21
0000000000028294	bl	__ZN13mstConversionC2ER9MolDB_Mst
0000000000028298	add	x0, sp, #0x48
000000000002829c	mov	x1, x26
00000000000282a0	mov	x2, x25
00000000000282a4	mov	x3, x24
00000000000282a8	mov	x4, x23
00000000000282ac	mov	x5, x22
00000000000282b0	mov	x6, x27
00000000000282b4	mov	x7, #0x0
00000000000282b8	bl	__ZN13mstConversion7PrepareEiPKNSt3__13mapI11mstFileType16ScreenParametersNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEESK_P14ccLogOrganizerPK7HitListPP5ccErr
00000000000282bc	tbz	w0, #0x0, 0x28304
00000000000282c0	cbz	x22, 0x283cc
00000000000282c4	adrp	x1, 2285 ; 0x915000
00000000000282c8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000000282cc	add	x0, sp, #0x8
00000000000282d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000282d4	mov	x0, x22
00000000000282d8	ldr	x9, [x0, #0x38]!
00000000000282dc	ldur	x10, [x0, #-0x8]
00000000000282e0	cmp	x10, x9
00000000000282e4	b.hs	0x2830c
00000000000282e8	ldur	q0, [sp, #0x8]
00000000000282ec	ldr	x8, [sp, #0x18]
00000000000282f0	str	x8, [x10, #0x10]
00000000000282f4	str	q0, [x10]
00000000000282f8	add	x8, x10, #0x18
00000000000282fc	str	x8, [x22, #0x30]
0000000000028300	b	0x283cc
0000000000028304	mov	w19, #0x0
0000000000028308	b	0x28474
000000000002830c	mov	x8, #-0x5555555555555556
0000000000028310	movk	x8, #0xaaa, lsl #48
0000000000028314	ldr	x11, [x22, #0x28]!
0000000000028318	sub	x10, x10, x11
000000000002831c	asr	x10, x10, #3
0000000000028320	mov	x12, #-0x5555555555555556
0000000000028324	movk	x12, #0xaaab
0000000000028328	mul	x23, x10, x12
000000000002832c	add	x10, x23, #0x1
0000000000028330	cmp	x10, x8
0000000000028334	b.hi	0x284c0
0000000000028338	sub	x9, x9, x11
000000000002833c	asr	x9, x9, #3
0000000000028340	mul	x9, x9, x12
0000000000028344	lsl	x11, x9, #1
0000000000028348	cmp	x11, x10
000000000002834c	csel	x10, x11, x10, hi
0000000000028350	mov	x11, #0x5555555555555555
0000000000028354	movk	x11, #0x555, lsl #48
0000000000028358	cmp	x9, x11
000000000002835c	csel	x1, x10, x8, lo
0000000000028360	str	x0, [sp, #0x40]
0000000000028364	cbz	x1, 0x28370
0000000000028368	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000002836c	b	0x28374
0000000000028370	mov	x0, #0x0
0000000000028374	mov	w8, #0x18
0000000000028378	madd	x9, x23, x8, x0
000000000002837c	stp	x0, x9, [sp, #0x20]
0000000000028380	madd	x8, x1, x8, x0
0000000000028384	str	x8, [sp, #0x38]
0000000000028388	ldur	q0, [sp, #0x8]
000000000002838c	ldr	x8, [sp, #0x18]
0000000000028390	str	x8, [x9, #0x10]
0000000000028394	str	q0, [x9]
0000000000028398	stp	xzr, xzr, [sp, #0x10]
000000000002839c	str	xzr, [sp, #0x8]
00000000000283a0	add	x8, x9, #0x18
00000000000283a4	str	x8, [sp, #0x30]
00000000000283a8	add	x1, sp, #0x20
00000000000283ac	mov	x0, x22
00000000000283b0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000000283b4	add	x0, sp, #0x20
00000000000283b8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000000283bc	ldrsb	w8, [sp, #0x1f]
00000000000283c0	tbz	w8, #0x1f, 0x283cc
00000000000283c4	ldr	x0, [sp, #0x8]
00000000000283c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000283cc	ldr	x8, [x21]
00000000000283d0	ldr	x8, [x8, #0x90]
00000000000283d4	mov	x0, x21
00000000000283d8	blr	x8
00000000000283dc	mov	x21, x0
00000000000283e0	cmp	w0, #0x1
00000000000283e4	b.lt	0x28440
00000000000283e8	mov	w22, #0x1
00000000000283ec	add	x0, sp, #0x48
00000000000283f0	mov	x1, x22
00000000000283f4	bl	__ZN13mstConversion16ProcessOneRecordEi
00000000000283f8	cbz	x19, 0x28424
00000000000283fc	mov	x0, x20
0000000000028400	mov	x1, x22
0000000000028404	mov	w2, #0x0
0000000000028408	blr	x19
000000000002840c	cmp	w22, w21
0000000000028410	cset	w8, lt
0000000000028414	and	w8, w8, w0
0000000000028418	cmp	w8, #0x1
000000000002841c	b.eq	0x2842c
0000000000028420	b	0x28434
0000000000028424	cmp	w22, w21
0000000000028428	b.ge	0x2845c
000000000002842c	add	w22, w22, #0x1
0000000000028430	b	0x283ec
0000000000028434	tbnz	w0, #0x0, 0x28444
0000000000028438	mov	w19, #0x1
000000000002843c	b	0x28460
0000000000028440	cbz	x19, 0x28460
0000000000028444	mov	x0, x20
0000000000028448	mov	x1, x21
000000000002844c	mov	w2, #0x1
0000000000028450	blr	x19
0000000000028454	eor	w19, w0, #0x1
0000000000028458	b	0x28460
000000000002845c	mov	w19, #0x0
0000000000028460	add	x0, sp, #0x48
0000000000028464	mov	x1, x19
0000000000028468	bl	__ZN13mstConversion6FinishEb
000000000002846c	eor	w8, w19, #0x1
0000000000028470	and	w19, w0, w8
0000000000028474	add	x0, sp, #0x48
0000000000028478	bl	__ZN13mstConversionD2Ev
000000000002847c	ldur	x8, [x29, #-0x58]
0000000000028480	adrp	x9, 2428 ; 0x9a4000
0000000000028484	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000028488	ldr	x9, [x9]
000000000002848c	cmp	x9, x8
0000000000028490	b.ne	0x284bc
0000000000028494	mov	x0, x19
0000000000028498	add	sp, sp, #0x2, lsl #12
000000000002849c	add	sp, sp, #0x980
00000000000284a0	ldp	x29, x30, [sp, #0x50]
00000000000284a4	ldp	x20, x19, [sp, #0x40]
00000000000284a8	ldp	x22, x21, [sp, #0x30]
00000000000284ac	ldp	x24, x23, [sp, #0x20]
00000000000284b0	ldp	x26, x25, [sp, #0x10]
00000000000284b4	ldp	x28, x27, [sp], #0x60
00000000000284b8	ret
00000000000284bc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000000284c0	mov	x0, x22
00000000000284c4	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000000284c8	brk	#0x1
00000000000284cc	mov	x19, x0
00000000000284d0	add	x0, sp, #0x20
00000000000284d4	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000000284d8	b	0x284e0
00000000000284dc	mov	x19, x0
00000000000284e0	ldrsb	w8, [sp, #0x1f]
00000000000284e4	tbz	w8, #0x1f, 0x28504
00000000000284e8	ldr	x0, [sp, #0x8]
00000000000284ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000284f0	b	0x28504
00000000000284f4	b	0x28500
00000000000284f8	b	0x28500
00000000000284fc	b	0x28500
0000000000028500	mov	x19, x0
0000000000028504	add	x0, sp, #0x48
0000000000028508	bl	__ZN13mstConversionD2Ev
000000000002850c	mov	x0, x19
0000000000028510	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::Copy(MolDB&, HitList const&, bool, ccSparseSet*, cs::csVirtualProgressDialog*) const`

- **符号原名**：`__ZNK9MolDB_Mst4CopyER5MolDBRK7HitListbP11ccSparseSetPN2cs23csVirtualProgressDialogE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：187 行

```asm
0000000000028900	sub	sp, sp, #0xd0
0000000000028904	stp	x28, x27, [sp, #0x70]
0000000000028908	stp	x26, x25, [sp, #0x80]
000000000002890c	stp	x24, x23, [sp, #0x90]
0000000000028910	stp	x22, x21, [sp, #0xa0]
0000000000028914	stp	x20, x19, [sp, #0xb0]
0000000000028918	stp	x29, x30, [sp, #0xc0]
000000000002891c	add	x29, sp, #0xc0
0000000000028920	mov	x19, x5
0000000000028924	mov	x20, x4
0000000000028928	str	w3, [sp, #0x1c]
000000000002892c	mov	x25, x2
0000000000028930	str	x0, [sp, #0x20]
0000000000028934	add	x0, sp, #0x58
0000000000028938	str	x1, [sp, #0x10]
000000000002893c	mov	w2, #0x20
0000000000028940	mov	w3, #0x1
0000000000028944	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
0000000000028948	add	x0, sp, #0x28
000000000002894c	mov	w1, #0x1
0000000000028950	bl	__ZN11csSetVectorC1Ei
0000000000028954	mov	x22, x25
0000000000028958	ldr	x21, [x22, #0x8]!
000000000002895c	mov	x23, x22
0000000000028960	ldr	x27, [x23, #0x8]!
0000000000028964	cmp	x21, x27
0000000000028968	b.eq	0x28974
000000000002896c	cbnz	x20, 0x289bc
0000000000028970	b	0x289cc
0000000000028974	ldr	x0, [sp, #0x20]
0000000000028978	ldr	x8, [x0]
000000000002897c	ldr	x8, [x8, #0x90]
0000000000028980	blr	x8
0000000000028984	ldr	w8, [sp, #0x50]
0000000000028988	sub	w8, w8, #0x1
000000000002898c	cmp	w0, #0x0
0000000000028990	csel	w2, w8, w0, eq
0000000000028994	ldr	x8, [sp, #0x30]
0000000000028998	str	x8, [sp, #0x38]
000000000002899c	str	wzr, [sp, #0x50]
00000000000289a0	add	x0, sp, #0x28
00000000000289a4	mov	w1, #0x1
00000000000289a8	mov	w3, #0x1
00000000000289ac	bl	__ZN11csSetVector9FillRangeEiib
00000000000289b0	ldr	x21, [x22]
00000000000289b4	ldr	x27, [x23]
00000000000289b8	cbz	x20, 0x289cc
00000000000289bc	mov	x0, x20
00000000000289c0	mov	x1, #0x0
00000000000289c4	bl	__ZNSt3__16vectorI16ccSparseSet_UnitNS_9allocatorIS1_EEE6resizeEm
00000000000289c8	str	wzr, [x20, #0x18]
00000000000289cc	adrp	x1, 2461 ; 0x9c5000
00000000000289d0	add	x1, x1, #0xcc8
00000000000289d4	adrp	x2, 2429 ; 0x9a5000
00000000000289d8	add	x2, x2, #0xa58
00000000000289dc	ldr	x0, [sp, #0x10]
00000000000289e0	mov	x3, #0x0
00000000000289e4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000289e8	mov	x24, x0
00000000000289ec	mov	w28, #0x1
00000000000289f0	ldr	w8, [sp, #0x1c]
00000000000289f4	cbnz	w8, 0x28a28
00000000000289f8	cbz	x24, 0x28a28
00000000000289fc	ldr	x8, [x24]
0000000000028a00	ldr	x8, [x8, #0x70]
0000000000028a04	mov	x0, x24
0000000000028a08	blr	x8
0000000000028a0c	mov	x26, x0
0000000000028a10	ldr	x0, [sp, #0x20]
0000000000028a14	ldr	x8, [x0]
0000000000028a18	ldr	x8, [x8, #0x70]
0000000000028a1c	blr	x8
0000000000028a20	cmp	w26, w0
0000000000028a24	cset	w28, ne
0000000000028a28	add	x9, sp, #0x28
0000000000028a2c	add	x8, x9, #0x8
0000000000028a30	cmp	x21, x27
0000000000028a34	csel	x21, x9, x25, eq
0000000000028a38	csel	x22, x8, x22, eq
0000000000028a3c	ldp	x8, x10, [x21, #0x8]
0000000000028a40	str	x8, [x21, #0x20]
0000000000028a44	add	x9, x9, #0x10
0000000000028a48	csel	x23, x9, x23, eq
0000000000028a4c	cmp	x8, x10
0000000000028a50	b.eq	0x28b4c
0000000000028a54	ldr	w26, [x8]
0000000000028a58	cmn	w26, #0x1
0000000000028a5c	b.eq	0x28b4c
0000000000028a60	mov	w25, #0x0
0000000000028a64	cbz	w28, 0x28ad8
0000000000028a68	ldr	x0, [sp, #0x20]
0000000000028a6c	mov	x1, x26
0000000000028a70	mov	w2, #0x20
0000000000028a74	mov	w3, #0x0
0000000000028a78	bl	__ZNK5MolDB6GetMolEiPP5ccErrb
0000000000028a7c	mov	x27, x0
0000000000028a80	ldr	w8, [sp, #0x1c]
0000000000028a84	cmp	w8, #0x0
0000000000028a88	csinv	w2, w26, wzr, eq
0000000000028a8c	str	xzr, [sp]
0000000000028a90	ldr	x0, [sp, #0x10]
0000000000028a94	mov	x1, x27
0000000000028a98	mov	w3, #0x0
0000000000028a9c	mov	w4, #0x0
0000000000028aa0	mov	w5, #0x0
0000000000028aa4	mov	w6, #0x0
0000000000028aa8	mov	w7, #0x1
0000000000028aac	bl	__ZN5MolDB6PutMolEP20ccMoleculeOrReactionibbbjbPP5ccErr
0000000000028ab0	mov	x1, x0
0000000000028ab4	cbz	x20, 0x28ac0
0000000000028ab8	mov	x0, x20
0000000000028abc	bl	__ZN11ccSparseSet2OnEj
0000000000028ac0	cbz	x27, 0x28af8
0000000000028ac4	ldr	x8, [x27]
0000000000028ac8	ldr	x8, [x8, #0x8]
0000000000028acc	mov	x0, x27
0000000000028ad0	blr	x8
0000000000028ad4	b	0x28af8
0000000000028ad8	ldr	x0, [sp, #0x20]
0000000000028adc	mov	x1, x26
0000000000028ae0	mov	x2, x24
0000000000028ae4	bl	__ZNK9MolDB_Mst18TransferKeysAndMstEiRS_
0000000000028ae8	cbz	x20, 0x28af8
0000000000028aec	mov	x0, x20
0000000000028af0	mov	x1, x26
0000000000028af4	bl	__ZN11ccSparseSet2OnEj
0000000000028af8	cbz	x19, 0x28b1c
0000000000028afc	add	w25, w25, #0x1
0000000000028b00	ldr	x8, [x19]
0000000000028b04	ldr	x8, [x8, #0x78]
0000000000028b08	mov	x0, x19
0000000000028b0c	mov	x1, x25
0000000000028b10	mov	w2, #0x0
0000000000028b14	blr	x8
0000000000028b18	cbz	w0, 0x28b8c
0000000000028b1c	ldr	x9, [x23]
0000000000028b20	ldr	x8, [x21, #0x20]
0000000000028b24	add	x10, x8, #0x4
0000000000028b28	ldr	x11, [x22]
0000000000028b2c	cmp	x8, x9
0000000000028b30	csel	x8, x11, x10, eq
0000000000028b34	str	x8, [x21, #0x20]
0000000000028b38	cmp	x8, x9
0000000000028b3c	b.eq	0x28b4c
0000000000028b40	ldr	w26, [x8]
0000000000028b44	cmn	w26, #0x1
0000000000028b48	b.ne	0x28a64
0000000000028b4c	mov	w19, #0x1
0000000000028b50	ldr	x0, [sp, #0x30]
0000000000028b54	cbz	x0, 0x28b60
0000000000028b58	str	x0, [sp, #0x38]
0000000000028b5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000028b60	add	x0, sp, #0x58
0000000000028b64	bl	__ZN9MolDBLockD1Ev
0000000000028b68	mov	x0, x19
0000000000028b6c	ldp	x29, x30, [sp, #0xc0]
0000000000028b70	ldp	x20, x19, [sp, #0xb0]
0000000000028b74	ldp	x22, x21, [sp, #0xa0]
0000000000028b78	ldp	x24, x23, [sp, #0x90]
0000000000028b7c	ldp	x26, x25, [sp, #0x80]
0000000000028b80	ldp	x28, x27, [sp, #0x70]
0000000000028b84	add	sp, sp, #0xd0
0000000000028b88	ret
0000000000028b8c	mov	w19, #0x0
0000000000028b90	b	0x28b50
0000000000028b94	b	0x28bc8
0000000000028b98	b	0x28bc8
0000000000028b9c	b	0x28bc8
0000000000028ba0	mov	x19, x0
0000000000028ba4	b	0x28bdc
0000000000028ba8	b	0x28bc8
0000000000028bac	mov	x19, x0
0000000000028bb0	cbz	x27, 0x28bcc
0000000000028bb4	ldr	x8, [x27]
0000000000028bb8	ldr	x8, [x8, #0x8]
0000000000028bbc	mov	x0, x27
0000000000028bc0	blr	x8
0000000000028bc4	b	0x28bcc
0000000000028bc8	mov	x19, x0
0000000000028bcc	ldr	x0, [sp, #0x30]
0000000000028bd0	cbz	x0, 0x28bdc
0000000000028bd4	str	x0, [sp, #0x38]
0000000000028bd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000028bdc	add	x0, sp, #0x58
0000000000028be0	bl	__ZN9MolDBLockD1Ev
0000000000028be4	mov	x0, x19
0000000000028be8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::GetMol_Impl(int, CdxMol&, ccErr**, bool) const`

- **符号原名**：`__ZNK9MolDB_Mst11GetMol_ImplEiR6CdxMolPP5ccErrb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：162 行

```asm
00000000000271cc	sub	sp, sp, #0x80
00000000000271d0	stp	x26, x25, [sp, #0x30]
00000000000271d4	stp	x24, x23, [sp, #0x40]
00000000000271d8	stp	x22, x21, [sp, #0x50]
00000000000271dc	stp	x20, x19, [sp, #0x60]
00000000000271e0	stp	x29, x30, [sp, #0x70]
00000000000271e4	add	x29, sp, #0x70
00000000000271e8	mov	x23, x4
00000000000271ec	mov	x19, x3
00000000000271f0	mov	x20, x2
00000000000271f4	mov	x21, x1
00000000000271f8	mov	x22, x0
00000000000271fc	mov	x0, x2
0000000000027200	bl	__ZN6CdxMol5EmptyEv
0000000000027204	add	w8, w21, #0x1
0000000000027208	cmp	w8, #0x2
000000000002720c	b.hs	0x27218
0000000000027210	mov	w19, #0x1
0000000000027214	b	0x27294
0000000000027218	add	x0, sp, #0x18
000000000002721c	mov	x1, #0x0
0000000000027220	bl	__ZN6ccErr2C1EP5ccErr
0000000000027224	ldr	x0, [x22, #0x70]
0000000000027228	mov	x1, x21
000000000002722c	mov	w2, #0x1
0000000000027230	bl	__ZNK7Keyfile6GetKeyEib
0000000000027234	mov	x2, x0
0000000000027238	cbz	x0, 0x27288
000000000002723c	ldr	w8, [x2, #0xc]
0000000000027240	cbz	w8, 0x27288
0000000000027244	ldr	x8, [sp, #0x28]
0000000000027248	cbz	x8, 0x2725c
000000000002724c	add	x1, sp, #0x18
0000000000027250	mov	x0, x19
0000000000027254	bl	__Z6SetFREPP5ccErrR6ccErr2
0000000000027258	b	0x27280
000000000002725c	tbnz	w23, #0x0, 0x27268
0000000000027260	ldrsh	w8, [x2, #0x12]
0000000000027264	tbnz	w8, #0x1f, 0x27288
0000000000027268	mov	x0, x22
000000000002726c	mov	x1, x21
0000000000027270	mov	x3, x20
0000000000027274	mov	x4, #0x0
0000000000027278	mov	x5, x19
000000000002727c	bl	__ZNK9MolDB_Mst16GetMolFromMolstgEiPK6MolKeyR6CdxMolPjPP5ccErr
0000000000027280	mov	x19, x0
0000000000027284	b	0x2728c
0000000000027288	mov	w19, #0x1
000000000002728c	add	x0, sp, #0x18
0000000000027290	bl	__ZN6ccErr2D1Ev
0000000000027294	mov	x0, x19
0000000000027298	ldp	x29, x30, [sp, #0x70]
000000000002729c	ldp	x20, x19, [sp, #0x60]
00000000000272a0	ldp	x22, x21, [sp, #0x50]
00000000000272a4	ldp	x24, x23, [sp, #0x40]
00000000000272a8	ldp	x26, x25, [sp, #0x30]
00000000000272ac	add	sp, sp, #0x80
00000000000272b0	ret
00000000000272b4	mov	x25, x1
00000000000272b8	cmp	w25, #0x4
00000000000272bc	b.ne	0x272ec
00000000000272c0	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000272c4	ldr	x24, [x0, #0x10]
00000000000272c8	str	xzr, [x0, #0x10]
00000000000272cc	ldr	x0, [sp, #0x28]
00000000000272d0	cbz	x0, 0x272e0
00000000000272d4	ldr	x8, [x0]
00000000000272d8	ldr	x8, [x8, #0x8]
00000000000272dc	blr	x8
00000000000272e0	str	x24, [sp, #0x28]
00000000000272e4	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000272e8	b	0x273c0
00000000000272ec	cmp	w25, #0x3
00000000000272f0	b.ne	0x27334
00000000000272f4	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000272f8	ldr	x8, [x0]
00000000000272fc	ldr	x8, [x8, #0x10]
0000000000027300	blr	x8
0000000000027304	mov	x1, x0
0000000000027308	mov	x0, sp
000000000002730c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000027310	add	x0, sp, #0x18
0000000000027314	mov	x1, sp
0000000000027318	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000002731c	ldrsb	w8, [sp, #0x17]
0000000000027320	tbz	w8, #0x1f, 0x2732c
0000000000027324	ldr	x0, [sp]
0000000000027328	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002732c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000027330	b	0x273c0
0000000000027334	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000027338	cmp	w25, #0x2
000000000002733c	b.ne	0x27390
0000000000027340	mov	x24, x0
0000000000027344	ldr	x8, [x0]
0000000000027348	ldr	x8, [x8, #0x10]
000000000002734c	blr	x8
0000000000027350	mov	x1, x0
0000000000027354	mov	x0, sp
0000000000027358	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002735c	ldr	x8, [x24]
0000000000027360	ldr	x8, [x8, #0x8]
0000000000027364	mov	x0, x24
0000000000027368	blr	x8
000000000002736c	add	x0, sp, #0x18
0000000000027370	mov	x1, sp
0000000000027374	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000027378	ldrsb	w8, [sp, #0x17]
000000000002737c	tbz	w8, #0x1f, 0x27388
0000000000027380	ldr	x0, [sp]
0000000000027384	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000027388	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002738c	b	0x273c0
0000000000027390	adrp	x1, 2286 ; 0x915000
0000000000027394	add	x1, x1, #0xa3d ; literal pool for: "Unknown error"
0000000000027398	mov	x0, sp
000000000002739c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000273a0	add	x0, sp, #0x18
00000000000273a4	mov	x1, sp
00000000000273a8	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000273ac	ldrsb	w8, [sp, #0x17]
00000000000273b0	tbz	w8, #0x1f, 0x273bc
00000000000273b4	ldr	x0, [sp]
00000000000273b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000273bc	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000273c0	mov	x2, #0x0
00000000000273c4	b	0x27244
00000000000273c8	mov	x19, x0
00000000000273cc	ldrsb	w8, [sp, #0x17]
00000000000273d0	tbz	w8, #0x1f, 0x273e4
00000000000273d4	ldr	x0, [sp]
00000000000273d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000273dc	b	0x273e4
00000000000273e0	mov	x19, x0
00000000000273e4	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000273e8	b	0x27444
00000000000273ec	mov	x19, x0
00000000000273f0	ldrsb	w8, [sp, #0x17]
00000000000273f4	tbz	w8, #0x1f, 0x27408
00000000000273f8	ldr	x0, [sp]
00000000000273fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000027400	b	0x27408
0000000000027404	mov	x19, x0
0000000000027408	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002740c	b	0x27444
0000000000027410	b	0x27440
0000000000027414	mov	x19, x0
0000000000027418	ldrsb	w8, [sp, #0x17]
000000000002741c	tbz	w8, #0x1f, 0x27430
0000000000027420	ldr	x0, [sp]
0000000000027424	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000027428	b	0x27430
000000000002742c	mov	x19, x0
0000000000027430	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000027434	b	0x27444
0000000000027438	bl	___clang_call_terminate
000000000002743c	b	0x27440
0000000000027440	mov	x19, x0
0000000000027444	add	x0, sp, #0x18
0000000000027448	bl	__ZN6ccErr2D1Ev
000000000002744c	mov	x0, x19
0000000000027450	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::CreateHashFile(bool (*)(int, int), int)`

- **符号原名**：`__ZN9MolDB_Mst14CreateHashFileEPFbiiEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：145 行

```asm
00000000000264b0	sub	sp, sp, #0x70
00000000000264b4	stp	x26, x25, [sp, #0x20]
00000000000264b8	stp	x24, x23, [sp, #0x30]
00000000000264bc	stp	x22, x21, [sp, #0x40]
00000000000264c0	stp	x20, x19, [sp, #0x50]
00000000000264c4	stp	x29, x30, [sp, #0x60]
00000000000264c8	add	x29, sp, #0x60
00000000000264cc	mov	x21, x2
00000000000264d0	mov	x19, x1
00000000000264d4	mov	x20, x0
00000000000264d8	ldr	x8, [x0]
00000000000264dc	ldr	x9, [x8, #0x60]
00000000000264e0	add	x8, sp, #0x8
00000000000264e4	blr	x9
00000000000264e8	cbnz	w21, 0x2650c
00000000000264ec	ldr	x8, [x20]
00000000000264f0	ldr	x8, [x8, #0x90]
00000000000264f4	mov	x0, x20
00000000000264f8	blr	x8
00000000000264fc	mov	w8, #0x86a0
0000000000026500	movk	w8, #0x1, lsl #16
0000000000026504	cmp	w0, w8
0000000000026508	csel	w21, w0, w8, gt
000000000002650c	sxtw	x0, w21
0000000000026510	bl	__ZN7Hshfile15CalcOptimumSizeEl
0000000000026514	mov	x22, x0
0000000000026518	ldr	x21, [x20, #0x98]
000000000002651c	add	x1, sp, #0x8
0000000000026520	mov	w0, #0x40
0000000000026524	bl	__ZN9MolDBFile6ExistsE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000026528	cbz	w0, 0x26538
000000000002652c	mov	x0, x21
0000000000026530	mov	w1, #0x20
0000000000026534	bl	__ZN9MolDBFile6DeleteEPP5ccErr
0000000000026538	ldr	x8, [x20]
000000000002653c	ldr	x8, [x8, #0x70]
0000000000026540	mov	x0, x20
0000000000026544	blr	x8
0000000000026548	mov	x2, x0
000000000002654c	add	x1, sp, #0x8
0000000000026550	mov	x0, x21
0000000000026554	bl	__ZN7Hshfile13CreateKeyfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt
0000000000026558	mov	x0, x21
000000000002655c	mov	x1, x22
0000000000026560	bl	__ZN7Hshfile14SetInitialSizeEi
0000000000026564	ldr	x8, [x20]
0000000000026568	ldr	x8, [x8, #0x90]
000000000002656c	mov	x0, x20
0000000000026570	blr	x8
0000000000026574	mov	x23, x0
0000000000026578	cmp	w0, #0x1
000000000002657c	b.lt	0x26650
0000000000026580	mov	w22, #0x0
0000000000026584	mov	x26, #0x0
0000000000026588	mov	w25, #0x1
000000000002658c	mov	x0, x20
0000000000026590	mov	x1, x25
0000000000026594	mov	w2, #0x10
0000000000026598	mov	w3, #0x0
000000000002659c	bl	__ZNK5MolDB6GetMolEiPP5ccErrb
00000000000265a0	mov	x24, x0
00000000000265a4	cbz	x26, 0x265b8
00000000000265a8	ldr	x8, [x26]
00000000000265ac	ldr	x8, [x8, #0x8]
00000000000265b0	mov	x0, x26
00000000000265b4	blr	x8
00000000000265b8	cbz	x24, 0x26620
00000000000265bc	ldr	x8, [x20]
00000000000265c0	ldr	x8, [x8, #0x70]
00000000000265c4	mov	x0, x20
00000000000265c8	blr	x8
00000000000265cc	mov	x1, x0
00000000000265d0	mov	x0, x24
00000000000265d4	mov	x2, #0x0
00000000000265d8	mov	x3, #0x0
00000000000265dc	mov	x4, #0x0
00000000000265e0	bl	__Z11ccNormalizeR20ccMoleculeOrReactiontPP5ccErrPNSt3__16vectorI21ccNormalizationOutputNS4_9allocatorIS6_EEEEPNS5_I19ccNormalizationRuleNS7_ISB_EEEE
00000000000265e4	mov	x0, x21
00000000000265e8	mov	x1, x25
00000000000265ec	mov	x2, x24
00000000000265f0	mov	x3, #0x0
00000000000265f4	bl	__ZN7Hshfile3PutEjRK20ccMoleculeOrReactionPK8ccScreen
00000000000265f8	cbz	x19, 0x2660c
00000000000265fc	mov	x0, x25
0000000000026600	mov	x1, x23
0000000000026604	blr	x19
0000000000026608	tbz	w0, #0x0, 0x2663c
000000000002660c	cmp	w25, w23
0000000000026610	cset	w22, ge
0000000000026614	cmp	w23, w25
0000000000026618	b.ne	0x26630
000000000002661c	b	0x2663c
0000000000026620	cmp	w25, w23
0000000000026624	cset	w22, ge
0000000000026628	cmp	w23, w25
000000000002662c	b.eq	0x26654
0000000000026630	add	w25, w25, #0x1
0000000000026634	mov	x26, x24
0000000000026638	b	0x2658c
000000000002663c	ldr	x8, [x24]
0000000000026640	ldr	x8, [x8, #0x8]
0000000000026644	mov	x0, x24
0000000000026648	blr	x8
000000000002664c	tbz	w22, #0x0, 0x26664
0000000000026650	mov	w22, #0x1
0000000000026654	mov	x0, x21
0000000000026658	mov	w1, #0x0
000000000002665c	bl	__ZN9MolDBFile12ChangeAccessENS_8OpenModeE
0000000000026660	b	0x26674
0000000000026664	mov	x0, x21
0000000000026668	mov	w1, #0x20
000000000002666c	bl	__ZN9MolDBFile6DeleteEPP5ccErr
0000000000026670	mov	w22, #0x0
0000000000026674	ldrsb	w8, [sp, #0x1f]
0000000000026678	tbz	w8, #0x1f, 0x26684
000000000002667c	ldr	x0, [sp, #0x8]
0000000000026680	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026684	mov	x0, x22
0000000000026688	ldp	x29, x30, [sp, #0x60]
000000000002668c	ldp	x20, x19, [sp, #0x50]
0000000000026690	ldp	x22, x21, [sp, #0x40]
0000000000026694	ldp	x24, x23, [sp, #0x30]
0000000000026698	ldp	x26, x25, [sp, #0x20]
000000000002669c	add	sp, sp, #0x70
00000000000266a0	ret
00000000000266a4	b	0x266ac
00000000000266a8	b	0x266ac
00000000000266ac	mov	x19, x0
00000000000266b0	b	0x266dc
00000000000266b4	mov	x19, x0
00000000000266b8	mov	x24, x26
00000000000266bc	cbnz	x26, 0x266cc
00000000000266c0	b	0x266dc
00000000000266c4	b	0x266c8
00000000000266c8	mov	x19, x0
00000000000266cc	ldr	x8, [x24]
00000000000266d0	ldr	x8, [x8, #0x8]
00000000000266d4	mov	x0, x24
00000000000266d8	blr	x8
00000000000266dc	ldrsb	w8, [sp, #0x1f]
00000000000266e0	tbz	w8, #0x1f, 0x266ec
00000000000266e4	ldr	x0, [sp, #0x8]
00000000000266e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000266ec	mov	x0, x19
00000000000266f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::ChangeMstVersion(unsigned short, unsigned short, ccErr**)`

- **符号原名**：`__ZN9MolDB_Mst16ChangeMstVersionEttPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：144 行

```asm
000000000002c460	sub	sp, sp, #0x70
000000000002c464	stp	x24, x23, [sp, #0x30]
000000000002c468	stp	x22, x21, [sp, #0x40]
000000000002c46c	stp	x20, x19, [sp, #0x50]
000000000002c470	stp	x29, x30, [sp, #0x60]
000000000002c474	add	x29, sp, #0x60
000000000002c478	mov	x20, x3
000000000002c47c	strh	w1, [sp, #0x2e]
000000000002c480	strh	w2, [sp, #0x2c]
000000000002c484	adrp	x8, 2491 ; 0x9e7000
000000000002c488	add	x8, x8, #0xe84
000000000002c48c	ldrh	w8, [x8]
000000000002c490	adrp	x9, 2491 ; 0x9e7000
000000000002c494	add	x9, x9, #0xe82
000000000002c498	ldrh	w9, [x9]
000000000002c49c	cmp	w8, w1
000000000002c4a0	ccmp	w9, w1, #0x0, ls
000000000002c4a4	b.hs	0x2c4ec
000000000002c4a8	mov	x21, x1
000000000002c4ac	mov	w0, #0x60
000000000002c4b0	bl	0x889298 ; symbol stub for: __Znwm
000000000002c4b4	mov	x19, x0
000000000002c4b8	mov	w8, w21
000000000002c4bc	str	x8, [sp]
000000000002c4c0	adrp	x1, 2281 ; 0x915000
000000000002c4c4	add	x1, x1, #0xd42 ; literal pool for: "Major version %d is nonsensical"
000000000002c4c8	bl	__ZN5ccErrC1EPKcz
000000000002c4cc	mov	x0, x20
000000000002c4d0	mov	x1, x19
000000000002c4d4	ldp	x29, x30, [sp, #0x60]
000000000002c4d8	ldp	x20, x19, [sp, #0x50]
000000000002c4dc	ldp	x22, x21, [sp, #0x40]
000000000002c4e0	ldp	x24, x23, [sp, #0x30]
000000000002c4e4	add	sp, sp, #0x70
000000000002c4e8	b	__Z6SetFREPP5ccErrS0_
000000000002c4ec	cmp	w2, #0x64
000000000002c4f0	b.hs	0x2c528
000000000002c4f4	mov	x19, x0
000000000002c4f8	str	xzr, [sp, #0x8]
000000000002c4fc	add	x0, sp, #0x10
000000000002c500	add	x2, sp, #0x8
000000000002c504	mov	x1, x19
000000000002c508	mov	w3, #0x1
000000000002c50c	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
000000000002c510	ldr	x1, [sp, #0x8]
000000000002c514	cbz	x1, 0x2c55c
000000000002c518	mov	x0, x20
000000000002c51c	bl	__Z6SetFREPP5ccErrS0_
000000000002c520	mov	x19, x0
000000000002c524	b	0x2c634
000000000002c528	adrp	x1, 2281 ; 0x915000
000000000002c52c	add	x1, x1, #0xd62 ; literal pool for: "Minor versions run 0..99"
000000000002c530	add	x0, sp, #0x10
000000000002c534	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002c538	add	x1, sp, #0x10
000000000002c53c	mov	x0, x20
000000000002c540	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000002c544	mov	x19, x0
000000000002c548	ldrsb	w8, [sp, #0x27]
000000000002c54c	tbz	w8, #0x1f, 0x2c63c
000000000002c550	ldr	x0, [sp, #0x10]
000000000002c554	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002c558	b	0x2c63c
000000000002c55c	ldr	x8, [x19]
000000000002c560	ldr	x8, [x8, #0x70]
000000000002c564	mov	x0, x19
000000000002c568	blr	x8
000000000002c56c	mov	x20, x0
000000000002c570	ldr	x21, [x19, #0x68]
000000000002c574	mov	x0, x21
000000000002c578	mov	w1, #0x2
000000000002c57c	bl	__ZNK9MolDBFile4SeekEx
000000000002c580	add	x1, sp, #0x2e
000000000002c584	mov	x0, x21
000000000002c588	mov	w2, #0x2
000000000002c58c	mov	w3, #0x1
000000000002c590	bl	__ZN9MolDBFile8mstWriteEPKvxb
000000000002c594	ldrh	w8, [sp, #0x2e]
000000000002c598	cmp	w8, #0x10
000000000002c59c	b.lo	0x2c5b4
000000000002c5a0	add	x1, sp, #0x2c
000000000002c5a4	mov	x0, x21
000000000002c5a8	mov	w2, #0x2
000000000002c5ac	mov	w3, #0x1
000000000002c5b0	bl	__ZN9MolDBFile8mstWriteEPKvxb
000000000002c5b4	mov	w22, #0x0
000000000002c5b8	cmp	w20, #0x2a
000000000002c5bc	mov	w8, #0x5
000000000002c5c0	mov	w9, #0x3
000000000002c5c4	csel	x20, x9, x8, lo
000000000002c5c8	mov	w24, #0x3e
000000000002c5cc	mov	w23, #0x1
000000000002c5d0	tbnz	w24, #0x0, 0x2c5e4
000000000002c5d4	mov	x8, x24
000000000002c5d8	lsr	w24, w24, #1
000000000002c5dc	add	w22, w22, #0x1
000000000002c5e0	tbz	w8, #0x1, 0x2c5d4
000000000002c5e4	lsl	w1, w23, w22
000000000002c5e8	mov	x0, x19
000000000002c5ec	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
000000000002c5f0	mov	x21, x0
000000000002c5f4	bl	__ZNK9MolDBFile6IsOpenEv
000000000002c5f8	tbz	w0, #0x0, 0x2c61c
000000000002c5fc	mov	x0, x21
000000000002c600	mov	x1, x20
000000000002c604	bl	__ZNK9MolDBFile4SeekEx
000000000002c608	add	x1, sp, #0x2e
000000000002c60c	mov	x0, x21
000000000002c610	mov	w2, #0x2
000000000002c614	mov	w3, #0x1
000000000002c618	bl	__ZN9MolDBFile8mstWriteEPKvxb
000000000002c61c	lsr	w8, w24, #1
000000000002c620	add	w22, w22, #0x1
000000000002c624	cmp	w24, #0x1
000000000002c628	mov	x24, x8
000000000002c62c	b.hi	0x2c5d0
000000000002c630	mov	w19, #0x1
000000000002c634	add	x0, sp, #0x10
000000000002c638	bl	__ZN9MolDBLockD1Ev
000000000002c63c	mov	x0, x19
000000000002c640	ldp	x29, x30, [sp, #0x60]
000000000002c644	ldp	x20, x19, [sp, #0x50]
000000000002c648	ldp	x22, x21, [sp, #0x40]
000000000002c64c	ldp	x24, x23, [sp, #0x30]
000000000002c650	add	sp, sp, #0x70
000000000002c654	ret
000000000002c658	b	0x2c68c
000000000002c65c	b	0x2c68c
000000000002c660	b	0x2c68c
000000000002c664	mov	x19, x0
000000000002c668	ldrsb	w8, [sp, #0x27]
000000000002c66c	tbz	w8, #0x1f, 0x2c698
000000000002c670	ldr	x0, [sp, #0x10]
000000000002c674	b	0x2c684
000000000002c678	mov	x1, x19
000000000002c67c	mov	x19, x0
000000000002c680	mov	x0, x1
000000000002c684	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002c688	b	0x2c698
000000000002c68c	mov	x19, x0
000000000002c690	add	x0, sp, #0x10
000000000002c694	bl	__ZN9MolDBLockD1Ev
000000000002c698	mov	x0, x19
000000000002c69c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::IsNewID_Impl(int, ccErr**) const`

- **符号原名**：`__ZNK9MolDB_Mst12IsNewID_ImplEiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
0000000000026fa8	sub	sp, sp, #0x60
0000000000026fac	stp	x22, x21, [sp, #0x30]
0000000000026fb0	stp	x20, x19, [sp, #0x40]
0000000000026fb4	stp	x29, x30, [sp, #0x50]
0000000000026fb8	add	x29, sp, #0x50
0000000000026fbc	mov	x19, x2
0000000000026fc0	mov	x20, x1
0000000000026fc4	mov	x21, x0
0000000000026fc8	add	x0, sp, #0x18
0000000000026fcc	mov	x1, #0x0
0000000000026fd0	bl	__ZN6ccErr2C1EP5ccErr
0000000000026fd4	ldr	x0, [x21, #0x70]
0000000000026fd8	mov	x1, x20
0000000000026fdc	mov	w2, #0x1
0000000000026fe0	bl	__ZNK7Keyfile6GetKeyEib
0000000000026fe4	cbz	x0, 0x27004
0000000000026fe8	ldr	x8, [sp, #0x28]
0000000000026fec	cbz	x8, 0x2700c
0000000000026ff0	add	x1, sp, #0x18
0000000000026ff4	mov	x0, x19
0000000000026ff8	bl	__Z6SetFREPP5ccErrR6ccErr2
0000000000026ffc	mov	x19, x0
0000000000027000	b	0x27010
0000000000027004	mov	w19, #0x1
0000000000027008	b	0x27010
000000000002700c	mov	w19, #0x0
0000000000027010	add	x0, sp, #0x18
0000000000027014	bl	__ZN6ccErr2D1Ev
0000000000027018	mov	x0, x19
000000000002701c	ldp	x29, x30, [sp, #0x50]
0000000000027020	ldp	x20, x19, [sp, #0x40]
0000000000027024	ldp	x22, x21, [sp, #0x30]
0000000000027028	add	sp, sp, #0x60
000000000002702c	ret
0000000000027030	mov	x21, x1
0000000000027034	cmp	w21, #0x4
0000000000027038	b.ne	0x27068
000000000002703c	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000027040	ldr	x20, [x0, #0x10]
0000000000027044	str	xzr, [x0, #0x10]
0000000000027048	ldr	x0, [sp, #0x28]
000000000002704c	cbz	x0, 0x2705c
0000000000027050	ldr	x8, [x0]
0000000000027054	ldr	x8, [x8, #0x8]
0000000000027058	blr	x8
000000000002705c	str	x20, [sp, #0x28]
0000000000027060	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000027064	b	0x26fe8
0000000000027068	cmp	w21, #0x3
000000000002706c	b.ne	0x270b0
0000000000027070	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000027074	ldr	x8, [x0]
0000000000027078	ldr	x8, [x8, #0x10]
000000000002707c	blr	x8
0000000000027080	mov	x1, x0
0000000000027084	mov	x0, sp
0000000000027088	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002708c	add	x0, sp, #0x18
0000000000027090	mov	x1, sp
0000000000027094	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000027098	ldrsb	w8, [sp, #0x17]
000000000002709c	tbz	w8, #0x1f, 0x270a8
00000000000270a0	ldr	x0, [sp]
00000000000270a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000270a8	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000270ac	b	0x26fe8
00000000000270b0	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000270b4	cmp	w21, #0x2
00000000000270b8	b.ne	0x2710c
00000000000270bc	mov	x20, x0
00000000000270c0	ldr	x8, [x0]
00000000000270c4	ldr	x8, [x8, #0x10]
00000000000270c8	blr	x8
00000000000270cc	mov	x1, x0
00000000000270d0	mov	x0, sp
00000000000270d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000270d8	ldr	x8, [x20]
00000000000270dc	ldr	x8, [x8, #0x8]
00000000000270e0	mov	x0, x20
00000000000270e4	blr	x8
00000000000270e8	add	x0, sp, #0x18
00000000000270ec	mov	x1, sp
00000000000270f0	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000270f4	ldrsb	w8, [sp, #0x17]
00000000000270f8	tbz	w8, #0x1f, 0x27104
00000000000270fc	ldr	x0, [sp]
0000000000027100	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000027104	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000027108	b	0x26fe8
000000000002710c	adrp	x1, 2286 ; 0x915000
0000000000027110	add	x1, x1, #0xa3d ; literal pool for: "Unknown error"
0000000000027114	mov	x0, sp
0000000000027118	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002711c	add	x0, sp, #0x18
0000000000027120	mov	x1, sp
0000000000027124	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000027128	ldrsb	w8, [sp, #0x17]
000000000002712c	tbz	w8, #0x1f, 0x27138
0000000000027130	ldr	x0, [sp]
0000000000027134	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000027138	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000002713c	b	0x26fe8
0000000000027140	mov	x19, x0
0000000000027144	ldrsb	w8, [sp, #0x17]
0000000000027148	tbz	w8, #0x1f, 0x27174
000000000002714c	ldr	x0, [sp]
0000000000027150	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000027154	b	0x27174
0000000000027158	mov	x19, x0
000000000002715c	ldrsb	w8, [sp, #0x17]
0000000000027160	tbz	w8, #0x1f, 0x27180
0000000000027164	ldr	x0, [sp]
0000000000027168	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002716c	b	0x27180
0000000000027170	mov	x19, x0
0000000000027174	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000027178	b	0x271bc
000000000002717c	mov	x19, x0
0000000000027180	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000027184	b	0x271bc
0000000000027188	b	0x271b8
000000000002718c	mov	x19, x0
0000000000027190	ldrsb	w8, [sp, #0x17]
0000000000027194	tbz	w8, #0x1f, 0x271a8
0000000000027198	ldr	x0, [sp]
000000000002719c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000271a0	b	0x271a8
00000000000271a4	mov	x19, x0
00000000000271a8	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000271ac	b	0x271bc
00000000000271b0	bl	___clang_call_terminate
00000000000271b4	b	0x271b8
00000000000271b8	mov	x19, x0
00000000000271bc	add	x0, sp, #0x18
00000000000271c0	bl	__ZN6ccErr2D1Ev
00000000000271c4	mov	x0, x19
00000000000271c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::TransferKeysAndMst(int, MolDB_Mst&) const`

- **符号原名**：`__ZNK9MolDB_Mst18TransferKeysAndMstEiRS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：133 行

```asm
0000000000028bec	sub	sp, sp, #0x130
0000000000028bf0	stp	x28, x27, [sp, #0xd0]
0000000000028bf4	stp	x26, x25, [sp, #0xe0]
0000000000028bf8	stp	x24, x23, [sp, #0xf0]
0000000000028bfc	stp	x22, x21, [sp, #0x100]
0000000000028c00	stp	x20, x19, [sp, #0x110]
0000000000028c04	stp	x29, x30, [sp, #0x120]
0000000000028c08	add	x29, sp, #0x120
0000000000028c0c	mov	x22, x2
0000000000028c10	mov	x21, x1
0000000000028c14	mov	x24, x0
0000000000028c18	adrp	x8, 2428 ; 0x9a4000
0000000000028c1c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000028c20	ldr	x8, [x8]
0000000000028c24	stur	x8, [x29, #-0x60]
0000000000028c28	ldp	x20, x8, [x0, #0x68]
0000000000028c2c	ldr	x0, [x2, #0x68]
0000000000028c30	stp	x0, x8, [sp, #0x8]
0000000000028c34	bl	__ZNK9MolDBFile9SeekToEndEv
0000000000028c38	mov	x25, x0
0000000000028c3c	mov	w28, #0x0
0000000000028c40	mov	w19, #0x3e
0000000000028c44	mov	w23, #0x1
0000000000028c48	tbnz	w19, #0x0, 0x28c5c
0000000000028c4c	mov	x8, x19
0000000000028c50	lsr	w19, w19, #1
0000000000028c54	add	w28, w28, #0x1
0000000000028c58	tbz	w8, #0x1, 0x28c4c
0000000000028c5c	lsl	w26, w23, w28
0000000000028c60	mov	x0, x24
0000000000028c64	mov	x1, x26
0000000000028c68	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
0000000000028c6c	mov	x27, x0
0000000000028c70	bl	__ZNK7Keyfile14IsRelevantFileEv
0000000000028c74	cbz	w0, 0x28cc8
0000000000028c78	mov	x0, x22
0000000000028c7c	mov	x1, x26
0000000000028c80	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
0000000000028c84	mov	x26, x0
0000000000028c88	bl	__ZNK9MolDBFile6IsOpenEv
0000000000028c8c	tbz	w0, #0x0, 0x28d90
0000000000028c90	mov	x0, x27
0000000000028c94	mov	x1, x21
0000000000028c98	mov	w2, #0x1
0000000000028c9c	bl	__ZNK7Keyfile6GetKeyEib
0000000000028ca0	mov	x1, x0
0000000000028ca4	add	x0, sp, #0x18
0000000000028ca8	bl	__ZN6MolKeyC1ERKS_
0000000000028cac	str	x25, [sp, #0x18]
0000000000028cb0	add	x2, sp, #0x18
0000000000028cb4	mov	x0, x26
0000000000028cb8	mov	x1, x21
0000000000028cbc	bl	__ZN7Keyfile6PutKeyEiR6MolKey
0000000000028cc0	add	x0, sp, #0x18
0000000000028cc4	bl	__ZN6MolKeyD1Ev
0000000000028cc8	lsr	w8, w19, #1
0000000000028ccc	add	w28, w28, #0x1
0000000000028cd0	cmp	w19, #0x1
0000000000028cd4	mov	x19, x8
0000000000028cd8	b.hi	0x28c48
0000000000028cdc	ldr	x0, [sp, #0x10]
0000000000028ce0	mov	x1, x21
0000000000028ce4	mov	w2, #0x1
0000000000028ce8	bl	__ZNK7Keyfile6GetKeyEib
0000000000028cec	mov	x21, x0
0000000000028cf0	ldr	x1, [x0]
0000000000028cf4	mov	x0, x20
0000000000028cf8	bl	__ZNK9MolDBFile4SeekEx
0000000000028cfc	ldrsw	x21, [x21, #0xc]
0000000000028d00	add	x0, sp, #0x18
0000000000028d04	mov	x1, x21
0000000000028d08	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEEC2Em
0000000000028d0c	ldp	x8, x9, [sp, #0x18]
0000000000028d10	cmp	x8, x9
0000000000028d14	csel	x1, xzr, x8, eq
0000000000028d18	mov	x0, x20
0000000000028d1c	mov	x2, x21
0000000000028d20	mov	w3, #0x20
0000000000028d24	mov	x4, #0x0
0000000000028d28	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
0000000000028d2c	ldp	x8, x9, [sp, #0x18]
0000000000028d30	cmp	x8, x9
0000000000028d34	csel	x1, xzr, x8, eq
0000000000028d38	ldr	x0, [sp, #0x8]
0000000000028d3c	mov	x2, x21
0000000000028d40	mov	w3, #0x1
0000000000028d44	bl	__ZN9MolDBFile8mstWriteEPKvxb
0000000000028d48	ldr	x0, [sp, #0x18]
0000000000028d4c	cbz	x0, 0x28d58
0000000000028d50	str	x0, [sp, #0x20]
0000000000028d54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000028d58	ldur	x8, [x29, #-0x60]
0000000000028d5c	adrp	x9, 2428 ; 0x9a4000
0000000000028d60	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000028d64	ldr	x9, [x9]
0000000000028d68	cmp	x9, x8
0000000000028d6c	b.ne	0x28dc0
0000000000028d70	ldp	x29, x30, [sp, #0x120]
0000000000028d74	ldp	x20, x19, [sp, #0x110]
0000000000028d78	ldp	x22, x21, [sp, #0x100]
0000000000028d7c	ldp	x24, x23, [sp, #0xf0]
0000000000028d80	ldp	x26, x25, [sp, #0xe0]
0000000000028d84	ldp	x28, x27, [sp, #0xd0]
0000000000028d88	add	sp, sp, #0x130
0000000000028d8c	ret
0000000000028d90	mov	w0, #0x10
0000000000028d94	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000028d98	mov	x20, x0
0000000000028d9c	adrp	x1, 2285 ; 0x915000
0000000000028da0	add	x1, x1, #0xdf6 ; literal pool for: "TOK: file closed"
0000000000028da4	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000028da8	adrp	x1, 2428 ; 0x9a4000
0000000000028dac	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000028db0	adrp	x2, 2428 ; 0x9a4000
0000000000028db4	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000028db8	mov	x0, x20
0000000000028dbc	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000028dc0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000028dc4	mov	x19, x0
0000000000028dc8	ldr	x0, [sp, #0x18]
0000000000028dcc	cbz	x0, 0x28df8
0000000000028dd0	str	x0, [sp, #0x20]
0000000000028dd4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000028dd8	b	0x28df8
0000000000028ddc	mov	x19, x0
0000000000028de0	mov	x0, x20
0000000000028de4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000028de8	b	0x28df8
0000000000028dec	mov	x19, x0
0000000000028df0	add	x0, sp, #0x18
0000000000028df4	bl	__ZN6MolKeyD1Ev
0000000000028df8	mov	x0, x19
0000000000028dfc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::CreateMstDb(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, unsigned int)`

- **符号原名**：`__ZN9MolDB_Mst11CreateMstDbERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
0000000000025e18	sub	sp, sp, #0x90
0000000000025e1c	stp	x24, x23, [sp, #0x50]
0000000000025e20	stp	x22, x21, [sp, #0x60]
0000000000025e24	stp	x20, x19, [sp, #0x70]
0000000000025e28	stp	x29, x30, [sp, #0x80]
0000000000025e2c	add	x29, sp, #0x80
0000000000025e30	mov	x21, x3
0000000000025e34	mov	x19, x1
0000000000025e38	mov	x20, x0
0000000000025e3c	adrp	x8, 2498 ; 0x9e7000
0000000000025e40	add	x8, x8, #0xe86
0000000000025e44	ldrh	w8, [x8]
0000000000025e48	cmp	w2, #0x0
0000000000025e4c	csel	w22, w8, w2, eq
0000000000025e50	mov	x0, x1
0000000000025e54	mov	w1, #0x20
0000000000025e58	bl	__ZN9MolDB_Mst11DeleteFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr
0000000000025e5c	orr	w8, w21, #0x2
0000000000025e60	mov	w9, #0x6e
0000000000025e64	cmp	w21, #0x0
0000000000025e68	csel	w23, w9, w8, eq
0000000000025e6c	and	w21, w22, #0xffff
0000000000025e70	mov	x0, sp
0000000000025e74	mov	w1, #0x2
0000000000025e78	mov	x2, x21
0000000000025e7c	mov	w3, #0x0
0000000000025e80	mov	w4, #-0x1
0000000000025e84	mov	w5, #0x0
0000000000025e88	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
0000000000025e8c	ldr	x0, [x20, #0x68]
0000000000025e90	ldr	x8, [x0]
0000000000025e94	ldr	x8, [x8, #0x28]
0000000000025e98	mov	x1, x19
0000000000025e9c	mov	x2, x21
0000000000025ea0	blr	x8
0000000000025ea4	ldr	x0, [x20, #0x70]
0000000000025ea8	ldr	x8, [x0]
0000000000025eac	ldr	x8, [x8, #0x60]
0000000000025eb0	mov	x1, x19
0000000000025eb4	mov	x2, x21
0000000000025eb8	mov	x3, #0x0
0000000000025ebc	blr	x8
0000000000025ec0	ldr	x8, [x20, #0x70]
0000000000025ec4	ldr	x1, [x8, #0x120]
0000000000025ec8	mov	x0, sp
0000000000025ecc	bl	__ZN16ScreenParametersaSERKS_
0000000000025ed0	adrp	x8, 2512 ; 0x9f5000
0000000000025ed4	add	x8, x8, #0xcf8
0000000000025ed8	ldr	w8, [x8]
0000000000025edc	mov	w9, #-0x2d
0000000000025ee0	and	w9, w23, w9
0000000000025ee4	tst	w8, #0x4
0000000000025ee8	csel	w9, w23, w9, eq
0000000000025eec	and	w10, w9, #0xffffffbf
0000000000025ef0	tst	w8, #0x2
0000000000025ef4	csel	w21, w9, w10, eq
0000000000025ef8	ldr	x8, [x20]
0000000000025efc	ldr	x8, [x8, #0x70]
0000000000025f00	mov	x0, x20
0000000000025f04	blr	x8
0000000000025f08	cmp	w0, #0x2b
0000000000025f0c	b.lo	0x25fc0
0000000000025f10	tbz	w21, #0x2, 0x25f30
0000000000025f14	ldr	x0, [x20, #0x80]
0000000000025f18	ldr	x8, [x0]
0000000000025f1c	ldr	x8, [x8, #0x60]
0000000000025f20	and	w2, w22, #0xffff
0000000000025f24	mov	x1, x19
0000000000025f28	mov	x3, #0x0
0000000000025f2c	blr	x8
0000000000025f30	tbz	w21, #0x4, 0x25f50
0000000000025f34	ldr	x0, [x20, #0x78]
0000000000025f38	ldr	x8, [x0]
0000000000025f3c	ldr	x8, [x8, #0x60]
0000000000025f40	and	w2, w22, #0xffff
0000000000025f44	mov	x1, x19
0000000000025f48	mov	x3, #0x0
0000000000025f4c	blr	x8
0000000000025f50	ldr	x8, [x20]
0000000000025f54	ldr	x8, [x8, #0x70]
0000000000025f58	mov	x0, x20
0000000000025f5c	blr	x8
0000000000025f60	cmp	w0, #0x41
0000000000025f64	b.lo	0x25f88
0000000000025f68	tbz	w21, #0x3, 0x25f88
0000000000025f6c	ldr	x0, [x20, #0x88]
0000000000025f70	ldr	x8, [x0]
0000000000025f74	ldr	x8, [x8, #0x60]
0000000000025f78	and	w2, w22, #0xffff
0000000000025f7c	mov	x1, x19
0000000000025f80	mov	x3, #0x0
0000000000025f84	blr	x8
0000000000025f88	ldr	x8, [x20]
0000000000025f8c	ldr	x8, [x8, #0x70]
0000000000025f90	mov	x0, x20
0000000000025f94	blr	x8
0000000000025f98	cmp	w0, #0x41
0000000000025f9c	b.lo	0x25fc0
0000000000025fa0	tbz	w21, #0x5, 0x25fc0
0000000000025fa4	ldr	x0, [x20, #0x90]
0000000000025fa8	ldr	x8, [x0]
0000000000025fac	ldr	x8, [x8, #0x60]
0000000000025fb0	and	w2, w22, #0xffff
0000000000025fb4	mov	x1, x19
0000000000025fb8	mov	x3, #0x0
0000000000025fbc	blr	x8
0000000000025fc0	ldr	x0, [x20, #0x98]
0000000000025fc4	tbz	w21, #0x6, 0x25fe0
0000000000025fc8	and	w2, w22, #0xffff
0000000000025fcc	cmp	w2, #0x48
0000000000025fd0	b.lo	0x25fe0
0000000000025fd4	mov	x1, x19
0000000000025fd8	bl	__ZN7Hshfile13CreateKeyfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt
0000000000025fdc	b	0x25ff0
0000000000025fe0	ldr	x8, [x0]
0000000000025fe4	ldr	x8, [x8, #0x18]
0000000000025fe8	and	w1, w22, #0xffff
0000000000025fec	blr	x8
0000000000025ff0	mov	x0, sp
0000000000025ff4	bl	__ZN16ScreenParametersD1Ev
0000000000025ff8	ldp	x29, x30, [sp, #0x80]
0000000000025ffc	ldp	x20, x19, [sp, #0x70]
0000000000026000	ldp	x22, x21, [sp, #0x60]
0000000000026004	ldp	x24, x23, [sp, #0x50]
0000000000026008	add	sp, sp, #0x90
000000000002600c	ret
0000000000026010	mov	x19, x0
0000000000026014	mov	x0, sp
0000000000026018	bl	__ZN16ScreenParametersD1Ev
000000000002601c	mov	x0, x19
0000000000026020	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::IsReadOnly(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9MolDB_Mst10IsReadOnlyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
000000000002c2f8	stp	x28, x27, [sp, #-0x60]!
000000000002c2fc	stp	x26, x25, [sp, #0x10]
000000000002c300	stp	x24, x23, [sp, #0x20]
000000000002c304	stp	x22, x21, [sp, #0x30]
000000000002c308	stp	x20, x19, [sp, #0x40]
000000000002c30c	stp	x29, x30, [sp, #0x50]
000000000002c310	add	x29, sp, #0x50
000000000002c314	mov	w9, #0x1430
000000000002c318	adrp	x16, 2424 ; 0x9a4000
000000000002c31c	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000002c320	blr	x16
000000000002c324	sub	sp, sp, #0x1, lsl #12
000000000002c328	sub	sp, sp, #0x430
000000000002c32c	mov	x19, x0
000000000002c330	mov	w22, #0x0
000000000002c334	adrp	x8, 2424 ; 0x9a4000
000000000002c338	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000002c33c	ldr	x8, [x8]
000000000002c340	stur	x8, [x29, #-0x58]
000000000002c344	mov	w8, #0x1009
000000000002c348	add	x9, sp, #0x18
000000000002c34c	add	x23, x9, x8
000000000002c350	add	x20, x9, #0x9
000000000002c354	mov	w25, #0x307f
000000000002c358	mov	w24, #0x1
000000000002c35c	adrp	x8, 2425 ; 0x9a5000
000000000002c360	add	x8, x8, #0xc00
000000000002c364	add	x26, x8, #0x10
000000000002c368	mov	x27, sp
000000000002c36c	tbnz	w25, #0x0, 0x2c380
000000000002c370	mov	x8, x25
000000000002c374	lsr	w25, w25, #1
000000000002c378	add	w22, w22, #0x1
000000000002c37c	tbz	w8, #0x1, 0x2c370
000000000002c380	str	x26, [sp, #0x18]
000000000002c384	lsl	w0, w24, w22
000000000002c388	strh	w24, [sp, #0x20]
000000000002c38c	strb	wzr, [x23]
000000000002c390	strb	wzr, [sp, #0xc21]
000000000002c394	strb	wzr, [sp, #0x821]
000000000002c398	strb	wzr, [sp, #0x421]
000000000002c39c	add	x2, sp, #0x18
000000000002c3a0	mov	x1, x19
000000000002c3a4	bl	__ZN9MolDBFile10LocateFileE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEER8Filename
000000000002c3a8	cbz	w0, 0x2c3e4
000000000002c3ac	mov	x0, sp
000000000002c3b0	mov	x1, x20
000000000002c3b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000002c3b8	ldrsb	w8, [sp, #0x17]
000000000002c3bc	ldr	x9, [sp]
000000000002c3c0	cmp	w8, #0x0
000000000002c3c4	csel	x0, x9, x27, lt
000000000002c3c8	bl	__Z14IsFileReadOnlyPKc
000000000002c3cc	mov	x21, x0
000000000002c3d0	ldrsb	w8, [sp, #0x17]
000000000002c3d4	tbz	w8, #0x1f, 0x2c3e0
000000000002c3d8	ldr	x0, [sp]
000000000002c3dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002c3e0	tbnz	w21, #0x0, 0x2c400
000000000002c3e4	lsr	w8, w25, #1
000000000002c3e8	add	w22, w22, #0x1
000000000002c3ec	cmp	w25, #0x1
000000000002c3f0	mov	x25, x8
000000000002c3f4	b.hi	0x2c36c
000000000002c3f8	mov	w0, #0x0
000000000002c3fc	b	0x2c404
000000000002c400	mov	w0, #0x1
000000000002c404	ldur	x8, [x29, #-0x58]
000000000002c408	adrp	x9, 2424 ; 0x9a4000
000000000002c40c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000002c410	ldr	x9, [x9]
000000000002c414	cmp	x9, x8
000000000002c418	b.ne	0x2c440
000000000002c41c	add	sp, sp, #0x1, lsl #12
000000000002c420	add	sp, sp, #0x430
000000000002c424	ldp	x29, x30, [sp, #0x50]
000000000002c428	ldp	x20, x19, [sp, #0x40]
000000000002c42c	ldp	x22, x21, [sp, #0x30]
000000000002c430	ldp	x24, x23, [sp, #0x20]
000000000002c434	ldp	x26, x25, [sp, #0x10]
000000000002c438	ldp	x28, x27, [sp], #0x60
000000000002c43c	ret
000000000002c440	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000002c444	mov	x19, x0
000000000002c448	ldrsb	w8, [sp, #0x17]
000000000002c44c	tbz	w8, #0x1f, 0x2c458
000000000002c450	ldr	x0, [sp]
000000000002c454	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002c458	mov	x0, x19
000000000002c45c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::DeleteMol_Impl(int, bool, bool)`

- **符号原名**：`__ZN9MolDB_Mst14DeleteMol_ImplEibb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
0000000000027c0c	sub	sp, sp, #0x80
0000000000027c10	stp	x28, x27, [sp, #0x20]
0000000000027c14	stp	x26, x25, [sp, #0x30]
0000000000027c18	stp	x24, x23, [sp, #0x40]
0000000000027c1c	stp	x22, x21, [sp, #0x50]
0000000000027c20	stp	x20, x19, [sp, #0x60]
0000000000027c24	stp	x29, x30, [sp, #0x70]
0000000000027c28	add	x29, sp, #0x70
0000000000027c2c	mov	x19, x3
0000000000027c30	mov	x20, x2
0000000000027c34	mov	x21, x1
0000000000027c38	mov	x22, x0
0000000000027c3c	mov	w24, #0x1
0000000000027c40	add	x0, sp, #0x8
0000000000027c44	mov	x1, x22
0000000000027c48	mov	w2, #0x20
0000000000027c4c	mov	w3, #0x1
0000000000027c50	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
0000000000027c54	mov	w25, #0x0
0000000000027c58	mov	w8, #-0x8000
0000000000027c5c	cmp	w19, #0x0
0000000000027c60	csel	w26, wzr, w8, ne
0000000000027c64	mov	w27, #0x3e
0000000000027c68	tbnz	w27, #0x0, 0x27c7c
0000000000027c6c	mov	x8, x27
0000000000027c70	lsr	w27, w27, #1
0000000000027c74	add	w25, w25, #0x1
0000000000027c78	tbz	w8, #0x1, 0x27c6c
0000000000027c7c	lsl	w1, w24, w25
0000000000027c80	mov	x0, x22
0000000000027c84	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
0000000000027c88	mov	x23, x0
0000000000027c8c	bl	__ZNK9MolDBFile6IsOpenEv
0000000000027c90	cbz	w0, 0x27d0c
0000000000027c94	mov	x0, x23
0000000000027c98	mov	x1, x21
0000000000027c9c	mov	w2, #0x1
0000000000027ca0	bl	__ZNK7Keyfile6GetKeyEib
0000000000027ca4	mov	x2, x0
0000000000027ca8	cbz	x0, 0x27ce0
0000000000027cac	cbnz	w20, 0x27cf4
0000000000027cb0	ldrsh	w8, [x2, #0x12]
0000000000027cb4	cmp	w8, #0x0
0000000000027cb8	cset	w9, lt
0000000000027cbc	eor	w9, w9, w19
0000000000027cc0	tbnz	w9, #0x0, 0x27d0c
0000000000027cc4	and	w8, w8, #0x7fff
0000000000027cc8	orr	w8, w8, w26
0000000000027ccc	strh	w8, [x2, #0x12]
0000000000027cd0	mov	x0, x23
0000000000027cd4	mov	x1, x21
0000000000027cd8	bl	__ZN7Keyfile6PutKeyEiR6MolKey
0000000000027cdc	b	0x27d0c
0000000000027ce0	mov	x0, x23
0000000000027ce4	bl	__ZNK7Keyfile7NumKeysEv
0000000000027ce8	add	w8, w0, #0x1
0000000000027cec	cmp	w8, w21
0000000000027cf0	b.ne	0x27d0c
0000000000027cf4	mov	x0, x23
0000000000027cf8	mov	x1, x21
0000000000027cfc	mov	w2, #0x1
0000000000027d00	mov	w3, #0x0
0000000000027d04	mov	w4, #0x0
0000000000027d08	bl	__ZN7Keyfile7ZeroKeyEibbb
0000000000027d0c	lsr	w8, w27, #1
0000000000027d10	add	w25, w25, #0x1
0000000000027d14	cmp	w27, #0x2
0000000000027d18	mov	x27, x8
0000000000027d1c	b.hs	0x27c68
0000000000027d20	add	x0, sp, #0x8
0000000000027d24	bl	__ZN9MolDBLockD1Ev
0000000000027d28	ldp	x29, x30, [sp, #0x70]
0000000000027d2c	ldp	x20, x19, [sp, #0x60]
0000000000027d30	ldp	x22, x21, [sp, #0x50]
0000000000027d34	ldp	x24, x23, [sp, #0x40]
0000000000027d38	ldp	x26, x25, [sp, #0x30]
0000000000027d3c	ldp	x28, x27, [sp, #0x20]
0000000000027d40	add	sp, sp, #0x80
0000000000027d44	ret
0000000000027d48	mov	x19, x0
0000000000027d4c	add	x0, sp, #0x8
0000000000027d50	bl	__ZN9MolDBLockD1Ev
0000000000027d54	mov	x0, x19
0000000000027d58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::ResizeHashFile(bool (*)(int, int), int, bool)`

- **符号原名**：`__ZN9MolDB_Mst14ResizeHashFileEPFbiiEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
00000000000266f4	sub	sp, sp, #0x50
00000000000266f8	stp	x24, x23, [sp, #0x10]
00000000000266fc	stp	x22, x21, [sp, #0x20]
0000000000026700	stp	x20, x19, [sp, #0x30]
0000000000026704	stp	x29, x30, [sp, #0x40]
0000000000026708	add	x29, sp, #0x40
000000000002670c	mov	x22, x3
0000000000026710	mov	x21, x2
0000000000026714	mov	x20, x0
0000000000026718	ldr	x19, [x0, #0x98]
000000000002671c	cbnz	w2, 0x26734
0000000000026720	ldr	x8, [x20]
0000000000026724	ldr	x8, [x8, #0x90]
0000000000026728	mov	x0, x20
000000000002672c	blr	x8
0000000000026730	mov	x21, x0
0000000000026734	ldr	w23, [x19, #0x88]
0000000000026738	sxtw	x0, w21
000000000002673c	bl	__ZN7Hshfile15CalcOptimumSizeEl
0000000000026740	cmp	w0, w23
0000000000026744	cset	w8, lt
0000000000026748	b.eq	0x267fc
000000000002674c	and	w8, w8, w22
0000000000026750	tbnz	w8, #0x0, 0x267fc
0000000000026754	mov	x0, x19
0000000000026758	bl	__ZN9MolDBFile4LockEv
000000000002675c	mov	x0, x19
0000000000026760	mov	x1, x21
0000000000026764	bl	__ZN7Hshfile14SetInitialSizeEi
0000000000026768	ldr	x8, [x20]
000000000002676c	ldr	x8, [x8, #0x90]
0000000000026770	mov	x0, x20
0000000000026774	blr	x8
0000000000026778	cmp	w0, #0x2
000000000002677c	b.lt	0x267f4
0000000000026780	mov	w21, #0x1
0000000000026784	str	xzr, [sp, #0x8]
0000000000026788	add	x2, sp, #0x8
000000000002678c	mov	x0, x20
0000000000026790	mov	x1, x21
0000000000026794	mov	w3, #0x0
0000000000026798	bl	__ZNK5MolDB6GetMolEiPP5ccErrb
000000000002679c	mov	x22, x0
00000000000267a0	ldr	x0, [sp, #0x8]
00000000000267a4	cbz	x0, 0x267b4
00000000000267a8	ldr	x8, [x0]
00000000000267ac	ldr	x8, [x8, #0x8]
00000000000267b0	blr	x8
00000000000267b4	mov	x0, x19
00000000000267b8	mov	x1, x21
00000000000267bc	mov	x2, x22
00000000000267c0	mov	x3, #0x0
00000000000267c4	bl	__ZN7Hshfile3PutEjRK20ccMoleculeOrReactionPK8ccScreen
00000000000267c8	ldr	x8, [x22]
00000000000267cc	ldr	x8, [x8, #0x8]
00000000000267d0	mov	x0, x22
00000000000267d4	blr	x8
00000000000267d8	add	w21, w21, #0x1
00000000000267dc	ldr	x8, [x20]
00000000000267e0	ldr	x8, [x8, #0x90]
00000000000267e4	mov	x0, x20
00000000000267e8	blr	x8
00000000000267ec	cmp	w21, w0
00000000000267f0	b.lt	0x26784
00000000000267f4	mov	x0, x19
00000000000267f8	bl	__ZN9MolDBFile6UnlockEv
00000000000267fc	mov	w0, #0x1
0000000000026800	ldp	x29, x30, [sp, #0x40]
0000000000026804	ldp	x20, x19, [sp, #0x30]
0000000000026808	ldp	x22, x21, [sp, #0x20]
000000000002680c	ldp	x24, x23, [sp, #0x10]
0000000000026810	add	sp, sp, #0x50
0000000000026814	ret
0000000000026818	mov	x19, x0
000000000002681c	cbz	x22, 0x26830
0000000000026820	ldr	x8, [x22]
0000000000026824	ldr	x8, [x8, #0x8]
0000000000026828	mov	x0, x22
000000000002682c	blr	x8
0000000000026830	mov	x0, x19
0000000000026834	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::Compress_mstdb(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool (*)(void*, int, bool), void*, HitList const*, ccErr**)`

- **符号原名**：`__ZN9MolDB_Mst14Compress_mstdbERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPFbPvibES9_PK7HitListPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000000280ec	sub	sp, sp, #0xd0
00000000000280f0	stp	x24, x23, [sp, #0x90]
00000000000280f4	stp	x22, x21, [sp, #0xa0]
00000000000280f8	stp	x20, x19, [sp, #0xb0]
00000000000280fc	stp	x29, x30, [sp, #0xc0]
0000000000028100	add	x29, sp, #0xc0
0000000000028104	mov	x22, x4
0000000000028108	mov	x19, x3
000000000002810c	mov	x20, x2
0000000000028110	mov	x21, x0
0000000000028114	ldr	x8, [x0]
0000000000028118	ldr	x8, [x8, #0x70]
000000000002811c	blr	x8
0000000000028120	mov	x2, x0
0000000000028124	add	x0, sp, #0x40
0000000000028128	mov	w1, #0x2
000000000002812c	mov	w3, #0x0
0000000000028130	mov	w4, #-0x1
0000000000028134	mov	w5, #0x0
0000000000028138	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
000000000002813c	ldr	x8, [x21]
0000000000028140	ldr	x8, [x8, #0x70]
0000000000028144	mov	x0, x21
0000000000028148	blr	x8
000000000002814c	mov	x23, x0
0000000000028150	adrp	x1, 2285 ; 0x915000
0000000000028154	add	x1, x1, #0xabc ; literal pool for: "mst compress"
0000000000028158	add	x0, sp, #0x28
000000000002815c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000028160	adrp	x1, 2285 ; 0x915000
0000000000028164	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000028168	add	x0, sp, #0x10
000000000002816c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000028170	str	x22, [sp]
0000000000028174	add	x3, sp, #0x28
0000000000028178	add	x4, sp, #0x10
000000000002817c	mov	x0, x21
0000000000028180	mov	x1, x23
0000000000028184	mov	x2, #0x0
0000000000028188	mov	x5, x20
000000000002818c	mov	x6, x19
0000000000028190	mov	x7, #0x0
0000000000028194	bl	__ZN9MolDB_Mst7UpgradeEtPKNSt3__13mapI11mstFileType16ScreenParametersNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEESK_PFbPvibESL_P14ccLogOrganizerPK7HitList
0000000000028198	ldrsb	w8, [sp, #0x27]
000000000002819c	tbz	w8, #0x1f, 0x281a8
00000000000281a0	ldr	x0, [sp, #0x10]
00000000000281a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000281a8	ldrsb	w8, [sp, #0x3f]
00000000000281ac	tbz	w8, #0x1f, 0x281b8
00000000000281b0	ldr	x0, [sp, #0x28]
00000000000281b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000281b8	add	x0, sp, #0x40
00000000000281bc	bl	__ZN16ScreenParametersD1Ev
00000000000281c0	mov	w0, #0x1
00000000000281c4	ldp	x29, x30, [sp, #0xc0]
00000000000281c8	ldp	x20, x19, [sp, #0xb0]
00000000000281cc	ldp	x22, x21, [sp, #0xa0]
00000000000281d0	ldp	x24, x23, [sp, #0x90]
00000000000281d4	add	sp, sp, #0xd0
00000000000281d8	ret
00000000000281dc	mov	x19, x0
00000000000281e0	ldrsb	w8, [sp, #0x27]
00000000000281e4	tbz	w8, #0x1f, 0x281f8
00000000000281e8	ldr	x0, [sp, #0x10]
00000000000281ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000281f0	b	0x281f8
00000000000281f4	mov	x19, x0
00000000000281f8	ldrsb	w8, [sp, #0x3f]
00000000000281fc	tbz	w8, #0x1f, 0x28214
0000000000028200	ldr	x0, [sp, #0x28]
0000000000028204	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000028208	b	0x28214
000000000002820c	b	0x28210
0000000000028210	mov	x19, x0
0000000000028214	add	x0, sp, #0x40
0000000000028218	bl	__ZN16ScreenParametersD1Ev
000000000002821c	mov	x0, x19
0000000000028220	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::InsertOrExciseRecords_Priv(bool, int, int, ccErr**)`

- **符号原名**：`__ZN9MolDB_Mst26InsertOrExciseRecords_PrivEbiiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
0000000000025108	sub	sp, sp, #0x80
000000000002510c	stp	x28, x27, [sp, #0x20]
0000000000025110	stp	x26, x25, [sp, #0x30]
0000000000025114	stp	x24, x23, [sp, #0x40]
0000000000025118	stp	x22, x21, [sp, #0x50]
000000000002511c	stp	x20, x19, [sp, #0x60]
0000000000025120	stp	x29, x30, [sp, #0x70]
0000000000025124	add	x29, sp, #0x70
0000000000025128	cbz	w3, 0x25174
000000000002512c	mov	x19, x4
0000000000025130	mov	x20, x3
0000000000025134	mov	x21, x2
0000000000025138	mov	x22, x1
000000000002513c	mov	x23, x0
0000000000025140	str	xzr, [sp, #0x18]
0000000000025144	mov	w25, #0x1
0000000000025148	mov	x0, sp
000000000002514c	add	x2, sp, #0x18
0000000000025150	mov	x1, x23
0000000000025154	mov	w3, #0x1
0000000000025158	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
000000000002515c	ldr	x1, [sp, #0x18]
0000000000025160	cbz	x1, 0x2517c
0000000000025164	mov	x0, x19
0000000000025168	bl	__Z6SetFREPP5ccErrS0_
000000000002516c	mov	x19, x0
0000000000025170	b	0x251f8
0000000000025174	mov	w19, #0x1
0000000000025178	b	0x25200
000000000002517c	mov	w26, #0x0
0000000000025180	mov	w27, #0x3e
0000000000025184	tbnz	w27, #0x0, 0x25198
0000000000025188	mov	x8, x27
000000000002518c	lsr	w27, w27, #1
0000000000025190	add	w26, w26, #0x1
0000000000025194	tbz	w8, #0x1, 0x25188
0000000000025198	cbz	w26, 0x251d8
000000000002519c	lsl	w1, w25, w26
00000000000251a0	mov	x0, x23
00000000000251a4	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
00000000000251a8	mov	x24, x0
00000000000251ac	bl	__ZNK9MolDBFile6IsOpenEv
00000000000251b0	tbz	w0, #0x0, 0x251d8
00000000000251b4	ldr	x8, [x24]
00000000000251b8	ldr	x8, [x8, #0x38]
00000000000251bc	mov	x0, x24
00000000000251c0	mov	x1, x21
00000000000251c4	mov	x2, x20
00000000000251c8	mov	x3, x22
00000000000251cc	mov	x4, x19
00000000000251d0	blr	x8
00000000000251d4	tbz	w0, #0x0, 0x251f4
00000000000251d8	lsr	w8, w27, #1
00000000000251dc	add	w26, w26, #0x1
00000000000251e0	cmp	w27, #0x2
00000000000251e4	mov	x27, x8
00000000000251e8	b.hs	0x25184
00000000000251ec	mov	w19, #0x1
00000000000251f0	b	0x251f8
00000000000251f4	mov	w19, #0x0
00000000000251f8	mov	x0, sp
00000000000251fc	bl	__ZN9MolDBLockD1Ev
0000000000025200	mov	x0, x19
0000000000025204	ldp	x29, x30, [sp, #0x70]
0000000000025208	ldp	x20, x19, [sp, #0x60]
000000000002520c	ldp	x22, x21, [sp, #0x50]
0000000000025210	ldp	x24, x23, [sp, #0x40]
0000000000025214	ldp	x26, x25, [sp, #0x30]
0000000000025218	ldp	x28, x27, [sp, #0x20]
000000000002521c	add	sp, sp, #0x80
0000000000025220	ret
0000000000025224	b	0x25228
0000000000025228	mov	x19, x0
000000000002522c	mov	x0, sp
0000000000025230	bl	__ZN9MolDBLockD1Ev
0000000000025234	mov	x0, x19
0000000000025238	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::MakeFilename(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, mstFileType)`

- **符号原名**：`__ZN9MolDB_Mst12MakeFilenameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE11mstFileType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
0000000000029ad0	stp	x24, x23, [sp, #-0x40]!
0000000000029ad4	stp	x22, x21, [sp, #0x10]
0000000000029ad8	stp	x20, x19, [sp, #0x20]
0000000000029adc	stp	x29, x30, [sp, #0x30]
0000000000029ae0	add	x29, sp, #0x30
0000000000029ae4	mov	w9, #0x1430
0000000000029ae8	adrp	x16, 2427 ; 0x9a4000
0000000000029aec	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000029af0	blr	x16
0000000000029af4	sub	sp, sp, #0x1, lsl #12
0000000000029af8	sub	sp, sp, #0x430
0000000000029afc	mov	x20, x1
0000000000029b00	mov	x19, x8
0000000000029b04	adrp	x8, 2427 ; 0x9a4000
0000000000029b08	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000029b0c	ldr	x8, [x8]
0000000000029b10	stur	x8, [x29, #-0x38]
0000000000029b14	adrp	x8, 2428 ; 0x9a5000
0000000000029b18	add	x8, x8, #0xc00
0000000000029b1c	add	x8, x8, #0x10
0000000000029b20	str	x8, [sp, #0x18]
0000000000029b24	add	x22, sp, #0x18
0000000000029b28	add	x21, x22, #0x8
0000000000029b2c	ldrsb	w8, [x0, #0x17]
0000000000029b30	ldr	x9, [x0]
0000000000029b34	cmp	w8, #0x0
0000000000029b38	csel	x1, x9, x0, lt
0000000000029b3c	mov	w8, #0x1
0000000000029b40	strh	w8, [sp, #0x20]
0000000000029b44	mov	w8, #0x1009
0000000000029b48	strb	wzr, [x22, x8]
0000000000029b4c	strb	wzr, [sp, #0xc21]
0000000000029b50	strb	wzr, [sp, #0x821]
0000000000029b54	strb	wzr, [sp, #0x421]
0000000000029b58	mov	x0, x21
0000000000029b5c	bl	__ZN7DosPath4PathEPKc
0000000000029b60	mov	x23, sp
0000000000029b64	mov	x8, sp
0000000000029b68	mov	x0, x20
0000000000029b6c	mov	w1, #0x270f
0000000000029b70	bl	__Z16MstFileExtension11mstFileTypet
0000000000029b74	ldrsb	w8, [sp, #0x17]
0000000000029b78	ldr	x9, [sp]
0000000000029b7c	cmp	w8, #0x0
0000000000029b80	csel	x2, x9, x23, lt
0000000000029b84	mov	x0, x21
0000000000029b88	mov	w1, #0x4
0000000000029b8c	bl	__ZN7DosPath3SetENS_4PartEPKc
0000000000029b90	add	x20, x22, #0x9
0000000000029b94	ldrsb	w8, [sp, #0x17]
0000000000029b98	tbz	w8, #0x1f, 0x29ba4
0000000000029b9c	ldr	x0, [sp]
0000000000029ba0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000029ba4	mov	x0, x19
0000000000029ba8	mov	x1, x20
0000000000029bac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000029bb0	ldur	x8, [x29, #-0x38]
0000000000029bb4	adrp	x9, 2427 ; 0x9a4000
0000000000029bb8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000029bbc	ldr	x9, [x9]
0000000000029bc0	cmp	x9, x8
0000000000029bc4	b.ne	0x29be4
0000000000029bc8	add	sp, sp, #0x1, lsl #12
0000000000029bcc	add	sp, sp, #0x430
0000000000029bd0	ldp	x29, x30, [sp, #0x30]
0000000000029bd4	ldp	x20, x19, [sp, #0x20]
0000000000029bd8	ldp	x22, x21, [sp, #0x10]
0000000000029bdc	ldp	x24, x23, [sp], #0x40
0000000000029be0	ret
0000000000029be4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000029be8	mov	x19, x0
0000000000029bec	ldrsb	w8, [sp, #0x17]
0000000000029bf0	tbz	w8, #0x1f, 0x29bfc
0000000000029bf4	ldr	x0, [sp]
0000000000029bf8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000029bfc	mov	x0, x19
0000000000029c00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::GetMst(int, MolStg const*&, ccErr**, bool) const`

- **符号原名**：`__ZNK9MolDB_Mst6GetMstEiRPK6MolStgPP5ccErrb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
0000000000026a18	sub	sp, sp, #0x60
0000000000026a1c	stp	x24, x23, [sp, #0x20]
0000000000026a20	stp	x22, x21, [sp, #0x30]
0000000000026a24	stp	x20, x19, [sp, #0x40]
0000000000026a28	stp	x29, x30, [sp, #0x50]
0000000000026a2c	add	x29, sp, #0x50
0000000000026a30	mov	x22, x4
0000000000026a34	mov	x19, x3
0000000000026a38	mov	x20, x2
0000000000026a3c	mov	x23, x1
0000000000026a40	mov	x21, x0
0000000000026a44	adrp	x0, 2499 ; 0x9e9000
0000000000026a48	add	x0, x0, #0x770
0000000000026a4c	str	x0, [sp, #0x18]
0000000000026a50	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
0000000000026a54	adrp	x8, 2511 ; 0x9f5000
0000000000026a58	str	w23, [x8, #0x1a0]
0000000000026a5c	ldr	x8, [x21]
0000000000026a60	ldr	x9, [x8, #0x60]
0000000000026a64	mov	x8, sp
0000000000026a68	mov	x0, x21
0000000000026a6c	blr	x9
0000000000026a70	adrp	x8, 2511 ; 0x9f5000
0000000000026a74	ldrsb	w8, [x8, #0x1bf]
0000000000026a78	tbz	w8, #0x1f, 0x26a88
0000000000026a7c	adrp	x8, 2511 ; 0x9f5000
0000000000026a80	ldr	x0, [x8, #0x1a8]
0000000000026a84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000026a88	adrp	x8, 2511 ; 0x9f5000
0000000000026a8c	add	x8, x8, #0x1a8
0000000000026a90	ldr	q0, [sp]
0000000000026a94	str	q0, [x8]
0000000000026a98	ldr	x9, [sp, #0x10]
0000000000026a9c	str	x9, [x8, #0x10]
0000000000026aa0	adrp	x0, 2499 ; 0x9e9000
0000000000026aa4	add	x0, x0, #0x770
0000000000026aa8	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
0000000000026aac	str	xzr, [x20]
0000000000026ab0	ldr	x0, [x21, #0x70]
0000000000026ab4	mov	w24, #0x1
0000000000026ab8	mov	x1, x23
0000000000026abc	mov	w2, #0x1
0000000000026ac0	bl	__ZNK7Keyfile6GetKeyEib
0000000000026ac4	cbz	x0, 0x26afc
0000000000026ac8	ldr	w2, [x0, #0xc]
0000000000026acc	cbz	w2, 0x26adc
0000000000026ad0	ldrsh	w8, [x0, #0x12]
0000000000026ad4	tbz	w8, #0x1f, 0x26ae4
0000000000026ad8	tbnz	w22, #0x0, 0x26ae4
0000000000026adc	mov	w24, #0x1
0000000000026ae0	b	0x26afc
0000000000026ae4	ldr	x1, [x0]
0000000000026ae8	ldr	x0, [x21, #0x68]
0000000000026aec	mov	x3, x20
0000000000026af0	mov	x4, x19
0000000000026af4	bl	__ZNK7Mstfile6GetMstExjRPK6MolStgPP5ccErr
0000000000026af8	mov	x24, x0
0000000000026afc	mov	x0, x24
0000000000026b00	ldp	x29, x30, [sp, #0x50]
0000000000026b04	ldp	x20, x19, [sp, #0x40]
0000000000026b08	ldp	x22, x21, [sp, #0x30]
0000000000026b0c	ldp	x24, x23, [sp, #0x20]
0000000000026b10	add	sp, sp, #0x60
0000000000026b14	ret
0000000000026b18	bl	___clang_call_terminate
0000000000026b1c	mov	x19, x0
0000000000026b20	add	x0, sp, #0x18
0000000000026b24	bl	__ZN2cs21CriticalSectionLockerD1Ev
0000000000026b28	mov	x0, x19
0000000000026b2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::CopyHeaders(MolDB&) const`

- **符号原名**：`__ZNK9MolDB_Mst11CopyHeadersER5MolDB`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
0000000000028e00	sub	sp, sp, #0x70
0000000000028e04	stp	x26, x25, [sp, #0x20]
0000000000028e08	stp	x24, x23, [sp, #0x30]
0000000000028e0c	stp	x22, x21, [sp, #0x40]
0000000000028e10	stp	x20, x19, [sp, #0x50]
0000000000028e14	stp	x29, x30, [sp, #0x60]
0000000000028e18	add	x29, sp, #0x60
0000000000028e1c	mov	x21, x1
0000000000028e20	mov	x19, x0
0000000000028e24	adrp	x1, 2461 ; 0x9c5000
0000000000028e28	add	x1, x1, #0xcc8
0000000000028e2c	adrp	x2, 2429 ; 0x9a5000
0000000000028e30	add	x2, x2, #0xa58
0000000000028e34	mov	x0, x21
0000000000028e38	mov	x3, #0x0
0000000000028e3c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000028e40	cbz	x0, 0x28edc
0000000000028e44	mov	x20, x0
0000000000028e48	mov	w23, #0x1
0000000000028e4c	add	x0, sp, #0x8
0000000000028e50	mov	x1, x21
0000000000028e54	mov	w2, #0x20
0000000000028e58	mov	w3, #0x1
0000000000028e5c	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
0000000000028e60	ldr	x0, [x20, #0x68]
0000000000028e64	ldr	x8, [x19, #0x68]
0000000000028e68	add	x1, x8, #0xb0
0000000000028e6c	bl	__ZN7Mstfile13SetParametersERKNS_10ParametersE
0000000000028e70	mov	w24, #0x0
0000000000028e74	mov	w26, #0x3e
0000000000028e78	mov	w25, #0x4160
0000000000028e7c	tbnz	w26, #0x0, 0x28e90
0000000000028e80	mov	x8, x26
0000000000028e84	lsr	w26, w26, #1
0000000000028e88	add	w24, w24, #0x1
0000000000028e8c	tbz	w8, #0x1, 0x28e80
0000000000028e90	lsl	w21, w23, w24
0000000000028e94	mov	x0, x19
0000000000028e98	mov	x1, x21
0000000000028e9c	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
0000000000028ea0	mov	x22, x0
0000000000028ea4	bl	__ZNK9MolDBFile6IsOpenEv
0000000000028ea8	cbz	w0, 0x28ec0
0000000000028eac	mov	x0, x20
0000000000028eb0	mov	x1, x21
0000000000028eb4	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
0000000000028eb8	add	x1, x22, x25
0000000000028ebc	bl	__ZN7Keyfile13SetStatisticsERK13mstStatistics
0000000000028ec0	lsr	w8, w26, #1
0000000000028ec4	add	w24, w24, #0x1
0000000000028ec8	cmp	w26, #0x2
0000000000028ecc	mov	x26, x8
0000000000028ed0	b.hs	0x28e7c
0000000000028ed4	add	x0, sp, #0x8
0000000000028ed8	bl	__ZN9MolDBLockD1Ev
0000000000028edc	ldp	x29, x30, [sp, #0x60]
0000000000028ee0	ldp	x20, x19, [sp, #0x50]
0000000000028ee4	ldp	x22, x21, [sp, #0x40]
0000000000028ee8	ldp	x24, x23, [sp, #0x30]
0000000000028eec	ldp	x26, x25, [sp, #0x20]
0000000000028ef0	add	sp, sp, #0x70
0000000000028ef4	ret
0000000000028ef8	b	0x28efc
0000000000028efc	mov	x19, x0
0000000000028f00	add	x0, sp, #0x8
0000000000028f04	bl	__ZN9MolDBLockD1Ev
0000000000028f08	mov	x0, x19
0000000000028f0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::MolDB_Mst()`

- **符号原名**：`__ZN9MolDB_MstC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
0000000000024ca4	stp	x20, x19, [sp, #-0x20]!
0000000000024ca8	stp	x29, x30, [sp, #0x10]
0000000000024cac	add	x29, sp, #0x10
0000000000024cb0	mov	x19, x0
0000000000024cb4	bl	__ZN5MolDBC2Ev
0000000000024cb8	adrp	x8, 2433 ; 0x9a5000
0000000000024cbc	add	x8, x8, #0x8f8
0000000000024cc0	str	x8, [x0]
0000000000024cc4	str	wzr, [x0, #0x64]
0000000000024cc8	stp	xzr, xzr, [x0, #0xa0]
0000000000024ccc	str	wzr, [x0, #0xb0]
0000000000024cd0	mov	w0, #0x138
0000000000024cd4	bl	0x889298 ; symbol stub for: __Znwm
0000000000024cd8	mov	x20, x0
0000000000024cdc	bl	__ZN7MstfileC1Ev
0000000000024ce0	str	x20, [x19, #0x68]
0000000000024ce4	mov	w0, #0x4180
0000000000024ce8	bl	0x889298 ; symbol stub for: __Znwm
0000000000024cec	mov	x20, x0
0000000000024cf0	bl	__ZN14Keyfile_normalC2Ev
0000000000024cf4	str	x20, [x19, #0x70]
0000000000024cf8	mov	w0, #0x4180
0000000000024cfc	bl	0x889298 ; symbol stub for: __Znwm
0000000000024d00	mov	x20, x0
0000000000024d04	bl	__ZN11Keyfile_simC1Ev
0000000000024d08	str	x20, [x19, #0x80]
0000000000024d0c	mov	w0, #0x4180
0000000000024d10	bl	0x889298 ; symbol stub for: __Znwm
0000000000024d14	mov	x20, x0
0000000000024d18	bl	__ZN17Keyfile_fullExactC1Ev
0000000000024d1c	str	x20, [x19, #0x88]
0000000000024d20	mov	w0, #0x4180
0000000000024d24	bl	0x889298 ; symbol stub for: __Znwm
0000000000024d28	mov	x20, x0
0000000000024d2c	bl	__ZN16Keyfile_skeletalC1Ev
0000000000024d30	str	x20, [x19, #0x90]
0000000000024d34	mov	w0, #0x4180
0000000000024d38	bl	0x889298 ; symbol stub for: __Znwm
0000000000024d3c	mov	x20, x0
0000000000024d40	bl	__ZN10Keyfile_3dC1Ev
0000000000024d44	str	x20, [x19, #0x78]
0000000000024d48	mov	w0, #0xf8
0000000000024d4c	bl	0x889298 ; symbol stub for: __Znwm
0000000000024d50	mov	x20, x0
0000000000024d54	bl	__ZN7HshfileC1Ev
0000000000024d58	str	x20, [x19, #0x98]
0000000000024d5c	mov	x0, x19
0000000000024d60	ldp	x29, x30, [sp, #0x10]
0000000000024d64	ldp	x20, x19, [sp], #0x20
0000000000024d68	ret
0000000000024d6c	b	0x24d84
0000000000024d70	b	0x24d84
0000000000024d74	b	0x24d84
0000000000024d78	b	0x24d84
0000000000024d7c	b	0x24d84
0000000000024d80	b	0x24d84
0000000000024d84	mov	x8, x20
0000000000024d88	mov	x20, x0
0000000000024d8c	mov	x0, x8
0000000000024d90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000024d94	b	0x24d9c
0000000000024d98	mov	x20, x0
0000000000024d9c	mov	x0, x19
0000000000024da0	bl	__ZN5MolDBD2Ev
0000000000024da4	mov	x0, x20
0000000000024da8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::InsertBlankRecords(int, int, ccErr**)`

- **符号原名**：`__ZN9MolDB_Mst18InsertBlankRecordsEiiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
000000000002523c	sub	sp, sp, #0x50
0000000000025240	stp	x22, x21, [sp, #0x20]
0000000000025244	stp	x20, x19, [sp, #0x30]
0000000000025248	stp	x29, x30, [sp, #0x40]
000000000002524c	add	x29, sp, #0x40
0000000000025250	mov	x19, x3
0000000000025254	mov	w8, #0x4241
0000000000025258	movk	w8, #0xf, lsl #16
000000000002525c	cmp	w2, w8
0000000000025260	b.lt	0x25284
0000000000025264	adrp	x1, 2288 ; 0x915000
0000000000025268	add	x1, x1, #0x9e0 ; literal pool for: "InsertBlankRecords: value too large"
000000000002526c	add	x0, sp, #0x8
0000000000025270	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000025274	add	x1, sp, #0x8
0000000000025278	mov	x0, x19
000000000002527c	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000025280	b	0x252f4
0000000000025284	mov	x20, x2
0000000000025288	mov	x21, x1
000000000002528c	mov	x22, x0
0000000000025290	ldr	x8, [x0]
0000000000025294	ldr	x8, [x8, #0x90]
0000000000025298	blr	x8
000000000002529c	cmp	w21, #0x1
00000000000252a0	b.lt	0x252d8
00000000000252a4	add	w8, w0, #0x1
00000000000252a8	cmp	w8, w21
00000000000252ac	b.lt	0x252d8
00000000000252b0	mov	x0, x22
00000000000252b4	mov	w1, #0x0
00000000000252b8	mov	x2, x21
00000000000252bc	mov	x3, x20
00000000000252c0	mov	x4, x19
00000000000252c4	ldp	x29, x30, [sp, #0x40]
00000000000252c8	ldp	x20, x19, [sp, #0x30]
00000000000252cc	ldp	x22, x21, [sp, #0x20]
00000000000252d0	add	sp, sp, #0x50
00000000000252d4	b	__ZN9MolDB_Mst26InsertOrExciseRecords_PrivEbiiPP5ccErr
00000000000252d8	adrp	x1, 2288 ; 0x915000
00000000000252dc	add	x1, x1, #0xa04 ; literal pool for: "Illegal start value for INSERT"
00000000000252e0	add	x0, sp, #0x8
00000000000252e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000252e8	add	x1, sp, #0x8
00000000000252ec	mov	x0, x19
00000000000252f0	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000252f4	mov	x19, x0
00000000000252f8	ldrsb	w8, [sp, #0x1f]
00000000000252fc	tbz	w8, #0x1f, 0x25308
0000000000025300	ldr	x0, [sp, #0x8]
0000000000025304	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000025308	mov	x0, x19
000000000002530c	ldp	x29, x30, [sp, #0x40]
0000000000025310	ldp	x20, x19, [sp, #0x30]
0000000000025314	ldp	x22, x21, [sp, #0x20]
0000000000025318	add	sp, sp, #0x50
000000000002531c	ret
0000000000025320	b	0x25324
0000000000025324	mov	x19, x0
0000000000025328	ldrsb	w8, [sp, #0x1f]
000000000002532c	tbz	w8, #0x1f, 0x25338
0000000000025330	ldr	x0, [sp, #0x8]
0000000000025334	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000025338	mov	x0, x19
000000000002533c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::ExciseRecords(int, int, ccErr**)`

- **符号原名**：`__ZN9MolDB_Mst13ExciseRecordsEiiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
0000000000025340	sub	sp, sp, #0x50
0000000000025344	stp	x22, x21, [sp, #0x20]
0000000000025348	stp	x20, x19, [sp, #0x30]
000000000002534c	stp	x29, x30, [sp, #0x40]
0000000000025350	add	x29, sp, #0x40
0000000000025354	mov	x19, x3
0000000000025358	mov	x22, x2
000000000002535c	mov	x20, x1
0000000000025360	mov	x21, x0
0000000000025364	ldr	x8, [x0]
0000000000025368	ldr	x8, [x8, #0x90]
000000000002536c	blr	x8
0000000000025370	cmp	w20, #0x1
0000000000025374	b.lt	0x253c4
0000000000025378	cmp	w0, w20
000000000002537c	b.lt	0x253c4
0000000000025380	ldr	x8, [x21]
0000000000025384	ldr	x8, [x8, #0x90]
0000000000025388	mov	x0, x21
000000000002538c	blr	x8
0000000000025390	sub	w8, w0, w20
0000000000025394	add	w9, w8, #0x1
0000000000025398	cmp	w9, w22
000000000002539c	csinc	w3, w22, w8, ge
00000000000253a0	mov	x0, x21
00000000000253a4	mov	w1, #0x1
00000000000253a8	mov	x2, x20
00000000000253ac	mov	x4, x19
00000000000253b0	ldp	x29, x30, [sp, #0x40]
00000000000253b4	ldp	x20, x19, [sp, #0x30]
00000000000253b8	ldp	x22, x21, [sp, #0x20]
00000000000253bc	add	sp, sp, #0x50
00000000000253c0	b	__ZN9MolDB_Mst26InsertOrExciseRecords_PrivEbiiPP5ccErr
00000000000253c4	adrp	x1, 2288 ; 0x915000
00000000000253c8	add	x1, x1, #0xa04 ; literal pool for: "Illegal start value for INSERT"
00000000000253cc	add	x0, sp, #0x8
00000000000253d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000253d4	add	x1, sp, #0x8
00000000000253d8	mov	x0, x19
00000000000253dc	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000253e0	mov	x19, x0
00000000000253e4	ldrsb	w8, [sp, #0x1f]
00000000000253e8	tbz	w8, #0x1f, 0x253f4
00000000000253ec	ldr	x0, [sp, #0x8]
00000000000253f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000253f4	mov	x0, x19
00000000000253f8	ldp	x29, x30, [sp, #0x40]
00000000000253fc	ldp	x20, x19, [sp, #0x30]
0000000000025400	ldp	x22, x21, [sp, #0x20]
0000000000025404	add	sp, sp, #0x50
0000000000025408	ret
000000000002540c	mov	x19, x0
0000000000025410	ldrsb	w8, [sp, #0x1f]
0000000000025414	tbz	w8, #0x1f, 0x25420
0000000000025418	ldr	x0, [sp, #0x8]
000000000002541c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000025420	mov	x0, x19
0000000000025424	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::GetSimilarityScreen(int, MolDB_Mst::MissingAction) const`

- **符号原名**：`__ZNK9MolDB_Mst19GetSimilarityScreenEiNS_13MissingActionE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000000254e8	stp	x22, x21, [sp, #-0x30]!
00000000000254ec	stp	x20, x19, [sp, #0x10]
00000000000254f0	stp	x29, x30, [sp, #0x20]
00000000000254f4	add	x29, sp, #0x20
00000000000254f8	mov	x22, x2
00000000000254fc	mov	x20, x1
0000000000025500	mov	x21, x0
0000000000025504	mov	x19, x8
0000000000025508	ldr	x0, [x0, #0x80]
000000000002550c	bl	__ZNK9MolDBFile6IsOpenEv
0000000000025510	cbz	w0, 0x25524
0000000000025514	mov	x0, x21
0000000000025518	mov	x1, x20
000000000002551c	mov	w2, #0x4
0000000000025520	b	0x2553c
0000000000025524	cmp	w22, #0x1
0000000000025528	b.eq	0x25554
000000000002552c	cbnz	w22, 0x25598
0000000000025530	mov	x0, x21
0000000000025534	mov	x1, x20
0000000000025538	mov	w2, #0x2
000000000002553c	bl	__ZNK9MolDB_Mst6GetKeyEi11mstFileType
0000000000025540	mov	x8, x19
0000000000025544	ldp	x29, x30, [sp, #0x20]
0000000000025548	ldp	x20, x19, [sp, #0x10]
000000000002554c	ldp	x22, x21, [sp], #0x30
0000000000025550	b	__ZNK6MolKey9GetScreenEv
0000000000025554	mov	x0, x21
0000000000025558	mov	x1, x20
000000000002555c	mov	w2, #0x10
0000000000025560	mov	w3, #0x0
0000000000025564	bl	__ZNK5MolDB6GetMolEiPP5ccErrb
0000000000025568	cbz	x0, 0x25598
000000000002556c	mov	x20, x0
0000000000025570	mov	x8, x19
0000000000025574	mov	w1, #0x0
0000000000025578	bl	__ZN11Keyfile_sim27MakeDefaultSimilarityScreenERK20ccMoleculeOrReactionj
000000000002557c	ldr	x8, [x20]
0000000000025580	ldr	x1, [x8, #0x8]
0000000000025584	mov	x0, x20
0000000000025588	ldp	x29, x30, [sp, #0x20]
000000000002558c	ldp	x20, x19, [sp, #0x10]
0000000000025590	ldp	x22, x21, [sp], #0x30
0000000000025594	br	x1
0000000000025598	adrp	x1, 2512 ; 0x9f5000
000000000002559c	add	x1, x1, #0xca0
00000000000255a0	mov	x0, x19
00000000000255a4	ldp	x29, x30, [sp, #0x20]
00000000000255a8	ldp	x20, x19, [sp, #0x10]
00000000000255ac	ldp	x22, x21, [sp], #0x30
00000000000255b0	b	__ZN5ccSetC1ERKS_
00000000000255b4	mov	x19, x0
00000000000255b8	ldr	x8, [x20]
00000000000255bc	ldr	x8, [x8, #0x8]
00000000000255c0	mov	x0, x20
00000000000255c4	blr	x8
00000000000255c8	mov	x0, x19
00000000000255cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::LastUpgradeDate(csCompactTime&, MolDB::UpgradeType) const`

- **符号原名**：`__ZNK9MolDB_Mst15LastUpgradeDateER13csCompactTimeN5MolDB11UpgradeTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
0000000000028fe8	sub	sp, sp, #0x60
0000000000028fec	stp	x22, x21, [sp, #0x30]
0000000000028ff0	stp	x20, x19, [sp, #0x40]
0000000000028ff4	stp	x29, x30, [sp, #0x50]
0000000000028ff8	add	x29, sp, #0x50
0000000000028ffc	mov	x20, x2
0000000000029000	mov	x19, x1
0000000000029004	ldr	x8, [x0, #0x68]
0000000000029008	stp	xzr, xzr, [sp, #0x18]
000000000002900c	str	xzr, [sp, #0x28]
0000000000029010	ldp	x1, x2, [x8, #0x108]
0000000000029014	sub	x8, x2, x1
0000000000029018	asr	x3, x8, #6
000000000002901c	add	x21, sp, #0x18
0000000000029020	add	x0, sp, #0x18
0000000000029024	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
0000000000029028	ldp	x8, x10, [sp, #0x18]
000000000002902c	cmp	x8, x10
0000000000029030	b.eq	0x29068
0000000000029034	mov	x9, #0x0
0000000000029038	sub	x10, x10, x8
000000000002903c	asr	x10, x10, #6
0000000000029040	cmp	x10, #0x1
0000000000029044	csinc	x10, x10, xzr, hi
0000000000029048	add	x11, x8, #0x3c
000000000002904c	cbz	w20, 0x29070
0000000000029050	ldrb	w12, [x11]
0000000000029054	cbz	w12, 0x29070
0000000000029058	add	x9, x9, #0x1
000000000002905c	add	x11, x11, #0x40
0000000000029060	cmp	x10, x9
0000000000029064	b.ne	0x2904c
0000000000029068	mov	w19, #0x0
000000000002906c	b	0x29090
0000000000029070	and	x9, x9, #0xffffffff
0000000000029074	lsl	x9, x9, #6
0000000000029078	ldr	w1, [x8, x9]
000000000002907c	add	x0, sp, #0x8
0000000000029080	bl	__ZN13csCompactTime4LoadEj
0000000000029084	ldur	q0, [sp, #0x8]
0000000000029088	str	q0, [x19]
000000000002908c	mov	w19, #0x1
0000000000029090	str	x21, [sp, #0x8]
0000000000029094	add	x0, sp, #0x8
0000000000029098	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
000000000002909c	mov	x0, x19
00000000000290a0	ldp	x29, x30, [sp, #0x50]
00000000000290a4	ldp	x20, x19, [sp, #0x40]
00000000000290a8	ldp	x22, x21, [sp, #0x30]
00000000000290ac	add	sp, sp, #0x60
00000000000290b0	ret
00000000000290b4	mov	x19, x0
00000000000290b8	add	x8, sp, #0x18
00000000000290bc	str	x8, [sp, #0x8]
00000000000290c0	add	x0, sp, #0x8
00000000000290c4	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
00000000000290c8	mov	x0, x19
00000000000290cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::AssignID(bool, bool)`

- **符号原名**：`__ZN9MolDB_Mst8AssignIDEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
0000000000027d5c	sub	sp, sp, #0x60
0000000000027d60	stp	x24, x23, [sp, #0x20]
0000000000027d64	stp	x22, x21, [sp, #0x30]
0000000000027d68	stp	x20, x19, [sp, #0x40]
0000000000027d6c	stp	x29, x30, [sp, #0x50]
0000000000027d70	add	x29, sp, #0x50
0000000000027d74	mov	x20, x2
0000000000027d78	mov	x21, x1
0000000000027d7c	mov	x19, x0
0000000000027d80	add	x0, sp, #0x8
0000000000027d84	mov	x1, x19
0000000000027d88	mov	w2, #0x20
0000000000027d8c	mov	w3, #0x1
0000000000027d90	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
0000000000027d94	ldr	x0, [x19, #0x70]
0000000000027d98	mov	x1, x20
0000000000027d9c	mov	x2, #0x0
0000000000027da0	bl	__ZNK7Keyfile13FindAvailSlotEbPb
0000000000027da4	mov	x20, x0
0000000000027da8	cbz	w21, 0x27dfc
0000000000027dac	mov	w21, #0x0
0000000000027db0	mov	w22, #0x3e
0000000000027db4	mov	w23, #0x1
0000000000027db8	cbz	w22, 0x27dfc
0000000000027dbc	tbnz	w22, #0x0, 0x27dd0
0000000000027dc0	mov	x8, x22
0000000000027dc4	lsr	w22, w22, #1
0000000000027dc8	add	w21, w21, #0x1
0000000000027dcc	tbz	w8, #0x1, 0x27dc0
0000000000027dd0	lsl	w1, w23, w21
0000000000027dd4	lsr	w22, w22, #1
0000000000027dd8	add	w21, w21, #0x1
0000000000027ddc	mov	x0, x19
0000000000027de0	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
0000000000027de4	mov	x1, x20
0000000000027de8	mov	w2, #0x0
0000000000027dec	mov	w3, #0x0
0000000000027df0	mov	w4, #0x0
0000000000027df4	bl	__ZN7Keyfile7ZeroKeyEibbb
0000000000027df8	b	0x27db8
0000000000027dfc	add	x0, sp, #0x8
0000000000027e00	bl	__ZN9MolDBLockD1Ev
0000000000027e04	mov	x0, x20
0000000000027e08	ldp	x29, x30, [sp, #0x50]
0000000000027e0c	ldp	x20, x19, [sp, #0x40]
0000000000027e10	ldp	x22, x21, [sp, #0x30]
0000000000027e14	ldp	x24, x23, [sp, #0x20]
0000000000027e18	add	sp, sp, #0x60
0000000000027e1c	ret
0000000000027e20	b	0x27e24
0000000000027e24	mov	x19, x0
0000000000027e28	add	x0, sp, #0x8
0000000000027e2c	bl	__ZN9MolDBLockD1Ev
0000000000027e30	mov	x0, x19
0000000000027e34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::GetDateMolWritten(int, csCompactTime&, MolDB::ChangeType) const`

- **符号原名**：`__ZNK9MolDB_Mst17GetDateMolWrittenEiR13csCompactTimeN5MolDB10ChangeTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
0000000000028f10	sub	sp, sp, #0x50
0000000000028f14	stp	x22, x21, [sp, #0x20]
0000000000028f18	stp	x20, x19, [sp, #0x30]
0000000000028f1c	stp	x29, x30, [sp, #0x40]
0000000000028f20	add	x29, sp, #0x40
0000000000028f24	mov	x22, x3
0000000000028f28	mov	x19, x2
0000000000028f2c	mov	x20, x0
0000000000028f30	str	xzr, [sp, #0x10]
0000000000028f34	add	x2, sp, #0x10
0000000000028f38	mov	w3, #0x10
0000000000028f3c	mov	w4, #0x1
0000000000028f40	bl	__ZNK9MolDB_Mst6GetMstEiRPK6MolStgPP5ccErrb
0000000000028f44	mov	x8, x0
0000000000028f48	mov	w0, #0x0
0000000000028f4c	cbz	w8, 0x28fd4
0000000000028f50	ldr	x8, [sp, #0x10]
0000000000028f54	cbz	x8, 0x28fd4
0000000000028f58	mov	x0, x8
0000000000028f5c	mov	x1, #0x0
0000000000028f60	bl	__ZNK6MolStg11DateWrittenEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000028f64	mov	x21, x0
0000000000028f68	cbz	w22, 0x28fb4
0000000000028f6c	mov	x0, #0x0
0000000000028f70	bl	0x889c4c ; symbol stub for: _time
0000000000028f74	str	x0, [sp, #0x18]
0000000000028f78	mov	x0, sp
0000000000028f7c	add	x1, sp, #0x18
0000000000028f80	bl	__ZN13csCompactTime4LoadERKl
0000000000028f84	cmp	w22, #0x2
0000000000028f88	cset	w2, eq
0000000000028f8c	ldr	x8, [x20]
0000000000028f90	ldr	x8, [x8, #0xe0]
0000000000028f94	mov	x1, sp
0000000000028f98	mov	x0, x20
0000000000028f9c	blr	x8
0000000000028fa0	ldr	w8, [sp]
0000000000028fa4	cmp	w21, w8
0000000000028fa8	csel	w8, w21, w8, hi
0000000000028fac	cmp	w0, #0x0
0000000000028fb0	csel	w21, w8, w21, ne
0000000000028fb4	cbz	w21, 0x28fcc
0000000000028fb8	mov	x0, sp
0000000000028fbc	mov	x1, x21
0000000000028fc0	bl	__ZN13csCompactTime4LoadEj
0000000000028fc4	ldr	q0, [sp]
0000000000028fc8	str	q0, [x19]
0000000000028fcc	cmp	w21, #0x0
0000000000028fd0	cset	w0, ne
0000000000028fd4	ldp	x29, x30, [sp, #0x40]
0000000000028fd8	ldp	x20, x19, [sp, #0x30]
0000000000028fdc	ldp	x22, x21, [sp, #0x20]
0000000000028fe0	add	sp, sp, #0x50
0000000000028fe4	ret
```

### `MolDB_Mst::~MolDB_Mst()`

- **符号原名**：`__ZN9MolDB_MstD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
0000000000024db0	stp	x20, x19, [sp, #-0x20]!
0000000000024db4	stp	x29, x30, [sp, #0x10]
0000000000024db8	add	x29, sp, #0x10
0000000000024dbc	mov	x19, x0
0000000000024dc0	adrp	x8, 2433 ; 0x9a5000
0000000000024dc4	add	x8, x8, #0x8f8
0000000000024dc8	str	x8, [x0]
0000000000024dcc	bl	__ZN9MolDB_Mst5CloseEv
0000000000024dd0	add	x0, x19, #0xa0
0000000000024dd4	bl	__Z13DeleteAndNullI9mstSearchEvRPT_
0000000000024dd8	ldr	x0, [x19, #0x68]
0000000000024ddc	cbz	x0, 0x24dec
0000000000024de0	ldr	x8, [x0]
0000000000024de4	ldr	x8, [x8, #0x8]
0000000000024de8	blr	x8
0000000000024dec	ldr	x0, [x19, #0x70]
0000000000024df0	cbz	x0, 0x24e00
0000000000024df4	ldr	x8, [x0]
0000000000024df8	ldr	x8, [x8, #0x8]
0000000000024dfc	blr	x8
0000000000024e00	ldr	x0, [x19, #0x80]
0000000000024e04	cbz	x0, 0x24e14
0000000000024e08	ldr	x8, [x0]
0000000000024e0c	ldr	x8, [x8, #0x8]
0000000000024e10	blr	x8
0000000000024e14	ldr	x0, [x19, #0x88]
0000000000024e18	cbz	x0, 0x24e28
0000000000024e1c	ldr	x8, [x0]
0000000000024e20	ldr	x8, [x8, #0x8]
0000000000024e24	blr	x8
0000000000024e28	ldr	x0, [x19, #0x90]
0000000000024e2c	cbz	x0, 0x24e3c
0000000000024e30	ldr	x8, [x0]
0000000000024e34	ldr	x8, [x8, #0x8]
0000000000024e38	blr	x8
0000000000024e3c	ldr	x0, [x19, #0x78]
0000000000024e40	cbz	x0, 0x24e50
0000000000024e44	ldr	x8, [x0]
0000000000024e48	ldr	x8, [x8, #0x8]
0000000000024e4c	blr	x8
0000000000024e50	ldr	x0, [x19, #0x98]
0000000000024e54	cbz	x0, 0x24e64
0000000000024e58	ldr	x8, [x0]
0000000000024e5c	ldr	x8, [x8, #0x8]
0000000000024e60	blr	x8
0000000000024e64	mov	x0, x19
0000000000024e68	ldp	x29, x30, [sp, #0x10]
0000000000024e6c	ldp	x20, x19, [sp], #0x20
0000000000024e70	b	__ZN5MolDBD2Ev
0000000000024e74	bl	___clang_call_terminate
```

### `MolDB_Mst::UnassignID(int)`

- **符号原名**：`__ZN9MolDB_Mst10UnassignIDEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
0000000000027e38	sub	sp, sp, #0x60
0000000000027e3c	stp	x24, x23, [sp, #0x20]
0000000000027e40	stp	x22, x21, [sp, #0x30]
0000000000027e44	stp	x20, x19, [sp, #0x40]
0000000000027e48	stp	x29, x30, [sp, #0x50]
0000000000027e4c	add	x29, sp, #0x50
0000000000027e50	mov	x19, x1
0000000000027e54	mov	x20, x0
0000000000027e58	mov	w22, #0x1
0000000000027e5c	add	x0, sp, #0x8
0000000000027e60	mov	x1, x20
0000000000027e64	mov	w2, #0x20
0000000000027e68	mov	w3, #0x1
0000000000027e6c	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
0000000000027e70	mov	w23, #0x0
0000000000027e74	mov	w24, #0x3e
0000000000027e78	tbnz	w24, #0x0, 0x27e8c
0000000000027e7c	mov	x8, x24
0000000000027e80	lsr	w24, w24, #1
0000000000027e84	add	w23, w23, #0x1
0000000000027e88	tbz	w8, #0x1, 0x27e7c
0000000000027e8c	lsl	w1, w22, w23
0000000000027e90	mov	x0, x20
0000000000027e94	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
0000000000027e98	mov	x21, x0
0000000000027e9c	bl	__ZNK9MolDBFile6IsOpenEv
0000000000027ea0	cbz	w0, 0x27eb0
0000000000027ea4	mov	x0, x21
0000000000027ea8	mov	x1, x19
0000000000027eac	bl	__ZN7Keyfile9DeleteKeyEi
0000000000027eb0	lsr	w8, w24, #1
0000000000027eb4	add	w23, w23, #0x1
0000000000027eb8	cmp	w24, #0x1
0000000000027ebc	mov	x24, x8
0000000000027ec0	b.hi	0x27e78
0000000000027ec4	add	x0, sp, #0x8
0000000000027ec8	bl	__ZN9MolDBLockD1Ev
0000000000027ecc	ldp	x29, x30, [sp, #0x50]
0000000000027ed0	ldp	x20, x19, [sp, #0x40]
0000000000027ed4	ldp	x22, x21, [sp, #0x30]
0000000000027ed8	ldp	x24, x23, [sp, #0x20]
0000000000027edc	add	sp, sp, #0x60
0000000000027ee0	ret
0000000000027ee4	mov	x19, x0
0000000000027ee8	add	x0, sp, #0x8
0000000000027eec	bl	__ZN9MolDBLockD1Ev
0000000000027ef0	mov	x0, x19
0000000000027ef4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::GetVersion(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9MolDB_Mst10GetVersionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000029a10	sub	sp, sp, #0x170
0000000000029a14	stp	x20, x19, [sp, #0x150]
0000000000029a18	stp	x29, x30, [sp, #0x160]
0000000000029a1c	add	x29, sp, #0x160
0000000000029a20	mov	x19, x0
0000000000029a24	add	x0, sp, #0x18
0000000000029a28	bl	__ZN7MstfileC1Ev
0000000000029a2c	stp	xzr, xzr, [sp, #0x8]
0000000000029a30	add	x0, sp, #0x8
0000000000029a34	mov	x1, #0x0
0000000000029a38	mov	x2, #0x0
0000000000029a3c	bl	__ZN11MstSecurityC2EPKcS1_
0000000000029a40	adrp	x8, 2428 ; 0x9a5000
0000000000029a44	add	x8, x8, #0xbc8
0000000000029a48	add	x8, x8, #0x10
0000000000029a4c	str	x8, [sp, #0x8]
0000000000029a50	add	x0, sp, #0x18
0000000000029a54	add	x4, sp, #0x8
0000000000029a58	mov	x1, x19
0000000000029a5c	mov	w2, #0x1
0000000000029a60	mov	w3, #0x0
0000000000029a64	bl	__ZN7Mstfile11OpenMstfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbRK11MstSecurity
0000000000029a68	add	x0, sp, #0x8
0000000000029a6c	bl	__ZN11MstSecurityD2Ev
0000000000029a70	ldrh	w19, [sp, #0x60]
0000000000029a74	add	x0, sp, #0x18
0000000000029a78	bl	__ZN7MstfileD1Ev
0000000000029a7c	mov	x0, x19
0000000000029a80	ldp	x29, x30, [sp, #0x160]
0000000000029a84	ldp	x20, x19, [sp, #0x150]
0000000000029a88	add	sp, sp, #0x170
0000000000029a8c	ret
0000000000029a90	mov	x19, x0
0000000000029a94	add	x0, sp, #0x8
0000000000029a98	bl	__ZN11MstSecurityD2Ev
0000000000029a9c	b	0x29aa4
0000000000029aa0	mov	x19, x0
0000000000029aa4	mov	x0, x19
0000000000029aa8	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000029aac	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000029ab0	mov	w19, #0x0
0000000000029ab4	b	0x29a74
0000000000029ab8	mov	x19, x0
0000000000029abc	add	x0, sp, #0x18
0000000000029ac0	bl	__ZN7MstfileD1Ev
0000000000029ac4	mov	x0, x19
0000000000029ac8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::SuppressNormalization(bool)`

- **符号原名**：`__ZN9MolDB_Mst21SuppressNormalizationEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000029c40	sub	sp, sp, #0xb0
0000000000029c44	stp	x20, x19, [sp, #0x90]
0000000000029c48	stp	x29, x30, [sp, #0xa0]
0000000000029c4c	add	x29, sp, #0xa0
0000000000029c50	mov	x20, x1
0000000000029c54	mov	x19, x0
0000000000029c58	sub	x0, x29, #0x30
0000000000029c5c	mov	x1, x19
0000000000029c60	mov	w2, #0x20
0000000000029c64	mov	w3, #0x1
0000000000029c68	bl	__ZN9MolDBLockC1EP5MolDBPP5ccErrb
0000000000029c6c	ldr	x8, [x19, #0x68]
0000000000029c70	add	x1, x8, #0xb0
0000000000029c74	mov	x0, sp
0000000000029c78	bl	__ZN7Mstfile10ParametersC1ERKS0_
0000000000029c7c	strb	w20, [sp, #0x1]
0000000000029c80	ldr	x0, [x19, #0x68]
0000000000029c84	mov	x19, sp
0000000000029c88	mov	x1, sp
0000000000029c8c	bl	__ZN7Mstfile13SetParametersERKNS_10ParametersE
0000000000029c90	add	x8, x19, #0x58
0000000000029c94	stur	x8, [x29, #-0x18]
0000000000029c98	sub	x0, x29, #0x18
0000000000029c9c	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000029ca0	ldrsb	w8, [sp, #0x4f]
0000000000029ca4	tbz	w8, #0x1f, 0x29cb0
0000000000029ca8	ldr	x0, [sp, #0x38]
0000000000029cac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000029cb0	ldrsb	w8, [sp, #0x37]
0000000000029cb4	tbz	w8, #0x1f, 0x29cc0
0000000000029cb8	ldr	x0, [sp, #0x20]
0000000000029cbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000029cc0	sub	x0, x29, #0x30
0000000000029cc4	bl	__ZN9MolDBLockD1Ev
0000000000029cc8	ldp	x29, x30, [sp, #0xa0]
0000000000029ccc	ldp	x20, x19, [sp, #0x90]
0000000000029cd0	add	sp, sp, #0xb0
0000000000029cd4	ret
0000000000029cd8	mov	x19, x0
0000000000029cdc	mov	x0, sp
0000000000029ce0	bl	__ZN7Mstfile10ParametersD1Ev
0000000000029ce4	b	0x29cec
0000000000029ce8	mov	x19, x0
0000000000029cec	sub	x0, x29, #0x30
0000000000029cf0	bl	__ZN9MolDBLockD1Ev
0000000000029cf4	mov	x0, x19
0000000000029cf8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::Lock()`

- **符号原名**：`__ZN9MolDB_Mst4LockEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000026870	stp	x24, x23, [sp, #-0x40]!
0000000000026874	stp	x22, x21, [sp, #0x10]
0000000000026878	stp	x20, x19, [sp, #0x20]
000000000002687c	stp	x29, x30, [sp, #0x30]
0000000000026880	add	x29, sp, #0x30
0000000000026884	mov	x19, x0
0000000000026888	mov	w21, #0x0
000000000002688c	mov	w23, #0x7f
0000000000026890	mov	w22, #0x1
0000000000026894	tbnz	w23, #0x0, 0x268a8
0000000000026898	mov	x8, x23
000000000002689c	lsr	w23, w23, #1
00000000000268a0	add	w21, w21, #0x1
00000000000268a4	tbz	w8, #0x1, 0x26898
00000000000268a8	lsl	w1, w22, w21
00000000000268ac	mov	x0, x19
00000000000268b0	bl	__ZN9MolDB_Mst16GetSomeMolDBfileE11mstFileType
00000000000268b4	mov	x20, x0
00000000000268b8	bl	__ZNK9MolDBFile6IsOpenEv
00000000000268bc	cbz	w0, 0x268c8
00000000000268c0	mov	x0, x20
00000000000268c4	bl	__ZN9MolDBFile4LockEv
00000000000268c8	lsr	w8, w23, #1
00000000000268cc	add	w21, w21, #0x1
00000000000268d0	cmp	w23, #0x1
00000000000268d4	mov	x23, x8
00000000000268d8	b.hi	0x26894
00000000000268dc	ldp	x29, x30, [sp, #0x30]
00000000000268e0	ldp	x20, x19, [sp, #0x20]
00000000000268e4	ldp	x22, x21, [sp, #0x10]
00000000000268e8	ldp	x24, x23, [sp], #0x40
00000000000268ec	ret
00000000000268f0	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000268f4	ldr	x8, [x19]
00000000000268f8	ldr	x8, [x8, #0x50]
00000000000268fc	mov	x0, x19
0000000000026900	blr	x8
0000000000026904	bl	0x889328 ; symbol stub for: ___cxa_rethrow
0000000000026908	brk	#0x1
000000000002690c	mov	x19, x0
0000000000026910	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000026914	mov	x0, x19
0000000000026918	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000002691c	bl	___clang_call_terminate
```

### `MolDB_Mst::SetBytesPerCoordinate(int)`

- **符号原名**：`__ZN9MolDB_Mst21SetBytesPerCoordinateEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
0000000000027ef8	sub	sp, sp, #0xb0
0000000000027efc	stp	x22, x21, [sp, #0x80]
0000000000027f00	stp	x20, x19, [sp, #0x90]
0000000000027f04	stp	x29, x30, [sp, #0xa0]
0000000000027f08	add	x29, sp, #0xa0
0000000000027f0c	mov	x19, x1
0000000000027f10	mov	x20, x0
0000000000027f14	ldr	x8, [x0, #0x68]
0000000000027f18	add	x1, x8, #0xb0
0000000000027f1c	add	x21, sp, #0x8
0000000000027f20	add	x0, sp, #0x8
0000000000027f24	bl	__ZN7Mstfile10ParametersC1ERKS0_
0000000000027f28	str	w19, [sp, #0xc]
0000000000027f2c	ldr	x0, [x20, #0x68]
0000000000027f30	add	x1, sp, #0x8
0000000000027f34	bl	__ZN7Mstfile13SetParametersERKNS_10ParametersE
0000000000027f38	add	x8, x21, #0x58
0000000000027f3c	stur	x8, [x29, #-0x28]
0000000000027f40	sub	x0, x29, #0x28
0000000000027f44	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000027f48	ldrsb	w8, [sp, #0x57]
0000000000027f4c	tbz	w8, #0x1f, 0x27f58
0000000000027f50	ldr	x0, [sp, #0x40]
0000000000027f54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000027f58	ldrsb	w8, [sp, #0x3f]
0000000000027f5c	tbz	w8, #0x1f, 0x27f68
0000000000027f60	ldr	x0, [sp, #0x28]
0000000000027f64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000027f68	ldp	x29, x30, [sp, #0xa0]
0000000000027f6c	ldp	x20, x19, [sp, #0x90]
0000000000027f70	ldp	x22, x21, [sp, #0x80]
0000000000027f74	add	sp, sp, #0xb0
0000000000027f78	ret
0000000000027f7c	mov	x19, x0
0000000000027f80	add	x0, sp, #0x8
0000000000027f84	bl	__ZN7Mstfile10ParametersD1Ev
0000000000027f88	mov	x0, x19
0000000000027f8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::DeleteFiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN9MolDB_Mst11DeleteFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000026024	stp	x24, x23, [sp, #-0x40]!
0000000000026028	stp	x22, x21, [sp, #0x10]
000000000002602c	stp	x20, x19, [sp, #0x20]
0000000000026030	stp	x29, x30, [sp, #0x30]
0000000000026034	add	x29, sp, #0x30
0000000000026038	mov	x19, x1
000000000002603c	mov	x20, x0
0000000000026040	mov	w21, #0x0
0000000000026044	mov	w22, #0x307f
0000000000026048	mov	w23, #0x1
000000000002604c	cbz	w22, 0x26098
0000000000026050	tbnz	w22, #0x0, 0x26064
0000000000026054	mov	x8, x22
0000000000026058	lsr	w22, w22, #1
000000000002605c	add	w21, w21, #0x1
0000000000026060	tbz	w8, #0x1, 0x26054
0000000000026064	lsl	w0, w23, w21
0000000000026068	lsr	w22, w22, #1
000000000002606c	add	w21, w21, #0x1
0000000000026070	mov	x1, x20
0000000000026074	mov	x2, x19
0000000000026078	bl	__ZN9MolDBFile6DeleteE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPP5ccErr
000000000002607c	tbnz	w0, #0x0, 0x2604c
0000000000026080	mov	w0, #0x0
0000000000026084	ldp	x29, x30, [sp, #0x30]
0000000000026088	ldp	x20, x19, [sp, #0x20]
000000000002608c	ldp	x22, x21, [sp, #0x10]
0000000000026090	ldp	x24, x23, [sp], #0x40
0000000000026094	ret
0000000000026098	mov	w0, #0x2
000000000002609c	mov	x1, x20
00000000000260a0	mov	x2, x19
00000000000260a4	ldp	x29, x30, [sp, #0x30]
00000000000260a8	ldp	x20, x19, [sp, #0x20]
00000000000260ac	ldp	x22, x21, [sp, #0x10]
00000000000260b0	ldp	x24, x23, [sp], #0x40
00000000000260b4	b	__ZN9MolDBFile6DeleteE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPP5ccErr
```

### `MolDB_Mst::GetVersionString(Tristate) const`

- **符号原名**：`__ZNK9MolDB_Mst16GetVersionStringE8Tristate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
0000000000024f88	sub	sp, sp, #0x50
0000000000024f8c	stp	x22, x21, [sp, #0x20]
0000000000024f90	stp	x20, x19, [sp, #0x30]
0000000000024f94	stp	x29, x30, [sp, #0x40]
0000000000024f98	add	x29, sp, #0x40
0000000000024f9c	mov	x19, x1
0000000000024fa0	mov	x20, x8
0000000000024fa4	ldr	x8, [x0]
0000000000024fa8	ldr	x8, [x8, #0x70]
0000000000024fac	blr	x8
0000000000024fb0	add	x21, sp, #0x8
0000000000024fb4	add	x8, sp, #0x8
0000000000024fb8	mov	x1, x19
0000000000024fbc	bl	__ZN9MolDBFile19GetCfwVersionStringEt8Tristate
0000000000024fc0	ldrsb	w8, [sp, #0x1f]
0000000000024fc4	ldr	x9, [sp, #0x8]
0000000000024fc8	cmp	w8, #0x0
0000000000024fcc	csel	x1, x9, x21, lt
0000000000024fd0	mov	x0, x20
0000000000024fd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000024fd8	ldrsb	w8, [sp, #0x1f]
0000000000024fdc	tbz	w8, #0x1f, 0x24fe8
0000000000024fe0	ldr	x0, [sp, #0x8]
0000000000024fe4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000024fe8	ldp	x29, x30, [sp, #0x40]
0000000000024fec	ldp	x20, x19, [sp, #0x30]
0000000000024ff0	ldp	x22, x21, [sp, #0x20]
0000000000024ff4	add	sp, sp, #0x50
0000000000024ff8	ret
0000000000024ffc	mov	x19, x0
0000000000025000	ldrsb	w8, [sp, #0x1f]
0000000000025004	tbz	w8, #0x1f, 0x25010
0000000000025008	ldr	x0, [sp, #0x8]
000000000002500c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000025010	mov	x0, x19
0000000000025014	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDB_Mst::RenameFiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN9MolDB_Mst11RenameFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000002b0e8	stp	x26, x25, [sp, #-0x50]!
000000000002b0ec	stp	x24, x23, [sp, #0x10]
000000000002b0f0	stp	x22, x21, [sp, #0x20]
000000000002b0f4	stp	x20, x19, [sp, #0x30]
000000000002b0f8	stp	x29, x30, [sp, #0x40]
000000000002b0fc	add	x29, sp, #0x40
000000000002b100	mov	x19, x2
000000000002b104	mov	x20, x1
000000000002b108	mov	x21, x0
000000000002b10c	mov	w22, #0x0
000000000002b110	mov	w25, #0x307f
000000000002b114	mov	w23, #0x1
000000000002b118	mov	x24, x25
000000000002b11c	cbz	w25, 0x2b158
000000000002b120	mov	x8, x24
000000000002b124	tbnz	w24, #0x0, 0x2b138
000000000002b128	mov	x9, x8
000000000002b12c	lsr	w8, w8, #1
000000000002b130	add	w22, w22, #0x1
000000000002b134	tbz	w9, #0x1, 0x2b128
000000000002b138	lsl	w0, w23, w22
000000000002b13c	lsr	w25, w8, #1
000000000002b140	add	w22, w22, #0x1
000000000002b144	mov	x1, x21
000000000002b148	mov	x2, x20
000000000002b14c	mov	x3, x19
000000000002b150	bl	__ZN9MolDBFile6RenameE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_PP5ccErr
000000000002b154	tbnz	w0, #0x0, 0x2b118
000000000002b158	cmp	w24, #0x0
000000000002b15c	cset	w0, eq
000000000002b160	ldp	x29, x30, [sp, #0x40]
000000000002b164	ldp	x20, x19, [sp, #0x30]
000000000002b168	ldp	x22, x21, [sp, #0x20]
000000000002b16c	ldp	x24, x23, [sp, #0x10]
000000000002b170	ldp	x26, x25, [sp], #0x50
000000000002b174	ret
```


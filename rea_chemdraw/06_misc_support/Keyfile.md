# 类反汇编规范：`Keyfile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：39

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Keyfile::Keyfile()` | 56 | Complex |
| `Keyfile::~Keyfile()` | 17 | Medium |
| `Keyfile::~Keyfile()` | 1 | Trivial/Inline |
| `Keyfile::~Keyfile()` | 1 | Trivial/Inline |
| `Keyfile::InitType()` | 29 | Medium |
| `Keyfile::SetScreenParameters(ScreenParameters const&)` | 2 | Trivial/Inline |
| `Keyfile::CreateKeyfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const*)` | 64 | Complex |
| `Keyfile::LoadFromTemplateFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 42 | Complex |
| `Keyfile::InitKeyHeader()` | 184 | Complex |
| `Keyfile::SetVersion_mdbf(unsigned short)` | 37 | Complex |
| `Keyfile::Open_mdbf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, bool, bool)` | 19 | Medium |
| `Keyfile::ReadKeyHeader()` | 290 | Complex |
| `Keyfile::GetKey(int, bool) const` | 35 | Complex |
| `Keyfile::CheckSlotInRange(int, int) const` | 23 | Medium |
| `Keyfile::CheckBufNeedsReread() const` | 22 | Medium |
| `Keyfile::PosnToKey(int) const` | 48 | Complex |
| `Keyfile::NumKeys() const` | 27 | Medium |
| `Keyfile::IsEmpty() const` | 28 | Medium |
| `Keyfile::PutKey(int, MolKey&)` | 245 | Complex |
| `Keyfile::PadWithZeros(int)` | 26 | Medium |
| `Keyfile::ZeroKey(int, bool, bool, bool)` | 68 | Complex |
| `Keyfile::IsRelevantFile() const` | 1 | Trivial/Inline |
| `Keyfile::LogStatistics(ccMoleculeOrReaction const*, MolKey const*, ccScreen const*)` | 339 | Complex |
| `Keyfile::DeleteKey(int)` | 23 | Medium |
| `Keyfile::GetTemplateFilename(unsigned short, mstFileType)` | 122 | Complex |
| `Keyfile::LoadFromTemplateFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, mstFileType, ScreenParameters&)` | 163 | Complex |
| `Keyfile::StoreToTemplateFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ScreenParameters const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, ccErr**)` | 209 | Complex |
| `Keyfile::StoreToTemplateFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, ccErr**) const` | 4 | Trivial/Inline |
| `Keyfile::InsertOrExciseRecords(int, int, bool, ccErr**)` | 73 | Complex |
| `Keyfile::ReadWriteHeaderMarker(char const*, bool, unsigned short)` | 37 | Complex |
| `Keyfile::WriteStatistics()` | 31 | Medium |
| `Keyfile::SetStatistics(mstStatistics const&)` | 51 | Complex |
| `Keyfile::FindAvailSlot(bool, bool*) const` | 25 | Medium |
| `Keyfile::FindNextDeletedSlot(int) const` | 43 | Complex |
| `Keyfile::ReadBuf(long long) const` | 35 | Complex |
| `Keyfile::UpdateReactionStatistics(unsigned int)` | 65 | Complex |
| `Keyfile::UpdateBitscreenStatistics(MolKey const&, ccScreen const*)` | 73 | Complex |
| `Keyfile::ComputeScreenForRegistration(ccMoleculeOrReaction const&, unsigned int) const` | 34 | Complex |
| `Keyfile::ComputeScreenAndPutKey(int, ccMoleculeOrReaction const&, MolKey&, bool)` | 58 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Keyfile::LogStatistics(ccMoleculeOrReaction const*, MolKey const*, ccScreen const*)`

- **符号原名**：`__ZN7Keyfile13LogStatisticsEPK20ccMoleculeOrReactionPK6MolKeyPK8ccScreen`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：339 行

```asm
00000000005ec2d0	sub	sp, sp, #0xf0
00000000005ec2d4	stp	d11, d10, [sp, #0x70]
00000000005ec2d8	stp	d9, d8, [sp, #0x80]
00000000005ec2dc	stp	x28, x27, [sp, #0x90]
00000000005ec2e0	stp	x26, x25, [sp, #0xa0]
00000000005ec2e4	stp	x24, x23, [sp, #0xb0]
00000000005ec2e8	stp	x22, x21, [sp, #0xc0]
00000000005ec2ec	stp	x20, x19, [sp, #0xd0]
00000000005ec2f0	stp	x29, x30, [sp, #0xe0]
00000000005ec2f4	add	x29, sp, #0xe0
00000000005ec2f8	str	x2, [sp, #0x10]
00000000005ec2fc	ldrh	w8, [x0, #0x48]
00000000005ec300	cmp	w8, #0x1b
00000000005ec304	b.lo	0x5ec7f4
00000000005ec308	mov	x21, x1
00000000005ec30c	mov	x20, x0
00000000005ec310	ldr	x8, [x0, #0x4160]
00000000005ec314	ldr	w9, [x8]
00000000005ec318	add	w9, w9, #0x1
00000000005ec31c	str	w9, [x8]
00000000005ec320	ldr	x9, [sp, #0x10]
00000000005ec324	cbz	x9, 0x5ec340
00000000005ec328	ldr	x9, [sp, #0x10]
00000000005ec32c	ldrh	w9, [x9, #0x12]
00000000005ec330	tbz	w9, #0xc, 0x5ec340
00000000005ec334	ldr	w9, [x8, #0xc]
00000000005ec338	add	w9, w9, #0x1
00000000005ec33c	str	w9, [x8, #0xc]
00000000005ec340	cbz	x21, 0x5ec35c
00000000005ec344	ldr	x8, [x21]
00000000005ec348	ldr	x8, [x8, #0x128]
00000000005ec34c	mov	x0, x21
00000000005ec350	blr	x8
00000000005ec354	cbz	w0, 0x5ec36c
00000000005ec358	ldr	x8, [x20, #0x4160]
00000000005ec35c	ldr	w9, [x8, #0x8]
00000000005ec360	add	w9, w9, #0x1
00000000005ec364	str	w9, [x8, #0x8]
00000000005ec368	b	0x5ec7f4
00000000005ec36c	adrp	x1, 982 ; 0x9c2000
00000000005ec370	add	x1, x1, #0x98
00000000005ec374	adrp	x2, 984 ; 0x9c4000
00000000005ec378	add	x2, x2, #0x78
00000000005ec37c	mov	x0, x21
00000000005ec380	mov	x3, #0x0
00000000005ec384	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005ec388	cbz	x0, 0x5ec398
00000000005ec38c	ldr	w1, [x0, #0x110]
00000000005ec390	mov	x0, x20
00000000005ec394	bl	__ZN7Keyfile24UpdateReactionStatisticsEj
00000000005ec398	mov	x0, x21
00000000005ec39c	bl	__ZNK20ccMoleculeOrReaction15HasZCoordinatesEv
00000000005ec3a0	cbz	w0, 0x5ec3b4
00000000005ec3a4	ldr	x8, [x20, #0x4160]
00000000005ec3a8	ldr	w9, [x8, #0x50]
00000000005ec3ac	add	w9, w9, #0x1
00000000005ec3b0	str	w9, [x8, #0x50]
00000000005ec3b4	ldr	x8, [x21]
00000000005ec3b8	ldr	x8, [x8, #0xd0]
00000000005ec3bc	mov	x0, x21
00000000005ec3c0	mov	x1, #0x0
00000000005ec3c4	blr	x8
00000000005ec3c8	cbz	x0, 0x5ec7f4
00000000005ec3cc	mov	x22, x0
00000000005ec3d0	adrp	x8, 892 ; 0x968000
00000000005ec3d4	ldr	d8, [x8, #0x978]
00000000005ec3d8	fmov	d9, #-0.50000000
00000000005ec3dc	fmov	d10, #0.50000000
00000000005ec3e0	fmov	d11, #10.00000000
00000000005ec3e4	str	x21, [sp, #0x8]
00000000005ec3e8	ldrh	w8, [x20, #0x48]
00000000005ec3ec	cmp	w8, #0x25
00000000005ec3f0	b.lo	0x5ec7d8
00000000005ec3f4	mov	x0, x22
00000000005ec3f8	mov	w1, #0x20
00000000005ec3fc	mov	w2, #0x10
00000000005ec400	mov	w3, #0x0
00000000005ec404	mov	x4, #0x0
00000000005ec408	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005ec40c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005ec410	ldr	w27, [x0, #0x48]
00000000005ec414	cmp	w27, #0x1
00000000005ec418	b.lt	0x5ec554
00000000005ec41c	mov	w28, #0x0
00000000005ec420	mov	w23, #0x0
00000000005ec424	mov	x0, x22
00000000005ec428	mov	w1, #0x20
00000000005ec42c	mov	w2, #0x10
00000000005ec430	mov	w3, #0x0
00000000005ec434	mov	x4, #0x0
00000000005ec438	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005ec43c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005ec440	add	x0, x0, #0x18
00000000005ec444	mov	x1, x23
00000000005ec448	bl	__ZNK10ccSetArrayixEi
00000000005ec44c	mov	x24, x0
00000000005ec450	ldr	w0, [x0, #0x54]
00000000005ec454	tbz	w0, #0x1f, 0x5ec464
00000000005ec458	mov	x0, x24
00000000005ec45c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005ec460	str	w0, [x24, #0x54]
00000000005ec464	ldr	x8, [x20, #0x4160]
00000000005ec468	ldp	w9, w10, [x8, #0x48]
00000000005ec46c	add	w9, w9, w0
00000000005ec470	madd	w10, w0, w0, w10
00000000005ec474	stp	w9, w10, [x8, #0x48]
00000000005ec478	ldrh	w8, [x20, #0x48]
00000000005ec47c	cmp	w8, #0x3d
00000000005ec480	b.lo	0x5ec544
00000000005ec484	mov	x0, x24
00000000005ec488	mov	w1, #-0x1
00000000005ec48c	bl	__ZNK5ccSet7NextMemEi
00000000005ec490	cmn	w0, #0x1
00000000005ec494	b.eq	0x5ec518
00000000005ec498	mov	x25, x0
00000000005ec49c	mov	w21, #0x0
00000000005ec4a0	mov	w19, #0x0
00000000005ec4a4	ldr	x8, [x22]
00000000005ec4a8	ldr	x8, [x8, #0x198]
00000000005ec4ac	mov	x0, x22
00000000005ec4b0	mov	x1, x25
00000000005ec4b4	blr	x8
00000000005ec4b8	ldr	w26, [x0, #0x14]
00000000005ec4bc	sub	w8, w26, #0x1
00000000005ec4c0	cmp	w8, #0x75
00000000005ec4c4	b.hi	0x5ec4fc
00000000005ec4c8	bl	__Z11csGetPTablev
00000000005ec4cc	mov	x1, x26
00000000005ec4d0	bl	__ZNK2cs15csPeriodicTable9GetWeightEi
00000000005ec4d4	fcmp	d0, #0.0
00000000005ec4d8	fcsel	d1, d10, d9, gt
00000000005ec4dc	fadd	d0, d0, d1
00000000005ec4e0	fcvtzs	w8, d0
00000000005ec4e4	add	w19, w19, w8
00000000005ec4e8	mov	x0, x22
00000000005ec4ec	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005ec4f0	ldr	x8, [x0, #0x60]
00000000005ec4f4	ldrb	w8, [x8, w25, sxtw]
00000000005ec4f8	add	w21, w21, w8, lsr #4
00000000005ec4fc	mov	x0, x24
00000000005ec500	mov	x1, x25
00000000005ec504	bl	__ZNK5ccSet7NextMemEi
00000000005ec508	mov	x25, x0
00000000005ec50c	cmn	w0, #0x1
00000000005ec510	b.ne	0x5ec4a4
00000000005ec514	b	0x5ec520
00000000005ec518	mov	w19, #0x0
00000000005ec51c	mov	w21, #0x0
00000000005ec520	scvtf	d0, w21
00000000005ec524	fmul	d0, d0, d8
00000000005ec528	fcmp	d0, #0.0
00000000005ec52c	fcsel	d1, d10, d9, gt
00000000005ec530	fadd	d0, d0, d1
00000000005ec534	fcvtzs	w8, d0
00000000005ec538	add	w8, w19, w8
00000000005ec53c	cmp	w8, w28
00000000005ec540	csel	w28, w8, w28, gt
00000000005ec544	add	w23, w23, #0x1
00000000005ec548	cmp	w23, w27
00000000005ec54c	b.ne	0x5ec424
00000000005ec550	b	0x5ec558
00000000005ec554	mov	w28, #0x0
00000000005ec558	ldr	x8, [x20, #0x4160]
00000000005ec55c	ldp	w9, w10, [x8, #0x40]
00000000005ec560	add	w9, w9, w27
00000000005ec564	madd	w10, w27, w27, w10
00000000005ec568	stp	w9, w10, [x8, #0x40]
00000000005ec56c	ldrh	w9, [x20, #0x48]
00000000005ec570	cmp	w9, #0x3c
00000000005ec574	b.ls	0x5ec5a8
00000000005ec578	scvtf	d0, w28
00000000005ec57c	fdiv	d0, d0, d11
00000000005ec580	fcmp	d0, #0.0
00000000005ec584	fcsel	d1, d10, d9, gt
00000000005ec588	fadd	d0, d0, d1
00000000005ec58c	fcvtzs	w9, d0
00000000005ec590	ldp	w10, w11, [x8, #0x84]
00000000005ec594	add	w10, w10, w9
00000000005ec598	madd	w9, w9, w9, w11
00000000005ec59c	stp	w10, w9, [x8, #0x84]
00000000005ec5a0	ldr	x21, [sp, #0x8]
00000000005ec5a4	b	0x5ec5b4
00000000005ec5a8	cmp	w9, #0x2d
00000000005ec5ac	ldr	x21, [sp, #0x8]
00000000005ec5b0	b.lo	0x5ec7d8
00000000005ec5b4	mov	x0, x22
00000000005ec5b8	bl	__ZNK10ccMolecule9GetStereoEv
00000000005ec5bc	ldr	w8, [x0, #0x88]
00000000005ec5c0	cmn	w8, #0x1
00000000005ec5c4	b.eq	0x5ec5d8
00000000005ec5c8	ldr	x8, [x20, #0x4160]
00000000005ec5cc	ldr	w9, [x8, #0x54]
00000000005ec5d0	add	w9, w9, #0x1
00000000005ec5d4	str	w9, [x8, #0x54]
00000000005ec5d8	mov	x0, x22
00000000005ec5dc	bl	__ZNK10ccMolecule9GetStereoEv
00000000005ec5e0	ldr	w8, [x0, #0x218]
00000000005ec5e4	cmn	w8, #0x1
00000000005ec5e8	b.eq	0x5ec5fc
00000000005ec5ec	ldr	x8, [x20, #0x4160]
00000000005ec5f0	ldr	w9, [x8, #0x58]
00000000005ec5f4	add	w9, w9, #0x1
00000000005ec5f8	str	w9, [x8, #0x58]
00000000005ec5fc	ldrh	w8, [x20, #0x48]
00000000005ec600	cmp	w8, #0x30
00000000005ec604	b.lo	0x5ec7d8
00000000005ec608	ldr	x8, [x22]
00000000005ec60c	ldr	x8, [x8, #0xb0]
00000000005ec610	mov	x0, x22
00000000005ec614	mov	x1, #0x0
00000000005ec618	mov	x2, #0x0
00000000005ec61c	blr	x8
00000000005ec620	cmn	w0, #0x1
00000000005ec624	b.eq	0x5ec654
00000000005ec628	ldr	x8, [x20, #0x4160]
00000000005ec62c	ldr	w9, [x8, #0x5c]
00000000005ec630	add	w9, w9, #0x1
00000000005ec634	str	w9, [x8, #0x5c]
00000000005ec638	mov	x0, x22
00000000005ec63c	bl	__ZNK20ccMoleculeOrReaction15HasZCoordinatesEv
00000000005ec640	cbz	w0, 0x5ec654
00000000005ec644	ldr	x8, [x20, #0x4160]
00000000005ec648	ldr	w9, [x8, #0x60]
00000000005ec64c	add	w9, w9, #0x1
00000000005ec650	str	w9, [x8, #0x60]
00000000005ec654	mov	x0, x22
00000000005ec658	bl	__ZNK10ccMolecule5GetPDEv
00000000005ec65c	mov	x23, x0
00000000005ec660	mov	x0, x22
00000000005ec664	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000005ec668	mov	x24, x0
00000000005ec66c	ldr	w8, [x23, #0x548]
00000000005ec670	cmn	w8, #0x1
00000000005ec674	b.eq	0x5ec688
00000000005ec678	ldr	x8, [x20, #0x4160]
00000000005ec67c	ldr	w9, [x8, #0x64]
00000000005ec680	add	w9, w9, #0x1
00000000005ec684	str	w9, [x8, #0x64]
00000000005ec688	ldr	w8, [x23, #0x910]
00000000005ec68c	cmn	w8, #0x1
00000000005ec690	b.eq	0x5ec6a4
00000000005ec694	ldr	x8, [x20, #0x4160]
00000000005ec698	ldr	w9, [x8, #0x68]
00000000005ec69c	add	w9, w9, #0x1
00000000005ec6a0	str	w9, [x8, #0x68]
00000000005ec6a4	ldr	w8, [x23, #0x968]
00000000005ec6a8	cmn	w8, #0x1
00000000005ec6ac	b.eq	0x5ec6fc
00000000005ec6b0	ldr	x8, [x20, #0x4160]
00000000005ec6b4	ldr	w9, [x8, #0x70]
; ... (truncated 89 instructions)
```

### `Keyfile::ReadKeyHeader()`

- **符号原名**：`__ZN7Keyfile13ReadKeyHeaderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：290 行

```asm
00000000005eb61c	sub	sp, sp, #0xf0
00000000005eb620	stp	x24, x23, [sp, #0xb0]
00000000005eb624	stp	x22, x21, [sp, #0xc0]
00000000005eb628	stp	x20, x19, [sp, #0xd0]
00000000005eb62c	stp	x29, x30, [sp, #0xe0]
00000000005eb630	add	x29, sp, #0xe0
00000000005eb634	mov	x19, x0
00000000005eb638	mov	w8, #0x4158
00000000005eb63c	add	x21, x0, x8
00000000005eb640	ldr	x8, [x0]
00000000005eb644	ldr	x8, [x8, #0x10]
00000000005eb648	blr	x8
00000000005eb64c	str	wzr, [x21, #0x4]
00000000005eb650	ldr	x8, [x19, #0x4160]
00000000005eb654	str	x8, [x19, #0x4168]
00000000005eb658	str	wzr, [x21, #0x20]
00000000005eb65c	ldrh	w2, [x19, #0x48]
00000000005eb660	cmp	w2, #0x17
00000000005eb664	b.hi	0x5eb6a0
00000000005eb668	mov	x1, x0
00000000005eb66c	add	x0, sp, #0x60
00000000005eb670	mov	w3, #0x0
00000000005eb674	mov	w4, #-0x1
00000000005eb678	mov	w5, #0x0
00000000005eb67c	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000005eb680	add	x19, x19, #0x88
00000000005eb684	add	x1, sp, #0x60
00000000005eb688	mov	x0, x19
00000000005eb68c	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000005eb690	mov	x0, x19
00000000005eb694	bl	__ZNK6MolKey13Width_InBytesEv
00000000005eb698	str	w0, [x21]
00000000005eb69c	b	0x5eba0c
00000000005eb6a0	mov	x0, x19
00000000005eb6a4	mov	x1, #0x0
00000000005eb6a8	bl	__ZNK9MolDBFile4SeekEx
00000000005eb6ac	mov	w20, #0x3
00000000005eb6b0	add	x1, sp, #0x5d
00000000005eb6b4	mov	x0, x19
00000000005eb6b8	mov	w2, #0x3
00000000005eb6bc	mov	w3, #0x20
00000000005eb6c0	mov	x4, #0x0
00000000005eb6c4	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
00000000005eb6c8	ldurh	w8, [sp, #0x5d]
00000000005eb6cc	mov	w9, #0x4643
00000000005eb6d0	eor	w8, w8, w9
00000000005eb6d4	ldrb	w9, [sp, #0x5f]
00000000005eb6d8	mov	w10, #0x49
00000000005eb6dc	eor	w9, w9, w10
00000000005eb6e0	orr	w8, w8, w9
00000000005eb6e4	cbz	w8, 0x5eb744
00000000005eb6e8	ldr	x8, [x19]
00000000005eb6ec	ldr	x8, [x8, #0x30]
00000000005eb6f0	mov	x0, x19
00000000005eb6f4	blr	x8
00000000005eb6f8	ldrsb	w8, [x19, #0x47]
00000000005eb6fc	tbnz	w8, #0x1f, 0x5eb718
00000000005eb700	add	x8, x19, #0x30
00000000005eb704	ldr	q0, [x8]
00000000005eb708	str	q0, [sp, #0x60]
00000000005eb70c	ldr	x8, [x8, #0x10]
00000000005eb710	str	x8, [sp, #0x70]
00000000005eb714	b	0x5eb724
00000000005eb718	ldp	x1, x2, [x19, #0x30]
00000000005eb71c	add	x0, sp, #0x60
00000000005eb720	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005eb724	add	x1, sp, #0x60
00000000005eb728	mov	w0, #0xb86
00000000005eb72c	mov	w2, #0x0
00000000005eb730	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000005eb734	ldrsb	w8, [sp, #0x77]
00000000005eb738	tbz	w8, #0x1f, 0x5eb744
00000000005eb73c	ldr	x0, [sp, #0x60]
00000000005eb740	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eb744	str	w20, [x21, #0x4]
00000000005eb748	mov	w8, #0x5
00000000005eb74c	strh	w8, [sp, #0x5a]
00000000005eb750	ldrh	w8, [x19, #0x48]
00000000005eb754	cmp	w8, #0x2a
00000000005eb758	b.lo	0x5eb780
00000000005eb75c	add	x1, sp, #0x5a
00000000005eb760	mov	x0, x19
00000000005eb764	mov	w2, #0x2
00000000005eb768	mov	w3, #0x20
00000000005eb76c	mov	x4, #0x0
00000000005eb770	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
00000000005eb774	ldr	w8, [x21, #0x4]
00000000005eb778	add	w8, w8, #0x2
00000000005eb77c	str	w8, [x21, #0x4]
00000000005eb780	add	x0, sp, #0x60
00000000005eb784	mov	w1, #0x2
00000000005eb788	mov	w2, #0x0
00000000005eb78c	mov	w3, #0x0
00000000005eb790	mov	w4, #-0x1
00000000005eb794	mov	w5, #0x0
00000000005eb798	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000005eb79c	ldrh	w1, [sp, #0x5a]
00000000005eb7a0	add	x20, sp, #0x40
00000000005eb7a4	add	x0, sp, #0x40
00000000005eb7a8	mov	w2, #0x0
00000000005eb7ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000005eb7b0	ldrsb	w8, [sp, #0x57]
00000000005eb7b4	ldr	x9, [sp, #0x40]
00000000005eb7b8	cmp	w8, #0x0
00000000005eb7bc	csel	x1, x9, x20, lt
00000000005eb7c0	ldrh	w2, [sp, #0x5a]
00000000005eb7c4	mov	x0, x19
00000000005eb7c8	mov	w3, #0x20
00000000005eb7cc	mov	x4, #0x0
00000000005eb7d0	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
00000000005eb7d4	ldrsb	w8, [sp, #0x57]
00000000005eb7d8	ldr	x9, [sp, #0x40]
00000000005eb7dc	cmp	w8, #0x0
00000000005eb7e0	add	x8, sp, #0x40
00000000005eb7e4	csel	x8, x9, x8, lt
00000000005eb7e8	ldrh	w9, [sp, #0x5a]
00000000005eb7ec	mov	x22, sp
00000000005eb7f0	mov	w10, #0x1
00000000005eb7f4	adrp	x23, 994 ; 0x9cd000
00000000005eb7f8	add	x23, x23, #0x568
00000000005eb7fc	str	w10, [sp, #0x10]
00000000005eb800	add	x11, x23, #0x10
00000000005eb804	stp	x11, xzr, [sp]
00000000005eb808	strb	w10, [sp, #0x14]
00000000005eb80c	stp	x8, xzr, [sp, #0x18]
00000000005eb810	stp	x8, x8, [sp, #0x28]
00000000005eb814	add	x8, x8, x9
00000000005eb818	str	x8, [sp, #0x38]
00000000005eb81c	ldrh	w2, [x19, #0x48]
00000000005eb820	add	x0, sp, #0x60
00000000005eb824	mov	x1, sp
00000000005eb828	mov	w3, #0x10
00000000005eb82c	bl	__ZN16ScreenParameters9SerializeER14csBinaryStreamiPP5ccErr
00000000005eb830	tbz	w0, #0x0, 0x5eb884
00000000005eb834	ldrh	w8, [sp, #0x5a]
00000000005eb838	ldr	w9, [x21, #0x4]
00000000005eb83c	add	w8, w9, w8
00000000005eb840	str	w8, [x21, #0x4]
00000000005eb844	add	x0, sp, #0x60
00000000005eb848	bl	__ZNK16ScreenParameters7IsValidEv
00000000005eb84c	cbz	w0, 0x5eb884
00000000005eb850	ldrh	w8, [sp, #0x64]
00000000005eb854	ldrh	w9, [x19, #0x48]
00000000005eb858	cmp	w8, w9
00000000005eb85c	b.ne	0x5eb884
00000000005eb860	ldr	w20, [sp, #0x60]
00000000005eb864	ldr	x8, [x19]
00000000005eb868	ldr	x8, [x8, #0x10]
00000000005eb86c	mov	x0, x19
00000000005eb870	blr	x8
00000000005eb874	cmp	w20, w0
00000000005eb878	cset	w8, ne
00000000005eb87c	lsl	w24, w8, #1
00000000005eb880	b	0x5eb888
00000000005eb884	mov	w24, #0x2
00000000005eb888	add	x20, x22, #0x8
00000000005eb88c	add	x0, x22, #0x20
00000000005eb890	add	x8, x23, #0x10
00000000005eb894	str	x8, [sp]
00000000005eb898	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
00000000005eb89c	adrp	x8, 978 ; 0x9bd000
00000000005eb8a0	add	x8, x8, #0x9b8
00000000005eb8a4	add	x8, x8, #0x10
00000000005eb8a8	str	x8, [sp]
00000000005eb8ac	mov	x0, x20
00000000005eb8b0	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000005eb8b4	ldrsb	w8, [sp, #0x57]
00000000005eb8b8	tbnz	w8, #0x1f, 0x5eb8c4
00000000005eb8bc	cbnz	w24, 0x5eb9b0
00000000005eb8c0	b	0x5eb8d0
00000000005eb8c4	ldr	x0, [sp, #0x40]
00000000005eb8c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eb8cc	cbnz	w24, 0x5eb9b0
00000000005eb8d0	add	x20, x19, #0x88
00000000005eb8d4	add	x1, sp, #0x60
00000000005eb8d8	mov	x0, x20
00000000005eb8dc	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000005eb8e0	ldrh	w8, [x19, #0x48]
00000000005eb8e4	cmp	w8, #0x2b
00000000005eb8e8	b.ls	0x5eb91c
00000000005eb8ec	adrp	x1, 841 ; 0x934000
00000000005eb8f0	add	x1, x1, #0x32 ; literal pool for: "YYY"
00000000005eb8f4	mov	x0, x19
00000000005eb8f8	mov	w2, #0x1
00000000005eb8fc	mov	w3, #0x2c
00000000005eb900	bl	__ZN7Keyfile21ReadWriteHeaderMarkerEPKcbt
00000000005eb904	tbz	w0, #0x0, 0x5eb9b0
00000000005eb908	ldr	w8, [x21, #0x4]
00000000005eb90c	add	w9, w8, #0x3
00000000005eb910	str	w9, [x21, #0x4]
00000000005eb914	ldrh	w8, [x19, #0x48]
00000000005eb918	b	0x5eb920
00000000005eb91c	ldr	w9, [x21, #0x4]
00000000005eb920	str	w9, [x21]
00000000005eb924	cmp	w8, #0x1a
00000000005eb928	b.hi	0x5eb938
00000000005eb92c	mov	x0, x20
00000000005eb930	bl	__ZNK6MolKey13Width_InBytesEv
00000000005eb934	b	0x5eb698
00000000005eb938	mov	w8, #0x4160
00000000005eb93c	add	x0, x19, x8
00000000005eb940	add	x1, sp, #0x60
00000000005eb944	bl	__ZN13mstStatistics13BitscreenSizeERK16ScreenParameters
00000000005eb948	mov	w8, #0x64
00000000005eb94c	mov	w9, #0x16
00000000005eb950	ldp	w11, w10, [x21, #0x20]
00000000005eb954	cmp	w10, #0x2d
00000000005eb958	csel	w8, w9, w8, lt
00000000005eb95c	add	w8, w8, w11
00000000005eb960	lsl	w20, w8, #2
00000000005eb964	ldr	x8, [x19, #0x4160]
00000000005eb968	ldr	x9, [x19, #0x4168]
00000000005eb96c	cmp	x8, x9
00000000005eb970	csel	x1, xzr, x8, eq
00000000005eb974	sxtw	x2, w20
00000000005eb978	mov	x0, x19
00000000005eb97c	mov	w3, #0x20
00000000005eb980	mov	x4, #0x0
00000000005eb984	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
00000000005eb988	ldr	w8, [x21]
00000000005eb98c	add	w8, w8, w20
00000000005eb990	str	w8, [x21]
00000000005eb994	adrp	x1, 841 ; 0x934000
00000000005eb998	add	x1, x1, #0x36 ; literal pool for: "ZZZ"
00000000005eb99c	mov	x0, x19
00000000005eb9a0	mov	w2, #0x1
00000000005eb9a4	mov	w3, #0x2c
00000000005eb9a8	bl	__ZN7Keyfile21ReadWriteHeaderMarkerEPKcbt
00000000005eb9ac	tbnz	w0, #0x0, 0x5eba0c
00000000005eb9b0	ldr	x8, [x19]
00000000005eb9b4	ldr	x8, [x8, #0x30]
00000000005eb9b8	mov	x0, x19
00000000005eb9bc	blr	x8
00000000005eb9c0	ldrsb	w8, [x19, #0x47]
00000000005eb9c4	tbnz	w8, #0x1f, 0x5eb9e0
00000000005eb9c8	add	x8, x19, #0x30
00000000005eb9cc	ldr	q0, [x8]
00000000005eb9d0	str	q0, [sp]
00000000005eb9d4	ldr	x8, [x8, #0x10]
00000000005eb9d8	str	x8, [sp, #0x10]
00000000005eb9dc	b	0x5eb9ec
00000000005eb9e0	ldp	x1, x2, [x19, #0x30]
00000000005eb9e4	mov	x0, sp
00000000005eb9e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005eb9ec	mov	x1, sp
00000000005eb9f0	mov	w0, #0xb86
00000000005eb9f4	mov	w2, #0x0
00000000005eb9f8	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000005eb9fc	ldrsb	w8, [sp, #0x17]
00000000005eba00	tbz	w8, #0x1f, 0x5eba0c
; ... (truncated 40 instructions)
```

### `Keyfile::PutKey(int, MolKey&)`

- **符号原名**：`__ZN7Keyfile6PutKeyEiR6MolKey`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：245 行

```asm
00000000005ebd80	sub	sp, sp, #0x110
00000000005ebd84	stp	x26, x25, [sp, #0xc0]
00000000005ebd88	stp	x24, x23, [sp, #0xd0]
00000000005ebd8c	stp	x22, x21, [sp, #0xe0]
00000000005ebd90	stp	x20, x19, [sp, #0xf0]
00000000005ebd94	stp	x29, x30, [sp, #0x100]
00000000005ebd98	add	x29, sp, #0x100
00000000005ebd9c	mov	x20, x2
00000000005ebda0	mov	x19, x1
00000000005ebda4	mov	x21, x0
00000000005ebda8	bl	__ZNK7Keyfile7NumKeysEv
00000000005ebdac	subs	w23, w19, #0x1
00000000005ebdb0	b.lt	0x5ebdc0
00000000005ebdb4	add	w8, w0, #0x32
00000000005ebdb8	cmp	w8, w19
00000000005ebdbc	b.ge	0x5ebe98
00000000005ebdc0	cbnz	w19, 0x5ebdd0
00000000005ebdc4	ldrh	w8, [x21, #0x48]
00000000005ebdc8	cmp	w8, #0x18
00000000005ebdcc	b.lo	0x5ebe98
00000000005ebdd0	adrp	x1, 840 ; 0x933000
00000000005ebdd4	add	x1, x1, #0xfbb ; literal pool for: "Do it anyway"
00000000005ebdd8	sub	x0, x29, #0x60
00000000005ebddc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ebde0	sub	x1, x29, #0x60
00000000005ebde4	mov	w0, #0x8
00000000005ebde8	bl	__ZN5ccErr13SetButtonTextE10ccFlowTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000005ebdec	ldursb	w8, [x29, #-0x49]
00000000005ebdf0	tbz	w8, #0x1f, 0x5ebdfc
00000000005ebdf4	ldur	x0, [x29, #-0x60]
00000000005ebdf8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ebdfc	adrp	x1, 840 ; 0x933000
00000000005ebe00	add	x1, x1, #0xfc8 ; literal pool for: "Don't do it"
00000000005ebe04	sub	x0, x29, #0x60
00000000005ebe08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ebe0c	sub	x1, x29, #0x60
00000000005ebe10	mov	w0, #0x1
00000000005ebe14	bl	__ZN5ccErr13SetButtonTextE10ccFlowTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000005ebe18	ldursb	w8, [x29, #-0x49]
00000000005ebe1c	tbz	w8, #0x1f, 0x5ebe28
00000000005ebe20	ldur	x0, [x29, #-0x60]
00000000005ebe24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ebe28	mov	w0, #0x60
00000000005ebe2c	bl	0x889298 ; symbol stub for: __Znwm
00000000005ebe30	mov	x22, x0
00000000005ebe34	mov	x0, x21
00000000005ebe38	bl	__ZNK7Keyfile7NumKeysEv
00000000005ebe3c	stp	x19, x0, [sp]
00000000005ebe40	adrp	x1, 840 ; 0x933000
00000000005ebe44	add	x1, x1, #0xfd4 ; literal pool for: "Tried to write beyond end of database (%d vs %d)"
00000000005ebe48	mov	x0, x22
00000000005ebe4c	bl	__ZN5ccErrC1EPKcz
00000000005ebe50	mov	x0, x21
00000000005ebe54	bl	__ZNK7Keyfile7NumKeysEv
00000000005ebe58	cmp	w19, #0x1
00000000005ebe5c	b.lt	0x5ebe6c
00000000005ebe60	add	w8, w0, #0x3e8
00000000005ebe64	cmp	w8, w19
00000000005ebe68	b.ge	0x5ebe80
00000000005ebe6c	mov	w1, #0x1
00000000005ebe70	cbnz	w19, 0x5ebe84
00000000005ebe74	ldrh	w8, [x21, #0x48]
00000000005ebe78	cmp	w8, #0x17
00000000005ebe7c	b.hi	0x5ebe84
00000000005ebe80	mov	w1, #0x9
00000000005ebe84	mov	x0, x22
00000000005ebe88	mov	w2, #0x1
00000000005ebe8c	bl	__Z15ccShowAndDeleteP5ccErrj10ccFlowType
00000000005ebe90	cmp	w0, #0x1
00000000005ebe94	b.eq	0x5ec080
00000000005ebe98	ldrh	w8, [x21, #0x48]
00000000005ebe9c	adrp	x22, 1020 ; 0x9e7000
00000000005ebea0	add	x22, x22, #0xe84
00000000005ebea4	ldrh	w9, [x22]
00000000005ebea8	cmp	w8, w9
00000000005ebeac	b.hs	0x5ebff0
00000000005ebeb0	adrp	x1, 835 ; 0x92e000
00000000005ebeb4	add	x1, x1, #0x505 ; literal pool for: "Requested version = "
00000000005ebeb8	add	x0, sp, #0x48
00000000005ebebc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ebec0	ldrh	w0, [x21, #0x48]
00000000005ebec4	add	x24, sp, #0x30
00000000005ebec8	add	x8, sp, #0x30
00000000005ebecc	mov	x1, #0x0
00000000005ebed0	bl	__ZN2cs8NumToStrEiPKc
00000000005ebed4	ldrb	w8, [sp, #0x47]
00000000005ebed8	sxtb	w9, w8
00000000005ebedc	ldp	x10, x11, [sp, #0x30]
00000000005ebee0	cmp	w9, #0x0
00000000005ebee4	csel	x1, x10, x24, lt
00000000005ebee8	csel	x2, x11, x8, lt
00000000005ebeec	add	x0, sp, #0x48
00000000005ebef0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ebef4	ldr	q0, [x0]
00000000005ebef8	ldr	x8, [x0, #0x10]
00000000005ebefc	str	x8, [sp, #0x70]
00000000005ebf00	str	q0, [sp, #0x60]
00000000005ebf04	stp	xzr, xzr, [x0, #0x8]
00000000005ebf08	str	xzr, [x0]
00000000005ebf0c	adrp	x1, 835 ; 0x92e000
00000000005ebf10	add	x1, x1, #0x51a ; literal pool for: "; lowest available = "
00000000005ebf14	add	x0, sp, #0x60
00000000005ebf18	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005ebf1c	ldr	q0, [x0]
00000000005ebf20	ldr	x8, [x0, #0x10]
00000000005ebf24	str	x8, [sp, #0x90]
00000000005ebf28	str	q0, [sp, #0x80]
00000000005ebf2c	stp	xzr, xzr, [x0, #0x8]
00000000005ebf30	str	xzr, [x0]
00000000005ebf34	ldrh	w0, [x22]
00000000005ebf38	add	x22, sp, #0x18
00000000005ebf3c	add	x8, sp, #0x18
00000000005ebf40	mov	x1, #0x0
00000000005ebf44	bl	__ZN2cs8NumToStrEiPKc
00000000005ebf48	ldrb	w8, [sp, #0x2f]
00000000005ebf4c	sxtb	w9, w8
00000000005ebf50	ldp	x10, x11, [sp, #0x18]
00000000005ebf54	cmp	w9, #0x0
00000000005ebf58	csel	x1, x10, x22, lt
00000000005ebf5c	csel	x2, x11, x8, lt
00000000005ebf60	add	x0, sp, #0x80
00000000005ebf64	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ebf68	ldr	q0, [x0]
00000000005ebf6c	ldr	x8, [x0, #0x10]
00000000005ebf70	stur	x8, [x29, #-0x50]
00000000005ebf74	stur	q0, [x29, #-0x60]
00000000005ebf78	stp	xzr, xzr, [x0, #0x8]
00000000005ebf7c	str	xzr, [x0]
00000000005ebf80	sub	x1, x29, #0x60
00000000005ebf84	mov	w0, #0xb70
00000000005ebf88	mov	w2, #0x0
00000000005ebf8c	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000005ebf90	ldursb	w8, [x29, #-0x49]
00000000005ebf94	tbz	w8, #0x1f, 0x5ebfa0
00000000005ebf98	ldur	x0, [x29, #-0x60]
00000000005ebf9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ebfa0	ldrsb	w8, [sp, #0x2f]
00000000005ebfa4	tbz	w8, #0x1f, 0x5ebfb0
00000000005ebfa8	ldr	x0, [sp, #0x18]
00000000005ebfac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ebfb0	ldrsb	w8, [sp, #0x97]
00000000005ebfb4	tbz	w8, #0x1f, 0x5ebfc0
00000000005ebfb8	ldr	x0, [sp, #0x80]
00000000005ebfbc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ebfc0	ldrsb	w8, [sp, #0x77]
00000000005ebfc4	tbz	w8, #0x1f, 0x5ebfd0
00000000005ebfc8	ldr	x0, [sp, #0x60]
00000000005ebfcc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ebfd0	ldrsb	w8, [sp, #0x47]
00000000005ebfd4	tbz	w8, #0x1f, 0x5ebfe0
00000000005ebfd8	ldr	x0, [sp, #0x30]
00000000005ebfdc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ebfe0	ldrsb	w8, [sp, #0x5f]
00000000005ebfe4	tbz	w8, #0x1f, 0x5ebff0
00000000005ebfe8	ldr	x0, [sp, #0x48]
00000000005ebfec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ebff0	mov	w8, #0x4140
00000000005ebff4	add	x24, x21, x8
00000000005ebff8	mov	x0, x21
00000000005ebffc	bl	__ZNK7Keyfile7NumKeysEv
00000000005ec000	add	w8, w0, #0x1
00000000005ec004	cmp	w8, w19
00000000005ec008	b.ge	0x5ec018
00000000005ec00c	mov	x0, x21
00000000005ec010	mov	x1, x19
00000000005ec014	bl	__ZN7Keyfile12PadWithZerosEi
00000000005ec018	ldrsw	x25, [x24, #0x18]
00000000005ec01c	add	x22, x21, #0x88
00000000005ec020	mov	x0, x22
00000000005ec024	bl	__ZNK6MolKey13Width_InBytesEv
00000000005ec028	smaddl	x1, w0, w23, x25
00000000005ec02c	mov	x0, x21
00000000005ec030	bl	__ZNK9MolDBFile4SeekEx
00000000005ec034	mov	x0, x20
00000000005ec038	bl	__ZNK6MolKey12PackToBufferEv
00000000005ec03c	mov	x23, x0
00000000005ec040	mov	x0, x22
00000000005ec044	bl	__ZNK6MolKey13Width_InBytesEv
00000000005ec048	sxtw	x2, w0
00000000005ec04c	mov	w22, #0x1
00000000005ec050	mov	x0, x21
00000000005ec054	mov	x1, x23
00000000005ec058	mov	w3, #0x1
00000000005ec05c	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000005ec060	strb	w22, [x24]
00000000005ec064	ldr	w8, [x24, #0xc]
00000000005ec068	cmp	w8, w19
00000000005ec06c	b.ne	0x5ec080
00000000005ec070	ldrsh	w8, [x20, #0x12]
00000000005ec074	tbnz	w8, #0x1f, 0x5ec080
00000000005ec078	add	w8, w19, #0x1
00000000005ec07c	str	w8, [x24, #0xc]
00000000005ec080	ldp	x29, x30, [sp, #0x100]
00000000005ec084	ldp	x20, x19, [sp, #0xf0]
00000000005ec088	ldp	x22, x21, [sp, #0xe0]
00000000005ec08c	ldp	x24, x23, [sp, #0xd0]
00000000005ec090	ldp	x26, x25, [sp, #0xc0]
00000000005ec094	add	sp, sp, #0x110
00000000005ec098	ret
00000000005ec09c	b	0x5ec0a0
00000000005ec0a0	mov	x19, x0
00000000005ec0a4	ldursb	w8, [x29, #-0x49]
00000000005ec0a8	tbz	w8, #0x1f, 0x5ec14c
00000000005ec0ac	ldur	x0, [x29, #-0x60]
00000000005ec0b0	b	0x5ec148
00000000005ec0b4	mov	x19, x0
00000000005ec0b8	ldursb	w8, [x29, #-0x49]
00000000005ec0bc	tbz	w8, #0x1f, 0x5ec0d0
00000000005ec0c0	ldur	x0, [x29, #-0x60]
00000000005ec0c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec0c8	b	0x5ec0d0
00000000005ec0cc	mov	x19, x0
00000000005ec0d0	ldrsb	w8, [sp, #0x2f]
00000000005ec0d4	tbz	w8, #0x1f, 0x5ec0e8
00000000005ec0d8	ldr	x0, [sp, #0x18]
00000000005ec0dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec0e0	b	0x5ec0e8
00000000005ec0e4	mov	x19, x0
00000000005ec0e8	ldrsb	w8, [sp, #0x97]
00000000005ec0ec	tbz	w8, #0x1f, 0x5ec100
00000000005ec0f0	ldr	x0, [sp, #0x80]
00000000005ec0f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec0f8	b	0x5ec100
00000000005ec0fc	mov	x19, x0
00000000005ec100	ldrsb	w8, [sp, #0x77]
00000000005ec104	tbz	w8, #0x1f, 0x5ec118
00000000005ec108	ldr	x0, [sp, #0x60]
00000000005ec10c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec110	b	0x5ec118
00000000005ec114	mov	x19, x0
00000000005ec118	ldrsb	w8, [sp, #0x47]
00000000005ec11c	tbz	w8, #0x1f, 0x5ec130
00000000005ec120	ldr	x0, [sp, #0x30]
00000000005ec124	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec128	b	0x5ec130
00000000005ec12c	mov	x19, x0
00000000005ec130	ldrsb	w8, [sp, #0x5f]
00000000005ec134	tbz	w8, #0x1f, 0x5ec14c
00000000005ec138	ldr	x0, [sp, #0x48]
00000000005ec13c	b	0x5ec148
00000000005ec140	mov	x19, x0
00000000005ec144	mov	x0, x22
00000000005ec148	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec14c	mov	x0, x19
00000000005ec150	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::StoreToTemplateFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ScreenParameters const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, ccErr**)`

- **符号原名**：`__ZN7Keyfile19StoreToTemplateFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK16ScreenParametersPS6_PP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：209 行

```asm
00000000005eccec	stp	x28, x27, [sp, #-0x60]!
00000000005eccf0	stp	x26, x25, [sp, #0x10]
00000000005eccf4	stp	x24, x23, [sp, #0x20]
00000000005eccf8	stp	x22, x21, [sp, #0x30]
00000000005eccfc	stp	x20, x19, [sp, #0x40]
00000000005ecd00	stp	x29, x30, [sp, #0x50]
00000000005ecd04	add	x29, sp, #0x50
00000000005ecd08	sub	sp, sp, #0x340
00000000005ecd0c	mov	x20, x3
00000000005ecd10	mov	x19, x2
00000000005ecd14	mov	x22, x1
00000000005ecd18	mov	x21, x0
00000000005ecd1c	adrp	x8, 952 ; 0x9a4000
00000000005ecd20	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005ecd24	ldr	x8, [x8]
00000000005ecd28	stur	x8, [x29, #-0x58]
00000000005ecd2c	ldrh	w0, [x1, #0x4]
00000000005ecd30	ldr	w1, [x1]
00000000005ecd34	add	x8, sp, #0x100
00000000005ecd38	bl	__ZN7Keyfile19GetTemplateFilenameEt11mstFileType
00000000005ecd3c	ldrb	w8, [x21, #0x17]
00000000005ecd40	sxtb	w9, w8
00000000005ecd44	ldp	x10, x11, [x21]
00000000005ecd48	cmp	w9, #0x0
00000000005ecd4c	csel	x2, x10, x21, lt
00000000005ecd50	csel	x3, x11, x8, lt
00000000005ecd54	add	x0, sp, #0x100
00000000005ecd58	mov	x1, #0x0
00000000005ecd5c	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
00000000005ecd60	ldr	q0, [x0]
00000000005ecd64	ldr	x8, [x0, #0x10]
00000000005ecd68	str	x8, [sp, #0xf0]
00000000005ecd6c	str	q0, [sp, #0xe0]
00000000005ecd70	stp	xzr, xzr, [x0, #0x8]
00000000005ecd74	str	xzr, [x0]
00000000005ecd78	ldrsb	w8, [sp, #0x117]
00000000005ecd7c	tbnz	w8, #0x1f, 0x5ecd88
00000000005ecd80	cbnz	x19, 0x5ecd94
00000000005ecd84	b	0x5ecda0
00000000005ecd88	ldr	x0, [sp, #0x100]
00000000005ecd8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ecd90	cbz	x19, 0x5ecda0
00000000005ecd94	add	x1, sp, #0xe0
00000000005ecd98	mov	x0, x19
00000000005ecd9c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005ecda0	add	x8, sp, #0x100
00000000005ecda4	add	x19, x8, #0x1a0
00000000005ecda8	adrp	x26, 952 ; 0x9a4000
00000000005ecdac	ldr	x26, [x26, #0xa28] ; literal pool symbol address: __ZTVNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEE
00000000005ecdb0	add	x25, x26, #0x40
00000000005ecdb4	add	x21, x8, #0x8
00000000005ecdb8	adrp	x24, 952 ; 0x9a4000
00000000005ecdbc	ldr	x24, [x24, #0xa00] ; literal pool symbol address: __ZTTNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEE
00000000005ecdc0	ldp	x9, x10, [x24, #0x8]
00000000005ecdc4	str	x25, [sp, #0x2a0]
00000000005ecdc8	str	x9, [sp, #0x100]
00000000005ecdcc	ldur	x9, [x9, #-0x18]
00000000005ecdd0	str	x10, [x8, x9]
00000000005ecdd4	ldr	x9, [sp, #0x100]
00000000005ecdd8	ldur	x9, [x9, #-0x18]
00000000005ecddc	add	x23, x8, x9
00000000005ecde0	mov	x0, x23
00000000005ecde4	mov	x1, x21
00000000005ecde8	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
00000000005ecdec	str	xzr, [x23, #0x88]
00000000005ecdf0	mov	w8, #-0x1
00000000005ecdf4	str	w8, [x23, #0x90]
00000000005ecdf8	add	x8, x26, #0x18
00000000005ecdfc	str	x8, [sp, #0x100]
00000000005ece00	str	x25, [sp, #0x2a0]
00000000005ece04	mov	x0, x21
00000000005ece08	bl	0x888de8 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEEC1Ev
00000000005ece0c	ldrsb	w8, [sp, #0xf7]
00000000005ece10	ldr	x9, [sp, #0xe0]
00000000005ece14	cmp	w8, #0x0
00000000005ece18	add	x8, sp, #0xe0
00000000005ece1c	csel	x1, x9, x8, lt
00000000005ece20	add	x23, sp, #0x100
00000000005ece24	add	x0, sp, #0x100
00000000005ece28	mov	w2, #0x24
00000000005ece2c	bl	0x889028 ; symbol stub for: __ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEE4openEPKcj
00000000005ece30	ldr	x8, [sp, #0x100]
00000000005ece34	ldur	x8, [x8, #-0x18]
00000000005ece38	add	x1, x23, x8
00000000005ece3c	ldr	w8, [x1, #0x20]
00000000005ece40	cbz	w8, 0x5ecea8
00000000005ece44	adrp	x0, 840 ; 0x934000
00000000005ece48	add	x0, x0, #0x14 ; literal pool for: "Can't open template file "
00000000005ece4c	add	x22, sp, #0xc8
00000000005ece50	add	x8, sp, #0xc8
00000000005ece54	add	x1, sp, #0xe0
00000000005ece58	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000005ece5c	ldrsb	w8, [sp, #0xdf]
00000000005ece60	ldr	x9, [sp, #0xc8]
00000000005ece64	cmp	w8, #0x0
00000000005ece68	csel	x1, x9, x22, lt
00000000005ece6c	mov	x0, sp
00000000005ece70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ece74	mov	x1, sp
00000000005ece78	mov	x0, x20
00000000005ece7c	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000005ece80	mov	x20, x0
00000000005ece84	ldrsb	w8, [sp, #0x17]
00000000005ece88	tbz	w8, #0x1f, 0x5ece94
00000000005ece8c	ldr	x0, [sp]
00000000005ece90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ece94	ldrsb	w8, [sp, #0xdf]
00000000005ece98	tbz	w8, #0x1f, 0x5ecf00
00000000005ece9c	ldr	x0, [sp, #0xc8]
00000000005ecea0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ecea4	b	0x5ecf00
00000000005ecea8	mov	x0, sp
00000000005eceac	mov	w2, #0x2
00000000005eceb0	bl	__ZN23csBinaryStream_OnStreamC2ERNSt3__19basic_iosIcNS0_11char_traitsIcEEEEj
00000000005eceb4	mov	x23, sp
00000000005eceb8	mov	x1, sp
00000000005ecebc	mov	x0, x22
00000000005ecec0	mov	w2, #0x0
00000000005ecec4	mov	x3, x20
00000000005ecec8	bl	__ZN16ScreenParameters9SerializeER14csBinaryStreamiPP5ccErr
00000000005ececc	mov	x20, x0
00000000005eced0	adrp	x8, 978 ; 0x9be000
00000000005eced4	add	x8, x8, #0x770
00000000005eced8	add	x8, x8, #0x10
00000000005ecedc	str	x8, [sp]
00000000005ecee0	add	x0, x23, #0x18
00000000005ecee4	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
00000000005ecee8	adrp	x8, 977 ; 0x9bd000
00000000005eceec	add	x8, x8, #0x9b8
00000000005ecef0	add	x8, x8, #0x10
00000000005ecef4	str	x8, [sp]
00000000005ecef8	add	x0, x23, #0x8
00000000005ecefc	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000005ecf00	ldr	x8, [x24]
00000000005ecf04	str	x8, [sp, #0x100]
00000000005ecf08	ldr	x9, [x24, #0x18]
00000000005ecf0c	ldur	x8, [x8, #-0x18]
00000000005ecf10	add	x10, sp, #0x100
00000000005ecf14	str	x9, [x10, x8]
00000000005ecf18	mov	x0, x21
00000000005ecf1c	bl	0x888df4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
00000000005ecf20	add	x1, x24, #0x8
00000000005ecf24	add	x0, sp, #0x100
00000000005ecf28	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000005ecf2c	mov	x0, x19
00000000005ecf30	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000005ecf34	ldrsb	w8, [sp, #0xf7]
00000000005ecf38	tbz	w8, #0x1f, 0x5ecf44
00000000005ecf3c	ldr	x0, [sp, #0xe0]
00000000005ecf40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ecf44	ldur	x8, [x29, #-0x58]
00000000005ecf48	adrp	x9, 952 ; 0x9a4000
00000000005ecf4c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005ecf50	ldr	x9, [x9]
00000000005ecf54	cmp	x9, x8
00000000005ecf58	b.ne	0x5ecf80
00000000005ecf5c	mov	x0, x20
00000000005ecf60	add	sp, sp, #0x340
00000000005ecf64	ldp	x29, x30, [sp, #0x50]
00000000005ecf68	ldp	x20, x19, [sp, #0x40]
00000000005ecf6c	ldp	x22, x21, [sp, #0x30]
00000000005ecf70	ldp	x24, x23, [sp, #0x20]
00000000005ecf74	ldp	x26, x25, [sp, #0x10]
00000000005ecf78	ldp	x28, x27, [sp], #0x60
00000000005ecf7c	ret
00000000005ecf80	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000005ecf84	mov	x20, x0
00000000005ecf88	mov	x0, sp
00000000005ecf8c	bl	__ZN23csBinaryStream_OnStreamD1Ev
00000000005ecf90	b	0x5ecfd8
00000000005ecf94	b	0x5ecfd4
00000000005ecf98	mov	x20, x0
00000000005ecf9c	ldrsb	w8, [sp, #0x17]
00000000005ecfa0	tbz	w8, #0x1f, 0x5ecfb4
00000000005ecfa4	ldr	x0, [sp]
00000000005ecfa8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ecfac	b	0x5ecfb4
00000000005ecfb0	mov	x20, x0
00000000005ecfb4	ldrsb	w8, [sp, #0xdf]
00000000005ecfb8	tbz	w8, #0x1f, 0x5ecfd8
00000000005ecfbc	ldr	x0, [sp, #0xc8]
00000000005ecfc0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ecfc4	b	0x5ecfd8
00000000005ecfc8	b	0x5ecfd4
00000000005ecfcc	mov	x20, x0
00000000005ecfd0	b	0x5ed004
00000000005ecfd4	mov	x20, x0
00000000005ecfd8	add	x0, sp, #0x100
00000000005ecfdc	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEED1Ev
00000000005ecfe0	b	0x5ed004
00000000005ecfe4	mov	x20, x0
00000000005ecfe8	add	x1, x24, #0x8
00000000005ecfec	add	x0, sp, #0x100
00000000005ecff0	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000005ecff4	b	0x5ecffc
00000000005ecff8	mov	x20, x0
00000000005ecffc	mov	x0, x19
00000000005ed000	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000005ed004	ldrsb	w8, [sp, #0xf7]
00000000005ed008	tbz	w8, #0x1f, 0x5ed014
00000000005ed00c	ldr	x0, [sp, #0xe0]
00000000005ed010	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ed014	mov	x0, x20
00000000005ed018	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000005ed01c	mov	x20, x0
00000000005ed020	ldrsb	w8, [sp, #0x117]
00000000005ed024	tbz	w8, #0x1f, 0x5ed014
00000000005ed028	ldr	x0, [sp, #0x100]
00000000005ed02c	b	0x5ed010
```

### `Keyfile::InitKeyHeader()`

- **符号原名**：`__ZN7Keyfile13InitKeyHeaderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：184 行

```asm
00000000005eb25c	sub	sp, sp, #0xa0
00000000005eb260	stp	x24, x23, [sp, #0x60]
00000000005eb264	stp	x22, x21, [sp, #0x70]
00000000005eb268	stp	x20, x19, [sp, #0x80]
00000000005eb26c	stp	x29, x30, [sp, #0x90]
00000000005eb270	add	x29, sp, #0x90
00000000005eb274	mov	x19, x0
00000000005eb278	mov	w8, #0x4158
00000000005eb27c	add	x22, x0, x8
00000000005eb280	ldrh	w8, [x0, #0x48]
00000000005eb284	cmp	w8, #0x17
00000000005eb288	b.hi	0x5eb2c8
00000000005eb28c	str	wzr, [x22, #0x4]
00000000005eb290	add	x0, x19, #0x88
00000000005eb294	bl	__ZNK6MolKey13Width_InBytesEv
00000000005eb298	str	w0, [x22]
00000000005eb29c	mov	x0, x19
00000000005eb2a0	mov	w1, #0x0
00000000005eb2a4	mov	w2, #0x1
00000000005eb2a8	mov	w3, #0x0
00000000005eb2ac	mov	w4, #0x0
00000000005eb2b0	ldp	x29, x30, [sp, #0x90]
00000000005eb2b4	ldp	x20, x19, [sp, #0x80]
00000000005eb2b8	ldp	x22, x21, [sp, #0x70]
00000000005eb2bc	ldp	x24, x23, [sp, #0x60]
00000000005eb2c0	add	sp, sp, #0xa0
00000000005eb2c4	b	__ZN7Keyfile7ZeroKeyEibbb
00000000005eb2c8	ldr	x20, [x19, #0x120]
00000000005eb2cc	mov	x0, x19
00000000005eb2d0	mov	x1, #0x0
00000000005eb2d4	bl	__ZNK9MolDBFile4SeekEx
00000000005eb2d8	adrp	x1, 841 ; 0x934000
00000000005eb2dc	add	x1, x1, #0x2e ; literal pool for: "CFI"
00000000005eb2e0	mov	w21, #0x3
00000000005eb2e4	mov	x0, x19
00000000005eb2e8	mov	w2, #0x3
00000000005eb2ec	mov	w3, #0x1
00000000005eb2f0	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000005eb2f4	str	w21, [x22, #0x4]
00000000005eb2f8	add	x23, sp, #0x20
00000000005eb2fc	mov	w8, #0x2
00000000005eb300	str	w8, [sp, #0x30]
00000000005eb304	strb	wzr, [sp, #0x34]
00000000005eb308	movi.2d	v0, #0000000000000000
00000000005eb30c	stur	q0, [sp, #0x38]
00000000005eb310	stur	q0, [sp, #0x48]
00000000005eb314	str	xzr, [sp, #0x58]
00000000005eb318	adrp	x8, 978 ; 0x9bd000
00000000005eb31c	add	x8, x8, #0x880
00000000005eb320	add	x8, x8, #0x10
00000000005eb324	stp	x8, xzr, [sp, #0x20]
00000000005eb328	add	x1, sp, #0x20
00000000005eb32c	mov	x0, x20
00000000005eb330	mov	w2, #0x0
00000000005eb334	mov	w3, #0x20
00000000005eb338	bl	__ZN16ScreenParameters9SerializeER14csBinaryStreamiPP5ccErr
00000000005eb33c	ldp	x21, x8, [sp, #0x48]
00000000005eb340	sub	x8, x8, x21
00000000005eb344	strh	w8, [sp, #0x1e]
00000000005eb348	ldrh	w9, [x19, #0x48]
00000000005eb34c	cmp	w9, #0x2a
00000000005eb350	b.lo	0x5eb378
00000000005eb354	add	x1, sp, #0x1e
00000000005eb358	mov	x0, x19
00000000005eb35c	mov	w2, #0x2
00000000005eb360	mov	w3, #0x1
00000000005eb364	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000005eb368	ldr	w8, [x22, #0x4]
00000000005eb36c	add	w8, w8, #0x2
00000000005eb370	str	w8, [x22, #0x4]
00000000005eb374	ldrh	w8, [sp, #0x1e]
00000000005eb378	and	x2, x8, #0xffff
00000000005eb37c	mov	x0, x19
00000000005eb380	mov	x1, x21
00000000005eb384	mov	w3, #0x1
00000000005eb388	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000005eb38c	ldrh	w8, [sp, #0x1e]
00000000005eb390	ldr	w9, [x22, #0x4]
00000000005eb394	add	w8, w9, w8
00000000005eb398	str	w8, [x22, #0x4]
00000000005eb39c	ldrh	w8, [x19, #0x48]
00000000005eb3a0	cmp	w8, #0x2c
00000000005eb3a4	b.lo	0x5eb3dc
00000000005eb3a8	ldr	w8, [x22]
00000000005eb3ac	add	w8, w8, #0x3
00000000005eb3b0	str	w8, [x22]
00000000005eb3b4	adrp	x1, 841 ; 0x934000
00000000005eb3b8	add	x1, x1, #0x32 ; literal pool for: "YYY"
00000000005eb3bc	mov	x0, x19
00000000005eb3c0	mov	w2, #0x3
00000000005eb3c4	mov	w3, #0x1
00000000005eb3c8	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000005eb3cc	ldr	w8, [x22, #0x4]
00000000005eb3d0	add	w8, w8, #0x3
00000000005eb3d4	str	w8, [x22, #0x4]
00000000005eb3d8	ldrh	w8, [x19, #0x48]
00000000005eb3dc	cmp	w8, #0x1b
00000000005eb3e0	b.lo	0x5eb424
00000000005eb3e4	mov	w8, #0x4160
00000000005eb3e8	add	x0, x19, x8
00000000005eb3ec	mov	x1, x20
00000000005eb3f0	bl	__ZN13mstStatistics13BitscreenSizeERK16ScreenParameters
00000000005eb3f4	mov	x0, x19
00000000005eb3f8	bl	__ZN7Keyfile15WriteStatisticsEv
00000000005eb3fc	ldr	w8, [x22, #0x4]
00000000005eb400	mov	w9, #0x64
00000000005eb404	mov	w10, #0x16
00000000005eb408	ldp	w12, w11, [x22, #0x20]
00000000005eb40c	cmp	w11, #0x2d
00000000005eb410	csel	w9, w10, w9, lt
00000000005eb414	add	w9, w9, w12
00000000005eb418	add	w8, w8, w9, lsl #2
00000000005eb41c	str	w8, [x22]
00000000005eb420	b	0x5eb48c
00000000005eb424	ldr	x8, [x19, #0x4160]
00000000005eb428	str	x8, [x19, #0x4168]
00000000005eb42c	str	wzr, [x22, #0x20]
00000000005eb430	add	x0, x19, #0x88
00000000005eb434	bl	__ZNK6MolKey13Width_InBytesEv
00000000005eb438	str	w0, [x22]
00000000005eb43c	ldrsw	x8, [x22, #0x4]
00000000005eb440	sxtw	x9, w0
00000000005eb444	sub	x1, x9, x8
00000000005eb448	mov	x20, sp
00000000005eb44c	mov	x0, sp
00000000005eb450	mov	w2, #-0x1
00000000005eb454	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000005eb458	ldrsb	w8, [sp, #0x17]
00000000005eb45c	ldr	x9, [sp]
00000000005eb460	cmp	w8, #0x0
00000000005eb464	csel	x1, x9, x20, lt
00000000005eb468	ldpsw	x8, x9, [x22]
00000000005eb46c	sub	x2, x8, x9
00000000005eb470	mov	x0, x19
00000000005eb474	mov	w3, #0x1
00000000005eb478	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000005eb47c	ldrsb	w8, [sp, #0x17]
00000000005eb480	tbz	w8, #0x1f, 0x5eb48c
00000000005eb484	ldr	x0, [sp]
00000000005eb488	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eb48c	ldrh	w8, [x19, #0x48]
00000000005eb490	cmp	w8, #0x2c
00000000005eb494	b.lo	0x5eb4bc
00000000005eb498	ldr	w8, [x22]
00000000005eb49c	add	w8, w8, #0x3
00000000005eb4a0	str	w8, [x22]
00000000005eb4a4	adrp	x1, 841 ; 0x934000
00000000005eb4a8	add	x1, x1, #0x36 ; literal pool for: "ZZZ"
00000000005eb4ac	mov	x0, x19
00000000005eb4b0	mov	w2, #0x3
00000000005eb4b4	mov	w3, #0x1
00000000005eb4b8	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000005eb4bc	add	x19, x23, #0x8
00000000005eb4c0	add	x0, x23, #0x20
00000000005eb4c4	adrp	x8, 978 ; 0x9bd000
00000000005eb4c8	add	x8, x8, #0x948
00000000005eb4cc	add	x8, x8, #0x10
00000000005eb4d0	str	x8, [sp, #0x20]
00000000005eb4d4	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
00000000005eb4d8	adrp	x8, 978 ; 0x9bd000
00000000005eb4dc	add	x8, x8, #0x9b8
00000000005eb4e0	add	x8, x8, #0x10
00000000005eb4e4	str	x8, [sp, #0x20]
00000000005eb4e8	mov	x0, x19
00000000005eb4ec	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000005eb4f0	ldp	x29, x30, [sp, #0x90]
00000000005eb4f4	ldp	x20, x19, [sp, #0x80]
00000000005eb4f8	ldp	x22, x21, [sp, #0x70]
00000000005eb4fc	ldp	x24, x23, [sp, #0x60]
00000000005eb500	add	sp, sp, #0xa0
00000000005eb504	ret
00000000005eb508	mov	x19, x0
00000000005eb50c	ldrsb	w8, [sp, #0x17]
00000000005eb510	tbz	w8, #0x1f, 0x5eb52c
00000000005eb514	ldr	x0, [sp]
00000000005eb518	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eb51c	b	0x5eb52c
00000000005eb520	b	0x5eb528
00000000005eb524	b	0x5eb528
00000000005eb528	mov	x19, x0
00000000005eb52c	add	x0, sp, #0x20
00000000005eb530	bl	__ZN23csBinaryStream_OnBufferD1Ev
00000000005eb534	mov	x0, x19
00000000005eb538	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::LoadFromTemplateFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, mstFileType, ScreenParameters&)`

- **符号原名**：`__ZN7Keyfile20LoadFromTemplateFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt11mstFileTypeR16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：163 行

```asm
00000000005eca60	stp	x28, x27, [sp, #-0x60]!
00000000005eca64	stp	x26, x25, [sp, #0x10]
00000000005eca68	stp	x24, x23, [sp, #0x20]
00000000005eca6c	stp	x22, x21, [sp, #0x30]
00000000005eca70	stp	x20, x19, [sp, #0x40]
00000000005eca74	stp	x29, x30, [sp, #0x50]
00000000005eca78	add	x29, sp, #0x50
00000000005eca7c	sub	sp, sp, #0x330
00000000005eca80	mov	x21, x3
00000000005eca84	mov	x22, x1
00000000005eca88	mov	x23, x0
00000000005eca8c	adrp	x8, 952 ; 0x9a4000
00000000005eca90	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005eca94	ldr	x8, [x8]
00000000005eca98	stur	x8, [x29, #-0x60]
00000000005eca9c	add	x8, sp, #0xc8
00000000005ecaa0	mov	x0, x1
00000000005ecaa4	mov	x1, x2
00000000005ecaa8	bl	__ZN7Keyfile19GetTemplateFilenameEt11mstFileType
00000000005ecaac	ldrb	w8, [sp, #0xdf]
00000000005ecab0	sxtb	w26, w8
00000000005ecab4	ldr	x9, [sp, #0xd0]
00000000005ecab8	cmp	w26, #0x0
00000000005ecabc	csel	x8, x9, x8, lt
00000000005ecac0	cbz	x8, 0x5ecb94
00000000005ecac4	add	x8, sp, #0xe0
00000000005ecac8	add	x19, x8, #0x1a8
00000000005ecacc	adrp	x28, 952 ; 0x9a4000
00000000005ecad0	ldr	x28, [x28, #0xa18] ; literal pool symbol address: __ZTVNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
00000000005ecad4	add	x27, x28, #0x40
00000000005ecad8	adrp	x25, 952 ; 0x9a4000
00000000005ecadc	ldr	x25, [x25, #0x9f8] ; literal pool symbol address: __ZTTNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
00000000005ecae0	add	x20, x8, #0x10
00000000005ecae4	ldp	x9, x10, [x25, #0x8]
00000000005ecae8	str	x27, [sp, #0x288]
00000000005ecaec	str	x9, [sp, #0xe0]
00000000005ecaf0	ldur	x9, [x9, #-0x18]
00000000005ecaf4	str	x10, [x8, x9]
00000000005ecaf8	str	xzr, [sp, #0xe8]
00000000005ecafc	ldr	x9, [sp, #0xe0]
00000000005ecb00	ldur	x9, [x9, #-0x18]
00000000005ecb04	add	x24, x8, x9
00000000005ecb08	mov	x0, x24
00000000005ecb0c	mov	x1, x20
00000000005ecb10	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
00000000005ecb14	str	xzr, [x24, #0x88]
00000000005ecb18	mov	w8, #-0x1
00000000005ecb1c	str	w8, [x24, #0x90]
00000000005ecb20	add	x8, x28, #0x18
00000000005ecb24	str	x8, [sp, #0xe0]
00000000005ecb28	str	x27, [sp, #0x288]
00000000005ecb2c	mov	x0, x20
00000000005ecb30	bl	0x888de8 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEEC1Ev
00000000005ecb34	mov	x24, sp
00000000005ecb38	mov	x8, sp
00000000005ecb3c	add	x1, sp, #0xc8
00000000005ecb40	mov	x0, x23
00000000005ecb44	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000005ecb48	ldrsb	w8, [sp, #0x17]
00000000005ecb4c	ldr	x9, [sp]
00000000005ecb50	cmp	w8, #0x0
00000000005ecb54	csel	x1, x9, x24, lt
00000000005ecb58	add	x0, sp, #0xe0
00000000005ecb5c	mov	w2, #0x4
00000000005ecb60	bl	0x889004 ; symbol stub for: __ZNSt3__114basic_ifstreamIcNS_11char_traitsIcEEE4openEPKcj
00000000005ecb64	ldrsb	w8, [sp, #0x17]
00000000005ecb68	tbz	w8, #0x1f, 0x5ecb74
00000000005ecb6c	ldr	x0, [sp]
00000000005ecb70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ecb74	ldr	x8, [sp, #0xe0]
00000000005ecb78	ldur	x8, [x8, #-0x18]
00000000005ecb7c	add	x23, sp, #0xe0
00000000005ecb80	add	x1, x23, x8
00000000005ecb84	ldr	w8, [x1, #0x20]
00000000005ecb88	cbz	w8, 0x5ecba0
00000000005ecb8c	mov	w21, #0x0
00000000005ecb90	b	0x5ecbf8
00000000005ecb94	mov	w21, #0x0
00000000005ecb98	tbz	w26, #0x7, 0x5ecc38
00000000005ecb9c	b	0x5ecc30
00000000005ecba0	mov	x0, sp
00000000005ecba4	mov	w2, #0x1
00000000005ecba8	bl	__ZN23csBinaryStream_OnStreamC2ERNSt3__19basic_iosIcNS0_11char_traitsIcEEEEj
00000000005ecbac	mov	x24, sp
00000000005ecbb0	mov	x1, sp
00000000005ecbb4	mov	x0, x21
00000000005ecbb8	mov	x2, x22
00000000005ecbbc	mov	w3, #0x10
00000000005ecbc0	bl	__ZN16ScreenParameters9SerializeER14csBinaryStreamiPP5ccErr
00000000005ecbc4	mov	x21, x0
00000000005ecbc8	adrp	x8, 978 ; 0x9be000
00000000005ecbcc	add	x8, x8, #0x770
00000000005ecbd0	add	x8, x8, #0x10
00000000005ecbd4	str	x8, [sp]
00000000005ecbd8	add	x0, x24, #0x18
00000000005ecbdc	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
00000000005ecbe0	adrp	x8, 977 ; 0x9bd000
00000000005ecbe4	add	x8, x8, #0x9b8
00000000005ecbe8	add	x8, x8, #0x10
00000000005ecbec	str	x8, [sp]
00000000005ecbf0	add	x0, x24, #0x8
00000000005ecbf4	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000005ecbf8	ldr	x8, [x25]
00000000005ecbfc	str	x8, [sp, #0xe0]
00000000005ecc00	ldr	x9, [x25, #0x18]
00000000005ecc04	ldur	x8, [x8, #-0x18]
00000000005ecc08	str	x9, [x23, x8]
00000000005ecc0c	mov	x0, x20
00000000005ecc10	bl	0x888df4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
00000000005ecc14	add	x1, x25, #0x8
00000000005ecc18	add	x0, sp, #0xe0
00000000005ecc1c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000005ecc20	mov	x0, x19
00000000005ecc24	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000005ecc28	ldrb	w26, [sp, #0xdf]
00000000005ecc2c	tbz	w26, #0x7, 0x5ecc38
00000000005ecc30	ldr	x0, [sp, #0xc8]
00000000005ecc34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ecc38	ldur	x8, [x29, #-0x60]
00000000005ecc3c	adrp	x9, 952 ; 0x9a4000
00000000005ecc40	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005ecc44	ldr	x9, [x9]
00000000005ecc48	cmp	x9, x8
00000000005ecc4c	b.ne	0x5ecc74
00000000005ecc50	mov	x0, x21
00000000005ecc54	add	sp, sp, #0x330
00000000005ecc58	ldp	x29, x30, [sp, #0x50]
00000000005ecc5c	ldp	x20, x19, [sp, #0x40]
00000000005ecc60	ldp	x22, x21, [sp, #0x30]
00000000005ecc64	ldp	x24, x23, [sp, #0x20]
00000000005ecc68	ldp	x26, x25, [sp, #0x10]
00000000005ecc6c	ldp	x28, x27, [sp], #0x60
00000000005ecc70	ret
00000000005ecc74	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000005ecc78	mov	x20, x0
00000000005ecc7c	mov	x0, sp
00000000005ecc80	bl	__ZN23csBinaryStream_OnStreamD1Ev
00000000005ecc84	b	0x5ecca8
00000000005ecc88	b	0x5ecca4
00000000005ecc8c	mov	x20, x0
00000000005ecc90	ldrsb	w8, [sp, #0x17]
00000000005ecc94	tbz	w8, #0x1f, 0x5ecca8
00000000005ecc98	ldr	x0, [sp]
00000000005ecc9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ecca0	b	0x5ecca8
00000000005ecca4	mov	x20, x0
00000000005ecca8	add	x0, sp, #0xe0
00000000005eccac	bl	__ZNSt3__114basic_ifstreamIcNS_11char_traitsIcEEED1Ev
00000000005eccb0	ldrb	w26, [sp, #0xdf]
00000000005eccb4	b	0x5eccd8
00000000005eccb8	mov	x20, x0
00000000005eccbc	add	x1, x25, #0x8
00000000005eccc0	add	x0, sp, #0xe0
00000000005eccc4	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000005eccc8	b	0x5eccd0
00000000005ecccc	mov	x20, x0
00000000005eccd0	mov	x0, x19
00000000005eccd4	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000005eccd8	tbz	w26, #0x7, 0x5ecce4
00000000005eccdc	ldr	x0, [sp, #0xc8]
00000000005ecce0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ecce4	mov	x0, x20
00000000005ecce8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::GetTemplateFilename(unsigned short, mstFileType)`

- **符号原名**：`__ZN7Keyfile19GetTemplateFilenameEt11mstFileType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
00000000005ec878	sub	sp, sp, #0xc0
00000000005ec87c	stp	x22, x21, [sp, #0x90]
00000000005ec880	stp	x20, x19, [sp, #0xa0]
00000000005ec884	stp	x29, x30, [sp, #0xb0]
00000000005ec888	add	x29, sp, #0xb0
00000000005ec88c	mov	x20, x1
00000000005ec890	mov	x19, x8
00000000005ec894	adrp	x8, 1019 ; 0x9e7000
00000000005ec898	add	x8, x8, #0xe86
00000000005ec89c	ldrh	w8, [x8]
00000000005ec8a0	cmp	w0, #0x0
00000000005ec8a4	csel	w8, w8, w0, eq
00000000005ec8a8	and	w21, w8, #0xffff
00000000005ec8ac	add	x8, sp, #0x38
00000000005ec8b0	mov	x0, x21
00000000005ec8b4	mov	x1, #0x0
00000000005ec8b8	bl	__ZN2cs8NumToStrEiPKc
00000000005ec8bc	adrp	x2, 840 ; 0x934000
00000000005ec8c0	add	x2, x2, #0x5 ; literal pool for: "key_template_v"
00000000005ec8c4	add	x0, sp, #0x38
00000000005ec8c8	mov	x1, #0x0
00000000005ec8cc	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000005ec8d0	ldr	q0, [x0]
00000000005ec8d4	ldr	x8, [x0, #0x10]
00000000005ec8d8	str	x8, [sp, #0x60]
00000000005ec8dc	str	q0, [sp, #0x50]
00000000005ec8e0	stp	xzr, xzr, [x0, #0x8]
00000000005ec8e4	str	xzr, [x0]
00000000005ec8e8	add	x22, sp, #0x20
00000000005ec8ec	add	x8, sp, #0x20
00000000005ec8f0	mov	x0, x20
00000000005ec8f4	mov	x1, x21
00000000005ec8f8	bl	__Z16MstFileExtension11mstFileTypet
00000000005ec8fc	ldrb	w8, [sp, #0x37]
00000000005ec900	sxtb	w9, w8
00000000005ec904	ldp	x10, x11, [sp, #0x20]
00000000005ec908	cmp	w9, #0x0
00000000005ec90c	csel	x1, x10, x22, lt
00000000005ec910	csel	x2, x11, x8, lt
00000000005ec914	add	x0, sp, #0x50
00000000005ec918	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ec91c	ldr	q0, [x0]
00000000005ec920	ldr	x8, [x0, #0x10]
00000000005ec924	stur	x8, [x29, #-0x30]
00000000005ec928	stur	q0, [x29, #-0x40]
00000000005ec92c	stp	xzr, xzr, [x0, #0x8]
00000000005ec930	str	xzr, [x0]
00000000005ec934	add	x20, sp, #0x8
00000000005ec938	add	x8, sp, #0x8
00000000005ec93c	mov	w0, #0x1000
00000000005ec940	mov	w1, #0x270f
00000000005ec944	bl	__Z16MstFileExtension11mstFileTypet
00000000005ec948	ldrb	w8, [sp, #0x1f]
00000000005ec94c	sxtb	w9, w8
00000000005ec950	ldp	x10, x11, [sp, #0x8]
00000000005ec954	cmp	w9, #0x0
00000000005ec958	csel	x1, x10, x20, lt
00000000005ec95c	csel	x2, x11, x8, lt
00000000005ec960	sub	x0, x29, #0x40
00000000005ec964	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ec968	ldr	q0, [x0]
00000000005ec96c	str	q0, [x19]
00000000005ec970	ldr	x8, [x0, #0x10]
00000000005ec974	str	x8, [x19, #0x10]
00000000005ec978	stp	xzr, xzr, [x0, #0x8]
00000000005ec97c	str	xzr, [x0]
00000000005ec980	ldrsb	w8, [sp, #0x1f]
00000000005ec984	tbz	w8, #0x1f, 0x5ec990
00000000005ec988	ldr	x0, [sp, #0x8]
00000000005ec98c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec990	ldursb	w8, [x29, #-0x29]
00000000005ec994	tbz	w8, #0x1f, 0x5ec9a0
00000000005ec998	ldur	x0, [x29, #-0x40]
00000000005ec99c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec9a0	ldrsb	w8, [sp, #0x37]
00000000005ec9a4	tbz	w8, #0x1f, 0x5ec9b0
00000000005ec9a8	ldr	x0, [sp, #0x20]
00000000005ec9ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec9b0	ldrsb	w8, [sp, #0x67]
00000000005ec9b4	tbz	w8, #0x1f, 0x5ec9c0
00000000005ec9b8	ldr	x0, [sp, #0x50]
00000000005ec9bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec9c0	ldrsb	w8, [sp, #0x4f]
00000000005ec9c4	tbz	w8, #0x1f, 0x5ec9d0
00000000005ec9c8	ldr	x0, [sp, #0x38]
00000000005ec9cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec9d0	ldp	x29, x30, [sp, #0xb0]
00000000005ec9d4	ldp	x20, x19, [sp, #0xa0]
00000000005ec9d8	ldp	x22, x21, [sp, #0x90]
00000000005ec9dc	add	sp, sp, #0xc0
00000000005ec9e0	ret
00000000005ec9e4	mov	x19, x0
00000000005ec9e8	ldrsb	w8, [sp, #0x1f]
00000000005ec9ec	tbz	w8, #0x1f, 0x5eca00
00000000005ec9f0	ldr	x0, [sp, #0x8]
00000000005ec9f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ec9f8	b	0x5eca00
00000000005ec9fc	mov	x19, x0
00000000005eca00	ldursb	w8, [x29, #-0x29]
00000000005eca04	tbz	w8, #0x1f, 0x5eca18
00000000005eca08	ldur	x0, [x29, #-0x40]
00000000005eca0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eca10	b	0x5eca18
00000000005eca14	mov	x19, x0
00000000005eca18	ldrsb	w8, [sp, #0x37]
00000000005eca1c	tbz	w8, #0x1f, 0x5eca30
00000000005eca20	ldr	x0, [sp, #0x20]
00000000005eca24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eca28	b	0x5eca30
00000000005eca2c	mov	x19, x0
00000000005eca30	ldrsb	w8, [sp, #0x67]
00000000005eca34	tbz	w8, #0x1f, 0x5eca48
00000000005eca38	ldr	x0, [sp, #0x50]
00000000005eca3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eca40	b	0x5eca48
00000000005eca44	mov	x19, x0
00000000005eca48	ldrsb	w8, [sp, #0x4f]
00000000005eca4c	tbz	w8, #0x1f, 0x5eca58
00000000005eca50	ldr	x0, [sp, #0x38]
00000000005eca54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eca58	mov	x0, x19
00000000005eca5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::InsertOrExciseRecords(int, int, bool, ccErr**)`

- **符号原名**：`__ZN7Keyfile21InsertOrExciseRecordsEiibPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000005ed040	stp	x26, x25, [sp, #-0x50]!
00000000005ed044	stp	x24, x23, [sp, #0x10]
00000000005ed048	stp	x22, x21, [sp, #0x20]
00000000005ed04c	stp	x20, x19, [sp, #0x30]
00000000005ed050	stp	x29, x30, [sp, #0x40]
00000000005ed054	add	x29, sp, #0x40
00000000005ed058	mov	x19, x4
00000000005ed05c	mov	x20, x3
00000000005ed060	mov	x22, x2
00000000005ed064	mov	x23, x1
00000000005ed068	mov	x21, x0
00000000005ed06c	ldr	x8, [x0]
00000000005ed070	ldr	x8, [x8, #0x50]
00000000005ed074	blr	x8
00000000005ed078	cbz	w0, 0x5ed130
00000000005ed07c	mov	x0, x21
00000000005ed080	bl	__ZNK9MolDBFile6IsOpenEv
00000000005ed084	mov	x8, x0
00000000005ed088	mov	w0, #0x1
00000000005ed08c	cmp	w22, #0x1
00000000005ed090	b.lt	0x5ed134
00000000005ed094	cbz	w8, 0x5ed134
00000000005ed098	mov	x0, x21
00000000005ed09c	bl	__ZNK7Keyfile7NumKeysEv
00000000005ed0a0	mov	x24, x0
00000000005ed0a4	mov	x0, x21
00000000005ed0a8	bl	__ZNK7Keyfile7NumKeysEv
00000000005ed0ac	subs	w25, w23, #0x1
00000000005ed0b0	b.lt	0x5ed0c8
00000000005ed0b4	eor	w8, w20, #0x1
00000000005ed0b8	add	w8, w24, w8
00000000005ed0bc	add	w8, w0, w8
00000000005ed0c0	cmp	w8, w23
00000000005ed0c4	b.ge	0x5ed0dc
00000000005ed0c8	mov	w0, #0x0
00000000005ed0cc	cbnz	w23, 0x5ed134
00000000005ed0d0	ldrh	w8, [x21, #0x48]
00000000005ed0d4	cmp	w8, #0x17
00000000005ed0d8	b.hi	0x5ed134
00000000005ed0dc	mov	w8, #0x4158
00000000005ed0e0	ldrsw	x23, [x21, x8]
00000000005ed0e4	add	x24, x21, #0x88
00000000005ed0e8	mov	x0, x24
00000000005ed0ec	bl	__ZNK6MolKey13Width_InBytesEv
00000000005ed0f0	smaddl	x23, w0, w25, x23
00000000005ed0f4	mov	w22, w22
00000000005ed0f8	mov	x0, x24
00000000005ed0fc	bl	__ZNK6MolKey13Width_InBytesEv
00000000005ed100	sxtw	x8, w0
00000000005ed104	mul	x2, x8, x22
00000000005ed108	add	x0, x21, #0x8
00000000005ed10c	mov	x1, x23
00000000005ed110	mov	x3, x19
00000000005ed114	cbz	w20, 0x5ed14c
00000000005ed118	ldp	x29, x30, [sp, #0x40]
00000000005ed11c	ldp	x20, x19, [sp, #0x30]
00000000005ed120	ldp	x22, x21, [sp, #0x20]
00000000005ed124	ldp	x24, x23, [sp, #0x10]
00000000005ed128	ldp	x26, x25, [sp], #0x50
00000000005ed12c	b	__ZN6ccFile11ExciseChunkExxPP5ccErr
00000000005ed130	mov	w0, #0x1
00000000005ed134	ldp	x29, x30, [sp, #0x40]
00000000005ed138	ldp	x20, x19, [sp, #0x30]
00000000005ed13c	ldp	x22, x21, [sp, #0x20]
00000000005ed140	ldp	x24, x23, [sp, #0x10]
00000000005ed144	ldp	x26, x25, [sp], #0x50
00000000005ed148	ret
00000000005ed14c	ldp	x29, x30, [sp, #0x40]
00000000005ed150	ldp	x20, x19, [sp, #0x30]
00000000005ed154	ldp	x22, x21, [sp, #0x20]
00000000005ed158	ldp	x24, x23, [sp, #0x10]
00000000005ed15c	ldp	x26, x25, [sp], #0x50
00000000005ed160	b	__ZN6ccFile16InsertBlankChunkExxPP5ccErr
```

### `Keyfile::UpdateBitscreenStatistics(MolKey const&, ccScreen const*)`

- **符号原名**：`__ZN7Keyfile25UpdateBitscreenStatisticsERK6MolKeyPK8ccScreen`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000005ed6d0	sub	sp, sp, #0xa0
00000000005ed6d4	stp	x24, x23, [sp, #0x60]
00000000005ed6d8	stp	x22, x21, [sp, #0x70]
00000000005ed6dc	stp	x20, x19, [sp, #0x80]
00000000005ed6e0	stp	x29, x30, [sp, #0x90]
00000000005ed6e4	add	x29, sp, #0x90
00000000005ed6e8	mov	x20, x2
00000000005ed6ec	mov	x19, x0
00000000005ed6f0	add	x8, sp, #0x8
00000000005ed6f4	mov	x0, x1
00000000005ed6f8	bl	__ZNK6MolKey9GetScreenEv
00000000005ed6fc	add	x0, sp, #0x8
00000000005ed700	mov	w1, #-0x1
00000000005ed704	bl	__ZNK5ccSet7NextMemEi
00000000005ed708	mov	x1, x0
00000000005ed70c	mov	w8, #0x417c
00000000005ed710	add	x21, x19, x8
00000000005ed714	mov	w22, #0x64
00000000005ed718	mov	w23, #0x16
00000000005ed71c	cmn	w1, #0x1
00000000005ed720	b.eq	0x5ed754
00000000005ed724	ldr	w8, [x21]
00000000005ed728	cmp	w8, #0x2d
00000000005ed72c	csel	w8, w23, w22, lt
00000000005ed730	add	w8, w8, w1
00000000005ed734	ldr	x9, [x19, #0x4160]
00000000005ed738	ldr	w10, [x9, w8, sxtw #2]
00000000005ed73c	add	w10, w10, #0x1
00000000005ed740	str	w10, [x9, w8, sxtw #2]
00000000005ed744	add	x0, sp, #0x8
00000000005ed748	bl	__ZNK5ccSet7NextMemEi
00000000005ed74c	mov	x1, x0
00000000005ed750	b	0x5ed71c
00000000005ed754	cbz	x20, 0x5ed7bc
00000000005ed758	ldrh	w8, [x19, #0x48]
00000000005ed75c	cmp	w8, #0x21
00000000005ed760	b.lo	0x5ed7bc
00000000005ed764	mov	x0, x20
00000000005ed768	bl	__ZNK8ccScreen22StatisticsAreAvailableEv
00000000005ed76c	cbz	w0, 0x5ed78c
00000000005ed770	mov	x0, x20
00000000005ed774	bl	__ZNK8ccScreen13GetStatisticsEv
00000000005ed778	ldr	w8, [x0, #0xbc]
00000000005ed77c	ldr	x9, [x19, #0x4160]
00000000005ed780	ldr	w10, [x9, #0x3c]
00000000005ed784	add	w8, w10, w8
00000000005ed788	str	w8, [x9, #0x3c]
00000000005ed78c	ldrh	w8, [x19, #0x48]
00000000005ed790	cmp	w8, #0x42
00000000005ed794	b.lo	0x5ed7bc
00000000005ed798	mov	x0, x20
00000000005ed79c	bl	__ZNK8ccScreen9GetBitsetEv
00000000005ed7a0	ldr	w8, [x0, #0x50]
00000000005ed7a4	cmn	w8, #0x1
00000000005ed7a8	b.ne	0x5ed7bc
00000000005ed7ac	ldr	x8, [x19, #0x4160]
00000000005ed7b0	ldr	w9, [x8, #0x8c]
00000000005ed7b4	add	w9, w9, #0x1
00000000005ed7b8	str	w9, [x8, #0x8c]
00000000005ed7bc	add	x0, sp, #0x8
00000000005ed7c0	bl	__ZN5ccSetD1Ev
00000000005ed7c4	ldp	x29, x30, [sp, #0x90]
00000000005ed7c8	ldp	x20, x19, [sp, #0x80]
00000000005ed7cc	ldp	x22, x21, [sp, #0x70]
00000000005ed7d0	ldp	x24, x23, [sp, #0x60]
00000000005ed7d4	add	sp, sp, #0xa0
00000000005ed7d8	ret
00000000005ed7dc	b	0x5ed7e0
00000000005ed7e0	mov	x19, x0
00000000005ed7e4	add	x0, sp, #0x8
00000000005ed7e8	bl	__ZN5ccSetD1Ev
00000000005ed7ec	mov	x0, x19
00000000005ed7f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::ZeroKey(int, bool, bool, bool)`

- **符号原名**：`__ZN7Keyfile7ZeroKeyEibbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000005ec1bc	sub	sp, sp, #0xf0
00000000005ec1c0	stp	x24, x23, [sp, #0xb0]
00000000005ec1c4	stp	x22, x21, [sp, #0xc0]
00000000005ec1c8	stp	x20, x19, [sp, #0xd0]
00000000005ec1cc	stp	x29, x30, [sp, #0xe0]
00000000005ec1d0	add	x29, sp, #0xe0
00000000005ec1d4	mov	x20, x4
00000000005ec1d8	mov	x21, x3
00000000005ec1dc	mov	x23, x2
00000000005ec1e0	mov	x22, x1
00000000005ec1e4	mov	x19, x0
00000000005ec1e8	adrp	x8, 952 ; 0x9a4000
00000000005ec1ec	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005ec1f0	ldr	x8, [x8]
00000000005ec1f4	stur	x8, [x29, #-0x38]
00000000005ec1f8	bl	__ZNK9MolDBFile6IsOpenEv
00000000005ec1fc	cbz	w0, 0x5ec284
00000000005ec200	ldrh	w1, [x19, #0x48]
00000000005ec204	mov	x0, sp
00000000005ec208	bl	__ZN6MolKeyC1Et
00000000005ec20c	ldr	x1, [x19, #0x120]
00000000005ec210	mov	x0, sp
00000000005ec214	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000005ec218	cbz	w23, 0x5ec228
00000000005ec21c	ldrh	w8, [sp, #0x12]
00000000005ec220	orr	w8, w8, #0x8000
00000000005ec224	strh	w8, [sp, #0x12]
00000000005ec228	mov	x2, sp
00000000005ec22c	mov	x0, x19
00000000005ec230	mov	x1, x22
00000000005ec234	bl	__ZN7Keyfile6PutKeyEiR6MolKey
00000000005ec238	cbz	w21, 0x5ec27c
00000000005ec23c	ldrh	w8, [x19, #0x48]
00000000005ec240	cmp	w8, #0x1b
00000000005ec244	b.lo	0x5ec264
00000000005ec248	ldr	x8, [x19, #0x4160]
00000000005ec24c	ldr	w9, [x8]
00000000005ec250	add	w9, w9, #0x1
00000000005ec254	str	w9, [x8]
00000000005ec258	ldr	w9, [x8, #0x8]
00000000005ec25c	add	w9, w9, #0x1
00000000005ec260	str	w9, [x8, #0x8]
00000000005ec264	tbnz	w20, #0x0, 0x5ec27c
00000000005ec268	mov	x0, x19
00000000005ec26c	bl	__ZNK9MolDBFile6IsOpenEv
00000000005ec270	cbz	w0, 0x5ec27c
00000000005ec274	mov	x0, x19
00000000005ec278	bl	__ZN7Keyfile15WriteStatisticsEv
00000000005ec27c	mov	x0, sp
00000000005ec280	bl	__ZN6MolKeyD1Ev
00000000005ec284	ldur	x8, [x29, #-0x38]
00000000005ec288	adrp	x9, 952 ; 0x9a4000
00000000005ec28c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005ec290	ldr	x9, [x9]
00000000005ec294	cmp	x9, x8
00000000005ec298	b.ne	0x5ec2b4
00000000005ec29c	ldp	x29, x30, [sp, #0xe0]
00000000005ec2a0	ldp	x20, x19, [sp, #0xd0]
00000000005ec2a4	ldp	x22, x21, [sp, #0xc0]
00000000005ec2a8	ldp	x24, x23, [sp, #0xb0]
00000000005ec2ac	add	sp, sp, #0xf0
00000000005ec2b0	ret
00000000005ec2b4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000005ec2b8	mov	x19, x0
00000000005ec2bc	mov	x0, sp
00000000005ec2c0	bl	__ZN6MolKeyD1Ev
00000000005ec2c4	mov	x0, x19
00000000005ec2c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::UpdateReactionStatistics(unsigned int)`

- **符号原名**：`__ZN7Keyfile24UpdateReactionStatisticsEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000005ed5cc	sub	sp, sp, #0x50
00000000005ed5d0	stp	x22, x21, [sp, #0x20]
00000000005ed5d4	stp	x20, x19, [sp, #0x30]
00000000005ed5d8	stp	x29, x30, [sp, #0x40]
00000000005ed5dc	add	x29, sp, #0x40
00000000005ed5e0	mov	x21, x1
00000000005ed5e4	mov	x20, x0
00000000005ed5e8	ldrh	w1, [x0, #0x48]
00000000005ed5ec	mov	x0, sp
00000000005ed5f0	bl	__ZN13mstStatisticsC2Et
00000000005ed5f4	ldp	x19, x22, [sp]
00000000005ed5f8	sub	x8, x22, x19
00000000005ed5fc	cmp	x8, #0x1
00000000005ed600	b.lt	0x5ed624
00000000005ed604	lsr	x9, x8, #2
00000000005ed608	cmp	x8, #0x3
00000000005ed60c	cset	w8, hi
00000000005ed610	sub	x8, x9, x8
00000000005ed614	lsl	x8, x8, #2
00000000005ed618	add	x1, x8, #0x4
00000000005ed61c	mov	x0, x19
00000000005ed620	bl	0x889454 ; symbol stub for: _bzero
00000000005ed624	mov	w8, #0x1
00000000005ed628	str	w8, [x19, #0x4]
00000000005ed62c	and	w8, w21, #0x1
00000000005ed630	str	w8, [x19, #0x10]
00000000005ed634	dup.2s	v0, w21
00000000005ed638	adrp	x8, 891 ; 0x968000
00000000005ed63c	ldr	d1, [x8, #0x980]
00000000005ed640	ushl.2s	v1, v0, v1
00000000005ed644	ubfx	w8, w21, #4, #1
00000000005ed648	str	w8, [x19, #0x20]
00000000005ed64c	ubfx	w8, w21, #5, #1
00000000005ed650	stp	w8, wzr, [x19, #0x28]
00000000005ed654	movi.2s	v2, #0x1
00000000005ed658	and.8b	v1, v1, v2
00000000005ed65c	str	d1, [x19, #0x18]
00000000005ed660	adrp	x8, 891 ; 0x968000
00000000005ed664	ldr	d1, [x8, #0x988]
00000000005ed668	ushl.2s	v0, v0, v1
00000000005ed66c	and.8b	v0, v0, v2
00000000005ed670	str	d0, [x19, #0x30]
00000000005ed674	ubfx	w8, w21, #9, #1
00000000005ed678	str	w8, [x19, #0x38]
00000000005ed67c	cmp	x19, x22
00000000005ed680	b.eq	0x5ed6b0
00000000005ed684	mov	x8, #0x0
00000000005ed688	ldr	x9, [x20, #0x4160]
00000000005ed68c	ldr	w10, [x19, x8]
00000000005ed690	ldr	w11, [x9, x8]
00000000005ed694	add	w10, w11, w10
00000000005ed698	str	w10, [x9, x8]
00000000005ed69c	add	x8, x8, #0x4
00000000005ed6a0	add	x10, x19, x8
00000000005ed6a4	cmp	x10, x22
00000000005ed6a8	b.ne	0x5ed68c
00000000005ed6ac	cbz	x19, 0x5ed6bc
00000000005ed6b0	str	x19, [sp, #0x8]
00000000005ed6b4	mov	x0, x19
00000000005ed6b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ed6bc	ldp	x29, x30, [sp, #0x40]
00000000005ed6c0	ldp	x20, x19, [sp, #0x30]
00000000005ed6c4	ldp	x22, x21, [sp, #0x20]
00000000005ed6c8	add	sp, sp, #0x50
00000000005ed6cc	ret
```

### `Keyfile::CreateKeyfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const*)`

- **符号原名**：`__ZN7Keyfile13CreateKeyfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtPS7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000005eb0b4	sub	sp, sp, #0x90
00000000005eb0b8	stp	x24, x23, [sp, #0x50]
00000000005eb0bc	stp	x22, x21, [sp, #0x60]
00000000005eb0c0	stp	x20, x19, [sp, #0x70]
00000000005eb0c4	stp	x29, x30, [sp, #0x80]
00000000005eb0c8	add	x29, sp, #0x80
00000000005eb0cc	mov	x21, x3
00000000005eb0d0	mov	x20, x1
00000000005eb0d4	mov	x19, x0
00000000005eb0d8	adrp	x8, 1020 ; 0x9e7000
00000000005eb0dc	add	x8, x8, #0xe86
00000000005eb0e0	ldrh	w8, [x8]
00000000005eb0e4	cmp	w2, #0x0
00000000005eb0e8	csel	w24, w8, w2, eq
00000000005eb0ec	mov	x23, x0
00000000005eb0f0	ldr	x8, [x23], #0x88
00000000005eb0f4	ldr	x8, [x8, #0x10]
00000000005eb0f8	blr	x8
00000000005eb0fc	mov	x1, x0
00000000005eb100	and	w22, w24, #0xffff
00000000005eb104	mov	x0, sp
00000000005eb108	mov	x2, x22
00000000005eb10c	mov	w3, #0x0
00000000005eb110	mov	w4, #-0x1
00000000005eb114	mov	w5, #0x0
00000000005eb118	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000005eb11c	mov	x1, sp
00000000005eb120	mov	x0, x23
00000000005eb124	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000005eb128	ldr	x8, [x19]
00000000005eb12c	ldr	x8, [x8, #0x18]
00000000005eb130	mov	x0, x19
00000000005eb134	mov	x1, x22
00000000005eb138	blr	x8
00000000005eb13c	ldr	w8, [sp]
00000000005eb140	cmp	w8, #0x2
00000000005eb144	b.ne	0x5eb158
00000000005eb148	mov	w0, #0x2
00000000005eb14c	mov	x1, x20
00000000005eb150	mov	w2, #0x20
00000000005eb154	bl	__ZN9MolDBFile6DeleteE11mstFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPP5ccErr
00000000005eb158	cbz	x21, 0x5eb168
00000000005eb15c	mov	x0, x19
00000000005eb160	mov	x1, x21
00000000005eb164	bl	__ZN7Keyfile20LoadFromTemplateFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005eb168	and	w2, w24, #0xffff
00000000005eb16c	mov	x0, x19
00000000005eb170	mov	x1, x20
00000000005eb174	bl	__ZN9MolDBFile11Create_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt
00000000005eb178	mov	x0, x19
00000000005eb17c	bl	__ZN7Keyfile13InitKeyHeaderEv
00000000005eb180	mov	x0, sp
00000000005eb184	bl	__ZN16ScreenParametersD1Ev
00000000005eb188	ldp	x29, x30, [sp, #0x80]
00000000005eb18c	ldp	x20, x19, [sp, #0x70]
00000000005eb190	ldp	x22, x21, [sp, #0x60]
00000000005eb194	ldp	x24, x23, [sp, #0x50]
00000000005eb198	add	sp, sp, #0x90
00000000005eb19c	ret
00000000005eb1a0	mov	x19, x0
00000000005eb1a4	mov	x0, sp
00000000005eb1a8	bl	__ZN16ScreenParametersD1Ev
00000000005eb1ac	mov	x0, x19
00000000005eb1b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::ComputeScreenAndPutKey(int, ccMoleculeOrReaction const&, MolKey&, bool)`

- **符号原名**：`__ZN7Keyfile22ComputeScreenAndPutKeyEiRK20ccMoleculeOrReactionR6MolKeyb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000005eeb4c	stp	x24, x23, [sp, #-0x40]!
00000000005eeb50	stp	x22, x21, [sp, #0x10]
00000000005eeb54	stp	x20, x19, [sp, #0x20]
00000000005eeb58	stp	x29, x30, [sp, #0x30]
00000000005eeb5c	add	x29, sp, #0x30
00000000005eeb60	mov	x21, x4
00000000005eeb64	mov	x22, x3
00000000005eeb68	mov	x23, x2
00000000005eeb6c	mov	x24, x1
00000000005eeb70	mov	x19, x0
00000000005eeb74	bl	__ZNK9MolDBFile6IsOpenEv
00000000005eeb78	cbz	w0, 0x5eec04
00000000005eeb7c	ldr	x1, [x19, #0x120]
00000000005eeb80	mov	x0, x22
00000000005eeb84	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000005eeb88	mov	x0, x19
00000000005eeb8c	mov	x1, x23
00000000005eeb90	mov	w2, #0x0
00000000005eeb94	bl	__ZNK7Keyfile28ComputeScreenForRegistrationERK20ccMoleculeOrReactionj
00000000005eeb98	mov	x20, x0
00000000005eeb9c	bl	__ZNK8ccScreen9GetBitsetEv
00000000005eeba0	mov	x1, x0
00000000005eeba4	mov	x0, x22
00000000005eeba8	bl	__ZN6MolKey9SetScreenERK5ccSet
00000000005eebac	mov	x0, x19
00000000005eebb0	mov	x1, x24
00000000005eebb4	mov	x2, x22
00000000005eebb8	bl	__ZN7Keyfile6PutKeyEiR6MolKey
00000000005eebbc	mov	x0, x19
00000000005eebc0	mov	x1, x23
00000000005eebc4	mov	x2, x22
00000000005eebc8	bl	__ZN7Keyfile13LogStatisticsEPK20ccMoleculeOrReactionPK6MolKeyPK8ccScreen
00000000005eebcc	tbnz	w21, #0x0, 0x5eebe4
00000000005eebd0	mov	x0, x19
00000000005eebd4	bl	__ZNK9MolDBFile6IsOpenEv
00000000005eebd8	cbz	w0, 0x5eebe4
00000000005eebdc	mov	x0, x19
00000000005eebe0	bl	__ZN7Keyfile15WriteStatisticsEv
00000000005eebe4	ldr	x8, [x20]
00000000005eebe8	ldr	x1, [x8, #0x8]
00000000005eebec	mov	x0, x20
00000000005eebf0	ldp	x29, x30, [sp, #0x30]
00000000005eebf4	ldp	x20, x19, [sp, #0x20]
00000000005eebf8	ldp	x22, x21, [sp, #0x10]
00000000005eebfc	ldp	x24, x23, [sp], #0x40
00000000005eec00	br	x1
00000000005eec04	ldp	x29, x30, [sp, #0x30]
00000000005eec08	ldp	x20, x19, [sp, #0x20]
00000000005eec0c	ldp	x22, x21, [sp, #0x10]
00000000005eec10	ldp	x24, x23, [sp], #0x40
00000000005eec14	ret
00000000005eec18	mov	x19, x0
00000000005eec1c	ldr	x8, [x20]
00000000005eec20	ldr	x8, [x8, #0x8]
00000000005eec24	mov	x0, x20
00000000005eec28	blr	x8
00000000005eec2c	mov	x0, x19
00000000005eec30	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::Keyfile()`

- **符号原名**：`__ZN7KeyfileC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000005eaeac	stp	x22, x21, [sp, #-0x30]!
00000000005eaeb0	stp	x20, x19, [sp, #0x10]
00000000005eaeb4	stp	x29, x30, [sp, #0x20]
00000000005eaeb8	add	x29, sp, #0x20
00000000005eaebc	mov	x19, x0
00000000005eaec0	bl	__ZN9MolDBFileC2Ev
00000000005eaec4	adrp	x8, 995 ; 0x9cd000
00000000005eaec8	add	x8, x8, #0x258
00000000005eaecc	mov	x20, x0
00000000005eaed0	str	x8, [x20], #0x88
00000000005eaed4	mov	x0, x20
00000000005eaed8	mov	w1, #0x0
00000000005eaedc	bl	__ZN6MolKeyC1Et
00000000005eaee0	mov	w8, #0x4144
00000000005eaee4	add	x8, x19, x8
00000000005eaee8	mov	w9, #0x4130
00000000005eaeec	add	x9, x19, x9
00000000005eaef0	movi.2d	v0, #0000000000000000
00000000005eaef4	str	q0, [x19, #0x4130]
00000000005eaef8	strb	wzr, [x9, #0x10]
00000000005eaefc	movi	d1, #0xffffffff00000000
00000000005eaf00	str	d1, [x8]
00000000005eaf04	mov	w9, #0x1
00000000005eaf08	str	w9, [x8, #0x8]
00000000005eaf0c	mov	w8, #0x4160
00000000005eaf10	add	x21, x19, x8
00000000005eaf14	str	q0, [x19, #0x4150]
00000000005eaf18	mov	x0, x21
00000000005eaf1c	mov	w1, #0x0
00000000005eaf20	bl	__ZN13mstStatisticsC2Et
00000000005eaf24	ldr	x8, [x19]
00000000005eaf28	ldr	x8, [x8, #0x18]
00000000005eaf2c	mov	x0, x19
00000000005eaf30	mov	w1, #0x0
00000000005eaf34	blr	x8
00000000005eaf38	mov	x0, x19
00000000005eaf3c	ldp	x29, x30, [sp, #0x20]
00000000005eaf40	ldp	x20, x19, [sp, #0x10]
00000000005eaf44	ldp	x22, x21, [sp], #0x30
00000000005eaf48	ret
00000000005eaf4c	mov	x8, x21
00000000005eaf50	mov	x21, x0
00000000005eaf54	ldr	x0, [x8]
00000000005eaf58	cbz	x0, 0x5eaf6c
00000000005eaf5c	str	x0, [x19, #0x4168]
00000000005eaf60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eaf64	b	0x5eaf6c
00000000005eaf68	mov	x21, x0
00000000005eaf6c	mov	x0, x20
00000000005eaf70	bl	__ZN6MolKeyD1Ev
00000000005eaf74	b	0x5eaf7c
00000000005eaf78	mov	x21, x0
00000000005eaf7c	mov	x0, x19
00000000005eaf80	bl	__ZN9MolDBFileD2Ev
00000000005eaf84	mov	x0, x21
00000000005eaf88	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::SetStatistics(mstStatistics const&)`

- **符号原名**：`__ZN7Keyfile13SetStatisticsERK13mstStatistics`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000005ed364	sub	sp, sp, #0x40
00000000005ed368	stp	x20, x19, [sp, #0x20]
00000000005ed36c	stp	x29, x30, [sp, #0x30]
00000000005ed370	add	x29, sp, #0x30
00000000005ed374	mov	x20, x1
00000000005ed378	mov	x19, x0
00000000005ed37c	mov	w8, #0x4160
00000000005ed380	add	x0, x0, x8
00000000005ed384	cmp	x0, x1
00000000005ed388	b.eq	0x5ed39c
00000000005ed38c	ldp	x1, x2, [x20]
00000000005ed390	sub	x8, x2, x1
00000000005ed394	asr	x3, x8, #2
00000000005ed398	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE18__assign_with_sizeB8ue170006IPjS5_EEvT_T0_l
00000000005ed39c	ldr	x8, [x20, #0x18]
00000000005ed3a0	str	x8, [x19, #0x4178]
00000000005ed3a4	ldr	w8, [x19, #0x50]
00000000005ed3a8	cmp	w8, #0x1
00000000005ed3ac	b.hi	0x5ed3fc
00000000005ed3b0	ldrsb	w8, [x19, #0x47]
00000000005ed3b4	tbnz	w8, #0x1f, 0x5ed3d0
00000000005ed3b8	add	x8, x19, #0x30
00000000005ed3bc	ldr	q0, [x8]
00000000005ed3c0	str	q0, [sp]
00000000005ed3c4	ldr	x8, [x8, #0x10]
00000000005ed3c8	str	x8, [sp, #0x10]
00000000005ed3cc	b	0x5ed3dc
00000000005ed3d0	ldp	x1, x2, [x19, #0x30]
00000000005ed3d4	mov	x0, sp
00000000005ed3d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005ed3dc	mov	x1, sp
00000000005ed3e0	mov	w0, #0xb7b
00000000005ed3e4	mov	w2, #0x0
00000000005ed3e8	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000005ed3ec	ldrsb	w8, [sp, #0x17]
00000000005ed3f0	tbz	w8, #0x1f, 0x5ed3fc
00000000005ed3f4	ldr	x0, [sp]
00000000005ed3f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ed3fc	mov	x0, x19
00000000005ed400	bl	__ZN7Keyfile15WriteStatisticsEv
00000000005ed404	ldp	x29, x30, [sp, #0x30]
00000000005ed408	ldp	x20, x19, [sp, #0x20]
00000000005ed40c	add	sp, sp, #0x40
00000000005ed410	ret
00000000005ed414	mov	x19, x0
00000000005ed418	ldrsb	w8, [sp, #0x17]
00000000005ed41c	tbz	w8, #0x1f, 0x5ed428
00000000005ed420	ldr	x0, [sp]
00000000005ed424	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ed428	mov	x0, x19
00000000005ed42c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::PosnToKey(int) const`

- **符号原名**：`__ZNK7Keyfile9PosnToKeyEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000005ebbe4	stp	x22, x21, [sp, #-0x30]!
00000000005ebbe8	stp	x20, x19, [sp, #0x10]
00000000005ebbec	stp	x29, x30, [sp, #0x20]
00000000005ebbf0	add	x29, sp, #0x20
00000000005ebbf4	mov	x20, x1
00000000005ebbf8	mov	x19, x0
00000000005ebbfc	bl	__ZNK7Keyfile7NumKeysEv
00000000005ebc00	mov	x21, x0
00000000005ebc04	mov	x0, x19
00000000005ebc08	bl	__ZNK7Keyfile7NumKeysEv
00000000005ebc0c	subs	w22, w20, #0x1
00000000005ebc10	b.lt	0x5ebc20
00000000005ebc14	add	w8, w0, w21
00000000005ebc18	cmp	w8, w20
00000000005ebc1c	b.ge	0x5ebc34
00000000005ebc20	mov	x0, #0x0
00000000005ebc24	cbnz	w20, 0x5ebc94
00000000005ebc28	ldrh	w8, [x19, #0x48]
00000000005ebc2c	cmp	w8, #0x17
00000000005ebc30	b.hi	0x5ebc94
00000000005ebc34	mov	w8, #0x4140
00000000005ebc38	add	x21, x19, x8
00000000005ebc3c	ldrsw	x20, [x21, #0x18]
00000000005ebc40	add	x0, x19, #0x88
00000000005ebc44	bl	__ZNK6MolKey13Width_InBytesEv
00000000005ebc48	smaddl	x20, w0, w22, x20
00000000005ebc4c	ldr	x8, [x19, #0x4138]
00000000005ebc50	cmp	x20, x8
00000000005ebc54	b.gt	0x5ebc6c
00000000005ebc58	ldr	x8, [x19, #0x4130]
00000000005ebc5c	cmp	x20, x8
00000000005ebc60	b.lt	0x5ebc6c
00000000005ebc64	ldrb	w9, [x21]
00000000005ebc68	cbz	w9, 0x5ebc80
00000000005ebc6c	mov	x0, x19
00000000005ebc70	mov	x1, x20
00000000005ebc74	bl	__ZNK7Keyfile7ReadBufEx
00000000005ebc78	cbz	w0, 0x5ebc90
00000000005ebc7c	ldr	x8, [x19, #0x4130]
00000000005ebc80	sub	w8, w20, w8
00000000005ebc84	add	x8, x19, x8
00000000005ebc88	add	x0, x8, #0x130
00000000005ebc8c	b	0x5ebc94
00000000005ebc90	mov	x0, #0x0
00000000005ebc94	ldp	x29, x30, [sp, #0x20]
00000000005ebc98	ldp	x20, x19, [sp, #0x10]
00000000005ebc9c	ldp	x22, x21, [sp], #0x30
00000000005ebca0	ret
```

### `Keyfile::FindNextDeletedSlot(int) const`

- **符号原名**：`__ZNK7Keyfile19FindNextDeletedSlotEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
00000000005ed494	stp	x22, x21, [sp, #-0x30]!
00000000005ed498	stp	x20, x19, [sp, #0x10]
00000000005ed49c	stp	x29, x30, [sp, #0x20]
00000000005ed4a0	add	x29, sp, #0x20
00000000005ed4a4	mov	x21, x1
00000000005ed4a8	mov	x19, x0
00000000005ed4ac	mov	x20, x1
00000000005ed4b0	cmn	w1, #0x1
00000000005ed4b4	b.ne	0x5ed4c0
00000000005ed4b8	mov	w8, #0x414c
00000000005ed4bc	ldr	w20, [x19, x8]
00000000005ed4c0	mov	x0, x19
00000000005ed4c4	mov	w1, #0x1
00000000005ed4c8	mov	w2, #0x1
00000000005ed4cc	bl	__ZNK7Keyfile6GetKeyEib
00000000005ed4d0	mov	x0, x19
00000000005ed4d4	bl	__ZNK7Keyfile7NumKeysEv
00000000005ed4d8	cmp	w20, w0
00000000005ed4dc	b.gt	0x5ed514
00000000005ed4e0	add	w22, w0, #0x1
00000000005ed4e4	cmp	w20, #0x1
00000000005ed4e8	b.lt	0x5ed504
00000000005ed4ec	mov	x0, x19
00000000005ed4f0	mov	x1, x20
00000000005ed4f4	mov	w2, #0x0
00000000005ed4f8	bl	__ZNK7Keyfile6GetKeyEib
00000000005ed4fc	ldrsh	w8, [x0, #0x12]
00000000005ed500	tbnz	w8, #0x1f, 0x5ed538
00000000005ed504	add	w20, w20, #0x1
00000000005ed508	cmp	w22, w20
00000000005ed50c	b.ne	0x5ed4e4
00000000005ed510	mov	x20, x22
00000000005ed514	mov	w0, #-0x1
00000000005ed518	cmn	w21, #0x1
00000000005ed51c	b.ne	0x5ed528
00000000005ed520	mov	w8, #0x414c
00000000005ed524	str	w20, [x19, x8]
00000000005ed528	ldp	x29, x30, [sp, #0x20]
00000000005ed52c	ldp	x20, x19, [sp, #0x10]
00000000005ed530	ldp	x22, x21, [sp], #0x30
00000000005ed534	ret
00000000005ed538	mov	x0, x20
00000000005ed53c	b	0x5ed518
```

### `Keyfile::LoadFromTemplateFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7Keyfile20LoadFromTemplateFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000005eb1b4	sub	sp, sp, #0x80
00000000005eb1b8	stp	x22, x21, [sp, #0x50]
00000000005eb1bc	stp	x20, x19, [sp, #0x60]
00000000005eb1c0	stp	x29, x30, [sp, #0x70]
00000000005eb1c4	add	x29, sp, #0x70
00000000005eb1c8	mov	x20, x1
00000000005eb1cc	mov	x19, x0
00000000005eb1d0	mov	x0, sp
00000000005eb1d4	mov	w1, #0x2
00000000005eb1d8	mov	w2, #0x0
00000000005eb1dc	mov	w3, #0x0
00000000005eb1e0	mov	w4, #-0x1
00000000005eb1e4	mov	w5, #0x0
00000000005eb1e8	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000005eb1ec	ldrh	w21, [x19, #0x48]
00000000005eb1f0	ldr	x8, [x19]
00000000005eb1f4	ldr	x8, [x8, #0x10]
00000000005eb1f8	mov	x0, x19
00000000005eb1fc	blr	x8
00000000005eb200	mov	x2, x0
00000000005eb204	mov	x3, sp
00000000005eb208	mov	x0, x20
00000000005eb20c	mov	x1, x21
00000000005eb210	bl	__ZN7Keyfile20LoadFromTemplateFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt11mstFileTypeR16ScreenParameters
00000000005eb214	mov	x20, x0
00000000005eb218	tbz	w0, #0x0, 0x5eb228
00000000005eb21c	add	x0, x19, #0x88
00000000005eb220	mov	x1, sp
00000000005eb224	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000005eb228	mov	x0, sp
00000000005eb22c	bl	__ZN16ScreenParametersD1Ev
00000000005eb230	mov	x0, x20
00000000005eb234	ldp	x29, x30, [sp, #0x70]
00000000005eb238	ldp	x20, x19, [sp, #0x60]
00000000005eb23c	ldp	x22, x21, [sp, #0x50]
00000000005eb240	add	sp, sp, #0x80
00000000005eb244	ret
00000000005eb248	mov	x19, x0
00000000005eb24c	mov	x0, sp
00000000005eb250	bl	__ZN16ScreenParametersD1Ev
00000000005eb254	mov	x0, x19
00000000005eb258	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::SetVersion_mdbf(unsigned short)`

- **符号原名**：`__ZN7Keyfile15SetVersion_mdbfEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000005eb53c	sub	sp, sp, #0x80
00000000005eb540	stp	x20, x19, [sp, #0x60]
00000000005eb544	stp	x29, x30, [sp, #0x70]
00000000005eb548	add	x29, sp, #0x70
00000000005eb54c	mov	x19, x1
00000000005eb550	mov	x20, x0
00000000005eb554	strh	w1, [x0, #0x48]
00000000005eb558	ldr	x1, [x0, #0x120]
00000000005eb55c	add	x0, sp, #0x8
00000000005eb560	bl	__ZN16ScreenParametersC1ERKS_
00000000005eb564	add	x0, sp, #0x8
00000000005eb568	mov	x1, x19
00000000005eb56c	bl	__ZN16ScreenParameters10SetVersionEt
00000000005eb570	add	x0, x20, #0x88
00000000005eb574	add	x1, sp, #0x8
00000000005eb578	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000005eb57c	mov	w8, #0x4160
00000000005eb580	add	x0, x20, x8
00000000005eb584	str	w19, [x0, #0x1c]
00000000005eb588	cmp	w19, #0x2d
00000000005eb58c	mov	w8, #0x64
00000000005eb590	mov	w9, #0x16
00000000005eb594	csel	x1, x9, x8, lo
00000000005eb598	stur	wzr, [x29, #-0x14]
00000000005eb59c	sub	x2, x29, #0x14
00000000005eb5a0	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE6resizeEmRKj
00000000005eb5a4	add	x0, sp, #0x8
00000000005eb5a8	bl	__ZN16ScreenParametersD1Ev
00000000005eb5ac	ldp	x29, x30, [sp, #0x70]
00000000005eb5b0	ldp	x20, x19, [sp, #0x60]
00000000005eb5b4	add	sp, sp, #0x80
00000000005eb5b8	ret
00000000005eb5bc	mov	x19, x0
00000000005eb5c0	add	x0, sp, #0x8
00000000005eb5c4	bl	__ZN16ScreenParametersD1Ev
00000000005eb5c8	mov	x0, x19
00000000005eb5cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::ReadWriteHeaderMarker(char const*, bool, unsigned short)`

- **符号原名**：`__ZN7Keyfile21ReadWriteHeaderMarkerEPKcbt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000005ed164	sub	sp, sp, #0x30
00000000005ed168	stp	x20, x19, [sp, #0x10]
00000000005ed16c	stp	x29, x30, [sp, #0x20]
00000000005ed170	add	x29, sp, #0x20
00000000005ed174	ldrh	w8, [x0, #0x48]
00000000005ed178	cmp	w8, w3
00000000005ed17c	b.hs	0x5ed188
00000000005ed180	mov	w20, #0x1
00000000005ed184	b	0x5ed1e4
00000000005ed188	mov	x19, x1
00000000005ed18c	mov	w8, #0x4158
00000000005ed190	ldr	w9, [x0, x8]
00000000005ed194	add	w9, w9, #0x3
00000000005ed198	str	w9, [x0, x8]
00000000005ed19c	tbz	w2, #0x0, 0x5ed1d0
00000000005ed1a0	add	x1, sp, #0xd
00000000005ed1a4	mov	w2, #0x3
00000000005ed1a8	mov	w3, #0x20
00000000005ed1ac	mov	x4, #0x0
00000000005ed1b0	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
00000000005ed1b4	add	x0, sp, #0xd
00000000005ed1b8	mov	x1, x19
00000000005ed1bc	mov	w2, #0x3
00000000005ed1c0	bl	0x889bbc ; symbol stub for: _strncmp
00000000005ed1c4	cmp	w0, #0x0
00000000005ed1c8	cset	w20, eq
00000000005ed1cc	b	0x5ed1e4
00000000005ed1d0	mov	w20, #0x1
00000000005ed1d4	mov	x1, x19
00000000005ed1d8	mov	w2, #0x3
00000000005ed1dc	mov	w3, #0x1
00000000005ed1e0	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000005ed1e4	mov	x0, x20
00000000005ed1e8	ldp	x29, x30, [sp, #0x20]
00000000005ed1ec	ldp	x20, x19, [sp, #0x10]
00000000005ed1f0	add	sp, sp, #0x30
00000000005ed1f4	ret
```

### `Keyfile::GetKey(int, bool) const`

- **符号原名**：`__ZNK7Keyfile6GetKeyEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000005ebaa4	stp	x22, x21, [sp, #-0x30]!
00000000005ebaa8	stp	x20, x19, [sp, #0x10]
00000000005ebaac	stp	x29, x30, [sp, #0x20]
00000000005ebab0	add	x29, sp, #0x20
00000000005ebab4	mov	x21, x2
00000000005ebab8	mov	x20, x1
00000000005ebabc	mov	x19, x0
00000000005ebac0	bl	__ZNK7Keyfile7NumKeysEv
00000000005ebac4	cmp	w20, #0x1
00000000005ebac8	b.lt	0x5ebad4
00000000005ebacc	cmp	w0, w20
00000000005ebad0	b.ge	0x5ebae8
00000000005ebad4	mov	x22, #0x0
00000000005ebad8	cbnz	w20, 0x5ebb1c
00000000005ebadc	ldrh	w8, [x19, #0x48]
00000000005ebae0	cmp	w8, #0x17
00000000005ebae4	b.hi	0x5ebb1c
00000000005ebae8	cbz	w21, 0x5ebaf4
00000000005ebaec	mov	x0, x19
00000000005ebaf0	bl	__ZNK7Keyfile19CheckBufNeedsRereadEv
00000000005ebaf4	mov	x0, x19
00000000005ebaf8	mov	x1, x20
00000000005ebafc	bl	__ZNK7Keyfile9PosnToKeyEi
00000000005ebb00	cbz	x0, 0x5ebb18
00000000005ebb04	mov	x1, x0
00000000005ebb08	add	x22, x19, #0x88
00000000005ebb0c	mov	x0, x22
00000000005ebb10	bl	__ZN6MolKey16UnpackFromBufferEPc
00000000005ebb14	b	0x5ebb1c
00000000005ebb18	mov	x22, #0x0
00000000005ebb1c	mov	x0, x22
00000000005ebb20	ldp	x29, x30, [sp, #0x20]
00000000005ebb24	ldp	x20, x19, [sp, #0x10]
00000000005ebb28	ldp	x22, x21, [sp], #0x30
00000000005ebb2c	ret
```

### `Keyfile::ReadBuf(long long) const`

- **符号原名**：`__ZNK7Keyfile7ReadBufEx`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000005ed540	sub	sp, sp, #0x30
00000000005ed544	stp	x20, x19, [sp, #0x10]
00000000005ed548	stp	x29, x30, [sp, #0x20]
00000000005ed54c	add	x29, sp, #0x20
00000000005ed550	mov	x19, x1
00000000005ed554	mov	x20, x0
00000000005ed558	bl	__ZNK9MolDBFile4SeekEx
00000000005ed55c	add	x1, x20, #0x130
00000000005ed560	add	x4, sp, #0x8
00000000005ed564	mov	x0, x20
00000000005ed568	mov	w2, #0x4000
00000000005ed56c	mov	w3, #0x10
00000000005ed570	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
00000000005ed574	str	x19, [x20, #0x4130]
00000000005ed578	ldr	x8, [sp, #0x8]
00000000005ed57c	add	x19, x8, x19
00000000005ed580	add	x0, x20, #0x88
00000000005ed584	bl	__ZNK6MolKey13Width_InBytesEv
00000000005ed588	sub	x8, x19, w0, sxtw
00000000005ed58c	str	x8, [x20, #0x4138]
00000000005ed590	ldr	x8, [sp, #0x8]
00000000005ed594	cmp	x8, #0x1
00000000005ed598	cset	w8, lt
00000000005ed59c	mov	w19, #0x4140
00000000005ed5a0	strb	w8, [x20, x19]
00000000005ed5a4	mov	w8, #0x4150
00000000005ed5a8	add	x0, x20, x8
00000000005ed5ac	bl	0x889c4c ; symbol stub for: _time
00000000005ed5b0	ldrb	w8, [x20, x19]
00000000005ed5b4	cmp	w8, #0x0
00000000005ed5b8	cset	w0, eq
00000000005ed5bc	ldp	x29, x30, [sp, #0x20]
00000000005ed5c0	ldp	x20, x19, [sp, #0x10]
00000000005ed5c4	add	sp, sp, #0x30
00000000005ed5c8	ret
```

### `Keyfile::ComputeScreenForRegistration(ccMoleculeOrReaction const&, unsigned int) const`

- **符号原名**：`__ZNK7Keyfile28ComputeScreenForRegistrationERK20ccMoleculeOrReactionj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000005eeac4	sub	sp, sp, #0x50
00000000005eeac8	stp	x22, x21, [sp, #0x20]
00000000005eeacc	stp	x20, x19, [sp, #0x30]
00000000005eead0	stp	x29, x30, [sp, #0x40]
00000000005eead4	add	x29, sp, #0x40
00000000005eead8	mov	x20, x2
00000000005eeadc	mov	x21, x1
00000000005eeae0	ldr	x22, [x0, #0x120]
00000000005eeae4	mov	x8, sp
00000000005eeae8	mov	x0, x22
00000000005eeaec	mov	w1, #0x1
00000000005eeaf0	bl	__ZNK16ScreenParameters25GenerateDefaultSearchOptsEb
00000000005eeaf4	mov	w0, #0x20
00000000005eeaf8	bl	0x889298 ; symbol stub for: __Znwm
00000000005eeafc	mov	x19, x0
00000000005eeb00	mov	x4, sp
00000000005eeb04	mov	x1, x21
00000000005eeb08	mov	w2, #0x0
00000000005eeb0c	mov	x3, x22
00000000005eeb10	mov	x5, x20
00000000005eeb14	mov	x6, #0x0
00000000005eeb18	mov	x7, #0x0
00000000005eeb1c	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
00000000005eeb20	mov	x0, x19
00000000005eeb24	ldp	x29, x30, [sp, #0x40]
00000000005eeb28	ldp	x20, x19, [sp, #0x30]
00000000005eeb2c	ldp	x22, x21, [sp, #0x20]
00000000005eeb30	add	sp, sp, #0x50
00000000005eeb34	ret
00000000005eeb38	mov	x20, x0
00000000005eeb3c	mov	x0, x19
00000000005eeb40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eeb44	mov	x0, x20
00000000005eeb48	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::WriteStatistics()`

- **符号原名**：`__ZN7Keyfile15WriteStatisticsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000005ed2e8	stp	x20, x19, [sp, #-0x20]!
00000000005ed2ec	stp	x29, x30, [sp, #0x10]
00000000005ed2f0	add	x29, sp, #0x10
00000000005ed2f4	ldrh	w8, [x0, #0x48]
00000000005ed2f8	cmp	w8, #0x1b
00000000005ed2fc	b.lo	0x5ed358
00000000005ed300	mov	x19, x0
00000000005ed304	mov	w8, #0x415c
00000000005ed308	add	x20, x0, x8
00000000005ed30c	ldrsw	x1, [x20]
00000000005ed310	bl	__ZNK9MolDBFile4SeekEx
00000000005ed314	ldr	x8, [x19, #0x4160]
00000000005ed318	ldr	x9, [x19, #0x4168]
00000000005ed31c	cmp	x8, x9
00000000005ed320	csel	x1, xzr, x8, eq
00000000005ed324	mov	w8, #0x64
00000000005ed328	mov	w9, #0x16
00000000005ed32c	ldp	w11, w10, [x20, #0x1c]
00000000005ed330	cmp	w10, #0x2d
00000000005ed334	csel	w8, w9, w8, lt
00000000005ed338	add	w8, w8, w11
00000000005ed33c	lsl	w8, w8, #2
00000000005ed340	sxtw	x2, w8
00000000005ed344	mov	x0, x19
00000000005ed348	mov	w3, #0x1
00000000005ed34c	ldp	x29, x30, [sp, #0x10]
00000000005ed350	ldp	x20, x19, [sp], #0x20
00000000005ed354	b	__ZN9MolDBFile8mstWriteEPKvxb
00000000005ed358	ldp	x29, x30, [sp, #0x10]
00000000005ed35c	ldp	x20, x19, [sp], #0x20
00000000005ed360	ret
```

### `Keyfile::InitType()`

- **符号原名**：`__ZN7Keyfile8InitTypeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000005eb038	sub	sp, sp, #0x70
00000000005eb03c	stp	x20, x19, [sp, #0x50]
00000000005eb040	stp	x29, x30, [sp, #0x60]
00000000005eb044	add	x29, sp, #0x60
00000000005eb048	mov	x19, x0
00000000005eb04c	ldr	x8, [x19], #0x88
00000000005eb050	ldr	x8, [x8, #0x10]
00000000005eb054	blr	x8
00000000005eb058	mov	x1, x0
00000000005eb05c	mov	x0, sp
00000000005eb060	mov	w2, #0x0
00000000005eb064	mov	w3, #0x0
00000000005eb068	mov	w4, #-0x1
00000000005eb06c	mov	w5, #0x0
00000000005eb070	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000005eb074	mov	x1, sp
00000000005eb078	mov	x0, x19
00000000005eb07c	bl	__ZN6MolKey22SetScreenParameters_mkERK16ScreenParameters
00000000005eb080	mov	x0, sp
00000000005eb084	bl	__ZN16ScreenParametersD1Ev
00000000005eb088	ldp	x29, x30, [sp, #0x60]
00000000005eb08c	ldp	x20, x19, [sp, #0x50]
00000000005eb090	add	sp, sp, #0x70
00000000005eb094	ret
00000000005eb098	mov	x19, x0
00000000005eb09c	mov	x0, sp
00000000005eb0a0	bl	__ZN16ScreenParametersD1Ev
00000000005eb0a4	mov	x0, x19
00000000005eb0a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile::IsEmpty() const`

- **符号原名**：`__ZNK7Keyfile7IsEmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000005ebd10	stp	x20, x19, [sp, #-0x20]!
00000000005ebd14	stp	x29, x30, [sp, #0x10]
00000000005ebd18	add	x29, sp, #0x10
00000000005ebd1c	mov	x19, x0
00000000005ebd20	bl	__ZNK7Keyfile7NumKeysEv
00000000005ebd24	cmp	w0, #0x1
00000000005ebd28	b.lt	0x5ebd68
00000000005ebd2c	mov	w20, #0x0
00000000005ebd30	add	w20, w20, #0x1
00000000005ebd34	mov	x0, x19
00000000005ebd38	mov	x1, x20
00000000005ebd3c	mov	w2, #0x1
00000000005ebd40	bl	__ZNK7Keyfile6GetKeyEib
00000000005ebd44	cbz	x0, 0x5ebd58
00000000005ebd48	ldrsh	w8, [x0, #0x12]
00000000005ebd4c	tbnz	w8, #0x1f, 0x5ebd70
00000000005ebd50	ldr	w8, [x0, #0xc]
00000000005ebd54	cbz	w8, 0x5ebd70
00000000005ebd58	mov	x0, x19
00000000005ebd5c	bl	__ZNK7Keyfile7NumKeysEv
00000000005ebd60	cmp	w20, w0
00000000005ebd64	b.lt	0x5ebd30
00000000005ebd68	mov	w0, #0x1
00000000005ebd6c	b	0x5ebd74
00000000005ebd70	mov	w0, #0x0
00000000005ebd74	ldp	x29, x30, [sp, #0x10]
00000000005ebd78	ldp	x20, x19, [sp], #0x20
00000000005ebd7c	ret
```

### `Keyfile::NumKeys() const`

- **符号原名**：`__ZNK7Keyfile7NumKeysEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000005ebca4	stp	x22, x21, [sp, #-0x30]!
00000000005ebca8	stp	x20, x19, [sp, #0x10]
00000000005ebcac	stp	x29, x30, [sp, #0x20]
00000000005ebcb0	add	x29, sp, #0x20
00000000005ebcb4	mov	x19, x0
00000000005ebcb8	mov	w8, #0x4140
00000000005ebcbc	add	x20, x0, x8
00000000005ebcc0	bl	__ZNK7Keyfile19CheckBufNeedsRereadEv
00000000005ebcc4	ldrb	w8, [x20]
00000000005ebcc8	cbnz	w8, 0x5ebcd4
00000000005ebccc	ldr	w8, [x20, #0x8]
00000000005ebcd0	tbz	w8, #0x1f, 0x5ebcf8
00000000005ebcd4	mov	x0, x19
00000000005ebcd8	bl	__ZNK9MolDBFile7mstSizeEv
00000000005ebcdc	ldrsw	x8, [x20, #0x18]
00000000005ebce0	sub	x21, x0, x8
00000000005ebce4	add	x0, x19, #0x88
00000000005ebce8	bl	__ZNK6MolKey13Width_InBytesEv
00000000005ebcec	sxtw	x8, w0
00000000005ebcf0	sdiv	x8, x21, x8
00000000005ebcf4	str	w8, [x20, #0x8]
00000000005ebcf8	cmp	w8, #0x0
00000000005ebcfc	csel	w0, w8, wzr, gt
00000000005ebd00	ldp	x29, x30, [sp, #0x20]
00000000005ebd04	ldp	x20, x19, [sp, #0x10]
00000000005ebd08	ldp	x22, x21, [sp], #0x30
00000000005ebd0c	ret
```

### `Keyfile::PadWithZeros(int)`

- **符号原名**：`__ZN7Keyfile12PadWithZerosEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000005ec154	stp	x22, x21, [sp, #-0x30]!
00000000005ec158	stp	x20, x19, [sp, #0x10]
00000000005ec15c	stp	x29, x30, [sp, #0x20]
00000000005ec160	add	x29, sp, #0x20
00000000005ec164	mov	x19, x1
00000000005ec168	mov	x20, x0
00000000005ec16c	bl	__ZNK9MolDBFile6IsOpenEv
00000000005ec170	cbz	w0, 0x5ec1ac
00000000005ec174	mov	x0, x20
00000000005ec178	bl	__ZNK7Keyfile7NumKeysEv
00000000005ec17c	add	w21, w0, #0x1
00000000005ec180	cmp	w21, w19
00000000005ec184	b.ge	0x5ec1ac
00000000005ec188	mov	x0, x20
00000000005ec18c	mov	x1, x21
00000000005ec190	mov	w2, #0x1
00000000005ec194	mov	w3, #0x0
00000000005ec198	mov	w4, #0x0
00000000005ec19c	bl	__ZN7Keyfile7ZeroKeyEibbb
00000000005ec1a0	add	w21, w21, #0x1
00000000005ec1a4	cmp	w19, w21
00000000005ec1a8	b.ne	0x5ec188
00000000005ec1ac	ldp	x29, x30, [sp, #0x20]
00000000005ec1b0	ldp	x20, x19, [sp, #0x10]
00000000005ec1b4	ldp	x22, x21, [sp], #0x30
00000000005ec1b8	ret
```

### `Keyfile::FindAvailSlot(bool, bool*) const`

- **符号原名**：`__ZNK7Keyfile13FindAvailSlotEbPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000005ed430	stp	x20, x19, [sp, #-0x20]!
00000000005ed434	stp	x29, x30, [sp, #0x10]
00000000005ed438	add	x29, sp, #0x10
00000000005ed43c	mov	x19, x2
00000000005ed440	mov	x20, x0
00000000005ed444	cbz	w1, 0x5ed468
00000000005ed448	mov	x0, x20
00000000005ed44c	mov	w1, #-0x1
00000000005ed450	bl	__ZNK7Keyfile19FindNextDeletedSlotEi
00000000005ed454	cmn	w0, #0x1
00000000005ed458	b.eq	0x5ed468
00000000005ed45c	mov	w8, #0x1
00000000005ed460	cbnz	x19, 0x5ed47c
00000000005ed464	b	0x5ed480
00000000005ed468	mov	x0, x20
00000000005ed46c	bl	__ZNK7Keyfile7NumKeysEv
00000000005ed470	mov	w8, #0x0
00000000005ed474	add	w0, w0, #0x1
00000000005ed478	cbz	x19, 0x5ed480
00000000005ed47c	strb	w8, [x19]
00000000005ed480	cmp	w0, #0x0
00000000005ed484	csinc	w0, w0, wzr, ne
00000000005ed488	ldp	x29, x30, [sp, #0x10]
00000000005ed48c	ldp	x20, x19, [sp], #0x20
00000000005ed490	ret
```

### `Keyfile::CheckSlotInRange(int, int) const`

- **符号原名**：`__ZNK7Keyfile16CheckSlotInRangeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000005ebb30	stp	x22, x21, [sp, #-0x30]!
00000000005ebb34	stp	x20, x19, [sp, #0x10]
00000000005ebb38	stp	x29, x30, [sp, #0x20]
00000000005ebb3c	add	x29, sp, #0x20
00000000005ebb40	mov	x21, x2
00000000005ebb44	mov	x20, x1
00000000005ebb48	mov	x19, x0
00000000005ebb4c	bl	__ZNK7Keyfile7NumKeysEv
00000000005ebb50	cmp	w20, #0x1
00000000005ebb54	b.lt	0x5ebb64
00000000005ebb58	add	w8, w0, w21
00000000005ebb5c	cmp	w8, w20
00000000005ebb60	b.ge	0x5ebb78
00000000005ebb64	mov	w0, #0x0
00000000005ebb68	cbnz	w20, 0x5ebb7c
00000000005ebb6c	ldrh	w8, [x19, #0x48]
00000000005ebb70	cmp	w8, #0x17
00000000005ebb74	b.hi	0x5ebb7c
00000000005ebb78	mov	w0, #0x1
00000000005ebb7c	ldp	x29, x30, [sp, #0x20]
00000000005ebb80	ldp	x20, x19, [sp, #0x10]
00000000005ebb84	ldp	x22, x21, [sp], #0x30
00000000005ebb88	ret
```

### `Keyfile::DeleteKey(int)`

- **符号原名**：`__ZN7Keyfile9DeleteKeyEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000005ec81c	stp	x20, x19, [sp, #-0x20]!
00000000005ec820	stp	x29, x30, [sp, #0x10]
00000000005ec824	add	x29, sp, #0x10
00000000005ec828	mov	x20, x1
00000000005ec82c	mov	x19, x0
00000000005ec830	mov	w2, #0x1
00000000005ec834	bl	__ZNK7Keyfile6GetKeyEib
00000000005ec838	cbz	x0, 0x5ec858
00000000005ec83c	mov	x2, x0
00000000005ec840	ldrh	w8, [x0, #0x12]
00000000005ec844	orr	w8, w8, #0x8000
00000000005ec848	strh	w8, [x0, #0x12]
00000000005ec84c	mov	x0, x19
00000000005ec850	mov	x1, x20
00000000005ec854	bl	__ZN7Keyfile6PutKeyEiR6MolKey
00000000005ec858	mov	w8, #0x414c
00000000005ec85c	ldr	w9, [x19, x8]
00000000005ec860	cmp	w9, w20
00000000005ec864	csel	w9, w9, w20, lt
00000000005ec868	str	w9, [x19, x8]
00000000005ec86c	ldp	x29, x30, [sp, #0x10]
00000000005ec870	ldp	x20, x19, [sp], #0x20
00000000005ec874	ret
```

### `Keyfile::CheckBufNeedsReread() const`

- **符号原名**：`__ZNK7Keyfile19CheckBufNeedsRereadEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000005ebb8c	stp	x20, x19, [sp, #-0x20]!
00000000005ebb90	stp	x29, x30, [sp, #0x10]
00000000005ebb94	add	x29, sp, #0x10
00000000005ebb98	mov	x19, x0
00000000005ebb9c	mov	w8, #0x4140
00000000005ebba0	add	x20, x0, x8
00000000005ebba4	bl	__Z16csGetRealTime_msv
00000000005ebba8	ldr	w8, [x20, #0x4]
00000000005ebbac	sub	w8, w0, w8
00000000005ebbb0	str	w0, [x20, #0x4]
00000000005ebbb4	cmp	w8, #0x65
00000000005ebbb8	b.lt	0x5ebbd8
00000000005ebbbc	add	x0, x19, #0x8
00000000005ebbc0	bl	__ZNK6ccFile16ModificationTimeEv
00000000005ebbc4	ldr	x8, [x19, #0x4150]
00000000005ebbc8	cmp	x0, x8
00000000005ebbcc	b.le	0x5ebbd8
00000000005ebbd0	mov	w8, #0x1
00000000005ebbd4	strb	w8, [x20]
00000000005ebbd8	ldp	x29, x30, [sp, #0x10]
00000000005ebbdc	ldp	x20, x19, [sp], #0x20
00000000005ebbe0	ret
```

### `Keyfile::Open_mdbf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short, bool, bool)`

- **符号原名**：`__ZN7Keyfile9Open_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000005eb5d0	stp	x20, x19, [sp, #-0x20]!
00000000005eb5d4	stp	x29, x30, [sp, #0x10]
00000000005eb5d8	add	x29, sp, #0x10
00000000005eb5dc	mov	x19, x2
00000000005eb5e0	mov	x20, x0
00000000005eb5e4	bl	__ZN9MolDBFile9Open_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb
00000000005eb5e8	ldr	x8, [x20]
00000000005eb5ec	ldr	x8, [x8, #0x18]
00000000005eb5f0	mov	x0, x20
00000000005eb5f4	mov	x1, x19
00000000005eb5f8	blr	x8
00000000005eb5fc	mov	x0, x20
00000000005eb600	bl	__ZN7Keyfile13ReadKeyHeaderEv
00000000005eb604	mov	w8, #0x4140
00000000005eb608	mov	w9, #0x1
00000000005eb60c	strb	w9, [x20, x8]
00000000005eb610	ldp	x29, x30, [sp, #0x10]
00000000005eb614	ldp	x20, x19, [sp], #0x20
00000000005eb618	ret
```

### `Keyfile::~Keyfile()`

- **符号原名**：`__ZN7KeyfileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000005eafec	stp	x20, x19, [sp, #-0x20]!
00000000005eaff0	stp	x29, x30, [sp, #0x10]
00000000005eaff4	add	x29, sp, #0x10
00000000005eaff8	mov	x19, x0
00000000005eaffc	adrp	x8, 995 ; 0x9cd000
00000000005eb000	add	x8, x8, #0x258
00000000005eb004	str	x8, [x0]
00000000005eb008	ldr	x0, [x0, #0x4160]
00000000005eb00c	cbz	x0, 0x5eb018
00000000005eb010	str	x0, [x19, #0x4168]
00000000005eb014	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005eb018	add	x0, x19, #0x88
00000000005eb01c	bl	__ZN6MolKeyD1Ev
00000000005eb020	mov	x0, x19
00000000005eb024	ldp	x29, x30, [sp, #0x10]
00000000005eb028	ldp	x20, x19, [sp], #0x20
00000000005eb02c	b	__ZN9MolDBFileD2Ev
```


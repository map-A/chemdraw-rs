# 类反汇编规范：`MDLRxnFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：55

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLRxnFile::~MDLRxnFile()` | 49 | Complex |
| `MDLRxnFile::~MDLRxnFile()` | 49 | Complex |
| `MDLRxnFile::ShouldWriteEmptySection(MDLRxnFile::ComponentIndex) const` | 26 | Medium |
| `MDLRxnFile::GetVersion() const` | 2 | Trivial/Inline |
| `MDLRxnFile::NumProducts() const` | 2 | Trivial/Inline |
| `MDLRxnFile::NumReagents() const` | 2 | Trivial/Inline |
| `MDLRxnFile::IsEmpty() const` | 13 | Medium |
| `MDLRxnFile::ReadRLogic(CDXRLogic const*)` | 177 | Complex |
| `MDLRxnFile::ReadAltGroups(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, bool)` | 198 | Complex |
| `MDLRxnFile::GetComponent(MDLRxnFile::ComponentIndex) const` | 33 | Complex |
| `MDLRxnFile::GetComponent(MDLRxnFile::ComponentIndex)` | 33 | Complex |
| `MDLRxnFile::MDLRxnFile(CDXObject const*, MDLWriteESCMode, MDLRxnFile::ArrowFragmentPolicy)` | 973 | Complex |
| `MDLRxnFile::ProcessStep(CDXReactionStep const&)` | 35 | Complex |
| `MDLRxnFile::ProcessReagents(std::__1::vector<int, std::__1::allocator<int>> const&)` | 15 | Medium |
| `MDLRxnFile::GetWriteESCMode() const` | 2 | Trivial/Inline |
| `MDLRxnFile::GetProgramName() const` | 11 | Medium |
| `MDLRxnFile::UpdateMetadataHeaderForComponents()` | 14 | Medium |
| `MDLRxnFile::SetVersion(MDLConnTabVersion)` | 100 | Complex |
| `MDLRxnFile::MDLRxnFile(CDXObject const*, MDLWriteESCMode, MDLRxnFile::ArrowFragmentPolicy)` | 1 | Trivial/Inline |
| `MDLRxnFile::str(bool) const` | 1192 | Complex |
| `MDLRxnFile::WillWriteMetadataHeader() const` | 2 | Trivial/Inline |
| `MDLRxnFile::GenerateMetadataHeader() const` | 163 | Complex |
| `MDLRxnFile::ToRDF() const` | 92 | Complex |
| `MDLRxnFile::NthReactant(int)` | 16 | Medium |
| `MDLRxnFile::NthProduct(int)` | 16 | Medium |
| `MDLRxnFile::NthReagent(int)` | 16 | Medium |
| `MDLRxnFile::Name() const` | 1 | Trivial/Inline |
| `MDLRxnFile::Comment() const` | 2 | Trivial/Inline |
| `MDLRxnFile::SetName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLRxnFile::SetComment(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `MDLRxnFile::numReactants() const` | 2 | Trivial/Inline |
| `MDLRxnFile::NumReactants() const` | 2 | Trivial/Inline |
| `MDLRxnFile::numProducts() const` | 2 | Trivial/Inline |
| `MDLRxnFile::RGroups() const` | 2 | Trivial/Inline |
| `MDLRxnFile::RGroupLogics() const` | 2 | Trivial/Inline |
| `MDLRxnFile::GetPreferredCDXBondLength() const` | 2 | Trivial/Inline |
| `MDLRxnFile::SetPreferredCDXBondLength(double)` | 2 | Trivial/Inline |
| `MDLRxnFile::GetArrowPolicy() const` | 2 | Trivial/Inline |
| `MDLRxnFile::SetProgramName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 10 | Medium |
| `MDLRxnFile::SetWillWriteMetadataHeader(bool)` | 2 | Trivial/Inline |
| `MDLRxnFile::Is3D() const` | 2 | Trivial/Inline |
| `MDLRxnFile::SetIs3D(bool)` | 2 | Trivial/Inline |
| `MDLRxnFile::UpdateMetadataHeader(std::__1::vector<MDLMolFile, std::__1::allocator<MDLMolFile>>&)` | 48 | Complex |
| `MDLRxnFile::operator CDXObject*() const` | 401 | Complex |
| `MDLRxnFile::CheckComponents(istreamTracker const&)` | 147 | Complex |
| `MDLRxnFile::ConsiderArrowFragmentsAsReagent() const` | 4 | Trivial/Inline |
| `MDLRxnFile::MDLRxnFile()` | 34 | Complex |
| `MDLRxnFile::MDLRxnFile()` | 34 | Complex |
| `MDLRxnFile::MDLRxnFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, char, MDLReadESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 116 | Complex |
| `MDLRxnFile::ParseRxnFile(istreamTracker&)` | 1729 | Complex |
| `MDLRxnFile::MDLRxnFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, char, MDLReadESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 1 | Trivial/Inline |
| `MDLRxnFile::GetReadESCMode() const` | 2 | Trivial/Inline |
| `MDLRxnFile::SetReadESCMode(MDLReadESCMode)` | 2 | Trivial/Inline |
| `MDLRxnFile::GetLabelCumulenes() const` | 2 | Trivial/Inline |
| `MDLRxnFile::SetLabelCumulenes(bool)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLRxnFile::ParseRxnFile(istreamTracker&)`

- **符号原名**：`__ZN10MDLRxnFile12ParseRxnFileER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1729 行

```asm
000000000053068c	stp	x28, x27, [sp, #-0x60]!
0000000000530690	stp	x26, x25, [sp, #0x10]
0000000000530694	stp	x24, x23, [sp, #0x20]
0000000000530698	stp	x22, x21, [sp, #0x30]
000000000053069c	stp	x20, x19, [sp, #0x40]
00000000005306a0	stp	x29, x30, [sp, #0x50]
00000000005306a4	add	x29, sp, #0x50
00000000005306a8	sub	sp, sp, #0x420
00000000005306ac	mov	x20, x1
00000000005306b0	mov	x21, x0
00000000005306b4	ldr	w8, [x1, #0x20]
00000000005306b8	add	w8, w8, #0x1
00000000005306bc	str	w8, [x1, #0x20]
00000000005306c0	ldr	x0, [x1]
00000000005306c4	add	x19, x1, #0x8
00000000005306c8	ldrsb	w2, [x1, #0x28]
00000000005306cc	ldrb	w3, [x1, #0x29]
00000000005306d0	mov	x1, x19
00000000005306d4	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
00000000005306d8	ldrsb	w8, [x20, #0x1f]
00000000005306dc	tbnz	w8, #0x1f, 0x5306f4
00000000005306e0	ldr	q0, [x19]
00000000005306e4	stur	q0, [x29, #-0x70]
00000000005306e8	ldr	x8, [x19, #0x10]
00000000005306ec	stur	x8, [x29, #-0x60]
00000000005306f0	b	0x530700
00000000005306f4	ldp	x1, x2, [x20, #0x8]
00000000005306f8	sub	x0, x29, #0x70
00000000005306fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000530700	ldurb	w8, [x29, #-0x59]
0000000000530704	sxtb	w9, w8
0000000000530708	ldur	x10, [x29, #-0x68]
000000000053070c	cmp	w9, #0x0
0000000000530710	csel	x8, x10, x8, lt
0000000000530714	cmp	x8, #0x4
0000000000530718	str	x19, [sp, #0x8]
000000000053071c	b.lo	0x531cec
0000000000530720	add	x0, sp, #0x30
0000000000530724	sub	x1, x29, #0x70
0000000000530728	add	x4, sp, #0x2f0
000000000053072c	mov	x2, #0x0
0000000000530730	mov	w3, #0x4
0000000000530734	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000530738	ldrsb	w8, [sp, #0x47]
000000000053073c	tbnz	w8, #0x1f, 0x530760
0000000000530740	cmp	w8, #0x4
0000000000530744	b.ne	0x531cec
0000000000530748	ldr	w8, [sp, #0x30]
000000000053074c	mov	w9, #0x5224
0000000000530750	movk	w9, #0x4e58, lsl #16
0000000000530754	cmp	w8, w9
0000000000530758	b.eq	0x530788
000000000053075c	b	0x531cec
0000000000530760	ldp	x0, x8, [sp, #0x30]
0000000000530764	cmp	x8, #0x4
0000000000530768	b.ne	0x531ce8
000000000053076c	ldr	w19, [x0]
0000000000530770	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000530774	mov	w8, #0x5224
0000000000530778	movk	w8, #0x4e58, lsl #16
000000000053077c	cmp	w19, w8
0000000000530780	ldr	x19, [sp, #0x8]
0000000000530784	b.ne	0x531cec
0000000000530788	ldr	w8, [x20, #0x20]
000000000053078c	add	w8, w8, #0x1
0000000000530790	str	w8, [x20, #0x20]
0000000000530794	ldr	x0, [x20]
0000000000530798	ldrsb	w2, [x20, #0x28]
000000000053079c	ldrb	w3, [x20, #0x29]
00000000005307a0	mov	x1, x19
00000000005307a4	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
00000000005307a8	mov	x0, x21
00000000005307ac	mov	x1, x19
00000000005307b0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005307b4	ldr	w8, [x20, #0x20]
00000000005307b8	add	w8, w8, #0x1
00000000005307bc	str	w8, [x20, #0x20]
00000000005307c0	ldr	x0, [x20]
00000000005307c4	ldrsb	w2, [x20, #0x28]
00000000005307c8	ldrb	w3, [x20, #0x29]
00000000005307cc	mov	x1, x19
00000000005307d0	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
00000000005307d4	ldr	w8, [x20, #0x20]
00000000005307d8	add	w8, w8, #0x1
00000000005307dc	str	w8, [x20, #0x20]
00000000005307e0	ldr	x0, [x20]
00000000005307e4	ldrsb	w2, [x20, #0x28]
00000000005307e8	ldrb	w3, [x20, #0x29]
00000000005307ec	mov	x1, x19
00000000005307f0	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
00000000005307f4	add	x0, x21, #0x18
00000000005307f8	mov	x1, x19
00000000005307fc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000530800	mov	x0, x20
0000000000530804	bl	__ZN14istreamTracker7getlineEv
0000000000530808	ldurb	w8, [x29, #-0x59]
000000000053080c	sxtb	w9, w8
0000000000530810	ldur	x10, [x29, #-0x68]
0000000000530814	cmp	w9, #0x0
0000000000530818	csel	x8, x10, x8, lt
000000000053081c	cmp	x8, #0xa
0000000000530820	b.lo	0x530924
0000000000530824	add	x0, sp, #0x30
0000000000530828	sub	x1, x29, #0x70
000000000053082c	add	x4, sp, #0x2f0
0000000000530830	mov	w2, #0x5
0000000000530834	mov	w3, #0x5
0000000000530838	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000053083c	ldrsb	w8, [sp, #0x47]
0000000000530840	tbnz	w8, #0x1f, 0x530870
0000000000530844	cmp	w8, #0x5
0000000000530848	b.ne	0x530924
000000000053084c	ldr	w8, [sp, #0x30]
0000000000530850	mov	w9, #0x3356
0000000000530854	movk	w9, #0x3030, lsl #16
0000000000530858	eor	w8, w8, w9
000000000053085c	ldrb	w9, [sp, #0x34]
0000000000530860	eor	w9, w9, #0x30
0000000000530864	orr	w8, w8, w9
0000000000530868	cbnz	w8, 0x530924
000000000053086c	b	0x5308a0
0000000000530870	ldp	x0, x8, [sp, #0x30]
0000000000530874	cmp	x8, #0x5
0000000000530878	b.ne	0x530920
000000000053087c	ldr	w8, [x0]
0000000000530880	mov	w9, #0x3356
0000000000530884	movk	w9, #0x3030, lsl #16
0000000000530888	eor	w8, w8, w9
000000000053088c	ldrb	w9, [x0, #0x4]
0000000000530890	eor	w9, w9, #0x30
0000000000530894	orr	w19, w8, w9
0000000000530898	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053089c	cbnz	w19, 0x530924
00000000005308a0	ldrb	w8, [x20, #0x1f]
00000000005308a4	sxtb	w9, w8
00000000005308a8	ldr	x10, [x20, #0x10]
00000000005308ac	cmp	w9, #0x0
00000000005308b0	csel	x8, x10, x8, lt
00000000005308b4	cmp	x8, #0xe
00000000005308b8	b.lo	0x531f48
00000000005308bc	add	x0, sp, #0x30
00000000005308c0	add	x4, sp, #0x2f0
00000000005308c4	ldr	x1, [sp, #0x8]
00000000005308c8	mov	x2, #0x0
00000000005308cc	mov	w3, #0xe
00000000005308d0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000005308d4	ldrsb	w8, [sp, #0x47]
00000000005308d8	tbnz	w8, #0x1f, 0x530c40
00000000005308dc	cmp	w8, #0xe
00000000005308e0	b.ne	0x531f48
00000000005308e4	ldr	x8, [sp, #0x30]
00000000005308e8	mov	x9, #0x204d
00000000005308ec	movk	x9, #0x5620, lsl #16
00000000005308f0	movk	x9, #0x3033, lsl #32
00000000005308f4	movk	x9, #0x4320, lsl #48
00000000005308f8	eor	x8, x8, x9
00000000005308fc	ldur	x9, [sp, #0x36]
0000000000530900	mov	x10, #0x4320
0000000000530904	movk	x10, #0x554f, lsl #16
0000000000530908	movk	x10, #0x544e, lsl #32
000000000053090c	movk	x10, #0x2053, lsl #48
0000000000530910	eor	x9, x9, x10
0000000000530914	orr	x8, x8, x9
0000000000530918	cbz	x8, 0x530c88
000000000053091c	b	0x531f48
0000000000530920	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000530924	ldr	x19, [sp, #0x8]
0000000000530928	mov	x0, x19
000000000053092c	mov	x1, #0x0
0000000000530930	mov	w2, #0x3
0000000000530934	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000530938	str	w0, [x21, #0x48]
000000000053093c	mov	x0, x19
0000000000530940	mov	w1, #0x3
0000000000530944	mov	w2, #0x3
0000000000530948	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000053094c	str	w0, [x21, #0x4c]
0000000000530950	mov	x0, x20
0000000000530954	bl	__ZNK14istreamTracker3eofEv
0000000000530958	tbnz	w0, #0x0, 0x530970
000000000053095c	mov	x0, x19
0000000000530960	mov	w1, #0x6
0000000000530964	mov	w2, #0x3
0000000000530968	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000053096c	str	w0, [x21, #0x50]
0000000000530970	mov	x0, x20
0000000000530974	bl	__ZNK14istreamTracker3eofEv
0000000000530978	cbnz	w0, 0x531c40
000000000053097c	mov	x0, x21
0000000000530980	mov	w1, #0x1
0000000000530984	bl	__ZN10MDLRxnFile10SetVersionE17MDLConnTabVersion
0000000000530988	ldr	w8, [x21, #0x48]
000000000053098c	cmp	w8, #0x1
0000000000530990	b.lt	0x530a5c
0000000000530994	mov	w25, #0x0
0000000000530998	add	x8, sp, #0x30
000000000053099c	add	x26, x8, #0x228
00000000005309a0	add	x27, x8, #0x290
00000000005309a4	add	x28, x8, #0x2a0
00000000005309a8	add	x22, x21, #0x58
00000000005309ac	adrp	x8, 1170 ; 0x9c2000
00000000005309b0	add	x8, x8, #0x2e0
00000000005309b4	add	x24, x8, #0x10
00000000005309b8	mov	x0, x20
00000000005309bc	bl	__ZN14istreamTracker7getlineEv
00000000005309c0	mov	x0, x20
00000000005309c4	bl	__ZNK14istreamTracker3eofEv
00000000005309c8	cbnz	w0, 0x531b44
00000000005309cc	ldrb	w19, [x21, #0x128]
00000000005309d0	ldr	w23, [x21, #0x12c]
00000000005309d4	mov	x0, x21
00000000005309d8	bl	__ZNK10MDLRxnFile15GetWriteESCModeEv
00000000005309dc	mov	x3, x0
00000000005309e0	cmp	w19, #0x0
00000000005309e4	cset	w1, ne
00000000005309e8	ldr	x4, [x21, #0xf0]
00000000005309ec	add	x0, sp, #0x30
00000000005309f0	mov	x2, x23
00000000005309f4	bl	__ZN10MDLConnTabC2Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
00000000005309f8	stp	xzr, xzr, [x27]
00000000005309fc	movi.2d	v0, #0000000000000000
0000000000530a00	stp	q0, q0, [x26]
0000000000530a04	stp	q0, q0, [x26, #0x20]
0000000000530a08	stp	q0, q0, [x26, #0x40]
0000000000530a0c	str	x24, [sp, #0x30]
0000000000530a10	str	x27, [sp, #0x2b8]
0000000000530a14	stp	xzr, xzr, [x28, #0x8]
0000000000530a18	str	xzr, [x28]
0000000000530a1c	mov	w8, #0x1
0000000000530a20	strh	w8, [sp, #0x2e8]
0000000000530a24	add	x0, sp, #0x30
0000000000530a28	mov	x1, x20
0000000000530a2c	bl	__ZN10MDLMolFile12ParseMolFileER14istreamTracker
0000000000530a30	ldrb	w8, [x21, #0xf9]
0000000000530a34	strb	w8, [sp, #0x1a0]
0000000000530a38	add	x1, sp, #0x30
0000000000530a3c	mov	x0, x22
0000000000530a40	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000530a44	add	x0, sp, #0x30
0000000000530a48	bl	__ZN10MDLMolFileD1Ev
0000000000530a4c	add	w25, w25, #0x1
0000000000530a50	ldr	w8, [x21, #0x48]
0000000000530a54	cmp	w25, w8
0000000000530a58	b.lt	0x5309b8
0000000000530a5c	ldr	w8, [x21, #0x4c]
0000000000530a60	cmp	w8, #0x1
0000000000530a64	b.lt	0x530b30
0000000000530a68	mov	w25, #0x0
0000000000530a6c	add	x8, sp, #0x30
0000000000530a70	add	x26, x8, #0x228
; ... (truncated 1479 instructions)
```

### `MDLRxnFile::str(bool) const`

- **符号原名**：`__ZNK10MDLRxnFile3strEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1192 行

```asm
00000000000a6e54	stp	x28, x27, [sp, #-0x60]!
00000000000a6e58	stp	x26, x25, [sp, #0x10]
00000000000a6e5c	stp	x24, x23, [sp, #0x20]
00000000000a6e60	stp	x22, x21, [sp, #0x30]
00000000000a6e64	stp	x20, x19, [sp, #0x40]
00000000000a6e68	stp	x29, x30, [sp, #0x50]
00000000000a6e6c	add	x29, sp, #0x50
00000000000a6e70	sub	sp, sp, #0x240
00000000000a6e74	mov	x22, x1
00000000000a6e78	mov	x20, x0
00000000000a6e7c	mov	x19, x8
00000000000a6e80	ldr	w28, [x0, #0xe8]
00000000000a6e84	ldrb	w8, [x0, #0x130]
00000000000a6e88	cbz	w8, 0xa6e9c
00000000000a6e8c	sub	x8, x29, #0x70
00000000000a6e90	mov	x0, x20
00000000000a6e94	bl	__ZNK10MDLRxnFile22GenerateMetadataHeaderEv
00000000000a6e98	b	0xa6eac
00000000000a6e9c	adrp	x1, 2159 ; 0x915000
00000000000a6ea0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000000a6ea4	sub	x0, x29, #0x70
00000000000a6ea8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000a6eac	add	x0, sp, #0x118
00000000000a6eb0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000a6eb4	adrp	x1, 2162 ; 0x918000
00000000000a6eb8	add	x1, x1, #0x598 ; literal pool for: "$RXN"
00000000000a6ebc	add	x0, sp, #0x118
00000000000a6ec0	mov	w2, #0x4
00000000000a6ec4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a6ec8	cmp	w28, #0x2
00000000000a6ecc	b.ne	0xa6ee4
00000000000a6ed0	adrp	x1, 2162 ; 0x918000
00000000000a6ed4	add	x1, x1, #0x59d ; literal pool for: " V3000"
00000000000a6ed8	add	x0, sp, #0x118
00000000000a6edc	mov	w2, #0x6
00000000000a6ee0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a6ee4	add	x21, sp, #0x100
00000000000a6ee8	add	x8, sp, #0x100
00000000000a6eec	bl	__Z10GetTextEOLv
00000000000a6ef0	ldrb	w8, [sp, #0x117]
00000000000a6ef4	sxtb	w9, w8
00000000000a6ef8	ldp	x10, x11, [sp, #0x100]
00000000000a6efc	cmp	w9, #0x0
00000000000a6f00	csel	x1, x10, x21, lt
00000000000a6f04	csel	x2, x11, x8, lt
00000000000a6f08	add	x0, sp, #0x118
00000000000a6f0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a6f10	ldrb	w8, [x20, #0x17]
00000000000a6f14	sxtb	w9, w8
00000000000a6f18	ldp	x10, x11, [x20]
00000000000a6f1c	cmp	w9, #0x0
00000000000a6f20	csel	x1, x10, x20, lt
00000000000a6f24	csel	x2, x11, x8, lt
00000000000a6f28	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a6f2c	mov	x21, x0
00000000000a6f30	add	x23, sp, #0xe0
00000000000a6f34	add	x8, sp, #0xe0
00000000000a6f38	bl	__Z10GetTextEOLv
00000000000a6f3c	ldrb	w8, [sp, #0xf7]
00000000000a6f40	sxtb	w9, w8
00000000000a6f44	ldp	x10, x11, [sp, #0xe0]
00000000000a6f48	cmp	w9, #0x0
00000000000a6f4c	csel	x1, x10, x23, lt
00000000000a6f50	csel	x2, x11, x8, lt
00000000000a6f54	mov	x0, x21
00000000000a6f58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a6f5c	ldurb	w8, [x29, #-0x59]
00000000000a6f60	sxtb	w9, w8
00000000000a6f64	ldp	x10, x11, [x29, #-0x70]
00000000000a6f68	cmp	w9, #0x0
00000000000a6f6c	sub	x9, x29, #0x70
00000000000a6f70	csel	x1, x10, x9, lt
00000000000a6f74	csel	x2, x11, x8, lt
00000000000a6f78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a6f7c	mov	x21, x0
00000000000a6f80	add	x23, sp, #0xc0
00000000000a6f84	add	x8, sp, #0xc0
00000000000a6f88	bl	__Z10GetTextEOLv
00000000000a6f8c	ldrb	w8, [sp, #0xd7]
00000000000a6f90	sxtb	w9, w8
00000000000a6f94	ldp	x10, x11, [sp, #0xc0]
00000000000a6f98	cmp	w9, #0x0
00000000000a6f9c	csel	x1, x10, x23, lt
00000000000a6fa0	csel	x2, x11, x8, lt
00000000000a6fa4	mov	x0, x21
00000000000a6fa8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a6fac	mov	x8, x20
00000000000a6fb0	ldr	x9, [x8, #0x18]!
00000000000a6fb4	ldrb	w10, [x8, #0x17]
00000000000a6fb8	sxtb	w11, w10
00000000000a6fbc	ldr	x12, [x8, #0x8]
00000000000a6fc0	cmp	w11, #0x0
00000000000a6fc4	csel	x1, x9, x8, lt
00000000000a6fc8	csel	x2, x12, x10, lt
00000000000a6fcc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a6fd0	mov	x21, x0
00000000000a6fd4	add	x23, sp, #0xa0
00000000000a6fd8	add	x8, sp, #0xa0
00000000000a6fdc	bl	__Z10GetTextEOLv
00000000000a6fe0	ldrb	w8, [sp, #0xb7]
00000000000a6fe4	sxtb	w9, w8
00000000000a6fe8	ldp	x10, x11, [sp, #0xa0]
00000000000a6fec	cmp	w9, #0x0
00000000000a6ff0	csel	x1, x10, x23, lt
00000000000a6ff4	csel	x2, x11, x8, lt
00000000000a6ff8	mov	x0, x21
00000000000a6ffc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a7000	ldrsb	w8, [sp, #0xb7]
00000000000a7004	tbz	w8, #0x1f, 0xa7010
00000000000a7008	ldr	x0, [sp, #0xa0]
00000000000a700c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a7010	ldrsb	w8, [sp, #0xd7]
00000000000a7014	tbz	w8, #0x1f, 0xa7020
00000000000a7018	ldr	x0, [sp, #0xc0]
00000000000a701c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a7020	ldrsb	w8, [sp, #0xf7]
00000000000a7024	tbz	w8, #0x1f, 0xa7030
00000000000a7028	ldr	x0, [sp, #0xe0]
00000000000a702c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a7030	ldrsb	w8, [sp, #0x117]
00000000000a7034	tbz	w8, #0x1f, 0xa7040
00000000000a7038	ldr	x0, [sp, #0x100]
00000000000a703c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a7040	cmp	w28, #0x2
00000000000a7044	b.ne	0xa7128
00000000000a7048	adrp	x1, 2161 ; 0x918000
00000000000a704c	add	x1, x1, #0x5a4 ; literal pool for: "M  V30 COUNTS "
00000000000a7050	add	x0, sp, #0x118
00000000000a7054	mov	w2, #0xe
00000000000a7058	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a705c	ldp	x9, x8, [x20, #0x58]
00000000000a7060	sub	x8, x8, x9
00000000000a7064	asr	x8, x8, #6
00000000000a7068	mov	x9, #0x8ba3
00000000000a706c	movk	x9, #0xba2e, lsl #16
00000000000a7070	movk	x9, #0xa2e8, lsl #32
00000000000a7074	movk	x9, #0x2e8b, lsl #48
00000000000a7078	mul	x1, x8, x9
00000000000a707c	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000000a7080	adrp	x1, 2158 ; 0x915000
00000000000a7084	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000000a7088	mov	w2, #0x1
00000000000a708c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a7090	ldp	x9, x8, [x20, #0x70]
00000000000a7094	sub	x8, x8, x9
00000000000a7098	asr	x8, x8, #6
00000000000a709c	mov	x9, #0x8ba3
00000000000a70a0	movk	x9, #0xba2e, lsl #16
00000000000a70a4	movk	x9, #0xa2e8, lsl #32
00000000000a70a8	movk	x9, #0x2e8b, lsl #48
00000000000a70ac	mul	x1, x8, x9
00000000000a70b0	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000000a70b4	ldp	x8, x9, [x20, #0x88]
00000000000a70b8	cmp	x8, x9
00000000000a70bc	b.eq	0xa70f8
00000000000a70c0	adrp	x1, 2158 ; 0x915000
00000000000a70c4	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000000a70c8	add	x0, sp, #0x118
00000000000a70cc	mov	w2, #0x1
00000000000a70d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a70d4	ldp	x9, x8, [x20, #0x88]
00000000000a70d8	sub	x8, x8, x9
00000000000a70dc	asr	x8, x8, #6
00000000000a70e0	mov	x9, #0x8ba3
00000000000a70e4	movk	x9, #0xba2e, lsl #16
00000000000a70e8	movk	x9, #0xa2e8, lsl #32
00000000000a70ec	movk	x9, #0x2e8b, lsl #48
00000000000a70f0	mul	x1, x8, x9
00000000000a70f4	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000000a70f8	add	x21, sp, #0x100
00000000000a70fc	add	x8, sp, #0x100
00000000000a7100	bl	__Z10GetTextEOLv
00000000000a7104	ldrb	w8, [sp, #0x117]
00000000000a7108	sxtb	w9, w8
00000000000a710c	ldp	x10, x11, [sp, #0x100]
00000000000a7110	cmp	w9, #0x0
00000000000a7114	csel	x1, x10, x21, lt
00000000000a7118	csel	x2, x11, x8, lt
00000000000a711c	add	x0, sp, #0x118
00000000000a7120	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a7124	b	0xa7204
00000000000a7128	ldr	x8, [sp, #0x118]
00000000000a712c	ldur	x8, [x8, #-0x18]
00000000000a7130	add	x9, sp, #0x118
00000000000a7134	add	x8, x9, x8
00000000000a7138	mov	w9, #0x3
00000000000a713c	str	x9, [x8, #0x18]
00000000000a7140	ldp	x9, x8, [x20, #0x58]
00000000000a7144	sub	x8, x8, x9
00000000000a7148	asr	x8, x8, #6
00000000000a714c	mov	x21, #0x8ba3
00000000000a7150	movk	x21, #0xba2e, lsl #16
00000000000a7154	movk	x21, #0xa2e8, lsl #32
00000000000a7158	movk	x21, #0x2e8b, lsl #48
00000000000a715c	mul	x1, x8, x21
00000000000a7160	add	x0, sp, #0x118
00000000000a7164	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000000a7168	ldr	x8, [x0]
00000000000a716c	ldur	x8, [x8, #-0x18]
00000000000a7170	add	x8, x0, x8
00000000000a7174	mov	w9, #0x3
00000000000a7178	str	x9, [x8, #0x18]
00000000000a717c	ldp	x9, x8, [x20, #0x70]
00000000000a7180	sub	x8, x8, x9
00000000000a7184	asr	x8, x8, #6
00000000000a7188	mul	x1, x8, x21
00000000000a718c	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000000a7190	ldp	x8, x9, [x20, #0x88]
00000000000a7194	cmp	x8, x9
00000000000a7198	b.eq	0xa71d8
00000000000a719c	ldr	x10, [sp, #0x118]
00000000000a71a0	ldur	x10, [x10, #-0x18]
00000000000a71a4	add	x11, sp, #0x118
00000000000a71a8	add	x10, x11, x10
00000000000a71ac	mov	w11, #0x3
00000000000a71b0	str	x11, [x10, #0x18]
00000000000a71b4	sub	x8, x9, x8
00000000000a71b8	asr	x8, x8, #6
00000000000a71bc	mov	x9, #0x8ba3
00000000000a71c0	movk	x9, #0xba2e, lsl #16
00000000000a71c4	movk	x9, #0xa2e8, lsl #32
00000000000a71c8	movk	x9, #0x2e8b, lsl #48
00000000000a71cc	mul	x1, x8, x9
00000000000a71d0	add	x0, sp, #0x118
00000000000a71d4	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000000a71d8	add	x21, sp, #0x100
00000000000a71dc	add	x8, sp, #0x100
00000000000a71e0	bl	__Z10GetTextEOLv
00000000000a71e4	ldrb	w8, [sp, #0x117]
00000000000a71e8	sxtb	w9, w8
00000000000a71ec	ldp	x10, x11, [sp, #0x100]
00000000000a71f0	cmp	w9, #0x0
00000000000a71f4	csel	x1, x10, x21, lt
00000000000a71f8	csel	x2, x11, x8, lt
00000000000a71fc	add	x0, sp, #0x118
00000000000a7200	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a7204	ldrsb	w8, [sp, #0x117]
00000000000a7208	tbz	w8, #0x1f, 0xa7214
00000000000a720c	ldr	x0, [sp, #0x100]
00000000000a7210	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a7214	add	x8, sp, #0x118
00000000000a7218	add	x26, x8, #0x8
00000000000a721c	mov	x8, x19
00000000000a7220	mov	x0, x26
00000000000a7224	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000a7228	ldp	x8, x9, [x20, #0x58]
00000000000a722c	cmp	x8, x9
00000000000a7230	b.eq	0xa741c
00000000000a7234	cmp	w28, #0x2
00000000000a7238	b.ne	0xa72b4
; ... (truncated 942 instructions)
```

### `MDLRxnFile::MDLRxnFile(CDXObject const*, MDLWriteESCMode, MDLRxnFile::ArrowFragmentPolicy)`

- **符号原名**：`__ZN10MDLRxnFileC2EPK9CDXObject15MDLWriteESCModeNS_19ArrowFragmentPolicyE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：973 行

```asm
00000000000a59b8	stp	x28, x27, [sp, #-0x60]!
00000000000a59bc	stp	x26, x25, [sp, #0x10]
00000000000a59c0	stp	x24, x23, [sp, #0x20]
00000000000a59c4	stp	x22, x21, [sp, #0x30]
00000000000a59c8	stp	x20, x19, [sp, #0x40]
00000000000a59cc	stp	x29, x30, [sp, #0x50]
00000000000a59d0	add	x29, sp, #0x50
00000000000a59d4	sub	sp, sp, #0x420
00000000000a59d8	mov	x23, x1
00000000000a59dc	mov	x19, x0
00000000000a59e0	movi.2d	v0, #0000000000000000
00000000000a59e4	mov	x8, x0
00000000000a59e8	str	q0, [x8, #0x30]!
00000000000a59ec	str	x8, [sp, #0x30]
00000000000a59f0	mov	x21, x0
00000000000a59f4	str	q0, [x21, #0x58]!
00000000000a59f8	mov	x8, x0
00000000000a59fc	str	q0, [x8, #0x88]!
00000000000a5a00	str	x8, [sp, #0x18]
00000000000a5a04	mov	x8, x0
00000000000a5a08	str	xzr, [x8, #0xc0]!
00000000000a5a0c	mov	x9, x0
00000000000a5a10	str	x8, [x9, #0xb8]!
00000000000a5a14	str	xzr, [x0, #0xc8]
00000000000a5a18	stp	q0, q0, [x0]
00000000000a5a1c	add	x8, x0, #0xa0
00000000000a5a20	str	x8, [sp, #0x98]
00000000000a5a24	str	q0, [x0, #0x20]
00000000000a5a28	str	xzr, [x0, #0x40]
00000000000a5a2c	stur	q0, [x0, #0x68]
00000000000a5a30	stur	q0, [x0, #0x78]
00000000000a5a34	stur	q0, [x0, #0x98]
00000000000a5a38	stur	q0, [x0, #0xa8]
00000000000a5a3c	mov	x8, x0
00000000000a5a40	str	xzr, [x8, #0xd0]!
00000000000a5a44	stp	x8, x9, [sp, #0x8]
00000000000a5a48	stp	xzr, xzr, [x0, #0xd8]
00000000000a5a4c	str	xzr, [x0, #0xf0]
00000000000a5a50	mov	w8, #0x100
00000000000a5a54	strh	w8, [x0, #0xf8]
00000000000a5a58	str	w2, [x0, #0x108]
00000000000a5a5c	str	w3, [x0, #0x10c]
00000000000a5a60	add	x8, x0, #0x110
00000000000a5a64	str	x8, [sp, #0x38]
00000000000a5a68	stp	xzr, xzr, [x0, #0x118]
00000000000a5a6c	str	xzr, [x0, #0x110]
00000000000a5a70	mov	w8, #0x1
00000000000a5a74	strb	w8, [x0, #0x128]
00000000000a5a78	str	wzr, [x0, #0x12c]
00000000000a5a7c	strb	w8, [x0, #0x130]
00000000000a5a80	str	xzr, [x0, #0x48]
00000000000a5a84	str	wzr, [x0, #0x50]
00000000000a5a88	str	wzr, [x0, #0xe8]
00000000000a5a8c	adrp	x8, 2370 ; 0x9e7000
00000000000a5a90	add	x8, x8, #0x338
00000000000a5a94	ldr	d0, [x8]
00000000000a5a98	str	d0, [x0, #0x100]
00000000000a5a9c	cmp	w2, #0x3
00000000000a5aa0	b.ne	0xa5ab0
00000000000a5aa4	cbnz	w3, 0xa5ab0
00000000000a5aa8	mov	w8, #0x2
00000000000a5aac	str	w8, [x19, #0x10c]
00000000000a5ab0	add	x8, x19, #0x18
00000000000a5ab4	str	x8, [sp, #0x20]
00000000000a5ab8	mov	x0, x23
00000000000a5abc	mov	w1, #0x8001
00000000000a5ac0	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000000a5ac4	cmp	x0, x1
00000000000a5ac8	b.eq	0xa6680
00000000000a5acc	ldr	x0, [x0, #0x28]
00000000000a5ad0	cbz	x0, 0xa6680
00000000000a5ad4	adrp	x1, 2352 ; 0x9d5000
00000000000a5ad8	add	x1, x1, #0x3e0
00000000000a5adc	adrp	x2, 2333 ; 0x9c2000
00000000000a5ae0	add	x2, x2, #0x218
00000000000a5ae4	mov	x3, #0x0
00000000000a5ae8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000a5aec	cbz	x0, 0xa6680
00000000000a5af0	mov	x28, x0
00000000000a5af4	str	x21, [sp]
00000000000a5af8	cbz	x23, 0xa5b30
00000000000a5afc	adrp	x1, 2352 ; 0x9d5000
00000000000a5b00	add	x1, x1, #0x3e0
00000000000a5b04	adrp	x2, 2345 ; 0x9ce000
00000000000a5b08	add	x2, x2, #0x9f0
00000000000a5b0c	mov	x0, x23
00000000000a5b10	mov	x3, #0x0
00000000000a5b14	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000a5b18	cbz	x0, 0xa5b30
00000000000a5b1c	mov	x20, x0
00000000000a5b20	ldrb	w8, [x0, #0x22b]
00000000000a5b24	tbnz	w8, #0x1, 0xa5b38
00000000000a5b28	mov	w26, #0x0
00000000000a5b2c	b	0xa5b44
00000000000a5b30	mov	w26, #0x0
00000000000a5b34	b	0xa5bb4
00000000000a5b38	ldrb	w8, [x20, #0xfe]
00000000000a5b3c	cmp	w8, #0x0
00000000000a5b40	cset	w26, eq
00000000000a5b44	add	x8, sp, #0xf8
00000000000a5b48	mov	x0, x20
00000000000a5b4c	bl	__ZNK11CDXDocument4NameEv
00000000000a5b50	add	x1, sp, #0xf8
00000000000a5b54	mov	x0, x19
00000000000a5b58	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000a5b5c	ldr	x0, [sp, #0x110]
00000000000a5b60	cbz	x0, 0xa5b6c
00000000000a5b64	str	x0, [sp, #0x118]
00000000000a5b68	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a5b6c	ldrsb	w8, [sp, #0x10f]
00000000000a5b70	tbz	w8, #0x1f, 0xa5b7c
00000000000a5b74	ldr	x0, [sp, #0xf8]
00000000000a5b78	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a5b7c	add	x8, sp, #0xf8
00000000000a5b80	mov	x0, x20
00000000000a5b84	bl	__ZNK11CDXDocument7CommentEv
00000000000a5b88	add	x1, sp, #0xf8
00000000000a5b8c	ldr	x0, [sp, #0x20]
00000000000a5b90	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000a5b94	ldr	x0, [sp, #0x110]
00000000000a5b98	cbz	x0, 0xa5ba4
00000000000a5b9c	str	x0, [sp, #0x118]
00000000000a5ba0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a5ba4	ldrsb	w8, [sp, #0x10f]
00000000000a5ba8	tbz	w8, #0x1f, 0xa5bb4
00000000000a5bac	ldr	x0, [sp, #0xf8]
00000000000a5bb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a5bb4	ldr	x20, [sp, #0x38]
00000000000a5bb8	mov	x0, x20
00000000000a5bbc	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE7__clearB8ue170006Ev
00000000000a5bc0	mov	x0, x20
00000000000a5bc4	mov	w1, #0x3
00000000000a5bc8	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE6resizeEm
00000000000a5bcc	sub	x8, x29, #0x78
00000000000a5bd0	stp	xzr, xzr, [x29, #-0x70]
00000000000a5bd4	add	x8, x8, #0x8
00000000000a5bd8	stur	x8, [x29, #-0x78]
00000000000a5bdc	mov	x0, x28
00000000000a5be0	mov	w1, #0x800d
00000000000a5be4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000000a5be8	str	x1, [sp, #0x90]
00000000000a5bec	mov	x20, x0
00000000000a5bf0	mov	x0, x28
00000000000a5bf4	mov	w1, #0x800e
00000000000a5bf8	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000000a5bfc	str	x1, [sp, #0x80]
00000000000a5c00	mov	x22, x0
00000000000a5c04	str	x23, [sp, #0x40]
00000000000a5c08	ldr	x8, [sp, #0x90]
00000000000a5c0c	cmp	x20, x8
00000000000a5c10	str	x28, [sp, #0x88]
00000000000a5c14	mov	w21, #0x1
00000000000a5c18	b.eq	0xa5d8c
00000000000a5c1c	str	x20, [sp, #0x78]
00000000000a5c20	mov	x28, x20
00000000000a5c24	adrp	x23, 2303 ; 0x9a4000
00000000000a5c28	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000a5c2c	ldr	x0, [x28, #0x28]
00000000000a5c30	mov	w1, #0x800e
00000000000a5c34	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000000a5c38	mov	x24, x0
00000000000a5c3c	mov	x20, x1
00000000000a5c40	cmp	x0, x1
00000000000a5c44	b.eq	0xa5d40
00000000000a5c48	ldr	x0, [x24, #0x28]
00000000000a5c4c	cbz	x0, 0xa5d08
00000000000a5c50	adrp	x1, 2352 ; 0x9d5000
00000000000a5c54	add	x1, x1, #0x3e0
00000000000a5c58	adrp	x2, 2353 ; 0x9d6000
00000000000a5c5c	add	x2, x2, #0x130
00000000000a5c60	mov	x3, #0x0
00000000000a5c64	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000a5c68	cbz	x0, 0xa5d08
00000000000a5c6c	mov	x27, x0
00000000000a5c70	ldr	x8, [sp, #0x38]
00000000000a5c74	ldr	x8, [x8]
00000000000a5c78	ldp	x9, x10, [x8]
00000000000a5c7c	cmp	x9, x10
00000000000a5c80	b.ne	0xa5ca8
00000000000a5c84	ldp	x9, x10, [x8, #0x18]
00000000000a5c88	cmp	x9, x10
00000000000a5c8c	b.ne	0xa5ca8
00000000000a5c90	ldp	x9, x8, [x8, #0x30]
00000000000a5c94	cmp	x9, x8
00000000000a5c98	b.ne	0xa5ca8
00000000000a5c9c	mov	x0, x19
00000000000a5ca0	mov	x1, x27
00000000000a5ca4	bl	__ZN10MDLRxnFile11ProcessStepERK15CDXReactionStep
00000000000a5ca8	ldp	x25, x8, [x27, #0xc0]
00000000000a5cac	cmp	x25, x8
00000000000a5cb0	b.eq	0xa5d08
00000000000a5cb4	str	x25, [sp, #0xa0]
00000000000a5cb8	sub	x0, x29, #0x78
00000000000a5cbc	add	x3, sp, #0xa0
00000000000a5cc0	sub	x4, x29, #0xa0
00000000000a5cc4	mov	x1, x25
00000000000a5cc8	mov	x2, x23
00000000000a5ccc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000a5cd0	str	w21, [x0, #0x20]
00000000000a5cd4	add	x25, x25, #0x4
00000000000a5cd8	str	x25, [sp, #0xa0]
00000000000a5cdc	sub	x0, x29, #0x78
00000000000a5ce0	add	x3, sp, #0xa0
00000000000a5ce4	sub	x4, x29, #0xa0
00000000000a5ce8	mov	x1, x25
00000000000a5cec	mov	x2, x23
00000000000a5cf0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000a5cf4	str	w21, [x0, #0x20]
00000000000a5cf8	add	w21, w21, #0x1
00000000000a5cfc	ldr	x8, [x27, #0xc8]
00000000000a5d00	add	x25, x25, #0x4
00000000000a5d04	b	0xa5cac
00000000000a5d08	ldr	x9, [x24, #0x8]
00000000000a5d0c	cbz	x9, 0xa5d20
00000000000a5d10	mov	x8, x9
00000000000a5d14	ldr	x9, [x9]
00000000000a5d18	cbnz	x9, 0xa5d10
00000000000a5d1c	b	0xa5d34
00000000000a5d20	ldr	x8, [x24, #0x10]
00000000000a5d24	ldr	x9, [x8]
00000000000a5d28	cmp	x9, x24
00000000000a5d2c	mov	x24, x8
00000000000a5d30	b.ne	0xa5d20
00000000000a5d34	mov	x24, x8
00000000000a5d38	cmp	x8, x20
00000000000a5d3c	b.ne	0xa5c48
00000000000a5d40	ldr	x9, [x28, #0x8]
00000000000a5d44	cbz	x9, 0xa5d58
00000000000a5d48	mov	x8, x9
00000000000a5d4c	ldr	x9, [x9]
00000000000a5d50	cbnz	x9, 0xa5d48
00000000000a5d54	b	0xa5d6c
00000000000a5d58	ldr	x8, [x28, #0x10]
00000000000a5d5c	ldr	x9, [x8]
00000000000a5d60	cmp	x9, x28
00000000000a5d64	mov	x28, x8
00000000000a5d68	b.ne	0xa5d58
00000000000a5d6c	mov	x28, x8
00000000000a5d70	ldr	x9, [sp, #0x90]
00000000000a5d74	cmp	x8, x9
00000000000a5d78	b.ne	0xa5c2c
00000000000a5d7c	ldr	x8, [sp, #0x78]
00000000000a5d80	ldp	x28, x9, [sp, #0x88]
00000000000a5d84	cmp	x8, x9
00000000000a5d88	b.ne	0xa5fc4
00000000000a5d8c	ldr	x8, [sp, #0x80]
00000000000a5d90	cmp	x22, x8
00000000000a5d94	b.eq	0xa5ea8
00000000000a5d98	adrp	x20, 2352 ; 0x9d5000
00000000000a5d9c	add	x20, x20, #0x3e0
; ... (truncated 723 instructions)
```

### `MDLRxnFile::operator CDXObject*() const`

- **符号原名**：`__ZNK10MDLRxnFilecvP9CDXObjectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：401 行

```asm
0000000000521ce4	stp	d9, d8, [sp, #-0x70]!
0000000000521ce8	stp	x28, x27, [sp, #0x10]
0000000000521cec	stp	x26, x25, [sp, #0x20]
0000000000521cf0	stp	x24, x23, [sp, #0x30]
0000000000521cf4	stp	x22, x21, [sp, #0x40]
0000000000521cf8	stp	x20, x19, [sp, #0x50]
0000000000521cfc	stp	x29, x30, [sp, #0x60]
0000000000521d00	add	x29, sp, #0x60
0000000000521d04	sub	sp, sp, #0x370
0000000000521d08	mov	x25, x0
0000000000521d0c	mov	w0, #0x2b8
0000000000521d10	bl	0x889298 ; symbol stub for: __Znwm
0000000000521d14	mov	x19, x0
0000000000521d18	mov	w1, #0x0
0000000000521d1c	bl	__ZN11CDXDocumentC1Ei
0000000000521d20	mov	w0, #0xf8
0000000000521d24	bl	0x889298 ; symbol stub for: __Znwm
0000000000521d28	mov	x20, x0
0000000000521d2c	mov	w1, #0x0
0000000000521d30	bl	__ZN7CDXPageC1Ei
0000000000521d34	mov	x0, x19
0000000000521d38	mov	x1, x20
0000000000521d3c	bl	__ZN9CDXObject8AddChildEPS_
0000000000521d40	sub	x8, x29, #0x80
0000000000521d44	stp	xzr, xzr, [x29, #-0x78]
0000000000521d48	add	x8, x8, #0x8
0000000000521d4c	str	x8, [sp, #0x8]
0000000000521d50	stur	x8, [x29, #-0x80]
0000000000521d54	mov	w0, #0x108
0000000000521d58	bl	0x889298 ; symbol stub for: __Znwm
0000000000521d5c	mov	x21, x0
0000000000521d60	mov	w8, #0x1
0000000000521d64	stur	w8, [x29, #-0x84]
0000000000521d68	mov	w1, #0x1
0000000000521d6c	bl	__ZN15CDXReactionStepC1Ei
0000000000521d70	mov	w24, #0x0
0000000000521d74	add	x9, x21, #0x90
0000000000521d78	add	x10, x21, #0xa0
0000000000521d7c	add	x8, x21, #0x48
0000000000521d80	stp	x8, x9, [sp, #0x30]
0000000000521d84	add	x8, x21, #0x58
0000000000521d88	stp	x8, x10, [sp, #0x18]
0000000000521d8c	add	x8, x21, #0x30
0000000000521d90	str	x8, [sp, #0x28]
0000000000521d94	add	x8, x21, #0x40
0000000000521d98	str	x8, [sp, #0x10]
0000000000521d9c	mov	x22, #0x3fffffffffffffff
0000000000521da0	mov	x26, x25
0000000000521da4	mov	x0, x25
0000000000521da8	mov	x1, x24
0000000000521dac	bl	__ZNK10MDLRxnFile12GetComponentENS_14ComponentIndexE
0000000000521db0	ldp	x28, x23, [x0]
0000000000521db4	cmp	x28, x23
0000000000521db8	b.eq	0x522030
0000000000521dbc	add	x0, sp, #0x88
0000000000521dc0	mov	x1, x28
0000000000521dc4	bl	__ZN10MDLMolFileC2ERKS_
0000000000521dc8	cmp	w24, #0x2
0000000000521dcc	b.eq	0x521e1c
0000000000521dd0	cmp	w24, #0x1
0000000000521dd4	b.eq	0x521dfc
0000000000521dd8	cbnz	w24, 0x521f64
0000000000521ddc	ldur	w8, [x29, #-0x84]
0000000000521de0	add	w25, w8, #0x1
0000000000521de4	ldp	x9, x8, [x21, #0x38]
0000000000521de8	cmp	x9, x8
0000000000521dec	b.hs	0x521edc
0000000000521df0	str	w25, [x9], #0x4
0000000000521df4	str	x9, [x21, #0x38]
0000000000521df8	b	0x521f64
0000000000521dfc	ldur	w8, [x29, #-0x84]
0000000000521e00	add	w25, w8, #0x1
0000000000521e04	ldp	x9, x8, [x21, #0x50]
0000000000521e08	cmp	x9, x8
0000000000521e0c	b.hs	0x521e3c
0000000000521e10	str	w25, [x9], #0x4
0000000000521e14	str	x9, [x21, #0x50]
0000000000521e18	b	0x521f64
0000000000521e1c	ldur	w8, [x29, #-0x84]
0000000000521e20	add	w25, w8, #0x1
0000000000521e24	ldp	x9, x8, [x21, #0x98]
0000000000521e28	cmp	x9, x8
0000000000521e2c	b.hs	0x521e8c
0000000000521e30	str	w25, [x9], #0x4
0000000000521e34	str	x9, [x21, #0x98]
0000000000521e38	b	0x521f64
0000000000521e3c	ldr	x10, [sp, #0x30]
0000000000521e40	ldr	x0, [x10]
0000000000521e44	sub	x10, x9, x0
0000000000521e48	asr	x27, x10, #2
0000000000521e4c	add	x10, x27, #0x1
0000000000521e50	lsr	x11, x10, #62
0000000000521e54	cbnz	x11, 0x522240
0000000000521e58	sub	x8, x8, x0
0000000000521e5c	asr	x11, x8, #1
0000000000521e60	cmp	x11, x10
0000000000521e64	csel	x10, x11, x10, hi
0000000000521e68	mov	x11, #0x7ffffffffffffffc
0000000000521e6c	cmp	x8, x11
0000000000521e70	csel	x1, x10, x22, lo
0000000000521e74	cbz	x1, 0x521f2c
0000000000521e78	ldr	x0, [sp, #0x18]
0000000000521e7c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000521e80	mov	x8, x0
0000000000521e84	ldp	x0, x9, [x21, #0x48]
0000000000521e88	b	0x521f30
0000000000521e8c	ldr	x10, [sp, #0x38]
0000000000521e90	ldr	x0, [x10]
0000000000521e94	sub	x10, x9, x0
0000000000521e98	asr	x27, x10, #2
0000000000521e9c	add	x10, x27, #0x1
0000000000521ea0	lsr	x11, x10, #62
0000000000521ea4	cbnz	x11, 0x52224c
0000000000521ea8	sub	x8, x8, x0
0000000000521eac	asr	x11, x8, #1
0000000000521eb0	cmp	x11, x10
0000000000521eb4	csel	x10, x11, x10, hi
0000000000521eb8	mov	x11, #0x7ffffffffffffffc
0000000000521ebc	cmp	x8, x11
0000000000521ec0	csel	x1, x10, x22, lo
0000000000521ec4	cbz	x1, 0x521fc0
0000000000521ec8	ldr	x0, [sp, #0x20]
0000000000521ecc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000521ed0	mov	x8, x0
0000000000521ed4	ldp	x0, x9, [x21, #0x90]
0000000000521ed8	b	0x521fc4
0000000000521edc	ldr	x10, [sp, #0x28]
0000000000521ee0	ldr	x0, [x10]
0000000000521ee4	sub	x10, x9, x0
0000000000521ee8	asr	x27, x10, #2
0000000000521eec	add	x10, x27, #0x1
0000000000521ef0	lsr	x11, x10, #62
0000000000521ef4	cbnz	x11, 0x522258
0000000000521ef8	sub	x8, x8, x0
0000000000521efc	asr	x11, x8, #1
0000000000521f00	cmp	x11, x10
0000000000521f04	csel	x10, x11, x10, hi
0000000000521f08	mov	x11, #0x7ffffffffffffffc
0000000000521f0c	cmp	x8, x11
0000000000521f10	csel	x1, x10, x22, lo
0000000000521f14	cbz	x1, 0x521ff8
0000000000521f18	ldr	x0, [sp, #0x10]
0000000000521f1c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000521f20	mov	x8, x0
0000000000521f24	ldp	x0, x9, [x21, #0x30]
0000000000521f28	b	0x521ffc
0000000000521f2c	mov	x8, #0x0
0000000000521f30	add	x10, x8, x27, lsl #2
0000000000521f34	mov	x11, x10
0000000000521f38	str	w25, [x11], #0x4
0000000000521f3c	cmp	x9, x0
0000000000521f40	b.eq	0x521f50
0000000000521f44	ldr	w12, [x9, #-0x4]!
0000000000521f48	str	w12, [x10, #-0x4]!
0000000000521f4c	b	0x521f3c
0000000000521f50	add	x8, x8, x1, lsl #2
0000000000521f54	stp	x10, x11, [x21, #0x48]
0000000000521f58	str	x8, [x21, #0x58]
0000000000521f5c	cbz	x0, 0x521f64
0000000000521f60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000521f64	ldr	w8, [x19, #0x228]
0000000000521f68	tbnz	w8, #0xd, 0x521f84
0000000000521f6c	orr	w8, w8, #0x2000
0000000000521f70	str	w8, [x19, #0x228]
0000000000521f74	add	x0, sp, #0x88
0000000000521f78	bl	__ZNK10MDLConnTab25GetPreferredCDXBondLengthEv
0000000000521f7c	fcvtzs	w8, d0, #0x10
0000000000521f80	str	w8, [x19, #0x128]
0000000000521f84	add	x0, sp, #0x88
0000000000521f88	bl	__ZNK10MDLConnTab13LoadFragmentsEv
0000000000521f8c	add	x0, sp, #0x88
0000000000521f90	sub	x3, x29, #0x84
0000000000521f94	sub	x4, x29, #0x80
0000000000521f98	mov	x1, x20
0000000000521f9c	mov	x2, x20
0000000000521fa0	mov	w5, #0x1
0000000000521fa4	mov	x6, #0x0
0000000000521fa8	mov	x7, #0x0
0000000000521fac	bl	__ZNK10MDLConnTab15GenerateCDXTreeEP9CDXObjectP7CDXPageRiPNSt3__13mapIiNS5_6vectorIiNS5_9allocatorIiEEEENS5_4lessIiEENS8_INS5_4pairIKiSA_EEEEEEbPNS6_IiP11CDXFragmentSC_NS8_INSD_ISE_SK_EEEEEEPNS7_INSD_IiiEENS8_ISP_EEEE
0000000000521fb0	add	x0, sp, #0x88
0000000000521fb4	bl	__ZN10MDLMolFileD1Ev
0000000000521fb8	add	x28, x28, #0x2c0
0000000000521fbc	b	0x521db4
0000000000521fc0	mov	x8, #0x0
0000000000521fc4	add	x10, x8, x27, lsl #2
0000000000521fc8	mov	x11, x10
0000000000521fcc	str	w25, [x11], #0x4
0000000000521fd0	cmp	x9, x0
0000000000521fd4	b.eq	0x521fe4
0000000000521fd8	ldr	w12, [x9, #-0x4]!
0000000000521fdc	str	w12, [x10, #-0x4]!
0000000000521fe0	b	0x521fd0
0000000000521fe4	add	x8, x8, x1, lsl #2
0000000000521fe8	stp	x10, x11, [x21, #0x90]
0000000000521fec	str	x8, [x21, #0xa0]
0000000000521ff0	cbnz	x0, 0x521f60
0000000000521ff4	b	0x521f64
0000000000521ff8	mov	x8, #0x0
0000000000521ffc	add	x10, x8, x27, lsl #2
0000000000522000	mov	x11, x10
0000000000522004	str	w25, [x11], #0x4
0000000000522008	cmp	x9, x0
000000000052200c	b.eq	0x52201c
0000000000522010	ldr	w12, [x9, #-0x4]!
0000000000522014	str	w12, [x10, #-0x4]!
0000000000522018	b	0x522008
000000000052201c	add	x8, x8, x1, lsl #2
0000000000522020	stp	x10, x11, [x21, #0x30]
0000000000522024	str	x8, [x21, #0x40]
0000000000522028	cbnz	x0, 0x521f60
000000000052202c	b	0x521f64
0000000000522030	add	w24, w24, #0x1
0000000000522034	cmp	w24, #0x3
0000000000522038	mov	x25, x26
000000000052203c	b.ne	0x521da0
0000000000522040	mov	x0, x25
0000000000522044	bl	__ZNK10MDLRxnFile7RGroupsEv
0000000000522048	ldr	x23, [x0]
000000000052204c	adrp	x8, 1081 ; 0x95b000
0000000000522050	ldr	d8, [x8, #0xbe8]
0000000000522054	mov	x0, x25
0000000000522058	bl	__ZNK10MDLRxnFile7RGroupsEv
000000000052205c	ldr	x8, [x0, #0x8]
0000000000522060	cmp	x23, x8
0000000000522064	b.eq	0x5220e8
0000000000522068	ldp	x0, x8, [x23, #0x8]
000000000052206c	cmp	x0, x8
0000000000522070	b.eq	0x5220e0
0000000000522074	bl	__ZNK10MDLConnTab5AtomsEv
0000000000522078	mov	x24, x0
000000000052207c	mov	x0, x25
0000000000522080	bl	__ZNK10MDLRxnFile25GetPreferredCDXBondLengthEv
0000000000522084	ldrb	w5, [x25, #0xf9]
0000000000522088	fdiv	d0, d0, d8
000000000052208c	add	x0, sp, #0x40
0000000000522090	mov	x1, x24
0000000000522094	mov	w2, #0x1
0000000000522098	mov	w3, #-0x1
000000000052209c	mov	w4, #-0x1
00000000005220a0	bl	__ZN11RangeFinderI14MDLConnTabAtomEC2ERKNSt3__16vectorIS0_NS2_9allocatorIS0_EEEEdiiib
00000000005220a4	ldr	x1, [x23, #0x8]
00000000005220a8	str	xzr, [sp]
00000000005220ac	add	x0, sp, #0x88
00000000005220b0	add	x4, sp, #0x40
00000000005220b4	sub	x5, x29, #0x84
00000000005220b8	sub	x6, x29, #0x80
00000000005220bc	mov	x2, #0x0
00000000005220c0	mov	x3, x20
00000000005220c4	mov	x7, #0x0
00000000005220c8	bl	__ZN17MoleculeGeneratorC2ERK10MDLConnTabP11CDXFragmentP7CDXPageRK11RangeFinderI14MDLConnTabAtomERiPNSt3__13mapIiNSD_6vectorIiNSD_9allocatorIiEEEENSD_4lessIiEENSG_INSD_4pairIKiSI_EEEEEEPNSE_IiS4_SK_NSG_INSL_ISM_S4_EEEEEEPNSF_INSL_IiiEENSG_ISV_EEEE
; ... (truncated 151 instructions)
```

### `MDLRxnFile::ReadAltGroups(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, bool)`

- **符号原名**：`__ZN10MDLRxnFile13ReadAltGroupsEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：198 行

```asm
00000000000a5508	sub	sp, sp, #0xf0
00000000000a550c	stp	x28, x27, [sp, #0x90]
00000000000a5510	stp	x26, x25, [sp, #0xa0]
00000000000a5514	stp	x24, x23, [sp, #0xb0]
00000000000a5518	stp	x22, x21, [sp, #0xc0]
00000000000a551c	stp	x20, x19, [sp, #0xd0]
00000000000a5520	stp	x29, x30, [sp, #0xe0]
00000000000a5524	add	x29, sp, #0xe0
00000000000a5528	str	w3, [sp, #0x14]
00000000000a552c	mov	x19, x2
00000000000a5530	mov	x20, x0
00000000000a5534	add	x0, sp, #0x50
00000000000a5538	str	x1, [sp, #0x8]
00000000000a553c	mov	w2, #0x800a
00000000000a5540	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000000a5544	add	x25, x19, #0x8
00000000000a5548	add	x23, x20, #0xa0
00000000000a554c	add	x8, sp, #0x20
00000000000a5550	add	x22, x8, #0x8
00000000000a5554	adrp	x26, 2303 ; 0x9a4000
00000000000a5558	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000a555c	add	x0, sp, #0x50
00000000000a5560	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000000a5564	mov	x27, x0
00000000000a5568	cbz	x0, 0xa56c8
00000000000a556c	mov	x0, x27
00000000000a5570	adrp	x1, 2352 ; 0x9d5000
00000000000a5574	add	x1, x1, #0x3e0
00000000000a5578	adrp	x2, 2345 ; 0x9ce000
00000000000a557c	add	x2, x2, #0xab0
00000000000a5580	mov	x3, #0x0
00000000000a5584	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000a5588	cbz	x0, 0xa555c
00000000000a558c	mov	x28, x0
00000000000a5590	ldr	w8, [x0, #0x8]
00000000000a5594	ldr	x10, [x25]
00000000000a5598	cbz	x10, 0xa55d0
00000000000a559c	mov	x9, x25
00000000000a55a0	ldr	w11, [x10, #0x1c]
00000000000a55a4	add	x12, x10, #0x8
00000000000a55a8	cmp	w11, w8
00000000000a55ac	csel	x11, x12, x10, lt
00000000000a55b0	csel	x9, x9, x10, lt
00000000000a55b4	ldr	x10, [x11]
00000000000a55b8	cbnz	x10, 0xa55a0
00000000000a55bc	cmp	x9, x25
00000000000a55c0	b.eq	0xa55d0
00000000000a55c4	ldr	w9, [x9, #0x1c]
00000000000a55c8	cmp	w8, w9
00000000000a55cc	b.ge	0xa5604
00000000000a55d0	ldr	x21, [x19, #0x10]
00000000000a55d4	stur	w8, [x29, #-0x58]
00000000000a55d8	sub	x8, x29, #0x58
00000000000a55dc	str	x8, [sp, #0x20]
00000000000a55e0	sub	x1, x29, #0x58
00000000000a55e4	add	x3, sp, #0x20
00000000000a55e8	add	x4, sp, #0x18
00000000000a55ec	mov	x0, x19
00000000000a55f0	mov	x2, x26
00000000000a55f4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000a55f8	add	w8, w21, #0x1
00000000000a55fc	str	w8, [x0, #0x20]
00000000000a5600	ldr	w8, [x28, #0x8]
00000000000a5604	stur	w8, [x29, #-0x58]
00000000000a5608	sub	x8, x29, #0x58
00000000000a560c	str	x8, [sp, #0x20]
00000000000a5610	sub	x1, x29, #0x58
00000000000a5614	add	x3, sp, #0x20
00000000000a5618	add	x4, sp, #0x18
00000000000a561c	mov	x0, x19
00000000000a5620	mov	x2, x26
00000000000a5624	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000a5628	ldr	w21, [x0, #0x20]
00000000000a562c	sxtw	x24, w21
00000000000a5630	ldp	x9, x8, [x20, #0xa0]
00000000000a5634	sub	x8, x8, x9
00000000000a5638	add	x1, x24, #0x1
00000000000a563c	cmp	x1, x8, asr #5
00000000000a5640	b.ls	0xa564c
00000000000a5644	mov	x0, x23
00000000000a5648	bl	__ZNSt3__16vectorI16MDLConnTabRGroupNS_9allocatorIS1_EEE6resizeEm
00000000000a564c	ldrh	w8, [x28, #0x158]
00000000000a5650	sub	w8, w8, #0x1
00000000000a5654	cmp	w8, #0x1
00000000000a5658	b.hi	0xa555c
00000000000a565c	add	x0, sp, #0x20
00000000000a5660	mov	x1, x27
00000000000a5664	mov	x2, x19
00000000000a5668	mov	x3, #0x0
00000000000a566c	ldr	w4, [sp, #0x14]
00000000000a5670	bl	__ZN16MDLConnTabRGroupC1EPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEEPNS3_6vectorIS_NS7_IS_EEEEb
00000000000a5674	ldr	x8, [x23]
00000000000a5678	add	x27, x8, x24, lsl #5
00000000000a567c	lsl	x24, x24, #5
00000000000a5680	ldr	w8, [sp, #0x20]
00000000000a5684	str	w8, [x27]
00000000000a5688	add	x0, x27, #0x8
00000000000a568c	bl	__ZNSt3__16vectorI10MDLConnTabNS_9allocatorIS1_EEE13__vdeallocateEv
00000000000a5690	ldr	x8, [sp, #0x28]
00000000000a5694	str	x8, [x27, #0x8]
00000000000a5698	ldr	x8, [sp, #0x30]
00000000000a569c	str	x8, [x27, #0x10]
00000000000a56a0	ldr	x8, [sp, #0x38]
00000000000a56a4	str	x8, [x27, #0x18]
00000000000a56a8	stp	xzr, xzr, [x22]
00000000000a56ac	str	xzr, [x22, #0x10]
00000000000a56b0	stur	x22, [x29, #-0x58]
00000000000a56b4	sub	x0, x29, #0x58
00000000000a56b8	bl	__ZNSt3__16vectorI10MDLConnTabNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a56bc	ldr	x8, [x23]
00000000000a56c0	str	w21, [x8, x24]
00000000000a56c4	b	0xa555c
00000000000a56c8	add	x0, sp, #0x20
00000000000a56cc	ldr	x1, [sp, #0x8]
00000000000a56d0	mov	w2, #0x8029
00000000000a56d4	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000000a56d8	adrp	x21, 2352 ; 0x9d5000
00000000000a56dc	add	x21, x21, #0x3e0
00000000000a56e0	adrp	x22, 2354 ; 0x9d7000
00000000000a56e4	add	x22, x22, #0xf60
00000000000a56e8	add	x26, sp, #0x18
00000000000a56ec	adrp	x23, 2303 ; 0x9a4000
00000000000a56f0	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000a56f4	add	x0, sp, #0x20
00000000000a56f8	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000000a56fc	cbz	x0, 0xa5790
00000000000a5700	mov	x1, x21
00000000000a5704	mov	x2, x22
00000000000a5708	mov	x3, #0x0
00000000000a570c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000a5710	mov	x24, x0
00000000000a5714	ldr	w8, [x0, #0x8]
00000000000a5718	ldr	x10, [x25]
00000000000a571c	cbz	x10, 0xa5754
00000000000a5720	mov	x9, x25
00000000000a5724	ldr	w11, [x10, #0x1c]
00000000000a5728	add	x12, x10, #0x8
00000000000a572c	cmp	w11, w8
00000000000a5730	csel	x11, x12, x10, lt
00000000000a5734	csel	x9, x9, x10, lt
00000000000a5738	ldr	x10, [x11]
00000000000a573c	cbnz	x10, 0xa5724
00000000000a5740	cmp	x9, x25
00000000000a5744	b.eq	0xa5754
00000000000a5748	ldr	w9, [x9, #0x1c]
00000000000a574c	cmp	w8, w9
00000000000a5750	b.ge	0xa5780
00000000000a5754	ldr	x27, [x19, #0x10]
00000000000a5758	str	w8, [sp, #0x18]
00000000000a575c	stur	x26, [x29, #-0x58]
00000000000a5760	add	x1, sp, #0x18
00000000000a5764	sub	x3, x29, #0x58
00000000000a5768	sub	x4, x29, #0x60
00000000000a576c	mov	x0, x19
00000000000a5770	mov	x2, x23
00000000000a5774	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000a5778	add	w8, w27, #0x1
00000000000a577c	str	w8, [x0, #0x20]
00000000000a5780	mov	x0, x20
00000000000a5784	mov	x1, x24
00000000000a5788	bl	__ZN10MDLRxnFile10ReadRLogicEPK9CDXRLogic
00000000000a578c	b	0xa56f4
00000000000a5790	ldr	x0, [sp, #0x30]
00000000000a5794	cbz	x0, 0xa57a0
00000000000a5798	str	x0, [sp, #0x38]
00000000000a579c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a57a0	ldr	x0, [sp, #0x60]
00000000000a57a4	cbz	x0, 0xa57b0
00000000000a57a8	str	x0, [sp, #0x68]
00000000000a57ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a57b0	ldp	x29, x30, [sp, #0xe0]
00000000000a57b4	ldp	x20, x19, [sp, #0xd0]
00000000000a57b8	ldp	x22, x21, [sp, #0xc0]
00000000000a57bc	ldp	x24, x23, [sp, #0xb0]
00000000000a57c0	ldp	x26, x25, [sp, #0xa0]
00000000000a57c4	ldp	x28, x27, [sp, #0x90]
00000000000a57c8	add	sp, sp, #0xf0
00000000000a57cc	ret
00000000000a57d0	b	0xa5804
00000000000a57d4	b	0xa5804
00000000000a57d8	b	0xa5804
00000000000a57dc	b	0xa5804
00000000000a57e0	b	0xa5804
00000000000a57e4	b	0xa57ec
00000000000a57e8	b	0xa57ec
00000000000a57ec	mov	x19, x0
00000000000a57f0	ldr	x0, [sp, #0x30]
00000000000a57f4	cbz	x0, 0xa5808
00000000000a57f8	str	x0, [sp, #0x38]
00000000000a57fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a5800	b	0xa5808
00000000000a5804	mov	x19, x0
00000000000a5808	ldr	x0, [sp, #0x60]
00000000000a580c	cbz	x0, 0xa5818
00000000000a5810	str	x0, [sp, #0x68]
00000000000a5814	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a5818	mov	x0, x19
00000000000a581c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRxnFile::ReadRLogic(CDXRLogic const*)`

- **符号原名**：`__ZN10MDLRxnFile10ReadRLogicEPK9CDXRLogic`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：177 行

```asm
00000000000a5244	sub	sp, sp, #0x90
00000000000a5248	stp	x28, x27, [sp, #0x30]
00000000000a524c	stp	x26, x25, [sp, #0x40]
00000000000a5250	stp	x24, x23, [sp, #0x50]
00000000000a5254	stp	x22, x21, [sp, #0x60]
00000000000a5258	stp	x20, x19, [sp, #0x70]
00000000000a525c	stp	x29, x30, [sp, #0x80]
00000000000a5260	add	x29, sp, #0x80
00000000000a5264	mov	x19, x0
00000000000a5268	mov	x0, x1
00000000000a526c	mov	w1, #0x802a
00000000000a5270	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000000a5274	cmp	x0, x1
00000000000a5278	b.eq	0xa54c4
00000000000a527c	mov	x23, x0
00000000000a5280	mov	x20, x1
00000000000a5284	add	x21, x19, #0xb8
00000000000a5288	ldr	w8, [x19, #0xc8]
00000000000a528c	add	w25, w8, #0x1
00000000000a5290	add	x28, x19, #0xc0
00000000000a5294	adrp	x24, 2354 ; 0x9d7000
00000000000a5298	add	x24, x24, #0xf78
00000000000a529c	mov	x22, x0
00000000000a52a0	ldr	x0, [x22, #0x28]
00000000000a52a4	cbz	x0, 0xa5360
00000000000a52a8	adrp	x1, 2352 ; 0x9d5000
00000000000a52ac	add	x1, x1, #0x3e0
00000000000a52b0	mov	x2, x24
00000000000a52b4	mov	x3, #0x0
00000000000a52b8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000a52bc	cbz	x0, 0xa5360
00000000000a52c0	mov	x26, x0
00000000000a52c4	add	x27, x0, #0x150
00000000000a52c8	mov	x0, x21
00000000000a52cc	mov	x1, x27
00000000000a52d0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000000a52d4	cmp	x28, x0
00000000000a52d8	b.ne	0xa5304
00000000000a52dc	str	x27, [sp]
00000000000a52e0	mov	x3, sp
00000000000a52e4	add	x4, sp, #0x28
00000000000a52e8	mov	x0, x21
00000000000a52ec	mov	x1, x27
00000000000a52f0	adrp	x2, 2303 ; 0x9a4000
00000000000a52f4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000a52f8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000000a52fc	str	w25, [x0, #0x38]
00000000000a5300	add	w25, w25, #0x1
00000000000a5304	ldrsb	w8, [x26, #0x17f]
00000000000a5308	tbnz	w8, #0x1f, 0xa5318
00000000000a530c	and	x8, x8, #0xff
00000000000a5310	cbnz	x8, 0xa5320
00000000000a5314	b	0xa5360
00000000000a5318	ldr	x8, [x26, #0x170]
00000000000a531c	cbz	x8, 0xa5360
00000000000a5320	add	x26, x26, #0x168
00000000000a5324	mov	x0, x21
00000000000a5328	mov	x1, x26
00000000000a532c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000000a5330	cmp	x28, x0
00000000000a5334	b.ne	0xa5360
00000000000a5338	str	x26, [sp]
00000000000a533c	mov	x3, sp
00000000000a5340	add	x4, sp, #0x28
00000000000a5344	mov	x0, x21
00000000000a5348	mov	x1, x26
00000000000a534c	adrp	x2, 2303 ; 0x9a4000
00000000000a5350	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000a5354	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000000a5358	str	w25, [x0, #0x38]
00000000000a535c	add	w25, w25, #0x1
00000000000a5360	ldr	x9, [x22, #0x8]
00000000000a5364	cbz	x9, 0xa5378
00000000000a5368	mov	x8, x9
00000000000a536c	ldr	x9, [x9]
00000000000a5370	cbnz	x9, 0xa5368
00000000000a5374	b	0xa538c
00000000000a5378	ldr	x8, [x22, #0x10]
00000000000a537c	ldr	x9, [x8]
00000000000a5380	cmp	x9, x22
00000000000a5384	mov	x22, x8
00000000000a5388	b.ne	0xa5378
00000000000a538c	mov	x22, x8
00000000000a5390	cmp	x8, x20
00000000000a5394	b.ne	0xa52a0
00000000000a5398	mov	x8, sp
00000000000a539c	add	x22, x8, #0x10
00000000000a53a0	add	x24, x19, #0xd0
00000000000a53a4	adrp	x25, 2352 ; 0x9d5000
00000000000a53a8	add	x25, x25, #0x3e0
00000000000a53ac	adrp	x26, 2354 ; 0x9d7000
00000000000a53b0	add	x26, x26, #0xf78
00000000000a53b4	ldr	x0, [x23, #0x28]
00000000000a53b8	cbz	x0, 0xa548c
00000000000a53bc	mov	x1, x25
00000000000a53c0	mov	x2, x26
00000000000a53c4	mov	x3, #0x0
00000000000a53c8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000a53cc	cbz	x0, 0xa548c
00000000000a53d0	mov	x27, x0
00000000000a53d4	mov	x0, sp
00000000000a53d8	bl	__ZN21MDLConnTabRGroupLogicC1Ev
00000000000a53dc	add	x1, x27, #0x150
00000000000a53e0	mov	x0, x21
00000000000a53e4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000000a53e8	cmp	x28, x0
00000000000a53ec	b.eq	0xa53f8
00000000000a53f0	ldr	w8, [x0, #0x38]
00000000000a53f4	b	0xa53fc
00000000000a53f8	mov	w8, #0x0
00000000000a53fc	str	w8, [sp]
00000000000a5400	ldrb	w8, [x27, #0x180]
00000000000a5404	strb	w8, [sp, #0x8]
00000000000a5408	ldrsb	w8, [x27, #0x17f]
00000000000a540c	tbnz	w8, #0x1f, 0xa541c
00000000000a5410	and	x8, x8, #0xff
00000000000a5414	cbnz	x8, 0xa5424
00000000000a5418	b	0xa5444
00000000000a541c	ldr	x8, [x27, #0x170]
00000000000a5420	cbz	x8, 0xa5444
00000000000a5424	add	x1, x27, #0x168
00000000000a5428	mov	x0, x21
00000000000a542c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000000a5430	cmp	x28, x0
00000000000a5434	b.eq	0xa5440
00000000000a5438	ldr	w8, [x0, #0x38]
00000000000a543c	b	0xa5444
00000000000a5440	mov	w8, #0x0
00000000000a5444	str	w8, [sp, #0x4]
00000000000a5448	add	x1, x27, #0x138
00000000000a544c	mov	x0, x22
00000000000a5450	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000a5454	ldp	x8, x9, [x19, #0xd8]
00000000000a5458	cmp	x8, x9
00000000000a545c	b.eq	0xa5470
00000000000a5460	mov	x1, sp
00000000000a5464	mov	x0, x24
00000000000a5468	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
00000000000a546c	b	0xa547c
00000000000a5470	mov	x1, sp
00000000000a5474	mov	x0, x24
00000000000a5478	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000000a547c	ldrsb	w8, [sp, #0x27]
00000000000a5480	tbz	w8, #0x1f, 0xa548c
00000000000a5484	ldr	x0, [sp, #0x10]
00000000000a5488	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a548c	ldr	x9, [x23, #0x8]
00000000000a5490	cbz	x9, 0xa54a4
00000000000a5494	mov	x8, x9
00000000000a5498	ldr	x9, [x9]
00000000000a549c	cbnz	x9, 0xa5494
00000000000a54a0	b	0xa54b8
00000000000a54a4	ldr	x8, [x23, #0x10]
00000000000a54a8	ldr	x9, [x8]
00000000000a54ac	cmp	x9, x23
00000000000a54b0	mov	x23, x8
00000000000a54b4	b.ne	0xa54a4
00000000000a54b8	mov	x23, x8
00000000000a54bc	cmp	x8, x20
00000000000a54c0	b.ne	0xa53b4
00000000000a54c4	ldp	x29, x30, [sp, #0x80]
00000000000a54c8	ldp	x20, x19, [sp, #0x70]
00000000000a54cc	ldp	x22, x21, [sp, #0x60]
00000000000a54d0	ldp	x24, x23, [sp, #0x50]
00000000000a54d4	ldp	x26, x25, [sp, #0x40]
00000000000a54d8	ldp	x28, x27, [sp, #0x30]
00000000000a54dc	add	sp, sp, #0x90
00000000000a54e0	ret
00000000000a54e4	b	0xa54ec
00000000000a54e8	b	0xa54ec
00000000000a54ec	mov	x19, x0
00000000000a54f0	ldrsb	w8, [sp, #0x27]
00000000000a54f4	tbz	w8, #0x1f, 0xa5500
00000000000a54f8	ldr	x0, [sp, #0x10]
00000000000a54fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a5500	mov	x0, x19
00000000000a5504	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRxnFile::GenerateMetadataHeader() const`

- **符号原名**：`__ZNK10MDLRxnFile22GenerateMetadataHeaderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：163 行

```asm
00000000000a80fc	sub	sp, sp, #0x160
00000000000a8100	stp	x22, x21, [sp, #0x130]
00000000000a8104	stp	x20, x19, [sp, #0x140]
00000000000a8108	stp	x29, x30, [sp, #0x150]
00000000000a810c	add	x29, sp, #0x150
00000000000a8110	mov	x20, x0
00000000000a8114	mov	x19, x8
00000000000a8118	ldrsb	w8, [x0, #0x47]
00000000000a811c	tbnz	w8, #0x1f, 0xa8138
00000000000a8120	add	x8, x20, #0x30
00000000000a8124	ldr	q0, [x8]
00000000000a8128	str	q0, [sp, #0x10]
00000000000a812c	ldr	x8, [x8, #0x10]
00000000000a8130	str	x8, [sp, #0x20]
00000000000a8134	b	0xa8144
00000000000a8138	ldp	x1, x2, [x20, #0x30]
00000000000a813c	add	x0, sp, #0x10
00000000000a8140	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a8144	sub	x8, x29, #0x38
00000000000a8148	add	x0, sp, #0x10
00000000000a814c	mov	w1, #0x9
00000000000a8150	bl	__Z23GetFormattedProductNameRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEj
00000000000a8154	ldrsb	w8, [sp, #0x27]
00000000000a8158	tbz	w8, #0x1f, 0xa8164
00000000000a815c	ldr	x0, [sp, #0x10]
00000000000a8160	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a8164	add	x0, sp, #0x10
00000000000a8168	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000a816c	mov	x0, sp
00000000000a8170	bl	__Z9ffGetTimeP13csDateTimeRec
00000000000a8174	adrp	x1, 2160 ; 0x918000
00000000000a8178	add	x1, x1, #0x649 ; literal pool for: "      "
00000000000a817c	add	x0, sp, #0x10
00000000000a8180	mov	w2, #0x6
00000000000a8184	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a8188	ldurb	w8, [x29, #-0x21]
00000000000a818c	sxtb	w9, w8
00000000000a8190	ldp	x10, x11, [x29, #-0x38]
00000000000a8194	cmp	w9, #0x0
00000000000a8198	sub	x9, x29, #0x38
00000000000a819c	csel	x1, x10, x9, lt
00000000000a81a0	csel	x2, x11, x8, lt
00000000000a81a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a81a8	ldrsh	w8, [sp, #0x2]
00000000000a81ac	mov	w21, #0x6667
00000000000a81b0	mul	w8, w8, w21
00000000000a81b4	asr	w9, w8, #18
00000000000a81b8	add	w1, w9, w8, lsr #31
00000000000a81bc	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000a81c0	ldrsh	w8, [sp, #0x2]
00000000000a81c4	mul	w9, w8, w21
00000000000a81c8	asr	w10, w9, #18
00000000000a81cc	add	w9, w10, w9, lsr #31
00000000000a81d0	mov	w10, #0xa
00000000000a81d4	msub	w8, w9, w10, w8
00000000000a81d8	sxth	w1, w8
00000000000a81dc	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000a81e0	ldrsh	w8, [sp, #0x4]
00000000000a81e4	mov	w21, #0x6667
00000000000a81e8	mul	w8, w8, w21
00000000000a81ec	asr	w9, w8, #18
00000000000a81f0	add	w1, w9, w8, lsr #31
00000000000a81f4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000a81f8	ldrsh	w8, [sp, #0x4]
00000000000a81fc	mul	w9, w8, w21
00000000000a8200	asr	w10, w9, #18
00000000000a8204	add	w9, w10, w9, lsr #31
00000000000a8208	mov	w10, #0xa
00000000000a820c	msub	w8, w9, w10, w8
00000000000a8210	sxth	w1, w8
00000000000a8214	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000a8218	ldrsh	w1, [sp]
00000000000a821c	bl	0x888fb0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEs
00000000000a8220	ldrsh	w8, [sp, #0x6]
00000000000a8224	mov	w21, #0x6667
00000000000a8228	mul	w8, w8, w21
00000000000a822c	asr	w9, w8, #18
00000000000a8230	add	w1, w9, w8, lsr #31
00000000000a8234	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000a8238	ldrsh	w8, [sp, #0x6]
00000000000a823c	mul	w9, w8, w21
00000000000a8240	asr	w10, w9, #18
00000000000a8244	add	w9, w10, w9, lsr #31
00000000000a8248	mov	w10, #0xa
00000000000a824c	msub	w8, w9, w10, w8
00000000000a8250	sxth	w1, w8
00000000000a8254	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000a8258	ldrsh	w8, [sp, #0x8]
00000000000a825c	mov	w21, #0x6667
00000000000a8260	mul	w8, w8, w21
00000000000a8264	asr	w9, w8, #18
00000000000a8268	add	w1, w9, w8, lsr #31
00000000000a826c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000a8270	ldrsh	w8, [sp, #0x8]
00000000000a8274	mul	w9, w8, w21
00000000000a8278	asr	w10, w9, #18
00000000000a827c	add	w9, w10, w9, lsr #31
00000000000a8280	mov	w10, #0xa
00000000000a8284	msub	w8, w9, w10, w8
00000000000a8288	sxth	w1, w8
00000000000a828c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000a8290	ldrb	w8, [x20, #0xf8]
00000000000a8294	adrp	x9, 2160 ; 0x918000
00000000000a8298	add	x9, x9, #0x650 ; literal pool for: "3D"
00000000000a829c	adrp	x10, 2160 ; 0x918000
00000000000a82a0	add	x10, x10, #0x653 ; literal pool for: "2D"
00000000000a82a4	cmp	w8, #0x0
00000000000a82a8	csel	x1, x10, x9, eq
00000000000a82ac	mov	w2, #0x2
00000000000a82b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a82b4	add	x21, sp, #0x10
00000000000a82b8	add	x20, x21, #0x8
00000000000a82bc	mov	x8, x19
00000000000a82c0	mov	x0, x20
00000000000a82c4	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000a82c8	adrp	x19, 2352 ; 0x9d8000
00000000000a82cc	add	x19, x19, #0x6c8
00000000000a82d0	ldr	x8, [x19]
00000000000a82d4	str	x8, [sp, #0x10]
00000000000a82d8	ldr	x9, [x19, #0x18]
00000000000a82dc	ldur	x8, [x8, #-0x18]
00000000000a82e0	str	x9, [x21, x8]
00000000000a82e4	adrp	x8, 2352 ; 0x9d8000
00000000000a82e8	add	x8, x8, #0x750
00000000000a82ec	add	x8, x8, #0x10
00000000000a82f0	str	x8, [sp, #0x18]
00000000000a82f4	ldrsb	w8, [sp, #0x6f]
00000000000a82f8	tbz	w8, #0x1f, 0xa8304
00000000000a82fc	ldr	x0, [sp, #0x58]
00000000000a8300	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a8304	mov	x0, x20
00000000000a8308	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a830c	add	x1, x19, #0x8
00000000000a8310	add	x19, sp, #0x10
00000000000a8314	add	x0, sp, #0x10
00000000000a8318	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000a831c	add	x0, x19, #0x70
00000000000a8320	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a8324	ldursb	w8, [x29, #-0x21]
00000000000a8328	tbz	w8, #0x1f, 0xa8334
00000000000a832c	ldur	x0, [x29, #-0x38]
00000000000a8330	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a8334	ldp	x29, x30, [sp, #0x150]
00000000000a8338	ldp	x20, x19, [sp, #0x140]
00000000000a833c	ldp	x22, x21, [sp, #0x130]
00000000000a8340	add	sp, sp, #0x160
00000000000a8344	ret
00000000000a8348	mov	x19, x0
00000000000a834c	b	0xa8370
00000000000a8350	mov	x19, x0
00000000000a8354	ldrsb	w8, [sp, #0x27]
00000000000a8358	tbz	w8, #0x1f, 0xa8380
00000000000a835c	ldr	x0, [sp, #0x10]
00000000000a8360	b	0xa837c
00000000000a8364	mov	x19, x0
00000000000a8368	add	x0, sp, #0x10
00000000000a836c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a8370	ldursb	w8, [x29, #-0x21]
00000000000a8374	tbz	w8, #0x1f, 0xa8380
00000000000a8378	ldur	x0, [x29, #-0x38]
00000000000a837c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a8380	mov	x0, x19
00000000000a8384	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRxnFile::CheckComponents(istreamTracker const&)`

- **符号原名**：`__ZN10MDLRxnFile15CheckComponentsERK14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：147 行

```asm
000000000052ff2c	sub	sp, sp, #0x50
000000000052ff30	stp	x22, x21, [sp, #0x20]
000000000052ff34	stp	x20, x19, [sp, #0x30]
000000000052ff38	stp	x29, x30, [sp, #0x40]
000000000052ff3c	add	x29, sp, #0x40
000000000052ff40	ldr	w9, [x0, #0x48]
000000000052ff44	tbnz	w9, #0x1f, 0x52ffd0
000000000052ff48	ldr	w8, [x0, #0x4c]
000000000052ff4c	tbnz	w8, #0x1f, 0x52ffd0
000000000052ff50	ldp	x11, x10, [x0, #0x58]
000000000052ff54	sub	x10, x10, x11
000000000052ff58	asr	x11, x10, #6
000000000052ff5c	mov	x10, #0x8ba3
000000000052ff60	movk	x10, #0xba2e, lsl #16
000000000052ff64	movk	x10, #0xa2e8, lsl #32
000000000052ff68	movk	x10, #0x2e8b, lsl #48
000000000052ff6c	mul	x11, x11, x10
000000000052ff70	cmp	x11, x9
000000000052ff74	b.ne	0x530028
000000000052ff78	ldp	x11, x9, [x0, #0x70]
000000000052ff7c	sub	x9, x9, x11
000000000052ff80	asr	x9, x9, #6
000000000052ff84	mul	x9, x9, x10
000000000052ff88	cmp	x9, x8
000000000052ff8c	b.ne	0x530080
000000000052ff90	ldp	x9, x8, [x0, #0x88]
000000000052ff94	sub	x8, x8, x9
000000000052ff98	asr	x8, x8, #6
000000000052ff9c	mov	x9, #0x8ba3
000000000052ffa0	movk	x9, #0xba2e, lsl #16
000000000052ffa4	movk	x9, #0xa2e8, lsl #32
000000000052ffa8	movk	x9, #0x2e8b, lsl #48
000000000052ffac	mul	x8, x8, x9
000000000052ffb0	ldrsw	x9, [x0, #0x50]
000000000052ffb4	cmp	x8, x9
000000000052ffb8	b.ne	0x5300d8
000000000052ffbc	ldp	x29, x30, [sp, #0x40]
000000000052ffc0	ldp	x20, x19, [sp, #0x30]
000000000052ffc4	ldp	x22, x21, [sp, #0x20]
000000000052ffc8	add	sp, sp, #0x50
000000000052ffcc	ret
000000000052ffd0	mov	x20, x1
000000000052ffd4	mov	w0, #0x30
000000000052ffd8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000052ffdc	mov	x19, x0
000000000052ffe0	adrp	x1, 1023 ; 0x92e000
000000000052ffe4	add	x1, x1, #0x2ee ; literal pool for: "This does not appear to be an MDL Rxnfile."
000000000052ffe8	add	x0, sp, #0x8
000000000052ffec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000052fff0	ldr	w2, [x20, #0x20]
000000000052fff4	add	x3, x20, #0x8
000000000052fff8	mov	w21, #0x1
000000000052fffc	add	x1, sp, #0x8
0000000000530000	mov	x0, x19
0000000000530004	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000530008	mov	w21, #0x0
000000000053000c	adrp	x1, 1168 ; 0x9c0000
0000000000530010	add	x1, x1, #0x148
0000000000530014	adrp	x2, -1047 ; 0x119000
0000000000530018	add	x2, x2, #0xd48
000000000053001c	mov	x0, x19
0000000000530020	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000530024	b	0x53012c
0000000000530028	mov	x20, x1
000000000053002c	mov	w0, #0x30
0000000000530030	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000530034	mov	x19, x0
0000000000530038	adrp	x1, 1022 ; 0x92e000
000000000053003c	add	x1, x1, #0x319 ; literal pool for: "Rxnfile has mismatch between reactant count and reactants."
0000000000530040	add	x0, sp, #0x8
0000000000530044	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000530048	ldr	w2, [x20, #0x20]
000000000053004c	add	x3, x20, #0x8
0000000000530050	mov	w21, #0x1
0000000000530054	add	x1, sp, #0x8
0000000000530058	mov	x0, x19
000000000053005c	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000530060	mov	w21, #0x0
0000000000530064	adrp	x1, 1168 ; 0x9c0000
0000000000530068	add	x1, x1, #0x148
000000000053006c	adrp	x2, -1047 ; 0x119000
0000000000530070	add	x2, x2, #0xd48
0000000000530074	mov	x0, x19
0000000000530078	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000053007c	b	0x53012c
0000000000530080	mov	x20, x1
0000000000530084	mov	w0, #0x30
0000000000530088	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000053008c	mov	x19, x0
0000000000530090	adrp	x1, 1022 ; 0x92e000
0000000000530094	add	x1, x1, #0x354 ; literal pool for: "Rxnfile has mismatch between product count and products."
0000000000530098	add	x0, sp, #0x8
000000000053009c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005300a0	ldr	w2, [x20, #0x20]
00000000005300a4	add	x3, x20, #0x8
00000000005300a8	mov	w21, #0x1
00000000005300ac	add	x1, sp, #0x8
00000000005300b0	mov	x0, x19
00000000005300b4	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
00000000005300b8	mov	w21, #0x0
00000000005300bc	adrp	x1, 1168 ; 0x9c0000
00000000005300c0	add	x1, x1, #0x148
00000000005300c4	adrp	x2, -1047 ; 0x119000
00000000005300c8	add	x2, x2, #0xd48
00000000005300cc	mov	x0, x19
00000000005300d0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000005300d4	b	0x53012c
00000000005300d8	mov	x20, x1
00000000005300dc	mov	w0, #0x30
00000000005300e0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000005300e4	mov	x19, x0
00000000005300e8	adrp	x1, 1022 ; 0x92e000
00000000005300ec	add	x1, x1, #0x38d ; literal pool for: "Rxnfile has mismatch between reagent count and reagents."
00000000005300f0	add	x0, sp, #0x8
00000000005300f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005300f8	ldr	w2, [x20, #0x20]
00000000005300fc	add	x3, x20, #0x8
0000000000530100	mov	w21, #0x1
0000000000530104	add	x1, sp, #0x8
0000000000530108	mov	x0, x19
000000000053010c	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000530110	mov	w21, #0x0
0000000000530114	adrp	x1, 1168 ; 0x9c0000
0000000000530118	add	x1, x1, #0x148
000000000053011c	adrp	x2, -1047 ; 0x119000
0000000000530120	add	x2, x2, #0xd48
0000000000530124	mov	x0, x19
0000000000530128	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000053012c	brk	#0x1
0000000000530130	b	0x530148
0000000000530134	b	0x530164
0000000000530138	b	0x530148
000000000053013c	b	0x530164
0000000000530140	b	0x530148
0000000000530144	b	0x530164
0000000000530148	mov	x20, x0
000000000053014c	ldrsb	w8, [sp, #0x1f]
0000000000530150	tbz	w8, #0x1f, 0x53015c
0000000000530154	ldr	x0, [sp, #0x8]
0000000000530158	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053015c	tbnz	w21, #0x0, 0x530168
0000000000530160	b	0x530170
0000000000530164	mov	x20, x0
0000000000530168	mov	x0, x19
000000000053016c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000530170	mov	x0, x20
0000000000530174	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRxnFile::MDLRxnFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, char, MDLReadESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN10MDLRxnFileC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEbc14MDLReadESCModePKNS0_6vectorINS0_12basic_stringIcS3_NS0_9allocatorIcEEEENS9_ISB_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
00000000005304bc	sub	sp, sp, #0x80
00000000005304c0	stp	x26, x25, [sp, #0x30]
00000000005304c4	stp	x24, x23, [sp, #0x40]
00000000005304c8	stp	x22, x21, [sp, #0x50]
00000000005304cc	stp	x20, x19, [sp, #0x60]
00000000005304d0	stp	x29, x30, [sp, #0x70]
00000000005304d4	add	x29, sp, #0x70
00000000005304d8	mov	x21, x3
00000000005304dc	mov	x19, x0
00000000005304e0	movi.2d	v0, #0000000000000000
00000000005304e4	mov	x22, x0
00000000005304e8	str	q0, [x22, #0x58]!
00000000005304ec	mov	x23, x0
00000000005304f0	str	q0, [x23, #0x88]!
00000000005304f4	mov	x8, x0
00000000005304f8	str	xzr, [x8, #0xc0]!
00000000005304fc	mov	x20, x0
0000000000530500	str	x8, [x20, #0xb8]!
0000000000530504	str	xzr, [x0, #0xc8]
0000000000530508	stp	q0, q0, [x0]
000000000053050c	stp	q0, q0, [x0, #0x20]
0000000000530510	str	xzr, [x0, #0x40]
0000000000530514	stur	q0, [x0, #0x68]
0000000000530518	stur	q0, [x0, #0x78]
000000000053051c	stur	q0, [x0, #0x98]
0000000000530520	stur	q0, [x0, #0xa8]
0000000000530524	mov	x24, x0
0000000000530528	str	xzr, [x24, #0xd0]!
000000000053052c	stp	xzr, xzr, [x0, #0xd8]
0000000000530530	str	x5, [x0, #0xf0]
0000000000530534	mov	w8, #0x100
0000000000530538	strh	w8, [x0, #0xf8]
000000000053053c	adrp	x8, 1064 ; 0x958000
0000000000530540	ldr	d0, [x8, #0xa48]
0000000000530544	stp	xzr, xzr, [x0, #0x110]
0000000000530548	str	xzr, [x0, #0x120]
000000000053054c	strb	w2, [x0, #0x128]
0000000000530550	str	w4, [x0, #0x12c]
0000000000530554	mov	w8, #0x1
0000000000530558	strb	w8, [x0, #0x130]
000000000053055c	str	xzr, [x0, #0x48]
0000000000530560	str	wzr, [x0, #0x50]
0000000000530564	str	wzr, [x0, #0xe8]
0000000000530568	adrp	x8, 1207 ; 0x9e7000
000000000053056c	add	x8, x8, #0x338
0000000000530570	ldr	d1, [x8]
0000000000530574	stp	d1, d0, [x0, #0x100]
0000000000530578	mov	x8, sp
000000000053057c	add	x0, x8, #0x8
0000000000530580	str	x1, [sp]
0000000000530584	adrp	x1, 997 ; 0x915000
0000000000530588	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000053058c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000530590	str	xzr, [sp, #0x20]
0000000000530594	strb	w21, [sp, #0x28]
0000000000530598	strb	wzr, [sp, #0x29]
000000000053059c	mov	x1, sp
00000000005305a0	mov	x0, x19
00000000005305a4	bl	__ZN10MDLRxnFile12ParseRxnFileER14istreamTracker
00000000005305a8	ldrsb	w8, [sp, #0x1f]
00000000005305ac	tbz	w8, #0x1f, 0x5305b8
00000000005305b0	ldr	x0, [sp, #0x8]
00000000005305b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005305b8	mov	x0, x19
00000000005305bc	ldp	x29, x30, [sp, #0x70]
00000000005305c0	ldp	x20, x19, [sp, #0x60]
00000000005305c4	ldp	x22, x21, [sp, #0x50]
00000000005305c8	ldp	x24, x23, [sp, #0x40]
00000000005305cc	ldp	x26, x25, [sp, #0x30]
00000000005305d0	add	sp, sp, #0x80
00000000005305d4	ret
00000000005305d8	mov	x21, x0
00000000005305dc	ldrsb	w8, [sp, #0x1f]
00000000005305e0	tbz	w8, #0x1f, 0x5305f4
00000000005305e4	ldr	x0, [sp, #0x8]
00000000005305e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005305ec	b	0x5305f4
00000000005305f0	mov	x21, x0
00000000005305f4	add	x25, x19, #0x70
00000000005305f8	add	x26, x19, #0xa0
00000000005305fc	add	x8, x19, #0x110
0000000000530600	str	x8, [sp]
0000000000530604	mov	x0, sp
0000000000530608	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
000000000053060c	str	x24, [sp]
0000000000530610	mov	x0, sp
0000000000530614	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000530618	ldr	x1, [x19, #0xc0]
000000000053061c	mov	x0, x20
0000000000530620	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000530624	str	x26, [sp]
0000000000530628	mov	x0, sp
000000000053062c	bl	__ZNSt3__16vectorI16MDLConnTabRGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000530630	str	x23, [sp]
0000000000530634	mov	x0, sp
0000000000530638	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000053063c	str	x25, [sp]
0000000000530640	mov	x0, sp
0000000000530644	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000530648	str	x22, [sp]
000000000053064c	mov	x0, sp
0000000000530650	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000530654	ldrsb	w8, [x19, #0x47]
0000000000530658	tbz	w8, #0x1f, 0x530664
000000000053065c	ldr	x0, [x19, #0x30]
0000000000530660	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000530664	ldrsb	w8, [x19, #0x2f]
0000000000530668	tbz	w8, #0x1f, 0x530674
000000000053066c	ldr	x0, [x19, #0x18]
0000000000530670	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000530674	ldrsb	w8, [x19, #0x17]
0000000000530678	tbz	w8, #0x1f, 0x530684
000000000053067c	ldr	x0, [x19]
0000000000530680	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000530684	mov	x0, x21
0000000000530688	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRxnFile::SetVersion(MDLConnTabVersion)`

- **符号原名**：`__ZN10MDLRxnFile10SetVersionE17MDLConnTabVersion`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
00000000000a6cc0	stp	x24, x23, [sp, #-0x40]!
00000000000a6cc4	stp	x22, x21, [sp, #0x10]
00000000000a6cc8	stp	x20, x19, [sp, #0x20]
00000000000a6ccc	stp	x29, x30, [sp, #0x30]
00000000000a6cd0	add	x29, sp, #0x30
00000000000a6cd4	mov	x20, x1
00000000000a6cd8	mov	x19, x0
00000000000a6cdc	cmp	w1, #0x2
00000000000a6ce0	b.eq	0xa6d84
00000000000a6ce4	ldp	x21, x8, [x19, #0x58]
00000000000a6ce8	cmp	x21, x8
00000000000a6cec	b.eq	0xa6d14
00000000000a6cf0	mov	w23, #0x0
00000000000a6cf4	mov	x0, x21
00000000000a6cf8	bl	__ZNK10MDLConnTab13RequiresV3000Ev
00000000000a6cfc	orr	w23, w23, w0
00000000000a6d00	add	x21, x21, #0x2c0
00000000000a6d04	ldr	x8, [x19, #0x60]
00000000000a6d08	cmp	x21, x8
00000000000a6d0c	b.ne	0xa6cf4
00000000000a6d10	b	0xa6d18
00000000000a6d14	mov	w23, #0x0
00000000000a6d18	ldp	x22, x8, [x19, #0x70]
00000000000a6d1c	cmp	x22, x8
00000000000a6d20	b.eq	0xa6d48
00000000000a6d24	mov	x0, x22
00000000000a6d28	bl	__ZNK10MDLConnTab13RequiresV3000Ev
00000000000a6d2c	and	w8, w23, #0x1
00000000000a6d30	orr	w23, w8, w0
00000000000a6d34	add	x22, x22, #0x2c0
00000000000a6d38	ldr	x8, [x19, #0x78]
00000000000a6d3c	cmp	x22, x8
00000000000a6d40	b.ne	0xa6d24
00000000000a6d44	ldr	x21, [x19, #0x60]
00000000000a6d48	ldr	x22, [x19, #0x58]
00000000000a6d4c	and	w23, w23, #0x1
00000000000a6d50	cmp	x22, x21
00000000000a6d54	b.eq	0xa6d78
00000000000a6d58	mov	x0, x22
00000000000a6d5c	bl	__ZNK10MDLConnTab13RequiresV3000Ev
00000000000a6d60	and	w8, w0, #0x1
00000000000a6d64	orr	w23, w23, w8
00000000000a6d68	add	x22, x22, #0x2c0
00000000000a6d6c	ldr	x8, [x19, #0x60]
00000000000a6d70	cmp	x22, x8
00000000000a6d74	b.ne	0xa6d58
00000000000a6d78	tst	w23, #0xff
00000000000a6d7c	mov	w8, #0x2
00000000000a6d80	csel	w20, w20, w8, eq
00000000000a6d84	ldr	x21, [x19, #0xa0]
00000000000a6d88	ldr	x8, [x19, #0xa8]
00000000000a6d8c	cmp	x21, x8
00000000000a6d90	b.eq	0xa6da8
00000000000a6d94	mov	x0, x21
00000000000a6d98	mov	x1, x20
00000000000a6d9c	bl	__ZN16MDLConnTabRGroup10SetVersionE17MDLConnTabVersion
00000000000a6da0	add	x21, x21, #0x20
00000000000a6da4	b	0xa6d88
00000000000a6da8	ldr	x21, [x19, #0x58]
00000000000a6dac	ldr	x8, [x19, #0x60]
00000000000a6db0	cmp	x21, x8
00000000000a6db4	b.eq	0xa6dd4
00000000000a6db8	ldr	x8, [x21]
00000000000a6dbc	ldr	x8, [x8, #0x10]
00000000000a6dc0	mov	x0, x21
00000000000a6dc4	mov	x1, x20
00000000000a6dc8	blr	x8
00000000000a6dcc	add	x21, x21, #0x2c0
00000000000a6dd0	b	0xa6dac
00000000000a6dd4	ldp	x22, x8, [x19, #0x70]
00000000000a6dd8	cmp	x22, x8
00000000000a6ddc	b.eq	0xa6e08
00000000000a6de0	ldr	x8, [x22]
00000000000a6de4	ldr	x8, [x8, #0x10]
00000000000a6de8	mov	x0, x22
00000000000a6dec	mov	x1, x20
00000000000a6df0	blr	x8
00000000000a6df4	add	x22, x22, #0x2c0
00000000000a6df8	ldr	x8, [x19, #0x78]
00000000000a6dfc	cmp	x22, x8
00000000000a6e00	b.ne	0xa6de0
00000000000a6e04	ldr	x21, [x19, #0x60]
00000000000a6e08	ldr	x22, [x19, #0x58]
00000000000a6e0c	cmp	x22, x21
00000000000a6e10	b.eq	0xa6e38
00000000000a6e14	ldr	x8, [x22]
00000000000a6e18	ldr	x8, [x8, #0x10]
00000000000a6e1c	mov	x0, x22
00000000000a6e20	mov	x1, x20
00000000000a6e24	blr	x8
00000000000a6e28	add	x22, x22, #0x2c0
00000000000a6e2c	ldr	x8, [x19, #0x60]
00000000000a6e30	cmp	x22, x8
00000000000a6e34	b.ne	0xa6e14
00000000000a6e38	str	w20, [x19, #0xe8]
00000000000a6e3c	ldp	x29, x30, [sp, #0x30]
00000000000a6e40	ldp	x20, x19, [sp, #0x20]
00000000000a6e44	ldp	x22, x21, [sp, #0x10]
00000000000a6e48	ldp	x24, x23, [sp], #0x40
00000000000a6e4c	ret
```

### `MDLRxnFile::ToRDF() const`

- **符号原名**：`__ZNK10MDLRxnFile5ToRDFEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
00000000000a8388	sub	sp, sp, #0x150
00000000000a838c	stp	x22, x21, [sp, #0x120]
00000000000a8390	stp	x20, x19, [sp, #0x130]
00000000000a8394	stp	x29, x30, [sp, #0x140]
00000000000a8398	add	x29, sp, #0x140
00000000000a839c	mov	x20, x0
00000000000a83a0	mov	x19, x8
00000000000a83a4	add	x0, sp, #0x18
00000000000a83a8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000a83ac	ldrb	w8, [x20, #0x130]
00000000000a83b0	cmp	w8, #0x0
00000000000a83b4	cset	w0, eq
00000000000a83b8	mov	x21, sp
00000000000a83bc	mov	x8, sp
00000000000a83c0	mov	w1, #0x1
00000000000a83c4	bl	__ZN12_GLOBAL__N_111GetRDHeaderEbb
00000000000a83c8	ldrb	w8, [sp, #0x17]
00000000000a83cc	sxtb	w9, w8
00000000000a83d0	ldp	x10, x11, [sp]
00000000000a83d4	cmp	w9, #0x0
00000000000a83d8	csel	x1, x10, x21, lt
00000000000a83dc	csel	x2, x11, x8, lt
00000000000a83e0	add	x0, sp, #0x18
00000000000a83e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a83e8	ldrsb	w8, [sp, #0x17]
00000000000a83ec	tbz	w8, #0x1f, 0xa83f8
00000000000a83f0	ldr	x0, [sp]
00000000000a83f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a83f8	mov	x21, sp
00000000000a83fc	mov	x8, sp
00000000000a8400	mov	x0, x20
00000000000a8404	mov	w1, #0x1
00000000000a8408	bl	__ZNK10MDLRxnFile3strEb
00000000000a840c	ldrb	w8, [sp, #0x17]
00000000000a8410	sxtb	w9, w8
00000000000a8414	ldp	x10, x11, [sp]
00000000000a8418	cmp	w9, #0x0
00000000000a841c	csel	x1, x10, x21, lt
00000000000a8420	csel	x2, x11, x8, lt
00000000000a8424	add	x0, sp, #0x18
00000000000a8428	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a842c	ldrsb	w8, [sp, #0x17]
00000000000a8430	tbz	w8, #0x1f, 0xa843c
00000000000a8434	ldr	x0, [sp]
00000000000a8438	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a843c	add	x21, sp, #0x18
00000000000a8440	add	x20, x21, #0x8
00000000000a8444	mov	x8, x19
00000000000a8448	mov	x0, x20
00000000000a844c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000a8450	adrp	x19, 2352 ; 0x9d8000
00000000000a8454	add	x19, x19, #0x6c8
00000000000a8458	ldr	x8, [x19]
00000000000a845c	str	x8, [sp, #0x18]
00000000000a8460	ldr	x9, [x19, #0x18]
00000000000a8464	ldur	x8, [x8, #-0x18]
00000000000a8468	str	x9, [x21, x8]
00000000000a846c	adrp	x8, 2352 ; 0x9d8000
00000000000a8470	add	x8, x8, #0x750
00000000000a8474	add	x8, x8, #0x10
00000000000a8478	str	x8, [sp, #0x20]
00000000000a847c	ldrsb	w8, [sp, #0x77]
00000000000a8480	tbz	w8, #0x1f, 0xa848c
00000000000a8484	ldr	x0, [sp, #0x60]
00000000000a8488	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a848c	mov	x0, x20
00000000000a8490	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a8494	add	x1, x19, #0x8
00000000000a8498	add	x19, sp, #0x18
00000000000a849c	add	x0, sp, #0x18
00000000000a84a0	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000a84a4	add	x0, x19, #0x70
00000000000a84a8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a84ac	ldp	x29, x30, [sp, #0x140]
00000000000a84b0	ldp	x20, x19, [sp, #0x130]
00000000000a84b4	ldp	x22, x21, [sp, #0x120]
00000000000a84b8	add	sp, sp, #0x150
00000000000a84bc	ret
00000000000a84c0	b	0xa84e4
00000000000a84c4	b	0xa84cc
00000000000a84c8	b	0xa84e4
00000000000a84cc	mov	x19, x0
00000000000a84d0	ldrsb	w8, [sp, #0x17]
00000000000a84d4	tbz	w8, #0x1f, 0xa84e8
00000000000a84d8	ldr	x0, [sp]
00000000000a84dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a84e0	b	0xa84e8
00000000000a84e4	mov	x19, x0
00000000000a84e8	add	x0, sp, #0x18
00000000000a84ec	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a84f0	mov	x0, x19
00000000000a84f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRxnFile::~MDLRxnFile()`

- **符号原名**：`__ZN10MDLRxnFileD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000035473c	sub	sp, sp, #0x30
0000000000354740	stp	x20, x19, [sp, #0x10]
0000000000354744	stp	x29, x30, [sp, #0x20]
0000000000354748	add	x29, sp, #0x20
000000000035474c	mov	x19, x0
0000000000354750	add	x8, x0, #0x110
0000000000354754	str	x8, [sp, #0x8]
0000000000354758	add	x0, sp, #0x8
000000000035475c	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000354760	add	x8, x19, #0xd0
0000000000354764	str	x8, [sp, #0x8]
0000000000354768	add	x0, sp, #0x8
000000000035476c	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000354770	add	x0, x19, #0xb8
0000000000354774	ldr	x1, [x19, #0xc0]
0000000000354778	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000035477c	add	x8, x19, #0xa0
0000000000354780	str	x8, [sp, #0x8]
0000000000354784	add	x0, sp, #0x8
0000000000354788	bl	__ZNSt3__16vectorI16MDLConnTabRGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000035478c	add	x8, x19, #0x88
0000000000354790	str	x8, [sp, #0x8]
0000000000354794	add	x0, sp, #0x8
0000000000354798	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000035479c	add	x8, x19, #0x70
00000000003547a0	str	x8, [sp, #0x8]
00000000003547a4	add	x0, sp, #0x8
00000000003547a8	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003547ac	add	x8, x19, #0x58
00000000003547b0	str	x8, [sp, #0x8]
00000000003547b4	add	x0, sp, #0x8
00000000003547b8	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003547bc	ldrsb	w8, [x19, #0x47]
00000000003547c0	tbz	w8, #0x1f, 0x3547cc
00000000003547c4	ldr	x0, [x19, #0x30]
00000000003547c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003547cc	ldrsb	w8, [x19, #0x2f]
00000000003547d0	tbz	w8, #0x1f, 0x3547dc
00000000003547d4	ldr	x0, [x19, #0x18]
00000000003547d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003547dc	ldrsb	w8, [x19, #0x17]
00000000003547e0	tbz	w8, #0x1f, 0x3547ec
00000000003547e4	ldr	x0, [x19]
00000000003547e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003547ec	mov	x0, x19
00000000003547f0	ldp	x29, x30, [sp, #0x20]
00000000003547f4	ldp	x20, x19, [sp, #0x10]
00000000003547f8	add	sp, sp, #0x30
00000000003547fc	ret
```

### `MDLRxnFile::~MDLRxnFile()`

- **符号原名**：`__ZN10MDLRxnFileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
0000000000002590	sub	sp, sp, #0x30
0000000000002594	stp	x20, x19, [sp, #0x10]
0000000000002598	stp	x29, x30, [sp, #0x20]
000000000000259c	add	x29, sp, #0x20
00000000000025a0	mov	x19, x0
00000000000025a4	add	x8, x0, #0x110
00000000000025a8	str	x8, [sp, #0x8]
00000000000025ac	add	x0, sp, #0x8
00000000000025b0	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
00000000000025b4	add	x8, x19, #0xd0
00000000000025b8	str	x8, [sp, #0x8]
00000000000025bc	add	x0, sp, #0x8
00000000000025c0	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000025c4	add	x0, x19, #0xb8
00000000000025c8	ldr	x1, [x19, #0xc0]
00000000000025cc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000025d0	add	x8, x19, #0xa0
00000000000025d4	str	x8, [sp, #0x8]
00000000000025d8	add	x0, sp, #0x8
00000000000025dc	bl	__ZNSt3__16vectorI16MDLConnTabRGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000025e0	add	x8, x19, #0x88
00000000000025e4	str	x8, [sp, #0x8]
00000000000025e8	add	x0, sp, #0x8
00000000000025ec	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000025f0	add	x8, x19, #0x70
00000000000025f4	str	x8, [sp, #0x8]
00000000000025f8	add	x0, sp, #0x8
00000000000025fc	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000002600	add	x8, x19, #0x58
0000000000002604	str	x8, [sp, #0x8]
0000000000002608	add	x0, sp, #0x8
000000000000260c	bl	__ZNSt3__16vectorI10MDLMolFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000002610	ldrsb	w8, [x19, #0x47]
0000000000002614	tbz	w8, #0x1f, 0x2620
0000000000002618	ldr	x0, [x19, #0x30]
000000000000261c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000002620	ldrsb	w8, [x19, #0x2f]
0000000000002624	tbz	w8, #0x1f, 0x2630
0000000000002628	ldr	x0, [x19, #0x18]
000000000000262c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000002630	ldrsb	w8, [x19, #0x17]
0000000000002634	tbz	w8, #0x1f, 0x2640
0000000000002638	ldr	x0, [x19]
000000000000263c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000002640	mov	x0, x19
0000000000002644	ldp	x29, x30, [sp, #0x20]
0000000000002648	ldp	x20, x19, [sp, #0x10]
000000000000264c	add	sp, sp, #0x30
0000000000002650	ret
```

### `MDLRxnFile::UpdateMetadataHeader(std::__1::vector<MDLMolFile, std::__1::allocator<MDLMolFile>>&)`

- **符号原名**：`__ZN10MDLRxnFile20UpdateMetadataHeaderERNSt3__16vectorI10MDLMolFileNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000000a8c20	sub	sp, sp, #0x50
00000000000a8c24	stp	x22, x21, [sp, #0x20]
00000000000a8c28	stp	x20, x19, [sp, #0x30]
00000000000a8c2c	stp	x29, x30, [sp, #0x40]
00000000000a8c30	add	x29, sp, #0x40
00000000000a8c34	ldp	x20, x21, [x1]
00000000000a8c38	cmp	x20, x21
00000000000a8c3c	b.eq	0xa8cb0
00000000000a8c40	mov	x19, x0
00000000000a8c44	add	x22, x0, #0x30
00000000000a8c48	ldrb	w1, [x19, #0x130]
00000000000a8c4c	mov	x0, x20
00000000000a8c50	bl	__ZN10MDLMolFile26SetWillWriteMetadataHeaderEb
00000000000a8c54	ldrsb	w8, [x19, #0x47]
00000000000a8c58	tbnz	w8, #0x1f, 0xa8c70
00000000000a8c5c	ldr	q0, [x22]
00000000000a8c60	str	q0, [sp]
00000000000a8c64	ldr	x8, [x22, #0x10]
00000000000a8c68	str	x8, [sp, #0x10]
00000000000a8c6c	b	0xa8c7c
00000000000a8c70	ldp	x1, x2, [x19, #0x30]
00000000000a8c74	mov	x0, sp
00000000000a8c78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a8c7c	mov	x1, sp
00000000000a8c80	mov	x0, x20
00000000000a8c84	bl	__ZN10MDLMolFile14SetProgramNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000a8c88	ldrsb	w8, [sp, #0x17]
00000000000a8c8c	tbz	w8, #0x1f, 0xa8c98
00000000000a8c90	ldr	x0, [sp]
00000000000a8c94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a8c98	ldrb	w1, [x19, #0xf8]
00000000000a8c9c	mov	x0, x20
00000000000a8ca0	bl	__ZN10MDLMolFile7SetIs3DEb
00000000000a8ca4	add	x20, x20, #0x2c0
00000000000a8ca8	cmp	x20, x21
00000000000a8cac	b.ne	0xa8c48
00000000000a8cb0	ldp	x29, x30, [sp, #0x40]
00000000000a8cb4	ldp	x20, x19, [sp, #0x30]
00000000000a8cb8	ldp	x22, x21, [sp, #0x20]
00000000000a8cbc	add	sp, sp, #0x50
00000000000a8cc0	ret
00000000000a8cc4	mov	x19, x0
00000000000a8cc8	ldrsb	w8, [sp, #0x17]
00000000000a8ccc	tbz	w8, #0x1f, 0xa8cd8
00000000000a8cd0	ldr	x0, [sp]
00000000000a8cd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a8cd8	mov	x0, x19
00000000000a8cdc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRxnFile::ProcessStep(CDXReactionStep const&)`

- **符号原名**：`__ZN10MDLRxnFile11ProcessStepERK15CDXReactionStep`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000000a6a5c	stp	x22, x21, [sp, #-0x30]!
00000000000a6a60	stp	x20, x19, [sp, #0x10]
00000000000a6a64	stp	x29, x30, [sp, #0x20]
00000000000a6a68	add	x29, sp, #0x20
00000000000a6a6c	mov	x19, x1
00000000000a6a70	mov	x20, x0
00000000000a6a74	add	x0, x1, #0x30
00000000000a6a78	ldr	x1, [x20, #0x110]
00000000000a6a7c	bl	__ZN12_GLOBAL__N_17AddDataERKNSt3__16vectorIiNS0_9allocatorIiEEEERS4_
00000000000a6a80	add	x0, x19, #0x48
00000000000a6a84	ldr	x8, [x20, #0x110]
00000000000a6a88	add	x1, x8, #0x18
00000000000a6a8c	bl	__ZN12_GLOBAL__N_17AddDataERKNSt3__16vectorIiNS0_9allocatorIiEEEERS4_
00000000000a6a90	add	x21, x19, #0x90
00000000000a6a94	mov	x0, x20
00000000000a6a98	bl	__ZNK10MDLRxnFile31ConsiderArrowFragmentsAsReagentEv
00000000000a6a9c	ldr	x8, [x20, #0x110]
00000000000a6aa0	cmp	w0, #0x0
00000000000a6aa4	mov	w22, #0x30
00000000000a6aa8	csel	x9, x22, xzr, ne
00000000000a6aac	add	x1, x8, x9
00000000000a6ab0	mov	x0, x21
00000000000a6ab4	bl	__ZN12_GLOBAL__N_17AddDataERKNSt3__16vectorIiNS0_9allocatorIiEEEERS4_
00000000000a6ab8	add	x19, x19, #0xa8
00000000000a6abc	mov	x0, x20
00000000000a6ac0	bl	__ZNK10MDLRxnFile31ConsiderArrowFragmentsAsReagentEv
00000000000a6ac4	ldr	x8, [x20, #0x110]
00000000000a6ac8	cmp	w0, #0x0
00000000000a6acc	csel	x9, x22, xzr, ne
00000000000a6ad0	add	x1, x8, x9
00000000000a6ad4	mov	x0, x19
00000000000a6ad8	ldp	x29, x30, [sp, #0x20]
00000000000a6adc	ldp	x20, x19, [sp, #0x10]
00000000000a6ae0	ldp	x22, x21, [sp], #0x30
00000000000a6ae4	b	__ZN12_GLOBAL__N_17AddDataERKNSt3__16vectorIiNS0_9allocatorIiEEEERS4_
```

### `MDLRxnFile::MDLRxnFile()`

- **符号原名**：`__ZN10MDLRxnFileC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000005303ac	mov	x8, x0
00000000005303b0	str	xzr, [x8, #0xc0]!
00000000005303b4	movi.2d	v0, #0000000000000000
00000000005303b8	stp	q0, q0, [x0]
00000000005303bc	stp	q0, q0, [x0, #0x20]
00000000005303c0	str	xzr, [x0, #0x40]
00000000005303c4	stur	q0, [x0, #0x58]
00000000005303c8	stur	q0, [x0, #0x68]
00000000005303cc	stur	q0, [x0, #0x78]
00000000005303d0	stur	q0, [x0, #0x88]
00000000005303d4	stur	q0, [x0, #0x98]
00000000005303d8	stur	q0, [x0, #0xa8]
00000000005303dc	str	x8, [x0, #0xb8]
00000000005303e0	stp	xzr, xzr, [x0, #0xc8]
00000000005303e4	stp	xzr, xzr, [x0, #0xd8]
00000000005303e8	str	xzr, [x0, #0xf0]
00000000005303ec	mov	w8, #0x100
00000000005303f0	strh	w8, [x0, #0xf8]
00000000005303f4	adrp	x8, 1064 ; 0x958000
00000000005303f8	ldr	d0, [x8, #0xa48]
00000000005303fc	stp	xzr, xzr, [x0, #0x118]
0000000000530400	str	xzr, [x0, #0x110]
0000000000530404	mov	w8, #0x1
0000000000530408	strb	w8, [x0, #0x128]
000000000053040c	str	wzr, [x0, #0x12c]
0000000000530410	strb	w8, [x0, #0x130]
0000000000530414	str	xzr, [x0, #0x48]
0000000000530418	str	wzr, [x0, #0x50]
000000000053041c	str	wzr, [x0, #0xe8]
0000000000530420	adrp	x8, 1207 ; 0x9e7000
0000000000530424	add	x8, x8, #0x338
0000000000530428	ldr	d1, [x8]
000000000053042c	stp	d1, d0, [x0, #0x100]
0000000000530430	ret
```

### `MDLRxnFile::MDLRxnFile()`

- **符号原名**：`__ZN10MDLRxnFileC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
0000000000530434	mov	x8, x0
0000000000530438	str	xzr, [x8, #0xc0]!
000000000053043c	movi.2d	v0, #0000000000000000
0000000000530440	stp	q0, q0, [x0]
0000000000530444	stp	q0, q0, [x0, #0x20]
0000000000530448	str	xzr, [x0, #0x40]
000000000053044c	stur	q0, [x0, #0x58]
0000000000530450	stur	q0, [x0, #0x68]
0000000000530454	stur	q0, [x0, #0x78]
0000000000530458	stur	q0, [x0, #0x88]
000000000053045c	stur	q0, [x0, #0x98]
0000000000530460	stur	q0, [x0, #0xa8]
0000000000530464	str	x8, [x0, #0xb8]
0000000000530468	stp	xzr, xzr, [x0, #0xc8]
000000000053046c	stp	xzr, xzr, [x0, #0xd8]
0000000000530470	str	xzr, [x0, #0xf0]
0000000000530474	mov	w8, #0x100
0000000000530478	strh	w8, [x0, #0xf8]
000000000053047c	adrp	x8, 1064 ; 0x958000
0000000000530480	ldr	d0, [x8, #0xa48]
0000000000530484	stp	xzr, xzr, [x0, #0x118]
0000000000530488	str	xzr, [x0, #0x110]
000000000053048c	mov	w8, #0x1
0000000000530490	strb	w8, [x0, #0x128]
0000000000530494	str	wzr, [x0, #0x12c]
0000000000530498	strb	w8, [x0, #0x130]
000000000053049c	str	xzr, [x0, #0x48]
00000000005304a0	str	wzr, [x0, #0x50]
00000000005304a4	str	wzr, [x0, #0xe8]
00000000005304a8	adrp	x8, 1207 ; 0x9e7000
00000000005304ac	add	x8, x8, #0x338
00000000005304b0	ldr	d1, [x8]
00000000005304b4	stp	d1, d0, [x0, #0x100]
00000000005304b8	ret
```

### `MDLRxnFile::GetComponent(MDLRxnFile::ComponentIndex) const`

- **符号原名**：`__ZNK10MDLRxnFile12GetComponentENS_14ComponentIndexE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000000a58b0	stp	x20, x19, [sp, #-0x20]!
00000000000a58b4	stp	x29, x30, [sp, #0x10]
00000000000a58b8	add	x29, sp, #0x10
00000000000a58bc	cmp	w1, #0x2
00000000000a58c0	b.eq	0xa58d8
00000000000a58c4	cmp	w1, #0x1
00000000000a58c8	b.eq	0xa58e0
00000000000a58cc	cbnz	w1, 0xa58f0
00000000000a58d0	add	x0, x0, #0x58
00000000000a58d4	b	0xa58e4
00000000000a58d8	add	x0, x0, #0x88
00000000000a58dc	b	0xa58e4
00000000000a58e0	add	x0, x0, #0x70
00000000000a58e4	ldp	x29, x30, [sp, #0x10]
00000000000a58e8	ldp	x20, x19, [sp], #0x20
00000000000a58ec	ret
00000000000a58f0	mov	w0, #0x10
00000000000a58f4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000a58f8	mov	x19, x0
00000000000a58fc	adrp	x1, 2163 ; 0x918000
00000000000a5900	add	x1, x1, #0x580 ; literal pool for: "invalid component index"
00000000000a5904	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000000a5908	adrp	x1, 2303 ; 0x9a4000
00000000000a590c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000000a5910	adrp	x2, 2303 ; 0x9a4000
00000000000a5914	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000a5918	mov	x0, x19
00000000000a591c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000a5920	mov	x20, x0
00000000000a5924	mov	x0, x19
00000000000a5928	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000a592c	mov	x0, x20
00000000000a5930	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRxnFile::GetComponent(MDLRxnFile::ComponentIndex)`

- **符号原名**：`__ZN10MDLRxnFile12GetComponentENS_14ComponentIndexE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000000a5934	stp	x20, x19, [sp, #-0x20]!
00000000000a5938	stp	x29, x30, [sp, #0x10]
00000000000a593c	add	x29, sp, #0x10
00000000000a5940	cmp	w1, #0x2
00000000000a5944	b.eq	0xa595c
00000000000a5948	cmp	w1, #0x1
00000000000a594c	b.eq	0xa5964
00000000000a5950	cbnz	w1, 0xa5974
00000000000a5954	add	x0, x0, #0x58
00000000000a5958	b	0xa5968
00000000000a595c	add	x0, x0, #0x88
00000000000a5960	b	0xa5968
00000000000a5964	add	x0, x0, #0x70
00000000000a5968	ldp	x29, x30, [sp, #0x10]
00000000000a596c	ldp	x20, x19, [sp], #0x20
00000000000a5970	ret
00000000000a5974	mov	w0, #0x10
00000000000a5978	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000a597c	mov	x19, x0
00000000000a5980	adrp	x1, 2163 ; 0x918000
00000000000a5984	add	x1, x1, #0x580 ; literal pool for: "invalid component index"
00000000000a5988	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000000a598c	adrp	x1, 2303 ; 0x9a4000
00000000000a5990	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000000a5994	adrp	x2, 2303 ; 0x9a4000
00000000000a5998	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000a599c	mov	x0, x19
00000000000a59a0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000a59a4	mov	x20, x0
00000000000a59a8	mov	x0, x19
00000000000a59ac	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000a59b0	mov	x0, x20
00000000000a59b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRxnFile::ShouldWriteEmptySection(MDLRxnFile::ComponentIndex) const`

- **符号原名**：`__ZNK10MDLRxnFile23ShouldWriteEmptySectionENS_14ComponentIndexE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000000a5190	stp	x20, x19, [sp, #-0x20]!
00000000000a5194	stp	x29, x30, [sp, #0x10]
00000000000a5198	add	x29, sp, #0x10
00000000000a519c	mov	x20, x1
00000000000a51a0	mov	x19, x0
00000000000a51a4	bl	__ZNK10MDLRxnFile31ConsiderArrowFragmentsAsReagentEv
00000000000a51a8	cbz	w0, 0xa51ec
00000000000a51ac	ldr	w8, [x19, #0xe8]
00000000000a51b0	cmp	w8, #0x2
00000000000a51b4	b.ne	0xa51d8
00000000000a51b8	cmp	w20, #0x1
00000000000a51bc	b.eq	0xa51e0
00000000000a51c0	cbnz	w20, 0xa51d8
00000000000a51c4	ldr	w8, [x19, #0x4c]
00000000000a51c8	cmp	w8, #0x0
00000000000a51cc	b.le	0xa51e0
00000000000a51d0	mov	w0, #0x1
00000000000a51d4	b	0xa51ec
00000000000a51d8	mov	w0, #0x0
00000000000a51dc	b	0xa51ec
00000000000a51e0	ldr	w8, [x19, #0x50]
00000000000a51e4	cmp	w8, #0x0
00000000000a51e8	cset	w0, gt
00000000000a51ec	ldp	x29, x30, [sp, #0x10]
00000000000a51f0	ldp	x20, x19, [sp], #0x20
00000000000a51f4	ret
```

### `MDLRxnFile::NthReactant(int)`

- **符号原名**：`__ZN10MDLRxnFile11NthReactantEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000a8988	tbnz	w1, #0x1f, 0xa89c0
00000000000a898c	ldp	x9, x8, [x0, #0x58]
00000000000a8990	sub	x8, x8, x9
00000000000a8994	asr	x8, x8, #6
00000000000a8998	mov	x10, #0x8ba3
00000000000a899c	movk	x10, #0xba2e, lsl #16
00000000000a89a0	movk	x10, #0xa2e8, lsl #32
00000000000a89a4	movk	x10, #0x2e8b, lsl #48
00000000000a89a8	mul	x8, x8, x10
00000000000a89ac	mov	w10, #0x2c0
00000000000a89b0	umaddl	x9, w1, w10, x9
00000000000a89b4	cmp	x8, w1, uxtw
00000000000a89b8	csel	x0, x9, xzr, hi
00000000000a89bc	ret
00000000000a89c0	mov	x0, #0x0
00000000000a89c4	ret
```

### `MDLRxnFile::NthProduct(int)`

- **符号原名**：`__ZN10MDLRxnFile10NthProductEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000a89c8	tbnz	w1, #0x1f, 0xa8a00
00000000000a89cc	ldp	x9, x8, [x0, #0x70]
00000000000a89d0	sub	x8, x8, x9
00000000000a89d4	asr	x8, x8, #6
00000000000a89d8	mov	x10, #0x8ba3
00000000000a89dc	movk	x10, #0xba2e, lsl #16
00000000000a89e0	movk	x10, #0xa2e8, lsl #32
00000000000a89e4	movk	x10, #0x2e8b, lsl #48
00000000000a89e8	mul	x8, x8, x10
00000000000a89ec	mov	w10, #0x2c0
00000000000a89f0	umaddl	x9, w1, w10, x9
00000000000a89f4	cmp	x8, w1, uxtw
00000000000a89f8	csel	x0, x9, xzr, hi
00000000000a89fc	ret
00000000000a8a00	mov	x0, #0x0
00000000000a8a04	ret
```

### `MDLRxnFile::NthReagent(int)`

- **符号原名**：`__ZN10MDLRxnFile10NthReagentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000a8a08	tbnz	w1, #0x1f, 0xa8a40
00000000000a8a0c	ldp	x9, x8, [x0, #0x88]
00000000000a8a10	sub	x8, x8, x9
00000000000a8a14	asr	x8, x8, #6
00000000000a8a18	mov	x10, #0x8ba3
00000000000a8a1c	movk	x10, #0xba2e, lsl #16
00000000000a8a20	movk	x10, #0xa2e8, lsl #32
00000000000a8a24	movk	x10, #0x2e8b, lsl #48
00000000000a8a28	mul	x8, x8, x10
00000000000a8a2c	mov	w10, #0x2c0
00000000000a8a30	umaddl	x9, w1, w10, x9
00000000000a8a34	cmp	x8, w1, uxtw
00000000000a8a38	csel	x0, x9, xzr, hi
00000000000a8a3c	ret
00000000000a8a40	mov	x0, #0x0
00000000000a8a44	ret
```

### `MDLRxnFile::ProcessReagents(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN10MDLRxnFile15ProcessReagentsERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000000a6ae8	stp	x20, x19, [sp, #-0x20]!
00000000000a6aec	stp	x29, x30, [sp, #0x10]
00000000000a6af0	add	x29, sp, #0x10
00000000000a6af4	mov	x19, x1
00000000000a6af8	mov	x20, x0
00000000000a6afc	bl	__ZNK10MDLRxnFile31ConsiderArrowFragmentsAsReagentEv
00000000000a6b00	ldr	x8, [x20, #0x110]
00000000000a6b04	cmp	w0, #0x0
00000000000a6b08	mov	w9, #0x30
00000000000a6b0c	csel	x9, x9, xzr, ne
00000000000a6b10	add	x1, x8, x9
00000000000a6b14	mov	x0, x19
00000000000a6b18	ldp	x29, x30, [sp, #0x10]
00000000000a6b1c	ldp	x20, x19, [sp], #0x20
00000000000a6b20	b	__ZN12_GLOBAL__N_17AddDataERKNSt3__16vectorIiNS0_9allocatorIiEEEERS4_
```

### `MDLRxnFile::UpdateMetadataHeaderForComponents()`

- **符号原名**：`__ZN10MDLRxnFile33UpdateMetadataHeaderForComponentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000000a6c88	stp	x20, x19, [sp, #-0x20]!
00000000000a6c8c	stp	x29, x30, [sp, #0x10]
00000000000a6c90	add	x29, sp, #0x10
00000000000a6c94	mov	x19, x0
00000000000a6c98	add	x1, x0, #0x58
00000000000a6c9c	bl	__ZN10MDLRxnFile20UpdateMetadataHeaderERNSt3__16vectorI10MDLMolFileNS0_9allocatorIS2_EEEE
00000000000a6ca0	add	x1, x19, #0x70
00000000000a6ca4	mov	x0, x19
00000000000a6ca8	bl	__ZN10MDLRxnFile20UpdateMetadataHeaderERNSt3__16vectorI10MDLMolFileNS0_9allocatorIS2_EEEE
00000000000a6cac	add	x1, x19, #0x88
00000000000a6cb0	mov	x0, x19
00000000000a6cb4	ldp	x29, x30, [sp, #0x10]
00000000000a6cb8	ldp	x20, x19, [sp], #0x20
00000000000a6cbc	b	__ZN10MDLRxnFile20UpdateMetadataHeaderERNSt3__16vectorI10MDLMolFileNS0_9allocatorIS2_EEEE
```

### `MDLRxnFile::IsEmpty() const`

- **符号原名**：`__ZNK10MDLRxnFile7IsEmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000000a5210	ldr	x8, [x0, #0x110]
00000000000a5214	ldp	x9, x10, [x8]
00000000000a5218	cmp	x9, x10
00000000000a521c	b.ne	0xa522c
00000000000a5220	ldp	x9, x10, [x8, #0x18]
00000000000a5224	cmp	x9, x10
00000000000a5228	b.eq	0xa5234
00000000000a522c	mov	w0, #0x0
00000000000a5230	ret
00000000000a5234	ldp	x9, x8, [x8, #0x30]
00000000000a5238	cmp	x9, x8
00000000000a523c	cset	w0, eq
00000000000a5240	ret
```

### `MDLRxnFile::GetProgramName() const`

- **符号原名**：`__ZNK10MDLRxnFile14GetProgramNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000000a6b2c	ldrsb	w9, [x0, #0x47]
00000000000a6b30	tbnz	w9, #0x1f, 0xa6b4c
00000000000a6b34	add	x9, x0, #0x30
00000000000a6b38	ldr	q0, [x9]
00000000000a6b3c	str	q0, [x8]
00000000000a6b40	ldr	x9, [x9, #0x10]
00000000000a6b44	str	x9, [x8, #0x10]
00000000000a6b48	ret
00000000000a6b4c	ldp	x1, x2, [x0, #0x30]
00000000000a6b50	mov	x0, x8
00000000000a6b54	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MDLRxnFile::SetProgramName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10MDLRxnFile14SetProgramNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000000a8be0	stp	x20, x19, [sp, #-0x20]!
00000000000a8be4	stp	x29, x30, [sp, #0x10]
00000000000a8be8	add	x29, sp, #0x10
00000000000a8bec	mov	x19, x0
00000000000a8bf0	add	x0, x0, #0x30
00000000000a8bf4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000a8bf8	mov	x0, x19
00000000000a8bfc	ldp	x29, x30, [sp, #0x10]
00000000000a8c00	ldp	x20, x19, [sp], #0x20
00000000000a8c04	b	__ZN10MDLRxnFile33UpdateMetadataHeaderForComponentsEv
```


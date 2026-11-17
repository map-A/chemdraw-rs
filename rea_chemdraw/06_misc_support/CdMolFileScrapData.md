# 类反汇编规范：`CdMolFileScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdMolFileScrapData::CopyFromDocument(CdSelection const&)` | 24 | Medium |
| `CdMolFileScrapData::FillData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, CdSelection const&)` | 108 | Complex |
| `CdMolFileScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 43 | Complex |
| `CdMolFileScrapData::ConvertToCountPrefix(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 106 | Complex |
| `CdMolFileScrapData::PasteInDocument(Page*, PastePreference) const` | 26 | Medium |
| `CdMolFileScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const` | 78 | Complex |
| `CdMolFileScrapData::~CdMolFileScrapData()` | 1 | Trivial/Inline |
| `CdMolFileScrapData::~CdMolFileScrapData()` | 5 | Medium |
| `CdMolFileScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdMolFileScrapData::FillData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, CdSelection const&)`

- **符号原名**：`__ZN18CdMolFileScrapData8FillDataEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000003462d8	sub	sp, sp, #0x180
00000000003462dc	stp	x24, x23, [sp, #0x140]
00000000003462e0	stp	x22, x21, [sp, #0x150]
00000000003462e4	stp	x20, x19, [sp, #0x160]
00000000003462e8	stp	x29, x30, [sp, #0x170]
00000000003462ec	add	x29, sp, #0x170
00000000003462f0	mov	x20, x1
00000000003462f4	mov	x19, x0
00000000003462f8	add	x0, sp, #0x38
00000000003462fc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000346300	mov	x0, sp
0000000000346304	bl	__ZN12FileExporter13ExportOptionsC1Ev
0000000000346308	add	x2, sp, #0x38
000000000034630c	mov	x4, sp
0000000000346310	mov	w0, #0x584e
0000000000346314	movk	w0, #0x6d52, lsl #16
0000000000346318	mov	x1, x20
000000000034631c	mov	w3, #0x0
0000000000346320	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
0000000000346324	mov	x21, x0
0000000000346328	ldrsb	w8, [sp, #0x17]
000000000034632c	tbnz	w8, #0x1f, 0x346370
0000000000346330	cbz	w21, 0x34637c
0000000000346334	mov	x0, sp
0000000000346338	bl	__ZN12FileExporter13ExportOptionsC1Ev
000000000034633c	add	x2, sp, #0x38
0000000000346340	mov	x4, sp
0000000000346344	mov	w0, #0x4f4c
0000000000346348	movk	w0, #0x6d4d, lsl #16
000000000034634c	mov	x1, x20
0000000000346350	mov	w3, #0x0
0000000000346354	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
0000000000346358	mov	x20, x0
000000000034635c	ldrsb	w8, [sp, #0x17]
0000000000346360	tbz	w8, #0x1f, 0x346380
0000000000346364	ldr	x0, [sp]
0000000000346368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034636c	b	0x346380
0000000000346370	ldr	x0, [sp]
0000000000346374	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000346378	cbnz	w21, 0x346334
000000000034637c	mov	w20, #0x0
0000000000346380	add	x8, sp, #0x38
0000000000346384	add	x21, x8, #0x8
0000000000346388	mov	x8, sp
000000000034638c	mov	x0, x21
0000000000346390	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000346394	ldrsb	w8, [x19, #0x17]
0000000000346398	tbz	w8, #0x1f, 0x3463a4
000000000034639c	ldr	x0, [x19]
00000000003463a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003463a4	ldr	q0, [sp]
00000000003463a8	str	q0, [x19]
00000000003463ac	ldr	x8, [sp, #0x10]
00000000003463b0	str	x8, [x19, #0x10]
00000000003463b4	adrp	x22, 820 ; 0x67a000
00000000003463b8	ldr	x22, [x22, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003463bc	ldr	x8, [x22]
00000000003463c0	str	x8, [sp, #0x38]
00000000003463c4	ldr	x9, [x22, #0x18]
00000000003463c8	ldur	x8, [x8, #-0x18]
00000000003463cc	add	x23, sp, #0x38
00000000003463d0	str	x9, [x23, x8]
00000000003463d4	adrp	x8, 820 ; 0x67a000
00000000003463d8	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003463dc	add	x8, x8, #0x10
00000000003463e0	str	x8, [sp, #0x40]
00000000003463e4	ldrsb	w8, [sp, #0x97]
00000000003463e8	tbz	w8, #0x1f, 0x3463f4
00000000003463ec	ldr	x0, [sp, #0x80]
00000000003463f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003463f4	mov	x0, x21
00000000003463f8	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003463fc	add	x1, x22, #0x8
0000000000346400	add	x0, sp, #0x38
0000000000346404	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000346408	add	x0, x23, #0x70
000000000034640c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000346410	ldrsb	w8, [x19, #0x17]
0000000000346414	tbnz	w8, #0x1f, 0x346444
0000000000346418	and	x8, x8, #0xff
000000000034641c	cbz	x8, 0x346428
0000000000346420	mov	x0, x19
0000000000346424	bl	__ZN18CdMolFileScrapData20ConvertToCountPrefixEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000346428	mov	x0, x20
000000000034642c	ldp	x29, x30, [sp, #0x170]
0000000000346430	ldp	x20, x19, [sp, #0x160]
0000000000346434	ldp	x22, x21, [sp, #0x150]
0000000000346438	ldp	x24, x23, [sp, #0x140]
000000000034643c	add	sp, sp, #0x180
0000000000346440	ret
0000000000346444	ldr	x8, [x19, #0x8]
0000000000346448	cbnz	x8, 0x346420
000000000034644c	b	0x346428
0000000000346450	b	0x34645c
0000000000346454	b	0x346474
0000000000346458	b	0x346474
000000000034645c	mov	x19, x0
0000000000346460	ldrsb	w8, [sp, #0x17]
0000000000346464	tbz	w8, #0x1f, 0x346478
0000000000346468	ldr	x0, [sp]
000000000034646c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000346470	b	0x346478
0000000000346474	mov	x19, x0
0000000000346478	add	x0, sp, #0x38
000000000034647c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000346480	mov	x0, x19
0000000000346484	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdMolFileScrapData::ConvertToCountPrefix(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN18CdMolFileScrapData20ConvertToCountPrefixEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
0000000000346534	sub	sp, sp, #0x80
0000000000346538	stp	x28, x27, [sp, #0x20]
000000000034653c	stp	x26, x25, [sp, #0x30]
0000000000346540	stp	x24, x23, [sp, #0x40]
0000000000346544	stp	x22, x21, [sp, #0x50]
0000000000346548	stp	x20, x19, [sp, #0x60]
000000000034654c	stp	x29, x30, [sp, #0x70]
0000000000346550	add	x29, sp, #0x70
0000000000346554	mov	x21, x0
0000000000346558	ldrsb	w8, [x0, #0x17]
000000000034655c	and	x22, x8, #0xff
0000000000346560	tbnz	w8, #0x1f, 0x34658c
0000000000346564	mov	x19, x22
0000000000346568	cbz	x19, 0x346594
000000000034656c	mov	x0, x19
0000000000346570	bl	0x5759b0 ; symbol stub for: __Znam
0000000000346574	mov	x20, x0
0000000000346578	mov	x1, x19
000000000034657c	bl	0x575b84 ; symbol stub for: _bzero
0000000000346580	tbnz	w22, #0x7, 0x34659c
0000000000346584	mov	x1, x21
0000000000346588	b	0x3465a0
000000000034658c	ldr	x19, [x21, #0x8]
0000000000346590	cbnz	x19, 0x34656c
0000000000346594	mov	x20, #0x0
0000000000346598	tbz	w22, #0x7, 0x346584
000000000034659c	ldp	x1, x22, [x21]
00000000003465a0	mov	x0, x20
00000000003465a4	mov	x2, x22
00000000003465a8	bl	0x575e90 ; symbol stub for: _memcpy
00000000003465ac	add	x22, sp, #0x8
00000000003465b0	add	x8, sp, #0x8
00000000003465b4	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000003465b8	ldrb	w8, [sp, #0x1f]
00000000003465bc	sxtb	w9, w8
00000000003465c0	ldr	x10, [sp, #0x8]
00000000003465c4	cmp	w9, #0x0
00000000003465c8	csel	x9, x10, x22, lt
00000000003465cc	ldrsb	w10, [x21, #0x17]
00000000003465d0	tbnz	w10, #0x1f, 0x3465dc
00000000003465d4	and	x25, x10, #0xff
00000000003465d8	b	0x3465e0
00000000003465dc	ldr	x25, [x21, #0x8]
00000000003465e0	cmp	w25, #0x1
00000000003465e4	b.lt	0x346658
00000000003465e8	ldrsb	w22, [x9]
00000000003465ec	sxtb	w9, w8
00000000003465f0	ldr	x10, [sp, #0x10]
00000000003465f4	cmp	w9, #0x0
00000000003465f8	csel	x26, x10, x8, lt
00000000003465fc	mov	w27, #0x20
0000000000346600	mov	x23, x20
0000000000346604	mov	x0, x23
0000000000346608	mov	x1, x22
000000000034660c	bl	0x576298 ; symbol stub for: _strchr
0000000000346610	sub	x28, x0, x23
0000000000346614	add	x0, x23, #0x1
0000000000346618	sxtw	x24, w28
000000000034661c	mov	x1, x23
0000000000346620	mov	x2, x24
0000000000346624	bl	0x575e9c ; symbol stub for: _memmove
0000000000346628	add	x8, x24, #0x1
000000000034662c	strb	w28, [x23]
0000000000346630	cmp	x26, #0x2
0000000000346634	b.lo	0x346648
0000000000346638	add	w9, w28, #0x1
000000000034663c	strb	w9, [x23]
0000000000346640	strb	w27, [x23, x8]
0000000000346644	add	w8, w28, #0x2
0000000000346648	add	x23, x23, w8, sxtw
000000000034664c	sub	w25, w25, w8
0000000000346650	cmp	w25, #0x0
0000000000346654	b.gt	0x346604
0000000000346658	mov	x0, x21
000000000034665c	mov	x1, x20
0000000000346660	mov	x2, x19
0000000000346664	bl	0x5754b8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
0000000000346668	ldrsb	w8, [sp, #0x1f]
000000000034666c	tbz	w8, #0x1f, 0x346678
0000000000346670	ldr	x0, [sp, #0x8]
0000000000346674	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000346678	cbz	x19, 0x346688
000000000034667c	cbz	x20, 0x346688
0000000000346680	mov	x0, x20
0000000000346684	bl	0x575998 ; symbol stub for: __ZdaPv
0000000000346688	ldp	x29, x30, [sp, #0x70]
000000000034668c	ldp	x20, x19, [sp, #0x60]
0000000000346690	ldp	x22, x21, [sp, #0x50]
0000000000346694	ldp	x24, x23, [sp, #0x40]
0000000000346698	ldp	x26, x25, [sp, #0x30]
000000000034669c	ldp	x28, x27, [sp, #0x20]
00000000003466a0	add	sp, sp, #0x80
00000000003466a4	ret
00000000003466a8	mov	x21, x0
00000000003466ac	ldrsb	w8, [sp, #0x1f]
00000000003466b0	tbz	w8, #0x1f, 0x3466c4
00000000003466b4	ldr	x0, [sp, #0x8]
00000000003466b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003466bc	b	0x3466c4
00000000003466c0	mov	x21, x0
00000000003466c4	cbz	x19, 0x3466d4
00000000003466c8	cbz	x20, 0x3466d4
00000000003466cc	mov	x0, x20
00000000003466d0	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003466d4	mov	x0, x21
00000000003466d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdMolFileScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const`

- **符号原名**：`__ZNK18CdMolFileScrapData15PasteDirectFromEP4PagePNSt3__113basic_istreamIcNS2_11char_traitsIcEEEE15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000003467d0	sub	sp, sp, #0x50
00000000003467d4	stp	x22, x21, [sp, #0x20]
00000000003467d8	stp	x20, x19, [sp, #0x30]
00000000003467dc	stp	x29, x30, [sp, #0x40]
00000000003467e0	add	x29, sp, #0x40
00000000003467e4	mov	x22, x2
00000000003467e8	mov	x21, x1
00000000003467ec	ldr	x8, [x2]
00000000003467f0	ldur	x8, [x8, #-0x18]
00000000003467f4	add	x8, x2, x8
00000000003467f8	ldr	x0, [x8, #0x28]
00000000003467fc	ldp	x8, x9, [x0, #0x18]
0000000000346800	cmp	x8, x9
0000000000346804	b.hs	0x346828
0000000000346808	sub	x19, x9, x8
000000000034680c	cbz	x19, 0x34683c
0000000000346810	mov	x0, x19
0000000000346814	bl	0x5759b0 ; symbol stub for: __Znam
0000000000346818	mov	x20, x0
000000000034681c	mov	x1, x19
0000000000346820	bl	0x575b84 ; symbol stub for: _bzero
0000000000346824	b	0x346840
0000000000346828	ldr	x8, [x0]
000000000034682c	ldr	x8, [x8, #0x38]
0000000000346830	blr	x8
0000000000346834	mov	x19, x0
0000000000346838	cbnz	x19, 0x346810
000000000034683c	mov	x20, #0x0
0000000000346840	mov	x0, x22
0000000000346844	mov	x1, x20
0000000000346848	mov	x2, x19
000000000034684c	bl	0x5755b4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
0000000000346850	add	x0, sp, #0x8
0000000000346854	mov	x1, x20
0000000000346858	mov	x2, x19
000000000034685c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000346860	add	x0, sp, #0x8
0000000000346864	bl	__ZL11ConvertDataPNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000346868	add	x1, sp, #0x8
000000000034686c	mov	x0, x21
0000000000346870	mov	w2, #0x4f4c
0000000000346874	movk	w2, #0x6d4d, lsl #16
0000000000346878	mov	w3, #0x0
000000000034687c	mov	w4, #0x0
0000000000346880	mov	x5, #0x0
0000000000346884	mov	w6, #0x0
0000000000346888	bl	__Z9PasteFromP4PageRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14FinderFileTypeb15PastePreferencePSA_b
000000000034688c	mov	x21, x0
0000000000346890	ldrsb	w8, [sp, #0x1f]
0000000000346894	tbz	w8, #0x1f, 0x3468a0
0000000000346898	ldr	x0, [sp, #0x8]
000000000034689c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003468a0	cmp	x19, #0x0
00000000003468a4	ccmp	x20, #0x0, #0x4, ne
00000000003468a8	b.eq	0x3468b4
00000000003468ac	mov	x0, x20
00000000003468b0	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003468b4	mov	x0, x21
00000000003468b8	ldp	x29, x30, [sp, #0x40]
00000000003468bc	ldp	x20, x19, [sp, #0x30]
00000000003468c0	ldp	x22, x21, [sp, #0x20]
00000000003468c4	add	sp, sp, #0x50
00000000003468c8	ret
00000000003468cc	b	0x3468d0
00000000003468d0	mov	x21, x0
00000000003468d4	b	0x3468ec
00000000003468d8	mov	x21, x0
00000000003468dc	ldrsb	w8, [sp, #0x1f]
00000000003468e0	tbz	w8, #0x1f, 0x3468ec
00000000003468e4	ldr	x0, [sp, #0x8]
00000000003468e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003468ec	cmp	x19, #0x0
00000000003468f0	ccmp	x20, #0x0, #0x4, ne
00000000003468f4	b.eq	0x346900
00000000003468f8	mov	x0, x20
00000000003468fc	bl	0x575998 ; symbol stub for: __ZdaPv
0000000000346900	mov	x0, x21
0000000000346904	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdMolFileScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const`

- **符号原名**：`__ZNK18CdMolFileScrapData12CopyDirectToEPNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000346488	sub	sp, sp, #0x40
000000000034648c	stp	x20, x19, [sp, #0x20]
0000000000346490	stp	x29, x30, [sp, #0x30]
0000000000346494	add	x29, sp, #0x30
0000000000346498	mov	x19, x2
000000000034649c	mov	x20, x1
00000000003464a0	mov	w0, #0x8
00000000003464a4	bl	__Z18IsFeatureAvailable7Feature
00000000003464a8	cbz	w0, 0x346500
00000000003464ac	stp	xzr, xzr, [sp, #0x8]
00000000003464b0	str	xzr, [sp, #0x18]
00000000003464b4	add	x0, sp, #0x8
00000000003464b8	mov	x1, x19
00000000003464bc	bl	__ZN18CdMolFileScrapData8FillDataEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK11CdSelection
00000000003464c0	mov	x19, x0
00000000003464c4	cbnz	w0, 0x3464ec
00000000003464c8	ldrb	w8, [sp, #0x1f]
00000000003464cc	sxtb	w9, w8
00000000003464d0	ldp	x10, x11, [sp, #0x8]
00000000003464d4	cmp	w9, #0x0
00000000003464d8	add	x9, sp, #0x8
00000000003464dc	csel	x1, x10, x9, lt
00000000003464e0	csel	x2, x11, x8, lt
00000000003464e4	mov	x0, x20
00000000003464e8	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000003464ec	ldrsb	w8, [sp, #0x1f]
00000000003464f0	tbz	w8, #0x1f, 0x346504
00000000003464f4	ldr	x0, [sp, #0x8]
00000000003464f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003464fc	b	0x346504
0000000000346500	mov	w19, #0x26d
0000000000346504	mov	x0, x19
0000000000346508	ldp	x29, x30, [sp, #0x30]
000000000034650c	ldp	x20, x19, [sp, #0x20]
0000000000346510	add	sp, sp, #0x40
0000000000346514	ret
0000000000346518	mov	x19, x0
000000000034651c	ldrsb	w8, [sp, #0x1f]
0000000000346520	tbz	w8, #0x1f, 0x34652c
0000000000346524	ldr	x0, [sp, #0x8]
0000000000346528	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034652c	mov	x0, x19
0000000000346530	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdMolFileScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK18CdMolFileScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000003466dc	stp	x20, x19, [sp, #-0x20]!
00000000003466e0	stp	x29, x30, [sp, #0x10]
00000000003466e4	add	x29, sp, #0x10
00000000003466e8	mov	x19, x1
00000000003466ec	mov	x20, x0
00000000003466f0	ldr	x8, [x0]
00000000003466f4	ldr	x8, [x8, #0x18]
00000000003466f8	blr	x8
00000000003466fc	cbz	w0, 0x346738
0000000000346700	add	x20, x20, #0x10
0000000000346704	mov	x0, x20
0000000000346708	bl	__ZL11ConvertDataPNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000034670c	mov	x0, x19
0000000000346710	mov	x1, x20
0000000000346714	mov	w2, #0x4f4c
0000000000346718	movk	w2, #0x6d4d, lsl #16
000000000034671c	mov	w3, #0x1
0000000000346720	mov	w4, #0x0
0000000000346724	mov	x5, #0x0
0000000000346728	mov	w6, #0x0
000000000034672c	bl	__Z9PasteFromP4PageRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14FinderFileTypeb15PastePreferencePSA_b
0000000000346730	cmp	w0, #0x0
0000000000346734	cset	w0, eq
0000000000346738	ldp	x29, x30, [sp, #0x10]
000000000034673c	ldp	x20, x19, [sp], #0x20
0000000000346740	ret
```

### `CdMolFileScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN18CdMolFileScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000346278	stp	x20, x19, [sp, #-0x20]!
000000000034627c	stp	x29, x30, [sp, #0x10]
0000000000346280	add	x29, sp, #0x10
0000000000346284	mov	x19, x1
0000000000346288	mov	x20, x0
000000000034628c	mov	w0, #0x8
0000000000346290	bl	__Z18IsFeatureAvailable7Feature
0000000000346294	cbz	w0, 0x3462b4
0000000000346298	ldr	x8, [x20]
000000000034629c	ldr	x8, [x8, #0x18]
00000000003462a0	mov	x0, x20
00000000003462a4	blr	x8
00000000003462a8	tbz	w0, #0x0, 0x3462c4
00000000003462ac	mov	w0, #0x0
00000000003462b0	b	0x3462b8
00000000003462b4	mov	w0, #0x1
00000000003462b8	ldp	x29, x30, [sp, #0x10]
00000000003462bc	ldp	x20, x19, [sp], #0x20
00000000003462c0	ret
00000000003462c4	add	x0, x20, #0x10
00000000003462c8	mov	x1, x19
00000000003462cc	ldp	x29, x30, [sp, #0x10]
00000000003462d0	ldp	x20, x19, [sp], #0x20
00000000003462d4	b	__ZN18CdMolFileScrapData8FillDataEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK11CdSelection
```

### `CdMolFileScrapData::~CdMolFileScrapData()`

- **符号原名**：`__ZN18CdMolFileScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000034690c	stp	x29, x30, [sp, #-0x10]!
0000000000346910	mov	x29, sp
0000000000346914	bl	__ZN17CdStringScrapDataD2Ev
0000000000346918	ldp	x29, x30, [sp], #0x10
000000000034691c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


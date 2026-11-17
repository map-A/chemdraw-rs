# 类反汇编规范：`Mstfile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：28

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Mstfile::ClearMstSecurity()` | 23 | Medium |
| `Mstfile::Parameters::Parameters(Mstfile::Parameters const&)` | 65 | Complex |
| `Mstfile::Parameters::~Parameters()` | 22 | Medium |
| `Mstfile::Parameters::UpgradeData::~UpgradeData()` | 16 | Medium |
| `Mstfile::Parameters::UpgradeData* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<Mstfile::Parameters::UpgradeData>, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*>(std::__1::allocator<Mstfile::Parameters::UpgradeData>&, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*)` | 42 | Complex |
| `Mstfile::Parameters::UpgradeData* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<Mstfile::Parameters::UpgradeData>, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*>(std::__1::allocator<Mstfile::Parameters::UpgradeData>&, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*)` | 45 | Complex |
| `Mstfile::Mstfile()` | 47 | Complex |
| `Mstfile::Mstfile()` | 1 | Trivial/Inline |
| `Mstfile::~Mstfile()` | 35 | Complex |
| `Mstfile::~Mstfile()` | 1 | Trivial/Inline |
| `Mstfile::~Mstfile()` | 5 | Medium |
| `Mstfile::OpenMstfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, MstSecurity const&)` | 190 | Complex |
| `Mstfile::Parameters::Initialize()` | 38 | Complex |
| `Mstfile::ReadMstParameters()` | 241 | Complex |
| `Mstfile::Create_mdbf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short)` | 95 | Complex |
| `Mstfile::WriteMstParameters()` | 294 | Complex |
| `Mstfile::SetMstSecurity(MstSecurity const&)` | 35 | Complex |
| `Mstfile::InsertOrExciseRecords(int, int, bool, ccErr**)` | 2 | Trivial/Inline |
| `Mstfile::SizeOfMstParameters() const` | 19 | Medium |
| `Mstfile::SetParameters(Mstfile::Parameters const&)` | 35 | Complex |
| `Mstfile::GetTautomerFlagsAndVersion() const` | 4 | Trivial/Inline |
| `Mstfile::HeaderSize() const` | 25 | Medium |
| `Mstfile::GetMst(long long, unsigned int, MolStg const*&, ccErr**) const` | 182 | Complex |
| `Mstfile::GetBuf(unsigned long) const` | 69 | Complex |
| `Mstfile::Parameters::Dump() const` | 605 | Complex |
| `Mstfile::GetFileType_mdbf() const` | 2 | Trivial/Inline |
| `Mstfile::GetExt_mdbf() const` | 3 | Trivial/Inline |
| `Mstfile::IsDirectAccessFile() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Mstfile::Parameters::Dump() const`

- **符号原名**：`__ZNK7Mstfile10Parameters4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：605 行

```asm
000000000070f3fc	sub	sp, sp, #0xd0
000000000070f400	stp	x28, x27, [sp, #0x70]
000000000070f404	stp	x26, x25, [sp, #0x80]
000000000070f408	stp	x24, x23, [sp, #0x90]
000000000070f40c	stp	x22, x21, [sp, #0xa0]
000000000070f410	stp	x20, x19, [sp, #0xb0]
000000000070f414	stp	x29, x30, [sp, #0xc0]
000000000070f418	add	x29, sp, #0xc0
000000000070f41c	mov	x24, x0
000000000070f420	adrp	x0, 742 ; 0x9f5000
000000000070f424	add	x0, x0, #0x968
000000000070f428	adrp	x1, 577 ; 0x950000
000000000070f42c	add	x1, x1, #0x94b ; literal pool for: "----------- MST Parameters ----------"
000000000070f430	bl	__ZN8ccOutputlsEPKc
000000000070f434	ldr	w8, [x0, #0x74]
000000000070f438	cbnz	w8, 0x70f494
000000000070f43c	mov	x20, x0
000000000070f440	ldr	x8, [x20, #0x78]!
000000000070f444	ldur	x8, [x8, #-0x18]
000000000070f448	add	x0, x20, x8
000000000070f44c	add	x8, sp, #0x48
000000000070f450	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000070f454	adrp	x1, 661 ; 0x9a4000
000000000070f458	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000070f45c	add	x0, sp, #0x48
000000000070f460	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000070f464	ldr	x8, [x0]
000000000070f468	ldr	x8, [x8, #0x38]
000000000070f46c	mov	w1, #0xa
000000000070f470	blr	x8
000000000070f474	mov	x21, x0
000000000070f478	add	x0, sp, #0x48
000000000070f47c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000070f480	mov	x0, x20
000000000070f484	mov	x1, x21
000000000070f488	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000070f48c	mov	x0, x20
000000000070f490	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000070f494	adrp	x0, 742 ; 0x9f5000
000000000070f498	add	x0, x0, #0x968
000000000070f49c	adrp	x1, 577 ; 0x950000
000000000070f4a0	add	x1, x1, #0x971 ; literal pool for: "Tautomeric mode = "
000000000070f4a4	bl	__ZN8ccOutputlsEPKc
000000000070f4a8	ldr	w1, [x24, #0x8]
000000000070f4ac	bl	__ZN8ccOutputlsEj
000000000070f4b0	ldr	w8, [x0, #0x74]
000000000070f4b4	cbnz	w8, 0x70f510
000000000070f4b8	mov	x20, x0
000000000070f4bc	ldr	x8, [x20, #0x78]!
000000000070f4c0	ldur	x8, [x8, #-0x18]
000000000070f4c4	add	x0, x20, x8
000000000070f4c8	add	x8, sp, #0x48
000000000070f4cc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000070f4d0	adrp	x1, 661 ; 0x9a4000
000000000070f4d4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000070f4d8	add	x0, sp, #0x48
000000000070f4dc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000070f4e0	ldr	x8, [x0]
000000000070f4e4	ldr	x8, [x8, #0x38]
000000000070f4e8	mov	w1, #0xa
000000000070f4ec	blr	x8
000000000070f4f0	mov	x21, x0
000000000070f4f4	add	x0, sp, #0x48
000000000070f4f8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000070f4fc	mov	x0, x20
000000000070f500	mov	x1, x21
000000000070f504	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000070f508	mov	x0, x20
000000000070f50c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000070f510	ldrb	w8, [x24]
000000000070f514	cbz	w8, 0x70f58c
000000000070f518	adrp	x0, 742 ; 0x9f5000
000000000070f51c	add	x0, x0, #0x968
000000000070f520	adrp	x1, 577 ; 0x950000
000000000070f524	add	x1, x1, #0x984 ; literal pool for: "Upgrade dialog suppressed"
000000000070f528	bl	__ZN8ccOutputlsEPKc
000000000070f52c	ldr	w8, [x0, #0x74]
000000000070f530	cbnz	w8, 0x70f58c
000000000070f534	mov	x20, x0
000000000070f538	ldr	x8, [x20, #0x78]!
000000000070f53c	ldur	x8, [x8, #-0x18]
000000000070f540	add	x0, x20, x8
000000000070f544	add	x8, sp, #0x48
000000000070f548	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000070f54c	adrp	x1, 661 ; 0x9a4000
000000000070f550	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000070f554	add	x0, sp, #0x48
000000000070f558	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000070f55c	ldr	x8, [x0]
000000000070f560	ldr	x8, [x8, #0x38]
000000000070f564	mov	w1, #0xa
000000000070f568	blr	x8
000000000070f56c	mov	x21, x0
000000000070f570	add	x0, sp, #0x48
000000000070f574	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000070f578	mov	x0, x20
000000000070f57c	mov	x1, x21
000000000070f580	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000070f584	mov	x0, x20
000000000070f588	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000070f58c	ldrb	w8, [x24, #0x1]
000000000070f590	cbz	w8, 0x70f608
000000000070f594	adrp	x0, 742 ; 0x9f5000
000000000070f598	add	x0, x0, #0x968
000000000070f59c	adrp	x1, 577 ; 0x950000
000000000070f5a0	add	x1, x1, #0x99e ; literal pool for: "Structures will not be normalized when registered."
000000000070f5a4	bl	__ZN8ccOutputlsEPKc
000000000070f5a8	ldr	w8, [x0, #0x74]
000000000070f5ac	cbnz	w8, 0x70f608
000000000070f5b0	mov	x20, x0
000000000070f5b4	ldr	x8, [x20, #0x78]!
000000000070f5b8	ldur	x8, [x8, #-0x18]
000000000070f5bc	add	x0, x20, x8
000000000070f5c0	add	x8, sp, #0x48
000000000070f5c4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000070f5c8	adrp	x1, 661 ; 0x9a4000
000000000070f5cc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000070f5d0	add	x0, sp, #0x48
000000000070f5d4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000070f5d8	ldr	x8, [x0]
000000000070f5dc	ldr	x8, [x8, #0x38]
000000000070f5e0	mov	w1, #0xa
000000000070f5e4	blr	x8
000000000070f5e8	mov	x21, x0
000000000070f5ec	add	x0, sp, #0x48
000000000070f5f0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000070f5f4	mov	x0, x20
000000000070f5f8	mov	x1, x21
000000000070f5fc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000070f600	mov	x0, x20
000000000070f604	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000070f608	ldr	w8, [x24, #0x18]
000000000070f60c	cbnz	w8, 0x70f61c
000000000070f610	ldp	x8, x9, [x24, #0x58]
000000000070f614	cmp	x8, x9
000000000070f618	b.eq	0x70fc10
000000000070f61c	adrp	x20, 742 ; 0x9f5000
000000000070f620	add	x20, x20, #0x968
000000000070f624	adrp	x1, 577 ; 0x950000
000000000070f628	add	x1, x1, #0x9d1 ; literal pool for: "Upgrade history"
000000000070f62c	mov	x0, x20
000000000070f630	bl	__ZN8ccOutputlsEPKc
000000000070f634	adrp	x1, 521 ; 0x918000
000000000070f638	add	x1, x1, #0x660 ; literal pool for: ":"
000000000070f63c	mov	x0, x20
000000000070f640	bl	__ZN8ccOutputlsEPKc
000000000070f644	ldr	w8, [x0, #0x74]
000000000070f648	cbnz	w8, 0x70f6a4
000000000070f64c	mov	x20, x0
000000000070f650	ldr	x8, [x20, #0x78]!
000000000070f654	ldur	x8, [x8, #-0x18]
000000000070f658	add	x0, x20, x8
000000000070f65c	add	x8, sp, #0x48
000000000070f660	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000070f664	adrp	x1, 661 ; 0x9a4000
000000000070f668	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000070f66c	add	x0, sp, #0x48
000000000070f670	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000070f674	ldr	x8, [x0]
000000000070f678	ldr	x8, [x8, #0x38]
000000000070f67c	mov	w1, #0xa
000000000070f680	blr	x8
000000000070f684	mov	x21, x0
000000000070f688	add	x0, sp, #0x48
000000000070f68c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000070f690	mov	x0, x20
000000000070f694	mov	x1, x21
000000000070f698	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000070f69c	mov	x0, x20
000000000070f6a0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000070f6a4	adrp	x2, 742 ; 0x9f5000
000000000070f6a8	add	x2, x2, #0x968
000000000070f6ac	add	x0, sp, #0x48
000000000070f6b0	mov	w1, #0x3
000000000070f6b4	bl	__ZN10ccIndenterC1EiR8ccOutput
000000000070f6b8	ldr	w8, [x24, #0x18]
000000000070f6bc	cbz	w8, 0x70f71c
000000000070f6c0	adrp	x0, 742 ; 0x9f5000
000000000070f6c4	add	x0, x0, #0x968
000000000070f6c8	adrp	x1, 577 ; 0x950000
000000000070f6cc	add	x1, x1, #0x9e1 ; literal pool for: " First created "
000000000070f6d0	bl	__ZN8ccOutputlsEPKc
000000000070f6d4	ldrh	w10, [x24, #0x1e]
000000000070f6d8	mov	w8, #0x851f
000000000070f6dc	movk	w8, #0x51eb, lsl #16
000000000070f6e0	smull	x8, w10, w8
000000000070f6e4	lsr	x8, x8, #37
000000000070f6e8	mov	w9, #-0x64
000000000070f6ec	madd	w9, w8, w9, w10
000000000070f6f0	ubfx	x10, x10, #1, #31
000000000070f6f4	cmp	w10, #0xa5a
000000000070f6f8	b.hi	0x70f798
000000000070f6fc	cbnz	w9, 0x70f798
000000000070f700	str	x8, [sp]
000000000070f704	adrp	x0, 742 ; 0x9f5000
000000000070f708	add	x0, x0, #0x968
000000000070f70c	adrp	x1, 577 ; 0x950000
000000000070f710	add	x1, x1, #0xaa9 ; literal pool for: "%d.--"
000000000070f714	bl	__ZN8ccOutput6FormatEPKcz
000000000070f718	b	0x70f7b0
000000000070f71c	adrp	x0, 742 ; 0x9f5000
000000000070f720	add	x0, x0, #0x968
000000000070f724	adrp	x1, 577 ; 0x950000
000000000070f728	add	x1, x1, #0x9f1 ; literal pool for: "  Creation date not available."
000000000070f72c	bl	__ZN8ccOutputlsEPKc
000000000070f730	mov	x20, x0
000000000070f734	ldr	w8, [x0, #0x74]
000000000070f738	cbnz	w8, 0x70f790
000000000070f73c	ldr	x8, [x20, #0x78]!
000000000070f740	ldur	x8, [x8, #-0x18]
000000000070f744	add	x0, x20, x8
000000000070f748	add	x8, sp, #0x30
000000000070f74c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000070f750	adrp	x1, 661 ; 0x9a4000
000000000070f754	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000070f758	add	x0, sp, #0x30
000000000070f75c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000070f760	ldr	x8, [x0]
000000000070f764	ldr	x8, [x8, #0x38]
000000000070f768	mov	w1, #0xa
000000000070f76c	blr	x8
000000000070f770	mov	x21, x0
000000000070f774	add	x0, sp, #0x30
000000000070f778	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000070f77c	mov	x0, x20
000000000070f780	mov	x1, x21
000000000070f784	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000070f788	mov	x0, x20
000000000070f78c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000070f790	mov	w23, #0x0
000000000070f794	b	0x70f884
000000000070f798	stp	x8, x9, [sp]
000000000070f79c	adrp	x0, 742 ; 0x9f5000
000000000070f7a0	add	x0, x0, #0x968
000000000070f7a4	adrp	x1, 577 ; 0x950000
000000000070f7a8	add	x1, x1, #0xaaf ; literal pool for: "%d.%02d"
000000000070f7ac	bl	__ZN8ccOutput6FormatEPKcz
000000000070f7b0	adrp	x0, 742 ; 0x9f5000
000000000070f7b4	add	x0, x0, #0x968
000000000070f7b8	adrp	x1, 524 ; 0x91b000
000000000070f7bc	add	x1, x1, #0xbf0 ; literal pool for: "  "
000000000070f7c0	bl	__ZN8ccOutputlsEPKc
000000000070f7c4	mov	x20, x0
000000000070f7c8	ldr	w1, [x24, #0x18]
000000000070f7cc	add	x0, sp, #0x20
000000000070f7d0	bl	__ZN13csCompactTime4LoadEj
000000000070f7d4	ldr	x8, [sp, #0x28]
000000000070f7d8	stur	x8, [x29, #-0x58]
000000000070f7dc	mov	w0, #0x2
000000000070f7e0	bl	__Z15csGetDateFormat12csDateFormat
; ... (truncated 355 instructions)
```

### `Mstfile::WriteMstParameters()`

- **符号原名**：`__ZN7Mstfile18WriteMstParametersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：294 行

```asm
000000000070e6ec	sub	sp, sp, #0xa0
000000000070e6f0	stp	x28, x27, [sp, #0x40]
000000000070e6f4	stp	x26, x25, [sp, #0x50]
000000000070e6f8	stp	x24, x23, [sp, #0x60]
000000000070e6fc	stp	x22, x21, [sp, #0x70]
000000000070e700	stp	x20, x19, [sp, #0x80]
000000000070e704	stp	x29, x30, [sp, #0x90]
000000000070e708	add	x29, sp, #0x90
000000000070e70c	ldrh	w8, [x0, #0x48]
000000000070e710	cmp	w8, #0xf
000000000070e714	b.lo	0x70eb18
000000000070e718	mov	x19, x0
000000000070e71c	ldr	w9, [x0, #0x50]
000000000070e720	cmp	w9, #0x1
000000000070e724	b.hi	0x70e7a4
000000000070e728	ldrsb	w8, [x19, #0x47]
000000000070e72c	tbnz	w8, #0x1f, 0x70e748
000000000070e730	add	x8, x19, #0x30
000000000070e734	ldr	q0, [x8]
000000000070e738	str	q0, [sp, #0x10]
000000000070e73c	ldr	x8, [x8, #0x10]
000000000070e740	str	x8, [sp, #0x20]
000000000070e744	b	0x70e754
000000000070e748	ldp	x1, x2, [x19, #0x30]
000000000070e74c	add	x0, sp, #0x10
000000000070e750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000070e754	ldrsb	w8, [sp, #0x27]
000000000070e758	ldr	x9, [sp, #0x10]
000000000070e75c	cmp	w8, #0x0
000000000070e760	add	x8, sp, #0x10
000000000070e764	csel	x1, x9, x8, lt
000000000070e768	add	x0, sp, #0x28
000000000070e76c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070e770	add	x1, sp, #0x28
000000000070e774	mov	w0, #0xb7b
000000000070e778	mov	w2, #0x0
000000000070e77c	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
000000000070e780	ldrsb	w8, [sp, #0x3f]
000000000070e784	tbz	w8, #0x1f, 0x70e790
000000000070e788	ldr	x0, [sp, #0x28]
000000000070e78c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e790	ldrsb	w8, [sp, #0x27]
000000000070e794	tbz	w8, #0x1f, 0x70e7a0
000000000070e798	ldr	x0, [sp, #0x10]
000000000070e79c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e7a0	ldrh	w8, [x19, #0x48]
000000000070e7a4	mov	w20, #0x64
000000000070e7a8	ldrh	w9, [x19, #0x88]
000000000070e7ac	madd	w8, w8, w20, w9
000000000070e7b0	cmp	w8, #0x578
000000000070e7b4	b.hs	0x70e7c0
000000000070e7b8	mov	x1, #0x0
000000000070e7bc	b	0x70e7e4
000000000070e7c0	mov	w9, #0x40
000000000070e7c4	lsr	w10, w8, #1
000000000070e7c8	mov	w11, #0x16a9
000000000070e7cc	cmp	w8, w11
000000000070e7d0	mov	w8, #0x2b8
000000000070e7d4	mov	w11, #0x100
000000000070e7d8	csel	x8, x11, x8, lo
000000000070e7dc	cmp	w10, #0xa5b
000000000070e7e0	csel	x1, x9, x8, lo
000000000070e7e4	strb	wzr, [sp, #0x10]
000000000070e7e8	add	x0, sp, #0x28
000000000070e7ec	add	x2, sp, #0x10
000000000070e7f0	str	x1, [sp, #0x8]
000000000070e7f4	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
000000000070e7f8	ldrh	w8, [x19, #0x48]
000000000070e7fc	ldrh	w9, [x19, #0x88]
000000000070e800	madd	w8, w8, w20, w9
000000000070e804	lsr	w9, w8, #1
000000000070e808	cmp	w9, #0xa5a
000000000070e80c	b.hi	0x70e8dc
000000000070e810	ldp	x8, x9, [sp, #0x28]
000000000070e814	cmp	x8, x9
000000000070e818	csel	x8, xzr, x8, eq
000000000070e81c	ldrb	w9, [x19, #0xb0]
000000000070e820	strb	w9, [x8]
000000000070e824	ldr	w9, [x19, #0xb8]
000000000070e828	strh	w9, [x8, #0x2e]
000000000070e82c	ldr	w9, [x19, #0xb4]
000000000070e830	str	w9, [x8, #0xc]
000000000070e834	ldur	d0, [x19, #0xbc]
000000000070e838	stur	d0, [x8, #0x4]
000000000070e83c	ldp	x9, x10, [x19, #0x108]
000000000070e840	sub	x10, x10, x9
000000000070e844	lsr	x11, x10, #6
000000000070e848	mov	w10, #0x5
000000000070e84c	cmp	w11, #0x5
000000000070e850	csel	w10, w11, w10, lt
000000000070e854	cmp	w11, #0x1
000000000070e858	b.lt	0x70eae0
000000000070e85c	mov	w14, #0x0
000000000070e860	sub	w11, w10, #0x1
000000000070e864	mov	w12, #0x147b
000000000070e868	mov	w13, #0x851f
000000000070e86c	movk	w13, #0x51eb, lsl #16
000000000070e870	sxtw	x16, w14
000000000070e874	add	x15, x9, x16, lsl #6
000000000070e878	ldr	w17, [x15]
000000000070e87c	add	x0, x8, w14, sxtw #2
000000000070e880	str	w17, [x0, #0x10]
000000000070e884	ldrh	w17, [x15, #0x6]
000000000070e888	lsr	w17, w17, #2
000000000070e88c	mul	w17, w17, w12
000000000070e890	lsr	w17, w17, #17
000000000070e894	add	x0, x8, w14, sxtw #1
000000000070e898	strh	w17, [x0, #0x24]
000000000070e89c	ldrh	w17, [x15, #0x4]
000000000070e8a0	cmp	w17, #0x0
000000000070e8a4	ccmp	w14, w11, #0x0, ne
000000000070e8a8	b.ge	0x70e8cc
000000000070e8ac	add	x14, x16, #0x1
000000000070e8b0	ldr	w15, [x15]
000000000070e8b4	add	x16, x8, x14, lsl #2
000000000070e8b8	str	w15, [x16, #0x10]
000000000070e8bc	umull	x15, w17, w13
000000000070e8c0	lsr	x15, x15, #37
000000000070e8c4	add	x16, x8, x14, lsl #1
000000000070e8c8	strh	w15, [x16, #0x24]
000000000070e8cc	add	w14, w14, #0x1
000000000070e8d0	cmp	w14, w10
000000000070e8d4	b.lt	0x70e870
000000000070e8d8	b	0x70eae0
000000000070e8dc	ldp	x9, x10, [sp, #0x28]
000000000070e8e0	cmp	x9, x10
000000000070e8e4	csel	x23, xzr, x9, eq
000000000070e8e8	ldrb	w9, [x19, #0xb0]
000000000070e8ec	mov	w10, #0x16a8
000000000070e8f0	cmp	w8, w10
000000000070e8f4	b.hi	0x70e9ac
000000000070e8f8	strb	w9, [x23, #0x88]
000000000070e8fc	ldr	w8, [x19, #0xb8]
000000000070e900	strh	w8, [x23, #0x84]
000000000070e904	ldr	w8, [x19, #0xb4]
000000000070e908	strb	w8, [x23, #0x89]
000000000070e90c	ldur	d0, [x19, #0xbc]
000000000070e910	str	d0, [x23]
000000000070e914	ldr	w8, [x19, #0xc8]
000000000070e918	str	w8, [x23, #0x8]
000000000070e91c	ldrh	w8, [x19, #0xce]
000000000070e920	strh	w8, [x23, #0x86]
000000000070e924	ldrb	w8, [x19, #0xb1]
000000000070e928	strb	w8, [x23, #0x8a]
000000000070e92c	ldp	x8, x9, [x19, #0x108]
000000000070e930	sub	x9, x9, x8
000000000070e934	lsr	x10, x9, #6
000000000070e938	mov	w9, #0x14
000000000070e93c	cmp	w10, #0x14
000000000070e940	csel	w9, w10, w9, lt
000000000070e944	cmp	w10, #0x1
000000000070e948	b.lt	0x70eae0
000000000070e94c	mov	w11, #0x0
000000000070e950	sub	w10, w9, #0x1
000000000070e954	sxtw	x13, w11
000000000070e958	add	x12, x8, x13, lsl #6
000000000070e95c	ldr	w14, [x12]
000000000070e960	add	x15, x23, w11, sxtw #2
000000000070e964	str	w14, [x15, #0xc]
000000000070e968	ldrh	w14, [x12, #0x6]
000000000070e96c	add	x15, x23, w11, sxtw #1
000000000070e970	strh	w14, [x15, #0x5c]
000000000070e974	ldrh	w14, [x12, #0x4]
000000000070e978	cmp	w14, #0x0
000000000070e97c	ccmp	w11, w10, #0x0, ne
000000000070e980	b.ge	0x70e99c
000000000070e984	add	x11, x13, #0x1
000000000070e988	ldr	w12, [x12]
000000000070e98c	add	x13, x23, x11, lsl #2
000000000070e990	str	w12, [x13, #0xc]
000000000070e994	add	x12, x23, x11, lsl #1
000000000070e998	strh	w14, [x12, #0x5c]
000000000070e99c	add	w11, w11, #0x1
000000000070e9a0	cmp	w11, w9
000000000070e9a4	b.lt	0x70e954
000000000070e9a8	b	0x70eae0
000000000070e9ac	cbz	w9, 0x70e9bc
000000000070e9b0	ldr	w8, [x23, #0x28c]
000000000070e9b4	orr	w8, w8, #0x1
000000000070e9b8	str	w8, [x23, #0x28c]
000000000070e9bc	ldrb	w8, [x19, #0xb1]
000000000070e9c0	cbz	w8, 0x70e9d0
000000000070e9c4	ldr	w8, [x23, #0x28c]
000000000070e9c8	orr	w8, w8, #0x2
000000000070e9cc	str	w8, [x23, #0x28c]
000000000070e9d0	ldr	w8, [x19, #0xb8]
000000000070e9d4	strh	w8, [x23, #0x290]
000000000070e9d8	ldr	w8, [x19, #0xb4]
000000000070e9dc	strb	w8, [x23, #0x294]
000000000070e9e0	ldr	w8, [x19, #0xbc]
000000000070e9e4	str	w8, [x23]
000000000070e9e8	ldr	w8, [x19, #0xc0]
000000000070e9ec	str	w8, [x23, #0x4]
000000000070e9f0	ldr	w8, [x19, #0xc8]
000000000070e9f4	str	w8, [x23, #0x8]
000000000070e9f8	ldrh	w8, [x19, #0xce]
000000000070e9fc	strh	w8, [x23, #0x292]
000000000070ea00	ldp	x9, x8, [x19, #0x108]
000000000070ea04	sub	x8, x8, x9
000000000070ea08	lsr	x8, x8, #6
000000000070ea0c	cmp	w8, #0x1
000000000070ea10	b.lt	0x70eae0
000000000070ea14	mov	x24, #0x0
000000000070ea18	mov	w9, #0x14
000000000070ea1c	cmp	w8, #0x14
000000000070ea20	csel	w26, w8, w9, lt
000000000070ea24	add	x27, x23, #0xfd
000000000070ea28	mov	w28, #0x20
000000000070ea2c	mov	w20, #0x12
000000000070ea30	ldr	x8, [x19, #0x108]
000000000070ea34	add	x8, x8, x24, lsl #6
000000000070ea38	ldr	w9, [x8]
000000000070ea3c	add	x10, x23, x24, lsl #2
000000000070ea40	str	w9, [x10, #0xc]
000000000070ea44	ldrh	w9, [x8, #0x4]
000000000070ea48	add	x11, x23, x24, lsl #1
000000000070ea4c	strh	w9, [x11, #0x5c]
000000000070ea50	ldrh	w9, [x8, #0x6]
000000000070ea54	strh	w9, [x11, #0x84]
000000000070ea58	ldr	w9, [x8, #0x38]
000000000070ea5c	str	w9, [x10, #0xac]
000000000070ea60	mov	w9, #0x14
000000000070ea64	madd	x9, x24, x9, x23
000000000070ea68	str	xzr, [x9, #0xfc]!
000000000070ea6c	str	wzr, [x9, #0x10]
000000000070ea70	str	xzr, [x9, #0x8]
000000000070ea74	ldrb	w10, [x8, #0x3c]
000000000070ea78	cmp	w10, #0x0
000000000070ea7c	cinc	w10, w28, ne
000000000070ea80	strb	w10, [x9]
000000000070ea84	add	x21, x8, #0x20
000000000070ea88	ldrsb	w8, [x8, #0x37]
000000000070ea8c	tbnz	w8, #0x1f, 0x70ea98
000000000070ea90	and	x8, x8, #0xff
000000000070ea94	b	0x70ea9c
000000000070ea98	ldr	x8, [x21, #0x8]
000000000070ea9c	cmp	x8, #0x12
000000000070eaa0	csel	x25, x8, x20, lo
000000000070eaa4	cbz	x25, 0x70ead0
000000000070eaa8	mov	x22, #0x0
000000000070eaac	mov	x0, x21
000000000070eab0	mov	x1, x22
000000000070eab4	bl	0x888b24 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE2atEm
000000000070eab8	ldrb	w8, [x0]
000000000070eabc	strb	w8, [x27, x22]
000000000070eac0	add	x8, x22, #0x1
000000000070eac4	mov	x22, x8
000000000070eac8	cmp	x25, x8
000000000070eacc	b.ne	0x70eaac
000000000070ead0	add	x24, x24, #0x1
; ... (truncated 44 instructions)
```

### `Mstfile::ReadMstParameters()`

- **符号原名**：`__ZN7Mstfile17ReadMstParametersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：241 行

```asm
000000000070e1ac	sub	sp, sp, #0xb0
000000000070e1b0	stp	x26, x25, [sp, #0x60]
000000000070e1b4	stp	x24, x23, [sp, #0x70]
000000000070e1b8	stp	x22, x21, [sp, #0x80]
000000000070e1bc	stp	x20, x19, [sp, #0x90]
000000000070e1c0	stp	x29, x30, [sp, #0xa0]
000000000070e1c4	add	x29, sp, #0xa0
000000000070e1c8	mov	x19, x0
000000000070e1cc	ldrh	w8, [x0, #0x48]
000000000070e1d0	mov	w9, #0x64
000000000070e1d4	ldrh	w10, [x0, #0x88]
000000000070e1d8	madd	w23, w8, w9, w10
000000000070e1dc	lsr	w24, w23, #1
000000000070e1e0	cmp	w23, #0x578
000000000070e1e4	b.hs	0x70e1f0
000000000070e1e8	mov	x20, #0x0
000000000070e1ec	b	0x70e214
000000000070e1f0	cmp	w24, #0xa5b
000000000070e1f4	b.hs	0x70e200
000000000070e1f8	mov	w20, #0x40
000000000070e1fc	b	0x70e214
000000000070e200	mov	w8, #0x16a9
000000000070e204	cmp	w23, w8
000000000070e208	mov	w8, #0x2b8
000000000070e20c	mov	w9, #0x100
000000000070e210	csel	x20, x9, x8, lo
000000000070e214	add	x0, sp, #0x48
000000000070e218	mov	x1, x20
000000000070e21c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2Em
000000000070e220	mov	x0, x19
000000000070e224	mov	w1, #0x6
000000000070e228	bl	__ZNK9MolDBFile4SeekEx
000000000070e22c	ldp	x8, x9, [sp, #0x48]
000000000070e230	cmp	x8, x9
000000000070e234	csel	x1, xzr, x8, eq
000000000070e238	mov	x0, x19
000000000070e23c	mov	x2, x20
000000000070e240	mov	w3, #0x20
000000000070e244	mov	x4, #0x0
000000000070e248	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
000000000070e24c	str	wzr, [x19, #0x100]
000000000070e250	strb	wzr, [x19, #0x104]
000000000070e254	str	xzr, [x19, #0xc8]
000000000070e258	ldrsb	w8, [x19, #0xe7]
000000000070e25c	tbnz	w8, #0x1f, 0x70e26c
000000000070e260	strb	wzr, [x19, #0xd0]
000000000070e264	strb	wzr, [x19, #0xe7]
000000000070e268	b	0x70e278
000000000070e26c	ldr	x8, [x19, #0xd0]
000000000070e270	strb	wzr, [x8]
000000000070e274	str	xzr, [x19, #0xd8]
000000000070e278	add	x20, x19, #0x108
000000000070e27c	ldp	x25, x21, [x19, #0x108]
000000000070e280	cmp	x21, x25
000000000070e284	b.eq	0x70e2a4
000000000070e288	add	x22, x19, #0x118
000000000070e28c	sub	x21, x21, #0x40
000000000070e290	mov	x0, x22
000000000070e294	mov	x1, x21
000000000070e298	bl	__ZNSt3__19allocatorIN7Mstfile10Parameters11UpgradeDataEE7destroyB8ue170006EPS3_
000000000070e29c	cmp	x21, x25
000000000070e2a0	b.ne	0x70e28c
000000000070e2a4	str	x25, [x19, #0x110]
000000000070e2a8	movi.2d	v0, #0000000000000000
000000000070e2ac	stur	q0, [sp, #0x2d]
000000000070e2b0	stp	q0, q0, [sp, #0x10]
000000000070e2b4	str	q0, [sp]
000000000070e2b8	cmp	w24, #0xa5a
000000000070e2bc	b.hi	0x70e344
000000000070e2c0	mov	x21, #0x0
000000000070e2c4	ldp	x8, x9, [sp, #0x48]
000000000070e2c8	cmp	x8, x9
000000000070e2cc	csel	x8, xzr, x8, eq
000000000070e2d0	ldrb	w9, [x8]
000000000070e2d4	cmp	w9, #0x0
000000000070e2d8	cset	w9, ne
000000000070e2dc	strb	w9, [x19, #0xb0]
000000000070e2e0	ldrh	w9, [x8, #0x2e]
000000000070e2e4	str	w9, [x19, #0xb8]
000000000070e2e8	ldr	w9, [x8, #0xc]
000000000070e2ec	str	w9, [x19, #0xb4]
000000000070e2f0	ldur	d0, [x8, #0x4]
000000000070e2f4	stur	d0, [x19, #0xbc]
000000000070e2f8	strb	wzr, [x19, #0xb1]
000000000070e2fc	add	x22, x8, #0x24
000000000070e300	mov	w23, #0x64
000000000070e304	add	x8, x22, x21, lsl #2
000000000070e308	ldur	w8, [x8, #-0x14]
000000000070e30c	cbz	w8, 0x70e338
000000000070e310	str	w8, [sp]
000000000070e314	ldrh	w8, [x22, x21, lsl #1]
000000000070e318	mul	w8, w8, w23
000000000070e31c	strh	w8, [sp, #0x6]
000000000070e320	mov	x1, sp
000000000070e324	mov	x0, x20
000000000070e328	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE9push_backB8ue170006ERKS3_
000000000070e32c	add	x21, x21, #0x1
000000000070e330	cmp	x21, #0x5
000000000070e334	b.ne	0x70e304
000000000070e338	mov	x0, x20
000000000070e33c	bl	__ZL22FixOldUpgradeHistoriesRNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEEE
000000000070e340	b	0x70e4a8
000000000070e344	ldp	x8, x9, [sp, #0x48]
000000000070e348	cmp	x8, x9
000000000070e34c	csel	x8, xzr, x8, eq
000000000070e350	mov	w9, #0x16a8
000000000070e354	cmp	w23, w9
000000000070e358	b.hi	0x70e3ec
000000000070e35c	mov	x21, #0x0
000000000070e360	ldrb	w9, [x8, #0x88]
000000000070e364	cmp	w9, #0x0
000000000070e368	cset	w9, ne
000000000070e36c	strb	w9, [x19, #0xb0]
000000000070e370	ldrh	w9, [x8, #0x84]
000000000070e374	str	w9, [x19, #0xb8]
000000000070e378	ldrb	w9, [x8, #0x89]
000000000070e37c	str	w9, [x19, #0xb4]
000000000070e380	ldr	d0, [x8]
000000000070e384	stur	d0, [x19, #0xbc]
000000000070e388	ldrb	w9, [x8, #0x8a]
000000000070e38c	cmp	w9, #0x0
000000000070e390	cset	w9, ne
000000000070e394	strb	w9, [x19, #0xb1]
000000000070e398	ldr	w9, [x8, #0x8]
000000000070e39c	str	w9, [x19, #0xc8]
000000000070e3a0	ldrh	w9, [x8, #0x86]
000000000070e3a4	strh	w9, [x19, #0xcc]
000000000070e3a8	strh	w9, [x19, #0xce]
000000000070e3ac	add	x22, x8, #0x5c
000000000070e3b0	add	x8, x22, x21, lsl #2
000000000070e3b4	ldur	w8, [x8, #-0x50]
000000000070e3b8	cbz	w8, 0x70e3e0
000000000070e3bc	str	w8, [sp]
000000000070e3c0	ldrh	w8, [x22, x21, lsl #1]
000000000070e3c4	strh	w8, [sp, #0x6]
000000000070e3c8	mov	x1, sp
000000000070e3cc	mov	x0, x20
000000000070e3d0	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE9push_backB8ue170006ERKS3_
000000000070e3d4	add	x21, x21, #0x1
000000000070e3d8	cmp	x21, #0x14
000000000070e3dc	b.ne	0x70e3b0
000000000070e3e0	mov	x0, x20
000000000070e3e4	bl	__ZL22FixOldUpgradeHistoriesRNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEEE
000000000070e3e8	b	0x70e4a8
000000000070e3ec	mov	x23, #0x0
000000000070e3f0	ldrb	w9, [x8, #0x28c]
000000000070e3f4	and	w10, w9, #0x1
000000000070e3f8	strb	w10, [x19, #0xb0]
000000000070e3fc	ubfx	w9, w9, #1, #1
000000000070e400	strb	w9, [x19, #0xb1]
000000000070e404	ldrh	w9, [x8, #0x290]
000000000070e408	str	w9, [x19, #0xb8]
000000000070e40c	ldrb	w9, [x8, #0x294]
000000000070e410	str	w9, [x19, #0xb4]
000000000070e414	ldr	d0, [x8]
000000000070e418	stur	d0, [x19, #0xbc]
000000000070e41c	ldr	w9, [x8, #0x8]
000000000070e420	str	w9, [x19, #0xc8]
000000000070e424	ldrh	w9, [x8, #0x292]
000000000070e428	mov	x10, sp
000000000070e42c	strh	w9, [x19, #0xcc]
000000000070e430	strh	w9, [x19, #0xce]
000000000070e434	add	x21, x10, #0x20
000000000070e438	add	x22, x8, #0xfd
000000000070e43c	add	x24, x8, #0x84
000000000070e440	add	x25, x8, #0xac
000000000070e444	add	x8, x25, x23
000000000070e448	ldur	w8, [x8, #-0xa0]
000000000070e44c	cbz	w8, 0x70e4a8
000000000070e450	str	w8, [sp]
000000000070e454	ldurh	w8, [x24, #-0x28]
000000000070e458	strh	w8, [sp, #0x4]
000000000070e45c	ldrh	w8, [x24]
000000000070e460	strh	w8, [sp, #0x6]
000000000070e464	ldr	w8, [x25, x23]
000000000070e468	str	w8, [sp, #0x38]
000000000070e46c	ldurb	w8, [x22, #-0x1]
000000000070e470	cmp	w8, #0x21
000000000070e474	cset	w8, eq
000000000070e478	strb	w8, [sp, #0x3c]
000000000070e47c	mov	x0, x21
000000000070e480	mov	x1, x22
000000000070e484	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000070e488	mov	x1, sp
000000000070e48c	mov	x0, x20
000000000070e490	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE9push_backB8ue170006ERKS3_
000000000070e494	add	x23, x23, #0x4
000000000070e498	add	x22, x22, #0x14
000000000070e49c	add	x24, x24, #0x2
000000000070e4a0	cmp	x23, #0x50
000000000070e4a4	b.ne	0x70e444
000000000070e4a8	ldrh	w8, [x19, #0x48]
000000000070e4ac	cmp	w8, #0x32
000000000070e4b0	b.lo	0x70e4c0
000000000070e4b4	ldr	w8, [x19, #0xb8]
000000000070e4b8	cmp	w8, #0x3
000000000070e4bc	b.lo	0x70e4d0
000000000070e4c0	bl	__Z6ccGlobv
000000000070e4c4	bl	__ZNK9ccGlobals33GetCurrentTautomerFlagsAndVersionEv
000000000070e4c8	and	w8, w0, #0xff
000000000070e4cc	str	w8, [x19, #0xb8]
000000000070e4d0	bl	__Z6ccGlobv
000000000070e4d4	ldr	w8, [x19, #0xb8]
000000000070e4d8	ldrh	w9, [x19, #0x48]
000000000070e4dc	orr	w1, w8, w9, lsl #8
000000000070e4e0	bl	__ZN9ccGlobals33SetCurrentTautomerFlagsAndVersionEj
000000000070e4e4	ldrsb	w8, [sp, #0x37]
000000000070e4e8	tbz	w8, #0x1f, 0x70e4f4
000000000070e4ec	ldr	x0, [sp, #0x20]
000000000070e4f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e4f4	ldrsb	w8, [sp, #0x1f]
000000000070e4f8	tbz	w8, #0x1f, 0x70e504
000000000070e4fc	ldr	x0, [sp, #0x8]
000000000070e500	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e504	ldr	x0, [sp, #0x48]
000000000070e508	cbz	x0, 0x70e514
000000000070e50c	str	x0, [sp, #0x50]
000000000070e510	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e514	ldp	x29, x30, [sp, #0xa0]
000000000070e518	ldp	x20, x19, [sp, #0x90]
000000000070e51c	ldp	x22, x21, [sp, #0x80]
000000000070e520	ldp	x24, x23, [sp, #0x70]
000000000070e524	ldp	x26, x25, [sp, #0x60]
000000000070e528	add	sp, sp, #0xb0
000000000070e52c	ret
000000000070e530	b	0x70e54c
000000000070e534	b	0x70e54c
000000000070e538	mov	x19, x0
000000000070e53c	b	0x70e558
000000000070e540	b	0x70e54c
000000000070e544	b	0x70e54c
000000000070e548	b	0x70e54c
000000000070e54c	mov	x19, x0
000000000070e550	mov	x0, sp
000000000070e554	bl	__ZN7Mstfile10Parameters11UpgradeDataD1Ev
000000000070e558	ldr	x0, [sp, #0x48]
000000000070e55c	cbz	x0, 0x70e568
000000000070e560	str	x0, [sp, #0x50]
000000000070e564	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e568	mov	x0, x19
000000000070e56c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mstfile::OpenMstfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, MstSecurity const&)`

- **符号原名**：`__ZN7Mstfile11OpenMstfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbRK11MstSecurity`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：190 行

```asm
000000000070de1c	sub	sp, sp, #0x80
000000000070de20	stp	x22, x21, [sp, #0x50]
000000000070de24	stp	x20, x19, [sp, #0x60]
000000000070de28	stp	x29, x30, [sp, #0x70]
000000000070de2c	add	x29, sp, #0x70
000000000070de30	mov	x20, x4
000000000070de34	mov	x4, x3
000000000070de38	mov	x3, x2
000000000070de3c	mov	x19, x0
000000000070de40	str	xzr, [x0, #0xa0]
000000000070de44	mov	w2, #0x0
000000000070de48	bl	__ZN9MolDBFile9Open_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb
000000000070de4c	sub	x1, x29, #0x22
000000000070de50	mov	x0, x19
000000000070de54	mov	w2, #0x2
000000000070de58	mov	w3, #0x10
000000000070de5c	mov	x4, #0x0
000000000070de60	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
000000000070de64	cbz	w0, 0x70de9c
000000000070de68	ldurb	w8, [x29, #-0x22]
000000000070de6c	cmp	w8, #0x24
000000000070de70	b.ne	0x70de9c
000000000070de74	ldurb	w8, [x29, #-0x21]
000000000070de78	cmp	w8, #0x56
000000000070de7c	b.ne	0x70de9c
000000000070de80	add	x1, x19, #0x48
000000000070de84	mov	x0, x19
000000000070de88	mov	w2, #0x2
000000000070de8c	mov	w3, #0x10
000000000070de90	mov	x4, #0x0
000000000070de94	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
000000000070de98	tbnz	w0, #0x0, 0x70df14
000000000070de9c	ldrsb	w8, [x19, #0x47]
000000000070dea0	tbnz	w8, #0x1f, 0x70debc
000000000070dea4	add	x8, x19, #0x30
000000000070dea8	ldr	q0, [x8]
000000000070deac	str	q0, [sp, #0x10]
000000000070deb0	ldr	x8, [x8, #0x10]
000000000070deb4	str	x8, [sp, #0x20]
000000000070deb8	b	0x70dec8
000000000070debc	ldp	x1, x2, [x19, #0x30]
000000000070dec0	add	x0, sp, #0x10
000000000070dec4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000070dec8	ldrsb	w8, [sp, #0x27]
000000000070decc	ldr	x9, [sp, #0x10]
000000000070ded0	cmp	w8, #0x0
000000000070ded4	add	x8, sp, #0x10
000000000070ded8	csel	x1, x9, x8, lt
000000000070dedc	add	x0, sp, #0x30
000000000070dee0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070dee4	add	x1, sp, #0x30
000000000070dee8	mov	w0, #0xb86
000000000070deec	mov	w2, #0x0
000000000070def0	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
000000000070def4	ldrsb	w8, [sp, #0x47]
000000000070def8	tbz	w8, #0x1f, 0x70df04
000000000070defc	ldr	x0, [sp, #0x30]
000000000070df00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070df04	ldrsb	w8, [sp, #0x27]
000000000070df08	tbz	w8, #0x1f, 0x70df14
000000000070df0c	ldr	x0, [sp, #0x10]
000000000070df10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070df14	ldrh	w0, [x19, #0x48]
000000000070df18	bl	__ZN16ccAbasTargetInfo24ThrowIfUnreadableVersionEt
000000000070df1c	ldrh	w8, [x19, #0x48]
000000000070df20	cmp	w8, #0xf
000000000070df24	b.hi	0x70df48
000000000070df28	strh	wzr, [x19, #0x88]
000000000070df2c	add	x0, x19, #0xb0
000000000070df30	bl	__ZN7Mstfile10Parameters10InitializeEv
000000000070df34	ldrsb	w8, [x19, #0x137]
000000000070df38	tbnz	w8, #0x1f, 0x70e078
000000000070df3c	strb	wzr, [x19, #0x120]
000000000070df40	strb	wzr, [x19, #0x137]
000000000070df44	b	0x70e084
000000000070df48	add	x1, x19, #0x88
000000000070df4c	mov	x0, x19
000000000070df50	mov	w2, #0x2
000000000070df54	mov	w3, #0x20
000000000070df58	mov	x4, #0x0
000000000070df5c	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
000000000070df60	mov	x0, x19
000000000070df64	bl	__ZN7Mstfile17ReadMstParametersEv
000000000070df68	ldr	x8, [x20]
000000000070df6c	ldur	x0, [x8, #-0x8]
000000000070df70	adrp	x1, 664 ; 0x9a5000
000000000070df74	add	x1, x1, #0xbe8
000000000070df78	bl	__ZNKSt9type_infoeqB8ue170006ERKS_
000000000070df7c	tbnz	w0, #0x0, 0x70e084
000000000070df80	mov	x0, sp
000000000070df84	mov	x1, #0x0
000000000070df88	mov	x2, #0x0
000000000070df8c	bl	__ZN11MstSecurityC1EPKcS1_
000000000070df90	bl	__ZN11MstSecurity17EncryptedBlobSizeEv
000000000070df94	sxtw	x1, w0
000000000070df98	add	x0, sp, #0x30
000000000070df9c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2Em
000000000070dfa0	ldp	x21, x22, [sp, #0x30]
000000000070dfa4	bl	__ZN11MstSecurity17EncryptedBlobSizeEv
000000000070dfa8	cmp	x21, x22
000000000070dfac	csel	x1, xzr, x21, eq
000000000070dfb0	sxtw	x2, w0
000000000070dfb4	mov	x0, x19
000000000070dfb8	mov	w3, #0x20
000000000070dfbc	mov	x4, #0x0
000000000070dfc0	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
000000000070dfc4	ldp	x8, x9, [sp, #0x30]
000000000070dfc8	cmp	x8, x9
000000000070dfcc	csel	x1, xzr, x8, eq
000000000070dfd0	mov	x0, sp
000000000070dfd4	bl	__ZN11MstSecurity12LoadFromBlobEPKv
000000000070dfd8	mov	x0, sp
000000000070dfdc	bl	__ZNK11MstSecurity9IsPresentEv
000000000070dfe0	cbz	w0, 0x70e05c
000000000070dfe4	add	x8, sp, #0x10
000000000070dfe8	mov	x0, sp
000000000070dfec	bl	__ZNK11MstSecurity11GetUsernameEv
000000000070dff0	add	x21, x19, #0x120
000000000070dff4	ldrsb	w8, [x19, #0x137]
000000000070dff8	tbz	w8, #0x1f, 0x70e004
000000000070dffc	ldr	x0, [x21]
000000000070e000	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e004	ldr	q0, [sp, #0x10]
000000000070e008	str	q0, [x21]
000000000070e00c	ldr	x8, [sp, #0x20]
000000000070e010	str	x8, [x21, #0x10]
000000000070e014	mov	x0, sp
000000000070e018	mov	x1, x20
000000000070e01c	bl	__ZNK11MstSecurityeqERKS_
000000000070e020	tbnz	w0, #0x0, 0x70e05c
000000000070e024	mov	x0, x19
000000000070e028	bl	__ZN9MolDBFile10Close_mdbfEv
000000000070e02c	adrp	x1, 578 ; 0x950000
000000000070e030	add	x1, x1, #0x8e5 ; literal pool for: "Molecule files (.mst/.msi) are password-protected"
000000000070e034	add	x0, sp, #0x10
000000000070e038	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070e03c	add	x1, sp, #0x10
000000000070e040	mov	w0, #0xb7e
000000000070e044	mov	w2, #0x0
000000000070e048	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
000000000070e04c	ldrsb	w8, [sp, #0x27]
000000000070e050	tbz	w8, #0x1f, 0x70e05c
000000000070e054	ldr	x0, [sp, #0x10]
000000000070e058	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e05c	ldr	x0, [sp, #0x30]
000000000070e060	cbz	x0, 0x70e06c
000000000070e064	str	x0, [sp, #0x38]
000000000070e068	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e06c	mov	x0, sp
000000000070e070	bl	__ZN11MstSecurityD1Ev
000000000070e074	b	0x70e084
000000000070e078	ldr	x8, [x19, #0x120]
000000000070e07c	strb	wzr, [x8]
000000000070e080	str	xzr, [x19, #0x128]
000000000070e084	ldp	x29, x30, [sp, #0x70]
000000000070e088	ldp	x20, x19, [sp, #0x60]
000000000070e08c	ldp	x22, x21, [sp, #0x50]
000000000070e090	add	sp, sp, #0x80
000000000070e094	ret
000000000070e098	mov	x19, x0
000000000070e09c	ldrsb	w8, [sp, #0x27]
000000000070e0a0	tbz	w8, #0x1f, 0x70e0f4
000000000070e0a4	ldr	x0, [sp, #0x10]
000000000070e0a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e0ac	b	0x70e0f4
000000000070e0b0	b	0x70e0f0
000000000070e0b4	b	0x70e0f0
000000000070e0b8	mov	x19, x0
000000000070e0bc	b	0x70e104
000000000070e0c0	mov	x19, x0
000000000070e0c4	ldrsb	w8, [sp, #0x47]
000000000070e0c8	tbz	w8, #0x1f, 0x70e0dc
000000000070e0cc	ldr	x0, [sp, #0x30]
000000000070e0d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e0d4	b	0x70e0dc
000000000070e0d8	mov	x19, x0
000000000070e0dc	ldrsb	w8, [sp, #0x27]
000000000070e0e0	tbz	w8, #0x1f, 0x70e10c
000000000070e0e4	ldr	x0, [sp, #0x10]
000000000070e0e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e0ec	b	0x70e10c
000000000070e0f0	mov	x19, x0
000000000070e0f4	ldr	x0, [sp, #0x30]
000000000070e0f8	cbz	x0, 0x70e104
000000000070e0fc	str	x0, [sp, #0x38]
000000000070e100	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070e104	mov	x0, sp
000000000070e108	bl	__ZN11MstSecurityD1Ev
000000000070e10c	mov	x0, x19
000000000070e110	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mstfile::GetMst(long long, unsigned int, MolStg const*&, ccErr**) const`

- **符号原名**：`__ZNK7Mstfile6GetMstExjRPK6MolStgPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：182 行

```asm
000000000070f010	sub	sp, sp, #0x80
000000000070f014	stp	x26, x25, [sp, #0x30]
000000000070f018	stp	x24, x23, [sp, #0x40]
000000000070f01c	stp	x22, x21, [sp, #0x50]
000000000070f020	stp	x20, x19, [sp, #0x60]
000000000070f024	stp	x29, x30, [sp, #0x70]
000000000070f028	add	x29, sp, #0x70
000000000070f02c	mov	x19, x4
000000000070f030	mov	x21, x3
000000000070f034	mov	x23, x2
000000000070f038	mov	x22, x1
000000000070f03c	mov	x20, x0
000000000070f040	cbz	w2, 0x70f05c
000000000070f044	ldr	x8, [x20, #0xa0]
000000000070f048	cmp	x8, x22
000000000070f04c	b.ne	0x70f05c
000000000070f050	ldr	x8, [x20, #0x90]
000000000070f054	str	x8, [x21]
000000000070f058	b	0x70f0ac
000000000070f05c	str	xzr, [x20, #0xa0]
000000000070f060	str	xzr, [x21]
000000000070f064	cbz	w23, 0x70f0ac
000000000070f068	cmn	x22, #0x1
000000000070f06c	b.eq	0x70f080
000000000070f070	mov	x0, x20
000000000070f074	bl	__ZNK7Mstfile10HeaderSizeEv
000000000070f078	cmp	x0, x22
000000000070f07c	b.le	0x70f0d0
000000000070f080	mov	w0, #0x60
000000000070f084	bl	0x889298 ; symbol stub for: __Znwm
000000000070f088	mov	x21, x0
000000000070f08c	ldrsb	w8, [x20, #0x47]
000000000070f090	tbnz	w8, #0x1f, 0x70f138
000000000070f094	add	x8, x20, #0x30
000000000070f098	ldr	q0, [x8]
000000000070f09c	str	q0, [sp, #0x10]
000000000070f0a0	ldr	x8, [x8, #0x10]
000000000070f0a4	str	x8, [sp, #0x20]
000000000070f0a8	b	0x70f144
000000000070f0ac	mov	w19, #0x1
000000000070f0b0	mov	x0, x19
000000000070f0b4	ldp	x29, x30, [sp, #0x70]
000000000070f0b8	ldp	x20, x19, [sp, #0x60]
000000000070f0bc	ldp	x22, x21, [sp, #0x50]
000000000070f0c0	ldp	x24, x23, [sp, #0x40]
000000000070f0c4	ldp	x26, x25, [sp, #0x30]
000000000070f0c8	add	sp, sp, #0x80
000000000070f0cc	ret
000000000070f0d0	mov	x0, x20
000000000070f0d4	mov	x1, x22
000000000070f0d8	bl	__ZNK9MolDBFile4SeekEx
000000000070f0dc	mov	w25, w23
000000000070f0e0	mov	x0, x20
000000000070f0e4	mov	x1, x25
000000000070f0e8	bl	__ZNK7Mstfile6GetBufEm
000000000070f0ec	mov	x24, x0
000000000070f0f0	mov	x0, x20
000000000070f0f4	mov	x1, x24
000000000070f0f8	mov	x2, x25
000000000070f0fc	mov	w3, #0x10
000000000070f100	mov	x4, #0x0
000000000070f104	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
000000000070f108	tbz	w0, #0x0, 0x70f198
000000000070f10c	str	xzr, [sp, #0x8]
000000000070f110	ldr	x0, [x20, #0x90]
000000000070f114	ldrh	w3, [x20, #0x48]
000000000070f118	add	x5, sp, #0x8
000000000070f11c	mov	x1, x24
000000000070f120	mov	x2, x23
000000000070f124	mov	w4, #0x0
000000000070f128	bl	__ZN6MolStg15UnpackStructureEPKciiiPP5ccErr
000000000070f12c	tbz	w0, #0x0, 0x70f1c4
000000000070f130	str	x22, [x20, #0xa0]
000000000070f134	b	0x70f050
000000000070f138	ldp	x1, x2, [x20, #0x30]
000000000070f13c	add	x0, sp, #0x10
000000000070f140	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000070f144	ldrsb	w8, [sp, #0x27]
000000000070f148	ldr	x9, [sp, #0x10]
000000000070f14c	cmp	w8, #0x0
000000000070f150	add	x8, sp, #0x10
000000000070f154	csel	x8, x9, x8, lt
000000000070f158	mov	w20, #0x1
000000000070f15c	str	x8, [sp]
000000000070f160	adrp	x1, 577 ; 0x950000
000000000070f164	add	x1, x1, #0x91a ; literal pool for: "File is corrupted: %s"
000000000070f168	mov	x0, x21
000000000070f16c	bl	__ZN5ccErrC1EPKcz
000000000070f170	mov	w20, #0x0
000000000070f174	mov	x0, x19
000000000070f178	mov	x1, x21
000000000070f17c	bl	__Z6SetFREPP5ccErrS0_
000000000070f180	mov	x19, x0
000000000070f184	ldrsb	w8, [sp, #0x27]
000000000070f188	tbz	w8, #0x1f, 0x70f0b0
000000000070f18c	ldr	x0, [sp, #0x10]
000000000070f190	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070f194	b	0x70f0b0
000000000070f198	mov	w0, #0x60
000000000070f19c	bl	0x889298 ; symbol stub for: __Znwm
000000000070f1a0	mov	x21, x0
000000000070f1a4	ldrsb	w8, [x20, #0x47]
000000000070f1a8	tbnz	w8, #0x1f, 0x70f1e8
000000000070f1ac	add	x8, x20, #0x30
000000000070f1b0	ldr	q0, [x8]
000000000070f1b4	str	q0, [sp, #0x10]
000000000070f1b8	ldr	x8, [x8, #0x10]
000000000070f1bc	str	x8, [sp, #0x20]
000000000070f1c0	b	0x70f1f4
000000000070f1c4	ldr	x21, [sp, #0x8]
000000000070f1c8	ldrsb	w8, [x20, #0x47]
000000000070f1cc	tbnz	w8, #0x1f, 0x70f234
000000000070f1d0	add	x8, x20, #0x30
000000000070f1d4	ldr	q0, [x8]
000000000070f1d8	str	q0, [sp, #0x10]
000000000070f1dc	ldr	x8, [x8, #0x10]
000000000070f1e0	str	x8, [sp, #0x20]
000000000070f1e4	b	0x70f240
000000000070f1e8	ldp	x1, x2, [x20, #0x30]
000000000070f1ec	add	x0, sp, #0x10
000000000070f1f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000070f1f4	ldrsb	w8, [sp, #0x27]
000000000070f1f8	ldr	x9, [sp, #0x10]
000000000070f1fc	cmp	w8, #0x0
000000000070f200	add	x8, sp, #0x10
000000000070f204	csel	x8, x9, x8, lt
000000000070f208	mov	w20, #0x1
000000000070f20c	str	x8, [sp]
000000000070f210	adrp	x1, 577 ; 0x950000
000000000070f214	add	x1, x1, #0x930 ; literal pool for: "Unexpected end of file: %s"
000000000070f218	mov	x0, x21
000000000070f21c	bl	__ZN5ccErrC1EPKcz
000000000070f220	mov	w20, #0x0
000000000070f224	mov	x0, x19
000000000070f228	mov	x1, x21
000000000070f22c	bl	__Z6SetFREPP5ccErrS0_
000000000070f230	b	0x70f180
000000000070f234	ldp	x1, x2, [x20, #0x30]
000000000070f238	add	x0, sp, #0x10
000000000070f23c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000070f240	ldrsb	w8, [sp, #0x27]
000000000070f244	ldr	x9, [sp, #0x10]
000000000070f248	cmp	w8, #0x0
000000000070f24c	add	x8, sp, #0x10
000000000070f250	csel	x8, x9, x8, lt
000000000070f254	str	x8, [sp]
000000000070f258	mov	x0, x21
000000000070f25c	mov	w1, #0x7da
000000000070f260	bl	__ZN5ccErr5ChainEiz
000000000070f264	mov	x8, x0
000000000070f268	str	x0, [sp, #0x8]
000000000070f26c	ldrsb	w9, [sp, #0x27]
000000000070f270	tbz	w9, #0x1f, 0x70f280
000000000070f274	ldr	x0, [sp, #0x10]
000000000070f278	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070f27c	ldr	x8, [sp, #0x8]
000000000070f280	mov	x0, x19
000000000070f284	mov	x1, x8
000000000070f288	bl	__Z6SetFREPP5ccErrS0_
000000000070f28c	mov	x19, x0
000000000070f290	b	0x70f0b0
000000000070f294	b	0x70f2ac
000000000070f298	mov	x19, x0
000000000070f29c	ldrsb	w8, [sp, #0x27]
000000000070f2a0	tbz	w8, #0x1f, 0x70f2e0
000000000070f2a4	ldr	x0, [sp, #0x10]
000000000070f2a8	b	0x70f2dc
000000000070f2ac	mov	x19, x0
000000000070f2b0	b	0x70f2d8
000000000070f2b4	b	0x70f2b8
000000000070f2b8	mov	x19, x0
000000000070f2bc	ldrsb	w8, [sp, #0x27]
000000000070f2c0	tbz	w8, #0x1f, 0x70f2d4
000000000070f2c4	ldr	x0, [sp, #0x10]
000000000070f2c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070f2cc	tbz	w20, #0x0, 0x70f2e0
000000000070f2d0	b	0x70f2d8
000000000070f2d4	cbz	w20, 0x70f2e0
000000000070f2d8	mov	x0, x21
000000000070f2dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070f2e0	mov	x0, x19
000000000070f2e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mstfile::Create_mdbf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short)`

- **符号原名**：`__ZN7Mstfile11Create_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
000000000070e570	sub	sp, sp, #0x50
000000000070e574	stp	x22, x21, [sp, #0x20]
000000000070e578	stp	x20, x19, [sp, #0x30]
000000000070e57c	stp	x29, x30, [sp, #0x40]
000000000070e580	add	x29, sp, #0x40
000000000070e584	mov	x19, x0
000000000070e588	str	xzr, [x0, #0xa0]
000000000070e58c	bl	__ZN9MolDBFile11Create_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt
000000000070e590	adrp	x1, 578 ; 0x950000
000000000070e594	add	x1, x1, #0x917 ; literal pool for: "$V"
000000000070e598	mov	x0, x19
000000000070e59c	mov	w2, #0x2
000000000070e5a0	mov	w3, #0x1
000000000070e5a4	bl	__ZN9MolDBFile8mstWriteEPKvxb
000000000070e5a8	add	x1, x19, #0x48
000000000070e5ac	mov	x0, x19
000000000070e5b0	mov	w2, #0x2
000000000070e5b4	mov	w3, #0x1
000000000070e5b8	bl	__ZN9MolDBFile8mstWriteEPKvxb
000000000070e5bc	add	x0, x19, #0xb0
000000000070e5c0	bl	__ZN7Mstfile10Parameters10InitializeEv
000000000070e5c4	ldrh	w20, [x19, #0x48]
000000000070e5c8	bl	__Z27GetKCCMstVersionLatestMajorv
000000000070e5cc	adrp	x8, 743 ; 0x9f5000
000000000070e5d0	add	x8, x8, #0xe30
000000000070e5d4	ldrh	w8, [x8]
000000000070e5d8	mov	w9, #0x63
000000000070e5dc	cmp	w0, w20
000000000070e5e0	csel	w8, w8, w9, eq
000000000070e5e4	mov	x1, x19
000000000070e5e8	strh	w8, [x1, #0x88]!
000000000070e5ec	ldrh	w8, [x19, #0x48]
000000000070e5f0	cmp	w8, #0xf
000000000070e5f4	b.lo	0x70e6c4
000000000070e5f8	mov	x0, x19
000000000070e5fc	mov	w2, #0x2
000000000070e600	mov	w3, #0x1
000000000070e604	bl	__ZN9MolDBFile8mstWriteEPKvxb
000000000070e608	str	wzr, [x19, #0x100]
000000000070e60c	strb	wzr, [x19, #0x104]
000000000070e610	str	xzr, [x19, #0xc8]
000000000070e614	ldrsb	w8, [x19, #0xe7]
000000000070e618	tbnz	w8, #0x1f, 0x70e628
000000000070e61c	strb	wzr, [x19, #0xd0]
000000000070e620	strb	wzr, [x19, #0xe7]
000000000070e624	b	0x70e634
000000000070e628	ldr	x8, [x19, #0xd0]
000000000070e62c	strb	wzr, [x8]
000000000070e630	str	xzr, [x19, #0xd8]
000000000070e634	ldp	x22, x20, [x19, #0x108]
000000000070e638	cmp	x20, x22
000000000070e63c	b.eq	0x70e65c
000000000070e640	add	x21, x19, #0x118
000000000070e644	sub	x20, x20, #0x40
000000000070e648	mov	x0, x21
000000000070e64c	mov	x1, x20
000000000070e650	bl	__ZNSt3__19allocatorIN7Mstfile10Parameters11UpgradeDataEE7destroyB8ue170006EPS3_
000000000070e654	cmp	x20, x22
000000000070e658	b.ne	0x70e644
000000000070e65c	str	x22, [x19, #0x110]
000000000070e660	mov	x0, #0x0
000000000070e664	bl	0x889c4c ; symbol stub for: _time
000000000070e668	str	x0, [sp, #0x18]
000000000070e66c	add	x0, sp, #0x8
000000000070e670	add	x1, sp, #0x18
000000000070e674	bl	__ZN13csCompactTime4LoadERKl
000000000070e678	ldr	w8, [sp, #0x8]
000000000070e67c	str	w8, [x19, #0xc8]
000000000070e680	ldrh	w8, [x19, #0x48]
000000000070e684	mov	w9, #0x64
000000000070e688	ldrh	w10, [x19, #0x88]
000000000070e68c	madd	w8, w8, w9, w10
000000000070e690	strh	w8, [x19, #0xce]
000000000070e694	strh	w8, [x19, #0xcc]
000000000070e698	mov	x0, x19
000000000070e69c	bl	__ZN7Mstfile18WriteMstParametersEv
000000000070e6a0	add	x0, sp, #0x8
000000000070e6a4	mov	x1, #0x0
000000000070e6a8	mov	x2, #0x0
000000000070e6ac	bl	__ZN11MstSecurityC1EPKcS1_
000000000070e6b0	add	x1, sp, #0x8
000000000070e6b4	mov	x0, x19
000000000070e6b8	bl	__ZN7Mstfile14SetMstSecurityERK11MstSecurity
000000000070e6bc	add	x0, sp, #0x8
000000000070e6c0	bl	__ZN11MstSecurityD1Ev
000000000070e6c4	ldp	x29, x30, [sp, #0x40]
000000000070e6c8	ldp	x20, x19, [sp, #0x30]
000000000070e6cc	ldp	x22, x21, [sp, #0x20]
000000000070e6d0	add	sp, sp, #0x50
000000000070e6d4	ret
000000000070e6d8	mov	x19, x0
000000000070e6dc	add	x0, sp, #0x8
000000000070e6e0	bl	__ZN11MstSecurityD1Ev
000000000070e6e4	mov	x0, x19
000000000070e6e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mstfile::GetBuf(unsigned long) const`

- **符号原名**：`__ZNK7Mstfile6GetBufEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
000000000070f2e8	sub	sp, sp, #0x50
000000000070f2ec	stp	x20, x19, [sp, #0x30]
000000000070f2f0	stp	x29, x30, [sp, #0x40]
000000000070f2f4	add	x29, sp, #0x40
000000000070f2f8	mov	x19, x0
000000000070f2fc	ldr	x8, [x0, #0xa8]
000000000070f300	cmp	x8, x1
000000000070f304	b.hs	0x70f33c
000000000070f308	mov	x20, x1
000000000070f30c	mov	w8, #0x9681
000000000070f310	movk	w8, #0x98, lsl #16
000000000070f314	cmp	x1, x8
000000000070f318	b.lo	0x70f39c
000000000070f31c	ldrsb	w8, [x19, #0x47]
000000000070f320	tbnz	w8, #0x1f, 0x70f344
000000000070f324	add	x8, x19, #0x30
000000000070f328	ldr	q0, [x8]
000000000070f32c	str	q0, [sp]
000000000070f330	ldr	x8, [x8, #0x10]
000000000070f334	str	x8, [sp, #0x10]
000000000070f338	b	0x70f350
000000000070f33c	ldr	x0, [x19, #0x98]
000000000070f340	b	0x70f3b8
000000000070f344	ldp	x1, x2, [x19, #0x30]
000000000070f348	mov	x0, sp
000000000070f34c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000070f350	ldrsb	w8, [sp, #0x17]
000000000070f354	ldr	x9, [sp]
000000000070f358	cmp	w8, #0x0
000000000070f35c	mov	x8, sp
000000000070f360	csel	x1, x9, x8, lt
000000000070f364	add	x0, sp, #0x18
000000000070f368	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070f36c	add	x1, sp, #0x18
000000000070f370	mov	w0, #0xb79
000000000070f374	mov	w2, #0x0
000000000070f378	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
000000000070f37c	ldrsb	w8, [sp, #0x2f]
000000000070f380	tbz	w8, #0x1f, 0x70f38c
000000000070f384	ldr	x0, [sp, #0x18]
000000000070f388	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070f38c	ldrsb	w8, [sp, #0x17]
000000000070f390	tbz	w8, #0x1f, 0x70f39c
000000000070f394	ldr	x0, [sp]
000000000070f398	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070f39c	ldr	x0, [x19, #0x98]
000000000070f3a0	cbz	x0, 0x70f3a8
000000000070f3a4	bl	0x889274 ; symbol stub for: __ZdaPv
000000000070f3a8	add	x0, x20, #0x1f4
000000000070f3ac	str	x0, [x19, #0xa8]
000000000070f3b0	bl	0x88928c ; symbol stub for: __Znam
000000000070f3b4	str	x0, [x19, #0x98]
000000000070f3b8	ldp	x29, x30, [sp, #0x40]
000000000070f3bc	ldp	x20, x19, [sp, #0x30]
000000000070f3c0	add	sp, sp, #0x50
000000000070f3c4	ret
000000000070f3c8	mov	x19, x0
000000000070f3cc	ldrsb	w8, [sp, #0x2f]
000000000070f3d0	tbz	w8, #0x1f, 0x70f3e4
000000000070f3d4	ldr	x0, [sp, #0x18]
000000000070f3d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070f3dc	b	0x70f3e4
000000000070f3e0	mov	x19, x0
000000000070f3e4	ldrsb	w8, [sp, #0x17]
000000000070f3e8	tbz	w8, #0x1f, 0x70f3f4
000000000070f3ec	ldr	x0, [sp]
000000000070f3f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070f3f4	mov	x0, x19
000000000070f3f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mstfile::Parameters::Parameters(Mstfile::Parameters const&)`

- **符号原名**：`__ZN7Mstfile10ParametersC1ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
0000000000027f90	stp	x22, x21, [sp, #-0x30]!
0000000000027f94	stp	x20, x19, [sp, #0x10]
0000000000027f98	stp	x29, x30, [sp, #0x20]
0000000000027f9c	add	x29, sp, #0x20
0000000000027fa0	mov	x21, x1
0000000000027fa4	mov	x20, x0
0000000000027fa8	ldr	q0, [x1]
0000000000027fac	ldr	w8, [x1, #0x10]
0000000000027fb0	str	w8, [x0, #0x10]
0000000000027fb4	str	q0, [x0]
0000000000027fb8	ldr	x8, [x1, #0x18]
0000000000027fbc	str	x8, [x0, #0x18]
0000000000027fc0	add	x19, x0, #0x20
0000000000027fc4	ldrsb	w8, [x1, #0x37]
0000000000027fc8	tbnz	w8, #0x1f, 0x27fe4
0000000000027fcc	add	x8, x21, #0x20
0000000000027fd0	ldr	q0, [x8]
0000000000027fd4	ldr	x8, [x8, #0x10]
0000000000027fd8	str	x8, [x19, #0x10]
0000000000027fdc	str	q0, [x19]
0000000000027fe0	b	0x27ff0
0000000000027fe4	ldp	x1, x2, [x21, #0x20]
0000000000027fe8	mov	x0, x19
0000000000027fec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000027ff0	add	x22, x20, #0x38
0000000000027ff4	ldrsb	w8, [x21, #0x4f]
0000000000027ff8	tbnz	w8, #0x1f, 0x28014
0000000000027ffc	add	x8, x21, #0x38
0000000000028000	ldr	q0, [x8]
0000000000028004	ldr	x8, [x8, #0x10]
0000000000028008	str	x8, [x22, #0x10]
000000000002800c	str	q0, [x22]
0000000000028010	b	0x28020
0000000000028014	ldp	x1, x2, [x21, #0x38]
0000000000028018	mov	x0, x22
000000000002801c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000028020	ldr	w8, [x21, #0x50]
0000000000028024	ldrb	w9, [x21, #0x54]
0000000000028028	mov	x0, x20
000000000002802c	str	xzr, [x0, #0x58]!
0000000000028030	sturb	w9, [x0, #-0x4]
0000000000028034	stur	w8, [x0, #-0x8]
0000000000028038	stp	xzr, xzr, [x0, #0x8]
000000000002803c	ldp	x1, x2, [x21, #0x58]
0000000000028040	sub	x8, x2, x1
0000000000028044	asr	x3, x8, #6
0000000000028048	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000002804c	mov	x0, x20
0000000000028050	ldp	x29, x30, [sp, #0x20]
0000000000028054	ldp	x20, x19, [sp, #0x10]
0000000000028058	ldp	x22, x21, [sp], #0x30
000000000002805c	ret
0000000000028060	mov	x21, x0
0000000000028064	b	0x2807c
0000000000028068	mov	x21, x0
000000000002806c	ldrsb	w8, [x20, #0x4f]
0000000000028070	tbz	w8, #0x1f, 0x2807c
0000000000028074	ldr	x0, [x22]
0000000000028078	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002807c	ldrsb	w8, [x20, #0x37]
0000000000028080	tbz	w8, #0x1f, 0x2808c
0000000000028084	ldr	x0, [x19]
0000000000028088	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002808c	mov	x0, x21
0000000000028090	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mstfile::Mstfile()`

- **符号原名**：`__ZN7MstfileC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
000000000070dc88	stp	x22, x21, [sp, #-0x30]!
000000000070dc8c	stp	x20, x19, [sp, #0x10]
000000000070dc90	stp	x29, x30, [sp, #0x20]
000000000070dc94	add	x29, sp, #0x20
000000000070dc98	mov	x19, x0
000000000070dc9c	bl	__ZN9MolDBFileC2Ev
000000000070dca0	adrp	x8, 714 ; 0x9d7000
000000000070dca4	add	x8, x8, #0x218
000000000070dca8	str	x8, [x0]
000000000070dcac	strh	wzr, [x0, #0x88]
000000000070dcb0	mov	w0, #0x828
000000000070dcb4	bl	0x889298 ; symbol stub for: __Znwm
000000000070dcb8	mov	x20, x0
000000000070dcbc	bl	__ZN6MolStgC1Ev
000000000070dcc0	str	x20, [x19, #0x90]
000000000070dcc4	mov	w0, #0x1f40
000000000070dcc8	bl	0x88928c ; symbol stub for: __Znam
000000000070dccc	str	x0, [x19, #0x98]
000000000070dcd0	adrp	x8, 607 ; 0x96c000
000000000070dcd4	ldr	q0, [x8, #0x210]
000000000070dcd8	mov	x8, x19
000000000070dcdc	strh	wzr, [x8, #0xb0]!
000000000070dce0	str	q0, [x19, #0xa0]
000000000070dce4	movi.2d	v0, #0000000000000000
000000000070dce8	stur	q0, [x19, #0xc8]
000000000070dcec	stur	q0, [x19, #0xd8]
000000000070dcf0	stur	q0, [x19, #0xe8]
000000000070dcf4	stur	q0, [x19, #0xf5]
000000000070dcf8	stur	xzr, [x19, #0xbc]
000000000070dcfc	stur	xzr, [x19, #0xb4]
000000000070dd00	stur	q0, [x8, #0x58]
000000000070dd04	stur	q0, [x8, #0x68]
000000000070dd08	stur	q0, [x8, #0x78]
000000000070dd0c	mov	x0, x19
000000000070dd10	ldp	x29, x30, [sp, #0x20]
000000000070dd14	ldp	x20, x19, [sp, #0x10]
000000000070dd18	ldp	x22, x21, [sp], #0x30
000000000070dd1c	ret
000000000070dd20	mov	x21, x0
000000000070dd24	mov	x0, x20
000000000070dd28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070dd2c	b	0x70dd34
000000000070dd30	mov	x21, x0
000000000070dd34	mov	x0, x19
000000000070dd38	bl	__ZN9MolDBFileD2Ev
000000000070dd3c	mov	x0, x21
000000000070dd40	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mstfile::Parameters::UpgradeData* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<Mstfile::Parameters::UpgradeData>, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*>(std::__1::allocator<Mstfile::Parameters::UpgradeData>&, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*)`

- **符号原名**：`__ZNSt3__142__uninitialized_allocator_move_if_noexceptB8ue170006INS_9allocatorIN7Mstfile10Parameters11UpgradeDataEEEPS4_S6_S6_EET2_RT_T0_T1_S7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000002df8c	sub	sp, sp, #0x50
000000000002df90	stp	x20, x19, [sp, #0x30]
000000000002df94	stp	x29, x30, [sp, #0x40]
000000000002df98	add	x29, sp, #0x40
000000000002df9c	mov	x19, x3
000000000002dfa0	stur	x3, [x29, #-0x18]
000000000002dfa4	str	x3, [sp, #0x20]
000000000002dfa8	add	x8, sp, #0x20
000000000002dfac	stp	x0, x8, [sp]
000000000002dfb0	sub	x8, x29, #0x18
000000000002dfb4	str	x8, [sp, #0x10]
000000000002dfb8	cmp	x1, x2
000000000002dfbc	b.eq	0x2e01c
000000000002dfc0	ldr	x8, [x1]
000000000002dfc4	str	x8, [x19]
000000000002dfc8	ldur	q0, [x1, #0x8]
000000000002dfcc	ldr	x8, [x1, #0x18]
000000000002dfd0	str	x8, [x19, #0x18]
000000000002dfd4	stur	q0, [x19, #0x8]
000000000002dfd8	stp	xzr, xzr, [x1, #0x10]
000000000002dfdc	str	xzr, [x1, #0x8]
000000000002dfe0	ldr	q0, [x1, #0x20]
000000000002dfe4	ldr	x8, [x1, #0x30]
000000000002dfe8	str	x8, [x19, #0x30]
000000000002dfec	str	q0, [x19, #0x20]
000000000002dff0	stp	xzr, xzr, [x1, #0x28]
000000000002dff4	str	xzr, [x1, #0x20]
000000000002dff8	ldr	w8, [x1, #0x38]
000000000002dffc	ldrb	w9, [x1, #0x3c]
000000000002e000	strb	w9, [x19, #0x3c]
000000000002e004	str	w8, [x19, #0x38]
000000000002e008	add	x19, x19, #0x40
000000000002e00c	add	x1, x1, #0x40
000000000002e010	cmp	x1, x2
000000000002e014	b.ne	0x2dfc0
000000000002e018	stur	x19, [x29, #-0x18]
000000000002e01c	mov	w8, #0x1
000000000002e020	strb	w8, [sp, #0x18]
000000000002e024	mov	x0, sp
000000000002e028	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN7Mstfile10Parameters11UpgradeDataEEEPS5_EEED2B8ue170006Ev
000000000002e02c	mov	x0, x19
000000000002e030	ldp	x29, x30, [sp, #0x40]
000000000002e034	ldp	x20, x19, [sp, #0x30]
000000000002e038	add	sp, sp, #0x50
000000000002e03c	ret
```

### `Mstfile::Parameters::UpgradeData* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<Mstfile::Parameters::UpgradeData>, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*>(std::__1::allocator<Mstfile::Parameters::UpgradeData>&, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*, Mstfile::Parameters::UpgradeData*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN7Mstfile10Parameters11UpgradeDataEEEPS4_S6_S6_EET2_RT_T0_T1_S7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000002d6f4	sub	sp, sp, #0x60
000000000002d6f8	stp	x22, x21, [sp, #0x30]
000000000002d6fc	stp	x20, x19, [sp, #0x40]
000000000002d700	stp	x29, x30, [sp, #0x50]
000000000002d704	add	x29, sp, #0x50
000000000002d708	mov	x19, x3
000000000002d70c	stp	x3, x3, [sp, #0x20]
000000000002d710	add	x8, sp, #0x20
000000000002d714	stp	x0, x8, [sp]
000000000002d718	add	x8, sp, #0x28
000000000002d71c	str	x8, [sp, #0x10]
000000000002d720	strb	wzr, [sp, #0x18]
000000000002d724	cmp	x1, x2
000000000002d728	b.eq	0x2d760
000000000002d72c	mov	x20, x2
000000000002d730	mov	x21, x1
000000000002d734	mov	x22, x0
000000000002d738	mov	x0, x22
000000000002d73c	mov	x1, x19
000000000002d740	mov	x2, x21
000000000002d744	bl	__ZNSt3__19allocatorIN7Mstfile10Parameters11UpgradeDataEE9constructB8ue170006IS3_JRS3_EEEvPT_DpOT0_
000000000002d748	add	x21, x21, #0x40
000000000002d74c	ldr	x8, [sp, #0x28]
000000000002d750	add	x19, x8, #0x40
000000000002d754	str	x19, [sp, #0x28]
000000000002d758	cmp	x21, x20
000000000002d75c	b.ne	0x2d738
000000000002d760	mov	w8, #0x1
000000000002d764	strb	w8, [sp, #0x18]
000000000002d768	mov	x0, sp
000000000002d76c	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN7Mstfile10Parameters11UpgradeDataEEEPS5_EEED2B8ue170006Ev
000000000002d770	mov	x0, x19
000000000002d774	ldp	x29, x30, [sp, #0x50]
000000000002d778	ldp	x20, x19, [sp, #0x40]
000000000002d77c	ldp	x22, x21, [sp, #0x30]
000000000002d780	add	sp, sp, #0x60
000000000002d784	ret
000000000002d788	mov	x19, x0
000000000002d78c	mov	x0, sp
000000000002d790	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN7Mstfile10Parameters11UpgradeDataEEEPS5_EEED2B8ue170006Ev
000000000002d794	mov	x0, x19
000000000002d798	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mstfile::Parameters::Initialize()`

- **符号原名**：`__ZN7Mstfile10Parameters10InitializeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
000000000070e114	stp	x22, x21, [sp, #-0x30]!
000000000070e118	stp	x20, x19, [sp, #0x10]
000000000070e11c	stp	x29, x30, [sp, #0x20]
000000000070e120	add	x29, sp, #0x20
000000000070e124	mov	x19, x0
000000000070e128	strh	wzr, [x0]
000000000070e12c	str	wzr, [x0, #0x4]
000000000070e130	bl	__Z6ccGlobv
000000000070e134	bl	__ZNK9ccGlobals33GetCurrentTautomerFlagsAndVersionEv
000000000070e138	and	w8, w0, #0xff
000000000070e13c	stp	wzr, wzr, [x19, #0xc]
000000000070e140	str	w8, [x19, #0x8]
000000000070e144	str	wzr, [x19, #0x50]
000000000070e148	strb	wzr, [x19, #0x54]
000000000070e14c	str	xzr, [x19, #0x18]
000000000070e150	ldrsb	w8, [x19, #0x37]
000000000070e154	tbnz	w8, #0x1f, 0x70e164
000000000070e158	strb	wzr, [x19, #0x20]
000000000070e15c	strb	wzr, [x19, #0x37]
000000000070e160	b	0x70e170
000000000070e164	ldr	x8, [x19, #0x20]
000000000070e168	strb	wzr, [x8]
000000000070e16c	str	xzr, [x19, #0x28]
000000000070e170	ldp	x22, x20, [x19, #0x58]
000000000070e174	cmp	x20, x22
000000000070e178	b.eq	0x70e198
000000000070e17c	add	x21, x19, #0x68
000000000070e180	sub	x20, x20, #0x40
000000000070e184	mov	x0, x21
000000000070e188	mov	x1, x20
000000000070e18c	bl	__ZNSt3__19allocatorIN7Mstfile10Parameters11UpgradeDataEE7destroyB8ue170006EPS3_
000000000070e190	cmp	x20, x22
000000000070e194	b.ne	0x70e180
000000000070e198	str	x22, [x19, #0x60]
000000000070e19c	ldp	x29, x30, [sp, #0x20]
000000000070e1a0	ldp	x20, x19, [sp, #0x10]
000000000070e1a4	ldp	x22, x21, [sp], #0x30
000000000070e1a8	ret
```

### `Mstfile::~Mstfile()`

- **符号原名**：`__ZN7MstfileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000070dd48	sub	sp, sp, #0x30
000000000070dd4c	stp	x20, x19, [sp, #0x10]
000000000070dd50	stp	x29, x30, [sp, #0x20]
000000000070dd54	add	x29, sp, #0x20
000000000070dd58	mov	x19, x0
000000000070dd5c	adrp	x8, 714 ; 0x9d7000
000000000070dd60	add	x8, x8, #0x218
000000000070dd64	str	x8, [x0]
000000000070dd68	ldr	x0, [x0, #0x98]
000000000070dd6c	cbz	x0, 0x70dd74
000000000070dd70	bl	0x889274 ; symbol stub for: __ZdaPv
000000000070dd74	add	x0, x19, #0x90
000000000070dd78	bl	__Z13DeleteAndNullI6MolStgEvRPT_
000000000070dd7c	ldrsb	w8, [x19, #0x137]
000000000070dd80	tbz	w8, #0x1f, 0x70dd8c
000000000070dd84	ldr	x0, [x19, #0x120]
000000000070dd88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070dd8c	add	x8, x19, #0x108
000000000070dd90	str	x8, [sp, #0x8]
000000000070dd94	add	x0, sp, #0x8
000000000070dd98	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
000000000070dd9c	ldrsb	w8, [x19, #0xff]
000000000070dda0	tbz	w8, #0x1f, 0x70ddac
000000000070dda4	ldr	x0, [x19, #0xe8]
000000000070dda8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070ddac	ldrsb	w8, [x19, #0xe7]
000000000070ddb0	tbz	w8, #0x1f, 0x70ddbc
000000000070ddb4	ldr	x0, [x19, #0xd0]
000000000070ddb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070ddbc	mov	x0, x19
000000000070ddc0	bl	__ZN9MolDBFileD2Ev
000000000070ddc4	ldp	x29, x30, [sp, #0x20]
000000000070ddc8	ldp	x20, x19, [sp, #0x10]
000000000070ddcc	add	sp, sp, #0x30
000000000070ddd0	ret
```

### `Mstfile::SetMstSecurity(MstSecurity const&)`

- **符号原名**：`__ZN7Mstfile14SetMstSecurityERK11MstSecurity`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000070eb84	stp	x20, x19, [sp, #-0x20]!
000000000070eb88	stp	x29, x30, [sp, #0x10]
000000000070eb8c	add	x29, sp, #0x10
000000000070eb90	ldrh	w8, [x0, #0x48]
000000000070eb94	cmp	w8, #0xf
000000000070eb98	b.hs	0x70eba8
000000000070eb9c	ldp	x29, x30, [sp, #0x10]
000000000070eba0	ldp	x20, x19, [sp], #0x20
000000000070eba4	ret
000000000070eba8	mov	x20, x1
000000000070ebac	mov	x19, x0
000000000070ebb0	mov	w9, #0x64
000000000070ebb4	ldrh	w10, [x0, #0x88]
000000000070ebb8	madd	w8, w8, w9, w10
000000000070ebbc	mov	w9, #0x16a9
000000000070ebc0	cmp	w8, w9
000000000070ebc4	mov	w9, #0x2be
000000000070ebc8	mov	w10, #0x106
000000000070ebcc	csel	x9, x10, x9, lo
000000000070ebd0	lsr	w8, w8, #1
000000000070ebd4	cmp	w8, #0xa5b
000000000070ebd8	mov	w8, #0x46
000000000070ebdc	csel	x1, x8, x9, lo
000000000070ebe0	bl	__ZNK9MolDBFile4SeekEx
000000000070ebe4	mov	x0, x20
000000000070ebe8	bl	__ZNK11MstSecurity13EncryptedBlobEv
000000000070ebec	mov	x20, x0
000000000070ebf0	bl	__ZN11MstSecurity17EncryptedBlobSizeEv
000000000070ebf4	sxtw	x2, w0
000000000070ebf8	mov	x0, x19
000000000070ebfc	mov	x1, x20
000000000070ec00	mov	w3, #0x1
000000000070ec04	ldp	x29, x30, [sp, #0x10]
000000000070ec08	ldp	x20, x19, [sp], #0x20
000000000070ec0c	b	__ZN9MolDBFile8mstWriteEPKvxb
```

### `Mstfile::SetParameters(Mstfile::Parameters const&)`

- **符号原名**：`__ZN7Mstfile13SetParametersERKNS_10ParametersE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000070ec64	stp	x22, x21, [sp, #-0x30]!
000000000070ec68	stp	x20, x19, [sp, #0x10]
000000000070ec6c	stp	x29, x30, [sp, #0x20]
000000000070ec70	add	x29, sp, #0x20
000000000070ec74	mov	x20, x1
000000000070ec78	mov	x19, x0
000000000070ec7c	add	x21, x0, #0xb0
000000000070ec80	ldr	q0, [x1]
000000000070ec84	ldr	w8, [x1, #0x10]
000000000070ec88	str	w8, [x0, #0xc0]
000000000070ec8c	str	q0, [x0, #0xb0]
000000000070ec90	ldr	x8, [x1, #0x18]
000000000070ec94	str	x8, [x0, #0xc8]
000000000070ec98	add	x0, x0, #0xd0
000000000070ec9c	add	x1, x1, #0x20
000000000070eca0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000070eca4	add	x0, x19, #0xe8
000000000070eca8	add	x1, x20, #0x38
000000000070ecac	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000070ecb0	ldrb	w8, [x20, #0x54]
000000000070ecb4	ldr	w9, [x20, #0x50]
000000000070ecb8	str	w9, [x19, #0x100]
000000000070ecbc	strb	w8, [x19, #0x104]
000000000070ecc0	cmp	x21, x20
000000000070ecc4	b.eq	0x70ecdc
000000000070ecc8	add	x0, x19, #0x108
000000000070eccc	ldp	x1, x2, [x20, #0x58]
000000000070ecd0	sub	x8, x2, x1
000000000070ecd4	asr	x3, x8, #6
000000000070ecd8	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
000000000070ecdc	mov	x0, x19
000000000070ece0	ldp	x29, x30, [sp, #0x20]
000000000070ece4	ldp	x20, x19, [sp, #0x10]
000000000070ece8	ldp	x22, x21, [sp], #0x30
000000000070ecec	b	__ZN7Mstfile18WriteMstParametersEv
```

### `Mstfile::HeaderSize() const`

- **符号原名**：`__ZNK7Mstfile10HeaderSizeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000070efac	stp	x20, x19, [sp, #-0x20]!
000000000070efb0	stp	x29, x30, [sp, #0x10]
000000000070efb4	add	x29, sp, #0x10
000000000070efb8	ldrh	w8, [x0, #0x48]
000000000070efbc	cmp	w8, #0xe
000000000070efc0	b.hs	0x70efcc
000000000070efc4	mov	w0, #0x4
000000000070efc8	b	0x70f004
000000000070efcc	mov	w9, #0x64
000000000070efd0	ldrh	w10, [x0, #0x88]
000000000070efd4	madd	w8, w8, w9, w10
000000000070efd8	mov	w9, #0x16a9
000000000070efdc	cmp	w8, w9
000000000070efe0	mov	w9, #0x2be
000000000070efe4	mov	w10, #0x106
000000000070efe8	csel	x9, x10, x9, lo
000000000070efec	lsr	w8, w8, #1
000000000070eff0	cmp	w8, #0xa5b
000000000070eff4	mov	w8, #0x46
000000000070eff8	csel	x19, x8, x9, lo
000000000070effc	bl	__ZN11MstSecurity17EncryptedBlobSizeEv
000000000070f000	add	x0, x19, w0, sxtw
000000000070f004	ldp	x29, x30, [sp, #0x10]
000000000070f008	ldp	x20, x19, [sp], #0x20
000000000070f00c	ret
```

### `Mstfile::ClearMstSecurity()`

- **符号原名**：`__ZN7Mstfile16ClearMstSecurityEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000025028	sub	sp, sp, #0x30
000000000002502c	stp	x20, x19, [sp, #0x10]
0000000000025030	stp	x29, x30, [sp, #0x20]
0000000000025034	add	x29, sp, #0x20
0000000000025038	mov	x19, x0
000000000002503c	mov	x0, sp
0000000000025040	mov	x1, #0x0
0000000000025044	mov	x2, #0x0
0000000000025048	bl	__ZN11MstSecurityC1EPKcS1_
000000000002504c	mov	x1, sp
0000000000025050	mov	x0, x19
0000000000025054	bl	__ZN7Mstfile14SetMstSecurityERK11MstSecurity
0000000000025058	mov	x0, sp
000000000002505c	bl	__ZN11MstSecurityD1Ev
0000000000025060	ldp	x29, x30, [sp, #0x20]
0000000000025064	ldp	x20, x19, [sp, #0x10]
0000000000025068	add	sp, sp, #0x30
000000000002506c	ret
0000000000025070	mov	x19, x0
0000000000025074	mov	x0, sp
0000000000025078	bl	__ZN11MstSecurityD1Ev
000000000002507c	mov	x0, x19
0000000000025080	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mstfile::Parameters::~Parameters()`

- **符号原名**：`__ZN7Mstfile10ParametersD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000028094	sub	sp, sp, #0x30
0000000000028098	stp	x20, x19, [sp, #0x10]
000000000002809c	stp	x29, x30, [sp, #0x20]
00000000000280a0	add	x29, sp, #0x20
00000000000280a4	mov	x19, x0
00000000000280a8	add	x8, x0, #0x58
00000000000280ac	str	x8, [sp, #0x8]
00000000000280b0	add	x0, sp, #0x8
00000000000280b4	bl	__ZNSt3__16vectorIN7Mstfile10Parameters11UpgradeDataENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
00000000000280b8	ldrsb	w8, [x19, #0x4f]
00000000000280bc	tbz	w8, #0x1f, 0x280c8
00000000000280c0	ldr	x0, [x19, #0x38]
00000000000280c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000280c8	ldrsb	w8, [x19, #0x37]
00000000000280cc	tbz	w8, #0x1f, 0x280d8
00000000000280d0	ldr	x0, [x19, #0x20]
00000000000280d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000280d8	mov	x0, x19
00000000000280dc	ldp	x29, x30, [sp, #0x20]
00000000000280e0	ldp	x20, x19, [sp, #0x10]
00000000000280e4	add	sp, sp, #0x30
00000000000280e8	ret
```

### `Mstfile::SizeOfMstParameters() const`

- **符号原名**：`__ZNK7Mstfile19SizeOfMstParametersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000070ec18	ldrh	w8, [x0, #0x48]
000000000070ec1c	mov	w9, #0x64
000000000070ec20	ldrh	w10, [x0, #0x88]
000000000070ec24	madd	w8, w8, w9, w10
000000000070ec28	cmp	w8, #0x578
000000000070ec2c	b.hs	0x70ec38
000000000070ec30	mov	w0, #0x0
000000000070ec34	ret
000000000070ec38	lsr	w9, w8, #1
000000000070ec3c	cmp	w9, #0xa5b
000000000070ec40	b.hs	0x70ec4c
000000000070ec44	mov	w0, #0x40
000000000070ec48	ret
000000000070ec4c	mov	w9, #0x16a9
000000000070ec50	mov	w10, #0x2b8
000000000070ec54	mov	w11, #0x100
000000000070ec58	cmp	w8, w9
000000000070ec5c	csel	w0, w11, w10, lo
000000000070ec60	ret
```

### `Mstfile::Parameters::UpgradeData::~UpgradeData()`

- **符号原名**：`__ZN7Mstfile10Parameters11UpgradeDataD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000002a968	stp	x20, x19, [sp, #-0x20]!
000000000002a96c	stp	x29, x30, [sp, #0x10]
000000000002a970	add	x29, sp, #0x10
000000000002a974	mov	x19, x0
000000000002a978	ldrsb	w8, [x0, #0x37]
000000000002a97c	tbz	w8, #0x1f, 0x2a988
000000000002a980	ldr	x0, [x19, #0x20]
000000000002a984	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002a988	ldrsb	w8, [x19, #0x1f]
000000000002a98c	tbz	w8, #0x1f, 0x2a998
000000000002a990	ldr	x0, [x19, #0x8]
000000000002a994	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002a998	mov	x0, x19
000000000002a99c	ldp	x29, x30, [sp, #0x10]
000000000002a9a0	ldp	x20, x19, [sp], #0x20
000000000002a9a4	ret
```

### `Mstfile::~Mstfile()`

- **符号原名**：`__ZN7MstfileD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000070de08	stp	x29, x30, [sp, #-0x10]!
000000000070de0c	mov	x29, sp
000000000070de10	bl	__ZN7MstfileD2Ev
000000000070de14	ldp	x29, x30, [sp], #0x10
000000000070de18	b	0x889280 ; symbol stub for: __ZdlPv
```


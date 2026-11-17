# 类反汇编规范：`HELMFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HELMFileExporter::GetMimeTypes() const` | 59 | Complex |
| `HELMFileExporter::GetFileExtensions() const` | 59 | Complex |
| `HELMFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 31 | Medium |
| `HELMFileExporter::GetHELMFromSelection(CdSelection const&)` | 26 | Medium |
| `HELMFileExporter::~HELMFileExporter()` | 1 | Trivial/Inline |
| `HELMFileExporter::~HELMFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HELMFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK16HELMFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000000f1604	sub	sp, sp, #0x60
00000000000f1608	stp	x22, x21, [sp, #0x30]
00000000000f160c	stp	x20, x19, [sp, #0x40]
00000000000f1610	stp	x29, x30, [sp, #0x50]
00000000000f1614	add	x29, sp, #0x50
00000000000f1618	mov	x19, x8
00000000000f161c	adrp	x8, 1417 ; 0x67a000
00000000000f1620	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000f1624	ldr	x8, [x8]
00000000000f1628	str	x8, [sp, #0x28]
00000000000f162c	adrp	x1, 1319 ; 0x618000
00000000000f1630	add	x1, x1, #0x560 ; literal pool for: "chemical/x-helm"
00000000000f1634	add	x21, sp, #0x10
00000000000f1638	add	x0, sp, #0x10
00000000000f163c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f1640	stp	xzr, xzr, [x19]
00000000000f1644	str	xzr, [x19, #0x10]
00000000000f1648	str	x19, [sp]
00000000000f164c	strb	wzr, [sp, #0x8]
00000000000f1650	mov	w0, #0x18
00000000000f1654	bl	0x5759bc ; symbol stub for: __Znwm
00000000000f1658	mov	x20, x0
00000000000f165c	stp	x0, x0, [x19]
00000000000f1660	add	x8, x0, #0x18
00000000000f1664	mov	x0, x19
00000000000f1668	str	x8, [x0, #0x10]!
00000000000f166c	add	x2, x21, #0x18
00000000000f1670	add	x1, sp, #0x10
00000000000f1674	mov	x3, x20
00000000000f1678	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000000f167c	str	x0, [x19, #0x8]
00000000000f1680	ldrsb	w8, [sp, #0x27]
00000000000f1684	tbz	w8, #0x1f, 0xf1690
00000000000f1688	ldr	x0, [sp, #0x10]
00000000000f168c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f1690	ldr	x8, [sp, #0x28]
00000000000f1694	adrp	x9, 1417 ; 0x67a000
00000000000f1698	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000f169c	ldr	x9, [x9]
00000000000f16a0	cmp	x9, x8
00000000000f16a4	b.ne	0xf16bc
00000000000f16a8	ldp	x29, x30, [sp, #0x50]
00000000000f16ac	ldp	x20, x19, [sp, #0x40]
00000000000f16b0	ldp	x22, x21, [sp, #0x30]
00000000000f16b4	add	sp, sp, #0x60
00000000000f16b8	ret
00000000000f16bc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000f16c0	mov	x21, x0
00000000000f16c4	str	x20, [x19, #0x8]
00000000000f16c8	b	0xf16d0
00000000000f16cc	mov	x21, x0
00000000000f16d0	mov	x0, sp
00000000000f16d4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000f16d8	ldrsb	w8, [sp, #0x27]
00000000000f16dc	tbz	w8, #0x1f, 0xf16e8
00000000000f16e0	ldr	x0, [sp, #0x10]
00000000000f16e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f16e8	mov	x0, x21
00000000000f16ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK16HELMFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000000f16f0	sub	sp, sp, #0x60
00000000000f16f4	stp	x22, x21, [sp, #0x30]
00000000000f16f8	stp	x20, x19, [sp, #0x40]
00000000000f16fc	stp	x29, x30, [sp, #0x50]
00000000000f1700	add	x29, sp, #0x50
00000000000f1704	mov	x19, x8
00000000000f1708	adrp	x8, 1417 ; 0x67a000
00000000000f170c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000f1710	ldr	x8, [x8]
00000000000f1714	str	x8, [sp, #0x28]
00000000000f1718	adrp	x1, 1319 ; 0x618000
00000000000f171c	add	x1, x1, #0x802 ; literal pool for: "helm"
00000000000f1720	add	x21, sp, #0x10
00000000000f1724	add	x0, sp, #0x10
00000000000f1728	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f172c	stp	xzr, xzr, [x19]
00000000000f1730	str	xzr, [x19, #0x10]
00000000000f1734	str	x19, [sp]
00000000000f1738	strb	wzr, [sp, #0x8]
00000000000f173c	mov	w0, #0x18
00000000000f1740	bl	0x5759bc ; symbol stub for: __Znwm
00000000000f1744	mov	x20, x0
00000000000f1748	stp	x0, x0, [x19]
00000000000f174c	add	x8, x0, #0x18
00000000000f1750	mov	x0, x19
00000000000f1754	str	x8, [x0, #0x10]!
00000000000f1758	add	x2, x21, #0x18
00000000000f175c	add	x1, sp, #0x10
00000000000f1760	mov	x3, x20
00000000000f1764	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000000f1768	str	x0, [x19, #0x8]
00000000000f176c	ldrsb	w8, [sp, #0x27]
00000000000f1770	tbz	w8, #0x1f, 0xf177c
00000000000f1774	ldr	x0, [sp, #0x10]
00000000000f1778	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f177c	ldr	x8, [sp, #0x28]
00000000000f1780	adrp	x9, 1417 ; 0x67a000
00000000000f1784	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000f1788	ldr	x9, [x9]
00000000000f178c	cmp	x9, x8
00000000000f1790	b.ne	0xf17a8
00000000000f1794	ldp	x29, x30, [sp, #0x50]
00000000000f1798	ldp	x20, x19, [sp, #0x40]
00000000000f179c	ldp	x22, x21, [sp, #0x30]
00000000000f17a0	add	sp, sp, #0x60
00000000000f17a4	ret
00000000000f17a8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000f17ac	mov	x21, x0
00000000000f17b0	str	x20, [x19, #0x8]
00000000000f17b4	b	0xf17bc
00000000000f17b8	mov	x21, x0
00000000000f17bc	mov	x0, sp
00000000000f17c0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000f17c4	ldrsb	w8, [sp, #0x27]
00000000000f17c8	tbz	w8, #0x1f, 0xf17d4
00000000000f17cc	ldr	x0, [sp, #0x10]
00000000000f17d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f17d4	mov	x0, x21
00000000000f17d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN16HELMFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000000f17dc	sub	sp, sp, #0x40
00000000000f17e0	stp	x20, x19, [sp, #0x20]
00000000000f17e4	stp	x29, x30, [sp, #0x30]
00000000000f17e8	add	x29, sp, #0x30
00000000000f17ec	mov	x19, x2
00000000000f17f0	add	x20, sp, #0x8
00000000000f17f4	add	x8, sp, #0x8
00000000000f17f8	bl	__ZN16HELMFileExporter20GetHELMFromSelectionERK11CdSelection
00000000000f17fc	ldrb	w8, [sp, #0x1f]
00000000000f1800	sxtb	w9, w8
00000000000f1804	ldp	x10, x11, [sp, #0x8]
00000000000f1808	cmp	w9, #0x0
00000000000f180c	csel	x1, x10, x20, lt
00000000000f1810	csel	x2, x11, x8, lt
00000000000f1814	mov	x0, x19
00000000000f1818	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f181c	ldrsb	w8, [sp, #0x1f]
00000000000f1820	tbz	w8, #0x1f, 0xf182c
00000000000f1824	ldr	x0, [sp, #0x8]
00000000000f1828	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f182c	ldp	x29, x30, [sp, #0x30]
00000000000f1830	ldp	x20, x19, [sp, #0x20]
00000000000f1834	add	sp, sp, #0x40
00000000000f1838	ret
00000000000f183c	mov	x19, x0
00000000000f1840	ldrsb	w8, [sp, #0x1f]
00000000000f1844	tbz	w8, #0x1f, 0xf1850
00000000000f1848	ldr	x0, [sp, #0x8]
00000000000f184c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f1850	mov	x0, x19
00000000000f1854	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMFileExporter::GetHELMFromSelection(CdSelection const&)`

- **符号原名**：`__ZN16HELMFileExporter20GetHELMFromSelectionERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000000f1858	sub	sp, sp, #0x60
00000000000f185c	stp	x22, x21, [sp, #0x30]
00000000000f1860	stp	x20, x19, [sp, #0x40]
00000000000f1864	stp	x29, x30, [sp, #0x50]
00000000000f1868	add	x29, sp, #0x50
00000000000f186c	mov	x19, x1
00000000000f1870	mov	x20, x8
00000000000f1874	add	x21, sp, #0x8
00000000000f1878	add	x0, sp, #0x8
00000000000f187c	bl	__ZN14SequenceWriterC1Ev
00000000000f1880	add	x0, sp, #0x8
00000000000f1884	mov	x8, x20
00000000000f1888	mov	x1, x19
00000000000f188c	bl	__ZN14SequenceWriter9WriteHELMERK11CdSelection
00000000000f1890	add	x0, x21, #0x20
00000000000f1894	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f1898	ldp	x29, x30, [sp, #0x50]
00000000000f189c	ldp	x20, x19, [sp, #0x40]
00000000000f18a0	ldp	x22, x21, [sp, #0x30]
00000000000f18a4	add	sp, sp, #0x60
00000000000f18a8	ret
00000000000f18ac	mov	x19, x0
00000000000f18b0	add	x0, x21, #0x20
00000000000f18b4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f18b8	mov	x0, x19
00000000000f18bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


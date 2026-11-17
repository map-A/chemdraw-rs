# 类反汇编规范：`CdInChIScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdInChIScrapData::IsPresentIn(CwPasteContext*) const` | 14 | Medium |
| `CdInChIScrapData::CopyFromDocument(CdSelection const&)` | 67 | Complex |
| `CdInChIScrapData::PutOnClipboard(bool) const` | 41 | Complex |
| `CdInChIScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 93 | Complex |
| `CdInChIScrapData::~CdInChIScrapData()` | 1 | Trivial/Inline |
| `CdInChIScrapData::~CdInChIScrapData()` | 5 | Medium |
| `CdInChIScrapData::HasData() const` | 8 | Medium |
| `CdInChIScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |
| `CdInChIScrapData::~CdInChIScrapData()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdInChIScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const`

- **符号原名**：`__ZNK16CdInChIScrapData12CopyDirectToEPNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
000000000001d6fc	sub	sp, sp, #0x190
000000000001d700	stp	x28, x27, [sp, #0x140]
000000000001d704	stp	x24, x23, [sp, #0x150]
000000000001d708	stp	x22, x21, [sp, #0x160]
000000000001d70c	stp	x20, x19, [sp, #0x170]
000000000001d710	stp	x29, x30, [sp, #0x180]
000000000001d714	add	x29, sp, #0x180
000000000001d718	mov	x21, x2
000000000001d71c	mov	x19, x1
000000000001d720	mov	x20, x0
000000000001d724	add	x0, sp, #0x38
000000000001d728	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000001d72c	mov	x0, sp
000000000001d730	bl	__ZN12FileExporter13ExportOptionsC1Ev
000000000001d734	add	x2, sp, #0x38
000000000001d738	mov	x4, sp
000000000001d73c	mov	w0, #0x4368
000000000001d740	movk	w0, #0x496e, lsl #16
000000000001d744	mov	x1, x21
000000000001d748	mov	w3, #0x0
000000000001d74c	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
000000000001d750	ldrsb	w8, [sp, #0x17]
000000000001d754	tbz	w8, #0x1f, 0x1d760
000000000001d758	ldr	x0, [sp]
000000000001d75c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d760	add	x8, sp, #0x38
000000000001d764	add	x22, x8, #0x8
000000000001d768	mov	x8, sp
000000000001d76c	mov	x0, x22
000000000001d770	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000001d774	add	x21, x20, #0x28
000000000001d778	ldrsb	w8, [x20, #0x3f]
000000000001d77c	tbz	w8, #0x1f, 0x1d788
000000000001d780	ldr	x0, [x21]
000000000001d784	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d788	ldr	q0, [sp]
000000000001d78c	str	q0, [x21]
000000000001d790	ldr	x8, [sp, #0x10]
000000000001d794	str	x8, [x21, #0x10]
000000000001d798	adrp	x23, 1629 ; 0x67a000
000000000001d79c	ldr	x23, [x23, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d7a0	ldr	x8, [x23]
000000000001d7a4	str	x8, [sp, #0x38]
000000000001d7a8	ldr	x9, [x23, #0x18]
000000000001d7ac	ldur	x8, [x8, #-0x18]
000000000001d7b0	add	x24, sp, #0x38
000000000001d7b4	str	x9, [x24, x8]
000000000001d7b8	adrp	x8, 1629 ; 0x67a000
000000000001d7bc	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d7c0	add	x8, x8, #0x10
000000000001d7c4	str	x8, [sp, #0x40]
000000000001d7c8	ldrsb	w8, [sp, #0x97]
000000000001d7cc	tbz	w8, #0x1f, 0x1d7d8
000000000001d7d0	ldr	x0, [sp, #0x80]
000000000001d7d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d7d8	mov	x0, x22
000000000001d7dc	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000001d7e0	add	x1, x23, #0x8
000000000001d7e4	add	x0, sp, #0x38
000000000001d7e8	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000001d7ec	add	x0, x24, #0x70
000000000001d7f0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000001d7f4	ldrsb	w8, [x20, #0x3f]
000000000001d7f8	tbnz	w8, #0x1f, 0x1d804
000000000001d7fc	and	x2, x8, #0xff
000000000001d800	b	0x1d808
000000000001d804	ldp	x21, x2, [x20, #0x28]
000000000001d808	mov	x0, x19
000000000001d80c	mov	x1, x21
000000000001d810	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000001d814	mov	x0, x19
000000000001d818	mov	w1, #0x0
000000000001d81c	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000001d820	mov	w0, #0x0
000000000001d824	ldp	x29, x30, [sp, #0x180]
000000000001d828	ldp	x20, x19, [sp, #0x170]
000000000001d82c	ldp	x22, x21, [sp, #0x160]
000000000001d830	ldp	x24, x23, [sp, #0x150]
000000000001d834	ldp	x28, x27, [sp, #0x140]
000000000001d838	add	sp, sp, #0x190
000000000001d83c	ret
000000000001d840	b	0x1d85c
000000000001d844	mov	x19, x0
000000000001d848	ldrsb	w8, [sp, #0x17]
000000000001d84c	tbz	w8, #0x1f, 0x1d860
000000000001d850	ldr	x0, [sp]
000000000001d854	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d858	b	0x1d860
000000000001d85c	mov	x19, x0
000000000001d860	add	x0, sp, #0x38
000000000001d864	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000001d868	mov	x0, x19
000000000001d86c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdInChIScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN16CdInChIScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000001d54c	sub	sp, sp, #0x160
000000000001d550	stp	x28, x27, [sp, #0x120]
000000000001d554	stp	x22, x21, [sp, #0x130]
000000000001d558	stp	x20, x19, [sp, #0x140]
000000000001d55c	stp	x29, x30, [sp, #0x150]
000000000001d560	add	x29, sp, #0x150
000000000001d564	mov	x19, x1
000000000001d568	mov	x21, x0
000000000001d56c	add	x20, sp, #0x18
000000000001d570	add	x0, sp, #0x18
000000000001d574	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000001d578	ldr	x8, [x21]
000000000001d57c	ldr	x8, [x8, #0x58]
000000000001d580	add	x1, sp, #0x18
000000000001d584	mov	x0, x21
000000000001d588	mov	x2, x19
000000000001d58c	blr	x8
000000000001d590	mov	x19, x0
000000000001d594	add	x20, x20, #0x8
000000000001d598	mov	x8, sp
000000000001d59c	mov	x0, x20
000000000001d5a0	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000001d5a4	add	x22, x21, #0x10
000000000001d5a8	ldrsb	w8, [x21, #0x27]
000000000001d5ac	tbz	w8, #0x1f, 0x1d5b8
000000000001d5b0	ldr	x0, [x22]
000000000001d5b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d5b8	ldr	q0, [sp]
000000000001d5bc	str	q0, [x22]
000000000001d5c0	ldr	x8, [sp, #0x10]
000000000001d5c4	str	x8, [x22, #0x10]
000000000001d5c8	adrp	x21, 1629 ; 0x67a000
000000000001d5cc	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d5d0	ldr	x8, [x21]
000000000001d5d4	str	x8, [sp, #0x18]
000000000001d5d8	ldr	x9, [x21, #0x18]
000000000001d5dc	ldur	x8, [x8, #-0x18]
000000000001d5e0	add	x22, sp, #0x18
000000000001d5e4	str	x9, [x22, x8]
000000000001d5e8	adrp	x8, 1629 ; 0x67a000
000000000001d5ec	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d5f0	add	x8, x8, #0x10
000000000001d5f4	str	x8, [sp, #0x20]
000000000001d5f8	ldrsb	w8, [sp, #0x77]
000000000001d5fc	tbz	w8, #0x1f, 0x1d608
000000000001d600	ldr	x0, [sp, #0x60]
000000000001d604	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d608	mov	x0, x20
000000000001d60c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000001d610	add	x1, x21, #0x8
000000000001d614	add	x0, sp, #0x18
000000000001d618	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000001d61c	add	x0, x22, #0x70
000000000001d620	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000001d624	mov	x0, x19
000000000001d628	ldp	x29, x30, [sp, #0x150]
000000000001d62c	ldp	x20, x19, [sp, #0x140]
000000000001d630	ldp	x22, x21, [sp, #0x130]
000000000001d634	ldp	x28, x27, [sp, #0x120]
000000000001d638	add	sp, sp, #0x160
000000000001d63c	ret
000000000001d640	b	0x1d644
000000000001d644	mov	x19, x0
000000000001d648	add	x0, sp, #0x18
000000000001d64c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000001d650	mov	x0, x19
000000000001d654	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdInChIScrapData::PutOnClipboard(bool) const`

- **符号原名**：`__ZNK16CdInChIScrapData14PutOnClipboardEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000001d658	stp	x22, x21, [sp, #-0x30]!
000000000001d65c	stp	x20, x19, [sp, #0x10]
000000000001d660	stp	x29, x30, [sp, #0x20]
000000000001d664	add	x29, sp, #0x20
000000000001d668	mov	x20, x1
000000000001d66c	mov	x19, x0
000000000001d670	ldr	x8, [x0]
000000000001d674	ldr	x8, [x8, #0x78]
000000000001d678	blr	x8
000000000001d67c	cbz	w0, 0x1d6a8
000000000001d680	tbnz	w20, #0x0, 0x1d698
000000000001d684	ldr	x8, [x19]
000000000001d688	ldr	x8, [x8, #0x18]
000000000001d68c	mov	x0, x19
000000000001d690	blr	x8
000000000001d694	cbz	w0, 0x1d6a8
000000000001d698	ldrsb	w8, [x19, #0x27]
000000000001d69c	tbnz	w8, #0x1f, 0x1d6bc
000000000001d6a0	and	x20, x8, #0xff
000000000001d6a4	b	0x1d6c0
000000000001d6a8	mov	w0, #0x0
000000000001d6ac	ldp	x29, x30, [sp, #0x20]
000000000001d6b0	ldp	x20, x19, [sp, #0x10]
000000000001d6b4	ldp	x22, x21, [sp], #0x30
000000000001d6b8	ret
000000000001d6bc	ldr	x20, [x19, #0x18]
000000000001d6c0	add	x21, x19, #0x10
000000000001d6c4	ldr	x8, [x19]
000000000001d6c8	ldr	x8, [x8, #0x60]
000000000001d6cc	mov	x0, x19
000000000001d6d0	blr	x8
000000000001d6d4	mov	x1, x0
000000000001d6d8	ldrsb	w8, [x19, #0x27]
000000000001d6dc	tbz	w8, #0x1f, 0x1d6e4
000000000001d6e0	ldr	x21, [x21]
000000000001d6e4	mov	x0, x20
000000000001d6e8	mov	x2, x21
000000000001d6ec	ldp	x29, x30, [sp, #0x20]
000000000001d6f0	ldp	x20, x19, [sp, #0x10]
000000000001d6f4	ldp	x22, x21, [sp], #0x30
000000000001d6f8	b	__Z9ClpBd_Puti17ClipboardDataTypePKv
```

### `CdInChIScrapData::~CdInChIScrapData()`

- **符号原名**：`__ZN16CdInChIScrapDataD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000001e4e4	stp	x20, x19, [sp, #-0x20]!
000000000001e4e8	stp	x29, x30, [sp, #0x10]
000000000001e4ec	add	x29, sp, #0x10
000000000001e4f0	mov	x19, x0
000000000001e4f4	adrp	x8, 1630 ; 0x67c000
000000000001e4f8	add	x8, x8, #0x530
000000000001e4fc	str	x8, [x0]
000000000001e500	ldrsb	w8, [x0, #0x3f]
000000000001e504	tbz	w8, #0x1f, 0x1e510
000000000001e508	ldr	x0, [x19, #0x28]
000000000001e50c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001e510	mov	x0, x19
000000000001e514	ldp	x29, x30, [sp, #0x10]
000000000001e518	ldp	x20, x19, [sp], #0x20
000000000001e51c	b	__ZN17CdStringScrapDataD2Ev
```

### `CdInChIScrapData::IsPresentIn(CwPasteContext*) const`

- **符号原名**：`__ZNK16CdInChIScrapData11IsPresentInEP14CwPasteContext`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000001d514	stp	x20, x19, [sp, #-0x20]!
000000000001d518	stp	x29, x30, [sp, #0x10]
000000000001d51c	add	x29, sp, #0x10
000000000001d520	mov	x19, x1
000000000001d524	ldr	x8, [x0]
000000000001d528	ldr	x8, [x8, #0x60]
000000000001d52c	blr	x8
000000000001d530	mov	x1, x0
000000000001d534	ldr	x8, [x19]
000000000001d538	ldr	x2, [x8, #0x18]
000000000001d53c	mov	x0, x19
000000000001d540	ldp	x29, x30, [sp, #0x10]
000000000001d544	ldp	x20, x19, [sp], #0x20
000000000001d548	br	x2
```

### `CdInChIScrapData::HasData() const`

- **符号原名**：`__ZNK16CdInChIScrapData7HasDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000001e450	ldrsb	w8, [x0, #0x3f]
000000000001e454	tbnz	w8, #0x1f, 0x1e460
000000000001e458	and	x8, x8, #0xff
000000000001e45c	b	0x1e464
000000000001e460	ldr	x8, [x0, #0x30]
000000000001e464	cmp	x8, #0x0
000000000001e468	cset	w0, ne
000000000001e46c	ret
```

### `CdInChIScrapData::~CdInChIScrapData()`

- **符号原名**：`__ZN16CdInChIScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000001e43c	stp	x29, x30, [sp, #-0x10]!
000000000001e440	mov	x29, sp
000000000001e444	bl	__ZN16CdInChIScrapDataD2Ev
000000000001e448	ldp	x29, x30, [sp], #0x10
000000000001e44c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


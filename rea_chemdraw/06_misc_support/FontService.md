# 类反汇编规范：`FontService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FontService::GetMeasurer(Font const&)` | 48 | Complex |
| `FontService::UpdateMeasurer(boost::shared_ptr<CwFontMeasurerBase>, Font const&)` | 28 | Medium |
| `FontService::WideNameToID(__CFString const* const&, short) const` | 41 | Complex |
| `FontService::IDToNameWide(short) const` | 36 | Complex |
| `FontService::IDToDisplayName(short) const` | 3 | Trivial/Inline |
| `FontService::MakeFont(Font const&) const` | 20 | Medium |
| `FontService::GetAppFont() const` | 20 | Medium |
| `FontService::GetAppFontFamily() const` | 20 | Medium |
| `FontService::GetUIFont() const` | 20 | Medium |
| `FontService::GetUIFontFamily() const` | 20 | Medium |
| `FontService::GetFonts() const` | 95 | Complex |
| `FontService::ClearCache()` | 12 | Medium |
| `FontService::~FontService()` | 1 | Trivial/Inline |
| `FontService::~FontService()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FontService::GetFonts() const`

- **符号原名**：`__ZNK11FontService8GetFontsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
0000000000113944	sub	sp, sp, #0x90
0000000000113948	stp	x24, x23, [sp, #0x50]
000000000011394c	stp	x22, x21, [sp, #0x60]
0000000000113950	stp	x20, x19, [sp, #0x70]
0000000000113954	stp	x29, x30, [sp, #0x80]
0000000000113958	add	x29, sp, #0x80
000000000011395c	mov	x20, x0
0000000000113960	mov	x19, x8
0000000000113964	stp	xzr, xzr, [x8]
0000000000113968	str	xzr, [x8, #0x10]
000000000011396c	ldr	x8, [x0]
0000000000113970	ldr	x9, [x8, #0x60]
0000000000113974	add	x8, sp, #0x38
0000000000113978	blr	x9
000000000011397c	ldp	x21, x22, [sp, #0x38]
0000000000113980	cmp	x21, x22
0000000000113984	b.eq	0x113a20
0000000000113988	add	x8, sp, #0x18
000000000011398c	add	x23, x8, #0x8
0000000000113990	ldrsh	w1, [x21]
0000000000113994	stp	xzr, xzr, [x23]
0000000000113998	str	xzr, [x23, #0x10]
000000000011399c	strh	w1, [sp, #0x18]
00000000001139a0	ldr	x8, [x20]
00000000001139a4	ldr	x9, [x8, #0x30]
00000000001139a8	mov	x8, sp
00000000001139ac	mov	x0, x20
00000000001139b0	blr	x9
00000000001139b4	ldrsb	w8, [sp, #0x37]
00000000001139b8	tbz	w8, #0x1f, 0x1139c4
00000000001139bc	ldr	x0, [sp, #0x20]
00000000001139c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001139c4	ldr	q0, [sp]
00000000001139c8	str	q0, [x23]
00000000001139cc	ldr	x8, [sp, #0x10]
00000000001139d0	str	x8, [x23, #0x10]
00000000001139d4	ldp	x8, x9, [x19, #0x8]
00000000001139d8	cmp	x8, x9
00000000001139dc	b.eq	0x1139f0
00000000001139e0	add	x1, sp, #0x18
00000000001139e4	mov	x0, x19
00000000001139e8	bl	__ZNSt3__16vectorINS_4pairIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS5_IS8_EEE22__construct_one_at_endB8ue170006IJRKS8_EEEvDpOT_
00000000001139ec	b	0x1139fc
00000000001139f0	add	x1, sp, #0x18
00000000001139f4	mov	x0, x19
00000000001139f8	bl	__ZNSt3__16vectorINS_4pairIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS5_IS8_EEE21__push_back_slow_pathIRKS8_EEvOT_
00000000001139fc	ldrsb	w8, [sp, #0x37]
0000000000113a00	tbz	w8, #0x1f, 0x113a0c
0000000000113a04	ldr	x0, [sp, #0x20]
0000000000113a08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000113a0c	add	x21, x21, #0x2
0000000000113a10	cmp	x21, x22
0000000000113a14	b.ne	0x113990
0000000000113a18	ldp	x0, x1, [x19]
0000000000113a1c	b	0x113a28
0000000000113a20	mov	x1, #0x0
0000000000113a24	mov	x0, #0x0
0000000000113a28	subs	x8, x1, x0
0000000000113a2c	asr	x8, x8, #5
0000000000113a30	clz	x8, x8
0000000000113a34	mov	w9, #0x7e
0000000000113a38	sub	x8, x9, x8, lsl #1
0000000000113a3c	cmp	x1, x0
0000000000113a40	csel	x2, xzr, x8, eq
0000000000113a44	mov	w3, #0x1
0000000000113a48	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZNK11FontService8GetFontsEvE3$_0PNS_4pairIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEELb0EEEvT1_SE_T0_NS_15iterator_traitsISE_E15difference_typeEb
0000000000113a4c	ldr	x0, [sp, #0x38]
0000000000113a50	cbz	x0, 0x113a5c
0000000000113a54	str	x0, [sp, #0x40]
0000000000113a58	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000113a5c	ldp	x29, x30, [sp, #0x80]
0000000000113a60	ldp	x20, x19, [sp, #0x70]
0000000000113a64	ldp	x22, x21, [sp, #0x60]
0000000000113a68	ldp	x24, x23, [sp, #0x50]
0000000000113a6c	add	sp, sp, #0x90
0000000000113a70	ret
0000000000113a74	mov	x20, x0
0000000000113a78	b	0x113a9c
0000000000113a7c	mov	x20, x0
0000000000113a80	b	0x113aac
0000000000113a84	b	0x113a88
0000000000113a88	mov	x20, x0
0000000000113a8c	ldrsb	w8, [sp, #0x37]
0000000000113a90	tbz	w8, #0x1f, 0x113a9c
0000000000113a94	ldr	x0, [sp, #0x20]
0000000000113a98	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000113a9c	ldr	x0, [sp, #0x38]
0000000000113aa0	cbz	x0, 0x113aac
0000000000113aa4	str	x0, [sp, #0x40]
0000000000113aa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000113aac	str	x19, [sp, #0x18]
0000000000113ab0	add	x0, sp, #0x18
0000000000113ab4	bl	__ZNSt3__16vectorINS_4pairIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS5_IS8_EEE16__destroy_vectorclB8ue170006Ev
0000000000113ab8	mov	x0, x20
0000000000113abc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontService::GetMeasurer(Font const&)`

- **符号原名**：`__ZN11FontService11GetMeasurerERK4Font`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000001134e8	sub	sp, sp, #0x40
00000000001134ec	stp	x22, x21, [sp, #0x10]
00000000001134f0	stp	x20, x19, [sp, #0x20]
00000000001134f4	stp	x29, x30, [sp, #0x30]
00000000001134f8	add	x29, sp, #0x30
00000000001134fc	mov	x20, x1
0000000000113500	mov	x22, x0
0000000000113504	mov	x19, x8
0000000000113508	add	x21, x0, #0x8
000000000011350c	mov	x0, x21
0000000000113510	bl	__ZNSt3__16__treeINS_12__value_typeI4FontN5boost10shared_ptrI18CwFontMeasurerBaseEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE4findIS2_EENS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEERKT_
0000000000113514	add	x8, x22, #0x10
0000000000113518	cmp	x8, x0
000000000011351c	b.eq	0x11353c
0000000000113520	ldp	x9, x8, [x0, #0x38]
0000000000113524	stp	x9, x8, [x19]
0000000000113528	cbz	x8, 0x113580
000000000011352c	add	x8, x8, #0x8
0000000000113530	mov	w9, #0x1
0000000000113534	ldadd	w9, w8, [x8]
0000000000113538	b	0x113580
000000000011353c	ldr	x8, [x22]
0000000000113540	ldr	x9, [x8, #0x68]
0000000000113544	mov	x8, x19
0000000000113548	mov	x0, x22
000000000011354c	mov	x1, x20
0000000000113550	blr	x9
0000000000113554	str	x20, [sp, #0x8]
0000000000113558	adrp	x2, 1383 ; 0x67a000
000000000011355c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000113560	add	x3, sp, #0x8
0000000000113564	mov	x4, sp
0000000000113568	mov	x0, x21
000000000011356c	mov	x1, x20
0000000000113570	bl	__ZNSt3__16__treeINS_12__value_typeI4FontN5boost10shared_ptrI18CwFontMeasurerBaseEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000113574	add	x0, x0, #0x38
0000000000113578	mov	x1, x19
000000000011357c	bl	__ZN5boost10shared_ptrI18CwFontMeasurerBaseEaSERKS2_
0000000000113580	ldp	x29, x30, [sp, #0x30]
0000000000113584	ldp	x20, x19, [sp, #0x20]
0000000000113588	ldp	x22, x21, [sp, #0x10]
000000000011358c	add	sp, sp, #0x40
0000000000113590	ret
0000000000113594	mov	x20, x0
0000000000113598	add	x0, x19, #0x8
000000000011359c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001135a0	mov	x0, x20
00000000001135a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontService::WideNameToID(__CFString const* const&, short) const`

- **符号原名**：`__ZNK11FontService12WideNameToIDERKPK10__CFStrings`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000113674	sub	sp, sp, #0x60
0000000000113678	stp	x20, x19, [sp, #0x40]
000000000011367c	stp	x29, x30, [sp, #0x50]
0000000000113680	add	x29, sp, #0x50
0000000000113684	mov	x19, x2
0000000000113688	mov	x20, x0
000000000011368c	ldr	x1, [x1]
0000000000113690	add	x0, sp, #0x20
0000000000113694	bl	0x5734d8 ; symbol stub for: __ZN10UTF8StringC1EPK10__CFString
0000000000113698	add	x8, sp, #0x8
000000000011369c	add	x0, sp, #0x20
00000000001136a0	bl	0x574c00 ; symbol stub for: __ZNK14UTF8StringBase13GetUTF8StringEv
00000000001136a4	ldr	x8, [x20]
00000000001136a8	ldr	x8, [x8, #0x20]
00000000001136ac	add	x1, sp, #0x8
00000000001136b0	mov	x0, x20
00000000001136b4	mov	x2, x19
00000000001136b8	blr	x8
00000000001136bc	mov	x19, x0
00000000001136c0	ldrsb	w8, [sp, #0x1f]
00000000001136c4	tbz	w8, #0x1f, 0x1136d0
00000000001136c8	ldr	x0, [sp, #0x8]
00000000001136cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001136d0	add	x0, sp, #0x20
00000000001136d4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000001136d8	mov	x0, x19
00000000001136dc	ldp	x29, x30, [sp, #0x50]
00000000001136e0	ldp	x20, x19, [sp, #0x40]
00000000001136e4	add	sp, sp, #0x60
00000000001136e8	ret
00000000001136ec	mov	x19, x0
00000000001136f0	ldrsb	w8, [sp, #0x1f]
00000000001136f4	tbz	w8, #0x1f, 0x113708
00000000001136f8	ldr	x0, [sp, #0x8]
00000000001136fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000113700	b	0x113708
0000000000113704	mov	x19, x0
0000000000113708	add	x0, sp, #0x20
000000000011370c	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000113710	mov	x0, x19
0000000000113714	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontService::IDToNameWide(short) const`

- **符号原名**：`__ZNK11FontService12IDToNameWideEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000113718	sub	sp, sp, #0x60
000000000011371c	stp	x20, x19, [sp, #0x40]
0000000000113720	stp	x29, x30, [sp, #0x50]
0000000000113724	add	x29, sp, #0x50
0000000000113728	ldr	x8, [x0]
000000000011372c	ldr	x9, [x8, #0x28]
0000000000113730	add	x8, sp, #0x8
0000000000113734	blr	x9
0000000000113738	add	x0, sp, #0x20
000000000011373c	add	x1, sp, #0x8
0000000000113740	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000113744	ldrsb	w8, [sp, #0x1f]
0000000000113748	tbz	w8, #0x1f, 0x113754
000000000011374c	ldr	x0, [sp, #0x8]
0000000000113750	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000113754	add	x0, sp, #0x20
0000000000113758	bl	0x574bf4 ; symbol stub for: __ZNK14UTF8StringBase11GetUIStringEv
000000000011375c	mov	x19, x0
0000000000113760	add	x0, sp, #0x20
0000000000113764	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000113768	mov	x0, x19
000000000011376c	ldp	x29, x30, [sp, #0x50]
0000000000113770	ldp	x20, x19, [sp, #0x40]
0000000000113774	add	sp, sp, #0x60
0000000000113778	ret
000000000011377c	mov	x19, x0
0000000000113780	add	x0, sp, #0x20
0000000000113784	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000113788	b	0x1137a0
000000000011378c	mov	x19, x0
0000000000113790	ldrsb	w8, [sp, #0x1f]
0000000000113794	tbz	w8, #0x1f, 0x1137a0
0000000000113798	ldr	x0, [sp, #0x8]
000000000011379c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001137a0	mov	x0, x19
00000000001137a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontService::UpdateMeasurer(boost::shared_ptr<CwFontMeasurerBase>, Font const&)`

- **符号原名**：`__ZN11FontService14UpdateMeasurerEN5boost10shared_ptrI18CwFontMeasurerBaseEERK4Font`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000113604	stp	x22, x21, [sp, #-0x30]!
0000000000113608	stp	x20, x19, [sp, #0x10]
000000000011360c	stp	x29, x30, [sp, #0x20]
0000000000113610	add	x29, sp, #0x20
0000000000113614	mov	x20, x2
0000000000113618	mov	x22, x0
000000000011361c	mov	x21, x8
0000000000113620	ldr	x0, [x1]
0000000000113624	cbz	x0, 0x11363c
0000000000113628	mov	x19, x1
000000000011362c	bl	__ZNK18CwFontMeasurerBase7GetFontEv
0000000000113630	mov	x1, x20
0000000000113634	bl	__ZneRK4FontS1_
0000000000113638	cbz	w0, 0x113658
000000000011363c	mov	x8, x21
0000000000113640	mov	x0, x22
0000000000113644	mov	x1, x20
0000000000113648	ldp	x29, x30, [sp, #0x20]
000000000011364c	ldp	x20, x19, [sp, #0x10]
0000000000113650	ldp	x22, x21, [sp], #0x30
0000000000113654	b	__ZN11FontService11GetMeasurerERK4Font
0000000000113658	ldp	x8, x9, [x19]
000000000011365c	stp	x8, x9, [x21]
0000000000113660	stp	xzr, xzr, [x19]
0000000000113664	ldp	x29, x30, [sp, #0x20]
0000000000113668	ldp	x20, x19, [sp, #0x10]
000000000011366c	ldp	x22, x21, [sp], #0x30
0000000000113670	ret
```

### `FontService::MakeFont(Font const&) const`

- **符号原名**：`__ZNK11FontService8MakeFontERK4Font`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001137b4	stp	x20, x19, [sp, #-0x20]!
00000000001137b8	stp	x29, x30, [sp, #0x10]
00000000001137bc	add	x29, sp, #0x10
00000000001137c0	mov	w0, #0x10
00000000001137c4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001137c8	mov	x19, x0
00000000001137cc	adrp	x1, 1286 ; 0x619000
00000000001137d0	add	x1, x1, #0x1bf ; literal pool for: "Not implemented"
00000000001137d4	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001137d8	adrp	x1, 1383 ; 0x67a000
00000000001137dc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001137e0	adrp	x2, 1383 ; 0x67a000
00000000001137e4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001137e8	mov	x0, x19
00000000001137ec	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001137f0	mov	x20, x0
00000000001137f4	mov	x0, x19
00000000001137f8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001137fc	mov	x0, x20
0000000000113800	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontService::GetAppFont() const`

- **符号原名**：`__ZNK11FontService10GetAppFontEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000113804	stp	x20, x19, [sp, #-0x20]!
0000000000113808	stp	x29, x30, [sp, #0x10]
000000000011380c	add	x29, sp, #0x10
0000000000113810	mov	w0, #0x10
0000000000113814	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000113818	mov	x19, x0
000000000011381c	adrp	x1, 1286 ; 0x619000
0000000000113820	add	x1, x1, #0x1bf ; literal pool for: "Not implemented"
0000000000113824	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000113828	adrp	x1, 1383 ; 0x67a000
000000000011382c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000113830	adrp	x2, 1383 ; 0x67a000
0000000000113834	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000113838	mov	x0, x19
000000000011383c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000113840	mov	x20, x0
0000000000113844	mov	x0, x19
0000000000113848	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000011384c	mov	x0, x20
0000000000113850	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontService::GetAppFontFamily() const`

- **符号原名**：`__ZNK11FontService16GetAppFontFamilyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000113854	stp	x20, x19, [sp, #-0x20]!
0000000000113858	stp	x29, x30, [sp, #0x10]
000000000011385c	add	x29, sp, #0x10
0000000000113860	mov	w0, #0x10
0000000000113864	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000113868	mov	x19, x0
000000000011386c	adrp	x1, 1286 ; 0x619000
0000000000113870	add	x1, x1, #0x1bf ; literal pool for: "Not implemented"
0000000000113874	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000113878	adrp	x1, 1383 ; 0x67a000
000000000011387c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000113880	adrp	x2, 1383 ; 0x67a000
0000000000113884	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000113888	mov	x0, x19
000000000011388c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000113890	mov	x20, x0
0000000000113894	mov	x0, x19
0000000000113898	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000011389c	mov	x0, x20
00000000001138a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontService::GetUIFont() const`

- **符号原名**：`__ZNK11FontService9GetUIFontEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001138a4	stp	x20, x19, [sp, #-0x20]!
00000000001138a8	stp	x29, x30, [sp, #0x10]
00000000001138ac	add	x29, sp, #0x10
00000000001138b0	mov	w0, #0x10
00000000001138b4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001138b8	mov	x19, x0
00000000001138bc	adrp	x1, 1286 ; 0x619000
00000000001138c0	add	x1, x1, #0x1bf ; literal pool for: "Not implemented"
00000000001138c4	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001138c8	adrp	x1, 1383 ; 0x67a000
00000000001138cc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001138d0	adrp	x2, 1383 ; 0x67a000
00000000001138d4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001138d8	mov	x0, x19
00000000001138dc	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001138e0	mov	x20, x0
00000000001138e4	mov	x0, x19
00000000001138e8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001138ec	mov	x0, x20
00000000001138f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontService::GetUIFontFamily() const`

- **符号原名**：`__ZNK11FontService15GetUIFontFamilyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001138f4	stp	x20, x19, [sp, #-0x20]!
00000000001138f8	stp	x29, x30, [sp, #0x10]
00000000001138fc	add	x29, sp, #0x10
0000000000113900	mov	w0, #0x10
0000000000113904	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000113908	mov	x19, x0
000000000011390c	adrp	x1, 1286 ; 0x619000
0000000000113910	add	x1, x1, #0x1bf ; literal pool for: "Not implemented"
0000000000113914	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000113918	adrp	x1, 1383 ; 0x67a000
000000000011391c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000113920	adrp	x2, 1383 ; 0x67a000
0000000000113924	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000113928	mov	x0, x19
000000000011392c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000113930	mov	x20, x0
0000000000113934	mov	x0, x19
0000000000113938	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000011393c	mov	x0, x20
0000000000113940	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontService::ClearCache()`

- **符号原名**：`__ZN11FontService10ClearCacheEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000113ac0	stp	x20, x19, [sp, #-0x20]!
0000000000113ac4	stp	x29, x30, [sp, #0x10]
0000000000113ac8	add	x29, sp, #0x10
0000000000113acc	mov	x19, x0
0000000000113ad0	ldr	x1, [x19, #0x10]!
0000000000113ad4	sub	x0, x19, #0x8
0000000000113ad8	bl	__ZNSt3__16__treeINS_12__value_typeI4FontN5boost10shared_ptrI18CwFontMeasurerBaseEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000113adc	stp	x19, xzr, [x19, #-0x8]
0000000000113ae0	str	xzr, [x19, #0x8]
0000000000113ae4	ldp	x29, x30, [sp, #0x10]
0000000000113ae8	ldp	x20, x19, [sp], #0x20
0000000000113aec	ret
```


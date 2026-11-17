# 类反汇编规范：`HighlightState`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HighlightState::HighlightState(DocumentBase&)` | 65 | Complex |
| `HighlightState::ClearStickyHotKeyHighlight()` | 2 | Trivial/Inline |
| `HighlightState::HighlightState(DocumentBase&)` | 1 | Trivial/Inline |
| `HighlightState::SetHidden(bool)` | 6 | Medium |
| `HighlightState::InvalidateHighlights()` | 23 | Medium |
| `HighlightState::IsHidden() const` | 2 | Trivial/Inline |
| `HighlightState::SetOptionKeyDown(bool)` | 6 | Medium |
| `HighlightState::SetShiftKeyDown(bool)` | 6 | Medium |
| `HighlightState::IsOptionKeyDown() const` | 2 | Trivial/Inline |
| `HighlightState::IsShiftKeyDown() const` | 2 | Trivial/Inline |
| `HighlightState::SetHighlightedObject(CDObject*)` | 17 | Medium |
| `HighlightState::GetHighlightedObject() const` | 2 | Trivial/Inline |
| `HighlightState::Draw()` | 22 | Medium |
| `HighlightState::DrawHighlightedObjectHighlights()` | 43 | Complex |
| `HighlightState::ShouldDrawHotKeyObjectHighlight() const` | 31 | Medium |
| `HighlightState::DrawHotKeyObjectHighlight()` | 44 | Complex |
| `HighlightState::GetHotKeyObject() const` | 2 | Trivial/Inline |
| `HighlightState::EnqueueHotKeyHighlightClearing()` | 18 | Medium |
| `HighlightState::Hider::Hider(HighlightState&)` | 17 | Medium |
| `HighlightState::Hider::Hider(HighlightState&)` | 17 | Medium |
| `HighlightState::Hider::~Hider()` | 16 | Medium |
| `HighlightState::Hider::~Hider()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HighlightState::HighlightState(DocumentBase&)`

- **符号原名**：`__ZN14HighlightStateC2ER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000003c15c4	sub	sp, sp, #0x60
00000000003c15c8	stp	x22, x21, [sp, #0x30]
00000000003c15cc	stp	x20, x19, [sp, #0x40]
00000000003c15d0	stp	x29, x30, [sp, #0x50]
00000000003c15d4	add	x29, sp, #0x50
00000000003c15d8	mov	x19, x0
00000000003c15dc	adrp	x8, 697 ; 0x67a000
00000000003c15e0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003c15e4	ldr	x8, [x8]
00000000003c15e8	str	x8, [sp, #0x28]
00000000003c15ec	add	x20, x0, #0x18
00000000003c15f0	stp	x1, xzr, [x0]
00000000003c15f4	str	wzr, [x0, #0x10]
00000000003c15f8	mov	w0, #0x20
00000000003c15fc	bl	0x5759bc ; symbol stub for: __Znwm
00000000003c1600	adrp	x8, 739 ; 0x6a4000
00000000003c1604	add	x8, x8, #0x1e0
00000000003c1608	adrp	x9, 0 ; 0x3c1000
00000000003c160c	add	x9, x9, #0x6c8
00000000003c1610	add	x8, x8, #0x10
00000000003c1614	stp	x8, x9, [x0]
00000000003c1618	stp	xzr, x19, [x0, #0x10]
00000000003c161c	str	x0, [sp, #0x20]
00000000003c1620	add	x21, sp, #0x8
00000000003c1624	add	x1, sp, #0x8
00000000003c1628	mov	x0, x20
00000000003c162c	bl	__ZN11DelayedTaskC1ERKNSt3__18functionIFvvEEE
00000000003c1630	ldr	x0, [sp, #0x20]
00000000003c1634	cmp	x0, x21
00000000003c1638	b.eq	0x3c1648
00000000003c163c	cbz	x0, 0x3c165c
00000000003c1640	mov	w8, #0x5
00000000003c1644	b	0x3c1650
00000000003c1648	mov	w8, #0x4
00000000003c164c	add	x0, sp, #0x8
00000000003c1650	ldr	x9, [x0]
00000000003c1654	ldr	x8, [x9, x8, lsl #3]
00000000003c1658	blr	x8
00000000003c165c	ldr	x8, [sp, #0x28]
00000000003c1660	adrp	x9, 697 ; 0x67a000
00000000003c1664	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003c1668	ldr	x9, [x9]
00000000003c166c	cmp	x9, x8
00000000003c1670	b.ne	0x3c168c
00000000003c1674	mov	x0, x19
00000000003c1678	ldp	x29, x30, [sp, #0x50]
00000000003c167c	ldp	x20, x19, [sp, #0x40]
00000000003c1680	ldp	x22, x21, [sp, #0x30]
00000000003c1684	add	sp, sp, #0x60
00000000003c1688	ret
00000000003c168c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003c1690	mov	x19, x0
00000000003c1694	ldr	x0, [sp, #0x20]
00000000003c1698	cmp	x0, x21
00000000003c169c	b.ne	0x3c16ac
00000000003c16a0	mov	w8, #0x4
00000000003c16a4	add	x0, sp, #0x8
00000000003c16a8	b	0x3c16b4
00000000003c16ac	cbz	x0, 0x3c16c0
00000000003c16b0	mov	w8, #0x5
00000000003c16b4	ldr	x9, [x0]
00000000003c16b8	ldr	x8, [x9, x8, lsl #3]
00000000003c16bc	blr	x8
00000000003c16c0	mov	x0, x19
00000000003c16c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HighlightState::DrawHotKeyObjectHighlight()`

- **符号原名**：`__ZN14HighlightState25DrawHotKeyObjectHighlightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000003c195c	sub	sp, sp, #0x90
00000000003c1960	stp	x20, x19, [sp, #0x70]
00000000003c1964	stp	x29, x30, [sp, #0x80]
00000000003c1968	add	x29, sp, #0x80
00000000003c196c	mov	x20, x0
00000000003c1970	ldr	x0, [x0]
00000000003c1974	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000003c1978	mov	x19, x0
00000000003c197c	ldr	x8, [x20]
00000000003c1980	ldr	x1, [x8, #0x268]
00000000003c1984	ldr	x2, [x0, #0x70]
00000000003c1988	sub	x0, x29, #0x20
00000000003c198c	bl	__ZN10CwPortBase10PageSetterC1ERS_PK4Page
00000000003c1990	ldr	x1, [x19, #0x70]
00000000003c1994	ldr	x8, [x20]
00000000003c1998	ldr	x2, [x8, #0x268]
00000000003c199c	mov	x0, sp
00000000003c19a0	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
00000000003c19a4	adrp	x8, 744 ; 0x6a9000
00000000003c19a8	add	x8, x8, #0xd08
00000000003c19ac	add	x8, x8, #0x10
00000000003c19b0	str	x8, [sp]
00000000003c19b4	ldr	x8, [x19]
00000000003c19b8	ldr	x8, [x8, #0x380]
00000000003c19bc	mov	x1, sp
00000000003c19c0	mov	x0, x19
00000000003c19c4	blr	x8
00000000003c19c8	mov	x0, sp
00000000003c19cc	bl	__ZN17ObjectHighlighterD2Ev
00000000003c19d0	sub	x0, x29, #0x20
00000000003c19d4	bl	__ZN10CwPortBase10PageSetterD1Ev
00000000003c19d8	ldp	x29, x30, [sp, #0x80]
00000000003c19dc	ldp	x20, x19, [sp, #0x70]
00000000003c19e0	add	sp, sp, #0x90
00000000003c19e4	ret
00000000003c19e8	mov	x19, x0
00000000003c19ec	mov	x0, sp
00000000003c19f0	bl	__ZN17ObjectHighlighterD2Ev
00000000003c19f4	b	0x3c19fc
00000000003c19f8	mov	x19, x0
00000000003c19fc	sub	x0, x29, #0x20
00000000003c1a00	bl	__ZN10CwPortBase10PageSetterD1Ev
00000000003c1a04	mov	x0, x19
00000000003c1a08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HighlightState::DrawHighlightedObjectHighlights()`

- **符号原名**：`__ZN14HighlightState31DrawHighlightedObjectHighlightsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000003c1834	sub	sp, sp, #0x90
00000000003c1838	stp	x20, x19, [sp, #0x70]
00000000003c183c	stp	x29, x30, [sp, #0x80]
00000000003c1840	add	x29, sp, #0x80
00000000003c1844	mov	x19, x0
00000000003c1848	ldp	x8, x20, [x0]
00000000003c184c	ldr	x1, [x8, #0x268]
00000000003c1850	ldr	x2, [x20, #0x70]
00000000003c1854	sub	x0, x29, #0x20
00000000003c1858	bl	__ZN10CwPortBase10PageSetterC1ERS_PK4Page
00000000003c185c	ldr	x1, [x20, #0x70]
00000000003c1860	ldr	x8, [x19]
00000000003c1864	ldr	x2, [x8, #0x268]
00000000003c1868	mov	x0, sp
00000000003c186c	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
00000000003c1870	adrp	x8, 744 ; 0x6a9000
00000000003c1874	add	x8, x8, #0xd08
00000000003c1878	add	x8, x8, #0x10
00000000003c187c	str	x8, [sp]
00000000003c1880	ldr	x0, [x19, #0x8]
00000000003c1884	ldrb	w2, [x19, #0x12]
00000000003c1888	ldrb	w3, [x19, #0x11]
00000000003c188c	ldr	x8, [x0]
00000000003c1890	ldr	x8, [x8, #0x268]
00000000003c1894	mov	x1, sp
00000000003c1898	blr	x8
00000000003c189c	mov	x0, sp
00000000003c18a0	bl	__ZN17ObjectHighlighterD2Ev
00000000003c18a4	sub	x0, x29, #0x20
00000000003c18a8	bl	__ZN10CwPortBase10PageSetterD1Ev
00000000003c18ac	ldp	x29, x30, [sp, #0x80]
00000000003c18b0	ldp	x20, x19, [sp, #0x70]
00000000003c18b4	add	sp, sp, #0x90
00000000003c18b8	ret
00000000003c18bc	mov	x19, x0
00000000003c18c0	mov	x0, sp
00000000003c18c4	bl	__ZN17ObjectHighlighterD2Ev
00000000003c18c8	b	0x3c18d0
00000000003c18cc	mov	x19, x0
00000000003c18d0	sub	x0, x29, #0x20
00000000003c18d4	bl	__ZN10CwPortBase10PageSetterD1Ev
00000000003c18d8	mov	x0, x19
00000000003c18dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HighlightState::ShouldDrawHotKeyObjectHighlight() const`

- **符号原名**：`__ZNK14HighlightState31ShouldDrawHotKeyObjectHighlightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000003c18e0	stp	x20, x19, [sp, #-0x20]!
00000000003c18e4	stp	x29, x30, [sp, #0x10]
00000000003c18e8	add	x29, sp, #0x10
00000000003c18ec	mov	x19, x0
00000000003c18f0	ldr	x0, [x0]
00000000003c18f4	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000003c18f8	cbz	x0, 0x3c1918
00000000003c18fc	ldr	x0, [x19]
00000000003c1900	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000003c1904	ldr	x8, [x0, #0x18]
00000000003c1908	cbnz	x8, 0x3c1914
00000000003c190c	ldrb	w8, [x0, #0x20]
00000000003c1910	cbz	w8, 0x3c1924
00000000003c1914	mov	w0, #0x0
00000000003c1918	ldp	x29, x30, [sp, #0x10]
00000000003c191c	ldp	x20, x19, [sp], #0x20
00000000003c1920	ret
00000000003c1924	ldr	x0, [x19]
00000000003c1928	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000003c192c	bl	__ZNK8CDObject24ShouldDrawHotKeyFeedbackEv
00000000003c1930	cbz	w0, 0x3c1918
00000000003c1934	ldp	x0, x20, [x19]
00000000003c1938	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000003c193c	cmp	x20, x0
00000000003c1940	b.eq	0x3c1954
00000000003c1944	ldrb	w8, [x19, #0x13]
00000000003c1948	cmp	w8, #0x0
00000000003c194c	cset	w0, ne
00000000003c1950	b	0x3c1918
00000000003c1954	mov	w0, #0x1
00000000003c1958	b	0x3c1918
```

### `HighlightState::InvalidateHighlights()`

- **符号原名**：`__ZN14HighlightState20InvalidateHighlightsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000003c16ec	stp	x20, x19, [sp, #-0x20]!
00000000003c16f0	stp	x29, x30, [sp, #0x10]
00000000003c16f4	add	x29, sp, #0x10
00000000003c16f8	mov	x19, x0
00000000003c16fc	ldr	x0, [x0, #0x8]
00000000003c1700	cbz	x0, 0x3c1708
00000000003c1704	bl	__ZNK8CDObject22InvalidateHighlightingEv
00000000003c1708	ldr	x0, [x19]
00000000003c170c	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000003c1710	cbz	x0, 0x3c173c
00000000003c1714	ldr	x0, [x19]
00000000003c1718	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000003c171c	ldr	x8, [x19, #0x8]
00000000003c1720	cmp	x0, x8
00000000003c1724	b.eq	0x3c173c
00000000003c1728	ldr	x0, [x19]
00000000003c172c	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000003c1730	ldp	x29, x30, [sp, #0x10]
00000000003c1734	ldp	x20, x19, [sp], #0x20
00000000003c1738	b	__ZNK8CDObject22InvalidateHighlightingEv
00000000003c173c	ldp	x29, x30, [sp, #0x10]
00000000003c1740	ldp	x20, x19, [sp], #0x20
00000000003c1744	ret
```

### `HighlightState::Draw()`

- **符号原名**：`__ZN14HighlightState4DrawEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000003c17dc	stp	x20, x19, [sp, #-0x20]!
00000000003c17e0	stp	x29, x30, [sp, #0x10]
00000000003c17e4	add	x29, sp, #0x10
00000000003c17e8	ldrb	w8, [x0, #0x10]
00000000003c17ec	cbz	w8, 0x3c17fc
00000000003c17f0	ldp	x29, x30, [sp, #0x10]
00000000003c17f4	ldp	x20, x19, [sp], #0x20
00000000003c17f8	ret
00000000003c17fc	mov	x19, x0
00000000003c1800	ldr	x8, [x0, #0x8]
00000000003c1804	cbz	x8, 0x3c1818
00000000003c1808	mov	x0, x19
00000000003c180c	ldp	x29, x30, [sp, #0x10]
00000000003c1810	ldp	x20, x19, [sp], #0x20
00000000003c1814	b	__ZN14HighlightState31DrawHighlightedObjectHighlightsEv
00000000003c1818	mov	x0, x19
00000000003c181c	bl	__ZNK14HighlightState31ShouldDrawHotKeyObjectHighlightEv
00000000003c1820	cbz	w0, 0x3c17f0
00000000003c1824	mov	x0, x19
00000000003c1828	ldp	x29, x30, [sp, #0x10]
00000000003c182c	ldp	x20, x19, [sp], #0x20
00000000003c1830	b	__ZN14HighlightState25DrawHotKeyObjectHighlightEv
```

### `HighlightState::EnqueueHotKeyHighlightClearing()`

- **符号原名**：`__ZN14HighlightState30EnqueueHotKeyHighlightClearingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003c1a14	stp	x20, x19, [sp, #-0x20]!
00000000003c1a18	stp	x29, x30, [sp, #0x10]
00000000003c1a1c	add	x29, sp, #0x10
00000000003c1a20	mov	x19, x0
00000000003c1a24	mov	w8, #0x1
00000000003c1a28	strb	w8, [x0, #0x13]
00000000003c1a2c	adrp	x0, 621 ; 0x62e000
00000000003c1a30	add	x0, x0, #0x413 ; literal pool for: "hotObjectLifetime"
00000000003c1a34	bl	__Z14GetPrefIntegerPKc
00000000003c1a38	scvtf	d0, w0
00000000003c1a3c	adrp	x8, 471 ; 0x598000
00000000003c1a40	ldr	d1, [x8, #0xba0]
00000000003c1a44	fmul	d0, d0, d1
00000000003c1a48	add	x0, x19, #0x18
00000000003c1a4c	fcvtzu	w1, d0
00000000003c1a50	ldp	x29, x30, [sp, #0x10]
00000000003c1a54	ldp	x20, x19, [sp], #0x20
00000000003c1a58	b	__ZN11DelayedTask28PrimeWithDelayInMillisecondsEj
```

### `HighlightState::SetHighlightedObject(CDObject*)`

- **符号原名**：`__ZN14HighlightState20SetHighlightedObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003c1790	stp	x20, x19, [sp, #-0x20]!
00000000003c1794	stp	x29, x30, [sp, #0x10]
00000000003c1798	add	x29, sp, #0x10
00000000003c179c	ldr	x8, [x0, #0x8]
00000000003c17a0	cmp	x8, x1
00000000003c17a4	b.eq	0x3c17c8
00000000003c17a8	mov	x20, x1
00000000003c17ac	mov	x19, x0
00000000003c17b0	bl	__ZN14HighlightState20InvalidateHighlightsEv
00000000003c17b4	str	x20, [x19, #0x8]
00000000003c17b8	mov	x0, x19
00000000003c17bc	ldp	x29, x30, [sp, #0x10]
00000000003c17c0	ldp	x20, x19, [sp], #0x20
00000000003c17c4	b	__ZN14HighlightState20InvalidateHighlightsEv
00000000003c17c8	ldp	x29, x30, [sp, #0x10]
00000000003c17cc	ldp	x20, x19, [sp], #0x20
00000000003c17d0	ret
```

### `HighlightState::Hider::Hider(HighlightState&)`

- **符号原名**：`__ZN14HighlightState5HiderC2ERS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003c1a5c	stp	x20, x19, [sp, #-0x20]!
00000000003c1a60	stp	x29, x30, [sp, #0x10]
00000000003c1a64	add	x29, sp, #0x10
00000000003c1a68	mov	x19, x0
00000000003c1a6c	str	x1, [x0]
00000000003c1a70	ldrb	w8, [x1, #0x10]
00000000003c1a74	strb	w8, [x0, #0x8]
00000000003c1a78	cmp	w8, #0x1
00000000003c1a7c	b.eq	0x3c1a90
00000000003c1a80	mov	w8, #0x1
00000000003c1a84	strb	w8, [x1, #0x10]
00000000003c1a88	mov	x0, x1
00000000003c1a8c	bl	__ZN14HighlightState20InvalidateHighlightsEv
00000000003c1a90	mov	x0, x19
00000000003c1a94	ldp	x29, x30, [sp, #0x10]
00000000003c1a98	ldp	x20, x19, [sp], #0x20
00000000003c1a9c	ret
```

### `HighlightState::Hider::Hider(HighlightState&)`

- **符号原名**：`__ZN14HighlightState5HiderC1ERS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003c1aa0	stp	x20, x19, [sp, #-0x20]!
00000000003c1aa4	stp	x29, x30, [sp, #0x10]
00000000003c1aa8	add	x29, sp, #0x10
00000000003c1aac	mov	x19, x0
00000000003c1ab0	str	x1, [x0]
00000000003c1ab4	ldrb	w8, [x1, #0x10]
00000000003c1ab8	strb	w8, [x0, #0x8]
00000000003c1abc	cmp	w8, #0x1
00000000003c1ac0	b.eq	0x3c1ad4
00000000003c1ac4	mov	w8, #0x1
00000000003c1ac8	strb	w8, [x1, #0x10]
00000000003c1acc	mov	x0, x1
00000000003c1ad0	bl	__ZN14HighlightState20InvalidateHighlightsEv
00000000003c1ad4	mov	x0, x19
00000000003c1ad8	ldp	x29, x30, [sp, #0x10]
00000000003c1adc	ldp	x20, x19, [sp], #0x20
00000000003c1ae0	ret
```

### `HighlightState::Hider::~Hider()`

- **符号原名**：`__ZN14HighlightState5HiderD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003c1ae4	stp	x20, x19, [sp, #-0x20]!
00000000003c1ae8	stp	x29, x30, [sp, #0x10]
00000000003c1aec	add	x29, sp, #0x10
00000000003c1af0	mov	x19, x0
00000000003c1af4	ldr	x0, [x0]
00000000003c1af8	ldrb	w8, [x19, #0x8]
00000000003c1afc	ldrb	w9, [x0, #0x10]
00000000003c1b00	cmp	w9, w8
00000000003c1b04	b.eq	0x3c1b10
00000000003c1b08	strb	w8, [x0, #0x10]
00000000003c1b0c	bl	__ZN14HighlightState20InvalidateHighlightsEv
00000000003c1b10	mov	x0, x19
00000000003c1b14	ldp	x29, x30, [sp, #0x10]
00000000003c1b18	ldp	x20, x19, [sp], #0x20
00000000003c1b1c	ret
00000000003c1b20	bl	___clang_call_terminate
```

### `HighlightState::SetHidden(bool)`

- **符号原名**：`__ZN14HighlightState9SetHiddenEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000003c16d4	ldrb	w8, [x0, #0x10]
00000000003c16d8	cmp	w8, w1
00000000003c16dc	b.ne	0x3c16e4
00000000003c16e0	ret
00000000003c16e4	strb	w1, [x0, #0x10]
00000000003c16e8	b	__ZN14HighlightState20InvalidateHighlightsEv
```

### `HighlightState::SetOptionKeyDown(bool)`

- **符号原名**：`__ZN14HighlightState16SetOptionKeyDownEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000003c1750	ldrb	w8, [x0, #0x11]
00000000003c1754	cmp	w8, w1
00000000003c1758	b.ne	0x3c1760
00000000003c175c	ret
00000000003c1760	strb	w1, [x0, #0x11]
00000000003c1764	b	__ZN14HighlightState20InvalidateHighlightsEv
```

### `HighlightState::SetShiftKeyDown(bool)`

- **符号原名**：`__ZN14HighlightState15SetShiftKeyDownEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000003c1768	ldrb	w8, [x0, #0x12]
00000000003c176c	cmp	w8, w1
00000000003c1770	b.ne	0x3c1778
00000000003c1774	ret
00000000003c1778	strb	w1, [x0, #0x12]
00000000003c177c	b	__ZN14HighlightState20InvalidateHighlightsEv
```


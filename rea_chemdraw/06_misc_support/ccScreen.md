# 类反汇编规范：`ccScreen`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：37

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccScreen::GetDriverVersion()` | 74 | Complex |
| `ccScreen::ccScreen(ccMoleculeOrReaction const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*, csTimeout*)` | 83 | Complex |
| `ccScreen::ccScreen(ccMoleculeOrReaction const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*, csTimeout*)` | 1 | Trivial/Inline |
| `ccScreen::ccScreen(ccScreen const&)` | 24 | Medium |
| `ccScreen::operator=(ccScreen const&)` | 19 | Medium |
| `ccScreen::ccScreen(ccScreen const&)` | 1 | Trivial/Inline |
| `ccScreen::operator&=(ccScreen const&)` | 22 | Medium |
| `ccScreen::InitializeStaticMembersToMakeThreadSafe()` | 1 | Trivial/Inline |
| `ccScreen::~ccScreen()` | 17 | Medium |
| `ccScreen::~ccScreen()` | 17 | Medium |
| `ccScreen::~ccScreen()` | 18 | Medium |
| `ccScreen::Succeeded() const` | 5 | Medium |
| `ccScreen::GetScreenParameters() const` | 3 | Trivial/Inline |
| `ccScreen::GetMstVersion() const` | 3 | Trivial/Inline |
| `ccScreen::GetScreenWidth() const` | 8 | Medium |
| `ccScreen::IsQuery() const` | 3 | Trivial/Inline |
| `ccScreen::GetFlags() const` | 3 | Trivial/Inline |
| `ccScreen::GetSearchOpts() const` | 3 | Trivial/Inline |
| `ccScreen::StatisticsAreAvailable() const` | 3 | Trivial/Inline |
| `ccScreen::GetStructure() const` | 4 | Trivial/Inline |
| `ccScreen::GetBitset() const` | 3 | Trivial/Inline |
| `ccScreen::GetBitset(ScreenParameters::SegmentType) const` | 2 | Trivial/Inline |
| `ccScreen::IsCharged() const` | 2 | Trivial/Inline |
| `ccScreen::IsIsotopic() const` | 15 | Medium |
| `ccScreen::IsTruncated() const` | 3 | Trivial/Inline |
| `ccScreen::MatchesTargetBitscreen(void const*, unsigned long, bool) const` | 2 | Trivial/Inline |
| `ccScreen::MatchesTargetBitscreen(void const*, bool) const` | 2 | Trivial/Inline |
| `ccScreen::MatchTanimoto(void const*) const` | 2 | Trivial/Inline |
| `ccScreen::Tanimoto(ccSet const&, ccSet const&, bool)` | 1 | Trivial/Inline |
| `ccScreen::ClearStereoBits(ccSet&)` | 13 | Medium |
| `ccScreen::IsBitUnused(unsigned short, int)` | 6 | Medium |
| `ccScreen::ContainsBenzene() const` | 2 | Trivial/Inline |
| `ccScreen::ContainsCyclohexane() const` | 2 | Trivial/Inline |
| `ccScreen::DumpScreenInfo(bool) const` | 4 | Trivial/Inline |
| `ccScreen::DumpHeader() const` | 2 | Trivial/Inline |
| `ccScreen::DumpSummary(bool) const` | 2 | Trivial/Inline |
| `ccScreen::GetStatistics() const` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccScreen::ccScreen(ccMoleculeOrReaction const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*, csTimeout*)`

- **符号原名**：`__ZN8ccScreenC2ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
000000000034b92c	sub	sp, sp, #0x70
000000000034b930	stp	x28, x27, [sp, #0x10]
000000000034b934	stp	x26, x25, [sp, #0x20]
000000000034b938	stp	x24, x23, [sp, #0x30]
000000000034b93c	stp	x22, x21, [sp, #0x40]
000000000034b940	stp	x20, x19, [sp, #0x50]
000000000034b944	stp	x29, x30, [sp, #0x60]
000000000034b948	add	x29, sp, #0x60
000000000034b94c	mov	x20, x7
000000000034b950	mov	x21, x6
000000000034b954	mov	x22, x5
000000000034b958	mov	x23, x4
000000000034b95c	mov	x24, x3
000000000034b960	mov	x25, x2
000000000034b964	mov	x26, x1
000000000034b968	mov	x19, x0
000000000034b96c	bl	__ZN8ccObjectC2Ev
000000000034b970	adrp	x8, 1659 ; 0x9c6000
000000000034b974	add	x8, x8, #0x738
000000000034b978	str	x8, [x0]
000000000034b97c	adrp	x1, 1655 ; 0x9c2000
000000000034b980	add	x1, x1, #0x98
000000000034b984	adrp	x2, 1657 ; 0x9c4000
000000000034b988	add	x2, x2, #0x78
000000000034b98c	mov	x0, x26
000000000034b990	mov	x3, #0x0
000000000034b994	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000034b998	cbz	x0, 0x34b9d0
000000000034b99c	mov	x27, x0
000000000034b9a0	mov	w0, #0x190
000000000034b9a4	bl	0x889298 ; symbol stub for: __Znwm
000000000034b9a8	mov	x26, x0
000000000034b9ac	mov	x1, x27
000000000034b9b0	mov	x2, x25
000000000034b9b4	mov	x3, x24
000000000034b9b8	mov	x4, x23
000000000034b9bc	mov	x5, x22
000000000034b9c0	mov	x6, x21
000000000034b9c4	mov	x7, x20
000000000034b9c8	bl	__ZN21ccScreen_ReactionImplC2ERK10ccReactionN8ccScreen9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS3_11ScreenFlagsEP10ScreenStatP9csTimeout
000000000034b9cc	b	0x34ba24
000000000034b9d0	adrp	x1, 1655 ; 0x9c2000
000000000034b9d4	add	x1, x1, #0x98
000000000034b9d8	adrp	x2, 1674 ; 0x9d5000
000000000034b9dc	add	x2, x2, #0xc68
000000000034b9e0	mov	x0, x26
000000000034b9e4	mov	x3, #0x0
000000000034b9e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000034b9ec	mov	x27, x0
000000000034b9f0	mov	w0, #0x288
000000000034b9f4	bl	0x889298 ; symbol stub for: __Znwm
000000000034b9f8	mov	x26, x0
000000000034b9fc	mov	w8, #-0x1
000000000034ba00	str	w8, [sp]
000000000034ba04	mov	x1, x27
000000000034ba08	mov	x2, x25
000000000034ba0c	mov	x3, x24
000000000034ba10	mov	x4, x23
000000000034ba14	mov	x5, x22
000000000034ba18	mov	x6, x21
000000000034ba1c	mov	x7, x20
000000000034ba20	bl	__ZN21ccScreen_MoleculeImplC2ERK10ccMoleculeN8ccScreen9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS3_11ScreenFlagsEP10ScreenStatP9csTimeouti
000000000034ba24	str	x26, [x19, #0x18]
000000000034ba28	mov	x0, x19
000000000034ba2c	ldp	x29, x30, [sp, #0x60]
000000000034ba30	ldp	x20, x19, [sp, #0x50]
000000000034ba34	ldp	x22, x21, [sp, #0x40]
000000000034ba38	ldp	x24, x23, [sp, #0x30]
000000000034ba3c	ldp	x26, x25, [sp, #0x20]
000000000034ba40	ldp	x28, x27, [sp, #0x10]
000000000034ba44	add	sp, sp, #0x70
000000000034ba48	ret
000000000034ba4c	b	0x34ba54
000000000034ba50	b	0x34ba64
000000000034ba54	mov	x20, x0
000000000034ba58	mov	x0, x26
000000000034ba5c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034ba60	b	0x34ba68
000000000034ba64	mov	x20, x0
000000000034ba68	mov	x0, x19
000000000034ba6c	bl	__ZN8ccObjectD2Ev
000000000034ba70	mov	x0, x20
000000000034ba74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen::GetDriverVersion()`

- **符号原名**：`__ZN8ccScreen16GetDriverVersionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
000000000034b804	sub	sp, sp, #0x70
000000000034b808	stp	x20, x19, [sp, #0x50]
000000000034b80c	stp	x29, x30, [sp, #0x60]
000000000034b810	add	x29, sp, #0x60
000000000034b814	mov	x19, x8
000000000034b818	adrp	x8, 1692 ; 0x9e7000
000000000034b81c	add	x8, x8, #0xe86
000000000034b820	ldrh	w0, [x8]
000000000034b824	add	x8, sp, #0x18
000000000034b828	mov	x1, #0x0
000000000034b82c	bl	__ZN2cs8NumToStrEiPKc
000000000034b830	add	x0, sp, #0x18
000000000034b834	mov	w1, #0x2f
000000000034b838	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000034b83c	ldur	q0, [sp, #0x18]
000000000034b840	str	q0, [sp, #0x30]
000000000034b844	ldr	x8, [sp, #0x28]
000000000034b848	str	x8, [sp, #0x40]
000000000034b84c	stp	xzr, xzr, [sp, #0x20]
000000000034b850	str	xzr, [sp, #0x18]
000000000034b854	adrp	x1, 1498 ; 0x925000
000000000034b858	add	x1, x1, #0xf30 ; literal pool for: "11.04.12"
000000000034b85c	mov	x20, sp
000000000034b860	mov	x0, sp
000000000034b864	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000034b868	ldrb	w8, [sp, #0x17]
000000000034b86c	sxtb	w9, w8
000000000034b870	ldp	x10, x11, [sp]
000000000034b874	cmp	w9, #0x0
000000000034b878	csel	x1, x10, x20, lt
000000000034b87c	csel	x2, x11, x8, lt
000000000034b880	add	x0, sp, #0x30
000000000034b884	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000034b888	ldr	q0, [x0]
000000000034b88c	str	q0, [x19]
000000000034b890	ldr	x8, [x0, #0x10]
000000000034b894	str	x8, [x19, #0x10]
000000000034b898	stp	xzr, xzr, [x0, #0x8]
000000000034b89c	str	xzr, [x0]
000000000034b8a0	ldrsb	w8, [sp, #0x17]
000000000034b8a4	tbz	w8, #0x1f, 0x34b8b0
000000000034b8a8	ldr	x0, [sp]
000000000034b8ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034b8b0	ldrsb	w8, [sp, #0x47]
000000000034b8b4	tbz	w8, #0x1f, 0x34b8c0
000000000034b8b8	ldr	x0, [sp, #0x30]
000000000034b8bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034b8c0	ldrsb	w8, [sp, #0x2f]
000000000034b8c4	tbz	w8, #0x1f, 0x34b8d0
000000000034b8c8	ldr	x0, [sp, #0x18]
000000000034b8cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034b8d0	ldp	x29, x30, [sp, #0x60]
000000000034b8d4	ldp	x20, x19, [sp, #0x50]
000000000034b8d8	add	sp, sp, #0x70
000000000034b8dc	ret
000000000034b8e0	mov	x19, x0
000000000034b8e4	ldrsb	w8, [sp, #0x17]
000000000034b8e8	tbz	w8, #0x1f, 0x34b8fc
000000000034b8ec	ldr	x0, [sp]
000000000034b8f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034b8f4	b	0x34b8fc
000000000034b8f8	mov	x19, x0
000000000034b8fc	ldrsb	w8, [sp, #0x47]
000000000034b900	tbz	w8, #0x1f, 0x34b914
000000000034b904	ldr	x0, [sp, #0x30]
000000000034b908	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034b90c	b	0x34b914
000000000034b910	mov	x19, x0
000000000034b914	ldrsb	w8, [sp, #0x2f]
000000000034b918	tbz	w8, #0x1f, 0x34b924
000000000034b91c	ldr	x0, [sp, #0x18]
000000000034b920	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034b924	mov	x0, x19
000000000034b928	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen::ccScreen(ccScreen const&)`

- **符号原名**：`__ZN8ccScreenC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000034ba8c	stp	x20, x19, [sp, #-0x20]!
000000000034ba90	stp	x29, x30, [sp, #0x10]
000000000034ba94	add	x29, sp, #0x10
000000000034ba98	mov	x20, x1
000000000034ba9c	mov	x19, x0
000000000034baa0	bl	__ZN8ccObjectC2Ev
000000000034baa4	adrp	x8, 1659 ; 0x9c6000
000000000034baa8	add	x8, x8, #0x738
000000000034baac	str	x8, [x0]
000000000034bab0	str	xzr, [x0, #0x18]
000000000034bab4	ldr	x0, [x20, #0x18]
000000000034bab8	ldr	x8, [x0]
000000000034babc	ldr	x8, [x8, #0x20]
000000000034bac0	blr	x8
000000000034bac4	str	x0, [x19, #0x18]
000000000034bac8	mov	x0, x19
000000000034bacc	ldp	x29, x30, [sp, #0x10]
000000000034bad0	ldp	x20, x19, [sp], #0x20
000000000034bad4	ret
000000000034bad8	mov	x20, x0
000000000034badc	mov	x0, x19
000000000034bae0	bl	__ZN8ccObjectD2Ev
000000000034bae4	mov	x0, x20
000000000034bae8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen::operator&=(ccScreen const&)`

- **符号原名**：`__ZN8ccScreenaNERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000034bb3c	stp	x20, x19, [sp, #-0x20]!
000000000034bb40	stp	x29, x30, [sp, #0x10]
000000000034bb44	add	x29, sp, #0x10
000000000034bb48	ldr	x20, [x0, #0x18]
000000000034bb4c	cbz	x20, 0x34bb6c
000000000034bb50	ldr	x8, [x1, #0x18]
000000000034bb54	cbz	x8, 0x34bb88
000000000034bb58	add	x1, x8, #0xc0
000000000034bb5c	add	x0, x20, #0xc0
000000000034bb60	bl	__ZN5ccSetaNERKS_
000000000034bb64	strb	wzr, [x20, #0x174]
000000000034bb68	b	0x34bb88
000000000034bb6c	mov	x19, x0
000000000034bb70	str	xzr, [x0, #0x18]
000000000034bb74	ldr	x0, [x1, #0x18]
000000000034bb78	ldr	x8, [x0]
000000000034bb7c	ldr	x8, [x8, #0x20]
000000000034bb80	blr	x8
000000000034bb84	str	x0, [x19, #0x18]
000000000034bb88	ldp	x29, x30, [sp, #0x10]
000000000034bb8c	ldp	x20, x19, [sp], #0x20
000000000034bb90	ret
```

### `ccScreen::operator=(ccScreen const&)`

- **符号原名**：`__ZN8ccScreenaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000034baec	stp	x20, x19, [sp, #-0x20]!
000000000034baf0	stp	x29, x30, [sp, #0x10]
000000000034baf4	add	x29, sp, #0x10
000000000034baf8	mov	x20, x1
000000000034bafc	mov	x19, x0
000000000034bb00	ldr	x0, [x0, #0x18]
000000000034bb04	cbz	x0, 0x34bb14
000000000034bb08	ldr	x8, [x0]
000000000034bb0c	ldr	x8, [x8, #0x8]
000000000034bb10	blr	x8
000000000034bb14	str	xzr, [x19, #0x18]
000000000034bb18	ldr	x0, [x20, #0x18]
000000000034bb1c	ldr	x8, [x0]
000000000034bb20	ldr	x8, [x8, #0x20]
000000000034bb24	blr	x8
000000000034bb28	str	x0, [x19, #0x18]
000000000034bb2c	ldp	x29, x30, [sp, #0x10]
000000000034bb30	ldp	x20, x19, [sp], #0x20
000000000034bb34	ret
```

### `ccScreen::~ccScreen()`

- **符号原名**：`__ZN8ccScreenD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000034bc20	stp	x20, x19, [sp, #-0x20]!
000000000034bc24	stp	x29, x30, [sp, #0x10]
000000000034bc28	add	x29, sp, #0x10
000000000034bc2c	mov	x19, x0
000000000034bc30	adrp	x8, 1659 ; 0x9c6000
000000000034bc34	add	x8, x8, #0x738
000000000034bc38	str	x8, [x0]
000000000034bc3c	ldr	x0, [x0, #0x18]
000000000034bc40	cbz	x0, 0x34bc50
000000000034bc44	ldr	x8, [x0]
000000000034bc48	ldr	x8, [x8, #0x8]
000000000034bc4c	blr	x8
000000000034bc50	str	xzr, [x19, #0x18]
000000000034bc54	mov	x0, x19
000000000034bc58	bl	__ZN8ccObjectD2Ev
000000000034bc5c	ldp	x29, x30, [sp, #0x10]
000000000034bc60	ldp	x20, x19, [sp], #0x20
000000000034bc64	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccScreen::~ccScreen()`

- **符号原名**：`__ZN8ccScreenD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000034bb98	stp	x20, x19, [sp, #-0x20]!
000000000034bb9c	stp	x29, x30, [sp, #0x10]
000000000034bba0	add	x29, sp, #0x10
000000000034bba4	mov	x19, x0
000000000034bba8	adrp	x8, 1659 ; 0x9c6000
000000000034bbac	add	x8, x8, #0x738
000000000034bbb0	str	x8, [x0]
000000000034bbb4	ldr	x0, [x0, #0x18]
000000000034bbb8	cbz	x0, 0x34bbc8
000000000034bbbc	ldr	x8, [x0]
000000000034bbc0	ldr	x8, [x8, #0x8]
000000000034bbc4	blr	x8
000000000034bbc8	str	xzr, [x19, #0x18]
000000000034bbcc	mov	x0, x19
000000000034bbd0	ldp	x29, x30, [sp, #0x10]
000000000034bbd4	ldp	x20, x19, [sp], #0x20
000000000034bbd8	b	__ZN8ccObjectD2Ev
```

### `ccScreen::~ccScreen()`

- **符号原名**：`__ZN8ccScreenD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000034bbdc	stp	x20, x19, [sp, #-0x20]!
000000000034bbe0	stp	x29, x30, [sp, #0x10]
000000000034bbe4	add	x29, sp, #0x10
000000000034bbe8	mov	x19, x0
000000000034bbec	adrp	x8, 1659 ; 0x9c6000
000000000034bbf0	add	x8, x8, #0x738
000000000034bbf4	str	x8, [x0]
000000000034bbf8	ldr	x0, [x0, #0x18]
000000000034bbfc	cbz	x0, 0x34bc0c
000000000034bc00	ldr	x8, [x0]
000000000034bc04	ldr	x8, [x8, #0x8]
000000000034bc08	blr	x8
000000000034bc0c	str	xzr, [x19, #0x18]
000000000034bc10	mov	x0, x19
000000000034bc14	ldp	x29, x30, [sp, #0x10]
000000000034bc18	ldp	x20, x19, [sp], #0x20
000000000034bc1c	b	__ZN8ccObjectD2Ev
```

### `ccScreen::IsIsotopic() const`

- **符号原名**：`__ZNK8ccScreen10IsIsotopicEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000034be8c	stp	x29, x30, [sp, #-0x10]!
000000000034be90	mov	x29, sp
000000000034be94	ldr	x8, [x0, #0x18]
000000000034be98	ldr	w1, [x8, #0x170]
000000000034be9c	cmn	w1, #0x1
000000000034bea0	b.eq	0x34bebc
000000000034bea4	add	x0, x8, #0xc0
000000000034bea8	bl	__ZNK5ccSet5IsMemEi
000000000034beac	cmp	w0, #0x0
000000000034beb0	mov	w8, #0x1
000000000034beb4	cneg	w0, w8, eq
000000000034beb8	b	0x34bec0
000000000034bebc	mov	w0, #0x0
000000000034bec0	ldp	x29, x30, [sp], #0x10
000000000034bec4	ret
```

### `ccScreen::ClearStereoBits(ccSet&)`

- **符号原名**：`__ZN8ccScreen15ClearStereoBitsER5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000034c688	stp	x20, x19, [sp, #-0x20]!
000000000034c68c	stp	x29, x30, [sp, #0x10]
000000000034c690	add	x29, sp, #0x10
000000000034c694	mov	x19, x0
000000000034c698	mov	w1, #0x10f
000000000034c69c	mov	w2, #0x0
000000000034c6a0	bl	__ZN5ccSet6SetMemEib
000000000034c6a4	mov	x0, x19
000000000034c6a8	mov	w1, #0x110
000000000034c6ac	mov	w2, #0x0
000000000034c6b0	ldp	x29, x30, [sp, #0x10]
000000000034c6b4	ldp	x20, x19, [sp], #0x20
000000000034c6b8	b	__ZN5ccSet6SetMemEib
```

### `ccScreen::GetStatistics() const`

- **符号原名**：`__ZNK8ccScreen13GetStatisticsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000034cf94	stp	x20, x19, [sp, #-0x20]!
000000000034cf98	stp	x29, x30, [sp, #0x10]
000000000034cf9c	add	x29, sp, #0x10
000000000034cfa0	ldr	x19, [x0, #0x18]
000000000034cfa4	ldr	x0, [x19, #0x178]
000000000034cfa8	cbz	x0, 0x34cfb4
000000000034cfac	bl	__ZN10ScreenStat12Analyze_PrivEv
000000000034cfb0	ldr	x0, [x19, #0x178]
000000000034cfb4	ldp	x29, x30, [sp, #0x10]
000000000034cfb8	ldp	x20, x19, [sp], #0x20
000000000034cfbc	ret
```

### `ccScreen::GetScreenWidth() const`

- **符号原名**：`__ZNK8ccScreen14GetScreenWidthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000034bc94	stp	x29, x30, [sp, #-0x10]!
000000000034bc98	mov	x29, sp
000000000034bc9c	ldr	x8, [x0, #0x18]
000000000034bca0	add	x0, x8, #0x58
000000000034bca4	bl	__ZNK16ScreenParameters20GetTotalWidthInBytesEv
000000000034bca8	lsl	w0, w0, #3
000000000034bcac	ldp	x29, x30, [sp], #0x10
000000000034bcb0	ret
```

### `ccScreen::IsBitUnused(unsigned short, int)`

- **符号原名**：`__ZN8ccScreen11IsBitUnusedEti`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000034c6f0	sub	w8, w0, #0x18
000000000034c6f4	cmp	w8, #0x25
000000000034c6f8	and	w8, w1, #0xfffffffe
000000000034c6fc	ccmp	w8, #0x14, #0x0, lo
000000000034c700	cset	w0, eq
000000000034c704	ret
```

### `ccScreen::Succeeded() const`

- **符号原名**：`__ZNK8ccScreen9SucceededEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000034bc68	ldr	x8, [x0, #0x18]
000000000034bc6c	ldrb	w8, [x8, #0x175]
000000000034bc70	cmp	w8, #0x0
000000000034bc74	cset	w0, eq
000000000034bc78	ret
```


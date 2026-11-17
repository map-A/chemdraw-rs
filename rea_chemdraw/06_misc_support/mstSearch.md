# 类反汇编规范：`mstSearch`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：37

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstSearch::DiagnosticInfo::DiagnosticInfo()` | 21 | Medium |
| `mstSearch::DiagnosticInfo::DiagnosticInfo()` | 21 | Medium |
| `mstSearch::DiagnosticInfo::~DiagnosticInfo()` | 19 | Medium |
| `mstSearch::DiagnosticInfo::~DiagnosticInfo()` | 1 | Trivial/Inline |
| `mstSearch::DiagnosticInfo::~DiagnosticInfo()` | 5 | Medium |
| `mstSearch::DiagnosticInfo::Zero()` | 6 | Medium |
| `mstSearch::DiagnosticInfo::ScreeningEfficiency() const` | 11 | Medium |
| `mstSearch::mstSearch()` | 18 | Medium |
| `mstSearch::mstSearch()` | 1 | Trivial/Inline |
| `mstSearch::~mstSearch()` | 9 | Medium |
| `mstSearch::~mstSearch()` | 9 | Medium |
| `mstSearch::Construct(MolDB_Mst const&, MolQuery const&, csTimeout_Base*, bool (*)(AbasHitMapPerComponent const&, void*), void*)` | 2 | Trivial/Inline |
| `mstSearch::GetSearchTypeStr() const` | 2 | Trivial/Inline |
| `mstSearch::GetManifoldStructure(int) const` | 12 | Medium |
| `mstSearch::DumpMstQueryToDiskFile() const` | 2 | Trivial/Inline |
| `mstSearch::GetMolQuery() const` | 3 | Trivial/Inline |
| `mstSearch::GetNumInManifold() const` | 7 | Medium |
| `mstSearch::GetStructureBitscreen(int, ScreenParameters const*) const` | 6 | Medium |
| `mstSearch::IsMolSearch() const` | 3 | Trivial/Inline |
| `mstSearch::IsValidHit(int, bool*)` | 2 | Trivial/Inline |
| `mstSearch::NumAbasTimeouts() const` | 3 | Trivial/Inline |
| `mstSearch::GetNumTargets() const` | 3 | Trivial/Inline |
| `mstSearch::GetNumScreenHits() const` | 3 | Trivial/Inline |
| `mstSearch::GetStructHitMap() const` | 2 | Trivial/Inline |
| `mstSearch::UsesHitAB() const` | 10 | Medium |
| `mstSearch::GetTanCoef() const` | 3 | Trivial/Inline |
| `mstSearch::FindHitHighlighting(ccMoleculeOrReaction const&, bool, ccSet&, ccSet&, AbasHitMapPerComponent*)` | 3 | Trivial/Inline |
| `mstSearch::GetDiagnosticInfo() const` | 2 | Trivial/Inline |
| `mstSearch::CollectSlowestTargets(int)` | 11 | Medium |
| `mstSearch::SetCallbackToReportEachTargetsTime(void (*)(mstSearch::StructureTimingPair const&, void*), void*)` | 4 | Trivial/Inline |
| `mstSearch::SelectKeyfile(ccSearchOptions const&, ccMoleculeOrReaction const&)` | 1 | Trivial/Inline |
| `mstSearch::SetDiagnosticTarget(int)` | 3 | Trivial/Inline |
| `mstSearch::GetDiagnosticTarget() const` | 3 | Trivial/Inline |
| `mstSearch::WhyTargetWasNotHit() const` | 11 | Medium |
| `mstSearch::PrepMolwtQuery(char const*, double*, double*)` | 1 | Trivial/Inline |
| `mstSearch::GetRevisedSearchOptions() const` | 3 | Trivial/Inline |
| `mstSearch::GetScreenParameters() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstSearch::DiagnosticInfo::DiagnosticInfo()`

- **符号原名**：`__ZN9mstSearch14DiagnosticInfoC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000004ed7fc	stp	x29, x30, [sp, #-0x10]!
00000000004ed800	mov	x29, sp
00000000004ed804	bl	__ZN8ccObjectC2Ev
00000000004ed808	adrp	x8, 1245 ; 0x9ca000
00000000004ed80c	add	x8, x8, #0xd70
00000000004ed810	str	x8, [x0]
00000000004ed814	stur	xzr, [x0, #0x14]
00000000004ed818	stur	xzr, [x0, #0x24]
00000000004ed81c	stur	xzr, [x0, #0x1c]
00000000004ed820	strb	wzr, [x0, #0x2c]
00000000004ed824	stp	xzr, xzr, [x0, #0x30]
00000000004ed828	str	wzr, [x0, #0x40]
00000000004ed82c	adrp	x8, 1245 ; 0x9ca000
00000000004ed830	add	x8, x8, #0xdd8
00000000004ed834	add	x8, x8, #0x10
00000000004ed838	str	x8, [x0, #0x48]
00000000004ed83c	str	wzr, [x0, #0x50]
00000000004ed840	stp	xzr, xzr, [x0, #0x60]
00000000004ed844	str	xzr, [x0, #0x58]
00000000004ed848	ldp	x29, x30, [sp], #0x10
00000000004ed84c	ret
```

### `mstSearch::DiagnosticInfo::DiagnosticInfo()`

- **符号原名**：`__ZN9mstSearch14DiagnosticInfoC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000004ed850	stp	x29, x30, [sp, #-0x10]!
00000000004ed854	mov	x29, sp
00000000004ed858	bl	__ZN8ccObjectC2Ev
00000000004ed85c	adrp	x8, 1245 ; 0x9ca000
00000000004ed860	add	x8, x8, #0xd70
00000000004ed864	str	x8, [x0]
00000000004ed868	stur	xzr, [x0, #0x14]
00000000004ed86c	stur	xzr, [x0, #0x24]
00000000004ed870	stur	xzr, [x0, #0x1c]
00000000004ed874	strb	wzr, [x0, #0x2c]
00000000004ed878	stp	xzr, xzr, [x0, #0x30]
00000000004ed87c	str	wzr, [x0, #0x40]
00000000004ed880	adrp	x8, 1245 ; 0x9ca000
00000000004ed884	add	x8, x8, #0xdd8
00000000004ed888	add	x8, x8, #0x10
00000000004ed88c	str	x8, [x0, #0x48]
00000000004ed890	str	wzr, [x0, #0x50]
00000000004ed894	stp	xzr, xzr, [x0, #0x60]
00000000004ed898	str	xzr, [x0, #0x58]
00000000004ed89c	ldp	x29, x30, [sp], #0x10
00000000004ed8a0	ret
```

### `mstSearch::DiagnosticInfo::~DiagnosticInfo()`

- **符号原名**：`__ZN9mstSearch14DiagnosticInfoD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000004ed8a4	stp	x20, x19, [sp, #-0x20]!
00000000004ed8a8	stp	x29, x30, [sp, #0x10]
00000000004ed8ac	add	x29, sp, #0x10
00000000004ed8b0	mov	x19, x0
00000000004ed8b4	adrp	x8, 1245 ; 0x9ca000
00000000004ed8b8	add	x8, x8, #0xd70
00000000004ed8bc	str	x8, [x0]
00000000004ed8c0	adrp	x8, 1245 ; 0x9ca000
00000000004ed8c4	add	x8, x8, #0xdd8
00000000004ed8c8	add	x8, x8, #0x10
00000000004ed8cc	str	x8, [x0, #0x48]
00000000004ed8d0	ldr	x0, [x0, #0x58]
00000000004ed8d4	cbz	x0, 0x4ed8e0
00000000004ed8d8	str	x0, [x19, #0x60]
00000000004ed8dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ed8e0	mov	x0, x19
00000000004ed8e4	ldp	x29, x30, [sp, #0x10]
00000000004ed8e8	ldp	x20, x19, [sp], #0x20
00000000004ed8ec	b	__ZN8ccObjectD2Ev
```

### `mstSearch::mstSearch()`

- **符号原名**：`__ZN9mstSearchC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000004ef974	stp	x20, x19, [sp, #-0x20]!
00000000004ef978	stp	x29, x30, [sp, #0x10]
00000000004ef97c	add	x29, sp, #0x10
00000000004ef980	mov	x19, x0
00000000004ef984	mov	w0, #0x440
00000000004ef988	bl	0x889298 ; symbol stub for: __Znwm
00000000004ef98c	mov	x20, x0
00000000004ef990	bl	__ZN13mstSearch_ImpC2Ev
00000000004ef994	str	x20, [x19]
00000000004ef998	mov	x0, x19
00000000004ef99c	ldp	x29, x30, [sp, #0x10]
00000000004ef9a0	ldp	x20, x19, [sp], #0x20
00000000004ef9a4	ret
00000000004ef9a8	mov	x19, x0
00000000004ef9ac	mov	x0, x20
00000000004ef9b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ef9b4	mov	x0, x19
00000000004ef9b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch::GetManifoldStructure(int) const`

- **符号原名**：`__ZNK9mstSearch20GetManifoldStructureEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000004efa48	stp	x29, x30, [sp, #-0x10]!
00000000004efa4c	mov	x29, sp
00000000004efa50	ldr	x0, [x0]
00000000004efa54	ldrb	w8, [x0, #0x220]
00000000004efa58	cbz	w8, 0x4efa6c
00000000004efa5c	mov	x2, #0x0
00000000004efa60	bl	__ZNK11ccAbasQuery16GetManifoldQueryEiPK16ScreenParameters
00000000004efa64	ldr	x0, [x0]
00000000004efa68	b	0x4efa70
00000000004efa6c	mov	x0, #0x0
00000000004efa70	ldp	x29, x30, [sp], #0x10
00000000004efa74	ret
```

### `mstSearch::DiagnosticInfo::ScreeningEfficiency() const`

- **符号原名**：`__ZNK9mstSearch14DiagnosticInfo19ScreeningEfficiencyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000004ed960	ldr	w8, [x0, #0x14]
00000000004ed964	cbz	w8, 0x4ed984
00000000004ed968	ldp	w9, w10, [x0, #0x18]
00000000004ed96c	sub	w9, w8, w9
00000000004ed970	sub	w8, w8, w10
00000000004ed974	scvtf	d0, w9
00000000004ed978	scvtf	d1, w8
00000000004ed97c	fdiv	d0, d0, d1
00000000004ed980	ret
00000000004ed984	movi	d0, #0000000000000000
00000000004ed988	ret
```

### `mstSearch::CollectSlowestTargets(int)`

- **符号原名**：`__ZN9mstSearch21CollectSlowestTargetsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000004efb48	ldr	x8, [x0]
00000000004efb4c	str	w1, [x8, #0x3e8]
00000000004efb50	sxtw	x1, w1
00000000004efb54	ldr	x9, [x8, #0x3f8]
00000000004efb58	ldr	x10, [x8, #0x3f0]
00000000004efb5c	sub	x9, x9, x10
00000000004efb60	cmp	x1, x9, asr #3
00000000004efb64	b.hs	0x4efb70
00000000004efb68	add	x0, x8, #0x3f0
00000000004efb6c	b	__ZNSt3__16vectorIN9mstSearch19StructureTimingPairENS_9allocatorIS2_EEE6resizeEm
00000000004efb70	ret
```

### `mstSearch::WhyTargetWasNotHit() const`

- **符号原名**：`__ZNK9mstSearch18WhyTargetWasNotHitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000004efba0	ldr	x9, [x0]
00000000004efba4	ldrsb	w10, [x9, #0xbf]
00000000004efba8	tbnz	w10, #0x1f, 0x4efbc0
00000000004efbac	ldr	q0, [x9, #0xa8]!
00000000004efbb0	ldr	x9, [x9, #0x10]
00000000004efbb4	str	x9, [x8, #0x10]
00000000004efbb8	str	q0, [x8]
00000000004efbbc	ret
00000000004efbc0	ldp	x1, x2, [x9, #0xa8]
00000000004efbc4	mov	x0, x8
00000000004efbc8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `mstSearch::UsesHitAB() const`

- **符号原名**：`__ZNK9mstSearch9UsesHitABEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000004efb00	ldr	x8, [x0]
00000000004efb04	ldrb	w9, [x8, #0x220]
00000000004efb08	cbz	w9, 0x4efb20
00000000004efb0c	ldr	w8, [x8, #0x58]
00000000004efb10	and	w8, w8, #0x3
00000000004efb14	cmp	w8, #0x2
00000000004efb18	cset	w0, ne
00000000004efb1c	ret
00000000004efb20	mov	w0, #0x0
00000000004efb24	ret
```

### `mstSearch::~mstSearch()`

- **符号原名**：`__ZN9mstSearchD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004ef9c0	stp	x20, x19, [sp, #-0x20]!
00000000004ef9c4	stp	x29, x30, [sp, #0x10]
00000000004ef9c8	add	x29, sp, #0x10
00000000004ef9cc	mov	x19, x0
00000000004ef9d0	bl	__Z13DeleteAndNullI13mstSearch_ImpEvRPT_
00000000004ef9d4	mov	x0, x19
00000000004ef9d8	ldp	x29, x30, [sp, #0x10]
00000000004ef9dc	ldp	x20, x19, [sp], #0x20
00000000004ef9e0	ret
```

### `mstSearch::~mstSearch()`

- **符号原名**：`__ZN9mstSearchD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004efa14	stp	x20, x19, [sp, #-0x20]!
00000000004efa18	stp	x29, x30, [sp, #0x10]
00000000004efa1c	add	x29, sp, #0x10
00000000004efa20	mov	x19, x0
00000000004efa24	bl	__Z13DeleteAndNullI13mstSearch_ImpEvRPT_
00000000004efa28	mov	x0, x19
00000000004efa2c	ldp	x29, x30, [sp, #0x10]
00000000004efa30	ldp	x20, x19, [sp], #0x20
00000000004efa34	ret
```

### `mstSearch::GetNumInManifold() const`

- **符号原名**：`__ZNK9mstSearch16GetNumInManifoldEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000004efa8c	ldr	x8, [x0]
00000000004efa90	ldrb	w9, [x8, #0x220]
00000000004efa94	cbz	w9, 0x4efaa0
00000000004efa98	add	x0, x8, #0x8
00000000004efa9c	b	__ZNK15ccQueryManifold13NumInManifoldEv
00000000004efaa0	mov	w0, #0x0
00000000004efaa4	ret
```

### `mstSearch::DiagnosticInfo::Zero()`

- **符号原名**：`__ZN9mstSearch14DiagnosticInfo4ZeroEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000004ed948	stur	xzr, [x0, #0x1c]
00000000004ed94c	stur	xzr, [x0, #0x14]
00000000004ed950	stur	xzr, [x0, #0x24]
00000000004ed954	stp	xzr, xzr, [x0, #0x30]
00000000004ed958	str	wzr, [x0, #0x40]
00000000004ed95c	ret
```

### `mstSearch::GetStructureBitscreen(int, ScreenParameters const*) const`

- **符号原名**：`__ZNK9mstSearch21GetStructureBitscreenEiPK16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000004efaa8	ldr	x0, [x0]
00000000004efaac	ldrb	w8, [x0, #0x220]
00000000004efab0	cbz	w8, 0x4efab8
00000000004efab4	b	__ZNK11ccAbasQuery21GetStructureBitscreenEiPK16ScreenParameters
00000000004efab8	mov	x0, #0x0
00000000004efabc	ret
```

### `mstSearch::DiagnosticInfo::~DiagnosticInfo()`

- **符号原名**：`__ZN9mstSearch14DiagnosticInfoD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004ed934	stp	x29, x30, [sp, #-0x10]!
00000000004ed938	mov	x29, sp
00000000004ed93c	bl	__ZN9mstSearch14DiagnosticInfoD2Ev
00000000004ed940	ldp	x29, x30, [sp], #0x10
00000000004ed944	b	0x889280 ; symbol stub for: __ZdlPv
```


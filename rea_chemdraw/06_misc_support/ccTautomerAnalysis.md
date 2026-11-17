# 类反汇编规范：`ccTautomerAnalysis`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：23

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccTautomerAnalysis::ccTautomerAnalysis(ccMolecule const&, unsigned int)` | 32 | Medium |
| `ccTautomerAnalysis::ccTautomerAnalysis(ccMolecule const&, unsigned int)` | 1 | Trivial/Inline |
| `ccTautomerAnalysis::~ccTautomerAnalysis()` | 17 | Medium |
| `ccTautomerAnalysis::~ccTautomerAnalysis()` | 17 | Medium |
| `ccTautomerAnalysis::~ccTautomerAnalysis()` | 18 | Medium |
| `ccTautomerAnalysis::operator==(ccTautomerAnalysis const&) const` | 3 | Trivial/Inline |
| `ccTautomerAnalysis::SetMolecule(ccMolecule const&, unsigned int)` | 2 | Trivial/Inline |
| `ccTautomerAnalysis::GetMolecule() const` | 3 | Trivial/Inline |
| `ccTautomerAnalysis::IdentifyTautomericRegions()` | 2 | Trivial/Inline |
| `ccTautomerAnalysis::DumpPerceptionSets() const` | 2 | Trivial/Inline |
| `ccTautomerAnalysis::DumpTautomericRegions(bool) const` | 2 | Trivial/Inline |
| `ccTautomerAnalysis::GetTautomericRegions() const` | 3 | Trivial/Inline |
| `ccTautomerAnalysis::GetAtomsRegion(int) const` | 2 | Trivial/Inline |
| `ccTautomerAnalysis::GetBondsRegion(int) const` | 23 | Medium |
| `ccTautomerAnalysis::AllTautomericBonds() const` | 3 | Trivial/Inline |
| `ccTautomerAnalysis::GetCyclicallyAlternatingBonds() const` | 3 | Trivial/Inline |
| `ccTautomerAnalysis::GetAllHyFlipAtoms() const` | 2 | Trivial/Inline |
| `ccTautomerAnalysis::IsBondSmeary(int) const` | 17 | Medium |
| `ccTautomerAnalysis::GetStereoFreeBonds() const` | 2 | Trivial/Inline |
| `ccTautomerAnalysis::RectifyAttachments(int, int&, int&, int&) const` | 2 | Trivial/Inline |
| `ccTautomerAnalysis::GetTautomerFlagsAndVersion()` | 5 | Medium |
| `ccTautomerAnalysis::TimedOut() const` | 3 | Trivial/Inline |
| `ccTautomerAnalysis::OnChangeParent(ccMolecule const*)` | 6 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccTautomerAnalysis::ccTautomerAnalysis(ccMolecule const&, unsigned int)`

- **符号原名**：`__ZN18ccTautomerAnalysisC2ERK10ccMoleculej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000004afbb0	stp	x22, x21, [sp, #-0x30]!
00000000004afbb4	stp	x20, x19, [sp, #0x10]
00000000004afbb8	stp	x29, x30, [sp, #0x20]
00000000004afbbc	add	x29, sp, #0x20
00000000004afbc0	mov	x20, x2
00000000004afbc4	mov	x21, x1
00000000004afbc8	mov	x19, x0
00000000004afbcc	bl	__ZN8ccObjectC2Ev
00000000004afbd0	adrp	x8, 1307 ; 0x9ca000
00000000004afbd4	add	x8, x8, #0xe0
00000000004afbd8	str	x8, [x0]
00000000004afbdc	mov	w0, #0x150
00000000004afbe0	bl	0x889298 ; symbol stub for: __Znwm
00000000004afbe4	mov	x22, x0
00000000004afbe8	mov	x1, x21
00000000004afbec	mov	x2, x20
00000000004afbf0	bl	__ZN10ccTaut_ImpC2ERK10ccMoleculej
00000000004afbf4	str	x22, [x19, #0x18]
00000000004afbf8	mov	x0, x19
00000000004afbfc	ldp	x29, x30, [sp, #0x20]
00000000004afc00	ldp	x20, x19, [sp, #0x10]
00000000004afc04	ldp	x22, x21, [sp], #0x30
00000000004afc08	ret
00000000004afc0c	mov	x20, x0
00000000004afc10	mov	x0, x22
00000000004afc14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afc18	b	0x4afc20
00000000004afc1c	mov	x20, x0
00000000004afc20	mov	x0, x19
00000000004afc24	bl	__ZN8ccObjectD2Ev
00000000004afc28	mov	x0, x20
00000000004afc2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccTautomerAnalysis::GetBondsRegion(int) const`

- **符号原名**：`__ZNK18ccTautomerAnalysis14GetBondsRegionEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000004b059c	stp	x22, x21, [sp, #-0x30]!
00000000004b05a0	stp	x20, x19, [sp, #0x10]
00000000004b05a4	stp	x29, x30, [sp, #0x20]
00000000004b05a8	add	x29, sp, #0x20
00000000004b05ac	ldr	x21, [x0, #0x18]
00000000004b05b0	ldp	x19, x8, [x21, #0x130]
00000000004b05b4	cmp	x19, x8
00000000004b05b8	b.eq	0x4b05e0
00000000004b05bc	mov	x20, x1
00000000004b05c0	mov	x0, x19
00000000004b05c4	mov	x1, x20
00000000004b05c8	bl	__ZNK5ccSet5IsMemEi
00000000004b05cc	tbnz	w0, #0x0, 0x4b05e4
00000000004b05d0	add	x19, x19, #0x278
00000000004b05d4	ldr	x8, [x21, #0x138]
00000000004b05d8	cmp	x19, x8
00000000004b05dc	b.ne	0x4b05c0
00000000004b05e0	mov	x19, #0x0
00000000004b05e4	mov	x0, x19
00000000004b05e8	ldp	x29, x30, [sp, #0x20]
00000000004b05ec	ldp	x20, x19, [sp, #0x10]
00000000004b05f0	ldp	x22, x21, [sp], #0x30
00000000004b05f4	ret
```

### `ccTautomerAnalysis::~ccTautomerAnalysis()`

- **符号原名**：`__ZN18ccTautomerAnalysisD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000004afcc0	stp	x20, x19, [sp, #-0x20]!
00000000004afcc4	stp	x29, x30, [sp, #0x10]
00000000004afcc8	add	x29, sp, #0x10
00000000004afccc	mov	x19, x0
00000000004afcd0	adrp	x8, 1307 ; 0x9ca000
00000000004afcd4	add	x8, x8, #0xe0
00000000004afcd8	str	x8, [x0]
00000000004afcdc	ldr	x0, [x0, #0x18]
00000000004afce0	cbz	x0, 0x4afcf0
00000000004afce4	ldr	x8, [x0]
00000000004afce8	ldr	x8, [x8, #0x8]
00000000004afcec	blr	x8
00000000004afcf0	str	xzr, [x19, #0x18]
00000000004afcf4	mov	x0, x19
00000000004afcf8	bl	__ZN8ccObjectD2Ev
00000000004afcfc	ldp	x29, x30, [sp, #0x10]
00000000004afd00	ldp	x20, x19, [sp], #0x20
00000000004afd04	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccTautomerAnalysis::~ccTautomerAnalysis()`

- **符号原名**：`__ZN18ccTautomerAnalysisD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000004afc38	stp	x20, x19, [sp, #-0x20]!
00000000004afc3c	stp	x29, x30, [sp, #0x10]
00000000004afc40	add	x29, sp, #0x10
00000000004afc44	mov	x19, x0
00000000004afc48	adrp	x8, 1307 ; 0x9ca000
00000000004afc4c	add	x8, x8, #0xe0
00000000004afc50	str	x8, [x0]
00000000004afc54	ldr	x0, [x0, #0x18]
00000000004afc58	cbz	x0, 0x4afc68
00000000004afc5c	ldr	x8, [x0]
00000000004afc60	ldr	x8, [x8, #0x8]
00000000004afc64	blr	x8
00000000004afc68	str	xzr, [x19, #0x18]
00000000004afc6c	mov	x0, x19
00000000004afc70	ldp	x29, x30, [sp, #0x10]
00000000004afc74	ldp	x20, x19, [sp], #0x20
00000000004afc78	b	__ZN8ccObjectD2Ev
```

### `ccTautomerAnalysis::~ccTautomerAnalysis()`

- **符号原名**：`__ZN18ccTautomerAnalysisD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000004afc7c	stp	x20, x19, [sp, #-0x20]!
00000000004afc80	stp	x29, x30, [sp, #0x10]
00000000004afc84	add	x29, sp, #0x10
00000000004afc88	mov	x19, x0
00000000004afc8c	adrp	x8, 1307 ; 0x9ca000
00000000004afc90	add	x8, x8, #0xe0
00000000004afc94	str	x8, [x0]
00000000004afc98	ldr	x0, [x0, #0x18]
00000000004afc9c	cbz	x0, 0x4afcac
00000000004afca0	ldr	x8, [x0]
00000000004afca4	ldr	x8, [x8, #0x8]
00000000004afca8	blr	x8
00000000004afcac	str	xzr, [x19, #0x18]
00000000004afcb0	mov	x0, x19
00000000004afcb4	ldp	x29, x30, [sp, #0x10]
00000000004afcb8	ldp	x20, x19, [sp], #0x20
00000000004afcbc	b	__ZN8ccObjectD2Ev
```

### `ccTautomerAnalysis::IsBondSmeary(int) const`

- **符号原名**：`__ZNK18ccTautomerAnalysis12IsBondSmearyEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000004b0720	stp	x20, x19, [sp, #-0x20]!
00000000004b0724	stp	x29, x30, [sp, #0x10]
00000000004b0728	add	x29, sp, #0x10
00000000004b072c	mov	x19, x1
00000000004b0730	ldr	x20, [x0, #0x18]
00000000004b0734	add	x0, x20, #0x80
00000000004b0738	bl	__ZNK5ccSet5IsMemEi
00000000004b073c	tbz	w0, #0x0, 0x4b0750
00000000004b0740	mov	w0, #0x1
00000000004b0744	ldp	x29, x30, [sp, #0x10]
00000000004b0748	ldp	x20, x19, [sp], #0x20
00000000004b074c	ret
00000000004b0750	add	x0, x20, #0x28
00000000004b0754	mov	x1, x19
00000000004b0758	ldp	x29, x30, [sp, #0x10]
00000000004b075c	ldp	x20, x19, [sp], #0x20
00000000004b0760	b	__ZNK5ccSet5IsMemEi
```

### `ccTautomerAnalysis::OnChangeParent(ccMolecule const*)`

- **符号原名**：`__ZN18ccTautomerAnalysis14OnChangeParentEPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000004b0940	ldr	x8, [x0, #0x18]
00000000004b0944	ldrb	w9, [x8, #0x20]
00000000004b0948	cbz	w9, 0x4b0950
00000000004b094c	ret
00000000004b0950	str	x1, [x8, #0x18]
00000000004b0954	ret
```

### `ccTautomerAnalysis::GetTautomerFlagsAndVersion()`

- **符号原名**：`__ZN18ccTautomerAnalysis26GetTautomerFlagsAndVersionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004b0920	stp	x29, x30, [sp, #-0x10]!
00000000004b0924	mov	x29, sp
00000000004b0928	bl	__Z6ccGlobv
00000000004b092c	ldp	x29, x30, [sp], #0x10
00000000004b0930	b	__ZNK9ccGlobals33GetCurrentTautomerFlagsAndVersionEv
```


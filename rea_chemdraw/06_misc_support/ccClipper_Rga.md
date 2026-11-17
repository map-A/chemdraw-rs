# 类反汇编规范：`ccClipper_Rga`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccClipper_Rga::ccClipper_Rga(ccRGroupTable&, ccMolecule const&, ccSearchOptions const&, bool, int)` | 35 | Complex |
| `ccClipper_Rga::ccClipper_Rga(ccRGroupTable&, ccMolecule const&, ccSearchOptions const&, bool, int)` | 1 | Trivial/Inline |
| `ccClipper_Rga::ccClipper_Rga(ccRGroupTable&, ccMolecule const&, ccSearchOptions const&, unsigned int, int, ccClipperSummary*)` | 36 | Complex |
| `ccClipper_Rga::ccClipper_Rga(ccRGroupTable&, ccMolecule const&, ccSearchOptions const&, unsigned int, int, ccClipperSummary*)` | 1 | Trivial/Inline |
| `ccClipper_Rga::~ccClipper_Rga()` | 13 | Medium |
| `ccClipper_Rga::~ccClipper_Rga()` | 1 | Trivial/Inline |
| `ccClipper_Rga::AddCandidate(ccMoleculeOrReaction const&, unsigned int, AbasHitMap const*)` | 2 | Trivial/Inline |
| `ccClipper_Rga::GetAnswer()` | 12 | Medium |
| `ccClipper_Rga::GetRGroupTable() const` | 3 | Trivial/Inline |
| `ccClipper_Rga::NumCandidatesAccepted() const` | 4 | Trivial/Inline |
| `ccClipper_Rga::GetSubstituent(int, unsigned int, int*, bool*) const` | 5 | Medium |
| `ccClipper_Rga::GetSubstituent(int, unsigned int, unsigned int, int*, bool*) const` | 2 | Trivial/Inline |
| `ccClipper_Rga::ImbueRGroupTableWithHydrogens()` | 2 | Trivial/Inline |
| `ccClipper_Rga::GetTagOfRow(int) const` | 2 | Trivial/Inline |
| `ccClipper_Rga::GetAnswerRGroupOrder()` | 3 | Trivial/Inline |
| `ccClipper_Rga::SetAnswerRGroupOrder(cs::CW_Sense)` | 3 | Trivial/Inline |
| `ccClipper_Rga::GetLimitToQueryRGroups()` | 3 | Trivial/Inline |
| `ccClipper_Rga::SetLimitToQueryRGroups(bool)` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccClipper_Rga::ccClipper_Rga(ccRGroupTable&, ccMolecule const&, ccSearchOptions const&, unsigned int, int, ccClipperSummary*)`

- **符号原名**：`__ZN13ccClipper_RgaC2ER13ccRGroupTableRK10ccMoleculeRK15ccSearchOptionsjiP16ccClipperSummary`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000054e7bc	stp	x26, x25, [sp, #-0x50]!
000000000054e7c0	stp	x24, x23, [sp, #0x10]
000000000054e7c4	stp	x22, x21, [sp, #0x20]
000000000054e7c8	stp	x20, x19, [sp, #0x30]
000000000054e7cc	stp	x29, x30, [sp, #0x40]
000000000054e7d0	add	x29, sp, #0x40
000000000054e7d4	mov	x21, x6
000000000054e7d8	mov	x22, x5
000000000054e7dc	mov	x23, x4
000000000054e7e0	mov	x24, x3
000000000054e7e4	mov	x25, x2
000000000054e7e8	mov	x26, x1
000000000054e7ec	mov	x19, x0
000000000054e7f0	mov	w0, #0x708
000000000054e7f4	bl	0x889298 ; symbol stub for: __Znwm
000000000054e7f8	mov	x20, x0
000000000054e7fc	mov	x1, x26
000000000054e800	mov	x2, x25
000000000054e804	mov	x3, x24
000000000054e808	mov	x4, x23
000000000054e80c	mov	x5, x22
000000000054e810	mov	x6, x21
000000000054e814	bl	__ZN11Clipper_RgaC2ER13ccRGroupTableRK10ccMoleculeRK15ccSearchOptionsjiP16ccClipperSummary
000000000054e818	str	x20, [x19]
000000000054e81c	mov	x0, x19
000000000054e820	ldp	x29, x30, [sp, #0x40]
000000000054e824	ldp	x20, x19, [sp, #0x30]
000000000054e828	ldp	x22, x21, [sp, #0x20]
000000000054e82c	ldp	x24, x23, [sp, #0x10]
000000000054e830	ldp	x26, x25, [sp], #0x50
000000000054e834	ret
000000000054e838	mov	x19, x0
000000000054e83c	mov	x0, x20
000000000054e840	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054e844	mov	x0, x19
000000000054e848	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClipper_Rga::ccClipper_Rga(ccRGroupTable&, ccMolecule const&, ccSearchOptions const&, bool, int)`

- **符号原名**：`__ZN13ccClipper_RgaC2ER13ccRGroupTableRK10ccMoleculeRK15ccSearchOptionsbi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000054e728	stp	x26, x25, [sp, #-0x50]!
000000000054e72c	stp	x24, x23, [sp, #0x10]
000000000054e730	stp	x22, x21, [sp, #0x20]
000000000054e734	stp	x20, x19, [sp, #0x30]
000000000054e738	stp	x29, x30, [sp, #0x40]
000000000054e73c	add	x29, sp, #0x40
000000000054e740	mov	x21, x5
000000000054e744	mov	x22, x4
000000000054e748	mov	x23, x3
000000000054e74c	mov	x24, x2
000000000054e750	mov	x25, x1
000000000054e754	mov	x19, x0
000000000054e758	mov	w0, #0x708
000000000054e75c	bl	0x889298 ; symbol stub for: __Znwm
000000000054e760	mov	x20, x0
000000000054e764	eor	w4, w22, #0x1
000000000054e768	mov	x1, x25
000000000054e76c	mov	x2, x24
000000000054e770	mov	x3, x23
000000000054e774	mov	x5, x21
000000000054e778	mov	x6, #0x0
000000000054e77c	bl	__ZN11Clipper_RgaC2ER13ccRGroupTableRK10ccMoleculeRK15ccSearchOptionsjiP16ccClipperSummary
000000000054e780	str	x20, [x19]
000000000054e784	mov	x0, x19
000000000054e788	ldp	x29, x30, [sp, #0x40]
000000000054e78c	ldp	x20, x19, [sp, #0x30]
000000000054e790	ldp	x22, x21, [sp, #0x20]
000000000054e794	ldp	x24, x23, [sp, #0x10]
000000000054e798	ldp	x26, x25, [sp], #0x50
000000000054e79c	ret
000000000054e7a0	mov	x19, x0
000000000054e7a4	mov	x0, x20
000000000054e7a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054e7ac	mov	x0, x19
000000000054e7b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClipper_Rga::~ccClipper_Rga()`

- **符号原名**：`__ZN13ccClipper_RgaD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000054e850	stp	x20, x19, [sp, #-0x20]!
000000000054e854	stp	x29, x30, [sp, #0x10]
000000000054e858	add	x29, sp, #0x10
000000000054e85c	mov	x19, x0
000000000054e860	ldr	x0, [x0]
000000000054e864	cbz	x0, 0x54e870
000000000054e868	bl	__ZN11Clipper_RgaD2Ev
000000000054e86c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054e870	str	xzr, [x19]
000000000054e874	mov	x0, x19
000000000054e878	ldp	x29, x30, [sp, #0x10]
000000000054e87c	ldp	x20, x19, [sp], #0x20
000000000054e880	ret
```

### `ccClipper_Rga::GetAnswer()`

- **符号原名**：`__ZN13ccClipper_Rga9GetAnswerEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000054ef3c	stp	x20, x19, [sp, #-0x20]!
000000000054ef40	stp	x29, x30, [sp, #0x10]
000000000054ef44	add	x29, sp, #0x10
000000000054ef48	ldr	x19, [x0]
000000000054ef4c	ldrb	w8, [x19, #0x325]
000000000054ef50	cbnz	w8, 0x54ef5c
000000000054ef54	mov	x0, x19
000000000054ef58	bl	__ZN11Clipper_Rga8FinalizeEv
000000000054ef5c	add	x0, x19, #0x1e8
000000000054ef60	ldp	x29, x30, [sp, #0x10]
000000000054ef64	ldp	x20, x19, [sp], #0x20
000000000054ef68	ret
```

### `ccClipper_Rga::GetSubstituent(int, unsigned int, int*, bool*) const`

- **符号原名**：`__ZNK13ccClipper_Rga14GetSubstituentEijPiPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000054ef88	mov	x5, x4
000000000054ef8c	mov	x4, x3
000000000054ef90	ldr	x0, [x0]
000000000054ef94	mov	w3, #0x0
000000000054ef98	b	__ZNK11Clipper_Rga14GetSubstituentEijjPiPb
```


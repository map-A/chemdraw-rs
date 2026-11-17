# 类反汇编规范：`csForceFields`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：48

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csForceFields::UniversalForceField::HasCumulenes() const` | 17 | Medium |
| `csForceFields::UniversalForceField::HasMulticenterAtoms() const` | 17 | Medium |
| `csForceFields::UffAtomicData::~UffAtomicData()` | 20 | Medium |
| `csForceFields::UFFAtomicData::GetAtomicDataForAtomType(csForceFields::UFFAtomType)` | 7 | Medium |
| `csForceFields::UffAtomicData::UffAtomicData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csForceFields::UFFAtomType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csForceFields::UFFAtomType, double, double, double, double, double, double, double, double, double, double, double)` | 87 | Complex |
| `csForceFields::UniversalForceField::RegisterMolecule(ccMolecule const&)` | 312 | Complex |
| `csForceFields::UniversalForceField::GetMulticenterAtoms() const` | 110 | Complex |
| `csForceFields::UniversalForceField::GetSpecialMulticenterAngles() const` | 211 | Complex |
| `csForceFields::UniversalForceField::GetMulticenterAssociations() const` | 124 | Complex |
| `csForceFields::UniversalForceField::GetAtomType(int) const` | 21 | Medium |
| `csForceFields::UniversalForceField::FindBondNo(int, int) const` | 16 | Medium |
| `csForceFields::UniversalForceField::GetBondNo(int, int) const` | 36 | Complex |
| `csForceFields::UniversalForceField::GetBondNo(ccBond const&) const` | 27 | Medium |
| `csForceFields::UniversalForceField::GetAtomNo(ccAtom const&) const` | 27 | Medium |
| `csForceFields::UniversalForceField::GetBondsNumberAndAtomNumbers(ccBond const&, int&, int&, int&) const` | 35 | Complex |
| `csForceFields::UniversalForceField::ValidateAtomNo(int) const` | 30 | Medium |
| `csForceFields::UniversalForceField::ValidateBondNo(int) const` | 30 | Medium |
| `csForceFields::UniversalForceField::UffBondOrder(int) const` | 24 | Medium |
| `csForceFields::UniversalForceField::GetHarmonicBondParameters(int, int, int) const` | 129 | Complex |
| `csForceFields::UniversalForceField::GetHarmonicBondParameters(int, int) const` | 16 | Medium |
| `csForceFields::UniversalForceField::GetHarmonicBondParameters(ccAtom const&, ccAtom const&) const` | 24 | Medium |
| `csForceFields::UniversalForceField::GetHarmonicBondParameters(int) const` | 22 | Medium |
| `csForceFields::UniversalForceField::GetHarmonicBondParameters(ccBond const&) const` | 16 | Medium |
| `csForceFields::UniversalForceField::GetMorseBondParameters(int, int, int) const` | 60 | Complex |
| `csForceFields::UniversalForceField::GetMorseBondParameters(int, int) const` | 16 | Medium |
| `csForceFields::UniversalForceField::GetMorseBondParameters(ccAtom const&, ccAtom const&) const` | 24 | Medium |
| `csForceFields::UniversalForceField::GetMorseBondParameters(int) const` | 22 | Medium |
| `csForceFields::UniversalForceField::GetMorseBondParameters(ccBond const&) const` | 16 | Medium |
| `csForceFields::UniversalForceField::IsLinear(csForceFields::UffAtomicData const&) const` | 27 | Medium |
| `csForceFields::UniversalForceField::IsTrigonalPlanar(csForceFields::UffAtomicData const&) const` | 34 | Complex |
| `csForceFields::UniversalForceField::IsTetrahedral(csForceFields::UffAtomicData const&) const` | 27 | Medium |
| `csForceFields::UniversalForceField::IsSpecialToweeTetrahedralCase(csForceFields::UffAtomicData const&) const` | 25 | Medium |
| `csForceFields::UniversalForceField::AdjustAngle(int, int, int, double) const` | 138 | Complex |
| `csForceFields::UniversalForceField::GetAngleParameters(int, int, int) const` | 385 | Complex |
| `csForceFields::UniversalForceField::GetAngleParameters(ccAtom const&, ccAtom const&, ccAtom const&) const` | 28 | Medium |
| `csForceFields::UniversalForceField::GetBondAngle(int, int, int) const` | 9 | Medium |
| `csForceFields::UniversalForceField::GetLennardJonesVDWParameters(int, int) const` | 120 | Complex |
| `csForceFields::UniversalForceField::GetLennardJonesVDWParameters(ccAtom const&, ccAtom const&) const` | 18 | Medium |
| `csForceFields::UniversalForceField::GetInversionParameters(int, int, int, int) const` | 99 | Complex |
| `csForceFields::UniversalForceField::GetInversionParameters(ccAtom const&, ccAtom const&, ccAtom const&, ccAtom const&) const` | 27 | Medium |
| `csForceFields::UniversalForceField::GetDihedralParameters(int, int) const` | 331 | Complex |
| `csForceFields::UniversalForceField::GetDihedralParameters(ccAtom const&, ccAtom const&) const` | 18 | Medium |
| `csForceFields::UniversalForceField::GetCumuleneParameters() const` | 457 | Complex |
| `csForceFields::UniversalForceField::~UniversalForceField()` | 14 | Medium |
| `csForceFields::UniversalForceField::~UniversalForceField()` | 14 | Medium |
| `csForceFields::UffAtomicData::UffAtomicData(csForceFields::UffAtomicData const&)` | 65 | Complex |
| `csForceFields::ForceField::~ForceField()` | 1 | Trivial/Inline |
| `csForceFields::ForceField::~ForceField()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csForceFields::UniversalForceField::GetCumuleneParameters() const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField21GetCumuleneParametersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：457 行

```asm
000000000045c7b0	sub	sp, sp, #0x110
000000000045c7b4	stp	d11, d10, [sp, #0x90]
000000000045c7b8	stp	d9, d8, [sp, #0xa0]
000000000045c7bc	stp	x28, x27, [sp, #0xb0]
000000000045c7c0	stp	x26, x25, [sp, #0xc0]
000000000045c7c4	stp	x24, x23, [sp, #0xd0]
000000000045c7c8	stp	x22, x21, [sp, #0xe0]
000000000045c7cc	stp	x20, x19, [sp, #0xf0]
000000000045c7d0	stp	x29, x30, [sp, #0x100]
000000000045c7d4	add	x29, sp, #0x100
000000000045c7d8	mov	x20, x0
000000000045c7dc	mov	x19, x8
000000000045c7e0	stp	xzr, xzr, [x8]
000000000045c7e4	str	xzr, [x8, #0x10]
000000000045c7e8	ldr	x0, [x0, #0x20]
000000000045c7ec	bl	__ZNK10ccMolecule5GetPDEv
000000000045c7f0	mov	x24, x0
000000000045c7f4	ldr	x0, [x20, #0x20]
000000000045c7f8	mov	w1, #0x20
000000000045c7fc	mov	w2, #0x10
000000000045c800	mov	w3, #0x0
000000000045c804	mov	x4, #0x0
000000000045c808	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045c80c	mov	x21, x0
000000000045c810	ldr	x0, [x20, #0x20]
000000000045c814	ldr	x8, [x0]
000000000045c818	ldr	x8, [x8, #0x138]
000000000045c81c	blr	x8
000000000045c820	str	w0, [sp, #0x10]
000000000045c824	ldr	x0, [x20, #0x20]
000000000045c828	ldr	x8, [x0]
000000000045c82c	ldr	x8, [x8, #0x130]
000000000045c830	blr	x8
000000000045c834	stp	xzr, xzr, [sp, #0x70]
000000000045c838	sxtw	x1, w0
000000000045c83c	str	xzr, [sp, #0x80]
000000000045c840	add	x0, sp, #0x58
000000000045c844	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
000000000045c848	ldr	w8, [sp, #0x10]
000000000045c84c	cmp	w8, #0x1
000000000045c850	b.lt	0x45cde4
000000000045c854	mov	w23, #0x0
000000000045c858	add	x9, x24, #0x5a8
000000000045c85c	add	x8, sp, #0x54
000000000045c860	add	x8, x8, #0x4
000000000045c864	str	x8, [sp]
000000000045c868	add	x8, sp, #0x70
000000000045c86c	add	x8, x8, #0x10
000000000045c870	stp	x9, x8, [sp, #0x20]
000000000045c874	add	x8, x19, #0x10
000000000045c878	str	x8, [sp, #0x18]
000000000045c87c	mov	w26, #0x1
000000000045c880	mov	w27, #0x38
000000000045c884	adrp	x8, 1276 ; 0x958000
000000000045c888	ldr	d8, [x8, #0x3d0]
000000000045c88c	adrp	x8, 1289 ; 0x965000
000000000045c890	ldr	q0, [x8, #0xfa0]
000000000045c894	str	q0, [sp, #0x30]
000000000045c898	adrp	x8, 1276 ; 0x958000
000000000045c89c	ldr	d9, [x8, #0x598]
000000000045c8a0	str	x20, [sp, #0x8]
000000000045c8a4	str	x19, [sp, #0x48]
000000000045c8a8	ldr	x0, [x20, #0x20]
000000000045c8ac	ldr	x8, [x0]
000000000045c8b0	ldr	x8, [x8, #0x1a8]
000000000045c8b4	mov	x1, x23
000000000045c8b8	blr	x8
000000000045c8bc	ldp	w22, w28, [x0, #0x14]
000000000045c8c0	sxtw	x28, w28
000000000045c8c4	ldr	x20, [sp, #0x20]
000000000045c8c8	mov	x0, x20
000000000045c8cc	mov	x1, x22
000000000045c8d0	bl	__ZNK5ccSet5IsMemEi
000000000045c8d4	tbz	w0, #0x0, 0x45c8e0
000000000045c8d8	mov	w25, #0x0
000000000045c8dc	b	0x45c8f0
000000000045c8e0	mov	x0, x20
000000000045c8e4	mov	x1, x28
000000000045c8e8	bl	__ZNK5ccSet5IsMemEi
000000000045c8ec	mov	x25, x0
000000000045c8f0	sxtw	x22, w22
000000000045c8f4	mov	x0, x20
000000000045c8f8	mov	x1, x22
000000000045c8fc	bl	__ZNK5ccSet5IsMemEi
000000000045c900	str	w23, [sp, #0x14]
000000000045c904	cbz	w0, 0x45c91c
000000000045c908	mov	x0, x20
000000000045c90c	mov	x1, x28
000000000045c910	bl	__ZNK5ccSet5IsMemEi
000000000045c914	eor	w8, w0, #0x1
000000000045c918	b	0x45c920
000000000045c91c	mov	w8, #0x0
000000000045c920	ldr	x9, [sp, #0x58]
000000000045c924	lsr	x10, x22, #3
000000000045c928	and	x10, x10, #0x1ffffffffffffff8
000000000045c92c	ldr	x10, [x9, x10]
000000000045c930	lsr	x10, x10, x22
000000000045c934	tbz	w10, #0x0, 0x45c950
000000000045c938	ldp	w8, w23, [sp, #0x10]
000000000045c93c	add	w23, w23, #0x1
000000000045c940	cmp	w23, w8
000000000045c944	ldr	x20, [sp, #0x8]
000000000045c948	b.ne	0x45c8a8
000000000045c94c	b	0x45cde4
000000000045c950	lsr	x10, x28, #3
000000000045c954	and	x10, x10, #0x1ffffffffffffff8
000000000045c958	ldr	x9, [x9, x10]
000000000045c95c	lsr	x9, x9, x28
000000000045c960	tbnz	w9, #0x0, 0x45c938
000000000045c964	orr	w8, w25, w8
000000000045c968	cbz	w8, 0x45c938
000000000045c96c	cmp	w25, #0x0
000000000045c970	csel	w25, w28, w22, ne
000000000045c974	csel	w20, w22, w28, ne
000000000045c978	str	w20, [sp, #0x54]
000000000045c97c	add	x0, sp, #0x70
000000000045c980	add	x1, sp, #0x54
000000000045c984	ldr	x2, [sp]
000000000045c988	mov	w3, #0x1
000000000045c98c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPKiS6_EEvT_T0_l
000000000045c990	sxtw	x8, w20
000000000045c994	ldr	x9, [sp, #0x58]
000000000045c998	lsr	x10, x8, #3
000000000045c99c	and	x10, x10, #0x1ffffffffffffff8
000000000045c9a0	lsl	x8, x26, x8
000000000045c9a4	ldr	x11, [x9, x10]
000000000045c9a8	orr	x8, x11, x8
000000000045c9ac	str	x8, [x9, x10]
000000000045c9b0	ldr	x20, [sp, #0x20]
000000000045c9b4	mov	x0, x20
000000000045c9b8	mov	x1, x25
000000000045c9bc	bl	__ZNK5ccSet5IsMemEi
000000000045c9c0	cbz	w0, 0x45c938
000000000045c9c4	ldr	x8, [x21, #0x38]
000000000045c9c8	smull	x9, w25, w27
000000000045c9cc	ldr	w22, [x8, x9]
000000000045c9d0	cmp	w22, #0x1
000000000045c9d4	b.lt	0x45c938
000000000045c9d8	mov	x23, #0x0
000000000045c9dc	mov	w8, #0x0
000000000045c9e0	ldr	x9, [x21, #0x38]
000000000045c9e4	smaddl	x9, w25, w27, x9
000000000045c9e8	ldr	x9, [x9, #0x28]
000000000045c9ec	ldrsw	x28, [x9, x23, lsl #2]
000000000045c9f0	ldr	x9, [sp, #0x58]
000000000045c9f4	lsr	x10, x28, #3
000000000045c9f8	and	x10, x10, #0x1ffffffffffffff8
000000000045c9fc	ldr	x9, [x9, x10]
000000000045ca00	lsr	x9, x9, x28
000000000045ca04	tbnz	w9, #0x0, 0x45cdd0
000000000045ca08	mov	x0, x20
000000000045ca0c	mov	x1, x28
000000000045ca10	bl	__ZNK5ccSet5IsMemEi
000000000045ca14	sxtw	x8, w25
000000000045ca18	ldr	x9, [sp, #0x58]
000000000045ca1c	lsr	x10, x8, #3
000000000045ca20	and	x10, x10, #0x1ffffffffffffff8
000000000045ca24	ldr	x11, [x9, x10]
000000000045ca28	lsl	x8, x26, x8
000000000045ca2c	orr	x8, x11, x8
000000000045ca30	str	x8, [x9, x10]
000000000045ca34	ldp	x9, x8, [sp, #0x78]
000000000045ca38	cmp	x9, x8
000000000045ca3c	cbz	w0, 0x45ca50
000000000045ca40	b.hs	0x45ca64
000000000045ca44	str	w25, [x9], #0x4
000000000045ca48	str	x9, [sp, #0x78]
000000000045ca4c	b	0x45cb3c
000000000045ca50	b.hs	0x45cab4
000000000045ca54	str	w25, [x9], #0x4
000000000045ca58	str	x9, [sp, #0x78]
000000000045ca5c	mov	x10, x9
000000000045ca60	b	0x45cb84
000000000045ca64	ldr	x0, [sp, #0x70]
000000000045ca68	sub	x10, x9, x0
000000000045ca6c	asr	x24, x10, #2
000000000045ca70	add	x10, x24, #0x1
000000000045ca74	lsr	x11, x10, #62
000000000045ca78	cbnz	x11, 0x45ce44
000000000045ca7c	sub	x8, x8, x0
000000000045ca80	asr	x11, x8, #1
000000000045ca84	cmp	x11, x10
000000000045ca88	csel	x10, x11, x10, hi
000000000045ca8c	mov	x11, #0x7ffffffffffffffc
000000000045ca90	cmp	x8, x11
000000000045ca94	mov	x8, #0x3fffffffffffffff
000000000045ca98	csel	x1, x10, x8, lo
000000000045ca9c	cbz	x1, 0x45cb04
000000000045caa0	ldr	x0, [sp, #0x28]
000000000045caa4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000045caa8	mov	x8, x0
000000000045caac	ldp	x0, x9, [sp, #0x70]
000000000045cab0	b	0x45cb08
000000000045cab4	ldr	x0, [sp, #0x70]
000000000045cab8	sub	x10, x9, x0
000000000045cabc	asr	x24, x10, #2
000000000045cac0	add	x10, x24, #0x1
000000000045cac4	lsr	x11, x10, #62
000000000045cac8	cbnz	x11, 0x45ce28
000000000045cacc	sub	x8, x8, x0
000000000045cad0	asr	x11, x8, #1
000000000045cad4	cmp	x11, x10
000000000045cad8	csel	x10, x11, x10, hi
000000000045cadc	mov	x11, #0x7ffffffffffffffc
000000000045cae0	cmp	x8, x11
000000000045cae4	mov	x8, #0x3fffffffffffffff
000000000045cae8	csel	x1, x10, x8, lo
000000000045caec	cbz	x1, 0x45cb48
000000000045caf0	ldr	x0, [sp, #0x28]
000000000045caf4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000045caf8	mov	x8, x0
000000000045cafc	ldp	x0, x9, [sp, #0x70]
000000000045cb00	b	0x45cb4c
000000000045cb04	mov	x8, #0x0
000000000045cb08	add	x10, x8, x24, lsl #2
000000000045cb0c	mov	x11, x10
000000000045cb10	str	w25, [x11], #0x4
000000000045cb14	cmp	x9, x0
000000000045cb18	b.eq	0x45cb28
000000000045cb1c	ldr	w12, [x9, #-0x4]!
000000000045cb20	str	w12, [x10, #-0x4]!
000000000045cb24	b	0x45cb14
000000000045cb28	add	x8, x8, x1, lsl #2
000000000045cb2c	stp	x10, x11, [sp, #0x70]
000000000045cb30	str	x8, [sp, #0x80]
000000000045cb34	cbz	x0, 0x45cb3c
000000000045cb38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045cb3c	mov	w8, #0x1
000000000045cb40	mov	x25, x28
000000000045cb44	b	0x45cdd0
000000000045cb48	mov	x8, #0x0
000000000045cb4c	add	x11, x8, x24, lsl #2
000000000045cb50	mov	x10, x11
000000000045cb54	str	w25, [x10], #0x4
000000000045cb58	cmp	x9, x0
000000000045cb5c	b.eq	0x45cb6c
000000000045cb60	ldr	w12, [x9, #-0x4]!
000000000045cb64	str	w12, [x11, #-0x4]!
000000000045cb68	b	0x45cb58
000000000045cb6c	add	x8, x8, x1, lsl #2
000000000045cb70	stp	x11, x10, [sp, #0x70]
000000000045cb74	str	x8, [sp, #0x80]
000000000045cb78	cbz	x0, 0x45cb84
000000000045cb7c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045cb80	ldp	x10, x8, [sp, #0x78]
000000000045cb84	cmp	x10, x8
000000000045cb88	b.hs	0x45cba0
000000000045cb8c	mov	w19, #0x38
000000000045cb90	str	w28, [x10], #0x4
000000000045cb94	str	x10, [sp, #0x78]
; ... (truncated 207 instructions)
```

### `csForceFields::UniversalForceField::GetAngleParameters(int, int, int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField18GetAngleParametersEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：385 行

```asm
000000000045b784	stp	d13, d12, [sp, #-0x90]!
000000000045b788	stp	d11, d10, [sp, #0x10]
000000000045b78c	stp	d9, d8, [sp, #0x20]
000000000045b790	stp	x28, x27, [sp, #0x30]
000000000045b794	stp	x26, x25, [sp, #0x40]
000000000045b798	stp	x24, x23, [sp, #0x50]
000000000045b79c	stp	x22, x21, [sp, #0x60]
000000000045b7a0	stp	x20, x19, [sp, #0x70]
000000000045b7a4	stp	x29, x30, [sp, #0x80]
000000000045b7a8	add	x29, sp, #0x80
000000000045b7ac	sub	sp, sp, #0x210
000000000045b7b0	mov	x21, x3
000000000045b7b4	mov	x22, x2
000000000045b7b8	mov	x23, x1
000000000045b7bc	mov	x20, x0
000000000045b7c0	mov	x19, x8
000000000045b7c4	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045b7c8	mov	x0, x20
000000000045b7cc	mov	x1, x22
000000000045b7d0	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045b7d4	mov	x0, x20
000000000045b7d8	mov	x1, x21
000000000045b7dc	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045b7e0	str	wzr, [x19]
000000000045b7e4	movi.2d	v0, #0000000000000000
000000000045b7e8	mov	x27, x19
000000000045b7ec	str	q0, [x27, #0x8]!
000000000045b7f0	stur	q0, [x19, #0x18]
000000000045b7f4	stur	q0, [x19, #0x28]
000000000045b7f8	stur	q0, [x19, #0x38]
000000000045b7fc	mov	x8, #-0x4010000000000000
000000000045b800	str	x8, [x19, #0x48]
000000000045b804	ldr	x8, [x20]
000000000045b808	ldr	x8, [x8, #0x18]
000000000045b80c	mov	x0, x20
000000000045b810	mov	x1, x23
000000000045b814	blr	x8
000000000045b818	mov	x24, x0
000000000045b81c	ldr	x8, [x20]
000000000045b820	ldr	x8, [x8, #0x18]
000000000045b824	mov	x0, x20
000000000045b828	mov	x1, x22
000000000045b82c	blr	x8
000000000045b830	mov	x26, x0
000000000045b834	ldr	x8, [x20]
000000000045b838	ldr	x8, [x8, #0x18]
000000000045b83c	mov	x0, x20
000000000045b840	mov	x1, x21
000000000045b844	blr	x8
000000000045b848	mov	x25, x0
000000000045b84c	mov	x0, x24
000000000045b850	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000045b854	mov	x1, x0
000000000045b858	add	x0, sp, #0x160
000000000045b85c	bl	__ZN13csForceFields13UffAtomicDataC2ERKS0_
000000000045b860	mov	x0, x26
000000000045b864	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000045b868	mov	x1, x0
000000000045b86c	add	x0, sp, #0xb0
000000000045b870	bl	__ZN13csForceFields13UffAtomicDataC2ERKS0_
000000000045b874	mov	x0, x25
000000000045b878	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000045b87c	mov	x1, x0
000000000045b880	mov	x0, sp
000000000045b884	bl	__ZN13csForceFields13UffAtomicDataC2ERKS0_
000000000045b888	ldr	x0, [x20, #0x20]
000000000045b88c	mov	w1, #0x20
000000000045b890	mov	w2, #0x10
000000000045b894	mov	w3, #0x0
000000000045b898	mov	x4, #0x0
000000000045b89c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045b8a0	mov	x1, x23
000000000045b8a4	mov	x2, x22
000000000045b8a8	bl	__ZNK5ccAdj8FindBondEii
000000000045b8ac	mov	x25, x0
000000000045b8b0	cmn	w0, #0x1
000000000045b8b4	b.eq	0x45b8d4
000000000045b8b8	mov	x0, x20
000000000045b8bc	mov	x1, x22
000000000045b8c0	mov	x2, x23
000000000045b8c4	mov	x3, x25
000000000045b8c8	bl	__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEiii
000000000045b8cc	fmov	d11, d0
000000000045b8d0	b	0x45b8e4
000000000045b8d4	cmp	w24, #0x82
000000000045b8d8	b.ne	0x45bcc4
000000000045b8dc	adrp	x8, 1290 ; 0x965000
000000000045b8e0	ldr	d11, [x8, #0xf50]
000000000045b8e4	ldr	x0, [x20, #0x20]
000000000045b8e8	mov	w1, #0x20
000000000045b8ec	mov	w2, #0x10
000000000045b8f0	mov	w3, #0x0
000000000045b8f4	mov	x4, #0x0
000000000045b8f8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045b8fc	mov	x1, x23
000000000045b900	mov	x2, x21
000000000045b904	bl	__ZNK5ccAdj8FindBondEii
000000000045b908	mov	x26, x0
000000000045b90c	cmn	w0, #0x1
000000000045b910	b.eq	0x45b930
000000000045b914	mov	x0, x20
000000000045b918	mov	x1, x21
000000000045b91c	mov	x2, x23
000000000045b920	mov	x3, x26
000000000045b924	bl	__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEiii
000000000045b928	fmov	d12, d0
000000000045b92c	b	0x45b940
000000000045b930	cmp	w24, #0x82
000000000045b934	b.ne	0x45bcf8
000000000045b938	adrp	x8, 1290 ; 0x965000
000000000045b93c	ldr	d12, [x8, #0xf50]
000000000045b940	ldr	d0, [sp, #0x1c0]
000000000045b944	adrp	x8, 1281 ; 0x95c000
000000000045b948	ldr	d1, [x8, #0x858]
000000000045b94c	fmul	d0, d0, d1
000000000045b950	mov	x0, x20
000000000045b954	mov	x1, x23
000000000045b958	mov	x2, x22
000000000045b95c	mov	x3, x21
000000000045b960	bl	__ZNK13csForceFields19UniversalForceField11AdjustAngleEiiid
000000000045b964	fmov	d10, d0
000000000045b968	str	d0, [x19, #0x10]
000000000045b96c	bl	0x889388 ; symbol stub for: ___sincos_stret
000000000045b970	fmov	d9, d0
000000000045b974	fmov	d8, d1
000000000045b978	fmul	d0, d12, d12
000000000045b97c	fmadd	d0, d11, d11, d0
000000000045b980	fmov	d1, #-2.00000000
000000000045b984	fmul	d1, d11, d1
000000000045b988	fmul	d1, d1, d12
000000000045b98c	fmadd	d0, d1, d8, d0
000000000045b990	fsqrt	d0, d0
000000000045b994	fmul	d1, d0, d0
000000000045b998	fmul	d1, d0, d1
000000000045b99c	fmul	d1, d0, d1
000000000045b9a0	fmul	d1, d0, d1
000000000045b9a4	ldr	d2, [sp, #0x130]
000000000045b9a8	adrp	x8, 1290 ; 0x965000
000000000045b9ac	ldr	d3, [x8, #0xf28]
000000000045b9b0	fmul	d2, d2, d3
000000000045b9b4	ldr	d3, [sp, #0x80]
000000000045b9b8	fmul	d2, d2, d3
000000000045b9bc	fdiv	d1, d2, d1
000000000045b9c0	fmov	d2, #3.00000000
000000000045b9c4	fmul	d2, d11, d2
000000000045b9c8	fmul	d2, d2, d12
000000000045b9cc	fmov	d12, #1.00000000
000000000045b9d0	fmsub	d3, d8, d8, d12
000000000045b9d4	fnmul	d0, d0, d0
000000000045b9d8	fmul	d0, d8, d0
000000000045b9dc	fmadd	d0, d2, d3, d0
000000000045b9e0	fmul	d11, d0, d1
000000000045b9e4	str	d11, [x19, #0x8]
000000000045b9e8	cmn	w26, #0x1
000000000045b9ec	b.eq	0x45ba34
000000000045b9f0	cmn	w25, #0x1
000000000045b9f4	b.eq	0x45ba34
000000000045b9f8	mov	x0, x20
000000000045b9fc	mov	x1, x25
000000000045ba00	bl	__ZNK13csForceFields19UniversalForceField12UffBondOrderEi
000000000045ba04	fmov	d1, #8.00000000
000000000045ba08	fcmp	d0, d1
000000000045ba0c	b.eq	0x45ba28
000000000045ba10	mov	x0, x20
000000000045ba14	mov	x1, x26
000000000045ba18	bl	__ZNK13csForceFields19UniversalForceField12UffBondOrderEi
000000000045ba1c	fmov	d1, #8.00000000
000000000045ba20	fcmp	d0, d1
000000000045ba24	b.ne	0x45ba34
000000000045ba28	fmov	d0, #0.50000000
000000000045ba2c	fmul	d11, d11, d0
000000000045ba30	str	d11, [x27]
000000000045ba34	ldr	d1, [sp, #0x1c0]
000000000045ba38	adrp	x8, 1288 ; 0x963000
000000000045ba3c	ldr	d0, [x8, #0xcd0]
000000000045ba40	fadd	d1, d1, d0
000000000045ba44	fabs	d1, d1
000000000045ba48	fcmp	d1, d12
000000000045ba4c	b.mi	0x45bab0
000000000045ba50	add	x8, sp, #0x160
000000000045ba54	add	x20, x8, #0x20
000000000045ba58	ldrsb	w8, [sp, #0x197]
000000000045ba5c	tbnz	w8, #0x1f, 0x45ba74
000000000045ba60	and	w9, w8, #0xff
000000000045ba64	mov	x8, x20
000000000045ba68	cmp	w9, #0x2
000000000045ba6c	b.hi	0x45ba84
000000000045ba70	b	0x45ba90
000000000045ba74	ldr	x8, [sp, #0x188]
000000000045ba78	cmp	x8, #0x2
000000000045ba7c	b.ls	0x45ba90
000000000045ba80	ldr	x8, [sp, #0x180]
000000000045ba84	ldrb	w8, [x8, #0x2]
000000000045ba88	cmp	w8, #0x31
000000000045ba8c	b.eq	0x45bab0
000000000045ba90	adrp	x8, 1278 ; 0x959000
000000000045ba94	ldr	d1, [x8, #0x478]
000000000045ba98	fmul	d10, d10, d1
000000000045ba9c	fadd	d0, d10, d0
000000000045baa0	fabs	d0, d0
000000000045baa4	fmov	d1, #1.00000000
000000000045baa8	fcmp	d0, d1
000000000045baac	b.pl	0x45bb80
000000000045bab0	mov	w8, #0x1
000000000045bab4	str	w8, [x19]
000000000045bab8	mov	x8, #0x3ff0000000000000
000000000045babc	str	x8, [x19, #0x28]
000000000045bac0	str	x8, [x19, #0x48]
000000000045bac4	ldrsb	w8, [sp, #0x4f]
000000000045bac8	tbz	w8, #0x1f, 0x45bad4
000000000045bacc	ldr	x0, [sp, #0x38]
000000000045bad0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045bad4	ldrsb	w8, [sp, #0x37]
000000000045bad8	tbz	w8, #0x1f, 0x45bae4
000000000045badc	ldr	x0, [sp, #0x20]
000000000045bae0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045bae4	ldrsb	w8, [sp, #0x17]
000000000045bae8	tbz	w8, #0x1f, 0x45baf4
000000000045baec	ldr	x0, [sp]
000000000045baf0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045baf4	ldrsb	w8, [sp, #0xff]
000000000045baf8	tbz	w8, #0x1f, 0x45bb04
000000000045bafc	ldr	x0, [sp, #0xe8]
000000000045bb00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045bb04	ldrsb	w8, [sp, #0xe7]
000000000045bb08	tbz	w8, #0x1f, 0x45bb14
000000000045bb0c	ldr	x0, [sp, #0xd0]
000000000045bb10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045bb14	ldrsb	w8, [sp, #0xc7]
000000000045bb18	tbz	w8, #0x1f, 0x45bb24
000000000045bb1c	ldr	x0, [sp, #0xb0]
000000000045bb20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045bb24	ldrsb	w8, [sp, #0x1af]
000000000045bb28	tbz	w8, #0x1f, 0x45bb34
000000000045bb2c	ldr	x0, [sp, #0x198]
000000000045bb30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045bb34	ldrsb	w8, [sp, #0x197]
000000000045bb38	tbz	w8, #0x1f, 0x45bb44
000000000045bb3c	ldr	x0, [sp, #0x180]
000000000045bb40	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045bb44	ldrsb	w8, [sp, #0x177]
000000000045bb48	tbz	w8, #0x1f, 0x45bb54
000000000045bb4c	ldr	x0, [sp, #0x160]
000000000045bb50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045bb54	add	sp, sp, #0x210
000000000045bb58	ldp	x29, x30, [sp, #0x80]
000000000045bb5c	ldp	x20, x19, [sp, #0x70]
000000000045bb60	ldp	x22, x21, [sp, #0x60]
000000000045bb64	ldp	x24, x23, [sp, #0x50]
000000000045bb68	ldp	x26, x25, [sp, #0x40]
; ... (truncated 135 instructions)
```

### `csForceFields::UniversalForceField::GetDihedralParameters(int, int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField21GetDihedralParametersEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：331 行

```asm
000000000045c23c	stp	d11, d10, [sp, #-0x70]!
000000000045c240	stp	d9, d8, [sp, #0x10]
000000000045c244	stp	x26, x25, [sp, #0x20]
000000000045c248	stp	x24, x23, [sp, #0x30]
000000000045c24c	stp	x22, x21, [sp, #0x40]
000000000045c250	stp	x20, x19, [sp, #0x50]
000000000045c254	stp	x29, x30, [sp, #0x60]
000000000045c258	add	x29, sp, #0x60
000000000045c25c	mov	x22, x2
000000000045c260	mov	x23, x1
000000000045c264	mov	x21, x0
000000000045c268	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045c26c	mov	x0, x21
000000000045c270	mov	x1, x22
000000000045c274	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045c278	ldr	x8, [x21]
000000000045c27c	ldr	x8, [x8, #0x18]
000000000045c280	mov	x0, x21
000000000045c284	mov	x1, x23
000000000045c288	blr	x8
000000000045c28c	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000045c290	mov	x19, x0
000000000045c294	ldr	x8, [x21]
000000000045c298	ldr	x8, [x8, #0x18]
000000000045c29c	mov	x0, x21
000000000045c2a0	mov	x1, x22
000000000045c2a4	blr	x8
000000000045c2a8	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000045c2ac	ldrb	w9, [x19, #0x37]
000000000045c2b0	sxtb	w8, w9
000000000045c2b4	ldr	x10, [x19, #0x28]
000000000045c2b8	cmp	w8, #0x0
000000000045c2bc	csel	x8, x10, x9, lt
000000000045c2c0	movi	d8, #0000000000000000
000000000045c2c4	cmp	x8, #0x3
000000000045c2c8	b.lo	0x45c2ec
000000000045c2cc	mov	x20, x0
000000000045c2d0	ldrb	w8, [x0, #0x37]
000000000045c2d4	sxtb	w12, w8
000000000045c2d8	ldr	x11, [x0, #0x28]
000000000045c2dc	cmp	w12, #0x0
000000000045c2e0	csel	x12, x11, x8, lt
000000000045c2e4	cmp	x12, #0x3
000000000045c2e8	b.hs	0x45c2fc
000000000045c2ec	movi	d1, #0000000000000000
000000000045c2f0	movi	d9, #0000000000000000
000000000045c2f4	movi	d3, #0000000000000000
000000000045c2f8	b	0x45c654
000000000045c2fc	add	x25, x19, #0x20
000000000045c300	add	x24, x20, #0x20
000000000045c304	ldr	d0, [x19, #0x60]
000000000045c308	adrp	x12, 1289 ; 0x965000
000000000045c30c	ldr	d9, [x12, #0xf40]
000000000045c310	fadd	d0, d0, d9
000000000045c314	fabs	d1, d0
000000000045c318	fmov	d0, #1.00000000
000000000045c31c	fcmp	d1, d0
000000000045c320	b.pl	0x45c3cc
000000000045c324	ldr	d1, [x20, #0x60]
000000000045c328	fadd	d1, d1, d9
000000000045c32c	fabs	d1, d1
000000000045c330	fcmp	d1, d0
000000000045c334	b.pl	0x45c3e0
000000000045c338	ldr	w10, [x19, #0x18]
000000000045c33c	sub	w8, w10, #0x10
000000000045c340	cmp	w8, #0x3a
000000000045c344	mov	w9, #0x1
000000000045c348	lsl	x11, x9, x8
000000000045c34c	mov	x9, #0x801f
000000000045c350	movk	x9, #0xf, lsl #16
000000000045c354	movk	x9, #0x80, lsl #32
000000000045c358	movk	x9, #0x400, lsl #48
000000000045c35c	and	x11, x11, x9
000000000045c360	ccmp	x11, #0x0, #0x4, ls
000000000045c364	b.eq	0x45c47c
000000000045c368	ldr	w11, [x20, #0x18]
000000000045c36c	sub	w10, w11, #0x10
000000000045c370	cmp	w10, #0x3a
000000000045c374	mov	w12, #0x1
000000000045c378	lsl	x12, x12, x10
000000000045c37c	and	x9, x12, x9
000000000045c380	ccmp	x9, #0x0, #0x4, ls
000000000045c384	b.eq	0x45c488
000000000045c388	cmp	w8, #0x5
000000000045c38c	cset	w8, lo
000000000045c390	cmp	w10, #0x5
000000000045c394	cset	w9, lo
000000000045c398	orr	w10, w8, w9
000000000045c39c	cmp	w10, #0x0
000000000045c3a0	adrp	x10, 1289 ; 0x965000
000000000045c3a4	ldr	d0, [x10, #0xf78]
000000000045c3a8	adrp	x10, 1289 ; 0x965000
000000000045c3ac	ldr	d1, [x10, #0xf80]
000000000045c3b0	fcsel	d0, d1, d0, ne
000000000045c3b4	tst	w8, w9
000000000045c3b8	fmov	d11, #2.00000000
000000000045c3bc	fcsel	d10, d11, d0, ne
000000000045c3c0	adrp	x8, 1276 ; 0x958000
000000000045c3c4	ldr	d9, [x8, #0x598]
000000000045c3c8	b	0x45c63c
000000000045c3cc	tbnz	w9, #0x7, 0x45c3f4
000000000045c3d0	mov	x12, x25
000000000045c3d4	cmp	w9, #0x2
000000000045c3d8	b.hi	0x45c400
000000000045c3dc	b	0x45c4e8
000000000045c3e0	tbnz	w8, #0x7, 0x45c410
000000000045c3e4	mov	x11, x24
000000000045c3e8	cmp	w8, #0x2
000000000045c3ec	b.hi	0x45c41c
000000000045c3f0	b	0x45c428
000000000045c3f4	cmp	x10, #0x2
000000000045c3f8	b.ls	0x45c4e8
000000000045c3fc	ldr	x12, [x25]
000000000045c400	ldrb	w12, [x12, #0x2]
000000000045c404	cmp	w12, #0x33
000000000045c408	b.eq	0x45c324
000000000045c40c	b	0x45c428
000000000045c410	cmp	x11, #0x2
000000000045c414	b.ls	0x45c428
000000000045c418	ldr	x11, [x24]
000000000045c41c	ldrb	w11, [x11, #0x2]
000000000045c420	cmp	w11, #0x33
000000000045c424	b.eq	0x45c338
000000000045c428	tbnz	w9, #0x7, 0x45c43c
000000000045c42c	cmp	w9, #0x3
000000000045c430	b.lo	0x45c4e8
000000000045c434	ldrb	w9, [x19, #0x22]
000000000045c438	b	0x45c44c
000000000045c43c	cmp	x10, #0x2
000000000045c440	b.ls	0x45c4e8
000000000045c444	ldr	x9, [x25]
000000000045c448	ldrb	w9, [x9, #0x2]
000000000045c44c	cmp	w9, #0x32
000000000045c450	b.eq	0x45c468
000000000045c454	sxtb	w0, w9
000000000045c458	bl	0x8893d0 ; symbol stub for: ___toupper
000000000045c45c	cmp	w0, #0x52
000000000045c460	b.ne	0x45c4e8
000000000045c464	ldrb	w8, [x20, #0x37]
000000000045c468	tbnz	w8, #0x7, 0x45c4b0
000000000045c46c	cmp	w8, #0x3
000000000045c470	b.lo	0x45c4e8
000000000045c474	ldrb	w8, [x20, #0x22]
000000000045c478	b	0x45c4c4
000000000045c47c	cmp	w10, #0x6d
000000000045c480	b.eq	0x45c368
000000000045c484	b	0x45c490
000000000045c488	cmp	w11, #0x6d
000000000045c48c	b.eq	0x45c388
000000000045c490	ldr	d0, [x19, #0x88]
000000000045c494	ldr	d1, [x20, #0x88]
000000000045c498	fmul	d0, d0, d1
000000000045c49c	fsqrt	d10, d0
000000000045c4a0	fmov	d11, #3.00000000
000000000045c4a4	adrp	x8, 1276 ; 0x958000
000000000045c4a8	ldr	d9, [x8, #0x3d0]
000000000045c4ac	b	0x45c63c
000000000045c4b0	ldr	x8, [x20, #0x28]
000000000045c4b4	cmp	x8, #0x2
000000000045c4b8	b.ls	0x45c4e8
000000000045c4bc	ldr	x8, [x24]
000000000045c4c0	ldrb	w8, [x8, #0x2]
000000000045c4c4	cmp	w8, #0x32
000000000045c4c8	b.eq	0x45c4dc
000000000045c4cc	sxtb	w0, w8
000000000045c4d0	bl	0x8893d0 ; symbol stub for: ___toupper
000000000045c4d4	cmp	w0, #0x52
000000000045c4d8	b.ne	0x45c4e8
000000000045c4dc	adrp	x8, 1276 ; 0x958000
000000000045c4e0	ldr	d9, [x8, #0x3d0]
000000000045c4e4	b	0x45c5ec
000000000045c4e8	ldr	w8, [x19, #0x18]
000000000045c4ec	sub	w9, w8, #0x10
000000000045c4f0	cmp	w9, #0x3a
000000000045c4f4	mov	w10, #0x1
000000000045c4f8	lsl	x9, x10, x9
000000000045c4fc	mov	x10, #0x801f
000000000045c500	movk	x10, #0xf, lsl #16
000000000045c504	movk	x10, #0x80, lsl #32
000000000045c508	movk	x10, #0x400, lsl #48
000000000045c50c	and	x9, x9, x10
000000000045c510	ccmp	x9, #0x0, #0x4, ls
000000000045c514	b.eq	0x45c564
000000000045c518	ldrsb	w8, [x20, #0x37]
000000000045c51c	tbnz	w8, #0x1f, 0x45c534
000000000045c520	and	w8, w8, #0xff
000000000045c524	cmp	w8, #0x3
000000000045c528	b.lo	0x45c56c
000000000045c52c	ldrb	w8, [x20, #0x22]
000000000045c530	b	0x45c548
000000000045c534	ldr	x8, [x20, #0x28]
000000000045c538	cmp	x8, #0x2
000000000045c53c	b.ls	0x45c56c
000000000045c540	ldr	x8, [x24]
000000000045c544	ldrb	w8, [x8, #0x2]
000000000045c548	cmp	w8, #0x32
000000000045c54c	b.eq	0x45c5e4
000000000045c550	sxtb	w0, w8
000000000045c554	bl	0x8893d0 ; symbol stub for: ___toupper
000000000045c558	cmp	w0, #0x52
000000000045c55c	b.ne	0x45c56c
000000000045c560	b	0x45c5e4
000000000045c564	cmp	w8, #0x6d
000000000045c568	b.eq	0x45c518
000000000045c56c	ldr	w8, [x20, #0x18]
000000000045c570	sub	w9, w8, #0x10
000000000045c574	cmp	w9, #0x3a
000000000045c578	mov	w10, #0x1
000000000045c57c	lsl	x9, x10, x9
000000000045c580	mov	x10, #0x801f
000000000045c584	movk	x10, #0xf, lsl #16
000000000045c588	movk	x10, #0x80, lsl #32
000000000045c58c	movk	x10, #0x400, lsl #48
000000000045c590	and	x9, x9, x10
000000000045c594	ccmp	x9, #0x0, #0x4, ls
000000000045c598	b.eq	0x45c67c
000000000045c59c	ldrsb	w8, [x19, #0x37]
000000000045c5a0	tbnz	w8, #0x1f, 0x45c5b8
000000000045c5a4	and	w8, w8, #0xff
000000000045c5a8	cmp	w8, #0x3
000000000045c5ac	b.lo	0x45c684
000000000045c5b0	ldrb	w8, [x19, #0x22]
000000000045c5b4	b	0x45c5cc
000000000045c5b8	ldr	x8, [x19, #0x28]
000000000045c5bc	cmp	x8, #0x2
000000000045c5c0	b.ls	0x45c684
000000000045c5c4	ldr	x8, [x25]
000000000045c5c8	ldrb	w8, [x8, #0x2]
000000000045c5cc	cmp	w8, #0x32
000000000045c5d0	b.eq	0x45c5e4
000000000045c5d4	sxtb	w0, w8
000000000045c5d8	bl	0x8893d0 ; symbol stub for: ___toupper
000000000045c5dc	cmp	w0, #0x52
000000000045c5e0	b.ne	0x45c684
000000000045c5e4	adrp	x8, 1276 ; 0x958000
000000000045c5e8	ldr	d9, [x8, #0x598]
000000000045c5ec	mov	x0, x21
000000000045c5f0	mov	x1, x23
000000000045c5f4	mov	x2, x22
000000000045c5f8	bl	__ZNK13csForceFields19UniversalForceField9GetBondNoEii
000000000045c5fc	mov	x1, x0
000000000045c600	mov	x0, x21
000000000045c604	bl	__ZNK13csForceFields19UniversalForceField12UffBondOrderEi
000000000045c608	ldr	d1, [x19, #0x90]
000000000045c60c	ldr	d2, [x20, #0x90]
000000000045c610	fmul	d1, d1, d2
000000000045c614	fsqrt	d1, d1
000000000045c618	fmov	d2, #5.00000000
000000000045c61c	fmul	d8, d1, d2
000000000045c620	bl	0x889628 ; symbol stub for: _log
; ... (truncated 81 instructions)
```

### `csForceFields::UniversalForceField::RegisterMolecule(ccMolecule const&)`

- **符号原名**：`__ZN13csForceFields19UniversalForceField16RegisterMoleculeERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：312 行

```asm
0000000000459cdc	sub	sp, sp, #0x90
0000000000459ce0	stp	x28, x27, [sp, #0x30]
0000000000459ce4	stp	x26, x25, [sp, #0x40]
0000000000459ce8	stp	x24, x23, [sp, #0x50]
0000000000459cec	stp	x22, x21, [sp, #0x60]
0000000000459cf0	stp	x20, x19, [sp, #0x70]
0000000000459cf4	stp	x29, x30, [sp, #0x80]
0000000000459cf8	add	x29, sp, #0x80
0000000000459cfc	mov	x19, x1
0000000000459d00	mov	x20, x0
0000000000459d04	str	x1, [x0, #0x20]
0000000000459d08	mov	x0, x1
0000000000459d0c	mov	w1, #0x20
0000000000459d10	mov	w2, #0x10
0000000000459d14	mov	w3, #0x0
0000000000459d18	mov	x4, #0x0
0000000000459d1c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000459d20	str	x0, [sp, #0x10]
0000000000459d24	ldr	x0, [x20, #0x20]
0000000000459d28	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000459d2c	mov	x22, x0
0000000000459d30	mov	x0, x19
0000000000459d34	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
0000000000459d38	mov	x23, x0
0000000000459d3c	bl	__ZNK17ccAromaticityInfo19FindAromaticSystemsEv
0000000000459d40	ldr	x23, [x23, #0x18]
0000000000459d44	str	wzr, [sp, #0x1c]
0000000000459d48	ldr	x0, [x20, #0x20]
0000000000459d4c	ldr	x8, [x0]
0000000000459d50	ldr	x8, [x8, #0x130]
0000000000459d54	blr	x8
0000000000459d58	cmp	w0, #0x1
0000000000459d5c	b.lt	0x45a19c
0000000000459d60	add	x24, x20, #0x8
0000000000459d64	ldrsw	x1, [sp, #0x1c]
0000000000459d68	ldr	x8, [sp, #0x10]
0000000000459d6c	ldr	x8, [x8, #0x38]
0000000000459d70	mov	w9, #0x38
0000000000459d74	smull	x9, w1, w9
0000000000459d78	ldr	w25, [x8, x9]
0000000000459d7c	ldr	x8, [x22, #0x60]
0000000000459d80	ldrb	w28, [x8, x1]
0000000000459d84	ldr	x0, [x20, #0x20]
0000000000459d88	ldr	x8, [x0]
0000000000459d8c	ldr	x8, [x8, #0x198]
0000000000459d90	blr	x8
0000000000459d94	ldr	w26, [x0, #0x14]
0000000000459d98	ldr	w1, [sp, #0x1c]
0000000000459d9c	mov	x0, x23
0000000000459da0	bl	__ZNK5ccSet5IsMemEi
0000000000459da4	cmp	w26, #0x22
0000000000459da8	b.gt	0x459de8
0000000000459dac	sub	w8, w26, #0x1
0000000000459db0	cmp	w8, #0x10
0000000000459db4	b.hi	0x459f4c
0000000000459db8	mov	x27, x0
0000000000459dbc	add	w28, w25, w28, lsr #4
0000000000459dc0	adrp	x11, 1292 ; 0x965000
0000000000459dc4	add	x11, x11, #0xe90
0000000000459dc8	adr	x9, #16
0000000000459dcc	ldrb	w10, [x11, x8]
0000000000459dd0	add	x9, x9, x10, lsl #2
0000000000459dd4	br	x9
0000000000459dd8	cmp	w28, #0x2
0000000000459ddc	mov	w8, #0x1
0000000000459de0	cinc	w25, w8, eq
0000000000459de4	b	0x45a150
0000000000459de8	cmp	w26, #0x54
0000000000459dec	b.gt	0x459e08
0000000000459df0	cmp	w26, #0x23
0000000000459df4	b.eq	0x459f3c
0000000000459df8	cmp	w26, #0x35
0000000000459dfc	b.ne	0x459f4c
0000000000459e00	mov	w25, #0x4b
0000000000459e04	b	0x45a150
0000000000459e08	cmp	w26, #0x55
0000000000459e0c	b.eq	0x459f44
0000000000459e10	cmp	w26, #0xe6
0000000000459e14	b.ne	0x459f4c
0000000000459e18	mov	w25, #0x82
0000000000459e1c	b	0x45a150
0000000000459e20	sub	w8, w28, #0x2
0000000000459e24	mov	w9, #0xc
0000000000459e28	sub	w9, w9, w28
0000000000459e2c	cmp	w8, #0x3
0000000000459e30	csel	w8, w9, wzr, lo
0000000000459e34	tst	w27, #0x1
0000000000459e38	mov	w9, #0xb
0000000000459e3c	csel	w25, w9, w8, ne
0000000000459e40	b	0x45a150
0000000000459e44	tbz	w27, #0x0, 0x459f70
0000000000459e48	mov	w25, #0xf
0000000000459e4c	b	0x45a150
0000000000459e50	ldr	w26, [sp, #0x1c]
0000000000459e54	ldr	x8, [x19]
0000000000459e58	ldr	x8, [x8, #0x198]
0000000000459e5c	mov	x0, x19
0000000000459e60	mov	x1, x26
0000000000459e64	blr	x8
0000000000459e68	tbz	w27, #0x0, 0x459f94
0000000000459e6c	mov	w25, #0x14
0000000000459e70	b	0x45a150
0000000000459e74	mov	w25, #0x15
0000000000459e78	b	0x45a150
0000000000459e7c	ldrsw	x1, [sp, #0x1c]
0000000000459e80	ldr	x8, [x22, #0x30]
0000000000459e84	ldr	w9, [x8, x1, lsl #2]
0000000000459e88	ldr	x8, [x22, #0x60]
0000000000459e8c	ldrb	w8, [x8, x1]
0000000000459e90	stp	w8, w9, [sp, #0x4]
0000000000459e94	mov	x0, x19
0000000000459e98	bl	__ZN12_GLOBAL__N_112IsConjugatedERK10ccMoleculei
0000000000459e9c	str	w0, [sp, #0xc]
0000000000459ea0	ldrsw	x25, [sp, #0x1c]
0000000000459ea4	mov	x0, x19
0000000000459ea8	mov	w1, #0x20
0000000000459eac	mov	w2, #0x10
0000000000459eb0	mov	w3, #0x0
0000000000459eb4	mov	x4, #0x0
0000000000459eb8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000459ebc	ldr	x8, [x0, #0x38]
0000000000459ec0	mov	w9, #0x38
0000000000459ec4	smull	x9, w25, w9
0000000000459ec8	ldr	w9, [x8, x9]
0000000000459ecc	cmp	w9, #0x1
0000000000459ed0	b.lt	0x45a028
0000000000459ed4	mov	x27, x0
0000000000459ed8	mov	x26, #0x0
0000000000459edc	mov	w28, #0x0
0000000000459ee0	lsl	x9, x25, #6
0000000000459ee4	sub	x21, x9, x25, lsl #3
0000000000459ee8	add	x8, x8, x21
0000000000459eec	ldr	x8, [x8, #0x28]
0000000000459ef0	ldr	w1, [x8, x26, lsl #2]
0000000000459ef4	ldr	x8, [x19]
0000000000459ef8	ldr	x8, [x8, #0x198]
0000000000459efc	mov	x0, x19
0000000000459f00	blr	x8
0000000000459f04	ldr	w8, [x0, #0x14]
0000000000459f08	cmp	w8, #0x1
0000000000459f0c	cinc	w28, w28, eq
0000000000459f10	add	x26, x26, #0x1
0000000000459f14	ldr	x8, [x27, #0x38]
0000000000459f18	ldrsw	x9, [x8, x21]
0000000000459f1c	cmp	x26, x9
0000000000459f20	b.lt	0x459ee0
0000000000459f24	b	0x45a02c
0000000000459f28	mov	w25, #0x24
0000000000459f2c	b	0x45a150
0000000000459f30	tbz	w27, #0x0, 0x459fc4
0000000000459f34	mov	w25, #0x23
0000000000459f38	b	0x45a150
0000000000459f3c	mov	w25, #0x38
0000000000459f40	b	0x45a150
0000000000459f44	mov	w25, #0x6e
0000000000459f48	b	0x45a150
0000000000459f4c	mov	x0, x26
0000000000459f50	bl	__ZN15ccPeriodicTable7IsMetalEi
0000000000459f54	cmp	w26, #0xe0
0000000000459f58	cset	w8, eq
0000000000459f5c	orr	w8, w0, w8
0000000000459f60	cmp	w8, #0x0
0000000000459f64	mov	w8, #0x81
0000000000459f68	csel	w25, w8, wzr, ne
0000000000459f6c	b	0x45a150
0000000000459f70	cmp	w28, #0x1
0000000000459f74	b.eq	0x459f8c
0000000000459f78	ldr	w26, [sp, #0x1c]
0000000000459f7c	mov	x0, x19
0000000000459f80	mov	x1, x26
0000000000459f84	bl	__ZN12_GLOBAL__N_113HasTripleBondERK10ccMoleculei
0000000000459f88	tbz	w0, #0x0, 0x45a108
0000000000459f8c	mov	w25, #0xe
0000000000459f90	b	0x45a150
0000000000459f94	sxtw	x26, w26
0000000000459f98	ldr	w8, [x0, #0x30]
0000000000459f9c	cmn	w8, #0x1
0000000000459fa0	cinc	w8, w28, eq
0000000000459fa4	cmp	w8, #0x1
0000000000459fa8	b.ne	0x45a068
0000000000459fac	mov	x0, x19
0000000000459fb0	mov	x1, x26
0000000000459fb4	bl	__ZN12_GLOBAL__N_113HasTripleBondERK10ccMoleculei
0000000000459fb8	cmp	w0, #0x0
0000000000459fbc	mov	w8, #0x12
0000000000459fc0	b	0x45a14c
0000000000459fc4	ldrsw	x1, [sp, #0x1c]
0000000000459fc8	ldr	x8, [x22, #0x30]
0000000000459fcc	ldr	w8, [x8, x1, lsl #2]
0000000000459fd0	ldr	x9, [x22, #0x60]
0000000000459fd4	ldrb	w9, [x9, x1]
0000000000459fd8	add	w8, w8, w9, lsr #4
0000000000459fdc	sub	w8, w8, #0x2
0000000000459fe0	cmp	w8, #0x4
0000000000459fe4	b.hi	0x45a060
0000000000459fe8	mov	w25, #0x1f
0000000000459fec	adrp	x11, 1292 ; 0x965000
0000000000459ff0	add	x11, x11, #0xea1
0000000000459ff4	adr	x9, #16
0000000000459ff8	ldrb	w10, [x11, x8]
0000000000459ffc	add	x9, x9, x10, lsl #2
000000000045a000	br	x9
000000000045a004	ldr	x8, [x19]
000000000045a008	ldr	x8, [x8, #0x198]
000000000045a00c	mov	x0, x19
000000000045a010	blr	x8
000000000045a014	ldr	w8, [x0, #0x30]
000000000045a018	cmp	w8, #0x1
000000000045a01c	b.ne	0x45a060
000000000045a020	mov	w25, #0x20
000000000045a024	b	0x45a150
000000000045a028	mov	w28, #0x0
000000000045a02c	ldr	w8, [sp, #0xc]
000000000045a030	tbz	w8, #0x0, 0x45a03c
000000000045a034	mov	w25, #0x1e
000000000045a038	b	0x45a150
000000000045a03c	ldp	w9, w8, [sp, #0x4]
000000000045a040	add	w8, w8, w9, lsr #4
000000000045a044	cmp	w8, #0x5
000000000045a048	b.eq	0x45a100
000000000045a04c	cmp	w8, #0x3
000000000045a050	b.ne	0x45a060
000000000045a054	cmp	w28, #0x3
000000000045a058	mov	w8, #0x1b
000000000045a05c	b	0x45a14c
000000000045a060	mov	w25, #0x0
000000000045a064	b	0x45a150
000000000045a068	mov	w25, #0x10
000000000045a06c	mov	x0, x19
000000000045a070	mov	w1, #0x20
000000000045a074	mov	w2, #0x10
000000000045a078	mov	w3, #0x0
000000000045a07c	mov	x4, #0x0
000000000045a080	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045a084	ldr	x8, [x0, #0x38]
000000000045a088	mov	w9, #0x38
000000000045a08c	smull	x9, w26, w9
000000000045a090	ldr	w9, [x8, x9]
000000000045a094	cmp	w9, #0x1
000000000045a098	b.lt	0x45a150
000000000045a09c	mov	x27, x0
000000000045a0a0	mov	x25, #0x0
000000000045a0a4	mov	x28, #0x0
000000000045a0a8	lsl	x9, x26, #6
000000000045a0ac	sub	x21, x9, x26, lsl #3
000000000045a0b0	add	x8, x8, x21
000000000045a0b4	ldr	x8, [x8, #0x28]
000000000045a0b8	ldr	w1, [x8, x25, lsl #2]
000000000045a0bc	ldr	x8, [x19]
000000000045a0c0	ldr	x8, [x8, #0x198]
; ... (truncated 62 instructions)
```

### `csForceFields::UniversalForceField::GetSpecialMulticenterAngles() const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField27GetSpecialMulticenterAnglesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：211 行

```asm
000000000045a420	sub	sp, sp, #0xc0
000000000045a424	stp	x28, x27, [sp, #0x60]
000000000045a428	stp	x26, x25, [sp, #0x70]
000000000045a42c	stp	x24, x23, [sp, #0x80]
000000000045a430	stp	x22, x21, [sp, #0x90]
000000000045a434	stp	x20, x19, [sp, #0xa0]
000000000045a438	stp	x29, x30, [sp, #0xb0]
000000000045a43c	add	x29, sp, #0xb0
000000000045a440	mov	x20, x0
000000000045a444	mov	x19, x8
000000000045a448	add	x8, sp, #0x48
000000000045a44c	add	x8, x8, #0x8
000000000045a450	stp	xzr, xzr, [sp, #0x50]
000000000045a454	str	x8, [sp, #0x8]
000000000045a458	str	x8, [sp, #0x48]
000000000045a45c	ldr	x0, [x0, #0x20]
000000000045a460	mov	w1, #0x20
000000000045a464	mov	w2, #0x10
000000000045a468	mov	w3, #0x0
000000000045a46c	mov	x4, #0x0
000000000045a470	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045a474	mov	x21, x0
000000000045a478	add	x8, sp, #0x30
000000000045a47c	mov	x0, x20
000000000045a480	bl	__ZNK13csForceFields19UniversalForceField19GetMulticenterAtomsEv
000000000045a484	ldp	x22, x23, [sp, #0x30]
000000000045a488	cmp	x22, x23
000000000045a48c	b.eq	0x45a57c
000000000045a490	mov	w24, #0x38
000000000045a494	ldr	w25, [x22]
000000000045a498	ldr	x0, [x20, #0x20]
000000000045a49c	ldr	x8, [x0]
000000000045a4a0	ldr	x8, [x8, #0x198]
000000000045a4a4	mov	x1, x25
000000000045a4a8	blr	x8
000000000045a4ac	cbz	x0, 0x45a4c8
000000000045a4b0	adrp	x1, 1403 ; 0x9d5000
000000000045a4b4	add	x1, x1, #0x808
000000000045a4b8	adrp	x2, 1403 ; 0x9d5000
000000000045a4bc	add	x2, x2, #0xc20
000000000045a4c0	mov	x3, #0x0
000000000045a4c4	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000045a4c8	sxtw	x8, w25
000000000045a4cc	ldr	x9, [x21, #0x38]
000000000045a4d0	smaddl	x8, w8, w24, x9
000000000045a4d4	ldr	x8, [x8, #0x28]
000000000045a4d8	ldr	w28, [x8]
000000000045a4dc	add	x26, x0, #0x60
000000000045a4e0	mov	x0, x26
000000000045a4e4	mov	w1, #-0x1
000000000045a4e8	bl	__ZNK5ccSet7NextMemEi
000000000045a4ec	mov	x27, x0
000000000045a4f0	cmn	w27, #0x1
000000000045a4f4	b.eq	0x45a56c
000000000045a4f8	ldr	x0, [x20, #0x20]
000000000045a4fc	ldr	x8, [x0]
000000000045a500	ldr	x8, [x8, #0x1a8]
000000000045a504	mov	x1, x27
000000000045a508	blr	x8
000000000045a50c	ldp	w9, w8, [x0, #0x14]
000000000045a510	stp	w25, w28, [sp, #0x20]
000000000045a514	str	w9, [sp, #0x28]
000000000045a518	cmp	w28, w9
000000000045a51c	b.le	0x45a524
000000000045a520	stp	w9, w28, [sp, #0x24]
000000000045a524	stp	w25, w28, [sp, #0x10]
000000000045a528	str	w8, [sp, #0x18]
000000000045a52c	cmp	w28, w8
000000000045a530	b.le	0x45a538
000000000045a534	stp	w8, w28, [sp, #0x14]
000000000045a538	add	x0, sp, #0x48
000000000045a53c	add	x1, sp, #0x20
000000000045a540	add	x2, sp, #0x20
000000000045a544	bl	__ZNSt3__16__treeINS_5tupleIJiiiEEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000045a548	add	x0, sp, #0x48
000000000045a54c	add	x1, sp, #0x10
000000000045a550	add	x2, sp, #0x10
000000000045a554	bl	__ZNSt3__16__treeINS_5tupleIJiiiEEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000045a558	mov	x0, x26
000000000045a55c	mov	x1, x27
000000000045a560	bl	__ZNK5ccSet7NextMemEi
000000000045a564	mov	x27, x0
000000000045a568	b	0x45a4f0
000000000045a56c	add	x22, x22, #0x4
000000000045a570	cmp	x22, x23
000000000045a574	b.ne	0x45a494
000000000045a578	ldr	x22, [sp, #0x30]
000000000045a57c	cbz	x22, 0x45a58c
000000000045a580	str	x22, [sp, #0x38]
000000000045a584	mov	x0, x22
000000000045a588	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045a58c	stp	xzr, xzr, [x19]
000000000045a590	str	xzr, [x19, #0x10]
000000000045a594	ldr	x25, [sp, #0x48]
000000000045a598	ldr	x8, [sp, #0x8]
000000000045a59c	cmp	x25, x8
000000000045a5a0	b.eq	0x45a6d8
000000000045a5a4	mov	x21, #0x5555555555555555
000000000045a5a8	movk	x21, #0x1555, lsl #48
000000000045a5ac	add	x20, x19, #0x10
000000000045a5b0	mov	x22, #-0x5555555555555556
000000000045a5b4	movk	x22, #0xaaab
000000000045a5b8	mov	x23, #-0x5555555555555556
000000000045a5bc	movk	x23, #0xaaa, lsl #48
000000000045a5c0	mov	w24, #0xc
000000000045a5c4	add	x26, x25, #0x1c
000000000045a5c8	ldp	x9, x8, [x19, #0x8]
000000000045a5cc	cmp	x9, x8
000000000045a5d0	b.hs	0x45a5f0
000000000045a5d4	ldr	x8, [x26]
000000000045a5d8	ldr	w10, [x26, #0x8]
000000000045a5dc	str	w10, [x9, #0x8]
000000000045a5e0	str	x8, [x9]
000000000045a5e4	add	x8, x9, #0xc
000000000045a5e8	str	x8, [x19, #0x8]
000000000045a5ec	b	0x45a69c
000000000045a5f0	ldr	x10, [x19]
000000000045a5f4	sub	x9, x9, x10
000000000045a5f8	asr	x9, x9, #2
000000000045a5fc	mul	x27, x9, x22
000000000045a600	add	x9, x27, #0x1
000000000045a604	cmp	x9, x21
000000000045a608	b.hi	0x45a704
000000000045a60c	sub	x8, x8, x10
000000000045a610	asr	x8, x8, #2
000000000045a614	mul	x8, x8, x22
000000000045a618	lsl	x10, x8, #1
000000000045a61c	cmp	x10, x9
000000000045a620	csel	x9, x10, x9, hi
000000000045a624	cmp	x8, x23
000000000045a628	csel	x1, x9, x21, lo
000000000045a62c	cbz	x1, 0x45a63c
000000000045a630	mov	x0, x20
000000000045a634	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_5tupleIJiiiEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000045a638	b	0x45a640
000000000045a63c	mov	x0, #0x0
000000000045a640	madd	x9, x27, x24, x0
000000000045a644	ldr	x8, [x26]
000000000045a648	ldr	w10, [x26, #0x8]
000000000045a64c	str	w10, [x9, #0x8]
000000000045a650	str	x8, [x9]
000000000045a654	ldp	x11, x8, [x19]
000000000045a658	mov	x10, x9
000000000045a65c	cmp	x8, x11
000000000045a660	b.eq	0x45a680
000000000045a664	ldr	x12, [x8, #-0xc]!
000000000045a668	ldr	w13, [x8, #0x8]
000000000045a66c	str	x12, [x10, #-0xc]!
000000000045a670	str	w13, [x10, #0x8]
000000000045a674	cmp	x8, x11
000000000045a678	b.ne	0x45a664
000000000045a67c	ldr	x8, [x19]
000000000045a680	madd	x11, x1, x24, x0
000000000045a684	add	x9, x9, #0xc
000000000045a688	stp	x10, x9, [x19]
000000000045a68c	str	x11, [x19, #0x10]
000000000045a690	cbz	x8, 0x45a69c
000000000045a694	mov	x0, x8
000000000045a698	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045a69c	ldr	x9, [x25, #0x8]
000000000045a6a0	cbz	x9, 0x45a6b4
000000000045a6a4	mov	x8, x9
000000000045a6a8	ldr	x9, [x9]
000000000045a6ac	cbnz	x9, 0x45a6a4
000000000045a6b0	b	0x45a6c8
000000000045a6b4	ldr	x8, [x25, #0x10]
000000000045a6b8	ldr	x9, [x8]
000000000045a6bc	cmp	x9, x25
000000000045a6c0	mov	x25, x8
000000000045a6c4	b.ne	0x45a6b4
000000000045a6c8	mov	x25, x8
000000000045a6cc	ldr	x9, [sp, #0x8]
000000000045a6d0	cmp	x8, x9
000000000045a6d4	b.ne	0x45a5c4
000000000045a6d8	ldr	x1, [sp, #0x50]
000000000045a6dc	add	x0, sp, #0x48
000000000045a6e0	bl	__ZNSt3__16__treeINS_5tupleIJiiiEEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045a6e4	ldp	x29, x30, [sp, #0xb0]
000000000045a6e8	ldp	x20, x19, [sp, #0xa0]
000000000045a6ec	ldp	x22, x21, [sp, #0x90]
000000000045a6f0	ldp	x24, x23, [sp, #0x80]
000000000045a6f4	ldp	x26, x25, [sp, #0x70]
000000000045a6f8	ldp	x28, x27, [sp, #0x60]
000000000045a6fc	add	sp, sp, #0xc0
000000000045a700	ret
000000000045a704	mov	x0, x19
000000000045a708	bl	__ZNKSt3__16vectorINS_5tupleIJiiiEEENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000045a70c	brk	#0x1
000000000045a710	b	0x45a714
000000000045a714	mov	x20, x0
000000000045a718	b	0x45a758
000000000045a71c	b	0x45a720
000000000045a720	mov	x20, x0
000000000045a724	ldr	x0, [x19]
000000000045a728	cbz	x0, 0x45a758
000000000045a72c	str	x0, [x19, #0x8]
000000000045a730	b	0x45a754
000000000045a734	b	0x45a744
000000000045a738	b	0x45a744
000000000045a73c	b	0x45a744
000000000045a740	b	0x45a744
000000000045a744	mov	x20, x0
000000000045a748	ldr	x0, [sp, #0x30]
000000000045a74c	cbz	x0, 0x45a758
000000000045a750	str	x0, [sp, #0x38]
000000000045a754	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045a758	ldr	x1, [sp, #0x50]
000000000045a75c	add	x0, sp, #0x48
000000000045a760	bl	__ZNSt3__16__treeINS_5tupleIJiiiEEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045a764	mov	x0, x20
000000000045a768	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::AdjustAngle(int, int, int, double) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField11AdjustAngleEiiid`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
000000000045b55c	stp	d9, d8, [sp, #-0x60]!
000000000045b560	stp	x26, x25, [sp, #0x10]
000000000045b564	stp	x24, x23, [sp, #0x20]
000000000045b568	stp	x22, x21, [sp, #0x30]
000000000045b56c	stp	x20, x19, [sp, #0x40]
000000000045b570	stp	x29, x30, [sp, #0x50]
000000000045b574	add	x29, sp, #0x50
000000000045b578	fmov	d8, d0
000000000045b57c	mov	x23, x3
000000000045b580	mov	x24, x2
000000000045b584	mov	x19, x1
000000000045b588	mov	x20, x0
000000000045b58c	ldr	x8, [x0]
000000000045b590	ldr	x8, [x8, #0x18]
000000000045b594	blr	x8
000000000045b598	mov	x25, x0
000000000045b59c	ldr	x0, [x20, #0x20]
000000000045b5a0	mov	w1, #0x20
000000000045b5a4	mov	w2, #0x10
000000000045b5a8	mov	w3, #0x0
000000000045b5ac	mov	x4, #0x0
000000000045b5b0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045b5b4	mov	x1, x24
000000000045b5b8	mov	x2, x19
000000000045b5bc	bl	__ZNK5ccAdj8FindBondEii
000000000045b5c0	mov	x21, x0
000000000045b5c4	ldr	x0, [x20, #0x20]
000000000045b5c8	mov	w1, #0x20
000000000045b5cc	mov	w2, #0x10
000000000045b5d0	mov	w3, #0x0
000000000045b5d4	mov	x4, #0x0
000000000045b5d8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045b5dc	mov	x1, x19
000000000045b5e0	mov	x2, x23
000000000045b5e4	bl	__ZNK5ccAdj8FindBondEii
000000000045b5e8	mov	x22, x0
000000000045b5ec	cmp	w25, #0x81
000000000045b5f0	b.ne	0x45b6ec
000000000045b5f4	ldr	x8, [x20]
000000000045b5f8	ldr	x8, [x8, #0x18]
000000000045b5fc	mov	x0, x20
000000000045b600	mov	x1, x24
000000000045b604	blr	x8
000000000045b608	mov	x24, x0
000000000045b60c	ldr	x8, [x20]
000000000045b610	ldr	x8, [x8, #0x18]
000000000045b614	mov	x0, x20
000000000045b618	mov	x1, x23
000000000045b61c	blr	x8
000000000045b620	mov	x23, x0
000000000045b624	ldr	x0, [x20, #0x20]
000000000045b628	mov	w1, #0x20
000000000045b62c	mov	w2, #0x10
000000000045b630	mov	w3, #0x0
000000000045b634	mov	x4, #0x0
000000000045b638	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045b63c	ldr	x0, [x20, #0x20]
000000000045b640	mov	w1, #0x20
000000000045b644	mov	w2, #0x10
000000000045b648	mov	w3, #0x0
000000000045b64c	mov	x4, #0x0
000000000045b650	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045b654	ldr	x8, [x0, #0x38]
000000000045b658	mov	w9, #0x38
000000000045b65c	smull	x9, w19, w9
000000000045b660	ldr	w8, [x8, x9]
000000000045b664	sub	w8, w8, #0x1
000000000045b668	cmp	w8, #0x5
000000000045b66c	b.hi	0x45b6ec
000000000045b670	adrp	x9, 1290 ; 0x965000
000000000045b674	add	x9, x9, #0xea6
000000000045b678	adr	x10, #16
000000000045b67c	ldrb	w11, [x9, x8]
000000000045b680	add	x10, x10, x11, lsl #2
000000000045b684	br	x10
000000000045b688	adrp	x8, 1277 ; 0x958000
000000000045b68c	ldr	d8, [x8, #0x3d0]
000000000045b690	b	0x45b6ec
000000000045b694	adrp	x8, 1290 ; 0x965000
000000000045b698	ldr	d8, [x8, #0xf48]
000000000045b69c	b	0x45b6ec
000000000045b6a0	cmp	w24, #0x82
000000000045b6a4	cset	w8, eq
000000000045b6a8	mov	w9, #0x1
000000000045b6ac	cinc	w9, w9, eq
000000000045b6b0	cmp	w23, #0x82
000000000045b6b4	csel	w8, w9, w8, eq
000000000045b6b8	cmp	w8, #0x1
000000000045b6bc	b.eq	0x45b6ec
000000000045b6c0	cmp	w8, #0x2
000000000045b6c4	b.eq	0x45b688
000000000045b6c8	adrp	x8, 1282 ; 0x95d000
000000000045b6cc	ldr	d8, [x8, #0x4d0]
000000000045b6d0	b	0x45b6ec
000000000045b6d4	cmp	w24, #0x82
000000000045b6d8	mov	w8, #0x82
000000000045b6dc	ccmp	w23, w8, #0x0, eq
000000000045b6e0	adrp	x8, 1277 ; 0x958000
000000000045b6e4	ldr	d0, [x8, #0x3d0]
000000000045b6e8	fcsel	d8, d0, d8, eq
000000000045b6ec	cmn	w22, #0x1
000000000045b6f0	ccmn	w21, #0x1, #0x4, ne
000000000045b6f4	b.eq	0x45b764
000000000045b6f8	mov	x0, x20
000000000045b6fc	mov	x1, x21
000000000045b700	bl	__ZNK13csForceFields19UniversalForceField12UffBondOrderEi
000000000045b704	fmov	d9, #8.00000000
000000000045b708	fcmp	d0, d9
000000000045b70c	b.eq	0x45b724
000000000045b710	mov	x0, x20
000000000045b714	mov	x1, x22
000000000045b718	bl	__ZNK13csForceFields19UniversalForceField12UffBondOrderEi
000000000045b71c	fcmp	d0, d9
000000000045b720	b.ne	0x45b764
000000000045b724	ldr	x0, [x20, #0x20]
000000000045b728	mov	w1, #0x20
000000000045b72c	mov	w2, #0x10
000000000045b730	mov	w3, #0x0
000000000045b734	mov	x4, #0x0
000000000045b738	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045b73c	ldr	x8, [x0, #0x38]
000000000045b740	mov	w9, #0x38
000000000045b744	smull	x9, w19, w9
000000000045b748	ldr	w8, [x8, x9]
000000000045b74c	sub	w8, w8, #0x1
000000000045b750	cmp	w8, #0x2
000000000045b754	cset	w8, lo
000000000045b758	adrp	x9, 1290 ; 0x965000
000000000045b75c	add	x9, x9, #0xf90
000000000045b760	ldr	d8, [x9, w8, uxtw #3]
000000000045b764	fmov	d0, d8
000000000045b768	ldp	x29, x30, [sp, #0x50]
000000000045b76c	ldp	x20, x19, [sp, #0x40]
000000000045b770	ldp	x22, x21, [sp, #0x30]
000000000045b774	ldp	x24, x23, [sp, #0x20]
000000000045b778	ldp	x26, x25, [sp, #0x10]
000000000045b77c	ldp	d9, d8, [sp], #0x60
000000000045b780	ret
```

### `csForceFields::UniversalForceField::GetHarmonicBondParameters(int, int, int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
000000000045ae34	stp	d13, d12, [sp, #-0x70]!
000000000045ae38	stp	d11, d10, [sp, #0x10]
000000000045ae3c	stp	d9, d8, [sp, #0x20]
000000000045ae40	stp	x24, x23, [sp, #0x30]
000000000045ae44	stp	x22, x21, [sp, #0x40]
000000000045ae48	stp	x20, x19, [sp, #0x50]
000000000045ae4c	stp	x29, x30, [sp, #0x60]
000000000045ae50	add	x29, sp, #0x60
000000000045ae54	mov	x19, x3
000000000045ae58	mov	x21, x2
000000000045ae5c	mov	x22, x1
000000000045ae60	mov	x20, x0
000000000045ae64	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045ae68	mov	x0, x20
000000000045ae6c	mov	x1, x21
000000000045ae70	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045ae74	mov	x0, x20
000000000045ae78	mov	x1, x19
000000000045ae7c	bl	__ZNK13csForceFields19UniversalForceField14ValidateBondNoEi
000000000045ae80	mov	x0, x20
000000000045ae84	mov	x1, x19
000000000045ae88	bl	__ZNK13csForceFields19UniversalForceField12UffBondOrderEi
000000000045ae8c	fmov	d1, #8.00000000
000000000045ae90	fcmp	d0, d1
000000000045ae94	fmov	d1, #1.00000000
000000000045ae98	fcsel	d8, d1, d0, eq
000000000045ae9c	adrp	x8, 1278 ; 0x958000
000000000045aea0	ldr	d9, [x8, #0x5e0]
000000000045aea4	fcmp	d8, d9
000000000045aea8	b.mi	0x45afd4
000000000045aeac	ldr	x8, [x20]
000000000045aeb0	ldr	x8, [x8, #0x18]
000000000045aeb4	mov	x0, x20
000000000045aeb8	mov	x1, x22
000000000045aebc	blr	x8
000000000045aec0	mov	x22, x0
000000000045aec4	ldr	x8, [x20]
000000000045aec8	ldr	x8, [x8, #0x18]
000000000045aecc	mov	x0, x20
000000000045aed0	mov	x1, x21
000000000045aed4	blr	x8
000000000045aed8	mov	x23, x0
000000000045aedc	mov	x0, x22
000000000045aee0	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000045aee4	mov	x21, x0
000000000045aee8	mov	x0, x23
000000000045aeec	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000045aef0	mov	x22, x0
000000000045aef4	ldr	d10, [x21, #0x58]
000000000045aef8	ldr	d11, [x0, #0x58]
000000000045aefc	fadd	d12, d10, d11
000000000045af00	adrp	x8, 1291 ; 0x965000
000000000045af04	ldr	d0, [x8, #0xf20]
000000000045af08	fmul	d13, d12, d0
000000000045af0c	fmov	d0, d8
000000000045af10	bl	0x889628 ; symbol stub for: _log
000000000045af14	fmul	d0, d0, d13
000000000045af18	fmul	d1, d10, d11
000000000045af1c	ldr	d2, [x21, #0x68]
000000000045af20	fsqrt	d3, d2
000000000045af24	ldr	d4, [x22, #0x68]
000000000045af28	fsqrt	d5, d4
000000000045af2c	fsub	d3, d3, d5
000000000045af30	fmul	d3, d3, d3
000000000045af34	fmul	d1, d1, d3
000000000045af38	fmul	d3, d11, d4
000000000045af3c	fmadd	d2, d2, d10, d3
000000000045af40	fdiv	d1, d1, d2
000000000045af44	fadd	d0, d12, d0
000000000045af48	fsub	d8, d0, d1
000000000045af4c	fmov	d1, #3.00000000
000000000045af50	fmov	d0, d8
000000000045af54	bl	0x889778 ; symbol stub for: _pow
000000000045af58	fcmp	d0, d9
000000000045af5c	b.mi	0x45aff0
000000000045af60	ldr	d1, [x21, #0x80]
000000000045af64	ldr	d2, [x22, #0x80]
000000000045af68	fmul	d1, d1, d2
000000000045af6c	adrp	x8, 1291 ; 0x965000
000000000045af70	ldr	d2, [x8, #0xf28]
000000000045af74	fmul	d1, d1, d2
000000000045af78	fdiv	d9, d1, d0
000000000045af7c	mov	x0, x20
000000000045af80	mov	x1, x19
000000000045af84	bl	__ZNK13csForceFields19UniversalForceField12UffBondOrderEi
000000000045af88	adrp	x8, 1291 ; 0x965000
000000000045af8c	ldr	d1, [x8, #0xf30]
000000000045af90	fmul	d2, d8, d1
000000000045af94	fmov	d1, #0.50000000
000000000045af98	fmul	d1, d9, d1
000000000045af9c	fmov	d3, #8.00000000
000000000045afa0	fcmp	d0, d3
000000000045afa4	fcsel	d1, d1, d9, eq
000000000045afa8	fcsel	d0, d2, d8, eq
000000000045afac	movi	d2, #0000000000000000
000000000045afb0	movi	d3, #0000000000000000
000000000045afb4	ldp	x29, x30, [sp, #0x60]
000000000045afb8	ldp	x20, x19, [sp, #0x50]
000000000045afbc	ldp	x22, x21, [sp, #0x40]
000000000045afc0	ldp	x24, x23, [sp, #0x30]
000000000045afc4	ldp	d9, d8, [sp, #0x20]
000000000045afc8	ldp	d11, d10, [sp, #0x10]
000000000045afcc	ldp	d13, d12, [sp], #0x70
000000000045afd0	ret
000000000045afd4	mov	w0, #0x10
000000000045afd8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000045afdc	mov	x19, x0
000000000045afe0	adrp	x1, 1232 ; 0x92a000
000000000045afe4	add	x1, x1, #0x6a ; literal pool for: "The bond order is not supported"
000000000045afe8	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000045afec	b	0x45b008
000000000045aff0	mov	w0, #0x10
000000000045aff4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000045aff8	mov	x19, x0
000000000045affc	adrp	x1, 1232 ; 0x92a000
000000000045b000	add	x1, x1, #0x8a ; literal pool for: "The force constant could not be calculated due to a 'division by zero' error"
000000000045b004	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000045b008	adrp	x1, 1353 ; 0x9a4000
000000000045b00c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000045b010	adrp	x2, 1353 ; 0x9a4000
000000000045b014	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000045b018	mov	x0, x19
000000000045b01c	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000045b020	b	0x45b024
000000000045b024	mov	x20, x0
000000000045b028	mov	x0, x19
000000000045b02c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000045b030	mov	x0, x20
000000000045b034	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::GetMulticenterAssociations() const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField26GetMulticenterAssociationsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：124 行

```asm
000000000045a76c	sub	sp, sp, #0xb0
000000000045a770	stp	x28, x27, [sp, #0x50]
000000000045a774	stp	x26, x25, [sp, #0x60]
000000000045a778	stp	x24, x23, [sp, #0x70]
000000000045a77c	stp	x22, x21, [sp, #0x80]
000000000045a780	stp	x20, x19, [sp, #0x90]
000000000045a784	stp	x29, x30, [sp, #0xa0]
000000000045a788	add	x29, sp, #0xa0
000000000045a78c	mov	x20, x0
000000000045a790	mov	x19, x8
000000000045a794	str	xzr, [x8, #0x10]
000000000045a798	str	xzr, [x8, #0x8]!
000000000045a79c	str	x8, [x19]
000000000045a7a0	add	x8, sp, #0x38
000000000045a7a4	bl	__ZNK13csForceFields19UniversalForceField19GetMulticenterAtomsEv
000000000045a7a8	ldp	x21, x23, [sp, #0x38]
000000000045a7ac	cmp	x21, x23
000000000045a7b0	b.eq	0x45a8c0
000000000045a7b4	add	x8, sp, #0x20
000000000045a7b8	add	x24, x8, #0x8
000000000045a7bc	mov	x8, sp
000000000045a7c0	add	x22, x8, #0x8
000000000045a7c4	ldr	w25, [x21]
000000000045a7c8	ldr	x0, [x20, #0x20]
000000000045a7cc	ldr	x8, [x0]
000000000045a7d0	ldr	x8, [x8, #0x198]
000000000045a7d4	mov	x1, x25
000000000045a7d8	blr	x8
000000000045a7dc	cbz	x0, 0x45a7f8
000000000045a7e0	adrp	x1, 1403 ; 0x9d5000
000000000045a7e4	add	x1, x1, #0x808
000000000045a7e8	adrp	x2, 1403 ; 0x9d5000
000000000045a7ec	add	x2, x2, #0xc20
000000000045a7f0	mov	x3, #0x0
000000000045a7f4	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000045a7f8	stp	xzr, xzr, [x24]
000000000045a7fc	add	x26, x0, #0x60
000000000045a800	str	x24, [sp, #0x20]
000000000045a804	mov	x0, x26
000000000045a808	mov	w1, #-0x1
000000000045a80c	bl	__ZNK5ccSet7NextMemEi
000000000045a810	mov	x27, x0
000000000045a814	cmn	w27, #0x1
000000000045a818	b.eq	0x45a878
000000000045a81c	ldr	x0, [x20, #0x20]
000000000045a820	ldr	x8, [x0]
000000000045a824	ldr	x8, [x8, #0x1a8]
000000000045a828	mov	x1, x27
000000000045a82c	blr	x8
000000000045a830	mov	x28, x0
000000000045a834	ldr	w8, [x0, #0x14]
000000000045a838	str	w8, [sp]
000000000045a83c	add	x0, sp, #0x20
000000000045a840	mov	x1, sp
000000000045a844	mov	x2, sp
000000000045a848	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000045a84c	ldr	w8, [x28, #0x18]
000000000045a850	str	w8, [sp]
000000000045a854	add	x0, sp, #0x20
000000000045a858	mov	x1, sp
000000000045a85c	mov	x2, sp
000000000045a860	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000045a864	mov	x0, x26
000000000045a868	mov	x1, x27
000000000045a86c	bl	__ZNK5ccSet7NextMemEi
000000000045a870	mov	x27, x0
000000000045a874	b	0x45a814
000000000045a878	str	w25, [sp]
000000000045a87c	add	x1, sp, #0x20
000000000045a880	mov	x0, x22
000000000045a884	bl	__ZNSt3__13setIiNS_4lessIiEENS_9allocatorIiEEEC2B8ue170006ERKS5_
000000000045a888	mov	x1, sp
000000000045a88c	mov	x2, sp
000000000045a890	mov	x0, x19
000000000045a894	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJNS_4pairIiS7_EEEEENSE_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000045a898	ldr	x1, [sp, #0x10]
000000000045a89c	mov	x0, x22
000000000045a8a0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000045a8a4	ldr	x1, [sp, #0x28]
000000000045a8a8	add	x0, sp, #0x20
000000000045a8ac	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000045a8b0	add	x21, x21, #0x4
000000000045a8b4	cmp	x21, x23
000000000045a8b8	b.ne	0x45a7c4
000000000045a8bc	ldr	x21, [sp, #0x38]
000000000045a8c0	cbz	x21, 0x45a8d0
000000000045a8c4	str	x21, [sp, #0x40]
000000000045a8c8	mov	x0, x21
000000000045a8cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045a8d0	ldp	x29, x30, [sp, #0xa0]
000000000045a8d4	ldp	x20, x19, [sp, #0x90]
000000000045a8d8	ldp	x22, x21, [sp, #0x80]
000000000045a8dc	ldp	x24, x23, [sp, #0x70]
000000000045a8e0	ldp	x26, x25, [sp, #0x60]
000000000045a8e4	ldp	x28, x27, [sp, #0x50]
000000000045a8e8	add	sp, sp, #0xb0
000000000045a8ec	ret
000000000045a8f0	mov	x20, x0
000000000045a8f4	b	0x45a948
000000000045a8f8	mov	x20, x0
000000000045a8fc	ldr	x1, [sp, #0x10]
000000000045a900	mov	x0, x22
000000000045a904	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000045a908	b	0x45a92c
000000000045a90c	b	0x45a928
000000000045a910	b	0x45a928
000000000045a914	mov	x20, x0
000000000045a918	b	0x45a938
000000000045a91c	b	0x45a928
000000000045a920	b	0x45a928
000000000045a924	b	0x45a928
000000000045a928	mov	x20, x0
000000000045a92c	ldr	x1, [sp, #0x28]
000000000045a930	add	x0, sp, #0x20
000000000045a934	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000045a938	ldr	x0, [sp, #0x38]
000000000045a93c	cbz	x0, 0x45a948
000000000045a940	str	x0, [sp, #0x40]
000000000045a944	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045a948	ldr	x1, [x19, #0x8]
000000000045a94c	mov	x0, x19
000000000045a950	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000045a954	mov	x0, x20
000000000045a958	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::GetLennardJonesVDWParameters(int, int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField28GetLennardJonesVDWParametersEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：120 行

```asm
000000000045be1c	sub	sp, sp, #0x70
000000000045be20	stp	d11, d10, [sp, #0x20]
000000000045be24	stp	d9, d8, [sp, #0x30]
000000000045be28	stp	x22, x21, [sp, #0x40]
000000000045be2c	stp	x20, x19, [sp, #0x50]
000000000045be30	stp	x29, x30, [sp, #0x60]
000000000045be34	add	x29, sp, #0x60
000000000045be38	mov	x19, x2
000000000045be3c	mov	x20, x1
000000000045be40	mov	x21, x0
000000000045be44	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045be48	mov	x0, x21
000000000045be4c	mov	x1, x19
000000000045be50	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045be54	ldr	x8, [x21]
000000000045be58	ldr	x8, [x8, #0x18]
000000000045be5c	mov	x0, x21
000000000045be60	mov	x1, x20
000000000045be64	blr	x8
000000000045be68	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000045be6c	mov	x22, x0
000000000045be70	ldr	x8, [x21]
000000000045be74	ldr	x8, [x8, #0x18]
000000000045be78	mov	x0, x21
000000000045be7c	mov	x1, x19
000000000045be80	blr	x8
000000000045be84	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000045be88	ldp	d10, d8, [x22, #0x68]
000000000045be8c	ldp	d11, d9, [x0, #0x68]
000000000045be90	add	x22, sp, #0x8
000000000045be94	add	x8, sp, #0x8
000000000045be98	mov	x0, x21
000000000045be9c	bl	__ZNK13csForceFields19UniversalForceField26GetMulticenterAssociationsEv
000000000045bea0	ldr	x11, [sp, #0x8]
000000000045bea4	add	x8, x22, #0x8
000000000045bea8	cmp	x11, x8
000000000045beac	b.eq	0x45bfa0
000000000045beb0	mov	w9, #0x0
000000000045beb4	mov	w10, #0x0
000000000045beb8	mov	x12, x11
000000000045bebc	ldr	x14, [x12, #0x30]!
000000000045bec0	cbz	x14, 0x45befc
000000000045bec4	mov	x13, x12
000000000045bec8	mov	x15, x14
000000000045becc	ldr	w16, [x15, #0x1c]
000000000045bed0	add	x17, x15, #0x8
000000000045bed4	cmp	w16, w20
000000000045bed8	csel	x16, x17, x15, lt
000000000045bedc	csel	x13, x13, x15, lt
000000000045bee0	ldr	x15, [x16]
000000000045bee4	cbnz	x15, 0x45becc
000000000045bee8	cmp	x13, x12
000000000045beec	b.eq	0x45befc
000000000045bef0	ldr	w15, [x13, #0x1c]
000000000045bef4	cmp	w15, w20
000000000045bef8	b.le	0x45bf00
000000000045befc	mov	x13, x12
000000000045bf00	cbz	x14, 0x45bf38
000000000045bf04	mov	x15, x12
000000000045bf08	ldr	w16, [x14, #0x1c]
000000000045bf0c	add	x17, x14, #0x8
000000000045bf10	cmp	w16, w19
000000000045bf14	csel	x16, x17, x14, lt
000000000045bf18	csel	x15, x15, x14, lt
000000000045bf1c	ldr	x14, [x16]
000000000045bf20	cbnz	x14, 0x45bf08
000000000045bf24	cmp	x15, x12
000000000045bf28	b.eq	0x45bf38
000000000045bf2c	ldr	w14, [x15, #0x1c]
000000000045bf30	cmp	w14, w19
000000000045bf34	b.le	0x45bf3c
000000000045bf38	mov	x15, x12
000000000045bf3c	cmp	x15, x12
000000000045bf40	cset	w14, eq
000000000045bf44	cmp	x13, x12
000000000045bf48	cset	w13, eq
000000000045bf4c	orr	w14, w14, w9
000000000045bf50	csel	w9, w9, w14, eq
000000000045bf54	cmp	x15, x12
000000000045bf58	orr	w12, w13, w10
000000000045bf5c	csel	w10, w10, w12, eq
000000000045bf60	ldr	x13, [x11, #0x8]
000000000045bf64	cbz	x13, 0x45bf78
000000000045bf68	mov	x12, x13
000000000045bf6c	ldr	x13, [x13]
000000000045bf70	cbnz	x13, 0x45bf68
000000000045bf74	b	0x45bf8c
000000000045bf78	ldr	x12, [x11, #0x10]
000000000045bf7c	ldr	x13, [x12]
000000000045bf80	cmp	x13, x11
000000000045bf84	mov	x11, x12
000000000045bf88	b.ne	0x45bf78
000000000045bf8c	mov	x11, x12
000000000045bf90	cmp	x12, x8
000000000045bf94	b.ne	0x45beb8
000000000045bf98	and	w8, w9, w10
000000000045bf9c	b	0x45bfa4
000000000045bfa0	mov	w8, #0x0
000000000045bfa4	fmul	d0, d10, d11
000000000045bfa8	fsqrt	d0, d0
000000000045bfac	fmov	d1, #0.75000000
000000000045bfb0	fmul	d0, d0, d1
000000000045bfb4	fmul	d1, d8, d9
000000000045bfb8	fsqrt	d8, d1
000000000045bfbc	fmov	d1, #1.25000000
000000000045bfc0	fmul	d1, d0, d1
000000000045bfc4	tst	w8, #0x1
000000000045bfc8	fcsel	d9, d1, d0, ne
000000000045bfcc	ldr	x1, [sp, #0x10]
000000000045bfd0	add	x0, sp, #0x8
000000000045bfd4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000045bfd8	fmov	d0, d8
000000000045bfdc	fmov	d1, d9
000000000045bfe0	ldp	x29, x30, [sp, #0x60]
000000000045bfe4	ldp	x20, x19, [sp, #0x50]
000000000045bfe8	ldp	x22, x21, [sp, #0x40]
000000000045bfec	ldp	d9, d8, [sp, #0x30]
000000000045bff0	ldp	d11, d10, [sp, #0x20]
000000000045bff4	add	sp, sp, #0x70
000000000045bff8	ret
```

### `csForceFields::UniversalForceField::GetMulticenterAtoms() const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField19GetMulticenterAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
000000000045a268	stp	x28, x27, [sp, #-0x60]!
000000000045a26c	stp	x26, x25, [sp, #0x10]
000000000045a270	stp	x24, x23, [sp, #0x20]
000000000045a274	stp	x22, x21, [sp, #0x30]
000000000045a278	stp	x20, x19, [sp, #0x40]
000000000045a27c	stp	x29, x30, [sp, #0x50]
000000000045a280	add	x29, sp, #0x50
000000000045a284	mov	x20, x0
000000000045a288	mov	x19, x8
000000000045a28c	stp	xzr, xzr, [x8]
000000000045a290	str	xzr, [x8, #0x10]
000000000045a294	ldr	x0, [x0, #0x20]
000000000045a298	mov	w1, #0x20
000000000045a29c	mov	w2, #0x10
000000000045a2a0	mov	w3, #0x0
000000000045a2a4	mov	x4, #0x0
000000000045a2a8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045a2ac	mov	x21, x0
000000000045a2b0	mov	x22, #0x0
000000000045a2b4	adrp	x23, 1403 ; 0x9d5000
000000000045a2b8	add	x23, x23, #0x808
000000000045a2bc	add	x24, x19, #0x10
000000000045a2c0	adrp	x25, 1403 ; 0x9d5000
000000000045a2c4	add	x25, x25, #0xc20
000000000045a2c8	mov	w26, #0x38
000000000045a2cc	mov	x28, #0x3fffffffffffffff
000000000045a2d0	ldr	x0, [x20, #0x20]
000000000045a2d4	ldr	x8, [x0]
000000000045a2d8	ldr	x8, [x8, #0x130]
000000000045a2dc	blr	x8
000000000045a2e0	cmp	x22, w0, sxtw
000000000045a2e4	b.ge	0x45a3cc
000000000045a2e8	ldr	x0, [x20, #0x20]
000000000045a2ec	ldr	x8, [x0]
000000000045a2f0	ldr	x8, [x8, #0x198]
000000000045a2f4	mov	x1, x22
000000000045a2f8	blr	x8
000000000045a2fc	cbz	x0, 0x45a3c4
000000000045a300	mov	x1, x23
000000000045a304	mov	x2, x25
000000000045a308	mov	x3, #0x0
000000000045a30c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000045a310	cbz	x0, 0x45a3c4
000000000045a314	ldr	x8, [x21, #0x38]
000000000045a318	mul	x9, x22, x26
000000000045a31c	ldr	w8, [x8, x9]
000000000045a320	cmp	w8, #0x1
000000000045a324	b.ne	0x45a3c4
000000000045a328	ldp	x9, x8, [x19, #0x8]
000000000045a32c	cmp	x9, x8
000000000045a330	b.hs	0x45a340
000000000045a334	str	w22, [x9], #0x4
000000000045a338	str	x9, [x19, #0x8]
000000000045a33c	b	0x45a3c4
000000000045a340	ldr	x0, [x19]
000000000045a344	sub	x10, x9, x0
000000000045a348	asr	x27, x10, #2
000000000045a34c	add	x10, x27, #0x1
000000000045a350	lsr	x11, x10, #62
000000000045a354	cbnz	x11, 0x45a3e8
000000000045a358	sub	x8, x8, x0
000000000045a35c	asr	x11, x8, #1
000000000045a360	cmp	x11, x10
000000000045a364	csel	x10, x11, x10, hi
000000000045a368	mov	x11, #0x7ffffffffffffffc
000000000045a36c	cmp	x8, x11
000000000045a370	csel	x1, x10, x28, lo
000000000045a374	cbz	x1, 0x45a38c
000000000045a378	mov	x0, x24
000000000045a37c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000045a380	mov	x8, x0
000000000045a384	ldp	x0, x9, [x19]
000000000045a388	b	0x45a390
000000000045a38c	mov	x8, #0x0
000000000045a390	add	x10, x8, x27, lsl #2
000000000045a394	mov	x11, x10
000000000045a398	str	w22, [x11], #0x4
000000000045a39c	cmp	x9, x0
000000000045a3a0	b.eq	0x45a3b0
000000000045a3a4	ldr	w12, [x9, #-0x4]!
000000000045a3a8	str	w12, [x10, #-0x4]!
000000000045a3ac	b	0x45a39c
000000000045a3b0	add	x8, x8, x1, lsl #2
000000000045a3b4	stp	x10, x11, [x19]
000000000045a3b8	str	x8, [x19, #0x10]
000000000045a3bc	cbz	x0, 0x45a3c4
000000000045a3c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045a3c4	add	x22, x22, #0x1
000000000045a3c8	b	0x45a2d0
000000000045a3cc	ldp	x29, x30, [sp, #0x50]
000000000045a3d0	ldp	x20, x19, [sp, #0x40]
000000000045a3d4	ldp	x22, x21, [sp, #0x30]
000000000045a3d8	ldp	x24, x23, [sp, #0x20]
000000000045a3dc	ldp	x26, x25, [sp, #0x10]
000000000045a3e0	ldp	x28, x27, [sp], #0x60
000000000045a3e4	ret
000000000045a3e8	mov	x0, x19
000000000045a3ec	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
000000000045a3f0	brk	#0x1
000000000045a3f4	b	0x45a404
000000000045a3f8	b	0x45a404
000000000045a3fc	b	0x45a404
000000000045a400	b	0x45a404
000000000045a404	mov	x20, x0
000000000045a408	ldr	x0, [x19]
000000000045a40c	cbz	x0, 0x45a418
000000000045a410	str	x0, [x19, #0x8]
000000000045a414	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045a418	mov	x0, x20
000000000045a41c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::GetInversionParameters(int, int, int, int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField22GetInversionParametersEiiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：99 行

```asm
000000000045c044	stp	d11, d10, [sp, #-0x40]!
000000000045c048	stp	d9, d8, [sp, #0x10]
000000000045c04c	stp	x20, x19, [sp, #0x20]
000000000045c050	stp	x29, x30, [sp, #0x30]
000000000045c054	add	x29, sp, #0x30
000000000045c058	ldr	x0, [x0, #0x20]
000000000045c05c	ldr	x8, [x0]
000000000045c060	ldr	x8, [x8, #0x198]
000000000045c064	blr	x8
000000000045c068	ldr	w8, [x0, #0x14]
000000000045c06c	movi	d3, #0000000000000000
000000000045c070	cmp	w8, #0xf
000000000045c074	b.gt	0x45c0a4
000000000045c078	sub	w9, w8, #0x6
000000000045c07c	cmp	w9, #0x3
000000000045c080	b.lo	0x45c0d4
000000000045c084	movi	d0, #0000000000000000
000000000045c088	movi	d1, #0000000000000000
000000000045c08c	movi	d8, #0000000000000000
000000000045c090	cmp	w8, #0xf
000000000045c094	b.ne	0x45c174
000000000045c098	adrp	x8, 1289 ; 0x965000
000000000045c09c	ldr	d9, [x8, #0xf58]
000000000045c0a0	b	0x45c118
000000000045c0a4	cmp	w8, #0x32
000000000045c0a8	b.gt	0x45c0e8
000000000045c0ac	cmp	w8, #0x10
000000000045c0b0	b.eq	0x45c0d4
000000000045c0b4	movi	d0, #0000000000000000
000000000045c0b8	movi	d1, #0000000000000000
000000000045c0bc	movi	d8, #0000000000000000
000000000045c0c0	cmp	w8, #0x21
000000000045c0c4	b.ne	0x45c174
000000000045c0c8	adrp	x8, 1289 ; 0x965000
000000000045c0cc	ldr	d9, [x8, #0xf68]
000000000045c0d0	b	0x45c118
000000000045c0d4	fmov	d8, #-1.00000000
000000000045c0d8	fmov	d1, #1.00000000
000000000045c0dc	mov	x8, #0x4059000000000000
000000000045c0e0	fmov	d0, x8
000000000045c0e4	b	0x45c174
000000000045c0e8	cmp	w8, #0x33
000000000045c0ec	b.eq	0x45c110
000000000045c0f0	movi	d0, #0000000000000000
000000000045c0f4	movi	d1, #0000000000000000
000000000045c0f8	movi	d8, #0000000000000000
000000000045c0fc	cmp	w8, #0x53
000000000045c100	b.ne	0x45c174
000000000045c104	adrp	x8, 1276 ; 0x958000
000000000045c108	ldr	d9, [x8, #0x3d0]
000000000045c10c	b	0x45c118
000000000045c110	adrp	x8, 1289 ; 0x965000
000000000045c114	ldr	d9, [x8, #0xf60]
000000000045c118	fmov	d0, d9
000000000045c11c	bl	0x88949c ; symbol stub for: _cos
000000000045c120	fmov	d8, d0
000000000045c124	fabs	d0, d0
000000000045c128	adrp	x8, 1276 ; 0x958000
000000000045c12c	ldr	d1, [x8, #0x5e0]
000000000045c130	fcmp	d0, d1
000000000045c134	b.mi	0x45c18c
000000000045c138	fadd	d0, d9, d9
000000000045c13c	bl	0x889388 ; symbol stub for: ___sincos_stret
000000000045c140	fmov	d10, d1
000000000045c144	fadd	d0, d0, d0
000000000045c148	fdiv	d8, d0, d8
000000000045c14c	fmov	d0, d9
000000000045c150	bl	0x889934 ; symbol stub for: _sin
000000000045c154	fmadd	d2, d8, d0, d10
000000000045c158	fnmadd	d1, d8, d0, d10
000000000045c15c	fsub	d0, d8, d2
000000000045c160	fmov	d2, #-1.00000000
000000000045c164	fadd	d0, d0, d2
000000000045c168	fmov	d2, #22.00000000
000000000045c16c	fdiv	d0, d2, d0
000000000045c170	fmov	d3, #1.00000000
000000000045c174	fmov	d2, d8
000000000045c178	ldp	x29, x30, [sp, #0x30]
000000000045c17c	ldp	x20, x19, [sp, #0x20]
000000000045c180	ldp	d9, d8, [sp, #0x10]
000000000045c184	ldp	d11, d10, [sp], #0x40
000000000045c188	ret
000000000045c18c	mov	w0, #0x10
000000000045c190	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000045c194	mov	x19, x0
000000000045c198	adrp	x1, 1230 ; 0x92a000
000000000045c19c	add	x1, x1, #0xf7 ; literal pool for: "GetInversionParameters:: Divide by zero"
000000000045c1a0	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000045c1a4	adrp	x1, 1352 ; 0x9a4000
000000000045c1a8	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000045c1ac	adrp	x2, 1352 ; 0x9a4000
000000000045c1b0	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000045c1b4	mov	x0, x19
000000000045c1b8	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000045c1bc	mov	x20, x0
000000000045c1c0	mov	x0, x19
000000000045c1c4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000045c1c8	mov	x0, x20
000000000045c1cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UffAtomicData::UffAtomicData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csForceFields::UFFAtomType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csForceFields::UFFAtomType, double, double, double, double, double, double, double, double, double, double, double)`

- **符号原名**：`__ZN13csForceFields13UffAtomicDataC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS_11UFFAtomTypeES7_S7_SA_ddddddddddd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
00000000003403ac	stp	d15, d14, [sp, #-0x80]!
00000000003403b0	stp	d13, d12, [sp, #0x10]
00000000003403b4	stp	d11, d10, [sp, #0x20]
00000000003403b8	stp	d9, d8, [sp, #0x30]
00000000003403bc	stp	x24, x23, [sp, #0x40]
00000000003403c0	stp	x22, x21, [sp, #0x50]
00000000003403c4	stp	x20, x19, [sp, #0x60]
00000000003403c8	stp	x29, x30, [sp, #0x70]
00000000003403cc	add	x29, sp, #0x70
00000000003403d0	mov	x20, x5
00000000003403d4	mov	x21, x4
00000000003403d8	mov	x23, x3
00000000003403dc	mov	x22, x2
00000000003403e0	fmov	d8, d7
00000000003403e4	fmov	d9, d6
00000000003403e8	fmov	d10, d5
00000000003403ec	fmov	d11, d4
00000000003403f0	fmov	d12, d3
00000000003403f4	fmov	d13, d2
00000000003403f8	fmov	d14, d1
00000000003403fc	fmov	d15, d0
0000000000340400	mov	x19, x0
0000000000340404	ldrsb	w8, [x1, #0x17]
0000000000340408	tbnz	w8, #0x1f, 0x340420
000000000034040c	ldr	q0, [x1]
0000000000340410	ldr	x8, [x1, #0x10]
0000000000340414	str	x8, [x19, #0x10]
0000000000340418	str	q0, [x19]
000000000034041c	b	0x340430
0000000000340420	ldp	x8, x2, [x1]
0000000000340424	mov	x0, x19
0000000000340428	mov	x1, x8
000000000034042c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000340430	str	w22, [x19, #0x18]
0000000000340434	add	x22, x19, #0x20
0000000000340438	ldrsb	w8, [x23, #0x17]
000000000034043c	tbnz	w8, #0x1f, 0x340454
0000000000340440	ldr	q0, [x23]
0000000000340444	ldr	x8, [x23, #0x10]
0000000000340448	str	x8, [x22, #0x10]
000000000034044c	str	q0, [x22]
0000000000340450	b	0x340460
0000000000340454	ldp	x1, x2, [x23]
0000000000340458	mov	x0, x22
000000000034045c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000340460	add	x0, x19, #0x38
0000000000340464	ldrsb	w8, [x21, #0x17]
0000000000340468	tbnz	w8, #0x1f, 0x340480
000000000034046c	ldr	q0, [x21]
0000000000340470	ldr	x8, [x21, #0x10]
0000000000340474	str	x8, [x0, #0x10]
0000000000340478	str	q0, [x0]
000000000034047c	b	0x340488
0000000000340480	ldp	x1, x2, [x21]
0000000000340484	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000340488	ldp	d1, d0, [x29, #0x18]
000000000034048c	ldr	d2, [x29, #0x10]
0000000000340490	str	w20, [x19, #0x50]
0000000000340494	stp	d15, d14, [x19, #0x58]
0000000000340498	stp	d13, d12, [x19, #0x68]
000000000034049c	stp	d11, d10, [x19, #0x78]
00000000003404a0	stp	d9, d8, [x19, #0x88]
00000000003404a4	stp	d2, d1, [x19, #0x98]
00000000003404a8	str	d0, [x19, #0xa8]
00000000003404ac	mov	x0, x19
00000000003404b0	ldp	x29, x30, [sp, #0x70]
00000000003404b4	ldp	x20, x19, [sp, #0x60]
00000000003404b8	ldp	x22, x21, [sp, #0x50]
00000000003404bc	ldp	x24, x23, [sp, #0x40]
00000000003404c0	ldp	d9, d8, [sp, #0x30]
00000000003404c4	ldp	d11, d10, [sp, #0x20]
00000000003404c8	ldp	d13, d12, [sp, #0x10]
00000000003404cc	ldp	d15, d14, [sp], #0x80
00000000003404d0	ret
00000000003404d4	mov	x20, x0
00000000003404d8	ldrsb	w8, [x19, #0x37]
00000000003404dc	tbz	w8, #0x1f, 0x3404f0
00000000003404e0	ldr	x0, [x22]
00000000003404e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003404e8	b	0x3404f0
00000000003404ec	mov	x20, x0
00000000003404f0	ldrsb	w8, [x19, #0x17]
00000000003404f4	tbz	w8, #0x1f, 0x340500
00000000003404f8	ldr	x0, [x19]
00000000003404fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000340500	mov	x0, x20
0000000000340504	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UffAtomicData::UffAtomicData(csForceFields::UffAtomicData const&)`

- **符号原名**：`__ZN13csForceFields13UffAtomicDataC2ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
000000000045d0c0	stp	x22, x21, [sp, #-0x30]!
000000000045d0c4	stp	x20, x19, [sp, #0x10]
000000000045d0c8	stp	x29, x30, [sp, #0x20]
000000000045d0cc	add	x29, sp, #0x20
000000000045d0d0	mov	x20, x1
000000000045d0d4	mov	x19, x0
000000000045d0d8	ldrsb	w8, [x1, #0x17]
000000000045d0dc	tbnz	w8, #0x1f, 0x45d0f4
000000000045d0e0	ldr	q0, [x20]
000000000045d0e4	ldr	x8, [x20, #0x10]
000000000045d0e8	str	x8, [x19, #0x10]
000000000045d0ec	str	q0, [x19]
000000000045d0f0	b	0x45d100
000000000045d0f4	ldp	x1, x2, [x20]
000000000045d0f8	mov	x0, x19
000000000045d0fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045d100	ldr	w8, [x20, #0x18]
000000000045d104	str	w8, [x19, #0x18]
000000000045d108	add	x21, x19, #0x20
000000000045d10c	ldrsb	w8, [x20, #0x37]
000000000045d110	tbnz	w8, #0x1f, 0x45d12c
000000000045d114	add	x8, x20, #0x20
000000000045d118	ldr	q0, [x8]
000000000045d11c	ldr	x8, [x8, #0x10]
000000000045d120	str	x8, [x21, #0x10]
000000000045d124	str	q0, [x21]
000000000045d128	b	0x45d138
000000000045d12c	ldp	x1, x2, [x20, #0x20]
000000000045d130	mov	x0, x21
000000000045d134	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045d138	add	x0, x19, #0x38
000000000045d13c	ldrsb	w8, [x20, #0x4f]
000000000045d140	tbnz	w8, #0x1f, 0x45d15c
000000000045d144	add	x8, x20, #0x38
000000000045d148	ldr	q0, [x8]
000000000045d14c	ldr	x8, [x8, #0x10]
000000000045d150	str	x8, [x0, #0x10]
000000000045d154	str	q0, [x0]
000000000045d158	b	0x45d164
000000000045d15c	ldp	x1, x2, [x20, #0x38]
000000000045d160	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045d164	ldp	q0, q1, [x20, #0x50]
000000000045d168	stp	q0, q1, [x19, #0x50]
000000000045d16c	ldp	q0, q1, [x20, #0x70]
000000000045d170	ldp	q2, q3, [x20, #0x90]
000000000045d174	stp	q2, q3, [x19, #0x90]
000000000045d178	stp	q0, q1, [x19, #0x70]
000000000045d17c	mov	x0, x19
000000000045d180	ldp	x29, x30, [sp, #0x20]
000000000045d184	ldp	x20, x19, [sp, #0x10]
000000000045d188	ldp	x22, x21, [sp], #0x30
000000000045d18c	ret
000000000045d190	mov	x20, x0
000000000045d194	ldrsb	w8, [x19, #0x37]
000000000045d198	tbz	w8, #0x1f, 0x45d1ac
000000000045d19c	ldr	x0, [x21]
000000000045d1a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045d1a4	b	0x45d1ac
000000000045d1a8	mov	x20, x0
000000000045d1ac	ldrsb	w8, [x19, #0x17]
000000000045d1b0	tbz	w8, #0x1f, 0x45d1bc
000000000045d1b4	ldr	x0, [x19]
000000000045d1b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045d1bc	mov	x0, x20
000000000045d1c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::GetMorseBondParameters(int, int, int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField22GetMorseBondParametersEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
000000000045b170	stp	d9, d8, [sp, #-0x40]!
000000000045b174	stp	x22, x21, [sp, #0x10]
000000000045b178	stp	x20, x19, [sp, #0x20]
000000000045b17c	stp	x29, x30, [sp, #0x30]
000000000045b180	add	x29, sp, #0x30
000000000045b184	mov	x19, x3
000000000045b188	mov	x20, x2
000000000045b18c	mov	x21, x1
000000000045b190	mov	x22, x0
000000000045b194	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045b198	mov	x0, x22
000000000045b19c	mov	x1, x20
000000000045b1a0	bl	__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi
000000000045b1a4	mov	x0, x22
000000000045b1a8	mov	x1, x19
000000000045b1ac	bl	__ZNK13csForceFields19UniversalForceField14ValidateBondNoEi
000000000045b1b0	mov	x0, x22
000000000045b1b4	mov	x1, x19
000000000045b1b8	bl	__ZNK13csForceFields19UniversalForceField12UffBondOrderEi
000000000045b1bc	fmov	d1, #8.00000000
000000000045b1c0	fcmp	d0, d1
000000000045b1c4	fmov	d1, #1.00000000
000000000045b1c8	fcsel	d8, d1, d0, eq
000000000045b1cc	adrp	x8, 1277 ; 0x958000
000000000045b1d0	ldr	d0, [x8, #0x5e0]
000000000045b1d4	fcmp	d8, d0
000000000045b1d8	b.mi	0x45b21c
000000000045b1dc	mov	x0, x22
000000000045b1e0	mov	x1, x21
000000000045b1e4	mov	x2, x20
000000000045b1e8	mov	x3, x19
000000000045b1ec	bl	__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEiii
000000000045b1f0	adrp	x8, 1290 ; 0x965000
000000000045b1f4	ldr	d2, [x8, #0xf38]
000000000045b1f8	fmul	d2, d8, d2
000000000045b1fc	fadd	d3, d2, d2
000000000045b200	fdiv	d3, d1, d3
000000000045b204	fsqrt	d3, d3
000000000045b208	ldp	x29, x30, [sp, #0x30]
000000000045b20c	ldp	x20, x19, [sp, #0x20]
000000000045b210	ldp	x22, x21, [sp, #0x10]
000000000045b214	ldp	d9, d8, [sp], #0x40
000000000045b218	ret
000000000045b21c	mov	w0, #0x10
000000000045b220	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000045b224	mov	x19, x0
000000000045b228	adrp	x1, 1231 ; 0x92a000
000000000045b22c	add	x1, x1, #0x6a ; literal pool for: "The bond order is not supported"
000000000045b230	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000045b234	adrp	x1, 1353 ; 0x9a4000
000000000045b238	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000045b23c	adrp	x2, 1353 ; 0x9a4000
000000000045b240	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000045b244	mov	x0, x19
000000000045b248	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000045b24c	mov	x20, x0
000000000045b250	mov	x0, x19
000000000045b254	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000045b258	mov	x0, x20
000000000045b25c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::GetBondNo(int, int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField9GetBondNoEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000045a9f0	stp	x20, x19, [sp, #-0x20]!
000000000045a9f4	stp	x29, x30, [sp, #0x10]
000000000045a9f8	add	x29, sp, #0x10
000000000045a9fc	mov	x19, x2
000000000045aa00	mov	x20, x1
000000000045aa04	ldr	x0, [x0, #0x20]
000000000045aa08	mov	w1, #0x20
000000000045aa0c	mov	w2, #0x10
000000000045aa10	mov	w3, #0x0
000000000045aa14	mov	x4, #0x0
000000000045aa18	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045aa1c	mov	x1, x20
000000000045aa20	mov	x2, x19
000000000045aa24	bl	__ZNK5ccAdj8FindBondEii
000000000045aa28	cmn	w0, #0x1
000000000045aa2c	b.eq	0x45aa3c
000000000045aa30	ldp	x29, x30, [sp, #0x10]
000000000045aa34	ldp	x20, x19, [sp], #0x20
000000000045aa38	ret
000000000045aa3c	mov	w0, #0x10
000000000045aa40	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000045aa44	mov	x19, x0
000000000045aa48	adrp	x1, 1231 ; 0x929000
000000000045aa4c	add	x1, x1, #0xf9a ; literal pool for: "Cannot find a bond between the supplied atoms"
000000000045aa50	bl	__ZNSt16invalid_argumentC1B8ue170006EPKc
000000000045aa54	adrp	x1, 1354 ; 0x9a4000
000000000045aa58	ldr	x1, [x1, #0x9d0] ; literal pool symbol address: __ZTISt16invalid_argument
000000000045aa5c	adrp	x2, 1354 ; 0x9a4000
000000000045aa60	ldr	x2, [x2, #0x478] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
000000000045aa64	mov	x0, x19
000000000045aa68	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000045aa6c	mov	x20, x0
000000000045aa70	mov	x0, x19
000000000045aa74	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000045aa78	mov	x0, x20
000000000045aa7c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::GetBondsNumberAndAtomNumbers(ccBond const&, int&, int&, int&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField28GetBondsNumberAndAtomNumbersERK6ccBondRiS4_S4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000045ac58	stp	x24, x23, [sp, #-0x40]!
000000000045ac5c	stp	x22, x21, [sp, #0x10]
000000000045ac60	stp	x20, x19, [sp, #0x20]
000000000045ac64	stp	x29, x30, [sp, #0x30]
000000000045ac68	add	x29, sp, #0x30
000000000045ac6c	mov	x19, x4
000000000045ac70	mov	x20, x3
000000000045ac74	mov	x21, x2
000000000045ac78	mov	x22, x1
000000000045ac7c	mov	x23, x0
000000000045ac80	ldr	x0, [x0, #0x20]
000000000045ac84	mov	w1, #0x20
000000000045ac88	mov	w2, #0x10
000000000045ac8c	mov	w3, #0x0
000000000045ac90	mov	x4, #0x0
000000000045ac94	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045ac98	mov	x24, x0
000000000045ac9c	mov	x0, x23
000000000045aca0	mov	x1, x22
000000000045aca4	bl	__ZNK13csForceFields19UniversalForceField9GetBondNoERK6ccBond
000000000045aca8	mov	x1, x0
000000000045acac	str	w0, [x21]
000000000045acb0	ldr	x0, [x24, #0x18]
000000000045acb4	ldr	x8, [x0]
000000000045acb8	ldr	x8, [x8, #0x1a8]
000000000045acbc	blr	x8
000000000045acc0	ldr	w8, [x0, #0x14]
000000000045acc4	str	w8, [x20]
000000000045acc8	ldr	w8, [x0, #0x18]
000000000045accc	str	w8, [x19]
000000000045acd0	ldp	x29, x30, [sp, #0x30]
000000000045acd4	ldp	x20, x19, [sp, #0x20]
000000000045acd8	ldp	x22, x21, [sp, #0x10]
000000000045acdc	ldp	x24, x23, [sp], #0x40
000000000045ace0	ret
```

### `csForceFields::UniversalForceField::IsTrigonalPlanar(csForceFields::UffAtomicData const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField16IsTrigonalPlanarERKNS_13UffAtomicDataE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000045b404	stp	x29, x30, [sp, #-0x10]!
000000000045b408	mov	x29, sp
000000000045b40c	ldr	d0, [x1, #0x60]
000000000045b410	mov	x8, #-0x3fa2000000000000
000000000045b414	fmov	d1, x8
000000000045b418	fadd	d0, d0, d1
000000000045b41c	fabs	d0, d0
000000000045b420	fmov	d1, #1.00000000
000000000045b424	fcmp	d0, d1
000000000045b428	b.pl	0x45b434
000000000045b42c	mov	w0, #0x1
000000000045b430	b	0x45b484
000000000045b434	ldrsb	w8, [x1, #0x37]
000000000045b438	tbnz	w8, #0x1f, 0x45b450
000000000045b43c	and	w8, w8, #0xff
000000000045b440	cmp	w8, #0x3
000000000045b444	b.lo	0x45b480
000000000045b448	ldrb	w8, [x1, #0x22]
000000000045b44c	b	0x45b464
000000000045b450	ldr	x8, [x1, #0x28]
000000000045b454	cmp	x8, #0x2
000000000045b458	b.ls	0x45b480
000000000045b45c	ldr	x8, [x1, #0x20]
000000000045b460	ldrb	w8, [x8, #0x2]
000000000045b464	cmp	w8, #0x32
000000000045b468	b.eq	0x45b42c
000000000045b46c	sxtb	w0, w8
000000000045b470	bl	0x8893d0 ; symbol stub for: ___toupper
000000000045b474	cmp	w0, #0x52
000000000045b478	cset	w0, eq
000000000045b47c	b	0x45b484
000000000045b480	mov	w0, #0x0
000000000045b484	ldp	x29, x30, [sp], #0x10
000000000045b488	ret
```

### `csForceFields::UniversalForceField::ValidateAtomNo(int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField14ValidateAtomNoEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000045ace4	stp	x20, x19, [sp, #-0x20]!
000000000045ace8	stp	x29, x30, [sp, #0x10]
000000000045acec	add	x29, sp, #0x10
000000000045acf0	mov	x19, x1
000000000045acf4	ldr	x0, [x0, #0x20]
000000000045acf8	ldr	x8, [x0]
000000000045acfc	ldr	x8, [x8, #0x130]
000000000045ad00	blr	x8
000000000045ad04	cmp	w0, w19
000000000045ad08	b.le	0x45ad18
000000000045ad0c	ldp	x29, x30, [sp, #0x10]
000000000045ad10	ldp	x20, x19, [sp], #0x20
000000000045ad14	ret
000000000045ad18	mov	w0, #0x10
000000000045ad1c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000045ad20	mov	x19, x0
000000000045ad24	adrp	x1, 1232 ; 0x92a000
000000000045ad28	add	x1, x1, #0x12 ; literal pool for: "Supplied atom number is not in the molecule"
000000000045ad2c	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000045ad30	adrp	x1, 1354 ; 0x9a4000
000000000045ad34	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000045ad38	adrp	x2, 1354 ; 0x9a4000
000000000045ad3c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000045ad40	mov	x0, x19
000000000045ad44	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000045ad48	mov	x20, x0
000000000045ad4c	mov	x0, x19
000000000045ad50	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000045ad54	mov	x0, x20
000000000045ad58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::ValidateBondNo(int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField14ValidateBondNoEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000045ad5c	stp	x20, x19, [sp, #-0x20]!
000000000045ad60	stp	x29, x30, [sp, #0x10]
000000000045ad64	add	x29, sp, #0x10
000000000045ad68	mov	x19, x1
000000000045ad6c	ldr	x0, [x0, #0x20]
000000000045ad70	ldr	x8, [x0]
000000000045ad74	ldr	x8, [x8, #0x138]
000000000045ad78	blr	x8
000000000045ad7c	cmp	w0, w19
000000000045ad80	b.le	0x45ad90
000000000045ad84	ldp	x29, x30, [sp, #0x10]
000000000045ad88	ldp	x20, x19, [sp], #0x20
000000000045ad8c	ret
000000000045ad90	mov	w0, #0x10
000000000045ad94	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000045ad98	mov	x19, x0
000000000045ad9c	adrp	x1, 1232 ; 0x92a000
000000000045ada0	add	x1, x1, #0x3e ; literal pool for: "Supplied bond number is not in the molecule"
000000000045ada4	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000045ada8	adrp	x1, 1354 ; 0x9a4000
000000000045adac	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000045adb0	adrp	x2, 1354 ; 0x9a4000
000000000045adb4	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000045adb8	mov	x0, x19
000000000045adbc	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000045adc0	mov	x20, x0
000000000045adc4	mov	x0, x19
000000000045adc8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000045adcc	mov	x0, x20
000000000045add0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::GetAngleParameters(ccAtom const&, ccAtom const&, ccAtom const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField18GetAngleParametersERK6ccAtomS3_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000045bd88	stp	x24, x23, [sp, #-0x40]!
000000000045bd8c	stp	x22, x21, [sp, #0x10]
000000000045bd90	stp	x20, x19, [sp, #0x20]
000000000045bd94	stp	x29, x30, [sp, #0x30]
000000000045bd98	add	x29, sp, #0x30
000000000045bd9c	mov	x19, x3
000000000045bda0	mov	x20, x2
000000000045bda4	mov	x21, x0
000000000045bda8	mov	x22, x8
000000000045bdac	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045bdb0	mov	x23, x0
000000000045bdb4	mov	x0, x21
000000000045bdb8	mov	x1, x20
000000000045bdbc	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045bdc0	mov	x20, x0
000000000045bdc4	mov	x0, x21
000000000045bdc8	mov	x1, x19
000000000045bdcc	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045bdd0	mov	x3, x0
000000000045bdd4	mov	x8, x22
000000000045bdd8	mov	x0, x21
000000000045bddc	mov	x1, x23
000000000045bde0	mov	x2, x20
000000000045bde4	ldp	x29, x30, [sp, #0x30]
000000000045bde8	ldp	x20, x19, [sp, #0x20]
000000000045bdec	ldp	x22, x21, [sp, #0x10]
000000000045bdf0	ldp	x24, x23, [sp], #0x40
000000000045bdf4	b	__ZNK13csForceFields19UniversalForceField18GetAngleParametersEiii
```

### `csForceFields::UniversalForceField::GetBondNo(ccBond const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField9GetBondNoERK6ccBond`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000045aa80	stp	x20, x19, [sp, #-0x20]!
000000000045aa84	stp	x29, x30, [sp, #0x10]
000000000045aa88	add	x29, sp, #0x10
000000000045aa8c	ldr	x0, [x0, #0x20]
000000000045aa90	bl	__ZNK10ccMolecule10FindBondNoEPK6ccBond
000000000045aa94	cmn	w0, #0x1
000000000045aa98	b.eq	0x45aaa8
000000000045aa9c	ldp	x29, x30, [sp, #0x10]
000000000045aaa0	ldp	x20, x19, [sp], #0x20
000000000045aaa4	ret
000000000045aaa8	mov	w0, #0x10
000000000045aaac	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000045aab0	mov	x19, x0
000000000045aab4	adrp	x1, 1231 ; 0x929000
000000000045aab8	add	x1, x1, #0xfc8 ; literal pool for: "Supplied bond is not in the molecule"
000000000045aabc	bl	__ZNSt16invalid_argumentC1B8ue170006EPKc
000000000045aac0	adrp	x1, 1354 ; 0x9a4000
000000000045aac4	ldr	x1, [x1, #0x9d0] ; literal pool symbol address: __ZTISt16invalid_argument
000000000045aac8	adrp	x2, 1354 ; 0x9a4000
000000000045aacc	ldr	x2, [x2, #0x478] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
000000000045aad0	mov	x0, x19
000000000045aad4	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000045aad8	mov	x20, x0
000000000045aadc	mov	x0, x19
000000000045aae0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000045aae4	mov	x0, x20
000000000045aae8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::GetAtomNo(ccAtom const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000045ab6c	stp	x20, x19, [sp, #-0x20]!
000000000045ab70	stp	x29, x30, [sp, #0x10]
000000000045ab74	add	x29, sp, #0x10
000000000045ab78	ldr	x0, [x0, #0x20]
000000000045ab7c	bl	__ZNK10ccMolecule10FindAtomNoEPK6ccAtom
000000000045ab80	cmn	w0, #0x1
000000000045ab84	b.eq	0x45ab94
000000000045ab88	ldp	x29, x30, [sp, #0x10]
000000000045ab8c	ldp	x20, x19, [sp], #0x20
000000000045ab90	ret
000000000045ab94	mov	w0, #0x10
000000000045ab98	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000045ab9c	mov	x19, x0
000000000045aba0	adrp	x1, 1231 ; 0x929000
000000000045aba4	add	x1, x1, #0xfed ; literal pool for: "Supplied atom is not in the molecule"
000000000045aba8	bl	__ZNSt16invalid_argumentC1B8ue170006EPKc
000000000045abac	adrp	x1, 1354 ; 0x9a4000
000000000045abb0	ldr	x1, [x1, #0x9d0] ; literal pool symbol address: __ZTISt16invalid_argument
000000000045abb4	adrp	x2, 1354 ; 0x9a4000
000000000045abb8	ldr	x2, [x2, #0x478] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
000000000045abbc	mov	x0, x19
000000000045abc0	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000045abc4	mov	x20, x0
000000000045abc8	mov	x0, x19
000000000045abcc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000045abd0	mov	x0, x20
000000000045abd4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csForceFields::UniversalForceField::IsLinear(csForceFields::UffAtomicData const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField8IsLinearERKNS_13UffAtomicDataE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000045b398	ldr	d0, [x1, #0x60]
000000000045b39c	adrp	x8, 1288 ; 0x963000
000000000045b3a0	ldr	d1, [x8, #0xcd0]
000000000045b3a4	fadd	d0, d0, d1
000000000045b3a8	fabs	d0, d0
000000000045b3ac	fmov	d1, #1.00000000
000000000045b3b0	fcmp	d0, d1
000000000045b3b4	b.pl	0x45b3c0
000000000045b3b8	mov	w0, #0x1
000000000045b3bc	ret
000000000045b3c0	add	x8, x1, #0x20
000000000045b3c4	ldrsb	w9, [x1, #0x37]
000000000045b3c8	tbnz	w9, #0x1f, 0x45b3dc
000000000045b3cc	and	w9, w9, #0xff
000000000045b3d0	cmp	w9, #0x2
000000000045b3d4	b.hi	0x45b3ec
000000000045b3d8	b	0x45b3fc
000000000045b3dc	ldr	x9, [x1, #0x28]
000000000045b3e0	cmp	x9, #0x2
000000000045b3e4	b.ls	0x45b3fc
000000000045b3e8	ldr	x8, [x8]
000000000045b3ec	ldrb	w8, [x8, #0x2]
000000000045b3f0	cmp	w8, #0x31
000000000045b3f4	cset	w0, eq
000000000045b3f8	ret
000000000045b3fc	mov	w0, #0x0
000000000045b400	ret
```

### `csForceFields::UniversalForceField::IsTetrahedral(csForceFields::UffAtomicData const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField13IsTetrahedralERKNS_13UffAtomicDataE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000045b48c	ldr	d0, [x1, #0x60]
000000000045b490	adrp	x8, 1290 ; 0x965000
000000000045b494	ldr	d1, [x8, #0xf40]
000000000045b498	fadd	d0, d0, d1
000000000045b49c	fabs	d0, d0
000000000045b4a0	fmov	d1, #1.00000000
000000000045b4a4	fcmp	d0, d1
000000000045b4a8	b.pl	0x45b4b4
000000000045b4ac	mov	w0, #0x1
000000000045b4b0	ret
000000000045b4b4	add	x8, x1, #0x20
000000000045b4b8	ldrsb	w9, [x1, #0x37]
000000000045b4bc	tbnz	w9, #0x1f, 0x45b4d0
000000000045b4c0	and	w9, w9, #0xff
000000000045b4c4	cmp	w9, #0x2
000000000045b4c8	b.hi	0x45b4e0
000000000045b4cc	b	0x45b4f0
000000000045b4d0	ldr	x9, [x1, #0x28]
000000000045b4d4	cmp	x9, #0x2
000000000045b4d8	b.ls	0x45b4f0
000000000045b4dc	ldr	x8, [x8]
000000000045b4e0	ldrb	w8, [x8, #0x2]
000000000045b4e4	cmp	w8, #0x33
000000000045b4e8	cset	w0, eq
000000000045b4ec	ret
000000000045b4f0	mov	w0, #0x0
000000000045b4f4	ret
```

### `csForceFields::UniversalForceField::GetInversionParameters(ccAtom const&, ccAtom const&, ccAtom const&, ccAtom const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField22GetInversionParametersERK6ccAtomS3_S3_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000045c1d0	stp	x24, x23, [sp, #-0x40]!
000000000045c1d4	stp	x22, x21, [sp, #0x10]
000000000045c1d8	stp	x20, x19, [sp, #0x20]
000000000045c1dc	stp	x29, x30, [sp, #0x30]
000000000045c1e0	add	x29, sp, #0x30
000000000045c1e4	mov	x19, x4
000000000045c1e8	mov	x20, x3
000000000045c1ec	mov	x21, x2
000000000045c1f0	mov	x22, x0
000000000045c1f4	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045c1f8	mov	x23, x0
000000000045c1fc	mov	x0, x22
000000000045c200	mov	x1, x21
000000000045c204	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045c208	mov	x0, x22
000000000045c20c	mov	x1, x20
000000000045c210	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045c214	mov	x0, x22
000000000045c218	mov	x1, x19
000000000045c21c	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045c220	mov	x0, x22
000000000045c224	mov	x1, x23
000000000045c228	ldp	x29, x30, [sp, #0x30]
000000000045c22c	ldp	x20, x19, [sp, #0x20]
000000000045c230	ldp	x22, x21, [sp, #0x10]
000000000045c234	ldp	x24, x23, [sp], #0x40
000000000045c238	b	__ZNK13csForceFields19UniversalForceField22GetInversionParametersEiiii
```

### `csForceFields::UniversalForceField::IsSpecialToweeTetrahedralCase(csForceFields::UffAtomicData const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField29IsSpecialToweeTetrahedralCaseERKNS_13UffAtomicDataE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000045b4f8	ldr	d0, [x1, #0x60]
000000000045b4fc	adrp	x8, 1284 ; 0x95f000
000000000045b500	ldr	d1, [x8, #0x388]
000000000045b504	fadd	d0, d0, d1
000000000045b508	fabs	d0, d0
000000000045b50c	fmov	d1, #1.00000000
000000000045b510	fcmp	d0, d1
000000000045b514	b.pl	0x45b554
000000000045b518	add	x8, x1, #0x20
000000000045b51c	ldrsb	w9, [x1, #0x37]
000000000045b520	tbnz	w9, #0x1f, 0x45b534
000000000045b524	and	w9, w9, #0xff
000000000045b528	cmp	w9, #0x2
000000000045b52c	b.hi	0x45b544
000000000045b530	b	0x45b554
000000000045b534	ldr	x9, [x1, #0x28]
000000000045b538	cmp	x9, #0x2
000000000045b53c	b.ls	0x45b554
000000000045b540	ldr	x8, [x8]
000000000045b544	ldrb	w8, [x8, #0x2]
000000000045b548	cmp	w8, #0x33
000000000045b54c	cset	w0, eq
000000000045b550	ret
000000000045b554	mov	w0, #0x0
000000000045b558	ret
```

### `csForceFields::UniversalForceField::UffBondOrder(int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField12UffBondOrderEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000045add4	stp	x20, x19, [sp, #-0x20]!
000000000045add8	stp	x29, x30, [sp, #0x10]
000000000045addc	add	x29, sp, #0x10
000000000045ade0	mov	x19, x1
000000000045ade4	mov	x20, x0
000000000045ade8	ldr	x0, [x0, #0x20]
000000000045adec	bl	__ZNK10ccMolecule14IsBondAromaticEi
000000000045adf0	fmov	d0, #1.50000000
000000000045adf4	tbnz	w0, #0x0, 0x45ae28
000000000045adf8	ldr	x0, [x20, #0x20]
000000000045adfc	ldr	x8, [x0]
000000000045ae00	ldr	x8, [x8, #0x1a8]
000000000045ae04	mov	x1, x19
000000000045ae08	blr	x8
000000000045ae0c	ldrsw	x8, [x0, #0x1c]
000000000045ae10	movi	d0, #0000000000000000
000000000045ae14	cmp	w8, #0x8
000000000045ae18	b.hi	0x45ae28
000000000045ae1c	adrp	x9, 1291 ; 0x965000
000000000045ae20	add	x9, x9, #0xed8
000000000045ae24	ldr	d0, [x9, x8, lsl #3]
000000000045ae28	ldp	x29, x30, [sp, #0x10]
000000000045ae2c	ldp	x20, x19, [sp], #0x20
000000000045ae30	ret
```

### `csForceFields::UniversalForceField::GetHarmonicBondParameters(ccAtom const&, ccAtom const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersERK6ccAtomS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000045b078	stp	x22, x21, [sp, #-0x30]!
000000000045b07c	stp	x20, x19, [sp, #0x10]
000000000045b080	stp	x29, x30, [sp, #0x20]
000000000045b084	add	x29, sp, #0x20
000000000045b088	mov	x19, x2
000000000045b08c	mov	x20, x0
000000000045b090	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045b094	mov	x21, x0
000000000045b098	mov	x0, x20
000000000045b09c	mov	x1, x19
000000000045b0a0	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045b0a4	mov	x19, x0
000000000045b0a8	mov	x0, x20
000000000045b0ac	mov	x1, x21
000000000045b0b0	mov	x2, x19
000000000045b0b4	bl	__ZNK13csForceFields19UniversalForceField9GetBondNoEii
000000000045b0b8	mov	x3, x0
000000000045b0bc	mov	x0, x20
000000000045b0c0	mov	x1, x21
000000000045b0c4	mov	x2, x19
000000000045b0c8	ldp	x29, x30, [sp, #0x20]
000000000045b0cc	ldp	x20, x19, [sp, #0x10]
000000000045b0d0	ldp	x22, x21, [sp], #0x30
000000000045b0d4	b	__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEiii
```

### `csForceFields::UniversalForceField::GetMorseBondParameters(ccAtom const&, ccAtom const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField22GetMorseBondParametersERK6ccAtomS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000045b2a0	stp	x22, x21, [sp, #-0x30]!
000000000045b2a4	stp	x20, x19, [sp, #0x10]
000000000045b2a8	stp	x29, x30, [sp, #0x20]
000000000045b2ac	add	x29, sp, #0x20
000000000045b2b0	mov	x19, x2
000000000045b2b4	mov	x20, x0
000000000045b2b8	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045b2bc	mov	x21, x0
000000000045b2c0	mov	x0, x20
000000000045b2c4	mov	x1, x19
000000000045b2c8	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045b2cc	mov	x19, x0
000000000045b2d0	mov	x0, x20
000000000045b2d4	mov	x1, x21
000000000045b2d8	mov	x2, x19
000000000045b2dc	bl	__ZNK13csForceFields19UniversalForceField9GetBondNoEii
000000000045b2e0	mov	x3, x0
000000000045b2e4	mov	x0, x20
000000000045b2e8	mov	x1, x21
000000000045b2ec	mov	x2, x19
000000000045b2f0	ldp	x29, x30, [sp, #0x20]
000000000045b2f4	ldp	x20, x19, [sp, #0x10]
000000000045b2f8	ldp	x22, x21, [sp], #0x30
000000000045b2fc	b	__ZNK13csForceFields19UniversalForceField22GetMorseBondParametersEiii
```

### `csForceFields::UniversalForceField::GetHarmonicBondParameters(int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000045b0d8	stp	x20, x19, [sp, #-0x20]!
000000000045b0dc	stp	x29, x30, [sp, #0x10]
000000000045b0e0	add	x29, sp, #0x10
000000000045b0e4	mov	x19, x1
000000000045b0e8	mov	x20, x0
000000000045b0ec	ldr	x0, [x0, #0x20]
000000000045b0f0	mov	w1, #0x20
000000000045b0f4	mov	w2, #0x10
000000000045b0f8	mov	w3, #0x0
000000000045b0fc	mov	x4, #0x0
000000000045b100	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045b104	ldr	x0, [x0, #0x18]
000000000045b108	ldr	x8, [x0]
000000000045b10c	ldr	x8, [x8, #0x1a8]
000000000045b110	mov	x1, x19
000000000045b114	blr	x8
000000000045b118	ldp	w1, w2, [x0, #0x14]
000000000045b11c	mov	x0, x20
000000000045b120	mov	x3, x19
000000000045b124	ldp	x29, x30, [sp, #0x10]
000000000045b128	ldp	x20, x19, [sp], #0x20
000000000045b12c	b	__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEiii
```

### `csForceFields::UniversalForceField::GetMorseBondParameters(int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField22GetMorseBondParametersEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000045b300	stp	x20, x19, [sp, #-0x20]!
000000000045b304	stp	x29, x30, [sp, #0x10]
000000000045b308	add	x29, sp, #0x10
000000000045b30c	mov	x19, x1
000000000045b310	mov	x20, x0
000000000045b314	ldr	x0, [x0, #0x20]
000000000045b318	mov	w1, #0x20
000000000045b31c	mov	w2, #0x10
000000000045b320	mov	w3, #0x0
000000000045b324	mov	x4, #0x0
000000000045b328	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045b32c	ldr	x0, [x0, #0x18]
000000000045b330	ldr	x8, [x0]
000000000045b334	ldr	x8, [x8, #0x1a8]
000000000045b338	mov	x1, x19
000000000045b33c	blr	x8
000000000045b340	ldp	w1, w2, [x0, #0x14]
000000000045b344	mov	x0, x20
000000000045b348	mov	x3, x19
000000000045b34c	ldp	x29, x30, [sp, #0x10]
000000000045b350	ldp	x20, x19, [sp], #0x20
000000000045b354	b	__ZNK13csForceFields19UniversalForceField22GetMorseBondParametersEiii
```

### `csForceFields::UniversalForceField::GetAtomType(int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField11GetAtomTypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000045a95c	cmn	w1, #0x1
000000000045a960	b.eq	0x45a9a0
000000000045a964	ldr	x9, [x0, #0x10]!
000000000045a968	cbz	x9, 0x45a9a0
000000000045a96c	mov	x8, x0
000000000045a970	ldr	w10, [x9, #0x1c]
000000000045a974	add	x11, x9, #0x8
000000000045a978	cmp	w10, w1
000000000045a97c	csel	x10, x11, x9, lt
000000000045a980	csel	x8, x8, x9, lt
000000000045a984	ldr	x9, [x10]
000000000045a988	cbnz	x9, 0x45a970
000000000045a98c	cmp	x8, x0
000000000045a990	b.eq	0x45a9a0
000000000045a994	ldr	w9, [x8, #0x1c]
000000000045a998	cmp	w9, w1
000000000045a99c	b.le	0x45a9a8
000000000045a9a0	mov	w0, #0x0
000000000045a9a4	ret
000000000045a9a8	ldr	w0, [x8, #0x20]
000000000045a9ac	ret
```

### `csForceFields::UffAtomicData::~UffAtomicData()`

- **符号原名**：`__ZN13csForceFields13UffAtomicDataD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000340340	stp	x20, x19, [sp, #-0x20]!
0000000000340344	stp	x29, x30, [sp, #0x10]
0000000000340348	add	x29, sp, #0x10
000000000034034c	mov	x19, x0
0000000000340350	ldrsb	w8, [x0, #0x4f]
0000000000340354	tbz	w8, #0x1f, 0x340360
0000000000340358	ldr	x0, [x19, #0x38]
000000000034035c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000340360	ldrsb	w8, [x19, #0x37]
0000000000340364	tbz	w8, #0x1f, 0x340370
0000000000340368	ldr	x0, [x19, #0x20]
000000000034036c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000340370	ldrsb	w8, [x19, #0x17]
0000000000340374	tbz	w8, #0x1f, 0x340380
0000000000340378	ldr	x0, [x19]
000000000034037c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000340380	mov	x0, x19
0000000000340384	ldp	x29, x30, [sp, #0x10]
0000000000340388	ldp	x20, x19, [sp], #0x20
000000000034038c	ret
```

### `csForceFields::UniversalForceField::GetLennardJonesVDWParameters(ccAtom const&, ccAtom const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField28GetLennardJonesVDWParametersERK6ccAtomS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000045bffc	stp	x22, x21, [sp, #-0x30]!
000000000045c000	stp	x20, x19, [sp, #0x10]
000000000045c004	stp	x29, x30, [sp, #0x20]
000000000045c008	add	x29, sp, #0x20
000000000045c00c	mov	x19, x2
000000000045c010	mov	x20, x0
000000000045c014	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045c018	mov	x21, x0
000000000045c01c	mov	x0, x20
000000000045c020	mov	x1, x19
000000000045c024	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045c028	mov	x2, x0
000000000045c02c	mov	x0, x20
000000000045c030	mov	x1, x21
000000000045c034	ldp	x29, x30, [sp, #0x20]
000000000045c038	ldp	x20, x19, [sp, #0x10]
000000000045c03c	ldp	x22, x21, [sp], #0x30
000000000045c040	b	__ZNK13csForceFields19UniversalForceField28GetLennardJonesVDWParametersEii
```

### `csForceFields::UniversalForceField::GetDihedralParameters(ccAtom const&, ccAtom const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField21GetDihedralParametersERK6ccAtomS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000045c768	stp	x22, x21, [sp, #-0x30]!
000000000045c76c	stp	x20, x19, [sp, #0x10]
000000000045c770	stp	x29, x30, [sp, #0x20]
000000000045c774	add	x29, sp, #0x20
000000000045c778	mov	x19, x2
000000000045c77c	mov	x20, x0
000000000045c780	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045c784	mov	x21, x0
000000000045c788	mov	x0, x20
000000000045c78c	mov	x1, x19
000000000045c790	bl	__ZNK13csForceFields19UniversalForceField9GetAtomNoERK6ccAtom
000000000045c794	mov	x2, x0
000000000045c798	mov	x0, x20
000000000045c79c	mov	x1, x21
000000000045c7a0	ldp	x29, x30, [sp, #0x20]
000000000045c7a4	ldp	x20, x19, [sp, #0x10]
000000000045c7a8	ldp	x22, x21, [sp], #0x30
000000000045c7ac	b	__ZNK13csForceFields19UniversalForceField21GetDihedralParametersEii
```

### `csForceFields::UniversalForceField::HasCumulenes() const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField12HasCumulenesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000001132e8	sub	sp, sp, #0x40
00000000001132ec	stp	x20, x19, [sp, #0x20]
00000000001132f0	stp	x29, x30, [sp, #0x30]
00000000001132f4	add	x29, sp, #0x30
00000000001132f8	add	x8, sp, #0x8
00000000001132fc	bl	__ZNK13csForceFields19UniversalForceField21GetCumuleneParametersEv
0000000000113300	ldp	x19, x20, [sp, #0x8]
0000000000113304	cbz	x19, 0x113314
0000000000113308	str	x19, [sp, #0x10]
000000000011330c	mov	x0, x19
0000000000113310	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000113314	cmp	x19, x20
0000000000113318	cset	w0, ne
000000000011331c	ldp	x29, x30, [sp, #0x30]
0000000000113320	ldp	x20, x19, [sp, #0x20]
0000000000113324	add	sp, sp, #0x40
0000000000113328	ret
```

### `csForceFields::UniversalForceField::HasMulticenterAtoms() const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField19HasMulticenterAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000015a214	sub	sp, sp, #0x40
000000000015a218	stp	x20, x19, [sp, #0x20]
000000000015a21c	stp	x29, x30, [sp, #0x30]
000000000015a220	add	x29, sp, #0x30
000000000015a224	add	x8, sp, #0x8
000000000015a228	bl	__ZNK13csForceFields19UniversalForceField19GetMulticenterAtomsEv
000000000015a22c	ldp	x19, x20, [sp, #0x8]
000000000015a230	cbz	x19, 0x15a240
000000000015a234	str	x19, [sp, #0x10]
000000000015a238	mov	x0, x19
000000000015a23c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015a240	cmp	x19, x20
000000000015a244	cset	w0, ne
000000000015a248	ldp	x29, x30, [sp, #0x30]
000000000015a24c	ldp	x20, x19, [sp, #0x20]
000000000015a250	add	sp, sp, #0x40
000000000015a254	ret
```

### `csForceFields::UniversalForceField::FindBondNo(int, int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField10FindBondNoEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000045a9b0	stp	x20, x19, [sp, #-0x20]!
000000000045a9b4	stp	x29, x30, [sp, #0x10]
000000000045a9b8	add	x29, sp, #0x10
000000000045a9bc	mov	x19, x2
000000000045a9c0	mov	x20, x1
000000000045a9c4	ldr	x0, [x0, #0x20]
000000000045a9c8	mov	w1, #0x20
000000000045a9cc	mov	w2, #0x10
000000000045a9d0	mov	w3, #0x0
000000000045a9d4	mov	x4, #0x0
000000000045a9d8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000045a9dc	mov	x1, x20
000000000045a9e0	mov	x2, x19
000000000045a9e4	ldp	x29, x30, [sp, #0x10]
000000000045a9e8	ldp	x20, x19, [sp], #0x20
000000000045a9ec	b	__ZNK5ccAdj8FindBondEii
```

### `csForceFields::UniversalForceField::GetHarmonicBondParameters(int, int) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000045b038	stp	x22, x21, [sp, #-0x30]!
000000000045b03c	stp	x20, x19, [sp, #0x10]
000000000045b040	stp	x29, x30, [sp, #0x20]
000000000045b044	add	x29, sp, #0x20
000000000045b048	mov	x19, x2
000000000045b04c	mov	x20, x1
000000000045b050	mov	x21, x0
000000000045b054	bl	__ZNK13csForceFields19UniversalForceField9GetBondNoEii
000000000045b058	mov	x3, x0
000000000045b05c	mov	x0, x21
000000000045b060	mov	x1, x20
000000000045b064	mov	x2, x19
000000000045b068	ldp	x29, x30, [sp, #0x20]
000000000045b06c	ldp	x20, x19, [sp, #0x10]
000000000045b070	ldp	x22, x21, [sp], #0x30
000000000045b074	b	__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEiii
```

### `csForceFields::UniversalForceField::GetHarmonicBondParameters(ccBond const&) const`

- **符号原名**：`__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersERK6ccBond`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000045b130	sub	sp, sp, #0x30
000000000045b134	stp	x20, x19, [sp, #0x10]
000000000045b138	stp	x29, x30, [sp, #0x20]
000000000045b13c	add	x29, sp, #0x20
000000000045b140	mov	x19, x0
000000000045b144	add	x2, sp, #0x4
000000000045b148	add	x3, sp, #0xc
000000000045b14c	add	x4, sp, #0x8
000000000045b150	bl	__ZNK13csForceFields19UniversalForceField28GetBondsNumberAndAtomNumbersERK6ccBondRiS4_S4_
000000000045b154	ldp	w2, w1, [sp, #0x8]
000000000045b158	ldr	w3, [sp, #0x4]
000000000045b15c	mov	x0, x19
000000000045b160	ldp	x29, x30, [sp, #0x20]
000000000045b164	ldp	x20, x19, [sp, #0x10]
000000000045b168	add	sp, sp, #0x30
000000000045b16c	b	__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersEiii
```


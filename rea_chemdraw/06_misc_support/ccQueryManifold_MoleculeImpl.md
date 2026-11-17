# 类反汇编规范：`ccQueryManifold_MoleculeImpl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：32

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccQueryManifold_MoleculeImpl::ccQueryManifold_MoleculeImpl(ccQueryManifold_MoleculeImpl const&)` | 1 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::ccQueryManifold_MoleculeImpl(ccSearchOptions*, ccMolecule const*, TransferOwnership)` | 1 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::Normalize(unsigned short, ccQueryManifold::QMPhase, ccSet const&, ccErr**) const` | 155 | Complex |
| `ccQueryManifold_MoleculeImpl::ccQueryManifold_MoleculeImpl(ccSearchOptions*, ccMolecule const*, TransferOwnership)` | 23 | Medium |
| `ccQueryManifold_MoleculeImpl::ccQueryManifold_MoleculeImpl(ccQueryManifold_MoleculeImpl const&)` | 116 | Complex |
| `ccQueryManifold_MoleculeImpl::~ccQueryManifold_MoleculeImpl()` | 23 | Medium |
| `ccQueryManifold_MoleculeImpl::~ccQueryManifold_MoleculeImpl()` | 1 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::~ccQueryManifold_MoleculeImpl()` | 5 | Medium |
| `ccQueryManifold_MoleculeImpl::SetMol(ccSearchOptions*, ccMoleculeOrReaction const*, TransferOwnership)` | 65 | Complex |
| `ccQueryManifold_MoleculeImpl::Normalize_PreManifold(ccErr**) const` | 291 | Complex |
| `ccQueryManifold_MoleculeImpl::Normalize_ApplyVersioning(ccQueryManifold_MoleculeImpl::ccManifoldMember&, ccSet const&, ccErr**) const` | 148 | Complex |
| `ccQueryManifold_MoleculeImpl::Normalize_CreateQueryManifold(ccErr**) const` | 119 | Complex |
| `ccQueryManifold_MoleculeImpl::StripTextAtoms(ccMolecule&) const` | 41 | Complex |
| `ccQueryManifold_MoleculeImpl::SplitQuery(int, ccErr**) const` | 807 | Complex |
| `ccQueryManifold_MoleculeImpl::AddToManifoldIfNew(std::__1::unique_ptr<ccMolecule, std::__1::default_delete<ccMolecule>>&, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, bool, bool) const` | 190 | Complex |
| `ccQueryManifold_MoleculeImpl::NormalizeForSearch(ccQueryManifold_MoleculeImpl::ccManifoldMember&, unsigned short, ccSet const&, ccErr**) const` | 180 | Complex |
| `ccQueryManifold_MoleculeImpl::ApplySearchParametersToQuery(ccMolecule&, ccSearchOptions const&, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*)` | 169 | Complex |
| `ccQueryManifold_MoleculeImpl::Clone() const` | 18 | Medium |
| `ccQueryManifold_MoleculeImpl::Normalize(unsigned short, ccQueryManifold::QMPhase, ccErr**) const` | 4 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::GetOriginalMol() const` | 2 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::NumInManifold() const` | 4 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::GetMember(int) const` | 82 | Complex |
| `ccQueryManifold_MoleculeImpl::UseForScreening(int) const` | 4 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::UseForSearching(int) const` | 4 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::GetAtomMap(int, ccMolecule const*) const` | 25 | Medium |
| `ccQueryManifold_MoleculeImpl::GetBondMap(int, ccMolecule const*) const` | 25 | Medium |
| `ccQueryManifold_MoleculeImpl::SetSearchOptions(ccSearchOptions*)` | 2 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::GetManifoldCode(int) const` | 4 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::GetAtomMap(int) const` | 82 | Complex |
| `ccQueryManifold_MoleculeImpl::GetBondMap(int) const` | 4 | Trivial/Inline |
| `ccQueryManifold_MoleculeImpl::ccManifoldMember::ccManifoldMember(ccQueryManifold_MoleculeImpl::ccManifoldMember const&)` | 78 | Complex |
| `ccQueryManifold_MoleculeImpl::ccManifoldMember::~ccManifoldMember()` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccQueryManifold_MoleculeImpl::SplitQuery(int, ccErr**) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl10SplitQueryEiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：807 行

```asm
00000000000ee66c	stp	x28, x27, [sp, #-0x60]!
00000000000ee670	stp	x26, x25, [sp, #0x10]
00000000000ee674	stp	x24, x23, [sp, #0x20]
00000000000ee678	stp	x22, x21, [sp, #0x30]
00000000000ee67c	stp	x20, x19, [sp, #0x40]
00000000000ee680	stp	x29, x30, [sp, #0x50]
00000000000ee684	add	x29, sp, #0x50
00000000000ee688	sub	sp, sp, #0x1b0
00000000000ee68c	mov	x19, x1
00000000000ee690	mov	x20, x0
00000000000ee694	ldr	x8, [x0, #0x28]
00000000000ee698	stp	x8, x2, [sp, #0x8]
00000000000ee69c	ldr	x8, [x0, #0x20]
00000000000ee6a0	str	x8, [sp]
00000000000ee6a4	sub	x0, x29, #0xb0
00000000000ee6a8	mov	w1, #-0x1
00000000000ee6ac	bl	__ZN5ccSetC1Ei
00000000000ee6b0	sxtw	x10, w19
00000000000ee6b4	ldp	x8, x9, [x20, #0x20]
00000000000ee6b8	str	x20, [sp, #0x20]
00000000000ee6bc	sub	x9, x9, x8
00000000000ee6c0	cmp	x10, x9, asr #3
00000000000ee6c4	b.hs	0xeefc4
00000000000ee6c8	mov	w26, #0x58
00000000000ee6cc	str	x10, [sp, #0x30]
00000000000ee6d0	ldr	x8, [x8, x10, lsl #3]
00000000000ee6d4	ldr	x20, [x8]
00000000000ee6d8	mov	x0, x20
00000000000ee6dc	mov	w1, #0x20
00000000000ee6e0	mov	w2, #0x10
00000000000ee6e4	mov	w3, #0x0
00000000000ee6e8	mov	x4, #0x0
00000000000ee6ec	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000ee6f0	mov	x27, x0
00000000000ee6f4	mov	x0, x20
00000000000ee6f8	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000ee6fc	mov	x21, x0
00000000000ee700	mov	x0, x20
00000000000ee704	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000000ee708	mov	x28, x0
00000000000ee70c	mov	x19, #0x0
00000000000ee710	add	x8, x21, #0x38
00000000000ee714	str	x8, [sp, #0x18]
00000000000ee718	str	x20, [sp, #0x28]
00000000000ee71c	ldr	x8, [x20]
00000000000ee720	ldr	x8, [x8, #0x130]
00000000000ee724	mov	x0, x20
00000000000ee728	blr	x8
00000000000ee72c	cmp	x19, w0, sxtw
00000000000ee730	b.ge	0xee990
00000000000ee734	ldr	x8, [x20]
00000000000ee738	ldr	x8, [x8, #0x190]
00000000000ee73c	mov	x0, x20
00000000000ee740	mov	x1, x19
00000000000ee744	blr	x8
00000000000ee748	mov	x21, x0
00000000000ee74c	ldr	x8, [x0]
00000000000ee750	ldr	x8, [x8, #0x48]
00000000000ee754	blr	x8
00000000000ee758	cbz	w0, 0xee984
00000000000ee75c	sub	x0, x29, #0xb0
00000000000ee760	ldr	x1, [sp, #0x30]
00000000000ee764	mov	w2, #0x1
00000000000ee768	bl	__ZN5ccSet6SetMemEib
00000000000ee76c	mov	x0, x21
00000000000ee770	adrp	x1, 2279 ; 0x9d5000
00000000000ee774	add	x1, x1, #0x808
00000000000ee778	adrp	x2, 2279 ; 0x9d5000
00000000000ee77c	add	x2, x2, #0xcb0
00000000000ee780	mov	x3, #0x0
00000000000ee784	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000ee788	cbz	x0, 0xef0e8
00000000000ee78c	mov	x22, x0
00000000000ee790	ldr	x0, [sp, #0x18]
00000000000ee794	mov	x1, x19
00000000000ee798	bl	__ZNK10ccSetArrayixEi
00000000000ee79c	mov	x24, x0
00000000000ee7a0	mov	w1, #-0x1
00000000000ee7a4	bl	__ZNK5ccSet7NextMemEi
00000000000ee7a8	mov	x23, x0
00000000000ee7ac	cmn	w0, #0x1
00000000000ee7b0	b.eq	0xee800
00000000000ee7b4	mov	w20, #0x0
00000000000ee7b8	mov	x0, x27
00000000000ee7bc	mov	x1, x23
00000000000ee7c0	mov	x2, x19
00000000000ee7c4	bl	__ZNK5ccAdj8FindBondEii
00000000000ee7c8	mov	x1, x0
00000000000ee7cc	ldr	x0, [sp, #0x28]
00000000000ee7d0	ldr	x8, [x0]
00000000000ee7d4	ldr	x8, [x8, #0x1a0]
00000000000ee7d8	blr	x8
00000000000ee7dc	ldr	w21, [x0, #0x1c]
00000000000ee7e0	mov	x0, x24
00000000000ee7e4	mov	x1, x23
00000000000ee7e8	bl	__ZNK5ccSet7NextMemEi
00000000000ee7ec	mov	x23, x0
00000000000ee7f0	add	w20, w21, w20
00000000000ee7f4	cmn	w0, #0x1
00000000000ee7f8	b.ne	0xee7b8
00000000000ee7fc	b	0xee804
00000000000ee800	mov	w20, #0x0
00000000000ee804	add	x22, x22, #0x60
00000000000ee808	mov	x0, x22
00000000000ee80c	mov	w1, #-0x1
00000000000ee810	bl	__ZNK5ccSet7NextMemEi
00000000000ee814	mov	x23, x0
00000000000ee818	cmn	w23, #0x1
00000000000ee81c	b.eq	0xee984
00000000000ee820	ldr	x8, [x28, #0x60]
00000000000ee824	ldrb	w8, [x8, w23, sxtw]
00000000000ee828	cmp	w20, w8, lsr #4
00000000000ee82c	b.le	0xee844
00000000000ee830	mov	x0, x28
00000000000ee834	bl	__ZNK5ccVal21GetIndeterminateAtomsEv
00000000000ee838	mov	x1, x23
00000000000ee83c	bl	__ZNK5ccSet5IsMemEi
00000000000ee840	tbz	w0, #0x0, 0xee970
00000000000ee844	mov	w0, #0x118
00000000000ee848	bl	0x889298 ; symbol stub for: __Znwm
00000000000ee84c	mov	x25, x0
00000000000ee850	ldr	x1, [sp, #0x28]
00000000000ee854	bl	__ZN10ccMoleculeC1ERKS_
00000000000ee858	stur	x25, [x29, #-0xc8]
00000000000ee85c	mov	x0, x24
00000000000ee860	mov	w1, #-0x1
00000000000ee864	bl	__ZNK5ccSet7NextMemEi
00000000000ee868	mov	x21, x0
00000000000ee86c	cmn	w21, #0x1
00000000000ee870	b.eq	0xee8b0
00000000000ee874	mov	x0, x27
00000000000ee878	mov	x1, x21
00000000000ee87c	mov	x2, x19
00000000000ee880	bl	__ZNK5ccAdj8FindBondEii
00000000000ee884	mov	x1, x0
00000000000ee888	mov	x0, x25
00000000000ee88c	mov	x2, x19
00000000000ee890	mov	x3, x23
00000000000ee894	mov	w4, #0x1
00000000000ee898	bl	__Z18ccChangeBondedAtomR10ccMoleculeiiib
00000000000ee89c	mov	x0, x24
00000000000ee8a0	mov	x1, x21
00000000000ee8a4	bl	__ZNK5ccSet7NextMemEi
00000000000ee8a8	mov	x21, x0
00000000000ee8ac	b	0xee86c
00000000000ee8b0	ldr	x8, [x25]
00000000000ee8b4	ldr	x8, [x8, #0x190]
00000000000ee8b8	mov	x0, x25
00000000000ee8bc	mov	x1, x19
00000000000ee8c0	blr	x8
00000000000ee8c4	bl	__ZN6ccAtom6DeleteEv
00000000000ee8c8	ldr	x8, [x25, #0xe0]
00000000000ee8cc	str	xzr, [x8, x19, lsl #3]
00000000000ee8d0	stp	xzr, xzr, [sp, #0xe0]
00000000000ee8d4	str	xzr, [sp, #0xf0]
00000000000ee8d8	stp	xzr, xzr, [sp, #0x38]
00000000000ee8dc	str	xzr, [sp, #0x48]
00000000000ee8e0	add	x1, sp, #0xe0
00000000000ee8e4	add	x2, sp, #0x38
00000000000ee8e8	mov	x0, x25
00000000000ee8ec	bl	__ZN10ccMolecule8CompressEPNSt3__16vectorIiNS0_9allocatorIiEEEES5_
00000000000ee8f0	ldr	x25, [sp, #0x20]
00000000000ee8f4	ldr	x8, [x25]
00000000000ee8f8	ldr	x8, [x8, #0x40]
00000000000ee8fc	mov	x0, x25
00000000000ee900	ldr	x1, [sp, #0x30]
00000000000ee904	blr	x8
00000000000ee908	mov	x21, x0
00000000000ee90c	ldr	x8, [x25]
00000000000ee910	ldr	x8, [x8, #0x48]
00000000000ee914	mov	x0, x25
00000000000ee918	ldr	x1, [sp, #0x30]
00000000000ee91c	blr	x8
00000000000ee920	mov	x5, x0
00000000000ee924	sub	x1, x29, #0xc8
00000000000ee928	add	x2, sp, #0xe0
00000000000ee92c	add	x3, sp, #0x38
00000000000ee930	mov	x0, x25
00000000000ee934	mov	x4, x21
00000000000ee938	bl	__ZNK28ccQueryManifold_MoleculeImpl18AddToManifoldIfNewERNSt3__110unique_ptrI10ccMoleculeNS0_14default_deleteIS2_EEEEPNS0_6vectorIiNS0_9allocatorIiEEEESB_bb
00000000000ee93c	ldr	x0, [sp, #0x38]
00000000000ee940	cbz	x0, 0xee94c
00000000000ee944	str	x0, [sp, #0x40]
00000000000ee948	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ee94c	ldr	x0, [sp, #0xe0]
00000000000ee950	cbz	x0, 0xee95c
00000000000ee954	str	x0, [sp, #0xe8]
00000000000ee958	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ee95c	ldur	x0, [x29, #-0xc8]
00000000000ee960	cbz	x0, 0xee970
00000000000ee964	ldr	x8, [x0]
00000000000ee968	ldr	x8, [x8, #0x8]
00000000000ee96c	blr	x8
00000000000ee970	mov	x0, x22
00000000000ee974	mov	x1, x23
00000000000ee978	bl	__ZNK5ccSet7NextMemEi
00000000000ee97c	mov	x23, x0
00000000000ee980	b	0xee818
00000000000ee984	add	x19, x19, #0x1
00000000000ee988	ldr	x20, [sp, #0x28]
00000000000ee98c	b	0xee71c
00000000000ee990	ldr	x8, [x20, #0x38]
00000000000ee994	cbz	x8, 0xeedb4
00000000000ee998	mov	x0, x20
00000000000ee99c	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000000ee9a0	bl	__ZNK13ccRGroupTable16IsInstantiatableEv
00000000000ee9a4	tbz	w0, #0x0, 0xef06c
00000000000ee9a8	mov	x0, x20
00000000000ee9ac	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000000ee9b0	mov	x27, x0
00000000000ee9b4	bl	__ZNK13ccRGroupTable20TotalNumPermutationsEv
00000000000ee9b8	cmp	w0, #0x0
00000000000ee9bc	b.le	0xef0a0
00000000000ee9c0	mov	x0, x27
00000000000ee9c4	bl	__ZNK13ccRGroupTable20TotalNumPermutationsEv
00000000000ee9c8	cmp	w0, #0x64
00000000000ee9cc	b.gt	0xef0a8
00000000000ee9d0	ldp	x9, x8, [x27]
00000000000ee9d4	sub	x8, x8, x9
00000000000ee9d8	lsr	x8, x8, #4
00000000000ee9dc	mov	w9, #0xcccd
00000000000ee9e0	movk	w9, #0xcccc, lsl #16
00000000000ee9e4	mul	w8, w8, w9
00000000000ee9e8	sxtw	x1, w8
00000000000ee9ec	sub	x0, x29, #0xc8
00000000000ee9f0	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEEC2Em
00000000000ee9f4	add	x8, sp, #0xe0
00000000000ee9f8	mov	x0, x20
00000000000ee9fc	mov	w1, #0xe5
00000000000eea00	mov	w2, #0x0
00000000000eea04	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000000eea08	add	x0, sp, #0xe0
00000000000eea0c	mov	w1, #-0x1
00000000000eea10	bl	__ZNK5ccSet7NextMemEi
00000000000eea14	mov	x19, x0
00000000000eea18	mov	w24, #0x0
00000000000eea1c	cmn	w19, #0x1
00000000000eea20	b.eq	0xeeab0
00000000000eea24	ldr	x8, [x20]
00000000000eea28	ldr	x8, [x8, #0x190]
00000000000eea2c	mov	x0, x20
00000000000eea30	mov	x1, x19
00000000000eea34	blr	x8
00000000000eea38	ldr	x8, [x0, #0x50]
00000000000eea3c	cbz	x8, 0xeea9c
00000000000eea40	ldrsb	w9, [x8, #0x17]
00000000000eea44	tbnz	w9, #0x1f, 0xeea54
00000000000eea48	and	x8, x9, #0xff
00000000000eea4c	cbnz	x8, 0xeea5c
00000000000eea50	b	0xeea9c
; ... (truncated 557 instructions)
```

### `ccQueryManifold_MoleculeImpl::Normalize_PreManifold(ccErr**) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl21Normalize_PreManifoldEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：291 行

```asm
00000000000edd10	stp	x28, x27, [sp, #-0x60]!
00000000000edd14	stp	x26, x25, [sp, #0x10]
00000000000edd18	stp	x24, x23, [sp, #0x20]
00000000000edd1c	stp	x22, x21, [sp, #0x30]
00000000000edd20	stp	x20, x19, [sp, #0x40]
00000000000edd24	stp	x29, x30, [sp, #0x50]
00000000000edd28	add	x29, sp, #0x50
00000000000edd2c	mov	x19, x1
00000000000edd30	mov	x20, x0
00000000000edd34	ldr	x21, [x0, #0x18]
00000000000edd38	ldp	x8, x9, [x21, #0xa8]
00000000000edd3c	cmp	x8, x9
00000000000edd40	b.eq	0xedd54
00000000000edd44	ldr	x8, [x20, #0x8]
00000000000edd48	ldr	w9, [x8]
00000000000edd4c	orr	w9, w9, #0x20
00000000000edd50	str	w9, [x8]
00000000000edd54	ldr	x8, [x21]
00000000000edd58	ldr	x8, [x8, #0x60]
00000000000edd5c	mov	x0, x21
00000000000edd60	mov	w1, #0x2
00000000000edd64	mov	x2, #0x0
00000000000edd68	blr	x8
00000000000edd6c	tbz	w0, #0x0, 0xedda4
00000000000edd70	mov	x0, x21
00000000000edd74	bl	__ZNK10ccMolecule9GetStereoEv
00000000000edd78	ldr	x8, [x20, #0x8]
00000000000edd7c	ldr	w8, [x8]
00000000000edd80	and	w8, w8, #0x3
00000000000edd84	cmp	w8, #0x2
00000000000edd88	b.ne	0xeddc8
00000000000edd8c	mov	x0, x21
00000000000edd90	bl	__ZNK20ccMoleculeOrReaction25ContainsQueryAtomsOrBondsEv
00000000000edd94	cbz	w0, 0xeddc8
00000000000edd98	mov	x0, x19
00000000000edd9c	mov	w1, #0x89b
00000000000edda0	b	0xeddac
00000000000edda4	mov	x0, x19
00000000000edda8	mov	w1, #0x898
00000000000eddac	ldp	x29, x30, [sp, #0x50]
00000000000eddb0	ldp	x20, x19, [sp, #0x40]
00000000000eddb4	ldp	x22, x21, [sp, #0x30]
00000000000eddb8	ldp	x24, x23, [sp, #0x20]
00000000000eddbc	ldp	x26, x25, [sp, #0x10]
00000000000eddc0	ldp	x28, x27, [sp], #0x60
00000000000eddc4	b	__Z6SetFREPP5ccErri
00000000000eddc8	mov	x1, x21
00000000000eddcc	bl	__ZNK28ccQueryManifold_MoleculeImpl14StripTextAtomsER10ccMolecule
00000000000eddd0	ldr	x8, [x20, #0x8]
00000000000eddd4	ldrb	w8, [x8]
00000000000eddd8	tst	w8, #0x11111111
00000000000edddc	b.eq	0xede08
00000000000edde0	mov	w8, #0x1
00000000000edde4	str	w8, [x20, #0x10]
00000000000edde8	mov	w0, #0x1
00000000000eddec	ldp	x29, x30, [sp, #0x50]
00000000000eddf0	ldp	x20, x19, [sp, #0x40]
00000000000eddf4	ldp	x22, x21, [sp, #0x30]
00000000000eddf8	ldp	x24, x23, [sp, #0x20]
00000000000eddfc	ldp	x26, x25, [sp, #0x10]
00000000000ede00	ldp	x28, x27, [sp], #0x60
00000000000ede04	ret
00000000000ede08	ldr	x8, [x21]
00000000000ede0c	ldr	x8, [x8, #0x130]
00000000000ede10	mov	x0, x21
00000000000ede14	blr	x8
00000000000ede18	cmp	w0, #0x1
00000000000ede1c	b.lt	0xee0d8
00000000000ede20	adrp	x28, 2280 ; 0x9d5000
00000000000ede24	add	x28, x28, #0x808
00000000000ede28	adrp	x23, 2280 ; 0x9d5000
00000000000ede2c	add	x23, x23, #0xc38
00000000000ede30	mov	w26, #0x38
00000000000ede34	mov	w24, w0
00000000000ede38	mov	x27, x24
00000000000ede3c	sub	x24, x24, #0x1
00000000000ede40	ldr	x8, [x21]
00000000000ede44	ldr	x8, [x8, #0x190]
00000000000ede48	mov	x0, x21
00000000000ede4c	mov	x1, x24
00000000000ede50	blr	x8
00000000000ede54	cbz	x0, 0xee0d0
00000000000ede58	mov	x1, x28
00000000000ede5c	mov	x2, x23
00000000000ede60	mov	x3, #0x0
00000000000ede64	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000ede68	cbz	x0, 0xee0d0
00000000000ede6c	mov	x25, x0
00000000000ede70	ldr	w8, [x0, #0x130]
00000000000ede74	cmn	w8, #0x1e7
00000000000ede78	b.eq	0xedf8c
00000000000ede7c	ldr	w22, [x25, #0x134]
00000000000ede80	mov	x0, x21
00000000000ede84	mov	w1, #0x20
00000000000ede88	mov	w2, #0x10
00000000000ede8c	mov	w3, #0x0
00000000000ede90	mov	x4, #0x0
00000000000ede94	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000ede98	ldr	x8, [x0, #0x38]
00000000000ede9c	mul	x9, x24, x26
00000000000edea0	ldr	w8, [x8, x9]
00000000000edea4	cmp	w22, w8
00000000000edea8	b.ge	0xedf8c
00000000000edeac	mov	x0, x21
00000000000edeb0	mov	w1, #0x20
00000000000edeb4	mov	w2, #0x10
00000000000edeb8	mov	w3, #0x0
00000000000edebc	mov	x4, #0x0
00000000000edec0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000edec4	ldr	x8, [x0, #0x38]
00000000000edec8	mul	x9, x24, x26
00000000000edecc	ldr	w8, [x8, x9]
00000000000eded0	mov	x23, x28
00000000000eded4	cmp	w8, #0x1
00000000000eded8	b.lt	0xedf70
00000000000ededc	mov	x22, #0x0
00000000000edee0	mov	w28, #0x0
00000000000edee4	mov	x0, x21
00000000000edee8	mov	w1, #0x20
00000000000edeec	mov	w2, #0x10
00000000000edef0	mov	w3, #0x0
00000000000edef4	mov	x4, #0x0
00000000000edef8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000edefc	ldr	x8, [x0, #0x38]
00000000000edf00	madd	x8, x24, x26, x8
00000000000edf04	ldr	x8, [x8, #0x28]
00000000000edf08	ldr	w1, [x8, x22, lsl #2]
00000000000edf0c	ldr	x8, [x21]
00000000000edf10	ldr	x8, [x8, #0x190]
00000000000edf14	mov	x0, x21
00000000000edf18	blr	x8
00000000000edf1c	ldr	w8, [x0, #0x14]
00000000000edf20	cmp	w8, #0x1
00000000000edf24	b.eq	0xedf3c
00000000000edf28	ldr	x8, [x0]
00000000000edf2c	ldr	x8, [x8, #0x60]
00000000000edf30	blr	x8
00000000000edf34	eor	w8, w0, #0x1
00000000000edf38	add	w28, w28, w8
00000000000edf3c	add	x22, x22, #0x1
00000000000edf40	mov	x0, x21
00000000000edf44	mov	w1, #0x20
00000000000edf48	mov	w2, #0x10
00000000000edf4c	mov	w3, #0x0
00000000000edf50	mov	x4, #0x0
00000000000edf54	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000edf58	ldr	x8, [x0, #0x38]
00000000000edf5c	mul	x9, x24, x26
00000000000edf60	ldrsw	x8, [x8, x9]
00000000000edf64	cmp	x22, x8
00000000000edf68	b.lt	0xedee4
00000000000edf6c	b	0xedf74
00000000000edf70	mov	w28, #0x0
00000000000edf74	ldr	w8, [x25, #0x134]
00000000000edf78	cmp	w8, w28
00000000000edf7c	mov	x28, x23
00000000000edf80	adrp	x23, 2280 ; 0x9d5000
00000000000edf84	add	x23, x23, #0xc38
00000000000edf88	b.lt	0xee184
00000000000edf8c	ldr	x8, [x20, #0x8]
00000000000edf90	ldrb	w8, [x8]
00000000000edf94	tbnz	w8, #0x2, 0xee088
00000000000edf98	ldr	w8, [x25, #0x128]
00000000000edf9c	cmn	w8, #0x1e7
00000000000edfa0	b.eq	0xedfc4
00000000000edfa4	ldr	w22, [x25, #0x12c]
00000000000edfa8	mov	x0, x21
00000000000edfac	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000000edfb0	ldr	x8, [x0, #0x60]
00000000000edfb4	ldrb	w8, [x8, x24]
00000000000edfb8	and	w8, w8, #0xf
00000000000edfbc	cmp	w22, w8
00000000000edfc0	b.lt	0xee190
00000000000edfc4	ldr	w8, [x25, #0x138]
00000000000edfc8	cmp	w8, #0x1
00000000000edfcc	b.ne	0xee088
00000000000edfd0	mov	x0, x21
00000000000edfd4	mov	w1, #0x20
00000000000edfd8	mov	w2, #0x10
00000000000edfdc	mov	w3, #0x0
00000000000edfe0	mov	x4, #0x0
00000000000edfe4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000edfe8	ldr	x8, [x0, #0x38]
00000000000edfec	mul	x9, x24, x26
00000000000edff0	ldr	w8, [x8, x9]
00000000000edff4	cmp	w8, #0x1
00000000000edff8	b.lt	0xee088
00000000000edffc	mov	x22, #0x0
00000000000ee000	mov	x0, x21
00000000000ee004	mov	w1, #0x20
00000000000ee008	mov	w2, #0x10
00000000000ee00c	mov	w3, #0x0
00000000000ee010	mov	x4, #0x0
00000000000ee014	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000ee018	ldr	x8, [x0, #0x38]
00000000000ee01c	madd	x8, x24, x26, x8
00000000000ee020	ldr	x8, [x8, #0x30]
00000000000ee024	ldr	w1, [x8, x22, lsl #2]
00000000000ee028	ldr	x8, [x21]
00000000000ee02c	ldr	x8, [x8, #0x1a0]
00000000000ee030	mov	x0, x21
00000000000ee034	blr	x8
00000000000ee038	ldr	w8, [x0, #0x1c]
00000000000ee03c	cmp	w8, #0x6
00000000000ee040	mov	w9, #0x1
00000000000ee044	lsl	w8, w9, w8
00000000000ee048	mov	w9, #0x5c
00000000000ee04c	and	w8, w8, w9
00000000000ee050	ccmp	w8, #0x0, #0x4, ls
00000000000ee054	b.ne	0xee16c
00000000000ee058	add	x22, x22, #0x1
00000000000ee05c	mov	x0, x21
00000000000ee060	mov	w1, #0x20
00000000000ee064	mov	w2, #0x10
00000000000ee068	mov	w3, #0x0
00000000000ee06c	mov	x4, #0x0
00000000000ee070	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000ee074	ldr	x8, [x0, #0x38]
00000000000ee078	mul	x9, x24, x26
00000000000ee07c	ldrsw	x8, [x8, x9]
00000000000ee080	cmp	x22, x8
00000000000ee084	b.lt	0xee000
00000000000ee088	ldr	w8, [x25, #0x64]
00000000000ee08c	cmn	w8, #0x1e7
00000000000ee090	b.eq	0xee0d0
00000000000ee094	ldr	w22, [x25, #0x68]
00000000000ee098	mov	x0, x21
00000000000ee09c	mov	w1, #0x0
00000000000ee0a0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000000ee0a4	add	x25, x0, #0x4c0
00000000000ee0a8	mov	x0, x21
00000000000ee0ac	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000ee0b0	add	x0, x0, #0x70
00000000000ee0b4	mov	x1, x24
00000000000ee0b8	bl	__ZNK10ccSetArrayixEi
00000000000ee0bc	mov	x1, x0
00000000000ee0c0	mov	x0, x25
00000000000ee0c4	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000000ee0c8	cmp	w22, w0
00000000000ee0cc	b.lt	0xee178
00000000000ee0d0	cmp	x27, #0x1
00000000000ee0d4	b.gt	0xede38
00000000000ee0d8	ldr	x8, [x21]
00000000000ee0dc	ldr	x8, [x8, #0x138]
00000000000ee0e0	mov	x0, x21
00000000000ee0e4	blr	x8
00000000000ee0e8	cmp	w0, #0x1
00000000000ee0ec	b.lt	0xedde0
00000000000ee0f0	add	w25, w0, #0x1
00000000000ee0f4	adrp	x22, 2279 ; 0x9d5000
; ... (truncated 41 instructions)
```

### `ccQueryManifold_MoleculeImpl::AddToManifoldIfNew(std::__1::unique_ptr<ccMolecule, std::__1::default_delete<ccMolecule>>&, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, bool, bool) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl18AddToManifoldIfNewERNSt3__110unique_ptrI10ccMoleculeNS0_14default_deleteIS2_EEEEPNS0_6vectorIiNS0_9allocatorIiEEEESB_bb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：190 行

```asm
00000000000ef308	sub	sp, sp, #0xa0
00000000000ef30c	stp	x28, x27, [sp, #0x40]
00000000000ef310	stp	x26, x25, [sp, #0x50]
00000000000ef314	stp	x24, x23, [sp, #0x60]
00000000000ef318	stp	x22, x21, [sp, #0x70]
00000000000ef31c	stp	x20, x19, [sp, #0x80]
00000000000ef320	stp	x29, x30, [sp, #0x90]
00000000000ef324	add	x29, sp, #0x90
00000000000ef328	mov	x21, x5
00000000000ef32c	mov	x22, x4
00000000000ef330	str	x3, [sp]
00000000000ef334	mov	x25, x2
00000000000ef338	mov	x26, x1
00000000000ef33c	mov	x19, x0
00000000000ef340	ldr	x1, [x1]
00000000000ef344	add	x0, sp, #0x20
00000000000ef348	mov	w2, #0x0
00000000000ef34c	mov	x3, #0x0
00000000000ef350	mov	x4, #0x0
00000000000ef354	mov	w5, #0x0
00000000000ef358	mov	x6, #0x0
00000000000ef35c	mov	w7, #0x1
00000000000ef360	bl	__ZN15ccCanonicalCodeC1ERK10ccMoleculejPK5ccSetS5_tPK10ccSetArrayb
00000000000ef364	add	x0, sp, #0x20
00000000000ef368	bl	__ZNK10ccSerCtOut20BinaryRepresentationEv
00000000000ef36c	stp	xzr, xzr, [sp, #0x10]
00000000000ef370	str	xzr, [sp, #0x8]
00000000000ef374	ldp	x1, x2, [x0]
00000000000ef378	sub	x3, x2, x1
00000000000ef37c	add	x0, sp, #0x8
00000000000ef380	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE16__init_with_sizeB8ue170006IPhS5_EEvT_T0_m
00000000000ef384	mov	x20, x19
00000000000ef388	ldp	x28, x24, [x20, #0x20]!
00000000000ef38c	cmp	x28, x24
00000000000ef390	b.eq	0xef3e4
00000000000ef394	ldp	x23, x8, [sp, #0x8]
00000000000ef398	sub	x27, x8, x23
00000000000ef39c	ldr	x8, [x28]
00000000000ef3a0	ldrb	w9, [x8, #0x9]
00000000000ef3a4	cmp	w9, w22
00000000000ef3a8	b.ne	0xef3d8
00000000000ef3ac	ldrb	w9, [x8, #0xa]
00000000000ef3b0	cmp	w9, w21
00000000000ef3b4	b.ne	0xef3d8
00000000000ef3b8	ldp	x0, x9, [x8, #0x10]
00000000000ef3bc	sub	x8, x9, x0
00000000000ef3c0	cmp	x8, x27
00000000000ef3c4	b.ne	0xef3d8
00000000000ef3c8	mov	x1, x23
00000000000ef3cc	mov	x2, x27
00000000000ef3d0	bl	0x88967c ; symbol stub for: _memcmp
00000000000ef3d4	cbz	w0, 0xef58c
00000000000ef3d8	add	x28, x28, #0x8
00000000000ef3dc	cmp	x28, x24
00000000000ef3e0	b.ne	0xef39c
00000000000ef3e4	mov	w0, #0x38
00000000000ef3e8	bl	0x889298 ; symbol stub for: __Znwm
00000000000ef3ec	mov	x23, x0
00000000000ef3f0	str	xzr, [x0]
00000000000ef3f4	mov	w8, #0x101
00000000000ef3f8	strh	w8, [x0, #0x8]
00000000000ef3fc	mov	w24, #0x1
00000000000ef400	strb	w24, [x0, #0xa]
00000000000ef404	movi.2d	v0, #0000000000000000
00000000000ef408	str	q0, [x0, #0x20]
00000000000ef40c	str	xzr, [x0, #0x30]
00000000000ef410	str	q0, [x0, #0x10]!
00000000000ef414	ldp	x1, x2, [sp, #0x8]
00000000000ef418	sub	x3, x2, x1
00000000000ef41c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
00000000000ef420	ldr	x27, [sp]
00000000000ef424	ldr	x8, [x26]
00000000000ef428	str	xzr, [x26]
00000000000ef42c	str	x8, [x23]
00000000000ef430	strb	w24, [x23, #0x8]
00000000000ef434	cbz	x25, 0xef460
00000000000ef438	mov	w0, #0x18
00000000000ef43c	bl	0x889298 ; symbol stub for: __Znwm
00000000000ef440	mov	x26, x0
00000000000ef444	stp	xzr, xzr, [x0]
00000000000ef448	str	xzr, [x0, #0x10]
00000000000ef44c	ldp	x1, x2, [x25]
00000000000ef450	sub	x8, x2, x1
00000000000ef454	asr	x3, x8, #2
00000000000ef458	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000ef45c	b	0xef464
00000000000ef460	mov	x26, #0x0
00000000000ef464	str	x26, [x23, #0x28]
00000000000ef468	cbz	x27, 0xef494
00000000000ef46c	mov	w0, #0x18
00000000000ef470	bl	0x889298 ; symbol stub for: __Znwm
00000000000ef474	mov	x25, x0
00000000000ef478	stp	xzr, xzr, [x0]
00000000000ef47c	str	xzr, [x0, #0x10]
00000000000ef480	ldp	x1, x2, [x27]
00000000000ef484	sub	x8, x2, x1
00000000000ef488	asr	x3, x8, #2
00000000000ef48c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000ef490	b	0xef498
00000000000ef494	mov	x25, #0x0
00000000000ef498	str	x25, [x23, #0x30]
00000000000ef49c	strb	w22, [x23, #0x9]
00000000000ef4a0	strb	w21, [x23, #0xa]
00000000000ef4a4	mov	x0, x19
00000000000ef4a8	ldr	x8, [x0, #0x30]!
00000000000ef4ac	ldur	x10, [x0, #-0x8]
00000000000ef4b0	cmp	x10, x8
00000000000ef4b4	b.hs	0xef4c4
00000000000ef4b8	str	x23, [x10], #0x8
00000000000ef4bc	str	x10, [x19, #0x28]
00000000000ef4c0	b	0xef54c
00000000000ef4c4	ldr	x9, [x20]
00000000000ef4c8	sub	x10, x10, x9
00000000000ef4cc	asr	x21, x10, #3
00000000000ef4d0	add	x10, x21, #0x1
00000000000ef4d4	lsr	x11, x10, #61
00000000000ef4d8	cbnz	x11, 0xef594
00000000000ef4dc	mov	x11, #0x7ffffffffffffff8
00000000000ef4e0	sub	x8, x8, x9
00000000000ef4e4	asr	x9, x8, #2
00000000000ef4e8	cmp	x9, x10
00000000000ef4ec	csel	x9, x9, x10, hi
00000000000ef4f0	cmp	x8, x11
00000000000ef4f4	mov	x8, #0x1fffffffffffffff
00000000000ef4f8	csel	x1, x9, x8, lo
00000000000ef4fc	cbz	x1, 0xef508
00000000000ef500	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN28ccQueryManifold_MoleculeImpl16ccManifoldMemberEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000000ef504	b	0xef50c
00000000000ef508	mov	x0, #0x0
00000000000ef50c	add	x9, x0, x21, lsl #3
00000000000ef510	add	x8, x0, x1, lsl #3
00000000000ef514	mov	x10, x9
00000000000ef518	str	x23, [x10], #0x8
00000000000ef51c	ldp	x11, x0, [x19, #0x20]
00000000000ef520	cmp	x0, x11
00000000000ef524	b.eq	0xef53c
00000000000ef528	ldr	x12, [x0, #-0x8]!
00000000000ef52c	str	x12, [x9, #-0x8]!
00000000000ef530	cmp	x0, x11
00000000000ef534	b.ne	0xef528
00000000000ef538	ldr	x0, [x20]
00000000000ef53c	stp	x9, x10, [x19, #0x20]
00000000000ef540	str	x8, [x19, #0x30]
00000000000ef544	cbz	x0, 0xef54c
00000000000ef548	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ef54c	mov	w19, #0x1
00000000000ef550	ldr	x0, [sp, #0x8]
00000000000ef554	cbz	x0, 0xef560
00000000000ef558	str	x0, [sp, #0x10]
00000000000ef55c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ef560	add	x0, sp, #0x20
00000000000ef564	bl	__ZN10ccSerCtOutD2Ev
00000000000ef568	mov	x0, x19
00000000000ef56c	ldp	x29, x30, [sp, #0x90]
00000000000ef570	ldp	x20, x19, [sp, #0x80]
00000000000ef574	ldp	x22, x21, [sp, #0x70]
00000000000ef578	ldp	x24, x23, [sp, #0x60]
00000000000ef57c	ldp	x26, x25, [sp, #0x50]
00000000000ef580	ldp	x28, x27, [sp, #0x40]
00000000000ef584	add	sp, sp, #0xa0
00000000000ef588	ret
00000000000ef58c	mov	w19, #0x0
00000000000ef590	b	0xef550
00000000000ef594	mov	x0, x20
00000000000ef598	bl	__ZNKSt3__16vectorIPN28ccQueryManifold_MoleculeImpl16ccManifoldMemberENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
00000000000ef59c	brk	#0x1
00000000000ef5a0	mov	x19, x0
00000000000ef5a4	mov	x0, x25
00000000000ef5a8	b	0xef5b4
00000000000ef5ac	mov	x19, x0
00000000000ef5b0	mov	x0, x26
00000000000ef5b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ef5b8	b	0xef5d4
00000000000ef5bc	b	0xef5c0
00000000000ef5c0	mov	x19, x0
00000000000ef5c4	b	0xef5e0
00000000000ef5c8	mov	x19, x0
00000000000ef5cc	b	0xef5f0
00000000000ef5d0	mov	x19, x0
00000000000ef5d4	mov	x0, x23
00000000000ef5d8	bl	__ZN28ccQueryManifold_MoleculeImpl16ccManifoldMemberD2Ev
00000000000ef5dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ef5e0	ldr	x0, [sp, #0x8]
00000000000ef5e4	cbz	x0, 0xef5f0
00000000000ef5e8	str	x0, [sp, #0x10]
00000000000ef5ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ef5f0	add	x0, sp, #0x20
00000000000ef5f4	bl	__ZN10ccSerCtOutD2Ev
00000000000ef5f8	mov	x0, x19
00000000000ef5fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::NormalizeForSearch(ccQueryManifold_MoleculeImpl::ccManifoldMember&, unsigned short, ccSet const&, ccErr**) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl18NormalizeForSearchERNS_16ccManifoldMemberEtRK5ccSetPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：180 行

```asm
00000000000ef630	stp	x24, x23, [sp, #-0x40]!
00000000000ef634	stp	x22, x21, [sp, #0x10]
00000000000ef638	stp	x20, x19, [sp, #0x20]
00000000000ef63c	stp	x29, x30, [sp, #0x30]
00000000000ef640	add	x29, sp, #0x30
00000000000ef644	sub	sp, sp, #0x200
00000000000ef648	mov	x19, x1
00000000000ef64c	ldr	x1, [x1]
00000000000ef650	ldrh	w9, [x1, #0x30]
00000000000ef654	mov	w10, #0x2008
00000000000ef658	tst	w9, w10
00000000000ef65c	b.eq	0xef668
00000000000ef660	mov	w20, #0x1
00000000000ef664	b	0xef890
00000000000ef668	mov	x20, x4
00000000000ef66c	mov	x8, x2
00000000000ef670	mov	x21, x0
00000000000ef674	add	x0, sp, #0x20
00000000000ef678	mov	x2, x3
00000000000ef67c	mov	x3, x8
00000000000ef680	bl	__ZN19ccNormalizationInfoC1ER10ccMoleculeRK5ccSett
00000000000ef684	add	x8, sp, #0x8
00000000000ef688	bl	__Z43GetRulesThatReallyShouldBeDisabledByDefaultv
00000000000ef68c	ldr	x8, [x21, #0x8]
00000000000ef690	ldrb	w8, [x8]
00000000000ef694	tst	w8, #0x11111111
00000000000ef698	b.eq	0xef748
00000000000ef69c	ldp	x9, x8, [sp, #0x10]
00000000000ef6a0	cmp	x9, x8
00000000000ef6a4	b.hs	0xef6b8
00000000000ef6a8	mov	w8, #0x6
00000000000ef6ac	str	w8, [x9], #0x4
00000000000ef6b0	str	x9, [sp, #0x10]
00000000000ef6b4	b	0xef748
00000000000ef6b8	ldr	x0, [sp, #0x8]
00000000000ef6bc	sub	x10, x9, x0
00000000000ef6c0	asr	x21, x10, #2
00000000000ef6c4	add	x10, x21, #0x1
00000000000ef6c8	lsr	x11, x10, #62
00000000000ef6cc	cbnz	x11, 0xef8ac
00000000000ef6d0	mov	x11, #0x7ffffffffffffffc
00000000000ef6d4	sub	x8, x8, x0
00000000000ef6d8	asr	x12, x8, #1
00000000000ef6dc	cmp	x12, x10
00000000000ef6e0	csel	x10, x12, x10, hi
00000000000ef6e4	cmp	x8, x11
00000000000ef6e8	mov	x8, #0x3fffffffffffffff
00000000000ef6ec	csel	x1, x10, x8, lo
00000000000ef6f0	cbz	x1, 0xef70c
00000000000ef6f4	add	x8, sp, #0x8
00000000000ef6f8	add	x0, x8, #0x10
00000000000ef6fc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI19ccNormalizationRuleEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000000ef700	mov	x8, x0
00000000000ef704	ldp	x0, x9, [sp, #0x8]
00000000000ef708	b	0xef710
00000000000ef70c	mov	x8, #0x0
00000000000ef710	add	x10, x8, x21, lsl #2
00000000000ef714	add	x8, x8, x1, lsl #2
00000000000ef718	mov	w12, #0x6
00000000000ef71c	mov	x11, x10
00000000000ef720	str	w12, [x11], #0x4
00000000000ef724	cmp	x9, x0
00000000000ef728	b.eq	0xef738
00000000000ef72c	ldr	w12, [x9, #-0x4]!
00000000000ef730	str	w12, [x10, #-0x4]!
00000000000ef734	b	0xef724
00000000000ef738	stp	x10, x11, [sp, #0x8]
00000000000ef73c	str	x8, [sp, #0x18]
00000000000ef740	cbz	x0, 0xef748
00000000000ef744	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ef748	ldp	x21, x22, [sp, #0x8]
00000000000ef74c	cmp	x21, x22
00000000000ef750	b.eq	0xef768
00000000000ef754	ldr	w1, [x21]
00000000000ef758	add	x0, sp, #0x20
00000000000ef75c	bl	__ZN19ccNormalizationInfo11DisableRuleE19ccNormalizationRule
00000000000ef760	add	x21, x21, #0x4
00000000000ef764	b	0xef74c
00000000000ef768	add	x0, sp, #0x20
00000000000ef76c	mov	x1, x20
00000000000ef770	bl	__Z11ccNormalizeR19ccNormalizationInfoPP5ccErr
00000000000ef774	mov	x20, x0
00000000000ef778	ldp	x21, x22, [sp, #0x28]
00000000000ef77c	cmp	x21, x22
00000000000ef780	b.eq	0xef7f8
00000000000ef784	ldr	x9, [x19, #0x28]
00000000000ef788	cbz	x9, 0xef7cc
00000000000ef78c	ldp	x8, x9, [x9]
00000000000ef790	cmp	x8, x9
00000000000ef794	b.eq	0xef7f8
00000000000ef798	sub	x10, x22, x21
00000000000ef79c	asr	x10, x10, #2
00000000000ef7a0	sub	x10, x10, #0x1
00000000000ef7a4	ldrsw	x11, [x8]
00000000000ef7a8	tbnz	w11, #0x1f, 0xef7bc
00000000000ef7ac	cmp	x10, x11
00000000000ef7b0	b.lo	0xef7bc
00000000000ef7b4	ldr	w11, [x21, x11, lsl #2]
00000000000ef7b8	str	w11, [x8]
00000000000ef7bc	add	x8, x8, #0x4
00000000000ef7c0	cmp	x8, x9
00000000000ef7c4	b.ne	0xef7a4
00000000000ef7c8	b	0xef7f8
00000000000ef7cc	mov	w0, #0x18
00000000000ef7d0	bl	0x889298 ; symbol stub for: __Znwm
00000000000ef7d4	mov	x23, x0
00000000000ef7d8	stp	xzr, xzr, [x0]
00000000000ef7dc	str	xzr, [x0, #0x10]
00000000000ef7e0	sub	x8, x22, x21
00000000000ef7e4	asr	x3, x8, #2
00000000000ef7e8	mov	x1, x21
00000000000ef7ec	mov	x2, x22
00000000000ef7f0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000ef7f4	str	x23, [x19, #0x28]
00000000000ef7f8	ldp	x21, x22, [sp, #0x40]
00000000000ef7fc	cmp	x21, x22
00000000000ef800	b.eq	0xef878
00000000000ef804	ldr	x9, [x19, #0x30]
00000000000ef808	cbz	x9, 0xef84c
00000000000ef80c	ldp	x8, x9, [x9]
00000000000ef810	cmp	x8, x9
00000000000ef814	b.eq	0xef878
00000000000ef818	sub	x10, x22, x21
00000000000ef81c	asr	x10, x10, #2
00000000000ef820	sub	x10, x10, #0x1
00000000000ef824	ldrsw	x11, [x8]
00000000000ef828	tbnz	w11, #0x1f, 0xef83c
00000000000ef82c	cmp	x10, x11
00000000000ef830	b.lo	0xef83c
00000000000ef834	ldr	w11, [x21, x11, lsl #2]
00000000000ef838	str	w11, [x8]
00000000000ef83c	add	x8, x8, #0x4
00000000000ef840	cmp	x8, x9
00000000000ef844	b.ne	0xef824
00000000000ef848	b	0xef878
00000000000ef84c	mov	w0, #0x18
00000000000ef850	bl	0x889298 ; symbol stub for: __Znwm
00000000000ef854	mov	x23, x0
00000000000ef858	stp	xzr, xzr, [x0]
00000000000ef85c	str	xzr, [x0, #0x10]
00000000000ef860	sub	x8, x22, x21
00000000000ef864	asr	x3, x8, #2
00000000000ef868	mov	x1, x21
00000000000ef86c	mov	x2, x22
00000000000ef870	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000ef874	str	x23, [x19, #0x30]
00000000000ef878	ldr	x0, [sp, #0x8]
00000000000ef87c	cbz	x0, 0xef888
00000000000ef880	str	x0, [sp, #0x10]
00000000000ef884	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ef888	add	x0, sp, #0x20
00000000000ef88c	bl	__ZN19ccNormalizationInfoD1Ev
00000000000ef890	mov	x0, x20
00000000000ef894	add	sp, sp, #0x200
00000000000ef898	ldp	x29, x30, [sp, #0x30]
00000000000ef89c	ldp	x20, x19, [sp, #0x20]
00000000000ef8a0	ldp	x22, x21, [sp, #0x10]
00000000000ef8a4	ldp	x24, x23, [sp], #0x40
00000000000ef8a8	ret
00000000000ef8ac	add	x0, sp, #0x8
00000000000ef8b0	bl	__ZNKSt3__16vectorI19ccNormalizationRuleNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
00000000000ef8b4	brk	#0x1
00000000000ef8b8	b	0xef8bc
00000000000ef8bc	mov	x19, x0
00000000000ef8c0	mov	x0, x23
00000000000ef8c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ef8c8	b	0xef8e0
00000000000ef8cc	b	0xef8dc
00000000000ef8d0	mov	x19, x0
00000000000ef8d4	b	0xef8f0
00000000000ef8d8	b	0xef8dc
00000000000ef8dc	mov	x19, x0
00000000000ef8e0	ldr	x0, [sp, #0x8]
00000000000ef8e4	cbz	x0, 0xef8f0
00000000000ef8e8	str	x0, [sp, #0x10]
00000000000ef8ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ef8f0	add	x0, sp, #0x20
00000000000ef8f4	bl	__ZN19ccNormalizationInfoD1Ev
00000000000ef8f8	mov	x0, x19
00000000000ef8fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::ApplySearchParametersToQuery(ccMolecule&, ccSearchOptions const&, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*)`

- **符号原名**：`__ZN28ccQueryManifold_MoleculeImpl28ApplySearchParametersToQueryER10ccMoleculeRK15ccSearchOptionsPNSt3__16vectorIiNS5_9allocatorIiEEEESA_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：169 行

```asm
00000000000ef900	stp	x26, x25, [sp, #-0x50]!
00000000000ef904	stp	x24, x23, [sp, #0x10]
00000000000ef908	stp	x22, x21, [sp, #0x20]
00000000000ef90c	stp	x20, x19, [sp, #0x30]
00000000000ef910	stp	x29, x30, [sp, #0x40]
00000000000ef914	add	x29, sp, #0x40
00000000000ef918	sub	sp, sp, #0x240
00000000000ef91c	mov	x20, x1
00000000000ef920	mov	x19, x0
00000000000ef924	cbz	x2, 0xef9a8
00000000000ef928	mov	x21, x3
00000000000ef92c	mov	x22, x2
00000000000ef930	ldr	x8, [x19]
00000000000ef934	ldr	x8, [x8, #0x130]
00000000000ef938	mov	x0, x19
00000000000ef93c	blr	x8
00000000000ef940	sxtw	x1, w0
00000000000ef944	mov	x0, x22
00000000000ef948	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000000ef94c	ldp	x8, x9, [x22]
00000000000ef950	cmp	x8, x9
00000000000ef954	b.eq	0xef96c
00000000000ef958	mov	w10, #0x0
00000000000ef95c	str	w10, [x8], #0x4
00000000000ef960	add	w10, w10, #0x1
00000000000ef964	cmp	x8, x9
00000000000ef968	b.ne	0xef95c
00000000000ef96c	ldr	x8, [x19]
00000000000ef970	ldr	x8, [x8, #0x138]
00000000000ef974	mov	x0, x19
00000000000ef978	blr	x8
00000000000ef97c	sxtw	x1, w0
00000000000ef980	mov	x0, x21
00000000000ef984	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000000ef988	ldp	x8, x9, [x21]
00000000000ef98c	cmp	x8, x9
00000000000ef990	b.eq	0xef9a8
00000000000ef994	mov	w10, #0x0
00000000000ef998	str	w10, [x8], #0x4
00000000000ef99c	add	w10, w10, #0x1
00000000000ef9a0	cmp	x8, x9
00000000000ef9a4	b.ne	0xef998
00000000000ef9a8	ldr	w24, [x20]
00000000000ef9ac	and	w8, w24, #0x10001
00000000000ef9b0	cmp	w8, #0x10, lsl #12
00000000000ef9b4	b.ne	0xefa24
00000000000ef9b8	add	x0, sp, #0x128
00000000000ef9bc	bl	__ZN10ccMoleculeC1Ev
00000000000ef9c0	add	x0, sp, #0x10
00000000000ef9c4	bl	__ZN10ccMoleculeC1Ev
00000000000ef9c8	mov	x0, sp
00000000000ef9cc	mov	x1, #0x0
00000000000ef9d0	bl	__ZN14ccSaltSplitterC1EPK29ccIdentifyIncidentalFragments
00000000000ef9d4	mov	x0, sp
00000000000ef9d8	add	x2, sp, #0x128
00000000000ef9dc	add	x3, sp, #0x10
00000000000ef9e0	mov	x1, x19
00000000000ef9e4	mov	w4, #0x3
00000000000ef9e8	mov	x5, #0x0
00000000000ef9ec	bl	__ZN14ccSaltSplitter9SplitSaltERK10ccMoleculeRS0_S3_jPN29ccIdentifyIncidentalFragments22FragmentClassificationE
00000000000ef9f0	cbz	w0, 0xefa08
00000000000ef9f4	ldr	x8, [x19]
00000000000ef9f8	ldr	x8, [x8, #0x148]
00000000000ef9fc	add	x1, sp, #0x128
00000000000efa00	mov	x0, x19
00000000000efa04	blr	x8
00000000000efa08	mov	x0, sp
00000000000efa0c	bl	__ZN14ccSaltSplitterD1Ev
00000000000efa10	add	x0, sp, #0x10
00000000000efa14	bl	__ZN10ccMoleculeD1Ev
00000000000efa18	add	x0, sp, #0x128
00000000000efa1c	bl	__ZN10ccMoleculeD1Ev
00000000000efa20	ldr	w24, [x20]
00000000000efa24	mov	w8, #0x801
00000000000efa28	and	w8, w24, w8
00000000000efa2c	mov	w9, #0x11
00000000000efa30	tst	w24, w9
00000000000efa34	mov	w9, #0x800
00000000000efa38	ccmp	w8, w9, #0x4, eq
00000000000efa3c	cset	w21, ne
00000000000efa40	ldr	x8, [x19]
00000000000efa44	ldr	x8, [x8, #0x130]
00000000000efa48	mov	x0, x19
00000000000efa4c	blr	x8
00000000000efa50	cmp	w0, #0x1
00000000000efa54	b.lt	0xefb54
00000000000efa58	mov	w20, #0x0
00000000000efa5c	mov	w25, #0x0
00000000000efa60	mov	w8, #0x811
00000000000efa64	and	w22, w24, w8
00000000000efa68	mov	w8, #0x211
00000000000efa6c	and	w23, w24, w8
00000000000efa70	mov	w8, #0x111
00000000000efa74	and	w24, w24, w8
00000000000efa78	ldr	x8, [x19]
00000000000efa7c	ldr	x8, [x8, #0x190]
00000000000efa80	mov	x0, x19
00000000000efa84	mov	x1, x20
00000000000efa88	blr	x8
00000000000efa8c	ldr	w8, [x0, #0x38]
00000000000efa90	tst	w8, #0xffff
00000000000efa94	b.ne	0xefae8
00000000000efa98	cmp	w8, #0x10, lsl #12
00000000000efa9c	cset	w9, lo
00000000000efaa0	and	w9, w21, w9
00000000000efaa4	cmp	w9, #0x1
00000000000efaa8	b.ne	0xefacc
00000000000efaac	ldr	w9, [x0, #0x14]
00000000000efab0	cmp	w9, #0xdc
00000000000efab4	b.eq	0xefacc
00000000000efab8	cmp	w9, #0xe5
00000000000efabc	b.eq	0xefacc
00000000000efac0	mov	w8, #0x20000
00000000000efac4	str	w8, [x0, #0x38]
00000000000efac8	mov	w25, #0x1
00000000000efacc	cmp	w22, #0x800
00000000000efad0	b.ne	0xefae8
00000000000efad4	and	w8, w8, #0xffff0000
00000000000efad8	cmp	w8, #0x10, lsl #12
00000000000efadc	b.ne	0xefae8
00000000000efae0	str	wzr, [x0, #0x38]
00000000000efae4	mov	w25, #0x1
00000000000efae8	ldr	w8, [x0, #0x30]
00000000000efaec	cmp	w8, #0xfff
00000000000efaf0	b.ne	0xefb24
00000000000efaf4	cmp	w23, #0x200
00000000000efaf8	b.ne	0xefb08
00000000000efafc	ldr	w8, [x0, #0x14]
00000000000efb00	cmp	w8, #0x6
00000000000efb04	b.eq	0xefb1c
00000000000efb08	cmp	w24, #0x100
00000000000efb0c	b.ne	0xefb24
00000000000efb10	ldr	w8, [x0, #0x14]
00000000000efb14	cmp	w8, #0x6
00000000000efb18	b.eq	0xefb24
00000000000efb1c	str	wzr, [x0, #0x30]
00000000000efb20	mov	w25, #0x1
00000000000efb24	add	w20, w20, #0x1
00000000000efb28	ldr	x8, [x19]
00000000000efb2c	ldr	x8, [x8, #0x130]
00000000000efb30	mov	x0, x19
00000000000efb34	blr	x8
00000000000efb38	cmp	w20, w0
00000000000efb3c	b.lt	0xefa78
00000000000efb40	tbz	w25, #0x0, 0xefb54
00000000000efb44	ldr	x8, [x19]
00000000000efb48	ldr	x8, [x8, #0x28]
00000000000efb4c	mov	x0, x19
00000000000efb50	blr	x8
00000000000efb54	add	sp, sp, #0x240
00000000000efb58	ldp	x29, x30, [sp, #0x40]
00000000000efb5c	ldp	x20, x19, [sp, #0x30]
00000000000efb60	ldp	x22, x21, [sp, #0x20]
00000000000efb64	ldp	x24, x23, [sp, #0x10]
00000000000efb68	ldp	x26, x25, [sp], #0x50
00000000000efb6c	ret
00000000000efb70	mov	x19, x0
00000000000efb74	b	0xefb8c
00000000000efb78	mov	x19, x0
00000000000efb7c	b	0xefb94
00000000000efb80	mov	x19, x0
00000000000efb84	mov	x0, sp
00000000000efb88	bl	__ZN14ccSaltSplitterD1Ev
00000000000efb8c	add	x0, sp, #0x10
00000000000efb90	bl	__ZN10ccMoleculeD1Ev
00000000000efb94	add	x0, sp, #0x128
00000000000efb98	bl	__ZN10ccMoleculeD1Ev
00000000000efb9c	mov	x0, x19
00000000000efba0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::Normalize(unsigned short, ccQueryManifold::QMPhase, ccSet const&, ccErr**) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl9NormalizeEtN15ccQueryManifold7QMPhaseERK5ccSetPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：155 行

```asm
00000000000ed420	sub	sp, sp, #0x80
00000000000ed424	stp	x24, x23, [sp, #0x40]
00000000000ed428	stp	x22, x21, [sp, #0x50]
00000000000ed42c	stp	x20, x19, [sp, #0x60]
00000000000ed430	stp	x29, x30, [sp, #0x70]
00000000000ed434	add	x29, sp, #0x70
00000000000ed438	mov	x19, x4
00000000000ed43c	mov	x20, x0
00000000000ed440	ldr	x0, [x0, #0x18]
00000000000ed444	cbz	x0, 0xed48c
00000000000ed448	mov	x21, x3
00000000000ed44c	mov	x22, x2
00000000000ed450	mov	x23, x1
00000000000ed454	ldr	x8, [x0]
00000000000ed458	ldr	x8, [x8, #0x128]
00000000000ed45c	blr	x8
00000000000ed460	cbz	w0, 0xed470
00000000000ed464	ldr	x8, [x20, #0x18]
00000000000ed468	ldr	x8, [x8, #0xd0]
00000000000ed46c	cbz	x8, 0xed48c
00000000000ed470	cbz	w23, 0xed4c0
00000000000ed474	ldr	w8, [x20, #0x14]
00000000000ed478	cmp	w8, w23
00000000000ed47c	b.eq	0xed4c0
00000000000ed480	cbz	w8, 0xed4ac
00000000000ed484	mov	w8, #0x0
00000000000ed488	b	0xed4bc
00000000000ed48c	mov	x0, x19
00000000000ed490	mov	w1, #0x8a1
00000000000ed494	ldp	x29, x30, [sp, #0x70]
00000000000ed498	ldp	x20, x19, [sp, #0x60]
00000000000ed49c	ldp	x22, x21, [sp, #0x50]
00000000000ed4a0	ldp	x24, x23, [sp, #0x40]
00000000000ed4a4	add	sp, sp, #0x80
00000000000ed4a8	b	__Z6SetFREPP5ccErri
00000000000ed4ac	ldr	w8, [x20, #0x10]
00000000000ed4b0	mov	w9, #0x3
00000000000ed4b4	cmp	w8, #0x3
00000000000ed4b8	csel	w8, w8, w9, lt
00000000000ed4bc	str	w8, [x20, #0x10]
00000000000ed4c0	ldr	w8, [x20, #0x10]
00000000000ed4c4	cmp	w8, w22
00000000000ed4c8	b.ge	0xed638
00000000000ed4cc	str	w23, [x20, #0x14]
00000000000ed4d0	sub	w9, w23, #0x1
00000000000ed4d4	cmp	w9, #0x3f
00000000000ed4d8	b.hi	0xed51c
00000000000ed4dc	ldr	x9, [x20, #0x8]
00000000000ed4e0	ldr	w9, [x9]
00000000000ed4e4	tbz	w9, #0x2, 0xed51c
00000000000ed4e8	adrp	x1, 2092 ; 0x919000
00000000000ed4ec	add	x1, x1, #0x6a2 ; literal pool for: "Database upgrade required for tautomeric searching"
00000000000ed4f0	add	x0, sp, #0x8
00000000000ed4f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000ed4f8	add	x1, sp, #0x8
00000000000ed4fc	mov	x0, x19
00000000000ed500	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000ed504	mov	x22, x0
00000000000ed508	ldrsb	w8, [sp, #0x1f]
00000000000ed50c	tbz	w8, #0x1f, 0xed63c
00000000000ed510	ldr	x0, [sp, #0x8]
00000000000ed514	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ed518	b	0xed63c
00000000000ed51c	cbz	w22, 0xed638
00000000000ed520	cbnz	w8, 0xed534
00000000000ed524	mov	x0, x20
00000000000ed528	mov	x1, x19
00000000000ed52c	bl	__ZNK28ccQueryManifold_MoleculeImpl21Normalize_PreManifoldEPP5ccErr
00000000000ed530	cbz	w0, 0xed658
00000000000ed534	cmp	w22, #0x1
00000000000ed538	b.eq	0xed63c
00000000000ed53c	cmp	w22, #0x2
00000000000ed540	b.ne	0xed5c4
00000000000ed544	ldr	x8, [x20, #0x18]
00000000000ed548	str	x8, [sp, #0x8]
00000000000ed54c	mov	w8, #0x100
00000000000ed550	strh	w8, [sp, #0x10]
00000000000ed554	mov	w8, #0x1
00000000000ed558	strb	w8, [sp, #0x12]
00000000000ed55c	movi.2d	v0, #0000000000000000
00000000000ed560	stur	q0, [sp, #0x18]
00000000000ed564	stur	q0, [sp, #0x28]
00000000000ed568	str	xzr, [sp, #0x38]
00000000000ed56c	mov	w0, #0x18
00000000000ed570	bl	0x889298 ; symbol stub for: __Znwm
00000000000ed574	stp	xzr, xzr, [x0]
00000000000ed578	str	xzr, [x0, #0x10]
00000000000ed57c	str	x0, [sp, #0x30]
00000000000ed580	mov	w0, #0x18
00000000000ed584	bl	0x889298 ; symbol stub for: __Znwm
00000000000ed588	stp	xzr, xzr, [x0]
00000000000ed58c	str	xzr, [x0, #0x10]
00000000000ed590	str	x0, [sp, #0x38]
00000000000ed594	add	x1, sp, #0x8
00000000000ed598	mov	x0, x20
00000000000ed59c	mov	x2, x21
00000000000ed5a0	mov	x3, x19
00000000000ed5a4	bl	__ZNK28ccQueryManifold_MoleculeImpl25Normalize_ApplyVersioningERNS_16ccManifoldMemberERK5ccSetPP5ccErr
00000000000ed5a8	mov	x22, x0
00000000000ed5ac	tbz	w0, #0x0, 0xed5b8
00000000000ed5b0	mov	w8, #0x2
00000000000ed5b4	str	w8, [x20, #0x10]
00000000000ed5b8	add	x0, sp, #0x8
00000000000ed5bc	bl	__ZN28ccQueryManifold_MoleculeImpl16ccManifoldMemberD2Ev
00000000000ed5c0	b	0xed63c
00000000000ed5c4	ldr	w8, [x20, #0x10]
00000000000ed5c8	cmp	w8, #0x1
00000000000ed5cc	b.ne	0xed5e0
00000000000ed5d0	mov	x0, x20
00000000000ed5d4	mov	x1, x19
00000000000ed5d8	bl	__ZNK28ccQueryManifold_MoleculeImpl29Normalize_CreateQueryManifoldEPP5ccErr
00000000000ed5dc	cbz	w0, 0xed658
00000000000ed5e0	cmp	w22, #0x3
00000000000ed5e4	b.eq	0xed638
00000000000ed5e8	ldr	w8, [x20, #0x10]
00000000000ed5ec	cmp	w8, #0x3
00000000000ed5f0	b.ne	0xed638
00000000000ed5f4	ldp	x8, x9, [x20, #0x20]
00000000000ed5f8	cmp	x9, x8
00000000000ed5fc	b.eq	0xed638
00000000000ed600	mov	x23, #0x0
00000000000ed604	ldr	x1, [x8, x23, lsl #3]
00000000000ed608	mov	x0, x20
00000000000ed60c	mov	x2, x21
00000000000ed610	mov	x3, x19
00000000000ed614	bl	__ZNK28ccQueryManifold_MoleculeImpl25Normalize_ApplyVersioningERNS_16ccManifoldMemberERK5ccSetPP5ccErr
00000000000ed618	mov	x22, x0
00000000000ed61c	tbz	w0, #0x0, 0xed63c
00000000000ed620	add	x23, x23, #0x1
00000000000ed624	ldp	x8, x9, [x20, #0x20]
00000000000ed628	sub	x9, x9, x8
00000000000ed62c	cmp	x23, x9, asr #3
00000000000ed630	b.lo	0xed604
00000000000ed634	b	0xed63c
00000000000ed638	mov	w22, #0x1
00000000000ed63c	mov	x0, x22
00000000000ed640	ldp	x29, x30, [sp, #0x70]
00000000000ed644	ldp	x20, x19, [sp, #0x60]
00000000000ed648	ldp	x22, x21, [sp, #0x50]
00000000000ed64c	ldp	x24, x23, [sp, #0x40]
00000000000ed650	add	sp, sp, #0x80
00000000000ed654	ret
00000000000ed658	mov	w22, #0x0
00000000000ed65c	b	0xed63c
00000000000ed660	mov	x19, x0
00000000000ed664	add	x0, sp, #0x8
00000000000ed668	bl	__ZN28ccQueryManifold_MoleculeImpl16ccManifoldMemberD2Ev
00000000000ed66c	b	0xed684
00000000000ed670	mov	x19, x0
00000000000ed674	ldrsb	w8, [sp, #0x1f]
00000000000ed678	tbz	w8, #0x1f, 0xed684
00000000000ed67c	ldr	x0, [sp, #0x8]
00000000000ed680	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ed684	mov	x0, x19
00000000000ed688	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::Normalize_ApplyVersioning(ccQueryManifold_MoleculeImpl::ccManifoldMember&, ccSet const&, ccErr**) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl25Normalize_ApplyVersioningERNS_16ccManifoldMemberERK5ccSetPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
00000000000ee19c	sub	sp, sp, #0x170
00000000000ee1a0	stp	x28, x27, [sp, #0x110]
00000000000ee1a4	stp	x26, x25, [sp, #0x120]
00000000000ee1a8	stp	x24, x23, [sp, #0x130]
00000000000ee1ac	stp	x22, x21, [sp, #0x140]
00000000000ee1b0	stp	x20, x19, [sp, #0x150]
00000000000ee1b4	stp	x29, x30, [sp, #0x160]
00000000000ee1b8	add	x29, sp, #0x160
00000000000ee1bc	mov	x20, x3
00000000000ee1c0	mov	x21, x2
00000000000ee1c4	mov	x22, x1
00000000000ee1c8	mov	x19, x0
00000000000ee1cc	ldr	w8, [x0, #0x14]
00000000000ee1d0	cbnz	w8, 0xee1dc
00000000000ee1d4	mov	w8, #0xffff
00000000000ee1d8	str	w8, [x19, #0x14]
00000000000ee1dc	and	w2, w8, #0xffff
00000000000ee1e0	mov	x0, x19
00000000000ee1e4	mov	x1, x22
00000000000ee1e8	mov	x3, x21
00000000000ee1ec	mov	x4, x20
00000000000ee1f0	bl	__ZNK28ccQueryManifold_MoleculeImpl18NormalizeForSearchERNS_16ccManifoldMemberEtRK5ccSetPP5ccErr
00000000000ee1f4	cbz	w0, 0xee238
00000000000ee1f8	ldr	x23, [x22]
00000000000ee1fc	ldr	w8, [x19, #0x14]
00000000000ee200	cmp	w8, #0x30
00000000000ee204	b.lt	0xee218
00000000000ee208	ldr	x8, [x19, #0x8]
00000000000ee20c	ldrb	w8, [x8]
00000000000ee210	tst	w8, #0x11111111
00000000000ee214	b.eq	0xee258
00000000000ee218	ldr	x1, [x19, #0x8]
00000000000ee21c	mov	x0, x23
00000000000ee220	mov	x2, #0x0
00000000000ee224	mov	x3, #0x0
00000000000ee228	bl	__ZN28ccQueryManifold_MoleculeImpl28ApplySearchParametersToQueryER10ccMoleculeRK15ccSearchOptionsPNSt3__16vectorIiNS5_9allocatorIiEEEESA_
00000000000ee22c	mov	w8, #0x4
00000000000ee230	str	w8, [x19, #0x10]
00000000000ee234	mov	w0, #0x1
00000000000ee238	ldp	x29, x30, [sp, #0x160]
00000000000ee23c	ldp	x20, x19, [sp, #0x150]
00000000000ee240	ldp	x22, x21, [sp, #0x140]
00000000000ee244	ldp	x24, x23, [sp, #0x130]
00000000000ee248	ldp	x26, x25, [sp, #0x120]
00000000000ee24c	ldp	x28, x27, [sp, #0x110]
00000000000ee250	add	sp, sp, #0x170
00000000000ee254	ret
00000000000ee258	mov	x0, x23
00000000000ee25c	mov	w1, #0x0
00000000000ee260	bl	__ZNK10ccMolecule29GetCyclicallyAlternatingBondsEb
00000000000ee264	mov	x24, x0
00000000000ee268	mov	x0, x23
00000000000ee26c	mov	w1, #0x1
00000000000ee270	bl	__ZNK10ccMolecule29GetCyclicallyAlternatingBondsEb
00000000000ee274	mov	x1, x0
00000000000ee278	sub	x8, x29, #0xa8
00000000000ee27c	mov	x0, x24
00000000000ee280	bl	__ZNK5ccSetmiERKS_
00000000000ee284	ldur	w8, [x29, #-0x58]
00000000000ee288	cmn	w8, #0x1
00000000000ee28c	b.eq	0xee38c
00000000000ee290	sub	x0, x29, #0xa8
00000000000ee294	mov	w1, #-0x1
00000000000ee298	bl	__ZNK5ccSet7NextMemEi
00000000000ee29c	mov	x24, x0
00000000000ee2a0	mov	w27, #0x7
00000000000ee2a4	cmn	w24, #0x1
00000000000ee2a8	b.eq	0xee354
00000000000ee2ac	ldr	x8, [x23]
00000000000ee2b0	ldr	x8, [x8, #0x1a0]
00000000000ee2b4	mov	x0, x23
00000000000ee2b8	mov	x1, x24
00000000000ee2bc	blr	x8
00000000000ee2c0	ldr	w26, [x0, #0x1c]
00000000000ee2c4	cbz	w26, 0xee340
00000000000ee2c8	mov	x0, x23
00000000000ee2cc	mov	x1, x24
00000000000ee2d0	bl	__ZN10ccMolecule18ConvertToQueryBondEi
00000000000ee2d4	mov	x25, x0
00000000000ee2d8	cmp	w26, #0x7
00000000000ee2dc	b.eq	0xee304
00000000000ee2e0	str	w27, [x25, #0x1c]
00000000000ee2e4	add	x8, sp, #0x60
00000000000ee2e8	mov	x0, x26
00000000000ee2ec	bl	__Z9ccMakeSeti
00000000000ee2f0	add	x0, x25, #0x30
00000000000ee2f4	add	x1, sp, #0x60
00000000000ee2f8	bl	__ZN5ccSetaSERKS_
00000000000ee2fc	add	x0, sp, #0x60
00000000000ee300	bl	__ZN5ccSetD1Ev
00000000000ee304	add	x8, sp, #0x8
00000000000ee308	mov	w0, #0x6
00000000000ee30c	bl	__Z9ccMakeSeti
00000000000ee310	add	x25, x25, #0x30
00000000000ee314	add	x8, sp, #0x60
00000000000ee318	add	x1, sp, #0x8
00000000000ee31c	mov	x0, x25
00000000000ee320	bl	__ZNK5ccSetorERKS_
00000000000ee324	add	x1, sp, #0x60
00000000000ee328	mov	x0, x25
00000000000ee32c	bl	__ZN5ccSetaSERKS_
00000000000ee330	add	x0, sp, #0x60
00000000000ee334	bl	__ZN5ccSetD1Ev
00000000000ee338	add	x0, sp, #0x8
00000000000ee33c	bl	__ZN5ccSetD1Ev
00000000000ee340	sub	x0, x29, #0xa8
00000000000ee344	mov	x1, x24
00000000000ee348	bl	__ZNK5ccSet7NextMemEi
00000000000ee34c	mov	x24, x0
00000000000ee350	b	0xee2a4
00000000000ee354	sub	x0, x29, #0xa8
00000000000ee358	bl	__ZN5ccSetD1Ev
00000000000ee35c	ldr	x8, [x23]
00000000000ee360	ldr	x8, [x8, #0x28]
00000000000ee364	mov	x0, x23
00000000000ee368	blr	x8
00000000000ee36c	ldrh	w2, [x19, #0x14]
00000000000ee370	mov	x0, x19
00000000000ee374	mov	x1, x22
00000000000ee378	mov	x3, x21
00000000000ee37c	mov	x4, x20
00000000000ee380	bl	__ZNK28ccQueryManifold_MoleculeImpl18NormalizeForSearchERNS_16ccManifoldMemberEtRK5ccSetPP5ccErr
00000000000ee384	cbnz	w0, 0xee218
00000000000ee388	b	0xee238
00000000000ee38c	sub	x0, x29, #0xa8
00000000000ee390	bl	__ZN5ccSetD1Ev
00000000000ee394	b	0xee218
00000000000ee398	b	0xee3d8
00000000000ee39c	mov	x19, x0
00000000000ee3a0	add	x0, sp, #0x60
00000000000ee3a4	b	0xee3c4
00000000000ee3a8	b	0xee3d8
00000000000ee3ac	mov	x19, x0
00000000000ee3b0	add	x0, sp, #0x60
00000000000ee3b4	bl	__ZN5ccSetD1Ev
00000000000ee3b8	b	0xee3c0
00000000000ee3bc	mov	x19, x0
00000000000ee3c0	add	x0, sp, #0x8
00000000000ee3c4	bl	__ZN5ccSetD1Ev
00000000000ee3c8	b	0xee3dc
00000000000ee3cc	b	0xee3d8
00000000000ee3d0	b	0xee3d8
00000000000ee3d4	b	0xee3d8
00000000000ee3d8	mov	x19, x0
00000000000ee3dc	sub	x0, x29, #0xa8
00000000000ee3e0	bl	__ZN5ccSetD1Ev
00000000000ee3e4	mov	x0, x19
00000000000ee3e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::Normalize_CreateQueryManifold(ccErr**) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl29Normalize_CreateQueryManifoldEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
00000000000ee3ec	sub	sp, sp, #0x60
00000000000ee3f0	stp	x24, x23, [sp, #0x20]
00000000000ee3f4	stp	x22, x21, [sp, #0x30]
00000000000ee3f8	stp	x20, x19, [sp, #0x40]
00000000000ee3fc	stp	x29, x30, [sp, #0x50]
00000000000ee400	add	x29, sp, #0x50
00000000000ee404	mov	x19, x1
00000000000ee408	mov	x20, x0
00000000000ee40c	mov	w0, #0x38
00000000000ee410	bl	0x889298 ; symbol stub for: __Znwm
00000000000ee414	mov	x22, x0
00000000000ee418	mov	x0, x20
00000000000ee41c	ldr	x8, [x0, #0x30]!
00000000000ee420	ldur	x9, [x0, #-0x18]
00000000000ee424	str	x9, [x22]
00000000000ee428	mov	w9, #0x100
00000000000ee42c	strh	w9, [x22, #0x8]
00000000000ee430	mov	w9, #0x1
00000000000ee434	strb	w9, [x22, #0xa]
00000000000ee438	movi.2d	v0, #0000000000000000
00000000000ee43c	stp	q0, q0, [x22, #0x10]
00000000000ee440	str	xzr, [x22, #0x30]
00000000000ee444	ldur	x10, [x0, #-0x8]
00000000000ee448	cmp	x10, x8
00000000000ee44c	b.hs	0xee45c
00000000000ee450	str	x22, [x10], #0x8
00000000000ee454	str	x10, [x20, #0x28]
00000000000ee458	b	0xee4e8
00000000000ee45c	sub	x21, x0, #0x10
00000000000ee460	ldr	x9, [x21]
00000000000ee464	sub	x10, x10, x9
00000000000ee468	asr	x23, x10, #3
00000000000ee46c	add	x10, x23, #0x1
00000000000ee470	lsr	x11, x10, #61
00000000000ee474	cbnz	x11, 0xee5ac
00000000000ee478	mov	x11, #0x7ffffffffffffff8
00000000000ee47c	sub	x8, x8, x9
00000000000ee480	asr	x9, x8, #2
00000000000ee484	cmp	x9, x10
00000000000ee488	csel	x9, x9, x10, hi
00000000000ee48c	cmp	x8, x11
00000000000ee490	mov	x8, #0x1fffffffffffffff
00000000000ee494	csel	x1, x9, x8, lo
00000000000ee498	cbz	x1, 0xee4a4
00000000000ee49c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN28ccQueryManifold_MoleculeImpl16ccManifoldMemberEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000000ee4a0	b	0xee4a8
00000000000ee4a4	mov	x0, #0x0
00000000000ee4a8	add	x9, x0, x23, lsl #3
00000000000ee4ac	add	x8, x0, x1, lsl #3
00000000000ee4b0	mov	x10, x9
00000000000ee4b4	str	x22, [x10], #0x8
00000000000ee4b8	ldp	x11, x0, [x20, #0x20]
00000000000ee4bc	cmp	x0, x11
00000000000ee4c0	b.eq	0xee4d8
00000000000ee4c4	ldr	x12, [x0, #-0x8]!
00000000000ee4c8	str	x12, [x9, #-0x8]!
00000000000ee4cc	cmp	x0, x11
00000000000ee4d0	b.ne	0xee4c4
00000000000ee4d4	ldr	x0, [x21]
00000000000ee4d8	stp	x9, x10, [x20, #0x20]
00000000000ee4dc	str	x8, [x20, #0x30]
00000000000ee4e0	cbz	x0, 0xee4e8
00000000000ee4e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ee4e8	ldr	x1, [x20, #0x18]
00000000000ee4ec	mov	x0, sp
00000000000ee4f0	mov	w2, #0x0
00000000000ee4f4	mov	x3, #0x0
00000000000ee4f8	mov	x4, #0x0
00000000000ee4fc	mov	w5, #0x0
00000000000ee500	mov	x6, #0x0
00000000000ee504	mov	w7, #0x1
00000000000ee508	bl	__ZN15ccCanonicalCodeC1ERK10ccMoleculejPK5ccSetS5_tPK10ccSetArrayb
00000000000ee50c	mov	x0, sp
00000000000ee510	bl	__ZNK10ccSerCtOut20BinaryRepresentationEv
00000000000ee514	ldr	x8, [x20, #0x28]
00000000000ee518	ldur	x8, [x8, #-0x8]
00000000000ee51c	add	x8, x8, #0x10
00000000000ee520	cmp	x8, x0
00000000000ee524	b.eq	0xee538
00000000000ee528	ldp	x1, x2, [x0]
00000000000ee52c	sub	x3, x2, x1
00000000000ee530	mov	x0, x8
00000000000ee534	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
00000000000ee538	mov	x0, sp
00000000000ee53c	bl	__ZN10ccSerCtOutD2Ev
00000000000ee540	ldr	x8, [x20, #0x8]
00000000000ee544	ldrb	w8, [x8]
00000000000ee548	tst	w8, #0x11111111
00000000000ee54c	b.ne	0xee56c
00000000000ee550	mov	x0, x20
00000000000ee554	mov	w1, #0x0
00000000000ee558	mov	x2, x19
00000000000ee55c	bl	__ZNK28ccQueryManifold_MoleculeImpl10SplitQueryEiPP5ccErr
00000000000ee560	mov	x8, x0
00000000000ee564	mov	w0, #0x0
00000000000ee568	tbz	w8, #0x0, 0xee594
00000000000ee56c	ldp	x8, x9, [x20, #0x20]
00000000000ee570	cmp	x8, x9
00000000000ee574	b.eq	0xee588
00000000000ee578	mov	w8, #0x3
00000000000ee57c	str	w8, [x20, #0x10]
00000000000ee580	mov	w0, #0x1
00000000000ee584	b	0xee594
00000000000ee588	mov	x0, x19
00000000000ee58c	mov	w1, #0x89d
00000000000ee590	bl	__Z6SetFREPP5ccErri
00000000000ee594	ldp	x29, x30, [sp, #0x50]
00000000000ee598	ldp	x20, x19, [sp, #0x40]
00000000000ee59c	ldp	x22, x21, [sp, #0x30]
00000000000ee5a0	ldp	x24, x23, [sp, #0x20]
00000000000ee5a4	add	sp, sp, #0x60
00000000000ee5a8	ret
00000000000ee5ac	mov	x0, x21
00000000000ee5b0	bl	__ZNKSt3__16vectorIPN28ccQueryManifold_MoleculeImpl16ccManifoldMemberENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
00000000000ee5b4	mov	x19, x0
00000000000ee5b8	mov	x0, sp
00000000000ee5bc	bl	__ZN10ccSerCtOutD2Ev
00000000000ee5c0	mov	x0, x19
00000000000ee5c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::ccQueryManifold_MoleculeImpl(ccQueryManifold_MoleculeImpl const&)`

- **符号原名**：`__ZN28ccQueryManifold_MoleculeImplC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
00000000000ed8e4	stp	x28, x27, [sp, #-0x60]!
00000000000ed8e8	stp	x26, x25, [sp, #0x10]
00000000000ed8ec	stp	x24, x23, [sp, #0x20]
00000000000ed8f0	stp	x22, x21, [sp, #0x30]
00000000000ed8f4	stp	x20, x19, [sp, #0x40]
00000000000ed8f8	stp	x29, x30, [sp, #0x50]
00000000000ed8fc	add	x29, sp, #0x50
00000000000ed900	mov	x21, x1
00000000000ed904	mov	x19, x0
00000000000ed908	adrp	x8, 2258 ; 0x9bf000
00000000000ed90c	add	x8, x8, #0x578
00000000000ed910	ldr	x9, [x1, #0x8]
00000000000ed914	str	x9, [x0, #0x8]
00000000000ed918	ldr	d0, [x1, #0x10]
00000000000ed91c	str	d0, [x0, #0x10]
00000000000ed920	str	x8, [x0]
00000000000ed924	ldr	x20, [x1, #0x18]
00000000000ed928	cbz	x20, 0xed944
00000000000ed92c	mov	w0, #0x118
00000000000ed930	bl	0x889298 ; symbol stub for: __Znwm
00000000000ed934	mov	x22, x0
00000000000ed938	mov	x1, x20
00000000000ed93c	bl	__ZN10ccMoleculeC1ERKS_
00000000000ed940	b	0xed948
00000000000ed944	mov	x22, #0x0
00000000000ed948	mov	x20, x19
00000000000ed94c	str	xzr, [x20, #0x20]!
00000000000ed950	stur	x22, [x20, #-0x8]
00000000000ed954	stp	xzr, xzr, [x20, #0x8]
00000000000ed958	ldp	x9, x8, [x21, #0x20]
00000000000ed95c	sub	x8, x8, x9
00000000000ed960	asr	x1, x8, #3
00000000000ed964	mov	x0, x20
00000000000ed968	bl	__ZNSt3__16vectorIPN28ccQueryManifold_MoleculeImpl16ccManifoldMemberENS_9allocatorIS3_EEE7reserveEm
00000000000ed96c	ldp	x24, x8, [x21, #0x20]
00000000000ed970	cmp	x24, x8
00000000000ed974	b.eq	0xeda48
00000000000ed978	add	x22, x19, #0x30
00000000000ed97c	mov	x25, #0x7ffffffffffffff8
00000000000ed980	mov	x26, #0x1fffffffffffffff
00000000000ed984	mov	w0, #0x38
00000000000ed988	bl	0x889298 ; symbol stub for: __Znwm
00000000000ed98c	mov	x23, x0
00000000000ed990	ldr	x1, [x24]
00000000000ed994	bl	__ZN28ccQueryManifold_MoleculeImpl16ccManifoldMemberC2ERKS0_
00000000000ed998	ldp	x9, x8, [x19, #0x28]
00000000000ed99c	cmp	x9, x8
00000000000ed9a0	b.hs	0xed9b0
00000000000ed9a4	str	x23, [x9], #0x8
00000000000ed9a8	str	x9, [x19, #0x28]
00000000000ed9ac	b	0xeda38
00000000000ed9b0	ldr	x10, [x20]
00000000000ed9b4	sub	x9, x9, x10
00000000000ed9b8	asr	x27, x9, #3
00000000000ed9bc	add	x9, x27, #0x1
00000000000ed9c0	lsr	x11, x9, #61
00000000000ed9c4	cbnz	x11, 0xeda68
00000000000ed9c8	sub	x8, x8, x10
00000000000ed9cc	asr	x10, x8, #2
00000000000ed9d0	cmp	x10, x9
00000000000ed9d4	csel	x9, x10, x9, hi
00000000000ed9d8	cmp	x8, x25
00000000000ed9dc	csel	x1, x9, x26, lo
00000000000ed9e0	cbz	x1, 0xed9f0
00000000000ed9e4	mov	x0, x22
00000000000ed9e8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN28ccQueryManifold_MoleculeImpl16ccManifoldMemberEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000000ed9ec	b	0xed9f4
00000000000ed9f0	mov	x0, #0x0
00000000000ed9f4	add	x9, x0, x27, lsl #3
00000000000ed9f8	mov	x10, x9
00000000000ed9fc	str	x23, [x10], #0x8
00000000000eda00	ldp	x11, x8, [x19, #0x20]
00000000000eda04	cmp	x8, x11
00000000000eda08	b.eq	0xeda20
00000000000eda0c	ldr	x12, [x8, #-0x8]!
00000000000eda10	str	x12, [x9, #-0x8]!
00000000000eda14	cmp	x8, x11
00000000000eda18	b.ne	0xeda0c
00000000000eda1c	ldr	x8, [x20]
00000000000eda20	add	x11, x0, x1, lsl #3
00000000000eda24	stp	x9, x10, [x19, #0x20]
00000000000eda28	str	x11, [x19, #0x30]
00000000000eda2c	cbz	x8, 0xeda38
00000000000eda30	mov	x0, x8
00000000000eda34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000eda38	add	x24, x24, #0x8
00000000000eda3c	ldr	x8, [x21, #0x28]
00000000000eda40	cmp	x24, x8
00000000000eda44	b.ne	0xed984
00000000000eda48	mov	x0, x19
00000000000eda4c	ldp	x29, x30, [sp, #0x50]
00000000000eda50	ldp	x20, x19, [sp, #0x40]
00000000000eda54	ldp	x22, x21, [sp, #0x30]
00000000000eda58	ldp	x24, x23, [sp, #0x20]
00000000000eda5c	ldp	x26, x25, [sp, #0x10]
00000000000eda60	ldp	x28, x27, [sp], #0x60
00000000000eda64	ret
00000000000eda68	mov	x0, x20
00000000000eda6c	bl	__ZNKSt3__16vectorIPN28ccQueryManifold_MoleculeImpl16ccManifoldMemberENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
00000000000eda70	brk	#0x1
00000000000eda74	mov	x21, x0
00000000000eda78	b	0xedaa4
00000000000eda7c	b	0xeda94
00000000000eda80	b	0xeda94
00000000000eda84	mov	x21, x0
00000000000eda88	mov	x0, x23
00000000000eda8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000eda90	b	0xeda98
00000000000eda94	mov	x21, x0
00000000000eda98	ldr	x22, [x20]
00000000000eda9c	cbz	x22, 0xedaac
00000000000edaa0	str	x22, [x19, #0x28]
00000000000edaa4	mov	x0, x22
00000000000edaa8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000edaac	mov	x0, x21
00000000000edab0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::GetMember(int) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl9GetMemberEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000000f03dc	sub	sp, sp, #0x160
00000000000f03e0	stp	x24, x23, [sp, #0x120]
00000000000f03e4	stp	x22, x21, [sp, #0x130]
00000000000f03e8	stp	x20, x19, [sp, #0x140]
00000000000f03ec	stp	x29, x30, [sp, #0x150]
00000000000f03f0	add	x29, sp, #0x150
00000000000f03f4	mov	x19, x1
00000000000f03f8	mov	x20, x0
00000000000f03fc	tbnz	w1, #0x1f, 0xf0414
00000000000f0400	mov	w9, w19
00000000000f0404	ldp	x8, x10, [x20, #0x20]
00000000000f0408	sub	x10, x10, x8
00000000000f040c	cmp	x9, x10, asr #3
00000000000f0410	b.lo	0xf04d4
00000000000f0414	add	x0, sp, #0x18
00000000000f0418	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000f041c	adrp	x1, 2089 ; 0x919000
00000000000f0420	add	x1, x1, #0x70b ; literal pool for: "Invalid index: "
00000000000f0424	add	x0, sp, #0x18
00000000000f0428	mov	w2, #0xf
00000000000f042c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f0430	mov	x1, x19
00000000000f0434	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000f0438	add	x8, sp, #0x18
00000000000f043c	add	x21, x8, #0x8
00000000000f0440	mov	x22, sp
00000000000f0444	mov	x8, sp
00000000000f0448	mov	x0, x21
00000000000f044c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000f0450	ldrsb	w8, [sp, #0x17]
00000000000f0454	ldr	x9, [sp]
00000000000f0458	cmp	w8, #0x0
00000000000f045c	csel	x0, x9, x22, lt
00000000000f0460	bl	__ZN5ccErr5ThrowEPKcz
00000000000f0464	ldrsb	w8, [sp, #0x17]
00000000000f0468	tbz	w8, #0x1f, 0xf0474
00000000000f046c	ldr	x0, [sp]
00000000000f0470	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0474	adrp	x22, 2280 ; 0x9d8000
00000000000f0478	add	x22, x22, #0x6c8
00000000000f047c	ldr	x8, [x22]
00000000000f0480	str	x8, [sp, #0x18]
00000000000f0484	ldr	x9, [x22, #0x18]
00000000000f0488	ldur	x8, [x8, #-0x18]
00000000000f048c	add	x23, sp, #0x18
00000000000f0490	str	x9, [x23, x8]
00000000000f0494	adrp	x8, 2280 ; 0x9d8000
00000000000f0498	add	x8, x8, #0x750
00000000000f049c	add	x8, x8, #0x10
00000000000f04a0	str	x8, [sp, #0x20]
00000000000f04a4	ldrsb	w8, [sp, #0x77]
00000000000f04a8	tbz	w8, #0x1f, 0xf04b4
00000000000f04ac	ldr	x0, [sp, #0x60]
00000000000f04b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f04b4	mov	x0, x21
00000000000f04b8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000f04bc	add	x1, x22, #0x8
00000000000f04c0	add	x0, sp, #0x18
00000000000f04c4	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000f04c8	add	x0, x23, #0x70
00000000000f04cc	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000f04d0	ldr	x8, [x20, #0x20]
00000000000f04d4	ldr	x8, [x8, w19, sxtw #3]
00000000000f04d8	ldr	x0, [x8]
00000000000f04dc	ldp	x29, x30, [sp, #0x150]
00000000000f04e0	ldp	x20, x19, [sp, #0x140]
00000000000f04e4	ldp	x22, x21, [sp, #0x130]
00000000000f04e8	ldp	x24, x23, [sp, #0x120]
00000000000f04ec	add	sp, sp, #0x160
00000000000f04f0	ret
00000000000f04f4	mov	x19, x0
00000000000f04f8	ldrsb	w8, [sp, #0x17]
00000000000f04fc	tbz	w8, #0x1f, 0xf0514
00000000000f0500	ldr	x0, [sp]
00000000000f0504	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0508	b	0xf0514
00000000000f050c	b	0xf0510
00000000000f0510	mov	x19, x0
00000000000f0514	add	x0, sp, #0x18
00000000000f0518	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000f051c	mov	x0, x19
00000000000f0520	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::GetAtomMap(int) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl10GetAtomMapEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000000f0624	sub	sp, sp, #0x160
00000000000f0628	stp	x24, x23, [sp, #0x120]
00000000000f062c	stp	x22, x21, [sp, #0x130]
00000000000f0630	stp	x20, x19, [sp, #0x140]
00000000000f0634	stp	x29, x30, [sp, #0x150]
00000000000f0638	add	x29, sp, #0x150
00000000000f063c	mov	x19, x1
00000000000f0640	mov	x20, x0
00000000000f0644	tbnz	w1, #0x1f, 0xf065c
00000000000f0648	mov	w9, w19
00000000000f064c	ldp	x8, x10, [x20, #0x20]
00000000000f0650	sub	x10, x10, x8
00000000000f0654	cmp	x9, x10, asr #3
00000000000f0658	b.lo	0xf071c
00000000000f065c	add	x0, sp, #0x18
00000000000f0660	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000f0664	adrp	x1, 2089 ; 0x919000
00000000000f0668	add	x1, x1, #0x70b ; literal pool for: "Invalid index: "
00000000000f066c	add	x0, sp, #0x18
00000000000f0670	mov	w2, #0xf
00000000000f0674	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f0678	mov	x1, x19
00000000000f067c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000f0680	add	x8, sp, #0x18
00000000000f0684	add	x21, x8, #0x8
00000000000f0688	mov	x22, sp
00000000000f068c	mov	x8, sp
00000000000f0690	mov	x0, x21
00000000000f0694	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000f0698	ldrsb	w8, [sp, #0x17]
00000000000f069c	ldr	x9, [sp]
00000000000f06a0	cmp	w8, #0x0
00000000000f06a4	csel	x0, x9, x22, lt
00000000000f06a8	bl	__ZN5ccErr5ThrowEPKcz
00000000000f06ac	ldrsb	w8, [sp, #0x17]
00000000000f06b0	tbz	w8, #0x1f, 0xf06bc
00000000000f06b4	ldr	x0, [sp]
00000000000f06b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f06bc	adrp	x22, 2280 ; 0x9d8000
00000000000f06c0	add	x22, x22, #0x6c8
00000000000f06c4	ldr	x8, [x22]
00000000000f06c8	str	x8, [sp, #0x18]
00000000000f06cc	ldr	x9, [x22, #0x18]
00000000000f06d0	ldur	x8, [x8, #-0x18]
00000000000f06d4	add	x23, sp, #0x18
00000000000f06d8	str	x9, [x23, x8]
00000000000f06dc	adrp	x8, 2280 ; 0x9d8000
00000000000f06e0	add	x8, x8, #0x750
00000000000f06e4	add	x8, x8, #0x10
00000000000f06e8	str	x8, [sp, #0x20]
00000000000f06ec	ldrsb	w8, [sp, #0x77]
00000000000f06f0	tbz	w8, #0x1f, 0xf06fc
00000000000f06f4	ldr	x0, [sp, #0x60]
00000000000f06f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f06fc	mov	x0, x21
00000000000f0700	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000f0704	add	x1, x22, #0x8
00000000000f0708	add	x0, sp, #0x18
00000000000f070c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000f0710	add	x0, x23, #0x70
00000000000f0714	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000f0718	ldr	x8, [x20, #0x20]
00000000000f071c	ldr	x8, [x8, w19, sxtw #3]
00000000000f0720	ldr	x0, [x8, #0x28]
00000000000f0724	ldp	x29, x30, [sp, #0x150]
00000000000f0728	ldp	x20, x19, [sp, #0x140]
00000000000f072c	ldp	x22, x21, [sp, #0x130]
00000000000f0730	ldp	x24, x23, [sp, #0x120]
00000000000f0734	add	sp, sp, #0x160
00000000000f0738	ret
00000000000f073c	mov	x19, x0
00000000000f0740	ldrsb	w8, [sp, #0x17]
00000000000f0744	tbz	w8, #0x1f, 0xf075c
00000000000f0748	ldr	x0, [sp]
00000000000f074c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0750	b	0xf075c
00000000000f0754	b	0xf0758
00000000000f0758	mov	x19, x0
00000000000f075c	add	x0, sp, #0x18
00000000000f0760	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000f0764	mov	x0, x19
00000000000f0768	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::ccManifoldMember::ccManifoldMember(ccQueryManifold_MoleculeImpl::ccManifoldMember const&)`

- **符号原名**：`__ZN28ccQueryManifold_MoleculeImpl16ccManifoldMemberC2ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000000f0810	stp	x24, x23, [sp, #-0x40]!
00000000000f0814	stp	x22, x21, [sp, #0x10]
00000000000f0818	stp	x20, x19, [sp, #0x20]
00000000000f081c	stp	x29, x30, [sp, #0x30]
00000000000f0820	add	x29, sp, #0x30
00000000000f0824	mov	x21, x1
00000000000f0828	mov	x19, x0
00000000000f082c	ldr	x22, [x1]
00000000000f0830	cbz	x22, 0xf0854
00000000000f0834	ldrb	w8, [x21, #0x8]
00000000000f0838	cbz	w8, 0xf0854
00000000000f083c	mov	w0, #0x118
00000000000f0840	bl	0x889298 ; symbol stub for: __Znwm
00000000000f0844	mov	x20, x0
00000000000f0848	mov	x1, x22
00000000000f084c	bl	__ZN10ccMoleculeC1ERKS_
00000000000f0850	mov	x22, x20
00000000000f0854	str	x22, [x19]
00000000000f0858	ldrb	w8, [x21, #0x8]
00000000000f085c	strb	w8, [x19, #0x8]
00000000000f0860	ldurh	w8, [x21, #0x9]
00000000000f0864	mov	x20, x19
00000000000f0868	str	xzr, [x20, #0x10]!
00000000000f086c	sturh	w8, [x19, #0x9]
00000000000f0870	stp	xzr, xzr, [x19, #0x18]
00000000000f0874	ldp	x1, x2, [x21, #0x10]
00000000000f0878	sub	x3, x2, x1
00000000000f087c	mov	x0, x20
00000000000f0880	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE16__init_with_sizeB8ue170006IPhS5_EEvT_T0_m
00000000000f0884	ldr	x23, [x21, #0x28]
00000000000f0888	cbz	x23, 0xf08b4
00000000000f088c	mov	w0, #0x18
00000000000f0890	bl	0x889298 ; symbol stub for: __Znwm
00000000000f0894	mov	x22, x0
00000000000f0898	stp	xzr, xzr, [x0, #0x8]
00000000000f089c	str	xzr, [x0]
00000000000f08a0	ldp	x1, x2, [x23]
00000000000f08a4	sub	x8, x2, x1
00000000000f08a8	asr	x3, x8, #2
00000000000f08ac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000f08b0	b	0xf08b8
00000000000f08b4	mov	x22, #0x0
00000000000f08b8	str	x22, [x19, #0x28]
00000000000f08bc	ldr	x21, [x21, #0x30]
00000000000f08c0	cbz	x21, 0xf08ec
00000000000f08c4	mov	w0, #0x18
00000000000f08c8	bl	0x889298 ; symbol stub for: __Znwm
00000000000f08cc	mov	x22, x0
00000000000f08d0	stp	xzr, xzr, [x0, #0x8]
00000000000f08d4	str	xzr, [x0]
00000000000f08d8	ldp	x1, x2, [x21]
00000000000f08dc	sub	x8, x2, x1
00000000000f08e0	asr	x3, x8, #2
00000000000f08e4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000f08e8	b	0xf08f0
00000000000f08ec	mov	x22, #0x0
00000000000f08f0	str	x22, [x19, #0x30]
00000000000f08f4	mov	x0, x19
00000000000f08f8	ldp	x29, x30, [sp, #0x30]
00000000000f08fc	ldp	x20, x19, [sp, #0x20]
00000000000f0900	ldp	x22, x21, [sp, #0x10]
00000000000f0904	ldp	x24, x23, [sp], #0x40
00000000000f0908	ret
00000000000f090c	mov	x21, x0
00000000000f0910	b	0xf0938
00000000000f0914	b	0xf0918
00000000000f0918	mov	x21, x0
00000000000f091c	mov	x0, x22
00000000000f0920	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0924	b	0xf092c
00000000000f0928	mov	x21, x0
00000000000f092c	ldr	x20, [x20]
00000000000f0930	cbz	x20, 0xf0940
00000000000f0934	str	x20, [x19, #0x18]
00000000000f0938	mov	x0, x20
00000000000f093c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0940	mov	x0, x21
00000000000f0944	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::SetMol(ccSearchOptions*, ccMoleculeOrReaction const*, TransferOwnership)`

- **符号原名**：`__ZN28ccQueryManifold_MoleculeImpl6SetMolEP15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000000edc0c	stp	x24, x23, [sp, #-0x40]!
00000000000edc10	stp	x22, x21, [sp, #0x10]
00000000000edc14	stp	x20, x19, [sp, #0x20]
00000000000edc18	stp	x29, x30, [sp, #0x30]
00000000000edc1c	add	x29, sp, #0x30
00000000000edc20	mov	x21, x3
00000000000edc24	mov	x23, x2
00000000000edc28	mov	x22, x1
00000000000edc2c	mov	x19, x0
00000000000edc30	cbz	x2, 0xedc58
00000000000edc34	adrp	x1, 2261 ; 0x9c2000
00000000000edc38	add	x1, x1, #0x98
00000000000edc3c	adrp	x2, 2280 ; 0x9d5000
00000000000edc40	add	x2, x2, #0xc68
00000000000edc44	mov	x0, x23
00000000000edc48	mov	x3, #0x0
00000000000edc4c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000edc50	mov	x20, x0
00000000000edc54	b	0xedc5c
00000000000edc58	mov	x20, #0x0
00000000000edc5c	ldr	x0, [x19, #0x18]
00000000000edc60	cbz	x0, 0xedc70
00000000000edc64	ldr	x8, [x0]
00000000000edc68	ldr	x8, [x8, #0x8]
00000000000edc6c	blr	x8
00000000000edc70	str	xzr, [x19, #0x18]
00000000000edc74	add	x0, x19, #0x20
00000000000edc78	bl	__Z26csEraseContainerOfPointersINSt3__16vectorIPN28ccQueryManifold_MoleculeImpl16ccManifoldMemberENS0_9allocatorIS4_EEEEEvRT_
00000000000edc7c	cbz	x23, 0xedc8c
00000000000edc80	str	x22, [x19, #0x8]
00000000000edc84	mov	x0, x22
00000000000edc88	bl	__ZN15ccSearchOptions8MakeSaneEv
00000000000edc8c	str	xzr, [x19, #0x10]
00000000000edc90	cbz	x20, 0xedce8
00000000000edc94	ldp	x22, x23, [x20, #0x90]
00000000000edc98	cmp	x22, x23
00000000000edc9c	b.eq	0xedcac
00000000000edca0	ldr	x0, [x22], #0x8
00000000000edca4	bl	__ZN12_GLOBAL__N_150FixSRUBracketsForSearchByTransformingToUnspecifiedER18ccMoleculeProperty
00000000000edca8	b	0xedc98
00000000000edcac	cbnz	w21, 0xedcc8
00000000000edcb0	mov	w0, #0x118
00000000000edcb4	bl	0x889298 ; symbol stub for: __Znwm
00000000000edcb8	mov	x21, x0
00000000000edcbc	mov	x1, x20
00000000000edcc0	bl	__ZN10ccMoleculeC1ERKS_
00000000000edcc4	mov	x20, x21
00000000000edcc8	str	x20, [x19, #0x18]
00000000000edccc	ldr	x1, [x19, #0x8]
00000000000edcd0	mov	x0, x20
00000000000edcd4	ldp	x29, x30, [sp, #0x30]
00000000000edcd8	ldp	x20, x19, [sp, #0x20]
00000000000edcdc	ldp	x22, x21, [sp, #0x10]
00000000000edce0	ldp	x24, x23, [sp], #0x40
00000000000edce4	b	__ZN11ccAbasQuery12PrepareQueryER20ccMoleculeOrReactionRK15ccSearchOptions
00000000000edce8	ldp	x29, x30, [sp, #0x30]
00000000000edcec	ldp	x20, x19, [sp, #0x20]
00000000000edcf0	ldp	x22, x21, [sp, #0x10]
00000000000edcf4	ldp	x24, x23, [sp], #0x40
00000000000edcf8	ret
00000000000edcfc	mov	x19, x0
00000000000edd00	mov	x0, x21
00000000000edd04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000edd08	mov	x0, x19
00000000000edd0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::StripTextAtoms(ccMolecule&) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl14StripTextAtomsER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000000ee5c8	sub	sp, sp, #0x80
00000000000ee5cc	stp	x20, x19, [sp, #0x60]
00000000000ee5d0	stp	x29, x30, [sp, #0x70]
00000000000ee5d4	add	x29, sp, #0x70
00000000000ee5d8	mov	x19, x1
00000000000ee5dc	mov	x0, x1
00000000000ee5e0	bl	__ZNK10ccMolecule5GetPDEv
00000000000ee5e4	add	x8, sp, #0x8
00000000000ee5e8	mov	w1, #0xe8
00000000000ee5ec	mov	w2, #0x0
00000000000ee5f0	bl	__ZNK8ccPercep14GetAtomsOfTypeEib
00000000000ee5f4	ldr	w20, [sp, #0x58]
00000000000ee5f8	cmn	w20, #0x1
00000000000ee5fc	b.eq	0xee634
00000000000ee600	adrp	x2, 2311 ; 0x9f5000
00000000000ee604	add	x2, x2, #0xca0
00000000000ee608	add	x1, sp, #0x8
00000000000ee60c	mov	x0, x19
00000000000ee610	mov	w3, #0x1
00000000000ee614	mov	w4, #0x1
00000000000ee618	mov	x5, #0x0
00000000000ee61c	mov	x6, #0x0
00000000000ee620	bl	__ZN10ccMolecule8DeleteABERK5ccSetS2_N20ccMoleculeOrReaction22AdjacentBondsDirectiveENS3_20CompressionDirectiveEPNSt3__16vectorIiNS6_9allocatorIiEEEESB_
00000000000ee624	ldr	x8, [x19]
00000000000ee628	ldr	x8, [x8, #0x28]
00000000000ee62c	mov	x0, x19
00000000000ee630	blr	x8
00000000000ee634	cmn	w20, #0x1
00000000000ee638	cset	w19, ne
00000000000ee63c	add	x0, sp, #0x8
00000000000ee640	bl	__ZN5ccSetD1Ev
00000000000ee644	mov	x0, x19
00000000000ee648	ldp	x29, x30, [sp, #0x70]
00000000000ee64c	ldp	x20, x19, [sp, #0x60]
00000000000ee650	add	sp, sp, #0x80
00000000000ee654	ret
00000000000ee658	mov	x19, x0
00000000000ee65c	add	x0, sp, #0x8
00000000000ee660	bl	__ZN5ccSetD1Ev
00000000000ee664	mov	x0, x19
00000000000ee668	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::GetAtomMap(int, ccMolecule const*) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl10GetAtomMapEiPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000000f0544	stp	x22, x21, [sp, #-0x30]!
00000000000f0548	stp	x20, x19, [sp, #0x10]
00000000000f054c	stp	x29, x30, [sp, #0x20]
00000000000f0550	add	x29, sp, #0x20
00000000000f0554	mov	x21, x2
00000000000f0558	mov	x19, x1
00000000000f055c	mov	x20, x0
00000000000f0560	ldr	x8, [x0]
00000000000f0564	ldr	x8, [x8, #0x38]
00000000000f0568	blr	x8
00000000000f056c	cmp	x0, x21
00000000000f0570	b.eq	0xf0588
00000000000f0574	mov	x0, #0x0
00000000000f0578	ldp	x29, x30, [sp, #0x20]
00000000000f057c	ldp	x20, x19, [sp, #0x10]
00000000000f0580	ldp	x22, x21, [sp], #0x30
00000000000f0584	ret
00000000000f0588	ldr	x8, [x20]
00000000000f058c	ldr	x2, [x8, #0x70]
00000000000f0590	mov	x0, x20
00000000000f0594	mov	x1, x19
00000000000f0598	ldp	x29, x30, [sp, #0x20]
00000000000f059c	ldp	x20, x19, [sp, #0x10]
00000000000f05a0	ldp	x22, x21, [sp], #0x30
00000000000f05a4	br	x2
```

### `ccQueryManifold_MoleculeImpl::GetBondMap(int, ccMolecule const*) const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl10GetBondMapEiPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000000f05a8	stp	x22, x21, [sp, #-0x30]!
00000000000f05ac	stp	x20, x19, [sp, #0x10]
00000000000f05b0	stp	x29, x30, [sp, #0x20]
00000000000f05b4	add	x29, sp, #0x20
00000000000f05b8	mov	x21, x2
00000000000f05bc	mov	x19, x1
00000000000f05c0	mov	x20, x0
00000000000f05c4	ldr	x8, [x0]
00000000000f05c8	ldr	x8, [x8, #0x38]
00000000000f05cc	blr	x8
00000000000f05d0	cmp	x0, x21
00000000000f05d4	b.eq	0xf05ec
00000000000f05d8	mov	x0, #0x0
00000000000f05dc	ldp	x29, x30, [sp, #0x20]
00000000000f05e0	ldp	x20, x19, [sp, #0x10]
00000000000f05e4	ldp	x22, x21, [sp], #0x30
00000000000f05e8	ret
00000000000f05ec	ldr	x8, [x20]
00000000000f05f0	ldr	x2, [x8, #0x78]
00000000000f05f4	mov	x0, x20
00000000000f05f8	mov	x1, x19
00000000000f05fc	ldp	x29, x30, [sp, #0x20]
00000000000f0600	ldp	x20, x19, [sp, #0x10]
00000000000f0604	ldp	x22, x21, [sp], #0x30
00000000000f0608	br	x2
```

### `ccQueryManifold_MoleculeImpl::ccManifoldMember::~ccManifoldMember()`

- **符号原名**：`__ZN28ccQueryManifold_MoleculeImpl16ccManifoldMemberD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000000f0948	stp	x20, x19, [sp, #-0x20]!
00000000000f094c	stp	x29, x30, [sp, #0x10]
00000000000f0950	add	x29, sp, #0x10
00000000000f0954	mov	x19, x0
00000000000f0958	ldrb	w8, [x0, #0x8]
00000000000f095c	cbz	w8, 0xf0978
00000000000f0960	ldr	x0, [x19]
00000000000f0964	cbz	x0, 0xf0974
00000000000f0968	ldr	x8, [x0]
00000000000f096c	ldr	x8, [x8, #0x8]
00000000000f0970	blr	x8
00000000000f0974	str	xzr, [x19]
00000000000f0978	add	x0, x19, #0x28
00000000000f097c	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
00000000000f0980	add	x0, x19, #0x30
00000000000f0984	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
00000000000f0988	ldr	x0, [x19, #0x10]
00000000000f098c	cbz	x0, 0xf0998
00000000000f0990	str	x0, [x19, #0x18]
00000000000f0994	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0998	mov	x0, x19
00000000000f099c	ldp	x29, x30, [sp, #0x10]
00000000000f09a0	ldp	x20, x19, [sp], #0x20
00000000000f09a4	ret
```

### `ccQueryManifold_MoleculeImpl::ccQueryManifold_MoleculeImpl(ccSearchOptions*, ccMolecule const*, TransferOwnership)`

- **符号原名**：`__ZN28ccQueryManifold_MoleculeImplC2EP15ccSearchOptionsPK10ccMolecule17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000000ed888	stp	x20, x19, [sp, #-0x20]!
00000000000ed88c	stp	x29, x30, [sp, #0x10]
00000000000ed890	add	x29, sp, #0x10
00000000000ed894	mov	x19, x0
00000000000ed898	adrp	x8, 2258 ; 0x9bf000
00000000000ed89c	add	x8, x8, #0x578
00000000000ed8a0	stp	x1, xzr, [x0, #0x8]
00000000000ed8a4	str	x8, [x0]
00000000000ed8a8	movi.2d	v0, #0000000000000000
00000000000ed8ac	stur	q0, [x0, #0x18]
00000000000ed8b0	stur	q0, [x0, #0x28]
00000000000ed8b4	bl	__ZN28ccQueryManifold_MoleculeImpl6SetMolEP15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership
00000000000ed8b8	mov	x0, x19
00000000000ed8bc	ldp	x29, x30, [sp, #0x10]
00000000000ed8c0	ldp	x20, x19, [sp], #0x20
00000000000ed8c4	ret
00000000000ed8c8	mov	x20, x0
00000000000ed8cc	ldr	x0, [x19, #0x20]
00000000000ed8d0	cbz	x0, 0xed8dc
00000000000ed8d4	str	x0, [x19, #0x28]
00000000000ed8d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ed8dc	mov	x0, x20
00000000000ed8e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::~ccQueryManifold_MoleculeImpl()`

- **符号原名**：`__ZN28ccQueryManifold_MoleculeImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000000edb48	stp	x20, x19, [sp, #-0x20]!
00000000000edb4c	stp	x29, x30, [sp, #0x10]
00000000000edb50	add	x29, sp, #0x10
00000000000edb54	mov	x19, x0
00000000000edb58	adrp	x8, 2258 ; 0x9bf000
00000000000edb5c	add	x8, x8, #0x578
00000000000edb60	str	x8, [x0]
00000000000edb64	ldr	x0, [x0, #0x18]
00000000000edb68	cbz	x0, 0xedb78
00000000000edb6c	ldr	x8, [x0]
00000000000edb70	ldr	x8, [x8, #0x8]
00000000000edb74	blr	x8
00000000000edb78	str	xzr, [x19, #0x18]
00000000000edb7c	add	x0, x19, #0x20
00000000000edb80	bl	__Z26csEraseContainerOfPointersINSt3__16vectorIPN28ccQueryManifold_MoleculeImpl16ccManifoldMemberENS0_9allocatorIS4_EEEEEvRT_
00000000000edb84	ldr	x0, [x19, #0x20]
00000000000edb88	cbz	x0, 0xedb94
00000000000edb8c	str	x0, [x19, #0x28]
00000000000edb90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000edb94	mov	x0, x19
00000000000edb98	ldp	x29, x30, [sp, #0x10]
00000000000edb9c	ldp	x20, x19, [sp], #0x20
00000000000edba0	ret
```

### `ccQueryManifold_MoleculeImpl::Clone() const`

- **符号原名**：`__ZNK28ccQueryManifold_MoleculeImpl5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000f036c	stp	x20, x19, [sp, #-0x20]!
00000000000f0370	stp	x29, x30, [sp, #0x10]
00000000000f0374	add	x29, sp, #0x10
00000000000f0378	mov	x20, x0
00000000000f037c	mov	w0, #0x38
00000000000f0380	bl	0x889298 ; symbol stub for: __Znwm
00000000000f0384	mov	x19, x0
00000000000f0388	mov	x1, x20
00000000000f038c	bl	__ZN28ccQueryManifold_MoleculeImplC2ERKS_
00000000000f0390	mov	x0, x19
00000000000f0394	ldp	x29, x30, [sp, #0x10]
00000000000f0398	ldp	x20, x19, [sp], #0x20
00000000000f039c	ret
00000000000f03a0	mov	x20, x0
00000000000f03a4	mov	x0, x19
00000000000f03a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f03ac	mov	x0, x20
00000000000f03b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_MoleculeImpl::~ccQueryManifold_MoleculeImpl()`

- **符号原名**：`__ZN28ccQueryManifold_MoleculeImplD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000edbf8	stp	x29, x30, [sp, #-0x10]!
00000000000edbfc	mov	x29, sp
00000000000edc00	bl	__ZN28ccQueryManifold_MoleculeImplD2Ev
00000000000edc04	ldp	x29, x30, [sp], #0x10
00000000000edc08	b	0x889280 ; symbol stub for: __ZdlPv
```


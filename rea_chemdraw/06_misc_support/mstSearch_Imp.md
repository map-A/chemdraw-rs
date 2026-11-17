# 类反汇编规范：`mstSearch_Imp`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：30

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstSearch_Imp::mstSearch_Imp()` | 82 | Complex |
| `mstSearch_Imp::mstSearch_Imp()` | 1 | Trivial/Inline |
| `mstSearch_Imp::~mstSearch_Imp()` | 19 | Medium |
| `mstSearch_Imp::~mstSearch_Imp()` | 1 | Trivial/Inline |
| `mstSearch_Imp::CollectSlowestTargets(int)` | 10 | Medium |
| `mstSearch_Imp::GetTargetsVersion() const` | 4 | Trivial/Inline |
| `mstSearch_Imp::GetMolStg(MolKey const&) const` | 16 | Medium |
| `mstSearch_Imp::Construct(MolDB_Mst const&, MolQuery const&, csTimeout_Base*, bool (*)(AbasHitMapPerComponent const&, void*), void*)` | 267 | Complex |
| `mstSearch_Imp::ProvideStructureCallback(void*)` | 2 | Trivial/Inline |
| `mstSearch_Imp::GetVersionedManifold(ScreenParameters const&) const` | 88 | Complex |
| `mstSearch_Imp::PrepFmlaMatch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 60 | Complex |
| `mstSearch_Imp::PrepMolwtMatch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 61 | Complex |
| `mstSearch_Imp::DumpMstQueryToDiskFile() const` | 55 | Complex |
| `mstSearch_Imp::PrepMolwtQuery(char const*, double*, double*)` | 39 | Complex |
| `mstSearch_Imp::CreateAuxMfAndMwScreens(mstOneQueryInManifold&, ScreenParameters const&, int) const` | 160 | Complex |
| `mstSearch_Imp::GetQueryInManifold(ScreenParameters const&, int)` | 11 | Medium |
| `mstSearch_Imp::DumpMstQueryToCcOut() const` | 224 | Complex |
| `mstSearch_Imp::GetDiagnosticInfo() const` | 26 | Medium |
| `mstSearch_Imp::IsValidHit(int, bool*)` | 37 | Complex |
| `mstSearch_Imp::IsValidHit_Outer(int)` | 15 | Medium |
| `mstSearch_Imp::IsValidHit_Inner(int)` | 210 | Complex |
| `mstSearch_Imp::CompareMolStgPortion(bool)` | 297 | Complex |
| `mstSearch_Imp::LogNonHit(char const*)` | 28 | Medium |
| `mstSearch_Imp::MolStg_Molwt_Textual()` | 38 | Complex |
| `mstSearch_Imp::MolStg_Fmla_Textual()` | 44 | Complex |
| `mstSearch_Imp::ProvideScreenCallback(void*)` | 7 | Medium |
| `mstSearch_Imp::MolKey_Fmla_Struct(mstOneQueryInManifold const&, unsigned int, MolKey const&, bool, bool&)` | 73 | Complex |
| `mstSearch_Imp::MolKey_Fmla_Textual(unsigned int)` | 32 | Medium |
| `mstSearch_Imp::MolKey_Molwt_Textual(short)` | 16 | Medium |
| `mstSearch_Imp::GetSearchTypeStr() const` | 92 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstSearch_Imp::CompareMolStgPortion(bool)`

- **符号原名**：`__ZN13mstSearch_Imp20CompareMolStgPortionEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：297 行

```asm
00000000004eefa8	sub	sp, sp, #0x190
00000000004eefac	stp	x28, x27, [sp, #0x130]
00000000004eefb0	stp	x26, x25, [sp, #0x140]
00000000004eefb4	stp	x24, x23, [sp, #0x150]
00000000004eefb8	stp	x22, x21, [sp, #0x160]
00000000004eefbc	stp	x20, x19, [sp, #0x170]
00000000004eefc0	stp	x29, x30, [sp, #0x180]
00000000004eefc4	add	x29, sp, #0x180
00000000004eefc8	mov	x20, x1
00000000004eefcc	mov	x19, x0
00000000004eefd0	ldr	x8, [x0, #0x420]
00000000004eefd4	ldr	x0, [x0, #0x430]
00000000004eefd8	ldr	x1, [x8]
00000000004eefdc	ldr	w2, [x8, #0xc]
00000000004eefe0	add	x3, sp, #0x38
00000000004eefe4	mov	x4, #0x0
00000000004eefe8	bl	__ZNK9MolDB_Mst6GetMstExjRPK6MolStgPP5ccErr
00000000004eefec	ldr	x8, [sp, #0x38]
00000000004eeff0	cmp	w0, #0x0
00000000004eeff4	csel	x8, x8, xzr, ne
00000000004eeff8	str	x8, [x19, #0x428]
00000000004eeffc	cbz	x8, 0x4ef2f0
00000000004ef000	ldrb	w8, [x19, #0x222]
00000000004ef004	cbz	w8, 0x4ef014
00000000004ef008	mov	x0, x19
00000000004ef00c	bl	__ZN13mstSearch_Imp20MolStg_Molwt_TextualEv
00000000004ef010	tbz	w0, #0x0, 0x4ef2fc
00000000004ef014	ldrb	w8, [x19, #0x221]
00000000004ef018	cbz	w8, 0x4ef028
00000000004ef01c	mov	x0, x19
00000000004ef020	bl	__ZN13mstSearch_Imp19MolStg_Fmla_TextualEv
00000000004ef024	tbz	w0, #0x0, 0x4ef308
00000000004ef028	ldrb	w8, [x19, #0x220]
00000000004ef02c	cbz	w8, 0x4ef338
00000000004ef030	str	w20, [sp, #0x1c]
00000000004ef034	ldr	w8, [x19, #0x58]
00000000004ef038	and	w23, w8, #0x3
00000000004ef03c	add	x22, x19, #0x120
00000000004ef040	mov	x0, x22
00000000004ef044	mov	w1, #-0x1
00000000004ef048	bl	__ZNK5ccSet7NextMemEi
00000000004ef04c	cmn	w0, #0x1
00000000004ef050	b.eq	0x4ef39c
00000000004ef054	mov	x26, x0
00000000004ef058	add	x25, x19, #0xd0
00000000004ef05c	add	x24, x19, #0xa8
00000000004ef060	mov	w27, #0x2b0
00000000004ef064	adrp	x20, 1281 ; 0x9f0000
00000000004ef068	add	x20, x20, #0x388
00000000004ef06c	str	x24, [sp, #0x10]
00000000004ef070	str	x25, [sp]
00000000004ef074	mov	x0, x19
00000000004ef078	mov	x1, x25
00000000004ef07c	bl	__ZNK13mstSearch_Imp20GetVersionedManifoldERK16ScreenParameters
00000000004ef080	sxtw	x26, w26
00000000004ef084	ldr	x21, [x0]
00000000004ef088	ldrb	w8, [x19, #0x229]
00000000004ef08c	cbz	w8, 0x4ef120
00000000004ef090	adrp	x8, 1281 ; 0x9f0000
00000000004ef094	add	x8, x8, #0x478
00000000004ef098	ldaprb	w8, [x8]
00000000004ef09c	tbz	w8, #0x0, 0x4ef2a4
00000000004ef0a0	mov	x0, x22
00000000004ef0a4	mov	w1, #-0x1
00000000004ef0a8	bl	__ZNK5ccSet7NextMemEi
00000000004ef0ac	cmp	w26, w0
00000000004ef0b0	b.ne	0x4ef0e0
00000000004ef0b4	add	x0, sp, #0x38
00000000004ef0b8	bl	__ZN9ccFormulaC1Ev
00000000004ef0bc	add	x1, sp, #0x38
00000000004ef0c0	mov	x28, x20
00000000004ef0c4	mov	x0, x20
00000000004ef0c8	bl	__ZN9ccFormulaaSERKS_
00000000004ef0cc	add	x0, sp, #0x38
00000000004ef0d0	bl	__ZN9ccFormulaD1Ev
00000000004ef0d4	ldr	x0, [x19, #0x428]
00000000004ef0d8	mov	x1, x28
00000000004ef0dc	bl	__ZNK16ccAbasTargetInfo11MakeFormulaER9ccFormula
00000000004ef0e0	smaddl	x8, w26, w27, x21
00000000004ef0e4	ldr	w9, [sp, #0x1c]
00000000004ef0e8	cmp	w9, #0x0
00000000004ef0ec	mov	w9, #0x180
00000000004ef0f0	mov	w10, #0x58
00000000004ef0f4	csel	x9, x10, x9, ne
00000000004ef0f8	add	x0, x8, x9
00000000004ef0fc	ldr	w8, [x19, #0x58]
00000000004ef100	mov	w9, #0x801
00000000004ef104	and	w8, w8, w9
00000000004ef108	cmp	w8, #0x800
00000000004ef10c	cset	w2, eq
00000000004ef110	mov	x1, x20
00000000004ef114	mov	w3, #0x1
00000000004ef118	bl	__ZNK14ccFormulaQuery15CompareFormulaeERK9ccFormulabb
00000000004ef11c	tbz	w0, #0x0, 0x4ef240
00000000004ef120	ldr	x0, [x19, #0x430]
00000000004ef124	ldr	x8, [x0]
00000000004ef128	ldr	x8, [x8, #0x70]
00000000004ef12c	blr	x8
00000000004ef130	cmp	w0, #0x3d
00000000004ef134	b.lo	0x4ef234
00000000004ef138	smaddl	x8, w26, w27, x21
00000000004ef13c	ldr	x27, [x8, #0x50]
00000000004ef140	ldr	x21, [x19, #0x428]
00000000004ef144	stp	xzr, xzr, [sp, #0x40]
00000000004ef148	str	xzr, [sp, #0x38]
00000000004ef14c	ldr	x8, [x27]
00000000004ef150	ldr	x8, [x8, #0xd0]
00000000004ef154	mov	x0, x27
00000000004ef158	mov	x1, #0x0
00000000004ef15c	blr	x8
00000000004ef160	mov	x28, x0
00000000004ef164	cbz	x28, 0x4ef190
00000000004ef168	add	x1, sp, #0x38
00000000004ef16c	mov	x0, x28
00000000004ef170	bl	__Z32GetHighlyCondensedRingStatisticsRK10ccMoleculeRNSt3__16vectorI31ccHighlyCondensedRingStatisticsNS2_9allocatorIS4_EEEE
00000000004ef174	ldr	x8, [x27]
00000000004ef178	ldr	x8, [x8, #0xd0]
00000000004ef17c	mov	x0, x27
00000000004ef180	mov	x1, x28
00000000004ef184	blr	x8
00000000004ef188	mov	x28, x0
00000000004ef18c	b	0x4ef164
00000000004ef190	ldp	x8, x9, [sp, #0x38]
00000000004ef194	cmp	x8, x9
00000000004ef198	b.eq	0x4ef220
00000000004ef19c	sub	x8, x9, x8
00000000004ef1a0	lsr	x9, x8, #7
00000000004ef1a4	cmp	w9, #0x1
00000000004ef1a8	b.lt	0x4ef220
00000000004ef1ac	ubfx	x28, x8, #7, #32
00000000004ef1b0	str	w23, [sp, #0xc]
00000000004ef1b4	mov	x25, x28
00000000004ef1b8	sub	x28, x28, #0x1
00000000004ef1bc	and	x8, x28, #0xffffffff
00000000004ef1c0	ldr	x9, [sp, #0x38]
00000000004ef1c4	add	x27, x9, x8, lsl #7
00000000004ef1c8	ldr	x8, [x21, #0x650]
00000000004ef1cc	ldr	x9, [x21, #0x648]
00000000004ef1d0	sub	x8, x8, x9
00000000004ef1d4	lsr	x9, x8, #7
00000000004ef1d8	ubfx	x8, x8, #7, #32
00000000004ef1dc	add	w24, w9, #0x1
00000000004ef1e0	lsl	x8, x8, #7
00000000004ef1e4	sub	x23, x8, #0x80
00000000004ef1e8	sub	w24, w24, #0x1
00000000004ef1ec	cmp	w24, #0x1
00000000004ef1f0	b.lt	0x4ef340
00000000004ef1f4	ldr	x8, [x21, #0x648]
00000000004ef1f8	add	x0, x8, x23
00000000004ef1fc	mov	x1, x27
00000000004ef200	bl	__ZNK31ccHighlyCondensedRingStatistics12MightContainERKS_
00000000004ef204	sub	x23, x23, #0x80
00000000004ef208	tbz	w0, #0x0, 0x4ef1e8
00000000004ef20c	cmp	x25, #0x2
00000000004ef210	ldr	w23, [sp, #0xc]
00000000004ef214	ldr	x24, [sp, #0x10]
00000000004ef218	ldr	x25, [sp]
00000000004ef21c	b.ge	0x4ef1b4
00000000004ef220	add	x8, sp, #0x38
00000000004ef224	str	x8, [sp, #0x20]
00000000004ef228	add	x0, sp, #0x20
00000000004ef22c	bl	__ZNSt3__16vectorI31ccHighlyCondensedRingStatisticsNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004ef230	mov	w27, #0x2b0
00000000004ef234	cmp	w23, #0x2
00000000004ef238	b.ne	0x4ef288
00000000004ef23c	b	0x4ef338
00000000004ef240	ldr	w8, [x19, #0x3d4]
00000000004ef244	add	w8, w8, #0x1
00000000004ef248	str	w8, [x19, #0x3d4]
00000000004ef24c	mov	x0, x22
00000000004ef250	mov	x1, x26
00000000004ef254	mov	w2, #0x0
00000000004ef258	bl	__ZN5ccSet6SetMemEib
00000000004ef25c	add	x0, sp, #0x38
00000000004ef260	adrp	x1, 1084 ; 0x92b000
00000000004ef264	add	x1, x1, #0xad9 ; literal pool for: "MF Aux"
00000000004ef268	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004ef26c	add	x1, sp, #0x38
00000000004ef270	mov	x0, x24
00000000004ef274	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004ef278	ldrsb	w8, [sp, #0x4f]
00000000004ef27c	tbz	w8, #0x1f, 0x4ef288
00000000004ef280	ldr	x0, [sp, #0x38]
00000000004ef284	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ef288	mov	x0, x22
00000000004ef28c	mov	x1, x26
00000000004ef290	bl	__ZNK5ccSet7NextMemEi
00000000004ef294	mov	x26, x0
00000000004ef298	cmn	w0, #0x1
00000000004ef29c	b.ne	0x4ef074
00000000004ef2a0	b	0x4ef39c
00000000004ef2a4	adrp	x0, 1281 ; 0x9f0000
00000000004ef2a8	add	x0, x0, #0x478
00000000004ef2ac	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000004ef2b0	cbz	w0, 0x4ef0a0
00000000004ef2b4	mov	x0, x20
00000000004ef2b8	bl	__ZN9ccFormulaC1Ev
00000000004ef2bc	adrp	x0, 572 ; 0x72b000
00000000004ef2c0	add	x0, x0, #0x888
00000000004ef2c4	mov	x1, x20
00000000004ef2c8	adrp	x2, -1263 ; 0x0
00000000004ef2cc	add	x2, x2, #0x0
00000000004ef2d0	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000004ef2d4	adrp	x0, 1281 ; 0x9f0000
00000000004ef2d8	add	x0, x0, #0x478
00000000004ef2dc	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000004ef2e0	ldr	x24, [sp, #0x10]
00000000004ef2e4	ldr	x25, [sp]
00000000004ef2e8	mov	w27, #0x2b0
00000000004ef2ec	b	0x4ef0a0
00000000004ef2f0	adrp	x1, 1084 ; 0x92b000
00000000004ef2f4	add	x1, x1, #0xabf ; literal pool for: "~MolStg"
00000000004ef2f8	b	0x4ef310
00000000004ef2fc	adrp	x1, 1084 ; 0x92b000
00000000004ef300	add	x1, x1, #0xac7 ; literal pool for: "MW Final"
00000000004ef304	b	0x4ef310
00000000004ef308	adrp	x1, 1084 ; 0x92b000
00000000004ef30c	add	x1, x1, #0xad0 ; literal pool for: "MF Final"
00000000004ef310	mov	x0, x19
00000000004ef314	bl	__ZN13mstSearch_Imp9LogNonHitEPKc
00000000004ef318	ldp	x29, x30, [sp, #0x180]
00000000004ef31c	ldp	x20, x19, [sp, #0x170]
00000000004ef320	ldp	x22, x21, [sp, #0x160]
00000000004ef324	ldp	x24, x23, [sp, #0x150]
00000000004ef328	ldp	x26, x25, [sp, #0x140]
00000000004ef32c	ldp	x28, x27, [sp, #0x130]
00000000004ef330	add	sp, sp, #0x190
00000000004ef334	ret
00000000004ef338	mov	w0, #0x1
00000000004ef33c	b	0x4ef318
00000000004ef340	ldr	w8, [x19, #0x3d8]
00000000004ef344	add	w8, w8, #0x1
00000000004ef348	str	w8, [x19, #0x3d8]
00000000004ef34c	mov	x0, x22
00000000004ef350	mov	x1, x26
00000000004ef354	mov	w2, #0x0
00000000004ef358	bl	__ZN5ccSet6SetMemEib
00000000004ef35c	adrp	x1, 1084 ; 0x92b000
00000000004ef360	add	x1, x1, #0xad9 ; literal pool for: "MF Aux"
00000000004ef364	add	x0, sp, #0x20
00000000004ef368	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004ef36c	ldr	w23, [sp, #0xc]
00000000004ef370	ldr	x0, [sp, #0x10]
00000000004ef374	add	x1, sp, #0x20
00000000004ef378	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004ef37c	ldrsb	w8, [sp, #0x37]
00000000004ef380	tbz	w8, #0x1f, 0x4ef38c
00000000004ef384	ldr	x0, [sp, #0x20]
00000000004ef388	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ef38c	add	x8, sp, #0x38
; ... (truncated 47 instructions)
```

### `mstSearch_Imp::Construct(MolDB_Mst const&, MolQuery const&, csTimeout_Base*, bool (*)(AbasHitMapPerComponent const&, void*), void*)`

- **符号原名**：`__ZN13mstSearch_Imp9ConstructERK9MolDB_MstRK8MolQueryP14csTimeout_BasePFbRK22AbasHitMapPerComponentPvESB_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：267 行

```asm
00000000004edbd0	sub	sp, sp, #0xd0
00000000004edbd4	stp	x28, x27, [sp, #0x70]
00000000004edbd8	stp	x26, x25, [sp, #0x80]
00000000004edbdc	stp	x24, x23, [sp, #0x90]
00000000004edbe0	stp	x22, x21, [sp, #0xa0]
00000000004edbe4	stp	x20, x19, [sp, #0xb0]
00000000004edbe8	stp	x29, x30, [sp, #0xc0]
00000000004edbec	add	x29, sp, #0xc0
00000000004edbf0	mov	x20, x5
00000000004edbf4	mov	x21, x4
00000000004edbf8	mov	x22, x3
00000000004edbfc	mov	x24, x2
00000000004edc00	mov	x23, x1
00000000004edc04	mov	x19, x0
00000000004edc08	add	x0, x0, #0x438
00000000004edc0c	bl	__Z13DeleteAndNullI17ccAbasTargetDepotEvRPT_
00000000004edc10	str	x23, [x19, #0x430]
00000000004edc14	add	x23, x19, #0x1c0
00000000004edc18	mov	x0, x23
00000000004edc1c	mov	x1, x24
00000000004edc20	bl	__ZN8MolQueryaSERKS_
00000000004edc24	add	x8, x19, #0x398
00000000004edc28	stur	xzr, [x8, #0x24]
00000000004edc2c	stur	xzr, [x8, #0x1c]
00000000004edc30	stur	xzr, [x8, #0x14]
00000000004edc34	str	xzr, [x19, #0x3d0]
00000000004edc38	str	xzr, [x19, #0x3c8]
00000000004edc3c	str	wzr, [x19, #0x3d8]
00000000004edc40	ldr	x25, [x24, #0x20]
00000000004edc44	cbz	x25, 0x4edc6c
00000000004edc48	adrp	x1, 1237 ; 0x9c2000
00000000004edc4c	add	x1, x1, #0x98
00000000004edc50	adrp	x2, 1256 ; 0x9d5000
00000000004edc54	add	x2, x2, #0xc68
00000000004edc58	mov	x0, x25
00000000004edc5c	mov	x3, #0x0
00000000004edc60	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000004edc64	mov	x26, x0
00000000004edc68	b	0x4edc70
00000000004edc6c	mov	x26, #0x0
00000000004edc70	ldrsb	w8, [x24, #0x3f]
00000000004edc74	tbnz	w8, #0x1f, 0x4edc90
00000000004edc78	add	x8, x24, #0x28
00000000004edc7c	ldr	q0, [x8]
00000000004edc80	str	q0, [sp, #0x50]
00000000004edc84	ldr	x8, [x8, #0x10]
00000000004edc88	str	x8, [sp, #0x60]
00000000004edc8c	b	0x4edc9c
00000000004edc90	ldp	x1, x2, [x24, #0x28]
00000000004edc94	add	x0, sp, #0x50
00000000004edc98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004edc9c	ldrb	w8, [sp, #0x67]
00000000004edca0	sxtb	w9, w8
00000000004edca4	ldr	x10, [sp, #0x58]
00000000004edca8	cmp	w9, #0x0
00000000004edcac	csel	x8, x10, x8, lt
00000000004edcb0	cmp	x8, #0x0
00000000004edcb4	cset	w8, ne
00000000004edcb8	strb	w8, [x19, #0x221]
00000000004edcbc	ldrsb	w8, [x19, #0x217]
00000000004edcc0	tbnz	w8, #0x1f, 0x4edccc
00000000004edcc4	and	x8, x8, #0xff
00000000004edcc8	b	0x4edcd0
00000000004edccc	ldr	x8, [x19, #0x208]
00000000004edcd0	cmp	x8, #0x0
00000000004edcd4	cset	w8, ne
00000000004edcd8	strb	w8, [x19, #0x222]
00000000004edcdc	cbz	x25, 0x4edd04
00000000004edce0	ldr	x8, [x25]
00000000004edce4	ldr	x8, [x8, #0x130]
00000000004edce8	mov	x0, x25
00000000004edcec	blr	x8
00000000004edcf0	cbz	w0, 0x4edd10
00000000004edcf4	add	x27, x19, #0x220
00000000004edcf8	mov	w8, #0x1
00000000004edcfc	strb	w8, [x19, #0x220]
00000000004edd00	b	0x4edd2c
00000000004edd04	add	x27, x19, #0x220
00000000004edd08	strb	wzr, [x19, #0x220]
00000000004edd0c	b	0x4edd80
00000000004edd10	ldr	x8, [x25]
00000000004edd14	ldr	x8, [x8, #0x20]
00000000004edd18	mov	x0, x25
00000000004edd1c	blr	x8
00000000004edd20	add	x27, x19, #0x220
00000000004edd24	strb	w0, [x19, #0x220]
00000000004edd28	cbz	w0, 0x4edd80
00000000004edd2c	ldr	x8, [x25]
00000000004edd30	ldr	x8, [x8, #0x20]
00000000004edd34	mov	x0, x25
00000000004edd38	blr	x8
00000000004edd3c	ldrb	w8, [x19, #0x220]
00000000004edd40	strb	w0, [x19, #0x22b]
00000000004edd44	cbz	w8, 0x4edd90
00000000004edd48	mov	x0, x25
00000000004edd4c	bl	__ZNK20ccMoleculeOrReaction14HasConstraintsEv
00000000004edd50	ldrb	w8, [x19, #0x220]
00000000004edd54	strb	w0, [x19, #0x22a]
00000000004edd58	cbz	w8, 0x4edd84
00000000004edd5c	ldr	x8, [x25]
00000000004edd60	ldr	x8, [x8, #0x128]
00000000004edd64	mov	x0, x25
00000000004edd68	blr	x8
00000000004edd6c	cbz	w0, 0x4edd98
00000000004edd70	ldrb	w8, [x19, #0x22b]
00000000004edd74	cmp	w8, #0x0
00000000004edd78	cset	w8, ne
00000000004edd7c	b	0x4edd9c
00000000004edd80	strh	wzr, [x19, #0x22a]
00000000004edd84	mov	w8, #0x0
00000000004edd88	strb	wzr, [x19, #0x22c]
00000000004edd8c	b	0x4eddd0
00000000004edd90	strb	wzr, [x19, #0x22a]
00000000004edd94	b	0x4edd9c
00000000004edd98	mov	w8, #0x0
00000000004edd9c	ldrb	w9, [x19, #0x220]
00000000004edda0	strb	w8, [x19, #0x22c]
00000000004edda4	cbz	w9, 0x4eddb8
00000000004edda8	ldr	w8, [x23]
00000000004eddac	and	w9, w8, #0x3
00000000004eddb0	cmp	w9, #0x2
00000000004eddb4	b.ne	0x4eddc0
00000000004eddb8	mov	w8, #0x0
00000000004eddbc	b	0x4eddd0
00000000004eddc0	mov	w9, #0x1001
00000000004eddc4	and	w8, w8, w9
00000000004eddc8	cmp	w8, #0x1, lsl #12
00000000004eddcc	cset	w8, ne
00000000004eddd0	strb	w8, [x19, #0x229]
00000000004eddd4	cbz	x26, 0x4ede54
00000000004eddd8	ldr	x8, [x25]
00000000004edddc	ldr	x8, [x8, #0x130]
00000000004edde0	mov	x0, x25
00000000004edde4	blr	x8
00000000004edde8	cmp	w0, #0x1
00000000004eddec	b.ne	0x4ede54
00000000004eddf0	ldr	x8, [x26]
00000000004eddf4	ldr	x8, [x8, #0x198]
00000000004eddf8	mov	x0, x26
00000000004eddfc	mov	w1, #0x0
00000000004ede00	blr	x8
00000000004ede04	bl	__ZNK6ccAtom16IsSimpleHydrogenEv
00000000004ede08	cbz	w0, 0x4ede54
00000000004ede0c	mov	w8, #0x100
00000000004ede10	strh	w8, [x19, #0x220]
00000000004ede14	ldrb	w8, [sp, #0x67]
00000000004ede18	sxtb	w9, w8
00000000004ede1c	ldr	x10, [sp, #0x58]
00000000004ede20	cmp	w9, #0x0
00000000004ede24	csel	x8, x10, x8, lt
00000000004ede28	cbnz	x8, 0x4ede54
00000000004ede2c	adrp	x8, 1086 ; 0x92b000
00000000004ede30	add	x8, x8, #0xa42 ; literal pool for: "=H2"
00000000004ede34	ldr	w9, [x24]
00000000004ede38	adrp	x10, 1086 ; 0x92b000
00000000004ede3c	add	x10, x10, #0xa46 ; literal pool for: "H1-10000"
00000000004ede40	mov	w11, #0x9
00000000004ede44	tst	w9, w11
00000000004ede48	csel	x1, x10, x8, eq
00000000004ede4c	add	x0, sp, #0x50
00000000004ede50	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004ede54	ldrb	w8, [x27]
00000000004ede58	cbz	w8, 0x4edef8
00000000004ede5c	mov	x0, x19
00000000004ede60	mov	x1, x25
00000000004ede64	mov	x2, x23
00000000004ede68	mov	x3, x22
00000000004ede6c	mov	x4, x21
00000000004ede70	mov	x5, x20
00000000004ede74	bl	__ZN11ccAbasQuery9ConstructERK20ccMoleculeOrReactionRK15ccSearchOptionsP14csTimeout_BasePFbRK22AbasHitMapPerComponentPvESB_
00000000004ede78	mov	x20, x19
00000000004ede7c	ldr	w1, [x20, #0xd0]!
00000000004ede80	str	w1, [x20, #0x154]
00000000004ede84	ldr	x0, [x20, #0x360]
00000000004ede88	bl	__ZNK9MolDB_Mst19GetScreenParametersE11mstFileType
00000000004ede8c	mov	x1, x0
00000000004ede90	mov	x0, sp
00000000004ede94	bl	__ZN16ScreenParametersC1ERKS_
00000000004ede98	mov	w0, #0x80
00000000004ede9c	bl	0x889298 ; symbol stub for: __Znwm
00000000004edea0	mov	x21, x0
00000000004edea4	adrp	x3, 0 ; 0x4ed000
00000000004edea8	add	x3, x3, #0xffc
00000000004edeac	adrp	x4, 2 ; 0x4ef000
00000000004edeb0	add	x4, x4, #0x604
00000000004edeb4	mov	x5, sp
00000000004edeb8	mov	x1, x19
00000000004edebc	mov	x2, x19
00000000004edec0	mov	w6, #0x4
00000000004edec4	bl	__ZN17ccAbasTargetDepotC1ERK11ccAbasQueryPvPFPKvS3_EPFNSt3__14pairIS5_bEES3_ERK16ScreenParametersj
00000000004edec8	str	x21, [x19, #0x438]
00000000004edecc	mov	x0, x19
00000000004eded0	mov	x1, x21
00000000004eded4	bl	__ZN11ccAbasQuery15BindTargetDepotERK17ccAbasTargetDepot
00000000004eded8	mov	x0, x19
00000000004ededc	mov	x1, x20
00000000004edee0	bl	__ZNK13mstSearch_Imp20GetVersionedManifoldERK16ScreenParameters
00000000004edee4	str	x0, [x19, #0x418]
00000000004edee8	mov	x0, sp
00000000004edeec	bl	__ZN16ScreenParametersD1Ev
00000000004edef0	ldr	w1, [x19, #0x224]
00000000004edef4	b	0x4edf10
00000000004edef8	adrp	x1, 1288 ; 0x9f5000
00000000004edefc	add	x1, x1, #0xea8
00000000004edf00	mov	x0, x23
00000000004edf04	bl	__ZN11ccAbasQuery16SelectScreenTypeERK15ccSearchOptionsRK20ccMoleculeOrReaction
00000000004edf08	mov	x1, x0
00000000004edf0c	str	w1, [x19, #0x224]
00000000004edf10	mov	w8, #0x1
00000000004edf14	strb	w8, [x19, #0x228]
00000000004edf18	ldr	x0, [x19, #0x430]
00000000004edf1c	bl	__ZNK9MolDB_Mst17IsSomeKeyfileOpenE11mstFileType
00000000004edf20	tbnz	w0, #0x0, 0x4edf40
00000000004edf24	mov	w8, #0x2
00000000004edf28	str	w8, [x19, #0x224]
00000000004edf2c	ldr	w8, [x19, #0x1c0]
00000000004edf30	and	w8, w8, #0x3
00000000004edf34	cmp	w8, #0x2
00000000004edf38	cset	w8, eq
00000000004edf3c	strb	w8, [x19, #0x228]
00000000004edf40	ldrb	w8, [x19, #0x221]
00000000004edf44	cbz	w8, 0x4edf54
00000000004edf48	add	x1, sp, #0x50
00000000004edf4c	mov	x0, x19
00000000004edf50	bl	__ZN13mstSearch_Imp13PrepFmlaMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004edf54	ldrb	w8, [x19, #0x222]
00000000004edf58	cbz	w8, 0x4edf68
00000000004edf5c	add	x1, x19, #0x200
00000000004edf60	mov	x0, x19
00000000004edf64	bl	__ZN13mstSearch_Imp14PrepMolwtMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004edf68	ldrb	w8, [x27]
00000000004edf6c	cbz	w8, 0x4edf80
00000000004edf70	ldr	w8, [x19, #0x58]
00000000004edf74	and	w8, w8, #0x3
00000000004edf78	cmp	w8, #0x2
00000000004edf7c	cset	w8, ne
00000000004edf80	strb	w8, [x19, #0x370]
00000000004edf84	mov	x0, x19
00000000004edf88	bl	__ZNK13mstSearch_Imp22DumpMstQueryToDiskFileEv
00000000004edf8c	ldrsb	w8, [sp, #0x67]
00000000004edf90	tbz	w8, #0x1f, 0x4edf9c
00000000004edf94	ldr	x0, [sp, #0x50]
00000000004edf98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004edf9c	ldp	x29, x30, [sp, #0xc0]
00000000004edfa0	ldp	x20, x19, [sp, #0xb0]
00000000004edfa4	ldp	x22, x21, [sp, #0xa0]
00000000004edfa8	ldp	x24, x23, [sp, #0x90]
00000000004edfac	ldp	x26, x25, [sp, #0x80]
00000000004edfb0	ldp	x28, x27, [sp, #0x70]
00000000004edfb4	add	sp, sp, #0xd0
; ... (truncated 17 instructions)
```

### `mstSearch_Imp::DumpMstQueryToCcOut() const`

- **符号原名**：`__ZNK13mstSearch_Imp19DumpMstQueryToCcOutEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：224 行

```asm
00000000004ee7a8	sub	sp, sp, #0x40
00000000004ee7ac	stp	x22, x21, [sp, #0x10]
00000000004ee7b0	stp	x20, x19, [sp, #0x20]
00000000004ee7b4	stp	x29, x30, [sp, #0x30]
00000000004ee7b8	add	x29, sp, #0x30
00000000004ee7bc	mov	x19, x0
00000000004ee7c0	ldrb	w8, [x0, #0x220]
00000000004ee7c4	cbz	w8, 0x4ee8e4
00000000004ee7c8	mov	x0, x19
00000000004ee7cc	bl	__ZNK11ccAbasQuery4DumpEv
00000000004ee7d0	add	x1, x19, #0xd0
00000000004ee7d4	mov	x0, x19
00000000004ee7d8	bl	__ZNK13mstSearch_Imp20GetVersionedManifoldERK16ScreenParameters
00000000004ee7dc	ldr	x22, [x0]
00000000004ee7e0	ldr	x0, [x22, #0x50]
00000000004ee7e4	ldr	x8, [x0]
00000000004ee7e8	ldr	x8, [x8, #0xe0]
00000000004ee7ec	mov	w1, #0x0
00000000004ee7f0	mov	w2, #0x5
00000000004ee7f4	blr	x8
00000000004ee7f8	add	x20, x22, #0x180
00000000004ee7fc	mov	x0, x20
00000000004ee800	bl	__ZNK2cs19csFormulaProperties11GetNumAtomsEv
00000000004ee804	fcmp	d0, #0.0
00000000004ee808	b.ne	0x4ee814
00000000004ee80c	ldr	x8, [x22, #0x1b0]
00000000004ee810	cbz	x8, 0x4ee84c
00000000004ee814	adrp	x21, 1287 ; 0x9f5000
00000000004ee818	add	x21, x21, #0x968
00000000004ee81c	adrp	x1, 1085 ; 0x92b000
00000000004ee820	add	x1, x1, #0xa5d ; literal pool for: "m_auxMfScreen_str:\n"
00000000004ee824	mov	x0, x21
00000000004ee828	bl	__ZN8ccOutputlsEPKc
00000000004ee82c	mov	x0, x20
00000000004ee830	bl	__ZNK14ccFormulaQuery4DumpEv
00000000004ee834	adrp	x1, 1085 ; 0x92b000
00000000004ee838	add	x1, x1, #0xa71 ; literal pool for: "m_auxMfScreen_rxn:\n"
00000000004ee83c	mov	x0, x21
00000000004ee840	bl	__ZN8ccOutputlsEPKc
00000000004ee844	add	x0, x22, #0x58
00000000004ee848	bl	__ZNK14ccFormulaQuery4DumpEv
00000000004ee84c	ldrh	w8, [x22, #0x2a8]
00000000004ee850	cbz	w8, 0x4ee8e4
00000000004ee854	adrp	x0, 1287 ; 0x9f5000
00000000004ee858	add	x0, x0, #0x968
00000000004ee85c	adrp	x1, 1085 ; 0x92b000
00000000004ee860	add	x1, x1, #0xa85 ; literal pool for: "MW screen: "
00000000004ee864	bl	__ZN8ccOutputlsEPKc
00000000004ee868	ldrh	w1, [x22, #0x2a8]
00000000004ee86c	bl	__ZN8ccOutputlsEt
00000000004ee870	adrp	x1, 1068 ; 0x91a000
00000000004ee874	add	x1, x1, #0x37b ; literal pool for: ".."
00000000004ee878	bl	__ZN8ccOutputlsEPKc
00000000004ee87c	ldrh	w1, [x22, #0x2aa]
00000000004ee880	bl	__ZN8ccOutputlsEt
00000000004ee884	ldr	w8, [x0, #0x74]
00000000004ee888	cbnz	w8, 0x4ee8e4
00000000004ee88c	mov	x20, x0
00000000004ee890	ldr	x8, [x20, #0x78]!
00000000004ee894	ldur	x8, [x8, #-0x18]
00000000004ee898	add	x0, x20, x8
00000000004ee89c	add	x8, sp, #0x8
00000000004ee8a0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004ee8a4	adrp	x1, 1206 ; 0x9a4000
00000000004ee8a8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004ee8ac	add	x0, sp, #0x8
00000000004ee8b0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004ee8b4	ldr	x8, [x0]
00000000004ee8b8	ldr	x8, [x8, #0x38]
00000000004ee8bc	mov	w1, #0xa
00000000004ee8c0	blr	x8
00000000004ee8c4	mov	x21, x0
00000000004ee8c8	add	x0, sp, #0x8
00000000004ee8cc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004ee8d0	mov	x0, x20
00000000004ee8d4	mov	x1, x21
00000000004ee8d8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004ee8dc	mov	x0, x20
00000000004ee8e0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004ee8e4	ldrb	w8, [x19, #0x222]
00000000004ee8e8	cbz	w8, 0x4ee960
00000000004ee8ec	adrp	x0, 1287 ; 0x9f5000
00000000004ee8f0	add	x0, x0, #0x968
00000000004ee8f4	adrp	x1, 1085 ; 0x92b000
00000000004ee8f8	add	x1, x1, #0xa91 ; literal pool for: "MolWt\t= "
00000000004ee8fc	bl	__ZN8ccOutputlsEPKc
00000000004ee900	ldrh	w1, [x19, #0x390]
00000000004ee904	bl	__ZN8ccOutputlsEt
00000000004ee908	adrp	x1, 1070 ; 0x91c000
00000000004ee90c	add	x1, x1, #0xe40 ; literal pool for: " to "
00000000004ee910	bl	__ZN8ccOutputlsEPKc
00000000004ee914	ldrh	w1, [x19, #0x392]
00000000004ee918	bl	__ZN8ccOutputlsEt
00000000004ee91c	ldr	w8, [x0, #0x74]
00000000004ee920	cbnz	w8, 0x4ee9d4
00000000004ee924	mov	x20, x0
00000000004ee928	ldr	x8, [x20, #0x78]!
00000000004ee92c	ldur	x8, [x8, #-0x18]
00000000004ee930	add	x0, x20, x8
00000000004ee934	add	x8, sp, #0x8
00000000004ee938	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004ee93c	adrp	x1, 1206 ; 0x9a4000
00000000004ee940	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004ee944	add	x0, sp, #0x8
00000000004ee948	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004ee94c	ldr	x8, [x0]
00000000004ee950	ldr	x8, [x8, #0x38]
00000000004ee954	mov	w1, #0xa
00000000004ee958	blr	x8
00000000004ee95c	b	0x4ee9b4
00000000004ee960	adrp	x0, 1287 ; 0x9f5000
00000000004ee964	add	x0, x0, #0x968
00000000004ee968	adrp	x1, 1085 ; 0x92b000
00000000004ee96c	add	x1, x1, #0xa9a ; literal pool for: "<No MWt>"
00000000004ee970	bl	__ZN8ccOutputlsEPKc
00000000004ee974	ldr	w8, [x0, #0x74]
00000000004ee978	cbnz	w8, 0x4ee9d4
00000000004ee97c	mov	x20, x0
00000000004ee980	ldr	x8, [x20, #0x78]!
00000000004ee984	ldur	x8, [x8, #-0x18]
00000000004ee988	add	x0, x20, x8
00000000004ee98c	add	x8, sp, #0x8
00000000004ee990	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004ee994	adrp	x1, 1206 ; 0x9a4000
00000000004ee998	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004ee99c	add	x0, sp, #0x8
00000000004ee9a0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004ee9a4	ldr	x8, [x0]
00000000004ee9a8	ldr	x8, [x8, #0x38]
00000000004ee9ac	mov	w1, #0xa
00000000004ee9b0	blr	x8
00000000004ee9b4	mov	x21, x0
00000000004ee9b8	add	x0, sp, #0x8
00000000004ee9bc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004ee9c0	mov	x0, x20
00000000004ee9c4	mov	x1, x21
00000000004ee9c8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004ee9cc	mov	x0, x20
00000000004ee9d0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004ee9d4	ldr	x8, [x19, #0x350]
00000000004ee9d8	cbnz	x8, 0x4ee9e4
00000000004ee9dc	ldr	x8, [x19, #0x368]
00000000004ee9e0	cbz	x8, 0x4eea8c
00000000004ee9e4	add	x19, x19, #0x248
00000000004ee9e8	adrp	x0, 1287 ; 0x9f5000
00000000004ee9ec	add	x0, x0, #0x968
00000000004ee9f0	adrp	x1, 1085 ; 0x92b000
00000000004ee9f4	add	x1, x1, #0xaa3 ; literal pool for: "Fmla:\t"
00000000004ee9f8	bl	__ZN8ccOutputlsEPKc
00000000004ee9fc	mov	x0, x19
00000000004eea00	bl	__ZNK14ccFormulaQuery4DumpEv
00000000004eea04	adrp	x0, 1287 ; 0x9f5000
00000000004eea08	add	x0, x0, #0x968
00000000004eea0c	adrp	x1, 1085 ; 0x92b000
00000000004eea10	add	x1, x1, #0xab4 ; literal pool for: " - - - - -"
00000000004eea14	bl	__ZN8ccOutputlsEPKc
00000000004eea18	ldr	w8, [x0, #0x74]
00000000004eea1c	cbnz	w8, 0x4eea78
00000000004eea20	mov	x19, x0
00000000004eea24	ldr	x8, [x19, #0x78]!
00000000004eea28	ldur	x8, [x8, #-0x18]
00000000004eea2c	add	x0, x19, x8
00000000004eea30	add	x8, sp, #0x8
00000000004eea34	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004eea38	adrp	x1, 1206 ; 0x9a4000
00000000004eea3c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004eea40	add	x0, sp, #0x8
00000000004eea44	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004eea48	ldr	x8, [x0]
00000000004eea4c	ldr	x8, [x8, #0x38]
00000000004eea50	mov	w1, #0xa
00000000004eea54	blr	x8
00000000004eea58	mov	x20, x0
00000000004eea5c	add	x0, sp, #0x8
00000000004eea60	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004eea64	mov	x0, x19
00000000004eea68	mov	x1, x20
00000000004eea6c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004eea70	mov	x0, x19
00000000004eea74	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004eea78	ldp	x29, x30, [sp, #0x30]
00000000004eea7c	ldp	x20, x19, [sp, #0x20]
00000000004eea80	ldp	x22, x21, [sp, #0x10]
00000000004eea84	add	sp, sp, #0x40
00000000004eea88	ret
00000000004eea8c	adrp	x0, 1287 ; 0x9f5000
00000000004eea90	add	x0, x0, #0x968
00000000004eea94	adrp	x1, 1085 ; 0x92b000
00000000004eea98	add	x1, x1, #0xaaa ; literal pool for: "<No fmla>"
00000000004eea9c	bl	__ZN8ccOutputlsEPKc
00000000004eeaa0	ldr	w8, [x0, #0x74]
00000000004eeaa4	cbnz	w8, 0x4eea04
00000000004eeaa8	mov	x19, x0
00000000004eeaac	ldr	x8, [x19, #0x78]!
00000000004eeab0	ldur	x8, [x8, #-0x18]
00000000004eeab4	add	x0, x19, x8
00000000004eeab8	add	x8, sp, #0x8
00000000004eeabc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004eeac0	adrp	x1, 1206 ; 0x9a4000
00000000004eeac4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004eeac8	add	x0, sp, #0x8
00000000004eeacc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004eead0	ldr	x8, [x0]
00000000004eead4	ldr	x8, [x8, #0x38]
00000000004eead8	mov	w1, #0xa
00000000004eeadc	blr	x8
00000000004eeae0	mov	x20, x0
00000000004eeae4	add	x0, sp, #0x8
00000000004eeae8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004eeaec	mov	x0, x19
00000000004eeaf0	mov	x1, x20
00000000004eeaf4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004eeaf8	mov	x0, x19
00000000004eeafc	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004eeb00	b	0x4eea04
00000000004eeb04	b	0x4eeb14
00000000004eeb08	b	0x4eeb14
00000000004eeb0c	b	0x4eeb14
00000000004eeb10	b	0x4eeb14
00000000004eeb14	mov	x19, x0
00000000004eeb18	add	x0, sp, #0x8
00000000004eeb1c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004eeb20	mov	x0, x19
00000000004eeb24	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::IsValidHit_Inner(int)`

- **符号原名**：`__ZN13mstSearch_Imp16IsValidHit_InnerEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
00000000004eec60	sub	sp, sp, #0x70
00000000004eec64	stp	x28, x27, [sp, #0x10]
00000000004eec68	stp	x26, x25, [sp, #0x20]
00000000004eec6c	stp	x24, x23, [sp, #0x30]
00000000004eec70	stp	x22, x21, [sp, #0x40]
00000000004eec74	stp	x20, x19, [sp, #0x50]
00000000004eec78	stp	x29, x30, [sp, #0x60]
00000000004eec7c	add	x29, sp, #0x60
00000000004eec80	mov	x19, x0
00000000004eec84	ldr	x22, [x0, #0x420]
00000000004eec88	ldrsh	w27, [x22, #0x10]
00000000004eec8c	ldr	w21, [x22, #0x8]
00000000004eec90	ldrsh	w8, [x22, #0x12]
00000000004eec94	ldr	w9, [x0, #0x3c8]
00000000004eec98	add	w9, w9, #0x1
00000000004eec9c	str	w9, [x0, #0x3c8]
00000000004eeca0	tbnz	w8, #0x1f, 0x4eecbc
00000000004eeca4	ldrb	w9, [x19, #0x22d]
00000000004eeca8	cbz	w9, 0x4eecc8
00000000004eecac	cbz	w21, 0x4eef84
00000000004eecb0	adrp	x1, 1085 ; 0x92b000
00000000004eecb4	add	x1, x1, #0xb2d ; literal pool for: "~Empty"
00000000004eecb8	b	0x4eee64
00000000004eecbc	adrp	x1, 1079 ; 0x925000
00000000004eecc0	add	x1, x1, #0x4e0 ; literal pool for: "Del"
00000000004eecc4	b	0x4eee64
00000000004eecc8	mov	x20, x1
00000000004eeccc	cbnz	w21, 0x4eecd8
00000000004eecd0	ldrb	w9, [x19, #0x22c]
00000000004eecd4	cbz	w9, 0x4eee5c
00000000004eecd8	and	w26, w8, #0xffff
00000000004eecdc	ldrb	w8, [x19, #0x5a]
00000000004eece0	tbz	w8, #0x5, 0x4eecf4
00000000004eece4	tbz	w26, #0xc, 0x4eecf4
00000000004eece8	adrp	x1, 1085 ; 0x92b000
00000000004eecec	add	x1, x1, #0xb3a ; literal pool for: "Reagent"
00000000004eecf0	b	0x4eee64
00000000004eecf4	ldrb	w8, [x19, #0x220]
00000000004eecf8	cbz	w8, 0x4eed14
00000000004eecfc	ldrb	w8, [x19, #0x22b]
00000000004eed00	cbz	w8, 0x4eed14
00000000004eed04	tbnz	w26, #0xe, 0x4eed14
00000000004eed08	adrp	x1, 1085 ; 0x92b000
00000000004eed0c	add	x1, x1, #0xb42 ; literal pool for: "~Rxn"
00000000004eed10	b	0x4eee64
00000000004eed14	ldr	w8, [x19, #0xd0]
00000000004eed18	cmp	w8, #0x10
00000000004eed1c	b.ne	0x4eed48
00000000004eed20	tbnz	w26, #0xb, 0x4eed48
00000000004eed24	ldr	x0, [x19, #0x430]
00000000004eed28	ldr	x8, [x0]
00000000004eed2c	ldr	x8, [x8, #0x70]
00000000004eed30	blr	x8
00000000004eed34	cmp	w0, #0x28
00000000004eed38	b.lo	0x4eed48
00000000004eed3c	adrp	x1, 1085 ; 0x92b000
00000000004eed40	add	x1, x1, #0xb47 ; literal pool for: "~3D"
00000000004eed44	b	0x4eee64
00000000004eed48	ldrb	w8, [x19, #0x22a]
00000000004eed4c	cbz	w8, 0x4eed7c
00000000004eed50	ldr	x0, [x19, #0x430]
00000000004eed54	ldr	x8, [x0]
00000000004eed58	ldr	x8, [x8, #0x70]
00000000004eed5c	blr	x8
00000000004eed60	cmp	w0, #0x2e
00000000004eed64	b.lo	0x4eed7c
00000000004eed68	ldrh	w8, [x22, #0x12]
00000000004eed6c	tbnz	w8, #0xa, 0x4eed7c
00000000004eed70	adrp	x1, 1085 ; 0x92b000
00000000004eed74	add	x1, x1, #0xb4b ; literal pool for: "~Angst"
00000000004eed78	b	0x4eee64
00000000004eed7c	ldr	w8, [x19, #0x3c8]
00000000004eed80	sub	w8, w8, #0x1
00000000004eed84	str	w8, [x19, #0x3c8]
00000000004eed88	ldrb	w8, [x19, #0x220]
00000000004eed8c	cbz	w8, 0x4eee88
00000000004eed90	add	x0, x19, #0x8
00000000004eed94	bl	__ZNK15ccQueryManifold13NumInManifoldEv
00000000004eed98	ldrb	w8, [x19, #0x220]
00000000004eed9c	strb	wzr, [sp, #0xf]
00000000004eeda0	cbz	w8, 0x4eee8c
00000000004eeda4	ldrb	w8, [x19, #0x5a]
00000000004eeda8	tbz	w8, #0x3, 0x4eee8c
00000000004eedac	cbz	w0, 0x4eee8c
00000000004eedb0	ldrb	w8, [x19, #0x228]
00000000004eedb4	cbz	w8, 0x4eee8c
00000000004eedb8	mov	x0, x19
00000000004eedbc	bl	__ZN11ccAbasQuery21TargetPassesBitscreenEv
00000000004eedc0	tbz	w0, #0x0, 0x4eeee8
00000000004eedc4	add	x23, x19, #0x120
00000000004eedc8	mov	x0, x23
00000000004eedcc	mov	w1, #-0x1
00000000004eedd0	bl	__ZNK5ccSet7NextMemEi
00000000004eedd4	cmn	w0, #0x1
00000000004eedd8	b.eq	0x4eee48
00000000004eeddc	mov	x24, x0
00000000004eede0	ubfx	w25, w26, #14, #1
00000000004eede4	mov	w28, #0x2b0
00000000004eede8	ldr	x8, [x19, #0x418]
00000000004eedec	ldr	x8, [x8]
00000000004eedf0	smaddl	x1, w24, w28, x8
00000000004eedf4	add	x5, sp, #0xf
00000000004eedf8	mov	x0, x19
00000000004eedfc	mov	x2, x21
00000000004eee00	mov	x3, x22
00000000004eee04	mov	x4, x25
00000000004eee08	bl	__ZN13mstSearch_Imp18MolKey_Fmla_StructERK21mstOneQueryInManifoldjRK6MolKeybRb
00000000004eee0c	cmn	w0, #0x1
00000000004eee10	b.eq	0x4eee20
00000000004eee14	cmp	w0, #0x1
00000000004eee18	b.ne	0x4eee30
00000000004eee1c	b	0x4eef88
00000000004eee20	mov	x0, x23
00000000004eee24	mov	x1, x24
00000000004eee28	mov	w2, #0x0
00000000004eee2c	bl	__ZN5ccSet6SetMemEib
00000000004eee30	mov	x0, x23
00000000004eee34	mov	x1, x24
00000000004eee38	bl	__ZNK5ccSet7NextMemEi
00000000004eee3c	mov	x24, x0
00000000004eee40	cmn	w0, #0x1
00000000004eee44	b.ne	0x4eede8
00000000004eee48	ldr	w8, [x19, #0x170]
00000000004eee4c	cmn	w8, #0x1
00000000004eee50	b.ne	0x4eee8c
00000000004eee54	mov	w0, #0x0
00000000004eee58	b	0x4eef88
00000000004eee5c	adrp	x1, 1085 ; 0x92b000
00000000004eee60	add	x1, x1, #0xb34 ; literal pool for: "Empty"
00000000004eee64	mov	x0, x19
00000000004eee68	ldp	x29, x30, [sp, #0x60]
00000000004eee6c	ldp	x20, x19, [sp, #0x50]
00000000004eee70	ldp	x22, x21, [sp, #0x40]
00000000004eee74	ldp	x24, x23, [sp, #0x30]
00000000004eee78	ldp	x26, x25, [sp, #0x20]
00000000004eee7c	ldp	x28, x27, [sp, #0x10]
00000000004eee80	add	sp, sp, #0x70
00000000004eee84	b	__ZN13mstSearch_Imp9LogNonHitEPKc
00000000004eee88	strb	wzr, [sp, #0xf]
00000000004eee8c	ldrb	w8, [x19, #0x221]
00000000004eee90	cbz	w8, 0x4eeea4
00000000004eee94	mov	x0, x19
00000000004eee98	mov	x1, x21
00000000004eee9c	bl	__ZN13mstSearch_Imp19MolKey_Fmla_TextualEj
00000000004eeea0	tbz	w0, #0x0, 0x4eeed4
00000000004eeea4	ldrb	w8, [x19, #0x222]
00000000004eeea8	cbz	w8, 0x4eef10
00000000004eeeac	cbz	w27, 0x4eeec8
00000000004eeeb0	ldrh	w9, [x19, #0x390]
00000000004eeeb4	cmp	w27, w9
00000000004eeeb8	b.lt	0x4eeec8
00000000004eeebc	ldrh	w10, [x19, #0x392]
00000000004eeec0	cmp	w27, w10
00000000004eeec4	b.le	0x4eeefc
00000000004eeec8	adrp	x1, 1085 ; 0x92b000
00000000004eeecc	add	x1, x1, #0xb5c ; literal pool for: "MW Scrn"
00000000004eeed0	b	0x4eeedc
00000000004eeed4	adrp	x1, 1085 ; 0x92b000
00000000004eeed8	add	x1, x1, #0xb52 ; literal pool for: "Fmla Scrn"
00000000004eeedc	mov	x0, x19
00000000004eeee0	bl	__ZN13mstSearch_Imp9LogNonHitEPKc
00000000004eeee4	b	0x4eef88
00000000004eeee8	mov	w0, #0x0
00000000004eeeec	ldr	w8, [x19, #0x3b8]
00000000004eeef0	add	w8, w8, #0x1
00000000004eeef4	str	w8, [x19, #0x3b8]
00000000004eeef8	b	0x4eef88
00000000004eeefc	sub	w10, w10, #0x1
00000000004eef00	cmp	w27, w9
00000000004eef04	ccmp	w10, w27, #0x4, ne
00000000004eef08	cset	w9, le
00000000004eef0c	strb	w9, [x19, #0x394]
00000000004eef10	ldr	w9, [x19, #0x3b0]
00000000004eef14	add	w9, w9, #0x1
00000000004eef18	str	w9, [x19, #0x3b0]
00000000004eef1c	cmp	w20, #0x1
00000000004eef20	b.lt	0x4eef4c
00000000004eef24	ldrb	w9, [x19, #0x220]
00000000004eef28	cbz	w9, 0x4eef4c
00000000004eef2c	ldrb	w9, [sp, #0xf]
00000000004eef30	cbnz	w9, 0x4eef4c
00000000004eef34	ldrb	w9, [x19, #0x221]
00000000004eef38	orr	w8, w9, w8
00000000004eef3c	cbnz	w8, 0x4eef4c
00000000004eef40	mov	x0, x19
00000000004eef44	bl	__ZNK11ccAbasQuery31IsSimpleBenzeneOrCyclohexaneHitEv
00000000004eef48	tbnz	w0, #0x0, 0x4eef84
00000000004eef4c	ldrb	w8, [x19, #0x370]
00000000004eef50	cbz	w8, 0x4eef64
00000000004eef54	ubfx	w1, w26, #14, #1
00000000004eef58	mov	x0, x19
00000000004eef5c	bl	__ZN13mstSearch_Imp20CompareMolStgPortionEb
00000000004eef60	b	0x4eef88
00000000004eef64	ldrb	w8, [x19, #0x221]
00000000004eef68	cbz	w8, 0x4eef74
00000000004eef6c	ldrb	w8, [x19, #0x395]
00000000004eef70	cbnz	w8, 0x4eef54
00000000004eef74	ldrb	w8, [x19, #0x222]
00000000004eef78	cbz	w8, 0x4eef84
00000000004eef7c	ldrb	w8, [x19, #0x394]
00000000004eef80	cbnz	w8, 0x4eef54
00000000004eef84	mov	w0, #0x1
00000000004eef88	ldp	x29, x30, [sp, #0x60]
00000000004eef8c	ldp	x20, x19, [sp, #0x50]
00000000004eef90	ldp	x22, x21, [sp, #0x40]
00000000004eef94	ldp	x24, x23, [sp, #0x30]
00000000004eef98	ldp	x26, x25, [sp, #0x20]
00000000004eef9c	ldp	x28, x27, [sp, #0x10]
00000000004eefa0	add	sp, sp, #0x70
00000000004eefa4	ret
```

### `mstSearch_Imp::CreateAuxMfAndMwScreens(mstOneQueryInManifold&, ScreenParameters const&, int) const`

- **符号原名**：`__ZNK13mstSearch_Imp23CreateAuxMfAndMwScreensER21mstOneQueryInManifoldRK16ScreenParametersi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：160 行

```asm
00000000004ee4c0	stp	x26, x25, [sp, #-0x50]!
00000000004ee4c4	stp	x24, x23, [sp, #0x10]
00000000004ee4c8	stp	x22, x21, [sp, #0x20]
00000000004ee4cc	stp	x20, x19, [sp, #0x30]
00000000004ee4d0	stp	x29, x30, [sp, #0x40]
00000000004ee4d4	add	x29, sp, #0x40
00000000004ee4d8	mov	x20, x2
00000000004ee4dc	mov	x19, x1
00000000004ee4e0	mov	x21, x0
00000000004ee4e4	mov	x1, x3
00000000004ee4e8	bl	__ZNK11ccAbasQuery16GetManifoldQueryEiPK16ScreenParameters
00000000004ee4ec	ldr	x8, [x0]
00000000004ee4f0	str	x8, [x19, #0x50]
00000000004ee4f4	mov	x0, x19
00000000004ee4f8	mov	x1, x20
00000000004ee4fc	bl	__ZN16ScreenParametersaSERKS_
00000000004ee500	ldrb	w8, [x21, #0x229]
00000000004ee504	cbz	w8, 0x4ee6a4
00000000004ee508	ldr	x20, [x19, #0x50]
00000000004ee50c	ldrb	w8, [x21, #0x58]
00000000004ee510	tst	w8, #0x11111111
00000000004ee514	b.eq	0x4ee6bc
00000000004ee518	mov	w26, #0x0
00000000004ee51c	mov	w23, #0x0
00000000004ee520	ldr	w8, [x21, #0x58]
00000000004ee524	mov	w9, #0x801
00000000004ee528	and	w9, w8, w9
00000000004ee52c	mov	w10, #0x201
00000000004ee530	and	w10, w8, w10
00000000004ee534	cmp	w10, #0x200
00000000004ee538	mov	w10, #0x101
00000000004ee53c	and	w10, w8, w10
00000000004ee540	mov	w11, #0x100
00000000004ee544	ccmp	w10, w11, #0x4, ne
00000000004ee548	cset	w10, eq
00000000004ee54c	mov	w11, #0x2001
00000000004ee550	and	w11, w8, w11
00000000004ee554	cmp	w11, #0x2, lsl #12
00000000004ee558	cset	w11, eq
00000000004ee55c	mov	w12, #0x9
00000000004ee560	ands	w12, w8, w12
00000000004ee564	cset	w13, eq
00000000004ee568	orr	w11, w13, w11
00000000004ee56c	orr	w11, w11, w26
00000000004ee570	mov	w13, #0x4001
00000000004ee574	and	w13, w8, w13
00000000004ee578	cmp	w13, #0x4, lsl #12
00000000004ee57c	cset	w13, ne
00000000004ee580	eor	w11, w11, #0x1
00000000004ee584	and	w22, w11, w13
00000000004ee588	orr	w13, w10, w26
00000000004ee58c	orr	w13, w13, w23
00000000004ee590	mov	w14, #0x1
00000000004ee594	mov	w15, #0x401
00000000004ee598	and	w8, w8, w15
00000000004ee59c	cmp	w8, #0x400
00000000004ee5a0	cset	w8, eq
00000000004ee5a4	tst	w10, #0x1
00000000004ee5a8	csel	w8, w14, w8, ne
00000000004ee5ac	cmp	w12, #0x0
00000000004ee5b0	csel	w23, w14, w8, eq
00000000004ee5b4	cmp	w9, #0x800
00000000004ee5b8	cset	w24, eq
00000000004ee5bc	add	x21, x19, #0x180
00000000004ee5c0	and	w2, w11, #0x1
00000000004ee5c4	and	w25, w13, #0x1
00000000004ee5c8	adrp	x6, 1085 ; 0x92b000
00000000004ee5cc	add	x6, x6, #0xa4f ; literal pool for: "newStr"
00000000004ee5d0	mov	x0, x21
00000000004ee5d4	mov	x1, x20
00000000004ee5d8	mov	x3, x23
00000000004ee5dc	mov	x4, x25
00000000004ee5e0	mov	x5, x24
00000000004ee5e4	bl	__ZN14ccFormulaQuery18UseMolToMakeScreenERK20ccMoleculeOrReactionbbbbPKc
00000000004ee5e8	add	x19, x19, #0x58
00000000004ee5ec	adrp	x6, 1085 ; 0x92b000
00000000004ee5f0	add	x6, x6, #0xa56 ; literal pool for: "newRxn"
00000000004ee5f4	mov	x0, x19
00000000004ee5f8	mov	x1, x20
00000000004ee5fc	mov	x2, x22
00000000004ee600	mov	x3, x23
00000000004ee604	mov	x4, x25
00000000004ee608	mov	x5, x24
00000000004ee60c	bl	__ZN14ccFormulaQuery18UseMolToMakeScreenERK20ccMoleculeOrReactionbbbbPKc
00000000004ee610	tbnz	w26, #0x0, 0x4ee628
00000000004ee614	mov	x0, x20
00000000004ee618	mov	w1, #0xf0
00000000004ee61c	mov	w2, #0x0
00000000004ee620	bl	__ZNK20ccMoleculeOrReaction19ContainsAtomsOfTypeEib
00000000004ee624	cbz	w0, 0x4ee6a4
00000000004ee628	mov	w20, #0xdc
00000000004ee62c	sub	w8, w20, #0xe3
00000000004ee630	cmn	w8, #0x3
00000000004ee634	b.hi	0x4ee698
00000000004ee638	mov	x0, x21
00000000004ee63c	mov	x1, x20
00000000004ee640	mov	w2, #0x0
00000000004ee644	bl	__ZNK14ccFormulaQuery14ElementPresentEii
00000000004ee648	cbz	w0, 0x4ee668
00000000004ee64c	mov	x0, x21
00000000004ee650	mov	x1, x20
00000000004ee654	mov	w2, #0x0
00000000004ee658	mov	w3, #0x0
00000000004ee65c	mov	w4, #0x869f
00000000004ee660	movk	w4, #0x1, lsl #16
00000000004ee664	bl	__ZN14ccFormulaQuery8SetRangeEiiii
00000000004ee668	mov	x0, x19
00000000004ee66c	mov	x1, x20
00000000004ee670	mov	w2, #0x0
00000000004ee674	bl	__ZNK14ccFormulaQuery14ElementPresentEii
00000000004ee678	cbz	w0, 0x4ee698
00000000004ee67c	mov	x0, x19
00000000004ee680	mov	x1, x20
00000000004ee684	mov	w2, #0x0
00000000004ee688	mov	w3, #0x0
00000000004ee68c	mov	w4, #0x869f
00000000004ee690	movk	w4, #0x1, lsl #16
00000000004ee694	bl	__ZN14ccFormulaQuery8SetRangeEiiii
00000000004ee698	add	w20, w20, #0x1
00000000004ee69c	cmp	w20, #0xf6
00000000004ee6a0	b.ne	0x4ee62c
00000000004ee6a4	ldp	x29, x30, [sp, #0x40]
00000000004ee6a8	ldp	x20, x19, [sp, #0x30]
00000000004ee6ac	ldp	x22, x21, [sp, #0x20]
00000000004ee6b0	ldp	x24, x23, [sp, #0x10]
00000000004ee6b4	ldp	x26, x25, [sp], #0x50
00000000004ee6b8	ret
00000000004ee6bc	ldr	x8, [x20]
00000000004ee6c0	ldr	x8, [x8, #0xd0]
00000000004ee6c4	mov	x0, x20
00000000004ee6c8	mov	x1, #0x0
00000000004ee6cc	blr	x8
00000000004ee6d0	cbz	x0, 0x4ee518
00000000004ee6d4	mov	x22, x0
00000000004ee6d8	mov	w23, #0x0
00000000004ee6dc	mov	w26, #0x0
00000000004ee6e0	mov	x0, x22
00000000004ee6e4	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000004ee6e8	bl	__ZNK5ccVal21GetIndeterminateAtomsEv
00000000004ee6ec	ldr	w8, [x0, #0x50]
00000000004ee6f0	cmn	w8, #0x1
00000000004ee6f4	cset	w8, ne
00000000004ee6f8	orr	w23, w23, w8
00000000004ee6fc	mov	x0, x22
00000000004ee700	bl	__ZNK10ccMolecule5GetPDEv
00000000004ee704	ldr	w8, [x0, #0x650]
00000000004ee708	ldr	w9, [x0, #0xbd0]
00000000004ee70c	and	w8, w8, w9
00000000004ee710	cmn	w8, #0x1
00000000004ee714	cset	w8, ne
00000000004ee718	orr	w26, w26, w8
00000000004ee71c	ldr	x8, [x20]
00000000004ee720	ldr	x8, [x8, #0xd0]
00000000004ee724	mov	x0, x20
00000000004ee728	mov	x1, x22
00000000004ee72c	blr	x8
00000000004ee730	cbz	x0, 0x4ee520
00000000004ee734	mov	x22, x0
00000000004ee738	tbz	w23, #0x0, 0x4ee6e0
00000000004ee73c	b	0x4ee520
```

### `mstSearch_Imp::GetSearchTypeStr() const`

- **符号原名**：`__ZNK13mstSearch_Imp16GetSearchTypeStrEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
00000000004ef804	stp	x20, x19, [sp, #-0x20]!
00000000004ef808	stp	x29, x30, [sp, #0x10]
00000000004ef80c	add	x29, sp, #0x10
00000000004ef810	mov	x20, x0
00000000004ef814	mov	x19, x8
00000000004ef818	adrp	x1, 1084 ; 0x92b000
00000000004ef81c	add	x1, x1, #0xaf0 ; literal pool for: "Search "
00000000004ef820	mov	x0, x8
00000000004ef824	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004ef828	ldr	w8, [x20, #0x58]
00000000004ef82c	and	w9, w8, #0x3
00000000004ef830	cmp	w9, #0x2
00000000004ef834	b.ne	0x4ef84c
00000000004ef838	adrp	x1, 1084 ; 0x92b000
00000000004ef83c	add	x1, x1, #0xaf8 ; literal pool for: "similarity"
00000000004ef840	mov	x0, x19
00000000004ef844	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004ef848	ldr	w8, [x20, #0x58]
00000000004ef84c	mov	w9, #0x9
00000000004ef850	tst	w8, w9
00000000004ef854	b.eq	0x4ef88c
00000000004ef858	ldrb	w8, [x19, #0x17]
00000000004ef85c	sxtb	w9, w8
00000000004ef860	ldr	x10, [x19, #0x8]
00000000004ef864	cmp	w9, #0x0
00000000004ef868	csel	x8, x10, x8, lt
00000000004ef86c	cbz	x8, 0x4ef880
00000000004ef870	adrp	x1, 1076 ; 0x923000
00000000004ef874	add	x1, x1, #0x965 ; literal pool for: " / "
00000000004ef878	mov	x0, x19
00000000004ef87c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004ef880	adrp	x1, 1084 ; 0x92b000
00000000004ef884	add	x1, x1, #0xb03 ; literal pool for: "structure"
00000000004ef888	b	0x4ef8c4
00000000004ef88c	ldrb	w8, [x20, #0x220]
00000000004ef890	cbz	w8, 0x4ef8cc
00000000004ef894	ldrb	w8, [x19, #0x17]
00000000004ef898	sxtb	w9, w8
00000000004ef89c	ldr	x10, [x19, #0x8]
00000000004ef8a0	cmp	w9, #0x0
00000000004ef8a4	csel	x8, x10, x8, lt
00000000004ef8a8	cbz	x8, 0x4ef8bc
00000000004ef8ac	adrp	x1, 1076 ; 0x923000
00000000004ef8b0	add	x1, x1, #0x965 ; literal pool for: " / "
00000000004ef8b4	mov	x0, x19
00000000004ef8b8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004ef8bc	adrp	x1, 1084 ; 0x92b000
00000000004ef8c0	add	x1, x1, #0xb0d ; literal pool for: "substructure"
00000000004ef8c4	mov	x0, x19
00000000004ef8c8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004ef8cc	ldrb	w8, [x20, #0x221]
00000000004ef8d0	cbz	w8, 0x4ef90c
00000000004ef8d4	ldrb	w8, [x19, #0x17]
00000000004ef8d8	sxtb	w9, w8
00000000004ef8dc	ldr	x10, [x19, #0x8]
00000000004ef8e0	cmp	w9, #0x0
00000000004ef8e4	csel	x8, x10, x8, lt
00000000004ef8e8	cbz	x8, 0x4ef8fc
00000000004ef8ec	adrp	x1, 1076 ; 0x923000
00000000004ef8f0	add	x1, x1, #0x965 ; literal pool for: " / "
00000000004ef8f4	mov	x0, x19
00000000004ef8f8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004ef8fc	adrp	x1, 1084 ; 0x92b000
00000000004ef900	add	x1, x1, #0xb1a ; literal pool for: "formula"
00000000004ef904	mov	x0, x19
00000000004ef908	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004ef90c	ldrb	w8, [x20, #0x222]
00000000004ef910	cbz	w8, 0x4ef94c
00000000004ef914	ldrb	w8, [x19, #0x17]
00000000004ef918	sxtb	w9, w8
00000000004ef91c	ldr	x10, [x19, #0x8]
00000000004ef920	cmp	w9, #0x0
00000000004ef924	csel	x8, x10, x8, lt
00000000004ef928	cbz	x8, 0x4ef93c
00000000004ef92c	adrp	x1, 1076 ; 0x923000
00000000004ef930	add	x1, x1, #0x965 ; literal pool for: " / "
00000000004ef934	mov	x0, x19
00000000004ef938	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004ef93c	adrp	x1, 1084 ; 0x92b000
00000000004ef940	add	x1, x1, #0xb22 ; literal pool for: "mol weight"
00000000004ef944	mov	x0, x19
00000000004ef948	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004ef94c	ldp	x29, x30, [sp, #0x10]
00000000004ef950	ldp	x20, x19, [sp], #0x20
00000000004ef954	ret
00000000004ef958	mov	x20, x0
00000000004ef95c	ldrsb	w8, [x19, #0x17]
00000000004ef960	tbz	w8, #0x1f, 0x4ef96c
00000000004ef964	ldr	x0, [x19]
00000000004ef968	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ef96c	mov	x0, x20
00000000004ef970	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::GetVersionedManifold(ScreenParameters const&) const`

- **符号原名**：`__ZNK13mstSearch_Imp20GetVersionedManifoldERK16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000004ee004	sub	sp, sp, #0xd0
00000000004ee008	stp	x24, x23, [sp, #0x90]
00000000004ee00c	stp	x22, x21, [sp, #0xa0]
00000000004ee010	stp	x20, x19, [sp, #0xb0]
00000000004ee014	stp	x29, x30, [sp, #0xc0]
00000000004ee018	add	x29, sp, #0xc0
00000000004ee01c	mov	x20, x1
00000000004ee020	mov	x21, x0
00000000004ee024	add	x19, x0, #0x230
00000000004ee028	mov	x0, x19
00000000004ee02c	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersNS_6vectorI21mstOneQueryInManifoldNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE4findIS2_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000004ee030	mov	x22, x0
00000000004ee034	add	x8, x21, #0x238
00000000004ee038	cmp	x8, x0
00000000004ee03c	b.ne	0x4ee114
00000000004ee040	mov	x0, x21
00000000004ee044	mov	w1, #0x0
00000000004ee048	mov	x2, x20
00000000004ee04c	bl	__ZNK11ccAbasQuery16GetManifoldQueryEiPK16ScreenParameters
00000000004ee050	ldrb	w8, [x21, #0x220]
00000000004ee054	cbz	w8, 0x4ee068
00000000004ee058	add	x0, x21, #0x8
00000000004ee05c	bl	__ZNK15ccQueryManifold13NumInManifoldEv
00000000004ee060	sxtw	x1, w0
00000000004ee064	b	0x4ee06c
00000000004ee068	mov	x1, #0x0
00000000004ee06c	sub	x0, x29, #0x50
00000000004ee070	bl	__ZNSt3__16vectorI21mstOneQueryInManifoldNS_9allocatorIS1_EEEC2Em
00000000004ee074	mov	x24, #0x0
00000000004ee078	mov	x22, #0x0
00000000004ee07c	add	x23, x21, #0x8
00000000004ee080	ldrb	w8, [x21, #0x220]
00000000004ee084	cbz	w8, 0x4ee094
00000000004ee088	mov	x0, x23
00000000004ee08c	bl	__ZNK15ccQueryManifold13NumInManifoldEv
00000000004ee090	b	0x4ee098
00000000004ee094	mov	w0, #0x0
00000000004ee098	cmp	x22, w0, sxtw
00000000004ee09c	b.ge	0x4ee0c4
00000000004ee0a0	ldur	x8, [x29, #-0x50]
00000000004ee0a4	add	x1, x8, x24
00000000004ee0a8	mov	x0, x21
00000000004ee0ac	mov	x2, x20
00000000004ee0b0	mov	x3, x22
00000000004ee0b4	bl	__ZNK13mstSearch_Imp23CreateAuxMfAndMwScreensER21mstOneQueryInManifoldRK16ScreenParametersi
00000000004ee0b8	add	x22, x22, #0x1
00000000004ee0bc	add	x24, x24, #0x2b0
00000000004ee0c0	b	0x4ee080
00000000004ee0c4	add	x0, sp, #0x8
00000000004ee0c8	sub	x2, x29, #0x50
00000000004ee0cc	mov	x1, x20
00000000004ee0d0	bl	__ZNSt3__14pairI16ScreenParametersNS_6vectorI21mstOneQueryInManifoldNS_9allocatorIS3_EEEEEC2B8ue170006IRKS1_RS6_LPv0EEEOT_OT0_
00000000004ee0d4	add	x20, sp, #0x8
00000000004ee0d8	add	x1, sp, #0x8
00000000004ee0dc	add	x2, sp, #0x8
00000000004ee0e0	mov	x0, x19
00000000004ee0e4	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersNS_6vectorI21mstOneQueryInManifoldNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS2_JNS_4pairIS2_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004ee0e8	mov	x22, x0
00000000004ee0ec	add	x8, x20, #0x50
00000000004ee0f0	stur	x8, [x29, #-0x38]
00000000004ee0f4	sub	x0, x29, #0x38
00000000004ee0f8	bl	__ZNSt3__16vectorI21mstOneQueryInManifoldNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004ee0fc	add	x0, sp, #0x8
00000000004ee100	bl	__ZN16ScreenParametersD1Ev
00000000004ee104	sub	x8, x29, #0x50
00000000004ee108	str	x8, [sp, #0x8]
00000000004ee10c	add	x0, sp, #0x8
00000000004ee110	bl	__ZNSt3__16vectorI21mstOneQueryInManifoldNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004ee114	add	x0, x22, #0x70
00000000004ee118	ldp	x29, x30, [sp, #0xc0]
00000000004ee11c	ldp	x20, x19, [sp, #0xb0]
00000000004ee120	ldp	x22, x21, [sp, #0xa0]
00000000004ee124	ldp	x24, x23, [sp, #0x90]
00000000004ee128	add	sp, sp, #0xd0
00000000004ee12c	ret
00000000004ee130	mov	x19, x0
00000000004ee134	add	x0, sp, #0x8
00000000004ee138	bl	__ZNSt3__14pairI16ScreenParametersNS_6vectorI21mstOneQueryInManifoldNS_9allocatorIS3_EEEEED1Ev
00000000004ee13c	b	0x4ee14c
00000000004ee140	b	0x4ee148
00000000004ee144	b	0x4ee148
00000000004ee148	mov	x19, x0
00000000004ee14c	sub	x8, x29, #0x50
00000000004ee150	str	x8, [sp, #0x8]
00000000004ee154	add	x0, sp, #0x8
00000000004ee158	bl	__ZNSt3__16vectorI21mstOneQueryInManifoldNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004ee15c	mov	x0, x19
00000000004ee160	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::mstSearch_Imp()`

- **符号原名**：`__ZN13mstSearch_ImpC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000004ed98c	sub	sp, sp, #0x50
00000000004ed990	stp	x22, x21, [sp, #0x20]
00000000004ed994	stp	x20, x19, [sp, #0x30]
00000000004ed998	stp	x29, x30, [sp, #0x40]
00000000004ed99c	add	x29, sp, #0x40
00000000004ed9a0	mov	x19, x0
00000000004ed9a4	bl	__ZN11ccAbasQueryC1Ev
00000000004ed9a8	mov	x0, sp
00000000004ed9ac	mov	w1, #0x0
00000000004ed9b0	bl	__ZN15ccSearchOptionsC2Eb
00000000004ed9b4	add	x20, x19, #0x1c0
00000000004ed9b8	mov	x1, sp
00000000004ed9bc	mov	x0, x20
00000000004ed9c0	mov	x2, #0x0
00000000004ed9c4	mov	w3, #0x0
00000000004ed9c8	mov	x4, #0x0
00000000004ed9cc	mov	x5, #0x0
00000000004ed9d0	bl	__ZN8MolQueryC1ERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnershipPKcS8_
00000000004ed9d4	strh	wzr, [x19, #0x220]
00000000004ed9d8	strb	wzr, [x19, #0x222]
00000000004ed9dc	add	x8, x19, #0x224
00000000004ed9e0	add	x22, x19, #0x238
00000000004ed9e4	str	xzr, [x19, #0x240]
00000000004ed9e8	str	xzr, [x19, #0x238]
00000000004ed9ec	strh	wzr, [x19, #0x22c]
00000000004ed9f0	str	xzr, [x8]
00000000004ed9f4	add	x21, x19, #0x248
00000000004ed9f8	str	x22, [x19, #0x230]
00000000004ed9fc	mov	x0, x21
00000000004eda00	bl	__ZN14ccFormulaQueryC1Ev
00000000004eda04	strb	wzr, [x19, #0x370]
00000000004eda08	add	x8, x19, #0x378
00000000004eda0c	strb	wzr, [x19, #0x388]
00000000004eda10	movi.2d	v0, #0000000000000000
00000000004eda14	str	q0, [x8]
00000000004eda18	add	x0, x19, #0x398
00000000004eda1c	str	wzr, [x19, #0x390]
00000000004eda20	strh	wzr, [x19, #0x394]
00000000004eda24	bl	__ZN8ccObjectC2Ev
00000000004eda28	adrp	x8, 1245 ; 0x9ca000
00000000004eda2c	add	x8, x8, #0xd70
00000000004eda30	str	x8, [x19, #0x398]
00000000004eda34	strb	wzr, [x19, #0x3c4]
00000000004eda38	stur	xzr, [x0, #0x14]
00000000004eda3c	stur	xzr, [x0, #0x24]
00000000004eda40	stur	xzr, [x0, #0x1c]
00000000004eda44	str	xzr, [x19, #0x3d0]
00000000004eda48	str	xzr, [x19, #0x3c8]
00000000004eda4c	str	wzr, [x19, #0x3d8]
00000000004eda50	adrp	x8, 1245 ; 0x9ca000
00000000004eda54	add	x8, x8, #0xdd8
00000000004eda58	add	x8, x8, #0x10
00000000004eda5c	str	x8, [x19, #0x3e0]
00000000004eda60	str	wzr, [x19, #0x3e8]
00000000004eda64	movi.2d	v0, #0000000000000000
00000000004eda68	stp	q0, q0, [x19, #0x3f0]
00000000004eda6c	str	q0, [x19, #0x410]
00000000004eda70	str	q0, [x19, #0x420]
00000000004eda74	str	q0, [x19, #0x430]
00000000004eda78	mov	x0, x19
00000000004eda7c	ldp	x29, x30, [sp, #0x40]
00000000004eda80	ldp	x20, x19, [sp, #0x30]
00000000004eda84	ldp	x22, x21, [sp, #0x20]
00000000004eda88	add	sp, sp, #0x50
00000000004eda8c	ret
00000000004eda90	mov	x8, x21
00000000004eda94	mov	x21, x0
00000000004eda98	mov	x0, x8
00000000004eda9c	bl	__ZN14ccFormulaQueryD1Ev
00000000004edaa0	b	0x4edaa8
00000000004edaa4	mov	x21, x0
00000000004edaa8	add	x0, x19, #0x230
00000000004edaac	ldr	x1, [x22]
00000000004edab0	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersNS_6vectorI21mstOneQueryInManifoldNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004edab4	mov	x0, x20
00000000004edab8	bl	__ZN8MolQueryD1Ev
00000000004edabc	b	0x4edac4
00000000004edac0	mov	x21, x0
00000000004edac4	mov	x0, x19
00000000004edac8	bl	__ZN11ccAbasQueryD1Ev
00000000004edacc	mov	x0, x21
00000000004edad0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::MolKey_Fmla_Struct(mstOneQueryInManifold const&, unsigned int, MolKey const&, bool, bool&)`

- **符号原名**：`__ZN13mstSearch_Imp18MolKey_Fmla_StructERK21mstOneQueryInManifoldjRK6MolKeybRb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000004ef620	sub	sp, sp, #0x50
00000000004ef624	stp	x24, x23, [sp, #0x10]
00000000004ef628	stp	x22, x21, [sp, #0x20]
00000000004ef62c	stp	x20, x19, [sp, #0x30]
00000000004ef630	stp	x29, x30, [sp, #0x40]
00000000004ef634	add	x29, sp, #0x40
00000000004ef638	strb	wzr, [x5]
00000000004ef63c	ldrb	w8, [x0, #0x229]
00000000004ef640	cbz	w8, 0x4ef704
00000000004ef644	mov	x21, x3
00000000004ef648	mov	x22, x2
00000000004ef64c	mov	x20, x1
00000000004ef650	mov	x19, x0
00000000004ef654	cmp	w4, #0x0
00000000004ef658	mov	w8, #0x180
00000000004ef65c	mov	w9, #0x58
00000000004ef660	csel	x8, x9, x8, ne
00000000004ef664	add	x23, x1, x8
00000000004ef668	ldr	x0, [x0, #0x430]
00000000004ef66c	ldr	x8, [x0]
00000000004ef670	ldr	x8, [x8, #0x70]
00000000004ef674	blr	x8
00000000004ef678	cmp	w0, #0x26
00000000004ef67c	cset	w24, lo
00000000004ef680	ldr	x0, [x19, #0x430]
00000000004ef684	ldr	x8, [x0]
00000000004ef688	ldr	x8, [x8, #0x70]
00000000004ef68c	blr	x8
00000000004ef690	cmp	w0, #0x42
00000000004ef694	cset	w3, lo
00000000004ef698	ldr	w8, [x19, #0x58]
00000000004ef69c	mov	w9, #0x801
00000000004ef6a0	and	w8, w8, w9
00000000004ef6a4	cmp	w8, #0x800
00000000004ef6a8	cset	w4, eq
00000000004ef6ac	add	x5, sp, #0xf
00000000004ef6b0	mov	x0, x23
00000000004ef6b4	mov	x1, x22
00000000004ef6b8	mov	x2, x24
00000000004ef6bc	bl	__ZN6MolKey13ScreenByMFKeyERK14ccFormulaQueryjbbbPb
00000000004ef6c0	tbnz	w0, #0x0, 0x4ef6e4
00000000004ef6c4	ldrb	w8, [sp, #0xf]
00000000004ef6c8	tbnz	w8, #0x0, 0x4ef6e4
00000000004ef6cc	ldr	w8, [x19, #0x3cc]
00000000004ef6d0	add	w8, w8, #0x1
00000000004ef6d4	str	w8, [x19, #0x3cc]
00000000004ef6d8	adrp	x1, 1084 ; 0x92b000
00000000004ef6dc	add	x1, x1, #0xae0 ; literal pool for: "MF scrn"
00000000004ef6e0	b	0x4ef720
00000000004ef6e4	ldrh	w9, [x20, #0x2a8]
00000000004ef6e8	cbz	w9, 0x4ef704
00000000004ef6ec	ldrh	w8, [x21, #0x10]
00000000004ef6f0	cmp	w8, w9
00000000004ef6f4	b.lo	0x4ef70c
00000000004ef6f8	ldrh	w9, [x20, #0x2aa]
00000000004ef6fc	cmp	w8, w9
00000000004ef700	b.hi	0x4ef70c
00000000004ef704	mov	w0, #0x0
00000000004ef708	b	0x4ef72c
00000000004ef70c	ldr	w8, [x19, #0x3d0]
00000000004ef710	add	w8, w8, #0x1
00000000004ef714	str	w8, [x19, #0x3d0]
00000000004ef718	adrp	x1, 1084 ; 0x92b000
00000000004ef71c	add	x1, x1, #0xae8 ; literal pool for: "MW scrn"
00000000004ef720	mov	x0, x19
00000000004ef724	bl	__ZN13mstSearch_Imp9LogNonHitEPKc
00000000004ef728	mov	w0, #-0x1
00000000004ef72c	ldp	x29, x30, [sp, #0x40]
00000000004ef730	ldp	x20, x19, [sp, #0x30]
00000000004ef734	ldp	x22, x21, [sp, #0x20]
00000000004ef738	ldp	x24, x23, [sp, #0x10]
00000000004ef73c	add	sp, sp, #0x50
00000000004ef740	ret
```

### `mstSearch_Imp::PrepMolwtMatch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13mstSearch_Imp14PrepMolwtMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000004ee254	sub	sp, sp, #0x40
00000000004ee258	stp	x20, x19, [sp, #0x20]
00000000004ee25c	stp	x29, x30, [sp, #0x30]
00000000004ee260	add	x29, sp, #0x30
00000000004ee264	mov	x20, x1
00000000004ee268	mov	x19, x0
00000000004ee26c	ldrb	w8, [x1, #0x17]
00000000004ee270	sxtb	w9, w8
00000000004ee274	ldr	x10, [x1, #0x8]
00000000004ee278	cmp	w9, #0x0
00000000004ee27c	csel	x8, x10, x8, lt
00000000004ee280	cbnz	x8, 0x4ee2b4
00000000004ee284	adrp	x1, 1063 ; 0x915000
00000000004ee288	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004ee28c	add	x0, sp, #0x8
00000000004ee290	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004ee294	add	x1, sp, #0x8
00000000004ee298	mov	w0, #0xb71
00000000004ee29c	mov	w2, #0x0
00000000004ee2a0	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000004ee2a4	ldrsb	w8, [sp, #0x1f]
00000000004ee2a8	tbz	w8, #0x1f, 0x4ee2b4
00000000004ee2ac	ldr	x0, [sp, #0x8]
00000000004ee2b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ee2b4	add	x0, x19, #0x378
00000000004ee2b8	mov	x1, x20
00000000004ee2bc	bl	__ZN23ccMolecularWeightScreen9ConstructERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004ee2c0	tbnz	w0, #0x0, 0x4ee2d4
00000000004ee2c4	mov	w0, #0xb78
00000000004ee2c8	mov	x1, x20
00000000004ee2cc	mov	w2, #0x0
00000000004ee2d0	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000004ee2d4	ldrb	w8, [x19, #0x388]
00000000004ee2d8	cbz	w8, 0x4ee2e8
00000000004ee2dc	mov	w8, #0x1
00000000004ee2e0	strb	w8, [x19, #0x22d]
00000000004ee2e4	b	0x4ee31c
00000000004ee2e8	ldr	d0, [x19, #0x380]
00000000004ee2ec	adrp	x8, 1145 ; 0x967000
00000000004ee2f0	ldr	d1, [x8, #0xca8]
00000000004ee2f4	fmin	d0, d0, d1
00000000004ee2f8	ldr	d1, [x19, #0x378]
00000000004ee2fc	fcvtzs	w8, d1
00000000004ee300	fcvtzs	w9, d0
00000000004ee304	strh	w8, [x19, #0x390]
00000000004ee308	add	w8, w9, #0x1
00000000004ee30c	mov	w10, #0xffff
00000000004ee310	cmp	w8, w10
00000000004ee314	csinc	w8, w10, w9, hs
00000000004ee318	strh	w8, [x19, #0x392]
00000000004ee31c	ldp	x29, x30, [sp, #0x30]
00000000004ee320	ldp	x20, x19, [sp, #0x20]
00000000004ee324	add	sp, sp, #0x40
00000000004ee328	ret
00000000004ee32c	mov	x19, x0
00000000004ee330	ldrsb	w8, [sp, #0x1f]
00000000004ee334	tbz	w8, #0x1f, 0x4ee340
00000000004ee338	ldr	x0, [sp, #0x8]
00000000004ee33c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ee340	mov	x0, x19
00000000004ee344	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::PrepFmlaMatch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13mstSearch_Imp13PrepFmlaMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000004ee164	sub	sp, sp, #0x40
00000000004ee168	stp	x20, x19, [sp, #0x20]
00000000004ee16c	stp	x29, x30, [sp, #0x30]
00000000004ee170	add	x29, sp, #0x30
00000000004ee174	mov	x19, x1
00000000004ee178	mov	x20, x0
00000000004ee17c	ldrb	w8, [x1, #0x17]
00000000004ee180	sxtb	w9, w8
00000000004ee184	ldr	x10, [x1, #0x8]
00000000004ee188	cmp	w9, #0x0
00000000004ee18c	csel	x9, x10, x8, lt
00000000004ee190	cbz	x9, 0x4ee1a8
00000000004ee194	tbnz	w8, #0x7, 0x4ee1e0
00000000004ee198	mov	x9, x19
00000000004ee19c	cmp	w8, #0x1
00000000004ee1a0	b.eq	0x4ee1f0
00000000004ee1a4	b	0x4ee218
00000000004ee1a8	adrp	x1, 1063 ; 0x915000
00000000004ee1ac	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004ee1b0	add	x0, sp, #0x8
00000000004ee1b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004ee1b8	add	x1, sp, #0x8
00000000004ee1bc	mov	w0, #0xb71
00000000004ee1c0	mov	w2, #0x0
00000000004ee1c4	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000004ee1c8	ldrsb	w8, [sp, #0x1f]
00000000004ee1cc	tbz	w8, #0x1f, 0x4ee1d8
00000000004ee1d0	ldr	x0, [sp, #0x8]
00000000004ee1d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ee1d8	ldrb	w8, [x19, #0x17]
00000000004ee1dc	tbz	w8, #0x7, 0x4ee198
00000000004ee1e0	ldr	x9, [x19, #0x8]
00000000004ee1e4	cmp	x9, #0x1
00000000004ee1e8	b.ne	0x4ee208
00000000004ee1ec	ldr	x9, [x19]
00000000004ee1f0	ldrb	w9, [x9]
00000000004ee1f4	cmp	w9, #0x3d
00000000004ee1f8	b.ne	0x4ee208
00000000004ee1fc	mov	w8, #0x1
00000000004ee200	strb	w8, [x20, #0x22d]
00000000004ee204	b	0x4ee228
00000000004ee208	sxtb	w8, w8
00000000004ee20c	ldr	x9, [x19]
00000000004ee210	cmp	w8, #0x0
00000000004ee214	csel	x19, x9, x19, lt
00000000004ee218	add	x0, x20, #0x248
00000000004ee21c	mov	x1, x19
00000000004ee220	mov	w2, #0x20
00000000004ee224	bl	__ZN14ccFormulaQuery14UseQueryStringEPKcPP5ccErr
00000000004ee228	ldp	x29, x30, [sp, #0x30]
00000000004ee22c	ldp	x20, x19, [sp, #0x20]
00000000004ee230	add	sp, sp, #0x40
00000000004ee234	ret
00000000004ee238	mov	x19, x0
00000000004ee23c	ldrsb	w8, [sp, #0x1f]
00000000004ee240	tbz	w8, #0x1f, 0x4ee24c
00000000004ee244	ldr	x0, [sp, #0x8]
00000000004ee248	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ee24c	mov	x0, x19
00000000004ee250	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::DumpMstQueryToDiskFile() const`

- **符号原名**：`__ZNK13mstSearch_Imp22DumpMstQueryToDiskFileEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
00000000004ee348	sub	sp, sp, #0xc0
00000000004ee34c	stp	x20, x19, [sp, #0xa0]
00000000004ee350	stp	x29, x30, [sp, #0xb0]
00000000004ee354	add	x29, sp, #0xb0
00000000004ee358	adrp	x8, 1287 ; 0x9f5000
00000000004ee35c	add	x8, x8, #0xcf8
00000000004ee360	ldrb	w8, [x8, #0x1]
00000000004ee364	tbnz	w8, #0x2, 0x4ee3dc
00000000004ee368	mov	x20, x0
00000000004ee36c	stp	xzr, xzr, [x29, #-0x28]
00000000004ee370	stur	xzr, [x29, #-0x18]
00000000004ee374	adrp	x0, 1063 ; 0x915000
00000000004ee378	add	x0, x0, #0xb7e ; literal pool for: "MolQuery"
00000000004ee37c	sub	x1, x29, #0x28
00000000004ee380	mov	x2, #0x0
00000000004ee384	bl	__Z19GetDumpOutputStreamPKcRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES0_
00000000004ee388	mov	x19, x0
00000000004ee38c	tbz	w0, #0x0, 0x4ee3c8
00000000004ee390	ldursb	w8, [x29, #-0x11]
00000000004ee394	ldur	x9, [x29, #-0x28]
00000000004ee398	cmp	w8, #0x0
00000000004ee39c	sub	x8, x29, #0x28
00000000004ee3a0	csel	x2, x9, x8, lt
00000000004ee3a4	adrp	x1, 1287 ; 0x9f5000
00000000004ee3a8	add	x1, x1, #0x968
00000000004ee3ac	add	x0, sp, #0x8
00000000004ee3b0	mov	w3, #0x1
00000000004ee3b4	bl	__ZN14ccDivertOutputC1ER8ccOutputPKcNS0_10AppendModeE
00000000004ee3b8	mov	x0, x20
00000000004ee3bc	bl	__ZNK13mstSearch_Imp19DumpMstQueryToCcOutEv
00000000004ee3c0	add	x0, sp, #0x8
00000000004ee3c4	bl	__ZN14ccDivertOutputD1Ev
00000000004ee3c8	ldursb	w8, [x29, #-0x11]
00000000004ee3cc	tbz	w8, #0x1f, 0x4ee3e0
00000000004ee3d0	ldur	x0, [x29, #-0x28]
00000000004ee3d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ee3d8	b	0x4ee3e0
00000000004ee3dc	mov	w19, #0x0
00000000004ee3e0	mov	x0, x19
00000000004ee3e4	ldp	x29, x30, [sp, #0xb0]
00000000004ee3e8	ldp	x20, x19, [sp, #0xa0]
00000000004ee3ec	add	sp, sp, #0xc0
00000000004ee3f0	ret
00000000004ee3f4	mov	x19, x0
00000000004ee3f8	add	x0, sp, #0x8
00000000004ee3fc	bl	__ZN14ccDivertOutputD1Ev
00000000004ee400	b	0x4ee40c
00000000004ee404	b	0x4ee408
00000000004ee408	mov	x19, x0
00000000004ee40c	ldursb	w8, [x29, #-0x11]
00000000004ee410	tbz	w8, #0x1f, 0x4ee41c
00000000004ee414	ldur	x0, [x29, #-0x28]
00000000004ee418	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ee41c	mov	x0, x19
00000000004ee420	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::MolStg_Fmla_Textual()`

- **符号原名**：`__ZN13mstSearch_Imp19MolStg_Fmla_TextualEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000004ef554	sub	sp, sp, #0x120
00000000004ef558	stp	x28, x27, [sp, #0xf0]
00000000004ef55c	stp	x20, x19, [sp, #0x100]
00000000004ef560	stp	x29, x30, [sp, #0x110]
00000000004ef564	add	x29, sp, #0x110
00000000004ef568	ldrb	w8, [x0, #0x395]
00000000004ef56c	cbz	w8, 0x4ef5d4
00000000004ef570	mov	x19, x0
00000000004ef574	mov	x0, sp
00000000004ef578	bl	__ZN9ccFormulaC1Ev
00000000004ef57c	ldr	x0, [x19, #0x428]
00000000004ef580	mov	x1, sp
00000000004ef584	bl	__ZNK16ccAbasTargetInfo11MakeFormulaER9ccFormula
00000000004ef588	ldr	w20, [x19, #0x58]
00000000004ef58c	ldr	x0, [x19, #0x430]
00000000004ef590	ldr	x8, [x0]
00000000004ef594	ldr	x8, [x8, #0x70]
00000000004ef598	blr	x8
00000000004ef59c	mov	w8, #0x801
00000000004ef5a0	and	w8, w20, w8
00000000004ef5a4	cmp	w8, #0x800
00000000004ef5a8	cset	w2, eq
00000000004ef5ac	add	x8, x19, #0x248
00000000004ef5b0	cmp	w0, #0x25
00000000004ef5b4	cset	w3, hi
00000000004ef5b8	mov	x1, sp
00000000004ef5bc	mov	x0, x8
00000000004ef5c0	bl	__ZNK14ccFormulaQuery15CompareFormulaeERK9ccFormulabb
00000000004ef5c4	mov	x19, x0
00000000004ef5c8	mov	x0, sp
00000000004ef5cc	bl	__ZN9ccFormulaD1Ev
00000000004ef5d0	b	0x4ef5d8
00000000004ef5d4	mov	w19, #0x1
00000000004ef5d8	mov	x0, x19
00000000004ef5dc	ldp	x29, x30, [sp, #0x110]
00000000004ef5e0	ldp	x20, x19, [sp, #0x100]
00000000004ef5e4	ldp	x28, x27, [sp, #0xf0]
00000000004ef5e8	add	sp, sp, #0x120
00000000004ef5ec	ret
00000000004ef5f0	mov	x19, x0
00000000004ef5f4	mov	x0, sp
00000000004ef5f8	bl	__ZN9ccFormulaD1Ev
00000000004ef5fc	mov	x0, x19
00000000004ef600	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::PrepMolwtQuery(char const*, double*, double*)`

- **符号原名**：`__ZN13mstSearch_Imp14PrepMolwtQueryEPKcPdS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000004ee424	sub	sp, sp, #0x60
00000000004ee428	stp	x22, x21, [sp, #0x30]
00000000004ee42c	stp	x20, x19, [sp, #0x40]
00000000004ee430	stp	x29, x30, [sp, #0x50]
00000000004ee434	add	x29, sp, #0x50
00000000004ee438	mov	x19, x2
00000000004ee43c	mov	x20, x1
00000000004ee440	mov	x1, x0
00000000004ee444	stp	xzr, xzr, [sp, #0x18]
00000000004ee448	strb	wzr, [sp, #0x28]
00000000004ee44c	mov	x0, sp
00000000004ee450	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004ee454	add	x0, sp, #0x18
00000000004ee458	mov	x1, sp
00000000004ee45c	bl	__ZN23ccMolecularWeightScreen9ConstructERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004ee460	mov	x21, x0
00000000004ee464	ldrsb	w8, [sp, #0x17]
00000000004ee468	tbnz	w8, #0x1f, 0x4ee494
00000000004ee46c	tbz	w21, #0x0, 0x4ee47c
00000000004ee470	ldp	d0, d1, [sp, #0x18]
00000000004ee474	str	d0, [x20]
00000000004ee478	str	d1, [x19]
00000000004ee47c	mov	x0, x21
00000000004ee480	ldp	x29, x30, [sp, #0x50]
00000000004ee484	ldp	x20, x19, [sp, #0x40]
00000000004ee488	ldp	x22, x21, [sp, #0x30]
00000000004ee48c	add	sp, sp, #0x60
00000000004ee490	ret
00000000004ee494	ldr	x0, [sp]
00000000004ee498	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ee49c	tbnz	w21, #0x0, 0x4ee470
00000000004ee4a0	b	0x4ee47c
00000000004ee4a4	mov	x19, x0
00000000004ee4a8	ldrsb	w8, [sp, #0x17]
00000000004ee4ac	tbz	w8, #0x1f, 0x4ee4b8
00000000004ee4b0	ldr	x0, [sp]
00000000004ee4b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ee4b8	mov	x0, x19
00000000004ee4bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::MolStg_Molwt_Textual()`

- **符号原名**：`__ZN13mstSearch_Imp20MolStg_Molwt_TextualEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000004ef4bc	sub	sp, sp, #0x110
00000000004ef4c0	stp	x20, x19, [sp, #0xf0]
00000000004ef4c4	stp	x29, x30, [sp, #0x100]
00000000004ef4c8	add	x29, sp, #0x100
00000000004ef4cc	ldrb	w8, [x0, #0x394]
00000000004ef4d0	cbz	w8, 0x4ef50c
00000000004ef4d4	mov	x19, x0
00000000004ef4d8	mov	x0, sp
00000000004ef4dc	bl	__ZN9ccFormulaC1Ev
00000000004ef4e0	ldr	x0, [x19, #0x428]
00000000004ef4e4	mov	x1, sp
00000000004ef4e8	bl	__ZNK16ccAbasTargetInfo11MakeFormulaER9ccFormula
00000000004ef4ec	mov	x0, sp
00000000004ef4f0	bl	__ZNK2cs19csFormulaProperties12GetMolWeightEv
00000000004ef4f4	ldr	d0, [x0]
00000000004ef4f8	ldr	d1, [x19, #0x378]
00000000004ef4fc	fcmp	d0, d1
00000000004ef500	b.ge	0x4ef514
00000000004ef504	mov	w19, #0x0
00000000004ef508	b	0x4ef520
00000000004ef50c	mov	w19, #0x1
00000000004ef510	b	0x4ef528
00000000004ef514	ldr	d1, [x19, #0x380]
00000000004ef518	fcmp	d0, d1
00000000004ef51c	cset	w19, ls
00000000004ef520	mov	x0, sp
00000000004ef524	bl	__ZN9ccFormulaD1Ev
00000000004ef528	mov	x0, x19
00000000004ef52c	ldp	x29, x30, [sp, #0x100]
00000000004ef530	ldp	x20, x19, [sp, #0xf0]
00000000004ef534	add	sp, sp, #0x110
00000000004ef538	ret
00000000004ef53c	b	0x4ef540
00000000004ef540	mov	x19, x0
00000000004ef544	mov	x0, sp
00000000004ef548	bl	__ZN9ccFormulaD1Ev
00000000004ef54c	mov	x0, x19
00000000004ef550	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::IsValidHit(int, bool*)`

- **符号原名**：`__ZN13mstSearch_Imp10IsValidHitEiPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000004eeb90	stp	x22, x21, [sp, #-0x30]!
00000000004eeb94	stp	x20, x19, [sp, #0x10]
00000000004eeb98	stp	x29, x30, [sp, #0x20]
00000000004eeb9c	add	x29, sp, #0x20
00000000004eeba0	mov	x21, x2
00000000004eeba4	mov	x20, x1
00000000004eeba8	mov	x19, x0
00000000004eebac	strb	wzr, [x2]
00000000004eebb0	ldr	x0, [x0, #0x430]
00000000004eebb4	ldr	w2, [x19, #0x224]
00000000004eebb8	bl	__ZNK9MolDB_Mst6GetKeyEi11mstFileType
00000000004eebbc	cbz	x0, 0x4eec0c
00000000004eebc0	mov	x22, x0
00000000004eebc4	ldrb	w8, [x19, #0x220]
00000000004eebc8	cbz	w8, 0x4eebd8
00000000004eebcc	mov	x0, x19
00000000004eebd0	mov	x1, x20
00000000004eebd4	bl	__ZN11ccAbasQuery23StartNewTargetFromDepotEi
00000000004eebd8	str	x22, [x19, #0x420]
00000000004eebdc	ldr	w8, [x19, #0x3ac]
00000000004eebe0	add	w8, w8, #0x1
00000000004eebe4	str	w8, [x19, #0x3ac]
00000000004eebe8	mov	x0, x19
00000000004eebec	mov	x1, x20
00000000004eebf0	bl	__ZN13mstSearch_Imp16IsValidHit_InnerEi
00000000004eebf4	cbz	w0, 0x4eec14
00000000004eebf8	ldr	w8, [x19, #0x3b4]
00000000004eebfc	add	w8, w8, #0x1
00000000004eec00	str	w8, [x19, #0x3b4]
00000000004eec04	mov	w0, #0x1
00000000004eec08	b	0x4eec14
00000000004eec0c	mov	w8, #0x1
00000000004eec10	strb	w8, [x21]
00000000004eec14	ldp	x29, x30, [sp, #0x20]
00000000004eec18	ldp	x20, x19, [sp, #0x10]
00000000004eec1c	ldp	x22, x21, [sp], #0x30
00000000004eec20	ret
```

### `mstSearch_Imp::MolKey_Fmla_Textual(unsigned int)`

- **符号原名**：`__ZN13mstSearch_Imp19MolKey_Fmla_TextualEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000004ef744	stp	x22, x21, [sp, #-0x30]!
00000000004ef748	stp	x20, x19, [sp, #0x10]
00000000004ef74c	stp	x29, x30, [sp, #0x20]
00000000004ef750	add	x29, sp, #0x20
00000000004ef754	mov	x19, x1
00000000004ef758	mov	x20, x0
00000000004ef75c	add	x21, x0, #0x248
00000000004ef760	ldr	x0, [x0, #0x430]
00000000004ef764	ldr	x8, [x0]
00000000004ef768	ldr	x8, [x8, #0x70]
00000000004ef76c	blr	x8
00000000004ef770	cmp	w0, #0x26
00000000004ef774	cset	w22, lo
00000000004ef778	ldr	x0, [x20, #0x430]
00000000004ef77c	ldr	x8, [x0]
00000000004ef780	ldr	x8, [x8, #0x70]
00000000004ef784	blr	x8
00000000004ef788	cmp	w0, #0x42
00000000004ef78c	cset	w3, lo
00000000004ef790	ldr	w8, [x20, #0x58]
00000000004ef794	mov	w9, #0x801
00000000004ef798	and	w8, w8, w9
00000000004ef79c	cmp	w8, #0x800
00000000004ef7a0	cset	w4, eq
00000000004ef7a4	add	x5, x20, #0x395
00000000004ef7a8	mov	x0, x21
00000000004ef7ac	mov	x1, x19
00000000004ef7b0	mov	x2, x22
00000000004ef7b4	ldp	x29, x30, [sp, #0x20]
00000000004ef7b8	ldp	x20, x19, [sp, #0x10]
00000000004ef7bc	ldp	x22, x21, [sp], #0x30
00000000004ef7c0	b	__ZN6MolKey13ScreenByMFKeyERK14ccFormulaQueryjbbbPb
```

### `mstSearch_Imp::LogNonHit(char const*)`

- **符号原名**：`__ZN13mstSearch_Imp9LogNonHitEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000004ef44c	sub	sp, sp, #0x40
00000000004ef450	stp	x20, x19, [sp, #0x20]
00000000004ef454	stp	x29, x30, [sp, #0x30]
00000000004ef458	add	x29, sp, #0x30
00000000004ef45c	ldrb	w8, [x0, #0xa2]
00000000004ef460	cbz	w8, 0x4ef48c
00000000004ef464	mov	x19, x0
00000000004ef468	add	x0, sp, #0x8
00000000004ef46c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004ef470	add	x0, x19, #0xa8
00000000004ef474	add	x1, sp, #0x8
00000000004ef478	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004ef47c	ldrsb	w8, [sp, #0x1f]
00000000004ef480	tbz	w8, #0x1f, 0x4ef48c
00000000004ef484	ldr	x0, [sp, #0x8]
00000000004ef488	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ef48c	mov	w0, #0x0
00000000004ef490	ldp	x29, x30, [sp, #0x30]
00000000004ef494	ldp	x20, x19, [sp, #0x20]
00000000004ef498	add	sp, sp, #0x40
00000000004ef49c	ret
00000000004ef4a0	mov	x19, x0
00000000004ef4a4	ldrsb	w8, [sp, #0x1f]
00000000004ef4a8	tbz	w8, #0x1f, 0x4ef4b4
00000000004ef4ac	ldr	x0, [sp, #0x8]
00000000004ef4b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ef4b4	mov	x0, x19
00000000004ef4b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSearch_Imp::GetDiagnosticInfo() const`

- **符号原名**：`__ZNK13mstSearch_Imp17GetDiagnosticInfoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000004eeb28	stp	x20, x19, [sp, #-0x20]!
00000000004eeb2c	stp	x29, x30, [sp, #0x10]
00000000004eeb30	add	x29, sp, #0x10
00000000004eeb34	mov	x19, x0
00000000004eeb38	ldrb	w8, [x0, #0x220]
00000000004eeb3c	cbz	w8, 0x4eeb4c
00000000004eeb40	add	x0, x19, #0x8
00000000004eeb44	bl	__ZNK15ccQueryManifold13NumInManifoldEv
00000000004eeb48	b	0x4eeb50
00000000004eeb4c	mov	w0, #0x0
00000000004eeb50	add	x8, x19, #0x398
00000000004eeb54	str	w0, [x19, #0x3c0]
00000000004eeb58	ldrb	w9, [x19, #0x229]
00000000004eeb5c	strb	w9, [x19, #0x3c4]
00000000004eeb60	ldr	w9, [x19, #0x3b0]
00000000004eeb64	ldr	w10, [x19, #0x3d4]
00000000004eeb68	ldr	w11, [x19, #0x3b4]
00000000004eeb6c	ldr	w12, [x19, #0x3d8]
00000000004eeb70	add	w10, w10, w11
00000000004eeb74	sub	w9, w9, w12
00000000004eeb78	sub	w9, w9, w10
00000000004eeb7c	str	w9, [x19, #0x3bc]
00000000004eeb80	mov	x0, x8
00000000004eeb84	ldp	x29, x30, [sp, #0x10]
00000000004eeb88	ldp	x20, x19, [sp], #0x20
00000000004eeb8c	ret
```

### `mstSearch_Imp::~mstSearch_Imp()`

- **符号原名**：`__ZN13mstSearch_ImpD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000004edad8	stp	x20, x19, [sp, #-0x20]!
00000000004edadc	stp	x29, x30, [sp, #0x10]
00000000004edae0	add	x29, sp, #0x10
00000000004edae4	mov	x19, x0
00000000004edae8	add	x0, x0, #0x438
00000000004edaec	bl	__Z13DeleteAndNullI17ccAbasTargetDepotEvRPT_
00000000004edaf0	add	x0, x19, #0x398
00000000004edaf4	bl	__ZN9mstSearch14DiagnosticInfoD2Ev
00000000004edaf8	add	x0, x19, #0x248
00000000004edafc	bl	__ZN14ccFormulaQueryD1Ev
00000000004edb00	add	x0, x19, #0x230
00000000004edb04	ldr	x1, [x19, #0x238]
00000000004edb08	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersNS_6vectorI21mstOneQueryInManifoldNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004edb0c	add	x0, x19, #0x1c0
00000000004edb10	bl	__ZN8MolQueryD1Ev
00000000004edb14	mov	x0, x19
00000000004edb18	ldp	x29, x30, [sp, #0x10]
00000000004edb1c	ldp	x20, x19, [sp], #0x20
00000000004edb20	b	__ZN11ccAbasQueryD1Ev
```

### `mstSearch_Imp::GetMolStg(MolKey const&) const`

- **符号原名**：`__ZNK13mstSearch_Imp9GetMolStgERK6MolKey`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000004edb90	sub	sp, sp, #0x20
00000000004edb94	stp	x29, x30, [sp, #0x10]
00000000004edb98	add	x29, sp, #0x10
00000000004edb9c	ldr	x0, [x0, #0x430]
00000000004edba0	ldr	x8, [x1]
00000000004edba4	ldr	w2, [x1, #0xc]
00000000004edba8	add	x3, sp, #0x8
00000000004edbac	mov	x1, x8
00000000004edbb0	mov	x4, #0x0
00000000004edbb4	bl	__ZNK9MolDB_Mst6GetMstExjRPK6MolStgPP5ccErr
00000000004edbb8	ldr	x8, [sp, #0x8]
00000000004edbbc	cmp	w0, #0x0
00000000004edbc0	csel	x0, x8, xzr, ne
00000000004edbc4	ldp	x29, x30, [sp, #0x10]
00000000004edbc8	add	sp, sp, #0x20
00000000004edbcc	ret
```

### `mstSearch_Imp::MolKey_Molwt_Textual(short)`

- **符号原名**：`__ZN13mstSearch_Imp20MolKey_Molwt_TextualEs`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000004ef7c4	cbz	w1, 0x4ef7e0
00000000004ef7c8	ldrh	w8, [x0, #0x390]
00000000004ef7cc	cmp	w1, w8
00000000004ef7d0	b.lt	0x4ef7e0
00000000004ef7d4	ldrh	w9, [x0, #0x392]
00000000004ef7d8	cmp	w1, w9
00000000004ef7dc	b.le	0x4ef7e8
00000000004ef7e0	mov	w0, #0x0
00000000004ef7e4	ret
00000000004ef7e8	sub	w9, w9, #0x1
00000000004ef7ec	cmp	w1, w8
00000000004ef7f0	ccmp	w9, w1, #0x4, ne
00000000004ef7f4	cset	w8, le
00000000004ef7f8	strb	w8, [x0, #0x394]
00000000004ef7fc	mov	w0, #0x1
00000000004ef800	ret
```

### `mstSearch_Imp::IsValidHit_Outer(int)`

- **符号原名**：`__ZN13mstSearch_Imp16IsValidHit_OuterEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000004eec24	stp	x20, x19, [sp, #-0x20]!
00000000004eec28	stp	x29, x30, [sp, #0x10]
00000000004eec2c	add	x29, sp, #0x10
00000000004eec30	mov	x19, x0
00000000004eec34	ldr	w8, [x0, #0x3ac]
00000000004eec38	add	w8, w8, #0x1
00000000004eec3c	str	w8, [x0, #0x3ac]
00000000004eec40	bl	__ZN13mstSearch_Imp16IsValidHit_InnerEi
00000000004eec44	cbz	w0, 0x4eec54
00000000004eec48	ldr	w8, [x19, #0x3b4]
00000000004eec4c	add	w8, w8, #0x1
00000000004eec50	str	w8, [x19, #0x3b4]
00000000004eec54	ldp	x29, x30, [sp, #0x10]
00000000004eec58	ldp	x20, x19, [sp], #0x20
00000000004eec5c	ret
```

### `mstSearch_Imp::GetQueryInManifold(ScreenParameters const&, int)`

- **符号原名**：`__ZN13mstSearch_Imp18GetQueryInManifoldERK16ScreenParametersi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000004ee77c	stp	x20, x19, [sp, #-0x20]!
00000000004ee780	stp	x29, x30, [sp, #0x10]
00000000004ee784	add	x29, sp, #0x10
00000000004ee788	mov	x19, x2
00000000004ee78c	bl	__ZNK13mstSearch_Imp20GetVersionedManifoldERK16ScreenParameters
00000000004ee790	ldr	x8, [x0]
00000000004ee794	mov	w9, #0x2b0
00000000004ee798	smaddl	x0, w19, w9, x8
00000000004ee79c	ldp	x29, x30, [sp, #0x10]
00000000004ee7a0	ldp	x20, x19, [sp], #0x20
00000000004ee7a4	ret
```

### `mstSearch_Imp::CollectSlowestTargets(int)`

- **符号原名**：`__ZN13mstSearch_Imp21CollectSlowestTargetsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000004edb58	str	w1, [x0, #0x3e8]
00000000004edb5c	sxtw	x1, w1
00000000004edb60	ldr	x8, [x0, #0x3f8]
00000000004edb64	ldr	x9, [x0, #0x3f0]
00000000004edb68	sub	x8, x8, x9
00000000004edb6c	cmp	x1, x8, asr #3
00000000004edb70	b.hs	0x4edb7c
00000000004edb74	add	x0, x0, #0x3f0
00000000004edb78	b	__ZNSt3__16vectorIN9mstSearch19StructureTimingPairENS_9allocatorIS2_EEE6resizeEm
00000000004edb7c	ret
```

### `mstSearch_Imp::ProvideScreenCallback(void*)`

- **符号原名**：`__ZN13mstSearch_Imp21ProvideScreenCallbackEPv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000004ef604	ldr	x8, [x0, #0x420]
00000000004ef608	ldp	x9, x10, [x8, #0x18]
00000000004ef60c	cmp	x9, x10
00000000004ef610	csel	x0, xzr, x9, eq
00000000004ef614	ldrh	w8, [x8, #0x12]
00000000004ef618	ubfx	x1, x8, #14, #1
00000000004ef61c	ret
```


# 类反汇编规范：`ccAbasQuery`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：40

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAbasQuery::ccAbasQuery()` | 88 | Complex |
| `ccAbasQuery::ccAbasQuery()` | 1 | Trivial/Inline |
| `ccAbasQuery::ccAbasQuery(ccMoleculeOrReaction const&, ccSearchOptions const&, csTimeout*, bool (*)(AbasHitMapPerComponent const&, void*), void*)` | 118 | Complex |
| `ccAbasQuery::Construct(ccMoleculeOrReaction const&, ccSearchOptions const&, csTimeout_Base*, bool (*)(AbasHitMapPerComponent const&, void*), void*)` | 56 | Complex |
| `ccAbasQuery::ccAbasQuery(ccMoleculeOrReaction const&, ccSearchOptions const&, csTimeout*, bool (*)(AbasHitMapPerComponent const&, void*), void*)` | 1 | Trivial/Inline |
| `ccAbasQuery::PrepareQuery(ccMoleculeOrReaction&, ccSearchOptions const&)` | 194 | Complex |
| `ccAbasQuery::~ccAbasQuery()` | 36 | Complex |
| `ccAbasQuery::Deallocate()` | 64 | Complex |
| `ccAbasQuery::~ccAbasQuery()` | 1 | Trivial/Inline |
| `ccAbasQuery::~ccAbasQuery()` | 5 | Medium |
| `ccAbasQuery::GetStructHitMap() const` | 9 | Medium |
| `ccAbasQuery::PrepSSSMatch()` | 57 | Complex |
| `ccAbasQuery::IsSimpleBenzeneQuery() const` | 52 | Complex |
| `ccAbasQuery::IsSimpleCyclohexaneQuery() const` | 52 | Complex |
| `ccAbasQuery::SelectScreenType(ccSearchOptions const&, ccMoleculeOrReaction const&)` | 28 | Medium |
| `ccAbasQuery::CreateDefaultVersionedQuery()` | 10 | Medium |
| `ccAbasQuery::GetManifoldQuery(int, ScreenParameters const*) const` | 17 | Medium |
| `ccAbasQuery::GetManifoldByVersion(ScreenParameters const&) const` | 40 | Complex |
| `ccAbasQuery::GetStructureBitscreen(int, ScreenParameters const*) const` | 27 | Medium |
| `ccAbasQuery::GetAbas(bool, int, ScreenParameters const*) const` | 35 | Complex |
| `ccAbasQuery::CreateVersionedManfold(ScreenParameters const&) const` | 176 | Complex |
| `ccAbasQuery::Dump() const` | 308 | Complex |
| `ccAbasQuery::BindTargetDepot(ccAbasTargetDepot const&)` | 19 | Medium |
| `ccAbasQuery::StartNewTargetFromDepot(int)` | 43 | Complex |
| `ccAbasQuery::NormalizeIfAppropriate(ccMoleculeOrReaction const*&, TransferOwnership&)` | 147 | Complex |
| `ccAbasQuery::GetNormalizationAtomMapForCurrentQuery()` | 21 | Medium |
| `ccAbasQuery::GetNormalizationBondMapForCurrentQuery()` | 21 | Medium |
| `ccAbasQuery::TargetMatches(ccMoleculeOrReaction const*, TransferOwnership, bool)` | 66 | Complex |
| `ccAbasQuery::CompareAbas(ccMoleculeOrReaction const&)` | 53 | Complex |
| `ccAbasQuery::TargetMatches()` | 13 | Medium |
| `ccAbasQuery::TargetPassesBitscreen()` | 30 | Medium |
| `ccAbasQuery::TargetPassesAbas()` | 72 | Complex |
| `ccAbasQuery::CompareBitscreens(void const*, bool)` | 53 | Complex |
| `ccAbasQuery::CompareAbas(ccAbasTargetInfo const&)` | 53 | Complex |
| `ccAbasQuery::CompareBitscreens_One(ccScreen const&, void const*, bool)` | 35 | Complex |
| `ccAbasQuery::CompareBitscreens_WithinManifold(ccVersionedManifold const&, void const*, bool)` | 90 | Complex |
| `ccAbasQuery::CompareAbas_One(ABAS&, ccMoleculeOrReaction const&) const` | 29 | Medium |
| `ccAbasQuery::CompareAbas_One(ABASOnMolStg&, ccAbasTargetInfo const&) const` | 29 | Medium |
| `ccAbasQuery::IsSimpleBenzeneOrCyclohexaneHit() const` | 16 | Medium |
| `ccAbasQuery::FindHitHighlighting(ccMoleculeOrReaction const&, bool, ccSet&, ccSet&, AbasHitMapPerComponent*, unsigned short)` | 126 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAbasQuery::Dump() const`

- **符号原名**：`__ZNK11ccAbasQuery4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：308 行

```asm
0000000000279ed4	sub	sp, sp, #0x70
0000000000279ed8	stp	x22, x21, [sp, #0x40]
0000000000279edc	stp	x20, x19, [sp, #0x50]
0000000000279ee0	stp	x29, x30, [sp, #0x60]
0000000000279ee4	add	x29, sp, #0x60
0000000000279ee8	mov	x19, x0
0000000000279eec	adrp	x22, 1916 ; 0x9f5000
0000000000279ef0	add	x22, x22, #0x968
0000000000279ef4	ldr	w8, [x22, #0x74]
0000000000279ef8	cbnz	w8, 0x27a020
0000000000279efc	mov	x8, x22
0000000000279f00	ldr	x9, [x8, #0x78]!
0000000000279f04	ldur	x9, [x9, #-0x18]
0000000000279f08	add	x0, x8, x9
0000000000279f0c	add	x8, sp, #0x20
0000000000279f10	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000279f14	adrp	x1, 1835 ; 0x9a4000
0000000000279f18	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000279f1c	add	x0, sp, #0x20
0000000000279f20	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000279f24	ldr	x8, [x0]
0000000000279f28	ldr	x8, [x8, #0x38]
0000000000279f2c	mov	w1, #0xa
0000000000279f30	blr	x8
0000000000279f34	mov	x20, x0
0000000000279f38	add	x0, sp, #0x20
0000000000279f3c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000279f40	add	x21, x22, #0x78
0000000000279f44	mov	x0, x21
0000000000279f48	mov	x1, x20
0000000000279f4c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000279f50	mov	x0, x21
0000000000279f54	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000279f58	ldr	w8, [x22, #0x74]
0000000000279f5c	cbnz	w8, 0x27a020
0000000000279f60	mov	x8, x22
0000000000279f64	ldr	x9, [x8, #0x78]!
0000000000279f68	ldur	x9, [x9, #-0x18]
0000000000279f6c	add	x0, x8, x9
0000000000279f70	add	x8, sp, #0x20
0000000000279f74	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000279f78	adrp	x1, 1835 ; 0x9a4000
0000000000279f7c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000279f80	add	x0, sp, #0x20
0000000000279f84	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000279f88	ldr	x8, [x0]
0000000000279f8c	ldr	x8, [x8, #0x38]
0000000000279f90	mov	w1, #0xa
0000000000279f94	blr	x8
0000000000279f98	mov	x20, x0
0000000000279f9c	add	x0, sp, #0x20
0000000000279fa0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000279fa4	add	x21, x22, #0x78
0000000000279fa8	mov	x0, x21
0000000000279fac	mov	x1, x20
0000000000279fb0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000279fb4	mov	x0, x21
0000000000279fb8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000279fbc	ldr	w8, [x22, #0x74]
0000000000279fc0	cbnz	w8, 0x27a020
0000000000279fc4	mov	x8, x22
0000000000279fc8	ldr	x9, [x8, #0x78]!
0000000000279fcc	ldur	x9, [x9, #-0x18]
0000000000279fd0	add	x0, x8, x9
0000000000279fd4	add	x8, sp, #0x20
0000000000279fd8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000279fdc	adrp	x1, 1835 ; 0x9a4000
0000000000279fe0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000279fe4	add	x0, sp, #0x20
0000000000279fe8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000279fec	ldr	x8, [x0]
0000000000279ff0	ldr	x8, [x8, #0x38]
0000000000279ff4	mov	w1, #0xa
0000000000279ff8	blr	x8
0000000000279ffc	mov	x20, x0
000000000027a000	add	x0, sp, #0x20
000000000027a004	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027a008	add	x21, x22, #0x78
000000000027a00c	mov	x0, x21
000000000027a010	mov	x1, x20
000000000027a014	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027a018	mov	x0, x21
000000000027a01c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027a020	adrp	x0, 1915 ; 0x9f5000
000000000027a024	add	x0, x0, #0x968
000000000027a028	adrp	x1, 1699 ; 0x91d000
000000000027a02c	add	x1, x1, #0xfa0 ; literal pool for: "-----  ccAbasSearch Query  -----  "
000000000027a030	bl	__ZN8ccOutputlsEPKc
000000000027a034	ldr	w8, [x0, #0x74]
000000000027a038	cbnz	w8, 0x27a094
000000000027a03c	mov	x20, x0
000000000027a040	ldr	x8, [x20, #0x78]!
000000000027a044	ldur	x8, [x8, #-0x18]
000000000027a048	add	x0, x20, x8
000000000027a04c	add	x8, sp, #0x20
000000000027a050	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000027a054	adrp	x1, 1834 ; 0x9a4000
000000000027a058	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000027a05c	add	x0, sp, #0x20
000000000027a060	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000027a064	ldr	x8, [x0]
000000000027a068	ldr	x8, [x8, #0x38]
000000000027a06c	mov	w1, #0xa
000000000027a070	blr	x8
000000000027a074	mov	x21, x0
000000000027a078	add	x0, sp, #0x20
000000000027a07c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027a080	mov	x0, x20
000000000027a084	mov	x1, x21
000000000027a088	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027a08c	mov	x0, x20
000000000027a090	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027a094	mov	w0, #0x1
000000000027a098	bl	__Z15csGetDateFormat12csDateFormat
000000000027a09c	add	x20, sp, #0x20
000000000027a0a0	add	x8, sp, #0x20
000000000027a0a4	bl	__Z12csDateStringPKc
000000000027a0a8	ldrsb	w8, [sp, #0x37]
000000000027a0ac	ldr	x9, [sp, #0x20]
000000000027a0b0	cmp	w8, #0x0
000000000027a0b4	csel	x1, x9, x20, lt
000000000027a0b8	adrp	x0, 1915 ; 0x9f5000
000000000027a0bc	add	x0, x0, #0x968
000000000027a0c0	bl	__ZN8ccOutputlsEPKc
000000000027a0c4	mov	x20, x0
000000000027a0c8	ldr	w8, [x0, #0x74]
000000000027a0cc	cbnz	w8, 0x27a124
000000000027a0d0	ldr	x8, [x20, #0x78]!
000000000027a0d4	ldur	x8, [x8, #-0x18]
000000000027a0d8	add	x0, x20, x8
000000000027a0dc	add	x8, sp, #0x8
000000000027a0e0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000027a0e4	adrp	x1, 1834 ; 0x9a4000
000000000027a0e8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000027a0ec	add	x0, sp, #0x8
000000000027a0f0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000027a0f4	ldr	x8, [x0]
000000000027a0f8	ldr	x8, [x8, #0x38]
000000000027a0fc	mov	w1, #0xa
000000000027a100	blr	x8
000000000027a104	mov	x21, x0
000000000027a108	add	x0, sp, #0x8
000000000027a10c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027a110	mov	x0, x20
000000000027a114	mov	x1, x21
000000000027a118	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027a11c	mov	x0, x20
000000000027a120	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027a124	adrp	x0, 1915 ; 0x9f5000
000000000027a128	add	x0, x0, #0x968
000000000027a12c	adrp	x1, 1699 ; 0x91d000
000000000027a130	add	x1, x1, #0xfc3 ; literal pool for: "Search options = "
000000000027a134	bl	__ZN8ccOutputlsEPKc
000000000027a138	mov	x20, x0
000000000027a13c	add	x0, x19, #0x58
000000000027a140	add	x21, sp, #0x8
000000000027a144	add	x8, sp, #0x8
000000000027a148	mov	w1, #0x1
000000000027a14c	bl	__ZNK15ccSearchOptions4TextEb
000000000027a150	ldrsb	w8, [sp, #0x1f]
000000000027a154	ldr	x9, [sp, #0x8]
000000000027a158	cmp	w8, #0x0
000000000027a15c	csel	x1, x9, x21, lt
000000000027a160	mov	x0, x20
000000000027a164	bl	__ZN8ccOutputlsEPKc
000000000027a168	mov	x20, x0
000000000027a16c	ldr	w8, [x0, #0x74]
000000000027a170	cbnz	w8, 0x27a1c8
000000000027a174	ldr	x8, [x20, #0x78]!
000000000027a178	ldur	x8, [x8, #-0x18]
000000000027a17c	add	x0, x20, x8
000000000027a180	sub	x8, x29, #0x28
000000000027a184	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000027a188	adrp	x1, 1834 ; 0x9a4000
000000000027a18c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000027a190	sub	x0, x29, #0x28
000000000027a194	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000027a198	ldr	x8, [x0]
000000000027a19c	ldr	x8, [x8, #0x38]
000000000027a1a0	mov	w1, #0xa
000000000027a1a4	blr	x8
000000000027a1a8	mov	x21, x0
000000000027a1ac	sub	x0, x29, #0x28
000000000027a1b0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027a1b4	mov	x0, x20
000000000027a1b8	mov	x1, x21
000000000027a1bc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027a1c0	mov	x0, x20
000000000027a1c4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027a1c8	ldrsb	w8, [sp, #0x1f]
000000000027a1cc	tbz	w8, #0x1f, 0x27a1d8
000000000027a1d0	ldr	x0, [sp, #0x8]
000000000027a1d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027a1d8	ldr	x8, [x19, #0x50]
000000000027a1dc	cbz	x8, 0x27a28c
000000000027a1e0	ldp	x8, x9, [x8]
000000000027a1e4	sub	x8, x9, x8
000000000027a1e8	lsr	x8, x8, #3
000000000027a1ec	mov	w9, #0x8ba3
000000000027a1f0	movk	w9, #0xba2e, lsl #16
000000000027a1f4	mul	w19, w8, w9
000000000027a1f8	cmp	w19, #0x2
000000000027a1fc	b.lt	0x27a300
000000000027a200	adrp	x0, 1915 ; 0x9f5000
000000000027a204	add	x0, x0, #0x968
000000000027a208	adrp	x1, 1693 ; 0x917000
000000000027a20c	add	x1, x1, #0x9fb ; literal pool for: "There are "
000000000027a210	bl	__ZN8ccOutputlsEPKc
000000000027a214	mov	x1, x19
000000000027a218	bl	__ZN8ccOutputlsEi
000000000027a21c	adrp	x1, 1699 ; 0x91d000
000000000027a220	add	x1, x1, #0xfd5 ; literal pool for: " queries; first one will be shown."
000000000027a224	bl	__ZN8ccOutputlsEPKc
000000000027a228	mov	x19, x0
000000000027a22c	ldr	w8, [x0, #0x74]
000000000027a230	cbnz	w8, 0x27a300
000000000027a234	ldr	x8, [x19, #0x78]!
000000000027a238	ldur	x8, [x8, #-0x18]
000000000027a23c	add	x0, x19, x8
000000000027a240	add	x8, sp, #0x8
000000000027a244	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000027a248	adrp	x1, 1834 ; 0x9a4000
000000000027a24c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000027a250	add	x0, sp, #0x8
000000000027a254	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000027a258	ldr	x8, [x0]
000000000027a25c	ldr	x8, [x8, #0x38]
000000000027a260	mov	w1, #0xa
000000000027a264	blr	x8
000000000027a268	mov	x20, x0
000000000027a26c	add	x0, sp, #0x8
000000000027a270	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027a274	mov	x0, x19
000000000027a278	mov	x1, x20
000000000027a27c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027a280	mov	x0, x19
000000000027a284	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027a288	b	0x27a300
000000000027a28c	adrp	x0, 1915 ; 0x9f5000
000000000027a290	add	x0, x0, #0x968
000000000027a294	adrp	x1, 1699 ; 0x91d000
000000000027a298	add	x1, x1, #0xff8 ; literal pool for: "<No mol search>"
000000000027a29c	bl	__ZN8ccOutputlsEPKc
000000000027a2a0	mov	x19, x0
000000000027a2a4	ldr	w8, [x0, #0x74]
000000000027a2a8	cbnz	w8, 0x27a300
000000000027a2ac	ldr	x8, [x19, #0x78]!
000000000027a2b0	ldur	x8, [x8, #-0x18]
000000000027a2b4	add	x0, x19, x8
000000000027a2b8	add	x8, sp, #0x8
; ... (truncated 58 instructions)
```

### `ccAbasQuery::PrepareQuery(ccMoleculeOrReaction&, ccSearchOptions const&)`

- **符号原名**：`__ZN11ccAbasQuery12PrepareQueryER20ccMoleculeOrReactionRK15ccSearchOptions`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：194 行

```asm
00000000002791b4	sub	sp, sp, #0xc0
00000000002791b8	stp	x28, x27, [sp, #0x60]
00000000002791bc	stp	x26, x25, [sp, #0x70]
00000000002791c0	stp	x24, x23, [sp, #0x80]
00000000002791c4	stp	x22, x21, [sp, #0x90]
00000000002791c8	stp	x20, x19, [sp, #0xa0]
00000000002791cc	stp	x29, x30, [sp, #0xb0]
00000000002791d0	add	x29, sp, #0xb0
00000000002791d4	mov	x19, x1
00000000002791d8	mov	x20, x0
00000000002791dc	ldr	x8, [x0]
00000000002791e0	ldr	x8, [x8, #0xc8]
00000000002791e4	mov	x1, #0x0
00000000002791e8	blr	x8
00000000002791ec	cbz	x0, 0x279488
00000000002791f0	mov	x21, x0
00000000002791f4	ldr	w8, [x21, #0x30]
00000000002791f8	tbnz	w8, #0xc, 0x279214
00000000002791fc	ldr	x8, [x21]
0000000000279200	ldr	x8, [x8, #0x70]
0000000000279204	mov	x0, x21
0000000000279208	mov	w1, #0x1
000000000027920c	blr	x8
0000000000279210	ldr	w8, [x21, #0x30]
0000000000279214	and	w10, w8, #0x4
0000000000279218	ldr	w8, [x19]
000000000027921c	mov	w9, #0x9
0000000000279220	ands	w9, w8, w9
0000000000279224	cset	w11, ne
0000000000279228	eor	w10, w11, w10, lsr #2
000000000027922c	tbnz	w10, #0x0, 0x27925c
0000000000279230	cmp	w9, #0x0
0000000000279234	cset	w1, eq
0000000000279238	ldr	x8, [x21]
000000000027923c	ldr	x8, [x8, #0x98]
0000000000279240	mov	x0, x21
0000000000279244	blr	x8
0000000000279248	ldr	x8, [x21]
000000000027924c	ldr	x8, [x8, #0x28]
0000000000279250	mov	x0, x21
0000000000279254	blr	x8
0000000000279258	ldr	w8, [x19]
000000000027925c	mov	w9, #0x9
0000000000279260	movk	w9, #0x200, lsl #16
0000000000279264	and	w8, w8, w9
0000000000279268	mov	w9, #0x2000000
000000000027926c	cmp	w8, w9
0000000000279270	b.ne	0x27946c
0000000000279274	mov	x0, x21
0000000000279278	bl	__ZNK10ccMolecule16GetAromaticBondsEv
000000000027927c	mov	x22, x0
0000000000279280	mov	x0, x21
0000000000279284	bl	__ZNK10ccMolecule9GetStereoEv
0000000000279288	mov	x24, x0
000000000027928c	mov	x0, x21
0000000000279290	mov	w1, #0x0
0000000000279294	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000279298	mov	x25, x0
000000000027929c	ldr	x8, [x21]
00000000002792a0	ldr	x8, [x8, #0x138]
00000000002792a4	mov	x0, x21
00000000002792a8	blr	x8
00000000002792ac	cmp	w0, #0x1
00000000002792b0	b.lt	0x279300
00000000002792b4	mov	w26, #0x0
00000000002792b8	mov	w23, #0x0
00000000002792bc	ldr	x8, [x21]
00000000002792c0	ldr	x8, [x8, #0x1a0]
00000000002792c4	mov	x0, x21
00000000002792c8	mov	x1, x23
00000000002792cc	blr	x8
00000000002792d0	ldr	x8, [x0]
00000000002792d4	ldr	x8, [x8, #0x28]
00000000002792d8	blr	x8
00000000002792dc	orr	w26, w0, w26
00000000002792e0	add	w23, w23, #0x1
00000000002792e4	ldr	x8, [x21]
00000000002792e8	ldr	x8, [x8, #0x138]
00000000002792ec	mov	x0, x21
00000000002792f0	blr	x8
00000000002792f4	cmp	w23, w0
00000000002792f8	b.lt	0x2792bc
00000000002792fc	tbnz	w26, #0x0, 0x27946c
0000000000279300	ldr	x8, [x21]
0000000000279304	ldr	x8, [x8, #0x138]
0000000000279308	mov	x0, x21
000000000027930c	blr	x8
0000000000279310	cmp	w0, #0x1
0000000000279314	b.lt	0x27946c
0000000000279318	mov	w23, #0x0
000000000027931c	mov	w28, #0x0
0000000000279320	add	x24, x24, #0x38
0000000000279324	add	x25, x25, #0x4c0
0000000000279328	ldr	x8, [x21]
000000000027932c	ldr	x8, [x8, #0x1a0]
0000000000279330	mov	x0, x21
0000000000279334	mov	x1, x23
0000000000279338	blr	x8
000000000027933c	mov	x26, x0
0000000000279340	ldr	w1, [x0, #0x14]
0000000000279344	mov	x0, x24
0000000000279348	bl	__ZNK5ccSet5IsMemEi
000000000027934c	tbnz	w0, #0x0, 0x27943c
0000000000279350	ldr	w1, [x26, #0x18]
0000000000279354	mov	x0, x24
0000000000279358	bl	__ZNK5ccSet5IsMemEi
000000000027935c	tbnz	w0, #0x0, 0x27943c
0000000000279360	ldr	x8, [x26]
0000000000279364	ldr	x8, [x8, #0x28]
0000000000279368	mov	x0, x26
000000000027936c	blr	x8
0000000000279370	tbnz	w0, #0x0, 0x27943c
0000000000279374	mov	x0, x25
0000000000279378	mov	x1, x23
000000000027937c	bl	__ZNK5ccSet5IsMemEi
0000000000279380	tbz	w0, #0x0, 0x2793ac
0000000000279384	mov	x0, x22
0000000000279388	mov	x1, x23
000000000027938c	bl	__ZNK5ccSet5IsMemEi
0000000000279390	cbz	w0, 0x27943c
0000000000279394	ldr	w8, [x26, #0x1c]
0000000000279398	cmp	w8, #0x6
000000000027939c	b.eq	0x27943c
00000000002793a0	mov	w8, #0x6
00000000002793a4	str	w8, [x26, #0x1c]
00000000002793a8	b	0x279438
00000000002793ac	ldr	w27, [x26, #0x1c]
00000000002793b0	cmp	w27, #0x1
00000000002793b4	b.eq	0x2793dc
00000000002793b8	cmp	w27, #0x2
00000000002793bc	b.ne	0x27943c
00000000002793c0	ldr	w8, [x26, #0x20]
00000000002793c4	cmp	w8, #0x3
00000000002793c8	b.ne	0x2793dc
00000000002793cc	mov	x0, x26
00000000002793d0	mov	w1, #0x0
00000000002793d4	mov	w2, #-0x1
00000000002793d8	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
00000000002793dc	mov	x0, x21
00000000002793e0	mov	x1, x23
00000000002793e4	bl	__ZN10ccMolecule18ConvertToQueryBondEi
00000000002793e8	mov	x28, x0
00000000002793ec	add	x26, x0, #0x30
00000000002793f0	add	x0, sp, #0x8
00000000002793f4	mov	x1, x26
00000000002793f8	bl	__ZN5ccSetC1ERKS_
00000000002793fc	add	x0, sp, #0x8
0000000000279400	mov	w1, #0x6
0000000000279404	mov	w2, #0x1
0000000000279408	bl	__ZN5ccSet6SetMemEib
000000000027940c	add	x0, sp, #0x8
0000000000279410	mov	x1, x27
0000000000279414	mov	w2, #0x1
0000000000279418	bl	__ZN5ccSet6SetMemEib
000000000027941c	mov	w8, #0x7
0000000000279420	str	w8, [x28, #0x1c]
0000000000279424	add	x1, sp, #0x8
0000000000279428	mov	x0, x26
000000000027942c	bl	__ZN5ccSetaSERKS_
0000000000279430	add	x0, sp, #0x8
0000000000279434	bl	__ZN5ccSetD1Ev
0000000000279438	mov	w28, #0x1
000000000027943c	add	w23, w23, #0x1
0000000000279440	ldr	x8, [x21]
0000000000279444	ldr	x8, [x8, #0x138]
0000000000279448	mov	x0, x21
000000000027944c	blr	x8
0000000000279450	cmp	w23, w0
0000000000279454	b.lt	0x279328
0000000000279458	tbz	w28, #0x0, 0x27946c
000000000027945c	ldr	x8, [x21]
0000000000279460	ldr	x8, [x8, #0x28]
0000000000279464	mov	x0, x21
0000000000279468	blr	x8
000000000027946c	ldr	x8, [x20]
0000000000279470	ldr	x8, [x8, #0xc8]
0000000000279474	mov	x0, x20
0000000000279478	mov	x1, x21
000000000027947c	blr	x8
0000000000279480	mov	x21, x0
0000000000279484	cbnz	x0, 0x2791f4
0000000000279488	ldp	x29, x30, [sp, #0xb0]
000000000027948c	ldp	x20, x19, [sp, #0xa0]
0000000000279490	ldp	x22, x21, [sp, #0x90]
0000000000279494	ldp	x24, x23, [sp, #0x80]
0000000000279498	ldp	x26, x25, [sp, #0x70]
000000000027949c	ldp	x28, x27, [sp, #0x60]
00000000002794a0	add	sp, sp, #0xc0
00000000002794a4	ret
00000000002794a8	mov	x19, x0
00000000002794ac	add	x0, sp, #0x8
00000000002794b0	bl	__ZN5ccSetD1Ev
00000000002794b4	mov	x0, x19
00000000002794b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::CreateVersionedManfold(ScreenParameters const&) const`

- **符号原名**：`__ZNK11ccAbasQuery22CreateVersionedManfoldERK16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：176 行

```asm
0000000000279bd0	sub	sp, sp, #0x80
0000000000279bd4	stp	x28, x27, [sp, #0x20]
0000000000279bd8	stp	x26, x25, [sp, #0x30]
0000000000279bdc	stp	x24, x23, [sp, #0x40]
0000000000279be0	stp	x22, x21, [sp, #0x50]
0000000000279be4	stp	x20, x19, [sp, #0x60]
0000000000279be8	stp	x29, x30, [sp, #0x70]
0000000000279bec	add	x29, sp, #0x70
0000000000279bf0	mov	x22, x1
0000000000279bf4	mov	x23, x0
0000000000279bf8	ldrh	w21, [x1, #0x4]
0000000000279bfc	mov	w0, #0x10
0000000000279c00	bl	0x889298 ; symbol stub for: __Znwm
0000000000279c04	mov	x19, x0
0000000000279c08	add	x1, x23, #0x8
0000000000279c0c	stp	xzr, xzr, [x0]
0000000000279c10	str	x1, [sp]
0000000000279c14	bl	__ZN15ccQueryManifoldaSERKS_
0000000000279c18	mov	x0, x23
0000000000279c1c	ldr	x9, [x0, #0x28]!
0000000000279c20	ldur	x8, [x0, #-0x8]
0000000000279c24	cmp	x8, x9
0000000000279c28	b.eq	0x279c38
0000000000279c2c	str	x19, [x8], #0x8
0000000000279c30	str	x8, [x23, #0x20]
0000000000279c34	b	0x279cc0
0000000000279c38	sub	x24, x0, #0x10
0000000000279c3c	ldr	x9, [x24]
0000000000279c40	sub	x8, x8, x9
0000000000279c44	asr	x20, x8, #3
0000000000279c48	add	x9, x20, #0x1
0000000000279c4c	lsr	x10, x9, #61
0000000000279c50	cbnz	x10, 0x279e68
0000000000279c54	asr	x10, x8, #2
0000000000279c58	cmp	x10, x9
0000000000279c5c	csel	x9, x10, x9, hi
0000000000279c60	mov	x10, #0x7ffffffffffffff8
0000000000279c64	mov	x11, #0x1fffffffffffffff
0000000000279c68	cmp	x8, x10
0000000000279c6c	csel	x1, x9, x11, lo
0000000000279c70	cbz	x1, 0x279c7c
0000000000279c74	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15ccQueryManifoldEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000279c78	b	0x279c80
0000000000279c7c	mov	x0, #0x0
0000000000279c80	add	x9, x0, x20, lsl #3
0000000000279c84	add	x8, x0, x1, lsl #3
0000000000279c88	mov	x10, x9
0000000000279c8c	str	x19, [x10], #0x8
0000000000279c90	ldp	x11, x0, [x23, #0x18]
0000000000279c94	cmp	x0, x11
0000000000279c98	b.eq	0x279cb0
0000000000279c9c	ldr	x12, [x0, #-0x8]!
0000000000279ca0	str	x12, [x9, #-0x8]!
0000000000279ca4	cmp	x0, x11
0000000000279ca8	b.ne	0x279c9c
0000000000279cac	ldr	x0, [x24]
0000000000279cb0	stp	x9, x10, [x23, #0x18]
0000000000279cb4	str	x8, [x23, #0x28]
0000000000279cb8	cbz	x0, 0x279cc0
0000000000279cbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000279cc0	mov	x0, x19
0000000000279cc4	mov	x1, x21
0000000000279cc8	mov	w2, #0x4
0000000000279ccc	mov	w3, #0x20
0000000000279cd0	bl	__ZNK15ccQueryManifold9NormalizeEtNS_7QMPhaseEPP5ccErr
0000000000279cd4	tbz	w0, #0x0, 0x279e40
0000000000279cd8	mov	w0, #0x70
0000000000279cdc	bl	0x889298 ; symbol stub for: __Znwm
0000000000279ce0	mov	x21, x0
0000000000279ce4	bl	__ZN19ccVersionedManifoldC2Ev
0000000000279ce8	add	x0, x21, #0x18
0000000000279cec	mov	x1, x22
0000000000279cf0	bl	__ZN16ScreenParametersaSERKS_
0000000000279cf4	ldr	x20, [sp]
0000000000279cf8	mov	x0, x20
0000000000279cfc	bl	__ZNK15ccQueryManifold13NumInManifoldEv
0000000000279d00	sxtw	x1, w0
0000000000279d04	mov	x0, x21
0000000000279d08	bl	__ZNSt3__16vectorI20ccOneQueryInManifoldNS_9allocatorIS1_EEE6resizeEm
0000000000279d0c	mov	x0, x20
0000000000279d10	bl	__ZNK15ccQueryManifold13NumInManifoldEv
0000000000279d14	cmp	w0, #0x1
0000000000279d18	b.lt	0x279e44
0000000000279d1c	mov	x22, #0x0
0000000000279d20	mov	w24, #0x58
0000000000279d24	add	x28, sp, #0x8
0000000000279d28	adrp	x23, 1835 ; 0x9a4000
0000000000279d2c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000279d30	mov	x27, x21
0000000000279d34	ldr	x20, [x21]
0000000000279d38	mov	w25, #0x58
0000000000279d3c	madd	x21, x22, x24, x20
0000000000279d40	mov	x0, x19
0000000000279d44	mov	x1, x22
0000000000279d48	bl	__ZNK15ccQueryManifold9GetMemberEi
0000000000279d4c	str	x0, [x21]
0000000000279d50	ldr	x8, [x0]
0000000000279d54	ldr	x8, [x8, #0xd0]
0000000000279d58	mov	x1, #0x0
0000000000279d5c	blr	x8
0000000000279d60	str	x0, [sp, #0x8]
0000000000279d64	cbz	x0, 0x279dfc
0000000000279d68	mov	x2, x0
0000000000279d6c	madd	x8, x22, x25, x20
0000000000279d70	add	x24, x8, #0x20
0000000000279d74	add	x25, x8, #0x38
0000000000279d78	mov	x0, x19
0000000000279d7c	mov	x1, x22
0000000000279d80	bl	__ZNK15ccQueryManifold10GetAtomMapEiPK10ccMolecule
0000000000279d84	mov	x26, x0
0000000000279d88	str	x28, [sp, #0x18]
0000000000279d8c	add	x1, sp, #0x8
0000000000279d90	add	x3, sp, #0x18
0000000000279d94	add	x4, sp, #0x10
0000000000279d98	mov	x0, x24
0000000000279d9c	mov	x2, x23
0000000000279da0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
0000000000279da4	str	x26, [x0, #0x28]
0000000000279da8	ldr	x2, [sp, #0x8]
0000000000279dac	mov	x0, x19
0000000000279db0	mov	x1, x22
0000000000279db4	bl	__ZNK15ccQueryManifold10GetBondMapEiPK10ccMolecule
0000000000279db8	mov	x26, x0
0000000000279dbc	str	x28, [sp, #0x18]
0000000000279dc0	add	x1, sp, #0x8
0000000000279dc4	add	x3, sp, #0x18
0000000000279dc8	add	x4, sp, #0x10
0000000000279dcc	mov	x0, x25
0000000000279dd0	mov	x2, x23
0000000000279dd4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
0000000000279dd8	str	x26, [x0, #0x28]
0000000000279ddc	ldr	x0, [x21]
0000000000279de0	ldr	x1, [sp, #0x8]
0000000000279de4	ldr	x8, [x0]
0000000000279de8	ldr	x8, [x8, #0xd0]
0000000000279dec	blr	x8
0000000000279df0	mov	x2, x0
0000000000279df4	str	x0, [sp, #0x8]
0000000000279df8	cbnz	x0, 0x279d78
0000000000279dfc	mov	x0, x19
0000000000279e00	mov	x1, x22
0000000000279e04	bl	__ZNK15ccQueryManifold15UseForScreeningEi
0000000000279e08	mov	w24, #0x58
0000000000279e0c	madd	x20, x22, x24, x20
0000000000279e10	strb	w0, [x20, #0x50]
0000000000279e14	mov	x0, x19
0000000000279e18	mov	x1, x22
0000000000279e1c	bl	__ZNK15ccQueryManifold15UseForSearchingEi
0000000000279e20	strb	w0, [x20, #0x51]
0000000000279e24	add	x22, x22, #0x1
0000000000279e28	ldr	x0, [sp]
0000000000279e2c	bl	__ZNK15ccQueryManifold13NumInManifoldEv
0000000000279e30	cmp	x22, w0, sxtw
0000000000279e34	mov	x21, x27
0000000000279e38	b.lt	0x279d30
0000000000279e3c	b	0x279e44
0000000000279e40	mov	x21, #0x0
0000000000279e44	mov	x0, x21
0000000000279e48	ldp	x29, x30, [sp, #0x70]
0000000000279e4c	ldp	x20, x19, [sp, #0x60]
0000000000279e50	ldp	x22, x21, [sp, #0x50]
0000000000279e54	ldp	x24, x23, [sp, #0x40]
0000000000279e58	ldp	x26, x25, [sp, #0x30]
0000000000279e5c	ldp	x28, x27, [sp, #0x20]
0000000000279e60	add	sp, sp, #0x80
0000000000279e64	ret
0000000000279e68	mov	x0, x24
0000000000279e6c	bl	__ZNKSt3__16vectorIP15ccQueryManifoldNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000279e70	mov	x20, x0
0000000000279e74	mov	x19, x21
0000000000279e78	b	0x279e80
0000000000279e7c	mov	x20, x0
0000000000279e80	mov	x0, x19
0000000000279e84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000279e88	mov	x0, x20
0000000000279e8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::NormalizeIfAppropriate(ccMoleculeOrReaction const*&, TransferOwnership&)`

- **符号原名**：`__ZN11ccAbasQuery22NormalizeIfAppropriateERPK20ccMoleculeOrReactionR17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：147 行

```asm
000000000027a49c	sub	sp, sp, #0xa0
000000000027a4a0	stp	x26, x25, [sp, #0x50]
000000000027a4a4	stp	x24, x23, [sp, #0x60]
000000000027a4a8	stp	x22, x21, [sp, #0x70]
000000000027a4ac	stp	x20, x19, [sp, #0x80]
000000000027a4b0	stp	x29, x30, [sp, #0x90]
000000000027a4b4	add	x29, sp, #0x90
000000000027a4b8	mov	x22, x2
000000000027a4bc	mov	x23, x1
000000000027a4c0	mov	x21, x0
000000000027a4c4	add	x19, x0, #0x190
000000000027a4c8	add	x20, x0, #0x198
000000000027a4cc	ldr	x1, [x0, #0x198]
000000000027a4d0	mov	x0, x19
000000000027a4d4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000027a4d8	stp	xzr, xzr, [x21, #0x198]
000000000027a4dc	str	x20, [x21, #0x190]
000000000027a4e0	add	x20, x21, #0x1a8
000000000027a4e4	add	x24, x21, #0x1b0
000000000027a4e8	ldr	x1, [x21, #0x1b0]
000000000027a4ec	mov	x0, x20
000000000027a4f0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000027a4f4	stp	xzr, xzr, [x21, #0x1b0]
000000000027a4f8	str	x24, [x21, #0x1a8]
000000000027a4fc	ldr	x21, [x23]
000000000027a500	ldrh	w8, [x21, #0x30]
000000000027a504	mov	w9, #0x2008
000000000027a508	tst	w8, w9
000000000027a50c	b.ne	0x27a684
000000000027a510	ldr	w8, [x22]
000000000027a514	cmp	w8, #0x1
000000000027a518	b.eq	0x27a538
000000000027a51c	mov	x0, x21
000000000027a520	mov	w1, #0x0
000000000027a524	bl	__ZNK20ccMoleculeOrReaction5CloneEj
000000000027a528	mov	x21, x0
000000000027a52c	str	x0, [x23]
000000000027a530	mov	w8, #0x1
000000000027a534	str	w8, [x22]
000000000027a538	add	x8, sp, #0x20
000000000027a53c	bl	__Z43GetRulesThatReallyShouldBeDisabledByDefaultv
000000000027a540	stp	xzr, xzr, [sp, #0x8]
000000000027a544	str	xzr, [sp, #0x18]
000000000027a548	add	x3, sp, #0x8
000000000027a54c	add	x4, sp, #0x20
000000000027a550	mov	x0, x21
000000000027a554	mov	w1, #0x0
000000000027a558	mov	x2, #0x0
000000000027a55c	bl	__Z11ccNormalizeR20ccMoleculeOrReactiontPP5ccErrPNSt3__16vectorI21ccNormalizationOutputNS4_9allocatorIS6_EEEEPNS5_I19ccNormalizationRuleNS7_ISB_EEEE
000000000027a560	ldr	x8, [x21]
000000000027a564	ldr	x8, [x8, #0xc8]
000000000027a568	mov	x0, x21
000000000027a56c	mov	x1, #0x0
000000000027a570	blr	x8
000000000027a574	str	x0, [sp, #0x48]
000000000027a578	ldp	x8, x9, [sp, #0x8]
000000000027a57c	cmp	x0, #0x0
000000000027a580	ccmp	x8, x9, #0x4, ne
000000000027a584	b.eq	0x27a664
000000000027a588	add	x24, x8, #0x60
000000000027a58c	add	x25, sp, #0x48
000000000027a590	adrp	x22, 1834 ; 0x9a4000
000000000027a594	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000027a598	sub	x0, x24, #0x58
000000000027a59c	bl	__Z17ccIsMapDegenerateRKNSt3__16vectorIiNS_9allocatorIiEEEE
000000000027a5a0	tbnz	w0, #0x0, 0x27a5e8
000000000027a5a4	mov	w0, #0x18
000000000027a5a8	bl	0x889298 ; symbol stub for: __Znwm
000000000027a5ac	mov	x23, x0
000000000027a5b0	stp	xzr, xzr, [x0, #0x8]
000000000027a5b4	str	xzr, [x0]
000000000027a5b8	ldp	x1, x2, [x24, #-0x58]
000000000027a5bc	sub	x8, x2, x1
000000000027a5c0	asr	x3, x8, #2
000000000027a5c4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000027a5c8	str	x25, [sp, #0x40]
000000000027a5cc	add	x1, sp, #0x48
000000000027a5d0	add	x3, sp, #0x40
000000000027a5d4	add	x4, sp, #0x38
000000000027a5d8	mov	x0, x19
000000000027a5dc	mov	x2, x22
000000000027a5e0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
000000000027a5e4	str	x23, [x0, #0x28]
000000000027a5e8	sub	x0, x24, #0x40
000000000027a5ec	bl	__Z17ccIsMapDegenerateRKNSt3__16vectorIiNS_9allocatorIiEEEE
000000000027a5f0	tbnz	w0, #0x0, 0x27a638
000000000027a5f4	mov	w0, #0x18
000000000027a5f8	bl	0x889298 ; symbol stub for: __Znwm
000000000027a5fc	mov	x23, x0
000000000027a600	stp	xzr, xzr, [x0, #0x8]
000000000027a604	str	xzr, [x0]
000000000027a608	ldp	x1, x2, [x24, #-0x40]
000000000027a60c	sub	x8, x2, x1
000000000027a610	asr	x3, x8, #2
000000000027a614	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000027a618	str	x25, [sp, #0x40]
000000000027a61c	add	x1, sp, #0x48
000000000027a620	add	x3, sp, #0x40
000000000027a624	add	x4, sp, #0x38
000000000027a628	mov	x0, x20
000000000027a62c	mov	x2, x22
000000000027a630	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
000000000027a634	str	x23, [x0, #0x28]
000000000027a638	ldr	x1, [sp, #0x48]
000000000027a63c	ldr	x8, [x21]
000000000027a640	ldr	x8, [x8, #0xc8]
000000000027a644	mov	x0, x21
000000000027a648	blr	x8
000000000027a64c	str	x0, [sp, #0x48]
000000000027a650	ldr	x8, [sp, #0x10]
000000000027a654	cmp	x0, #0x0
000000000027a658	ccmp	x24, x8, #0x4, ne
000000000027a65c	add	x24, x24, #0x60
000000000027a660	b.ne	0x27a598
000000000027a664	add	x8, sp, #0x8
000000000027a668	str	x8, [sp, #0x48]
000000000027a66c	add	x0, sp, #0x48
000000000027a670	bl	__ZNSt3__16vectorI21ccNormalizationOutputNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000027a674	ldr	x0, [sp, #0x20]
000000000027a678	cbz	x0, 0x27a684
000000000027a67c	str	x0, [sp, #0x28]
000000000027a680	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027a684	ldp	x29, x30, [sp, #0x90]
000000000027a688	ldp	x20, x19, [sp, #0x80]
000000000027a68c	ldp	x22, x21, [sp, #0x70]
000000000027a690	ldp	x24, x23, [sp, #0x60]
000000000027a694	ldp	x26, x25, [sp, #0x50]
000000000027a698	add	sp, sp, #0xa0
000000000027a69c	ret
000000000027a6a0	b	0x27a6bc
000000000027a6a4	b	0x27a6bc
000000000027a6a8	b	0x27a6ac
000000000027a6ac	mov	x19, x0
000000000027a6b0	mov	x0, x23
000000000027a6b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027a6b8	b	0x27a6c0
000000000027a6bc	mov	x19, x0
000000000027a6c0	add	x8, sp, #0x8
000000000027a6c4	str	x8, [sp, #0x48]
000000000027a6c8	add	x0, sp, #0x48
000000000027a6cc	bl	__ZNSt3__16vectorI21ccNormalizationOutputNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000027a6d0	ldr	x0, [sp, #0x20]
000000000027a6d4	cbz	x0, 0x27a6e0
000000000027a6d8	str	x0, [sp, #0x28]
000000000027a6dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027a6e0	mov	x0, x19
000000000027a6e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::FindHitHighlighting(ccMoleculeOrReaction const&, bool, ccSet&, ccSet&, AbasHitMapPerComponent*, unsigned short)`

- **符号原名**：`__ZN11ccAbasQuery19FindHitHighlightingERK20ccMoleculeOrReactionbR5ccSetS4_P22AbasHitMapPerComponentt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：126 行

```asm
000000000027b0f0	sub	sp, sp, #0x110
000000000027b0f4	stp	x28, x27, [sp, #0xb0]
000000000027b0f8	stp	x26, x25, [sp, #0xc0]
000000000027b0fc	stp	x24, x23, [sp, #0xd0]
000000000027b100	stp	x22, x21, [sp, #0xe0]
000000000027b104	stp	x20, x19, [sp, #0xf0]
000000000027b108	stp	x29, x30, [sp, #0x100]
000000000027b10c	add	x29, sp, #0x100
000000000027b110	str	w6, [sp, #0x1c]
000000000027b114	mov	x21, x5
000000000027b118	mov	x19, x4
000000000027b11c	mov	x22, x3
000000000027b120	mov	x23, x2
000000000027b124	str	x1, [sp, #0x10]
000000000027b128	mov	x26, x0
000000000027b12c	mov	x0, x3
000000000027b130	bl	__ZN5ccSet5clearEv
000000000027b134	mov	x0, x19
000000000027b138	bl	__ZN5ccSet5clearEv
000000000027b13c	cbz	x21, 0x27b14c
000000000027b140	mov	x0, x21
000000000027b144	mov	w1, #0x1
000000000027b148	bl	__ZNSt3__16vectorI10AbasHitMapNS_9allocatorIS1_EEE6resizeEm
000000000027b14c	ldr	x28, [x26, #0x50]
000000000027b150	ldp	x25, x8, [x28]
000000000027b154	cmp	x8, x25
000000000027b158	b.eq	0x27b274
000000000027b15c	mov	x27, #0x0
000000000027b160	mov	x20, #0x0
000000000027b164	eor	w9, w23, #0x1
000000000027b168	str	w9, [sp, #0xc]
000000000027b16c	add	x26, x26, #0x58
000000000027b170	adrp	x9, 1834 ; 0x9a5000
000000000027b174	add	x9, x9, #0xb20
000000000027b178	add	x24, x9, #0x10
000000000027b17c	add	x9, x25, x27
000000000027b180	ldrb	w9, [x9, #0x51]
000000000027b184	cbz	w9, 0x27b248
000000000027b188	ldr	w8, [x22, #0x50]
000000000027b18c	cmn	w8, #0x1
000000000027b190	mov	w8, #0x1f4
000000000027b194	mov	w9, #0xbb8
000000000027b198	csel	w1, w9, w8, eq
000000000027b19c	add	x0, sp, #0x68
000000000027b1a0	mov	w2, #0x0
000000000027b1a4	bl	__ZN9csTimeoutC2Eib
000000000027b1a8	ldr	x1, [x25, x27]
000000000027b1ac	add	x0, sp, #0x48
000000000027b1b0	add	x4, sp, #0x68
000000000027b1b4	mov	w2, #0x1
000000000027b1b8	mov	x3, x26
000000000027b1bc	ldr	w5, [sp, #0xc]
000000000027b1c0	ldr	w6, [sp, #0x1c]
000000000027b1c4	bl	__ZN4ABASC1ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP14csTimeout_Basebt
000000000027b1c8	stp	x22, x19, [sp, #0x20]
000000000027b1cc	add	x8, sp, #0x48
000000000027b1d0	stp	x8, x21, [sp, #0x30]
000000000027b1d4	strb	w23, [sp, #0x40]
000000000027b1d8	add	x0, sp, #0x48
000000000027b1dc	add	x3, sp, #0x20
000000000027b1e0	ldr	x1, [sp, #0x10]
000000000027b1e4	adrp	x2, 0 ; 0x27b000
000000000027b1e8	add	x2, x2, #0x2e8
000000000027b1ec	mov	x4, #0x0
000000000027b1f0	mov	x5, #0x0
000000000027b1f4	mov	w6, #0x1
000000000027b1f8	bl	__ZN8ABASBase9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
000000000027b1fc	tbnz	w23, #0x0, 0x27b21c
000000000027b200	mov	w25, #0x0
000000000027b204	ldr	w8, [x22, #0x50]
000000000027b208	cmn	w8, #0x1
000000000027b20c	b.ne	0x27b220
000000000027b210	ldr	w8, [x19, #0x50]
000000000027b214	cmn	w8, #0x1
000000000027b218	b.ne	0x27b220
000000000027b21c	mov	w25, #0x1
000000000027b220	add	x0, sp, #0x48
000000000027b224	bl	__ZN8ABASBaseD2Ev
000000000027b228	str	x24, [sp, #0x68]
000000000027b22c	ldr	x0, [sp, #0xa0]
000000000027b230	cbz	x0, 0x27b240
000000000027b234	ldr	x8, [x0]
000000000027b238	ldr	x8, [x8, #0x8]
000000000027b23c	blr	x8
000000000027b240	cbz	w25, 0x27b274
000000000027b244	ldp	x25, x8, [x28]
000000000027b248	add	x20, x20, #0x1
000000000027b24c	sub	x9, x8, x25
000000000027b250	asr	x9, x9, #3
000000000027b254	mov	x10, #0x8ba3
000000000027b258	movk	x10, #0xba2e, lsl #16
000000000027b25c	movk	x10, #0xa2e8, lsl #32
000000000027b260	movk	x10, #0x2e8b, lsl #48
000000000027b264	mul	x9, x9, x10
000000000027b268	add	x27, x27, #0x58
000000000027b26c	cmp	x9, x20
000000000027b270	b.hi	0x27b17c
000000000027b274	ldr	w8, [x22, #0x50]
000000000027b278	ldr	w9, [x19, #0x50]
000000000027b27c	and	w8, w8, w9
000000000027b280	cmn	w8, #0x1
000000000027b284	cset	w0, ne
000000000027b288	ldp	x29, x30, [sp, #0x100]
000000000027b28c	ldp	x20, x19, [sp, #0xf0]
000000000027b290	ldp	x22, x21, [sp, #0xe0]
000000000027b294	ldp	x24, x23, [sp, #0xd0]
000000000027b298	ldp	x26, x25, [sp, #0xc0]
000000000027b29c	ldp	x28, x27, [sp, #0xb0]
000000000027b2a0	add	sp, sp, #0x110
000000000027b2a4	ret
000000000027b2a8	mov	x19, x0
000000000027b2ac	add	x0, sp, #0x48
000000000027b2b0	bl	__ZN8ABASBaseD2Ev
000000000027b2b4	b	0x27b2bc
000000000027b2b8	mov	x19, x0
000000000027b2bc	adrp	x8, 1834 ; 0x9a5000
000000000027b2c0	add	x8, x8, #0xb20
000000000027b2c4	add	x8, x8, #0x10
000000000027b2c8	str	x8, [sp, #0x68]
000000000027b2cc	ldr	x0, [sp, #0xa0]
000000000027b2d0	cbz	x0, 0x27b2e0
000000000027b2d4	ldr	x8, [x0]
000000000027b2d8	ldr	x8, [x8, #0x8]
000000000027b2dc	blr	x8
000000000027b2e0	mov	x0, x19
000000000027b2e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::ccAbasQuery(ccMoleculeOrReaction const&, ccSearchOptions const&, csTimeout*, bool (*)(AbasHitMapPerComponent const&, void*), void*)`

- **符号原名**：`__ZN11ccAbasQueryC2ERK20ccMoleculeOrReactionRK15ccSearchOptionsP9csTimeoutPFbRK22AbasHitMapPerComponentPvESB_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
0000000000278ef8	sub	sp, sp, #0xa0
0000000000278efc	stp	x28, x27, [sp, #0x40]
0000000000278f00	stp	x26, x25, [sp, #0x50]
0000000000278f04	stp	x24, x23, [sp, #0x60]
0000000000278f08	stp	x22, x21, [sp, #0x70]
0000000000278f0c	stp	x20, x19, [sp, #0x80]
0000000000278f10	stp	x29, x30, [sp, #0x90]
0000000000278f14	add	x29, sp, #0x90
0000000000278f18	mov	x22, x5
0000000000278f1c	mov	x27, x4
0000000000278f20	mov	x19, x3
0000000000278f24	mov	x26, x2
0000000000278f28	mov	x24, x1
0000000000278f2c	mov	x20, x0
0000000000278f30	adrp	x8, 1867 ; 0x9c3000
0000000000278f34	add	x8, x8, #0x318
0000000000278f38	str	x8, [x0], #0x8
0000000000278f3c	str	x0, [sp, #0x30]
0000000000278f40	bl	__ZN15ccQueryManifoldC1Ev
0000000000278f44	mov	x21, x20
0000000000278f48	stp	xzr, xzr, [x21, #0x18]!
0000000000278f4c	str	xzr, [x21, #0x10]
0000000000278f50	mov	x9, x21
0000000000278f54	str	xzr, [x9, #0x20]!
0000000000278f58	mov	x8, x21
0000000000278f5c	str	x9, [sp, #0x28]
0000000000278f60	str	x9, [x8, #0x18]!
0000000000278f64	str	x8, [sp, #0x38]
0000000000278f68	add	x0, x21, #0x40
0000000000278f6c	stp	xzr, xzr, [x21, #0x30]
0000000000278f70	str	xzr, [x21, #0x28]
0000000000278f74	mov	w1, #0x0
0000000000278f78	bl	__ZN15ccSearchOptionsC2Eb
0000000000278f7c	mov	x25, x20
0000000000278f80	str	xzr, [x25, #0xa8]!
0000000000278f84	stur	wzr, [x25, #-0xc]
0000000000278f88	sturb	wzr, [x25, #-0x6]
0000000000278f8c	str	xzr, [x25, #0x20]
0000000000278f90	add	x0, x25, #0x28
0000000000278f94	stp	xzr, xzr, [x25, #-0x20]
0000000000278f98	stur	xzr, [x25, #-0x28]
0000000000278f9c	sturb	wzr, [x25, #-0x10]
0000000000278fa0	stp	xzr, xzr, [x25, #0x8]
0000000000278fa4	str	wzr, [x25, #0x18]
0000000000278fa8	mov	w1, #0x2
0000000000278fac	mov	w2, #0x0
0000000000278fb0	mov	w3, #0x0
0000000000278fb4	mov	w4, #-0x1
0000000000278fb8	mov	w5, #0x0
0000000000278fbc	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
0000000000278fc0	str	x0, [sp, #0x20]
0000000000278fc4	add	x0, x20, #0x120
0000000000278fc8	str	x0, [sp, #0x18]
0000000000278fcc	mov	w1, #-0x1
0000000000278fd0	bl	__ZN5ccSetC1Ei
0000000000278fd4	strb	wzr, [x20, #0x178]
0000000000278fd8	add	x8, x20, #0x17c
0000000000278fdc	add	x10, x20, #0x190
0000000000278fe0	add	x28, x20, #0x198
0000000000278fe4	str	wzr, [x20, #0x18c]
0000000000278fe8	add	x9, x20, #0x184
0000000000278fec	str	xzr, [x9]
0000000000278ff0	str	xzr, [x8]
0000000000278ff4	stp	x28, xzr, [x20, #0x190]
0000000000278ff8	add	x8, x20, #0x1a8
0000000000278ffc	stp	x8, x10, [sp, #0x8]
0000000000279000	add	x23, x20, #0x1b0
0000000000279004	stp	xzr, xzr, [x20, #0x1b0]
0000000000279008	stp	xzr, x23, [x20, #0x1a0]
000000000027900c	mov	x0, x20
0000000000279010	mov	x1, x24
0000000000279014	mov	x2, x26
0000000000279018	mov	x3, x19
000000000027901c	mov	x4, x27
0000000000279020	mov	x5, x22
0000000000279024	bl	__ZN11ccAbasQuery9ConstructERK20ccMoleculeOrReactionRK15ccSearchOptionsP14csTimeout_BasePFbRK22AbasHitMapPerComponentPvESB_
0000000000279028	mov	x0, x20
000000000027902c	ldp	x29, x30, [sp, #0x90]
0000000000279030	ldp	x20, x19, [sp, #0x80]
0000000000279034	ldp	x22, x21, [sp, #0x70]
0000000000279038	ldp	x24, x23, [sp, #0x60]
000000000027903c	ldp	x26, x25, [sp, #0x50]
0000000000279040	ldp	x28, x27, [sp, #0x40]
0000000000279044	add	sp, sp, #0xa0
0000000000279048	ret
000000000027904c	mov	x22, x0
0000000000279050	ldr	x1, [x23]
0000000000279054	ldr	x0, [sp, #0x8]
0000000000279058	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000027905c	ldr	x1, [x28]
0000000000279060	ldr	x0, [sp, #0x10]
0000000000279064	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
0000000000279068	ldr	x0, [sp, #0x18]
000000000027906c	bl	__ZN5ccSetD1Ev
0000000000279070	b	0x279078
0000000000279074	mov	x22, x0
0000000000279078	ldr	x0, [sp, #0x20]
000000000027907c	bl	__ZN16ScreenParametersD1Ev
0000000000279080	b	0x279088
0000000000279084	mov	x22, x0
0000000000279088	ldrsb	w8, [x20, #0xbf]
000000000027908c	tbz	w8, #0x1f, 0x2790a0
0000000000279090	ldr	x0, [x25]
0000000000279094	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000279098	b	0x2790a0
000000000027909c	mov	x22, x0
00000000002790a0	ldr	x8, [sp, #0x28]
00000000002790a4	ldr	x1, [x8]
00000000002790a8	ldr	x0, [sp, #0x38]
00000000002790ac	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersP19ccVersionedManifoldEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000002790b0	ldr	x0, [x21]
00000000002790b4	cbz	x0, 0x2790c0
00000000002790b8	str	x0, [x20, #0x20]
00000000002790bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002790c0	ldr	x0, [sp, #0x30]
00000000002790c4	bl	__ZN15ccQueryManifoldD1Ev
00000000002790c8	mov	x0, x22
00000000002790cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::CompareBitscreens_WithinManifold(ccVersionedManifold const&, void const*, bool)`

- **符号原名**：`__ZN11ccAbasQuery32CompareBitscreens_WithinManifoldERK19ccVersionedManifoldPKvb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
000000000027ad6c	sub	sp, sp, #0xc0
000000000027ad70	stp	x28, x27, [sp, #0x60]
000000000027ad74	stp	x26, x25, [sp, #0x70]
000000000027ad78	stp	x24, x23, [sp, #0x80]
000000000027ad7c	stp	x22, x21, [sp, #0x90]
000000000027ad80	stp	x20, x19, [sp, #0xa0]
000000000027ad84	stp	x29, x30, [sp, #0xb0]
000000000027ad88	add	x29, sp, #0xb0
000000000027ad8c	mov	x19, x3
000000000027ad90	mov	x20, x2
000000000027ad94	mov	x21, x1
000000000027ad98	mov	x22, x0
000000000027ad9c	add	x23, x0, #0x8
000000000027ada0	mov	x0, x23
000000000027ada4	bl	__ZNK15ccQueryManifold13NumInManifoldEv
000000000027ada8	mov	x1, x0
000000000027adac	add	x0, sp, #0x8
000000000027adb0	bl	__ZN5ccSetC1Ei
000000000027adb4	mov	x26, #0x0
000000000027adb8	mov	x25, #0x0
000000000027adbc	add	x24, x22, #0x120
000000000027adc0	mov	w28, #0x1
000000000027adc4	mov	x0, x23
000000000027adc8	bl	__ZNK15ccQueryManifold13NumInManifoldEv
000000000027adcc	cmp	x25, w0, sxtw
000000000027add0	b.ge	0x27ae7c
000000000027add4	ldr	x9, [x21]
000000000027add8	add	x27, x9, x26
000000000027addc	ldrb	w8, [x27, #0x50]
000000000027ade0	cbz	w8, 0x27ae2c
000000000027ade4	tbnz	w28, #0x0, 0x27adf4
000000000027ade8	ldrb	w10, [x27, #0x51]
000000000027adec	mov	x0, x24
000000000027adf0	cbz	w10, 0x27ae30
000000000027adf4	add	x8, x9, x26
000000000027adf8	ldr	x1, [x8, #0x8]
000000000027adfc	mov	x0, x22
000000000027ae00	mov	x2, x20
000000000027ae04	mov	x3, x19
000000000027ae08	bl	__ZN11ccAbasQuery21CompareBitscreens_OneERK8ccScreenPKvb
000000000027ae0c	cbz	w0, 0x27ae44
000000000027ae10	cmn	w0, #0x1
000000000027ae14	b.ne	0x27ae54
000000000027ae18	mov	x0, x24
000000000027ae1c	mov	x1, x25
000000000027ae20	mov	w2, #0x0
000000000027ae24	bl	__ZN5ccSet6SetMemEib
000000000027ae28	b	0x27ae58
000000000027ae2c	add	x0, sp, #0x8
000000000027ae30	cmp	w8, #0x0
000000000027ae34	cset	w2, eq
000000000027ae38	mov	x1, x25
000000000027ae3c	bl	__ZN5ccSet6SetMemEib
000000000027ae40	b	0x27ae70
000000000027ae44	mov	w28, #0x0
000000000027ae48	mov	w8, #0x1
000000000027ae4c	strb	w8, [x22, #0x178]
000000000027ae50	b	0x27ae58
000000000027ae54	mov	w28, #0x0
000000000027ae58	ldrb	w8, [x27, #0x51]
000000000027ae5c	cbnz	w8, 0x27ae70
000000000027ae60	mov	x0, x24
000000000027ae64	mov	x1, x25
000000000027ae68	mov	w2, #0x0
000000000027ae6c	bl	__ZN5ccSet6SetMemEib
000000000027ae70	add	x25, x25, #0x1
000000000027ae74	add	x26, x26, #0x58
000000000027ae78	b	0x27adc4
000000000027ae7c	tbz	w28, #0x0, 0x27ae8c
000000000027ae80	add	x1, sp, #0x8
000000000027ae84	mov	x0, x24
000000000027ae88	bl	__ZN5ccSetmIERKS_
000000000027ae8c	add	x0, sp, #0x8
000000000027ae90	bl	__ZN5ccSetD1Ev
000000000027ae94	ldp	x29, x30, [sp, #0xb0]
000000000027ae98	ldp	x20, x19, [sp, #0xa0]
000000000027ae9c	ldp	x22, x21, [sp, #0x90]
000000000027aea0	ldp	x24, x23, [sp, #0x80]
000000000027aea4	ldp	x26, x25, [sp, #0x70]
000000000027aea8	ldp	x28, x27, [sp, #0x60]
000000000027aeac	add	sp, sp, #0xc0
000000000027aeb0	ret
000000000027aeb4	b	0x27aec0
000000000027aeb8	b	0x27aec0
000000000027aebc	b	0x27aec0
000000000027aec0	mov	x19, x0
000000000027aec4	add	x0, sp, #0x8
000000000027aec8	bl	__ZN5ccSetD1Ev
000000000027aecc	mov	x0, x19
000000000027aed0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::ccAbasQuery()`

- **符号原名**：`__ZN11ccAbasQueryC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
0000000000278d94	stp	x26, x25, [sp, #-0x50]!
0000000000278d98	stp	x24, x23, [sp, #0x10]
0000000000278d9c	stp	x22, x21, [sp, #0x20]
0000000000278da0	stp	x20, x19, [sp, #0x30]
0000000000278da4	stp	x29, x30, [sp, #0x40]
0000000000278da8	add	x29, sp, #0x40
0000000000278dac	mov	x19, x0
0000000000278db0	adrp	x8, 1867 ; 0x9c3000
0000000000278db4	add	x8, x8, #0x318
0000000000278db8	mov	x20, x0
0000000000278dbc	str	x8, [x20], #0x8
0000000000278dc0	mov	x0, x20
0000000000278dc4	bl	__ZN15ccQueryManifoldC1Ev
0000000000278dc8	mov	x23, x19
0000000000278dcc	stp	xzr, xzr, [x23, #0x18]!
0000000000278dd0	str	xzr, [x23, #0x10]
0000000000278dd4	mov	x24, x23
0000000000278dd8	str	xzr, [x24, #0x20]!
0000000000278ddc	mov	x21, x23
0000000000278de0	str	x24, [x21, #0x18]!
0000000000278de4	add	x0, x23, #0x40
0000000000278de8	stp	xzr, xzr, [x23, #0x30]
0000000000278dec	str	xzr, [x23, #0x28]
0000000000278df0	mov	w1, #0x0
0000000000278df4	bl	__ZN15ccSearchOptionsC2Eb
0000000000278df8	mov	x25, x19
0000000000278dfc	str	xzr, [x25, #0xa8]!
0000000000278e00	stur	wzr, [x25, #-0x30]
0000000000278e04	str	xzr, [x25, #0x20]
0000000000278e08	add	x22, x25, #0x28
0000000000278e0c	stp	xzr, xzr, [x25, #-0x20]
0000000000278e10	stur	xzr, [x25, #-0x28]
0000000000278e14	sturb	wzr, [x25, #-0x10]
0000000000278e18	stur	wzr, [x25, #-0xc]
0000000000278e1c	stur	wzr, [x25, #-0x9]
0000000000278e20	stp	xzr, xzr, [x25, #0x8]
0000000000278e24	str	wzr, [x25, #0x18]
0000000000278e28	mov	x0, x22
0000000000278e2c	mov	w1, #0x2
0000000000278e30	mov	w2, #0x0
0000000000278e34	mov	w3, #0x0
0000000000278e38	mov	w4, #-0x1
0000000000278e3c	mov	w5, #0x0
0000000000278e40	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
0000000000278e44	add	x0, x19, #0x120
0000000000278e48	mov	w1, #-0x1
0000000000278e4c	bl	__ZN5ccSetC1Ei
0000000000278e50	strb	wzr, [x19, #0x178]
0000000000278e54	add	x8, x19, #0x17c
0000000000278e58	add	x9, x19, #0x198
0000000000278e5c	str	wzr, [x19, #0x18c]
0000000000278e60	add	x10, x19, #0x184
0000000000278e64	str	xzr, [x10]
0000000000278e68	str	xzr, [x8]
0000000000278e6c	stp	x9, xzr, [x19, #0x190]
0000000000278e70	add	x8, x19, #0x1b0
0000000000278e74	stp	xzr, xzr, [x19, #0x1b0]
0000000000278e78	stp	xzr, x8, [x19, #0x1a0]
0000000000278e7c	mov	x0, x19
0000000000278e80	ldp	x29, x30, [sp, #0x40]
0000000000278e84	ldp	x20, x19, [sp, #0x30]
0000000000278e88	ldp	x22, x21, [sp, #0x20]
0000000000278e8c	ldp	x24, x23, [sp, #0x10]
0000000000278e90	ldp	x26, x25, [sp], #0x50
0000000000278e94	ret
0000000000278e98	mov	x8, x22
0000000000278e9c	mov	x22, x0
0000000000278ea0	mov	x0, x8
0000000000278ea4	bl	__ZN16ScreenParametersD1Ev
0000000000278ea8	b	0x278eb0
0000000000278eac	mov	x22, x0
0000000000278eb0	ldrsb	w8, [x19, #0xbf]
0000000000278eb4	tbz	w8, #0x1f, 0x278ec8
0000000000278eb8	ldr	x0, [x25]
0000000000278ebc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000278ec0	b	0x278ec8
0000000000278ec4	mov	x22, x0
0000000000278ec8	ldr	x1, [x24]
0000000000278ecc	mov	x0, x21
0000000000278ed0	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersP19ccVersionedManifoldEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000278ed4	ldr	x0, [x23]
0000000000278ed8	cbz	x0, 0x278ee4
0000000000278edc	str	x0, [x19, #0x20]
0000000000278ee0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000278ee4	mov	x0, x20
0000000000278ee8	bl	__ZN15ccQueryManifoldD1Ev
0000000000278eec	mov	x0, x22
0000000000278ef0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::TargetPassesAbas()`

- **符号原名**：`__ZN11ccAbasQuery16TargetPassesAbasEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
000000000027aa18	sub	sp, sp, #0x40
000000000027aa1c	stp	x22, x21, [sp, #0x10]
000000000027aa20	stp	x20, x19, [sp, #0x20]
000000000027aa24	stp	x29, x30, [sp, #0x30]
000000000027aa28	add	x29, sp, #0x30
000000000027aa2c	mov	x19, x0
000000000027aa30	ldr	w8, [x0, #0x58]
000000000027aa34	and	w8, w8, #0x3
000000000027aa38	cmp	w8, #0x2
000000000027aa3c	b.ne	0x27aa54
000000000027aa40	ldr	w8, [x19, #0x188]
000000000027aa44	cbz	w8, 0x27aa54
000000000027aa48	cmp	w8, #0x1
000000000027aa4c	cset	w19, eq
000000000027aa50	b	0x27ab20
000000000027aa54	ldr	x8, [x19, #0xc8]
000000000027aa58	ldp	x0, x9, [x8, #0x10]
000000000027aa5c	blr	x9
000000000027aa60	cbz	x0, 0x27aaa0
000000000027aa64	mov	x20, x0
000000000027aa68	ldr	x8, [x19, #0xc8]
000000000027aa6c	ldr	w8, [x8, #0x28]
000000000027aa70	ubfx	w21, w8, #1, #1
000000000027aa74	str	w21, [sp, #0xc]
000000000027aa78	tbnz	w8, #0x3, 0x27aaa8
000000000027aa7c	mov	x0, x19
000000000027aa80	mov	x1, x20
000000000027aa84	bl	__ZN11ccAbasQuery11CompareAbasERK16ccAbasTargetInfo
000000000027aa88	mov	x19, x0
000000000027aa8c	cbz	w21, 0x27ab20
000000000027aa90	mov	x0, x20
000000000027aa94	bl	__ZN16ccAbasTargetInfoD1Ev
000000000027aa98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027aa9c	b	0x27ab20
000000000027aaa0	mov	w19, #0x0
000000000027aaa4	b	0x27ab20
000000000027aaa8	str	x20, [sp]
000000000027aaac	tbnz	w8, #0x0, 0x27aacc
000000000027aab0	mov	x1, sp
000000000027aab4	add	x2, sp, #0xc
000000000027aab8	mov	x0, x19
000000000027aabc	bl	__ZN11ccAbasQuery22NormalizeIfAppropriateERPK20ccMoleculeOrReactionR17TransferOwnership
000000000027aac0	ldr	x20, [sp]
000000000027aac4	ldr	w21, [sp, #0xc]
000000000027aac8	b	0x27aafc
000000000027aacc	add	x0, x19, #0x190
000000000027aad0	add	x22, x19, #0x198
000000000027aad4	ldr	x1, [x19, #0x198]
000000000027aad8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000027aadc	stp	xzr, xzr, [x19, #0x198]
000000000027aae0	str	x22, [x19, #0x190]
000000000027aae4	add	x0, x19, #0x1a8
000000000027aae8	add	x22, x19, #0x1b0
000000000027aaec	ldr	x1, [x19, #0x1b0]
000000000027aaf0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000027aaf4	stp	xzr, xzr, [x19, #0x1b0]
000000000027aaf8	str	x22, [x19, #0x1a8]
000000000027aafc	mov	x0, x19
000000000027ab00	mov	x1, x20
000000000027ab04	bl	__ZN11ccAbasQuery11CompareAbasERK20ccMoleculeOrReaction
000000000027ab08	mov	x19, x0
000000000027ab0c	cbz	w21, 0x27ab20
000000000027ab10	ldr	x8, [x20]
000000000027ab14	ldr	x8, [x8, #0x8]
000000000027ab18	mov	x0, x20
000000000027ab1c	blr	x8
000000000027ab20	mov	x0, x19
000000000027ab24	ldp	x29, x30, [sp, #0x30]
000000000027ab28	ldp	x20, x19, [sp, #0x20]
000000000027ab2c	ldp	x22, x21, [sp, #0x10]
000000000027ab30	add	sp, sp, #0x40
000000000027ab34	ret
```

### `ccAbasQuery::TargetMatches(ccMoleculeOrReaction const*, TransferOwnership, bool)`

- **符号原名**：`__ZN11ccAbasQuery13TargetMatchesEPK20ccMoleculeOrReaction17TransferOwnershipb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
000000000027a790	sub	sp, sp, #0x40
000000000027a794	stp	x22, x21, [sp, #0x10]
000000000027a798	stp	x20, x19, [sp, #0x20]
000000000027a79c	stp	x29, x30, [sp, #0x30]
000000000027a7a0	add	x29, sp, #0x30
000000000027a7a4	str	x1, [sp, #0x8]
000000000027a7a8	str	w2, [sp, #0x4]
000000000027a7ac	cbz	x1, 0x27a7dc
000000000027a7b0	mov	x19, x0
000000000027a7b4	ldr	x8, [x0, #0x50]
000000000027a7b8	str	x8, [x0, #0x48]
000000000027a7bc	cbz	w3, 0x27a7e4
000000000027a7c0	add	x1, sp, #0x8
000000000027a7c4	add	x2, sp, #0x4
000000000027a7c8	mov	x0, x19
000000000027a7cc	bl	__ZN11ccAbasQuery22NormalizeIfAppropriateERPK20ccMoleculeOrReactionR17TransferOwnership
000000000027a7d0	ldr	w21, [sp, #0x4]
000000000027a7d4	ldr	x20, [sp, #0x8]
000000000027a7d8	b	0x27a81c
000000000027a7dc	mov	w19, #0x0
000000000027a7e0	b	0x27a860
000000000027a7e4	mov	x21, x2
000000000027a7e8	mov	x20, x1
000000000027a7ec	add	x0, x19, #0x190
000000000027a7f0	add	x22, x19, #0x198
000000000027a7f4	ldr	x1, [x19, #0x198]
000000000027a7f8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000027a7fc	stp	xzr, xzr, [x19, #0x198]
000000000027a800	str	x22, [x19, #0x190]
000000000027a804	add	x0, x19, #0x1a8
000000000027a808	add	x22, x19, #0x1b0
000000000027a80c	ldr	x1, [x19, #0x1b0]
000000000027a810	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000027a814	stp	xzr, xzr, [x19, #0x1b0]
000000000027a818	str	x22, [x19, #0x1a8]
000000000027a81c	cmp	w21, #0x1
000000000027a820	csel	x21, x20, xzr, eq
000000000027a824	add	x0, x19, #0x8
000000000027a828	bl	__ZNK15ccQueryManifold13NumInManifoldEv
000000000027a82c	mov	x1, x0
000000000027a830	add	x0, x19, #0x120
000000000027a834	bl	__ZN5ccSet4FillEi
000000000027a838	strb	wzr, [x19, #0x178]
000000000027a83c	mov	x0, x19
000000000027a840	mov	x1, x20
000000000027a844	bl	__ZN11ccAbasQuery11CompareAbasERK20ccMoleculeOrReaction
000000000027a848	mov	x19, x0
000000000027a84c	cbz	x21, 0x27a860
000000000027a850	ldr	x8, [x21]
000000000027a854	ldr	x8, [x8, #0x8]
000000000027a858	mov	x0, x21
000000000027a85c	blr	x8
000000000027a860	mov	x0, x19
000000000027a864	ldp	x29, x30, [sp, #0x30]
000000000027a868	ldp	x20, x19, [sp, #0x20]
000000000027a86c	ldp	x22, x21, [sp, #0x10]
000000000027a870	add	sp, sp, #0x40
000000000027a874	ret
000000000027a878	mov	x19, x0
000000000027a87c	cbz	x21, 0x27a890
000000000027a880	ldr	x8, [x21]
000000000027a884	ldr	x8, [x8, #0x8]
000000000027a888	mov	x0, x21
000000000027a88c	blr	x8
000000000027a890	mov	x0, x19
000000000027a894	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::Deallocate()`

- **符号原名**：`__ZN11ccAbasQuery10DeallocateEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
000000000027954c	sub	sp, sp, #0x50
0000000000279550	stp	x24, x23, [sp, #0x10]
0000000000279554	stp	x22, x21, [sp, #0x20]
0000000000279558	stp	x20, x19, [sp, #0x30]
000000000027955c	stp	x29, x30, [sp, #0x40]
0000000000279560	add	x29, sp, #0x40
0000000000279564	mov	x19, x0
0000000000279568	mov	x20, x0
000000000027956c	ldr	x23, [x20, #0x30]!
0000000000279570	add	x22, x20, #0x8
0000000000279574	cmp	x23, x22
0000000000279578	b.eq	0x2795e0
000000000027957c	ldr	x21, [x23, #0x70]
0000000000279580	mov	x0, x21
0000000000279584	bl	__ZN19ccVersionedManifold6DeleteEv
0000000000279588	cbz	x21, 0x2795a8
000000000027958c	add	x0, x21, #0x18
0000000000279590	bl	__ZN16ScreenParametersD1Ev
0000000000279594	str	x21, [sp, #0x8]
0000000000279598	add	x0, sp, #0x8
000000000027959c	bl	__ZNSt3__16vectorI20ccOneQueryInManifoldNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002795a0	mov	x0, x21
00000000002795a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002795a8	ldr	x9, [x23, #0x8]
00000000002795ac	cbz	x9, 0x2795c0
00000000002795b0	mov	x8, x9
00000000002795b4	ldr	x9, [x9]
00000000002795b8	cbnz	x9, 0x2795b0
00000000002795bc	b	0x2795d4
00000000002795c0	ldr	x8, [x23, #0x10]
00000000002795c4	ldr	x9, [x8]
00000000002795c8	cmp	x9, x23
00000000002795cc	mov	x23, x8
00000000002795d0	b.ne	0x2795c0
00000000002795d4	mov	x23, x8
00000000002795d8	cmp	x8, x22
00000000002795dc	b.ne	0x27957c
00000000002795e0	ldr	x1, [x19, #0x38]
00000000002795e4	mov	x0, x20
00000000002795e8	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersP19ccVersionedManifoldEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000002795ec	stp	xzr, xzr, [x19, #0x38]
00000000002795f0	str	x22, [x19, #0x30]
00000000002795f4	add	x0, x19, #0x8
00000000002795f8	add	x1, x19, #0x58
00000000002795fc	str	xzr, [x19, #0x50]
0000000000279600	mov	x2, #0x0
0000000000279604	mov	w3, #0x0
0000000000279608	bl	__ZN15ccQueryManifold6SetMolERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership
000000000027960c	add	x0, x19, #0x18
0000000000279610	bl	__Z26csEraseContainerOfPointersINSt3__16vectorIP15ccQueryManifoldNS0_9allocatorIS3_EEEEEvRT_
0000000000279614	ldrb	w8, [x19, #0x98]
0000000000279618	cbz	w8, 0x279630
000000000027961c	ldr	x0, [x19, #0x90]
0000000000279620	cbz	x0, 0x279630
0000000000279624	ldr	x8, [x0]
0000000000279628	ldr	x8, [x8, #0x8]
000000000027962c	blr	x8
0000000000279630	str	xzr, [x19, #0x90]
0000000000279634	ldp	x29, x30, [sp, #0x40]
0000000000279638	ldp	x20, x19, [sp, #0x30]
000000000027963c	ldp	x22, x21, [sp, #0x20]
0000000000279640	ldp	x24, x23, [sp, #0x10]
0000000000279644	add	sp, sp, #0x50
0000000000279648	ret
```

### `ccAbasQuery::PrepSSSMatch()`

- **符号原名**：`__ZN11ccAbasQuery12PrepSSSMatchEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
00000000002796d8	sub	sp, sp, #0x80
00000000002796dc	stp	x22, x21, [sp, #0x50]
00000000002796e0	stp	x20, x19, [sp, #0x60]
00000000002796e4	stp	x29, x30, [sp, #0x70]
00000000002796e8	add	x29, sp, #0x70
00000000002796ec	mov	x19, x0
00000000002796f0	add	x20, x0, #0x8
00000000002796f4	mov	x0, x20
00000000002796f8	bl	__ZNK15ccQueryManifold14GetOriginalMolEv
00000000002796fc	mov	x21, x0
0000000000279700	mov	x0, x20
0000000000279704	mov	w1, #0x0
0000000000279708	mov	w2, #0x3
000000000027970c	mov	w3, #0x20
0000000000279710	bl	__ZNK15ccQueryManifold9NormalizeEtNS_7QMPhaseEPP5ccErr
0000000000279714	add	x22, x19, #0x120
0000000000279718	mov	x0, x20
000000000027971c	bl	__ZNK15ccQueryManifold13NumInManifoldEv
0000000000279720	mov	x1, x0
0000000000279724	mov	x0, x22
0000000000279728	mov	w2, #0x0
000000000027972c	mov	w3, #0x1
0000000000279730	bl	__ZN5ccSet6ResizeEibb
0000000000279734	add	x0, x19, #0x58
0000000000279738	mov	x1, x21
000000000027973c	bl	__ZN11ccAbasQuery16SelectScreenTypeERK15ccSearchOptionsRK20ccMoleculeOrReaction
0000000000279740	mov	x1, x0
0000000000279744	str	w0, [x19, #0x78]
0000000000279748	adrp	x8, 1902 ; 0x9e7000
000000000027974c	add	x8, x8, #0xe86
0000000000279750	ldrh	w2, [x8]
0000000000279754	mov	x0, sp
0000000000279758	mov	w3, #0x0
000000000027975c	mov	w4, #-0x1
0000000000279760	mov	w5, #0x0
0000000000279764	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
0000000000279768	add	x20, x19, #0xd0
000000000027976c	mov	x1, sp
0000000000279770	mov	x0, x20
0000000000279774	bl	__ZN16ScreenParametersaSERKS_
0000000000279778	mov	x0, sp
000000000027977c	bl	__ZN16ScreenParametersD1Ev
0000000000279780	mov	x0, x19
0000000000279784	mov	x1, x20
0000000000279788	bl	__ZNK11ccAbasQuery20GetManifoldByVersionERK16ScreenParameters
000000000027978c	str	x0, [x19, #0x50]
0000000000279790	str	wzr, [x19, #0x9c]
0000000000279794	ldp	x29, x30, [sp, #0x70]
0000000000279798	ldp	x20, x19, [sp, #0x60]
000000000027979c	ldp	x22, x21, [sp, #0x50]
00000000002797a0	add	sp, sp, #0x80
00000000002797a4	ret
00000000002797a8	mov	x19, x0
00000000002797ac	mov	x0, sp
00000000002797b0	bl	__ZN16ScreenParametersD1Ev
00000000002797b4	mov	x0, x19
00000000002797b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::Construct(ccMoleculeOrReaction const&, ccSearchOptions const&, csTimeout_Base*, bool (*)(AbasHitMapPerComponent const&, void*), void*)`

- **符号原名**：`__ZN11ccAbasQuery9ConstructERK20ccMoleculeOrReactionRK15ccSearchOptionsP14csTimeout_BasePFbRK22AbasHitMapPerComponentPvESB_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000002790d0	stp	x24, x23, [sp, #-0x40]!
00000000002790d4	stp	x22, x21, [sp, #0x10]
00000000002790d8	stp	x20, x19, [sp, #0x20]
00000000002790dc	stp	x29, x30, [sp, #0x30]
00000000002790e0	add	x29, sp, #0x30
00000000002790e4	mov	x20, x5
00000000002790e8	mov	x21, x4
00000000002790ec	mov	x22, x3
00000000002790f0	mov	x23, x2
00000000002790f4	mov	x24, x1
00000000002790f8	mov	x19, x0
00000000002790fc	bl	__ZN11ccAbasQuery10DeallocateEv
0000000000279100	add	x0, x19, #0x8
0000000000279104	mov	x1, x23
0000000000279108	mov	x2, x24
000000000027910c	mov	w3, #0x0
0000000000279110	bl	__ZN15ccQueryManifold6SetMolERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership
0000000000279114	add	x0, x19, #0x58
0000000000279118	mov	x1, x23
000000000027911c	bl	__ZN15ccSearchOptionsaSERKS_
0000000000279120	cmp	x22, #0x0
0000000000279124	cset	w8, eq
0000000000279128	strb	w8, [x19, #0x98]
000000000027912c	cbnz	x22, 0x279148
0000000000279130	mov	w0, #0x40
0000000000279134	bl	0x889298 ; symbol stub for: __Znwm
0000000000279138	mov	x22, x0
000000000027913c	ldr	w1, [x19, #0x60]
0000000000279140	mov	w2, #0x1
0000000000279144	bl	__ZN9csTimeoutC2Eib
0000000000279148	str	x22, [x19, #0x90]
000000000027914c	ldr	x8, [x22]
0000000000279150	ldr	x8, [x8, #0x10]
0000000000279154	mov	x0, x22
0000000000279158	mov	w1, #0x1
000000000027915c	blr	x8
0000000000279160	stp	x21, x20, [x19, #0x80]
0000000000279164	str	xzr, [x19, #0x48]
0000000000279168	mov	x0, x19
000000000027916c	bl	__ZN11ccAbasQuery12PrepSSSMatchEv
0000000000279170	mov	x0, x19
0000000000279174	bl	__ZNK11ccAbasQuery20IsSimpleBenzeneQueryEv
0000000000279178	strb	w0, [x19, #0xa0]
000000000027917c	mov	x0, x19
0000000000279180	bl	__ZNK11ccAbasQuery24IsSimpleCyclohexaneQueryEv
0000000000279184	strb	w0, [x19, #0xa1]
0000000000279188	ldp	x29, x30, [sp, #0x30]
000000000027918c	ldp	x20, x19, [sp, #0x20]
0000000000279190	ldp	x22, x21, [sp, #0x10]
0000000000279194	ldp	x24, x23, [sp], #0x40
0000000000279198	ret
000000000027919c	mov	x19, x0
00000000002791a0	mov	x0, x22
00000000002791a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002791a8	mov	x0, x19
00000000002791ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::CompareAbas(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN11ccAbasQuery11CompareAbasERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
000000000027a898	stp	x24, x23, [sp, #-0x40]!
000000000027a89c	stp	x22, x21, [sp, #0x10]
000000000027a8a0	stp	x20, x19, [sp, #0x20]
000000000027a8a4	stp	x29, x30, [sp, #0x30]
000000000027a8a8	add	x29, sp, #0x30
000000000027a8ac	mov	x20, x1
000000000027a8b0	mov	x19, x0
000000000027a8b4	ldr	x21, [x0, #0x48]
000000000027a8b8	add	x2, x0, #0x58
000000000027a8bc	ldr	x3, [x0, #0x90]
000000000027a8c0	mov	x0, x21
000000000027a8c4	mov	w1, #0x0
000000000027a8c8	mov	w4, #0x1
000000000027a8cc	bl	__ZNK19ccVersionedManifold18BuildAbasIfMissingEbRK15ccSearchOptionsP14csTimeout_Baseb
000000000027a8d0	add	x22, x19, #0x120
000000000027a8d4	mov	x0, x22
000000000027a8d8	mov	w1, #-0x1
000000000027a8dc	bl	__ZNK5ccSet7NextMemEi
000000000027a8e0	str	w0, [x19, #0x18c]
000000000027a8e4	cmn	w0, #0x1
000000000027a8e8	b.eq	0x27a934
000000000027a8ec	mov	w23, #0x58
000000000027a8f0	ldr	x8, [x21]
000000000027a8f4	smaddl	x8, w0, w23, x8
000000000027a8f8	ldr	x1, [x8, #0x10]
000000000027a8fc	mov	x0, x19
000000000027a900	mov	x2, x20
000000000027a904	bl	__ZNK11ccAbasQuery15CompareAbas_OneER4ABASRK20ccMoleculeOrReaction
000000000027a908	tbnz	w0, #0x0, 0x27a954
000000000027a90c	ldr	w1, [x19, #0x18c]
000000000027a910	mov	x0, x22
000000000027a914	mov	w2, #0x0
000000000027a918	bl	__ZN5ccSet6SetMemEib
000000000027a91c	ldr	w1, [x19, #0x18c]
000000000027a920	mov	x0, x22
000000000027a924	bl	__ZNK5ccSet7NextMemEi
000000000027a928	str	w0, [x19, #0x18c]
000000000027a92c	cmn	w0, #0x1
000000000027a930	b.ne	0x27a8f0
000000000027a934	ldrb	w8, [x19, #0xa2]
000000000027a938	cbz	w8, 0x27a94c
000000000027a93c	add	x0, x19, #0xa8
000000000027a940	adrp	x1, 1700 ; 0x91e000
000000000027a944	add	x1, x1, #0x26 ; literal pool for: "ABAS"
000000000027a948	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000027a94c	mov	w0, #0x0
000000000027a950	b	0x27a958
000000000027a954	mov	w0, #0x1
000000000027a958	ldp	x29, x30, [sp, #0x30]
000000000027a95c	ldp	x20, x19, [sp, #0x20]
000000000027a960	ldp	x22, x21, [sp, #0x10]
000000000027a964	ldp	x24, x23, [sp], #0x40
000000000027a968	ret
```

### `ccAbasQuery::CompareBitscreens(void const*, bool)`

- **符号原名**：`__ZN11ccAbasQuery17CompareBitscreensEPKvb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
000000000027ab38	stp	x24, x23, [sp, #-0x40]!
000000000027ab3c	stp	x22, x21, [sp, #0x10]
000000000027ab40	stp	x20, x19, [sp, #0x20]
000000000027ab44	stp	x29, x30, [sp, #0x30]
000000000027ab48	add	x29, sp, #0x30
000000000027ab4c	mov	x20, x2
000000000027ab50	mov	x21, x1
000000000027ab54	mov	x19, x0
000000000027ab58	ldr	x22, [x0, #0x48]
000000000027ab5c	add	x1, x0, #0x58
000000000027ab60	mov	x0, x22
000000000027ab64	bl	__ZNK19ccVersionedManifold23BuildScreeningIfMissingERK15ccSearchOptions
000000000027ab68	strb	wzr, [x19, #0x178]
000000000027ab6c	ldr	x1, [x22, #0x68]
000000000027ab70	mov	x0, x19
000000000027ab74	mov	x2, x21
000000000027ab78	mov	x3, x20
000000000027ab7c	bl	__ZN11ccAbasQuery21CompareBitscreens_OneERK8ccScreenPKvb
000000000027ab80	cmn	w0, #0x1
000000000027ab84	b.eq	0x27abb4
000000000027ab88	mov	x23, x0
000000000027ab8c	add	x0, x19, #0x8
000000000027ab90	bl	__ZNK15ccQueryManifold13NumInManifoldEv
000000000027ab94	cmp	w0, #0x2
000000000027ab98	b.lt	0x27abc0
000000000027ab9c	mov	x0, x19
000000000027aba0	mov	x1, x22
000000000027aba4	mov	x2, x21
000000000027aba8	mov	x3, x20
000000000027abac	bl	__ZN11ccAbasQuery32CompareBitscreens_WithinManifoldERK19ccVersionedManifoldPKvb
000000000027abb0	b	0x27abcc
000000000027abb4	add	x0, x19, #0x120
000000000027abb8	bl	__ZN5ccSet5clearEv
000000000027abbc	b	0x27abcc
000000000027abc0	cbnz	w23, 0x27abcc
000000000027abc4	mov	w8, #0x1
000000000027abc8	strb	w8, [x19, #0x178]
000000000027abcc	ldr	w20, [x19, #0x170]
000000000027abd0	cmn	w20, #0x1
000000000027abd4	b.ne	0x27abf0
000000000027abd8	ldrb	w8, [x19, #0xa2]
000000000027abdc	cbz	w8, 0x27abf0
000000000027abe0	add	x0, x19, #0xa8
000000000027abe4	adrp	x1, 1700 ; 0x91e000
000000000027abe8	add	x1, x1, #0x1d ; literal pool for: "Str scrn"
000000000027abec	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000027abf0	cmn	w20, #0x1
000000000027abf4	cset	w0, ne
000000000027abf8	ldp	x29, x30, [sp, #0x30]
000000000027abfc	ldp	x20, x19, [sp, #0x20]
000000000027ac00	ldp	x22, x21, [sp, #0x10]
000000000027ac04	ldp	x24, x23, [sp], #0x40
000000000027ac08	ret
```

### `ccAbasQuery::CompareAbas(ccAbasTargetInfo const&)`

- **符号原名**：`__ZN11ccAbasQuery11CompareAbasERK16ccAbasTargetInfo`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
000000000027ac0c	stp	x24, x23, [sp, #-0x40]!
000000000027ac10	stp	x22, x21, [sp, #0x10]
000000000027ac14	stp	x20, x19, [sp, #0x20]
000000000027ac18	stp	x29, x30, [sp, #0x30]
000000000027ac1c	add	x29, sp, #0x30
000000000027ac20	mov	x20, x1
000000000027ac24	mov	x19, x0
000000000027ac28	ldr	x21, [x0, #0x48]
000000000027ac2c	add	x2, x0, #0x58
000000000027ac30	ldr	x3, [x0, #0x90]
000000000027ac34	mov	x0, x21
000000000027ac38	mov	w1, #0x1
000000000027ac3c	mov	w4, #0x1
000000000027ac40	bl	__ZNK19ccVersionedManifold18BuildAbasIfMissingEbRK15ccSearchOptionsP14csTimeout_Baseb
000000000027ac44	add	x22, x19, #0x120
000000000027ac48	mov	x0, x22
000000000027ac4c	mov	w1, #-0x1
000000000027ac50	bl	__ZNK5ccSet7NextMemEi
000000000027ac54	str	w0, [x19, #0x18c]
000000000027ac58	cmn	w0, #0x1
000000000027ac5c	b.eq	0x27aca8
000000000027ac60	mov	w23, #0x58
000000000027ac64	ldr	x8, [x21]
000000000027ac68	smaddl	x8, w0, w23, x8
000000000027ac6c	ldr	x1, [x8, #0x18]
000000000027ac70	mov	x0, x19
000000000027ac74	mov	x2, x20
000000000027ac78	bl	__ZNK11ccAbasQuery15CompareAbas_OneER12ABASOnMolStgRK16ccAbasTargetInfo
000000000027ac7c	tbnz	w0, #0x0, 0x27acc8
000000000027ac80	ldr	w1, [x19, #0x18c]
000000000027ac84	mov	x0, x22
000000000027ac88	mov	w2, #0x0
000000000027ac8c	bl	__ZN5ccSet6SetMemEib
000000000027ac90	ldr	w1, [x19, #0x18c]
000000000027ac94	mov	x0, x22
000000000027ac98	bl	__ZNK5ccSet7NextMemEi
000000000027ac9c	str	w0, [x19, #0x18c]
000000000027aca0	cmn	w0, #0x1
000000000027aca4	b.ne	0x27ac64
000000000027aca8	ldrb	w8, [x19, #0xa2]
000000000027acac	cbz	w8, 0x27acc0
000000000027acb0	add	x0, x19, #0xa8
000000000027acb4	adrp	x1, 1700 ; 0x91e000
000000000027acb8	add	x1, x1, #0x26 ; literal pool for: "ABAS"
000000000027acbc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000027acc0	mov	w0, #0x0
000000000027acc4	b	0x27accc
000000000027acc8	mov	w0, #0x1
000000000027accc	ldp	x29, x30, [sp, #0x30]
000000000027acd0	ldp	x20, x19, [sp, #0x20]
000000000027acd4	ldp	x22, x21, [sp, #0x10]
000000000027acd8	ldp	x24, x23, [sp], #0x40
000000000027acdc	ret
```

### `ccAbasQuery::IsSimpleBenzeneQuery() const`

- **符号原名**：`__ZNK11ccAbasQuery20IsSimpleBenzeneQueryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000002797bc	stp	x22, x21, [sp, #-0x30]!
00000000002797c0	stp	x20, x19, [sp, #0x10]
00000000002797c4	stp	x29, x30, [sp, #0x20]
00000000002797c8	add	x29, sp, #0x20
00000000002797cc	mov	x20, x0
00000000002797d0	ldrb	w8, [x20, #0x58]!
00000000002797d4	mov	w9, #0x9
00000000002797d8	tst	w8, w9
00000000002797dc	b.ne	0x279878
00000000002797e0	mov	x21, x0
00000000002797e4	add	x19, x0, #0x8
00000000002797e8	mov	x0, x19
00000000002797ec	bl	__ZNK15ccQueryManifold13NumInManifoldEv
00000000002797f0	cmp	w0, #0x1
00000000002797f4	b.ne	0x279878
00000000002797f8	ldr	w8, [x20]
00000000002797fc	mov	w9, #0x11
0000000000279800	tst	w8, w9
0000000000279804	b.ne	0x279878
0000000000279808	mov	w9, #0x2001
000000000027980c	and	w8, w8, w9
0000000000279810	cmp	w8, #0x2, lsl #12
0000000000279814	b.eq	0x279878
0000000000279818	ldr	x21, [x21, #0x50]
000000000027981c	cbz	x21, 0x279878
0000000000279820	mov	x0, x21
0000000000279824	mov	x1, x20
0000000000279828	bl	__ZNK19ccVersionedManifold23BuildScreeningIfMissingERK15ccSearchOptions
000000000027982c	ldr	x8, [x21]
0000000000279830	ldr	x0, [x8, #0x8]
0000000000279834	cbz	x0, 0x279878
0000000000279838	bl	__ZNK8ccScreen15ContainsBenzeneEv
000000000027983c	cmp	w0, #0x1
0000000000279840	b.ne	0x279878
0000000000279844	mov	x0, x19
0000000000279848	bl	__ZNK15ccQueryManifold14GetOriginalMolEv
000000000027984c	cbz	x0, 0x279868
0000000000279850	adrp	x1, 1865 ; 0x9c2000
0000000000279854	add	x1, x1, #0x98
0000000000279858	adrp	x2, 1884 ; 0x9d5000
000000000027985c	add	x2, x2, #0xc68
0000000000279860	mov	x3, #0x0
0000000000279864	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000279868	ldp	x29, x30, [sp, #0x20]
000000000027986c	ldp	x20, x19, [sp, #0x10]
0000000000279870	ldp	x22, x21, [sp], #0x30
0000000000279874	b	__ZL13IsSimpleQueryPK10ccMoleculei
0000000000279878	mov	w0, #0x0
000000000027987c	ldp	x29, x30, [sp, #0x20]
0000000000279880	ldp	x20, x19, [sp, #0x10]
0000000000279884	ldp	x22, x21, [sp], #0x30
0000000000279888	ret
```

### `ccAbasQuery::IsSimpleCyclohexaneQuery() const`

- **符号原名**：`__ZNK11ccAbasQuery24IsSimpleCyclohexaneQueryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
000000000027988c	stp	x22, x21, [sp, #-0x30]!
0000000000279890	stp	x20, x19, [sp, #0x10]
0000000000279894	stp	x29, x30, [sp, #0x20]
0000000000279898	add	x29, sp, #0x20
000000000027989c	mov	x20, x0
00000000002798a0	ldrb	w8, [x20, #0x58]!
00000000002798a4	mov	w9, #0x9
00000000002798a8	tst	w8, w9
00000000002798ac	b.ne	0x279948
00000000002798b0	mov	x21, x0
00000000002798b4	add	x19, x0, #0x8
00000000002798b8	mov	x0, x19
00000000002798bc	bl	__ZNK15ccQueryManifold13NumInManifoldEv
00000000002798c0	cmp	w0, #0x1
00000000002798c4	b.ne	0x279948
00000000002798c8	ldr	w8, [x20]
00000000002798cc	mov	w9, #0x11
00000000002798d0	tst	w8, w9
00000000002798d4	b.ne	0x279948
00000000002798d8	mov	w9, #0x2001
00000000002798dc	and	w8, w8, w9
00000000002798e0	cmp	w8, #0x2, lsl #12
00000000002798e4	b.eq	0x279948
00000000002798e8	ldr	x21, [x21, #0x50]
00000000002798ec	cbz	x21, 0x279948
00000000002798f0	mov	x0, x21
00000000002798f4	mov	x1, x20
00000000002798f8	bl	__ZNK19ccVersionedManifold23BuildScreeningIfMissingERK15ccSearchOptions
00000000002798fc	ldr	x8, [x21]
0000000000279900	ldr	x0, [x8, #0x8]
0000000000279904	cbz	x0, 0x279948
0000000000279908	bl	__ZNK8ccScreen19ContainsCyclohexaneEv
000000000027990c	cmp	w0, #0x1
0000000000279910	b.ne	0x279948
0000000000279914	mov	x0, x19
0000000000279918	bl	__ZNK15ccQueryManifold14GetOriginalMolEv
000000000027991c	cbz	x0, 0x279938
0000000000279920	adrp	x1, 1865 ; 0x9c2000
0000000000279924	add	x1, x1, #0x98
0000000000279928	adrp	x2, 1884 ; 0x9d5000
000000000027992c	add	x2, x2, #0xc68
0000000000279930	mov	x3, #0x0
0000000000279934	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000279938	ldp	x29, x30, [sp, #0x20]
000000000027993c	ldp	x20, x19, [sp, #0x10]
0000000000279940	ldp	x22, x21, [sp], #0x30
0000000000279944	b	__ZL13IsSimpleQueryPK10ccMoleculei
0000000000279948	mov	w0, #0x0
000000000027994c	ldp	x29, x30, [sp, #0x20]
0000000000279950	ldp	x20, x19, [sp, #0x10]
0000000000279954	ldp	x22, x21, [sp], #0x30
0000000000279958	ret
```

### `ccAbasQuery::StartNewTargetFromDepot(int)`

- **符号原名**：`__ZN11ccAbasQuery23StartNewTargetFromDepotEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000027a3f0	stp	x20, x19, [sp, #-0x20]!
000000000027a3f4	stp	x29, x30, [sp, #0x10]
000000000027a3f8	add	x29, sp, #0x10
000000000027a3fc	mov	x20, x1
000000000027a400	mov	x19, x0
000000000027a404	ldr	x8, [x0, #0xc8]
000000000027a408	cbz	x8, 0x27a488
000000000027a40c	cbz	w20, 0x27a418
000000000027a410	ldr	x8, [x19, #0xc8]
000000000027a414	str	w20, [x8, #0x8]
000000000027a418	add	x0, x19, #0x120
000000000027a41c	mov	w1, #-0x1
000000000027a420	bl	__ZN5ccSet4FillEi
000000000027a424	ldr	w8, [x19, #0xc0]
000000000027a428	cbz	w8, 0x27a440
000000000027a42c	ldr	x9, [x19, #0xc8]
000000000027a430	ldr	w9, [x9, #0x8]
000000000027a434	cmn	w8, #0x1
000000000027a438	ccmp	w8, w9, #0x4, ne
000000000027a43c	cset	w8, eq
000000000027a440	strb	w8, [x19, #0xa2]
000000000027a444	strb	wzr, [x19, #0x178]
000000000027a448	add	x0, x19, #0x190
000000000027a44c	add	x20, x19, #0x198
000000000027a450	stp	xzr, xzr, [x19, #0x180]
000000000027a454	ldr	x1, [x19, #0x198]
000000000027a458	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000027a45c	stp	xzr, xzr, [x19, #0x198]
000000000027a460	str	x20, [x19, #0x190]
000000000027a464	add	x0, x19, #0x1a8
000000000027a468	add	x20, x19, #0x1b0
000000000027a46c	ldr	x1, [x19, #0x1b0]
000000000027a470	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000027a474	stp	xzr, xzr, [x19, #0x1b0]
000000000027a478	str	x20, [x19, #0x1a8]
000000000027a47c	ldp	x29, x30, [sp, #0x10]
000000000027a480	ldp	x20, x19, [sp], #0x20
000000000027a484	ret
000000000027a488	adrp	x0, 1700 ; 0x91e000
000000000027a48c	add	x0, x0, #0x8 ; literal pool for: "Target must be bound"
000000000027a490	bl	__ZN5ccErr5ThrowEPKcz
000000000027a494	cbnz	w20, 0x27a410
000000000027a498	b	0x27a418
```

### `ccAbasQuery::GetManifoldByVersion(ScreenParameters const&) const`

- **符号原名**：`__ZNK11ccAbasQuery20GetManifoldByVersionERK16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000279a38	sub	sp, sp, #0x90
0000000000279a3c	stp	x22, x21, [sp, #0x60]
0000000000279a40	stp	x20, x19, [sp, #0x70]
0000000000279a44	stp	x29, x30, [sp, #0x80]
0000000000279a48	add	x29, sp, #0x80
0000000000279a4c	mov	x21, x1
0000000000279a50	mov	x19, x0
0000000000279a54	add	x20, x0, #0x30
0000000000279a58	mov	x0, x20
0000000000279a5c	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersP19ccVersionedManifoldEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE4findIS2_EENS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEERKT_
0000000000279a60	add	x8, x19, #0x38
0000000000279a64	cmp	x8, x0
0000000000279a68	b.eq	0x279a74
0000000000279a6c	ldr	x19, [x0, #0x70]
0000000000279a70	b	0x279aac
0000000000279a74	mov	x0, x19
0000000000279a78	mov	x1, x21
0000000000279a7c	bl	__ZNK11ccAbasQuery22CreateVersionedManfoldERK16ScreenParameters
0000000000279a80	mov	x19, x0
0000000000279a84	add	x0, sp, #0x8
0000000000279a88	mov	x1, x21
0000000000279a8c	bl	__ZN16ScreenParametersC1ERKS_
0000000000279a90	str	x19, [sp, #0x58]
0000000000279a94	add	x1, sp, #0x8
0000000000279a98	add	x2, sp, #0x8
0000000000279a9c	mov	x0, x20
0000000000279aa0	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersP19ccVersionedManifoldEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JNS_4pairIS2_S4_EEEEENSE_INS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000279aa4	add	x0, sp, #0x8
0000000000279aa8	bl	__ZN16ScreenParametersD1Ev
0000000000279aac	mov	x0, x19
0000000000279ab0	ldp	x29, x30, [sp, #0x80]
0000000000279ab4	ldp	x20, x19, [sp, #0x70]
0000000000279ab8	ldp	x22, x21, [sp, #0x60]
0000000000279abc	add	sp, sp, #0x90
0000000000279ac0	ret
0000000000279ac4	mov	x19, x0
0000000000279ac8	add	x0, sp, #0x8
0000000000279acc	bl	__ZN16ScreenParametersD1Ev
0000000000279ad0	mov	x0, x19
0000000000279ad4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::~ccAbasQuery()`

- **符号原名**：`__ZN11ccAbasQueryD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000002794bc	stp	x20, x19, [sp, #-0x20]!
00000000002794c0	stp	x29, x30, [sp, #0x10]
00000000002794c4	add	x29, sp, #0x10
00000000002794c8	mov	x19, x0
00000000002794cc	adrp	x8, 1866 ; 0x9c3000
00000000002794d0	add	x8, x8, #0x318
00000000002794d4	str	x8, [x0]
00000000002794d8	bl	__ZN11ccAbasQuery10DeallocateEv
00000000002794dc	add	x0, x19, #0x1a8
00000000002794e0	ldr	x1, [x19, #0x1b0]
00000000002794e4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000002794e8	add	x0, x19, #0x190
00000000002794ec	ldr	x1, [x19, #0x198]
00000000002794f0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePKNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS6_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000002794f4	add	x0, x19, #0x120
00000000002794f8	bl	__ZN5ccSetD1Ev
00000000002794fc	add	x0, x19, #0xd0
0000000000279500	bl	__ZN16ScreenParametersD1Ev
0000000000279504	ldrsb	w8, [x19, #0xbf]
0000000000279508	tbz	w8, #0x1f, 0x279514
000000000027950c	ldr	x0, [x19, #0xa8]
0000000000279510	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000279514	add	x0, x19, #0x30
0000000000279518	ldr	x1, [x19, #0x38]
000000000027951c	bl	__ZNSt3__16__treeINS_12__value_typeI16ScreenParametersP19ccVersionedManifoldEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000279520	ldr	x0, [x19, #0x18]
0000000000279524	cbz	x0, 0x279530
0000000000279528	str	x0, [x19, #0x20]
000000000027952c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000279530	add	x0, x19, #0x8
0000000000279534	bl	__ZN15ccQueryManifoldD1Ev
0000000000279538	mov	x0, x19
000000000027953c	ldp	x29, x30, [sp, #0x10]
0000000000279540	ldp	x20, x19, [sp], #0x20
0000000000279544	ret
0000000000279548	bl	___clang_call_terminate
```

### `ccAbasQuery::GetAbas(bool, int, ScreenParameters const*) const`

- **符号原名**：`__ZNK11ccAbasQuery7GetAbasEbiPK16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000279b44	stp	x22, x21, [sp, #-0x30]!
0000000000279b48	stp	x20, x19, [sp, #0x10]
0000000000279b4c	stp	x29, x30, [sp, #0x20]
0000000000279b50	add	x29, sp, #0x20
0000000000279b54	mov	x20, x2
0000000000279b58	mov	x19, x1
0000000000279b5c	mov	x21, x0
0000000000279b60	cbz	x3, 0x279bb4
0000000000279b64	mov	x0, x21
0000000000279b68	mov	x1, x3
0000000000279b6c	bl	__ZNK11ccAbasQuery20GetManifoldByVersionERK16ScreenParameters
0000000000279b70	mov	x22, x0
0000000000279b74	cbz	x22, 0x279bbc
0000000000279b78	add	x2, x21, #0x58
0000000000279b7c	ldr	x3, [x21, #0x90]
0000000000279b80	mov	x0, x22
0000000000279b84	mov	x1, x19
0000000000279b88	mov	w4, #0x1
0000000000279b8c	bl	__ZNK19ccVersionedManifold18BuildAbasIfMissingEbRK15ccSearchOptionsP14csTimeout_Baseb
0000000000279b90	ldr	x8, [x22]
0000000000279b94	mov	w9, #0x58
0000000000279b98	smaddl	x8, w20, w9, x8
0000000000279b9c	add	x9, x8, #0x18
0000000000279ba0	add	x8, x8, #0x10
0000000000279ba4	cmp	w19, #0x0
0000000000279ba8	csel	x8, x9, x8, ne
0000000000279bac	ldr	x0, [x8]
0000000000279bb0	b	0x279bc0
0000000000279bb4	ldr	x22, [x21, #0x50]
0000000000279bb8	cbnz	x22, 0x279b78
0000000000279bbc	mov	x0, #0x0
0000000000279bc0	ldp	x29, x30, [sp, #0x20]
0000000000279bc4	ldp	x20, x19, [sp, #0x10]
0000000000279bc8	ldp	x22, x21, [sp], #0x30
0000000000279bcc	ret
```

### `ccAbasQuery::CompareBitscreens_One(ccScreen const&, void const*, bool)`

- **符号原名**：`__ZN11ccAbasQuery21CompareBitscreens_OneERK8ccScreenPKvb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000027ace0	stp	x20, x19, [sp, #-0x20]!
000000000027ace4	stp	x29, x30, [sp, #0x10]
000000000027ace8	add	x29, sp, #0x10
000000000027acec	ldr	w8, [x0, #0x58]
000000000027acf0	and	w8, w8, #0x3
000000000027acf4	cmp	w8, #0x2
000000000027acf8	b.ne	0x27ad54
000000000027acfc	mov	x19, x0
000000000027ad00	mov	x0, x1
000000000027ad04	mov	x1, x2
000000000027ad08	bl	__ZNK8ccScreen13MatchTanimotoEPKv
000000000027ad0c	mov	x8, #0x4059000000000000
000000000027ad10	fmov	d1, x8
000000000027ad14	fmul	d0, d0, d1
000000000027ad18	ldr	w8, [x19, #0x5c]
000000000027ad1c	scvtf	d1, w8
000000000027ad20	fcmp	d0, d1
000000000027ad24	mov	w8, #-0x1
000000000027ad28	csinc	w0, w8, wzr, lt
000000000027ad2c	fcmp	d0, #0.0
000000000027ad30	fmov	d1, #-0.50000000
000000000027ad34	fmov	d2, #0.50000000
000000000027ad38	fcsel	d1, d2, d1, gt
000000000027ad3c	fadd	d0, d0, d1
000000000027ad40	fcvtzs	w8, d0
000000000027ad44	str	w8, [x19, #0x17c]
000000000027ad48	ldp	x29, x30, [sp, #0x10]
000000000027ad4c	ldp	x20, x19, [sp], #0x20
000000000027ad50	ret
000000000027ad54	mov	x0, x1
000000000027ad58	mov	x1, x2
000000000027ad5c	mov	x2, x3
000000000027ad60	ldp	x29, x30, [sp, #0x10]
000000000027ad64	ldp	x20, x19, [sp], #0x20
000000000027ad68	b	__ZNK8ccScreen22MatchesTargetBitscreenEPKvb
```

### `ccAbasQuery::TargetPassesBitscreen()`

- **符号原名**：`__ZN11ccAbasQuery21TargetPassesBitscreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000027a9a0	stp	x20, x19, [sp, #-0x20]!
000000000027a9a4	stp	x29, x30, [sp, #0x10]
000000000027a9a8	add	x29, sp, #0x10
000000000027a9ac	ldrb	w8, [x0, #0x5a]
000000000027a9b0	tbz	w8, #0x3, 0x27aa08
000000000027a9b4	mov	x19, x0
000000000027a9b8	ldr	x9, [x0, #0xc8]
000000000027a9bc	ldr	x8, [x9, #0x20]
000000000027a9c0	cbz	x8, 0x27aa08
000000000027a9c4	ldr	x0, [x9, #0x10]
000000000027a9c8	blr	x8
000000000027a9cc	cbz	x0, 0x27aa08
000000000027a9d0	mov	x8, x0
000000000027a9d4	and	w2, w1, #0x1
000000000027a9d8	mov	x0, x19
000000000027a9dc	mov	x1, x8
000000000027a9e0	bl	__ZN11ccAbasQuery17CompareBitscreensEPKvb
000000000027a9e4	ldr	w8, [x19, #0x58]
000000000027a9e8	and	w8, w8, #0x3
000000000027a9ec	cmp	w8, #0x2
000000000027a9f0	b.ne	0x27aa0c
000000000027a9f4	cmp	w0, #0x0
000000000027a9f8	mov	w8, #0x1
000000000027a9fc	cneg	w8, w8, eq
000000000027aa00	str	w8, [x19, #0x188]
000000000027aa04	b	0x27aa0c
000000000027aa08	mov	w0, #0x1
000000000027aa0c	ldp	x29, x30, [sp, #0x10]
000000000027aa10	ldp	x20, x19, [sp], #0x20
000000000027aa14	ret
```

### `ccAbasQuery::CompareAbas_One(ABAS&, ccMoleculeOrReaction const&) const`

- **符号原名**：`__ZNK11ccAbasQuery15CompareAbas_OneER4ABASRK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000027aed4	stp	x20, x19, [sp, #-0x20]!
000000000027aed8	stp	x29, x30, [sp, #0x10]
000000000027aedc	add	x29, sp, #0x10
000000000027aee0	mov	x8, x2
000000000027aee4	mov	x20, x1
000000000027aee8	mov	x19, x0
000000000027aeec	ldp	x2, x3, [x0, #0x80]
000000000027aef0	mov	x0, x1
000000000027aef4	mov	x1, x8
000000000027aef8	mov	x4, #0x0
000000000027aefc	mov	x5, #0x0
000000000027af00	mov	w6, #0x1
000000000027af04	bl	__ZN8ABASBase9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
000000000027af08	cmp	w0, #0x0
000000000027af0c	csel	x8, x20, xzr, ne
000000000027af10	str	x8, [x19, #0x180]
000000000027af14	ldp	x29, x30, [sp, #0x10]
000000000027af18	ldp	x20, x19, [sp], #0x20
000000000027af1c	ret
000000000027af20	cmp	w1, #0x1
000000000027af24	b.ne	0x27af44
000000000027af28	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000027af2c	ldr	w8, [x19, #0x9c]
000000000027af30	add	w8, w8, #0x1
000000000027af34	str	w8, [x19, #0x9c]
000000000027af38	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000027af3c	mov	w0, #0x0
000000000027af40	b	0x27af14
000000000027af44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::CompareAbas_One(ABASOnMolStg&, ccAbasTargetInfo const&) const`

- **符号原名**：`__ZNK11ccAbasQuery15CompareAbas_OneER12ABASOnMolStgRK16ccAbasTargetInfo`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000027af48	stp	x20, x19, [sp, #-0x20]!
000000000027af4c	stp	x29, x30, [sp, #0x10]
000000000027af50	add	x29, sp, #0x10
000000000027af54	mov	x8, x2
000000000027af58	mov	x20, x1
000000000027af5c	mov	x19, x0
000000000027af60	ldp	x2, x3, [x0, #0x80]
000000000027af64	mov	x0, x1
000000000027af68	mov	x1, x8
000000000027af6c	mov	x4, #0x0
000000000027af70	mov	x5, #0x0
000000000027af74	mov	w6, #0x1
000000000027af78	bl	__ZN8ABASBase9ssMatchesERK16ccAbasTargetInfoPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
000000000027af7c	cmp	w0, #0x0
000000000027af80	csel	x8, x20, xzr, ne
000000000027af84	str	x8, [x19, #0x180]
000000000027af88	ldp	x29, x30, [sp, #0x10]
000000000027af8c	ldp	x20, x19, [sp], #0x20
000000000027af90	ret
000000000027af94	cmp	w1, #0x1
000000000027af98	b.ne	0x27afb8
000000000027af9c	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000027afa0	ldr	w8, [x19, #0x9c]
000000000027afa4	add	w8, w8, #0x1
000000000027afa8	str	w8, [x19, #0x9c]
000000000027afac	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000027afb0	mov	w0, #0x0
000000000027afb4	b	0x27af88
000000000027afb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAbasQuery::SelectScreenType(ccSearchOptions const&, ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN11ccAbasQuery16SelectScreenTypeERK15ccSearchOptionsRK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000027995c	stp	x20, x19, [sp, #-0x20]!
0000000000279960	stp	x29, x30, [sp, #0x10]
0000000000279964	add	x29, sp, #0x10
0000000000279968	mov	x19, x0
000000000027996c	mov	x0, x1
0000000000279970	bl	__ZNK20ccMoleculeOrReaction14HasConstraintsEv
0000000000279974	ldr	w8, [x19]
0000000000279978	cbz	w0, 0x279990
000000000027997c	mov	w9, #0x11
0000000000279980	and	w9, w8, w9
0000000000279984	cbnz	w9, 0x279990
0000000000279988	mov	w0, #0x10
000000000027998c	b	0x2799c0
0000000000279990	and	w9, w8, #0x3
0000000000279994	mov	w10, #0x4
0000000000279998	mov	w11, #0x2
000000000027999c	mov	w12, #0x9
00000000002799a0	tst	w8, w12
00000000002799a4	mov	w12, #0x8
00000000002799a8	mov	w13, #0x20
00000000002799ac	csel	w12, w13, w12, eq
00000000002799b0	tst	w8, #0x4
00000000002799b4	csel	w8, w11, w12, eq
00000000002799b8	cmp	w9, #0x2
00000000002799bc	csel	w0, w10, w8, eq
00000000002799c0	ldp	x29, x30, [sp, #0x10]
00000000002799c4	ldp	x20, x19, [sp], #0x20
00000000002799c8	ret
```

### `ccAbasQuery::GetStructureBitscreen(int, ScreenParameters const*) const`

- **符号原名**：`__ZNK11ccAbasQuery21GetStructureBitscreenEiPK16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
0000000000279ad8	stp	x22, x21, [sp, #-0x30]!
0000000000279adc	stp	x20, x19, [sp, #0x10]
0000000000279ae0	stp	x29, x30, [sp, #0x20]
0000000000279ae4	add	x29, sp, #0x20
0000000000279ae8	mov	x19, x1
0000000000279aec	mov	x20, x0
0000000000279af0	cbz	x2, 0x279b28
0000000000279af4	mov	x0, x20
0000000000279af8	mov	x1, x2
0000000000279afc	bl	__ZNK11ccAbasQuery20GetManifoldByVersionERK16ScreenParameters
0000000000279b00	mov	x21, x0
0000000000279b04	cbz	x21, 0x279b30
0000000000279b08	add	x1, x20, #0x58
0000000000279b0c	mov	x0, x21
0000000000279b10	bl	__ZNK19ccVersionedManifold23BuildScreeningIfMissingERK15ccSearchOptions
0000000000279b14	ldr	x8, [x21]
0000000000279b18	mov	w9, #0x58
0000000000279b1c	smaddl	x8, w19, w9, x8
0000000000279b20	ldr	x0, [x8, #0x8]
0000000000279b24	b	0x279b34
0000000000279b28	ldr	x21, [x20, #0x50]
0000000000279b2c	cbnz	x21, 0x279b08
0000000000279b30	mov	x0, #0x0
0000000000279b34	ldp	x29, x30, [sp, #0x20]
0000000000279b38	ldp	x20, x19, [sp, #0x10]
0000000000279b3c	ldp	x22, x21, [sp], #0x30
0000000000279b40	ret
```

### `ccAbasQuery::GetNormalizationAtomMapForCurrentQuery()`

- **符号原名**：`__ZN11ccAbasQuery38GetNormalizationAtomMapForCurrentQueryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000027a6e8	ldr	x8, [x0, #0x48]
000000000027a6ec	cbz	x8, 0x27a734
000000000027a6f0	ldp	x8, x9, [x8]
000000000027a6f4	sub	x9, x9, x8
000000000027a6f8	asr	x9, x9, #3
000000000027a6fc	mov	x10, #0x8ba3
000000000027a700	movk	x10, #0xba2e, lsl #16
000000000027a704	movk	x10, #0xa2e8, lsl #32
000000000027a708	movk	x10, #0x2e8b, lsl #48
000000000027a70c	mul	x9, x9, x10
000000000027a710	ldrsw	x10, [x0, #0x18c]
000000000027a714	cmp	x9, x10
000000000027a718	mov	x9, #-0x1
000000000027a71c	ccmp	x10, x9, #0x4, hs
000000000027a720	mov	w9, #0x58
000000000027a724	smaddl	x8, w10, w9, x8
000000000027a728	add	x8, x8, #0x20
000000000027a72c	csel	x0, x8, xzr, gt
000000000027a730	ret
000000000027a734	mov	x0, #0x0
000000000027a738	ret
```

### `ccAbasQuery::GetNormalizationBondMapForCurrentQuery()`

- **符号原名**：`__ZN11ccAbasQuery38GetNormalizationBondMapForCurrentQueryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000027a73c	ldr	x8, [x0, #0x48]
000000000027a740	cbz	x8, 0x27a788
000000000027a744	ldp	x8, x9, [x8]
000000000027a748	sub	x9, x9, x8
000000000027a74c	asr	x9, x9, #3
000000000027a750	mov	x10, #0x8ba3
000000000027a754	movk	x10, #0xba2e, lsl #16
000000000027a758	movk	x10, #0xa2e8, lsl #32
000000000027a75c	movk	x10, #0x2e8b, lsl #48
000000000027a760	mul	x9, x9, x10
000000000027a764	ldrsw	x10, [x0, #0x18c]
000000000027a768	cmp	x9, x10
000000000027a76c	mov	x9, #-0x1
000000000027a770	ccmp	x10, x9, #0x4, hs
000000000027a774	mov	w9, #0x58
000000000027a778	smaddl	x8, w10, w9, x8
000000000027a77c	add	x8, x8, #0x38
000000000027a780	csel	x0, x8, xzr, gt
000000000027a784	ret
000000000027a788	mov	x0, #0x0
000000000027a78c	ret
```

### `ccAbasQuery::BindTargetDepot(ccAbasTargetDepot const&)`

- **符号原名**：`__ZN11ccAbasQuery15BindTargetDepotERK17ccAbasTargetDepot`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000027a3a4	stp	x20, x19, [sp, #-0x20]!
000000000027a3a8	stp	x29, x30, [sp, #0x10]
000000000027a3ac	add	x29, sp, #0x10
000000000027a3b0	ldr	x8, [x0, #0xc8]
000000000027a3b4	cmp	x8, x1
000000000027a3b8	b.eq	0x27a3e4
000000000027a3bc	mov	x19, x0
000000000027a3c0	str	x1, [x0, #0xc8]
000000000027a3c4	add	x1, x1, #0x30
000000000027a3c8	bl	__ZNK11ccAbasQuery20GetManifoldByVersionERK16ScreenParameters
000000000027a3cc	str	x0, [x19, #0x48]
000000000027a3d0	mov	x0, x19
000000000027a3d4	mov	w1, #0x0
000000000027a3d8	ldp	x29, x30, [sp, #0x10]
000000000027a3dc	ldp	x20, x19, [sp], #0x20
000000000027a3e0	b	__ZN11ccAbasQuery23StartNewTargetFromDepotEi
000000000027a3e4	ldp	x29, x30, [sp, #0x10]
000000000027a3e8	ldp	x20, x19, [sp], #0x20
000000000027a3ec	ret
```

### `ccAbasQuery::GetManifoldQuery(int, ScreenParameters const*) const`

- **符号原名**：`__ZNK11ccAbasQuery16GetManifoldQueryEiPK16ScreenParameters`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000002799f4	stp	x20, x19, [sp, #-0x20]!
00000000002799f8	stp	x29, x30, [sp, #0x10]
00000000002799fc	add	x29, sp, #0x10
0000000000279a00	mov	x19, x1
0000000000279a04	cbz	x2, 0x279a2c
0000000000279a08	mov	x1, x2
0000000000279a0c	bl	__ZNK11ccAbasQuery20GetManifoldByVersionERK16ScreenParameters
0000000000279a10	cbz	x0, 0x279a20
0000000000279a14	ldr	x8, [x0]
0000000000279a18	mov	w9, #0x58
0000000000279a1c	smaddl	x0, w19, w9, x8
0000000000279a20	ldp	x29, x30, [sp, #0x10]
0000000000279a24	ldp	x20, x19, [sp], #0x20
0000000000279a28	ret
0000000000279a2c	ldr	x0, [x0, #0x50]
0000000000279a30	cbnz	x0, 0x279a14
0000000000279a34	b	0x279a20
```

### `ccAbasQuery::IsSimpleBenzeneOrCyclohexaneHit() const`

- **符号原名**：`__ZNK11ccAbasQuery31IsSimpleBenzeneOrCyclohexaneHitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000027afbc	ldrb	w8, [x0, #0xa0]
000000000027afc0	cbnz	w8, 0x27afcc
000000000027afc4	ldrb	w8, [x0, #0xa1]
000000000027afc8	cbz	w8, 0x27aff4
000000000027afcc	ldrb	w8, [x0, #0x178]
000000000027afd0	cbnz	w8, 0x27aff4
000000000027afd4	ldp	w8, w9, [x0, #0x68]
000000000027afd8	cmp	w8, w9
000000000027afdc	b.le	0x27aff4
000000000027afe0	ldr	x8, [x0, #0x48]
000000000027afe4	ldrh	w8, [x8, #0x1c]
000000000027afe8	cmp	w8, #0x3c
000000000027afec	cset	w0, hi
000000000027aff0	ret
000000000027aff4	mov	w0, #0x0
000000000027aff8	ret
```

### `ccAbasQuery::TargetMatches()`

- **符号原名**：`__ZN11ccAbasQuery13TargetMatchesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000027a96c	stp	x20, x19, [sp, #-0x20]!
000000000027a970	stp	x29, x30, [sp, #0x10]
000000000027a974	add	x29, sp, #0x10
000000000027a978	mov	x19, x0
000000000027a97c	bl	__ZN11ccAbasQuery21TargetPassesBitscreenEv
000000000027a980	cbz	w0, 0x27a994
000000000027a984	mov	x0, x19
000000000027a988	ldp	x29, x30, [sp, #0x10]
000000000027a98c	ldp	x20, x19, [sp], #0x20
000000000027a990	b	__ZN11ccAbasQuery16TargetPassesAbasEv
000000000027a994	ldp	x29, x30, [sp, #0x10]
000000000027a998	ldp	x20, x19, [sp], #0x20
000000000027a99c	ret
```

### `ccAbasQuery::CreateDefaultVersionedQuery()`

- **符号原名**：`__ZN11ccAbasQuery27CreateDefaultVersionedQueryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000002799cc	stp	x20, x19, [sp, #-0x20]!
00000000002799d0	stp	x29, x30, [sp, #0x10]
00000000002799d4	add	x29, sp, #0x10
00000000002799d8	mov	x19, x0
00000000002799dc	add	x1, x0, #0xd0
00000000002799e0	bl	__ZNK11ccAbasQuery20GetManifoldByVersionERK16ScreenParameters
00000000002799e4	str	x0, [x19, #0x50]
00000000002799e8	ldp	x29, x30, [sp, #0x10]
00000000002799ec	ldp	x20, x19, [sp], #0x20
00000000002799f0	ret
```

### `ccAbasQuery::GetStructHitMap() const`

- **符号原名**：`__ZNK11ccAbasQuery15GetStructHitMapEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000002796b4	ldr	w8, [x0, #0x58]
00000000002796b8	and	w8, w8, #0x3
00000000002796bc	cmp	w8, #0x2
00000000002796c0	b.eq	0x2796d0
00000000002796c4	ldr	x0, [x0, #0x180]
00000000002796c8	cbz	x0, 0x2796d0
00000000002796cc	b	__ZNK8ABASBase9GetHitMapEv
00000000002796d0	mov	x0, #0x0
00000000002796d4	ret
```

### `ccAbasQuery::~ccAbasQuery()`

- **符号原名**：`__ZN11ccAbasQueryD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000279650	stp	x29, x30, [sp, #-0x10]!
0000000000279654	mov	x29, sp
0000000000279658	bl	__ZN11ccAbasQueryD2Ev
000000000027965c	ldp	x29, x30, [sp], #0x10
0000000000279660	b	0x889280 ; symbol stub for: __ZdlPv
```


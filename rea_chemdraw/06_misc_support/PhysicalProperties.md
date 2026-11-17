# 类反汇编规范：`PhysicalProperties`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PhysicalProperties::IsChemPropAvailable() const` | 2 | Trivial/Inline |
| `PhysicalProperties::IsCLogPAvailable() const` | 2 | Trivial/Inline |
| `PhysicalProperties::IsMolecularNetworksAvailable() const` | 2 | Trivial/Inline |
| `PhysicalProperties::CalculateLogSAsString(CdSelection const&) const` | 3 | Trivial/Inline |
| `PhysicalProperties::CalculatePKaAsString(CdSelection const&, bool) const` | 3 | Trivial/Inline |
| `PhysicalProperties::CalculateCLogP(CdSelection const&) const` | 117 | Complex |
| `PhysicalProperties::CalculateCMR(CdSelection const&) const` | 112 | Complex |
| `PhysicalProperties::CalculateCLogPAsString(CdSelection const&) const` | 59 | Complex |
| `PhysicalProperties::CalculateCMRAsString(CdSelection const&) const` | 59 | Complex |
| `PhysicalProperties::CalculateTPSA(CdSelection const&) const` | 100 | Complex |
| `PhysicalProperties::CalculateTPSAAsString(CdSelection const&) const` | 55 | Complex |
| `PhysicalProperties::GetChemicalPropertyString(CdSelection const&, CDXChemicalPropertyType) const` | 3 | Trivial/Inline |
| `PhysicalProperties::GetMolString(CdSelection const&)` | 246 | Complex |
| `PhysicalProperties::ExtractValueFromReport(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 235 | Complex |
| `PhysicalProperties::CalculateCLogPFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 20 | Medium |
| `PhysicalProperties::CalculateCMRFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 20 | Medium |
| `PhysicalProperties::WriteReport(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, CdSelection const&) const` | 20 | Medium |
| `PhysicalProperties::CalculateLogP(CdSelection const&) const` | 20 | Medium |
| `PhysicalProperties::CalculateMolarRefractivity(CdSelection const&) const` | 20 | Medium |
| `PhysicalProperties::~PhysicalProperties()` | 1 | Trivial/Inline |
| `PhysicalProperties::~PhysicalProperties()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PhysicalProperties::GetMolString(CdSelection const&)`

- **符号原名**：`__ZN18PhysicalProperties12GetMolStringERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：246 行

```asm
0000000000423790	sub	sp, sp, #0x180
0000000000423794	stp	x26, x25, [sp, #0x130]
0000000000423798	stp	x24, x23, [sp, #0x140]
000000000042379c	stp	x22, x21, [sp, #0x150]
00000000004237a0	stp	x20, x19, [sp, #0x160]
00000000004237a4	stp	x29, x30, [sp, #0x170]
00000000004237a8	add	x29, sp, #0x170
00000000004237ac	mov	x20, x0
00000000004237b0	mov	x19, x8
00000000004237b4	ldr	x8, [x0, #0x10]
00000000004237b8	cbz	x8, 0x4237c4
00000000004237bc	ldr	x21, [x8, #0x8]
00000000004237c0	b	0x4237c8
00000000004237c4	mov	x21, #0x0
00000000004237c8	bl	__ZN15DocumentFactory16GetSharedFactoryEv
00000000004237cc	ldr	x8, [x0]
00000000004237d0	ldr	x9, [x8, #0x10]
00000000004237d4	sub	x8, x29, #0x80
00000000004237d8	mov	x1, x21
00000000004237dc	mov	x2, #0x0
00000000004237e0	blr	x9
00000000004237e4	mov	x0, x20
00000000004237e8	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
00000000004237ec	mov	x20, x0
00000000004237f0	ldur	x0, [x29, #-0x80]
00000000004237f4	bl	__ZN12DocumentBase11GetMainPageEv
00000000004237f8	mov	x21, x0
00000000004237fc	stp	xzr, xzr, [sp]
0000000000423800	str	xzr, [sp, #0x10]
0000000000423804	adrp	x1, 497 ; 0x614000
0000000000423808	add	x1, x1, #0xcff ; literal pool for: ""
000000000042380c	sub	x0, x29, #0x60
0000000000423810	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000423814	mov	x5, sp
0000000000423818	sub	x7, x29, #0x60
000000000042381c	mov	x0, x21
0000000000423820	mov	x1, x20
0000000000423824	mov	w2, #0x1
0000000000423828	mov	w3, #0x2
000000000042382c	mov	x4, #0x0
0000000000423830	mov	x6, #0x0
0000000000423834	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
0000000000423838	mov	x20, x0
000000000042383c	ldursb	w8, [x29, #-0x49]
0000000000423840	tbz	w8, #0x1f, 0x42384c
0000000000423844	ldur	x0, [x29, #-0x60]
0000000000423848	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042384c	stp	xzr, xzr, [x19]
0000000000423850	str	xzr, [x19, #0x10]
0000000000423854	cbnz	w20, 0x423a9c
0000000000423858	mov	x8, #0x101
000000000042385c	movk	x8, #0x1, lsl #16
0000000000423860	movk	x8, #0xa831, lsl #32
0000000000423864	movk	x8, #0x1722, lsl #48
0000000000423868	str	x8, [sp]
000000000042386c	strb	wzr, [sp, #0x8]
0000000000423870	mov	x8, sp
0000000000423874	add	x9, x8, #0x18
0000000000423878	stp	x9, xzr, [sp, #0x10]
000000000042387c	add	x9, x8, #0x30
0000000000423880	stp	xzr, xzr, [sp, #0x30]
0000000000423884	stp	xzr, x9, [sp, #0x20]
0000000000423888	add	x9, x8, #0x50
000000000042388c	stp	xzr, xzr, [sp, #0x50]
0000000000423890	stp	xzr, x9, [sp, #0x40]
0000000000423894	add	x9, x8, #0x68
0000000000423898	stp	x9, xzr, [sp, #0x60]
000000000042389c	add	x9, x8, #0x80
00000000004238a0	stp	xzr, xzr, [sp, #0x80]
00000000004238a4	stp	xzr, x9, [sp, #0x70]
00000000004238a8	add	x9, x8, #0x98
00000000004238ac	stp	x9, xzr, [sp, #0x90]
00000000004238b0	stp	xzr, xzr, [sp, #0xa0]
00000000004238b4	add	x9, x8, #0xb8
00000000004238b8	stp	x9, xzr, [sp, #0xb0]
00000000004238bc	stp	xzr, xzr, [sp, #0xc0]
00000000004238c0	add	x8, x8, #0xd8
00000000004238c4	stp	xzr, xzr, [sp, #0xd8]
00000000004238c8	str	x8, [sp, #0xd0]
00000000004238cc	strb	wzr, [sp, #0xe8]
00000000004238d0	ldur	x0, [x29, #-0x80]
00000000004238d4	bl	__ZNK12DocumentBase10AllObjectsEv
00000000004238d8	mov	x1, x0
00000000004238dc	mov	x0, sp
00000000004238e0	bl	__ZN13LabelExpander12ExpandLabelsERK11CdSelection
00000000004238e4	ldur	x0, [x29, #-0x80]
00000000004238e8	bl	__ZNK12DocumentBase10AllObjectsEv
00000000004238ec	ldr	x8, [x0]
00000000004238f0	ldr	x8, [x8, #0x10]
00000000004238f4	blr	x8
00000000004238f8	mov	x20, x0
00000000004238fc	ldr	x25, [x20], #0x8
0000000000423900	cmp	x25, x20
0000000000423904	b.eq	0x423a54
0000000000423908	adrp	x21, 624 ; 0x693000
000000000042390c	add	x21, x21, #0x818
0000000000423910	adrp	x22, 626 ; 0x695000
0000000000423914	add	x22, x22, #0xa68
0000000000423918	adrp	x23, 498 ; 0x615000
000000000042391c	add	x23, x23, #0x987 ; literal pool for: "H"
0000000000423920	ldr	x0, [x25, #0x20]
0000000000423924	cbz	x0, 0x4239d0
0000000000423928	mov	x1, x21
000000000042392c	mov	x2, x22
0000000000423930	mov	x3, #0x0
0000000000423934	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000423938	cbz	x0, 0x4239d0
000000000042393c	mov	x24, x0
0000000000423940	bl	__ZNK6CDAtom9IsLabeledEv
0000000000423944	cbz	w0, 0x4239d0
0000000000423948	ldr	x24, [x24, #0xf8]
000000000042394c	ldrsb	w8, [x24, #0x107]
0000000000423950	tbnz	w8, #0x1f, 0x42396c
0000000000423954	add	x8, x24, #0xf0
0000000000423958	ldr	q0, [x8]
000000000042395c	stur	q0, [x29, #-0x60]
0000000000423960	ldr	x8, [x8, #0x10]
0000000000423964	stur	x8, [x29, #-0x50]
0000000000423968	b	0x423978
000000000042396c	ldp	x1, x2, [x24, #0xf0]
0000000000423970	sub	x0, x29, #0x60
0000000000423974	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000423978	ldursb	w8, [x29, #-0x49]
000000000042397c	tbnz	w8, #0x1f, 0x423990
0000000000423980	cmp	w8, #0x1
0000000000423984	b.ne	0x4239bc
0000000000423988	sub	x9, x29, #0x60
000000000042398c	b	0x4239a0
0000000000423990	ldur	x9, [x29, #-0x58]
0000000000423994	cmp	x9, #0x1
0000000000423998	b.ne	0x4239bc
000000000042399c	ldur	x9, [x29, #-0x60]
00000000004239a0	ldrb	w10, [x9]
00000000004239a4	cmp	w10, #0x44
00000000004239a8	cset	w9, eq
00000000004239ac	cmp	w10, #0x54
00000000004239b0	cset	w10, eq
00000000004239b4	tbz	w9, #0x0, 0x4239c8
00000000004239b8	b	0x423a0c
00000000004239bc	mov	w9, #0x0
00000000004239c0	mov	w10, #0x0
00000000004239c4	tbnz	w9, #0x0, 0x423a0c
00000000004239c8	cbnz	w10, 0x423a0c
00000000004239cc	tbnz	w8, #0x7, 0x423a48
00000000004239d0	ldr	x9, [x25, #0x8]
00000000004239d4	cbz	x9, 0x4239e8
00000000004239d8	mov	x8, x9
00000000004239dc	ldr	x9, [x9]
00000000004239e0	cbnz	x9, 0x4239d8
00000000004239e4	b	0x4239fc
00000000004239e8	ldr	x8, [x25, #0x10]
00000000004239ec	ldr	x9, [x8]
00000000004239f0	cmp	x9, x25
00000000004239f4	mov	x25, x8
00000000004239f8	b.ne	0x4239e8
00000000004239fc	mov	x25, x8
0000000000423a00	cmp	x8, x20
0000000000423a04	b.ne	0x423920
0000000000423a08	b	0x423a54
0000000000423a0c	sub	x0, x29, #0x78
0000000000423a10	mov	x1, x23
0000000000423a14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000423a18	ldr	x8, [x24]
0000000000423a1c	ldr	x8, [x8, #0x480]
0000000000423a20	sub	x1, x29, #0x78
0000000000423a24	mov	x0, x24
0000000000423a28	mov	w2, #0x0
0000000000423a2c	blr	x8
0000000000423a30	ldursb	w8, [x29, #-0x61]
0000000000423a34	tbz	w8, #0x1f, 0x423a40
0000000000423a38	ldur	x0, [x29, #-0x78]
0000000000423a3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423a40	ldurb	w8, [x29, #-0x49]
0000000000423a44	tbz	w8, #0x7, 0x4239d0
0000000000423a48	ldur	x0, [x29, #-0x60]
0000000000423a4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423a50	b	0x4239d0
0000000000423a54	ldur	x0, [x29, #-0x80]
0000000000423a58	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000423a5c	stp	xzr, xzr, [x29, #-0x60]
0000000000423a60	stur	xzr, [x29, #-0x50]
0000000000423a64	sub	x3, x29, #0x60
0000000000423a68	mov	w1, #0x4f4c
0000000000423a6c	movk	w1, #0x6d4d, lsl #16
0000000000423a70	mov	x2, #0x0
0000000000423a74	bl	__ZNK11CdSelection13GetFileFormatE14FinderFileTypePsRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000423a78	mov	x1, x0
0000000000423a7c	mov	x0, x19
0000000000423a80	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000423a84	ldursb	w8, [x29, #-0x49]
0000000000423a88	tbz	w8, #0x1f, 0x423a94
0000000000423a8c	ldur	x0, [x29, #-0x60]
0000000000423a90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423a94	mov	x0, sp
0000000000423a98	bl	__ZN13LabelExpanderD2Ev
0000000000423a9c	ldur	x0, [x29, #-0x80]
0000000000423aa0	stur	xzr, [x29, #-0x80]
0000000000423aa4	cbz	x0, 0x423ab4
0000000000423aa8	ldr	x8, [x0]
0000000000423aac	ldr	x8, [x8, #0x8]
0000000000423ab0	blr	x8
0000000000423ab4	ldp	x29, x30, [sp, #0x170]
0000000000423ab8	ldp	x20, x19, [sp, #0x160]
0000000000423abc	ldp	x22, x21, [sp, #0x150]
0000000000423ac0	ldp	x24, x23, [sp, #0x140]
0000000000423ac4	ldp	x26, x25, [sp, #0x130]
0000000000423ac8	add	sp, sp, #0x180
0000000000423acc	ret
0000000000423ad0	mov	x20, x0
0000000000423ad4	ldursb	w8, [x29, #-0x61]
0000000000423ad8	tbz	w8, #0x1f, 0x423af0
0000000000423adc	ldur	x0, [x29, #-0x78]
0000000000423ae0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423ae4	b	0x423af0
0000000000423ae8	b	0x423aec
0000000000423aec	mov	x20, x0
0000000000423af0	ldursb	w8, [x29, #-0x49]
0000000000423af4	tbz	w8, #0x1f, 0x423b30
0000000000423af8	ldur	x0, [x29, #-0x60]
0000000000423afc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423b00	b	0x423b30
0000000000423b04	mov	x20, x0
0000000000423b08	ldursb	w8, [x29, #-0x49]
0000000000423b0c	tbz	w8, #0x1f, 0x423b48
0000000000423b10	ldur	x0, [x29, #-0x60]
0000000000423b14	b	0x423b44
0000000000423b18	b	0x423b20
0000000000423b1c	b	0x423b20
0000000000423b20	mov	x20, x0
0000000000423b24	b	0x423b48
0000000000423b28	b	0x423b2c
0000000000423b2c	mov	x20, x0
0000000000423b30	mov	x0, sp
0000000000423b34	bl	__ZN13LabelExpanderD2Ev
0000000000423b38	ldrsb	w8, [x19, #0x17]
0000000000423b3c	tbz	w8, #0x1f, 0x423b48
0000000000423b40	ldr	x0, [x19]
0000000000423b44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423b48	ldur	x0, [x29, #-0x80]
0000000000423b4c	stur	xzr, [x29, #-0x80]
0000000000423b50	cbz	x0, 0x423b60
0000000000423b54	ldr	x8, [x0]
0000000000423b58	ldr	x8, [x8, #0x8]
0000000000423b5c	blr	x8
0000000000423b60	mov	x0, x20
0000000000423b64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::ExtractValueFromReport(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN18PhysicalProperties22ExtractValueFromReportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：235 行

```asm
0000000000423b68	sub	sp, sp, #0x1a0
0000000000423b6c	stp	x28, x27, [sp, #0x140]
0000000000423b70	stp	x26, x25, [sp, #0x150]
0000000000423b74	stp	x24, x23, [sp, #0x160]
0000000000423b78	stp	x22, x21, [sp, #0x170]
0000000000423b7c	stp	x20, x19, [sp, #0x180]
0000000000423b80	stp	x29, x30, [sp, #0x190]
0000000000423b84	add	x29, sp, #0x190
0000000000423b88	mov	x22, x2
0000000000423b8c	mov	x20, x0
0000000000423b90	stp	xzr, xzr, [x8]
0000000000423b94	str	x8, [sp]
0000000000423b98	str	xzr, [x8, #0x10]
0000000000423b9c	ldrb	w27, [x0, #0x17]
0000000000423ba0	sxtb	w8, w27
0000000000423ba4	ldr	x9, [x0]
0000000000423ba8	cmp	w8, #0x0
0000000000423bac	csel	x26, x9, x0, lt
0000000000423bb0	ldrb	w8, [x1, #0x17]
0000000000423bb4	sxtb	w9, w8
0000000000423bb8	ldp	x10, x11, [x1]
0000000000423bbc	cmp	w9, #0x0
0000000000423bc0	csel	x23, x10, x1, lt
0000000000423bc4	csel	x21, x11, x8, lt
0000000000423bc8	cbz	x21, 0x423bfc
0000000000423bcc	sxtb	w8, w27
0000000000423bd0	ldr	x9, [x20, #0x8]
0000000000423bd4	cmp	w8, #0x0
0000000000423bd8	csel	x8, x9, x27, lt
0000000000423bdc	add	x19, x26, x8
0000000000423be0	cmp	x8, x21
0000000000423be4	b.ge	0x423dc8
0000000000423be8	mov	x25, x19
0000000000423bec	sub	x8, x25, x26
0000000000423bf0	cmp	x25, x19
0000000000423bf4	csinv	x9, x8, xzr, ne
0000000000423bf8	b	0x423c00
0000000000423bfc	mov	x9, #0x0
0000000000423c00	cmn	x9, #0x1
0000000000423c04	cset	w10, ne
0000000000423c08	cmp	w22, #0x1
0000000000423c0c	b.lt	0x423cd4
0000000000423c10	cmn	x9, #0x1
0000000000423c14	b.eq	0x423cd4
0000000000423c18	sxtb	w8, w27
0000000000423c1c	ldr	x10, [x20, #0x8]
0000000000423c20	cmp	w8, #0x0
0000000000423c24	csel	x27, x10, x27, lt
0000000000423c28	add	x28, x26, x27
0000000000423c2c	mov	x19, #-0x1
0000000000423c30	cmp	x27, x9
0000000000423c34	csinc	x8, x19, x9, ls
0000000000423c38	b.ls	0x423ca8
0000000000423c3c	cbz	x21, 0x423ca8
0000000000423c40	add	x8, x9, #0x1
0000000000423c44	add	x0, x26, x8
0000000000423c48	sub	x8, x28, x0
0000000000423c4c	mov	x25, x28
0000000000423c50	cmp	x8, x21
0000000000423c54	b.lt	0x423c9c
0000000000423c58	ldrsb	w24, [x23]
0000000000423c5c	sub	x8, x8, x21
0000000000423c60	adds	x2, x8, #0x1
0000000000423c64	b.hs	0x423c98
0000000000423c68	mov	x1, x24
0000000000423c6c	bl	0x575e78 ; symbol stub for: _memchr
0000000000423c70	cbz	x0, 0x423c98
0000000000423c74	mov	x25, x0
0000000000423c78	mov	x1, x23
0000000000423c7c	mov	x2, x21
0000000000423c80	bl	0x575e84 ; symbol stub for: _memcmp
0000000000423c84	cbz	w0, 0x423c9c
0000000000423c88	add	x0, x25, #0x1
0000000000423c8c	sub	x8, x28, x0
0000000000423c90	cmp	x8, x21
0000000000423c94	b.ge	0x423c5c
0000000000423c98	mov	x25, x28
0000000000423c9c	sub	x8, x25, x26
0000000000423ca0	cmp	x25, x28
0000000000423ca4	csinv	x8, x8, xzr, ne
0000000000423ca8	sub	w11, w22, #0x1
0000000000423cac	cmn	x8, #0x1
0000000000423cb0	cset	w10, ne
0000000000423cb4	cmp	w22, #0x2
0000000000423cb8	b.lt	0x423ccc
0000000000423cbc	mov	x9, x8
0000000000423cc0	mov	x22, x11
0000000000423cc4	cmn	x8, #0x1
0000000000423cc8	b.ne	0x423c30
0000000000423ccc	cbnz	w11, 0x423ea4
0000000000423cd0	b	0x423ce0
0000000000423cd4	mov	x11, x22
0000000000423cd8	mov	x8, x9
0000000000423cdc	cbnz	w11, 0x423ea4
0000000000423ce0	cbz	w10, 0x423ea4
0000000000423ce4	add	x2, x8, x21
0000000000423ce8	mov	x21, #-0x1
0000000000423cec	add	x0, sp, #0x28
0000000000423cf0	add	x4, sp, #0x10
0000000000423cf4	mov	x1, x20
0000000000423cf8	mov	x3, #-0x1
0000000000423cfc	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000423d00	ldur	q0, [sp, #0x28]
0000000000423d04	ldr	x20, [sp]
0000000000423d08	str	q0, [x20]
0000000000423d0c	ldr	x8, [sp, #0x38]
0000000000423d10	str	x8, [x20, #0x10]
0000000000423d14	lsr	x9, x8, #56
0000000000423d18	sxtb	w8, w9
0000000000423d1c	ldp	x10, x11, [x20]
0000000000423d20	cmp	w8, #0x0
0000000000423d24	csel	x8, x10, x20, lt
0000000000423d28	csel	x9, x11, x9, lt
0000000000423d2c	cbz	x9, 0x423d50
0000000000423d30	mov	x21, #0x0
0000000000423d34	ldrb	w10, [x8, x21]
0000000000423d38	cmp	w10, #0x20
0000000000423d3c	b.ne	0x423d50
0000000000423d40	add	x21, x21, #0x1
0000000000423d44	cmp	x9, x21
0000000000423d48	b.ne	0x423d34
0000000000423d4c	mov	x21, #-0x1
0000000000423d50	add	x0, sp, #0x10
0000000000423d54	add	x4, sp, #0x8
0000000000423d58	mov	x1, x20
0000000000423d5c	mov	x2, x21
0000000000423d60	mov	x3, #-0x1
0000000000423d64	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000423d68	add	x0, sp, #0x28
0000000000423d6c	add	x1, sp, #0x10
0000000000423d70	mov	w2, #0x8
0000000000423d74	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000423d78	ldrsb	w8, [sp, #0x27]
0000000000423d7c	tbz	w8, #0x1f, 0x423d88
0000000000423d80	ldr	x0, [sp, #0x10]
0000000000423d84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423d88	add	x19, sp, #0x28
0000000000423d8c	add	x0, sp, #0x28
0000000000423d90	add	x1, sp, #0x8
0000000000423d94	bl	0x575614 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
0000000000423d98	ldr	x8, [sp, #0x28]
0000000000423d9c	ldur	x8, [x8, #-0x18]
0000000000423da0	add	x8, x19, x8
0000000000423da4	ldrb	w8, [x8, #0x20]
0000000000423da8	mov	w9, #0x5
0000000000423dac	tst	w8, w9
0000000000423db0	b.eq	0x423e10
0000000000423db4	mov	x0, x20
0000000000423db8	mov	x1, #0x0
0000000000423dbc	mov	x2, #-0x1
0000000000423dc0	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
0000000000423dc4	b	0x423e44
0000000000423dc8	ldrsb	w24, [x23]
0000000000423dcc	mov	x0, x26
0000000000423dd0	sub	x8, x8, x21
0000000000423dd4	adds	x2, x8, #0x1
0000000000423dd8	b.hs	0x423be8
0000000000423ddc	mov	x1, x24
0000000000423de0	bl	0x575e78 ; symbol stub for: _memchr
0000000000423de4	cbz	x0, 0x423be8
0000000000423de8	mov	x25, x0
0000000000423dec	mov	x1, x23
0000000000423df0	mov	x2, x21
0000000000423df4	bl	0x575e84 ; symbol stub for: _memcmp
0000000000423df8	cbz	w0, 0x423bec
0000000000423dfc	add	x0, x25, #0x1
0000000000423e00	sub	x8, x19, x0
0000000000423e04	cmp	x8, x21
0000000000423e08	b.ge	0x423dd0
0000000000423e0c	b	0x423be8
0000000000423e10	ldr	d0, [sp, #0x8]
0000000000423e14	add	x8, sp, #0x10
0000000000423e18	mov	w0, #0x2
0000000000423e1c	mov	w1, #0x0
0000000000423e20	bl	__Z19FormatFloatingPointadb
0000000000423e24	ldrsb	w8, [x20, #0x17]
0000000000423e28	tbz	w8, #0x1f, 0x423e34
0000000000423e2c	ldr	x0, [x20]
0000000000423e30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423e34	ldr	q0, [sp, #0x10]
0000000000423e38	str	q0, [x20]
0000000000423e3c	ldr	x8, [sp, #0x20]
0000000000423e40	str	x8, [x20, #0x10]
0000000000423e44	adrp	x20, 599 ; 0x67a000
0000000000423e48	ldr	x20, [x20, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000423e4c	ldr	x8, [x20]
0000000000423e50	str	x8, [sp, #0x28]
0000000000423e54	ldr	x9, [x20, #0x18]
0000000000423e58	ldur	x8, [x8, #-0x18]
0000000000423e5c	add	x21, sp, #0x28
0000000000423e60	str	x9, [x21, x8]
0000000000423e64	add	x19, x21, #0x10
0000000000423e68	adrp	x8, 599 ; 0x67a000
0000000000423e6c	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000423e70	add	x8, x8, #0x10
0000000000423e74	str	x8, [sp, #0x38]
0000000000423e78	ldrsb	w8, [sp, #0x8f]
0000000000423e7c	tbz	w8, #0x1f, 0x423e88
0000000000423e80	ldr	x0, [sp, #0x78]
0000000000423e84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423e88	mov	x0, x19
0000000000423e8c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000423e90	add	x1, x20, #0x8
0000000000423e94	add	x0, sp, #0x28
0000000000423e98	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
0000000000423e9c	add	x0, x21, #0x78
0000000000423ea0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000423ea4	ldp	x29, x30, [sp, #0x190]
0000000000423ea8	ldp	x20, x19, [sp, #0x180]
0000000000423eac	ldp	x22, x21, [sp, #0x170]
0000000000423eb0	ldp	x24, x23, [sp, #0x160]
0000000000423eb4	ldp	x26, x25, [sp, #0x150]
0000000000423eb8	ldp	x28, x27, [sp, #0x140]
0000000000423ebc	add	sp, sp, #0x1a0
0000000000423ec0	ret
0000000000423ec4	b	0x423ee8
0000000000423ec8	mov	x20, x0
0000000000423ecc	ldrsb	w8, [sp, #0x27]
0000000000423ed0	tbz	w8, #0x1f, 0x423ef4
0000000000423ed4	ldr	x0, [sp, #0x10]
0000000000423ed8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423edc	b	0x423ef4
0000000000423ee0	mov	x20, x0
0000000000423ee4	b	0x423ef4
0000000000423ee8	mov	x20, x0
0000000000423eec	add	x0, sp, #0x28
0000000000423ef0	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000423ef4	ldr	x8, [sp]
0000000000423ef8	ldrsb	w8, [x8, #0x17]
0000000000423efc	tbz	w8, #0x1f, 0x423f0c
0000000000423f00	ldr	x8, [sp]
0000000000423f04	ldr	x0, [x8]
0000000000423f08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423f0c	mov	x0, x20
0000000000423f10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::CalculateCLogP(CdSelection const&) const`

- **符号原名**：`__ZNK18PhysicalProperties14CalculateCLogPERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
0000000000422e54	sub	sp, sp, #0x60
0000000000422e58	stp	d9, d8, [sp, #0x20]
0000000000422e5c	stp	x22, x21, [sp, #0x30]
0000000000422e60	stp	x20, x19, [sp, #0x40]
0000000000422e64	stp	x29, x30, [sp, #0x50]
0000000000422e68	add	x29, sp, #0x50
0000000000422e6c	mov	x20, x1
0000000000422e70	mov	x19, x0
0000000000422e74	mov	w0, #0xf
0000000000422e78	bl	__Z18IsFeatureAvailable7Feature
0000000000422e7c	cbz	w0, 0x422f3c
0000000000422e80	ldr	x8, [x19]
0000000000422e84	ldr	x8, [x8, #0x20]
0000000000422e88	mov	x0, x19
0000000000422e8c	blr	x8
0000000000422e90	tbz	w0, #0x0, 0x422f3c
0000000000422e94	adrp	x8, 687 ; 0x6d1000
0000000000422e98	add	x8, x8, #0xc80
0000000000422e9c	ldaprb	w8, [x8]
0000000000422ea0	adrp	x21, 687 ; 0x6d1000
0000000000422ea4	tbz	w8, #0x0, 0x422f58
0000000000422ea8	mov	x0, x20
0000000000422eac	bl	__ZN12_GLOBAL__N_118CountFluorineAtomsERK11CdSelection
0000000000422eb0	ldr	w8, [x21, #0xc78]
0000000000422eb4	cmp	w0, w8
0000000000422eb8	b.gt	0x422f80
0000000000422ebc	adrp	x8, 687 ; 0x6d1000
0000000000422ec0	add	x8, x8, #0xc90
0000000000422ec4	ldaprb	w8, [x8]
0000000000422ec8	adrp	x21, 687 ; 0x6d1000
0000000000422ecc	tbz	w8, #0x0, 0x422f9c
0000000000422ed0	mov	x0, x20
0000000000422ed4	bl	__ZNK11CdSelection11GetAnalyzerEv
0000000000422ed8	bl	0x575074 ; symbol stub for: __ZNK2cs19csFormulaProperties16GetNumHeavyAtomsEv
0000000000422edc	ldr	w8, [x21, #0xc88]
0000000000422ee0	scvtf	d1, w8
0000000000422ee4	fcmp	d0, d1
0000000000422ee8	b.gt	0x422fc4
0000000000422eec	add	x8, sp, #0x8
0000000000422ef0	mov	x0, x20
0000000000422ef4	bl	__ZN12_GLOBAL__N_117SelectionToSmilesERK11CdSelection
0000000000422ef8	ldr	x8, [x19]
0000000000422efc	ldr	x8, [x8, #0x60]
0000000000422f00	add	x1, sp, #0x8
0000000000422f04	mov	x0, x19
0000000000422f08	blr	x8
0000000000422f0c	fmov	d8, d0
0000000000422f10	ldrsb	w8, [sp, #0x1f]
0000000000422f14	tbz	w8, #0x1f, 0x422f20
0000000000422f18	ldr	x0, [sp, #0x8]
0000000000422f1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000422f20	fmov	d0, d8
0000000000422f24	ldp	x29, x30, [sp, #0x50]
0000000000422f28	ldp	x20, x19, [sp, #0x40]
0000000000422f2c	ldp	x22, x21, [sp, #0x30]
0000000000422f30	ldp	d9, d8, [sp, #0x20]
0000000000422f34	add	sp, sp, #0x60
0000000000422f38	ret
0000000000422f3c	mov	w0, #0x10
0000000000422f40	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000422f44	mov	x20, x0
0000000000422f48	adrp	x1, 529 ; 0x633000
0000000000422f4c	add	x1, x1, #0x91 ; literal pool for: "CLogP calculation is not available"
0000000000422f50	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000422f54	b	0x422fdc
0000000000422f58	adrp	x0, 687 ; 0x6d1000
0000000000422f5c	add	x0, x0, #0xc80
0000000000422f60	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000422f64	cbz	w0, 0x422ea8
0000000000422f68	mov	w8, #0x32
0000000000422f6c	str	w8, [x21, #0xc78]
0000000000422f70	adrp	x0, 687 ; 0x6d1000
0000000000422f74	add	x0, x0, #0xc80
0000000000422f78	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000422f7c	b	0x422ea8
0000000000422f80	mov	w0, #0x10
0000000000422f84	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000422f88	mov	x20, x0
0000000000422f8c	adrp	x1, 529 ; 0x633000
0000000000422f90	add	x1, x1, #0xb4 ; literal pool for: "The CLogP can't be calculated because the structure contains too many fluorine atoms"
0000000000422f94	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000422f98	b	0x422fdc
0000000000422f9c	adrp	x0, 687 ; 0x6d1000
0000000000422fa0	add	x0, x0, #0xc90
0000000000422fa4	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000422fa8	cbz	w0, 0x422ed0
0000000000422fac	mov	w8, #0x96
0000000000422fb0	str	w8, [x21, #0xc88]
0000000000422fb4	adrp	x0, 687 ; 0x6d1000
0000000000422fb8	add	x0, x0, #0xc90
0000000000422fbc	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000422fc0	b	0x422ed0
0000000000422fc4	mov	w0, #0x10
0000000000422fc8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000422fcc	mov	x20, x0
0000000000422fd0	adrp	x1, 529 ; 0x633000
0000000000422fd4	add	x1, x1, #0x109 ; literal pool for: "The CLogP can't be calculated because the structure is too complex"
0000000000422fd8	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000422fdc	adrp	x1, 600 ; 0x67a000
0000000000422fe0	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000422fe4	adrp	x2, 600 ; 0x67a000
0000000000422fe8	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000422fec	mov	x0, x20
0000000000422ff0	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000422ff4	b	0x422ffc
0000000000422ff8	b	0x422ffc
0000000000422ffc	mov	x19, x0
0000000000423000	mov	x0, x20
0000000000423004	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000423008	b	0x423020
000000000042300c	mov	x19, x0
0000000000423010	ldrsb	w8, [sp, #0x1f]
0000000000423014	tbz	w8, #0x1f, 0x423020
0000000000423018	ldr	x0, [sp, #0x8]
000000000042301c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423020	mov	x0, x19
0000000000423024	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::CalculateCMR(CdSelection const&) const`

- **符号原名**：`__ZNK18PhysicalProperties12CalculateCMRERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
0000000000423180	sub	sp, sp, #0x60
0000000000423184	stp	d9, d8, [sp, #0x20]
0000000000423188	stp	x22, x21, [sp, #0x30]
000000000042318c	stp	x20, x19, [sp, #0x40]
0000000000423190	stp	x29, x30, [sp, #0x50]
0000000000423194	add	x29, sp, #0x50
0000000000423198	mov	x20, x1
000000000042319c	mov	x19, x0
00000000004231a0	mov	w0, #0xf
00000000004231a4	bl	__Z18IsFeatureAvailable7Feature
00000000004231a8	tbz	w0, #0x0, 0x423254
00000000004231ac	adrp	x8, 686 ; 0x6d1000
00000000004231b0	add	x8, x8, #0xca0
00000000004231b4	ldaprb	w8, [x8]
00000000004231b8	adrp	x21, 686 ; 0x6d1000
00000000004231bc	tbz	w8, #0x0, 0x423270
00000000004231c0	mov	x0, x20
00000000004231c4	bl	__ZN12_GLOBAL__N_118CountFluorineAtomsERK11CdSelection
00000000004231c8	ldr	w8, [x21, #0xc98]
00000000004231cc	cmp	w0, w8
00000000004231d0	b.gt	0x423298
00000000004231d4	adrp	x8, 686 ; 0x6d1000
00000000004231d8	add	x8, x8, #0xcb0
00000000004231dc	ldaprb	w8, [x8]
00000000004231e0	adrp	x21, 686 ; 0x6d1000
00000000004231e4	tbz	w8, #0x0, 0x4232b4
00000000004231e8	mov	x0, x20
00000000004231ec	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000004231f0	bl	0x575074 ; symbol stub for: __ZNK2cs19csFormulaProperties16GetNumHeavyAtomsEv
00000000004231f4	ldr	w8, [x21, #0xca8]
00000000004231f8	scvtf	d1, w8
00000000004231fc	fcmp	d0, d1
0000000000423200	b.gt	0x4232dc
0000000000423204	add	x8, sp, #0x8
0000000000423208	mov	x0, x20
000000000042320c	bl	__ZN12_GLOBAL__N_117SelectionToSmilesERK11CdSelection
0000000000423210	ldr	x8, [x19]
0000000000423214	ldr	x8, [x8, #0x68]
0000000000423218	add	x1, sp, #0x8
000000000042321c	mov	x0, x19
0000000000423220	blr	x8
0000000000423224	fmov	d8, d0
0000000000423228	ldrsb	w8, [sp, #0x1f]
000000000042322c	tbz	w8, #0x1f, 0x423238
0000000000423230	ldr	x0, [sp, #0x8]
0000000000423234	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423238	fmov	d0, d8
000000000042323c	ldp	x29, x30, [sp, #0x50]
0000000000423240	ldp	x20, x19, [sp, #0x40]
0000000000423244	ldp	x22, x21, [sp, #0x30]
0000000000423248	ldp	d9, d8, [sp, #0x20]
000000000042324c	add	sp, sp, #0x60
0000000000423250	ret
0000000000423254	mov	w0, #0x10
0000000000423258	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000042325c	mov	x20, x0
0000000000423260	adrp	x1, 528 ; 0x633000
0000000000423264	add	x1, x1, #0x14c ; literal pool for: "CMR calculation is not available"
0000000000423268	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000042326c	b	0x4232f4
0000000000423270	adrp	x0, 686 ; 0x6d1000
0000000000423274	add	x0, x0, #0xca0
0000000000423278	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000042327c	cbz	w0, 0x4231c0
0000000000423280	mov	w8, #0x32
0000000000423284	str	w8, [x21, #0xc98]
0000000000423288	adrp	x0, 686 ; 0x6d1000
000000000042328c	add	x0, x0, #0xca0
0000000000423290	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000423294	b	0x4231c0
0000000000423298	mov	w0, #0x10
000000000042329c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004232a0	mov	x20, x0
00000000004232a4	adrp	x1, 528 ; 0x633000
00000000004232a8	add	x1, x1, #0x16d ; literal pool for: "The CMR can't be calculated because the structure contains too many fluorine atoms"
00000000004232ac	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000004232b0	b	0x4232f4
00000000004232b4	adrp	x0, 686 ; 0x6d1000
00000000004232b8	add	x0, x0, #0xcb0
00000000004232bc	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000004232c0	cbz	w0, 0x4231e8
00000000004232c4	mov	w8, #0x96
00000000004232c8	str	w8, [x21, #0xca8]
00000000004232cc	adrp	x0, 686 ; 0x6d1000
00000000004232d0	add	x0, x0, #0xcb0
00000000004232d4	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000004232d8	b	0x4231e8
00000000004232dc	mov	w0, #0x10
00000000004232e0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004232e4	mov	x20, x0
00000000004232e8	adrp	x1, 528 ; 0x633000
00000000004232ec	add	x1, x1, #0x1c0 ; literal pool for: "The CMR can't be calculated because the structure is too complex"
00000000004232f0	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000004232f4	adrp	x1, 599 ; 0x67a000
00000000004232f8	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000004232fc	adrp	x2, 599 ; 0x67a000
0000000000423300	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000423304	mov	x0, x20
0000000000423308	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000042330c	b	0x423314
0000000000423310	b	0x423314
0000000000423314	mov	x19, x0
0000000000423318	mov	x0, x20
000000000042331c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000423320	b	0x423338
0000000000423324	mov	x19, x0
0000000000423328	ldrsb	w8, [sp, #0x1f]
000000000042332c	tbz	w8, #0x1f, 0x423338
0000000000423330	ldr	x0, [sp, #0x8]
0000000000423334	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423338	mov	x0, x19
000000000042333c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::CalculateTPSA(CdSelection const&) const`

- **符号原名**：`__ZNK18PhysicalProperties13CalculateTPSAERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
0000000000423518	sub	sp, sp, #0x70
000000000042351c	stp	d9, d8, [sp, #0x30]
0000000000423520	stp	x22, x21, [sp, #0x40]
0000000000423524	stp	x20, x19, [sp, #0x50]
0000000000423528	stp	x29, x30, [sp, #0x60]
000000000042352c	add	x29, sp, #0x60
0000000000423530	mov	x20, x1
0000000000423534	mov	x0, x1
0000000000423538	mov	x1, #0x0
000000000042353c	bl	__ZNK11CdSelection13GetCcMoleculeEP20DerivedAtomBondTable
0000000000423540	cbz	x0, 0x4235dc
0000000000423544	mov	x19, x0
0000000000423548	adrp	x8, 686 ; 0x6d1000
000000000042354c	add	x8, x8, #0xcc0
0000000000423550	ldaprb	w8, [x8]
0000000000423554	adrp	x21, 686 ; 0x6d1000
0000000000423558	tbz	w8, #0x0, 0x4235f8
000000000042355c	mov	x0, x20
0000000000423560	bl	__ZNK11CdSelection11GetAnalyzerEv
0000000000423564	bl	0x575050 ; symbol stub for: __ZNK2cs19csFormulaProperties11GetNumAtomsEv
0000000000423568	ldr	w8, [x21, #0xcb8]
000000000042356c	scvtf	d1, w8
0000000000423570	fcmp	d0, d1
0000000000423574	b.gt	0x423624
0000000000423578	stp	xzr, xzr, [sp, #0x18]
000000000042357c	strb	wzr, [sp, #0x28]
0000000000423580	add	x0, sp, #0x18
0000000000423584	mov	x1, x19
0000000000423588	mov	w2, #0x12c
000000000042358c	mov	w3, #0x1
0000000000423590	bl	0x573f1c ; symbol stub for: __ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_ib
0000000000423594	add	x0, sp, #0x8
0000000000423598	mov	x1, x19
000000000042359c	mov	w2, #0x0
00000000004235a0	bl	0x573f28 ; symbol stub for: __ZN20ccTopologicalIndicesC1ERK10ccMoleculej
00000000004235a4	add	x0, sp, #0x8
00000000004235a8	bl	0x574f54 ; symbol stub for: __ZNK20ccTopologicalIndices16PolarSurfaceAreaEv
00000000004235ac	fmov	d8, d0
00000000004235b0	add	x0, sp, #0x8
00000000004235b4	bl	0x573f34 ; symbol stub for: __ZN20ccTopologicalIndicesD1Ev
00000000004235b8	add	x0, sp, #0x18
00000000004235bc	bl	0x573f10 ; symbol stub for: __ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
00000000004235c0	fmov	d0, d8
00000000004235c4	ldp	x29, x30, [sp, #0x60]
00000000004235c8	ldp	x20, x19, [sp, #0x50]
00000000004235cc	ldp	x22, x21, [sp, #0x40]
00000000004235d0	ldp	d9, d8, [sp, #0x30]
00000000004235d4	add	sp, sp, #0x70
00000000004235d8	ret
00000000004235dc	mov	w0, #0x10
00000000004235e0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004235e4	mov	x20, x0
00000000004235e8	adrp	x1, 528 ; 0x633000
00000000004235ec	add	x1, x1, #0x201 ; literal pool for: "Cannot calculate tPSA for selection"
00000000004235f0	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000004235f4	b	0x42363c
00000000004235f8	adrp	x0, 686 ; 0x6d1000
00000000004235fc	add	x0, x0, #0xcc0
0000000000423600	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000423604	cbz	w0, 0x42355c
0000000000423608	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
000000000042360c	mov	w8, #0x3e8
0000000000423610	str	w8, [x21, #0xcb8]
0000000000423614	adrp	x0, 686 ; 0x6d1000
0000000000423618	add	x0, x0, #0xcc0
000000000042361c	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000423620	b	0x42355c
0000000000423624	mov	w0, #0x10
0000000000423628	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000042362c	mov	x20, x0
0000000000423630	adrp	x1, 528 ; 0x633000
0000000000423634	add	x1, x1, #0x225 ; literal pool for: "The tPSA can't be calculated because the structure is too complex"
0000000000423638	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000042363c	adrp	x1, 599 ; 0x67a000
0000000000423640	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000423644	adrp	x2, 599 ; 0x67a000
0000000000423648	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000042364c	mov	x0, x20
0000000000423650	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000423654	mov	x19, x0
0000000000423658	adrp	x0, 686 ; 0x6d1000
000000000042365c	add	x0, x0, #0xcc0
0000000000423660	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
0000000000423664	b	0x42369c
0000000000423668	b	0x42366c
000000000042366c	mov	x19, x0
0000000000423670	mov	x0, x20
0000000000423674	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000423678	b	0x42369c
000000000042367c	bl	___clang_call_terminate
0000000000423680	mov	x19, x0
0000000000423684	add	x0, sp, #0x8
0000000000423688	bl	0x573f34 ; symbol stub for: __ZN20ccTopologicalIndicesD1Ev
000000000042368c	b	0x423694
0000000000423690	mov	x19, x0
0000000000423694	add	x0, sp, #0x18
0000000000423698	bl	0x573f10 ; symbol stub for: __ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
000000000042369c	mov	x0, x19
00000000004236a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000004236a4	bl	___clang_call_terminate
```

### `PhysicalProperties::CalculateCLogPAsString(CdSelection const&) const`

- **符号原名**：`__ZNK18PhysicalProperties22CalculateCLogPAsStringERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000423340	sub	sp, sp, #0x160
0000000000423344	stp	x28, x27, [sp, #0x120]
0000000000423348	stp	x22, x21, [sp, #0x130]
000000000042334c	stp	x20, x19, [sp, #0x140]
0000000000423350	stp	x29, x30, [sp, #0x150]
0000000000423354	add	x29, sp, #0x150
0000000000423358	mov	x20, x1
000000000042335c	mov	x21, x0
0000000000423360	mov	x19, x8
0000000000423364	add	x22, sp, #0x8
0000000000423368	add	x0, sp, #0x8
000000000042336c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000423370	mov	x0, x21
0000000000423374	mov	x1, x20
0000000000423378	bl	__ZNK18PhysicalProperties14CalculateCLogPERK11CdSelection
000000000042337c	add	x0, x22, #0x10
0000000000423380	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000423384	add	x21, sp, #0x8
0000000000423388	add	x20, x21, #0x18
000000000042338c	mov	x8, x19
0000000000423390	mov	x0, x20
0000000000423394	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000423398	adrp	x19, 599 ; 0x67a000
000000000042339c	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004233a0	ldr	x8, [x19]
00000000004233a4	str	x8, [sp, #0x8]
00000000004233a8	ldur	x8, [x8, #-0x18]
00000000004233ac	ldp	x9, x10, [x19, #0x40]
00000000004233b0	str	x9, [x21, x8]
00000000004233b4	adrp	x8, 599 ; 0x67a000
00000000004233b8	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004233bc	add	x8, x8, #0x10
00000000004233c0	stp	x10, x8, [sp, #0x18]
00000000004233c4	ldrsb	w8, [sp, #0x77]
00000000004233c8	tbz	w8, #0x1f, 0x4233d4
00000000004233cc	ldr	x0, [sp, #0x60]
00000000004233d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004233d4	mov	x0, x20
00000000004233d8	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000004233dc	add	x1, x19, #0x8
00000000004233e0	add	x19, sp, #0x8
00000000004233e4	add	x0, sp, #0x8
00000000004233e8	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000004233ec	add	x0, x19, #0x80
00000000004233f0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000004233f4	ldp	x29, x30, [sp, #0x150]
00000000004233f8	ldp	x20, x19, [sp, #0x140]
00000000004233fc	ldp	x22, x21, [sp, #0x130]
0000000000423400	ldp	x28, x27, [sp, #0x120]
0000000000423404	add	sp, sp, #0x160
0000000000423408	ret
000000000042340c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000423410	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000423414	b	0x423384
0000000000423418	mov	x19, x0
000000000042341c	add	x0, sp, #0x8
0000000000423420	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000423424	mov	x0, x19
0000000000423428	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::CalculateCMRAsString(CdSelection const&) const`

- **符号原名**：`__ZNK18PhysicalProperties20CalculateCMRAsStringERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000042342c	sub	sp, sp, #0x160
0000000000423430	stp	x28, x27, [sp, #0x120]
0000000000423434	stp	x22, x21, [sp, #0x130]
0000000000423438	stp	x20, x19, [sp, #0x140]
000000000042343c	stp	x29, x30, [sp, #0x150]
0000000000423440	add	x29, sp, #0x150
0000000000423444	mov	x20, x1
0000000000423448	mov	x21, x0
000000000042344c	mov	x19, x8
0000000000423450	add	x22, sp, #0x8
0000000000423454	add	x0, sp, #0x8
0000000000423458	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000042345c	mov	x0, x21
0000000000423460	mov	x1, x20
0000000000423464	bl	__ZNK18PhysicalProperties12CalculateCMRERK11CdSelection
0000000000423468	add	x0, x22, #0x10
000000000042346c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000423470	add	x21, sp, #0x8
0000000000423474	add	x20, x21, #0x18
0000000000423478	mov	x8, x19
000000000042347c	mov	x0, x20
0000000000423480	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000423484	adrp	x19, 599 ; 0x67a000
0000000000423488	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000042348c	ldr	x8, [x19]
0000000000423490	str	x8, [sp, #0x8]
0000000000423494	ldur	x8, [x8, #-0x18]
0000000000423498	ldp	x9, x10, [x19, #0x40]
000000000042349c	str	x9, [x21, x8]
00000000004234a0	adrp	x8, 599 ; 0x67a000
00000000004234a4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004234a8	add	x8, x8, #0x10
00000000004234ac	stp	x10, x8, [sp, #0x18]
00000000004234b0	ldrsb	w8, [sp, #0x77]
00000000004234b4	tbz	w8, #0x1f, 0x4234c0
00000000004234b8	ldr	x0, [sp, #0x60]
00000000004234bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004234c0	mov	x0, x20
00000000004234c4	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000004234c8	add	x1, x19, #0x8
00000000004234cc	add	x19, sp, #0x8
00000000004234d0	add	x0, sp, #0x8
00000000004234d4	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000004234d8	add	x0, x19, #0x80
00000000004234dc	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000004234e0	ldp	x29, x30, [sp, #0x150]
00000000004234e4	ldp	x20, x19, [sp, #0x140]
00000000004234e8	ldp	x22, x21, [sp, #0x130]
00000000004234ec	ldp	x28, x27, [sp, #0x120]
00000000004234f0	add	sp, sp, #0x160
00000000004234f4	ret
00000000004234f8	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000004234fc	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000423500	b	0x423470
0000000000423504	mov	x19, x0
0000000000423508	add	x0, sp, #0x8
000000000042350c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000423510	mov	x0, x19
0000000000423514	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::CalculateTPSAAsString(CdSelection const&) const`

- **符号原名**：`__ZNK18PhysicalProperties21CalculateTPSAAsStringERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000004236a8	sub	sp, sp, #0x150
00000000004236ac	stp	x22, x21, [sp, #0x120]
00000000004236b0	stp	x20, x19, [sp, #0x130]
00000000004236b4	stp	x29, x30, [sp, #0x140]
00000000004236b8	add	x29, sp, #0x140
00000000004236bc	mov	x20, x1
00000000004236c0	mov	x19, x8
00000000004236c4	add	x21, sp, #0x8
00000000004236c8	add	x0, sp, #0x8
00000000004236cc	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004236d0	mov	x1, x20
00000000004236d4	bl	__ZNK18PhysicalProperties13CalculateTPSAERK11CdSelection
00000000004236d8	add	x0, x21, #0x10
00000000004236dc	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000004236e0	add	x21, sp, #0x8
00000000004236e4	add	x20, x21, #0x18
00000000004236e8	mov	x8, x19
00000000004236ec	mov	x0, x20
00000000004236f0	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004236f4	adrp	x19, 599 ; 0x67a000
00000000004236f8	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004236fc	ldr	x8, [x19]
0000000000423700	str	x8, [sp, #0x8]
0000000000423704	ldur	x8, [x8, #-0x18]
0000000000423708	ldp	x9, x10, [x19, #0x40]
000000000042370c	str	x9, [x21, x8]
0000000000423710	adrp	x8, 599 ; 0x67a000
0000000000423714	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000423718	add	x8, x8, #0x10
000000000042371c	stp	x10, x8, [sp, #0x18]
0000000000423720	ldrsb	w8, [sp, #0x77]
0000000000423724	tbz	w8, #0x1f, 0x423730
0000000000423728	ldr	x0, [sp, #0x60]
000000000042372c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000423730	mov	x0, x20
0000000000423734	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000423738	add	x1, x19, #0x8
000000000042373c	add	x19, sp, #0x8
0000000000423740	add	x0, sp, #0x8
0000000000423744	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
0000000000423748	add	x0, x19, #0x80
000000000042374c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000423750	ldp	x29, x30, [sp, #0x140]
0000000000423754	ldp	x20, x19, [sp, #0x130]
0000000000423758	ldp	x22, x21, [sp, #0x120]
000000000042375c	add	sp, sp, #0x150
0000000000423760	ret
0000000000423764	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000423768	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000042376c	b	0x4236e0
0000000000423770	mov	x19, x0
0000000000423774	add	x0, sp, #0x8
0000000000423778	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000042377c	mov	x0, x19
0000000000423780	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::CalculateCLogPFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18PhysicalProperties24CalculateCLogPFromSMILESERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000423f14	stp	x20, x19, [sp, #-0x20]!
0000000000423f18	stp	x29, x30, [sp, #0x10]
0000000000423f1c	add	x29, sp, #0x10
0000000000423f20	mov	w0, #0x10
0000000000423f24	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000423f28	mov	x19, x0
0000000000423f2c	adrp	x1, 528 ; 0x633000
0000000000423f30	add	x1, x1, #0x267 ; literal pool for: "CLogP calculation is not available on the current platform"
0000000000423f34	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000423f38	adrp	x1, 599 ; 0x67a000
0000000000423f3c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000423f40	adrp	x2, 599 ; 0x67a000
0000000000423f44	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000423f48	mov	x0, x19
0000000000423f4c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000423f50	mov	x20, x0
0000000000423f54	mov	x0, x19
0000000000423f58	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000423f5c	mov	x0, x20
0000000000423f60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::CalculateCMRFromSMILES(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18PhysicalProperties22CalculateCMRFromSMILESERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000423f64	stp	x20, x19, [sp, #-0x20]!
0000000000423f68	stp	x29, x30, [sp, #0x10]
0000000000423f6c	add	x29, sp, #0x10
0000000000423f70	mov	w0, #0x10
0000000000423f74	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000423f78	mov	x19, x0
0000000000423f7c	adrp	x1, 528 ; 0x633000
0000000000423f80	add	x1, x1, #0x2a2 ; literal pool for: "CMR calculation is not available on the current platform"
0000000000423f84	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000423f88	adrp	x1, 599 ; 0x67a000
0000000000423f8c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000423f90	adrp	x2, 599 ; 0x67a000
0000000000423f94	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000423f98	mov	x0, x19
0000000000423f9c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000423fa0	mov	x20, x0
0000000000423fa4	mov	x0, x19
0000000000423fa8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000423fac	mov	x0, x20
0000000000423fb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::WriteReport(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, CdSelection const&) const`

- **符号原名**：`__ZNK18PhysicalProperties11WriteReportERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000423fb4	stp	x20, x19, [sp, #-0x20]!
0000000000423fb8	stp	x29, x30, [sp, #0x10]
0000000000423fbc	add	x29, sp, #0x10
0000000000423fc0	mov	w0, #0x10
0000000000423fc4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000423fc8	mov	x19, x0
0000000000423fcc	adrp	x1, 528 ; 0x633000
0000000000423fd0	add	x1, x1, #0x2db ; literal pool for: "Report generation is not available on the current platform"
0000000000423fd4	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000423fd8	adrp	x1, 599 ; 0x67a000
0000000000423fdc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000423fe0	adrp	x2, 599 ; 0x67a000
0000000000423fe4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000423fe8	mov	x0, x19
0000000000423fec	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000423ff0	mov	x20, x0
0000000000423ff4	mov	x0, x19
0000000000423ff8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000423ffc	mov	x0, x20
0000000000424000	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::CalculateLogP(CdSelection const&) const`

- **符号原名**：`__ZNK18PhysicalProperties13CalculateLogPERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000424004	stp	x20, x19, [sp, #-0x20]!
0000000000424008	stp	x29, x30, [sp, #0x10]
000000000042400c	add	x29, sp, #0x10
0000000000424010	mov	w0, #0x10
0000000000424014	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000424018	mov	x19, x0
000000000042401c	adrp	x1, 527 ; 0x633000
0000000000424020	add	x1, x1, #0x316 ; literal pool for: "Log P calculation is not available on the current platform"
0000000000424024	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000424028	adrp	x1, 598 ; 0x67a000
000000000042402c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000424030	adrp	x2, 598 ; 0x67a000
0000000000424034	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000424038	mov	x0, x19
000000000042403c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000424040	mov	x20, x0
0000000000424044	mov	x0, x19
0000000000424048	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000042404c	mov	x0, x20
0000000000424050	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PhysicalProperties::CalculateMolarRefractivity(CdSelection const&) const`

- **符号原名**：`__ZNK18PhysicalProperties26CalculateMolarRefractivityERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000424054	stp	x20, x19, [sp, #-0x20]!
0000000000424058	stp	x29, x30, [sp, #0x10]
000000000042405c	add	x29, sp, #0x10
0000000000424060	mov	w0, #0x10
0000000000424064	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000424068	mov	x19, x0
000000000042406c	adrp	x1, 527 ; 0x633000
0000000000424070	add	x1, x1, #0x351 ; literal pool for: "Molar refractivity calculation is not available on the current platform"
0000000000424074	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000424078	adrp	x1, 598 ; 0x67a000
000000000042407c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000424080	adrp	x2, 598 ; 0x67a000
0000000000424084	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000424088	mov	x0, x19
000000000042408c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000424090	mov	x20, x0
0000000000424094	mov	x0, x19
0000000000424098	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000042409c	mov	x0, x20
00000000004240a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


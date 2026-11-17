# 类反汇编规范：`ChmDoc`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：50

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChmDoc::~ChmDoc()` | 34 | Complex |
| `ChmDoc::~ChmDoc()` | 34 | Complex |
| `ChmDoc::operator CDXObject*() const` | 492 | Complex |
| `ChmDoc::GetByte(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 53 | Complex |
| `ChmDoc::GetINT16(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 20 | Medium |
| `ChmDoc::GetINT32(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 24 | Medium |
| `ChmDoc::ReadAtomsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 413 | Complex |
| `ChmDoc::ReadAtomsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 244 | Complex |
| `ChmDoc::ReadAtomColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 54 | Complex |
| `ChmDoc::ReadBondsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 342 | Complex |
| `ChmDoc::ReadBondsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 308 | Complex |
| `ChmDoc::ReadBondColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 54 | Complex |
| `ChmDoc::ReadCirclesFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 117 | Complex |
| `ChmDoc::ReadCirclesFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 111 | Complex |
| `ChmDoc::ReadCutOutsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 115 | Complex |
| `ChmDoc::ReadCutOutsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 116 | Complex |
| `ChmDoc::ReadArrowsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 272 | Complex |
| `ChmDoc::ReadArrowsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 184 | Complex |
| `ChmDoc::ReadArrowColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 54 | Complex |
| `ChmDoc::ReadSplinesFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 259 | Complex |
| `ChmDoc::ReadSplinesFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 385 | Complex |
| `ChmDoc::ReadSplineColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 54 | Complex |
| `ChmDoc::ReadLabelsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 117 | Complex |
| `ChmDoc::ReadCaptionsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 1161 | Complex |
| `ChmDoc::ReadCaptionsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 774 | Complex |
| `ChmDoc::ReadPictures(std::__1::basic_istream<char, std::__1::char_traits<char>>&, std::__1::map<ChmPage*, std::__1::vector<short, std::__1::allocator<short>>, std::__1::less<ChmPage*>, std::__1::allocator<std::__1::pair<ChmPage* const, std::__1::vector<short, std::__1::allocator<short>>>>>&)` | 667 | Complex |
| `ChmDoc::ReadObjectColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)` | 23 | Medium |
| `ChmDoc::ReadPages(std::__1::basic_istream<char, std::__1::char_traits<char>>&, std::__1::map<ChmPage*, std::__1::vector<short, std::__1::allocator<short>>, std::__1::less<ChmPage*>, std::__1::allocator<std::__1::pair<ChmPage* const, std::__1::vector<short, std::__1::allocator<short>>>>>&)` | 437 | Complex |
| `ChmDoc::ReadFonts(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 90 | Complex |
| `ChmDoc::ReadColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 293 | Complex |
| `ChmDoc::ParseFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 566 | Complex |
| `ChmDoc::ParseScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 591 | Complex |
| `ChmDoc::ValidSignature() const` | 78 | Complex |
| `ChmDoc::Init()` | 37 | Complex |
| `ChmDoc::ChmDoc(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 273 | Complex |
| `ChmDoc::ChmDoc(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 1 | Trivial/Inline |
| `ChmDoc::ChmDoc(CDXObject const*)` | 2150 | Complex |
| `ChmDoc::ChmDoc(CDXObject const*)` | 1 | Trivial/Inline |
| `ChmDoc::PutINT16(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, short) const` | 21 | Medium |
| `ChmDoc::PutINT32(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int) const` | 35 | Complex |
| `ChmDoc::WriteAtomColors(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const` | 80 | Complex |
| `ChmDoc::WriteBondColors(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const` | 80 | Complex |
| `ChmDoc::WriteArrowColors(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const` | 80 | Complex |
| `ChmDoc::WriteSplineColors(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const` | 80 | Complex |
| `ChmDoc::WritePicturesToFile(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const` | 204 | Complex |
| `ChmDoc::WritePageToFile(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const` | 2009 | Complex |
| `ChmDoc::PutFile() const` | 742 | Complex |
| `ChmDoc::WritePageToScrap(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const` | 1637 | Complex |
| `ChmDoc::PutScrap() const` | 729 | Complex |
| `ChmDoc::str() const` | 35 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChmDoc::ChmDoc(CDXObject const*)`

- **符号原名**：`__ZN6ChmDocC2EPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2150 行

```asm
00000000004bd930	stp	x28, x27, [sp, #-0x60]!
00000000004bd934	stp	x26, x25, [sp, #0x10]
00000000004bd938	stp	x24, x23, [sp, #0x20]
00000000004bd93c	stp	x22, x21, [sp, #0x30]
00000000004bd940	stp	x20, x19, [sp, #0x40]
00000000004bd944	stp	x29, x30, [sp, #0x50]
00000000004bd948	add	x29, sp, #0x50
00000000004bd94c	sub	sp, sp, #0x3f0
00000000004bd950	mov	x19, x1
00000000004bd954	adrp	x8, 1255 ; 0x9a4000
00000000004bd958	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004bd95c	ldr	x8, [x8]
00000000004bd960	stur	x8, [x29, #-0x68]
00000000004bd964	mov	x8, x0
00000000004bd968	str	xzr, [x8, #0x38]!
00000000004bd96c	str	x8, [sp, #0x20]
00000000004bd970	stp	xzr, xzr, [x0, #0x40]
00000000004bd974	mov	x20, x0
00000000004bd978	str	xzr, [x20, #0x58]!
00000000004bd97c	mov	x8, x0
00000000004bd980	str	x20, [x8, #0x50]!
00000000004bd984	str	x8, [sp, #0x40]
00000000004bd988	str	xzr, [x0, #0x60]
00000000004bd98c	movi.2d	v0, #0000000000000000
00000000004bd990	stp	q0, q0, [x0]
00000000004bd994	mov	x22, x0
00000000004bd998	str	q0, [x22, #0xe0]!
00000000004bd99c	add	x21, x0, #0xe8
00000000004bd9a0	str	wzr, [x0, #0x13c]
00000000004bd9a4	str	q0, [x0, #0xf0]
00000000004bd9a8	str	x0, [sp, #0x50]
00000000004bd9ac	bl	__ZN6ChmDoc4InitEv
00000000004bd9b0	cbz	x19, 0x4bf66c
00000000004bd9b4	adrp	x1, 1304 ; 0x9d5000
00000000004bd9b8	add	x1, x1, #0x3e0
00000000004bd9bc	adrp	x2, 1297 ; 0x9ce000
00000000004bd9c0	add	x2, x2, #0x9f0
00000000004bd9c4	mov	x0, x19
00000000004bd9c8	mov	x3, #0x0
00000000004bd9cc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000004bd9d0	cbz	x0, 0x4bf66c
00000000004bd9d4	mov	x19, x0
00000000004bd9d8	ldrb	w8, [x0, #0x228]
00000000004bd9dc	tbz	w8, #0x1, 0x4bda94
00000000004bd9e0	ldp	w9, w8, [x19, #0xd8]
00000000004bd9e4	add	w9, w9, w9, lsl #2
00000000004bd9e8	lsl	w10, w9, #2
00000000004bd9ec	ldp	w12, w11, [x19, #0xe0]
00000000004bd9f0	mov	w13, #0xffff
00000000004bd9f4	add	w9, w13, w9, lsl #2
00000000004bd9f8	cmp	w10, #0x0
00000000004bd9fc	csel	w9, w9, w10, lt
00000000004bda00	asr	w9, w9, #16
00000000004bda04	add	w8, w8, w8, lsl #2
00000000004bda08	lsl	w10, w8, #2
00000000004bda0c	add	w8, w13, w8, lsl #2
00000000004bda10	cmp	w10, #0x0
00000000004bda14	csel	w8, w8, w10, lt
00000000004bda18	asr	w8, w8, #16
00000000004bda1c	add	w10, w12, w12, lsl #2
00000000004bda20	lsl	w12, w10, #2
00000000004bda24	add	w10, w13, w10, lsl #2
00000000004bda28	cmp	w12, #0x0
00000000004bda2c	csel	w10, w10, w12, lt
00000000004bda30	asr	w10, w10, #16
00000000004bda34	add	w11, w11, w11, lsl #2
00000000004bda38	lsl	w12, w11, #2
00000000004bda3c	add	w11, w13, w11, lsl #2
00000000004bda40	cmp	w12, #0x0
00000000004bda44	csel	w11, w11, w12, lt
00000000004bda48	asr	w11, w11, #16
00000000004bda4c	mov	w12, #0xe39
00000000004bda50	mul	w9, w9, w12
00000000004bda54	asr	w13, w9, #18
00000000004bda58	add	w9, w13, w9, lsr #31
00000000004bda5c	ldr	x13, [sp, #0x50]
00000000004bda60	strh	w9, [x13, #0x18]
00000000004bda64	mul	w8, w8, w12
00000000004bda68	asr	w9, w8, #18
00000000004bda6c	add	w8, w9, w8, lsr #31
00000000004bda70	strh	w8, [x13, #0x1a]
00000000004bda74	mul	w8, w10, w12
00000000004bda78	asr	w9, w8, #18
00000000004bda7c	add	w8, w9, w8, lsr #31
00000000004bda80	strh	w8, [x13, #0x1c]
00000000004bda84	mul	w8, w11, w12
00000000004bda88	asr	w9, w8, #18
00000000004bda8c	add	w8, w9, w8, lsr #31
00000000004bda90	strh	w8, [x13, #0x1e]
00000000004bda94	mov	x0, x19
00000000004bda98	mov	w1, #0x800b
00000000004bda9c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000004bdaa0	cmp	x0, x1
00000000004bdaa4	b.eq	0x4bdb0c
00000000004bdaa8	ldr	x0, [x0, #0x28]
00000000004bdaac	cbz	x0, 0x4bdb0c
00000000004bdab0	adrp	x1, 1304 ; 0x9d5000
00000000004bdab4	add	x1, x1, #0x3e0
00000000004bdab8	adrp	x2, 1290 ; 0x9c7000
00000000004bdabc	add	x2, x2, #0x8c0
00000000004bdac0	mov	x3, #0x0
00000000004bdac4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000004bdac8	cbz	x0, 0x4bdb0c
00000000004bdacc	ldr	w8, [x0, #0x30]
00000000004bdad0	add	w8, w8, w8, lsl #2
00000000004bdad4	lsl	w9, w8, #2
00000000004bdad8	mov	w10, #0xffff
00000000004bdadc	add	w8, w10, w8, lsl #2
00000000004bdae0	cmp	w9, #0x0
00000000004bdae4	csel	w8, w8, w9, lt
00000000004bdae8	asr	w8, w8, #16
00000000004bdaec	ldr	x9, [sp, #0x50]
00000000004bdaf0	str	w8, [x9, #0x20]
00000000004bdaf4	ldr	d0, [x0, #0x38]
00000000004bdaf8	stur	d0, [x9, #0x2c]
00000000004bdafc	ldrsh	w8, [x0, #0x34]
00000000004bdb00	str	w8, [x9, #0x24]
00000000004bdb04	ldrsh	w8, [x0, #0x36]
00000000004bdb08	str	w8, [x9, #0x28]
00000000004bdb0c	add	x8, x19, #0x178
00000000004bdb10	cmp	x21, x8
00000000004bdb14	b.eq	0x4bdb38
00000000004bdb18	ldp	x1, x2, [x19, #0x178]
00000000004bdb1c	sub	x8, x2, x1
00000000004bdb20	asr	x8, x8, #1
00000000004bdb24	mov	x9, #-0x5555555555555556
00000000004bdb28	movk	x9, #0xaaab
00000000004bdb2c	mul	x3, x8, x9
00000000004bdb30	mov	x0, x21
00000000004bdb34	bl	__ZNSt3__16vectorI8CDXColorNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000004bdb38	stp	x20, x21, [sp, #0x8]
00000000004bdb3c	add	x8, sp, #0x250
00000000004bdb40	add	x8, x8, #0x8
00000000004bdb44	str	xzr, [sp, #0x260]
00000000004bdb48	str	xzr, [sp, #0x258]
00000000004bdb4c	str	x8, [sp, #0xa8]
00000000004bdb50	str	x8, [sp, #0x250]
00000000004bdb54	ldp	x23, x8, [x19, #0x198]
00000000004bdb58	cmp	x23, x8
00000000004bdb5c	b.eq	0x4bdbd0
00000000004bdb60	sub	x24, x29, #0xb0
00000000004bdb64	adrp	x20, 1255 ; 0x9a4000
00000000004bdb68	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004bdb6c	ldrh	w8, [x23]
00000000004bdb70	stur	w8, [x29, #-0xb0]
00000000004bdb74	str	x24, [sp, #0x280]
00000000004bdb78	sub	x1, x29, #0xb0
00000000004bdb7c	add	x3, sp, #0x280
00000000004bdb80	add	x4, sp, #0x1f0
00000000004bdb84	ldr	x0, [sp, #0x40]
00000000004bdb88	mov	x2, x20
00000000004bdb8c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004bdb90	add	x0, x0, #0x28
00000000004bdb94	add	x1, x23, #0x8
00000000004bdb98	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004bdb9c	ldr	w8, [x23, #0x4]
00000000004bdba0	cmp	w8, #0x4e4
00000000004bdba4	b.ne	0x4bdbc0
00000000004bdba8	ldrh	w8, [x23]
00000000004bdbac	str	w8, [sp, #0x280]
00000000004bdbb0	add	x0, sp, #0x250
00000000004bdbb4	add	x1, sp, #0x280
00000000004bdbb8	add	x2, sp, #0x280
00000000004bdbbc	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000004bdbc0	add	x23, x23, #0x20
00000000004bdbc4	ldr	x8, [x19, #0x1a0]
00000000004bdbc8	cmp	x23, x8
00000000004bdbcc	b.ne	0x4bdb6c
00000000004bdbd0	ldr	w8, [x19, #0x228]
00000000004bdbd4	tbnz	w8, #0x16, 0x4bdbe4
00000000004bdbd8	tbnz	w8, #0x15, 0x4bdc24
00000000004bdbdc	tbnz	w8, #0xd, 0x4bdcb4
00000000004bdbe0	b	0x4bdce8
00000000004bdbe4	ldp	q0, q1, [x19, #0x1b0]
00000000004bdbe8	ldp	q2, q3, [x19, #0x1d0]
00000000004bdbec	ldr	x9, [sp, #0x50]
00000000004bdbf0	stur	q3, [x9, #0x98]
00000000004bdbf4	stur	q2, [x9, #0x88]
00000000004bdbf8	stur	q1, [x9, #0x78]
00000000004bdbfc	stur	q0, [x9, #0x68]
00000000004bdc00	ldp	q0, q1, [x19, #0x1f0]
00000000004bdc04	ldr	q2, [x19, #0x210]
00000000004bdc08	ldr	x8, [x19, #0x220]
00000000004bdc0c	str	x8, [x9, #0xd8]
00000000004bdc10	stur	q2, [x9, #0xc8]
00000000004bdc14	stur	q1, [x9, #0xb8]
00000000004bdc18	stur	q0, [x9, #0xa8]
00000000004bdc1c	ldr	w8, [x19, #0x228]
00000000004bdc20	tbz	w8, #0x15, 0x4bdbdc
00000000004bdc24	ldr	w8, [x19, #0x158]
00000000004bdc28	add	w8, w8, w8, lsl #2
00000000004bdc2c	lsl	w9, w8, #2
00000000004bdc30	mov	w10, #0xffff
00000000004bdc34	add	w8, w10, w8, lsl #2
00000000004bdc38	cmp	w9, #0x0
00000000004bdc3c	csel	w8, w8, w9, lt
00000000004bdc40	lsr	w8, w8, #16
00000000004bdc44	ldr	w9, [x19, #0x15c]
00000000004bdc48	add	w9, w9, w9, lsl #2
00000000004bdc4c	lsl	w11, w9, #2
00000000004bdc50	add	w9, w10, w9, lsl #2
00000000004bdc54	cmp	w11, #0x0
00000000004bdc58	csel	w9, w9, w11, lt
00000000004bdc5c	ldr	w11, [x19, #0x160]
00000000004bdc60	add	w11, w11, w11, lsl #2
00000000004bdc64	lsl	w12, w11, #2
00000000004bdc68	add	w11, w10, w11, lsl #2
00000000004bdc6c	cmp	w12, #0x0
00000000004bdc70	csel	w11, w11, w12, lt
00000000004bdc74	lsr	w11, w11, #16
00000000004bdc78	ldr	w12, [x19, #0x164]
00000000004bdc7c	add	w12, w12, w12, lsl #2
00000000004bdc80	lsl	w13, w12, #2
00000000004bdc84	add	w10, w10, w12, lsl #2
00000000004bdc88	cmp	w13, #0x0
00000000004bdc8c	csel	w10, w10, w13, lt
00000000004bdc90	lsr	w10, w10, #16
00000000004bdc94	lsl	x11, x11, #32
00000000004bdc98	bfi	x11, x10, #48, #16
00000000004bdc9c	and	w9, w9, #0xffff0000
00000000004bdca0	orr	x9, x11, x9
00000000004bdca4	orr	x8, x9, x8
00000000004bdca8	str	x8, [x22]
00000000004bdcac	ldr	w8, [x19, #0x228]
00000000004bdcb0	tbz	w8, #0xd, 0x4bdce8
00000000004bdcb4	ldr	w9, [x19, #0x128]
00000000004bdcb8	add	w9, w9, w9, lsl #2
00000000004bdcbc	lsl	w10, w9, #2
00000000004bdcc0	mov	w11, #0xffff
00000000004bdcc4	add	w9, w11, w9, lsl #2
00000000004bdcc8	cmp	w10, #0x0
00000000004bdccc	csel	w9, w9, w10, lt
00000000004bdcd0	asr	w9, w9, #16
00000000004bdcd4	cmp	w9, #0x1
00000000004bdcd8	b.lt	0x4bdce8
00000000004bdcdc	and	w9, w9, #0xffff
00000000004bdce0	ldr	x10, [sp, #0x50]
00000000004bdce4	str	w9, [x10, #0x100]
00000000004bdce8	tbz	w8, #0xc, 0x4bdd20
00000000004bdcec	ldr	w9, [x19, #0x124]
00000000004bdcf0	add	w9, w9, w9, lsl #2
00000000004bdcf4	lsl	w10, w9, #2
00000000004bdcf8	mov	w11, #0xffff
00000000004bdcfc	add	w9, w11, w9, lsl #2
00000000004bdd00	cmp	w10, #0x0
00000000004bdd04	csel	w9, w9, w10, lt
00000000004bdd08	asr	w9, w9, #16
00000000004bdd0c	cmp	w9, #0x1
00000000004bdd10	b.lt	0x4bdd20
00000000004bdd14	and	w9, w9, #0xffff
; ... (truncated 1900 instructions)
```

### `ChmDoc::WritePageToFile(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const`

- **符号原名**：`__ZNK6ChmDoc15WritePageToFileERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPK7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2009 行

```asm
00000000004c0840	sub	sp, sp, #0x90
00000000004c0844	stp	d9, d8, [sp, #0x20]
00000000004c0848	stp	x28, x27, [sp, #0x30]
00000000004c084c	stp	x26, x25, [sp, #0x40]
00000000004c0850	stp	x24, x23, [sp, #0x50]
00000000004c0854	stp	x22, x21, [sp, #0x60]
00000000004c0858	stp	x20, x19, [sp, #0x70]
00000000004c085c	stp	x29, x30, [sp, #0x80]
00000000004c0860	add	x29, sp, #0x80
00000000004c0864	mov	x25, x2
00000000004c0868	mov	x20, x1
00000000004c086c	mov	x21, x0
00000000004c0870	mov	x22, x0
00000000004c0874	ldrsb	w8, [x22, #0x17]!
00000000004c0878	tbnz	w8, #0x1f, 0x4c088c
00000000004c087c	mov	x9, x21
00000000004c0880	and	x8, x8, #0xff
00000000004c0884	cbnz	w8, 0x4c0898
00000000004c0888	b	0x4c08d8
00000000004c088c	ldr	x8, [x21, #0x8]
00000000004c0890	cbz	x8, 0x4c08d8
00000000004c0894	ldr	x9, [x21]
00000000004c0898	add	x8, x8, x9
00000000004c089c	ldurb	w8, [x8, #-0x1]
00000000004c08a0	cmp	w8, #0x61
00000000004c08a4	b.lo	0x4c08d8
00000000004c08a8	ldrh	w19, [x25, #0xc0]
00000000004c08ac	lsr	w8, w19, #8
00000000004c08b0	strb	w8, [sp, #0x1f]
00000000004c08b4	add	x1, sp, #0x1f
00000000004c08b8	mov	x0, x20
00000000004c08bc	mov	w2, #0x1
00000000004c08c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c08c4	strb	w19, [sp, #0x1f]
00000000004c08c8	add	x1, sp, #0x1f
00000000004c08cc	mov	x0, x20
00000000004c08d0	mov	w2, #0x1
00000000004c08d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c08d8	ldp	x9, x8, [x25]
00000000004c08dc	sub	x8, x8, x9
00000000004c08e0	lsr	x19, x8, #3
00000000004c08e4	lsr	x8, x8, #11
00000000004c08e8	strb	w8, [sp, #0x1f]
00000000004c08ec	add	x1, sp, #0x1f
00000000004c08f0	mov	x0, x20
00000000004c08f4	mov	w2, #0x1
00000000004c08f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c08fc	strb	w19, [sp, #0x1f]
00000000004c0900	add	x1, sp, #0x1f
00000000004c0904	mov	x0, x20
00000000004c0908	mov	w2, #0x1
00000000004c090c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0910	ldp	x23, x8, [x25]
00000000004c0914	cmp	x23, x8
00000000004c0918	b.eq	0x4c0a20
00000000004c091c	ldr	x8, [x23]
00000000004c0920	ldrh	w19, [x8, #0x2]
00000000004c0924	lsr	w8, w19, #8
00000000004c0928	strb	w8, [sp, #0x1f]
00000000004c092c	add	x1, sp, #0x1f
00000000004c0930	mov	x0, x20
00000000004c0934	mov	w2, #0x1
00000000004c0938	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c093c	strb	w19, [sp, #0x1f]
00000000004c0940	add	x1, sp, #0x1f
00000000004c0944	mov	x0, x20
00000000004c0948	mov	w2, #0x1
00000000004c094c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0950	ldr	x8, [x23], #0x8
00000000004c0954	ldrh	w19, [x8]
00000000004c0958	lsr	w8, w19, #8
00000000004c095c	strb	w8, [sp, #0x1f]
00000000004c0960	add	x1, sp, #0x1f
00000000004c0964	mov	x0, x20
00000000004c0968	mov	w2, #0x1
00000000004c096c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0970	strb	w19, [sp, #0x1f]
00000000004c0974	add	x1, sp, #0x1f
00000000004c0978	mov	x0, x20
00000000004c097c	mov	w2, #0x1
00000000004c0980	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0984	ldr	x8, [x25, #0x8]
00000000004c0988	cmp	x23, x8
00000000004c098c	b.ne	0x4c091c
00000000004c0990	ldr	x8, [x25]
00000000004c0994	cmp	x23, x8
00000000004c0998	b.eq	0x4c0a20
00000000004c099c	mov	x23, x8
00000000004c09a0	ldr	x8, [x23]
00000000004c09a4	ldrb	w8, [x8, #0x4]
00000000004c09a8	sxtb	w9, w8
00000000004c09ac	cmp	w9, #0xf
00000000004c09b0	csinc	w8, w8, wzr, le
00000000004c09b4	cmp	w8, #0xf
00000000004c09b8	b.ne	0x4c09fc
00000000004c09bc	ldrsb	w8, [x22]
00000000004c09c0	tbnz	w8, #0x1f, 0x4c09d4
00000000004c09c4	mov	x9, x21
00000000004c09c8	and	x8, x8, #0xff
00000000004c09cc	cbnz	w8, 0x4c09e0
00000000004c09d0	b	0x4c09f0
00000000004c09d4	ldr	x8, [x21, #0x8]
00000000004c09d8	cbz	x8, 0x4c09f0
00000000004c09dc	ldr	x9, [x21]
00000000004c09e0	add	x8, x8, x9
00000000004c09e4	ldurb	w8, [x8, #-0x1]
00000000004c09e8	cmp	w8, #0x58
00000000004c09ec	b.hi	0x4c09f8
00000000004c09f0	mov	w8, #0x7
00000000004c09f4	b	0x4c09fc
00000000004c09f8	mov	w8, #0xf
00000000004c09fc	strb	w8, [sp, #0x1f]
00000000004c0a00	add	x1, sp, #0x1f
00000000004c0a04	mov	x0, x20
00000000004c0a08	mov	w2, #0x1
00000000004c0a0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0a10	add	x23, x23, #0x8
00000000004c0a14	ldr	x8, [x25, #0x8]
00000000004c0a18	cmp	x23, x8
00000000004c0a1c	b.ne	0x4c09a0
00000000004c0a20	ldrsb	w9, [x22]
00000000004c0a24	and	w8, w9, #0xff
00000000004c0a28	str	x22, [sp, #0x10]
00000000004c0a2c	tbnz	w9, #0x1f, 0x4c0a40
00000000004c0a30	cbz	w8, 0x4c0d50
00000000004c0a34	and	x9, x9, #0xff
00000000004c0a38	mov	x10, x21
00000000004c0a3c	b	0x4c0a4c
00000000004c0a40	ldr	x9, [x21, #0x8]
00000000004c0a44	cbz	x9, 0x4c0ac4
00000000004c0a48	ldr	x10, [x21]
00000000004c0a4c	add	x9, x9, x10
00000000004c0a50	ldurb	w9, [x9, #-0x1]
00000000004c0a54	cmp	w9, #0x4b
00000000004c0a58	b.lo	0x4c0ab0
00000000004c0a5c	ldr	x9, [x25]
00000000004c0a60	cmp	x9, x23
00000000004c0a64	b.eq	0x4c0ab0
00000000004c0a68	mov	x23, x9
00000000004c0a6c	ldr	x8, [x23], #0x8
00000000004c0a70	ldrh	w19, [x8, #0x6]
00000000004c0a74	lsr	w8, w19, #8
00000000004c0a78	strb	w8, [sp, #0x1f]
00000000004c0a7c	add	x1, sp, #0x1f
00000000004c0a80	mov	x0, x20
00000000004c0a84	mov	w2, #0x1
00000000004c0a88	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0a8c	strb	w19, [sp, #0x1f]
00000000004c0a90	add	x1, sp, #0x1f
00000000004c0a94	mov	x0, x20
00000000004c0a98	mov	w2, #0x1
00000000004c0a9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0aa0	ldr	x8, [x25, #0x8]
00000000004c0aa4	cmp	x23, x8
00000000004c0aa8	b.ne	0x4c0a6c
00000000004c0aac	ldrb	w8, [x22]
00000000004c0ab0	tbnz	w8, #0x7, 0x4c0ac4
00000000004c0ab4	cbz	w8, 0x4c0d50
00000000004c0ab8	mov	w8, w8
00000000004c0abc	mov	x9, x21
00000000004c0ac0	b	0x4c0ad0
00000000004c0ac4	ldr	x8, [x21, #0x8]
00000000004c0ac8	cbz	x8, 0x4c0d50
00000000004c0acc	ldr	x9, [x21]
00000000004c0ad0	add	x8, x8, x9
00000000004c0ad4	ldurb	w8, [x8, #-0x1]
00000000004c0ad8	cmp	w8, #0x5a
00000000004c0adc	b.lo	0x4c0d50
00000000004c0ae0	ldr	x22, [x25]
00000000004c0ae4	cmp	x22, x23
00000000004c0ae8	b.eq	0x4c0b08
00000000004c0aec	mov	w19, #0x0
00000000004c0af0	ldr	x0, [x22], #0x8
00000000004c0af4	bl	__ZNK7ChmAtom14UsesPropertiesEv
00000000004c0af8	add	w19, w19, w0
00000000004c0afc	cmp	x22, x23
00000000004c0b00	b.ne	0x4c0af0
00000000004c0b04	b	0x4c0b0c
00000000004c0b08	mov	w19, #0x0
00000000004c0b0c	lsr	w8, w19, #8
00000000004c0b10	strb	w8, [sp, #0x1f]
00000000004c0b14	add	x1, sp, #0x1f
00000000004c0b18	mov	x0, x20
00000000004c0b1c	mov	w2, #0x1
00000000004c0b20	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0b24	strb	w19, [sp, #0x1f]
00000000004c0b28	add	x1, sp, #0x1f
00000000004c0b2c	mov	x0, x20
00000000004c0b30	mov	w2, #0x1
00000000004c0b34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0b38	cbz	w19, 0x4c0d48
00000000004c0b3c	ldp	x23, x8, [x25]
00000000004c0b40	cmp	x23, x8
00000000004c0b44	b.eq	0x4c0d4c
00000000004c0b48	mov	x24, x23
00000000004c0b4c	ldr	x22, [sp, #0x10]
00000000004c0b50	ldr	x0, [x23]
00000000004c0b54	bl	__ZNK7ChmAtom14UsesPropertiesEv
00000000004c0b58	cbz	w0, 0x4c0d30
00000000004c0b5c	ldr	x8, [x25]
00000000004c0b60	sub	x8, x24, x8
00000000004c0b64	lsr	x19, x8, #3
00000000004c0b68	lsr	x8, x8, #11
00000000004c0b6c	strb	w8, [sp, #0x1f]
00000000004c0b70	add	x1, sp, #0x1f
00000000004c0b74	mov	x0, x20
00000000004c0b78	mov	w2, #0x1
00000000004c0b7c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0b80	strb	w19, [sp, #0x1f]
00000000004c0b84	add	x1, sp, #0x1f
00000000004c0b88	mov	x0, x20
00000000004c0b8c	mov	w2, #0x1
00000000004c0b90	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0b94	ldr	x8, [x23]
00000000004c0b98	ldrh	w19, [x8, #0x2c]
00000000004c0b9c	lsr	w8, w19, #8
00000000004c0ba0	strb	w8, [sp, #0x1f]
00000000004c0ba4	add	x1, sp, #0x1f
00000000004c0ba8	mov	x0, x20
00000000004c0bac	mov	w2, #0x1
00000000004c0bb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0bb4	strb	w19, [sp, #0x1f]
00000000004c0bb8	add	x1, sp, #0x1f
00000000004c0bbc	mov	x0, x20
00000000004c0bc0	mov	w2, #0x1
00000000004c0bc4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0bc8	ldr	x8, [x23]
00000000004c0bcc	ldrb	w8, [x8, #0x2e]
00000000004c0bd0	strb	w8, [sp, #0x1f]
00000000004c0bd4	add	x1, sp, #0x1f
00000000004c0bd8	mov	x0, x20
00000000004c0bdc	mov	w2, #0x1
00000000004c0be0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0be4	ldr	x8, [x23]
00000000004c0be8	ldrb	w8, [x8, #0x2f]
00000000004c0bec	strb	w8, [sp, #0x1f]
00000000004c0bf0	add	x1, sp, #0x1f
00000000004c0bf4	mov	x0, x20
00000000004c0bf8	mov	w2, #0x1
00000000004c0bfc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0c00	ldr	x8, [x23]
00000000004c0c04	ldrb	w8, [x8, #0x30]
00000000004c0c08	strb	w8, [sp, #0x1f]
00000000004c0c0c	add	x1, sp, #0x1f
00000000004c0c10	mov	x0, x20
00000000004c0c14	mov	w2, #0x1
00000000004c0c18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0c1c	ldr	x8, [x23]
00000000004c0c20	ldrb	w8, [x8, #0x31]
00000000004c0c24	strb	w8, [sp, #0x1f]
; ... (truncated 1759 instructions)
```

### `ChmDoc::WritePageToScrap(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const`

- **符号原名**：`__ZNK6ChmDoc16WritePageToScrapERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPK7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1637 行

```asm
00000000004c338c	sub	sp, sp, #0x70
00000000004c3390	stp	x28, x27, [sp, #0x10]
00000000004c3394	stp	x26, x25, [sp, #0x20]
00000000004c3398	stp	x24, x23, [sp, #0x30]
00000000004c339c	stp	x22, x21, [sp, #0x40]
00000000004c33a0	stp	x20, x19, [sp, #0x50]
00000000004c33a4	stp	x29, x30, [sp, #0x60]
00000000004c33a8	add	x29, sp, #0x60
00000000004c33ac	mov	x20, x2
00000000004c33b0	mov	x19, x1
00000000004c33b4	mov	x21, x0
00000000004c33b8	ldp	x22, x8, [x2, #0xa8]
00000000004c33bc	cmp	x22, x8
00000000004c33c0	b.eq	0x4c354c
00000000004c33c4	ldr	x8, [x22]
00000000004c33c8	ldrsb	w9, [x8, #0x27]
00000000004c33cc	tbnz	w9, #0x1f, 0x4c33d8
00000000004c33d0	and	x2, x9, #0xff
00000000004c33d4	b	0x4c33dc
00000000004c33d8	ldr	x2, [x8, #0x18]
00000000004c33dc	mov	x1, x19
00000000004c33e0	bl	__ZNK6ChmDoc8PutINT32ERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEi
00000000004c33e4	ldr	x8, [x22]
00000000004c33e8	ldrh	w23, [x8, #0x4]
00000000004c33ec	lsr	w8, w23, #8
00000000004c33f0	strb	w8, [sp, #0xf]
00000000004c33f4	add	x1, sp, #0xf
00000000004c33f8	mov	x0, x19
00000000004c33fc	mov	w2, #0x1
00000000004c3400	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3404	strb	w23, [sp, #0xf]
00000000004c3408	add	x1, sp, #0xf
00000000004c340c	mov	x0, x19
00000000004c3410	mov	w2, #0x1
00000000004c3414	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3418	ldr	x8, [x22]
00000000004c341c	ldrh	w23, [x8, #0x6]
00000000004c3420	lsr	w8, w23, #8
00000000004c3424	strb	w8, [sp, #0xf]
00000000004c3428	add	x1, sp, #0xf
00000000004c342c	mov	x0, x19
00000000004c3430	mov	w2, #0x1
00000000004c3434	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3438	strb	w23, [sp, #0xf]
00000000004c343c	add	x1, sp, #0xf
00000000004c3440	mov	x0, x19
00000000004c3444	mov	w2, #0x1
00000000004c3448	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c344c	ldr	x8, [x22]
00000000004c3450	ldrh	w23, [x8, #0x8]
00000000004c3454	lsr	w8, w23, #8
00000000004c3458	strb	w8, [sp, #0xf]
00000000004c345c	add	x1, sp, #0xf
00000000004c3460	mov	x0, x19
00000000004c3464	mov	w2, #0x1
00000000004c3468	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c346c	strb	w23, [sp, #0xf]
00000000004c3470	add	x1, sp, #0xf
00000000004c3474	mov	x0, x19
00000000004c3478	mov	w2, #0x1
00000000004c347c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3480	ldr	x8, [x22]
00000000004c3484	ldrh	w23, [x8, #0xa]
00000000004c3488	lsr	w8, w23, #8
00000000004c348c	strb	w8, [sp, #0xf]
00000000004c3490	add	x1, sp, #0xf
00000000004c3494	mov	x0, x19
00000000004c3498	mov	w2, #0x1
00000000004c349c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c34a0	strb	w23, [sp, #0xf]
00000000004c34a4	add	x1, sp, #0xf
00000000004c34a8	mov	x0, x19
00000000004c34ac	mov	w2, #0x1
00000000004c34b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c34b4	ldr	x8, [x22]
00000000004c34b8	ldrh	w23, [x8]
00000000004c34bc	lsr	w8, w23, #8
00000000004c34c0	strb	w8, [sp, #0xf]
00000000004c34c4	add	x1, sp, #0xf
00000000004c34c8	mov	x0, x19
00000000004c34cc	mov	w2, #0x1
00000000004c34d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c34d4	strb	w23, [sp, #0xf]
00000000004c34d8	add	x1, sp, #0xf
00000000004c34dc	mov	x0, x19
00000000004c34e0	mov	w2, #0x1
00000000004c34e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c34e8	ldr	x8, [x22]
00000000004c34ec	ldrh	w23, [x8, #0x2]
00000000004c34f0	lsr	w8, w23, #8
00000000004c34f4	strb	w8, [sp, #0xf]
00000000004c34f8	add	x1, sp, #0xf
00000000004c34fc	mov	x0, x19
00000000004c3500	mov	w2, #0x1
00000000004c3504	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3508	strb	w23, [sp, #0xf]
00000000004c350c	add	x1, sp, #0xf
00000000004c3510	mov	x0, x19
00000000004c3514	mov	w2, #0x1
00000000004c3518	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c351c	ldr	x8, [x22], #0x8
00000000004c3520	ldr	x9, [x8, #0x10]!
00000000004c3524	ldrb	w10, [x8, #0x17]
00000000004c3528	sxtb	w11, w10
00000000004c352c	ldr	x12, [x8, #0x8]
00000000004c3530	cmp	w11, #0x0
00000000004c3534	csel	x1, x9, x8, lt
00000000004c3538	csel	x2, x12, x10, lt
00000000004c353c	mov	x0, x19
00000000004c3540	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004c3544	ldr	x8, [x20, #0xb0]
00000000004c3548	b	0x4c33bc
00000000004c354c	mov	w23, #0xff
00000000004c3550	strb	w23, [sp, #0xf]
00000000004c3554	add	x1, sp, #0xf
00000000004c3558	mov	x0, x19
00000000004c355c	mov	w2, #0x1
00000000004c3560	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3564	strb	w23, [sp, #0xf]
00000000004c3568	add	x1, sp, #0xf
00000000004c356c	mov	x0, x19
00000000004c3570	mov	w2, #0x1
00000000004c3574	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3578	ldr	x24, [x20, #0x60]
00000000004c357c	ldr	x8, [x20, #0x68]
00000000004c3580	cmp	x24, x8
00000000004c3584	b.eq	0x4c38bc
00000000004c3588	ldrsb	w8, [x21, #0x17]
00000000004c358c	tbnz	w8, #0x1f, 0x4c35a0
00000000004c3590	mov	x9, x21
00000000004c3594	and	x8, x8, #0xff
00000000004c3598	cbnz	w8, 0x4c35ac
00000000004c359c	b	0x4c35b8
00000000004c35a0	ldr	x8, [x21, #0x8]
00000000004c35a4	cbz	x8, 0x4c35b8
00000000004c35a8	ldr	x9, [x21]
00000000004c35ac	add	x8, x8, x9
00000000004c35b0	ldurb	w1, [x8, #-0x1]
00000000004c35b4	b	0x4c35bc
00000000004c35b8	mov	w1, #0x0
00000000004c35bc	ldr	x8, [x24]
00000000004c35c0	ldr	w0, [x8]
00000000004c35c4	bl	__ZL18TranslateArrowType12ChmArrowTypeh
00000000004c35c8	mov	x22, x0
00000000004c35cc	lsr	w8, w0, #8
00000000004c35d0	strb	w8, [sp, #0xf]
00000000004c35d4	add	x1, sp, #0xf
00000000004c35d8	mov	x0, x19
00000000004c35dc	mov	w2, #0x1
00000000004c35e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c35e4	strb	w22, [sp, #0xf]
00000000004c35e8	add	x1, sp, #0xf
00000000004c35ec	mov	x0, x19
00000000004c35f0	mov	w2, #0x1
00000000004c35f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c35f8	strb	wzr, [sp, #0xf]
00000000004c35fc	add	x1, sp, #0xf
00000000004c3600	mov	x0, x19
00000000004c3604	mov	w2, #0x1
00000000004c3608	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c360c	strb	wzr, [sp, #0xf]
00000000004c3610	add	x1, sp, #0xf
00000000004c3614	mov	x0, x19
00000000004c3618	mov	w2, #0x1
00000000004c361c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3620	ldrsb	w8, [x21, #0x17]
00000000004c3624	tbnz	w8, #0x1f, 0x4c3638
00000000004c3628	mov	x9, x21
00000000004c362c	and	x8, x8, #0xff
00000000004c3630	cbnz	w8, 0x4c3644
00000000004c3634	b	0x4c3654
00000000004c3638	ldr	x8, [x21, #0x8]
00000000004c363c	cbz	x8, 0x4c3654
00000000004c3640	ldr	x9, [x21]
00000000004c3644	add	x8, x8, x9
00000000004c3648	ldurb	w8, [x8, #-0x1]
00000000004c364c	cmp	w8, #0x44
00000000004c3650	b.hs	0x4c3710
00000000004c3654	ldr	x8, [x24]
00000000004c3658	ldr	w9, [x8]
00000000004c365c	cmp	w9, #0x4a
00000000004c3660	b.eq	0x4c366c
00000000004c3664	cmp	w9, #0x3d
00000000004c3668	b.ne	0x4c3714
00000000004c366c	ldrh	w22, [x8, #0xa]
00000000004c3670	lsr	w8, w22, #8
00000000004c3674	strb	w8, [sp, #0xf]
00000000004c3678	add	x1, sp, #0xf
00000000004c367c	mov	x0, x19
00000000004c3680	mov	w2, #0x1
00000000004c3684	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3688	strb	w22, [sp, #0xf]
00000000004c368c	add	x1, sp, #0xf
00000000004c3690	mov	x0, x19
00000000004c3694	mov	w2, #0x1
00000000004c3698	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c369c	ldr	x8, [x24]
00000000004c36a0	ldrh	w22, [x8, #0x8]
00000000004c36a4	lsr	w8, w22, #8
00000000004c36a8	strb	w8, [sp, #0xf]
00000000004c36ac	add	x1, sp, #0xf
00000000004c36b0	mov	x0, x19
00000000004c36b4	mov	w2, #0x1
00000000004c36b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c36bc	strb	w22, [sp, #0xf]
00000000004c36c0	add	x1, sp, #0xf
00000000004c36c4	mov	x0, x19
00000000004c36c8	mov	w2, #0x1
00000000004c36cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c36d0	ldr	x8, [x24]
00000000004c36d4	ldrh	w22, [x8, #0x6]
00000000004c36d8	lsr	w8, w22, #8
00000000004c36dc	strb	w8, [sp, #0xf]
00000000004c36e0	add	x1, sp, #0xf
00000000004c36e4	mov	x0, x19
00000000004c36e8	mov	w2, #0x1
00000000004c36ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c36f0	strb	w22, [sp, #0xf]
00000000004c36f4	add	x1, sp, #0xf
00000000004c36f8	mov	x0, x19
00000000004c36fc	mov	w2, #0x1
00000000004c3700	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3704	ldr	x8, [x24]
00000000004c3708	ldrh	w22, [x8, #0x4]
00000000004c370c	b	0x4c37b4
00000000004c3710	ldr	x8, [x24]
00000000004c3714	ldrh	w22, [x8, #0x6]
00000000004c3718	lsr	w8, w22, #8
00000000004c371c	strb	w8, [sp, #0xf]
00000000004c3720	add	x1, sp, #0xf
00000000004c3724	mov	x0, x19
00000000004c3728	mov	w2, #0x1
00000000004c372c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3730	strb	w22, [sp, #0xf]
00000000004c3734	add	x1, sp, #0xf
00000000004c3738	mov	x0, x19
00000000004c373c	mov	w2, #0x1
00000000004c3740	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3744	ldr	x8, [x24]
00000000004c3748	ldrh	w22, [x8, #0x4]
00000000004c374c	lsr	w8, w22, #8
00000000004c3750	strb	w8, [sp, #0xf]
00000000004c3754	add	x1, sp, #0xf
00000000004c3758	mov	x0, x19
00000000004c375c	mov	w2, #0x1
00000000004c3760	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c3764	strb	w22, [sp, #0xf]
00000000004c3768	add	x1, sp, #0xf
00000000004c376c	mov	x0, x19
00000000004c3770	mov	w2, #0x1
; ... (truncated 1387 instructions)
```

### `ChmDoc::ReadCaptionsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc20ReadCaptionsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1161 行

```asm
000000000012c75c	sub	sp, sp, #0xe0
000000000012c760	stp	d9, d8, [sp, #0x70]
000000000012c764	stp	x28, x27, [sp, #0x80]
000000000012c768	stp	x26, x25, [sp, #0x90]
000000000012c76c	stp	x24, x23, [sp, #0xa0]
000000000012c770	stp	x22, x21, [sp, #0xb0]
000000000012c774	stp	x20, x19, [sp, #0xc0]
000000000012c778	stp	x29, x30, [sp, #0xd0]
000000000012c77c	add	x29, sp, #0xd0
000000000012c780	str	x2, [sp, #0x40]
000000000012c784	mov	x20, x1
000000000012c788	mov	x21, x0
000000000012c78c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c790	str	x0, [sp, #0x38]
000000000012c794	lsl	w8, w0, #16
000000000012c798	cbz	w8, 0x12d8a8
000000000012c79c	add	x9, x21, #0x58
000000000012c7a0	str	x9, [sp, #0x48]
000000000012c7a4	add	x9, x21, #0x50
000000000012c7a8	str	x9, [sp, #0x30]
000000000012c7ac	ldr	x9, [sp, #0x40]
000000000012c7b0	add	x10, x9, #0x90
000000000012c7b4	str	x10, [sp, #0x20]
000000000012c7b8	add	x9, x9, #0xa0
000000000012c7bc	str	x9, [sp, #0x10]
000000000012c7c0	fmov	d8, #3.00000000
000000000012c7c4	asr	w19, w8, #16
000000000012c7c8	tbnz	w8, #0x1f, 0x12c7d4
000000000012c7cc	mov	w22, #0x0
000000000012c7d0	b	0x12c7ec
000000000012c7d4	mvn	w8, w19
000000000012c7d8	ldr	x10, [sp, #0x40]
000000000012c7dc	ldp	x10, x9, [x10]
000000000012c7e0	sub	x9, x9, x10
000000000012c7e4	cmp	x8, x9, asr #3
000000000012c7e8	cset	w22, lo
000000000012c7ec	mov	w0, #0x78
000000000012c7f0	bl	0x889298 ; symbol stub for: __Znwm
000000000012c7f4	strh	wzr, [x0]
000000000012c7f8	mov	x9, x0
000000000012c7fc	str	xzr, [x9, #0x8]!
000000000012c800	str	xzr, [x0, #0x10]
000000000012c804	stur	wzr, [x0, #0x17]
000000000012c808	stur	xzr, [x0, #0x1c]
000000000012c80c	movi.2d	v0, #0000000000000000
000000000012c810	stur	q0, [x0, #0x28]
000000000012c814	stur	q0, [x0, #0x38]
000000000012c818	stur	q0, [x0, #0x48]
000000000012c81c	stur	q0, [x0, #0x58]
000000000012c820	stur	q0, [x0, #0x62]
000000000012c824	str	x0, [sp, #0x58]
000000000012c828	str	w22, [sp, #0x2c]
000000000012c82c	cbz	w22, 0x12c8b8
000000000012c830	mvn	w8, w19
000000000012c834	ldr	x10, [sp, #0x40]
000000000012c838	ldr	x10, [x10]
000000000012c83c	ldr	x8, [x10, w8, sxtw #3]
000000000012c840	str	x8, [x9]
000000000012c844	ldr	x22, [x8, #0x20]
000000000012c848	cbz	x22, 0x12c890
000000000012c84c	ldrsb	w8, [x22, #0x6f]
000000000012c850	tbz	w8, #0x1f, 0x12c85c
000000000012c854	ldr	x0, [x22, #0x58]
000000000012c858	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012c85c	ldr	x0, [x22, #0x40]
000000000012c860	cbz	x0, 0x12c86c
000000000012c864	str	x0, [x22, #0x48]
000000000012c868	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012c86c	ldr	x0, [x22, #0x28]
000000000012c870	cbz	x0, 0x12c87c
000000000012c874	str	x0, [x22, #0x30]
000000000012c878	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012c87c	mov	x0, x22
000000000012c880	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012c884	ldr	x0, [sp, #0x58]
000000000012c888	ldr	x8, [x0, #0x8]
000000000012c88c	str	xzr, [x8, #0x20]
000000000012c890	add	x1, x8, #0x8
000000000012c894	add	x0, x0, #0x58
000000000012c898	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000012c89c	ldr	x8, [sp, #0x58]
000000000012c8a0	ldrsb	w9, [x8, #0x6f]
000000000012c8a4	tbnz	w9, #0x1f, 0x12c8b0
000000000012c8a8	and	x8, x9, #0xff
000000000012c8ac	b	0x12c8b4
000000000012c8b0	ldr	x8, [x8, #0x60]
000000000012c8b4	str	x8, [sp, #0x38]
000000000012c8b8	ldrsb	w9, [x21, #0x17]
000000000012c8bc	and	w8, w9, #0xff
000000000012c8c0	tbnz	w9, #0x1f, 0x12c8d4
000000000012c8c4	cbz	w8, 0x12ca78
000000000012c8c8	and	x9, x9, #0xff
000000000012c8cc	mov	x10, x21
000000000012c8d0	b	0x12c8e0
000000000012c8d4	ldr	x9, [x21, #0x8]
000000000012c8d8	cbz	x9, 0x12ca78
000000000012c8dc	ldr	x10, [x21]
000000000012c8e0	add	x9, x9, x10
000000000012c8e4	ldurb	w9, [x9, #-0x1]
000000000012c8e8	cmp	w9, #0x4b
000000000012c8ec	b.lo	0x12c954
000000000012c8f0	mov	x0, x21
000000000012c8f4	mov	x1, x20
000000000012c8f8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c8fc	ldr	x9, [sp, #0x58]
000000000012c900	strh	w0, [x9]
000000000012c904	ldrsb	w10, [x21, #0x17]
000000000012c908	and	w8, w10, #0xff
000000000012c90c	tbnz	w10, #0x1f, 0x12c920
000000000012c910	cbz	w8, 0x12ca78
000000000012c914	and	x10, x10, #0xff
000000000012c918	mov	x11, x21
000000000012c91c	b	0x12c92c
000000000012c920	ldr	x10, [x21, #0x8]
000000000012c924	cbz	x10, 0x12ca78
000000000012c928	ldr	x11, [x21]
000000000012c92c	add	x10, x10, x11
000000000012c930	ldurb	w10, [x10, #-0x1]
000000000012c934	cmp	w10, #0x61
000000000012c938	b.lo	0x12c954
000000000012c93c	ldr	x10, [sp, #0x40]
000000000012c940	ldrsh	w10, [x10, #0xc0]
000000000012c944	cmp	w10, w0, sxth
000000000012c948	b.ge	0x12c954
000000000012c94c	strh	wzr, [x9]
000000000012c950	ldrb	w8, [x21, #0x17]
000000000012c954	tbnz	w8, #0x7, 0x12c968
000000000012c958	cbz	w8, 0x12ca78
000000000012c95c	mov	w9, w8
000000000012c960	mov	x10, x21
000000000012c964	b	0x12c974
000000000012c968	ldr	x9, [x21, #0x8]
000000000012c96c	cbz	x9, 0x12ca78
000000000012c970	ldr	x10, [x21]
000000000012c974	add	x9, x9, x10
000000000012c978	ldurb	w9, [x9, #-0x1]
000000000012c97c	cmp	w9, #0x4d
000000000012c980	b.lo	0x12c99c
000000000012c984	mov	x0, x21
000000000012c988	mov	x1, x20
000000000012c98c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c990	ldr	x8, [sp, #0x58]
000000000012c994	strh	w0, [x8, #0x10]
000000000012c998	ldrb	w8, [x21, #0x17]
000000000012c99c	tbnz	w8, #0x7, 0x12c9b0
000000000012c9a0	cbz	w8, 0x12ca78
000000000012c9a4	mov	w9, w8
000000000012c9a8	mov	x10, x21
000000000012c9ac	b	0x12c9bc
000000000012c9b0	ldr	x9, [x21, #0x8]
000000000012c9b4	cbz	x9, 0x12ca78
000000000012c9b8	ldr	x10, [x21]
000000000012c9bc	add	x9, x9, x10
000000000012c9c0	ldurb	w9, [x9, #-0x1]
000000000012c9c4	cmp	w9, #0x52
000000000012c9c8	b.lo	0x12ca48
000000000012c9cc	mov	x0, x21
000000000012c9d0	mov	x1, x20
000000000012c9d4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c9d8	ldr	x8, [sp, #0x58]
000000000012c9dc	strh	w0, [x8, #0x12]
000000000012c9e0	mov	x0, x21
000000000012c9e4	mov	x1, x20
000000000012c9e8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c9ec	ldr	x9, [sp, #0x58]
000000000012c9f0	strh	w0, [x9, #0x14]
000000000012c9f4	ldrsb	w10, [x21, #0x17]
000000000012c9f8	and	w8, w10, #0xff
000000000012c9fc	tbnz	w10, #0x1f, 0x12ca10
000000000012ca00	cbz	w8, 0x12d0b8
000000000012ca04	and	x10, x10, #0xff
000000000012ca08	mov	x11, x21
000000000012ca0c	b	0x12ca1c
000000000012ca10	ldr	x10, [x21, #0x8]
000000000012ca14	cbz	x10, 0x12d0b8
000000000012ca18	ldr	x11, [x21]
000000000012ca1c	add	x10, x10, x11
000000000012ca20	ldurb	w10, [x10, #-0x1]
000000000012ca24	cmp	w10, #0x60
000000000012ca28	b.hi	0x12ca48
000000000012ca2c	sxth	w10, w0
000000000012ca30	cmp	w10, #0x1
000000000012ca34	b.le	0x12ca48
000000000012ca38	add	w8, w0, w0, lsl #2
000000000012ca3c	lsl	w8, w8, #2
000000000012ca40	strh	w8, [x9, #0x14]
000000000012ca44	ldrb	w8, [x21, #0x17]
000000000012ca48	tbnz	w8, #0x7, 0x12ca5c
000000000012ca4c	cbz	w8, 0x12ca78
000000000012ca50	mov	w8, w8
000000000012ca54	mov	x9, x21
000000000012ca58	b	0x12ca68
000000000012ca5c	ldr	x8, [x21, #0x8]
000000000012ca60	cbz	x8, 0x12ca78
000000000012ca64	ldr	x9, [x21]
000000000012ca68	add	x8, x8, x9
000000000012ca6c	ldurb	w8, [x8, #-0x1]
000000000012ca70	cmp	w8, #0x44
000000000012ca74	b.hi	0x12d068
000000000012ca78	mov	x0, x21
000000000012ca7c	mov	x1, x20
000000000012ca80	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ca84	ldr	x8, [sp, #0x58]
000000000012ca88	strh	w0, [x8, #0x1c]
000000000012ca8c	mov	x0, x21
000000000012ca90	mov	x1, x20
000000000012ca94	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ca98	ldr	x8, [sp, #0x58]
000000000012ca9c	strh	w0, [x8, #0x1e]
000000000012caa0	mov	x0, x21
000000000012caa4	mov	x1, x20
000000000012caa8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012caac	ldr	x8, [sp, #0x58]
000000000012cab0	strh	w0, [x8, #0x20]
000000000012cab4	mov	x0, x21
000000000012cab8	mov	x1, x20
000000000012cabc	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012cac0	mov	w25, #0xe
000000000012cac4	ldr	x8, [sp, #0x58]
000000000012cac8	strh	w0, [x8, #0x22]
000000000012cacc	mov	x0, x21
000000000012cad0	mov	x1, x20
000000000012cad4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012cad8	ldr	x9, [sp, #0x48]
000000000012cadc	ldr	x10, [x9]
000000000012cae0	cbz	x10, 0x12cb20
000000000012cae4	sxth	w8, w0
000000000012cae8	ldr	w11, [x10, #0x20]
000000000012caec	add	x12, x10, #0x8
000000000012caf0	cmp	w11, w8
000000000012caf4	csel	x11, x12, x10, lt
000000000012caf8	csel	x9, x9, x10, lt
000000000012cafc	ldr	x10, [x11]
000000000012cb00	cbnz	x10, 0x12cae8
000000000012cb04	ldr	x10, [sp, #0x48]
000000000012cb08	cmp	x9, x10
000000000012cb0c	b.eq	0x12cb20
000000000012cb10	ldr	w9, [x9, #0x20]
000000000012cb14	cmp	w8, w9
000000000012cb18	csinv	w28, w0, wzr, ge
000000000012cb1c	b	0x12cb24
000000000012cb20	mov	w28, #0xffff
000000000012cb24	mov	x1, x20
000000000012cb28	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012cb2c	mov	x24, x0
000000000012cb30	mov	x1, x20
000000000012cb34	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012cb38	ldr	x8, [sp, #0x58]
000000000012cb3c	strb	w0, [x8, #0x1a]
000000000012cb40	mov	x1, x20
; ... (truncated 911 instructions)
```

### `ChmDoc::ReadCaptionsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc21ReadCaptionsFromScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：774 行

```asm
000000000012dc48	sub	sp, sp, #0xb0
000000000012dc4c	stp	x28, x27, [sp, #0x50]
000000000012dc50	stp	x26, x25, [sp, #0x60]
000000000012dc54	stp	x24, x23, [sp, #0x70]
000000000012dc58	stp	x22, x21, [sp, #0x80]
000000000012dc5c	stp	x20, x19, [sp, #0x90]
000000000012dc60	stp	x29, x30, [sp, #0xa0]
000000000012dc64	add	x29, sp, #0xa0
000000000012dc68	mov	x23, x2
000000000012dc6c	mov	x20, x1
000000000012dc70	mov	x21, x0
000000000012dc74	add	x8, x0, #0x58
000000000012dc78	str	x8, [sp, #0x40]
000000000012dc7c	add	x9, x2, #0x90
000000000012dc80	add	x8, x2, #0xa0
000000000012dc84	stp	x8, x9, [sp, #0x8]
000000000012dc88	str	x2, [sp, #0x20]
000000000012dc8c	mov	x0, x21
000000000012dc90	mov	x1, x20
000000000012dc94	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012dc98	mov	x24, x0
000000000012dc9c	ldrsb	w9, [x21, #0x17]
000000000012dca0	and	x8, x9, #0xff
000000000012dca4	tbnz	w9, #0x1f, 0x12dcb8
000000000012dca8	mov	x9, x8
000000000012dcac	mov	x10, x21
000000000012dcb0	cbnz	w8, 0x12dcc4
000000000012dcb4	b	0x12dd18
000000000012dcb8	ldr	x9, [x21, #0x8]
000000000012dcbc	cbz	x9, 0x12dd18
000000000012dcc0	ldr	x10, [x21]
000000000012dcc4	add	x9, x9, x10
000000000012dcc8	ldurb	w10, [x9, #-0x1]
000000000012dccc	lsl	w9, w24, #16
000000000012dcd0	cmp	w10, #0x43
000000000012dcd4	b.hi	0x12dce0
000000000012dcd8	cmp	w9, #0x10, lsl #12
000000000012dcdc	b.lt	0x12e7b8
000000000012dce0	mov	x10, x21
000000000012dce4	tbz	w8, #0x7, 0x12dcf4
000000000012dce8	ldr	x8, [x21, #0x8]
000000000012dcec	cbz	x8, 0x12dd08
000000000012dcf0	ldr	x10, [x21]
000000000012dcf4	add	x8, x8, x10
000000000012dcf8	ldurb	w8, [x8, #-0x1]
000000000012dcfc	cmp	w8, #0x44
000000000012dd00	ccmp	w9, #0x0, #0x0, hs
000000000012dd04	b.eq	0x12e7b8
000000000012dd08	sxth	w19, w24
000000000012dd0c	tbnz	w9, #0x1f, 0x12dd30
000000000012dd10	mov	w22, #0x0
000000000012dd14	b	0x12dd44
000000000012dd18	lsl	w8, w24, #16
000000000012dd1c	cmp	w8, #0x10, lsl #12
000000000012dd20	b.lt	0x12e7b8
000000000012dd24	mov	w22, #0x0
000000000012dd28	sxth	w19, w24
000000000012dd2c	b	0x12dd44
000000000012dd30	mvn	w8, w19
000000000012dd34	ldp	x10, x9, [x23]
000000000012dd38	sub	x9, x9, x10
000000000012dd3c	cmp	x8, x9, asr #3
000000000012dd40	cset	w22, lo
000000000012dd44	mov	w0, #0x78
000000000012dd48	bl	0x889298 ; symbol stub for: __Znwm
000000000012dd4c	strh	wzr, [x0]
000000000012dd50	mov	x9, x0
000000000012dd54	str	xzr, [x9, #0x8]!
000000000012dd58	str	xzr, [x0, #0x10]
000000000012dd5c	stur	wzr, [x0, #0x17]
000000000012dd60	stur	xzr, [x0, #0x1c]
000000000012dd64	movi.2d	v0, #0000000000000000
000000000012dd68	stur	q0, [x0, #0x28]
000000000012dd6c	stur	q0, [x0, #0x38]
000000000012dd70	stur	q0, [x0, #0x48]
000000000012dd74	stur	q0, [x0, #0x58]
000000000012dd78	stur	q0, [x0, #0x62]
000000000012dd7c	str	x0, [sp, #0x48]
000000000012dd80	str	w22, [sp, #0x34]
000000000012dd84	cbz	w22, 0x12de08
000000000012dd88	mvn	w8, w19
000000000012dd8c	ldr	x10, [x23]
000000000012dd90	ldr	x8, [x10, w8, sxtw #3]
000000000012dd94	str	x8, [x9]
000000000012dd98	ldr	x24, [x8, #0x20]
000000000012dd9c	cbz	x24, 0x12dde4
000000000012dda0	ldrsb	w8, [x24, #0x6f]
000000000012dda4	tbz	w8, #0x1f, 0x12ddb0
000000000012dda8	ldr	x0, [x24, #0x58]
000000000012ddac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012ddb0	ldr	x0, [x24, #0x40]
000000000012ddb4	cbz	x0, 0x12ddc0
000000000012ddb8	str	x0, [x24, #0x48]
000000000012ddbc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012ddc0	ldr	x0, [x24, #0x28]
000000000012ddc4	cbz	x0, 0x12ddd0
000000000012ddc8	str	x0, [x24, #0x30]
000000000012ddcc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012ddd0	mov	x0, x24
000000000012ddd4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012ddd8	ldr	x0, [sp, #0x48]
000000000012dddc	ldr	x8, [x0, #0x8]
000000000012dde0	str	xzr, [x8, #0x20]
000000000012dde4	add	x1, x8, #0x8
000000000012dde8	add	x0, x0, #0x58
000000000012ddec	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000012ddf0	ldr	x8, [sp, #0x48]
000000000012ddf4	ldrsb	w9, [x8, #0x6f]
000000000012ddf8	tbnz	w9, #0x1f, 0x12de04
000000000012ddfc	and	x24, x9, #0xff
000000000012de00	b	0x12de08
000000000012de04	ldr	x24, [x8, #0x60]
000000000012de08	mov	x0, x21
000000000012de0c	mov	x1, x20
000000000012de10	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012de14	lsl	w8, w0, #16
000000000012de18	str	x24, [sp, #0x18]
000000000012de1c	sxth	w9, w24
000000000012de20	str	w9, [sp, #0x38]
000000000012de24	cmp	w8, #0x1
000000000012de28	b.lt	0x12e264
000000000012de2c	mov	w24, #0x0
000000000012de30	and	w8, w0, #0xffff
000000000012de34	cmp	w8, #0x1
000000000012de38	csinc	w8, w8, wzr, gt
000000000012de3c	str	w8, [sp, #0x3c]
000000000012de40	ldrsb	w8, [x21, #0x17]
000000000012de44	tbnz	w8, #0x1f, 0x12de58
000000000012de48	mov	x9, x21
000000000012de4c	and	x8, x8, #0xff
000000000012de50	cbnz	w8, 0x12de64
000000000012de54	b	0x12de74
000000000012de58	ldr	x8, [x21, #0x8]
000000000012de5c	cbz	x8, 0x12de74
000000000012de60	ldr	x9, [x21]
000000000012de64	add	x8, x8, x9
000000000012de68	ldurb	w8, [x8, #-0x1]
000000000012de6c	cmp	w8, #0x41
000000000012de70	b.hi	0x12df9c
000000000012de74	mov	x0, x21
000000000012de78	mov	x1, x20
000000000012de7c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012de80	mov	x0, x21
000000000012de84	mov	x1, x20
000000000012de88	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012de8c	mov	x25, x0
000000000012de90	mov	x0, x21
000000000012de94	mov	x1, x20
000000000012de98	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012de9c	mov	x0, x21
000000000012dea0	mov	x1, x20
000000000012dea4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012dea8	mov	x0, x21
000000000012deac	mov	x1, x20
000000000012deb0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012deb4	ldr	x9, [sp, #0x40]
000000000012deb8	ldr	x10, [x9]
000000000012debc	cbz	x10, 0x12defc
000000000012dec0	sxth	w8, w0
000000000012dec4	ldr	w11, [x10, #0x20]
000000000012dec8	add	x12, x10, #0x8
000000000012decc	cmp	w11, w8
000000000012ded0	csel	x11, x12, x10, lt
000000000012ded4	csel	x9, x9, x10, lt
000000000012ded8	ldr	x10, [x11]
000000000012dedc	cbnz	x10, 0x12dec4
000000000012dee0	ldr	x10, [sp, #0x40]
000000000012dee4	cmp	x9, x10
000000000012dee8	b.eq	0x12defc
000000000012deec	ldr	w9, [x9, #0x20]
000000000012def0	cmp	w8, w9
000000000012def4	csinv	w28, w0, wzr, ge
000000000012def8	b	0x12df00
000000000012defc	mov	w28, #0xffff
000000000012df00	mov	x1, x20
000000000012df04	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012df08	mov	x26, x0
000000000012df0c	mov	x1, x20
000000000012df10	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012df14	mov	x0, x21
000000000012df18	mov	x1, x20
000000000012df1c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012df20	mov	x27, x0
000000000012df24	mov	x0, x21
000000000012df28	mov	x1, x20
000000000012df2c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012df30	mov	x0, x21
000000000012df34	mov	x1, x20
000000000012df38	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012df3c	mov	x0, x21
000000000012df40	mov	x1, x20
000000000012df44	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012df48	and	w8, w25, #0xffff
000000000012df4c	cmp	w8, #0x1
000000000012df50	b.eq	0x12e254
000000000012df54	ldr	w9, [sp, #0x38]
000000000012df58	cmp	w8, w9
000000000012df5c	b.ge	0x12e254
000000000012df60	add	w8, w27, w27, lsl #2
000000000012df64	lsl	w19, w8, #2
000000000012df68	ldr	x22, [sp, #0x48]
000000000012df6c	ldr	x8, [x22, #0x48]
000000000012df70	mov	x0, x22
000000000012df74	ldr	x9, [x0, #0x50]!
000000000012df78	cmp	x8, x9
000000000012df7c	b.eq	0x12e09c
000000000012df80	strh	w25, [x8]
000000000012df84	strh	w28, [x8, #0x2]
000000000012df88	strh	w26, [x8, #0x4]
000000000012df8c	strh	w19, [x8, #0x6]
000000000012df90	mov	w9, #-0xfffd
000000000012df94	str	w9, [x8, #0x8]
000000000012df98	b	0x12e08c
000000000012df9c	mov	x0, x21
000000000012dfa0	mov	x1, x20
000000000012dfa4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012dfa8	mov	x25, x0
000000000012dfac	mov	x0, x21
000000000012dfb0	mov	x1, x20
000000000012dfb4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012dfb8	ldr	x9, [sp, #0x40]
000000000012dfbc	ldr	x10, [x9]
000000000012dfc0	cbz	x10, 0x12e000
000000000012dfc4	sxth	w8, w0
000000000012dfc8	ldr	w11, [x10, #0x20]
000000000012dfcc	add	x12, x10, #0x8
000000000012dfd0	cmp	w11, w8
000000000012dfd4	csel	x11, x12, x10, lt
000000000012dfd8	csel	x9, x9, x10, lt
000000000012dfdc	ldr	x10, [x11]
000000000012dfe0	cbnz	x10, 0x12dfc8
000000000012dfe4	ldr	x10, [sp, #0x40]
000000000012dfe8	cmp	x9, x10
000000000012dfec	b.eq	0x12e000
000000000012dff0	ldr	w9, [x9, #0x20]
000000000012dff4	cmp	w8, w9
000000000012dff8	csinv	w23, w0, wzr, ge
000000000012dffc	b	0x12e004
000000000012e000	mov	w23, #0xffff
000000000012e004	mov	x1, x20
000000000012e008	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012e00c	mov	x26, x0
000000000012e010	mov	x1, x20
000000000012e014	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012e018	mov	x0, x21
000000000012e01c	mov	x1, x20
000000000012e020	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012e024	mov	x28, x0
000000000012e028	mov	x0, x21
000000000012e02c	mov	x1, x20
; ... (truncated 524 instructions)
```

### `ChmDoc::PutFile() const`

- **符号原名**：`__ZNK6ChmDoc7PutFileEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：742 行

```asm
00000000004c27f4	sub	sp, sp, #0x150
00000000004c27f8	stp	x24, x23, [sp, #0x110]
00000000004c27fc	stp	x22, x21, [sp, #0x120]
00000000004c2800	stp	x20, x19, [sp, #0x130]
00000000004c2804	stp	x29, x30, [sp, #0x140]
00000000004c2808	add	x29, sp, #0x140
00000000004c280c	mov	x20, x0
00000000004c2810	mov	x19, x8
00000000004c2814	mov	x0, sp
00000000004c2818	mov	w1, #0x34
00000000004c281c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ej
00000000004c2820	ldrb	w8, [x20, #0x17]
00000000004c2824	sxtb	w9, w8
00000000004c2828	ldp	x10, x11, [x20]
00000000004c282c	cmp	w9, #0x0
00000000004c2830	csel	x1, x10, x20, lt
00000000004c2834	csel	x2, x11, x8, lt
00000000004c2838	mov	x0, sp
00000000004c283c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004c2840	ldrsb	w8, [x20, #0x17]
00000000004c2844	tbnz	w8, #0x1f, 0x4c2858
00000000004c2848	mov	x9, x20
00000000004c284c	and	x8, x8, #0xff
00000000004c2850	cbnz	w8, 0x4c2864
00000000004c2854	b	0x4c2970
00000000004c2858	ldr	x8, [x20, #0x8]
00000000004c285c	cbz	x8, 0x4c2970
00000000004c2860	ldr	x9, [x20]
00000000004c2864	add	x8, x8, x9
00000000004c2868	ldurb	w8, [x8, #-0x1]
00000000004c286c	cmp	w8, #0x52
00000000004c2870	b.lo	0x4c2970
00000000004c2874	ldr	w21, [x20, #0x20]
00000000004c2878	lsr	w8, w21, #8
00000000004c287c	sturb	w8, [x29, #-0x31]
00000000004c2880	mov	x0, sp
00000000004c2884	sub	x1, x29, #0x31
00000000004c2888	mov	w2, #0x1
00000000004c288c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2890	sturb	w21, [x29, #-0x31]
00000000004c2894	mov	x0, sp
00000000004c2898	sub	x1, x29, #0x31
00000000004c289c	mov	w2, #0x1
00000000004c28a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c28a4	ldr	w8, [x20, #0x20]
00000000004c28a8	cmp	w8, #0x1
00000000004c28ac	b.lt	0x4c2970
00000000004c28b0	ldr	w21, [x20, #0x24]
00000000004c28b4	lsr	w8, w21, #8
00000000004c28b8	sturb	w8, [x29, #-0x31]
00000000004c28bc	mov	x0, sp
00000000004c28c0	sub	x1, x29, #0x31
00000000004c28c4	mov	w2, #0x1
00000000004c28c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c28cc	sturb	w21, [x29, #-0x31]
00000000004c28d0	mov	x0, sp
00000000004c28d4	sub	x1, x29, #0x31
00000000004c28d8	mov	w2, #0x1
00000000004c28dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c28e0	ldr	w21, [x20, #0x28]
00000000004c28e4	lsr	w8, w21, #8
00000000004c28e8	sturb	w8, [x29, #-0x31]
00000000004c28ec	mov	x0, sp
00000000004c28f0	sub	x1, x29, #0x31
00000000004c28f4	mov	w2, #0x1
00000000004c28f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c28fc	sturb	w21, [x29, #-0x31]
00000000004c2900	mov	x0, sp
00000000004c2904	sub	x1, x29, #0x31
00000000004c2908	mov	w2, #0x1
00000000004c290c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2910	ldr	w21, [x20, #0x2c]
00000000004c2914	lsr	w8, w21, #8
00000000004c2918	sturb	w8, [x29, #-0x31]
00000000004c291c	mov	x0, sp
00000000004c2920	sub	x1, x29, #0x31
00000000004c2924	mov	w2, #0x1
00000000004c2928	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c292c	sturb	w21, [x29, #-0x31]
00000000004c2930	mov	x0, sp
00000000004c2934	sub	x1, x29, #0x31
00000000004c2938	mov	w2, #0x1
00000000004c293c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2940	ldr	w21, [x20, #0x30]
00000000004c2944	lsr	w8, w21, #8
00000000004c2948	sturb	w8, [x29, #-0x31]
00000000004c294c	mov	x0, sp
00000000004c2950	sub	x1, x29, #0x31
00000000004c2954	mov	w2, #0x1
00000000004c2958	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c295c	sturb	w21, [x29, #-0x31]
00000000004c2960	mov	x0, sp
00000000004c2964	sub	x1, x29, #0x31
00000000004c2968	mov	w2, #0x1
00000000004c296c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2970	ldr	x21, [x20, #0x38]
00000000004c2974	ldr	x8, [x20, #0x40]
00000000004c2978	cmp	x21, x8
00000000004c297c	b.eq	0x4c2998
00000000004c2980	ldr	x2, [x21]
00000000004c2984	mov	x1, sp
00000000004c2988	mov	x0, x20
00000000004c298c	bl	__ZNK6ChmDoc15WritePageToFileERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPK7ChmPage
00000000004c2990	add	x21, x21, #0x8
00000000004c2994	b	0x4c2974
00000000004c2998	ldr	x21, [x20, #0x60]
00000000004c299c	lsr	x8, x21, #8
00000000004c29a0	sturb	w8, [x29, #-0x31]
00000000004c29a4	mov	x0, sp
00000000004c29a8	sub	x1, x29, #0x31
00000000004c29ac	mov	w2, #0x1
00000000004c29b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c29b4	sturb	w21, [x29, #-0x31]
00000000004c29b8	mov	x0, sp
00000000004c29bc	sub	x1, x29, #0x31
00000000004c29c0	mov	w2, #0x1
00000000004c29c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c29c8	ldr	x22, [x20, #0x50]
00000000004c29cc	add	x21, x20, #0x58
00000000004c29d0	cmp	x22, x21
00000000004c29d4	b.eq	0x4c2a8c
00000000004c29d8	ldr	w23, [x22, #0x20]
00000000004c29dc	lsr	w8, w23, #8
00000000004c29e0	sturb	w8, [x29, #-0x31]
00000000004c29e4	mov	x0, sp
00000000004c29e8	sub	x1, x29, #0x31
00000000004c29ec	mov	w2, #0x1
00000000004c29f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c29f4	sturb	w23, [x29, #-0x31]
00000000004c29f8	mov	x0, sp
00000000004c29fc	sub	x1, x29, #0x31
00000000004c2a00	mov	w2, #0x1
00000000004c2a04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2a08	ldrsb	w8, [x22, #0x3f]
00000000004c2a0c	tbnz	w8, #0x1f, 0x4c2a18
00000000004c2a10	and	x8, x8, #0xff
00000000004c2a14	b	0x4c2a1c
00000000004c2a18	ldr	x8, [x22, #0x30]
00000000004c2a1c	sturb	w8, [x29, #-0x31]
00000000004c2a20	mov	x0, sp
00000000004c2a24	sub	x1, x29, #0x31
00000000004c2a28	mov	w2, #0x1
00000000004c2a2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2a30	add	x8, x22, #0x28
00000000004c2a34	ldrb	w9, [x22, #0x3f]
00000000004c2a38	sxtb	w10, w9
00000000004c2a3c	ldp	x11, x12, [x22, #0x28]
00000000004c2a40	cmp	w10, #0x0
00000000004c2a44	csel	x1, x11, x8, lt
00000000004c2a48	csel	x2, x12, x9, lt
00000000004c2a4c	mov	x0, sp
00000000004c2a50	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004c2a54	ldr	x9, [x22, #0x8]
00000000004c2a58	cbz	x9, 0x4c2a6c
00000000004c2a5c	mov	x8, x9
00000000004c2a60	ldr	x9, [x9]
00000000004c2a64	cbnz	x9, 0x4c2a5c
00000000004c2a68	b	0x4c2a80
00000000004c2a6c	ldr	x8, [x22, #0x10]
00000000004c2a70	ldr	x9, [x8]
00000000004c2a74	cmp	x9, x22
00000000004c2a78	mov	x22, x8
00000000004c2a7c	b.ne	0x4c2a6c
00000000004c2a80	mov	x22, x8
00000000004c2a84	cmp	x8, x21
00000000004c2a88	b.ne	0x4c29d8
00000000004c2a8c	mov	w0, #0x80
00000000004c2a90	bl	0x889298 ; symbol stub for: __Znwm
00000000004c2a94	mov	x21, x0
00000000004c2a98	ldur	q0, [x20, #0xa8]
00000000004c2a9c	ldur	q1, [x20, #0xb8]
00000000004c2aa0	stp	q0, q1, [x0, #0x40]
00000000004c2aa4	ldur	q0, [x20, #0xc8]
00000000004c2aa8	str	q0, [x0, #0x60]
00000000004c2aac	ldr	x8, [x20, #0xd8]
00000000004c2ab0	str	x8, [x0, #0x70]
00000000004c2ab4	ldur	q0, [x20, #0x68]
00000000004c2ab8	ldur	q1, [x20, #0x78]
00000000004c2abc	stp	q0, q1, [x0]
00000000004c2ac0	ldur	q0, [x20, #0x88]
00000000004c2ac4	ldur	q1, [x20, #0x98]
00000000004c2ac8	stp	q0, q1, [x0, #0x20]
00000000004c2acc	strb	wzr, [x0, #0x78]
00000000004c2ad0	mov	x0, sp
00000000004c2ad4	mov	x1, x21
00000000004c2ad8	mov	w2, #0x78
00000000004c2adc	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004c2ae0	mov	x0, x21
00000000004c2ae4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c2ae8	ldrsb	w8, [x20, #0x17]
00000000004c2aec	tbnz	w8, #0x1f, 0x4c2b00
00000000004c2af0	mov	x9, x20
00000000004c2af4	and	x8, x8, #0xff
00000000004c2af8	cbnz	w8, 0x4c2b0c
00000000004c2afc	b	0x4c2bdc
00000000004c2b00	ldr	x8, [x20, #0x8]
00000000004c2b04	cbz	x8, 0x4c2bdc
00000000004c2b08	ldr	x9, [x20]
00000000004c2b0c	add	x8, x8, x9
00000000004c2b10	ldurb	w8, [x8, #-0x1]
00000000004c2b14	cmp	w8, #0x4f
00000000004c2b18	b.lo	0x4c2bdc
00000000004c2b1c	ldrh	w21, [x20, #0xe0]
00000000004c2b20	lsr	w8, w21, #8
00000000004c2b24	sturb	w8, [x29, #-0x31]
00000000004c2b28	mov	x0, sp
00000000004c2b2c	sub	x1, x29, #0x31
00000000004c2b30	mov	w2, #0x1
00000000004c2b34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2b38	sturb	w21, [x29, #-0x31]
00000000004c2b3c	mov	x0, sp
00000000004c2b40	sub	x1, x29, #0x31
00000000004c2b44	mov	w2, #0x1
00000000004c2b48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2b4c	ldrh	w21, [x20, #0xe2]
00000000004c2b50	lsr	w8, w21, #8
00000000004c2b54	sturb	w8, [x29, #-0x31]
00000000004c2b58	mov	x0, sp
00000000004c2b5c	sub	x1, x29, #0x31
00000000004c2b60	mov	w2, #0x1
00000000004c2b64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2b68	sturb	w21, [x29, #-0x31]
00000000004c2b6c	mov	x0, sp
00000000004c2b70	sub	x1, x29, #0x31
00000000004c2b74	mov	w2, #0x1
00000000004c2b78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2b7c	ldrh	w21, [x20, #0xe4]
00000000004c2b80	lsr	w8, w21, #8
00000000004c2b84	sturb	w8, [x29, #-0x31]
00000000004c2b88	mov	x0, sp
00000000004c2b8c	sub	x1, x29, #0x31
00000000004c2b90	mov	w2, #0x1
00000000004c2b94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2b98	sturb	w21, [x29, #-0x31]
00000000004c2b9c	mov	x0, sp
00000000004c2ba0	sub	x1, x29, #0x31
00000000004c2ba4	mov	w2, #0x1
00000000004c2ba8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2bac	ldrh	w21, [x20, #0xe6]
00000000004c2bb0	lsr	w8, w21, #8
00000000004c2bb4	sturb	w8, [x29, #-0x31]
00000000004c2bb8	mov	x0, sp
00000000004c2bbc	sub	x1, x29, #0x31
00000000004c2bc0	mov	w2, #0x1
00000000004c2bc4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c2bc8	sturb	w21, [x29, #-0x31]
00000000004c2bcc	mov	x0, sp
00000000004c2bd0	sub	x1, x29, #0x31
00000000004c2bd4	mov	w2, #0x1
00000000004c2bd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
; ... (truncated 492 instructions)
```

### `ChmDoc::PutScrap() const`

- **符号原名**：`__ZNK6ChmDoc8PutScrapEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：729 行

```asm
00000000004c4d20	sub	sp, sp, #0x160
00000000004c4d24	stp	x24, x23, [sp, #0x120]
00000000004c4d28	stp	x22, x21, [sp, #0x130]
00000000004c4d2c	stp	x20, x19, [sp, #0x140]
00000000004c4d30	stp	x29, x30, [sp, #0x150]
00000000004c4d34	add	x29, sp, #0x150
00000000004c4d38	mov	x20, x0
00000000004c4d3c	mov	x19, x8
00000000004c4d40	add	x0, sp, #0x18
00000000004c4d44	mov	w1, #0x34
00000000004c4d48	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ej
00000000004c4d4c	adrp	x1, 1109 ; 0x919000
00000000004c4d50	add	x1, x1, #0xabb ; literal pool for: "CHMD"
00000000004c4d54	mov	x21, sp
00000000004c4d58	mov	x0, sp
00000000004c4d5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c4d60	ldrb	w8, [sp, #0x17]
00000000004c4d64	sxtb	w9, w8
00000000004c4d68	ldp	x10, x11, [sp]
00000000004c4d6c	cmp	w9, #0x0
00000000004c4d70	csel	x1, x10, x21, lt
00000000004c4d74	csel	x2, x11, x8, lt
00000000004c4d78	add	x0, sp, #0x18
00000000004c4d7c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004c4d80	ldrsb	w8, [sp, #0x17]
00000000004c4d84	tbz	w8, #0x1f, 0x4c4d90
00000000004c4d88	ldr	x0, [sp]
00000000004c4d8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c4d90	strb	wzr, [sp]
00000000004c4d94	add	x0, sp, #0x18
00000000004c4d98	mov	x1, sp
00000000004c4d9c	mov	w2, #0x1
00000000004c4da0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4da4	strb	wzr, [sp]
00000000004c4da8	add	x0, sp, #0x18
00000000004c4dac	mov	x1, sp
00000000004c4db0	mov	w2, #0x1
00000000004c4db4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4db8	ldrb	w8, [x20, #0x17]
00000000004c4dbc	sxtb	w9, w8
00000000004c4dc0	ldp	x10, x11, [x20]
00000000004c4dc4	cmp	w9, #0x0
00000000004c4dc8	csel	x1, x10, x20, lt
00000000004c4dcc	csel	x2, x11, x8, lt
00000000004c4dd0	add	x0, sp, #0x18
00000000004c4dd4	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004c4dd8	ldrh	w21, [x20, #0x18]
00000000004c4ddc	lsr	w8, w21, #8
00000000004c4de0	strb	w8, [sp]
00000000004c4de4	add	x0, sp, #0x18
00000000004c4de8	mov	x1, sp
00000000004c4dec	mov	w2, #0x1
00000000004c4df0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4df4	strb	w21, [sp]
00000000004c4df8	add	x0, sp, #0x18
00000000004c4dfc	mov	x1, sp
00000000004c4e00	mov	w2, #0x1
00000000004c4e04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4e08	ldrh	w21, [x20, #0x1a]
00000000004c4e0c	lsr	w8, w21, #8
00000000004c4e10	strb	w8, [sp]
00000000004c4e14	add	x0, sp, #0x18
00000000004c4e18	mov	x1, sp
00000000004c4e1c	mov	w2, #0x1
00000000004c4e20	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4e24	strb	w21, [sp]
00000000004c4e28	add	x0, sp, #0x18
00000000004c4e2c	mov	x1, sp
00000000004c4e30	mov	w2, #0x1
00000000004c4e34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4e38	ldrh	w21, [x20, #0x1c]
00000000004c4e3c	lsr	w8, w21, #8
00000000004c4e40	strb	w8, [sp]
00000000004c4e44	add	x0, sp, #0x18
00000000004c4e48	mov	x1, sp
00000000004c4e4c	mov	w2, #0x1
00000000004c4e50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4e54	strb	w21, [sp]
00000000004c4e58	add	x0, sp, #0x18
00000000004c4e5c	mov	x1, sp
00000000004c4e60	mov	w2, #0x1
00000000004c4e64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4e68	ldrh	w21, [x20, #0x1e]
00000000004c4e6c	lsr	w8, w21, #8
00000000004c4e70	strb	w8, [sp]
00000000004c4e74	add	x0, sp, #0x18
00000000004c4e78	mov	x1, sp
00000000004c4e7c	mov	w2, #0x1
00000000004c4e80	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4e84	strb	w21, [sp]
00000000004c4e88	add	x0, sp, #0x18
00000000004c4e8c	mov	x1, sp
00000000004c4e90	mov	w2, #0x1
00000000004c4e94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4e98	ldr	w21, [x20, #0x108]
00000000004c4e9c	lsr	w8, w21, #8
00000000004c4ea0	strb	w8, [sp]
00000000004c4ea4	add	x0, sp, #0x18
00000000004c4ea8	mov	x1, sp
00000000004c4eac	mov	w2, #0x1
00000000004c4eb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4eb4	strb	w21, [sp]
00000000004c4eb8	add	x0, sp, #0x18
00000000004c4ebc	mov	x1, sp
00000000004c4ec0	mov	w2, #0x1
00000000004c4ec4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4ec8	ldrsb	w8, [x20, #0x17]
00000000004c4ecc	tbnz	w8, #0x1f, 0x4c4ee0
00000000004c4ed0	mov	x9, x20
00000000004c4ed4	and	x8, x8, #0xff
00000000004c4ed8	cbnz	w8, 0x4c4eec
00000000004c4edc	b	0x4c4efc
00000000004c4ee0	ldr	x8, [x20, #0x8]
00000000004c4ee4	cbz	x8, 0x4c4efc
00000000004c4ee8	ldr	x9, [x20]
00000000004c4eec	add	x8, x8, x9
00000000004c4ef0	ldurb	w8, [x8, #-0x1]
00000000004c4ef4	cmp	w8, #0x48
00000000004c4ef8	b.hi	0x4c4f48
00000000004c4efc	ldrsw	x8, [x20, #0x110]
00000000004c4f00	mov	w9, #0x6667
00000000004c4f04	movk	w9, #0x6666, lsl #16
00000000004c4f08	smull	x8, w8, w9
00000000004c4f0c	lsr	x9, x8, #63
00000000004c4f10	asr	x8, x8, #35
00000000004c4f14	add	w21, w8, w9
00000000004c4f18	lsr	w8, w21, #8
00000000004c4f1c	strb	w8, [sp]
00000000004c4f20	add	x0, sp, #0x18
00000000004c4f24	mov	x1, sp
00000000004c4f28	mov	w2, #0x1
00000000004c4f2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4f30	strb	w21, [sp]
00000000004c4f34	add	x0, sp, #0x18
00000000004c4f38	mov	x1, sp
00000000004c4f3c	mov	w2, #0x1
00000000004c4f40	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4f44	b	0x4c4f78
00000000004c4f48	ldr	w21, [x20, #0x110]
00000000004c4f4c	lsr	w8, w21, #8
00000000004c4f50	strb	w8, [sp]
00000000004c4f54	add	x0, sp, #0x18
00000000004c4f58	mov	x1, sp
00000000004c4f5c	mov	w2, #0x1
00000000004c4f60	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4f64	strb	w21, [sp]
00000000004c4f68	add	x0, sp, #0x18
00000000004c4f6c	mov	x1, sp
00000000004c4f70	mov	w2, #0x1
00000000004c4f74	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4f78	ldr	w21, [x20, #0x118]
00000000004c4f7c	lsr	w8, w21, #8
00000000004c4f80	strb	w8, [sp]
00000000004c4f84	add	x0, sp, #0x18
00000000004c4f88	mov	x1, sp
00000000004c4f8c	mov	w2, #0x1
00000000004c4f90	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4f94	strb	w21, [sp]
00000000004c4f98	add	x0, sp, #0x18
00000000004c4f9c	mov	x1, sp
00000000004c4fa0	mov	w2, #0x1
00000000004c4fa4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c4fa8	ldrsb	w8, [x20, #0x17]
00000000004c4fac	tbnz	w8, #0x1f, 0x4c4fc0
00000000004c4fb0	mov	x9, x20
00000000004c4fb4	and	x8, x8, #0xff
00000000004c4fb8	cbnz	w8, 0x4c4fcc
00000000004c4fbc	b	0x4c4fdc
00000000004c4fc0	ldr	x8, [x20, #0x8]
00000000004c4fc4	cbz	x8, 0x4c4fdc
00000000004c4fc8	ldr	x9, [x20]
00000000004c4fcc	add	x8, x8, x9
00000000004c4fd0	ldurb	w8, [x8, #-0x1]
00000000004c4fd4	cmp	w8, #0x48
00000000004c4fd8	b.hi	0x4c5028
00000000004c4fdc	ldrsw	x8, [x20, #0x120]
00000000004c4fe0	mov	w9, #0x6667
00000000004c4fe4	movk	w9, #0x6666, lsl #16
00000000004c4fe8	smull	x8, w8, w9
00000000004c4fec	lsr	x9, x8, #63
00000000004c4ff0	asr	x8, x8, #35
00000000004c4ff4	add	w21, w8, w9
00000000004c4ff8	lsr	w8, w21, #8
00000000004c4ffc	strb	w8, [sp]
00000000004c5000	add	x0, sp, #0x18
00000000004c5004	mov	x1, sp
00000000004c5008	mov	w2, #0x1
00000000004c500c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c5010	strb	w21, [sp]
00000000004c5014	add	x0, sp, #0x18
00000000004c5018	mov	x1, sp
00000000004c501c	mov	w2, #0x1
00000000004c5020	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c5024	b	0x4c5058
00000000004c5028	ldr	w21, [x20, #0x120]
00000000004c502c	lsr	w8, w21, #8
00000000004c5030	strb	w8, [sp]
00000000004c5034	add	x0, sp, #0x18
00000000004c5038	mov	x1, sp
00000000004c503c	mov	w2, #0x1
00000000004c5040	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c5044	strb	w21, [sp]
00000000004c5048	add	x0, sp, #0x18
00000000004c504c	mov	x1, sp
00000000004c5050	mov	w2, #0x1
00000000004c5054	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c5058	ldr	w21, [x20, #0x114]
00000000004c505c	lsr	w8, w21, #8
00000000004c5060	strb	w8, [sp]
00000000004c5064	add	x0, sp, #0x18
00000000004c5068	mov	x1, sp
00000000004c506c	mov	w2, #0x1
00000000004c5070	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c5074	strb	w21, [sp]
00000000004c5078	add	x0, sp, #0x18
00000000004c507c	mov	x1, sp
00000000004c5080	mov	w2, #0x1
00000000004c5084	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c5088	ldr	w21, [x20, #0x128]
00000000004c508c	lsr	w8, w21, #8
00000000004c5090	strb	w8, [sp]
00000000004c5094	add	x0, sp, #0x18
00000000004c5098	mov	x1, sp
00000000004c509c	mov	w2, #0x1
00000000004c50a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c50a4	strb	w21, [sp]
00000000004c50a8	add	x0, sp, #0x18
00000000004c50ac	mov	x1, sp
00000000004c50b0	mov	w2, #0x1
00000000004c50b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c50b8	ldr	w21, [x20, #0x12c]
00000000004c50bc	lsr	w8, w21, #8
00000000004c50c0	strb	w8, [sp]
00000000004c50c4	add	x0, sp, #0x18
00000000004c50c8	mov	x1, sp
00000000004c50cc	mov	w2, #0x1
00000000004c50d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c50d4	strb	w21, [sp]
00000000004c50d8	add	x0, sp, #0x18
00000000004c50dc	mov	x1, sp
00000000004c50e0	mov	w2, #0x1
00000000004c50e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c50e8	ldr	w21, [x20, #0x100]
00000000004c50ec	lsr	w8, w21, #8
00000000004c50f0	strb	w8, [sp]
00000000004c50f4	add	x0, sp, #0x18
00000000004c50f8	mov	x1, sp
00000000004c50fc	mov	w2, #0x1
00000000004c5100	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c5104	strb	w21, [sp]
; ... (truncated 479 instructions)
```

### `ChmDoc::ReadPictures(std::__1::basic_istream<char, std::__1::char_traits<char>>&, std::__1::map<ChmPage*, std::__1::vector<short, std::__1::allocator<short>>, std::__1::less<ChmPage*>, std::__1::allocator<std::__1::pair<ChmPage* const, std::__1::vector<short, std::__1::allocator<short>>>>>&)`

- **符号原名**：`__ZN6ChmDoc12ReadPicturesERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEERNS0_3mapIP7ChmPageNS0_6vectorIsNS0_9allocatorIsEEEENS0_4lessIS8_EENSA_INS0_4pairIKS8_SC_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：667 行

```asm
000000000012e860	sub	sp, sp, #0x1d0
000000000012e864	stp	x28, x27, [sp, #0x170]
000000000012e868	stp	x26, x25, [sp, #0x180]
000000000012e86c	stp	x24, x23, [sp, #0x190]
000000000012e870	stp	x22, x21, [sp, #0x1a0]
000000000012e874	stp	x20, x19, [sp, #0x1b0]
000000000012e878	stp	x29, x30, [sp, #0x1c0]
000000000012e87c	add	x29, sp, #0x1c0
000000000012e880	str	x2, [sp, #0x8]
000000000012e884	ldp	x22, x8, [x0, #0x38]
000000000012e888	cmp	x22, x8
000000000012e88c	b.eq	0x12f264
000000000012e890	mov	x20, x1
000000000012e894	mov	x21, x0
000000000012e898	adrp	x8, 2166 ; 0x9a4000
000000000012e89c	ldr	x8, [x8, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000012e8a0	ldr	x19, [x8]
000000000012e8a4	ldr	x10, [x8, #0x18]
000000000012e8a8	add	x8, sp, #0x50
000000000012e8ac	add	x9, x8, #0x10
000000000012e8b0	stp	x9, x10, [sp, #0x28]
000000000012e8b4	add	x8, x8, #0x78
000000000012e8b8	str	x8, [sp, #0x20]
000000000012e8bc	ldr	x8, [sp, #0x8]
000000000012e8c0	add	x23, x8, #0x8
000000000012e8c4	adrp	x8, 2218 ; 0x9d8000
000000000012e8c8	add	x8, x8, #0x750
000000000012e8cc	add	x8, x8, #0x10
000000000012e8d0	stp	x23, x8, [sp, #0x10]
000000000012e8d4	mov	x0, x21
000000000012e8d8	mov	x1, x20
000000000012e8dc	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012e8e0	mov	x26, x0
000000000012e8e4	ldrb	w8, [x21, #0x17]
000000000012e8e8	tbnz	w8, #0x7, 0x12e90c
000000000012e8ec	mov	x9, x21
000000000012e8f0	cmp	w8, #0x2
000000000012e8f4	b.eq	0x12e91c
000000000012e8f8	and	w25, w26, #0xffff
000000000012e8fc	mov	w9, #0xffff
000000000012e900	cmp	w25, w9
000000000012e904	b.ne	0x12e95c
000000000012e908	b	0x12f0b8
000000000012e90c	ldr	x9, [x21, #0x8]
000000000012e910	cmp	x9, #0x2
000000000012e914	b.ne	0x12e974
000000000012e918	ldr	x9, [x21]
000000000012e91c	ldrb	w9, [x9, #0x1]
000000000012e920	cmp	w9, #0x50
000000000012e924	b.lo	0x12e948
000000000012e928	ldrb	w8, [x21, #0x158]
000000000012e92c	cbz	w8, 0x12e9e0
000000000012e930	mov	x0, x21
000000000012e934	mov	x1, x20
000000000012e938	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012e93c	bfi	w26, w0, #16, #16
000000000012e940	mov	x25, x26
000000000012e944	b	0x12e9f0
000000000012e948	and	w25, w26, #0xffff
000000000012e94c	mov	w9, #0xffff
000000000012e950	cmp	w25, w9
000000000012e954	b.eq	0x12f0b8
000000000012e958	tbnz	w8, #0x7, 0x12ea78
000000000012e95c	cmp	w8, #0x2
000000000012e960	b.eq	0x12e9a0
000000000012e964	mov	x9, x21
000000000012e968	cmp	w8, #0x4
000000000012e96c	b.eq	0x12e990
000000000012e970	b	0x12e9b0
000000000012e974	and	w25, w26, #0xffff
000000000012e978	mov	w8, #0xffff
000000000012e97c	cmp	w25, w8
000000000012e980	b.eq	0x12f0b8
000000000012e984	cmp	x9, #0x4
000000000012e988	b.ne	0x12e9b0
000000000012e98c	ldr	x9, [x21]
000000000012e990	ldrb	w8, [x9, #0x3]
000000000012e994	cmp	w8, #0x38
000000000012e998	b.hs	0x12e9b0
000000000012e99c	b	0x12e9f8
000000000012e9a0	add	x8, x8, x21
000000000012e9a4	ldurb	w8, [x8, #-0x1]
000000000012e9a8	cmp	w8, #0x50
000000000012e9ac	b.lo	0x12e9f8
000000000012e9b0	ldrb	w8, [x21, #0x158]
000000000012e9b4	cbz	w8, 0x12e9cc
000000000012e9b8	mov	x0, x21
000000000012e9bc	mov	x1, x20
000000000012e9c0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012e9c4	bfi	w25, w0, #16, #16
000000000012e9c8	b	0x12e9f8
000000000012e9cc	mov	x0, x21
000000000012e9d0	mov	x1, x20
000000000012e9d4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012e9d8	orr	w25, w0, w26, lsl #16
000000000012e9dc	b	0x12e9f8
000000000012e9e0	mov	x0, x21
000000000012e9e4	mov	x1, x20
000000000012e9e8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012e9ec	orr	w25, w0, w26, lsl #16
000000000012e9f0	cmn	w25, #0x1
000000000012e9f4	b.eq	0x12f0b8
000000000012e9f8	mov	w0, #0x40
000000000012e9fc	bl	0x889298 ; symbol stub for: __Znwm
000000000012ea00	str	xzr, [x0]
000000000012ea04	str	wzr, [x0, #0x8]
000000000012ea08	movi.2d	v0, #0000000000000000
000000000012ea0c	stp	q0, q0, [x0, #0x10]
000000000012ea10	str	q0, [x0, #0x30]
000000000012ea14	stur	x0, [x29, #-0x60]
000000000012ea18	ldrsb	w9, [x21, #0x17]
000000000012ea1c	tbnz	w9, #0x1f, 0x12ea30
000000000012ea20	mov	x8, x21
000000000012ea24	cmp	w9, #0x2
000000000012ea28	b.eq	0x12ea40
000000000012ea2c	b	0x12eac8
000000000012ea30	ldr	x8, [x21, #0x8]
000000000012ea34	cmp	x8, #0x2
000000000012ea38	b.ne	0x12eac8
000000000012ea3c	ldr	x8, [x21]
000000000012ea40	ldrb	w8, [x8, #0x1]
000000000012ea44	cmp	w8, #0x4b
000000000012ea48	b.lo	0x12eac8
000000000012ea4c	mov	x0, x21
000000000012ea50	mov	x1, x20
000000000012ea54	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ea58	ldur	x8, [x29, #-0x60]
000000000012ea5c	strh	w0, [x8]
000000000012ea60	ldrsb	w9, [x21, #0x17]
000000000012ea64	tbnz	w9, #0x1f, 0x12ea98
000000000012ea68	mov	x10, x21
000000000012ea6c	and	x9, x9, #0xff
000000000012ea70	cbnz	w9, 0x12eaa4
000000000012ea74	b	0x12eac8
000000000012ea78	ldr	x9, [x21, #0x8]
000000000012ea7c	cmp	x9, #0x2
000000000012ea80	b.ne	0x12e984
000000000012ea84	ldr	x8, [x21]
000000000012ea88	ldrb	w8, [x8, #0x1]
000000000012ea8c	cmp	w8, #0x50
000000000012ea90	b.hs	0x12e984
000000000012ea94	b	0x12e9f8
000000000012ea98	ldr	x9, [x21, #0x8]
000000000012ea9c	cbz	x9, 0x12eac8
000000000012eaa0	ldr	x10, [x21]
000000000012eaa4	add	x9, x9, x10
000000000012eaa8	ldurb	w9, [x9, #-0x1]
000000000012eaac	cmp	w9, #0x61
000000000012eab0	b.lo	0x12eac8
000000000012eab4	ldr	x9, [x22]
000000000012eab8	ldrsh	w9, [x9, #0xc0]
000000000012eabc	cmp	w9, w0, sxth
000000000012eac0	b.ge	0x12eac8
000000000012eac4	strh	wzr, [x8]
000000000012eac8	mov	x0, x21
000000000012eacc	mov	x1, x20
000000000012ead0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ead4	ldur	x8, [x29, #-0x60]
000000000012ead8	strh	w0, [x8, #0x4]
000000000012eadc	mov	x0, x21
000000000012eae0	mov	x1, x20
000000000012eae4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012eae8	ldur	x8, [x29, #-0x60]
000000000012eaec	strh	w0, [x8, #0x6]
000000000012eaf0	mov	x0, x21
000000000012eaf4	mov	x1, x20
000000000012eaf8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012eafc	ldur	x8, [x29, #-0x60]
000000000012eb00	strh	w0, [x8, #0x8]
000000000012eb04	mov	x0, x21
000000000012eb08	mov	x1, x20
000000000012eb0c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012eb10	ldur	x8, [x29, #-0x60]
000000000012eb14	strh	w0, [x8, #0xa]
000000000012eb18	ldrsb	w9, [x21, #0x17]
000000000012eb1c	and	w8, w9, #0xff
000000000012eb20	tbnz	w9, #0x1f, 0x12eb34
000000000012eb24	mov	x9, x21
000000000012eb28	cmp	w8, #0x4
000000000012eb2c	b.eq	0x12eb44
000000000012eb30	b	0x12ebb8
000000000012eb34	ldr	x9, [x21, #0x8]
000000000012eb38	cmp	x9, #0x4
000000000012eb3c	b.ne	0x12ec14
000000000012eb40	ldr	x9, [x21]
000000000012eb44	ldrb	w9, [x9, #0x3]
000000000012eb48	cmp	w9, #0x34
000000000012eb4c	b.lo	0x12ebb4
000000000012eb50	mov	x0, x21
000000000012eb54	mov	x1, x20
000000000012eb58	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012eb5c	ldur	x9, [x29, #-0x60]
000000000012eb60	strh	w0, [x9]
000000000012eb64	ldrsb	w10, [x21, #0x17]
000000000012eb68	and	w8, w10, #0xff
000000000012eb6c	tbnz	w10, #0x1f, 0x12eb80
000000000012eb70	cbz	w8, 0x12ec44
000000000012eb74	and	x10, x10, #0xff
000000000012eb78	mov	x11, x21
000000000012eb7c	b	0x12eb8c
000000000012eb80	ldr	x10, [x21, #0x8]
000000000012eb84	cbz	x10, 0x12ec44
000000000012eb88	ldr	x11, [x21]
000000000012eb8c	add	x10, x10, x11
000000000012eb90	ldurb	w10, [x10, #-0x1]
000000000012eb94	cmp	w10, #0x61
000000000012eb98	b.lo	0x12ebb4
000000000012eb9c	ldr	x10, [x22]
000000000012eba0	ldrsh	w10, [x10, #0xc0]
000000000012eba4	cmp	w10, w0, sxth
000000000012eba8	b.ge	0x12ebb4
000000000012ebac	strh	wzr, [x9]
000000000012ebb0	ldrb	w8, [x21, #0x17]
000000000012ebb4	tbnz	w8, #0x7, 0x12ebc8
000000000012ebb8	cmp	w8, #0x4
000000000012ebbc	b.ne	0x12ec00
000000000012ebc0	mov	x9, x21
000000000012ebc4	b	0x12ebd8
000000000012ebc8	ldr	x9, [x21, #0x8]
000000000012ebcc	cmp	x9, #0x4
000000000012ebd0	b.ne	0x12ec14
000000000012ebd4	ldr	x9, [x21]
000000000012ebd8	ldrb	w9, [x9, #0x3]
000000000012ebdc	cmp	w9, #0x43
000000000012ebe0	b.lo	0x12ebfc
000000000012ebe4	mov	x0, x21
000000000012ebe8	mov	x1, x20
000000000012ebec	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ebf0	ldur	x8, [x29, #-0x60]
000000000012ebf4	strh	w0, [x8, #0x2]
000000000012ebf8	ldrb	w8, [x21, #0x17]
000000000012ebfc	tbnz	w8, #0x7, 0x12ec10
000000000012ec00	mov	x9, x21
000000000012ec04	cmp	w8, #0x2
000000000012ec08	b.eq	0x12ec20
000000000012ec0c	b	0x12ec44
000000000012ec10	ldr	x9, [x21, #0x8]
000000000012ec14	cmp	x9, #0x2
000000000012ec18	b.ne	0x12ec44
000000000012ec1c	ldr	x9, [x21]
000000000012ec20	ldrb	w8, [x9, #0x1]
000000000012ec24	cmp	w8, #0x55
000000000012ec28	b.lo	0x12ec44
000000000012ec2c	mov	x0, x21
000000000012ec30	mov	x1, x20
000000000012ec34	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ec38	mov	x0, x21
000000000012ec3c	mov	x1, x20
000000000012ec40	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ec44	cbz	w25, 0x12f0a0
; ... (truncated 417 instructions)
```

### `ChmDoc::ParseScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN6ChmDoc10ParseScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：591 行

```asm
00000000001308d0	sub	sp, sp, #0x80
00000000001308d4	stp	x28, x27, [sp, #0x20]
00000000001308d8	stp	x26, x25, [sp, #0x30]
00000000001308dc	stp	x24, x23, [sp, #0x40]
00000000001308e0	stp	x22, x21, [sp, #0x50]
00000000001308e4	stp	x20, x19, [sp, #0x60]
00000000001308e8	stp	x29, x30, [sp, #0x70]
00000000001308ec	add	x29, sp, #0x70
00000000001308f0	mov	x19, x1
00000000001308f4	mov	x20, x0
00000000001308f8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001308fc	strh	w0, [x20, #0x18]
0000000000130900	mov	x0, x20
0000000000130904	mov	x1, x19
0000000000130908	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013090c	strh	w0, [x20, #0x1a]
0000000000130910	mov	x0, x20
0000000000130914	mov	x1, x19
0000000000130918	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013091c	strh	w0, [x20, #0x1c]
0000000000130920	mov	x0, x20
0000000000130924	mov	x1, x19
0000000000130928	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013092c	strh	w0, [x20, #0x1e]
0000000000130930	ldrsb	w8, [x20, #0x17]
0000000000130934	tbnz	w8, #0x1f, 0x130948
0000000000130938	mov	x9, x20
000000000013093c	and	x8, x8, #0xff
0000000000130940	cbnz	w8, 0x130954
0000000000130944	b	0x130f80
0000000000130948	ldr	x8, [x20, #0x8]
000000000013094c	cbz	x8, 0x130f80
0000000000130950	ldr	x9, [x20]
0000000000130954	add	x8, x8, x9
0000000000130958	ldurb	w8, [x8, #-0x1]
000000000013095c	cmp	w8, #0x33
0000000000130960	b.lo	0x130f80
0000000000130964	mov	x0, x20
0000000000130968	mov	x1, x19
000000000013096c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130970	str	w0, [x20, #0x108]
0000000000130974	mov	x0, x20
0000000000130978	mov	x1, x19
000000000013097c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130980	str	w0, [x20, #0x110]
0000000000130984	mov	x0, x20
0000000000130988	mov	x1, x19
000000000013098c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130990	str	w0, [x20, #0x118]
0000000000130994	mov	x0, x20
0000000000130998	mov	x1, x19
000000000013099c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001309a0	str	w0, [x20, #0x120]
00000000001309a4	mov	x0, x20
00000000001309a8	mov	x1, x19
00000000001309ac	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001309b0	str	w0, [x20, #0x114]
00000000001309b4	mov	x0, x20
00000000001309b8	mov	x1, x19
00000000001309bc	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001309c0	str	w0, [x20, #0x128]
00000000001309c4	cmp	w0, #0x65
00000000001309c8	b.lo	0x130a70
00000000001309cc	ldrh	w8, [x20, #0x18]
00000000001309d0	rev	w8, w8
00000000001309d4	lsr	w8, w8, #16
00000000001309d8	strh	w8, [x20, #0x18]
00000000001309dc	ldrh	w8, [x20, #0x1a]
00000000001309e0	rev	w8, w8
00000000001309e4	lsr	w8, w8, #16
00000000001309e8	strh	w8, [x20, #0x1a]
00000000001309ec	ldrh	w8, [x20, #0x1c]
00000000001309f0	rev	w8, w8
00000000001309f4	lsr	w8, w8, #16
00000000001309f8	strh	w8, [x20, #0x1c]
00000000001309fc	ldrh	w8, [x20, #0x1e]
0000000000130a00	rev	w8, w8
0000000000130a04	lsr	w8, w8, #16
0000000000130a08	strh	w8, [x20, #0x1e]
0000000000130a0c	ldrh	w8, [x20, #0x108]
0000000000130a10	rev	w8, w8
0000000000130a14	lsr	w8, w8, #16
0000000000130a18	str	w8, [x20, #0x108]
0000000000130a1c	ldrh	w8, [x20, #0x110]
0000000000130a20	rev	w8, w8
0000000000130a24	lsr	w8, w8, #16
0000000000130a28	str	w8, [x20, #0x110]
0000000000130a2c	ldrh	w8, [x20, #0x118]
0000000000130a30	rev	w8, w8
0000000000130a34	lsr	w8, w8, #16
0000000000130a38	str	w8, [x20, #0x118]
0000000000130a3c	ldrh	w8, [x20, #0x120]
0000000000130a40	rev	w8, w8
0000000000130a44	lsr	w8, w8, #16
0000000000130a48	str	w8, [x20, #0x120]
0000000000130a4c	ldrh	w8, [x20, #0x114]
0000000000130a50	rev	w8, w8
0000000000130a54	lsr	w8, w8, #16
0000000000130a58	str	w8, [x20, #0x114]
0000000000130a5c	rev	w8, w0
0000000000130a60	lsr	w8, w8, #16
0000000000130a64	str	w8, [x20, #0x128]
0000000000130a68	mov	w8, #0x1
0000000000130a6c	strb	w8, [x20, #0x158]
0000000000130a70	mov	x8, x20
0000000000130a74	ldr	x10, [x8, #0x58]!
0000000000130a78	cbz	x10, 0x130b00
0000000000130a7c	mov	x9, x8
0000000000130a80	ldr	w11, [x20, #0x108]
0000000000130a84	mov	x12, x8
0000000000130a88	mov	x13, x10
0000000000130a8c	ldr	w14, [x13, #0x20]
0000000000130a90	add	x15, x13, #0x8
0000000000130a94	cmp	w14, w11
0000000000130a98	csel	x14, x15, x13, lt
0000000000130a9c	csel	x12, x12, x13, lt
0000000000130aa0	ldr	x13, [x14]
0000000000130aa4	cbnz	x13, 0x130a8c
0000000000130aa8	cmp	x12, x8
0000000000130aac	b.eq	0x130ac4
0000000000130ab0	ldr	w12, [x12, #0x20]
0000000000130ab4	cmp	w11, w12
0000000000130ab8	b.lt	0x130ac4
0000000000130abc	mov	w11, #0x3
0000000000130ac0	str	w11, [x20, #0x108]
0000000000130ac4	ldr	w11, [x20, #0x118]
0000000000130ac8	ldr	w12, [x10, #0x20]
0000000000130acc	add	x13, x10, #0x8
0000000000130ad0	cmp	w12, w11
0000000000130ad4	csel	x12, x13, x10, lt
0000000000130ad8	csel	x9, x9, x10, lt
0000000000130adc	ldr	x10, [x12]
0000000000130ae0	cbnz	x10, 0x130ac8
0000000000130ae4	cmp	x9, x8
0000000000130ae8	b.eq	0x130b00
0000000000130aec	ldr	w8, [x9, #0x20]
0000000000130af0	cmp	w11, w8
0000000000130af4	b.lt	0x130b00
0000000000130af8	mov	w8, #0x3
0000000000130afc	str	w8, [x20, #0x118]
0000000000130b00	ldrsb	w8, [x20, #0x17]
0000000000130b04	tbnz	w8, #0x1f, 0x130b18
0000000000130b08	mov	x9, x20
0000000000130b0c	and	x8, x8, #0xff
0000000000130b10	cbnz	w8, 0x130b24
0000000000130b14	b	0x130b34
0000000000130b18	ldr	x8, [x20, #0x8]
0000000000130b1c	cbz	x8, 0x130b34
0000000000130b20	ldr	x9, [x20]
0000000000130b24	add	x8, x8, x9
0000000000130b28	ldurb	w8, [x8, #-0x1]
0000000000130b2c	cmp	w8, #0x48
0000000000130b30	b.hi	0x130b54
0000000000130b34	ldr	w8, [x20, #0x110]
0000000000130b38	add	w8, w8, w8, lsl #2
0000000000130b3c	lsl	w8, w8, #2
0000000000130b40	str	w8, [x20, #0x110]
0000000000130b44	ldr	w8, [x20, #0x120]
0000000000130b48	add	w8, w8, w8, lsl #2
0000000000130b4c	lsl	w8, w8, #2
0000000000130b50	str	w8, [x20, #0x120]
0000000000130b54	mov	x0, x20
0000000000130b58	mov	x1, x19
0000000000130b5c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130b60	str	w0, [x20, #0x12c]
0000000000130b64	mov	x0, x20
0000000000130b68	mov	x1, x19
0000000000130b6c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130b70	str	w0, [x20, #0x100]
0000000000130b74	mov	x0, x20
0000000000130b78	mov	x1, x19
0000000000130b7c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130b80	str	w0, [x20, #0x104]
0000000000130b84	mov	x0, x20
0000000000130b88	mov	x1, x19
0000000000130b8c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130b90	str	w0, [x20, #0x124]
0000000000130b94	mov	x0, x20
0000000000130b98	mov	x1, x19
0000000000130b9c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130ba0	str	w0, [x20, #0x150]
0000000000130ba4	mov	x1, x19
0000000000130ba8	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130bac	str	w0, [x20, #0x154]
0000000000130bb0	mov	x1, x19
0000000000130bb4	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130bb8	str	w0, [x20, #0x130]
0000000000130bbc	mov	x1, x19
0000000000130bc0	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130bc4	orr	w8, w0, #0x60
0000000000130bc8	str	w8, [x20, #0x10c]
0000000000130bcc	mov	x1, x19
0000000000130bd0	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130bd4	str	w0, [x20, #0x11c]
0000000000130bd8	ldrb	w8, [x20, #0x17]
0000000000130bdc	tbnz	w8, #0x7, 0x130bf0
0000000000130be0	cbz	w8, 0x130c0c
0000000000130be4	mov	x9, x8
0000000000130be8	mov	x10, x20
0000000000130bec	b	0x130bfc
0000000000130bf0	ldr	x9, [x20, #0x8]
0000000000130bf4	cbz	x9, 0x130c0c
0000000000130bf8	ldr	x10, [x20]
0000000000130bfc	add	x9, x9, x10
0000000000130c00	ldurb	w9, [x9, #-0x1]
0000000000130c04	cmp	w9, #0x42
0000000000130c08	b.hi	0x130c3c
0000000000130c0c	ldr	w9, [x20, #0x124]
0000000000130c10	scvtf	d0, w9
0000000000130c14	adrp	x9, 2092 ; 0x95c000
0000000000130c18	ldr	d1, [x9, #0x400]
0000000000130c1c	fmul	d0, d0, d1
0000000000130c20	fcvtzs	w9, d0
0000000000130c24	str	w9, [x20, #0x138]
0000000000130c28	tbnz	w8, #0x7, 0x130c54
0000000000130c2c	cbz	w8, 0x130f80
0000000000130c30	mov	w8, w8
0000000000130c34	mov	x9, x20
0000000000130c38	b	0x130c60
0000000000130c3c	mov	x0, x20
0000000000130c40	mov	x1, x19
0000000000130c44	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130c48	str	w0, [x20, #0x138]
0000000000130c4c	ldrb	w8, [x20, #0x17]
0000000000130c50	tbz	w8, #0x7, 0x130c2c
0000000000130c54	ldr	x8, [x20, #0x8]
0000000000130c58	cbz	x8, 0x130f80
0000000000130c5c	ldr	x9, [x20]
0000000000130c60	add	x8, x8, x9
0000000000130c64	ldurb	w8, [x8, #-0x1]
0000000000130c68	cmp	w8, #0x48
0000000000130c6c	b.lo	0x130f80
0000000000130c70	mov	x12, #-0x5555555555555556
0000000000130c74	movk	x12, #0x2aaa, lsl #48
0000000000130c78	mov	x9, x20
0000000000130c7c	ldr	x8, [x9, #0xf8]!
0000000000130c80	sub	x21, x9, #0x10
0000000000130c84	str	x9, [sp]
0000000000130c88	ldur	x9, [x9, #-0x8]
0000000000130c8c	cmp	x9, x8
0000000000130c90	b.hs	0x130ca8
0000000000130c94	strh	wzr, [x9, #0x4]
0000000000130c98	str	wzr, [x9]
0000000000130c9c	add	x8, x9, #0x6
0000000000130ca0	str	x8, [x20, #0xf0]
0000000000130ca4	b	0x130d5c
0000000000130ca8	ldr	x10, [x21]
0000000000130cac	sub	x9, x9, x10
0000000000130cb0	asr	x9, x9, #1
0000000000130cb4	mov	x11, #-0x5555555555555556
; ... (truncated 341 instructions)
```

### `ChmDoc::ParseFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN6ChmDoc9ParseFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：566 行

```asm
000000000012fff8	sub	sp, sp, #0x50
000000000012fffc	stp	x22, x21, [sp, #0x20]
0000000000130000	stp	x20, x19, [sp, #0x30]
0000000000130004	stp	x29, x30, [sp, #0x40]
0000000000130008	add	x29, sp, #0x40
000000000013000c	mov	x20, x1
0000000000130010	mov	x19, x0
0000000000130014	ldrsb	w8, [x0, #0x17]
0000000000130018	tbnz	w8, #0x1f, 0x13002c
000000000013001c	mov	x9, x19
0000000000130020	and	x8, x8, #0xff
0000000000130024	cbnz	w8, 0x130038
0000000000130028	b	0x1300a0
000000000013002c	ldr	x8, [x19, #0x8]
0000000000130030	cbz	x8, 0x1300a0
0000000000130034	ldr	x9, [x19]
0000000000130038	add	x8, x8, x9
000000000013003c	ldurb	w8, [x8, #-0x1]
0000000000130040	cmp	w8, #0x52
0000000000130044	b.lo	0x1300a0
0000000000130048	mov	x0, x19
000000000013004c	mov	x1, x20
0000000000130050	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130054	str	w0, [x19, #0x20]
0000000000130058	cmp	w0, #0x1
000000000013005c	b.lt	0x1300a0
0000000000130060	mov	x0, x19
0000000000130064	mov	x1, x20
0000000000130068	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013006c	str	w0, [x19, #0x24]
0000000000130070	mov	x0, x19
0000000000130074	mov	x1, x20
0000000000130078	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013007c	str	w0, [x19, #0x28]
0000000000130080	mov	x0, x19
0000000000130084	mov	x1, x20
0000000000130088	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013008c	str	w0, [x19, #0x2c]
0000000000130090	mov	x0, x19
0000000000130094	mov	x1, x20
0000000000130098	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013009c	str	w0, [x19, #0x30]
00000000001300a0	add	x8, sp, #0x8
00000000001300a4	stp	xzr, xzr, [sp, #0x10]
00000000001300a8	add	x8, x8, #0x8
00000000001300ac	str	x8, [sp, #0x8]
00000000001300b0	add	x2, sp, #0x8
00000000001300b4	mov	x0, x19
00000000001300b8	mov	x1, x20
00000000001300bc	bl	__ZN6ChmDoc9ReadPagesERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEERNS0_3mapIP7ChmPageNS0_6vectorIsNS0_9allocatorIsEEEENS0_4lessIS8_EENSA_INS0_4pairIKS8_SC_EEEEEE
00000000001300c0	ldrsb	w9, [x19, #0x17]
00000000001300c4	and	w8, w9, #0xff
00000000001300c8	tbnz	w9, #0x1f, 0x1300dc
00000000001300cc	cbz	w8, 0x130138
00000000001300d0	and	x9, x9, #0xff
00000000001300d4	mov	x10, x19
00000000001300d8	b	0x1300e8
00000000001300dc	ldr	x9, [x19, #0x8]
00000000001300e0	cbz	x9, 0x13011c
00000000001300e4	ldr	x10, [x19]
00000000001300e8	add	x9, x9, x10
00000000001300ec	ldurb	w9, [x9, #-0x1]
00000000001300f0	cmp	w9, #0x4a
00000000001300f4	b.lo	0x130108
00000000001300f8	mov	x0, x19
00000000001300fc	mov	x1, x20
0000000000130100	bl	__ZN6ChmDoc9ReadFontsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130104	ldrb	w8, [x19, #0x17]
0000000000130108	tbnz	w8, #0x7, 0x13011c
000000000013010c	cbz	w8, 0x130138
0000000000130110	mov	w8, w8
0000000000130114	mov	x9, x19
0000000000130118	b	0x130128
000000000013011c	ldr	x8, [x19, #0x8]
0000000000130120	cbz	x8, 0x130138
0000000000130124	ldr	x9, [x19]
0000000000130128	add	x8, x8, x9
000000000013012c	ldurb	w8, [x8, #-0x1]
0000000000130130	cmp	w8, #0x34
0000000000130134	b.hs	0x130294
0000000000130138	mov	x0, x19
000000000013013c	mov	x1, x20
0000000000130140	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130144	mov	x0, x19
0000000000130148	mov	x1, x20
000000000013014c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130150	ldrsb	w9, [x19, #0x17]
0000000000130154	and	w8, w9, #0xff
0000000000130158	tbnz	w9, #0x1f, 0x13016c
000000000013015c	cbz	w8, 0x1302c8
0000000000130160	and	x9, x9, #0xff
0000000000130164	mov	x10, x19
0000000000130168	b	0x130178
000000000013016c	ldr	x9, [x19, #0x8]
0000000000130170	cbz	x9, 0x1301e0
0000000000130174	ldr	x10, [x19]
0000000000130178	add	x9, x9, x10
000000000013017c	ldurb	w9, [x9, #-0x1]
0000000000130180	cmp	w9, #0x4f
0000000000130184	b.lo	0x1301cc
0000000000130188	mov	x0, x19
000000000013018c	mov	x1, x20
0000000000130190	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130194	strh	w0, [x19, #0xe0]
0000000000130198	mov	x0, x19
000000000013019c	mov	x1, x20
00000000001301a0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001301a4	strh	w0, [x19, #0xe2]
00000000001301a8	mov	x0, x19
00000000001301ac	mov	x1, x20
00000000001301b0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001301b4	strh	w0, [x19, #0xe4]
00000000001301b8	mov	x0, x19
00000000001301bc	mov	x1, x20
00000000001301c0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001301c4	strh	w0, [x19, #0xe6]
00000000001301c8	ldrb	w8, [x19, #0x17]
00000000001301cc	tbnz	w8, #0x7, 0x1301e0
00000000001301d0	cbz	w8, 0x1302c8
00000000001301d4	mov	w9, w8
00000000001301d8	mov	x10, x19
00000000001301dc	b	0x1301ec
00000000001301e0	ldr	x9, [x19, #0x8]
00000000001301e4	cbz	x9, 0x130224
00000000001301e8	ldr	x10, [x19]
00000000001301ec	add	x9, x9, x10
00000000001301f0	ldurb	w9, [x9, #-0x1]
00000000001301f4	cmp	w9, #0x42
00000000001301f8	b.lo	0x130210
00000000001301fc	add	x2, sp, #0x8
0000000000130200	mov	x0, x19
0000000000130204	mov	x1, x20
0000000000130208	bl	__ZN6ChmDoc12ReadPicturesERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEERNS0_3mapIP7ChmPageNS0_6vectorIsNS0_9allocatorIsEEEENS0_4lessIS8_EENSA_INS0_4pairIKS8_SC_EEEEEE
000000000013020c	ldrb	w8, [x19, #0x17]
0000000000130210	tbnz	w8, #0x7, 0x130224
0000000000130214	cbz	w8, 0x1302c8
0000000000130218	mov	w9, w8
000000000013021c	mov	x10, x19
0000000000130220	b	0x130230
0000000000130224	ldr	x9, [x19, #0x8]
0000000000130228	cbz	x9, 0x130264
000000000013022c	ldr	x10, [x19]
0000000000130230	add	x9, x9, x10
0000000000130234	ldurb	w9, [x9, #-0x1]
0000000000130238	cmp	w9, #0x52
000000000013023c	b.lo	0x130250
0000000000130240	mov	x0, x19
0000000000130244	mov	x1, x20
0000000000130248	bl	__ZN6ChmDoc10ReadColorsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013024c	ldrb	w8, [x19, #0x17]
0000000000130250	tbnz	w8, #0x7, 0x130264
0000000000130254	cbz	w8, 0x1302c8
0000000000130258	mov	w8, w8
000000000013025c	mov	x9, x19
0000000000130260	b	0x130270
0000000000130264	ldr	x8, [x19, #0x8]
0000000000130268	cbz	x8, 0x1302c8
000000000013026c	ldr	x9, [x19]
0000000000130270	add	x8, x8, x9
0000000000130274	ldurb	w8, [x8, #-0x1]
0000000000130278	cmp	w8, #0x43
000000000013027c	b.lo	0x1302c8
0000000000130280	mov	x0, x19
0000000000130284	mov	x1, x20
0000000000130288	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013028c	str	w0, [x19, #0x100]
0000000000130290	b	0x1302c8
0000000000130294	add	x1, x19, #0x68
0000000000130298	mov	x0, x20
000000000013029c	mov	w2, #0x78
00000000001302a0	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000001302a4	ldrsb	w8, [x19, #0x17]
00000000001302a8	tbnz	w8, #0x1f, 0x130884
00000000001302ac	and	x8, x8, #0xff
00000000001302b0	cbz	w8, 0x1302c8
00000000001302b4	add	x8, x8, x19
00000000001302b8	ldurb	w8, [x8, #-0x1]
00000000001302bc	cmp	w8, #0x36
00000000001302c0	b.lo	0x130150
00000000001302c4	b	0x1308a0
00000000001302c8	mov	x0, x19
00000000001302cc	mov	x1, x20
00000000001302d0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001302d4	str	w0, [x19, #0x104]
00000000001302d8	mov	x0, x19
00000000001302dc	mov	x1, x20
00000000001302e0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001302e4	mov	x21, x19
00000000001302e8	ldr	x9, [x21, #0x58]!
00000000001302ec	cbz	x9, 0x13032c
00000000001302f0	sxth	w8, w0
00000000001302f4	mov	x10, x21
00000000001302f8	ldr	w11, [x9, #0x20]
00000000001302fc	add	x12, x9, #0x8
0000000000130300	cmp	w11, w8
0000000000130304	csel	x11, x12, x9, lt
0000000000130308	csel	x10, x10, x9, lt
000000000013030c	ldr	x9, [x11]
0000000000130310	cbnz	x9, 0x1302f8
0000000000130314	cmp	x10, x21
0000000000130318	b.eq	0x13032c
000000000013031c	ldr	w9, [x10, #0x20]
0000000000130320	cmp	w8, w9
0000000000130324	b.lt	0x13032c
0000000000130328	str	w8, [x19, #0x108]
000000000013032c	mov	x1, x20
0000000000130330	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130334	orr	w8, w0, #0x60
0000000000130338	str	w8, [x19, #0x10c]
000000000013033c	mov	x0, x19
0000000000130340	mov	x1, x20
0000000000130344	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000130348	str	w0, [x19, #0x110]
000000000013034c	ldrb	w8, [x19, #0x17]
0000000000130350	tbnz	w8, #0x7, 0x130364
0000000000130354	mov	x9, x8
0000000000130358	mov	x10, x19
000000000013035c	cbnz	w8, 0x130370
0000000000130360	b	0x130380
0000000000130364	ldr	x9, [x19, #0x8]
0000000000130368	cbz	x9, 0x130380
000000000013036c	ldr	x10, [x19]
0000000000130370	add	x9, x9, x10
0000000000130374	ldurb	w9, [x9, #-0x1]
0000000000130378	cmp	w9, #0x60
000000000013037c	b.hi	0x13038c
0000000000130380	add	w9, w0, w0, lsl #2
0000000000130384	lsl	w9, w9, #2
0000000000130388	str	w9, [x19, #0x110]
000000000013038c	tbnz	w8, #0x7, 0x13039c
0000000000130390	mov	x9, x19
0000000000130394	cbnz	w8, 0x1303a8
0000000000130398	b	0x1303c8
000000000013039c	ldr	x8, [x19, #0x8]
00000000001303a0	cbz	x8, 0x1303c8
00000000001303a4	ldr	x9, [x19]
00000000001303a8	add	x8, x8, x9
00000000001303ac	ldurb	w8, [x8, #-0x1]
00000000001303b0	cmp	w8, #0x46
00000000001303b4	b.lo	0x1303c8
00000000001303b8	mov	x0, x19
00000000001303bc	mov	x1, x20
00000000001303c0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001303c4	str	w0, [x19, #0x114]
00000000001303c8	mov	x0, x19
00000000001303cc	mov	x1, x20
00000000001303d0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001303d4	ldr	x10, [x21]
00000000001303d8	cbz	x10, 0x130418
00000000001303dc	sxth	w8, w0
; ... (truncated 316 instructions)
```

### `ChmDoc::operator CDXObject*() const`

- **符号原名**：`__ZNK6ChmDoccvP9CDXObjectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：492 行

```asm
0000000000128be0	sub	sp, sp, #0xa0
0000000000128be4	stp	x26, x25, [sp, #0x50]
0000000000128be8	stp	x24, x23, [sp, #0x60]
0000000000128bec	stp	x22, x21, [sp, #0x70]
0000000000128bf0	stp	x20, x19, [sp, #0x80]
0000000000128bf4	stp	x29, x30, [sp, #0x90]
0000000000128bf8	add	x29, sp, #0x90
0000000000128bfc	mov	x20, x0
0000000000128c00	mov	w0, #0x2b8
0000000000128c04	bl	0x889298 ; symbol stub for: __Znwm
0000000000128c08	mov	x19, x0
0000000000128c0c	mov	w8, #0x1
0000000000128c10	stur	w8, [x29, #-0x44]
0000000000128c14	mov	w1, #0x1
0000000000128c18	bl	__ZN11CDXDocumentC1Ei
0000000000128c1c	ldr	w8, [x20, #0x20]
0000000000128c20	cmp	w8, #0x1
0000000000128c24	b.lt	0x128ca8
0000000000128c28	mov	w0, #0x40
0000000000128c2c	bl	0x889298 ; symbol stub for: __Znwm
0000000000128c30	mov	x21, x0
0000000000128c34	mov	w1, #0x0
0000000000128c38	bl	__ZN15CDXTemplateGridC1Ei
0000000000128c3c	ldp	w8, w9, [x20, #0x20]
0000000000128c40	lsl	w8, w8, #16
0000000000128c44	mov	w10, #0x6667
0000000000128c48	movk	w10, #0x6666, lsl #16
0000000000128c4c	smull	x8, w8, w10
0000000000128c50	lsr	x11, x8, #32
0000000000128c54	lsr	x8, x8, #63
0000000000128c58	add	w8, w8, w11, asr #3
0000000000128c5c	str	w8, [x21, #0x30]
0000000000128c60	strh	w9, [x21, #0x34]
0000000000128c64	ldp	w8, w9, [x20, #0x28]
0000000000128c68	strh	w8, [x21, #0x36]
0000000000128c6c	lsl	w8, w9, #16
0000000000128c70	smull	x8, w8, w10
0000000000128c74	lsr	x9, x8, #32
0000000000128c78	lsr	x8, x8, #63
0000000000128c7c	add	w8, w8, w9, asr #3
0000000000128c80	ldr	w9, [x20, #0x30]
0000000000128c84	lsl	w9, w9, #16
0000000000128c88	smull	x9, w9, w10
0000000000128c8c	lsr	x10, x9, #32
0000000000128c90	lsr	x9, x9, #63
0000000000128c94	add	w9, w9, w10, asr #3
0000000000128c98	stp	w8, w9, [x21, #0x38]
0000000000128c9c	mov	x0, x19
0000000000128ca0	mov	x1, x21
0000000000128ca4	bl	__ZN9CDXObject8AddChildEPS_
0000000000128ca8	ldrsb	w9, [x20, #0x17]
0000000000128cac	and	w8, w9, #0xff
0000000000128cb0	mov	x10, x20
0000000000128cb4	tbz	w9, #0x1f, 0x128cbc
0000000000128cb8	ldr	x10, [x20]
0000000000128cbc	ldrb	w10, [x10]
0000000000128cc0	cmp	w10, #0x53
0000000000128cc4	b.ne	0x128d00
0000000000128cc8	ldr	w10, [x19, #0x228]
0000000000128ccc	orr	w10, w10, #0x2
0000000000128cd0	ldr	d0, [x20, #0x18]
0000000000128cd4	shll.4s	v0, v0, #16
0000000000128cd8	mov	w11, #0x6667
0000000000128cdc	movk	w11, #0x6666, lsl #16
0000000000128ce0	dup.4s	v1, w11
0000000000128ce4	smull2.2d	v2, v0, v1
0000000000128ce8	smull.2d	v0, v0, v1
0000000000128cec	uzp2.4s	v0, v0, v2
0000000000128cf0	sshr.4s	v1, v0, #0x3
0000000000128cf4	usra.4s	v1, v0, #0x1f
0000000000128cf8	stur	q1, [x19, #0xd8]
0000000000128cfc	str	w10, [x19, #0x228]
0000000000128d00	and	x9, x9, #0xff
0000000000128d04	tbnz	w8, #0x7, 0x128d18
0000000000128d08	mov	x10, x9
0000000000128d0c	mov	x11, x20
0000000000128d10	cbnz	w8, 0x128d24
0000000000128d14	b	0x128ddc
0000000000128d18	ldr	x10, [x20, #0x8]
0000000000128d1c	cbz	x10, 0x128ddc
0000000000128d20	ldr	x11, [x20]
0000000000128d24	add	x10, x10, x11
0000000000128d28	ldurb	w10, [x10, #-0x1]
0000000000128d2c	cmp	w10, #0x49
0000000000128d30	b.lo	0x128ddc
0000000000128d34	ldrh	w10, [x20, #0x13c]
0000000000128d38	lsl	w10, w10, #16
0000000000128d3c	mov	w11, #0x6667
0000000000128d40	movk	w11, #0x6666, lsl #16
0000000000128d44	smull	x10, w10, w11
0000000000128d48	lsr	x12, x10, #32
0000000000128d4c	lsr	x10, x10, #63
0000000000128d50	add	w10, w10, w12, asr #3
0000000000128d54	ldrh	w12, [x20, #0x13e]
0000000000128d58	lsl	w12, w12, #16
0000000000128d5c	smull	x12, w12, w11
0000000000128d60	lsr	x13, x12, #32
0000000000128d64	lsr	x12, x12, #63
0000000000128d68	add	w12, w12, w13, asr #3
0000000000128d6c	bfi	x10, x12, #32, #32
0000000000128d70	ldr	w12, [x20, #0x144]
0000000000128d74	lsl	w12, w12, #16
0000000000128d78	smull	x12, w12, w11
0000000000128d7c	lsr	x13, x12, #32
0000000000128d80	lsr	x12, x12, #63
0000000000128d84	add	w12, w12, w13, asr #3
0000000000128d88	ldr	w13, [x20, #0x140]
0000000000128d8c	lsl	w13, w13, #16
0000000000128d90	smull	x11, w13, w11
0000000000128d94	lsr	x13, x11, #32
0000000000128d98	lsr	x11, x11, #63
0000000000128d9c	add	w11, w11, w13, asr #3
0000000000128da0	ldr	w13, [x19, #0x228]
0000000000128da4	bfi	x12, x11, #32, #32
0000000000128da8	ldr	w11, [x20, #0x148]
0000000000128dac	scvtf	d0, w11
0000000000128db0	stp	x10, x12, [x19, #0xe8]
0000000000128db4	adrp	x10, 2100 ; 0x95c000
0000000000128db8	ldr	d1, [x10, #0x3f8]
0000000000128dbc	fmul	d0, d0, d1
0000000000128dc0	fmov	d1, #20.00000000
0000000000128dc4	fdiv	d0, d0, d1
0000000000128dc8	fcvtzs	w10, d0
0000000000128dcc	strh	w10, [x19, #0x106]
0000000000128dd0	mov	w10, #0x4c
0000000000128dd4	orr	w10, w13, w10
0000000000128dd8	str	w10, [x19, #0x228]
0000000000128ddc	ldr	w10, [x20, #0x134]
0000000000128de0	cmp	w10, #0x0
0000000000128de4	cset	w10, ne
0000000000128de8	strb	w10, [x19, #0xf8]
0000000000128dec	ldr	w11, [x19, #0x228]
0000000000128df0	ldr	w10, [x20, #0x130]
0000000000128df4	cmp	w10, #0x0
0000000000128df8	cset	w10, ne
0000000000128dfc	strb	w10, [x19, #0xf9]
0000000000128e00	ldr	w10, [x20, #0x108]
0000000000128e04	strh	w10, [x19, #0x108]
0000000000128e08	ldr	w10, [x20, #0x10c]
0000000000128e0c	strh	w10, [x19, #0x10a]
0000000000128e10	ldr	w10, [x20, #0x110]
0000000000128e14	strh	w10, [x19, #0x10c]
0000000000128e18	mov	w10, #0x3
0000000000128e1c	strh	w10, [x19, #0x10e]
0000000000128e20	ldr	w12, [x20, #0x118]
0000000000128e24	strh	w12, [x19, #0x110]
0000000000128e28	ldr	w12, [x20, #0x11c]
0000000000128e2c	strh	w12, [x19, #0x112]
0000000000128e30	ldr	w12, [x20, #0x120]
0000000000128e34	strh	w12, [x19, #0x114]
0000000000128e38	strh	w10, [x19, #0x116]
0000000000128e3c	ldr	w10, [x20, #0x138]
0000000000128e40	lsl	w10, w10, #16
0000000000128e44	mov	w12, #0x6667
0000000000128e48	movk	w12, #0x6666, lsl #16
0000000000128e4c	smull	x10, w10, w12
0000000000128e50	lsr	x13, x10, #63
0000000000128e54	asr	x10, x10, #35
0000000000128e58	add	w10, w10, w13
0000000000128e5c	str	w10, [x19, #0x118]
0000000000128e60	ldr	w10, [x20, #0x12c]
0000000000128e64	lsl	w10, w10, #16
0000000000128e68	smull	x10, w10, w12
0000000000128e6c	lsr	x13, x10, #63
0000000000128e70	asr	x10, x10, #35
0000000000128e74	add	w10, w10, w13
0000000000128e78	str	w10, [x19, #0x11c]
0000000000128e7c	ldr	w10, [x20, #0x124]
0000000000128e80	lsl	w10, w10, #16
0000000000128e84	smull	x10, w10, w12
0000000000128e88	lsr	x13, x10, #63
0000000000128e8c	asr	x10, x10, #35
0000000000128e90	add	w10, w10, w13
0000000000128e94	ldr	w13, [x20, #0x104]
0000000000128e98	lsl	w13, w13, #16
0000000000128e9c	smull	x12, w13, w12
0000000000128ea0	str	w10, [x19, #0x120]
0000000000128ea4	lsr	x10, x12, #63
0000000000128ea8	asr	x12, x12, #35
0000000000128eac	add	w10, w12, w10
0000000000128eb0	str	w10, [x19, #0x124]
0000000000128eb4	mov	w10, #0x1fb0
0000000000128eb8	orr	w10, w11, w10
0000000000128ebc	str	w10, [x19, #0x228]
0000000000128ec0	tbnz	w8, #0x7, 0x128ed4
0000000000128ec4	mov	x12, x9
0000000000128ec8	mov	x13, x20
0000000000128ecc	cbnz	w8, 0x128ee0
0000000000128ed0	b	0x128f20
0000000000128ed4	ldr	x12, [x20, #0x8]
0000000000128ed8	cbz	x12, 0x128f20
0000000000128edc	ldr	x13, [x20]
0000000000128ee0	add	x12, x12, x13
0000000000128ee4	ldurb	w12, [x12, #-0x1]
0000000000128ee8	cmp	w12, #0x43
0000000000128eec	b.lo	0x128f20
0000000000128ef0	ldr	w10, [x20, #0x100]
0000000000128ef4	lsl	w10, w10, #16
0000000000128ef8	mov	w12, #0x6667
0000000000128efc	movk	w12, #0x6666, lsl #16
0000000000128f00	smull	x10, w10, w12
0000000000128f04	lsr	x12, x10, #63
0000000000128f08	asr	x10, x10, #35
0000000000128f0c	add	w10, w10, w12
0000000000128f10	str	w10, [x19, #0x128]
0000000000128f14	mov	w10, #0x3fb0
0000000000128f18	orr	w10, w11, w10
0000000000128f1c	str	w10, [x19, #0x228]
0000000000128f20	ldrh	w11, [x20, #0x128]
0000000000128f24	add	w11, w11, w11, lsl #2
0000000000128f28	lsl	w11, w11, #1
0000000000128f2c	strh	w11, [x19, #0x12c]
0000000000128f30	orr	w11, w10, #0x4000
0000000000128f34	str	w11, [x19, #0x228]
0000000000128f38	ldr	w11, [x20, #0x114]
0000000000128f3c	scvtf	d0, w11
0000000000128f40	tbz	w11, #0x1f, 0x128f58
0000000000128f44	adrp	x11, 2096 ; 0x958000
0000000000128f48	ldr	d1, [x11, #0x828]
0000000000128f4c	fadd	d0, d0, d1
0000000000128f50	fcmp	d0, #0.0
0000000000128f54	b.mi	0x128f4c
0000000000128f58	mov	x11, #0x40f0000000000000
0000000000128f5c	fmov	d1, x11
0000000000128f60	fmov	d2, #0.50000000
0000000000128f64	fmadd	d0, d0, d1, d2
0000000000128f68	fcvtzs	w12, d0
0000000000128f6c	mov	w11, #0x4000
0000000000128f70	movk	w11, #0x11, lsl #16
0000000000128f74	str	w12, [x19, #0x138]
0000000000128f78	ldr	w12, [x20, #0x154]
0000000000128f7c	str	w12, [x19, #0x148]
0000000000128f80	orr	w12, w10, w11
0000000000128f84	str	w12, [x19, #0x228]
0000000000128f88	tbnz	w8, #0x7, 0x128f98
0000000000128f8c	mov	x12, x20
0000000000128f90	cbnz	w8, 0x128fa4
0000000000128f94	b	0x128ff0
0000000000128f98	ldr	x9, [x20, #0x8]
0000000000128f9c	cbz	x9, 0x128ff0
0000000000128fa0	ldr	x12, [x20]
0000000000128fa4	add	x8, x9, x12
0000000000128fa8	ldurb	w8, [x8, #-0x1]
0000000000128fac	cmp	w8, #0x4f
0000000000128fb0	b.lo	0x128ff0
0000000000128fb4	add	x8, x19, #0x158
0000000000128fb8	ldr	d0, [x20, #0xe0]
0000000000128fbc	shll.4s	v0, v0, #16
0000000000128fc0	mov	w9, #0x6667
0000000000128fc4	movk	w9, #0x6666, lsl #16
; ... (truncated 242 instructions)
```

### `ChmDoc::ReadPages(std::__1::basic_istream<char, std::__1::char_traits<char>>&, std::__1::map<ChmPage*, std::__1::vector<short, std::__1::allocator<short>>, std::__1::less<ChmPage*>, std::__1::allocator<std::__1::pair<ChmPage* const, std::__1::vector<short, std::__1::allocator<short>>>>>&)`

- **符号原名**：`__ZN6ChmDoc9ReadPagesERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEERNS0_3mapIP7ChmPageNS0_6vectorIsNS0_9allocatorIsEEEENS0_4lessIS8_EENSA_INS0_4pairIKS8_SC_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：437 行

```asm
000000000012f328	sub	sp, sp, #0xa0
000000000012f32c	stp	x28, x27, [sp, #0x40]
000000000012f330	stp	x26, x25, [sp, #0x50]
000000000012f334	stp	x24, x23, [sp, #0x60]
000000000012f338	stp	x22, x21, [sp, #0x70]
000000000012f33c	stp	x20, x19, [sp, #0x80]
000000000012f340	stp	x29, x30, [sp, #0x90]
000000000012f344	add	x29, sp, #0x90
000000000012f348	str	x2, [sp, #0x8]
000000000012f34c	ldp	w8, w9, [x0, #0x24]
000000000012f350	mul	w8, w9, w8
000000000012f354	cmp	w8, #0x1
000000000012f358	b.lt	0x12f994
000000000012f35c	mov	x20, x1
000000000012f360	mov	x21, x0
000000000012f364	mov	w26, #0x0
000000000012f368	add	x22, x0, #0x38
000000000012f36c	add	x8, x0, #0x48
000000000012f370	str	x8, [sp]
000000000012f374	add	x8, sp, #0x10
000000000012f378	add	x27, x8, #0x8
000000000012f37c	adrp	x28, 2092 ; 0x95b000
000000000012f380	add	x28, x28, #0xf2e
000000000012f384	mov	w0, #0xc8
000000000012f388	bl	0x889298 ; symbol stub for: __Znwm
000000000012f38c	mov	x25, x0
000000000012f390	movi.2d	v0, #0000000000000000
000000000012f394	stp	q0, q0, [x0]
000000000012f398	stp	q0, q0, [x0, #0x20]
000000000012f39c	stp	q0, q0, [x0, #0x40]
000000000012f3a0	stp	q0, q0, [x0, #0x60]
000000000012f3a4	stp	q0, q0, [x0, #0x80]
000000000012f3a8	stp	q0, q0, [x0, #0xa0]
000000000012f3ac	strh	wzr, [x0, #0xc0]
000000000012f3b0	ldp	x9, x8, [x21, #0x40]
000000000012f3b4	cmp	x9, x8
000000000012f3b8	b.hs	0x12f3c8
000000000012f3bc	str	x25, [x9], #0x8
000000000012f3c0	str	x9, [x21, #0x40]
000000000012f3c4	b	0x12f45c
000000000012f3c8	ldr	x10, [x22]
000000000012f3cc	sub	x9, x9, x10
000000000012f3d0	asr	x19, x9, #3
000000000012f3d4	add	x9, x19, #0x1
000000000012f3d8	lsr	x11, x9, #61
000000000012f3dc	cbnz	x11, 0x12f9b4
000000000012f3e0	sub	x8, x8, x10
000000000012f3e4	asr	x10, x8, #2
000000000012f3e8	cmp	x10, x9
000000000012f3ec	csel	x9, x10, x9, hi
000000000012f3f0	mov	x10, #0x7ffffffffffffff8
000000000012f3f4	cmp	x8, x10
000000000012f3f8	mov	x8, #0x1fffffffffffffff
000000000012f3fc	csel	x1, x9, x8, lo
000000000012f400	cbz	x1, 0x12f410
000000000012f404	ldr	x0, [sp]
000000000012f408	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7ChmPageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012f40c	b	0x12f414
000000000012f410	mov	x0, #0x0
000000000012f414	add	x10, x0, x19, lsl #3
000000000012f418	mov	x9, x10
000000000012f41c	str	x25, [x9], #0x8
000000000012f420	ldp	x11, x8, [x21, #0x38]
000000000012f424	cmp	x8, x11
000000000012f428	b.eq	0x12f440
000000000012f42c	ldr	x12, [x8, #-0x8]!
000000000012f430	str	x12, [x10, #-0x8]!
000000000012f434	cmp	x8, x11
000000000012f438	b.ne	0x12f42c
000000000012f43c	ldr	x8, [x22]
000000000012f440	add	x11, x0, x1, lsl #3
000000000012f444	stp	x10, x9, [x21, #0x38]
000000000012f448	str	x11, [x21, #0x48]
000000000012f44c	cbz	x8, 0x12f45c
000000000012f450	mov	x0, x8
000000000012f454	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012f458	ldr	x9, [x21, #0x40]
000000000012f45c	ldur	x2, [x9, #-0x8]
000000000012f460	str	x2, [sp, #0x28]
000000000012f464	strh	wzr, [x2, #0xc0]
000000000012f468	ldrsb	w8, [x21, #0x17]
000000000012f46c	tbnz	w8, #0x1f, 0x12f480
000000000012f470	mov	x9, x21
000000000012f474	and	x8, x8, #0xff
000000000012f478	cbnz	w8, 0x12f48c
000000000012f47c	b	0x12f4b0
000000000012f480	ldr	x8, [x21, #0x8]
000000000012f484	cbz	x8, 0x12f4b0
000000000012f488	ldr	x9, [x21]
000000000012f48c	add	x8, x8, x9
000000000012f490	ldurb	w8, [x8, #-0x1]
000000000012f494	cmp	w8, #0x61
000000000012f498	b.lo	0x12f4b0
000000000012f49c	mov	x0, x21
000000000012f4a0	mov	x1, x20
000000000012f4a4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012f4a8	ldr	x2, [sp, #0x28]
000000000012f4ac	strh	w0, [x2, #0xc0]
000000000012f4b0	mov	x0, x21
000000000012f4b4	mov	x1, x20
000000000012f4b8	bl	__ZN6ChmDoc17ReadAtomsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
000000000012f4bc	ldr	x2, [sp, #0x28]
000000000012f4c0	mov	x0, x21
000000000012f4c4	mov	x1, x20
000000000012f4c8	bl	__ZN6ChmDoc17ReadBondsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
000000000012f4cc	ldr	x2, [sp, #0x28]
000000000012f4d0	mov	x0, x21
000000000012f4d4	mov	x1, x20
000000000012f4d8	bl	__ZN6ChmDoc19ReadCirclesFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
000000000012f4dc	stp	xzr, xzr, [x27]
000000000012f4e0	str	x27, [sp, #0x10]
000000000012f4e4	ldr	x2, [sp, #0x28]
000000000012f4e8	ldp	x8, x9, [x2, #0x18]
000000000012f4ec	cmp	x9, x8
000000000012f4f0	b.eq	0x12f55c
000000000012f4f4	mov	x23, #0x0
000000000012f4f8	ldr	x8, [x8, x23, lsl #3]
000000000012f4fc	ldrsb	w9, [x8, #0x5]
000000000012f500	cmp	w9, #0x1
000000000012f504	b.lt	0x12f548
000000000012f508	ldrsh	w8, [x8]
000000000012f50c	str	w8, [sp, #0x38]
000000000012f510	add	x0, sp, #0x10
000000000012f514	add	x1, sp, #0x38
000000000012f518	add	x2, sp, #0x38
000000000012f51c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000012f520	ldr	x8, [sp, #0x28]
000000000012f524	ldr	x8, [x8, #0x18]
000000000012f528	ldr	x8, [x8, x23, lsl #3]
000000000012f52c	ldrsh	w8, [x8, #0x2]
000000000012f530	str	w8, [sp, #0x38]
000000000012f534	add	x0, sp, #0x10
000000000012f538	add	x1, sp, #0x38
000000000012f53c	add	x2, sp, #0x38
000000000012f540	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000012f544	ldr	x2, [sp, #0x28]
000000000012f548	add	x23, x23, #0x1
000000000012f54c	ldp	x8, x9, [x2, #0x18]
000000000012f550	sub	x9, x9, x8
000000000012f554	cmp	x23, x9, asr #3
000000000012f558	b.lo	0x12f4f8
000000000012f55c	ldp	x8, x9, [x2]
000000000012f560	subs	x10, x9, x8
000000000012f564	b.eq	0x12f65c
000000000012f568	mov	x9, #0x0
000000000012f56c	asr	x11, x10, #3
000000000012f570	ldr	x10, [sp, #0x18]
000000000012f574	cmp	x11, #0x1
000000000012f578	csinc	x11, x11, xzr, hi
000000000012f57c	ldr	x12, [x8, x9, lsl #3]
000000000012f580	ldrb	w13, [x12, #0x4]
000000000012f584	ldr	x16, [sp, #0x18]
000000000012f588	cmp	w13, #0x0
000000000012f58c	ccmp	x16, #0x0, #0x4, eq
000000000012f590	b.eq	0x12f5d8
000000000012f594	mov	x17, x27
000000000012f598	mov	x13, x16
000000000012f59c	mov	x14, x17
000000000012f5a0	ldrsw	x15, [x16, #0x1c]
000000000012f5a4	add	x16, x16, #0x8
000000000012f5a8	cmp	x9, x15
000000000012f5ac	csel	x16, x16, x13, gt
000000000012f5b0	csel	x17, x17, x13, gt
000000000012f5b4	ldr	x16, [x16]
000000000012f5b8	cbnz	x16, 0x12f598
000000000012f5bc	cmp	x17, x27
000000000012f5c0	b.eq	0x12f5d8
000000000012f5c4	cmp	x9, x15
000000000012f5c8	csel	x13, x14, x13, gt
000000000012f5cc	ldrsw	x13, [x13, #0x1c]
000000000012f5d0	cmp	x9, x13
000000000012f5d4	b.ge	0x12f648
000000000012f5d8	ldrsb	w13, [x12, #0x1f]
000000000012f5dc	tbnz	w13, #0x1f, 0x12f5ec
000000000012f5e0	and	x13, x13, #0xff
000000000012f5e4	cbnz	x13, 0x12f650
000000000012f5e8	b	0x12f5f4
000000000012f5ec	ldr	x13, [x12, #0x10]
000000000012f5f0	cbnz	x13, 0x12f650
000000000012f5f4	cbz	x10, 0x12f640
000000000012f5f8	mov	x16, x27
000000000012f5fc	mov	x17, x10
000000000012f600	mov	x13, x17
000000000012f604	mov	x14, x16
000000000012f608	ldrsw	x15, [x17, #0x1c]
000000000012f60c	add	x16, x17, #0x8
000000000012f610	cmp	x9, x15
000000000012f614	csel	x17, x16, x17, gt
000000000012f618	csel	x16, x14, x13, gt
000000000012f61c	ldr	x17, [x17]
000000000012f620	cbnz	x17, 0x12f600
000000000012f624	cmp	x16, x27
000000000012f628	b.eq	0x12f640
000000000012f62c	cmp	x9, x15
000000000012f630	csel	x13, x14, x13, gt
000000000012f634	ldrsw	x13, [x13, #0x1c]
000000000012f638	cmp	x9, x13
000000000012f63c	b.ge	0x12f650
000000000012f640	mov	w13, #0x0
000000000012f644	b	0x12f64c
000000000012f648	mov	w13, #0x7
000000000012f64c	strb	w13, [x12, #0x4]
000000000012f650	add	x9, x9, #0x1
000000000012f654	cmp	x9, x11
000000000012f658	b.ne	0x12f57c
000000000012f65c	mov	x0, x21
000000000012f660	mov	x1, x20
000000000012f664	bl	__ZN6ChmDoc19ReadCutOutsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
000000000012f668	ldrsb	w9, [x21, #0x17]
000000000012f66c	and	w8, w9, #0xff
000000000012f670	tbnz	w9, #0x1f, 0x12f684
000000000012f674	cbz	w8, 0x12f6f4
000000000012f678	and	x9, x9, #0xff
000000000012f67c	mov	x10, x21
000000000012f680	b	0x12f690
000000000012f684	ldr	x9, [x21, #0x8]
000000000012f688	cbz	x9, 0x12f6f4
000000000012f68c	ldr	x10, [x21]
000000000012f690	add	x9, x9, x10
000000000012f694	ldurb	w9, [x9, #-0x1]
000000000012f698	cmp	w9, #0x35
000000000012f69c	b.lo	0x12f6b4
000000000012f6a0	ldr	x2, [sp, #0x28]
000000000012f6a4	mov	x0, x21
000000000012f6a8	mov	x1, x20
000000000012f6ac	bl	__ZN6ChmDoc18ReadArrowsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
000000000012f6b0	ldrb	w8, [x21, #0x17]
000000000012f6b4	tbnz	w8, #0x7, 0x12f6c8
000000000012f6b8	cbz	w8, 0x12f6f4
000000000012f6bc	mov	w8, w8
000000000012f6c0	mov	x9, x21
000000000012f6c4	b	0x12f6d4
000000000012f6c8	ldr	x8, [x21, #0x8]
000000000012f6cc	cbz	x8, 0x12f6f4
000000000012f6d0	ldr	x9, [x21]
000000000012f6d4	add	x8, x8, x9
000000000012f6d8	ldurb	w8, [x8, #-0x1]
000000000012f6dc	cmp	w8, #0x4c
000000000012f6e0	b.lo	0x12f6f4
000000000012f6e4	ldr	x2, [sp, #0x28]
000000000012f6e8	mov	x0, x21
000000000012f6ec	mov	x1, x20
000000000012f6f0	bl	__ZN6ChmDoc19ReadSplinesFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
000000000012f6f4	ldr	x2, [sp, #0x28]
000000000012f6f8	mov	x0, x21
000000000012f6fc	mov	x1, x20
000000000012f700	bl	__ZN6ChmDoc20ReadCaptionsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
000000000012f704	ldrsb	w9, [x21, #0x17]
000000000012f708	and	w8, w9, #0xff
000000000012f70c	tbnz	w9, #0x1f, 0x12f720
; ... (truncated 187 instructions)
```

### `ChmDoc::ReadAtomsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc17ReadAtomsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：413 行

```asm
0000000000129560	sub	sp, sp, #0xb0
0000000000129564	stp	x28, x27, [sp, #0x50]
0000000000129568	stp	x26, x25, [sp, #0x60]
000000000012956c	stp	x24, x23, [sp, #0x70]
0000000000129570	stp	x22, x21, [sp, #0x80]
0000000000129574	stp	x20, x19, [sp, #0x90]
0000000000129578	stp	x29, x30, [sp, #0xa0]
000000000012957c	add	x29, sp, #0xa0
0000000000129580	mov	x19, x2
0000000000129584	mov	x21, x1
0000000000129588	mov	x20, x0
000000000012958c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129590	lsl	w9, w0, #16
0000000000129594	sxth	w8, w0
0000000000129598	stp	w8, w9, [sp]
000000000012959c	cmp	w9, #0x1
00000000001295a0	b.lt	0x1296cc
00000000001295a4	mov	w24, #0x0
00000000001295a8	add	x8, x19, #0x10
00000000001295ac	str	x8, [sp, #0x8]
00000000001295b0	ldr	w8, [sp]
00000000001295b4	cmp	w8, #0x1
00000000001295b8	csinc	w25, w8, wzr, gt
00000000001295bc	mov	w26, #0x1
00000000001295c0	mov	w27, #0x30000
00000000001295c4	mov	w28, #0x2
00000000001295c8	mov	w0, #0x40
00000000001295cc	bl	0x889298 ; symbol stub for: __Znwm
00000000001295d0	mov	x23, x0
00000000001295d4	str	wzr, [x0]
00000000001295d8	strb	w26, [x0, #0x4]
00000000001295dc	movi.2d	v0, #0000000000000000
00000000001295e0	stur	q0, [x0, #0x6]
00000000001295e4	stur	q0, [x0, #0x16]
00000000001295e8	stur	x27, [x0, #0x26]
00000000001295ec	strh	wzr, [x0, #0x2e]
00000000001295f0	strb	w28, [x0, #0x30]
00000000001295f4	stur	xzr, [x0, #0x31]
00000000001295f8	mov	x0, x20
00000000001295fc	mov	x1, x21
0000000000129600	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129604	strh	w0, [x23, #0x2]
0000000000129608	mov	x0, x20
000000000012960c	mov	x1, x21
0000000000129610	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129614	strh	w0, [x23]
0000000000129618	ldp	x9, x8, [x19, #0x8]
000000000012961c	cmp	x9, x8
0000000000129620	b.hs	0x129630
0000000000129624	str	x23, [x9], #0x8
0000000000129628	str	x9, [x19, #0x8]
000000000012962c	b	0x1296c0
0000000000129630	ldr	x10, [x19]
0000000000129634	sub	x9, x9, x10
0000000000129638	asr	x22, x9, #3
000000000012963c	add	x9, x22, #0x1
0000000000129640	lsr	x11, x9, #61
0000000000129644	cbnz	x11, 0x129b8c
0000000000129648	sub	x8, x8, x10
000000000012964c	asr	x10, x8, #2
0000000000129650	cmp	x10, x9
0000000000129654	csel	x9, x10, x9, hi
0000000000129658	mov	x10, #0x7ffffffffffffff8
000000000012965c	cmp	x8, x10
0000000000129660	mov	x8, #0x1fffffffffffffff
0000000000129664	csel	x1, x9, x8, lo
0000000000129668	cbz	x1, 0x129678
000000000012966c	ldr	x0, [sp, #0x8]
0000000000129670	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7ChmAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000129674	b	0x12967c
0000000000129678	mov	x0, #0x0
000000000012967c	add	x9, x0, x22, lsl #3
0000000000129680	mov	x10, x9
0000000000129684	str	x23, [x10], #0x8
0000000000129688	ldp	x11, x8, [x19]
000000000012968c	cmp	x8, x11
0000000000129690	b.eq	0x1296a8
0000000000129694	ldr	x12, [x8, #-0x8]!
0000000000129698	str	x12, [x9, #-0x8]!
000000000012969c	cmp	x8, x11
00000000001296a0	b.ne	0x129694
00000000001296a4	ldr	x8, [x19]
00000000001296a8	add	x11, x0, x1, lsl #3
00000000001296ac	stp	x9, x10, [x19]
00000000001296b0	str	x11, [x19, #0x10]
00000000001296b4	cbz	x8, 0x1296c0
00000000001296b8	mov	x0, x8
00000000001296bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001296c0	add	w24, w24, #0x1
00000000001296c4	cmp	w24, w25
00000000001296c8	b.ne	0x1295c8
00000000001296cc	ldrsb	w8, [x20, #0x17]
00000000001296d0	tbnz	w8, #0x1f, 0x1296e4
00000000001296d4	mov	x9, x20
00000000001296d8	and	x8, x8, #0xff
00000000001296dc	cbnz	w8, 0x1296f0
00000000001296e0	b	0x129700
00000000001296e4	ldr	x8, [x20, #0x8]
00000000001296e8	cbz	x8, 0x129700
00000000001296ec	ldr	x9, [x20]
00000000001296f0	add	x8, x8, x9
00000000001296f4	ldurb	w8, [x8, #-0x1]
00000000001296f8	cmp	w8, #0x44
00000000001296fc	b.hs	0x129748
0000000000129700	ldr	w8, [sp, #0x4]
0000000000129704	cmp	w8, #0x1
0000000000129708	b.lt	0x129788
000000000012970c	mov	x22, #0x0
0000000000129710	ldr	w8, [sp]
0000000000129714	cmp	w8, #0x1
0000000000129718	csinc	w8, w8, wzr, gt
000000000012971c	ubfiz	x23, x8, #3, #32
0000000000129720	mov	x0, x20
0000000000129724	mov	x1, x21
0000000000129728	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012972c	ldr	x8, [x19]
0000000000129730	ldr	x8, [x8, x22]
0000000000129734	strb	w0, [x8, #0x4]
0000000000129738	add	x22, x22, #0x8
000000000012973c	cmp	x23, x22
0000000000129740	b.ne	0x129720
0000000000129744	b	0x129788
0000000000129748	ldr	w8, [sp, #0x4]
000000000012974c	cmp	w8, #0x1
0000000000129750	b.lt	0x129788
0000000000129754	mov	x22, #0x0
0000000000129758	ldr	w8, [sp]
000000000012975c	cmp	w8, #0x1
0000000000129760	csinc	w8, w8, wzr, gt
0000000000129764	ubfiz	x23, x8, #3, #32
0000000000129768	mov	x1, x21
000000000012976c	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129770	ldr	x8, [x19]
0000000000129774	ldr	x8, [x8, x22]
0000000000129778	strb	w0, [x8, #0x4]
000000000012977c	add	x22, x22, #0x8
0000000000129780	cmp	x23, x22
0000000000129784	b.ne	0x129768
0000000000129788	ldrsb	w9, [x20, #0x17]
000000000012978c	and	w8, w9, #0xff
0000000000129790	tbnz	w9, #0x1f, 0x1297a4
0000000000129794	cbz	w8, 0x1299e0
0000000000129798	and	x9, x9, #0xff
000000000012979c	mov	x10, x20
00000000001297a0	b	0x1297b0
00000000001297a4	ldr	x9, [x20, #0x8]
00000000001297a8	cbz	x9, 0x12985c
00000000001297ac	ldr	x10, [x20]
00000000001297b0	add	x9, x9, x10
00000000001297b4	ldurb	w9, [x9, #-0x1]
00000000001297b8	cmp	w9, #0x4b
00000000001297bc	ldr	w9, [sp, #0x4]
00000000001297c0	ccmp	w9, #0x1, #0x8, hs
00000000001297c4	b.lt	0x129848
00000000001297c8	mov	x22, #0x0
00000000001297cc	ldr	w8, [sp]
00000000001297d0	cmp	w8, #0x1
00000000001297d4	csinc	w8, w8, wzr, gt
00000000001297d8	ubfiz	x23, x8, #3, #32
00000000001297dc	mov	x0, x20
00000000001297e0	mov	x1, x21
00000000001297e4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001297e8	ldr	x8, [x19]
00000000001297ec	ldr	x8, [x8, x22]
00000000001297f0	strh	w0, [x8, #0x6]
00000000001297f4	ldrsb	w9, [x20, #0x17]
00000000001297f8	tbnz	w9, #0x1f, 0x12980c
00000000001297fc	mov	x10, x20
0000000000129800	and	x9, x9, #0xff
0000000000129804	cbnz	w9, 0x129818
0000000000129808	b	0x129838
000000000012980c	ldr	x9, [x20, #0x8]
0000000000129810	cbz	x9, 0x129838
0000000000129814	ldr	x10, [x20]
0000000000129818	add	x9, x9, x10
000000000012981c	ldurb	w9, [x9, #-0x1]
0000000000129820	cmp	w9, #0x61
0000000000129824	b.lo	0x129838
0000000000129828	ldrsh	w9, [x19, #0xc0]
000000000012982c	cmp	w9, w0, sxth
0000000000129830	b.ge	0x129838
0000000000129834	strh	wzr, [x8, #0x6]
0000000000129838	add	x22, x22, #0x8
000000000012983c	cmp	x23, x22
0000000000129840	b.ne	0x1297dc
0000000000129844	ldrb	w8, [x20, #0x17]
0000000000129848	tbnz	w8, #0x7, 0x12985c
000000000012984c	cbz	w8, 0x1299e0
0000000000129850	mov	w8, w8
0000000000129854	mov	x9, x20
0000000000129858	b	0x129868
000000000012985c	ldr	x8, [x20, #0x8]
0000000000129860	cbz	x8, 0x1299e0
0000000000129864	ldr	x9, [x20]
0000000000129868	add	x8, x8, x9
000000000012986c	ldurb	w8, [x8, #-0x1]
0000000000129870	cmp	w8, #0x5a
0000000000129874	b.lo	0x1299e0
0000000000129878	mov	x0, x20
000000000012987c	mov	x1, x21
0000000000129880	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129884	lsl	w8, w0, #16
0000000000129888	cmp	w8, #0x1
000000000012988c	b.lt	0x1299e0
0000000000129890	and	w8, w0, #0xffff
0000000000129894	add	x9, sp, #0x10
0000000000129898	orr	x22, x9, #0x6
000000000012989c	add	x23, x9, #0x2a
00000000001298a0	cmp	w8, #0x1
00000000001298a4	csinc	w26, w8, wzr, gt
00000000001298a8	mov	w27, #0x1
00000000001298ac	mov	w28, #0x3
00000000001298b0	mov	w25, #0x2
00000000001298b4	mov	x0, x20
00000000001298b8	mov	x1, x21
00000000001298bc	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001298c0	str	wzr, [sp, #0x10]
00000000001298c4	strb	w27, [sp, #0x14]
00000000001298c8	movi.2d	v0, #0000000000000000
00000000001298cc	stp	q0, q0, [x22]
00000000001298d0	strh	wzr, [x22, #0x20]
00000000001298d4	strh	w28, [sp, #0x38]
00000000001298d8	str	wzr, [x23]
00000000001298dc	strh	wzr, [x23, #0x4]
00000000001298e0	strb	w25, [sp, #0x40]
00000000001298e4	stur	xzr, [sp, #0x41]
00000000001298e8	and	w8, w0, #0xffff
00000000001298ec	ldp	x9, x10, [x19]
00000000001298f0	sub	x10, x10, x9
00000000001298f4	cmp	x8, x10, asr #3
00000000001298f8	b.hs	0x129904
00000000001298fc	ldr	x24, [x9, x8, lsl #3]
0000000000129900	b	0x129908
0000000000129904	add	x24, sp, #0x10
0000000000129908	mov	x0, x20
000000000012990c	mov	x1, x21
0000000000129910	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129914	strh	w0, [x24, #0x2c]
0000000000129918	mov	x1, x21
000000000012991c	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129920	strb	w0, [x24, #0x2e]
0000000000129924	mov	x1, x21
0000000000129928	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012992c	strb	w0, [x24, #0x2f]
0000000000129930	mov	x1, x21
0000000000129934	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129938	strb	w0, [x24, #0x30]
000000000012993c	mov	x1, x21
0000000000129940	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129944	strb	w0, [x24, #0x31]
; ... (truncated 163 instructions)
```

### `ChmDoc::ReadSplinesFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc20ReadSplinesFromScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：385 行

```asm
000000000012beac	sub	sp, sp, #0x90
000000000012beb0	stp	x28, x27, [sp, #0x30]
000000000012beb4	stp	x26, x25, [sp, #0x40]
000000000012beb8	stp	x24, x23, [sp, #0x50]
000000000012bebc	stp	x22, x21, [sp, #0x60]
000000000012bec0	stp	x20, x19, [sp, #0x70]
000000000012bec4	stp	x29, x30, [sp, #0x80]
000000000012bec8	add	x29, sp, #0x80
000000000012becc	mov	x23, x2
000000000012bed0	mov	x20, x1
000000000012bed4	mov	x21, x0
000000000012bed8	add	x9, x2, #0x78
000000000012bedc	add	x8, x2, #0x88
000000000012bee0	stp	x8, x9, [sp, #0x8]
000000000012bee4	mov	w25, #0x3
000000000012bee8	str	x2, [sp, #0x18]
000000000012beec	mov	w0, #0x28
000000000012bef0	bl	0x889298 ; symbol stub for: __Znwm
000000000012bef4	strh	wzr, [x0]
000000000012bef8	strb	wzr, [x0, #0x2]
000000000012befc	stp	xzr, xzr, [x0, #0x10]
000000000012bf00	str	xzr, [x0, #0x8]
000000000012bf04	str	w25, [x0, #0x20]
000000000012bf08	str	x0, [sp, #0x28]
000000000012bf0c	mov	x0, x21
000000000012bf10	mov	x1, x20
000000000012bf14	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bf18	mov	x24, x0
000000000012bf1c	lsl	w26, w0, #16
000000000012bf20	cmn	w26, #0x10, lsl #12
000000000012bf24	b.eq	0x12c3c8
000000000012bf28	mov	x0, x21
000000000012bf2c	mov	x1, x20
000000000012bf30	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bf34	ldr	x9, [sp, #0x28]
000000000012bf38	strh	w0, [x9]
000000000012bf3c	ldrsb	w10, [x21, #0x17]
000000000012bf40	and	w8, w10, #0xff
000000000012bf44	tbnz	w10, #0x1f, 0x12bf58
000000000012bf48	cbz	w8, 0x12c014
000000000012bf4c	and	x10, x10, #0xff
000000000012bf50	mov	x11, x21
000000000012bf54	b	0x12bf64
000000000012bf58	ldr	x10, [x21, #0x8]
000000000012bf5c	cbz	x10, 0x12c014
000000000012bf60	ldr	x11, [x21]
000000000012bf64	add	x10, x10, x11
000000000012bf68	ldurb	w10, [x10, #-0x1]
000000000012bf6c	cmp	w10, #0x61
000000000012bf70	b.lo	0x12bf88
000000000012bf74	ldrsh	w10, [x23, #0xc0]
000000000012bf78	cmp	w10, w0, sxth
000000000012bf7c	b.ge	0x12bf88
000000000012bf80	strh	wzr, [x9]
000000000012bf84	ldrb	w8, [x21, #0x17]
000000000012bf88	tbnz	w8, #0x7, 0x12bf9c
000000000012bf8c	cbz	w8, 0x12c014
000000000012bf90	mov	w9, w8
000000000012bf94	mov	x10, x21
000000000012bf98	b	0x12bfa8
000000000012bf9c	ldr	x9, [x21, #0x8]
000000000012bfa0	cbz	x9, 0x12c014
000000000012bfa4	ldr	x10, [x21]
000000000012bfa8	add	x9, x9, x10
000000000012bfac	ldurb	w9, [x9, #-0x1]
000000000012bfb0	cmp	w9, #0x43
000000000012bfb4	b.lo	0x12bfd0
000000000012bfb8	mov	x0, x21
000000000012bfbc	mov	x1, x20
000000000012bfc0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bfc4	ldr	x8, [sp, #0x28]
000000000012bfc8	strh	w0, [x8, #0x22]
000000000012bfcc	ldrb	w8, [x21, #0x17]
000000000012bfd0	tbnz	w8, #0x7, 0x12bfe4
000000000012bfd4	cbz	w8, 0x12c014
000000000012bfd8	mov	w8, w8
000000000012bfdc	mov	x9, x21
000000000012bfe0	b	0x12bff0
000000000012bfe4	ldr	x8, [x21, #0x8]
000000000012bfe8	cbz	x8, 0x12c014
000000000012bfec	ldr	x9, [x21]
000000000012bff0	add	x8, x8, x9
000000000012bff4	ldurb	w8, [x8, #-0x1]
000000000012bff8	cmp	w8, #0x38
000000000012bffc	b.lo	0x12c014
000000000012c000	mov	x0, x21
000000000012c004	mov	x1, x20
000000000012c008	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c00c	ldr	x8, [sp, #0x28]
000000000012c010	strb	w0, [x8, #0x2]
000000000012c014	sxth	w27, w24
000000000012c018	str	w26, [sp, #0x24]
000000000012c01c	cmp	w26, #0x1
000000000012c020	b.lt	0x12c114
000000000012c024	mov	w28, #0x0
000000000012c028	cmp	w27, #0x1
000000000012c02c	csinc	w23, w27, wzr, gt
000000000012c030	mov	x0, x21
000000000012c034	mov	x1, x20
000000000012c038	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c03c	mov	x25, x0
000000000012c040	mov	x0, x21
000000000012c044	mov	x1, x20
000000000012c048	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c04c	mov	x26, x0
000000000012c050	ldr	x19, [sp, #0x28]
000000000012c054	ldr	x8, [x19, #0x10]
000000000012c058	mov	x0, x19
000000000012c05c	ldr	x9, [x0, #0x18]!
000000000012c060	cmp	x8, x9
000000000012c064	b.eq	0x12c078
000000000012c068	bfi	w26, w25, #16, #16
000000000012c06c	str	w26, [x8], #0x4
000000000012c070	str	x8, [x19, #0x10]
000000000012c074	b	0x12c108
000000000012c078	add	x24, x19, #0x8
000000000012c07c	ldr	x9, [x24]
000000000012c080	sub	x8, x8, x9
000000000012c084	asr	x22, x8, #2
000000000012c088	add	x9, x22, #0x1
000000000012c08c	lsr	x10, x9, #62
000000000012c090	cbnz	x10, 0x12c454
000000000012c094	asr	x10, x8, #1
000000000012c098	cmp	x10, x9
000000000012c09c	csel	x9, x10, x9, hi
000000000012c0a0	mov	x10, #0x7ffffffffffffffc
000000000012c0a4	cmp	x8, x10
000000000012c0a8	mov	x8, #0x3fffffffffffffff
000000000012c0ac	csel	x1, x9, x8, lo
000000000012c0b0	cbz	x1, 0x12c0bc
000000000012c0b4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8ChmPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000012c0b8	b	0x12c0c0
000000000012c0bc	mov	x0, #0x0
000000000012c0c0	add	x9, x0, x22, lsl #2
000000000012c0c4	bfi	w26, w25, #16, #16
000000000012c0c8	mov	x10, x9
000000000012c0cc	str	w26, [x10], #0x4
000000000012c0d0	ldp	x11, x8, [x19, #0x8]
000000000012c0d4	cmp	x8, x11
000000000012c0d8	b.eq	0x12c0f0
000000000012c0dc	ldr	w12, [x8, #-0x4]!
000000000012c0e0	str	w12, [x9, #-0x4]!
000000000012c0e4	cmp	x8, x11
000000000012c0e8	b.ne	0x12c0dc
000000000012c0ec	ldr	x8, [x24]
000000000012c0f0	add	x11, x0, x1, lsl #2
000000000012c0f4	stp	x9, x10, [x19, #0x8]
000000000012c0f8	str	x11, [x19, #0x18]
000000000012c0fc	cbz	x8, 0x12c108
000000000012c100	mov	x0, x8
000000000012c104	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012c108	add	w28, w28, #0x1
000000000012c10c	cmp	w28, w23
000000000012c110	b.ne	0x12c030
000000000012c114	ldrsb	w8, [x21, #0x17]
000000000012c118	tbnz	w8, #0x1f, 0x12c12c
000000000012c11c	mov	x9, x21
000000000012c120	and	x8, x8, #0xff
000000000012c124	cbnz	w8, 0x12c138
000000000012c128	b	0x12c148
000000000012c12c	ldr	x8, [x21, #0x8]
000000000012c130	cbz	x8, 0x12c148
000000000012c134	ldr	x9, [x21]
000000000012c138	add	x8, x8, x9
000000000012c13c	ldurb	w8, [x8, #-0x1]
000000000012c140	cmp	w8, #0x37
000000000012c144	b.hs	0x12c2fc
000000000012c148	ldr	x23, [sp, #0x28]
000000000012c14c	mov	x24, x23
000000000012c150	ldr	x8, [x24, #0x8]!
000000000012c154	add	x9, x8, w27, sxtw #2
000000000012c158	ldurh	w10, [x9, #-0x4]
000000000012c15c	lsl	w10, w10, #1
000000000012c160	ldurh	w11, [x9, #-0x8]
000000000012c164	sub	w19, w10, w11
000000000012c168	ldurh	w10, [x9, #-0x2]
000000000012c16c	lsl	w10, w10, #1
000000000012c170	ldurh	w9, [x9, #-0x6]
000000000012c174	sub	w25, w10, w9
000000000012c178	ldr	x9, [x23, #0x10]
000000000012c17c	mov	x0, x23
000000000012c180	ldr	x10, [x0, #0x18]!
000000000012c184	cmp	x9, x10
000000000012c188	b.eq	0x12c19c
000000000012c18c	bfi	w19, w25, #16, #16
000000000012c190	str	w19, [x9], #0x4
000000000012c194	str	x9, [x23, #0x10]
000000000012c198	b	0x12c224
000000000012c19c	sub	x8, x9, x8
000000000012c1a0	asr	x22, x8, #2
000000000012c1a4	add	x9, x22, #0x1
000000000012c1a8	lsr	x10, x9, #62
000000000012c1ac	cbnz	x10, 0x12c460
000000000012c1b0	asr	x10, x8, #1
000000000012c1b4	cmp	x10, x9
000000000012c1b8	csel	x9, x10, x9, hi
000000000012c1bc	mov	x10, #0x7ffffffffffffffc
000000000012c1c0	cmp	x8, x10
000000000012c1c4	mov	x8, #0x3fffffffffffffff
000000000012c1c8	csel	x1, x9, x8, lo
000000000012c1cc	cbz	x1, 0x12c1d8
000000000012c1d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8ChmPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000012c1d4	b	0x12c1dc
000000000012c1d8	mov	x0, #0x0
000000000012c1dc	add	x9, x0, x22, lsl #2
000000000012c1e0	bfi	w19, w25, #16, #16
000000000012c1e4	mov	x10, x9
000000000012c1e8	str	w19, [x10], #0x4
000000000012c1ec	ldp	x11, x8, [x23, #0x8]
000000000012c1f0	cmp	x8, x11
000000000012c1f4	b.eq	0x12c20c
000000000012c1f8	ldr	w12, [x8, #-0x4]!
000000000012c1fc	str	w12, [x9, #-0x4]!
000000000012c200	cmp	x8, x11
000000000012c204	b.ne	0x12c1f8
000000000012c208	ldr	x8, [x24]
000000000012c20c	add	x11, x0, x1, lsl #2
000000000012c210	stp	x9, x10, [x23, #0x8]
000000000012c214	str	x11, [x23, #0x18]
000000000012c218	cbz	x8, 0x12c224
000000000012c21c	mov	x0, x8
000000000012c220	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012c224	ldr	x23, [sp, #0x28]
000000000012c228	mov	x24, x23
000000000012c22c	ldr	x8, [x24, #0x8]!
000000000012c230	ldrh	w9, [x8, #0x4]
000000000012c234	lsl	w9, w9, #1
000000000012c238	ldrh	w10, [x8, #0x8]
000000000012c23c	sub	w19, w9, w10
000000000012c240	ldrh	w9, [x8, #0x6]
000000000012c244	lsl	w9, w9, #1
000000000012c248	ldrh	w10, [x8, #0xa]
000000000012c24c	sub	w25, w9, w10
000000000012c250	ldr	x9, [x23, #0x10]
000000000012c254	mov	x0, x23
000000000012c258	ldr	x10, [x0, #0x18]!
000000000012c25c	cmp	x9, x10
000000000012c260	b.eq	0x12c274
000000000012c264	bfi	w19, w25, #16, #16
000000000012c268	str	w19, [x9], #0x4
000000000012c26c	str	x9, [x23, #0x10]
000000000012c270	b	0x12c2fc
000000000012c274	sub	x8, x9, x8
000000000012c278	asr	x22, x8, #2
000000000012c27c	add	x9, x22, #0x1
000000000012c280	lsr	x10, x9, #62
000000000012c284	cbnz	x10, 0x12c460
000000000012c288	asr	x10, x8, #1
000000000012c28c	cmp	x10, x9
000000000012c290	csel	x9, x10, x9, hi
; ... (truncated 135 instructions)
```

### `ChmDoc::ReadBondsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc17ReadBondsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：342 行

```asm
000000000012a07c	sub	sp, sp, #0x90
000000000012a080	stp	x28, x27, [sp, #0x30]
000000000012a084	stp	x26, x25, [sp, #0x40]
000000000012a088	stp	x24, x23, [sp, #0x50]
000000000012a08c	stp	x22, x21, [sp, #0x60]
000000000012a090	stp	x20, x19, [sp, #0x70]
000000000012a094	stp	x29, x30, [sp, #0x80]
000000000012a098	add	x29, sp, #0x80
000000000012a09c	mov	x19, x2
000000000012a0a0	mov	x20, x1
000000000012a0a4	mov	x21, x0
000000000012a0a8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a0ac	lsl	w8, w0, #16
000000000012a0b0	cmp	w8, #0x1
000000000012a0b4	b.lt	0x12a344
000000000012a0b8	mov	w25, #0x0
000000000012a0bc	and	w8, w0, #0xffff
000000000012a0c0	add	x23, x19, #0x18
000000000012a0c4	add	x9, x19, #0x28
000000000012a0c8	str	x9, [sp, #0x8]
000000000012a0cc	cmp	w8, #0x1
000000000012a0d0	csinc	w26, w8, wzr, gt
000000000012a0d4	mov	x27, #0x3ffff0000
000000000012a0d8	mov	w28, #0xff
000000000012a0dc	mov	w0, #0x14
000000000012a0e0	bl	0x889298 ; symbol stub for: __Znwm
000000000012a0e4	mov	x22, x0
000000000012a0e8	str	wzr, [x0]
000000000012a0ec	stur	x27, [x0, #0x4]
000000000012a0f0	stp	wzr, wzr, [x0, #0xc]
000000000012a0f4	mov	x0, x21
000000000012a0f8	mov	x1, x20
000000000012a0fc	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a100	strh	w0, [x22]
000000000012a104	mov	x0, x21
000000000012a108	mov	x1, x20
000000000012a10c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a110	strh	w0, [x22, #0x2]
000000000012a114	mov	x1, x20
000000000012a118	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a11c	strb	w0, [x22, #0x5]
000000000012a120	mov	x1, x20
000000000012a124	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a128	strb	w0, [x22, #0x4]
000000000012a12c	ldrsb	w8, [x21, #0x17]
000000000012a130	tbnz	w8, #0x1f, 0x12a144
000000000012a134	mov	x9, x21
000000000012a138	and	x8, x8, #0xff
000000000012a13c	cbnz	w8, 0x12a150
000000000012a140	b	0x12a174
000000000012a144	ldr	x8, [x21, #0x8]
000000000012a148	cbz	x8, 0x12a174
000000000012a14c	ldr	x9, [x21]
000000000012a150	add	x8, x8, x9
000000000012a154	ldurb	w8, [x8, #-0x1]
000000000012a158	cmp	w8, #0x62
000000000012a15c	b.ne	0x12a174
000000000012a160	mov	x0, x21
000000000012a164	mov	x1, x20
000000000012a168	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a16c	strh	w0, [x22, #0x8]
000000000012a170	ldrb	w0, [x22, #0x4]
000000000012a174	bics	wzr, w28, w0
000000000012a178	b.eq	0x12a1d8
000000000012a17c	ldrb	w8, [x22, #0x5]
000000000012a180	cbz	w8, 0x12a290
000000000012a184	ldrsh	w9, [x22]
000000000012a188	tbnz	w9, #0x1f, 0x12a4c4
000000000012a18c	and	x10, x9, #0xffff
000000000012a190	ldp	x11, x9, [x19]
000000000012a194	sub	x9, x9, x11
000000000012a198	asr	x9, x9, #3
000000000012a19c	cmp	x9, x10
000000000012a1a0	b.ls	0x12a4c4
000000000012a1a4	ldrsh	w10, [x22, #0x2]
000000000012a1a8	tbnz	w10, #0x1f, 0x12a4c4
000000000012a1ac	and	x10, x10, #0xffff
000000000012a1b0	cmp	x9, x10
000000000012a1b4	b.ls	0x12a4c4
000000000012a1b8	ldrsb	w11, [x21, #0x17]
000000000012a1bc	and	x9, x11, #0xff
000000000012a1c0	and	w10, w11, #0xff
000000000012a1c4	tbnz	w11, #0x1f, 0x12a1e0
000000000012a1c8	mov	x11, x9
000000000012a1cc	mov	x12, x21
000000000012a1d0	cbnz	w10, 0x12a1ec
000000000012a1d4	b	0x12a1fc
000000000012a1d8	strb	wzr, [x22, #0x5]
000000000012a1dc	b	0x12a290
000000000012a1e0	ldr	x11, [x21, #0x8]
000000000012a1e4	cbz	x11, 0x12a1fc
000000000012a1e8	ldr	x12, [x21]
000000000012a1ec	add	x11, x11, x12
000000000012a1f0	ldurb	w11, [x11, #-0x1]
000000000012a1f4	cmp	w11, #0x36
000000000012a1f8	b.hi	0x12a21c
000000000012a1fc	cmp	w8, #0x1
000000000012a200	b.ne	0x12a21c
000000000012a204	and	w8, w0, #0xff
000000000012a208	cmp	w8, #0x9
000000000012a20c	b.ne	0x12a238
000000000012a210	mov	w0, #0xc
000000000012a214	strb	w0, [x22, #0x4]
000000000012a218	b	0x12a248
000000000012a21c	cmp	w8, #0x4
000000000012a220	b.lo	0x12a230
000000000012a224	mov	w8, #0x1
000000000012a228	strb	w8, [x22, #0x5]
000000000012a22c	b	0x12a238
000000000012a230	cmp	w8, #0x1
000000000012a234	b.ne	0x12a24c
000000000012a238	sub	w8, w0, #0x12
000000000012a23c	and	w8, w8, #0xff
000000000012a240	cmp	w8, #0xee
000000000012a244	b.ls	0x12a528
000000000012a248	mov	w8, #0x1
000000000012a24c	tbnz	w10, #0x7, 0x12a25c
000000000012a250	mov	x11, x21
000000000012a254	cbnz	w10, 0x12a268
000000000012a258	b	0x12a278
000000000012a25c	ldr	x9, [x21, #0x8]
000000000012a260	cbz	x9, 0x12a278
000000000012a264	ldr	x11, [x21]
000000000012a268	add	x9, x9, x11
000000000012a26c	ldurb	w9, [x9, #-0x1]
000000000012a270	cmp	w9, #0x38
000000000012a274	b.hi	0x12a290
000000000012a278	cmp	w8, #0x2
000000000012a27c	b.ne	0x12a290
000000000012a280	tst	w0, #0x3
000000000012a284	b.eq	0x12a290
000000000012a288	add	w8, w0, #0x7
000000000012a28c	strb	w8, [x22, #0x4]
000000000012a290	ldp	x9, x8, [x19, #0x20]
000000000012a294	cmp	x9, x8
000000000012a298	b.hs	0x12a2a8
000000000012a29c	str	x22, [x9], #0x8
000000000012a2a0	str	x9, [x19, #0x20]
000000000012a2a4	b	0x12a338
000000000012a2a8	ldr	x10, [x23]
000000000012a2ac	sub	x9, x9, x10
000000000012a2b0	asr	x24, x9, #3
000000000012a2b4	add	x9, x24, #0x1
000000000012a2b8	lsr	x11, x9, #61
000000000012a2bc	cbnz	x11, 0x12a520
000000000012a2c0	sub	x8, x8, x10
000000000012a2c4	asr	x10, x8, #2
000000000012a2c8	cmp	x10, x9
000000000012a2cc	csel	x9, x10, x9, hi
000000000012a2d0	mov	x10, #0x7ffffffffffffff8
000000000012a2d4	cmp	x8, x10
000000000012a2d8	mov	x8, #0x1fffffffffffffff
000000000012a2dc	csel	x1, x9, x8, lo
000000000012a2e0	cbz	x1, 0x12a2f0
000000000012a2e4	ldr	x0, [sp, #0x8]
000000000012a2e8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7ChmBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012a2ec	b	0x12a2f4
000000000012a2f0	mov	x0, #0x0
000000000012a2f4	add	x9, x0, x24, lsl #3
000000000012a2f8	mov	x10, x9
000000000012a2fc	str	x22, [x10], #0x8
000000000012a300	ldp	x11, x8, [x19, #0x18]
000000000012a304	cmp	x8, x11
000000000012a308	b.eq	0x12a320
000000000012a30c	ldr	x12, [x8, #-0x8]!
000000000012a310	str	x12, [x9, #-0x8]!
000000000012a314	cmp	x8, x11
000000000012a318	b.ne	0x12a30c
000000000012a31c	ldr	x8, [x23]
000000000012a320	add	x11, x0, x1, lsl #3
000000000012a324	stp	x9, x10, [x19, #0x18]
000000000012a328	str	x11, [x19, #0x28]
000000000012a32c	cbz	x8, 0x12a338
000000000012a330	mov	x0, x8
000000000012a334	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012a338	add	w25, w25, #0x1
000000000012a33c	cmp	w25, w26
000000000012a340	b.ne	0x12a0dc
000000000012a344	ldrsb	w8, [x21, #0x17]
000000000012a348	tbnz	w8, #0x1f, 0x12a35c
000000000012a34c	mov	x9, x21
000000000012a350	and	x8, x8, #0xff
000000000012a354	cbnz	w8, 0x12a368
000000000012a358	b	0x12a4a4
000000000012a35c	ldr	x8, [x21, #0x8]
000000000012a360	cbz	x8, 0x12a3f4
000000000012a364	ldr	x9, [x21]
000000000012a368	add	x8, x8, x9
000000000012a36c	ldurb	w8, [x8, #-0x1]
000000000012a370	cmp	w8, #0x5a
000000000012a374	b.lo	0x12a3f4
000000000012a378	mov	x0, x21
000000000012a37c	mov	x1, x20
000000000012a380	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a384	lsl	w8, w0, #16
000000000012a388	cmp	w8, #0x1
000000000012a38c	b.lt	0x12a3f4
000000000012a390	and	w8, w0, #0xffff
000000000012a394	cmp	w8, #0x1
000000000012a398	csinc	w22, w8, wzr, gt
000000000012a39c	mov	x0, x21
000000000012a3a0	mov	x1, x20
000000000012a3a4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a3a8	and	w8, w0, #0xffff
000000000012a3ac	ldp	x9, x10, [x19, #0x18]
000000000012a3b0	sub	x10, x10, x9
000000000012a3b4	cmp	x8, x10, asr #3
000000000012a3b8	b.hs	0x12a3cc
000000000012a3bc	ldr	x8, [x9, x8, lsl #3]
000000000012a3c0	add	x23, x8, #0x10
000000000012a3c4	add	x24, x8, #0xc
000000000012a3c8	b	0x12a3d4
000000000012a3cc	add	x23, sp, #0x14
000000000012a3d0	add	x24, sp, #0x18
000000000012a3d4	mov	x1, x20
000000000012a3d8	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a3dc	str	w0, [x24]
000000000012a3e0	mov	x1, x20
000000000012a3e4	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a3e8	str	w0, [x23]
000000000012a3ec	subs	w22, w22, #0x1
000000000012a3f0	b.ne	0x12a39c
000000000012a3f4	ldrsb	w8, [x21, #0x17]
000000000012a3f8	tbnz	w8, #0x1f, 0x12a40c
000000000012a3fc	mov	x9, x21
000000000012a400	and	x8, x8, #0xff
000000000012a404	cbnz	w8, 0x12a418
000000000012a408	b	0x12a4a4
000000000012a40c	ldr	x8, [x21, #0x8]
000000000012a410	cbz	x8, 0x12a4a4
000000000012a414	ldr	x9, [x21]
000000000012a418	add	x8, x8, x9
000000000012a41c	ldurb	w8, [x8, #-0x1]
000000000012a420	cmp	w8, #0x62
000000000012a424	b.lo	0x12a4a4
000000000012a428	mov	x0, x21
000000000012a42c	mov	x1, x20
000000000012a430	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a434	lsl	w8, w0, #16
000000000012a438	cmp	w8, #0x1
000000000012a43c	b.lt	0x12a4a4
000000000012a440	and	w8, w0, #0xffff
000000000012a444	cmp	w8, #0x1
000000000012a448	csinc	w22, w8, wzr, gt
000000000012a44c	mov	x0, x21
000000000012a450	mov	x1, x20
000000000012a454	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a458	and	w8, w0, #0xffff
000000000012a45c	ldp	x9, x10, [x19, #0x18]
000000000012a460	sub	x10, x10, x9
; ... (truncated 92 instructions)
```

### `ChmDoc::ReadBondsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc18ReadBondsFromScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：308 行

```asm
000000000012a5d4	sub	sp, sp, #0x80
000000000012a5d8	stp	x28, x27, [sp, #0x20]
000000000012a5dc	stp	x26, x25, [sp, #0x30]
000000000012a5e0	stp	x24, x23, [sp, #0x40]
000000000012a5e4	stp	x22, x21, [sp, #0x50]
000000000012a5e8	stp	x20, x19, [sp, #0x60]
000000000012a5ec	stp	x29, x30, [sp, #0x70]
000000000012a5f0	add	x29, sp, #0x70
000000000012a5f4	mov	x19, x2
000000000012a5f8	mov	x20, x1
000000000012a5fc	mov	x21, x0
000000000012a600	add	x23, x2, #0x18
000000000012a604	add	x24, x2, #0x28
000000000012a608	mov	x25, #0x3ffff0000
000000000012a60c	mov	w26, #0xffff
000000000012a610	mov	w27, #0xff
000000000012a614	mov	w0, #0x14
000000000012a618	bl	0x889298 ; symbol stub for: __Znwm
000000000012a61c	mov	x22, x0
000000000012a620	str	wzr, [x0]
000000000012a624	stur	x25, [x0, #0x4]
000000000012a628	stp	wzr, wzr, [x0, #0xc]
000000000012a62c	mov	x0, x21
000000000012a630	mov	x1, x20
000000000012a634	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a638	strh	w0, [x22]
000000000012a63c	bics	wzr, w26, w0
000000000012a640	b.eq	0x12a874
000000000012a644	mov	x0, x21
000000000012a648	mov	x1, x20
000000000012a64c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a650	strh	w0, [x22, #0x2]
000000000012a654	mov	x1, x20
000000000012a658	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a65c	strb	w0, [x22, #0x5]
000000000012a660	mov	x1, x20
000000000012a664	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a668	strb	w0, [x22, #0x4]
000000000012a66c	ldrb	w8, [x21, #0x17]
000000000012a670	tbnz	w8, #0x7, 0x12a684
000000000012a674	cbz	w8, 0x12a700
000000000012a678	mov	x9, x8
000000000012a67c	mov	x10, x21
000000000012a680	b	0x12a690
000000000012a684	ldr	x9, [x21, #0x8]
000000000012a688	cbz	x9, 0x12a6fc
000000000012a68c	ldr	x10, [x21]
000000000012a690	add	x9, x9, x10
000000000012a694	ldurb	w9, [x9, #-0x1]
000000000012a698	cmp	w9, #0x4a
000000000012a69c	b.lo	0x12a6bc
000000000012a6a0	mov	x1, x20
000000000012a6a4	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a6a8	strb	w0, [x22, #0x6]
000000000012a6ac	mov	x1, x20
000000000012a6b0	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a6b4	strb	w0, [x22, #0x7]
000000000012a6b8	ldrb	w8, [x21, #0x17]
000000000012a6bc	tbnz	w8, #0x7, 0x12a6d0
000000000012a6c0	cbz	w8, 0x12a6fc
000000000012a6c4	mov	w8, w8
000000000012a6c8	mov	x9, x21
000000000012a6cc	b	0x12a6dc
000000000012a6d0	ldr	x8, [x21, #0x8]
000000000012a6d4	cbz	x8, 0x12a6fc
000000000012a6d8	ldr	x9, [x21]
000000000012a6dc	add	x8, x8, x9
000000000012a6e0	ldurb	w8, [x8, #-0x1]
000000000012a6e4	cmp	w8, #0x43
000000000012a6e8	b.lo	0x12a6fc
000000000012a6ec	mov	x0, x21
000000000012a6f0	mov	x1, x20
000000000012a6f4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a6f8	strh	w0, [x22, #0xa]
000000000012a6fc	ldrb	w0, [x22, #0x4]
000000000012a700	bics	wzr, w27, w0
000000000012a704	b.eq	0x12a758
000000000012a708	ldrb	w8, [x22, #0x5]
000000000012a70c	cbz	w8, 0x12a7c8
000000000012a710	ldrsh	w9, [x22]
000000000012a714	tbnz	w9, #0x1f, 0x12a994
000000000012a718	and	x10, x9, #0xffff
000000000012a71c	ldp	x11, x9, [x19]
000000000012a720	sub	x9, x9, x11
000000000012a724	asr	x9, x9, #3
000000000012a728	cmp	x9, x10
000000000012a72c	b.ls	0x12a994
000000000012a730	ldrsh	w10, [x22, #0x2]
000000000012a734	tbnz	w10, #0x1f, 0x12a994
000000000012a738	and	x10, x10, #0xffff
000000000012a73c	cmp	x9, x10
000000000012a740	b.ls	0x12a994
000000000012a744	cmp	w8, #0x4
000000000012a748	b.lo	0x12a760
000000000012a74c	mov	w8, #0x1
000000000012a750	strb	w8, [x22, #0x5]
000000000012a754	b	0x12a768
000000000012a758	strb	wzr, [x22, #0x5]
000000000012a75c	b	0x12a7c8
000000000012a760	cmp	w8, #0x1
000000000012a764	b.ne	0x12a77c
000000000012a768	sub	w8, w0, #0x12
000000000012a76c	and	w8, w8, #0xff
000000000012a770	cmp	w8, #0xee
000000000012a774	b.ls	0x12a9f8
000000000012a778	mov	w8, #0x1
000000000012a77c	ldrsb	w9, [x21, #0x17]
000000000012a780	tbnz	w9, #0x1f, 0x12a794
000000000012a784	mov	x10, x21
000000000012a788	and	x9, x9, #0xff
000000000012a78c	cbnz	w9, 0x12a7a0
000000000012a790	b	0x12a7b0
000000000012a794	ldr	x9, [x21, #0x8]
000000000012a798	cbz	x9, 0x12a7b0
000000000012a79c	ldr	x10, [x21]
000000000012a7a0	add	x9, x9, x10
000000000012a7a4	ldurb	w9, [x9, #-0x1]
000000000012a7a8	cmp	w9, #0x38
000000000012a7ac	b.hi	0x12a7c8
000000000012a7b0	cmp	w8, #0x2
000000000012a7b4	b.ne	0x12a7c8
000000000012a7b8	tst	w0, #0x3
000000000012a7bc	b.eq	0x12a7c8
000000000012a7c0	add	w8, w0, #0x7
000000000012a7c4	strb	w8, [x22, #0x4]
000000000012a7c8	ldp	x9, x8, [x19, #0x20]
000000000012a7cc	cmp	x9, x8
000000000012a7d0	b.hs	0x12a7e0
000000000012a7d4	str	x22, [x9], #0x8
000000000012a7d8	str	x9, [x19, #0x20]
000000000012a7dc	b	0x12a614
000000000012a7e0	ldr	x10, [x23]
000000000012a7e4	sub	x9, x9, x10
000000000012a7e8	asr	x28, x9, #3
000000000012a7ec	add	x9, x28, #0x1
000000000012a7f0	lsr	x11, x9, #61
000000000012a7f4	cbnz	x11, 0x12a9f0
000000000012a7f8	sub	x8, x8, x10
000000000012a7fc	asr	x10, x8, #2
000000000012a800	cmp	x10, x9
000000000012a804	csel	x9, x10, x9, hi
000000000012a808	mov	x10, #0x7ffffffffffffff8
000000000012a80c	cmp	x8, x10
000000000012a810	mov	x8, #0x1fffffffffffffff
000000000012a814	csel	x1, x9, x8, lo
000000000012a818	cbz	x1, 0x12a828
000000000012a81c	mov	x0, x24
000000000012a820	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7ChmBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012a824	b	0x12a82c
000000000012a828	mov	x0, #0x0
000000000012a82c	add	x9, x0, x28, lsl #3
000000000012a830	mov	x10, x9
000000000012a834	str	x22, [x10], #0x8
000000000012a838	ldp	x11, x8, [x19, #0x18]
000000000012a83c	cmp	x8, x11
000000000012a840	b.eq	0x12a858
000000000012a844	ldr	x12, [x8, #-0x8]!
000000000012a848	str	x12, [x9, #-0x8]!
000000000012a84c	cmp	x8, x11
000000000012a850	b.ne	0x12a844
000000000012a854	ldr	x8, [x23]
000000000012a858	add	x11, x0, x1, lsl #3
000000000012a85c	stp	x9, x10, [x19, #0x18]
000000000012a860	str	x11, [x19, #0x28]
000000000012a864	cbz	x8, 0x12a614
000000000012a868	mov	x0, x8
000000000012a86c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012a870	b	0x12a614
000000000012a874	mov	x0, x22
000000000012a878	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012a87c	ldrsb	w8, [x21, #0x17]
000000000012a880	tbnz	w8, #0x1f, 0x12a894
000000000012a884	mov	x9, x21
000000000012a888	and	x8, x8, #0xff
000000000012a88c	cbnz	w8, 0x12a8a0
000000000012a890	b	0x12a974
000000000012a894	ldr	x8, [x21, #0x8]
000000000012a898	cbz	x8, 0x12a974
000000000012a89c	ldr	x9, [x21]
000000000012a8a0	add	x8, x8, x9
000000000012a8a4	ldurb	w8, [x8, #-0x1]
000000000012a8a8	cmp	w8, #0x49
000000000012a8ac	b.lo	0x12a908
000000000012a8b0	mov	x0, x21
000000000012a8b4	mov	x1, x20
000000000012a8b8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a8bc	tbnz	w0, #0xf, 0x12a908
000000000012a8c0	sxth	x8, w0
000000000012a8c4	ldp	x9, x10, [x19, #0x18]
000000000012a8c8	sub	x10, x10, x9
000000000012a8cc	cmp	x8, x10, asr #3
000000000012a8d0	b.hs	0x12a8e4
000000000012a8d4	ldr	x8, [x9, x8, lsl #3]
000000000012a8d8	add	x22, x8, #0x10
000000000012a8dc	add	x23, x8, #0xc
000000000012a8e0	b	0x12a8ec
000000000012a8e4	add	x22, sp, #0x4
000000000012a8e8	add	x23, sp, #0x8
000000000012a8ec	mov	x1, x20
000000000012a8f0	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a8f4	str	w0, [x23]
000000000012a8f8	mov	x1, x20
000000000012a8fc	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a900	str	w0, [x22]
000000000012a904	b	0x12a8b0
000000000012a908	ldrsb	w8, [x21, #0x17]
000000000012a90c	tbnz	w8, #0x1f, 0x12a920
000000000012a910	mov	x9, x21
000000000012a914	and	x8, x8, #0xff
000000000012a918	cbnz	w8, 0x12a92c
000000000012a91c	b	0x12a974
000000000012a920	ldr	x8, [x21, #0x8]
000000000012a924	cbz	x8, 0x12a974
000000000012a928	ldr	x9, [x21]
000000000012a92c	add	x8, x8, x9
000000000012a930	ldurb	w8, [x8, #-0x1]
000000000012a934	cmp	w8, #0x39
000000000012a938	b.lo	0x12a974
000000000012a93c	ldp	x8, x9, [x19, #0x18]
000000000012a940	cmp	x8, x9
000000000012a944	b.eq	0x12a974
000000000012a948	mov	x0, x21
000000000012a94c	mov	x1, x20
000000000012a950	mov	x2, x19
000000000012a954	ldp	x29, x30, [sp, #0x70]
000000000012a958	ldp	x20, x19, [sp, #0x60]
000000000012a95c	ldp	x22, x21, [sp, #0x50]
000000000012a960	ldp	x24, x23, [sp, #0x40]
000000000012a964	ldp	x26, x25, [sp, #0x30]
000000000012a968	ldp	x28, x27, [sp, #0x20]
000000000012a96c	add	sp, sp, #0x80
000000000012a970	b	__ZN6ChmDoc14ReadBondColorsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
000000000012a974	ldp	x29, x30, [sp, #0x70]
000000000012a978	ldp	x20, x19, [sp, #0x60]
000000000012a97c	ldp	x22, x21, [sp, #0x50]
000000000012a980	ldp	x24, x23, [sp, #0x40]
000000000012a984	ldp	x26, x25, [sp, #0x30]
000000000012a988	ldp	x28, x27, [sp, #0x20]
000000000012a98c	add	sp, sp, #0x80
000000000012a990	ret
000000000012a994	mov	w0, #0x10
000000000012a998	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000012a99c	mov	x19, x0
000000000012a9a0	adrp	x1, 2032 ; 0x91a000
000000000012a9a4	add	x1, x1, #0x73d ; literal pool for: "A bond was attached to a nonexistant atom."
000000000012a9a8	add	x0, sp, #0x8
000000000012a9ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000012a9b0	mov	w21, #0x1
000000000012a9b4	add	x1, sp, #0x8
000000000012a9b8	mov	x0, x19
; ... (truncated 58 instructions)
```

### `ChmDoc::ReadColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN6ChmDoc10ReadColorsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：293 行

```asm
000000000012fb64	sub	sp, sp, #0x70
000000000012fb68	stp	x28, x27, [sp, #0x10]
000000000012fb6c	stp	x26, x25, [sp, #0x20]
000000000012fb70	stp	x24, x23, [sp, #0x30]
000000000012fb74	stp	x22, x21, [sp, #0x40]
000000000012fb78	stp	x20, x19, [sp, #0x50]
000000000012fb7c	stp	x29, x30, [sp, #0x60]
000000000012fb80	add	x29, sp, #0x60
000000000012fb84	mov	x19, x1
000000000012fb88	mov	x20, x0
000000000012fb8c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012fb90	lsl	w8, w0, #16
000000000012fb94	cmp	w8, #0x1
000000000012fb98	b.lt	0x12ffc8
000000000012fb9c	mov	x23, x0
000000000012fba0	mov	x12, #-0x5555555555555556
000000000012fba4	movk	x12, #0x2aaa, lsl #48
000000000012fba8	mov	x9, x20
000000000012fbac	ldr	x8, [x9, #0xf8]!
000000000012fbb0	sub	x21, x9, #0x10
000000000012fbb4	str	x9, [sp, #0x8]
000000000012fbb8	ldur	x9, [x9, #-0x8]
000000000012fbbc	cmp	x9, x8
000000000012fbc0	b.hs	0x12fbd8
000000000012fbc4	strh	wzr, [x9, #0x4]
000000000012fbc8	str	wzr, [x9]
000000000012fbcc	add	x8, x9, #0x6
000000000012fbd0	str	x8, [x20, #0xf0]
000000000012fbd4	b	0x12fc8c
000000000012fbd8	ldr	x10, [x21]
000000000012fbdc	sub	x9, x9, x10
000000000012fbe0	asr	x9, x9, #1
000000000012fbe4	mov	x11, #-0x5555555555555556
000000000012fbe8	movk	x11, #0xaaab
000000000012fbec	mul	x22, x9, x11
000000000012fbf0	add	x9, x22, #0x1
000000000012fbf4	cmp	x9, x12
000000000012fbf8	b.hi	0x12fff0
000000000012fbfc	sub	x8, x8, x10
000000000012fc00	asr	x8, x8, #1
000000000012fc04	mul	x8, x8, x11
000000000012fc08	lsl	x10, x8, #1
000000000012fc0c	cmp	x10, x9
000000000012fc10	csel	x9, x10, x9, hi
000000000012fc14	mov	x10, #0x5555555555555555
000000000012fc18	movk	x10, #0x1555, lsl #48
000000000012fc1c	cmp	x8, x10
000000000012fc20	csel	x1, x9, x12, lo
000000000012fc24	cbz	x1, 0x12fc34
000000000012fc28	ldr	x0, [sp, #0x8]
000000000012fc2c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8CDXColorEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000012fc30	b	0x12fc38
000000000012fc34	mov	x0, #0x0
000000000012fc38	mov	w8, #0x6
000000000012fc3c	madd	x10, x22, x8, x0
000000000012fc40	madd	x9, x1, x8, x0
000000000012fc44	strh	wzr, [x10, #0x4]
000000000012fc48	str	wzr, [x10]
000000000012fc4c	add	x8, x10, #0x6
000000000012fc50	ldp	x11, x0, [x20, #0xe8]
000000000012fc54	cmp	x0, x11
000000000012fc58	b.eq	0x12fc78
000000000012fc5c	ldr	w12, [x0, #-0x6]!
000000000012fc60	ldrh	w13, [x0, #0x4]
000000000012fc64	str	w12, [x10, #-0x6]!
000000000012fc68	strh	w13, [x10, #0x4]
000000000012fc6c	cmp	x0, x11
000000000012fc70	b.ne	0x12fc5c
000000000012fc74	ldr	x0, [x21]
000000000012fc78	stp	x10, x8, [x20, #0xe8]
000000000012fc7c	str	x9, [x20, #0xf8]
000000000012fc80	cbz	x0, 0x12fc8c
000000000012fc84	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012fc88	ldr	x8, [x20, #0xf0]
000000000012fc8c	ldr	x9, [sp, #0x8]
000000000012fc90	ldr	x9, [x9]
000000000012fc94	cmp	x8, x9
000000000012fc98	b.hs	0x12fcb4
000000000012fc9c	mov	w9, #0xffff
000000000012fca0	strh	w9, [x8, #0x4]
000000000012fca4	mov	w9, #-0x1
000000000012fca8	str	w9, [x8], #0x6
000000000012fcac	str	x8, [x20, #0xf0]
000000000012fcb0	b	0x12fd74
000000000012fcb4	ldr	x10, [x21]
000000000012fcb8	sub	x8, x8, x10
000000000012fcbc	asr	x8, x8, #1
000000000012fcc0	mov	x11, #-0x5555555555555556
000000000012fcc4	movk	x11, #0xaaab
000000000012fcc8	mul	x22, x8, x11
000000000012fccc	add	x8, x22, #0x1
000000000012fcd0	mov	x12, #-0x5555555555555556
000000000012fcd4	movk	x12, #0x2aaa, lsl #48
000000000012fcd8	cmp	x8, x12
000000000012fcdc	b.hi	0x12fff0
000000000012fce0	sub	x9, x9, x10
000000000012fce4	asr	x9, x9, #1
000000000012fce8	mul	x9, x9, x11
000000000012fcec	lsl	x10, x9, #1
000000000012fcf0	cmp	x10, x8
000000000012fcf4	csel	x8, x10, x8, hi
000000000012fcf8	mov	x10, #0x5555555555555555
000000000012fcfc	movk	x10, #0x1555, lsl #48
000000000012fd00	cmp	x9, x10
000000000012fd04	csel	x1, x8, x12, lo
000000000012fd08	cbz	x1, 0x12fd18
000000000012fd0c	ldr	x0, [sp, #0x8]
000000000012fd10	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8CDXColorEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000012fd14	b	0x12fd1c
000000000012fd18	mov	x0, #0x0
000000000012fd1c	mov	w8, #0x6
000000000012fd20	madd	x9, x22, x8, x0
000000000012fd24	madd	x8, x1, x8, x0
000000000012fd28	mov	w10, #0xffff
000000000012fd2c	strh	w10, [x9, #0x4]
000000000012fd30	mov	w10, #-0x1
000000000012fd34	str	w10, [x9]
000000000012fd38	add	x10, x9, #0x6
000000000012fd3c	ldp	x11, x0, [x20, #0xe8]
000000000012fd40	cmp	x0, x11
000000000012fd44	b.eq	0x12fd64
000000000012fd48	ldr	w12, [x0, #-0x6]!
000000000012fd4c	ldrh	w13, [x0, #0x4]
000000000012fd50	str	w12, [x9, #-0x6]!
000000000012fd54	strh	w13, [x9, #0x4]
000000000012fd58	cmp	x0, x11
000000000012fd5c	b.ne	0x12fd48
000000000012fd60	ldr	x0, [x21]
000000000012fd64	stp	x9, x10, [x20, #0xe8]
000000000012fd68	str	x8, [x20, #0xf8]
000000000012fd6c	cbz	x0, 0x12fd74
000000000012fd70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012fd74	ldrsb	w8, [x20, #0x17]
000000000012fd78	tbnz	w8, #0x1f, 0x12fd84
000000000012fd7c	and	x8, x8, #0xff
000000000012fd80	b	0x12fd88
000000000012fd84	ldr	x8, [x20, #0x8]
000000000012fd88	cmp	x8, #0x4
000000000012fd8c	b.ne	0x12fe74
000000000012fd90	ldp	x8, x9, [x20, #0xf0]
000000000012fd94	cmp	x8, x9
000000000012fd98	b.hs	0x12fdb4
000000000012fd9c	mov	w9, #0xffff
000000000012fda0	strh	w9, [x8, #0x4]
000000000012fda4	mov	w9, #-0x1
000000000012fda8	str	w9, [x8], #0x6
000000000012fdac	str	x8, [x20, #0xf0]
000000000012fdb0	b	0x12fe74
000000000012fdb4	ldr	x10, [x21]
000000000012fdb8	sub	x8, x8, x10
000000000012fdbc	asr	x8, x8, #1
000000000012fdc0	mov	x11, #-0x5555555555555556
000000000012fdc4	movk	x11, #0xaaab
000000000012fdc8	mul	x22, x8, x11
000000000012fdcc	add	x8, x22, #0x1
000000000012fdd0	mov	x12, #-0x5555555555555556
000000000012fdd4	movk	x12, #0x2aaa, lsl #48
000000000012fdd8	cmp	x8, x12
000000000012fddc	b.hi	0x12fff0
000000000012fde0	sub	x9, x9, x10
000000000012fde4	asr	x9, x9, #1
000000000012fde8	mul	x9, x9, x11
000000000012fdec	lsl	x10, x9, #1
000000000012fdf0	cmp	x10, x8
000000000012fdf4	csel	x8, x10, x8, hi
000000000012fdf8	mov	x10, #0x5555555555555555
000000000012fdfc	movk	x10, #0x1555, lsl #48
000000000012fe00	cmp	x9, x10
000000000012fe04	csel	x1, x8, x12, lo
000000000012fe08	cbz	x1, 0x12fe18
000000000012fe0c	ldr	x0, [sp, #0x8]
000000000012fe10	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8CDXColorEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000012fe14	b	0x12fe1c
000000000012fe18	mov	x0, #0x0
000000000012fe1c	mov	w8, #0x6
000000000012fe20	madd	x9, x22, x8, x0
000000000012fe24	madd	x8, x1, x8, x0
000000000012fe28	mov	w10, #0xffff
000000000012fe2c	strh	w10, [x9, #0x4]
000000000012fe30	mov	w10, #-0x1
000000000012fe34	str	w10, [x9]
000000000012fe38	add	x10, x9, #0x6
000000000012fe3c	ldp	x11, x0, [x20, #0xe8]
000000000012fe40	cmp	x0, x11
000000000012fe44	b.eq	0x12fe64
000000000012fe48	ldr	w12, [x0, #-0x6]!
000000000012fe4c	ldrh	w13, [x0, #0x4]
000000000012fe50	str	w12, [x9, #-0x6]!
000000000012fe54	strh	w13, [x9, #0x4]
000000000012fe58	cmp	x0, x11
000000000012fe5c	b.ne	0x12fe48
000000000012fe60	ldr	x0, [x21]
000000000012fe64	stp	x9, x10, [x20, #0xe8]
000000000012fe68	str	x8, [x20, #0xf8]
000000000012fe6c	cbz	x0, 0x12fe74
000000000012fe70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012fe74	mov	w26, #0x0
000000000012fe78	sxth	w8, w23
000000000012fe7c	cmp	w8, #0x1
000000000012fe80	csinc	w23, w8, wzr, gt
000000000012fe84	mov	w27, #0xff01
000000000012fe88	movk	w27, #0xff00, lsl #16
000000000012fe8c	mov	x0, x20
000000000012fe90	mov	x1, x19
000000000012fe94	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012fe98	umull	x8, w0, w27
000000000012fe9c	lsr	x8, x8, #40
000000000012fea0	add	w24, w8, w8, lsl #8
000000000012fea4	mov	x0, x20
000000000012fea8	mov	x1, x19
000000000012feac	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012feb0	umull	x8, w0, w27
000000000012feb4	lsr	x8, x8, #40
000000000012feb8	add	w22, w8, w8, lsl #8
000000000012febc	mov	x0, x20
000000000012fec0	mov	x1, x19
000000000012fec4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012fec8	umull	x8, w0, w27
000000000012fecc	lsr	x8, x8, #40
000000000012fed0	add	w28, w8, w8, lsl #8
000000000012fed4	ldp	x8, x9, [x20, #0xf0]
000000000012fed8	cmp	x8, x9
000000000012fedc	b.eq	0x12fef8
000000000012fee0	strh	w24, [x8]
000000000012fee4	strh	w22, [x8, #0x2]
000000000012fee8	strh	w28, [x8, #0x4]
000000000012feec	add	x8, x8, #0x6
000000000012fef0	str	x8, [x20, #0xf0]
000000000012fef4	b	0x12ffbc
000000000012fef8	mov	x25, x21
000000000012fefc	ldr	x9, [x21]
000000000012ff00	sub	x8, x8, x9
000000000012ff04	asr	x8, x8, #1
000000000012ff08	mov	x9, #-0x5555555555555556
000000000012ff0c	movk	x9, #0xaaab
000000000012ff10	mul	x21, x8, x9
000000000012ff14	add	x8, x21, #0x1
000000000012ff18	mov	x10, #-0x5555555555555556
000000000012ff1c	movk	x10, #0x2aaa, lsl #48
000000000012ff20	cmp	x8, x10
000000000012ff24	b.hi	0x12ffe8
000000000012ff28	lsl	x9, x21, #1
000000000012ff2c	cmp	x9, x8
000000000012ff30	csel	x8, x9, x8, hi
000000000012ff34	mov	x9, #0x5555555555555555
000000000012ff38	movk	x9, #0x1555, lsl #48
000000000012ff3c	cmp	x21, x9
000000000012ff40	csel	x1, x8, x10, lo
000000000012ff44	cbz	x1, 0x12ff54
000000000012ff48	ldr	x0, [sp, #0x8]
; ... (truncated 43 instructions)
```

### `ChmDoc::ChmDoc(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN6ChmDocC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：273 行

```asm
00000000001313d8	sub	sp, sp, #0x70
00000000001313dc	stp	x26, x25, [sp, #0x20]
00000000001313e0	stp	x24, x23, [sp, #0x30]
00000000001313e4	stp	x22, x21, [sp, #0x40]
00000000001313e8	stp	x20, x19, [sp, #0x50]
00000000001313ec	stp	x29, x30, [sp, #0x60]
00000000001313f0	add	x29, sp, #0x60
00000000001313f4	mov	x21, x1
00000000001313f8	mov	x19, x0
00000000001313fc	mov	x22, x0
0000000000131400	str	xzr, [x22, #0x38]!
0000000000131404	stp	xzr, xzr, [x0, #0x40]
0000000000131408	mov	x23, x0
000000000013140c	str	xzr, [x23, #0x58]!
0000000000131410	mov	x20, x0
0000000000131414	str	x23, [x20, #0x50]!
0000000000131418	str	xzr, [x0, #0x60]
000000000013141c	movi.2d	v0, #0000000000000000
0000000000131420	stp	q0, q0, [x0]
0000000000131424	str	wzr, [x0, #0x13c]
0000000000131428	stp	q0, q0, [x0, #0xe0]
000000000013142c	bl	__ZN6ChmDoc4InitEv
0000000000131430	mov	x1, x21
0000000000131434	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000131438	sxtb	w1, w0
000000000013143c	mov	x0, x19
0000000000131440	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000131444	mov	x1, x21
0000000000131448	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013144c	sxtb	w1, w0
0000000000131450	mov	x0, x19
0000000000131454	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000131458	ldrsb	w8, [x19, #0x17]
000000000013145c	tbnz	w8, #0x1f, 0x131494
0000000000131460	cmp	w8, #0x2
0000000000131464	b.ne	0x131488
0000000000131468	ldrh	w8, [x19]
000000000013146c	mov	w9, #0x4d44
0000000000131470	cmp	w8, w9
0000000000131474	b.eq	0x131594
0000000000131478	ldrh	w8, [x19]
000000000013147c	mov	w9, #0x5453
0000000000131480	cmp	w8, w9
0000000000131484	b.eq	0x1314d8
0000000000131488	ldrb	w9, [x19]
000000000013148c	mov	x8, x19
0000000000131490	b	0x1314c4
0000000000131494	ldp	x8, x9, [x19]
0000000000131498	cmp	x9, #0x2
000000000013149c	b.ne	0x1314c0
00000000001314a0	ldrh	w9, [x8]
00000000001314a4	mov	w10, #0x4d44
00000000001314a8	cmp	w9, w10
00000000001314ac	b.eq	0x131594
00000000001314b0	ldrh	w9, [x8]
00000000001314b4	mov	w10, #0x5453
00000000001314b8	cmp	w9, w10
00000000001314bc	b.eq	0x1314d8
00000000001314c0	ldrb	w9, [x8]
00000000001314c4	cmp	w9, #0x56
00000000001314c8	b.eq	0x131500
00000000001314cc	ldrb	w8, [x8, #0x1]
00000000001314d0	cmp	w8, #0x52
00000000001314d4	b.ne	0x131500
00000000001314d8	mov	x1, x21
00000000001314dc	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001314e0	sxtb	w1, w0
00000000001314e4	mov	x0, x19
00000000001314e8	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000001314ec	mov	x1, x21
00000000001314f0	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001314f4	sxtb	w1, w0
00000000001314f8	mov	x0, x19
00000000001314fc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000131500	mov	x0, sp
0000000000131504	add	x4, sp, #0x18
0000000000131508	mov	x1, x19
000000000013150c	mov	w2, #0x1
0000000000131510	mov	x3, #-0x1
0000000000131514	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000131518	ldrsb	w8, [sp, #0x17]
000000000013151c	tbnz	w8, #0x1f, 0x13154c
0000000000131520	cmp	w8, #0x3
0000000000131524	b.ne	0x1315d8
0000000000131528	ldrh	w8, [sp]
000000000013152c	mov	w9, #0x5452
0000000000131530	eor	w8, w8, w9
0000000000131534	ldrb	w9, [sp, #0x2]
0000000000131538	mov	w10, #0x53
000000000013153c	eor	w9, w9, w10
0000000000131540	orr	w8, w8, w9
0000000000131544	cbnz	w8, 0x1315d8
0000000000131548	b	0x13157c
000000000013154c	ldp	x0, x8, [sp]
0000000000131550	cmp	x8, #0x3
0000000000131554	b.ne	0x1315d4
0000000000131558	ldrh	w8, [x0]
000000000013155c	mov	w9, #0x5452
0000000000131560	eor	w8, w8, w9
0000000000131564	ldrb	w9, [x0, #0x2]
0000000000131568	mov	w10, #0x53
000000000013156c	eor	w9, w9, w10
0000000000131570	orr	w24, w8, w9
0000000000131574	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000131578	cbnz	w24, 0x1315d8
000000000013157c	ldrsb	w8, [x19, #0x17]
0000000000131580	tbnz	w8, #0x1f, 0x131620
0000000000131584	and	x8, x8, #0xff
0000000000131588	mov	x9, x19
000000000013158c	cbnz	x8, 0x131628
0000000000131590	b	0x13165c
0000000000131594	mov	x1, x21
0000000000131598	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013159c	sxtb	w1, w0
00000000001315a0	mov	x0, x19
00000000001315a4	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000001315a8	mov	x1, x21
00000000001315ac	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001315b0	sxtb	w1, w0
00000000001315b4	mov	x0, x19
00000000001315b8	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000001315bc	ldrsb	w9, [x19, #0x17]
00000000001315c0	tbnz	w9, #0x1f, 0x1316cc
00000000001315c4	mov	x8, x19
00000000001315c8	cmp	w9, #0x4
00000000001315cc	b.ne	0x131500
00000000001315d0	b	0x1316dc
00000000001315d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001315d8	ldrsb	w8, [x19, #0x17]
00000000001315dc	tbnz	w8, #0x1f, 0x1315e8
00000000001315e0	and	x8, x8, #0xff
00000000001315e4	b	0x1315ec
00000000001315e8	ldr	x8, [x19, #0x8]
00000000001315ec	cmp	x8, #0x4
00000000001315f0	b.lo	0x13165c
00000000001315f4	mov	x0, sp
00000000001315f8	add	x4, sp, #0x18
00000000001315fc	mov	x1, x19
0000000000131600	mov	x2, #0x0
0000000000131604	mov	w3, #0x3
0000000000131608	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000013160c	ldrsb	w8, [sp, #0x17]
0000000000131610	tbz	w8, #0x1f, 0x13165c
0000000000131614	ldr	x0, [sp]
0000000000131618	bl	0x889280 ; symbol stub for: __ZdlPv
000000000013161c	b	0x13165c
0000000000131620	ldp	x9, x8, [x19]
0000000000131624	cbz	x8, 0x13165c
0000000000131628	add	x8, x9, x8
000000000013162c	sub	x8, x8, #0x1
0000000000131630	cmp	x8, x9
0000000000131634	b.ls	0x13165c
0000000000131638	add	x9, x9, #0x1
000000000013163c	ldurb	w10, [x9, #-0x1]
0000000000131640	ldrb	w11, [x8]
0000000000131644	sturb	w11, [x9, #-0x1]
0000000000131648	strb	w10, [x8], #-0x1
000000000013164c	add	x10, x9, #0x1
0000000000131650	cmp	x9, x8
0000000000131654	mov	x9, x10
0000000000131658	b.lo	0x13163c
000000000013165c	mov	x0, x19
0000000000131660	bl	__ZNK6ChmDoc14ValidSignatureEv
0000000000131664	tbz	w0, #0x0, 0x13173c
0000000000131668	ldrsb	w8, [x19, #0x17]
000000000013166c	tbnz	w8, #0x1f, 0x131678
0000000000131670	ldrb	w8, [x19]
0000000000131674	b	0x131680
0000000000131678	ldr	x8, [x19]
000000000013167c	ldrb	w8, [x8]
0000000000131680	cmp	w8, #0x56
0000000000131684	b.ne	0x131698
0000000000131688	mov	x0, x19
000000000013168c	mov	x1, x21
0000000000131690	bl	__ZN6ChmDoc9ParseFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000131694	b	0x1316ac
0000000000131698	cmp	w8, #0x53
000000000013169c	b.ne	0x1316ac
00000000001316a0	mov	x0, x19
00000000001316a4	mov	x1, x21
00000000001316a8	bl	__ZN6ChmDoc10ParseScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000001316ac	mov	x0, x19
00000000001316b0	ldp	x29, x30, [sp, #0x60]
00000000001316b4	ldp	x20, x19, [sp, #0x50]
00000000001316b8	ldp	x22, x21, [sp, #0x40]
00000000001316bc	ldp	x24, x23, [sp, #0x30]
00000000001316c0	ldp	x26, x25, [sp, #0x20]
00000000001316c4	add	sp, sp, #0x70
00000000001316c8	ret
00000000001316cc	ldr	x8, [x19, #0x8]
00000000001316d0	cmp	x8, #0x4
00000000001316d4	b.ne	0x131500
00000000001316d8	ldr	x8, [x19]
00000000001316dc	ldr	w8, [x8]
00000000001316e0	mov	w9, #0x4d44
00000000001316e4	movk	w9, #0x4348, lsl #16
00000000001316e8	cmp	w8, w9
00000000001316ec	b.ne	0x131500
00000000001316f0	mov	x0, x21
00000000001316f4	mov	w1, #0x2
00000000001316f8	mov	w2, #-0x1
00000000001316fc	bl	0x888e54 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE6ignoreEli
0000000000131700	mov	x0, x19
0000000000131704	mov	x1, #0x0
0000000000131708	mov	x2, #-0x1
000000000013170c	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
0000000000131710	mov	x1, x21
0000000000131714	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000131718	sxtb	w1, w0
000000000013171c	mov	x0, x19
0000000000131720	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000131724	mov	x1, x21
0000000000131728	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000013172c	sxtb	w1, w0
0000000000131730	mov	x0, x19
0000000000131734	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000131738	b	0x1314d8
000000000013173c	mov	w0, #0x10
0000000000131740	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000131744	mov	x24, x0
0000000000131748	adrp	x1, 2025 ; 0x91a000
000000000013174c	add	x1, x1, #0x7b2 ; literal pool for: "That does not appear to be a .chm file."
0000000000131750	mov	x0, sp
0000000000131754	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000131758	mov	w25, #0x1
000000000013175c	mov	x1, sp
0000000000131760	mov	x0, x24
0000000000131764	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000131768	adrp	x8, 2189 ; 0x9be000
000000000013176c	add	x8, x8, #0x960
0000000000131770	add	x8, x8, #0x10
0000000000131774	str	x8, [x24]
0000000000131778	mov	w25, #0x0
000000000013177c	adrp	x1, 2189 ; 0x9be000
0000000000131780	add	x1, x1, #0x948
0000000000131784	adrp	x2, -144 ; 0xa1000
0000000000131788	add	x2, x2, #0xc38
000000000013178c	mov	x0, x24
0000000000131790	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000131794	brk	#0x1
0000000000131798	b	0x1317d4
000000000013179c	mov	x21, x0
00000000001317a0	ldrsb	w8, [sp, #0x17]
00000000001317a4	tbz	w8, #0x1f, 0x1317b8
00000000001317a8	ldr	x0, [sp]
00000000001317ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001317b0	tbnz	w25, #0x0, 0x1317c4
00000000001317b4	b	0x1317d8
00000000001317b8	cbnz	w25, 0x1317c4
00000000001317bc	b	0x1317d8
; ... (truncated 23 instructions)
```

### `ChmDoc::ReadArrowsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc18ReadArrowsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：272 行

```asm
000000000012b2a8	sub	sp, sp, #0x70
000000000012b2ac	stp	x28, x27, [sp, #0x10]
000000000012b2b0	stp	x26, x25, [sp, #0x20]
000000000012b2b4	stp	x24, x23, [sp, #0x30]
000000000012b2b8	stp	x22, x21, [sp, #0x40]
000000000012b2bc	stp	x20, x19, [sp, #0x50]
000000000012b2c0	stp	x29, x30, [sp, #0x60]
000000000012b2c4	add	x29, sp, #0x60
000000000012b2c8	mov	x19, x2
000000000012b2cc	mov	x20, x1
000000000012b2d0	mov	x21, x0
000000000012b2d4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b2d8	lsl	w8, w0, #16
000000000012b2dc	cmp	w8, #0x1
000000000012b2e0	b.lt	0x12b688
000000000012b2e4	mov	w25, #0x0
000000000012b2e8	and	w8, w0, #0xffff
000000000012b2ec	add	x22, x19, #0x60
000000000012b2f0	add	x23, x19, #0x70
000000000012b2f4	cmp	w8, #0x1
000000000012b2f8	csinc	w26, w8, wzr, gt
000000000012b2fc	mov	w27, #0x3
000000000012b300	mov	x8, #-0x6666666666666667
000000000012b304	movk	x8, #0x999a
000000000012b308	movk	x8, #0x3fe9, lsl #48
000000000012b30c	dup.2d	v0, x8
000000000012b310	str	q0, [sp]
000000000012b314	mov	w0, #0x14
000000000012b318	bl	0x889298 ; symbol stub for: __Znwm
000000000012b31c	mov	x24, x0
000000000012b320	str	xzr, [x0]
000000000012b324	stur	xzr, [x0, #0x6]
000000000012b328	stur	w27, [x0, #0xe]
000000000012b32c	ldrsb	w8, [x21, #0x17]
000000000012b330	tbnz	w8, #0x1f, 0x12b344
000000000012b334	mov	x9, x21
000000000012b338	and	x8, x8, #0xff
000000000012b33c	cbnz	w8, 0x12b350
000000000012b340	b	0x12b360
000000000012b344	ldr	x8, [x21, #0x8]
000000000012b348	cbz	x8, 0x12b360
000000000012b34c	ldr	x9, [x21]
000000000012b350	add	x8, x8, x9
000000000012b354	ldurb	w8, [x8, #-0x1]
000000000012b358	cmp	w8, #0x43
000000000012b35c	b.hi	0x12b368
000000000012b360	mov	x1, x20
000000000012b364	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b368	mov	x1, x20
000000000012b36c	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b370	str	w0, [x24]
000000000012b374	cmn	w0, #0x1
000000000012b378	b.ne	0x12b3b0
000000000012b37c	ldrsb	w8, [x21, #0x17]
000000000012b380	tbnz	w8, #0x1f, 0x12b394
000000000012b384	mov	x9, x21
000000000012b388	and	x8, x8, #0xff
000000000012b38c	cbnz	w8, 0x12b3a0
000000000012b390	b	0x12b6a8
000000000012b394	ldr	x8, [x21, #0x8]
000000000012b398	cbz	x8, 0x12b6a8
000000000012b39c	ldr	x9, [x21]
000000000012b3a0	add	x8, x8, x9
000000000012b3a4	ldurb	w8, [x8, #-0x1]
000000000012b3a8	cmp	w8, #0x51
000000000012b3ac	b.lo	0x12b6a8
000000000012b3b0	mov	x0, x21
000000000012b3b4	mov	x1, x20
000000000012b3b8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b3bc	strh	w0, [x24, #0x6]
000000000012b3c0	mov	x0, x21
000000000012b3c4	mov	x1, x20
000000000012b3c8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b3cc	strh	w0, [x24, #0x4]
000000000012b3d0	mov	x0, x21
000000000012b3d4	mov	x1, x20
000000000012b3d8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b3dc	strh	w0, [x24, #0xa]
000000000012b3e0	mov	x0, x21
000000000012b3e4	mov	x1, x20
000000000012b3e8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b3ec	strh	w0, [x24, #0x8]
000000000012b3f0	ldrsb	w8, [x21, #0x17]
000000000012b3f4	tbnz	w8, #0x1f, 0x12b408
000000000012b3f8	mov	x9, x21
000000000012b3fc	and	x8, x8, #0xff
000000000012b400	cbnz	w8, 0x12b414
000000000012b404	b	0x12b4b0
000000000012b408	ldr	x8, [x21, #0x8]
000000000012b40c	cbz	x8, 0x12b4b0
000000000012b410	ldr	x9, [x21]
000000000012b414	add	x8, x8, x9
000000000012b418	ldurb	w8, [x8, #-0x1]
000000000012b41c	cmp	w8, #0x4b
000000000012b420	b.lo	0x12b4b0
000000000012b424	mov	x0, x21
000000000012b428	mov	x1, x20
000000000012b42c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b430	strh	w0, [x24, #0xc]
000000000012b434	ldrsb	w9, [x21, #0x17]
000000000012b438	and	x8, x9, #0xff
000000000012b43c	tbnz	w9, #0x1f, 0x12b450
000000000012b440	mov	x9, x8
000000000012b444	mov	x10, x21
000000000012b448	cbnz	w8, 0x12b45c
000000000012b44c	b	0x12b4b0
000000000012b450	ldr	x9, [x21, #0x8]
000000000012b454	cbz	x9, 0x12b4b0
000000000012b458	ldr	x10, [x21]
000000000012b45c	add	x9, x9, x10
000000000012b460	ldurb	w9, [x9, #-0x1]
000000000012b464	cmp	w9, #0x61
000000000012b468	b.lo	0x12b47c
000000000012b46c	ldrsh	w9, [x19, #0xc0]
000000000012b470	cmp	w9, w0, sxth
000000000012b474	b.ge	0x12b47c
000000000012b478	strh	wzr, [x24, #0xc]
000000000012b47c	mov	x9, x21
000000000012b480	tbz	w8, #0x7, 0x12b490
000000000012b484	ldr	x8, [x21, #0x8]
000000000012b488	cbz	x8, 0x12b4b0
000000000012b48c	ldr	x9, [x21]
000000000012b490	add	x8, x8, x9
000000000012b494	ldurb	w8, [x8, #-0x1]
000000000012b498	cmp	w8, #0x62
000000000012b49c	b.ne	0x12b4b0
000000000012b4a0	mov	x0, x21
000000000012b4a4	mov	x1, x20
000000000012b4a8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b4ac	strh	w0, [x24, #0xe]
000000000012b4b0	ldr	w9, [x24]
000000000012b4b4	ldrb	w8, [x21, #0x17]
000000000012b4b8	cmp	w9, #0x6
000000000012b4bc	b.lt	0x12b4f8
000000000012b4c0	tbnz	w8, #0x7, 0x12b4d4
000000000012b4c4	mov	x10, x8
000000000012b4c8	mov	x11, x21
000000000012b4cc	cbnz	w8, 0x12b4e0
000000000012b4d0	b	0x12b4f0
000000000012b4d4	ldr	x10, [x21, #0x8]
000000000012b4d8	cbz	x10, 0x12b4f0
000000000012b4dc	ldr	x11, [x21]
000000000012b4e0	add	x10, x10, x11
000000000012b4e4	ldurb	w10, [x10, #-0x1]
000000000012b4e8	cmp	w10, #0x36
000000000012b4ec	b.hi	0x12b4f8
000000000012b4f0	sub	w9, w9, #0x1
000000000012b4f4	str	w9, [x24]
000000000012b4f8	tbnz	w8, #0x7, 0x12b50c
000000000012b4fc	mov	x10, x8
000000000012b500	mov	x11, x21
000000000012b504	cbnz	w8, 0x12b518
000000000012b508	b	0x12b528
000000000012b50c	ldr	x10, [x21, #0x8]
000000000012b510	cbz	x10, 0x12b528
000000000012b514	ldr	x11, [x21]
000000000012b518	add	x10, x10, x11
000000000012b51c	ldurb	w10, [x10, #-0x1]
000000000012b520	cmp	w10, #0x56
000000000012b524	b.hi	0x12b544
000000000012b528	cmp	w9, #0x4a
000000000012b52c	b.eq	0x12b538
000000000012b530	cmp	w9, #0x3d
000000000012b534	b.ne	0x12b544
000000000012b538	ldur	d0, [x24, #0x4]
000000000012b53c	rev64.2s	v0, v0
000000000012b540	stur	d0, [x24, #0x4]
000000000012b544	tbnz	w8, #0x7, 0x12b554
000000000012b548	mov	x9, x21
000000000012b54c	cbnz	w8, 0x12b560
000000000012b550	b	0x12b570
000000000012b554	ldr	x8, [x21, #0x8]
000000000012b558	cbz	x8, 0x12b570
000000000012b55c	ldr	x9, [x21]
000000000012b560	add	x8, x8, x9
000000000012b564	ldurb	w8, [x8, #-0x1]
000000000012b568	cmp	w8, #0x40
000000000012b56c	b.hi	0x12b5ac
000000000012b570	ldur	d0, [x24, #0x4]
000000000012b574	sshll.4s	v0, v0, #0x0
000000000012b578	sshll2.2d	v1, v0, #0x0
000000000012b57c	scvtf.2d	v1, v1
000000000012b580	sshll.2d	v0, v0, #0x0
000000000012b584	scvtf.2d	v0, v0
000000000012b588	ldr	q2, [sp]
000000000012b58c	fmul.2d	v0, v0, v2
000000000012b590	fmul.2d	v1, v1, v2
000000000012b594	fcvtzs.2d	v1, v1
000000000012b598	xtn.2s	v1, v1
000000000012b59c	fcvtzs.2d	v0, v0
000000000012b5a0	xtn.2s	v0, v0
000000000012b5a4	uzp1.4h	v0, v0, v1
000000000012b5a8	stur	d0, [x24, #0x4]
000000000012b5ac	ldrh	w8, [x24, #0x4]
000000000012b5b0	ldrh	w9, [x24, #0x8]
000000000012b5b4	cmp	w8, w9
000000000012b5b8	b.ne	0x12b5d4
000000000012b5bc	ldrh	w8, [x24, #0x6]
000000000012b5c0	ldrh	w9, [x24, #0xa]
000000000012b5c4	cmp	w8, w9
000000000012b5c8	b.ne	0x12b5d4
000000000012b5cc	add	w8, w8, #0xf0
000000000012b5d0	strh	w8, [x24, #0xa]
000000000012b5d4	ldp	x9, x8, [x19, #0x68]
000000000012b5d8	cmp	x9, x8
000000000012b5dc	b.hs	0x12b5ec
000000000012b5e0	str	x24, [x9], #0x8
000000000012b5e4	str	x9, [x19, #0x68]
000000000012b5e8	b	0x12b67c
000000000012b5ec	ldr	x10, [x22]
000000000012b5f0	sub	x9, x9, x10
000000000012b5f4	asr	x28, x9, #3
000000000012b5f8	add	x9, x28, #0x1
000000000012b5fc	lsr	x11, x9, #61
000000000012b600	cbnz	x11, 0x12b6cc
000000000012b604	sub	x8, x8, x10
000000000012b608	asr	x10, x8, #2
000000000012b60c	cmp	x10, x9
000000000012b610	csel	x9, x10, x9, hi
000000000012b614	mov	x10, #0x7ffffffffffffff8
000000000012b618	cmp	x8, x10
000000000012b61c	mov	x8, #0x1fffffffffffffff
000000000012b620	csel	x1, x9, x8, lo
000000000012b624	cbz	x1, 0x12b634
000000000012b628	mov	x0, x23
000000000012b62c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8ChmArrowEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012b630	b	0x12b638
000000000012b634	mov	x0, #0x0
000000000012b638	add	x9, x0, x28, lsl #3
000000000012b63c	mov	x10, x9
000000000012b640	str	x24, [x10], #0x8
000000000012b644	ldp	x11, x8, [x19, #0x60]
000000000012b648	cmp	x8, x11
000000000012b64c	b.eq	0x12b664
000000000012b650	ldr	x12, [x8, #-0x8]!
000000000012b654	str	x12, [x9, #-0x8]!
000000000012b658	cmp	x8, x11
000000000012b65c	b.ne	0x12b650
000000000012b660	ldr	x8, [x22]
000000000012b664	add	x11, x0, x1, lsl #3
000000000012b668	stp	x9, x10, [x19, #0x60]
000000000012b66c	str	x11, [x19, #0x70]
000000000012b670	cbz	x8, 0x12b67c
000000000012b674	mov	x0, x8
000000000012b678	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012b67c	add	w25, w25, #0x1
000000000012b680	cmp	w25, w26
000000000012b684	b.ne	0x12b314
000000000012b688	ldp	x29, x30, [sp, #0x60]
000000000012b68c	ldp	x20, x19, [sp, #0x50]
; ... (truncated 22 instructions)
```

### `ChmDoc::ReadSplinesFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc19ReadSplinesFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：259 行

```asm
000000000012baa0	sub	sp, sp, #0xa0
000000000012baa4	stp	x28, x27, [sp, #0x40]
000000000012baa8	stp	x26, x25, [sp, #0x50]
000000000012baac	stp	x24, x23, [sp, #0x60]
000000000012bab0	stp	x22, x21, [sp, #0x70]
000000000012bab4	stp	x20, x19, [sp, #0x80]
000000000012bab8	stp	x29, x30, [sp, #0x90]
000000000012babc	add	x29, sp, #0x90
000000000012bac0	mov	x22, x2
000000000012bac4	mov	x20, x1
000000000012bac8	mov	x21, x0
000000000012bacc	adrp	x8, 2169 ; 0x9a4000
000000000012bad0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000012bad4	ldr	x8, [x8]
000000000012bad8	str	x8, [sp, #0x38]
000000000012badc	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bae0	lsl	w8, w0, #16
000000000012bae4	tbz	w8, #0x1f, 0x12bb04
000000000012bae8	add	x1, sp, #0x28
000000000012baec	mov	x0, x20
000000000012baf0	mov	w2, #0x9
000000000012baf4	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000012baf8	mov	x0, x21
000000000012bafc	mov	x1, x20
000000000012bb00	b	0x12badc
000000000012bb04	cbz	w8, 0x12be28
000000000012bb08	mov	w27, #0x0
000000000012bb0c	lsr	w8, w8, #16
000000000012bb10	add	x9, x22, #0x78
000000000012bb14	stp	x22, x9, [sp, #0x10]
000000000012bb18	add	x9, x22, #0x88
000000000012bb1c	str	x9, [sp, #0x8]
000000000012bb20	cmp	w8, #0x1
000000000012bb24	csinc	w8, w8, wzr, gt
000000000012bb28	str	w8, [sp, #0x24]
000000000012bb2c	mov	w0, #0x28
000000000012bb30	bl	0x889298 ; symbol stub for: __Znwm
000000000012bb34	strh	wzr, [x0]
000000000012bb38	strb	wzr, [x0, #0x2]
000000000012bb3c	stp	xzr, xzr, [x0, #0x10]
000000000012bb40	str	xzr, [x0, #0x8]
000000000012bb44	mov	w8, #0x3
000000000012bb48	str	w8, [x0, #0x20]
000000000012bb4c	str	x0, [sp, #0x28]
000000000012bb50	mov	x0, x21
000000000012bb54	mov	x1, x20
000000000012bb58	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bb5c	mov	x24, x0
000000000012bb60	mov	x0, x21
000000000012bb64	mov	x1, x20
000000000012bb68	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bb6c	ldr	x25, [sp, #0x28]
000000000012bb70	strh	w0, [x25]
000000000012bb74	ldrsb	w9, [x21, #0x17]
000000000012bb78	and	w8, w9, #0xff
000000000012bb7c	tbnz	w9, #0x1f, 0x12bb90
000000000012bb80	cbz	w8, 0x12bc48
000000000012bb84	and	x9, x9, #0xff
000000000012bb88	mov	x10, x21
000000000012bb8c	b	0x12bb9c
000000000012bb90	ldr	x9, [x21, #0x8]
000000000012bb94	cbz	x9, 0x12bc48
000000000012bb98	ldr	x10, [x21]
000000000012bb9c	add	x9, x9, x10
000000000012bba0	ldurb	w9, [x9, #-0x1]
000000000012bba4	cmp	w9, #0x61
000000000012bba8	b.lo	0x12bbc0
000000000012bbac	ldrsh	w9, [x22, #0xc0]
000000000012bbb0	cmp	w9, w0, sxth
000000000012bbb4	b.ge	0x12bbc0
000000000012bbb8	strh	wzr, [x25]
000000000012bbbc	ldrb	w8, [x21, #0x17]
000000000012bbc0	tbnz	w8, #0x7, 0x12bbd4
000000000012bbc4	cbz	w8, 0x12bc48
000000000012bbc8	mov	w9, w8
000000000012bbcc	mov	x10, x21
000000000012bbd0	b	0x12bbe0
000000000012bbd4	ldr	x9, [x21, #0x8]
000000000012bbd8	cbz	x9, 0x12bc48
000000000012bbdc	ldr	x10, [x21]
000000000012bbe0	add	x9, x9, x10
000000000012bbe4	ldurb	w9, [x9, #-0x1]
000000000012bbe8	cmp	w9, #0x4f
000000000012bbec	b.lo	0x12bc04
000000000012bbf0	mov	x1, x20
000000000012bbf4	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bbf8	ldr	x25, [sp, #0x28]
000000000012bbfc	strb	w0, [x25, #0x2]
000000000012bc00	ldrb	w8, [x21, #0x17]
000000000012bc04	tbnz	w8, #0x7, 0x12bc18
000000000012bc08	cbz	w8, 0x12bc48
000000000012bc0c	mov	w8, w8
000000000012bc10	mov	x9, x21
000000000012bc14	b	0x12bc24
000000000012bc18	ldr	x8, [x21, #0x8]
000000000012bc1c	cbz	x8, 0x12bc48
000000000012bc20	ldr	x9, [x21]
000000000012bc24	add	x8, x8, x9
000000000012bc28	ldurb	w8, [x8, #-0x1]
000000000012bc2c	cmp	w8, #0x62
000000000012bc30	b.ne	0x12bc48
000000000012bc34	mov	x0, x21
000000000012bc38	mov	x1, x20
000000000012bc3c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bc40	ldr	x25, [sp, #0x28]
000000000012bc44	strh	w0, [x25, #0x20]
000000000012bc48	lsl	w8, w24, #16
000000000012bc4c	cmp	w8, #0x1
000000000012bc50	b.lt	0x12bd50
000000000012bc54	mov	w28, #0x0
000000000012bc58	and	w8, w24, #0xffff
000000000012bc5c	cmp	w8, #0x1
000000000012bc60	csinc	w23, w8, wzr, gt
000000000012bc64	mov	x0, x21
000000000012bc68	mov	x1, x20
000000000012bc6c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bc70	mov	x25, x0
000000000012bc74	mov	x0, x21
000000000012bc78	mov	x1, x20
000000000012bc7c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012bc80	mov	x26, x0
000000000012bc84	ldr	x22, [sp, #0x28]
000000000012bc88	ldr	x8, [x22, #0x10]
000000000012bc8c	mov	x0, x22
000000000012bc90	ldr	x9, [x0, #0x18]!
000000000012bc94	cmp	x8, x9
000000000012bc98	b.eq	0x12bcac
000000000012bc9c	bfi	w26, w25, #16, #16
000000000012bca0	str	w26, [x8], #0x4
000000000012bca4	str	x8, [x22, #0x10]
000000000012bca8	b	0x12bd3c
000000000012bcac	add	x24, x22, #0x8
000000000012bcb0	ldr	x9, [x24]
000000000012bcb4	sub	x8, x8, x9
000000000012bcb8	asr	x19, x8, #2
000000000012bcbc	add	x9, x19, #0x1
000000000012bcc0	lsr	x10, x9, #62
000000000012bcc4	cbnz	x10, 0x12be60
000000000012bcc8	asr	x10, x8, #1
000000000012bccc	cmp	x10, x9
000000000012bcd0	csel	x9, x10, x9, hi
000000000012bcd4	mov	x10, #0x7ffffffffffffffc
000000000012bcd8	cmp	x8, x10
000000000012bcdc	mov	x8, #0x3fffffffffffffff
000000000012bce0	csel	x1, x9, x8, lo
000000000012bce4	cbz	x1, 0x12bcf0
000000000012bce8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8ChmPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000012bcec	b	0x12bcf4
000000000012bcf0	mov	x0, #0x0
000000000012bcf4	add	x9, x0, x19, lsl #2
000000000012bcf8	bfi	w26, w25, #16, #16
000000000012bcfc	mov	x10, x9
000000000012bd00	str	w26, [x10], #0x4
000000000012bd04	ldp	x11, x8, [x22, #0x8]
000000000012bd08	cmp	x8, x11
000000000012bd0c	b.eq	0x12bd24
000000000012bd10	ldr	w12, [x8, #-0x4]!
000000000012bd14	str	w12, [x9, #-0x4]!
000000000012bd18	cmp	x8, x11
000000000012bd1c	b.ne	0x12bd10
000000000012bd20	ldr	x8, [x24]
000000000012bd24	add	x11, x0, x1, lsl #2
000000000012bd28	stp	x9, x10, [x22, #0x8]
000000000012bd2c	str	x11, [x22, #0x18]
000000000012bd30	cbz	x8, 0x12bd3c
000000000012bd34	mov	x0, x8
000000000012bd38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012bd3c	add	w28, w28, #0x1
000000000012bd40	cmp	w28, w23
000000000012bd44	b.ne	0x12bc64
000000000012bd48	ldr	x25, [sp, #0x28]
000000000012bd4c	ldr	x22, [sp, #0x10]
000000000012bd50	str	xzr, [sp, #0x28]
000000000012bd54	ldp	x9, x8, [x22, #0x80]
000000000012bd58	cmp	x9, x8
000000000012bd5c	b.hs	0x12bd6c
000000000012bd60	str	x25, [x9], #0x8
000000000012bd64	str	x9, [x22, #0x80]
000000000012bd68	b	0x12be04
000000000012bd6c	ldr	x10, [sp, #0x18]
000000000012bd70	ldr	x10, [x10]
000000000012bd74	sub	x9, x9, x10
000000000012bd78	asr	x19, x9, #3
000000000012bd7c	add	x9, x19, #0x1
000000000012bd80	lsr	x11, x9, #61
000000000012bd84	cbnz	x11, 0x12be6c
000000000012bd88	sub	x8, x8, x10
000000000012bd8c	asr	x10, x8, #2
000000000012bd90	cmp	x10, x9
000000000012bd94	csel	x9, x10, x9, hi
000000000012bd98	mov	x10, #0x7ffffffffffffff8
000000000012bd9c	cmp	x8, x10
000000000012bda0	mov	x8, #0x1fffffffffffffff
000000000012bda4	csel	x1, x9, x8, lo
000000000012bda8	cbz	x1, 0x12bdb8
000000000012bdac	ldr	x0, [sp, #0x8]
000000000012bdb0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9ChmSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012bdb4	b	0x12bdbc
000000000012bdb8	mov	x0, #0x0
000000000012bdbc	add	x9, x0, x19, lsl #3
000000000012bdc0	mov	x10, x9
000000000012bdc4	str	x25, [x10], #0x8
000000000012bdc8	ldp	x11, x8, [x22, #0x78]
000000000012bdcc	cmp	x8, x11
000000000012bdd0	b.eq	0x12bdec
000000000012bdd4	ldr	x12, [x8, #-0x8]!
000000000012bdd8	str	x12, [x9, #-0x8]!
000000000012bddc	cmp	x8, x11
000000000012bde0	b.ne	0x12bdd4
000000000012bde4	ldr	x8, [sp, #0x18]
000000000012bde8	ldr	x8, [x8]
000000000012bdec	add	x11, x0, x1, lsl #3
000000000012bdf0	stp	x9, x10, [x22, #0x78]
000000000012bdf4	str	x11, [x22, #0x88]
000000000012bdf8	cbz	x8, 0x12be04
000000000012bdfc	mov	x0, x8
000000000012be00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012be04	ldr	x1, [sp, #0x28]
000000000012be08	str	xzr, [sp, #0x28]
000000000012be0c	cbz	x1, 0x12be18
000000000012be10	add	x0, sp, #0x28
000000000012be14	bl	__ZNKSt3__114default_deleteI9ChmSplineEclB8ue170006EPS1_
000000000012be18	add	w27, w27, #0x1
000000000012be1c	ldr	w8, [sp, #0x24]
000000000012be20	cmp	w27, w8
000000000012be24	b.ne	0x12bb2c
000000000012be28	ldr	x8, [sp, #0x38]
000000000012be2c	adrp	x9, 2169 ; 0x9a4000
000000000012be30	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000012be34	ldr	x9, [x9]
000000000012be38	cmp	x9, x8
000000000012be3c	b.ne	0x12be78
000000000012be40	ldp	x29, x30, [sp, #0x90]
000000000012be44	ldp	x20, x19, [sp, #0x80]
000000000012be48	ldp	x22, x21, [sp, #0x70]
000000000012be4c	ldp	x24, x23, [sp, #0x60]
000000000012be50	ldp	x26, x25, [sp, #0x50]
000000000012be54	ldp	x28, x27, [sp, #0x40]
000000000012be58	add	sp, sp, #0xa0
000000000012be5c	ret
000000000012be60	mov	x0, x24
000000000012be64	bl	__ZNKSt3__16vectorI8ChmPointNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
000000000012be68	b	0x12be74
000000000012be6c	ldr	x0, [sp, #0x18]
000000000012be70	bl	__ZNKSt3__16vectorIP9ChmSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000012be74	brk	#0x1
000000000012be78	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000012be7c	b	0x12be8c
000000000012be80	b	0x12be8c
000000000012be84	b	0x12be8c
; ... (truncated 9 instructions)
```

### `ChmDoc::ReadAtomsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc18ReadAtomsFromScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：244 行

```asm
0000000000129bd4	sub	sp, sp, #0xa0
0000000000129bd8	stp	x28, x27, [sp, #0x40]
0000000000129bdc	stp	x26, x25, [sp, #0x50]
0000000000129be0	stp	x24, x23, [sp, #0x60]
0000000000129be4	stp	x22, x21, [sp, #0x70]
0000000000129be8	stp	x20, x19, [sp, #0x80]
0000000000129bec	stp	x29, x30, [sp, #0x90]
0000000000129bf0	add	x29, sp, #0x90
0000000000129bf4	mov	x19, x2
0000000000129bf8	mov	x20, x1
0000000000129bfc	mov	x21, x0
0000000000129c00	add	x22, x2, #0x10
0000000000129c04	mov	w24, #0x1
0000000000129c08	mov	w25, #0x30000
0000000000129c0c	mov	w26, #0x2
0000000000129c10	mov	w27, #0xffff
0000000000129c14	mov	w0, #0x40
0000000000129c18	bl	0x889298 ; symbol stub for: __Znwm
0000000000129c1c	mov	x28, x0
0000000000129c20	str	wzr, [x0]
0000000000129c24	mov	x23, x0
0000000000129c28	movi.2d	v0, #0000000000000000
0000000000129c2c	str	q0, [x23, #0x6]!
0000000000129c30	strb	w24, [x0, #0x4]
0000000000129c34	stur	q0, [x0, #0x16]
0000000000129c38	stur	x25, [x0, #0x26]
0000000000129c3c	strh	wzr, [x0, #0x2e]
0000000000129c40	strb	w26, [x0, #0x30]
0000000000129c44	stur	xzr, [x0, #0x31]
0000000000129c48	mov	x0, x21
0000000000129c4c	mov	x1, x20
0000000000129c50	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129c54	strh	w0, [x28, #0x2]
0000000000129c58	bics	wzr, w27, w0
0000000000129c5c	b.eq	0x129da8
0000000000129c60	mov	x0, x21
0000000000129c64	mov	x1, x20
0000000000129c68	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129c6c	strh	w0, [x28]
0000000000129c70	ldrb	w8, [x21, #0x17]
0000000000129c74	tbnz	w8, #0x7, 0x129c88
0000000000129c78	cbz	w8, 0x129cfc
0000000000129c7c	mov	x9, x8
0000000000129c80	mov	x10, x21
0000000000129c84	b	0x129c94
0000000000129c88	ldr	x9, [x21, #0x8]
0000000000129c8c	cbz	x9, 0x129cfc
0000000000129c90	ldr	x10, [x21]
0000000000129c94	add	x9, x9, x10
0000000000129c98	ldurb	w9, [x9, #-0x1]
0000000000129c9c	cmp	w9, #0x34
0000000000129ca0	b.lo	0x129cb8
0000000000129ca4	mov	x0, x21
0000000000129ca8	mov	x1, x20
0000000000129cac	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129cb0	strh	w0, [x23]
0000000000129cb4	ldrb	w8, [x21, #0x17]
0000000000129cb8	tbnz	w8, #0x7, 0x129ccc
0000000000129cbc	cbz	w8, 0x129cfc
0000000000129cc0	mov	w8, w8
0000000000129cc4	mov	x9, x21
0000000000129cc8	b	0x129cd8
0000000000129ccc	ldr	x8, [x21, #0x8]
0000000000129cd0	cbz	x8, 0x129cfc
0000000000129cd4	ldr	x9, [x21]
0000000000129cd8	add	x8, x8, x9
0000000000129cdc	ldurb	w8, [x8, #-0x1]
0000000000129ce0	cmp	w8, #0x43
0000000000129ce4	b.lo	0x129cfc
0000000000129ce8	mov	x0, x21
0000000000129cec	mov	x1, x20
0000000000129cf0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129cf4	add	x8, x28, #0x2a
0000000000129cf8	strh	w0, [x8]
0000000000129cfc	ldp	x9, x8, [x19, #0x8]
0000000000129d00	cmp	x9, x8
0000000000129d04	b.hs	0x129d14
0000000000129d08	str	x28, [x9], #0x8
0000000000129d0c	str	x9, [x19, #0x8]
0000000000129d10	b	0x129c14
0000000000129d14	ldr	x10, [x19]
0000000000129d18	sub	x9, x9, x10
0000000000129d1c	asr	x23, x9, #3
0000000000129d20	add	x9, x23, #0x1
0000000000129d24	lsr	x11, x9, #61
0000000000129d28	cbnz	x11, 0x129f74
0000000000129d2c	sub	x8, x8, x10
0000000000129d30	asr	x10, x8, #2
0000000000129d34	cmp	x10, x9
0000000000129d38	csel	x9, x10, x9, hi
0000000000129d3c	mov	x10, #0x7ffffffffffffff8
0000000000129d40	cmp	x8, x10
0000000000129d44	mov	x8, #0x1fffffffffffffff
0000000000129d48	csel	x1, x9, x8, lo
0000000000129d4c	cbz	x1, 0x129d5c
0000000000129d50	mov	x0, x22
0000000000129d54	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7ChmAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000129d58	b	0x129d60
0000000000129d5c	mov	x0, #0x0
0000000000129d60	add	x9, x0, x23, lsl #3
0000000000129d64	mov	x10, x9
0000000000129d68	str	x28, [x10], #0x8
0000000000129d6c	ldp	x11, x8, [x19]
0000000000129d70	cmp	x8, x11
0000000000129d74	b.eq	0x129d8c
0000000000129d78	ldr	x12, [x8, #-0x8]!
0000000000129d7c	str	x12, [x9, #-0x8]!
0000000000129d80	cmp	x8, x11
0000000000129d84	b.ne	0x129d78
0000000000129d88	ldr	x8, [x19]
0000000000129d8c	add	x11, x0, x1, lsl #3
0000000000129d90	stp	x9, x10, [x19]
0000000000129d94	str	x11, [x19, #0x10]
0000000000129d98	cbz	x8, 0x129c14
0000000000129d9c	mov	x0, x8
0000000000129da0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000129da4	b	0x129c14
0000000000129da8	mov	x0, x28
0000000000129dac	bl	__ZN7ChmAtomD2Ev
0000000000129db0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000129db4	ldrsb	w8, [x21, #0x17]
0000000000129db8	tbnz	w8, #0x1f, 0x129dcc
0000000000129dbc	mov	x9, x21
0000000000129dc0	and	x8, x8, #0xff
0000000000129dc4	cbnz	w8, 0x129dd8
0000000000129dc8	b	0x129f54
0000000000129dcc	ldr	x8, [x21, #0x8]
0000000000129dd0	cbz	x8, 0x129f54
0000000000129dd4	ldr	x9, [x21]
0000000000129dd8	add	x8, x8, x9
0000000000129ddc	ldurb	w8, [x8, #-0x1]
0000000000129de0	cmp	w8, #0x49
0000000000129de4	b.lo	0x129f04
0000000000129de8	mov	x0, x21
0000000000129dec	mov	x1, x20
0000000000129df0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129df4	tbnz	w0, #0xf, 0x129f04
0000000000129df8	mov	x8, sp
0000000000129dfc	orr	x22, x8, #0x6
0000000000129e00	add	x23, x8, #0x2a
0000000000129e04	mov	w24, #0x1
0000000000129e08	mov	w25, #0x3
0000000000129e0c	mov	w26, #0x2
0000000000129e10	str	wzr, [sp]
0000000000129e14	strb	w24, [sp, #0x4]
0000000000129e18	movi.2d	v0, #0000000000000000
0000000000129e1c	stp	q0, q0, [x22]
0000000000129e20	strh	wzr, [x22, #0x20]
0000000000129e24	strh	w25, [sp, #0x28]
0000000000129e28	str	wzr, [x23]
0000000000129e2c	strh	wzr, [x23, #0x4]
0000000000129e30	strb	w26, [sp, #0x30]
0000000000129e34	stur	xzr, [sp, #0x31]
0000000000129e38	sxth	x8, w0
0000000000129e3c	ldp	x9, x10, [x19]
0000000000129e40	sub	x10, x10, x9
0000000000129e44	cmp	x8, x10, asr #3
0000000000129e48	b.hs	0x129e54
0000000000129e4c	ldr	x27, [x9, x8, lsl #3]
0000000000129e50	b	0x129e58
0000000000129e54	mov	x27, sp
0000000000129e58	mov	x0, x21
0000000000129e5c	mov	x1, x20
0000000000129e60	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129e64	strh	w0, [x27, #0x2c]
0000000000129e68	mov	x1, x20
0000000000129e6c	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129e70	strb	w0, [x27, #0x2e]
0000000000129e74	mov	x1, x20
0000000000129e78	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129e7c	strb	w0, [x27, #0x2f]
0000000000129e80	mov	x1, x20
0000000000129e84	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129e88	strb	w0, [x27, #0x30]
0000000000129e8c	mov	x1, x20
0000000000129e90	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129e94	strb	w0, [x27, #0x31]
0000000000129e98	mov	x1, x20
0000000000129e9c	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129ea0	strb	w0, [x27, #0x32]
0000000000129ea4	mov	x1, x20
0000000000129ea8	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129eac	strb	w0, [x27, #0x33]
0000000000129eb0	mov	x1, x20
0000000000129eb4	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129eb8	strb	w0, [x27, #0x34]
0000000000129ebc	mov	x1, x20
0000000000129ec0	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129ec4	strb	w0, [x27, #0x35]
0000000000129ec8	mov	x1, x20
0000000000129ecc	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129ed0	strb	w0, [x27, #0x36]
0000000000129ed4	mov	x1, x20
0000000000129ed8	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129edc	and	w8, w0, #0x3
0000000000129ee0	strb	w8, [x27, #0x38]
0000000000129ee4	ubfx	w8, w0, #2, #6
0000000000129ee8	strb	w8, [x27, #0x37]
0000000000129eec	mov	x0, sp
0000000000129ef0	bl	__ZN7ChmAtomD2Ev
0000000000129ef4	mov	x0, x21
0000000000129ef8	mov	x1, x20
0000000000129efc	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129f00	tbz	w0, #0xf, 0x129e10
0000000000129f04	ldrsb	w8, [x21, #0x17]
0000000000129f08	tbnz	w8, #0x1f, 0x129f1c
0000000000129f0c	mov	x9, x21
0000000000129f10	and	x8, x8, #0xff
0000000000129f14	cbnz	w8, 0x129f28
0000000000129f18	b	0x129f54
0000000000129f1c	ldr	x8, [x21, #0x8]
0000000000129f20	cbz	x8, 0x129f54
0000000000129f24	ldr	x9, [x21]
0000000000129f28	add	x8, x8, x9
0000000000129f2c	ldurb	w8, [x8, #-0x1]
0000000000129f30	cmp	w8, #0x39
0000000000129f34	b.lo	0x129f54
0000000000129f38	ldp	x8, x9, [x19]
0000000000129f3c	cmp	x8, x9
0000000000129f40	b.eq	0x129f54
0000000000129f44	mov	x0, x21
0000000000129f48	mov	x1, x20
0000000000129f4c	mov	x2, x19
0000000000129f50	bl	__ZN6ChmDoc14ReadAtomColorsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
0000000000129f54	ldp	x29, x30, [sp, #0x90]
0000000000129f58	ldp	x20, x19, [sp, #0x80]
0000000000129f5c	ldp	x22, x21, [sp, #0x70]
0000000000129f60	ldp	x24, x23, [sp, #0x60]
0000000000129f64	ldp	x26, x25, [sp, #0x50]
0000000000129f68	ldp	x28, x27, [sp, #0x40]
0000000000129f6c	add	sp, sp, #0xa0
0000000000129f70	ret
0000000000129f74	mov	x0, x19
0000000000129f78	bl	__ZNKSt3__16vectorIP7ChmAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000129f7c	mov	x19, x0
0000000000129f80	mov	x0, sp
0000000000129f84	bl	__ZN7ChmAtomD2Ev
0000000000129f88	b	0x129f9c
0000000000129f8c	mov	x19, x0
0000000000129f90	mov	x0, x28
0000000000129f94	bl	__ZN7ChmAtomD2Ev
0000000000129f98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000129f9c	mov	x0, x19
0000000000129fa0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChmDoc::WritePicturesToFile(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const`

- **符号原名**：`__ZNK6ChmDoc19WritePicturesToFileERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPK7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：204 行

```asm
00000000004c0510	sub	sp, sp, #0x50
00000000004c0514	stp	x24, x23, [sp, #0x10]
00000000004c0518	stp	x22, x21, [sp, #0x20]
00000000004c051c	stp	x20, x19, [sp, #0x30]
00000000004c0520	stp	x29, x30, [sp, #0x40]
00000000004c0524	add	x29, sp, #0x40
00000000004c0528	mov	x19, x1
00000000004c052c	mov	x20, x0
00000000004c0530	ldp	x23, x8, [x2, #0xa8]
00000000004c0534	cmp	x23, x8
00000000004c0538	b.eq	0x4c07a0
00000000004c053c	mov	x21, x2
00000000004c0540	ldr	x8, [x23]
00000000004c0544	ldrsb	w9, [x8, #0x27]
00000000004c0548	tbnz	w9, #0x1f, 0x4c0554
00000000004c054c	and	x22, x9, #0xff
00000000004c0550	b	0x4c0558
00000000004c0554	ldr	x22, [x8, #0x18]
00000000004c0558	ldrsb	w8, [x20, #0x17]
00000000004c055c	tbnz	w8, #0x1f, 0x4c0570
00000000004c0560	mov	x9, x20
00000000004c0564	and	x8, x8, #0xff
00000000004c0568	cbnz	w8, 0x4c057c
00000000004c056c	b	0x4c059c
00000000004c0570	ldr	x8, [x20, #0x8]
00000000004c0574	cbz	x8, 0x4c059c
00000000004c0578	ldr	x9, [x20]
00000000004c057c	add	x8, x8, x9
00000000004c0580	ldurb	w8, [x8, #-0x1]
00000000004c0584	cmp	w8, #0x50
00000000004c0588	b.lo	0x4c059c
00000000004c058c	mov	x1, x19
00000000004c0590	mov	x2, x22
00000000004c0594	bl	__ZNK6ChmDoc8PutINT32ERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEi
00000000004c0598	b	0x4c05ec
00000000004c059c	tst	x22, #0xffff8000
00000000004c05a0	b.eq	0x4c05c0
00000000004c05a4	strb	wzr, [sp, #0xf]
00000000004c05a8	add	x1, sp, #0xf
00000000004c05ac	mov	x0, x19
00000000004c05b0	mov	w2, #0x1
00000000004c05b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c05b8	strb	wzr, [sp, #0xf]
00000000004c05bc	b	0x4c05dc
00000000004c05c0	lsr	x8, x22, #8
00000000004c05c4	strb	w8, [sp, #0xf]
00000000004c05c8	add	x1, sp, #0xf
00000000004c05cc	mov	x0, x19
00000000004c05d0	mov	w2, #0x1
00000000004c05d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c05d8	strb	w22, [sp, #0xf]
00000000004c05dc	add	x1, sp, #0xf
00000000004c05e0	mov	x0, x19
00000000004c05e4	mov	w2, #0x1
00000000004c05e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c05ec	ldrsb	w8, [x20, #0x17]
00000000004c05f0	tbnz	w8, #0x1f, 0x4c0604
00000000004c05f4	mov	x9, x20
00000000004c05f8	and	x8, x8, #0xff
00000000004c05fc	cbnz	w8, 0x4c0610
00000000004c0600	b	0x4c0654
00000000004c0604	ldr	x8, [x20, #0x8]
00000000004c0608	cbz	x8, 0x4c0654
00000000004c060c	ldr	x9, [x20]
00000000004c0610	add	x8, x8, x9
00000000004c0614	ldurb	w8, [x8, #-0x1]
00000000004c0618	cmp	w8, #0x4b
00000000004c061c	b.lo	0x4c0654
00000000004c0620	ldr	x8, [x23]
00000000004c0624	ldrh	w24, [x8]
00000000004c0628	lsr	w8, w24, #8
00000000004c062c	strb	w8, [sp, #0xf]
00000000004c0630	add	x1, sp, #0xf
00000000004c0634	mov	x0, x19
00000000004c0638	mov	w2, #0x1
00000000004c063c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0640	strb	w24, [sp, #0xf]
00000000004c0644	add	x1, sp, #0xf
00000000004c0648	mov	x0, x19
00000000004c064c	mov	w2, #0x1
00000000004c0650	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0654	ldr	x8, [x23]
00000000004c0658	ldrh	w24, [x8, #0x4]
00000000004c065c	lsr	w8, w24, #8
00000000004c0660	strb	w8, [sp, #0xf]
00000000004c0664	add	x1, sp, #0xf
00000000004c0668	mov	x0, x19
00000000004c066c	mov	w2, #0x1
00000000004c0670	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0674	strb	w24, [sp, #0xf]
00000000004c0678	add	x1, sp, #0xf
00000000004c067c	mov	x0, x19
00000000004c0680	mov	w2, #0x1
00000000004c0684	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0688	ldr	x8, [x23]
00000000004c068c	ldrh	w24, [x8, #0x6]
00000000004c0690	lsr	w8, w24, #8
00000000004c0694	strb	w8, [sp, #0xf]
00000000004c0698	add	x1, sp, #0xf
00000000004c069c	mov	x0, x19
00000000004c06a0	mov	w2, #0x1
00000000004c06a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c06a8	strb	w24, [sp, #0xf]
00000000004c06ac	add	x1, sp, #0xf
00000000004c06b0	mov	x0, x19
00000000004c06b4	mov	w2, #0x1
00000000004c06b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c06bc	ldr	x8, [x23]
00000000004c06c0	ldrh	w24, [x8, #0x8]
00000000004c06c4	lsr	w8, w24, #8
00000000004c06c8	strb	w8, [sp, #0xf]
00000000004c06cc	add	x1, sp, #0xf
00000000004c06d0	mov	x0, x19
00000000004c06d4	mov	w2, #0x1
00000000004c06d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c06dc	strb	w24, [sp, #0xf]
00000000004c06e0	add	x1, sp, #0xf
00000000004c06e4	mov	x0, x19
00000000004c06e8	mov	w2, #0x1
00000000004c06ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c06f0	ldr	x8, [x23]
00000000004c06f4	ldrh	w24, [x8, #0xa]
00000000004c06f8	lsr	w8, w24, #8
00000000004c06fc	strb	w8, [sp, #0xf]
00000000004c0700	add	x1, sp, #0xf
00000000004c0704	mov	x0, x19
00000000004c0708	mov	w2, #0x1
00000000004c070c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0710	strb	w24, [sp, #0xf]
00000000004c0714	add	x1, sp, #0xf
00000000004c0718	mov	x0, x19
00000000004c071c	mov	w2, #0x1
00000000004c0720	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0724	ldrsb	w8, [x20, #0x17]
00000000004c0728	tbnz	w8, #0x1f, 0x4c073c
00000000004c072c	mov	x9, x20
00000000004c0730	and	x8, x8, #0xff
00000000004c0734	cbnz	w8, 0x4c0748
00000000004c0738	b	0x4c0764
00000000004c073c	ldr	x8, [x20, #0x8]
00000000004c0740	cbz	x8, 0x4c0764
00000000004c0744	ldr	x9, [x20]
00000000004c0748	add	x8, x8, x9
00000000004c074c	ldurb	w8, [x8, #-0x1]
00000000004c0750	cmp	w8, #0x55
00000000004c0754	b.lo	0x4c0764
00000000004c0758	mov	x1, x19
00000000004c075c	mov	w2, #0x0
00000000004c0760	bl	__ZNK6ChmDoc8PutINT32ERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEi
00000000004c0764	cbz	w22, 0x4c0790
00000000004c0768	ldr	x8, [x23]
00000000004c076c	ldr	x9, [x8, #0x10]!
00000000004c0770	ldrb	w10, [x8, #0x17]
00000000004c0774	sxtb	w11, w10
00000000004c0778	ldr	x12, [x8, #0x8]
00000000004c077c	cmp	w11, #0x0
00000000004c0780	csel	x1, x9, x8, lt
00000000004c0784	csel	x2, x12, x10, lt
00000000004c0788	mov	x0, x19
00000000004c078c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004c0790	add	x23, x23, #0x8
00000000004c0794	ldr	x8, [x21, #0xb0]
00000000004c0798	cmp	x23, x8
00000000004c079c	b.ne	0x4c0540
00000000004c07a0	ldrsb	w8, [x20, #0x17]
00000000004c07a4	tbnz	w8, #0x1f, 0x4c07b4
00000000004c07a8	and	x8, x8, #0xff
00000000004c07ac	cbnz	w8, 0x4c07c0
00000000004c07b0	b	0x4c07fc
00000000004c07b4	ldr	x8, [x20, #0x8]
00000000004c07b8	cbz	x8, 0x4c07fc
00000000004c07bc	ldr	x20, [x20]
00000000004c07c0	add	x8, x8, x20
00000000004c07c4	ldurb	w8, [x8, #-0x1]
00000000004c07c8	cmp	w8, #0x4f
00000000004c07cc	b.ls	0x4c07fc
00000000004c07d0	mov	w20, #0xff
00000000004c07d4	strb	w20, [sp, #0xf]
00000000004c07d8	add	x1, sp, #0xf
00000000004c07dc	mov	x0, x19
00000000004c07e0	mov	w2, #0x1
00000000004c07e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c07e8	strb	w20, [sp, #0xf]
00000000004c07ec	add	x1, sp, #0xf
00000000004c07f0	mov	x0, x19
00000000004c07f4	mov	w2, #0x1
00000000004c07f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c07fc	mov	w20, #0xff
00000000004c0800	strb	w20, [sp, #0xf]
00000000004c0804	add	x1, sp, #0xf
00000000004c0808	mov	x0, x19
00000000004c080c	mov	w2, #0x1
00000000004c0810	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0814	strb	w20, [sp, #0xf]
00000000004c0818	add	x1, sp, #0xf
00000000004c081c	mov	x0, x19
00000000004c0820	mov	w2, #0x1
00000000004c0824	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0828	ldp	x29, x30, [sp, #0x40]
00000000004c082c	ldp	x20, x19, [sp, #0x30]
00000000004c0830	ldp	x22, x21, [sp, #0x20]
00000000004c0834	ldp	x24, x23, [sp, #0x10]
00000000004c0838	add	sp, sp, #0x50
00000000004c083c	ret
```

### `ChmDoc::ReadArrowsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc19ReadArrowsFromScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：184 行

```asm
000000000012b6e8	stp	x28, x27, [sp, #-0x60]!
000000000012b6ec	stp	x26, x25, [sp, #0x10]
000000000012b6f0	stp	x24, x23, [sp, #0x20]
000000000012b6f4	stp	x22, x21, [sp, #0x30]
000000000012b6f8	stp	x20, x19, [sp, #0x40]
000000000012b6fc	stp	x29, x30, [sp, #0x50]
000000000012b700	add	x29, sp, #0x50
000000000012b704	mov	x19, x2
000000000012b708	mov	x20, x1
000000000012b70c	mov	x21, x0
000000000012b710	add	x22, x2, #0x60
000000000012b714	add	x23, x2, #0x70
000000000012b718	mov	w25, #0x3
000000000012b71c	mov	w26, #0xffff
000000000012b720	mov	x28, #0x1fffffffffffffff
000000000012b724	mov	w0, #0x14
000000000012b728	bl	0x889298 ; symbol stub for: __Znwm
000000000012b72c	mov	x24, x0
000000000012b730	str	xzr, [x0]
000000000012b734	stur	xzr, [x0, #0x6]
000000000012b738	stur	w25, [x0, #0xe]
000000000012b73c	mov	x0, x21
000000000012b740	mov	x1, x20
000000000012b744	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b748	str	w0, [x24]
000000000012b74c	bics	wzr, w26, w0
000000000012b750	b.eq	0x12b920
000000000012b754	mov	x0, x21
000000000012b758	mov	x1, x20
000000000012b75c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b760	mov	x0, x21
000000000012b764	mov	x1, x20
000000000012b768	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b76c	strh	w0, [x24, #0x6]
000000000012b770	mov	x0, x21
000000000012b774	mov	x1, x20
000000000012b778	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b77c	strh	w0, [x24, #0x4]
000000000012b780	mov	x0, x21
000000000012b784	mov	x1, x20
000000000012b788	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b78c	strh	w0, [x24, #0xa]
000000000012b790	mov	x0, x21
000000000012b794	mov	x1, x20
000000000012b798	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b79c	strh	w0, [x24, #0x8]
000000000012b7a0	ldrb	w8, [x21, #0x17]
000000000012b7a4	tbnz	w8, #0x7, 0x12b7b8
000000000012b7a8	mov	x9, x8
000000000012b7ac	mov	x10, x21
000000000012b7b0	cbnz	w8, 0x12b7c4
000000000012b7b4	b	0x12b7d4
000000000012b7b8	ldr	x9, [x21, #0x8]
000000000012b7bc	cbz	x9, 0x12b7d4
000000000012b7c0	ldr	x10, [x21]
000000000012b7c4	add	x9, x9, x10
000000000012b7c8	ldurb	w9, [x9, #-0x1]
000000000012b7cc	cmp	w9, #0x43
000000000012b7d0	b.hi	0x12b7f4
000000000012b7d4	ldr	w9, [x24]
000000000012b7d8	cmp	w9, #0x4a
000000000012b7dc	b.eq	0x12b7e8
000000000012b7e0	cmp	w9, #0x3d
000000000012b7e4	b.ne	0x12b7f4
000000000012b7e8	ldur	d0, [x24, #0x4]
000000000012b7ec	rev64.2s	v0, v0
000000000012b7f0	stur	d0, [x24, #0x4]
000000000012b7f4	tbnz	w8, #0x7, 0x12b808
000000000012b7f8	mov	x9, x8
000000000012b7fc	mov	x10, x21
000000000012b800	cbnz	w8, 0x12b814
000000000012b804	b	0x12b878
000000000012b808	ldr	x9, [x21, #0x8]
000000000012b80c	cbz	x9, 0x12b878
000000000012b810	ldr	x10, [x21]
000000000012b814	add	x9, x9, x10
000000000012b818	ldurb	w9, [x9, #-0x1]
000000000012b81c	cmp	w9, #0x34
000000000012b820	b.lo	0x12b838
000000000012b824	mov	x0, x21
000000000012b828	mov	x1, x20
000000000012b82c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b830	strh	w0, [x24, #0xc]
000000000012b834	ldrb	w8, [x21, #0x17]
000000000012b838	tbnz	w8, #0x7, 0x12b84c
000000000012b83c	cbz	w8, 0x12b878
000000000012b840	mov	w8, w8
000000000012b844	mov	x9, x21
000000000012b848	b	0x12b858
000000000012b84c	ldr	x8, [x21, #0x8]
000000000012b850	cbz	x8, 0x12b878
000000000012b854	ldr	x9, [x21]
000000000012b858	add	x8, x8, x9
000000000012b85c	ldurb	w8, [x8, #-0x1]
000000000012b860	cmp	w8, #0x43
000000000012b864	b.lo	0x12b878
000000000012b868	mov	x0, x21
000000000012b86c	mov	x1, x20
000000000012b870	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b874	strh	w0, [x24, #0x10]
000000000012b878	ldp	x9, x8, [x19, #0x68]
000000000012b87c	cmp	x9, x8
000000000012b880	b.hs	0x12b890
000000000012b884	str	x24, [x9], #0x8
000000000012b888	str	x9, [x19, #0x68]
000000000012b88c	b	0x12b724
000000000012b890	ldr	x10, [x22]
000000000012b894	sub	x9, x9, x10
000000000012b898	asr	x27, x9, #3
000000000012b89c	add	x9, x27, #0x1
000000000012b8a0	lsr	x11, x9, #61
000000000012b8a4	cbnz	x11, 0x12b9ac
000000000012b8a8	sub	x8, x8, x10
000000000012b8ac	asr	x10, x8, #2
000000000012b8b0	cmp	x10, x9
000000000012b8b4	csel	x9, x10, x9, hi
000000000012b8b8	mov	x10, #0x7ffffffffffffff8
000000000012b8bc	cmp	x8, x10
000000000012b8c0	csel	x1, x9, x28, lo
000000000012b8c4	cbz	x1, 0x12b8d4
000000000012b8c8	mov	x0, x23
000000000012b8cc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8ChmArrowEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012b8d0	b	0x12b8d8
000000000012b8d4	mov	x0, #0x0
000000000012b8d8	add	x9, x0, x27, lsl #3
000000000012b8dc	mov	x10, x9
000000000012b8e0	str	x24, [x10], #0x8
000000000012b8e4	ldp	x11, x8, [x19, #0x60]
000000000012b8e8	cmp	x8, x11
000000000012b8ec	b.eq	0x12b904
000000000012b8f0	ldr	x12, [x8, #-0x8]!
000000000012b8f4	str	x12, [x9, #-0x8]!
000000000012b8f8	cmp	x8, x11
000000000012b8fc	b.ne	0x12b8f0
000000000012b900	ldr	x8, [x22]
000000000012b904	add	x11, x0, x1, lsl #3
000000000012b908	stp	x9, x10, [x19, #0x60]
000000000012b90c	str	x11, [x19, #0x70]
000000000012b910	cbz	x8, 0x12b724
000000000012b914	mov	x0, x8
000000000012b918	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012b91c	b	0x12b724
000000000012b920	mov	x0, x24
000000000012b924	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012b928	ldrsb	w8, [x21, #0x17]
000000000012b92c	tbnz	w8, #0x1f, 0x12b940
000000000012b930	mov	x9, x21
000000000012b934	and	x8, x8, #0xff
000000000012b938	cbnz	w8, 0x12b94c
000000000012b93c	b	0x12b990
000000000012b940	ldr	x8, [x21, #0x8]
000000000012b944	cbz	x8, 0x12b990
000000000012b948	ldr	x9, [x21]
000000000012b94c	add	x8, x8, x9
000000000012b950	ldurb	w8, [x8, #-0x1]
000000000012b954	cmp	w8, #0x39
000000000012b958	b.lo	0x12b990
000000000012b95c	ldp	x8, x9, [x19, #0x60]
000000000012b960	cmp	x8, x9
000000000012b964	b.eq	0x12b990
000000000012b968	mov	x0, x21
000000000012b96c	mov	x1, x20
000000000012b970	mov	x2, x19
000000000012b974	ldp	x29, x30, [sp, #0x50]
000000000012b978	ldp	x20, x19, [sp, #0x40]
000000000012b97c	ldp	x22, x21, [sp, #0x30]
000000000012b980	ldp	x24, x23, [sp, #0x20]
000000000012b984	ldp	x26, x25, [sp, #0x10]
000000000012b988	ldp	x28, x27, [sp], #0x60
000000000012b98c	b	__ZN6ChmDoc15ReadArrowColorsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage
000000000012b990	ldp	x29, x30, [sp, #0x50]
000000000012b994	ldp	x20, x19, [sp, #0x40]
000000000012b998	ldp	x22, x21, [sp, #0x30]
000000000012b99c	ldp	x24, x23, [sp, #0x20]
000000000012b9a0	ldp	x26, x25, [sp, #0x10]
000000000012b9a4	ldp	x28, x27, [sp], #0x60
000000000012b9a8	ret
000000000012b9ac	mov	x0, x22
000000000012b9b0	bl	__ZNKSt3__16vectorIP8ChmArrowNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000012b9b4	mov	x19, x0
000000000012b9b8	mov	x0, x24
000000000012b9bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012b9c0	mov	x0, x19
000000000012b9c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChmDoc::ReadCirclesFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc19ReadCirclesFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
000000000012ab7c	stp	x28, x27, [sp, #-0x60]!
000000000012ab80	stp	x26, x25, [sp, #0x10]
000000000012ab84	stp	x24, x23, [sp, #0x20]
000000000012ab88	stp	x22, x21, [sp, #0x30]
000000000012ab8c	stp	x20, x19, [sp, #0x40]
000000000012ab90	stp	x29, x30, [sp, #0x50]
000000000012ab94	add	x29, sp, #0x50
000000000012ab98	mov	x19, x2
000000000012ab9c	mov	x20, x1
000000000012aba0	mov	x21, x0
000000000012aba4	ldrsb	w8, [x0, #0x17]
000000000012aba8	tbnz	w8, #0x1f, 0x12abbc
000000000012abac	mov	x9, x21
000000000012abb0	and	x8, x8, #0xff
000000000012abb4	cbnz	w8, 0x12abc8
000000000012abb8	b	0x12abd8
000000000012abbc	ldr	x8, [x21, #0x8]
000000000012abc0	cbz	x8, 0x12abd8
000000000012abc4	ldr	x9, [x21]
000000000012abc8	add	x8, x8, x9
000000000012abcc	ldurb	w8, [x8, #-0x1]
000000000012abd0	cmp	w8, #0x4a
000000000012abd4	b.hi	0x12ad18
000000000012abd8	mov	x0, x21
000000000012abdc	mov	x1, x20
000000000012abe0	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012abe4	lsl	w8, w0, #16
000000000012abe8	cmp	w8, #0x1
000000000012abec	b.lt	0x12ad18
000000000012abf0	mov	w25, #0x0
000000000012abf4	and	w8, w0, #0xffff
000000000012abf8	add	x22, x19, #0x30
000000000012abfc	add	x23, x19, #0x40
000000000012ac00	cmp	w8, #0x1
000000000012ac04	csinc	w26, w8, wzr, gt
000000000012ac08	mov	x28, #0x1fffffffffffffff
000000000012ac0c	mov	w0, #0x6
000000000012ac10	bl	0x889298 ; symbol stub for: __Znwm
000000000012ac14	mov	x24, x0
000000000012ac18	str	wzr, [x0]
000000000012ac1c	strh	wzr, [x0, #0x4]
000000000012ac20	mov	x0, x21
000000000012ac24	mov	x1, x20
000000000012ac28	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ac2c	lsl	w8, w0, #16
000000000012ac30	cmp	w8, #0x1
000000000012ac34	b.lt	0x12ac58
000000000012ac38	sxth	x8, w0
000000000012ac3c	ldp	x9, x10, [x19]
000000000012ac40	sub	x10, x10, x9
000000000012ac44	cmp	x8, x10, asr #3
000000000012ac48	b.hs	0x12ac58
000000000012ac4c	ldr	x8, [x9, x8, lsl #3]
000000000012ac50	ldr	w8, [x8]
000000000012ac54	str	w8, [x24]
000000000012ac58	mov	x0, x21
000000000012ac5c	mov	x1, x20
000000000012ac60	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ac64	strh	w0, [x24, #0x4]
000000000012ac68	ldp	x9, x8, [x19, #0x38]
000000000012ac6c	cmp	x9, x8
000000000012ac70	b.hs	0x12ac80
000000000012ac74	str	x24, [x9], #0x8
000000000012ac78	str	x9, [x19, #0x38]
000000000012ac7c	b	0x12ad0c
000000000012ac80	ldr	x10, [x22]
000000000012ac84	sub	x9, x9, x10
000000000012ac88	asr	x27, x9, #3
000000000012ac8c	add	x9, x27, #0x1
000000000012ac90	lsr	x11, x9, #61
000000000012ac94	cbnz	x11, 0x12ad34
000000000012ac98	sub	x8, x8, x10
000000000012ac9c	asr	x10, x8, #2
000000000012aca0	cmp	x10, x9
000000000012aca4	csel	x9, x10, x9, hi
000000000012aca8	mov	x10, #0x7ffffffffffffff8
000000000012acac	cmp	x8, x10
000000000012acb0	csel	x1, x9, x28, lo
000000000012acb4	cbz	x1, 0x12acc4
000000000012acb8	mov	x0, x23
000000000012acbc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9ChmCircleEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012acc0	b	0x12acc8
000000000012acc4	mov	x0, #0x0
000000000012acc8	add	x9, x0, x27, lsl #3
000000000012accc	mov	x10, x9
000000000012acd0	str	x24, [x10], #0x8
000000000012acd4	ldp	x11, x8, [x19, #0x30]
000000000012acd8	cmp	x8, x11
000000000012acdc	b.eq	0x12acf4
000000000012ace0	ldr	x12, [x8, #-0x8]!
000000000012ace4	str	x12, [x9, #-0x8]!
000000000012ace8	cmp	x8, x11
000000000012acec	b.ne	0x12ace0
000000000012acf0	ldr	x8, [x22]
000000000012acf4	add	x11, x0, x1, lsl #3
000000000012acf8	stp	x9, x10, [x19, #0x30]
000000000012acfc	str	x11, [x19, #0x40]
000000000012ad00	cbz	x8, 0x12ad0c
000000000012ad04	mov	x0, x8
000000000012ad08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012ad0c	add	w25, w25, #0x1
000000000012ad10	cmp	w25, w26
000000000012ad14	b.ne	0x12ac0c
000000000012ad18	ldp	x29, x30, [sp, #0x50]
000000000012ad1c	ldp	x20, x19, [sp, #0x40]
000000000012ad20	ldp	x22, x21, [sp, #0x30]
000000000012ad24	ldp	x24, x23, [sp, #0x20]
000000000012ad28	ldp	x26, x25, [sp, #0x10]
000000000012ad2c	ldp	x28, x27, [sp], #0x60
000000000012ad30	ret
000000000012ad34	mov	x0, x22
000000000012ad38	bl	__ZNKSt3__16vectorIP9ChmCircleNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000012ad3c	mov	x19, x0
000000000012ad40	mov	x0, x24
000000000012ad44	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012ad48	mov	x0, x19
000000000012ad4c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChmDoc::ReadLabelsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc19ReadLabelsFromScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
000000000012c588	sub	sp, sp, #0xb0
000000000012c58c	stp	x28, x27, [sp, #0x50]
000000000012c590	stp	x26, x25, [sp, #0x60]
000000000012c594	stp	x24, x23, [sp, #0x70]
000000000012c598	stp	x22, x21, [sp, #0x80]
000000000012c59c	stp	x20, x19, [sp, #0x90]
000000000012c5a0	stp	x29, x30, [sp, #0xa0]
000000000012c5a4	add	x29, sp, #0xa0
000000000012c5a8	mov	x19, x2
000000000012c5ac	mov	x20, x1
000000000012c5b0	mov	x21, x0
000000000012c5b4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c5b8	tbnz	w0, #0xf, 0x12c704
000000000012c5bc	add	x8, sp, #0x10
000000000012c5c0	orr	x24, x8, #0x6
000000000012c5c4	add	x25, x8, #0x2a
000000000012c5c8	mov	w26, #0x1
000000000012c5cc	str	wzr, [sp, #0x10]
000000000012c5d0	strb	w26, [sp, #0x14]
000000000012c5d4	movi.2d	v0, #0000000000000000
000000000012c5d8	stp	q0, q0, [x24]
000000000012c5dc	strh	wzr, [x24, #0x20]
000000000012c5e0	mov	w8, #0x3
000000000012c5e4	strh	w8, [sp, #0x38]
000000000012c5e8	str	wzr, [x25]
000000000012c5ec	strh	wzr, [x25, #0x4]
000000000012c5f0	mov	w8, #0x2
000000000012c5f4	strb	w8, [sp, #0x40]
000000000012c5f8	stur	xzr, [sp, #0x41]
000000000012c5fc	sxth	x8, w0
000000000012c600	ldp	x9, x10, [x19]
000000000012c604	sub	x10, x10, x9
000000000012c608	cmp	x8, x10, asr #3
000000000012c60c	b.hs	0x12c618
000000000012c610	ldr	x27, [x9, x8, lsl #3]
000000000012c614	b	0x12c61c
000000000012c618	add	x27, sp, #0x10
000000000012c61c	mov	x1, x20
000000000012c620	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c624	strb	w0, [x27, #0x4]
000000000012c628	mov	x1, x20
000000000012c62c	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c630	mov	x28, x0
000000000012c634	cbz	w0, 0x12c6c8
000000000012c638	cmp	w28, #0x1
000000000012c63c	b.lt	0x12c664
000000000012c640	add	x23, x27, #0x8
000000000012c644	mov	x22, x28
000000000012c648	mov	x1, x20
000000000012c64c	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c650	sxtb	w1, w0
000000000012c654	mov	x0, x23
000000000012c658	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000012c65c	subs	w22, w22, #0x1
000000000012c660	b.ne	0x12c648
000000000012c664	and	w8, w28, #0x80000001
000000000012c668	cmp	w8, #0x1
000000000012c66c	b.ne	0x12c680
000000000012c670	mov	x0, x20
000000000012c674	mov	w1, #0x1
000000000012c678	mov	w2, #-0x1
000000000012c67c	bl	0x888e54 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE6ignoreEli
000000000012c680	mov	w0, #0x78
000000000012c684	bl	0x889298 ; symbol stub for: __Znwm
000000000012c688	mov	x22, x0
000000000012c68c	strh	wzr, [x0]
000000000012c690	str	xzr, [x0, #0x10]
000000000012c694	stur	wzr, [x0, #0x17]
000000000012c698	stur	xzr, [x0, #0x1c]
000000000012c69c	movi.2d	v0, #0000000000000000
000000000012c6a0	stur	q0, [x0, #0x28]
000000000012c6a4	stur	q0, [x0, #0x38]
000000000012c6a8	stur	q0, [x0, #0x48]
000000000012c6ac	stur	q0, [x0, #0x62]
000000000012c6b0	str	q0, [x0, #0x58]!
000000000012c6b4	add	x1, x27, #0x8
000000000012c6b8	str	x27, [x22, #0x8]
000000000012c6bc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000012c6c0	str	x22, [x27, #0x20]
000000000012c6c4	b	0x12c6ec
000000000012c6c8	ldrb	w8, [x27, #0x4]
000000000012c6cc	cmp	w8, #0x10
000000000012c6d0	b.hi	0x12c6e8
000000000012c6d4	lsl	w8, w26, w8
000000000012c6d8	mov	w9, #0xc01
000000000012c6dc	movk	w9, #0x1, lsl #16
000000000012c6e0	tst	w8, w9
000000000012c6e4	b.ne	0x12c6ec
000000000012c6e8	strb	w26, [x27, #0x4]
000000000012c6ec	add	x0, sp, #0x10
000000000012c6f0	bl	__ZN7ChmAtomD2Ev
000000000012c6f4	mov	x0, x21
000000000012c6f8	mov	x1, x20
000000000012c6fc	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c700	tbz	w0, #0xf, 0x12c5cc
000000000012c704	ldp	x29, x30, [sp, #0xa0]
000000000012c708	ldp	x20, x19, [sp, #0x90]
000000000012c70c	ldp	x22, x21, [sp, #0x80]
000000000012c710	ldp	x24, x23, [sp, #0x70]
000000000012c714	ldp	x26, x25, [sp, #0x60]
000000000012c718	ldp	x28, x27, [sp, #0x50]
000000000012c71c	add	sp, sp, #0xb0
000000000012c720	ret
000000000012c724	mov	x19, x0
000000000012c728	str	xzr, [sp, #0x8]
000000000012c72c	add	x0, sp, #0x8
000000000012c730	mov	x1, x22
000000000012c734	bl	__ZNKSt3__114default_deleteI10ChmCaptionEclB8ue170006EPS1_
000000000012c738	b	0x12c74c
000000000012c73c	b	0x12c748
000000000012c740	b	0x12c748
000000000012c744	b	0x12c748
000000000012c748	mov	x19, x0
000000000012c74c	add	x0, sp, #0x10
000000000012c750	bl	__ZN7ChmAtomD2Ev
000000000012c754	mov	x0, x19
000000000012c758	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChmDoc::ReadCutOutsFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc20ReadCutOutsFromScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
000000000012b0d8	stp	x28, x27, [sp, #-0x60]!
000000000012b0dc	stp	x26, x25, [sp, #0x10]
000000000012b0e0	stp	x24, x23, [sp, #0x20]
000000000012b0e4	stp	x22, x21, [sp, #0x30]
000000000012b0e8	stp	x20, x19, [sp, #0x40]
000000000012b0ec	stp	x29, x30, [sp, #0x50]
000000000012b0f0	add	x29, sp, #0x50
000000000012b0f4	mov	x19, x2
000000000012b0f8	mov	x21, x1
000000000012b0fc	mov	x22, x0
000000000012b100	add	x20, x2, #0x48
000000000012b104	add	x23, x2, #0x58
000000000012b108	mov	w25, #0xffff
000000000012b10c	mov	x26, #0x7ffffffffffffff8
000000000012b110	mov	x27, #0x1fffffffffffffff
000000000012b114	mov	w0, #0x4
000000000012b118	bl	0x889298 ; symbol stub for: __Znwm
000000000012b11c	mov	x24, x0
000000000012b120	str	wzr, [x0]
000000000012b124	mov	x0, x22
000000000012b128	mov	x1, x21
000000000012b12c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b130	strh	w0, [x24]
000000000012b134	bics	wzr, w25, w0
000000000012b138	b.eq	0x12b1c4
000000000012b13c	mov	x0, x22
000000000012b140	mov	x1, x21
000000000012b144	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012b148	strh	w0, [x24, #0x2]
000000000012b14c	ldrsh	w8, [x24]
000000000012b150	tbnz	w8, #0x1f, 0x12b1cc
000000000012b154	mov	w28, #0x0
000000000012b158	and	x8, x8, #0xffff
000000000012b15c	ldp	x9, x10, [x19, #0x18]
000000000012b160	sub	x10, x10, x9
000000000012b164	asr	x10, x10, #3
000000000012b168	cmp	x10, x8
000000000012b16c	b.ls	0x12b1d0
000000000012b170	sxth	w11, w0
000000000012b174	tbnz	w11, #0x1f, 0x12b1d0
000000000012b178	and	w11, w0, #0xffff
000000000012b17c	cmp	x10, x11
000000000012b180	b.ls	0x12b1cc
000000000012b184	ldr	x8, [x9, x8, lsl #3]
000000000012b188	ldrsh	w10, [x8, #0xa]
000000000012b18c	ldr	x9, [x9, x11, lsl #3]
000000000012b190	ldrsh	w11, [x9, #0xa]
000000000012b194	cmp	w10, w11
000000000012b198	b.ge	0x12b1a4
000000000012b19c	strh	w11, [x8, #0xa]
000000000012b1a0	strh	w10, [x9, #0xa]
000000000012b1a4	ldp	x9, x8, [x19, #0x50]
000000000012b1a8	cmp	x9, x8
000000000012b1ac	b.hs	0x12b1e0
000000000012b1b0	mov	w28, #0x0
000000000012b1b4	str	x24, [x9], #0x8
000000000012b1b8	str	x9, [x19, #0x50]
000000000012b1bc	cbz	w28, 0x12b114
000000000012b1c0	b	0x12b270
000000000012b1c4	mov	w28, #0x3
000000000012b1c8	b	0x12b1d0
000000000012b1cc	mov	w28, #0x0
000000000012b1d0	mov	x0, x24
000000000012b1d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012b1d8	cbz	w28, 0x12b114
000000000012b1dc	b	0x12b270
000000000012b1e0	ldr	x10, [x20]
000000000012b1e4	sub	x9, x9, x10
000000000012b1e8	asr	x28, x9, #3
000000000012b1ec	add	x9, x28, #0x1
000000000012b1f0	lsr	x11, x9, #61
000000000012b1f4	cbnz	x11, 0x12b28c
000000000012b1f8	sub	x8, x8, x10
000000000012b1fc	asr	x10, x8, #2
000000000012b200	cmp	x10, x9
000000000012b204	csel	x9, x10, x9, hi
000000000012b208	cmp	x8, x26
000000000012b20c	csel	x1, x9, x27, lo
000000000012b210	cbz	x1, 0x12b220
000000000012b214	mov	x0, x23
000000000012b218	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9ChmCutOutEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012b21c	b	0x12b224
000000000012b220	mov	x0, #0x0
000000000012b224	add	x9, x0, x28, lsl #3
000000000012b228	mov	x10, x9
000000000012b22c	str	x24, [x10], #0x8
000000000012b230	ldp	x11, x8, [x19, #0x48]
000000000012b234	cmp	x8, x11
000000000012b238	b.eq	0x12b250
000000000012b23c	ldr	x12, [x8, #-0x8]!
000000000012b240	str	x12, [x9, #-0x8]!
000000000012b244	cmp	x8, x11
000000000012b248	b.ne	0x12b23c
000000000012b24c	ldr	x8, [x20]
000000000012b250	add	x11, x0, x1, lsl #3
000000000012b254	stp	x9, x10, [x19, #0x48]
000000000012b258	str	x11, [x19, #0x58]
000000000012b25c	cbz	x8, 0x12b268
000000000012b260	mov	x0, x8
000000000012b264	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012b268	mov	w28, #0x0
000000000012b26c	cbz	w28, 0x12b114
000000000012b270	ldp	x29, x30, [sp, #0x50]
000000000012b274	ldp	x20, x19, [sp, #0x40]
000000000012b278	ldp	x22, x21, [sp, #0x30]
000000000012b27c	ldp	x24, x23, [sp, #0x20]
000000000012b280	ldp	x26, x25, [sp, #0x10]
000000000012b284	ldp	x28, x27, [sp], #0x60
000000000012b288	ret
000000000012b28c	mov	x0, x20
000000000012b290	bl	__ZNKSt3__16vectorIP9ChmCutOutNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000012b294	mov	x19, x0
000000000012b298	mov	x0, x24
000000000012b29c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012b2a0	mov	x0, x19
000000000012b2a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChmDoc::ReadCutOutsFromFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc19ReadCutOutsFromFileERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：115 行

```asm
000000000012af0c	stp	x28, x27, [sp, #-0x60]!
000000000012af10	stp	x26, x25, [sp, #0x10]
000000000012af14	stp	x24, x23, [sp, #0x20]
000000000012af18	stp	x22, x21, [sp, #0x30]
000000000012af1c	stp	x20, x19, [sp, #0x40]
000000000012af20	stp	x29, x30, [sp, #0x50]
000000000012af24	add	x29, sp, #0x50
000000000012af28	mov	x19, x2
000000000012af2c	mov	x20, x1
000000000012af30	mov	x21, x0
000000000012af34	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012af38	lsl	w8, w0, #16
000000000012af3c	cmp	w8, #0x1
000000000012af40	b.lt	0x12b0a0
000000000012af44	mov	w25, #0x0
000000000012af48	and	w8, w0, #0xffff
000000000012af4c	add	x22, x19, #0x48
000000000012af50	add	x23, x19, #0x58
000000000012af54	cmp	w8, #0x1
000000000012af58	csinc	w26, w8, wzr, gt
000000000012af5c	mov	x28, #0x1fffffffffffffff
000000000012af60	mov	w0, #0x4
000000000012af64	bl	0x889298 ; symbol stub for: __Znwm
000000000012af68	mov	x24, x0
000000000012af6c	str	wzr, [x0]
000000000012af70	mov	x0, x21
000000000012af74	mov	x1, x20
000000000012af78	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012af7c	strh	w0, [x24]
000000000012af80	mov	x0, x21
000000000012af84	mov	x1, x20
000000000012af88	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012af8c	strh	w0, [x24, #0x2]
000000000012af90	ldrsh	w8, [x24]
000000000012af94	tbnz	w8, #0x1f, 0x12affc
000000000012af98	and	x8, x8, #0xffff
000000000012af9c	ldp	x9, x10, [x19, #0x18]
000000000012afa0	sub	x10, x10, x9
000000000012afa4	asr	x10, x10, #3
000000000012afa8	cmp	x10, x8
000000000012afac	b.ls	0x12affc
000000000012afb0	sxth	w11, w0
000000000012afb4	tbnz	w11, #0x1f, 0x12affc
000000000012afb8	and	w11, w0, #0xffff
000000000012afbc	cmp	x10, x11
000000000012afc0	b.ls	0x12affc
000000000012afc4	ldr	x8, [x9, x8, lsl #3]
000000000012afc8	ldrsh	w10, [x8, #0xa]
000000000012afcc	ldr	x9, [x9, x11, lsl #3]
000000000012afd0	ldrsh	w11, [x9, #0xa]
000000000012afd4	cmp	w10, w11
000000000012afd8	b.ge	0x12afe4
000000000012afdc	strh	w11, [x8, #0xa]
000000000012afe0	strh	w10, [x9, #0xa]
000000000012afe4	ldp	x9, x8, [x19, #0x50]
000000000012afe8	cmp	x9, x8
000000000012afec	b.hs	0x12b014
000000000012aff0	str	x24, [x9], #0x8
000000000012aff4	str	x9, [x19, #0x50]
000000000012aff8	b	0x12b004
000000000012affc	mov	x0, x24
000000000012b000	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012b004	add	w25, w25, #0x1
000000000012b008	cmp	w25, w26
000000000012b00c	b.ne	0x12af60
000000000012b010	b	0x12b0a0
000000000012b014	ldr	x10, [x22]
000000000012b018	sub	x9, x9, x10
000000000012b01c	asr	x27, x9, #3
000000000012b020	add	x9, x27, #0x1
000000000012b024	lsr	x11, x9, #61
000000000012b028	cbnz	x11, 0x12b0bc
000000000012b02c	sub	x8, x8, x10
000000000012b030	asr	x10, x8, #2
000000000012b034	cmp	x10, x9
000000000012b038	csel	x9, x10, x9, hi
000000000012b03c	mov	x10, #0x7ffffffffffffff8
000000000012b040	cmp	x8, x10
000000000012b044	csel	x1, x9, x28, lo
000000000012b048	cbz	x1, 0x12b058
000000000012b04c	mov	x0, x23
000000000012b050	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9ChmCutOutEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012b054	b	0x12b05c
000000000012b058	mov	x0, #0x0
000000000012b05c	add	x9, x0, x27, lsl #3
000000000012b060	mov	x10, x9
000000000012b064	str	x24, [x10], #0x8
000000000012b068	ldp	x11, x8, [x19, #0x48]
000000000012b06c	cmp	x8, x11
000000000012b070	b.eq	0x12b088
000000000012b074	ldr	x12, [x8, #-0x8]!
000000000012b078	str	x12, [x9, #-0x8]!
000000000012b07c	cmp	x8, x11
000000000012b080	b.ne	0x12b074
000000000012b084	ldr	x8, [x22]
000000000012b088	add	x11, x0, x1, lsl #3
000000000012b08c	stp	x9, x10, [x19, #0x48]
000000000012b090	str	x11, [x19, #0x58]
000000000012b094	cbz	x8, 0x12b004
000000000012b098	mov	x0, x8
000000000012b09c	b	0x12b000
000000000012b0a0	ldp	x29, x30, [sp, #0x50]
000000000012b0a4	ldp	x20, x19, [sp, #0x40]
000000000012b0a8	ldp	x22, x21, [sp, #0x30]
000000000012b0ac	ldp	x24, x23, [sp, #0x20]
000000000012b0b0	ldp	x26, x25, [sp, #0x10]
000000000012b0b4	ldp	x28, x27, [sp], #0x60
000000000012b0b8	ret
000000000012b0bc	mov	x0, x22
000000000012b0c0	bl	__ZNKSt3__16vectorIP9ChmCutOutNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000012b0c4	mov	x19, x0
000000000012b0c8	mov	x0, x24
000000000012b0cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012b0d0	mov	x0, x19
000000000012b0d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChmDoc::ReadCirclesFromScrap(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc20ReadCirclesFromScrapERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：111 行

```asm
000000000012ad50	stp	x28, x27, [sp, #-0x60]!
000000000012ad54	stp	x26, x25, [sp, #0x10]
000000000012ad58	stp	x24, x23, [sp, #0x20]
000000000012ad5c	stp	x22, x21, [sp, #0x30]
000000000012ad60	stp	x20, x19, [sp, #0x40]
000000000012ad64	stp	x29, x30, [sp, #0x50]
000000000012ad68	add	x29, sp, #0x50
000000000012ad6c	mov	x19, x2
000000000012ad70	mov	x20, x1
000000000012ad74	mov	x21, x0
000000000012ad78	ldrsb	w8, [x0, #0x17]
000000000012ad7c	tbnz	w8, #0x1f, 0x12ad90
000000000012ad80	mov	x9, x21
000000000012ad84	and	x8, x8, #0xff
000000000012ad88	cbnz	w8, 0x12ad9c
000000000012ad8c	b	0x12adac
000000000012ad90	ldr	x8, [x21, #0x8]
000000000012ad94	cbz	x8, 0x12adac
000000000012ad98	ldr	x9, [x21]
000000000012ad9c	add	x8, x8, x9
000000000012ada0	ldurb	w8, [x8, #-0x1]
000000000012ada4	cmp	w8, #0x33
000000000012ada8	b.hi	0x12aed4
000000000012adac	add	x22, x19, #0x30
000000000012adb0	add	x23, x19, #0x40
000000000012adb4	mov	x25, #0x7ffffffffffffff8
000000000012adb8	mov	x26, #0x1fffffffffffffff
000000000012adbc	mov	w0, #0x6
000000000012adc0	bl	0x889298 ; symbol stub for: __Znwm
000000000012adc4	mov	x24, x0
000000000012adc8	str	wzr, [x0]
000000000012adcc	strh	wzr, [x0, #0x4]
000000000012add0	mov	x0, x21
000000000012add4	mov	x1, x20
000000000012add8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012addc	tbnz	w0, #0xf, 0x12aeb4
000000000012ade0	sxth	x8, w0
000000000012ade4	ldp	x9, x10, [x19]
000000000012ade8	sub	x10, x10, x9
000000000012adec	cmp	x8, x10, asr #3
000000000012adf0	b.hs	0x12ae00
000000000012adf4	ldr	x8, [x9, x8, lsl #3]
000000000012adf8	ldr	w8, [x8]
000000000012adfc	str	w8, [x24]
000000000012ae00	mov	x0, x21
000000000012ae04	mov	x1, x20
000000000012ae08	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ae0c	strh	w0, [x24, #0x4]
000000000012ae10	ldp	x9, x8, [x19, #0x38]
000000000012ae14	cmp	x9, x8
000000000012ae18	b.hs	0x12ae28
000000000012ae1c	str	x24, [x9], #0x8
000000000012ae20	str	x9, [x19, #0x38]
000000000012ae24	b	0x12adbc
000000000012ae28	ldr	x10, [x22]
000000000012ae2c	sub	x9, x9, x10
000000000012ae30	asr	x27, x9, #3
000000000012ae34	add	x9, x27, #0x1
000000000012ae38	lsr	x11, x9, #61
000000000012ae3c	cbnz	x11, 0x12aef0
000000000012ae40	sub	x8, x8, x10
000000000012ae44	asr	x10, x8, #2
000000000012ae48	cmp	x10, x9
000000000012ae4c	csel	x9, x10, x9, hi
000000000012ae50	cmp	x8, x25
000000000012ae54	csel	x1, x9, x26, lo
000000000012ae58	cbz	x1, 0x12ae68
000000000012ae5c	mov	x0, x23
000000000012ae60	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9ChmCircleEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012ae64	b	0x12ae6c
000000000012ae68	mov	x0, #0x0
000000000012ae6c	add	x9, x0, x27, lsl #3
000000000012ae70	mov	x10, x9
000000000012ae74	str	x24, [x10], #0x8
000000000012ae78	ldp	x11, x8, [x19, #0x30]
000000000012ae7c	cmp	x8, x11
000000000012ae80	b.eq	0x12ae98
000000000012ae84	ldr	x12, [x8, #-0x8]!
000000000012ae88	str	x12, [x9, #-0x8]!
000000000012ae8c	cmp	x8, x11
000000000012ae90	b.ne	0x12ae84
000000000012ae94	ldr	x8, [x22]
000000000012ae98	add	x11, x0, x1, lsl #3
000000000012ae9c	stp	x9, x10, [x19, #0x30]
000000000012aea0	str	x11, [x19, #0x40]
000000000012aea4	cbz	x8, 0x12adbc
000000000012aea8	mov	x0, x8
000000000012aeac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012aeb0	b	0x12adbc
000000000012aeb4	mov	x0, x24
000000000012aeb8	ldp	x29, x30, [sp, #0x50]
000000000012aebc	ldp	x20, x19, [sp, #0x40]
000000000012aec0	ldp	x22, x21, [sp, #0x30]
000000000012aec4	ldp	x24, x23, [sp, #0x20]
000000000012aec8	ldp	x26, x25, [sp, #0x10]
000000000012aecc	ldp	x28, x27, [sp], #0x60
000000000012aed0	b	0x889280 ; symbol stub for: __ZdlPv
000000000012aed4	ldp	x29, x30, [sp, #0x50]
000000000012aed8	ldp	x20, x19, [sp, #0x40]
000000000012aedc	ldp	x22, x21, [sp, #0x30]
000000000012aee0	ldp	x24, x23, [sp, #0x20]
000000000012aee4	ldp	x26, x25, [sp, #0x10]
000000000012aee8	ldp	x28, x27, [sp], #0x60
000000000012aeec	ret
000000000012aef0	mov	x0, x22
000000000012aef4	bl	__ZNKSt3__16vectorIP9ChmCircleNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000012aef8	mov	x19, x0
000000000012aefc	mov	x0, x24
000000000012af00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012af04	mov	x0, x19
000000000012af08	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChmDoc::ReadFonts(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN6ChmDoc9ReadFontsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
000000000012f9fc	sub	sp, sp, #0x90
000000000012fa00	stp	x28, x27, [sp, #0x30]
000000000012fa04	stp	x26, x25, [sp, #0x40]
000000000012fa08	stp	x24, x23, [sp, #0x50]
000000000012fa0c	stp	x22, x21, [sp, #0x60]
000000000012fa10	stp	x20, x19, [sp, #0x70]
000000000012fa14	stp	x29, x30, [sp, #0x80]
000000000012fa18	add	x29, sp, #0x80
000000000012fa1c	mov	x19, x1
000000000012fa20	mov	x20, x0
000000000012fa24	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012fa28	lsl	w8, w0, #16
000000000012fa2c	cmp	w8, #0x1
000000000012fa30	b.lt	0x12fb20
000000000012fa34	mov	w25, #0x0
000000000012fa38	and	w8, w0, #0xffff
000000000012fa3c	add	x21, x20, #0x50
000000000012fa40	cmp	w8, #0x1
000000000012fa44	csinc	w26, w8, wzr, gt
000000000012fa48	add	x27, sp, #0x4
000000000012fa4c	adrp	x22, 2165 ; 0x9a4000
000000000012fa50	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000012fa54	mov	x0, x20
000000000012fa58	mov	x1, x19
000000000012fa5c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012fa60	mov	x23, x0
000000000012fa64	mov	x1, x19
000000000012fa68	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012fa6c	mov	x24, x0
000000000012fa70	stp	xzr, xzr, [sp, #0x8]
000000000012fa74	str	xzr, [sp, #0x18]
000000000012fa78	mov	x28, x0
000000000012fa7c	cmp	w0, #0x1
000000000012fa80	b.lt	0x12faa0
000000000012fa84	mov	x1, x19
000000000012fa88	bl	__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012fa8c	sxtb	w1, w0
000000000012fa90	add	x0, sp, #0x8
000000000012fa94	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000012fa98	subs	w28, w28, #0x1
000000000012fa9c	b.ne	0x12fa84
000000000012faa0	ldrsb	w8, [x20, #0x17]
000000000012faa4	tbnz	w8, #0x1f, 0x12fab0
000000000012faa8	and	x8, x8, #0xff
000000000012faac	b	0x12fab4
000000000012fab0	ldr	x8, [x20, #0x8]
000000000012fab4	and	w9, w24, #0x1
000000000012fab8	cmp	x8, #0x4
000000000012fabc	ccmp	w9, #0x0, #0x0, eq
000000000012fac0	b.ne	0x12fad4
000000000012fac4	mov	x0, x19
000000000012fac8	mov	w1, #0x1
000000000012facc	mov	w2, #-0x1
000000000012fad0	bl	0x888e54 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE6ignoreEli
000000000012fad4	sxth	w8, w23
000000000012fad8	str	w8, [sp, #0x4]
000000000012fadc	str	x27, [sp, #0x28]
000000000012fae0	add	x1, sp, #0x4
000000000012fae4	add	x3, sp, #0x28
000000000012fae8	add	x4, sp, #0x20
000000000012faec	mov	x0, x21
000000000012faf0	mov	x2, x22
000000000012faf4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000012faf8	add	x0, x0, #0x28
000000000012fafc	add	x1, sp, #0x8
000000000012fb00	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000012fb04	ldrsb	w8, [sp, #0x1f]
000000000012fb08	tbz	w8, #0x1f, 0x12fb14
000000000012fb0c	ldr	x0, [sp, #0x8]
000000000012fb10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012fb14	add	w25, w25, #0x1
000000000012fb18	cmp	w25, w26
000000000012fb1c	b.ne	0x12fa54
000000000012fb20	ldp	x29, x30, [sp, #0x80]
000000000012fb24	ldp	x20, x19, [sp, #0x70]
000000000012fb28	ldp	x22, x21, [sp, #0x60]
000000000012fb2c	ldp	x24, x23, [sp, #0x50]
000000000012fb30	ldp	x26, x25, [sp, #0x40]
000000000012fb34	ldp	x28, x27, [sp, #0x30]
000000000012fb38	add	sp, sp, #0x90
000000000012fb3c	ret
000000000012fb40	b	0x12fb48
000000000012fb44	b	0x12fb48
000000000012fb48	mov	x19, x0
000000000012fb4c	ldrsb	w8, [sp, #0x1f]
000000000012fb50	tbz	w8, #0x1f, 0x12fb5c
000000000012fb54	ldr	x0, [sp, #0x8]
000000000012fb58	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012fb5c	mov	x0, x19
000000000012fb60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChmDoc::WriteAtomColors(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const`

- **符号原名**：`__ZNK6ChmDoc15WriteAtomColorsERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPK7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000004c0010	sub	sp, sp, #0x50
00000000004c0014	stp	x24, x23, [sp, #0x10]
00000000004c0018	stp	x22, x21, [sp, #0x20]
00000000004c001c	stp	x20, x19, [sp, #0x30]
00000000004c0020	stp	x29, x30, [sp, #0x40]
00000000004c0024	add	x29, sp, #0x40
00000000004c0028	ldp	x21, x8, [x2]
00000000004c002c	cmp	x21, x8
00000000004c0030	b.eq	0x4c0138
00000000004c0034	mov	x20, x2
00000000004c0038	mov	x19, x1
00000000004c003c	mov	w23, #0xffff
00000000004c0040	mov	x22, x21
00000000004c0044	ldr	x9, [x22]
00000000004c0048	ldrh	w9, [x9, #0x28]
00000000004c004c	cmp	w9, w23
00000000004c0050	b.eq	0x4c00d0
00000000004c0054	tbnz	w23, #0xf, 0x4c00cc
00000000004c0058	lsr	w8, w23, #8
00000000004c005c	strb	w8, [sp, #0xc]
00000000004c0060	add	x1, sp, #0xc
00000000004c0064	mov	x0, x19
00000000004c0068	mov	w2, #0x1
00000000004c006c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0070	strb	w23, [sp, #0xd]
00000000004c0074	add	x1, sp, #0xd
00000000004c0078	mov	x0, x19
00000000004c007c	mov	w2, #0x1
00000000004c0080	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0084	ldr	x8, [x20]
00000000004c0088	sub	x8, x21, x8
00000000004c008c	lsr	x23, x8, #3
00000000004c0090	lsr	x8, x8, #11
00000000004c0094	strb	w8, [sp, #0xe]
00000000004c0098	add	x1, sp, #0xe
00000000004c009c	mov	x0, x19
00000000004c00a0	mov	w2, #0x1
00000000004c00a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c00a8	strb	w23, [sp, #0xf]
00000000004c00ac	add	x1, sp, #0xf
00000000004c00b0	mov	x0, x19
00000000004c00b4	mov	w2, #0x1
00000000004c00b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c00bc	ldr	x8, [x22]
00000000004c00c0	ldrh	w23, [x8, #0x28]
00000000004c00c4	ldr	x8, [x20, #0x8]
00000000004c00c8	b	0x4c00d0
00000000004c00cc	mov	x23, x9
00000000004c00d0	add	x22, x22, #0x8
00000000004c00d4	add	x21, x21, #0x8
00000000004c00d8	cmp	x22, x8
00000000004c00dc	b.ne	0x4c0044
00000000004c00e0	lsr	w8, w23, #8
00000000004c00e4	strb	w8, [sp, #0x8]
00000000004c00e8	add	x1, sp, #0x8
00000000004c00ec	mov	x0, x19
00000000004c00f0	mov	w2, #0x1
00000000004c00f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c00f8	strb	w23, [sp, #0x9]
00000000004c00fc	add	x1, sp, #0x9
00000000004c0100	mov	x0, x19
00000000004c0104	mov	w2, #0x1
00000000004c0108	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c010c	mov	w20, #0xff
00000000004c0110	strb	w20, [sp, #0xa]
00000000004c0114	add	x1, sp, #0xa
00000000004c0118	mov	x0, x19
00000000004c011c	mov	w2, #0x1
00000000004c0120	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0124	strb	w20, [sp, #0xb]
00000000004c0128	add	x1, sp, #0xb
00000000004c012c	mov	x0, x19
00000000004c0130	mov	w2, #0x1
00000000004c0134	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0138	ldp	x29, x30, [sp, #0x40]
00000000004c013c	ldp	x20, x19, [sp, #0x30]
00000000004c0140	ldp	x22, x21, [sp, #0x20]
00000000004c0144	ldp	x24, x23, [sp, #0x10]
00000000004c0148	add	sp, sp, #0x50
00000000004c014c	ret
```

### `ChmDoc::WriteBondColors(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const`

- **符号原名**：`__ZNK6ChmDoc15WriteBondColorsERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPK7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000004c0150	sub	sp, sp, #0x50
00000000004c0154	stp	x24, x23, [sp, #0x10]
00000000004c0158	stp	x22, x21, [sp, #0x20]
00000000004c015c	stp	x20, x19, [sp, #0x30]
00000000004c0160	stp	x29, x30, [sp, #0x40]
00000000004c0164	add	x29, sp, #0x40
00000000004c0168	ldp	x21, x8, [x2, #0x18]
00000000004c016c	cmp	x21, x8
00000000004c0170	b.eq	0x4c0278
00000000004c0174	mov	x20, x2
00000000004c0178	mov	x19, x1
00000000004c017c	mov	w23, #0xffff
00000000004c0180	mov	x22, x21
00000000004c0184	ldr	x9, [x22]
00000000004c0188	ldrh	w9, [x9, #0x8]
00000000004c018c	cmp	w9, w23
00000000004c0190	b.eq	0x4c0210
00000000004c0194	tbnz	w23, #0xf, 0x4c020c
00000000004c0198	lsr	w8, w23, #8
00000000004c019c	strb	w8, [sp, #0xc]
00000000004c01a0	add	x1, sp, #0xc
00000000004c01a4	mov	x0, x19
00000000004c01a8	mov	w2, #0x1
00000000004c01ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c01b0	strb	w23, [sp, #0xd]
00000000004c01b4	add	x1, sp, #0xd
00000000004c01b8	mov	x0, x19
00000000004c01bc	mov	w2, #0x1
00000000004c01c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c01c4	ldr	x8, [x20, #0x18]
00000000004c01c8	sub	x8, x21, x8
00000000004c01cc	lsr	x23, x8, #3
00000000004c01d0	lsr	x8, x8, #11
00000000004c01d4	strb	w8, [sp, #0xe]
00000000004c01d8	add	x1, sp, #0xe
00000000004c01dc	mov	x0, x19
00000000004c01e0	mov	w2, #0x1
00000000004c01e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c01e8	strb	w23, [sp, #0xf]
00000000004c01ec	add	x1, sp, #0xf
00000000004c01f0	mov	x0, x19
00000000004c01f4	mov	w2, #0x1
00000000004c01f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c01fc	ldr	x8, [x22]
00000000004c0200	ldrh	w23, [x8, #0x8]
00000000004c0204	ldr	x8, [x20, #0x20]
00000000004c0208	b	0x4c0210
00000000004c020c	mov	x23, x9
00000000004c0210	add	x22, x22, #0x8
00000000004c0214	add	x21, x21, #0x8
00000000004c0218	cmp	x22, x8
00000000004c021c	b.ne	0x4c0184
00000000004c0220	lsr	w8, w23, #8
00000000004c0224	strb	w8, [sp, #0x8]
00000000004c0228	add	x1, sp, #0x8
00000000004c022c	mov	x0, x19
00000000004c0230	mov	w2, #0x1
00000000004c0234	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0238	strb	w23, [sp, #0x9]
00000000004c023c	add	x1, sp, #0x9
00000000004c0240	mov	x0, x19
00000000004c0244	mov	w2, #0x1
00000000004c0248	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c024c	mov	w20, #0xff
00000000004c0250	strb	w20, [sp, #0xa]
00000000004c0254	add	x1, sp, #0xa
00000000004c0258	mov	x0, x19
00000000004c025c	mov	w2, #0x1
00000000004c0260	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0264	strb	w20, [sp, #0xb]
00000000004c0268	add	x1, sp, #0xb
00000000004c026c	mov	x0, x19
00000000004c0270	mov	w2, #0x1
00000000004c0274	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0278	ldp	x29, x30, [sp, #0x40]
00000000004c027c	ldp	x20, x19, [sp, #0x30]
00000000004c0280	ldp	x22, x21, [sp, #0x20]
00000000004c0284	ldp	x24, x23, [sp, #0x10]
00000000004c0288	add	sp, sp, #0x50
00000000004c028c	ret
```

### `ChmDoc::WriteArrowColors(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const`

- **符号原名**：`__ZNK6ChmDoc16WriteArrowColorsERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPK7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000004c0290	sub	sp, sp, #0x50
00000000004c0294	stp	x24, x23, [sp, #0x10]
00000000004c0298	stp	x22, x21, [sp, #0x20]
00000000004c029c	stp	x20, x19, [sp, #0x30]
00000000004c02a0	stp	x29, x30, [sp, #0x40]
00000000004c02a4	add	x29, sp, #0x40
00000000004c02a8	ldp	x21, x8, [x2, #0x60]
00000000004c02ac	cmp	x21, x8
00000000004c02b0	b.eq	0x4c03b8
00000000004c02b4	mov	x20, x2
00000000004c02b8	mov	x19, x1
00000000004c02bc	mov	w23, #0xffff
00000000004c02c0	mov	x22, x21
00000000004c02c4	ldr	x9, [x22]
00000000004c02c8	ldrh	w9, [x9, #0xe]
00000000004c02cc	cmp	w9, w23
00000000004c02d0	b.eq	0x4c0350
00000000004c02d4	tbnz	w23, #0xf, 0x4c034c
00000000004c02d8	lsr	w8, w23, #8
00000000004c02dc	strb	w8, [sp, #0xc]
00000000004c02e0	add	x1, sp, #0xc
00000000004c02e4	mov	x0, x19
00000000004c02e8	mov	w2, #0x1
00000000004c02ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c02f0	strb	w23, [sp, #0xd]
00000000004c02f4	add	x1, sp, #0xd
00000000004c02f8	mov	x0, x19
00000000004c02fc	mov	w2, #0x1
00000000004c0300	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0304	ldr	x8, [x20, #0x60]
00000000004c0308	sub	x8, x21, x8
00000000004c030c	lsr	x23, x8, #3
00000000004c0310	lsr	x8, x8, #11
00000000004c0314	strb	w8, [sp, #0xe]
00000000004c0318	add	x1, sp, #0xe
00000000004c031c	mov	x0, x19
00000000004c0320	mov	w2, #0x1
00000000004c0324	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0328	strb	w23, [sp, #0xf]
00000000004c032c	add	x1, sp, #0xf
00000000004c0330	mov	x0, x19
00000000004c0334	mov	w2, #0x1
00000000004c0338	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c033c	ldr	x8, [x22]
00000000004c0340	ldrh	w23, [x8, #0xe]
00000000004c0344	ldr	x8, [x20, #0x68]
00000000004c0348	b	0x4c0350
00000000004c034c	mov	x23, x9
00000000004c0350	add	x22, x22, #0x8
00000000004c0354	add	x21, x21, #0x8
00000000004c0358	cmp	x22, x8
00000000004c035c	b.ne	0x4c02c4
00000000004c0360	lsr	w8, w23, #8
00000000004c0364	strb	w8, [sp, #0x8]
00000000004c0368	add	x1, sp, #0x8
00000000004c036c	mov	x0, x19
00000000004c0370	mov	w2, #0x1
00000000004c0374	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0378	strb	w23, [sp, #0x9]
00000000004c037c	add	x1, sp, #0x9
00000000004c0380	mov	x0, x19
00000000004c0384	mov	w2, #0x1
00000000004c0388	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c038c	mov	w20, #0xff
00000000004c0390	strb	w20, [sp, #0xa]
00000000004c0394	add	x1, sp, #0xa
00000000004c0398	mov	x0, x19
00000000004c039c	mov	w2, #0x1
00000000004c03a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c03a4	strb	w20, [sp, #0xb]
00000000004c03a8	add	x1, sp, #0xb
00000000004c03ac	mov	x0, x19
00000000004c03b0	mov	w2, #0x1
00000000004c03b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c03b8	ldp	x29, x30, [sp, #0x40]
00000000004c03bc	ldp	x20, x19, [sp, #0x30]
00000000004c03c0	ldp	x22, x21, [sp, #0x20]
00000000004c03c4	ldp	x24, x23, [sp, #0x10]
00000000004c03c8	add	sp, sp, #0x50
00000000004c03cc	ret
```

### `ChmDoc::WriteSplineColors(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ChmPage const*) const`

- **符号原名**：`__ZNK6ChmDoc17WriteSplineColorsERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPK7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000004c03d0	sub	sp, sp, #0x50
00000000004c03d4	stp	x24, x23, [sp, #0x10]
00000000004c03d8	stp	x22, x21, [sp, #0x20]
00000000004c03dc	stp	x20, x19, [sp, #0x30]
00000000004c03e0	stp	x29, x30, [sp, #0x40]
00000000004c03e4	add	x29, sp, #0x40
00000000004c03e8	ldp	x21, x8, [x2, #0x78]
00000000004c03ec	cmp	x21, x8
00000000004c03f0	b.eq	0x4c04f8
00000000004c03f4	mov	x20, x2
00000000004c03f8	mov	x19, x1
00000000004c03fc	mov	w23, #0xffff
00000000004c0400	mov	x22, x21
00000000004c0404	ldr	x9, [x22]
00000000004c0408	ldrh	w9, [x9, #0x20]
00000000004c040c	cmp	w9, w23
00000000004c0410	b.eq	0x4c0490
00000000004c0414	tbnz	w23, #0xf, 0x4c048c
00000000004c0418	lsr	w8, w23, #8
00000000004c041c	strb	w8, [sp, #0xc]
00000000004c0420	add	x1, sp, #0xc
00000000004c0424	mov	x0, x19
00000000004c0428	mov	w2, #0x1
00000000004c042c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0430	strb	w23, [sp, #0xd]
00000000004c0434	add	x1, sp, #0xd
00000000004c0438	mov	x0, x19
00000000004c043c	mov	w2, #0x1
00000000004c0440	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0444	ldr	x8, [x20, #0x78]
00000000004c0448	sub	x8, x21, x8
00000000004c044c	lsr	x23, x8, #3
00000000004c0450	lsr	x8, x8, #11
00000000004c0454	strb	w8, [sp, #0xe]
00000000004c0458	add	x1, sp, #0xe
00000000004c045c	mov	x0, x19
00000000004c0460	mov	w2, #0x1
00000000004c0464	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c0468	strb	w23, [sp, #0xf]
00000000004c046c	add	x1, sp, #0xf
00000000004c0470	mov	x0, x19
00000000004c0474	mov	w2, #0x1
00000000004c0478	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c047c	ldr	x8, [x22]
00000000004c0480	ldrh	w23, [x8, #0x20]
00000000004c0484	ldr	x8, [x20, #0x80]
00000000004c0488	b	0x4c0490
00000000004c048c	mov	x23, x9
00000000004c0490	add	x22, x22, #0x8
00000000004c0494	add	x21, x21, #0x8
00000000004c0498	cmp	x22, x8
00000000004c049c	b.ne	0x4c0404
00000000004c04a0	lsr	w8, w23, #8
00000000004c04a4	strb	w8, [sp, #0x8]
00000000004c04a8	add	x1, sp, #0x8
00000000004c04ac	mov	x0, x19
00000000004c04b0	mov	w2, #0x1
00000000004c04b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c04b8	strb	w23, [sp, #0x9]
00000000004c04bc	add	x1, sp, #0x9
00000000004c04c0	mov	x0, x19
00000000004c04c4	mov	w2, #0x1
00000000004c04c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c04cc	mov	w20, #0xff
00000000004c04d0	strb	w20, [sp, #0xa]
00000000004c04d4	add	x1, sp, #0xa
00000000004c04d8	mov	x0, x19
00000000004c04dc	mov	w2, #0x1
00000000004c04e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c04e4	strb	w20, [sp, #0xb]
00000000004c04e8	add	x1, sp, #0xb
00000000004c04ec	mov	x0, x19
00000000004c04f0	mov	w2, #0x1
00000000004c04f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c04f8	ldp	x29, x30, [sp, #0x40]
00000000004c04fc	ldp	x20, x19, [sp, #0x30]
00000000004c0500	ldp	x22, x21, [sp, #0x20]
00000000004c0504	ldp	x24, x23, [sp, #0x10]
00000000004c0508	add	sp, sp, #0x50
00000000004c050c	ret
```

### `ChmDoc::ValidSignature() const`

- **符号原名**：`__ZNK6ChmDoc14ValidSignatureEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
000000000013120c	sub	sp, sp, #0x40
0000000000131210	stp	x20, x19, [sp, #0x20]
0000000000131214	stp	x29, x30, [sp, #0x30]
0000000000131218	add	x29, sp, #0x30
000000000013121c	mov	x19, x0
0000000000131220	ldrsb	w8, [x0, #0x17]
0000000000131224	tbnz	w8, #0x1f, 0x131238
0000000000131228	and	x8, x8, #0xff
000000000013122c	cmp	w8, #0x2
0000000000131230	b.eq	0x131248
0000000000131234	b	0x13127c
0000000000131238	ldr	x8, [x19, #0x8]
000000000013123c	cmp	x8, #0x2
0000000000131240	b.ne	0x13127c
0000000000131244	ldr	x19, [x19]
0000000000131248	ldrb	w8, [x19]
000000000013124c	cmp	w8, #0x56
0000000000131250	b.ne	0x131300
0000000000131254	ldrb	w8, [x19, #0x1]
0000000000131258	sub	w9, w8, #0x62
000000000013125c	cmn	w9, #0x31
0000000000131260	b.lo	0x131300
0000000000131264	cmp	w8, #0x52
0000000000131268	b.eq	0x131300
000000000013126c	ldrb	w8, [x19, #0x1]
0000000000131270	cmp	w8, #0x53
0000000000131274	b.eq	0x131300
0000000000131278	b	0x13133c
000000000013127c	cmp	x8, #0x4
0000000000131280	b.ne	0x131300
0000000000131284	mov	x0, sp
0000000000131288	add	x4, sp, #0x18
000000000013128c	mov	x1, x19
0000000000131290	mov	x2, #0x0
0000000000131294	mov	w3, #0x3
0000000000131298	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000013129c	ldrsb	w8, [sp, #0x17]
00000000001312a0	tbnz	w8, #0x1f, 0x1312d0
00000000001312a4	cmp	w8, #0x3
00000000001312a8	b.ne	0x131300
00000000001312ac	ldrh	w9, [sp]
00000000001312b0	mov	w10, #0x5453
00000000001312b4	eor	w9, w9, w10
00000000001312b8	ldrb	w10, [sp, #0x2]
00000000001312bc	mov	w11, #0x52
00000000001312c0	eor	w10, w10, w11
00000000001312c4	orr	w9, w9, w10
00000000001312c8	cbnz	w9, 0x131300
00000000001312cc	b	0x131314
00000000001312d0	ldp	x0, x9, [sp]
00000000001312d4	cmp	x9, #0x3
00000000001312d8	b.ne	0x1312fc
00000000001312dc	ldrh	w9, [x0]
00000000001312e0	mov	w10, #0x5453
00000000001312e4	eor	w9, w9, w10
00000000001312e8	ldrb	w10, [x0, #0x2]
00000000001312ec	mov	w11, #0x52
00000000001312f0	eor	w10, w10, w11
00000000001312f4	orr	w9, w9, w10
00000000001312f8	cbz	w9, 0x131314
00000000001312fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000131300	mov	w0, #0x0
0000000000131304	ldp	x29, x30, [sp, #0x30]
0000000000131308	ldp	x20, x19, [sp, #0x20]
000000000013130c	add	sp, sp, #0x40
0000000000131310	ret
0000000000131314	ldrsb	w9, [x19, #0x17]
0000000000131318	tbnz	w9, #0x1f, 0x131324
000000000013131c	ldrsb	w9, [x19, #0x3]
0000000000131320	b	0x13132c
0000000000131324	ldr	x9, [x19]
0000000000131328	ldrsb	w9, [x9, #0x3]
000000000013132c	cmp	w9, #0x31
0000000000131330	tbz	w8, #0x1f, 0x13133c
0000000000131334	ldr	x0, [sp]
0000000000131338	bl	0x889280 ; symbol stub for: __ZdlPv
000000000013133c	mov	w0, #0x1
0000000000131340	b	0x131304
```

### `ChmDoc::ReadAtomColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc14ReadAtomColorsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
0000000000129fa4	stp	x26, x25, [sp, #-0x50]!
0000000000129fa8	stp	x24, x23, [sp, #0x10]
0000000000129fac	stp	x22, x21, [sp, #0x20]
0000000000129fb0	stp	x20, x19, [sp, #0x30]
0000000000129fb4	stp	x29, x30, [sp, #0x40]
0000000000129fb8	add	x29, sp, #0x40
0000000000129fbc	ldp	x8, x9, [x2]
0000000000129fc0	cmp	x8, x9
0000000000129fc4	b.eq	0x12a064
0000000000129fc8	mov	x19, x2
0000000000129fcc	mov	x20, x1
0000000000129fd0	mov	x21, x0
0000000000129fd4	mov	w24, #0x0
0000000000129fd8	mov	w22, #0x3
0000000000129fdc	mov	w23, #0xffff
0000000000129fe0	mov	x0, x21
0000000000129fe4	mov	x1, x20
0000000000129fe8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000129fec	lsl	w8, w0, #16
0000000000129ff0	cmp	w8, #0x30, lsl #12
0000000000129ff4	csel	w25, w22, w0, lt
0000000000129ff8	mov	x0, x21
0000000000129ffc	mov	x1, x20
000000000012a000	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012a004	sxth	w9, w0
000000000012a008	and	w8, w0, #0xffff
000000000012a00c	ldr	w11, [x19, #0x8]
000000000012a010	ldr	x10, [x19]
000000000012a014	sub	w11, w11, w10
000000000012a018	lsr	w12, w11, #3
000000000012a01c	sbfx	w11, w11, #3, #16
000000000012a020	cmp	w11, w0, sxth
000000000012a024	csel	w9, w11, w9, lt
000000000012a028	cmp	w8, w23
000000000012a02c	csel	w9, w12, w9, eq
000000000012a030	cmp	w24, w9, sxth
000000000012a034	b.ge	0x12a05c
000000000012a038	sxth	w9, w9
000000000012a03c	sxtw	x11, w9
000000000012a040	add	x10, x10, w24, sxtw #3
000000000012a044	sub	x11, x11, w24, sxtw
000000000012a048	ldr	x12, [x10], #0x8
000000000012a04c	strh	w25, [x12, #0x28]
000000000012a050	subs	x11, x11, #0x1
000000000012a054	b.ne	0x12a048
000000000012a058	mov	x24, x9
000000000012a05c	cmp	w8, w23
000000000012a060	b.ne	0x129fe0
000000000012a064	ldp	x29, x30, [sp, #0x40]
000000000012a068	ldp	x20, x19, [sp, #0x30]
000000000012a06c	ldp	x22, x21, [sp, #0x20]
000000000012a070	ldp	x24, x23, [sp, #0x10]
000000000012a074	ldp	x26, x25, [sp], #0x50
000000000012a078	ret
```

### `ChmDoc::ReadBondColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc14ReadBondColorsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000012aaa4	stp	x26, x25, [sp, #-0x50]!
000000000012aaa8	stp	x24, x23, [sp, #0x10]
000000000012aaac	stp	x22, x21, [sp, #0x20]
000000000012aab0	stp	x20, x19, [sp, #0x30]
000000000012aab4	stp	x29, x30, [sp, #0x40]
000000000012aab8	add	x29, sp, #0x40
000000000012aabc	ldp	x8, x9, [x2, #0x18]
000000000012aac0	cmp	x8, x9
000000000012aac4	b.eq	0x12ab64
000000000012aac8	mov	x19, x2
000000000012aacc	mov	x20, x1
000000000012aad0	mov	x21, x0
000000000012aad4	mov	w24, #0x0
000000000012aad8	mov	w22, #0x3
000000000012aadc	mov	w23, #0xffff
000000000012aae0	mov	x0, x21
000000000012aae4	mov	x1, x20
000000000012aae8	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012aaec	lsl	w8, w0, #16
000000000012aaf0	cmp	w8, #0x30, lsl #12
000000000012aaf4	csel	w25, w22, w0, lt
000000000012aaf8	mov	x0, x21
000000000012aafc	mov	x1, x20
000000000012ab00	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ab04	sxth	w9, w0
000000000012ab08	and	w8, w0, #0xffff
000000000012ab0c	ldr	w11, [x19, #0x20]
000000000012ab10	ldr	x10, [x19, #0x18]
000000000012ab14	sub	w11, w11, w10
000000000012ab18	lsr	w12, w11, #3
000000000012ab1c	sbfx	w11, w11, #3, #16
000000000012ab20	cmp	w11, w0, sxth
000000000012ab24	csel	w9, w11, w9, lt
000000000012ab28	cmp	w8, w23
000000000012ab2c	csel	w9, w12, w9, eq
000000000012ab30	cmp	w24, w9, sxth
000000000012ab34	b.ge	0x12ab5c
000000000012ab38	sxth	w9, w9
000000000012ab3c	sxtw	x11, w9
000000000012ab40	add	x10, x10, w24, sxtw #3
000000000012ab44	sub	x11, x11, w24, sxtw
000000000012ab48	ldr	x12, [x10], #0x8
000000000012ab4c	strh	w25, [x12, #0x8]
000000000012ab50	subs	x11, x11, #0x1
000000000012ab54	b.ne	0x12ab48
000000000012ab58	mov	x24, x9
000000000012ab5c	cmp	w8, w23
000000000012ab60	b.ne	0x12aae0
000000000012ab64	ldp	x29, x30, [sp, #0x40]
000000000012ab68	ldp	x20, x19, [sp, #0x30]
000000000012ab6c	ldp	x22, x21, [sp, #0x20]
000000000012ab70	ldp	x24, x23, [sp, #0x10]
000000000012ab74	ldp	x26, x25, [sp], #0x50
000000000012ab78	ret
```

### `ChmDoc::ReadArrowColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc15ReadArrowColorsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000012b9c8	stp	x26, x25, [sp, #-0x50]!
000000000012b9cc	stp	x24, x23, [sp, #0x10]
000000000012b9d0	stp	x22, x21, [sp, #0x20]
000000000012b9d4	stp	x20, x19, [sp, #0x30]
000000000012b9d8	stp	x29, x30, [sp, #0x40]
000000000012b9dc	add	x29, sp, #0x40
000000000012b9e0	ldp	x8, x9, [x2, #0x60]
000000000012b9e4	cmp	x8, x9
000000000012b9e8	b.eq	0x12ba88
000000000012b9ec	mov	x19, x2
000000000012b9f0	mov	x20, x1
000000000012b9f4	mov	x21, x0
000000000012b9f8	mov	w24, #0x0
000000000012b9fc	mov	w22, #0x3
000000000012ba00	mov	w23, #0xffff
000000000012ba04	mov	x0, x21
000000000012ba08	mov	x1, x20
000000000012ba0c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ba10	lsl	w8, w0, #16
000000000012ba14	cmp	w8, #0x30, lsl #12
000000000012ba18	csel	w25, w22, w0, lt
000000000012ba1c	mov	x0, x21
000000000012ba20	mov	x1, x20
000000000012ba24	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012ba28	sxth	w9, w0
000000000012ba2c	and	w8, w0, #0xffff
000000000012ba30	ldr	w11, [x19, #0x68]
000000000012ba34	ldr	x10, [x19, #0x60]
000000000012ba38	sub	w11, w11, w10
000000000012ba3c	lsr	w12, w11, #3
000000000012ba40	sbfx	w11, w11, #3, #16
000000000012ba44	cmp	w11, w0, sxth
000000000012ba48	csel	w9, w11, w9, lt
000000000012ba4c	cmp	w8, w23
000000000012ba50	csel	w9, w12, w9, eq
000000000012ba54	cmp	w24, w9, sxth
000000000012ba58	b.ge	0x12ba80
000000000012ba5c	sxth	w9, w9
000000000012ba60	sxtw	x11, w9
000000000012ba64	add	x10, x10, w24, sxtw #3
000000000012ba68	sub	x11, x11, w24, sxtw
000000000012ba6c	ldr	x12, [x10], #0x8
000000000012ba70	strh	w25, [x12, #0xe]
000000000012ba74	subs	x11, x11, #0x1
000000000012ba78	b.ne	0x12ba6c
000000000012ba7c	mov	x24, x9
000000000012ba80	cmp	w8, w23
000000000012ba84	b.ne	0x12ba04
000000000012ba88	ldp	x29, x30, [sp, #0x40]
000000000012ba8c	ldp	x20, x19, [sp, #0x30]
000000000012ba90	ldp	x22, x21, [sp, #0x20]
000000000012ba94	ldp	x24, x23, [sp, #0x10]
000000000012ba98	ldp	x26, x25, [sp], #0x50
000000000012ba9c	ret
```

### `ChmDoc::ReadSplineColors(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ChmPage*)`

- **符号原名**：`__ZN6ChmDoc16ReadSplineColorsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP7ChmPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000012c4b0	stp	x26, x25, [sp, #-0x50]!
000000000012c4b4	stp	x24, x23, [sp, #0x10]
000000000012c4b8	stp	x22, x21, [sp, #0x20]
000000000012c4bc	stp	x20, x19, [sp, #0x30]
000000000012c4c0	stp	x29, x30, [sp, #0x40]
000000000012c4c4	add	x29, sp, #0x40
000000000012c4c8	ldp	x8, x9, [x2, #0x78]
000000000012c4cc	cmp	x8, x9
000000000012c4d0	b.eq	0x12c570
000000000012c4d4	mov	x19, x2
000000000012c4d8	mov	x20, x1
000000000012c4dc	mov	x21, x0
000000000012c4e0	mov	w24, #0x0
000000000012c4e4	mov	w22, #0x3
000000000012c4e8	mov	w23, #0xffff
000000000012c4ec	mov	x0, x21
000000000012c4f0	mov	x1, x20
000000000012c4f4	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c4f8	lsl	w8, w0, #16
000000000012c4fc	cmp	w8, #0x30, lsl #12
000000000012c500	csel	w25, w22, w0, lt
000000000012c504	mov	x0, x21
000000000012c508	mov	x1, x20
000000000012c50c	bl	__ZN6ChmDoc8GetINT16ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000012c510	sxth	w9, w0
000000000012c514	and	w8, w0, #0xffff
000000000012c518	ldr	w11, [x19, #0x80]
000000000012c51c	ldr	x10, [x19, #0x78]
000000000012c520	sub	w11, w11, w10
000000000012c524	lsr	w12, w11, #3
000000000012c528	sbfx	w11, w11, #3, #16
000000000012c52c	cmp	w11, w0, sxth
000000000012c530	csel	w9, w11, w9, lt
000000000012c534	cmp	w8, w23
000000000012c538	csel	w9, w12, w9, eq
000000000012c53c	cmp	w24, w9, sxth
000000000012c540	b.ge	0x12c568
000000000012c544	sxth	w9, w9
000000000012c548	sxtw	x11, w9
000000000012c54c	add	x10, x10, w24, sxtw #3
000000000012c550	sub	x11, x11, w24, sxtw
000000000012c554	ldr	x12, [x10], #0x8
000000000012c558	strh	w25, [x12, #0x20]
000000000012c55c	subs	x11, x11, #0x1
000000000012c560	b.ne	0x12c554
000000000012c564	mov	x24, x9
000000000012c568	cmp	w8, w23
000000000012c56c	b.ne	0x12c4ec
000000000012c570	ldp	x29, x30, [sp, #0x40]
000000000012c574	ldp	x20, x19, [sp, #0x30]
000000000012c578	ldp	x22, x21, [sp, #0x20]
000000000012c57c	ldp	x24, x23, [sp, #0x10]
000000000012c580	ldp	x26, x25, [sp], #0x50
000000000012c584	ret
```

### `ChmDoc::GetByte(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN6ChmDoc7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000001293dc	sub	sp, sp, #0x50
00000000001293e0	stp	x22, x21, [sp, #0x20]
00000000001293e4	stp	x20, x19, [sp, #0x30]
00000000001293e8	stp	x29, x30, [sp, #0x40]
00000000001293ec	add	x29, sp, #0x40
00000000001293f0	ldr	x8, [x1]
00000000001293f4	ldur	x8, [x8, #-0x18]
00000000001293f8	add	x8, x1, x8
00000000001293fc	ldrb	w8, [x8, #0x20]
0000000000129400	tbnz	w8, #0x1, 0x12941c
0000000000129404	mov	x0, x1
0000000000129408	ldp	x29, x30, [sp, #0x40]
000000000012940c	ldp	x20, x19, [sp, #0x30]
0000000000129410	ldp	x22, x21, [sp, #0x20]
0000000000129414	add	sp, sp, #0x50
0000000000129418	b	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
000000000012941c	mov	w0, #0x10
0000000000129420	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000129424	mov	x19, x0
0000000000129428	adrp	x1, 2033 ; 0x91a000
000000000012942c	add	x1, x1, #0x2b5 ; literal pool for: "Unexpected end of file."
0000000000129430	add	x0, sp, #0x8
0000000000129434	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000129438	mov	w21, #0x1
000000000012943c	add	x1, sp, #0x8
0000000000129440	mov	x0, x19
0000000000129444	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000129448	adrp	x8, 2197 ; 0x9be000
000000000012944c	add	x8, x8, #0x960
0000000000129450	add	x8, x8, #0x10
0000000000129454	str	x8, [x19]
0000000000129458	mov	w21, #0x0
000000000012945c	adrp	x1, 2197 ; 0x9be000
0000000000129460	add	x1, x1, #0x948
0000000000129464	adrp	x2, -136 ; 0xa1000
0000000000129468	add	x2, x2, #0xc38
000000000012946c	mov	x0, x19
0000000000129470	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000129474	brk	#0x1
0000000000129478	mov	x20, x0
000000000012947c	ldrsb	w8, [sp, #0x1f]
0000000000129480	tbz	w8, #0x1f, 0x129494
0000000000129484	ldr	x0, [sp, #0x8]
0000000000129488	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012948c	tbnz	w21, #0x0, 0x1294a0
0000000000129490	b	0x1294a8
0000000000129494	cbnz	w21, 0x1294a0
0000000000129498	b	0x1294a8
000000000012949c	mov	x20, x0
00000000001294a0	mov	x0, x19
00000000001294a4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000001294a8	mov	x0, x20
00000000001294ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChmDoc::Init()`

- **符号原名**：`__ZN6ChmDoc4InitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000131344	adrp	x8, 2091 ; 0x95c000
0000000000131348	ldr	q0, [x8, #0x410]
000000000013134c	str	q0, [x0, #0x20]
0000000000131350	adrp	x8, 2091 ; 0x95c000
0000000000131354	ldr	q0, [x8, #0x420]
0000000000131358	adrp	x8, 2091 ; 0x95c000
000000000013135c	ldr	q1, [x8, #0x430]
0000000000131360	stp	q0, q1, [x0, #0x100]
0000000000131364	adrp	x8, 2091 ; 0x95c000
0000000000131368	ldr	q0, [x8, #0x440]
000000000013136c	str	q0, [x0, #0x120]
0000000000131370	adrp	x8, 2091 ; 0x95c000
0000000000131374	ldr	q0, [x8, #0x450]
0000000000131378	str	q0, [x0, #0x140]
000000000013137c	adrp	x8, 2091 ; 0x95c000
0000000000131380	ldr	d0, [x8, #0x408]
0000000000131384	str	d0, [x0, #0x150]
0000000000131388	adrp	x8, 2091 ; 0x95c000
000000000013138c	add	x8, x8, #0x368
0000000000131390	ldp	q1, q0, [x8, #0x20]
0000000000131394	stur	q0, [x0, #0x98]
0000000000131398	ldp	q0, q2, [x8, #0x40]
000000000013139c	stur	q0, [x0, #0xa8]
00000000001313a0	stur	q2, [x0, #0xb8]
00000000001313a4	ldr	q0, [x8, #0x60]
00000000001313a8	stur	q0, [x0, #0xc8]
00000000001313ac	ldp	q0, q2, [x8]
00000000001313b0	stur	q0, [x0, #0x68]
00000000001313b4	stur	q2, [x0, #0x78]
00000000001313b8	str	wzr, [x0, #0x30]
00000000001313bc	str	xzr, [x0, #0x130]
00000000001313c0	mov	w8, #0x36
00000000001313c4	str	w8, [x0, #0x138]
00000000001313c8	str	xzr, [x0, #0xd8]
00000000001313cc	stur	q1, [x0, #0x88]
00000000001313d0	strb	wzr, [x0, #0x158]
00000000001313d4	ret
```


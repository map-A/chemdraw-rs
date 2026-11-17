# 类反汇编规范：`Nickname`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Nickname::GetContent() const` | 15 | Medium |
| `Nickname::GetContentAsAtomBondTable()` | 16 | Medium |
| `Nickname::ConstructAtomBondTables()` | 74 | Complex |
| `Nickname::SetContent(CDXDocument const*)` | 32 | Medium |
| `Nickname::~Nickname()` | 1 | Trivial/Inline |
| `Nickname::Nickname(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDXDocument const*)` | 44 | Complex |
| `Nickname::~Nickname()` | 5 | Medium |
| `Nickname::~Nickname()` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Nickname::ConstructAtomBondTables()`

- **符号原名**：`__ZN8Nickname23ConstructAtomBondTablesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
0000000000198918	sub	sp, sp, #0xd0
000000000019891c	stp	x22, x21, [sp, #0xa0]
0000000000198920	stp	x20, x19, [sp, #0xb0]
0000000000198924	stp	x29, x30, [sp, #0xc0]
0000000000198928	add	x29, sp, #0xc0
000000000019892c	ldrb	w8, [x0, #0x58]
0000000000198930	cbnz	w8, 0x198a18
0000000000198934	mov	x19, x0
0000000000198938	ldr	x0, [x0, #0x20]
000000000019893c	cbnz	x0, 0x19895c
0000000000198940	bl	__ZN17LocatableServiceTI15NicknameServiceE10GetServiceEv
0000000000198944	ldr	x8, [x0]
0000000000198948	ldr	x8, [x8, #0x20]
000000000019894c	mov	x1, x19
0000000000198950	blr	x8
0000000000198954	ldr	x0, [x19, #0x20]
0000000000198958	cbz	x0, 0x198a10
000000000019895c	add	x21, sp, #0x8
0000000000198960	add	x8, sp, #0x8
0000000000198964	bl	__Z27GetAtomBondTableForDocumentRK11CDXDocument
0000000000198968	add	x0, x19, #0x28
000000000019896c	cmp	x0, x21
0000000000198970	b.eq	0x1989b8
0000000000198974	ldp	x1, x2, [sp, #0x8]
0000000000198978	sub	x8, x2, x1
000000000019897c	asr	x8, x8, #4
0000000000198980	mov	x9, #0x4ec5
0000000000198984	movk	x9, #0xc4ec, lsl #16
0000000000198988	movk	x9, #0xec4e, lsl #32
000000000019898c	movk	x9, #0x4ec4, lsl #48
0000000000198990	mul	x3, x8, x9
0000000000198994	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000198998	add	x0, x19, #0x40
000000000019899c	ldp	x1, x2, [sp, #0x20]
00000000001989a0	sub	x8, x2, x1
00000000001989a4	asr	x8, x8, #1
00000000001989a8	mov	x9, #-0x5555555555555556
00000000001989ac	movk	x9, #0xaaab
00000000001989b0	mul	x3, x8, x9
00000000001989b4	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000001989b8	add	x20, x21, #0x60
00000000001989bc	add	x0, x21, #0x78
00000000001989c0	ldr	x1, [sp, #0x88]
00000000001989c4	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001989c8	ldr	x1, [sp, #0x70]
00000000001989cc	mov	x0, x20
00000000001989d0	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001989d4	add	x20, x21, #0x30
00000000001989d8	add	x0, x21, #0x48
00000000001989dc	ldr	x1, [sp, #0x58]
00000000001989e0	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001989e4	ldr	x1, [sp, #0x40]
00000000001989e8	mov	x0, x20
00000000001989ec	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001989f0	ldr	x0, [sp, #0x20]
00000000001989f4	cbz	x0, 0x198a00
00000000001989f8	str	x0, [sp, #0x28]
00000000001989fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000198a00	add	x8, sp, #0x8
0000000000198a04	stur	x8, [x29, #-0x28]
0000000000198a08	sub	x0, x29, #0x28
0000000000198a0c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000198a10	mov	w8, #0x1
0000000000198a14	strb	w8, [x19, #0x58]
0000000000198a18	ldp	x29, x30, [sp, #0xc0]
0000000000198a1c	ldp	x20, x19, [sp, #0xb0]
0000000000198a20	ldp	x22, x21, [sp, #0xa0]
0000000000198a24	add	sp, sp, #0xd0
0000000000198a28	ret
0000000000198a2c	mov	x19, x0
0000000000198a30	add	x0, sp, #0x8
0000000000198a34	bl	__ZN20DerivedAtomBondTableD1Ev
0000000000198a38	mov	x0, x19
0000000000198a3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Nickname::Nickname(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDXDocument const*)`

- **符号原名**：`__ZN8NicknameC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK11CDXDocument`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000001bdb0c	stp	x22, x21, [sp, #-0x30]!
00000000001bdb10	stp	x20, x19, [sp, #0x10]
00000000001bdb14	stp	x29, x30, [sp, #0x20]
00000000001bdb18	add	x29, sp, #0x20
00000000001bdb1c	mov	x21, x2
00000000001bdb20	mov	x19, x0
00000000001bdb24	adrp	x8, 1230 ; 0x68b000
00000000001bdb28	add	x8, x8, #0x888
00000000001bdb2c	add	x8, x8, #0x10
00000000001bdb30	mov	x20, x0
00000000001bdb34	str	x8, [x20], #0x8
00000000001bdb38	ldrsb	w8, [x1, #0x17]
00000000001bdb3c	tbnz	w8, #0x1f, 0x1bdb54
00000000001bdb40	ldr	q0, [x1]
00000000001bdb44	ldr	x8, [x1, #0x10]
00000000001bdb48	str	x8, [x20, #0x10]
00000000001bdb4c	str	q0, [x20]
00000000001bdb50	b	0x1bdb64
00000000001bdb54	ldp	x8, x2, [x1]
00000000001bdb58	mov	x0, x20
00000000001bdb5c	mov	x1, x8
00000000001bdb60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001bdb64	str	wzr, [x19, #0x5c]
00000000001bdb68	movi.2d	v0, #0000000000000000
00000000001bdb6c	stp	q0, q0, [x19, #0x20]
00000000001bdb70	str	q0, [x19, #0x40]
00000000001bdb74	stur	q0, [x19, #0x49]
00000000001bdb78	mov	x0, x19
00000000001bdb7c	mov	x1, x21
00000000001bdb80	bl	__ZN8Nickname10SetContentEPK11CDXDocument
00000000001bdb84	mov	x0, x19
00000000001bdb88	ldp	x29, x30, [sp, #0x20]
00000000001bdb8c	ldp	x20, x19, [sp, #0x10]
00000000001bdb90	ldp	x22, x21, [sp], #0x30
00000000001bdb94	ret
00000000001bdb98	mov	x21, x0
00000000001bdb9c	add	x0, x19, #0x28
00000000001bdba0	bl	__ZN13AtomBondTableD1Ev
00000000001bdba4	ldrsb	w8, [x19, #0x1f]
00000000001bdba8	tbz	w8, #0x1f, 0x1bdbb4
00000000001bdbac	ldr	x0, [x20]
00000000001bdbb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bdbb4	mov	x0, x21
00000000001bdbb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Nickname::SetContent(CDXDocument const*)`

- **符号原名**：`__ZN8Nickname10SetContentEPK11CDXDocument`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000198a40	sub	sp, sp, #0x30
0000000000198a44	stp	x20, x19, [sp, #0x10]
0000000000198a48	stp	x29, x30, [sp, #0x20]
0000000000198a4c	add	x29, sp, #0x20
0000000000198a50	mov	x20, x0
0000000000198a54	ldr	x0, [x0, #0x20]
0000000000198a58	cmp	x0, x1
0000000000198a5c	b.eq	0x198ab0
0000000000198a60	mov	x19, x1
0000000000198a64	cbz	x0, 0x198a74
0000000000198a68	ldr	x8, [x0]
0000000000198a6c	ldr	x8, [x8, #0x48]
0000000000198a70	blr	x8
0000000000198a74	str	xzr, [x20, #0x20]
0000000000198a78	str	wzr, [x20, #0x5c]
0000000000198a7c	cbz	x19, 0x198ab0
0000000000198a80	strb	wzr, [x20, #0x58]
0000000000198a84	mov	x0, x19
0000000000198a88	bl	0x575278 ; symbol stub for: __ZNK9CDXObject16ContainedObjectsEv
0000000000198a8c	stp	x0, x1, [sp]
0000000000198a90	mov	x0, sp
0000000000198a94	bl	0x574c48 ; symbol stub for: __ZNK15CDXObjectsRange4sizeEv
0000000000198a98	cmp	w0, #0x1
0000000000198a9c	b.ne	0x198ab0
0000000000198aa0	mov	x0, x19
0000000000198aa4	bl	__Z40GetNumExternalConnectionPointsInDocumentRK11CDXDocument
0000000000198aa8	str	w0, [x20, #0x5c]
0000000000198aac	str	x19, [x20, #0x20]
0000000000198ab0	ldp	x29, x30, [sp, #0x20]
0000000000198ab4	ldp	x20, x19, [sp, #0x10]
0000000000198ab8	add	sp, sp, #0x30
0000000000198abc	ret
```

### `Nickname::~Nickname()`

- **符号原名**：`__ZN8NicknameD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000001bdbd0	sub	sp, sp, #0x30
00000000001bdbd4	stp	x20, x19, [sp, #0x10]
00000000001bdbd8	stp	x29, x30, [sp, #0x20]
00000000001bdbdc	add	x29, sp, #0x20
00000000001bdbe0	mov	x19, x0
00000000001bdbe4	adrp	x8, 1230 ; 0x68b000
00000000001bdbe8	add	x8, x8, #0x888
00000000001bdbec	add	x8, x8, #0x10
00000000001bdbf0	str	x8, [x0]
00000000001bdbf4	ldr	x0, [x0, #0x20]
00000000001bdbf8	cbz	x0, 0x1bdc08
00000000001bdbfc	ldr	x8, [x0]
00000000001bdc00	ldr	x8, [x8, #0x48]
00000000001bdc04	blr	x8
00000000001bdc08	add	x20, x19, #0x28
00000000001bdc0c	ldr	x0, [x19, #0x40]
00000000001bdc10	cbz	x0, 0x1bdc1c
00000000001bdc14	str	x0, [x19, #0x48]
00000000001bdc18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bdc1c	str	x20, [sp, #0x8]
00000000001bdc20	add	x0, sp, #0x8
00000000001bdc24	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001bdc28	ldrsb	w8, [x19, #0x1f]
00000000001bdc2c	tbz	w8, #0x1f, 0x1bdc38
00000000001bdc30	ldr	x0, [x19, #0x8]
00000000001bdc34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bdc38	mov	x0, x19
00000000001bdc3c	ldp	x29, x30, [sp, #0x20]
00000000001bdc40	ldp	x20, x19, [sp, #0x10]
00000000001bdc44	add	sp, sp, #0x30
00000000001bdc48	ret
```

### `Nickname::GetContentAsAtomBondTable()`

- **符号原名**：`__ZN8Nickname25GetContentAsAtomBondTableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001988d8	stp	x20, x19, [sp, #-0x20]!
00000000001988dc	stp	x29, x30, [sp, #0x10]
00000000001988e0	add	x29, sp, #0x10
00000000001988e4	mov	x19, x0
00000000001988e8	ldp	x8, x9, [x19, #0x28]!
00000000001988ec	sub	x8, x9, x8
00000000001988f0	lsr	x8, x8, #4
00000000001988f4	mov	w9, #0x4ec5
00000000001988f8	movk	w9, #0xc4ec, lsl #16
00000000001988fc	mul	w8, w8, w9
0000000000198900	cbnz	w8, 0x198908
0000000000198904	bl	__ZN8Nickname23ConstructAtomBondTablesEv
0000000000198908	mov	x0, x19
000000000019890c	ldp	x29, x30, [sp, #0x10]
0000000000198910	ldp	x20, x19, [sp], #0x20
0000000000198914	ret
```

### `Nickname::GetContent() const`

- **符号原名**：`__ZNK8Nickname10GetContentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000019889c	stp	x20, x19, [sp, #-0x20]!
00000000001988a0	stp	x29, x30, [sp, #0x10]
00000000001988a4	add	x29, sp, #0x10
00000000001988a8	mov	x19, x0
00000000001988ac	ldr	x0, [x0, #0x20]
00000000001988b0	cbnz	x0, 0x1988cc
00000000001988b4	bl	__ZN17LocatableServiceTI15NicknameServiceE10GetServiceEv
00000000001988b8	ldr	x8, [x0]
00000000001988bc	ldr	x8, [x8, #0x20]
00000000001988c0	mov	x1, x19
00000000001988c4	blr	x8
00000000001988c8	ldr	x0, [x19, #0x20]
00000000001988cc	ldp	x29, x30, [sp, #0x10]
00000000001988d0	ldp	x20, x19, [sp], #0x20
00000000001988d4	ret
```

### `Nickname::~Nickname()`

- **符号原名**：`__ZN8NicknameD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001bdbbc	stp	x29, x30, [sp, #-0x10]!
00000000001bdbc0	mov	x29, sp
00000000001bdbc4	bl	__ZN8NicknameD2Ev
00000000001bdbc8	ldp	x29, x30, [sp], #0x10
00000000001bdbcc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


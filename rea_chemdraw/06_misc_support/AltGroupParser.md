# 类反汇编规范：`AltGroupParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AltGroupParser::AltGroupParser(CDAltGroup const*)` | 25 | Medium |
| `AltGroupParser::Parse(CDAltGroup const*)` | 215 | Complex |
| `AltGroupParser::AltGroupParser(CDAltGroup const*)` | 1 | Trivial/Inline |
| `AltGroupParser::~AltGroupParser()` | 28 | Medium |
| `AltGroupParser::~AltGroupParser()` | 1 | Trivial/Inline |
| `AltGroupParser::~AltGroupParser()` | 5 | Medium |
| `AltGroupParser::ComputeValence(CDObjectSet<CDObject>&)` | 65 | Complex |
| `AltGroupParser::ForEachFragment(AltGroupParser::FragmentFilter&) const` | 23 | Medium |
| `AltGroupParser::GetFragments() const` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AltGroupParser::Parse(CDAltGroup const*)`

- **符号原名**：`__ZN14AltGroupParser5ParseEPK10CDAltGroup`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：215 行

```asm
00000000002517a0	sub	sp, sp, #0x110
00000000002517a4	stp	d11, d10, [sp, #0x90]
00000000002517a8	stp	d9, d8, [sp, #0xa0]
00000000002517ac	stp	x28, x27, [sp, #0xb0]
00000000002517b0	stp	x26, x25, [sp, #0xc0]
00000000002517b4	stp	x24, x23, [sp, #0xd0]
00000000002517b8	stp	x22, x21, [sp, #0xe0]
00000000002517bc	stp	x20, x19, [sp, #0xf0]
00000000002517c0	stp	x29, x30, [sp, #0x100]
00000000002517c4	add	x29, sp, #0x100
00000000002517c8	add	x8, sp, #0x70
00000000002517cc	stp	xzr, xzr, [sp, #0x78]
00000000002517d0	add	x8, x8, #0x8
00000000002517d4	str	x8, [sp, #0x70]
00000000002517d8	cbz	x1, 0x2519e4
00000000002517dc	mov	x20, x1
00000000002517e0	mov	x19, x0
00000000002517e4	add	x8, sp, #0x58
00000000002517e8	mov	x0, x1
00000000002517ec	bl	__ZNK10CDAltGroup13GetContentSetEv
00000000002517f0	ldr	x8, [sp, #0x68]
00000000002517f4	cbz	x8, 0x251a04
00000000002517f8	mov	w25, #0x0
00000000002517fc	add	x8, sp, #0x58
0000000000251800	add	x26, x8, #0x8
0000000000251804	add	x8, sp, #0x40
0000000000251808	add	x21, x8, #0x8
000000000025180c	add	x27, x19, #0x10
0000000000251810	adrp	x22, 1090 ; 0x693000
0000000000251814	add	x22, x22, #0x818
0000000000251818	adrp	x23, 1092 ; 0x695000
000000000025181c	add	x23, x23, #0xa68
0000000000251820	ldr	x28, [sp, #0x58]
0000000000251824	cmp	x28, x26
0000000000251828	b.eq	0x2519ec
000000000025182c	ldr	x0, [x28, #0x20]
0000000000251830	cbz	x0, 0x25184c
0000000000251834	mov	x1, x22
0000000000251838	mov	x2, x23
000000000025183c	mov	x3, #0x0
0000000000251840	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000251844	mov	x24, x0
0000000000251848	b	0x251850
000000000025184c	mov	x24, #0x0
0000000000251850	ldr	x9, [x28, #0x8]
0000000000251854	cbz	x9, 0x251868
0000000000251858	mov	x8, x9
000000000025185c	ldr	x9, [x9]
0000000000251860	cbnz	x9, 0x251858
0000000000251864	b	0x25187c
0000000000251868	ldr	x8, [x28, #0x10]
000000000025186c	ldr	x9, [x8]
0000000000251870	cmp	x9, x28
0000000000251874	mov	x28, x8
0000000000251878	b.ne	0x251868
000000000025187c	mov	x28, x8
0000000000251880	cbz	x24, 0x251824
0000000000251884	stp	xzr, xzr, [x21]
0000000000251888	str	x21, [sp, #0x40]
000000000025188c	ldr	x8, [x24]
0000000000251890	ldr	x8, [x8, #0x350]
0000000000251894	add	x1, sp, #0x40
0000000000251898	mov	x0, x24
000000000025189c	mov	w2, #0x1
00000000002518a0	blr	x8
00000000002518a4	ldr	x8, [x24, #0x70]
00000000002518a8	add	x0, x8, #0x518
00000000002518ac	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000002518b0	add	x8, sp, #0x20
00000000002518b4	add	x1, sp, #0x40
00000000002518b8	bl	__ZNK15BracketAnalyzer30GetEnclosingBracketsAndChargesERK11CDObjectSetI8CDObjectE
00000000002518bc	add	x0, sp, #0x40
00000000002518c0	add	x1, sp, #0x20
00000000002518c4	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000002518c8	ldr	x1, [sp, #0x28]
00000000002518cc	add	x0, sp, #0x20
00000000002518d0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002518d4	ldr	x1, [sp, #0x40]
00000000002518d8	add	x0, sp, #0x70
00000000002518dc	mov	x2, x21
00000000002518e0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000002518e4	add	x0, sp, #0x70
00000000002518e8	add	x1, sp, #0x58
00000000002518ec	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000002518f0	ldr	x8, [sp, #0x80]
00000000002518f4	cmp	x8, #0x0
00000000002518f8	mov	w8, #0x2ac
00000000002518fc	csel	w25, w25, w8, eq
0000000000251900	add	x0, sp, #0x58
0000000000251904	add	x1, sp, #0x40
0000000000251908	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
000000000025190c	add	x8, sp, #0x20
0000000000251910	add	x0, sp, #0x40
0000000000251914	mov	w1, #0x0
0000000000251918	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
000000000025191c	ldr	d8, [x20, #0x230]
0000000000251920	ldr	d10, [x20, #0x238]
0000000000251924	stp	d8, d10, [sp]
0000000000251928	ldr	d9, [x20, #0x240]
000000000025192c	ldr	d11, [x20, #0x248]
0000000000251930	stp	d9, d11, [sp, #0x10]
0000000000251934	mov	x0, x20
0000000000251938	bl	__ZNK8CDObject14GetPropLineWidEv
000000000025193c	fsub	d1, d10, d0
0000000000251940	fsub	d2, d8, d0
0000000000251944	stp	d2, d1, [sp]
0000000000251948	fadd	d1, d11, d0
000000000025194c	fadd	d0, d9, d0
0000000000251950	stp	d0, d1, [sp, #0x10]
0000000000251954	add	x0, sp, #0x20
0000000000251958	mov	x1, sp
000000000025195c	bl	__ZNK2cs12RectTemplateIdE8IsWithinES1_
0000000000251960	tbz	w0, #0x0, 0x2519c8
0000000000251964	add	x0, sp, #0x40
0000000000251968	bl	__ZN14AltGroupParser14ComputeValenceER11CDObjectSetI8CDObjectE
000000000025196c	cbz	x0, 0x251a5c
0000000000251970	ldrsh	x8, [x19, #0xa]
0000000000251974	cmp	x0, x8
0000000000251978	b.eq	0x251988
000000000025197c	and	w8, w8, #0xffff
0000000000251980	cbnz	w8, 0x251a64
0000000000251984	strh	w0, [x19, #0xa]
0000000000251988	mov	w0, #0x18
000000000025198c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000251990	mov	x24, x0
0000000000251994	add	x1, sp, #0x40
0000000000251998	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000025199c	mov	w0, #0x18
00000000002519a0	bl	0x5759bc ; symbol stub for: __Znwm
00000000002519a4	stp	x27, x24, [x0, #0x8]
00000000002519a8	ldr	x8, [x19, #0x10]
00000000002519ac	str	x8, [x0]
00000000002519b0	str	x0, [x8, #0x8]
00000000002519b4	str	x0, [x19, #0x10]
00000000002519b8	ldr	x8, [x19, #0x20]
00000000002519bc	add	x8, x8, #0x1
00000000002519c0	str	x8, [x19, #0x20]
00000000002519c4	b	0x2519cc
00000000002519c8	mov	w25, #0x2ac
00000000002519cc	ldr	x1, [sp, #0x48]
00000000002519d0	add	x0, sp, #0x40
00000000002519d4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002519d8	ldr	x8, [sp, #0x68]
00000000002519dc	cbnz	x8, 0x251820
00000000002519e0	b	0x251a08
00000000002519e4	mov	w19, #0xffce
00000000002519e8	b	0x251a28
00000000002519ec	ldr	x1, [sp, #0x60]
00000000002519f0	add	x0, sp, #0x58
00000000002519f4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002519f8	stp	xzr, xzr, [sp, #0x60]
00000000002519fc	str	x26, [sp, #0x58]
0000000000251a00	b	0x251a08
0000000000251a04	mov	w25, #0x0
0000000000251a08	ldr	x8, [x19, #0x20]
0000000000251a0c	cmp	x8, #0x0
0000000000251a10	mov	w8, #0x2ab
0000000000251a14	csel	w19, w8, w25, eq
0000000000251a18	ldr	x1, [sp, #0x60]
0000000000251a1c	add	x0, sp, #0x58
0000000000251a20	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000251a24	ldr	x1, [sp, #0x78]
0000000000251a28	add	x0, sp, #0x70
0000000000251a2c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000251a30	sxth	w0, w19
0000000000251a34	ldp	x29, x30, [sp, #0x100]
0000000000251a38	ldp	x20, x19, [sp, #0xf0]
0000000000251a3c	ldp	x22, x21, [sp, #0xe0]
0000000000251a40	ldp	x24, x23, [sp, #0xd0]
0000000000251a44	ldp	x26, x25, [sp, #0xc0]
0000000000251a48	ldp	x28, x27, [sp, #0xb0]
0000000000251a4c	ldp	d9, d8, [sp, #0xa0]
0000000000251a50	ldp	d11, d10, [sp, #0x90]
0000000000251a54	add	sp, sp, #0x110
0000000000251a58	ret
0000000000251a5c	mov	w19, #0x2a9
0000000000251a60	b	0x251a68
0000000000251a64	mov	w19, #0x2aa
0000000000251a68	ldr	x1, [sp, #0x48]
0000000000251a6c	add	x0, sp, #0x40
0000000000251a70	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000251a74	b	0x251a18
0000000000251a78	mov	x19, x0
0000000000251a7c	mov	x0, x24
0000000000251a80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000251a84	b	0x251a90
0000000000251a88	b	0x251acc
0000000000251a8c	mov	x19, x0
0000000000251a90	mov	x0, x19
0000000000251a94	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000251a98	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000251a9c	mov	w19, #0xff94
0000000000251aa0	b	0x251a68
0000000000251aa4	b	0x251acc
0000000000251aa8	mov	x19, x0
0000000000251aac	ldr	x1, [sp, #0x28]
0000000000251ab0	add	x0, sp, #0x20
0000000000251ab4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000251ab8	b	0x251ad0
0000000000251abc	mov	x19, x0
0000000000251ac0	b	0x251ae8
0000000000251ac4	b	0x251acc
0000000000251ac8	b	0x251acc
0000000000251acc	mov	x19, x0
0000000000251ad0	ldr	x1, [sp, #0x48]
0000000000251ad4	add	x0, sp, #0x40
0000000000251ad8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000251adc	ldr	x1, [sp, #0x60]
0000000000251ae0	add	x0, sp, #0x58
0000000000251ae4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000251ae8	ldr	x1, [sp, #0x78]
0000000000251aec	add	x0, sp, #0x70
0000000000251af0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000251af4	mov	x0, x19
0000000000251af8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AltGroupParser::ComputeValence(CDObjectSet<CDObject>&)`

- **符号原名**：`__ZN14AltGroupParser14ComputeValenceER11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
0000000000251b88	stp	x26, x25, [sp, #-0x50]!
0000000000251b8c	stp	x24, x23, [sp, #0x10]
0000000000251b90	stp	x22, x21, [sp, #0x20]
0000000000251b94	stp	x20, x19, [sp, #0x30]
0000000000251b98	stp	x29, x30, [sp, #0x40]
0000000000251b9c	add	x29, sp, #0x40
0000000000251ba0	mov	x19, x0
0000000000251ba4	ldr	x24, [x19], #0x8
0000000000251ba8	cmp	x24, x19
0000000000251bac	b.eq	0x251c6c
0000000000251bb0	mov	x20, #0x0
0000000000251bb4	adrp	x21, 1090 ; 0x693000
0000000000251bb8	add	x21, x21, #0x818
0000000000251bbc	adrp	x22, 1092 ; 0x695000
0000000000251bc0	add	x22, x22, #0xa68
0000000000251bc4	ldr	x0, [x24, #0x20]
0000000000251bc8	cbz	x0, 0x251c30
0000000000251bcc	mov	x1, x21
0000000000251bd0	mov	x2, x22
0000000000251bd4	mov	x3, #0x0
0000000000251bd8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000251bdc	cbz	x0, 0x251c30
0000000000251be0	mov	x23, x0
0000000000251be4	ldr	w8, [x0, #0xf0]
0000000000251be8	cmp	w8, #0x10
0000000000251bec	b.ne	0x251c30
0000000000251bf0	ldr	w8, [x23, #0x138]
0000000000251bf4	cmp	w8, #0x4
0000000000251bf8	ccmp	w8, #0x3, #0x4, ls
0000000000251bfc	b.eq	0x251c30
0000000000251c00	mov	x0, x23
0000000000251c04	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000251c08	ldr	x25, [x0]
0000000000251c0c	mov	x0, x23
0000000000251c10	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000251c14	ldr	x8, [x0, #0x8]
0000000000251c18	cmp	x25, x8
0000000000251c1c	b.eq	0x251c30
0000000000251c20	ldr	x8, [x25], #0x8
0000000000251c24	ldr	w8, [x8, #0x10c]
0000000000251c28	add	x20, x20, x8
0000000000251c2c	b	0x251c0c
0000000000251c30	ldr	x9, [x24, #0x8]
0000000000251c34	cbz	x9, 0x251c48
0000000000251c38	mov	x8, x9
0000000000251c3c	ldr	x9, [x9]
0000000000251c40	cbnz	x9, 0x251c38
0000000000251c44	b	0x251c5c
0000000000251c48	ldr	x8, [x24, #0x10]
0000000000251c4c	ldr	x9, [x8]
0000000000251c50	cmp	x9, x24
0000000000251c54	mov	x24, x8
0000000000251c58	b.ne	0x251c48
0000000000251c5c	mov	x24, x8
0000000000251c60	cmp	x8, x19
0000000000251c64	b.ne	0x251bc4
0000000000251c68	b	0x251c70
0000000000251c6c	mov	x20, #0x0
0000000000251c70	mov	x0, x20
0000000000251c74	ldp	x29, x30, [sp, #0x40]
0000000000251c78	ldp	x20, x19, [sp, #0x30]
0000000000251c7c	ldp	x22, x21, [sp, #0x20]
0000000000251c80	ldp	x24, x23, [sp, #0x10]
0000000000251c84	ldp	x26, x25, [sp], #0x50
0000000000251c88	ret
```

### `AltGroupParser::GetFragments() const`

- **符号原名**：`__ZNK14AltGroupParser12GetFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000251f04	sub	sp, sp, #0x40
0000000000251f08	stp	x22, x21, [sp, #0x10]
0000000000251f0c	stp	x20, x19, [sp, #0x20]
0000000000251f10	stp	x29, x30, [sp, #0x30]
0000000000251f14	add	x29, sp, #0x30
0000000000251f18	stp	xzr, xzr, [x8]
0000000000251f1c	str	xzr, [x8, #0x10]
0000000000251f20	add	x20, x0, #0x10
0000000000251f24	ldr	x21, [x0, #0x18]
0000000000251f28	cmp	x21, x20
0000000000251f2c	b.eq	0x251f4c
0000000000251f30	mov	x19, x8
0000000000251f34	ldr	x1, [x21, #0x10]
0000000000251f38	mov	x0, x19
0000000000251f3c	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE12emplace_backIJRS3_EEES8_DpOT_
0000000000251f40	ldr	x21, [x21, #0x8]
0000000000251f44	cmp	x21, x20
0000000000251f48	b.ne	0x251f34
0000000000251f4c	ldp	x29, x30, [sp, #0x30]
0000000000251f50	ldp	x20, x19, [sp, #0x20]
0000000000251f54	ldp	x22, x21, [sp, #0x10]
0000000000251f58	add	sp, sp, #0x40
0000000000251f5c	ret
0000000000251f60	mov	x20, x0
0000000000251f64	str	x19, [sp, #0x8]
0000000000251f68	add	x0, sp, #0x8
0000000000251f6c	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000251f70	mov	x0, x20
0000000000251f74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AltGroupParser::~AltGroupParser()`

- **符号原名**：`__ZN14AltGroupParserD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000251b00	stp	x22, x21, [sp, #-0x30]!
0000000000251b04	stp	x20, x19, [sp, #0x10]
0000000000251b08	stp	x29, x30, [sp, #0x20]
0000000000251b0c	add	x29, sp, #0x20
0000000000251b10	mov	x19, x0
0000000000251b14	adrp	x8, 1093 ; 0x696000
0000000000251b18	add	x8, x8, #0x418
0000000000251b1c	str	x8, [x0]
0000000000251b20	add	x20, x0, #0x10
0000000000251b24	ldr	x22, [x0, #0x18]
0000000000251b28	cmp	x22, x20
0000000000251b2c	b.eq	0x251b54
0000000000251b30	ldr	x21, [x22, #0x10]
0000000000251b34	cbz	x21, 0x251b4c
0000000000251b38	ldr	x1, [x21, #0x8]
0000000000251b3c	mov	x0, x21
0000000000251b40	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000251b44	mov	x0, x21
0000000000251b48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000251b4c	ldr	x22, [x22, #0x8]
0000000000251b50	b	0x251b28
0000000000251b54	mov	x0, x20
0000000000251b58	bl	__ZNSt3__110__list_impIP11CDObjectSetI8CDObjectENS_9allocatorIS4_EEE5clearEv
0000000000251b5c	mov	x0, x19
0000000000251b60	ldp	x29, x30, [sp, #0x20]
0000000000251b64	ldp	x20, x19, [sp, #0x10]
0000000000251b68	ldp	x22, x21, [sp], #0x30
0000000000251b6c	ret
```

### `AltGroupParser::AltGroupParser(CDAltGroup const*)`

- **符号原名**：`__ZN14AltGroupParserC2EPK10CDAltGroup`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000025173c	stp	x20, x19, [sp, #-0x20]!
0000000000251740	stp	x29, x30, [sp, #0x10]
0000000000251744	add	x29, sp, #0x10
0000000000251748	mov	x19, x0
000000000025174c	adrp	x8, 1093 ; 0x696000
0000000000251750	add	x8, x8, #0x418
0000000000251754	str	x8, [x0]
0000000000251758	str	wzr, [x0, #0x8]
000000000025175c	add	x20, x0, #0x10
0000000000251760	stp	x20, x20, [x0, #0x10]
0000000000251764	stp	xzr, xzr, [x0, #0x20]
0000000000251768	ldr	x8, [x1, #0x70]
000000000025176c	ldr	x8, [x8, #0x8]
0000000000251770	str	x8, [x0, #0x30]
0000000000251774	bl	__ZN14AltGroupParser5ParseEPK10CDAltGroup
0000000000251778	strh	w0, [x19, #0x8]
000000000025177c	mov	x0, x19
0000000000251780	ldp	x29, x30, [sp, #0x10]
0000000000251784	ldp	x20, x19, [sp], #0x20
0000000000251788	ret
000000000025178c	mov	x19, x0
0000000000251790	mov	x0, x20
0000000000251794	bl	__ZNSt3__110__list_impIP11CDObjectSetI8CDObjectENS_9allocatorIS4_EEE5clearEv
0000000000251798	mov	x0, x19
000000000025179c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AltGroupParser::ForEachFragment(AltGroupParser::FragmentFilter&) const`

- **符号原名**：`__ZNK14AltGroupParser15ForEachFragmentERNS_14FragmentFilterE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000251c8c	stp	x22, x21, [sp, #-0x30]!
0000000000251c90	stp	x20, x19, [sp, #0x10]
0000000000251c94	stp	x29, x30, [sp, #0x20]
0000000000251c98	add	x29, sp, #0x20
0000000000251c9c	add	x20, x0, #0x10
0000000000251ca0	ldr	x21, [x0, #0x18]
0000000000251ca4	cmp	x21, x20
0000000000251ca8	b.eq	0x251cd4
0000000000251cac	mov	x19, x1
0000000000251cb0	ldr	x1, [x21, #0x10]
0000000000251cb4	ldr	x8, [x19]
0000000000251cb8	ldr	x8, [x8, #0x10]
0000000000251cbc	mov	x0, x19
0000000000251cc0	blr	x8
0000000000251cc4	cbnz	w0, 0x251cd8
0000000000251cc8	ldr	x21, [x21, #0x8]
0000000000251ccc	cmp	x21, x20
0000000000251cd0	b.ne	0x251cb0
0000000000251cd4	mov	w0, #0x0
0000000000251cd8	ldp	x29, x30, [sp, #0x20]
0000000000251cdc	ldp	x20, x19, [sp, #0x10]
0000000000251ce0	ldp	x22, x21, [sp], #0x30
0000000000251ce4	ret
```

### `AltGroupParser::~AltGroupParser()`

- **符号原名**：`__ZN14AltGroupParserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000251b74	stp	x29, x30, [sp, #-0x10]!
0000000000251b78	mov	x29, sp
0000000000251b7c	bl	__ZN14AltGroupParserD2Ev
0000000000251b80	ldp	x29, x30, [sp], #0x10
0000000000251b84	b	0x5759a4 ; symbol stub for: __ZdlPv
```


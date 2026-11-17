# 类反汇编规范：`UndoSettingsCommand`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSettingsCommand::~UndoSettingsCommand()` | 25 | Medium |
| `UndoSettingsCommand::~UndoSettingsCommand()` | 1 | Trivial/Inline |
| `UndoSettingsCommand::~UndoSettingsCommand()` | 5 | Medium |
| `UndoSettingsCommand::UndoSettingsCommand(DocumentMac*)` | 105 | Complex |
| `UndoSettingsCommand::UndoSettingsCommand(DocumentMac*)` | 1 | Trivial/Inline |
| `UndoSettingsCommand::Perform()` | 93 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSettingsCommand::UndoSettingsCommand(DocumentMac*)`

- **符号原名**：`__ZN19UndoSettingsCommandC2EP11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
00000000002095e4	sub	sp, sp, #0x60
00000000002095e8	stp	x24, x23, [sp, #0x20]
00000000002095ec	stp	x22, x21, [sp, #0x30]
00000000002095f0	stp	x20, x19, [sp, #0x40]
00000000002095f4	stp	x29, x30, [sp, #0x50]
00000000002095f8	add	x29, sp, #0x50
00000000002095fc	mov	x22, x1
0000000000209600	mov	x20, x0
0000000000209604	mov	w8, #0xe1
0000000000209608	str	w8, [x0, #0x8]
000000000020960c	adrp	x8, 1162 ; 0x693000
0000000000209610	add	x8, x8, #0xd28
0000000000209614	str	x8, [x0]
0000000000209618	stp	x1, x1, [x0, #0x10]
000000000020961c	mov	x24, x0
0000000000209620	str	xzr, [x24, #0x28]!
0000000000209624	mov	x19, x0
0000000000209628	str	x24, [x19, #0x20]!
000000000020962c	str	xzr, [x0, #0x30]
0000000000209630	movi.2d	v0, #0000000000000000
0000000000209634	mov	x23, x0
0000000000209638	str	q0, [x23, #0x38]!
000000000020963c	add	x21, x0, #0x88
0000000000209640	stur	q0, [x0, #0x48]
0000000000209644	mov	x0, x21
0000000000209648	bl	__ZN26DocumentPropertyCollectionC1Ev
000000000020964c	add	x8, x22, #0x1a8
0000000000209650	cmp	x19, x8
0000000000209654	b.eq	0x209668
0000000000209658	ldr	x1, [x22, #0x1a8]
000000000020965c	add	x2, x22, #0x1b0
0000000000209660	mov	x0, x19
0000000000209664	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
0000000000209668	ldur	q0, [x22, #0x18]
000000000020966c	ldur	q1, [x22, #0x28]
0000000000209670	stp	q0, q1, [x23]
0000000000209674	ldr	w8, [x22, #0x21c]
0000000000209678	strh	w8, [x20, #0x60]
000000000020967c	ldr	w8, [x22, #0x220]
0000000000209680	strh	w8, [x20, #0x62]
0000000000209684	add	x8, x22, #0x228
0000000000209688	ldr	q0, [x8]
000000000020968c	stur	q0, [x20, #0x68]
0000000000209690	ldr	d0, [x22, #0x238]
0000000000209694	str	d0, [x20, #0x78]
0000000000209698	mov	x0, x22
000000000020969c	bl	__ZNK12DocumentBase13IsSizeInPagesEv
00000000002096a0	strb	w0, [x20, #0x80]
00000000002096a4	stp	xzr, xzr, [sp]
00000000002096a8	str	xzr, [sp, #0x10]
00000000002096ac	ldr	x1, [x22, #0x2c8]
00000000002096b0	ldr	x2, [x22, #0x2d0]
00000000002096b4	sub	x8, x2, x1
00000000002096b8	asr	x8, x8, #3
00000000002096bc	mov	x9, #0x6db7
00000000002096c0	movk	x9, #0xb6db, lsl #16
00000000002096c4	movk	x9, #0xdb6d, lsl #32
00000000002096c8	movk	x9, #0x6db6, lsl #48
00000000002096cc	mul	x3, x8, x9
00000000002096d0	mov	x23, sp
00000000002096d4	mov	x0, sp
00000000002096d8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000002096dc	mov	x0, x21
00000000002096e0	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE13__vdeallocateEv
00000000002096e4	ldr	q0, [sp]
00000000002096e8	stur	q0, [x20, #0x88]
00000000002096ec	ldr	x8, [sp, #0x10]
00000000002096f0	str	x8, [x20, #0x98]
00000000002096f4	stp	xzr, xzr, [sp]
00000000002096f8	stp	xzr, x23, [sp, #0x10]
00000000002096fc	add	x0, sp, #0x18
0000000000209700	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000209704	ldr	x23, [x22, #0x50]
0000000000209708	cbz	x23, 0x209724
000000000020970c	mov	w0, #0x10
0000000000209710	bl	0x5759bc ; symbol stub for: __Znwm
0000000000209714	mov	x22, x0
0000000000209718	mov	x1, x23
000000000020971c	bl	__ZN10CwPrintMacC1ERKS_
0000000000209720	b	0x209728
0000000000209724	mov	x22, #0x0
0000000000209728	str	x22, [x20, #0x58]
000000000020972c	mov	x0, x20
0000000000209730	ldp	x29, x30, [sp, #0x50]
0000000000209734	ldp	x20, x19, [sp, #0x40]
0000000000209738	ldp	x22, x21, [sp, #0x30]
000000000020973c	ldp	x24, x23, [sp, #0x20]
0000000000209740	add	sp, sp, #0x60
0000000000209744	ret
0000000000209748	mov	x20, x0
000000000020974c	mov	x0, x22
0000000000209750	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000209754	b	0x209768
0000000000209758	b	0x209764
000000000020975c	mov	x20, x0
0000000000209760	b	0x209774
0000000000209764	mov	x20, x0
0000000000209768	str	x21, [sp]
000000000020976c	mov	x0, sp
0000000000209770	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000209774	ldr	x1, [x24]
0000000000209778	mov	x0, x19
000000000020977c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000209780	mov	x0, x20
0000000000209784	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSettingsCommand::Perform()`

- **符号原名**：`__ZN19UndoSettingsCommand7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
00000000002097a4	sub	sp, sp, #0x60
00000000002097a8	stp	x24, x23, [sp, #0x20]
00000000002097ac	stp	x22, x21, [sp, #0x30]
00000000002097b0	stp	x20, x19, [sp, #0x40]
00000000002097b4	stp	x29, x30, [sp, #0x50]
00000000002097b8	add	x29, sp, #0x50
00000000002097bc	mov	x19, x0
00000000002097c0	ldr	x0, [x0, #0x18]
00000000002097c4	bl	__ZN12DocumentBase19SaveSettingsForUndoEv
00000000002097c8	ldr	x20, [x19, #0x18]
00000000002097cc	add	x21, x19, #0x20
00000000002097d0	mov	w8, #0x302
00000000002097d4	str	w8, [sp, #0x4]
00000000002097d8	add	x23, sp, #0x4
00000000002097dc	str	x23, [sp, #0x8]
00000000002097e0	adrp	x22, 1137 ; 0x67a000
00000000002097e4	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002097e8	add	x1, sp, #0x4
00000000002097ec	add	x3, sp, #0x8
00000000002097f0	add	x4, sp, #0x18
00000000002097f4	mov	x0, x21
00000000002097f8	mov	x2, x22
00000000002097fc	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000209800	add	x0, x0, #0x28
0000000000209804	add	x8, sp, #0x8
0000000000209808	bl	__ZNK9CDVariant7AsColorEv
000000000020980c	add	x1, sp, #0x8
0000000000209810	mov	x0, x20
0000000000209814	bl	__ZN12DocumentBase18SetBackgroundColorERK7CDColor
0000000000209818	ldr	x20, [x19, #0x18]
000000000020981c	mov	w8, #0x301
0000000000209820	str	w8, [sp, #0x4]
0000000000209824	str	x23, [sp, #0x8]
0000000000209828	add	x1, sp, #0x4
000000000020982c	add	x3, sp, #0x8
0000000000209830	add	x4, sp, #0x18
0000000000209834	mov	x0, x21
0000000000209838	mov	x2, x22
000000000020983c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000209840	add	x0, x0, #0x28
0000000000209844	add	x8, sp, #0x8
0000000000209848	bl	__ZNK9CDVariant7AsColorEv
000000000020984c	add	x1, sp, #0x8
0000000000209850	mov	x0, x20
0000000000209854	bl	__ZN12DocumentBase18SetForegroundColorERK7CDColor
0000000000209858	ldr	x8, [x19, #0x18]
000000000020985c	add	x0, x8, #0x1a8
0000000000209860	cmp	x0, x21
0000000000209864	b.eq	0x209878
0000000000209868	ldr	x1, [x19, #0x20]
000000000020986c	add	x2, x19, #0x28
0000000000209870	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
0000000000209874	ldr	x8, [x19, #0x18]
0000000000209878	ldur	q0, [x19, #0x38]
000000000020987c	ldur	q1, [x19, #0x48]
0000000000209880	stur	q1, [x8, #0x28]
0000000000209884	stur	q0, [x8, #0x18]
0000000000209888	ldr	x1, [x19, #0x58]
000000000020988c	cbz	x1, 0x2098a0
0000000000209890	ldr	x8, [x19, #0x18]
0000000000209894	add	x0, x8, #0x50
0000000000209898	bl	__ZNSt3__110shared_ptrI10CwPrintMacE5resetB8ue170006IS1_vEEvPT_
000000000020989c	str	xzr, [x19, #0x58]
00000000002098a0	ldrb	w8, [x19, #0x80]
00000000002098a4	ldr	x0, [x19, #0x18]
00000000002098a8	cbz	w8, 0x2098bc
00000000002098ac	ldrsh	w1, [x19, #0x62]
00000000002098b0	ldrsh	w2, [x19, #0x60]
00000000002098b4	bl	__ZN12DocumentBase14SetSizeInPagesEjj
00000000002098b8	b	0x2098c8
00000000002098bc	ldp	d1, d0, [x19, #0x68]
00000000002098c0	ldr	d2, [x19, #0x78]
00000000002098c4	bl	__ZN12DocumentBase15SetSizeAsPosterEddd
00000000002098c8	ldr	x8, [x19, #0x18]
00000000002098cc	add	x9, x19, #0x88
00000000002098d0	add	x0, x8, #0x2c8
00000000002098d4	cmp	x0, x9
00000000002098d8	b.eq	0x209900
00000000002098dc	ldp	x1, x2, [x19, #0x88]
00000000002098e0	sub	x8, x2, x1
00000000002098e4	asr	x8, x8, #3
00000000002098e8	mov	x9, #0x6db7
00000000002098ec	movk	x9, #0xb6db, lsl #16
00000000002098f0	movk	x9, #0xdb6d, lsl #32
00000000002098f4	movk	x9, #0x6db6, lsl #48
00000000002098f8	mul	x3, x8, x9
00000000002098fc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000209900	ldp	x29, x30, [sp, #0x50]
0000000000209904	ldp	x20, x19, [sp, #0x40]
0000000000209908	ldp	x22, x21, [sp, #0x30]
000000000020990c	ldp	x24, x23, [sp, #0x20]
0000000000209910	add	sp, sp, #0x60
0000000000209914	ret
```

### `UndoSettingsCommand::~UndoSettingsCommand()`

- **符号原名**：`__ZN19UndoSettingsCommandD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000209564	sub	sp, sp, #0x30
0000000000209568	stp	x20, x19, [sp, #0x10]
000000000020956c	stp	x29, x30, [sp, #0x20]
0000000000209570	add	x29, sp, #0x20
0000000000209574	mov	x19, x0
0000000000209578	adrp	x8, 1162 ; 0x693000
000000000020957c	add	x8, x8, #0xd28
0000000000209580	str	x8, [x0]
0000000000209584	ldr	x0, [x0, #0x58]
0000000000209588	cbz	x0, 0x209598
000000000020958c	ldr	x8, [x0]
0000000000209590	ldr	x8, [x8, #0x8]
0000000000209594	blr	x8
0000000000209598	add	x8, x19, #0x88
000000000020959c	str	x8, [sp, #0x8]
00000000002095a0	add	x0, sp, #0x8
00000000002095a4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002095a8	add	x0, x19, #0x20
00000000002095ac	ldr	x1, [x19, #0x28]
00000000002095b0	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002095b4	mov	x0, x19
00000000002095b8	ldp	x29, x30, [sp, #0x20]
00000000002095bc	ldp	x20, x19, [sp, #0x10]
00000000002095c0	add	sp, sp, #0x30
00000000002095c4	ret
```

### `UndoSettingsCommand::~UndoSettingsCommand()`

- **符号原名**：`__ZN19UndoSettingsCommandD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002095d0	stp	x29, x30, [sp, #-0x10]!
00000000002095d4	mov	x29, sp
00000000002095d8	bl	__ZN19UndoSettingsCommandD2Ev
00000000002095dc	ldp	x29, x30, [sp], #0x10
00000000002095e0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


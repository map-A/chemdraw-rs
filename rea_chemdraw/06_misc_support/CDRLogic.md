# 类反汇编规范：`CDRLogic`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDRLogic::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 146 | Complex |
| `CDRLogic::WriteCDX(CdSelection const&, int&) const` | 42 | Complex |
| `CDRLogic::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const` | 69 | Complex |
| `CDRLogic::CDRLogic(Page*)` | 14 | Medium |
| `CDRLogic::CDRLogic(Page*)` | 14 | Medium |
| `CDRLogic::Update()` | 206 | Complex |
| `CDRLogic::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDRLogic::FinalizeRemovalFromPage()` | 30 | Medium |
| `CDRLogic::~CDRLogic()` | 18 | Medium |
| `CDRLogic::~CDRLogic()` | 19 | Medium |
| `CDRLogic::IsRLogic() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDRLogic::Update()`

- **符号原名**：`__ZN8CDRLogic6UpdateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：206 行

```asm
00000000004a0800	sub	sp, sp, #0x1b0
00000000004a0804	stp	x28, x27, [sp, #0x160]
00000000004a0808	stp	x24, x23, [sp, #0x170]
00000000004a080c	stp	x22, x21, [sp, #0x180]
00000000004a0810	stp	x20, x19, [sp, #0x190]
00000000004a0814	stp	x29, x30, [sp, #0x1a0]
00000000004a0818	add	x29, sp, #0x1a0
00000000004a081c	ldr	x9, [x0, #0x210]
00000000004a0820	ldr	x8, [x0, #0x218]
00000000004a0824	cmp	x9, x8
00000000004a0828	b.eq	0x4a0aa8
00000000004a082c	mov	x19, x0
00000000004a0830	add	x20, x0, #0x210
00000000004a0834	sub	x10, x29, #0x58
00000000004a0838	add	x23, x10, #0x8
00000000004a083c	stp	xzr, xzr, [x29, #-0x50]
00000000004a0840	stur	x23, [x29, #-0x58]
00000000004a0844	add	x21, x9, #0x30
00000000004a0848	adrp	x22, 474 ; 0x67a000
00000000004a084c	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a0850	mov	w24, #0x1
00000000004a0854	ldrsb	w9, [x21, #0x17]
00000000004a0858	tbnz	w9, #0x1f, 0x4a0868
00000000004a085c	and	x9, x9, #0xff
00000000004a0860	cbnz	x9, 0x4a0870
00000000004a0864	b	0x4a0894
00000000004a0868	ldr	x9, [x21, #0x8]
00000000004a086c	cbz	x9, 0x4a0894
00000000004a0870	str	x21, [sp, #0x40]
00000000004a0874	sub	x0, x29, #0x58
00000000004a0878	add	x3, sp, #0x40
00000000004a087c	add	x4, sp, #0x18
00000000004a0880	mov	x1, x21
00000000004a0884	mov	x2, x22
00000000004a0888	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004a088c	strb	w24, [x0, #0x38]
00000000004a0890	ldr	x8, [x19, #0x218]
00000000004a0894	add	x9, x21, #0x20
00000000004a0898	add	x21, x21, #0x50
00000000004a089c	cmp	x9, x8
00000000004a08a0	b.ne	0x4a0854
00000000004a08a4	add	x0, sp, #0x40
00000000004a08a8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004a08ac	ldr	x21, [x19, #0x210]
00000000004a08b0	ldr	x8, [x19, #0x218]
00000000004a08b4	cmp	x21, x8
00000000004a08b8	b.eq	0x4a0944
00000000004a08bc	add	x22, sp, #0x18
00000000004a08c0	sub	x0, x29, #0x58
00000000004a08c4	mov	x1, x21
00000000004a08c8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000004a08cc	cmp	x23, x0
00000000004a08d0	b.eq	0x4a08f0
00000000004a08d4	ldrsb	w8, [x21, #0x47]
00000000004a08d8	tbnz	w8, #0x1f, 0x4a08e8
00000000004a08dc	and	x8, x8, #0xff
00000000004a08e0	cbnz	x8, 0x4a08f0
00000000004a08e4	b	0x4a0934
00000000004a08e8	ldr	x8, [x21, #0x38]
00000000004a08ec	cbz	x8, 0x4a0934
00000000004a08f0	add	x8, sp, #0x18
00000000004a08f4	mov	x0, x21
00000000004a08f8	mov	w1, #0x1
00000000004a08fc	mov	x2, x20
00000000004a0900	bl	__Z15GetRLogicStringRK10RLogicItembRKNSt3__16vectorIS_NS2_9allocatorIS_EEEE
00000000004a0904	ldrb	w8, [sp, #0x2f]
00000000004a0908	sxtb	w9, w8
00000000004a090c	ldp	x10, x11, [sp, #0x18]
00000000004a0910	cmp	w9, #0x0
00000000004a0914	csel	x1, x10, x22, lt
00000000004a0918	csel	x2, x11, x8, lt
00000000004a091c	add	x0, sp, #0x40
00000000004a0920	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004a0924	ldrsb	w8, [sp, #0x2f]
00000000004a0928	tbz	w8, #0x1f, 0x4a0934
00000000004a092c	ldr	x0, [sp, #0x18]
00000000004a0930	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a0934	add	x21, x21, #0x50
00000000004a0938	ldr	x8, [x19, #0x218]
00000000004a093c	cmp	x21, x8
00000000004a0940	b.ne	0x4a08c0
00000000004a0944	str	wzr, [sp, #0x18]
00000000004a0948	str	xzr, [sp, #0x20]
00000000004a094c	strb	wzr, [sp, #0x28]
00000000004a0950	add	x8, sp, #0x18
00000000004a0954	add	x20, x8, #0x14
00000000004a0958	mov	x0, x20
00000000004a095c	mov	w1, #0x3
00000000004a0960	bl	__ZN7CDColorC1E11ColorMethod
00000000004a0964	strh	wzr, [sp, #0x18]
00000000004a0968	ldr	x0, [x19, #0x70]
00000000004a096c	mov	w1, #0x81b
00000000004a0970	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000004a0974	bl	__ZNK9CDVariant5AsIntEv
00000000004a0978	strh	w0, [sp, #0x1a]
00000000004a097c	strb	wzr, [sp, #0x28]
00000000004a0980	ldr	x0, [x19, #0x70]
00000000004a0984	mov	w1, #0x81d
00000000004a0988	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000004a098c	bl	__ZNK9CDVariant8AsDoubleEv
00000000004a0990	str	d0, [sp, #0x20]
00000000004a0994	ldr	x8, [x19, #0x70]
00000000004a0998	ldr	x0, [x8, #0x8]
00000000004a099c	mov	x8, sp
00000000004a09a0	bl	__ZNK12DocumentBase18GetForegroundColorEv
00000000004a09a4	ldr	q0, [sp]
00000000004a09a8	str	q0, [x20]
00000000004a09ac	ldr	x21, [x19, #0x108]
00000000004a09b0	str	x21, [x19, #0x110]
00000000004a09b4	ldr	x8, [x19, #0x118]
00000000004a09b8	cmp	x21, x8
00000000004a09bc	b.eq	0x4a09e8
00000000004a09c0	ldur	q0, [sp, #0x18]
00000000004a09c4	ldrb	w8, [sp, #0x28]
00000000004a09c8	strb	w8, [x21, #0x10]
00000000004a09cc	str	q0, [x21]
00000000004a09d0	add	x0, x21, #0x14
00000000004a09d4	mov	x1, x20
00000000004a09d8	bl	__ZN7CDColorC1ERKS_
00000000004a09dc	add	x8, x21, #0x28
00000000004a09e0	str	x8, [x19, #0x110]
00000000004a09e4	b	0x4a09f4
00000000004a09e8	add	x0, x19, #0x108
00000000004a09ec	add	x1, sp, #0x18
00000000004a09f0	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000004a09f4	add	x8, sp, #0x40
00000000004a09f8	add	x20, x8, #0x8
00000000004a09fc	mov	x8, sp
00000000004a0a00	mov	x0, x20
00000000004a0a04	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004a0a08	ldr	x8, [x19]
00000000004a0a0c	ldr	x8, [x8, #0x480]
00000000004a0a10	mov	x1, sp
00000000004a0a14	mov	x0, x19
00000000004a0a18	mov	w2, #0x0
00000000004a0a1c	blr	x8
00000000004a0a20	ldrsb	w8, [sp, #0x17]
00000000004a0a24	tbz	w8, #0x1f, 0x4a0a30
00000000004a0a28	ldr	x0, [sp]
00000000004a0a2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a0a30	ldr	x8, [x19]
00000000004a0a34	ldr	x8, [x8, #0xb0]
00000000004a0a38	mov	x0, x19
00000000004a0a3c	blr	x8
00000000004a0a40	adrp	x19, 474 ; 0x67a000
00000000004a0a44	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004a0a48	ldr	x8, [x19]
00000000004a0a4c	str	x8, [sp, #0x40]
00000000004a0a50	ldr	x9, [x19, #0x18]
00000000004a0a54	ldur	x8, [x8, #-0x18]
00000000004a0a58	add	x21, sp, #0x40
00000000004a0a5c	str	x9, [x21, x8]
00000000004a0a60	adrp	x8, 474 ; 0x67a000
00000000004a0a64	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004a0a68	add	x8, x8, #0x10
00000000004a0a6c	str	x8, [sp, #0x48]
00000000004a0a70	ldrsb	w8, [sp, #0x9f]
00000000004a0a74	tbz	w8, #0x1f, 0x4a0a80
00000000004a0a78	ldr	x0, [sp, #0x88]
00000000004a0a7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a0a80	mov	x0, x20
00000000004a0a84	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000004a0a88	add	x1, x19, #0x8
00000000004a0a8c	add	x0, sp, #0x40
00000000004a0a90	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000004a0a94	add	x0, x21, #0x70
00000000004a0a98	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000004a0a9c	ldur	x1, [x29, #-0x50]
00000000004a0aa0	sub	x0, x29, #0x58
00000000004a0aa4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004a0aa8	ldp	x29, x30, [sp, #0x1a0]
00000000004a0aac	ldp	x20, x19, [sp, #0x190]
00000000004a0ab0	ldp	x22, x21, [sp, #0x180]
00000000004a0ab4	ldp	x24, x23, [sp, #0x170]
00000000004a0ab8	ldp	x28, x27, [sp, #0x160]
00000000004a0abc	add	sp, sp, #0x1b0
00000000004a0ac0	ret
00000000004a0ac4	mov	x20, x0
00000000004a0ac8	str	x21, [x19, #0x110]
00000000004a0acc	b	0x4a0b14
00000000004a0ad0	mov	x20, x0
00000000004a0ad4	ldrsb	w8, [sp, #0x17]
00000000004a0ad8	tbz	w8, #0x1f, 0x4a0b14
00000000004a0adc	ldr	x0, [sp]
00000000004a0ae0	b	0x4a0b04
00000000004a0ae4	b	0x4a0b10
00000000004a0ae8	b	0x4a0b10
00000000004a0aec	b	0x4a0b20
00000000004a0af0	b	0x4a0b10
00000000004a0af4	mov	x20, x0
00000000004a0af8	ldrsb	w8, [sp, #0x2f]
00000000004a0afc	tbz	w8, #0x1f, 0x4a0b14
00000000004a0b00	ldr	x0, [sp, #0x18]
00000000004a0b04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a0b08	b	0x4a0b14
00000000004a0b0c	b	0x4a0b10
00000000004a0b10	mov	x20, x0
00000000004a0b14	add	x0, sp, #0x40
00000000004a0b18	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000004a0b1c	b	0x4a0b24
00000000004a0b20	mov	x20, x0
00000000004a0b24	ldur	x1, [x29, #-0x50]
00000000004a0b28	sub	x0, x29, #0x58
00000000004a0b2c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004a0b30	mov	x0, x20
00000000004a0b34	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDRLogic::ReadCDX(CDXGraphicObject const*, FontConversionTable&)`

- **符号原名**：`__ZN8CDRLogic7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：146 行

```asm
0000000000403e08	sub	sp, sp, #0xd0
0000000000403e0c	stp	x26, x25, [sp, #0x80]
0000000000403e10	stp	x24, x23, [sp, #0x90]
0000000000403e14	stp	x22, x21, [sp, #0xa0]
0000000000403e18	stp	x20, x19, [sp, #0xb0]
0000000000403e1c	stp	x29, x30, [sp, #0xc0]
0000000000403e20	add	x29, sp, #0xc0
0000000000403e24	cbz	x1, 0x403fe0
0000000000403e28	mov	x19, x0
0000000000403e2c	adrp	x8, 631 ; 0x67a000
0000000000403e30	ldr	x8, [x8, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
0000000000403e34	adrp	x2, 631 ; 0x67a000
0000000000403e38	ldr	x2, [x2, #0x8f0] ; literal pool symbol address: __ZTI9CDXRLogic
0000000000403e3c	mov	x0, x1
0000000000403e40	mov	x1, x8
0000000000403e44	mov	x3, #0x0
0000000000403e48	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000403e4c	cbz	x0, 0x403fe0
0000000000403e50	mov	w1, #0x802a
0000000000403e54	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000403e58	stp	xzr, xzr, [x29, #-0x58]
0000000000403e5c	stur	xzr, [x29, #-0x48]
0000000000403e60	cmp	x0, x1
0000000000403e64	b.eq	0x403f60
0000000000403e68	mov	x22, x0
0000000000403e6c	mov	x20, x1
0000000000403e70	sub	x8, x29, #0x58
0000000000403e74	add	x21, x8, #0x10
0000000000403e78	adrp	x23, 631 ; 0x67a000
0000000000403e7c	ldr	x23, [x23, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000403e80	adrp	x24, 631 ; 0x67a000
0000000000403e84	ldr	x24, [x24, #0x7c8] ; literal pool symbol address: __ZTI13CDXRLogicItem
0000000000403e88	ldr	x0, [x22, #0x28]
0000000000403e8c	cbz	x0, 0x403f20
0000000000403e90	mov	x1, x23
0000000000403e94	mov	x2, x24
0000000000403e98	mov	x3, #0x0
0000000000403e9c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000403ea0	cbz	x0, 0x403f20
0000000000403ea4	add	x1, x0, #0x150
0000000000403ea8	add	x2, x0, #0x138
0000000000403eac	add	x3, x0, #0x168
0000000000403eb0	ldrb	w4, [x0, #0x180]
0000000000403eb4	add	x0, sp, #0x18
0000000000403eb8	bl	__ZN10RLogicItemC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_b
0000000000403ebc	ldp	x25, x8, [x29, #-0x50]
0000000000403ec0	cmp	x25, x8
0000000000403ec4	b.eq	0x403ee4
0000000000403ec8	add	x2, sp, #0x18
0000000000403ecc	mov	x0, x21
0000000000403ed0	mov	x1, x25
0000000000403ed4	bl	__ZNSt3__19allocatorI10RLogicItemE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
0000000000403ed8	add	x8, x25, #0x50
0000000000403edc	stur	x8, [x29, #-0x50]
0000000000403ee0	b	0x403ef0
0000000000403ee4	sub	x0, x29, #0x58
0000000000403ee8	add	x1, sp, #0x18
0000000000403eec	bl	__ZNSt3__16vectorI10RLogicItemNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000403ef0	ldrsb	w8, [sp, #0x5f]
0000000000403ef4	tbz	w8, #0x1f, 0x403f00
0000000000403ef8	ldr	x0, [sp, #0x48]
0000000000403efc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000403f00	ldrsb	w8, [sp, #0x47]
0000000000403f04	tbz	w8, #0x1f, 0x403f10
0000000000403f08	ldr	x0, [sp, #0x30]
0000000000403f0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000403f10	ldrsb	w8, [sp, #0x2f]
0000000000403f14	tbz	w8, #0x1f, 0x403f20
0000000000403f18	ldr	x0, [sp, #0x18]
0000000000403f1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000403f20	ldr	x9, [x22, #0x8]
0000000000403f24	cbz	x9, 0x403f38
0000000000403f28	mov	x8, x9
0000000000403f2c	ldr	x9, [x9]
0000000000403f30	cbnz	x9, 0x403f28
0000000000403f34	b	0x403f4c
0000000000403f38	ldr	x8, [x22, #0x10]
0000000000403f3c	ldr	x9, [x8]
0000000000403f40	cmp	x9, x22
0000000000403f44	mov	x22, x8
0000000000403f48	b.ne	0x403f38
0000000000403f4c	mov	x22, x8
0000000000403f50	cmp	x8, x20
0000000000403f54	b.ne	0x403e88
0000000000403f58	ldp	x1, x2, [x29, #-0x58]
0000000000403f5c	b	0x403f68
0000000000403f60	mov	x2, #0x0
0000000000403f64	mov	x1, #0x0
0000000000403f68	stp	xzr, xzr, [sp]
0000000000403f6c	str	xzr, [sp, #0x10]
0000000000403f70	sub	x8, x2, x1
0000000000403f74	asr	x8, x8, #4
0000000000403f78	mov	x9, #-0x3333333333333334
0000000000403f7c	movk	x9, #0xcccd
0000000000403f80	mul	x3, x8, x9
0000000000403f84	mov	x20, sp
0000000000403f88	mov	x0, sp
0000000000403f8c	bl	__ZNSt3__16vectorI10RLogicItemNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000403f90	add	x0, x19, #0x210
0000000000403f94	cmp	x0, x20
0000000000403f98	b.eq	0x403fb8
0000000000403f9c	ldp	x1, x2, [sp]
0000000000403fa0	sub	x8, x2, x1
0000000000403fa4	asr	x8, x8, #4
0000000000403fa8	mov	x9, #-0x3333333333333334
0000000000403fac	movk	x9, #0xcccd
0000000000403fb0	mul	x3, x8, x9
0000000000403fb4	bl	__ZNSt3__16vectorI10RLogicItemNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000403fb8	mov	x8, sp
0000000000403fbc	str	x8, [sp, #0x18]
0000000000403fc0	add	x0, sp, #0x18
0000000000403fc4	bl	__ZNSt3__16vectorI10RLogicItemNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000403fc8	mov	x0, x19
0000000000403fcc	bl	__ZN8CDRLogic6UpdateEv
0000000000403fd0	sub	x8, x29, #0x58
0000000000403fd4	str	x8, [sp, #0x18]
0000000000403fd8	add	x0, sp, #0x18
0000000000403fdc	bl	__ZNSt3__16vectorI10RLogicItemNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000403fe0	ldp	x29, x30, [sp, #0xc0]
0000000000403fe4	ldp	x20, x19, [sp, #0xb0]
0000000000403fe8	ldp	x22, x21, [sp, #0xa0]
0000000000403fec	ldp	x24, x23, [sp, #0x90]
0000000000403ff0	ldp	x26, x25, [sp, #0x80]
0000000000403ff4	add	sp, sp, #0xd0
0000000000403ff8	ret
0000000000403ffc	mov	x19, x0
0000000000404000	mov	x8, sp
0000000000404004	str	x8, [sp, #0x18]
0000000000404008	add	x0, sp, #0x18
000000000040400c	bl	__ZNSt3__16vectorI10RLogicItemNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000404010	b	0x404038
0000000000404014	b	0x404034
0000000000404018	mov	x19, x0
000000000040401c	b	0x404028
0000000000404020	mov	x19, x0
0000000000404024	stur	x25, [x29, #-0x50]
0000000000404028	add	x0, sp, #0x18
000000000040402c	bl	__ZN10RLogicItemD1Ev
0000000000404030	b	0x404038
0000000000404034	mov	x19, x0
0000000000404038	sub	x8, x29, #0x58
000000000040403c	str	x8, [sp, #0x18]
0000000000404040	add	x0, sp, #0x18
0000000000404044	bl	__ZNSt3__16vectorI10RLogicItemNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000404048	mov	x0, x19
000000000040404c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDRLogic::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const`

- **符号原名**：`__ZNK8CDRLogic8WriteCDXERK11CdSelectionRiP16CDXGraphicObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
0000000000404e78	stp	x24, x23, [sp, #-0x40]!
0000000000404e7c	stp	x22, x21, [sp, #0x10]
0000000000404e80	stp	x20, x19, [sp, #0x20]
0000000000404e84	stp	x29, x30, [sp, #0x30]
0000000000404e88	add	x29, sp, #0x30
0000000000404e8c	mov	x19, x2
0000000000404e90	mov	x21, x1
0000000000404e94	mov	x20, x0
0000000000404e98	cbz	x3, 0x404f38
0000000000404e9c	adrp	x1, 630 ; 0x67a000
0000000000404ea0	ldr	x1, [x1, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
0000000000404ea4	adrp	x2, 630 ; 0x67a000
0000000000404ea8	ldr	x2, [x2, #0x8f0] ; literal pool symbol address: __ZTI9CDXRLogic
0000000000404eac	mov	x0, x3
0000000000404eb0	mov	x3, #0x0
0000000000404eb4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000404eb8	mov	x22, x0
0000000000404ebc	cbz	x0, 0x404f3c
0000000000404ec0	ldr	x24, [x20, #0x210]
0000000000404ec4	ldr	x8, [x20, #0x218]
0000000000404ec8	cmp	x24, x8
0000000000404ecc	b.eq	0x404f3c
0000000000404ed0	mov	w0, #0x188
0000000000404ed4	bl	0x5759bc ; symbol stub for: __Znwm
0000000000404ed8	mov	x23, x0
0000000000404edc	ldr	w8, [x19]
0000000000404ee0	add	w1, w8, #0x1
0000000000404ee4	str	w1, [x19]
0000000000404ee8	bl	0x573904 ; symbol stub for: __ZN13CDXRLogicItemC1Ei
0000000000404eec	add	x0, x23, #0x150
0000000000404ef0	mov	x1, x24
0000000000404ef4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000404ef8	add	x0, x23, #0x138
0000000000404efc	add	x24, x24, #0x18
0000000000404f00	mov	x1, x24
0000000000404f04	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000404f08	add	x0, x23, #0x168
0000000000404f0c	add	x24, x24, #0x18
0000000000404f10	mov	x1, x24
0000000000404f14	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000404f18	ldrb	w8, [x24, #0x18]
0000000000404f1c	strb	w8, [x23, #0x180]
0000000000404f20	mov	x0, x22
0000000000404f24	mov	x1, x23
0000000000404f28	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
0000000000404f2c	ldr	x8, [x20, #0x218]
0000000000404f30	add	x24, x24, #0x20
0000000000404f34	b	0x404ec8
0000000000404f38	mov	x22, #0x0
0000000000404f3c	mov	x0, x21
0000000000404f40	mov	x1, x19
0000000000404f44	mov	x2, x20
0000000000404f48	mov	x3, x22
0000000000404f4c	ldp	x29, x30, [sp, #0x30]
0000000000404f50	ldp	x20, x19, [sp, #0x20]
0000000000404f54	ldp	x22, x21, [sp, #0x10]
0000000000404f58	ldp	x24, x23, [sp], #0x40
0000000000404f5c	b	__Z13WriteCDXTitleRK11CdSelectionRiPK6CDTextP7CDXText
0000000000404f60	mov	x19, x0
0000000000404f64	mov	x0, x23
0000000000404f68	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000404f6c	b	0x404f84
0000000000404f70	mov	x19, x0
0000000000404f74	ldr	x8, [x23]
0000000000404f78	ldr	x8, [x8, #0x48]
0000000000404f7c	mov	x0, x23
0000000000404f80	blr	x8
0000000000404f84	mov	x0, x19
0000000000404f88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDRLogic::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK8CDRLogic8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000004040a0	stp	x22, x21, [sp, #-0x30]!
00000000004040a4	stp	x20, x19, [sp, #0x10]
00000000004040a8	stp	x29, x30, [sp, #0x20]
00000000004040ac	add	x29, sp, #0x20
00000000004040b0	mov	x20, x2
00000000004040b4	mov	x22, x1
00000000004040b8	mov	x21, x0
00000000004040bc	mov	w0, #0x1b8
00000000004040c0	bl	0x5759bc ; symbol stub for: __Znwm
00000000004040c4	mov	x19, x0
00000000004040c8	ldr	w8, [x20]
00000000004040cc	add	w1, w8, #0x1
00000000004040d0	str	w1, [x20]
00000000004040d4	bl	0x574918 ; symbol stub for: __ZN9CDXRLogicC1Ei
00000000004040d8	ldr	x8, [x21]
00000000004040dc	ldr	x8, [x8, #0x340]
00000000004040e0	mov	x0, x21
00000000004040e4	mov	x1, x22
00000000004040e8	mov	x2, x20
00000000004040ec	mov	x3, x19
00000000004040f0	blr	x8
00000000004040f4	mov	x0, x22
00000000004040f8	mov	x1, x20
00000000004040fc	mov	x2, x21
0000000000404100	mov	x3, x19
0000000000404104	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
0000000000404108	mov	x0, x19
000000000040410c	ldp	x29, x30, [sp, #0x20]
0000000000404110	ldp	x20, x19, [sp, #0x10]
0000000000404114	ldp	x22, x21, [sp], #0x30
0000000000404118	ret
000000000040411c	mov	x20, x0
0000000000404120	mov	x0, x19
0000000000404124	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000404128	b	0x404140
000000000040412c	mov	x20, x0
0000000000404130	ldr	x8, [x19]
0000000000404134	ldr	x8, [x8, #0x48]
0000000000404138	mov	x0, x19
000000000040413c	blr	x8
0000000000404140	mov	x0, x20
0000000000404144	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDRLogic::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN8CDRLogic23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000004a0b48	stp	x22, x21, [sp, #-0x30]!
00000000004a0b4c	stp	x20, x19, [sp, #0x10]
00000000004a0b50	stp	x29, x30, [sp, #0x20]
00000000004a0b54	add	x29, sp, #0x20
00000000004a0b58	ldr	x21, [x0, #0x70]
00000000004a0b5c	ldr	x19, [x21, #0x270]
00000000004a0b60	ldr	x8, [x21, #0x278]
00000000004a0b64	cmp	x19, x8
00000000004a0b68	b.eq	0x4a0b88
00000000004a0b6c	ldr	x9, [x19]
00000000004a0b70	cmp	x9, x0
00000000004a0b74	b.eq	0x4a0b88
00000000004a0b78	add	x19, x19, #0x8
00000000004a0b7c	cmp	x19, x8
00000000004a0b80	b.ne	0x4a0b6c
00000000004a0b84	mov	x19, x8
00000000004a0b88	cmp	x19, x8
00000000004a0b8c	b.eq	0x4a0bb0
00000000004a0b90	add	x1, x19, #0x8
00000000004a0b94	subs	x20, x8, x1
00000000004a0b98	b.eq	0x4a0ba8
00000000004a0b9c	mov	x0, x19
00000000004a0ba0	mov	x2, x20
00000000004a0ba4	bl	0x575e9c ; symbol stub for: _memmove
00000000004a0ba8	add	x8, x19, x20
00000000004a0bac	str	x8, [x21, #0x278]
00000000004a0bb0	ldp	x29, x30, [sp, #0x20]
00000000004a0bb4	ldp	x20, x19, [sp, #0x10]
00000000004a0bb8	ldp	x22, x21, [sp], #0x30
00000000004a0bbc	ret
```

### `CDRLogic::~CDRLogic()`

- **符号原名**：`__ZN8CDRLogicD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000004a0c08	sub	sp, sp, #0x30
00000000004a0c0c	stp	x20, x19, [sp, #0x10]
00000000004a0c10	stp	x29, x30, [sp, #0x20]
00000000004a0c14	add	x29, sp, #0x20
00000000004a0c18	mov	x19, x0
00000000004a0c1c	adrp	x8, 522 ; 0x6aa000
00000000004a0c20	add	x8, x8, #0x990
00000000004a0c24	str	x8, [x0]
00000000004a0c28	add	x8, x0, #0x210
00000000004a0c2c	str	x8, [sp, #0x8]
00000000004a0c30	add	x0, sp, #0x8
00000000004a0c34	bl	__ZNSt3__16vectorI10RLogicItemNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004a0c38	mov	x0, x19
00000000004a0c3c	bl	__ZN6CDTextD2Ev
00000000004a0c40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a0c44	ldp	x29, x30, [sp, #0x20]
00000000004a0c48	ldp	x20, x19, [sp, #0x10]
00000000004a0c4c	add	sp, sp, #0x30
00000000004a0c50	ret
```

### `CDRLogic::~CDRLogic()`

- **符号原名**：`__ZN8CDRLogicD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000004a0bc0	sub	sp, sp, #0x30
00000000004a0bc4	stp	x20, x19, [sp, #0x10]
00000000004a0bc8	stp	x29, x30, [sp, #0x20]
00000000004a0bcc	add	x29, sp, #0x20
00000000004a0bd0	mov	x19, x0
00000000004a0bd4	adrp	x8, 522 ; 0x6aa000
00000000004a0bd8	add	x8, x8, #0x990
00000000004a0bdc	str	x8, [x0]
00000000004a0be0	add	x8, x0, #0x210
00000000004a0be4	str	x8, [sp, #0x8]
00000000004a0be8	add	x0, sp, #0x8
00000000004a0bec	bl	__ZNSt3__16vectorI10RLogicItemNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004a0bf0	mov	x0, x19
00000000004a0bf4	bl	__ZN6CDTextD2Ev
00000000004a0bf8	ldp	x29, x30, [sp, #0x20]
00000000004a0bfc	ldp	x20, x19, [sp, #0x10]
00000000004a0c00	add	sp, sp, #0x30
00000000004a0c04	ret
```

### `CDRLogic::CDRLogic(Page*)`

- **符号原名**：`__ZN8CDRLogicC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000004a0790	stp	x29, x30, [sp, #-0x10]!
00000000004a0794	mov	x29, sp
00000000004a0798	mov	x2, #0x0
00000000004a079c	mov	w3, #0x1
00000000004a07a0	bl	__ZN6CDTextC2EP4PagePKS_b
00000000004a07a4	adrp	x8, 522 ; 0x6aa000
00000000004a07a8	add	x8, x8, #0x990
00000000004a07ac	str	x8, [x0]
00000000004a07b0	str	xzr, [x0, #0x210]
00000000004a07b4	str	xzr, [x0, #0x220]
00000000004a07b8	str	xzr, [x0, #0x218]
00000000004a07bc	strb	wzr, [x0, #0x1a9]
00000000004a07c0	ldp	x29, x30, [sp], #0x10
00000000004a07c4	ret
```

### `CDRLogic::CDRLogic(Page*)`

- **符号原名**：`__ZN8CDRLogicC1EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000004a07c8	stp	x29, x30, [sp, #-0x10]!
00000000004a07cc	mov	x29, sp
00000000004a07d0	mov	x2, #0x0
00000000004a07d4	mov	w3, #0x1
00000000004a07d8	bl	__ZN6CDTextC2EP4PagePKS_b
00000000004a07dc	adrp	x8, 522 ; 0x6aa000
00000000004a07e0	add	x8, x8, #0x990
00000000004a07e4	str	x8, [x0]
00000000004a07e8	str	xzr, [x0, #0x210]
00000000004a07ec	str	xzr, [x0, #0x220]
00000000004a07f0	str	xzr, [x0, #0x218]
00000000004a07f4	strb	wzr, [x0, #0x1a9]
00000000004a07f8	ldp	x29, x30, [sp], #0x10
00000000004a07fc	ret
```


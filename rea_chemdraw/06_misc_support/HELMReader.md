# 类反汇编规范：`HELMReader`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HELMReader::HELMReader(Page&)` | 12 | Medium |
| `HELMReader::HELMReader(Page&)` | 12 | Medium |
| `HELMReader::ReadHELM(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 173 | Complex |
| `HELMReader::AddSequencesIntoPage()` | 725 | Complex |
| `HELMReader::AddConnectionsBetweenSequences(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CDAtom*, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, CDAtom*>>>&)` | 219 | Complex |
| `HELMReader::RelocateNewObjects()` | 102 | Complex |
| `HELMReader::ReadHELM(std::__1::basic_istream<char, std::__1::char_traits<char>> const&)` | 126 | Complex |
| `HELMReader::GetNumOfNewImportedMonomer() const` | 2 | Trivial/Inline |
| `HELMReader::GetBiomolecule()` | 7 | Medium |
| `HELMReader::ExpandInlineChemMonomers()` | 187 | Complex |
| `HELMReader::ProcessBlobMonomer(cceMonomer&)` | 163 | Complex |
| `HELMReader::ProcessInlineMonomer(cceMonomer&)` | 214 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HELMReader::AddSequencesIntoPage()`

- **符号原名**：`__ZN10HELMReader20AddSequencesIntoPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：725 行

```asm
00000000004bcbd8	stp	d9, d8, [sp, #-0x70]!
00000000004bcbdc	stp	x28, x27, [sp, #0x10]
00000000004bcbe0	stp	x26, x25, [sp, #0x20]
00000000004bcbe4	stp	x24, x23, [sp, #0x30]
00000000004bcbe8	stp	x22, x21, [sp, #0x40]
00000000004bcbec	stp	x20, x19, [sp, #0x50]
00000000004bcbf0	stp	x29, x30, [sp, #0x60]
00000000004bcbf4	add	x29, sp, #0x60
00000000004bcbf8	sub	sp, sp, #0x310
00000000004bcbfc	mov	x20, x0
00000000004bcc00	str	xzr, [x8, #0x10]
00000000004bcc04	mov	x9, x8
00000000004bcc08	str	xzr, [x9, #0x8]!
00000000004bcc0c	str	x8, [sp, #0x58]
00000000004bcc10	str	x9, [x8]
00000000004bcc14	ldr	x0, [x0, #0x180]
00000000004bcc18	sub	x8, x29, #0xb0
00000000004bcc1c	bl	__ZNK4Page21FindInterestingCenterEv
00000000004bcc20	bl	__Z18GetContextMenuPagev
00000000004bcc24	cbz	x0, 0x4bcc3c
00000000004bcc28	bl	__Z20GetContextClickPointv
00000000004bcc2c	ldr	q0, [x0]
00000000004bcc30	stur	q0, [x29, #-0xb0]
00000000004bcc34	ldr	d0, [x0, #0x10]
00000000004bcc38	stur	d0, [x29, #-0xa0]
00000000004bcc3c	ldr	x1, [x20, #0x188]
00000000004bcc40	sub	x19, x29, #0xe0
00000000004bcc44	sub	x0, x29, #0xe0
00000000004bcc48	bl	__ZN41cceBioMoleculePolymerParseOrderEnumeratorC2ER14cceBioMolecule
00000000004bcc4c	add	x24, x19, #0x18
00000000004bcc50	ldur	x8, [x29, #-0xb8]
00000000004bcc54	cmp	x8, x24
00000000004bcc58	b.eq	0x4bd4e4
00000000004bcc5c	add	x9, sp, #0x60
00000000004bcc60	add	x8, x9, #0x8
00000000004bcc64	str	x8, [sp, #0x20]
00000000004bcc68	add	x8, sp, #0x238
00000000004bcc6c	add	x26, x8, #0x10
00000000004bcc70	sub	x8, x29, #0x90
00000000004bcc74	add	x8, x8, #0x8
00000000004bcc78	str	x8, [sp, #0x8]
00000000004bcc7c	add	x8, x9, #0x10
00000000004bcc80	str	x8, [sp, #0x50]
00000000004bcc84	add	x25, x9, #0x18
00000000004bcc88	adrp	x8, 446 ; 0x67a000
00000000004bcc8c	ldr	x8, [x8, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004bcc90	ldr	x19, [x8]
00000000004bcc94	ldp	x10, x8, [x8, #0x40]
00000000004bcc98	stp	x8, x10, [sp, #0x40]
00000000004bcc9c	add	x8, x9, #0x80
00000000004bcca0	str	x8, [sp, #0x38]
00000000004bcca4	adrp	x8, 446 ; 0x67a000
00000000004bcca8	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004bccac	movi	d8, #0000000000000000
00000000004bccb0	add	x8, x8, #0x10
00000000004bccb4	str	x8, [sp, #0x30]
00000000004bccb8	stp	x24, x26, [sp, #0x10]
00000000004bccbc	stp	xzr, xzr, [x29, #-0xf8]
00000000004bccc0	stur	xzr, [x29, #-0xe8]
00000000004bccc4	sub	x0, x29, #0xe0
00000000004bccc8	sub	x1, x29, #0xf8
00000000004bcccc	sub	x2, x29, #0x100
00000000004bccd0	bl	__ZN41cceBioMoleculePolymerParseOrderEnumerator4NextERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERP10ccePolymer
00000000004bccd4	str	w0, [sp, #0x2c]
00000000004bccd8	ldr	w8, [sp, #0x2c]
00000000004bccdc	tbz	w8, #0x0, 0x4bd4bc
00000000004bcce0	sub	x1, x29, #0xb0
00000000004bcce4	mov	x0, x20
00000000004bcce8	bl	__ZN15SequenceHandler24SetSequenceStartPositionERKN2cs15PointTemplate3DIdEE
00000000004bccec	ldr	x8, [sp, #0x20]
00000000004bccf0	stp	xzr, xzr, [x8]
00000000004bccf4	str	x8, [sp, #0x60]
00000000004bccf8	add	x1, sp, #0x60
00000000004bccfc	mov	x0, x20
00000000004bcd00	bl	__ZN15SequenceHandler14SetActiveAtomsERKNSt3__13setIP6CDAtomNS0_4lessIS3_EENS0_9allocatorIS3_EEEE
00000000004bcd04	ldr	x1, [sp, #0x68]
00000000004bcd08	add	x0, sp, #0x60
00000000004bcd0c	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004bcd10	str	xzr, [sp, #0x268]
00000000004bcd14	mov	w8, #0x1
00000000004bcd18	str	x8, [sp, #0x260]
00000000004bcd1c	str	xzr, [sp, #0x258]
00000000004bcd20	str	xzr, [sp, #0x250]
00000000004bcd24	str	xzr, [sp, #0x240]
00000000004bcd28	str	xzr, [sp, #0x238]
00000000004bcd2c	str	xzr, [sp, #0x248]
00000000004bcd30	ldur	x1, [x29, #-0x100]
00000000004bcd34	add	x0, sp, #0x178
00000000004bcd38	mov	w2, #0x0
00000000004bcd3c	mov	w3, #0x0
00000000004bcd40	bl	0x574144 ; symbol stub for: __ZN27ccePolymerMonomerEnumeratorC1ERK10ccePolymerNS_19ccePMEAmbiguityTypeENS_27ccePMERepeatCountExpandTypeE
00000000004bcd44	add	x0, sp, #0x178
00000000004bcd48	add	x1, sp, #0x268
00000000004bcd4c	add	x2, sp, #0x258
00000000004bcd50	add	x3, sp, #0x250
00000000004bcd54	add	x4, sp, #0x260
00000000004bcd58	bl	0x574138 ; symbol stub for: __ZN27ccePolymerMonomerEnumerator4NextERmRP10cceMonomerS3_S0_
00000000004bcd5c	cmp	w0, #0x1
00000000004bcd60	b.eq	0x4bce38
00000000004bcd64	ldr	x22, [sp, #0x258]
00000000004bcd68	ldr	x21, [sp, #0x268]
00000000004bcd6c	ldr	x9, [sp, #0x240]
00000000004bcd70	ldr	x8, [sp, #0x248]
00000000004bcd74	cmp	x9, x8
00000000004bcd78	b.hs	0x4bcd8c
00000000004bcd7c	stp	x22, x21, [x9]
00000000004bcd80	add	x8, x9, #0x10
00000000004bcd84	str	x8, [sp, #0x240]
00000000004bcd88	b	0x4bcd44
00000000004bcd8c	ldr	x10, [sp, #0x238]
00000000004bcd90	sub	x9, x9, x10
00000000004bcd94	asr	x23, x9, #4
00000000004bcd98	add	x9, x23, #0x1
00000000004bcd9c	lsr	x11, x9, #60
00000000004bcda0	cbnz	x11, 0x4bd510
00000000004bcda4	sub	x8, x8, x10
00000000004bcda8	asr	x10, x8, #3
00000000004bcdac	cmp	x10, x9
00000000004bcdb0	csel	x9, x10, x9, hi
00000000004bcdb4	mov	x10, #0x7ffffffffffffff0
00000000004bcdb8	cmp	x8, x10
00000000004bcdbc	mov	x8, #0xfffffffffffffff
00000000004bcdc0	csel	x1, x9, x8, lo
00000000004bcdc4	cbz	x1, 0x4bcdd4
00000000004bcdc8	mov	x0, x26
00000000004bcdcc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIP10cceMonomermEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
00000000004bcdd0	b	0x4bcdd8
00000000004bcdd4	mov	x0, #0x0
00000000004bcdd8	add	x9, x0, x23, lsl #4
00000000004bcddc	stp	x22, x21, [x9]
00000000004bcde0	ldr	x8, [sp, #0x240]
00000000004bcde4	ldr	x11, [sp, #0x238]
00000000004bcde8	mov	x10, x9
00000000004bcdec	cmp	x8, x11
00000000004bcdf0	b.eq	0x4bce14
00000000004bcdf4	ldur	q0, [x8, #-0x10]
00000000004bcdf8	stur	q0, [x10, #-0x10]
00000000004bcdfc	sub	x10, x10, #0x10
00000000004bce00	sub	x12, x8, #0x10
00000000004bce04	mov	x8, x12
00000000004bce08	cmp	x12, x11
00000000004bce0c	b.ne	0x4bcdf4
00000000004bce10	ldr	x8, [sp, #0x238]
00000000004bce14	add	x11, x0, x1, lsl #4
00000000004bce18	add	x9, x9, #0x10
00000000004bce1c	str	x10, [sp, #0x238]
00000000004bce20	str	x9, [sp, #0x240]
00000000004bce24	str	x11, [sp, #0x248]
00000000004bce28	cbz	x8, 0x4bcd44
00000000004bce2c	mov	x0, x8
00000000004bce30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bce34	b	0x4bcd44
00000000004bce38	ldr	x8, [sp, #0x240]
00000000004bce3c	ldr	x24, [sp, #0x238]
00000000004bce40	cmp	x8, x24
00000000004bce44	b.eq	0x4bd0ec
00000000004bce48	mov	x27, #0x0
00000000004bce4c	mov	x26, #0x0
00000000004bce50	mov	x23, #0x0
00000000004bce54	mov	x21, #0x0
00000000004bce58	ldr	x0, [x24, x27]
00000000004bce5c	str	x0, [sp, #0x258]
00000000004bce60	bl	__ZN14MonomerHandler21GetMonomerPolymerTypeERK10cceMonomer
00000000004bce64	cmp	w0, #0x20
00000000004bce68	b.ne	0x4bce78
00000000004bce6c	ldr	x1, [sp, #0x258]
00000000004bce70	mov	x0, x20
00000000004bce74	bl	__ZN10HELMReader18ProcessBlobMonomerER10cceMonomer
00000000004bce78	ldr	x1, [sp, #0x258]
00000000004bce7c	ldrb	w8, [x1, #0xe3]
00000000004bce80	cbz	w8, 0x4bce90
00000000004bce84	mov	x0, x20
00000000004bce88	bl	__ZN10HELMReader20ProcessInlineMonomerER10cceMonomer
00000000004bce8c	ldr	x1, [sp, #0x258]
00000000004bce90	mov	x0, x1
00000000004bce94	bl	0x574b04 ; symbol stub for: __ZNK10cceMonomer14GetMonomerTypeEv
00000000004bce98	mov	x22, x0
00000000004bce9c	mov	x0, x20
00000000004bcea0	mov	x1, x23
00000000004bcea4	bl	__ZN15SequenceHandler24SetActiveSequenceResidueEP6CDAtom
00000000004bcea8	cmp	w22, #0x4
00000000004bceac	mov	w8, #0x1
00000000004bceb0	cinc	w2, w8, eq
00000000004bceb4	ldr	x1, [sp, #0x258]
00000000004bceb8	mov	x0, x20
00000000004bcebc	mov	w3, #0x0
00000000004bcec0	bl	__ZN15SequenceHandler17InsertHELMMonomerERK10cceMonomerii
00000000004bcec4	mov	x28, x0
00000000004bcec8	add	x0, sp, #0x60
00000000004bcecc	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004bced0	ldr	x1, [sp, #0x258]
00000000004bced4	ldr	x0, [sp, #0x50]
00000000004bced8	bl	0x575698 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEPKv
00000000004bcedc	adrp	x1, 345 ; 0x615000
00000000004bcee0	add	x1, x1, #0x8fb ; literal pool for: "-"
00000000004bcee4	mov	w2, #0x1
00000000004bcee8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004bceec	add	x8, x24, x27
00000000004bcef0	ldr	x8, [x8, #0x8]
00000000004bcef4	add	x1, x8, #0x1
00000000004bcef8	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000004bcefc	sub	x8, x29, #0x90
00000000004bcf00	mov	x0, x25
00000000004bcf04	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004bcf08	sub	x8, x29, #0x90
00000000004bcf0c	stur	x8, [x29, #-0x70]
00000000004bcf10	sub	x1, x29, #0x90
00000000004bcf14	sub	x3, x29, #0x70
00000000004bcf18	sub	x4, x29, #0x78
00000000004bcf1c	ldr	x0, [sp, #0x58]
00000000004bcf20	adrp	x2, 446 ; 0x67a000
00000000004bcf24	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004bcf28	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CDAtomEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000004bcf2c	str	x28, [x0, #0x38]
00000000004bcf30	ldursb	w8, [x29, #-0x79]
00000000004bcf34	tbz	w8, #0x1f, 0x4bcf40
00000000004bcf38	ldur	x0, [x29, #-0x90]
00000000004bcf3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bcf40	cmp	w22, #0x4
00000000004bcf44	csel	x23, x23, x28, eq
00000000004bcf48	cbz	x28, 0x4bcf58
00000000004bcf4c	mov	x0, x28
00000000004bcf50	bl	__ZNK8CDObject11GetFragmentEv
00000000004bcf54	mov	x21, x0
00000000004bcf58	str	x19, [sp, #0x60]
00000000004bcf5c	ldur	x8, [x19, #-0x18]
00000000004bcf60	add	x9, sp, #0x60
00000000004bcf64	ldr	x10, [sp, #0x48]
00000000004bcf68	str	x10, [x9, x8]
00000000004bcf6c	ldr	x9, [sp, #0x40]
00000000004bcf70	ldr	x8, [sp, #0x30]
00000000004bcf74	stp	x9, x8, [sp, #0x70]
00000000004bcf78	ldrsb	w8, [sp, #0xcf]
00000000004bcf7c	tbz	w8, #0x1f, 0x4bcf88
00000000004bcf80	ldr	x0, [sp, #0xb8]
00000000004bcf84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bcf88	mov	x0, x25
00000000004bcf8c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000004bcf90	adrp	x8, 446 ; 0x67a000
00000000004bcf94	ldr	x8, [x8, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004bcf98	add	x1, x8, #0x8
00000000004bcf9c	add	x0, sp, #0x60
00000000004bcfa0	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000004bcfa4	ldr	x0, [sp, #0x38]
00000000004bcfa8	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000004bcfac	add	x26, x26, #0x1
00000000004bcfb0	ldr	x8, [sp, #0x240]
00000000004bcfb4	ldr	x24, [sp, #0x238]
00000000004bcfb8	sub	x8, x8, x24
00000000004bcfbc	add	x27, x27, #0x10
; ... (truncated 475 instructions)
```

### `HELMReader::AddConnectionsBetweenSequences(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CDAtom*, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, CDAtom*>>>&)`

- **符号原名**：`__ZN10HELMReader30AddConnectionsBetweenSequencesERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP6CDAtomNS0_4lessIS7_EENS5_INS0_4pairIKS7_S9_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：219 行

```asm
00000000004bd72c	sub	sp, sp, #0xe0
00000000004bd730	stp	x28, x27, [sp, #0x80]
00000000004bd734	stp	x26, x25, [sp, #0x90]
00000000004bd738	stp	x24, x23, [sp, #0xa0]
00000000004bd73c	stp	x22, x21, [sp, #0xb0]
00000000004bd740	stp	x20, x19, [sp, #0xc0]
00000000004bd744	stp	x29, x30, [sp, #0xd0]
00000000004bd748	add	x29, sp, #0xd0
00000000004bd74c	ldr	x8, [x0, #0x188]
00000000004bd750	ldr	x27, [x8, #0xc0]
00000000004bd754	add	x26, x8, #0xc8
00000000004bd758	cmp	x27, x26
00000000004bd75c	b.eq	0x4bda04
00000000004bd760	mov	x19, x1
00000000004bd764	mov	x20, x0
00000000004bd768	add	x28, sp, #0x60
00000000004bd76c	adrp	x21, 445 ; 0x67a000
00000000004bd770	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004bd774	ldr	x23, [x27, #0x38]
00000000004bd778	ldp	x25, x24, [x23, #0x38]
00000000004bd77c	cmp	x25, #0x0
00000000004bd780	ccmp	x24, #0x0, #0x4, ne
00000000004bd784	b.eq	0x4bd990
00000000004bd788	ldr	x0, [x23, #0x28]
00000000004bd78c	add	x8, sp, #0x60
00000000004bd790	mov	x1, x25
00000000004bd794	bl	__ZN12_GLOBAL__N_117ComposeMonomerKeyEPK7cceNodeRN13cceConnection4DataE
00000000004bd798	str	x28, [sp, #0x40]
00000000004bd79c	add	x1, sp, #0x60
00000000004bd7a0	add	x3, sp, #0x40
00000000004bd7a4	sub	x4, x29, #0x58
00000000004bd7a8	mov	x0, x19
00000000004bd7ac	mov	x2, x21
00000000004bd7b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CDAtomEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000004bd7b4	ldr	x22, [x0, #0x38]
00000000004bd7b8	ldrsb	w8, [sp, #0x77]
00000000004bd7bc	tbz	w8, #0x1f, 0x4bd7c8
00000000004bd7c0	ldr	x0, [sp, #0x60]
00000000004bd7c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bd7c8	ldr	x0, [x23, #0x30]
00000000004bd7cc	add	x8, sp, #0x60
00000000004bd7d0	mov	x1, x24
00000000004bd7d4	bl	__ZN12_GLOBAL__N_117ComposeMonomerKeyEPK7cceNodeRN13cceConnection4DataE
00000000004bd7d8	str	x28, [sp, #0x40]
00000000004bd7dc	add	x1, sp, #0x60
00000000004bd7e0	add	x3, sp, #0x40
00000000004bd7e4	sub	x4, x29, #0x58
00000000004bd7e8	mov	x0, x19
00000000004bd7ec	mov	x2, x21
00000000004bd7f0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CDAtomEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000004bd7f4	ldr	x23, [x0, #0x38]
00000000004bd7f8	ldrsb	w8, [sp, #0x77]
00000000004bd7fc	tbz	w8, #0x1f, 0x4bd808
00000000004bd800	ldr	x0, [sp, #0x60]
00000000004bd804	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bd808	cmp	x22, #0x0
00000000004bd80c	ccmp	x23, #0x0, #0x4, ne
00000000004bd810	b.eq	0x4bd990
00000000004bd814	ldrsb	w8, [x25, #0x27]
00000000004bd818	tbnz	w8, #0x1f, 0x4bd834
00000000004bd81c	add	x8, x25, #0x10
00000000004bd820	ldr	q0, [x8]
00000000004bd824	str	q0, [sp, #0x60]
00000000004bd828	ldr	x8, [x8, #0x10]
00000000004bd82c	str	x8, [sp, #0x70]
00000000004bd830	b	0x4bd840
00000000004bd834	ldp	x1, x2, [x25, #0x10]
00000000004bd838	add	x0, sp, #0x60
00000000004bd83c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004bd840	ldrsb	w8, [x24, #0x27]
00000000004bd844	tbnz	w8, #0x1f, 0x4bd860
00000000004bd848	add	x8, x24, #0x10
00000000004bd84c	ldr	q0, [x8]
00000000004bd850	str	q0, [sp, #0x40]
00000000004bd854	ldr	x8, [x8, #0x10]
00000000004bd858	str	x8, [sp, #0x50]
00000000004bd85c	b	0x4bd86c
00000000004bd860	ldp	x1, x2, [x24, #0x10]
00000000004bd864	add	x0, sp, #0x40
00000000004bd868	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004bd86c	ldrsb	w8, [sp, #0x77]
00000000004bd870	tbnz	w8, #0x1f, 0x4bd884
00000000004bd874	cmp	w8, #0x4
00000000004bd878	b.ne	0x4bd8ac
00000000004bd87c	add	x9, sp, #0x60
00000000004bd880	b	0x4bd894
00000000004bd884	ldr	x2, [sp, #0x68]
00000000004bd888	cmp	x2, #0x4
00000000004bd88c	b.ne	0x4bd8dc
00000000004bd890	ldr	x9, [sp, #0x60]
00000000004bd894	ldr	w9, [x9]
00000000004bd898	mov	w10, #0x6170
00000000004bd89c	movk	w10, #0x7269, lsl #16
00000000004bd8a0	cmp	w9, w10
00000000004bd8a4	b.eq	0x4bd8c0
00000000004bd8a8	tbnz	w8, #0x1f, 0x4bd8d8
00000000004bd8ac	ldr	q0, [sp, #0x60]
00000000004bd8b0	str	q0, [sp, #0x20]
00000000004bd8b4	ldr	x8, [sp, #0x70]
00000000004bd8b8	str	x8, [sp, #0x30]
00000000004bd8bc	b	0x4bd8e8
00000000004bd8c0	ldrsb	w9, [sp, #0x57]
00000000004bd8c4	tbnz	w9, #0x1f, 0x4bd9cc
00000000004bd8c8	cmp	w9, #0x4
00000000004bd8cc	b.ne	0x4bd8a8
00000000004bd8d0	add	x9, sp, #0x40
00000000004bd8d4	b	0x4bd9dc
00000000004bd8d8	ldr	x2, [sp, #0x68]
00000000004bd8dc	ldr	x1, [sp, #0x60]
00000000004bd8e0	add	x0, sp, #0x20
00000000004bd8e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004bd8e8	add	x0, sp, #0x20
00000000004bd8ec	bl	0x57337c ; symbol stub for: __Z24GetRGroupNumberFromLabelNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004bd8f0	mov	x24, x0
00000000004bd8f4	ldrsb	w8, [sp, #0x37]
00000000004bd8f8	tbz	w8, #0x1f, 0x4bd904
00000000004bd8fc	ldr	x0, [sp, #0x20]
00000000004bd900	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bd904	ldrsb	w8, [sp, #0x57]
00000000004bd908	tbnz	w8, #0x1f, 0x4bd920
00000000004bd90c	ldr	q0, [sp, #0x40]
00000000004bd910	str	q0, [sp]
00000000004bd914	ldr	x8, [sp, #0x50]
00000000004bd918	str	x8, [sp, #0x10]
00000000004bd91c	b	0x4bd92c
00000000004bd920	ldp	x1, x2, [sp, #0x40]
00000000004bd924	mov	x0, sp
00000000004bd928	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004bd92c	mov	x0, sp
00000000004bd930	bl	0x57337c ; symbol stub for: __Z24GetRGroupNumberFromLabelNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004bd934	sub	w24, w24, #0x1
00000000004bd938	sub	w25, w0, #0x1
00000000004bd93c	ldrsb	w8, [sp, #0x17]
00000000004bd940	tbz	w8, #0x1f, 0x4bd94c
00000000004bd944	ldr	x0, [sp]
00000000004bd948	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bd94c	mov	x0, x20
00000000004bd950	mov	x1, x22
00000000004bd954	mov	x2, x23
00000000004bd958	mov	x3, x24
00000000004bd95c	mov	x4, x25
00000000004bd960	bl	__ZN15SequenceHandler15ConnectResiduesEP6CDAtomS1_ii
00000000004bd964	mov	x0, x20
00000000004bd968	mov	x1, x22
00000000004bd96c	bl	__ZN15SequenceHandler24SetActiveSequenceResidueEP6CDAtom
00000000004bd970	ldrsb	w8, [sp, #0x57]
00000000004bd974	tbz	w8, #0x1f, 0x4bd980
00000000004bd978	ldr	x0, [sp, #0x40]
00000000004bd97c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bd980	ldrsb	w8, [sp, #0x77]
00000000004bd984	tbz	w8, #0x1f, 0x4bd990
00000000004bd988	ldr	x0, [sp, #0x60]
00000000004bd98c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bd990	ldr	x9, [x27, #0x8]
00000000004bd994	cbz	x9, 0x4bd9a8
00000000004bd998	mov	x8, x9
00000000004bd99c	ldr	x9, [x9]
00000000004bd9a0	cbnz	x9, 0x4bd998
00000000004bd9a4	b	0x4bd9bc
00000000004bd9a8	ldr	x8, [x27, #0x10]
00000000004bd9ac	ldr	x9, [x8]
00000000004bd9b0	cmp	x9, x27
00000000004bd9b4	mov	x27, x8
00000000004bd9b8	b.ne	0x4bd9a8
00000000004bd9bc	mov	x27, x8
00000000004bd9c0	cmp	x8, x26
00000000004bd9c4	b.ne	0x4bd774
00000000004bd9c8	b	0x4bda04
00000000004bd9cc	ldr	x9, [sp, #0x48]
00000000004bd9d0	cmp	x9, #0x4
00000000004bd9d4	b.ne	0x4bd8a8
00000000004bd9d8	ldr	x9, [sp, #0x40]
00000000004bd9dc	ldr	w9, [x9]
00000000004bd9e0	mov	w10, #0x6170
00000000004bd9e4	movk	w10, #0x7269, lsl #16
00000000004bd9e8	cmp	w9, w10
00000000004bd9ec	b.ne	0x4bd8a8
00000000004bd9f0	sub	x0, x29, #0x58
00000000004bd9f4	mov	x1, x22
00000000004bd9f8	mov	x2, x23
00000000004bd9fc	bl	__ZN25MonomerHydrogenBondJoiner4JoinER6CDAtomS1_
00000000004bda00	b	0x4bd964
00000000004bda04	ldp	x29, x30, [sp, #0xd0]
00000000004bda08	ldp	x20, x19, [sp, #0xc0]
00000000004bda0c	ldp	x22, x21, [sp, #0xb0]
00000000004bda10	ldp	x24, x23, [sp, #0xa0]
00000000004bda14	ldp	x26, x25, [sp, #0x90]
00000000004bda18	ldp	x28, x27, [sp, #0x80]
00000000004bda1c	add	sp, sp, #0xe0
00000000004bda20	ret
00000000004bda24	b	0x4bda60
00000000004bda28	b	0x4bda60
00000000004bda2c	b	0x4bda7c
00000000004bda30	mov	x19, x0
00000000004bda34	ldrsb	w8, [sp, #0x17]
00000000004bda38	tbz	w8, #0x1f, 0x4bda64
00000000004bda3c	ldr	x0, [sp]
00000000004bda40	b	0x4bda54
00000000004bda44	mov	x19, x0
00000000004bda48	ldrsb	w8, [sp, #0x37]
00000000004bda4c	tbz	w8, #0x1f, 0x4bda64
00000000004bda50	ldr	x0, [sp, #0x20]
00000000004bda54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bda58	b	0x4bda64
00000000004bda5c	b	0x4bda60
00000000004bda60	mov	x19, x0
00000000004bda64	ldrsb	w8, [sp, #0x57]
00000000004bda68	tbz	w8, #0x1f, 0x4bda80
00000000004bda6c	ldr	x0, [sp, #0x40]
00000000004bda70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bda74	b	0x4bda80
00000000004bda78	b	0x4bda7c
00000000004bda7c	mov	x19, x0
00000000004bda80	ldrsb	w8, [sp, #0x77]
00000000004bda84	tbz	w8, #0x1f, 0x4bda90
00000000004bda88	ldr	x0, [sp, #0x60]
00000000004bda8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bda90	mov	x0, x19
00000000004bda94	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMReader::ProcessInlineMonomer(cceMonomer&)`

- **符号原名**：`__ZN10HELMReader20ProcessInlineMonomerER10cceMonomer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：214 行

```asm
00000000004be3c4	stp	x28, x27, [sp, #-0x50]!
00000000004be3c8	stp	x24, x23, [sp, #0x10]
00000000004be3cc	stp	x22, x21, [sp, #0x20]
00000000004be3d0	stp	x20, x19, [sp, #0x30]
00000000004be3d4	stp	x29, x30, [sp, #0x40]
00000000004be3d8	add	x29, sp, #0x40
00000000004be3dc	sub	sp, sp, #0x2c0
00000000004be3e0	ldrb	w8, [x1, #0xe3]
00000000004be3e4	cbz	w8, 0x4be624
00000000004be3e8	mov	x20, x1
00000000004be3ec	mov	x21, x0
00000000004be3f0	sub	x8, x29, #0x50
00000000004be3f4	add	x19, x8, #0x8
00000000004be3f8	ldp	x22, x8, [x1, #0xd0]
00000000004be3fc	stp	x22, x8, [x29, #-0x50]
00000000004be400	cbz	x8, 0x4be410
00000000004be404	add	x8, x8, #0x8
00000000004be408	mov	w9, #0x1
00000000004be40c	ldadd	w9, w8, [x8]
00000000004be410	cbz	x22, 0x4be61c
00000000004be414	ldr	x8, [x21, #0x180]
00000000004be418	ldr	x23, [x8, #0x8]
00000000004be41c	ldrsb	w8, [x23, #0x347]
00000000004be420	tbnz	w8, #0x1f, 0x4be43c
00000000004be424	add	x8, x23, #0x330
00000000004be428	ldr	q0, [x8]
00000000004be42c	stur	q0, [x29, #-0x70]
00000000004be430	ldr	x8, [x8, #0x10]
00000000004be434	stur	x8, [x29, #-0x60]
00000000004be438	b	0x4be44c
00000000004be43c	ldr	x1, [x23, #0x330]
00000000004be440	ldr	x2, [x23, #0x338]
00000000004be444	sub	x0, x29, #0x70
00000000004be448	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004be44c	stp	xzr, xzr, [x29, #-0x88]
00000000004be450	stur	xzr, [x29, #-0x78]
00000000004be454	sub	x0, x29, #0x88
00000000004be458	sub	x1, x29, #0x70
00000000004be45c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000004be460	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004be464	stur	x0, [x29, #-0x90]
00000000004be468	sub	x8, x29, #0xa8
00000000004be46c	sub	x0, x29, #0x90
00000000004be470	sub	x3, x29, #0x88
00000000004be474	mov	x1, x22
00000000004be478	mov	w2, #0x3
00000000004be47c	bl	0x574438 ; symbol stub for: __ZN34cceMonomerTemplateDuplicateChecker13GetDuplicatesERK18cceMonomerTemplateN33cceMonomerTemplateDuplicateFinder13SearchOptionsEPNSt3__16vectorINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEENSA_ISC_EEEE
00000000004be480	ldp	x9, x8, [x29, #-0xa8]
00000000004be484	cmp	x9, x8
00000000004be488	b.eq	0x4be4a4
00000000004be48c	ldur	x0, [x8, #-0x10]
00000000004be490	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
00000000004be494	mov	x1, x0
00000000004be498	add	x0, x20, #0x8
00000000004be49c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004be4a0	b	0x4be5ec
00000000004be4a4	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004be4a8	sub	x8, x29, #0xc0
00000000004be4ac	bl	0x574de0 ; symbol stub for: __ZNK17cceMonomerManager33GetSharedMonomerLibraryNamespacesEv
00000000004be4b0	ldur	x1, [x29, #-0x80]
00000000004be4b4	ldp	x2, x3, [x29, #-0xc0]
00000000004be4b8	sub	x8, x3, x2
00000000004be4bc	asr	x8, x8, #3
00000000004be4c0	mov	x9, #-0x5555555555555556
00000000004be4c4	movk	x9, #0xaaab
00000000004be4c8	mul	x4, x8, x9
00000000004be4cc	sub	x0, x29, #0x88
00000000004be4d0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS6_EESC_EESC_NSA_IPKS6_EET_T0_l
00000000004be4d4	mov	x0, x22
00000000004be4d8	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000004be4dc	sub	x8, x29, #0xd8
00000000004be4e0	bl	0x573658 ; symbol stub for: __ZN10ccePolymer22GetInlineMonomerPrefixE14ccePolymerType
00000000004be4e4	mov	x0, x22
00000000004be4e8	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000004be4ec	mov	x24, x0
00000000004be4f0	mov	x0, x22
00000000004be4f4	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000004be4f8	mov	x2, x0
00000000004be4fc	sub	x8, x29, #0xf0
00000000004be500	sub	x0, x29, #0xd8
00000000004be504	sub	x4, x29, #0x88
00000000004be508	mov	x1, x24
00000000004be50c	mov	x3, x23
00000000004be510	bl	__ZN14MonomerHandler19FindNextMonomerNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypeR12DocumentBasePNS0_6vectorIS6_NS4_IS6_EEEE
00000000004be514	add	x0, x20, #0x8
00000000004be518	sub	x1, x29, #0xf0
00000000004be51c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004be520	add	x0, sp, #0x28
00000000004be524	mov	x1, x22
00000000004be528	bl	0x573e80 ; symbol stub for: __ZN18cceMonomerTemplateC1ERKS_
00000000004be52c	add	x0, sp, #0x28
00000000004be530	sub	x1, x29, #0xf0
00000000004be534	bl	0x573e74 ; symbol stub for: __ZN18cceMonomerTemplate9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004be538	add	x0, sp, #0x28
00000000004be53c	sub	x1, x29, #0xf0
00000000004be540	bl	0x573dc0 ; symbol stub for: __ZN18cceMonomerTemplate11SetFullNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004be544	add	x0, sp, #0x28
00000000004be548	sub	x1, x29, #0x70
00000000004be54c	bl	0x573dcc ; symbol stub for: __ZN18cceMonomerTemplate12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004be550	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004be554	add	x23, sp, #0x18
00000000004be558	add	x8, sp, #0x18
00000000004be55c	add	x1, sp, #0x28
00000000004be560	sub	x2, x29, #0x70
00000000004be564	bl	0x573d3c ; symbol stub for: __ZN17cceMonomerManager18AddMonomerTemplateERK18cceMonomerTemplatePKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000004be568	ldr	x8, [x21, #0x170]
00000000004be56c	add	x8, x8, #0x1
00000000004be570	str	x8, [x21, #0x170]
00000000004be574	add	x8, sp, #0x8
00000000004be578	add	x22, x8, #0x8
00000000004be57c	add	x21, x23, #0x8
00000000004be580	ldp	x9, x8, [sp, #0x18]
00000000004be584	stp	x9, x8, [sp, #0x8]
00000000004be588	cbz	x8, 0x4be598
00000000004be58c	add	x8, x8, #0x8
00000000004be590	mov	w9, #0x1
00000000004be594	ldadd	w9, w8, [x8]
00000000004be598	add	x1, sp, #0x8
00000000004be59c	mov	x0, x20
00000000004be5a0	bl	0x57364c ; symbol stub for: __ZN10cceMonomer18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
00000000004be5a4	mov	x0, x22
00000000004be5a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be5ac	mov	x0, x21
00000000004be5b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be5b4	add	x0, sp, #0x28
00000000004be5b8	bl	__ZN18cceMonomerTemplateD2Ev
00000000004be5bc	ldursb	w8, [x29, #-0xd9]
00000000004be5c0	tbz	w8, #0x1f, 0x4be5cc
00000000004be5c4	ldur	x0, [x29, #-0xf0]
00000000004be5c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004be5cc	ldursb	w8, [x29, #-0xc1]
00000000004be5d0	tbz	w8, #0x1f, 0x4be5dc
00000000004be5d4	ldur	x0, [x29, #-0xd8]
00000000004be5d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004be5dc	sub	x8, x29, #0xc0
00000000004be5e0	str	x8, [sp, #0x28]
00000000004be5e4	add	x0, sp, #0x28
00000000004be5e8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004be5ec	sub	x8, x29, #0xa8
00000000004be5f0	str	x8, [sp, #0x28]
00000000004be5f4	add	x0, sp, #0x28
00000000004be5f8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004be5fc	sub	x8, x29, #0x88
00000000004be600	str	x8, [sp, #0x28]
00000000004be604	add	x0, sp, #0x28
00000000004be608	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004be60c	ldursb	w8, [x29, #-0x59]
00000000004be610	tbz	w8, #0x1f, 0x4be61c
00000000004be614	ldur	x0, [x29, #-0x70]
00000000004be618	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004be61c	mov	x0, x19
00000000004be620	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be624	add	sp, sp, #0x2c0
00000000004be628	ldp	x29, x30, [sp, #0x40]
00000000004be62c	ldp	x20, x19, [sp, #0x30]
00000000004be630	ldp	x22, x21, [sp, #0x20]
00000000004be634	ldp	x24, x23, [sp, #0x10]
00000000004be638	ldp	x28, x27, [sp], #0x50
00000000004be63c	ret
00000000004be640	mov	x20, x0
00000000004be644	mov	x0, x22
00000000004be648	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be64c	mov	x0, x21
00000000004be650	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be654	b	0x4be694
00000000004be658	b	0x4be65c
00000000004be65c	mov	x20, x0
00000000004be660	b	0x4be69c
00000000004be664	b	0x4be674
00000000004be668	mov	x20, x0
00000000004be66c	b	0x4be70c
00000000004be670	b	0x4be690
00000000004be674	mov	x20, x0
00000000004be678	b	0x4be6c4
00000000004be67c	b	0x4be6d8
00000000004be680	b	0x4be688
00000000004be684	b	0x4be688
00000000004be688	mov	x20, x0
00000000004be68c	b	0x4be6ec
00000000004be690	mov	x20, x0
00000000004be694	add	x0, sp, #0x28
00000000004be698	bl	__ZN18cceMonomerTemplateD2Ev
00000000004be69c	ldursb	w8, [x29, #-0xd9]
00000000004be6a0	tbz	w8, #0x1f, 0x4be6b4
00000000004be6a4	ldur	x0, [x29, #-0xf0]
00000000004be6a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004be6ac	b	0x4be6b4
00000000004be6b0	mov	x20, x0
00000000004be6b4	ldursb	w8, [x29, #-0xc1]
00000000004be6b8	tbz	w8, #0x1f, 0x4be6c4
00000000004be6bc	ldur	x0, [x29, #-0xd8]
00000000004be6c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004be6c4	sub	x8, x29, #0xc0
00000000004be6c8	str	x8, [sp, #0x28]
00000000004be6cc	add	x0, sp, #0x28
00000000004be6d0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004be6d4	b	0x4be6dc
00000000004be6d8	mov	x20, x0
00000000004be6dc	sub	x8, x29, #0xa8
00000000004be6e0	str	x8, [sp, #0x28]
00000000004be6e4	add	x0, sp, #0x28
00000000004be6e8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004be6ec	sub	x8, x29, #0x88
00000000004be6f0	str	x8, [sp, #0x28]
00000000004be6f4	add	x0, sp, #0x28
00000000004be6f8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004be6fc	ldursb	w8, [x29, #-0x59]
00000000004be700	tbz	w8, #0x1f, 0x4be70c
00000000004be704	ldur	x0, [x29, #-0x70]
00000000004be708	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004be70c	mov	x0, x19
00000000004be710	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be714	mov	x0, x20
00000000004be718	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMReader::ExpandInlineChemMonomers()`

- **符号原名**：`__ZN10HELMReader24ExpandInlineChemMonomersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：187 行

```asm
00000000004bde4c	stp	x28, x27, [sp, #-0x50]!
00000000004bde50	stp	x24, x23, [sp, #0x10]
00000000004bde54	stp	x22, x21, [sp, #0x20]
00000000004bde58	stp	x20, x19, [sp, #0x30]
00000000004bde5c	stp	x29, x30, [sp, #0x40]
00000000004bde60	add	x29, sp, #0x40
00000000004bde64	sub	sp, sp, #0x760
00000000004bde68	mov	x19, x0
00000000004bde6c	sub	x8, x29, #0x58
00000000004bde70	add	x8, x8, #0x8
00000000004bde74	stp	xzr, xzr, [x29, #-0x50]
00000000004bde78	stur	x8, [x29, #-0x58]
00000000004bde7c	ldr	x8, [x0, #0x180]
00000000004bde80	ldr	x8, [x8, #0x8]
00000000004bde84	add	x1, x8, #0x200
00000000004bde88	sub	x20, x29, #0x70
00000000004bde8c	sub	x0, x29, #0x70
00000000004bde90	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000004bde94	ldur	x24, [x29, #-0x70]
00000000004bde98	add	x23, x20, #0x8
00000000004bde9c	cmp	x24, x23
00000000004bdea0	b.eq	0x4bdf34
00000000004bdea4	adrp	x20, 470 ; 0x693000
00000000004bdea8	add	x20, x20, #0x818
00000000004bdeac	adrp	x21, 472 ; 0x695000
00000000004bdeb0	add	x21, x21, #0xa68
00000000004bdeb4	ldr	x0, [x24, #0x20]
00000000004bdeb8	cbz	x0, 0x4bdefc
00000000004bdebc	mov	x1, x20
00000000004bdec0	mov	x2, x21
00000000004bdec4	mov	x3, #0x0
00000000004bdec8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004bdecc	cbz	x0, 0x4bdefc
00000000004bded0	mov	x22, x0
00000000004bded4	bl	__ZN14MonomerHandler15IsInlineMonomerERK6CDAtom
00000000004bded8	cbz	w0, 0x4bdefc
00000000004bdedc	mov	x0, x22
00000000004bdee0	bl	__ZNK6CDAtom13IsChemMonomerEv
00000000004bdee4	cbz	w0, 0x4bdefc
00000000004bdee8	str	x22, [sp]
00000000004bdeec	sub	x0, x29, #0x58
00000000004bdef0	mov	x1, sp
00000000004bdef4	mov	x2, sp
00000000004bdef8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004bdefc	ldr	x9, [x24, #0x8]
00000000004bdf00	cbz	x9, 0x4bdf14
00000000004bdf04	mov	x8, x9
00000000004bdf08	ldr	x9, [x9]
00000000004bdf0c	cbnz	x9, 0x4bdf04
00000000004bdf10	b	0x4bdf28
00000000004bdf14	ldr	x8, [x24, #0x10]
00000000004bdf18	ldr	x9, [x8]
00000000004bdf1c	cmp	x9, x24
00000000004bdf20	mov	x24, x8
00000000004bdf24	b.ne	0x4bdf14
00000000004bdf28	mov	x24, x8
00000000004bdf2c	cmp	x8, x23
00000000004bdf30	b.ne	0x4bdeb4
00000000004bdf34	ldur	x8, [x29, #-0x48]
00000000004bdf38	cbz	x8, 0x4be094
00000000004bdf3c	ldr	x1, [x19, #0x180]
00000000004bdf40	ldr	x20, [x1, #0xd8]
00000000004bdf44	add	x0, sp, #0x4d8
00000000004bdf48	sub	x2, x29, #0x58
00000000004bdf4c	mov	w3, #0x0
00000000004bdf50	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000004bdf54	movi.2d	v0, #0000000000000000
00000000004bdf58	stur	q0, [sp, #0x18]
00000000004bdf5c	mov	x8, sp
00000000004bdf60	str	xzr, [sp, #0xe8]
00000000004bdf64	stur	q0, [x8, #0xd8]
00000000004bdf68	stur	q0, [x8, #0xc8]
00000000004bdf6c	stur	q0, [x8, #0xb8]
00000000004bdf70	stur	q0, [x8, #0xa8]
00000000004bdf74	stur	q0, [x8, #0x98]
00000000004bdf78	stur	q0, [x8, #0x88]
00000000004bdf7c	stur	q0, [sp, #0x78]
00000000004bdf80	stur	q0, [sp, #0x68]
00000000004bdf84	stur	q0, [sp, #0x58]
00000000004bdf88	stur	q0, [sp, #0x48]
00000000004bdf8c	stur	q0, [sp, #0x38]
00000000004bdf90	stur	q0, [sp, #0x28]
00000000004bdf94	stur	q0, [sp, #0x8]
00000000004bdf98	mov	x8, #0x101
00000000004bdf9c	movk	x8, #0x1, lsl #16
00000000004bdfa0	movk	x8, #0xa831, lsl #32
00000000004bdfa4	movk	x8, #0x1722, lsl #48
00000000004bdfa8	str	x8, [sp]
00000000004bdfac	mov	x8, sp
00000000004bdfb0	add	x9, x8, #0x18
00000000004bdfb4	stp	xzr, xzr, [sp, #0x18]
00000000004bdfb8	str	x9, [sp, #0x10]
00000000004bdfbc	add	x9, x8, #0x30
00000000004bdfc0	stp	xzr, xzr, [sp, #0x30]
00000000004bdfc4	str	x9, [sp, #0x28]
00000000004bdfc8	add	x9, x8, #0x50
00000000004bdfcc	stp	x9, xzr, [sp, #0x48]
00000000004bdfd0	add	x9, x8, #0x68
00000000004bdfd4	stp	xzr, xzr, [sp, #0x68]
00000000004bdfd8	stp	xzr, x9, [sp, #0x58]
00000000004bdfdc	add	x9, x8, #0x80
00000000004bdfe0	stp	x9, xzr, [sp, #0x78]
00000000004bdfe4	add	x9, x8, #0x98
00000000004bdfe8	stp	xzr, xzr, [sp, #0x98]
00000000004bdfec	stp	xzr, x9, [sp, #0x88]
00000000004bdff0	add	x9, x8, #0xb8
00000000004bdff4	stp	x9, xzr, [sp, #0xb0]
00000000004bdff8	add	x8, x8, #0xd8
00000000004bdffc	stp	xzr, xzr, [sp, #0xd8]
00000000004be000	str	xzr, [sp, #0xc0]
00000000004be004	str	x8, [sp, #0xd0]
00000000004be008	mov	x0, sp
00000000004be00c	add	x1, sp, #0x4d8
00000000004be010	bl	__ZN13LabelExpander12ExpandLabelsERK11CdSelection
00000000004be014	mov	x0, sp
00000000004be018	bl	__ZN13LabelExpanderD2Ev
00000000004be01c	ldr	x1, [x19, #0x180]
00000000004be020	ldr	x3, [x1, #0xd8]
00000000004be024	add	x0, sp, #0x280
00000000004be028	mov	x2, x20
00000000004be02c	mov	w4, #0x0
00000000004be030	bl	__ZN14CdSetSelectionC1EPK4Pagemmb
00000000004be034	mov	x0, sp
00000000004be038	bl	__ZN19KekulizationHandlerC1Ev
00000000004be03c	add	x19, sp, #0x280
00000000004be040	mov	x0, sp
00000000004be044	add	x1, sp, #0x280
00000000004be048	bl	__ZN19KekulizationHandler12AutoKekulizeERK11CdSelection
00000000004be04c	mov	x0, sp
00000000004be050	bl	__ZN19KekulizationHandlerD2Ev
00000000004be054	adrp	x8, 449 ; 0x67f000
00000000004be058	add	x8, x8, #0x120
00000000004be05c	add	x20, x8, #0x10
00000000004be060	str	x20, [sp, #0x280]
00000000004be064	add	x0, x19, #0x238
00000000004be068	ldr	x1, [sp, #0x4c0]
00000000004be06c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004be070	add	x0, sp, #0x280
00000000004be074	bl	__ZN11CdSelectionD2Ev
00000000004be078	str	x20, [sp, #0x4d8]
00000000004be07c	add	x8, sp, #0x4d8
00000000004be080	add	x0, x8, #0x238
00000000004be084	ldr	x1, [sp, #0x718]
00000000004be088	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004be08c	add	x0, sp, #0x4d8
00000000004be090	bl	__ZN11CdSelectionD2Ev
00000000004be094	ldur	x1, [x29, #-0x68]
00000000004be098	sub	x0, x29, #0x70
00000000004be09c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004be0a0	ldur	x1, [x29, #-0x50]
00000000004be0a4	sub	x0, x29, #0x58
00000000004be0a8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004be0ac	add	sp, sp, #0x760
00000000004be0b0	ldp	x29, x30, [sp, #0x40]
00000000004be0b4	ldp	x20, x19, [sp, #0x30]
00000000004be0b8	ldp	x22, x21, [sp, #0x20]
00000000004be0bc	ldp	x24, x23, [sp, #0x10]
00000000004be0c0	ldp	x28, x27, [sp], #0x50
00000000004be0c4	ret
00000000004be0c8	mov	x19, x0
00000000004be0cc	mov	x0, sp
00000000004be0d0	bl	__ZN19KekulizationHandlerD2Ev
00000000004be0d4	b	0x4be0dc
00000000004be0d8	mov	x19, x0
00000000004be0dc	add	x0, sp, #0x280
00000000004be0e0	bl	__ZN14CdSetSelectionD1Ev
00000000004be0e4	b	0x4be0fc
00000000004be0e8	mov	x19, x0
00000000004be0ec	b	0x4be0fc
00000000004be0f0	mov	x19, x0
00000000004be0f4	mov	x0, sp
00000000004be0f8	bl	__ZN13LabelExpanderD2Ev
00000000004be0fc	add	x0, sp, #0x4d8
00000000004be100	bl	__ZN14CdSetSelectionD1Ev
00000000004be104	b	0x4be118
00000000004be108	b	0x4be114
00000000004be10c	mov	x19, x0
00000000004be110	b	0x4be124
00000000004be114	mov	x19, x0
00000000004be118	ldur	x1, [x29, #-0x68]
00000000004be11c	sub	x0, x29, #0x70
00000000004be120	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004be124	ldur	x1, [x29, #-0x50]
00000000004be128	sub	x0, x29, #0x58
00000000004be12c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004be130	mov	x0, x19
00000000004be134	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMReader::ReadHELM(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10HELMReader8ReadHELMERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：173 行

```asm
00000000004bc924	sub	sp, sp, #0x1a0
00000000004bc928	stp	x22, x21, [sp, #0x170]
00000000004bc92c	stp	x20, x19, [sp, #0x180]
00000000004bc930	stp	x29, x30, [sp, #0x190]
00000000004bc934	add	x29, sp, #0x190
00000000004bc938	ldrb	w8, [x1, #0x17]
00000000004bc93c	sxtb	w9, w8
00000000004bc940	ldr	x10, [x1, #0x8]
00000000004bc944	cmp	w9, #0x0
00000000004bc948	csel	x8, x10, x8, lt
00000000004bc94c	cbz	x8, 0x4bca6c
00000000004bc950	mov	x20, x1
00000000004bc954	mov	x19, x0
00000000004bc958	ldr	x8, [x0, #0x180]
00000000004bc95c	ldr	x1, [x8, #0x8]
00000000004bc960	sub	x0, x29, #0x40
00000000004bc964	bl	__ZN15MonomerImporterC1ER12DocumentBase
00000000004bc968	sub	x8, x29, #0x58
00000000004bc96c	sub	x0, x29, #0x40
00000000004bc970	bl	__ZN15MonomerImporter28CreateInMemoryMonomerLibraryEv
00000000004bc974	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004bc978	sub	x1, x29, #0x58
00000000004bc97c	bl	0x573d54 ; symbol stub for: __ZN17cceMonomerManager28SetContextualInMemoryLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004bc980	add	x21, sp, #0x8
00000000004bc984	add	x8, sp, #0x8
00000000004bc988	mov	x0, x20
00000000004bc98c	bl	0x57340c ; symbol stub for: __Z9ParseHELMRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004bc990	add	x8, sp, #0x20
00000000004bc994	add	x0, x8, #0x8
00000000004bc998	add	x21, x21, #0x8
00000000004bc99c	ldp	x8, x9, [sp, #0x8]
00000000004bc9a0	stp	xzr, xzr, [sp, #0x8]
00000000004bc9a4	ldp	x10, x11, [x19, #0x188]
00000000004bc9a8	stp	x8, x9, [x19, #0x188]
00000000004bc9ac	stp	x10, x11, [sp, #0x20]
00000000004bc9b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004bc9b4	mov	x0, x21
00000000004bc9b8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004bc9bc	ldr	x8, [x19, #0x188]
00000000004bc9c0	cbz	x8, 0x4bca9c
00000000004bc9c4	ldr	x8, [x19, #0x180]
00000000004bc9c8	ldr	x8, [x8, #0xd8]
00000000004bc9cc	str	x8, [x19, #0x178]
00000000004bc9d0	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004bc9d4	add	x8, sp, #0x8
00000000004bc9d8	sub	x1, x29, #0x58
00000000004bc9dc	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004bc9e0	ldr	x0, [sp, #0x8]
00000000004bc9e4	bl	0x574d14 ; symbol stub for: __ZNK17cceMonomerLibrary11GetMonomersEv
00000000004bc9e8	ldp	x21, x20, [x0]
00000000004bc9ec	add	x8, sp, #0x20
00000000004bc9f0	mov	x0, x19
00000000004bc9f4	bl	__ZN10HELMReader20AddSequencesIntoPageEv
00000000004bc9f8	add	x1, sp, #0x20
00000000004bc9fc	mov	x0, x19
00000000004bca00	bl	__ZN10HELMReader30AddConnectionsBetweenSequencesERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP6CDAtomNS0_4lessIS7_EENS5_INS0_4pairIKS7_S9_EEEEEE
00000000004bca04	ldr	x0, [sp, #0x8]
00000000004bca08	bl	0x574d14 ; symbol stub for: __ZNK17cceMonomerLibrary11GetMonomersEv
00000000004bca0c	sub	x8, x20, x21
00000000004bca10	asr	x8, x8, #4
00000000004bca14	ldp	x10, x9, [x0]
00000000004bca18	sub	x9, x9, x10
00000000004bca1c	asr	x9, x9, #4
00000000004bca20	sub	x8, x9, x8
00000000004bca24	str	x8, [x19, #0x170]
00000000004bca28	mov	x0, x19
00000000004bca2c	bl	__ZN10HELMReader18RelocateNewObjectsEv
00000000004bca30	ldr	x1, [sp, #0x28]
00000000004bca34	add	x0, sp, #0x20
00000000004bca38	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CDAtomEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000004bca3c	add	x8, sp, #0x8
00000000004bca40	add	x0, x8, #0x8
00000000004bca44	bl	__ZN5boost6detail12shared_countD2Ev
00000000004bca48	ldursb	w8, [x29, #-0x41]
00000000004bca4c	tbz	w8, #0x1f, 0x4bca58
00000000004bca50	ldur	x0, [x29, #-0x58]
00000000004bca54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bca58	ldp	x29, x30, [sp, #0x190]
00000000004bca5c	ldp	x20, x19, [sp, #0x180]
00000000004bca60	ldp	x22, x21, [sp, #0x170]
00000000004bca64	add	sp, sp, #0x1a0
00000000004bca68	ret
00000000004bca6c	mov	w0, #0x10
00000000004bca70	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004bca74	mov	x20, x0
00000000004bca78	adrp	x1, 382 ; 0x63a000
00000000004bca7c	add	x1, x1, #0x564 ; literal pool for: "Input HELM string is empty."
00000000004bca80	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000004bca84	adrp	x1, 446 ; 0x67a000
00000000004bca88	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000004bca8c	adrp	x2, 446 ; 0x67a000
00000000004bca90	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000004bca94	mov	x0, x20
00000000004bca98	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004bca9c	add	x19, sp, #0x20
00000000004bcaa0	add	x0, sp, #0x20
00000000004bcaa4	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004bcaa8	add	x19, x19, #0x10
00000000004bcaac	adrp	x1, 349 ; 0x619000
00000000004bcab0	add	x1, x1, #0x1cf ; literal pool for: "Cannot parse HELM string: "
00000000004bcab4	mov	x0, x19
00000000004bcab8	mov	w2, #0x1a
00000000004bcabc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004bcac0	ldrb	w8, [x20, #0x17]
00000000004bcac4	sxtb	w9, w8
00000000004bcac8	ldp	x10, x11, [x20]
00000000004bcacc	cmp	w9, #0x0
00000000004bcad0	csel	x1, x10, x20, lt
00000000004bcad4	csel	x2, x11, x8, lt
00000000004bcad8	mov	x0, x19
00000000004bcadc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004bcae0	mov	w0, #0x10
00000000004bcae4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004bcae8	mov	x20, x0
00000000004bcaec	add	x8, sp, #0x20
00000000004bcaf0	add	x0, x8, #0x18
00000000004bcaf4	add	x8, sp, #0x8
00000000004bcaf8	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004bcafc	mov	w21, #0x1
00000000004bcb00	add	x1, sp, #0x8
00000000004bcb04	mov	x0, x20
00000000004bcb08	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004bcb0c	mov	w21, #0x0
00000000004bcb10	adrp	x1, 446 ; 0x67a000
00000000004bcb14	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000004bcb18	adrp	x2, 446 ; 0x67a000
00000000004bcb1c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000004bcb20	mov	x0, x20
00000000004bcb24	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004bcb28	brk	#0x1
00000000004bcb2c	mov	x19, x0
00000000004bcb30	ldrsb	w8, [sp, #0x1f]
00000000004bcb34	tbz	w8, #0x1f, 0x4bcb48
00000000004bcb38	ldr	x0, [sp, #0x8]
00000000004bcb3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bcb40	tbnz	w21, #0x0, 0x4bcb54
00000000004bcb44	b	0x4bcb64
00000000004bcb48	cbnz	w21, 0x4bcb54
00000000004bcb4c	b	0x4bcb64
00000000004bcb50	mov	x19, x0
00000000004bcb54	mov	x0, x20
00000000004bcb58	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004bcb5c	b	0x4bcb64
00000000004bcb60	mov	x19, x0
00000000004bcb64	add	x0, sp, #0x20
00000000004bcb68	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000004bcb6c	b	0x4bcbc0
00000000004bcb70	b	0x4bcbbc
00000000004bcb74	mov	x19, x0
00000000004bcb78	mov	x0, x20
00000000004bcb7c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004bcb80	b	0x4bcbd0
00000000004bcb84	b	0x4bcb98
00000000004bcb88	b	0x4bcb8c
00000000004bcb8c	mov	x19, x0
00000000004bcb90	b	0x4bcba8
00000000004bcb94	b	0x4bcbbc
00000000004bcb98	mov	x19, x0
00000000004bcb9c	ldr	x1, [sp, #0x28]
00000000004bcba0	add	x0, sp, #0x20
00000000004bcba4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CDAtomEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000004bcba8	add	x8, sp, #0x8
00000000004bcbac	add	x0, x8, #0x8
00000000004bcbb0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004bcbb4	b	0x4bcbc0
00000000004bcbb8	b	0x4bcbbc
00000000004bcbbc	mov	x19, x0
00000000004bcbc0	ldursb	w8, [x29, #-0x41]
00000000004bcbc4	tbz	w8, #0x1f, 0x4bcbd0
00000000004bcbc8	ldur	x0, [x29, #-0x58]
00000000004bcbcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bcbd0	mov	x0, x19
00000000004bcbd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMReader::ProcessBlobMonomer(cceMonomer&)`

- **符号原名**：`__ZN10HELMReader18ProcessBlobMonomerER10cceMonomer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：163 行

```asm
00000000004be138	stp	x24, x23, [sp, #-0x40]!
00000000004be13c	stp	x22, x21, [sp, #0x10]
00000000004be140	stp	x20, x19, [sp, #0x20]
00000000004be144	stp	x29, x30, [sp, #0x30]
00000000004be148	add	x29, sp, #0x30
00000000004be14c	sub	sp, sp, #0x280
00000000004be150	mov	x20, x1
00000000004be154	mov	x21, x0
00000000004be158	mov	x0, x1
00000000004be15c	bl	__ZN14MonomerHandler21GetMonomerPolymerTypeERK10cceMonomer
00000000004be160	cmp	w0, #0x20
00000000004be164	b.ne	0x4be30c
00000000004be168	sub	x8, x29, #0x40
00000000004be16c	add	x19, x8, #0x8
00000000004be170	ldp	x22, x8, [x20, #0xd0]
00000000004be174	stp	x22, x8, [x29, #-0x40]
00000000004be178	cbz	x8, 0x4be188
00000000004be17c	add	x8, x8, #0x8
00000000004be180	mov	w9, #0x1
00000000004be184	ldadd	w9, w8, [x8]
00000000004be188	cbz	x22, 0x4be304
00000000004be18c	ldr	x8, [x21, #0x180]
00000000004be190	ldr	x8, [x8, #0x8]
00000000004be194	ldrsb	w9, [x8, #0x347]
00000000004be198	tbnz	w9, #0x1f, 0x4be1b4
00000000004be19c	add	x8, x8, #0x330
00000000004be1a0	ldr	q0, [x8]
00000000004be1a4	stur	q0, [x29, #-0x60]
00000000004be1a8	ldr	x8, [x8, #0x10]
00000000004be1ac	stur	x8, [x29, #-0x50]
00000000004be1b0	b	0x4be1c4
00000000004be1b4	ldr	x1, [x8, #0x330]
00000000004be1b8	ldr	x2, [x8, #0x338]
00000000004be1bc	sub	x0, x29, #0x60
00000000004be1c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004be1c4	stp	xzr, xzr, [x29, #-0x78]
00000000004be1c8	stur	xzr, [x29, #-0x68]
00000000004be1cc	sub	x0, x29, #0x78
00000000004be1d0	sub	x1, x29, #0x60
00000000004be1d4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000004be1d8	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004be1dc	sub	x8, x29, #0x90
00000000004be1e0	bl	0x574de0 ; symbol stub for: __ZNK17cceMonomerManager33GetSharedMonomerLibraryNamespacesEv
00000000004be1e4	ldur	x1, [x29, #-0x70]
00000000004be1e8	ldp	x2, x3, [x29, #-0x90]
00000000004be1ec	sub	x8, x3, x2
00000000004be1f0	asr	x8, x8, #3
00000000004be1f4	mov	x9, #-0x5555555555555556
00000000004be1f8	movk	x9, #0xaaab
00000000004be1fc	mul	x4, x8, x9
00000000004be200	sub	x0, x29, #0x78
00000000004be204	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS6_EESC_EESC_NSA_IPKS6_EET_T0_l
00000000004be208	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004be20c	mov	x23, x0
00000000004be210	mov	x0, x20
00000000004be214	bl	0x574b04 ; symbol stub for: __ZNK10cceMonomer14GetMonomerTypeEv
00000000004be218	mov	x2, x0
00000000004be21c	add	x3, x20, #0x8
00000000004be220	sub	x8, x29, #0xa8
00000000004be224	sub	x4, x29, #0x78
00000000004be228	mov	x0, x23
00000000004be22c	mov	w1, #0x20
00000000004be230	bl	0x573d48 ; symbol stub for: __ZN17cceMonomerManager19GetMonomerTemplatesE14ccePolymerType14cceMonomerTypeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPKNS2_6vectorIS8_NS6_IS8_EEEE
00000000004be234	ldp	x8, x9, [x29, #-0xa8]
00000000004be238	cmp	x8, x9
00000000004be23c	b.ne	0x4be2c4
00000000004be240	add	x0, sp, #0x20
00000000004be244	mov	x1, x22
00000000004be248	bl	0x573e80 ; symbol stub for: __ZN18cceMonomerTemplateC1ERKS_
00000000004be24c	add	x0, sp, #0x20
00000000004be250	sub	x1, x29, #0x60
00000000004be254	bl	0x573dcc ; symbol stub for: __ZN18cceMonomerTemplate12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004be258	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004be25c	add	x23, sp, #0x10
00000000004be260	add	x8, sp, #0x10
00000000004be264	add	x1, sp, #0x20
00000000004be268	sub	x2, x29, #0x60
00000000004be26c	bl	0x573d3c ; symbol stub for: __ZN17cceMonomerManager18AddMonomerTemplateERK18cceMonomerTemplatePKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000004be270	ldr	x8, [x21, #0x170]
00000000004be274	add	x8, x8, #0x1
00000000004be278	str	x8, [x21, #0x170]
00000000004be27c	mov	x8, sp
00000000004be280	add	x22, x8, #0x8
00000000004be284	add	x21, x23, #0x8
00000000004be288	ldp	x9, x8, [sp, #0x10]
00000000004be28c	stp	x9, x8, [sp]
00000000004be290	cbz	x8, 0x4be2a0
00000000004be294	add	x8, x8, #0x8
00000000004be298	mov	w9, #0x1
00000000004be29c	ldadd	w9, w8, [x8]
00000000004be2a0	mov	x1, sp
00000000004be2a4	mov	x0, x20
00000000004be2a8	bl	0x57364c ; symbol stub for: __ZN10cceMonomer18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
00000000004be2ac	mov	x0, x22
00000000004be2b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be2b4	mov	x0, x21
00000000004be2b8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be2bc	add	x0, sp, #0x20
00000000004be2c0	bl	__ZN18cceMonomerTemplateD2Ev
00000000004be2c4	sub	x8, x29, #0xa8
00000000004be2c8	str	x8, [sp, #0x20]
00000000004be2cc	add	x0, sp, #0x20
00000000004be2d0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004be2d4	sub	x8, x29, #0x90
00000000004be2d8	str	x8, [sp, #0x20]
00000000004be2dc	add	x0, sp, #0x20
00000000004be2e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004be2e4	sub	x8, x29, #0x78
00000000004be2e8	str	x8, [sp, #0x20]
00000000004be2ec	add	x0, sp, #0x20
00000000004be2f0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004be2f4	ldursb	w8, [x29, #-0x49]
00000000004be2f8	tbz	w8, #0x1f, 0x4be304
00000000004be2fc	ldur	x0, [x29, #-0x60]
00000000004be300	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004be304	mov	x0, x19
00000000004be308	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be30c	add	sp, sp, #0x280
00000000004be310	ldp	x29, x30, [sp, #0x30]
00000000004be314	ldp	x20, x19, [sp, #0x20]
00000000004be318	ldp	x22, x21, [sp, #0x10]
00000000004be31c	ldp	x24, x23, [sp], #0x40
00000000004be320	ret
00000000004be324	mov	x20, x0
00000000004be328	mov	x0, x22
00000000004be32c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be330	mov	x0, x21
00000000004be334	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be338	b	0x4be354
00000000004be33c	b	0x4be350
00000000004be340	mov	x20, x0
00000000004be344	b	0x4be35c
00000000004be348	mov	x20, x0
00000000004be34c	b	0x4be3b4
00000000004be350	mov	x20, x0
00000000004be354	add	x0, sp, #0x20
00000000004be358	bl	__ZN18cceMonomerTemplateD2Ev
00000000004be35c	sub	x8, x29, #0xa8
00000000004be360	str	x8, [sp, #0x20]
00000000004be364	add	x0, sp, #0x20
00000000004be368	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004be36c	b	0x4be384
00000000004be370	b	0x4be380
00000000004be374	b	0x4be378
00000000004be378	mov	x20, x0
00000000004be37c	b	0x4be394
00000000004be380	mov	x20, x0
00000000004be384	sub	x8, x29, #0x90
00000000004be388	str	x8, [sp, #0x20]
00000000004be38c	add	x0, sp, #0x20
00000000004be390	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004be394	sub	x8, x29, #0x78
00000000004be398	str	x8, [sp, #0x20]
00000000004be39c	add	x0, sp, #0x20
00000000004be3a0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004be3a4	ldursb	w8, [x29, #-0x49]
00000000004be3a8	tbz	w8, #0x1f, 0x4be3b4
00000000004be3ac	ldur	x0, [x29, #-0x60]
00000000004be3b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004be3b4	mov	x0, x19
00000000004be3b8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004be3bc	mov	x0, x20
00000000004be3c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMReader::ReadHELM(std::__1::basic_istream<char, std::__1::char_traits<char>> const&)`

- **符号原名**：`__ZN10HELMReader8ReadHELMERKNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
00000000004bdc30	sub	sp, sp, #0x1b0
00000000004bdc34	stp	x22, x21, [sp, #0x180]
00000000004bdc38	stp	x20, x19, [sp, #0x190]
00000000004bdc3c	stp	x29, x30, [sp, #0x1a0]
00000000004bdc40	add	x29, sp, #0x1a0
00000000004bdc44	mov	x19, x1
00000000004bdc48	mov	x20, x0
00000000004bdc4c	add	x21, sp, #0x68
00000000004bdc50	add	x0, sp, #0x68
00000000004bdc54	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004bdc58	ldr	x8, [x19]
00000000004bdc5c	ldur	x8, [x8, #-0x18]
00000000004bdc60	add	x8, x19, x8
00000000004bdc64	ldr	x1, [x8, #0x28]
00000000004bdc68	add	x0, x21, #0x10
00000000004bdc6c	bl	0x5756a4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEPNS_15basic_streambufIcS2_EE
00000000004bdc70	adrp	x1, 345 ; 0x616000
00000000004bdc74	add	x1, x1, #0x3e0 ; literal pool for: "'"
00000000004bdc78	add	x0, sp, #0x50
00000000004bdc7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004bdc80	add	x8, sp, #0x68
00000000004bdc84	add	x19, x8, #0x18
00000000004bdc88	add	x8, sp, #0x18
00000000004bdc8c	mov	x0, x19
00000000004bdc90	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004bdc94	bl	0x573988 ; symbol stub for: __ZN14UTF8StringBase26GetSingleQuoteCharacterSetEv
00000000004bdc98	mov	x1, x0
00000000004bdc9c	add	x8, sp, #0x30
00000000004bdca0	add	x0, sp, #0x18
00000000004bdca4	add	x2, sp, #0x50
00000000004bdca8	bl	0x573994 ; symbol stub for: __ZN14UTF8StringBase32StringByReplacingCharactersInSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIS6_NS0_4lessIS6_EENS4_IS6_EEEES8_
00000000004bdcac	ldrsb	w8, [sp, #0x2f]
00000000004bdcb0	tbz	w8, #0x1f, 0x4bdcbc
00000000004bdcb4	ldr	x0, [sp, #0x18]
00000000004bdcb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bdcbc	adrp	x1, 348 ; 0x619000
00000000004bdcc0	add	x1, x1, #0xf84 ; literal pool for: "\""
00000000004bdcc4	add	x0, sp, #0x18
00000000004bdcc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004bdccc	bl	0x57397c ; symbol stub for: __ZN14UTF8StringBase26GetDoubleQuoteCharacterSetEv
00000000004bdcd0	mov	x1, x0
00000000004bdcd4	mov	x8, sp
00000000004bdcd8	add	x0, sp, #0x30
00000000004bdcdc	add	x2, sp, #0x18
00000000004bdce0	bl	0x573994 ; symbol stub for: __ZN14UTF8StringBase32StringByReplacingCharactersInSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIS6_NS0_4lessIS6_EENS4_IS6_EEEES8_
00000000004bdce4	ldrsb	w8, [sp, #0x47]
00000000004bdce8	tbz	w8, #0x1f, 0x4bdcf4
00000000004bdcec	ldr	x0, [sp, #0x30]
00000000004bdcf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bdcf4	ldr	q0, [sp]
00000000004bdcf8	str	q0, [sp, #0x30]
00000000004bdcfc	ldr	x8, [sp, #0x10]
00000000004bdd00	str	x8, [sp, #0x40]
00000000004bdd04	add	x1, sp, #0x30
00000000004bdd08	mov	x0, x20
00000000004bdd0c	bl	__ZN10HELMReader8ReadHELMERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004bdd10	ldrsb	w8, [sp, #0x2f]
00000000004bdd14	tbz	w8, #0x1f, 0x4bdd20
00000000004bdd18	ldr	x0, [sp, #0x18]
00000000004bdd1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bdd20	ldrsb	w8, [sp, #0x47]
00000000004bdd24	tbz	w8, #0x1f, 0x4bdd30
00000000004bdd28	ldr	x0, [sp, #0x30]
00000000004bdd2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bdd30	ldrsb	w8, [sp, #0x67]
00000000004bdd34	tbz	w8, #0x1f, 0x4bdd40
00000000004bdd38	ldr	x0, [sp, #0x50]
00000000004bdd3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bdd40	adrp	x20, 445 ; 0x67a000
00000000004bdd44	ldr	x20, [x20, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004bdd48	ldr	x8, [x20]
00000000004bdd4c	str	x8, [sp, #0x68]
00000000004bdd50	ldur	x8, [x8, #-0x18]
00000000004bdd54	add	x21, sp, #0x68
00000000004bdd58	ldp	x9, x10, [x20, #0x40]
00000000004bdd5c	str	x9, [x21, x8]
00000000004bdd60	adrp	x8, 445 ; 0x67a000
00000000004bdd64	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004bdd68	add	x8, x8, #0x10
00000000004bdd6c	stp	x10, x8, [sp, #0x78]
00000000004bdd70	ldrsb	w8, [sp, #0xd7]
00000000004bdd74	tbz	w8, #0x1f, 0x4bdd80
00000000004bdd78	ldr	x0, [sp, #0xc0]
00000000004bdd7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bdd80	mov	x0, x19
00000000004bdd84	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000004bdd88	add	x1, x20, #0x8
00000000004bdd8c	add	x0, sp, #0x68
00000000004bdd90	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000004bdd94	add	x0, x21, #0x80
00000000004bdd98	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000004bdd9c	ldp	x29, x30, [sp, #0x1a0]
00000000004bdda0	ldp	x20, x19, [sp, #0x190]
00000000004bdda4	ldp	x22, x21, [sp, #0x180]
00000000004bdda8	add	sp, sp, #0x1b0
00000000004bddac	ret
00000000004bddb0	b	0x4bddd0
00000000004bddb4	mov	x19, x0
00000000004bddb8	b	0x4bdde4
00000000004bddbc	mov	x19, x0
00000000004bddc0	b	0x4bde08
00000000004bddc4	b	0x4bddc8
00000000004bddc8	mov	x19, x0
00000000004bddcc	b	0x4bde18
00000000004bddd0	mov	x19, x0
00000000004bddd4	ldrsb	w8, [sp, #0x2f]
00000000004bddd8	tbz	w8, #0x1f, 0x4bdde4
00000000004bdddc	ldr	x0, [sp, #0x18]
00000000004bdde0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bdde4	ldrsb	w8, [sp, #0x47]
00000000004bdde8	tbz	w8, #0x1f, 0x4bde08
00000000004bddec	ldr	x0, [sp, #0x30]
00000000004bddf0	b	0x4bde04
00000000004bddf4	mov	x19, x0
00000000004bddf8	ldrsb	w8, [sp, #0x2f]
00000000004bddfc	tbz	w8, #0x1f, 0x4bde08
00000000004bde00	ldr	x0, [sp, #0x18]
00000000004bde04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bde08	ldrsb	w8, [sp, #0x67]
00000000004bde0c	tbz	w8, #0x1f, 0x4bde18
00000000004bde10	ldr	x0, [sp, #0x50]
00000000004bde14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bde18	add	x0, sp, #0x68
00000000004bde1c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000004bde20	mov	x0, x19
00000000004bde24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMReader::RelocateNewObjects()`

- **符号原名**：`__ZN10HELMReader18RelocateNewObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
00000000004bda98	stp	x22, x21, [sp, #-0x30]!
00000000004bda9c	stp	x20, x19, [sp, #0x10]
00000000004bdaa0	stp	x29, x30, [sp, #0x20]
00000000004bdaa4	add	x29, sp, #0x20
00000000004bdaa8	sub	sp, sp, #0x2c0
00000000004bdaac	mov	x19, x0
00000000004bdab0	ldp	x2, x1, [x0, #0x178]
00000000004bdab4	ldr	x3, [x1, #0xd8]
00000000004bdab8	add	x0, sp, #0x68
00000000004bdabc	mov	w4, #0x0
00000000004bdac0	bl	__ZN14CdSetSelectionC1EPK4Pagemmb
00000000004bdac4	add	x0, sp, #0x68
00000000004bdac8	bl	__ZNK11CdSelection7IsEmptyEv
00000000004bdacc	tbnz	w0, #0x0, 0x4bdbc4
00000000004bdad0	ldr	x8, [x19, #0x180]
00000000004bdad4	ldr	x0, [x8, #0x8]
00000000004bdad8	bl	__ZN12DocumentBase11GetMainPageEv
00000000004bdadc	mov	x20, x0
00000000004bdae0	mov	w8, #0x100
00000000004bdae4	strh	w8, [sp, #0x10]
00000000004bdae8	mov	w8, #0x1
00000000004bdaec	strb	w8, [sp, #0x12]
00000000004bdaf0	add	x0, sp, #0x10
00000000004bdaf4	add	x1, sp, #0x68
00000000004bdaf8	bl	__ZNK20ObjectCleanupHandler15CleanUpSequenceERK11CdSelection
00000000004bdafc	ldr	x0, [x20, #0x8]
00000000004bdb00	add	x1, sp, #0x68
00000000004bdb04	mov	w2, #0x1
00000000004bdb08	mov	w3, #0x0
00000000004bdb0c	bl	__ZN12DocumentBase29MaybeRepositionOffpageObjectsERK11CdSelectionbb
00000000004bdb10	bl	__Z18GetContextMenuPagev
00000000004bdb14	cbz	x0, 0x4bdbbc
00000000004bdb18	bl	__Z20GetContextClickPointv
00000000004bdb1c	ldr	q0, [x0]
00000000004bdb20	str	q0, [sp]
00000000004bdb24	add	x20, sp, #0x68
00000000004bdb28	add	x8, sp, #0x40
00000000004bdb2c	add	x0, sp, #0x68
00000000004bdb30	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000004bdb34	mov	x8, #0x3ff0000000000000
00000000004bdb38	stp	x8, xzr, [sp, #0x10]
00000000004bdb3c	stp	xzr, x8, [sp, #0x20]
00000000004bdb40	ldr	q0, [sp, #0x40]
00000000004bdb44	ext.16b	v0, v0, v0, #0x8
00000000004bdb48	ldr	q1, [sp]
00000000004bdb4c	fsub.2d	v0, v1, v0
00000000004bdb50	movi.2d	v1, #0000000000000000
00000000004bdb54	fadd.2d	v0, v0, v1
00000000004bdb58	str	q0, [sp, #0x30]
00000000004bdb5c	ldr	x21, [sp, #0x2a0]
00000000004bdb60	add	x20, x20, #0x240
00000000004bdb64	cmp	x21, x20
00000000004bdb68	b.eq	0x4bdbc4
00000000004bdb6c	ldr	x0, [x21, #0x20]
00000000004bdb70	ldr	x8, [x0]
00000000004bdb74	ldr	x8, [x8, #0x2e0]
00000000004bdb78	add	x1, sp, #0x10
00000000004bdb7c	blr	x8
00000000004bdb80	ldr	x9, [x21, #0x8]
00000000004bdb84	cbz	x9, 0x4bdb98
00000000004bdb88	mov	x8, x9
00000000004bdb8c	ldr	x9, [x9]
00000000004bdb90	cbnz	x9, 0x4bdb88
00000000004bdb94	b	0x4bdbac
00000000004bdb98	ldr	x8, [x21, #0x10]
00000000004bdb9c	ldr	x9, [x8]
00000000004bdba0	cmp	x9, x21
00000000004bdba4	mov	x21, x8
00000000004bdba8	b.ne	0x4bdb98
00000000004bdbac	mov	x21, x8
00000000004bdbb0	cmp	x8, x20
00000000004bdbb4	b.ne	0x4bdb6c
00000000004bdbb8	b	0x4bdbc4
00000000004bdbbc	add	x0, sp, #0x68
00000000004bdbc0	bl	__Z23CenterObjectsOnDocumentRK11CdSelection
00000000004bdbc4	mov	x0, x19
00000000004bdbc8	bl	__ZN10HELMReader24ExpandInlineChemMonomersEv
00000000004bdbcc	adrp	x8, 450 ; 0x67f000
00000000004bdbd0	add	x8, x8, #0x120
00000000004bdbd4	add	x8, x8, #0x10
00000000004bdbd8	str	x8, [sp, #0x68]
00000000004bdbdc	add	x8, sp, #0x68
00000000004bdbe0	add	x0, x8, #0x238
00000000004bdbe4	ldr	x1, [sp, #0x2a8]
00000000004bdbe8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004bdbec	add	x0, sp, #0x68
00000000004bdbf0	bl	__ZN11CdSelectionD2Ev
00000000004bdbf4	add	sp, sp, #0x2c0
00000000004bdbf8	ldp	x29, x30, [sp, #0x20]
00000000004bdbfc	ldp	x20, x19, [sp, #0x10]
00000000004bdc00	ldp	x22, x21, [sp], #0x30
00000000004bdc04	ret
00000000004bdc08	b	0x4bdc1c
00000000004bdc0c	b	0x4bdc1c
00000000004bdc10	b	0x4bdc1c
00000000004bdc14	b	0x4bdc1c
00000000004bdc18	b	0x4bdc1c
00000000004bdc1c	mov	x19, x0
00000000004bdc20	add	x0, sp, #0x68
00000000004bdc24	bl	__ZN14CdSetSelectionD1Ev
00000000004bdc28	mov	x0, x19
00000000004bdc2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMReader::HELMReader(Page&)`

- **符号原名**：`__ZN10HELMReaderC2ER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000004bc8c4	stp	x20, x19, [sp, #-0x20]!
00000000004bc8c8	stp	x29, x30, [sp, #0x10]
00000000004bc8cc	add	x29, sp, #0x10
00000000004bc8d0	mov	x19, x1
00000000004bc8d4	ldr	x1, [x1, #0x8]
00000000004bc8d8	bl	__ZN15SequenceHandlerC1ER12DocumentBase
00000000004bc8dc	stp	xzr, xzr, [x0, #0x170]
00000000004bc8e0	stp	xzr, xzr, [x0, #0x188]
00000000004bc8e4	str	x19, [x0, #0x180]
00000000004bc8e8	ldp	x29, x30, [sp, #0x10]
00000000004bc8ec	ldp	x20, x19, [sp], #0x20
00000000004bc8f0	ret
```

### `HELMReader::HELMReader(Page&)`

- **符号原名**：`__ZN10HELMReaderC1ER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000004bc8f4	stp	x20, x19, [sp, #-0x20]!
00000000004bc8f8	stp	x29, x30, [sp, #0x10]
00000000004bc8fc	add	x29, sp, #0x10
00000000004bc900	mov	x19, x1
00000000004bc904	ldr	x1, [x1, #0x8]
00000000004bc908	bl	__ZN15SequenceHandlerC1ER12DocumentBase
00000000004bc90c	stp	xzr, xzr, [x0, #0x170]
00000000004bc910	stp	xzr, xzr, [x0, #0x188]
00000000004bc914	str	x19, [x0, #0x180]
00000000004bc918	ldp	x29, x30, [sp, #0x10]
00000000004bc91c	ldp	x20, x19, [sp], #0x20
00000000004bc920	ret
```

### `HELMReader::GetBiomolecule()`

- **符号原名**：`__ZN10HELMReader14GetBiomoleculeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000004bde30	ldp	x10, x9, [x0, #0x188]
00000000004bde34	stp	x10, x9, [x8]
00000000004bde38	cbz	x9, 0x4bde48
00000000004bde3c	add	x8, x9, #0x8
00000000004bde40	mov	w9, #0x1
00000000004bde44	ldadd	w9, w8, [x8]
00000000004bde48	ret
```


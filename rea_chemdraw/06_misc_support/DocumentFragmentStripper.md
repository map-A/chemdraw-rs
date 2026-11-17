# 类反汇编规范：`DocumentFragmentStripper`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentFragmentStripper::DisconnectedStructureException::DisconnectedStructureException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 27 | Medium |
| `DocumentFragmentStripper::DisconnectedStructureException::DisconnectedStructureException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `DocumentFragmentStripper::~DocumentFragmentStripper()` | 30 | Medium |
| `DocumentFragmentStripper::ClearInputData()` | 31 | Medium |
| `DocumentFragmentStripper::ClearMatchResults()` | 25 | Medium |
| `DocumentFragmentStripper::~DocumentFragmentStripper()` | 1 | Trivial/Inline |
| `DocumentFragmentStripper::SetStripList(std::__1::vector<DocumentFragmentStripper::ItemToStrip, std::__1::allocator<DocumentFragmentStripper::ItemToStrip>> const&)` | 37 | Complex |
| `DocumentFragmentStripper::ValidateInputList(std::__1::vector<DocumentFragmentStripper::ItemToStrip, std::__1::allocator<DocumentFragmentStripper::ItemToStrip>> const&)` | 332 | Complex |
| `DocumentFragmentStripper::GetStripList() const` | 1 | Trivial/Inline |
| `DocumentFragmentStripper::StripDocumentAndReportWhatWasRemoved(DocumentBase&)` | 66 | Complex |
| `DocumentFragmentStripper::RemoveAllGrouping(DocumentBase&) const` | 93 | Complex |
| `DocumentFragmentStripper::DecomposeDocumentIntoFragments(DocumentBase const&)` | 231 | Complex |
| `DocumentFragmentStripper::StripMatchedItems()` | 47 | Complex |
| `DocumentFragmentStripper::RemoveEmptyBrackets(DocumentBase&)` | 31 | Medium |
| `DocumentFragmentStripper::DisconnectedStructureException::~DisconnectedStructureException()` | 16 | Medium |
| `DocumentFragmentStripper::StripOneItem(DocumentFragmentStripper::ItemToStrip const&, DocumentFragmentStripper::InternalMatchingData const&, std::__1::vector<DocumentFragmentStripper::ItemStripped, std::__1::allocator<DocumentFragmentStripper::ItemStripped>>&)` | 288 | Complex |
| `DocumentFragmentStripper::ItemStripped::~ItemStripped()` | 16 | Medium |
| `DocumentFragmentStripper::DisconnectedStructureException::~DisconnectedStructureException()` | 17 | Medium |
| `DocumentFragmentStripper::DisconnectedStructureException::what() const` | 7 | Medium |
| `DocumentFragmentStripper::ItemToStrip* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<DocumentFragmentStripper::ItemToStrip>, DocumentFragmentStripper::ItemToStrip*, DocumentFragmentStripper::ItemToStrip*, DocumentFragmentStripper::ItemToStrip*>(std::__1::allocator<DocumentFragmentStripper::ItemToStrip>&, DocumentFragmentStripper::ItemToStrip*, DocumentFragmentStripper::ItemToStrip*, DocumentFragmentStripper::ItemToStrip*)` | 42 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentFragmentStripper::ValidateInputList(std::__1::vector<DocumentFragmentStripper::ItemToStrip, std::__1::allocator<DocumentFragmentStripper::ItemToStrip>> const&)`

- **符号原名**：`__ZN24DocumentFragmentStripper17ValidateInputListERKNSt3__16vectorINS_11ItemToStripENS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：332 行

```asm
0000000000069664	stp	x28, x27, [sp, #-0x60]!
0000000000069668	stp	x26, x25, [sp, #0x10]
000000000006966c	stp	x24, x23, [sp, #0x20]
0000000000069670	stp	x22, x21, [sp, #0x30]
0000000000069674	stp	x20, x19, [sp, #0x40]
0000000000069678	stp	x29, x30, [sp, #0x50]
000000000006967c	add	x29, sp, #0x50
0000000000069680	sub	sp, sp, #0x1c0
0000000000069684	mov	x19, x8
0000000000069688	adrp	x8, 1553 ; 0x67a000
000000000006968c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000069690	ldr	x8, [x8]
0000000000069694	stur	x8, [x29, #-0x68]
0000000000069698	stp	xzr, xzr, [x19]
000000000006969c	str	xzr, [x19, #0x10]
00000000000696a0	ldp	x27, x24, [x1]
00000000000696a4	cmp	x27, x24
00000000000696a8	b.eq	0x698cc
00000000000696ac	add	x28, sp, #0x90
00000000000696b0	add	x20, x28, #0x8
00000000000696b4	add	x21, x19, #0x10
00000000000696b8	add	x8, sp, #0xe0
00000000000696bc	add	x22, x8, #0x30
00000000000696c0	add	x8, sp, #0x20
00000000000696c4	add	x23, x8, #0x38
00000000000696c8	adrp	x8, 1557 ; 0x67e000
00000000000696cc	add	x8, x8, #0xdd8
00000000000696d0	add	x25, x8, #0x10
00000000000696d4	add	x0, x27, #0x18
00000000000696d8	mov	w1, #0x0
00000000000696dc	mov	x2, #0x0
00000000000696e0	mov	x3, #0x0
00000000000696e4	mov	x4, #0x0
00000000000696e8	bl	0x573250 ; symbol stub for: __Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
00000000000696ec	mov	x26, x0
00000000000696f0	cbz	x0, 0x69904
00000000000696f4	ldr	x8, [x26]
00000000000696f8	ldr	x8, [x8, #0x20]
00000000000696fc	mov	x0, x26
0000000000069700	blr	x8
0000000000069704	cbnz	w0, 0x6997c
0000000000069708	movi.2d	v0, #0000000000000000
000000000006970c	stp	q0, q0, [x28]
0000000000069710	mov	x0, x26
0000000000069714	adrp	x1, 1553 ; 0x67a000
0000000000069718	ldr	x1, [x1, #0x870] ; literal pool symbol address: __ZTI20ccMoleculeOrReaction
000000000006971c	adrp	x2, 1553 ; 0x67a000
0000000000069720	ldr	x2, [x2, #0x728] ; literal pool symbol address: __ZTI10ccMolecule
0000000000069724	mov	x3, #0x0
0000000000069728	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000006972c	mov	x1, x0
0000000000069730	str	x0, [sp, #0x90]
0000000000069734	add	x0, sp, #0x20
0000000000069738	bl	__ZN16ccFragEnumeratorC2ERK20ccMoleculeOrReaction
000000000006973c	add	x0, sp, #0x20
0000000000069740	bl	0x573b74 ; symbol stub for: __ZN16ccFragEnumerator12NumFragmentsEv
0000000000069744	cmp	w0, #0x2
0000000000069748	b.hs	0x699b0
000000000006974c	ldr	x1, [sp, #0x90]
0000000000069750	add	x0, sp, #0xe0
0000000000069754	bl	0x573ef8 ; symbol stub for: __ZN20IdentityScreenHasherC1ERK20ccMoleculeOrReaction
0000000000069758	add	x0, sp, #0xe0
000000000006975c	bl	0x574f48 ; symbol stub for: __ZNK20IdentityScreenHasher14GetIdentityKeyEv
0000000000069760	mov	x1, x0
0000000000069764	mov	x0, x20
0000000000069768	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000006976c	ldp	x8, x9, [x19, #0x8]
0000000000069770	cmp	x8, x9
0000000000069774	b.hs	0x697a8
0000000000069778	ldr	x9, [sp, #0x90]
000000000006977c	str	xzr, [sp, #0x90]
0000000000069780	str	x9, [x8]
0000000000069784	ldr	q0, [x20]
0000000000069788	ldr	x9, [x20, #0x10]
000000000006978c	str	x9, [x8, #0x18]
0000000000069790	stur	q0, [x8, #0x8]
0000000000069794	stp	xzr, xzr, [x20, #0x8]
0000000000069798	str	xzr, [x20]
000000000006979c	add	x8, x8, #0x20
00000000000697a0	str	x8, [x19, #0x8]
00000000000697a4	b	0x69848
00000000000697a8	ldr	x10, [x19]
00000000000697ac	sub	x8, x8, x10
00000000000697b0	asr	x26, x8, #5
00000000000697b4	add	x8, x26, #0x1
00000000000697b8	lsr	x11, x8, #59
00000000000697bc	cbnz	x11, 0x69a2c
00000000000697c0	sub	x9, x9, x10
00000000000697c4	asr	x10, x9, #4
00000000000697c8	cmp	x10, x8
00000000000697cc	csel	x8, x10, x8, hi
00000000000697d0	mov	x10, #0x7fffffffffffffe0
00000000000697d4	cmp	x9, x10
00000000000697d8	mov	x9, #0x7ffffffffffffff
00000000000697dc	csel	x1, x8, x9, lo
00000000000697e0	str	x21, [sp, #0xd8]
00000000000697e4	cbz	x1, 0x697f4
00000000000697e8	mov	x0, x21
00000000000697ec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN24DocumentFragmentStripper20InternalMatchingDataEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000697f0	b	0x697f8
00000000000697f4	mov	x0, #0x0
00000000000697f8	add	x8, x0, x26, lsl #5
00000000000697fc	stp	x0, x8, [sp, #0xb8]
0000000000069800	add	x9, x0, x1, lsl #5
0000000000069804	str	x9, [sp, #0xd0]
0000000000069808	ldr	x9, [sp, #0x90]
000000000006980c	str	xzr, [sp, #0x90]
0000000000069810	str	x9, [x8]
0000000000069814	ldr	q0, [x20]
0000000000069818	ldr	x9, [x20, #0x10]
000000000006981c	str	x9, [x8, #0x18]
0000000000069820	stur	q0, [x8, #0x8]
0000000000069824	stp	xzr, xzr, [x20, #0x8]
0000000000069828	str	xzr, [x20]
000000000006982c	add	x8, x8, #0x20
0000000000069830	str	x8, [sp, #0xc8]
0000000000069834	add	x1, sp, #0xb8
0000000000069838	mov	x0, x19
000000000006983c	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper20InternalMatchingDataENS_9allocatorIS2_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS2_RS4_EE
0000000000069840	add	x0, sp, #0xb8
0000000000069844	bl	__ZNSt3__114__split_bufferIN24DocumentFragmentStripper20InternalMatchingDataERNS_9allocatorIS2_EEED2Ev
0000000000069848	ldr	x1, [sp, #0x118]
000000000006984c	mov	x0, x22
0000000000069850	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000069854	ldrsb	w8, [sp, #0x10f]
0000000000069858	tbz	w8, #0x1f, 0x69864
000000000006985c	ldr	x0, [sp, #0xf8]
0000000000069860	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000069864	ldr	x0, [sp, #0xe0]
0000000000069868	cbz	x0, 0x69874
000000000006986c	str	x0, [sp, #0xe8]
0000000000069870	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000069874	str	x25, [sp, #0x20]
0000000000069878	mov	x0, x23
000000000006987c	bl	0x573610 ; symbol stub for: __ZN10ccSetArrayD1Ev
0000000000069880	ldr	x0, [sp, #0x40]
0000000000069884	cbz	x0, 0x69890
0000000000069888	str	x0, [sp, #0x48]
000000000006988c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000069890	add	x0, sp, #0x20
0000000000069894	bl	0x5748c4 ; symbol stub for: __ZN8ccObjectD2Ev
0000000000069898	ldrsb	w8, [sp, #0xaf]
000000000006989c	tbz	w8, #0x1f, 0x698a8
00000000000698a0	ldr	x0, [sp, #0x98]
00000000000698a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000698a8	ldr	x0, [sp, #0x90]
00000000000698ac	str	xzr, [sp, #0x90]
00000000000698b0	cbz	x0, 0x698c0
00000000000698b4	ldr	x8, [x0]
00000000000698b8	ldr	x8, [x8, #0x8]
00000000000698bc	blr	x8
00000000000698c0	add	x27, x27, #0x30
00000000000698c4	cmp	x27, x24
00000000000698c8	b.ne	0x696d4
00000000000698cc	ldur	x8, [x29, #-0x68]
00000000000698d0	adrp	x9, 1553 ; 0x67a000
00000000000698d4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000698d8	ldr	x9, [x9]
00000000000698dc	cmp	x9, x8
00000000000698e0	b.ne	0x69a38
00000000000698e4	add	sp, sp, #0x1c0
00000000000698e8	ldp	x29, x30, [sp, #0x50]
00000000000698ec	ldp	x20, x19, [sp, #0x40]
00000000000698f0	ldp	x22, x21, [sp, #0x30]
00000000000698f4	ldp	x24, x23, [sp, #0x20]
00000000000698f8	ldp	x26, x25, [sp, #0x10]
00000000000698fc	ldp	x28, x27, [sp], #0x60
0000000000069900	ret
0000000000069904	mov	w0, #0x10
0000000000069908	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000006990c	mov	x21, x0
0000000000069910	add	x1, x27, #0x18
0000000000069914	adrp	x0, 1453 ; 0x616000
0000000000069918	add	x0, x0, #0x3ce ; literal pool for: "Invalid SMILES: '"
000000000006991c	add	x8, sp, #0x20
0000000000069920	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000069924	adrp	x1, 1453 ; 0x616000
0000000000069928	add	x1, x1, #0x3e0 ; literal pool for: "'"
000000000006992c	add	x0, sp, #0x20
0000000000069930	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000069934	ldr	q0, [x0]
0000000000069938	ldr	x8, [x0, #0x10]
000000000006993c	str	x8, [sp, #0xf0]
0000000000069940	str	q0, [x28, #0x50]
0000000000069944	stp	xzr, xzr, [x0, #0x8]
0000000000069948	str	xzr, [x0]
000000000006994c	mov	w22, #0x1
0000000000069950	add	x1, sp, #0xe0
0000000000069954	mov	x0, x21
0000000000069958	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000006995c	mov	w22, #0x0
0000000000069960	adrp	x1, 1553 ; 0x67a000
0000000000069964	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000069968	adrp	x2, 1553 ; 0x67a000
000000000006996c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000069970	mov	x0, x21
0000000000069974	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000069978	b	0x69a34
000000000006997c	mov	w0, #0x10
0000000000069980	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000069984	mov	x21, x0
0000000000069988	adrp	x1, 1453 ; 0x616000
000000000006998c	add	x1, x1, #0x3e2 ; literal pool for: "Reactions are not supported for stripping"
0000000000069990	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000069994	adrp	x1, 1553 ; 0x67a000
0000000000069998	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000006999c	adrp	x2, 1553 ; 0x67a000
00000000000699a0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000699a4	mov	x0, x21
00000000000699a8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000699ac	b	0x69a34
00000000000699b0	mov	w0, #0x20
00000000000699b4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000699b8	mov	x21, x0
00000000000699bc	adrp	x1, 1453 ; 0x616000
00000000000699c0	add	x1, x1, #0x40c ; literal pool for: "Disconnected structures are not supported: '%1%'"
00000000000699c4	add	x0, sp, #0xe0
00000000000699c8	bl	__ZN5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEEC2EPKc
00000000000699cc	adrp	x8, 1552 ; 0x679000
00000000000699d0	ldr	x8, [x8, #0x808] ; literal pool symbol address: __ZN5boost2io6detail13call_put_headIcNSt3__111char_traitsIcEEKNS3_12basic_stringIcS5_NS3_9allocatorIcEEEEEEvRNS3_13basic_ostreamIT_T0_EEPKv
00000000000699d4	add	x9, x27, #0x18
00000000000699d8	stp	x9, x8, [sp, #0xb8]
00000000000699dc	adrp	x8, 1552 ; 0x679000
00000000000699e0	ldr	x8, [x8, #0x838] ; literal pool symbol address: __ZN5boost2io6detail13call_put_lastIcNSt3__111char_traitsIcEEKNS3_12basic_stringIcS5_NS3_9allocatorIcEEEEEEvRNS3_13basic_ostreamIT_T0_EEPKv
00000000000699e4	str	x8, [sp, #0xc8]
00000000000699e8	add	x0, sp, #0xe0
00000000000699ec	add	x1, sp, #0xb8
00000000000699f0	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
00000000000699f4	add	x8, sp, #0x8
00000000000699f8	bl	__ZNK5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEE3strEv
00000000000699fc	mov	w22, #0x1
0000000000069a00	add	x1, sp, #0x8
0000000000069a04	mov	x0, x21
0000000000069a08	bl	__ZN24DocumentFragmentStripper30DisconnectedStructureExceptionC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000069a0c	mov	w22, #0x0
0000000000069a10	adrp	x1, 1557 ; 0x67e000
0000000000069a14	add	x1, x1, #0xdc0
0000000000069a18	adrp	x2, 1 ; 0x6a000
0000000000069a1c	add	x2, x2, #0x2e8
0000000000069a20	mov	x0, x21
0000000000069a24	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000069a28	b	0x69a34
0000000000069a2c	mov	x0, x19
0000000000069a30	bl	__ZNKSt3__16vectorIN24DocumentFragmentStripper20InternalMatchingDataENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000069a34	brk	#0x1
0000000000069a38	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000069a3c	mov	x20, x0
0000000000069a40	ldrsb	w8, [sp, #0x1f]
0000000000069a44	tbz	w8, #0x1f, 0x69a60
0000000000069a48	ldr	x0, [sp, #0x8]
; ... (truncated 82 instructions)
```

### `DocumentFragmentStripper::StripOneItem(DocumentFragmentStripper::ItemToStrip const&, DocumentFragmentStripper::InternalMatchingData const&, std::__1::vector<DocumentFragmentStripper::ItemStripped, std::__1::allocator<DocumentFragmentStripper::ItemStripped>>&)`

- **符号原名**：`__ZN24DocumentFragmentStripper12StripOneItemERKNS_11ItemToStripERKNS_20InternalMatchingDataERNSt3__16vectorINS_12ItemStrippedENS6_9allocatorIS8_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：288 行

```asm
000000000006a3b8	stp	d9, d8, [sp, #-0x70]!
000000000006a3bc	stp	x28, x27, [sp, #0x10]
000000000006a3c0	stp	x26, x25, [sp, #0x20]
000000000006a3c4	stp	x24, x23, [sp, #0x30]
000000000006a3c8	stp	x22, x21, [sp, #0x40]
000000000006a3cc	stp	x20, x19, [sp, #0x50]
000000000006a3d0	stp	x29, x30, [sp, #0x60]
000000000006a3d4	add	x29, sp, #0x60
000000000006a3d8	sub	sp, sp, #0x300
000000000006a3dc	str	x3, [sp]
000000000006a3e0	mov	x23, x2
000000000006a3e4	mov	x20, x1
000000000006a3e8	mov	x22, x0
000000000006a3ec	stp	xzr, xzr, [x29, #-0x88]
000000000006a3f0	stur	xzr, [x29, #-0x78]
000000000006a3f4	ldr	x21, [x2]
000000000006a3f8	add	x8, sp, #0x8
000000000006a3fc	bl	0x573afc ; symbol stub for: __ZN15ccSearchOptions21GetOptionsForIdentityEv
000000000006a400	sub	x0, x29, #0xa8
000000000006a404	add	x3, sp, #0x8
000000000006a408	mov	x1, x21
000000000006a40c	mov	w2, #0x1
000000000006a410	mov	x4, #0x0
000000000006a414	mov	w5, #0x1
000000000006a418	mov	w6, #0x0
000000000006a41c	bl	0x5744a4 ; symbol stub for: __ZN4ABASC1ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP14csTimeout_Basebt
000000000006a420	mov	x21, x22
000000000006a424	ldr	x27, [x21, #0x48]!
000000000006a428	add	x25, x21, #0x8
000000000006a42c	cmp	x27, x25
000000000006a430	b.eq	0x6a5e0
000000000006a434	add	x26, x23, #0x8
000000000006a438	sub	x8, x29, #0x88
000000000006a43c	add	x24, x8, #0x10
000000000006a440	add	x28, sp, #0x8
000000000006a444	ldrb	w8, [x23, #0x1f]
000000000006a448	sxtb	w9, w8
000000000006a44c	ldr	x10, [x23, #0x10]
000000000006a450	cmp	w9, #0x0
000000000006a454	csel	x2, x10, x8, lt
000000000006a458	ldrb	w10, [x27, #0x47]
000000000006a45c	sxtb	w9, w10
000000000006a460	ldr	x11, [x27, #0x38]
000000000006a464	cmp	w9, #0x0
000000000006a468	csel	x10, x11, x10, lt
000000000006a46c	cmp	x2, x10
000000000006a470	b.ne	0x6a5a8
000000000006a474	mov	x10, x27
000000000006a478	ldr	x11, [x10, #0x30]!
000000000006a47c	cmp	w9, #0x0
000000000006a480	csel	x1, x11, x10, lt
000000000006a484	tbnz	w8, #0x7, 0x6a4b4
000000000006a488	cbz	x2, 0x6a4c0
000000000006a48c	mov	x9, x26
000000000006a490	ldrb	w10, [x9]
000000000006a494	ldrb	w11, [x1]
000000000006a498	cmp	w10, w11
000000000006a49c	b.ne	0x6a5a8
000000000006a4a0	add	x9, x9, #0x1
000000000006a4a4	add	x1, x1, #0x1
000000000006a4a8	subs	x8, x8, #0x1
000000000006a4ac	b.ne	0x6a490
000000000006a4b0	b	0x6a4c0
000000000006a4b4	ldr	x0, [x26]
000000000006a4b8	bl	0x575e84 ; symbol stub for: _memcmp
000000000006a4bc	cbnz	w0, 0x6a5a8
000000000006a4c0	stp	xzr, xzr, [sp, #0x8]
000000000006a4c4	str	xzr, [sp, #0x18]
000000000006a4c8	ldr	x1, [x27, #0x28]
000000000006a4cc	sub	x0, x29, #0xa8
000000000006a4d0	add	x2, sp, #0x8
000000000006a4d4	mov	w3, #0x1
000000000006a4d8	mov	x4, #0x0
000000000006a4dc	mov	x5, #0x0
000000000006a4e0	bl	0x57448c ; symbol stub for: __ZN4ABAS28FindAllNonOverlappingMatchesERK10ccMoleculeRNSt3__16vectorI22AbasHitMapPerComponentNS3_9allocatorIS5_EEEEiPK5ccSetSC_
000000000006a4e4	ldp	x8, x9, [sp, #0x8]
000000000006a4e8	cmp	x8, x9
000000000006a4ec	b.eq	0x6a59c
000000000006a4f0	ldp	x8, x9, [x29, #-0x80]
000000000006a4f4	cmp	x8, x9
000000000006a4f8	b.eq	0x6a50c
000000000006a4fc	ldr	x9, [x27, #0x20]
000000000006a500	str	x9, [x8], #0x8
000000000006a504	stur	x8, [x29, #-0x80]
000000000006a508	b	0x6a59c
000000000006a50c	ldur	x9, [x29, #-0x88]
000000000006a510	sub	x8, x8, x9
000000000006a514	asr	x19, x8, #3
000000000006a518	add	x9, x19, #0x1
000000000006a51c	lsr	x10, x9, #61
000000000006a520	cbnz	x10, 0x6a7a8
000000000006a524	asr	x10, x8, #2
000000000006a528	cmp	x10, x9
000000000006a52c	csel	x9, x10, x9, hi
000000000006a530	mov	x10, #0x7ffffffffffffff8
000000000006a534	cmp	x8, x10
000000000006a538	mov	x8, #0x1fffffffffffffff
000000000006a53c	csel	x1, x9, x8, lo
000000000006a540	cbz	x1, 0x6a550
000000000006a544	mov	x0, x24
000000000006a548	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10CDFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000006a54c	b	0x6a554
000000000006a550	mov	x0, #0x0
000000000006a554	add	x9, x0, x19, lsl #3
000000000006a558	ldr	x8, [x27, #0x20]
000000000006a55c	mov	x10, x9
000000000006a560	str	x8, [x10], #0x8
000000000006a564	ldp	x11, x8, [x29, #-0x88]
000000000006a568	cmp	x8, x11
000000000006a56c	b.eq	0x6a584
000000000006a570	ldr	x12, [x8, #-0x8]!
000000000006a574	str	x12, [x9, #-0x8]!
000000000006a578	cmp	x8, x11
000000000006a57c	b.ne	0x6a570
000000000006a580	ldur	x8, [x29, #-0x88]
000000000006a584	add	x11, x0, x1, lsl #3
000000000006a588	stp	x9, x10, [x29, #-0x88]
000000000006a58c	stur	x11, [x29, #-0x78]
000000000006a590	cbz	x8, 0x6a59c
000000000006a594	mov	x0, x8
000000000006a598	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a59c	stur	x28, [x29, #-0x100]
000000000006a5a0	sub	x0, x29, #0x100
000000000006a5a4	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000006a5a8	ldr	x9, [x27, #0x8]
000000000006a5ac	cbz	x9, 0x6a5c0
000000000006a5b0	mov	x8, x9
000000000006a5b4	ldr	x9, [x9]
000000000006a5b8	cbnz	x9, 0x6a5b0
000000000006a5bc	b	0x6a5d4
000000000006a5c0	ldr	x8, [x27, #0x10]
000000000006a5c4	ldr	x9, [x8]
000000000006a5c8	cmp	x9, x27
000000000006a5cc	mov	x27, x8
000000000006a5d0	b.ne	0x6a5c0
000000000006a5d4	mov	x27, x8
000000000006a5d8	cmp	x8, x25
000000000006a5dc	b.ne	0x6a444
000000000006a5e0	ldp	x24, x25, [x29, #-0x88]
000000000006a5e4	cmp	x24, x25
000000000006a5e8	b.eq	0x6a76c
000000000006a5ec	sub	x23, x29, #0x100
000000000006a5f0	sub	x8, x29, #0xc0
000000000006a5f4	add	x8, x8, #0x8
000000000006a5f8	stp	xzr, xzr, [x29, #-0xb8]
000000000006a5fc	stur	x8, [x29, #-0xc0]
000000000006a600	add	x22, x22, #0x68
000000000006a604	movi	d8, #0000000000000000
000000000006a608	ldr	x8, [x24]
000000000006a60c	str	x8, [sp, #0x8]
000000000006a610	ldr	x10, [x22]
000000000006a614	fmov	d9, #1.00000000
000000000006a618	cbz	x10, 0x6a654
000000000006a61c	mov	x9, x22
000000000006a620	ldr	x11, [x10, #0x20]
000000000006a624	add	x12, x10, #0x8
000000000006a628	cmp	x11, x8
000000000006a62c	csel	x11, x12, x10, lo
000000000006a630	csel	x9, x9, x10, lo
000000000006a634	ldr	x10, [x11]
000000000006a638	cbnz	x10, 0x6a620
000000000006a63c	cmp	x9, x22
000000000006a640	b.eq	0x6a654
000000000006a644	ldr	x10, [x9, #0x20]
000000000006a648	cmp	x8, x10
000000000006a64c	b.lo	0x6a654
000000000006a650	ldr	d9, [x9, #0x28]
000000000006a654	add	x1, sp, #0x8
000000000006a658	mov	x0, x21
000000000006a65c	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragmentN24DocumentFragmentStripper20InternalMatchingDataEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE14__erase_uniqueIS3_EEmRKT_
000000000006a660	ldr	x0, [sp, #0x8]
000000000006a664	ldr	x8, [x0]
000000000006a668	ldr	x8, [x8, #0x350]
000000000006a66c	sub	x1, x29, #0xc0
000000000006a670	mov	w2, #0x0
000000000006a674	blr	x8
000000000006a678	fadd	d8, d8, d9
000000000006a67c	add	x24, x24, #0x8
000000000006a680	cmp	x24, x25
000000000006a684	b.ne	0x6a608
000000000006a688	stur	xzr, [x29, #-0xd0]
000000000006a68c	movi.2d	v0, #0000000000000000
000000000006a690	stp	q0, q0, [x23, #0x10]
000000000006a694	str	q0, [x23]
000000000006a698	sub	x19, x29, #0x100
000000000006a69c	sub	x0, x29, #0x100
000000000006a6a0	mov	x1, x20
000000000006a6a4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000006a6a8	add	x1, x20, #0x18
000000000006a6ac	add	x0, x19, #0x18
000000000006a6b0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000006a6b4	stur	d8, [x29, #-0xd0]
000000000006a6b8	ldr	x19, [sp]
000000000006a6bc	mov	x0, x19
000000000006a6c0	ldr	x8, [x0, #0x10]!
000000000006a6c4	ldur	x21, [x0, #-0x8]
000000000006a6c8	cmp	x21, x8
000000000006a6cc	b.eq	0x6a6e8
000000000006a6d0	sub	x2, x29, #0x100
000000000006a6d4	mov	x1, x21
000000000006a6d8	bl	__ZNSt3__19allocatorIN24DocumentFragmentStripper12ItemStrippedEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000006a6dc	add	x8, x21, #0x38
000000000006a6e0	str	x8, [x19, #0x8]
000000000006a6e4	b	0x6a6f4
000000000006a6e8	sub	x1, x29, #0x100
000000000006a6ec	mov	x0, x19
000000000006a6f0	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper12ItemStrippedENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000006a6f4	ldur	x8, [x29, #-0xc0]
000000000006a6f8	ldr	x8, [x8, #0x20]
000000000006a6fc	ldr	x1, [x8, #0x70]
000000000006a700	add	x0, sp, #0x8
000000000006a704	sub	x2, x29, #0xc0
000000000006a708	mov	w3, #0x0
000000000006a70c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000006a710	add	x19, sp, #0x8
000000000006a714	add	x0, sp, #0x8
000000000006a718	bl	__ZNK11CdSelection5ClearEv
000000000006a71c	adrp	x8, 1557 ; 0x67f000
000000000006a720	add	x8, x8, #0x120
000000000006a724	add	x8, x8, #0x10
000000000006a728	str	x8, [sp, #0x8]
000000000006a72c	add	x0, x19, #0x238
000000000006a730	ldr	x1, [sp, #0x248]
000000000006a734	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006a738	add	x0, sp, #0x8
000000000006a73c	bl	__ZN11CdSelectionD2Ev
000000000006a740	ldursb	w8, [x29, #-0xd1]
000000000006a744	tbz	w8, #0x1f, 0x6a750
000000000006a748	ldur	x0, [x29, #-0xe8]
000000000006a74c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a750	ldursb	w8, [x29, #-0xe9]
000000000006a754	tbz	w8, #0x1f, 0x6a760
000000000006a758	ldur	x0, [x29, #-0x100]
000000000006a75c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a760	ldur	x1, [x29, #-0xb8]
000000000006a764	sub	x0, x29, #0xc0
000000000006a768	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006a76c	sub	x0, x29, #0xa8
000000000006a770	bl	0x574828 ; symbol stub for: __ZN8ABASBaseD2Ev
000000000006a774	ldur	x0, [x29, #-0x88]
000000000006a778	cbz	x0, 0x6a784
000000000006a77c	stur	x0, [x29, #-0x80]
000000000006a780	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a784	add	sp, sp, #0x300
000000000006a788	ldp	x29, x30, [sp, #0x60]
000000000006a78c	ldp	x20, x19, [sp, #0x50]
000000000006a790	ldp	x22, x21, [sp, #0x40]
000000000006a794	ldp	x24, x23, [sp, #0x30]
000000000006a798	ldp	x26, x25, [sp, #0x20]
000000000006a79c	ldp	x28, x27, [sp, #0x10]
; ... (truncated 38 instructions)
```

### `DocumentFragmentStripper::DecomposeDocumentIntoFragments(DocumentBase const&)`

- **符号原名**：`__ZN24DocumentFragmentStripper30DecomposeDocumentIntoFragmentsERK12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：231 行

```asm
0000000000069e14	sub	sp, sp, #0x160
0000000000069e18	stp	x28, x27, [sp, #0x100]
0000000000069e1c	stp	x26, x25, [sp, #0x110]
0000000000069e20	stp	x24, x23, [sp, #0x120]
0000000000069e24	stp	x22, x21, [sp, #0x130]
0000000000069e28	stp	x20, x19, [sp, #0x140]
0000000000069e2c	stp	x29, x30, [sp, #0x150]
0000000000069e30	add	x29, sp, #0x150
0000000000069e34	mov	x20, x0
0000000000069e38	mov	x0, x1
0000000000069e3c	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000069e40	mov	x19, x0
0000000000069e44	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
0000000000069e48	ldr	x25, [x19, #0xa0]
0000000000069e4c	ldr	x26, [x25], #0x8
0000000000069e50	cmp	x26, x25
0000000000069e54	b.eq	0x6a030
0000000000069e58	add	x8, sp, #0x50
0000000000069e5c	add	x19, x8, #0x8
0000000000069e60	add	x20, x20, #0x48
0000000000069e64	mov	x8, sp
0000000000069e68	add	x21, x8, #0x30
0000000000069e6c	add	x8, sp, #0x70
0000000000069e70	add	x22, x8, #0x38
0000000000069e74	adrp	x23, 1553 ; 0x67a000
0000000000069e78	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000069e7c	adrp	x8, 1557 ; 0x67e000
0000000000069e80	add	x8, x8, #0xdd8
0000000000069e84	add	x28, x8, #0x10
0000000000069e88	ldr	x0, [x26, #0x20]
0000000000069e8c	stur	x0, [x29, #-0x70]
0000000000069e90	bl	__ZNK16CDGroupLikeThing13GetCcMoleculeEv
0000000000069e94	cbz	x0, 0x6a050
0000000000069e98	ldur	x0, [x29, #-0x70]
0000000000069e9c	bl	__ZNK16CDGroupLikeThing13GetCcMoleculeEv
0000000000069ea0	mov	x1, x0
0000000000069ea4	add	x0, sp, #0x70
0000000000069ea8	bl	__ZN16ccFragEnumeratorC2ERK20ccMoleculeOrReaction
0000000000069eac	add	x0, sp, #0x70
0000000000069eb0	bl	0x573b74 ; symbol stub for: __ZN16ccFragEnumerator12NumFragmentsEv
0000000000069eb4	cmp	w0, #0x1
0000000000069eb8	b.ne	0x6a0b4
0000000000069ebc	movi.2d	v0, #0000000000000000
0000000000069ec0	stp	q0, q0, [sp, #0x50]
0000000000069ec4	ldur	x0, [x29, #-0x70]
0000000000069ec8	bl	__ZNK16CDGroupLikeThing13GetCcMoleculeEv
0000000000069ecc	mov	w1, #0x0
0000000000069ed0	bl	0x574a68 ; symbol stub for: __ZNK10ccMolecule5CloneEj
0000000000069ed4	mov	x1, x0
0000000000069ed8	ldr	x0, [sp, #0x50]
0000000000069edc	str	x1, [sp, #0x50]
0000000000069ee0	cbz	x0, 0x69ef4
0000000000069ee4	ldr	x8, [x0]
0000000000069ee8	ldr	x8, [x8, #0x8]
0000000000069eec	blr	x8
0000000000069ef0	ldr	x1, [sp, #0x50]
0000000000069ef4	mov	x0, sp
0000000000069ef8	bl	0x573ef8 ; symbol stub for: __ZN20IdentityScreenHasherC1ERK20ccMoleculeOrReaction
0000000000069efc	mov	x0, sp
0000000000069f00	bl	0x574f48 ; symbol stub for: __ZNK20IdentityScreenHasher14GetIdentityKeyEv
0000000000069f04	mov	x1, x0
0000000000069f08	mov	x0, x19
0000000000069f0c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000069f10	sub	x8, x29, #0x70
0000000000069f14	stur	x8, [x29, #-0x60]
0000000000069f18	sub	x1, x29, #0x70
0000000000069f1c	sub	x3, x29, #0x60
0000000000069f20	sub	x4, x29, #0x68
0000000000069f24	mov	x0, x20
0000000000069f28	mov	x2, x23
0000000000069f2c	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragmentN24DocumentFragmentStripper20InternalMatchingDataEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000069f30	mov	x24, x0
0000000000069f34	ldr	x8, [sp, #0x50]
0000000000069f38	str	xzr, [sp, #0x50]
0000000000069f3c	ldr	x0, [x0, #0x28]
0000000000069f40	str	x8, [x24, #0x28]
0000000000069f44	cbz	x0, 0x69f54
0000000000069f48	ldr	x8, [x0]
0000000000069f4c	ldr	x8, [x8, #0x8]
0000000000069f50	blr	x8
0000000000069f54	add	x27, x24, #0x30
0000000000069f58	ldrsb	w8, [x24, #0x47]
0000000000069f5c	tbz	w8, #0x1f, 0x69f68
0000000000069f60	ldr	x0, [x27]
0000000000069f64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000069f68	ldr	q0, [x19]
0000000000069f6c	str	q0, [x27]
0000000000069f70	ldr	x8, [x19, #0x10]
0000000000069f74	str	x8, [x27, #0x10]
0000000000069f78	strb	wzr, [sp, #0x6f]
0000000000069f7c	strb	wzr, [sp, #0x58]
0000000000069f80	ldr	x1, [sp, #0x38]
0000000000069f84	mov	x0, x21
0000000000069f88	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000069f8c	ldrsb	w8, [sp, #0x2f]
0000000000069f90	tbz	w8, #0x1f, 0x69f9c
0000000000069f94	ldr	x0, [sp, #0x18]
0000000000069f98	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000069f9c	ldr	x0, [sp]
0000000000069fa0	cbz	x0, 0x69fac
0000000000069fa4	str	x0, [sp, #0x8]
0000000000069fa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000069fac	ldrsb	w8, [sp, #0x6f]
0000000000069fb0	tbz	w8, #0x1f, 0x69fbc
0000000000069fb4	ldr	x0, [sp, #0x58]
0000000000069fb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000069fbc	ldr	x0, [sp, #0x50]
0000000000069fc0	str	xzr, [sp, #0x50]
0000000000069fc4	cbz	x0, 0x69fd4
0000000000069fc8	ldr	x8, [x0]
0000000000069fcc	ldr	x8, [x8, #0x8]
0000000000069fd0	blr	x8
0000000000069fd4	str	x28, [sp, #0x70]
0000000000069fd8	mov	x0, x22
0000000000069fdc	bl	0x573610 ; symbol stub for: __ZN10ccSetArrayD1Ev
0000000000069fe0	ldr	x0, [sp, #0x90]
0000000000069fe4	cbz	x0, 0x69ff0
0000000000069fe8	str	x0, [sp, #0x98]
0000000000069fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000069ff0	add	x0, sp, #0x70
0000000000069ff4	bl	0x5748c4 ; symbol stub for: __ZN8ccObjectD2Ev
0000000000069ff8	ldr	x9, [x26, #0x8]
0000000000069ffc	cbz	x9, 0x6a010
000000000006a000	mov	x8, x9
000000000006a004	ldr	x9, [x9]
000000000006a008	cbnz	x9, 0x6a000
000000000006a00c	b	0x6a024
000000000006a010	ldr	x8, [x26, #0x10]
000000000006a014	ldr	x9, [x8]
000000000006a018	cmp	x9, x26
000000000006a01c	mov	x26, x8
000000000006a020	b.ne	0x6a010
000000000006a024	mov	x26, x8
000000000006a028	cmp	x8, x25
000000000006a02c	b.ne	0x69e88
000000000006a030	ldp	x29, x30, [sp, #0x150]
000000000006a034	ldp	x20, x19, [sp, #0x140]
000000000006a038	ldp	x22, x21, [sp, #0x130]
000000000006a03c	ldp	x24, x23, [sp, #0x120]
000000000006a040	ldp	x26, x25, [sp, #0x110]
000000000006a044	ldp	x28, x27, [sp, #0x100]
000000000006a048	add	sp, sp, #0x160
000000000006a04c	ret
000000000006a050	mov	w0, #0x20
000000000006a054	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000006a058	mov	x20, x0
000000000006a05c	adrp	x1, 1452 ; 0x616000
000000000006a060	add	x1, x1, #0x43d ; literal pool for: "fragment->GetCcMolecule()"
000000000006a064	add	x0, sp, #0x70
000000000006a068	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000006a06c	adrp	x1, 1452 ; 0x616000
000000000006a070	add	x1, x1, #0x457 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/DocumentFragmentStripper.cpp"
000000000006a074	mov	x0, sp
000000000006a078	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000006a07c	mov	w21, #0x1
000000000006a080	add	x1, sp, #0x70
000000000006a084	mov	x2, sp
000000000006a088	mov	x0, x20
000000000006a08c	mov	w3, #0xa2
000000000006a090	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000006a094	mov	w21, #0x0
000000000006a098	adrp	x1, 1552 ; 0x67a000
000000000006a09c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000006a0a0	adrp	x2, 1551 ; 0x679000
000000000006a0a4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000006a0a8	mov	x0, x20
000000000006a0ac	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000006a0b0	b	0x6a0e4
000000000006a0b4	mov	w0, #0x10
000000000006a0b8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000006a0bc	mov	x20, x0
000000000006a0c0	adrp	x1, 1452 ; 0x616000
000000000006a0c4	add	x1, x1, #0x4d2 ; literal pool for: "Each fragment in the source document must be a single connected component"
000000000006a0c8	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000006a0cc	adrp	x1, 1552 ; 0x67a000
000000000006a0d0	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000006a0d4	adrp	x2, 1552 ; 0x67a000
000000000006a0d8	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000006a0dc	mov	x0, x20
000000000006a0e0	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000006a0e4	brk	#0x1
000000000006a0e8	mov	x19, x0
000000000006a0ec	ldrsb	w8, [sp, #0x17]
000000000006a0f0	tbz	w8, #0x1f, 0x6a0fc
000000000006a0f4	ldr	x0, [sp]
000000000006a0f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a0fc	ldrsb	w8, [sp, #0x87]
000000000006a100	tbz	w8, #0x1f, 0x6a114
000000000006a104	ldr	x0, [sp, #0x70]
000000000006a108	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a10c	tbnz	w21, #0x0, 0x6a14c
000000000006a110	b	0x6a1a8
000000000006a114	cbnz	w21, 0x6a14c
000000000006a118	b	0x6a1a8
000000000006a11c	mov	x19, x0
000000000006a120	ldrsb	w8, [sp, #0x87]
000000000006a124	tbz	w8, #0x1f, 0x6a14c
000000000006a128	ldr	x0, [sp, #0x70]
000000000006a12c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a130	b	0x6a14c
000000000006a134	b	0x6a158
000000000006a138	mov	x19, x0
000000000006a13c	mov	x0, x20
000000000006a140	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000006a144	b	0x6a1a0
000000000006a148	mov	x19, x0
000000000006a14c	mov	x0, x20
000000000006a150	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000006a154	b	0x6a1a8
000000000006a158	mov	x19, x0
000000000006a15c	b	0x6a1a0
000000000006a160	b	0x6a164
000000000006a164	mov	x19, x0
000000000006a168	b	0x6a178
000000000006a16c	mov	x19, x0
000000000006a170	mov	x0, sp
000000000006a174	bl	__ZN20IdentityScreenHasherD1Ev
000000000006a178	ldrsb	w8, [sp, #0x6f]
000000000006a17c	tbz	w8, #0x1f, 0x6a188
000000000006a180	ldr	x0, [sp, #0x58]
000000000006a184	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a188	ldr	x0, [sp, #0x50]
000000000006a18c	str	xzr, [sp, #0x50]
000000000006a190	cbz	x0, 0x6a1a0
000000000006a194	ldr	x8, [x0]
000000000006a198	ldr	x8, [x8, #0x8]
000000000006a19c	blr	x8
000000000006a1a0	add	x0, sp, #0x70
000000000006a1a4	bl	__ZN16ccFragEnumeratorD1Ev
000000000006a1a8	mov	x0, x19
000000000006a1ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentFragmentStripper::RemoveAllGrouping(DocumentBase&) const`

- **符号原名**：`__ZNK24DocumentFragmentStripper17RemoveAllGroupingER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
0000000000069ca0	sub	sp, sp, #0x70
0000000000069ca4	stp	x22, x21, [sp, #0x40]
0000000000069ca8	stp	x20, x19, [sp, #0x50]
0000000000069cac	stp	x29, x30, [sp, #0x60]
0000000000069cb0	add	x29, sp, #0x60
0000000000069cb4	mov	x0, x1
0000000000069cb8	add	x8, sp, #0x28
0000000000069cbc	stp	xzr, xzr, [sp, #0x30]
0000000000069cc0	add	x20, x8, #0x8
0000000000069cc4	str	x20, [sp, #0x28]
0000000000069cc8	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000069ccc	mov	x19, x0
0000000000069cd0	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
0000000000069cd4	ldr	x1, [x19, #0xa0]
0000000000069cd8	add	x19, sp, #0x10
0000000000069cdc	add	x0, sp, #0x10
0000000000069ce0	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000069ce4	ldr	x21, [sp, #0x10]
0000000000069ce8	add	x19, x19, #0x8
0000000000069cec	cmp	x21, x19
0000000000069cf0	b.eq	0x69d64
0000000000069cf4	ldr	x0, [x21, #0x20]
0000000000069cf8	ldr	x8, [x0, #0x30]
0000000000069cfc	str	x8, [sp, #0x8]
0000000000069d00	cbz	x8, 0x69d2c
0000000000069d04	ldr	x8, [x0]
0000000000069d08	ldr	x8, [x8, #0x1a0]
0000000000069d0c	mov	x1, #0x0
0000000000069d10	blr	x8
0000000000069d14	add	x0, sp, #0x28
0000000000069d18	add	x1, sp, #0x8
0000000000069d1c	add	x2, sp, #0x8
0000000000069d20	bl	__ZNSt3__16__treeIP16CDGroupLikeThingNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000069d24	ldr	x0, [sp, #0x8]
0000000000069d28	b	0x69cf8
0000000000069d2c	ldr	x9, [x21, #0x8]
0000000000069d30	cbz	x9, 0x69d44
0000000000069d34	mov	x8, x9
0000000000069d38	ldr	x9, [x9]
0000000000069d3c	cbnz	x9, 0x69d34
0000000000069d40	b	0x69d58
0000000000069d44	ldr	x8, [x21, #0x10]
0000000000069d48	ldr	x9, [x8]
0000000000069d4c	cmp	x9, x21
0000000000069d50	mov	x21, x8
0000000000069d54	b.ne	0x69d44
0000000000069d58	mov	x21, x8
0000000000069d5c	cmp	x8, x19
0000000000069d60	b.ne	0x69cf4
0000000000069d64	ldr	x19, [sp, #0x28]
0000000000069d68	cmp	x19, x20
0000000000069d6c	b.eq	0x69db8
0000000000069d70	ldr	x0, [x19, #0x20]
0000000000069d74	ldr	x8, [x0]
0000000000069d78	ldr	x8, [x8, #0x270]
0000000000069d7c	blr	x8
0000000000069d80	ldr	x9, [x19, #0x8]
0000000000069d84	cbz	x9, 0x69d98
0000000000069d88	mov	x8, x9
0000000000069d8c	ldr	x9, [x9]
0000000000069d90	cbnz	x9, 0x69d88
0000000000069d94	b	0x69dac
0000000000069d98	ldr	x8, [x19, #0x10]
0000000000069d9c	ldr	x9, [x8]
0000000000069da0	cmp	x9, x19
0000000000069da4	mov	x19, x8
0000000000069da8	b.ne	0x69d98
0000000000069dac	mov	x19, x8
0000000000069db0	cmp	x8, x20
0000000000069db4	b.ne	0x69d70
0000000000069db8	ldr	x1, [sp, #0x18]
0000000000069dbc	add	x0, sp, #0x10
0000000000069dc0	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000069dc4	ldr	x1, [sp, #0x30]
0000000000069dc8	add	x0, sp, #0x28
0000000000069dcc	bl	__ZNSt3__16__treeIP16CDGroupLikeThingNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000069dd0	ldp	x29, x30, [sp, #0x60]
0000000000069dd4	ldp	x20, x19, [sp, #0x50]
0000000000069dd8	ldp	x22, x21, [sp, #0x40]
0000000000069ddc	add	sp, sp, #0x70
0000000000069de0	ret
0000000000069de4	mov	x19, x0
0000000000069de8	b	0x69e00
0000000000069dec	b	0x69df0
0000000000069df0	mov	x19, x0
0000000000069df4	ldr	x1, [sp, #0x18]
0000000000069df8	add	x0, sp, #0x10
0000000000069dfc	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000069e00	ldr	x1, [sp, #0x30]
0000000000069e04	add	x0, sp, #0x28
0000000000069e08	bl	__ZNSt3__16__treeIP16CDGroupLikeThingNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000069e0c	mov	x0, x19
0000000000069e10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentFragmentStripper::StripDocumentAndReportWhatWasRemoved(DocumentBase&)`

- **符号原名**：`__ZN24DocumentFragmentStripper36StripDocumentAndReportWhatWasRemovedER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
0000000000069b98	sub	sp, sp, #0x90
0000000000069b9c	stp	x24, x23, [sp, #0x50]
0000000000069ba0	stp	x22, x21, [sp, #0x60]
0000000000069ba4	stp	x20, x19, [sp, #0x70]
0000000000069ba8	stp	x29, x30, [sp, #0x80]
0000000000069bac	add	x29, sp, #0x80
0000000000069bb0	mov	x20, x1
0000000000069bb4	mov	x21, x0
0000000000069bb8	mov	x19, x8
0000000000069bbc	bl	__ZN24DocumentFragmentStripper17ClearMatchResultsEv
0000000000069bc0	mov	x1, x20
0000000000069bc4	bl	__ZNK24DocumentFragmentStripper17RemoveAllGroupingER12DocumentBase
0000000000069bc8	mov	x0, x20
0000000000069bcc	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000069bd0	mov	x1, x0
0000000000069bd4	mov	x0, sp
0000000000069bd8	bl	__ZN15BracketAnalyzerC1ERK11CdSelection
0000000000069bdc	add	x23, sp, #0x38
0000000000069be0	add	x8, sp, #0x38
0000000000069be4	mov	x0, sp
0000000000069be8	bl	__ZNK15BracketAnalyzer22GetFragmentMultipliersEv
0000000000069bec	mov	x24, x21
0000000000069bf0	ldr	x1, [x24, #0x68]!
0000000000069bf4	sub	x22, x24, #0x8
0000000000069bf8	mov	x0, x22
0000000000069bfc	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragmentdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000069c00	ldp	x8, x1, [sp, #0x38]
0000000000069c04	stp	x8, x1, [x24, #-0x8]
0000000000069c08	ldr	x8, [sp, #0x48]
0000000000069c0c	str	x8, [x24, #0x8]
0000000000069c10	cbz	x8, 0x69c2c
0000000000069c14	add	x8, x23, #0x8
0000000000069c18	str	x24, [x1, #0x10]
0000000000069c1c	str	x8, [sp, #0x38]
0000000000069c20	stp	xzr, xzr, [x8]
0000000000069c24	mov	x1, #0x0
0000000000069c28	b	0x69c30
0000000000069c2c	str	x24, [x22]
0000000000069c30	add	x0, sp, #0x38
0000000000069c34	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragmentdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000069c38	mov	x0, sp
0000000000069c3c	bl	__ZN15BracketAnalyzerD1Ev
0000000000069c40	mov	x0, x21
0000000000069c44	mov	x1, x20
0000000000069c48	bl	__ZN24DocumentFragmentStripper30DecomposeDocumentIntoFragmentsERK12DocumentBase
0000000000069c4c	mov	x8, x19
0000000000069c50	mov	x0, x21
0000000000069c54	bl	__ZN24DocumentFragmentStripper17StripMatchedItemsEv
0000000000069c58	mov	x1, x20
0000000000069c5c	bl	__ZN24DocumentFragmentStripper19RemoveEmptyBracketsER12DocumentBase
0000000000069c60	ldp	x29, x30, [sp, #0x80]
0000000000069c64	ldp	x20, x19, [sp, #0x70]
0000000000069c68	ldp	x22, x21, [sp, #0x60]
0000000000069c6c	ldp	x24, x23, [sp, #0x50]
0000000000069c70	add	sp, sp, #0x90
0000000000069c74	ret
0000000000069c78	mov	x20, x0
0000000000069c7c	str	x19, [sp]
0000000000069c80	mov	x0, sp
0000000000069c84	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper12ItemStrippedENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000069c88	b	0x69c98
0000000000069c8c	mov	x20, x0
0000000000069c90	mov	x0, sp
0000000000069c94	bl	__ZN15BracketAnalyzerD1Ev
0000000000069c98	mov	x0, x20
0000000000069c9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentFragmentStripper::StripMatchedItems()`

- **符号原名**：`__ZN24DocumentFragmentStripper17StripMatchedItemsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
000000000006a1b0	sub	sp, sp, #0x50
000000000006a1b4	stp	x24, x23, [sp, #0x10]
000000000006a1b8	stp	x22, x21, [sp, #0x20]
000000000006a1bc	stp	x20, x19, [sp, #0x30]
000000000006a1c0	stp	x29, x30, [sp, #0x40]
000000000006a1c4	add	x29, sp, #0x40
000000000006a1c8	mov	x19, x8
000000000006a1cc	stp	xzr, xzr, [x8]
000000000006a1d0	str	xzr, [x8, #0x10]
000000000006a1d4	ldp	x8, x9, [x0]
000000000006a1d8	cmp	x9, x8
000000000006a1dc	b.eq	0x6a23c
000000000006a1e0	mov	x20, x0
000000000006a1e4	mov	x21, #0x0
000000000006a1e8	mov	x22, #0x0
000000000006a1ec	mov	x23, #0x0
000000000006a1f0	mov	x24, #-0x5555555555555556
000000000006a1f4	movk	x24, #0xaaab
000000000006a1f8	add	x1, x8, x22
000000000006a1fc	ldr	x8, [x20, #0x30]
000000000006a200	add	x2, x8, x21
000000000006a204	mov	x0, x20
000000000006a208	mov	x3, x19
000000000006a20c	bl	__ZN24DocumentFragmentStripper12StripOneItemERKNS_11ItemToStripERKNS_20InternalMatchingDataERNSt3__16vectorINS_12ItemStrippedENS6_9allocatorIS8_EEEE
000000000006a210	ldr	x8, [x20, #0x58]
000000000006a214	cbz	x8, 0x6a23c
000000000006a218	add	x23, x23, #0x1
000000000006a21c	ldp	x8, x9, [x20]
000000000006a220	sub	x9, x9, x8
000000000006a224	asr	x9, x9, #4
000000000006a228	mul	x9, x9, x24
000000000006a22c	add	x22, x22, #0x30
000000000006a230	add	x21, x21, #0x20
000000000006a234	cmp	x23, x9
000000000006a238	b.lo	0x6a1f8
000000000006a23c	ldp	x29, x30, [sp, #0x40]
000000000006a240	ldp	x20, x19, [sp, #0x30]
000000000006a244	ldp	x22, x21, [sp, #0x20]
000000000006a248	ldp	x24, x23, [sp, #0x10]
000000000006a24c	add	sp, sp, #0x50
000000000006a250	ret
000000000006a254	mov	x20, x0
000000000006a258	str	x19, [sp, #0x8]
000000000006a25c	add	x0, sp, #0x8
000000000006a260	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper12ItemStrippedENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000006a264	mov	x0, x20
000000000006a268	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentFragmentStripper::ItemToStrip* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<DocumentFragmentStripper::ItemToStrip>, DocumentFragmentStripper::ItemToStrip*, DocumentFragmentStripper::ItemToStrip*, DocumentFragmentStripper::ItemToStrip*>(std::__1::allocator<DocumentFragmentStripper::ItemToStrip>&, DocumentFragmentStripper::ItemToStrip*, DocumentFragmentStripper::ItemToStrip*, DocumentFragmentStripper::ItemToStrip*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN24DocumentFragmentStripper11ItemToStripEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000006b368	sub	sp, sp, #0x60
000000000006b36c	stp	x22, x21, [sp, #0x30]
000000000006b370	stp	x20, x19, [sp, #0x40]
000000000006b374	stp	x29, x30, [sp, #0x50]
000000000006b378	add	x29, sp, #0x50
000000000006b37c	mov	x19, x3
000000000006b380	stp	x3, x3, [sp, #0x20]
000000000006b384	add	x8, sp, #0x20
000000000006b388	stp	x0, x8, [sp]
000000000006b38c	add	x8, sp, #0x28
000000000006b390	str	x8, [sp, #0x10]
000000000006b394	strb	wzr, [sp, #0x18]
000000000006b398	cmp	x1, x2
000000000006b39c	b.eq	0x6b3d4
000000000006b3a0	mov	x20, x2
000000000006b3a4	mov	x21, x1
000000000006b3a8	mov	x22, x0
000000000006b3ac	mov	x0, x22
000000000006b3b0	mov	x1, x19
000000000006b3b4	mov	x2, x21
000000000006b3b8	bl	__ZNSt3__19allocatorIN24DocumentFragmentStripper11ItemToStripEE9constructB8ue170006IS2_JRS2_EEEvPT_DpOT0_
000000000006b3bc	add	x21, x21, #0x30
000000000006b3c0	ldr	x8, [sp, #0x28]
000000000006b3c4	add	x19, x8, #0x30
000000000006b3c8	str	x19, [sp, #0x28]
000000000006b3cc	cmp	x21, x20
000000000006b3d0	b.ne	0x6b3ac
000000000006b3d4	mov	w8, #0x1
000000000006b3d8	strb	w8, [sp, #0x18]
000000000006b3dc	mov	x0, sp
000000000006b3e0	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN24DocumentFragmentStripper11ItemToStripEEEPS4_EEED2B8ue170006Ev
000000000006b3e4	mov	x0, x19
000000000006b3e8	ldp	x29, x30, [sp, #0x50]
000000000006b3ec	ldp	x20, x19, [sp, #0x40]
000000000006b3f0	ldp	x22, x21, [sp, #0x30]
000000000006b3f4	add	sp, sp, #0x60
000000000006b3f8	ret
000000000006b3fc	mov	x19, x0
000000000006b400	mov	x0, sp
000000000006b404	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN24DocumentFragmentStripper11ItemToStripEEEPS4_EEED2B8ue170006Ev
000000000006b408	mov	x0, x19
000000000006b40c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentFragmentStripper::SetStripList(std::__1::vector<DocumentFragmentStripper::ItemToStrip, std::__1::allocator<DocumentFragmentStripper::ItemToStrip>> const&)`

- **符号原名**：`__ZN24DocumentFragmentStripper12SetStripListERKNSt3__16vectorINS_11ItemToStripENS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000000695d0	sub	sp, sp, #0x50
00000000000695d4	stp	x22, x21, [sp, #0x20]
00000000000695d8	stp	x20, x19, [sp, #0x30]
00000000000695dc	stp	x29, x30, [sp, #0x40]
00000000000695e0	add	x29, sp, #0x40
00000000000695e4	mov	x20, x1
00000000000695e8	mov	x19, x0
00000000000695ec	bl	__ZN24DocumentFragmentStripper14ClearInputDataEv
00000000000695f0	mov	x21, sp
00000000000695f4	mov	x8, sp
00000000000695f8	mov	x1, x20
00000000000695fc	bl	__ZN24DocumentFragmentStripper17ValidateInputListERKNSt3__16vectorINS_11ItemToStripENS0_9allocatorIS2_EEEE
0000000000069600	add	x0, x19, #0x30
0000000000069604	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper20InternalMatchingDataENS_9allocatorIS2_EEE13__vdeallocateEv
0000000000069608	ldr	q0, [sp]
000000000006960c	str	q0, [x19, #0x30]
0000000000069610	ldr	x8, [sp, #0x10]
0000000000069614	str	x8, [x19, #0x40]
0000000000069618	stp	xzr, xzr, [sp]
000000000006961c	stp	xzr, x21, [sp, #0x10]
0000000000069620	add	x0, sp, #0x18
0000000000069624	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper20InternalMatchingDataENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000069628	cmp	x19, x20
000000000006962c	b.eq	0x69650
0000000000069630	ldp	x1, x2, [x20]
0000000000069634	sub	x8, x2, x1
0000000000069638	asr	x8, x8, #4
000000000006963c	mov	x9, #-0x5555555555555556
0000000000069640	movk	x9, #0xaaab
0000000000069644	mul	x3, x8, x9
0000000000069648	mov	x0, x19
000000000006964c	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper11ItemToStripENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
0000000000069650	ldp	x29, x30, [sp, #0x40]
0000000000069654	ldp	x20, x19, [sp, #0x30]
0000000000069658	ldp	x22, x21, [sp, #0x20]
000000000006965c	add	sp, sp, #0x50
0000000000069660	ret
```

### `DocumentFragmentStripper::ClearInputData()`

- **符号原名**：`__ZN24DocumentFragmentStripper14ClearInputDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000000694ec	stp	x22, x21, [sp, #-0x30]!
00000000000694f0	stp	x20, x19, [sp, #0x10]
00000000000694f4	stp	x29, x30, [sp, #0x20]
00000000000694f8	add	x29, sp, #0x20
00000000000694fc	mov	x19, x0
0000000000069500	ldp	x22, x20, [x0]
0000000000069504	cmp	x20, x22
0000000000069508	b.eq	0x69528
000000000006950c	add	x21, x19, #0x10
0000000000069510	sub	x20, x20, #0x30
0000000000069514	mov	x0, x21
0000000000069518	mov	x1, x20
000000000006951c	bl	__ZNSt3__19allocatorIN24DocumentFragmentStripper11ItemToStripEE7destroyB8ue170006EPS2_
0000000000069520	cmp	x20, x22
0000000000069524	b.ne	0x69510
0000000000069528	str	x22, [x19, #0x8]
000000000006952c	ldp	x22, x20, [x19, #0x30]
0000000000069530	cmp	x20, x22
0000000000069534	b.eq	0x69554
0000000000069538	add	x21, x19, #0x40
000000000006953c	sub	x20, x20, #0x20
0000000000069540	mov	x0, x21
0000000000069544	mov	x1, x20
0000000000069548	bl	__ZNSt3__19allocatorIN24DocumentFragmentStripper20InternalMatchingDataEE7destroyB8ue170006EPS2_
000000000006954c	cmp	x20, x22
0000000000069550	b.ne	0x6953c
0000000000069554	str	x22, [x19, #0x38]
0000000000069558	ldp	x29, x30, [sp, #0x20]
000000000006955c	ldp	x20, x19, [sp, #0x10]
0000000000069560	ldp	x22, x21, [sp], #0x30
0000000000069564	ret
```

### `DocumentFragmentStripper::RemoveEmptyBrackets(DocumentBase&)`

- **符号原名**：`__ZN24DocumentFragmentStripper19RemoveEmptyBracketsER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000006a26c	sub	sp, sp, #0x60
000000000006a270	stp	x20, x19, [sp, #0x40]
000000000006a274	stp	x29, x30, [sp, #0x50]
000000000006a278	add	x29, sp, #0x50
000000000006a27c	mov	x0, x1
000000000006a280	bl	__ZNK12DocumentBase10AllObjectsEv
000000000006a284	mov	x1, x0
000000000006a288	add	x0, sp, #0x8
000000000006a28c	bl	__ZN15BracketAnalyzerC1ERK11CdSelection
000000000006a290	ldp	x19, x20, [sp, #0x10]
000000000006a294	cmp	x19, x20
000000000006a298	b.eq	0x6a2bc
000000000006a29c	ldr	x8, [x19]
000000000006a2a0	ldr	x9, [x8, #0xb8]
000000000006a2a4	cbnz	x9, 0x6a2b4
000000000006a2a8	ldr	x1, [x8, #0x30]
000000000006a2ac	ldr	x0, [x1, #0x70]
000000000006a2b0	bl	__ZN4Page12RemoveObjectEP8CDObject
000000000006a2b4	add	x19, x19, #0x8
000000000006a2b8	b	0x6a294
000000000006a2bc	add	x0, sp, #0x8
000000000006a2c0	bl	__ZN15BracketAnalyzerD1Ev
000000000006a2c4	ldp	x29, x30, [sp, #0x50]
000000000006a2c8	ldp	x20, x19, [sp, #0x40]
000000000006a2cc	add	sp, sp, #0x60
000000000006a2d0	ret
000000000006a2d4	mov	x19, x0
000000000006a2d8	add	x0, sp, #0x8
000000000006a2dc	bl	__ZN15BracketAnalyzerD1Ev
000000000006a2e0	mov	x0, x19
000000000006a2e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentFragmentStripper::~DocumentFragmentStripper()`

- **符号原名**：`__ZN24DocumentFragmentStripperD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000069474	sub	sp, sp, #0x30
0000000000069478	stp	x20, x19, [sp, #0x10]
000000000006947c	stp	x29, x30, [sp, #0x20]
0000000000069480	add	x29, sp, #0x20
0000000000069484	mov	x19, x0
0000000000069488	bl	__ZN24DocumentFragmentStripper14ClearInputDataEv
000000000006948c	mov	x0, x19
0000000000069490	bl	__ZN24DocumentFragmentStripper17ClearMatchResultsEv
0000000000069494	add	x0, x19, #0x60
0000000000069498	ldr	x1, [x19, #0x68]
000000000006949c	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragmentdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000694a0	add	x0, x19, #0x48
00000000000694a4	ldr	x1, [x19, #0x50]
00000000000694a8	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragmentN24DocumentFragmentStripper20InternalMatchingDataEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000694ac	add	x8, x19, #0x30
00000000000694b0	str	x8, [sp, #0x8]
00000000000694b4	add	x0, sp, #0x8
00000000000694b8	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper20InternalMatchingDataENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000000694bc	add	x8, x19, #0x18
00000000000694c0	str	x8, [sp, #0x8]
00000000000694c4	add	x0, sp, #0x8
00000000000694c8	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper12ItemStrippedENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000000694cc	str	x19, [sp, #0x8]
00000000000694d0	add	x0, sp, #0x8
00000000000694d4	bl	__ZNSt3__16vectorIN24DocumentFragmentStripper11ItemToStripENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000000694d8	mov	x0, x19
00000000000694dc	ldp	x29, x30, [sp, #0x20]
00000000000694e0	ldp	x20, x19, [sp, #0x10]
00000000000694e4	add	sp, sp, #0x30
00000000000694e8	ret
```

### `DocumentFragmentStripper::DisconnectedStructureException::DisconnectedStructureException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24DocumentFragmentStripper30DisconnectedStructureExceptionC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000069404	stp	x20, x19, [sp, #-0x20]!
0000000000069408	stp	x29, x30, [sp, #0x10]
000000000006940c	add	x29, sp, #0x10
0000000000069410	mov	x19, x0
0000000000069414	adrp	x8, 1557 ; 0x67e000
0000000000069418	add	x8, x8, #0xd98
000000000006941c	add	x8, x8, #0x10
0000000000069420	str	x8, [x0], #0x8
0000000000069424	ldrsb	w8, [x1, #0x17]
0000000000069428	tbnz	w8, #0x1f, 0x69440
000000000006942c	ldr	q0, [x1]
0000000000069430	ldr	x8, [x1, #0x10]
0000000000069434	str	x8, [x0, #0x10]
0000000000069438	str	q0, [x0]
000000000006943c	b	0x6944c
0000000000069440	ldp	x8, x2, [x1]
0000000000069444	mov	x1, x8
0000000000069448	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000006944c	mov	x0, x19
0000000000069450	ldp	x29, x30, [sp, #0x10]
0000000000069454	ldp	x20, x19, [sp], #0x20
0000000000069458	ret
000000000006945c	mov	x20, x0
0000000000069460	mov	x0, x19
0000000000069464	bl	0x575968 ; symbol stub for: __ZNSt9exceptionD2Ev
0000000000069468	mov	x0, x20
000000000006946c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentFragmentStripper::ClearMatchResults()`

- **符号原名**：`__ZN24DocumentFragmentStripper17ClearMatchResultsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000069568	stp	x22, x21, [sp, #-0x30]!
000000000006956c	stp	x20, x19, [sp, #0x10]
0000000000069570	stp	x29, x30, [sp, #0x20]
0000000000069574	add	x29, sp, #0x20
0000000000069578	mov	x19, x0
000000000006957c	ldp	x22, x20, [x0, #0x18]
0000000000069580	cmp	x20, x22
0000000000069584	b.eq	0x695a4
0000000000069588	add	x21, x19, #0x28
000000000006958c	sub	x20, x20, #0x38
0000000000069590	mov	x0, x21
0000000000069594	mov	x1, x20
0000000000069598	bl	__ZNSt3__19allocatorIN24DocumentFragmentStripper12ItemStrippedEE7destroyB8ue170006EPS2_
000000000006959c	cmp	x20, x22
00000000000695a0	b.ne	0x6958c
00000000000695a4	ldr	x1, [x19, #0x50]!
00000000000695a8	stur	x22, [x19, #-0x30]
00000000000695ac	sub	x0, x19, #0x8
00000000000695b0	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragmentN24DocumentFragmentStripper20InternalMatchingDataEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000695b4	stp	x19, xzr, [x19, #-0x8]
00000000000695b8	str	xzr, [x19, #0x8]
00000000000695bc	ldp	x29, x30, [sp, #0x20]
00000000000695c0	ldp	x20, x19, [sp, #0x10]
00000000000695c4	ldp	x22, x21, [sp], #0x30
00000000000695c8	ret
```

### `DocumentFragmentStripper::DisconnectedStructureException::~DisconnectedStructureException()`

- **符号原名**：`__ZN24DocumentFragmentStripper30DisconnectedStructureExceptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000006a878	stp	x20, x19, [sp, #-0x20]!
000000000006a87c	stp	x29, x30, [sp, #0x10]
000000000006a880	add	x29, sp, #0x10
000000000006a884	mov	x19, x0
000000000006a888	adrp	x8, 1556 ; 0x67e000
000000000006a88c	add	x8, x8, #0xd98
000000000006a890	add	x8, x8, #0x10
000000000006a894	str	x8, [x0]
000000000006a898	ldrsb	w8, [x0, #0x1f]
000000000006a89c	tbz	w8, #0x1f, 0x6a8a8
000000000006a8a0	ldr	x0, [x19, #0x8]
000000000006a8a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a8a8	mov	x0, x19
000000000006a8ac	bl	0x575968 ; symbol stub for: __ZNSt9exceptionD2Ev
000000000006a8b0	ldp	x29, x30, [sp, #0x10]
000000000006a8b4	ldp	x20, x19, [sp], #0x20
000000000006a8b8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `DocumentFragmentStripper::DisconnectedStructureException::~DisconnectedStructureException()`

- **符号原名**：`__ZN24DocumentFragmentStripper30DisconnectedStructureExceptionD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000006a2e8	stp	x20, x19, [sp, #-0x20]!
000000000006a2ec	stp	x29, x30, [sp, #0x10]
000000000006a2f0	add	x29, sp, #0x10
000000000006a2f4	mov	x19, x0
000000000006a2f8	adrp	x8, 1556 ; 0x67e000
000000000006a2fc	add	x8, x8, #0xd98
000000000006a300	add	x8, x8, #0x10
000000000006a304	str	x8, [x0]
000000000006a308	ldrsb	w8, [x0, #0x1f]
000000000006a30c	tbz	w8, #0x1f, 0x6a318
000000000006a310	ldr	x0, [x19, #0x8]
000000000006a314	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a318	mov	x0, x19
000000000006a31c	ldp	x29, x30, [sp, #0x10]
000000000006a320	ldp	x20, x19, [sp], #0x20
000000000006a324	b	0x575968 ; symbol stub for: __ZNSt9exceptionD2Ev
```

### `DocumentFragmentStripper::ItemStripped::~ItemStripped()`

- **符号原名**：`__ZN24DocumentFragmentStripper12ItemStrippedD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000006a838	stp	x20, x19, [sp, #-0x20]!
000000000006a83c	stp	x29, x30, [sp, #0x10]
000000000006a840	add	x29, sp, #0x10
000000000006a844	mov	x19, x0
000000000006a848	ldrsb	w8, [x0, #0x2f]
000000000006a84c	tbz	w8, #0x1f, 0x6a858
000000000006a850	ldr	x0, [x19, #0x18]
000000000006a854	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a858	ldrsb	w8, [x19, #0x17]
000000000006a85c	tbz	w8, #0x1f, 0x6a868
000000000006a860	ldr	x0, [x19]
000000000006a864	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a868	mov	x0, x19
000000000006a86c	ldp	x29, x30, [sp, #0x10]
000000000006a870	ldp	x20, x19, [sp], #0x20
000000000006a874	ret
```

### `DocumentFragmentStripper::DisconnectedStructureException::what() const`

- **符号原名**：`__ZNK24DocumentFragmentStripper30DisconnectedStructureException4whatEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000006a8bc	mov	x8, x0
000000000006a8c0	add	x0, x0, #0x8
000000000006a8c4	ldrsb	w8, [x8, #0x1f]
000000000006a8c8	tbnz	w8, #0x1f, 0x6a8d0
000000000006a8cc	ret
000000000006a8d0	ldr	x0, [x0]
000000000006a8d4	ret
```


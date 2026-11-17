# 类反汇编规范：`lmsMstSearch`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `lmsMstSearch::WriteCDXML(ccMoleculeOrReaction const*, bool)` | 105 | Complex |
| `lmsMstSearch::~lmsMstSearch()` | 27 | Medium |
| `lmsMstSearch::Close()` | 18 | Medium |
| `lmsMstSearch::~lmsMstSearch()` | 1 | Trivial/Inline |
| `lmsMstSearch::SetMolDBMst(MolDB_Mst*)` | 19 | Medium |
| `lmsMstSearch::CreatePriv(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 154 | Complex |
| `lmsMstSearch::Exists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 5 | Medium |
| `lmsMstSearch::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)` | 146 | Complex |
| `lmsMstSearch::IsOpen()` | 6 | Medium |
| `lmsMstSearch::FixLabelsAndBrackets(ccMoleculeOrReaction*)` | 210 | Complex |
| `lmsMstSearch::StreamToMoleculeOrReaction(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 149 | Complex |
| `lmsMstSearch::Add(int&, ccMoleculeOrReaction&)` | 57 | Complex |
| `lmsMstSearch::Add(int&, std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 78 | Complex |
| `lmsMstSearch::Search(int, std::__1::vector<boost::shared_ptr<lmsStructureHit>, std::__1::allocator<boost::shared_ptr<lmsStructureHit>>>&)` | 159 | Complex |
| `lmsMstSearch::Search(ccMoleculeOrReaction const&, ccSearchOptions const&, std::__1::vector<boost::shared_ptr<lmsStructureHit>, std::__1::allocator<boost::shared_ptr<lmsStructureHit>>>&, csTimeout*, bool*)` | 271 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `lmsMstSearch::Search(ccMoleculeOrReaction const&, ccSearchOptions const&, std::__1::vector<boost::shared_ptr<lmsStructureHit>, std::__1::allocator<boost::shared_ptr<lmsStructureHit>>>&, csTimeout*, bool*)`

- **符号原名**：`__ZN12lmsMstSearch6SearchERK20ccMoleculeOrReactionRK15ccSearchOptionsRNSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS6_9allocatorISB_EEEEP9csTimeoutPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：271 行

```asm
000000000014c048	sub	sp, sp, #0x130
000000000014c04c	stp	d11, d10, [sp, #0xb0]
000000000014c050	stp	d9, d8, [sp, #0xc0]
000000000014c054	stp	x28, x27, [sp, #0xd0]
000000000014c058	stp	x26, x25, [sp, #0xe0]
000000000014c05c	stp	x24, x23, [sp, #0xf0]
000000000014c060	stp	x22, x21, [sp, #0x100]
000000000014c064	stp	x20, x19, [sp, #0x110]
000000000014c068	stp	x29, x30, [sp, #0x120]
000000000014c06c	add	x29, sp, #0x120
000000000014c070	mov	x20, x0
000000000014c074	sub	x8, x29, #0x71
000000000014c078	cmp	x5, #0x0
000000000014c07c	csel	x24, x8, x5, eq
000000000014c080	strb	wzr, [x24]
000000000014c084	ldr	x0, [x0]
000000000014c088	cbz	x0, 0x14c348
000000000014c08c	mov	x22, x4
000000000014c090	mov	x19, x3
000000000014c094	mov	x23, x2
000000000014c098	mov	x21, x1
000000000014c09c	ldr	x8, [x0]
000000000014c0a0	ldr	x8, [x8, #0x30]
000000000014c0a4	blr	x8
000000000014c0a8	tbz	w0, #0x0, 0x14c348
000000000014c0ac	ldp	x25, x8, [x19]
000000000014c0b0	cmp	x8, x25
000000000014c0b4	b.eq	0x14c0d0
000000000014c0b8	sub	x26, x8, #0x10
000000000014c0bc	sub	x0, x8, #0x8
000000000014c0c0	bl	__ZN5boost6detail12shared_countD2Ev
000000000014c0c4	mov	x8, x26
000000000014c0c8	cmp	x26, x25
000000000014c0cc	b.ne	0x14c0b8
000000000014c0d0	str	x25, [x19, #0x8]
000000000014c0d4	add	x0, sp, #0x78
000000000014c0d8	mov	w1, #0x1
000000000014c0dc	bl	__ZN11csSetVectorC1Ei
000000000014c0e0	add	x0, sp, #0x18
000000000014c0e4	mov	x1, x23
000000000014c0e8	mov	x2, x21
000000000014c0ec	mov	w3, #0x0
000000000014c0f0	mov	x4, #0x0
000000000014c0f4	mov	x5, #0x0
000000000014c0f8	bl	__ZN8MolQueryC1ERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnershipPKcS8_
000000000014c0fc	ldr	x0, [x20]
000000000014c100	add	x1, sp, #0x18
000000000014c104	mov	x2, #0x0
000000000014c108	mov	x3, #0x0
000000000014c10c	mov	x4, #0x0
000000000014c110	bl	__ZN5MolDB10PrepSearchERK8MolQueryP14csTimeout_BasePFbRK22AbasHitMapPerComponentPvES8_
000000000014c114	ldr	x0, [x20]
000000000014c118	add	x1, sp, #0x78
000000000014c11c	mov	x2, x22
000000000014c120	mov	x3, #0x0
000000000014c124	bl	__ZNK5MolDB8DoSearchER7HitListP14csTimeout_BasePFvRS2_iE
000000000014c128	add	x0, sp, #0x18
000000000014c12c	bl	__ZN8MolQueryD1Ev
000000000014c130	mov	x0, x21
000000000014c134	bl	__ZN12_GLOBAL__N_124countReactionCenterBondsERK20ccMoleculeOrReaction
000000000014c138	ldp	x0, x8, [sp, #0x80]
000000000014c13c	str	x0, [sp, #0x98]
000000000014c140	cmp	x0, x8
000000000014c144	b.eq	0x14c300
000000000014c148	ldr	w23, [x0]
000000000014c14c	cmn	w23, #0x1
000000000014c150	b.eq	0x14c30c
000000000014c154	fmov	s8, s0
000000000014c158	add	x22, x19, #0x10
000000000014c15c	mov	x8, sp
000000000014c160	add	x21, x8, #0x8
000000000014c164	movi	d10, #0000000000000000
000000000014c168	mov	x25, #0x7ffffffffffffff0
000000000014c16c	mov	x26, #0xfffffffffffffff
000000000014c170	str	xzr, [sp, #0x10]
000000000014c174	ldr	x0, [x20]
000000000014c178	add	x2, sp, #0x10
000000000014c17c	mov	x1, x23
000000000014c180	mov	w3, #0x20
000000000014c184	mov	w4, #0x0
000000000014c188	bl	__ZNK5MolDB6GetMolEiPP20ccMoleculeOrReactionPP5ccErrb
000000000014c18c	mov	x8, x0
000000000014c190	ldr	x0, [sp, #0x10]
000000000014c194	cmp	x0, #0x0
000000000014c198	cset	w9, ne
000000000014c19c	and	w8, w8, w9
000000000014c1a0	cmp	w8, #0x1
000000000014c1a4	b.ne	0x14c2d4
000000000014c1a8	bl	__ZN12_GLOBAL__N_124countReactionCenterBondsERK20ccMoleculeOrReaction
000000000014c1ac	fmov	s9, s0
000000000014c1b0	mov	w0, #0x48
000000000014c1b4	bl	0x889298 ; symbol stub for: __Znwm
000000000014c1b8	mov	x24, x0
000000000014c1bc	fdiv	s0, s8, s9
000000000014c1c0	fcmp	s9, #0.0
000000000014c1c4	fcsel	s0, s0, s10, gt
000000000014c1c8	ldr	x2, [sp, #0x10]
000000000014c1cc	mov	x1, x23
000000000014c1d0	mov	w3, #0x0
000000000014c1d4	bl	__ZN15lmsStructureHitC2EiP20ccMoleculeOrReactionif
000000000014c1d8	mov	x0, sp
000000000014c1dc	mov	x1, x24
000000000014c1e0	bl	__ZN5boost10shared_ptrI15lmsStructureHitEC2IS1_EEPT_
000000000014c1e4	ldp	x8, x9, [x19, #0x8]
000000000014c1e8	cmp	x8, x9
000000000014c1ec	b.hs	0x14c210
000000000014c1f0	ldr	x9, [sp]
000000000014c1f4	str	x9, [x8]
000000000014c1f8	ldr	x9, [sp, #0x8]
000000000014c1fc	str	x9, [x8, #0x8]
000000000014c200	stp	xzr, xzr, [sp]
000000000014c204	add	x8, x8, #0x10
000000000014c208	str	x8, [x19, #0x8]
000000000014c20c	b	0x14c2cc
000000000014c210	ldr	x10, [x19]
000000000014c214	sub	x8, x8, x10
000000000014c218	asr	x23, x8, #4
000000000014c21c	add	x8, x23, #0x1
000000000014c220	lsr	x11, x8, #60
000000000014c224	cbnz	x11, 0x14c378
000000000014c228	sub	x9, x9, x10
000000000014c22c	asr	x10, x9, #3
000000000014c230	cmp	x10, x8
000000000014c234	csel	x8, x10, x8, hi
000000000014c238	cmp	x9, x25
000000000014c23c	csel	x1, x8, x26, lo
000000000014c240	str	x22, [sp, #0x38]
000000000014c244	mov	x0, x22
000000000014c248	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5boost10shared_ptrI15lmsStructureHitEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
000000000014c24c	add	x8, x0, x23, lsl #4
000000000014c250	add	x9, x0, x1, lsl #4
000000000014c254	str	x9, [sp, #0x30]
000000000014c258	ldr	x9, [sp]
000000000014c25c	str	x9, [x8]
000000000014c260	ldr	x9, [sp, #0x8]
000000000014c264	str	x9, [x8, #0x8]
000000000014c268	stp	xzr, xzr, [sp]
000000000014c26c	add	x10, x8, #0x10
000000000014c270	str	x10, [sp, #0x28]
000000000014c274	ldp	x11, x9, [x19]
000000000014c278	cmp	x9, x11
000000000014c27c	b.eq	0x14c2a8
000000000014c280	ldr	x10, [x9, #-0x10]!
000000000014c284	str	x10, [x8, #-0x10]!
000000000014c288	ldr	x10, [x9, #0x8]
000000000014c28c	str	x10, [x8, #0x8]
000000000014c290	stp	xzr, xzr, [x9]
000000000014c294	cmp	x9, x11
000000000014c298	b.ne	0x14c280
000000000014c29c	ldp	x11, x9, [x19]
000000000014c2a0	ldr	x10, [sp, #0x28]
000000000014c2a4	b	0x14c2ac
000000000014c2a8	mov	x11, x9
000000000014c2ac	stp	x8, x10, [x19]
000000000014c2b0	ldr	x8, [x19, #0x10]
000000000014c2b4	ldr	x10, [sp, #0x30]
000000000014c2b8	str	x10, [x19, #0x10]
000000000014c2bc	stp	x9, x8, [sp, #0x28]
000000000014c2c0	stp	x11, x11, [sp, #0x18]
000000000014c2c4	add	x0, sp, #0x18
000000000014c2c8	bl	__ZNSt3__114__split_bufferIN5boost10shared_ptrI15lmsStructureHitEERNS_9allocatorIS4_EEED2Ev
000000000014c2cc	mov	x0, x21
000000000014c2d0	bl	__ZN5boost6detail12shared_countD2Ev
000000000014c2d4	ldr	x8, [sp, #0x98]
000000000014c2d8	add	x9, x8, #0x4
000000000014c2dc	ldp	x0, x10, [sp, #0x80]
000000000014c2e0	cmp	x8, x10
000000000014c2e4	csel	x8, x0, x9, eq
000000000014c2e8	str	x8, [sp, #0x98]
000000000014c2ec	cmp	x8, x10
000000000014c2f0	b.eq	0x14c300
000000000014c2f4	ldr	w23, [x8]
000000000014c2f8	cmn	w23, #0x1
000000000014c2fc	b.ne	0x14c170
000000000014c300	ldp	x19, x20, [x19]
000000000014c304	cbnz	x0, 0x14c310
000000000014c308	b	0x14c318
000000000014c30c	ldp	x19, x20, [x19]
000000000014c310	str	x0, [sp, #0x88]
000000000014c314	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014c318	sub	x8, x20, x19
000000000014c31c	lsr	x0, x8, #4
000000000014c320	ldp	x29, x30, [sp, #0x120]
000000000014c324	ldp	x20, x19, [sp, #0x110]
000000000014c328	ldp	x22, x21, [sp, #0x100]
000000000014c32c	ldp	x24, x23, [sp, #0xf0]
000000000014c330	ldp	x26, x25, [sp, #0xe0]
000000000014c334	ldp	x28, x27, [sp, #0xd0]
000000000014c338	ldp	d9, d8, [sp, #0xc0]
000000000014c33c	ldp	d11, d10, [sp, #0xb0]
000000000014c340	add	sp, sp, #0x130
000000000014c344	ret
000000000014c348	mov	w0, #0x18
000000000014c34c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014c350	mov	x19, x0
000000000014c354	mov	w1, #0x5
000000000014c358	mov	x2, #0x0
000000000014c35c	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014c360	adrp	x1, 2162 ; 0x9be000
000000000014c364	add	x1, x1, #0xe18
000000000014c368	adrp	x2, -1 ; 0x14b000
000000000014c36c	add	x2, x2, #0x3b0
000000000014c370	mov	x0, x19
000000000014c374	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000014c378	mov	x0, x19
000000000014c37c	bl	__ZNKSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS_9allocatorIS4_EEE20__throw_length_errorB8ue170006Ev
000000000014c380	b	0x14c430
000000000014c384	b	0x14c468
000000000014c388	mov	x23, x1
000000000014c38c	mov	x22, x0
000000000014c390	b	0x14c3c8
000000000014c394	mov	x22, x0
000000000014c398	mov	x0, x19
000000000014c39c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000014c3a0	b	0x14c47c
000000000014c3a4	b	0x14c3a8
000000000014c3a8	mov	x22, x0
000000000014c3ac	mov	x0, x21
000000000014c3b0	bl	__ZN5boost6detail12shared_countD2Ev
000000000014c3b4	b	0x14c46c
000000000014c3b8	mov	x23, x1
000000000014c3bc	mov	x22, x0
000000000014c3c0	add	x0, sp, #0x18
000000000014c3c4	bl	__ZN8MolQueryD1Ev
000000000014c3c8	cmp	w23, #0x2
000000000014c3cc	b.ne	0x14c3e8
000000000014c3d0	mov	x0, x22
000000000014c3d4	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000014c3d8	mov	w8, #0x1
000000000014c3dc	strb	w8, [x24]
000000000014c3e0	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000014c3e4	b	0x14c130
000000000014c3e8	cmp	w23, #0x1
000000000014c3ec	b.ne	0x14c46c
000000000014c3f0	mov	x0, x22
000000000014c3f4	bl	0x8892f8 ; symbol stub for: ___cxa_get_exception_ptr
000000000014c3f8	adrp	x8, 2136 ; 0x9a4000
000000000014c3fc	ldr	x8, [x8, #0xa60] ; literal pool symbol address: __ZTVSt9exception
000000000014c400	add	x19, x8, #0x10
000000000014c404	str	x19, [sp, #0x18]
000000000014c408	mov	x0, x22
000000000014c40c	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000014c410	mov	w0, #0x8
000000000014c414	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014c418	str	x19, [x0]
000000000014c41c	adrp	x1, 2136 ; 0x9a4000
000000000014c420	ldr	x1, [x1, #0x9e8] ; literal pool symbol address: __ZTISt9exception
000000000014c424	adrp	x2, 2136 ; 0x9a4000
000000000014c428	ldr	x2, [x2, #0x898] ; literal pool symbol address: __ZNSt9exceptionD1Ev
000000000014c42c	bl	0x889334 ; symbol stub for: ___cxa_throw
; ... (truncated 21 instructions)
```

### `lmsMstSearch::FixLabelsAndBrackets(ccMoleculeOrReaction*)`

- **符号原名**：`__ZN12lmsMstSearch20FixLabelsAndBracketsEP20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
000000000014b614	sub	sp, sp, #0x90
000000000014b618	stp	x28, x27, [sp, #0x30]
000000000014b61c	stp	x26, x25, [sp, #0x40]
000000000014b620	stp	x24, x23, [sp, #0x50]
000000000014b624	stp	x22, x21, [sp, #0x60]
000000000014b628	stp	x20, x19, [sp, #0x70]
000000000014b62c	stp	x29, x30, [sp, #0x80]
000000000014b630	add	x29, sp, #0x80
000000000014b634	mov	x19, x0
000000000014b638	stp	xzr, xzr, [sp, #0x18]
000000000014b63c	str	xzr, [sp, #0x28]
000000000014b640	ldr	x8, [x0]
000000000014b644	ldr	x8, [x8, #0x20]
000000000014b648	blr	x8
000000000014b64c	cbz	w0, 0x14b678
000000000014b650	add	x8, x19, #0xb8
000000000014b654	add	x9, sp, #0x18
000000000014b658	cmp	x9, x8
000000000014b65c	b.eq	0x14b6c8
000000000014b660	ldp	x1, x2, [x19, #0xb8]
000000000014b664	sub	x8, x2, x1
000000000014b668	asr	x3, x8, #3
000000000014b66c	add	x0, sp, #0x18
000000000014b670	bl	__ZNSt3__16vectorIP10ccMoleculeNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
000000000014b674	b	0x14b6c8
000000000014b678	add	x8, sp, #0x18
000000000014b67c	add	x0, x8, #0x10
000000000014b680	mov	w1, #0x1
000000000014b684	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000014b688	add	x9, x0, x1, lsl #3
000000000014b68c	mov	x10, x0
000000000014b690	str	x19, [x10], #0x8
000000000014b694	ldp	x11, x8, [sp, #0x18]
000000000014b698	cmp	x8, x11
000000000014b69c	b.eq	0x14b6b4
000000000014b6a0	ldr	x12, [x8, #-0x8]!
000000000014b6a4	str	x12, [x0, #-0x8]!
000000000014b6a8	cmp	x8, x11
000000000014b6ac	b.ne	0x14b6a0
000000000014b6b0	ldr	x8, [sp, #0x18]
000000000014b6b4	stp	x0, x10, [sp, #0x18]
000000000014b6b8	str	x9, [sp, #0x28]
000000000014b6bc	cbz	x8, 0x14b6c8
000000000014b6c0	mov	x0, x8
000000000014b6c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b6c8	ldp	x8, x0, [sp, #0x18]
000000000014b6cc	cmp	x0, x8
000000000014b6d0	b.eq	0x14b8d8
000000000014b6d4	mov	x26, #0x0
000000000014b6d8	adrp	x19, 2186 ; 0x9d5000
000000000014b6dc	add	x19, x19, #0x808
000000000014b6e0	adrp	x20, 2186 ; 0x9d5000
000000000014b6e4	add	x20, x20, #0xc38
000000000014b6e8	adrp	x21, 1999 ; 0x91a000
000000000014b6ec	add	x21, x21, #0x962 ; literal pool for: "ALK"
000000000014b6f0	mov	x0, x8
000000000014b6f4	adrp	x22, 1999 ; 0x91a000
000000000014b6f8	add	x22, x22, #0x966 ; literal pool for: "ARY"
000000000014b6fc	ldr	x0, [x0, x26, lsl #3]
000000000014b700	ldr	x8, [x0]
000000000014b704	ldr	x8, [x8, #0x130]
000000000014b708	blr	x8
000000000014b70c	cbz	w0, 0x14b8c4
000000000014b710	mov	x23, #0x0
000000000014b714	sxtw	x27, w0
000000000014b718	ldr	x8, [sp, #0x18]
000000000014b71c	ldr	x0, [x8, x26, lsl #3]
000000000014b720	ldr	x8, [x0]
000000000014b724	ldr	x8, [x8, #0x190]
000000000014b728	mov	x1, x23
000000000014b72c	blr	x8
000000000014b730	mov	x24, x0
000000000014b734	ldr	w8, [x0, #0x14]
000000000014b738	cmp	w8, #0xdc
000000000014b73c	b.le	0x14b774
000000000014b740	cmp	w8, #0xdd
000000000014b744	b.eq	0x14b7d8
000000000014b748	cmp	w8, #0xeb
000000000014b74c	b.eq	0x14b838
000000000014b750	cmp	w8, #0xed
000000000014b754	b.ne	0x14b8b8
000000000014b758	mov	x0, sp
000000000014b75c	mov	x1, x22
000000000014b760	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014b764	mov	x1, sp
000000000014b768	mov	x0, x24
000000000014b76c	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014b770	b	0x14b850
000000000014b774	cmp	w8, #0xc
000000000014b778	b.eq	0x14b864
000000000014b77c	cmp	w8, #0x1d
000000000014b780	b.ne	0x14b8b8
000000000014b784	ldr	w8, [x24, #0x30]
000000000014b788	cmn	w8, #0x1
000000000014b78c	b.ne	0x14b8b8
000000000014b790	ldr	x8, [sp, #0x18]
000000000014b794	ldr	x25, [x8, x26, lsl #3]
000000000014b798	movi	d0, #0000000000000000
000000000014b79c	movi	d1, #0000000000000000
000000000014b7a0	movi	d2, #0000000000000000
000000000014b7a4	mov	w0, #0x3
000000000014b7a8	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000014b7ac	mov	x1, x0
000000000014b7b0	mov	x0, x25
000000000014b7b4	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000014b7b8	mov	x1, x0
000000000014b7bc	mov	x0, x23
000000000014b7c0	mov	w2, #0x1
000000000014b7c4	bl	__ZN10ccMolecule8MakeBondEiii
000000000014b7c8	mov	x1, x0
000000000014b7cc	mov	x0, x25
000000000014b7d0	bl	__ZN10ccMolecule8AddABondEP6ccBond
000000000014b7d4	b	0x14b8b4
000000000014b7d8	mov	x0, x24
000000000014b7dc	mov	x1, x19
000000000014b7e0	mov	x2, x20
000000000014b7e4	mov	x3, #0x0
000000000014b7e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000014b7ec	cbz	x0, 0x14b8b8
000000000014b7f0	mov	x25, x0
000000000014b7f4	mov	x0, x24
000000000014b7f8	bl	__ZNK6ccAtom8GetLabelEv
000000000014b7fc	ldrb	w8, [x0, #0x17]
000000000014b800	sxtb	w9, w8
000000000014b804	ldr	x10, [x0, #0x8]
000000000014b808	cmp	w9, #0x0
000000000014b80c	csel	x8, x10, x8, lt
000000000014b810	cbnz	x8, 0x14b8b8
000000000014b814	add	x0, x25, #0x78
000000000014b818	mov	x8, sp
000000000014b81c	mov	w1, #0x1
000000000014b820	mov	w2, #0x1
000000000014b824	bl	__Z14ccSetToElmListRK5ccSetbb
000000000014b828	mov	x1, sp
000000000014b82c	mov	x0, x24
000000000014b830	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014b834	b	0x14b850
000000000014b838	mov	x0, sp
000000000014b83c	mov	x1, x21
000000000014b840	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014b844	mov	x1, sp
000000000014b848	mov	x0, x24
000000000014b84c	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014b850	ldrsb	w8, [sp, #0x17]
000000000014b854	tbz	w8, #0x1f, 0x14b8b8
000000000014b858	ldr	x0, [sp]
000000000014b85c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b860	b	0x14b8b8
000000000014b864	ldr	w8, [x24, #0x30]
000000000014b868	cmp	w8, #0x1
000000000014b86c	b.ne	0x14b8b8
000000000014b870	ldr	x8, [sp, #0x18]
000000000014b874	ldr	x25, [x8, x26, lsl #3]
000000000014b878	movi	d0, #0000000000000000
000000000014b87c	movi	d1, #0000000000000000
000000000014b880	movi	d2, #0000000000000000
000000000014b884	mov	w0, #0x23
000000000014b888	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000014b88c	mov	x1, x0
000000000014b890	mov	x0, x25
000000000014b894	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000014b898	mov	x1, x0
000000000014b89c	mov	x0, x23
000000000014b8a0	mov	w2, #0x1
000000000014b8a4	bl	__ZN10ccMolecule8MakeBondEiii
000000000014b8a8	mov	x1, x0
000000000014b8ac	mov	x0, x25
000000000014b8b0	bl	__ZN10ccMolecule8AddABondEP6ccBond
000000000014b8b4	str	wzr, [x24, #0x30]
000000000014b8b8	add	x23, x23, #0x1
000000000014b8bc	cmp	x27, x23
000000000014b8c0	b.ne	0x14b718
000000000014b8c4	add	x26, x26, #0x1
000000000014b8c8	ldp	x0, x8, [sp, #0x18]
000000000014b8cc	sub	x8, x8, x0
000000000014b8d0	cmp	x26, x8, asr #3
000000000014b8d4	b.lo	0x14b6fc
000000000014b8d8	cbz	x0, 0x14b8e4
000000000014b8dc	str	x0, [sp, #0x20]
000000000014b8e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b8e4	ldp	x29, x30, [sp, #0x80]
000000000014b8e8	ldp	x20, x19, [sp, #0x70]
000000000014b8ec	ldp	x22, x21, [sp, #0x60]
000000000014b8f0	ldp	x24, x23, [sp, #0x50]
000000000014b8f4	ldp	x26, x25, [sp, #0x40]
000000000014b8f8	ldp	x28, x27, [sp, #0x30]
000000000014b8fc	add	sp, sp, #0x90
000000000014b900	ret
000000000014b904	b	0x14b940
000000000014b908	b	0x14b940
000000000014b90c	b	0x14b940
000000000014b910	b	0x14b924
000000000014b914	b	0x14b940
000000000014b918	b	0x14b940
000000000014b91c	b	0x14b924
000000000014b920	b	0x14b940
000000000014b924	mov	x19, x0
000000000014b928	ldrsb	w8, [sp, #0x17]
000000000014b92c	tbz	w8, #0x1f, 0x14b944
000000000014b930	ldr	x0, [sp]
000000000014b934	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b938	b	0x14b944
000000000014b93c	b	0x14b940
000000000014b940	mov	x19, x0
000000000014b944	ldr	x0, [sp, #0x18]
000000000014b948	cbz	x0, 0x14b954
000000000014b94c	str	x0, [sp, #0x20]
000000000014b950	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b954	mov	x0, x19
000000000014b958	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lmsMstSearch::Search(int, std::__1::vector<boost::shared_ptr<lmsStructureHit>, std::__1::allocator<boost::shared_ptr<lmsStructureHit>>>&)`

- **符号原名**：`__ZN12lmsMstSearch6SearchEiRNSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS0_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：159 行

```asm
000000000014bdcc	sub	sp, sp, #0x80
000000000014bdd0	stp	x24, x23, [sp, #0x40]
000000000014bdd4	stp	x22, x21, [sp, #0x50]
000000000014bdd8	stp	x20, x19, [sp, #0x60]
000000000014bddc	stp	x29, x30, [sp, #0x70]
000000000014bde0	add	x29, sp, #0x70
000000000014bde4	mov	x21, x0
000000000014bde8	ldr	x0, [x0]
000000000014bdec	cbz	x0, 0x14bfb4
000000000014bdf0	mov	x19, x2
000000000014bdf4	mov	x20, x1
000000000014bdf8	ldr	x8, [x0]
000000000014bdfc	ldr	x8, [x8, #0x30]
000000000014be00	blr	x8
000000000014be04	tbz	w0, #0x0, 0x14bfb4
000000000014be08	cmp	w20, #0x0
000000000014be0c	b.le	0x14bfd0
000000000014be10	ldp	x22, x8, [x19]
000000000014be14	cmp	x8, x22
000000000014be18	b.eq	0x14be34
000000000014be1c	sub	x23, x8, #0x10
000000000014be20	sub	x0, x8, #0x8
000000000014be24	bl	__ZN5boost6detail12shared_countD2Ev
000000000014be28	mov	x8, x23
000000000014be2c	cmp	x23, x22
000000000014be30	b.ne	0x14be1c
000000000014be34	str	x22, [x19, #0x8]
000000000014be38	str	xzr, [sp, #0x10]
000000000014be3c	ldr	x0, [x21]
000000000014be40	add	x2, sp, #0x10
000000000014be44	mov	x1, x20
000000000014be48	mov	w3, #0x20
000000000014be4c	mov	w4, #0x0
000000000014be50	bl	__ZNK5MolDB6GetMolEiPP20ccMoleculeOrReactionPP5ccErrb
000000000014be54	ldr	x22, [sp, #0x10]
000000000014be58	cmp	w0, #0x0
000000000014be5c	ccmp	x22, #0x0, #0x4, ne
000000000014be60	b.eq	0x14bf90
000000000014be64	mov	w0, #0x48
000000000014be68	bl	0x889298 ; symbol stub for: __Znwm
000000000014be6c	mov	x21, x0
000000000014be70	fmov	s0, #1.00000000
000000000014be74	mov	x1, x20
000000000014be78	mov	x2, x22
000000000014be7c	mov	w3, #0x1
000000000014be80	bl	__ZN15lmsStructureHitC2EiP20ccMoleculeOrReactionif
000000000014be84	mov	x0, sp
000000000014be88	mov	x1, x21
000000000014be8c	bl	__ZN5boost10shared_ptrI15lmsStructureHitEC2IS1_EEPT_
000000000014be90	mov	x0, x19
000000000014be94	ldr	x8, [x0, #0x10]!
000000000014be98	ldur	x9, [x0, #-0x8]
000000000014be9c	cmp	x9, x8
000000000014bea0	b.hs	0x14bec4
000000000014bea4	ldr	x8, [sp]
000000000014bea8	str	x8, [x9]
000000000014beac	ldr	x8, [sp, #0x8]
000000000014beb0	str	x8, [x9, #0x8]
000000000014beb4	stp	xzr, xzr, [sp]
000000000014beb8	add	x8, x9, #0x10
000000000014bebc	str	x8, [x19, #0x8]
000000000014bec0	b	0x14bf84
000000000014bec4	ldr	x10, [x19]
000000000014bec8	sub	x9, x9, x10
000000000014becc	asr	x20, x9, #4
000000000014bed0	add	x9, x20, #0x1
000000000014bed4	lsr	x11, x9, #60
000000000014bed8	cbnz	x11, 0x14c000
000000000014bedc	mov	x11, #0x7ffffffffffffff0
000000000014bee0	sub	x8, x8, x10
000000000014bee4	asr	x10, x8, #3
000000000014bee8	cmp	x10, x9
000000000014beec	csel	x9, x10, x9, hi
000000000014bef0	cmp	x8, x11
000000000014bef4	mov	x8, #0xfffffffffffffff
000000000014bef8	csel	x1, x9, x8, lo
000000000014befc	str	x0, [sp, #0x38]
000000000014bf00	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5boost10shared_ptrI15lmsStructureHitEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
000000000014bf04	add	x8, x0, x20, lsl #4
000000000014bf08	add	x9, x0, x1, lsl #4
000000000014bf0c	str	x9, [sp, #0x30]
000000000014bf10	ldr	x9, [sp]
000000000014bf14	str	x9, [x8]
000000000014bf18	ldr	x9, [sp, #0x8]
000000000014bf1c	str	x9, [x8, #0x8]
000000000014bf20	stp	xzr, xzr, [sp]
000000000014bf24	add	x10, x8, #0x10
000000000014bf28	str	x10, [sp, #0x28]
000000000014bf2c	ldp	x11, x9, [x19]
000000000014bf30	cmp	x9, x11
000000000014bf34	b.eq	0x14bf60
000000000014bf38	ldr	x10, [x9, #-0x10]!
000000000014bf3c	str	x10, [x8, #-0x10]!
000000000014bf40	ldr	x10, [x9, #0x8]
000000000014bf44	str	x10, [x8, #0x8]
000000000014bf48	stp	xzr, xzr, [x9]
000000000014bf4c	cmp	x9, x11
000000000014bf50	b.ne	0x14bf38
000000000014bf54	ldp	x11, x9, [x19]
000000000014bf58	ldr	x10, [sp, #0x28]
000000000014bf5c	b	0x14bf64
000000000014bf60	mov	x11, x9
000000000014bf64	stp	x8, x10, [x19]
000000000014bf68	ldr	x8, [x19, #0x10]
000000000014bf6c	ldr	x10, [sp, #0x30]
000000000014bf70	str	x10, [x19, #0x10]
000000000014bf74	stp	x9, x8, [sp, #0x28]
000000000014bf78	stp	x11, x11, [sp, #0x18]
000000000014bf7c	add	x0, sp, #0x18
000000000014bf80	bl	__ZNSt3__114__split_bufferIN5boost10shared_ptrI15lmsStructureHitEERNS_9allocatorIS4_EEED2Ev
000000000014bf84	mov	x8, sp
000000000014bf88	add	x0, x8, #0x8
000000000014bf8c	bl	__ZN5boost6detail12shared_countD2Ev
000000000014bf90	ldp	x9, x8, [x19]
000000000014bf94	sub	x8, x8, x9
000000000014bf98	lsr	x0, x8, #4
000000000014bf9c	ldp	x29, x30, [sp, #0x70]
000000000014bfa0	ldp	x20, x19, [sp, #0x60]
000000000014bfa4	ldp	x22, x21, [sp, #0x50]
000000000014bfa8	ldp	x24, x23, [sp, #0x40]
000000000014bfac	add	sp, sp, #0x80
000000000014bfb0	ret
000000000014bfb4	mov	w0, #0x18
000000000014bfb8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014bfbc	mov	x20, x0
000000000014bfc0	mov	w1, #0x5
000000000014bfc4	mov	x2, #0x0
000000000014bfc8	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014bfcc	b	0x14bfe8
000000000014bfd0	mov	w0, #0x18
000000000014bfd4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014bfd8	mov	x20, x0
000000000014bfdc	mov	w1, #0x8
000000000014bfe0	mov	x2, #0x0
000000000014bfe4	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014bfe8	adrp	x1, 2163 ; 0x9be000
000000000014bfec	add	x1, x1, #0xe18
000000000014bff0	adrp	x2, 0 ; 0x14b000
000000000014bff4	add	x2, x2, #0x3b0
000000000014bff8	mov	x0, x20
000000000014bffc	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000014c000	mov	x0, x19
000000000014c004	bl	__ZNKSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS_9allocatorIS4_EEE20__throw_length_errorB8ue170006Ev
000000000014c008	brk	#0x1
000000000014c00c	mov	x19, x0
000000000014c010	mov	x8, sp
000000000014c014	add	x0, x8, #0x8
000000000014c018	bl	__ZN5boost6detail12shared_countD2Ev
000000000014c01c	b	0x14c040
000000000014c020	mov	x19, x0
000000000014c024	mov	x0, x21
000000000014c028	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014c02c	b	0x14c040
000000000014c030	b	0x14c034
000000000014c034	mov	x19, x0
000000000014c038	mov	x0, x20
000000000014c03c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000014c040	mov	x0, x19
000000000014c044	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lmsMstSearch::CreatePriv(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN12lmsMstSearch10CreatePrivERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：154 行

```asm
000000000014b130	sub	sp, sp, #0x50
000000000014b134	stp	x22, x21, [sp, #0x20]
000000000014b138	stp	x20, x19, [sp, #0x30]
000000000014b13c	stp	x29, x30, [sp, #0x40]
000000000014b140	add	x29, sp, #0x40
000000000014b144	mov	x21, x2
000000000014b148	mov	x20, x1
000000000014b14c	mov	x19, x0
000000000014b150	ldrsb	w8, [x1, #0x17]
000000000014b154	ldr	x9, [x1]
000000000014b158	cmp	w8, #0x0
000000000014b15c	csel	x0, x9, x1, lt
000000000014b160	bl	__Z10FileExistsPKc
000000000014b164	tbnz	w0, #0x0, 0x14b230
000000000014b168	cbz	w21, 0x14b244
000000000014b16c	ldrb	w8, [x20, #0x17]
000000000014b170	sxtb	w9, w8
000000000014b174	ldr	x10, [x20, #0x8]
000000000014b178	cmp	w9, #0x0
000000000014b17c	csel	x8, x10, x8, lt
000000000014b180	sub	x3, x8, #0x4
000000000014b184	mov	x0, sp
000000000014b188	add	x4, sp, #0x18
000000000014b18c	mov	x1, x20
000000000014b190	mov	x2, #0x0
000000000014b194	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000014b198	mov	w0, #0xb8
000000000014b19c	bl	0x889298 ; symbol stub for: __Znwm
000000000014b1a0	mov	x21, x0
000000000014b1a4	bl	__ZN9MolDB_MstC1Ev
000000000014b1a8	ldr	x0, [x19]
000000000014b1ac	cbz	x0, 0x14b1d0
000000000014b1b0	ldr	x8, [x0]
000000000014b1b4	ldr	x8, [x8, #0x28]
000000000014b1b8	blr	x8
000000000014b1bc	ldr	x0, [x19]
000000000014b1c0	cbz	x0, 0x14b1d0
000000000014b1c4	ldr	x8, [x0]
000000000014b1c8	ldr	x8, [x8, #0x8]
000000000014b1cc	blr	x8
000000000014b1d0	str	x21, [x19]
000000000014b1d4	mov	x0, sp
000000000014b1d8	mov	w1, #0x20
000000000014b1dc	bl	__ZN9MolDB_Mst11DeleteFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr
000000000014b1e0	ldr	x0, [x19]
000000000014b1e4	mov	x1, x20
000000000014b1e8	mov	w2, #0x0
000000000014b1ec	mov	w3, #0x0
000000000014b1f0	bl	__ZN9MolDB_Mst11CreateMstDbERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtj
000000000014b1f4	ldr	x0, [x19]
000000000014b1f8	cbz	x0, 0x14b21c
000000000014b1fc	ldr	x8, [x0]
000000000014b200	ldr	x8, [x8, #0x28]
000000000014b204	blr	x8
000000000014b208	ldr	x0, [x19]
000000000014b20c	cbz	x0, 0x14b21c
000000000014b210	ldr	x8, [x0]
000000000014b214	ldr	x8, [x8, #0x8]
000000000014b218	blr	x8
000000000014b21c	str	xzr, [x19]
000000000014b220	ldrsb	w8, [sp, #0x17]
000000000014b224	tbz	w8, #0x1f, 0x14b230
000000000014b228	ldr	x0, [sp]
000000000014b22c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b230	ldp	x29, x30, [sp, #0x40]
000000000014b234	ldp	x20, x19, [sp, #0x30]
000000000014b238	ldp	x22, x21, [sp, #0x20]
000000000014b23c	add	sp, sp, #0x50
000000000014b240	ret
000000000014b244	mov	w0, #0x18
000000000014b248	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014b24c	mov	x19, x0
000000000014b250	ldrsb	w8, [x20, #0x17]
000000000014b254	ldr	x9, [x20]
000000000014b258	cmp	w8, #0x0
000000000014b25c	csel	x2, x9, x20, lt
000000000014b260	mov	w1, #0x3
000000000014b264	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014b268	adrp	x1, 2163 ; 0x9be000
000000000014b26c	add	x1, x1, #0xe18
000000000014b270	adrp	x2, 0 ; 0x14b000
000000000014b274	add	x2, x2, #0x3b0
000000000014b278	mov	x0, x19
000000000014b27c	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000014b280	mov	x20, x0
000000000014b284	mov	x0, x19
000000000014b288	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000014b28c	b	0x14b38c
000000000014b290	mov	x22, x1
000000000014b294	mov	x20, x0
000000000014b298	mov	x0, x21
000000000014b29c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b2a0	b	0x14b2b0
000000000014b2a4	b	0x14b2a8
000000000014b2a8	mov	x22, x1
000000000014b2ac	mov	x20, x0
000000000014b2b0	cmp	w22, #0x1
000000000014b2b4	b.ne	0x14b37c
000000000014b2b8	mov	x0, x20
000000000014b2bc	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000014b2c0	mov	x20, x0
000000000014b2c4	ldr	x0, [x19]
000000000014b2c8	cbnz	x0, 0x14b330
000000000014b2cc	str	xzr, [x19]
000000000014b2d0	mov	x0, sp
000000000014b2d4	mov	w1, #0x20
000000000014b2d8	bl	__ZN9MolDB_Mst11DeleteFilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr
000000000014b2dc	mov	w0, #0x8
000000000014b2e0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014b2e4	mov	x19, x0
000000000014b2e8	mov	w0, #0x18
000000000014b2ec	bl	0x889298 ; symbol stub for: __Znwm
000000000014b2f0	mov	x21, x0
000000000014b2f4	ldr	x8, [x20]
000000000014b2f8	ldr	x8, [x8, #0x10]
000000000014b2fc	mov	x0, x20
000000000014b300	blr	x8
000000000014b304	mov	x2, x0
000000000014b308	mov	x0, x21
000000000014b30c	mov	w1, #0x4
000000000014b310	bl	__ZN12lmsExceptionC2E13lmsReturnCodePKc
000000000014b314	str	x21, [x19]
000000000014b318	adrp	x1, 2166 ; 0x9c1000
000000000014b31c	add	x1, x1, #0xa30
000000000014b320	mov	x0, x19
000000000014b324	mov	x2, #0x0
000000000014b328	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000014b32c	brk	#0x1
000000000014b330	ldr	x8, [x0]
000000000014b334	ldr	x8, [x8, #0x28]
000000000014b338	blr	x8
000000000014b33c	ldr	x0, [x19]
000000000014b340	cbz	x0, 0x14b2cc
000000000014b344	ldr	x8, [x0]
000000000014b348	ldr	x8, [x8, #0x8]
000000000014b34c	blr	x8
000000000014b350	b	0x14b2cc
000000000014b354	mov	x20, x0
000000000014b358	mov	x0, x21
000000000014b35c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b360	b	0x14b368
000000000014b364	mov	x20, x0
000000000014b368	mov	x0, x19
000000000014b36c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000014b370	b	0x14b378
000000000014b374	mov	x20, x0
000000000014b378	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000014b37c	ldrsb	w8, [sp, #0x17]
000000000014b380	tbz	w8, #0x1f, 0x14b38c
000000000014b384	ldr	x0, [sp]
000000000014b388	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b38c	mov	x0, x20
000000000014b390	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000014b394	bl	___clang_call_terminate
```

### `lmsMstSearch::StreamToMoleculeOrReaction(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN12lmsMstSearch26StreamToMoleculeOrReactionERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：149 行

```asm
000000000014b95c	sub	sp, sp, #0x120
000000000014b960	stp	x28, x27, [sp, #0xf0]
000000000014b964	stp	x20, x19, [sp, #0x100]
000000000014b968	stp	x29, x30, [sp, #0x110]
000000000014b96c	add	x29, sp, #0x110
000000000014b970	mov	x19, x0
000000000014b974	adrp	x0, 2206 ; 0x9e9000
000000000014b978	add	x0, x0, #0xae8
000000000014b97c	stur	x0, [x29, #-0x28]
000000000014b980	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
000000000014b984	adrp	x1, 1994 ; 0x915000
000000000014b988	add	x1, x1, #0x745 ; literal pool for: "chemical/x-cdxml"
000000000014b98c	sub	x0, x29, #0x40
000000000014b990	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014b994	stp	xzr, xzr, [x29, #-0x50]
000000000014b998	stp	xzr, xzr, [x29, #-0x60]
000000000014b99c	sub	x8, x29, #0x78
000000000014b9a0	sub	x1, x29, #0x40
000000000014b9a4	sub	x2, x29, #0x48
000000000014b9a8	sub	x4, x29, #0x60
000000000014b9ac	mov	x0, x19
000000000014b9b0	mov	w3, #0x0
000000000014b9b4	bl	__Z13ffReadAnyFilePNSt3__113basic_istreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEERNS_10unique_ptrI9CDXObjectNS_14default_deleteISC_EEEEiPS8_
000000000014b9b8	ldurb	w8, [x29, #-0x61]
000000000014b9bc	sxtb	w9, w8
000000000014b9c0	ldur	x10, [x29, #-0x70]
000000000014b9c4	cmp	w9, #0x0
000000000014b9c8	csel	x8, x10, x8, lt
000000000014b9cc	cbz	x8, 0x14bad4
000000000014b9d0	mov	x0, sp
000000000014b9d4	bl	__ZN6CdxMolC1Ev
000000000014b9d8	ldur	x0, [x29, #-0x48]
000000000014b9dc	stur	xzr, [x29, #-0x48]
000000000014b9e0	cbz	x0, 0x14ba9c
000000000014b9e4	adrp	x1, 2186 ; 0x9d5000
000000000014b9e8	add	x1, x1, #0x3e0
000000000014b9ec	adrp	x2, 2179 ; 0x9ce000
000000000014b9f0	add	x2, x2, #0x9f0
000000000014b9f4	mov	x3, #0x0
000000000014b9f8	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000014b9fc	cbz	x0, 0x14ba9c
000000000014ba00	mov	x1, x0
000000000014ba04	mov	x0, sp
000000000014ba08	mov	w2, #0x1
000000000014ba0c	mov	w3, #0x2
000000000014ba10	bl	__ZN6CdxMol10SetCdxPartEPK11CDXDocument17TransferOwnershipNS_12CdxMapActionE
000000000014ba14	mov	x0, sp
000000000014ba18	mov	w1, #0x1
000000000014ba1c	bl	__ZN6CdxMol18TakeOwnershipOfMolEb
000000000014ba20	mov	x19, x0
000000000014ba24	bl	__ZN12lmsMstSearch20FixLabelsAndBracketsEP20ccMoleculeOrReaction
000000000014ba28	mov	x0, sp
000000000014ba2c	bl	__ZN6CdxMolD1Ev
000000000014ba30	ldursb	w8, [x29, #-0x61]
000000000014ba34	tbz	w8, #0x1f, 0x14ba40
000000000014ba38	ldur	x0, [x29, #-0x78]
000000000014ba3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014ba40	ldursb	w8, [x29, #-0x49]
000000000014ba44	tbz	w8, #0x1f, 0x14ba50
000000000014ba48	ldur	x0, [x29, #-0x60]
000000000014ba4c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014ba50	ldur	x0, [x29, #-0x48]
000000000014ba54	stur	xzr, [x29, #-0x48]
000000000014ba58	cbz	x0, 0x14ba68
000000000014ba5c	ldr	x8, [x0]
000000000014ba60	ldr	x8, [x8, #0x48]
000000000014ba64	blr	x8
000000000014ba68	ldursb	w8, [x29, #-0x29]
000000000014ba6c	tbz	w8, #0x1f, 0x14ba78
000000000014ba70	ldur	x0, [x29, #-0x40]
000000000014ba74	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014ba78	adrp	x0, 2206 ; 0x9e9000
000000000014ba7c	add	x0, x0, #0xae8
000000000014ba80	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
000000000014ba84	mov	x0, x19
000000000014ba88	ldp	x29, x30, [sp, #0x110]
000000000014ba8c	ldp	x20, x19, [sp, #0x100]
000000000014ba90	ldp	x28, x27, [sp, #0xf0]
000000000014ba94	add	sp, sp, #0x120
000000000014ba98	ret
000000000014ba9c	mov	w0, #0x18
000000000014baa0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014baa4	mov	x20, x0
000000000014baa8	adrp	x2, 1999 ; 0x91a000
000000000014baac	add	x2, x2, #0x96a ; literal pool for: "Add: NULL cdxDoc"
000000000014bab0	mov	w1, #0x4
000000000014bab4	bl	__ZN12lmsExceptionC2E13lmsReturnCodePKc
000000000014bab8	adrp	x1, 2163 ; 0x9be000
000000000014babc	add	x1, x1, #0xe18
000000000014bac0	adrp	x2, 0 ; 0x14b000
000000000014bac4	add	x2, x2, #0x3b0
000000000014bac8	mov	x0, x20
000000000014bacc	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000014bad0	b	0x14bb04
000000000014bad4	mov	w0, #0x18
000000000014bad8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014badc	mov	x20, x0
000000000014bae0	mov	w1, #0x6
000000000014bae4	mov	x2, #0x0
000000000014bae8	bl	__ZN12lmsExceptionC2E13lmsReturnCodePKc
000000000014baec	adrp	x1, 2163 ; 0x9be000
000000000014baf0	add	x1, x1, #0xe18
000000000014baf4	adrp	x2, 0 ; 0x14b000
000000000014baf8	add	x2, x2, #0x3b0
000000000014bafc	mov	x0, x20
000000000014bb00	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000014bb04	brk	#0x1
000000000014bb08	b	0x14bb30
000000000014bb0c	mov	x19, x0
000000000014bb10	mov	x0, x20
000000000014bb14	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000014bb18	b	0x14bb58
000000000014bb1c	bl	___clang_call_terminate
000000000014bb20	mov	x19, x0
000000000014bb24	mov	x0, x20
000000000014bb28	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000014bb2c	b	0x14bb50
000000000014bb30	mov	x19, x0
000000000014bb34	b	0x14bb58
000000000014bb38	mov	x19, x0
000000000014bb3c	b	0x14bb68
000000000014bb40	mov	x19, x0
000000000014bb44	b	0x14bba0
000000000014bb48	b	0x14bb4c
000000000014bb4c	mov	x19, x0
000000000014bb50	mov	x0, sp
000000000014bb54	bl	__ZN6CdxMolD1Ev
000000000014bb58	ldursb	w8, [x29, #-0x61]
000000000014bb5c	tbz	w8, #0x1f, 0x14bb68
000000000014bb60	ldur	x0, [x29, #-0x78]
000000000014bb64	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014bb68	ldursb	w8, [x29, #-0x49]
000000000014bb6c	tbz	w8, #0x1f, 0x14bb78
000000000014bb70	ldur	x0, [x29, #-0x60]
000000000014bb74	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014bb78	ldur	x0, [x29, #-0x48]
000000000014bb7c	stur	xzr, [x29, #-0x48]
000000000014bb80	cbz	x0, 0x14bb90
000000000014bb84	ldr	x8, [x0]
000000000014bb88	ldr	x8, [x8, #0x48]
000000000014bb8c	blr	x8
000000000014bb90	ldursb	w8, [x29, #-0x29]
000000000014bb94	tbz	w8, #0x1f, 0x14bba0
000000000014bb98	ldur	x0, [x29, #-0x40]
000000000014bb9c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014bba0	sub	x0, x29, #0x28
000000000014bba4	bl	__ZN2cs21CriticalSectionLockerD1Ev
000000000014bba8	mov	x0, x19
000000000014bbac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lmsMstSearch::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)`

- **符号原名**：`__ZN12lmsMstSearch4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：146 行

```asm
000000000014b3b4	sub	sp, sp, #0x70
000000000014b3b8	stp	x24, x23, [sp, #0x30]
000000000014b3bc	stp	x22, x21, [sp, #0x40]
000000000014b3c0	stp	x20, x19, [sp, #0x50]
000000000014b3c4	stp	x29, x30, [sp, #0x60]
000000000014b3c8	add	x29, sp, #0x60
000000000014b3cc	mov	x21, x3
000000000014b3d0	mov	x20, x2
000000000014b3d4	mov	x23, x1
000000000014b3d8	mov	x19, x0
000000000014b3dc	ldrb	w8, [x1, #0x17]
000000000014b3e0	sxtb	w9, w8
000000000014b3e4	ldr	x10, [x1, #0x8]
000000000014b3e8	cmp	w9, #0x0
000000000014b3ec	csel	x22, x10, x8, lt
000000000014b3f0	add	x1, x22, #0x4
000000000014b3f4	add	x24, sp, #0x18
000000000014b3f8	add	x0, sp, #0x18
000000000014b3fc	add	x2, sp, #0x8
000000000014b400	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000014b404	ldrsb	w8, [sp, #0x2f]
000000000014b408	ldr	x9, [sp, #0x18]
000000000014b40c	cmp	w8, #0x0
000000000014b410	csel	x24, x9, x24, lt
000000000014b414	cbz	x22, 0x14b434
000000000014b418	ldrsb	w8, [x23, #0x17]
000000000014b41c	ldr	x9, [x23]
000000000014b420	cmp	w8, #0x0
000000000014b424	csel	x1, x9, x23, lt
000000000014b428	mov	x0, x24
000000000014b42c	mov	x2, x22
000000000014b430	bl	0x889694 ; symbol stub for: _memmove
000000000014b434	add	x8, x24, x22
000000000014b438	mov	w9, #0x6d2e
000000000014b43c	movk	w9, #0x7473, lsl #16
000000000014b440	str	w9, [x8]
000000000014b444	strb	wzr, [x8, #0x4]
000000000014b448	cbz	w20, 0x14b450
000000000014b44c	cbnz	w21, 0x14b554
000000000014b450	ldrsb	w8, [sp, #0x2f]
000000000014b454	ldr	x9, [sp, #0x18]
000000000014b458	cmp	w8, #0x0
000000000014b45c	add	x8, sp, #0x18
000000000014b460	csel	x0, x9, x8, lt
000000000014b464	bl	__Z10FileExistsPKc
000000000014b468	orr	w8, w0, w21
000000000014b46c	tbz	w8, #0x0, 0x14b570
000000000014b470	add	x1, sp, #0x18
000000000014b474	mov	x0, x19
000000000014b478	mov	x2, x21
000000000014b47c	bl	__ZN12lmsMstSearch10CreatePrivERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
000000000014b480	mov	w0, #0xb8
000000000014b484	bl	0x889298 ; symbol stub for: __Znwm
000000000014b488	mov	x21, x0
000000000014b48c	bl	__ZN9MolDB_MstC1Ev
000000000014b490	ldr	x0, [x19]
000000000014b494	cbz	x0, 0x14b4b8
000000000014b498	ldr	x8, [x0]
000000000014b49c	ldr	x8, [x8, #0x28]
000000000014b4a0	blr	x8
000000000014b4a4	ldr	x0, [x19]
000000000014b4a8	cbz	x0, 0x14b4b8
000000000014b4ac	ldr	x8, [x0]
000000000014b4b0	ldr	x8, [x8, #0x8]
000000000014b4b4	blr	x8
000000000014b4b8	str	x21, [x19]
000000000014b4bc	add	x0, sp, #0x8
000000000014b4c0	mov	x1, #0x0
000000000014b4c4	mov	x2, #0x0
000000000014b4c8	bl	__ZN11MstSecurityC1EPKcS1_
000000000014b4cc	ldr	x8, [x21]
000000000014b4d0	ldr	x8, [x8, #0x18]
000000000014b4d4	add	x1, sp, #0x18
000000000014b4d8	add	x5, sp, #0x8
000000000014b4dc	mov	x0, x21
000000000014b4e0	mov	w2, #0x20
000000000014b4e4	mov	x3, x20
000000000014b4e8	mov	w4, #0x0
000000000014b4ec	blr	x8
000000000014b4f0	add	x0, sp, #0x8
000000000014b4f4	bl	__ZN11MstSecurityD1Ev
000000000014b4f8	ldr	x0, [x19]
000000000014b4fc	cbz	x0, 0x14b538
000000000014b500	ldr	x8, [x0]
000000000014b504	ldr	x8, [x8, #0x30]
000000000014b508	blr	x8
000000000014b50c	tbz	w0, #0x0, 0x14b538
000000000014b510	ldrsb	w8, [sp, #0x2f]
000000000014b514	tbz	w8, #0x1f, 0x14b520
000000000014b518	ldr	x0, [sp, #0x18]
000000000014b51c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b520	ldp	x29, x30, [sp, #0x60]
000000000014b524	ldp	x20, x19, [sp, #0x50]
000000000014b528	ldp	x22, x21, [sp, #0x40]
000000000014b52c	ldp	x24, x23, [sp, #0x30]
000000000014b530	add	sp, sp, #0x70
000000000014b534	ret
000000000014b538	mov	w0, #0x18
000000000014b53c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014b540	mov	x19, x0
000000000014b544	mov	w1, #0x5
000000000014b548	mov	x2, #0x0
000000000014b54c	bl	__ZN12lmsExceptionC2E13lmsReturnCodePKc
000000000014b550	b	0x14b588
000000000014b554	mov	w0, #0x18
000000000014b558	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014b55c	mov	x19, x0
000000000014b560	mov	w1, #0x5
000000000014b564	mov	x2, #0x0
000000000014b568	bl	__ZN12lmsExceptionC2E13lmsReturnCodePKc
000000000014b56c	b	0x14b588
000000000014b570	mov	w0, #0x18
000000000014b574	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014b578	mov	x19, x0
000000000014b57c	mov	w1, #0x3
000000000014b580	mov	x2, #0x0
000000000014b584	bl	__ZN12lmsExceptionC2E13lmsReturnCodePKc
000000000014b588	adrp	x1, 2163 ; 0x9be000
000000000014b58c	add	x1, x1, #0xe18
000000000014b590	adrp	x2, 0 ; 0x14b000
000000000014b594	add	x2, x2, #0x3b0
000000000014b598	mov	x0, x19
000000000014b59c	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000014b5a0	brk	#0x1
000000000014b5a4	b	0x14b5ac
000000000014b5a8	b	0x14b5ac
000000000014b5ac	mov	x20, x0
000000000014b5b0	mov	x0, x19
000000000014b5b4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000014b5b8	b	0x14b5e4
000000000014b5bc	mov	x20, x0
000000000014b5c0	add	x0, sp, #0x8
000000000014b5c4	bl	__ZN11MstSecurityD1Ev
000000000014b5c8	b	0x14b5e4
000000000014b5cc	b	0x14b5e0
000000000014b5d0	mov	x20, x0
000000000014b5d4	mov	x0, x21
000000000014b5d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b5dc	b	0x14b5e4
000000000014b5e0	mov	x20, x0
000000000014b5e4	ldrsb	w8, [sp, #0x2f]
000000000014b5e8	tbz	w8, #0x1f, 0x14b5f4
000000000014b5ec	ldr	x0, [sp, #0x18]
000000000014b5f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b5f4	mov	x0, x20
000000000014b5f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lmsMstSearch::WriteCDXML(ccMoleculeOrReaction const*, bool)`

- **符号原名**：`__ZN12lmsMstSearch10WriteCDXMLEPK20ccMoleculeOrReactionb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：105 行

```asm
000000000014ae88	stp	x22, x21, [sp, #-0x30]!
000000000014ae8c	stp	x20, x19, [sp, #0x10]
000000000014ae90	stp	x29, x30, [sp, #0x20]
000000000014ae94	add	x29, sp, #0x20
000000000014ae98	sub	sp, sp, #0x1d0
000000000014ae9c	mov	x20, x1
000000000014aea0	mov	x1, x0
000000000014aea4	mov	x19, x8
000000000014aea8	sub	x0, x29, #0xb8
000000000014aeac	mov	w2, #0x0
000000000014aeb0	bl	__ZN6CdxMolC1EPK20ccMoleculeOrReaction17TransferOwnership
000000000014aeb4	add	x0, sp, #0x30
000000000014aeb8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000014aebc	sub	x0, x29, #0xb8
000000000014aec0	mov	w1, #0x1
000000000014aec4	mov	w2, #0x0
000000000014aec8	bl	__ZN6CdxMol3CdxEbi
000000000014aecc	mov	x1, x0
000000000014aed0	add	x0, sp, #0x30
000000000014aed4	bl	__Z9CDXMLDumpRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEEPK11CDXDocument
000000000014aed8	add	x8, sp, #0x30
000000000014aedc	add	x0, x8, #0x8
000000000014aee0	cbz	w20, 0x14af54
000000000014aee4	add	x20, sp, #0x8
000000000014aee8	add	x8, sp, #0x8
000000000014aeec	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000014aef0	str	xzr, [sp, #0x20]
000000000014aef4	ldrb	w8, [sp, #0x1f]
000000000014aef8	sxtb	w9, w8
000000000014aefc	ldp	x10, x11, [sp, #0x8]
000000000014af00	cmp	w9, #0x0
000000000014af04	csel	x0, x10, x20, lt
000000000014af08	csel	x1, x11, x8, lt
000000000014af0c	add	x2, sp, #0x20
000000000014af10	mov	w3, #0x0
000000000014af14	mov	w4, #0x48
000000000014af18	bl	__Z18csBase64Encode_ExtPKclRPcbj
000000000014af1c	mov	x2, x0
000000000014af20	str	x0, [sp, #0x28]
000000000014af24	ldrsb	w8, [sp, #0x1f]
000000000014af28	tbz	w8, #0x1f, 0x14af38
000000000014af2c	ldr	x0, [sp, #0x8]
000000000014af30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014af34	ldr	x2, [sp, #0x28]
000000000014af38	ldr	x1, [sp, #0x20]
000000000014af3c	mov	x0, x19
000000000014af40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
000000000014af44	ldr	x0, [sp, #0x20]
000000000014af48	cbz	x0, 0x14af5c
000000000014af4c	bl	0x889274 ; symbol stub for: __ZdaPv
000000000014af50	b	0x14af5c
000000000014af54	mov	x8, x19
000000000014af58	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000014af5c	adrp	x20, 2190 ; 0x9d8000
000000000014af60	add	x20, x20, #0x6c8
000000000014af64	ldr	x8, [x20]
000000000014af68	str	x8, [sp, #0x30]
000000000014af6c	ldr	x9, [x20, #0x18]
000000000014af70	ldur	x8, [x8, #-0x18]
000000000014af74	add	x21, sp, #0x30
000000000014af78	str	x9, [x21, x8]
000000000014af7c	add	x19, x21, #0x8
000000000014af80	adrp	x8, 2190 ; 0x9d8000
000000000014af84	add	x8, x8, #0x750
000000000014af88	add	x8, x8, #0x10
000000000014af8c	str	x8, [sp, #0x38]
000000000014af90	ldrsb	w8, [sp, #0x8f]
000000000014af94	tbz	w8, #0x1f, 0x14afa0
000000000014af98	ldr	x0, [sp, #0x78]
000000000014af9c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014afa0	mov	x0, x19
000000000014afa4	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000014afa8	add	x1, x20, #0x8
000000000014afac	add	x0, sp, #0x30
000000000014afb0	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000014afb4	add	x0, x21, #0x70
000000000014afb8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000014afbc	sub	x0, x29, #0xb8
000000000014afc0	bl	__ZN6CdxMolD1Ev
000000000014afc4	add	sp, sp, #0x1d0
000000000014afc8	ldp	x29, x30, [sp, #0x20]
000000000014afcc	ldp	x20, x19, [sp, #0x10]
000000000014afd0	ldp	x22, x21, [sp], #0x30
000000000014afd4	ret
000000000014afd8	mov	x19, x0
000000000014afdc	ldr	x0, [sp, #0x20]
000000000014afe0	cbz	x0, 0x14b014
000000000014afe4	bl	0x889274 ; symbol stub for: __ZdaPv
000000000014afe8	b	0x14b014
000000000014afec	mov	x19, x0
000000000014aff0	ldrsb	w8, [sp, #0x1f]
000000000014aff4	tbz	w8, #0x1f, 0x14b014
000000000014aff8	ldr	x0, [sp, #0x8]
000000000014affc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014b000	b	0x14b014
000000000014b004	b	0x14b010
000000000014b008	mov	x19, x0
000000000014b00c	b	0x14b01c
000000000014b010	mov	x19, x0
000000000014b014	add	x0, sp, #0x30
000000000014b018	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000014b01c	sub	x0, x29, #0xb8
000000000014b020	bl	__ZN6CdxMolD1Ev
000000000014b024	mov	x0, x19
000000000014b028	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lmsMstSearch::Add(int&, std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN12lmsMstSearch3AddERiRNSt3__113basic_istreamIcNS1_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
000000000014bc94	stp	x22, x21, [sp, #-0x30]!
000000000014bc98	stp	x20, x19, [sp, #0x10]
000000000014bc9c	stp	x29, x30, [sp, #0x20]
000000000014bca0	add	x29, sp, #0x20
000000000014bca4	mov	x20, x0
000000000014bca8	ldr	x0, [x0]
000000000014bcac	cbz	x0, 0x14bd28
000000000014bcb0	mov	x21, x2
000000000014bcb4	mov	x19, x1
000000000014bcb8	ldr	x8, [x0]
000000000014bcbc	ldr	x8, [x8, #0x30]
000000000014bcc0	blr	x8
000000000014bcc4	tbz	w0, #0x0, 0x14bd28
000000000014bcc8	ldr	x8, [x21]
000000000014bccc	ldur	x8, [x8, #-0x18]
000000000014bcd0	add	x8, x21, x8
000000000014bcd4	ldrb	w8, [x8, #0x20]
000000000014bcd8	mov	w9, #0x5
000000000014bcdc	tst	w8, w9
000000000014bce0	b.ne	0x14bd44
000000000014bce4	ldr	w8, [x19]
000000000014bce8	tbnz	w8, #0x1f, 0x14bd60
000000000014bcec	mov	x0, x21
000000000014bcf0	bl	__ZN12lmsMstSearch26StreamToMoleculeOrReactionERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000014bcf4	cbz	x0, 0x14bd7c
000000000014bcf8	mov	x21, x0
000000000014bcfc	mov	x0, x20
000000000014bd00	mov	x1, x19
000000000014bd04	mov	x2, x21
000000000014bd08	bl	__ZN12lmsMstSearch3AddERiR20ccMoleculeOrReaction
000000000014bd0c	ldr	x8, [x21]
000000000014bd10	ldr	x1, [x8, #0x8]
000000000014bd14	mov	x0, x21
000000000014bd18	ldp	x29, x30, [sp, #0x20]
000000000014bd1c	ldp	x20, x19, [sp, #0x10]
000000000014bd20	ldp	x22, x21, [sp], #0x30
000000000014bd24	br	x1
000000000014bd28	mov	w0, #0x18
000000000014bd2c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014bd30	mov	x19, x0
000000000014bd34	mov	w1, #0x5
000000000014bd38	mov	x2, #0x0
000000000014bd3c	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014bd40	b	0x14bd94
000000000014bd44	mov	w0, #0x18
000000000014bd48	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014bd4c	mov	x19, x0
000000000014bd50	mov	w1, #0x7
000000000014bd54	mov	x2, #0x0
000000000014bd58	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014bd5c	b	0x14bd94
000000000014bd60	mov	w0, #0x18
000000000014bd64	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014bd68	mov	x19, x0
000000000014bd6c	mov	w1, #0x8
000000000014bd70	mov	x2, #0x0
000000000014bd74	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014bd78	b	0x14bd94
000000000014bd7c	mov	w0, #0x18
000000000014bd80	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014bd84	mov	x19, x0
000000000014bd88	mov	w1, #0x4
000000000014bd8c	mov	x2, #0x0
000000000014bd90	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014bd94	adrp	x1, 2163 ; 0x9be000
000000000014bd98	add	x1, x1, #0xe18
000000000014bd9c	adrp	x2, 0 ; 0x14b000
000000000014bda0	add	x2, x2, #0x3b0
000000000014bda4	mov	x0, x19
000000000014bda8	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000014bdac	b	0x14bdb8
000000000014bdb0	b	0x14bdb8
000000000014bdb4	b	0x14bdb8
000000000014bdb8	mov	x20, x0
000000000014bdbc	mov	x0, x19
000000000014bdc0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000014bdc4	mov	x0, x20
000000000014bdc8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lmsMstSearch::Add(int&, ccMoleculeOrReaction&)`

- **符号原名**：`__ZN12lmsMstSearch3AddERiR20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000014bbb0	sub	sp, sp, #0x40
000000000014bbb4	stp	x22, x21, [sp, #0x10]
000000000014bbb8	stp	x20, x19, [sp, #0x20]
000000000014bbbc	stp	x29, x30, [sp, #0x30]
000000000014bbc0	add	x29, sp, #0x30
000000000014bbc4	mov	x20, x2
000000000014bbc8	mov	x19, x1
000000000014bbcc	mov	x21, x0
000000000014bbd0	ldr	x0, [x0]
000000000014bbd4	ldr	w1, [x1]
000000000014bbd8	mov	w2, #0x10
000000000014bbdc	bl	__ZNK5MolDB7IsNewIDEiPP5ccErr
000000000014bbe0	tbz	w0, #0x0, 0x14bc2c
000000000014bbe4	ldr	x0, [x21]
000000000014bbe8	ldr	w2, [x19]
000000000014bbec	mov	w8, #0x10
000000000014bbf0	str	x8, [sp]
000000000014bbf4	mov	x1, x20
000000000014bbf8	mov	w3, #0x0
000000000014bbfc	mov	w4, #0x0
000000000014bc00	mov	w5, #0x0
000000000014bc04	mov	w6, #0x0
000000000014bc08	mov	w7, #0x1
000000000014bc0c	bl	__ZN5MolDB6PutMolEP20ccMoleculeOrReactionibbbjbPP5ccErr
000000000014bc10	str	w0, [x19]
000000000014bc14	cbz	w0, 0x14bc48
000000000014bc18	ldp	x29, x30, [sp, #0x30]
000000000014bc1c	ldp	x20, x19, [sp, #0x20]
000000000014bc20	ldp	x22, x21, [sp, #0x10]
000000000014bc24	add	sp, sp, #0x40
000000000014bc28	ret
000000000014bc2c	mov	w0, #0x18
000000000014bc30	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014bc34	mov	x19, x0
000000000014bc38	mov	w1, #0x9
000000000014bc3c	mov	x2, #0x0
000000000014bc40	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014bc44	b	0x14bc64
000000000014bc48	mov	w0, #0x18
000000000014bc4c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000014bc50	mov	x19, x0
000000000014bc54	adrp	x2, 1999 ; 0x91a000
000000000014bc58	add	x2, x2, #0x97b ; literal pool for: "?Add: returned unexpected ID"
000000000014bc5c	mov	w1, #0x2
000000000014bc60	bl	__ZN12lmsExceptionC1E13lmsReturnCodePKc
000000000014bc64	adrp	x1, 2163 ; 0x9be000
000000000014bc68	add	x1, x1, #0xe18
000000000014bc6c	adrp	x2, 0 ; 0x14b000
000000000014bc70	add	x2, x2, #0x3b0
000000000014bc74	mov	x0, x19
000000000014bc78	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000014bc7c	b	0x14bc80
000000000014bc80	mov	x20, x0
000000000014bc84	mov	x0, x19
000000000014bc88	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000014bc8c	mov	x0, x20
000000000014bc90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lmsMstSearch::~lmsMstSearch()`

- **符号原名**：`__ZN12lmsMstSearchD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000014b02c	stp	x20, x19, [sp, #-0x20]!
000000000014b030	stp	x29, x30, [sp, #0x10]
000000000014b034	add	x29, sp, #0x10
000000000014b038	mov	x19, x0
000000000014b03c	ldr	x0, [x0]
000000000014b040	cbz	x0, 0x14b064
000000000014b044	ldr	x8, [x0]
000000000014b048	ldr	x8, [x8, #0x28]
000000000014b04c	blr	x8
000000000014b050	ldr	x0, [x19]
000000000014b054	cbz	x0, 0x14b064
000000000014b058	ldr	x8, [x0]
000000000014b05c	ldr	x8, [x8, #0x8]
000000000014b060	blr	x8
000000000014b064	str	xzr, [x19]
000000000014b068	ldr	x0, [x19, #0x48]
000000000014b06c	cbz	x0, 0x14b074
000000000014b070	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
000000000014b074	add	x0, x19, #0x8
000000000014b078	bl	0x889820 ; symbol stub for: _pthread_mutex_destroy
000000000014b07c	mov	x0, x19
000000000014b080	ldp	x29, x30, [sp, #0x10]
000000000014b084	ldp	x20, x19, [sp], #0x20
000000000014b088	ret
000000000014b08c	bl	___clang_call_terminate
000000000014b090	bl	___clang_call_terminate
000000000014b094	bl	___clang_call_terminate
```

### `lmsMstSearch::SetMolDBMst(MolDB_Mst*)`

- **符号原名**：`__ZN12lmsMstSearch11SetMolDBMstEP9MolDB_Mst`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000014b0e4	stp	x20, x19, [sp, #-0x20]!
000000000014b0e8	stp	x29, x30, [sp, #0x10]
000000000014b0ec	add	x29, sp, #0x10
000000000014b0f0	mov	x19, x1
000000000014b0f4	mov	x20, x0
000000000014b0f8	ldr	x0, [x0]
000000000014b0fc	cbz	x0, 0x14b120
000000000014b100	ldr	x8, [x0]
000000000014b104	ldr	x8, [x8, #0x28]
000000000014b108	blr	x8
000000000014b10c	ldr	x0, [x20]
000000000014b110	cbz	x0, 0x14b120
000000000014b114	ldr	x8, [x0]
000000000014b118	ldr	x8, [x8, #0x8]
000000000014b11c	blr	x8
000000000014b120	str	x19, [x20]
000000000014b124	ldp	x29, x30, [sp, #0x10]
000000000014b128	ldp	x20, x19, [sp], #0x20
000000000014b12c	ret
```

### `lmsMstSearch::Close()`

- **符号原名**：`__ZN12lmsMstSearch5CloseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000014b098	stp	x20, x19, [sp, #-0x20]!
000000000014b09c	stp	x29, x30, [sp, #0x10]
000000000014b0a0	add	x29, sp, #0x10
000000000014b0a4	mov	x19, x0
000000000014b0a8	ldr	x0, [x0]
000000000014b0ac	cbz	x0, 0x14b0d0
000000000014b0b0	ldr	x8, [x0]
000000000014b0b4	ldr	x8, [x8, #0x28]
000000000014b0b8	blr	x8
000000000014b0bc	ldr	x0, [x19]
000000000014b0c0	cbz	x0, 0x14b0d0
000000000014b0c4	ldr	x8, [x0]
000000000014b0c8	ldr	x8, [x8, #0x8]
000000000014b0cc	blr	x8
000000000014b0d0	str	xzr, [x19]
000000000014b0d4	ldp	x29, x30, [sp, #0x10]
000000000014b0d8	ldp	x20, x19, [sp], #0x20
000000000014b0dc	ret
```

### `lmsMstSearch::IsOpen()`

- **符号原名**：`__ZN12lmsMstSearch6IsOpenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000014b5fc	ldr	x0, [x0]
000000000014b600	cbz	x0, 0x14b610
000000000014b604	ldr	x8, [x0]
000000000014b608	ldr	x1, [x8, #0x30]
000000000014b60c	br	x1
000000000014b610	ret
```

### `lmsMstSearch::Exists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12lmsMstSearch6ExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000014b398	ldrsb	w8, [x0, #0x17]
000000000014b39c	ldr	x9, [x0]
000000000014b3a0	cmp	w8, #0x0
000000000014b3a4	csel	x0, x9, x0, lt
000000000014b3a8	b	__Z10FileExistsPKc
```


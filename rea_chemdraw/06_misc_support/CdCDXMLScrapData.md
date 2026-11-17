# 类反汇编规范：`CdCDXMLScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdCDXMLScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |
| `CdCDXMLScrapData::CopyFromDocument(CdSelection const&)` | 68 | Complex |
| `CdCDXMLScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 32 | Medium |
| `CdCDXMLScrapData::PasteInDocument(Page*, PastePreference) const` | 109 | Complex |
| `CdCDXMLScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const` | 115 | Complex |
| `CdCDXMLScrapData::ReadCDXObjects(std::__1::basic_istream<char, std::__1::char_traits<char>>&) const` | 217 | Complex |
| `CdCDXMLScrapData::ReadCDXObjects() const` | 48 | Complex |
| `CdCDXMLScrapData::~CdCDXMLScrapData()` | 1 | Trivial/Inline |
| `CdCDXMLScrapData::~CdCDXMLScrapData()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdCDXMLScrapData::ReadCDXObjects(std::__1::basic_istream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK16CdCDXMLScrapData14ReadCDXObjectsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：217 行

```asm
0000000000049af8	sub	sp, sp, #0xa0
0000000000049afc	stp	x22, x21, [sp, #0x70]
0000000000049b00	stp	x20, x19, [sp, #0x80]
0000000000049b04	stp	x29, x30, [sp, #0x90]
0000000000049b08	add	x29, sp, #0x90
0000000000049b0c	mov	x20, x1
0000000000049b10	mov	x19, x8
0000000000049b14	str	xzr, [x8]
0000000000049b18	stp	xzr, xzr, [sp, #0x30]
0000000000049b1c	str	xzr, [sp, #0x40]
0000000000049b20	adrp	x1, 1484 ; 0x615000
0000000000049b24	add	x1, x1, #0x6c ; literal pool for: "text/xml"
0000000000049b28	add	x0, sp, #0x18
0000000000049b2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000049b30	add	x8, sp, #0x30
0000000000049b34	add	x21, x8, #0x10
0000000000049b38	str	x21, [sp, #0x68]
0000000000049b3c	mov	x0, x21
0000000000049b40	mov	w1, #0x1
0000000000049b44	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000049b48	stp	x0, x0, [sp, #0x48]
0000000000049b4c	mov	w8, #0x18
0000000000049b50	madd	x8, x1, x8, x0
0000000000049b54	str	x8, [sp, #0x60]
0000000000049b58	ldur	q0, [sp, #0x18]
0000000000049b5c	ldr	x8, [sp, #0x28]
0000000000049b60	str	x8, [x0, #0x10]
0000000000049b64	str	q0, [x0]
0000000000049b68	stp	xzr, xzr, [sp, #0x20]
0000000000049b6c	str	xzr, [sp, #0x18]
0000000000049b70	add	x8, x0, #0x18
0000000000049b74	str	x8, [sp, #0x58]
0000000000049b78	add	x0, sp, #0x30
0000000000049b7c	add	x1, sp, #0x48
0000000000049b80	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000049b84	add	x0, sp, #0x48
0000000000049b88	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000049b8c	ldrsb	w8, [sp, #0x2f]
0000000000049b90	tbz	w8, #0x1f, 0x49b9c
0000000000049b94	ldr	x0, [sp, #0x18]
0000000000049b98	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049b9c	adrp	x1, 1484 ; 0x615000
0000000000049ba0	add	x1, x1, #0xd3d ; literal pool for: "chemical/x-cdxml"
0000000000049ba4	add	x0, sp, #0x18
0000000000049ba8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000049bac	ldp	x10, x9, [sp, #0x38]
0000000000049bb0	cmp	x10, x9
0000000000049bb4	b.hs	0x49bd4
0000000000049bb8	ldur	q0, [sp, #0x18]
0000000000049bbc	ldr	x8, [sp, #0x28]
0000000000049bc0	str	x8, [x10, #0x10]
0000000000049bc4	str	q0, [x10]
0000000000049bc8	add	x8, x10, #0x18
0000000000049bcc	str	x8, [sp, #0x38]
0000000000049bd0	b	0x49c98
0000000000049bd4	mov	x8, #-0x5555555555555556
0000000000049bd8	movk	x8, #0xaaa, lsl #48
0000000000049bdc	ldr	x11, [sp, #0x30]
0000000000049be0	sub	x10, x10, x11
0000000000049be4	asr	x10, x10, #3
0000000000049be8	mov	x12, #-0x5555555555555556
0000000000049bec	movk	x12, #0xaaab
0000000000049bf0	mul	x22, x10, x12
0000000000049bf4	add	x10, x22, #0x1
0000000000049bf8	cmp	x10, x8
0000000000049bfc	b.hi	0x49d68
0000000000049c00	sub	x9, x9, x11
0000000000049c04	asr	x9, x9, #3
0000000000049c08	mul	x9, x9, x12
0000000000049c0c	lsl	x11, x9, #1
0000000000049c10	cmp	x11, x10
0000000000049c14	csel	x10, x11, x10, hi
0000000000049c18	mov	x11, #0x5555555555555555
0000000000049c1c	movk	x11, #0x555, lsl #48
0000000000049c20	cmp	x9, x11
0000000000049c24	csel	x1, x10, x8, lo
0000000000049c28	str	x21, [sp, #0x68]
0000000000049c2c	cbz	x1, 0x49c3c
0000000000049c30	mov	x0, x21
0000000000049c34	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000049c38	b	0x49c40
0000000000049c3c	mov	x0, #0x0
0000000000049c40	mov	w8, #0x18
0000000000049c44	madd	x9, x22, x8, x0
0000000000049c48	stp	x0, x9, [sp, #0x48]
0000000000049c4c	madd	x8, x1, x8, x0
0000000000049c50	str	x8, [sp, #0x60]
0000000000049c54	ldur	q0, [sp, #0x18]
0000000000049c58	ldr	x8, [sp, #0x28]
0000000000049c5c	str	x8, [x9, #0x10]
0000000000049c60	str	q0, [x9]
0000000000049c64	stp	xzr, xzr, [sp, #0x20]
0000000000049c68	str	xzr, [sp, #0x18]
0000000000049c6c	add	x8, x9, #0x18
0000000000049c70	str	x8, [sp, #0x58]
0000000000049c74	add	x0, sp, #0x30
0000000000049c78	add	x1, sp, #0x48
0000000000049c7c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000049c80	add	x0, sp, #0x48
0000000000049c84	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000049c88	ldrsb	w8, [sp, #0x2f]
0000000000049c8c	tbz	w8, #0x1f, 0x49c98
0000000000049c90	ldr	x0, [sp, #0x18]
0000000000049c94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049c98	stp	xzr, xzr, [sp, #0x48]
0000000000049c9c	str	xzr, [sp, #0x58]
0000000000049ca0	adrp	x1, 1484 ; 0x615000
0000000000049ca4	add	x1, x1, #0xd3d ; literal pool for: "chemical/x-cdxml"
0000000000049ca8	mov	x0, sp
0000000000049cac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000049cb0	add	x8, sp, #0x18
0000000000049cb4	mov	x1, sp
0000000000049cb8	add	x2, sp, #0x30
0000000000049cbc	add	x5, sp, #0x48
0000000000049cc0	mov	x0, x20
0000000000049cc4	mov	x3, x19
0000000000049cc8	mov	w4, #0x0
0000000000049ccc	bl	0x57325c ; symbol stub for: __Z13ffReadAnyFilePNSt3__113basic_istreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEERKNS_6vectorIS8_NS6_IS8_EEEERNS_10unique_ptrI9CDXObjectNS_14default_deleteISH_EEEEiPS8_
0000000000049cd0	ldrsb	w8, [sp, #0x17]
0000000000049cd4	tbz	w8, #0x1f, 0x49ce0
0000000000049cd8	ldr	x0, [sp]
0000000000049cdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049ce0	add	x0, sp, #0x18
0000000000049ce4	bl	__Z24MimeTypeToFinderFileTypeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000049ce8	cbz	w0, 0x49d30
0000000000049cec	ldrsb	w8, [sp, #0x2f]
0000000000049cf0	tbz	w8, #0x1f, 0x49cfc
0000000000049cf4	ldr	x0, [sp, #0x18]
0000000000049cf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049cfc	ldrsb	w8, [sp, #0x5f]
0000000000049d00	tbz	w8, #0x1f, 0x49d0c
0000000000049d04	ldr	x0, [sp, #0x48]
0000000000049d08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049d0c	add	x8, sp, #0x30
0000000000049d10	str	x8, [sp, #0x48]
0000000000049d14	add	x0, sp, #0x48
0000000000049d18	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000049d1c	ldp	x29, x30, [sp, #0x90]
0000000000049d20	ldp	x20, x19, [sp, #0x80]
0000000000049d24	ldp	x22, x21, [sp, #0x70]
0000000000049d28	add	sp, sp, #0xa0
0000000000049d2c	ret
0000000000049d30	ldrb	w8, [sp, #0x5f]
0000000000049d34	sxtb	w9, w8
0000000000049d38	ldr	x10, [sp, #0x50]
0000000000049d3c	cmp	w9, #0x0
0000000000049d40	csel	x8, x10, x8, lt
0000000000049d44	cbnz	x8, 0x49d74
0000000000049d48	mov	w0, #0x4
0000000000049d4c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000049d50	mov	x21, x0
0000000000049d54	mov	w8, #0x218
0000000000049d58	str	w8, [x0]
0000000000049d5c	adrp	x1, 1585 ; 0x67a000
0000000000049d60	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
0000000000049d64	b	0x49d94
0000000000049d68	add	x0, sp, #0x30
0000000000049d6c	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
0000000000049d70	b	0x49da0
0000000000049d74	mov	w0, #0x2
0000000000049d78	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000049d7c	mov	x21, x0
0000000000049d80	add	x0, sp, #0x48
0000000000049d84	bl	__ZN14OSErrException18CustomErrorMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000049d88	strh	w0, [x21]
0000000000049d8c	adrp	x1, 1585 ; 0x67a000
0000000000049d90	ldr	x1, [x1, #0x9b8] ; literal pool symbol address: __ZTIs
0000000000049d94	mov	x0, x21
0000000000049d98	mov	x2, #0x0
0000000000049d9c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000049da0	brk	#0x1
0000000000049da4	mov	x20, x0
0000000000049da8	mov	x0, x21
0000000000049dac	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000049db0	b	0x49e0c
0000000000049db4	b	0x49ddc
0000000000049db8	b	0x49dec
0000000000049dbc	mov	x20, x0
0000000000049dc0	ldrsb	w8, [sp, #0x17]
0000000000049dc4	tbz	w8, #0x1f, 0x49e1c
0000000000049dc8	ldr	x0, [sp]
0000000000049dcc	b	0x49e18
0000000000049dd0	mov	x20, x0
0000000000049dd4	b	0x49e1c
0000000000049dd8	b	0x49e00
0000000000049ddc	mov	x20, x0
0000000000049de0	add	x0, sp, #0x48
0000000000049de4	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000049de8	b	0x49df0
0000000000049dec	mov	x20, x0
0000000000049df0	ldrsb	w8, [sp, #0x2f]
0000000000049df4	tbz	w8, #0x1f, 0x49e2c
0000000000049df8	ldr	x0, [sp, #0x18]
0000000000049dfc	b	0x49e28
0000000000049e00	mov	x20, x0
0000000000049e04	b	0x49e2c
0000000000049e08	mov	x20, x0
0000000000049e0c	ldrsb	w8, [sp, #0x2f]
0000000000049e10	tbz	w8, #0x1f, 0x49e1c
0000000000049e14	ldr	x0, [sp, #0x18]
0000000000049e18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049e1c	ldrsb	w8, [sp, #0x5f]
0000000000049e20	tbz	w8, #0x1f, 0x49e2c
0000000000049e24	ldr	x0, [sp, #0x48]
0000000000049e28	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049e2c	add	x8, sp, #0x30
0000000000049e30	str	x8, [sp, #0x18]
0000000000049e34	add	x0, sp, #0x18
0000000000049e38	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000049e3c	ldr	x0, [x19]
0000000000049e40	str	xzr, [x19]
0000000000049e44	cbz	x0, 0x49e54
0000000000049e48	ldr	x8, [x0]
0000000000049e4c	ldr	x8, [x8, #0x48]
0000000000049e50	blr	x8
0000000000049e54	mov	x0, x20
0000000000049e58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdCDXMLScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const`

- **符号原名**：`__ZNK16CdCDXMLScrapData15PasteDirectFromEP4PagePNSt3__113basic_istreamIcNS2_11char_traitsIcEEEE15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
000000000004992c	sub	sp, sp, #0x70
0000000000049930	stp	x22, x21, [sp, #0x40]
0000000000049934	stp	x20, x19, [sp, #0x50]
0000000000049938	stp	x29, x30, [sp, #0x60]
000000000004993c	add	x29, sp, #0x60
0000000000049940	mov	x19, x3
0000000000049944	mov	x20, x1
0000000000049948	sub	x8, x29, #0x28
000000000004994c	mov	x1, x2
0000000000049950	bl	__ZNK16CdCDXMLScrapData14ReadCDXObjectsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000049954	ldur	x21, [x29, #-0x28]
0000000000049958	cbz	x21, 0x499e0
000000000004995c	adrp	x1, 1585 ; 0x67a000
0000000000049960	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000049964	adrp	x2, 1585 ; 0x67a000
0000000000049968	ldr	x2, [x2, #0x748] ; literal pool symbol address: __ZTI11CDXDocument
000000000004996c	mov	x0, x21
0000000000049970	mov	x3, #0x0
0000000000049974	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000049978	cbz	x0, 0x499e8
000000000004997c	mov	x22, x0
0000000000049980	stp	xzr, xzr, [sp, #0x20]
0000000000049984	str	xzr, [sp, #0x30]
0000000000049988	adrp	x1, 1483 ; 0x614000
000000000004998c	add	x1, x1, #0xcff ; literal pool for: ""
0000000000049990	add	x0, sp, #0x8
0000000000049994	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000049998	add	x5, sp, #0x20
000000000004999c	add	x7, sp, #0x8
00000000000499a0	mov	x0, x20
00000000000499a4	mov	x1, x22
00000000000499a8	mov	w2, #0x1
00000000000499ac	mov	x3, x19
00000000000499b0	mov	x4, #0x0
00000000000499b4	mov	x6, #0x0
00000000000499b8	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
00000000000499bc	mov	x19, x0
00000000000499c0	ldrsb	w8, [sp, #0x1f]
00000000000499c4	tbz	w8, #0x1f, 0x499d0
00000000000499c8	ldr	x0, [sp, #0x8]
00000000000499cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000499d0	ldur	x21, [x29, #-0x28]
00000000000499d4	stur	xzr, [x29, #-0x28]
00000000000499d8	cbnz	x21, 0x499f0
00000000000499dc	b	0x49a00
00000000000499e0	mov	w19, #0x0
00000000000499e4	b	0x49a00
00000000000499e8	mov	w19, #0x0
00000000000499ec	stur	xzr, [x29, #-0x28]
00000000000499f0	ldr	x8, [x21]
00000000000499f4	ldr	x8, [x8, #0x48]
00000000000499f8	mov	x0, x21
00000000000499fc	blr	x8
0000000000049a00	sxth	w0, w19
0000000000049a04	ldp	x29, x30, [sp, #0x60]
0000000000049a08	ldp	x20, x19, [sp, #0x50]
0000000000049a0c	ldp	x22, x21, [sp, #0x40]
0000000000049a10	add	sp, sp, #0x70
0000000000049a14	ret
0000000000049a18	mov	x19, x1
0000000000049a1c	mov	x20, x0
0000000000049a20	ldrsb	w8, [sp, #0x1f]
0000000000049a24	tbz	w8, #0x1f, 0x49a3c
0000000000049a28	ldr	x0, [sp, #0x8]
0000000000049a2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049a30	b	0x49a3c
0000000000049a34	mov	x19, x1
0000000000049a38	mov	x20, x0
0000000000049a3c	ldur	x0, [x29, #-0x28]
0000000000049a40	stur	xzr, [x29, #-0x28]
0000000000049a44	cbz	x0, 0x49a60
0000000000049a48	ldr	x8, [x0]
0000000000049a4c	ldr	x8, [x8, #0x48]
0000000000049a50	blr	x8
0000000000049a54	b	0x49a60
0000000000049a58	mov	x19, x1
0000000000049a5c	mov	x20, x0
0000000000049a60	mov	x0, x20
0000000000049a64	cmp	w19, #0x3
0000000000049a68	b.ne	0x49a78
0000000000049a6c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000049a70	ldrh	w19, [x0, #0x10]
0000000000049a74	b	0x49ab8
0000000000049a78	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000049a7c	cmp	w19, #0x2
0000000000049a80	b.ne	0x49ac0
0000000000049a84	ldr	x8, [x0]
0000000000049a88	ldr	x8, [x8, #0x10]
0000000000049a8c	blr	x8
0000000000049a90	mov	x1, x0
0000000000049a94	add	x0, sp, #0x20
0000000000049a98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000049a9c	add	x0, sp, #0x20
0000000000049aa0	bl	__ZN14OSErrException18CustomErrorMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000049aa4	mov	x19, x0
0000000000049aa8	ldrsb	w8, [sp, #0x37]
0000000000049aac	tbz	w8, #0x1f, 0x49ab8
0000000000049ab0	ldr	x0, [sp, #0x20]
0000000000049ab4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049ab8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000049abc	b	0x49a00
0000000000049ac0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000049ac4	mov	w19, #0xffce
0000000000049ac8	b	0x49a00
0000000000049acc	mov	x19, x0
0000000000049ad0	ldrsb	w8, [sp, #0x37]
0000000000049ad4	tbz	w8, #0x1f, 0x49ae8
0000000000049ad8	ldr	x0, [sp, #0x20]
0000000000049adc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049ae0	b	0x49ae8
0000000000049ae4	mov	x19, x0
0000000000049ae8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000049aec	mov	x0, x19
0000000000049af0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000049af4	bl	___clang_call_terminate
```

### `CdCDXMLScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK16CdCDXMLScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
0000000000049778	sub	sp, sp, #0x60
000000000004977c	stp	x22, x21, [sp, #0x30]
0000000000049780	stp	x20, x19, [sp, #0x40]
0000000000049784	stp	x29, x30, [sp, #0x50]
0000000000049788	add	x29, sp, #0x50
000000000004978c	mov	x21, x2
0000000000049790	mov	x19, x1
0000000000049794	mov	x20, x0
0000000000049798	ldr	x8, [x0]
000000000004979c	ldr	x8, [x8, #0x18]
00000000000497a0	blr	x8
00000000000497a4	cbz	w0, 0x498a0
00000000000497a8	ldrsb	w8, [x20, #0x27]
00000000000497ac	tbnz	w8, #0x1f, 0x497b8
00000000000497b0	and	x2, x8, #0xff
00000000000497b4	b	0x497bc
00000000000497b8	ldr	x2, [x20, #0x18]
00000000000497bc	mov	x0, x20
00000000000497c0	mov	x1, x19
00000000000497c4	bl	__ZNK11CdScrapData10BeginPasteEP4Pagel
00000000000497c8	mov	x0, sp
00000000000497cc	bl	__ZN12DataImporterC1Ev
00000000000497d0	mov	x0, sp
00000000000497d4	mov	x1, x21
00000000000497d8	bl	__ZN12DataImporter18SetPastePreferenceE15PastePreference
00000000000497dc	mov	x0, sp
00000000000497e0	mov	w1, #0x784d
00000000000497e4	movk	w1, #0x4364, lsl #16
00000000000497e8	bl	__ZN12DataImporter18SetSpecifiedFormatE14FinderFileType
00000000000497ec	mov	x0, sp
00000000000497f0	mov	w1, #0x0
00000000000497f4	bl	__ZN12DataImporter22SetFormatDetectionModeENS_19FormatDetectionModeE
00000000000497f8	mov	x0, sp
00000000000497fc	mov	w1, #0x1
0000000000049800	bl	__ZN12DataImporter27SetRepositionOffPageObjectsEb
0000000000049804	mov	x0, sp
0000000000049808	mov	w1, #0x1
000000000004980c	bl	__ZN12DataImporter39SetIgnoreDocumentLevelCustomAnnotationsEb
0000000000049810	add	x1, x20, #0x10
0000000000049814	mov	x0, sp
0000000000049818	mov	x2, x19
000000000004981c	bl	__ZN12DataImporter6ImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Page
0000000000049820	ldrsb	w8, [sp, #0x17]
0000000000049824	tbz	w8, #0x1f, 0x49830
0000000000049828	ldr	x0, [sp]
000000000004982c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049830	mov	w21, #0x0
0000000000049834	sxth	w2, w21
0000000000049838	mov	x0, x20
000000000004983c	mov	x1, x19
0000000000049840	bl	__ZNK11CdScrapData8EndPasteEPK4Pages
0000000000049844	mov	x20, x0
0000000000049848	ldr	x2, [x19, #0x8]
000000000004984c	mov	w0, #0x0
0000000000049850	mov	x1, x20
0000000000049854	bl	__Z8ErrCheckssPK12DocumentBase
0000000000049858	bl	__Z18GetContextMenuPagev
000000000004985c	cbnz	x0, 0x49898
0000000000049860	ldr	x8, [x19, #0x8]
0000000000049864	ldr	x8, [x8, #0x210]
0000000000049868	cbz	x8, 0x49898
000000000004986c	mov	x22, sp
0000000000049870	mov	x0, sp
0000000000049874	mov	x1, x19
0000000000049878	bl	__ZN19SpatialObjectPlacerC1ER4Page
000000000004987c	ldr	x8, [x19, #0x8]
0000000000049880	add	x1, x8, #0x200
0000000000049884	mov	x0, sp
0000000000049888	bl	__ZN19SpatialObjectPlacer22PlaceObjectsAtFreeSpotER11CDObjectSetI8CDObjectE
000000000004988c	add	x0, x22, #0x8
0000000000049890	ldr	x1, [sp, #0x10]
0000000000049894	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000049898	cmp	w20, #0x0
000000000004989c	cset	w0, eq
00000000000498a0	ldp	x29, x30, [sp, #0x50]
00000000000498a4	ldp	x20, x19, [sp, #0x40]
00000000000498a8	ldp	x22, x21, [sp, #0x30]
00000000000498ac	add	sp, sp, #0x60
00000000000498b0	ret
00000000000498b4	mov	x21, x0
00000000000498b8	add	x0, x22, #0x8
00000000000498bc	ldr	x1, [sp, #0x10]
00000000000498c0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000498c4	mov	x0, x21
00000000000498c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000498cc	mov	x22, x1
00000000000498d0	mov	x21, x0
00000000000498d4	b	0x498f0
00000000000498d8	mov	x22, x1
00000000000498dc	mov	x21, x0
00000000000498e0	ldrsb	w8, [sp, #0x17]
00000000000498e4	tbz	w8, #0x1f, 0x498f0
00000000000498e8	ldr	x0, [sp]
00000000000498ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000498f0	cmp	w22, #0x1
00000000000498f4	b.ne	0x498c4
00000000000498f8	mov	x0, x21
00000000000498fc	bl	0x575a1c ; symbol stub for: ___cxa_get_exception_ptr
0000000000049900	mov	x1, x0
0000000000049904	mov	x0, sp
0000000000049908	bl	__ZN14OSErrExceptionC1ERKS_
000000000004990c	mov	x0, x21
0000000000049910	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000049914	ldrh	w21, [sp, #0x20]
0000000000049918	mov	x0, sp
000000000004991c	bl	__ZN14OSErrExceptionD2Ev
0000000000049920	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000049924	b	0x49834
0000000000049928	bl	___clang_call_terminate
```

### `CdCDXMLScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN16CdCDXMLScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000000495e8	sub	sp, sp, #0x160
00000000000495ec	stp	x28, x27, [sp, #0x120]
00000000000495f0	stp	x22, x21, [sp, #0x130]
00000000000495f4	stp	x20, x19, [sp, #0x140]
00000000000495f8	stp	x29, x30, [sp, #0x150]
00000000000495fc	add	x29, sp, #0x150
0000000000049600	mov	x19, x1
0000000000049604	mov	x20, x0
0000000000049608	add	x0, sp, #0x18
000000000004960c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000049610	ldr	x8, [x20]
0000000000049614	ldr	x8, [x8, #0x58]
0000000000049618	add	x1, sp, #0x18
000000000004961c	mov	x0, x20
0000000000049620	mov	x2, x19
0000000000049624	blr	x8
0000000000049628	mov	x19, x0
000000000004962c	cbnz	w0, 0x49664
0000000000049630	add	x8, sp, #0x18
0000000000049634	add	x0, x8, #0x8
0000000000049638	mov	x8, sp
000000000004963c	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000049640	add	x21, x20, #0x10
0000000000049644	ldrsb	w8, [x20, #0x27]
0000000000049648	tbz	w8, #0x1f, 0x49654
000000000004964c	ldr	x0, [x21]
0000000000049650	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049654	ldr	q0, [sp]
0000000000049658	str	q0, [x21]
000000000004965c	ldr	x8, [sp, #0x10]
0000000000049660	str	x8, [x21, #0x10]
0000000000049664	adrp	x21, 1585 ; 0x67a000
0000000000049668	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000004966c	ldr	x8, [x21]
0000000000049670	str	x8, [sp, #0x18]
0000000000049674	ldr	x9, [x21, #0x18]
0000000000049678	ldur	x8, [x8, #-0x18]
000000000004967c	add	x22, sp, #0x18
0000000000049680	str	x9, [x22, x8]
0000000000049684	add	x20, x22, #0x8
0000000000049688	adrp	x8, 1585 ; 0x67a000
000000000004968c	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000049690	add	x8, x8, #0x10
0000000000049694	str	x8, [sp, #0x20]
0000000000049698	ldrsb	w8, [sp, #0x77]
000000000004969c	tbz	w8, #0x1f, 0x496a8
00000000000496a0	ldr	x0, [sp, #0x60]
00000000000496a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000496a8	mov	x0, x20
00000000000496ac	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000496b0	add	x1, x21, #0x8
00000000000496b4	add	x0, sp, #0x18
00000000000496b8	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000496bc	add	x0, x22, #0x70
00000000000496c0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000496c4	mov	x0, x19
00000000000496c8	ldp	x29, x30, [sp, #0x150]
00000000000496cc	ldp	x20, x19, [sp, #0x140]
00000000000496d0	ldp	x22, x21, [sp, #0x130]
00000000000496d4	ldp	x28, x27, [sp, #0x120]
00000000000496d8	add	sp, sp, #0x160
00000000000496dc	ret
00000000000496e0	b	0x496e4
00000000000496e4	mov	x19, x0
00000000000496e8	add	x0, sp, #0x18
00000000000496ec	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000496f0	mov	x0, x19
00000000000496f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdCDXMLScrapData::ReadCDXObjects() const`

- **符号原名**：`__ZNK16CdCDXMLScrapData14ReadCDXObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
0000000000049e5c	sub	sp, sp, #0x140
0000000000049e60	stp	x22, x21, [sp, #0x110]
0000000000049e64	stp	x20, x19, [sp, #0x120]
0000000000049e68	stp	x29, x30, [sp, #0x130]
0000000000049e6c	add	x29, sp, #0x130
0000000000049e70	mov	x19, x8
0000000000049e74	add	x1, x0, #0x10
0000000000049e78	mov	x21, sp
0000000000049e7c	mov	x0, sp
0000000000049e80	mov	w2, #0x8
0000000000049e84	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000049e88	mov	x1, sp
0000000000049e8c	mov	x8, x19
0000000000049e90	bl	__ZNK16CdCDXMLScrapData14ReadCDXObjectsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000049e94	adrp	x20, 1585 ; 0x67a000
0000000000049e98	ldr	x20, [x20, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000049e9c	ldr	x8, [x20]
0000000000049ea0	str	x8, [sp]
0000000000049ea4	ldr	x9, [x20, #0x18]
0000000000049ea8	ldur	x8, [x8, #-0x18]
0000000000049eac	str	x9, [x21, x8]
0000000000049eb0	add	x19, x21, #0x10
0000000000049eb4	adrp	x8, 1585 ; 0x67a000
0000000000049eb8	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000049ebc	add	x8, x8, #0x10
0000000000049ec0	str	x8, [sp, #0x10]
0000000000049ec4	ldrsb	w8, [sp, #0x67]
0000000000049ec8	tbz	w8, #0x1f, 0x49ed4
0000000000049ecc	ldr	x0, [sp, #0x50]
0000000000049ed0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049ed4	mov	x0, x19
0000000000049ed8	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000049edc	add	x1, x20, #0x8
0000000000049ee0	mov	x19, sp
0000000000049ee4	mov	x0, sp
0000000000049ee8	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
0000000000049eec	add	x0, x19, #0x78
0000000000049ef0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000049ef4	ldp	x29, x30, [sp, #0x130]
0000000000049ef8	ldp	x20, x19, [sp, #0x120]
0000000000049efc	ldp	x22, x21, [sp, #0x110]
0000000000049f00	add	sp, sp, #0x140
0000000000049f04	ret
0000000000049f08	mov	x19, x0
0000000000049f0c	mov	x0, sp
0000000000049f10	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000049f14	mov	x0, x19
0000000000049f18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdCDXMLScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const`

- **符号原名**：`__ZNK16CdCDXMLScrapData12CopyDirectToEPNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000000496f8	sub	sp, sp, #0x60
00000000000496fc	stp	x20, x19, [sp, #0x40]
0000000000049700	stp	x29, x30, [sp, #0x50]
0000000000049704	add	x29, sp, #0x50
0000000000049708	mov	x19, x2
000000000004970c	mov	x20, x1
0000000000049710	add	x0, sp, #0x8
0000000000049714	bl	__ZN12FileExporter13ExportOptionsC1Ev
0000000000049718	add	x4, sp, #0x8
000000000004971c	mov	w0, #0x784d
0000000000049720	movk	w0, #0x4364, lsl #16
0000000000049724	mov	x1, x19
0000000000049728	mov	x2, x20
000000000004972c	mov	w3, #0x0
0000000000049730	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
0000000000049734	mov	x19, x0
0000000000049738	ldrsb	w8, [sp, #0x1f]
000000000004973c	tbz	w8, #0x1f, 0x49748
0000000000049740	ldr	x0, [sp, #0x8]
0000000000049744	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049748	mov	x0, x19
000000000004974c	ldp	x29, x30, [sp, #0x50]
0000000000049750	ldp	x20, x19, [sp, #0x40]
0000000000049754	add	sp, sp, #0x60
0000000000049758	ret
000000000004975c	mov	x19, x0
0000000000049760	ldrsb	w8, [sp, #0x1f]
0000000000049764	tbz	w8, #0x1f, 0x49770
0000000000049768	ldr	x0, [sp, #0x8]
000000000004976c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000049770	mov	x0, x19
0000000000049774	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdCDXMLScrapData::~CdCDXMLScrapData()`

- **符号原名**：`__ZN16CdCDXMLScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000004a088	stp	x29, x30, [sp, #-0x10]!
000000000004a08c	mov	x29, sp
000000000004a090	bl	__ZN17CdStringScrapDataD2Ev
000000000004a094	ldp	x29, x30, [sp], #0x10
000000000004a098	b	0x5759a4 ; symbol stub for: __ZdlPv
```


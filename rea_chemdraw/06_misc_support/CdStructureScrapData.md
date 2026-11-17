# 类反汇编规范：`CdStructureScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdStructureScrapData::CopyFromDocument(CdSelection const&)` | 40 | Complex |
| `CdStructureScrapData::CopyDocName(DocumentMac const*)` | 25 | Medium |
| `CdStructureScrapData::CopyPrintComment(DocumentMac const*)` | 15 | Medium |
| `CdStructureScrapData::InsertInPicture(CwPortBase&) const` | 16 | Medium |
| `CdStructureScrapData::InsertDataComment(CwPortBase&) const` | 120 | Complex |
| `CdStructureScrapData::InsertDocNameComment(CwPortBase&) const` | 54 | Complex |
| `CdStructureScrapData::InsertPrintComment(CwPortBase&) const` | 1 | Trivial/Inline |
| `CdStructureScrapData::PasteInDocument(Page*, PastePreference) const` | 23 | Medium |
| `CdStructureScrapData::RebuildFromData(short, short, char**)` | 215 | Complex |
| `CdStructureScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const` | 58 | Complex |
| `CdStructureScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 2 | Trivial/Inline |
| `CdStructureScrapData::GoesOnClipboard() const` | 2 | Trivial/Inline |
| `CdStructureScrapData::~CdStructureScrapData()` | 1 | Trivial/Inline |
| `CdStructureScrapData::~CdStructureScrapData()` | 5 | Medium |
| `CdStructureScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |
| `CdStructureScrapData::~CdStructureScrapData()` | 29 | Medium |
| `CdStructureScrapData::CdStructureScrapData()` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdStructureScrapData::RebuildFromData(short, short, char**)`

- **符号原名**：`__ZN20CdStructureScrapData15RebuildFromDataEssPPc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：215 行

```asm
000000000021293c	sub	sp, sp, #0x60
0000000000212940	stp	x22, x21, [sp, #0x30]
0000000000212944	stp	x20, x19, [sp, #0x40]
0000000000212948	stp	x29, x30, [sp, #0x50]
000000000021294c	add	x29, sp, #0x50
0000000000212950	mov	x20, x3
0000000000212954	mov	x19, x0
0000000000212958	sturh	w2, [x29, #-0x22]
000000000021295c	sturb	wzr, [x29, #-0x23]
0000000000212960	cmp	w1, #0x64
0000000000212964	b.ne	0x2129a0
0000000000212968	cbz	x20, 0x2129a0
000000000021296c	cmp	w2, #0x4
0000000000212970	b.ne	0x2129c0
0000000000212974	ldr	x0, [x20]
0000000000212978	bl	__Z17INT32_InternalizePKv
000000000021297c	mov	x20, x0
0000000000212980	mov	x8, x19
0000000000212984	ldr	x11, [x8, #0x60]!
0000000000212988	ldur	x10, [x8, #-0x8]
000000000021298c	cmp	x10, x11
0000000000212990	b.hs	0x212a58
0000000000212994	str	w20, [x10], #0x4
0000000000212998	str	x10, [x19, #0x58]
000000000021299c	b	0x212b54
00000000002129a0	cmp	w1, #0x1, lsl #12
00000000002129a4	b.eq	0x212a44
00000000002129a8	cmp	w1, #0x65
00000000002129ac	b.ne	0x212c1c
00000000002129b0	ldp	x8, x9, [x19, #0x50]
00000000002129b4	cmp	x8, x9
00000000002129b8	cset	w8, ne
00000000002129bc	b	0x212c20
00000000002129c0	cmp	w2, #0x6
00000000002129c4	b.lt	0x212c1c
00000000002129c8	ldr	x0, [x20]
00000000002129cc	bl	__Z17INT32_InternalizePKv
00000000002129d0	str	w0, [sp, #0x28]
00000000002129d4	ldr	x8, [x20]
00000000002129d8	add	x0, x8, #0x4
00000000002129dc	bl	__Z17INT16_InternalizePKv
00000000002129e0	strh	w0, [sp, #0x26]
00000000002129e4	str	xzr, [sp, #0x18]
00000000002129e8	add	x0, sp, #0x28
00000000002129ec	add	x1, sp, #0x26
00000000002129f0	sub	x2, x29, #0x22
00000000002129f4	add	x3, sp, #0x18
00000000002129f8	bl	__Z4TestRiRsS0_Rl
00000000002129fc	ldr	w8, [sp, #0x28]
0000000000212a00	mov	w9, #0x4d44
0000000000212a04	movk	w9, #0x4348, lsl #16
0000000000212a08	cmp	w8, w9
0000000000212a0c	b.ne	0x212c1c
0000000000212a10	ldrsh	w8, [sp, #0x26]
0000000000212a14	cmp	w8, #0x4
0000000000212a18	b.hi	0x212c1c
0000000000212a1c	adrp	x9, 895 ; 0x591000
0000000000212a20	add	x9, x9, #0x140
0000000000212a24	adr	x10, #16
0000000000212a28	ldrb	w11, [x9, x8]
0000000000212a2c	add	x10, x10, x11, lsl #2
0000000000212a30	br	x10
0000000000212a34	ldrsb	w8, [x19, #0x27]
0000000000212a38	tbnz	w8, #0x1f, 0x212c14
0000000000212a3c	and	x8, x8, #0xff
0000000000212a40	b	0x212c18
0000000000212a44	ldrsb	w8, [x19, #0x27]
0000000000212a48	tbnz	w8, #0x1f, 0x212aac
0000000000212a4c	and	x8, x8, #0xff
0000000000212a50	cbnz	x8, 0x212c1c
0000000000212a54	b	0x212ab4
0000000000212a58	sub	x9, x8, #0x10
0000000000212a5c	ldr	x0, [x9]
0000000000212a60	sub	x12, x10, x0
0000000000212a64	asr	x21, x12, #2
0000000000212a68	add	x12, x21, #0x1
0000000000212a6c	lsr	x13, x12, #62
0000000000212a70	cbnz	x13, 0x212c74
0000000000212a74	mov	x9, #0x7ffffffffffffffc
0000000000212a78	sub	x11, x11, x0
0000000000212a7c	asr	x13, x11, #1
0000000000212a80	cmp	x13, x12
0000000000212a84	csel	x12, x13, x12, hi
0000000000212a88	cmp	x11, x9
0000000000212a8c	mov	x9, #0x3fffffffffffffff
0000000000212a90	csel	x1, x12, x9, lo
0000000000212a94	cbz	x1, 0x212b1c
0000000000212a98	mov	x0, x8
0000000000212a9c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000212aa0	mov	x8, x0
0000000000212aa4	ldp	x0, x10, [x19, #0x50]
0000000000212aa8	b	0x212b20
0000000000212aac	ldr	x8, [x19, #0x18]
0000000000212ab0	cbnz	x8, 0x212c1c
0000000000212ab4	cbz	x20, 0x212c20
0000000000212ab8	ldp	x10, x9, [x19, #0x50]
0000000000212abc	cmp	x10, x9
0000000000212ac0	b.eq	0x212c20
0000000000212ac4	ldur	w8, [x9, #-0x4]
0000000000212ac8	mov	w9, #0x4d44
0000000000212acc	movk	w9, #0x4348, lsl #16
0000000000212ad0	cmp	w8, w9
0000000000212ad4	b.ne	0x212c1c
0000000000212ad8	add	x22, x19, #0x10
0000000000212adc	ldr	x21, [x20]
0000000000212ae0	mov	x0, x20
0000000000212ae4	bl	__Z14Handle_GetSizePPc
0000000000212ae8	mov	x2, x0
0000000000212aec	mov	x0, sp
0000000000212af0	mov	x1, x21
0000000000212af4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000212af8	ldrsb	w8, [x19, #0x27]
0000000000212afc	tbz	w8, #0x1f, 0x212b08
0000000000212b00	ldr	x0, [x22]
0000000000212b04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000212b08	ldr	q0, [sp]
0000000000212b0c	str	q0, [x22]
0000000000212b10	ldr	x8, [sp, #0x10]
0000000000212b14	str	x8, [x22, #0x10]
0000000000212b18	b	0x212b54
0000000000212b1c	mov	x8, #0x0
0000000000212b20	add	x9, x8, x21, lsl #2
0000000000212b24	add	x8, x8, x1, lsl #2
0000000000212b28	mov	x11, x9
0000000000212b2c	str	w20, [x11], #0x4
0000000000212b30	cmp	x10, x0
0000000000212b34	b.eq	0x212b44
0000000000212b38	ldr	w12, [x10, #-0x4]!
0000000000212b3c	str	w12, [x9, #-0x4]!
0000000000212b40	b	0x212b30
0000000000212b44	stp	x9, x11, [x19, #0x50]
0000000000212b48	str	x8, [x19, #0x60]
0000000000212b4c	cbz	x0, 0x212b54
0000000000212b50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000212b54	mov	w8, #0x1
0000000000212b58	b	0x212c20
0000000000212b5c	add	x21, x19, #0x38
0000000000212b60	adrp	x1, 1026 ; 0x614000
0000000000212b64	add	x1, x1, #0xcff ; literal pool for: ""
0000000000212b68	mov	x0, x21
0000000000212b6c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000212b70	cbz	w0, 0x212c1c
0000000000212b74	ldr	x8, [x20]
0000000000212b78	add	x1, x8, #0x6
0000000000212b7c	ldursh	x8, [x29, #-0x22]
0000000000212b80	sub	x2, x8, #0x6
0000000000212b84	mov	x0, sp
0000000000212b88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000212b8c	ldrsb	w8, [x19, #0x4f]
0000000000212b90	tbz	w8, #0x1f, 0x212c60
0000000000212b94	b	0x212c58
0000000000212b98	ldr	x8, [x19, #0x28]
0000000000212b9c	cbnz	x8, 0x212c1c
0000000000212ba0	sub	x0, x29, #0x23
0000000000212ba4	mov	x1, x20
0000000000212ba8	bl	__Z11CreatePrintRbPPc
0000000000212bac	str	x0, [x19, #0x28]
0000000000212bb0	ldurb	w8, [x29, #-0x23]
0000000000212bb4	b	0x212c20
0000000000212bb8	add	x19, x19, #0x10
0000000000212bbc	ldr	x8, [x20]
0000000000212bc0	ldr	x9, [sp, #0x18]
0000000000212bc4	add	x8, x8, x9
0000000000212bc8	add	x1, x8, #0x6
0000000000212bcc	ldursh	x8, [x29, #-0x22]
0000000000212bd0	sub	x8, x8, x9
0000000000212bd4	sub	x2, x8, #0x6
0000000000212bd8	mov	x20, sp
0000000000212bdc	mov	x0, sp
0000000000212be0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000212be4	ldrb	w8, [sp, #0x17]
0000000000212be8	sxtb	w9, w8
0000000000212bec	ldp	x10, x11, [sp]
0000000000212bf0	cmp	w9, #0x0
0000000000212bf4	csel	x1, x10, x20, lt
0000000000212bf8	csel	x2, x11, x8, lt
0000000000212bfc	mov	x0, x19
0000000000212c00	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000212c04	ldrsb	w8, [sp, #0x17]
0000000000212c08	tbz	w8, #0x1f, 0x212b54
0000000000212c0c	ldr	x0, [sp]
0000000000212c10	b	0x212b50
0000000000212c14	ldr	x8, [x19, #0x18]
0000000000212c18	cbz	x8, 0x212c3c
0000000000212c1c	mov	w8, #0x0
0000000000212c20	cmp	w8, #0x0
0000000000212c24	cset	w0, ne
0000000000212c28	ldp	x29, x30, [sp, #0x50]
0000000000212c2c	ldp	x20, x19, [sp, #0x40]
0000000000212c30	ldp	x22, x21, [sp, #0x30]
0000000000212c34	add	sp, sp, #0x60
0000000000212c38	ret
0000000000212c3c	add	x21, x19, #0x10
0000000000212c40	ldr	x1, [x20]
0000000000212c44	ldursh	x2, [x29, #-0x22]
0000000000212c48	mov	x0, sp
0000000000212c4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000212c50	ldrsb	w8, [x19, #0x27]
0000000000212c54	tbz	w8, #0x1f, 0x212c60
0000000000212c58	ldr	x0, [x21]
0000000000212c5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000212c60	ldr	q0, [sp]
0000000000212c64	str	q0, [x21]
0000000000212c68	ldr	x8, [sp, #0x10]
0000000000212c6c	str	x8, [x21, #0x10]
0000000000212c70	b	0x212b54
0000000000212c74	mov	x0, x9
0000000000212c78	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000212c7c	mov	x19, x0
0000000000212c80	ldrsb	w8, [sp, #0x17]
0000000000212c84	tbz	w8, #0x1f, 0x212c90
0000000000212c88	ldr	x0, [sp]
0000000000212c8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000212c90	mov	x0, x19
0000000000212c94	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdStructureScrapData::InsertDataComment(CwPortBase&) const`

- **符号原名**：`__ZNK20CdStructureScrapData17InsertDataCommentER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
0000000000212624	sub	sp, sp, #0x70
0000000000212628	stp	x26, x25, [sp, #0x20]
000000000021262c	stp	x24, x23, [sp, #0x30]
0000000000212630	stp	x22, x21, [sp, #0x40]
0000000000212634	stp	x20, x19, [sp, #0x50]
0000000000212638	stp	x29, x30, [sp, #0x60]
000000000021263c	add	x29, sp, #0x60
0000000000212640	mov	x19, x1
0000000000212644	mov	x21, x0
0000000000212648	ldr	x8, [x0]
000000000021264c	ldr	x8, [x8, #0x18]
0000000000212650	blr	x8
0000000000212654	cbz	w0, 0x2127c0
0000000000212658	add	x20, x21, #0x10
000000000021265c	ldrsb	w8, [x21, #0x27]
0000000000212660	tbnz	w8, #0x1f, 0x21266c
0000000000212664	and	w24, w8, #0xff
0000000000212668	b	0x2127a8
000000000021266c	ldr	x24, [x21, #0x18]
0000000000212670	mov	w8, #0x7ff1
0000000000212674	cmp	x24, x8
0000000000212678	b.lo	0x2127a4
000000000021267c	ldr	x8, [x21, #0x10]
0000000000212680	ldrh	w8, [x8, #0x4]
0000000000212684	strh	w8, [sp, #0x1e]
0000000000212688	add	x0, sp, #0x1e
000000000021268c	mov	w1, #0x2
0000000000212690	bl	__Z17INT16_ExternalizePvs
0000000000212694	ldrb	w8, [sp, #0x1e]
0000000000212698	ldrsb	w10, [x21, #0x27]
000000000021269c	mov	x9, x20
00000000002126a0	tbz	w10, #0x1f, 0x2126a8
00000000002126a4	ldr	x9, [x20]
00000000002126a8	strb	w8, [x9, #0x4]
00000000002126ac	ldrb	w8, [sp, #0x1f]
00000000002126b0	ldrsb	w10, [x21, #0x27]
00000000002126b4	mov	x9, x20
00000000002126b8	tbz	w10, #0x1f, 0x2126c0
00000000002126bc	ldr	x9, [x20]
00000000002126c0	strb	w8, [x9, #0x5]
00000000002126c4	ldrsb	w8, [x21, #0x27]
00000000002126c8	mov	x2, x20
00000000002126cc	tbz	w8, #0x1f, 0x2126d4
00000000002126d0	ldr	x2, [x20]
00000000002126d4	ldr	x8, [x19]
00000000002126d8	ldr	x8, [x8, #0x378]
00000000002126dc	mov	x0, x19
00000000002126e0	mov	w1, #0x7ff0
00000000002126e4	blr	x8
00000000002126e8	mov	x8, #-0x7fea
00000000002126ec	add	x8, x24, x8
00000000002126f0	mov	w9, #0xffe0
00000000002126f4	mov	w10, #0x7ff6
00000000002126f8	cmp	x24, x9
00000000002126fc	csel	x0, x10, x8, hi
0000000000212700	bl	__Z10Handle_Newm
0000000000212704	str	x0, [sp, #0x10]
0000000000212708	cbz	x0, 0x2127e4
000000000021270c	add	x8, sp, #0x10
0000000000212710	str	x8, [sp, #0x8]
0000000000212714	ldr	x22, [x0]
0000000000212718	mov	x0, x22
000000000021271c	mov	w1, #0x4d44
0000000000212720	movk	w1, #0x4348, lsl #16
0000000000212724	bl	__Z17INT32_ExternalizePvi
0000000000212728	add	x0, x22, #0x4
000000000021272c	mov	w1, #0x3
0000000000212730	bl	__Z17INT16_ExternalizePvs
0000000000212734	add	x22, x22, #0x6
0000000000212738	mov	w25, #0x7ff0
000000000021273c	mov	w26, #0x7ff0
0000000000212740	sub	x8, x24, x26
0000000000212744	cmp	x8, x25
0000000000212748	csel	x23, x8, x25, lo
000000000021274c	ldrsb	w9, [x21, #0x27]
0000000000212750	mov	x8, x20
0000000000212754	tbz	w9, #0x1f, 0x21275c
0000000000212758	ldr	x8, [x20]
000000000021275c	add	x1, x8, x26
0000000000212760	mov	x0, x22
0000000000212764	mov	x2, x23
0000000000212768	bl	0x575e90 ; symbol stub for: _memcpy
000000000021276c	add	w8, w23, #0x6
0000000000212770	ldr	x9, [sp, #0x10]
0000000000212774	ldr	x2, [x9]
0000000000212778	ldr	x9, [x19]
000000000021277c	ldr	x9, [x9, #0x378]
0000000000212780	sxth	w1, w8
0000000000212784	mov	x0, x19
0000000000212788	blr	x9
000000000021278c	add	x26, x23, x26
0000000000212790	cmp	x26, x24
0000000000212794	b.lt	0x212740
0000000000212798	add	x0, sp, #0x8
000000000021279c	bl	__ZN16StHandleDisposerD2Ev
00000000002127a0	b	0x2127c0
00000000002127a4	ldr	x20, [x20]
00000000002127a8	ldr	x8, [x19]
00000000002127ac	ldr	x8, [x8, #0x378]
00000000002127b0	sxth	w1, w24
00000000002127b4	mov	x0, x19
00000000002127b8	mov	x2, x20
00000000002127bc	blr	x8
00000000002127c0	mov	w8, #0x0
00000000002127c4	sxth	w0, w8
00000000002127c8	ldp	x29, x30, [sp, #0x60]
00000000002127cc	ldp	x20, x19, [sp, #0x50]
00000000002127d0	ldp	x22, x21, [sp, #0x40]
00000000002127d4	ldp	x24, x23, [sp, #0x30]
00000000002127d8	ldp	x26, x25, [sp, #0x20]
00000000002127dc	add	sp, sp, #0x70
00000000002127e0	ret
00000000002127e4	mov	w8, #0xff94
00000000002127e8	b	0x2127c4
00000000002127ec	b	0x2127f0
00000000002127f0	mov	x19, x0
00000000002127f4	add	x0, sp, #0x8
00000000002127f8	bl	__ZN16StHandleDisposerD2Ev
00000000002127fc	mov	x0, x19
0000000000212800	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdStructureScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const`

- **符号原名**：`__ZNK20CdStructureScrapData15PasteDirectFromEP4PagePNSt3__113basic_istreamIcNS2_11char_traitsIcEEEE15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000212c98	sub	sp, sp, #0x50
0000000000212c9c	stp	x20, x19, [sp, #0x30]
0000000000212ca0	stp	x29, x30, [sp, #0x40]
0000000000212ca4	add	x29, sp, #0x40
0000000000212ca8	mov	x4, x3
0000000000212cac	mov	x0, x1
0000000000212cb0	adrp	x8, 1128 ; 0x67a000
0000000000212cb4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000212cb8	ldr	x8, [x8]
0000000000212cbc	stur	x8, [x29, #-0x18]
0000000000212cc0	str	xzr, [sp, #0x20]
0000000000212cc4	add	x20, sp, #0x8
0000000000212cc8	add	x7, sp, #0x8
0000000000212ccc	mov	x1, x2
0000000000212cd0	mov	w2, #0x4d53
0000000000212cd4	movk	w2, #0x4348, lsl #16
0000000000212cd8	mov	w3, #0x0
0000000000212cdc	mov	x5, #0x0
0000000000212ce0	mov	w6, #0x0
0000000000212ce4	bl	__Z9PasteFromP4PagePNSt3__113basic_istreamIcNS1_11char_traitsIcEEEE14FinderFileTypeb15PastePreferencePS7_bRKNS1_8functionIFvRK15BeforePasteArgsEEE
0000000000212ce8	mov	x19, x0
0000000000212cec	ldr	x0, [sp, #0x20]
0000000000212cf0	cmp	x0, x20
0000000000212cf4	b.eq	0x212d04
0000000000212cf8	cbz	x0, 0x212d18
0000000000212cfc	mov	w8, #0x5
0000000000212d00	b	0x212d0c
0000000000212d04	mov	w8, #0x4
0000000000212d08	add	x0, sp, #0x8
0000000000212d0c	ldr	x9, [x0]
0000000000212d10	ldr	x8, [x9, x8, lsl #3]
0000000000212d14	blr	x8
0000000000212d18	ldur	x8, [x29, #-0x18]
0000000000212d1c	adrp	x9, 1128 ; 0x67a000
0000000000212d20	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000212d24	ldr	x9, [x9]
0000000000212d28	cmp	x9, x8
0000000000212d2c	b.ne	0x212d44
0000000000212d30	mov	x0, x19
0000000000212d34	ldp	x29, x30, [sp, #0x40]
0000000000212d38	ldp	x20, x19, [sp, #0x30]
0000000000212d3c	add	sp, sp, #0x50
0000000000212d40	ret
0000000000212d44	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000212d48	mov	x19, x0
0000000000212d4c	ldr	x0, [sp, #0x20]
0000000000212d50	cmp	x0, x20
0000000000212d54	b.ne	0x212d64
0000000000212d58	mov	w8, #0x4
0000000000212d5c	add	x0, sp, #0x8
0000000000212d60	b	0x212d6c
0000000000212d64	cbz	x0, 0x212d78
0000000000212d68	mov	w8, #0x5
0000000000212d6c	ldr	x9, [x0]
0000000000212d70	ldr	x8, [x9, x8, lsl #3]
0000000000212d74	blr	x8
0000000000212d78	mov	x0, x19
0000000000212d7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdStructureScrapData::InsertDocNameComment(CwPortBase&) const`

- **符号原名**：`__ZNK20CdStructureScrapData20InsertDocNameCommentER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
0000000000212804	sub	sp, sp, #0x140
0000000000212808	stp	x22, x21, [sp, #0x110]
000000000021280c	stp	x20, x19, [sp, #0x120]
0000000000212810	stp	x29, x30, [sp, #0x130]
0000000000212814	add	x29, sp, #0x130
0000000000212818	adrp	x8, 1128 ; 0x67a000
000000000021281c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000212820	ldr	x8, [x8]
0000000000212824	stur	x8, [x29, #-0x28]
0000000000212828	adrp	x8, 1274 ; 0x70c000
000000000021282c	add	x8, x8, #0x81e
0000000000212830	ldrb	w8, [x8]
0000000000212834	cbnz	w8, 0x2128ac
0000000000212838	mov	x19, x1
000000000021283c	mov	x20, x0
0000000000212840	ldrsb	w8, [x0, #0x4f]
0000000000212844	tbnz	w8, #0x1f, 0x212854
0000000000212848	and	x8, x8, #0xff
000000000021284c	cbnz	x8, 0x21285c
0000000000212850	b	0x2128ac
0000000000212854	ldr	x8, [x20, #0x40]
0000000000212858	cbz	x8, 0x2128ac
000000000021285c	mov	x21, sp
0000000000212860	mov	x0, sp
0000000000212864	mov	w1, #0x4d44
0000000000212868	movk	w1, #0x4348, lsl #16
000000000021286c	bl	__Z17INT32_ExternalizePvi
0000000000212870	orr	x0, x21, #0x4
0000000000212874	mov	w1, #0x1
0000000000212878	bl	__Z17INT16_ExternalizePvs
000000000021287c	ldrsb	w8, [x20, #0x4f]
0000000000212880	tbnz	w8, #0x1f, 0x21288c
0000000000212884	and	x8, x8, #0xff
0000000000212888	b	0x212890
000000000021288c	ldr	x8, [x20, #0x40]
0000000000212890	add	w8, w8, #0x7
0000000000212894	ldr	x9, [x19]
0000000000212898	ldr	x9, [x9, #0x378]
000000000021289c	sxth	w1, w8
00000000002128a0	mov	x2, sp
00000000002128a4	mov	x0, x19
00000000002128a8	blr	x9
00000000002128ac	ldur	x8, [x29, #-0x28]
00000000002128b0	adrp	x9, 1128 ; 0x67a000
00000000002128b4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002128b8	ldr	x9, [x9]
00000000002128bc	cmp	x9, x8
00000000002128c0	b.ne	0x2128d8
00000000002128c4	ldp	x29, x30, [sp, #0x130]
00000000002128c8	ldp	x20, x19, [sp, #0x120]
00000000002128cc	ldp	x22, x21, [sp, #0x110]
00000000002128d0	add	sp, sp, #0x140
00000000002128d4	ret
00000000002128d8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `CdStructureScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN20CdStructureScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000002124a4	stp	x22, x21, [sp, #-0x30]!
00000000002124a8	stp	x20, x19, [sp, #0x10]
00000000002124ac	stp	x29, x30, [sp, #0x20]
00000000002124b0	add	x29, sp, #0x20
00000000002124b4	mov	x19, x1
00000000002124b8	mov	x20, x0
00000000002124bc	ldr	x8, [x0]
00000000002124c0	ldr	x8, [x8, #0x18]
00000000002124c4	blr	x8
00000000002124c8	tbz	w0, #0x0, 0x2124e0
00000000002124cc	mov	w0, #0x0
00000000002124d0	ldp	x29, x30, [sp, #0x20]
00000000002124d4	ldp	x20, x19, [sp, #0x10]
00000000002124d8	ldp	x22, x21, [sp], #0x30
00000000002124dc	ret
00000000002124e0	ldr	x8, [x19, #0x10]
00000000002124e4	ldr	x21, [x8, #0x8]
00000000002124e8	ldr	x0, [x21, #0x268]
00000000002124ec	ldr	x8, [x0]
00000000002124f0	ldr	x8, [x8, #0x40]
00000000002124f4	blr	x8
00000000002124f8	cbz	w0, 0x21252c
00000000002124fc	mov	x0, x21
0000000000212500	bl	__Z20HasInvisiblePortKindPK11DocumentMac
0000000000212504	tbnz	w0, #0x0, 0x21252c
0000000000212508	mov	x0, x20
000000000021250c	mov	x1, x21
0000000000212510	bl	__ZN20CdStructureScrapData11CopyDocNameEPK11DocumentMac
0000000000212514	mov	x0, x21
0000000000212518	bl	__Z11CreatePrintPK11DocumentMac
000000000021251c	str	x0, [x20, #0x28]
0000000000212520	mov	x0, x20
0000000000212524	mov	x1, x21
0000000000212528	bl	__Z28SetStructureScrapDataMarginsP20CdStructureScrapDataPK11DocumentMac
000000000021252c	add	x1, x20, #0x10
0000000000212530	mov	x0, x19
0000000000212534	ldp	x29, x30, [sp, #0x20]
0000000000212538	ldp	x20, x19, [sp, #0x10]
000000000021253c	ldp	x22, x21, [sp], #0x30
0000000000212540	b	__Z15CopyAsStructureRK11CdSelectionPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
```

### `CdStructureScrapData::~CdStructureScrapData()`

- **符号原名**：`__ZN20CdStructureScrapDataD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000212db4	stp	x20, x19, [sp, #-0x20]!
0000000000212db8	stp	x29, x30, [sp, #0x10]
0000000000212dbc	add	x29, sp, #0x10
0000000000212dc0	mov	x19, x0
0000000000212dc4	adrp	x8, 1154 ; 0x694000
0000000000212dc8	add	x8, x8, #0x7d0
0000000000212dcc	str	x8, [x0]
0000000000212dd0	ldr	x0, [x0, #0x70]
0000000000212dd4	str	xzr, [x19, #0x70]
0000000000212dd8	cbz	x0, 0x212de0
0000000000212ddc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000212de0	ldr	x0, [x19, #0x68]
0000000000212de4	str	xzr, [x19, #0x68]
0000000000212de8	cbz	x0, 0x212df8
0000000000212dec	ldr	x8, [x0]
0000000000212df0	ldr	x8, [x8, #0x8]
0000000000212df4	blr	x8
0000000000212df8	ldr	x0, [x19, #0x50]
0000000000212dfc	cbz	x0, 0x212e08
0000000000212e00	str	x0, [x19, #0x58]
0000000000212e04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000212e08	ldrsb	w8, [x19, #0x4f]
0000000000212e0c	tbz	w8, #0x1f, 0x212e18
0000000000212e10	ldr	x0, [x19, #0x38]
0000000000212e14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000212e18	mov	x0, x19
0000000000212e1c	ldp	x29, x30, [sp, #0x10]
0000000000212e20	ldp	x20, x19, [sp], #0x20
0000000000212e24	b	__ZN17CdStringScrapDataD2Ev
```

### `CdStructureScrapData::CdStructureScrapData()`

- **符号原名**：`__ZN20CdStructureScrapDataC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000031d2c4	stp	x20, x19, [sp, #-0x20]!
000000000031d2c8	stp	x29, x30, [sp, #0x10]
000000000031d2cc	add	x29, sp, #0x10
000000000031d2d0	mov	x19, x0
000000000031d2d4	bl	__ZN11CwReferenceC2Ev
000000000031d2d8	stp	xzr, xzr, [x0, #0x10]
000000000031d2dc	stp	xzr, xzr, [x0, #0x20]
000000000031d2e0	adrp	x8, 887 ; 0x694000
000000000031d2e4	add	x8, x8, #0x7c0
000000000031d2e8	add	x8, x8, #0x10
000000000031d2ec	str	x8, [x0], #0x38
000000000031d2f0	str	xzr, [x19, #0x30]
000000000031d2f4	adrp	x1, 759 ; 0x614000
000000000031d2f8	add	x1, x1, #0xcff ; literal pool for: ""
000000000031d2fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000031d300	stp	xzr, xzr, [x19, #0x50]
000000000031d304	ldp	x8, x9, [x19, #0x28]
000000000031d308	stp	xzr, x8, [x19, #0x60]
000000000031d30c	str	x9, [x19, #0x70]
000000000031d310	mov	x0, x19
000000000031d314	ldp	x29, x30, [sp, #0x10]
000000000031d318	ldp	x20, x19, [sp], #0x20
000000000031d31c	ret
000000000031d320	mov	x20, x0
000000000031d324	mov	x0, x19
000000000031d328	bl	__ZN17CdStringScrapDataD2Ev
000000000031d32c	mov	x0, x20
000000000031d330	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdStructureScrapData::CopyDocName(DocumentMac const*)`

- **符号原名**：`__ZN20CdStructureScrapData11CopyDocNameEPK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000212544	stp	x20, x19, [sp, #-0x20]!
0000000000212548	stp	x29, x30, [sp, #0x10]
000000000021254c	add	x29, sp, #0x10
0000000000212550	adrp	x8, 1274 ; 0x70c000
0000000000212554	add	x8, x8, #0x81e
0000000000212558	ldrb	w8, [x8]
000000000021255c	cbz	w8, 0x212570
0000000000212560	mov	w0, #0x0
0000000000212564	ldp	x29, x30, [sp, #0x10]
0000000000212568	ldp	x20, x19, [sp], #0x20
000000000021256c	ret
0000000000212570	mov	x20, x1
0000000000212574	mov	x19, x0
0000000000212578	ldr	x0, [x1, #0x268]
000000000021257c	ldr	x8, [x0]
0000000000212580	ldr	x8, [x8, #0x40]
0000000000212584	blr	x8
0000000000212588	cbz	w0, 0x212560
000000000021258c	mov	x0, x20
0000000000212590	bl	__Z20HasInvisiblePortKindPK11DocumentMac
0000000000212594	tbnz	w0, #0x0, 0x212560
0000000000212598	add	x1, x20, #0x290
000000000021259c	add	x0, x19, #0x38
00000000002125a0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002125a4	b	0x212560
```

### `CdStructureScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK20CdStructureScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000002128e0	stp	x20, x19, [sp, #-0x20]!
00000000002128e4	stp	x29, x30, [sp, #0x10]
00000000002128e8	add	x29, sp, #0x10
00000000002128ec	mov	x19, x1
00000000002128f0	mov	x20, x0
00000000002128f4	ldr	x8, [x0]
00000000002128f8	ldr	x8, [x8, #0x18]
00000000002128fc	blr	x8
0000000000212900	cbz	w0, 0x212930
0000000000212904	add	x1, x20, #0x10
0000000000212908	mov	x0, x19
000000000021290c	mov	w2, #0x4d53
0000000000212910	movk	w2, #0x4348, lsl #16
0000000000212914	mov	w3, #0x1
0000000000212918	mov	w4, #0x4
000000000021291c	mov	x5, #0x0
0000000000212920	mov	w6, #0x0
0000000000212924	bl	__Z9PasteFromP4PageRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14FinderFileTypeb15PastePreferencePSA_b
0000000000212928	cmp	w0, #0x0
000000000021292c	cset	w0, eq
0000000000212930	ldp	x29, x30, [sp, #0x10]
0000000000212934	ldp	x20, x19, [sp], #0x20
0000000000212938	ret
```

### `CdStructureScrapData::InsertInPicture(CwPortBase&) const`

- **符号原名**：`__ZNK20CdStructureScrapData15InsertInPictureER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000002125e4	stp	x22, x21, [sp, #-0x30]!
00000000002125e8	stp	x20, x19, [sp, #0x10]
00000000002125ec	stp	x29, x30, [sp, #0x20]
00000000002125f0	add	x29, sp, #0x20
00000000002125f4	mov	x19, x1
00000000002125f8	mov	x20, x0
00000000002125fc	bl	__ZNK20CdStructureScrapData17InsertDataCommentER10CwPortBase
0000000000212600	mov	x21, x0
0000000000212604	mov	x0, x20
0000000000212608	mov	x1, x19
000000000021260c	bl	__ZNK20CdStructureScrapData20InsertDocNameCommentER10CwPortBase
0000000000212610	mov	x0, x21
0000000000212614	ldp	x29, x30, [sp, #0x20]
0000000000212618	ldp	x20, x19, [sp, #0x10]
000000000021261c	ldp	x22, x21, [sp], #0x30
0000000000212620	ret
```

### `CdStructureScrapData::CopyPrintComment(DocumentMac const*)`

- **符号原名**：`__ZN20CdStructureScrapData16CopyPrintCommentEPK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002125a8	stp	x20, x19, [sp, #-0x20]!
00000000002125ac	stp	x29, x30, [sp, #0x10]
00000000002125b0	add	x29, sp, #0x10
00000000002125b4	mov	x19, x1
00000000002125b8	mov	x20, x0
00000000002125bc	mov	x0, x1
00000000002125c0	bl	__Z11CreatePrintPK11DocumentMac
00000000002125c4	str	x0, [x20, #0x28]
00000000002125c8	mov	x0, x20
00000000002125cc	mov	x1, x19
00000000002125d0	bl	__Z28SetStructureScrapDataMarginsP20CdStructureScrapDataPK11DocumentMac
00000000002125d4	mov	w0, #0x0
00000000002125d8	ldp	x29, x30, [sp, #0x10]
00000000002125dc	ldp	x20, x19, [sp], #0x20
00000000002125e0	ret
```

### `CdStructureScrapData::~CdStructureScrapData()`

- **符号原名**：`__ZN20CdStructureScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000212d94	stp	x29, x30, [sp, #-0x10]!
0000000000212d98	mov	x29, sp
0000000000212d9c	bl	__ZN20CdStructureScrapDataD2Ev
0000000000212da0	ldp	x29, x30, [sp], #0x10
0000000000212da4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


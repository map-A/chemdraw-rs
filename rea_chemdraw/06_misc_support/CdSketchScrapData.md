# 类反汇编规范：`CdSketchScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdSketchScrapData::SCreate()` | 21 | Medium |
| `CdSketchScrapData::CopyFromDocument(CdSelection const&)` | 90 | Complex |
| `CdSketchScrapData::GoesOnClipboard() const` | 11 | Medium |
| `CdSketchScrapData::RebuildFromData(short, short, char**)` | 90 | Complex |
| `CdSketchScrapData::PasteInDocument(Page*, PastePreference) const` | 139 | Complex |
| `CdSketchScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const` | 73 | Complex |
| `CdSketchScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 37 | Complex |
| `CdSketchScrapData::GetScrapID() const` | 2 | Trivial/Inline |
| `CdSketchScrapData::GetScrapIDSize() const` | 2 | Trivial/Inline |
| `CdSketchScrapData::GetCommentKind() const` | 2 | Trivial/Inline |
| `CdSketchScrapData::~CdSketchScrapData()` | 1 | Trivial/Inline |
| `CdSketchScrapData::~CdSketchScrapData()` | 5 | Medium |
| `CdSketchScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdSketchScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK17CdSketchScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
0000000000435b40	sub	sp, sp, #0xc0
0000000000435b44	stp	x22, x21, [sp, #0x90]
0000000000435b48	stp	x20, x19, [sp, #0xa0]
0000000000435b4c	stp	x29, x30, [sp, #0xb0]
0000000000435b50	add	x29, sp, #0xb0
0000000000435b54	mov	x19, x1
0000000000435b58	mov	x20, x0
0000000000435b5c	mov	w0, #0x3
0000000000435b60	bl	__Z18IsFeatureAvailable7Feature
0000000000435b64	cbz	w0, 0x435cc4
0000000000435b68	ldr	x8, [x20]
0000000000435b6c	ldr	x8, [x8, #0x18]
0000000000435b70	mov	x0, x20
0000000000435b74	blr	x8
0000000000435b78	cbz	w0, 0x435cc4
0000000000435b7c	add	x21, x19, #0x518
0000000000435b80	mov	x0, x21
0000000000435b84	bl	__ZNK11CdSelection5CountEv
0000000000435b88	cmp	w0, #0x1
0000000000435b8c	b.lt	0x435ba0
0000000000435b90	ldr	x0, [x19, #0x8]
0000000000435b94	ldr	x8, [x0]
0000000000435b98	ldr	x8, [x8, #0x58]
0000000000435b9c	blr	x8
0000000000435ba0	mov	x0, x21
0000000000435ba4	bl	__ZNK11CdSelection5CountEv
0000000000435ba8	cbz	w0, 0x435bb4
0000000000435bac	mov	w21, #0x0
0000000000435bb0	b	0x435c98
0000000000435bb4	ldr	x22, [x19, #0x8]
0000000000435bb8	adrp	x21, 479 ; 0x614000
0000000000435bbc	add	x21, x21, #0xcff ; literal pool for: ""
0000000000435bc0	sub	x0, x29, #0x50
0000000000435bc4	mov	x1, x21
0000000000435bc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000435bcc	add	x0, sp, #0x48
0000000000435bd0	mov	x1, x21
0000000000435bd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000435bd8	adrp	x1, 479 ; 0x614000
0000000000435bdc	add	x1, x1, #0xcff ; literal pool for: ""
0000000000435be0	add	x0, sp, #0x30
0000000000435be4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000435be8	adrp	x1, 479 ; 0x614000
0000000000435bec	add	x1, x1, #0xcff ; literal pool for: ""
0000000000435bf0	add	x0, sp, #0x18
0000000000435bf4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000435bf8	sub	x8, x29, #0x38
0000000000435bfc	sub	x1, x29, #0x50
0000000000435c00	add	x2, sp, #0x48
0000000000435c04	add	x3, sp, #0x30
0000000000435c08	add	x4, sp, #0x18
0000000000435c0c	mov	w0, #0x26
0000000000435c10	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
0000000000435c14	mov	x8, sp
0000000000435c18	mov	w0, #0x6
0000000000435c1c	mov	w1, #0x1
0000000000435c20	bl	__Z22Rsrc_GetStringFromListii
0000000000435c24	add	x0, x22, #0x290
0000000000435c28	sub	x1, x29, #0x38
0000000000435c2c	mov	x2, sp
0000000000435c30	bl	__Z22DoChangeSettingsDialogRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_
0000000000435c34	mov	x21, x0
0000000000435c38	ldrsb	w8, [sp, #0x17]
0000000000435c3c	tbz	w8, #0x1f, 0x435c48
0000000000435c40	ldr	x0, [sp]
0000000000435c44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435c48	ldursb	w8, [x29, #-0x21]
0000000000435c4c	tbz	w8, #0x1f, 0x435c58
0000000000435c50	ldur	x0, [x29, #-0x38]
0000000000435c54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435c58	ldrsb	w8, [sp, #0x2f]
0000000000435c5c	tbz	w8, #0x1f, 0x435c68
0000000000435c60	ldr	x0, [sp, #0x18]
0000000000435c64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435c68	ldrsb	w8, [sp, #0x47]
0000000000435c6c	tbz	w8, #0x1f, 0x435c78
0000000000435c70	ldr	x0, [sp, #0x30]
0000000000435c74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435c78	ldrsb	w8, [sp, #0x5f]
0000000000435c7c	tbz	w8, #0x1f, 0x435c88
0000000000435c80	ldr	x0, [sp, #0x48]
0000000000435c84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435c88	ldursb	w8, [x29, #-0x39]
0000000000435c8c	tbz	w8, #0x1f, 0x435c98
0000000000435c90	ldur	x0, [x29, #-0x50]
0000000000435c94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435c98	add	x1, x20, #0x10
0000000000435c9c	mov	x0, x19
0000000000435ca0	mov	w2, #0x4b43
0000000000435ca4	movk	w2, #0x6d53, lsl #16
0000000000435ca8	mov	w3, #0x1
0000000000435cac	mov	x4, x21
0000000000435cb0	mov	x5, #0x0
0000000000435cb4	mov	w6, #0x0
0000000000435cb8	bl	__Z9PasteFromP4PageRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14FinderFileTypeb15PastePreferencePSA_b
0000000000435cbc	cmp	w0, #0x0
0000000000435cc0	cset	w0, eq
0000000000435cc4	ldp	x29, x30, [sp, #0xb0]
0000000000435cc8	ldp	x20, x19, [sp, #0xa0]
0000000000435ccc	ldp	x22, x21, [sp, #0x90]
0000000000435cd0	add	sp, sp, #0xc0
0000000000435cd4	ret
0000000000435cd8	mov	x19, x0
0000000000435cdc	ldrsb	w8, [sp, #0x17]
0000000000435ce0	tbz	w8, #0x1f, 0x435cf4
0000000000435ce4	ldr	x0, [sp]
0000000000435ce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435cec	b	0x435cf4
0000000000435cf0	mov	x19, x0
0000000000435cf4	ldursb	w8, [x29, #-0x21]
0000000000435cf8	tbz	w8, #0x1f, 0x435d0c
0000000000435cfc	ldur	x0, [x29, #-0x38]
0000000000435d00	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435d04	b	0x435d0c
0000000000435d08	mov	x19, x0
0000000000435d0c	ldrsb	w8, [sp, #0x2f]
0000000000435d10	tbz	w8, #0x1f, 0x435d24
0000000000435d14	ldr	x0, [sp, #0x18]
0000000000435d18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435d1c	b	0x435d24
0000000000435d20	mov	x19, x0
0000000000435d24	ldrsb	w8, [sp, #0x47]
0000000000435d28	tbz	w8, #0x1f, 0x435d3c
0000000000435d2c	ldr	x0, [sp, #0x30]
0000000000435d30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435d34	b	0x435d3c
0000000000435d38	mov	x19, x0
0000000000435d3c	ldrsb	w8, [sp, #0x5f]
0000000000435d40	tbz	w8, #0x1f, 0x435d54
0000000000435d44	ldr	x0, [sp, #0x48]
0000000000435d48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435d4c	b	0x435d54
0000000000435d50	mov	x19, x0
0000000000435d54	ldursb	w8, [x29, #-0x39]
0000000000435d58	tbz	w8, #0x1f, 0x435d64
0000000000435d5c	ldur	x0, [x29, #-0x50]
0000000000435d60	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435d64	mov	x0, x19
0000000000435d68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSketchScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN17CdSketchScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
0000000000435844	sub	sp, sp, #0x180
0000000000435848	stp	x28, x27, [sp, #0x140]
000000000043584c	stp	x22, x21, [sp, #0x150]
0000000000435850	stp	x20, x19, [sp, #0x160]
0000000000435854	stp	x29, x30, [sp, #0x170]
0000000000435858	add	x29, sp, #0x170
000000000043585c	mov	x19, x1
0000000000435860	mov	x20, x0
0000000000435864	mov	w0, #0x7
0000000000435868	bl	__Z18IsFeatureAvailable7Feature
000000000043586c	cbz	w0, 0x435884
0000000000435870	ldr	x8, [x20]
0000000000435874	ldr	x8, [x8, #0x18]
0000000000435878	mov	x0, x20
000000000043587c	blr	x8
0000000000435880	tbz	w0, #0x0, 0x43588c
0000000000435884	mov	w19, #0x0
0000000000435888	b	0x435960
000000000043588c	add	x0, sp, #0x38
0000000000435890	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000435894	mov	x0, sp
0000000000435898	bl	__ZN12FileExporter13ExportOptionsC1Ev
000000000043589c	add	x2, sp, #0x38
00000000004358a0	mov	x4, sp
00000000004358a4	mov	w0, #0x4b43
00000000004358a8	movk	w0, #0x6d53, lsl #16
00000000004358ac	mov	x1, x19
00000000004358b0	mov	w3, #0x0
00000000004358b4	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
00000000004358b8	mov	x19, x0
00000000004358bc	ldrsb	w8, [sp, #0x17]
00000000004358c0	tbz	w8, #0x1f, 0x4358cc
00000000004358c4	ldr	x0, [sp]
00000000004358c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004358cc	add	x8, sp, #0x38
00000000004358d0	add	x21, x8, #0x8
00000000004358d4	mov	x8, sp
00000000004358d8	mov	x0, x21
00000000004358dc	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004358e0	add	x22, x20, #0x10
00000000004358e4	ldrsb	w8, [x20, #0x27]
00000000004358e8	tbz	w8, #0x1f, 0x4358f4
00000000004358ec	ldr	x0, [x22]
00000000004358f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004358f4	ldr	q0, [sp]
00000000004358f8	str	q0, [x22]
00000000004358fc	ldr	x8, [sp, #0x10]
0000000000435900	str	x8, [x22, #0x10]
0000000000435904	adrp	x20, 581 ; 0x67a000
0000000000435908	ldr	x20, [x20, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000043590c	ldr	x8, [x20]
0000000000435910	str	x8, [sp, #0x38]
0000000000435914	ldr	x9, [x20, #0x18]
0000000000435918	ldur	x8, [x8, #-0x18]
000000000043591c	add	x22, sp, #0x38
0000000000435920	str	x9, [x22, x8]
0000000000435924	adrp	x8, 581 ; 0x67a000
0000000000435928	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000043592c	add	x8, x8, #0x10
0000000000435930	str	x8, [sp, #0x40]
0000000000435934	ldrsb	w8, [sp, #0x97]
0000000000435938	tbz	w8, #0x1f, 0x435944
000000000043593c	ldr	x0, [sp, #0x80]
0000000000435940	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435944	mov	x0, x21
0000000000435948	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000043594c	add	x1, x20, #0x8
0000000000435950	add	x0, sp, #0x38
0000000000435954	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000435958	add	x0, x22, #0x70
000000000043595c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000435960	mov	x0, x19
0000000000435964	ldp	x29, x30, [sp, #0x170]
0000000000435968	ldp	x20, x19, [sp, #0x160]
000000000043596c	ldp	x22, x21, [sp, #0x150]
0000000000435970	ldp	x28, x27, [sp, #0x140]
0000000000435974	add	sp, sp, #0x180
0000000000435978	ret
000000000043597c	b	0x435998
0000000000435980	mov	x19, x0
0000000000435984	ldrsb	w8, [sp, #0x17]
0000000000435988	tbz	w8, #0x1f, 0x43599c
000000000043598c	ldr	x0, [sp]
0000000000435990	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435994	b	0x43599c
0000000000435998	mov	x19, x0
000000000043599c	add	x0, sp, #0x38
00000000004359a0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000004359a4	mov	x0, x19
00000000004359a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSketchScrapData::RebuildFromData(short, short, char**)`

- **符号原名**：`__ZN17CdSketchScrapData15RebuildFromDataEssPPc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
00000000004359d8	sub	sp, sp, #0x90
00000000004359dc	stp	x26, x25, [sp, #0x40]
00000000004359e0	stp	x24, x23, [sp, #0x50]
00000000004359e4	stp	x22, x21, [sp, #0x60]
00000000004359e8	stp	x20, x19, [sp, #0x70]
00000000004359ec	stp	x29, x30, [sp, #0x80]
00000000004359f0	add	x29, sp, #0x80
00000000004359f4	mov	x20, x3
00000000004359f8	mov	x21, x2
00000000004359fc	mov	x19, x0
0000000000435a00	bl	__ZN18CdCommentScrapData15RebuildFromDataEssPPc
0000000000435a04	cmp	w21, #0x21
0000000000435a08	cset	w8, lt
0000000000435a0c	orr	w22, w8, w0
0000000000435a10	tbnz	w22, #0x0, 0x435b04
0000000000435a14	ldr	x21, [x20]
0000000000435a18	mov	x0, x20
0000000000435a1c	bl	__Z14Handle_GetSizePPc
0000000000435a20	mov	x2, x0
0000000000435a24	add	x23, sp, #0x20
0000000000435a28	add	x0, sp, #0x20
0000000000435a2c	mov	x1, x21
0000000000435a30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000435a34	ldrb	w8, [sp, #0x37]
0000000000435a38	sxtb	w20, w8
0000000000435a3c	cmp	w20, #0x0
0000000000435a40	ldp	x10, x9, [sp, #0x20]
0000000000435a44	csel	x8, x9, x8, lt
0000000000435a48	csel	x21, x10, x23, lt
0000000000435a4c	cmp	x8, #0x5
0000000000435a50	b.lt	0x435af8
0000000000435a54	add	x23, x21, x8
0000000000435a58	mov	w24, #0x444d
0000000000435a5c	movk	w24, #0x534c, lsl #16
0000000000435a60	mov	w25, #0x4b
0000000000435a64	mov	x0, x21
0000000000435a68	sub	x2, x8, #0x4
0000000000435a6c	mov	w1, #0x4d
0000000000435a70	bl	0x575e78 ; symbol stub for: _memchr
0000000000435a74	cbz	x0, 0x435af8
0000000000435a78	ldr	w8, [x0]
0000000000435a7c	eor	w8, w8, w24
0000000000435a80	ldrb	w9, [x0, #0x4]
0000000000435a84	eor	w9, w9, w25
0000000000435a88	orr	w8, w8, w9
0000000000435a8c	cbz	w8, 0x435aa4
0000000000435a90	add	x0, x0, #0x1
0000000000435a94	sub	x8, x23, x0
0000000000435a98	cmp	x8, #0x5
0000000000435a9c	b.ge	0x435a68
0000000000435aa0	b	0x435af8
0000000000435aa4	cmp	x0, x23
0000000000435aa8	b.eq	0x435af8
0000000000435aac	sub	x8, x0, x21
0000000000435ab0	cmn	x8, #0x1
0000000000435ab4	b.eq	0x435af8
0000000000435ab8	add	x2, x8, #0x7
0000000000435abc	add	x0, sp, #0x8
0000000000435ac0	add	x1, sp, #0x20
0000000000435ac4	add	x4, sp, #0x38
0000000000435ac8	mov	x3, #-0x1
0000000000435acc	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000435ad0	add	x20, x19, #0x10
0000000000435ad4	ldrsb	w8, [x19, #0x27]
0000000000435ad8	tbz	w8, #0x1f, 0x435ae4
0000000000435adc	ldr	x0, [x20]
0000000000435ae0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435ae4	ldur	q0, [sp, #0x8]
0000000000435ae8	str	q0, [x20]
0000000000435aec	ldr	x8, [sp, #0x18]
0000000000435af0	str	x8, [x20, #0x10]
0000000000435af4	ldrb	w20, [sp, #0x37]
0000000000435af8	tbz	w20, #0x7, 0x435b04
0000000000435afc	ldr	x0, [sp, #0x20]
0000000000435b00	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435b04	eor	w0, w22, #0x1
0000000000435b08	ldp	x29, x30, [sp, #0x80]
0000000000435b0c	ldp	x20, x19, [sp, #0x70]
0000000000435b10	ldp	x22, x21, [sp, #0x60]
0000000000435b14	ldp	x24, x23, [sp, #0x50]
0000000000435b18	ldp	x26, x25, [sp, #0x40]
0000000000435b1c	add	sp, sp, #0x90
0000000000435b20	ret
0000000000435b24	mov	x19, x0
0000000000435b28	ldrsb	w8, [sp, #0x37]
0000000000435b2c	tbz	w8, #0x1f, 0x435b38
0000000000435b30	ldr	x0, [sp, #0x20]
0000000000435b34	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435b38	mov	x0, x19
0000000000435b3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSketchScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const`

- **符号原名**：`__ZNK17CdSketchScrapData15PasteDirectFromEP4PagePNSt3__113basic_istreamIcNS2_11char_traitsIcEEEE15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
0000000000435d6c	sub	sp, sp, #0x60
0000000000435d70	stp	x22, x21, [sp, #0x30]
0000000000435d74	stp	x20, x19, [sp, #0x40]
0000000000435d78	stp	x29, x30, [sp, #0x50]
0000000000435d7c	add	x29, sp, #0x50
0000000000435d80	mov	x19, x2
0000000000435d84	mov	x20, x1
0000000000435d88	adrp	x8, 581 ; 0x67a000
0000000000435d8c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000435d90	ldr	x8, [x8]
0000000000435d94	str	x8, [sp, #0x28]
0000000000435d98	mov	w0, #0x3
0000000000435d9c	bl	__Z18IsFeatureAvailable7Feature
0000000000435da0	cbz	w0, 0x435e08
0000000000435da4	ldr	x0, [x20, #0x8]
0000000000435da8	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000435dac	ldr	x8, [x0]
0000000000435db0	ldr	x8, [x8, #0x88]
0000000000435db4	blr	x8
0000000000435db8	cmp	w0, #0x0
0000000000435dbc	cset	w4, eq
0000000000435dc0	str	xzr, [sp, #0x20]
0000000000435dc4	add	x21, sp, #0x8
0000000000435dc8	add	x7, sp, #0x8
0000000000435dcc	mov	x0, x20
0000000000435dd0	mov	x1, x19
0000000000435dd4	mov	w2, #0x4b43
0000000000435dd8	movk	w2, #0x6d53, lsl #16
0000000000435ddc	mov	w3, #0x0
0000000000435de0	mov	x5, #0x0
0000000000435de4	mov	w6, #0x0
0000000000435de8	bl	__Z9PasteFromP4PagePNSt3__113basic_istreamIcNS1_11char_traitsIcEEEE14FinderFileTypeb15PastePreferencePS7_bRKNS1_8functionIFvRK15BeforePasteArgsEEE
0000000000435dec	mov	x19, x0
0000000000435df0	ldr	x0, [sp, #0x20]
0000000000435df4	cmp	x0, x21
0000000000435df8	b.eq	0x435e10
0000000000435dfc	cbz	x0, 0x435e24
0000000000435e00	mov	w8, #0x5
0000000000435e04	b	0x435e18
0000000000435e08	mov	w19, #0xff80
0000000000435e0c	b	0x435e24
0000000000435e10	mov	w8, #0x4
0000000000435e14	add	x0, sp, #0x8
0000000000435e18	ldr	x9, [x0]
0000000000435e1c	ldr	x8, [x9, x8, lsl #3]
0000000000435e20	blr	x8
0000000000435e24	ldr	x8, [sp, #0x28]
0000000000435e28	adrp	x9, 581 ; 0x67a000
0000000000435e2c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000435e30	ldr	x9, [x9]
0000000000435e34	cmp	x9, x8
0000000000435e38	b.ne	0x435e54
0000000000435e3c	sxth	w0, w19
0000000000435e40	ldp	x29, x30, [sp, #0x50]
0000000000435e44	ldp	x20, x19, [sp, #0x40]
0000000000435e48	ldp	x22, x21, [sp, #0x30]
0000000000435e4c	add	sp, sp, #0x60
0000000000435e50	ret
0000000000435e54	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000435e58	mov	x19, x0
0000000000435e5c	ldr	x0, [sp, #0x20]
0000000000435e60	cmp	x0, x21
0000000000435e64	b.ne	0x435e74
0000000000435e68	mov	w8, #0x4
0000000000435e6c	add	x0, sp, #0x8
0000000000435e70	b	0x435e7c
0000000000435e74	cbz	x0, 0x435e88
0000000000435e78	mov	w8, #0x5
0000000000435e7c	ldr	x9, [x0]
0000000000435e80	ldr	x8, [x9, x8, lsl #3]
0000000000435e84	blr	x8
0000000000435e88	mov	x0, x19
0000000000435e8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSketchScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const`

- **符号原名**：`__ZNK17CdSketchScrapData12CopyDirectToEPNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000435e90	sub	sp, sp, #0x60
0000000000435e94	stp	x20, x19, [sp, #0x40]
0000000000435e98	stp	x29, x30, [sp, #0x50]
0000000000435e9c	add	x29, sp, #0x50
0000000000435ea0	mov	x19, x2
0000000000435ea4	mov	x20, x1
0000000000435ea8	mov	w0, #0x7
0000000000435eac	bl	__Z18IsFeatureAvailable7Feature
0000000000435eb0	cbz	w0, 0x435ef0
0000000000435eb4	add	x0, sp, #0x8
0000000000435eb8	bl	__ZN12FileExporter13ExportOptionsC1Ev
0000000000435ebc	add	x4, sp, #0x8
0000000000435ec0	mov	w0, #0x4b43
0000000000435ec4	movk	w0, #0x6d53, lsl #16
0000000000435ec8	mov	x1, x19
0000000000435ecc	mov	x2, x20
0000000000435ed0	mov	w3, #0x0
0000000000435ed4	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
0000000000435ed8	mov	x19, x0
0000000000435edc	ldrsb	w8, [sp, #0x1f]
0000000000435ee0	tbz	w8, #0x1f, 0x435ef4
0000000000435ee4	ldr	x0, [sp, #0x8]
0000000000435ee8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435eec	b	0x435ef4
0000000000435ef0	mov	w19, #0xff80
0000000000435ef4	sxth	w0, w19
0000000000435ef8	ldp	x29, x30, [sp, #0x50]
0000000000435efc	ldp	x20, x19, [sp, #0x40]
0000000000435f00	add	sp, sp, #0x60
0000000000435f04	ret
0000000000435f08	mov	x19, x0
0000000000435f0c	ldrsb	w8, [sp, #0x1f]
0000000000435f10	tbz	w8, #0x1f, 0x435f1c
0000000000435f14	ldr	x0, [sp, #0x8]
0000000000435f18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000435f1c	mov	x0, x19
0000000000435f20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSketchScrapData::SCreate()`

- **符号原名**：`__ZN17CdSketchScrapData7SCreateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000004357f0	stp	x20, x19, [sp, #-0x20]!
00000000004357f4	stp	x29, x30, [sp, #0x10]
00000000004357f8	add	x29, sp, #0x10
00000000004357fc	mov	w0, #0x28
0000000000435800	bl	0x5759bc ; symbol stub for: __Znwm
0000000000435804	mov	x19, x0
0000000000435808	bl	__ZN11CwReferenceC2Ev
000000000043580c	stp	xzr, xzr, [x19, #0x10]
0000000000435810	str	xzr, [x19, #0x20]
0000000000435814	adrp	x8, 626 ; 0x6a7000
0000000000435818	add	x8, x8, #0xa20
000000000043581c	str	x8, [x19]
0000000000435820	mov	x0, x19
0000000000435824	ldp	x29, x30, [sp, #0x10]
0000000000435828	ldp	x20, x19, [sp], #0x20
000000000043582c	ret
0000000000435830	mov	x20, x0
0000000000435834	mov	x0, x19
0000000000435838	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043583c	mov	x0, x20
0000000000435840	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSketchScrapData::GoesOnClipboard() const`

- **符号原名**：`__ZNK17CdSketchScrapData15GoesOnClipboardEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000004359ac	stp	x29, x30, [sp, #-0x10]!
00000000004359b0	mov	x29, sp
00000000004359b4	mov	w0, #0x7
00000000004359b8	bl	__Z18IsFeatureAvailable7Feature
00000000004359bc	cbz	w0, 0x4359d0
00000000004359c0	adrp	x0, 504 ; 0x62d000
00000000004359c4	add	x0, x0, #0x348 ; literal pool for: "putSketch"
00000000004359c8	ldp	x29, x30, [sp], #0x10
00000000004359cc	b	__Z11GetPrefBoolPKc
00000000004359d0	ldp	x29, x30, [sp], #0x10
00000000004359d4	ret
```

### `CdSketchScrapData::~CdSketchScrapData()`

- **符号原名**：`__ZN17CdSketchScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000435f40	stp	x29, x30, [sp, #-0x10]!
0000000000435f44	mov	x29, sp
0000000000435f48	bl	__ZN17CdStringScrapDataD2Ev
0000000000435f4c	ldp	x29, x30, [sp], #0x10
0000000000435f50	b	0x5759a4 ; symbol stub for: __ZdlPv
```


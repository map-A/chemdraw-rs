# 类反汇编规范：`CdTextScrapDataImpl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdTextScrapDataImpl::SCreate(CdTextScrapData*)` | 15 | Medium |
| `CdTextScrapDataImpl::DoPutOnClipboard(CdTextScrapData const*, short&) const` | 47 | Complex |
| `CdTextScrapDataImpl::GetRtfFromClipboard(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int&)` | 27 | Medium |
| `CdTextScrapDataImpl::GetStylesFromClipboard(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int&)` | 29 | Medium |
| `CdTextScrapDataImpl::ConvertSizeToScreenStyle(StScrpRec**)` | 18 | Medium |
| `CdTextScrapDataImpl::DoCopyDirectTo(CdSelection const&, std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 91 | Complex |
| `CdTextScrapDataImpl::~CdTextScrapDataImpl()` | 1 | Trivial/Inline |
| `CdTextScrapDataImpl::~CdTextScrapDataImpl()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdTextScrapDataImpl::DoCopyDirectTo(CdSelection const&, std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN19CdTextScrapDataImpl14DoCopyDirectToERK11CdSelectionRKNSt3__16vectorI19CaptionStyleElementNS3_9allocatorIS5_EEEENS3_12basic_stringIcNS3_11char_traitsIcEENS6_IcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
0000000000348c58	sub	sp, sp, #0x90
0000000000348c5c	stp	x24, x23, [sp, #0x50]
0000000000348c60	stp	x22, x21, [sp, #0x60]
0000000000348c64	stp	x20, x19, [sp, #0x70]
0000000000348c68	stp	x29, x30, [sp, #0x80]
0000000000348c6c	add	x29, sp, #0x80
0000000000348c70	mov	x21, x3
0000000000348c74	mov	x20, x2
0000000000348c78	mov	x19, x0
0000000000348c7c	ldr	x8, [x1, #0x10]
0000000000348c80	ldr	x22, [x8, #0x2b0]
0000000000348c84	stp	xzr, xzr, [sp, #0x20]
0000000000348c88	str	xzr, [sp, #0x18]
0000000000348c8c	ldp	x1, x2, [x2]
0000000000348c90	sub	x8, x2, x1
0000000000348c94	asr	x8, x8, #3
0000000000348c98	mov	x9, #-0x3333333333333334
0000000000348c9c	movk	x9, #0xcccd
0000000000348ca0	mul	x3, x8, x9
0000000000348ca4	add	x0, sp, #0x18
0000000000348ca8	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000348cac	add	x8, sp, #0x30
0000000000348cb0	add	x1, sp, #0x18
0000000000348cb4	mov	x0, x22
0000000000348cb8	bl	__Z28CaptionStyleToScrapTextStylePK8DocScaleNSt3__16vectorI19CaptionStyleElementNS2_9allocatorIS4_EEEE
0000000000348cbc	ldr	x0, [sp, #0x18]
0000000000348cc0	cbz	x0, 0x348ccc
0000000000348cc4	str	x0, [sp, #0x20]
0000000000348cc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000348ccc	stp	xzr, xzr, [sp]
0000000000348cd0	str	xzr, [sp, #0x10]
0000000000348cd4	ldp	x1, x2, [sp, #0x30]
0000000000348cd8	sub	x8, x2, x1
0000000000348cdc	asr	x8, x8, #3
0000000000348ce0	mov	x9, #0x6db7
0000000000348ce4	movk	x9, #0xb6db, lsl #16
0000000000348ce8	movk	x9, #0xdb6d, lsl #32
0000000000348cec	movk	x9, #0x6db6, lsl #48
0000000000348cf0	mul	x3, x8, x9
0000000000348cf4	mov	x0, sp
0000000000348cf8	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000348cfc	mov	x23, sp
0000000000348d00	mov	x0, sp
0000000000348d04	bl	__Z36ScrapTextStyleToScrapTextStyleHandleNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEEE
0000000000348d08	mov	x22, x0
0000000000348d0c	stur	x23, [x29, #-0x38]
0000000000348d10	sub	x0, x29, #0x38
0000000000348d14	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000348d18	ldr	x8, [x19, #0x8]
0000000000348d1c	str	x22, [x8, #0x40]
0000000000348d20	mov	x0, x21
0000000000348d24	mov	x1, x20
0000000000348d28	bl	__Z23TextAndStyleToRTFHandleRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKNS_6vectorI19CaptionStyleElementNS3_IS9_EEEE
0000000000348d2c	ldr	x8, [x19, #0x8]
0000000000348d30	str	x0, [x8, #0x50]
0000000000348d34	mov	x0, x22
0000000000348d38	bl	__Z11Handle_CopyPPc
0000000000348d3c	ldr	x8, [x19, #0x8]
0000000000348d40	str	x0, [x8, #0x48]
0000000000348d44	mov	x0, x22
0000000000348d48	bl	__ZN12_GLOBAL__N_124InternToScreenStyleScrapEPP9StScrpRec
0000000000348d4c	add	x8, sp, #0x30
0000000000348d50	stur	x8, [x29, #-0x38]
0000000000348d54	sub	x0, x29, #0x38
0000000000348d58	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000348d5c	ldp	x29, x30, [sp, #0x80]
0000000000348d60	ldp	x20, x19, [sp, #0x70]
0000000000348d64	ldp	x22, x21, [sp, #0x60]
0000000000348d68	ldp	x24, x23, [sp, #0x50]
0000000000348d6c	add	sp, sp, #0x90
0000000000348d70	ret
0000000000348d74	b	0x348d90
0000000000348d78	b	0x348d90
0000000000348d7c	mov	x19, x0
0000000000348d80	stur	x23, [x29, #-0x38]
0000000000348d84	sub	x0, x29, #0x38
0000000000348d88	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000348d8c	b	0x348d94
0000000000348d90	mov	x19, x0
0000000000348d94	add	x8, sp, #0x30
0000000000348d98	stur	x8, [x29, #-0x38]
0000000000348d9c	sub	x0, x29, #0x38
0000000000348da0	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000348da4	mov	x0, x19
0000000000348da8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000348dac	mov	x19, x0
0000000000348db0	ldr	x0, [sp, #0x18]
0000000000348db4	cbz	x0, 0x348da4
0000000000348db8	str	x0, [sp, #0x20]
0000000000348dbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000348dc0	b	0x348da4
```

### `CdTextScrapDataImpl::DoPutOnClipboard(CdTextScrapData const*, short&) const`

- **符号原名**：`__ZNK19CdTextScrapDataImpl16DoPutOnClipboardEPK15CdTextScrapDataRs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
0000000000348a2c	stp	x22, x21, [sp, #-0x30]!
0000000000348a30	stp	x20, x19, [sp, #0x10]
0000000000348a34	stp	x29, x30, [sp, #0x20]
0000000000348a38	add	x29, sp, #0x20
0000000000348a3c	mov	x19, x2
0000000000348a40	ldr	x8, [x0, #0x8]
0000000000348a44	ldr	x21, [x8, #0x40]
0000000000348a48	cbz	x21, 0x348ab4
0000000000348a4c	mov	x20, x0
0000000000348a50	mov	x0, x21
0000000000348a54	bl	__Z14Handle_GetSizePPc
0000000000348a58	ldr	x2, [x21]
0000000000348a5c	mov	w1, #0x796c
0000000000348a60	movk	w1, #0x7374, lsl #16
0000000000348a64	bl	__Z9ClpBd_Puti17ClipboardDataTypePKv
0000000000348a68	strh	w0, [x19]
0000000000348a6c	ldr	x8, [x20, #0x8]
0000000000348a70	ldr	x22, [x8, #0x48]
0000000000348a74	cbnz	x22, 0x348a94
0000000000348a78	mov	x0, x21
0000000000348a7c	bl	__Z11Handle_CopyPPc
0000000000348a80	mov	x22, x0
0000000000348a84	bl	__ZN12_GLOBAL__N_124InternToScreenStyleScrapEPP9StScrpRec
0000000000348a88	ldr	x8, [x20, #0x8]
0000000000348a8c	str	x22, [x8, #0x48]
0000000000348a90	cbz	x22, 0x348ab4
0000000000348a94	mov	x0, x22
0000000000348a98	bl	__Z14Handle_GetSizePPc
0000000000348a9c	ldr	x2, [x22]
0000000000348aa0	mov	w1, #0x7479
0000000000348aa4	movk	w1, #0x4373, lsl #16
0000000000348aa8	bl	__Z9ClpBd_Puti17ClipboardDataTypePKv
0000000000348aac	strh	w0, [x19]
0000000000348ab0	ldr	x8, [x20, #0x8]
0000000000348ab4	ldr	x20, [x8, #0x50]
0000000000348ab8	cbz	x20, 0x348ad8
0000000000348abc	mov	x0, x20
0000000000348ac0	bl	__Z14Handle_GetSizePPc
0000000000348ac4	ldr	x2, [x20]
0000000000348ac8	mov	w1, #0x4620
0000000000348acc	movk	w1, #0x5254, lsl #16
0000000000348ad0	bl	__Z9ClpBd_Puti17ClipboardDataTypePKv
0000000000348ad4	strh	w0, [x19]
0000000000348ad8	ldp	x29, x30, [sp, #0x20]
0000000000348adc	ldp	x20, x19, [sp, #0x10]
0000000000348ae0	ldp	x22, x21, [sp], #0x30
0000000000348ae4	ret
```

### `CdTextScrapDataImpl::GetStylesFromClipboard(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int&)`

- **符号原名**：`__ZN19CdTextScrapDataImpl22GetStylesFromClipboardERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_Ri`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000348b9c	sub	sp, sp, #0x40
0000000000348ba0	stp	x20, x19, [sp, #0x20]
0000000000348ba4	stp	x29, x30, [sp, #0x30]
0000000000348ba8	add	x29, sp, #0x30
0000000000348bac	mov	x19, x1
0000000000348bb0	ldrsb	w8, [x2, #0x17]
0000000000348bb4	tbnz	w8, #0x1f, 0x348bc4
0000000000348bb8	and	x8, x8, #0xff
0000000000348bbc	cbnz	x8, 0x348c00
0000000000348bc0	b	0x348bcc
0000000000348bc4	ldr	x8, [x2, #0x8]
0000000000348bc8	cbnz	x8, 0x348c00
0000000000348bcc	add	x8, sp, #0x8
0000000000348bd0	mov	w0, #0x796c
0000000000348bd4	movk	w0, #0x7374, lsl #16
0000000000348bd8	mov	x1, x3
0000000000348bdc	bl	__Z9ClpBd_Get17ClipboardDataTypePi
0000000000348be0	ldrsb	w8, [x19, #0x17]
0000000000348be4	tbz	w8, #0x1f, 0x348bf0
0000000000348be8	ldr	x0, [x19]
0000000000348bec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000348bf0	ldur	q0, [sp, #0x8]
0000000000348bf4	str	q0, [x19]
0000000000348bf8	ldr	x8, [sp, #0x18]
0000000000348bfc	str	x8, [x19, #0x10]
0000000000348c00	ldp	x29, x30, [sp, #0x30]
0000000000348c04	ldp	x20, x19, [sp, #0x20]
0000000000348c08	add	sp, sp, #0x40
0000000000348c0c	ret
```

### `CdTextScrapDataImpl::GetRtfFromClipboard(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int&)`

- **符号原名**：`__ZN19CdTextScrapDataImpl19GetRtfFromClipboardERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000348b30	sub	sp, sp, #0x40
0000000000348b34	stp	x20, x19, [sp, #0x20]
0000000000348b38	stp	x29, x30, [sp, #0x30]
0000000000348b3c	add	x29, sp, #0x30
0000000000348b40	mov	x20, x2
0000000000348b44	mov	x19, x1
0000000000348b48	mov	w0, #0x7479
0000000000348b4c	movk	w0, #0x4373, lsl #16
0000000000348b50	bl	__Z17ClpBd_IsAvailable17ClipboardDataType
0000000000348b54	tbnz	w0, #0x0, 0x348b8c
0000000000348b58	add	x8, sp, #0x8
0000000000348b5c	mov	w0, #0x4620
0000000000348b60	movk	w0, #0x5254, lsl #16
0000000000348b64	mov	x1, x20
0000000000348b68	bl	__Z9ClpBd_Get17ClipboardDataTypePi
0000000000348b6c	ldrsb	w8, [x19, #0x17]
0000000000348b70	tbz	w8, #0x1f, 0x348b7c
0000000000348b74	ldr	x0, [x19]
0000000000348b78	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000348b7c	ldur	q0, [sp, #0x8]
0000000000348b80	str	q0, [x19]
0000000000348b84	ldr	x8, [sp, #0x18]
0000000000348b88	str	x8, [x19, #0x10]
0000000000348b8c	ldp	x29, x30, [sp, #0x30]
0000000000348b90	ldp	x20, x19, [sp, #0x20]
0000000000348b94	add	sp, sp, #0x40
0000000000348b98	ret
```

### `CdTextScrapDataImpl::ConvertSizeToScreenStyle(StScrpRec**)`

- **符号原名**：`__ZN19CdTextScrapDataImpl24ConvertSizeToScreenStyleEPP9StScrpRec`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000348c10	ldr	x9, [x1]
0000000000348c14	ldrsh	w8, [x9]
0000000000348c18	cmp	w8, #0x1
0000000000348c1c	b.lt	0x348c54
0000000000348c20	adrp	x10, 898 ; 0x6ca000
0000000000348c24	add	x10, x10, #0xb18
0000000000348c28	ldr	d0, [x10]
0000000000348c2c	add	x9, x9, #0xe
0000000000348c30	ldrsh	w10, [x9]
0000000000348c34	scvtf	d1, w10
0000000000348c38	fmul	d1, d0, d1
0000000000348c3c	fcvtzs	w10, d1
0000000000348c40	strh	w10, [x9], #0x14
0000000000348c44	and	w10, w8, #0xffff
0000000000348c48	sub	w8, w8, #0x1
0000000000348c4c	cmp	w10, #0x1
0000000000348c50	b.hi	0x348c30
0000000000348c54	ret
```

### `CdTextScrapDataImpl::SCreate(CdTextScrapData*)`

- **符号原名**：`__ZN19CdTextScrapDataImpl7SCreateEP15CdTextScrapData`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000003489f0	stp	x20, x19, [sp, #-0x20]!
00000000003489f4	stp	x29, x30, [sp, #0x10]
00000000003489f8	add	x29, sp, #0x10
00000000003489fc	mov	x19, x0
0000000000348a00	mov	x20, x8
0000000000348a04	mov	w0, #0x10
0000000000348a08	bl	0x5759bc ; symbol stub for: __Znwm
0000000000348a0c	mov	x1, x0
0000000000348a10	adrp	x8, 855 ; 0x69f000
0000000000348a14	add	x8, x8, #0x2b8
0000000000348a18	stp	x8, x19, [x0]
0000000000348a1c	mov	x0, x20
0000000000348a20	ldp	x29, x30, [sp, #0x10]
0000000000348a24	ldp	x20, x19, [sp], #0x20
0000000000348a28	b	__ZN5boost10shared_ptrI19CdTextScrapDataImplEC2IS1_EEPT_
```


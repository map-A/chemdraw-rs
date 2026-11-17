# 类反汇编规范：`FASTAFileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FASTAFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)` | 675 | Complex |
| `FASTAFileImporter::~FASTAFileImporter()` | 1 | Trivial/Inline |
| `FASTAFileImporter::~FASTAFileImporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FASTAFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)`

- **符号原名**：`__ZN17FASTAFileImporter6ImportERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEER4PageRKN12FileImporter13ImportOptionsENS0_8functionIFbRKNS8_18ImportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：675 行

```asm
00000000000e1aa0	stp	d9, d8, [sp, #-0x70]!
00000000000e1aa4	stp	x28, x27, [sp, #0x10]
00000000000e1aa8	stp	x26, x25, [sp, #0x20]
00000000000e1aac	stp	x24, x23, [sp, #0x30]
00000000000e1ab0	stp	x22, x21, [sp, #0x40]
00000000000e1ab4	stp	x20, x19, [sp, #0x50]
00000000000e1ab8	stp	x29, x30, [sp, #0x60]
00000000000e1abc	add	x29, sp, #0x60
00000000000e1ac0	sub	sp, sp, #0x630
00000000000e1ac4	mov	x19, x2
00000000000e1ac8	mov	x27, x0
00000000000e1acc	adrp	x8, 1433 ; 0x67a000
00000000000e1ad0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000e1ad4	ldr	x8, [x8]
00000000000e1ad8	stur	x8, [x29, #-0x78]
00000000000e1adc	ldr	x8, [x1]
00000000000e1ae0	ldur	x8, [x8, #-0x18]
00000000000e1ae4	add	x8, x1, x8
00000000000e1ae8	ldr	x1, [x8, #0x28]
00000000000e1aec	add	x0, sp, #0x40
00000000000e1af0	mov	x2, #0x0
00000000000e1af4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__init_with_sentinelB8ue170006INS_19istreambuf_iteratorIcS2_EES8_EEvT_T0_
00000000000e1af8	adrp	x8, 1335 ; 0x618000
00000000000e1afc	add	x8, x8, #0x14b ; literal pool for: "\015\n "
00000000000e1b00	add	x9, x8, #0x3
00000000000e1b04	str	x8, [sp, #0x330]
00000000000e1b08	str	x9, [sp, #0x338]
00000000000e1b0c	sub	x0, x29, #0xd0
00000000000e1b10	add	x1, sp, #0x330
00000000000e1b14	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeIPKcEEEERKT_
00000000000e1b18	sub	x8, x29, #0x100
00000000000e1b1c	add	x0, sp, #0x40
00000000000e1b20	sub	x1, x29, #0xd0
00000000000e1b24	bl	__ZN5boost9algorithm12trim_copy_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail10is_any_ofFIcEEEET_RKSC_T0_
00000000000e1b28	ldur	x8, [x29, #-0xc0]
00000000000e1b2c	cmp	x8, #0x11
00000000000e1b30	b.lo	0xe1b40
00000000000e1b34	ldur	x0, [x29, #-0xd0]
00000000000e1b38	cbz	x0, 0xe1b40
00000000000e1b3c	bl	0x575998 ; symbol stub for: __ZdaPv
00000000000e1b40	stp	xzr, xzr, [sp, #0x88]
00000000000e1b44	str	xzr, [sp, #0x98]
00000000000e1b48	adrp	x8, 1335 ; 0x618000
00000000000e1b4c	add	x8, x8, #0x14f ; literal pool for: "\015\n"
00000000000e1b50	add	x9, x8, #0x2
00000000000e1b54	str	x8, [sp, #0x330]
00000000000e1b58	str	x9, [sp, #0x338]
00000000000e1b5c	sub	x0, x29, #0xa0
00000000000e1b60	add	x1, sp, #0x330
00000000000e1b64	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeIPKcEEEERKT_
00000000000e1b68	add	x0, sp, #0x88
00000000000e1b6c	sub	x1, x29, #0x100
00000000000e1b70	sub	x2, x29, #0xa0
00000000000e1b74	mov	w3, #0x0
00000000000e1b78	bl	__ZN5boost9algorithm5splitINSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEERS9_NS0_6detail10is_any_ofFIcEEEERT_SH_OT0_T1_NS0_24token_compress_mode_typeE
00000000000e1b7c	add	x28, sp, #0xc0
00000000000e1b80	ldur	x8, [x29, #-0x90]
00000000000e1b84	cmp	x8, #0x11
00000000000e1b88	b.lo	0xe1b98
00000000000e1b8c	ldur	x0, [x29, #-0xa0]
00000000000e1b90	cbz	x0, 0xe1b98
00000000000e1b94	bl	0x575998 ; symbol stub for: __ZdaPv
00000000000e1b98	stp	xzr, xzr, [sp, #0xc0]
00000000000e1b9c	str	xzr, [sp, #0xd0]
00000000000e1ba0	stp	xzr, xzr, [sp, #0xa8]
00000000000e1ba4	str	xzr, [sp, #0xb8]
00000000000e1ba8	stp	xzr, xzr, [sp, #0x30]
00000000000e1bac	str	xzr, [sp, #0x28]
00000000000e1bb0	movi.2d	v0, #0000000000000000
00000000000e1bb4	stp	q0, q0, [x28, #0x280]
00000000000e1bb8	str	q0, [x28, #0x270]
00000000000e1bbc	ldp	x21, x20, [sp, #0x88]
00000000000e1bc0	cmp	x21, x20
00000000000e1bc4	b.eq	0xe1f38
00000000000e1bc8	add	x8, sp, #0x78
00000000000e1bcc	add	x22, x8, #0x8
00000000000e1bd0	add	x23, sp, #0xd8
00000000000e1bd4	add	x24, sp, #0x60
00000000000e1bd8	add	x25, sp, #0xa8
00000000000e1bdc	mov	w26, #0x4000
00000000000e1be0	mov	x0, x21
00000000000e1be4	mov	x1, #0x0
00000000000e1be8	bl	0x5752cc ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE2atEm
00000000000e1bec	ldrb	w8, [x0]
00000000000e1bf0	cmp	w8, #0x3e
00000000000e1bf4	b.ne	0xe1c10
00000000000e1bf8	ldrsb	w8, [sp, #0xbf]
00000000000e1bfc	tbnz	w8, #0x1f, 0xe1cc8
00000000000e1c00	cbz	w8, 0xe1de8
00000000000e1c04	and	x9, x8, #0xff
00000000000e1c08	add	x11, sp, #0xa8
00000000000e1c0c	b	0xe1cd4
00000000000e1c10	add	x0, sp, #0x58
00000000000e1c14	bl	0x575878 ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000e1c18	str	w26, [sp, #0x78]
00000000000e1c1c	add	x1, sp, #0x58
00000000000e1c20	mov	x0, x22
00000000000e1c24	bl	0x57586c ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000e1c28	add	x8, sp, #0x60
00000000000e1c2c	add	x1, sp, #0x78
00000000000e1c30	mov	x0, x21
00000000000e1c34	bl	__ZN5boost9algorithm12trim_copy_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail14is_classifiedFEEET_RKSB_T0_
00000000000e1c38	mov	x0, x22
00000000000e1c3c	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000e1c40	add	x0, sp, #0x78
00000000000e1c44	bl	0x575878 ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000e1c48	ldrsb	w8, [sp, #0x77]
00000000000e1c4c	cmp	w8, #0x0
00000000000e1c50	ldp	x9, x10, [sp, #0x60]
00000000000e1c54	csel	x1, x9, x24, lt
00000000000e1c58	and	x8, x8, #0xff
00000000000e1c5c	csel	x8, x10, x8, lt
00000000000e1c60	add	x3, x1, x8
00000000000e1c64	add	x0, sp, #0xd8
00000000000e1c68	add	x2, sp, #0x78
00000000000e1c6c	add	x4, sp, #0x78
00000000000e1c70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__init_with_sentinelB8ue170006IN5boost9iterators18transform_iteratorINS7_9algorithm6detail9to_upperFIcEENS_11__wrap_iterIPKcEENS7_11use_defaultESI_EESJ_EEvT_T0_
00000000000e1c74	ldrb	w8, [sp, #0xef]
00000000000e1c78	sxtb	w9, w8
00000000000e1c7c	ldp	x10, x11, [sp, #0xd8]
00000000000e1c80	cmp	w9, #0x0
00000000000e1c84	csel	x1, x10, x23, lt
00000000000e1c88	csel	x2, x11, x8, lt
00000000000e1c8c	add	x0, sp, #0xa8
00000000000e1c90	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000e1c94	ldrsb	w8, [sp, #0xef]
00000000000e1c98	tbz	w8, #0x1f, 0xe1ca4
00000000000e1c9c	ldr	x0, [sp, #0xd8]
00000000000e1ca0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e1ca4	add	x0, sp, #0x78
00000000000e1ca8	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000e1cac	ldrsb	w8, [sp, #0x77]
00000000000e1cb0	tbz	w8, #0x1f, 0xe1cbc
00000000000e1cb4	ldr	x0, [sp, #0x60]
00000000000e1cb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e1cbc	add	x0, sp, #0x58
00000000000e1cc0	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000e1cc4	b	0xe1e20
00000000000e1cc8	ldr	x9, [sp, #0xb0]
00000000000e1ccc	cbz	x9, 0xe1de8
00000000000e1cd0	ldr	x11, [sp, #0xa8]
00000000000e1cd4	add	x10, x11, x9
00000000000e1cd8	ldrb	w12, [x11]
00000000000e1cdc	cmp	w12, #0x2a
00000000000e1ce0	b.eq	0xe1cfc
00000000000e1ce4	cmp	w12, #0x2d
00000000000e1ce8	b.eq	0xe1cfc
00000000000e1cec	add	x11, x11, #0x1
00000000000e1cf0	subs	x9, x9, #0x1
00000000000e1cf4	b.ne	0xe1cd8
00000000000e1cf8	b	0xe1d40
00000000000e1cfc	cbz	x9, 0xe1d3c
00000000000e1d00	cmp	x9, #0x1
00000000000e1d04	b.eq	0xe1d3c
00000000000e1d08	mov	w8, #0x1
00000000000e1d0c	mov	x10, x11
00000000000e1d10	ldrb	w12, [x11, x8]
00000000000e1d14	cmp	w12, #0x2a
00000000000e1d18	b.eq	0xe1d28
00000000000e1d1c	cmp	w12, #0x2d
00000000000e1d20	b.eq	0xe1d28
00000000000e1d24	strb	w12, [x10], #0x1
00000000000e1d28	add	x8, x8, #0x1
00000000000e1d2c	cmp	x9, x8
00000000000e1d30	b.ne	0xe1d10
00000000000e1d34	ldrb	w8, [sp, #0xbf]
00000000000e1d38	b	0xe1d40
00000000000e1d3c	mov	x10, x11
00000000000e1d40	sxtb	w9, w8
00000000000e1d44	ldp	x11, x12, [sp, #0xa8]
00000000000e1d48	add	x12, x11, x12
00000000000e1d4c	add	x8, x25, w8, uxtb
00000000000e1d50	cmp	w9, #0x0
00000000000e1d54	csel	x8, x12, x8, lt
00000000000e1d58	csel	x9, x11, x25, lt
00000000000e1d5c	sub	x1, x10, x9
00000000000e1d60	sub	x2, x8, x10
00000000000e1d64	add	x0, sp, #0xa8
00000000000e1d68	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000000e1d6c	add	x0, sp, #0xd8
00000000000e1d70	add	x1, sp, #0xc0
00000000000e1d74	add	x2, sp, #0xa8
00000000000e1d78	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006IRS6_S9_LPv0EEEOT_OT0_
00000000000e1d7c	add	x0, sp, #0x28
00000000000e1d80	add	x1, sp, #0xd8
00000000000e1d84	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS5_IS8_EEE9push_backB8ue170006EOS8_
00000000000e1d88	ldrsb	w8, [sp, #0x107]
00000000000e1d8c	tbz	w8, #0x1f, 0xe1d98
00000000000e1d90	ldr	x0, [sp, #0xf0]
00000000000e1d94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e1d98	ldrsb	w8, [sp, #0xef]
00000000000e1d9c	tbz	w8, #0x1f, 0xe1da8
00000000000e1da0	ldr	x0, [sp, #0xd8]
00000000000e1da4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e1da8	ldrsb	w8, [sp, #0xd7]
00000000000e1dac	tbnz	w8, #0x1f, 0xe1dbc
00000000000e1db0	strb	wzr, [sp, #0xc0]
00000000000e1db4	strb	wzr, [sp, #0xd7]
00000000000e1db8	b	0xe1dc8
00000000000e1dbc	ldr	x8, [sp, #0xc0]
00000000000e1dc0	strb	wzr, [x8]
00000000000e1dc4	str	xzr, [sp, #0xc8]
00000000000e1dc8	ldrsb	w8, [sp, #0xbf]
00000000000e1dcc	tbnz	w8, #0x1f, 0xe1ddc
00000000000e1dd0	strb	wzr, [sp, #0xa8]
00000000000e1dd4	strb	wzr, [sp, #0xbf]
00000000000e1dd8	b	0xe1de8
00000000000e1ddc	ldr	x8, [sp, #0xa8]
00000000000e1de0	strb	wzr, [x8]
00000000000e1de4	str	xzr, [sp, #0xb0]
00000000000e1de8	add	x0, sp, #0xd8
00000000000e1dec	add	x4, sp, #0x60
00000000000e1df0	mov	x1, x21
00000000000e1df4	mov	w2, #0x1
00000000000e1df8	mov	x3, #-0x1
00000000000e1dfc	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000e1e00	ldrsb	w8, [sp, #0xd7]
00000000000e1e04	tbz	w8, #0x1f, 0xe1e10
00000000000e1e08	ldr	x0, [sp, #0xc0]
00000000000e1e0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e1e10	ldur	q0, [sp, #0xd8]
00000000000e1e14	str	q0, [x28]
00000000000e1e18	ldr	x8, [sp, #0xe8]
00000000000e1e1c	str	x8, [sp, #0xd0]
00000000000e1e20	add	x21, x21, #0x18
00000000000e1e24	cmp	x21, x20
00000000000e1e28	b.ne	0xe1be0
00000000000e1e2c	ldrsb	w10, [sp, #0xbf]
00000000000e1e30	tbnz	w10, #0x1f, 0xe1e44
00000000000e1e34	cbz	w10, 0xe1f38
00000000000e1e38	and	x11, x10, #0xff
00000000000e1e3c	add	x9, sp, #0xa8
00000000000e1e40	b	0xe1e50
00000000000e1e44	ldr	x11, [sp, #0xb0]
00000000000e1e48	cbz	x11, 0xe1f38
00000000000e1e4c	ldr	x9, [sp, #0xa8]
00000000000e1e50	add	x8, x9, x11
00000000000e1e54	sub	x11, x11, #0x1
00000000000e1e58	ldrb	w12, [x9]
00000000000e1e5c	cmp	w12, #0x2a
00000000000e1e60	b.eq	0xe1e80
00000000000e1e64	cmp	w12, #0x2d
00000000000e1e68	b.eq	0xe1e80
00000000000e1e6c	add	x9, x9, #0x1
00000000000e1e70	sub	x11, x11, #0x1
00000000000e1e74	cmp	x9, x8
00000000000e1e78	b.ne	0xe1e58
00000000000e1e7c	b	0xe1ecc
00000000000e1e80	cmp	x9, x8
00000000000e1e84	b.eq	0xe1ec8
; ... (truncated 425 instructions)
```


# 类反汇编规范：`MDLSketchFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchFile::operator CDXObject*() const` | 15 | Medium |
| `MDLSketchFile::ReadSubObjs(std::__1::basic_istream<char, std::__1::char_traits<char>>&, MDLSketchObj*, bool)` | 80 | Complex |
| `MDLSketchFile::ReadAnObj(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, bool)` | 512 | Complex |
| `MDLSketchFile::MDLSketchFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, MDLReadESCMode)` | 246 | Complex |
| `MDLSketchFile::MDLSketchFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, MDLReadESCMode)` | 1 | Trivial/Inline |
| `MDLSketchFile::~MDLSketchFile()` | 1 | Trivial/Inline |
| `MDLSketchFile::~MDLSketchFile()` | 5 | Medium |
| `MDLSketchFile::GetForceChiralFlag() const` | 8 | Medium |
| `MDLSketchFile::MDLSketchFile(CDXObject const*, MDLWriteESCMode, bool)` | 32 | Medium |
| `MDLSketchFile::MDLSketchFile(CDXObject const*, MDLWriteESCMode, bool)` | 1 | Trivial/Inline |
| `MDLSketchFile::str(MDLSketchFormat) const` | 142 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchFile::ReadAnObj(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, bool)`

- **符号原名**：`__ZN13MDLSketchFile9ReadAnObjERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：512 行

```asm
00000000003c9944	sub	sp, sp, #0xa0
00000000003c9948	stp	x26, x25, [sp, #0x50]
00000000003c994c	stp	x24, x23, [sp, #0x60]
00000000003c9950	stp	x22, x21, [sp, #0x70]
00000000003c9954	stp	x20, x19, [sp, #0x80]
00000000003c9958	stp	x29, x30, [sp, #0x90]
00000000003c995c	add	x29, sp, #0x90
00000000003c9960	mov	x21, x1
00000000003c9964	mov	x22, x0
00000000003c9968	adrp	x26, 1575 ; 0x9f0000
00000000003c996c	ldr	x19, [x26, #0xb0]
00000000003c9970	cbz	x19, 0x3c999c
00000000003c9974	str	xzr, [x26, #0xb0]
00000000003c9978	ldr	w8, [x19, #0x8]
00000000003c997c	cmp	w8, #0x14
00000000003c9980	b.eq	0x3c9f94
00000000003c9984	mov	x0, x22
00000000003c9988	mov	x1, x21
00000000003c998c	mov	x2, x19
00000000003c9990	mov	w3, #0x0
00000000003c9994	bl	__ZN13MDLSketchFile11ReadSubObjsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP12MDLSketchObjb
00000000003c9998	b	0x3c9f94
00000000003c999c	mov	x24, x3
00000000003c99a0	mov	x23, x2
00000000003c99a4	stp	xzr, xzr, [sp, #0x30]
00000000003c99a8	str	xzr, [sp, #0x40]
00000000003c99ac	adrp	x25, 1565 ; 0x9e6000
00000000003c99b0	ldr	w8, [x25, #0x708]
00000000003c99b4	cmp	w8, #0x2
00000000003c99b8	b.ne	0x3c9a10
00000000003c99bc	stp	xzr, xzr, [sp, #0x18]
00000000003c99c0	str	xzr, [sp, #0x28]
00000000003c99c4	add	x1, sp, #0x18
00000000003c99c8	mov	x0, x21
00000000003c99cc	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
00000000003c99d0	add	x0, sp, #0x18
00000000003c99d4	bl	__ZN27MDLSketchObjectIDTranslator8SketchIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003c99d8	mov	x20, x0
00000000003c99dc	ldr	x8, [x21]
00000000003c99e0	ldur	x8, [x8, #-0x18]
00000000003c99e4	add	x8, x21, x8
00000000003c99e8	ldrb	w8, [x8, #0x20]
00000000003c99ec	tbnz	w8, #0x1, 0x3c9a78
00000000003c99f0	mov	x0, x21
00000000003c99f4	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000003c99f8	cmp	w0, #0x24
00000000003c99fc	b.eq	0x3c9a6c
00000000003c9a00	sxtb	w1, w0
00000000003c9a04	add	x0, sp, #0x30
00000000003c9a08	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003c9a0c	b	0x3c99dc
00000000003c9a10	mov	x0, x21
00000000003c9a14	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000003c9a18	ldr	x8, [x21]
00000000003c9a1c	ldur	x8, [x8, #-0x18]
00000000003c9a20	add	x8, x21, x8
00000000003c9a24	ldrb	w8, [x8, #0x20]
00000000003c9a28	tbnz	w8, #0x1, 0x3c9f80
00000000003c9a2c	mov	x20, x0
00000000003c9a30	cmp	w0, #0xff
00000000003c9a34	b.ne	0x3c9a44
00000000003c9a38	mov	x0, x21
00000000003c9a3c	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000003c9a40	add	w20, w0, #0xfe
00000000003c9a44	mov	x0, x22
00000000003c9a48	mov	x1, x21
00000000003c9a4c	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000003c9a50	cmp	w0, #0x3
00000000003c9a54	b.lt	0x3c9bb0
00000000003c9a58	sub	w3, w0, #0x2
00000000003c9a5c	add	x2, sp, #0x30
00000000003c9a60	mov	x1, x21
00000000003c9a64	bl	__ZN12MDLSketchObj8GetBytesERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEERNS0_12basic_stringIcS3_NS0_9allocatorIcEEEEm
00000000003c9a68	b	0x3c9bb0
00000000003c9a6c	mov	x0, x21
00000000003c9a70	mov	w1, #0x24
00000000003c9a74	bl	0x888e78 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE7putbackEc
00000000003c9a78	adrp	x19, 1499 ; 0x9a4000
00000000003c9a7c	ldr	x19, [x19, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000003c9a80	ldrsb	w8, [sp, #0x47]
00000000003c9a84	tbnz	w8, #0x1f, 0x3c9a94
00000000003c9a88	cbz	w8, 0x3c9b50
00000000003c9a8c	add	x8, sp, #0x30
00000000003c9a90	b	0x3c9aa0
00000000003c9a94	ldr	x8, [sp, #0x38]
00000000003c9a98	cbz	x8, 0x3c9b50
00000000003c9a9c	ldr	x8, [sp, #0x30]
00000000003c9aa0	ldrsb	w8, [x8]
00000000003c9aa4	and	x0, x8, #0xff
00000000003c9aa8	tbnz	w8, #0x1f, 0x3c9abc
00000000003c9aac	add	x8, x19, x0, lsl #2
00000000003c9ab0	ldr	w8, [x8, #0x3c]
00000000003c9ab4	and	w0, w8, #0x4000
00000000003c9ab8	b	0x3c9ac4
00000000003c9abc	mov	w1, #0x4000
00000000003c9ac0	bl	0x889364 ; symbol stub for: ___maskrune
00000000003c9ac4	cbz	w0, 0x3c9b50
00000000003c9ac8	mov	x0, sp
00000000003c9acc	add	x1, sp, #0x30
00000000003c9ad0	add	x4, sp, #0x48
00000000003c9ad4	mov	w2, #0x1
00000000003c9ad8	mov	x3, #-0x1
00000000003c9adc	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003c9ae0	ldrsb	w8, [sp, #0x47]
00000000003c9ae4	tbz	w8, #0x1f, 0x3c9af0
00000000003c9ae8	ldr	x0, [sp, #0x30]
00000000003c9aec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c9af0	ldr	q0, [sp]
00000000003c9af4	str	q0, [sp, #0x30]
00000000003c9af8	ldr	x8, [sp, #0x10]
00000000003c9afc	str	x8, [sp, #0x40]
00000000003c9b00	b	0x3c9a80
00000000003c9b04	ldrb	w8, [sp, #0x47]
00000000003c9b08	sxtb	w9, w8
00000000003c9b0c	ldr	x10, [sp, #0x38]
00000000003c9b10	cmp	w9, #0x0
00000000003c9b14	csel	x8, x10, x8, lt
00000000003c9b18	sub	x3, x8, #0x1
00000000003c9b1c	mov	x0, sp
00000000003c9b20	add	x1, sp, #0x30
00000000003c9b24	add	x4, sp, #0x48
00000000003c9b28	mov	x2, #0x0
00000000003c9b2c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003c9b30	ldrsb	w8, [sp, #0x47]
00000000003c9b34	tbz	w8, #0x1f, 0x3c9b40
00000000003c9b38	ldr	x0, [sp, #0x30]
00000000003c9b3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c9b40	ldr	q0, [sp]
00000000003c9b44	str	q0, [sp, #0x30]
00000000003c9b48	ldr	x8, [sp, #0x10]
00000000003c9b4c	str	x8, [sp, #0x40]
00000000003c9b50	ldrsb	w8, [sp, #0x47]
00000000003c9b54	tbnz	w8, #0x1f, 0x3c9b68
00000000003c9b58	and	x8, x8, #0xff
00000000003c9b5c	cbz	w8, 0x3c9ba0
00000000003c9b60	add	x9, sp, #0x30
00000000003c9b64	b	0x3c9b74
00000000003c9b68	ldr	x8, [sp, #0x38]
00000000003c9b6c	cbz	x8, 0x3c9ba0
00000000003c9b70	ldr	x9, [sp, #0x30]
00000000003c9b74	add	x8, x8, x9
00000000003c9b78	ldursb	w8, [x8, #-0x1]
00000000003c9b7c	and	x0, x8, #0xff
00000000003c9b80	tbnz	w8, #0x1f, 0x3c9b94
00000000003c9b84	add	x8, x19, x0, lsl #2
00000000003c9b88	ldr	w8, [x8, #0x3c]
00000000003c9b8c	and	w0, w8, #0x4000
00000000003c9b90	b	0x3c9b9c
00000000003c9b94	mov	w1, #0x4000
00000000003c9b98	bl	0x889364 ; symbol stub for: ___maskrune
00000000003c9b9c	cbnz	w0, 0x3c9b04
00000000003c9ba0	ldrsb	w8, [sp, #0x2f]
00000000003c9ba4	tbz	w8, #0x1f, 0x3c9bb0
00000000003c9ba8	ldr	x0, [sp, #0x18]
00000000003c9bac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c9bb0	sub	w8, w20, #0x1
00000000003c9bb4	cmp	w8, #0x100
00000000003c9bb8	b.hi	0x3c9d00
00000000003c9bbc	adrp	x9, 1434 ; 0x963000
00000000003c9bc0	add	x9, x9, #0xf06
00000000003c9bc4	adr	x10, #16
00000000003c9bc8	ldrb	w11, [x9, x8]
00000000003c9bcc	add	x10, x10, x11, lsl #2
00000000003c9bd0	br	x10
00000000003c9bd4	mov	w0, #0x30
00000000003c9bd8	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9bdc	mov	x19, x0
00000000003c9be0	ldr	w3, [x25, #0x708]
00000000003c9be4	add	x2, sp, #0x30
00000000003c9be8	mov	x1, x20
00000000003c9bec	bl	__ZN13MDLSketchByteC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE15MDLSketchFormat
00000000003c9bf0	b	0x3c9f84
00000000003c9bf4	mov	w0, #0x30
00000000003c9bf8	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9bfc	mov	x19, x0
00000000003c9c00	add	x2, sp, #0x30
00000000003c9c04	mov	x1, x20
00000000003c9c08	bl	__ZN13MDLSketchWordC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003c9c0c	b	0x3c9f84
00000000003c9c10	mov	w0, #0x48
00000000003c9c14	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9c18	mov	x19, x0
00000000003c9c1c	add	x2, sp, #0x30
00000000003c9c20	mov	x1, x20
00000000003c9c24	bl	__ZN15MDLSketchStringC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003c9c28	cmp	w20, #0xca
00000000003c9c2c	b.ne	0x3c9f84
00000000003c9c30	add	x0, x19, #0x30
00000000003c9c34	bl	__Z26RemoveModIfModifiedContextRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003c9c38	b	0x3c9f84
00000000003c9c3c	mov	w0, #0x38
00000000003c9c40	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9c44	mov	x19, x0
00000000003c9c48	add	x2, sp, #0x30
00000000003c9c4c	mov	x1, x20
00000000003c9c50	bl	__ZN14MDLSketchFloatC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003c9c54	b	0x3c9f84
00000000003c9c58	mov	w0, #0x40
00000000003c9c5c	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9c60	mov	x19, x0
00000000003c9c64	add	x2, sp, #0x30
00000000003c9c68	mov	x1, x20
00000000003c9c6c	bl	__ZN13MDLSketchRectC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003c9c70	b	0x3c9f84
00000000003c9c74	mov	w0, #0x48
00000000003c9c78	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9c7c	mov	x19, x0
00000000003c9c80	add	x2, sp, #0x30
00000000003c9c84	mov	x1, x20
00000000003c9c88	bl	__ZN21MDLSketchCountedWordsC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003c9c8c	b	0x3c9f84
00000000003c9c90	mov	w0, #0x48
00000000003c9c94	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9c98	mov	x19, x0
00000000003c9c9c	add	x2, sp, #0x30
00000000003c9ca0	mov	x1, x20
00000000003c9ca4	bl	__ZN14MDLSketchWordsC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003c9ca8	b	0x3c9f84
00000000003c9cac	mov	w0, #0x48
00000000003c9cb0	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9cb4	mov	x19, x0
00000000003c9cb8	add	x2, sp, #0x30
00000000003c9cbc	mov	x1, x20
00000000003c9cc0	bl	__ZN12MDLSketchPtrC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003c9cc4	b	0x3c9f84
00000000003c9cc8	mov	w0, #0x38
00000000003c9ccc	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9cd0	mov	x19, x0
00000000003c9cd4	add	x2, sp, #0x30
00000000003c9cd8	mov	x1, x20
00000000003c9cdc	bl	__ZN17MDLSketchWordPairC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003c9ce0	b	0x3c9f84
00000000003c9ce4	mov	w0, #0x38
00000000003c9ce8	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9cec	mov	x19, x0
00000000003c9cf0	add	x2, sp, #0x30
00000000003c9cf4	mov	x1, x20
00000000003c9cf8	bl	__ZN14MDLSketchColorC1E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003c9cfc	b	0x3c9f84
00000000003c9d00	mov	w0, #0x30
00000000003c9d04	bl	0x889298 ; symbol stub for: __Znwm
00000000003c9d08	mov	x19, x0
00000000003c9d0c	adrp	x8, 1525 ; 0x9be000
00000000003c9d10	add	x8, x8, #0x908
00000000003c9d14	add	x8, x8, #0x10
00000000003c9d18	str	x8, [x0]
00000000003c9d1c	str	w20, [x0, #0x8]
00000000003c9d20	stp	xzr, xzr, [x0, #0x18]
00000000003c9d24	str	xzr, [x0, #0x10]
00000000003c9d28	str	wzr, [x0, #0x28]
; ... (truncated 262 instructions)
```

### `MDLSketchFile::MDLSketchFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, MDLReadESCMode)`

- **符号原名**：`__ZN13MDLSketchFileC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE14MDLReadESCMode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：246 行

```asm
00000000003ca144	sub	sp, sp, #0x180
00000000003ca148	stp	x28, x27, [sp, #0x120]
00000000003ca14c	stp	x26, x25, [sp, #0x130]
00000000003ca150	stp	x24, x23, [sp, #0x140]
00000000003ca154	stp	x22, x21, [sp, #0x150]
00000000003ca158	stp	x20, x19, [sp, #0x160]
00000000003ca15c	stp	x29, x30, [sp, #0x170]
00000000003ca160	add	x29, sp, #0x170
00000000003ca164	mov	x21, x1
00000000003ca168	mov	x19, x0
00000000003ca16c	adrp	x8, 1498 ; 0x9a4000
00000000003ca170	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003ca174	ldr	x8, [x8]
00000000003ca178	stur	x8, [x29, #-0x58]
00000000003ca17c	str	wzr, [x0, #0x8]
00000000003ca180	mov	x20, x0
00000000003ca184	str	xzr, [x20, #0x10]!
00000000003ca188	stp	xzr, xzr, [x0, #0x18]
00000000003ca18c	adrp	x8, 1533 ; 0x9c7000
00000000003ca190	add	x8, x8, #0xe80
00000000003ca194	add	x8, x8, #0x10
00000000003ca198	str	x8, [x0]
00000000003ca19c	stp	wzr, w2, [x0, #0x28]
00000000003ca1a0	str	wzr, [x0, #0x30]
00000000003ca1a4	strh	wzr, [x0, #0x34]
00000000003ca1a8	add	x8, sp, #0x90
00000000003ca1ac	mov	x0, x1
00000000003ca1b0	bl	0x888e3c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5tellgEv
00000000003ca1b4	ldr	x25, [sp, #0x110]
00000000003ca1b8	mov	x0, x21
00000000003ca1bc	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000003ca1c0	mov	x23, x0
00000000003ca1c4	mov	x0, x21
00000000003ca1c8	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000003ca1cc	mov	x22, x0
00000000003ca1d0	mov	x0, x21
00000000003ca1d4	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000003ca1d8	mov	x24, x0
00000000003ca1dc	sxtw	x8, w25
00000000003ca1e0	movi.2d	v0, #0000000000000000
00000000003ca1e4	stp	q0, q0, [sp, #0x60]
00000000003ca1e8	stp	q0, q0, [sp, #0x40]
00000000003ca1ec	stp	q0, q0, [sp, #0x20]
00000000003ca1f0	stp	q0, q0, [sp]
00000000003ca1f4	str	x8, [sp, #0x80]
00000000003ca1f8	mov	x1, sp
00000000003ca1fc	mov	x0, x21
00000000003ca200	bl	0x888e24 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgENS_4fposI11__mbstate_tEE
00000000003ca204	cmn	w23, #0x1
00000000003ca208	b.eq	0x3ca410
00000000003ca20c	cmn	w22, #0x1
00000000003ca210	b.eq	0x3ca410
00000000003ca214	cmn	w24, #0x1
00000000003ca218	b.eq	0x3ca410
00000000003ca21c	mov	w8, #0x2
00000000003ca220	cmp	w23, #0x24
00000000003ca224	b.eq	0x3ca250
00000000003ca228	cmp	w22, #0x24
00000000003ca22c	b.eq	0x3ca250
00000000003ca230	cmp	w24, #0x24
00000000003ca234	b.eq	0x3ca250
00000000003ca238	cbz	w24, 0x3ca24c
00000000003ca23c	cmp	w22, #0x0
00000000003ca240	cset	w8, ne
00000000003ca244	lsl	w8, w8, #1
00000000003ca248	b	0x3ca250
00000000003ca24c	mov	w8, #0x1
00000000003ca250	adrp	x9, 1564 ; 0x9e6000
00000000003ca254	str	w8, [x9, #0x708]
00000000003ca258	adrp	x24, 1574 ; 0x9f0000
00000000003ca25c	str	xzr, [x24, #0xb0]
00000000003ca260	ldr	x8, [x21]
00000000003ca264	ldur	x8, [x8, #-0x18]
00000000003ca268	add	x8, x21, x8
00000000003ca26c	ldrb	w8, [x8, #0x20]
00000000003ca270	tbnz	w8, #0x1, 0x3ca35c
00000000003ca274	mov	w27, #0x0
00000000003ca278	add	x22, x19, #0x20
00000000003ca27c	mov	x25, #0x7ffffffffffffff8
00000000003ca280	mov	x26, #0x1fffffffffffffff
00000000003ca284	mov	x0, x19
00000000003ca288	mov	x1, x21
00000000003ca28c	mov	w2, #0x1
00000000003ca290	mov	w3, #0x0
00000000003ca294	bl	__ZN13MDLSketchFile9ReadAnObjERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEbb
00000000003ca298	mov	x23, x0
00000000003ca29c	cbz	x0, 0x3ca35c
00000000003ca2a0	ldp	x8, x9, [x19, #0x18]
00000000003ca2a4	cmp	x8, x9
00000000003ca2a8	b.eq	0x3ca2b8
00000000003ca2ac	str	x23, [x8], #0x8
00000000003ca2b0	str	x8, [x19, #0x18]
00000000003ca2b4	b	0x3ca33c
00000000003ca2b8	ldr	x9, [x20]
00000000003ca2bc	sub	x8, x8, x9
00000000003ca2c0	asr	x27, x8, #3
00000000003ca2c4	add	x9, x27, #0x1
00000000003ca2c8	lsr	x10, x9, #61
00000000003ca2cc	cbnz	x10, 0x3ca44c
00000000003ca2d0	asr	x10, x8, #2
00000000003ca2d4	cmp	x10, x9
00000000003ca2d8	csel	x9, x10, x9, hi
00000000003ca2dc	cmp	x8, x25
00000000003ca2e0	csel	x1, x9, x26, lo
00000000003ca2e4	cbz	x1, 0x3ca2f4
00000000003ca2e8	mov	x0, x22
00000000003ca2ec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP12MDLSketchObjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003ca2f0	b	0x3ca2f8
00000000003ca2f4	mov	x0, #0x0
00000000003ca2f8	add	x9, x0, x27, lsl #3
00000000003ca2fc	mov	x10, x9
00000000003ca300	str	x23, [x10], #0x8
00000000003ca304	ldp	x11, x8, [x19, #0x10]
00000000003ca308	cmp	x8, x11
00000000003ca30c	b.eq	0x3ca324
00000000003ca310	ldr	x12, [x8, #-0x8]!
00000000003ca314	str	x12, [x9, #-0x8]!
00000000003ca318	cmp	x8, x11
00000000003ca31c	b.ne	0x3ca310
00000000003ca320	ldr	x8, [x20]
00000000003ca324	add	x11, x0, x1, lsl #3
00000000003ca328	stp	x9, x10, [x19, #0x10]
00000000003ca32c	str	x11, [x19, #0x20]
00000000003ca330	cbz	x8, 0x3ca33c
00000000003ca334	mov	x0, x8
00000000003ca338	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca33c	ldr	w8, [x23, #0x8]
00000000003ca340	cmp	w8, #0x0
00000000003ca344	cset	w27, eq
00000000003ca348	ldr	x8, [x21]
00000000003ca34c	ldur	x8, [x8, #-0x18]
00000000003ca350	add	x8, x21, x8
00000000003ca354	ldrb	w8, [x8, #0x20]
00000000003ca358	tbz	w8, #0x1, 0x3ca284
00000000003ca35c	ldr	x8, [x24, #0xb0]
00000000003ca360	cbz	x8, 0x3ca410
00000000003ca364	mov	x0, x19
00000000003ca368	ldr	x10, [x0, #0x20]!
00000000003ca36c	ldur	x9, [x0, #-0x8]
00000000003ca370	cmp	x9, x10
00000000003ca374	b.eq	0x3ca384
00000000003ca378	str	x8, [x9], #0x8
00000000003ca37c	str	x9, [x19, #0x18]
00000000003ca380	b	0x3ca40c
00000000003ca384	ldr	x10, [x20]
00000000003ca388	sub	x9, x9, x10
00000000003ca38c	asr	x21, x9, #3
00000000003ca390	add	x10, x21, #0x1
00000000003ca394	lsr	x11, x10, #61
00000000003ca398	cbnz	x11, 0x3ca45c
00000000003ca39c	asr	x11, x9, #2
00000000003ca3a0	cmp	x11, x10
00000000003ca3a4	csel	x10, x11, x10, hi
00000000003ca3a8	mov	x11, #0x7ffffffffffffff8
00000000003ca3ac	mov	x12, #0x1fffffffffffffff
00000000003ca3b0	cmp	x9, x11
00000000003ca3b4	csel	x1, x10, x12, lo
00000000003ca3b8	cbz	x1, 0x3ca3c8
00000000003ca3bc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP12MDLSketchObjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003ca3c0	ldr	x8, [x24, #0xb0]
00000000003ca3c4	b	0x3ca3cc
00000000003ca3c8	mov	x0, #0x0
00000000003ca3cc	add	x10, x0, x21, lsl #3
00000000003ca3d0	add	x9, x0, x1, lsl #3
00000000003ca3d4	mov	x11, x10
00000000003ca3d8	str	x8, [x11], #0x8
00000000003ca3dc	ldp	x8, x0, [x19, #0x10]
00000000003ca3e0	cmp	x0, x8
00000000003ca3e4	b.eq	0x3ca3fc
00000000003ca3e8	ldr	x12, [x0, #-0x8]!
00000000003ca3ec	str	x12, [x10, #-0x8]!
00000000003ca3f0	cmp	x0, x8
00000000003ca3f4	b.ne	0x3ca3e8
00000000003ca3f8	ldr	x0, [x20]
00000000003ca3fc	stp	x10, x11, [x19, #0x10]
00000000003ca400	str	x9, [x19, #0x20]
00000000003ca404	cbz	x0, 0x3ca40c
00000000003ca408	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca40c	str	xzr, [x24, #0xb0]
00000000003ca410	ldur	x8, [x29, #-0x58]
00000000003ca414	adrp	x9, 1498 ; 0x9a4000
00000000003ca418	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003ca41c	ldr	x9, [x9]
00000000003ca420	cmp	x9, x8
00000000003ca424	b.ne	0x3ca458
00000000003ca428	mov	x0, x19
00000000003ca42c	ldp	x29, x30, [sp, #0x170]
00000000003ca430	ldp	x20, x19, [sp, #0x160]
00000000003ca434	ldp	x22, x21, [sp, #0x150]
00000000003ca438	ldp	x24, x23, [sp, #0x140]
00000000003ca43c	ldp	x26, x25, [sp, #0x130]
00000000003ca440	ldp	x28, x27, [sp, #0x120]
00000000003ca444	add	sp, sp, #0x180
00000000003ca448	ret
00000000003ca44c	mov	x0, x20
00000000003ca450	bl	__ZNKSt3__16vectorIP12MDLSketchObjNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003ca454	b	0x3ca500
00000000003ca458	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003ca45c	mov	x0, x20
00000000003ca460	bl	__ZNKSt3__16vectorIP12MDLSketchObjNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003ca464	b	0x3ca500
00000000003ca468	b	0x3ca480
00000000003ca46c	b	0x3ca480
00000000003ca470	b	0x3ca480
00000000003ca474	b	0x3ca480
00000000003ca478	b	0x3ca480
00000000003ca47c	b	0x3ca480
00000000003ca480	mov	x21, x0
00000000003ca484	mov	x0, x19
00000000003ca488	bl	__ZN12MDLSketchObjD2Ev
00000000003ca48c	mov	x0, x21
00000000003ca490	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000003ca494	mov	x21, x0
00000000003ca498	cmp	w1, #0x1
00000000003ca49c	b.ne	0x3ca484
00000000003ca4a0	mov	x0, x21
00000000003ca4a4	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000003ca4a8	tbz	w27, #0x0, 0x3ca4fc
00000000003ca4ac	ldr	x8, [x0]
00000000003ca4b0	ldr	x8, [x8, #0x10]
00000000003ca4b4	blr	x8
00000000003ca4b8	mov	x1, x0
00000000003ca4bc	add	x0, sp, #0x90
00000000003ca4c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ca4c4	adrp	x1, 1374 ; 0x928000
00000000003ca4c8	add	x1, x1, #0x447 ; literal pool for: "end of file"
00000000003ca4cc	add	x0, sp, #0x90
00000000003ca4d0	mov	x2, #0x0
00000000003ca4d4	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findB8ue170006EPKcm
00000000003ca4d8	mov	x21, x0
00000000003ca4dc	ldrsb	w8, [sp, #0xa7]
00000000003ca4e0	tbz	w8, #0x1f, 0x3ca4ec
00000000003ca4e4	ldr	x0, [sp, #0x90]
00000000003ca4e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca4ec	cmn	x21, #0x1
00000000003ca4f0	b.eq	0x3ca4fc
00000000003ca4f4	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000003ca4f8	b	0x3ca35c
00000000003ca4fc	bl	0x889328 ; symbol stub for: ___cxa_rethrow
00000000003ca500	brk	#0x1
00000000003ca504	b	0x3ca480
00000000003ca508	b	0x3ca50c
00000000003ca50c	mov	x21, x0
00000000003ca510	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000003ca514	b	0x3ca484
00000000003ca518	bl	___clang_call_terminate
```

### `MDLSketchFile::str(MDLSketchFormat) const`

- **符号原名**：`__ZNK13MDLSketchFile3strE15MDLSketchFormat`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
0000000000758ca8	sub	sp, sp, #0xc0
0000000000758cac	stp	x26, x25, [sp, #0x70]
0000000000758cb0	stp	x24, x23, [sp, #0x80]
0000000000758cb4	stp	x22, x21, [sp, #0x90]
0000000000758cb8	stp	x20, x19, [sp, #0xa0]
0000000000758cbc	stp	x29, x30, [sp, #0xb0]
0000000000758cc0	add	x29, sp, #0xb0
0000000000758cc4	mov	x19, x8
0000000000758cc8	stp	xzr, xzr, [x8]
0000000000758ccc	str	xzr, [x8, #0x10]
0000000000758cd0	ldp	x24, x8, [x0, #0x10]
0000000000758cd4	cmp	x24, x8
0000000000758cd8	b.eq	0x758e30
0000000000758cdc	mov	x20, x1
0000000000758ce0	mov	x21, x0
0000000000758ce4	add	x25, sp, #0x50
0000000000758ce8	adrp	x22, 445 ; 0x915000
0000000000758cec	add	x22, x22, #0x2f9 ; literal pool for: ""
0000000000758cf0	add	x26, sp, #0x20
0000000000758cf4	cmp	w20, #0x2
0000000000758cf8	b.ne	0x758d50
0000000000758cfc	ldr	x8, [x24]
0000000000758d00	ldr	w8, [x8, #0x8]
0000000000758d04	cmp	w8, #0x14
0000000000758d08	b.ne	0x758d44
0000000000758d0c	add	x8, sp, #0x50
0000000000758d10	bl	__Z10GetTextEOLv
0000000000758d14	ldrb	w8, [sp, #0x67]
0000000000758d18	sxtb	w9, w8
0000000000758d1c	ldp	x10, x11, [sp, #0x50]
0000000000758d20	cmp	w9, #0x0
0000000000758d24	csel	x1, x10, x25, lt
0000000000758d28	csel	x2, x11, x8, lt
0000000000758d2c	mov	x0, x19
0000000000758d30	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000758d34	ldrsb	w8, [sp, #0x67]
0000000000758d38	tbz	w8, #0x1f, 0x758d44
0000000000758d3c	ldr	x0, [sp, #0x50]
0000000000758d40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758d44	add	x8, sp, #0x38
0000000000758d48	bl	__Z10GetTextEOLv
0000000000758d4c	b	0x758d5c
0000000000758d50	add	x0, sp, #0x38
0000000000758d54	mov	x1, x22
0000000000758d58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000758d5c	ldr	x23, [x24]
0000000000758d60	add	x0, sp, #0x8
0000000000758d64	mov	x1, x22
0000000000758d68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000758d6c	ldr	x8, [x23]
0000000000758d70	ldr	x9, [x8, #0x10]
0000000000758d74	add	x8, sp, #0x20
0000000000758d78	add	x2, sp, #0x8
0000000000758d7c	mov	x0, x23
0000000000758d80	mov	x1, x20
0000000000758d84	blr	x9
0000000000758d88	ldrb	w8, [sp, #0x37]
0000000000758d8c	sxtb	w9, w8
0000000000758d90	ldp	x10, x11, [sp, #0x20]
0000000000758d94	cmp	w9, #0x0
0000000000758d98	csel	x1, x10, x26, lt
0000000000758d9c	csel	x2, x11, x8, lt
0000000000758da0	add	x0, sp, #0x38
0000000000758da4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000758da8	ldr	q0, [x0]
0000000000758dac	ldr	x8, [x0, #0x10]
0000000000758db0	str	x8, [sp, #0x60]
0000000000758db4	str	q0, [sp, #0x50]
0000000000758db8	stp	xzr, xzr, [x0, #0x8]
0000000000758dbc	str	xzr, [x0]
0000000000758dc0	ldrb	w8, [sp, #0x67]
0000000000758dc4	sxtb	w9, w8
0000000000758dc8	ldp	x10, x11, [sp, #0x50]
0000000000758dcc	cmp	w9, #0x0
0000000000758dd0	csel	x1, x10, x25, lt
0000000000758dd4	csel	x2, x11, x8, lt
0000000000758dd8	mov	x0, x19
0000000000758ddc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000758de0	ldrsb	w8, [sp, #0x67]
0000000000758de4	tbz	w8, #0x1f, 0x758df0
0000000000758de8	ldr	x0, [sp, #0x50]
0000000000758dec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758df0	ldrsb	w8, [sp, #0x37]
0000000000758df4	tbz	w8, #0x1f, 0x758e00
0000000000758df8	ldr	x0, [sp, #0x20]
0000000000758dfc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758e00	ldrsb	w8, [sp, #0x1f]
0000000000758e04	tbz	w8, #0x1f, 0x758e10
0000000000758e08	ldr	x0, [sp, #0x8]
0000000000758e0c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758e10	ldrsb	w8, [sp, #0x4f]
0000000000758e14	tbz	w8, #0x1f, 0x758e20
0000000000758e18	ldr	x0, [sp, #0x38]
0000000000758e1c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758e20	add	x24, x24, #0x8
0000000000758e24	ldr	x8, [x21, #0x18]
0000000000758e28	cmp	x24, x8
0000000000758e2c	b.ne	0x758cf4
0000000000758e30	ldp	x29, x30, [sp, #0xb0]
0000000000758e34	ldp	x20, x19, [sp, #0xa0]
0000000000758e38	ldp	x22, x21, [sp, #0x90]
0000000000758e3c	ldp	x24, x23, [sp, #0x80]
0000000000758e40	ldp	x26, x25, [sp, #0x70]
0000000000758e44	add	sp, sp, #0xc0
0000000000758e48	ret
0000000000758e4c	mov	x20, x0
0000000000758e50	ldrsb	w8, [sp, #0x67]
0000000000758e54	tbz	w8, #0x1f, 0x758ec8
0000000000758e58	ldr	x0, [sp, #0x50]
0000000000758e5c	b	0x758ebc
0000000000758e60	b	0x758ec4
0000000000758e64	mov	x20, x0
0000000000758e68	ldrsb	w8, [sp, #0x67]
0000000000758e6c	tbz	w8, #0x1f, 0x758e80
0000000000758e70	ldr	x0, [sp, #0x50]
0000000000758e74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758e78	b	0x758e80
0000000000758e7c	mov	x20, x0
0000000000758e80	ldrsb	w8, [sp, #0x37]
0000000000758e84	tbz	w8, #0x1f, 0x758e98
0000000000758e88	ldr	x0, [sp, #0x20]
0000000000758e8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758e90	b	0x758e98
0000000000758e94	mov	x20, x0
0000000000758e98	ldrsb	w8, [sp, #0x1f]
0000000000758e9c	tbz	w8, #0x1f, 0x758eb0
0000000000758ea0	ldr	x0, [sp, #0x8]
0000000000758ea4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758ea8	b	0x758eb0
0000000000758eac	mov	x20, x0
0000000000758eb0	ldrsb	w8, [sp, #0x4f]
0000000000758eb4	tbz	w8, #0x1f, 0x758ec8
0000000000758eb8	ldr	x0, [sp, #0x38]
0000000000758ebc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758ec0	b	0x758ec8
0000000000758ec4	mov	x20, x0
0000000000758ec8	ldrsb	w8, [x19, #0x17]
0000000000758ecc	tbz	w8, #0x1f, 0x758ed8
0000000000758ed0	ldr	x0, [x19]
0000000000758ed4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758ed8	mov	x0, x20
0000000000758edc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFile::ReadSubObjs(std::__1::basic_istream<char, std::__1::char_traits<char>>&, MDLSketchObj*, bool)`

- **符号原名**：`__ZN13MDLSketchFile11ReadSubObjsERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEP12MDLSketchObjb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000003c9804	stp	x28, x27, [sp, #-0x60]!
00000000003c9808	stp	x26, x25, [sp, #0x10]
00000000003c980c	stp	x24, x23, [sp, #0x20]
00000000003c9810	stp	x22, x21, [sp, #0x30]
00000000003c9814	stp	x20, x19, [sp, #0x40]
00000000003c9818	stp	x29, x30, [sp, #0x50]
00000000003c981c	add	x29, sp, #0x50
00000000003c9820	mov	x19, x3
00000000003c9824	mov	x20, x2
00000000003c9828	mov	x21, x1
00000000003c982c	mov	x23, x0
00000000003c9830	add	x22, x2, #0x10
00000000003c9834	add	x24, x2, #0x20
00000000003c9838	mov	x26, #0x7ffffffffffffff8
00000000003c983c	mov	x27, #0x1fffffffffffffff
00000000003c9840	ldr	x8, [x21]
00000000003c9844	ldur	x8, [x8, #-0x18]
00000000003c9848	add	x8, x21, x8
00000000003c984c	ldrb	w8, [x8, #0x20]
00000000003c9850	tbnz	w8, #0x1, 0x3c9920
00000000003c9854	ldr	w8, [x20, #0x8]
00000000003c9858	cmp	w8, #0x13
00000000003c985c	cset	w3, eq
00000000003c9860	mov	x0, x23
00000000003c9864	mov	x1, x21
00000000003c9868	mov	x2, x19
00000000003c986c	bl	__ZN13MDLSketchFile9ReadAnObjERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEbb
00000000003c9870	cbz	x0, 0x3c9920
00000000003c9874	mov	x25, x0
00000000003c9878	ldp	x8, x9, [x20, #0x18]
00000000003c987c	cmp	x8, x9
00000000003c9880	b.eq	0x3c9890
00000000003c9884	str	x25, [x8], #0x8
00000000003c9888	str	x8, [x20, #0x18]
00000000003c988c	b	0x3c9914
00000000003c9890	ldr	x9, [x22]
00000000003c9894	sub	x8, x8, x9
00000000003c9898	asr	x28, x8, #3
00000000003c989c	add	x9, x28, #0x1
00000000003c98a0	lsr	x10, x9, #61
00000000003c98a4	cbnz	x10, 0x3c993c
00000000003c98a8	asr	x10, x8, #2
00000000003c98ac	cmp	x10, x9
00000000003c98b0	csel	x9, x10, x9, hi
00000000003c98b4	cmp	x8, x26
00000000003c98b8	csel	x1, x9, x27, lo
00000000003c98bc	cbz	x1, 0x3c98cc
00000000003c98c0	mov	x0, x24
00000000003c98c4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP12MDLSketchObjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003c98c8	b	0x3c98d0
00000000003c98cc	mov	x0, #0x0
00000000003c98d0	add	x9, x0, x28, lsl #3
00000000003c98d4	mov	x10, x9
00000000003c98d8	str	x25, [x10], #0x8
00000000003c98dc	ldp	x11, x8, [x20, #0x10]
00000000003c98e0	cmp	x8, x11
00000000003c98e4	b.eq	0x3c98fc
00000000003c98e8	ldr	x12, [x8, #-0x8]!
00000000003c98ec	str	x12, [x9, #-0x8]!
00000000003c98f0	cmp	x8, x11
00000000003c98f4	b.ne	0x3c98e8
00000000003c98f8	ldr	x8, [x22]
00000000003c98fc	add	x11, x0, x1, lsl #3
00000000003c9900	stp	x9, x10, [x20, #0x10]
00000000003c9904	str	x11, [x20, #0x20]
00000000003c9908	cbz	x8, 0x3c9914
00000000003c990c	mov	x0, x8
00000000003c9910	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c9914	ldr	w8, [x25, #0x8]
00000000003c9918	cmp	w8, #0x14
00000000003c991c	b.ne	0x3c9840
00000000003c9920	ldp	x29, x30, [sp, #0x50]
00000000003c9924	ldp	x20, x19, [sp, #0x40]
00000000003c9928	ldp	x22, x21, [sp, #0x30]
00000000003c992c	ldp	x24, x23, [sp, #0x20]
00000000003c9930	ldp	x26, x25, [sp, #0x10]
00000000003c9934	ldp	x28, x27, [sp], #0x60
00000000003c9938	ret
00000000003c993c	mov	x0, x22
00000000003c9940	bl	__ZNKSt3__16vectorIP12MDLSketchObjNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `MDLSketchFile::MDLSketchFile(CDXObject const*, MDLWriteESCMode, bool)`

- **符号原名**：`__ZN13MDLSketchFileC2EPK9CDXObject15MDLWriteESCModeb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000075208c	sub	sp, sp, #0x1c0
0000000000752090	stp	x28, x27, [sp, #0x190]
0000000000752094	stp	x20, x19, [sp, #0x1a0]
0000000000752098	stp	x29, x30, [sp, #0x1b0]
000000000075209c	add	x29, sp, #0x1b0
00000000007520a0	mov	x19, x0
00000000007520a4	str	wzr, [x0, #0x8]
00000000007520a8	stp	xzr, xzr, [x0, #0x10]
00000000007520ac	adrp	x8, 629 ; 0x9c7000
00000000007520b0	add	x8, x8, #0xe80
00000000007520b4	stp	xzr, xzr, [x0, #0x20]
00000000007520b8	add	x8, x8, #0x10
00000000007520bc	str	x8, [x0]
00000000007520c0	str	w2, [x0, #0x30]
00000000007520c4	strb	w3, [x0, #0x34]
00000000007520c8	strb	wzr, [x0, #0x35]
00000000007520cc	add	x0, sp, #0x8
00000000007520d0	mov	x2, x19
00000000007520d4	bl	__ZN11CDXToSketchC2EPK9CDXObjectP13MDLSketchFile
00000000007520d8	add	x0, sp, #0x8
00000000007520dc	bl	__ZN11CDXToSketchD2Ev
00000000007520e0	mov	x0, x19
00000000007520e4	ldp	x29, x30, [sp, #0x1b0]
00000000007520e8	ldp	x20, x19, [sp, #0x1a0]
00000000007520ec	ldp	x28, x27, [sp, #0x190]
00000000007520f0	add	sp, sp, #0x1c0
00000000007520f4	ret
00000000007520f8	mov	x20, x0
00000000007520fc	mov	x0, x19
0000000000752100	bl	__ZN12MDLSketchObjD2Ev
0000000000752104	mov	x0, x20
0000000000752108	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFile::operator CDXObject*() const`

- **符号原名**：`__ZNK13MDLSketchFilecvP9CDXObjectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003c8e58	sub	sp, sp, #0x1a0
00000000003c8e5c	stp	x20, x19, [sp, #0x180]
00000000003c8e60	stp	x29, x30, [sp, #0x190]
00000000003c8e64	add	x29, sp, #0x190
00000000003c8e68	mov	x1, x0
00000000003c8e6c	mov	x0, sp
00000000003c8e70	bl	__ZN11SketchToCDXC2EPK13MDLSketchFile
00000000003c8e74	ldr	x19, [sp, #0x8]
00000000003c8e78	mov	x0, sp
00000000003c8e7c	bl	__ZN11SketchToCDXD2Ev
00000000003c8e80	mov	x0, x19
00000000003c8e84	ldp	x29, x30, [sp, #0x190]
00000000003c8e88	ldp	x20, x19, [sp, #0x180]
00000000003c8e8c	add	sp, sp, #0x1a0
00000000003c8e90	ret
```

### `MDLSketchFile::GetForceChiralFlag() const`

- **符号原名**：`__ZNK13MDLSketchFile18GetForceChiralFlagEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000751ea4	ldrb	w8, [x0, #0x35]
0000000000751ea8	cbz	w8, 0x751ebc
0000000000751eac	ldrb	w8, [x0, #0x34]
0000000000751eb0	cmp	w8, #0x0
0000000000751eb4	cset	w0, ne
0000000000751eb8	ret
0000000000751ebc	mov	w0, #0x0
0000000000751ec0	ret
```

### `MDLSketchFile::~MDLSketchFile()`

- **符号原名**：`__ZN13MDLSketchFileD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003ca524	stp	x29, x30, [sp, #-0x10]!
00000000003ca528	mov	x29, sp
00000000003ca52c	bl	__ZN12MDLSketchObjD2Ev
00000000003ca530	ldp	x29, x30, [sp], #0x10
00000000003ca534	b	0x889280 ; symbol stub for: __ZdlPv
```


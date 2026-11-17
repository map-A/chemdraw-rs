# 类反汇编规范：`CDXFontTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXFontTable::push_back(CDXFontTableEntry const&)` | 5 | Medium |
| `CDXFontTable::push_back(CDXFontTableEntry const&)` | 5 | Medium |
| `CDXFontTable::Read(CDXDataSource&, unsigned long)` | 143 | Complex |
| `CDXFontTable::Write(CDXDataSink&) const` | 178 | Complex |
| `CDXFontTable::XMLWrite(XMLDataSink&) const` | 71 | Complex |
| `CDXFontTable::LookupFont(int) const` | 37 | Complex |
| `CDXFontTable::EncodingForFontID(int) const` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXFontTable::Write(CDXDataSink&) const`

- **符号原名**：`__ZNK12CDXFontTable5WriteER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：178 行

```asm
0000000000365dbc	sub	sp, sp, #0x90
0000000000365dc0	stp	x24, x23, [sp, #0x50]
0000000000365dc4	stp	x22, x21, [sp, #0x60]
0000000000365dc8	stp	x20, x19, [sp, #0x70]
0000000000365dcc	stp	x29, x30, [sp, #0x80]
0000000000365dd0	add	x29, sp, #0x80
0000000000365dd4	mov	x19, x1
0000000000365dd8	mov	x20, x0
0000000000365ddc	mov	x0, x1
0000000000365de0	mov	w1, #0x100
0000000000365de4	bl	__ZN11CDXDataSink3PutEt
0000000000365de8	stp	xzr, xzr, [sp, #0x38]
0000000000365dec	str	xzr, [sp, #0x48]
0000000000365df0	ldp	x8, x21, [x20]
0000000000365df4	cmp	x8, x21
0000000000365df8	b.eq	0x365f54
0000000000365dfc	add	x9, sp, #0x18
0000000000365e00	add	x20, x9, #0x8
0000000000365e04	add	x22, x8, #0x8
0000000000365e08	mov	x23, x22
0000000000365e0c	ldr	x8, [x23, #-0x8]!
0000000000365e10	str	x8, [sp, #0x18]
0000000000365e14	ldrsb	w8, [x23, #0x1f]
0000000000365e18	tbnz	w8, #0x1f, 0x365e30
0000000000365e1c	ldr	q0, [x22]
0000000000365e20	ldr	x8, [x22, #0x10]
0000000000365e24	str	x8, [x20, #0x10]
0000000000365e28	str	q0, [x20]
0000000000365e2c	b	0x365e3c
0000000000365e30	ldp	x1, x2, [x22]
0000000000365e34	mov	x0, x20
0000000000365e38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000365e3c	mov	x8, sp
0000000000365e40	mov	x0, x20
0000000000365e44	mov	x1, x20
0000000000365e48	mov	w2, #0x0
0000000000365e4c	bl	__Z15StringToUnicodeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_10CDXCharSet
0000000000365e50	ldrsb	w8, [sp, #0x37]
0000000000365e54	tbz	w8, #0x1f, 0x365e60
0000000000365e58	ldr	x0, [sp, #0x20]
0000000000365e5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000365e60	ldr	q0, [sp]
0000000000365e64	str	q0, [x20]
0000000000365e68	ldr	x8, [sp, #0x10]
0000000000365e6c	str	x8, [x20, #0x10]
0000000000365e70	ldr	w2, [sp, #0x1c]
0000000000365e74	mov	x8, sp
0000000000365e78	mov	x0, x20
0000000000365e7c	mov	w1, #0xfde9
0000000000365e80	bl	__Z15TranscodeStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE10CDXCharSetS8_
0000000000365e84	ldrsb	w8, [sp, #0x37]
0000000000365e88	tbz	w8, #0x1f, 0x365e94
0000000000365e8c	ldr	x0, [sp, #0x20]
0000000000365e90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000365e94	ldr	q0, [sp]
0000000000365e98	str	q0, [x20]
0000000000365e9c	ldr	x8, [sp, #0x10]
0000000000365ea0	str	x8, [x20, #0x10]
0000000000365ea4	ldp	x24, x8, [sp, #0x40]
0000000000365ea8	cmp	x24, x8
0000000000365eac	b.eq	0x365ed8
0000000000365eb0	ldr	x8, [sp, #0x18]
0000000000365eb4	mov	x0, x24
0000000000365eb8	str	x8, [x0], #0x8
0000000000365ebc	ldrsb	w8, [sp, #0x37]
0000000000365ec0	tbnz	w8, #0x1f, 0x365ee8
0000000000365ec4	ldr	q0, [x20]
0000000000365ec8	ldr	x8, [x20, #0x10]
0000000000365ecc	str	x8, [x0, #0x10]
0000000000365ed0	str	q0, [x0]
0000000000365ed4	b	0x365ef0
0000000000365ed8	add	x0, sp, #0x38
0000000000365edc	add	x1, sp, #0x18
0000000000365ee0	bl	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000365ee4	b	0x365ef8
0000000000365ee8	ldp	x1, x2, [sp, #0x20]
0000000000365eec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000365ef0	add	x8, x24, #0x20
0000000000365ef4	str	x8, [sp, #0x40]
0000000000365ef8	ldrsb	w8, [sp, #0x37]
0000000000365efc	tbz	w8, #0x1f, 0x365f08
0000000000365f00	ldr	x0, [sp, #0x20]
0000000000365f04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000365f08	add	x22, x22, #0x20
0000000000365f0c	add	x8, x23, #0x20
0000000000365f10	cmp	x8, x21
0000000000365f14	b.ne	0x365e08
0000000000365f18	ldp	x9, x10, [sp, #0x38]
0000000000365f1c	cmp	x9, x10
0000000000365f20	b.eq	0x365f54
0000000000365f24	mov	w8, #0x4
0000000000365f28	ldrsb	w11, [x9, #0x1f]
0000000000365f2c	tbnz	w11, #0x1f, 0x365f38
0000000000365f30	and	x11, x11, #0xff
0000000000365f34	b	0x365f3c
0000000000365f38	ldr	x11, [x9, #0x10]
0000000000365f3c	add	x8, x8, x11
0000000000365f40	add	x8, x8, #0x6
0000000000365f44	add	x9, x9, #0x20
0000000000365f48	cmp	x9, x10
0000000000365f4c	b.ne	0x365f28
0000000000365f50	b	0x365f58
0000000000365f54	mov	w8, #0x4
0000000000365f58	and	w1, w8, #0xffff
0000000000365f5c	mov	x0, x19
0000000000365f60	bl	__ZN11CDXDataSink3PutEt
0000000000365f64	mov	x0, x19
0000000000365f68	mov	w1, #0x1
0000000000365f6c	bl	__ZN11CDXDataSink3PutEt
0000000000365f70	ldr	w8, [sp, #0x40]
0000000000365f74	ldr	w9, [sp, #0x38]
0000000000365f78	sub	w8, w8, w9
0000000000365f7c	ubfx	w1, w8, #5, #16
0000000000365f80	mov	x0, x19
0000000000365f84	bl	__ZN11CDXDataSink3PutEt
0000000000365f88	ldp	x8, x20, [sp, #0x38]
0000000000365f8c	cmp	x8, x20
0000000000365f90	b.eq	0x36600c
0000000000365f94	add	x21, x8, #0x8
0000000000365f98	mov	x22, x21
0000000000365f9c	ldrh	w1, [x22, #-0x8]!
0000000000365fa0	mov	x0, x19
0000000000365fa4	bl	__ZN11CDXDataSink3PutEt
0000000000365fa8	ldrh	w1, [x22, #0x4]
0000000000365fac	mov	x0, x19
0000000000365fb0	bl	__ZN11CDXDataSink3PutEt
0000000000365fb4	ldrsb	w8, [x22, #0x1f]
0000000000365fb8	tbnz	w8, #0x1f, 0x365fc4
0000000000365fbc	and	x8, x8, #0xff
0000000000365fc0	b	0x365fc8
0000000000365fc4	ldr	x8, [x21, #0x8]
0000000000365fc8	and	w1, w8, #0xffff
0000000000365fcc	mov	x0, x19
0000000000365fd0	bl	__ZN11CDXDataSink3PutEt
0000000000365fd4	ldrsb	w8, [x22, #0x1f]
0000000000365fd8	tbnz	w8, #0x1f, 0x365fe8
0000000000365fdc	and	x2, x8, #0xff
0000000000365fe0	mov	x1, x21
0000000000365fe4	b	0x365fec
0000000000365fe8	ldp	x1, x2, [x21]
0000000000365fec	ldr	x8, [x19]
0000000000365ff0	ldr	x8, [x8, #0x10]
0000000000365ff4	mov	x0, x19
0000000000365ff8	blr	x8
0000000000365ffc	add	x21, x21, #0x20
0000000000366000	add	x8, x22, #0x20
0000000000366004	cmp	x8, x20
0000000000366008	b.ne	0x365f98
000000000036600c	add	x8, sp, #0x38
0000000000366010	str	x8, [sp, #0x18]
0000000000366014	add	x0, sp, #0x18
0000000000366018	bl	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000036601c	ldp	x29, x30, [sp, #0x80]
0000000000366020	ldp	x20, x19, [sp, #0x70]
0000000000366024	ldp	x22, x21, [sp, #0x60]
0000000000366028	ldp	x24, x23, [sp, #0x50]
000000000036602c	add	sp, sp, #0x90
0000000000366030	ret
0000000000366034	b	0x366068
0000000000366038	mov	x19, x0
000000000036603c	str	x24, [sp, #0x40]
0000000000366040	b	0x366054
0000000000366044	b	0x366050
0000000000366048	b	0x366068
000000000036604c	b	0x366050
0000000000366050	mov	x19, x0
0000000000366054	ldrsb	w8, [sp, #0x37]
0000000000366058	tbz	w8, #0x1f, 0x36606c
000000000036605c	ldr	x0, [sp, #0x20]
0000000000366060	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000366064	b	0x36606c
0000000000366068	mov	x19, x0
000000000036606c	add	x8, sp, #0x38
0000000000366070	str	x8, [sp, #0x18]
0000000000366074	add	x0, sp, #0x18
0000000000366078	bl	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000036607c	mov	x0, x19
0000000000366080	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXFontTable::Read(CDXDataSource&, unsigned long)`

- **符号原名**：`__ZN12CDXFontTable4ReadER13CDXDataSourcem`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
0000000000364b94	sub	sp, sp, #0xb0
0000000000364b98	stp	x26, x25, [sp, #0x60]
0000000000364b9c	stp	x24, x23, [sp, #0x70]
0000000000364ba0	stp	x22, x21, [sp, #0x80]
0000000000364ba4	stp	x20, x19, [sp, #0x90]
0000000000364ba8	stp	x29, x30, [sp, #0xa0]
0000000000364bac	add	x29, sp, #0xa0
0000000000364bb0	cmp	x2, #0x3
0000000000364bb4	b.ls	0x364d2c
0000000000364bb8	mov	x19, x2
0000000000364bbc	mov	x20, x1
0000000000364bc0	mov	x21, x0
0000000000364bc4	mov	x0, x1
0000000000364bc8	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000364bcc	mov	x0, x20
0000000000364bd0	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000364bd4	cbz	w0, 0x364d04
0000000000364bd8	mov	x22, x0
0000000000364bdc	add	x8, sp, #0x40
0000000000364be0	orr	x25, x8, #0x4
0000000000364be4	add	x23, x8, #0x8
0000000000364be8	mov	w26, #0x4
0000000000364bec	strh	wzr, [sp, #0x40]
0000000000364bf0	stp	xzr, xzr, [x25, #0x8]
0000000000364bf4	str	xzr, [x25]
0000000000364bf8	str	wzr, [x25, #0x18]
0000000000364bfc	mov	x0, x20
0000000000364c00	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000364c04	strh	w0, [sp, #0x40]
0000000000364c08	mov	x0, x20
0000000000364c0c	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000364c10	str	w0, [sp, #0x44]
0000000000364c14	mov	x0, x20
0000000000364c18	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000364c1c	mov	x24, x0
0000000000364c20	mov	w1, w0
0000000000364c24	add	x8, sp, #0x20
0000000000364c28	mov	x0, x20
0000000000364c2c	bl	__ZN13CDXDataSource9GetStringEm
0000000000364c30	ldr	w1, [sp, #0x44]
0000000000364c34	add	x8, sp, #0x8
0000000000364c38	add	x0, sp, #0x20
0000000000364c3c	mov	w2, #0xfde9
0000000000364c40	bl	__Z15TranscodeStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE10CDXCharSetS8_
0000000000364c44	ldrsb	w8, [sp, #0x37]
0000000000364c48	tbz	w8, #0x1f, 0x364c54
0000000000364c4c	ldr	x0, [sp, #0x20]
0000000000364c50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000364c54	ldur	q0, [sp, #0x8]
0000000000364c58	str	q0, [sp, #0x20]
0000000000364c5c	ldr	x8, [sp, #0x18]
0000000000364c60	str	x8, [sp, #0x30]
0000000000364c64	add	x8, sp, #0x8
0000000000364c68	add	x0, sp, #0x20
0000000000364c6c	bl	__Z15UnicodeToStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000364c70	ldrsb	w8, [sp, #0x37]
0000000000364c74	tbz	w8, #0x1f, 0x364c80
0000000000364c78	ldr	x0, [sp, #0x20]
0000000000364c7c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000364c80	ldur	q0, [sp, #0x8]
0000000000364c84	str	q0, [sp, #0x20]
0000000000364c88	ldr	x8, [sp, #0x18]
0000000000364c8c	str	x8, [sp, #0x30]
0000000000364c90	add	x0, sp, #0x20
0000000000364c94	bl	__ZL25ConvertUnreadableFontNameRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000364c98	add	x1, sp, #0x20
0000000000364c9c	mov	x0, x23
0000000000364ca0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000364ca4	ldp	x8, x9, [x21, #0x8]
0000000000364ca8	cmp	x8, x9
0000000000364cac	b.eq	0x364cc0
0000000000364cb0	add	x1, sp, #0x40
0000000000364cb4	mov	x0, x21
0000000000364cb8	bl	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
0000000000364cbc	b	0x364ccc
0000000000364cc0	add	x1, sp, #0x40
0000000000364cc4	mov	x0, x21
0000000000364cc8	bl	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000364ccc	ldrsb	w8, [sp, #0x37]
0000000000364cd0	tbz	w8, #0x1f, 0x364cdc
0000000000364cd4	ldr	x0, [sp, #0x20]
0000000000364cd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000364cdc	ldrsb	w8, [sp, #0x5f]
0000000000364ce0	tbz	w8, #0x1f, 0x364cec
0000000000364ce4	ldr	x0, [sp, #0x48]
0000000000364ce8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000364cec	add	w8, w26, w24
0000000000364cf0	add	w26, w8, #0x6
0000000000364cf4	subs	w22, w22, #0x1
0000000000364cf8	b.ne	0x364bec
0000000000364cfc	sxtw	x8, w26
0000000000364d00	b	0x364d08
0000000000364d04	mov	w8, #0x4
0000000000364d08	cmp	x8, x19
0000000000364d0c	b.ne	0x364d48
0000000000364d10	ldp	x29, x30, [sp, #0xa0]
0000000000364d14	ldp	x20, x19, [sp, #0x90]
0000000000364d18	ldp	x22, x21, [sp, #0x80]
0000000000364d1c	ldp	x24, x23, [sp, #0x70]
0000000000364d20	ldp	x26, x25, [sp, #0x60]
0000000000364d24	add	sp, sp, #0xb0
0000000000364d28	ret
0000000000364d2c	mov	w0, #0x10
0000000000364d30	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000364d34	mov	x20, x0
0000000000364d38	adrp	x1, 1475 ; 0x927000
0000000000364d3c	add	x1, x1, #0x239 ; literal pool for: "Bad font table"
0000000000364d40	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000364d44	b	0x364d60
0000000000364d48	mov	w0, #0x10
0000000000364d4c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000364d50	mov	x20, x0
0000000000364d54	adrp	x1, 1475 ; 0x927000
0000000000364d58	add	x1, x1, #0x239 ; literal pool for: "Bad font table"
0000000000364d5c	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000364d60	adrp	x1, 1600 ; 0x9a4000
0000000000364d64	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000364d68	adrp	x2, 1600 ; 0x9a4000
0000000000364d6c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000364d70	mov	x0, x20
0000000000364d74	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000364d78	b	0x364d7c
0000000000364d7c	mov	x19, x0
0000000000364d80	mov	x0, x20
0000000000364d84	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000364d88	b	0x364dc8
0000000000364d8c	b	0x364da4
0000000000364d90	b	0x364da4
0000000000364d94	b	0x364d9c
0000000000364d98	b	0x364d9c
0000000000364d9c	mov	x19, x0
0000000000364da0	b	0x364db8
0000000000364da4	mov	x19, x0
0000000000364da8	ldrsb	w8, [sp, #0x37]
0000000000364dac	tbz	w8, #0x1f, 0x364db8
0000000000364db0	ldr	x0, [sp, #0x20]
0000000000364db4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000364db8	ldrsb	w8, [sp, #0x5f]
0000000000364dbc	tbz	w8, #0x1f, 0x364dc8
0000000000364dc0	ldr	x0, [sp, #0x48]
0000000000364dc4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000364dc8	mov	x0, x19
0000000000364dcc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXFontTable::XMLWrite(XMLDataSink&) const`

- **符号原名**：`__ZNK12CDXFontTable8XMLWriteER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000003662d4	sub	sp, sp, #0x50
00000000003662d8	stp	x22, x21, [sp, #0x20]
00000000003662dc	stp	x20, x19, [sp, #0x30]
00000000003662e0	stp	x29, x30, [sp, #0x40]
00000000003662e4	add	x29, sp, #0x40
00000000003662e8	mov	x19, x1
00000000003662ec	mov	x20, x0
00000000003662f0	ldr	x0, [x1]
00000000003662f4	adrp	x1, 1455 ; 0x915000
00000000003662f8	add	x1, x1, #0xe07 ; literal pool for: "<"
00000000003662fc	mov	w2, #0x1
0000000000366300	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000366304	adrp	x1, 1465 ; 0x91f000
0000000000366308	add	x1, x1, #0xcba ; literal pool for: "fonttable"
000000000036630c	mov	w2, #0x9
0000000000366310	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000366314	adrp	x1, 1455 ; 0x915000
0000000000366318	add	x1, x1, #0xe09 ; literal pool for: ">"
000000000036631c	mov	w2, #0x1
0000000000366320	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000366324	ldp	x21, x22, [x20]
0000000000366328	ldr	x20, [x19]
000000000036632c	stp	x20, xzr, [sp, #0x8]
0000000000366330	cmp	x21, x22
0000000000366334	b.eq	0x366354
0000000000366338	add	x0, sp, #0x8
000000000036633c	mov	x1, x21
0000000000366340	bl	__ZNSt3__116ostream_iteratorI17CDXFontTableEntrycNS_11char_traitsIcEEEaSB8ue170006ERKS1_
0000000000366344	add	x21, x21, #0x20
0000000000366348	cmp	x21, x22
000000000036634c	b.ne	0x366338
0000000000366350	ldr	x20, [x19]
0000000000366354	add	x19, sp, #0x8
0000000000366358	add	x8, sp, #0x8
000000000036635c	bl	__Z10GetTextEOLv
0000000000366360	ldrb	w8, [sp, #0x1f]
0000000000366364	sxtb	w9, w8
0000000000366368	ldp	x10, x11, [sp, #0x8]
000000000036636c	cmp	w9, #0x0
0000000000366370	csel	x1, x10, x19, lt
0000000000366374	csel	x2, x11, x8, lt
0000000000366378	mov	x0, x20
000000000036637c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000366380	adrp	x1, 1459 ; 0x919000
0000000000366384	add	x1, x1, #0x69f ; literal pool for: "</"
0000000000366388	mov	w2, #0x2
000000000036638c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000366390	adrp	x1, 1465 ; 0x91f000
0000000000366394	add	x1, x1, #0xcba ; literal pool for: "fonttable"
0000000000366398	mov	w2, #0x9
000000000036639c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003663a0	adrp	x1, 1455 ; 0x915000
00000000003663a4	add	x1, x1, #0xe09 ; literal pool for: ">"
00000000003663a8	mov	w2, #0x1
00000000003663ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003663b0	ldrsb	w8, [sp, #0x1f]
00000000003663b4	tbz	w8, #0x1f, 0x3663c0
00000000003663b8	ldr	x0, [sp, #0x8]
00000000003663bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003663c0	ldp	x29, x30, [sp, #0x40]
00000000003663c4	ldp	x20, x19, [sp, #0x30]
00000000003663c8	ldp	x22, x21, [sp, #0x20]
00000000003663cc	add	sp, sp, #0x50
00000000003663d0	ret
00000000003663d4	mov	x19, x0
00000000003663d8	ldrsb	w8, [sp, #0x1f]
00000000003663dc	tbz	w8, #0x1f, 0x3663e8
00000000003663e0	ldr	x0, [sp, #0x8]
00000000003663e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003663e8	mov	x0, x19
00000000003663ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXFontTable::LookupFont(int) const`

- **符号原名**：`__ZNK12CDXFontTable10LookupFontEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000003663f0	stp	x20, x19, [sp, #-0x20]!
00000000003663f4	stp	x29, x30, [sp, #0x10]
00000000003663f8	add	x29, sp, #0x10
00000000003663fc	mov	x8, x0
0000000000366400	ldr	x0, [x0]
0000000000366404	ldr	x8, [x8, #0x8]
0000000000366408	cmp	x0, x8
000000000036640c	b.eq	0x36642c
0000000000366410	ldrh	w9, [x0]
0000000000366414	cmp	w9, w1
0000000000366418	b.eq	0x36642c
000000000036641c	add	x0, x0, #0x20
0000000000366420	cmp	x0, x8
0000000000366424	b.ne	0x366410
0000000000366428	mov	x0, x8
000000000036642c	cmp	x0, x8
0000000000366430	b.eq	0x366440
0000000000366434	ldp	x29, x30, [sp, #0x10]
0000000000366438	ldp	x20, x19, [sp], #0x20
000000000036643c	ret
0000000000366440	mov	w0, #0x10
0000000000366444	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000366448	mov	x19, x0
000000000036644c	adrp	x1, 1473 ; 0x927000
0000000000366450	add	x1, x1, #0x250 ; literal pool for: "font not found in font table"
0000000000366454	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000366458	adrp	x1, 1598 ; 0x9a4000
000000000036645c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000366460	adrp	x2, 1598 ; 0x9a4000
0000000000366464	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000366468	mov	x0, x19
000000000036646c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000366470	mov	x20, x0
0000000000366474	mov	x0, x19
0000000000366478	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000036647c	mov	x0, x20
0000000000366480	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXFontTable::EncodingForFontID(int) const`

- **符号原名**：`__ZNK12CDXFontTable17EncodingForFontIDEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000366484	ldp	x8, x9, [x0]
0000000000366488	mov	x10, x8
000000000036648c	cmp	x8, x9
0000000000366490	b.eq	0x3664b0
0000000000366494	ldrh	w11, [x10]
0000000000366498	cmp	w11, w1
000000000036649c	b.eq	0x3664b0
00000000003664a0	add	x10, x10, #0x20
00000000003664a4	cmp	x10, x9
00000000003664a8	b.ne	0x366494
00000000003664ac	mov	x10, x9
00000000003664b0	cmp	x10, x9
00000000003664b4	b.eq	0x3664cc
00000000003664b8	sub	x9, x10, x8
00000000003664bc	asr	x9, x9, #5
00000000003664c0	add	x8, x8, x9, lsl #5
00000000003664c4	ldr	w0, [x8, #0x4]
00000000003664c8	ret
00000000003664cc	mov	w0, #0x0
00000000003664d0	ret
```

### `CDXFontTable::push_back(CDXFontTableEntry const&)`

- **符号原名**：`__ZN12CDXFontTable9push_backERK17CDXFontTableEntry`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000040c278	ldp	x8, x9, [x0, #0x8]
000000000040c27c	cmp	x8, x9
000000000040c280	b.eq	0x40c288
000000000040c284	b	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
000000000040c288	b	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
```

### `CDXFontTable::push_back(CDXFontTableEntry const&)`

- **符号原名**：`__ZN12CDXFontTable9push_backERK17CDXFontTableEntry`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000129390	ldp	x8, x9, [x0, #0x8]
0000000000129394	cmp	x8, x9
0000000000129398	b.eq	0x1293a0
000000000012939c	b	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
00000000001293a0	b	__ZNSt3__16vectorI17CDXFontTableEntryNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
```


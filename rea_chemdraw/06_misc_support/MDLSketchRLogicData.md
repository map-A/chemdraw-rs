# 类反汇编规范：`MDLSketchRLogicData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchRLogicData::MDLSketchRLogicData(MDLSketchID, std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 65 | Complex |
| `MDLSketchRLogicData::MDLSketchRLogicData(MDLSketchID, std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 1 | Trivial/Inline |
| `MDLSketchRLogicData::~MDLSketchRLogicData()` | 16 | Medium |
| `MDLSketchRLogicData::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 199 | Complex |
| `MDLSketchRLogicData::~MDLSketchRLogicData()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchRLogicData::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK19MDLSketchRLogicData5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：199 行

```asm
0000000000757abc	sub	sp, sp, #0x140
0000000000757ac0	stp	x24, x23, [sp, #0x100]
0000000000757ac4	stp	x22, x21, [sp, #0x110]
0000000000757ac8	stp	x20, x19, [sp, #0x120]
0000000000757acc	stp	x29, x30, [sp, #0x130]
0000000000757ad0	add	x29, sp, #0x130
0000000000757ad4	mov	x20, x1
0000000000757ad8	mov	x21, x0
0000000000757adc	mov	x19, x8
0000000000757ae0	ldr	w2, [x0, #0x2c]
0000000000757ae4	add	x8, sp, #0x48
0000000000757ae8	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000757aec	adrp	x8, 446 ; 0x915000
0000000000757af0	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000757af4	adrp	x9, 446 ; 0x915000
0000000000757af8	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000757afc	cmp	w20, #0x2
0000000000757b00	csel	x22, x9, x8, eq
0000000000757b04	add	x0, sp, #0x48
0000000000757b08	mov	x1, x22
0000000000757b0c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000757b10	ldr	q0, [x0]
0000000000757b14	ldr	x8, [x0, #0x10]
0000000000757b18	str	x8, [sp, #0x70]
0000000000757b1c	str	q0, [sp, #0x60]
0000000000757b20	stp	xzr, xzr, [x0, #0x8]
0000000000757b24	str	xzr, [x0]
0000000000757b28	add	x2, x21, #0x30
0000000000757b2c	add	x23, sp, #0x30
0000000000757b30	add	x8, sp, #0x30
0000000000757b34	mov	x1, x20
0000000000757b38	bl	__ZNK12MDLSketchObj11WriteStringE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000757b3c	ldrb	w8, [sp, #0x47]
0000000000757b40	sxtb	w9, w8
0000000000757b44	ldp	x10, x11, [sp, #0x30]
0000000000757b48	cmp	w9, #0x0
0000000000757b4c	csel	x1, x10, x23, lt
0000000000757b50	csel	x2, x11, x8, lt
0000000000757b54	add	x0, sp, #0x60
0000000000757b58	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757b5c	ldr	q0, [x0]
0000000000757b60	ldr	x8, [x0, #0x10]
0000000000757b64	str	x8, [sp, #0x90]
0000000000757b68	str	q0, [sp, #0x80]
0000000000757b6c	stp	xzr, xzr, [x0, #0x8]
0000000000757b70	str	xzr, [x0]
0000000000757b74	add	x0, sp, #0x80
0000000000757b78	mov	x1, x22
0000000000757b7c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000757b80	ldr	q0, [x0]
0000000000757b84	ldr	x8, [x0, #0x10]
0000000000757b88	stur	x8, [x29, #-0x80]
0000000000757b8c	stur	q0, [x29, #-0x90]
0000000000757b90	stp	xzr, xzr, [x0, #0x8]
0000000000757b94	str	xzr, [x0]
0000000000757b98	ldr	w2, [x21, #0x48]
0000000000757b9c	add	x23, sp, #0x18
0000000000757ba0	add	x8, sp, #0x18
0000000000757ba4	mov	x1, x20
0000000000757ba8	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000757bac	ldrb	w8, [sp, #0x2f]
0000000000757bb0	sxtb	w9, w8
0000000000757bb4	ldp	x10, x11, [sp, #0x18]
0000000000757bb8	cmp	w9, #0x0
0000000000757bbc	csel	x1, x10, x23, lt
0000000000757bc0	csel	x2, x11, x8, lt
0000000000757bc4	sub	x0, x29, #0x90
0000000000757bc8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757bcc	ldr	q0, [x0]
0000000000757bd0	ldr	x8, [x0, #0x10]
0000000000757bd4	stur	x8, [x29, #-0x60]
0000000000757bd8	stur	q0, [x29, #-0x70]
0000000000757bdc	stp	xzr, xzr, [x0, #0x8]
0000000000757be0	str	xzr, [x0]
0000000000757be4	sub	x0, x29, #0x70
0000000000757be8	mov	x1, x22
0000000000757bec	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000757bf0	ldr	q0, [x0]
0000000000757bf4	ldr	x8, [x0, #0x10]
0000000000757bf8	stur	x8, [x29, #-0x40]
0000000000757bfc	stur	q0, [x29, #-0x50]
0000000000757c00	stp	xzr, xzr, [x0, #0x8]
0000000000757c04	str	xzr, [x0]
0000000000757c08	ldr	w2, [x21, #0x4c]
0000000000757c0c	mov	x21, sp
0000000000757c10	mov	x8, sp
0000000000757c14	mov	x1, x20
0000000000757c18	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000757c1c	ldrb	w8, [sp, #0x17]
0000000000757c20	sxtb	w9, w8
0000000000757c24	ldp	x10, x11, [sp]
0000000000757c28	cmp	w9, #0x0
0000000000757c2c	csel	x1, x10, x21, lt
0000000000757c30	csel	x2, x11, x8, lt
0000000000757c34	sub	x0, x29, #0x50
0000000000757c38	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757c3c	ldr	q0, [x0]
0000000000757c40	str	q0, [x19]
0000000000757c44	ldr	x8, [x0, #0x10]
0000000000757c48	str	x8, [x19, #0x10]
0000000000757c4c	stp	xzr, xzr, [x0, #0x8]
0000000000757c50	str	xzr, [x0]
0000000000757c54	ldrsb	w8, [sp, #0x17]
0000000000757c58	tbz	w8, #0x1f, 0x757c64
0000000000757c5c	ldr	x0, [sp]
0000000000757c60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757c64	ldursb	w8, [x29, #-0x39]
0000000000757c68	tbz	w8, #0x1f, 0x757c74
0000000000757c6c	ldur	x0, [x29, #-0x50]
0000000000757c70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757c74	ldursb	w8, [x29, #-0x59]
0000000000757c78	tbz	w8, #0x1f, 0x757c84
0000000000757c7c	ldur	x0, [x29, #-0x70]
0000000000757c80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757c84	ldrsb	w8, [sp, #0x2f]
0000000000757c88	tbz	w8, #0x1f, 0x757c94
0000000000757c8c	ldr	x0, [sp, #0x18]
0000000000757c90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757c94	ldursb	w8, [x29, #-0x79]
0000000000757c98	tbz	w8, #0x1f, 0x757ca4
0000000000757c9c	ldur	x0, [x29, #-0x90]
0000000000757ca0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757ca4	ldrsb	w8, [sp, #0x97]
0000000000757ca8	tbz	w8, #0x1f, 0x757cb4
0000000000757cac	ldr	x0, [sp, #0x80]
0000000000757cb0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757cb4	ldrsb	w8, [sp, #0x47]
0000000000757cb8	tbz	w8, #0x1f, 0x757cc4
0000000000757cbc	ldr	x0, [sp, #0x30]
0000000000757cc0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757cc4	ldrsb	w8, [sp, #0x77]
0000000000757cc8	tbz	w8, #0x1f, 0x757cd4
0000000000757ccc	ldr	x0, [sp, #0x60]
0000000000757cd0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757cd4	ldrsb	w8, [sp, #0x5f]
0000000000757cd8	tbz	w8, #0x1f, 0x757ce4
0000000000757cdc	ldr	x0, [sp, #0x48]
0000000000757ce0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757ce4	ldp	x29, x30, [sp, #0x130]
0000000000757ce8	ldp	x20, x19, [sp, #0x120]
0000000000757cec	ldp	x22, x21, [sp, #0x110]
0000000000757cf0	ldp	x24, x23, [sp, #0x100]
0000000000757cf4	add	sp, sp, #0x140
0000000000757cf8	ret
0000000000757cfc	mov	x19, x0
0000000000757d00	ldrsb	w8, [sp, #0x17]
0000000000757d04	tbz	w8, #0x1f, 0x757d18
0000000000757d08	ldr	x0, [sp]
0000000000757d0c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757d10	b	0x757d18
0000000000757d14	mov	x19, x0
0000000000757d18	ldursb	w8, [x29, #-0x39]
0000000000757d1c	tbz	w8, #0x1f, 0x757d30
0000000000757d20	ldur	x0, [x29, #-0x50]
0000000000757d24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757d28	b	0x757d30
0000000000757d2c	mov	x19, x0
0000000000757d30	ldursb	w8, [x29, #-0x59]
0000000000757d34	tbz	w8, #0x1f, 0x757d48
0000000000757d38	ldur	x0, [x29, #-0x70]
0000000000757d3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757d40	b	0x757d48
0000000000757d44	mov	x19, x0
0000000000757d48	ldrsb	w8, [sp, #0x2f]
0000000000757d4c	tbz	w8, #0x1f, 0x757d60
0000000000757d50	ldr	x0, [sp, #0x18]
0000000000757d54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757d58	b	0x757d60
0000000000757d5c	mov	x19, x0
0000000000757d60	ldursb	w8, [x29, #-0x79]
0000000000757d64	tbz	w8, #0x1f, 0x757d78
0000000000757d68	ldur	x0, [x29, #-0x90]
0000000000757d6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757d70	b	0x757d78
0000000000757d74	mov	x19, x0
0000000000757d78	ldrsb	w8, [sp, #0x97]
0000000000757d7c	tbz	w8, #0x1f, 0x757d90
0000000000757d80	ldr	x0, [sp, #0x80]
0000000000757d84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757d88	b	0x757d90
0000000000757d8c	mov	x19, x0
0000000000757d90	ldrsb	w8, [sp, #0x47]
0000000000757d94	tbz	w8, #0x1f, 0x757da8
0000000000757d98	ldr	x0, [sp, #0x30]
0000000000757d9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757da0	b	0x757da8
0000000000757da4	mov	x19, x0
0000000000757da8	ldrsb	w8, [sp, #0x77]
0000000000757dac	tbz	w8, #0x1f, 0x757dc0
0000000000757db0	ldr	x0, [sp, #0x60]
0000000000757db4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757db8	b	0x757dc0
0000000000757dbc	mov	x19, x0
0000000000757dc0	ldrsb	w8, [sp, #0x5f]
0000000000757dc4	tbz	w8, #0x1f, 0x757dd0
0000000000757dc8	ldr	x0, [sp, #0x48]
0000000000757dcc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757dd0	mov	x0, x19
0000000000757dd4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchRLogicData::MDLSketchRLogicData(MDLSketchID, std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN19MDLSketchRLogicDataC2E11MDLSketchIDRNSt3__113basic_istreamIcNS1_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000000a3560	sub	sp, sp, #0x50
00000000000a3564	stp	x22, x21, [sp, #0x20]
00000000000a3568	stp	x20, x19, [sp, #0x30]
00000000000a356c	stp	x29, x30, [sp, #0x40]
00000000000a3570	add	x29, sp, #0x40
00000000000a3574	mov	x20, x2
00000000000a3578	mov	x19, x0
00000000000a357c	str	w1, [x0, #0x8]
00000000000a3580	stp	xzr, xzr, [x0, #0x18]
00000000000a3584	str	xzr, [x0, #0x10]
00000000000a3588	str	wzr, [x0, #0x28]
00000000000a358c	adrp	x8, 2356 ; 0x9d7000
00000000000a3590	add	x8, x8, #0xa80
00000000000a3594	add	x8, x8, #0x10
00000000000a3598	str	x8, [x0]
00000000000a359c	mov	x21, x0
00000000000a35a0	str	xzr, [x21, #0x30]!
00000000000a35a4	stp	xzr, xzr, [x0, #0x38]
00000000000a35a8	mov	x0, x2
00000000000a35ac	bl	0x888e0c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4peekEv
00000000000a35b0	cmn	w0, #0x1
00000000000a35b4	b.eq	0xa361c
00000000000a35b8	mov	x0, x19
00000000000a35bc	mov	x1, x20
00000000000a35c0	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a35c4	str	w0, [x19, #0x2c]
00000000000a35c8	add	x8, sp, #0x8
00000000000a35cc	mov	x0, x19
00000000000a35d0	mov	x1, x20
00000000000a35d4	bl	__ZN12MDLSketchObj9GetStringERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a35d8	ldrsb	w8, [x19, #0x47]
00000000000a35dc	tbz	w8, #0x1f, 0xa35e8
00000000000a35e0	ldr	x0, [x21]
00000000000a35e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a35e8	ldur	q0, [sp, #0x8]
00000000000a35ec	str	q0, [x21]
00000000000a35f0	ldr	x8, [sp, #0x18]
00000000000a35f4	str	x8, [x21, #0x10]
00000000000a35f8	mov	x0, x19
00000000000a35fc	mov	x1, x20
00000000000a3600	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a3604	str	w0, [x19, #0x48]
00000000000a3608	mov	x0, x19
00000000000a360c	mov	x1, x20
00000000000a3610	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a3614	str	w0, [x19, #0x4c]
00000000000a3618	b	0xa3624
00000000000a361c	str	xzr, [x19, #0x48]
00000000000a3620	str	wzr, [x19, #0x2c]
00000000000a3624	mov	x0, x19
00000000000a3628	ldp	x29, x30, [sp, #0x40]
00000000000a362c	ldp	x20, x19, [sp, #0x30]
00000000000a3630	ldp	x22, x21, [sp, #0x20]
00000000000a3634	add	sp, sp, #0x50
00000000000a3638	ret
00000000000a363c	b	0xa3640
00000000000a3640	mov	x20, x0
00000000000a3644	ldrsb	w8, [x19, #0x47]
00000000000a3648	tbz	w8, #0x1f, 0xa3654
00000000000a364c	ldr	x0, [x21]
00000000000a3650	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a3654	mov	x0, x19
00000000000a3658	bl	__ZN12MDLSketchObjD2Ev
00000000000a365c	mov	x0, x20
00000000000a3660	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchRLogicData::~MDLSketchRLogicData()`

- **符号原名**：`__ZN19MDLSketchRLogicDataD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000a38a0	stp	x20, x19, [sp, #-0x20]!
00000000000a38a4	stp	x29, x30, [sp, #0x10]
00000000000a38a8	add	x29, sp, #0x10
00000000000a38ac	mov	x19, x0
00000000000a38b0	adrp	x8, 2356 ; 0x9d7000
00000000000a38b4	add	x8, x8, #0xa80
00000000000a38b8	add	x8, x8, #0x10
00000000000a38bc	str	x8, [x0]
00000000000a38c0	ldrsb	w8, [x0, #0x47]
00000000000a38c4	tbz	w8, #0x1f, 0xa38d0
00000000000a38c8	ldr	x0, [x19, #0x30]
00000000000a38cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a38d0	mov	x0, x19
00000000000a38d4	ldp	x29, x30, [sp, #0x10]
00000000000a38d8	ldp	x20, x19, [sp], #0x20
00000000000a38dc	b	__ZN12MDLSketchObjD2Ev
```

### `MDLSketchRLogicData::~MDLSketchRLogicData()`

- **符号原名**：`__ZN19MDLSketchRLogicDataD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000007593e8	stp	x20, x19, [sp, #-0x20]!
00000000007593ec	stp	x29, x30, [sp, #0x10]
00000000007593f0	add	x29, sp, #0x10
00000000007593f4	mov	x19, x0
00000000007593f8	adrp	x8, 638 ; 0x9d7000
00000000007593fc	add	x8, x8, #0xa90
0000000000759400	str	x8, [x0]
0000000000759404	ldrsb	w8, [x0, #0x47]
0000000000759408	tbz	w8, #0x1f, 0x759414
000000000075940c	ldr	x0, [x19, #0x30]
0000000000759410	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000759414	mov	x0, x19
0000000000759418	bl	__ZN12MDLSketchObjD2Ev
000000000075941c	ldp	x29, x30, [sp, #0x10]
0000000000759420	ldp	x20, x19, [sp], #0x20
0000000000759424	b	0x889280 ; symbol stub for: __ZdlPv
```


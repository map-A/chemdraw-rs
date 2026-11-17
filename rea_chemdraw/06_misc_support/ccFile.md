# 类反汇编规范：`ccFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccFile::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccOpenMode, ccFile::BinaryMode, bool, ccErr**)` | 77 | Complex |
| `ccFile::Length() const` | 2 | Trivial/Inline |
| `ccFile::Read(void*, long long, ccErr**, long long*)` | 23 | Medium |
| `ccFile::Close()` | 12 | Medium |
| `ccFile::AddFilenameToErrorAndReturnFre(ccErr*&, ccErr**) const` | 30 | Medium |
| `ccFile::Write(void const*, long long, ccErr**, long long*)` | 21 | Medium |
| `ccFile::Write(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 116 | Complex |
| `ccFile::WriteLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 28 | Medium |
| `ccFile::Read(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccErr**)` | 96 | Complex |
| `ccFile::Seek(long long, int, ccErr**)` | 21 | Medium |
| `ccFile::SeekToEnd(ccErr**)` | 4 | Trivial/Inline |
| `ccFile::GetPosition() const` | 4 | Trivial/Inline |
| `ccFile::Truncate(long long, ccErr**)` | 22 | Medium |
| `ccFile::InsertBlankChunk(long long, long long, ccErr**)` | 141 | Complex |
| `ccFile::ExciseChunk(long long, long long, ccErr**)` | 87 | Complex |
| `ccFile::CreationTime() const` | 2 | Trivial/Inline |
| `ccFile::ModificationTime() const` | 2 | Trivial/Inline |
| `ccFile::ChangeAccess(ccOpenMode, bool, ccErr**)` | 96 | Complex |
| `ccFile::~ccFile()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccFile::InsertBlankChunk(long long, long long, ccErr**)`

- **符号原名**：`__ZN6ccFile16InsertBlankChunkExxPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：141 行

```asm
00000000002b8efc	sub	sp, sp, #0x70
00000000002b8f00	stp	x26, x25, [sp, #0x20]
00000000002b8f04	stp	x24, x23, [sp, #0x30]
00000000002b8f08	stp	x22, x21, [sp, #0x40]
00000000002b8f0c	stp	x20, x19, [sp, #0x50]
00000000002b8f10	stp	x29, x30, [sp, #0x60]
00000000002b8f14	add	x29, sp, #0x60
00000000002b8f18	mov	x19, x3
00000000002b8f1c	mov	x23, x2
00000000002b8f20	mov	x20, x1
00000000002b8f24	mov	x21, x0
00000000002b8f28	ldr	w0, [x0, #0xc]
00000000002b8f2c	bl	__ZL12ccFileLengthi
00000000002b8f30	mov	w8, #0x4240
00000000002b8f34	movk	w8, #0xf, lsl #16
00000000002b8f38	cmp	x23, x8
00000000002b8f3c	csel	x22, x23, x8, lt
00000000002b8f40	sub	x24, x0, x22
00000000002b8f44	strb	wzr, [sp, #0x7]
00000000002b8f48	add	x0, sp, #0x8
00000000002b8f4c	add	x2, sp, #0x7
00000000002b8f50	mov	x1, x22
00000000002b8f54	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
00000000002b8f58	mov	x25, #0x0
00000000002b8f5c	add	x26, x24, x23
00000000002b8f60	add	x1, x24, x25
00000000002b8f64	mov	x0, x21
00000000002b8f68	mov	w2, #0x0
00000000002b8f6c	mov	x3, x19
00000000002b8f70	bl	__ZN6ccFile4SeekExiPP5ccErr
00000000002b8f74	tbz	w0, #0x0, 0x2b90d0
00000000002b8f78	ldp	x8, x9, [sp, #0x8]
00000000002b8f7c	cmp	x8, x9
00000000002b8f80	csel	x1, xzr, x8, eq
00000000002b8f84	mov	x0, x21
00000000002b8f88	mov	x2, x22
00000000002b8f8c	mov	x3, x19
00000000002b8f90	mov	x4, #0x0
00000000002b8f94	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b8f98	cbz	w0, 0x2b90d0
00000000002b8f9c	add	x1, x26, x25
00000000002b8fa0	mov	x0, x21
00000000002b8fa4	mov	w2, #0x0
00000000002b8fa8	mov	x3, x19
00000000002b8fac	bl	__ZN6ccFile4SeekExiPP5ccErr
00000000002b8fb0	cbz	w0, 0x2b90d0
00000000002b8fb4	ldp	x8, x9, [sp, #0x8]
00000000002b8fb8	cmp	x8, x9
00000000002b8fbc	csel	x1, xzr, x8, eq
00000000002b8fc0	mov	x0, x21
00000000002b8fc4	mov	x2, x22
00000000002b8fc8	mov	x3, x19
00000000002b8fcc	mov	x4, #0x0
00000000002b8fd0	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8fd4	cbz	w0, 0x2b90d0
00000000002b8fd8	sub	x25, x25, x22
00000000002b8fdc	add	x8, x23, x25
00000000002b8fe0	cmp	x8, x22
00000000002b8fe4	b.ge	0x2b8f60
00000000002b8fe8	adds	x24, x23, x25
00000000002b8fec	b.eq	0x2b9060
00000000002b8ff0	mov	x0, x21
00000000002b8ff4	mov	x1, x20
00000000002b8ff8	mov	w2, #0x0
00000000002b8ffc	mov	w3, #0x20
00000000002b9000	bl	__ZN6ccFile4SeekExiPP5ccErr
00000000002b9004	ldp	x8, x9, [sp, #0x8]
00000000002b9008	cmp	x8, x9
00000000002b900c	csel	x1, xzr, x8, eq
00000000002b9010	mov	x0, x21
00000000002b9014	mov	x2, x24
00000000002b9018	mov	x3, x19
00000000002b901c	mov	x4, #0x0
00000000002b9020	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b9024	cbz	w0, 0x2b90d0
00000000002b9028	add	x1, x23, x20
00000000002b902c	mov	x0, x21
00000000002b9030	mov	w2, #0x0
00000000002b9034	mov	w3, #0x20
00000000002b9038	bl	__ZN6ccFile4SeekExiPP5ccErr
00000000002b903c	ldp	x8, x9, [sp, #0x8]
00000000002b9040	cmp	x8, x9
00000000002b9044	csel	x1, xzr, x8, eq
00000000002b9048	mov	x0, x21
00000000002b904c	mov	x2, x24
00000000002b9050	mov	x3, x19
00000000002b9054	mov	x4, #0x0
00000000002b9058	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b905c	cbz	w0, 0x2b90d0
00000000002b9060	ldp	x0, x8, [sp, #0x8]
00000000002b9064	sub	x1, x8, x0
00000000002b9068	cmp	x1, #0x1
00000000002b906c	b.lt	0x2b9074
00000000002b9070	bl	0x889454 ; symbol stub for: _bzero
00000000002b9074	cmp	x23, #0x1
00000000002b9078	b.lt	0x2b9104
00000000002b907c	mov	x0, x21
00000000002b9080	mov	x1, x20
00000000002b9084	mov	w2, #0x0
00000000002b9088	mov	w3, #0x20
00000000002b908c	bl	__ZN6ccFile4SeekExiPP5ccErr
00000000002b9090	ldp	x8, x9, [sp, #0x8]
00000000002b9094	cmp	x8, x9
00000000002b9098	csel	x1, xzr, x8, eq
00000000002b909c	subs	x25, x23, x22
00000000002b90a0	csel	x2, x23, x22, lt
00000000002b90a4	mov	x0, x21
00000000002b90a8	mov	x3, x19
00000000002b90ac	mov	x4, #0x0
00000000002b90b0	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b90b4	mov	x24, x0
00000000002b90b8	tbz	w0, #0x0, 0x2b90d4
00000000002b90bc	add	x20, x20, x22
00000000002b90c0	mov	x23, x25
00000000002b90c4	cmp	x25, #0x0
00000000002b90c8	b.gt	0x2b907c
00000000002b90cc	b	0x2b90d4
00000000002b90d0	mov	w24, #0x0
00000000002b90d4	ldr	x0, [sp, #0x8]
00000000002b90d8	cbz	x0, 0x2b90e4
00000000002b90dc	str	x0, [sp, #0x10]
00000000002b90e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b90e4	mov	x0, x24
00000000002b90e8	ldp	x29, x30, [sp, #0x60]
00000000002b90ec	ldp	x20, x19, [sp, #0x50]
00000000002b90f0	ldp	x22, x21, [sp, #0x40]
00000000002b90f4	ldp	x24, x23, [sp, #0x30]
00000000002b90f8	ldp	x26, x25, [sp, #0x20]
00000000002b90fc	add	sp, sp, #0x70
00000000002b9100	ret
00000000002b9104	mov	w24, #0x1
00000000002b9108	b	0x2b90d4
00000000002b910c	b	0x2b9114
00000000002b9110	b	0x2b9114
00000000002b9114	mov	x19, x0
00000000002b9118	ldr	x0, [sp, #0x8]
00000000002b911c	cbz	x0, 0x2b9128
00000000002b9120	str	x0, [sp, #0x10]
00000000002b9124	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9128	mov	x0, x19
00000000002b912c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFile::Write(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN6ccFile5WriteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
00000000002b89d0	sub	sp, sp, #0x40
00000000002b89d4	stp	x22, x21, [sp, #0x10]
00000000002b89d8	stp	x20, x19, [sp, #0x20]
00000000002b89dc	stp	x29, x30, [sp, #0x30]
00000000002b89e0	add	x29, sp, #0x30
00000000002b89e4	mov	x21, x1
00000000002b89e8	mov	x20, x0
00000000002b89ec	ldr	w10, [x0, #0x8]
00000000002b89f0	ldrb	w9, [x1, #0x17]
00000000002b89f4	sxtb	w8, w9
00000000002b89f8	cbz	w10, 0x2b8a68
00000000002b89fc	mov	x19, x2
00000000002b8a00	tbz	w8, #0x1f, 0x2b8a10
00000000002b8a04	ldr	x8, [x21, #0x8]
00000000002b8a08	cmp	x8, #0xfe
00000000002b8a0c	b.hi	0x2b8a98
00000000002b8a10	strb	w8, [sp, #0xf]
00000000002b8a14	add	x1, sp, #0xf
00000000002b8a18	mov	x0, x20
00000000002b8a1c	mov	w2, #0x1
00000000002b8a20	mov	w3, #0x20
00000000002b8a24	mov	x4, #0x0
00000000002b8a28	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8a2c	ldrsb	w8, [x21, #0x17]
00000000002b8a30	ldr	x9, [x21]
00000000002b8a34	cmp	w8, #0x0
00000000002b8a38	csel	x1, x9, x21, lt
00000000002b8a3c	ldrb	w2, [sp, #0xf]
00000000002b8a40	mov	x0, x20
00000000002b8a44	mov	w3, #0x20
00000000002b8a48	mov	x4, #0x0
00000000002b8a4c	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8a50	mov	w0, #0x1
00000000002b8a54	ldp	x29, x30, [sp, #0x30]
00000000002b8a58	ldp	x20, x19, [sp, #0x20]
00000000002b8a5c	ldp	x22, x21, [sp, #0x10]
00000000002b8a60	add	sp, sp, #0x40
00000000002b8a64	ret
00000000002b8a68	ldp	x10, x11, [x21]
00000000002b8a6c	cmp	w8, #0x0
00000000002b8a70	csel	x1, x10, x21, lt
00000000002b8a74	csel	x2, x11, x9, lt
00000000002b8a78	mov	x0, x20
00000000002b8a7c	mov	w3, #0x20
00000000002b8a80	mov	x4, #0x0
00000000002b8a84	ldp	x29, x30, [sp, #0x30]
00000000002b8a88	ldp	x20, x19, [sp, #0x20]
00000000002b8a8c	ldp	x22, x21, [sp, #0x10]
00000000002b8a90	add	sp, sp, #0x40
00000000002b8a94	b	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8a98	mov	w9, #0xfffe
00000000002b8a9c	cmp	x8, x9
00000000002b8aa0	b.hi	0x2b8b08
00000000002b8aa4	mov	w9, #0xff
00000000002b8aa8	strb	w9, [sp, #0xe]
00000000002b8aac	strh	w8, [sp, #0xc]
00000000002b8ab0	add	x1, sp, #0xe
00000000002b8ab4	mov	x0, x20
00000000002b8ab8	mov	w2, #0x1
00000000002b8abc	mov	w3, #0x20
00000000002b8ac0	mov	x4, #0x0
00000000002b8ac4	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8ac8	add	x1, sp, #0xc
00000000002b8acc	mov	x0, x20
00000000002b8ad0	mov	w2, #0x2
00000000002b8ad4	mov	w3, #0x20
00000000002b8ad8	mov	x4, #0x0
00000000002b8adc	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8ae0	ldrsb	w8, [x21, #0x17]
00000000002b8ae4	ldr	x9, [x21]
00000000002b8ae8	cmp	w8, #0x0
00000000002b8aec	csel	x1, x9, x21, lt
00000000002b8af0	ldrh	w2, [sp, #0xc]
00000000002b8af4	mov	x0, x20
00000000002b8af8	mov	w3, #0x20
00000000002b8afc	mov	x4, #0x0
00000000002b8b00	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8b04	b	0x2b8a50
00000000002b8b08	mov	w9, #0xffff
00000000002b8b0c	strh	w9, [sp, #0xa]
00000000002b8b10	str	w8, [sp, #0x4]
00000000002b8b14	add	x1, sp, #0xa
00000000002b8b18	mov	x0, x20
00000000002b8b1c	mov	w2, #0x2
00000000002b8b20	mov	w3, #0x20
00000000002b8b24	mov	x4, #0x0
00000000002b8b28	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8b2c	add	x1, sp, #0x4
00000000002b8b30	mov	x0, x20
00000000002b8b34	mov	w2, #0x4
00000000002b8b38	mov	w3, #0x20
00000000002b8b3c	mov	x4, #0x0
00000000002b8b40	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8b44	ldrsb	w8, [x21, #0x17]
00000000002b8b48	ldr	x9, [x21]
00000000002b8b4c	cmp	w8, #0x0
00000000002b8b50	csel	x1, x9, x21, lt
00000000002b8b54	ldr	w2, [sp, #0x4]
00000000002b8b58	mov	x0, x20
00000000002b8b5c	mov	w3, #0x20
00000000002b8b60	mov	x4, #0x0
00000000002b8b64	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8b68	b	0x2b8a50
00000000002b8b6c	b	0x2b8b74
00000000002b8b70	b	0x2b8b74
00000000002b8b74	cmp	w1, #0x1
00000000002b8b78	b.ne	0x2b8b9c
00000000002b8b7c	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000002b8b80	ldr	x20, [x0, #0x10]
00000000002b8b84	str	xzr, [x0, #0x10]
00000000002b8b88	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000002b8b8c	mov	x0, x19
00000000002b8b90	mov	x1, x20
00000000002b8b94	bl	__Z6SetFREPP5ccErrS0_
00000000002b8b98	b	0x2b8a54
00000000002b8b9c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFile::Read(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccErr**)`

- **符号原名**：`__ZN6ccFile4ReadERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
00000000002b8c10	sub	sp, sp, #0x40
00000000002b8c14	stp	x22, x21, [sp, #0x10]
00000000002b8c18	stp	x20, x19, [sp, #0x20]
00000000002b8c1c	stp	x29, x30, [sp, #0x30]
00000000002b8c20	add	x29, sp, #0x30
00000000002b8c24	mov	x21, x2
00000000002b8c28	mov	x20, x1
00000000002b8c2c	mov	x19, x0
00000000002b8c30	ldr	w8, [x0, #0x8]
00000000002b8c34	cbz	w8, 0x2b8cb4
00000000002b8c38	str	wzr, [sp, #0x8]
00000000002b8c3c	strb	wzr, [sp, #0x7]
00000000002b8c40	strh	wzr, [sp, #0x4]
00000000002b8c44	add	x1, sp, #0x7
00000000002b8c48	mov	x0, x19
00000000002b8c4c	mov	w2, #0x1
00000000002b8c50	mov	x3, x21
00000000002b8c54	mov	x4, #0x0
00000000002b8c58	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b8c5c	mov	w22, #0x0
00000000002b8c60	cbz	w0, 0x2b8d78
00000000002b8c64	ldrb	w8, [sp, #0x7]
00000000002b8c68	cmp	w8, #0xff
00000000002b8c6c	b.eq	0x2b8d1c
00000000002b8c70	str	w8, [sp, #0x8]
00000000002b8c74	cbz	w8, 0x2b8d6c
00000000002b8c78	mov	w1, w8
00000000002b8c7c	mov	x0, x20
00000000002b8c80	mov	w2, #0x0
00000000002b8c84	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
00000000002b8c88	ldrsb	w8, [x20, #0x17]
00000000002b8c8c	ldr	x9, [x20]
00000000002b8c90	cmp	w8, #0x0
00000000002b8c94	csel	x1, x9, x20, lt
00000000002b8c98	ldr	w2, [sp, #0x8]
00000000002b8c9c	mov	x0, x19
00000000002b8ca0	mov	w3, #0x20
00000000002b8ca4	mov	x4, #0x0
00000000002b8ca8	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b8cac	mov	x22, x0
00000000002b8cb0	b	0x2b8d78
00000000002b8cb4	mov	x0, x20
00000000002b8cb8	mov	x1, #0x0
00000000002b8cbc	mov	x2, #-0x1
00000000002b8cc0	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000002b8cc4	add	x1, sp, #0xf
00000000002b8cc8	mov	x0, x19
00000000002b8ccc	mov	w2, #0x1
00000000002b8cd0	mov	x3, x21
00000000002b8cd4	mov	x4, #0x0
00000000002b8cd8	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b8cdc	cbz	w0, 0x2b8d74
00000000002b8ce0	ldrb	w8, [sp, #0xf]
00000000002b8ce4	cmp	w8, #0xa
00000000002b8ce8	cset	w22, eq
00000000002b8cec	b.eq	0x2b8d78
00000000002b8cf0	sxtb	w1, w8
00000000002b8cf4	mov	x0, x20
00000000002b8cf8	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002b8cfc	add	x1, sp, #0xf
00000000002b8d00	mov	x0, x19
00000000002b8d04	mov	w2, #0x1
00000000002b8d08	mov	x3, x21
00000000002b8d0c	mov	x4, #0x0
00000000002b8d10	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b8d14	tbnz	w0, #0x0, 0x2b8ce0
00000000002b8d18	b	0x2b8d78
00000000002b8d1c	add	x1, sp, #0x4
00000000002b8d20	mov	x0, x19
00000000002b8d24	mov	w2, #0x2
00000000002b8d28	mov	x3, x21
00000000002b8d2c	mov	x4, #0x0
00000000002b8d30	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b8d34	cbz	w0, 0x2b8d74
00000000002b8d38	ldrh	w8, [sp, #0x4]
00000000002b8d3c	mov	w9, #0xffff
00000000002b8d40	cmp	w8, w9
00000000002b8d44	b.ne	0x2b8c70
00000000002b8d48	add	x1, sp, #0x8
00000000002b8d4c	mov	x0, x19
00000000002b8d50	mov	w2, #0x4
00000000002b8d54	mov	x3, x21
00000000002b8d58	mov	x4, #0x0
00000000002b8d5c	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b8d60	cbz	w0, 0x2b8d74
00000000002b8d64	ldr	w8, [sp, #0x8]
00000000002b8d68	cbnz	w8, 0x2b8c78
00000000002b8d6c	mov	w22, #0x1
00000000002b8d70	b	0x2b8d78
00000000002b8d74	mov	w22, #0x0
00000000002b8d78	mov	x0, x22
00000000002b8d7c	ldp	x29, x30, [sp, #0x30]
00000000002b8d80	ldp	x20, x19, [sp, #0x20]
00000000002b8d84	ldp	x22, x21, [sp, #0x10]
00000000002b8d88	add	sp, sp, #0x40
00000000002b8d8c	ret
```

### `ccFile::ChangeAccess(ccOpenMode, bool, ccErr**)`

- **符号原名**：`__ZN6ccFile12ChangeAccessE10ccOpenModebPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
00000000002b929c	sub	sp, sp, #0x80
00000000002b92a0	stp	x26, x25, [sp, #0x30]
00000000002b92a4	stp	x24, x23, [sp, #0x40]
00000000002b92a8	stp	x22, x21, [sp, #0x50]
00000000002b92ac	stp	x20, x19, [sp, #0x60]
00000000002b92b0	stp	x29, x30, [sp, #0x70]
00000000002b92b4	add	x29, sp, #0x70
00000000002b92b8	mov	x19, x3
00000000002b92bc	mov	x20, x0
00000000002b92c0	ldr	w0, [x0, #0xc]
00000000002b92c4	cmp	w0, #0x0
00000000002b92c8	b.le	0x2b9378
00000000002b92cc	mov	x22, x2
00000000002b92d0	mov	x23, x1
00000000002b92d4	ldr	w21, [x20]
00000000002b92d8	ldrb	w25, [x20, #0x4]
00000000002b92dc	cmp	w21, w1
00000000002b92e0	ccmp	w25, w2, #0x0, eq
00000000002b92e4	b.eq	0x2b9358
00000000002b92e8	bl	0x889484 ; symbol stub for: _close
00000000002b92ec	str	wzr, [x20, #0xc]
00000000002b92f0	str	xzr, [sp, #0x28]
00000000002b92f4	add	x24, x20, #0x10
00000000002b92f8	ldr	w3, [x20, #0x8]
00000000002b92fc	add	x5, sp, #0x28
00000000002b9300	mov	x0, x20
00000000002b9304	mov	x1, x24
00000000002b9308	mov	x2, x23
00000000002b930c	mov	x4, x22
00000000002b9310	bl	__ZN6ccFile4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE10ccOpenModeNS_10BinaryModeEbPP5ccErr
00000000002b9314	tbnz	w0, #0x0, 0x2b9358
00000000002b9318	add	x0, sp, #0x10
00000000002b931c	mov	w1, #0x64
00000000002b9320	mov	w2, #0x2710
00000000002b9324	mov	w3, #0x0
00000000002b9328	bl	__ZN19ccRepeatAtIntervalsC1Eiib
00000000002b932c	add	x0, sp, #0x10
00000000002b9330	bl	__ZN19ccRepeatAtIntervals8TryAgainEv
00000000002b9334	cbz	w0, 0x2b93cc
00000000002b9338	ldr	w3, [x20, #0x8]
00000000002b933c	mov	x0, x20
00000000002b9340	mov	x1, x24
00000000002b9344	mov	x2, x23
00000000002b9348	mov	x4, x22
00000000002b934c	mov	w5, #0x10
00000000002b9350	bl	__ZN6ccFile4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE10ccOpenModeNS_10BinaryModeEbPP5ccErr
00000000002b9354	tbz	w0, #0x0, 0x2b932c
00000000002b9358	mov	w0, #0x1
00000000002b935c	ldp	x29, x30, [sp, #0x70]
00000000002b9360	ldp	x20, x19, [sp, #0x60]
00000000002b9364	ldp	x22, x21, [sp, #0x50]
00000000002b9368	ldp	x24, x23, [sp, #0x40]
00000000002b936c	ldp	x26, x25, [sp, #0x30]
00000000002b9370	add	sp, sp, #0x80
00000000002b9374	ret
00000000002b9378	mov	w0, #0x60
00000000002b937c	bl	0x889298 ; symbol stub for: __Znwm
00000000002b9380	mov	x21, x0
00000000002b9384	add	x8, x20, #0x10
00000000002b9388	ldrsb	w9, [x20, #0x27]
00000000002b938c	tbz	w9, #0x1f, 0x2b9394
00000000002b9390	ldr	x8, [x8]
00000000002b9394	str	x8, [sp]
00000000002b9398	adrp	x1, 1639 ; 0x920000
00000000002b939c	add	x1, x1, #0x887 ; literal pool for: "Cannot change access mode: file is not open\015\n\t%s"
00000000002b93a0	mov	x0, x21
00000000002b93a4	bl	__ZN5ccErrC1EPKcz
00000000002b93a8	mov	x0, x19
00000000002b93ac	mov	x1, x21
00000000002b93b0	ldp	x29, x30, [sp, #0x70]
00000000002b93b4	ldp	x20, x19, [sp, #0x60]
00000000002b93b8	ldp	x22, x21, [sp, #0x50]
00000000002b93bc	ldp	x24, x23, [sp, #0x40]
00000000002b93c0	ldp	x26, x25, [sp, #0x30]
00000000002b93c4	add	sp, sp, #0x80
00000000002b93c8	b	__Z6SetFREPP5ccErrS0_
00000000002b93cc	ldr	w8, [x20, #0xc]
00000000002b93d0	cmp	w8, #0x0
00000000002b93d4	b.gt	0x2b93f8
00000000002b93d8	cmp	w25, #0x0
00000000002b93dc	cset	w4, ne
00000000002b93e0	ldr	w3, [x20, #0x8]
00000000002b93e4	mov	x0, x20
00000000002b93e8	mov	x1, x24
00000000002b93ec	mov	x2, x21
00000000002b93f0	mov	w5, #0x10
00000000002b93f4	bl	__ZN6ccFile4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE10ccOpenModeNS_10BinaryModeEbPP5ccErr
00000000002b93f8	ldr	x1, [sp, #0x28]
00000000002b93fc	mov	x0, x19
00000000002b9400	bl	__Z6SetFREPP5ccErrS0_
00000000002b9404	b	0x2b935c
00000000002b9408	mov	x19, x0
00000000002b940c	mov	x0, x21
00000000002b9410	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9414	mov	x0, x19
00000000002b9418	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFile::ExciseChunk(long long, long long, ccErr**)`

- **符号原名**：`__ZN6ccFile11ExciseChunkExxPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
00000000002b9130	sub	sp, sp, #0x70
00000000002b9134	stp	x26, x25, [sp, #0x20]
00000000002b9138	stp	x24, x23, [sp, #0x30]
00000000002b913c	stp	x22, x21, [sp, #0x40]
00000000002b9140	stp	x20, x19, [sp, #0x50]
00000000002b9144	stp	x29, x30, [sp, #0x60]
00000000002b9148	add	x29, sp, #0x60
00000000002b914c	mov	x19, x3
00000000002b9150	mov	x24, x2
00000000002b9154	mov	x22, x1
00000000002b9158	mov	x20, x0
00000000002b915c	ldr	w0, [x0, #0xc]
00000000002b9160	bl	__ZL12ccFileLengthi
00000000002b9164	sub	x21, x0, x24
00000000002b9168	cmp	x21, x22
00000000002b916c	csel	x22, x21, x22, lt
00000000002b9170	mov	w8, #0x4240
00000000002b9174	movk	w8, #0xf, lsl #16
00000000002b9178	sub	x26, x21, x22
00000000002b917c	cmp	x26, x8
00000000002b9180	csel	x23, x26, x8, lt
00000000002b9184	add	x0, sp, #0x8
00000000002b9188	mov	x1, x23
00000000002b918c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2Em
00000000002b9190	tbnz	x26, #0x3f, 0x2b9220
00000000002b9194	add	x24, x22, x24
00000000002b9198	cmp	x23, x26
00000000002b919c	csel	x25, x23, x26, lt
00000000002b91a0	mov	x0, x20
00000000002b91a4	mov	x1, x24
00000000002b91a8	mov	w2, #0x0
00000000002b91ac	mov	w3, #0x20
00000000002b91b0	bl	__ZN6ccFile4SeekExiPP5ccErr
00000000002b91b4	ldp	x8, x9, [sp, #0x8]
00000000002b91b8	cmp	x8, x9
00000000002b91bc	csel	x1, xzr, x8, eq
00000000002b91c0	mov	x0, x20
00000000002b91c4	mov	x2, x25
00000000002b91c8	mov	x3, x19
00000000002b91cc	mov	x4, #0x0
00000000002b91d0	bl	__ZN6ccFile4ReadEPvxPP5ccErrPx
00000000002b91d4	tbz	w0, #0x0, 0x2b9238
00000000002b91d8	mov	x0, x20
00000000002b91dc	mov	x1, x22
00000000002b91e0	mov	w2, #0x0
00000000002b91e4	mov	w3, #0x20
00000000002b91e8	bl	__ZN6ccFile4SeekExiPP5ccErr
00000000002b91ec	ldp	x8, x9, [sp, #0x8]
00000000002b91f0	cmp	x8, x9
00000000002b91f4	csel	x1, xzr, x8, eq
00000000002b91f8	mov	x0, x20
00000000002b91fc	mov	x2, x25
00000000002b9200	mov	x3, x19
00000000002b9204	mov	x4, #0x0
00000000002b9208	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b920c	cbz	w0, 0x2b9238
00000000002b9210	sub	x24, x24, x25
00000000002b9214	sub	x22, x22, x25
00000000002b9218	subs	x26, x26, x25
00000000002b921c	b.pl	0x2b9198
00000000002b9220	mov	x0, x20
00000000002b9224	mov	x1, x21
00000000002b9228	mov	x2, x19
00000000002b922c	bl	__ZN6ccFile8TruncateExPP5ccErr
00000000002b9230	mov	x19, x0
00000000002b9234	b	0x2b923c
00000000002b9238	mov	w19, #0x0
00000000002b923c	ldr	x0, [sp, #0x8]
00000000002b9240	cbz	x0, 0x2b924c
00000000002b9244	str	x0, [sp, #0x10]
00000000002b9248	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b924c	mov	x0, x19
00000000002b9250	ldp	x29, x30, [sp, #0x60]
00000000002b9254	ldp	x20, x19, [sp, #0x50]
00000000002b9258	ldp	x22, x21, [sp, #0x40]
00000000002b925c	ldp	x24, x23, [sp, #0x30]
00000000002b9260	ldp	x26, x25, [sp, #0x20]
00000000002b9264	add	sp, sp, #0x70
00000000002b9268	ret
00000000002b926c	b	0x2b9270
00000000002b9270	mov	x19, x0
00000000002b9274	ldr	x0, [sp, #0x8]
00000000002b9278	cbz	x0, 0x2b9284
00000000002b927c	str	x0, [sp, #0x10]
00000000002b9280	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9284	mov	x0, x19
00000000002b9288	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFile::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccOpenMode, ccFile::BinaryMode, bool, ccErr**)`

- **符号原名**：`__ZN6ccFile4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE10ccOpenModeNS_10BinaryModeEbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000002b8618	sub	sp, sp, #0x50
00000000002b861c	stp	x24, x23, [sp, #0x10]
00000000002b8620	stp	x22, x21, [sp, #0x20]
00000000002b8624	stp	x20, x19, [sp, #0x30]
00000000002b8628	stp	x29, x30, [sp, #0x40]
00000000002b862c	add	x29, sp, #0x40
00000000002b8630	mov	x20, x5
00000000002b8634	mov	x21, x4
00000000002b8638	mov	x24, x3
00000000002b863c	mov	x23, x2
00000000002b8640	mov	x22, x1
00000000002b8644	mov	x19, x0
00000000002b8648	ldr	w0, [x0, #0xc]
00000000002b864c	cmp	w0, #0x1
00000000002b8650	b.lt	0x2b8658
00000000002b8654	bl	0x889484 ; symbol stub for: _close
00000000002b8658	str	wzr, [x19, #0xc]
00000000002b865c	add	x0, x19, #0x10
00000000002b8660	mov	x1, x22
00000000002b8664	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b8668	str	w24, [x19, #0x8]
00000000002b866c	str	w23, [x19]
00000000002b8670	mov	w8, #0x202
00000000002b8674	cmp	w23, #0x1
00000000002b8678	csel	w8, wzr, w8, eq
00000000002b867c	orr	w9, w8, #0x400
00000000002b8680	cmp	w23, #0x0
00000000002b8684	csel	w1, w9, w8, eq
00000000002b8688	cset	w8, eq
00000000002b868c	orr	w8, w8, w21
00000000002b8690	strb	w8, [x19, #0x4]
00000000002b8694	ldrsb	w8, [x22, #0x17]
00000000002b8698	ldr	x9, [x22]
00000000002b869c	cmp	w8, #0x0
00000000002b86a0	csel	x0, x9, x22, lt
00000000002b86a4	bl	0x88973c ; symbol stub for: _open
00000000002b86a8	mov	x21, x0
00000000002b86ac	cmp	w0, #0x0
00000000002b86b0	b.gt	0x2b8714
00000000002b86b4	mov	w0, #0x60
00000000002b86b8	bl	0x889298 ; symbol stub for: __Znwm
00000000002b86bc	mov	x23, x0
00000000002b86c0	ldrsb	w8, [x22, #0x17]
00000000002b86c4	ldr	x9, [x22]
00000000002b86c8	cmp	w8, #0x0
00000000002b86cc	csel	x8, x9, x22, lt
00000000002b86d0	str	x8, [sp]
00000000002b86d4	adrp	x1, 1629 ; 0x915000
00000000002b86d8	add	x1, x1, #0xdd5 ; literal pool for: "%s"
00000000002b86dc	bl	__ZN5ccErrC1EPKcz
00000000002b86e0	mov	w0, #0x0
00000000002b86e4	bl	__ZN5ccErr12GetLastErrorEj
00000000002b86e8	cbz	x0, 0x2b8708
00000000002b86ec	mov	x1, x0
00000000002b86f0	mov	x9, x0
00000000002b86f4	mov	x8, x9
00000000002b86f8	ldr	x9, [x9, #0x50]
00000000002b86fc	cbnz	x9, 0x2b86f4
00000000002b8700	str	x23, [x8, #0x50]
00000000002b8704	b	0x2b870c
00000000002b8708	mov	x1, x23
00000000002b870c	mov	x0, x20
00000000002b8710	bl	__Z6SetFREPP5ccErrS0_
00000000002b8714	cmp	w21, #0x0
00000000002b8718	cset	w0, gt
00000000002b871c	str	w21, [x19, #0xc]
00000000002b8720	ldp	x29, x30, [sp, #0x40]
00000000002b8724	ldp	x20, x19, [sp, #0x30]
00000000002b8728	ldp	x22, x21, [sp, #0x20]
00000000002b872c	ldp	x24, x23, [sp, #0x10]
00000000002b8730	add	sp, sp, #0x50
00000000002b8734	ret
00000000002b8738	mov	x19, x0
00000000002b873c	mov	x0, x23
00000000002b8740	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b8744	mov	x0, x19
00000000002b8748	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFile::AddFilenameToErrorAndReturnFre(ccErr*&, ccErr**) const`

- **符号原名**：`__ZNK6ccFile30AddFilenameToErrorAndReturnFreERP5ccErrPS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000002b87e0	cmp	x2, #0x10
00000000002b87e4	b.eq	0x2b8814
00000000002b87e8	sub	sp, sp, #0x30
00000000002b87ec	stp	x20, x19, [sp, #0x10]
00000000002b87f0	stp	x29, x30, [sp, #0x20]
00000000002b87f4	add	x29, sp, #0x20
00000000002b87f8	mov	x19, x2
00000000002b87fc	mov	x20, x1
00000000002b8800	add	x8, x0, #0x10
00000000002b8804	ldrsb	w9, [x0, #0x27]
00000000002b8808	tbnz	w9, #0x1f, 0x2b881c
00000000002b880c	cbnz	w9, 0x2b8828
00000000002b8810	b	0x2b8840
00000000002b8814	mov	w0, #0x0
00000000002b8818	ret
00000000002b881c	ldr	x9, [x0, #0x18]
00000000002b8820	cbz	x9, 0x2b8840
00000000002b8824	ldr	x8, [x8]
00000000002b8828	ldr	x0, [x20]
00000000002b882c	str	x8, [sp]
00000000002b8830	adrp	x1, 1629 ; 0x915000
00000000002b8834	add	x1, x1, #0xdd5 ; literal pool for: "%s"
00000000002b8838	bl	__ZN5ccErr5ChainEPKcz
00000000002b883c	str	x0, [x20]
00000000002b8840	ldr	x1, [x20]
00000000002b8844	mov	x0, x19
00000000002b8848	ldp	x29, x30, [sp, #0x20]
00000000002b884c	ldp	x20, x19, [sp, #0x10]
00000000002b8850	add	sp, sp, #0x30
00000000002b8854	b	__Z6SetFREPP5ccErrS0_
```

### `ccFile::WriteLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN6ccFile9WriteLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000002b8ba0	sub	sp, sp, #0x30
00000000002b8ba4	stp	x20, x19, [sp, #0x10]
00000000002b8ba8	stp	x29, x30, [sp, #0x20]
00000000002b8bac	add	x29, sp, #0x20
00000000002b8bb0	mov	x19, x2
00000000002b8bb4	mov	x20, x0
00000000002b8bb8	ldrb	w8, [x1, #0x17]
00000000002b8bbc	sxtb	w9, w8
00000000002b8bc0	ldp	x10, x11, [x1]
00000000002b8bc4	cmp	w9, #0x0
00000000002b8bc8	csel	x1, x10, x1, lt
00000000002b8bcc	csel	x2, x11, x8, lt
00000000002b8bd0	mov	x3, x19
00000000002b8bd4	mov	x4, #0x0
00000000002b8bd8	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8bdc	cbz	w0, 0x2b8c00
00000000002b8be0	mov	w8, #0xa
00000000002b8be4	strb	w8, [sp, #0xf]
00000000002b8be8	add	x1, sp, #0xf
00000000002b8bec	mov	x0, x20
00000000002b8bf0	mov	w2, #0x1
00000000002b8bf4	mov	x3, x19
00000000002b8bf8	mov	x4, #0x0
00000000002b8bfc	bl	__ZN6ccFile5WriteEPKvxPP5ccErrPx
00000000002b8c00	ldp	x29, x30, [sp, #0x20]
00000000002b8c04	ldp	x20, x19, [sp, #0x10]
00000000002b8c08	add	sp, sp, #0x30
00000000002b8c0c	ret
```

### `ccFile::Read(void*, long long, ccErr**, long long*)`

- **符号原名**：`__ZN6ccFile4ReadEPvxPP5ccErrPx`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002b8754	sub	sp, sp, #0x30
00000000002b8758	stp	x20, x19, [sp, #0x10]
00000000002b875c	stp	x29, x30, [sp, #0x20]
00000000002b8760	add	x29, sp, #0x20
00000000002b8764	mov	x19, x3
00000000002b8768	mov	x20, x0
00000000002b876c	str	xzr, [sp, #0x8]
00000000002b8770	add	x8, sp, #0x8
00000000002b8774	cmp	x3, #0x10
00000000002b8778	csel	x3, x3, x8, eq
00000000002b877c	ldr	w0, [x0, #0xc]
00000000002b8780	bl	__ZL10ccFileReadiPvxPP5ccErrPx
00000000002b8784	tbz	w0, #0x0, 0x2b8790
00000000002b8788	mov	w0, #0x1
00000000002b878c	b	0x2b87a0
00000000002b8790	add	x1, sp, #0x8
00000000002b8794	mov	x0, x20
00000000002b8798	mov	x2, x19
00000000002b879c	bl	__ZNK6ccFile30AddFilenameToErrorAndReturnFreERP5ccErrPS1_
00000000002b87a0	ldp	x29, x30, [sp, #0x20]
00000000002b87a4	ldp	x20, x19, [sp, #0x10]
00000000002b87a8	add	sp, sp, #0x30
00000000002b87ac	ret
```

### `ccFile::Truncate(long long, ccErr**)`

- **符号原名**：`__ZN6ccFile8TruncateExPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000002b8ea4	sub	sp, sp, #0x30
00000000002b8ea8	stp	x20, x19, [sp, #0x10]
00000000002b8eac	stp	x29, x30, [sp, #0x20]
00000000002b8eb0	add	x29, sp, #0x20
00000000002b8eb4	mov	x19, x2
00000000002b8eb8	mov	x20, x0
00000000002b8ebc	ldr	w0, [x0, #0xc]
00000000002b8ec0	bl	0x8895a4 ; symbol stub for: _ftruncate
00000000002b8ec4	cbz	w0, 0x2b8ee8
00000000002b8ec8	mov	w0, #0x0
00000000002b8ecc	bl	__ZN5ccErr12GetLastErrnoEi
00000000002b8ed0	str	x0, [sp, #0x8]
00000000002b8ed4	add	x1, sp, #0x8
00000000002b8ed8	mov	x0, x20
00000000002b8edc	mov	x2, x19
00000000002b8ee0	bl	__ZNK6ccFile30AddFilenameToErrorAndReturnFreERP5ccErrPS1_
00000000002b8ee4	b	0x2b8eec
00000000002b8ee8	mov	w0, #0x1
00000000002b8eec	ldp	x29, x30, [sp, #0x20]
00000000002b8ef0	ldp	x20, x19, [sp, #0x10]
00000000002b8ef4	add	sp, sp, #0x30
00000000002b8ef8	ret
```

### `ccFile::Write(void const*, long long, ccErr**, long long*)`

- **符号原名**：`__ZN6ccFile5WriteEPKvxPP5ccErrPx`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000002b88fc	sub	sp, sp, #0x30
00000000002b8900	stp	x20, x19, [sp, #0x10]
00000000002b8904	stp	x29, x30, [sp, #0x20]
00000000002b8908	add	x29, sp, #0x20
00000000002b890c	mov	x19, x3
00000000002b8910	mov	x20, x0
00000000002b8914	str	xzr, [sp, #0x8]
00000000002b8918	ldr	w0, [x0, #0xc]
00000000002b891c	add	x3, sp, #0x8
00000000002b8920	bl	__ZL11ccFileWriteiPKvxPP5ccErrPx
00000000002b8924	tbz	w0, #0x0, 0x2b8930
00000000002b8928	mov	w0, #0x1
00000000002b892c	b	0x2b8940
00000000002b8930	add	x1, sp, #0x8
00000000002b8934	mov	x0, x20
00000000002b8938	mov	x2, x19
00000000002b893c	bl	__ZNK6ccFile30AddFilenameToErrorAndReturnFreERP5ccErrPS1_
00000000002b8940	ldp	x29, x30, [sp, #0x20]
00000000002b8944	ldp	x20, x19, [sp, #0x10]
00000000002b8948	add	sp, sp, #0x30
00000000002b894c	ret
```

### `ccFile::Seek(long long, int, ccErr**)`

- **符号原名**：`__ZN6ccFile4SeekExiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000002b8d90	sub	sp, sp, #0x30
00000000002b8d94	stp	x20, x19, [sp, #0x10]
00000000002b8d98	stp	x29, x30, [sp, #0x20]
00000000002b8d9c	add	x29, sp, #0x20
00000000002b8da0	mov	x19, x3
00000000002b8da4	mov	x20, x0
00000000002b8da8	str	xzr, [sp, #0x8]
00000000002b8dac	ldr	w0, [x0, #0xc]
00000000002b8db0	add	x3, sp, #0x8
00000000002b8db4	bl	__ZL10ccFileSeekixiPP5ccErr
00000000002b8db8	tbz	w0, #0x0, 0x2b8dc4
00000000002b8dbc	mov	w0, #0x1
00000000002b8dc0	b	0x2b8dd4
00000000002b8dc4	add	x1, sp, #0x8
00000000002b8dc8	mov	x0, x20
00000000002b8dcc	mov	x2, x19
00000000002b8dd0	bl	__ZNK6ccFile30AddFilenameToErrorAndReturnFreERP5ccErrPS1_
00000000002b8dd4	ldp	x29, x30, [sp, #0x20]
00000000002b8dd8	ldp	x20, x19, [sp, #0x10]
00000000002b8ddc	add	sp, sp, #0x30
00000000002b8de0	ret
```

### `ccFile::~ccFile()`

- **符号原名**：`__ZN6ccFileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000002b9ec4	stp	x20, x19, [sp, #-0x20]!
00000000002b9ec8	stp	x29, x30, [sp, #0x10]
00000000002b9ecc	add	x29, sp, #0x10
00000000002b9ed0	mov	x19, x0
00000000002b9ed4	ldr	w0, [x0, #0xc]
00000000002b9ed8	cmp	w0, #0x1
00000000002b9edc	b.lt	0x2b9ee4
00000000002b9ee0	bl	0x889484 ; symbol stub for: _close
00000000002b9ee4	str	wzr, [x19, #0xc]
00000000002b9ee8	ldrsb	w8, [x19, #0x27]
00000000002b9eec	tbz	w8, #0x1f, 0x2b9ef8
00000000002b9ef0	ldr	x0, [x19, #0x10]
00000000002b9ef4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9ef8	mov	x0, x19
00000000002b9efc	ldp	x29, x30, [sp, #0x10]
00000000002b9f00	ldp	x20, x19, [sp], #0x20
00000000002b9f04	ret
00000000002b9f08	bl	___clang_call_terminate
```

### `ccFile::Close()`

- **符号原名**：`__ZN6ccFile5CloseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000002b87b0	stp	x20, x19, [sp, #-0x20]!
00000000002b87b4	stp	x29, x30, [sp, #0x10]
00000000002b87b8	add	x29, sp, #0x10
00000000002b87bc	mov	x19, x0
00000000002b87c0	ldr	w0, [x0, #0xc]
00000000002b87c4	cmp	w0, #0x1
00000000002b87c8	b.lt	0x2b87d0
00000000002b87cc	bl	0x889484 ; symbol stub for: _close
00000000002b87d0	str	wzr, [x19, #0xc]
00000000002b87d4	ldp	x29, x30, [sp, #0x10]
00000000002b87d8	ldp	x20, x19, [sp], #0x20
00000000002b87dc	ret
```


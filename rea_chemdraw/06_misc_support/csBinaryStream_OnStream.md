# 类反汇编规范：`csBinaryStream_OnStream`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csBinaryStream_OnStream::~csBinaryStream_OnStream()` | 19 | Medium |
| `csBinaryStream_OnStream::csBinaryStream_OnStream(std::__1::basic_ios<char, std::__1::char_traits<char>>&, unsigned int)` | 48 | Complex |
| `csBinaryStream_OnStream::~csBinaryStream_OnStream()` | 19 | Medium |
| `csBinaryStream_OnStream::Write(void const*, int)` | 3 | Trivial/Inline |
| `csBinaryStream_OnStream::Write_Endian(void*, int)` | 3 | Trivial/Inline |
| `csBinaryStream_OnStream::Read(void*, int)` | 3 | Trivial/Inline |
| `csBinaryStream_OnStream::Read_Endian(void*, int)` | 3 | Trivial/Inline |
| `csBinaryStream_OnStream::Read_Safe(void*, int)` | 16 | Medium |
| `csBinaryStream_OnStream::Skip(int)` | 4 | Trivial/Inline |
| `csBinaryStream_OnStream::good() const` | 7 | Medium |
| `csBinaryStream_OnStream::GetPosition() const` | 41 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csBinaryStream_OnStream::csBinaryStream_OnStream(std::__1::basic_ios<char, std::__1::char_traits<char>>&, unsigned int)`

- **符号原名**：`__ZN23csBinaryStream_OnStreamC2ERNSt3__19basic_iosIcNS0_11char_traitsIcEEEEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
0000000000090d84	stp	x22, x21, [sp, #-0x30]!
0000000000090d88	stp	x20, x19, [sp, #0x10]
0000000000090d8c	stp	x29, x30, [sp, #0x20]
0000000000090d90	add	x29, sp, #0x20
0000000000090d94	mov	x19, x0
0000000000090d98	mov	x20, x0
0000000000090d9c	str	xzr, [x20, #0x8]!
0000000000090da0	str	w2, [x0, #0x10]
0000000000090da4	adrp	x8, 2350 ; 0x9be000
0000000000090da8	add	x8, x8, #0x770
0000000000090dac	strb	wzr, [x0, #0x14]
0000000000090db0	add	x8, x8, #0x10
0000000000090db4	str	x8, [x0]
0000000000090db8	ldr	x1, [x1, #0x28]
0000000000090dbc	adrp	x8, 2350 ; 0x9be000
0000000000090dc0	add	x8, x8, #0x810
0000000000090dc4	add	x9, x8, #0x28
0000000000090dc8	mov	x21, x0
0000000000090dcc	str	x9, [x21, #0x30]!
0000000000090dd0	stp	x8, xzr, [x0, #0x18]
0000000000090dd4	mov	x0, x21
0000000000090dd8	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
0000000000090ddc	str	xzr, [x19, #0xb8]
0000000000090de0	mov	w8, #-0x1
0000000000090de4	str	w8, [x19, #0xc0]
0000000000090de8	adrp	x8, 2324 ; 0x9a4000
0000000000090dec	ldr	x8, [x8, #0xa20] ; literal pool symbol address: __ZTVNSt3__114basic_iostreamIcNS_11char_traitsIcEEEE
0000000000090df0	add	x9, x8, #0x18
0000000000090df4	str	x9, [x19, #0x18]
0000000000090df8	add	x9, x8, #0x68
0000000000090dfc	add	x8, x8, #0x40
0000000000090e00	stp	x8, x9, [x19, #0x28]
0000000000090e04	mov	x0, x19
0000000000090e08	ldp	x29, x30, [sp, #0x20]
0000000000090e0c	ldp	x20, x19, [sp, #0x10]
0000000000090e10	ldp	x22, x21, [sp], #0x30
0000000000090e14	ret
0000000000090e18	mov	x22, x0
0000000000090e1c	mov	x0, x21
0000000000090e20	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000090e24	adrp	x8, 2349 ; 0x9bd000
0000000000090e28	add	x8, x8, #0x9b8
0000000000090e2c	add	x8, x8, #0x10
0000000000090e30	str	x8, [x19]
0000000000090e34	mov	x0, x20
0000000000090e38	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
0000000000090e3c	mov	x0, x22
0000000000090e40	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csBinaryStream_OnStream::GetPosition() const`

- **符号原名**：`__ZNK23csBinaryStream_OnStream11GetPositionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000090f2c	sub	sp, sp, #0xa0
0000000000090f30	stp	x29, x30, [sp, #0x90]
0000000000090f34	add	x29, sp, #0x90
0000000000090f38	adrp	x8, 2324 ; 0x9a4000
0000000000090f3c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000090f40	ldr	x8, [x8]
0000000000090f44	stur	x8, [x29, #-0x8]
0000000000090f48	ldrb	w8, [x0, #0x10]
0000000000090f4c	tbnz	w8, #0x0, 0x90f74
0000000000090f50	ldr	x8, [x0, #0x28]!
0000000000090f54	ldur	x8, [x8, #-0x18]
0000000000090f58	add	x8, x0, x8
0000000000090f5c	ldrb	w9, [x8, #0x20]
0000000000090f60	mov	w10, #0x5
0000000000090f64	tst	w9, w10
0000000000090f68	b.eq	0x90f84
0000000000090f6c	mov	x0, #-0x1
0000000000090f70	b	0x90fa8
0000000000090f74	add	x0, x0, #0x18
0000000000090f78	mov	x8, sp
0000000000090f7c	bl	0x888e3c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5tellgEv
0000000000090f80	b	0x90fa4
0000000000090f84	ldr	x0, [x8, #0x28]
0000000000090f88	ldr	x8, [x0]
0000000000090f8c	ldr	x9, [x8, #0x20]
0000000000090f90	mov	x8, sp
0000000000090f94	mov	x1, #0x0
0000000000090f98	mov	w2, #0x1
0000000000090f9c	mov	w3, #0x10
0000000000090fa0	blr	x9
0000000000090fa4	ldr	x0, [sp, #0x80]
0000000000090fa8	ldur	x8, [x29, #-0x8]
0000000000090fac	adrp	x9, 2324 ; 0x9a4000
0000000000090fb0	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000090fb4	ldr	x9, [x9]
0000000000090fb8	cmp	x9, x8
0000000000090fbc	b.ne	0x90fcc
0000000000090fc0	ldp	x29, x30, [sp, #0x90]
0000000000090fc4	add	sp, sp, #0xa0
0000000000090fc8	ret
0000000000090fcc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `csBinaryStream_OnStream::~csBinaryStream_OnStream()`

- **符号原名**：`__ZN23csBinaryStream_OnStreamD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000008f670	stp	x20, x19, [sp, #-0x20]!
000000000008f674	stp	x29, x30, [sp, #0x10]
000000000008f678	add	x29, sp, #0x10
000000000008f67c	mov	x19, x0
000000000008f680	adrp	x8, 2351 ; 0x9be000
000000000008f684	add	x8, x8, #0x770
000000000008f688	add	x8, x8, #0x10
000000000008f68c	str	x8, [x0], #0x18
000000000008f690	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
000000000008f694	adrp	x8, 2350 ; 0x9bd000
000000000008f698	add	x8, x8, #0x9b8
000000000008f69c	add	x8, x8, #0x10
000000000008f6a0	mov	x0, x19
000000000008f6a4	str	x8, [x0], #0x8
000000000008f6a8	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
000000000008f6ac	mov	x0, x19
000000000008f6b0	ldp	x29, x30, [sp, #0x10]
000000000008f6b4	ldp	x20, x19, [sp], #0x20
000000000008f6b8	ret
```

### `csBinaryStream_OnStream::~csBinaryStream_OnStream()`

- **符号原名**：`__ZN23csBinaryStream_OnStreamD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000090e44	stp	x20, x19, [sp, #-0x20]!
0000000000090e48	stp	x29, x30, [sp, #0x10]
0000000000090e4c	add	x29, sp, #0x10
0000000000090e50	mov	x19, x0
0000000000090e54	adrp	x8, 2350 ; 0x9be000
0000000000090e58	add	x8, x8, #0x770
0000000000090e5c	add	x8, x8, #0x10
0000000000090e60	str	x8, [x0], #0x18
0000000000090e64	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
0000000000090e68	adrp	x8, 2349 ; 0x9bd000
0000000000090e6c	add	x8, x8, #0x9b8
0000000000090e70	add	x8, x8, #0x10
0000000000090e74	mov	x0, x19
0000000000090e78	str	x8, [x0], #0x8
0000000000090e7c	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
0000000000090e80	mov	x0, x19
0000000000090e84	ldp	x29, x30, [sp, #0x10]
0000000000090e88	ldp	x20, x19, [sp], #0x20
0000000000090e8c	b	0x889280 ; symbol stub for: __ZdlPv
```

### `csBinaryStream_OnStream::Read_Safe(void*, int)`

- **符号原名**：`__ZN23csBinaryStream_OnStream9Read_SafeEPvi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000090ec0	stp	x20, x19, [sp, #-0x20]!
0000000000090ec4	stp	x29, x30, [sp, #0x10]
0000000000090ec8	add	x29, sp, #0x10
0000000000090ecc	mov	x19, x0
0000000000090ed0	ldr	x8, [x0]
0000000000090ed4	ldr	x8, [x8, #0x28]
0000000000090ed8	blr	x8
0000000000090edc	ldr	x8, [x19, #0x18]!
0000000000090ee0	ldur	x8, [x8, #-0x18]
0000000000090ee4	add	x8, x19, x8
0000000000090ee8	ldr	w8, [x8, #0x20]
0000000000090eec	cmp	w8, #0x0
0000000000090ef0	cset	w0, eq
0000000000090ef4	ldp	x29, x30, [sp, #0x10]
0000000000090ef8	ldp	x20, x19, [sp], #0x20
0000000000090efc	ret
```

### `csBinaryStream_OnStream::good() const`

- **符号原名**：`__ZNK23csBinaryStream_OnStream4goodEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000090f10	ldr	x8, [x0, #0x18]!
0000000000090f14	ldur	x8, [x8, #-0x18]
0000000000090f18	add	x8, x0, x8
0000000000090f1c	ldr	w8, [x8, #0x20]
0000000000090f20	cmp	w8, #0x0
0000000000090f24	cset	w0, eq
0000000000090f28	ret
```


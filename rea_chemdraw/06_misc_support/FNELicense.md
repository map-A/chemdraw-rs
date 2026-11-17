# 类反汇编规范：`FNELicense`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FNELicense::~FNELicense()` | 16 | Medium |
| `FNELicense::FNELicense(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 34 | Complex |
| `FNELicense::operator==(FNELicense const&) const` | 73 | Complex |
| `FNELicense::SplitFeatureDetails(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 80 | Complex |
| `FNELicense::FNELicense(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)` | 5 | Medium |
| `FNELicense::FNELicense(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FNELicense::SplitFeatureDetails(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN10FNELicense19SplitFeatureDetailsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_S9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
00000000002c5268	sub	sp, sp, #0x60
00000000002c526c	stp	x24, x23, [sp, #0x20]
00000000002c5270	stp	x22, x21, [sp, #0x30]
00000000002c5274	stp	x20, x19, [sp, #0x40]
00000000002c5278	stp	x29, x30, [sp, #0x50]
00000000002c527c	add	x29, sp, #0x50
00000000002c5280	mov	x19, x2
00000000002c5284	mov	x21, x1
00000000002c5288	mov	x20, x0
00000000002c528c	ldrb	w8, [x0, #0x17]
00000000002c5290	sxtb	w9, w8
00000000002c5294	cmp	w9, #0x0
00000000002c5298	ldp	x10, x9, [x0]
00000000002c529c	csel	x2, x9, x8, lt
00000000002c52a0	csel	x22, x10, x0, lt
00000000002c52a4	cmp	x2, #0x1
00000000002c52a8	b.lt	0x2c52dc
00000000002c52ac	add	x23, x22, x2
00000000002c52b0	mov	x0, x22
00000000002c52b4	mov	w1, #0x20
00000000002c52b8	bl	0x575e78 ; symbol stub for: _memchr
00000000002c52bc	cbz	x0, 0x2c52dc
00000000002c52c0	ldrb	w8, [x0]
00000000002c52c4	cmp	w8, #0x20
00000000002c52c8	b.eq	0x2c530c
00000000002c52cc	add	x0, x0, #0x1
00000000002c52d0	sub	x2, x23, x0
00000000002c52d4	cmp	x2, #0x1
00000000002c52d8	b.ge	0x2c52b4
00000000002c52dc	adrp	x1, 847 ; 0x614000
00000000002c52e0	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c52e4	mov	x0, x21
00000000002c52e8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002c52ec	mov	x0, x19
00000000002c52f0	mov	x1, x20
00000000002c52f4	ldp	x29, x30, [sp, #0x50]
00000000002c52f8	ldp	x20, x19, [sp, #0x40]
00000000002c52fc	ldp	x22, x21, [sp, #0x30]
00000000002c5300	ldp	x24, x23, [sp, #0x20]
00000000002c5304	add	sp, sp, #0x60
00000000002c5308	b	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002c530c	cmp	x0, x23
00000000002c5310	b.eq	0x2c52dc
00000000002c5314	sub	x22, x0, x22
00000000002c5318	cmn	x22, #0x1
00000000002c531c	b.eq	0x2c52dc
00000000002c5320	mov	x0, sp
00000000002c5324	add	x4, sp, #0x18
00000000002c5328	mov	x1, x20
00000000002c532c	mov	x2, #0x0
00000000002c5330	mov	x3, x22
00000000002c5334	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002c5338	ldrsb	w8, [x21, #0x17]
00000000002c533c	tbz	w8, #0x1f, 0x2c5348
00000000002c5340	ldr	x0, [x21]
00000000002c5344	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5348	ldr	q0, [sp]
00000000002c534c	str	q0, [x21]
00000000002c5350	ldr	x8, [sp, #0x10]
00000000002c5354	str	x8, [x21, #0x10]
00000000002c5358	add	x2, x22, #0x1
00000000002c535c	mov	x0, sp
00000000002c5360	add	x4, sp, #0x18
00000000002c5364	mov	x1, x20
00000000002c5368	mov	x3, #-0x1
00000000002c536c	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002c5370	ldrsb	w8, [x19, #0x17]
00000000002c5374	tbz	w8, #0x1f, 0x2c5380
00000000002c5378	ldr	x0, [x19]
00000000002c537c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5380	ldr	q0, [sp]
00000000002c5384	str	q0, [x19]
00000000002c5388	ldr	x8, [sp, #0x10]
00000000002c538c	str	x8, [x19, #0x10]
00000000002c5390	ldp	x29, x30, [sp, #0x50]
00000000002c5394	ldp	x20, x19, [sp, #0x40]
00000000002c5398	ldp	x22, x21, [sp, #0x30]
00000000002c539c	ldp	x24, x23, [sp, #0x20]
00000000002c53a0	add	sp, sp, #0x60
00000000002c53a4	ret
```

### `FNELicense::operator==(FNELicense const&) const`

- **符号原名**：`__ZNK10FNELicenseeqERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
000000000017b90c	stp	x20, x19, [sp, #-0x20]!
000000000017b910	stp	x29, x30, [sp, #0x10]
000000000017b914	add	x29, sp, #0x10
000000000017b918	ldrb	w8, [x0, #0x17]
000000000017b91c	sxtb	w9, w8
000000000017b920	ldr	x10, [x0, #0x8]
000000000017b924	cmp	w9, #0x0
000000000017b928	csel	x2, x10, x8, lt
000000000017b92c	ldrb	w10, [x1, #0x17]
000000000017b930	sxtb	w9, w10
000000000017b934	ldr	x11, [x1, #0x8]
000000000017b938	cmp	w9, #0x0
000000000017b93c	csel	x10, x11, x10, lt
000000000017b940	cmp	x2, x10
000000000017b944	b.ne	0x17ba04
000000000017b948	mov	x19, x1
000000000017b94c	mov	x20, x0
000000000017b950	ldr	x10, [x1]
000000000017b954	cmp	w9, #0x0
000000000017b958	csel	x1, x10, x1, lt
000000000017b95c	tbnz	w8, #0x7, 0x17b98c
000000000017b960	cbz	x2, 0x17b998
000000000017b964	mov	x9, x20
000000000017b968	ldrb	w10, [x9]
000000000017b96c	ldrb	w11, [x1]
000000000017b970	cmp	w10, w11
000000000017b974	b.ne	0x17ba04
000000000017b978	add	x9, x9, #0x1
000000000017b97c	add	x1, x1, #0x1
000000000017b980	subs	x8, x8, #0x1
000000000017b984	b.ne	0x17b968
000000000017b988	b	0x17b998
000000000017b98c	ldr	x0, [x20]
000000000017b990	bl	0x575e84 ; symbol stub for: _memcmp
000000000017b994	cbnz	w0, 0x17ba04
000000000017b998	ldrb	w9, [x20, #0x2f]
000000000017b99c	sxtb	w8, w9
000000000017b9a0	ldr	x10, [x20, #0x20]
000000000017b9a4	cmp	w8, #0x0
000000000017b9a8	csel	x2, x10, x9, lt
000000000017b9ac	ldrb	w8, [x19, #0x2f]
000000000017b9b0	sxtb	w10, w8
000000000017b9b4	ldr	x11, [x19, #0x20]
000000000017b9b8	cmp	w10, #0x0
000000000017b9bc	csel	x8, x11, x8, lt
000000000017b9c0	cmp	x2, x8
000000000017b9c4	b.ne	0x17ba04
000000000017b9c8	add	x8, x20, #0x18
000000000017b9cc	ldr	x11, [x19, #0x18]!
000000000017b9d0	cmp	w10, #0x0
000000000017b9d4	csel	x1, x11, x19, lt
000000000017b9d8	tbnz	w9, #0x7, 0x17ba14
000000000017b9dc	cbz	x2, 0x17ba28
000000000017b9e0	sub	x9, x9, #0x1
000000000017b9e4	ldrb	w10, [x8], #0x1
000000000017b9e8	ldrb	w11, [x1], #0x1
000000000017b9ec	cmp	w10, w11
000000000017b9f0	cset	w0, eq
000000000017b9f4	ccmp	x9, #0x0, #0x4, eq
000000000017b9f8	sub	x9, x9, #0x1
000000000017b9fc	b.ne	0x17b9e4
000000000017ba00	b	0x17ba08
000000000017ba04	mov	w0, #0x0
000000000017ba08	ldp	x29, x30, [sp, #0x10]
000000000017ba0c	ldp	x20, x19, [sp], #0x20
000000000017ba10	ret
000000000017ba14	ldr	x0, [x8]
000000000017ba18	bl	0x575e84 ; symbol stub for: _memcmp
000000000017ba1c	cmp	w0, #0x0
000000000017ba20	cset	w0, eq
000000000017ba24	b	0x17ba08
000000000017ba28	mov	w0, #0x1
000000000017ba2c	b	0x17ba08
```

### `FNELicense::FNELicense(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10FNELicenseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000017b884	stp	x22, x21, [sp, #-0x30]!
000000000017b888	stp	x20, x19, [sp, #0x10]
000000000017b88c	stp	x29, x30, [sp, #0x20]
000000000017b890	add	x29, sp, #0x20
000000000017b894	mov	x21, x2
000000000017b898	mov	x19, x0
000000000017b89c	strh	wzr, [x0, #0x30]
000000000017b8a0	movi.2d	v0, #0000000000000000
000000000017b8a4	stp	q0, q0, [x0, #0x10]
000000000017b8a8	add	x20, x0, #0x18
000000000017b8ac	str	q0, [x0]
000000000017b8b0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000017b8b4	mov	x0, x20
000000000017b8b8	mov	x1, x21
000000000017b8bc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000017b8c0	str	xzr, [x19, #0x68]
000000000017b8c4	movi.2d	v0, #0000000000000000
000000000017b8c8	stur	q0, [x19, #0x58]
000000000017b8cc	stur	q0, [x19, #0x48]
000000000017b8d0	stur	q0, [x19, #0x38]
000000000017b8d4	mov	x0, x19
000000000017b8d8	ldp	x29, x30, [sp, #0x20]
000000000017b8dc	ldp	x20, x19, [sp, #0x10]
000000000017b8e0	ldp	x22, x21, [sp], #0x30
000000000017b8e4	ret
000000000017b8e8	mov	x21, x0
000000000017b8ec	ldrsb	w8, [x19, #0x2f]
000000000017b8f0	tbz	w8, #0x1f, 0x17b8fc
000000000017b8f4	ldr	x0, [x20]
000000000017b8f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017b8fc	mov	x0, x19
000000000017b900	bl	__ZN10FNELicenseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_.cold.1
000000000017b904	mov	x0, x21
000000000017b908	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNELicense::~FNELicense()`

- **符号原名**：`__ZN10FNELicenseD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000017b728	stp	x20, x19, [sp, #-0x20]!
000000000017b72c	stp	x29, x30, [sp, #0x10]
000000000017b730	add	x29, sp, #0x10
000000000017b734	mov	x19, x0
000000000017b738	ldrsb	w8, [x0, #0x2f]
000000000017b73c	tbz	w8, #0x1f, 0x17b748
000000000017b740	ldr	x0, [x19, #0x18]
000000000017b744	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017b748	ldrsb	w8, [x19, #0x17]
000000000017b74c	tbz	w8, #0x1f, 0x17b758
000000000017b750	ldr	x0, [x19]
000000000017b754	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017b758	mov	x0, x19
000000000017b75c	ldp	x29, x30, [sp, #0x10]
000000000017b760	ldp	x20, x19, [sp], #0x20
000000000017b764	ret
```

### `FNELicense::FNELicense(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)`

- **符号原名**：`__ZN10FNELicenseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000005721c4	ldrsb	w8, [x0, #0x17]
00000000005721c8	tbnz	w8, #0x1f, 0x5721d0
00000000005721cc	ret
00000000005721d0	ldr	x0, [x0]
00000000005721d4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `FNELicense::FNELicense(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)`

- **符号原名**：`__ZN10FNELicenseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000572288	ldrsb	w8, [x0, #0x17]
000000000057228c	tbnz	w8, #0x1f, 0x572294
0000000000572290	ret
0000000000572294	ldr	x0, [x0]
0000000000572298	b	0x5759a4 ; symbol stub for: __ZdlPv
```

